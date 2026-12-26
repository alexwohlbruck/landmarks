/**
 * Museum Ludwig with the Kölner Philharmonie, Köln. Original procedural
 * geometry, CC0-1.0.
 *
 * Busmann and Haberer's museum of 1986 between the cathedral and the Rhine:
 * rows of quarter-round zinc sheds with their lights to the north, over red
 * brick. The concert hall lies under Heinrich-Böll-Platz; only its street
 * front and foyer show, in the same building.
 *
 * Identity, in order (with the photo that shows it):
 *  1. the zinc sheds, stepping up from the plaza to the south and down to the
 *     Rhine (Ostflügel, Aufstieg zum Turm, Roofs-of-Museum-Ludwig-01);
 *  2. the brick block behind the court, with its scalloped top edge, the
 *     arched door and the frame of the projection wall (Ostflügel, 001);
 *  3. the entrance shed with the letters MUSEUM LUDWIG beside the tall brick
 *     wall, the zinc box and the stairs (001, Franganillo);
 *  4. the glass hall with white trusses and the big sloping light over it, on
 *     the plaza (Ma'alot 01, Kölner Dom Ostseite);
 *  5. the street front of the concert hall: bands of windows and zinc, oriels
 *     and the hung glass canopy (Südansicht, 9909);
 *  6. the west front: four zinc bays with brick between, and the planted
 *     terrace round the court (Ostflügel, 001 by Robbin);
 *  7. the low river end with two sheds in brick (Museum Ludwig in Köln).
 *
 * Not in the model: the workshop building north of the passage
 * (way/27567143), which stands apart; the plaza over the concert hall, which
 * is ground on the map; the cooling plant and walkways on the roofs, the
 * white rails round the court, trees and planting.
 *
 * Frame: x along the sheds to the Rhine, y north, z up, metres; bearing 359.1.
 * Heights in the code are metres over 44.5 m above sea level; FOOT is y = 0.
 *
 * FOOT: the plaza lies some 9 m above the street at the south-east corner.
 * Every outer wall runs straight down to FOOT, the lowest ground, and the
 * map's terrain covers what is under the plaza. Without terrain the north side
 * looks 10 m too tall. The terrain (Mapterhorn) draws the plaza before the
 * glass hall about 1 m too high, so that much of the hall is hidden.
 *
 * Measured
 *  - plan and roofs: digital surface model, 1 m (Geobasis NRW, dl-de/zero-2-0):
 *    spacing of the sheds 5.385 m, their ridges and gutters, terraces, hall;
 *    plan checked against OSM way/10154135 (ODbL), the state's LoD2 building
 *    DENW37AL1000qs0C and the aerial photo (Geobasis NRW).
 * Scaled from photos
 *  - undersides of the zinc floors, window bands, oriels, canopy, bays,
 *    letters, widths of the glazing.
 * Estimated
 *  - the recessed ground floor under the north wing, and the depth of the
 *    glazing behind the columns.
 * Simplified
 *  - number of seams and window bars, for the budget; the small windows of
 *    the river end behind the trees.
 *
 * Night: no open night photo was found, so only the windows glow, not the letters.
 *
 * Photos (Wikimedia Commons, https://commons.wikimedia.org/wiki/File:<title>)
 *  - Cologne Germany Roofs-of-Museum-Ludwig-01.jpg (CEphoto, Uwe Aranas, CC BY-SA 3.0)
 *  - Museum Ludwig Köln - Südansicht.jpg, Museum Ludwig Köln - Südeingang - Schriftzug.jpg,
 *    Philharmonie Köln - Aussenansichten-9902.jpg, Philharmonie Köln - Aussenansichten-9909.jpg,
 *    Kölner Dom Ostseite und Heinrich-Böll-Platz (4646-48).jpg (Raimond Spekking, CC BY-SA 4.0)
 *  - Ostflügel außen Museum Ludwig.jpg (Holger Weigand, CC BY-SA 4.0)
 *  - Museum Ludwig in Köln.jpg (Franz Gerd Frank, CC BY-SA 4.0)
 *  - Cologne - Museum Ludwig.jpg (Jorge Franganillo, CC BY 4.0)
 *  - GER Köln, Museum Ludwig 001.jpg (-wuppertaler, CC BY 4.0)
 *  - Museum Ludwig 001.jpg (Thomas Robbin, CC BY-SA 3.0)
 *  - Kölner Dom – Aufstieg zum Turm – Museum Ludwig - panoramio.jpg (giggel, CC BY 3.0)
 *  - Köln - Heinrich-Böll-Platz - Ma'alot 01 - Philharmonie 01 ies.jpg (Frank Vincentz, CC BY-SA 3.0)
 */
import { lettering } from './block-letters'
import { closeUp, roomFor } from './close-backs'
import { Part, writeGlb, type MaterialSpec, type V3 } from './mesh'
import { finish, PALETTE } from './palette'

const ID = 'cologne-museum-ludwig'
/** Heights in the code are metres over 44.5 m a.s.l.; this one becomes y = 0. */
const FOOT = 0.5
const F = FOOT
const PITCH = 5.385, RAD = 2.95 // the sheds: spacing and radius of the quarter round
const PLAZA = 9.9, HEM = 14.2 // Heinrich-Böll-Platz, and the underside of the zinc floor over it
type P2 = [number, number]

// ================ surfaces: s left to right seen from outside, t up, d out
type Surf = (s: number, t: number, d: number) => V3
/** Upright wall from a to b, seen from its right hand side; t = height. */
const wall = (a: P2, b: P2): Surf => {
  const l = Math.hypot(b[0] - a[0], b[1] - a[1]), u = [(b[0] - a[0]) / l, (b[1] - a[1]) / l]
  return (s, t, d) => [a[0] + u[0] * s + u[1] * d, a[1] + u[1] * s - u[0] * d, t]
}
const south = (y: number): Surf => (s, t, d) => [s, y - d, t] // s = x
const north = (y: number): Surf => (s, t, d) => [-s, y + d, t] // s = -x
const east = (x: number): Surf => (s, t, d) => [x + d, s, t] // s = y
const west = (x: number): Surf => (s, t, d) => [x - d, -s, t] // s = -y
const flat = (z: number): Surf => (s, t, d) => [s, t, z + d]
const len2 = (a: P2, b: P2) => Math.hypot(b[0] - a[0], b[1] - a[1])

const rect = (p: Part, f: Surf, s0: number, s1: number, t0: number, t1: number, d = 0) => { if (s1 - s0 > 1e-4 && t1 - t0 > 1e-4) p.quad(f(s0, t0, d), f(s1, t0, d), f(s1, t1, d), f(s0, t1, d)) }
/** A box on a surface, without its back ('k' in `also` adds it); `skip` leaves out l, r, b, t. */
function bar(p: Part, f: Surf, s0: number, s1: number, t0: number, t1: number, d0: number, d1: number, skip = '', also = '') {
  rect(p, f, s0, s1, t0, t1, d1)
  if (!skip.includes('l')) p.quad(f(s0, t0, d0), f(s0, t0, d1), f(s0, t1, d1), f(s0, t1, d0))
  if (!skip.includes('r')) p.quad(f(s1, t0, d1), f(s1, t0, d0), f(s1, t1, d0), f(s1, t1, d1))
  if (!skip.includes('b')) p.quad(f(s0, t0, d0), f(s1, t0, d0), f(s1, t0, d1), f(s0, t0, d1))
  if (!skip.includes('t')) p.quad(f(s0, t1, d1), f(s1, t1, d1), f(s1, t1, d0), f(s0, t1, d0))
  if (also.includes('k')) p.quad(f(s1, t0, d0), f(s0, t0, d0), f(s0, t1, d0), f(s1, t1, d0))
}
/** Triangles of a simple counter-clockwise polygon. */
function ears(q: P2[]): [number, number, number][] {
  const ix = q.map((_, i) => i), out: [number, number, number][] = []
  const area = (a: P2, b: P2, c: P2) => (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0])
  while (ix.length > 3) {
    let best = -1, worst = -1
    for (let i = 0; i < ix.length; i++) {
      const [a, b, c] = [ix[(i + ix.length - 1) % ix.length], ix[i], ix[(i + 1) % ix.length]], A = area(q[a], q[b], q[c])
      if (A <= 1e-9) { if (Math.abs(A) <= 1e-9) { best = i; break } continue }
      if (ix.some((k) => k !== a && k !== b && k !== c && area(q[a], q[b], q[k]) >= -1e-9 && area(q[b], q[c], q[k]) >= -1e-9 && area(q[c], q[a], q[k]) >= -1e-9)) continue
      const w = A / Math.max(len2(q[a], q[b]), len2(q[b], q[c]), len2(q[c], q[a])) ** 2
      if (w > worst) { worst = w; best = i }
    }
    if (best < 0) throw new Error('polygon does not close')
    const n = ix.length, a = ix[(best + n - 1) % n], b = ix[best], c = ix[(best + 1) % n]
    if (Math.abs(area(q[a], q[b], q[c])) > 1e-9) out.push([a, b, c])
    ix.splice(best, 1)
  }
  out.push([ix[0], ix[1], ix[2]])
  return out
}
/** A polygon (s, t), counter-clockwise from outside, on a surface at d. */
const poly = (p: Part, f: Surf, q: P2[], d = 0) => { for (const [a, b, c] of ears(q)) p.tri(f(q[a][0], q[a][1], d), f(q[b][0], q[b][1], d), f(q[c][0], q[c][1], d)) }

