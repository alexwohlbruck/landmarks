/**
 * Catedral Basílica de Nuestra Señora de la Asunción, Santiago de Cuba —
 * procedural, CC0-1.0, no textures.
 * bun generators/santiago-de-cuba-catedral.ts
 *
 * Map frame: x east, y north, z up, metres; bearing 3°, the outline's
 * axis. Anchor at the area centroid of OSM way/39075144: -75.8295069,
 * 20.0208602. The model's +y is the front on Parque Céspedes.
 *
 * Evidence
 * - OSM (measured): way/39075144 (building=cathedral), the whole block
 *   x -30.6…30.1, y -32.7…34.3 including the shops under it; bell towers
 *   way/406086355 (x 7.8…15.8) and way/406086356 (x -19.7…-11.8), both
 *   y 21.5…29.4, tagged height 20 (too low: the photos show them twice the
 *   front's height); way/406086357 (tower, 16 m, x -5.5…4.1, y -6.9…2.5),
 *   the crossing's dome.
 * - Published: the present building 1922 (after earthquakes), on a raised
 *   base with shops along the streets; the angel over the front
 *   (Wikipedia, "Catedral de Santiago de Cuba").
 * - Photos (Wikimedia Commons; looked at, not traced):
 *   from above the park, Cvbr, CC0, https://commons.wikimedia.org/wiki/File:Catedral_de_Santiago_de_Cuba.jpg;
 *   the front and the angel, Sangianense, CC BY-SA 4.0,
 *     https://commons.wikimedia.org/wiki/File:Catedral_Nuestra_Se%C3%B1ora_de_la_Asunci%C3%B3n_-_Santiago_de_Cuba_04.jpg;
 *   front from the park, BluesyPete, CC BY-SA 3.0, https://commons.wikimedia.org/wiki/File:SantiagoCathedral.JPG.
 *
 * Numbers (estimated from the photos against OSM's 8 m tower width)
 * - Base with the street arcade and shops to 5.5, a balustraded terrace on
 *   it; the church's walls to 17, red tile roof to 21.5; the front's
 *   pediment to 21, the angel to 24.5.
 * - Towers: three stages to 27.5, 31.5 (belfry), drum and dome to 36.5,
 *   lantern and cross to 39.5.
 * - The crossing dome (OSM part, 16 m tag) drawn to 23 over the roof.
 *
 * Doubts: the rear and the side streets' shopfronts are drawn from the
 * aerial-ish photo only; OSM's tower heights are not used.
 *
 * Night: floodlit (`_FLOODLIGHT`), windows glow.
 */
import { Part, writeGlb, type V3 } from './mesh'
import { finish, PALETTE } from './palette'

