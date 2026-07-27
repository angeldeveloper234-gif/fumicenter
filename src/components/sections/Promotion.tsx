import { Check, MessageCircle, Tag } from 'lucide-react'
import { FUMICENTER_HOME } from '@/lib/translations'
import { whatsappUrl } from '@/lib/site'

const copy = FUMICENTER_HOME.es.promotion

export function Promotion() {
  return (
    <section className="bg-white py-20 md:py-28">
      <div className="container">
        <div className="relative overflow-hidden rounded-[2rem] bg-[var(--fc-navy-deep)] px-6 py-10 text-white shadow-[0_24px_70px_rgba(6,18,64,0.18)] sm:px-10 md:rounded-[2.75rem] lg:px-14 lg:py-14">
          <div
            aria-hidden="true"
            className="absolute -right-24 -top-32 size-[28rem] rounded-full border-[4.5rem] border-white/[0.045]"
          />
          <div
            aria-hidden="true"
            className="absolute -bottom-24 left-1/4 size-72 rounded-full bg-[var(--fc-lime)]/12 blur-3xl"
          />

          <div className="relative grid gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:items-center">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full bg-[var(--fc-lime)] px-4 py-2 text-xs font-black uppercase tracking-[0.13em] text-[var(--fc-navy-deep)]">
                <Tag className="size-4" />
                {copy.badge}
              </div>
              <h2 className="mt-6 max-w-2xl text-[clamp(1.75rem,3.5vw,2.75rem)] font-black leading-[1.02] tracking-[-0.035em]">
                {copy.title}
              </h2>
              <p className="mt-5 max-w-xl text-base leading-7 text-white/70">
                {copy.description}
              </p>
              <ul className="mt-7 grid gap-3 sm:grid-cols-3">
                {copy.benefits.map((benefit) => (
                  <li
                    key={benefit}
                    className="flex items-start gap-2 text-sm font-semibold text-white/85"
                  >
                    <span className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-[var(--fc-lime)] text-[var(--fc-navy-deep)]">
                      <Check className="size-3" />
                    </span>
                    {benefit}
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-[1.75rem] border border-white/12 bg-white/[0.06] p-6 text-center sm:p-8">
              <p className="text-xs font-black uppercase tracking-[0.15em] text-[var(--fc-lime-soft)]">
                {copy.priceLabel}
              </p>
              <div className="mt-3 flex items-baseline justify-center gap-2">
                <span className="text-5xl font-black tracking-[-0.05em] text-white sm:text-6xl">
                  {copy.price}
                </span>
                <span className="text-sm font-bold text-white/60">
                  {copy.currency}
                </span>
              </div>
              <div className="mx-auto my-6 h-px max-w-64 bg-white/12" />
              <a
                href={whatsappUrl(
                  'Hola, quiero mi presupuesto sin costo para control de plagas.',
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-13 w-full items-center justify-center gap-2 rounded-full bg-[var(--fc-lime)] px-5 text-sm font-black text-[var(--fc-navy-deep)] transition hover:-translate-y-0.5 hover:bg-[var(--fc-lime-bright)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
              >
                <MessageCircle className="size-5" />
                {copy.cta}
              </a>
              <p className="mt-4 text-[0.7rem] leading-5 text-white/50">
                Aplican condiciones según inspección y tipo de plaga.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
