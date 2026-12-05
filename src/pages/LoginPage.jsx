import {
  Button,
  Center,
  Container,
  Paper,
  PasswordInput,
  Stack,
  TextInput,
  Title,
} from '@mantine/core'
import { useForm } from '@mantine/form'

const LoginPage = () => {
  const form = useForm({
    initialValues: {
      username: '',
      password: '',
    },
  })

  const handleSubmit = form.onSubmit(() => {
    // Отправка формы будет реализована на следующем шаге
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
                {...form.getInputProps('username')}
              />
              <PasswordInput
                label="Пароль"
                placeholder="Пароль"
                required
                {...form.getInputProps('password')}
              />
              <Button type="submit" fullWidth mt="md">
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
