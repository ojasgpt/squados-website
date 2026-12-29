import { BarChart3, BookOpen, ClipboardCheck, IndianRupee, Shield, Upload } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'

const FEATURES: Array<{
  icon: LucideIcon
  title: string
  desc: string
}> = [
  {
    icon: ClipboardCheck,
    title: 'Session logging',
    desc: 'Coaches log each session and rate the players who trained. Unlogged sessions and pending ratings show on their dashboard.',
  },
  {
    icon: BarChart3,
    title: 'Evaluations and reports',
    desc: 'Coaches evaluate players as the season goes on. Reports show progress for a player, a squad or the academy.',
  },
  {
    icon: BookOpen,
    title: 'Curriculum and stages',
    desc: 'Your head coach sets the curriculum and development stages, so every squad works to the same plan.',
  },
  {
    icon: IndianRupee,
    title: 'Fee management',
    desc: 'Record payments and follow up on pending and overdue fees without a separate spreadsheet.',
  },
  {
    icon: Upload,
    title: 'Import from a spreadsheet',
    desc: 'Bring in your existing player list from CSV or Excel instead of typing it out again.',
  },
  {
    icon: Shield,
    title: 'Access by role',
    desc: "Admins, head coaches and coaches each get their own login and menu. Your academy's data is kept separate from every other academy's.",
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
            Each feature is here because running an academy needs it, from the training pitch to the fee register.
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
