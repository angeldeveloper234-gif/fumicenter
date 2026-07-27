import Link from 'next/link'
import {
  ArrowRight,
  Building2,
  Clock3,
  Home,
  MapPinned,
  MessageCircle,
  Store,
} from 'lucide-react'
import { Locations } from '@/components/sections/Locations'
import { PestGrid } from '@/components/sections/PestGrid'
import { JsonLd } from '@/components/seo/JsonLd'
import { breadcrumbSchema } from '@/lib/structured-data'
import { generatePageMetadata } from '@/lib/seo'
import { COVERAGE_AREAS } from '@/lib/locations'
import { whatsappUrl } from '@/lib/site'

export const metadata = generatePageMetadata({
  title: 'Cobertura de Fumigación en Morelos',
  description:
    'Fumicenter ofrece control profesional de plagas 24/7 en Cuernavaca, Jiutepec, Temixco, Emiliano Zapata, Xochitepec, Yautepec, Cuautla y Tepoztlán.',
  path: '/cobertura',
  keywords: [
    'fumigación Morelos',
    'fumigación Morelos',
    'cobertura control de plagas',
    'fumigación 24 horas',
  ],
})

const quoteUrl = whatsappUrl(
  'Hola, quiero confirmar la cobertura de Fumicenter en mi zona.',
)

const propertyTypes = [
  {
    icon: Home,
    title: 'Hogares',
    description: 'Casas, departamentos, condominios y patios.',
  },
  {
    icon: Store,
    title: 'Comercios',
    description: 'Restaurantes, locales, oficinas y gimnasios.',
  },
  {
    icon: Building2,
    title: 'Operación',
    description: 'Hoteles, hospitales, bodegas y alojamientos.',
  },
] as const

export default function CoveragePage() {
  return (
    <>
      <JsonLd
        data={breadcrumbSchema([
          { name: 'Inicio', path: '/' },
          { name: 'Cobertura', path: '/cobertura' },
        ])}
      />

      <div>
        <section className="relative isolate overflow-hidden bg-[var(--fc-surface)] py-18 md:py-24">
          <div
            aria-hidden="true"
            className="absolute right-[-8rem] top-[-12rem] -z-10 size-[34rem] rounded-full bg-[var(--fc-lime)]/12 blur-3xl"
          />
          <div className="container">
            <nav
              aria-label="Migas de pan"
              className="flex items-center gap-2 text-xs font-bold text-[var(--fc-text-soft)]"
            >
              <Link href="/" className="hover:text-[var(--fc-lime-ink)]">
                Inicio
              </Link>
              <ArrowRight className="size-3" />
              <span className="text-[var(--fc-lime-ink)]">Cobertura</span>
            </nav>

            <div className="mt-10 grid gap-10 lg:grid-cols-[1fr_0.45fr] lg:items-end">
              <div>
                <p className="text-xs font-black uppercase tracking-[0.18em] text-[var(--fc-lime-ink)]">
                  Morelos
                </p>
                <h1 className="mt-4 max-w-5xl text-[clamp(2.25rem,4.6vw,3.75rem)] font-black leading-[0.95] tracking-[-0.05em] text-[var(--fc-ink)]">
                  Control de plagas cerca de tu propiedad
                </h1>
                <p className="mt-6 max-w-2xl text-base leading-7 text-[var(--fc-text-soft)]">
                  Coordinamos inspección, tratamiento y seguimiento para
                  hogares y negocios en ocho zonas dMorelos.
                </p>
              </div>

              <div className="rounded-[2rem] bg-[var(--fc-navy-deep)] p-7 text-white shadow-[0_24px_60px_rgba(6,18,64,0.16)]">
                <div className="flex items-start justify-between">
                  <span className="flex size-12 items-center justify-center rounded-2xl bg-[var(--fc-lime)] text-[var(--fc-navy-deep)]">
                    <MapPinned className="size-6" />
                  </span>
                  <span className="text-5xl font-black text-[var(--fc-lime)]">
                    {COVERAGE_AREAS.length}
                  </span>
                </div>
                <p className="mt-7 text-xs font-black uppercase tracking-[0.15em] text-[var(--fc-lime-soft)]">
                  Zonas con página local
                </p>
                <p className="mt-2 text-sm leading-6 text-white/65">
                  Información, plagas frecuentes y contacto directo para cada
                  ciudad.
                </p>
              </div>
            </div>
          </div>
        </section>

        <Locations />

        <section className="bg-white py-18 md:py-24">
          <div className="container">
            <div className="grid gap-10 lg:grid-cols-[0.65fr_1.35fr] lg:items-end">
              <div>
                <p className="text-xs font-black uppercase tracking-[0.18em] text-[var(--fc-lime-ink)]">
                  Atención adaptable
                </p>
                <h2 className="mt-4 text-[clamp(1.75rem,3.5vw,2.75rem)] font-black leading-[1] tracking-[-0.04em] text-[var(--fc-ink)]">
                  Un servicio para cada tipo de espacio
                </h2>
              </div>
              <p className="text-base leading-7 text-[var(--fc-text-soft)]">
                La preparación, el método y el horario se definen según la
                actividad de la propiedad. Atendemos espacios habitados y
                operaciones que necesitan reducir interrupciones.
              </p>
            </div>

            <div className="mt-10 grid gap-5 md:grid-cols-3">
              {propertyTypes.map((type) => (
                <article
                  key={type.title}
                  className="rounded-[1.5rem] border border-black/8 bg-[var(--fc-surface)] p-6"
                >
                  <span className="flex size-11 items-center justify-center rounded-xl bg-[var(--fc-navy)] text-[var(--fc-lime-soft)]">
                    <type.icon className="size-5" />
                  </span>
                  <h3 className="mt-5 text-xl font-black text-[var(--fc-ink)]">
                    {type.title}
                  </h3>
                  <p className="mt-3 text-sm leading-6 text-[var(--fc-text-soft)]">
                    {type.description}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <PestGrid />

        <section className="bg-[var(--fc-navy-deep)] py-14 text-white">
          <div className="container flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <p className="flex items-center gap-2 text-xs font-black uppercase tracking-[0.16em]">
                <Clock3 className="size-4" />
                Atención las 24 horas
              </p>
              <h2 className="mt-3 max-w-3xl text-[clamp(1.75rem,3.5vw,2.75rem)] font-black leading-[1.05] tracking-[-0.035em]">
                Confirma disponibilidad para tu ubicación
              </h2>
            </div>
            <a
              href={quoteUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-13 shrink-0 items-center justify-center gap-2 rounded-full bg-[var(--fc-navy-deep)] px-7 text-sm font-black text-white transition hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--fc-navy-deep)]"
            >
              <MessageCircle className="size-5" />
              Consultar por WhatsApp
            </a>
          </div>
        </section>
      </div>
    </>
  )
}
