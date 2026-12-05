import { Anchor, Center, Stack, Text, Title } from '@mantine/core'
import { Link } from 'react-router-dom'

const NotFoundPage = () => (
  <Center mih="100vh" bg="gray.0">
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
)

export default NotFoundPage
