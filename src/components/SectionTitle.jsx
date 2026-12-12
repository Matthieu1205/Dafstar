import { useReveal } from '../hooks/useReveal'

export default function SectionTitle({ eyebrow, title, subtitle, align = 'center', light = false }) {
  const ref = useReveal()
  const alignment = align === 'center' ? 'text-center mx-auto' : 'text-left'
  return (
    <div ref={ref} className={`reveal max-w-2xl ${alignment} ${align === 'center' ? 'items-center' : ''}`}>
      {eyebrow && <span className="eyebrow">{eyebrow}</span>}
      <h2
        className={`mt-3 font-display font-extrabold text-3xl sm:text-4xl leading-tight ${
          light ? 'text-white' : 'text-navy'
        }`}
      >
        {title}
      </h2>
      <span
        className={`mt-4 block h-1 w-16 rounded-full bg-orange ${align === 'center' ? 'mx-auto' : ''}`}
      />
      {subtitle && (
        <p className={`mt-5 text-base leading-relaxed ${light ? 'text-white/75' : 'text-navy-500'}`}>
          {subtitle}
        </p>
      )}
    </div>
  )
}
