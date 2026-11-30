import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import { publishedPosts } from '@/lib/blog'
import { pageLocale, pageMetadata } from '@/lib/site'

type Props = { params: Promise<{ locale: string }> }

export async function generateMetadata({ params }: Props) {
  const locale = await pageLocale(params)
  return pageMetadata(
    locale,
    '/blog',
    'Blog',
    locale === 'id'
      ? 'Catatan tentang AI, infrastruktur, dan pengembangan software'
      : 'Notes on AI, infrastructure, and software development',
  )
}

export default async function Blog({ params }: Props) {
  const locale = await pageLocale(params)
  const posts = publishedPosts()
  return (
    <main id="main">
      <header className="page-intro shell">
        <p className="eyebrow">Blog</p>
        <h1>{locale === 'id' ? 'Catatan kerja' : 'Working notes'}</h1>
        <p>
          {locale === 'id'
            ? 'AI, infrastruktur, dan pengembangan software. Artikel ditulis dalam bahasa Inggris'
            : 'AI, infrastructure, and software development'}
        </p>
      </header>
      <div className="shell n-ledger" style={{ paddingBottom: 72 }}>
        {posts.length === 0 && (
          <p>{locale === 'id' ? 'Belum ada artikel yang terbit' : 'No posts published yet'}</p>
        )}
        {posts.map((post) => (
          <Link key={post.slug} href={'/' + locale + '/blog/' + post.slug}>
            {post.cover && (
              <span className="blog-card-cover" aria-hidden="true">
                <img src={post.cover} alt="" />
              </span>
            )}
            <span className="no">{post.date}</span>
            <h3>{post.title}</h3>
            <p>{post.summary}</p>
            <span className="n-tag">{post.tags[0] || 'note'}</span>
            <ArrowUpRight size={20} aria-hidden="true" />
          </Link>
        ))}
      </div>
    </main>
  )
}
