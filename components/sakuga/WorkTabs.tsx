'use client'

import Script from 'next/script'
import Link from 'next/link'
import { useEffect, useRef, useState } from 'react'
import Image from 'next/image'
import { motion } from 'motion/react'
import { ArrowUpRight } from 'lucide-react'
import type { WorkProject } from '@/data/work'
import type { Locale } from '@/data/studio'

// Project switcher built on <sakuga-tabs> (MIT, public/sakuga-vfx/tabs.js, unmodified).
// All panels are in the HTML; tabs only choose which one is visible.
export function WorkTabs({ projects, locale }: { projects: WorkProject[]; locale: Locale }) {
  const [index, setIndex] = useState(0)
  const ref = useRef<HTMLElement>(null)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const on = (e: Event) => setIndex((e as CustomEvent<{ index: number }>).detail.index)
    el.addEventListener('change', on)
    return () => el.removeEventListener('change', on)
  }, [])
  const t =
    locale === 'id'
      ? { role: 'Peran saya', why: 'Keputusan utama', proof: 'Bukti', open: 'Baca studi kasus', label: 'Pilih proyek' }
      : { role: 'My part', why: 'Key decision', proof: 'Evidence', open: 'Read the case study', label: 'Choose a project' }
  return (
    <div className="wt">
      <Script src="/sakuga-vfx/tabs.js" strategy="lazyOnload" />
      <div className="wt-bar">
        <sakuga-tabs ref={ref} label={t.label}>
          {projects.map((p) => (
            <option key={p.slug} value={p.slug}>
              {p.title}
            </option>
          ))}
        </sakuga-tabs>
      </div>
      <p className="wt-hint" aria-hidden="true">{locale === 'id' ? 'Geser untuk proyek lain →' : 'Swipe for more projects →'}</p>
      {projects.map((p, i) => (
        <motion.article
          key={p.slug + (i === index ? '-on' : '')}
          initial={i === index && index !== 0 ? { opacity: 0, y: 14 } : false}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35 }}
          className="wt-panel"
          role="tabpanel"
          aria-label={p.title}
          hidden={i !== index}
          data-first={i === 0 ? 'true' : undefined}
        >
          <div className="wt-text">
            <p className="chips">
              <span className="chip">{p.kind[locale]}</span>
              <span className="chip ghost">{p.category[locale]}</span>
            </p>
            <h3>{p.title}</h3>
            <p className="wt-sum">{p.summary[locale]}</p>
            <dl>
              <dt>{t.role}</dt>
              <dd>{p.contribution[0][locale]}</dd>
              <dt>{t.why}</dt>
              <dd>
                <strong>{p.decisions[0].title[locale]}.</strong> {p.decisions[0].body[locale]}
              </dd>
              <dt>{t.proof}</dt>
              <dd>{p.evidence[0][locale]}</dd>
            </dl>
            <Link className="pill-link" href={'/' + locale + '/work/' + p.slug}>
              {t.open} <ArrowUpRight size={16} aria-hidden="true" />
            </Link>
          </div>
          {p.image && (
            <div className="wt-shot">
              <Image src={p.image.src} width={p.image.width} height={p.image.height} alt={p.image.alt[locale]} sizes="(max-width: 860px) 100vw, 45vw" />
            </div>
          )}
        </motion.article>
      ))}
    </div>
  )
}
