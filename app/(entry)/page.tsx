import { permanentRedirect } from 'next/navigation'

export default async function EntryPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>
}) {
  const query = new URLSearchParams()
  for (const [key, value] of Object.entries(await searchParams)) {
    for (const item of typeof value === 'string' ? [value] : value || []) query.append(key, item)
  }
  const search = query.toString()
  permanentRedirect('/id' + (search ? '?' + search : ''))
}
