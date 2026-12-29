/**
 * Church of Our Saviour, Copenhagen (Vor Frelsers Kirke, Christianshavn) —
 * procedural, CC0-1.0, no textures. bun generators/copenhagen-vor-frelsers-kirke.ts
 * writes the low model and the detail model.
 *
 * Frame: built turned to the church's axis, placement bearing 44: +y is the
 * axis from the tower towards the altar (NE), +x is SE, z up, metres. Origin =
 * centre of the cross (lng 12.59426, lat 55.672912); the tower and its spire
 * stand at y = -18.95.
 *
 * Evidence
 * - OSM (ODbL): way/25607908 (outline), way/290040529 (tower, 46 m) and
 *   way/1012313806…948 (the stair mapped step by step, the globe
 *   82.5–85 m, the figure to 90 m, the roofs).
 * - Published: height 90 m, a serpentine stair on the outside of the spire
 *   that turns anticlockwise four times (en.wikipedia, "Church of Our Saviour,
 *   Copenhagen"; Wikidata Q29157).
 * - Mapterhorn terrain: 0.6 m of relief under the footprint, no podium.
 * - Commons photos (all EVIDENCE):
 *   "View south east from Rundetårn, Copenhagen 4.jpg" (Colin, CC BY-SA 4.0):
 *     the NW side, taken level from 1.5 km, so it reads as an elevation; the
 *     spire's heights and radii come from it;
 *   "The Church of Our Saviour.jpg" (Ireneusz Jerzy Borysiewicz, CC BY 4.0):
 *     the SE side from afar, the second check on the same heights;
 *   "Vor Frelsers Kirke Copenhagen.jpg" (Ib Rasmussen, public domain): the SE
 *     transept; its camera was solved against the OSM plan to read heights;
 *   "… roof.jpg", "… roof detail.jpg", "… rear.jpg", "… portal west.jpg",
 *     "… portal north.jpg" (Ib Rasmussen, public domain): roof plan, dormers,
 *     vestry, doors;
 *   "Vor Frelsers Kirke, Christianshavn (South View - 01).jpg", "(Southwest
 *     Face - 01).jpg", "(Southeast Face Detail - 01).jpg", "(… - 02).jpg"
 *     (Doyle of London, CC BY-SA 4.0, 2026): colours, bays, the west front;
 *   "I11 425 Erlöserkirchturm.jpg" (Falk2, CC BY-SA 4.0): octagon, gilding,
 *     clock, Evangelists, globe and figure close up;
 *   "Kopenhagen Vor Frelsers Kirke Dach 1.JPG" (Zairon, CC BY-SA 3.0): roof;
 *   "Vor Frelser Kirke (tårnskulptur).JPG" (Orf3us, public domain): a statue.
 *
 * Numbers
 * - OSM: the plan (made symmetrical about its axis; within about 0.5 m),
 *   tower top 46, gallery about 55.6–56, globe, 90 m top.
 * - Measured from photos: main eave 22.2 and ridge 33.8 (OSM's 19.2 and 35.2
 *   do not fit any of the three photos: the solved camera gives 22.1 / 33.5,
 *   the Rundetårn view 22.4 / 34.3), lower tower cornice 36.3, every window,
 *   pilaster and band on the SE front, the stair's tread height and radius
 *   twice per turn. OSM's stair agrees on direction, start (compass 104°) and
 *   number of turns (3.8 from gallery to the last step) but runs up to 2 m
 *   higher in mid-turn on the SW side; the photos were followed.
 * - Estimated: the vestry's heights (from "rear"), the figure's build, the
 *   west portal (from its own photo, scaled by the window sill above it).
 * - Boldened: the low model's railings are solid gilt bands at real height;
 *   gilt window frames and rings are a little wider than real.
 *
 * Doubts: the NE end above the vestry is not photographed, so its middle bay is
 * left blank; the NW transept front is taken to match the SE one. The older
 * photos show the corner roofs, dormers and vestry green; photos since 2016
 * show the first two in new brown copper, and the vestry is assumed the
 * same. The octagon's openings and shutters use the roof and spire colours to
 * stay within six materials (the real shutters are dark red). No night photo
 * with an open licence was found: the spire is floodlit here because the
 * close-up shows floodlights fixed all round its gallery. The tower was
 * scaffolded in September 2026; the model shows it without.
 */
import { writeFileSync } from 'node:fs'
import { Part, type V3 } from './mesh'
import { writeClosed } from './copenhagen-backs'
import { finish, PALETTE } from './palette'

export type P2 = [number, number]

/** All the parts of one level of detail, and the shapes both levels share. */
class Kit {
  brick = new Part(); trim = new Part(); tile = new Part(); spire = new Part(); gold = new Part(); window = new Part()
  constructor(readonly fine: boolean) {}
}

// ---------------------------------------------------------------- heights
const EAVE = 22.2, RIDGE = 33.8
const TOWER: P2 = [0, -18.95] // centre of tower and spire; the origin is the centre of the cross
const DECK = 55.6 // the gallery at the foot of the stair

// ---------------------------------------------------------------- plan
const ARM = 8.75, SQ = 16.0 // half width of the arms, and of the square between them
const END = { s: 25.1, n: 23.5, e: 23.8, w: 23.8 } // arm lengths from the centre (s = tower end)
/** The stepped cross, counter-clockwise, pushed out by d. */
const cross = (d: number): P2[] => {
  const a = ARM + d, q = SQ + d
  return [
    [a, -END.s - d], [a, -q], [q, -q], [q, -a], [END.e + d, -a], [END.e + d, a], [q, a], [q, q], [a, q], [a, END.n + d],
    [-a, END.n + d], [-a, q], [-q, q], [-q, a], [-END.w - d, a], [-END.w - d, -a], [-q, -a], [-q, -q], [-a, -q], [-a, -END.s - d],
  ]
}
export const at = (r: P2[], z: number): V3[] => r.map(([x, y]) => [x, y, z])
export const box4 = (hx: number, hy: number, c: P2 = [0, 0]): P2[] => [[c[0] - hx, c[1] - hy], [c[0] + hx, c[1] - hy], [c[0] + hx, c[1] + hy], [c[0] - hx, c[1] + hy]]
/** Courses round a plan: [offset, z] pairs from the bottom up. */
const profile = (p: Part, plan: (d: number) => P2[], steps: [number, number][]) => p.loft(steps.map(([d, z]) => at(plan(d), z)))

