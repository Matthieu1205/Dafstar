import { createContext, useContext, useState, useCallback, useEffect } from 'react'
import { translations } from './translations'

const LanguageContext = createContext(null)

const STORAGE_KEY = 'dafstar_lang'

export function LanguageProvider({ children }) {
  const [lang, setLang] = useState(() => {
    if (typeof window === 'undefined') return 'fr'
    return window.localStorage.getItem(STORAGE_KEY) || 'fr'
  })

  useEffect(() => {
    window.localStorage.setItem(STORAGE_KEY, lang)
    document.documentElement.lang = lang
  }, [lang])

  const toggle = useCallback(() => {
    setLang((prev) => (prev === 'fr' ? 'en' : 'fr'))
  }, [])

  // t('a.b.c') -> walks the nested translations object for the active language
  const t = useCallback(
    (key) => {
      const parts = key.split('.')
      let node = translations[lang]
      for (const p of parts) {
        if (node == null) break
        node = node[p]
      }
      if (node === undefined) {
        // fallback to French, then the raw key
        let fb = translations.fr
        for (const p of parts) {
          if (fb == null) break
          fb = fb[p]
        }
        return fb === undefined ? key : fb
      }
      return node
    },
    [lang]
  )

  return (
    <LanguageContext.Provider value={{ lang, setLang, toggle, t }}>
      {children}
    </LanguageContext.Provider>
  )
}

export function useLang() {
  const ctx = useContext(LanguageContext)
  if (!ctx) throw new Error('useLang must be used within LanguageProvider')
  return ctx
}
