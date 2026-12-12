// Champs de formulaire réutilisables avec style cohérent.

const baseInput =
  'w-full rounded-xl border border-navy-100 bg-white px-4 py-3 text-sm text-navy placeholder-navy-300 transition-colors focus:border-orange focus:outline-none focus:ring-2 focus:ring-orange/20'

export function Input({ label, error, required, ...props }) {
  return (
    <label className="block">
      <span className="block text-sm font-medium text-navy mb-1.5">
        {label} {required && <span className="text-accent">*</span>}
      </span>
      <input className={`${baseInput} ${error ? 'border-accent' : ''}`} {...props} />
      {error && <span className="mt-1 block text-xs text-accent">{error}</span>}
    </label>
  )
}

export function Textarea({ label, error, required, rows = 5, ...props }) {
  return (
    <label className="block">
      <span className="block text-sm font-medium text-navy mb-1.5">
        {label} {required && <span className="text-accent">*</span>}
      </span>
      <textarea rows={rows} className={`${baseInput} resize-none ${error ? 'border-accent' : ''}`} {...props} />
      {error && <span className="mt-1 block text-xs text-accent">{error}</span>}
    </label>
  )
}

export function Select({ label, error, required, children, ...props }) {
  return (
    <label className="block">
      <span className="block text-sm font-medium text-navy mb-1.5">
        {label} {required && <span className="text-accent">*</span>}
      </span>
      <select className={`${baseInput} ${error ? 'border-accent' : ''}`} {...props}>
        {children}
      </select>
      {error && <span className="mt-1 block text-xs text-accent">{error}</span>}
    </label>
  )
}
