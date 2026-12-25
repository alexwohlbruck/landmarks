/**
 * Sa Llotja (Llotja dels Mercaders), Palma: the merchants' exchange, Guillem Sagrera, 1426-1447.
 * A crenellated Gothic hall: octagonal corner towers, octagonal buttress turrets
 * between the bays (2 on each short side, 3 on each long side), an open gallery
 * of 4 openings a bay under stepped merlons, traceried windows, the portal of
 * the Guardian Angel to Plaça de la Llotja and a second one to the garden.
 *
 * Frame: +x is the south-east front (Plaça de la Llotja), +y the north-east side
 * (Carrer de la Llotja), -x the garden of the Consolat de Mar; bearing 43.2.
 * This file also holds the wall helpers and stone colours that
 * mallorca-consolat-de-mar.ts uses: merge it first.
 *
 * SOURCES
 * - OSM way/23282751: outline 41.0 x 28.8 m, bearing 43.2 (ODbL).
 * - SITIBSA topographic map 1:5000, 2010 flight (CC BY 4.0 SITIBSA): outline 41 x 28.8 m with
 *   four tower corners, top edge Z 25.75, street 2.53-2.96, so about 23.1 m.
 *   https://ideib.caib.es/geoserveis/rest/services/public/GOIB_MTIB5m2010_Ma/MapServer
 * - PNOA aerial (CC BY 4.0 scne.es): tower axes, turret spacing, flat terrace and its colour.
 *   https://www.ign.es/wms-inspire/pnoa-ma
 * - Photos on Wikimedia Commons (https://commons.wikimedia.org/wiki/File:<title>):
 *   "040 Llotja de Palma, angle nord-est.jpg", "057 ... façana est.jpg", "062 ... façana sud.jpg",
 *   "063 ... coronament, torreta i gàrgola de la façana sud.jpg", "042 ... gàrgola i torretes de la façana nord.jpg",
 *   "043 ... portal de la façana nord.jpg", "065 Porta del Moll i Llotja, angle sud-oest, pg. de Sagrera (Palma).jpg":
 *   Enric, CC BY-SA 4.0
 *   "Llotja palma seccio.jpg", long section: Archduke Ludwig Salvator of Austria, public domain (the outer
 *   bays of the long sides are blank, three lights in the windows, terrace 0.7 m under the gallery sill;
 *   its scale puts the heights within 0.5 m of the ones here)
 *   "La Llotja (Handelsbörse) vom Passeig Maritim - panoramio.jpg": Martin Furtschegger, CC BY 3.0
 *   "Palma. Llotja. Façana oest.jpg": Joan Gené, CC BY-SA 4.0
 *   "Lonja de Palma de Mallorca, fachada principal.jpg": Malopez 21, CC BY-SA 4.0
 *   "Plaça de la Llotja - Palma de Mallorca.jpg": Amada44, CC BY-SA 3.0
 *   "ES Palma de Mallorca Llotja de Palma 16 portal.jpg": Singdrossel, CC BY-SA 3.0
 *   "Lonja, Palma de Mallorca, España, 2022-10-06, DD 22-24 HDR.jpg": Diego Delso, CC BY-SA 4.0
 *
 * NUMBERS (above the street, which is drawn 0.4 m over y = 0 to meet the map's terrain)
 * - Measured (aerial, survey): plan, tower axes +-18.75 / +-12.55, turrets at 0, +-9.1 and +-4.
 * - Measured from photos: all heights on the fronts, by solving the camera of the east and west
 *   photos against that plan. The two agree within 0.3 m: weathered ledge 9.5, portal ledge 12.1,
 *   gallery sill 17.3, cornice 19.45, merlons 20.2, turrets 21.9, towers 23.4 (merlons 24.25).
 *   Arches (half-width x rise, from the same photo made flat): Angel portal 3.05 x 3.2, windows 1.4 x 2.15.
 * - Estimated: terrace level 16.5 (parapet's shadow in the aerial, section), thickness of the
 *   parapet, depth of the portals, height of the NE portals (from their width).
 * - Simplified: tracery to its main ribs, foliage corbels to blocks, crockets to small blocks,
 *   figures to robed masses. The panel relief on the turrets is left out.
 *
 * DOUBTS
 * - The survey's single height would put the towers' crowns 0.3 m lower.
 * - No photo shows the terrace; no night photo was found, so there is no floodlight.
 */
