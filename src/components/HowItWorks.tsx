const STEPS: Array<{
  number: string
  title: string
  desc: string
  detail: string
}> = [
  {
    number: '1',
    title: 'Create the client',
    desc: 'Enter academy name, primary contact, sport type, and confirm payment plan. Takes 90 seconds. Their workspace is created instantly.',
    detail: 'Name · Contact · Sport · Plan',
  },
  {
    number: '2',
    title: 'Select modules & features',
    desc: 'Drag portals into the active zone. Expand each one to toggle individual features on or off. Apply a plan template for common configurations.',
    detail: 'Drag · Drop · Toggle',
  },
  {
    number: '3',
    title: 'Set branding',
    desc: "Upload the academy's logo, pick their colours. The portal instantly reflects their identity — their name, their look, on squados.app.",
    detail: 'Logo · Colour · Subdomain',
  },
  {
    number: '4',
    title: 'Publish & invite',
    desc: 'Hit Publish. The academy admin receives login credentials and a getting-started guide automatically. Your work is done.',
    detail: 'Live in minutes',
  },
]

export function HowItWorks() {
  return (
    <section id="how-it-works" className="section">
      <div className="container-page">
        <div className="max-w-2xl">
          <h2 className="heading">
            Onboard any client.
            <br />
            No technical skills required.
          </h2>
          <p className="lede mt-5">
            Four steps. Under 30 minutes. Any person on your sales team can do it.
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
