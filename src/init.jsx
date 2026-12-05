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
import { AuthStoreContext, createAuthStore } from './store/authStore.js'
import { createUiStore, DEFAULT_CHANNEL_ID, UiStoreContext } from './store/uiStore.js'
import { ApiContext, createApi } from './api/chatApi.js'
import App from './App.jsx'

const DEFAULT_SENTRY_DSN = 'https://bugsink.com'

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

  const authStore = createAuthStore()
  const uiStore = createUiStore()
  const api = createApi(authStore)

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
    const { currentChannelId, setCurrentChannelId } = uiStore.getState()
    if (currentChannelId === id) {
      setCurrentChannelId(DEFAULT_CHANNEL_ID)
    }
  })

  return (
    <Sentry.ErrorBoundary fallback={<p>Произошла непредвиденная ошибка</p>}>
      <AuthStoreContext.Provider value={authStore}>
        <UiStoreContext.Provider value={uiStore}>
          <ApiContext.Provider value={api}>
            <I18nextProvider i18n={i18n}>
              <QueryClientProvider client={queryClient}>
                <MantineProvider>
                  <Notifications position="top-right" />
                  <App socket={socket} />
                </MantineProvider>
              </QueryClientProvider>
            </I18nextProvider>
          </ApiContext.Provider>
        </UiStoreContext.Provider>
      </AuthStoreContext.Provider>
    </Sentry.ErrorBoundary>
  )
}

export default init
