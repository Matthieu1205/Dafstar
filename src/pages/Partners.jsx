import { Globe2, Ship, Plane, Network } from 'lucide-react'
import PageHero from '../components/PageHero'
import SectionTitle from '../components/SectionTitle'
import { useReveal } from '../hooks/useReveal'
import { useLang } from '../i18n/LanguageContext'
import { partners } from '../data/content'

const catIcons = [Globe2, Ship, Plane, Network]

export default function Partners() {
  const { t } = useLang()
  return (
    <>
      <PageHero
        title={t('partnersPage.hero')}
        breadcrumb={t('partnersPage.breadcrumb')}
        image="https://images.unsplash.com/photo-1521295121783-8a321d551ad2?auto=format&fit=crop&w=1600&q=80"
      />

      <section className="py-20 sm:py-24">
        <div className="container-x">
          <SectionTitle eyebrow="DAFSTAR" title={t('partnersPage.hero')} subtitle={t('partnersPage.intro')} />
          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {t('partnersPage.categories').map((c, i) => {
              const I = catIcons[i]
              return <Cat key={i} Icon={I} title={c.title} text={c.text} index={i} />
            })}
          </div>
        </div>
      </section>

      {/* Logos partenaires */}
      <section className="pb-12">
        <div className="container-x">
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-5">
            {partners.map((p) => (
              <div
                key={p.name}
                className="flex h-28 items-center justify-center rounded-2xl border border-navy-50 bg-white shadow-soft hover:shadow-card transition-shadow"
              >
                <span className="font-display font-extrabold text-xl text-navy-300 tracking-tight">{p.name}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Horaires */}
      <section className="py-20">
        <div className="container-x grid gap-12 lg:grid-cols-2 lg:items-center">
          <div>
            <SectionTitle align="left" eyebrow="" title={t('partnersPage.hoursTitle')} />
            <div className="mt-8 rounded-2xl border border-navy-50 overflow-hidden">
              {t('partnersPage.hours').map((h, i) => (
                <div
                  key={h.day}
                  className={`flex items-center justify-between px-6 py-4 ${i % 2 === 0 ? 'bg-navy-50/50' : 'bg-white'}`}
                >
                  <span className="font-medium text-navy">{h.day}</span>
                  <span className={`text-sm ${h.time.toLowerCase().includes('fermé') || h.time.toLowerCase().includes('closed') ? 'text-accent font-medium' : 'text-navy-500'}`}>
                    {h.time}
                  </span>
                </div>
              ))}
            </div>
          </div>
          <div>
            <img
              src="https://images.unsplash.com/photo-1494412574643-ff11b0a5c1c3?auto=format&fit=crop&w=900&q=80"
              alt="Port"
              className="rounded-3xl shadow-card object-cover w-full h-[460px]"
              loading="lazy"
            />
          </div>
        </div>
      </section>
    </>
  )
}

function Cat({ Icon, title, text, index }) {
  const ref = useReveal()
  return (
    <div ref={ref} className="reveal card p-7 hover:shadow-card-hover hover:-translate-y-1.5" style={{ transitionDelay: `${index * 90}ms` }}>
      <span className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-navy-50 text-navy">
        <Icon size={26} strokeWidth={1.8} />
      </span>
      <h3 className="mt-5 font-display font-bold text-navy">{title}</h3>
      <p className="mt-2 text-sm text-navy-500 leading-relaxed">{text}</p>
    </div>
  )
}
