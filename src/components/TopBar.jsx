import { Phone, Mail, Clock } from 'lucide-react'
import { useLang } from '../i18n/LanguageContext'
import { siteConfig, telHref } from '../data/siteConfig'

export default function TopBar() {
  const { t } = useLang()
  return (
    <div className="hidden md:block bg-navy-900 text-white/80 text-xs">
      <div className="container-x flex items-center justify-between h-10">
        <div className="flex items-center gap-6">
          <span className="inline-flex items-center gap-2">
            <Clock size={14} className="text-orange" />
            {t('topbar.hours')}
          </span>
          <span className="inline-flex items-center gap-2">
            <Mail size={14} className="text-orange" />
            <a href={`mailto:${siteConfig.email}`} className="link-underline">
              {siteConfig.email}
            </a>
          </span>
        </div>
        <div className="flex items-center gap-5">
          <span className="hidden lg:inline text-white/55 italic">{t('topbar.tagline')}</span>
          <span className="inline-flex items-center gap-2">
            <Phone size={14} className="text-orange" />
            {siteConfig.phones.map((p, i) => (
              <span key={p} className="inline-flex items-center">
                <a href={telHref(p)} className="link-underline font-medium text-white">
                  {p}
                </a>
                {i < siteConfig.phones.length - 1 && <span className="mx-2 text-white/30">/</span>}
              </span>
            ))}
          </span>
        </div>
      </div>
    </div>
  )
}
