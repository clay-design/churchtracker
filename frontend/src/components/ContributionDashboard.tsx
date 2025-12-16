import React, { useEffect, useState } from 'react'
import KpiCard from './KpiCard'
import FinancialChart from './FinancialChart'
import DonutChart from './DonutChart'
import Heatmap from './Heatmap'
import TransactionLedger from './TransactionLedger'
import AIInsight from './AIInsight'
import { useTheme } from './ThemeProvider'
import { motion } from 'framer-motion'
import { getSummary, getContributions, getMembers } from '../api'

// Core dashboard page that fetches data from backend endpoints and displays components
export const ContributionDashboard: React.FC = () => {
  const [loading, setLoading] = useState(true)
  const [summary, setSummary] = useState<any>(null)
  const [timeseries, setTimeseries] = useState<any[]>([])
  const [funds, setFunds] = useState<any[]>([])
  const [heatmap, setHeatmap] = useState<Record<string, number>>({})
  const [txs, setTxs] = useState<any[]>([])
  const { theme, toggle } = useTheme()

  useEffect(() => {
    let mounted = true
    async function load() {
      setLoading(true)
      try {
        const [s, contributions, members] = await Promise.all([
          getSummary().catch(() => null),
          getContributions().catch(() => []),
          getMembers().catch(() => [])
        ])

        // timeseries: aggregate by date (simple transform)
        const grouped: Record<string, number> = {}
        ;(contributions || []).forEach((c: any) => {
          const d = c.date || new Date().toISOString().slice(0, 10)
          grouped[d] = (grouped[d] || 0) + Number(c.amount || 0)
        })

        const ts = Object.keys(grouped).sort().map((k) => ({ date: k, total: grouped[k] }))

        // sample funds breakdown from summary.byType
        const fundsArr = s && s.byType ? Object.entries(s.byType).map(([k, v]: any) => ({ name: k.replace(/_/g, ' '), value: Number(v) })) : [
          { name: 'General Tithe', value: 500000 },
          { name: 'Missions', value: 120000 },
          { name: 'Building Fund', value: 80000 },
          { name: 'Youth', value: 30000 }
        ]

        // heatmap by weekday (quick sample)
        const heatmapData: Record<string, number> = { 'Mon': 0, 'Tue': 0, 'Wed': 0, 'Thu': 0, 'Fri': 0, 'Sat': 0, 'Sun': 0 }
        ;(contributions || []).forEach((c: any) => {
          const d = new Date(c.date)
          const day = ['Sun','Mon','Tue','Wed','Thu','Fri','Sat'][d.getDay()]
          heatmapData[day] = (heatmapData[day] || 0) + Number(c.amount || 0)
        })

        // sample transactions recent
        const txsSample = (contributions || []).slice(0, 8).map((c: any, i: number) => {
          // Handle both direct member object and member ID
          let memberName = 'Unknown'
          if (typeof c.member === 'object' && c.member?.name) {
            memberName = c.member.name
          } else if (typeof c.memberName === 'string') {
            memberName = c.memberName
          }
          
          return {
            id: c.id || i + 1,
            memberName,
            avatarUrl: undefined,
            date: c.date,
            amount: Number(c.amount || 0),
            status: 'Verified'
          }
        })

        if (!mounted) return
        setSummary(s)
        setTimeseries(ts)
        setFunds(fundsArr)
        setHeatmap(heatmapData)
        setTxs(txsSample)
      } catch (e) {
        console.error(e)
      } finally {
        if (mounted) setLoading(false)
      }
    }
    load()
    return () => { mounted = false }
  }, [])

  return (
    <div className="p-4 text-white">
      <div className="max-w-full mx-auto">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-3xl font-bold">Contribution Dashboard</h2>
          <button onClick={toggle} className="p-2 rounded-md bg-white/6 border border-white/6 hover:bg-white/10 transition-colors">
            Toggle {theme}
          </button>
        </div>

        <div className="grid grid-cols-12 gap-6">
          {/* KPIs Row */}
          <div className="col-span-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
              <KpiCard title="Total Contributions (MTD)" value={loading ? undefined : `Ksh ${summary?.totalAmount ?? '0'}`} delta={5} loading={loading} />
            </motion.div>
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.1 }}>
              <KpiCard title="Total Records" value={loading ? undefined : `${summary?.totalContributions ?? '0'}`} delta={-2} loading={loading} />
            </motion.div>
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }}>
              <KpiCard title="Average per Record" value={loading ? undefined : `Ksh ${summary?.totalContributions ? Math.round((summary?.totalAmount as any) / summary?.totalContributions) : '0'}`} delta={8} loading={loading} />
            </motion.div>
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3 }}>
              <KpiCard title="Contribution Types" value={loading ? undefined : `${Object.keys(summary?.byType || {}).length}`} delta={14} loading={loading} />
            </motion.div>
          </div>

          {/* Charts Row - Financial Chart takes 8 cols, side widgets on right */}
          <div className="col-span-12 lg:col-span-8">
            <FinancialChart data={timeseries} loading={loading} />
          </div>

          {/* Right column - Donut Chart */}
          <div className="col-span-12 lg:col-span-4">
            <DonutChart data={funds} loading={loading} onSelect={(name) => console.log('selected', name)} />
          </div>
          {/* Heatmap - Full width */}
          <div className="col-span-12">
            <Heatmap data={heatmap} loading={loading} />
          </div>

          {/* Bottom section - Transaction Ledger and AI Insight */}
          <div className="col-span-12 lg:col-span-8">
            <TransactionLedger data={txs} loading={loading} />
          </div>
          <div className="col-span-12 lg:col-span-4">
            <AIInsight text={summary?.insight} loading={loading} />
          </div>
        </div>
      </div>
    </div>
  )
}

export default ContributionDashboard
