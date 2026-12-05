import { createContext, useContext } from 'react'
import { createStore, useStore } from 'zustand'
import { persist } from 'zustand/middleware'

export const createAuthStore = () => createStore(
  persist(
    (set) => ({
      token: null,
      username: null,
      login: ({ token, username }) => set({ token, username }),
      logout: () => set({ token: null, username: null }),
    }),
    {
      name: 'userId',
    },
  ),
)

export const AuthStoreContext = createContext(null)

export const useAuthStore = (selector) => {
  const store = useContext(AuthStoreContext)
  if (!store) {
    throw new Error('AuthStoreContext is not provided')
  }
  return useStore(store, selector)
}

export const useAuthStoreApi = () => {
  const store = useContext(AuthStoreContext)
  if (!store) {
    throw new Error('AuthStoreContext is not provided')
  }
  return store
}

export default useAuthStore
