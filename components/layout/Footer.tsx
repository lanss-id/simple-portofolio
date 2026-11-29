import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import { ClosingSpotlight } from './ClosingSpotlight'
import { site, type Locale } from '@/data/studio'

export function Footer({ locale }: { locale: Locale }) {
  return (
    <>
    <ClosingSpotlight locale={locale} />
    <footer className="site-footer shell">
      <div className="footer-top">
        <Link className="wordmark" href={'/' + locale} aria-label="Lanss home">
          <span className="logo-mark" aria-hidden="true" />
        </Link>
        <a className="footer-email" href={'mailto:' + site.email}>
          {site.email}
          <ArrowUpRight size={16} aria-hidden="true" />
        </a>
      </div>
      <div className="footer-bottom">
        <span>© {new Date().getFullYear()} Lanss</span>
        <span>{locale === 'id' ? 'Alan, full-stack engineer' : 'Alan, full-stack engineer'}</span>
        <div>
          <a href={site.github}>GitHub</a>
          <a href={site.linkedin}>LinkedIn</a>
          <Link href={'/' + locale + '/privacy'}>{locale === 'id' ? 'Privasi' : 'Privacy'}</Link>
        </div>
      </div>
    </footer>
    </>
  )
}