// ---------------------------------------------------------------- wall frames
/** A vertical wall: s along it (left to right from outside), z up, d outward. */
export type Wall = (s: number, z: number, d: number) => V3
export const wall = (o: P2, n: P2): Wall => (s, z, d) => [o[0] - n[1] * s + n[0] * d, o[1] + n[0] * s + n[1] * d, z]

/** A box standing on a wall; `bottom` and `top` false leave out faces nothing shows. */
export function block(p: Part, w: Wall, s0: number, s1: number, z0: number, z1: number, d1: number, d0 = -0.02, bottom = true, top = true) {
  p.quad(w(s0, z0, d1), w(s1, z0, d1), w(s1, z1, d1), w(s0, z1, d1))
  p.quad(w(s0, z0, d0), w(s0, z0, d1), w(s0, z1, d1), w(s0, z1, d0))
  p.quad(w(s1, z0, d1), w(s1, z0, d0), w(s1, z1, d0), w(s1, z1, d1))
  if (top) p.quad(w(s0, z1, d1), w(s1, z1, d1), w(s1, z1, d0), w(s0, z1, d0))
  if (bottom) p.quad(w(s0, z0, d0), w(s1, z0, d0), w(s1, z0, d1), w(s0, z0, d1))
}
/** The outline of a round-headed opening, from the left foot over the arch to the right foot. */
export function archLine(s: number, hw: number, z0: number, spring: number, n: number): P2[] {
  const out: P2[] = [[s - hw, z0]]
  for (let i = 0; i <= n; i++) {
    const a = Math.PI * (1 - i / n)
    out.push([s + hw * Math.cos(a), spring + hw * Math.sin(a)])
  }
  out.push([s + hw, z0])
  return out
}
/** A flat round-headed panel. */
export function archPanel(p: Part, w: Wall, s: number, hw: number, z0: number, spring: number, d: number, n = 8) {
  const l = archLine(s, hw, z0, spring, n)
  const c = w(s, z0, d)
  for (let i = 0; i < l.length - 1; i++) p.tri(c, w(l[i + 1][0], l[i + 1][1], d), w(l[i][0], l[i][1], d))
}
/** A raised frame following the opening outside its edge, `t` wide. */
export function archFrame(p: Part, w: Wall, s: number, hw: number, z0: number, spring: number, t: number, d: number, n = 8, sides = true) {
  const i0 = archLine(s, hw, z0, spring, n), o0 = archLine(s, hw + t, z0, spring, n)
  for (let i = 0; i < i0.length - 1; i++) {
    const a = i0[i], b = i0[i + 1], A = o0[i], B = o0[i + 1]
    p.quad(w(A[0], A[1], d), w(a[0], a[1], d), w(b[0], b[1], d), w(B[0], B[1], d))
    if (sides) {
      p.quad(w(A[0], A[1], -0.02), w(A[0], A[1], d), w(B[0], B[1], d), w(B[0], B[1], -0.02))
      p.quad(w(a[0], a[1], d), w(a[0], a[1], -0.02), w(b[0], b[1], -0.02), w(b[0], b[1], d))
    }
  }
}
/** A flat ring (or, with r0 = 0, a disc) on a wall. `sq` squashes it upright. */
export function ring(p: Part, w: Wall, s: number, z: number, r0: number, r1: number, d: number, n = 12, sq = 1, rim = false) {
  for (let i = 0; i < n; i++) {
    const a = (2 * Math.PI * i) / n, b = (2 * Math.PI * (i + 1)) / n
    const q = (r: number, t: number, dd = d) => w(s + r * Math.cos(t), z + r * sq * Math.sin(t), dd)
    if (r0) p.quad(q(r0, a), q(r1, a), q(r1, b), q(r0, b))
    else p.tri(q(0, 0), q(r1, a), q(r1, b))
    if (rim) p.quad(q(r1, a, -0.02), q(r1, b, -0.02), q(r1, b), q(r1, a))
  }
}
/** A turned solid about a vertical axis, smooth, from [r, z] pairs going up. */
export function turned(p: Part, c: P2, prof: [number, number][], n: number) {
  for (let k = 0; k < prof.length - 1; k++) {
    const [r0, z0] = prof[k], [r1, z1] = prof[k + 1]
    const l = Math.hypot(z1 - z0, r0 - r1) || 1, nr = (z1 - z0) / l, nz = (r0 - r1) / l
    for (let i = 0; i < n; i++) {
      const a = (2 * Math.PI * i) / n, b = (2 * Math.PI * (i + 1)) / n
      const q = (r: number, t: number, z: number): V3 => [c[0] + r * Math.cos(t), c[1] + r * Math.sin(t), z]
      const m = (t: number): V3 => [nr * Math.cos(t), nr * Math.sin(t), nz]
      if (r0 > 1e-6) p.tri(q(r0, a, z0), q(r0, b, z0), q(r1, r1 > 1e-6 ? b : a, z1), undefined, undefined, undefined, [m(a), m(b), m(b)])
      if (r1 > 1e-6) p.tri(q(r0, a, z0), q(r1, b, z1), q(r1, a, z1), undefined, undefined, undefined, [m(a), m(b), m(a)])
    }
  }
}
/** A round bar between two points. */
export function bar(p: Part, a: V3, b: V3, r: number, r2 = r, n = 5) {
  const d: V3 = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], l = Math.hypot(...d)
  const u0: V3 = Math.abs(d[2]) / l > 0.9 ? [1, 0, 0] : [0, 0, 1]
  const x: V3 = [d[1] * u0[2] - d[2] * u0[1], d[2] * u0[0] - d[0] * u0[2], d[0] * u0[1] - d[1] * u0[0]], xl = Math.hypot(...x)
  const X = x.map((v) => v / xl) as V3, D = d.map((v) => v / l) as V3
  const Y: V3 = [D[1] * X[2] - D[2] * X[1], D[2] * X[0] - D[0] * X[2], D[0] * X[1] - D[1] * X[0]]
  const rg = (c: V3, rr: number): V3[] => Array.from({ length: n }, (_, i) => {
    const t = (2 * Math.PI * i) / n
    return [0, 1, 2].map((k) => c[k] + rr * (Math.cos(t) * X[k] + Math.sin(t) * Y[k])) as V3
  })
  const A = rg(a, r), Bq = rg(b, r2)
  p.loft([A, Bq]); p.cap(Bq, true); p.cap(A, false)
}

