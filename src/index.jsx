import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { io } from 'socket.io-client'
import init from './init.jsx'

const run = async () => {
  const socket = io()
  const vdom = await init(socket)
  const root = createRoot(document.getElementById('root'))
  root.render(<StrictMode>{vdom}</StrictMode>)
}

run()
