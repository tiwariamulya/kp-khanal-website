"use client"
import Link from "next/link"
import { useEffect, useRef } from "react"
import { ArrowRight, ArrowUpRight, CalendarDays, Calendar, Cpu, GraduationCap, HandHeart, Handshake, Landmark, Leaf, MapPin, Megaphone, Scale, Target, Users, X } from "lucide-react"
import { FaFacebookF, FaInstagram, FaTiktok, FaXTwitter, FaYoutube } from "react-icons/fa6"
import { socials, ui, type EventItem, type NewsItem, type Text } from "@/lib/content"
import { useLang } from "./language"

const icons = { graduation: GraduationCap, pin: MapPin, calendar: CalendarDays, landmark: Landmark, leaf: Leaf, users: Users, cpu: Cpu, scale: Scale, handshake: Handshake, target: Target, heart: HandHeart, megaphone: Megaphone }
export function Icon({ name, className }: { name: string; className?: string }) {
  const C = icons[name as keyof typeof icons]
  return <C className={className} strokeWidth={1.8} aria-hidden />
}
export function IconBox({ name }: { name: string }) {
  return <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-tint text-primary"><Icon name={name} className="size-5" /></span>
}

const brand = { facebook: FaFacebookF, instagram: FaInstagram, x: FaXTwitter, youtube: FaYoutube, tiktok: FaTiktok }
export function BrandIcon({ id, className }: { id: keyof typeof brand; className?: string }) {
  const C = brand[id]
  return <C className={className} aria-hidden />
}
export function SocialLinks({ ids, className }: { ids?: string[]; className: string }) {
  const list = ids ? ids.map((id) => socials.find((s) => s.id === id)!) : socials
  return <>{list.map((s) => (
    <a key={s.id} href={s.url} target="_blank" rel="noopener noreferrer" aria-label={s.label} className={`flex shrink-0 items-center justify-center rounded-full transition-colors ${className}`}><BrandIcon id={s.id} className="size-4" /></a>
  ))}</>
}

export function ArrowLink({ href, text, className = "" }: { href: string; text: Text; className?: string }) {
  const { t } = useLang()
  return <Link href={href} className={`link-arrow ${className}`}>{t(text)}<ArrowRight className="size-4" aria-hidden /></Link>
}

export function PageHero({ badge, title, text, children }: { badge: Text; title: Text; text: Text; children?: React.ReactNode }) {
  const { t } = useLang()
  return (
    <section className="relative overflow-hidden bg-navy text-white">
      <img src="/images/kp-portrait-cutout.png" alt="" className="pointer-events-none absolute bottom-0 left-1/2 h-full w-auto max-w-none -translate-x-1/2 object-contain opacity-10 lg:left-[76%] lg:opacity-25" />
      <div className="stripes absolute inset-0 opacity-25" />
      <div className="wrap wrap-md relative py-20">
        <span className="inline-flex rounded-full border border-primary/40 bg-primary/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-primary">{t(badge)}</span>
        <h1 className="mt-3 max-w-2xl text-4xl font-bold tracking-tight lg:text-5xl lg:leading-[1.1]">{t(title)}</h1>
        <p className="mt-4 max-w-2xl leading-relaxed text-white/70 lg:text-lg">{t(text)}</p>
        {children && <div className="mt-6 flex flex-wrap gap-2">{children}</div>}
      </div>
    </section>
  )
}

export function SectionHead({ eyebrow, title, text, link, href }: { eyebrow: Text; title: Text; text?: Text; link?: Text; href?: string }) {
  const { t } = useLang()
  return (
    <div className="mb-8 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
      <div className="max-w-2xl">
        <p className="eyebrow">{t(eyebrow)}</p>
        <h2 className="mt-2 text-3xl font-bold tracking-tight lg:text-4xl">{t(title)}</h2>
        {text && <p className="mt-3 leading-relaxed text-body">{t(text)}</p>}
      </div>
      {link && href && <ArrowLink href={href} text={link} />}
    </div>
  )
}

export function RuledHead({ title, href }: { title: Text; href: string }) {
  const { t } = useLang()
  return (
    <div className="mb-8 flex items-center gap-4">
      <h2 className="text-2xl font-bold tracking-tight lg:text-3xl">{t(title)}</h2>
      <span className="h-px flex-1 bg-line" />
      <Link href={href} className="link-arrow">{t(ui.viewAll)}<ArrowUpRight className="size-4" aria-hidden /></Link>
    </div>
  )
}

export function EventCard({ event }: { event: EventItem }) {
  const { t } = useLang()
  return (
    <article className="card p-4">
      <div className="flex items-center justify-between gap-2"><span className="chip">{t(event.type)}</span><span className="flex shrink-0 items-center gap-1.5 text-xs text-body"><Calendar className="size-3.5" aria-hidden />{event.date}</span></div>
      <h3 className="mt-3 text-lg font-bold leading-snug">{t(event.title)}</h3>
      {event.text && <p className="mt-3 text-sm leading-relaxed text-body">{t(event.text)}</p>}
      <p className="mt-3 flex items-center gap-1.5 text-sm text-body"><MapPin className="size-3.5 shrink-0 text-primary" aria-hidden />{t(event.place)}</p>
    </article>
  )
}

export function NewsMeta({ item }: { item: NewsItem }) {
  const { t } = useLang()
  return <div className="flex items-center justify-between gap-2"><span className="chip">{t(item.category)}</span><span className="text-xs text-body">{item.date}</span></div>
}
export function NewsFoot({ item }: { item: NewsItem }) {
  const { t } = useLang()
  return <div className="flex items-center justify-between text-sm text-body"><span>{item.source}</span><span className="flex items-center gap-1.5 font-semibold text-primary">{t(ui.read)}<ArrowUpRight className="size-3.5" aria-hidden /></span></div>
}

/** Popup built on the browser's own <dialog>: Escape, focus and click-outside all work. */
export function Modal({ open, onClose, label, className, closeClass = "", children }: { open: boolean; onClose: () => void; label: string; className: string; closeClass?: string; children: React.ReactNode }) {
  const ref = useRef<HTMLDialogElement>(null)
  const { t } = useLang()
  useEffect(() => {
    const d = ref.current
    if (!d) return
    if (open && !d.open) d.showModal()
    if (!open && d.open) d.close()
    document.body.style.overflow = open ? "hidden" : ""
    return () => { document.body.style.overflow = "" }
  }, [open])
  return (
    <dialog ref={ref} aria-label={label} onClose={onClose} onClick={(e) => { if (e.target === e.currentTarget) onClose() }} className={className}>
      <button type="button" onClick={onClose} aria-label={t(ui.close)} className={`absolute right-3 top-3 z-10 flex size-9 items-center justify-center rounded-full ${closeClass}`}><X className="size-4" /></button>
      {open && children}
    </dialog>
  )
}
