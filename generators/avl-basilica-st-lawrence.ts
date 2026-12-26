/**
 * Basilica of St. Lawrence, 97 Haywood Street, Asheville (Rafael Guastavino
 * with Richard Sharp Smith, 1905-1909) — original procedural geometry,
 * CC0-1.0, no textures.
 * bun generators/avl-basilica-st-lawrence.ts   (writes the low and the detail GLB)
 *
 * Map frame: x, y, z up, metres; catalog bearing 336.1, so the Haywood
 * Street front faces -y. Anchor = centroid of OSM way/381235788.
 *
 * What makes it recognisable: the wide, shallow elliptical dome in green
 * copper behind a curved red-brick wall; two square brick front towers with
 * arched belfries, balustrades, round drums and dark ribbed domes with
 * lanterns and crosses; the pedimented centre with its rose window, four pale
 * columns, three statues and carved tympanum; the grey rock-faced base that
 * grows as the hill falls away to the rear.
 *
 * Evidence
 * - OSM: way/381235788 for the plan (39 x 19 m). The lidar and the outline
 *   differ by about 1.8 m along the length; the model follows the lidar.
 *   way/381235789 beside it is the rectory, a separate red-tiled brick house
 *   with open ground between, and is not modelled.
 * - Lidar: USGS 3DEP NC_Phase5_Buncombe_2017, 0.5 m grid. y = 0 is 9.7 m over
 *   its ground_min, the ground at the north-east rear corner. Measured from
 *   there: ground 5.0 at the front, 3.3 west, 0.7 rear; tower shafts 15.7,
 *   belfry cornice 23.4, balustrade 24.5-25, drums 26.2, lantern 29.6; side
 *   walls and rear 12.8; the ellipse wall 16.5; dome 19.8, skylight 20.5;
 *   pediment 18.1; chapel lanterns 18; the porch to the rectory 8.4.
 * - Published: the dome spans 58 by 82 feet (17.7 x 25 m) (Wikipedia; National
 *   Register), which agrees with the lidar's wall ellipse.
 * - Estimated from photos scaled to the lidar heights: every opening, string
 *   course, column and statue; the cross tips (31.2); the top of the stone
 *   base (5.4).
 * - Colours from the photos. The tiles of the famous vault are its inside; the
 *   outside is standing-seam copper.
 *
 * Photos (all evidence)
 *  - Church of St. Lawrence, Teemu008, CC BY-SA 2.0
 *    https://www.flickr.com/photos/43943756@N07/7851211700
 *  - Basilica of St. Lawrence, Asheville NC, Tim Brown Architecture, CC BY 2.0
 *    https://www.flickr.com/photos/11381771@N04/3589767720
 *    https://www.flickr.com/photos/11381771@N04/3589771158
 *    https://www.flickr.com/photos/11381771@N04/3588961215
 *    https://www.flickr.com/photos/11381771@N04/14941551240
 *  - Basilica of Saint Lawrence Asheville 1.jpg, Stilfehler, CC BY-SA 4.0
 *    https://commons.wikimedia.org/wiki/File:Basilica_of_Saint_Lawrence_Asheville_1.jpg
 *  - St. Lawrence Basilica Asheville 2025d.jpg and 2025e.jpg, Antony-22,
 *    CC BY-SA 4.0 (black sheeting covers storm damage; not modelled)
 *    https://commons.wikimedia.org/wiki/File:St._Lawrence_Basilica_Asheville_2025d.jpg
 *    https://commons.wikimedia.org/wiki/File:St._Lawrence_Basilica_Asheville_2025e.jpg
 *  - The Basilica of St. Lawrence, Asheville, NC (32870372438).jpg and
 *    (46745741891).jpg, Warren LeMay, CC0
 *    https://commons.wikimedia.org/wiki/File:The_Basilica_of_St._Lawrence,_Asheville,_NC_(32870372438).jpg
 *    https://commons.wikimedia.org/wiki/File:The_Basilica_of_St._Lawrence,_Asheville,_NC_(46745741891).jpg
 *  - USGS NAIP aerial, public domain. No commercial imagery.
 *
 * Doubts: the west flank behind the rectory is mirrored from the east; the
 * roofs between the ellipse and the chapels are read from lidar only.
 */
import { Part, writeGlb, type V3 } from './mesh'
import { PALETTE, finish } from './palette'

const ID = 'avl-basilica-st-lawrence'
type P2 = [number, number]

