// Decorative gold mandala (pure SVG). Replace with a real dance photo later if you like.
export default function Mandala() {
  const petals = Array.from({ length: 16 })
  return (
    <div className="relative aspect-square">
      <div className="absolute inset-6 rounded-full bg-gold-500/10 blur-3xl" />
      <svg viewBox="0 0 400 400" className="relative h-full w-full animate-spin-slow" aria-hidden="true">
        <defs>
          <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#f6dc93" />
            <stop offset="0.5" stopColor="#e9bf5d" />
            <stop offset="1" stopColor="#b27f17" />
          </linearGradient>
        </defs>
        <circle cx="200" cy="200" r="190" fill="none" stroke="url(#g)" strokeWidth="2" />
        <circle cx="200" cy="200" r="178" fill="none" stroke="url(#g)" strokeWidth="1" strokeDasharray="3 7" />
        {petals.map((_, i) => (
          <g key={i} transform={`rotate(${(360 / 16) * i} 200 200)`}>
            <path d="M200 40 C 220 80, 220 110, 200 140 C 180 110, 180 80, 200 40 Z" fill="none" stroke="url(#g)" strokeWidth="2" />
            <circle cx="200" cy="30" r="4" fill="url(#g)" />
          </g>
        ))}
        {petals.map((_, i) => (
          <g key={i} transform={`rotate(${(360 / 16) * i + 11.25} 200 200)`}>
            <path d="M200 100 C 212 125, 212 145, 200 165 C 188 145, 188 125, 200 100 Z" fill="url(#g)" opacity="0.55" />
          </g>
        ))}
        <circle cx="200" cy="200" r="52" fill="none" stroke="url(#g)" strokeWidth="2" />
        <circle cx="200" cy="200" r="38" fill="url(#g)" opacity="0.18" />
      </svg>
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="text-center">
          <p className="gold-text font-display text-5xl font-extrabold">Varaha</p>
          <p className="mt-1 text-[10px] uppercase tracking-[0.25em] text-gold-300/80">School of Dance</p>
        </div>
      </div>
    </div>
  )
}
