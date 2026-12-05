import { Anchor, Box, Button, Container, Group } from '@mantine/core'
import { Link } from 'react-router-dom'
import useAuthStore from '../store/authStore.js'
import useUiStore from '../store/uiStore.js'

const Navbar = () => {
  const token = useAuthStore((state) => state.token)
  const logout = useAuthStore((state) => state.logout)
  const resetUi = useUiStore((state) => state.resetUi)

  const handleLogout = () => {
    resetUi()
    logout()
  }

  return (
    <Box
      component="header"
      py="sm"
      bg="white"
      style={{ borderBottom: '1px solid var(--mantine-color-gray-3)' }}
    >
      <Container size="xl">
        <Group justify="space-between">
          <Anchor component={Link} to="/" fw={700} size="lg" underline="never" c="dark">
            Hexlet Chat
          </Anchor>
          {token && (
            <Button variant="filled" size="sm" onClick={handleLogout}>
              Выйти
            </Button>
          )}
        </Group>
      </Container>
    </Box>
  )
}

export default Navbar
