import { Anchor, Box, Center, Stack, Text, Title } from '@mantine/core'
import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import Navbar from '../components/Navbar.jsx'

const NotFoundPage = () => {
  const { t } = useTranslation()

  return (
    <Box mih="100vh" bg="gray.0" style={{ display: 'flex', flexDirection: 'column' }}>
      <Navbar />
      <Center flex={1} py="xl">
        <Stack align="center" gap="sm">
          <Title order={1} size="4rem" c="dimmed">
            {t('notFound.code')}
          </Title>
          <Title order={2}>{t('notFound.title')}</Title>
          <Text c="dimmed">
            {t('notFound.description')}
            <Anchor component={Link} to="/">
              {t('notFound.homeLink')}
            </Anchor>
          </Text>
        </Stack>
      </Center>
    </Box>
  )
}

export default NotFoundPage
