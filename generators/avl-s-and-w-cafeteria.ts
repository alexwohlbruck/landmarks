/**
 * S & W Cafeteria, 56 Patton Avenue, Asheville (Douglas Ellington, 1929) —
 * original procedural geometry, CC0-1.0, no textures.
 * bun generators/avl-s-and-w-cafeteria.ts   (writes the low and the detail GLB)
 *
 * Map frame: x, y, z up, metres; catalog bearing -14.2, so the Patton Avenue
 * front faces +y. Anchor = centroid of OSM way/381826064.
 *
 * What makes it recognisable: the cream terracotta front under a steep pent
 * roof of blue-green faceted tiles ending in a row of points; two great round
 * arches ringed by blue chevrons, black glass wedges and gilt ribs; the
 * concave-cornered bay on the left; the "S & W CAFETERIA" tablet, octagon
 * window and pleated glass canopy over the door; the gilt frieze.
 *
 * Evidence
 * - Identity: National Register 77000993 (S & W Cafeteria, Patton Avenue,
 *   https://npgallery.nps.gov/AssetDetail/NRIS/77000993), OSM's address (56
 *   Patton Avenue, wikimedia_commons tag) and the number 56 on the doors agree.
 * - Plan: OSM way/381826064. Front wall 0.28 m inside it, so the cornice ends
 *   on the outline. The canopy overhangs the pavement, as it really does.
 * - Heights (measured): USGS 3DEP lidar, NC_Phase5_Buncombe_2017, 0.5 m grid.
 *   y = 0 is the alley at the south-west corner (670.6 m NAVD88); pavement in
 *   front 1.4-1.7, eave 13.05, tile crest 14.5, roof behind it 12.3, hall roof
 *   14.9-16.1, raised centre 18.1-18.7, rear strip 12.6. The lidar sits
 *   about 1 m south of OSM and runs 2 m longer; it is fitted to the outline.
 * - Front (measured): photo 1 rectified on the front's width and the lidar
 *   eave. The arches come out as true semicircles, which checks the scale.
 *
 * Photos (evidence)
 *  1 S & W Cafeteria - turn of the century beauty, denise carbonell, CC BY 2.0
 *    https://commons.wikimedia.org/wiki/Category:S%26W_Cafeteria (2013-11-07)
 *  2 S&W Cafeteria Building, Patton Avenue, Asheville, NC: 53417325064 (front),
 *    53417294464 (arch), 53416969911 (tablet), 53417405500 (left bay),
 *    53416991126 (west end), w_lemay, CC BY-SA 2.0, 2023
 *  3 S&W Cafeteria Building, Asheville, NC (31801748547), Warren LeMay, CC0
 *  4 56 Patton Avenue Asheville Roof Detail, Stilfehler, CC BY-SA 4.0
 *  5 S&W Cafeteria, Nicole Justiniano, CC BY-SA 3.0 (canopy and tablet)
 *  6 S&W Cafeteria in Asheville, NC 2016, David Hilowitz, CC BY 2.0
 *  - USGS NAIP aerial, public domain (grey roofs, pale centre). No commercial imagery.
 *
 * Estimated: canopy depth (1.7 m), the raised centre's walls. Simplified for
 * six materials: light and cobalt blue are one blue; the tablet's dark letters
 * on grey are pale on charcoal; granite, bronze and black glass share charcoal.
 * Doubts: no photo shows the alley side, which is left plain.
 */
import { Part, writeGlb, type V3 } from './mesh'
import { PALETTE, finish } from './palette'
import { Pen, strokes } from './lettering'

export type P2 = [number, number]
export type Wall = { a: P2; b: P2 }
export const span = (w: Wall) => Math.hypot(w.b[0] - w.a[0], w.b[1] - w.a[1])
/** A flat polygon, wound to face `n`. Convex only. */
export function face(p: Part, pts: V3[], n: V3) {
  let gx = 0, gy = 0, gz = 0
  pts.forEach((a, i) => {
    const b = pts[(i + 1) % pts.length]
    gx += (a[1] - b[1]) * (a[2] + b[2]); gy += (a[2] - b[2]) * (a[0] + b[0]); gz += (a[0] - b[0]) * (a[1] + b[1])
  })
  const q = gx * n[0] + gy * n[1] + gz * n[2] >= 0 ? pts : [...pts].reverse()
  for (let i = 1; i < q.length - 1; i++) p.tri(q[0], q[i], q[i + 1])
}
/** (u to the viewer's right, z up, o out of the wall); the outside is on the right of a->b. */
export function at(w: Wall, u: number, z: number, o: number): V3 {
  const L = span(w), ex = (w.b[0] - w.a[0]) / L, ey = (w.b[1] - w.a[1]) / L
  return [w.a[0] + ex * u + ey * o, w.a[1] + ey * u - ex * o, z]
}
/** A convex polygon on a wall, standing `o` proud of it, with sides down to `from` when thick. */
export function plate(p: Part, w: Wall, pts: P2[], o: number, from = o, back = false) {
  const L = span(w), e: P2 = [(w.b[0] - w.a[0]) / L, (w.b[1] - w.a[1]) / L], n: V3 = [e[1], -e[0], 0]
  face(p, pts.map(([u, z]) => at(w, u, z, o)), n)
  if (back) face(p, pts.map(([u, z]) => at(w, u, z, from)), [-n[0], -n[1], 0])
  if (o - from < 0.02) return
  const area = pts.reduce((s, a, i) => { const b = pts[(i + 1) % pts.length]; return s + a[0] * b[1] - b[0] * a[1] }, 0)
  pts.forEach((a, i) => {
    const b = pts[(i + 1) % pts.length], s = Math.sign(area), du = (b[1] - a[1]) * s, dz = (a[0] - b[0]) * s
    face(p, [at(w, a[0], a[1], from), at(w, b[0], b[1], from), at(w, b[0], b[1], o), at(w, a[0], a[1], o)], [e[0] * du, e[1] * du, dz])
  })
}
export const rect = (p: Part, w: Wall, u0: number, u1: number, z0: number, z1: number, o: number, from = o, back = false) =>
  plate(p, w, [[u0, z0], [u1, z0], [u1, z1], [u0, z1]], o, from, back)
