/**
 * Duke Memorial United Methodist Church, West Chapel Hill Street at South
 * Gregson and Duke Streets, Durham, NC (George W. Kramer; sanctuary first used
 * 1912; National Register, 1986): procedural, CC0-1.0, no textures.
 *   bun generators/dur-duke-memorial-church.ts
 *
 * Frame: x east, y north, z up, metres; the origin is the area centroid of OSM
 * way/30840998, bearing 0. Heights below are written above 122.59 m (Mapterhorn)
 * and stored less G = 0.65, where the map stands the model's base (Mapterhorn has
 * only z13 here: run terrain.ts with --zoom 13, z15 reads as flat zeros).
 *
 * Identity: twin square buff-brick towers, each with an open arched belfry under
 * gablets and a pointed green copper roof; between them a broad gable with a
 * five-light window over a portal of three arches and three gablets; steep red
 * tile roofs with a copper ventilator on the crossing; great windows in both
 * transepts. Tile-roofed education wings, joined by open arcades, close the lawn.
 *
 * Heights, all from camera fits (no lidar covers Durham; no published height was
 * found). Each camera was solved together with shared points on the OSM outline;
 * the ground comes from the terrain grid. Error is about 0.5 m:
 * - towers: cornice 25.1, finial 37.2 (photos 797468 and Klotz agree to 0.5 m)
 * - front gable 24.1 and its cross 24.9, door sills 6.2, plinth 7.1 (four photos)
 * - transept gables 24, rear gable 19.4, ventilator 28.6 (two or three photos)
 * - wings: parapets 11.1, decks 14.4 and 15.0, gable 14.6 (three photos)
 * - west building's car-park side: one photo, parapet height held to the lawn side
 * Plan: OSM outline, roofs from the NC OneMap orthophotos.
 * Doubts: the north side has no photo, so the flat north-west block (8.9 m high,
 * estimated) and the rear wing's north wall are plain. The oriel over the west
 * building's south door is set from photo 309536 by eye.
 * Left out: the small roof of air-conditioning plant by the east transept, wall
 * lanterns, basement windows of the church, the free-standing memorial wall.
 *
 * Sources
 * - OSM (ODbL): way/30840998
 * - From the south-east (camera fit): Warren LeMay, CC0-1.0
 *   https://commons.wikimedia.org/wiki/File:Duke_Memorial_United_Methodist_Church,_Durham,_NC_(49139797468).jpg
 * - Street front from the south-east (camera fit): Jerrye & Roy Klotz, MD, CC-BY-SA-3.0
 *   https://commons.wikimedia.org/wiki/File:DUKE_MEMORIAL_UNITED_METHODIST_CHURCH,_DURHAM_COUNTY.jpg
 * - Street front (camera fit): Warren LeMay, CC0-1.0
 *   https://commons.wikimedia.org/wiki/File:Duke_Memorial_United_Methodist_Church,_Durham,_NC_(49140494092).jpg
 * - East tower and portal (camera fit): Warren LeMay, CC0-1.0
 *   https://commons.wikimedia.org/wiki/File:Duke_Memorial_United_Methodist_Church,_Durham,_NC_(49139802993).jpg
 * - West tower close up: Warren LeMay, CC0-1.0
 *   https://commons.wikimedia.org/wiki/File:Duke_Memorial_United_Methodist_Church,_Durham,_NC_(49140299806).jpg
 * - West transept and nave (camera fit): Warren LeMay, CC0-1.0
 *   https://commons.wikimedia.org/wiki/File:Duke_Memorial_United_Methodist_Church,_Durham,_NC_(49139806238).jpg
 * - East side of the rear wing (camera fit): Warren LeMay, CC0-1.0
 *   https://commons.wikimedia.org/wiki/File:Duke_Memorial_United_Methodist_Church,_Durham,_NC_(49140485432).jpg
 * - Education building from the lawn (camera fit): Warren LeMay, CC0-1.0
 *   https://commons.wikimedia.org/wiki/File:Duke_Memorial_United_Methodist_Church,_Durham,_NC_(49140495437).jpg
 * - The lawn, arcades and link (camera fit): Warren LeMay, CC0-1.0
 *   https://commons.wikimedia.org/wiki/File:Duke_Memorial_United_Methodist_Church,_Durham,_NC_(49140308226).jpg
 * - West building from the south-east (camera fit): Warren LeMay, CC0-1.0
 *   https://commons.wikimedia.org/wiki/File:Duke_Memorial_United_Methodist_Church,_Durham,_NC_(49140501817).jpg
 * - West building from the car park (camera fit): Warren LeMay, CC0-1.0
 *   https://commons.wikimedia.org/wiki/File:Duke_Memorial_United_Methodist_Church,_Durham,_NC_(49140505197).jpg
 * - Wikipedia: Duke Memorial United Methodist Church: CC-BY-SA-4.0
 *   https://en.wikipedia.org/wiki/Duke_Memorial_United_Methodist_Church
 * - NC OneMap orthophoto, Orthoimagery_Latest: NC OneMap, NC OneMap terms: free and unrestricted use
 *   https://services.nconemap.gov/secure/rest/services/Imagery/Orthoimagery_Latest/ImageServer
 * - NC OneMap orthophoto, Orthoimagery_2016_2019: NC OneMap, NC OneMap terms: free and unrestricted use
 *   https://services.nconemap.gov/secure/rest/services/Imagery/Orthoimagery_2016_2019/ImageServer
 */
import { readFileSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { cross, lerp, Part, sub, type MaterialSpec, type V3, writeGlb } from './mesh'
import { finish, PALETTE } from './palette'

// ---------------------------------------------------------------- wall kit
// Shared with dur-trinity-methodist-church.ts.

export type P2 = [number, number]
const dot = (a: V3, b: V3) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2]

/** A flat convex polygon, wound to face `hint`. */
export function poly(p: Part, pts: V3[], hint: V3) {
  const n: V3 = [0, 0, 0]
  for (let i = 1; i < pts.length - 1; i++) {
    const c = cross(sub(pts[i], pts[0]), sub(pts[i + 1], pts[0]))
    for (const k of [0, 1, 2]) n[k] += c[k]
  }
  const r = dot(n, hint) < 0 ? [...pts].reverse() : pts
  for (let i = 1; i < r.length - 1; i++) {
    const c = cross(sub(r[i], r[0]), sub(r[i + 1], r[0]))
    if (Math.hypot(...c) > 1e-6) p.tri(r[0], r[i], r[i + 1])
  }
}

/** A wall seen from outside: u runs left to right from a to b, z up, o outward. */
export class Wall {
  d: P2
  n: V3
  len: number
  constructor(public a: P2, b: P2) {
    const dx = b[0] - a[0], dy = b[1] - a[1]
    this.len = Math.hypot(dx, dy)
    this.d = [dx / this.len, dy / this.len]
    this.n = [this.d[1], -this.d[0], 0]
  }
  at(u: number, z: number, o = 0): V3 {
    return [this.a[0] + this.d[0] * u + this.n[0] * o, this.a[1] + this.d[1] * u + this.n[1] * o, z]
  }
  dir(u: number, z: number): V3 {
    return [this.d[0] * u, this.d[1] * u, z]
  }
}

/** An opening: half width, sill, spring, rise of the head (0 is flat). */
export type Open = { u: number; hw: number; z0: number; zs: number; rise?: number; n?: number }

/** The head of an opening, left spring to right spring: round, pointed, or a flattened Tudor point. */
export function head(o: Open): P2[] {
  const rise = o.rise ?? 0, n = o.n ?? 8
  if (!rise) return [[o.u - o.hw, o.zs], [o.u + o.hw, o.zs]]
  const out: P2[] = []
  for (let i = 0; i <= n; i++) {
    const x = -Math.cos((Math.PI * i) / n), a = Math.abs(x)
    let z: number
    if (rise > o.hw * 1.05) {
      const R = (o.hw * o.hw + rise * rise) / (2 * o.hw), c = R - o.hw
      z = Math.sqrt(Math.max(0, R * R - (a * o.hw + c) ** 2))
    } else if (rise > o.hw * 0.98) z = rise * Math.sqrt(1 - a * a)
    else z = rise * (0.72 * Math.sqrt(1 - a * a) + 0.28 * (1 - a))
    out.push([o.u + x * o.hw, o.zs + z])
  }
  return out
}
const zAt = (line: P2[], u: number) => {
  for (let i = 0; i < line.length - 1; i++) {
    const [a, b] = [line[i], line[i + 1]]
    if (u >= a[0] - 1e-6 && u <= b[0] + 1e-6) return b[0] - a[0] < 1e-9 ? b[1] : lerp(a[1], b[1], (u - a[0]) / (b[0] - a[0]))
  }
  return u < line[0][0] ? line[0][1] : line[line.length - 1][1]
}
const loop = (o: Open): P2[] => [[o.u - o.hw, o.z0], [o.u + o.hw, o.z0], ...head(o).reverse()]

