import { BarChart3, Calendar, LayoutGrid, Search, Shield, Trophy, User, Users } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import { Logo } from './Logo'

const NAV: Array<{ icon: LucideIcon; label: string }> = [
  { icon: LayoutGrid, label: 'Dashboard' },
  { icon: Users,      label: 'Staff'     },
  { icon: Shield,     label: 'Squads'    },
  { icon: User,       label: 'Players'   },
  { icon: Calendar,   label: 'Sessions'  },
  { icon: Trophy,     label: 'Matches'   },
  { icon: BarChart3,  label: 'Reports'   },
]

const STATS = [
  { label: 'Players',  value: '47'  },
  { label: 'Sessions', value: '18'  },
  { label: 'Coaches',  value: '6'   },
  { label: 'Reports',  value: '142' },
]

const DEVELOPMENT = [
  { label: 'U8-U10',  score: 6.8 },
  { label: 'U10-U12', score: 7.4 },
  { label: 'U12-U14', score: 8.1 },
  { label: 'U14-U16', score: 8.5 },
]

/** Illustration of the admin dashboard, in the app's own layout and colours. */
export function ProductPreview() {
  return (
    <div
      role="img"
      aria-label="Example SquadOS dashboard showing player, session, coach and report counts, and player development by age group"
      className="overflow-hidden rounded-xl border border-line bg-surface shadow-[0_24px_60px_-24px_rgba(31,31,29,0.28)]"
    >
      <div aria-hidden="true" className="flex">
        <div className="hidden w-52 shrink-0 p-3 md:block">
          <div className="px-2 pb-5 pt-1.5"><Logo size={24} /></div>
          {NAV.map(({ icon: Icon, label }, index) => (
            <div
              key={label}
              className={`flex items-center gap-2.5 rounded-md px-2.5 py-2 text-sm ${index === 0 ? 'bg-brand-tint font-medium text-brand' : 'text-muted'}`}
            >
              <Icon className="h-4 w-4" /> {label}
            </div>
          ))}
        </div>

        <div className="min-w-0 flex-1">
          <div className="flex h-14 items-center justify-between gap-4 px-4 md:pl-0 md:pr-5">
            <div className="flex h-9 w-full min-w-0 max-w-sm items-center gap-2.5 rounded-md border border-line bg-white px-3 text-sm text-muted">
              <Search className="h-4 w-4 shrink-0" /> <span className="truncate">Search players, squads, sessions…</span>
            </div>
            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-brand text-xs font-semibold text-white">CS</div>
          </div>

          <div className="border-t border-line bg-white p-4 md:rounded-tl-xl md:border-l md:p-7">
            <p className="mb-5 text-xl font-semibold tracking-tight">City Stars FC</p>
            <div className="mb-4 grid grid-cols-2 gap-3 lg:grid-cols-4">
              {STATS.map(({ label, value }) => (
                <div key={label} className="rounded-lg border border-line px-4 py-3">
                  <p className="text-xl font-semibold tabular-nums">{value}</p>
                  <p className="text-[0.8125rem] text-muted">{label}</p>
                </div>
              ))}
            </div>
            <div className="rounded-lg border border-line p-4 md:p-5">
              <p className="mb-4 text-sm font-semibold">Player Development by Age Group</p>
              <div className="space-y-3.5">
                {DEVELOPMENT.map(({ label, score }) => (
                  <div key={label} className="flex items-center gap-3 text-[0.8125rem]">
                    <span className="w-16 shrink-0 text-muted">{label}</span>
                    <div className="h-2 flex-1 rounded-full bg-brand-tint">
                      <div className="h-2 rounded-full bg-brand" style={{ width: `${score * 10}%` }} />
                    </div>
                    <span className="w-7 text-right font-medium tabular-nums">{score.toFixed(1)}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
