import { Link } from 'react-router-dom'
import { Phone, Mail, MapPin, Facebook, Linkedin, Twitter, Youtube, ArrowRight } from 'lucide-react'
import Logo from './Logo'
import { useLang } from '../i18n/LanguageContext'
import { siteConfig, telHref } from '../data/siteConfig'
import { services } from '../data/services'

export default function Footer() {
  const { t, lang } = useLang()
  const year = new Date().getFullYear()

  return (
    <footer className="bg-navy-900 text-white/70">
      <div className="container-x py-16 grid gap-12 md:grid-cols-2 lg:grid-cols-4">
        <div>
          <Logo variant="light" />
          <p className="mt-5 text-sm leading-relaxed text-white/60">{t('footer.about')}</p>
          <div className="flex items-center gap-3 mt-6">
            {[
              { Icon: Facebook, href: siteConfig.social.facebook },
              { Icon: Linkedin, href: siteConfig.social.linkedin },
              { Icon: Twitter, href: siteConfig.social.twitter },
              { Icon: Youtube, href: siteConfig.social.youtube },
            ].map(({ Icon, href }, i) => (
              <a
                key={i}
                href={href}
                className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-white/10 hover:bg-orange transition-colors"
                aria-label="social"
              >
                <Icon size={16} className="text-white" />
              </a>
            ))}
          </div>
        </div>

        <div>
          <h4 className="font-display font-bold text-white text-sm uppercase tracking-wider mb-5">
            {t('footer.quickLinks')}
          </h4>
          <ul className="space-y-3 text-sm">
            {[
              { to: '/', label: t('nav.home') },
              { to: '/a-propos', label: t('nav.about') },
              { to: '/services', label: t('nav.services') },
              { to: '/partenaires', label: t('nav.partners') },
              { to: '/actualites', label: t('nav.news') },
              { to: '/contact', label: t('nav.contact') },
            ].map((l) => (
              <li key={l.to}>
                <Link to={l.to} className="inline-flex items-center gap-2 hover:text-orange transition-colors">
                  <ArrowRight size={13} className="text-orange" />
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="font-display font-bold text-white text-sm uppercase tracking-wider mb-5">
            {t('footer.servicesTitle')}
          </h4>
          <ul className="space-y-3 text-sm">
            {services.map((s) => (
              <li key={s.slug}>
                <Link to={`/services/${s.slug}`} className="inline-flex items-center gap-2 hover:text-orange transition-colors">
                  <ArrowRight size={13} className="text-orange" />
                  {s[lang].title}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="font-display font-bold text-white text-sm uppercase tracking-wider mb-5">
            {t('footer.contactTitle')}
          </h4>
          <ul className="space-y-4 text-sm">
            <li className="flex items-start gap-3">
              <MapPin size={17} className="text-orange shrink-0 mt-0.5" />
              <span>{siteConfig.mapQuery}</span>
            </li>
            <li className="flex items-start gap-3">
              <Phone size={17} className="text-orange shrink-0 mt-0.5" />
              <span className="flex flex-col">
                {siteConfig.phones.map((p) => (
                  <a key={p} href={telHref(p)} className="hover:text-orange transition-colors">
                    {p}
                  </a>
                ))}
              </span>
            </li>
            <li className="flex items-start gap-3">
              <Mail size={17} className="text-orange shrink-0 mt-0.5" />
              <a href={`mailto:${siteConfig.email}`} className="hover:text-orange transition-colors break-all">
                {siteConfig.email}
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container-x py-5 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-white/50">
          <p>
            © {year} {siteConfig.name}. {t('footer.rights')}
          </p>
          <p className="italic">{siteConfig.slogan[lang]}</p>
        </div>
      </div>
    </footer>
  )
}