/** A flush panel filling an opening. */
export const pane = (p: Part, w: Wall, o: Open, off = 0.05) => poly(p, loop(o).map(([u, z]) => w.at(u, z, off)), w.n)

/** A band of width t round an opening's head, down its jambs to `from`. */
export function surround(p: Part, w: Wall, o: Open, t: number, proud = 0.12, from = o.z0, sides = true) {
  const outer = { ...o, hw: o.hw + t, rise: o.rise ? o.rise + t : 0, zs: o.rise ? o.zs : o.zs + t }
  const I: P2[] = [[o.u - o.hw, from], ...head(o), [o.u + o.hw, from]]
  const O: P2[] = [[o.u - o.hw - t, from], ...head(outer), [o.u + o.hw + t, from]]
  for (let i = 0; i < I.length - 1; i++) {
    poly(p, [w.at(...I[i], proud), w.at(...I[i + 1], proud), w.at(...O[i + 1], proud), w.at(...O[i], proud)], w.n)
    if (!sides) continue
    const mx = (O[i][0] + O[i + 1][0]) / 2 - o.u, mz = (O[i][1] + O[i + 1][1]) / 2 - o.zs
    poly(p, [w.at(...O[i]), w.at(...O[i + 1]), w.at(...O[i + 1], proud), w.at(...O[i], proud)], w.dir(mx || 0.01, i === 0 || i === I.length - 2 ? 0 : Math.max(mz, 0.01)))
  }
}

/** Upright bars dividing an opening into lights, and level ones across it. */
export function bars(p: Part, w: Wall, o: Open, ups: number[], levels: number[] = [], t = 0.14, off = 0.09, stop = Infinity) {
  const h = head(o)
  for (const x of ups) {
    const a = o.u + x - t / 2, b = a + t, za = Math.min(zAt(h, a), stop), zb = Math.min(zAt(h, b), stop)
    poly(p, [w.at(a, o.z0, off), w.at(b, o.z0, off), w.at(b, zb, off), w.at(a, za, off)], w.n)
  }
  for (const z of levels) poly(p, [w.at(o.u - o.hw, z - t / 2, off), w.at(o.u + o.hw, z - t / 2, off), w.at(o.u + o.hw, z + t / 2, off), w.at(o.u - o.hw, z + t / 2, off)], w.n)
}

/** A flat ring or arc in a wall, angles in degrees anticlockwise from the right. */
export function arc(p: Part, w: Wall, u: number, z: number, r: number, t: number, off = 0.1, n = 12, a0 = 0, a1 = 360) {
  const P = (k: number, q: number) => { const a = ((a0 + ((a1 - a0) * k) / n) * Math.PI) / 180; return w.at(u + q * Math.cos(a), z + q * Math.sin(a), off) }
  for (let k = 0; k < n; k++) poly(p, [P(k, r), P(k, r + t), P(k + 1, r + t), P(k + 1, r)], w.n)
}
export function disc(p: Part, w: Wall, u: number, z: number, r: number, off = 0.05, n = 12) {
  poly(p, Array.from({ length: n }, (_, k) => w.at(u + r * Math.cos((2 * Math.PI * k) / n), z + r * Math.sin((2 * Math.PI * k) / n), off)), w.n)
}

let thinBottoms = true
/** Whether shallow blocks get an underside: the low model, never seen from below, goes without. */
export const undersides = (on: boolean) => { thinBottoms = on }
/** A block standing proud of a wall; `slope` drops the front of its top. */
export function block(p: Part, w: Wall, u0: number, u1: number, z0: number, z1: number, o0: number, o1: number, slope = 0, bottom = o1 > 0.45 || thinBottoms) {
  const f = z1 - slope
  poly(p, [w.at(u0, z0, o1), w.at(u1, z0, o1), w.at(u1, f, o1), w.at(u0, f, o1)], w.n)
  poly(p, [w.at(u0, z0, o0), w.at(u0, z0, o1), w.at(u0, f, o1), w.at(u0, z1, o0)], w.dir(-1, 0))
  poly(p, [w.at(u1, z0, o0), w.at(u1, z0, o1), w.at(u1, f, o1), w.at(u1, z1, o0)], w.dir(1, 0))
  poly(p, [w.at(u0, f, o1), w.at(u1, f, o1), w.at(u1, z1, o0), w.at(u0, z1, o0)], [w.n[0] * 0.01, w.n[1] * 0.01, 1])
  if (bottom) poly(p, [w.at(u0, z0, o1), w.at(u1, z0, o1), w.at(u1, z0, o0), w.at(u0, z0, o0)], [0, 0, -1])
}

/** A wall sheet with openings cut right through it; `top` is a level or a line. `flip` faces it inward. */
export function sheet(p: Part, w: Wall, u0: number, u1: number, z0: number, top: number | P2[], holes: Open[] = [], o = 0, flip = false) {
  const line: P2[] = typeof top === 'number' ? [[u0, top], [u1, top]] : top
  const cuts = new Set([u0, u1])
  for (const [u] of line) cuts.add(u)
  for (const h of holes) for (const [u] of head(h)) cuts.add(u)
  const us = [...cuts].filter((u) => u >= u0 - 1e-6 && u <= u1 + 1e-6).sort((a, b) => a - b)
  const hint: V3 = flip ? [-w.n[0], -w.n[1], 0] : w.n
  for (let i = 0; i < us.length - 1; i++) {
    const a = us[i], b = us[i + 1], m = (a + b) / 2
    if (b - a < 1e-5) continue
    let la = z0, lb = z0
    const put = (ha: number, hb: number) => poly(p, [w.at(a, la, o), w.at(b, lb, o), w.at(b, hb, o), w.at(a, ha, o)], hint)
    for (const h of holes.filter((q) => m > q.u - q.hw && m < q.u + q.hw).sort((q, r) => q.z0 - r.z0)) {
      if (h.z0 > z0) put(h.z0, h.z0)
      const H = head(h)
      la = zAt(H, a); lb = zAt(H, b)
    }
    put(zAt(line, a), zAt(line, b))
  }
}
/** The sides of an opening through a wall, from o0 back to o1. */
export function reveal(p: Part, w: Wall, h: Open, o0: number, o1: number, sill = true) {
  const pts: P2[] = [[h.u - h.hw, h.z0], ...head(h), [h.u + h.hw, h.z0]]
  if (sill) pts.push(pts[0])
  const cz = (h.z0 + h.zs) / 2
  for (let i = 0; i < pts.length - 1; i++) {
    const [a, b] = [pts[i], pts[i + 1]]
    if (Math.hypot(a[0] - b[0], a[1] - b[1]) < 1e-5) continue
    const level = Math.abs(a[1] - b[1]) < 1e-5 && a[1] === h.z0
    const up = Math.abs(a[0] - b[0]) < 1e-5
    poly(p, [w.at(...a, o0), w.at(...b, o0), w.at(...b, o1), w.at(...a, o1)], level ? [0, 0, 1] : w.dir(h.u - (a[0] + b[0]) / 2, up ? 0 : Math.min(cz - (a[1] + b[1]) / 2, -0.01)))
  }
}

