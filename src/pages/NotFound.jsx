import { Link } from 'react-router-dom'
import { Home } from 'lucide-react'
import { useLang } from '../i18n/LanguageContext'

export default function NotFound() {
  const { t } = useLang()
  return (
    <section className="py-32">
      <div className="container-x text-center">
        <div className="font-display font-extrabold text-8xl text-navy-100">404</div>
        <h1 className="mt-4 font-display font-bold text-2xl text-navy">Page introuvable</h1>
        <p className="mt-3 text-navy-500">
          La page que vous recherchez n'existe pas ou a été déplacée.
        </p>
        <Link to="/" className="btn-primary mt-8">
          <Home size={16} />
          {t('nav.home')}
        </Link>
      </div>
    </section>
  )
}
