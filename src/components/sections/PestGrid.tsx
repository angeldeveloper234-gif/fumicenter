import Image from 'next/image'
import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import { FadeUp } from '@/components/animations/FadeUp'
import { FUMICENTER_HOME } from '@/lib/translations'
import { PEST_SERVICES } from '@/lib/services'

const copy = FUMICENTER_HOME.es.pests

export function PestGrid() {
  return (
    <section id="servicios" className="bg-white py-20 md:py-28">
      <div className="container">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-xs font-black uppercase tracking-[0.18em] text-[var(--fc-lime-ink)]">
            {copy.eyebrow}
          </p>
          <h2 className="mt-4 text-[clamp(1.75rem,3.5vw,2.75rem)] font-black leading-[1.05] tracking-[-0.035em] text-[var(--fc-ink)]">
            {copy.title}
          </h2>
          <p className="mx-auto mt-5 text-base leading-7 text-[var(--fc-text-soft)]">
            {copy.description}
          </p>
        </div>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {PEST_SERVICES.map((pest, index) => (
            <FadeUp key={pest.slug} delay={Math.min(index * 0.04, 0.2)}>
              <Link
                href={`/servicios/${pest.slug}`}
                className="group block h-full overflow-hidden rounded-[1.5rem] border border-black/8 bg-[var(--fc-surface)] shadow-[0_12px_32px_rgba(6,18,64,0.06)] transition hover:-translate-y-1 hover:border-[var(--fc-lime)]/60 hover:shadow-[0_18px_42px_rgba(6,18,64,0.12)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--fc-lime)]"
              >
                <div className="relative aspect-[4/3] overflow-hidden bg-[var(--fc-lime-tint)]">
                  <Image
                    src={pest.image}
                    alt={`${pest.name}: servicio profesional de control de plagas en Morelos`}
                    fill
                    sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 25vw"
                    className="object-cover transition duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/42 via-transparent to-transparent" />
                  <span className="absolute left-4 top-4 rounded-full bg-[var(--fc-lime)] px-3 py-1 text-[0.65rem] font-black uppercase tracking-[0.12em] text-[var(--fc-navy-deep)]">
                    Inspección previa
                  </span>
                </div>
                <div className="flex min-h-36 flex-col p-5">
                  <div className="flex items-start justify-between gap-3">
                    <h3 className="text-xl font-black tracking-[-0.02em] text-[var(--fc-ink)]">
                      {pest.name}
                    </h3>
                    <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-[var(--fc-lime-tint)] text-[var(--fc-lime-ink)] transition group-hover:bg-[var(--fc-lime)] group-hover:text-[var(--fc-navy-deep)]">
                      <ArrowUpRight className="size-4" />
                    </span>
                  </div>
                  <p className="mt-3 text-sm leading-6 text-[var(--fc-text-soft)]">
                    {pest.cardDescription}
                  </p>
                  <span className="mt-auto pt-4 text-xs font-black uppercase tracking-[0.12em] text-[var(--fc-lime-ink)]">
                    {copy.cta}
                  </span>
                </div>
              </Link>
            </FadeUp>
          ))}
        </div>
      </div>
    </section>
  )
}
