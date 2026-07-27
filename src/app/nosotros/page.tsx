import Link from 'next/link'
import { ArrowRight, MessageCircle } from 'lucide-react'
import { JsonLd } from '@/components/seo/JsonLd'
import { About } from '@/components/sections/About'
import { Pillars } from '@/components/sections/Pillars'
import { Methods } from '@/components/sections/Methods'
import { Contact } from '@/components/sections/Contact'
import { generatePageMetadata } from '@/lib/seo'
import { whatsappUrl } from '@/lib/site'
import { breadcrumbSchema } from '@/lib/structured-data'

export const metadata = generatePageMetadata({
  title: 'Nosotros — Control Profesional de Plagas',
  description:
    'Conoce a Fumicenter, su licencia sanitaria, métodos de aplicación y cobertura profesional en Morelos.',
  path: '/nosotros',
  keywords: [
    'Fumicenter',
    'empresa de fumigación',
    'control profesional de plagas',
    'licencia sanitaria fumigación',
  ],
})

export default function AboutPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbSchema([
          { name: 'Inicio', path: '/' },
          { name: 'Nosotros', path: '/nosotros' },
        ])}
      />
      <section className="relative overflow-hidden bg-[var(--fc-navy-deep)] py-18 text-white md:py-24">
        <div
          aria-hidden="true"
          className="absolute inset-0 opacity-[0.07] [background-image:radial-gradient(circle,white_1px,transparent_1px)] [background-size:24px_24px]"
        />
        <div className="container relative">
          <nav
            aria-label="Migas de pan"
            className="flex items-center gap-2 text-xs font-bold text-white/55"
          >
            <Link href="/" className="hover:text-white">
              Inicio
            </Link>
            <ArrowRight className="size-3" />
            <span className="text-[var(--fc-lime-soft)]">Nosotros</span>
          </nav>
          <div className="mt-10 grid gap-8 lg:grid-cols-[1fr_0.7fr] lg:items-end">
            <div>
              <p className="text-xs font-black uppercase tracking-[0.18em] text-[var(--fc-lime-soft)]">
                Fumicenter — Centro Especializado en Control de Plagas
              </p>
              <h1 className="mt-4 max-w-4xl text-[clamp(2.25rem,4.6vw,3.75rem)] font-black leading-[0.95] tracking-[-0.05em]">
                Oficio, método y responsabilidad en cada servicio
              </h1>
            </div>
            <div>
              <p className="text-base leading-7 text-white/65">
                Controlamos plagas en hogares y negocios con inspección,
                aplicación precisa y seguimiento profesional.
              </p>
              <a
                href={whatsappUrl(
                  'Hola, quiero conocer el tratamiento recomendado para mi propiedad.',
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 inline-flex min-h-12 items-center gap-2 rounded-full bg-[var(--fc-lime)] px-6 text-sm font-black text-[var(--fc-navy-deep)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
              >
                <MessageCircle className="size-5" />
                Consultar a un especialista
              </a>
            </div>
          </div>
        </div>
      </section>
      <About />
      <Pillars />
      <Methods />
      <Contact />
    </>
  )
}