// ---------------------------------------------------------------- the church body
function body(k: Kit) {
  const { brick, trim, tile, spire, window: win, fine } = k
  brick.loft([at(cross(0), 0), at(cross(0), EAVE - 0.8)])
  // Sandstone: the pale architrave, and the main cornice under a dark gutter.
  profile(trim, cross, fine ? [[0.02, 18.2], [0.28, 18.35], [0.28, 19.2], [0.4, 19.45], [0.02, 19.5]] : [[0.02, 18.2], [0.3, 18.3], [0.35, 19.45], [0.02, 19.5]])
  profile(trim, cross, fine ? [[0.02, 21.2], [0.35, 21.35], [0.35, 21.6], [0.75, 21.95], [0.75, EAVE]] : [[0.02, 21.2], [0.75, 21.8], [0.75, EAVE]])

  // Every stretch of wall between two corners of the cross carries pilasters
  // at its ends and a window between; the arm ends have three bays.
  const pil = (w: Wall, s0: number, s1: number) => {
    block(brick, w, s0, s1, 0, 21.3, 0.4, -0.02, false, false)
    block(trim, w, s0 - 0.12, s1 + 0.12, 17.15, 19.5, 0.62, -0.02, fine)
    block(trim, w, s0 - 0.12, s1 + 0.12, 5.0, 5.65, 0.6, -0.02, fine)
    if (fine) {
      block(trim, w, s0 - 0.2, s1 + 0.2, 18.75, 19.5, 0.74)
      block(brick, w, s0 - 0.1, s1 + 0.1, 0, 5.0, 0.52, -0.02, false)
      block(trim, w, s0 - 0.1, s1 + 0.1, 21.35, EAVE - 0.05, 0.95)
    }
  }
  const light = (w: Wall, s: number, hw: number, z0: number, top: number) => {
    archPanel(win, w, s, hw, z0, top - hw, 0.05, fine ? 10 : 5)
    if (!fine) return
    block(trim, w, s - hw - 0.2, s + hw + 0.2, z0 - 0.3, z0, 0.2)
    for (const f of [-1 / 3, 1 / 3]) bar4(trim, w, s + f * hw * 2 - 0.06, s + f * hw * 2 + 0.06, z0, top - hw + hw * 0.6, 0.09)
    for (let i = 1; i <= 4; i++) { const z = z0 + ((top - hw - z0) * i) / 4; bar4(trim, w, s - hw, s + hw, z - 0.06, z + 0.06, 0.1) }
  }
  const ends: [P2, P2, string][] = [[[0, -END.s], [0, -1], 's'], [[END.e, 0], [1, 0], 'e'], [[0, END.n], [0, 1], 'n'], [[-END.w, 0], [-1, 0], 'w']]
  for (const [o, n, id] of ends) {
    const w = wall(o, n)
    for (const m of [-1, 1]) {
      for (const [a, b] of [[6.15, 8.4], [2.3, 4.1]]) pil(w, m > 0 ? a : -b, m > 0 ? b : -a)
      light(w, m * 5.1, 0.85, 6.7, 15.5)
    }
    if (id === 's') light(w, 0, 1.05, 7.2, 15.5)
    else if (id !== 'n') {
      light(w, 0, 1.05, 8.4, 15.4)
      // The transept doors: a brick arch over dark leaves, up a few steps.
      archPanel(tile, w, 0, 1.0, 0.8, 4.0, 0.06, 8)
      archFrame(trim, w, 0, 1.0, 0.8, 4.0, 0.28, 0.14, 8, fine)
      block(trim, w, -1.7, 1.7, 0, 0.8, 1.0)
      if (fine) { block(trim, w, -2.1, 2.1, 0, 0.4, 1.5); bar4(brick, w, -0.04, 0.04, 0.8, 4, 0.09); bar4(brick, w, -1, 1, 3.95, 4.07, 0.09) }
    }
  }
  // The returns: arm sides (length L between the inner corner and the end) and the square's own faces.
  const returns: [P2, P2, number][] = []
  const mid = (a: number, b: number) => (a + b) / 2
  for (const m of [-1, 1]) {
    returns.push([[m * ARM, -mid(SQ, END.s)], [m, 0], END.s - SQ], [[m * ARM, mid(SQ, END.n)], [m, 0], END.n - SQ])
    returns.push([[mid(SQ, END.e), m * ARM], [0, m], END.e - SQ], [[-mid(SQ, END.w), m * ARM], [0, m], END.w - SQ])
    for (const q of [-1, 1]) returns.push([[m * SQ, q * mid(ARM, SQ)], [m, 0], SQ - ARM], [[q * mid(ARM, SQ), m * SQ], [0, m], SQ - ARM])
  }
  for (const [o, n, L] of returns) {
    const w = wall(o, n)
    // Which end is the outer corner (wide pilaster) and which the inner one?
    const out = (s: number) => { const v = w(s, 0, 0); return Math.hypot(v[0], v[1]) }
    const m = out(L / 2) > out(-L / 2) ? 1 : -1
    const span = (a: number, b: number): [number, number] => (a < b ? [a, b] : [b, a])
    pil(w, ...span(m * (L / 2 - 0.35), m * (L / 2 - 2.0)))
    pil(w, ...span(m * (-L / 2 + 0.4), m * (-L / 2 + 1.3)))
    light(w, m * -0.4, 1.0, 6.7, 15.5)
  }

  // ---- roof: four hipped arms of glazed black tile, with the metal corners
  // between them rising to the same point.
  const o = 0.75, a = ARM + o, q = SQ + o, H = RIDGE, E = EAVE, hip = 7.6
  const top: V3 = [0, 0, H]
  const arm = (dir: number, L: number) => {
    // drawn along +y and turned
    const c = Math.round(Math.cos(dir)), s = Math.round(Math.sin(dir))
    const t = (x: number, y: number, z: number): V3 => [x * c - y * s, x * s + y * c, z]
    const e = L + o, r = e - hip
    tile.tri(t(a, q, E), t(a, e, E), t(0, r, H)); tile.tri(t(a, q, E), t(0, r, H), t(0, 0, H))
    tile.tri(t(-a, e, E), t(-a, q, E), t(0, r, H)); tile.tri(t(-a, q, E), t(0, 0, H), t(0, r, H))
    if (L !== END.s) tile.tri(t(a, e, E), t(-a, e, E), t(0, r, H))
    else {
      // The tower stands flush with the west front, so the hip only shows on
      // either side of it, with a flat gutter before the tower itself.
      const x = 5.2, y1 = e - hip * (1 - x / a), z1 = E + (H - E) * (1 - x / a)
      tile.tri(t(a, e, E), t(x, e, E), t(x, y1, z1)); tile.tri(t(-x, e, E), t(-a, e, E), t(-x, y1, z1))
      brick.tri(t(x, e, E), t(x, e - 1.8, E), t(x, y1, z1)); brick.tri(t(-x, e - 1.8, E), t(-x, e, E), t(-x, y1, z1))
      spire.quad(t(-x, e - 2, E), t(x, e - 2, E), t(x, e, E), t(-x, e, E))
    }
    // Dormers: two on each slope, three on the hip.
    const dorm = (P: (u: number, v: number) => V3, u: number, v: number, big: number) => {
      // P maps (sideways, up the slope 0–1); a gabled box standing out of the slope
      const h = big, foot = P(u, v), up = foot[2]
      const back = v + (h * 1.0) / (H - E), L0 = P(u - 0.75, v), R0 = P(u + 0.75, v)
      const LT: V3 = [L0[0], L0[1], up + h], RT: V3 = [R0[0], R0[1], up + h]
      const LB = P(u - 0.75, back), RB = P(u + 0.75, back)
      spire.quad(L0, R0, RT, LT); spire.tri(R0, RB, RT); spire.tri(LB, L0, LT)
      const RG: V3 = [foot[0], foot[1], up + h + 0.7], GB = P(u, back + 0.7 / (H - E))
      spire.tri(LT, RT, RG); spire.quad(RT, RB, GB, RG); spire.quad(LB, LT, RG, GB)
      if (fine) {
        const nx = R0[1] - L0[1], ny = L0[0] - R0[0], l = Math.hypot(nx, ny), n: V3 = [(nx / l) * 0.04, (ny / l) * 0.04, 0]
        const f = (x: number, z: number): V3 => [L0[0] + (R0[0] - L0[0]) * x + n[0], L0[1] + (R0[1] - L0[1]) * x + n[1], up + z]
        brick.quad(f(0.2, 0.25), f(0.8, 0.25), f(0.8, h - 0.1), f(0.2, h - 0.1))
      }
    }
    const right = (u: number, v: number) => t(a * (1 - v), u, E + (H - E) * v)
    const left = (u: number, v: number) => t(-a * (1 - v), -u, E + (H - E) * v)
    const face = (u: number, v: number) => t(-u, e - hip * v, E + (H - E) * v)
    const south = dir !== 0 && Math.round(dir / Math.PI) === 1 && c === -1
    dorm(right, south ? q + 3 : e - 4.2, 0.14, 1.3); dorm(left, -(south ? q + 3 : e - 4.2), 0.14, 1.3)
    if (!south) {
      dorm(right, q - 2.4, 0.4, 1.3); dorm(left, -(q - 2.4), 0.4, 1.3)
      dorm(face, -3, 0.16, 1.3); dorm(face, 3, 0.16, 1.3); dorm(face, 0, 0.5, 1.3)
    }
  }
  arm(0, END.n); arm(Math.PI / 2, END.w); arm(Math.PI, END.s); arm(-Math.PI / 2, END.e)
  for (const sx of [-1, 1]) for (const sy of [-1, 1]) {
    const c1: V3 = [sx * q, sy * a, E], c2: V3 = [sx * q, sy * q, E], c3: V3 = [sx * a, sy * q, E]
    if (sx * sy > 0) { spire.tri(c1, c2, top); spire.tri(c2, c3, top) } else { spire.tri(c2, c1, top); spire.tri(c3, c2, top) }
  }

  // ---- the low vestry behind the altar
  const v = (d: number): P2[] => {
    const y = END.n - 0.1, w = 4.0 + d
    return [[-w, y], [w, y], [w, y + 4.5 + d * 0.5], [2.5 + d * 0.4, y + 6.6 + d], [-2.5 - d * 0.4, y + 6.6 + d], [-w, y + 4.5 + d * 0.5]]
  }
  brick.loft([at(v(0), 0), at(v(0), 7.2)])
  profile(trim, v, [[0, 7.0], [0.4, 7.3], [0.4, 7.7]])
  const r = at(v(0.4), 7.7), peak: V3 = [0, END.n, 9.4], pk2: V3 = [0, END.n + 2.8, 9.4]
  spire.tri(r[1], r[2], pk2); spire.tri(r[1], pk2, peak); spire.tri(r[2], r[3], pk2); spire.tri(r[3], r[4], pk2); spire.tri(r[4], r[5], pk2); spire.tri(r[5], r[0], pk2); spire.tri(r[0], peak, pk2)
  for (const m of [-1, 1]) {
    const w = wall([m * 4, END.n + 2.2], [m, 0])
    archPanel(win, w, 0, 0.65, 4.6, 5.3, 0.05, 6)
    if (fine) { block(tile, w, -0.55, 0.55, 0.65, 3.2, 0.06); block(trim, w, -0.9, 0.9, 0, 0.65, 0.9) }
  }
  portal(k)
}
/** A thin bar on a pane: its face only, or with sides if it stands out. */
export function bar4(p: Part, w: Wall, s0: number, s1: number, z0: number, z1: number, d: number) {
  p.quad(w(s0, z0, d), w(s1, z0, d), w(s1, z1, d), w(s0, z1, d))
}

