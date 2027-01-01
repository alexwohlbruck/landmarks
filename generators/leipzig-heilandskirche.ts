/**
 * Heilandskirche, Leipzig-Plagwitz (Johannes Otzen, 1886-1888; porch altered by him 1909/10).
 *
 * Plan frame: x east, y north, z up, metres, turned 22.74 degrees clockwise on the map. +y points to the choir (north-north-east on the map), the tower stands at -y.
 *
 * MEASURED
 * - Plan: OpenStreetMap way/610063187 and its building:part ways (ODbL). The state's survey lies 1.2 m east and 0.65 m south of it; OSM was kept so that the model covers what the map draws.
 * - Heights of roofs, ridges, gables, turrets and the octagon: surface and terrain model DOM1/DGM1 and LoD2 of Saxony (GeoSN, dl-de/by-2-0), with proportions between them scaled from the photos.
 * - Tower: 86 m to the tip (Wikipedia). The surface model ends at 74.8 m because its 1 m cells miss the thin tip; the long-lens photo of 2016, scaled on the ground plan, also gives 86 m.
 * PHOTOS (Wikimedia Commons)
 * - 071214KircheZeignerallee.jpg, Uwe Pilz, CC BY-SA 4.0: nave bay, rose, buttresses, stair turret
 * - DJI 0258 Kopie.jpg, Nikikau, CC BY-SA 4.0: a rose from inside, seven lights round one
 * - Die Kirche in Leipzig-Plagwitz (B. Strassberger, 1896).jpg, Bruno Heinrich Strassberger, public domain: from the south-east
 * - Heiki2020 Foto.jpg, Nikikau, CC BY-SA 4.0: from the north-west, choir, roof, tower
 * - Heilandskirche Leipzig (28530748681).jpg, Visions of Domino, CC BY 2.0
 * - Heilandskirche SusiOsuki.JPG, SusiOsuki, CC BY-SA 4.0: from the south-west, colours, side porch
 * - Heilandskirche.JPG, Fotograf A. D. Richter, public domain: about 1913, from the south-east
 * - Leipzig Plagwitz Heilandskirche.jpg, ALoK at German Wikipedia, CC BY-SA 3.0: from the north-east, sacristy
 * - Leipzig, Heilandskirche-20161112-001.jpg, Tilman2007, CC BY-SA 4.0: tower from the east
 * - Leipzig-Plagwitz, der Turm der Heilandskirche.jpg, Dguendel, CC BY 4.0: tower
 * - LeipzigWeißenfStr.JPG, Jwaller, CC BY-SA 3.0; Weißenfelser Straße in Leipzig mit Blick auf den Turm ... September 2024.jpg, Cmuelle8, CC0: tower
 * Look-only photos: none.
 *
 * ESTIMATED: the low rooms round the choir and the sacristy (only tree-covered views), depths of recesses, figures on the tower (shape only, their subjects are not known to us), the brick patterns (drawn larger and fewer than they are).
 * DOUBTFUL: the south portal. The porch hall of 1910 that the old photos show was taken down in 1953/54, and no photo shows clearly what stands there now: one glimpse gives a deep dark pointed arch between the buttresses, drawn here with the detail of the side porches. The west side is the mirror image of the east; no photo shows a difference.
 *
 * LIFT: heights were read from the street at 112.8 m; the ground falls about 0.6 m to the north, so the model is raised by G and its feet go down that far. Doors keep the street's level.
 */
import { Part, writeGlb, type V3 } from './mesh'
import { PALETTE, finish } from './palette'
import { closeUp, roomFor } from './close-backs'
import { archHead, archLine, bar, buttress, coneRoof, cullHidden, fill, finial, hook, moulding, ngon, pane, plain, plate, pointed, quad, rect, reveal, ribbon, sink, sq, tri, walls, whole, type Contour, type Facet, type XY } from './leipzig-thomaskirche'

const ID = 'leipzig-heilandskirche'
/** The street stands this much over the lowest drawn ground (north end). Everything below is measured from the street; the finished model is lifted by G. */
const G = 0.6
/** Set while building: the small tools draw simpler mouldings in the low model. */
let fine = true

type Parts = { br: Part; dk: Part; sl: Part; pl: Part; gl: Part; da: Part }
const parts0 = (): Parts => ({ br: new Part(), dk: new Part(), sl: new Part(), pl: new Part(), gl: new Part(), da: new Part() })

// ---------------------------------------------------------------- small tools
const circle = (c: number, z: number, r: number, n: number, turn = 0): Contour => Array.from({ length: n }, (_, i) => { const a = (i / n) * 2 * Math.PI + turn; return [c + r * Math.cos(a), z + r * Math.sin(a)] })
const loop = (c: Contour): XY[] => [...c, c[0]]
/** A turned or many-sided shaft from a profile of [radius, z]; closed on top. */
function shaft(p: Part, x: number, y: number, prof: [number, number][], n: number, turn = 0) {
  const R = prof.map(([r, z]) => Array.from({ length: n }, (_, i): V3 => { const a = ((i + 0.5) / n) * 2 * Math.PI + turn; return [x + r * Math.cos(a), y + r * Math.sin(a), z] }))
  p.loft(R); if (prof[prof.length - 1][0] > 0.02) p.cap(R[R.length - 1], true); if (prof[0][0] > 0.02) p.cap(R[0], false)
}
function box(p: Part, x0: number, x1: number, y0: number, y1: number, z0: number, z1: number) {
  const q = (z: number): V3[] => [[x0, y0, z], [x1, y0, z], [x1, y1, z], [x0, y1, z]]
  p.loft([q(z0), q(z1)]); p.cap(q(z1), true); p.cap(q(z0), false)
}
/** A string course with a sloped top, `h` high and standing out `d`. */
const course = (P: Parts, pts: XY[], closed: boolean, z: number, d = 0.16, h = 0.3, p: Part = P.dk) => moulding(p, pts, closed, fine && d > 0.17 ? [[0, z], [d, z + h * 0.35], [d, z + h * 0.65], [0, z + h + d * 0.5]] : [[0, z], [d, z + h * 0.5], [0, z + h + d * 0.5]])
/** The moulding under a roof's edge; the low model draws it as one sloping soffit. */
const gutter = (p: Part, pts: XY[], closed: boolean, prof: [number, number][]) => moulding(p, pts, closed, fine ? prof : [prof[0], prof[2]])
const facet = (a: XY, b: XY): Facet => walls([a, b])[0]
/** Little upright crest tiles along a ridge or hip. */
function crest(p: Part, a: V3, b: V3, step: number, r = 0.13) {
  const l = Math.hypot(b[0] - a[0], b[1] - a[1], b[2] - a[2]), n = Math.round(l / step)
  for (let i = 0; i <= n; i++) { const t = i / n, q = [0, 1, 2].map((k) => a[k] + (b[k] - a[k]) * t) as V3, s: V3[] = [[r, 0], [-r * 0.6, r], [-r * 0.6, -r]].map(([u, v]): V3 => [q[0] + u, q[1] + v, q[2] - 0.05]); for (let k = 0; k < 3; k++) tri(p, s[k], s[(k + 1) % 3], [q[0], q[1], q[2] + r * 2.8]) }
}
/** A hipped or sloping roof face given by its corners (counter-clockwise from above), planar or nearly. */
const face = (p: Part, ...v: V3[]) => { for (let i = 1; i < v.length - 1; i++) tri(p, v[0], v[i], v[i + 1]) }

/** A roll of moulded brick along a line on a wall: two sloping sides and a ridge, `w` wide and standing out to d1; mitred, its ends closed. */
function roll(p: Part, f: Facet, pts: XY[], w: number, d0: number, d1: number) {
  const n = pts.length, ring = Math.hypot(pts[0][0] - pts[n - 1][0], pts[0][1] - pts[n - 1][1]) < 1e-6, L: XY[] = [], R: XY[] = []
  for (let i = 0; i < n; i++) {
    const a = i ? pts[i - 1] : ring ? pts[n - 2] : pts[0], b = i < n - 1 ? pts[i + 1] : ring ? pts[1] : pts[n - 1], c = pts[i], lu = Math.hypot(c[0] - a[0], c[1] - a[1]) || 1, lv = Math.hypot(b[0] - c[0], b[1] - c[1]) || 1
    const m = [(c[0] - a[0]) / lu + (b[0] - c[0]) / lv, (c[1] - a[1]) / lu + (b[1] - c[1]) / lv], l = Math.hypot(m[0], m[1]) || 1, q = [-m[1] / l, m[0] / l], g = i < n - 1 ? [-(b[1] - c[1]) / lv, (b[0] - c[0]) / lv] : [-(c[1] - a[1]) / lu, (c[0] - a[0]) / lu], k = w / 2 / Math.max(0.5, Math.abs(q[0] * g[0] + q[1] * g[1]))
    L.push([c[0] + q[0] * k, c[1] + q[1] * k]); R.push([c[0] - q[0] * k, c[1] - q[1] * k])
  }
  const M = (i: number) => f.at(...pts[i], d1), l = (i: number) => f.at(...L[i], d0), q = (i: number) => f.at(...R[i], d0)
  for (let i = 0; i < n - 1; i++) { quad(p, q(i), q(i + 1), M(i + 1), M(i)); quad(p, M(i), M(i + 1), l(i + 1), l(i)) }
  if (!ring) { tri(p, q(0), M(0), l(0)); tri(p, l(n - 1), M(n - 1), q(n - 1)) }
}

