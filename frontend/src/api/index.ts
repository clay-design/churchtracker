import api from './axiosConfig'

// Summary endpoint for dashboard KPIs
export async function getSummary() {
  try {
    const response = await api.get('/contributions/summary')
    return response.data
  } catch (error) {
    console.error('Error fetching summary:', error)
    throw error
  }
}

// Get all contributions
export async function getContributions() {
  try {
    const response = await api.get('/contributions')
    return response.data
  } catch (error) {
    console.error('Error fetching contributions:', error)
    throw error
  }
}

// Get all members
export async function getMembers() {
  try {
    const response = await api.get('/members')
    return response.data
  } catch (error) {
    console.error('Error fetching members:', error)
    throw error
  }
}

// Get contributions by member ID
export async function getContributionsByMember(memberId: number) {
  try {
    const response = await api.get(`/contributions/member/${memberId}`)
    return response.data
  } catch (error) {
    console.error(`Error fetching contributions for member ${memberId}:`, error)
    throw error
  }
}

// Get contributions by type
export async function getContributionsByType(type: string) {
  try {
    const response = await api.get(`/contributions/type/${type}`)
    return response.data
  } catch (error) {
    console.error(`Error fetching contributions of type ${type}:`, error)
    throw error
  }
}

// Get contributions within date range
export async function getContributionsByDateRange(startDate: string, endDate: string) {
  try {
    const response = await api.get('/contributions/date-range', {
      params: { start: startDate, end: endDate }
    })
    return response.data
  } catch (error) {
    console.error(`Error fetching contributions between ${startDate} and ${endDate}:`, error)
    throw error
  }
}

// Get member by ID
export async function getMemberById(memberId: number) {
  try {
    const response = await api.get(`/members/${memberId}`)
    return response.data
  } catch (error) {
    console.error(`Error fetching member ${memberId}:`, error)
    throw error
  }
}

// Get members by county
export async function getMembersByCounty(county: string) {
  try {
    const response = await api.get(`/members/county/${county}`)
    return response.data
  } catch (error) {
    console.error(`Error fetching members in county ${county}:`, error)
    throw error
  }
}

// Create new contribution
export async function createContribution(contributionData: any) {
  try {
    const response = await api.post('/contributions/add', contributionData)
    return response.data
  } catch (error) {
    console.error('Error creating contribution:', error)
    throw error
  }
}

// Create new member
export async function createMember(memberData: any) {
  try {
    const response = await api.post('/members', memberData)
    return response.data
  } catch (error) {
    console.error('Error creating member:', error)
    throw error
  }
}

// Update contribution
export async function updateContribution(contributionId: number, contributionData: any) {
  try {
    const response = await api.put(`/contributions/${contributionId}`, contributionData)
    return response.data
  } catch (error) {
    console.error(`Error updating contribution ${contributionId}:`, error)
    throw error
  }
}

// Update member
export async function updateMember(memberId: number, memberData: any) {
  try {
    const response = await api.put(`/members/${memberId}`, memberData)
    return response.data
  } catch (error) {
    console.error(`Error updating member ${memberId}:`, error)
    throw error
  }
}

// Delete contribution
export async function deleteContribution(contributionId: number) {
  try {
    await api.delete(`/contributions/${contributionId}`)
  } catch (error) {
    console.error(`Error deleting contribution ${contributionId}:`, error)
    throw error
  }
}

// Delete member
export async function deleteMember(memberId: number) {
  try {
    await api.delete(`/members/${memberId}`)
  } catch (error) {
    console.error(`Error deleting member ${memberId}:`, error)
    throw error
  }
}

export default api
