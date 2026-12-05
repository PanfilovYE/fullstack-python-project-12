import axios from 'axios'
import useAuthStore from '../store/authStore.js'

const api = axios.create({
  baseURL: '/api/v1',
})

api.interceptors.request.use((config) => {
  const { token } = useAuthStore.getState()
  if (token) {
    return {
      ...config,
      headers: {
        ...config.headers,
        Authorization: `Bearer ${token}`,
      },
    }
  }
  return config
})

export const loginUser = async (credentials) => {
  const response = await api.post('/login', credentials)
  return response.data
}

export const signupUser = async (credentials) => {
  const response = await api.post('/signup', credentials)
  return response.data
}

export const fetchChannels = async () => {
  const response = await api.get('/channels')
  return response.data
}

export const fetchMessages = async () => {
  const response = await api.get('/messages')
  return response.data
}

export const sendMessage = async (newMessage) => {
  const response = await api.post('/messages', newMessage)
  return response.data
}

export const createChannel = async (name) => {
  const response = await api.post('/channels', { name })
  return response.data
}

export const renameChannel = async ({ id, name }) => {
  const response = await api.patch(`/channels/${id}`, { name })
  return response.data
}

export const removeChannel = async (id) => {
  const response = await api.delete(`/channels/${id}`)
  return response.data
}

export default api