type XY = [number, number]
const wall = new Part(), trim = new Part(), win = new Part(), tile = new Part(), dome = new Part(), statue = new Part()
function tri(p: Part, a: V3, b: V3, c: V3, n?: V3[]) { p.tri(a, b, c, undefined, undefined, undefined, n) }
function quad(p: Part, a: V3, b: V3, c: V3, d: V3) { tri(p, a, b, c); tri(p, a, c, d) }
function box(p: Part, x0: number, x1: number, y0: number, y1: number, z0: number, z1: number, top: Part | null = p) {
  quad(p, [x0, y0, z0], [x1, y0, z0], [x1, y0, z1], [x0, y0, z1])
  quad(p, [x1, y0, z0], [x1, y1, z0], [x1, y1, z1], [x1, y0, z1])
  quad(p, [x1, y1, z0], [x0, y1, z0], [x0, y1, z1], [x1, y1, z1])
  quad(p, [x0, y1, z0], [x0, y0, z0], [x0, y0, z1], [x0, y1, z1])
  if (top) quad(top, [x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1])
}
/** An arched panel on a vertical face a→b (outside on the right), s along from a. */
function arch(p: Part, a: XY, b: XY, s: number, w: number, z0: number, z1: number, round = true, off = 0.05) {
  const L = Math.hypot(b[0] - a[0], b[1] - a[1]), t: XY = [(b[0] - a[0]) / L, (b[1] - a[1]) / L], n: XY = [t[1], -t[0]]
  const P = (u: number, z: number): V3 => [a[0] + t[0] * (s + u) + n[0] * off, a[1] + t[1] * (s + u) + n[1] * off, z]
  const r = w / 2, sp = round ? z1 - r : z1
  quad(p, P(-r, z0), P(r, z0), P(r, sp), P(-r, sp))
  if (round) for (let k = 0; k < 8; k++) {
    const a0 = Math.PI - (k * Math.PI) / 8, a1 = Math.PI - ((k + 1) * Math.PI) / 8
    tri(p, P(0, sp), P(r * Math.cos(a1), sp + r * Math.sin(a1)), P(r * Math.cos(a0), sp + r * Math.sin(a0)))
  }
}
function lathe(p: Part, cx: number, cy: number, prof: [number, number][], seg = 12) {
  for (let k = 0; k < prof.length - 1; k++) {
    const [r0, z0] = prof[k], [r1, z1] = prof[k + 1]
    const nr = z1 - z0, nz = r0 - r1, l = Math.hypot(nr, nz) || 1
    for (let i = 0; i < seg; i++) {
      const a0 = (i * 2 * Math.PI) / seg, a1 = ((i + 1) * 2 * Math.PI) / seg
      const n0: V3 = [(Math.cos(a0) * nr) / l, (Math.sin(a0) * nr) / l, nz / l], n1: V3 = [(Math.cos(a1) * nr) / l, (Math.sin(a1) * nr) / l, nz / l]
      const P = (r: number, z: number, a: number): V3 => [cx + r * Math.cos(a), cy + r * Math.sin(a), z]
      if (r1 < 1e-6) tri(p, P(r0, z0, a0), P(r0, z0, a1), P(0, z1, 0), [n0, n1, [0, 0, 1]])
      else { tri(p, P(r0, z0, a0), P(r0, z0, a1), P(r1, z1, a1), [n0, n1, n1]); tri(p, P(r0, z0, a0), P(r1, z1, a1), P(r1, z1, a0), [n0, n1, n0]) }
    }
  }
}

// ---------------------------------------------------------------------------
// The base: OSM outline walled to 5.5 with an arcade of shop openings all
// round, a balustrade on the terrace.
const OUT: XY[] = [[29.9, 7.3], [30.1, 25.4], [18.5, 34.2], [-15.4, 34.3], [-29.0, 27.9], [-29.4, 8.6], [-30.6, -32.7], [-20.4, -32.7], [18.3, -32.4], [29.7, -32.4]]
const BASE = 5.5
for (let i = 0; i < OUT.length; i++) {
  const a = OUT[i], b = OUT[(i + 1) % OUT.length], L = Math.hypot(b[0] - a[0], b[1] - a[1])
  quad(wall, [...a, 0], [...b, 0], [...b, BASE], [...a, BASE])
  quad(trim, [...a, BASE], [...b, BASE], [...b, BASE + 1.0], [...a, BASE + 1.0]) // balustrade
  const n = Math.max(1, Math.round(L / 4.2))
  for (let k = 0; k < n; k++) arch(win, a, b, ((k + 0.5) * L) / n, 2.4, 0.4, 4.4)
}
// Terrace floor (pale paving), as a fan from the middle.
for (let i = 0; i < OUT.length; i++) {
  const a = OUT[i], b = OUT[(i + 1) % OUT.length]
  tri(trim, [0, 0, BASE], [...b, BASE], [...a, BASE])
}

