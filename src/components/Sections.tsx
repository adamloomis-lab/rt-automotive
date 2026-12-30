import { useEffect, useState } from 'react'
import { Link } from 'wouter'
import { cases, company, ownerLine, rating, realJobs, reviews, services } from '../data/site'
import { Btn, CallBtn, Photo, Quote } from './Ui'
import Hours from './Hours'
import RequestForm from './RequestForm'

export function Cases() {
  return (
    <section className="cases" aria-labelledby="cases-h">
      <div className="wrap cases-head">
        <h2 id="cases-h">What they thought. What it was.</h2>
        <p>Five drivers, in their own words, from our Google reviews.</p>
      </div>
      <ul>
        {cases.map((c) => (
          <li key={c.by} className="case" data-in>
            <p className="case-thought"><span className="sr-only">They thought: </span><s>{c.thought}<i aria-hidden="true"><b>{c.thought}</b></i></s></p>
            <div className="case-was">
              <p className="case-fix"><span className="sr-only">It was: </span>{c.was}</p>
              <Quote by={c.by}>{c.quote}</Quote>
            </div>
          </li>
        ))}
      </ul>
      <div className="wrap owner" data-in>
        <p className="owner-line">{ownerLine}</p>
        <p>The shop’s reply to a customer on Google</p>
      </div>
    </section>
  )
}

export function Rebuilds() {
  return (
    <section className="rebuild" aria-labelledby="rebuild-h">
      <div className="rebuild-photo" data-in>
        <Photo src="lift" alt="A dark SUV up on the blue lift in the R/T shop, with a technician reaching for the front wheel" w={1100} h={1100} sizes="(max-width: 800px) 100vw, 50vw" />
      </div>
      <div className="rebuild-copy">
        <h2 id="rebuild-h">And if it is the transmission?</h2>
        <p className="lede">Then you’re in the right place. We repair, rebuild and replace automatics, manuals and CVTs. You’ll hear the options and the price before we start.</p>
        <ul className="jobs">
          {realJobs.map((j) => (
            <li key={j.job}><b>{j.job}</b><span>“{j.quote}” {j.by}</span></li>
          ))}
        </ul>
        <Btn href="/services/transmission-repair" kind="red">Transmission repair</Btn>
      </div>
    </section>
  )
}

export function ServiceList({ skip, title = 'We fix the rest of it too' }: { skip?: string; title?: string }) {
  return (
    <section className="svc wrap" aria-labelledby="svc-h">
      <h2 id="svc-h">{title}</h2>
      <ul>
        {services.filter((s) => s.slug !== skip).map((s) => (
          <li key={s.slug}>
            <Link href={`/services/${s.slug}`}><span className="svc-name">{s.title}</span><span className="svc-short">{s.short}</span></Link>
          </li>
        ))}
      </ul>
    </section>
  )
}

export function Reviews() {
  const [score, setScore] = useState({ value: rating.value as string, count: rating.count as number })
  useEffect(() => {
    const c = new AbortController()
    fetch(`/api/reviews?id=${company.placeId}`, { signal: c.signal })
      .then((r) => (r.ok ? r.json() : null))
      .then((d) => { if (d?.rating && d?.total) setScore({ value: Number(d.rating).toFixed(1), count: d.total }) })
      .catch(() => {})
    return () => c.abort()
  }, [])
  return (
    <section className="rev" id="reviews" aria-labelledby="rev-h">
      <div className="wrap rev-in">
        <div className="rev-head">
          <h2 id="rev-h">Ask around Wadsworth</h2>
          <p>{score.value} out of 5 from {score.count} Google reviews.</p>
          <Btn href={company.google} kind="white">Read them on Google</Btn>
        </div>
        <ul>
          {reviews.map((r) => <li key={r.by}><Quote by={r.by}>{r.quote}</Quote></li>)}
        </ul>
      </div>
    </section>
  )
}

export function Visit({ map }: { map?: boolean }) {
  const [show, setShow] = useState(false)
  return (
    <section className="visit" aria-labelledby="visit-h">
      <div className="visit-photo">
        {map && show
          ? <iframe title="Map to R/T Automotive and Transmission" src={company.mapsEmbed} referrerPolicy="no-referrer-when-downgrade" />
          : <Photo src="storefront" alt="The gray R/T shop on Main Street with its red, white and black banner: Wadsworth’s first choice for transmission and automotive repair" w={960} h={596} sizes="(max-width: 800px) 100vw, 60vw" />}
      </div>
      <div className="visit-copy">
        <h2 id="visit-h">349 Main Street, Wadsworth</h2>
        <p>Gray building, yellow curb. You’ll see the sign.</p>
        <Hours />
        <div className="btns">
          <Btn href={company.mapsDir} kind="ink">Get directions</Btn>
          {map && !show && <button type="button" className="btn btn-line" onClick={() => setShow(true)}><span className="btn-in">Show the map</span></button>}
        </div>
      </div>
    </section>
  )
}

export function Request({ title = 'Tell us what it’s doing', call = true }: { title?: string; call?: boolean }) {
  return (
    <section className="ask" id="request" aria-labelledby="ask-h">
      <div className="wrap ask-in">
        <div className="ask-copy">
          <h2 id="ask-h">{title}</h2>
          <p className="lede">Have a quote from another shop? Tell us what it says. We’ll take a look.</p>
          {call && <><p>Rather talk? The phone’s right here.</p><CallBtn kind="white" /></>}
          <p className="ask-where">{company.address.street}, Wadsworth<br />Monday to Friday, 9 am to 5 pm</p>
        </div>
        <RequestForm />
      </div>
    </section>
  )
}
