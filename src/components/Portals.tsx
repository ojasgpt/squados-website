import { BarChart3, Bell, ClipboardList, HeartPulse, TrendingUp, Users } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'

const PORTALS: Array<{
  name: string
  desc: string
  icon: LucideIcon
  comingSoon?: boolean
}> = [
  { name: 'Admin', desc: 'Academy overview, players, squads, staff, fees and reports', icon: BarChart3 },
  { name: 'Head Coach', desc: 'Coaches, schedule, curriculum, development stages and evaluations', icon: ClipboardList },
  { name: 'Coach', desc: 'Session logging, player ratings, evaluations and squad reports', icon: Users },
  { name: 'Player', desc: 'Personal progress, session history and pathway goals', icon: TrendingUp, comingSoon: true },
  { name: 'Parent', desc: "Their child's reports and payment history", icon: Bell, comingSoon: true },
  { name: 'Physio, Scout and Analyst', desc: 'Injury records, player discovery and performance analysis', icon: HeartPulse, comingSoon: true },
]

export function Portals() {
  return (
    <section id="portals" className="section border-t border-line">
      <div className="container-page grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
        <div>
          <h2 className="heading">Every role, its own portal.</h2>
          <p className="lede mt-5">
            Each person signs in to the screens their job needs. Admin, Head Coach and Coach
            are available now. The others are on the way.
          </p>
        </div>

        <ul className="divide-y divide-line rounded-xl border border-line">
          {PORTALS.map(({ name, desc, icon: Icon, comingSoon }) => (
            <li key={name} className="flex gap-4 p-4 md:px-5">
              <div className="icon-tile"><Icon className="h-[1.125rem] w-[1.125rem]" /></div>
              <div>
                <h3 className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[0.9375rem] font-semibold">
                  {name}
                  {comingSoon && (
                    <span className="rounded-md bg-surface px-2 py-0.5 text-[0.8125rem] font-medium text-muted">Coming soon</span>
                  )}
                </h3>
                <p className="mt-0.5 text-sm leading-relaxed text-muted">{desc}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
