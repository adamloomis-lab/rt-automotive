import { Link } from 'wouter'
import { company, services } from '../data/site'

export default function Footer() {
  return (
    <footer className="foot">
      <div className="wrap foot-in">
        <div className="foot-brand">
          <img src="/images/logo.webp" srcSet="/images/logo-sm.webp 300w, /images/logo.webp 520w" sizes="240px" width={520} height={204} alt="R/T Automotive and Transmission LLC" loading="lazy" />
          <p>{company.tagline}</p>
          <ul className="social">
            <li>
              <a href={company.facebook} target="_blank" rel="noopener noreferrer" aria-label="R/T Automotive on Facebook (opens in a new tab)">
                <svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor" aria-hidden="true"><path d="M13.700 21v-8h2.700l.4-3.200h-3.100v-2c0-.9.300-1.500 1.600-1.500h1.600V3.500c-.3 0-1.300-.1-2.400-.1-2.400 0-4 1.500-4 4.100v2.300H7.800V13h2.700v8h3.200Z" /></svg>
              </a>
            </li>
            <li>
              <a href={company.google} target="_blank" rel="noopener noreferrer" aria-label="R/T Automotive on Google Maps (opens in a new tab)">
                <svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor" aria-hidden="true"><path fillRule="evenodd" d="M12 2a7.500 7.500 0 0 0-7.500 7.500C4.500 15 12 22 12 22s7.500-7 7.500-12.500A7.500 7.500 0 0 0 12 2Zm0 10.300a2.800 2.800 0 1 1 0-5.600 2.800 2.800 0 0 1 0 5.600Z" /></svg>
              </a>
            </li>
          </ul>
        </div>
        <nav aria-label="Services">
          <p className="foot-h">Services</p>
          <ul>{services.map((s) => <li key={s.slug}><Link href={`/services/${s.slug}`}>{s.title}</Link></li>)}</ul>
        </nav>
        <nav aria-label="Site">
          <p className="foot-h">Site</p>
          <ul>
            <li><Link href="/">Home</Link></li>
            <li><Link href="/services">All services</Link></li>
            <li><Link href="/about">The shop</Link></li>
            <li><Link href="/contact">Contact</Link></li>
          </ul>
        </nav>
        <div>
          <p className="foot-h">Visit</p>
          <address>
            <a href={company.mapsDir} target="_blank" rel="noopener noreferrer">{company.address.street}<br />Wadsworth, OH {company.address.zip}</a>
            <a href={company.phoneHref}>{company.phone}</a>
          </address>
          <p>Monday to Friday, 9 am to 5 pm<br />Closed Saturday and Sunday</p>
        </div>
      </div>
      <div className="wrap foot-end">
        <p>© {new Date().getFullYear()} {company.legalName}</p>
        <ul>
          <li><Link href="/privacy">Privacy</Link></li>
          <li><Link href="/terms">Terms</Link></li>
          <li><Link href="/accessibility">Accessibility</Link></li>
        </ul>
        <p>Website by <a href="https://adamloomismarketing.com" target="_blank" rel="noopener noreferrer">Adam Loomis Marketing</a></p>
      </div>
    </footer>
  )
}
