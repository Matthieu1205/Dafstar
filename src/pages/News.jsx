import { Link } from 'react-router-dom'
import { Calendar, ArrowRight } from 'lucide-react'
import PageHero from '../components/PageHero'
import SectionTitle from '../components/SectionTitle'
import { useReveal } from '../hooks/useReveal'
import { useLang } from '../i18n/LanguageContext'
import { news } from '../data/content'

export default function News() {
  const { t, lang } = useLang()
  const locale = lang === 'fr' ? 'fr-FR' : 'en-US'

  return (
    <>
      <PageHero
        title={t('newsPage.hero')}
        breadcrumb={t('newsPage.breadcrumb')}
        image="https://images.unsplash.com/photo-1504711434969-e33886168f5c?auto=format&fit=crop&w=1600&q=80"
      />

      <section className="py-20 sm:py-24">
        <div className="container-x">
          <SectionTitle eyebrow="DAFSTAR" title={t('newsPage.hero')} subtitle={t('newsPage.intro')} />
          <div className="mt-14 grid gap-7 md:grid-cols-2 lg:grid-cols-3">
            {news.map((article, i) => {
              const d = article[lang]
              return (
                <Article
                  key={article.slug}
                  article={article}
                  data={d}
                  date={new Date(article.date).toLocaleDateString(locale, { day: 'numeric', month: 'long', year: 'numeric' })}
                  read={t('newsPage.readArticle')}
                  index={i}
                />
              )
            })}
          </div>
        </div>
      </section>
    </>
  )
}

function Article({ article, data, date, read, index }) {
  const ref = useReveal()
  return (
    <article ref={ref} className="reveal card overflow-hidden flex flex-col hover:shadow-card-hover hover:-translate-y-1.5" style={{ transitionDelay: `${index * 90}ms` }}>
      <div className="relative h-52 overflow-hidden">
        <img src={article.image} alt={data.title} className="h-full w-full object-cover transition-transform duration-500 hover:scale-105" loading="lazy" />
        <span className="absolute top-4 left-4 rounded-full bg-orange px-3 py-1 text-xs font-display font-semibold text-white">
          {data.category}
        </span>
      </div>
      <div className="p-6 flex flex-col flex-1">
        <span className="inline-flex items-center gap-2 text-xs text-navy-400">
          <Calendar size={14} className="text-orange" />
          {date}
        </span>
        <h3 className="mt-3 font-display font-bold text-lg text-navy leading-snug">{data.title}</h3>
        <p className="mt-2 text-sm text-navy-500 leading-relaxed flex-1">{data.excerpt}</p>
        <Link to={`/actualites/${article.slug}`} className="mt-5 inline-flex items-center gap-1.5 font-display font-semibold text-sm text-orange">
          {read}
          <ArrowRight size={15} />
        </Link>
      </div>
    </article>
  )
}