function face(p: Part, pts: V3[], n: V3) {
  let gx = 0, gy = 0, gz = 0
  for (let i = 0; i < pts.length; i++) {
    const a = pts[i], b = pts[(i + 1) % pts.length]
    gx += (a[1] - b[1]) * (a[2] + b[2]); gy += (a[2] - b[2]) * (a[0] + b[0]); gz += (a[0] - b[0]) * (a[1] + b[1])
  }
  const q = gx * n[0] + gy * n[1] + gz * n[2] >= 0 ? pts : [...pts].reverse()
  for (let i = 1; i < q.length - 1; i++) p.tri(q[0], q[i], q[i + 1])
}
function box(p: Part, x0: number, x1: number, y0: number, y1: number, z0: number, z1: number, bottom = true) {
  if (x0 > x1) [x0, x1] = [x1, x0]
  prism(p, [[x0, y0], [x1, y0], [x1, y1], [x0, y1]], z0, z1, bottom)
}
/** A convex counter-clockwise plan, extruded, with its top. */
function prism(p: Part, P: P2[], z0: number, z1: number, bottom = false) {
  walls(p, P, z0, z1)
  face(p, P.map(([x, y]) => [x, y, z1] as V3), [0, 0, 1])
  if (bottom) face(p, P.map(([x, y]) => [x, y, z0] as V3), [0, 0, -1])
}
function walls(p: Part, P: P2[], z0: number, z1: number, inward = false) {
  P.forEach((a, i) => {
    const b = P[(i + 1) % P.length], s = inward ? -1 : 1
    face(p, [[...a, z0], [...b, z0], [...b, z1], [...a, z1]], [s * (b[1] - a[1]), s * (a[0] - b[0]), 0])
  })
}
/** A ring between two plans with the same corner count: walls and top. */
function rim(p: Part, out: P2[], inn: P2[], z0: number, z1: number, soffit = false) {
  walls(p, out, z0, z1); walls(p, inn, z0, z1, true)
  out.forEach((a, i) => {
    const j = (i + 1) % out.length
    face(p, [[...a, z1], [...out[j], z1], [...inn[j], z1], [...inn[i], z1]], [0, 0, 1])
    if (soffit) face(p, [[...a, z0], [...out[j], z0], [...inn[j], z0], [...inn[i], z0]], [0, 0, -1])
  })
}
/** A turned solid, elliptical when ax and ay differ; smooth-shaded. */
function lathe(p: Part, cx: number, cy: number, prof: P2[], seg: number, ax = 1, ay = 1, smooth = true) {
  for (let k = 0; k + 1 < prof.length; k++) {
    const [r0, z0] = prof[k], [r1, z1] = prof[k + 1]
    const nr = z1 - z0, nz = r0 - r1
    for (let i = 0; i < seg; i++) {
      const at = (j: number, r: number, z: number): V3 => { const t = (2 * Math.PI * j) / seg; return [cx + Math.cos(t) * r * ax, cy + Math.sin(t) * r * ay, z] }
      const nm = (j: number): V3 => { const t = (2 * Math.PI * j) / seg, v = [Math.cos(t) * nr / ax, Math.sin(t) * nr / ay, nz], l = Math.hypot(...v) || 1; return [v[0] / l, v[1] / l, v[2] / l] }
      const f = nm(i + 0.5), n0 = smooth ? nm(i) : f, n1 = smooth ? nm(i + 1) : f
      const A = at(i, r0, z0), B = at(i + 1, r0, z0), C = at(i + 1, r1, z1), D = at(i, r1, z1)
      if (r0 > 1e-6) p.tri(A, B, r1 > 1e-6 ? C : D, undefined, undefined, undefined, [n0, n1, r1 > 1e-6 ? n1 : f])
      if (r1 > 1e-6) p.tri(A, C, D, undefined, undefined, undefined, [r0 > 1e-6 ? n0 : f, n1, n0])
    }
  }
}
/** A shape [u, z] standing on a wall at c with outward normal n, u to the right from outside; extruded d. */
function onWall(p: Part, c: P2, n: P2, shape: P2[], d: number, from = 0) {
  const l = Math.hypot(...n), nx = n[0] / l, ny = n[1] / l
  const at = ([u, z]: P2, o: number): V3 => [c[0] - ny * u + nx * o, c[1] + nx * u + ny * o, z]
  face(p, shape.map((s) => at(s, d)), [nx, ny, 0])
  if (d - from < 0.08) return
  let area = 0
  shape.forEach((a, i) => { const b = shape[(i + 1) % shape.length]; area += a[0] * b[1] - a[1] * b[0] })
  const s = Math.sign(area)
  shape.forEach((a, i) => {
    const b = shape[(i + 1) % shape.length], du = (b[1] - a[1]) * s, dz = (a[0] - b[0]) * s
    face(p, [at(a, from), at(b, from), at(b, d), at(a, d)], [-ny * du, nx * du, dz])
  })
}
const rect = (w: number, z0: number, z1: number, u = 0): P2[] => [[u - w / 2, z0], [u + w / 2, z0], [u + w / 2, z1], [u - w / 2, z1]]
const arch = (w: number, z0: number, spring: number, seg = 8, u = 0): P2[] => {
  const r = w / 2, a: P2[] = z0 < spring ? [[u - r, z0], [u + r, z0]] : []
  for (let i = 0; i <= seg; i++) { const t = (Math.PI * i) / seg; a.push([u + r * Math.cos(t), spring + r * Math.sin(t)]) }
  return a
}
const disc = (r: number, z: number, seg = 12, u = 0): P2[] => Array.from({ length: seg }, (_, i) => { const t = (2 * Math.PI * (i + 0.5)) / seg; return [u + r * Math.cos(t), z + r * Math.sin(t)] })
const grow = (P: P2[], c: P2, d: number): P2[] => P.map(([x, y]) => [x + Math.sign(x - c[0]) * d, y + Math.sign(y - c[1]) * d])

const STONE = 5.4, AISLE = 12.8, CURVE = 16.5
const EC: P2 = [0, -2.2], EA = 10.1, EB = 13.2 // the ellipse wall
const T = { x: 6.75, y: -17.8 } // tower centres (mirrored)
const FRONT = -20.7