/** The sandstone west portal: columns, arch and an open pediment. */
function portal({ trim, tile, spire, fine }: Kit) {
  const w = wall([0, -END.s], [0, -1])
  block(trim, w, -2.05, 2.05, 0, 5.0, 0.25)
  archPanel(tile, w, 0, 0.95, 0.8, 3.45, 0.3, 8)
  for (const m of [-1, 1]) {
    const s = m * 1.6
    block(trim, w, s - 0.42, s + 0.42, 0, 1.4, 1.15)
    const c = w(s, 0, 0.7)
    turned(trim, [c[0], c[1]], [[0.3, 1.4], [0.25, 4.3], [0.4, 4.75]], fine ? 12 : 6)
    block(trim, w, s - 0.5, s + 0.5, 4.75, 5.35, 1.2)
  }
  block(trim, w, -1.2, 1.2, 0, 0.8, 1.2)
  // pediment
  const A = (d: number) => [w(-2.35, 5.35, d), w(2.35, 5.35, d), w(0, 6.95, d)]
  const f = A(1.35), b = A(-0.02)
  spire.quad(f[1], b[1], b[2], f[2]); spire.quad(b[0], f[0], f[2], b[2])
  trim.tri(f[0], f[1], f[2]); trim.quad(b[0], b[1], f[1], f[0])
  if (fine) {
    archFrame(trim, w, 0, 0.95, 0.8, 3.45, 0.3, 0.42, 10)
    block(trim, w, -0.45, 0.45, 4.75, 6.0, 1.55)
    bar4(trim, w, -0.95, 0.95, 3.4, 3.5, 0.33)
  }
}

