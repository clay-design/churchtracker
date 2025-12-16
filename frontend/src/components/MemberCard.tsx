import React from 'react'
import { Edit2, Trash2, Phone, Mail, MapPin, Calendar } from 'lucide-react'

interface MemberCardProps {
  member: any
  onEdit: (member: any) => void
  onDelete: (member: any) => void
}

const MemberCard: React.FC<MemberCardProps> = ({ member, onEdit, onDelete }) => {
  const formatDate = (dateString: string) => {
    if (!dateString) return 'N/A'
    const date = new Date(dateString)
    return date.toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' })
  }

  return (
    <div className="group bg-gradient-to-br from-slate-900/50 to-slate-800/30 hover:from-slate-900/70 hover:to-slate-800/50 border border-white/10 hover:border-emerald-500/30 rounded-lg p-5 transition-all duration-300 hover:shadow-lg hover:shadow-emerald-500/10">
      {/* Header with Name and Actions */}
      <div className="flex items-start justify-between gap-4 mb-4">
        <div className="flex-1 min-w-0">
          <h3 className="text-lg font-bold text-white truncate">
            {member.name}
          </h3>
          <p className="text-emerald-400 text-sm font-medium">
            ID: {member.id}
          </p>
        </div>

        {/* Action Buttons */}
        <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <button
            onClick={() => onEdit(member)}
            title="Edit member"
            className="p-2 rounded-lg bg-blue-500/20 hover:bg-blue-500/30 border border-blue-500/30 hover:border-blue-500/50 text-blue-400 transition-all duration-200 flex-shrink-0"
          >
            <Edit2 size={18} />
          </button>
          <button
            onClick={() => onDelete(member)}
            title="Delete member"
            className="p-2 rounded-lg bg-red-500/20 hover:bg-red-500/30 border border-red-500/30 hover:border-red-500/50 text-red-400 transition-all duration-200 flex-shrink-0"
          >
            <Trash2 size={18} />
          </button>
        </div>
      </div>

      {/* Contact Information */}
      <div className="space-y-2.5 mb-4">
        {/* Email */}
        <div className="flex items-start gap-3">
          <Mail size={16} className="text-cyan-400 flex-shrink-0 mt-0.5" />
          <div className="min-w-0 flex-1">
            <p className="text-white/60 text-xs uppercase tracking-wide">Email</p>
            <p className="text-white/80 text-sm break-all">{member.email}</p>
          </div>
        </div>

        {/* Phone */}
        {member.phone && (
          <div className="flex items-start gap-3">
            <Phone size={16} className="text-blue-400 flex-shrink-0 mt-0.5" />
            <div className="min-w-0 flex-1">
              <p className="text-white/60 text-xs uppercase tracking-wide">Phone</p>
              <p className="text-white/80 text-sm">{member.phone}</p>
            </div>
          </div>
        )}

        {/* Location */}
        {member.county && (
          <div className="flex items-start gap-3">
            <MapPin size={16} className="text-emerald-400 flex-shrink-0 mt-0.5" />
            <div className="min-w-0 flex-1">
              <p className="text-white/60 text-xs uppercase tracking-wide">Location</p>
              <p className="text-white/80 text-sm">
                {member.subCounty && `${member.subCounty}, `}{member.county}
              </p>
            </div>
          </div>
        )}
      </div>

      {/* Footer with ID Number and Joined Date */}
      <div className="grid grid-cols-2 gap-4 pt-4 border-t border-white/10">
        {member.idNumber && (
          <div>
            <p className="text-white/60 text-xs uppercase tracking-wide mb-1">National ID</p>
            <p className="text-white/80 text-sm font-medium">{member.idNumber}</p>
          </div>
        )}

        {member.joinedDate && (
          <div>
            <p className="text-white/60 text-xs uppercase tracking-wide mb-1">Joined</p>
            <p className="text-white/80 text-sm font-medium">{formatDate(member.joinedDate)}</p>
          </div>
        )}
      </div>
    </div>
  )
}

export default MemberCard
