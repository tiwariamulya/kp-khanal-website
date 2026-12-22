"use client"
import { timeline } from "@/lib/content"
import { useLang } from "./language"

export function Timeline() {
  const { t } = useLang()
  return (
    <ol className="ml-0 border-l border-line lg:ml-1.5">
      {timeline.map((m, i) => (
        <li key={i} className="relative pb-11 pl-8 last:pb-0 lg:pl-10">
          <span className="absolute -left-[11px] top-0 size-5 rounded-full border-2 border-paper bg-primary" />
          <span className="inline-flex rounded-full bg-primary/12 px-2.5 py-0.5 text-xs font-bold text-primary">{m.year}</span>
          <h3 className="mt-1 text-xl font-bold tracking-tight">{t(m.title)}</h3>
          <p className="mt-2 leading-relaxed text-body">{t(m.text)}</p>
        </li>
      ))}
    </ol>
  )
}
