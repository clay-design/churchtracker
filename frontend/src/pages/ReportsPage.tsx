import React, { useState, useEffect } from 'react'
import { getContributions, getSummary } from '../api'
import { motion } from 'framer-motion'
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts'

export const ReportsPage: React.FC = () => {
  const [summary, setSummary] = useState<any>(null)
  const [contributions, setContributions] = useState<any[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    loadData()
  }, [])

  const loadData = async () => {
    setLoading(true)
    try {
      const [summaryData, contributionsData] = await Promise.all([
        getSummary(),
        getContributions()
      ])
      setSummary(summaryData)
      setContributions(contributionsData)
    } catch (err) {
      console.error('Failed to load data:', err)
    } finally {
      setLoading(false)
    }
  }

  // Prepare data for charts
  const typeData = summary?.byType ? Object.entries(summary.byType).map(([k, v]: any) => ({
    name: k.replace(/_/g, ' '),
    value: Number(v)
  })) : []

  const COLORS = ['#3b82f6', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6', '#ec4899']

  // Monthly aggregation
  const monthlyData: Record<string, number> = {}
  contributions.forEach((c: any) => {
    const month = c.date?.split('-').slice(0, 2).join('-') || 'Unknown'
    monthlyData[month] = (monthlyData[month] || 0) + Number(c.amount || 0)
  })

  const monthlyChartData = Object.entries(monthlyData).map(([month, amount]) => ({
    month,
    amount
  }))

  // Calculate percentages
  const totalAmount = summary?.totalAmount || 0
  const typePercentages = typeData.map(item => ({
    ...item,
    percentage: totalAmount > 0 ? ((item.value / totalAmount) * 100).toFixed(1) : '0'
  }))

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="p-6 space-y-6"
    >
      <h1 className="text-3xl font-bold text-white">Reports & Analytics</h1>

      {loading ? (
        <div className="text-center text-white/60">Loading reports...</div>
      ) : (
        <>
          {/* Summary Cards */}
          <motion.div
            initial={{ y: 20 }}
            animate={{ y: 0 }}
            className="grid grid-cols-4 gap-4"
          >
            <div className="p-4 bg-white/6 border border-white/10 rounded-lg backdrop-blur-md">
              <div className="text-sm text-white/60">Total Contributions</div>
              <div className="text-2xl font-bold text-white mt-2">
                Ksh {(totalAmount / 1000000).toFixed(1)}M
              </div>
            </div>
            <div className="p-4 bg-white/6 border border-white/10 rounded-lg backdrop-blur-md">
              <div className="text-sm text-white/60">Total Records</div>
              <div className="text-2xl font-bold text-white mt-2">{contributions.length}</div>
            </div>
            <div className="p-4 bg-white/6 border border-white/10 rounded-lg backdrop-blur-md">
              <div className="text-sm text-white/60">Average per Record</div>
              <div className="text-2xl font-bold text-white mt-2">
                Ksh {contributions.length > 0 ? (totalAmount / contributions.length).toFixed(0) : '0'}
              </div>
            </div>
            <div className="p-4 bg-white/6 border border-white/10 rounded-lg backdrop-blur-md">
              <div className="text-sm text-white/60">Contribution Types</div>
              <div className="text-2xl font-bold text-white mt-2">{typeData.length}</div>
            </div>
          </motion.div>

          {/* Charts Grid */}
          <div className="grid grid-cols-2 gap-6">
            {/* Monthly Trend */}
            <motion.div
              initial={{ y: 20 }}
              animate={{ y: 0 }}
              transition={{ delay: 0.1 }}
              className="p-6 bg-white/6 border border-white/10 rounded-lg backdrop-blur-md"
            >
              <h2 className="text-lg font-semibold text-white mb-4">Monthly Contributions</h2>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={monthlyChartData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
                  <XAxis dataKey="month" stroke="rgba(255,255,255,0.6)" />
                  <YAxis stroke="rgba(255,255,255,0.6)" />
                  <Tooltip contentStyle={{ backgroundColor: 'rgba(0,0,0,0.8)', border: '1px solid rgba(255,255,255,0.2)' }} />
                  <Bar dataKey="amount" fill="#3b82f6" />
                </BarChart>
              </ResponsiveContainer>
            </motion.div>

            {/* Contribution Types Distribution */}
            <motion.div
              initial={{ y: 20 }}
              animate={{ y: 0 }}
              transition={{ delay: 0.2 }}
              className="p-6 bg-white/6 border border-white/10 rounded-lg backdrop-blur-md"
            >
              <h2 className="text-lg font-semibold text-white mb-4">Contributions by Type</h2>
              <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                  <Pie
                    data={typeData}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={({ name, percentage }: any) => `${name}: ${percentage}%`}
                    outerRadius={80}
                    fill="#8884d8"
                    dataKey="value"
                  >
                    {typeData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </motion.div>
          </div>

          {/* Breakdown Table */}
          <motion.div
            initial={{ y: 20 }}
            animate={{ y: 0 }}
            transition={{ delay: 0.3 }}
            className="p-6 bg-white/6 border border-white/10 rounded-lg backdrop-blur-md"
          >
            <h2 className="text-lg font-semibold text-white mb-4">Contribution Breakdown</h2>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead className="border-b border-white/10">
                  <tr>
                    <th className="text-left py-2 text-white/80">Type</th>
                    <th className="text-right py-2 text-white/80">Amount (Ksh)</th>
                    <th className="text-right py-2 text-white/80">Percentage</th>
                  </tr>
                </thead>
                <tbody>
                  {typePercentages.map((item, idx) => (
                    <tr key={idx} className="border-b border-white/5 hover:bg-white/5 transition-colors">
                      <td className="py-3 text-white">{item.name}</td>
                      <td className="text-right text-white">{(item.value / 1000).toFixed(0)}K</td>
                      <td className="text-right text-white">{item.percentage}%</td>
                    </tr>
                  ))}
                  <tr className="border-t border-white/20 font-semibold">
                    <td className="py-3 text-white">TOTAL</td>
                    <td className="text-right text-white">{(totalAmount / 1000).toFixed(0)}K</td>
                    <td className="text-right text-white">100%</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </motion.div>
        </>
      )}
    </motion.div>
  )
}

export default ReportsPage
