"use client"
import Link from "next/link"
import { useEffect, useRef, useState } from "react"
import { ArrowRight, Award } from "lucide-react"
import { AlbumGrid, VideoList } from "@/components/media"
import { useLang } from "@/components/language"
import { ArrowLink, EventCard, Icon, IconBox, NewsFoot, NewsMeta, RuledHead, SectionHead } from "@/components/ui"
import { awards, awardsPage, bio, home, news, priorities, site, ui, upcomingEvents } from "@/lib/content"

function Stat({ value, suffix, label }: { value: number; suffix: string; label: string }) {
  const ref = useRef<HTMLDivElement>(null)
  const [n, setN] = useState(value)
  useEffect(() => {
    const el = ref.current
    if (!el || matchMedia("(prefers-reduced-motion: reduce)").matches) return
    let frame = 0
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return
      io.disconnect()
      const start = performance.now()
      const tick = (now: number) => {
        const p = Math.min((now - start) / 1400, 1)
        setN(Math.round(value * (1 - (1 - p) ** 3)))
        if (p < 1) frame = requestAnimationFrame(tick)
      }
      frame = requestAnimationFrame(tick)
    })
    io.observe(el)
    return () => { io.disconnect(); cancelAnimationFrame(frame) }
  }, [value])
  return <div ref={ref} className="text-center"><p className="text-4xl font-bold tracking-tight text-primary lg:text-5xl">{n}{suffix}</p><p className="mt-1 text-sm text-body">{label}</p></div>
}

