import { notFound } from 'next/navigation'
import Link from 'next/link'
import { Markdown } from '@/components/studio/Markdown'
import { publishedPosts, postBySlug } from '@/lib/blog'
import { locales } from '@/data/studio'
import { pageLocale, pageMetadata } from '@/lib/site'
import { BlogChrome, BlogCard } from '../../../BlogChrome'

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
  const id = locale === 'id'
  const more = publishedPosts().filter((p) => p.slug !== post.slug)
  return (
    <BlogChrome locale={locale} path={'/blog/' + post.slug}>
      <main id="main" className="bmain bpost">
        <Link className="bback" href={`/${locale}/blog`}>{id ? '\u2190 Semua tulisan' : '\u2190 All posts'}</Link>
        <div className="bhero">
          <img src={`/redesign/assets/${post.slug}.svg`} alt="" />
        </div>
        <article className="barticle">
          <p className="bmeta2">{post.date} · {post.tags.join(', ')}</p>
          <h1 className="bh1">{post.title}</h1>
          <p className="blead">{post.summary}</p>
          <Markdown source={post.body} />
          <p className="bby">{id ? 'Ditulis oleh Alan' : 'Written by Alan'}</p>
        </article>
        {more.length > 0 && (
          <>
            <h2 className="bmore">{id ? 'Tulisan lain' : 'More posts'}</h2>
            <div className="bgrid">
              {more.map((p, i) => (
                <BlogCard key={p.slug} post={p} locale={locale} i={i + 1} />
              ))}
            </div>
          </>
        )}
      </main>
    </BlogChrome>
  )
}
