import React from 'react'
import { motion } from 'framer-motion'
import { ChevronUp, ChevronDown, TrendingUp, TrendingDown } from 'lucide-react'

type KpiCardProps = {
  title: string
  value?: string
  delta?: number
  loading?: boolean
}

export const KpiCard: React.FC<KpiCardProps> = ({ title, value, delta, loading }) => {
  const isPositive = delta !== undefined && delta >= 0
  
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -2 }}
      transition={{ duration: 0.3 }}
      className="relative overflow-hidden rounded-xl backdrop-blur-md bg-gradient-to-br from-slate-900/40 to-slate-800/20 border border-white/10 p-6 shadow-xl hover:border-white/20 transition-all"
    >
      {/* Gradient accent bar */}
      <div className={`absolute top-0 left-0 w-1 h-full ${isPositive ? 'bg-gradient-to-b from-emerald-500 to-cyan-400' : 'bg-gradient-to-b from-rose-500 to-pink-400'}`} />

      {loading ? (
        <div className="animate-pulse space-y-3">
          <div className="h-4 bg-white/10 rounded w-3/4" />
          <div className="h-10 bg-white/10 rounded w-1/2" />
          <div className="h-4 bg-white/10 rounded w-2/4" />
        </div>
      ) : (
        <>
          {/* Title */}
          <div className="text-sm font-medium text-white/70 mb-3">{title}</div>

          {/* Main value with animation */}
          <motion.div
            initial={{ scale: 0.95 }}
            animate={{ scale: 1 }}
            className="mb-4"
          >
            <div className="text-3xl sm:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-emerald-400 via-cyan-400 to-blue-400">
              {value || '—'}
            </div>
          </motion.div>

          {/* Delta/Change indicator */}
          {delta !== undefined && (
            <div className={`flex items-center gap-2 px-3 py-2 rounded-lg w-fit ${
              isPositive
                ? 'bg-emerald-500/10 border border-emerald-500/30'
                : 'bg-rose-500/10 border border-rose-500/30'
            }`}>
              {isPositive ? (
                <>
                  <TrendingUp size={16} className="text-emerald-400" />
                  <span className="text-sm font-semibold text-emerald-400">
                    +{delta}%
                  </span>
                </>
              ) : (
                <>
                  <TrendingDown size={16} className="text-rose-400" />
                  <span className="text-sm font-semibold text-rose-400">
                    {delta}%
                  </span>
                </>
              )}
              <span className="text-xs text-white/50 ml-1">vs last period</span>
            </div>
          )}
        </>
      )}

      {/* Decorative elements */}
      <div className="absolute top-2 right-2 w-20 h-20 rounded-full bg-gradient-to-br from-emerald-500/5 to-cyan-500/5 blur-2xl pointer-events-none" />
    </motion.div>
  )
}

export default KpiCard
