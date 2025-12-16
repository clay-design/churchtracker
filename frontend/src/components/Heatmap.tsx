import React, { useState } from 'react'

// Enhanced heatmap with better colors and visibility
export const Heatmap: React.FC<{ data: Record<string, number>; loading?: boolean }> = ({ data = {}, loading }) => {
  const [hoveredDay, setHoveredDay] = useState<string | null>(null)
  const weekdays = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']

  if (loading) {
    return (
      <div className="h-80 animate-pulse bg-gradient-to-br from-white/4 to-white/2 rounded-xl border border-white/10" />
    )
  }

  const max = Math.max(...Object.values(data), 1)
  const total = Object.values(data).reduce((a, b) => a + b, 0)
  const average = total / weekdays.length

  // Color gradient from cool to hot
  const getIntensityColor = (val: number) => {
    const intensity = val / max
    if (intensity === 0) return 'from-white/10 to-white/5'
    if (intensity < 0.2) return 'from-blue-600 to-blue-500'
    if (intensity < 0.4) return 'from-blue-500 to-cyan-400'
    if (intensity < 0.6) return 'from-cyan-400 to-emerald-400'
    if (intensity < 0.8) return 'from-emerald-400 to-yellow-400'
    return 'from-yellow-400 to-red-500'
  }

  const getTextColor = (val: number) => {
    const intensity = val / max
    if (intensity < 0.5) return 'text-white'
    return 'text-white font-bold'
  }

  return (
    <div className="w-full bg-gradient-to-br from-slate-900/50 to-slate-800/30 border border-white/10 rounded-xl p-6 backdrop-blur-md shadow-2xl">
      {/* Header */}
      <div className="mb-6">
        <h3 className="text-xl font-bold text-white">Giving Heatmap</h3>
        <p className="text-sm text-emerald-400/80 mt-1">Weekly contribution activity</p>
      </div>

      {/* Heatmap Grid */}
      <div className="space-y-4">
        {/* Day labels and boxes */}
        <div className="grid grid-cols-7 gap-3">
          {weekdays.map((day) => {
            const val = data[day] || 0
            const intensity = val / max
            const isHovered = hoveredDay === day
            
            return (
              <div
                key={day}
                className="flex flex-col items-center"
                onMouseEnter={() => setHoveredDay(day)}
                onMouseLeave={() => setHoveredDay(null)}
              >
                {/* Day label */}
                <div className="text-sm font-medium text-white/80 mb-2">{day}</div>
                
                {/* Heatmap box */}
                <div
                  className={`w-full aspect-square rounded-lg border-2 transition-all duration-300 cursor-pointer shadow-lg ${
                    isHovered ? 'scale-110 border-white/40' : 'border-white/20'
                  } bg-gradient-to-br ${getIntensityColor(val)}`}
                >
                  <div className="w-full h-full flex items-center justify-center">
                    <span className={`text-sm font-bold text-center ${getTextColor(val)}`}>
                      {val > 0 ? (val / 1000).toFixed(0) + 'k' : '—'}
                    </span>
                  </div>
                </div>

                {/* Value label */}
                <div className="text-xs text-white/60 mt-2">
                  Ksh {val.toLocaleString()}
                </div>
              </div>
            )
          })}
        </div>

        {/* Legend */}
        <div className="mt-8 pt-6 border-t border-white/10">
          <p className="text-white/60 text-xs mb-3 font-medium">Intensity Scale</p>
          <div className="flex items-center gap-2">
            <span className="text-xs text-white/50">Low</span>
            <div className="flex gap-1 flex-1">
              {[0, 0.2, 0.4, 0.6, 0.8, 1].map((val, idx) => (
                <div
                  key={idx}
                  className="flex-1 h-6 rounded-sm border border-white/10"
                  style={{
                    background: val === 0
                      ? 'rgba(255,255,255,0.1)'
                      : val < 0.2
                      ? 'linear-gradient(135deg, #2563eb, #06b6d4)'
                      : val < 0.4
                      ? 'linear-gradient(135deg, #06b6d4, #10b981)'
                      : val < 0.6
                      ? 'linear-gradient(135deg, #10b981, #eab308)'
                      : val < 0.8
                      ? 'linear-gradient(135deg, #eab308, #f59e0b)'
                      : 'linear-gradient(135deg, #f59e0b, #ef4444)'
                  }}
                />
              ))}
            </div>
            <span className="text-xs text-white/50">High</span>
          </div>
        </div>

        {/* Summary stats */}
        <div className="mt-6 grid grid-cols-3 gap-3">
          <div className="bg-white/5 border border-white/10 rounded-lg p-3">
            <p className="text-white/60 text-xs mb-1">Total Week</p>
            <p className="text-emerald-400 font-bold text-lg">
              Ksh {total.toLocaleString()}
            </p>
          </div>
          <div className="bg-white/5 border border-white/10 rounded-lg p-3">
            <p className="text-white/60 text-xs mb-1">Daily Average</p>
            <p className="text-cyan-400 font-bold text-lg">
              Ksh {Math.round(average).toLocaleString()}
            </p>
          </div>
          <div className="bg-white/5 border border-white/10 rounded-lg p-3">
            <p className="text-white/60 text-xs mb-1">Peak Day</p>
            <p className="text-amber-400 font-bold text-lg">
              {weekdays[Object.values(data).indexOf(Math.max(...Object.values(data)))]}
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Heatmap
