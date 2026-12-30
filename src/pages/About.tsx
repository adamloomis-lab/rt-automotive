import { Request, Visit } from '../components/Sections'
import { Photo } from '../components/Ui'

const steps = [
  { src: 'shop-before', alt: 'The gray building with an empty front window, bare walls inside and a motorcycle parked by the door', w: 960, h: 540, text: 'Empty building, open door.' },
  { src: 'bay-paint', alt: 'The shop bay with its lift wrapped in plastic, a ladder and buckets ready for painting', w: 528, h: 960, text: 'The lift, wrapped up for paint.' },
  { src: 'waiting-room', alt: 'The finished waiting room with chairs and a plant beside the big front window', w: 528, h: 960, text: 'A place to sit.' },
  { src: 'shop-open', alt: 'The finished shop with its sign up, a fresh yellow curb and flowers out front', w: 960, h: 540, text: 'Sign up, curb painted, flowers out.' },
]

export default function About() {
  return (
    <>
      <section className="top">
        <div className="wrap">
          <h1>Doing business the old fashion way</h1>
          <p className="lede">That’s what our old mailer said, right above the word HONEST! It’s still how we work.</p>
        </div>
      </section>
      <section className="story wrap" aria-labelledby="story-h">
        <h2 id="story-h">Family owned, on Main Street</h2>
        <div>
          <p>Reid Henshaw owns the shop. Call, and you may get Reid on the phone. Drop your car off, and Reid and Tony are the names customers bring up most.</p>
          <p>Transmissions are the specialty. But a transmission shop that sells everyone a transmission doesn’t last in a town this size. So we test first, show you what we found and tell you what can wait.</p>
        </div>
      </section>
      <section className="build" aria-labelledby="build-h">
        <h2 id="build-h" className="wrap">We fixed up the shop first</h2>
        <ul className="wrap">
          {steps.map((s) => (
            <li key={s.src} data-in><figure><Photo src={s.src} alt={s.alt} w={s.w} h={s.h} /><figcaption>{s.text}</figcaption></figure></li>
          ))}
        </ul>
      </section>
      <Visit />
      <Request />
    </>
  )
}
