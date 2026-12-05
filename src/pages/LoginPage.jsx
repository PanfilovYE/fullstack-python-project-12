import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import axios from 'axios'
import {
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
import useAuthStore from '../store/authStore.js'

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
      const response = await axios.post('/api/v1/login', values)
      login(response.data)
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
    <Center mih="100vh" bg="gray.0">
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
        </Paper>
      </Container>
    </Center>
  )
}

export default LoginPage
