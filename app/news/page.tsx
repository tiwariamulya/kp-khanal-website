"use client"
import Link from "next/link"
import { useSearchParams } from "next/navigation"
import { Suspense } from "react"
import { SubscribeForm } from "@/components/forms"
import { useLang } from "@/components/language"
import { NewsFoot, NewsMeta, PageHero } from "@/components/ui"
import { news, newsPage as c, ui } from "@/lib/content"

function List({ q }: { q: string }) {
  const { t } = useLang()
  const words = q.toLowerCase().split(/\s+/).filter(Boolean)
  const items = news.filter((n) => {
    const text = [n.title.ne, n.title.en, n.category.ne, n.category.en, n.source].join(" ").toLowerCase()
    return words.every((w) => text.includes(w))
  })
  return (
    <div className="wrap py-20">
      {q && <p className="mb-8 text-body">{t(ui.resultsFor)} <strong className="text-ink">{q}</strong> <Link href="/news" className="link-arrow ml-3">{t(ui.clear)}</Link></p>}
      {items.length === 0 && <p className="text-body">{t(ui.noResults)}</p>}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">{items.map((n) => (
        <a key={n.url} href={n.url} target="_blank" rel="noopener noreferrer" className="card group overflow-hidden">
          {n.image && <img src={n.image} alt="" loading="lazy" className="aspect-[2.6/1] w-full bg-chip object-cover object-[50%_25%]" />}
          <div className="p-4"><NewsMeta item={n} /><h2 className="mb-3 mt-3 text-lg font-bold leading-snug">{t(n.title)}</h2><NewsFoot item={n} /></div>
        </a>
      ))}</div>
    </div>
  )
}
function Results() { return <List q={useSearchParams().get("q") ?? ""} /> }

export default function Page() {
  const { t } = useLang()
  return (
    <><PageHero badge={c.badge} title={c.title} text={c.text} />
      <Suspense fallback={<List q="" />}><Results /></Suspense>
      <section className="border-t border-line bg-mist"><div className="mx-auto max-w-2xl px-4 py-16 text-center"><h2 className="text-2xl font-bold tracking-tight">{t(c.subscribeTitle)}</h2><p className="mt-3 text-body">{t(c.subscribeText)}</p><div className="mx-auto mt-6 max-w-md"><p className="mb-3 text-sm leading-relaxed text-body">Get updates on legislation, constituency events, and campaign progress — direct to your inbox.</p><SubscribeForm /></div></div></section></>
  )
}