function build(det: boolean) {
  const m = { brick: new Part(), trim: new Part(), grey: new Part(), patina: new Part(), window: new Part(), door: new Part() }
  const S = det ? 16 : 8, half = det ? 12 : 8, small = det ? 12 : 6
  const both = (f: (s: 1 | -1) => void) => { f(1); f(-1) }
  /** A window with a raised brick surround and, close up, its pale frame. */
  const win = (c: P2, n: P2, shape: P2[], around?: P2[], sill = true, base = 0) => {
    let d = base
    if (around && det) { onWall(m.brick, c, n, around, base + 0.14, base - 0.4); d = base + 0.14 }
    onWall(m.window, c, n, shape, d + 0.04)
    if (det && sill) { const us = shape.map((s) => s[0]), z = Math.min(...shape.map((s) => s[1])); onWall(m.trim, c, n, [[Math.min(...us) - 0.1, z - 0.16], [Math.max(...us) + 0.1, z - 0.16], [Math.max(...us) + 0.1, z], [Math.min(...us) - 0.1, z]], d + 0.16, d - 0.1) }
  }
  const bar = (c: P2, n: P2, shape: P2[], d: number) => { if (det) onWall(m.trim, c, n, shape, d) }
  const ball = (x: number, y: number, z: number, r = 0.24) => {
    if (!det) { lathe(m.trim, x, y, [[r * 0.5, z], [r * 1.1, z + r * 1.4], [0, z + r * 2.6]], 4); return }
    lathe(m.trim, x, y, [[r * 0.7, z], [r * 0.45, z + r * 0.6], [r, z + r * 1.5], [r * 0.7, z + r * 2.2], [0, z + r * 2.5]], 8)
  }
  const cross = (p: Part, x: number, y: number, z: number, h: number, w: number, t: number, alongY = false) => {
    box(p, x - t, x + t, y - t, y + t, z, z + h)
    if (alongY) box(p, x - t, x + t, y - w, y + w, z + h * 0.6, z + h * 0.6 + 2 * t)
    else box(p, x - w, x + w, y - t, y + t, z + h * 0.6, z + h * 0.6 + 2 * t)
  }
  const statue = (x: number, y: number, z: number, h: number, lean: number) => {
    box(m.trim, x - 0.36, x + 0.36, y - 0.36, y + 0.36, z, z + h * 0.12)
    const b = z + h * 0.12, g = h * 0.88, sg = det ? 8 : 5
    lathe(m.trim, x, y, [[0.36, b], [0.27, b + g * 0.45], [0.36, b + g * 0.74], [0.13, b + g * 0.84]], sg)
    lathe(m.trim, x, y, [[0.1, b + g * 0.82], [0.17, b + g * 0.92], [0, b + g]], sg)
    if (det) { // forearms and what is held across the chest
      box(m.trim, x + lean * 0.05, x + lean * 0.42, y - 0.42, y - 0.1, b + g * 0.5, b + g * 0.6)
      box(m.trim, x + lean * 0.2, x + lean * 0.34, y - 0.48, y - 0.34, b + g * 0.3, b + g * 0.78)
    }
  }

  // ---- the body: side walls, rounded rear corners, the rear block
  const body: P2[] = [[-9.5, -15.2], [9.5, -15.2], [9.5, 14]]
  const R = 2.8, corner = det ? 8 : 5
  for (let i = 1; i <= corner; i++) { const t = (Math.PI / 2) * (i / corner); body.push([6.7 + R * Math.cos(t), 14 + R * Math.sin(t)]) }
  for (let i = 0; i <= corner; i++) { const t = Math.PI / 2 + (Math.PI / 2) * (i / corner); body.push([-6.7 + R * Math.cos(t), 14 + R * Math.sin(t)]) }
  const rad = (P: P2[], d: number): P2[] => P.map(([x, y]) => { // offset, exact on the straight sides and round the corners
    const dx = x > 6.7 ? x - 6.7 : x < -6.7 ? x + 6.7 : 0, dy = y > 14 ? y - 14 : 0, l = Math.hypot(dx, dy) || 1
    return [x + (dx / l) * d, y + (dy / l) * d - (y < -15 ? d : 0)]
  })
  prism(m.grey, rad(body, 0.12), 0, STONE - 0.2)
  rim(m.trim, rad(body, 0.24), rad(body, -0.1), STONE - 0.2, STONE + 0.1)
  prism(m.brick, body, STONE - 0.1, AISLE - 0.7)
  face(m.grey, rad(body, -0.3).map(([x, y]) => [x, y, AISLE - 0.66] as V3), [0, 0, 1])
  rim(m.brick, rad(body, 0.02), rad(body, -0.35), AISLE - 0.72, AISLE)
  rim(m.brick, rad(body, 0.22), rad(body, -0.05), AISLE - 1.15, AISLE - 0.8, det)
  // rear block
  const rb: P2[] = [[-4.9, 15.5], [4.9, 15.5], [4.9, 18.6], [-4.9, 18.6]], rc: P2 = [0, 17]
  prism(m.grey, grow(rb, rc, 0.12), 0, STONE - 0.1)
  box(m.trim, -5.12, 5.12, 15.4, 18.82, STONE - 0.1, STONE + 0.12)
  prism(m.brick, rb, STONE, AISLE + 0.35)
  box(m.brick, -5.12, 5.12, 15.4, 18.82, AISLE - 0.8, AISLE - 0.4)
  if (det) { box(m.brick, -5.02, 5.02, 15.4, 18.72, 8.85, 9.1); rim(m.brick, rad(body, 0.1), rad(body, -0.05), 8.85, 9.1) }
  const REAR: P2 = [0, 1]
  for (const x of [2.7, -2.7]) {
    const c: P2 = [x, 18.6]
    win(c, REAR, arch(1.15, 6.2, 7.95, half), arch(1.75, 6.05, 7.95, half))
    win(c, REAR, disc(0.42, 10.4), disc(0.68, 10.4), false)
    if (det) { bar(c, REAR, rect(1.15, 7.85, 7.95), 0.2) }
    if (x > 0) { onWall(m.door, [x, 18.72], REAR, rect(1.1, 0.9, 3.3), 0.04); onWall(m.window, [x, 18.72], REAR, arch(1.1, 3.3, 3.32, 6).map(([u, z]) => [u, 3.32 + (z - 3.32) * 0.5]), 0.04); box(m.grey, x - 1, x + 1, 18.6, 19.9, 0, 0.9) }
    else { onWall(m.window, [x, 18.72], REAR, rect(1.1, 1.7, 4), 0.04); if (det) { onWall(m.trim, [x, 18.72], REAR, rect(1.1, 2.8, 2.9), 0.08); onWall(m.trim, [x, 18.72], REAR, rect(1.35, 1.52, 1.7), 0.14, -0.1) } }
  }
  both((s) => { // the window in each rounded corner's base
    const t = Math.PI * 0.42, q = Math.cos(Math.PI / 4 / corner)
    const n: P2 = [s * Math.cos(t), Math.sin(t)], c: P2 = [s * (6.7 + (R + 0.12) * q * Math.cos(t)), 14 + (R + 0.12) * q * Math.sin(t)]
    onWall(m.trim, c, n, rect(1.25, 1.6, 4.1), 0.1, -0.3); onWall(m.window, c, n, rect(0.95, 1.75, 3.95), 0.14)
  })

  // ---- the ellipse wall, its cornice and parapet
  const N = det ? 48 : 24
  const ell = (d: number): P2[] => Array.from({ length: N }, (_, i) => { const t = (2 * Math.PI * i) / N; return [EC[0] + (EA + d) * Math.cos(t), EC[1] + (EB + d) * Math.sin(t)] })
  walls(m.brick, ell(-0.35), AISLE - 0.8, CURVE)
  rim(m.brick, ell(0.12), ell(-0.4), CURVE - 1.2, CURVE - 0.75, true)
  rim(m.trim, ell(-0.3), ell(-0.85), CURVE - 0.05, CURVE + 0.12, true)
  walls(m.brick, ell(-0.8), CURVE - 0.7, CURVE, true)
  // the dome, from the gutter behind the parapet to the skylight
  const g = 1.0, prof: P2[] = []
  const K = det ? 10 : 6
  for (let k = 0; k <= K; k++) { const f = 1 - k / K; prof.push([Math.max(f, 0.09), 16 + 3.85 * (1 - f * f)]) }
  rim(m.patina, ell(-0.8), ell(-g - 0.05), 15.95, 16.0)
  lathe(m.patina, EC[0], EC[1], prof, N, EA - g, EB - g)
  lathe(m.trim, EC[0], EC[1], [[1, 19.7], [1, 20.05], [0.7, 20.35], [0, 20.5]], S, 0.95, 1.2)
  if (det) for (let i = 0; i < 32; i++) { // standing seams
    const t = (2 * Math.PI * (i + 0.5)) / 32, c = Math.cos(t), s = Math.sin(t), w = 0.07
    for (let k = 0; k + 3 < prof.length; k += 2) {
      const a = prof[k], b = prof[k + 2], q = (r: number, z: number, o: number, h: number): V3 => [EC[0] + c * r * (EA - g) - s * o, EC[1] + s * r * (EB - g) + c * o, z + h]
      const top = [q(a[0], a[1], -w, 0.13), q(a[0], a[1], w, 0.13), q(b[0], b[1], w, 0.13), q(b[0], b[1], -w, 0.13)]
      face(m.patina, top, [0, 0, 1])
      for (const o of [-w, w]) face(m.patina, [q(a[0], a[1], o, 0.13), q(b[0], b[1], o, 0.13), q(b[0], b[1], o, -0.12), q(a[0], a[1], o, -0.12)], [-s * o, c * o, 0])
    }
  }
  /** A point and normal on the ellipse wall at a height y in plan. */
  const on = (y: number, s: number): [P2, P2] => {
    const t = Math.asin((y - EC[1]) / EB), a = EA - 0.35, b = EB - 0.35
    return [[s * a * Math.cos(t), EC[1] + b * Math.sin(t)], [s * Math.cos(t) / a, Math.sin(t) / b]]
  }
  both((s) => {
    for (const [y, w] of [[-9.2, 2.6], [4.2, 2.4], [-12.2, 1.6], [7.4, 1.8]] as P2[]) {
      const [c, n] = on(y, s)
      win(c, n, arch(w, 13.1, 13.1, half), arch(w + 0.8, 12.9, 13.1, half), false)
      if (det) for (const u of [-w / 6, w / 6]) bar(c, n, rect(0.09, 13.1, 13.1 + Math.sqrt(w * w / 4 - w * w / 36) - 0.05, u), 0.22)
    }
    for (const y of [-10.2, -6.0, 0.3, 4.9]) {
      const [c] = on(y, s)
      box(m.trim, c[0] * 0.965 - 0.32, c[0] * 0.965 + 0.32, y - 0.32, y + 0.32, CURVE - 0.2, 17.1); ball(c[0] * 0.965, y, 17.1, 0.26)
    }
    // the bay: a flat projection, tall window under a lunette, stone cross
    const X = 10.3, Y0 = -6.9, Y1 = 1.3, YC = -2.8, n: P2 = [s, 0], c: P2 = [s * X, YC]
    box(m.brick, s * 8.2, s * X, Y0, Y1, STONE - 0.1, 15.6, false)
    box(m.brick, s * 9.35, s * X, Y0, Y1, 15.5, CURVE, false) // clear of the dome and its gutter
    box(m.grey, s * 8.2, s * (X + 0.12), Y0 - 0.12, Y1 + 0.12, 0, STONE - 0.2, false)
    box(m.trim, s * 8.2, s * (X + 0.24), Y0 - 0.24, Y1 + 0.24, STONE - 0.2, STONE + 0.1)
    box(m.brick, s * 8.2, s * (X + 0.4), Y0 - 0.4, Y1 + 0.4, CURVE - 1.2, CURVE - 0.75)
    box(m.brick, s * 8.2, s * (X + 0.35), Y0 - 0.35, Y1 + 0.35, 12.35, 12.65)
    box(m.trim, s * 9.35, s * (X + 0.06), Y0 - 0.06, Y1 + 0.06, CURVE, CURVE + 0.14)
    for (const y of [Y0 + 0.75, Y1 - 0.75]) onWall(m.brick, [s * X, y], n, rect(1.4, STONE + 0.1, 12.4), 0.22, -0.05)
    win(c, n, rect(2.1, 7.6, 12.1), rect(2.7, 7.4, 12.35))
    win(c, n, arch(2.3, 13, 13, half), arch(3, 12.65, 13, half), false)
    if (det) {
      for (const u of [-0.36, 0.36]) { bar(c, n, rect(0.1, 7.6, 12.1, u), 0.22); bar(c, n, rect(0.1, 13, 14, u), 0.22) }
      for (const z of [8.7, 9.85, 11]) bar(c, n, rect(2.1, z, z + 0.1), 0.23)
    }
    onWall(m.trim, [s * (X + 0.12), YC], n, arch(2.3, 2.5, 3.3, half).map(([u, z]) => [u, z > 3.3 ? 3.3 + (z - 3.3) * 0.75 : z]), 0.1, -0.1)
    onWall(m.window, [s * (X + 0.12), YC], n, arch(2, 2.6, 3.3, half).map(([u, z]) => [u, z > 3.3 ? 3.3 + (z - 3.3) * 0.72 : z]), 0.14)
    box(m.trim, s * 9.4, s * 10.25, YC - 1, YC + 1, CURVE, 17.4); box(m.trim, s * 9.4, s * 10, YC - 0.5, YC + 0.5, 17.4, 18)
    cross(m.trim, s * 9.7, YC, 18, 1.5, 0.46, 0.12, true)
    for (const y of [Y0 + 0.6, Y1 - 0.6]) { box(m.trim, s * 9.4, s * 10.1, y - 0.35, y + 0.35, CURVE, 17.2); ball(s * 9.75, y, 17.2, 0.28) }

    // the side walls: recessed-looking panels, blind arches, a band
    const w: P2 = [s * 9.5, 0]
    onWall(m.brick, [s * 9.5, 13.1], n, rect(1.7, STONE + 0.1, AISLE - 1), 0.18, -0.05)
    if (det) {
      for (const [y0, y1] of [[-14.6, -7.2], [1.7, 12.2]] as P2[]) box(m.brick, s * 9.4, s * 9.64, y0, y1, 9.6, 9.85)
      for (const y of [-12.6, -9.4, 4, 8.6]) { onWall(m.brick, [w[0], y], n, arch(1.7, 7.6, 8.1, 8), 0.12, 0) }
    }
    onWall(m.window, [s * 9.5, 13.1], n, arch(0.95, 6.3, 8, half), 0.22)
    onWall(m.window, [s * 9.5, 13.1], n, disc(0.4, 10.4), 0.22)
    // chapel domes behind the ellipse
    const cx = s * 6.8, cy = 12.7
    lathe(m.patina, cx, cy, [[2.35, 12.1], [2.35, 12.7], [1.9, 13.3], [0.95, 13.75]], S)
    lathe(m.brick, cx, cy, [[0.88, 13.5], [0.88, 15.4], [1.08, 15.45], [1.08, 15.7]], S)
    lathe(m.patina, cx, cy, [[1.1, 15.7], [0.98, 16.2], [0.62, 16.62], [0, 16.8]], S)
    for (let i = 0; i < 6; i += det ? 1 : 2) { const t = (Math.PI * i) / 3 + 0.5; onWall(m.window, [cx + 0.87 * Math.cos(t), cy + 0.87 * Math.sin(t)], [Math.cos(t), Math.sin(t)], arch(0.46, 13.9, 14.85, det ? 6 : 2), 0.05) }
    cross(m.patina, cx, cy, 16.7, 1.15, 0.3, 0.07)
    box(m.brick, s * 4.4 - 0.55, s * 4.4 + 0.55, 8.9, 10, 12, 18.4); box(m.brick, s * 4.4 - 0.68, s * 4.4 + 0.68, 8.77, 10.13, 17.8, 18.1)
  })
  // the apse's low half-dome behind the ellipse
  lathe(m.patina, 0, 11, [[4.3, 12.1], [4.1, 13.3], [3, 14.2], [1.5, 14.8], [0, 15]], S)

  // ---- the front: tower shafts, the lower centre, the pedimented upper centre
  const F: P2 = [0, -1]
  both((s) => {
    const x0 = 3.6, x1 = 9.6, yb = -14.7
    box(m.grey, s * x0, s * (x1 + 0.12), FRONT - 0.12, yb, 0, STONE + 0.05, false)
    box(m.brick, s * x0, s * x1, FRONT, yb, STONE, 15.2, false)
    box(m.brick, s * x0, s * (x1 + 0.22), FRONT - 0.22, yb + 0.2, 14.95, 15.3)
    box(m.brick, s * x0, s * (x1 + 0.5), FRONT - 0.5, yb + 0.4, 15.3, 15.7)
    const n: P2 = [s, 0]
    for (const [z0, z1] of [[13.3, 14.7], [9.7, 11.1], [6.5, 7.9]] as P2[]) {
      win([s * 7.6, FRONT], F, rect(0.5, z0, z1)); win([s * x1, -17.8], n, rect(0.5, z0, z1))
      if (!det) { onWall(m.trim, [s * 7.6, FRONT], F, rect(0.8, z0 - 0.22, z0), 0.05); onWall(m.trim, [s * x1, -17.8], n, rect(0.8, z0 - 0.22, z0), 0.05) }
    }
    // corner lesenes of the shaft
    if (det) { onWall(m.brick, [s * 9.05, FRONT], F, rect(1.1, STONE, 14.95), 0.1, -0.05); for (const y of [FRONT + 0.55, yb - 0.55]) onWall(m.brick, [s * x1, y], n, rect(1.1, STONE, 14.95), 0.1, -0.05) }

    // upper stages
    const X = s * T.x, Y = T.y, sq = (h: number, z0: number, z1: number, p = m.brick) => box(p, X - h, X + h, Y - h, Y + h, z0, z1)
    sq(2.55, 15.6, 18.6); sq(2.95, 18.55, 18.95); sq(2.3, 18.9, 22.6); if (det) sq(2.62, 22.3, 22.6); sq(2.95, 22.6, 23.0); sq(3.12, 23.0, 23.35)
    for (const d of [[0, -1], [1, 0], [0, 1], [-1, 0]] as P2[]) {
      const c = (h: number): P2 => [X + d[0] * h, Y + d[1] * h]
      win(c(2.55), d, disc(0.5, 17.1, det ? 12 : 8), disc(0.82, 17.1), false)
      win(c(2.3), d, arch(1.05, 19.6, 21.55, small), arch(1.65, 19.45, 21.55, small))
      for (const u of [-1.95, 1.95]) {
        onWall(m.brick, c(2.3), d, rect(1.0, 18.9, 22.35, u), 0.26, -0.05)
        if (det) { onWall(m.brick, c(2.3), d, rect(0.7, 18.9, 22.35, u * 1.04), 0.4, 0.2); onWall(m.brick, c(2.3), d, rect(1.12, 21.5, 21.7, u), 0.46, -0.05); onWall(m.brick, c(2.55), d, rect(1.0, 15.7, 18.55, u * 1.05), 0.16, -0.05) }
      }
      // the balustrade: corner piers with balls, a rail on balusters between
      if (det) {
        onWall(m.brick, c(2.6), d, rect(3.2, 24.2, 24.4), 0.15, -0.15); onWall(m.brick, c(2.6), d, rect(3.2, 23.35, 23.5), 0.15, -0.15)
        for (let i = -3; i <= 3; i++) onWall(m.brick, c(2.6), d, rect(0.2, 23.5, 24.2, i * 0.44), 0.1, -0.1)
      } else onWall(m.brick, c(2.6), d, rect(3.4, 23.35, 24.4), 0.15, -0.2)
    }
    for (const i of [-1, 1]) for (const j of [-1, 1]) { box(m.brick, X + i * 2.3 - 0.55, X + i * 2.3 + 0.55, Y + j * 2.3 - 0.55, Y + j * 2.3 + 0.55, 23.3, 24.55); ball(X + i * 2.45, Y + j * 2.45, 24.55, 0.26) }
    // drum, dome, lantern, cross
    lathe(m.brick, X, Y, [[2.05, 23.3], [2.05, 25.55], [2.28, 25.65], [2.28, 26.0]], S + 2)
    for (let i = 0; i < 8; i += det ? 1 : 2) { const t = (Math.PI * i) / 4, q = 2.05 * Math.cos(Math.PI / (S + 2)); onWall(m.window, [X + q * Math.cos(t), Y + q * Math.sin(t)], [Math.cos(t), Math.sin(t)], arch(0.62, 24.3, 25, det ? 6 : 3), 0.09) }
    lathe(m.grey, X, Y, [[2.3, 26], [2.24, 26.35], [2.02, 27.0], [1.62, 27.6], [1.05, 28.05], [0.4, 28.25]], S + 2)
    if (det) for (let i = 0; i < 16; i++) { // the ribs
      const t = (2 * Math.PI * i) / 16, c = Math.cos(t), sn = Math.sin(t), P: P2[] = [[2.32, 26.05], [2.04, 27.05], [1.64, 27.66], [0.6, 28.3]], w = 0.05
      for (let k = 0; k < 3; k++) for (const o of [-1, 1]) {
        const q = ([r, z]: P2, e: number, u: number): V3 => [X + c * (r + e) - sn * u, Y + sn * (r + e) + c * u, z + e * 0.6]
        face(m.grey, [q(P[k], 0.1, 0), q(P[k + 1], 0.1, 0), q(P[k + 1], -0.1, w * o * 2), q(P[k], -0.1, w * o * 2)], [-sn * o + c * 0.3, c * o + sn * 0.3, 0.3])
      }
    }
    lathe(m.trim, X, Y, [[0.62, 28.1], [0.46, 28.4], [0.42, 29.3], [0.6, 29.4], [0.58, 29.55], [0.2, 29.85], [0, 29.9]], det ? 10 : 7)
    cross(m.patina, X, Y, 29.8, 1.4, 0.36, 0.08)
  })

  // the lower centre, breaking forward
  const LC = FRONT - 0.65, LH = 5.55
  box(m.grey, -LH - 0.1, LH + 0.1, LC - 0.1, FRONT + 0.2, 0, STONE + 0.05, false)
  box(m.brick, -LH, LH, LC, FRONT + 0.2, STONE, 11.7, false)
  for (const x of [-4.7, -2.55, 2.55, 4.7]) onWall(m.brick, [x, LC], F, rect(0.9, STONE, 11.3), 0.18, -0.05)
  box(m.brick, -LH - 0.18, LH + 0.18, LC - 0.3, FRONT + 0.2, 8.6, 8.85)
  box(m.brick, -LH - 0.2, LH + 0.2, LC - 0.32, FRONT + 0.2, 11.2, 11.6)
  box(m.brick, -LH - 0.45, LH + 0.45, LC - 0.55, FRONT + 0.2, 11.6, 12.1)
  // portal: a raised arch, the carved tympanum, oak doors and their steps
  const AR = 1.95, arc: P2[] = [], L0: P2 = [0, LC]
  for (let i = 0; i <= half + 2; i++) { const t = (Math.PI * i) / (half + 2); arc.push([Math.cos(t), Math.sin(t)]) }
  for (let i = 0; i + 1 < arc.length; i++) { const a = arc[i], b = arc[i + 1]; onWall(m.brick, L0, F, [[a[0] * 1.5, 8.85 + a[1] * 1.5], [a[0] * AR, 8.85 + a[1] * AR], [b[0] * AR, 8.85 + b[1] * AR], [b[0] * 1.5, 8.85 + b[1] * 1.5]], 0.34, -0.05) }
  onWall(m.trim, L0, F, arch(3, 8.85, 8.85, half + 2), 0.1)
  if (det) for (const [u, r, h] of [[-0.95, 0.24, 0.6], [-0.45, 0.26, 0.9], [0.05, 0.28, 1.1], [0.55, 0.26, 0.85], [1, 0.22, 0.5]]) onWall(m.trim, L0, F, arch(r * 2, 8.9, 8.9 + h - r, 6, u), 0.22, 0.05) // the relief's figures
  onWall(m.trim, L0, F, [[-0.18, 10.35], [0.18, 10.35], [0.3, 11.15], [-0.3, 11.15]], 0.55, 0)
  onWall(m.window, L0, F, rect(2.7, 7.7, 8.55), 0.05)
  onWall(m.door, L0, F, rect(2.7, 5.5, 7.7), 0.05)
  if (det) { onWall(m.brick, L0, F, rect(0.06, 5.5, 7.7), 0.09); for (const u of [-1.0, -0.36, 0.36, 1.0]) onWall(m.window, L0, F, rect(0.42, 6.75, 7.35, u), 0.09) }
  for (const s of [-1, 1]) { // the leaves folded back against the wall
    box(m.door, s * 1.4, s * 1.52, LC - 1.05, LC - 0.02, 5.5, 8.5)
    win([s * 3.62, LC], F, arch(0.75, 6.2, 7.5, half), arch(1.15, 6.05, 7.5, half))
    win([s * 3.62, LC], F, disc(0.52, 10.05), disc(0.82, 10.05), false)
  }
  box(m.grey, -2.4, 2.4, LC - 1.3, LC, 0, 5.3, false); box(m.trim, -2.45, 2.45, LC - 1.35, LC, 5.3, 5.45)
  if (det) box(m.grey, -2.7, 2.7, LC - 1.75, LC - 1.3, 0, 5.22, false)
  // the upper centre
  const UC = FRONT - 0.1
  box(m.brick, -4.6, 4.6, UC, -15.4, 11.9, 15.55, false)
  both((s) => box(m.brick, s * 2.2, s * 5.45, UC - 0.75, FRONT + 0.2, 15.0, 15.7)) // broken by the rose bay
  box(m.brick, -2.2, 2.2, UC - 0.3, -19.4, 11.9, 16.25, false)
  both((s) => box(m.brick, s * 2.1, s * 2.95, UC - 0.3, -19.4, 15.6, 16.25))
  box(m.brick, -5.5, 5.5, LC, FRONT + 0.1, 12.05, 12.35)
  for (const x of [-5.05, -2.75, 2.75, 5.05]) {
    const y = UC - 0.42, sg = det ? 12 : 7
    box(m.brick, x - 0.42, x + 0.42, y - 0.42, UC + 0.1, 12.05, 12.55)
    lathe(m.trim, x, y, [[0.36, 12.5], [0.27, 12.75], [0.24, 14.45], [0.4, 14.95], [0.4, 15.05]], sg)
    if (det) box(m.trim, x - 0.4, x + 0.4, y - 0.4, y + 0.4, 14.88, 15.02)
  }
  both((s) => { // quatrefoils beside the rose, statues over the outer columns
    const c: P2 = [s * 3.75, UC]
    onWall(m.brick, c, F, disc(0.72, 13.75), 0.1, -0.05)
    onWall(m.window, c, F, rect(0.5, 13.15, 14.35), 0.14); onWall(m.window, c, F, rect(1.0, 13.55, 13.95), 0.15)
    statue(s * 5.05, UC - 0.35, 15.7, 2.5, s)
    // scrolls and urns at the pediment's feet
    box(m.trim, s * 2.75 - 0.25, s * 2.75 + 0.25, UC - 0.75, UC - 0.35, 15.7, 16.2)
    box(m.brick, s * 3.55 - 0.3, s * 3.55 + 0.3, UC + 0.3, UC + 0.9, 15.6, 16.7); lathe(m.trim, s * 3.55, UC + 0.6, [[0.24, 16.7], [0.3, 17], [0.1, 17.35], [0, 17.85]], det ? 8 : 5)
  })
  const RC: P2 = [0, UC - 0.3]
  onWall(m.brick, RC, F, disc(1.62, 14.2, 20), 0.2, -0.05)
  onWall(m.window, RC, F, disc(1.25, 14.2, 20), 0.24)
  for (const u of det ? [-0.42, 0.42] : [0]) onWall(m.trim, RC, F, rect(0.1, 14.2 - 1.12, 14.2 + 1.12, u), 0.27)
  for (const z of det ? [13.75, 14.65] : [14.2]) onWall(m.trim, RC, F, rect(2.3, z - 0.05, z + 0.05), 0.28)
  // the pediment
  const gable = (w: number, z0: number, z1: number, y0: number, y1: number, p: Part) => {
    const f: P2[] = [[-w, z0], [w, z0], [0, z1]]
    face(p, f.map(([x, z]) => [x, y0, z] as V3), [0, -1, 0]); face(p, f.map(([x, z]) => [x, y1, z] as V3), [0, 1, 0])
    for (const s of [-1, 1]) face(p, [[s * w, y0, z0], [0, y0, z1], [0, y1, z1], [s * w, y1, z0]], [s * (z1 - z0), 0, w])
  }
  box(m.brick, -3.35, 3.35, UC - 0.8, -19.3, 16.1, 16.45)
  gable(3.1, 16.4, 17.85, UC - 0.4, -19.3, m.brick)
  for (const s of [-1, 1]) { // raking cornices
    const a: V3[] = [[s * 3.4, UC - 0.85, 16.4], [0, UC - 0.85, 17.9], [0, UC - 0.85, 18.25], [s * 3.4, UC - 0.85, 16.72]], b = a.map(([x, , z]) => [x, -19.2, z] as V3)
    face(m.brick, a, [0, -1, 0]); face(m.brick, b, [0, 1, 0]); face(m.brick, [a[2], a[3], b[3], b[2]], [s * 0.4, 0, 1]); face(m.brick, [a[0], a[1], b[1], b[0]], [-s * 0.4, 0, -1]); face(m.brick, [a[0], a[3], b[3], b[0]], [s, 0, 0])
  }
  statue(0, UC - 0.4, 18.1, 2.4, 1)

  // ---- west: the side door under its canopy, and the porch towards the rectory
  box(m.brick, -9.9, -9.4, -13.8, -11.4, 0, 7.6, false) // the door's surround, in front of base and band
  onWall(m.door, [-9.9, -12.6], [-1, 0], rect(1.6, 4.9, 7.2), 0.05)
  box(m.trim, -11, -9.4, -13.9, -11.3, 7.5, 7.75)
  box(m.trim, -13, -9.4, 2.2, 9.2, 7.9, 8.4)
  box(m.brick, -12.9, -9.4, 2.4, 9.1, 0, 4.6, false)
  for (const y of [2.8, ...(det ? [4.8, 6.8] : [5.8]), 8.8]) lathe(m.trim, -12.5, y, [[0.26, 4.6], [0.2, 7.6], [0.3, 7.9]], det ? 10 : 6)
  return m
}

