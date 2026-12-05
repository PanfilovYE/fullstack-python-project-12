import { Box, Button, Group, ScrollArea, Stack, Text, TextInput } from '@mantine/core'
import { useForm } from '@mantine/form'
import useUiStore from '../store/uiStore.js'

const MessagesBox = ({ channels, messages }) => {
  const currentChannelId = useUiStore((state) => state.currentChannelId)

  const currentChannel = channels.find((channel) => channel.id === currentChannelId)
  const channelMessages = messages.filter((message) => message.channelId === currentChannelId)

  const form = useForm({
    initialValues: {
      body: '',
    },
  })

  const handleSubmit = form.onSubmit(() => {
    // Отправка сообщения будет реализована на следующем шаге
  })

  return (
    <Box flex={1} style={{ display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
      <Box p="md" bg="gray.0" style={{ borderBottom: '1px solid var(--mantine-color-gray-3)' }}>
        <Text fw={700} size="sm">
          # {currentChannel?.name ?? ''}
        </Text>
        <Text c="dimmed" size="xs">
          {channelMessages.length} сообщений
        </Text>
      </Box>

      <ScrollArea flex={1} p="md">
        <Stack gap="xs">
          {channelMessages.map((message) => (
            <Box key={message.id}>
              <Text span fw={700}>
                {message.username}:{' '}
              </Text>
              <Text span>{message.body}</Text>
            </Box>
          ))}
        </Stack>
      </ScrollArea>

      <Box p="md" style={{ borderTop: '1px solid var(--mantine-color-gray-3)' }}>
        <form onSubmit={handleSubmit}>
          <Group gap="xs">
            <TextInput
              flex={1}
              placeholder="Введите сообщение..."
              aria-label="Новое сообщение"
              {...form.getInputProps('body')}
            />
            <Button type="submit">Отправить</Button>
          </Group>
        </form>
      </Box>
    </Box>
  )
}

export default MessagesBox