/** An upright prism over a convex plan (counter-clockwise), with its top. */
export function prism(p: Part, plan: P2[], z0: number, z1: number, top: Part | null = p) {
  plan.forEach((a, i) => { const b = plan[(i + 1) % plan.length]; face(p, [[...a, z0], [...b, z0], [...b, z1], [...a, z1]], [b[1] - a[1], a[0] - b[0], 0]) })
  if (top) face(top, plan.map((q) => [...q, z1] as V3), [0, 0, 1])
}
/** Roman capitals as centre-lines, cap height 1, each with its width. */
const GLYPH: Record<string, [number, (p: Pen) => void]> = {
  S: [0.56, (p) => { p.moveTo([0.52, 0.82]).cubicTo([0.42, 1.06], [0.04, 1.04], [0.05, 0.74], 5).cubicTo([0.06, 0.5], [0.53, 0.54], [0.53, 0.26], 5).cubicTo([0.53, -0.06], [0.08, -0.06], [0.02, 0.2], 5) }],
  W: [0.95, (p) => { p.moveTo([0, 1]).lineTo([0.26, 0]).lineTo([0.48, 0.95]).lineTo([0.7, 0]).lineTo([0.95, 1]) }],
  '&': [0.6, (p) => { p.moveTo([0.6, 0.02]).lineTo([0.14, 0.76]).quadTo([0.24, 1.04], [0.4, 0.8], 4).quadTo([0.36, 0.6], [0.08, 0.36], 3).quadTo([0.02, -0.06], [0.34, 0.02], 4).lineTo([0.58, 0.4]) }],
  C: [0.68, (p) => { p.moveTo([0.66, 0.84]).cubicTo([0.5, 1.06], [0.04, 1.08], [0.04, 0.5], 5).cubicTo([0.04, -0.08], [0.5, -0.06], [0.66, 0.16], 5) }],
  A: [0.72, (p) => { p.moveTo([0, 0]).lineTo([0.36, 1]).lineTo([0.72, 0]); p.moveTo([0.13, 0.34]).lineTo([0.59, 0.34]) }],
  F: [0.5, (p) => { p.moveTo([0.5, 0.96]).lineTo([0.06, 0.96]).lineTo([0.06, 0]); p.moveTo([0.06, 0.52]).lineTo([0.4, 0.52]) }],
  E: [0.54, (p) => { p.moveTo([0.54, 0.96]).lineTo([0.06, 0.96]).lineTo([0.06, 0.04]).lineTo([0.54, 0.04]); p.moveTo([0.06, 0.52]).lineTo([0.42, 0.52]) }],
  T: [0.66, (p) => { p.moveTo([0, 0.96]).lineTo([0.66, 0.96]); p.moveTo([0.33, 0.96]).lineTo([0.33, 0]) }],
  R: [0.62, (p) => { p.moveTo([0.06, 0]).lineTo([0.06, 0.96]).lineTo([0.3, 0.96]).arc([0.3, 0.72], -Math.PI, 5).lineTo([0.06, 0.48]); p.moveTo([0.28, 0.48]).lineTo([0.62, 0]) }],
  I: [0.1, (p) => { p.moveTo([0.05, 0]).lineTo([0.05, 1]) }],
  K: [0.66, (p) => { p.moveTo([0.06, 0]).lineTo([0.06, 1]); p.moveTo([0.6, 1]).lineTo([0.06, 0.42]); p.moveTo([0.24, 0.6]).lineTo([0.66, 0]) }],
}
/** A word centred on `u`, its baseline at `z`, `h` high. */
export function word(p: Part, w: Wall, text: string, u: number, z: number, h: number, o: number, weight = 0.15, gap = 0.22) {
  const pen = new Pen(), g = [...text].map((c) => GLYPH[c])
  let x = -(g.reduce((s, q) => s + q[0], 0) + gap * (g.length - 1)) / 2
  for (const [wide, draw] of g) { const l = new Pen(); draw(l); pen.add(l, x); x += wide + gap }
  strokes(p, pen.paths, { width: weight, depth: 0.05, place: (a, b, c) => at(w, u + a * h, z + b * h, o + c) })
}