// ---------------------------------------------------------------- openings
/** A slim lancet in the brick with a dark hood. */
function lancet(P: Parts, f: Facet, c: number, w: number, z0: number, zs: number, hi: boolean, o: { hood?: number; glass?: Part; depth?: number; roundel?: boolean } = {}): Contour {
  const rise = w * 0.95, g = o.glass ?? P.gl
  if (!hi) return pane(g, f, o.roundel === undefined ? rect(c - w / 2, c + w / 2, z0, zs + rise * 0.6) : pointed(c, w, z0, zs, rise, 1), 0, 0.07)
  const A = pointed(c, w, z0, zs, rise, 3), d = o.depth ?? 0.32
  reveal(P.dk, f, A, 0, A, -d)
  if (o.roundel) { const zr = zs + rise * 0.18, h = circle(c, zr, w * 0.33, 8), top = pointed(c, w, zs - w * 0.35, zs, rise, 3); fill(P.pl, f, top, -d + 0.08); quad(P.pl, f.at(...top[0], -d), f.at(...top[1], -d), f.at(...top[1], -d + 0.08), f.at(...top[0], -d + 0.08)); roll(P.dk, f, loop(h), 0.08, -d + 0.08, -d + 0.15) }
  fill(g, f, A, -d)
  if (o.hood !== 0) roll(P.dk, f, archLine(c, w / 2 + 0.16, zs, rise + 0.22, 2), 0.17, 0, 0.09)
  return A
}
/** Two lancets under a round light, as in the choir: the field between them is white plaster. */
function twoLight(P: Parts, f: Facet, c: number, w: number, z0: number, zs: number, rise: number, hi: boolean): Contour {
  const r = w * 0.33, zr = zs + rise * 0.36
  if (!hi) {
    const o = pointed(c, w + 0.3, z0, zs, rise * 1.1, 2); pane(P.pl, f, o, 0, 0.06)
    pane(P.gl, f, circle(c, zr, r, 6, 0), 0, 0.13)
    for (const k of [-1, 1]) pane(P.gl, f, pointed(c + (k * w) / 4, w / 2 - 0.14, z0 + 0.15, zs - w * 0.3, w * 0.38, 1), 0, 0.13)
    return []
  }
  const d = 0.5, A = pointed(c, w, z0, zs, rise, 5), B = pointed(c, w + 0.5, z0 - 0.3, zs, rise * (1 + 0.5 / w), 5)
  reveal(P.br, f, B, 0, A, -d); fill(P.gl, f, A, -d)
  roll(P.dk, f, archLine(c, w / 2 + 0.5, zs, rise * (1 + 1 / w), 4), 0.3, 0, 0.1)
  const h = w / 2, zb = zs - w * 0.3, a = archLine(c - h / 2, h / 2, zb, h * 0.8, 3), b = archLine(c + h / 2, h / 2, zb, h * 0.8, 3)
  const up = archHead(c, w, zs, rise, zb, 0, 5), field: Contour = [...a, ...b.slice(1), ...up.filter(([s, z]) => z > zb + 1e-6)], hole = circle(c, zr, r, 10)
  const e = -d + 0.14; plate(P.pl, f, field, [hole], e); reveal(P.dk, f, hole, e, hole, -d)
  for (const q of [a, b]) for (let i = 0; i < q.length - 1; i++) quad(P.dk, f.at(...q[i], -d), f.at(...q[i + 1], -d), f.at(...q[i + 1], e), f.at(...q[i], e))
  roll(P.dk, f, loop(hole), 0.13, e, e + 0.08)
  ribbon(P.dk, f, [[c, z0], [c, zb + 0.02]], 0.15, -d, e + 0.06, false, false)
  for (let z = z0 + 1.25; z < zb - 0.4; z += 2.0) ribbon(P.da, f, [[c - h, z], [c + h, z]], 0.05, -d, -d + 0.07, false, false)
  return B
}
/** The seven lights round one, white between them. */
function rose(P: Parts, f: Facet, c: number, z: number, R: number, hi: boolean, d: number) {
  const k = R / 1.75, H = [circle(c, z, 0.66 * k, 9), ...Array.from({ length: 7 }, (_, i) => { const a = Math.PI / 2 + (i * 2 * Math.PI) / 7; return circle(c + 1.2 * k * Math.cos(a), z + 1.2 * k * Math.sin(a), 0.48 * k, 7, a + Math.PI / 7) })]
  if (!hi) { pane(P.pl, f, circle(c, z, R, 8, Math.PI / 8), d, 0.07); pane(P.gl, f, circle(c, z, R * 0.8, 6, Math.PI / 6), d, 0.14); return }
  const o = circle(c, z, R, 14); plate(P.pl, f, o, H, d + 0.14)
  for (const h of H) { // a brick rim sloping in to the glass
    const m = h.reduce((a, v) => [a[0] + v[0] / h.length, a[1] + v[1] / h.length], [0, 0]), q = h.map(([x, y]): XY => [m[0] + (x - m[0]) * 0.8, m[1] + (y - m[1]) * 0.8])
    reveal(P.dk, f, h, d + 0.14, q, d + 0.06)
  }
  fill(P.gl, f, circle(c, z, R, 14), d + 0.07)
  roll(P.dk, f, loop(circle(c, z, R + 0.06, 14)), 0.16, d, d + 0.24)
}
/** A bevelled rim round an opening, rising from the wall at d0 to the opening's edge at d1. */
function ribbonRing(p: Part, f: Facet, h: Contour, w: number, d0: number, d1: number) {
  const m = h.reduce((a, v) => [a[0] + v[0] / h.length, a[1] + v[1] / h.length], [0, 0]), o = h.map(([s, z]): XY => { const l = Math.hypot(s - m[0], z - m[1]); return [m[0] + ((s - m[0]) * (l + w)) / l, m[1] + ((z - m[1]) * (l + w)) / l] })
  for (let i = 0; i < h.length; i++) { const j = (i + 1) % h.length; quad(p, f.at(...o[i], d0), f.at(...o[j], d0), f.at(...h[j], d1), f.at(...h[i], d1)) }
}
/** The round window with a triangle, as in every gable. */
function eye(P: Parts, f: Facet, c: number, z: number, r: number, hi: boolean, d: number, hole = false) {
  const o = circle(c, z, r, hi ? 12 : 6, Math.PI / 6), T = (k: number): Contour => [210, 330, 90].map((a) => [c + r * k * Math.cos((a * Math.PI) / 180), z - r * k * Math.sin((a * Math.PI) / 180)] as XY).reverse()
  if (!hi) { fill(P.pl, f, o, d + 0.07); reveal(P.pl, f, o, d, o, d + 0.07); const t = T(0.88); fill(hole ? P.br : P.dk, f, t, d + 0.14); reveal(P.dk, f, t, d + 0.07, t, d + 0.14); return }
  ribbonRing(P.dk, f, o, 0.15, d, d + 0.16); reveal(P.dk, f, o, d + 0.16, o, d + 0.065); fill(P.pl, f, o, d + 0.065)
  if (hole) { const t = T(0.97), q = circle(c, z, r * 0.24, 8); plate(P.br, f, t, [q], d + 0.155); reveal(P.br, f, t, d + 0.065, t, d + 0.155); reveal(P.da, f, q, d + 0.155, q, d + 0.13); fill(P.da, f, q, d + 0.13) }
  else roll(P.dk, f, loop(T(0.9)), 0.15, d + 0.065, d + 0.15)
}
/** The row of small round arches with white panels under the eaves. */
function arcade(P: Parts, f: Facet, s0: number, s1: number, n: number, z0: number, h: number, hi: boolean): Contour[] {
  if (!hi) n = Math.ceil(n / 4)
  const w = (s1 - s0) / n, out: Contour[] = []
  for (let i = 0; i < n; i++) {
    const c = s0 + w * (i + 0.5)
    if (!hi) { pane(P.pl, f, rect(c - w * 0.36, c + w * 0.36, z0 + h * 0.12, z0 + h * 0.92), 0, 0.07); continue }
    const a = pointed(c, w * 0.68, z0, z0 + h - w * 0.36, w * 0.35, 2)
    out.push(sink(P.dk, f, a, 0, 0.2, [], P.pl)); roll(P.dk, f, archLine(c, w * 0.42, z0 + h - w * 0.36, w * 0.45, 2), 0.11, 0, 0.1)
    roll(P.dk, f, [[c - w * 0.34, z0 + h * 0.52], [c + w * 0.34, z0 + h * 0.52]], 0.12, -0.21, -0.08)
  }
  return out
}
/** A standing figure, its back to the wall: robe, arms, shoulders, head. */
function statue(p: Part, x: number, y: number, z: number, h: number, yaw: number, hi: boolean) {
  const n = hi ? 8 : 4, c = Math.cos(yaw), s = Math.sin(yaw), E = (w: number, d: number, k: number, fw = 0): V3[] => Array.from({ length: n }, (_, i): V3 => { const a = ((i + 0.5) / n) * 2 * Math.PI, u = w * h * Math.cos(a), v = d * h * Math.sin(a) + fw * h; return [x + u * s + v * c, y - u * c + v * s, z + k * h] }).reverse()
  const R = hi ? [E(0.15, 0.12, 0), E(0.14, 0.12, 0.1), E(0.13, 0.11, 0.42), E(0.16, 0.13, 0.56, 0.02), E(0.17, 0.11, 0.72), E(0.13, 0.09, 0.8), E(0.05, 0.05, 0.83), E(0.065, 0.075, 0.87), E(0.075, 0.08, 0.93), E(0.04, 0.045, 1)] : [E(0.17, 0.15, 0), E(0.2, 0.15, 0.72), E(0.07, 0.07, 0.82), E(0.07, 0.07, 1)]
  const up = Math.sign((R[0][1][0] - R[0][0][0]) * (R[0][2][1] - R[0][1][1]) - (R[0][1][1] - R[0][0][1]) * (R[0][2][0] - R[0][1][0])) > 0, Q = up ? R : R.map((r) => r.slice().reverse())
  p.loft(Q); p.cap(Q[Q.length - 1], true); p.cap(Q[0], false)
}

// ---------------------------------------------------------------- deep porches
/** A deep porch: a pointed arch stepped back in rings, a red brick vault behind it and, at its end, the small dark door. Returns the hole for the front wall. */
function deep(P: Parts, f: Facet, d: number, o: { c: number; w: number; z0: number; zs: number; rise: number; in: number; door: number; rings?: number; step?: number; deep?: number }, hi: boolean): Contour {
  const seg = hi ? 4 : 2, n = hi ? o.rings ?? 3 : 1, sw = hi ? o.step ?? 0.16 : (o.step ?? 0.16) * 1.6, sd = o.deep ?? 0.26, at = (k: number) => pointed(o.c, o.w - 2 * k, o.z0, o.zs, o.rise * (1 - (2 * k) / o.w), seg)
  let e = d; const A = at(0)
  for (let i = 0; i < n; i++) { const a = at(i * sw), b = at((i + 1) * sw); reveal(P.br, f, a, e, a, e - sd, false); e -= sd; plate(i % 2 ? P.br : P.dk, f, a, [b].map((q) => q.map(([s, z], j): XY => (j < 2 ? [s, z + 1e-3] : [s, z]))), e) }
  const B = at(n * sw), g = d - o.in
  for (let i = 1; i < B.length; i++) { const j = (i + 1) % B.length; quad(P.br, f.at(...B[i], e), f.at(...B[j], e), f.at(...B[j], g), f.at(...B[i], g)) }
  quad(P.pl, f.at(o.c - o.w / 2, o.z0, d), f.at(o.c + o.w / 2, o.z0, d), f.at(o.c + o.w / 2, o.z0, g), f.at(o.c - o.w / 2, o.z0, g)) // the floor
  const dw = o.door, zd = o.z0 + 2.9, D = pointed(o.c, dw, o.z0 + 0.02, zd, dw * 0.55, hi ? 3 : 1)
  if (hi) {
    fill(P.br, f, B, g); const J = pointed(o.c, dw + 0.7, o.z0 + 0.01, zd, dw * 0.9, 3)
    plate(P.dk, f, J, [D.map(([s, z], j): XY => (j < 2 ? [s, z + 1e-3] : [s, z]))], g + 0.3); reveal(P.br, f, J, g, J, g + 0.3, false); reveal(P.br, f, D, g + 0.3, D, g + 0.08, false); fill(P.da, f, D, g + 0.08)
    for (const s of [-0.25, 0.25]) for (const z of [0.7, 1.9]) ribbon(P.dk, f, [[o.c + s * dw - dw * 0.19, o.z0 + z], [o.c + s * dw + dw * 0.19, o.z0 + z]], 0.1, g + 0.08, g + 0.13)
    ribbon(P.dk, f, [[o.c, o.z0 + 0.1], [o.c, zd]], 0.07, g + 0.08, g + 0.14)
    const t = circle(o.c, (zd + dw * 0.9 + Math.max(...B.map((v) => v[1]))) / 2 - 0.08, 0.29, 10); fill(P.pl, f, t, g + 0.12); reveal(P.pl, f, t, g, t, g + 0.12)
    roll(P.dk, f, archLine(o.c, o.w / 2 + 0.16, o.zs, o.rise * (1 + 0.32 / o.w), 4), 0.26, d, d + 0.12)
  } else { fill(P.br, f, B, g); pane(P.da, f, D, g, 0.1) }
  return A
}

