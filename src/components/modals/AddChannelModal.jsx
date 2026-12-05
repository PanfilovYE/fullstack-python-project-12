import { Button, Group, Modal, Stack, TextInput } from '@mantine/core'
import { useForm } from '@mantine/form'
import { notifications } from '@mantine/notifications'
import { useMutation, useQueryClient } from '@tanstack/react-query'
import { useTranslation } from 'react-i18next'
import filter from 'leo-profanity'
import { useApi } from '../../api/chatApi.js'
import useUiStore from '../../store/uiStore.js'

const AddChannelModal = ({ channels }) => {
  const { t } = useTranslation()
  const { createChannel } = useApi()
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
          return t('validation.range3to20')
        }
        const cleaned = filter.clean(trimmed)
        if (channels.some((ch) => ch.name === trimmed || ch.name === cleaned)) {
          return t('validation.unique')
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
      notifications.show({
        message: t('notifications.channelCreated'),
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

  const handleSubmit = form.onSubmit((values) => {
    const cleanedName = filter.clean(values.name.trim())
    mutation.mutate(cleanedName)
  })

  return (
    <Modal opened onClose={closeModal} title={t('modals.add.title')}>
      <form onSubmit={handleSubmit}>
        <Stack>
          <TextInput
            label={t('modals.add.inputLabel')}
            data-autofocus
            disabled={mutation.isPending}
            {...form.getInputProps('name')}
          />
          <Group justify="flex-end">
            <Button variant="default" onClick={closeModal} disabled={mutation.isPending}>
              {t('modals.add.cancel')}
            </Button>
            <Button type="submit" loading={mutation.isPending}>
              {t('modals.add.submit')}
            </Button>
          </Group>
        </Stack>
      </form>
    </Modal>
  )
}

export default AddChannelModal
