import { partners } from '../data/content'

// Bandeau défilant des partenaires (logos texte stylisés faute de fichiers).
export default function PartnersStrip() {
  const list = [...partners, ...partners]
  return (
    <div className="relative overflow-hidden py-2">
      <div className="pointer-events-none absolute left-0 top-0 h-full w-24 bg-gradient-to-r from-white to-transparent z-10" />
      <div className="pointer-events-none absolute right-0 top-0 h-full w-24 bg-gradient-to-l from-white to-transparent z-10" />
      <div className="flex w-max animate-marquee gap-4">
        {list.map((p, i) => (
          <div
            key={i}
            className="flex h-20 w-44 shrink-0 items-center justify-center rounded-xl border border-navy-50 bg-white px-6 shadow-soft"
          >
            <span className="font-display font-extrabold text-lg text-navy-300 tracking-tight">{p.name}</span>
          </div>
        ))}
      </div>
    </div>
  )
}
