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
import { signupUser } from '../api/chatApi.js'
import useAuthStore from '../store/authStore.js'
import Navbar from '../components/Navbar.jsx'

const SignupPage = () => {
  const [signupError, setSignupError] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)
  const login = useAuthStore((state) => state.login)
  const navigate = useNavigate()

  const form = useForm({
    initialValues: {
      username: '',
      password: '',
      confirmPassword: '',
    },
    validate: {
      username: (value) => {
        const trimmed = value.trim()
        if (!trimmed) {
          return 'Обязательное поле'
        }
        if (trimmed.length < 3 || trimmed.length > 20) {
          return 'От 3 до 20 символов'
        }
        return null
      },
      password: (value) => {
        if (!value) {
          return 'Обязательное поле'
        }
        if (value.length < 6) {
          return 'Не менее 6 символов'
        }
        return null
      },
      confirmPassword: (value, values) => {
        if (!value) {
          return 'Обязательное поле'
        }
        if (value !== values.password) {
          return 'Пароли должны совпадать'
        }
        return null
      },
    },
  })

  const handleSubmit = form.onSubmit(async (values) => {
    setSignupError('')
    setIsSubmitting(true)
    try {
      const data = await signupUser({
        username: values.username.trim(),
        password: values.password,
      })
      login(data)
      navigate('/')
    } catch (error) {
      if (error.response?.status === 409) {
        setSignupError('Такой пользователь уже существует')
      } else {
        setSignupError('Ошибка соединения')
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
              Регистрация
            </Title>
            <form onSubmit={handleSubmit}>
              <Stack>
                <TextInput
                  label="Имя пользователя"
                  placeholder="От 3 до 20 символов"
                  data-autofocus
                  disabled={isSubmitting}
                  {...form.getInputProps('username')}
                />
                <PasswordInput
                  label="Пароль"
                  placeholder="Не менее 6 символов"
                  disabled={isSubmitting}
                  {...form.getInputProps('password')}
                />
                <PasswordInput
                  label="Подтвердите пароль"
                  placeholder="Пароли должны совпадать"
                  disabled={isSubmitting}
                  {...form.getInputProps('confirmPassword')}
                />
                {signupError && (
                  <Text c="red" size="sm">
                    {signupError}
                  </Text>
                )}
                <Button type="submit" fullWidth mt="md" loading={isSubmitting}>
                  Зарегистрироваться
                </Button>
              </Stack>
            </form>
            <Text ta="center" mt="md" size="sm">
              Уже есть аккаунт?{' '}
              <Anchor component={Link} to="/login">
                Войти
              </Anchor>
            </Text>
          </Paper>
        </Container>
      </Center>
    </Box>
  )
}

export default SignupPage
