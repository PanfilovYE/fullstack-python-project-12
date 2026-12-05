import '@mantine/core/styles.css'
import { MantineProvider } from '@mantine/core'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import useUiStore, { DEFAULT_CHANNEL_ID } from './store/uiStore.js'
import App from './App.jsx'

const init = async (socket) => {
  const queryClient = new QueryClient({
    defaultOptions: {
      queries: {
        refetchOnWindowFocus: false,
      },
    },
  })

  socket.on('newMessage', (payload) => {
    queryClient.setQueryData(['messages'], (oldMessages = []) => {
      if (oldMessages.some((msg) => msg.id === payload.id)) {
        return oldMessages
      }
      return [...oldMessages, payload]
    })
  })

  socket.on('newChannel', (payload) => {
    queryClient.setQueryData(['channels'], (oldChannels = []) => {
      if (oldChannels.some((ch) => ch.id === payload.id)) {
        return oldChannels
      }
      return [...oldChannels, payload]
    })
  })

  socket.on('renameChannel', (payload) => {
    queryClient.setQueryData(['channels'], (oldChannels = []) =>
      oldChannels.map((ch) => (ch.id === payload.id ? { ...ch, name: payload.name } : ch)),
    )
  })

  socket.on('removeChannel', ({ id }) => {
    queryClient.setQueryData(['channels'], (oldChannels = []) =>
      oldChannels.filter((ch) => ch.id !== id),
    )
    queryClient.setQueryData(['messages'], (oldMessages = []) =>
      oldMessages.filter((msg) => msg.channelId !== id),
    )
    const { currentChannelId, setCurrentChannelId } = useUiStore.getState()
    if (currentChannelId === id) {
      setCurrentChannelId(DEFAULT_CHANNEL_ID)
    }
  })

  return (
    <QueryClientProvider client={queryClient}>
      <MantineProvider>
        <App socket={socket} />
      </MantineProvider>
    </QueryClientProvider>
  )
}

export default init
