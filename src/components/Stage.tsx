import { useEffect, useRef, useState } from 'react'
import { company, symptoms, type SymptomId } from '../data/site'
import { Btn, CallBtn, Quote } from './Ui'
import { useOpen } from './Hours'

// The hero and the symptom picker share one gearset. See src/gear.
export default function Stage() {
  const now = useOpen()
  const canvas = useRef<HTMLCanvasElement>(null)
  const stage = useRef<HTMLDivElement>(null)
  const from = useRef<HTMLDivElement>(null)
  const to = useRef<HTMLDivElement>(null)
  const engine = useRef<HTMLSpanElement>(null)
  const wheels = useRef<HTMLSpanElement>(null)
  const [pick, setPick] = useState<SymptomId>('slipping')
  const picked = useRef<SymptomId>(pick)
  picked.current = pick
  const [live, setLive] = useState(false)
  const s = symptoms.find((x) => x.id === pick)!

  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return
    let stop: (() => void) | undefined
    let gone = false
    const run = async () => {
      try {
        const { start } = await import('../gear/start')
        if (gone || !canvas.current || !stage.current || !from.current || !to.current) return
        stop = start({
          canvas: canvas.current, stage: stage.current, from: from.current, to: to.current, still: false,
          symptom: () => picked.current,
          meters: (e, w) => {
            engine.current?.style.setProperty('scale', `${e.toFixed(3)} 1`)
            wheels.current?.style.setProperty('scale', `${w.toFixed(3)} 1`)
          },
          onReady: () => setLive(true),
          onLost: () => setLive(false),
        })
      } catch { /* no 3D on this device: the still picture stays */ }
    }
    // Let the page paint and settle before the 3D arrives.
    const wait = () => { 'requestIdleCallback' in window ? requestIdleCallback(run, { timeout: 1800 }) : setTimeout(run, 500) }
    if (document.readyState === 'complete') wait()
    else addEventListener('load', wait, { once: true })
    return () => { gone = true; removeEventListener('load', wait); stop?.() }
  }, [])

  return (
    <div className={`stage${live ? ' is-live' : ''}`} ref={stage}>
      <canvas ref={canvas} className="stage-gl" aria-hidden="true" />

      <section className="hero" aria-labelledby="hero-h">
        <div className="wrap hero-in">
          <div className="hero-copy">
            <h1 id="hero-h">Maybe it’s not your transmission.</h1>
            <p className="lede">We’re a transmission shop, and we’ll be the first to tell you. We find what’s really wrong, say it in plain words and fix only that.</p>
            <div className="btns">
              <CallBtn kind="white" />
              <Btn href="#symptoms" kind="line">What’s it doing?</Btn>
            </div>
          </div>
          <div className="hero-slot" ref={from} aria-hidden="true">
            <img src="/images/gears.webp" srcSet="/images/gears-sm.webp 640w, /images/gears.webp 1200w" sizes="(max-width: 800px) 100vw, 60vw" width={1200} height={1200} alt="" />
          </div>
          <p className="hero-facts">
            <span>{now}</span>
            <a href={company.mapsDir} target="_blank" rel="noopener noreferrer">{company.address.street}, Wadsworth, Ohio</a>
          </p>
        </div>
      </section>

      <section className="gate" id="symptoms" aria-labelledby="gate-h">
        <div className="wrap gate-in">
          <div className="gate-head">
            <h2 id="gate-h">What’s it doing?</h2>
            <p>Pick the closest one. These are the gears inside an automatic.</p>
          </div>
          <fieldset className="gate-pick">
            <legend className="sr-only">What is your car doing?</legend>
            {symptoms.map((x) => (
              <label key={x.id}>
                <input type="radio" name="symptom" value={x.id} checked={pick === x.id} onChange={() => setPick(x.id)} />
                <span>{x.label}</span>
              </label>
            ))}
          </fieldset>
          <div className="gate-answer" aria-live="polite">
            <div key={s.id} className="gate-swap">
              <h3>{s.title}</h3>
              <p>{live && s.watch && <span aria-hidden="true">{s.watch} </span>}{s.body}</p>
              <p className="could"><b>It could be:</b> {s.could.map((c) => c.toLowerCase()).join(', ')}.</p>
              <Quote by={s.by}>{s.quote}</Quote>
            </div>
            <div className="btns">
              <Btn href={`/contact?symptom=${s.id}#request`} kind="red">Tell the shop</Btn>
              <CallBtn kind="line" />
            </div>
          </div>
          <div className="gate-slot-box">
            <div className="gate-slot" ref={to} aria-hidden="true">
              <img src="/images/gears-front.webp" width={1000} height={1000} alt="" loading="lazy" />
            </div>
            <div className="meters" aria-hidden="true">
              <p>Engine <i><span ref={engine} /></i></p>
              <p>Wheels <i><span ref={wheels} /></i></p>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
