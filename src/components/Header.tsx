import { useEffect, useRef, useState } from 'react'
import { Link, useLocation } from 'wouter'
import { company } from '../data/site'
import { Btn, PhoneIcon } from './Ui'

const links = [
  { href: '/services', text: 'Services' },
  { href: '/about', text: 'The shop' },
  { href: '/contact', text: 'Contact' },
]

export default function Header() {
  const [location] = useLocation()
  const [open, setOpen] = useState(false)
  const box = useRef<HTMLDialogElement>(null)
  const isHere = (href: string) => location === href || location.startsWith(`${href}/`)

  useEffect(() => setOpen(false), [location])
  useEffect(() => {
    const d = box.current
    if (!d) return
    if (open && !d.open) d.showModal()
    if (!open && d.open) d.close()
    document.documentElement.classList.toggle('menu-open', open)
  }, [open])

  return (
    <header className="head">
      <div className="wrap head-in">
        <Link href="/" className="head-logo" aria-label="R/T Automotive and Transmission, home">
          <img src="/images/logo.webp" srcSet="/images/logo-sm.webp 300w, /images/logo.webp 520w" sizes="140px" width={520} height={204} alt="" />
        </Link>
        <nav className="head-nav" aria-label="Main">
          {links.map((l) => (
            <Link key={l.href} href={l.href} aria-current={isHere(l.href) ? 'page' : undefined}><span>{l.text}</span></Link>
          ))}
        </nav>
        <Btn href={company.phoneHref} kind="ink" label={`Call ${company.phone}`}><PhoneIcon /> <span className="head-num">{company.phone}</span><span className="head-call">Call</span></Btn>
        <button type="button" className="menu-btn" aria-expanded={open} aria-controls="menu" onClick={() => setOpen(true)}>Menu</button>
      </div>
      <dialog id="menu" ref={box} className="menu" aria-label="Menu" onClose={() => setOpen(false)}>
        <button type="button" className="menu-btn menu-close" onClick={() => setOpen(false)}>Close</button>
        <nav aria-label="Menu">
          {[{ href: '/', text: 'Home' }, ...links].map((l) => (
            <Link key={l.href} href={l.href} aria-current={location === l.href ? 'page' : undefined} onClick={() => setOpen(false)}>{l.text}</Link>
          ))}
        </nav>
        <div className="menu-foot">
          <Btn href={company.phoneHref} kind="white"><PhoneIcon /> Call {company.phone}</Btn>
          <p>{company.addressOneLine}<br />Monday to Friday, 9 am to 5 pm</p>
        </div>
      </dialog>
    </header>
  )
}
