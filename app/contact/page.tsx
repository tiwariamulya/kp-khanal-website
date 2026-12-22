"use client"
import { ContactDetails } from "@/components/contact-details"
import { ContactForm } from "@/components/forms"
import { useLang } from "@/components/language"
import { PageHero, SocialLinks } from "@/components/ui"
import { contactPage as c } from "@/lib/content"
export default function Page() {
  const { t } = useLang()
  return (
    <><PageHero badge={c.badge} title={c.title} text={c.text} />
      <div className="wrap wrap-md grid gap-12 py-20 lg:grid-cols-[1.5fr_1fr] lg:gap-16"><ContactForm />
        <aside className="grid h-fit gap-6"><section className="card p-6"><h2 className="text-lg font-bold">{t(c.direct)}</h2><ContactDetails /></section><section className="card p-6"><h2 className="text-lg font-bold">{t(c.follow)}</h2><div className="mt-4 flex gap-2"><SocialLinks className="size-9 border border-line text-body hover:bg-chip" /></div></section></aside>
      </div></>
  )
}
