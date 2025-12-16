import React, { useState } from 'react'
import { AreaChart, Area, BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid, Legend } from 'recharts'

type Point = { date: string; total: number }

const CustomTooltip = ({ active, payload }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-gradient-to-r from-slate-900 to-slate-800 p-3 rounded-lg border border-emerald-500/30 shadow-lg">
        <p className="text-emerald-400 font-semibold">
          {payload[0].payload.date}
        </p>
        <p className="text-white">
          Total: <span className="text-emerald-300 font-bold">Ksh {payload[0].value?.toLocaleString() || 0}</span>
        </p>
      </div>
    )
  }
  return null
}

export const FinancialChart: React.FC<{ data: Point[]; loading?: boolean }> = ({ data = [], loading }) => {
  const [chartType, setChartType] = useState<'area' | 'bar'>('area')

  if (loading) {
    return (
      <div className="h-80 animate-pulse bg-gradient-to-br from-white/4 to-white/2 rounded-xl border border-white/10" />
    )
  }

  const hasData = data && data.length > 0

  return (
    <div className="w-full bg-gradient-to-br from-slate-900/50 to-slate-800/30 border border-white/10 rounded-xl p-6 backdrop-blur-md shadow-2xl">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-xl font-bold text-white">Contributions Over Time</h3>
          <p className="text-sm text-emerald-400/80 mt-1">Daily contribution trends</p>
        </div>
        <div className="flex gap-2">
          <button
            onClick={() => setChartType('area')}
            className={`px-3 py-2 rounded-lg text-sm font-medium transition-all ${
              chartType === 'area'
                ? 'bg-emerald-500/20 border border-emerald-500 text-emerald-400'
                : 'bg-white/5 border border-white/10 text-white/70 hover:bg-white/10'
            }`}
          >
            Area
          </button>
          <button
            onClick={() => setChartType('bar')}
            className={`px-3 py-2 rounded-lg text-sm font-medium transition-all ${
              chartType === 'bar'
                ? 'bg-emerald-500/20 border border-emerald-500 text-emerald-400'
                : 'bg-white/5 border border-white/10 text-white/70 hover:bg-white/10'
            }`}
          >
            Bar
          </button>
        </div>
      </div>

      {/* Chart */}
      {hasData ? (
        <ResponsiveContainer width="100%" height={320}>
          {chartType === 'area' ? (
            <AreaChart data={data} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
              <defs>
                <linearGradient id="colorTotal" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#10b981" stopOpacity={0.8} />
                  <stop offset="95%" stopColor="#10b981" stopOpacity={0.1} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
              <XAxis 
                dataKey="date" 
                tick={{ fill: 'rgba(255,255,255,0.6)', fontSize: 12 }}
                axisLine={{ stroke: 'rgba(255,255,255,0.1)' }}
              />
              <YAxis 
                tick={{ fill: 'rgba(255,255,255,0.6)', fontSize: 12 }}
                axisLine={{ stroke: 'rgba(255,255,255,0.1)' }}
              />
              <Tooltip content={<CustomTooltip />} />
              <Area 
                type="monotone" 
                dataKey="total" 
                stroke="#10b981" 
                fill="url(#colorTotal)" 
                strokeWidth={3}
                dot={{ fill: '#10b981', r: 4 }}
                activeDot={{ r: 6 }}
              />
            </AreaChart>
          ) : (
            <BarChart data={data} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
              <defs>
                <linearGradient id="barGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#06b6d4" />
                  <stop offset="100%" stopColor="#0891b2" />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
              <XAxis 
                dataKey="date" 
                tick={{ fill: 'rgba(255,255,255,0.6)', fontSize: 12 }}
                axisLine={{ stroke: 'rgba(255,255,255,0.1)' }}
              />
              <YAxis 
                tick={{ fill: 'rgba(255,255,255,0.6)', fontSize: 12 }}
                axisLine={{ stroke: 'rgba(255,255,255,0.1)' }}
              />
              <Tooltip content={<CustomTooltip />} />
              <Bar 
                dataKey="total" 
                fill="url(#barGradient)" 
                radius={[8, 8, 0, 0]}
                animationDuration={800}
              />
            </BarChart>
          )}
        </ResponsiveContainer>
      ) : (
        <div className="h-80 flex items-center justify-center text-white/50">
          <p>No contribution data available</p>
        </div>
      )}

      {/* Footer stats */}
      {hasData && (
        <div className="mt-6 pt-6 border-t border-white/10 grid grid-cols-3 gap-4">
          <div className="text-center">
            <p className="text-white/60 text-sm">Average Daily</p>
            <p className="text-emerald-400 text-xl font-bold">
              Ksh {(data.reduce((a, b) => a + b.total, 0) / data.length).toLocaleString('en-US', { maximumFractionDigits: 0 })}
            </p>
          </div>
          <div className="text-center">
            <p className="text-white/60 text-sm">Highest Day</p>
            <p className="text-cyan-400 text-xl font-bold">
              Ksh {Math.max(...data.map(d => d.total)).toLocaleString()}
            </p>
          </div>
          <div className="text-center">
            <p className="text-white/60 text-sm">Total Period</p>
            <p className="text-purple-400 text-xl font-bold">
              Ksh {data.reduce((a, b) => a + b.total, 0).toLocaleString()}
            </p>
          </div>
        </div>
      )}
    </div>
  )
}

export default FinancialChart
