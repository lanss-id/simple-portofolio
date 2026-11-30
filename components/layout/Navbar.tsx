'use client'

import { Suspense, useState } from 'react'
import Link from 'next/link'
import { usePathname, useSearchParams } from 'next/navigation'
import { ArrowUpRight, Menu, X } from 'lucide-react'
import { AnimatePresence, motion } from 'motion/react'
import type { Locale } from '@/data/studio'
import { SakugaButton, SakugaToggle } from '@/components/sakuga/SakugaButton'

const panel = {
  initial: { clipPath: 'inset(0 0 100% 0)', opacity: 0 },
  animate: { clipPath: 'inset(0 0 0% 0)', opacity: 1, transition: { duration: 0.32, ease: [0.2, 0.8, 0.2, 1] as const, staggerChildren: 0.05, delayChildren: 0.08 } },
  exit: { clipPath: 'inset(0 0 100% 0)', opacity: 0, transition: { duration: 0.22, ease: [0.7, 0, 0.8, 0.2] as const } },
}

const item = {
  initial: { opacity: 0, x: -14, skewX: -8 },
  animate: { opacity: 1, x: 0, skewX: 0 },
}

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
    { path: 'about', label: 'About' },
    { path: 'blog', label: 'Blog' },
    { path: 'cv', label: 'CV' },
  ]
  const close = () => setOpen(false)
  return (
    <header
      className="site-header"
      onKeyDown={(event) => {
        if (open && event.key === 'Escape') {
          setOpen(false)
          event.currentTarget.querySelector<HTMLElement>('[data-menu-toggle] sakuga-button')?.shadowRoot?.querySelector('button')?.focus()
        }
      }}
    >
      <nav className="shell navigation" aria-label={locale === 'id' ? 'Navigasi utama' : 'Main navigation'}>
        <Link className="wordmark" href={'/' + locale} onClick={close} aria-label="Lanss home">
          <span className="logo-mark" aria-hidden="true" />
        </Link>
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
        <span className="nav-cta-vfx">
          <SakugaButton href={'/' + locale + '/consultation'} fxBelow>{locale === 'id' ? 'Ayo ngobrol' : "Let's talk"}</SakugaButton>
        </span>
        <SakugaToggle
          className="menu-toggle"
          expanded={open}
          controls="mobile-navigation"
          onActivate={() => setOpen((v) => !v)}
          label={
            open
              ? locale === 'id'
                ? 'Tutup menu'
                : 'Close menu'
              : locale === 'id'
                ? 'Buka menu'
                : 'Open menu'
          }
        >
          {open ? (locale === 'id' ? 'Tutup' : 'Close') : 'Menu'}
        </SakugaToggle>
      </nav>
      <AnimatePresence>
      {open && (
        <motion.nav
          id="mobile-navigation"
          variants={panel}
          initial="initial"
          animate="animate"
          exit="exit"
          className="mobile-links shell"
          aria-label={locale === 'id' ? 'Navigasi seluler' : 'Mobile navigation'}
        >
          {links.map((link) => (
            <motion.div variants={item} key={link.path}><Link href={'/' + locale + '/' + link.path} onClick={close}>
              {link.label}
              <ArrowUpRight size={20} />
            </Link></motion.div>
          ))}
          <motion.div variants={item} className="mobile-cta">
            <SakugaButton href={'/' + locale + '/consultation'} onNavigate={close}>
              {locale === 'id' ? 'Ayo ngobrol' : "Let's talk"}
            </SakugaButton>
          </motion.div>
        </motion.nav>
      )}
      </AnimatePresence>
    </header>
  )
}
