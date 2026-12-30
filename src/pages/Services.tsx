import { Request, ServiceList } from '../components/Sections'
import { CallBtn } from '../components/Ui'

export default function Services() {
  return (
    <>
      <section className="top top-geared">
        <img className="top-gear" src="/images/gears.webp" srcSet="/images/gears-sm.webp 640w, /images/gears.webp 1200w" sizes="50vw" width={1200} height={1200} alt="" />
        <div className="wrap">
          <h1>What needs fixing?</h1>
          <p className="lede">Transmissions are what we’re known for. We work on everything else on your car or truck too, all makes and models.</p>
          <CallBtn kind="white" />
        </div>
      </section>
      <ServiceList title="Pick a job" />
      <Request title="Not sure what it is?" />
    </>
  )
}
