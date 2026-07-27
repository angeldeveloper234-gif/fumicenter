import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CalendarDays,
  CheckCircle2,
  Clock3,
  MessageCircle,
  ShieldCheck,
} from 'lucide-react'
import {
  getAllPosts,
  getPostBySlug,
  getPostOgImage,
  getRelatedPosts,
} from '@/lib/blog'
import { generatePageMetadata } from '@/lib/seo'
import { JsonLd } from '@/components/seo/JsonLd'
import { articleSchema, breadcrumbSchema } from '@/lib/structured-data'
import { whatsappUrl } from '@/lib/site'

type Params = { slug: string }

export const dynamicParams = false

export function generateStaticParams(): Params[] {
  return getAllPosts().map((post) => ({ slug: post.slug }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>
}) {
  const { slug } = await params
  const post = getPostBySlug(slug)

  if (!post) {
    return generatePageMetadata({
      title: 'Artículo no encontrado',
      description: '',
      path: `/blog/${slug}`,
      noIndex: true,
    })
  }

  return generatePageMetadata({
    title: post.title,
    description: post.summary,
    path: `/blog/${post.slug}`,
    image: getPostOgImage(post),
    type: 'article',
    publishedTime: post.datePublished,
    keywords: [
      post.title,
      `${post.category} en Morelos`,
      'prevención de plagas',
      'Fumicenter',
    ],
  })
}

const dateFormatter = new Intl.DateTimeFormat('es-MX', {
  day: 'numeric',
  month: 'long',
  year: 'numeric',
  timeZone: 'UTC',
})

export default async function BlogPostPage({
  params,
}: {
  params: Promise<Params>
}) {
  const { slug } = await params
  const post = getPostBySlug(slug)

  if (!post) notFound()

  const related = getRelatedPosts(post)
  const quoteUrl = whatsappUrl(
    `Hola, leí la guía sobre ${post.category.toLowerCase()} y necesito una inspección.`,
  )

  return (
    <>
      <JsonLd
        data={[
          articleSchema(post),
          breadcrumbSchema([
            { name: 'Inicio', path: '/' },
            { name: 'Blog', path: '/blog' },
            { name: post.title, path: `/blog/${post.slug}` },
          ]),
        ]}
      />

      <article className="bg-white">
        <header className="relative isolate overflow-hidden bg-[var(--fc-navy-deep)] text-white">
          <Image
            src={post.image}
            alt={post.imageAlt}
            fill
            priority
            sizes="100vw"
            className="-z-20 object-cover"
          />
          <div className="absolute inset-0 -z-10 bg-[var(--fc-navy-deep)]/82" />
          <div className="absolute inset-0 -z-10 bg-gradient-to-r from-[var(--fc-navy-deep)] via-[var(--fc-navy-deep)]/78 to-[var(--fc-navy-deep)]/42" />

          <div className="container py-12 md:py-18">
            <nav
              aria-label="Migas de pan"
              className="flex flex-wrap items-center gap-2 text-xs font-bold text-white/55"
            >
              <Link href="/" className="hover:text-white">
                Inicio
              </Link>
              <ArrowRight className="size-3" />
              <Link href="/blog" className="hover:text-white">
                Blog
              </Link>
              <ArrowRight className="size-3" />
              <span className="text-[var(--fc-lime-soft)]">{post.category}</span>
            </nav>

            <div className="mt-10 max-w-5xl">
              <span className="inline-flex rounded-full bg-[var(--fc-lime)] px-4 py-2 text-xs font-black uppercase tracking-[0.13em] text-[var(--fc-navy-deep)]">
                {post.category}
              </span>
              <h1 className="mt-6 max-w-5xl text-[clamp(2.25rem,4.6vw,3.75rem)] font-black leading-[0.96] tracking-[-0.045em]">
                {post.title}
              </h1>
              <p className="mt-6 max-w-3xl border-l-2 border-[var(--fc-lime)] pl-5 text-base leading-7 text-white/75 md:text-lg">
                {post.summary}
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-5 text-xs font-bold text-white/68">
                <span className="flex items-center gap-2">
                  <CalendarDays className="size-4 text-[var(--fc-lime-soft)]" />
                  <time dateTime={post.datePublished}>
                    {dateFormatter.format(
                      new Date(`${post.datePublished}T00:00:00Z`),
                    )}
                  </time>
                </span>
                <span className="flex items-center gap-2">
                  <Clock3 className="size-4 text-[var(--fc-lime-soft)]" />
                  {post.readingTime} de lectura
                </span>
                <span className="flex items-center gap-2">
                  <BookOpen className="size-4 text-[var(--fc-lime-soft)]" />
                  Guía de Fumicenter
                </span>
              </div>
            </div>
          </div>
        </header>

        <div className="container py-18 md:py-24">
          <div className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_20rem] lg:gap-16">
            <div className="max-w-[48rem]">
              <div
                data-article-body
                className="space-y-12 text-base leading-8 text-[var(--fc-text)] md:text-[1.0625rem]"
              >
                {post.sections.map((section, index) => (
                  <section key={section.heading} id={`seccion-${index + 1}`}>
                    <p className="text-xs font-black uppercase tracking-[0.16em] text-[var(--fc-lime-ink)]">
                      Punto {String(index + 1).padStart(2, '0')}
                    </p>
                    <h2 className="mt-3 text-[clamp(1.75rem,4vw,2.55rem)] font-black leading-[1.08] tracking-[-0.035em] text-[var(--fc-ink)]">
                      {section.heading}
                    </h2>
                    <div className="mt-5 space-y-5">
                      {section.paragraphs.map((paragraph) => (
                        <p key={paragraph}>{paragraph}</p>
                      ))}
                    </div>
                    {section.bullets && (
                      <ul className="mt-6 space-y-3 rounded-[1.5rem] border border-black/8 bg-[var(--fc-surface)] p-6">
                        {section.bullets.map((bullet) => (
                          <li
                            key={bullet}
                            className="flex items-start gap-3 text-sm leading-6 text-[var(--fc-text)]"
                          >
                            <CheckCircle2 className="mt-0.5 size-5 shrink-0 text-[var(--fc-lime-ink)]" />
                            <span>{bullet}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </section>
                ))}
              </div>

              <div className="mt-14 rounded-[2rem] bg-[var(--fc-navy-deep)] p-7 text-white md:p-9">
                <p className="text-xs font-black uppercase tracking-[0.16em] text-[var(--fc-lime-soft)]">
                  Siguiente paso
                </p>
                <h2 className="mt-3 text-2xl font-black leading-tight md:text-3xl">
                  Confirma la actividad antes de aplicar
                </h2>
                <p className="mt-4 text-sm leading-6 text-white/70">
                  Un técnico puede revisar las señales y recomendar el método
                  adecuado para tu propiedad.
                </p>
                <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                  <Link
                    href={post.serviceHref}
                    className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-[var(--fc-lime)] px-6 text-sm font-black text-[var(--fc-navy-deep)] transition hover:-translate-y-0.5 hover:bg-[var(--fc-lime-bright)] focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-white"
                  >
                    <ShieldCheck className="size-5" />
                    {post.serviceLabel}
                  </Link>
                  <a
                    href={quoteUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-white/25 px-6 text-sm font-black text-white transition hover:border-white/60 hover:bg-white/8 focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-[var(--fc-lime)]"
                  >
                    <MessageCircle className="size-5" />
                    Consultar por WhatsApp
                  </a>
                </div>
              </div>
            </div>

            <aside className="self-start lg:sticky lg:top-28">
              <div className="rounded-[1.75rem] border border-black/8 bg-[var(--fc-surface)] p-6">
                <p className="text-xs font-black uppercase tracking-[0.15em] text-[var(--fc-lime-ink)]">
                  En esta guía
                </p>
                <ol className="mt-5 space-y-4">
                  {post.sections.map((section, index) => (
                    <li key={section.heading}>
                      <a
                        href={`#seccion-${index + 1}`}
                        className="group flex items-start gap-3 text-sm font-bold leading-5 text-[var(--fc-text-soft)] hover:text-[var(--fc-lime-ink)]"
                      >
                        <span className="font-black text-[var(--fc-lime-ink)]">
                          {String(index + 1).padStart(2, '0')}
                        </span>
                        <span>{section.heading}</span>
                      </a>
                    </li>
                  ))}
                </ol>
              </div>

              <div className="mt-5 rounded-[1.75rem] bg-[var(--fc-navy-deep)] p-6 text-white">
                <MessageCircle className="size-7 text-[var(--fc-lime-soft)]" />
                <p className="mt-4 text-lg font-black leading-6">
                  Atención profesional 24/7
                </p>
                <p className="mt-3 text-sm leading-6 text-white/62">
                  Cuéntanos qué observaste y en qué zona estás.
                </p>
                <a
                  href={quoteUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-5 inline-flex min-h-11 w-full items-center justify-center rounded-full bg-[var(--fc-lime)] px-5 text-sm font-black text-[var(--fc-navy-deep)]"
                >
                  Escribir ahora
                </a>
              </div>
            </aside>
          </div>
        </div>

        <section className="border-t border-black/8 bg-[var(--fc-surface)] py-18 md:py-24">
          <div className="container">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="text-xs font-black uppercase tracking-[0.18em] text-[var(--fc-lime-ink)]">
                  Sigue aprendiendo
                </p>
                <h2 className="mt-3 text-[clamp(1.75rem,3.5vw,2.75rem)] font-black leading-[1] tracking-[-0.04em] text-[var(--fc-ink)]">
                  Guías relacionadas
                </h2>
              </div>
              <Link
                href="/blog"
                className="inline-flex items-center gap-2 text-sm font-black text-[var(--fc-lime-ink)] hover:text-[var(--fc-navy-deep)]"
              >
                Ver todo el blog
                <ArrowRight className="size-4" />
              </Link>
            </div>

            <div className="mt-9 grid gap-5 md:grid-cols-3">
              {related.map((item) => (
                <Link
                  key={item.slug}
                  href={`/blog/${item.slug}`}
                  className="group overflow-hidden rounded-[1.5rem] border border-black/8 bg-white transition hover:-translate-y-1 hover:border-[var(--fc-lime)]/60 hover:shadow-[0_18px_42px_rgba(6,18,64,0.1)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--fc-lime)]"
                >
                  <div className="relative aspect-[16/9] overflow-hidden bg-[var(--fc-lime-tint)]">
                    <Image
                      src={item.image}
                      alt={item.imageAlt}
                      fill
                      sizes="(max-width: 767px) 100vw, 33vw"
                      className="object-cover transition duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div className="p-5">
                    <p className="text-xs font-black uppercase tracking-[0.12em] text-[var(--fc-lime-ink)]">
                      {item.category}
                    </p>
                    <h3 className="mt-3 text-lg font-black leading-6 text-[var(--fc-ink)] transition group-hover:text-[var(--fc-lime-ink)]">
                      {item.title}
                    </h3>
                    <span className="mt-4 inline-flex items-center gap-2 text-xs font-black uppercase tracking-[0.12em] text-[var(--fc-lime-ink)]">
                      Leer guía
                      <ArrowRight className="size-3.5" />
                    </span>
                  </div>
                </Link>
              ))}
            </div>

            <Link
              href="/blog"
              className="mt-9 inline-flex items-center gap-2 text-xs font-black uppercase tracking-[0.12em] text-[var(--fc-text-soft)] hover:text-[var(--fc-lime-ink)]"
            >
              <ArrowLeft className="size-4" />
              Volver al blog
            </Link>
          </div>
        </section>
      </article>
    </>
  )
}
