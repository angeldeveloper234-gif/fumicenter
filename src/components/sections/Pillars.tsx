import { Compass, Eye, Gem, Target } from 'lucide-react'
import { FadeUp } from '@/components/animations/FadeUp'
import { FUMICENTER_HOME } from '@/lib/translations'

const copy = FUMICENTER_HOME.es.about
const documentation = FUMICENTER_HOME.es.documentation

const PILLAR_ICONS = [Target, Eye, Gem, Compass] as const

/**
 * Misión, visión, valores y filosofía tal como los declaraba la empresa en su
 * sitio original, más los documentos que entrega en cada servicio.
 */
export function Pillars() {
  return (
    <section className="bg-white py-20 md:py-28">
      <div className="container">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {copy.pillars.map((pillar, index) => {
            const Icon = PILLAR_ICONS[index] ?? Target

            return (
              <FadeUp key={pillar.title} delay={index * 0.07}>
                <article className="flex h-full flex-col rounded-[1.5rem] border border-black/7 bg-[var(--fc-surface)] p-6">
                  <span className="flex size-12 items-center justify-center rounded-2xl bg-[var(--fc-navy)] text-white">
                    <Icon className="size-6" />
                  </span>
                  <h3 className="mt-5 text-lg font-black uppercase tracking-tight text-[var(--fc-navy)]">
                    {pillar.title}
                  </h3>
                  <p className="mt-3 text-sm leading-6 text-[var(--fc-text)]">
                    {pillar.text}
                  </p>
                </article>
              </FadeUp>
            )
          })}
        </div>

        <div className="mt-16 rounded-[1.75rem] border border-black/7 bg-[var(--fc-navy-deep)] p-7 text-white sm:p-10">
          <p className="text-xs font-black uppercase tracking-[0.18em] text-[var(--fc-lime-soft)]">
            {documentation.eyebrow}
          </p>
          <h2 className="mt-4 max-w-3xl text-[clamp(1.6rem,3vw,2.35rem)] font-black leading-[1.08] tracking-[-0.03em]">
            {documentation.title}
          </h2>
          <p className="mt-5 max-w-3xl text-base leading-7 text-white/65">
            {documentation.description}
          </p>

          <ol className="mt-9 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {documentation.items.map((item, index) => (
              <li
                key={item.title}
                className="rounded-2xl border border-white/12 bg-white/[0.055] p-5"
              >
                <span className="text-xs font-black text-[var(--fc-lime-soft)]">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <p className="mt-2 text-sm font-black">{item.title}</p>
                <p className="mt-2 text-xs leading-5 text-white/62">
                  {item.text}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}
