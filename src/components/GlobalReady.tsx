import { Globe2, Languages, Network, ShieldCheck } from 'lucide-react'

const GLOBAL_POINTS = [
  {
    icon: Globe2,
    title: 'Built for any market',
    desc: 'Run academies, branches, and club programmes across countries without changing the product.',
  },
  {
    icon: Network,
    title: 'Multi-academy structure',
    desc: 'Support a single academy today and a city, franchise, or club network tomorrow.',
  },
  {
    icon: Languages,
    title: 'Local workflows',
    desc: 'Custom stages, curriculums, portals, and reports adapt to how each academy actually works.',
  },
  {
    icon: ShieldCheck,
    title: 'Client-ready control',
    desc: 'Give each academy its own brand, users, access levels, and operating rhythm.',
  },
]

const REGIONS = ['India', 'UK', 'Middle East', 'Africa', 'Europe', 'Asia-Pacific']

export function GlobalReady() {
  return (
    <section className="section">
      <div className="container-page grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
        <div>
          <h2 className="heading">One system for academies everywhere.</h2>
          <p className="lede mt-5">
            SquadOS is designed for football academies that want a professional operating layer,
            whether they train 40 players locally or manage multiple branches across regions.
          </p>
          <p className="mt-6 text-sm font-medium">{REGIONS.join(' · ')}</p>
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
