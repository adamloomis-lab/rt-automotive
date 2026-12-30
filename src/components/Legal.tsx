import type { ReactNode } from 'react'

export default function Legal({ title, updated, children }: { title: string; updated: string; children: ReactNode }) {
  return (
    <article className="legal wrap">
      <h1>{title}</h1>
      <p className="small">Last updated {updated}</p>
      {children}
    </article>
  )
}
