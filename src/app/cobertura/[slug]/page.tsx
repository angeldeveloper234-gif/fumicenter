import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Clock3,
  MapPin,
  MessageCircle,
  SearchCheck,
  ShieldCheck,
} from 'lucide-react'
import { JsonLd } from '@/components/seo/JsonLd'
import {
  ALL_AREA_SERVICES,
  COVERAGE_AREAS,
  getAreaCommonPests,
  getCoverageOgImage,
  getCoverageArea,
  getRelatedAreas,
} from '@/lib/locations'
import {
  areaServiceSchema,
  breadcrumbSchema,
} from '@/lib/structured-data'
import { generatePageMetadata } from '@/lib/seo'
import { whatsappUrl } from '@/lib/site'

type Params = { slug: string }

export const dynamicParams = false

export function generateStaticParams(): Params[] {
  return COVERAGE_AREAS.map((area) => ({ slug: area.slug }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>
}) {
  const { slug } = await params
  const area = getCoverageArea(slug)

  if (!area) {
    return generatePageMetadata({
      title: 'Zona no encontrada',
      description: '',
      path: `/cobertura/${slug}`,
      noIndex: true,
    })
  }

  return generatePageMetadata({
    title: area.metaTitle,
    description: area.metaDescription,
    path: `/cobertura/${area.slug}`,
    image: getCoverageOgImage(area),
    absoluteTitle: true,
    keywords: [
      `fumigación ${area.name}`,
      `control de plagas ${area.name}`,
      `fumigadora en ${area.name}`,
      `fumigación 24 horas ${area.name}`,
      'Fumicenter',
    ],
  })
}

const processSteps = [
  {
    icon: SearchCheck,
    title: 'Inspección',
    description: 'Revisamos la señal, los accesos y el nivel de actividad.',
  },
  {
    icon: ShieldCheck,
    title: 'Tratamiento',
    description: 'Aplicamos el método adecuado para la plaga y el inmueble.',
  },
  {
    icon: CheckCircle2,
    title: 'Seguimiento',
    description: 'Verificamos resultados y dejamos medidas preventivas.',
  },
] as const

export default async function CoverageAreaPage({
  params,
}: {
  params: Promise<Params>
}) {
  const { slug } = await params
  const area = getCoverageArea(slug)

  if (!area) notFound()

  const commonPests = getAreaCommonPests(area)
  const relatedAreas = getRelatedAreas(area)
  const quoteUrl = whatsappUrl(`Hola, necesito fumigación en ${area.name}.`)

  return (
    <>
      <JsonLd
        data={[
          areaServiceSchema(area),
          breadcrumbSchema([
            { name: 'Inicio', path: '/' },
            { name: 'Cobertura', path: '/cobertura' },
            { name: area.name, path: `/cobertura/${area.slug}` },
          ]),
        ]}
      />

      <article className="bg-white">
        <header className="relative isolate overflow-hidden bg-[var(--fc-navy-deep)] text-white">
          <div
            aria-hidden="true"
            className="absolute inset-0 -z-10 opacity-[0.08] [background-image:linear-gradient(rgba(255,255,255,0.45)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.45)_1px,transparent_1px)] [background-size:42px_42px]"
          />
          <div className="container py-12 md:py-16">
            <nav
              aria-label="Migas de pan"
              className="flex flex-wrap items-center gap-2 text-xs font-bold text-white/55"
            >
              <Link href="/" className="hover:text-white">
                Inicio
              </Link>
              <ArrowRight className="size-3" />
              <Link href="/cobertura" className="hover:text-white">
                Cobertura
              </Link>
              <ArrowRight className="size-3" />
              <span className="text-[var(--fc-lime-soft)]">{area.name}</span>
            </nav>

            <div className="mt-9 grid gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:gap-16">
              <div>
                <div className="inline-flex items-center gap-2 rounded-full border border-[var(--fc-lime)]/40 bg-[var(--fc-lime)]/12 px-4 py-2 text-xs font-black uppercase tracking-[0.14em] text-[var(--fc-lime-soft)]">
                  <MapPin className="size-4" />
                  {area.state} · Atención 24/7
                </div>
                <h1 className="mt-6 max-w-4xl text-[clamp(2.25rem,4.6vw,3.75rem)] font-black leading-[0.96] tracking-[-0.045em]">
                  {area.h1}
                </h1>
                <p className="mt-6 max-w-2xl border-l-2 border-[var(--fc-lime)] pl-5 text-base leading-7 text-white/72 md:text-lg">
                  {area.shortDescription}
                </p>
                <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                  <a
                    href={quoteUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-13 items-center justify-center gap-2 rounded-full bg-[var(--fc-lime)] px-7 text-sm font-black text-[var(--fc-navy-deep)] transition hover:-translate-y-0.5 hover:bg-[var(--fc-lime-bright)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
                  >
                    <MessageCircle className="size-5" />
                    Solicitar inspección
                  </a>
                  <Link
                    href="/cobertura"
                    className="inline-flex min-h-13 items-center justify-center rounded-full border border-white/28 px-7 text-sm font-black text-white transition hover:border-white/60 hover:bg-white/8 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--fc-lime)]"
                  >
                    Ver todas las zonas
                  </Link>
                </div>
              </div>

              <div className="grid min-h-[25rem] grid-cols-[1.1fr_0.9fr] gap-3">
                {commonPests.map((pest, index) => (
                  <Link
                    key={pest.slug}
                    href={`/servicios/${pest.slug}`}
                    className={`group relative overflow-hidden rounded-[1.75rem] border border-white/12 bg-white/5 shadow-xl ${
                      index === 0 ? 'row-span-2' : ''
                    }`}
                  >
                    <Image
                      src={pest.image}
                      alt={`${pest.name}: plaga frecuente atendida por Fumicenter en ${area.name}`}
                      fill
                      priority={index === 0}
                      sizes={
                        index === 0
                          ? '(max-width: 1023px) 55vw, 28vw'
                          : '(max-width: 1023px) 40vw, 18vw'
                      }
                      className="object-cover transition duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[var(--fc-navy-deep)]/82 via-transparent to-transparent" />
                    <p className="absolute bottom-4 left-4 right-4 text-sm font-black">
                      {pest.name}
                    </p>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </header>

        <section className="py-18 md:py-24">
          <div className="container grid gap-12 lg:grid-cols-[minmax(0,1fr)_22rem] lg:gap-16">
            <div>
              <p className="text-xs font-black uppercase tracking-[0.18em] text-[var(--fc-lime-ink)]">
                Contexto local
              </p>
              <h2 className="mt-4 text-[clamp(1.75rem,3.5vw,2.75rem)] font-black leading-[1] tracking-[-0.04em] text-[var(--fc-ink)]">
                Control pensado para propiedades de {area.name}
              </h2>
              <div className="mt-6 space-y-5 text-base leading-8 text-[var(--fc-text-soft)]">
                {area.localContext.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            </div>

            <aside className="self-start rounded-[1.75rem] border border-black/8 bg-[var(--fc-surface)] p-6">
              <p className="text-xs font-black uppercase tracking-[0.15em] text-[var(--fc-lime-ink)]">
                Espacios que atendemos
              </p>
              <ul className="mt-5 space-y-3">
                {area.propertyTypes.map((type) => (
                  <li
                    key={type}
                    className="flex items-center gap-3 text-sm font-bold text-[var(--fc-text-soft)]"
                  >
                    <CheckCircle2 className="size-5 shrink-0 text-[var(--fc-lime-ink)]" />
                    {type}
                  </li>
                ))}
              </ul>
              <p className="mt-6 border-t border-black/8 pt-6 text-sm leading-6 text-[var(--fc-text-soft)]">
                {area.response}
              </p>
            </aside>
          </div>
        </section>

        <section className="bg-[var(--fc-surface)] py-18 md:py-24">
          <div className="container">
            <div className="mx-auto max-w-3xl text-center">
              <p className="text-xs font-black uppercase tracking-[0.18em] text-[var(--fc-lime-ink)]">
                Actividad frecuente en la zona
              </p>
              <h2 className="mt-4 text-[clamp(1.75rem,3.5vw,2.75rem)] font-black leading-[1] tracking-[-0.04em] text-[var(--fc-ink)]">
                Plagas comunes en {area.name}
              </h2>
            </div>

            <div className="mt-10 grid gap-5 md:grid-cols-3">
              {commonPests.map((pest) => (
                <Link
                  key={pest.slug}
                  href={`/servicios/${pest.slug}`}
                  className="group overflow-hidden rounded-[1.5rem] border border-black/8 bg-white transition hover:-translate-y-1 hover:border-[var(--fc-lime)]/60 hover:shadow-[0_18px_42px_rgba(6,18,64,0.1)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--fc-lime)]"
                >
                  <div className="relative aspect-[16/9] overflow-hidden bg-[var(--fc-lime-tint)]">
                    <Image
                      src={pest.image}
                      alt={pest.imageAlt}
                      fill
                      sizes="(max-width: 767px) 100vw, 33vw"
                      className="object-cover transition duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div className="p-5">
                    <h3 className="text-xl font-black text-[var(--fc-ink)]">
                      {pest.name}
                    </h3>
                    <p className="mt-2 text-sm leading-6 text-[var(--fc-text-soft)]">
                      {pest.cardDescription}
                    </p>
                    <span className="mt-4 inline-flex items-center gap-2 text-xs font-black uppercase tracking-[0.12em] text-[var(--fc-lime-ink)]">
                      Ver tratamiento
                      <ArrowRight className="size-3.5" />
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-white py-18 md:py-24">
          <div className="container">
            <div className="grid gap-10 lg:grid-cols-[0.65fr_1.35fr] lg:items-end">
              <div>
                <p className="text-xs font-black uppercase tracking-[0.18em] text-[var(--fc-lime-ink)]">
                  Solución completa
                </p>
                <h2 className="mt-4 text-[clamp(1.75rem,3.5vw,2.75rem)] font-black leading-[1] tracking-[-0.04em] text-[var(--fc-ink)]">
                  Los ocho servicios disponibles
                </h2>
              </div>
              <p className="text-base leading-7 text-[var(--fc-text-soft)]">
                La inspección confirma la especie y el tratamiento. Enlaza cada
                servicio para conocer señales, métodos y recomendaciones.
              </p>
            </div>

            <div className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {ALL_AREA_SERVICES.map((service) => (
                <Link
                  key={service.slug}
                  href={`/servicios/${service.slug}`}
                  className="group flex min-h-24 items-center gap-4 rounded-[1.25rem] border border-black/8 bg-[var(--fc-surface)] p-4 transition hover:-translate-y-0.5 hover:border-[var(--fc-lime)]/60 focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-[var(--fc-lime)]"
                >
                  <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-[var(--fc-lime-tint)] text-[var(--fc-lime-ink)] transition group-hover:bg-[var(--fc-lime)] group-hover:text-[var(--fc-navy-deep)]">
                    <ShieldCheck className="size-5" />
                  </span>
                  <span>
                    <span className="block text-sm font-black text-[var(--fc-ink)]">
                      {service.name}
                    </span>
                    <span className="mt-1 block text-xs text-[var(--fc-text-soft)]">
                      Ver servicio
                    </span>
                  </span>
                  <ArrowRight className="ml-auto size-4 shrink-0 text-[var(--fc-lime-ink)]" />
                </Link>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-[var(--fc-navy-deep)] py-18 text-white md:py-24">
          <div className="container">
            <div className="mx-auto max-w-3xl text-center">
              <p className="text-xs font-black uppercase tracking-[0.18em] text-[var(--fc-lime-soft)]">
                Proceso Fumicenter
              </p>
              <h2 className="mt-4 text-[clamp(1.75rem,3.5vw,2.75rem)] font-black leading-[1] tracking-[-0.04em]">
                De la primera señal al seguimiento
              </h2>
            </div>
            <ol className="mt-10 grid gap-5 md:grid-cols-3">
              {processSteps.map((step, index) => (
                <li
                  key={step.title}
                  className="rounded-[1.5rem] border border-white/12 bg-white/6 p-6"
                >
                  <div className="flex items-center justify-between">
                    <step.icon className="size-6 text-[var(--fc-lime-soft)]" />
                    <span className="text-sm font-black text-[var(--fc-lime-soft)]">
                      0{index + 1}
                    </span>
                  </div>
                  <h3 className="mt-5 text-xl font-black">{step.title}</h3>
                  <p className="mt-3 text-sm leading-6 text-white/65">
                    {step.description}
                  </p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="border-b border-black/8 bg-white py-18 md:py-24">
          <div className="container">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="text-xs font-black uppercase tracking-[0.18em] text-[var(--fc-lime-ink)]">
                  Cobertura cercana
                </p>
                <h2 className="mt-3 text-[clamp(1.75rem,3.5vw,2.75rem)] font-black leading-[1] tracking-[-0.04em] text-[var(--fc-ink)]">
                  Otras zonas de atención
                </h2>
              </div>
              <Link
                href="/cobertura"
                className="inline-flex items-center gap-2 text-sm font-black text-[var(--fc-lime-ink)] hover:text-[var(--fc-navy-deep)]"
              >
                Ver las ocho zonas
                <ArrowRight className="size-4" />
              </Link>
            </div>
            <div className="mt-8 grid gap-4 md:grid-cols-3">
              {relatedAreas.map((related) => (
                <Link
                  key={related.slug}
                  href={`/cobertura/${related.slug}`}
                  className="group rounded-[1.5rem] border border-black/8 bg-[var(--fc-surface)] p-5 transition hover:-translate-y-0.5 hover:border-[var(--fc-lime)]/60 focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-[var(--fc-lime)]"
                >
                  <span className="flex items-center justify-between gap-4">
                    <span>
                      <span className="text-xs font-black uppercase tracking-[0.12em] text-[var(--fc-lime-ink)]">
                        {related.state}
                      </span>
                      <span className="mt-2 block text-lg font-black text-[var(--fc-ink)]">
                        {related.name}
                      </span>
                    </span>
                    <MapPin className="size-5 text-[var(--fc-lime-ink)]" />
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-[var(--fc-navy-deep)] py-14 text-white">
          <div className="container flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <p className="flex items-center gap-2 text-xs font-black uppercase tracking-[0.16em]">
                <Clock3 className="size-4" />
                Atención 24/7 en {area.name}
              </p>
              <h2 className="mt-3 max-w-3xl text-[clamp(1.75rem,3.5vw,2.75rem)] font-black leading-[1.05] tracking-[-0.035em]">
                Coordina una inspección para tu propiedad
              </h2>
            </div>
            <a
              href={quoteUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-13 shrink-0 items-center justify-center gap-2 rounded-full bg-[var(--fc-navy-deep)] px-7 text-sm font-black text-white transition hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--fc-navy-deep)]"
            >
              <MessageCircle className="size-5" />
              Solicitar por WhatsApp
            </a>
          </div>
          <div className="container mt-7">
            <Link
              href="/cobertura"
              className="inline-flex items-center gap-2 text-xs font-black uppercase tracking-[0.12em] text-[var(--fc-ink)]/65 hover:text-[var(--fc-ink)]"
            >
              <ArrowLeft className="size-4" />
              Volver a cobertura
            </Link>
          </div>
        </section>
      </article>
    </>
  )
}
