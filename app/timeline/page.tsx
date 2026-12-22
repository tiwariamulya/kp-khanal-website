"use client"
import { Timeline } from "@/components/timeline"
import { PageHero } from "@/components/ui"
import { about, timelinePage } from "@/lib/content"
export default function Page() {
  return <><PageHero badge={about.journey} title={timelinePage.title} text={timelinePage.text} /><section className="mx-auto max-w-[56rem] py-20 pl-4 pr-6 lg:px-8"><Timeline /></section></>
}
