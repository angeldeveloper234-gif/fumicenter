import { BadgeDollarSign, Clock, FileCheck2, RefreshCw } from 'lucide-react'
import { FadeUp } from '@/components/animations/FadeUp'
import { FUMICENTER_HOME } from '@/lib/translations'

const copy = FUMICENTER_HOME.es.testimonials

/**
 * Sección de garantías. Fumicenter no cuenta con reseñas verificables
 * publicadas, así que la prueba social se sostiene en los compromisos
 * por escrito que la empresa ya ofrecía en su sitio original.
 */
const ICONS = [Clock, RefreshCw, BadgeDollarSign] as const

export function Testimonials() {
  return (
    <section className="bg-[var(--fc-surface)] py-20 md:py-28">
      <div className="container">
        <div className="flex flex-col gap-7 md:flex-row md:items-end md:justify-between">
          <div className="max-w-3xl">
            <p className="text-xs font-black uppercase tracking-[0.18em] text-[var(--fc-lime-ink)]">
              {copy.eyebrow}
            </p>
            <h2 className="mt-4 text-[clamp(1.75rem,3.5vw,2.75rem)] font-black leading-[1.05] tracking-[-0.035em] text-[var(--fc-ink)]">
              {copy.title}
            </h2>
          </div>
          <div className="inline-flex w-fit items-center gap-3 rounded-full bg-white px-4 py-2.5 shadow-sm">
            <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-[var(--fc-navy)] text-white">
              <FileCheck2 className="size-4.5" />
            </span>
            <p className="max-w-52 text-xs font-extrabold leading-4 text-[var(--fc-text-soft)]">
              {copy.badge}
            </p>
          </div>
        </div>

        <div className="mt-12 grid gap-5 lg:grid-cols-3">
          {copy.items.map((item, index) => {
            const Icon = ICONS[index] ?? Clock

            return (
              <FadeUp key={item.name} delay={index * 0.08}>
                <article className="relative flex h-full flex-col rounded-[1.5rem] border border-black/7 bg-white p-6 shadow-[0_14px_40px_rgba(6,18,64,0.06)] sm:p-7">
                  <span className="flex size-12 items-center justify-center rounded-2xl bg-[var(--fc-navy)] text-[var(--fc-lime-soft)]">
                    <Icon className="size-6" />
                  </span>
                  <p className="mt-5 text-lg font-black leading-tight text-[var(--fc-ink)]">
                    {item.name}
                  </p>
                  <p className="mt-1 text-xs font-extrabold uppercase tracking-[0.12em] text-[var(--fc-lime-ink)]">
                    {item.role}
                  </p>
                  <p className="mt-5 flex-1 text-[0.95rem] leading-7 text-[var(--fc-text)]">
                    {item.text}
                  </p>
                </article>
              </FadeUp>
            )
          })}
        </div>

        <p className="mx-auto mt-8 max-w-4xl text-center text-xs leading-5 text-[var(--fc-text-soft)]">
          {copy.disclaimer}
        </p>
      </div>
    </section>
  )
}
