import '@mantine/core/styles.css'
import { MantineProvider } from '@mantine/core'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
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

  return (
    <QueryClientProvider client={queryClient}>
      <MantineProvider>
        <App socket={socket} />
      </MantineProvider>
    </QueryClientProvider>
  )
}

export default init
