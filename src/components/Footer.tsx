import { LOGIN_URL } from '../links'
import { Logo } from './Logo'

// A link without an address opens the enquiry form.
const LINKS: Record<string, { label: string; href?: string }[]> = {
  Product: [
    { label: 'Features',    href: '#features'    },
    { label: 'Portals',     href: '#portals'     },
    { label: 'Pricing',     href: '#pricing'     },
    { label: 'How it works',href: '#how-it-works'},
  ],
  Company: [
    { label: 'Contact' },
    { label: 'StepUp Academy', href: 'https://stepupacademy.in'   },
  ],
  Support: [
    { label: 'Get started',  href: '#pricing'                     },
    { label: 'Book a demo' },
    { label: 'Log in',       href: LOGIN_URL },
  ],
}

const LINK_CLASS = 'inline-block py-1.5 text-sm text-muted transition-colors hover:text-ink'

export function Footer({ onContact }: { onContact: () => void }) {
  return (
    <footer className="container-page pb-10 pt-16">
      <div className="grid grid-cols-2 gap-10 lg:grid-cols-5">
        <div className="col-span-2">
          <Logo />
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-muted">
            The operating system for football academies. Squads, sessions, player development and fees in one place.
          </p>
        </div>

        {Object.entries(LINKS).map(([group, items]) => (
          <div key={group}>
            <p className="mb-3 text-sm font-semibold">{group}</p>
            <ul>
              {items.map(({ label, href }) => (
                <li key={label}>
                  {href
                    ? <a href={href} className={LINK_CLASS}>{label}</a>
                    : <button onClick={onContact} className={LINK_CLASS}>{label}</button>}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="mt-12 flex flex-col justify-between gap-2 border-t border-line pt-6 text-sm text-muted sm:flex-row">
        <p>© 2026 SquadOS. All rights reserved.</p>
        <p>
          Built for{' '}
          <a href="https://stepupacademy.in" className="text-brand hover:underline">StepUp Academy</a>
        </p>
      </div>
    </footer>
  )
}
