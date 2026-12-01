import type { ReactNode } from 'react'
import Link from 'next/link'
import type { Post } from '@/lib/blog'

const GH = 'M12 2a10 10 0 0 0-3.2 19.5c.5.1.7-.2.7-.5v-1.8c-2.8.6-3.4-1.2-3.4-1.2-.5-1.2-1.1-1.5-1.1-1.5-.9-.6.1-.6.1-.6 1 .1 1.5 1 1.5 1 .9 1.5 2.4 1.1 3 .8.1-.7.4-1.1.6-1.4-2.2-.3-4.6-1.1-4.6-5 0-1.1.4-2 1-2.7-.1-.3-.4-1.3.1-2.7 0 0 .8-.3 2.8 1a9.500 9.500 0 0 1 5 0c1.900-1.300 2.800-1 2.800-1 .5 1.400.2 2.400.1 2.700.6.7 1 1.600 1 2.700 0 3.900-2.400 4.700-4.600 5 .4.300.7.900.7 1.900v2.800c0 .3.2.6.7.5A10 10 0 0 0 12 2Z'
const LI = 'M4.5 3a2 2 0 1 1 0 4 2 2 0 0 1 0-4ZM3 9h3v12H3V9Zm6 0h2.9v1.7c.5-.9 1.7-2 3.5-2 3.4 0 4.1 2.200 4.100 5.100V21h-3v-6.300c0-1.500 0-3.300-2-3.300s-2.400 1.600-2.400 3.200V21H9V9Z'

export function BlogChrome({ locale, children, path }: { locale: string; children: ReactNode; path: string }) {
  const id = locale !== 'en'
  const other = id ? 'en' : 'id'
  const nav = id
    ? [['Karya', '#work'], ['Tentang', '#about'], ['Blog', ''], ['Kontak', '#contact']]
    : [['Work', '#work'], ['About', '#about'], ['Blog', ''], ['Contact', '#contact']]
  return (
    <div className="bpage">
      <div className="navwrap">
        <nav className="pillnav" aria-label="Main">
          {nav.map(([label, hash]) => (
            <Link key={label} href={hash ? `/${locale}${hash}` : `/${locale}/blog`} className={hash ? '' : 'on bon'}>
              {label}
            </Link>
          ))}
        </nav>
      </div>
      <div className="wrap">
        <header className="site-head">
          <Link className="mark" href={`/${locale}`} aria-label="Lanss">
            <span className="mk m1">l</span><span className="mk m2">s</span><span className="mk-dot" />
          </Link>
          <div className="ibtns">
            <Link className="lang" href={`/${other}${path}`} aria-label="Language">{other.toUpperCase()}</Link>
            <a className="ibtn" href="https://github.com/lanss-id" target="_blank" rel="noopener" aria-label="GitHub"><svg viewBox="0 0 24 24" fill="currentColor"><path d={GH} /></svg></a>
            <a className="ibtn" href="https://www.linkedin.com/in/lanss-id" target="_blank" rel="noopener" aria-label="LinkedIn"><svg viewBox="0 0 24 24" fill="currentColor"><path d={LI} /></svg></a>
            <a className="ibtn" href="mailto:maulanakayyis354@gmail.com" aria-label="Email"><svg viewBox="0 0 24 24" fill="currentColor"><path d="M3 5h18a1 1 0 0 1 1 1v.4l-10 6.3L2 6.4V6a1 1 0 0 1 1-1Zm19 3.7V18a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V8.7l10 6.3 10-6.3Z" /></svg></a>
          </div>
        </header>
        {children}
        <footer>Lanss · <Link className="ul" href={`/${locale}/privacy`}>{id ? 'Privasi' : 'Privacy'}</Link></footer>
      </div>
    </div>
  )
}

const TINTS = ['20,24,100', '150,45,12', '10,84,34', '28,70,96']
export function BlogCard({ post, locale, i }: { post: Post; locale: string; i: number }) {
  return (
    <Link href={`/${locale}/blog/${post.slug}`} className={`bcard b${i % 4}`} style={{ ['--tint' as string]: TINTS[i % 4] }}>
      <img src={`/redesign/assets/${post.slug}.svg`} alt="" loading="lazy" />
      <span className="bcap">
        <span className="bmeta">{post.date} · {post.tags.slice(0, 2).join(', ')}</span>
        <b>{post.title}</b>
      </span>
    </Link>
  )
}