// ---------------------------------------------------------------------------
// The church: nave with a red tile roof, the front between the towers.
const X = 16, Y0 = -28, Y1 = 22, H = 17
box(wall, -X, X, Y0, Y1, BASE, H, null)
box(trim, -X - 0.3, X + 0.3, Y0 - 0.3, Y1, H - 0.8, H, null)
quad(tile, [X + 0.4, Y0 - 0.4, H], [X + 0.4, Y1, H], [0, Y1, 21.5], [0, Y0 - 0.4, 21.5])
quad(tile, [-X - 0.4, Y1, H], [-X - 0.4, Y0 - 0.4, H], [0, Y0 - 0.4, 21.5], [0, Y1, 21.5])
tri(wall, [X, Y0 - 0.3, H], [-X, Y0 - 0.3, H], [0, Y0 - 0.3, 21.5])
for (const s of [1, -1]) for (let y = Y0 + 4; y < Y1 - 2; y += 6.5) {
  const a: XY = s > 0 ? [X, Y0] : [-X, Y1], b: XY = s > 0 ? [X, Y1] : [-X, Y0]
  arch(win, a, b, s > 0 ? y - Y0 : Y1 - y, 1.8, 9.5, 14.5)
}
// The front, between the towers: two orders of pilasters, three doors, the
// rose window, the pediment and the angel.
{
  const FY = 28.6, fx0 = -11.8, fx1 = 7.8
  box(wall, fx0, fx1, Y1, FY, BASE, H + 1, null)
  const a: XY = [fx1, FY], b: XY = [fx0, FY] // outside (+y) on the right walking +x→-x? a→b runs -x: right is +y. Good.
  const L = fx1 - fx0, mid = L / 2
  arch(trim, a, b, mid, 3.6, BASE, BASE + 6.4, true, 0.03); arch(win, a, b, mid, 2.8, BASE, BASE + 5.8, true, 0.06)
  for (const d of [-6.2, 6.2]) { arch(trim, a, b, mid + d, 2.6, BASE, BASE + 5.0, true, 0.03); arch(win, a, b, mid + d, 2.0, BASE, BASE + 4.6, true, 0.06) }
  for (const d of [-8.7, -3.6, 3.6, 8.7]) box(trim, fx1 - (mid + d) - 0.45, fx1 - (mid + d) + 0.45, FY, FY + 0.5, BASE, H + 0.5, null)
  // Rose window, a twelve-sided disc.
  const c: XY = [fx1 - mid, 0], zc = BASE + 9.4
  const rp: V3[] = Array.from({ length: 12 }, (_, k) => [c[0] + 1.5 * Math.cos((k * Math.PI) / 6), FY + 0.06, zc + 1.5 * Math.sin((k * Math.PI) / 6)])
  for (let k = 1; k < 11; k++) tri(win, rp[0], rp[k], rp[k + 1])
  box(trim, fx0 - 0.3, fx1 + 0.3, FY - 0.3, FY + 0.6, H + 1, H + 1.6, trim)
  const zp = H + 1.6, zt = 21
  tri(trim, [fx0 + 3, FY + 0.3, zp], [fx1 - 3, FY + 0.3, zp], [c[0], FY + 0.3, zt])
  quad(tile, [c[0], FY + 0.3, zt], [c[0], Y1, zt], [fx1 - 3, Y1, zp], [fx1 - 3, FY + 0.3, zp])
  quad(tile, [c[0], Y1, zt], [c[0], FY + 0.3, zt], [fx0 + 3, FY + 0.3, zp], [fx0 + 3, Y1, zp])
  // The angel: a figure on a pedestal with raised wings.
  const ax = c[0], ay = FY - 0.4
  box(trim, ax - 0.6, ax + 0.6, ay - 0.6, ay + 0.6, zt - 0.3, zt + 0.6)
  box(statue, ax - 0.35, ax + 0.35, ay - 0.3, ay + 0.3, zt + 0.6, zt + 2.6)
  box(statue, ax - 0.2, ax + 0.2, ay - 0.2, ay + 0.2, zt + 2.6, zt + 3.0)
  for (const s of [-1, 1]) {
    const w0: V3 = [ax + s * 0.3, ay - 0.1, zt + 2.2], w1: V3 = [ax + s * 1.3, ay - 0.1, zt + 3.6], w2: V3 = [ax + s * 0.9, ay - 0.1, zt + 1.6]
    if (s > 0) { tri(statue, w0, w2, w1); tri(statue, w0, w1, w2) } else { tri(statue, w0, w1, w2); tri(statue, w0, w2, w1) }
  }
}

