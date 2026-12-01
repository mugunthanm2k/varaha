import { CalendarDays, MapPin, Phone } from 'lucide-react'
import { SCHOOL } from '../data/site.js'
import SectionHead from './SectionHead.jsx'

export default function Schedule() {
  const items = [
    { Icon: CalendarDays, title: 'Class days', text: SCHOOL.classTimes },
    { Icon: MapPin, title: 'Location', text: SCHOOL.address },
    { Icon: Phone, title: 'Call for batch timings', text: SCHOOL.phones.join('  |  ') },
  ]
  return (
    <section id="schedule" className="scroll-mt-20 py-16 sm:py-20">
      <div className="container-x">
        <SectionHead kicker="Timings" title="Weekend classes" text="Convenient for school-going children and working ladies." />
        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {items.map(({ Icon, title, text }) => (
            <div key={title} className="card p-6 text-center">
              <Icon className="mx-auto h-8 w-8 text-gold-400" />
              <h3 className="mt-3 font-display text-lg font-bold text-white">{title}</h3>
              <p className="mt-1 text-stone-300">{text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