// ================================================================ nave, one side
const XW = 8.5, KX = 2.6, KZ = 19.8, RZ = 24.2, VZ = 15.2
const BAY: [number, number, number][] = [[-11.05, -8.0, -4.95], [-4.95, -1.88, 1.2], [1.2, 4.1, 7.0], [7.0, 10.15, 13.35]]
function nave(P: Parts, hi: boolean) {
  const f = facet([XW, -12.2], [XW, 13.9]), S = (y: number) => y + 12.2
  plain(P.br, f, -G, 5.4)
  plain(P.br, facet([XW, -12.6], [XW, -11.05]), 5.4, VZ); plain(P.br, facet([XW, 13.35], [XW, 13.9]), 5.4, VZ)
  BAY.forEach(([a, c, b], i) => {
    const sa = S(a), sb = S(b), sc = S(c), top = 20.75, foot = VZ + 0.55
    const out: Contour = [[sa, 5.4], [sb, 5.4], [sb, foot], [sc, top], [sa, foot]], H: Contour[] = []
    const A = pointed(sc, 4.35, 6.9, 13.6, 2.9, hi ? 5 : 2), d = -0.45 // the blind arch that holds rose and lancets
    reveal(P.br, f, A, 0, A, d); H.push(A)
    const L: Contour[] = []
    for (let k = 0; k < 4; k++) { const s = sc + (k - 1.5) * 0.98; if (hi) { const q = pointed(s, 0.74, 7.25, 10.75, 0.62, 3); reveal(P.dk, f, q, d, q, d - 0.25); fill(P.gl, f, q, d - 0.25); L.push(q); roll(P.dk, f, archLine(s, 0.45, 10.75, 0.8, 2), 0.13, d, d + 0.1);  } else pane(P.gl, f, rect(s - 0.37, s + 0.37, 7.25, 11.2), d, 0.07) }
    plate(P.br, f, A, L, d); rose(P, f, sc, 13.7, 1.8, hi, d)
    if (hi) {
      for (const k of [-1, 1]) { const q = circle(sc + k * 1.78, 12.05, 0.24, 6); pane(P.pl, f, q, d, 0.07) }
      roll(P.dk, f, [[sc - 2.3, 6.9], ...archLine(sc, 2.3, 13.6, 3.08, 4), [sc + 2.3, 6.9]], 0.2, 0, 0.1)
      roll(P.pl, f, archLine(sc, 2.48, 13.6, 3.32, 4), 0.09, 0, 0.06)
    }
    plate(P.br, f, out, H); if (hi) eye(P, f, sc, 18.05, 0.74, hi, 0); else pane(P.pl, f, circle(sc, 18.05, 0.72, 6, 0), 0, 0.07)
    // coping, the gable's back, and the brick stump on its point
    const q = (s: number, z: number, e: number) => f.at(s, z, e), co = hi ? P.br : P.br
    for (const [s0, z0, s1, z1, k] of [[sb, foot, sc, top, 1], [sc, top, sa, foot, -1]] as const) { const n = 0.2, D = hi ? 0.16 : 0, t = -0.5
      quad(co, q(s0, z0 + n, D), q(s0, z0 + n, t), q(s1, z1 + n, t), q(s1, z1 + n, D)); quad(hi ? P.dk : co, q(s0, z0 - 0.12, D), q(s0, z0 + n, D), q(s1, z1 + n, D), q(s1, z1 - 0.12, D)); if (hi) quad(P.dk, q(s0, z0 - 0.12, 0), q(s0, z0 - 0.12, D), q(s1, z1 - 0.12, D), q(s1, z1 - 0.12, 0)); quad(co, q(s1, z1 + n, t), q(s0, z0 + n, t), q(s0, z0 - 0.9, t), q(s1, z1 - 0.9, t)); void k }
    for (const [s, k] of [[sa, -1], [sb, 1]] as const) { const C: Contour = [[s, foot - 0.12], [s, foot + 0.2]]; if (k > 0) quad(co, q(C[0][0], C[0][1], hi ? 0.16 : 0), q(C[0][0], C[0][1], -0.5), q(C[1][0], C[1][1], -0.5), q(C[1][0], C[1][1], hi ? 0.16 : 0)); else quad(co, q(C[0][0], C[0][1], -0.5), q(C[0][0], C[0][1], hi ? 0.16 : 0), q(C[1][0], C[1][1], hi ? 0.16 : 0), q(C[1][0], C[1][1], -0.5)) }
    box(P.br, XW - 0.62, XW + 0.2, c - 0.38, c + 0.38, 20.0, 21.6); if (hi) box(P.dk, XW - 0.7, XW + 0.28, c - 0.47, c + 0.47, 21.55, 21.78)
    { const z = hi ? 21.77 : 21.59, e: V3[] = [[XW - 0.7, c - 0.47, z], [XW + 0.28, c - 0.47, z], [XW + 0.28, c + 0.47, z], [XW - 0.7, c + 0.47, z]], u: V3 = [XW - 0.21, c - 0.26, 22.8], v: V3 = [XW - 0.21, c + 0.26, 22.8]; tri(P.br, e[0], e[1], u); quad(P.br, e[1], e[2], v, u); tri(P.br, e[2], e[3], v); quad(P.br, e[3], e[0], u, v); if (!hi) face(P.br, ...e.slice().reverse()) }
    // roofs
    const K: V3 = [KX, c, KZ], F: V3 = [XW - 0.3, c, KZ], Va: V3 = [XW, a, VZ], Vb: V3 = [XW, b, VZ], Ka: V3 = [KX, a, KZ], Kb: V3 = [KX, b, KZ]
    tri(P.sl, K, Va, F); tri(P.sl, K, Ka, Va)
    if (i < 3) { tri(P.sl, K, F, Vb); tri(P.sl, K, Vb, Kb) } else face(P.sl, K, F, [XW + 0.2, 14.1, VZ - 0.35], [KX, 14.1, VZ - 0.35])
    if (hi) { crest(P.dk, [KX + 0.6, c, KZ], F, 1.0, 0.13); if (i) crest(P.sl, Ka, K, 1.0, 0.13); if (i < 3) crest(P.sl, K, Kb, 1.0, 0.13) }
  })
  // upper, steeper roof with its crest, as far as the choir's hip
  quad(P.sl, [0, -14.3, RZ], [KX, -14.3, KZ], [KX, 10.2, KZ], [0, 10.2, RZ])
  // shoulder wall beside the choir
  const n = facet([XW, 13.9], [4.3, 13.9]); plain(P.br, n, -G, VZ - 0.08); course(P, [[XW, 13.35], [XW, 13.9], [4.3, 13.9]], false, VZ - 0.65, 0.2, 0.35)
  box(P.br, 7.55, 8.62, 13.0, 14.05, 13.9, 15.9); { const e: V3[] = [[7.5, 12.95, 15.9], [8.68, 12.95, 15.9], [8.68, 14.1, 15.9], [7.5, 14.1, 15.9]]; coneRoof(P.br, e, [8.1, 13.5, 16.9], { closed: true, floor: true }) }
  course(P, [[XW, -12.2], [XW, 13.9], [4.3, 13.9]], false, 5.2, 0.2, 0.3); if (hi) course(P, [[XW, -12.2], [XW, 13.35]], false, 1.5, 0.14, 0.25)
  if (hi) { diaper(P, f, 0.2, f.w - 0.2, 4.2, 5.1); course(P, [[XW, -12.2], [XW, 13.9], [4.3, 13.9]], false, 6.45, 0.1, 0.2) }
  // battered buttresses with a spout over each
  for (const y of [-4.95, 1.2, 7.0, 13.35]) {
    const s = S(y), w = 1.05; butt(P, f, s, w, 3.0, hi)
    if (hi) { const q = f.at(s, 0, 0.45); shaft(P.dk, q[0], q[1], [[0.15, 14.5], [0.15, 15.6], [0.25, 16.0]], 4); box(P.da, XW + 0.1, XW + 1.6, y - 0.14, y + 0.14, 16.0, 16.16) }
  }
}
/** A buttress: upright foot, long batter, upright shaft, weathered top; its foot runs down to the lowest ground. */
function butt(P: Parts, f: Facet, c: number, w: number, d: number, hi: boolean, z = [5.4, 11.2, 13.7, 14.9]) {
  buttress({ wall: P.br, cap: P.br }, f, c, w, [[d, -G], [d, z[0]], ...(hi ? [[d - 0.15, z[0] + 0.15] as [number, number]] : []), [1.15, z[1]], [1.15, z[2]], [0, z[3]]])
  const ring = (e: number): XY[] => { const q = (s: number, k: number): XY => { const v = f.at(s, 0, k); return [v[0], v[1]] }; return [q(c - w / 2, 0), q(c - w / 2, e), q(c + w / 2, e), q(c + w / 2, 0)] }
  if (!hi) return
  course(P, ring(d), false, z[0] - 0.25, 0.16, 0.28)
  const g = facet(ring(d)[1], ring(d)[2]); diaper(P, g, 0.08, w - 0.08, 4.2, 5.1)
  // glazed edges of the batter
  for (const s of [c - w / 2 + 0.13, c + w / 2 - 0.13]) { const a = f.at(s - 0.07, z[0] + 0.2, d - 0.18), b = f.at(s + 0.07, z[0] + 0.2, d - 0.18), e = f.at(s + 0.07, z[1], 1.135), h = f.at(s - 0.07, z[1], 1.135), up = (v: V3): V3 => { const o = f.at(0, 0, 0.08), /* feet sunk a little in the batter */ p = f.at(0, 0, 0); return [v[0] + o[0] - p[0], v[1] + o[1] - p[1], v[2] + 0.03] }
    const A = [a, b, e, h].map(up); quad(P.dk, A[0], A[1], A[2], A[3]); quad(P.dk, A[1], A[0], a, b); quad(P.dk, A[3], A[2], e, h); quad(P.dk, b, e, A[2], A[1]); quad(P.dk, h, a, A[0], A[3]) }
}
/** The lozenge frieze in dark headers over the plinth. */
function diaper(P: Parts, f: Facet, s0: number, s1: number, z0: number, z1: number) {
  const n = Math.max(1, Math.round((s1 - s0) / 1.45)), w = (s1 - s0) / n, m = (z0 + z1) / 2, A: XY[] = [[s0, m]], B: XY[] = [[s0, m]]
  for (let i = 0; i < n; i++) { A.push([s0 + (i + 0.5) * w, z1], [s0 + (i + 1) * w, m]); B.push([s0 + (i + 0.5) * w, z0], [s0 + (i + 1) * w, m]) }
  roll(P.dk, f, A, 0.13, 0, 0.065); roll(P.dk, f, B, 0.13, 0, 0.065)
}

