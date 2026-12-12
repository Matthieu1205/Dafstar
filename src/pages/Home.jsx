import { Link } from 'react-router-dom'
import { ArrowRight, CheckCircle2, Award, ShieldCheck, Clock, Globe2, Headset, PackageCheck } from 'lucide-react'
import HeroSlider from '../components/HeroSlider'
import SectionTitle from '../components/SectionTitle'
import ServiceCard from '../components/ServiceCard'
import StatCounter from '../components/StatCounter'
import PartnersStrip from '../components/PartnersStrip'
import Testimonials from '../components/Testimonials'
import QuoteForm from '../components/QuoteForm'
import Icon from '../components/Icon'
import { useReveal } from '../hooks/useReveal'
import { useLang } from '../i18n/LanguageContext'
import { services } from '../data/services'

const whyIcons = ['Award', 'Headset', 'ShieldCheck', 'Globe2']

export default function Home() {
  const { t, lang } = useLang()
  const introRef = useReveal()
  const network = t('network')

  return (
    <>
      <HeroSlider />

      {/* Intro / Présentation */}
      <section className="py-20 sm:py-28">
        <div className="container-x grid gap-14 lg:grid-cols-2 lg:items-center">
          <div ref={introRef} className="reveal relative">
            <div className="relative grid grid-cols-2 gap-4">
              <img
                src="https://images.unsplash.com/photo-1578575437130-527eed3abbec?auto=format&fit=crop&w=700&q=80"
                alt="Port et conteneurs"
                className="rounded-2xl shadow-card object-cover h-64 w-full"
                loading="lazy"
              />
              <img
                src="https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?auto=format&fit=crop&w=700&q=80"
                alt="Transport logistique"
                className="rounded-2xl shadow-card object-cover h-64 w-full mt-8"
                loading="lazy"
              />
            </div>
            <div className="absolute -bottom-6 left-6 bg-navy text-white rounded-2xl px-7 py-5 shadow-card-hover">
              <div className="font-display font-extrabold text-3xl text-orange">15+</div>
              <div className="text-xs text-white/80 mt-1">
                {lang === 'fr' ? "ans d'expertise" : 'years of expertise'}
              </div>
            </div>
          </div>

          <div>
            <span className="eyebrow">{t('intro.eyebrow')}</span>
            <h2 className="mt-3 font-display font-extrabold text-3xl sm:text-4xl text-navy leading-tight">
              {t('intro.title')}
            </h2>
            <span className="mt-4 block h-1 w-16 rounded-full bg-orange" />
            <p className="mt-6 text-navy-500 leading-relaxed">{t('intro.p1')}</p>
            <p className="mt-4 text-navy-500 leading-relaxed">{t('intro.p2')}</p>
            <ul className="mt-7 grid sm:grid-cols-2 gap-3">
              {t('intro.points').map((p) => (
                <li key={p} className="flex items-start gap-2.5 text-sm text-navy-700 font-medium">
                  <CheckCircle2 size={19} className="text-orange shrink-0 mt-0.5" />
                  {p}
                </li>
              ))}
            </ul>
            <div className="mt-9 flex flex-wrap gap-4">
              <Link to="/a-propos" className="btn-navy">
                {t('common.readMore')}
                <ArrowRight size={16} />
              </Link>
              <Link to="/contact#devis" className="btn-outline">
                {t('common.getQuote')}
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="py-20 sm:py-24 bg-navy-50/50">
        <div className="container-x">
          <SectionTitle eyebrow={t('common.ourServices')} title={t('servicesPage.hero')} subtitle={t('servicesPage.intro')} />
          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((s, i) => (
              <ServiceCard key={s.slug} service={s} index={i} />
            ))}
            <Link
              to="/services"
              className="group card p-7 flex flex-col items-start justify-center bg-navy text-white hover:shadow-card-hover hover:-translate-y-1.5"
            >
              <span className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-white/10">
                <ArrowRight size={26} className="text-orange transition-transform group-hover:translate-x-1" />
              </span>
              <h3 className="mt-6 font-display font-bold text-lg">{t('common.allServices')}</h3>
              <p className="mt-2 text-sm text-white/70">
                {lang === 'fr' ? 'Découvrez toutes nos prestations logistiques.' : 'Discover all our logistics services.'}
              </p>
            </Link>
          </div>
        </div>
      </section>

      {/* Pourquoi nous choisir */}
      <section className="py-20 sm:py-28">
        <div className="container-x grid gap-14 lg:grid-cols-2 lg:items-center">
          <div>
            <SectionTitle align="left" eyebrow="DAFSTAR" title={t('whyTitle')} subtitle={t('whySubtitle')} />
            <div className="mt-10 grid sm:grid-cols-2 gap-6">
              {t('why').map((w, i) => (
                <WhyItem key={i} icon={whyIcons[i]} title={w.title} text={w.text} index={i} />
              ))}
            </div>
          </div>
          <div className="relative">
            <img
              src="https://images.unsplash.com/photo-1566576912321-d58ddd7a6088?auto=format&fit=crop&w=900&q=80"
              alt="Conteneurs portuaires"
              className="rounded-3xl shadow-card object-cover w-full h-[520px]"
              loading="lazy"
            />
            <div className="absolute inset-0 rounded-3xl ring-1 ring-navy/5" />
          </div>
        </div>
      </section>

      {/* Chiffres clés */}
      <section className="relative py-20 overflow-hidden bg-navy-grad">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-10"
          style={{ backgroundImage: "url(https://images.unsplash.com/photo-1494412574643-ff11b0a5c1c3?auto=format&fit=crop&w=1600&q=80)" }}
        />
        <div className="container-x relative">
          <SectionTitle light eyebrow="" title={t('stats.title')} subtitle={t('stats.subtitle')} />
          <div className="mt-14 grid grid-cols-2 lg:grid-cols-4 gap-10">
            {t('stats.items').map((s, i) => (
              <StatCounter key={i} value={s.value} suffix={s.suffix} label={s.label} />
            ))}
          </div>
        </div>
      </section>

      {/* Réseau international */}
      <section className="py-20 sm:py-28">
        <div className="container-x grid gap-14 lg:grid-cols-2 lg:items-center">
          <div className="order-2 lg:order-1">
            <img
              src="https://images.unsplash.com/photo-1521295121783-8a321d551ad2?auto=format&fit=crop&w=900&q=80"
              alt="Réseau mondial"
              className="rounded-3xl shadow-card object-cover w-full h-[420px]"
              loading="lazy"
            />
          </div>
          <div className="order-1 lg:order-2">
            <SectionTitle align="left" eyebrow={network.eyebrow} title={network.title} />
            <p className="mt-6 text-navy-500 leading-relaxed">{network.text}</p>
            <div className="mt-7 flex flex-wrap gap-3">
              {network.regions.map((r) => (
                <span key={r} className="inline-flex items-center gap-2 rounded-full bg-navy-50 px-4 py-2 text-sm font-medium text-navy">
                  <Globe2 size={15} className="text-orange" />
                  {r}
                </span>
              ))}
            </div>
            <Link to="/partenaires" className="btn-navy mt-9">
              {t('nav.partners')}
              <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      {/* Partenaires */}
      <section className="py-16 bg-navy-50/50">
        <div className="container-x">
          <SectionTitle eyebrow={t('partnersSection.eyebrow')} title={t('partnersSection.title')} subtitle={t('partnersSection.text')} />
        </div>
        <div className="mt-12">
          <PartnersStrip />
        </div>
      </section>

      {/* Témoignages */}
      <section className="py-20 sm:py-24">
        <div className="container-x">
          <SectionTitle eyebrow={t('testimonialsSection.eyebrow')} title={t('testimonialsSection.title')} />
          <div className="mt-14">
            <Testimonials />
          </div>
        </div>
      </section>

      {/* Demande de devis */}
      <section id="devis" className="relative py-20 sm:py-24 bg-navy-grad overflow-hidden">
        <div className="container-x relative grid gap-12 lg:grid-cols-2 lg:items-center">
          <div className="text-white">
            <span className="eyebrow text-orange">{t('quoteForm.title')}</span>
            <h2 className="mt-3 font-display font-extrabold text-3xl sm:text-4xl leading-tight">
              {t('cta.title')}
            </h2>
            <p className="mt-5 text-white/75 leading-relaxed max-w-md">{t('cta.text')}</p>
            <ul className="mt-8 space-y-4">
              {[PackageCheck, Clock, ShieldCheck].map((I, i) => (
                <li key={i} className="flex items-center gap-3 text-white/85">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/10">
                    <I size={20} className="text-orange" />
                  </span>
                  <span className="text-sm">
                    {t('intro.points')[i]}
                  </span>
                </li>
              ))}
            </ul>
          </div>
          <div className="card p-7 sm:p-9">
            <h3 className="font-display font-bold text-xl text-navy">{t('quoteForm.title')}</h3>
            <p className="text-sm text-navy-400 mt-1 mb-6">{t('quoteForm.subtitle')}</p>
            <QuoteForm />
          </div>
        </div>
      </section>
    </>
  )
}

function WhyItem({ icon, title, text, index }) {
  const ref = useReveal()
  return (
    <div ref={ref} className="reveal" style={{ transitionDelay: `${index * 90}ms` }}>
      <span className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-orange/10 text-orange">
        <Icon name={icon} size={24} strokeWidth={1.8} />
      </span>
      <h3 className="mt-4 font-display font-bold text-navy">{title}</h3>
      <p className="mt-2 text-sm text-navy-500 leading-relaxed">{text}</p>
    </div>
  )
}
