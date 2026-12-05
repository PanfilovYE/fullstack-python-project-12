import { useEffect, useRef, useState } from 'react'
import { Box, Button, Group, ScrollArea, Stack, Text, TextInput } from '@mantine/core'
import { useForm } from '@mantine/form'
import { notifications } from '@mantine/notifications'
import { useQueryClient } from '@tanstack/react-query'
import { useTranslation } from 'react-i18next'
import filter from 'leo-profanity'
import { useApi } from '../api/chatApi.js'
import useAuthStore from '../store/authStore.js'
import useUiStore from '../store/uiStore.js'

const MessagesBox = ({ channels, messages }) => {
  const { t } = useTranslation()
  const { sendMessage } = useApi()
  const [isSending, setIsSending] = useState(false)
  const inputRef = useRef(null)
  const messagesEndRef = useRef(null)

  const currentChannelId = useUiStore((state) => state.currentChannelId)
  const username = useAuthStore((state) => state.username)
  const queryClient = useQueryClient()

  const currentChannel = channels.find((channel) => channel.id === currentChannelId)
  const channelMessages = messages.filter((message) => message.channelId === currentChannelId)

  const form = useForm({
    initialValues: {
      body: '',
    },
  })

  useEffect(() => {
    if (!isSending) {
      inputRef.current?.focus()
    }
  }, [currentChannelId, isSending])

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [channelMessages.length])

  const handleSubmit = form.onSubmit(async (values) => {
    const trimmedBody = values.body.trim()
    if (!trimmedBody) {
      return
    }

    setIsSending(true)
    try {
      const cleanedBody = filter.clean(trimmedBody)
      const savedMessage = await sendMessage({
        body: cleanedBody,
        channelId: currentChannelId,
        username,
      })
      queryClient.setQueryData(['messages'], (oldMessages = []) => {
        if (oldMessages.some((msg) => msg.id === savedMessage.id)) {
          return oldMessages
        }
        return [...oldMessages, savedMessage]
      })
      form.reset()
    } catch {
      notifications.show({
        message: t('notifications.networkError'),
        color: 'red',
      })
    } finally {
      setIsSending(false)
    }
  })

  return (
    <Box flex={1} style={{ display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
      <Box p="md" bg="gray.0" style={{ borderBottom: '1px solid var(--mantine-color-gray-3)' }}>
        <Text fw={700} size="sm">
          # {currentChannel?.name ?? ''}
        </Text>
        <Text c="dimmed" size="xs">
          {t('messages.count', { count: channelMessages.length })}
        </Text>
      </Box>

      <ScrollArea flex={1} p="md">
        <Stack gap="xs">
          {channelMessages.map((message) => (
            <Box key={message.id} style={{ wordBreak: 'break-word' }}>
              <Text span fw={700}>
                {message.username}:{' '}
              </Text>
              <Text span>{filter.clean(message.body)}</Text>
            </Box>
          ))}
          <div ref={messagesEndRef} />
        </Stack>
      </ScrollArea>

      <Box p="md" style={{ borderTop: '1px solid var(--mantine-color-gray-3)' }}>
        <form onSubmit={handleSubmit}>
          <Group gap="xs">
            <TextInput
              ref={inputRef}
              flex={1}
              placeholder={t('messages.inputPlaceholder')}
              aria-label={t('messages.inputAriaLabel')}
              disabled={isSending}
              {...form.getInputProps('body')}
            />
            <Button type="submit" loading={isSending} disabled={!form.values.body.trim()}>
              {t('messages.send')}
            </Button>
          </Group>
        </form>
      </Box>
    </Box>
  )
}

export default MessagesBox
