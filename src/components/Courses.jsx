import { Sparkles, Flower2, Mic, Music, Music2, Music4 } from 'lucide-react'
import { COURSES } from '../data/site.js'
import SectionHead from './SectionHead.jsx'

const ICONS = { Sparkles, Flower2, Mic, Music, Music2, Music4 }

export default function Courses() {
  return (
    <section id="courses" className="scroll-mt-20 bg-maroon-900/60 py-16 sm:py-20">
      <div className="container-x">
        <SectionHead kicker="Courses offered" title="Learn the art you love" text="Six courses for kids, teens and adults. Choose one or combine two." />
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {COURSES.map((c) => {
            const Icon = ICONS[c.icon] || Sparkles
            return (
              <article key={c.title} className="card group p-6 transition duration-300 hover:-translate-y-1.5 hover:border-gold-400/50">
                <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-linear-to-br from-gold-300 to-gold-600 text-maroon-950 shadow-lg shadow-gold-500/20">
                  <Icon className="h-6 w-6" />
                </span>
                <h3 className="mt-5 font-display text-xl font-bold text-white">{c.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-stone-400">{c.text}</p>
                <a href="#admission" className="mt-4 inline-block text-sm font-semibold text-gold-400 transition group-hover:translate-x-1">
                  Enquire about this →
                </a>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
