import { create } from 'zustand'

export const DEFAULT_CHANNEL_ID = '1'

const useUiStore = create((set) => ({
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

export default useUiStore
