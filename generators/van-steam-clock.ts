/**
 * Gastown Steam Clock (Raymond Saunders, 1977), Water Street at Cambie
 * Street, Gastown, Vancouver: procedural, CC0-1.0, no textures.
 *   bun generators/van-steam-clock.ts
 *
 * A dark bronze street clock about 5.5 m tall: a square plinth and pedestal
 * with brass plaques, a slender glazed shaft with oval windows showing the
 * works, a flared capital, the square clock head with a white dial on each
 * of its four faces in brass rings, a thin cornice, a curved pagoda roof,
 * and the steam whistles: a tall central one and four short ones on the
 * corners. Small and famous, so it spends its budget on those forms.
 *
 * Frame: x east', y north', z up, metres, turned to bearing 15 (the faces
 * square to Water Street and the buildings around; OSM building edges here
 * run at 15.4°). Anchor: OSM node/703754423 (amenity=clock, Gastown Steam
 * Clock, Q107352564), lng -123.10889, lat 49.28438. Elevation 0. replaces
 * is empty: OSM maps no building under it.
 *
 * Evidence
 *  - Photos (Wikimedia Commons, EVIDENCE):
 *    - dr1: Dietmar Rabich, "Vancouver (BC, Canada), Gastown Steam Clock --
 *      2022 -- 1920.jpg", CC BY-SA 4.0: the head face-on: dial, cornice,
 *      roof and whistles, measured in pixels against the head's width.
 *      https://commons.wikimedia.org/wiki/File:Vancouver_(BC,_Canada),_Gastown_Steam_Clock_--_2022_--_1920.jpg
 *    - dr2: Dietmar Rabich, "... -- 2022 -- 1836.jpg", CC BY-SA 4.0: the
 *      head from a corner, its two faces and the corner whistles.
 *      https://commons.wikimedia.org/wiki/File:Vancouver_(BC,_Canada),_Gastown_Steam_Clock_--_2022_--_1836.jpg
 *    - ab: Abhinaba Basu, "Gastown Steam Clock.jpg", CC BY 2.0: the whole
 *      clock: plinth, plaque, shaft with its oval window, capital, head.
 *      https://commons.wikimedia.org/wiki/File:Gastown_Steam_Clock.jpg
 *
 * Estimated, and doubts:
 *  - The overall height, 5.5 m to the central whistle's finial, is the
 *    commonly quoted figure, not a measured one. Every other dimension is
 *    scaled from the photos against a clock head 1.0 m wide: in dr1 the
 *    head is 0.8 of its width tall, the roof 0.3, the central whistle 0.6
 *    over the roof, the corner whistles 0.45 over the cornice. ab is taken
 *    from close and low, so the shaft and pedestal heights are rough.
 *  - Colours: the bronze body pulled to charcoal, the brass trim, the
 *    cream dials. The dials' numerals, hands and dogwood flowers are left
 *    out (too fine).
 *  - Night: the dials are lit from behind (`neon-clock-dial`), and the
 *    shaft's windows glow (`window`), as in night photos of the clock.
 */
import { Part, writeGlb, type MaterialSpec, type V3 } from './mesh'
import { PALETTE, finish } from './palette'
import { lathe, type XY } from './chi-aon-center'

export const BEARING = 15
export const ANCHOR = { lng: -123.10889, lat: 49.28438 }

const bronze = new Part(), brass = new Part(), dial = new Part(), glow = new Part()

/** A square stack from (half-width, z) rows, flat-shaded, with an optional top cap. */
function sq(p: Part, prof: [number, number][], top = true, bottom = false) {
  const C = (h: number, z: number): V3[] => [[-h, -h, z], [h, -h, z], [h, h, z], [-h, h, z]]
  for (let i = 0; i + 1 < prof.length; i++) {
    const a = C(...prof[i]), b = C(...prof[i + 1])
    for (let k = 0; k < 4; k++) {
      const j = (k + 1) % 4
      if (prof[i][0] > 0 || prof[i + 1][0] > 0) p.quad(a[k], a[j], b[j], b[k])
    }
  }
  const [ht, zt] = prof[prof.length - 1], [hb, zb] = prof[0]
  if (top && ht > 0) { const c = C(ht, zt); p.quad(c[0], c[1], c[2], c[3]) }
  if (bottom && hb > 0) { const c = C(hb, zb); p.quad(c[3], c[2], c[1], c[0]) }
}
/** A flat polygon (u, z) on the face of a square of half-width h facing side k (0 east', 1 north', 2 west', 3 south'). */
function onFace(p: Part, k: number, h: number, pts: XY[], out = 0.02) {
  const t = (k * Math.PI) / 2, n: XY = [Math.cos(t), Math.sin(t)], tg: XY = [-n[1], n[0]]
  const P = ([u, z]: XY): V3 => [n[0] * (h + out) + tg[0] * u, n[1] * (h + out) + tg[1] * u, z]
  const cu = pts.reduce((s, q) => s + q[0], 0) / pts.length, cz = pts.reduce((s, q) => s + q[1], 0) / pts.length
  for (let i = 0; i < pts.length; i++) p.tri(P([cu, cz]), P(pts[i]), P(pts[(i + 1) % pts.length]))
}
const rectUZ = (u0: number, u1: number, z0: number, z1: number): XY[] => [[u0, z0], [u1, z0], [u1, z1], [u0, z1]]
const circle = (cz: number, r: number, n = 16): XY[] => Array.from({ length: n }, (_, i) => [r * Math.cos((i / n) * 2 * Math.PI), cz + r * Math.sin((i / n) * 2 * Math.PI)] as XY)
/** A ring between radii r0 and r1 on face k, as quads. */
function ringOnFace(p: Part, k: number, h: number, cz: number, r0: number, r1: number, out = 0.03, n = 16) {
  for (let i = 0; i < n; i++) {
    const a = (i / n) * 2 * Math.PI, b = ((i + 1) / n) * 2 * Math.PI
    onFace(p, k, h, [[r0 * Math.cos(a), cz + r0 * Math.sin(a)], [r1 * Math.cos(a), cz + r1 * Math.sin(a)], [r1 * Math.cos(b), cz + r1 * Math.sin(b)], [r0 * Math.cos(b), cz + r0 * Math.sin(b)]], out)
  }
}
/** A stadium (an upright oval with semicircular ends) w wide from z0 to z1. */
const stadium = (w: number, z0: number, z1: number, n = 8): XY[] => {
  const r = w / 2, pts: XY[] = []
  for (let i = 0; i <= n; i++) { const t = Math.PI + (i / n) * Math.PI; pts.push([r * Math.cos(t), z0 + r + r * Math.sin(t)]) }
  for (let i = 0; i <= n; i++) { const t = (i / n) * Math.PI; pts.push([r * Math.cos(t), z1 - r + r * Math.sin(t)]) }
  return pts
}

