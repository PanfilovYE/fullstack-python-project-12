import '@mantine/core/styles.css'
import { MantineProvider } from '@mantine/core'
import App from './App.jsx'

const init = async (socket) => (
  <MantineProvider>
    <App socket={socket} />
  </MantineProvider>
)

export default init
