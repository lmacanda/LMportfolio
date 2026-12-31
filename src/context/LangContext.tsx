import { createContext, useContext, useEffect, useState } from 'react'
import { HTML_LANG, PATHS, SEO, langFromPath, type Lang } from '../data/seo'

interface LangContextType {
  lang: Lang
  setLang: (l: Lang) => void
}

const LangContext = createContext<LangContextType>({
  lang: 'EN',
  setLang: () => {},
})

/** Each language has its own address: / in English, /pt/ in Portuguese. */
export function LangProvider({ initial = 'EN', children }: { initial?: Lang; children: React.ReactNode }) {
  const [lang, setLangState] = useState<Lang>(initial)

  const setLang = (next: Lang) => {
    if (next === lang) return
    window.history.pushState(null, '', PATHS[next])
    setLangState(next)
  }

  useEffect(() => {
    document.documentElement.lang = HTML_LANG[lang]
    document.title = SEO[lang].title
  }, [lang])

  useEffect(() => {
    const onBack = () => setLangState(langFromPath(window.location.pathname))
    window.addEventListener('popstate', onBack)
    return () => window.removeEventListener('popstate', onBack)
  }, [])

  return (
    <LangContext.Provider value={{ lang, setLang }}>
      {children}
    </LangContext.Provider>
  )
}

export function useLang() {
  return useContext(LangContext)
}
