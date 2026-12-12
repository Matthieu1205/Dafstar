import { useLang } from '../i18n/LanguageContext'

export default function LangSwitch({ light = false }) {
  const { lang, setLang } = useLang()
  const base = 'px-2 py-0.5 rounded font-display font-bold text-xs transition-colors'
  const activeCls = 'bg-orange text-white'
  const idleCls = light ? 'text-white/70 hover:text-white' : 'text-navy-500 hover:text-navy'
  return (
    <div className={`inline-flex items-center gap-1 rounded-full p-1 ${light ? 'bg-white/10' : 'bg-navy-50'}`}>
      <button onClick={() => setLang('fr')} className={`${base} ${lang === 'fr' ? activeCls : idleCls}`} aria-label="Français">
        FR
      </button>
      <button onClick={() => setLang('en')} className={`${base} ${lang === 'en' ? activeCls : idleCls}`} aria-label="English">
        EN
      </button>
    </div>
  )
}
