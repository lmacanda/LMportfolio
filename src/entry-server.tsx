import React from 'react'
import { renderToString } from 'react-dom/server'
import App from './App'
import { LangProvider } from './context/LangContext'
import { HTML_LANG, PATHS, SITE_URL, headTags, type Lang } from './data/seo'

export { HTML_LANG, PATHS, SITE_URL, headTags }

export function render(lang: Lang) {
  return renderToString(
    <React.StrictMode>
      <LangProvider initial={lang}>
        <App />
      </LangProvider>
    </React.StrictMode>
  )
}
