import {
  ArrowRight,
  Clock3,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
} from 'lucide-react'
import { FUMICENTER_HOME } from '@/lib/translations'
import { SITE, whatsappUrl } from '@/lib/site'

const copy = FUMICENTER_HOME.es.contact

export function Contact() {
  return (
    <section id="contacto" className="bg-[var(--fc-surface)] py-20 md:py-28">
      <div className="container">
        <div className="overflow-hidden rounded-[2rem] border border-black/8 bg-white shadow-[0_24px_70px_rgba(6,18,64,0.1)] md:rounded-[2.5rem]">
          <div className="grid lg:grid-cols-[1.08fr_0.92fr]">
            <div className="relative overflow-hidden bg-[var(--fc-navy-deep)] p-7 text-white sm:p-10 lg:p-14">
              <div
                aria-hidden="true"
                className="absolute -right-20 -top-20 size-72 rounded-full bg-[var(--fc-lime)]/12 blur-3xl"
              />
              <div className="relative">
                <p className="text-xs font-black uppercase tracking-[0.18em] text-[var(--fc-lime-soft)]">
                  {copy.eyebrow}
                </p>
                <h2 className="mt-5 max-w-2xl text-[clamp(1.75rem,3.5vw,2.75rem)] font-black leading-[1.02] tracking-[-0.035em]">
                  {copy.title}
                </h2>
                <p className="mt-6 max-w-xl text-base leading-7 text-white/70">
                  {copy.description}
                </p>
                <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                  <a
                    href={whatsappUrl(
                      'Hola, necesito ayuda con una plaga. Quiero coordinar una inspección.',
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-14 items-center justify-center gap-2 rounded-full bg-[var(--fc-lime)] px-6 text-sm font-black text-[var(--fc-navy-deep)] transition hover:-translate-y-0.5 hover:bg-[var(--fc-lime-bright)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
                  >
                    <MessageCircle className="size-5" />
                    {copy.whatsappCta}
                  </a>
                  <a
                    href={SITE.phoneHref}
                    className="inline-flex min-h-14 items-center justify-center gap-2 rounded-full border border-white/25 px-6 text-sm font-black text-white transition hover:border-white/60 hover:bg-white/8 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--fc-lime)]"
                  >
                    <Phone className="size-4" />
                    {copy.phoneCta}
                  </a>
                </div>
              </div>
            </div>

            <div className="grid content-center gap-6 p-7 sm:p-10 lg:p-14">
              <ContactItem
                icon={Phone}
                label="Teléfono y WhatsApp"
                value={SITE.phone}
                href={SITE.phoneHref}
              />
              <ContactItem
                icon={Mail}
                label="Correo electrónico"
                value={SITE.email}
                href={`mailto:${SITE.email}`}
              />
              <ContactItem
                icon={Clock3}
                label="Horario"
                value={SITE.openingHoursLabel}
              />
              <ContactItem
                icon={MapPin}
                label="Cobertura"
                value={`${SITE.address.addressLocality}, ${SITE.address.addressRegion} y municipios cercanos`}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

interface ContactItemProps {
  icon: typeof Phone
  label: string
  value: string
  href?: string
}

function ContactItem({ icon: Icon, label, value, href }: ContactItemProps) {
  const content = (
    <>
      <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-[var(--fc-lime-tint)] text-[var(--fc-lime-ink)]">
        <Icon className="size-5" />
      </span>
      <span className="min-w-0">
        <span className="block text-[0.68rem] font-black uppercase tracking-[0.14em] text-[var(--fc-text-soft)]">
          {label}
        </span>
        <span className="mt-1 block break-words text-sm font-extrabold leading-6 text-[var(--fc-ink)]">
          {value}
        </span>
      </span>
      {href && (
        <ArrowRight className="ml-auto size-4 shrink-0 text-[var(--fc-lime-ink)]" />
      )}
    </>
  )

  return href ? (
    <a
      href={href}
      className="flex items-center gap-4 rounded-xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--fc-lime)]"
    >
      {content}
    </a>
  ) : (
    <div className="flex items-center gap-4">{content}</div>
  )
}
