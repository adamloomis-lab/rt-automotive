import { useEffect, useRef, useState, type FormEvent } from 'react'
import { company, formServices, symptoms } from '../data/site'
import { CallBtn } from './Ui'

// Posts to Netlify Forms. The form name and field names feed the shop's email and the hub, so leave them alone.
export default function RequestForm() {
  const [status, setStatus] = useState<'idle' | 'sending' | 'ok' | 'error'>('idle')
  const [service, setService] = useState('')
  const [message, setMessage] = useState('')
  const [first, setFirst] = useState('')
  const done = useRef<HTMLHeadingElement>(null)

  useEffect(() => {
    const s = symptoms.find((x) => x.id === new URLSearchParams(location.search).get('symptom'))
    if (s) { setService(s.service); setMessage(s.message) }
  }, [])
  useEffect(() => { if (status === 'ok') done.current?.focus() }, [status])

  async function send(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const data = new FormData(e.currentTarget)
    setFirst(String(data.get('name') ?? '').trim().split(/\s+/)[0].slice(0, 24))
    setStatus('sending')
    try {
      const res = await fetch('/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: new URLSearchParams([...data.entries()].map(([k, v]) => [k, String(v)])).toString(),
      })
      setStatus(res.ok ? 'ok' : 'error')
    } catch { setStatus('error') }
  }

  if (status === 'ok') {
    return (
      <div className="form form-ok">
        <h3 ref={done} tabIndex={-1}>Got it{first ? `, ${first}` : ''}.</h3>
        <p>We’ll get back to you during shop hours, Monday to Friday, 9 to 5. Need to talk sooner?</p>
        <CallBtn />
      </div>
    )
  }

  return (
    <form name="service-request" method="POST" data-netlify="true" netlify-honeypot="bot-field" className="form" onSubmit={send}>
      <input type="hidden" name="form-name" value="service-request" />
      <p hidden><label>Leave this empty: <input name="bot-field" tabIndex={-1} autoComplete="off" /></label></p>
      <fieldset className="chips">
        <legend>What do you need?</legend>
        {formServices.map((s) => (
          <label key={s.value}>
            <input type="radio" name="service" value={s.value} required checked={service === s.value} onChange={() => setService(s.value)} />
            <span>{s.label}</span>
          </label>
        ))}
      </fieldset>
      <label className="field wide">What’s it doing?
        <textarea name="message" rows={3} required value={message} onChange={(e) => setMessage(e.target.value)} />
      </label>
      <label className="field wide">Year, make and model <span>(optional)</span>
        <input name="vehicle" type="text" placeholder="2014 Jeep Wrangler" />
      </label>
      <label className="field">Your name
        <input name="name" type="text" required autoComplete="name" />
      </label>
      <label className="field">Phone
        <input name="phone" type="tel" required autoComplete="tel" inputMode="tel" />
      </label>
      <label className="field wide">Email <span>(optional)</span>
        <input name="email" type="email" autoComplete="email" />
      </label>
      <div className="wide form-end">
        <button type="submit" className="btn btn-red" disabled={status === 'sending'}>
          <span className="btn-in">{status === 'sending' ? 'Sending' : 'Send it to the shop'}</span>
        </button>
        <p className="small">This is a request, not a booked time. We’ll call you back.</p>
      </div>
      <p className="wide form-err" role="alert">
        {status === 'error' && <>That didn’t go through. Please call us at <a href={company.phoneHref}>{company.phone}</a>.</>}
      </p>
    </form>
  )
}