function save(det: boolean) {
  const m = build(det)
  const parts = [
    { part: m.brick, material: finish('basilica-brick', 0xb96c55) },
    { part: m.trim, material: PALETTE.trim },
    { part: m.grey, material: finish('granite-and-lead', 0xa1a5a6) },
    { part: m.patina, material: finish('dome-patina', 0x9dc4b5) },
    { part: m.window, material: PALETTE.window },
    { part: m.door, material: finish('door-oak', 0xb07a45) },
  ]
  const triangles = parts.reduce((s, x) => s + x.part.triangles, 0)
  const glb = writeGlb('Basilica of St. Lawrence', parts, {
    license: 'CC0-1.0', frame: 'Y up, -Z north, +X east; metres; ground anchor', anchor: [35.5973633, -82.5563077], bearing: 336.1, height: 31.2,
  })
  const [maxT, maxB] = det ? [40000, 1_500_000] : [6500, 250_000]
  console.log(`${ID}${det ? '.detail' : ''}: ${triangles} triangles, ${glb.length} bytes`)
  if (triangles > maxT || glb.length > maxB) throw new Error('budget exceeded')
  return Bun.write(new URL(`../models/${ID}${det ? '.detail' : ''}.glb`, import.meta.url).pathname, glb)
}
if (import.meta.main) { await save(false); await save(true) }
