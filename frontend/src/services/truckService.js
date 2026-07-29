import API from '../api/axios'

const truckService = {
  getTrucks: async () => {
    const response = await API.get('/trucks')
    return response.data
  },

  getTruckById: async (id) => {
    const response = await API.get(`/trucks/${id}`)
    return response.data
  },

  createTruck: async (truckData) => {
    const response = await API.post('/trucks', truckData)
    return response.data
  },

  updateTruck: async (id, truckData) => {
    const response = await API.put(`/trucks/${id}`, truckData)
    return response.data
  },

  deleteTruck: async (id) => {
    const response = await API.delete(`/trucks/${id}`)
    return response.data
  }
}

export default truckService