// ================================================================ stair turret, link and side porch, one side
function flank(P: Parts, hi: boolean) {
  const X = 8.5, Y = -14.2
  // link between tower and turret
  const LY = -15.95, s = facet([4.5, LY], [7.6, LY]); const H = hi ? arcade(P, s, 0.15, 2.35, 3, 16.1, 1.55, hi) : arcade(P, s, 0.15, 2.35, 3, 16.1, 1.55, hi)
  plate(P.br, s, whole(s, 5.0, 18.0), [...H, lancet(P, s, 1.0, 0.55, 9.3, 13.0, hi, { roundel: false, depth: 0.2 })].filter((q) => q.length)); course(P, [[4.5, LY], [7.6, LY]], false, 15.6, 0.14, 0.3); quad(P.sl, [4.5, -16.12, 5.15], [6.6, -16.12, 5.15], [6.6, LY + 0.02, 5.4], [4.5, LY + 0.02, 5.4])
  gutter(P.dk, [[4.5, LY], [7.6, LY]], false, [[0, 17.72], [0.28, 17.95], [0.28, 18.06], [0, 18.08]])
  const r0 = -13.2; face(P.sl, [0, -16.25, 18.1], [X, -16.25, 18.1], [X, r0, KZ], [0, r0, KZ])
  tri(P.sl, [KX, r0, KZ], [X, r0, KZ], [X, -11.05, VZ]); tri(P.sl, [KX, r0, KZ], [X, -11.05, VZ], [KX, -11.05, KZ]); tri(P.br, [X, r0, KZ], [X, r0, VZ], [X, -11.05, VZ])
  // turret: square foot, broaches, eight sides
  const B: XY[] = [[6.5, -16.2], [10.5, -16.2], [10.5, -12.2], [6.5, -12.2]], F = walls(B); for (const f of F) { plain(P.br, f, -G, 5.3); if (hi) diaper(P, f, 0.1, f.w - 0.1, 4.2, 5.1) }
  course(P, B, true, 5.15, 0.18, 0.3); if (hi) course(P, B, true, 1.5, 0.14, 0.25)
  face(P.br, [6.5, -16.2, 5.45], [10.5, -16.2, 5.45], [10.5, -12.2, 5.45], [6.5, -12.2, 5.45])
  const a = 1.93, O = ngon(X, Y, a, 8), W = walls(O, true), t = a * Math.tan(Math.PI / 8)
  for (const [u, v] of [[1, -1], [1, 1], [-1, -1]]) { const k: V3 = [X + 2 * u, Y + 2 * v, 5.45], p: V3 = [X + a * u, Y + t * v, 5.45], q: V3 = [X + t * u, Y + a * v, 5.45], m: V3 = [X + ((a + t) / 2) * u, Y + ((a + t) / 2) * v, 8.4]; if (u * v > 0) { tri(P.br, k, q, m); tri(P.br, p, k, m) } else { tri(P.br, k, m, q); tri(P.br, p, m, k) } }
  W.forEach((f, i) => { // side 0 looks east, counter-clockwise; 3 to 5 stand in the nave and the link
    const c = f.w / 2, open = i !== 4 && i !== 3
    const holes = open ? [lancet(P, f, c, 0.52, 8.7, 13.4, hi, { roundel: true, depth: 0.28 }), ...arcade(P, f, 0.12, f.w - 0.12, 2, 16.1, 1.5, hi)].filter((q) => q.length) : []
    plate(P.br, f, whole(f, 5.3, 18.0), holes)
  })
  course(P, O, true, 15.55, 0.16, 0.3); 
  gutter(P.dk, O, true, [[0, 17.7], [0.34, 18.05], [0.34, 18.2], [0, 18.3]])
  const e = ngon(X, Y, a + 0.36, 8).map(([x, y]): V3 => [x, y, 18.18]), tip: V3 = [X, Y, 27.2]; coneRoof(P.sl, e, tip, { closed: true })
  shaft(P.da, X, Y, hi ? [[0.38, 26.2], [0.24, 26.5], [0.07, 28.0], [0.1, 28.1], [0.22, 28.3], [0.1, 28.5], [0.03, 28.6]] : [[0.3, 26.2], [0.05, 28.6]], hi ? 8 : 4)
  if (hi) for (const v of e) { const q: V3 = [X + (v[0] - X) * 0.1, Y + (v[1] - Y) * 0.1, 18.18 + 9.02 * 0.9]; for (let k = 0; k < 7; k++) { const u = (k + 0.5) / 7, l = Math.hypot(v[0] - X, v[1] - Y); hook(P.sl, [v[0] + (q[0] - v[0]) * u, v[1] + (q[1] - v[1]) * u, v[2] + (q[2] - v[2]) * u], [(v[0] - X) / l, (v[1] - Y) / l, 0], 0.13) } }
  // side porch between turret and tower buttress
  const y0 = -21.1, y1 = -16.2, f = facet([X, y0], [X, y1]), c = -18.65 - y0, A = deep(P, f, 0, { c, w: 3.85, z0: 0.3, zs: 4.25, rise: 2.75, in: 2.5, door: 1.35, rings: 4, step: 0.19, deep: 0.42 }, hi)
  const ew = 5.4, ap = 9.35, L: Contour = [[0, -G], [c - 1.925, -G], ...[...A.slice(2)].map((q) => q), [c + 1.925, -G], [f.w, -G], [f.w, ew], [c, ap], [0, ew]]
  // wall with the arch cut out from below
  const arch = A.slice(2), R = arch.slice(0, (arch.length + 1) / 2), Lf = arch.slice((arch.length - 1) / 2)
  void L; plate(P.br, f, [[c + 1.925, -G], [f.w, -G], [f.w, ew], [c, ap], [c, R[R.length - 1][1]], ...R.slice(0, -1).reverse()]); plate(P.br, f, [[0, -G], [c - 1.925, -G], ...Lf.slice(1).reverse(), [c, Lf[0][1]], [c, ap], [0, ew]])
  eave(P, X, y0, y1, 4.4, ew, ap, hi); plain(P.br, facet([4.5, y0], [X, y0]), -G, ew)
  for (const [q, dd] of hi ? [[0.3, 0], [0.15, 0.4], [0, 0.8]] : [[0.3, 0], [0.1, 0.6]]) box(P.pl, X - 0.3, X + 0.1 + dd, -18.65 - 1.925, -18.65 + 1.925, -G, q)
  box(P.br, X - 0.35, X + 0.35, y0 - 0.1, y0 + 0.5, -G, 5.6); if (hi) box(P.dk, X - 0.42, X + 0.42, y0 - 0.17, y0 + 0.57, 5.4, 5.6); coneRoof(P.br, [[X - 0.42, y0 - 0.17, 5.6], [X + 0.42, y0 - 0.17, 5.6], [X + 0.42, y0 + 0.57, 5.6], [X - 0.42, y0 + 0.57, 5.6]], [X, y0 + 0.2, 6.7], { closed: true })
  // the thick cross-shaped finial on its plinth
  { const x = X - 0.1, y = -18.65, z = 9.45, b = (v: number, u: number, a: number, e: number) => box(P.dk, x - v, x + v, y - u, y + u, a, e)
    if (hi) b(0.34, 0.36, z - 0.2, z + 0.12); b(0.15, 0.17, z, z + 1.55); b(0.17, 0.38, z + 0.78, z + 1.14); if (hi) b(0.19, 0.24, z + 1.38, z + 1.6) }
}
/** The porch roof with its raised gable. */
function eave(P: Parts, X: number, y0: number, y1: number, xb: number, ew: number, ap: number, hi: boolean) {
  const c = (y0 + y1) / 2, r = ap - 0.35, e = ew - 0.25
  quad(P.sl, [xb, y0 - 0.1, e], [X - 0.3, y0 - 0.1, e], [X - 0.3, c, r], [xb, c, r]); quad(P.sl, [X - 0.3, y1 + 0.1, e], [xb, y1 + 0.1, e], [xb, c, r], [X - 0.3, c, r])
  const P2 = (y: number, z: number, x: number): V3 => [x, y, z], D = X + 0.14, t = X - 0.34
  for (const [a, za, b, zb] of [[y1, ew, c, ap], [c, ap, y0, ew]] as const) { const n = 0.22
    quad(P.br, P2(a, za + n, D), P2(a, za + n, t), P2(b, zb + n, t), P2(b, zb + n, D)); quad(P.dk, P2(a, za - 0.1, D), P2(a, za + n, D), P2(b, zb + n, D), P2(b, zb - 0.1, D)); quad(P.dk, P2(a, za - 0.1, X), P2(a, za - 0.1, D), P2(b, zb - 0.1, D), P2(b, zb - 0.1, X)); quad(P.br, P2(b, zb + n, t), P2(a, za + n, t), P2(a, za - 0.6, t), P2(b, zb - 0.6, t)) }
  if (hi) for (const k of [-1, 1]) { // little steps up the coping and corbels under it
    const h = (y1 - y0) / 2, q = (u: number, x: number, dz = 0): V3 => [x, c + k * h * u, ap + 0.22 - (ap - ew) * u + dz], R = (...v: V3[]) => face(P.br, ...(k > 0 ? v : v.reverse())), n = 8, rf = facet([X, y0], [X, y1])
    for (let i = 0; i < n; i++) { const a = (i + 0.95) / (n + 0.6), b = a + 0.62 / n, dz = ((ap - ew) * 0.62) / n, x = D - 0.03, w = t + 0.03
      R(q(a, w), q(a, x), q(b, x, dz), q(b, w, dz)); R(q(b, w, dz), q(b, x, dz), q(b, x), q(b, w)); R(q(a, x), q(b, x), q(b, x, dz)); R(q(a, w), q(b, w, dz), q(b, w)) }
    for (let i = 0; i < 7; i++) { const u = (i + 0.9) / 7.4, s = c - y0 + k * h * u, z = ap - (ap - ew) * u - 0.02, r = [[s - 0.08, z - 0.34], [s + 0.08, z - 0.34], [s + 0.08, z], [s - 0.08, z]] as Contour; fill(P.dk, rf, r, 0.1); reveal(P.dk, rf, r, 0, r, 0.1) }
  }
}
/** A brick cross on a gable point. */
function cross(P: Parts, x: number, y: number, z: number, hi: boolean, along: 'x' | 'y') {
  if (hi) box(P.dk, x - 0.3, x + 0.3, y - 0.3, y + 0.3, z - 0.35, z + 0.05)
  const b = (u: number, v: number, a: number, e: number) => (along === 'y' ? box(P.br, x - v, x + v, y - u, y + u, a, e) : box(P.br, x - u, x + u, y - v, y + v, a, e))
  b(0.13, 0.12, z, z + 1.35); b(0.45, 0.11, z + 0.72, z + 0.98); if (hi) { b(0.2, 0.15, z + 1.25, z + 1.45); for (const k of [-1, 1]) { const c = (k * 0.45) as number; if (along === 'y') box(P.br, x - 0.14, x + 0.14, y + c - 0.07, y + c + 0.07, z + 0.64, z + 1.06); else box(P.br, x + c - 0.07, x + c + 0.07, y - 0.14, y + 0.14, z + 0.64, z + 1.06) } }
}

