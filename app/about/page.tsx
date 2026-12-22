"use client"
import { useLang } from "@/components/language"
import { Timeline } from "@/components/timeline"
import { Icon, PageHero } from "@/components/ui"
import { about, bio } from "@/lib/content"

export default function About() {
  const { t } = useLang()
  return (
    <>
      <PageHero badge={about.badge} title={about.title} text={about.text} />
      <section className="border-b border-line">
        <div className="wrap grid gap-12 py-20 lg:grid-cols-[1fr_1.7fr]">
          <figure className="relative h-fit max-w-96 overflow-hidden rounded-2xl border border-line shadow-md lg:sticky lg:top-24">
            <img src="/images/kp-khanal-session.jpg" alt="KP Khanal in a parliamentary committee session" className="aspect-[4/5] w-full object-cover" />
            <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-navy/90 to-transparent px-5 pb-5 pt-24 text-sm font-medium text-white">{t(about.caption)}</figcaption>
          </figure>
          <div>
            <h2 className="text-3xl font-bold tracking-tight">{t(about.bioTitle)}</h2>
            {bio.map((p, i) => <p key={i} className="mt-6 leading-relaxed text-body lg:text-justify">{t(p)}</p>)}
            <div className="mt-10 grid gap-4 sm:grid-cols-3">{about.values.map((v, i) => <div key={i} className="card p-5"><Icon name={v.icon} className="size-6 text-primary" /><h3 className="mt-3 font-bold leading-snug">{t(v.title)}</h3><p className="mt-2 text-sm leading-relaxed text-body">{t(v.text)}</p></div>)}</div>
          </div>
        </div>
      </section>
      <section><div className="wrap max-w-3xl py-20"><p className="eyebrow">{t(about.journey)}</p><h2 className="mb-10 mt-2 text-3xl font-bold tracking-tight lg:text-4xl">{t(about.milestones)}</h2><div className="pl-2.5"><Timeline /></div></div></section>
    </>
  )
}
