import { Button, Group, Modal, Stack, TextInput } from '@mantine/core'
import { useForm } from '@mantine/form'
import { useMutation, useQueryClient } from '@tanstack/react-query'
import { createChannel } from '../../api/chatApi.js'
import useUiStore from '../../store/uiStore.js'

const AddChannelModal = ({ channels }) => {
  const closeModal = useUiStore((state) => state.closeModal)
  const setCurrentChannelId = useUiStore((state) => state.setCurrentChannelId)
  const queryClient = useQueryClient()

  const form = useForm({
    initialValues: {
      name: '',
    },
    validate: {
      name: (value) => {
        const trimmed = value.trim()
        if (trimmed.length < 3 || trimmed.length > 20) {
          return 'От 3 до 20 символов'
        }
        if (channels.some((ch) => ch.name === trimmed)) {
          return 'Должно быть уникальным'
        }
        return null
      },
    },
  })

  const mutation = useMutation({
    mutationFn: (name) => createChannel(name),
    onSuccess: (newChannel) => {
      queryClient.setQueryData(['channels'], (oldChannels = []) => {
        if (oldChannels.some((ch) => ch.id === newChannel.id)) {
          return oldChannels
        }
        return [...oldChannels, newChannel]
      })
      setCurrentChannelId(newChannel.id)
      closeModal()
    },
  })

  const handleSubmit = form.onSubmit((values) => {
    mutation.mutate(values.name.trim())
  })

  return (
    <Modal opened onClose={closeModal} title="Добавить канал">
      <form onSubmit={handleSubmit}>
        <Stack>
          <TextInput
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

export default AddChannelModal
