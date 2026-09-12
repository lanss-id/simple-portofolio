import { notFound, permanentRedirect } from 'next/navigation'
import { work } from '@/data/studio'

export default async function LegacyWork({
  params,
  searchParams,
}: {
  params: Promise<{ slug: string }>
  searchParams: Promise<Record<string, string | string[] | undefined>>
}) {
  const { slug } = await params
  if (!work.some((project) => project.slug === slug)) notFound()
  const query = new URLSearchParams()
  for (const [key, value] of Object.entries(await searchParams)) {
    for (const item of typeof value === 'string' ? [value] : value || []) query.append(key, item)
  }
  const search = query.toString()
  permanentRedirect('/en/work/' + slug + (search ? '?' + search : ''))
}
