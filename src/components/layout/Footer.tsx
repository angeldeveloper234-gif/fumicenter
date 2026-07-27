import Image from 'next/image'
import Link from 'next/link'
import { Clock3, Mail, MapPin, Phone } from 'lucide-react'
import { SITE, whatsappUrl } from '@/lib/site'
import { PEST_SERVICES } from '@/lib/services'

const serviceLinks = PEST_SERVICES.slice(0, 4)

export function Footer() {
  return (
    <footer className="bg-[var(--fc-navy-deep)] text-white">
      <div className="container py-14 md:py-18">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-[1.25fr_0.8fr_0.8fr_1.25fr]">
          <div>
            <div className="flex items-center gap-3">
              <Image
                src={SITE.logo}
                alt={SITE.legalName}
                width={512}
                height={512}
                className="size-14 w-auto"
              />
              <div>
                <p className="text-lg font-black uppercase leading-none tracking-tight">
                  {SITE.name}
                </p>
                <p className="mt-1 text-[0.65rem] font-bold uppercase tracking-[0.12em] text-[var(--fc-lime-soft)]">
                  {SITE.slogan}
                </p>
              </div>
            </div>
            <p className="mt-5 max-w-sm text-sm leading-6 text-white/68">
              Centro especializado en control de plagas y desinfecciones para
              empresas y hogares en Cuernavaca y todo Morelos.
            </p>
            <div className="mt-5 inline-flex items-center gap-2 rounded-full border border-[var(--fc-lime)]/35 bg-[var(--fc-lime)]/10 px-3 py-1.5 text-xs font-bold text-[var(--fc-lime-soft)]">
              Licencia sanitaria {SITE.license}
            </div>
          </div>

          <div>
            <h2 className="text-sm font-extrabold uppercase tracking-[0.13em] text-[var(--fc-lime-soft)]">
              Navegación
            </h2>
            <ul className="mt-5 space-y-3 text-sm">
              {[
                ['Inicio', '/'],
                ['Nosotros', '/nosotros'],
                ['Servicios', '/servicios'],
                ['Cobertura', '/cobertura'],
                ['Blog', '/blog'],
                ['Contacto', '/contacto'],
              ].map(([label, href]) => (
                <li key={href}>
                  <Link
                    href={href}
                    className="text-white/68 transition-colors hover:text-white focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-[var(--fc-lime)]"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="text-sm font-extrabold uppercase tracking-[0.13em] text-[var(--fc-lime-soft)]">
              Plagas
            </h2>
            <ul className="mt-5 space-y-3 text-sm">
              {serviceLinks.map((pest) => (
                <li key={pest.slug}>
                  <Link
                    href={`/servicios/${pest.slug}`}
                    className="text-white/68 transition-colors hover:text-white focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-[var(--fc-lime)]"
                  >
                    {pest.name}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/servicios"
                  className="font-bold text-[var(--fc-lime-soft)] transition-colors hover:text-[var(--fc-lime-soft)]"
                >
                  Ver los 8 servicios →
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h2 className="text-sm font-extrabold uppercase tracking-[0.13em] text-[var(--fc-lime-soft)]">
              Contacto
            </h2>
            <ul className="mt-5 space-y-4 text-sm text-white/68">
              <li className="flex items-start gap-3">
                <Phone className="mt-0.5 size-4 shrink-0 text-[var(--fc-lime)]" />
                <a href={SITE.phoneHref} className="hover:text-white">
                  {SITE.phone}
                </a>
              </li>
              <li className="flex items-start gap-3">
                <Mail className="mt-0.5 size-4 shrink-0 text-[var(--fc-lime)]" />
                <a
                  href={`mailto:${SITE.email}`}
                  className="break-all hover:text-white"
                >
                  {SITE.email}
                </a>
              </li>
              <li className="flex items-start gap-3">
                <Clock3 className="mt-0.5 size-4 shrink-0 text-[var(--fc-lime)]" />
                {SITE.openingHoursLabel}
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="mt-0.5 size-4 shrink-0 text-[var(--fc-lime)]" />
                <span>
                  {SITE.address.addressLocality}, {SITE.address.addressRegion} y
                  municipios cercanos
                </span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-4 border-t border-white/10 pt-6 text-xs text-white/45 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {SITE.legalName}. Todos los derechos
            reservados.
          </p>
          <a
            href={whatsappUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="font-bold text-white/70 hover:text-white"
          >
            Atención inmediata por WhatsApp
          </a>
        </div>
      </div>
    </footer>
  )
}
