import { Button, Group, Modal, Stack, Text } from '@mantine/core'
import { notifications } from '@mantine/notifications'
import { useMutation, useQueryClient } from '@tanstack/react-query'
import { useTranslation } from 'react-i18next'
import { useApi } from '../../api/chatApi.js'
import useUiStore, { DEFAULT_CHANNEL_ID } from '../../store/uiStore.js'

const RemoveChannelModal = () => {
  const { t } = useTranslation()
  const { removeChannel } = useApi()
  const channelId = useUiStore((state) => state.modal.channelId)
  const currentChannelId = useUiStore((state) => state.currentChannelId)
  const setCurrentChannelId = useUiStore((state) => state.setCurrentChannelId)
  const closeModal = useUiStore((state) => state.closeModal)
  const queryClient = useQueryClient()

  const mutation = useMutation({
    mutationFn: (id) => removeChannel(id),
    onSuccess: () => {
      queryClient.setQueryData(['channels'], (oldChannels = []) =>
        oldChannels.filter((ch) => ch.id !== channelId),
      )
      queryClient.setQueryData(['messages'], (oldMessages = []) =>
        oldMessages.filter((msg) => msg.channelId !== channelId),
      )
      if (currentChannelId === channelId) {
        setCurrentChannelId(DEFAULT_CHANNEL_ID)
      }
      notifications.show({
        message: t('notifications.channelRemoved'),
        color: 'green',
      })
      closeModal()
    },
    onError: () => {
      notifications.show({
        message: t('notifications.networkError'),
        color: 'red',
      })
    },
  })

  return (
    <Modal opened onClose={closeModal} title={t('modals.remove.title')}>
      <Stack>
        <Text>{t('modals.remove.body')}</Text>
        <Group justify="flex-end">
          <Button variant="default" onClick={closeModal} disabled={mutation.isPending}>
            {t('modals.remove.cancel')}
          </Button>
          <Button
            color="red"
            onClick={() => mutation.mutate(channelId)}
            loading={mutation.isPending}
          >
            {t('modals.remove.submit')}
          </Button>
        </Group>
      </Stack>
    </Modal>
  )
}

export default RemoveChannelModal
