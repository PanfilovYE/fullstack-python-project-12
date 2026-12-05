import { Button, Group, Modal, Stack, Text } from '@mantine/core'
import { useMutation, useQueryClient } from '@tanstack/react-query'
import { removeChannel } from '../../api/chatApi.js'
import useUiStore, { DEFAULT_CHANNEL_ID } from '../../store/uiStore.js'

const RemoveChannelModal = () => {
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
      closeModal()
    },
  })

  return (
    <Modal opened onClose={closeModal} title="Удалить канал">
      <Stack>
        <Text>Уверены?</Text>
        <Group justify="flex-end">
          <Button variant="default" onClick={closeModal} disabled={mutation.isPending}>
            Отменить
          </Button>
          <Button
            color="red"
            onClick={() => mutation.mutate(channelId)}
            loading={mutation.isPending}
          >
            Удалить
          </Button>
        </Group>
      </Stack>
    </Modal>
  )
}

export default RemoveChannelModal
