import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import { site, type Locale } from '@/data/studio'

export function Footer({ locale }: { locale: Locale }) {
  return (
    <footer className="site-footer">
      <div className="shell">
        <div className="footer-top">
          <p>
            {locale === 'id' ? 'Teknologi yang mengikuti bisnis Anda' : 'Software built around your business'}
          </p>
          <a href={'mailto:' + site.email}>
            {locale === 'id' ? 'Sapa lewat email' : 'Say hello by email'} <ArrowUpRight size={18} />
          </a>
        </div>
        <Link className="footer-wordmark" href={'/' + locale} aria-label="Lanss home">
          lanss<span>↗</span>
        </Link>
        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} Lanss · Indonesia / Remote</span>
          <div>
            <Link href={'/' + locale + '/privacy'}>{locale === 'id' ? 'Privasi' : 'Privacy'}</Link>
            <a href={site.github}>GitHub ↗</a>
            <a href={site.linkedin}>LinkedIn ↗</a>
          </div>
          <span>{locale === 'id' ? 'Dijalankan langsung oleh Alan' : 'Founded & operated by Alan'}</span>
        </div>
      </div>
    </footer>
  )
}
