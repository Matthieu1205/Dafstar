import { useState, useEffect, useCallback } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, ChevronLeft, ChevronRight, Phone } from 'lucide-react'
import { useLang } from '../i18n/LanguageContext'
import { siteConfig, telHref } from '../data/siteConfig'

const images = [
  'https://images.unsplash.com/photo-1605281317010-fe5ffe798166?auto=format&fit=crop&w=1920&q=80',
  'https://images.unsplash.com/photo-1494412574643-ff11b0a5c1c3?auto=format&fit=crop&w=1920&q=80',
  'https://images.unsplash.com/photo-1578575437130-527eed3abbec?auto=format&fit=crop&w=1920&q=80',
]

export default function HeroSlider() {
  const { t } = useLang()
  const slides = t('hero.slides')
  const [index, setIndex] = useState(0)

  const next = useCallback(() => setIndex((i) => (i + 1) % slides.length), [slides.length])
  const prev = () => setIndex((i) => (i - 1 + slides.length) % slides.length)

  useEffect(() => {
    const id = setInterval(next, 6000)
    return () => clearInterval(id)
  }, [next])

  return (
    <section className="relative h-[88vh] min-h-[560px] max-h-[820px] overflow-hidden">
      {/* Slides */}
      {images.map((img, i) => (
        <div
          key={i}
          className={`absolute inset-0 transition-opacity duration-1000 ${i === index ? 'opacity-100' : 'opacity-0'}`}
          aria-hidden={i !== index}
        >
          <div
            className={`absolute inset-0 bg-cover bg-center ${i === index ? 'animate-kenburns' : ''}`}
            style={{ backgroundImage: `url(${img})` }}
          />
          <div className="absolute inset-0 bg-gradient-to-r from-navy-900/92 via-navy-900/75 to-navy-900/30" />
          <div className="absolute inset-0 bg-gradient-to-t from-navy-900/70 to-transparent" />
        </div>
      ))}

      {/* Content */}
      <div className="container-x relative h-full flex items-center">
        <div className="max-w-2xl" key={index}>
          <span className="eyebrow text-orange animate-fadeUp">
            <span className="h-px w-8 bg-orange inline-block" />
            {slides[index].tag}
          </span>
          <h1
            className="mt-5 font-display font-extrabold text-4xl sm:text-5xl lg:text-6xl text-white leading-[1.08] animate-fadeUp"
            style={{ animationDelay: '80ms' }}
          >
            {slides[index].title}
          </h1>
          <p
            className="mt-6 text-lg text-white/80 leading-relaxed max-w-xl animate-fadeUp"
            style={{ animationDelay: '160ms' }}
          >
            {slides[index].text}
          </p>
          <div className="mt-9 flex flex-wrap items-center gap-4 animate-fadeUp" style={{ animationDelay: '240ms' }}>
            <Link to="/contact#devis" className="btn-primary">
              {t('common.getQuote')}
              <ArrowRight size={17} />
            </Link>
            <a href={telHref(siteConfig.phones[0])} className="btn-ghost">
              <Phone size={16} />
              {siteConfig.phones[0]}
            </a>
          </div>
        </div>
      </div>

      {/* Controls */}
      <div className="absolute bottom-8 right-8 hidden sm:flex items-center gap-3 z-10">
        <button onClick={prev} className="w-11 h-11 rounded-full border border-white/30 text-white flex items-center justify-center hover:bg-white hover:text-navy transition-colors" aria-label="Précédent">
          <ChevronLeft size={20} />
        </button>
        <button onClick={next} className="w-11 h-11 rounded-full border border-white/30 text-white flex items-center justify-center hover:bg-white hover:text-navy transition-colors" aria-label="Suivant">
          <ChevronRight size={20} />
        </button>
      </div>

      {/* Dots */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 sm:left-auto sm:translate-x-0 sm:bottom-10 sm:right-32 flex items-center gap-2 z-10">
        {slides.map((_, i) => (
          <button
            key={i}
            onClick={() => setIndex(i)}
            className={`h-1.5 rounded-full transition-all ${i === index ? 'w-8 bg-orange' : 'w-2.5 bg-white/40 hover:bg-white/70'}`}
            aria-label={`Slide ${i + 1}`}
          />
        ))}
      </div>
    </section>
  )
}
