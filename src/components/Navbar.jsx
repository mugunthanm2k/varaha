import { useState } from 'react'
import { Menu, X, Phone } from 'lucide-react'
import { NAV, SCHOOL } from '../data/site.js'

export default function Navbar() {
  const [open, setOpen] = useState(false)
  return (
    <header className="sticky top-0 z-40 border-b border-gold-400/15 bg-maroon-950/85 backdrop-blur-xl">
      <div className="container-x flex h-16 items-center justify-between">
        <a href="#top" className="flex items-baseline gap-2">
          <span className="gold-text font-display text-2xl font-extrabold tracking-wide">{SCHOOL.name}</span>
          <span className="hidden text-[10px] uppercase tracking-[0.2em] text-stone-400 sm:inline">Dance &amp; Performing Arts</span>
        </a>

        <nav className="hidden items-center gap-7 lg:flex" aria-label="Main">
          {NAV.map((n) => (
            <a key={n.href} href={n.href} className="text-sm font-medium text-stone-300 transition hover:text-gold-400">
              {n.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <a href={`tel:+91${SCHOOL.phones[0].replace(/\s/g, '')}`} className="btn-gold hidden sm:inline-flex">
            <Phone className="h-4 w-4" /> Call now
          </a>
          <button
            type="button"
            className="flex h-10 w-10 items-center justify-center rounded-lg border border-gold-400/30 text-gold-300 lg:hidden"
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {open && (
        <nav className="border-t border-gold-400/15 bg-maroon-950 lg:hidden" aria-label="Mobile">
          <div className="container-x flex flex-col py-3">
            {NAV.map((n) => (
              <a key={n.href} href={n.href} onClick={() => setOpen(false)} className="border-b border-white/5 py-3 text-stone-200 last:border-0">
                {n.label}
              </a>
            ))}
          </div>
        </nav>
      )}
    </header>
  )
}
