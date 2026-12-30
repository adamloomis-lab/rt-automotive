import { useEffect, useState } from 'react'

// Says whether the shop is open right now, in Wadsworth time.
export function useOpen() {
  const [text, setText] = useState('Open Monday to Friday, 9 to 5')
  useEffect(() => {
    const read = () => {
      const p = new Intl.DateTimeFormat('en-US', { timeZone: 'America/New_York', weekday: 'short', hour: 'numeric', hourCycle: 'h23' }).formatToParts(new Date())
      const day = p.find((x) => x.type === 'weekday')!.value
      const hour = Number(p.find((x) => x.type === 'hour')!.value)
      const work = !['Sat', 'Sun'].includes(day)
      if (work && hour >= 9 && hour < 17) return 'Open today until 5 pm'
      if (work && hour < 9) return 'Opens today at 9 am'
      return ['Fri', 'Sat', 'Sun'].includes(day) ? 'Closed now. Opens Monday at 9 am' : 'Closed now. Opens tomorrow at 9 am'
    }
    setText(read())
    const t = setInterval(() => setText(read()), 60_000)
    return () => clearInterval(t)
  }, [])
  return text
}

export default function Hours() {
  const now = useOpen()
  return (
    <div className="hours">
      <p className="hours-now">{now}</p>
      <dl>
        <div><dt>Monday to Friday</dt><dd>9 am to 5 pm</dd></div>
        <div><dt>Saturday and Sunday</dt><dd>Closed</dd></div>
      </dl>
      <p className="small">Holiday coming up? Call before you drive over.</p>
    </div>
  )
}