/** An upright box; `cap` draws its top, `base` its underside. */
export function box(p: Part, x0: number, x1: number, y0: number, y1: number, z0: number, z1: number, cap = true, base = false) {
  const r = (z: number): V3[] => [[x0, y0, z], [x1, y0, z], [x1, y1, z], [x0, y1, z]]
  p.loft([r(z0), r(z1)])
  if (cap) p.cap(r(z1), true)
  if (base) p.cap(r(z0), false)
}
/** The four walls of a rectangle, in the order south, east, north, west. */
export const sides = (x0: number, x1: number, y0: number, y1: number) => [
  new Wall([x0, y0], [x1, y0]), new Wall([x1, y0], [x1, y1]), new Wall([x1, y1], [x0, y1]), new Wall([x0, y1], [x0, y0]),
]
/** A square-cut beam from a to b, `t` thick across `out` and `h` deep. */
export function beam(p: Part, a: V3, b: V3, out: V3, t: number, h: number, ends = true) {
  const o = (q: V3, k: number, z: number): V3 => [q[0] + out[0] * k, q[1] + out[1] * k, q[2] + z]
  const run = sub(b, a), up: V3 = [0, 0, 1]
  const A = [o(a, 0, 0), o(a, t, 0), o(a, t, h), o(a, 0, h)], B = [o(b, 0, 0), o(b, t, 0), o(b, t, h), o(b, 0, h)]
  const neg = (v: V3): V3 => [-v[0], -v[1], -v[2]]
  ;([[0, 1, [0, 0, -1]], [1, 2, out], [2, 3, up], [3, 0, neg(out)]] as [number, number, V3][]).forEach(([i, j, n]) => poly(p, [A[i], A[j], B[j], B[i]], n))
  if (ends) { poly(p, A, neg(run)); poly(p, B, run) }
}
/** A gabled roof along x or y: ridge at c, and each eave's distance from it and height. */
export function gabled(p: Part, along: 'x' | 'y', c: number, a0: number, a1: number, ridge: number, lo: P2, hi: P2, t = 0.3, soffit = 0.7) {
  const P = (a: number, k: number, z: number): V3 => (along === 'x' ? [a, c + k, z] : [c + k, a, z])
  const N = (k: number, z: number): V3 => (along === 'x' ? [0, k, z] : [k, 0, z])
  for (const [s, [w, z]] of [[-1, lo], [1, hi]] as [number, P2][]) {
    poly(p, [P(a0, 0, ridge), P(a1, 0, ridge), P(a1, s * w, z), P(a0, s * w, z)], N(s * 0.1, 1))
    if (t) {
      poly(p, [P(a0, s * w, z), P(a1, s * w, z), P(a1, s * w, z - t), P(a0, s * w, z - t)], N(s, 0))
      poly(p, [P(a0, s * w, z - t), P(a1, s * w, z - t), P(a1, s * (w - soffit), z - t), P(a0, s * (w - soffit), z - t)], [0, 0, -1])
    }
  }
}
/** A gabled end wall with its two sloping copings. */
export function gableEnd(wall: Part, cope: Part, w: Wall, u0: number, u1: number, z0: number, kneel: number, apex: number, back: number, holes: Open[] = [], c = 0.45) {
  const m = (u0 + u1) / 2
  sheet(wall, w, u0, u1, z0, [[u0, kneel], [m, apex], [u1, kneel]], holes)
  const n: V3 = [-w.n[0], -w.n[1], 0]
  sheet(wall, w, u0, u1, kneel - 1.5, [[u0, kneel], [m, apex], [u1, kneel]], [], -back, true)
  for (const [u, s] of [[u0, -1], [u1, 1]] as P2[]) {
    beam(cope, w.at(u + s * 0.1, kneel - 0.1, 0.15), w.at(m, apex, 0.15), n, back + 0.25, c)
    block(cope, w, Math.min(u + s * 0.15, u - s * 1.3 * c), Math.max(u + s * 0.15, u - s * 1.3 * c), kneel - 1.3 * c, kneel + c * 0.9, -back - 0.1, 0.22)
    poly(wall, [w.at(u, z0, 0), w.at(u, kneel, 0), w.at(u, kneel, -back), w.at(u, z0, -back)], w.dir(s, 0))
  }
}

export type Mats = { part: Part; material: MaterialSpec }[]
export function emit(id: string, name: string, parts: Mats, meta: Record<string, unknown>, detail: boolean) {
  const glb = writeGlb(name, parts, meta), file = `models/${id}${detail ? '.detail' : ''}.glb`
  writeFileSync(join(import.meta.dir, '..', file), glb)
  const t = parts.reduce((s, q) => s + q.part.triangles, 0)
  console.log(file, t, 'triangles', readFileSync(join(import.meta.dir, '..', file)).length, 'bytes', parts.map((q) => `${q.material.name} ${q.part.triangles}`).join(', '))
  if (t > (detail ? 40000 : 6500)) throw new Error('over budget')
}
/** A part whose heights are written above the terrain datum and stored above the model's base. */
export class Sunk extends Part {
  constructor(private g: number) { super() }
  override tri(a: V3, b: V3, c: V3, ua?: number[], ub?: number[], uc?: number[], n?: V3[]) {
    if (n) return super.tri(a, b, c, ua, ub, uc, n)
    const s = (q: V3): V3 => [q[0], q[1], Math.max(0, q[2] - this.g)]
    super.tri(s(a), s(b), s(c), ua, ub, uc)
  }
}

// ------------------------------------------------------------ the church
const G = 0.65 // where the map stands the model's base, above the height datum
const X = 30.7 // the church's axis

