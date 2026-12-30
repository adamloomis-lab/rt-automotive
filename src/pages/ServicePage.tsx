import { Link } from 'wouter'
import { services } from '../data/site'
import { Request, ServiceList } from '../components/Sections'
import { Btn, CallBtn, Photo, Quote } from '../components/Ui'
import NotFound from './NotFound'

export default function ServicePage({ slug }: { slug: string }) {
  const s = services.find((x) => x.slug === slug)
  if (!s) return <NotFound />
  const geared = s.slug.startsWith('transmission')
  return (
    <>
      <section className={`top${geared ? ' top-geared' : ''}`}>
        {geared && <img className="top-gear" src="/images/gears.webp" srcSet="/images/gears-sm.webp 640w, /images/gears.webp 1200w" sizes="50vw" width={1200} height={1200} alt="" />}
        <div className="wrap">
          <nav aria-label="Breadcrumb" className="crumb"><Link href="/services">Services</Link> <span aria-hidden="true">/</span> <span aria-current="page">{s.title}</span></nav>
          <h1>{s.h1}</h1>
          <p className="lede">{s.lede}</p>
          <div className="btns"><CallBtn kind="white" /><Btn href="#request" kind="line">Send a request</Btn></div>
        </div>
      </section>
      <div className={`wrap detail${s.image ? ' has-photo' : ''}`}>
        <section className="detail-signs" aria-labelledby="signs-h">
          <h2 id="signs-h">Bring it in if you notice</h2>
          <ul>{s.signs.map((x) => <li key={x}>{x}</li>)}</ul>
        </section>
        <section className="detail-work" aria-labelledby="work-h">
          <h2 id="work-h">What we do</h2>
          <ul>{s.work.map((x) => <li key={x}>{x}</li>)}</ul>
        </section>
        {s.image && <div className="detail-photo"><Photo {...s.image} /></div>}
        <section className="detail-good" aria-labelledby="good-h">
          <h2 id="good-h">{s.good.q}</h2>
          <p>{s.good.a}</p>
          <Quote by={`${s.by}, Google review`}>{s.quote}</Quote>
        </section>
      </div>
      <Request />
      <ServiceList skip={s.slug} title="Other work we do" />
    </>
  )
}
