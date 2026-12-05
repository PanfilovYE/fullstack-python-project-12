import { Box, Button, Container, Group, Title } from '@mantine/core'
import useAuthStore from '../store/authStore.js'
import useUiStore from '../store/uiStore.js'

const Navbar = () => {
  const logout = useAuthStore((state) => state.logout)
  const resetUi = useUiStore((state) => state.resetUi)

  const handleLogout = () => {
    resetUi()
    logout()
  }

  return (
    <Box component="header" py="sm" bg="white" style={{ borderBottom: '1px solid var(--mantine-color-gray-3)' }}>
      <Container size="xl">
        <Group justify="space-between">
          <Title order={4}>Hexlet Chat</Title>
          <Button variant="filled" size="sm" onClick={handleLogout}>
            Выйти
          </Button>
        </Group>
      </Container>
    </Box>
  )
}

export default Navbar
