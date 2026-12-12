import { useState } from 'react'
import { CheckCircle2, AlertCircle, Send } from 'lucide-react'
import { Input, Textarea, Select } from './Field'
import { useLang } from '../i18n/LanguageContext'
import { services } from '../data/services'
import { postJSON } from '../data/api'

const empty = {
  name: '',
  company: '',
  phone: '',
  email: '',
  service_type: '',
  origin: '',
  destination: '',
  message: '',
}

export default function QuoteForm({ compact = false }) {
  const { t, lang } = useLang()
  const [form, setForm] = useState(empty)
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState('idle') // idle | loading | success | error

  const update = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }))

  const validate = () => {
    const e = {}
    if (!form.name.trim()) e.name = t('quoteForm.required')
    if (!form.phone.trim()) e.phone = t('quoteForm.required')
    if (!form.email.trim()) e.email = t('quoteForm.required')
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) e.email = t('quoteForm.invalidEmail')
    if (!form.service_type) e.service_type = t('quoteForm.required')
    setErrors(e)
    return Object.keys(e).length === 0
  }

  const onSubmit = async (ev) => {
    ev.preventDefault()
    if (!validate()) return
    setStatus('loading')
    try {
      await postJSON('/api/quote', { ...form, lang })
      setStatus('success')
      setForm(empty)
    } catch (err) {
      setStatus('error')
    }
  }

  if (status === 'success') {
    return (
      <div className="rounded-2xl bg-navy-50 p-8 text-center">
        <CheckCircle2 size={48} className="mx-auto text-green-600" />
        <p className="mt-4 font-display font-semibold text-navy">{t('quoteForm.success')}</p>
        <button onClick={() => setStatus('idle')} className="btn-outline mt-6 text-xs">
          OK
        </button>
      </div>
    )
  }

  return (
    <form onSubmit={onSubmit} className="space-y-4" noValidate>
      <div className={compact ? 'space-y-4' : 'grid gap-4 sm:grid-cols-2'}>
        <Input label={t('quoteForm.name')} required value={form.name} onChange={update('name')} error={errors.name} />
        <Input label={t('quoteForm.company')} value={form.company} onChange={update('company')} />
        <Input label={t('quoteForm.phone')} required value={form.phone} onChange={update('phone')} error={errors.phone} />
        <Input label={t('quoteForm.email')} type="email" required value={form.email} onChange={update('email')} error={errors.email} />
        <Select label={t('quoteForm.serviceType')} required value={form.service_type} onChange={update('service_type')} error={errors.service_type}>
          <option value="">{t('quoteForm.serviceTypePlaceholder')}</option>
          {services.map((s) => (
            <option key={s.slug} value={s.slug}>
              {s[lang].title}
            </option>
          ))}
        </Select>
        <Input label={t('quoteForm.origin')} value={form.origin} onChange={update('origin')} />
        <Input label={t('quoteForm.destination')} value={form.destination} onChange={update('destination')} />
      </div>
      <Textarea label={t('quoteForm.message')} value={form.message} onChange={update('message')} />

      {status === 'error' && (
        <div className="flex items-center gap-2 rounded-xl bg-accent/10 px-4 py-3 text-sm text-accent">
          <AlertCircle size={18} />
          {t('quoteForm.error')}
        </div>
      )}

      <button type="submit" disabled={status === 'loading'} className="btn-primary w-full disabled:opacity-60">
        {status === 'loading' ? t('common.sending') : (
          <>
            <Send size={16} />
            {t('quoteForm.submit')}
          </>
        )}
      </button>
    </form>
  )
}