// ================================================================ tower
const TY = -18.7
/** A pair of white blind lights under a round one, in a pointed brick arch. */
function belWin(P: Parts, f: Facet, c: number, zb: number, hi: boolean): Contour {
  const w = 1.3, zs = 24.3, rise = 1.35, zr = 24.75
  if (!hi) { pane(P.pl, f, pointed(c, 1.0, Math.max(zb, 20.5), 24.3, 1.1, 1), 0, 0.08); return [] }
  const A = pointed(c, w, zb, zs, rise, 4), d = -0.3; reveal(P.br, f, A, 0, A, d)
  const q = circle(c, zr, 0.45, 10); fill(P.pl, f, archHead(c, w, zs, rise, 24.0, 0, 4), d + 0.02); roll(P.dk, f, loop(q), 0.14, d + 0.02, d + 0.13)
  fill(P.br, f, [A[0], A[1], [c + w / 2, 24.0], [c - w / 2, 24.0]], d)
  for (const k of [-1, 1]) { const L = pointed(c + k * 0.31, 0.44, Math.max(zb + 0.1, 20.5), 23.6, 0.3, 2); fill(P.pl, f, L, d + 0.08); reveal(P.pl, f, L, d, L, d + 0.08); if (zb < 19) { const s = pointed(c + k * 0.31, 0.36, 19.1, 19.9, 0.22, 2); fill(P.da, f, s, d + 0.08); reveal(P.da, f, s, d, s, d + 0.08) } }
  ribbon(P.dk, f, [[c, zb], [c, 24.0]], 0.13, d, d + 0.17, false, false); ribbon(P.dk, f, [[c - w / 2, 23.98], [c + w / 2, 23.98]], 0.1, d, d + 0.14, false, false)
  roll(P.dk, f, archLine(c, 0.98, zs, 1.95, 3), 0.3, 0, 0.09)
  return A
}
function towerBase(P: Parts, hi: boolean) {
  const B = sq(0, TY, 4.5), F = walls(B, true) // 0 south, 1 east, 2 north, 3 west
  F.forEach((f, i) => {
    const H: Contour[] = []
    for (const k of [-1, 1]) H.push(belWin(P, f, 4.5 + k * 1.35, i === 2 ? 22.9 : 18.7, hi))
    if (i === 1) H.push(...arcade(P, f, 1.9, 6.9, 6, 16.1, 1.5, hi)); if (i === 3) H.push(...arcade(P, f, 2.1, 7.1, 6, 16.1, 1.5, hi))
    if (i === 0) for (const k of [-1, 1]) H.push(...arcade(P, f, 4.5 + k * 2.75 - 0.75, 4.5 + k * 2.75 + 0.75, 2, 16.1, 1.5, hi))
    plate(P.br, f, whole(f, -G, 27), H.filter((q) => q.length))
    if (hi) { // zigzag band in the plaster at the springing, and corner rolls
      if (i !== 2) for (const [a, b] of [[0.35, 2.1], [3.9, 5.1], [6.9, 8.65]]) zig(P, f, a, b, 24.35)
      for (const s of [0.16, f.w - 0.16]) roll(P.dk, f, [[s, 18.4], [s, 26.8]], 0.16, 0, 0.08)
    }
    // gallery: cornice, frieze with white rounds, coping; a small bay in the middle
    const u = facet([f.at(0, 0, 0.22)[0], f.at(0, 0, 0.22)[1]], [f.at(f.w, 0, 0.22)[0], f.at(f.w, 0, 0.22)[1]])
    for (const k of [-1, 1]) { const a = 4.5 + k * 2.15 - 1.25; if (!hi) { if (k > 0) pane(P.pl, u, rect(1.2, 7.8, 27.6, 27.9), 0, 0.07); continue } const R = rect(a, a + 2.5, 27.42, 28.08); fill(P.dk, u, R, 0.04); reveal(P.dk, u, R, 0, R, 0.04); for (let j = 0; j < 4; j++) { const q = circle(a + (j + 0.5) * 0.625, 27.75, 0.26, 4); fill(P.pl, u, q, 0.1); reveal(P.pl, u, q, 0.04, q, 0.1) } }
    const m = (s: number, d: number): XY => { const v = f.at(s, 0, d); return [v[0], v[1]] }, bay = [m(3.95, 0.2), m(3.95, 0.5), m(5.05, 0.5), m(5.05, 0.2)]
    for (const g of walls(bay)) plain(P.br, g, 27.1, 28.5)
    face(P.dk, f.at(3.95, 28.5, 0.2), f.at(3.95, 28.5, 0.5), f.at(5.05, 28.5, 0.5), f.at(5.05, 28.5, 0.2)); quad(P.dk, f.at(3.95, 26.5, 0), f.at(5.05, 26.5, 0), f.at(5.05, 27.1, 0.5), f.at(3.95, 27.1, 0.5)); tri(P.dk, f.at(3.95, 26.5, 0), f.at(3.95, 27.1, 0.5), f.at(3.95, 27.1, 0)); tri(P.dk, f.at(5.05, 26.5, 0), f.at(5.05, 27.1, 0), f.at(5.05, 27.1, 0.5))
  })
  if (!hi) moulding(P.br, B, true, [[0, 26.4], [0.22, 26.95], [0.22, 28.7], [-0.5, 28.72]]); else moulding(P.dk, B, true, [[0, 26.35], [0.3, 26.85], [0.3, 27.0], [0.22, 27.05]]); if (hi) moulding(P.br, B, true, [[0.22, 27.0], [0.22, 28.4]]); if (hi) moulding(P.dk, B, true, [[0.22, 28.35], [0.34, 28.5], [0.34, 28.7], [-0.5, 28.72]])
  face(P.dk, ...sq(0, TY, 4.1).map(([x, y]): V3 => [x, y, 28.7]))
  if (hi) course(P, B, true, 18.0, 0.2, 0.34); course(P, B, true, 15.45, 0.18, 0.34)
  // corner turrets and the broaches behind them
  for (const u of [-1, 1]) for (const v of [-1, 1]) {
    const x = u * 3.95, y = TY + v * 3.95, a = 0.72, O = ngon(x, y, a, 8)
    if (hi) { shaft(P.dk, x, y, [[0.3, 25.9], [0.96, 27.0], [0.96, 28.75], [0.7, 28.8]], 8) }
    walls(O, true).forEach((f, i) => { const c = f.w / 2, o = rect(c - 0.13, c + 0.13, 29.35, 30.4); plate(P.br, f, whole(f, 28.6, 30.9), hi && i % 2 ? [sink(P.dk, f, o, 0, 0.1, [], P.pl)] : []) })
    if (hi) moulding(P.dk, O, true, [[0, 30.7], [0.17, 30.9], [0.17, 31.05], [0, 31.1]])
    coneRoof(P.br, ngon(x, y, hi ? a + 0.19 : a, 8).map(([p, q]): V3 => [p, q, hi ? 31.0 : 30.9]), [x, y, hi ? 34.3 : 34.8], { closed: true })
    if (hi) { shaft(P.dk, x, y, [[0.09, 33.8], [0.16, 34.15], [0.09, 34.3], [0.13, 34.5], [0.02, 34.95]], 6) }
    const e = 4.25, t = e * Math.tan(Math.PI / 8), A: V3 = [u * e, TY + v * t, 28.7], C: V3 = [u * 4.3, TY + v * 4.3, 28.7], D: V3 = [u * t, TY + v * e, 28.7], T: V3 = [u * (e + t) / 2, TY + (v * (e + t)) / 2, 32.0]
    if (u * v > 0) { tri(P.br, A, C, T); tri(P.br, C, D, T) } else { tri(P.br, C, A, T); tri(P.br, D, C, T) }
  }
}
/** A zigzag band of light and dark brick. */
function zig(P: Parts, f: Facet, a: number, b: number, z: number) {
  const n = Math.max(2, Math.round((b - a) / 0.45)), w = (b - a) / n, L: XY[] = []; for (let i = 0; i <= n; i++) L.push([a + i * w, z + (i % 2 ? 0.17 : -0.17)])
  roll(P.pl, f, L, 0.1, 0, 0.06)
}
function octagon(P: Parts, hi: boolean) {
  const O = ngon(0, TY, 4.25, 8), W = walls(O, true), U = ngon(0, TY, 4.42, 8), V = walls(U, true)
  W.forEach((f) => {
    const c = f.w / 2, A = pointed(c, 1.15, 30.9, 39.0, 1.25, hi ? 4 : 1), H: Contour[] = []
    if (hi) {
      const d = -0.42; reveal(P.br, f, A, 0, A, d); fill(P.da, f, A, d); H.push(A)
      // white head with its round, a brick crossing, louvres
      const q = circle(c, 39.25, 0.4, 10), zb = 38.2, top: Contour = [...archLine(c, 0.56, zb - 0.55, 0.55, 3), ...archHead(c, 1.15, 39.0, 1.25, zb - 0.55, 0, 4).filter(([, z]) => z > zb - 0.54)]
      plate(P.pl, f, top, [], d + 0.22); roll(P.dk, f, loop(q), 0.13, d + 0.22, d + 0.32); for (let i = 0; i < 6; i++) { const L = archLine(c, 0.56, zb - 0.55, 0.55, 3); quad(P.pl, f.at(...L[i], d), f.at(...L[i + 1], d), f.at(...L[i + 1], d + 0.22), f.at(...L[i], d + 0.22)) }
      const k = rect(c - 0.575, c + 0.575, 34.2, 34.75); fill(P.br, f, k, d + 0.25); quad(P.br, f.at(c - 0.575, 34.2, d), f.at(c + 0.575, 34.2, d), f.at(c + 0.575, 34.2, d + 0.25), f.at(c - 0.575, 34.2, d + 0.25)); quad(P.dk, f.at(c - 0.575, 34.75, d + 0.25), f.at(c + 0.575, 34.75, d + 0.25), f.at(c + 0.575, 34.9, d), f.at(c - 0.575, 34.9, d))
      for (const [z0, z1] of [[31.15, 34.1], [35.0, 37.6]]) for (let z = z0; z < z1; z += 0.62) { const h = 0.575; quad(P.da, f.at(c - h, z, d + 0.26), f.at(c + h, z, d + 0.26), f.at(c + h, z + 0.36, d + 0.02), f.at(c - h, z + 0.36, d + 0.02)); quad(P.da, f.at(c - h, z + 0.3, d + 0.02), f.at(c + h, z + 0.3, d + 0.02), f.at(c + h, z, d + 0.26), f.at(c - h, z, d + 0.26)) }
      const g = pointed(c, 0.8, 28.8, 29.6, 0.45, 3); H.push(sink(P.br, f, g, 0, 0.35, [], P.da))
      roll(P.dk, f, archLine(c, 1.12, 39.0, 2.0, 3), 0.32, 0, 0.1)
      for (const s of [0.13, f.w - 0.13]) roll(P.dk, f, [[s, 28.8], [s, 41.6]], 0.14, 0, 0.08)
      // six white rings in the frieze
      const s0 = c - 1.35, R = rect(s0, s0 + 2.7, 40.9, 41.5); fill(P.dk, f, R, 0.04); reveal(P.dk, f, R, 0, R, 0.04)
      for (let i = 0; i < 5; i++) { const r = circle(s0 + 0.27 + i * 0.54, 41.2, 0.24, 5, Math.PI / 2); fill(P.pl, f, r, 0.1); reveal(P.pl, f, r, 0.04, r, 0.1) }
    } else { pane(P.da, f, rect(c - 0.5, c + 0.5, 31, 38.3), 0, 0.08); pane(P.pl, f, circle(c, 39.3, 0.55, 4), 0, 0.08); pane(P.pl, f, rect(c - 1.3, c + 1.3, 41.0, 41.42), 0, 0.07) }
    plate(P.br, f, whole(f, 28.6, 42), H)
  })
  moulding(P.dk, O, true, hi ? [[0, 41.6], [0.42, 41.95], [0.42, 42.1], [0.17, 42.25]] : [[0, 41.6], [0.42, 42.02], [0.17, 42.25]])
  const a2 = 3.72 // the spire's inner radius at z 45.8
  V.forEach((f, i) => {
    const c = f.w / 2, zf = 45.7, za = 49.3, g: Contour = [[0, 42], [f.w, 42], [f.w, zf], [c, za], [0, zf]]
    plate(P.br, f, g)
    if (i % 2 === 0) { // clock: south, east, north, west
      const r = 1.16, o = circle(c, 44.1, r, hi ? 16 : 7)
      fill(P.pl, f, o, 0.1); reveal(P.pl, f, o, 0, o, 0.1)
      if (hi) { ribbonRing(P.dk, f, o, 0.1, 0, 0.16); reveal(P.dk, f, o, 0.16, o, 0.1); for (let k = 0; k < 12; k++) { const t = (k * Math.PI) / 6, s = Math.sin(t), q = Math.cos(t), e = k % 3 ? 0.08 : 0.13; roll(P.da, f, [[c + s * 0.72, 44.1 + q * 0.72], [c + s * 1.06, 44.1 + q * 1.06]], e * 1.25, 0.1, 0.18) } }
      const hand = (t: number, l: number, w: number, d: number) => ribbon(P.da, f, [[c - Math.sin(t) * 0.18, 44.1 - Math.cos(t) * 0.18], [c + Math.sin(t) * l, 44.1 + Math.cos(t) * l]], w, 0.1, d)
      if (hi) hand(1.95, 0.66, hi ? 0.13 : 0.2, hi ? 0.2 : 0.17) , hand(5.03, 0.98, hi ? 0.09 : 0.17, hi ? 0.24 : 0.2)
      else { const p = (t: number, l: number): XY => [c + Math.sin(t) * l, 44.1 + Math.cos(t) * l], q = [p(5.03, 1.0), p(3.5, 0.2), p(1.95, 0.72), p(0.2, 0.06)]; pane(P.da, f, q, 0.1, 0.07) }
    } else eye(P, f, c, 44.1, 1.13, hi, 0, true)
    if (hi) {
      roll(P.dk, f, archLine(c, 1.42, 44.1, 1.62, 4), 0.17, 0, 0.13)
      const st = Array.from({ length: 12 }, (_, k): XY => { const t = (k * Math.PI) / 6 + Math.PI / 2, r = k % 2 ? 0.26 : 0.45; return [c + r * Math.cos(t), 46.85 + r * Math.sin(t)] }); plate(P.pl, f, st, [], 0.07); reveal(P.pl, f, st, 0, st, 0.07)
    }
    // raking coping and the little roof running back into the spire
    const D = 0.12, n = 0.2, h = f.w / 2, k = (za - zf) / h, T = -0.3
    for (const m of [-1, 1]) {
      const p = (u: number, z: number, d: number): V3 => f.at(c + m * (u ? u + d * 0.414 : 0), u ? z - d * 0.414 * k : z, d), Q = (x: V3, y: V3, z: V3, w: V3) => (m > 0 ? quad(P.dk, x, y, z, w) : quad(P.dk, w, z, y, x))
      if (hi) { Q(p(h, zf + n, D), p(h, zf + n, T), p(0, za + n, T), p(0, za + n, D)); Q(p(h, zf - 0.1, D), p(h, zf + n, D), p(0, za + n, D), p(0, za - 0.1, D)); Q(p(h, zf - 0.1, 0), p(h, zf - 0.1, D), p(0, za - 0.1, D), p(0, za - 0.1, 0)); Q(p(0, za + n, T), p(h, zf + n, T), p(h, zf - 0.3, T), p(0, za - 0.3, T)) }
      const A: V3 = f.at(c, za, 0), C: V3 = f.at(c + m * h, zf, 0), bd = 4.42 - (a2 - (za - 45.8) * 0.1065), B: V3 = f.at(c, za, -bd - 0.05)
      const ed = 4.42 - a2 + 0.06, E: V3 = f.at(c + m * (4.42 - ed) * Math.tan(Math.PI / 8), za - k * (4.42 - ed) * Math.tan(Math.PI / 8), -ed)
      if (m > 0) { tri(P.sl, A, C, E); tri(P.sl, A, E, B) } else { tri(P.sl, A, E, C); tri(P.sl, A, B, E) }
    }
  })
  // gargoyles on the corners
  U.forEach(([x, y]) => { const l = Math.hypot(x, y - TY), ux = x / l, uy = (y - TY) / l; if (hi) shaft(P.dk, x, y, [[0.16, 42.3], [0.16, 44.3]], 4); const A = (r: number, s: number, z: number): V3 => [ux * r - uy * s, TY + uy * r + ux * s, z]; if (hi) for (const [z, r1] of [[44.5, 6.0], [41.85, 5.6]]) { const q = (r: number, w: number, h: number, up: number): V3[] => [A(r, -w, z + up), A(r, w, z + up), A(r, w, z + up + h), A(r, -w, z + up + h)], I = q(4.5, 0.14, 0.28, 0), E = q(r1, 0.1, 0.2, 0.12); for (let k = 0; k < 4; k++) { const j = (k + 1) % 4; quad(P.da, I[k], I[j], E[j], E[k]) } quad(P.da, E[0], E[1], E[2], E[3]); quad(P.da, I[3], I[2], I[1], I[0]) } })
  // spire, slightly hollow in outline, then the metal tip, ball and cross
  const S: [number, number][] = [[a2, 45.8], [1.78, 64.5], [0.38, 78]], ring = (r: number, z: number) => ngon(0, TY, r, 8).map(([x, y]): V3 => [x, y, z])
  P.sl.loft(S.map(([r, z]) => ring(r, z)))
  if (hi) {
    for (let k = 0; k < 8; k++) for (let j = 0; j < 2; j++) { const a = ring(...S[j])[k], b = ring(...S[j + 1])[k], n = j ? 7 : 11, l = Math.hypot(a[0], a[1] - TY), o: V3 = [a[0] / l, (a[1] - TY) / l, 0]; for (let i = 0; i < n; i++) { const t = (i + 0.5) / n; if (j || t > 0.08) hook(P.sl, [0, 1, 2].map((q) => a[q] + (b[q] - a[q]) * t) as V3, o, 0.16) } }
    for (let z = 50.5; z < 76; z += 3.6) { const r = z < 64.5 ? a2 + ((1.78 - a2) * (z - 45.8)) / 18.7 : 1.78 + ((0.38 - 1.78) * (z - 64.5)) / 13.5; moulding(P.sl, ngon(0, TY, r, 8), true, [[-0.02, z], [0.07, z], [-0.08, z + 0.42]]) } // courses of the glazed tiles, far apart
  }
  shaft(P.da, 0, TY, [[0.5, 77.5], [0.52, 78.0], [0.34, 78.2], [0.12, 80.6], [0.1, 80.7]], 8)
  shaft(P.da, 0, TY, hi ? [[0.1, 80.55], [0.3, 80.75], [0.38, 81.0], [0.3, 81.2], [0.1, 81.35], [0.07, 82.2], [0.06, 86], [0.02, 86.05]] : [[0.1, 80.55], [0.38, 81.0], [0.07, 81.5], [0.06, 86]], hi ? 10 : 4)
  const v = facet([-2, TY], [2, TY]), b = (p: XY, q: XY, w: number) => { ribbon(P.da, v, [p, q], w, -0.05, 0.05, true) }
  b([1.1, 84.1], [2.9, 84.1], 0.13); if (hi) { for (const k of [-1, 1]) { b([2 - k * 0.42, 83.68], [2 + k * 0.42, 84.52], 0.07); b([2 + k * 0.86, 83.9], [2 + k * 0.86, 84.3], 0.08); b([2, 82.1], [2 + k * 0.45, 82.55], 0.05) } ribbon(P.da, v, loop(circle(2, 84.1, 0.36, 10)), 0.06, -0.04, 0.04, true) }
}
/** The south front: gable with the rose over the low portal porch, figures at the corners and in the middle. */
function front(P: Parts, hi: boolean) {
  const Y = -23.2, d = 1.05, f = facet([-2.5, Y - d], [2.5, Y - d]), c = 2.5
  // gabled frame
  const A = pointed(c, 3.9, 7.6, 10.6, 3.3, hi ? 6 : 2), e = -0.75; reveal(P.br, f, A, 0, A, e); plate(P.br, f, A, [], e); rose(P, f, c, 11.1, 1.72, hi, e)
  plate(P.br, f, [[0, 7], [5, 7], [5, 12.9], [4.6, 12.9], [c, 18.1], [0.4, 12.9], [0, 12.9]], [A])
  if (hi) { roll(P.dk, f, archLine(c, 2.13, 10.6, 3.55, 6), 0.28, 0, 0.1); const q = circle(c, 15.5, 0.42, 10); fill(P.pl, f, q, 0.05); ribbonRing(P.dk, f, q, 0.12, 0, 0.11); reveal(P.dk, f, q, 0.11, q, 0.05); roll(P.dk, f, archLine(c, 1.9, 10.6, 3.2, 6), 0.12, e, e + 0.3) }
  for (const k of [-1, 1]) { const p = (u: number, z: number, g: number): V3 => f.at(c + k * u, z, g), Q = (pt: Part, x: V3, y: V3, z: V3, w: V3) => (k > 0 ? quad(pt, x, y, z, w) : quad(pt, w, z, y, x)), n = 0.24, D = 0.16
    Q(P.br, p(2.25, 12.9 + n, D), p(2.25, 12.9 + n, -d), p(0, 18.1 + n, -d), p(0, 18.1 + n, D)); Q(P.dk, p(2.25, 12.5, D), p(2.25, 12.9 + n, D), p(0, 18.1 + n, D), p(0, 17.7, D)); Q(P.dk, p(2.25, 12.5, 0), p(2.25, 12.5, D), p(0, 17.7, D), p(0, 17.7, 0)); Q(P.dk, p(2.25, 12.5, D), p(2.25, 12.5, -d), p(2.25, 12.9 + n, -d), p(2.25, 12.9 + n, D)); Q(P.br, p(2.5, 12.9, 0), p(2.5, 12.9, -d), p(2.0, 12.9, -d), p(2.0, 12.9, 0)) }
  // porch flush with the buttresses' feet
  const D = 2.95, g = facet([-2.5, Y - D], [2.5, Y - D]), B = deep(P, g, 0, { c, w: 3.9, z0: 0.45, zs: 4.2, rise: 2.85, in: 2.7, door: 2.1 }, hi), R = B.slice(2), m = (R.length - 1) / 2
  plate(P.br, g, [[c + 1.95, -G], [5, -G], [5, 7.55], [c, 7.55], R[m], ...R.slice(0, m).reverse()]); plate(P.br, g, [[0, -G], [c - 1.95, -G], ...R.slice(m + 1).reverse(), R[m], [c, 7.55], [0, 7.55]])
  moulding(P.dk, [[2.5, Y - D + 0.1], [-2.5, Y - D + 0.1]].reverse() as XY[], false, [[0.1, 7.35], [0.26, 7.5], [0.26, 7.68], [-0.1, 7.72]])
  quad(P.sl, [-2.5, Y - D - 0.1, 7.65], [2.5, Y - D - 0.1, 7.65], [2.5, Y - d + 0.1, 8.9], [-2.5, Y - d + 0.1, 8.9]); for (const k of [-1, 1]) { const t = [[k * 2.46, Y - D, 5.3], [k * 2.46, Y - d, 5.3], [k * 2.46, Y - d, 8.85], [k * 2.46, Y - D, 7.6]] as V3[]; face(P.br, ...(k > 0 ? t : t.reverse())) }
  for (const [q, dd] of hi ? [[0.45, 0.02], [0.3, 0.4], [0.15, 0.8], [0, 1.2]] : [[0.45, 0.02], [0.2, 0.7]]) box(P.pl, -1.95, 1.95, Y - D - dd, Y - D + 0.3, -G, q)
  // middle figure on its corbelled shaft, under a canopy
  niche(P, 0, Y - 0.42, 18.6, 20.7, 2.25, 25.9, -Math.PI / 2, hi)
}
/** A figure against the tower: shaft, corbel, figure, canopy with its spirelet. */
function niche(P: Parts, x: number, y: number, z0: number, zf: number, h: number, top: number, yaw: number, hi: boolean) {
  const n = hi ? 8 : 4; shaft(P.dk, x, y, hi ? [[0.24, z0], [0.24, zf - 0.75], [0.3, zf - 0.7], [0.22, zf - 0.6], [0.46, zf - 0.15], [0.46, zf]] : [[0.24, z0], [0.24, zf - 0.6], [0.46, zf]], n)
  statue(P.dk, x, y, zf, h, yaw, hi)
  const zc = zf + h + 0.1; shaft(P.dk, x, y, hi ? [[0.36, zc], [0.56, zc + 0.15], [0.56, zc + 0.4], [0.4, zc + 0.5]] : [[0.55, zc], [0.55, zc + 0.4]], n); coneRoof(P.br, Array.from({ length: n }, (_, i): V3 => { const a = ((i + 0.5) / n) * 2 * Math.PI; return [x + 0.46 * Math.cos(a), y + 0.46 * Math.sin(a), zc + 0.4] }), [x, y, top - 0.3], { closed: true }); if (hi) finial(P.dk, x, y, top - 0.5, 0.75, 0.3)
  const b = 0.16; if (hi) box(P.dk, x - Math.cos(yaw) * 0.3 - b, x - Math.cos(yaw) * 0.3 + b, y - Math.sin(yaw) * 0.3 - b, y - Math.sin(yaw) * 0.3 + b, z0, zc + 0.3) // the pier behind, tied to the wall
}
function towerSide(P: Parts, hi: boolean) {
  const e = facet([4.5, -23.2], [4.5, -14.2]); butt(P, e, 1.05, 2.1, 3.0, hi, [5.4, 11.6, 13.9, 15.5])
  const s = facet([-4.5, -23.2], [4.5, -23.2]); butt(P, s, 8.0, 2.0, 3.0, hi, [5.4, 11.6, 13.9, 15.5])
  niche(P, 4.78, -23.48, 15.5, 18.6, 2.1, 24.3, -Math.PI / 4, hi); shaft(P.dk, 4.55, -23.25, [[0.12, 24], [0.12, 26.4]], 5)
}

