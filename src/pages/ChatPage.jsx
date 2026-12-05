import { Button, Container, Group, Title } from '@mantine/core'
import useAuthStore from '../store/authStore.js'

const ChatPage = () => {
  const logout = useAuthStore((state) => state.logout)

  return (
    <Container py="md">
      <Group justify="space-between" mb="xl">
        <Title order={3}>Hexlet Chat</Title>
        <Button variant="outline" onClick={logout}>
          Выйти
        </Button>
      </Group>
    </Container>
  )
}

export default ChatPage
