import React from 'react'
import ReactDOM from 'react-dom/client'
import '@fontsource-variable/mona-sans/wdth.css'
import App from './App'
import './index.css'

// The old site used hash routes; keep shared links to its resume page working.
if (window.location.hash.startsWith('#/')) {
  const target = window.location.hash.startsWith('#/resume') ? '#experience' : '/'
  window.history.replaceState(null, '', target)
}

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)
