import { ArrowRight } from 'lucide-react'
import { PitchLines } from './PitchLines'

export function CtaBanner({ onGetStarted }: { onGetStarted: () => void }) {
  return (
    <section className="relative overflow-hidden bg-brand text-white">
      <PitchLines className="pointer-events-none absolute left-1/2 top-1/2 w-[70rem] max-w-none -translate-x-1/2 -translate-y-1/2 text-white/15" />
      <div className="section container-page relative flex flex-col items-center text-center">
        <h2 className="heading">Ready to launch your first academy?</h2>
        <p className="mt-5 max-w-xl text-[1.0625rem] leading-relaxed text-white/90">
          Start your 14-day free trial today — no card needed, no developers required, live in under 30 minutes.
        </p>
        <div className="mt-8 flex w-full flex-col justify-center gap-3 sm:w-auto sm:flex-row">
          <button onClick={onGetStarted} className="btn bg-white text-brand hover:bg-brand-tint focus-visible:outline-white">
            Get your academy started <ArrowRight className="h-4 w-4" />
          </button>
          <button onClick={onGetStarted} className="btn border-white/60 hover:bg-brand-dark focus-visible:outline-white">
            Book a demo
          </button>
        </div>
      </div>
    </section>
  )
}
