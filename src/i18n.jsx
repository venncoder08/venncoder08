import { createContext, useCallback, useContext, useEffect, useState } from 'react'

const LangContext = createContext(null)

function initialLang() {
  try {
    const saved = localStorage.getItem('lang')
    if (saved === 'vi' || saved === 'en') return saved
  } catch { /* storage blocked */ }
  return navigator.language?.toLowerCase().startsWith('vi') ? 'vi' : 'en'
}

export function LangProvider({ children }) {
  const [lang, setLang] = useState(initialLang)

  useEffect(() => {
    document.documentElement.lang = lang
    try { localStorage.setItem('lang', lang) } catch { /* storage blocked */ }
  }, [lang])

  const t = useCallback((v) => (v && typeof v === 'object' && !Array.isArray(v) && 'vi' in v ? v[lang] : v), [lang])
  const toggle = useCallback(() => setLang((l) => (l === 'vi' ? 'en' : 'vi')), [])

  return <LangContext.Provider value={{ lang, t, toggle }}>{children}</LangContext.Provider>
}

export const useLang = () => useContext(LangContext)
