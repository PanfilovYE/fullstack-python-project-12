import { useEffect, useRef } from 'react'
import { Button, Group, Modal, Stack, TextInput } from '@mantine/core'
import { useForm } from '@mantine/form'
import { useMutation, useQueryClient } from '@tanstack/react-query'
import { renameChannel } from '../../api/chatApi.js'
import useUiStore from '../../store/uiStore.js'

const RenameChannelModal = ({ channels }) => {
  const channelId = useUiStore((state) => state.modal.channelId)
  const closeModal = useUiStore((state) => state.closeModal)
  const queryClient = useQueryClient()
  const inputRef = useRef(null)

  const targetChannel = channels.find((ch) => ch.id === channelId)

  const form = useForm({
    initialValues: {
      name: targetChannel?.name ?? '',
    },
    validate: {
      name: (value) => {
        const trimmed = value.trim()
        if (trimmed.length < 3 || trimmed.length > 20) {
          return 'От 3 до 20 символов'
        }
        if (channels.some((ch) => ch.name === trimmed && ch.id !== channelId)) {
          return 'Должно быть уникальным'
        }
        return null
      },
    },
  })

  useEffect(() => {
    const timer = setTimeout(() => {
      inputRef.current?.select()
    }, 50)
    return () => clearTimeout(timer)
  }, [])

  const mutation = useMutation({
    mutationFn: ({ id, name }) => renameChannel({ id, name }),
    onSuccess: (updatedChannel) => {
      queryClient.setQueryData(['channels'], (oldChannels = []) =>
        oldChannels.map((ch) => (ch.id === updatedChannel.id ? updatedChannel : ch)),
      )
      closeModal()
    },
  })

  const handleSubmit = form.onSubmit((values) => {
    mutation.mutate({ id: channelId, name: values.name.trim() })
  })

  return (
    <Modal opened onClose={closeModal} title="Переименовать канал">
      <form onSubmit={handleSubmit}>
        <Stack>
          <TextInput
            ref={inputRef}
            label="Имя канала"
            data-autofocus
            disabled={mutation.isPending}
            {...form.getInputProps('name')}
          />
          <Group justify="flex-end">
            <Button variant="default" onClick={closeModal} disabled={mutation.isPending}>
              Отменить
            </Button>
            <Button type="submit" loading={mutation.isPending}>
              Отправить
            </Button>
          </Group>
        </Stack>
      </form>
    </Modal>
  )
}

export default RenameChannelModal
