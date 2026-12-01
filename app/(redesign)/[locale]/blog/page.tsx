import { publishedPosts } from '@/lib/blog'
import { pageLocale, pageMetadata } from '@/lib/site'
import { BlogChrome, BlogCard } from '../../BlogChrome'

type Props = { params: Promise<{ locale: string }> }

export async function generateMetadata({ params }: Props) {
  const locale = await pageLocale(params)
  return pageMetadata(
    locale,
    '/blog',
    'Blog',
    locale === 'id'
      ? 'Catatan soal AI, infrastruktur, dan software development'
      : 'Notes on AI, infrastructure, and software development',
  )
}

export default async function Blog({ params }: Props) {
  const locale = await pageLocale(params)
  const posts = publishedPosts()
  const id = locale === 'id'
  return (
    <BlogChrome locale={locale} path="/blog">
      <main id="main" className="bmain">
        <h1 className="bh1">{id ? 'Catatan kerja' : 'Working notes'}</h1>
        <p className="blead">
          {id
            ? 'AI, infrastruktur, dan software development. Artikelnya ditulis dalam bahasa Inggris'
            : 'AI, infrastructure, and software development'}
        </p>
        {posts.length === 0 && <p>{id ? 'Belum ada artikel yang terbit' : 'No posts published yet'}</p>}
        <div className="bgrid">
          {posts.map((post, i) => (
            <BlogCard key={post.slug} post={post} locale={locale} i={i} />
          ))}
        </div>
      </main>
    </BlogChrome>
  )
}
