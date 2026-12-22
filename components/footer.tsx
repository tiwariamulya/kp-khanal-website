"use client"
import { Mail, Phone } from "lucide-react"
import { site, ui } from "@/lib/content"
import { useLang } from "./language"
import { SocialLinks } from "./ui"

export function Footer() {
  const { t } = useLang()
  const item = (href: string, icon: React.ReactNode, label: string, value: string) => (
    <a href={href} className="flex items-center gap-3 text-sm"><span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-white/10">{icon}</span><span className="leading-tight"><span className="block text-white/60">{label}</span><span className="font-semibold">{value}</span></span></a>
  )
  return (
    <footer className="bg-navy text-white">
      <div className="wrap flex flex-col items-center gap-8 py-10 lg:flex-row lg:justify-between">
        <p className="order-3 text-xs text-white/60 lg:order-none">© 2026 {t(site.name)}. {t(ui.rights)}</p>
        <div className="flex gap-2"><SocialLinks className="size-9 border border-white/15 text-white/85 hover:bg-white/10" /></div>
        <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:gap-4">
          {item(`mailto:${site.email}`, <Mail className="size-4" />, t(ui.emailUs), site.email)}
          <span className="hidden h-8 w-px bg-white/15 sm:block" />
          {item(`tel:${site.phone}`, <Phone className="size-4" />, t(ui.callUs), site.phone)}
        </div>
      </div>
    </footer>
  )
}