// ---- the building
const NW: P2 = [-11.24, 14.36], NE: P2 = [11.92, 14.36], SE: P2 = [10.9, -14.58], SW: P2 = [-11.48, -15.02]
/** The party walls' x at a given y. */
const west = (y: number) => NW[0] + ((SW[0] - NW[0]) * (y - NW[1])) / (SW[1] - NW[1])
const east = (y: number) => NE[0] + ((SE[0] - NE[0]) * (y - NE[1])) / (SE[1] - NE[1])

function build(det: boolean) {
  const m = { cream: new Part(), window: new Part(), tile: new Part(), gold: new Part(), blue: new Part(), dark: new Part() }
  const w: Wall = { a: NE, b: NW }, L = span(w), K = L / 22.6
  const U = (u: number) => u * K, H = (h: number) => 1.12 * h + 1.18 // the rectified photo's grid to metres
  const R = (p: Part, u0: number, u1: number, h0: number, h1: number, o: number, from = 0) => rect(p, w, U(u0), U(u1), H(h0), H(h1), o, from)

  // ---- masses, from the lidar
  const across = (y0: number, y1: number): P2[] => [[west(y0), y0], [east(y0), y0], [east(y1), y1], [west(y1), y1]]
  prism(m.cream, across(11.2, NW[1]), 0, 12.3, m.dark)
  prism(m.cream, [SW, SE, [east(-12.2), -12.2], [west(-12.2), -12.2]], 0, 12.6, m.dark)
  { // the hall behind: roofs rising to a raised centre
    const prof: P2[] = [[11.2, 14.9], [7, 16.1], [-7.6, 16.1], [-12.2, 15]]
    for (const [f, n] of [[west, -1], [east, 1]] as [typeof west, number][]) face(m.cream, [[f(11.2), 11.2, 0], ...prof.map(([y, z]) => [f(y), y, z] as V3), [f(-12.2), -12.2, 0]], [n, 0, 0])
    face(m.cream, [[west(11.2), 11.2, 12.3], [east(11.2), 11.2, 12.3], [east(11.2), 11.2, 14.9], [west(11.2), 11.2, 14.9]], [0, 1, 0])
    face(m.cream, [[west(-12.2), -12.2, 12.6], [east(-12.2), -12.2, 12.6], [east(-12.2), -12.2, 15], [west(-12.2), -12.2, 15]], [0, -1, 0])
    for (let i = 0; i < 3; i++) { const [a, b] = [prof[i], prof[i + 1]]; face(m.dark, [[west(a[0]), ...a], [east(a[0]), ...a], [east(b[0]), ...b], [west(b[0]), ...b]], [0, 0, 1]) }
    const ring = (d: number, z: number): V3[] => [[west(-7.4) + d, -7.4 + d, z], [east(-7.4) - d, -7.4 + d, z], [east(6.8) - d, 6.8 - d, z], [west(6.8) + d, 6.8 - d, z]]
    const loft = (p: Part, a: V3[], b: V3[]) => a.forEach((q, i) => { const j = (i + 1) % 4; face(p, [q, a[j], b[j], b[i]], [a[j][1] - q[1], q[0] - a[j][0], 0.01]) })
    loft(m.cream, ring(0.35, 16), ring(0.35, 17.7))
    face(m.dark, ring(0, 17.7), [0, 0, -1])
    loft(m.dark, ring(0, 17.7), ring(0, 18.1))
    loft(m.dark, ring(0, 18.1), ring(2, 18.7))
    const t = ring(2, 18.7), c = ring(3.4, 18.7)
    t.forEach((q, i) => { const j = (i + 1) % 4; face(m.dark, [q, t[j], c[j], c[i]], [0, 0, 1]) })
    face(m.cream, c, [0, 0, 1])
  }

  // ---- the tiled pent roof: pleated columns of scales, each ending in a point
  {
    const n = det ? 55 : 28, b = L / n, tiers = det ? 4 : 1
    const z0 = 13.05, z1 = 14.22, o0 = 0.2, o1 = -0.62
    const S = (t: number): P2 => [o0 + (o1 - o0) * (t + 0.18 * t * (1 - t)), z0 + (z1 - z0) * t] // slightly concave
    rect(m.cream, w, 0, L, 12.3, 13.05, -0.05, -1.1, true)
    face(m.tile, [at(w, 0, z0, o0 - 0.1), at(w, L, z0, o0 - 0.1), at(w, L, z1, o1 - 0.1), at(w, 0, z1, o1 - 0.1)], [0, 1, 1])
    face(m.dark, [at(w, 0, 12.3, -1.1), at(w, L, 12.3, -1.1), at(w, L, z1, o1 - 0.1), at(w, 0, z1, o1 - 0.1)], [0, -1, 0])
    for (const [u, s] of [[0, 1], [L, -1]]) face(m.tile, [at(w, u, 12.3, -1.1), at(w, u, 13.05, -1.1), at(w, u, z0, o0 - 0.1), at(w, u, z1, o1 - 0.1)], [s, 0, 0])
    const deep = det ? 0.12 : 0.22
    for (let i = 0; i < n; i++) {
      const c = (i + 0.5) * b, h = b / 2
      for (let k = 0; k < tiers; k++) {
        const [oa, za] = S(k / tiers), [ob, zb] = S((k + 1) / tiers), f = det ? 0.2 : 0.04
        const A = at(w, c - h, za + 0.1, oa + f - 0.08), B = at(w, c, za, oa + f + deep), C = at(w, c + h, za + 0.1, oa + f - 0.08)
        const D = at(w, c - h, zb + 0.04, ob - 0.06), T = at(w, c, zb + 0.04, ob + deep - 0.06), F = at(w, c + h, zb + 0.04, ob - 0.06)
        face(m.tile, [A, B, T, D], [0.5, 1, 0.6]); face(m.tile, [B, C, F, T], [-0.5, 1, 0.6])
        const back = at(w, c, za + 0.06, oa - 0.1)
        for (const q of [[A, B, back], [B, C, back]]) face(det ? m.dark : m.tile, q, [0, 0, -1]) // the shadowed butts
        if (k < tiers - 1) continue
        const tip = at(w, c, zb + (det ? 0.34 : 0.42), ob - 0.12)
        face(m.tile, [D, T, tip], [0.5, 1, 0.3]); face(m.tile, [T, F, tip], [-0.5, 1, 0.3]); face(m.tile, [F, D, tip], [0, -1, 0])
      }
    }
  }

  // ---- cornice and gilt frieze
  R(m.cream, 0, 22.6, 10.3, 10.62, 0.26, -0.1)
  R(m.cream, 0, 22.6, 8.98, 9.26, 0.16)
  R(m.dark, 0, 22.6, 9.26, 10.3, 0.05)
  R(m.gold, 0, 22.6, 9.56, 10.02, 0.1)
  if (det) {
    for (let i = 0; i <= 54; i++) R(m.cream, Math.max(0, i * 22.6 / 54 - 0.035), Math.min(22.6, i * 22.6 / 54 + 0.035), 9.56, 10.02, 0.12, 0.12)
    for (const h of [9.41, 10.16]) for (let i = 0; i < 108; i++) {
      const q = 22.6 / 108, s = i % 2 ? 1 : -1, u0 = i * q, u1 = u0 + q
      plate(m.gold, w, [[U(u0), H(h - 0.045 * s - 0.045)], [U(u1), H(h + 0.045 * s - 0.045)], [U(u1), H(h + 0.045 * s + 0.045)], [U(u0), H(h - 0.045 * s + 0.045)]], 0.1)
    }
  } else for (const h of [9.41, 10.16]) R(m.gold, 0, 22.6, h - 0.05, h + 0.05, 0.1, 0.1)

  // ---- granite base, end quoins, the pilaster between the two parts
  R(m.dark, 0, 1.45, -1.05, 1, 0.12); R(m.dark, 5.6, 13.46, -1.05, 1, 0.12); R(m.dark, 15.6, 22.6, -1.05, 1, 0.12)
  for (const [a, b] of [[0, 0.4], [22.2, 22.6], [6.55, 6.95]]) { R(m.cream, a, b, 1, 8.98, 0.09); if (det) R(m.cream, a + 0.12, b - 0.12, 1, 8.98, 0.15) }

  // ---- second-floor windows, gilt panels, sill and hood
  const panes = [[1.0, 1.75], [2.1, 2.85], [4.05, 4.85], [5.15, 5.95], [7.6, 8.45], [8.75, 9.6], [10.85, 11.7], [12.05, 12.9], [14.12, 14.95], [16.2, 17.05], [17.4, 18.25], [19.5, 20.35], [20.65, 21.5]]
  for (const [a, b] of panes) {
    R(m.dark, a, b, 7.05, 8.52, 0.03, 0.03)
    if (det) { R(m.window, a + 0.06, b - 0.06, 7.1, 7.76, 0.06, 0.06); R(m.window, a + 0.06, b - 0.06, 7.82, 8.47, 0.06, 0.06) } else R(m.window, a + 0.05, b - 0.05, 7.1, 8.47, 0.06, 0.06)
  }
  const gilt = [3.5, 10.25, 13.52, 15.58, 18.88]
  for (const c of gilt) {
    if (det) R(m.cream, c - 0.36, c + 0.36, 7.05, 8.78, 0.1)
    R(m.dark, c - 0.25, c + 0.25, 7.12, 8.6, 0.13, 0.05)
    if (!det) { R(m.gold, c - 0.11, c + 0.11, 7.2, 8.5, 0.17, 0.13); continue }
    for (const d of [-0.12, 0, 0.12]) R(m.gold, c + d - 0.035, c + d + 0.035, d ? 7.75 : 7.25, d ? 8.35 : 8.48, 0.17, 0.13)
    plate(m.gold, w, [[U(c - 0.17), H(8.33)], [U(c + 0.17), H(8.33)], [U(c), H(8.54)]], 0.175, 0.13)
    plate(m.gold, w, [[U(c), H(7.16)], [U(c + 0.16), H(7.36)], [U(c), H(7.52)], [U(c - 0.16), H(7.36)]], 0.175, 0.13)
    for (const s of [-1, 1]) for (const h of [7.6, 7.45]) R(m.gold, c + s * 0.18 - 0.025, c + s * 0.18 + 0.025, h, h + 0.06, 0.17, 0.13)
  }
  for (const [a, b] of [[0.6, 6.3], [7.25, 21.9]]) {
    R(m.cream, a, b, 6.83, 7.03, 0.17)
    R(m.cream, a, b, 8.62, 8.84, 0.24)
    if (det) for (let u = a + 0.12; u < b - 0.1; u += 0.38) plate(m.dark, w, [[U(u), H(8.64)], [U(u + 0.2), H(8.64)], [U(u + 0.1), H(8.78)]], 0.255)
  }
  for (const c of gilt) if (det) plate(m.cream, w, [[U(c - 0.48), H(8.84)], [U(c + 0.48), H(8.84)], [U(c + 0.3), H(8.98)], [U(c - 0.3), H(8.98)]], 0.27, 0)
  for (const c of [3.45, 10.2, 13.46, 15.6, 18.88]) {
    R(m.gold, c - 0.21, c + 0.21, 6.36, 6.76, 0.09); R(m.blue, c - 0.14, c + 0.14, 6.42, 6.7, 0.12, 0.12)
    if (det) for (const d of [-0.12, 0, 0.12]) R(m.cream, c + d - 0.045, c + d + 0.045, 6.25, 6.34, 0.1)
  }

  // ---- the chevron border: a blue band between cream fillets, a cream zigzag whose points face the opening
  const chevron = (p0: P2, p1: P2, wide: number, n: number, outer = wide) => { // along p0->p1 in wall metres, on its left side
    const dx = p1[0] - p0[0], dz = p1[1] - p0[1], l = Math.hypot(dx, dz), e = [dx / l, dz / l], q = (s: number, t: number): P2 => [p0[0] + e[0] * s - e[1] * t, p0[1] + e[1] * s + e[0] * t]
    plate(m.blue, w, [q(0, 0), q(l, 0), q(l, wide), q(0, wide)], 0.09, 0)
    if (det) for (const t of [0, wide - 0.05]) plate(m.cream, w, [q(0, t), q(l, t), q(l, t + 0.05), q(0, t + 0.05)], 0.13, 0.05)
    const st = l / n
    for (let i = 0; i < n; i++) {
      const s = i * st, k = st * 0.2, inner = wide - outer
      plate(m.cream, w, [q(s, outer), q(s + k, outer), q(s + st / 2 + k / 2, inner), q(s + st / 2 - k / 2, inner)], 0.12)
      plate(m.cream, w, [q(s + st - k, outer), q(s + st, outer), q(s + st / 2 + k / 2, inner), q(s + st / 2 - k / 2, inner)], 0.12)
    }
  }
  const pitch = det ? 0.42 : 0.85
  /** A band of an arch in polar wall coordinates, clockwise from the viewer's left. */
  const arc = (p: Part, c: P2, r0: number, r1: number, a0: number, a1: number, n: number, o: number, from = 0) => {
    const q = (r: number, a: number): P2 => [c[0] - r * Math.cos(a), c[1] + r * Math.sin(a)]
    for (let i = 0; i < n; i++) { const s = a0 + ((a1 - a0) * i) / n, t = a0 + ((a1 - a0) * (i + 1)) / n; plate(p, w, [q(r0, s), q(r0, t), q(r1, t), q(r1, s)], o, from) }
  }

  // ---- the two great arches
  for (const cu of [10.17, 18.88]) {
    const c: P2 = [U(cu), H(4)], z0 = H(1), N = det ? 24 : 12
    const r = (p: Part, a: number, b: number, h0: number, h1: number, o: number, from = 0) => rect(p, w, c[0] + a, c[0] + b, H(h0), H(h1), o, from)
    // the chevron border round it
    arc(m.blue, c, 2.15, 2.45, 0, Math.PI, N, 0.09)
    if (det) for (const [a, b] of [[2.13, 2.18], [2.42, 2.47]]) arc(m.cream, c, a, b, 0, Math.PI, N, 0.13, 0.05)
    const nn = det ? 18 : 9, st = Math.PI / nn
    for (let i = 0; i < nn; i++) {
      const q = (rr: number, a: number): P2 => [c[0] - rr * Math.cos(a), c[1] + rr * Math.sin(a)], a = i * st
      for (const e of [0, 0.8]) plate(m.cream, w, [q(2.45, a + st * e), q(2.45, a + st * (e + 0.2)), q(2.15, a + st * 0.6), q(2.15, a + st * 0.4)], 0.12)
    }
    const side = Math.round((c[1] - z0) / pitch)
    chevron([c[0] - 2.15, z0], [c[0] - 2.15, c[1]], 0.3, side)
    chevron([c[0] + 2.45, z0], [c[0] + 2.45, c[1]], 0.3, side, 0)
    // black glass wedges between gilt ribs
    arc(m.cream, c, 1.46, 2.15, 0, Math.PI, N, 0.05)
    for (let i = 0; i < 7; i++) arc(m.dark, c, 1.52, 2.06, (Math.PI * (i + 0.14)) / 7, (Math.PI * (i + 0.86)) / 7, det ? 3 : 2, 0.08, 0.08)
    for (let i = 0; i <= 7; i++) {
      const a = Math.min(Math.PI - 0.035, Math.max(0.035, (Math.PI * i) / 7)), e: P2 = [-Math.cos(a), Math.sin(a)], t = 0.075
      const q = (rr: number, s: number): P2 => [c[0] + e[0] * rr - e[1] * s, c[1] + e[1] * rr + e[0] * s]
      plate(m.gold, w, [q(1.5, -t), q(2.1, -t), q(2.1, t), q(1.5, t)], 0.17, 0.05)
    }
    // the cream inner arch on its posts, the lunette, bronze panel and shop window
    arc(m.cream, c, 1.27, 1.48, 0, Math.PI, N, 0.18)
    for (const s of [-1, 1]) {
      const [a, b] = s < 0 ? [-1.48, -1.27] : [1.27, 1.48], [d, e] = s < 0 ? [-2.15, -1.48] : [1.48, 2.15]
      r(m.cream, a, b, 1, 4, 0.18)
      r(m.gold, d, e, 2.95, 3.93, 0.08)
      r(m.dark, d + 0.13, e - 0.13, 3.28, 3.58, 0.11, 0.11)
      if (det) for (const h of [3.1, 3.76]) for (let i = 0; i < 4; i++) { // the gilt panel's waves
        const x0 = d + 0.02 + i * 0.158, up = i % 2 ? -0.05 : 0.05
        plate(m.cream, w, [[c[0] + x0, H(h - up)], [c[0] + x0 + 0.158, H(h + up)], [c[0] + x0 + 0.158, H(h + up + 0.045)], [c[0] + x0, H(h - up + 0.045)]], 0.11)
      }
      r(m.dark, d, e, 1, 2.95, 0.03, 0.03)
      r(m.window, d + 0.06, e - 0.06, 1.05, 2.68, 0.06, 0.06)
    }
    const lune: P2[] = []
    for (let i = 0; i <= N; i++) lune.push([c[0] - 1.27 * Math.cos((Math.PI * i) / N), c[1] + 1.27 * Math.sin((Math.PI * i) / N)])
    plate(m.window, w, lune, 0.05)
    if (det) for (const d of [-0.62, 0, 0.62]) rect(m.dark, w, c[0] + d - 0.03, c[0] + d + 0.03, c[1], c[1] + Math.sqrt(1.27 ** 2 - d * d) - 0.03, 0.08)
    r(m.dark, -1.27, 1.27, 2.7, 4, 0.1)
    r(m.window, -1.21, 1.21, 1.05, 2.68, 0.05, 0.05)
    r(m.gold, -0.62, 0.62, 3.32, 3.62, 0.14, 0.1) // the grille
    if (det) {
      r(m.dark, -0.56, 0.56, 3.38, 3.56, 0.16, 0.16)
      for (const s of [-1, 1]) for (const [k, o] of [[0.23, 0.13], [0.13, 0.15]]) plate(k > 0.2 ? m.gold : m.dark, w, Array.from({ length: 8 }, (_, i) => [c[0] + s * 0.93 + k * 1.05 * Math.cos((i + 0.5) * Math.PI / 4), H(3.47) + k * Math.sin((i + 0.5) * Math.PI / 4)] as P2), o)
    }
  }

  // ---- the left bay, its head with concave corners
  {
    const a = U(1.52), b = U(5.5), top = H(5.28), cut = 0.55, z0 = H(1), t = 0.3
    const n = det ? 5 : 3, scoop = Array.from({ length: n + 1 }, (_, i): P2 => { // left corner: a quarter round of wall bulging into the opening
      const f = (Math.PI / 2) * (i / n)
      return [a + cut * Math.sin(f), top - cut * Math.cos(f)]
    })
    const inner = scoop, outer = Array.from({ length: n + 1 }, (_, i): P2 => { // the border's outer edge, level with the straight runs at both ends
      const f = i / n, g = 1 - f, k = 2 * f * g * 0.229, l = f * f, j = g * g
      return [a - j * t + k + l * cut, top - j * cut - k + l * t]
    }), flip = (q: P2): P2 => [a + b - q[0], q[1]]
    for (const g of [(q: P2) => q, flip]) for (let i = 0; i < n; i++) {
      plate(m.cream, w, [inner[i], inner[i + 1], outer[i + 1], outer[i]].map(g), 0.12, 0)
      const f = (p: P2, q: P2, k: number): P2 => [p[0] + (q[0] - p[0]) * k, p[1] + (q[1] - p[1]) * k]
      plate(m.blue, w, [f(inner[i], outer[i], 0.25), f(inner[i + 1], outer[i + 1], 0.25), f(inner[i + 1], outer[i + 1], 0.85), f(inner[i], outer[i], 0.85)].map(g), 0.14)
      if (i % 2) plate(m.cream, w, [f(inner[i], outer[i], 0.2), f(inner[i], inner[i + 1], 0.45), f(outer[i], outer[i + 1], 0.45), outer[i]].map(g), 0.155)
    }
    chevron([a, z0], [a, inner[0][1]], t, Math.round((inner[0][1] - z0) / pitch))
    chevron([b + t, z0], [b + t, inner[0][1]], t, Math.round((inner[0][1] - z0) / pitch), 0)
    chevron([inner[n][0], top], [a + b - inner[n][0], top], t, Math.round((b - a - 1) / pitch))
    // the head's glass, fan by fan so the concave corners stay true
    for (const g of [(q: P2) => q, flip]) for (let i = 0; i < n; i++) plate(m.window, w, ([[inner[i][0], H(3.95)], [inner[i + 1][0], H(3.95)], inner[i + 1], inner[i]] as P2[]).map(g), 0.05)
    plate(m.window, w, [[inner[n][0], H(3.95)], [a + b - inner[n][0], H(3.95)], [a + b - inner[n][0], top], inner[n]], 0.05)
    if (det) { for (let i = 1; i < 6; i++) rect(m.gold, w, a + ((b - a) * i) / 6 - 0.03, a + ((b - a) * i) / 6 + 0.03, H(3.95), top, 0.08); rect(m.gold, w, a, b, H(4.55), H(4.55) + 0.06, 0.08) }
    rect(m.dark, w, a, b, H(2.95), H(3.95), 0.12, 0)
    if (det) for (const h of [3.04, 3.72]) rect(m.gold, w, a, b, H(h), H(h + 0.1), 0.15, 0.1)
    // shop windows, and the oak doors in their recess
    rect(m.dark, w, a, b, H(0.3), H(2.95), 0.03)
    rect(m.window, w, a + 0.08, U(2.05), H(1.1), H(2.88), 0.06); rect(m.window, w, U(3.45), b - 0.08, H(1.1), H(2.88), 0.06)
    rect(m.gold, w, U(2.15), U(3.35), H(0.3), H(2.88), 0.06)
    rect(m.window, w, U(2.27), U(3.23), H(2.4), H(2.78), 0.09)
    for (const [p, q] of det ? [[2.27, 2.7], [2.8, 3.23]] : [[2.3, 3.2]]) rect(m.window, w, U(p), U(q), H(0.6), H(2.25), 0.09)
    if (det) for (const s of [0, 1]) { // the scrolled corner blocks
      const g = (q: P2): P2 => (s ? flip(q) : q), x = a - t, z = top + t
      const key: P2[] = [[0.05, -0.36], [0.05, -0.04], [0.42, -0.04], [0.42, -0.24], [0.18, -0.24], [0.18, -0.14], [0.3, -0.14]]
      strokes(m.cream, [key.map(([u, v]) => g([x + u, z + v]))], { width: 0.07, depth: 0.1, place: (u, v, o) => at(w, u, v, o) })
    }
  }

  // ---- tablet, octagon window, doorway and canopy
  {
    const c = 14.53, oct = (r: number): P2[] => Array.from({ length: 8 }, (_, i) => [U(c) + r * Math.cos((i + 0.5) * Math.PI / 4), H(4.68) + r * Math.sin((i + 0.5) * Math.PI / 4)])
    const tab = (d: number): P2[] => [[-1.36 - d, 5.42 - d], [1.36 + d, 5.42 - d], [1.36 + d, 6 + d], [1.16 + d, 6.24 + d], [-1.16 - d, 6.24 + d], [-1.36 - d, 6 + d]].map(([u, h]) => [U(c + u), H(h)])
    plate(m.cream, w, tab(0.13), 0.2, 0)
    plate(m.dark, w, tab(0), 0.22)
    if (det) {
      word(m.cream, w, 'S', U(c - 0.52), H(5.87), 0.34, 0.22); word(m.cream, w, '&', U(c - 0.02), H(5.9), 0.22, 0.22); word(m.cream, w, 'W', U(c + 0.52), H(5.87), 0.34, 0.22)
      word(m.cream, w, 'CAFETERIA', U(c), H(5.53), 0.235, 0.22, 0.17)
      R(m.cream, c - 0.8, c + 0.8, 6.4, 6.72, 0.08)
      for (const [d, p, r] of [[-0.17, m.gold, 0.09], [0.17, m.gold, 0.09], [0, m.blue, 0.13]] as [number, Part, number][]) plate(p, w, Array.from({ length: 6 }, (_, i) => [U(c + d) + r * Math.cos(i * Math.PI / 3), H(6.56) + r * Math.sin(i * Math.PI / 3)] as P2), 0.14, 0.05)
      for (const s of [-1, 1]) { // key scrolls beside the octagon
        const key: P2[] = [[0.42, 0.5], [1.12, 0.5], [1.12, 0.08], [0.76, 0.08], [0.76, 0.32], [0.94, 0.32]]
        strokes(m.cream, [key.map(([u, v]) => [U(c) + s * u, H(4.62) + v] as P2)], { width: 0.08, depth: 0.1, place: (u, v, o) => at(w, u, v, o) })
      }
    }
    plate(m.cream, w, oct(0.68), 0.14, 0)
    plate(m.window, w, oct(0.53), 0.16)
    if (det) for (const f of [-0.75, -0.38, 0, 0.38, 0.75]) { // the grille's spray
      const e: P2 = [Math.sin(f), Math.cos(f)], q = (s: number, t: number): P2 => [U(c) + e[0] * s + e[1] * t, H(4.4) + e[1] * s - e[0] * t]
      plate(m.gold, w, [q(0, -0.03), q(0, 0.03), q(0.62 - Math.abs(f) * 0.12, 0.03), q(0.62 - Math.abs(f) * 0.12, -0.03)], 0.19)
    }
    const jl = U(c - 1.08), jr = U(c + 1.08), jt = H(2.86), z0 = H(1)
    chevron([jl, z0], [jl, jt], 0.29, Math.round((jt - z0) / pitch)); chevron([jr + 0.29, z0], [jr + 0.29, jt], 0.29, Math.round((jt - z0) / pitch), 0)
    chevron([jl - 0.29, jt], [jr + 0.29, jt], 0.29, Math.round(2.8 / pitch))
    rect(m.dark, w, jl, jr, 0, jt, 0.08, 0)
    rect(m.window, w, U(c - 0.52), U(c + 0.52), H(0.4), H(2.3), 0.11)
    // canopy: pleated white glass in a dark iron frame, on brackets
    const cw = 1.55, d = 1.7, lo = 4.95, hi = 5.52, x = U(c)
    const slab = (p: Part, u0: number, u1: number, z0: number, z1: number, o0: number, o1: number) => rect(p, w, u0, u1, z0, z1, o1, o0, true)
    slab(m.dark, x - cw, x + cw, lo + 0.05, hi - 0.12, 0, d)
    const n = det ? 9 : 5, b = (2 * cw + 0.1) / n
    for (let i = 0; i < n; i++) {
      const u0 = x - cw - 0.05 + i * b, um = u0 + b / 2, u1 = u0 + b, V = (u: number, z: number, o: number) => at(w, u, z, o)
      for (const [p, q, op, oq, s] of [[u0, um, d + 0.02, d + 0.17, 1], [um, u1, d + 0.17, d + 0.02, -1]]) {
        const za = (o: number) => (o > d + 0.1 ? 0.09 : 0)
        face(m.cream, [V(p, lo + 0.04 - za(op), op), V(q, lo + 0.04 - za(oq), oq), V(q, hi + za(oq), oq), V(p, hi + za(op), op)], [0.4 * s, 1, 0])
        face(m.dark, [V(p, hi + za(op), op), V(q, hi + za(oq), oq), V(q, hi - 0.12, d - 0.02), V(p, hi - 0.12, d - 0.02)], [0, 0, 1])
        face(m.dark, [V(p, lo + 0.04 - za(op), op), V(q, lo + 0.04 - za(oq), oq), V(q, lo + 0.05, d - 0.02), V(p, lo + 0.05, d - 0.02)], [0, 0, -1])
        if (det && s > 0) { const mid = q; rect(m.dark, w, mid - 0.018, mid + 0.018, lo - 0.05, hi + 0.09, d + 0.185, d + 0.1) }
      }
    }
    for (const s of [-1, 1]) { // brackets: a triangle down the wall
      const u = x + s * (cw - 0.12), A = (e: number, z: number, o: number) => at(w, u + e, z, o), k = 0.045
      const tri: P2[] = [[0.02, lo + 0.05], [0.95, lo + 0.05], [0.02, lo - 1.15]]
      for (const e of [-k, k]) face(m.dark, tri.map(([o, z]) => A(e, z, o)), [e < 0 ? 1 : -1, 0, 0])
      face(m.dark, [A(-k, lo + 0.05, 0.95), A(k, lo + 0.05, 0.95), A(k, lo - 1.15, 0.02), A(-k, lo - 1.15, 0.02)], [0, 1, -1])
      if (det) rect(m.dark, w, u - 0.05, u + 0.05, H(1), lo - 1.1, 0.14, 0.05)
    }
  }
  return m
}