// ---- plinth, pedestal and its plaques ---------------------------------------------------------
sq(bronze, [[0.62, 0], [0.62, 0.24], [0.56, 0.30], [0.52, 0.30], [0.52, 1.35], [0.56, 1.35], [0.56, 1.45], [0.52, 1.45], [0.40, 1.70]], false)
for (let k = 0; k < 4; k++) onFace(brass, k, 0.52, rectUZ(-0.36, 0.36, 0.55, 1.2))
// ---- the glazed shaft ---------------------------------------------------------------------------
sq(bronze, [[0.38, 1.70], [0.38, 3.35], [0.44, 3.45], [0.50, 3.60], [0.52, 3.60], [0.52, 3.68], [0.50, 3.68]], false)
for (let k = 0; k < 4; k++) {
  onFace(glow, k, 0.38, stadium(0.38, 1.95, 3.15))
  onFace(brass, k, 0.38, rectUZ(-0.36, -0.31, 1.75, 3.3), 0.015)
  onFace(brass, k, 0.38, rectUZ(0.31, 0.36, 1.75, 3.3), 0.015)
  onFace(brass, k, 0.38, rectUZ(-0.36, 0.36, 3.24, 3.30), 0.015)
}
// ---- the clock head, its dials, cornice and roof ------------------------------------------------
const HEAD0 = 3.68, HEAD1 = 4.46, DC = (HEAD0 + HEAD1) / 2
sq(bronze, [[0.50, HEAD0], [0.50, HEAD1], [0.57, HEAD1], [0.57, 4.54], [0.53, 4.54], [0.40, 4.63], [0.28, 4.74], [0.19, 4.84], [0.15, 4.88], [0.13, 4.88], [0.13, 4.97]])
for (let k = 0; k < 4; k++) {
  onFace(brass, k, 0.50, rectUZ(-0.44, 0.44, HEAD0 + 0.05, HEAD1 - 0.05), 0.01) // the gilt plate behind the dial
  onFace(dial, k, 0.50, circle(DC, 0.29), 0.025)
  ringOnFace(bronze, k, 0.50, DC, 0.29, 0.31, 0.03)
  ringOnFace(brass, k, 0.50, DC, 0.31, 0.35, 0.03)
  onFace(bronze, k, 0.50, rectUZ(-0.5, -0.44, HEAD0, HEAD1), 0.012) // the corner posts' faces
}
// ---- the whistles ---------------------------------------------------------------------------------
lathe(bronze, 0, 0, [[0, 4.97], [0.13, 4.97], [0.14, 5.03], [0.10, 5.08], [0.10, 5.40], [0.115, 5.40], [0.115, 5.44], [0.04, 5.46], [0, 5.5]], 12)
for (const [x, y] of [[-0.47, -0.47], [0.47, -0.47], [0.47, 0.47], [-0.47, 0.47]]) {
  lathe(bronze, x, y, [[0, 4.54], [0.085, 4.54], [0.085, 4.60], [0.065, 4.62], [0.065, 4.90], [0.075, 4.90], [0.075, 4.93], [0.02, 4.95], [0, 4.97]], 10)
}

const parts = [
  { part: bronze, material: finish('sc-bronze', 0x55524a) as MaterialSpec },
  { part: brass, material: finish('sc-brass', 0xb99a5c) as MaterialSpec },
  { part: dial, material: finish('neon-clock-dial', 0xf2ead8) as MaterialSpec },
  { part: glow, material: PALETTE.window as MaterialSpec },
].filter((x) => x.part.triangles > 0)

if (import.meta.main) {
  const tris = parts.reduce((s, x) => s + x.part.triangles, 0)
  const glb = writeGlb('Gastown Steam Clock', parts, { frame: 'Y up, -Z north, +X east; metres; ground anchor', anchor: [ANCHOR.lat, ANCHOR.lng], bearing: BEARING })
  if (tris > 5000 || glb.length > 250_000) throw new Error(`budget: ${tris} triangles / ${glb.length} bytes`)
  const out = new URL('../models/van-steam-clock.glb', import.meta.url).pathname
  await Bun.write(out, glb)
  console.log(`${out}: ${tris} triangles, ${glb.length} bytes`)
}