// ---------------------------------------------------------------- the tower
function tower(k: Kit) {
  const { brick, trim, tile, spire, gold, window: win, fine } = k
  const sq = (h: number) => (d: number) => box4(h + d, h + d, TOWER)
  const LO = 5.2, UP = 4.95
  brick.loft([at(sq(LO)(0), 0), at(sq(LO)(0), 35.2)])
  brick.loft([at(sq(UP)(0), 36.6), at(sq(UP)(0), 45.6)])
  profile(trim, sq(LO), [[0.02, 34.7], [0.18, 34.75], [0.18, 35.5], [0.5, 35.8], [0.5, 36.3]])
  profile(spire, sq(LO), [[0.5, 36.3], [0.5, 36.5], [-0.3, 36.9]])
  profile(trim, sq(UP), [[0.02, 44.4], [0.2, 44.45], [0.2, 45.3], [0.4, 45.5]])
  profile(spire, sq(UP), [[0.2, 45.3], [0.95, 45.75], [0.95, 46.15], [-0.4, 46.7]])
  spire.cap(at(sq(UP)(-0.4), 46.7), true)
  if (fine) profile(trim, sq(LO), [[0.02, 26.9], [0.1, 26.95], [0.1, 27.3], [0.02, 27.35]])

  for (const n of [[0, -1], [1, 0], [0, 1], [-1, 0]] as P2[]) {
    const lo = wall([TOWER[0] + n[0] * LO, TOWER[1] + n[1] * LO], n), up = wall([TOWER[0] + n[0] * UP, TOWER[1] + n[1] * UP], n)
    // The belfry openings: red-brown shutters under a glazed fan, with a stone cross. The
    // choir side only shows above the roof ridge.
    const belfry = (w: Wall, hw: number, z0: number, zt: number) => {
      const sp = zt - hw
      bar4(spire, w, -hw, hw, z0, sp, 0.05)
      const l = archLine(0, hw, sp, sp, 8).slice(1, -1)
      for (let i = 0; i < l.length - 1; i++) win.tri(w(0, sp, 0.05), w(l[i + 1][0], l[i + 1][1], 0.05), w(l[i][0], l[i][1], 0.05))
      const t = fine ? 0.17 : 0.2
      const put = fine ? (a: number, b: number, c: number, d: number) => block(trim, w, a, b, c, d, 0.18) : (a: number, b: number, c: number, d: number) => bar4(trim, w, a, b, c, d, 0.1)
      put(-t, t, z0, zt - 0.05); put(-hw, hw, sp - t, sp + t)
    }
    if (n[1] !== 1) {
      belfry(lo, 1.5, 28.2, 34.2)
      archFrame(trim, lo, 0, 1.5, 32.4, 32.7, 0.3, 0.14, 8, fine)
      block(trim, lo, -1.75, 1.75, 27.0, 28.2, fine ? 0.3 : 0.25)
      if (fine) for (let i = -3; i <= 3; i++) bar4(brick, lo, i * 0.45 - 0.09, i * 0.45 + 0.09, 27.25, 28, 0.34)
    }
    if (n[1] === -1) for (const m of [-1, 1]) archPanel(spire, lo, m * 1.25, 0.62, 23.6, 25.6, 0.05, 6)
    belfry(up, 1.2, 37.5, 42.7)
    block(trim, up, -1.4, 1.4, 37.4, 38.5, 0.25)
    if (fine) {
      archFrame(trim, up, 0, 1.2, 41.2, 41.5, 0.25, 0.14, 8)
      for (let i = -3; i <= 3; i++) bar4(brick, up, i * 0.36 - 0.08, i * 0.36 + 0.08, 37.6, 38.3, 0.29)
    }
    for (const m of [-1, 1]) for (const [a, b] of [[3.75, 4.9], [1.75, 2.75]]) {
      const s0 = m > 0 ? a : -b, s1 = m > 0 ? b : -a
      block(brick, up, s0, s1, 36.7, 43.8, 0.16, -0.02, false)
      if (fine) block(trim, up, s0 - 0.05, s1 + 0.05, 43.6, 44.4, 0.36); else bar4(trim, up, s0, s1, 43.5, 44.4, 0.2)
    }
    // The gilt openwork clock over each belfry opening.
    const Z = 44.45
    ring(brick, up, 0, Z, 0, 1.3, 0.42, fine ? 16 : 10)
    ring(gold, up, 0, Z, 0.85, 1.32, 0.5, fine ? 24 : 12, 1, fine)
    if (!fine) ring(gold, up, 0, Z, 0, 0.35, 0.5, 6)
    else {
      ring(gold, up, 0, Z, 0.52, 0.62, 0.5, 20)
      ring(gold, up, 0, Z, 0, 0.16, 0.56, 8)
      for (let i = 0; i < 12; i++) {
        const t = (i * Math.PI) / 6, c = Math.cos(t), s = Math.sin(t), q = (r: number, h: number) => up(c * r - s * h, Z + s * r + c * h, 0.5)
        gold.quad(q(0.6, -0.06), q(0.87, -0.06), q(0.87, 0.06), q(0.6, 0.06))
      }
      for (const [t, L] of [[Math.PI, 1.0], [-1.35, 0.7]]) {
        const c = Math.cos(t), s = Math.sin(t), q = (r: number, h: number) => up(c * r - s * h, Z + s * r + c * h, 0.56)
        gold.quad(q(-0.2, -0.07), q(L, -0.07), q(L, 0.07), q(-0.2, 0.07))
      }
      for (const [x, y] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) ring(gold, up, x * 1.12, Z + y * 1.12, 0, 0.24, 0.48, 8)
    }
  }
  octagon(k)
}

/** Points of a regular octagon with flats facing the axes. */
const oct = (ap: number): P2[] => Array.from({ length: 8 }, (_, i) => {
  const t = Math.PI / 8 + (i * Math.PI) / 4, r = ap / Math.cos(Math.PI / 8)
  return [TOWER[0] + r * Math.cos(t), TOWER[1] + r * Math.sin(t)]
})

