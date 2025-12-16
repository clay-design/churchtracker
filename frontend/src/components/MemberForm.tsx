import React, { useState, useEffect } from 'react'
import { X, AlertCircle, CheckCircle } from 'lucide-react'
import { createMember, updateMember } from '../api'

interface MemberFormProps {
  member?: any
  onClose: () => void
  onSuccess: () => void
  isOpen: boolean
}

interface FormData {
  name: string
  email: string
  phone: string
  idNumber: string
  county: string
  subCounty: string
}

interface FormErrors {
  [key: string]: string
}

const MemberForm: React.FC<MemberFormProps> = ({ member, onClose, onSuccess, isOpen }) => {
  const [formData, setFormData] = useState<FormData>({
    name: '',
    email: '',
    phone: '',
    idNumber: '',
    county: '',
    subCounty: ''
  })

  const [errors, setErrors] = useState<FormErrors>({})
  const [loading, setLoading] = useState(false)
  const [successMessage, setSuccessMessage] = useState('')
  const [errorMessage, setErrorMessage] = useState('')

  // Kenya counties for dropdown
  const counties = [
    'Mombasa', 'Kwale', 'Kilifi', 'Tana River', 'Lamu', 'Taita-Taveta',
    'Garissa', 'Wajir', 'Mandera', 'Marsabit', 'Isiolo', 'Samburu',
    'Turkana', 'Trans Nzoia', 'Uasin Gishu', 'Elgeyo-Marakwet', 'Nandi',
    'Baringo', 'Laikipia', 'Nakuru', 'Narok', 'Kajiado', 'Kericho',
    'Bomet', 'Kakamega', 'Vihiga', 'Bungoma', 'Busia', 'Siaya',
    'Kisumu', 'Homa Bay', 'Migori', 'Kisii', 'Nyamira', 'Nairobi'
  ]

  useEffect(() => {
    if (member) {
      setFormData({
        name: member.name || '',
        email: member.email || '',
        phone: member.phone || '',
        idNumber: member.idNumber || '',
        county: member.county || '',
        subCounty: member.subCounty || ''
      })
    } else {
      resetForm()
    }
    setErrors({})
    setSuccessMessage('')
    setErrorMessage('')
  }, [member, isOpen])

  const resetForm = () => {
    setFormData({
      name: '',
      email: '',
      phone: '',
      idNumber: '',
      county: '',
      subCounty: ''
    })
  }

  const validateForm = (): boolean => {
    const newErrors: FormErrors = {}

    if (!formData.name.trim()) {
      newErrors.name = 'Name is required'
    }

    if (!formData.email.trim()) {
      newErrors.email = 'Email is required'
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email'
    }

    if (!formData.phone.trim()) {
      newErrors.phone = 'Phone number is required'
    } else if (!/^[0-9\s\-\+()]*$/.test(formData.phone)) {
      newErrors.phone = 'Please enter a valid phone number'
    }

    if (formData.idNumber && !/^[0-9]*$/.test(formData.idNumber)) {
      newErrors.idNumber = 'ID number should contain only digits'
    }

    if (!formData.county.trim()) {
      newErrors.county = 'County is required'
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
    // Clear error for this field when user starts typing
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }))
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!validateForm()) {
      return
    }

    setLoading(true)
    setSuccessMessage('')
    setErrorMessage('')

    try {
      if (member?.id) {
        // Update existing member
        await updateMember(member.id, formData)
        setSuccessMessage(`Member "${formData.name}" updated successfully!`)
      } else {
        // Create new member
        await createMember(formData)
        setSuccessMessage(`Member "${formData.name}" created successfully!`)
        resetForm()
      }

      // Wait for success message to display, then close
      setTimeout(() => {
        onSuccess()
        onClose()
      }, 1500)
    } catch (error: any) {
      const errorMsg = error.response?.data?.message || error.message || 'An error occurred'
      setErrorMessage(errorMsg)
      console.error('Form submission error:', error)
    } finally {
      setLoading(false)
    }
  }

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <div className="bg-gradient-to-br from-slate-900 to-slate-800 rounded-xl border border-white/10 shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-white/10 sticky top-0 bg-gradient-to-r from-slate-900/95 to-slate-800/95 backdrop-blur-sm">
          <h2 className="text-xl font-bold text-white">
            {member?.id ? 'Edit Member' : 'Add New Member'}
          </h2>
          <button
            onClick={onClose}
            className="text-white/60 hover:text-white transition-colors"
          >
            <X size={24} />
          </button>
        </div>

        {/* Form Content */}
        <form onSubmit={handleSubmit} className="p-6 space-y-5">
          {/* Success Message */}
          {successMessage && (
            <div className="flex items-center gap-3 p-4 bg-emerald-500/10 border border-emerald-500/30 rounded-lg">
              <CheckCircle size={20} className="text-emerald-400" />
              <p className="text-emerald-300 text-sm">{successMessage}</p>
            </div>
          )}

          {/* Error Message */}
          {errorMessage && (
            <div className="flex items-center gap-3 p-4 bg-red-500/10 border border-red-500/30 rounded-lg">
              <AlertCircle size={20} className="text-red-400" />
              <p className="text-red-300 text-sm">{errorMessage}</p>
            </div>
          )}

          {/* Name Field */}
          <div>
            <label className="block text-sm font-medium text-white/80 mb-2">
              Full Name <span className="text-red-400">*</span>
            </label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="John Doe"
              className={`w-full px-4 py-2.5 bg-white/5 border rounded-lg text-white placeholder-white/40 focus:outline-none focus:ring-2 focus:border-transparent transition-all ${
                errors.name
                  ? 'border-red-500/50 focus:ring-red-500/50'
                  : 'border-white/10 focus:ring-emerald-500/50'
              }`}
            />
            {errors.name && (
              <p className="text-red-400 text-xs mt-1">{errors.name}</p>
            )}
          </div>

          {/* Email Field */}
          <div>
            <label className="block text-sm font-medium text-white/80 mb-2">
              Email Address <span className="text-red-400">*</span>
            </label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="john@example.com"
              className={`w-full px-4 py-2.5 bg-white/5 border rounded-lg text-white placeholder-white/40 focus:outline-none focus:ring-2 focus:border-transparent transition-all ${
                errors.email
                  ? 'border-red-500/50 focus:ring-red-500/50'
                  : 'border-white/10 focus:ring-emerald-500/50'
              }`}
            />
            {errors.email && (
              <p className="text-red-400 text-xs mt-1">{errors.email}</p>
            )}
          </div>

          {/* Two Column Layout for Phone and ID */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Phone Field */}
            <div>
              <label className="block text-sm font-medium text-white/80 mb-2">
                Phone Number <span className="text-red-400">*</span>
              </label>
              <input
                type="tel"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                placeholder="+254 712 345 678"
                className={`w-full px-4 py-2.5 bg-white/5 border rounded-lg text-white placeholder-white/40 focus:outline-none focus:ring-2 focus:border-transparent transition-all ${
                  errors.phone
                    ? 'border-red-500/50 focus:ring-red-500/50'
                    : 'border-white/10 focus:ring-emerald-500/50'
                }`}
              />
              {errors.phone && (
                <p className="text-red-400 text-xs mt-1">{errors.phone}</p>
              )}
            </div>

            {/* ID Number Field */}
            <div>
              <label className="block text-sm font-medium text-white/80 mb-2">
                ID Number (National ID)
              </label>
              <input
                type="text"
                name="idNumber"
                value={formData.idNumber}
                onChange={handleChange}
                placeholder="12345678"
                className={`w-full px-4 py-2.5 bg-white/5 border rounded-lg text-white placeholder-white/40 focus:outline-none focus:ring-2 focus:border-transparent transition-all ${
                  errors.idNumber
                    ? 'border-red-500/50 focus:ring-red-500/50'
                    : 'border-white/10 focus:ring-emerald-500/50'
                }`}
              />
              {errors.idNumber && (
                <p className="text-red-400 text-xs mt-1">{errors.idNumber}</p>
              )}
            </div>
          </div>

          {/* County and Sub-County Layout */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* County Field */}
            <div>
              <label className="block text-sm font-medium text-white/80 mb-2">
                County <span className="text-red-400">*</span>
              </label>
              <select
                name="county"
                value={formData.county}
                onChange={handleChange}
                className={`w-full px-4 py-2.5 bg-white/5 border rounded-lg text-white focus:outline-none focus:ring-2 focus:border-transparent transition-all ${
                  errors.county
                    ? 'border-red-500/50 focus:ring-red-500/50'
                    : 'border-white/10 focus:ring-emerald-500/50'
                }`}
              >
                <option value="">Select County</option>
                {counties.map(county => (
                  <option key={county} value={county} className="bg-slate-900">
                    {county}
                  </option>
                ))}
              </select>
              {errors.county && (
                <p className="text-red-400 text-xs mt-1">{errors.county}</p>
              )}
            </div>

            {/* Sub-County Field */}
            <div>
              <label className="block text-sm font-medium text-white/80 mb-2">
                Sub-County/Town
              </label>
              <input
                type="text"
                name="subCounty"
                value={formData.subCounty}
                onChange={handleChange}
                placeholder="e.g., Nairobi West, Westlands"
                className={`w-full px-4 py-2.5 bg-white/5 border rounded-lg text-white placeholder-white/40 focus:outline-none focus:ring-2 focus:border-transparent transition-all border-white/10 focus:ring-emerald-500/50`}
              />
            </div>
          </div>

          {/* Form Actions */}
          <div className="flex gap-3 pt-4 border-t border-white/10">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 px-4 py-2.5 bg-white/10 hover:bg-white/15 border border-white/20 rounded-lg text-white font-medium transition-all duration-300"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={loading}
              className="flex-1 px-4 py-2.5 bg-gradient-to-r from-emerald-500 to-cyan-500 hover:from-emerald-600 hover:to-cyan-600 disabled:opacity-50 disabled:cursor-not-allowed rounded-lg text-white font-medium transition-all duration-300 flex items-center justify-center gap-2"
            >
              {loading ? (
                <>
                  <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  Processing...
                </>
              ) : (
                member?.id ? 'Update Member' : 'Add Member'
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

export default MemberForm
