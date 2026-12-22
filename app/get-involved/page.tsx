"use client"
import Link from "next/link"
import { VolunteerForm } from "@/components/forms"
import { useLang } from "@/components/language"
import { IconBox, PageHero, SectionHead } from "@/components/ui"
import { involvedPage as c, site } from "@/lib/content"
export default function Page() {
  const { t } = useLang()
  return (
    <><PageHero badge={c.badge} title={c.title} text={c.text} />
      <section className="border-b border-line"><div className="wrap py-20"><SectionHead eyebrow={c.waysEyebrow} title={c.waysTitle} />
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">{c.ways.map((w, i) => <article key={i} className="card p-6"><IconBox name={w.icon} /><h3 className="mt-3 font-bold leading-snug">{t(w.title)}</h3><p className="mt-3 text-sm leading-relaxed text-body">{t(w.text)}</p></article>)}</div>
        <div className="mt-10 flex flex-wrap gap-3"><a href={site.scholarshipUrl} target="_blank" rel="noopener noreferrer" className="btn btn-primary">{t(c.apply)}</a><Link href="/contact" className="btn border-line hover:bg-chip">{t(c.ask)}</Link></div>
      </div></section>
      <section className="bg-mist"><div className="mx-auto max-w-[42rem] px-4 py-20 sm:px-8"><SectionHead eyebrow={c.formEyebrow} title={c.formTitle} /><div className="card p-5 sm:p-8"><VolunteerForm /></div></div></section></>
  )
}