export default function Home() {
  const { t } = useLang()
  const [lead, ...others] = news
  return (
    <>
      <section className="bg-navy text-center text-white">
        <div className="relative aspect-[3/2] w-full overflow-hidden lg:aspect-auto lg:h-[540px]">
          <img src="/images/hero-parliament.jpg" alt="KP Khanal, Member of Parliament from Kailali-2" fetchPriority="high" className="size-full object-cover object-[50%_55%]" />
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-navy/45 via-65% to-navy" />
        </div>
        <div className="wrap relative pb-16 pt-6 lg:pb-28 lg:pt-10">
          <span className="inline-flex rounded-full border border-primary/40 bg-primary/10 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-primary">{t(home.badge)}</span>
          <h1 className="mt-4 text-5xl font-bold tracking-tight lg:text-7xl">{t(site.name)}</h1>
          <p className="mx-auto mt-5 max-w-2xl text-pretty leading-relaxed text-white/70">{t(home.intro)}</p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link href="/request-meeting" className="btn btn-primary">{t(ui.requestMeeting)}<ArrowRight className="size-4" aria-hidden /></Link>
            <Link href="/contact" className="btn border-white/30 hover:bg-white/10">{t(ui.contact)}</Link>
          </div>
        </div>
      </section>

      <section className="border-b border-line">
        <div className="wrap wrap-md grid grid-cols-2 gap-8 py-14 lg:grid-cols-4">{home.stats.map((s, i) => <Stat key={i} value={s.value} suffix={s.suffix} label={t(s.label)} />)}</div>
      </section>

      <section className="border-b border-line">
        <div className="wrap grid items-center gap-12 py-20 lg:grid-cols-[1.22fr_1fr] lg:gap-16">
          <div>
            <p className="eyebrow">{t(home.who.eyebrow)}</p>
            <h2 className="mt-4 max-w-md text-3xl font-bold tracking-tight lg:text-4xl">{t(home.who.title)}</h2>
            <p className="mt-6 leading-relaxed text-body lg:text-justify">{t(bio[0])}</p>
            <ArrowLink href="/about" text={home.who.link} className="mt-5" />
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {home.who.cards.map((c, i) => (
              <div key={i} className={`card p-5 ${i === 2 ? "sm:col-span-2" : ""}`}><Icon name={c.icon} className="size-6 text-primary" /><h3 className="mt-2 font-bold">{t(c.title)}</h3><p className="mt-2 text-sm leading-relaxed text-body">{t(c.text)}</p></div>
            ))}
          </div>
        </div>
      </section>

      <section className="border-b border-line bg-mist">
        <div className="wrap py-20">
          <SectionHead eyebrow={home.agenda.eyebrow} title={home.agenda.title} text={home.agenda.text} link={home.agenda.link} href="/priorities" />
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {priorities.map((p) => (
              <article key={p.id} className="card flex flex-col p-4"><IconBox name={p.icon} /><h3 className="mt-4 text-xl font-medium leading-snug">{t(p.title)}</h3><p className="mb-4 mt-1 text-sm leading-relaxed text-body">{t(p.summary)}</p><ArrowLink href={`/priorities#${p.id}`} text={ui.readPosition} className="mt-auto" /></article>
            ))}
          </div>
        </div>
      </section>

      <section className="border-b border-line bg-mist">
        <div className="wrap py-20">
          <div className="mx-auto mb-10 max-w-2xl text-center"><p className="eyebrow">{t(awardsPage.badge)}</p><h2 className="mt-2 text-3xl font-bold tracking-tight lg:text-4xl">{t(awardsPage.title)}</h2><p className="mt-3 leading-relaxed text-body">{t(awardsPage.text)}</p></div>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {awards.map((a, i) => (
              <div key={i} className="card flex gap-4 p-6"><span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-primary text-white"><Award className="size-5" strokeWidth={1.8} aria-hidden /></span><div className="text-sm"><p className="font-bold text-primary">{a.year}</p><h3 className="mt-0.5 text-lg font-bold leading-snug text-primary">{t(a.title)}</h3><p className="mt-1 text-body">{t(a.by)}</p></div></div>
            ))}
          </div>
          <div className="mt-10 text-center"><ArrowLink href="/awards" text={home.awardsLink} /></div>
        </div>
      </section>

      <section className="border-b border-line">
        <div className="wrap py-20">
          <SectionHead eyebrow={home.events.eyebrow} title={home.events.title} link={home.events.link} href="/schedule" />
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">{upcomingEvents.map((e, i) => <EventCard key={i} event={e} />)}</div>
        </div>
      </section>

      <section className="border-b border-line"><div className="wrap py-20"><RuledHead title={home.galleryTitle} href="/gallery" /><AlbumGrid /></div></section>
      <section className="border-b border-line bg-mist"><div className="wrap py-20"><RuledHead title={home.videoTitle} href="/videos" /><VideoList featured /></div></section>

      <section>
        <div className="wrap py-20">
          <RuledHead title={home.newsTitle} href="/news" />
          <div className="grid gap-8 lg:grid-cols-2">
            <a href={lead.url} target="_blank" rel="noopener noreferrer" className="card group flex flex-col overflow-hidden">
              {lead.image && <div className="aspect-[16/9] overflow-hidden bg-chip"><img src={lead.image} alt="" loading="lazy" className="size-full object-cover transition-transform duration-500 group-hover:scale-105" /></div>}
              <div className="flex flex-1 flex-col p-5 lg:px-8"><NewsMeta item={lead} /><h3 className="my-5 text-2xl font-bold leading-snug lg:text-3xl lg:leading-tight">{t(lead.title)}</h3><div className="mt-auto border-t border-line pt-4"><NewsFoot item={lead} /></div></div>
            </a>
            <div className="card divide-y divide-line overflow-hidden">
              {others.map((n) => <a key={n.url} href={n.url} target="_blank" rel="noopener noreferrer" className="block p-6 hover:bg-mist"><NewsMeta item={n} /><h3 className="mb-3 mt-2 font-bold leading-snug">{t(n.title)}</h3><NewsFoot item={n} /></a>)}
            </div>
          </div>
        </div>
      </section>

      <section className="stripes bg-primary text-center text-white">
        <div className="wrap py-24">
          <h2 className="text-4xl font-bold tracking-tight lg:text-5xl">{t(home.cta.title)}</h2>
          <p className="mx-auto mt-6 max-w-xl text-pretty leading-relaxed text-white/90 lg:text-lg">{t(home.cta.text)}</p>
          <div className="mt-8 flex flex-wrap justify-center gap-4"><Link href="/get-involved" className="btn bg-navy hover:bg-ink">{t(home.cta.primary)}<ArrowRight className="size-4" aria-hidden /></Link><Link href="/about" className="btn border-white/40 hover:bg-white/10">{t(home.cta.secondary)}</Link></div>
        </div>
      </section>
    </>
  )
}
