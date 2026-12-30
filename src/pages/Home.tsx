import Stage from '../components/Stage'
import { Cases, Rebuilds, Request, Reviews, ServiceList, Visit } from '../components/Sections'

export default function Home() {
  return (
    <>
      <Stage />
      <Cases />
      <Rebuilds />
      <ServiceList skip="transmission-repair" />
      <Reviews />
      <Visit />
      <Request />
    </>
  )
}