/** One shed: a quarter round to the south, its ridge at y, a sloping light to the north. */
type Shed = {
  x0: number; x1: number; y: number; h: number
  /** gutter level north of it */ g?: number
  /** x range of the sloping light, the rest of the slope is zinc; `null` = no north slope, an upright wall down to `n` */ light?: P2 | null; n?: number
  /** bottoms of the south wall and of the west and east gables */ s?: number; w?: number; e?: number
  /** gables or south wall in brick */ brick?: string; r?: number; nTo?: number
}

function build(hi: boolean) {
  const zinc = new Part(), roof = new Part(), brick = new Part(), win = new Part(), glass = new Part(), green = new Part()
  const SEG = hi ? 8 : 4

  /** A small ridge along rows of three points (left foot, crest, right foot), smooth so that it stays cheap. */
  const rib = (p: Part, rows: V3[][], nl: V3, nm: V3[], nr: V3) => {
    for (let i = 0; i + 1 < rows.length; i++) {
      const [a, b, c] = rows[i], [A, B, C] = rows[i + 1], m = nm[i], M = nm[i + 1]
      p.tri(a, b, B, undefined, undefined, undefined, [nl, m, M]); p.tri(a, B, A, undefined, undefined, undefined, [nl, M, nl])
      p.tri(b, c, C, undefined, undefined, undefined, [m, nr, nr]); p.tri(b, C, B, undefined, undefined, undefined, [m, nr, M])
    }
  }
  const dir = (f: Surf, s: number, t: number, d: number): V3 => { const o = f(0, 0, 0), q = f(s, t, d); return [q[0] - o[0], q[1] - o[1], q[2] - o[2]] }
  /** A standing seam from (s, t0) to (s, t1). */
  const seam = (p: Part, f: Surf, s: number, t0: number, t1: number, w = 0.045, d = 0.07) => {
    const row = (t: number) => [f(s - w, t, 0), f(s, t, d), f(s + w, t, 0)], n = dir(f, 0, 0, 1), k = 0.75, q = Math.sqrt(1 - k * k)
    const nl = dir(f, -k, 0, q), nr = dir(f, k, 0, q)
    rib(p, [row(t0), row(t1)], nl, [n, n], nr)
    const [a, b, c] = row(t0); p.pos.push(...[a, c, b].flatMap((v) => [v[0], v[2], -v[1]])); p.nrm.push(...[nl, nr, n].flatMap((v) => [v[0], v[2], -v[1]])); p.uv.push(0, 0, 0, 0, 0, 0) // its foot
  }
  /** Seams across a wall, clear of the openings given as [s0, s1, t0, t1]. */
  const seams = (f: Surf, s0: number, s1: number, t0: number, t1: number | ((s: number) => number), holes: number[][] = [], step = 1.25) => {
    if (!hi) return
    const n = Math.max(1, Math.round((s1 - s0) / step))
    for (let i = 1; i < n; i++) {
      const s = s0 + ((s1 - s0) * i) / n, top = (typeof t1 === 'number' ? t1 : t1(s)) - 0.05
      let from = t0 + 0.02
      for (const [, , a, b] of holes.filter((h) => s > h[0] - 0.2 && s < h[1] + 0.2).sort((a, b) => a[2] - b[2])) { if (a - 0.15 - from > 0.3) seam(zinc, f, s, from, a - 0.15); from = Math.max(from, b + 0.15) }
      if (top - from > 0.3) seam(zinc, f, s, from, top)
    }
  }
  /** A zinc wall with its seams. */
  const sheet = (f: Surf, s0: number, s1: number, t0: number, t1: number, holes: number[][] = []) => { rect(zinc, f, s0, s1, t0, t1); seams(f, s0, s1, t0, t1, holes) }
  /** A window: a raised frame with bars, the pane set back in it. nx, ny = panes. */
  function pane(f: Surf, s0: number, s1: number, t0: number, t1: number, nx: number, ny = 1, p = win, frame = roof, D = 0.19) {
    if (!hi) { bar(p, f, s0, s1, t0, t1, 0, 0.1); return }
    const w = 0.09
    rect(p, f, s0, s1, t0, t1, 0.08)
    for (const [a, b, c, d] of [[s0 - w, s0, t0 - w, t1 + w], [s1, s1 + w, t0 - w, t1 + w]]) bar(frame, f, a, b, c, d, 0, D)
    for (const [c, d] of [[t0 - w, t0], [t1, t1 + w]]) bar(frame, f, s0, s1, c, d, 0, D, 'lr')
    for (let i = 1; i < nx; i++) { const s = s0 + ((s1 - s0) * i) / nx; bar(frame, f, s - 0.045, s + 0.045, t0, t1, 0.08, D - 0.03, 'bt') }
    for (let i = 1; i < ny; i++) { const t = t0 + ((t1 - t0) * i) / ny; bar(frame, f, s0, s1, t - 0.04, t + 0.04, 0.08, D - 0.045, 'lr') }
  }
  /** A glazed wall: panes from edge to edge, with bars standing on it. */
  function glazed(f: Surf, s0: number, s1: number, t0: number, t1: number, step: number, rows: number[] = [], p = win, frame = roof) {
    rect(p, f, s0, s1, t0, t1)
    const n = Math.max(1, Math.round((s1 - s0) / (hi ? step : step * 2.5)))
    if (!hi) { if (t1 - t0 > 3 && n > 1) for (let i = 1; i < n; i++) { const s = s0 + ((s1 - s0) * i) / n; bar(frame, f, s - 0.11, s + 0.11, t0, t1, 0, 0.12, 'bt') } return }
    for (let i = 0; i <= n; i++) { const s = Math.min(s1 - 0.05, Math.max(s0 + 0.05, s0 + ((s1 - s0) * i) / n)); bar(frame, f, s - 0.05, s + 0.05, t0, t1, 0, 0.12, 'bt') }
    for (const t of [...(t0 === 10 ? [] : [t0 === PLAZA ? t0 + 0.5 : t0 + 0.06]), ...rows, t1 - 0.06]) bar(frame, f, s0, s1, t - 0.05, t + 0.05, 0, 0.1, 'lr')
  }
  /** Any box, closed but for its underside. */
  const box = (p: Part, x0: number, x1: number, y0: number, y1: number, z0: number, z1: number, under = false) => {
    rect(p, south(y0), x0, x1, z0, z1); rect(p, north(y1), -x1, -x0, z0, z1); rect(p, east(x1), y0, y1, z0, z1); rect(p, west(x0), -y1, -y0, z0, z1)
    rect(p, flat(z1), x0, x1, y0, y1); if (under) down(p, x0, x1, y0, y1, z0)
  }
  const top = (p: Part, x0: number, x1: number, y0: number, y1: number, z: number) => rect(p, flat(z), x0, x1, y0, y1)
  function down(p: Part, x0: number, x1: number, y0: number, y1: number, z: number) { p.quad([x0, y1, z], [x1, y1, z], [x1, y0, z], [x0, y0, z]) }
  const column = (x: number, y: number, z1: number, r = 0.42) => {
    const n = hi ? 14 : 6
    for (let i = 0; i < n; i++) {
      const a = (2 * Math.PI * i) / n, b = (2 * Math.PI * (i + 1)) / n, A: V3 = [Math.cos(a), Math.sin(a), 0], B: V3 = [Math.cos(b), Math.sin(b), 0]
      const v = (q: V3, z: number): V3 => [x + r * q[0], y + r * q[1], z]
      roof.tri(v(A, F), v(B, F), v(B, z1), undefined, undefined, undefined, [A, B, B]); roof.tri(v(A, F), v(B, z1), v(A, z1), undefined, undefined, undefined, [A, B, A])
    }
  }

  // ================ the sheds
  const all: Shed[] = [], shed = (c: Shed) => { all.push(c) }
  function draw(c: Shed) {
    const R = c.r ?? RAD, run = 1.95, ys = c.y - R, zs = c.h - R, wallN = c.light === null
    // the gutter runs on until it meets the round of the shed to the north
    const next = all.filter((o) => o !== c && Math.abs(o.y - c.y - PITCH) < 0.5 && o.x0 < c.x1 - 0.1 && o.x1 > c.x0 + 0.1)
    const ext = Math.max(0, ...next.map((o) => { const q = Math.max(0, (c.g ?? zs) - (o.h - (o.r ?? RAD))), r = o.r ?? RAD; return o.y - r + r - Math.sqrt(Math.max(0, r * r - q * q)) - (ys + PITCH) }))
    const y1 = c.nTo ?? ys + PITCH + (ext > 0.01 ? ext + 0.12 : 0)
    const arc = Array.from({ length: SEG + 1 }, (_, i) => { const a = (Math.PI / 2) * (i / SEG); return { y: c.y - R * Math.cos(a), z: zs + R * Math.sin(a), n: [0, -Math.cos(a), Math.sin(a)] as V3 } })
    // the quarter round
    for (let i = 0; i < SEG; i++) {
      const a = arc[i], b = arc[i + 1]
      const A: V3 = [c.x0, a.y, a.z], B: V3 = [c.x1, a.y, a.z], C: V3 = [c.x1, b.y, b.z], D: V3 = [c.x0, b.y, b.z]
      roof.tri(A, B, C, undefined, undefined, undefined, [a.n, a.n, b.n]); roof.tri(A, C, D, undefined, undefined, undefined, [a.n, b.n, b.n])
    }
    if (hi) { // standing seams over it
      const n = Math.max(2, Math.round((c.x1 - c.x0) / 1.9)), m = 4, w = 0.05
      const at = (a: number, x: number, d: number): V3 => [x, c.y - (R + d) * Math.cos(a), zs + (R + d) * Math.sin(a)]
      for (let k = 1; k < n; k++) {
        const x = c.x0 + ((c.x1 - c.x0) * k) / n, A = Array.from({ length: m + 1 }, (_, i) => (Math.PI / 2) * (i / m))
        rib(roof, A.map((a) => [at(a, x - w, -0.06), at(a, x, 0.09), at(a, x + w, -0.06)]), [-0.8, -0.42, 0.42], A.map((a) => [0, -Math.cos(a), Math.sin(a)]), [0.8, -0.42, 0.42])
        roof.tri(at(A[m], x + 0.6 * w, 0), at(A[m], x - 0.6 * w, 0), at(A[m], x, 0.09)) // its end on the crest
      }
    }
    if (c.s !== undefined && c.s < zs) c.brick?.includes('s') ? rect(brick, south(ys), c.x0, c.x1, c.s, zs) : sheet(south(ys), c.x0, c.x1, c.s, zs)
    const g = c.g ?? zs
    // the north side
    if (wallN) { if (c.n !== undefined) rect(zinc, north(c.y), -c.x1, -c.x0, c.n, c.h) }
    else {
      const L = Math.hypot(run, c.h - g), vy = run / L, vz = (c.h - g) / L
      const f: Surf = (s, t, d) => [-s, c.y + run - t * vy + d * vz, g + t * vz + d * vy]
      const [a, b] = c.light ?? [c.x0 + 3.4, c.x1 - 3.4], cap = 0.5
      rect(roof, f, -c.x1, -c.x0, L - cap, L); rect(roof, f, -c.x1, -b, 0, L - cap); rect(roof, f, -a, -c.x0, 0, L - cap)
      if (b > a) {
        rect(glass, f, -b, -a, 0, L - cap)
        if (hi) {
          const n = Math.round((b - a) / 1.3)
          for (let i = 0; i <= n; i++) seam(roof, f, -b + ((b - a) * i) / n, 0, L - cap, 0.05, 0.12)
          bar(roof, f, -b - 0.05, -a + 0.05, L - cap - 0.02, L - cap + 0.1, 0, 0.16) // the ledge over the light
        }
      }
      rect(roof, flat(g), c.x0, c.x1, c.y + run, y1)
    }
    // gables
    const line: P2[] = [...arc.map((p) => [p.y, p.z] as P2), ...(wallN ? [] : [[c.y + run, g], [y1, g]] as P2[])]
    const gable = (side: 'w' | 'e', x: number, z0: number) => {
      const p = c.brick?.includes(side) ? brick : zinc, last = line[line.length - 1][0]
      z0 = Math.min(z0, (wallN ? zs : Math.min(g, zs)) - 0.05)
      const q: P2[] = [[ys, z0], [last, z0], ...[...line].reverse()]
      if (side === 'e') poly(p, east(x), q); else poly(p, west(x), q.map(([y, z]) => [-y, z] as P2).reverse())
      if (!hi) return
      const f: Surf = side === 'e' ? east(x) : (s, t, d) => [x - d, s, t] // s = y on both sides
      const Q = (a: V3, b: V3, c: V3, d: V3) => (side === 'e' ? roof.quad(a, b, c, d) : roof.quad(d, c, b, a))
      // the metal edge along the outline
      const D = 0.1, W = 0.2, N = line.slice(1).map((b, i) => { const a = line[i], l = len2(a, b) || 1; return [(b[1] - a[1]) / l, -(b[0] - a[0]) / l] as P2 })
      const inn = line.map((a, i) => { const m = N[Math.max(0, i - 1)], k = N[Math.min(N.length - 1, i)], h = Math.max(0.35, 1 + m[0] * k[0] + m[1] * k[1]); return [a[0] + ((m[0] + k[0]) * W) / h, a[1] + ((m[1] + k[1]) * W) / h] as P2 })
      for (let i = 0; i + 1 < line.length; i++) {
        const a = line[i], b = line[i + 1], A = inn[i], B = inn[i + 1]
        Q(f(A[0], A[1], D), f(B[0], B[1], D), f(b[0], b[1], D), f(a[0], a[1], D))
        Q(f(A[0], A[1], 0), f(B[0], B[1], 0), f(B[0], B[1], D), f(A[0], A[1], D))
        Q(f(a[0], a[1], D), f(b[0], b[1], D), f(b[0], b[1], 0), f(a[0], a[1], 0))
      }
      if (p !== zinc) return
      const z = (y: number) => { for (let i = 0; i + 1 < line.length; i++) if (y <= line[i + 1][0] + 1e-9) { const [a, b] = [line[i], line[i + 1]]; return a[1] + ((b[1] - a[1]) * (y - a[0])) / (b[0] - a[0] || 1) } return line[line.length - 1][1] }
      const n = Math.round((last - ys) / 1.25), hem = z0
      const fs: Surf = side === 'e' ? f : (s, t, d) => [x - d, -s, t]
      for (let i = 1; i < n; i++) { const y = ys + ((last - ys) * i) / n, t = Math.min(z(y - 0.05), z(y + 0.05)) - 0.32; if (t - hem > 0.5) seam(zinc, fs, side === 'e' ? y : -y, hem + 0.02, t) }
    }
    if (c.w !== undefined) gable('w', c.x0, c.w)
    if (c.e !== undefined) gable('e', c.x1, c.e)
  }
  /** A sloping light in front of a ridge, over an upright front: from (y, z) at the wall to (yf, zf). */
  function leanTo(x0: number, x1: number, y: number, z: number, yf: number, zf: number, z0: number, front: (f: Surf) => void, ends = zinc) {
    const L = Math.hypot(yf - y, z - zf), vy = (yf - y) / L, vz = (z - zf) / L
    const f: Surf = (s, t, d) => [-s, yf - t * vy + d * vz, zf + t * vz + d * vy]
    rect(glass, f, -x1, -x0, 0, L)
    if (hi) { const n = Math.round((x1 - x0) / 1.1); for (let i = 0; i <= n; i++) seam(roof, f, Math.max(-x1 + 0.06, Math.min(-x0 - 0.06, -x1 + ((x1 - x0) * i) / n)), 0, L, 0.06, 0.13); bar(roof, f, -x1, -x0, -0.02, 0.1, 0, 0.15) }
    for (const [s, x] of [[1, x1], [-1, x0]]) {
      const q: P2[] = [[y, z0], [yf, z0], [yf, zf], [y, z]]
      if (s > 0) poly(ends, east(x), q); else poly(ends, west(x), q.map(([a, b]) => [-a, b] as P2).reverse())
    }
    front(north(yf)); down(zinc, x0, x1, y, yf, z0)
  }

  const Y = (k: number) => 33.4 - PITCH * k
  // ---- A: the north-west wing over the plaza
  shed({ x0: -45.6, x1: -9.5, y: Y(0), h: 21.6, light: null, w: HEM, e: HEM, s: 19.7 })
  const w0 = [38.2, 44.2, 18.2, 20.3]; sheet(north(Y(0)), 9.5, 18.5, HEM, 21.6); sheet(north(Y(0)), 36.6, 45.6, HEM, 21.6, [w0]); pane(north(Y(0)), w0[0], w0[1], w0[2], w0[3], 5)
  rect(zinc, north(Y(0)), 18.5, 36.6, 21.2, 21.6)
  leanTo(-36.6, -18.5, Y(0), 21.2, 35.2, 18.9, HEM, (f) => sheet(f, 18.5, 36.6, HEM, 18.9))
  shed({ x0: -61.6, x1: -45.6, y: Y(1), h: 22.8, light: null, w: HEM, s: 20.7 })
  sheet(north(Y(1)), 58, 61.6, HEM, 22.8); rect(zinc, north(Y(1)), 45.6, 58, 22.3, 22.8)
  leanTo(-58, -45.6, Y(1), 22.3, 29.9, 20, HEM, (f) => sheet(f, 45.6, 58, HEM, 20, [[45, 58.4, HEM, 16]]))
  shed({ x0: -45.6, x1: -9.5, y: Y(1), h: 22.8, g: 19.8, light: [-36.6, -13], w: HEM, e: HEM, s: 20.7 })
  shed({ x0: -74.2, x1: -61.6, y: Y(2), h: 24, light: null, w: HEM, s: 21 })
  sheet(north(Y(2)), 70.6, 74.2, HEM, 24); rect(zinc, north(Y(2)), 61.6, 70.6, 23.5, 24)
  leanTo(-70.6, -61.6, Y(2), 23.5, 24.45, 20.2, HEM, (f) => sheet(f, 61.6, 70.6, HEM, 20.2))
  shed({ x0: -61.6, x1: -10.3, y: Y(2), h: 24, g: 20.85, light: [-58, -14], w: HEM, s: 21, e: 20.8 })
  shed({ x0: -10.3, x1: -0.5, y: Y(2), h: 24, light: null, n: undefined, e: HEM, s: 21 }); sheet(north(Y(2)), 0.5, 10.3, HEM, 24)
  shed({ x0: -74.2, x1: -40.8, y: Y(3), h: 24, g: 21.3, light: [-72.5, -44], w: HEM, s: 20.6 })
  shed({ x0: -40.8, x1: -0.5, y: Y(3), h: 25.35, g: 22.2, light: [-36.6, -3.5], w: 21, e: HEM, s: 21.7 })
  // ends of the lights: tall panes looking west
  for (const [x, a, b, z] of [[-36.6, 33.75, 34.85, 18.7], [-58, 28.35, 29.55, 19.7], [-70.6, 22.95, 24.1, 19.9]]) pane(west(x), -b, -a, 14.8, z, 1, 2)
  // links between the gables, set back, with windows
  rect(roof, flat(21.3), -1.2, -0.5, Y(4), Y(3) - RAD); down(zinc, -1.2, -0.5, Y(4), Y(3) - RAD, 21.1); rect(roof, east(-0.5), Y(4), Y(3) - RAD, 21.1, 21.3); sheet(east(-1.2), Y(4), Y(3) - RAD, HEM, 22.1, [[12.3, 13.9, 15.4, 20]]); for (const z of [15.4, 18.6]) pane(east(-1.2), 12.4, 13.8, z, z + 1.3, 2)
  rect(zinc, south(Y(1) - RAD), -10.3, -9.5, HEM, 20.7); rect(zinc, south(Y(3) - RAD), -1.2, -0.5, HEM, 21.7) // sides of the gables beside the links
  sheet(east(-10.3), Y(2), Y(1) - RAD, HEM, 20.85); pane(east(-10.3), Y(2) + 0.35, Y(1) - RAD - 0.35, 15.3, 19.4, 2, 1)
  top(roof, -40.8, -1.2, Y(4), Y(3) - RAD + 0.01, 22.1); rect(zinc, west(-40.8), -Y(3) + RAD - 0.01, -Y(4), 20.8, 22.1) // gutter to the main block
  // under it: recessed ground floor, columns, soffit
  const under: [number, number, number, number][] = [[-45.6, -9.5, 25.05, 33.4], [-61.6, -45.6, 22.65, Y(1)], [-74.2, -0.5, 14.3, 22.65], [-10.3, -1.2, 11.9, 14.3]]
  for (const [x0, x1, y0, y1] of under) down(zinc, x0, x1, y0, y1, HEM)
  down(zinc, -45.6, -10.3, 22.65, 25.05, HEM)
  const bw = north(21.8)
  rect(brick, bw, 58, 73.3, F, HEM); for (const s of [60, 63.2, 66.4, 69.6]) { pane(bw, s, s + 1.9, 10.7, 13, 2); if (hi) bar(roof, bw, s - 0.2, s + 2.1, 13.12, 13.55, 0, 0.12) }
  sheet(south(Y(3) - RAD), -74.2, -72.5, HEM, 20.7); rect(brick, south(14.3), -73.3, -72.5, F, HEM)
  rect(brick, west(-73.3), -21.8, -14.3, F, HEM)
  rect(brick, west(-58), -26.9, -21.8, F, HEM)
  rect(brick, north(26.9), 37, 58, F, PLAZA); glazed(north(26.9), 37, 58, PLAZA, HEM, 1.5)
  rect(brick, west(-37), -30.6, -26.9, F, HEM)
  rect(brick, north(30.6), 11.5, 37, F, PLAZA); rect(brick, north(30.6), 29.5, 37, PLAZA, HEM); glazed(north(30.6), 11.5, 29.5, PLAZA, HEM, 1.5)
  rect(brick, east(-11.5), 21.4, 30.6, F, PLAZA); glazed(east(-11.5), 21.4, 30.6, PLAZA, HEM, 1.5)
  rect(brick, north(21.4), 3, 11.5, F, PLAZA); glazed(north(21.4), 3, 11.5, PLAZA, HEM, 1.4) // set back behind the gables
  rect(brick, east(-3), 11, 21.4, F, PLAZA); glazed(east(-3), 11, 21.4, PLAZA, HEM, 1.5)
  for (const [x, y] of [[-56.6, 28.6], [-46.6, 28.6], [-37.6, 32.9], [-28, 33.4], [-19.5, 33.4], [-10.6, 32.4], [-10.6, 26], [-1.6, 21.6], [-1.6, 15.2]]) column(x, y, HEM)

  // letters on the lean-to of the second shed and on the south shed
  const G = 1.32
  const sign = (f: Surf, s0: number, t0: number, H: number) => {
    const n = hi ? 5 : 2, place = (u: number, v: number, d: number) => f(s0 + u * H, t0 + v * H, d)
    const text = 'MUSEUM LUDWI', adv: Record<string, number> = { M: 0.7, U: 0.54, S: 0.5, E: 0.44, ' ': 0.26, L: 0.42, D: 0.54, W: 0.92, I: 0.17 }
    lettering(roof, text, n, 0.24, place)
    const u = [...text].reduce((q, c) => q + adv[c] + 0.085, 0), at: Surf = (s, t, d) => place(u + s, t, d)
    lettering(roof, 'C', n, 0.24, (a, b, d) => place(u + a, b, d)); bar(roof, at, 0.29, 0.53, 0.36, 0.52, 0, 0.24); bar(roof, at, 0.36, 0.53, 0.08, 0.42, 0, 0.24)
    return u + 0.53
  }
  if (hi) sign(north(29.9), 45.95, 14.5, G + 0.18)

  // ---- B: the court, its offices to the west and the south shed over the entrance
  const TER = 21.8, HL = 12.5 // the terrace; the hem of the south shed at its low west end
  shed({ x0: -66.3, x1: -40, y: 11.9, h: 24.1, g: 20.9, light: [-61.8, -41.4], s: 23, w: 20.9, e: 20.8 })
  top(brick, -58, -40, -13.2, 7.7, TER)
  top(green, -65, -58, -10, 10.1, 23.45); top(green, -58, -42, 7.7, 10.1, 23.45); top(roof, -42, -40, 7.7, 9.1, TER); rect(zinc, east(-42), 7.7, 10.1, TER, 23.45)
  top(brick, -59.3, -58, -13.2, -10, TER); rect(zinc, south(-10), -59.3, -58, TER, 23.45)
  sheet(east(-58), -10, 7.7, TER, 23.45); sheet(south(7.7), -58, -42, TER, 23.45)
  for (const [f, a, b] of [[east(-58), -9.8, 7.5], [south(7.7), -57.8, -42.2]] as [Surf, number, number][]) bar(roof, f, a, b, 23.35, 23.65, -0.3, 0.18, '', 'k') // rim of the planters
  const FIN = 23.55, GAP = 21.85
  box(roof, -66.4, -65, -9.8, 10.1, GAP, FIN)
  for (const y0 of [5.2, -0.15, -5.5, -10.95]) {
    const y1 = y0 + 3, x = -77.5
    rect(zinc, south(y0), x, -66.4, 13.4, FIN); rect(zinc, north(y1), 66.4, -x, 13.4, FIN); rect(zinc, west(x), -y1, -y0, 13.4, FIN); down(zinc, x, -76.4, y0, y1, 13.4)
    top(roof, x, -66.4, y0, y1, FIN)
    if (hi) for (const [a, b] of [[y0, y0 + 0.55], [y1 - 0.55, y1]]) bar(zinc, flat(FIN), x, -66.4, a, b, 0, 0.14)
    if (hi) bar(zinc, flat(FIN), x, x + 0.6, y0 + 0.55, y1 - 0.55, 0, 0.14, 'bt')
    pane(west(x), -y1 + 0.25, -y0 - 0.25, 18.6, 22.7, 3, 2); pane(west(x), -y1 + 0.25, -y0 - 0.25, 14.5, 17.6, 3, 2)
    pane(south(y0), x + 0.2, x + 0.82, 14.5, 22.7, 1, 4); pane(north(y1), -x - 0.82, -x - 0.2, 14.5, 22.7, 1, 4)
  }
  const bay = [[-12.7, -10.95], [-7.95, -5.5], [-2.5, -0.15], [2.85, 5.2], [8.2, 10]] as P2[]
  for (const [a, b] of bay) { rect(brick, west(-76.4), -b, -a, F, GAP); top(roof, -76.4, -66.4, a, b, GAP); if (hi) bar(zinc, west(-76.4), b === 10 ? -10.08 : -b, a === -12.7 ? 12.78 : -a, GAP - 0.25, GAP + 0.12, -0.35, 0.1, '', 'k') }
  for (const [y0] of [[5.2], [-0.15], [-5.5], [-10.95]]) rect(brick, west(-76.4), -y0 - 3, -y0, F, 13.4)
  for (const [a, b] of bay.slice(1, 4)) for (const z of [11, 14.9, 18.3]) pane(west(-76.4), -b + 0.45, -a - 0.45, z, z + 2.2, 1)
  rect(brick, north(10), 72.5, 76.4, F, GAP); rect(brick, south(-12.7), -76.4, -75, F, GAP)
  sheet(west(-72.5), -14.3, -10, HEM, GAP + 0.1, [[-14, -10.3, 14.9, 21]]); rect(brick, west(-72.5), -14.3, -10, F, HEM); top(roof, -72.5, -66.3, 10, 14.55, GAP); top(roof, -66.4, -66.3, 9, 10, GAP)
  for (const z of [15, 18.6]) pane(west(-72.5), -13.7, -10.6, z, z + 2, 3)
  rect(zinc, east(-66.3), 11.9, 14.55, 20.8, GAP)
  // the barrel over the offices, flat roofs beside it
  shed({ x0: -71, x1: -59.3, y: -9.8, h: 24.2, r: 3.4, light: null, n: GAP, w: 20.7, e: 20.7, s: 20.7 })
  top(roof, -71, -58.4, -17, -13.2, 21.6); top(roof, -71, -59.3, -13.2, -12.95, 21.6); top(roof, -76.4, -71, -12.7, -10.95, GAP); rect(zinc, south(-12.7), -75, -71, 19.7, GAP); top(roof, -75, -71, -17, -12.7, 19.7); rect(zinc, west(-71), 12.7, 17, 19.7, 21.6)
  if (hi) for (const x of [-64.2, -62.2]) bar(roof, flat(21.6), x, x + 1.3, -16.4, -14.5, 0, 0.35)
  rect(zinc, west(-75), 12.7, 17, HEM, 19.7); pane(west(-75), 13.1, 16.6, 15, 18.9, 3, 2); rect(brick, west(-75), 12.7, 17, F, HEM); rect(brick, west(-75), 17, 19.2, F, HL)
  shed({ x0: -75, x1: -58.4, y: -17, h: 21.95, light: null, w: HL, n: undefined }); rect(zinc, north(-17), 58.4, 75, 19.6, 21.95)
  shed({ x0: -58.4, x1: -40, y: -17, h: 21.95, g: 19.2, light: [-57.2, -41.6], nTo: -14, w: 19.1 })
  box(zinc, -58.4, -40, -14, -13.2, 19.1, 22.35); rect(zinc, east(-58.4), -17, -14, 19, 21.6)
  const steps: [number, number, number][] = [[-75, -60.6, HL], [-60.6, -58.9, 12.95], [-58.9, -57.2, 13.4], [-57.2, -55.5, 13.8], [-55.5, -40, HEM]], S = south(-17 - RAD)
  const w1 = [-58.6, -55.8, 15.2, 18.55]
  steps.forEach(([x0, x1, z], i) => {
    rect(zinc, S, x0, x1, z, 19); down(zinc, x0, x1, -17 - RAD, -17, z)
    if (i) { rect(zinc, east(x0), -17 - RAD, -17, steps[i - 1][2], z) }
  })
  if (hi) { const n = 37; for (let i = 1; i < n; i++) { const x = -75 + (35 * i) / n, z = steps.find((q) => x <= q[1])![2]; if (x > w1[0] - 0.2 && x < w1[1] + 0.2) { seam(zinc, S, x, z + 0.02, w1[2] - 0.15); continue } const l = x > -52.4 && x < -40.7 ? 16.15 : z + 0.02; seam(zinc, S, x, l, 18.98) } }
  pane(S, w1[0], w1[1], w1[2], w1[3], 2, 2)
  if (hi) sign(S, -51.9, 14.5, 1.38)
  const bs = south(-19.2)
  rect(brick, bs, -75, -52.4, F, HL + 0.05); rect(brick, bs, -60.6, -52.4, HL + 0.05, HEM); pane(bs, -60.4, -55.9, PLAZA, 12.35, 4)
  if (hi) bar(roof, bs, -75, -61, PLAZA - 0.4, PLAZA + 0.35, 0, 0.35)
  rect(brick, east(-52.4), -19.2, -17.6, F, HEM); rect(brick, south(-17.6), -52.4, -40, F, PLAZA); glazed(south(-17.6), -52.4, -40, PLAZA, HEM, 1.55); column(-46, -18.7, HEM)

  // ---- C: the brick block
  for (let k = 4; k <= 10; k++) shed({
    x0: -40, x1: -18.7, y: Y(k), h: 29.25, g: 26.2, light: k === 4 ? null : [-36.5, -20.8], n: 22, w: F, e: k < 6 ? 25 : undefined, s: k === 10 ? F : 26, brick: 'ws',
  })
  if (hi) { // corbelled courses under the eaves, headers in rows on the south wall
    const f = south(Y(10) - RAD); bar(brick, f, -40, -18.7, 25.75, 26, 0, 0.12); bar(brick, f, -40, -18.7, 26, 26.25, 0, 0.22)
    for (let i = 0; i < 15; i++) { const x = -39.3 + i * 1.42; if (x < -37.2 || x > -24.6) continue; seam(brick, f, x, 21.9, 25.6, 0.1, 0.06) }
    for (const x of [-39.6, -38.9, -38.2, -37.5]) seam(brick, f, x, PLAZA + 0.1, 25.6, 0.1, 0.06)
  }
  leanTo(-36.6, -18.7, Y(4), 28.4, 13.45, 26.7, 22.1, (f) => glazed(f, 18.7, 36.6, 22.1, 26.7, 1.3, [24.4], glass))
  { // the arched door to the court, the frame of the projection wall
    const f: Surf = (s, t, d) => [-40 - d, s, t], c = Y(8) - 0.05, D = 0.09
    const o = (g: number): P2[] => { const r = 1.35 + g, q: P2[] = [[c - r, TER]]; const zc = 26.4; const n = hi ? 7 : 4; for (let i = 0; i <= n; i++) { const a = (Math.PI / 2) * (i / n); q.push([c - r * Math.cos(a), zc + r * 1.35 * Math.sin(a)]) } q.push([c + r, zc], [c + r, TER]); return q }
    const a = o(0), b = o(0.16), west1: Surf = (s, t, d) => f(-s, t, d)
    poly(win, west1, a.map(([y, z]) => [-y, z] as P2), hi ? 0.07 : 0.1)
    if (hi) {
      for (let i = 0; i + 1 < a.length; i++) {
        const [p, q, P, Q] = [a[i], a[i + 1], b[i], b[i + 1]], H = 0.2
        roof.quad(f(p[0], p[1], H), f(P[0], P[1], H), f(Q[0], Q[1], H), f(q[0], q[1], H)); roof.quad(f(P[0], P[1], H), f(P[0], P[1], 0), f(Q[0], Q[1], 0), f(Q[0], Q[1], H)); roof.quad(f(p[0], p[1], 0), f(p[0], p[1], H), f(q[0], q[1], H), f(q[0], q[1], 0))
      }
      bar(roof, west1, -c - 1.35, -c + 1.35, 24.1, 24.25, 0.07, 0.17, 'lr'); bar(roof, west1, -c - 1.35, -c + 1.35, 26.3, 26.4, 0.07, 0.16, 'lr')
      for (const s of [-0.45, 0.45]) bar(roof, west1, -c + s - 0.05, -c + s + 0.05, TER, 24.1, 0.07, 0.16, 'bt')
      const y0 = -6.2, y1 = 2.4, z0 = 22.7, z1 = 26.4
      for (const [p, q, r, s] of [[-y1, -y0, z0, z0 + 0.12], [-y1, -y0, z1 - 0.12, z1], [-y1, -y1 + 0.12, z0 + 0.12, z1 - 0.12], [-y0 - 0.12, -y0, z0 + 0.12, z1 - 0.12], [-(y0 + y1) / 2 - 0.06, -(y0 + y1) / 2 + 0.06, z0 + 0.12, z1 - 0.12]]) bar(roof, west1, p, q, r, s, 0, D)
    }
  }

  // ---- E, F: the middle and the river blocks
  const EH = 16.5 // underside over the glass hall
  const eN = [[1, 3.6, 24.1, 25.7], [-9.2, 0.2, 24.1, 25.7]]
  shed({ x0: -14.7, x1: 10.4, y: Y(4), h: 26.6, light: null, e: EH, s: 25 - 0.4 }); sheet(north(Y(4)), -10.4, 1.2, EH, 26.6, eN); rect(zinc, north(Y(4)), 1.2, 14.7, 22, 26.6)
  pane(north(Y(4)), 0, 1.1, 24.1, 25.7, 1); pane(north(Y(4)), -4, -0.8, 24.1, 25.7, 4); pane(north(Y(4)), -9.6, -4.8, 24.1, 25.7, 6)
  shed({ x0: -14.7, x1: 10.4, y: Y(5), h: 28, g: 24.8, light: [-14.4, 3], e: EH, s: EH })
  shed({ x0: -18.7, x1: 6.9, y: Y(6), h: 29.25, g: 26.2, light: [-15, 3.2], e: 19.6, s: 26 })
  box(zinc, 6.9, 9.6, Y(7) - 0.2, Y(5) - RAD, EH, 19.6, true); rect(zinc, north(-1.86), -9, -6.9, 19.6, 27.6); pane(east(6.9), -1.6, 3, 19.75, 21.1, 3)
  shed({ x0: -18.7, x1: 9, y: Y(7), h: 30.6, g: 26.3, light: [-15, 6.8], w: 25.9, s: 27.4, e: 19.6 })
  shed({ x0: 9, x1: 28.4, y: Y(7), h: 30.6, light: null, e: EH, s: 27.4 }); rect(zinc, north(Y(7)), -25, -9, 30, 30.6); sheet(north(Y(7)), -28.4, -25, EH, 30.6)
  leanTo(9, 25, Y(7), 30, -2.7, 27.9, EH, (f) => { sheet(f, -25, -9, EH, 19.3); glazed(f, -25, -9, 19.3, 27.9, 1.15, [22.1, 25], win) })
  pane(east(25), -4.05, -2.95, 19.5, 27.5, 1, 3)
  shed({ x0: -18.7, x1: 28.4, y: Y(8), h: 31.8, g: 27.5, light: [-15, 24.8], w: 25.9, e: F, s: 28.7 })
  shed({ x0: -18.7, x1: 28.4, y: Y(9), h: 31.8, g: 28.7, light: [-15, 24.8], w: 25.9, e: 25, s: 28.7 })
  shed({ x0: -18.7, x1: 28.4, y: Y(10), h: 31.95, g: 28.7, light: [-13.5, 24.8], w: 25.9, e: 26, s: 27.4 })
  shed({ x0: 28.4, x1: 50, y: Y(8), h: 27.9, light: null, e: F, s: 24.8 }); rect(zinc, north(Y(8)), -50, -28.4, 27.3, 27.9)
  leanTo(28.4, 50, Y(8), 27.3, -7.7, 25.4, F, (f) => {
    sheet(f, -50, -28.4, 18.7, 25.4); glazed(f, -50, -29.6, 13.6, 18.7, 1.2, [15.8]); rect(zinc, f, -29.6, -28.4, F, 18.7); sheet(f, -50, -29.6, 12.4, 13.6); rect(zinc, f, -50, -29.6, F, 10); glazed(f, -50, -29.6, 10, 12.4, 1.2)
  })
  shed({ x0: 28.4, x1: 50, y: Y(9), h: 30.6, g: 26.4, light: [28.8, 46.4], e: 19.5, s: 27.4 })
  shed({ x0: 28.4, x1: 50, y: Y(10), h: 30.5, g: 27.5, light: [28.8, 46.4], e: 22, s: 27.4 })
  shed({ x0: -14.7, x1: 50, y: Y(11), h: 30.55, g: 27.5, light: [-14.4, 46.4], e: 22, w: undefined, s: 21 })
  shed({ x0: 3.1, x1: 50, y: Y(12), h: 30.65, g: 27.6, light: [5.4, 46.4], w: 21, e: 22, s: 25 })
  shed({ x0: 3.1, x1: 50, y: Y(13), h: 28.7, g: 25.7, light: [5.4, 46.4], w: 21, e: HEM, s: HEM })
  shed({ x0: -7.5, x1: 3.1, y: Y(13), h: 28.7, light: null, n: 21, w: 21, s: HEM })
  // stair and lift heads
  const head = (y0: number, y1: number, ridges: [number, number, number][]) => ridges.forEach(([k, h, g], i) => shed({ x0: -18.7, x1: -14.7, y: Y(k), h, g, light: i ? [-18.7, -18.7] : null, w: y0, e: y1, s: h - RAD - 1.6 }))
  head(24.8, 24.4, [[4, 30.75, 27.8], [5, 30.8, 27.8]]); sheet(north(Y(4)), 14.7, 18.7, 22, 30.75); rect(zinc, south(Y(5) - RAD), -18.7, -14.7, 26, 27.9)
  head(28.4, 27, [[10, 33.7, 0], [11, 32.2, 30]]); rect(zinc, north(Y(10)), 14.7, 18.7, 31, 33.7); sheet(south(Y(11) - RAD), -18.7, -14.7, 21, 29.3); rect(zinc, west(-18.7), -Y(10) + RAD - 0.01, -Y(11) + RAD, 21, 28.4)
  if (hi) { // hoops of the roof ladders
    for (const y of [Y(8) - 3.1, Y(9) - 3.1, Y(7) - 3.1]) for (const s of [-0.3, 0.3]) bar(roof, west(-18.7), -y + s - 0.05, -y + s + 0.05, 26, 28.9, 0.1, 0.22, '', 'k')
  }

  // ---- D: zinc box and terrace over the stairs, south front
  sheet(west(-36.9), 23.35, 25.6, HEM, 21.65, [[23.3, 25.7, 15.2, 20.2]]); sheet(south(-25.6), -36.9, -24.7, HEM, 21.65, [[-37, -34.8, 15.2, 20.2]]); top(roof, -36.9, -24.7, -25.6, -23.35, 21.65); down(zinc, -36.9, -24.7, -25.6, -23.35, HEM)
  pane(west(-36.9), 23.65, 25.35, 15.3, 20.1, 1, 2); pane(south(-25.6), -36.65, -35, 15.3, 20.1, 2, 2)
  sheet(west(-24.7), 25.6, 39.555, HEM, 21.05); sheet(south(-39.555), -24.7, -7.5, HEM, 21.05); down(zinc, -24.7, 50, -39.555, -25.6, HEM); down(zinc, -24.7, -18, -25.6, -23.3, HEM)
  bar(roof, flat(21.05), -24.7, -23.9, -39.555, -23.35, 0, 0.55); bar(roof, flat(21.05), -23.9, -7.5, -39.555, -38.75, 0, 0.55, 'l')
  top(brick, -23.9, 3.1, -38.75, -23.35, 21.05)
  if (hi) for (const [f, a, b] of [[west(-24.2), 25.6, 39.2], [south(-39.1), -24.2, -7.6]] as [Surf, number, number][]) { // railing on the parapet
    const n = Math.round((b - a) / 2); for (let i = 0; i <= n; i++) { const s = a + ((b - a) * i) / n; bar(roof, f, s - 0.05, s + 0.05, 21.6, 22.35, -0.05, 0.05, 'b', 'k') }
    bar(roof, f, a, b, 22.35, 22.45, -0.05, 0.05, '', 'k'); bar(roof, f, a, b, 21.95, 22.02, -0.03, 0.03, '', 'k')
  }
  for (const x of [-33, -27.9]) column(x, -24.9, HEM, 0.5)
  const LAND = 8.6
  rect(brick, south(-23.6), -37, -21.5, F, LAND); glazed(south(-23.6), -37, -21.5, LAND, HEM, 1.1, [])
  rect(win, west(-37), 23.3, 23.6, LAND, HEM); rect(brick, west(-37), 23.3, 23.6, F, LAND)
  rect(brick, west(-21.5), 23.35, 38.5, F, HEM); pane(west(-21.5), 26, 32.6, 11.4, 13.5, 7); pane(west(-21.5), 27, 32, 8.5, 10.1, 5)
  if (hi) bar(zinc, west(-21.5), 25.6, 33, 10.4, 11.2, 0, 0.7)
  // landing, balcony and stairs to the street
  box(brick, -40, -33, -29.4, -23.35, F, PLAZA - 0.25); pane(south(-29.4), -36.8, -34.6, 5.5, 7.4, 3)
  if (hi) {
    for (const [f, a, b] of [[south(-29.3), -39.9, -33.1], [east(-33.1), -29.2, -25.8], [west(-39.9), 24, 29.2]] as [Surf, number, number][]) {
      bar(roof, f, a - 0.1, b + 0.1, PLAZA - 0.25, PLAZA + 0.1, -0.2, 0.2, '', 'k')
      const n = Math.round((b - a) / 1.3); for (let i = 0; i <= n; i++) { const s = a + ((b - a) * i) / n; bar(roof, f, s - 0.04, s + 0.04, PLAZA + 0.1, PLAZA + 1.05, -0.04, 0.04, 'b', 'k') }
      bar(roof, f, a, b, PLAZA + 1.05, PLAZA + 1.15, -0.05, 0.05, '', 'k'); bar(roof, f, a, b, PLAZA + 0.5, PLAZA + 0.57, -0.03, 0.03, '', 'k')
    }
  }
  const SF = 3.55, nS = hi ? 15 : 5, y0 = -35, y1 = -25.6
  for (let i = 0; i < nS; i++) { const a = y0 + ((y1 - y0) * i) / nS, z = SF + ((LAND - SF) * (i + 1)) / nS; box(roof, -33, -21.5, a, i === nS - 1 ? -23.35 : a + (y1 - y0) / nS, i ? SF + ((LAND - SF) * i) / nS : F, z); if (i) rect(roof, west(-33), -(i === nS - 1 ? -23.35 : a + (y1 - y0) / nS), -a, F, SF + ((LAND - SF) * i) / nS) }

  const sf = south(-38.5)
  rect(brick, sf, -21.5, 50, F, HEM); rect(brick, east(50), -38.5, -35.8, F, HEM)
  for (const [a, b] of [[-17, 1.5], [6, 24.5], [29, 46.5]] as P2[]) {
    const n = Math.round((b - a) / 1.15)
    for (const [z0, z1, w0, w1, d] of [[10.1, 11.55, 11.65, 13.95, 0.85], [5.9, 7.5, 7.6, 9.9, 0.75]]) {
      pane(sf, a + 0.2, b - 0.2, w0, w1, n)
      bar(zinc, sf, a, b, z0, z1, 0, d); seams((s, t, e) => sf(s, t, e + d), a, b, z0, z1)
    }
    if (a > -17) pane(sf, a + 0.8, b - 0.8, 3.3, 5.5, Math.round(n * 0.7))
    else { pane(sf, a + 1.4, b - 1.4, 3.35, 5.6, 10); if (hi) for (let i = 0; i < 4; i++) bar(roof, sf, a + 1.4 + i * 4, a + 1.8 + i * 4, 3.35, 5.6, 0.1, 0.3) }
  }
  // glass canopy of the concert hall, hung from the front
  { const f = plane([-13.5, -38.5, 6], 13, 5.2, 0.75); bar(glass, f, 0, 13, 0, 5.3, 0, 0.16, '', 'k')
    if (hi) { for (let i = 0; i <= 8; i++) { const s = 0.1 + (12.8 * i) / 8; bar(zinc, f, s - 0.1, s + 0.1, 0, 5.4, 0.16, 0.32, '', 'k'); rod(roof, f(s, 5.1, 0.3), [-0.5 - s, -39.25, 9.95], 0.045) } bar(zinc, f, -0.08, 13.08, 5.22, 5.5, -0.09, 0.4, '', 'k') } }
  // two glazed oriels
  for (const x of [4, 25.6]) {
    const o = south(-40.75); box(zinc, x, x + 2.7, -40.75, -39.5, 13.3, 15, true); top(roof, x, x + 2.7, -40.75, -39.5, 24.2); rect(zinc, o, x, x + 2.7, 23.8, 24.2)
    glazed(o, x, x + 2.7, 15, 23.8, 0.9, [17.9, 20.9]);
    rect(win, west(x), 39.5, 40.75, 15, 23.8); rect(win, east(x + 2.7), -40.75, -39.5, 15, 23.8); rect(zinc, west(x), 39.5, 40.75, 23.8, 24.2); rect(zinc, east(x + 2.7), -40.75, -39.5, 23.8, 24.2)
    if (hi) for (const [f, a] of [[west(x), 39.555], [east(x + 2.7), -40.75]] as [Surf, number][]) for (const z of [15, 17.85, 20.85, 23.7]) bar(roof, f, a, a + 1.2, z, z + 0.1, 0, 0.1)
  }
  /** A tilted sheet standing out to the south of the line a; s runs back from its east end, t outwards. */
  function plane(a: V3, w: number, out: number, rise: number): Surf { const l = Math.hypot(out, rise); return (s, t, d) => [a[0] + w - s, a[1] - (t * out) / l - (d * -rise) / l, a[2] + (t * rise) / l + (d * out) / l] }
  function rod(p: Part, a: V3, b: V3, r: number) {
    const d = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], l = Math.hypot(...d), u: V3 = [1, 0, 0], v: V3 = [0, -d[2] / l, d[1] / l], q = [[1, 1], [-1, 1], [-1, -1], [1, -1]]
    const at = (e: V3, i: number): V3 => [0, 1, 2].map((k) => e[k] + r * (q[i % 4][0] * u[k] + q[i % 4][1] * v[k])) as V3
    for (let i = 0; i < 4; i++) p.quad(at(a, i + 1), at(a, i), at(b, i), at(b, i + 1))
  }

  // ---- hall under E, glass with white trusses
  rect(brick, east(9.4), -3.6, 11, F, PLAZA); glazed(east(9.4), -3.6, 11, PLAZA, EH, 1.8, [12.1, 14.3]); rect(brick, north(11), -9.4, 3, F, PLAZA); glazed(north(11), -9.4, 3, PLAZA, EH, 1.8, [12.1, 14.35])
  rect(brick, north(-3.6), -25.2, -9.4, F, PLAZA); glazed(north(-3.6), -25.2, -9.4, PLAZA, EH, 1.8, [12.1, 14.3])
  sheet(north(Y(7) - 0.3), -28.4, -25.2, F, EH); rect(zinc, east(25.2), Y(7) - 0.3, -3.6, F, EH); rect(zinc, east(28.4), Y(8), Y(7) - 0.3, F, EH)
  down(zinc, 9, 28.4, Y(8), Y(7), EH); down(zinc, -3, 10.4, Y(5) - RAD, Y(4), EH); down(zinc, -0.5, 9.4, -4, 4, EH)
  rect(zinc, east(-0.5), 11, 11.9, HEM, EH); rect(zinc, north(Y(4)), 0.5, 1.2, HEM, EH); down(zinc, -3, -0.5, 11, 11.9, HEM) // step in the soffit
  const truss = (x: number, y: number) => { if (!hi) { box(roof, x - 0.15, x + 0.15, y - 0.15, y + 0.15, F, EH); return }
    for (const [a, b] of [[-0.24, -0.24], [0.24, -0.24], [0.24, 0.24], [-0.24, 0.24]]) box(roof, x + a - 0.05, x + a + 0.05, y + b - 0.05, y + b + 0.05, F, EH)
    for (let z = PLAZA + 0.9; z < EH; z += 1.1) box(roof, x - 0.29, x + 0.29, y - 0.29, y + 0.29, z, z + 0.09, true) }
  for (const x of [12.4, 16.2, 20, 23.8]) truss(x, -3.05)
  for (const [x, y] of [[9.95, -0.6], [9.95, 3.6], [9.95, 7.6], [9.95, 11.45], [5.4, 11.5], [1, 11.5]]) truss(x, y)

  // ---- G: x 50 to 71.8, its sheds half a bay to the north
  const GY = (k: number) => -12.25 - 5.4 * k, GH = 10, gx: P2 = [50.8, 68.2]
  shed({ x0: 50, x1: 71.8, y: GY(0), h: 23.15, light: null, e: F, s: 20 }); sheet(north(GY(0)), -71.8, -68, F, 23.15); rect(zinc, north(GY(0)), -68, -50, 22.7, 23.15)
  leanTo(50, 68, GY(0), 22.7, -10.7, 21, 16.9, (f) => { sheet(f, -68, -50, 16.9, 18.3); glazed(f, -68, -50, 18.3, 21, 1.1) }); sheet(north(GY(0)), -68, -50, F, 16.95)
  for (let k = 1; k <= 4; k++) shed({ x0: 50, x1: 71.8, y: GY(k), h: 25.85, g: k === 1 ? 20.2 : 22.7, light: gx, e: k === 4 ? GH : F, s: k === 4 ? GH : 22.5 })
  down(zinc, 50, 71.8, GY(4) - RAD, -34, GH)
  const gs = south(-35.9)
  rect(brick, gs, 50, 71.8, F, GH); rect(brick, east(71.8), -35.9, -34, F, GH)
  pane(gs, 53, 71, 7.95, 9.8, 16); bar(zinc, gs, 52.8, 71.2, 6.05, 7.8, 0, 0.75); seams((s, t, e) => gs(s, t, e + 0.75), 52.8, 71.2, 6.05, 7.8)
  bar(win, gs, 57, 64.5, F, 4.6, 0, 0.1); if (hi) { bar(zinc, gs, 56.6, 64.9, 4.6, 5.9, 0, 0.3); for (const x of [56.6, 64.5]) bar(brick, gs, x, x + 0.4, F, 4.6, 0, 0.3) }

  // ---- H: the low river end, its two southern sheds in brick
  const hs = [18.5, 20, 20, 19.95]
  for (let k = 9; k <= 12; k++) { const x1 = k < 11 ? 87.9 : 84.3, b = k > 10
    shed({ x0: 71.8, x1, y: Y(k), h: hs[k - 9], g: k === 10 ? 16.4 : 16.9, light: k === 9 ? null : [72.4, x1 - 3.3], e: F, s: k === 12 ? F : k === 10 ? F : 15.4, brick: b ? 'es' : '' }) }
  sheet(north(Y(9)), -87.9, -71.8, F, 18.5, [[-86.8, -74, 16.2, 17.8], [-86.5, -78, 6.6, 9.4]]); pane(north(Y(9)), -86.6, -74.4, 16.3, 17.7, 11); pane(north(Y(9)), -86.3, -83.2, 6.8, 9.2, 3); pane(north(Y(9)), -81.5, -78.4, 6.8, 9.2, 3)
  { const s = -29.35; bar(zinc, east(84.3), s, s + 1.25, F, 16.7, 0, 0.12); pane((a, b, d) => east(84.3)(a, b, d + 0.12), s + 0.2, s + 1.05, 9.6, 13.4, 1); if (hi) pane((a, b, d) => east(84.3)(a, b, d + 0.12), s + 0.2, s + 1.05, 4.6, 7.4, 1) }

  all.forEach(draw)

  const parts: { part: Part; material: MaterialSpec }[] = [
    { part: zinc, material: finish('ludwig-zinc', 0x868f94, 0.6) },
    { part: roof, material: finish('ludwig-zinc-light', 0xacb5b8, 0.6) },
    { part: brick, material: finish('ludwig-brick', 0x9b5442) },
    { part: win, material: { ...PALETTE.window, color: 0x5b6d76 } },
    { part: glass, material: { ...PALETTE.glass, color: 0x8ea9ac } },
    { part: green, material: { name: 'foliage-roof', color: 0x7a8060, roughness: 0.9 } },
  ]
  for (const { part } of parts) for (let i = 1; i < part.pos.length; i += 3) part.pos[i] -= FOOT
  return parts
}

for (const hi of [false, true]) {
  const parts = build(hi), title = 'Museum Ludwig and Kölner Philharmonie, Köln'
  const tris = parts.reduce((n, { part }) => n + part.triangles, 0), bytes = writeGlb(title, parts).length
  if (!process.env.OPEN) closeUp(parts, roomFor(tris, hi ? 38000 : 6200, bytes, hi ? 1.43e6 : 239e3))
  const out = writeGlb(title, parts), n = parts.reduce((n, { part }) => n + part.triangles, 0)
  await Bun.write(`${import.meta.dir}/../models/${ID}${hi ? '.detail' : ''}.glb`, out)
  console.log(`${hi ? 'detail' : 'low'}: ${tris} triangles, ${n} closed, ${(out.length / 1000).toFixed(0)} KB`)
}
