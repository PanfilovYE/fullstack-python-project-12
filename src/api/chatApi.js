import { createContext, useContext } from 'react'
import axios from 'axios'

export const createApi = (authStore) => {
  const client = axios.create({
    baseURL: '/api/v1',
  })

  client.interceptors.request.use((config) => {
    const { token } = authStore.getState()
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

  return {
    loginUser: async (credentials) => {
      const response = await client.post('/login', credentials)
      return response.data
    },
    signupUser: async (credentials) => {
      const response = await client.post('/signup', credentials)
      return response.data
    },
    fetchChannels: async () => {
      const response = await client.get('/channels')
      return response.data
    },
    fetchMessages: async () => {
      const response = await client.get('/messages')
      return response.data
    },
    sendMessage: async (newMessage) => {
      const response = await client.post('/messages', newMessage)
      return response.data
    },
    createChannel: async (name) => {
      const response = await client.post('/channels', { name })
      return response.data
    },
    renameChannel: async ({ id, name }) => {
      const response = await client.patch(`/channels/${id}`, { name })
      return response.data
    },
    removeChannel: async (id) => {
      const response = await client.delete(`/channels/${id}`)
      return response.data
    },
  }
}

export const ApiContext = createContext(null)

export const useApi = () => {
  const api = useContext(ApiContext)
  if (!api) {
    throw new Error('ApiContext is not provided')
  }
  return api
}