/** The timber octagon in copper, its gilt openings, the Evangelists and the gallery. */
function octagon(k: Kit) {
  const { tile, spire, gold, fine } = k
  const AP = 4.05, plan = (d: number) => oct(AP + d)
  spire.loft([at(plan(0), 46.3), at(plan(0), 54.4)])
  profile(spire, plan, [[0.2, 46.3], [0.2, 48.3], [0.35, 48.45], [0.35, 48.7], [0, 48.8]])
  profile(spire, plan, [[0.02, 54.0], [0.2, 54.2], [0.2, 54.7], [0.62, 55.2], [0.62, DECK]])
  spire.cap(at(plan(0.62), DECK), true)
  for (let i = 0; i < 8; i++) {
    const t = (i * Math.PI) / 4, n: P2 = [Math.cos(t), Math.sin(t)]
    const w = wall([TOWER[0] + n[0] * AP, TOWER[1] + n[1] * AP], n)
    const half = AP * Math.tan(Math.PI / 8)
    const seg = fine ? 10 : 6
    archPanel(tile, w, 0, 0.6, 48.8, 51.45, 0.04, seg)
    archFrame(gold, w, 0, 0.6, 48.8, 51.45, fine ? 0.2 : 0.26, 0.14, seg, fine)
    ring(gold, w, 0, 53.05, 0.42, fine ? 0.68 : 0.72, 0.16, fine ? 16 : 8, 1, fine)
    for (const m of [-1, 1]) {
      const s0 = m > 0 ? 0.95 : -half + 0.08, s1 = m > 0 ? half - 0.08 : -0.95
      // corner pilasters with gilt Ionic capitals and feet
      if (fine) block(spire, w, s0, s1, 48.7, 54.1, 0.14, -0.02, false)
      block(gold, w, s0 - 0.03, s1 + 0.03, 53.65, 54.02, fine ? 0.26 : 0.16)
      if (fine) block(gold, w, s0 - 0.03, s1 + 0.03, 48.7, 48.95, 0.28)
    }
    if (fine) {
      ring(tile, w, 0, 53.05, 0, 0.43, 0.05, 16)
      ring(gold, w, 0, 47.6, 0.3, 0.46, 0.27, 14, 0.75)
      ring(tile, w, 0, 47.6, 0, 0.3, 0.24, 14, 0.75)
      for (const z of [48.95, 50.05]) block(gold, w, -0.6, 0.6, z, z + 0.08, 0.12)
      for (let j = -2; j <= 2; j++) bar4(gold, w, j * 0.24 - 0.035, j * 0.24 + 0.035, 49, 50.1, 0.12)
      bar4(gold, w, -0.04, 0.04, 50.1, 50.65, 0.12); bar4(gold, w, -0.17, 0.17, 50.4, 50.48, 0.12)
    }
  }
  if (fine) { // the gilt royal monogram and crown on the street front
    const w = wall([TOWER[0], TOWER[1] - AP], [0, -1])
    ring(gold, w, 0, 54.45, 0, 0.62, 0.72, 12, 1, true)
    block(gold, w, -0.4, 0.4, 55.0, 55.45, 0.8)
  }
  // The gallery railing.
  const rail = at(plan(0.52), DECK), RH = 1.15
  for (let i = 0; i < 8; i++) fence(k, [rail[i], rail[(i + 1) % 8]], RH, true)

  // The four seated Evangelists at the corners of the tower.
  ;[[-1, -1], [1, -1], [1, 1], [-1, 1]].forEach(([x, y], i) => {
    const c: P2 = [TOWER[0] + x * 4.55, TOWER[1] + y * 4.55], d = Math.SQRT1_2
    // u outward along the diagonal, v across it
    const g = (u: number, v: number, z: number): V3 => [c[0] + (x * u - y * v) * d, c[1] + (y * u + x * v) * d, 46.2 + z]
    const lump = (u: number, v: number, z: number, a: number, b: number, h: number, taper: number) => {
      const r = (f: number, zz: number, du = 0): V3[] => {
        const pts = [g(u - a * f + du, v - b * f, zz), g(u + a * f + du, v - b * f, zz), g(u + a * f + du, v + b * f, zz), g(u - a * f + du, v + b * f, zz)]
        return pts
      }
      const A = r(1, z), Bq = r(taper, z + h, -0.05)
      spire.loft([A, Bq]); spire.cap(Bq, true)
    }
    lump(0.05, 0, 0, 0.75, 0.6, 1.0, 0.8)
    lump(-0.15, 0, 0.95, 0.42, 0.5, 0.95, 0.7)
    turned(spire, [g(-0.15, 0, 0)[0], g(-0.15, 0, 0)[1]], [[0.05, 48.05], [0.27, 48.25], [0.25, 48.5], [0, 48.68]], fine ? 8 : 5)
    if (fine) {
      for (const m of [-1, 1]) { bar(spire, g(0.1, m * 0.3, 0.95), g(0.75, m * 0.28, 0.9), 0.2, 0.17); bar(spire, g(0.75, m * 0.28, 0.9), g(0.8, m * 0.28, 0), 0.17, 0.14) }
      bar(spire, g(-0.1, -0.45, 1.75), g(0.45, -0.4, 1.2), 0.15, 0.1)
      if (i === 3) bar(spire, g(-0.1, 0.45, 1.75), g(0.5, 0.9, 2.5), 0.15, 0.08); else bar(spire, g(-0.1, 0.45, 1.75), g(0.5, 0.35, 1.25), 0.15, 0.1)
    }
  })
}

