import type { Metadata } from 'next'
import { notFound } from 'next/navigation'

import { RichText } from '@/components/RichText'
import { getLegalPage, getPublishedLegalPages } from '@/lib/content'

type LegalPageProps = { params: Promise<{ slug: string }> }

export async function generateStaticParams() {
  const pages = await getPublishedLegalPages()
  return pages.map(({ slug }) => ({ slug }))
}

export async function generateMetadata({ params }: LegalPageProps): Promise<Metadata> {
  const page = await getLegalPage((await params).slug)
  return { title: page?.title }
}

export default async function LegalPage({ params }: LegalPageProps) {
  const page = await getLegalPage((await params).slug)
  if (!page) notFound()

  return (
    <article className="mx-auto max-w-3xl px-5 py-14 sm:px-8 sm:py-20">
      <h1 className="font-heading text-4xl font-bold tracking-tight text-balance">{page.title}</h1>
      <RichText content={page.content} />
    </article>
  )
}
