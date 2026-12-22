"use client"
import { useLang } from "@/components/language"
import { IconBox, PageHero } from "@/components/ui"
import { home, priorities, prioritiesPage as c } from "@/lib/content"

export default function Page() {
  const { t } = useLang()
  const label = "text-sm font-semibold uppercase tracking-wide text-body"
  return (
    <>
      <PageHero badge={home.agenda.eyebrow} title={c.title} text={c.text} />
      <div className="wrap wrap-md grid gap-16 py-20">
        {priorities.map((p, i) => (
          <article key={p.id} id={p.id} className={`rounded-2xl border border-line p-6 lg:p-10 ${i % 2 ? "bg-mist" : "bg-white"}`}>
            <div className="flex items-center gap-4"><IconBox name={p.icon} /><h2 className="text-2xl font-bold tracking-tight lg:text-3xl">{t(p.title)}</h2></div>
            <div className="mt-6 grid gap-8 lg:grid-cols-[1.86fr_1fr]">
              <div className="grid gap-6">
                <div><h3 className={label}>{t(c.problem)}</h3><p className="mt-1.5 leading-relaxed">{t(p.problem)}</p></div>
                <div><h3 className={label}>{t(c.position)}</h3><p className="mt-1.5 leading-relaxed">{t(p.position)}</p></div>
                <div><h3 className={label}>{t(c.actions)}</h3><ul className="mt-2 grid gap-2.5 text-sm leading-relaxed text-body">{p.actions.map((a, k) => <li key={k} className="flex gap-2"><span className="mt-2 size-1.5 shrink-0 rounded-full bg-primary" />{t(a)}</li>)}</ul></div>
              </div>
              <div className="rounded-2xl border border-line bg-paper p-5">
                <h3 className={label}>{t(c.progress)}</h3>
                <div role="progressbar" aria-label={t(c.progress)} aria-valuenow={(p.done / p.steps.length) * 100} aria-valuemin={0} aria-valuemax={100} className="my-4 h-1 rounded-full bg-tint"><div className="h-full rounded-full bg-primary" style={{ width: `${(p.done / p.steps.length) * 100}%` }} /></div>
                <ol className="grid gap-2 text-sm">{p.steps.map((s, k) => <li key={k} className={`flex items-center gap-2 ${k < p.done ? "" : "text-body"}`}><span className={`size-2 shrink-0 rounded-full ${k < p.done ? "bg-primary" : "bg-line"}`} />{t(s)}</li>)}</ol>
              </div>
            </div>
          </article>
        ))}
      </div>
    </>
  )
}
