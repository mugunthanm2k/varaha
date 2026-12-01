import { Instagram, MapPin, Phone } from 'lucide-react'
import { SCHOOL } from '../data/site.js'
import SectionHead from './SectionHead.jsx'

export default function Contact() {
  const map = `https://www.google.com/maps?q=${encodeURIComponent(SCHOOL.mapQuery)}&output=embed`
  return (
    <section id="contact" className="scroll-mt-20 bg-maroon-900/60 py-16 sm:py-20">
      <div className="container-x">
        <SectionHead kicker="Contact" title="Visit or call us" />
        <div className="mt-10 grid gap-6 lg:grid-cols-2">
          <div className="grid content-start gap-4">
            {SCHOOL.phones.map((p) => (
              <a key={p} href={`tel:+91${p.replace(/\s/g, '')}`} className="card flex items-center gap-4 p-5 transition hover:border-gold-400/50">
                <Phone className="h-6 w-6 text-gold-400" />
                <div><p className="text-xs text-stone-400">Call</p><p className="text-lg font-semibold text-white">{p}</p></div>
              </a>
            ))}
            <div className="card flex items-center gap-4 p-5">
              <MapPin className="h-6 w-6 shrink-0 text-gold-400" />
              <div><p className="text-xs text-stone-400">Address</p><p className="font-semibold text-white">{SCHOOL.address}</p></div>
            </div>
            <a href={SCHOOL.instagram} target="_blank" rel="noreferrer" className="card flex items-center gap-4 p-5 transition hover:border-gold-400/50">
              <Instagram className="h-6 w-6 text-gold-400" />
              <div><p className="text-xs text-stone-400">Instagram</p><p className="font-semibold text-white">{SCHOOL.instagramHandle}</p></div>
            </a>
          </div>
          <div className="overflow-hidden rounded-2xl border border-gold-400/20">
            <iframe title="Varaha location map" src={map} loading="lazy" className="h-72 w-full lg:h-full lg:min-h-80" />
          </div>
        </div>
      </div>
    </section>
  )
}
