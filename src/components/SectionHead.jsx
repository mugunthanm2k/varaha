export default function SectionHead({ kicker, title, text }) {
  return (
    <div className="mx-auto max-w-2xl text-center">
      <p className="text-xs font-semibold uppercase tracking-[0.25em] text-gold-400">{kicker}</p>
      <h2 className="mt-3 font-display text-3xl font-extrabold text-white sm:text-4xl">{title}</h2>
      <div className="mx-auto mt-4 h-px w-24 bg-linear-to-r from-transparent via-gold-400 to-transparent" />
      {text && <p className="mt-4 text-stone-400">{text}</p>}
    </div>
  )
}
