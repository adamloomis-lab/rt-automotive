import { useEffect, useState } from 'react'
import { Link, useLocation } from 'wouter'
import { company } from '../data/site'
import { PhoneIcon } from './Ui'

// Phone-only bar. Shows after the first screen, and steps aside while the request form is in view.
export function CallBar() {
  const [on, setOn] = useState(false)
  const [location] = useLocation()
  useEffect(() => {
    let raf = 0
    const read = () => {
      raf = 0
      const f = document.getElementById('request')?.getBoundingClientRect()
      const busy = !!f && f.top < innerHeight * 0.8 && f.bottom > 0
      setOn(scrollY > innerHeight * 0.9 && !busy)
    }
    const ask = () => { raf ||= requestAnimationFrame(read) }
    read()
    addEventListener('scroll', ask, { passive: true })
    return () => { removeEventListener('scroll', ask); cancelAnimationFrame(raf) }
  }, [location])
  return (
    <nav aria-label="Quick contact" className={`bar${on ? ' on' : ''}`} inert={!on}>
      <a href={company.phoneHref}><PhoneIcon /> Call the shop</a>
      <Link href="/contact#request">Send a request</Link>
    </nav>
  )
}

const KEY = 'cookie-consent'
function track() {
  if (document.querySelector('script[data-track]') || !location.hostname.endsWith('rtwadsworth.com')) return
  const s = document.createElement('script')
  s.src = 'https://simplyvisible.online/track.js'
  s.defer = true
  s.dataset.track = ''
  document.body.append(s)
}

// Umami is added to every page by Netlify, not by this code. This is its own off switch.
function stopUmami() { try { localStorage.setItem('umami.disabled', '1') } catch { /* private mode */ } }

// Visitor counting (Simply Visible and Umami) runs unless the visitor says no.
export function CookieBanner() {
  const [show, setShow] = useState(false)
  useEffect(() => {
    let said: string | null = null
    try { said = localStorage.getItem(KEY) } catch { /* private mode */ }
    if (said === 'declined') stopUmami()
    else track()
    if (said) return
    const t = setTimeout(() => setShow(true), 2500)
    return () => clearTimeout(t)
  }, [])
  if (!show) return null
  const say = (v: 'accepted' | 'declined') => {
    try { localStorage.setItem(KEY, v) } catch { /* private mode */ }
    if (v === 'declined') stopUmami()
    setShow(false)
  }
  return (
    <div className="cookie" role="region" aria-label="Cookies">
      <p>We use cookies to count visits. <Link href="/privacy">Privacy</Link></p>
      <button type="button" onClick={() => say('accepted')}>OK</button>
      <button type="button" onClick={() => say('declined')}>No thanks</button>
    </div>
  )
}
