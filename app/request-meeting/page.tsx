"use client"
import { ContactDetails } from "@/components/contact-details"
import { MeetingForm } from "@/components/forms"
import { useLang } from "@/components/language"
import { PageHero } from "@/components/ui"
import { meetingPage as c } from "@/lib/content"
export default function Page() {
  const { t } = useLang()
  return (
    <><PageHero badge={c.badge} title={c.title} text={c.text} />
      <div className="wrap wrap-md grid gap-12 py-20 lg:grid-cols-[1.5fr_1fr] lg:gap-16"><MeetingForm />
        <aside className="grid h-fit gap-6"><section className="card p-6"><h2 className="text-lg font-bold">{t(c.office)}</h2><ContactDetails /></section><section className="rounded-2xl border border-primary/35 bg-primary/5 p-6 text-sm"><h2 className="font-bold">{t(c.nextTitle)}</h2><p className="mt-2 leading-relaxed text-body">{t(c.nextText)}</p></section></aside>
      </div></>
  )
}
