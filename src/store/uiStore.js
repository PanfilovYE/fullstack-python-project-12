import { create } from 'zustand'

const DEFAULT_CHANNEL_ID = '1'

const useUiStore = create((set) => ({
  currentChannelId: DEFAULT_CHANNEL_ID,
  setCurrentChannelId: (id) => set({ currentChannelId: id }),
  resetUi: () => set({ currentChannelId: DEFAULT_CHANNEL_ID }),
}))

export default useUiStore
