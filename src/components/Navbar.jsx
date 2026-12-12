import { useState, useEffect } from 'react'
import { NavLink, Link, useLocation } from 'react-router-dom'
import { Menu, X, ChevronDown } from 'lucide-react'
import Logo from './Logo'
import LangSwitch from './LangSwitch'
import { useLang } from '../i18n/LanguageContext'
import { services } from '../data/services'

export default function Navbar() {
  const { t, lang } = useLang()
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const [servicesOpen, setServicesOpen] = useState(false)
  const location = useLocation()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    onScroll()
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    setOpen(false)
    setServicesOpen(false)
  }, [location])

  const linkClass = ({ isActive }) =>
    `relative font-display font-semibold text-sm tracking-wide transition-colors px-1 py-2 ${
      isActive ? 'text-orange' : 'text-navy hover:text-orange'
    }`

  const links = [
    { to: '/', label: t('nav.home') },
    { to: '/a-propos', label: t('nav.about') },
    { to: '/partenaires', label: t('nav.partners') },
    { to: '/actualites', label: t('nav.news') },
    { to: '/contact', label: t('nav.contact') },
  ]

  return (
    <header
      className={`sticky top-0 z-50 bg-white transition-all duration-300 ${
        scrolled ? 'shadow-soft' : 'shadow-none border-b border-navy-50'
      }`}
    >
      <div className="container-x flex items-center justify-between h-[72px]">
        <Logo />

        {/* Desktop nav */}
        <nav className="hidden lg:flex items-center gap-7">
          <NavLink to="/" className={linkClass} end>
            {t('nav.home')}
          </NavLink>
          <NavLink to="/a-propos" className={linkClass}>
            {t('nav.about')}
          </NavLink>

          {/* Services dropdown */}
          <div className="relative" onMouseEnter={() => setServicesOpen(true)} onMouseLeave={() => setServicesOpen(false)}>
            <NavLink to="/services" className={linkClass}>
              <span className="inline-flex items-center gap-1">
                {t('nav.services')}
                <ChevronDown size={15} className={`transition-transform ${servicesOpen ? 'rotate-180' : ''}`} />
              </span>
            </NavLink>
            {servicesOpen && (
              <div className="absolute left-1/2 -translate-x-1/2 top-full pt-3 w-72">
                <div className="card p-2 animate-fadeUp">
                  {services.map((s) => (
                    <Link
                      key={s.slug}
                      to={`/services/${s.slug}`}
                      className="block rounded-xl px-4 py-2.5 hover:bg-navy-50 transition-colors"
                    >
                      <span className="font-display font-semibold text-sm text-navy">{s[lang].title}</span>
                      <span className="block text-xs text-navy-400 mt-0.5">{s[lang].short}</span>
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>

          <NavLink to="/partenaires" className={linkClass}>
            {t('nav.partners')}
          </NavLink>
          <NavLink to="/actualites" className={linkClass}>
            {t('nav.news')}
          </NavLink>
          <NavLink to="/contact" className={linkClass}>
            {t('nav.contact')}
          </NavLink>
        </nav>

        <div className="hidden lg:flex items-center gap-4">
          <LangSwitch />
          <Link to="/contact#devis" className="btn-primary text-xs px-5 py-3">
            {t('nav.quote')}
          </Link>
        </div>

        {/* Mobile toggle */}
        <button
          className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-xl text-navy hover:bg-navy-50"
          onClick={() => setOpen((v) => !v)}
          aria-label="Menu"
        >
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="lg:hidden border-t border-navy-50 bg-white animate-fadeIn">
          <nav className="container-x py-4 flex flex-col gap-1">
            {links.slice(0, 2).map((l) => (
              <NavLink key={l.to} to={l.to} className="py-3 font-display font-semibold text-navy" end={l.to === '/'}>
                {l.label}
              </NavLink>
            ))}
            <NavLink to="/services" className="py-3 font-display font-semibold text-navy">
              {t('nav.services')}
            </NavLink>
            <div className="pl-4 flex flex-col border-l-2 border-navy-50 mb-1">
              {services.map((s) => (
                <Link key={s.slug} to={`/services/${s.slug}`} className="py-2 text-sm text-navy-500">
                  {s[lang].title}
                </Link>
              ))}
            </div>
            {links.slice(2).map((l) => (
              <NavLink key={l.to} to={l.to} className="py-3 font-display font-semibold text-navy">
                {l.label}
              </NavLink>
            ))}
            <div className="flex items-center justify-between pt-4 mt-2 border-t border-navy-50">
              <LangSwitch />
              <Link to="/contact#devis" className="btn-primary text-xs">
                {t('nav.quote')}
              </Link>
            </div>
          </nav>
        </div>
      )}
    </header>
  )
}
