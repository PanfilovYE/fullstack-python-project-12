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
import { loginUser } from '../api/chatApi.js'
import useAuthStore from '../store/authStore.js'
import Navbar from '../components/Navbar.jsx'

const LoginPage = () => {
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
        setAuthError('Неверные имя пользователя или пароль')
      } else {
        setAuthError('Ошибка соединения')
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
              Войти
            </Title>
            <form onSubmit={handleSubmit}>
              <Stack>
                <TextInput
                  label="Ваш ник"
                  placeholder="Ваш ник"
                  required
                  data-autofocus
                  disabled={isSubmitting}
                  error={Boolean(authError)}
                  {...form.getInputProps('username')}
                />
                <PasswordInput
                  label="Пароль"
                  placeholder="Пароль"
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
                  Войти
                </Button>
              </Stack>
            </form>
            <Text ta="center" mt="md" size="sm">
              Нет аккаунта?{' '}
              <Anchor component={Link} to="/signup">
                Регистрация
              </Anchor>
            </Text>
          </Paper>
        </Container>
      </Center>
    </Box>
  )
}

export default LoginPage