// ---------------------------------------------------------------------------
// The towers: three stages and a domed top with its lantern.
for (const [cx, cy] of [[11.8, 25.5], [-15.75, 25.3]] as XY[]) {
  const stages: [number, number, number][] = [[4.0, BASE, 22], [3.6, 22.4, 27.5], [3.0, 28.0, 31.5]]
  stages.forEach(([h, z0, z1], i) => {
    box(wall, cx - h, cx + h, cy - h, cy + h, z0, z1, null)
    box(trim, cx - h - 0.35, cx + h + 0.35, cy - h - 0.35, cy + h + 0.35, z1 - 0.1, z1 + 0.45, trim)
    const fr: [XY, XY][] = [[[cx + h, cy + h], [cx - h, cy + h]], [[cx + h, cy - h], [cx + h, cy + h]], [[cx - h, cy - h], [cx + h, cy - h]], [[cx - h, cy + h], [cx - h, cy - h]]]
    for (const [a, b] of fr) {
      if (i === 0) arch(win, a, b, h, 1.3, 15.5, 19.5)
      if (i === 1) arch(trim, a, b, h, 1.4, 24.0, 25.4, true, 0.04) // round clock face / oculus
      if (i === 2) arch(win, a, b, h, 2.0, 28.4, 31.0)
    }
  })
  lathe(wall, cx, cy, [[2.7, 31.9], [2.7, 33.2], [2.9, 33.5], [2.6, 33.6]], 12)
  lathe(dome, cx, cy, [[2.6, 33.6], [2.5, 34.8], [1.9, 35.9], [1.0, 36.5], [0.5, 36.6]], 12)
  lathe(wall, cx, cy, [[0.6, 36.5], [0.6, 37.6], [0.75, 37.8], [0, 38.0]], 8)
  box(trim, cx - 0.08, cx + 0.08, cy - 0.08, cy + 0.08, 38.0, 39.5)
  box(trim, cx - 0.4, cx + 0.4, cy - 0.08, cy + 0.08, 38.9, 39.05)
}
// Crossing dome (OSM part).
lathe(wall, -0.7, -2.2, [[4.4, 19], [4.4, 21]], 12)
lathe(dome, -0.7, -2.2, [[4.6, 21], [3.6, 22.4], [1.8, 23.1], [0, 23.3]], 12)

const flood = (_p: V3, n: V3): number => (n[2] > 0.7 ? 0.2 : 1)
const parts = [
  { part: wall, material: { ...finish('catedral-yellow', 0xf1e1ad), floodlight: flood } },
  { part: trim, material: { ...finish('catedral-trim', 0xfaf2dc), floodlight: flood } },
  { part: win, material: PALETTE.window },
  { part: tile, material: PALETTE.terracotta },
  { part: dome, material: { ...finish('catedral-dome', 0xc9a46a), floodlight: flood } },
  { part: statue, material: { ...finish('angel-stone', 0xf4f1ea), floodlight: () => 1 } },
]
const triangles = parts.reduce((s, { part }) => s + part.triangles, 0)
if (triangles > 5000) throw new Error(`Triangle budget exceeded: ${triangles}`)
const glb = writeGlb('Catedral de Santiago de Cuba', parts, {
  license: 'CC0-1.0', frame: 'Y up, -Z north, +X east, metres; origin at the ground anchor', bearing: 3, osm: 'way/39075144', height: 39.5,
})
const out = new URL('../models/santiago-de-cuba-catedral.glb', import.meta.url).pathname
await Bun.write(out, glb)
console.log(`${out}: ${triangles} triangles, ${glb.length} bytes (${(glb.length / 1024).toFixed(1)} KiB)`)
