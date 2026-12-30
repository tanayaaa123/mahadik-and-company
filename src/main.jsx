import React from 'react'
import { createRoot } from 'react-dom/client'
import '@fontsource/cormorant-sc/600.css'
import '@fontsource/figtree/600.css'
import './index.css'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)
