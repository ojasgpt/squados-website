import { BarChart3, Bell, HeartPulse, Search, TrendingUp, Users } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'

const PORTALS: Array<{
  name: string
  desc: string
  icon: LucideIcon
}> = [
  { name: 'Admin Portal',   desc: 'Academy overview, player management, report generation, coach oversight',    icon: BarChart3 },
  { name: 'Coach Portal',   desc: 'Session management, player ratings, attendance, development tracking',       icon: Users },
  { name: 'Player Portal',  desc: 'Personal progress, session history, skill scores, pathway goals',           icon: TrendingUp },
  { name: 'Parent Portal',  desc: 'Weekly reports, attendance records, payment history, direct messaging',     icon: Bell },
  { name: 'Physio Portal',  desc: 'Injury records, return-to-play protocols, fitness assessments',             icon: HeartPulse },
  { name: 'Scout Portal',   desc: 'Player discovery, shortlists, performance benchmarking across academies',   icon: Search },
]

export function Portals() {
  return (
    <section id="portals" className="section border-t border-line">
      <div className="container-page grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
        <div>
          <h2 className="heading">Every role, its own portal.</h2>
          <p className="lede mt-5">
            Mix and match portals for each client. Drag in only what they pay for.
            Every portal is production-ready from day one.
          </p>
          <p className="mt-6 text-sm font-medium">
            + Analyst, Welfare, Scout, Fitness, Facilities, Finance &amp; more — every role covered
          </p>
        </div>

        <ul className="divide-y divide-line rounded-xl border border-line">
          {PORTALS.map(({ name, desc, icon: Icon }) => (
            <li key={name} className="flex gap-4 p-4 md:px-5">
              <div className="icon-tile"><Icon className="h-[1.125rem] w-[1.125rem]" /></div>
              <div>
                <h3 className="text-[0.9375rem] font-semibold">{name}</h3>
                <p className="mt-0.5 text-sm leading-relaxed text-muted">{desc}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
