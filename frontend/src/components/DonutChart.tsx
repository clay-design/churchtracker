import React, { useState } from 'react'
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend } from 'recharts'

// Vibrant, accessible colors with good visibility
const COLORS = [
  '#10b981', // Emerald
  '#3b82f6', // Blue
  '#f59e0b', // Amber
  '#ef4444', // Red
  '#8b5cf6', // Purple
  '#06b6d4', // Cyan
  '#f97316', // Orange
  '#ec4899'  // Pink
]

const CustomTooltip = ({ active, payload }: any) => {
  if (active && payload && payload.length) {
    const total = payload[0].payload.total || 0
    const percentage = ((payload[0].value / total) * 100).toFixed(1)
    return (
      <div className="bg-gradient-to-r from-slate-900 to-slate-800 p-3 rounded-lg border border-emerald-500/30 shadow-lg">
        <p className="text-white font-semibold">{payload[0].name}</p>
        <p className="text-emerald-400">
          Ksh {payload[0].value?.toLocaleString() || 0}
        </p>
        <p className="text-amber-400 text-sm">{percentage}%</p>
      </div>
    )
  }
  return null
}

export const DonutChart: React.FC<{ data: { name: string; value: number }[]; loading?: boolean; onSelect?: (name: string) => void }> = ({ data = [], loading, onSelect }) => {
  const [activeIndex, setActiveIndex] = useState<number | null>(null)
  
  if (loading) {
    return (
      <div className="h-80 animate-pulse bg-gradient-to-br from-white/4 to-white/2 rounded-xl border border-white/10" />
    )
  }

  const hasData = data && data.length > 0
  const total = data.reduce((sum, item) => sum + item.value, 0)

  // Add total to payload for tooltip calculation
  const dataWithTotal = data.map(item => ({ ...item, total }))

  return (
    <div className="w-full bg-gradient-to-br from-slate-900/50 to-slate-800/30 border border-white/10 rounded-xl p-6 backdrop-blur-md shadow-2xl">
      {/* Header */}
      <div className="mb-6">
        <h3 className="text-xl font-bold text-white">Contributions by Type</h3>
        <p className="text-sm text-emerald-400/80 mt-1">Breakdown of contribution categories</p>
      </div>

      {hasData ? (
        <>
          {/* Chart */}
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={dataWithTotal}
                dataKey="value"
                nameKey="name"
                cx="50%"
                cy="50%"
                innerRadius={70}
                outerRadius={120}
                paddingAngle={2}
                onMouseEnter={(_, index) => setActiveIndex(index)}
                onMouseLeave={() => setActiveIndex(null)}
                onClick={(d) => onSelect && onSelect((d as any).name)}
                animationDuration={400}
              >
                {data.map((_, i) => (
                  <Cell
                    key={`cell-${i}`}
                    fill={COLORS[i % COLORS.length]}
                    opacity={activeIndex === null || activeIndex === i ? 1 : 0.6}
                  />
                ))}
              </Pie>
              <Tooltip content={<CustomTooltip />} />
            </PieChart>
          </ResponsiveContainer>

          {/* Legend with stats */}
          <div className="mt-6 pt-6 border-t border-white/10">
            <div className="grid grid-cols-2 gap-3">
              {data.map((item, idx) => {
                const percentage = ((item.value / total) * 100).toFixed(1)
                return (
                  <div
                    key={idx}
                    onClick={() => onSelect && onSelect(item.name)}
                    className="p-3 rounded-lg bg-white/5 border border-white/10 hover:border-white/20 cursor-pointer transition-all hover:bg-white/10"
                  >
                    <div className="flex items-center gap-2 mb-1">
                      <div
                        className="w-3 h-3 rounded-full"
                        style={{ backgroundColor: COLORS[idx % COLORS.length] }}
                      />
                      <span className="text-white font-medium text-sm truncate">{item.name}</span>
                    </div>
                    <div className="flex justify-between items-baseline">
                      <span className="text-emerald-400 text-sm font-semibold">
                        Ksh {(item.value / 1000).toFixed(0)}k
                      </span>
                      <span className="text-amber-400 text-xs">{percentage}%</span>
                    </div>
                    {/* Progress bar */}
                    <div className="mt-2 w-full bg-white/10 rounded-full h-1.5 overflow-hidden">
                      <div
                        className="h-full rounded-full transition-all duration-300"
                        style={{
                          width: `${percentage}%`,
                          backgroundColor: COLORS[idx % COLORS.length]
                        }}
                      />
                    </div>
                  </div>
                )
              })}
            </div>
          </div>

          {/* Total summary */}
          <div className="mt-6 pt-6 border-t border-white/10 text-center">
            <p className="text-white/60 text-sm mb-1">Total Contributions</p>
            <p className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-cyan-400">
              Ksh {total.toLocaleString()}
            </p>
          </div>
        </>
      ) : (
        <div className="h-80 flex items-center justify-center text-white/50">
          <p>No contribution data available</p>
        </div>
      )}
    </div>
  )
}

export default DonutChart
