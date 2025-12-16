import React, { useState } from 'react'
import { AlertCircle, Trash2 } from 'lucide-react'
import { deleteMember } from '../api'

interface DeleteConfirmationModalProps {
  member: any
  isOpen: boolean
  onClose: () => void
  onSuccess: () => void
}

const DeleteConfirmationModal: React.FC<DeleteConfirmationModalProps> = ({
  member,
  isOpen,
  onClose,
  onSuccess
}) => {
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const handleDelete = async () => {
    setLoading(true)
    setError('')

    try {
      await deleteMember(member.id)
      onSuccess()
      onClose()
    } catch (err: any) {
      const errorMsg = err.response?.data?.message || err.message || 'Failed to delete member'
      setError(errorMsg)
      console.error('Delete error:', err)
    } finally {
      setLoading(false)
    }
  }

  if (!isOpen || !member) return null

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <div className="bg-gradient-to-br from-slate-900 to-slate-800 rounded-xl border border-red-500/20 shadow-2xl max-w-md w-full">
        {/* Icon and Header */}
        <div className="p-6 border-b border-red-500/20 text-center">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-red-500/10 border border-red-500/30 mb-4">
            <AlertCircle size={32} className="text-red-400" />
          </div>
          <h2 className="text-xl font-bold text-white mb-2">Delete Member</h2>
          <p className="text-white/60 text-sm">
            This action cannot be undone
          </p>
        </div>

        {/* Member Details */}
        <div className="p-6 space-y-3 border-b border-white/10 bg-white/5">
          <div className="space-y-1">
            <p className="text-white/60 text-xs uppercase tracking-wide">Member to Delete</p>
            <p className="text-white font-semibold text-lg">{member.name}</p>
          </div>
          <div className="grid grid-cols-2 gap-4 pt-2">
            <div>
              <p className="text-white/60 text-xs uppercase tracking-wide">Email</p>
              <p className="text-white/80 text-sm break-all">{member.email}</p>
            </div>
            <div>
              <p className="text-white/60 text-xs uppercase tracking-wide">Phone</p>
              <p className="text-white/80 text-sm">{member.phone || 'N/A'}</p>
            </div>
          </div>
        </div>

        {/* Warning Message */}
        <div className="p-6 space-y-4">
          <div className="p-3 bg-red-500/10 border border-red-500/30 rounded-lg">
            <p className="text-red-300 text-sm">
              <strong>Warning:</strong> Deleting this member will remove all their data including contribution history. This cannot be reversed.
            </p>
          </div>

          {error && (
            <div className="p-3 bg-red-500/10 border border-red-500/30 rounded-lg">
              <p className="text-red-300 text-sm">{error}</p>
            </div>
          )}

          {/* Actions */}
          <div className="flex gap-3 pt-2">
            <button
              type="button"
              onClick={onClose}
              disabled={loading}
              className="flex-1 px-4 py-2.5 bg-white/10 hover:bg-white/15 border border-white/20 rounded-lg text-white font-medium transition-all duration-300 disabled:opacity-50"
            >
              Cancel
            </button>
            <button
              type="button"
              onClick={handleDelete}
              disabled={loading}
              className="flex-1 px-4 py-2.5 bg-gradient-to-r from-red-600 to-red-700 hover:from-red-700 hover:to-red-800 disabled:opacity-50 disabled:cursor-not-allowed rounded-lg text-white font-medium transition-all duration-300 flex items-center justify-center gap-2"
            >
              {loading ? (
                <>
                  <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  Deleting...
                </>
              ) : (
                <>
                  <Trash2 size={18} />
                  Delete Member
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default DeleteConfirmationModal
