import { Menu, X } from 'lucide-react'
import { useState } from 'react'
import { LOGIN_URL } from '../links'
import { Logo } from './Logo'

const LINKS = [
  { label: 'Features',     href: '#features'     },
  { label: 'How it works', href: '#how-it-works' },
  { label: 'Portals',      href: '#portals'      },
  { label: 'Pricing',      href: '#pricing'      },
]

export function Navbar({ onGetStarted }: { onGetStarted: () => void }) {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-white">
      <nav aria-label="Main" className="container-page flex h-16 items-center justify-between gap-4">
        <div className="flex items-center gap-10">
          <a href="/" aria-label="SquadOS home" className="flex"><Logo /></a>
          <div className="hidden items-center gap-7 text-[0.9375rem] text-muted md:flex">
            {LINKS.map(({ label, href }) => (
              <a key={label} href={href} className="transition-colors hover:text-ink">{label}</a>
            ))}
          </div>
        </div>

        <div className="flex items-center gap-2">
          <a href={LOGIN_URL} className="hidden px-3 py-2 text-[0.9375rem] font-medium text-muted transition-colors hover:text-ink md:block">
            Log in
          </a>
          <button onClick={onGetStarted} className="btn btn-primary max-sm:px-3.5">Get Started</button>
          <button
            onClick={() => setMenuOpen(open => !open)}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            className="-mr-2.5 flex h-11 w-11 items-center justify-center rounded-lg text-muted md:hidden"
          >
            {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </nav>

      {menuOpen && (
        <div id="mobile-menu" className="absolute inset-x-0 top-full border-b border-line bg-white md:hidden">
          <div className="container-page flex flex-col py-2">
            {[...LINKS, { label: 'Log in', href: LOGIN_URL }].map(({ label, href }) => (
              <a key={label} href={href} onClick={() => setMenuOpen(false)} className="py-3 text-base">{label}</a>
            ))}
          </div>
        </div>
      )}
    </header>
  )
}
