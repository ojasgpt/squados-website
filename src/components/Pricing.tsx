import { Check } from 'lucide-react'

const PLANS = [
  {
    name: 'Starter',
    price: '₹2,499',
    period: '/mo',
    desc: 'For small and grassroots academies getting started digitally.',
    badge: null,
    features: [
      'Admin, Head Coach and Coach portals',
      'Up to 30 players',
      'Shared academy subdomain',
      'Session & player tracking',
      'SquadOS branding (footer)',
      'Email support',
    ],
    cta: 'Get started',
  },
  {
    name: 'Growth',
    price: '₹5,999',
    period: '/mo',
    desc: 'For established academies with more squads and players.',
    badge: 'Most popular',
    features: [
      'All Starter portals',
      'Player + Parent portals (coming soon)',
      'Up to 100 players',
      'Custom subdomain',
      'Reduced SquadOS branding',
      'Parent visibility reports (coming soon)',
      'Priority support',
    ],
    cta: 'Get started',
  },
  {
    name: 'Elite',
    price: '₹14,999',
    period: '/mo',
    desc: 'For professional academies that need full branding control.',
    badge: null,
    features: [
      'All available portals',
      'Unlimited players',
      'Full white-label (no SquadOS branding)',
      'Custom domain',
      'Physio, Scout & Analyst portals (coming soon)',
      'Dedicated onboarding',
    ],
    cta: 'Talk to us',
  },
]

export function Pricing({ onSelectPlan }: { onSelectPlan: (plan: string) => void }) {
  return (
    <section id="pricing" className="section bg-surface">
      <div className="container-page">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="heading">Simple, transparent pricing.</h2>
          <p className="lede mt-5 text-balance">
            No setup fees. No surprise charges. Cancel anytime.
            Start free for 14 days on any plan.
          </p>
          <p className="mt-3 text-sm text-muted">
            Pricing in INR · Regional pricing available for UK, Middle East, Europe &amp; Africa
          </p>
        </div>

        <div className="mt-12 grid gap-5 lg:grid-cols-3">
          {PLANS.map(({ name, price, period, desc, badge, features, cta }) => (
            <div
              key={name}
              className={`flex flex-col rounded-xl border bg-white p-6 md:p-7 ${badge ? 'border-brand ring-1 ring-brand' : 'border-line'}`}
            >
              <div className="flex min-h-7 items-center justify-between gap-3">
                <h3 className="text-lg font-semibold">{name}</h3>
                {badge && (
                  <span className="rounded-md bg-brand-tint px-2.5 py-1 text-[0.8125rem] font-medium text-brand">{badge}</span>
                )}
              </div>
              <p className="mt-4 flex items-baseline gap-1">
                <span className="text-4xl font-semibold tracking-tight">{price}</span>
                <span className="text-muted">{period}</span>
              </p>
              <p className="mt-3 text-[0.9375rem] leading-relaxed text-muted lg:min-h-12">{desc}</p>
              <button
                onClick={() => onSelectPlan(name)}
                aria-label={`${cta}: ${name} plan`}
                className={`btn mt-6 w-full ${badge ? 'btn-primary' : 'btn-secondary'}`}
              >
                {cta}
              </button>
              <ul className="mt-6 space-y-3 border-t border-line pt-6">
                {features.map(feature => (
                  <li key={feature} className="flex items-start gap-2.5 text-[0.9375rem]">
                    <Check className="mt-1 h-4 w-4 shrink-0 text-brand" />
                    {feature}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <p className="mt-8 text-center text-[0.9375rem] text-muted">
          Need a custom plan for multiple academies, a club network, or global billing?{' '}
          <button onClick={() => onSelectPlan('Not sure yet')} className="font-medium text-brand underline underline-offset-2">Talk to us</button>
        </p>
      </div>
    </section>
  )
}
