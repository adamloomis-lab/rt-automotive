// Takes the still pictures of the gearset from the real 3D model: node scripts/stills.mjs <folder with playwright>
// Needs `npm run dev` running. The stills stand in before the 3D loads, without WebGL and under reduced motion.
import { createRequire } from 'module'
import sharp from 'sharp'
const { chromium } = createRequire(`${process.argv[2] ?? process.cwd()}/`)('playwright')
const b = await chromium.launch({ args: ['--use-angle=metal', '--enable-gpu', '--ignore-gpu-blocklist'] })
const p = await b.newPage({ viewport: { width: 1300, height: 1300 }, deviceScaleFactor: 1.5 })
await p.goto('http://localhost:5247/terms/')
for (const [name, front, sizes] of [['gears', false, { '': 1200, '-sm': 640 }], ['gears-front', true, { '': 1000 }]]) {
  await p.evaluate(async (front) => {
    document.documentElement.innerHTML = `<body style="margin:0;background:none"><div id="stage" style="position:relative;width:1300px;height:1300px">
      <canvas style="position:absolute;inset:0;width:1300px;height:1300px"></canvas>
      <section style="position:absolute;inset:${front ? 0 : 1300}px 0 auto;height:1px"><div id="to" style="position:absolute;left:150px;top:${front ? 150 : -1150}px;width:1000px;height:1000px"></div></section>
      <div id="from" style="position:absolute;inset:150px"></div></div></body>`
    const { start } = await import('/src/gear/start.ts')
    const q = (s) => document.querySelector(s)
    await new Promise((done) => start({ canvas: q('canvas'), stage: q('#stage'), from: q('#from'), to: q('#to'), still: true, symptom: () => null, meters() {}, onReady: () => setTimeout(done, 500), onLost() {} }))
  }, front)
  const shot = await p.screenshot({ omitBackground: true })
  for (const [end, w] of Object.entries(sizes)) await sharp(shot).resize(w).webp({ quality: 82, alphaQuality: 90 }).toFile(`public/images/${name}${end}.webp`)
}
await b.close()
