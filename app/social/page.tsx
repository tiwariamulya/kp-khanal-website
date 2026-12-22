"use client"
import Script from "next/script"
import { ArrowUpRight } from "lucide-react"
import { useLang } from "@/components/language"
import { BrandIcon, PageHero, SocialLinks } from "@/components/ui"
import { socialPage as c, socials } from "@/lib/content"

export default function Page() {
  const { t } = useLang()
  const feeds = [
    <iframe key="fb" title="Facebook" loading="lazy" className="h-[600px] w-full" src={`https://www.facebook.com/plugins/page.php?href=${encodeURIComponent(socials[0].url)}&tabs=timeline&width=400&height=600&small_header=false&adapt_container_width=true&hide_cover=false`} allow="encrypted-media; picture-in-picture; web-share" />,
    <iframe key="ig" title="Instagram" loading="lazy" className="h-[600px] w-full" src="https://www.instagram.com/kepikhanal1/embed" />,
    <div key="x" className="h-[600px] overflow-y-auto p-2"><a className="twitter-timeline" data-height="580" href="https://twitter.com/kepikhanal1">Posts by @kepikhanal1</a><Script src="https://platform.twitter.com/widgets.js" strategy="lazyOnload" /></div>,
  ]
  return (
    <><PageHero badge={c.badge} title={c.title} text={c.text}><SocialLinks className="size-9 border border-white/20 text-white hover:bg-white/10" /></PageHero>
      <div className="wrap grid gap-6 py-20 lg:grid-cols-3">{socials.slice(0, 3).map((s, i) => (
        <section key={s.id} className="card overflow-hidden">
          <h2 className="flex items-center gap-3 border-b border-line p-3 px-4 text-sm font-bold"><span className="flex size-9 items-center justify-center rounded-full bg-tint text-primary"><BrandIcon id={s.id} className="size-4" /></span>{s.label}</h2>
          <div className="bg-[#f8fafc]">{feeds[i]}</div>
          <a href={s.url} target="_blank" rel="noopener noreferrer" className="link-arrow w-full justify-center border-t border-line p-4">{t(c.follow)} {s.label}<ArrowUpRight className="size-4" aria-hidden /></a>
        </section>
      ))}</div></>
  )
}
