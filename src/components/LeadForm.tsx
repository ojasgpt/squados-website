import { useLayoutEffect, useRef, useState } from 'react'
import { ArrowRight, CheckCircle2, Loader2, X } from 'lucide-react'

const SUPABASE_URL  = 'https://qgzcxpltjsfpnzpzjtjt.supabase.co'
const SUPABASE_ANON = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InFnemN4cGx0anNmcG56cHpqdGp0Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzcxMjkwNzIsImV4cCI6MjA5MjcwNTA3Mn0.1pvuIKnwdrqQ6nT-8haCGtLcaiz-8ER5jFy5BnCB9K0'

const PLANS = ['Starter', 'Growth', 'Elite', 'Not sure yet']

interface Props {
  defaultPlan?: string
  onClose: () => void
}

export function LeadForm({ defaultPlan, onClose }: Props) {
  const [form, setForm] = useState({
    academy_name:  '',
    contact_name:  '',
    email:         '',
    phone:         '',
    player_count:  '',
    plan:          defaultPlan ?? 'Not sure yet',
    message:       '',
  })
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle')

  const set = (key: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
    setForm(prev => ({ ...prev, [key]: e.target.value }))

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setStatus('submitting')
    try {
      const res = await fetch(`${SUPABASE_URL}/rest/v1/leads`, {
        method:  'POST',
        headers: {
          'Content-Type':  'application/json',
          'apikey':        SUPABASE_ANON,
          'Authorization': `Bearer ${SUPABASE_ANON}`,
          'Prefer':        'return=minimal',
        },
        body: JSON.stringify(form),
      })
      if (!res.ok) throw new Error('Failed')
      setStatus('success')
    } catch {
      setStatus('error')
    }
  }

  const dialogRef = useRef<HTMLDialogElement>(null)

  // A native modal dialog gives us focus trapping, Escape to close and focus return.
  // Layout effect, so close() runs while the dialog is still in the page and focus can return.
  useLayoutEffect(() => {
    const dialog = dialogRef.current
    dialog?.showModal()
    return () => dialog?.close()
  }, [])

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="lead-form-title"
      onCancel={onClose}
      onClick={e => e.target === e.currentTarget && onClose()}
      className="dialog-panel m-auto max-h-[calc(100dvh-2rem)] w-[calc(100%-2rem)] max-w-lg overflow-y-auto rounded-xl bg-white text-ink shadow-2xl backdrop:bg-ink/50"
    >
      <div className="p-5 sm:p-7">
        <div className="mb-6 flex items-start justify-between gap-4">
          <div>
            <h2 id="lead-form-title" className="text-xl font-semibold tracking-tight">Get started with SquadOS</h2>
            <p className="mt-1 text-sm text-muted">We'll set up your academy workspace — usually within 24 hours.</p>
          </div>
          <button onClick={onClose} aria-label="Close" className="-mr-2 -mt-2 flex h-11 w-11 shrink-0 items-center justify-center rounded-lg text-muted hover:bg-surface">
            <X className="h-5 w-5" />
          </button>
        </div>

        {status === 'success' ? (
          <div role="status" className="flex flex-col items-center py-6 text-center">
            <CheckCircle2 className="h-10 w-10 text-brand" />
            <h3 className="mt-4 text-lg font-semibold">We've got your details!</h3>
            <p className="mt-2 max-w-xs text-[0.9375rem] text-muted">
              Ojas will personally reach out within 24 hours to set up your academy workspace.
            </p>
            <button onClick={onClose} className="btn btn-secondary mt-6">Close</button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <FormField label="Academy name" required>
                <input required autoComplete="organization" value={form.academy_name} onChange={set('academy_name')} placeholder="StepUp FC" className="field" />
              </FormField>
              <FormField label="Your name" required>
                <input required autoComplete="name" value={form.contact_name} onChange={set('contact_name')} placeholder="Ojas Gupte" className="field" />
              </FormField>
              <FormField label="Email" required>
                <input required type="email" autoComplete="email" value={form.email} onChange={set('email')} placeholder="you@youracademy.com" className="field" />
              </FormField>
              <FormField label="WhatsApp / Phone">
                <input type="tel" autoComplete="tel" value={form.phone} onChange={set('phone')} placeholder="+91 98765 43210" className="field" />
              </FormField>
              <FormField label="Number of players">
                <select value={form.player_count} onChange={set('player_count')} className="field">
                  <option value="">Select range</option>
                  <option>Under 20</option>
                  <option>20–50</option>
                  <option>50–100</option>
                  <option>100–250</option>
                  <option>250+</option>
                </select>
              </FormField>
              <FormField label="Interested plan">
                <select value={form.plan} onChange={set('plan')} className="field">
                  {PLANS.map(p => <option key={p}>{p}</option>)}
                </select>
              </FormField>
            </div>

            <FormField label="Anything else we should know?">
              <textarea value={form.message} onChange={set('message')} placeholder="Custom requirements, existing tools, timeline…" rows={2} className="field resize-none" />
            </FormField>

            {status === 'error' && (
              <p role="alert" className="text-sm text-red-700">
                Something went wrong. Email us directly at hello@squados.in
              </p>
            )}

            <button type="submit" disabled={status === 'submitting'} className="btn btn-primary w-full disabled:opacity-60">
              {status === 'submitting'
                ? <><Loader2 className="h-4 w-4 animate-spin" /> Sending…</>
                : <>Request your academy setup <ArrowRight className="h-4 w-4" /></>}
            </button>
            <p className="text-center text-sm text-muted">No credit card needed · We'll contact you within 24 hours</p>
          </form>
        )}
      </div>
    </dialog>
  )
}

function FormField({ label, required, children }: {
  label: string
  required?: boolean
  children: React.ReactNode
}) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-sm font-medium">
        {label}{required && <span className="text-red-700"> *</span>}
      </span>
      {children}
    </label>
  )
}
