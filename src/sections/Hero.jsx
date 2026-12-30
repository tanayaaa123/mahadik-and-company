import Eyebrow from '../components/ui/Eyebrow'
import Words from '../components/ui/Words'
import Fade from '../components/ui/Fade'
import Btn from '../components/ui/Btn'
import useJourney from '../hooks/useJourney'
import { STAGES } from '../data/content'

export default function Hero() {
  const { act, pick, release } = useJourney()
  return (
    <section id="top" className="bg-paper pt-28 text-ink sm:pt-36">
      <div className="mx-auto max-w-6xl px-5 sm:px-6">
        <Eyebrow>Strategy & Management Consulting</Eyebrow>
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <Words as="h1" load d={0.1} text="Make the right call at every stage of your business."
            className="font-serif text-[clamp(2.7rem,6vw,5.2rem)] leading-[1.02] tracking-[-.025em] lg:col-span-8" />
          <Fade d={0.5} className="lg:col-span-4 lg:pb-2">
            <p className="max-w-md text-[17px] leading-relaxed text-ink/75">Strategy and operational support for founders and business owners, from first idea to established company.</p>
            <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3">
              <Btn href="#/contact" className="!px-6">Talk through your situation</Btn>
              <a href="#situation" className="py-2 text-[15px] underline underline-offset-4 hover:text-accent">Find your situation</a>
            </div>
          </Fade>
        </div>
      </div>

      {/* the journey as a rising staircase */}
      <div data-th="dark" className="mt-14 bg-paper text-ink md:mt-20" onMouseLeave={release}>
        <div className="mx-auto flex max-w-6xl items-end gap-px px-3 pt-10 sm:px-6" role="group" aria-label="Business journey stages">
          {STAGES.map((s, i) => (
            <button key={s.name} type="button" aria-pressed={i === act} onClick={() => pick(i)} onMouseEnter={() => pick(i)} onFocus={() => pick(i)} onBlur={release}
              style={{ height: 76 + i * 34 }}
              className={'flex min-w-0 flex-1 flex-col justify-start border-t-2 px-1 pt-3 text-left transition-colors duration-500 sm:px-4 ' + (i === act ? 'border-accent bg-soft' : 'border-line/25 text-ink/65')}>
              <span className="text-[12px] text-accent">{i + 1}</span>
              <span className="font-serif text-[clamp(.8rem,2.2vw,1.6rem)]">{s.name}</span>
            </button>
          ))}
        </div>
      </div>
    </section>
  )
}
