"use client"
import { createContext, useCallback, useContext, useEffect, useState } from "react"
import type { Lang, Text } from "@/lib/content"

type Ctx = { lang: Lang; toggle: () => void; t: (text: Text) => string }
const LanguageContext = createContext<Ctx>({ lang: "ne", toggle: () => {}, t: (x) => x.ne })

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLang] = useState<Lang>("ne")
  useEffect(() => {
    try { if (localStorage.getItem("lang") === "en") setLang("en") } catch {}
  }, [])
  useEffect(() => { document.documentElement.lang = lang }, [lang])
  const toggle = useCallback(() => {
    setLang((prev) => {
      const next = prev === "ne" ? "en" : "ne"
      try { localStorage.setItem("lang", next) } catch {}
      return next
    })
  }, [])
  const t = useCallback((text: Text) => text[lang], [lang])
  return <LanguageContext value={{ lang, toggle, t }}>{children}</LanguageContext>
}
export const useLang = () => useContext(LanguageContext)
