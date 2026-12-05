import { createContext, useContext } from 'react'
import { createStore, useStore } from 'zustand'

export const DEFAULT_CHANNEL_ID = '1'

export const createUiStore = () => createStore((set) => ({
  currentChannelId: DEFAULT_CHANNEL_ID,
  modal: {
    type: null,
    channelId: null,
  },
  setCurrentChannelId: (id) => set({ currentChannelId: id }),
  openModal: (type, channelId = null) => set({ modal: { type, channelId } }),
  closeModal: () => set({ modal: { type: null, channelId: null } }),
  resetUi: () => set({
    currentChannelId: DEFAULT_CHANNEL_ID,
    modal: { type: null, channelId: null },
  }),
}))

export const UiStoreContext = createContext(null)

export const useUiStore = (selector) => {
  const store = useContext(UiStoreContext)
  if (!store) {
    throw new Error('UiStoreContext is not provided')
  }
  return useStore(store, selector)
}

export default useUiStore
