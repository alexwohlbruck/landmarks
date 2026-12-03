/**
 * Iglesia Parroquial de la Santísima Trinidad, Plaza Mayor, Trinidad —
 * procedural, CC0-1.0, no textures.
 * bun generators/trinidad-santisima-trinidad.ts
 *
 * Map frame: x east, y north, z up, metres; bearing 45°, the outline's
 * axis. Anchor at the area centroid of OSM way/839908658: -79.9839451,
 * 21.8053478. The model's -y side (225°) is the front on the Plaza Mayor
 * (OSM puts the plaza to the south-west).
 *
 * Evidence
 * - OSM (measured): way/839908658 (building=church, 2 levels): the front
 *   block x -10.3…11.6 projecting to y -28; the side aisles to x ±15.8,
 *   y -21.6…27.
 * - Published: built 1814–1892 on the site of the old church (Wikipedia,
 *   "Iglesia Parroquial de la Santísima Trinidad").
 * - Photos (Wikimedia Commons; looked at, not traced):
 *   front from the west, Dudva, CC0,
 *     https://commons.wikimedia.org/wiki/File:Iglesia_Parroquial_de_la_Sant%C3%ADsima_Trinidad_2024.jpg;
 *   across the plaza, Maesi64, CC0, https://commons.wikimedia.org/wiki/File:Plaza_Mayor_-_Trinidad_-_01.jpg;
 *   front, Schwarzenfelder, CC BY-SA 4.0, https://commons.wikimedia.org/wiki/File:Plaza_Mayor_(Trinidad).jpg.
 *
 * Numbers (estimated from the front photos against OSM's 21.9 m front)
 * - A terracotta-red plinth 1.2 m high with steps along the front.
 * - Front: lower order to 10.5 with five bays (three arched doors, two
 *   blind bays), cornice; the upper centre 11 m wide to 18.5 with an arched
 *   window, curved volutes down to the side bays, the pediment to 21.6 and
 *   a cross to 23.
 * - Aisles: pale green walls to 9 with their own cornice; tile roofs, the
 *   nave's low gable to 14.8, hidden behind the front.
 *
 * Night: floodlit (`_FLOODLIGHT`); windows glow.
 */
import { Part, writeGlb, type V3 } from './mesh'
import { finish, PALETTE } from './palette'

type XY = [number, number]
const cream = new Part(), white = new Part(), green = new Part(), win = new Part(), tile = new Part(), plinth = new Part()
function tri(p: Part, a: V3, b: V3, c: V3) { p.tri(a, b, c) }
function quad(p: Part, a: V3, b: V3, c: V3, d: V3) { tri(p, a, b, c); tri(p, a, c, d) }
function box(p: Part, x0: number, x1: number, y0: number, y1: number, z0: number, z1: number, top: Part | null = p) {
  quad(p, [x0, y0, z0], [x1, y0, z0], [x1, y0, z1], [x0, y0, z1])
  quad(p, [x1, y0, z0], [x1, y1, z0], [x1, y1, z1], [x1, y0, z1])
  quad(p, [x1, y1, z0], [x0, y1, z0], [x0, y1, z1], [x1, y1, z1])
  quad(p, [x0, y1, z0], [x0, y0, z0], [x0, y0, z1], [x0, y1, z1])
  if (top) quad(top, [x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1])
}
/** A panel on the front plane (facing -y) at y, centred at x; arched or square. */
function front(p: Part, y: number, x: number, w: number, z0: number, z1: number, arch = true) {
  const r = w / 2, sp = arch ? z1 - r : z1
  quad(p, [x - r, y, z0], [x + r, y, z0], [x + r, y, sp], [x - r, y, sp])
  if (arch) for (let k = 0; k < 8; k++) {
    const a0 = (k * Math.PI) / 8, a1 = ((k + 1) * Math.PI) / 8
    tri(p, [x, y, sp], [x + r * Math.cos(a0), y, sp + r * Math.sin(a0)], [x + r * Math.cos(a1), y, sp + r * Math.sin(a1)])
  }
}
/** A flat outline (x, z) on the plane y, facing -y, extruded t back. */
function slab(p: Part, pts: XY[], y: number, t: number) {
  const c: XY = [pts.reduce((s, q) => s + q[0], 0) / pts.length, pts.reduce((s, q) => s + q[1], 0) / pts.length]
  for (let i = 0; i < pts.length; i++) {
    const a = pts[i], b = pts[(i + 1) % pts.length]
    tri(p, [c[0], y, c[1]], [a[0], y, a[1]], [b[0], y, b[1]])
    quad(p, [b[0], y, b[1]], [a[0], y, a[1]], [a[0], y + t, a[1]], [b[0], y + t, b[1]])
  }
}

