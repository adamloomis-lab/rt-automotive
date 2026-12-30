// Runs the gearset. One loop, stopped whenever the stage is off screen or the tab is hidden.
import * as T from 'three'
import type { SymptomId } from '../data/site'
import {
  CARRIER_R, DEPTH, Z, bandGeometry, mesh, planetGeometry, plateGeometry, ringAngle, ringGeometry, shaftGeometry, sunGeometry,
} from './parts'

type Options = {
  canvas: HTMLCanvasElement
  stage: HTMLElement
  from: HTMLElement
  to: HTMLElement
  symptom: () => SymptomId | null
  meters: (engine: number, wheels: number) => void
  still: boolean
  onReady: () => void
  onLost: () => void
}

const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v))
const mix = (a: number, b: number, t: number) => a + (b - a) * t
const smooth = (t: number) => t * t * (3 - 2 * t)

function studio(gl: T.WebGLRenderer) {
  // A dark room with a few long softboxes, so the steel has something to reflect.
  const room = new T.Scene()
  room.background = new T.Color(0x565b60)
  const panel = (w: number, h: number, x: number, y: number, z: number, power: number) => {
    const m = new T.Mesh(new T.PlaneGeometry(w, h), new T.MeshBasicMaterial({ color: new T.Color().setScalar(power), side: T.DoubleSide }))
    m.position.set(x, y, z)
    m.lookAt(0, 0, 0)
    room.add(m)
  }
  panel(9, 3, 0, 8, 2, 7)
  panel(2, 9, -8, 1, 3, 5)
  panel(1.4, 9, 8, 0, 4, 6)
  panel(5, 1.2, 1, -7, 5, 1.6)
  panel(4, 4, 3, 3, 10, 0.8)
  panel(12, 5, 0, -2, -9, 0.05)
  const gen = new T.PMREMGenerator(gl)
  const env = gen.fromScene(room, 0.03).texture
  gen.dispose()
  return env
}

