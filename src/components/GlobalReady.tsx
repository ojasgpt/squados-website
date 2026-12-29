import { Calendar, IndianRupee, TrendingUp, Users } from 'lucide-react'

const GLOBAL_POINTS = [
  {
    icon: Users,
    title: 'Squads and players',
    desc: 'Every player, squad and coach in one list, with the right coach assigned to each batch.',
  },
  {
    icon: Calendar,
    title: 'Sessions',
    desc: 'Schedule training, let coaches log it, and see which sessions are still waiting to be logged.',
  },
  {
    icon: TrendingUp,
    title: 'Player development',
    desc: 'Session ratings and evaluations build up into a record of how each player is progressing.',
  },
  {
    icon: IndianRupee,
    title: 'Fees',
    desc: 'See what has been collected, what is pending and which payments are overdue.',
  },
]

export function GlobalReady() {
  return (
    <section className="section">
      <div className="container-page grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
        <div>
          <h2 className="heading">One system for your whole academy.</h2>
          <p className="lede mt-5">
            Squad lists, session notes, player ratings and fee records usually sit in different
            sheets and chats. SquadOS keeps them together, so you and your coaches work from the same facts.
          </p>
        </div>

        <div className="grid gap-x-10 gap-y-9 sm:grid-cols-2">
          {GLOBAL_POINTS.map(({ icon: Icon, title, desc }) => (
            <div key={title}>
              <Icon className="h-5 w-5 text-brand" />
              <h3 className="mb-1.5 mt-3 font-semibold">{title}</h3>
              <p className="text-[0.9375rem] leading-relaxed text-muted">{desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
