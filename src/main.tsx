import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App'
import './index.css'
import { LangProvider } from './context/LangContext'
import { langFromPath } from './data/seo'

const root = document.getElementById('root')!
const app = (
  <React.StrictMode>
    <LangProvider initial={langFromPath(window.location.pathname)}>
      <App />
    </LangProvider>
  </React.StrictMode>
)

// The built pages already contain their HTML; `npm run dev` starts from an empty page.
if (root.firstElementChild) ReactDOM.hydrateRoot(root, app)
else ReactDOM.createRoot(root).render(app)
