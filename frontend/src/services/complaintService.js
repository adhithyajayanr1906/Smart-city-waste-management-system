import API from '../api/axios'

const complaintService = {
  getComplaints: async () => {
    const response = await API.get('/complaints')
    return response.data
  },

  getComplaintById: async (id) => {
    const response = await API.get(`/complaints/${id}`)
    return response.data
  },

  createComplaint: async (complaintData) => {
    const response = await API.post('/complaints', complaintData)
    return response.data
  },

  updateComplaint: async (id, complaintData) => {
    const response = await API.put(`/complaints/${id}`, complaintData)
    return response.data
  },

  deleteComplaint: async (id) => {
    const response = await API.delete(`/complaints/${id}`)
    return response.data
  },

  getComplaintsByUser: async (userId) => {
    const response = await API.get(`/complaints/user/${userId}`)
    return response.data
  },

  assignDriver: async (id, driverId) => {
    const response = await API.patch(`/complaints/${id}/assign`, null, {
      params: { driverId }
    })
    return response.data
  },

  resolveComplaint: async (id, resolutionDetails) => {
    const response = await API.patch(`/complaints/${id}/resolve`, null, {
      params: { resolutionDetails }
    })
    return response.data
  }
}

export default complaintService