// ================================================================ choir, one side (north wall whole)
function choir(P: Parts, hi: boolean) {
  plain(P.br, facet([4.5, 11.6], [4.5, 13.9]), 14.4, 17.42) // the clear wall above the nave's last roof
  const C: XY[] = [[4.5, 13.9], [4.5, 19.5], [1.9, 22.1], [0, 22.1]], F = walls(C)
  const win = [twoLight(P, F[0], 4.1, 1.6, 6.7, 11.3, 1.6, hi), twoLight(P, F[1], F[1].w / 2, 1.75, 6.7, 11.3, 1.75, hi)]
  F.slice(0, 2).forEach((f, i) => plate(P.br, f, whole(f, -G, 17), [win[i], ...arcade(P, f, i ? 0.35 : 2.9, f.w - 0.35, i ? 4 : 3, 14.95, 1.5, hi)].filter((q) => q.length)))
  const half = C.slice(0, 4); course(P, half, false, 14.35, 0.16, 0.32); moulding(P.dk, half, false, hi ? [[0, 16.65], [0.34, 17.0], [0.34, 17.18], [0, 17.25]] : [[0, 16.7], [0.35, 17.08]]); if (hi) course(P, half, false, 5.95, 0.12, 0.25)
  if (hi) for (const [x, y] of [C[1], C[2]]) { shaft(P.dk, x, y, [[0.14, 14.6], [0.14, 16.3], [0.24, 16.6]], 6); const l = Math.hypot(x, y - 17.6), u = x / l, v = (y - 17.6) / l, q = (r: number, s: number, z: number): V3 => [x + u * r - v * s, y + v * r + u * s, z]; for (const [a, b] of [[-0.1, 1.3]]) { const r = [q(a, -0.13, 16.75), q(a, 0.13, 16.75), q(b, 0.1, 16.9), q(b, -0.1, 16.9)], t = r.map(([m, n, z]): V3 => [m, n, z + 0.24]); P.da.loft([r.slice().reverse(), t.slice().reverse()]); face(P.da, t[3], t[2], t[1], t[0]); face(P.da, ...r) } }
  // buttresses on the two corners
  for (const [x, y, a] of [[4.5, 19.5, 22.5], [1.9, 22.1, 67.5]] as const) { const t = (a * Math.PI) / 180, u: XY = [-Math.sin(t), Math.cos(t)], f = facet([x - u[0] * 0.55, y - u[1] * 0.55], [x + u[0] * 0.55, y + u[1] * 0.55]); butt(P, f, 0.55, 1.1, a < 45 ? 2.5 : 2.3, hi, [5.0, 10.4, 12.9, 14.3]) }
  // steep roof with a lighter foot, hipped round the end, and the stump of the lost ridge turret
  const T: V3 = [0, 16.9, RZ], k = 0.536, E: V3[] = [[4.85, 10.2, 17.1], [4.85, 19.65, 17.1], [2.05, 22.45, 17.1], [0, 22.45, 17.1]], m = (e: V3): V3 => [e[0] * k, T[1] + (e[1] - T[1]) * k, KZ]
  const M: V3[] = [[KX, 10.2, KZ], m(E[1]), m(E[2]), m(E[3])]; quad(P.sl, E[0], E[1], M[1], M[0]); quad(P.sl, M[0], M[1], T, [0, 10.2, RZ]); for (const i of [1, 2]) { quad(P.sl, E[i], E[i + 1], M[i + 1], M[i]); tri(P.sl, M[i], M[i + 1], T) }
  if (hi) for (const i of [1, 2]) { crest(P.dk, E[i], M[i], 0.8, 0.12); crest(P.dk, M[i], [M[i][0] * 0.35, T[1] + (M[i][1] - T[1]) * 0.35, KZ + (RZ - KZ) * 0.65], 0.8, 0.12) }
  // stair turret in brick beside the choir
  const X = 3.95, Y = 15.2, a = 1.3, O = ngon(X, Y, a, 8), W = walls(O, true)
  W.forEach((f, i) => { const c = f.w / 2, o = hi ? pointed(c, 0.5, 17.5, 18.5, 0.3, 3) : rect(c - 0.25, c + 0.25, 17.5, 18.75); plate(P.br, f, whole(f, hi ? -G : 4, 19.5), hi ? [sink(P.dk, f, o, 0, 0.16, [], P.da)] : []); if (!hi) { if (i % 2) pane(P.pl, f, o, 0, 0.06); return } const t = pointed(c, 0.5, 18.25, 18.5, 0.3, 3); fill(P.pl, f, t, -0.08); reveal(P.pl, f, t, -0.16, t, -0.08) })
  course(P, O, true, 16.8, 0.16, 0.3); gutter(P.dk, O, true, [[0, 19.0], [0.28, 19.4], [0.28, 19.6], [0, 19.65]]); if (hi) { for (const [x, y] of O) shaft(P.dk, x, y, [[0.1, 17.1], [0.1, 19.1]], 4) }
  const e = ngon(X, Y, a + 0.24, 8).map(([x, y]): V3 => [x, y, 19.55]), tip: V3 = [X, Y, 25.8]; coneRoof(P.br, e, tip, { closed: true })
  if (hi) for (let i = 0; i < 8; i++) { const p = e[i], q = e[(i + 1) % 8], f = { at: (s: number, u: number): V3 => { const b = [0, 1, 2].map((j) => p[j] + (q[j] - p[j]) * s), o = [(p[0] + q[0]) / 2 - X, (p[1] + q[1]) / 2 - Y], l = Math.hypot(...o); return [b[0] + (X - b[0]) * u + (o[0] / l) * 0.045, b[1] + (Y - b[1]) * u + (o[1] / l) * 0.045, b[2] + (tip[2] - b[2]) * u + 0.01] } }
    for (const u of [0.1, 0.24, 0.38, 0.52]) for (const g of [[0.06, 0.5], [0.94, 0.5]] as const) { const A = f.at(g[0], u), B = f.at(g[1], u + 0.09), h = 0.035, A2 = f.at(g[0], u + h), B2 = f.at(g[1], u + 0.09 + h); quad(P.dk, A, B, B2, A2); quad(P.dk, B, A, A2, B2) } }
  shaft(P.dk, X, Y, hi ? [[0.14, 25.0], [0.3, 25.35], [0.14, 25.6], [0.28, 25.95], [0.14, 26.2], [0.25, 26.5], [0.05, 27.4]] : [[0.27, 25.0], [0.05, 27.4]], hi ? 6 : 4)
  // low ring round the choir, side room with its flat cone, lean-to at the nave's shoulder
  const N: XY[] = [[6.5, 15], [6.5, 20.4], [2.7, 24.2], [2.7, 22]], R = walls(N), h1 = R[1].w
  plain(P.br, R[0], -G, 4.5); plain(P.br, R[2], -G, 4.5); plate(P.br, R[1], whole(R[1], -G, 4.5), [0.3, 0.72].map((t) => lancet(P, R[1], h1 * t, 0.85, 1.3, 2.7, hi)).filter((q) => q.length))
  quad(P.sl, [6.65, 13.9, 4.45], [6.65, 20.5, 4.45], [4.4, 19.45, 5.95], [4.4, 13.9, 5.95]); quad(P.sl, [6.65, 20.5, 4.45], [2.75, 24.4, 4.45], [1.8, 22.1, 5.95], [4.4, 19.45, 5.95]); gutter(P.dk, N.slice(0, 3), false, [[0, 4.1], [0.2, 4.32], [0.2, 4.45], [0, 4.47]])
  const Q = ngon(7.55, 18.15, 2.35, 8); walls(Q, true).forEach((f, i) => plate(P.br, f, whole(f, -G, 4.6), [0, 1, 7, 2].includes(i) ? [lancet(P, f, f.w / 2, 0.8, 1.3, 2.9, hi)].filter((q) => q.length) : [])); gutter(P.dk, Q, true, [[0, 4.25], [0.23, 4.45], [0.23, 4.61], [0, 4.62]]); coneRoof(P.da, ngon(7.55, 18.15, 2.57, 8).map(([x, y]): V3 => [x, y, 4.6]), [7.2, 18.15, 5.7], { closed: true })
  const q = walls([[8.5, 13.9], [8.5, 17.1], [4.5, 17.1]]); plate(P.br, q[0], [[0, -G], [3.2, -G], [3.2, 4.7], [0, 6.9]], [lancet(P, q[0], 1.5, 0.95, 1.3, 2.9, hi)].filter((v) => v.length)); plain(P.br, q[1], -G, 4.7); quad(P.sl, [8.7, 17.2, 4.68], [4.3, 17.2, 4.68], [4.3, 13.9, 6.95], [8.7, 13.9, 6.95]); quad(P.dk, [8.7, 13.9, 6.75], [8.7, 17.2, 4.48], [8.7, 17.2, 4.68], [8.7, 13.9, 6.95]); quad(P.dk, [8.5, 13.9, 6.75], [8.5, 17.2, 4.48], [8.7, 17.2, 4.48], [8.7, 13.9, 6.75])
}
/** The sacristy on the north, drawn whole. */
function sacristy(P: Parts, hi: boolean) {
  const nw = facet([1.9, 22.1], [-1.9, 22.1]); plate(P.br, nw, whole(nw, 4, 17), [twoLight(P, nw, 1.9, 1.75, 8.7, 11.3, 1.75, hi), ...arcade(P, nw, 0.35, 3.45, 4, 14.95, 1.5, hi)].filter((q) => q.length)) // the choir's north wall
  const Y1 = 29.1, W: XY[] = [[2.7, 22.5], [2.7, Y1], [-2.7, Y1], [-2.7, 22.5]], F = walls(W)
  for (const i of [0, 2]) { const s = (y: number) => (i ? Y1 - y : y - 22.5), f = F[i]; plate(P.br, f, whole(f, -G, 4.9), [25.1, 27.6].map((y) => lancet(P, f, s(y), 0.95, 1.5, 3.1, hi)).filter((q) => q.length)); for (const y of [26.4, 28.8]) buttress({ wall: P.br, cap: P.br }, f, s(y), 0.42, hi ? [[0.6, -G], [0.6, 2.4], [0.3, 2.9], [0.3, 3.5], [0, 4.0]] : [[0.5, -G], [0.5, 2.9], [0, 4.0]]) }
  plate(P.br, F[1], [[0, -G], [5.4, -G], [5.4, 5.2], [2.7, 9.0], [0, 5.2]], []); if (hi) eye(P, F[1], 2.7, 7.1, 0.5, hi, 0); else pane(P.pl, F[1], circle(2.7, 7.1, 0.55, 4), 0, 0.07)
  gutter(P.dk, [[2.7, 22.5], [2.7, Y1]], false, [[0, 4.5], [0.18, 4.72], [0.18, 4.85], [0, 4.87]]); gutter(P.dk, [[-2.7, Y1], [-2.7, 22.5]], false, [[0, 4.5], [0.18, 4.72], [0.18, 4.85], [0, 4.87]])
  const ye = hi ? Y1 - 0.3 : Y1, zr = hi ? 8.5 : 9.0; quad(P.sl, [2.9, 21, 4.8], [2.9, ye, 4.8], [0, ye, zr], [0, 21, zr]); quad(P.sl, [-2.9, ye, 4.8], [-2.9, 21, 4.8], [0, 21, zr], [0, ye, zr]); if (hi) crest(P.dk, [0, 22.5, 8.5], [0, 28.5, 8.5], 0.8, 0.12)
  const f = F[1]; if (hi) for (const k of [-1, 1]) { const p = (u: number, z: number, g: number): V3 => f.at(2.7 + k * u, z, g), Q = (pt: Part, x: V3, y: V3, z: V3, w: V3) => (k > 0 ? quad(pt, x, y, z, w) : quad(pt, w, z, y, x)), n = 0.2, D = 0.12, T = -0.35
    Q(P.br, p(2.7, 5.2 + n, D), p(2.7, 5.2 + n, T), p(0, 9 + n, T), p(0, 9 + n, D)); Q(P.dk, p(2.7, 5.1, D), p(2.7, 5.2 + n, D), p(0, 9 + n, D), p(0, 8.9, D)); Q(P.dk, p(2.7, 5.1, 0), p(2.7, 5.1, D), p(0, 8.9, D), p(0, 8.9, 0)); Q(P.br, p(0, 9 + n, T), p(2.7, 5.2 + n, T), p(2.7, 4.6, T), p(0, 8.3, T)); Q(P.dk, p(2.7, 5.1, D), p(2.7, 5.1, T), p(2.7, 5.2 + n, T), p(2.7, 5.2 + n, D)); Q(P.dk, p(2.7, 4.9, 0), p(2.7, 4.9, T), p(2.7, 5.1, T), p(2.7, 5.1, 0)) }
  box(P.br, -0.32, 0.32, Y1 - 0.4, Y1 + 0.2, 8.6, 9.8); coneRoof(P.dk, [[-0.4, Y1 - 0.48, 9.8], [0.4, Y1 - 0.48, 9.8], [0.4, Y1 + 0.23, 9.8], [-0.4, Y1 + 0.23, 9.8]], [0, Y1 - 0.12, 10.5], { closed: true, floor: true })
  const A: XY[] = [[2.0, 29.1], [2.0, 29.2], [0.8, 30.4], [-0.8, 30.4], [-2.0, 29.2], [-2.0, 29.1]], a = walls(A); a.forEach((g, i) => { if (i > 0 && i < 4) plate(P.br, g, whole(g, -G, 3.9), [lancet(P, g, g.w / 2, 0.7, 1.5, 2.7, hi)].filter((q) => q.length)); else plain(P.br, g, -G, 3.9) })
  gutter(P.dk, A, false, [[0, 3.55], [0.16, 3.75], [0.16, 3.9], [0, 3.92]]); const e: V3[] = [[2.2, 29.1, 3.88], [2.2, 29.28, 3.88], [0.88, 30.6, 3.88], [-0.88, 30.6, 3.88], [-2.2, 29.28, 3.88], [-2.2, 29.1, 3.88]]; for (let i = 0; i < 5; i++) tri(P.sl, e[i], e[i + 1], [0, 29.1, 6.1])
}
/** Ridge crest and the flat-capped stump on the choir's end, over the axis. */
function axis(P: Parts, hi: boolean) {
  if (hi) crest(P.dk, [0, -14, RZ], [0, 15.6, RZ], 1.0, 0.16)
  const q = (h: number, z: number): V3[] => sq(0, 16.9, h).map(([x, y]): V3 => [x, y, z]); P.sl.loft([q(1.2, 21.3), q(1.2, 22.15), q(1.08, 22.75), q(0.87, 23.8), q(0.62, 24.95)]); P.dk.loft([q(0.62, 24.9), q(0.88, 24.95), q(0.88, 25.15)]); P.dk.cap(q(0.88, 25.15), true); P.dk.cap(q(0.88, 24.95), false)
}

