"use client"
import { useState } from "react"
import { Camera, ChevronLeft, ChevronRight, CirclePlay } from "lucide-react"
import { albums, videos } from "@/lib/content"
import { useLang } from "./language"
import { Modal } from "./ui"

const popup = "pop fixed inset-0 m-auto h-fit overflow-hidden rounded-2xl shadow-2xl"

export function AlbumGrid() {
  const { t } = useLang()
  const [album, setAlbum] = useState<number | null>(null)
  const [photo, setPhoto] = useState(0)
  const photos = album === null ? [] : albums[album].photos
  const p = photos[photo]
  const step = (d: number) => setPhoto((i) => (i + d + photos.length) % photos.length)
  return (
    <>
      <div className="grid gap-6 md:grid-cols-2">
        {albums.map((a, i) => (
          <button key={i} type="button" onClick={() => { setPhoto(0); setAlbum(i) }} className="group relative aspect-[4/3] overflow-hidden rounded-2xl border border-line text-left text-white">
            <img src={a.photos[0].src} alt="" loading="lazy" className="size-full object-cover transition-transform duration-500 group-hover:scale-105" />
            <span className="absolute inset-0 bg-gradient-to-t from-navy/90 via-navy/20 to-transparent" />
            <span className="absolute inset-x-4 bottom-4 flex items-center justify-between gap-3 font-bold">{t(a.title)}<span className="flex items-center gap-1 rounded-full bg-white/20 px-2 py-0.5 text-xs font-medium"><Camera className="size-3.5" aria-hidden />{a.photos.length}</span></span>
          </button>
        ))}
      </div>
      <Modal open={album !== null} onClose={() => setAlbum(null)} label={p ? t(p.caption) : ""} className={`${popup} w-[92vw] max-w-3xl bg-white text-ink`} closeClass="bg-white/85 shadow">
        {p && <>
          <img src={p.src} alt={t(p.caption)} className="max-h-[75dvh] w-full object-cover" />
          <p className="p-4 text-sm leading-relaxed text-body">{t(p.caption)}</p>
          {photos.length > 1 && <>
            <button type="button" aria-label="Previous" onClick={() => step(-1)} className="absolute left-3 top-1/2 rounded-full bg-white/85 p-2"><ChevronLeft className="size-5" /></button>
            <button type="button" aria-label="Next" onClick={() => step(1)} className="absolute right-3 top-1/2 rounded-full bg-white/85 p-2"><ChevronRight className="size-5" /></button>
          </>}
        </>}
      </Modal>
    </>
  )
}

const thumb = (id: string) => `https://img.youtube.com/vi/${id}/hqdefault.jpg`

export function VideoList({ featured = false }: { featured?: boolean }) {
  const { t } = useLang()
  const [id, setId] = useState<string | null>(null)
  const playing = videos.find((v) => v.id === id)
  const [first, ...rest] = videos
  return (
    <>
      {featured ? (
        <div className="grid gap-6 lg:grid-cols-[1.3fr_1fr]">
          <button type="button" onClick={() => setId(first.id)} className="card group flex flex-col overflow-hidden text-left">
            <span className="relative block aspect-video w-full overflow-hidden bg-navy">
              <img src={thumb(first.id)} alt="" loading="lazy" className="size-full object-cover transition-transform duration-500 group-hover:scale-105" />
              <span className="absolute inset-0 bg-navy/30" />
              <span className="absolute inset-0 m-auto flex size-16 items-center justify-center rounded-full bg-white text-primary"><CirclePlay className="size-8" strokeWidth={1.8} aria-hidden /></span>
            </span>
            <span className="block p-4"><span className="block text-lg font-bold">{t(first.title)}</span><span className="mt-1.5 block text-sm leading-relaxed text-body">{t(first.text)}</span></span>
          </button>
          <div className="card divide-y divide-line overflow-hidden">
            {rest.map((v) => (
              <button key={v.id} type="button" onClick={() => setId(v.id)} className="flex w-full gap-4 p-4 text-left hover:bg-mist">
                <span className="relative size-20 shrink-0 overflow-hidden rounded-xl bg-navy"><img src={thumb(v.id)} alt="" loading="lazy" className="size-full object-cover" /><span className="absolute inset-0 bg-navy/30" /><CirclePlay className="absolute inset-0 m-auto size-5 text-white" aria-hidden /></span>
                <span><span className="line-clamp-2 font-bold leading-snug">{t(v.title)}</span><span className="mt-1 line-clamp-2 text-sm leading-relaxed text-body">{t(v.text)}</span></span>
              </button>
            ))}
          </div>
        </div>
      ) : (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {videos.map((v) => (
            <button key={v.id} type="button" onClick={() => setId(v.id)} className="card group flex flex-col overflow-hidden text-left">
              <span className="relative block aspect-video w-full overflow-hidden bg-navy"><img src={thumb(v.id)} alt="" loading="lazy" className="size-full object-cover" /><span className="absolute inset-0 flex items-center justify-center bg-navy/40 text-white opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100"><CirclePlay className="size-10" aria-hidden /></span></span>
              <span className="p-4"><span className="block font-bold leading-snug">{t(v.title)}</span><span className="mt-2 block text-sm leading-relaxed text-body">{t(v.text)}</span></span>
            </button>
          ))}
        </div>
      )}
      <Modal open={!!playing} onClose={() => setId(null)} label={playing ? t(playing.title) : ""} className={`${popup} w-[94vw] max-w-3xl bg-black`} closeClass="bg-black/80 text-white">
        {playing && <iframe className="aspect-video w-full" src={`https://www.youtube.com/embed/${playing.id}?autoplay=1`} title={t(playing.title)} allow="autoplay; encrypted-media; picture-in-picture; fullscreen" referrerPolicy="strict-origin-when-cross-origin" allowFullScreen />}
      </Modal>
    </>
  )
}
