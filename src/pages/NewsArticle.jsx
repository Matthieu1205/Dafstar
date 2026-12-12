import { useParams, Link, Navigate } from 'react-router-dom'
import { Calendar, ArrowLeft, ArrowRight } from 'lucide-react'
import PageHero from '../components/PageHero'
import { useLang } from '../i18n/LanguageContext'
import { news, getArticle } from '../data/content'

export default function NewsArticle() {
  const { slug } = useParams()
  const { t, lang } = useLang()
  const article = getArticle(slug)
  if (!article) return <Navigate to="/actualites" replace />

  const data = article[lang]
  const locale = lang === 'fr' ? 'fr-FR' : 'en-US'
  const date = new Date(article.date).toLocaleDateString(locale, { day: 'numeric', month: 'long', year: 'numeric' })
  const others = news.filter((n) => n.slug !== slug).slice(0, 2)

  return (
    <>
      <PageHero title={data.title} breadcrumb={data.category} image={article.image} />

      <section className="py-16 sm:py-20">
        <div className="container-x max-w-3xl">
          <Link to="/actualites" className="inline-flex items-center gap-2 text-sm font-display font-semibold text-orange">
            <ArrowLeft size={16} />
            {t('newsPage.hero')}
          </Link>
          <div className="mt-6 flex items-center gap-4 text-sm text-navy-400">
            <span className="inline-flex items-center gap-2">
              <Calendar size={15} className="text-orange" />
              {date}
            </span>
            <span className="rounded-full bg-navy-50 px-3 py-1 text-xs font-medium text-navy">{data.category}</span>
          </div>
          <h1 className="mt-4 font-display font-extrabold text-3xl sm:text-4xl text-navy leading-tight">{data.title}</h1>
          <img src={article.image} alt={data.title} className="mt-8 rounded-2xl shadow-card w-full h-80 object-cover" loading="lazy" />
          <p className="mt-8 text-lg text-navy-600 leading-relaxed font-medium">{data.excerpt}</p>
          <p className="mt-5 text-navy-500 leading-relaxed">{data.body}</p>
        </div>
      </section>

      <section className="pb-24">
        <div className="container-x max-w-3xl">
          <h3 className="font-display font-bold text-xl text-navy mb-6">{t('newsPage.hero')}</h3>
          <div className="grid gap-6 sm:grid-cols-2">
            {others.map((n) => (
              <Link key={n.slug} to={`/actualites/${n.slug}`} className="group card overflow-hidden flex">
                <img src={n.image} alt="" className="w-28 object-cover" loading="lazy" />
                <div className="p-4 flex flex-col justify-center">
                  <span className="text-xs text-orange font-semibold">{n[lang].category}</span>
                  <h4 className="mt-1 font-display font-bold text-sm text-navy leading-snug">{n[lang].title}</h4>
                  <span className="mt-2 inline-flex items-center gap-1 text-xs text-navy-400 group-hover:text-orange">
                    {t('newsPage.readArticle')} <ArrowRight size={13} />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