/** Adds the mirror image of `h` across x = 0 as well as `h` itself. */
function both(to: Part, h: Part) {
  for (let i = 0; i < h.pos.length; i += 9) {
    for (const s of [1, -1]) for (const v of s > 0 ? [0, 3, 6] : [0, 6, 3]) { to.pos.push(h.pos[i + v] * s, h.pos[i + v + 1], h.pos[i + v + 2]); to.nrm.push(h.nrm[i + v] * s, h.nrm[i + v + 1], h.nrm[i + v + 2]); to.uv.push(0, 0) }
  }
}
export function build(hi: boolean) {
  fine = hi
  const P = parts0(), H = parts0(), log = (n: string) => { if (process.env.COUNT) console.log(hi ? 'detail' : 'low', n, Object.values(P).concat(Object.values(H)).reduce((a, p) => a + p.triangles, 0)) }
  nave(H, hi); log('nave'); flank(H, hi); log('flank'); towerSide(H, hi); log('side'); choir(H, hi); log('choir'); for (const k of Object.keys(P) as (keyof Parts)[]) { both(P[k], H[k]); H[k] = new Part() }
  log('both'); towerBase(P, hi); log('base'); octagon(P, hi); log('octagon'); front(P, hi); log('front'); sacristy(P, hi); axis(P, hi); log('rest')
  for (const p of Object.values(P)) for (let i = 1; i < p.pos.length; i += 3) p.pos[i] += G
  return [
    { part: P.br, material: finish('red-brick', 0xad5f4c) },
    { part: P.dk, material: finish('glazed-brick', 0x744a42) },
    { part: P.sl, material: finish('dark-tile', 0x4c4b4d) },
    { part: P.pl, material: finish('white-plaster', 0xe4dccf) },
    { part: P.gl, material: { ...PALETTE.window, color: 0x5c676e } },
    { part: P.da, material: finish('dark-wood', 0x3a3836) },
  ]
}

if (import.meta.main) {
  const only = process.env.ONLY, draft = !!process.env.DRAFT
  for (const [hi, file, maxTris, maxBytes] of [[false, `${ID}.glb`, 6400, 239.5e3], [true, `${ID}.detail.glb`, 37500, 1.45e6]] as const) {
    if (only && (only === 'low') === hi) continue
    const parts = build(hi), n = () => parts.reduce((a, p) => a + p.part.triangles, 0), t0 = n(), gone = draft ? 0 : cullHidden(parts, hi ? 0.08 : 0.12), b0 = writeGlb(ID, parts).length
    if (!draft) closeUp(parts, roomFor(n(), maxTris, b0, maxBytes))
    const glb = writeGlb(ID, parts, { license: 'CC0-1.0' } as never); await Bun.write(new URL(`../models/${file}`, import.meta.url).pathname, glb)
    console.log(file, n(), 'triangles (', t0, 'drawn,', gone, 'hidden ones out )', (glb.length / 1000).toFixed(0), 'kB', parts.map((p) => `${p.material.name} ${p.part.triangles}`).join(', '))
  }
}
