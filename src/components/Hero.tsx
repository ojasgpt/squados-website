import { ArrowRight, Check } from 'lucide-react'
import { PitchLines } from './PitchLines'
import { ProductPreview } from './ProductPreview'

export function Hero({ onStartTrial }: { onStartTrial: () => void }) {
  return (
    <section className="relative overflow-hidden">
      <PitchLines className="pointer-events-none absolute left-1/2 top-10 w-[76rem] max-w-none -translate-x-1/2 text-line" />
      <div className="container-page relative pb-16 pt-14 md:pb-24 md:pt-24">
        <div className="mx-auto flex max-w-3xl flex-col items-center text-center">
          <h1 className="text-[2.25rem] font-semibold leading-[1.06] tracking-[-0.035em] text-balance sm:text-6xl md:text-[4.25rem]">
            The operating system for football academies.
          </h1>
          <p className="lede mt-6 max-w-xl text-balance">
            Launch your academy's full digital portal — player tracking, coach dashboards,
            parent reports — in under 30 minutes. No developers. No delays.
          </p>
          <div className="mt-8 flex w-full flex-col justify-center gap-3 sm:w-auto sm:flex-row">
            <button onClick={onStartTrial} className="btn btn-primary">
              Get your academy started <ArrowRight className="h-4 w-4" />
            </button>
            <a href="#how-it-works" className="btn btn-secondary">See how it works</a>
          </div>
          <ul className="mt-6 flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm text-muted">
            {['No credit card required', 'Setup in 30 minutes', 'Cancel anytime'].map(text => (
              <li key={text} className="flex items-center gap-1.5">
                <Check className="h-4 w-4 text-brand" /> {text}
              </li>
            ))}
          </ul>
        </div>
        <div className="mx-auto mt-14 max-w-5xl md:mt-16">
          <ProductPreview />
        </div>
      </div>
    </section>
  )
}
