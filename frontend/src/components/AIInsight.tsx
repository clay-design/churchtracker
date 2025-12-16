import React from 'react'
import { Sparkles } from 'lucide-react'

export const AIInsight: React.FC<{ text?: string; loading?: boolean }> = ({ text, loading }) => {
  return (
    <div className="p-3 rounded-lg backdrop-blur-md bg-white/6 border border-white/6">
      {loading ? (
        <div className="animate-pulse h-20" />
      ) : (
        <div className="flex items-start gap-3">
          <div className="p-2 rounded-md bg-white/5">
            <Sparkles className="text-amber-300" />
          </div>
          <div>
            <div className="text-xs text-white/80">AI Insight</div>
            <div className="mt-1 text-sm text-white">{text || 'Tithing is up 15% following the Missions Conference.'}</div>
          </div>
        </div>
      )}
    </div>
  )
}

export default AIInsight
