import { Quote } from 'lucide-react'
import { useReveal } from '../hooks/useReveal'
import { useLang } from '../i18n/LanguageContext'

export default function Testimonials() {
  const { t } = useLang()
  const items = t('testimonials')
  return (
    <div className="grid gap-6 md:grid-cols-3">
      {items.map((item, i) => {
        return <Card key={i} item={item} index={i} />
      })}
    </div>
  )
}

function Card({ item, index }) {
  const ref = useReveal()
  return (
    <div
      ref={ref}
      className="reveal card p-7 flex flex-col"
      style={{ transitionDelay: `${index * 100}ms` }}
    >
      <Quote size={34} className="text-orange/30" />
      <p className="mt-4 text-navy-600 leading-relaxed flex-1 italic">“{item.quote}”</p>
      <div className="mt-6 flex items-center gap-3 pt-5 border-t border-navy-50">
        <span className="flex h-11 w-11 items-center justify-center rounded-full bg-navy text-white font-display font-bold">
          {item.author.charAt(0)}
        </span>
        <div>
          <div className="font-display font-bold text-sm text-navy">{item.author}</div>
          <div className="text-xs text-navy-400">{item.role}</div>
        </div>
      </div>
    </div>
  )
}
