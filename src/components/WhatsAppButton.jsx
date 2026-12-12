import { MessageCircle } from 'lucide-react'
import { useLang } from '../i18n/LanguageContext'
import { siteConfig } from '../data/siteConfig'

export default function WhatsAppButton() {
  const { t } = useLang()
  const href = `https://wa.me/${siteConfig.whatsapp}`
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="group fixed bottom-6 right-6 z-50 inline-flex items-center gap-3 rounded-full bg-[#25D366] pl-4 pr-5 py-3.5 text-white shadow-card-hover hover:scale-105 transition-transform"
      aria-label={t('whatsapp')}
    >
      <span className="relative flex h-6 w-6 items-center justify-center">
        <span className="absolute inline-flex h-full w-full rounded-full bg-white/40 opacity-75 group-hover:animate-ping" />
        <MessageCircle size={22} className="relative" />
      </span>
      <span className="hidden sm:inline font-display font-semibold text-sm whitespace-nowrap">
        {t('whatsapp')}
      </span>
    </a>
  )
}
