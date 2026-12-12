import { Link } from 'react-router-dom'
import { ChevronRight } from 'lucide-react'
import { useLang } from '../i18n/LanguageContext'

export default function PageHero({ title, breadcrumb, image }) {
  const { t } = useLang()
  const bg =
    image ||
    'https://images.unsplash.com/photo-1494412574643-ff11b0a5c1c3?auto=format&fit=crop&w=1600&q=80'
  return (
    <section className="relative overflow-hidden">
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${bg})` }}
      />
      <div className="absolute inset-0 bg-navy-grad opacity-90" />
      <div className="absolute inset-0 bg-navy-900/40" />
      <div className="container-x relative py-20 sm:py-24">
        <h1 className="font-display font-extrabold text-4xl sm:text-5xl text-white animate-fadeUp">
          {title}
        </h1>
        <span className="mt-4 block h-1 w-16 rounded-full bg-orange" />
        <nav className="mt-6 flex items-center gap-2 text-sm text-white/70">
          <Link to="/" className="hover:text-orange transition-colors">
            {t('nav.home')}
          </Link>
          <ChevronRight size={15} className="text-orange" />
          <span className="text-white">{breadcrumb}</span>
        </nav>
      </div>
    </section>
  )
}