/** A gilt railing along a run of points: a solid band when low, a rail on balusters when fine. */
function fence(k: Kit, pts: V3[], h: number, posts = false) {
  const { gold, fine } = k
  const lift = (p: V3, z: number): V3 => [p[0], p[1], p[2] + z]
  const strip = (a: V3, b: V3, z0: number, z1: number, t: number) => {
    // both faces and the top; `a`→`b` runs counter-clockwise, outside on the right
    const l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, n: V3 = [((b[1] - a[1]) / l) * t, (-(b[0] - a[0]) / l) * t, 0]
    const q = (p: V3, s: number, z: number): V3 => [p[0] + n[0] * s, p[1] + n[1] * s, p[2] + z]
    gold.quad(q(a, 1, z0), q(b, 1, z0), q(b, 1, z1), q(a, 1, z1))
    gold.quad(q(b, -1, z0), q(a, -1, z0), q(a, -1, z1), q(b, -1, z1))
    gold.quad(q(a, 1, z1), q(b, 1, z1), q(b, -1, z1), q(a, -1, z1))
  }
  for (let i = 0; i < pts.length - 1; i++) {
    const a = pts[i], b = pts[i + 1]
    if (!fine) { strip(a, b, 0, h, 0.05); continue }
    strip(a, b, 0, 0.2, 0.05); strip(a, b, h - 0.12, h, 0.06)
    const L = Math.hypot(b[0] - a[0], b[1] - a[1]), n = Math.max(1, Math.round(L / 0.36))
    for (let j = 0; j < n; j++) {
      const t = (j + 0.5) / n, c: V3 = [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t]
      const e = 0.045 / L, d: V3 = [(b[0] - a[0]) * e, (b[1] - a[1]) * e, 0]
      const c0: V3 = [c[0] - d[0], c[1] - d[1], c[2]], c1: V3 = [c[0] + d[0], c[1] + d[1], c[2]]
      const n2: V3 = [d[1], -d[0], 0]
      const A = [c0, c1].map((p) => [p[0] + n2[0], p[1] + n2[1], p[2]] as V3), Bq = [c1, c0].map((p) => [p[0] - n2[0], p[1] - n2[1], p[2]] as V3)
      const r = [...A, ...Bq]
      gold.loft([r.map((p) => lift(p, 0.15)), r.map((p) => lift(p, h - 0.1))])
    }
    if (posts) for (const p of [a, [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2, a[2]] as V3]) {
      gold.loft([0.16, 0.16, 0].map((r, q) => at(box4(r, 0.06, [p[0], p[1]]), p[2] + [0, h + 0.1, h + 0.55][q])))
    }
  }
}

// ---------------------------------------------------------------- the spire
/** Piecewise-linear through the measured points. */
const table = (rows: [number, number][]) => (t: number) => {
  if (t <= rows[0][0]) return rows[0][1]
  for (let i = 1; i < rows.length; i++) if (t <= rows[i][0]) {
    const [a, b] = [rows[i - 1], rows[i]]
    return a[1] + ((b[1] - a[1]) * (t - a[0])) / (b[0] - a[0])
  }
  return rows[rows.length - 1][1]
}
/*
 * The stair, by turns climbed (t = 0 at compass 104°, falling bearing: it
 * climbs anticlockwise seen from above). Tread heights and outer radii are
 * read off the level photo from the Rundetårn at each side of the spire.
 */
const T0 = -0.02, T1 = 3.76
const tread = table([[T0, DECK], [0.16, 58.2], [0.66, 62.2], [1.16, 66.4], [1.66, 69.9], [2.16, 73.1], [2.66, 75.6], [3.16, 77.6], [3.66, 79.0], [T1, 79.2]])
const rim = table([[T0, 4.1], [0.16, 3.98], [0.66, 3.58], [1.16, 3.12], [1.66, 2.68], [2.16, 2.24], [2.66, 1.84], [3.16, 1.42], [3.66, 1.12], [T1, 1.08]])
const core = table([[T0 - 1, 3.55], [-0.34, 3.2], [0.16, 2.88], [0.66, 2.45], [1.16, 1.98], [1.66, 1.6], [2.16, 1.18], [2.66, 0.86], [3.16, 0.62], [T1, 0.52]])
const TOP = 80.3
/** Angle in the model (counter-clockwise from +x) at t; +y is compass 44°. */
const angle = (t: number) => ((44 - 104 + 90) * Math.PI) / 180 + t * 2 * Math.PI

function spiral(k: Kit) {
  const { spire, gold, fine } = k
  const N = fine ? 32 : 14, steps = Math.round((T1 - T0) * N), dt = (T1 - T0) / steps
  const pt = (r: number, t: number, z: number): V3 => [TOWER[0] + r * Math.cos(angle(t)), TOWER[1] + r * Math.sin(angle(t)), z]
  const nr = (t: number): V3 => [Math.cos(angle(t)), Math.sin(angle(t)), 0]
  /** A smooth upright strip. */
  const face = (t0: number, t1: number, r0: number, r1: number, a0: number, a1: number, b0: number, b1: number) => {
    const A = pt(r0, t0, a0), B = pt(r1, t1, a1), C = pt(r1, t1, b1), D = pt(r0, t0, b0), n0 = nr(t0), n1 = nr(t1)
    if (b0 - a0 < 0.01 && b1 - a1 < 0.01) return
    spire.tri(A, B, C, undefined, undefined, undefined, [n0, n1, n1]); spire.tri(A, C, D, undefined, undefined, undefined, [n0, n1, n0])
  }
  const above = (t: number) => (t + 1 <= T1 ? tread(t + 1) : TOP)
  const railing: V3[] = []
  for (let i = 0; i < steps; i++) {
    const a = T0 + i * dt, b = a + dt, za = tread(a), zb = tread(b)
    // the wall standing on this tread, up to the tread one turn higher
    face(a, b, core(a), core(b), za, zb, b + 1 <= T1 + 1e-6 ? above(a) : TOP, b + 1 <= T1 + 1e-6 ? above(b) : TOP)
    if (a + 1e-6 < T0 + 1) face(a, b, core(a - 1), core(b - 1), DECK, DECK, za, zb) // the foot, off the gallery
    const R = rim(a), S = rim(b)
    spire.quad(pt(core(a), a, za), pt(R, a, za), pt(S, b, zb), pt(core(b), b, zb))
    const drop = 0.34
    face(a, b, R, S, za - drop, zb - drop, za, zb)
    // the moulded cove that carries the tread out from the wall below
    const c = (t: number, z: number): V3 => pt(core(t - 1) - 0.02, t, Math.max(DECK, z - 1.0))
    spire.quad(c(a, za), c(b, zb), pt(S, b, zb - drop), pt(R, a, za - drop))
    railing.push(pt(R - 0.08, a, za)); if (i === steps - 1) railing.push(pt(S - 0.08, b, zb))
  }
  fence(k, railing, 1.05)
  // the end of the stair: close the tread's cut ends
  spire.quad(pt(core(T1), T1, tread(T1) - 1), pt(core(T1), T1, tread(T1)), pt(rim(T1), T1, tread(T1)), pt(rim(T1), T1, tread(T1) - 0.34))

  // The gilt-framed blind windows, eight to a turn, each standing on the
  // tread and stopping under the stair above.
  for (let j = 0; ; j++) {
    const th = Math.ceil((T0 - 1 + 0.02) * 8) / 8 + j / 8 + (30 - 45 * Math.round(30 / 45)) / 360 * -1
    // th is on a face axis of the octagon
    if (th > 2.62) break
    const foot = th < T0, z0 = foot ? DECK : tread(th) + 0.15, z1 = tread(th + 1) - 1.55
    const r = core(th), hw = Math.min(0.42, r * 0.19), h = z1 - z0
    if (h < 0.9) continue
    const n: P2 = [Math.cos(angle(th)), Math.sin(angle(th))]
    const w = wall([TOWER[0] + n[0] * r, TOWER[1] + n[1] * r], n), g = fine ? 0.17 : 0.2, d = 0.09
    // chamfered head, as on the real frames
    const line = (e: number): P2[] => [[-hw - e, z0], [-hw - e, z1 - 0.18 + e * 0.6], [-hw * 0.45, z1 + e], [hw * 0.45, z1 + e], [hw + e, z1 - 0.18 + e * 0.6], [hw + e, z0]]
    const I = line(0), O = line(g)
    for (let q = 0; q < 5; q++) {
      const [a, b, A, B] = [I[q], I[q + 1], O[q], O[q + 1]]
      gold.quad(w(A[0], A[1], d), w(a[0], a[1], d), w(b[0], b[1], d), w(B[0], B[1], d))
      if (fine) gold.quad(w(A[0], A[1], -0.1), w(A[0], A[1], d), w(B[0], B[1], d), w(B[0], B[1], -0.1))
    }
  }

  // ---- the gilt crown of the spire: stand, globe, and Christ with the banner
  const n = fine ? 20 : 10
  turned(gold, TOWER, [[0.62, 80.15], [0.95, 80.45], [0.95, 80.7], [0.55, 81.0], [0.42, 81.5], [0.2, 82.0], [0.24, 82.65]], n)
  const R = 1.24, C = 83.75, m = fine ? 12 : 7
  sphere(gold, [TOWER[0], TOWER[1], C], R, n, m)
  figure(k)
}

