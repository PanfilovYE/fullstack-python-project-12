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

const SignupPage = () => {
  const { t } = useTranslation()
  const { signupUser } = useApi()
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
          return t('validation.required')
        }
        if (trimmed.length < 3 || trimmed.length > 20) {
          return t('validation.range3to20')
        }
        return null
      },
      password: (value) => {
        if (!value) {
          return t('validation.required')
        }
        if (value.length < 6) {
          return t('validation.min6')
        }
        return null
      },
      confirmPassword: (value, values) => {
        if (!value) {
          return t('validation.required')
        }
        if (value !== values.password) {
          return t('validation.mustMatch')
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
        setSignupError(t('signup.userExists'))
      } else {
        setSignupError(t('signup.networkError'))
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
              {t('signup.title')}
            </Title>
            <form onSubmit={handleSubmit}>
              <Stack>
                <TextInput
                  label={t('signup.username')}
                  placeholder={t('signup.usernamePlaceholder')}
                  data-autofocus
                  disabled={isSubmitting}
                  {...form.getInputProps('username')}
                />
                <PasswordInput
                  label={t('signup.password')}
                  placeholder={t('signup.passwordPlaceholder')}
                  disabled={isSubmitting}
                  {...form.getInputProps('password')}
                />
                <PasswordInput
                  label={t('signup.confirmPassword')}
                  placeholder={t('signup.confirmPasswordPlaceholder')}
                  disabled={isSubmitting}
                  {...form.getInputProps('confirmPassword')}
                />
                {signupError && (
                  <Text c="red" size="sm">
                    {signupError}
                  </Text>
                )}
                <Button type="submit" fullWidth mt="md" loading={isSubmitting}>
                  {t('signup.submit')}
                </Button>
              </Stack>
            </form>
            <Text ta="center" mt="md" size="sm">
              {t('signup.hasAccount')}{' '}
              <Anchor component={Link} to="/login">
                {t('signup.loginLink')}
              </Anchor>
            </Text>
          </Paper>
        </Container>
      </Center>
    </Box>
  )
}

export default SignupPage
