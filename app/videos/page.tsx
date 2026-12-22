"use client"
import { CirclePlay } from "lucide-react"
import { useLang } from "@/components/language"
import { VideoList } from "@/components/media"
import { PageHero } from "@/components/ui"
import { home, socials, videosPage as c } from "@/lib/content"
export default function Page() {
  const { t } = useLang()
  return <><PageHero badge={home.videoTitle} title={c.title} text={c.text}><a href={socials[3].url} target="_blank" rel="noopener noreferrer" className="btn btn-primary !h-10 !px-5 !font-semibold"><CirclePlay className="size-4" aria-hidden />{t(c.channel)}</a></PageHero><div className="wrap py-20"><VideoList /></div></>
}
