import { Link } from 'react-router-dom'
import { Target, Eye, ShieldCheck, Handshake, Award, Users, ArrowRight, CheckCircle2 } from 'lucide-react'
import PageHero from '../components/PageHero'
import SectionTitle from '../components/SectionTitle'
import StatCounter from '../components/StatCounter'
import { useReveal } from '../hooks/useReveal'
import { useLang } from '../i18n/LanguageContext'

const valueIcons = [ShieldCheck, Eye, Award, Handshake]

export default function About() {
  const { t } = useLang()
  const a = (k) => t(`about.${k}`)

  return (
    <>
      <PageHero
        title={a('hero')}
        breadcrumb={a('breadcrumb')}
        image="https://images.unsplash.com/photo-1494412574643-ff11b0a5c1c3?auto=format&fit=crop&w=1600&q=80"
      />

      {/* Qui sommes-nous */}
      <section className="py-20 sm:py-28">
        <div className="container-x grid gap-14 lg:grid-cols-2 lg:items-center">
          <div className="relative">
            <img
              src="https://images.unsplash.com/photo-1577416412292-747c6607f055?auto=format&fit=crop&w=900&q=80"
              alt="Équipe logistique"
              className="rounded-3xl shadow-card object-cover w-full h-[460px]"
              loading="lazy"
            />
          </div>
          <div>
            <SectionTitle align="left" eyebrow="DAFSTAR" title={a('whoTitle')} />
            <p className="mt-6 text-navy-500 leading-relaxed">{a('whoText1')}</p>
            <p className="mt-4 text-navy-500 leading-relaxed">{a('whoText2')}</p>
            <Link to="/contact#devis" className="btn-primary mt-8">
              {t('common.getQuote')}
              <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      {/* Mission / Vision */}
      <section className="pb-8">
        <div className="container-x grid gap-6 md:grid-cols-2">
          <Panel icon={Target} title={a('missionTitle')} text={a('missionText')} />
          <Panel icon={Eye} title={a('visionTitle')} text={a('visionText')} dark />
        </div>
      </section>

      {/* Valeurs */}
      <section className="py-20 sm:py-24">
        <div className="container-x">
          <SectionTitle eyebrow="DAFSTAR" title={a('valuesTitle')} />
          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {t('about.values').map((v, i) => {
              const I = valueIcons[i]
              return (
                <ValueCard key={i} Icon={I} title={v.title} text={v.text} index={i} />
              )
            })}
          </div>
        </div>
      </section>

      {/* Engagement qualité */}
      <section className="py-20 bg-navy-grad">
        <div className="container-x grid gap-14 lg:grid-cols-2 lg:items-center">
          <div>
            <SectionTitle light align="left" eyebrow="" title={a('qualityTitle')} />
            <p className="mt-6 text-white/75 leading-relaxed">{a('qualityText')}</p>
            <ul className="mt-7 space-y-3">
              {t('intro.points').map((p) => (
                <li key={p} className="flex items-center gap-3 text-white/85 text-sm">
                  <CheckCircle2 size={18} className="text-orange shrink-0" />
                  {p}
                </li>
              ))}
            </ul>
          </div>
          <div className="grid grid-cols-2 gap-8">
            {t('stats.items').map((s, i) => (
              <StatCounter key={i} value={s.value} suffix={s.suffix} label={s.label} />
            ))}
          </div>
        </div>
      </section>

      {/* Équipe */}
      <section className="py-20 sm:py-24">
        <div className="container-x text-center">
          <SectionTitle eyebrow={<Users size={14} className="inline" />} title={a('teamTitle')} subtitle={a('teamText')} />
        </div>
      </section>
    </>
  )
}

function Panel({ icon: Icon, title, text, dark }) {
  const ref = useReveal()
  return (
    <div
      ref={ref}
      className={`reveal rounded-3xl p-9 ${dark ? 'bg-navy text-white' : 'bg-navy-50'}`}
    >
      <span className={`inline-flex items-center justify-center w-14 h-14 rounded-2xl ${dark ? 'bg-white/10' : 'bg-white'} text-orange`}>
        <Icon size={26} />
      </span>
      <h3 className={`mt-6 font-display font-bold text-xl ${dark ? 'text-white' : 'text-navy'}`}>{title}</h3>
      <p className={`mt-3 leading-relaxed ${dark ? 'text-white/75' : 'text-navy-500'}`}>{text}</p>
    </div>
  )
}

function ValueCard({ Icon, title, text, index }) {
  const ref = useReveal()
  return (
    <div ref={ref} className="reveal card p-7 text-center hover:shadow-card-hover hover:-translate-y-1.5" style={{ transitionDelay: `${index * 90}ms` }}>
      <span className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-navy-50 text-navy mx-auto">
        <Icon size={26} strokeWidth={1.8} />
      </span>
      <h3 className="mt-5 font-display font-bold text-navy">{title}</h3>
      <p className="mt-2 text-sm text-navy-500 leading-relaxed">{text}</p>
    </div>
  )
}
