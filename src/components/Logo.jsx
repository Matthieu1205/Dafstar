import { Link } from 'react-router-dom'

/**
 * Logo DAFSTAR — marque "étoile en mouvement".
 * variant: 'dark' (texte navy, sur fond clair) | 'light' (texte blanc, sur fond sombre)
 */
export default function Logo({ variant = 'dark', className = '', withText = true }) {
  const textColor = variant === 'light' ? '#FFFFFF' : '#0A2A66'
  const subColor = variant === 'light' ? 'rgba(255,255,255,0.72)' : '#5b6b8c'

  return (
    <Link to="/" className={`inline-flex items-center gap-3 group ${className}`} aria-label="DAFSTAR — accueil">
      <svg
        width="46"
        height="46"
        viewBox="0 0 64 64"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="shrink-0 transition-transform duration-300 group-hover:-translate-y-0.5"
      >
        <rect width="64" height="64" rx="14" fill="#0A2A66" />
        <path d="M12 40c6-1 10-4 14-9" stroke="#F58220" strokeWidth="3" strokeLinecap="round" opacity="0.55" />
        <path d="M10 48c9-1 16-5 22-13" stroke="#F58220" strokeWidth="3" strokeLinecap="round" opacity="0.35" />
        <path
          d="M38 14l4.6 9.7 10.7 1.5-7.8 7.4 1.9 10.6L38 38.7 28.6 43.2l1.9-10.6-7.8-7.4 10.7-1.5L38 14z"
          fill="#F58220"
        />
        <path d="M38 14l4.6 9.7 10.7 1.5-7.8 7.4 1.9 10.6L38 38.7V14z" fill="#ff9d47" />
      </svg>
      {withText && (
        <span className="flex flex-col leading-none">
          <span
            className="font-display font-extrabold tracking-tight text-[1.4rem]"
            style={{ color: textColor }}
          >
            DAF<span style={{ color: '#F58220' }}>STAR</span>
          </span>
          <span
            className="font-body text-[0.6rem] uppercase tracking-[0.22em] mt-1"
            style={{ color: subColor }}
          >
            Logistique &amp; Transit
          </span>
        </span>
      )}
    </Link>
  )
}
