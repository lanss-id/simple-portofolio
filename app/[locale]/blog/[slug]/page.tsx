import { notFound } from 'next/navigation'
import { Markdown } from '@/components/studio/Markdown'
import { publishedPosts, postBySlug } from '@/lib/blog'
import { locales } from '@/data/studio'
import { pageLocale, pageMetadata } from '@/lib/site'

type Props = { params: Promise<{ locale: string; slug: string }> }

export function generateStaticParams() {
  return locales.flatMap((locale) => publishedPosts().map((p) => ({ locale, slug: p.slug })))
}

export async function generateMetadata({ params }: Props) {
  const locale = await pageLocale(params)
  const post = postBySlug((await params).slug)
  if (!post) notFound()
  return pageMetadata(locale, '/blog/' + post.slug, post.title, post.summary)
}

export default async function Post({ params }: Props) {
  const locale = await pageLocale(params)
  const post = postBySlug((await params).slug)
  if (!post) notFound()
  return (
    <main id="main">
      {post.cover && (
        <div className="shell blog-banner" aria-hidden="true">
          <img src={post.cover} alt="" />
        </div>
      )}
      <article className="shell" style={{ maxWidth: 780, paddingBlock: '36px 96px' }}>
        <p className="eyebrow">
          {post.date} · {post.tags.join(', ')}
        </p>
        <h1 style={{ fontSize: 'clamp(2rem, 5vw, 3.4rem)', lineHeight: 1.05 }}>{post.title}</h1>
        <p style={{ color: 'var(--muted)' }}>{post.summary}</p>
        <Markdown source={post.body} />
        <p className="field-help">{locale === 'id' ? 'Ditulis oleh Alan' : 'Written by Alan'}</p>
      </article>
    </main>
  )
}
