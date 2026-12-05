import Link from 'next/link'
import { ChevronRight } from 'lucide-react'
import type { ReactNode } from 'react'
import { BreadcrumbJsonLd } from '@/components/seo/json-ld'

type Crumb = { name: string; href: string }

export function Breadcrumbs({ items }: { items: Crumb[] }) {
  const trail = [{ name: 'Home', href: '/' }, ...items]
  return (
    <>
      <nav aria-label="Breadcrumb">
        <ol className="flex flex-wrap items-center gap-1.5 text-xs text-muted-foreground">
          {trail.map((item, index) => {
            const last = index === trail.length - 1
            return (
              <li key={item.href} className="flex items-center gap-1.5">
                {last ? (
                  <span aria-current="page" className="text-foreground">
                    {item.name}
                  </span>
                ) : (
                  <>
                    <Link href={item.href} className="hover:text-foreground">
                      {item.name}
                    </Link>
                    <ChevronRight className="size-3" aria-hidden="true" />
                  </>
                )}
              </li>
            )
          })}
        </ol>
      </nav>
      <BreadcrumbJsonLd items={trail} />
    </>
  )
}

export function PageHeader({
  eyebrow,
  title,
  description,
  breadcrumbs,
  children,
}: {
  eyebrow?: string
  title: string
  description?: ReactNode
  breadcrumbs: Crumb[]
  children?: ReactNode
}) {
  return (
    <section className="border-b bg-muted/60">
      <div className="container-page flex flex-col gap-6 py-10 md:py-14">
        <Breadcrumbs items={breadcrumbs} />
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between md:gap-10">
          <div className="flex max-w-3xl flex-col gap-3">
            {eyebrow && <p className="eyebrow">{eyebrow}</p>}
            <h1 className="font-display text-4xl font-medium tracking-tight text-balance md:text-5xl">{title}</h1>
            {description && (
              <p className="max-w-2xl text-base leading-relaxed text-pretty text-muted-foreground">{description}</p>
            )}
          </div>
          {children}
        </div>
      </div>
    </section>
  )
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  action,
}: {
  eyebrow: string
  title: string
  description?: string
  action?: ReactNode
}) {
  return (
    <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
      <div className="flex max-w-2xl flex-col gap-3">
        <p className="eyebrow">{eyebrow}</p>
        <h2 className="font-display text-3xl font-medium tracking-tight text-balance md:text-4xl">{title}</h2>
        {description && <p className="leading-relaxed text-pretty text-muted-foreground">{description}</p>}
      </div>
      {action}
    </div>
  )
}
