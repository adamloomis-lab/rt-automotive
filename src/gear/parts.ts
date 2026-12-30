// Geometry for a planetary gearset with real involute teeth. All lengths are in ring pitch radii.
import * as T from 'three'
import { toCreasedNormals } from 'three/examples/jsm/utils/BufferGeometryUtils.js'

export const Z = { sun: 24, planet: 18, ring: 60 } as const
export const MODULE = 2 / Z.ring
export const CARRIER_R = ((Z.sun + Z.planet) * MODULE) / 2
export const DEPTH = 0.42
const TWIST = 1.35 // helix, in tooth pitches times 2 pi across the depth

type P = [number, number]
const inv = (a: number) => Math.tan(a) - a
const PRESSURE = (20 * Math.PI) / 180

// One full loop of teeth. A tooth is centred on angle 0.
function toothLoop(z: number, internal: boolean): P[] {
  const rp = (MODULE * z) / 2
  const rb = rp * Math.cos(PRESSURE)
  const lo = internal ? rp - MODULE * 0.94 : rp - MODULE * 1.2
  const hi = internal ? rp + MODULE * 1.2 : rp + MODULE * 0.94
  const half = (r: number) => {
    const a = inv(Math.acos(Math.min(1, rb / Math.max(r, rb))))
    const base = Math.PI / (2 * z) - 0.05 / z
    return internal ? base - inv(PRESSURE) + a : base + inv(PRESSURE) - a
  }
  const steps = 5
  const rs = Array.from({ length: steps }, (_, i) => lo + ((hi - lo) * i) / (steps - 1))
  const side = internal ? [...rs].reverse() : rs
  const out: P[] = []
  for (let i = 0; i < z; i++) {
    const c = (i / z) * Math.PI * 2
    for (const r of side) out.push([r, c - half(r)])
    for (const r of [...side].reverse()) out.push([r, c + half(r)])
  }
  return out.map(([r, a]) => [Math.cos(a) * r, Math.sin(a) * r])
}

const circle = (r: number, n: number): P[] =>
  Array.from({ length: n }, (_, i) => [Math.cos((i / n) * Math.PI * 2) * r, Math.sin((i / n) * Math.PI * 2) * r])

// Sweeps an outer loop and an optional hole along the axis, with a small chamfer and an optional helix.
export function sweep(outer: P[], hole: P[] | null, depth: number, twistOuter = 0, twistHole = 0, bevel = 0.012) {
  const pos: number[] = []
  const h = depth / 2
  const layers: [number, number][] = [[-h, 1], [-h + bevel, 0]]
  const mid = twistOuter || twistHole ? 7 : 1
  for (let i = 1; i <= mid; i++) layers.push([-h + bevel + ((depth - 2 * bevel) * i) / mid, 0])
  layers.push([h, 1])
  const at = (loop: P[], z: number, inset: number, twist: number, sign: number) => {
    const a = (z / depth) * twist
    const c = Math.cos(a), s = Math.sin(a)
    return loop.map(([x, y]) => {
      const r = Math.hypot(x, y)
      const k = (r - sign * inset * bevel) / r
      return [(x * c - y * s) * k, (x * s + y * c) * k, z] as const
    })
  }
  const wall = (loop: P[], twist: number, sign: number) => {
    for (let l = 0; l < layers.length - 1; l++) {
      const a = at(loop, layers[l][0], layers[l][1], twist, sign)
      const b = at(loop, layers[l + 1][0], layers[l + 1][1], twist, sign)
      for (let i = 0; i < loop.length; i++) {
        const j = (i + 1) % loop.length
        pos.push(...a[i], ...a[j], ...b[j], ...a[i], ...b[j], ...b[i])
      }
    }
  }
  wall(outer, twistOuter, 1)
  if (hole) wall(hole, twistHole, -1)
  for (const z of [-h, h]) {
    const o = at(outer, z, 1, twistOuter, 1)
    const q = hole ? at(hole, z, 1, twistHole, -1) : []
    const all = [...o, ...q]
    const v = (p: readonly number[]) => new T.Vector2(p[0], p[1])
    for (const f of T.ShapeUtils.triangulateShape(o.map(v), hole ? [q.map(v)] : [])) for (const i of f) pos.push(...all[i])
  }
  const g = new T.BufferGeometry()
  g.setAttribute('position', new T.Float32BufferAttribute(pos, 3))
  return toCreasedNormals(g, 0.6)
}

export const sunGeometry = () => sweep(toothLoop(Z.sun, false), circle(0.2, 48), DEPTH, TWIST / Z.sun)
export const planetGeometry = () => sweep(toothLoop(Z.planet, false), circle(0.115, 36), DEPTH * 0.94, -TWIST / Z.planet)
export const ringGeometry = () => {
  // Outside of the ring: shallow lugs, like the splines on a real one.
  const lugs: P[] = []
  const n = 40
  for (let i = 0; i < n; i++)
    for (const [f, r] of [[0, 1.145], [0.42, 1.145], [0.5, 1.175], [0.92, 1.175]] as const) {
      const a = ((i + f) / n) * Math.PI * 2
      lugs.push([Math.cos(a) * r, Math.sin(a) * r])
    }
  return sweep(lugs, toothLoop(Z.ring, true), DEPTH * 1.08, 0, -TWIST / Z.ring)
}
export const plateGeometry = () => {
  // Carrier: a rounded four-point plate that holds the planet pins.
  const pts: P[] = []
  for (let i = 0; i < 160; i++) {
    const a = (i / 160) * Math.PI * 2
    const r = 0.72 + 0.12 * Math.cos(4 * a)
    pts.push([Math.cos(a) * r, Math.sin(a) * r])
  }
  return sweep(pts, circle(0.3, 48), 0.09)
}
export const shaftGeometry = () => {
  const pts: P[] = []
  for (let i = 0; i < 24; i++)
    for (const [f, r] of [[0, 0.172], [0.4, 0.172], [0.5, 0.19], [0.9, 0.19]] as const) {
      const a = ((i + f) / 24) * Math.PI * 2
      pts.push([Math.cos(a) * r, Math.sin(a) * r])
    }
  return sweep(pts, circle(0.075, 24), 1.15)
}
export const bandGeometry = () => {
  // The brake band: a strap with a gap at the top where it gets squeezed.
  const gap = 0.085
  const n = 120
  const arc = (r: number, rev: boolean) => {
    const a = Array.from({ length: n + 1 }, (_, i) => {
      const t = Math.PI / 2 + gap + ((Math.PI * 2 - gap * 2) * i) / n
      return [Math.cos(t) * r, Math.sin(t) * r] as P
    })
    return rev ? a.reverse() : a
  }
  return sweep([...arc(1.255, false), ...arc(1.195, true)], null, DEPTH * 0.7, 0, 0, 0.008)
}

// Angles that keep every tooth in mesh, given where the sun and the carrier are.
export function mesh(sun: number, carrier: number, i: number) {
  const at = carrier + (i * Math.PI) / 2
  return at + Math.PI - (Math.PI - Z.sun * (at - sun)) / Z.planet
}
export function ringAngle(sun: number, carrier: number) {
  return carrier - (Math.PI + Z.planet * (carrier - mesh(sun, carrier, 0))) / Z.ring
}
