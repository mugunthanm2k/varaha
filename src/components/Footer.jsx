import { SCHOOL } from '../data/site.js'

export default function Footer() {
  return (
    <footer className="border-t border-gold-400/15 bg-maroon-950 py-8 text-center text-sm text-stone-400">
      <p className="gold-text font-display text-xl font-bold">{SCHOOL.fullName}</p>
      <p className="mt-1">{SCHOOL.address} | {SCHOOL.phones.join(' / ')}</p>
      <p className="mt-3 text-xs text-stone-500">&copy; {new Date().getFullYear()} {SCHOOL.name}. All rights reserved.</p>
    </footer>
  )
}
