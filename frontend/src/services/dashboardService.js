import API from '../api/axios'

const dashboardService = {
  getStats: async () => {
    const response = await API.get('/dashboard/stats')
    return response.data
  }
}

export default dashboardService
