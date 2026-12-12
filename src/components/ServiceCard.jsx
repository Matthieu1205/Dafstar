import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import Icon from './Icon'
import { useLang } from '../i18n/LanguageContext'

export default function ServiceCard({ service, index = 0 }) {
  const { lang, t } = useLang()
  const data = service[lang]
  return (
    <Link
      to={`/services/${service.slug}`}
      className="group card p-7 hover:shadow-card-hover hover:-translate-y-1.5 flex flex-col"
      style={{ animationDelay: `${index * 90}ms` }}
    >
      <div className="relative">
        <span className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-navy-50 text-navy group-hover:bg-orange group-hover:text-white transition-colors duration-300">
          <Icon name={service.icon} size={26} strokeWidth={1.8} />
        </span>
        <span className="absolute top-0 right-0 text-5xl font-display font-extrabold text-navy-50 select-none">
          0{index + 1}
        </span>
      </div>
      <h3 className="mt-6 font-display font-bold text-lg text-navy">{data.title}</h3>
      <p className="mt-2 text-sm text-navy-500 leading-relaxed flex-1">{data.short}</p>
      <span className="mt-5 inline-flex items-center gap-1.5 font-display font-semibold text-sm text-orange">
        {t('common.readMore')}
        <ArrowUpRight size={16} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
      </span>
    </Link>
  )
}
