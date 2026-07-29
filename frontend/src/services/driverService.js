import API from '../api/axios'

const driverService = {
  getDrivers: async () => {
    const response = await API.get('/drivers')
    return response.data
  },

  getDriverById: async (id) => {
    const response = await API.get(`/drivers/${id}`)
    return response.data
  },

  createDriver: async (driverData) => {
    const response = await API.post('/drivers', driverData)
    return response.data
  },

  updateDriver: async (id, driverData) => {
    const response = await API.put(`/drivers/${id}`, driverData)
    return response.data
  },

  deleteDriver: async (id) => {
    const response = await API.delete(`/drivers/${id}`)
    return response.data
  }
}

export default driverService
