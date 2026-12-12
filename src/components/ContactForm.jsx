import { useState } from 'react'
import { CheckCircle2, AlertCircle, Send } from 'lucide-react'
import { Input, Textarea } from './Field'
import { useLang } from '../i18n/LanguageContext'
import { postJSON } from '../data/api'

const empty = { name: '', email: '', phone: '', subject: '', message: '' }

export default function ContactForm() {
  const { t, lang } = useLang()
  const [form, setForm] = useState(empty)
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState('idle')

  const update = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }))

  const validate = () => {
    const e = {}
    if (!form.name.trim()) e.name = t('quoteForm.required')
    if (!form.email.trim()) e.email = t('quoteForm.required')
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) e.email = t('quoteForm.invalidEmail')
    if (!form.message.trim()) e.message = t('quoteForm.required')
    setErrors(e)
    return Object.keys(e).length === 0
  }

  const onSubmit = async (ev) => {
    ev.preventDefault()
    if (!validate()) return
    setStatus('loading')
    try {
      await postJSON('/api/contact', { ...form, lang })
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
        <p className="mt-4 font-display font-semibold text-navy">{t('contactForm.success')}</p>
        <button onClick={() => setStatus('idle')} className="btn-outline mt-6 text-xs">
          OK
        </button>
      </div>
    )
  }

  return (
    <form onSubmit={onSubmit} className="space-y-4" noValidate>
      <div className="grid gap-4 sm:grid-cols-2">
        <Input label={t('contactForm.name')} required value={form.name} onChange={update('name')} error={errors.name} />
        <Input label={t('contactForm.email')} type="email" required value={form.email} onChange={update('email')} error={errors.email} />
        <Input label={t('contactForm.phone')} value={form.phone} onChange={update('phone')} />
        <Input label={t('contactForm.subject')} value={form.subject} onChange={update('subject')} />
      </div>
      <Textarea label={t('contactForm.message')} required value={form.message} onChange={update('message')} error={errors.message} />

      {status === 'error' && (
        <div className="flex items-center gap-2 rounded-xl bg-accent/10 px-4 py-3 text-sm text-accent">
          <AlertCircle size={18} />
          {t('contactForm.error')}
        </div>
      )}

      <button type="submit" disabled={status === 'loading'} className="btn-navy w-full disabled:opacity-60">
        {status === 'loading' ? t('common.sending') : (
          <>
            <Send size={16} />
            {t('contactForm.submit')}
          </>
        )}
      </button>
    </form>
  )
}
