'use client'

import { Suspense, useState } from 'react'
import Link from 'next/link'
import { usePathname, useSearchParams } from 'next/navigation'
import { ArrowUpRight, Menu, X } from 'lucide-react'
import type { Locale } from '@/data/studio'

type LocaleLinkProps = { locale: Locale; href: string; onClick: () => void }

function LocaleLink({ locale, href, onClick }: LocaleLinkProps) {
  const other = locale === 'id' ? 'en' : 'id'
  return (
    <Link
      className="locale-switch"
      href={href}
      hrefLang={other}
      lang={other}
      onClick={onClick}
      aria-label={locale === 'id' ? 'Switch to English' : 'Ganti ke Bahasa Indonesia'}
    >
      {other.toUpperCase()} <span>↗</span>
    </Link>
  )
}

function LocaleSwitch(props: LocaleLinkProps) {
  const search = useSearchParams().toString()
  return <LocaleLink {...props} href={props.href + (search ? '?' + search : '')} />
}

export function Navbar({ locale }: { locale: Locale }) {
  const [open, setOpen] = useState(false)
  const pathname = usePathname()
  const other = locale === 'id' ? 'en' : 'id'
  const alternate = '/' + other + pathname.slice(3)
  const links = [
    { path: 'services', label: locale === 'id' ? 'Layanan' : 'Services' },
    { path: 'work', label: locale === 'id' ? 'Karya' : 'Work' },
    { path: 'about', label: 'Studio' },
  ]
  const close = () => setOpen(false)
  return (
    <header className="site-header">
      <nav className="shell navigation" aria-label={locale === 'id' ? 'Navigasi utama' : 'Main navigation'}>
        <Link className="wordmark" href={'/' + locale} onClick={close} aria-label="Lanss home">
          lanss<span>↗</span>
        </Link>
        <span className="nav-caption">
          Independent
          <br />
          technology studio
        </span>
        <div className="desktop-links">
          {links.map((link) => (
            <Link
              key={link.path}
              aria-current={pathname.includes('/' + link.path) ? 'page' : undefined}
              href={'/' + locale + '/' + link.path}
            >
              {link.label}
            </Link>
          ))}
        </div>
        <Suspense fallback={<LocaleLink locale={locale} href={alternate} onClick={close} />}>
          <LocaleSwitch locale={locale} href={alternate} onClick={close} />
        </Suspense>
        <Link className="nav-cta" href={'/' + locale + '/consultation'}>
          {locale === 'id' ? 'Diskusi proyek' : 'Discuss a project'} <ArrowUpRight size={17} />
        </Link>
        <button
          className="menu-toggle"
          type="button"
          aria-expanded={open}
          aria-controls="mobile-navigation"
          aria-label={
            open
              ? locale === 'id'
                ? 'Tutup menu'
                : 'Close menu'
              : locale === 'id'
                ? 'Buka menu'
                : 'Open menu'
          }
          onClick={() => setOpen(!open)}
        >
          {open ? <X /> : <Menu />}
        </button>
      </nav>
      {open && (
        <nav
          id="mobile-navigation"
          className="mobile-links shell"
          aria-label={locale === 'id' ? 'Navigasi seluler' : 'Mobile navigation'}
          onKeyDown={(event) => {
            if (event.key === 'Escape') {
              setOpen(false)
              document.querySelector<HTMLButtonElement>('.menu-toggle')?.focus()
            }
          }}
        >
          {links.map((link) => (
            <Link key={link.path} href={'/' + locale + '/' + link.path} onClick={close}>
              {link.label}
              <ArrowUpRight size={20} />
            </Link>
          ))}
          <Link href={'/' + locale + '/consultation'} onClick={close}>
            {locale === 'id' ? 'Diskusi proyek' : 'Discuss a project'}
            <ArrowUpRight size={20} />
          </Link>
        </nav>
      )}
    </header>
  )
}
