import Image from 'next/image'
import Link from 'next/link'
import {
  ArrowRight,
  BadgeCheck,
  CheckCircle2,
  Clock,
  MessageCircle,
  ShieldCheck,
} from 'lucide-react'
import { FUMICENTER_HOME } from '@/lib/translations'
import { PEST_SERVICES } from '@/lib/services'
import { SITE, whatsappUrl } from '@/lib/site'

const copy = FUMICENTER_HOME.es
const heroImages = [
  PEST_SERVICES[4],
  PEST_SERVICES[0],
  PEST_SERVICES[3],
] as const

export function Hero() {
  return (
    <section className="relative isolate overflow-hidden bg-[var(--fc-navy-deep)] text-white">
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 opacity-35 [background-image:radial-gradient(circle_at_18%_12%,rgba(131,189,27,0.3),transparent_28%),radial-gradient(circle_at_85%_82%,rgba(131,189,27,0.2),transparent_25%)]"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 opacity-[0.08] [background-image:linear-gradient(rgba(255,255,255,0.45)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.45)_1px,transparent_1px)] [background-size:42px_42px]"
      />

      <div className="container grid min-h-[43rem] items-center gap-12 py-16 lg:grid-cols-[minmax(0,1.08fr)_minmax(25rem,0.92fr)] lg:gap-16 lg:py-20">
        <div className="relative z-10 max-w-3xl">
          <div className="inline-flex items-center gap-2 rounded-full border border-[var(--fc-lime)]/40 bg-[var(--fc-lime)]/12 px-4 py-2 text-xs font-extrabold uppercase tracking-[0.13em] text-[var(--fc-lime-soft)]">
            <span className="size-2 rounded-full bg-[var(--fc-lime)] shadow-[0_0_0_5px_rgba(131,189,27,0.12)]" />
            {copy.hero.eyebrow}
          </div>

          <h1 className="mt-7 max-w-4xl text-[clamp(2.25rem,4.6vw,3.75rem)] font-black leading-[0.98] tracking-[-0.045em] text-white [hyphens:auto] [overflow-wrap:break-word]">
            {copy.hero.title}{' '}
            <span className="text-[var(--fc-lime-soft)]">
              {copy.hero.highlight}
            </span>
          </h1>

          <p className="mt-7 max-w-2xl border-l-2 border-[var(--fc-lime)] pl-5 text-base leading-7 text-white/72 sm:text-lg">
            {copy.hero.description}
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-3">
            <span className="inline-flex items-center gap-2 rounded-2xl border border-white/12 bg-white/7 px-4 py-3 text-xs font-bold text-white/85 backdrop-blur-sm">
              <BadgeCheck className="size-4 shrink-0 text-[var(--fc-lime-soft)]" />
              {copy.hero.licenseBadge}
            </span>
            <span className="inline-flex items-center gap-2 rounded-2xl border border-white/12 bg-white/7 px-4 py-3 text-xs font-bold text-white/85 backdrop-blur-sm">
              <Clock className="size-4 shrink-0 text-[var(--fc-lime-soft)]" />
              {SITE.openingHoursLabel}
            </span>
          </div>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a
              href={whatsappUrl(
                'Hola, necesito una inspección sin costo para control de plagas.',
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-14 items-center justify-center gap-2 rounded-full bg-[var(--fc-lime)] px-7 text-sm font-black text-[var(--fc-navy-deep)] shadow-[0_16px_36px_rgba(131,189,27,0.22)] transition hover:-translate-y-0.5 hover:bg-[var(--fc-lime-bright)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
            >
              <MessageCircle className="size-5" />
              {copy.hero.primaryCta}
            </a>
            <Link
              href="/servicios"
              className="inline-flex min-h-14 items-center justify-center gap-2 rounded-full border border-white/28 px-7 text-sm font-extrabold text-white transition hover:border-white/60 hover:bg-white/8 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--fc-lime)]"
            >
              {copy.hero.secondaryCta}
              <ArrowRight className="size-4" />
            </Link>
          </div>

          <ul className="mt-9 grid gap-3 text-sm text-white/72 sm:grid-cols-3">
            {copy.hero.assurances.map((item) => (
              <li key={item} className="flex items-start gap-2">
                <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-[var(--fc-lime)]" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="relative mx-auto w-full max-w-[34rem] lg:max-w-none">
          <div
            aria-hidden="true"
            className="absolute -inset-6 rounded-[3rem] bg-[var(--fc-lime)]/12 blur-2xl"
          />
          <div className="relative grid grid-cols-[1.1fr_0.9fr] gap-3">
            <div className="relative min-h-[31rem] overflow-hidden rounded-[2.25rem] border border-white/12 bg-white/5 shadow-2xl">
              <Image
                src={heroImages[0].image}
                alt="Alacrán, una de las plagas atendidas por Fumicenter en Morelos"
                fill
                priority
                sizes="(max-width: 1023px) 55vw, 28vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[var(--fc-navy-deep)]/72 via-transparent to-transparent" />
              <div className="absolute bottom-5 left-5 right-5">
                <p className="text-xs font-extrabold uppercase tracking-[0.15em] text-[var(--fc-lime-soft)]">
                  Respuesta especializada
                </p>
                <p className="mt-1 text-xl font-black">Control de alacranes</p>
              </div>
            </div>

            <div className="grid gap-3">
              {heroImages.slice(1).map((pest) => (
                <div
                  key={pest.slug}
                  className="relative min-h-[15rem] overflow-hidden rounded-[1.75rem] border border-white/12 bg-white/5 shadow-xl"
                >
                  <Image
                    src={pest.image}
                    alt={`${pest.name}: tratamiento profesional de Fumicenter`}
                    fill
                    sizes="(max-width: 1023px) 40vw, 18vw"
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[var(--fc-navy-deep)]/70 via-transparent to-transparent" />
                  <p className="absolute bottom-4 left-4 text-sm font-black">
                    {pest.name}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="relative mt-3 flex items-center gap-3 rounded-2xl border border-white/12 bg-white/[0.06] p-4 backdrop-blur-sm">
            <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-[var(--fc-lime)] text-[var(--fc-navy-deep)]">
              <ShieldCheck className="size-6" />
            </span>
            <div>
              <p className="text-xs font-black uppercase tracking-[0.11em] text-white">
                Servicio certificado
              </p>
              <p className="mt-0.5 text-xs text-white/65">
                COFEPRIS · IQS · Lic. 1008000534
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
