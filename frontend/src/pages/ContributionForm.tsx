import React, { useState, useEffect } from 'react'
import { createContribution, getMembers } from '../api'
import { motion } from 'framer-motion'

export const ContributionForm: React.FC = () => {
  const [members, setMembers] = useState<any[]>([])
  const [loading, setLoading] = useState(false)
  const [success, setSuccess] = useState(false)
  const [error, setError] = useState<string | null>(null)
  
  const [formData, setFormData] = useState({
    memberId: '',
    amount: '',
    date: new Date().toISOString().split('T')[0],
    type: 'TITHE',
    paymentMethod: 'CASH',
    mpesaTransactionCode: '',
    notes: ''
  })

  useEffect(() => {
    const loadMembers = async () => {
      try {
        const data = await getMembers()
        setMembers(data)
      } catch (err) {
        console.error('Failed to load members:', err)
      }
    }
    loadMembers()
  }, [])

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError(null)
    setSuccess(false)

    try {
      const payload = {
        memberId: parseInt(formData.memberId),
        amount: parseFloat(formData.amount),
        date: formData.date,
        type: formData.type,
        paymentMethod: formData.paymentMethod,
        mpesaTransactionCode: formData.mpesaTransactionCode || null,
        notes: formData.notes
      }

      await createContribution(payload)
      
      setSuccess(true)
      setFormData({
        memberId: '',
        amount: '',
        date: new Date().toISOString().split('T')[0],
        type: 'TITHE',
        paymentMethod: 'CASH',
        mpesaTransactionCode: '',
        notes: ''
      })

      setTimeout(() => setSuccess(false), 3000)
    } catch (err: any) {
      setError(err.message || 'Failed to create contribution')
    } finally {
      setLoading(false)
    }
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="p-6 max-w-2xl mx-auto"
    >
      <h1 className="text-3xl font-bold mb-6 text-white">Record Contribution</h1>

      {success && (
        <motion.div
          initial={{ y: -10 }}
          animate={{ y: 0 }}
          className="mb-4 p-4 bg-green-500/20 border border-green-500/50 rounded-lg text-green-400"
        >
          ✓ Contribution recorded successfully!
        </motion.div>
      )}

      {error && (
        <motion.div
          initial={{ y: -10 }}
          animate={{ y: 0 }}
          className="mb-4 p-4 bg-red-500/20 border border-red-500/50 rounded-lg text-red-400"
        >
          ✗ {error}
        </motion.div>
      )}

      <form onSubmit={handleSubmit} className="space-y-4 bg-white/6 border border-white/10 p-6 rounded-lg backdrop-blur-md">
        {/* Member Selection */}
        <div>
          <label className="block text-sm font-medium text-white mb-2">Member *</label>
          <select
            name="memberId"
            value={formData.memberId}
            onChange={handleChange}
            required
            className="w-full px-4 py-2 bg-white/10 border border-white/20 rounded-lg text-white placeholder-white/50 focus:outline-none focus:border-blue-500"
          >
            <option value="">Select a member</option>
            {members.map(member => (
              <option key={member.id} value={member.id}>
                {member.name} ({member.email})
              </option>
            ))}
          </select>
        </div>

        {/* Amount */}
        <div>
          <label className="block text-sm font-medium text-white mb-2">Amount (Ksh) *</label>
          <input
            type="number"
            name="amount"
            value={formData.amount}
            onChange={handleChange}
            required
            step="0.01"
            min="0"
            placeholder="0.00"
            className="w-full px-4 py-2 bg-white/10 border border-white/20 rounded-lg text-white placeholder-white/50 focus:outline-none focus:border-blue-500"
          />
        </div>

        {/* Date */}
        <div>
          <label className="block text-sm font-medium text-white mb-2">Date *</label>
          <input
            type="date"
            name="date"
            value={formData.date}
            onChange={handleChange}
            required
            className="w-full px-4 py-2 bg-white/10 border border-white/20 rounded-lg text-white focus:outline-none focus:border-blue-500"
          />
        </div>

        {/* Type */}
        <div>
          <label className="block text-sm font-medium text-white mb-2">Contribution Type *</label>
          <select
            name="type"
            value={formData.type}
            onChange={handleChange}
            className="w-full px-4 py-2 bg-white/10 border border-white/20 rounded-lg text-white focus:outline-none focus:border-blue-500"
          >
            <option value="TITHE">Tithe</option>
            <option value="OFFERING">Offering</option>
            <option value="SPECIAL_OFFERING">Special Offering</option>
            <option value="MISSION">Mission</option>
            <option value="BUILDING_FUND">Building Fund</option>
            <option value="HARAMBEE">Harambee</option>
          </select>
        </div>

        {/* Payment Method */}
        <div>
          <label className="block text-sm font-medium text-white mb-2">Payment Method *</label>
          <select
            name="paymentMethod"
            value={formData.paymentMethod}
            onChange={handleChange}
            className="w-full px-4 py-2 bg-white/10 border border-white/20 rounded-lg text-white focus:outline-none focus:border-blue-500"
          >
            <option value="CASH">Cash</option>
            <option value="MPESA">M-Pesa</option>
            <option value="BANK_TRANSFER">Bank Transfer</option>
            <option value="MOBILE_MONEY">Mobile Money</option>
          </select>
        </div>

        {/* M-Pesa Code (conditional) */}
        {formData.paymentMethod === 'MPESA' && (
          <div>
            <label className="block text-sm font-medium text-white mb-2">M-Pesa Transaction Code</label>
            <input
              type="text"
              name="mpesaTransactionCode"
              value={formData.mpesaTransactionCode}
              onChange={handleChange}
              placeholder="e.g., ABC123DEF45"
              className="w-full px-4 py-2 bg-white/10 border border-white/20 rounded-lg text-white placeholder-white/50 focus:outline-none focus:border-blue-500"
            />
          </div>
        )}

        {/* Notes */}
        <div>
          <label className="block text-sm font-medium text-white mb-2">Notes</label>
          <textarea
            name="notes"
            value={formData.notes}
            onChange={handleChange}
            placeholder="Additional notes (optional)"
            rows={3}
            className="w-full px-4 py-2 bg-white/10 border border-white/20 rounded-lg text-white placeholder-white/50 focus:outline-none focus:border-blue-500 resize-none"
          />
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          disabled={loading}
          className="w-full px-6 py-3 bg-blue-600 hover:bg-blue-700 disabled:bg-blue-600/50 text-white font-medium rounded-lg transition-colors"
        >
          {loading ? 'Recording...' : 'Record Contribution'}
        </button>
      </form>
    </motion.div>
  )
}

export default ContributionForm