import { mkdirSync, statSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { Part, writeGlb, type MaterialSpec, type V3 } from './mesh'
import { PALETTE, finish } from './palette'
import { closeUp, roomFor } from './close-backs'

// ---- shared with mallorca-consolat-de-mar.ts, which stands beside it ----

/** Marès, the honey sandstone of Palma, and the ochre skin it keeps where rain does not reach. */
export const MARES = finish('mares', 0xebdbc0)
export const MARES_WARM = finish('mares-warm', 0xe0c09b)

export type UZ = [number, number]
/** A wall's own frame: u to the right seen from outside, z up, d outward from the wall plane. */
export type Face = (u: number, z: number, d: number) => V3
/** A wall `dist` from the point (cx, cy), looking along the unit vector n. */
export const face = (n: [number, number], dist: number, cx = 0, cy = 0): Face =>
  (u, z, d) => [cx + n[0] * (dist + d) - n[1] * u, cy + n[1] * (dist + d) + n[0] * u, z]

export const flat = (p: Part, pts: V3[]) => { for (let i = 1; i + 1 < pts.length; i++) p.tri(pts[0], pts[i], pts[i + 1]) }

/** A rectangle on a wall, facing out. */
export const rect = (p: Part, F: Face, u0: number, u1: number, z0: number, z1: number, d: number) =>
  p.quad(F(u0, z0, d), F(u1, z0, d), F(u1, z1, d), F(u0, z1, d))

/** A horizontal moulding or a whole wall section, swept along u: profile points [d, z], from the bottom up. */
export function course(p: Part, F: Face, u0: number, u1: number, prof: UZ[], ends = false) {
  for (let i = 0; i + 1 < prof.length; i++) {
    const [d0, z0] = prof[i], [d1, z1] = prof[i + 1]
    p.quad(F(u0, z0, d0), F(u1, z0, d0), F(u1, z1, d1), F(u0, z1, d1))
  }
  if (!ends) return
  const c = prof.reduce((a, b) => [a[0] + b[0] / prof.length, a[1] + b[1] / prof.length], [0, 0])
  for (let i = 0; i < prof.length; i++) {
    const a = prof[i], b = prof[(i + 1) % prof.length]
    p.tri(F(u1, c[1], c[0]), F(u1, b[1], b[0]), F(u1, a[1], a[0]))
    p.tri(F(u0, c[1], c[0]), F(u0, a[1], a[0]), F(u0, b[1], b[0]))
  }
}

/** A box on a wall between two depths; `open` leaves the sides out that lie on other stone (b back, t top, u under, l, r). */
export function block(p: Part, F: Face, u0: number, u1: number, z0: number, z1: number, d0: number, d1: number, open = 'b') {
  rect(p, F, u0, u1, z0, z1, d1)
  if (!open.includes('b')) p.quad(F(u1, z0, d0), F(u0, z0, d0), F(u0, z1, d0), F(u1, z1, d0))
  if (!open.includes('t')) p.quad(F(u0, z1, d1), F(u1, z1, d1), F(u1, z1, d0), F(u0, z1, d0))
  if (!open.includes('u')) p.quad(F(u0, z0, d0), F(u1, z0, d0), F(u1, z0, d1), F(u0, z0, d1))
  if (!open.includes('l')) p.quad(F(u0, z0, d0), F(u0, z0, d1), F(u0, z1, d1), F(u0, z1, d0))
  if (!open.includes('r')) p.quad(F(u1, z0, d1), F(u1, z0, d0), F(u1, z1, d0), F(u1, z1, d1))
}

/** A blunt pointed (or, with rise = hw, round) arch from the left springing to the right one, 2n segments:
    full shoulders like a half ellipse with a fifth of a gable mixed in, traced over the rectified front photo. */
export function arch(uc: number, hw: number, spring: number, rise: number, n: number): UZ[] {
  const k = Math.abs(rise - hw) < 1e-6 ? 0 : 0.2, left: UZ[] = []
  for (let i = 0; i <= n; i++) { const t = (Math.PI / 2) * (i / n), x = Math.cos(t); left.push([-hw * x, spring + rise * ((1 - k) * Math.sin(t) + k * (1 - x))]) }
  return [...left.map(([u, z]) => [uc + u, z] as UZ), ...left.slice(0, -1).reverse().map(([u, z]) => [uc - u, z] as UZ)]
}
/** The arch with its jambs: from the left foot over the head to the right foot. */
export const opening = (uc: number, hw: number, foot: number, spring: number, rise: number, n: number): UZ[] =>
  [[uc - hw, foot], ...arch(uc, hw, spring, rise, n), [uc + hw, foot]]

/** A wall panel with one opening cut out of it. */
export function pierced(p: Part, F: Face, u0: number, u1: number, z0: number, z1: number, o: UZ[], d: number) {
  const l = o[0], r = o[o.length - 1]
  rect(p, F, u0, l[0], z0, z1, d); rect(p, F, r[0], u1, z0, z1, d)
  if (l[1] > z0 + 1e-6) rect(p, F, l[0], r[0], z0, l[1], d)
  for (let i = 1; i + 2 < o.length; i++) p.quad(F(o[i][0], o[i][1], d), F(o[i + 1][0], o[i + 1][1], d), F(o[i + 1][0], z1, d), F(o[i][0], z1, d))
}
/** The sides of an opening, from depth a (front) back to b; `sill` closes its bottom. */
export function reveal(p: Part, F: Face, o: UZ[], a: number, b: number, sill = true) {
  const n = sill ? o.length : o.length - 1
  for (let i = 0; i < n; i++) {
    const [u0, z0] = o[i], [u1, z1] = o[(i + 1) % o.length]
    p.quad(F(u0, z0, a), F(u0, z0, b), F(u1, z1, b), F(u1, z1, a))
  }
}
/** The flat ring between two outlines of the same number of points. */
export function ring(p: Part, F: Face, out: UZ[], inn: UZ[], d: number) {
  for (let i = 0; i + 1 < out.length; i++) p.quad(F(out[i][0], out[i][1], d), F(inn[i][0], inn[i][1], d), F(inn[i + 1][0], inn[i + 1][1], d), F(out[i + 1][0], out[i + 1][1], d))
}
/** An opening's outline as one flat pane facing out. */
export function pane(p: Part, F: Face, o: UZ[], d: number) {
  const c: UZ = [(o[0][0] + o[o.length - 1][0]) / 2, o[0][1]]
  for (let i = 0; i + 1 < o.length; i++) p.tri(F(c[0], c[1], d), F(o[i + 1][0], o[i + 1][1], d), F(o[i][0], o[i][1], d))
}
/** A raised bar along a line on a wall, w wide, from depth a out to b, with closed sides and mitred corners. */
export function bar(p: Part, F: Face, path: UZ[], w: number, a: number, b: number, closed = false, sides = true) {
  const n = path.length, L: UZ[] = [], R: UZ[] = []
  for (let i = 0; i < n; i++) {
    const q = path[i], s = i > 0 || closed ? path[(i - 1 + n) % n] : null, e = i < n - 1 || closed ? path[(i + 1) % n] : null
    const dir = (x: UZ, y: UZ): UZ => { const l = Math.hypot(y[0] - x[0], y[1] - x[1]) || 1; return [(y[0] - x[0]) / l, (y[1] - x[1]) / l] }
    const t0 = s ? dir(s, q) : dir(q, e!), t1 = e ? dir(q, e) : t0
    let m: UZ = [-(t0[1] + t1[1]), t0[0] + t1[0]]; const l = Math.hypot(m[0], m[1]) || 1; m = [m[0] / l, m[1] / l]
    const k = (w / 2) / Math.max(0.5, m[0] * -t1[1] + m[1] * t1[0])
    L.push([q[0] + m[0] * k, q[1] + m[1] * k]); R.push([q[0] - m[0] * k, q[1] - m[1] * k])
  }
  for (let i = 0; i < (closed ? n : n - 1); i++) {
    const j = (i + 1) % n, f = (q: UZ, d: number) => F(q[0], q[1], d)
    p.quad(f(R[i], b), f(R[j], b), f(L[j], b), f(L[i], b))
    if (!sides) continue
    p.quad(f(R[i], a), f(R[j], a), f(R[j], b), f(R[i], b))
    p.quad(f(L[j], a), f(L[i], a), f(L[i], b), f(L[j], b))
  }
  if (!closed && sides) {
    const f = (q: UZ, d: number) => F(q[0], q[1], d), e = n - 1
    p.quad(f(L[0], a), f(R[0], a), f(R[0], b), f(L[0], b))
    p.quad(f(R[e], a), f(L[e], a), f(L[e], b), f(R[e], b))
  }
}

/** An n-sided ring with flat sides toward the axes. */
export const gon = (cx: number, cy: number, apo: number, z: number, n = 8): V3[] =>
  Array.from({ length: n }, (_, i) => { const t = ((i + 0.5) * 2 * Math.PI) / n, r = apo / Math.cos(Math.PI / n); return [cx + r * Math.cos(t), cy + r * Math.sin(t), z] as V3 })

/** A standing robed figure: elliptical rings [height, half width, half depth], smooth, with a head. */
export function figure(p: Part, at: V3, n: [number, number], h: number, sides: number, rings: [number, number, number][]) {
  const P = (u: number, v: number, z: number): V3 => [at[0] - n[1] * u + n[0] * v, at[1] + n[0] * u + n[1] * v, at[2] + z]
  const shell = (rs: [number, number, number, number][]) => {
    const pt = rs.map(([z, a, b, v]) => Array.from({ length: sides }, (_, i) => { const t = (i * 2 * Math.PI) / sides; return P(a * Math.cos(t), v + b * Math.sin(t), z) }))
    const nm = rs.map(([, a, b]) => Array.from({ length: sides }, (_, i) => { const t = (i * 2 * Math.PI) / sides, x = b * Math.cos(t), y = a * Math.sin(t), l = Math.hypot(x, y) || 1; return [(-n[1] * x + n[0] * y) / l, (n[0] * x + n[1] * y) / l, 0.15] as V3 }))
    for (let k = 0; k + 1 < rs.length; k++) for (let i = 0; i < sides; i++) {
      const j = (i + 1) % sides
      p.tri(pt[k][i], pt[k][j], pt[k + 1][j], undefined, undefined, undefined, [nm[k][i], nm[k][j], nm[k + 1][j]])
      p.tri(pt[k][i], pt[k + 1][j], pt[k + 1][i], undefined, undefined, undefined, [nm[k][i], nm[k + 1][j], nm[k + 1][i]])
    }
    p.cap(pt[rs.length - 1], true); p.cap(pt[0], false)
  }
  shell(rings.map(([z, a, b]) => [z * h, a * h, b * h, 0]))
  shell((sides < 8 ? [[0.82, 0.05, 0.05, 0.01], [0.9, 0.08, 0.08, 0.01], [1, 0.045, 0.045, 0.01]] : [[0.83, 0.05, 0.05, 0.01], [0.88, 0.075, 0.08, 0.01], [0.95, 0.07, 0.075, 0.01], [1, 0.035, 0.04, 0.01]]).map((r) => r.map((x) => x * h)) as [number, number, number, number][])
}
export const ROBE: [number, number, number][] = [[0, 0.15, 0.12], [0.3, 0.13, 0.1], [0.55, 0.14, 0.11], [0.74, 0.15, 0.1], [0.85, 0.05, 0.05]]
export const ROBE_LOW: [number, number, number][] = [[0, 0.16, 0.13], [0.72, 0.15, 0.11], [0.84, 0.06, 0.06]]

/** Write one GLB. `close` adds the sides and backs that stand open (slow). */
export function write(id: string, file: string, layers: { part: Part; material: MaterialSpec }[], maxTris: number, maxBytes: number, close: boolean) {
  const out = join(import.meta.dir, '..', 'models', file), used = layers.filter((l) => l.part.triangles > 0)
  const tris = () => used.reduce((s, l) => s + l.part.triangles, 0)
  if (close) closeUp(used, roomFor(tris(), maxTris, writeGlb(id, used).length, maxBytes))
  mkdirSync(join(import.meta.dir, '..', 'models'), { recursive: true })
  writeFileSync(out, writeGlb(id, used, { license: 'CC0-1.0' }))
  console.log(file, tris(), 'triangles', statSync(out).size, 'bytes', used.length, 'materials')
}

// ---- the Llotja ----

const DX = 19.9, DY = 13.8 // the upper wall planes
const TX = 18.75, TY = 12.55 // corner tower axes
const LOW = 0.3 // the lower wall stands this far out
const LIFT = 0.4 // the street above y = 0
const ROOF = 16.5, SILL = 17.3, HEAD = 18.7, CORNICE = 19.45

function build(detail: boolean) {
  const stone = new Part(), warm = new Part(), roof = new Part(), glass = new Part(), oak = new Part()
  const seg = detail ? 8 : 4

  /** Merlons round a turret's crown: one wrapped round each corner, in two steps. */
  const merlons = (cx: number, cy: number, apo: number, z: number, h: number, t: number, every = 1) => {
    const side = 2 * apo * Math.tan(Math.PI / 8)
    const lift = (s: number, z0: number, z1: number) => {
      const O = gon(cx, cy, apo, 0), I = gon(cx, cy, apo - t, 0), k0 = s / side, ki = Math.min(0.5, s / (2 * (apo - t) * Math.tan(Math.PI / 8)) )
      const mix = (a: V3, b: V3, f: number, zz: number): V3 => [a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f, zz]
      for (let i = 0; i < 8; i += every) {
        const a = (i + 7) % 8, b = (i + 1) % 8
        const pts = (zz: number) => [mix(O[i], O[a], k0, zz), mix(O[i], O[i], 0, zz), mix(O[i], O[b], k0, zz), mix(I[i], I[b], ki, zz), mix(I[i], I[i], 0, zz), mix(I[i], I[a], ki, zz)]
        const B = pts(z0), T = pts(z1)
        for (let k = 0; k < 6; k++) stone.quad(B[k], B[(k + 1) % 6], T[(k + 1) % 6], T[k])
        stone.quad(T[0], T[1], T[4], T[5]); stone.quad(T[1], T[2], T[3], T[4])
      }
    }
    if (detail) { lift(side * 0.4, z, z + h * 0.55); lift(side * 0.2, z + h * 0.55, z + h) }
    else {
      const O = gon(cx, cy, apo, z), I = gon(cx, cy, apo, z + h)
      for (let i = 0; i < 8; i += every) { // a wedge on the corner
        const m = (q: V3[], j: number): V3 => [q[i][0] + (q[j][0] - q[i][0]) * 0.38, q[i][1] + (q[j][1] - q[i][1]) * 0.38, q[i][2]]
        const a = m(O, (i + 7) % 8), b = O[i], c = m(O, (i + 1) % 8), a1 = m(I, (i + 7) % 8), b1 = I[i], c1 = m(I, (i + 1) % 8)
        stone.quad(a, b, b1, a1); stone.quad(b, c, c1, b1); stone.quad(c, a, a1, c1); stone.tri(a1, b1, c1)
      }
    }
  }

  // corner towers: seven stages, each set back a little over a weathered ledge
  const ledge = (r0: number, r1: number, z: number): [number, number][] => [[r0, z - 0.1], [r0 + 0.1, z - 0.02], [r0 + 0.1, z + 0.04], [r1, z + 0.28]]
  const stages: [number, number][] = [[2.05, 1.6], [1.93, 4.85], [1.84, 8.2], [1.76, 11.7], [1.69, 15.15], [1.62, 18.65]]
  for (const sx of [-1, 1]) for (const sy of [-1, 1]) {
    const cx = sx * TX, cy = sy * TY, prof: [number, number][] = [[2.05, 0]]
    stages.forEach(([r, z], i) => prof.push(...ledge(r, stages[i + 1]?.[0] ?? 1.55, z)))
    prof.push([1.55, 22.5], [1.78, 22.8], [1.78, 23.4])
    const use = detail ? prof : prof.filter((_, i) => i === 0 || i === prof.length - 3 || i === prof.length - 1 || ([2, 3].includes((i - 1) % 4) && [0, 2, 4].includes((i - 1) >> 2)))
    stone.loft(use.map(([r, z]) => gon(cx, cy, r, z)))
    roof.cap(gon(cx, cy, 1.78, 23.4), true)
    merlons(cx, cy, 1.78, 23.4, 0.85, 0.35)
    if (detail) for (let i = 0; i < 8; i++) { // leaf corbels under the crown
      const t = ((i + 0.5) * Math.PI) / 4, G = face([Math.cos(t), Math.sin(t)], 1.6, cx, cy)
      block(stone, G, -0.16, 0.16, 22.45, 22.78, 0, 0.26)
    }
    // the statue on the outer corner, under its canopy; the west tower keeps only the corbel and canopy
    const n: [number, number] = [sx * Math.SQRT1_2, sy * Math.SQRT1_2], G = face(n, 1.84, cx, cy)
    const niche = !(sx < 0 && sy < 0)
    if (detail) {
      block(stone, G, -0.09, 0.09, 1.9, 5.5, 0, 0.3)
      stone.loft([gon(...at2(G, 0.45), 0.12, 5.3), gon(...at2(G, 0.45), 0.42, 5.75), gon(...at2(G, 0.45), 0.42, 5.95)]); stone.cap(gon(...at2(G, 0.45), 0.42, 5.95), true); stone.cap(gon(...at2(G, 0.45), 0.12, 5.3), false)
      stone.loft([gon(...at2(G, 0.45), 0.42, 8.55), gon(...at2(G, 0.45), 0.42, 9.0), gon(...at2(G, 0.45), 0.2, 9.35)]); stone.cap(gon(...at2(G, 0.45), 0.2, 9.35), true); stone.cap(gon(...at2(G, 0.45), 0.42, 8.55), false)
      if (niche) figure(stone, G(0, 5.95, 0.45), n, 2.2, 10, ROBE)
    } else if (niche) figure(stone, G(0, 5.7, 0.4), n, 2.5, 5, ROBE_LOW)
  }
  function at2(G: Face, d: number): [number, number] { const q = G(0, 0, d); return [q[0], q[1]] }

  // buttress turrets between the bays
  const turret = (F: Face, n: [number, number], u: number, niche = false) => {
    const c = F(u, 0, 0.15), cx = c[0], cy = c[1]
    const prof: [number, number][] = detail ? [[0.86, 0], [0.86, 1.35], [0.74, 1.75]] : [[0.8, 0]]
    for (const z of [3.2, 6.1, 9.1, 12.2]) prof.push(...(detail ? [[0.74, z - 0.1], [0.84, z], [0.84, z + 0.08], [0.7, z + 0.25]] as [number, number][] : []))
    prof.push(...(detail ? [[0.7, 15.9], [0.78, 16], [0.78, 16.1], [0.58, 16.35]] as [number, number][] : [[0.7, 16], [0.58, 16.3]] as [number, number][]), [0.58, 20.85], ...(detail ? [[0.7, 21.05]] as [number, number][] : []), [0.7, 21.4])
    const rings = prof.map(([r, z]) => gon(cx, cy, r, z))
    for (let k = 0; k + 1 < rings.length; k++) for (let i = 0; i < 8; i++) {
      const t = ((i + 1) * Math.PI) / 4
      if (prof[k + 1][1] < ROOF && Math.cos(t) * n[0] + Math.sin(t) * n[1] < -0.3) continue // inside the wall
      stone.quad(rings[k][i], rings[k][(i + 1) % 8], rings[k + 1][(i + 1) % 8], rings[k + 1][i])
    }
    stone.cap(gon(cx, cy, 0.7, 21.4), true)
    merlons(cx, cy, 0.7, 21.4, 0.5, 0.2, detail ? 1 : 2)
    if (detail) {
      for (let i = 0; i < 8; i++) { const t = ((i + 0.5) * Math.PI) / 4; block(stone, face([Math.cos(t), Math.sin(t)], 0.6, cx, cy), -0.1, 0.1, 20.8, 21.04, 0, 0.17) }
      // thin shafts up the corners of the outer sides
      const f = face(n, 0.58, cx, cy)
      for (const s of [-0.25, 0.25]) bar(stone, f, [[s, 16.4], [s, 20.8]], 0.09, -0.05, 0.06)
    }
    // the gargoyle: a winged beast leaning out over the string course
    const G = face(n, 0.55, cx, cy), sec: [number, number, number, number][] = [[0, 16.35, 17.35, 0.34], [0.7, 16.5, 17.35, 0.32], [1.05, 16.75, 17.3, 0.2], [1.2, 16.7, 17.5, 0.28], [1.6, 16.85, 17.35, 0.18]]
    const sh = detail ? sec : [sec[0], sec[4]]
    const R4 = sh.map(([d, a, b, w]) => [G(-w, a, d), G(w, a, d), G(w, b, d), G(-w, b, d)])
    for (let k = 0; k + 1 < R4.length; k++) for (let i = 0; i < 4; i++) { const j = (i + 1) % 4; stone.quad(R4[k][i], R4[k][j], R4[k + 1][j], R4[k + 1][i]) }
    const e = R4[R4.length - 1]; stone.quad(e[0], e[1], e[2], e[3])
    if (detail) for (const s of [-1, 1]) { // folded wings
      const W = [G(s * 0.32, 16.9, 0.1), G(s * 0.32, 17.45, 0.15), G(s * 0.24, 17.65, 1.15), G(s * 0.3, 17.1, 0.95)], X = W.map((q, i) => { const e = G(s * 0.46, 0, 0), f = G(s * 0.32, 0, 0); return [q[0] + e[0] - f[0], q[1] + e[1] - f[1], q[2]] as V3 })
      if (s < 0) { flat(stone, [...X].reverse()); flat(stone, W) } else { flat(stone, X); flat(stone, [...W].reverse()) }
      for (let i = 0; i < 4; i++) { const j = (i + 1) % 4; s < 0 ? stone.quad(W[i], X[i], X[j], W[j]) : stone.quad(X[i], W[i], W[j], X[j]) }
    }
    if (detail && niche) { // an empty niche: corbel and canopy, its statue gone
      block(stone, G, -0.32, 0.32, 5.5, 5.9, 0, 0.55); block(stone, G, -0.32, 0.32, 8.3, 8.75, 0, 0.55)
    }
  }

  /** The upper wall of one bay with its pierced gallery and stepped merlons. */
  const upper = (F: Face, u0: number, u1: number, uc: number, pitch: number, zw: number) => {
    // weathered ledge, plain wall, corbel table, band, sill
    course(stone, F, u0, u1, !detail ? [[LOW, zw - 0.12], [LOW + 0.18, zw], [0, zw + 0.45], [0, 15.75], [0.24, 15.98], [0.32, 17.15], [0.12, SILL], [-0.45, SILL], [-0.45, ROOF]] : [[LOW, zw - 0.12], [LOW + 0.18, zw - 0.02], [LOW + 0.18, zw + 0.08], [0, zw + 0.45], [0, 15.75], [0.24, 15.98], [0.24, 17.02], [0.4, 17.1], [0.4, 17.18], [0.12, SILL], [-0.45, SILL], [-0.45, ROOF]])
    if (detail) { const n = Math.round((u1 - u0) / 0.95); for (let i = 0; i < n; i++) { const u = u0 + ((i + 0.5) * (u1 - u0)) / n; block(stone, F, u - 0.14, u + 0.14, 15.62, 15.9, 0, 0.26) } }
    // four openings, the stone between them, and the lintel
    const w = 0.54, xs = [-1.5, -0.5, 0.5, 1.5].map((k) => uc + k * pitch)
    const piers: [number, number][] = [[u0, xs[0] - w], ...[0, 1, 2].map((i) => [xs[i] + w, xs[i + 1] - w] as [number, number]), [xs[3] + w, u1]]
    piers.forEach(([a, b], i) => {
      block(stone, F, a, b, SILL, HEAD, -0.45, 0.12, 'tu' + (i === 0 ? 'l' : i === 4 ? 'r' : ''))
      if (detail) { // the round quatrefoil in each pier
        const m = i === 0 ? b - 0.36 : i === 4 ? a + 0.36 : (a + b) / 2, z = SILL + 0.62
        if (b - a > 0.55) {
          bar(stone, F, Array.from({ length: 8 }, (_, k) => [m + 0.17 * Math.cos((k * Math.PI) / 4), z + 0.17 * Math.sin((k * Math.PI) / 4)] as UZ), 0.07, 0.12, 0.19, true)
        }
      }
    })
    course(stone, F, u0, u1, !detail ? [[-0.45, HEAD], [0.12, HEAD], [0.12, 19.2], [0.32, 19.35], [0.12, CORNICE], [-0.45, CORNICE], [-0.45, HEAD]] : [[-0.45, HEAD], [0.12, HEAD], [0.12, 19.2], [0.32, 19.3], [0.32, 19.38], [0.12, CORNICE], [-0.45, CORNICE], [-0.45, HEAD]])
    if (detail) for (const x of xs) for (const s of [-1, 1]) { // shouldered heads
      const a: UZ = [x + s * w, HEAD], b: UZ = [x + s * w, HEAD - 0.22], c: UZ = [x + s * (w - 0.26), HEAD]
      const o = s > 0 ? [b, a, c] : [b, c, a]
      stone.tri(F(o[0][0], o[0][1], 0.02), F(o[1][0], o[1][1], 0.02), F(o[2][0], o[2][1], 0.02)); stone.tri(F(o[0][0], o[0][1], -0.35), F(o[2][0], o[2][1], -0.35), F(o[1][0], o[1][1], -0.35))
      if (s > 0) stone.quad(F(c[0], c[1], -0.35), F(b[0], b[1], -0.35), F(b[0], b[1], 0.02), F(c[0], c[1], 0.02))
      else stone.quad(F(b[0], b[1], -0.35), F(c[0], c[1], -0.35), F(c[0], c[1], 0.02), F(b[0], b[1], 0.02))
    }
    // merlons over the piers, stepped, half ones against the turrets; one sloping block each from afar
    for (let k = -2; k <= 2; k++) {
      const m = uc + k * pitch
      if (!detail) {
        const a = Math.max(u0, m - 0.74), b = Math.min(u1, m + 0.74), a1 = Math.max(u0, m - 0.24), b1 = Math.min(u1, m + 0.24), t = CORNICE + 0.72
        if (b1 - a1 < 0.1) continue
        for (const [f, g] of [[a, b], [b, a]]) { const d = f < g ? 0.06 : -0.36, [h, i] = f < g ? [a1, b1] : [b1, a1]; stone.quad(F(f, CORNICE, d), F(g, CORNICE, d), F(i, t, d), F(h, t, d)) }
        stone.quad(F(a1, t, 0.06), F(b1, t, 0.06), F(b1, t, -0.36), F(a1, t, -0.36))
        if (a > u0) stone.quad(F(a, CORNICE, -0.36), F(a, CORNICE, 0.06), F(a1, t, 0.06), F(a1, t, -0.36))
        if (b < u1) stone.quad(F(b, CORNICE, 0.06), F(b, CORNICE, -0.36), F(b1, t, -0.36), F(b1, t, 0.06))
        continue
      }
      const st: [number, number][] = [[0.73, 0.25], [0.45, 0.49], [0.18, 0.74]]
      let z = CORNICE
      for (const [hw, top] of st) {
        const a = Math.max(u0, m - hw), b = Math.min(u1, m + hw)
        if (b - a > 0.12) block(stone, F, a, b, z, CORNICE + top, -0.36, 0.06, 'u' + (a === u0 ? 'l' : '') + (b === u1 ? 'r' : ''))
        z = CORNICE + top
      }
    }
  }

  const plinth: UZ[] = [[0.62, 0], [0.62, 1.25], [0.5, 1.4], [0.5, 1.5], [LOW, 1.7]]
  const flatLow = (p: Part, F: Face, u0: number, u1: number, zw: number) => { course(stone, F, u0, u1, plinth); rect(p, F, u0, u1, 1.7, zw - 0.12, LOW) }

  /** Flowing tracery: rows of ogees over the lights, each row a light shorter, a pointed eye on top. */
  const tracery = (F: Face, uc: number, hw: number, spring: number, rise: number, lights: number, foot: number, d: number) => {
    const wide = hw > 2, w = detail ? (wide ? 0.17 : 0.1) : 0.17, P = (x: number, y: number): UZ => [uc + x * hw, spring + y * rise]
    /** A flowing line through the points: one more point on each stretch, bent like the curve. */
    const flow = (q: UZ[]): UZ[] => q.length < 3 || !detail || lights === 3 ? q : q.flatMap((a, i) => {
      if (i === q.length - 1) return [a]
      const c = q[i + 1], o = q[Math.max(0, i - 1)], e = q[Math.min(q.length - 1, i + 2)], tip = (v: UZ, u: UZ, t: UZ) => (v[0] - u[0]) * (t[0] - v[0]) + (v[1] - u[1]) * (t[1] - v[1]) < 0
      const O = tip(a, o, c) ? a : o, E = tip(c, a, e) ? c : e
      return [a, [(9 * (a[0] + c[0]) - O[0] - E[0]) / 16, (9 * (a[1] + c[1]) - O[1] - E[1]) / 16] as UZ]
    })
    const b = (pts: UZ[]) => bar(stone, F, flow(pts).map(([x, y]) => P(x, y)), w, d, d + (detail ? 0.16 : 0.06), false, detail)
    for (let i = 1; i < lights; i++) b([[-1 + (2 * i) / lights, (foot - spring) / rise], [-1 + (2 * i) / lights, 0.02]])
    const s = 1 / lights
    if (!detail) {
      for (let i = 0; i < lights; i++) { const c = -1 + s * (2 * i + 1); b([[c - s * 0.98, 0], [c, 0.28], [c + s * 0.98, 0]]) }
      b([[0, lights === 2 ? 0.05 : 0.3], [-0.26, 0.58], [0, 0.93], [0.26, 0.58], [0, lights === 2 ? 0.05 : 0.3]])
      return
    }
    for (let i = 0; i < lights; i++) { // the round heads of the lights and the ogees over them
      const c = -1 + s * (2 * i + 1)
      b([[c - s, 0], [c - s * 0.75, 0.1], [c - s * 0.35, 0.15], [c, 0.16], [c + s * 0.35, 0.15], [c + s * 0.75, 0.1], [c + s, 0]])
      b([[c - s * 0.55, 0.15], [c - s * 0.25, 0.25], [c, 0.42], [c + s * 0.25, 0.25], [c + s * 0.55, 0.15]])
    }
    const row = lights === 2 ? [[-0.5, 0.5], [0.5, 0.5]] : [[-0.34, 0.34], [0.34, 0.34]]
    for (const [c, h] of row) b([[c - h * 0.92, 0.36], [c - h * 0.5, 0.46], [c - h * 0.15, 0.55], [c, 0.7], [c + h * 0.15, 0.55], [c + h * 0.5, 0.46], [c + h * 0.92, 0.36]])
    for (const q of [-1, 1]) b([[q * 0.02, 0.4], [q * 0.17, 0.6], [q * 0.19, 0.74], [q * 0.08, 0.87], [0, 0.985]])
    if (lights === 2) for (const q of [-1, 1]) b([[0, 0.02], [q * 0.12, 0.22], [q * 0.5, 0.42]])
    else for (const q of [-1, 1]) b([[q * 0.33, 0.02], [q * 0.2, 0.22], [0, 0.36]])
  }

  /** The gabled hood of an opening: an ogee moulding with a finial cross, and a pinnacle either side. */
  const hood = (F: Face, uc: number, hw: number, spring: number, rise: number, tip: number, top: number, pin: number, pinFoot: number) => {
    const w = detail ? 0.16 : 0.26, a = arch(uc, hw, spring, rise, detail ? seg : 3), m = detail ? seg : 3, d = LOW
    const cut = Math.max(1, m - (detail ? 2 : 1)), L = a.slice(0, cut + 1), z1 = L[cut]
    const left: UZ[] = [...L, [uc - (uc - z1[0]) * 0.35, z1[1] + (tip - z1[1]) * 0.45], [uc, tip]]
    bar(stone, F, [...left, ...left.slice(0, -1).reverse().map(([u, z]) => [2 * uc - u, z] as UZ)], w, d - 0.04, d + (detail ? 0.2 : 0.08), false, detail)
    bar(stone, F, [[uc, tip - 0.1], [uc, top]], w, d - 0.04, d + (detail ? 0.24 : 0.08), false, detail)
    if (detail) {
      bar(stone, F, [[uc - w * 1.7, top - w * 2.2], [uc + w * 1.7, top - w * 2.2]], w, d - 0.04, d + 0.3)
      bar(stone, F, [[uc - w * 1.4, tip + (top - tip) * 0.3], [uc + w * 1.4, tip + (top - tip) * 0.3]], w * 0.8, d - 0.04, d + 0.3)
      for (const s of [-1, 1]) for (let i = 2; i < left.length - 1; i++) { // crockets
        const q = left[i], r = left[i - 1], u = uc + s * (uc - (q[0] + r[0]) / 2), z = (q[1] + r[1]) / 2 + w * 0.8
        block(stone, F, u + s * w * 0.5 - w * 0.6, u + s * w * 0.5 + w * 0.6, z - w * 0.4, z + w * 0.8, d - 0.04, d + 0.27)
      }
    }
    for (const s of [-1, 1]) {
      const u = uc + s * pin, q = w * 1.1
      block(stone, F, u - q / 2, u + q / 2, pinFoot, top - q * 2.5, d - 0.04, d + 0.22, 'bt')
      const T = F(u, top, d + 0.09), c = [F(u - q / 2, top - q * 2.5, d + 0.22), F(u + q / 2, top - q * 2.5, d + 0.22), F(u + q / 2, top - q * 2.5, d - 0.04), F(u - q / 2, top - q * 2.5, d - 0.04)]
      for (let i = 0; i < 4; i++) stone.tri(c[i], c[(i + 1) % 4], T)
    }
  }

  /** A great window in a bay. */
  const windowBay = (p: Part, F: Face, u0: number, u1: number, uc: number, hw: number, spring: number, rise: number, lights: number, zw: number) => {
    const sill = 2.0, sg = detail ? seg : 3, o = opening(uc, hw, sill, spring, rise, sg), i1 = opening(uc, hw - 0.16, sill + 0.12, spring, rise - 0.18, sg)
    course(stone, F, u0, u1, plinth)
    pierced(p, F, u0, u1, 1.7, zw - 0.12, o, LOW)
    if (!detail) { reveal(stone, F, o, LOW, -0.3); pane(glass, F, o, -0.3); tracery(F, uc, hw, spring, rise, lights, sill, -0.3); return hood(F, uc, hw + 0.07, spring, rise + 0.09, spring + rise + 0.42, zw - 0.3, hw + 0.32, spring) }
    reveal(stone, F, o, LOW, 0.12); ring(stone, F, o, i1, 0.12)
    stone.quad(F(o[0][0], sill, 0.12), F(uc + hw, sill, 0.12), F(uc + hw - 0.16, sill + 0.12, 0.12), F(uc - hw + 0.16, sill + 0.12, 0.12))
    reveal(stone, F, i1, 0.12, -0.3); pane(glass, F, i1, -0.3)
    tracery(F, uc, hw - 0.16, spring, rise - 0.18, lights, sill + 0.12, -0.3)
    hood(F, uc, hw + 0.07, spring, rise + 0.09, spring + rise + 0.42, zw - 0.3, hw + 0.32, 1.7)
  }

  /** Stepped orders round a portal, from the wall in; returns the innermost outline. */
  const orders = (F: Face, uc: number, foot: number, spring: number, out: [number, number], inn: [number, number], n: number, d1: number) => {
    let prev = opening(uc, out[0], foot, spring, out[1], seg), d = LOW
    for (let k = 1; k <= n; k++) {
      const t = k / n, o = opening(uc, out[0] + (inn[0] - out[0]) * t, foot, spring, out[1] + (inn[1] - out[1]) * t, seg), dn = LOW + (d1 - LOW) * t
      reveal(stone, F, prev, d, dn, false); ring(stone, F, prev, o, dn); prev = o; d = dn
    }
    return prev
  }

  /** Two oak door leaves under a lintel, a middle post, and the tympanum above. */
  const doors = (F: Face, uc: number, foot: number, head: number, o: UZ[], hw: number, d: number, tymp: Part) => {
    const back = d - 0.4, zl = head + 0.45
    // tympanum with the lintel band
    const up: UZ[] = [[uc - hw, zl], ...o.slice(1, -1).filter(([, z]) => z > zl), [uc + hw, zl]]
    pane(tymp, F, up, d)
    block(stone, F, uc - hw, uc + hw, head, zl, back, d + 0.1)
    reveal(stone, F, [[uc - hw, foot], [uc - hw, head], [uc + hw, head], [uc + hw, foot]], d, back, false)
    block(stone, F, uc - 0.24, uc + 0.24, foot, head, back, d + 0.05, 'btu')
    rect(oak, F, uc - hw, uc + hw, foot, head, back)
    if (detail) for (const s of [-1, 1]) {
      for (const [a, b] of [[foot + 0.25, foot + 1.2], [foot + 1.45, foot + 2.5], [foot + 2.75, head - 0.35]]) bar(oak, F, [[uc + s * 0.42, a], [uc + s * (hw - 0.18), a], [uc + s * (hw - 0.18), b], [uc + s * 0.42, b]].map((q) => q as UZ)[s > 0 ? 'slice' : 'reverse'](), 0.1, back, back + 0.07, true)
      for (const e of [0.24, hw]) { // shouldered door heads
        const x = uc + s * e, i = e === hw ? -s : s, A = F(x, head, d - 0.08), B = F(x, head - 0.35, d - 0.08), C = F(x + i * 0.35, head, d - 0.08), B2 = F(x, head - 0.35, back), C2 = F(x + i * 0.35, head, back)
        if (i > 0) { stone.tri(A, B, C); stone.quad(B, B2, C2, C) } else { stone.tri(A, C, B); stone.quad(B2, B, C, C2) }
      }
    }
    // steps
    block(stone, F, uc - hw - 0.7, uc + hw + 0.7, 0, foot, d - 0.4, LOW + 0.75)
  }

  const SE = face([1, 0], DX), NW = face([-1, 0], DX), NE = face([0, 1], DY), SW = face([0, -1], DY)
  const E1 = TY - 0.7, E2 = TX - 0.7 // the walls run into the towers
  const bays3: [number, number, number][] = [[-E1, -4, -8.1], [-4, 4, 0], [4, E1, 8.1]]
  const bays4: [number, number, number][] = [[-E2, -9.1, -13.65], [-9.1, 0, -4.55], [0, 9.1, 4.55], [9.1, E2, 13.65]]
  const ZW = 9.55, ZP = 12.15

  // south-east front: the portal of the Angel between two windows
  if (detail) { // the small round hole high in the north-east bay
    const o = Array.from({ length: 10 }, (_, k) => [10 + 0.27 * Math.cos((k * Math.PI) / 5), 12.6 + 0.27 * Math.sin((k * Math.PI) / 5)] as UZ)
    bar(stone, SE, o, 0.1, 0, 0.14, true); pane(glass, SE, o, 0.07)
  }
  bays3.forEach(([a, b, c], i) => {
    upper(SE, a, b, c, 1.74, i === 1 ? ZP : ZW)
    if (i !== 1) return windowBay(warm, SE, a, b, c * 0.925, 1.4, 5.25, 2.15, 2, ZW)
    const foot = 0.35, out = opening(0, 3.05, 0, 5.9, 3.2, seg)
    pierced(warm, SE, a, b, 0, ZP - 0.12, out, LOW)
    const o = orders(SE, 0, 0, 5.9, [3.05, 3.2], [2.1, 2.4], detail ? 4 : 1, -0.6)
    doors(SE, 0, foot, 4.35, o, 2.1, -0.6, warm)
    hood(SE, 0, 3.12, 5.9, 3.27, 9.75, 11.4, 3.18, detail ? 0 : 7)
    // the Guardian Angel of the merchants: robed, wings open, on a corbel over the doors
    const n: [number, number] = [1, 0]
    stone.loft([gon(...at2(SE, -0.35), 0.12, 4.35), gon(...at2(SE, -0.35), 0.36, 4.75), gon(...at2(SE, -0.35), 0.36, 4.95)]); stone.cap(gon(...at2(SE, -0.35), 0.36, 4.95), true); stone.cap(gon(...at2(SE, -0.35), 0.12, 4.35), false)
    figure(stone, SE(0, 4.95, -0.3), n, 2.45, detail ? 12 : 5, detail ? ROBE : ROBE_LOW)
    for (const s of [-1, 1]) {
      const wing: UZ[] = [[0.12, 6.75], [0.45, 7.15], [0.85, 7.1], [1.05, 6.6], [1.1, 5.9], [0.95, 5.35], [0.75, 5.95], [0.4, 6.3]]
      const q = wing.map(([u, z]) => [s * u, z] as UZ), c: UZ = [s * 0.62, 6.6]
      for (let k = 0; k < q.length; k++) {
        const e = q[k], g = q[(k + 1) % q.length], [x, y] = s > 0 ? [g, e] : [e, g]
        stone.tri(SE(c[0], c[1], -0.28), SE(x[0], x[1], -0.4), SE(y[0], y[1], -0.4)); stone.quad(SE(x[0], x[1], -0.62), SE(y[0], y[1], -0.62), SE(y[0], y[1], -0.4), SE(x[0], x[1], -0.4))
      }
      // arms and the scroll
      if (detail) bar(stone, SE, [[s * 0.33, 6.7], [s * 0.42, 6.35], [s * 0.05, 6.15]], 0.18, -0.3, 0.12)
    }
    if (detail) bar(stone, SE, [[-0.35, 5.7], [-0.1, 6.0], [0.2, 6.2], [0.5, 6.65]], 0.22, -0.2, 0.08)
  })

  // north-west front, to the garden of the Consolat
  bays3.forEach(([a, b, c], i) => {
    upper(NW, a, b, c, 1.74, ZW)
    if (i !== 1) return windowBay(stone, NW, a, b, c * 0.925, 1.4, 5.25, 2.15, 2, ZW)
    const out = opening(0, 2.45, 0, 4.9, 2.6, seg)
    pierced(stone, NW, a, b, 0, ZW - 0.12, out, LOW)
    const o = orders(NW, 0, 0, 4.9, [2.45, 2.6], [2.0, 2.1], detail ? 3 : 1, -0.35)
    doors(NW, 0, 0.45, 4.25, o, 2.0, -0.35, warm)
    if (detail) figure(stone, NW(0, 4.85, -0.1), [-1, 0], 1.55, 10, ROBE)
    if (detail) block(stone, NW, -0.24, 0.24, 6.5, 6.85, -0.35, 0.12)
  })

  // the long sides: two traceried bays between two blank ones
  bays4.forEach(([a, b, c], i) => {
    const inner = i === 1 || i === 2, x: [number, number] = [a, b]
    upper(SW, x[0], x[1], c, 1.83, ZW); upper(NE, x[0], x[1], c, 1.83, ZW)
    if (!inner) { flatLow(stone, SW, x[0], x[1], ZW); flatLow(stone, NE, x[0], x[1], ZW); return }
    windowBay(stone, SW, x[0], x[1], c, 1.95, 5.5, 2.5, 3, ZW)
    // the glazed portals to Carrer de la Llotja, nearly as wide as their bays
    const out = opening(c, 3.4, 0, 5.75, 3.38, seg)
    pierced(stone, NE, x[0], x[1], 0, ZW - 0.12, out, LOW)
    const o = orders(NE, c, 0, 5.75, [3.4, 3.38], [2.65, 2.6], detail ? 4 : 2, -0.5)
    pane(glass, NE, o, -0.75); reveal(stone, NE, o, -0.5, -0.75)
    tracery(NE, c, 2.65, 5.75, 2.6, 2, 0, -0.75)
    block(stone, NE, c - 2.65, c + 2.65, 0, 0.6, -0.75, -0.3)
  })
  for (const [F, n, us] of [[SE, [1, 0], [-4, 4]], [NW, [-1, 0], [-4, 4]], [NE, [0, 1], [-9.1, 0, 9.1]], [SW, [0, -1], [-9.1, 0, 9.1]]] as [Face, [number, number], number[]][])
    us.forEach((u) => turret(F, n, u, n[1] !== 0 && u === 0))

  // the flat roof terrace
  const rx = DX - 0.44, ry = DY - 0.44
  roof.cap([[-rx, -ry, ROOF], [rx, -ry, ROOF], [rx, ry, ROOF], [-rx, ry, ROOF]], true)
  // Mapterhorn's ground lies 0.3-0.8 m over the model's lowest point here: everything stands LIFT higher, on plain wall
  for (const p of [stone, warm, roof, glass, oak]) for (let i = 1; i < p.pos.length; i += 3) if (p.pos[i] > 1e-6) p.pos[i] += LIFT
  return { stone, warm, roof, glass, oak }
}

if (import.meta.main) {
  const close = !process.argv.includes('--fast')
  for (const detail of [false, true]) {
    const p = build(detail)
    write('mallorca-llotja', `mallorca-llotja${detail ? '.detail' : ''}.glb`, [
      { part: p.stone, material: MARES }, { part: p.warm, material: MARES_WARM },
      { part: p.roof, material: finish('terrace', 0xcfbca8) }, { part: p.glass, material: PALETTE.window },
      { part: p.oak, material: finish('oak', 0x8f6042) },
    ], detail ? 38000 : 8000, detail ? 1450000 : 248000, close)
  }
}
