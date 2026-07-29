import API from '../api/axios'

const binService = {
  getBins: async () => {
    const response = await API.get('/bins')
    return response.data
  },

  getBinById: async (id) => {
    const response = await API.get(`/bins/${id}`)
    return response.data
  },

  createBin: async (binData) => {
    const response = await API.post('/bins', binData)
    return response.data
  },

  updateBin: async (id, binData) => {
    const response = await API.put(`/bins/${id}`, binData)
    return response.data
  },

  deleteBin: async (id) => {
    const response = await API.delete(`/bins/${id}`)
    return response.data
  },

  updateFillLevel: async (id, fillLevel) => {
    const response = await API.patch(`/bins/${id}/fill-level`, null, {
      params: { fillLevel }
    })
    return response.data
  }
}

export default binService
