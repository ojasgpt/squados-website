const STEPS: Array<{
  number: string
  title: string
  desc: string
  detail: string
}> = [
  {
    number: '1',
    title: 'Tell us about your academy',
    desc: 'Send us your academy name, contact details and number of players. We reply within 24 hours.',
    detail: 'Name · Contact · Players',
  },
  {
    number: '2',
    title: 'We set up your workspace',
    desc: 'We create your academy in SquadOS and send you your admin login.',
    detail: 'Workspace · Admin login',
  },
  {
    number: '3',
    title: 'Add your people',
    desc: 'Import your players, create squads, and add your head coach and coaches.',
    detail: 'Players · Squads · Coaches',
  },
  {
    number: '4',
    title: 'Start training',
    desc: 'Coaches log their first sessions and you follow the academy from your dashboard.',
    detail: 'Sessions · Ratings · Reports',
  },
]

export function HowItWorks() {
  return (
    <section id="how-it-works" className="section">
      <div className="container-page">
        <div className="max-w-2xl">
          <h2 className="heading">
            Get your academy running.
            <br />
            No technical skills needed.
          </h2>
          <p className="lede mt-5">
            Four steps from first message to first logged session.
          </p>
        </div>

        {/* The line runs from step to step and ends at a filled marker, like the pass in the logo. */}
        <ol className="mt-14 grid lg:grid-cols-4">
          {STEPS.map(({ number, title, desc, detail }, index) => {
            const last = index === STEPS.length - 1
            return (
              <li key={number} className="relative flex gap-5 pb-10 last:pb-0 lg:block lg:pb-0 lg:pr-8">
                {!last && (
                  <span
                    aria-hidden="true"
                    className="absolute bottom-0 left-[1.1875rem] top-0 w-0.5 bg-brand lg:bottom-auto lg:left-0 lg:right-0 lg:top-[1.1875rem] lg:h-0.5 lg:w-auto"
                  />
                )}
                <span
                  className={`relative flex h-10 w-10 shrink-0 items-center justify-center rounded-full border-2 border-brand text-[0.9375rem] font-semibold ${last ? 'bg-brand text-white' : 'bg-white text-brand'}`}
                >
                  {number}
                </span>
                <div className="lg:mt-6">
                  <h3 className="mb-1.5 mt-1.5 font-semibold lg:mt-0">{title}</h3>
                  <p className="text-[0.9375rem] leading-relaxed text-muted">{desc}</p>
                  <p className="mt-3 text-sm font-medium">{detail}</p>
                </div>
              </li>
            )
          })}
        </ol>
      </div>
    </section>
  )
}
