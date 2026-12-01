import { CheckCircle2 } from 'lucide-react'
import { SCHOOL, WHY } from '../data/site.js'
import SectionHead from './SectionHead.jsx'

export default function About() {
  return (
    <section id="about" className="scroll-mt-20 py-16 sm:py-20">
      <div className="container-x">
        <SectionHead kicker="About us" title={`Welcome to ${SCHOOL.fullName}`} text="A home for traditional arts in Punthalathazham, where every student is encouraged to learn, perform and shine." />
        <ul className="mx-auto mt-10 grid max-w-3xl gap-4 sm:grid-cols-2">
          {WHY.map((w) => (
            <li key={w} className="card flex items-start gap-3 p-5">
              <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-gold-400" />
              <span className="text-stone-200">{w}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
