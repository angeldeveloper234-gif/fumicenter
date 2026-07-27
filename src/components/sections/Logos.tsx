import Image from 'next/image'
import { FadeUp } from '@/components/animations/FadeUp'

/** Dependencias y organismos que aparecían como avales en el sitio original. */
const LOGOS = [
  { name: 'COFEPRIS', src: '/avales/cofepris.png' },
  { name: 'Secretaría de Salud', src: '/avales/secretaria-salud.png' },
  { name: 'SEMARNAT', src: '/avales/semarnat.png' },
  { name: 'PROFEPA', src: '/avales/profepa.png' },
  { name: 'Instituto Nacional de Ecología', src: '/avales/ine.png' },
  { name: 'CONOCER', src: '/avales/conocer.png' },
  { name: 'UAEM', src: '/avales/uaem.png' },
]

// Se triplica la lista para que el bucle del marquesina no muestre huecos.
const MARQUEE_LOGOS = [...LOGOS, ...LOGOS, ...LOGOS]

export function Logos() {
  return (
    <section className="relative overflow-hidden border-y border-[var(--fc-border)] bg-white py-[clamp(3rem,7vw,5rem)]">
      <div className="container relative">
        <FadeUp>
          <p className="mb-8 text-center text-xs font-black uppercase tracking-[0.22em] text-[var(--fc-navy)]">
            Marco normativo y certificaciones
          </p>
        </FadeUp>

        <div className="relative w-full select-none overflow-hidden py-2">
          <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-white to-transparent sm:w-28" />
          <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-white to-transparent sm:w-28" />

          <div className="flex w-max animate-marquee items-center gap-6 md:gap-10">
            {MARQUEE_LOGOS.map((logo, index) => (
              <div
                key={`${logo.name}-${index}`}
                className="flex h-24 w-40 items-center justify-center rounded-2xl border border-[var(--fc-border)] bg-[var(--fc-surface)] px-6 py-4 transition-colors hover:border-[var(--fc-lime)] md:h-28 md:w-52"
              >
                <div className="relative h-full w-full opacity-75 transition-opacity duration-300 hover:opacity-100">
                  <Image
                    src={logo.src}
                    alt={logo.name}
                    fill
                    sizes="(max-width: 768px) 10rem, 13rem"
                    className="object-contain"
                    priority={index < LOGOS.length}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        <p className="mx-auto mt-8 max-w-2xl text-center text-xs leading-5 text-[var(--fc-text-soft)]">
          Aplicamos productos registrados ante COFEPRIS y trabajamos conforme a
          la normativa de las dependencias que regulan el control de plagas.
        </p>
      </div>
    </section>
  )
}
