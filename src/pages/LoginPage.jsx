import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import {
  Anchor,
  Box,
  Button,
  Center,
  Container,
  Paper,
  PasswordInput,
  Stack,
  Text,
  TextInput,
  Title,
} from '@mantine/core'
import { useForm } from '@mantine/form'
import { useTranslation } from 'react-i18next'
import { useApi } from '../api/chatApi.js'
import useAuthStore from '../store/authStore.js'
import Navbar from '../components/Navbar.jsx'

const LoginPage = () => {
  const { t } = useTranslation()
  const { loginUser } = useApi()
  const [authError, setAuthError] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)
  const login = useAuthStore((state) => state.login)
  const navigate = useNavigate()

  const form = useForm({
    initialValues: {
      username: '',
      password: '',
    },
  })

  const handleSubmit = form.onSubmit(async (values) => {
    setAuthError('')
    setIsSubmitting(true)
    try {
      const data = await loginUser(values)
      login(data)
      navigate('/')
    } catch (error) {
      if (error.response?.status === 401) {
        setAuthError(t('login.authFailed'))
      } else {
        setAuthError(t('login.networkError'))
      }
    } finally {
      setIsSubmitting(false)
    }
  })

  return (
    <Box mih="100vh" bg="gray.0" style={{ display: 'flex', flexDirection: 'column' }}>
      <Navbar />
      <Center flex={1} py="xl">
        <Container size={420} w="100%">
          <Paper withBorder shadow="md" p={30} radius="md">
            <Title order={2} ta="center" mb="lg">
              {t('login.title')}
            </Title>
            <form onSubmit={handleSubmit}>
              <Stack>
                <TextInput
                  label={t('login.username')}
                  placeholder={t('login.username')}
                  required
                  data-autofocus
                  disabled={isSubmitting}
                  error={Boolean(authError)}
                  {...form.getInputProps('username')}
                />
                <PasswordInput
                  label={t('login.password')}
                  placeholder={t('login.password')}
                  required
                  disabled={isSubmitting}
                  error={Boolean(authError)}
                  {...form.getInputProps('password')}
                />
                {authError && (
                  <Text c="red" size="sm">
                    {authError}
                  </Text>
                )}
                <Button type="submit" fullWidth mt="md" loading={isSubmitting}>
                  {t('login.submit')}
                </Button>
              </Stack>
            </form>
            <Text ta="center" mt="md" size="sm">
              {t('login.noAccount')}{' '}
              <Anchor component={Link} to="/signup">
                {t('login.signupLink')}
              </Anchor>
            </Text>
          </Paper>
        </Container>
      </Center>
    </Box>
  )
}

export default LoginPage
