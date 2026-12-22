"use client"
import { Award } from "lucide-react"
import { useLang } from "@/components/language"
import { PageHero } from "@/components/ui"
import { awards, awardsPage } from "@/lib/content"
export default function Page() {
  const { t } = useLang()
  return (
    <><PageHero {...awardsPage} />
      <div className="wrap grid gap-6 py-20 md:grid-cols-2 lg:grid-cols-3">{awards.map((a, i) => (
        <article key={i} className="card p-4"><div className="flex items-center justify-between"><span className="flex size-10 items-center justify-center rounded-xl bg-gold/20 text-gold"><Award className="size-5" strokeWidth={1.8} aria-hidden /></span><span className="text-sm font-bold text-primary">{a.year}</span></div><h2 className="mt-3 text-lg font-bold">{t(a.title)}</h2><p className="mt-1.5 text-sm font-medium text-body">{t(a.by)}</p><p className="mt-2.5 text-sm leading-relaxed text-body">{t(a.text)}</p></article>
      ))}</div></>
  )
}
