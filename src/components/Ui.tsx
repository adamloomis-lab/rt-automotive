import type { ReactNode } from 'react'
import { Link } from 'wouter'
import { company } from '../data/site'

type BtnProps = { href: string; kind?: 'red' | 'white' | 'ink' | 'line'; children: ReactNode; onClick?: () => void; label?: string }

// Buttons lean like the logo, and fill along the slash on hover.
export function Btn({ href, kind = 'red', children, onClick, label }: BtnProps) {
  const inside = <span className="btn-in">{children}</span>
  const cls = `btn btn-${kind}`
  if (/^(tel:|https?:|#)/.test(href)) {
    const ext = href.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {}
    return <a href={href} className={cls} onClick={onClick} aria-label={label} {...ext}>{inside}</a>
  }
  return <Link href={href} className={cls} onClick={onClick} aria-label={label}>{inside}</Link>
}

export const CallBtn = ({ kind = 'red' as BtnProps['kind'] }) => (
  <Btn href={company.phoneHref} kind={kind}><PhoneIcon /> Call {company.phone}</Btn>
)

export const PhoneIcon = () => (
  <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" fill="currentColor"><path d="M6.6 2.8 9.4 2l2 5-2.3 1.8a13 13 0 0 0 6 6L17 12.500l5 2-.8 2.900c-.5 2-2.200 3.400-4.300 3.100C9.700 19.400 4.600 14.300 3.500 7.100c-.300-2.100 1.100-3.800 3.100-4.300Z" /></svg>
)

export function Photo({ src, alt, w, h, sizes = '(max-width: 800px) 92vw, 46vw', eager }: { src: string; alt: string; w: number; h: number; sizes?: string; eager?: boolean }) {
  return (
    <img
      src={`/images/${src}.webp`}
      srcSet={`/images/${src}-sm.webp ${Math.round(w * 0.55)}w, /images/${src}.webp ${w}w`}
      sizes={sizes} width={w} height={h} alt={alt} loading={eager ? 'eager' : 'lazy'} decoding="async"
    />
  )
}

export function Quote({ children, by }: { children: ReactNode; by: string }) {
  return (
    <figure className="quote">
      <blockquote>“{children}”</blockquote>
      <figcaption>{by}</figcaption>
    </figure>
  )
}
