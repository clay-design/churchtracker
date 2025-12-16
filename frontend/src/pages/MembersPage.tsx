import React, { useState, useEffect } from 'react'
import { Plus, Search, Loader, AlertCircle } from 'lucide-react'
import MemberForm from '../components/MemberForm'
import MemberCard from '../components/MemberCard'
import DeleteConfirmationModal from '../components/DeleteConfirmationModal'
import { getMembers } from '../api'

const MembersPage: React.FC = () => {
  const [members, setMembers] = useState<any[]>([])
  const [filteredMembers, setFilteredMembers] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  // Form states
  const [isFormOpen, setIsFormOpen] = useState(false)
  const [selectedMember, setSelectedMember] = useState<any>(null)
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false)
  const [memberToDelete, setMemberToDelete] = useState<any>(null)

  // Filter states
  const [searchQuery, setSearchQuery] = useState('')
  const [filterCounty, setFilterCounty] = useState('')
  const [sortBy, setSortBy] = useState('name')

  // Unique counties for filter
  const counties = Array.from(new Set(members.map(m => m.county).filter(Boolean))).sort()

  // Load members
  useEffect(() => {
    loadMembers()
  }, [])

  // Filter and sort members
  useEffect(() => {
    let filtered = [...members]

    // Search filter (name, email, phone)
    if (searchQuery) {
      const query = searchQuery.toLowerCase()
      filtered = filtered.filter(m =>
        m.name.toLowerCase().includes(query) ||
        m.email.toLowerCase().includes(query) ||
        (m.phone && m.phone.includes(query))
      )
    }

    // County filter
    if (filterCounty) {
      filtered = filtered.filter(m => m.county === filterCounty)
    }

    // Sort
    if (sortBy === 'name') {
      filtered.sort((a, b) => a.name.localeCompare(b.name))
    } else if (sortBy === 'joined') {
      filtered.sort((a, b) => {
        const dateA = new Date(a.joinedDate || 0)
        const dateB = new Date(b.joinedDate || 0)
        return dateB.getTime() - dateA.getTime()
      })
    } else if (sortBy === 'county') {
      filtered.sort((a, b) => (a.county || '').localeCompare(b.county || ''))
    }

    setFilteredMembers(filtered)
  }, [members, searchQuery, filterCounty, sortBy])

  const loadMembers = async () => {
    setLoading(true)
    setError(null)
    try {
      const data = await getMembers()
      setMembers(data || [])
    } catch (err) {
      console.error('Error loading members:', err)
      setError('Failed to load members. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  const handleAddMember = () => {
    setSelectedMember(null)
    setIsFormOpen(true)
  }

  const handleEditMember = (member: any) => {
    setSelectedMember(member)
    setIsFormOpen(true)
  }

  const handleDeleteMember = (member: any) => {
    setMemberToDelete(member)
    setIsDeleteModalOpen(true)
  }

  const handleFormClose = () => {
    setIsFormOpen(false)
    setSelectedMember(null)
  }

  const handleFormSuccess = () => {
    loadMembers()
  }

  const handleDeleteSuccess = () => {
    loadMembers()
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 p-4 md:p-8">
      <div className="max-w-7xl mx-auto">
        {/* Page Header */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-8">
          <div>
            <h1 className="text-4xl font-bold text-white mb-2">Members</h1>
            <p className="text-white/60">
              Manage church members, their information, and contributions
            </p>
          </div>
          <button
            onClick={handleAddMember}
            className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-emerald-500 to-cyan-500 hover:from-emerald-600 hover:to-cyan-600 text-white font-medium rounded-lg transition-all duration-300 shadow-lg hover:shadow-emerald-500/30"
          >
            <Plus size={20} />
            Add Member
          </button>
        </div>

        {/* Filters Section */}
        <div className="bg-gradient-to-br from-slate-900/50 to-slate-800/30 border border-white/10 rounded-lg p-6 mb-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {/* Search */}
            <div>
              <label className="block text-sm font-medium text-white/80 mb-2">
                Search
              </label>
              <div className="relative">
                <Search size={18} className="absolute left-3 top-3 text-white/40" />
                <input
                  type="text"
                  placeholder="Name, email, or phone..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 bg-white/5 border border-white/10 hover:border-white/20 rounded-lg text-white placeholder-white/40 focus:outline-none focus:ring-2 focus:ring-emerald-500/50 focus:border-transparent transition-all"
                />
              </div>
            </div>

            {/* County Filter */}
            <div>
              <label className="block text-sm font-medium text-white/80 mb-2">
                County
              </label>
              <select
                value={filterCounty}
                onChange={(e) => setFilterCounty(e.target.value)}
                className="w-full px-4 py-2 bg-white/5 border border-white/10 hover:border-white/20 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-emerald-500/50 focus:border-transparent transition-all"
              >
                <option value="">All Counties</option>
                {counties.map(county => (
                  <option key={county} value={county} className="bg-slate-900">
                    {county}
                  </option>
                ))}
              </select>
            </div>

            {/* Sort */}
            <div>
              <label className="block text-sm font-medium text-white/80 mb-2">
                Sort By
              </label>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="w-full px-4 py-2 bg-white/5 border border-white/10 hover:border-white/20 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-emerald-500/50 focus:border-transparent transition-all"
              >
                <option value="name" className="bg-slate-900">Name (A-Z)</option>
                <option value="joined" className="bg-slate-900">Recently Joined</option>
                <option value="county" className="bg-slate-900">County</option>
              </select>
            </div>

            {/* Results Count */}
            <div>
              <label className="block text-sm font-medium text-white/80 mb-2">
                Results
              </label>
              <div className="px-4 py-2 bg-white/5 border border-white/10 rounded-lg flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-emerald-400"></div>
                <span className="text-white font-medium">
                  {filteredMembers.length} of {members.length}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Error State */}
        {error && (
          <div className="flex items-center gap-3 p-4 bg-red-500/10 border border-red-500/30 rounded-lg mb-8">
            <AlertCircle size={20} className="text-red-400 flex-shrink-0" />
            <div>
              <p className="text-red-300 font-medium">Error loading members</p>
              <p className="text-red-200/70 text-sm">{error}</p>
            </div>
            <button
              onClick={loadMembers}
              className="ml-auto px-4 py-2 bg-red-500/20 hover:bg-red-500/30 text-red-300 rounded-lg text-sm font-medium transition-all"
            >
              Retry
            </button>
          </div>
        )}

        {/* Loading State */}
        {loading ? (
          <div className="flex items-center justify-center py-24">
            <div className="text-center">
              <div className="w-12 h-12 border-4 border-emerald-500/20 border-t-emerald-500 rounded-full animate-spin mx-auto mb-4"></div>
              <p className="text-white/60">Loading members...</p>
            </div>
          </div>
        ) : filteredMembers.length === 0 ? (
          // Empty State
          <div className="text-center py-24">
            <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-emerald-500/10 border border-emerald-500/20 mb-4">
              <AlertCircle size={32} className="text-emerald-400" />
            </div>
            <h3 className="text-xl font-bold text-white mb-2">
              {members.length === 0 ? 'No Members Yet' : 'No Results Found'}
            </h3>
            <p className="text-white/60 mb-6">
              {members.length === 0
                ? 'Start by adding your first member to the system'
                : 'Try adjusting your filters or search query'}
            </p>
            {members.length === 0 && (
              <button
                onClick={handleAddMember}
                className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-emerald-500 to-cyan-500 hover:from-emerald-600 hover:to-cyan-600 text-white font-medium rounded-lg transition-all duration-300"
              >
                <Plus size={20} />
                Add First Member
              </button>
            )}
          </div>
        ) : (
          // Members Grid
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredMembers.map(member => (
              <MemberCard
                key={member.id}
                member={member}
                onEdit={handleEditMember}
                onDelete={handleDeleteMember}
              />
            ))}
          </div>
        )}
      </div>

      {/* Modals */}
      <MemberForm
        member={selectedMember}
        isOpen={isFormOpen}
        onClose={handleFormClose}
        onSuccess={handleFormSuccess}
      />

      <DeleteConfirmationModal
        member={memberToDelete}
        isOpen={isDeleteModalOpen}
        onClose={() => {
          setIsDeleteModalOpen(false)
          setMemberToDelete(null)
        }}
        onSuccess={handleDeleteSuccess}
      />
    </div>
  )
}

export default MembersPage
