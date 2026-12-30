import { useEffect, useLayoutEffect, useRef } from 'react'
import { flushSync } from 'react-dom'
import { Route, Switch, Router, useLocation, type AroundNavHandler } from 'wouter'
import Seo from './components/Seo'
import Header from './components/Header'
import Footer from './components/Footer'
import { CallBar, CookieBanner } from './components/Extras'
import { watchReveals } from './lib/reveal'
import Home from './pages/Home'
import Services from './pages/Services'
import ServicePage from './pages/ServicePage'
import About from './pages/About'
import Contact from './pages/Contact'
import Privacy from './pages/Privacy'
import Terms from './pages/Terms'
import Accessibility from './pages/Accessibility'
import NotFound from './pages/NotFound'

const useIsoLayoutEffect = typeof window === 'undefined' ? useEffect : useLayoutEffect

function Shell() {
  const [location] = useLocation()
  const first = useRef(true)

  useIsoLayoutEffect(() => {
    if (first.current) { first.current = false; return }
    const target = window.location.hash && document.getElementById(window.location.hash.slice(1))
    if (target) target.scrollIntoView({ behavior: 'instant' })
    else window.scrollTo({ top: 0, behavior: 'instant' })
    document.getElementById('main-content')?.focus({ preventScroll: true })
  }, [location])
  useEffect(() => watchReveals(), [location])

  return (
    <>
      <Seo path={location} />
      <a href="#main-content" className="skip">Skip to content</a>
      <Header />
      <main id="main-content" tabIndex={-1}>
        <Switch>
          <Route path="/" component={Home} />
          <Route path="/services" component={Services} />
          <Route path="/services/:slug">{(p) => <ServicePage key={p.slug} slug={p.slug} />}</Route>
          <Route path="/about" component={About} />
          <Route path="/contact" component={Contact} />
          <Route path="/privacy" component={Privacy} />
          <Route path="/terms" component={Terms} />
          <Route path="/accessibility" component={Accessibility} />
          <Route component={NotFound} />
        </Switch>
      </main>
      <Footer />
      <CallBar />
      <CookieBanner />
    </>
  )
}

// Pages change with a wipe along the logo's slash, where the browser can do it.
const aroundNav: AroundNavHandler = (navigate, to, options) => {
  if (!document.startViewTransition || matchMedia('(prefers-reduced-motion: reduce)').matches) { navigate(to, options); return }
  document.startViewTransition(() => flushSync(() => navigate(to, options)))
}

export default function App({ ssrPath }: { readonly ssrPath?: string }) {
  return (
    <Router ssrPath={ssrPath} aroundNav={aroundNav}>
      <Shell />
    </Router>
  )
}
