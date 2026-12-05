import { useEffect, useRef } from 'react'
import { Button, Group, Modal, Stack, TextInput } from '@mantine/core'
import { useForm } from '@mantine/form'
import { notifications } from '@mantine/notifications'
import { useMutation, useQueryClient } from '@tanstack/react-query'
import { useTranslation } from 'react-i18next'
import filter from 'leo-profanity'
import { useApi } from '../../api/chatApi.js'
import useUiStore from '../../store/uiStore.js'

const RenameChannelModal = ({ channels }) => {
  const { t } = useTranslation()
  const { renameChannel } = useApi()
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
          return t('validation.range3to20')
        }
        const cleaned = filter.clean(trimmed)
        if (channels.some((ch) => (ch.name === trimmed || ch.name === cleaned) && ch.id !== channelId)) {
          return t('validation.unique')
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
      notifications.show({
        message: t('notifications.channelRenamed'),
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
    mutation.mutate({ id: channelId, name: cleanedName })
  })

  return (
    <Modal opened onClose={closeModal} title={t('modals.rename.title')}>
      <form onSubmit={handleSubmit}>
        <Stack>
          <TextInput
            ref={inputRef}
            label={t('modals.rename.inputLabel')}
            data-autofocus
            disabled={mutation.isPending}
            {...form.getInputProps('name')}
          />
          <Group justify="flex-end">
            <Button variant="default" onClick={closeModal} disabled={mutation.isPending}>
              {t('modals.rename.cancel')}
            </Button>
            <Button type="submit" loading={mutation.isPending}>
              {t('modals.rename.submit')}
            </Button>
          </Group>
        </Stack>
      </form>
    </Modal>
  )
}

export default RenameChannelModal
