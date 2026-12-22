"use client"
import Link from "next/link"
import { useState } from "react"
import { useLang } from "@/components/language"
import { EventCard, PageHero } from "@/components/ui"
import { pastEvents, schedulePage as c, ui, upcomingEvents } from "@/lib/content"
export default function Page() {
  const { t } = useLang()
  const [past, setPast] = useState(false)
  return (
    <><PageHero badge={c.badge} title={c.title} text={c.text}><Link href="/request-meeting" className="btn btn-primary">{t(ui.requestMeeting)}</Link></PageHero>
      <div className="wrap py-20">
        <div role="group" aria-label={t(c.title)} className="mb-10 inline-flex rounded-xl bg-chip p-1 text-sm font-medium">{[false, true].map((v) => <button key={String(v)} type="button" aria-pressed={past === v} onClick={() => setPast(v)} className={`rounded-lg px-2 py-0.5 ${past === v ? "bg-white shadow-sm" : "text-body"}`}>{t(v ? c.past : c.upcoming)}</button>)}</div>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">{(past ? pastEvents : upcomingEvents).map((e) => <EventCard key={e.date} event={e} />)}</div>
      </div></>
  )
}
