import { useState } from 'react'
import { Camera } from 'lucide-react'
import { GALLERY } from '../data/site.js'
import SectionHead from './SectionHead.jsx'

function Tile({ item }) {
  const [failed, setFailed] = useState(false)
  return (
    <figure className="group relative aspect-[4/5] overflow-hidden rounded-2xl border border-gold-400/15 bg-maroon-800">
      {!failed ? (
        <img src={item.src} alt={item.title} loading="lazy" onError={() => setFailed(true)} className="h-full w-full object-cover transition duration-700 group-hover:scale-105" />
      ) : (
        <div className="flex h-full w-full flex-col items-center justify-center gap-2 bg-linear-to-br from-maroon-700 to-maroon-900 text-gold-400/70">
          <Camera className="h-10 w-10" />
          <span className="px-4 text-center text-xs">Photo placeholder</span>
        </div>
      )}
      <figcaption className="absolute inset-x-0 bottom-0 bg-linear-to-t from-maroon-950/90 to-transparent p-4 text-sm font-medium text-white">{item.title}</figcaption>
    </figure>
  )
}

export default function Gallery() {
  return (
    <section id="gallery" className="scroll-mt-20 bg-maroon-900/60 py-16 sm:py-20">
      <div className="container-x">
        <SectionHead kicker="Gallery" title="Moments from Varaha" text="Classes, performances and celebrations." />
        <div className="mt-10 grid grid-cols-2 gap-4 md:grid-cols-3">
          {GALLERY.map((g) => (
            <Tile key={g.src} item={g} />
          ))}
        </div>
      </div>
    </section>
  )
}
