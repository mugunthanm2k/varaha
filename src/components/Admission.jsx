import { useState } from 'react'
import { Send } from 'lucide-react'
import { COURSES, SCHOOL } from '../data/site.js'
import SectionHead from './SectionHead.jsx'

// Sample form: opens WhatsApp with the details filled. (Later this can be connected to a PHP mail script.)
export default function Admission() {
  const [f, setF] = useState({ name: '', phone: '', course: COURSES[0].title, note: '' })
  const set = (k) => (e) => setF((s) => ({ ...s, [k]: e.target.value }))

  const submit = (e) => {
    e.preventDefault()
    const text = `Hello Varaha, I would like to join.\nName: ${f.name}\nPhone: ${f.phone}\nCourse: ${f.course}${f.note ? `\nMessage: ${f.note}` : ''}`
    window.open(`https://wa.me/${SCHOOL.whatsappNumber}?text=${encodeURIComponent(text)}`, '_blank', 'noopener')
  }

  return (
    <section id="admission" className="scroll-mt-20 py-16 sm:py-20">
      <div className="container-x">
        <SectionHead kicker="Admission" title="Join Varaha today" text="Fill the form and tap send. Your details will open in WhatsApp and we will reply soon." />
        <form onSubmit={submit} className="card mx-auto mt-10 grid max-w-2xl gap-4 p-6 sm:p-8">
          <div className="grid gap-4 sm:grid-cols-2">
            <label className="grid gap-1.5 text-sm font-medium text-stone-300">
              Student name
              <input required value={f.name} onChange={set('name')} className="field" placeholder="Full name" />
            </label>
            <label className="grid gap-1.5 text-sm font-medium text-stone-300">
              Phone number
              <input required type="tel" inputMode="tel" pattern="[0-9+ ]{10,15}" value={f.phone} onChange={set('phone')} className="field" placeholder="10 digit number" />
            </label>
          </div>
          <label className="grid gap-1.5 text-sm font-medium text-stone-300">
            Course
            <select value={f.course} onChange={set('course')} className="field">
              {COURSES.map((c) => (
                <option key={c.title} value={c.title}>{c.title}</option>
              ))}
            </select>
          </label>
          <label className="grid gap-1.5 text-sm font-medium text-stone-300">
            Message (optional)
            <textarea rows={3} value={f.note} onChange={set('note')} className="field resize-none" placeholder="Age of student, preferred batch..." />
          </label>
          <button type="submit" className="btn-gold">
            <Send className="h-4 w-4" /> Send on WhatsApp
          </button>
        </form>
      </div>
    </section>
  )
}
