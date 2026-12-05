import { useEffect } from 'react'
import { useQuery } from '@tanstack/react-query'
import { Box, Center, Container, Loader, Paper } from '@mantine/core'
import { fetchChannels, fetchMessages } from '../api/chatApi.js'
import useAuthStore from '../store/authStore.js'
import useUiStore from '../store/uiStore.js'
import Navbar from '../components/Navbar.jsx'
import ChannelsList from '../components/ChannelsList.jsx'
import MessagesBox from '../components/MessagesBox.jsx'
import AddChannelModal from '../components/modals/AddChannelModal.jsx'
import RenameChannelModal from '../components/modals/RenameChannelModal.jsx'
import RemoveChannelModal from '../components/modals/RemoveChannelModal.jsx'

const ChatPage = () => {
  const logout = useAuthStore((state) => state.logout)
  const modalType = useUiStore((state) => state.modal.type)

  const {
    data: channels = [],
    isLoading: isChannelsLoading,
    error: channelsError,
  } = useQuery({
    queryKey: ['channels'],
    queryFn: fetchChannels,
    retry: false,
  })

  const {
    data: messages = [],
    isLoading: isMessagesLoading,
    error: messagesError,
  } = useQuery({
    queryKey: ['messages'],
    queryFn: fetchMessages,
    retry: false,
  })

  useEffect(() => {
    const status = channelsError?.response?.status ?? messagesError?.response?.status
    if (status === 401) {
      logout()
    }
  }, [channelsError, messagesError, logout])

  if (isChannelsLoading || isMessagesLoading) {
    return (
      <Center mih="100vh">
        <Loader size="lg" />
      </Center>
    )
  }

  return (
    <Box h="100vh" bg="gray.1" style={{ display: 'flex', flexDirection: 'column' }}>
      <Navbar />
      <Container size="xl" py="md" flex={1} w="100%" style={{ display: 'flex', overflow: 'hidden' }}>
        <Paper withBorder shadow="sm" radius="md" flex={1} style={{ display: 'flex', overflow: 'hidden' }}>
          <ChannelsList channels={channels} />
          <MessagesBox channels={channels} messages={messages} />
        </Paper>
      </Container>

      {modalType === 'adding' && <AddChannelModal channels={channels} />}
      {modalType === 'renaming' && <RenameChannelModal channels={channels} />}
      {modalType === 'removing' && <RemoveChannelModal />}
    </Box>
  )
}

export default ChatPage
