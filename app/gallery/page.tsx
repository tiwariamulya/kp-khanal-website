"use client"
import { AlbumGrid } from "@/components/media"
import { PageHero } from "@/components/ui"
import { galleryPage, home } from "@/lib/content"
export default function Page() {
  return <><PageHero badge={home.galleryTitle} title={galleryPage.title} text={galleryPage.text} /><div className="wrap py-20"><AlbumGrid /></div></>
}
