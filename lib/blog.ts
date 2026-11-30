import fs from 'node:fs'
import path from 'node:path'

export type Post = {
  slug: string
  title: string
  date: string
  summary: string
  tags: string[]
  status: 'published' | 'draft'
  body: string
  cover: string | null
}

const dir = path.join(process.cwd(), 'content', 'blog')

function parse(file: string): Post | null {
  const raw = fs.readFileSync(path.join(dir, file), 'utf8')
  const match = raw.match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/)
  if (!match) return null
  const meta: Record<string, string> = {}
  for (const line of match[1].split('\n')) {
    const i = line.indexOf(':')
    if (i > 0) meta[line.slice(0, i).trim()] = line.slice(i + 1).trim().replace(/^"|"$/g, '')
  }
  if (!meta.title || !meta.date) return null
  const slug = file.replace(/\.md$/, '')
  const coverFile = path.join(process.cwd(), 'public', 'blog', 'covers', slug + '.svg')
  return {
    slug,
    cover: fs.existsSync(coverFile) ? '/blog/covers/' + slug + '.svg' : null,
    title: meta.title,
    date: meta.date,
    summary: meta.summary || '',
    tags: (meta.tags || '').split(',').map((t) => t.trim()).filter(Boolean),
    status: meta.status === 'published' ? 'published' : 'draft',
    body: match[2].trim(),
  }
}

// Only posts marked `status: published` are ever rendered. Drafts stay in the repo for review.
export function publishedPosts(): Post[] {
  if (!fs.existsSync(dir)) return []
  return fs
    .readdirSync(dir)
    .filter((f) => f.endsWith('.md'))
    .map(parse)
    .filter((p): p is Post => p !== null && p.status === 'published' && p.date <= new Date().toISOString().slice(0, 10))
    .sort((a, b) => (a.date < b.date ? 1 : -1))
}

export function postBySlug(slug: string): Post | undefined {
  return publishedPosts().find((p) => p.slug === slug)
}
