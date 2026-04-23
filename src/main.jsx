import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

console.log(
  '%c👋 Hey! Si estás leyendo esto, probablemente deberíamos trabajar juntos.\n%c📧 hola@rodrigovazquez.com',
  'color: #8b5cf6; font-size: 16px; font-weight: bold; padding: 8px 0;',
  'color: #a78bfa; font-size: 14px; padding: 4px 0;'
)

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