/** Write one GLB inside its budget. */
export async function save(id: string, title: string, det: boolean, parts: Parameters<typeof writeGlb>[1], extras: Record<string, unknown>) {
  const triangles = parts.reduce((s, x) => s + x.part.triangles, 0)
  const glb = writeGlb(title, parts, { license: 'CC0-1.0', frame: 'Y up, -Z north, +X east; metres; ground anchor', ...extras })
  const [maxT, maxB] = det ? [40000, 1_500_000] : [6500, 250_000]
  console.log(`${id}${det ? '.detail' : ''}: ${triangles} triangles, ${glb.length} bytes`)
  if (triangles > maxT || glb.length > maxB) throw new Error('budget exceeded')
  await Bun.write(new URL(`../models/${id}${det ? '.detail' : ''}.glb`, import.meta.url).pathname, glb)
}
if (import.meta.main) for (const det of [false, true]) {
  const m = build(det)
  await save('avl-s-and-w-cafeteria', 'S & W Cafeteria', det, [
    { part: m.cream, material: finish('sw-terracotta', 0xf3ead2) },
    { part: m.window, material: PALETTE.window },
    { part: m.tile, material: finish('sw-tile', 0x6caeac) },
    { part: m.gold, material: finish('sw-gilt', 0xe0c878) },
    { part: m.blue, material: finish('sw-blue', 0x6794cf) },
    { part: m.dark, material: finish('sw-charcoal', 0x62666b) },
  ], { anchor: [35.5944155, -82.5539032], bearing: -14.2, height: 18.7 })
}
