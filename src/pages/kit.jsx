import Words from '../components/ui/Words'
import Fade from '../components/ui/Fade'
import Eyebrow from '../components/ui/Eyebrow'
import Btn from '../components/ui/Btn'

export const Wrap = ({ children, className = '' }) => <div className={'mx-auto max-w-6xl px-5 sm:px-6 ' + className}>{children}</div>

export function Top({ eyebrow, title, lead, children, long }) {
  return (
    <section data-th="dark" className="bg-paper pb-14 pt-32 text-ink md:pb-24 md:pt-44">
      <Wrap>
        <Eyebrow>{eyebrow}</Eyebrow>
        <Words as="h1" load text={title} className={'max-w-4xl font-serif leading-[1.08] tracking-[-.02em] ' + (long ? 'text-[clamp(2.2rem,4.6vw,4rem)]' : 'text-[clamp(2.5rem,5.5vw,4.8rem)]')} />
        {lead && <Fade d={0.2} className="mt-10 border-t border-line/20 pt-6 md:grid md:grid-cols-12"><p className="text-[18px] leading-relaxed text-ink/75 md:col-span-7 md:col-start-6">{lead}</p></Fade>}
        {children}
      </Wrap>
    </section>
  )
}

export function Cta({ title, text, label, href }) {
  return (
    <section data-th="dark" className="bg-paper py-20 text-ink sm:py-28 md:py-40">
      <Wrap className="grid gap-8 md:grid-cols-12 md:items-end">
        <div className="md:col-span-8">
          <Fade><h2 className="font-serif text-[clamp(2rem,3.6vw,3.2rem)] leading-[1.05]">{title}</h2></Fade>
          {text && <p className="mt-4 max-w-xl text-[17px] text-ink/70">{text}</p>}
        </div>
        <div className="md:col-span-4 md:text-right"><Btn href={href}>{label}</Btn></div>
      </Wrap>
    </section>
  )
}

/** Three-up list of principles: heading + sentence. */
export function Trio({ title, items }) {
  return (
    <section data-th="gray" className="bg-paper py-20 text-ink md:py-32">
      <Wrap>
        <div className="grid gap-10 lg:grid-cols-12">
          <h2 className="font-serif text-[clamp(1.8rem,3vw,2.6rem)] leading-tight lg:col-span-4">{title}</h2>
          <div className="lg:col-span-8">
            {items.map(([h, p]) => <div key={h} className="grid gap-2 border-t border-line/20 py-7 sm:grid-cols-2 sm:gap-8"><h3 className="font-serif text-2xl">{h}</h3><p className="text-[16px] leading-relaxed text-ink/70">{p}</p></div>)}
          </div>
        </div>
      </Wrap>
    </section>
  )
}

export const Tick = ({ on, onChange, children, className = '' }) => (
  <label className={'flex cursor-pointer items-start gap-4 border-t border-line/15 py-5 transition-colors hover:bg-soft ' + className}>
    <input type="checkbox" checked={!!on} onChange={onChange} className="mt-1.5 size-5 shrink-0 accent-accent" />
    <span className={on ? 'text-ink/55' : ''}>{children}</span>
  </label>
)
