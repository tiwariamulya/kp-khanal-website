"use client"
import Link from "next/link"
import { usePathname, useRouter } from "next/navigation"
import { useState } from "react"
import { Languages, Menu, Search } from "lucide-react"
import { nav, site, ui } from "@/lib/content"
import { useLang } from "./language"
import { Modal, SocialLinks } from "./ui"

export function Header() {
  const { t, toggle } = useLang()
  const [menu, setMenu] = useState(false)
  const [searching, setSearching] = useState(false)
  const path = usePathname()
  const router = useRouter()

  const tools = (size: string) => (
    <>
      <SocialLinks ids={["facebook", "x", "instagram"]} className={`${size} bg-white/12 text-white hover:bg-white/25`} />
      <button type="button" aria-label={t(ui.search)} aria-expanded={searching} onClick={() => setSearching((s) => !s)} className={`flex ${size} items-center justify-center rounded-full text-white transition-colors ${searching ? "bg-primary" : "bg-white/12 hover:bg-white/25"}`}><Search className="size-3.5" /></button>
    </>
  )
  const lang = <button type="button" onClick={toggle} aria-label={t(ui.switchLang)} className="flex h-8 items-center gap-1 rounded-full px-1.5 text-xs font-semibold hover:bg-white/10"><Languages className="size-4" aria-hidden />{t(ui.langCode)}</button>
  const burger = <button type="button" onClick={() => setMenu(true)} aria-label={t(ui.openMenu)} aria-expanded={menu} className="flex size-8 items-center justify-center rounded-full hover:bg-white/10"><Menu className="size-4" /></button>

  return (
    <header className="sticky top-0 z-40 bg-navy text-white shadow-sm">
      <div className="wrap flex h-[52px] items-center justify-between lg:h-[61px]">
        <Link href="/" className="font-bold tracking-tight lg:text-lg">{t(site.name)}</Link>
        <Link href="/request-meeting" className="btn btn-primary !h-7 lg:!hidden">{t(ui.requestMeetingShort)}</Link>
        <div className="hidden items-center lg:flex">
          <div className="flex gap-1.5">{tools("size-8")}</div>
          <span className="mx-4 h-9 w-px bg-white/15" />
          <Link href="/request-meeting" className="btn btn-primary !h-[34px]">{t(ui.requestMeeting)}</Link>
          <div className="ml-1 flex items-center gap-1">{lang}{burger}</div>
        </div>
      </div>
      <div className="border-t border-white/10 lg:hidden">
        <div className="wrap flex h-[46px] items-center justify-between"><div className="flex items-center gap-1">{burger}{lang}</div><div className="flex gap-1.5">{tools("size-7")}</div></div>
      </div>
      {searching && (
        <div className="border-t border-white/10">
          <form role="search" className="wrap flex gap-2 py-3" onSubmit={(e) => {
            e.preventDefault()
            const q = String(new FormData(e.currentTarget).get("q") ?? "").trim()
            setSearching(false)
            router.push(q ? `/news?q=${encodeURIComponent(q)}` : "/news")
          }}>
            <input autoFocus name="q" type="search" aria-label={t(ui.search)} placeholder={t(ui.searchPlaceholder)} className="h-11 min-w-0 flex-1 rounded-full bg-[#f4f5ef] px-5 text-sm text-ink placeholder:text-body" />
            <button aria-label={t(ui.search)} className="flex size-11 shrink-0 items-center justify-center rounded-full bg-primary"><Search className="size-4" /></button>
          </form>
        </div>
      )}
      <Modal open={menu} onClose={() => setMenu(false)} label={t(site.name)} className="drawer fixed inset-y-0 left-auto right-0 m-0 h-dvh w-[78%] max-w-96 overflow-y-auto bg-white p-4 text-ink shadow-xl">
        <p className="pt-1 font-medium">{t(site.name)}</p>
        <nav className="mt-8 flex flex-col gap-1">
          {nav.map((n) => (
            <Link key={n.href} href={n.href} onClick={() => setMenu(false)} aria-current={path === n.href ? "page" : undefined} className={`rounded-lg px-3 py-2.5 text-sm font-medium leading-5 ${path === n.href ? "bg-chip text-ink" : "text-body hover:bg-chip"}`}>{t(n.label)}</Link>
          ))}
          <Link href="/request-meeting" onClick={() => setMenu(false)} className="btn btn-primary mt-4">{t(ui.requestMeeting)}</Link>
        </nav>
      </Modal>
    </header>
  )
}