export function sphere(p: Part, c: V3, r: number, n: number, m: number) {
  const q = (i: number, j: number): V3 => {
    const a = (2 * Math.PI * i) / n, b = -Math.PI / 2 + (Math.PI * j) / m
    return [Math.cos(a) * Math.cos(b), Math.sin(a) * Math.cos(b), Math.sin(b)]
  }
  const P = (v: V3): V3 => [c[0] + r * v[0], c[1] + r * v[1], c[2] + r * v[2]]
  for (let i = 0; i < n; i++) for (let j = 0; j < m; j++) {
    const [a, b, d, e] = [q(i, j), q(i + 1, j), q(i + 1, j + 1), q(i, j + 1)]
    if (j > 0) p.tri(P(a), P(b), P(d), undefined, undefined, undefined, [a, b, d])
    if (j < m - 1) p.tri(P(a), P(d), P(e), undefined, undefined, undefined, [a, d, e])
  }
}

/** Christ the Redeemer, about 3 m, facing the street with a banner on a staff. */
function figure({ gold, fine }: Kit) {
  const o = (x: number, y: number, z: number): V3 => [TOWER[0] + x, TOWER[1] + y, z]
  const s = 1.12 // drawn a little stout so it reads
  if (fine) {
    for (const m of [-1, 1]) { bar(gold, o(m * 0.17, 0, 84.9), o(m * 0.15, -0.05, 86.2), 0.12 * s, 0.17 * s, 6) }
    turned(gold, TOWER, [[0.24, 86.0], [0.33, 86.3], [0.27, 86.7], [0.36, 87.2], [0.12, 87.42], [0.1, 87.5]], 8)
    sphere(gold, o(0, -0.02, 87.72), 0.24, 8, 6)
    bar(gold, o(-0.34, 0, 87.2), o(-0.5, -0.2, 86.7), 0.1, 0.09); bar(gold, o(-0.5, -0.2, 86.7), o(-0.2, -0.4, 86.6), 0.09, 0.07)
    bar(gold, o(0.34, 0, 87.2), o(0.5, -0.2, 87.0), 0.1, 0.09)
    bar(gold, o(0.3, 0.12, 86.9), o(0.36, 0.2, 85.4), 0.14, 0.2) // the cloak
  } else {
    turned(gold, TOWER, [[0.32, 84.8], [0.3, 86.2], [0.42, 87.1], [0.14, 87.45], [0.27, 87.65], [0.2, 87.9], [0, 88.05]], 6)
  }
  bar(gold, o(0.5, -0.2, 84.9), o(0.5, -0.2, 90), fine ? 0.045 : 0.07, undefined, 4)
  const f: [number, number][] = [[0, 89.8], [0, 89.15], [-1.25, 88.95], [-0.95, 89.3], [-1.25, 89.7]]
  for (const [i, j, l] of [[0, 1, 3], [1, 2, 3], [0, 3, 4]]) for (const t of [[i, j, l], [i, l, j]]) gold.tri(...(t.map((q) => o(0.5 + f[q][0], -0.2, f[q][1])) as [V3, V3, V3]))
}

// ---------------------------------------------------------------- write
const SPIRE = finish('spire-copper', 0x574644), BRICK = finish('brick', 0xab7f6e), GOLD = finish('gilding', 0xf2bf50, 0.25, 1), TILE = finish('black-tile', 0x4d5057)
/** The spire is lit from its own gallery after dark; the brick tower below is lit faintly. */
const lit = (p: V3) => (p[2] > 46 ? 0.8 : 0)
function build(fine: boolean) {
  const k = new Kit(fine)
  body(k); tower(k); spiral(k)
  return writeClosed('copenhagen-vor-frelsers-kirke', [
    { part: k.brick, material: BRICK },
    { part: k.trim, material: PALETTE.trim },
    { part: k.tile, material: TILE },
    { part: k.spire, material: { ...SPIRE, floodlight: lit } },
    { part: k.gold, material: { ...GOLD, floodlight: lit } },
    { part: k.window, material: PALETTE.window },
  ], {}, fine)
}
if (import.meta.main) {
  const dir = `${import.meta.dir}/../models/copenhagen-vor-frelsers-kirke`
  writeFileSync(`${dir}.glb`, build(false))
  writeFileSync(`${dir}.detail.glb`, build(true))
}
