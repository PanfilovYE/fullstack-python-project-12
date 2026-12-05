import { Anchor, Box, Center, Stack, Text, Title } from '@mantine/core'
import { Link } from 'react-router-dom'
import Navbar from '../components/Navbar.jsx'

const NotFoundPage = () => (
  <Box mih="100vh" bg="gray.0" style={{ display: 'flex', flexDirection: 'column' }}>
    <Navbar />
    <Center flex={1} py="xl">
      <Stack align="center" gap="sm">
        <Title order={1} size="4rem" c="dimmed">
          404
        </Title>
        <Title order={2}>Страница не найдена</Title>
        <Text c="dimmed">
          Но вы можете перейти{' '}
          <Anchor component={Link} to="/">
            на главную страницу
          </Anchor>
        </Text>
      </Stack>
    </Center>
  </Box>
)

export default NotFoundPage
