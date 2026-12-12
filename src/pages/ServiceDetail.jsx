import { useParams, Link, Navigate } from 'react-router-dom'
import { Check, ArrowRight, ArrowUpRight } from 'lucide-react'
import PageHero from '../components/PageHero'
import SectionTitle from '../components/SectionTitle'
import QuoteForm from '../components/QuoteForm'
import Icon from '../components/Icon'
import { useLang } from '../i18n/LanguageContext'
import { services, getService } from '../data/services'

export default function ServiceDetail() {
  const { slug } = useParams()
  const { t, lang } = useLang()
  const service = getService(slug)

  if (!service) return <Navigate to="/services" replace />

  const data = service[lang]
  const others = services.filter((s) => s.slug !== slug)

  return (
    <>
      <PageHero title={data.title} breadcrumb={data.title} image={service.image} />

      <section className="py-20 sm:py-24">
        <div className="container-x grid gap-14 lg:grid-cols-3">
          {/* Contenu principal */}
          <div className="lg:col-span-2">
            <span className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-orange/10 text-orange">
              <Icon name={service.icon} size={30} strokeWidth={1.8} />
            </span>
            <span className="eyebrow mt-6 block">{t('servicesPage.detailIntro')}</span>
            <h2 className="mt-2 font-display font-extrabold text-3xl text-navy">{data.title}</h2>
            <p className="mt-5 text-navy-500 leading-relaxed text-lg">{data.intro}</p>

            <img src={service.image} alt={data.title} className="mt-8 rounded-2xl shadow-card w-full h-72 object-cover" loading="lazy" />

            {/* Prestations */}
            <div className="mt-10 grid sm:grid-cols-2 gap-3">
              {data.features.map((f) => (
                <div key={f} className="flex items-center gap-3 rounded-xl bg-navy-50 px-4 py-3">
                  <span className="flex h-7 w-7 items-center justify-center rounded-full bg-orange text-white shrink-0">
                    <Check size={15} />
                  </span>
                  <span className="font-medium text-sm text-navy">{f}</span>
                </div>
              ))}
            </div>

            {/* Avantages */}
            <h3 className="mt-12 font-display font-bold text-2xl text-navy">{t('servicesPage.advantagesTitle')}</h3>
            <span className="mt-3 block h-1 w-14 rounded-full bg-orange" />
            <ul className="mt-6 space-y-3">
              {data.advantages.map((adv) => (
                <li key={adv} className="flex items-start gap-3 text-navy-600">
                  <Check size={20} className="text-orange shrink-0 mt-0.5" />
                  {adv}
                </li>
              ))}
            </ul>

            {/* Processus */}
            <h3 className="mt-12 font-display font-bold text-2xl text-navy">{t('servicesPage.processTitle')}</h3>
            <span className="mt-3 block h-1 w-14 rounded-full bg-orange" />
            <div className="mt-8 grid sm:grid-cols-2 gap-5">
              {data.process.map((step, i) => (
                <div key={i} className="relative rounded-2xl border border-navy-50 p-6 hover:shadow-soft transition-shadow">
                  <span className="absolute -top-4 left-6 flex h-9 w-9 items-center justify-center rounded-full bg-navy text-white font-display font-bold text-sm">
                    {i + 1}
                  </span>
                  <h4 className="mt-3 font-display font-bold text-navy">{step.title}</h4>
                  <p className="mt-2 text-sm text-navy-500 leading-relaxed">{step.text}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Sidebar */}
          <aside className="lg:col-span-1">
            <div className="lg:sticky lg:top-24 space-y-6">
              <div className="card p-7">
                <h3 className="font-display font-bold text-lg text-navy">{t('quoteForm.title')}</h3>
                <p className="text-sm text-navy-400 mt-1 mb-5">{t('quoteForm.subtitle')}</p>
                <QuoteForm compact />
              </div>

              <div className="card p-7">
                <h3 className="font-display font-bold text-navy mb-4">{t('servicesPage.relatedTitle')}</h3>
                <ul className="space-y-2">
                  {others.map((s) => (
                    <li key={s.slug}>
                      <Link
                        to={`/services/${s.slug}`}
                        className="group flex items-center justify-between gap-3 rounded-xl px-4 py-3 hover:bg-navy-50 transition-colors"
                      >
                        <span className="flex items-center gap-3">
                          <Icon name={s.icon} size={18} className="text-orange" />
                          <span className="font-medium text-sm text-navy">{s[lang].title}</span>
                        </span>
                        <ArrowUpRight size={16} className="text-navy-300 group-hover:text-orange transition-colors" />
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </aside>
        </div>
      </section>
    </>
  )
}
