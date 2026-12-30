import { createRoot } from 'react-dom/client'
import { Portfolio } from './app.jsx'
import settings from './content/index.js'
import './styles/index.css'

const path = window.location.pathname
createRoot(document.getElementById('main')).render(<Portfolio {...settings} entryPath={path} />)
