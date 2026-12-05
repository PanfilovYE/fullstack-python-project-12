import { Box, Button, Group, ScrollArea, Stack, Text } from '@mantine/core'
import useUiStore from '../store/uiStore.js'

const ChannelsList = ({ channels }) => {
  const currentChannelId = useUiStore((state) => state.currentChannelId)
  const setCurrentChannelId = useUiStore((state) => state.setCurrentChannelId)

  return (
    <Box
      w={{ base: 200, sm: 260 }}
      bg="gray.0"
      p="md"
      style={{ borderRight: '1px solid var(--mantine-color-gray-3)', display: 'flex', flexDirection: 'column' }}
    >
      <Group justify="space-between" mb="md">
        <Text fw={700} size="sm">
          Каналы
        </Text>
      </Group>
      <ScrollArea flex={1}>
        <Stack gap={4}>
          {channels.map((channel) => {
            const isActive = channel.id === currentChannelId
            return (
              <Button
                key={channel.id}
                variant={isActive ? 'filled' : 'subtle'}
                color={isActive ? 'blue' : 'gray'}
                justify="flex-start"
                fullWidth
                onClick={() => setCurrentChannelId(channel.id)}
              >
                # {channel.name}
              </Button>
            )
          })}
        </Stack>
      </ScrollArea>
    </Box>
  )
}

export default ChannelsList
