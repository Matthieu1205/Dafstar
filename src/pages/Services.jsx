import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import PageHero from '../components/PageHero'
import SectionTitle from '../components/SectionTitle'
import ServiceCard from '../components/ServiceCard'
import { useLang } from '../i18n/LanguageContext'
import { services } from '../data/services'

export default function Services() {
  const { t } = useLang()
  return (
    <>
      <PageHero
        title={t('servicesPage.hero')}
        breadcrumb={t('servicesPage.breadcrumb')}
        image="https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?auto=format&fit=crop&w=1600&q=80"
      />

      <section className="py-20 sm:py-24">
        <div className="container-x">
          <SectionTitle eyebrow={t('common.ourServices')} title={t('servicesPage.hero')} subtitle={t('servicesPage.intro')} />
          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((s, i) => (
              <ServiceCard key={s.slug} service={s} index={i} />
            ))}
          </div>
        </div>
      </section>

      <section className="pb-24">
        <div className="container-x">
          <div className="rounded-3xl bg-navy-grad px-8 sm:px-14 py-14 text-center text-white">
            <h2 className="font-display font-extrabold text-3xl sm:text-4xl">{t('cta.title')}</h2>
            <p className="mt-4 text-white/75 max-w-xl mx-auto">{t('cta.text')}</p>
            <Link to="/contact#devis" className="btn-primary mt-8">
              {t('common.getQuote')}
              <ArrowRight size={17} />
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
