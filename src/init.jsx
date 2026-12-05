import '@mantine/core/styles.css'
import '@mantine/notifications/styles.css'
import * as Sentry from '@sentry/react'
import i18next from 'i18next'
import { I18nextProvider, initReactI18next } from 'react-i18next'
import { MantineProvider } from '@mantine/core'
import { Notifications } from '@mantine/notifications'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import filter from 'leo-profanity'
import resources from './locales/ru.js'
import useUiStore, { DEFAULT_CHANNEL_ID } from './store/uiStore.js'
import App from './App.jsx'

const DEFAULT_SENTRY_DSN = "https://99f039d601524f0eae74f6ba959bf284@panfilovye.bugsink.com/1"

const init = async (socket) => {
  const sentryDsn = import.meta.env.VITE_SENTRY_DSN || DEFAULT_SENTRY_DSN
  if (sentryDsn) {
    Sentry.init({
      dsn: sentryDsn,
      environment: import.meta.env.MODE,
      sendClientReports: false,
    })
  }

  filter.clearList()
  filter.add(filter.getDictionary('en'))
  filter.add(filter.getDictionary('ru'))

  const i18n = i18next.createInstance()
  await i18n.use(initReactI18next).init({
    resources: {
      ru: resources,
    },
    lng: 'ru',
    fallbackLng: 'ru',
    interpolation: {
      escapeValue: false,
    },
  })

  const queryClient = new QueryClient({
    defaultOptions: {
      queries: {
        refetchOnWindowFocus: false,
      },
    },
  })

  socket.on('newMessage', (payload) => {
    queryClient.setQueryData(['messages'], (oldMessages = []) => {
      if (oldMessages.some((msg) => msg.id === payload.id)) {
        return oldMessages
      }
      return [...oldMessages, payload]
    })
  })

  socket.on('newChannel', (payload) => {
    queryClient.setQueryData(['channels'], (oldChannels = []) => {
      if (oldChannels.some((ch) => ch.id === payload.id)) {
        return oldChannels
      }
      return [...oldChannels, payload]
    })
  })

  socket.on('renameChannel', (payload) => {
    queryClient.setQueryData(['channels'], (oldChannels = []) =>
      oldChannels.map((ch) => (ch.id === payload.id ? { ...ch, name: payload.name } : ch)),
    )
  })

  socket.on('removeChannel', ({ id }) => {
    queryClient.setQueryData(['channels'], (oldChannels = []) =>
      oldChannels.filter((ch) => ch.id !== id),
    )
    queryClient.setQueryData(['messages'], (oldMessages = []) =>
      oldMessages.filter((msg) => msg.channelId !== id),
    )
    const { currentChannelId, setCurrentChannelId } = useUiStore.getState()
    if (currentChannelId === id) {
      setCurrentChannelId(DEFAULT_CHANNEL_ID)
    }
  })

  return (
    <Sentry.ErrorBoundary fallback={<p>Произошла непредвиденная ошибка</p>}>
      <I18nextProvider i18n={i18n}>
        <QueryClientProvider client={queryClient}>
          <MantineProvider>
            <Notifications position="top-right" />
            <App socket={socket} />
          </MantineProvider>
        </QueryClientProvider>
      </I18nextProvider>
    </Sentry.ErrorBoundary>
  )
}

export default init
