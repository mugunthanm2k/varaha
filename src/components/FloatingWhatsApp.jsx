import { MessageCircle } from 'lucide-react'
import { SCHOOL } from '../data/site.js'

export default function FloatingWhatsApp() {
  const href = `https://wa.me/${SCHOOL.whatsappNumber}?text=${encodeURIComponent('Hello Varaha, I would like to know about admission.')}`
  return (
    <a href={href} target="_blank" rel="noreferrer" aria-label="Chat on WhatsApp" className="fixed bottom-4 right-4 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-xl shadow-black/40 transition hover:scale-110 sm:bottom-6 sm:right-6">
      <MessageCircle className="h-7 w-7" />
    </a>
  )
}
