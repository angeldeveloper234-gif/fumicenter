import Link from 'next/link'
import { ArrowRight, BookOpen, Clock3 } from 'lucide-react'
import { FUMICENTER_HOME } from '@/lib/translations'
import { getAllPosts } from '@/lib/blog'

const copy = FUMICENTER_HOME.es.blog
const featuredPosts = getAllPosts().slice(0, 3)

export function Blog() {
  return (
    <section className="bg-white py-20 md:py-28">
      <div className="container">
        <div className="flex flex-col gap-7 md:flex-row md:items-end md:justify-between">
          <div className="max-w-3xl">
            <p className="text-xs font-black uppercase tracking-[0.18em] text-[var(--fc-lime-ink)]">
              {copy.eyebrow}
            </p>
            <h2 className="mt-4 text-[clamp(1.75rem,3.5vw,2.75rem)] font-black leading-[1.05] tracking-[-0.035em] text-[var(--fc-ink)]">
              {copy.title}
            </h2>
            <p className="mt-5 text-base leading-7 text-[var(--fc-text-soft)]">
              {copy.description}
            </p>
          </div>
          <Link
            href="/blog"
            className="inline-flex min-h-12 w-fit items-center gap-2 rounded-full border border-black/12 px-5 text-sm font-extrabold text-[var(--fc-ink)] transition hover:border-[var(--fc-lime)] hover:bg-[var(--fc-lime-tint)] focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-[var(--fc-lime)]"
          >
            {copy.cta}
            <ArrowRight className="size-4" />
          </Link>
        </div>

        <div className="mt-12 grid gap-5 lg:grid-cols-3">
          {featuredPosts.map((article) => (
            <article
              key={article.slug}
              className="group flex min-h-72 flex-col rounded-[1.5rem] border border-black/8 bg-[var(--fc-surface)] p-6 transition hover:-translate-y-1 hover:border-[var(--fc-lime)]/60 hover:shadow-[0_18px_42px_rgba(6,18,64,0.09)] sm:p-7"
            >
              <div className="flex items-center justify-between">
                <span className="rounded-full bg-[var(--fc-lime)] px-3 py-1 text-[0.65rem] font-black uppercase tracking-[0.12em] text-[var(--fc-navy-deep)]">
                  {article.category}
                </span>
                <span className="flex items-center gap-1.5 text-xs text-[var(--fc-text-soft)]">
                  <Clock3 className="size-3.5" />
                  {article.readingTime}
                </span>
              </div>
              <BookOpen className="mt-8 size-8 text-[var(--fc-lime-ink)]" />
              <h3 className="mt-5 text-xl font-black leading-6 tracking-[-0.02em] text-[var(--fc-ink)]">
                {article.title}
              </h3>
              <p className="mt-3 text-sm leading-6 text-[var(--fc-text-soft)]">
                {article.summary}
              </p>
              <Link
                href={`/blog/${article.slug}`}
                aria-label={`Leer más sobre ${article.title}`}
                className="mt-auto inline-flex items-center gap-2 pt-6 text-xs font-black uppercase tracking-[0.12em] text-[var(--fc-lime-ink)] focus-visible:outline-2 focus-visible:outline-[var(--fc-lime)]"
              >
                Leer guía
                <ArrowRight className="size-4 transition group-hover:translate-x-1" />
              </Link>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