export function start(o: Options) {
  const small = innerWidth < 800
  const gl = new T.WebGLRenderer({ canvas: o.canvas, alpha: true, antialias: true, powerPreference: 'high-performance' })
  gl.setPixelRatio(Math.min(devicePixelRatio, small ? 1.75 : 2))
  gl.toneMapping = T.NeutralToneMapping
  const scene = new T.Scene()
  scene.environment = studio(gl)
  const cam = new T.PerspectiveCamera(24, 1, 0.1, 60)
  cam.position.z = 12
  const key = new T.DirectionalLight(0xffffff, 0.85)
  key.position.set(-3, 5, 6)
  scene.add(key)

  const steel = (color: number, rough: number) => new T.MeshStandardMaterial({ color, metalness: 1, roughness: rough, side: T.DoubleSide })
  const bright = steel(0xe9edf0, 0.2)
  const mid = steel(0xc3c9ce, 0.27)
  const dark = steel(0x7d8388, 0.34)
  const black = steel(0x3a3d40, 0.42)
  const strap = new T.MeshStandardMaterial({ color: 0x1b1c1e, metalness: 0.35, roughness: 0.5, side: T.DoubleSide, emissive: 0xff2a08, emissiveIntensity: 0 })

  const rig = new T.Group()
  scene.add(rig)
  const sun = new T.Group()
  sun.add(new T.Mesh(sunGeometry(), bright), new T.Mesh(shaftGeometry(), mid))
  sun.children[1].position.z = 0.28
  // Turned faces and hubs, front and back, so the gears look machined.
  const face = steel(0x8f969b, 0.46)
  const trim = (g: T.Object3D, r0: number, r1: number, z: number, hub: number) => {
    const ringFace = new T.Mesh(new T.RingGeometry(r0, r1, 72), face)
    ringFace.position.z = z
    const step = new T.Mesh(new T.CylinderGeometry(hub, hub, 0.03, 48, 1, true), mid)
    step.rotation.x = Math.PI / 2
    step.position.z = z + 0.004
    g.add(ringFace, step)
  }
  trim(sun, 0.225, 0.325, DEPTH / 2 + 0.002, 0.325)
  const ring = new T.Mesh(ringGeometry(), dark)
  const band = new T.Group()
  band.add(new T.Mesh(bandGeometry(), strap))
  for (const s of [-1, 1]) {
    const lug = new T.Mesh(new T.BoxGeometry(0.07, 0.2, DEPTH * 0.55), strap)
    lug.position.set(s * 0.14, 1.315, 0)
    band.add(lug)
  }
  const bolt = new T.Mesh(new T.CylinderGeometry(0.032, 0.032, 0.52, 20), bright)
  bolt.rotation.z = Math.PI / 2
  bolt.position.y = 1.34
  band.add(bolt)

  const carrier = new T.Group()
  const plate = new T.Mesh(plateGeometry(), black)
  plate.position.z = -0.32
  carrier.add(plate)
  const pinGeo = new T.CylinderGeometry(0.1, 0.1, 0.74, 32)
  const capGeo = new T.CylinderGeometry(0.066, 0.074, 0.05, 6)
  const pins = new T.Group()
  const planets: T.Mesh[] = []
  const pg = planetGeometry()
  for (let i = 0; i < 4; i++) {
    const a = (i * Math.PI) / 2
    const x = Math.cos(a) * CARRIER_R, y = Math.sin(a) * CARRIER_R
    const pin = new T.Mesh(pinGeo, black)
    pin.rotation.x = Math.PI / 2
    pin.position.set(x, y, -0.04)
    const cap = new T.Mesh(capGeo, bright)
    cap.rotation.x = Math.PI / 2
    cap.position.set(x, y, 0.35)
    pins.add(pin, cap)
    const p = new T.Mesh(pg, mid)
    trim(p, 0.15, 0.225, DEPTH * 0.47 + 0.002, 0.225)
    planets.push(p)
    rig.add(p)
  }
  carrier.add(pins)
  rig.add(sun, ring, band, carrier)

  // Fluid drops for the leak.
  const oil = new T.MeshStandardMaterial({ color: 0xc00505, roughness: 0.08, metalness: 0 })
  const dropGeo = new T.SphereGeometry(0.045, 16, 12)
  const drops = Array.from({ length: 5 }, (_, i) => {
    const m = new T.Mesh(dropGeo, oil)
    m.visible = false
    m.userData.t = i / 5
    scene.add(m)
    return m
  })

  let W = 0, H = 0
  const size = () => {
    W = o.canvas.clientWidth
    H = o.canvas.clientHeight
    gl.setSize(W, H, false)
    cam.aspect = W / H
    cam.updateProjectionMatrix()
  }

  let sunA = 0.12, carA = 0.3
  let engine = 0, slip = 0, jolt = 0, shake = 0, glow = 0
  let clock = 0, lastY = scrollY, rush = 0
  let px = 0, py = 0, tx = 0, ty = 0
  let active: SymptomId | null = null, since = 0

  const place = (el: HTMLElement, c: DOMRect) => {
    const r = el.getBoundingClientRect()
    return { x: r.left - c.left + r.width / 2, y: r.top - c.top + r.height / 2, s: Math.min(r.width, r.height) }
  }

  function step(dt: number) {
    clock += dt
    const now = o.symptom()
    if (now !== active) { active = now; since = 0 }
    since += dt
    const c = o.canvas.getBoundingClientRect()
    const gate = o.to.closest('section')!.getBoundingClientRect()
    const p = clamp(1 - (gate.top - c.top) / H)
    const e = smooth(p)

    // What the engine does, and how much of the ring's grip is lost.
    let rev = 0.9, lose = 0, buzz = 0, heat = 0
    if (p > 0.5) {
      if (active === 'slipping') { rev = 2.7; lose = 0.78 + 0.16 * Math.sin(clock * 5) * Math.sin(clock * 1.7); heat = 1 }
      if (active === 'stuck') { rev = 1.7; lose = 1 }
      if (active === 'noise') { rev = 1.5; buzz = 1 }
      if (active === 'light') rev = 0.45
      if (active === 'hard') {
        const beat = since % 2.1
        rev = 1.5
        lose = beat < 0.75 ? 1 : 0
        if (beat >= 0.75 && beat - dt < 0.75) jolt = 1
      }
    }
    const y = scrollY
    rush = mix(rush, clamp((y - lastY) / Math.max(dt, 0.008) / 900, -3, 3), 0.12)
    lastY = y
    engine = mix(engine, rev, 1 - Math.exp(-dt * 5))
    slip = mix(slip, lose, 1 - Math.exp(-dt * (lose < slip ? 40 : 9)))
    glow = mix(glow, heat, 1 - Math.exp(-dt * 2))
    shake = mix(shake, buzz, 1 - Math.exp(-dt * 6))
    jolt *= Math.exp(-dt * 7)
    const wSun = engine + rush * (1 - e)
    const wRing = (-slip * wSun * Z.sun) / Z.ring
    const wCar = (Z.sun * wSun + Z.ring * wRing) / (Z.sun + Z.ring)
    sunA -= wSun * dt
    carA -= wCar * dt
    o.meters(clamp(Math.abs(engine) / 2.9), clamp(Math.abs((engine * Z.sun * (1 - slip)) / 84) / 0.72))
    draw(e, c)
  }

  function draw(e: number, c: DOMRect) {
    sun.rotation.z = sunA
    carrier.rotation.z = carA
    ring.rotation.z = ringAngle(sunA, carA)
    // Apart in the middle of the scroll, back together at the end.
    const apart = Math.sin(e * Math.PI) ** 1.4
    sun.position.z = apart * 1.3
    carrier.position.z = -apart * 1.25
    ring.position.z = -apart * 0.15
    band.position.z = -apart * 0.75
    planets.forEach((m, i) => {
      const a = carA + (i * Math.PI) / 2
      const r = CARRIER_R * (1 + apart * 0.12)
      m.position.set(Math.cos(a) * r, Math.sin(a) * r, apart * 0.6)
      m.rotation.z = mesh(sunA, carA, i)
    })
    strap.emissiveIntensity = glow * (0.55 + 0.25 * Math.sin(clock * 9))

    gl.toneMappingExposure = mix(1, 1.35, e)
    const a = place(o.from, c), b = place(o.to, c)
    // Swings a little to the right on the way, clear of the words.
    const x = mix(a.x, b.x, e) + apart * W * (W > 800 ? 0.06 : 0.27), y = mix(a.y, b.y, e)
    const s = Math.exp(mix(Math.log(a.s), Math.log(b.s), e)) * (1 - apart * 0.2)
    const worldH = 2 * cam.position.z * Math.tan((cam.fov * Math.PI) / 360)
    const unit = worldH / H
    const n = shake * 0.012
    rig.position.set((x - W / 2) * unit + n * Math.sin(clock * 83), -(y - H / 2) * unit + n * Math.cos(clock * 71) - jolt * 0.05, 0)
    rig.scale.setScalar((s * unit) / 2.62)
    px = mix(px, tx, 0.05)
    py = mix(py, ty, 0.05)
    rig.rotation.set(mix(-0.32, -0.16, e) + py * 0.1 - apart * 0.12, mix(-0.62, -0.36, e) + px * 0.14 - apart * 0.35, jolt * 0.09)

    const leak = active === 'leak' && e > 0.6 && !o.still
    for (const d of drops) {
      d.visible = leak
      if (!leak) continue
      d.userData.t = (d.userData.t + 0.0075) % 1
      const t = d.userData.t as number
      const k = rig.scale.x
      const hang = Math.min(1, t / 0.45)
      const fall = Math.max(0, t - 0.45) / 0.55
      const side = [-0.12, 0.1, -0.03, 0.17, 0.03][drops.indexOf(d)]
      d.position.set(rig.position.x + side * k, rig.position.y - (1.24 + 0.05 * hang + fall * fall * 1.6) * k, 0.12)
      d.scale.set(hang * k * 0.9, hang * k * (1.1 + fall * 0.9), hang * k * 0.9)
    }
    gl.render(scene, cam)
  }

  let raf = 0, prev = 0, seen = true, dead = false
  const loop = (t: number) => {
    raf = 0
    if (dead || !seen || document.hidden) return
    step(clamp((t - prev) / 1000, 0, 0.05))
    prev = t
    if (!o.still) raf = requestAnimationFrame(loop)
  }
  const go = () => { if (!raf && !dead) { prev = performance.now(); raf = requestAnimationFrame(loop) } }

  const io = new IntersectionObserver(([x]) => { seen = x.isIntersecting; if (seen) go() })
  io.observe(o.stage)
  const ro = new ResizeObserver(() => { size(); go() })
  ro.observe(o.canvas)
  const move = (ev: PointerEvent) => {
    if (ev.pointerType !== 'mouse') return
    tx = (ev.clientX / innerWidth) * 2 - 1
    ty = (ev.clientY / innerHeight) * 2 - 1
  }
  const lost = (ev: Event) => { ev.preventDefault(); dead = true; o.onLost() }
  const back = () => { dead = false; scene.environment = studio(gl); size(); go(); o.onReady() }
  addEventListener('pointermove', move, { passive: true })
  document.addEventListener('visibilitychange', go)
  o.canvas.addEventListener('webglcontextlost', lost)
  o.canvas.addEventListener('webglcontextrestored', back)

  size()
  let off = false
  gl.compileAsync(scene, cam).then(() => {
    if (off) return
    step(0.001)
    o.onReady()
    go()
  }, () => {})

  return () => {
    off = dead = true
    cancelAnimationFrame(raf)
    io.disconnect()
    ro.disconnect()
    removeEventListener('pointermove', move)
    document.removeEventListener('visibilitychange', go)
    o.canvas.removeEventListener('webglcontextlost', lost)
    o.canvas.removeEventListener('webglcontextrestored', back)
    scene.traverse((m) => { if (m instanceof T.Mesh) m.geometry.dispose() })
    for (const m of [bright, mid, dark, black, face, strap, oil]) m.dispose()
    gl.dispose()
  }
}
