import { faqs } from '../data/site'
import { Request, Visit } from '../components/Sections'
import { CallBtn } from '../components/Ui'

export default function Contact() {
  return (
    <>
      <section className="top">
        <div className="wrap">
          <h1>Call, write or pull in</h1>
          <p className="lede">Calling is quickest. If we’re closed, send the form and we’ll get back to you when we open.</p>
          <CallBtn kind="white" />
        </div>
      </section>
      <Request call={false} />
      <Visit map />
      <section className="faq wrap" aria-labelledby="faq-h">
        <h2 id="faq-h">Good questions</h2>
        <div>
          {faqs.map((f, i) => (
            <details key={f.q} open={i === 0}><summary>{f.q}</summary><p>{f.a}</p></details>
          ))}
        </div>
      </section>
    </>
  )
}
