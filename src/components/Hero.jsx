import { ArrowRight, MessageCircle } from 'lucide-react'
import { SCHOOL, HIGHLIGHTS } from '../data/site.js'
import Mandala from './Mandala.jsx'

export default function Hero() {
  const wa = `https://wa.me/${SCHOOL.whatsappNumber}?text=${encodeURIComponent('Hello Varaha, I would like to know about admission.')}`
  return (
    <section id="top" className="relative overflow-hidden">
      <div className="container-x grid items-center gap-10 pb-14 pt-10 sm:pt-14 lg:grid-cols-2 lg:pb-20 lg:pt-16">
        <div>
          <span className="inline-block rounded-full border border-gold-400/40 bg-gold-400/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-gold-300">
            Admissions open
          </span>
          <h1 className="mt-5 font-display text-4xl font-extrabold leading-tight text-white sm:text-5xl lg:text-6xl">
            {SCHOOL.tagline.split(' ').slice(0, 2).join(' ')} <br />
            <span className="gold-text">{SCHOOL.tagline.split(' ').slice(2).join(' ')}</span>
          </h1>
          <p className="mt-5 max-w-xl text-base leading-relaxed text-stone-300 sm:text-lg">{SCHOOL.intro}</p>

          <div className="mt-7 flex flex-col gap-3 sm:flex-row">
            <a href="#admission" className="btn-gold">
              Join now <ArrowRight className="h-4 w-4" />
            </a>
            <a href={wa} target="_blank" rel="noreferrer" className="btn-outline">
              <MessageCircle className="h-4 w-4" /> WhatsApp us
            </a>
          </div>

          <dl className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-4">
            {HIGHLIGHTS.map((h) => (
              <div key={h.label} className="card p-4 text-center">
                <dt className="gold-text font-display text-xl font-bold">{h.value}</dt>
                <dd className="mt-1 text-xs text-stone-400">{h.label}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="relative mx-auto w-full max-w-md">
          <Mandala />
        </div>
      </div>
    </section>
  )
}
