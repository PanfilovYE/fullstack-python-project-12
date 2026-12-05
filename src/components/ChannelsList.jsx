import { ActionIcon, Box, Button, Group, Menu, ScrollArea, Stack, Text } from '@mantine/core'
import { useTranslation } from 'react-i18next'
import useUiStore from '../store/uiStore.js'

const ChannelsList = ({ channels }) => {
  const { t } = useTranslation()
  const currentChannelId = useUiStore((state) => state.currentChannelId)
  const setCurrentChannelId = useUiStore((state) => state.setCurrentChannelId)
  const openModal = useUiStore((state) => state.openModal)

  return (
    <Box
      w={{ base: 200, sm: 260 }}
      bg="gray.0"
      p="md"
      style={{
        borderRight: '1px solid var(--mantine-color-gray-3)',
        display: 'flex',
        flexDirection: 'column',
        flexShrink: 0,
      }}
    >
      <Group justify="space-between" mb="md">
        <Text fw={700} size="sm">
          {t('channels.title')}
        </Text>
        <Button
          variant="outline"
          size="compact-xs"
          onClick={() => openModal('adding')}
        >
          {t('channels.addButton')}
        </Button>
      </Group>

      <ScrollArea flex={1}>
        <Stack gap={4}>
          {channels.map((channel) => {
            const isActive = channel.id === currentChannelId
            const variant = isActive ? 'filled' : 'subtle'
            const color = isActive ? 'blue' : 'gray'

            if (!channel.removable) {
              return (
                <Button
                  key={channel.id}
                  variant={variant}
                  color={color}
                  justify="flex-start"
                  fullWidth
                  onClick={() => setCurrentChannelId(channel.id)}
                >
                  <Text truncate># {channel.name}</Text>
                </Button>
              )
            }

            return (
              <Button.Group key={channel.id} style={{ width: '100%' }}>
                <Button
                  variant={variant}
                  color={color}
                  justify="flex-start"
                  flex={1}
                  style={{ overflow: 'hidden' }}
                  onClick={() => setCurrentChannelId(channel.id)}
                >
                  <Text truncate># {channel.name}</Text>
                </Button>
                <Menu position="bottom-end" withinPortal>
                  <Menu.Target>
                    <ActionIcon
                      variant={variant}
                      color={color}
                      size="input-sm"
                      aria-label={t('channels.manageAriaLabel')}
                    >
                      ▾
                    </ActionIcon>
                  </Menu.Target>
                  <Menu.Dropdown>
                    <Menu.Item color="red" onClick={() => openModal('removing', channel.id)}>
                      {t('channels.remove')}
                    </Menu.Item>
                    <Menu.Item onClick={() => openModal('renaming', channel.id)}>
                      {t('channels.rename')}
                    </Menu.Item>
                  </Menu.Dropdown>
                </Menu>
              </Button.Group>
            )
          })}
        </Stack>
      </ScrollArea>
    </Box>
  )
}

export default ChannelsList
