import React from 'react'
import { User, Check, Clock, AlertTriangle, Download } from 'lucide-react'

type Tx = {
  id: number
  memberName: string
  avatarUrl?: string
  date: string
  amount: number
  status: 'Verified' | 'Processing' | 'Flagged'
}

export const TransactionLedger: React.FC<{ data: Tx[]; loading?: boolean }> = ({ data = [], loading }) => {
  if (loading) return <div className="h-64 animate-pulse bg-white/4 rounded-lg" />

  return (
    <div className="bg-white/6 border border-white/6 rounded-lg p-3 backdrop-blur-md">
      <div className="flex items-center justify-between mb-3">
        <div className="text-sm text-white/80">Member Transaction Ledger</div>
        <div className="text-xs text-white/60">Latest</div>
      </div>
      <div className="divide-y divide-white/6">
        {data.map((tx) => (
          <div key={tx.id} className="flex items-center py-2">
            <div className="w-10 h-10 rounded-full bg-white/6 flex items-center justify-center mr-3 relative">
              {tx.avatarUrl ? <img src={tx.avatarUrl} alt={tx.memberName} className="w-full h-full rounded-full object-cover" /> : <User className="text-white/80" />}
              <span className={`absolute -bottom-0.5 -right-0.5 w-3 h-3 rounded-full ${tx.status === 'Verified' ? 'bg-emerald-400' : tx.status === 'Processing' ? 'bg-yellow-400' : 'bg-rose-400'} border border-white/10`} />
            </div>
            <div className="flex-1">
              <div className="flex items-center justify-between">
                <div className="text-sm font-medium text-white">{tx.memberName}</div>
                <div className="text-sm text-white/80">Ksh {tx.amount.toLocaleString()}</div>
              </div>
              <div className="flex items-center justify-between text-xs text-white/60 mt-1">
                <div className="flex items-center gap-2">
                  <span className="inline-flex items-center px-2 py-0.5 rounded text-[11px] bg-white/4 border border-white/6">{tx.status}</span>
                  <span>{tx.date}</span>
                </div>
                <div className="flex items-center gap-2">
                  <button title="Receipt" className="p-1 rounded-md hover:bg-white/4">
                    <Download size={16} />
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default TransactionLedger