const XC = 0.65, FY = -28, HF = 10.5
// Plinth and steps along the front.
box(plinth, -16, 16, FY - 3.0, FY + 0.01, 0, 1.5)
for (let k = 0; k < 3; k++) box(plinth, -8 + XC, 8 + XC, FY - 3 - (k + 1) * 0.5, FY - 3 - k * 0.5, 0, 1.5 - (k + 1) * 0.25)
// Nave body with a tile gable roof.
box(cream, -10.3, 11.6, FY, 27, 1.2, 12, null)
quad(tile, [11.9, FY + 1, 12], [11.9, 27.2, 12], [XC, 27.2, 14.8], [XC, FY + 1, 14.8])
quad(tile, [-10.6, 27.2, 12], [-10.6, FY + 1, 12], [XC, FY + 1, 14.8], [XC, 27.2, 14.8])
tri(cream, [11.6, 27, 12], [-10.3, 27, 12], [XC, 27, 14.8])
// Aisles: pale green, to 9, lean-to tile roofs against the nave.
for (const s of [-1, 1]) {
  const x0 = s > 0 ? 11.6 : -15.8, x1 = s > 0 ? 15.8 : -10.3
  box(green, x0, x1, -21.6, 27, 1.2, 9, null)
  box(white, x0 - 0.2, x1 + 0.2, -21.8, 27.2, 8.4, 9.0, null)
  const outer = s > 0 ? x1 : x0, inner = s > 0 ? x0 : x1
  if (s > 0) quad(tile, [inner, -21.6, 11.5], [outer + 0.3, -21.6, 9], [outer + 0.3, 27, 9], [inner, 27, 11.5])
  else quad(tile, [outer - 0.3, -21.6, 9], [inner, -21.6, 11.5], [inner, 27, 11.5], [outer - 0.3, 27, 9])
  for (let y = -17; y < 25; y += 6) quad(win, [outer + s * 0.05, y - 0.6, 4], [outer + s * 0.05, y + 0.6, 4], [outer + s * 0.05, y + 0.6, 6.6], [outer + s * 0.05, y - 0.6, 6.6].map((v, i) => v) as V3)
  // aisle fronts, set back
  box(green, x0, x1, -21.6, -21.5, 1.2, 9, null)
}
// The front: lower order with five bays between white pilasters.
{
  const y = FY - 0.02
  for (const dx of [-10.9, -6.6, -2.2, 2.2, 6.6, 10.9]) box(white, XC + dx - 0.55, XC + dx + 0.55, FY - 0.45, FY, 1.2, HF, null)
  box(white, -10.6, 11.9, FY - 0.6, FY, HF, HF + 0.8) // cornice
  for (const dx of [-4.4, 0, 4.4]) { front(white, y - 0.01, XC + dx, 3.2, 1.2, 7.6); front(win, y - 0.05, XC + dx, 2.4, 1.2, 7.0) }
  for (const dx of [-8.75, 8.75]) front(win, y - 0.03, XC + dx, 1.1, 5.0, 7.6, false)
  // Upper centre with the volutes, the arched window, the pediment.
  const W = 5.6
  slab(cream, [[XC - W, HF + 0.8], [XC + W, HF + 0.8], [XC + W, 18.5], [XC - W, 18.5]], FY + 0.6, 1.0)
  for (const s of [-1, 1]) {
    const v: XY[] = [[XC + s * W, HF + 0.8], [XC + s * (W + 3.2), HF + 0.8], [XC + s * (W + 2.6), HF + 1.8], [XC + s * (W + 1.2), HF + 2.6], [XC + s * W, HF + 5.6]]
    slab(cream, s > 0 ? v : [...v].reverse(), FY + 0.6, 1.0)
  }
  for (const dx of [-W + 0.4, -2, 2, W - 0.4]) box(white, XC + dx - 0.45, XC + dx + 0.45, FY + 0.2, FY + 0.6, HF + 0.8, 18.5, null)
  front(win, FY + 0.55, XC, 1.8, 12.4, 16.6)
  box(white, XC - W - 0.3, XC + W + 0.3, FY + 0.1, FY + 1.6, 18.5, 19.1)
  const P: XY[] = [[XC - W - 0.3, 19.1], [XC + W + 0.3, 19.1], [XC, 21.6]]
  slab(white, P, FY + 0.1, 1.5)
  box(white, XC - 0.1, XC + 0.1, FY + 0.7, FY + 0.9, 21.6, 23)
  box(white, XC - 0.5, XC + 0.5, FY + 0.7, FY + 0.9, 22.3, 22.5)
}

const flood = (_p: V3, n: V3): number => (n[2] > 0.7 ? 0.2 : 1)
const parts = [
  { part: cream, material: { ...finish('trinidad-cream', 0xf3e7b5), floodlight: flood } },
  { part: white, material: { ...finish('white-trim', 0xfbf6ea), floodlight: flood } },
  { part: green, material: { ...finish('trinidad-green', 0xdde3be), floodlight: flood } },
  { part: win, material: PALETTE.window },
  { part: tile, material: PALETTE.terracotta },
  { part: plinth, material: finish('plinth-red', 0xb77a62) },
]
const triangles = parts.reduce((s, { part }) => s + part.triangles, 0)
const glb = writeGlb('Iglesia Parroquial de la Santísima Trinidad', parts, {
  license: 'CC0-1.0', frame: 'Y up, -Z north, +X east, metres; origin at the ground anchor', bearing: 45, osm: 'way/839908658', height: 23,
})
const out = new URL('../models/trinidad-santisima-trinidad.glb', import.meta.url).pathname
await Bun.write(out, glb)
console.log(`${out}: ${triangles} triangles, ${glb.length} bytes (${(glb.length / 1024).toFixed(1)} KiB)`)