function build(D: boolean) {
  undersides(D)
  const brick = new Sunk(G), stone = new Sunk(G), tile = new Sunk(G), copper = new Sunk(G), glass = new Sunk(G), wood = new Sunk(G)
  const n = D ? 10 : 6
  /** A stone-hooded window. */
  const win = (w: Wall, o: Open, hood = 0.22, from?: number) => {
    pane(glass, w, { n, ...o })
    if (hood) surround(stone, w, { n, ...o }, hood, 0.12, from ?? o.z0, D)
  }
  /** A square-headed sash window: `k` lights, with its label mould and sill. */
  const sash = (w: Wall, u: number, z0: number, z1: number, hw: number, k = 2) => {
    const o = { u, hw, z0, zs: z1 }
    pane(glass, w, o)
    if (!D) return
    surround(stone, w, o, 0.1, 0.09, z0, false)
    bars(stone, w, o, Array.from({ length: k - 1 }, (_, i) => -hw + (2 * hw * (i + 1)) / k), [z0 + (z1 - z0) * (k === 3 ? 0.62 : 0.5)], 0.1)
    block(stone, w, u - hw - 0.25, u + hw + 0.25, z1 + 0.12, z1 + 0.23, 0, 0.14)
    block(stone, w, u - hw - 0.12, u + hw + 0.12, z0 - 0.24, z0 - 0.04, 0, 0.14)
  }

  // The two towers, alike in height; `s` is the side that faces away from the nave.
  const tower = (cx: number, s: number) => {
    const cy = -27.35
    const sq = (h: number) => sides(cx - h, cx + h, cy - h, cy + h)
    const bx = (p: Part, h: number, z0: number, z1: number, cap = true, base = false) => box(p, cx - h, cx + h, cy - h, cy + h, z0, z1, cap, base)
    bx(stone, 3.05, 0, 7.15)
    bx(brick, 2.9, 7.15, 11.0, false)
    bx(stone, 3.0, 10.9, 11.5, false, true)
    stone.loft([sq(3.0), sq(2.72)].map((q, i) => q.map((w) => w.at(0, i ? 12.2 : 11.5))))
    bx(brick, 2.6, 12.0, 24.0, false)
    const fs = sq(2.6)
    fs.forEach((w, i) => {
      // corner piers of the middle stage, under sloping caps
      if (D || i === 0 || i === (s > 0 ? 1 : 3)) for (const u of [0, 5.2 - 0.95]) block(brick, w, u, u + 0.95, 11.9, 15.0, 0, 0.13, 0, false), block(stone, w, u, u + 0.95, 14.9, 15.45, 0, 0.2, 0.3)
      const outer = i === (s > 0 ? 1 : 3)
      const L = 5.2, m = L / 2
      if (i === 0 || outer) for (const x of [-0.72, 0.72]) {
        const o = { u: m + x, hw: 0.36, z0: 12.3, zs: 14.8 }
        pane(glass, w, o)
        if (D) surround(stone, w, o, 0.12, 0.08, o.z0, false)
        bars(stone, w, o, [], [14.1], 0.2)
      }
      for (const x of [-0.98, 0, 0.98]) win(w, { u: m + x, hw: 0.23, z0: 18.25, zs: x ? 19.6 : 20.1, rise: 0.4, n: D ? 8 : 4 }, D ? 0.2 : i === 0 || outer ? 0.24 : 0, D ? 19.3 : 19.55)
      if (D) {
        // the string course the lancet hoods rise from
        for (const [a, b] of [[0, m - 1.45], [m + 1.45, L]]) block(stone, w, a, b, 19.3, 19.6, 0, 0.1)
        for (let k = 0; k < 9; k++) block(brick, w, 0.12 + k * 0.58, 0.44 + k * 0.58, 22.75, 23.7, 0, 0.26)
      }
    })
    const front = sq(2.6)[0]
    if (D) block(stone, front, 0.95, 4.25, 14.95, 15.4, 0, 0.1)
    disc(glass, front, 2.6, 16.5, 0.42, 0.08, D ? 16 : 10)
    arc(stone, front, 2.6, 16.5, 0.42, 0.26, 0.12, D ? 16 : 10)
    bx(stone, 2.68, 17.95, 18.22, true, true)
    bx(stone, 2.68, 22.4, 22.7, true, true)
    if (!D) bx(brick, 2.78, 22.7, 23.7, false)
    bx(brick, 2.9, 23.7, 24.05, false, true)
    stone.loft([[2.9, 24.05], [3.15, 24.4], [3.15, 24.75], [2.6, 25.05]].map(([h, z]) => sq(h).map((w) => w.at(0, z))))
    stone.cap(sq(2.9).map((w) => w.at(0, 24.05)), false)
    bx(stone, 2.6, 25.0, 25.05)
    // lower stage: a pair of lancets under one hood on the front, stepped lights on the outer side
    const low = sq(2.9)
    for (const x of [-0.45, 0.45]) pane(glass, low[0], { u: 2.9 + x, hw: 0.24, z0: 7.75, zs: 9.0, rise: 0.75, n })
    surround(stone, low[0], { u: 2.9, hw: 0.85, z0: 7.7, zs: 9.15, rise: 1.1, n }, 0.3, 0.14, 9.0, D)
    const south = (u: number) => (s > 0 ? u : 5.8 - u) // along the outer wall from its street end
    ;[[1.5, 7.9], [2.75, 8.6], [4.0, 9.2]].forEach(([u, z]) => {
      const o = { u: south(u), hw: 0.3, z0: z, zs: 10.6 }
      pane(glass, low[s > 0 ? 1 : 3], o)
      if (D) block(stone, low[s > 0 ? 1 : 3], o.u - 0.5, o.u + 0.5, z - 0.3, z - 0.02, 0, 0.16)
    })
    bx(stone, 3.1, 7.05, 7.5, false, true)
    stone.loft([sq(3.1), sq(2.9)].map((q, i) => q.map((w) => w.at(0, i ? 7.65 : 7.5))))

    // The open belfry: four walls with a broad arch in each, gablets, and the copper roof folded over them.
    const B = 2.0, T = 0.45, arch: Open = { u: B, hw: 0.97, z0: 25.15, zs: 26.55, rise: 0.95, n: D ? 12 : 8 }
    const eave = 28.05, gab = 29.45
    sq(B).forEach((w) => {
      sheet(brick, w, 0, 2 * B, 25, [[0, eave], [B, gab], [2 * B, eave]], [arch])
      reveal(brick, w, arch, 0, -T)
      sheet(brick, w, T, 2 * B - T, 25, eave, [arch], -T, true)
      surround(stone, w, arch, 0.24, 0.12, 26.4, D)
      block(stone, w, 0, 0.72, 25, 25.95, 0, 0.32, 0.4)
      block(stone, w, 2 * B - 0.72, 2 * B, 25, 25.95, 0, 0.32, 0.4)
      // the roof: from each gablet down to the corners, up to the point
      const e = 0.24, cz = eave - 0.15, tip: V3 = [cx, cy, 36.3]
      const c0 = w.at(-e, cz, e), c1 = w.at(2 * B + e, cz, e), g = w.at(B, gab + 0.12, e), gi = w.at(B, gab + 0.12, -0.3)
      poly(copper, [c0, gi, tip], [w.n[0], w.n[1], 0.5])
      poly(copper, [gi, c1, tip], [w.n[0], w.n[1], 0.5])
      poly(copper, [c0, g, gi], [...(w.dir(-0.5, 0).slice(0, 2) as P2), 1])
      poly(copper, [g, c1, gi], [...(w.dir(0.5, 0).slice(0, 2) as P2), 1])
      // fascia and soffit of the overhang
      for (const [a, b, ia, ib] of [[c0, g, w.at(0, eave - 0.2), w.at(B, gab - 0.1)], [g, c1, w.at(B, gab - 0.1), w.at(2 * B, eave - 0.2)]] as V3[][]) {
        const dn = (q: V3): V3 => [q[0], q[1], q[2] - 0.22]
        poly(copper, [a, b, dn(b), dn(a)], w.n)
        poly(copper, [dn(a), dn(b), ib, ia], [0, 0, -1])
      }
      if (D) for (const u of [0.55, 1.3, 2.0, 2.7, 3.45]) { // standing seams
        const base = u < B ? lerp(cz, gab, (u + e) / (B + e)) : lerp(gab, cz, (u - B) / (B + e)), k = 0.72
        const at = (t: number, du: number): V3 => { const q = w.at(u + du, base + 0.3, -0.12 + 0.06); return [lerp(q[0], cx, t) + w.n[0] * 0.05, lerp(q[1], cy, t) + w.n[1] * 0.05, lerp(q[2], 36.3, t) + 0.05] }
        poly(copper, [at(0, -0.05), at(0, 0.05), at(k, 0.02), at(k, -0.02)], [w.n[0], w.n[1], 0.5])
      }
    })
    poly(brick, sq(B - T).map((w) => w.at(0, eave)), [0, 0, -1])
    // finial
    const ring = (r: number, z: number): V3[] => Array.from({ length: 6 }, (_, k) => [cx + r * Math.cos((k * Math.PI) / 3), cy + r * Math.sin((k * Math.PI) / 3), z])
    copper.loft([[0.1, 35.9], [0.24, 36.25], [0.09, 36.45], [0.19, 36.7], [0.02, 37.25]].map(([r, z]) => ring(r, z)))
  }
  tower(X - 9.5, -1)
  tower(X + 9.5, 1)

  // ------------------------------------------------------------ the street front, a little proud of the towers
  const f = new Wall([X - 7.8, -30.75], [X + 7.8, -30.75]), c = 7.8
  const great: Open = { u: c, hw: 3.05, z0: 11.95, zs: 15.2, rise: 2.15, n: D ? 16 : 10 }
  gableEnd(brick, stone, f, 0, 2 * c, 7.2, 17.0, 24.0, 0.7)
  for (const [a, b] of [[-0.1, c - 4.4], [c + 4.4, 2 * c + 0.1]]) block(stone, f, a, b, 0, 7.15, -0.5, 0.12, 0.1, false)
  sheet(brick, f, c - 4.4, c + 4.4, 6, 7.2)
  block(stone, f, 0, 2 * c, 11.4, 11.85, 0, 0.12)
  for (const [a, b] of [[0, c - 3.85], [c + 3.85, 2 * c]]) block(stone, f, a, b, 15.4, 15.85, 0, 0.12)
  block(stone, f, c - 4.1, c + 4.1, 20.75, 21.1, 0, 0.12)
  for (const x of [-0.75, 0, 0.75]) win(f, { u: c + x, hw: 0.16, z0: 21.15, zs: x ? 21.95 : 22.2, rise: 0.3 }, 0.16, 21.6)
  pane(glass, f, great)
  surround(stone, f, { ...great, z0: 11.85 }, 0.6, 0.18, 15.4)
  if (D) surround(stone, f, great, 0.2, 0.1, 11.95, false)
  // five lights under round heads, a roundel over the middle one, forked bars beside it
  bars(stone, f, great, [-1.83, -0.61, 0.61, 1.83], [12.0], D ? 0.16 : 0.2, 0.1, 15.35)
  arc(stone, f, c, 16.3, D ? 0.56 : 0.5, D ? 0.13 : 0.2, 0.1, D ? 16 : 10)
  if (D) {
    for (const x of [-2.44, -1.22, 0, 1.22, 2.44]) arc(stone, f, c + x, 14.75, 0.54, 0.13, 0.1, 8, 0, 180)
    for (const q of [-1, 1]) {
      bars(stone, f, { ...great, u: c, z0: 15.3 }, [q * 0.72, q * 1.22, q * 1.83, q * 2.44], [], 0.12, 0.1)
      arc(stone, f, c + q * 1.83, 15.2, 1.2, 0.12, 0.1, 6, q > 0 ? 95 : 0, q > 0 ? 180 : 85)
    }
  }
  // the cross on the gable
  const cr = new Wall([X - 1, -30.55], [X + 1, -30.55])
  block(stone, cr, 0.84, 1.16, 24.3, 25.35, -0.28, 0)
  poly(stone, [cr.at(0.84, 24.3, -0.28), cr.at(1.16, 24.3, -0.28), cr.at(1.16, 25.35, -0.28), cr.at(0.84, 25.35, -0.28)], [0, 1, 0])
  block(stone, cr, 0.55, 1.45, 24.75, 25.02, -0.26, -0.02)
  poly(stone, [cr.at(0.55, 24.75, -0.26), cr.at(1.45, 24.75, -0.26), cr.at(1.45, 25.02, -0.26), cr.at(0.55, 25.02, -0.26)], [0, 1, 0])

  // the triple portal: three arches under three gablets, dark doors set back in them
  const P = 0.95, doors: Open[] = [[-2.95, 0.93, 0.92], [0, 1.2, 1.15], [2.95, 0.93, 0.92]].map(([x, hw, rise]) => ({ u: c + x, hw, z0: 6.2, zs: 8.65, rise, n: D ? 12 : 8 }))
  const crest: P2[] = [[-4.4, 9.35], [-2.95, 11.35], [-1.5, 9.8], [0, 11.85], [1.5, 9.8], [2.95, 11.35], [4.4, 9.35]].map(([x, z]) => [c + x, z])
  sheet(brick, f, c - 4.4, c + 4.4, 6.2, crest, doors, P)
  for (const [u, q] of [[c - 4.4, -1], [c + 4.4, 1]] as P2[]) poly(brick, [f.at(u, 6.2, 0), f.at(u, 6.2, P), f.at(u, 9.35, P), f.at(u, 9.35, 0)], f.dir(q, 0))
  for (let i = 0; i < crest.length - 1; i++) {
    const [a, b] = [crest[i], crest[i + 1]], q = Math.sign(a[1] - b[1])
    beam(stone, f.at(a[0], a[1] - 0.12, P + 0.1), f.at(b[0], b[1] - 0.12, P + 0.1), [0, 1, 0], P + 0.1, 0.24)
    void q
  }
  for (const d of doors) {
    reveal(stone, f, d, P, 0.02, false)
    surround(stone, f, d, 0.32, P + 0.12, 8.6, D)
    pane(wood, f, { ...d, zs: d.zs + 0.1, rise: 0 }, 0.06)
    pane(glass, f, { ...d, z0: d.zs + 0.1 }, 0.06)
    bars(stone, f, { ...d, z0: d.zs + 0.1 }, [], [d.zs + 0.12], 0.12, 0.1)
    if (D) for (const x of [-0.5, 0.5]) for (const z of [7.4]) pane(glass, f, { u: d.u + x * d.hw, hw: d.hw * 0.27, z0: z, zs: z + 0.6 }, 0.09)
  }
  for (const x of [-4.4, 4.4]) { // end buttresses under steep caps
    block(brick, f, c + x - 0.32, c + x + 0.32, 6.2, 9.9, 0, P + 0.2, 0, false)
    const b = [[-0.32, 0.45], [0.32, 0.45], [0.32, P + 0.25], [-0.32, P + 0.25]].map(([u, o]) => f.at(c + x + u, 9.85, o)), t = f.at(c + x, 11.15, 0.8)
    b.forEach((q, i) => { const r = b[(i + 1) % 4]; poly(stone, [q, r, t], [(q[0] + r[0]) / 2 - t[0], (q[1] + r[1]) / 2 - t[1], 0.3]) })
  }
  for (const [a, b] of [[-4.75, -3.88], [-2.02, -1.2], [1.2, 2.02], [3.88, 4.75]]) block(stone, f, c + a, c + b, 6.0, 7.35, 0, P + 0.14, 0.1)
  // steps, wider towards the pavement
  const N = D ? 9 : 4
  for (let i = 0; i < N; i++) {
    const t = i / N, z = lerp(6.2, 4.55, (i + 0) / N), w = 4.9 + 1.5 * t
    block(stone, f, c - w, c + w, 0, z, 0, P + 0.55 + (i * 3.0) / N, 0, false)
  }
  if (D) for (const x of [-1.55, 1.55]) for (const e of [0, 1]) { // the two stair rails
    const a = f.at(c + x, 6.2 + 0.9 - e * 0.45, P + 0.5), b = f.at(c + x, 4.6 + 0.9 - e * 0.45, P + 3.4)
    beam(wood, a, b, [1, 0, 0], 0.06, 0.06)
    if (!e) for (const t of [0, 0.5, 1]) box(wood, c + x + X - c - 0.0, c + x + X - c + 0.06, lerp(a[1], b[1], t) - 0.03, lerp(a[1], b[1], t) + 0.03, lerp(6.2, 4.55, t) - 0.3, lerp(a[2], b[2], t))
  }

  // ------------------------------------------------------------ nave, transepts and the rear wing
  const long = (x: number, s: number, y0: number, y1: number, z1: number) => (s > 0 ? new Wall([x, y0], [x, y1]) : new Wall([x, y1], [x, y0])) as Wall
  const NV = 11.4 // half width of the nave walls
  // starts just behind the towers' street faces (-29.95), under the back of the gable's coping
  gabled(tile, 'y', X, -29.94, -9.2, 23.3, [NV + 0.65, 11.95], [NV + 0.65, 11.95])
  for (const s of [-1, 1]) {
    const y0 = -24.6, y1 = -15.6, w = long(X + s * NV, s, y0, y1, 12), L = 9
    sheet(brick, w, 0, L, 7, 12.1)
    block(stone, w, 0, L, 0, 7.05, 0, 0.2, 0.12, false)
    if (D) block(stone, w, 0, L, 10.75, 11.0, 0, 0.1)
    for (let k = 0; D && k < 14; k++) block(brick, w, 0.2 + k * 0.63, 0.5 + k * 0.63, 11.35, 11.7, 0, 0.18)
    const at = (y: number) => (s > 0 ? y - y0 : y1 - y)
    for (const y of [-22.3, -18.0]) {
      const u = at(y), up: Open = { u, hw: 0.88, z0: 9.45, zs: 10.75, rise: 0.75, n }, lo = { u, hw: 0.85, z0: 7.35, zs: 9.0 }
      win(w, up, 0.28, 10.5)
      pane(glass, w, lo)
      bars(stone, w, up, [0], [], D ? 0.16 : 0.2)
      bars(stone, w, lo, [0], [], D ? 0.16 : 0.2)
      if (D) surround(stone, w, lo, 0.14, 0.09, lo.z0, false), block(stone, w, u - 1.05, u + 1.05, 9.05, 9.4, 0, 0.12)
    }
    const b = at(-20.15)
    block(brick, w, b - 0.3, b + 0.3, 0, 9.3, 0, 0.35, 0.05, false)
    block(stone, w, b - 0.33, b + 0.33, 9.2, 10.2, 0, 0.4, 0.75)
    // transept: a tall gable with the great window over three small ones
    const TX = s > 0 ? 13.2 : 12.6, ty0 = -15.75, ty1 = -2.65, g = long(X + s * TX, s, ty0, ty1, 0), W = ty1 - ty0
    gableEnd(brick, stone, g, 0, W, 7, 14.9, 23.6, 0.7)
    block(stone, g, -0.1, W + 0.1, 0, 7.05, -0.4, 0.2, 0.12, false)
    const big: Open = { u: W / 2, hw: 2.9, z0: 9.85, zs: 14.0, rise: 2.88, n: D ? 16 : 10 }
    pane(glass, g, big)
    surround(stone, g, big, 0.42, 0.16, 13.9)
    if (D) surround(stone, g, big, 0.16, 0.1, 9.85, false)
    block(stone, g, W / 2 - 3.2, W / 2 + 3.2, 9.4, 9.85, 0, 0.16)
    for (const [a, q] of [[0, W / 2 - 3.32], [W / 2 + 3.32, W]]) block(stone, g, a, q, 13.75, 14.1, 0, 0.1)
    bars(stone, g, big, [-1.12, 1.12], [], D ? 0.2 : 0.26, 0.1, 14.35)
    arc(stone, g, W / 2, 15.35, D ? 0.92 : 0.85, D ? 0.16 : 0.24, 0.1, D ? 16 : 8)
    for (const x of [-1.9, 1.9]) arc(stone, g, W / 2 + x, 14.65, D ? 0.56 : 0.5, D ? 0.13 : 0.2, 0.1, D ? 12 : 6)
    if (D) { arc(stone, g, W / 2, 13.2, 0.98, 0.14, 0.1, 10, 0, 180); for (const x of [-1.98, 1.98]) arc(stone, g, W / 2 + x, 12.95, 0.72, 0.14, 0.1, 8, 0, 180) }
    for (const x of [-2.0, 0, 2.0]) { const o = { u: W / 2 + x, hw: 0.68, z0: 7.4, zs: 9.05 }; pane(glass, g, o); if (D) surround(stone, g, o, 0.12, 0.09, o.z0, false), bars(stone, g, o, [0], [], 0.12) }
    for (const x of [-0.32, 0.32]) win(g, { u: W / 2 + x, hw: 0.13, z0: 19.2, zs: 20.0, rise: 0.25 }, D ? 0.12 : 0)
    if (D) block(stone, g, W / 2 - 2.6, W / 2 + 2.6, 18.75, 19.0, 0, 0.09)
    for (const u of [0, W - 0.75]) block(brick, g, u, u + 0.75, 0, 9.5, 0, 0.35, 0.05, false), block(stone, g, u - 0.02, u + 0.77, 9.4, 10.4, 0, 0.4, 0.8)
    // its side towards the street
    const r = s > 0 ? new Wall([X + NV, ty0], [X + TX, ty0]) : new Wall([X - TX, ty0], [X - NV, ty0])
    sheet(brick, r, 0, r.len, 0, 13.4)
    const back = s > 0 ? new Wall([X + TX, ty1], [X + NV, ty1]) : new Wall([X - NV, ty1], [X - TX, ty1])
    sheet(brick, back, 0, back.len, 0, 13.4)
  }
  gabled(tile, 'x', (-15.75 - 2.65) / 2, X - 12.1, X + 12.7, 23.0, [7.05, 13.0], [7.05, 13.0])
  // the arm behind the crossing, broader and lower
  // and closed at its north end by the rear roof's slope carried on up
  poly(tile, [[X, -9.2, 21.6], [X, 7.4, 21.6], [X - 3.3, 9.35, 19.3], [X - 14.9, 9.35, 11.2], [X - 14.9, -0.8, 11.2], [X - 12.2, -3.0, 13.09], [X - 12.2, -9.2, 13.09]], [-0.5, 0, 1])
  poly(tile, [[X, -9.2, 21.6], [X, 7.4, 21.6], [X + 3.36, 9.35, 19.3], [X + 12.7, 9.35, 12.9], [X + 12.7, -9.2, 12.9]], [0.5, 0, 1])
  poly(tile, [[X, 7.4, 21.6], [X - 3.3, 9.35, 19.3], [X + 3.36, 9.35, 19.3]], [0, 1, 1])
  for (const [x, s, z, y0, y1] of [[X - 14.9, -1, 11.2, -1.5, 3], [X + 12.7, 1, 12.9, -2.6, 1.6]]) { // its eaves
    poly(tile, [[x, y0, z], [x, y1, z], [x, y1, z - 0.3], [x, y0, z - 0.3]], [s, 0, 0])
    poly(tile, [[x, y0, z - 0.3], [x, y1, z - 0.3], [x - s * 1.2, y1, z - 0.3], [x - s * 1.2, y0, z - 0.3]], [0, 0, -1])
  }
  // rear wing: east gable, hipped at the west end
  const RY = 9.35, RE = 45.3
  {
    const [z, e, y0, y1, x0] = [19.3, 12.4, RY - 8.7, RY + 8.7, 15.2]
    poly(tile, [[22.6, RY, z], [RE - 0.3, RY, z], [RE - 0.3, y0, e], [17.4, y0, e]], [0, -0.5, 1])
    // the north slope stops short over the low flat roof between the corner bay and the gablet
    const xe = RE - 0.3, ym = 15, zm = 14.82, xm = 19.22, f0 = 24.5, f1 = 37.3, yo = 18.3, zo = 12.2
    poly(tile, [[22.6, RY, z], [xe, RY, z], [xe, ym, zm], [xm, ym, zm]], [0, 0.5, 1])
    poly(tile, [[xm, ym, zm], [f0, ym, zm], [f0, y1, e], [17.4, y1, e]], [0, 0.5, 1])
    poly(tile, [[f1, ym, zm], [xe, ym, zm], [xe, yo, zo], [f1, yo, zo]], [0, 0.5, 1])
    poly(tile, [[xe, 17.4, 12.9], [RE + 0.1, 17.4, 12.9], [RE + 0.1, yo, zo], [xe, yo, zo]], [0, 0.5, 1])
    sheet(brick, new Wall([f1, ym], [f0, ym]), 0, f1 - f0, 11.3, zm)
    sheet(brick, new Wall([f0, ym], [f0, y1]), 0, y1 - ym, 11.3, [[0, zm], [y1 - ym, e]])
    sheet(brick, new Wall([f1, yo], [f1, ym]), 0, yo - ym, 11.3, [[0, zo], [yo - ym, zm]])
    // the corner beyond the east gable
    sheet(brick, new Wall([RE, 18.2], [f1, 18.2]), 0, RE - f1, 11, zo)
    sheet(brick, new Wall([RE, 17.4], [RE, 18.2]), 0, 0.8, 0, 12.3)
    block(stone, new Wall([RE, 17.4], [RE, 18.2]), 0, 0.92, 0, 6.6, 0, 0.12, 0.08, false)
    poly(tile, [[22.6, RY, z], [17.4, y0, e], [x0, y0 + 1.2, 11.2], [x0, y1 - 1.2, 11.2], [17.4, y1, e]].slice(0, 5) as V3[], [-1, 0, 1])
    box(tile, 22.45, 22.75, RY - 0.15, RY + 0.15, z - 0.2, z + 0.8)
  }
  // its walls, all in one ring; the north side is seen only in the aerials, so it stays plain
  const ringPts: P2[] = [[18.1, -2.65], [15.7, 1.3], [15.7, 14.9], [14.7, 15.9], [14.7, 19.9], [17, 22.2], [21.2, 22.2], [24.5, 19.3], [24.5, 18.2], [RE, 18.2], [RE, 1.2], [42.9, 1.2], [42.9, -2.65]]
  const rw = ringPts.slice(0, -1).map((a, i) => new Wall(a, ringPts[i + 1])) // seen from inside: walls run clockwise
  for (const w of rw) {
    const o = new Wall([w.a[0] + w.d[0] * w.len, w.a[1] + w.d[1] * w.len], w.a), east = w.a[0] > 40
    const top = east && Math.abs(w.d[0]) < 0.1 && w.a[1] > 2 ? 0 : east ? 13.1 : w.a[1] > 18 && w.len > 15 ? 11.6 : 11.2
    // the splayed wall by the transept rises with the roof's edge
    if (top) sheet(brick, o, 0, o.len, 6.5, o.a[0] === 15.7 && o.a[1] === 1.3 ? [[0, 11.3], [o.len, 12.95]] : top)
    if (top) block(stone, o, -0.05, o.len + 0.05, 0, w.a[0] < 30 ? 5.2 : 6.6, 0, 0.12, 0.08, false), sheet(brick, o, 0, o.len, 5, 6.6)
  }
  { // the east gable: a five-light window between two pairs, a door under each pair
    const g = new Wall([RE, 1.2], [RE, 17.5]), W = 16.3, m = W / 2
    gableEnd(brick, stone, g, 0, W, 5.6, 13.3, 19.4, 0.7)
    block(stone, g, -0.1, W + 0.1, 0, 6.6, -0.4, 0.2, 0.12, false)
    const big: Open = { u: m, hw: 2.85, z0: 9.3, zs: 10.9, rise: 2.1, n: D ? 14 : 8 }
    pane(glass, g, big)
    surround(stone, g, big, 0.4, 0.15, 10.8)
    bars(stone, g, big, [-1.71, -0.57, 0.57, 1.71], [], D ? 0.15 : 0.22)
    if (D) for (const x of [-2.28, -1.14, 0, 1.14, 2.28]) arc(stone, g, m + x, x ? 11.0 : 11.6, 0.5, 0.11, 0.1, 6, 0, 180)
    for (const q of [-5.1, 5.1]) {
      const o: Open = { u: m + q, hw: 0.95, z0: 9.7, zs: 11.1, rise: 1.3, n }
      win(g, o, 0.3, 11.0)
      bars(stone, g, o, [0], [], D ? 0.15 : 0.2)
      const d: Open = { u: m + q, hw: 0.78, z0: 5.0, zs: 7.4, rise: 0.75, n }
      pane(glass, g, { ...d, z0: 7.35 }, 0.26)
      pane(stone, g, { ...d, rise: 0, zs: 7.35 }, 0.26)
      surround(stone, g, d, 0.4, 0.4, 5.0)
      const t: V3[] = [g.at(m + q - 1.35, 8.1, 0.4), g.at(m + q + 1.35, 8.1, 0.4), g.at(m + q, 9.7, 0.4)]
      poly(stone, [g.at(m + q - 1.25, 8.35, 0.3), g.at(m + q + 1.25, 8.35, 0.3), g.at(m + q, 9.75, 0.3)], g.n)
      void t
      poly(stone, [g.at(m + q - 1.25, 8.35, 0), g.at(m + q - 1.25, 8.35, 0.3), g.at(m + q, 9.75, 0.3), g.at(m + q, 9.75, 0)], g.dir(-1, 1))
      poly(stone, [g.at(m + q + 1.25, 8.35, 0), g.at(m + q + 1.25, 8.35, 0.3), g.at(m + q, 9.75, 0.3), g.at(m + q, 9.75, 0)], g.dir(1, 1))
      block(stone, g, m + q - 1.4, m + q + 1.4, 0, 5.0, 0, 1.1, 0, false)
      if (D) block(stone, g, m + q - 1.4, m + q + 1.4, 0, 4.6, 0, 1.5, 0, false), block(stone, g, m + q - 1.4, m + q + 1.4, 0, 4.2, 0, 1.9, 0, false)
    }
    for (const q of [-1.65, 1.65]) { const o = { u: m + q, hw: 1.25, z0: 6.7, zs: 8.5 }; pane(glass, g, o); bars(stone, g, o, [-0.42, 0.42], D ? [7.9] : [], D ? 0.12 : 0.18); if (D) surround(stone, g, o, 0.14, 0.09, o.z0, false) }
    for (const x of [-0.35, 0.35]) win(g, { u: m + x, hw: 0.13, z0: 15.5, zs: 16.2, rise: 0.25 }, D ? 0.12 : 0)
    block(stone, g, 0, m - 5.1 - 1.3, 10.9, 11.2, 0, 0.1)
    block(stone, g, m + 5.1 + 1.3, W, 10.9, 11.2, 0, 0.1)
    // the short bay between it and the transept
    const b = new Wall([42.9, -2.65], [42.9, 1.2]), o: Open = { u: 1.85, hw: 1.2, z0: 9.7, zs: 11.0, rise: 1.15, n }
    win(b, o, 0.32, 10.9)
    bars(stone, b, o, [-0.4, 0.4], [], D ? 0.13 : 0.2)
    const l = { u: 1.85, hw: 1.2, z0: 6.8, zs: 8.75 }
    pane(glass, b, l); bars(stone, b, l, [-0.4, 0.4], D ? [8.05] : [], D ? 0.13 : 0.2)
  }
  { // north-east gablet, the low flat roof beside it, and the north-west bay under its own hip
    gabled(tile, 'y', 40.8, 14.6, 18.6, 15.6, [3.6, 12.2], [3.6, 12.2], 0)
    sheet(brick, new Wall([44.4, 18.25], [37.2, 18.25]), 0, 7.2, 11, [[0, 12.2], [3.6, 15.4], [7.2, 12.2]])
    poly(stone, [[24.5, 15, 11.45], [37.3, 15, 11.45], [37.3, 18.2, 11.45], [24.5, 18.2, 11.45]], [0, 0, 1])
    const eave: P2[] = [[14.2, 15.4], [14.2, 20.1], [16.8, 22.75], [21.4, 22.75], [25.0, 19.5], [25.0, 15.0]], pk: V3 = [19.7, 17.3, 16.0]
    eave.forEach((a, i) => {
      const b = eave[(i + 1) % eave.length], m: V3 = [(a[0] + b[0]) / 2 - pk[0], (a[1] + b[1]) / 2 - pk[1], 0]
      poly(tile, [[...a, 11.3], [...b, 11.3], pk], [m[0], m[1], 6])
      if (i < 4) {
        poly(tile, [[...a, 11.3], [...b, 11.3], [...b, 11.0], [...a, 11.0]], m)
        const k = 0.85, j = (q: P2): V3 => [pk[0] + (q[0] - pk[0]) * k, pk[1] + (q[1] - pk[1]) * k, 11.0]
        poly(tile, [[...a, 11.0], [...b, 11.0], j(b), j(a)], [0, 0, -1])
      }
    })
    // windows of the west walls, two floors
    const dg = new Wall([15.7, 1.3], [18.1, -2.65]), wl = new Wall([15.7, 14.9], [15.7, 3.6])
    for (const [w, u, hw, k] of [[dg, 1.3, 0.75, 3], [dg, 3.4, 0.5, 2], [wl, 2.5, 0.75, 3], [wl, 6, 0.75, 3]] as [Wall, number, number, number][]) for (const [z0, z1] of [[5.5, 7.2], [8.3, 10.1]]) sash(w, u, z0, z1, hw, k)
    // chimney
    box(stone, 21.9, 23.2, -1.9, -0.6, 14, 20.6)
  }
  { // the copper ventilator on the crossing
    const cy = -9.2, sq = (h: number, z: number): V3[] => [[X - h, cy - h, z], [X + h, cy - h, z], [X + h, cy + h, z], [X - h, cy + h, z]]
    copper.loft([sq(0.75, 21.5), sq(0.75, 25.0)])
    copper.loft([sq(1.25, 25.0), sq(1.2, 25.25), sq(0.72, 26.3), sq(0.05, 28.7)])
    copper.cap(sq(1.25, 25.0), false)
    for (const w of sides(X - 0.75, X + 0.75, cy - 0.75, cy + 0.75)) {
      pane(wood, w, { u: 0.75, hw: 0.5, z0: 23.4, zs: 24.75 })
      if (D) for (let k = 0; k < 4; k++) block(copper, w, 0.25, 1.25, 23.5 + k * 0.32, 23.64 + k * 0.32, 0.04, 0.12, 0.06)
    }
  }

  // ------------------------------------------------------------ the education wings round the lawn
  /** A parapeted brick block: walls, base course, coping, string. */
  const wing = (x0: number, x1: number, y0: number, y1: number, top: number, base = 4.9) => {
    box(brick, x0, x1, y0, y1, 0, top - 0.25, false)
    box(stone, x0 - 0.1, x1 + 0.1, y0 - 0.1, y1 + 0.1, top - 0.25, top, true, true)
    if (D) for (const w of sides(x0, x1, y0, y1)) block(stone, w, 0, w.len, base - 0.22, base, 0, 0.1, 0.06), block(brick, w, 0, w.len, top - 1.0, top - 0.86, 0, 0.09)
  }
  const deck = (r0: number[], r1: number[], z0: number, z1: number) => {
    const q = ([x0, x1, y0, y1]: number[], z: number): V3[] => [[x0, y0, z], [x1, y0, z], [x1, y1, z], [x0, y1, z]]
    tile.loft([q(r0, z0), q(r1, z1)])
    stone.cap(q(r1, z1), true)
  }
  /** A stepped gable with a square block at its peak. */
  const peak = (w: Wall, a: number, b: number, z: number, top: number, hw: number, o: number) => {
    const m = (a + b) / 2, line: P2[] = [[a, z], [m - hw, top - 0.9], [m - hw, top], [m + hw, top], [m + hw, top - 0.9], [b, z]]
    for (const [off, flip] of [[o, false], [o - 0.45, true]] as [number, boolean][]) {
      sheet(brick, w, a, m - hw, z - 0.3, line.slice(0, 2), [], off, flip)
      sheet(brick, w, m - hw, m + hw, z - 0.3, top, [], off, flip)
      sheet(brick, w, m + hw, b, z - 0.3, line.slice(4), [], off, flip)
    }
    const nn: V3 = [-w.n[0], -w.n[1], 0]
    beam(stone, w.at(a, z, o + 0.08), w.at(m - hw, top - 0.9, o + 0.08), nn, 0.61, 0.22)
    beam(stone, w.at(m + hw, top - 0.9, o + 0.08), w.at(b, z, o + 0.08), nn, 0.61, 0.22)
    beam(stone, w.at(m - hw - 0.08, top - 0.05, o + 0.08), w.at(m + hw + 0.08, top - 0.05, o + 0.08), nn, 0.61, 0.25)
    for (const [u, s] of [[m - hw, -1], [m + hw, 1]] as P2[]) poly(brick, [w.at(u, top - 0.9, o), w.at(u, top, o), w.at(u, top, o - 0.45), w.at(u, top - 0.9, o - 0.45)], w.dir(s, 0))
    pane(wood, w, { u: m, hw: 0.17, z0: top - 2.35, zs: top - 1.0 }, o + 0.05)
  }
  { // the middle building: the welcome centre
    wing(-18.9, 6, -0.4, 14.2, 11.1)
    wing(-15.6, 2.2, -2.6, 0.5, 11.2)
    deck([-18.4, 5.5, 0.1, 13.7], [-15.0, 2.2, 3.6, 10.9], 11.05, 14.4)
    deck([-15.1, 1.7, -2.1, 3.6], [-11.6, -1.4, 1.6, 3.6], 11.15, 14.4)
    const w = new Wall([-15.6, -2.6], [2.2, -2.6]), m = 8.6 // u of the entrance axis, x -7.0
    block(brick, w, m - 2.75, m + 2.75, 0, 11.3, 0, 0.5, 0, false)
    peak(w, m - 2.75, m + 2.75, 11.3, 13.5, 0.42, 0.5)
    for (const x of [-2.6, 2.6]) block(brick, w, m + x - 0.4, m + x + 0.4, 0, 7.0, 0.4, 0.95, 0.05, false), block(stone, w, m + x - 0.42, m + x + 0.42, 6.9, 7.6, 0.4, 1.0, 0.55), block(stone, w, m + x - 0.18, m + x + 0.18, 9.3, 11.9, 0.4, 0.72, 0.2)
    const a: Open = { u: m, hw: 1.35, z0: 4.1, zs: 5.6, rise: 1.0, n: D ? 12 : 8 }
    block(stone, w, m - 1.95, m + 1.95, 4.0, 7.25, 0.4, 0.62)
    pane(wood, w, a, 0.67)
    surround(stone, w, a, 0.28, 0.74, 4.1)
    if (D) block(stone, w, m - 2.1, m + 2.1, 0, 3.95, 0.5, 1.2, 0, false), block(stone, w, m - 2.4, m + 2.4, 0, 3.75, 0.5, 1.6, 0, false)
    const bay = new Wall([-15.6, -3.1], [2.2, -3.1])
    sash(bay, m, 8.65, 10.25, 1.0, 3)
    block(stone, bay, m - 1.3, m + 1.3, 8.2, 8.6, 0, 0.35, 0)
    for (const x of [-13.0, -0.85]) for (const [z0, z1] of [[4.95, 6.75], [8.4, 10.05]]) sash(w, x + 15.6, z0, z1, 1.1, 3)
    const v = new Wall([-18.9, -0.4], [6, -0.4])
    for (const x of [-17.35, 4.1]) for (const [z0, z1] of [[4.75, 6.5], [8.1, 10.0]]) sash(v, x + 18.9, z0, z1, 0.72, 2)
  }
  /** An open arcade under a flat roof, arches on both long sides. */
  const arcade = (x0: number, x1: number, y0: number, y1: number, k: number, hw: number, floor: number, top: number, back: boolean) => {
    const L = x1 - x0, holes = Array.from({ length: k }, (_, i) => ({ u: (L * (i + 0.5)) / k, hw, z0: floor, zs: floor + 0.75, rise: 1.15, n: D ? 10 : 4 }))
    const T = 0.4
    for (const w of back ? [new Wall([x0, y0], [x1, y0]), new Wall([x1, y1], [x0, y1])] : [new Wall([x0, y0], [x1, y0])]) {
      sheet(brick, w, 0, L, 0, top - 0.25, holes)
      sheet(brick, w, 0, L, floor, top - 0.6, holes, -T, true)
      for (const h of holes) { reveal(brick, w, h, 0, -T); if (D) surround(stone, w, h, 0.14, 0.06, floor + 0.75, false) }
      block(stone, w, 0, L, top - 0.25, top, -T, 0.12)
      if (D) for (let i = 1; i < k; i++) block(stone, w, (L * i) / k - 0.14, (L * i) / k + 0.14, top - 1.05, top + 0.25, 0, 0.26, 0.15)
      if (D) for (let i = 1; i < k; i++) block(stone, w, (L * i) / k - (L / k / 2 - hw) - 0.05, (L * i) / k + (L / k / 2 - hw) + 0.05, floor + 0.55, floor + 0.8, 0, 0.08)
    }
    poly(stone, [[x0, y0, top - 0.25], [x1, y0, top - 0.25], [x1, y1, top - 0.25], [x0, y1, top - 0.25]], [0, 0, 1])
    poly(stone, [[x0, y0, top - 0.6], [x1, y0, top - 0.6], [x1, y1, top - 0.6], [x0, y1, top - 0.6]], [0, 0, -1])
    poly(stone, [[x0, y0, floor], [x1, y0, floor], [x1, y1, floor], [x0, y1, floor]], [0, 0, 1])
  }
  arcade(6, 15.8, -0.2, 3.5, 4, 0.9, 4.4, 7.95, true)
  arcade(-25.1, -18.8, -0.9, 3.1, 3, 0.85, 4.6, 8.2, false)
  { // the two-storey link behind the western arcade
    wing(-25.2, -18.8, 3.1, 9.5, 10.95)
    const w = new Wall([-25.2, 3.1], [-18.8, 3.1])
    for (const u of [1.1, 3.25, 5.5]) sash(w, u, 8.65, 10.2, 0.45, 1)
    pane(wood, w, { u: 3.2, hw: 0.8, z0: 4.6, zs: 6.2, rise: 0.7, n }, 0.06)
    for (const u of [1.1, 5.3]) pane(glass, w, { u, hw: 0.5, z0: 5.1, zs: 6.6 })
    box(brick, -23.8, -22.6, 3.9, 4.9, 10.5, 13.5)
    box(stone, -23.95, -22.45, 3.75, 5.05, 13.5, 13.8, true, true)
    const e = new Wall([-25.1, -0.9], [-18.8, -0.9])
    for (let i = 0; i < (D ? 5 : 2); i++) block(stone, e, 1.9, 4.4, 0, 4.6 - i * (D ? 0.2 : 0.5), 0, 0.5 + i * (D ? 0.35 : 0.9), 0, false)
  }
  { // the west building, with a gabled bay on each long side and the oriel over its south door
    const x0 = -45.2, x1 = -24.9, y0 = -20.4, y1 = 8.7
    wing(x0, x1, y0, y1, 11.1)
    deck([x0 + 0.5, x1 - 0.5, y0 + 0.5, y1 - 0.4], [x0 + 4.1, x1 - 4.1, y0 + 4.2, y1 - 3.4], 11.05, 14.95)
    const E1 = new Wall([x1, y0], [x1, y1]), W1 = new Wall([x0, y1], [x0, y0]), S1 = new Wall([x0, y0], [x1, y0])
    const rows = [[5.6, 7.3], [8.65, 10.35]]
    for (const [w, a, b, f1] of [[E1, 0.7, 7.5, 1], [W1, y1 - y0 - 7.5, y1 - y0 - 0.7, -1]] as [Wall, number, number, number][]) {
      block(brick, w, a, b, 0, 11.2, 0, 0.5, 0, false)
      if (D) block(stone, w, a, b, 4.65, 4.9, 0.5, 0.62, 0.08)
      peak(w, a, b, 11.2, 14.45, 0.5, 0.5)
      const o = new Wall([w.a[0] + w.n[0] * 0.5, w.a[1]], [w.a[0] + w.n[0] * 0.5 + w.d[0] * 10, w.a[1] + w.d[1] * 10]), m = (a + b) / 2
      for (const x of [-1.7, 1.7]) for (const [z0, z1] of rows) sash(o, m + x, z0, z1, 0.65, 2)
      const at = (y: number) => (f1 > 0 ? y - y0 : y1 - y)
      const ys = f1 > 0 ? [-10.4, -7.4, -4.4] : [6.2, 2.5, -0.3, -3.3, -8.4, -11.5]
      for (const y of ys) for (const [z0, z1] of rows) sash(w, at(y), z0, z1, f1 > 0 ? 0.55 : 0.6, 2)
      if (f1 < 0) { // the car-park door under its lancet transom
        const d = at(-5.9)
        block(stone, w, d - 1.15, d + 1.15, 4.4, 7.95, 0, 0.14)
        pane(stone, w, { u: d, hw: 0.8, z0: 4.4, zs: 6.2 }, 0.18)
        for (const x of [-0.55, 0, 0.55]) pane(glass, w, { u: d + x, hw: 0.21, z0: 6.35, zs: 7.4, rise: 0.3, n: 4 }, 0.19)
        block(stone, w, d - 1.2, d + 1.2, 0, 4.4, 0, 1.4, 0, false)
        for (const x of [-0.55, 0.55]) sash(w, d + x, 8.65, 10.35, 0.4, 1)
        for (const y of [-0.8, -10.9]) { const o2 = { u: at(y), hw: 1.4, z0: 3.6, zs: 4.55 }; pane(glass, w, o2); if (D) bars(stone, w, o2, [-0.7, 0, 0.7], [], 0.1) }
      }
    }
    // south front
    const m = 10.15
    block(brick, S1, m - 2.9, m + 2.9, 0, 11.75, 0, 0.55, 0, false)
    block(stone, S1, m - 3.0, m + 3.0, 11.7, 11.95, -0.3, 0.65)
    for (const x of [-7.4, -4.5, 4.5, 7.4]) for (const [z0, z1] of rows) sash(S1, m + x, z0, z1, 0.62, 2)
    const d: Open = { u: m, hw: 1.05, z0: 5.2, zs: 6.95, rise: 0.8, n: D ? 10 : 6 }
    block(stone, S1, m - 1.6, m + 1.6, 5.1, 8.5, 0.4, 0.68)
    pane(wood, S1, { ...d, rise: 0 }, 0.72)
    surround(stone, S1, d, 0.3, 0.82, 5.2)
    const plan: P2[] = [[-1.35, 0.5], [-0.75, 1.45], [0.75, 1.45], [1.35, 0.5]]
    for (let i = 0; i < 3; i++) {
      const [a, b] = [plan[i], plan[i + 1]], p0 = S1.at(m + a[0], 0, a[1]), p1 = S1.at(m + b[0], 0, b[1]), w = new Wall([p0[0], p0[1]], [p1[0], p1[1]])
      sheet(stone, w, 0, w.len, 9.0, 12.0)
      pane(glass, w, { u: w.len / 2, hw: w.len / 2 - 0.13, z0: 9.15, zs: 10.5 })
      if (D) pane(brick, w, { u: w.len / 2, hw: w.len / 2 - 0.16, z0: 10.8, zs: 11.1, rise: 0.55, n: 6 })
      const q0 = S1.at(m + a[0] * 0.55, 8.4, 0.6), q1 = S1.at(m + b[0] * 0.55, 8.4, 0.6)
      poly(stone, [w.at(0, 9.0), w.at(w.len, 9.0), q1, q0], [w.n[0], w.n[1], -1])
    }
    poly(stone, plan.map(([u, o]) => S1.at(m + u, 12.0, o)), [0, 0, 1])
    for (let i = 0; i < (D ? 7 : 3); i++) block(stone, S1, m - 1.6, m + 1.6, 0, 5.1 - i * (D ? 0.22 : 0.55), 0, 1.6 + i * (D ? 0.33 : 0.85), 0, false)
  }
  // the flat-roofed block at the north-west corner, known only from the aerials
  wing(-48.8, -21.6, 8.7, 23.4, 8.9)
  wing(-39.5, -31.0, 23, 26, 8.6)
  return { brick, stone, tile, copper, glass, wood }
}

if (import.meta.main) {
  for (const D of [false, true]) {
    const p = build(D)
    emit('dur-duke-memorial-church', 'Duke Memorial United Methodist Church', [
      { part: p.brick, material: finish('buff-brick', 0xdac9a8) },
      { part: p.stone, material: finish('pale-granite', 0xdddad1) },
      { part: p.tile, material: finish('red-tile', 0xb8644e, 0.9) },
      { part: p.copper, material: PALETTE.copper },
      { part: p.glass, material: PALETTE.window },
      { part: p.wood, material: finish('dark-oak', 0x755445) },
    ], { osm: 'way/30840998', bearing: 0, height: 36.6 }, D)
  }
}
