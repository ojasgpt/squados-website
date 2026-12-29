import { BarChart3, Globe, Puzzle, Rocket, Settings, Shield } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'

const FEATURES: Array<{
  icon: LucideIcon
  title: string
  desc: string
}> = [
  {
    icon: Puzzle,
    title: 'Drag-and-drop module builder',
    desc: 'Pick exactly which portals each academy needs — Coach, Player, Parent, Physio, Scout. Drag them in, leave the rest out. Clean for the client, simple for you.',
  },
  {
    icon: Settings,
    title: 'Feature-level toggles',
    desc: 'Within each portal, turn individual features on or off. One academy might want the Coach portal but only ratings and tournaments — two toggles, done.',
  },
  {
    icon: Rocket,
    title: 'Launch without developers',
    desc: 'From onboarding to a branded, live portal — fast. No code, no complex setup, no waiting on IT. Any non-technical person on your team can run it.',
  },
  {
    icon: Globe,
    title: 'Custom branding per academy',
    desc: "Upload a logo, pick a colour. Every academy's portal looks like their own product — their name, their colours, their workspace. SquadOS stays in the background.",
  },
  {
    icon: BarChart3,
    title: 'Player tracking and reports',
    desc: 'Football, physical, and attendance scores tracked across every session. Coaches rate on mobile after each session. Parents get visibility into their child\'s progress.',
  },
  {
    icon: Shield,
    title: 'Academy-level data separation',
    desc: "Each academy's data is kept separate with role-based access control. Coaches see only their squads. Admins control what each portal can access.",
  },
]

export function Features() {
  return (
    <section id="features" className="section bg-surface">
      <div className="container-page">
        <div className="max-w-2xl">
          <h2 className="heading">
            Everything your team needs.
            <br />
            Nothing they don't.
          </h2>
          <p className="lede mt-5">
            SquadOS is modular by design. Every feature serves a real workflow.
            Nothing is bolted on to look impressive in a demo.
          </p>
        </div>

        <div className="mt-12 grid gap-px overflow-hidden rounded-xl border border-line bg-line md:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map(({ icon: Icon, title, desc }) => (
            <div key={title} className="bg-white p-6 md:p-7">
              <div className="icon-tile"><Icon className="h-[1.125rem] w-[1.125rem]" /></div>
              <h3 className="mb-1.5 mt-5 font-semibold">{title}</h3>
              <p className="text-[0.9375rem] leading-relaxed text-muted">{desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
