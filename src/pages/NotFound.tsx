import { Btn, CallBtn } from '../components/Ui'

export default function NotFound() {
  return (
    <section className="top lost">
      <div className="wrap">
        <h1>Wrong turn.</h1>
        <p className="lede">This page isn’t here. The shop still is.</p>
        <div className="btns"><Btn href="/" kind="white">Back to the start</Btn><CallBtn kind="line" /></div>
      </div>
    </section>
  )
}
