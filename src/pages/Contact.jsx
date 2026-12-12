import { Phone, Mail, MapPin, Clock } from 'lucide-react'
import PageHero from '../components/PageHero'
import SectionTitle from '../components/SectionTitle'
import ContactForm from '../components/ContactForm'
import QuoteForm from '../components/QuoteForm'
import { useLang } from '../i18n/LanguageContext'
import { siteConfig, telHref } from '../data/siteConfig'

export default function Contact() {
  const { t } = useLang()
  const mapSrc = `https://www.google.com/maps?q=${encodeURIComponent(siteConfig.mapQuery)}&output=embed`

  return (
    <>
      <PageHero
        title={t('contactPage.hero')}
        breadcrumb={t('contactPage.breadcrumb')}
        image="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1600&q=80"
      />

      {/* Coordonnées + formulaire contact */}
      <section className="py-20 sm:py-24">
        <div className="container-x grid gap-12 lg:grid-cols-5">
          <div className="lg:col-span-2">
            <SectionTitle align="left" eyebrow="DAFSTAR" title={t('contactPage.infoTitle')} subtitle={t('contactPage.intro')} />
            <div className="mt-8 space-y-4">
              <InfoCard icon={Phone} title={t('contactPage.phone')}>
                {siteConfig.phones.map((p) => (
                  <a key={p} href={telHref(p)} className="block hover:text-orange transition-colors">
                    {p}
                  </a>
                ))}
              </InfoCard>
              <InfoCard icon={Mail} title={t('contactPage.email')}>
                <a href={`mailto:${siteConfig.email}`} className="hover:text-orange transition-colors break-all">
                  {siteConfig.email}
                </a>
              </InfoCard>
              <InfoCard icon={MapPin} title={t('contactPage.address')}>
                {t('contactPage.addressValue')} — {siteConfig.mapQuery}
              </InfoCard>
              <InfoCard icon={Clock} title={t('contactPage.hoursLabel')}>
                {t('topbar.hours')}
              </InfoCard>
            </div>
          </div>

          <div className="lg:col-span-3">
            <div className="card p-7 sm:p-9">
              <h3 className="font-display font-bold text-xl text-navy mb-6">{t('contactPage.formTitle')}</h3>
              <ContactForm />
            </div>
          </div>
        </div>
      </section>

      {/* Demande de devis */}
      <section id="devis" className="py-20 bg-navy-50/50">
        <div className="container-x grid gap-12 lg:grid-cols-2 lg:items-start">
          <div>
            <SectionTitle align="left" eyebrow={t('quoteForm.title')} title={t('cta.title')} subtitle={t('quoteForm.subtitle')} />
            <img
              src="https://images.unsplash.com/photo-1578575437130-527eed3abbec?auto=format&fit=crop&w=900&q=80"
              alt="Logistique"
              className="mt-8 rounded-3xl shadow-card object-cover w-full h-72 hidden lg:block"
              loading="lazy"
            />
          </div>
          <div className="card p-7 sm:p-9">
            <QuoteForm />
          </div>
        </div>
      </section>

      {/* Google Maps */}
      <section>
        <h2 className="sr-only">{t('contactPage.mapTitle')}</h2>
        <iframe
          title={t('contactPage.mapTitle')}
          src={mapSrc}
          className="w-full h-[420px] border-0 grayscale-[20%]"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          allowFullScreen
        />
      </section>
    </>
  )
}

function InfoCard({ icon: Icon, title, children }) {
  return (
    <div className="flex items-start gap-4 rounded-2xl border border-navy-50 p-5 hover:shadow-soft transition-shadow">
      <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-orange/10 text-orange shrink-0">
        <Icon size={22} />
      </span>
      <div>
        <div className="font-display font-bold text-navy text-sm">{title}</div>
        <div className="mt-1 text-sm text-navy-500">{children}</div>
      </div>
    </div>
  )
}
