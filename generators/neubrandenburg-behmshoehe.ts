/**
 * Aussichtsturm Behmshöhe, Neubrandenburg, Germany: a brick lookout tower of
 * 1905 on the bluff above the Tollensesee in the Nemerower Holz.
 *
 *   bun generators/neubrandenburg-behmshoehe.ts
 *
 * Frame: metres, z up, +y along the bearing (260 degrees): the front with the
 * portal and the balcony, towards the lake. z = 0 here is the ground at the
 * tower; everything is lifted by G at the end. The tower stands on the flat top
 * of the bluff: the state's bare earth is level to 0.1 m under it.
 *
 * Sources
 * - Wikimedia Commons photos:
 *   https://commons.wikimedia.org/wiki/File:Neubrandenburg-Aussichtsturm-Behmsh%C3%B6he-01.jpg
 *     LasseG, CC0, 2011-04-23 13:52 (south and east sides from the south-east)
 *   https://commons.wikimedia.org/wiki/File:Neubrandenburg-Aussichtsturm-Behmsh%C3%B6he-02.jpg
 *     LasseG, CC0, 2011-04-23 13:53 (the lake front)
 *   https://commons.wikimedia.org/wiki/File:NB-Aussichtsturm-Behmsh%C3%B6he-02-06-2008-211.jpg
 *     Botaurus-stellaris, public domain, 2008-06-02 (the top, from far off)
 * - https://de.wikipedia.org/wiki/Aussichtsturm_Behmsh%C3%B6he: 34 m high, by the
 *   architect Fehmer, opened 8/9 June 1905, listed 1992, restored by 1995.
 * - https://www.neubrandenburg-touristinfo.de/en/nature/look-out-tower-behmshoehe:
 *   34 m, 111 steps to the platform.
 * - (c) GeoBasis-DE/M-V, DOM1/DGM1 (1 m) and orthophoto DOP, geodaten-mv.de:
 *   ground, size of the platform (about 5.2 m across), direction of the sides.
 * - OpenStreetMap (ODbL), node/1798259898 (man_made=tower) and the paths and
 *   clearing around it: position. OSM has no building here.
 *
 * Position. In the state data the tower's axis is 3.3 m west and 1.2 m north of
 * the OSM node, but the OSM path past the tower lies about 3 m east of the same
 * path in the orthophoto. Against the mapped path the node is right to about
 * 1 m, so the anchor is the node; its true position is about 3 m further west.
 * Bearing: 259.6 from the platform's edges in the orthophoto (less 1.4 degrees
 * of grid convergence), 261 from the sun's shadows in photo 02 at its recorded
 * time; good to about 3 degrees. The same sun settles which side is which.
 *
 * Measured in photos 01 and 02, whose cameras were solved together against one
 * set of dimensions (most points within 4 px of 1707): the 4.36 m square shaft,
 * the buttresses, every opening, the arcade, balcony, portal, platform, turret.
 * The scale is set so that the vane ends at the published 34 m; the platform then
 * comes to 22.5 m, 111 steps of 20 cm, and 5.3 m across, as in the orthophoto.
 * Estimated: how far the portal and balcony stand out (from their shadows),
 * depths of the recesses, the tile roof below the merlons, 22 merlons.
 * Invented: the foot of the portal, which no photo shows (door sill at the
 * plinth's top, with steps), and the direction of the vane.
 *
 * Doubts
 * - The north side is not in any photo: it has the arcade, as the other three,
 *   and no windows. The east side is in deep shade; no windows show in it.
 * - The turret has a window on the south and west and, by the light seen through
 *   it in 2008, one opposite; all four axes get one. The way out onto the
 *   platform is not seen.
 * - Left out: window bars, brick patterns, a small stub in the portal's niche.
 */
import { writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { closeBacks } from './close-backs'
import { Part, writeGlb, type MaterialSpec, type V3 } from './mesh'
import { finish, PALETTE } from './palette'

const ID = 'neubrandenburg-behmshoehe'
const G = 0.2 // how far the plinth runs on below the ground at the tower: the map stands the model on the lowest ground around it, 0.2 m lower

const A = 2.18 // half the shaft
const PL = 0.78 // plinth
const OUT = 0.47, BW = 1.7 // the arcade blocks: projection, half width
const DECK = 22.46, DB = 22.3 // the platform's coping, top and bottom
const SPR = 21.42, HEAD = 21.57, CROWN = 21.69, NW = 0.36, NX = 0.97 // the three tall niches of a side

type UZ = [number, number]
type Hole = { p: UZ[]; depth: number; back?: Part; skip?: number } // skip: an edge of the hole that gets no side

function build(D: boolean) {
  const m = { brick: new Part(), white: new Part(), tile: new Part(), grey: new Part(), dark: new Part(), win: new Part() }

  /** A vertical face: `n` points out of it, u runs to the right as seen from outside, d out along n from the tower's axis. */
  const face = (deg: number) => {
    const a = (deg * Math.PI) / 180, n = [Math.cos(a), Math.sin(a)], u = [-n[1], n[0]]
    const at = (x: number, d: number, z: number): V3 => [n[0] * d + u[0] * x, n[1] * d + u[1] * x, z]
    /** A box in the face's frame; `skip` names faces left out: l r (sides), f k (front, back), b t. */
    const box = (p: Part, x0: number, x1: number, d0: number, d1: number, z0: number, z1: number, skip = '') => {
      const v = (i: number, j: number, k: number) => at(i ? x1 : x0, j ? d1 : d0, k ? z1 : z0)
      if (!skip.includes('f')) p.quad(v(0, 1, 0), v(1, 1, 0), v(1, 1, 1), v(0, 1, 1))
      if (!skip.includes('k')) p.quad(v(1, 0, 0), v(0, 0, 0), v(0, 0, 1), v(1, 0, 1))
      if (!skip.includes('r')) p.quad(v(1, 1, 0), v(1, 0, 0), v(1, 0, 1), v(1, 1, 1))
      if (!skip.includes('l')) p.quad(v(0, 0, 0), v(0, 1, 0), v(0, 1, 1), v(0, 0, 1))
      if (!skip.includes('t')) p.quad(v(0, 1, 1), v(1, 1, 1), v(1, 0, 1), v(0, 0, 1))
      if (!skip.includes('b')) p.quad(v(0, 0, 0), v(1, 0, 0), v(1, 1, 0), v(0, 1, 0))
    }
    /** A flat wall with holes. Every hole has closed sides and, unless open, a back. */
    const wall = (p: Part, x0: number, x1: number, z0: number, z1: number, d: number, holes: Hole[]) => {
      const us = [...new Set([x0, x1, ...holes.flatMap((h) => h.p.map((q) => q[0]))])].sort((a, b) => a - b)
      const span = (h: Hole, x: number, lo: number, hi: number): UZ | null => {
        const xs = h.p.map((q) => q[0])
        if (Math.min(...xs) > lo + 1e-9 || Math.max(...xs) < hi - 1e-9) return null
        // the hole's edges over this strip, read at x
        const zs: number[] = []
        h.p.forEach((a, i) => {
          const b = h.p[(i + 1) % h.p.length], l = Math.min(a[0], b[0]), r = Math.max(a[0], b[0])
          if (l <= lo + 1e-9 && r >= hi - 1e-9) zs.push(a[1] + ((b[1] - a[1]) * (x - a[0])) / (b[0] - a[0]))
        })
        return [Math.min(...zs), Math.max(...zs)]
      }
      const quads: [number, number, UZ, UZ][] = [] // u0 u1, left z's, right z's
      const on = new Map<number, Set<number>>(us.map((u) => [u, new Set<number>()]))
      for (let i = 0; i + 1 < us.length; i++) {
        const [a, b] = [us[i], us[i + 1]]
        const cut = holes.map((h) => [span(h, a, a, b), span(h, b, a, b)] as const).filter((c) => c[0]).sort((p, q) => p[0]![0] - q[0]![0])
        let l = z0, r = z0
        for (const c of [...cut, [[z1, z1], [z1, z1]] as [UZ, UZ]]) {
          if (c[0]![0] - l > 1e-6 || c[1]![0] - r > 1e-6) quads.push([a, b, [l, c[0]![0]], [r, c[1]![0]]])
          l = c[0]![1]; r = c[1]![1]
        }
      }
      for (const [a, b, l, r] of quads) { l.forEach((z) => on.get(a)!.add(z)); r.forEach((z) => on.get(b)!.add(z)) }
      for (const [a, b, l, r] of quads) {
        const list = (u: number, s: UZ) => [...on.get(u)!].filter((z) => z > s[0] - 1e-9 && z < s[1] + 1e-9).sort((p, q) => p - q)
        const L = list(a, l), R = list(b, r)
        let i = 0, j = 0
        while (i + 1 < L.length || j + 1 < R.length) {
          if (j + 1 >= R.length || (i + 1 < L.length && L[i + 1] < R[j + 1])) { p.tri(at(a, d, L[i]), at(b, d, R[j]), at(a, d, L[i + 1])); i++ }
          else { p.tri(at(a, d, L[i]), at(b, d, R[j]), at(b, d, R[j + 1])); j++ }
        }
      }
      for (const h of holes) {
        h.p.forEach((a, i) => {
          const b = h.p[(i + 1) % h.p.length]
          if (h.skip === i) return
          p.quad(at(a[0], d, a[1]), at(b[0], d, b[1]), at(b[0], d - h.depth, b[1]), at(a[0], d - h.depth, a[1]))
        })
        if (h.back) h.back.cap(h.p.map((q) => at(q[0], d - h.depth, q[1])), true)
      }
    }
    /** A profile in (d, z), counter-clockwise with d to the right, drawn out between two u's. */
    const prism = (p: Part, x0: number, x1: number, prof: UZ[], ends = true) => {
      prof.forEach((a, i) => {
        const b = prof[(i + 1) % prof.length]
        p.quad(at(x1, a[0], a[1]), at(x1, b[0], b[1]), at(x0, b[0], b[1]), at(x0, a[0], a[1]))
      })
      if (!ends) return
      const mid = prof[0] // star-shaped from its first point
      for (let i = 1; i + 1 < prof.length; i++) {
        p.tri(at(x0, ...mid), at(x0, ...prof[i]), at(x0, ...prof[i + 1]))
        p.tri(at(x1, ...mid), at(x1, ...prof[i + 1]), at(x1, ...prof[i]))
      }
    }
    return { at, box, wall, prism }
  }

  const rect = (x: number, h: number, z0: number, z1: number): UZ[] => [[x - h, z0], [x + h, z0], [x + h, z1], [x - h, z1]]
  /** An opening with a segmental head rising from `s` to `c`. */
  const seg = (x: number, h: number, z0: number, s: number, c: number, n: number): UZ[] => {
    const r = c - s, R = (h * h + r * r) / (2 * r), a = Math.asin(Math.min(1, h / R)) * (r > h ? -1 : 1)
    const head = Array.from({ length: n - 1 }, (_, i): UZ => { const t = a - (2 * a * (i + 1)) / n; return [x + R * Math.sin(t), c - R + R * Math.cos(t)] })
    return [[x - h, z0], [x + h, z0], [x + h, s], ...head, [x - h, s]]
  }
  /** The right-hand half of a pointed arch, foot to apex. */
  const lancet = (h: number, c: number, s: number, n: number): UZ[] => {
    const R = h + c, e = Math.acos(c / R)
    return Array.from({ length: n + 1 }, (_, i): UZ => [i === n ? 0 : R * Math.cos((e * i) / n) - c, s + R * Math.sin((e * i) / n)])
  }
  const mirror = (p: UZ[]) => p.map(([x, z]): UZ => [-x, z]).reverse()
  /** A corbelled bracket: from the wall at its foot out to `out` at the top, in courses close up. */
  const bracket = (z0: number, z1: number, out: number, courses: number): UZ[] => {
    const p: UZ[] = [[A - 0.05, z1], [A - 0.05, z0]]
    if (!D) return [...p, [A + 0.03, z0], [A + out, z1 - 0.12], [A + out, z1]]
    for (let i = 0; i < courses; i++) {
      const d = A + (out * (i + 1)) / courses
      p.push([d, z0 + ((z1 - z0) * i) / courses], [d, z0 + ((z1 - z0) * (i + 1)) / courses])
    }
    return p
  }

  const W = face(90), S = face(180), E = face(270), N = face(0) // named for where they look on the map
  const sides = [W, S, E, N], ARC = D ? 8 : 4

  // ---- the shaft, with the arcade under the platform on every side
  for (const f of sides) {
    const holes: Hole[] = []
    for (const x of [-NX, 0, NX]) {
      holes.push({ p: seg(x, NW, 18.65, HEAD, CROWN, ARC), depth: 0.18, back: m.white })
      if (D) for (const s of [-1, 1]) holes.push({ p: rect(x + s * 0.22, 0.14, 17.28, 17.95), depth: 0.16, back: m.white })
      else holes.push({ p: rect(x, NW, 17.28, 17.95), depth: 0.16, back: m.white })
    }
    if (f === W) {
      holes.push({ p: rect(0, 0.46, 13.38, 15.47), depth: 0.25, back: m.win, skip: 0 })
      const low = Array.from({ length: ARC + 1 }, (_, i): UZ => { const t = Math.PI * (1 + i / ARC); return [i === 0 ? -0.46 : i === ARC ? 0.46 : 0.46 * Math.cos(t), 8.94 + 0.44 * Math.sin(t)] })
      holes.push({ p: [...low, [0.46, 9.6], [-0.46, 9.6]], depth: 0.16, back: m.white })
    }
    if (f === S) {
      holes.push({ p: seg(0, 0.18, 1.84, 2.73, 2.79, D ? 4 : 2), depth: 0.2, back: m.win })
      holes.push({ p: seg(0, 0.18, 3.81, 5.17, 5.24, D ? 4 : 2), depth: 0.2, back: m.win })
      holes.push({ p: rect(0, 0.18, 13.98, 15.27), depth: 0.2, back: m.win })
    }
    f.wall(m.brick, -A, A, PL - 0.05, DB + 0.02, A, holes)

    // the projecting block over the niches, and the four corbelled piers that carry it
    f.wall(m.brick, -BW, BW, SPR, DB + 0.02, A + OUT, [-NX, 0, NX].map((x) => ({ p: seg(x, NW, SPR, HEAD, CROWN, ARC), depth: OUT, skip: 0 })))
    for (const s of [-1, 1]) {
      f.box(m.brick, s < 0 ? -BW : BW - 0.1, s < 0 ? -BW + 0.1 : BW, A - 0.02, A + OUT, SPR, DB + 0.02, s < 0 ? 'fkbtr' : 'fkbtl')
      f.prism(m.brick, s < 0 ? -BW : NX + NW, s < 0 ? -NX - NW : BW, bracket(20.3, SPR, OUT, 6))
      f.prism(m.brick, s < 0 ? -NX + NW : NW, s < 0 ? -NW : NX - NW, bracket(20.6, SPR, OUT, 5))
    }
  }

  // ---- platform: a coping that follows the blocks and the corners between them
  const e = 0.07, q = [[A + OUT + e, -BW - e], [A + OUT + e, BW + e], [A + e, BW + e], [A + e, A + e], [BW + e, A + e]]
  const plan = [0, 1, 2, 3].flatMap((k) => q.map(([x, y]) => { for (let i = 0; i < k; i++) [x, y] = [-y, x]; return [x, y] }))
  const ringAt = (z: number) => plan.map(([x, y]): V3 => [x, y, z])
  m.grey.loft([ringAt(DB), ringAt(DECK)])
  plan.forEach((_, i) => {
    const b = ringAt(DB), t = ringAt(DECK), j = (i + 1) % plan.length
    m.grey.tri([0, 0, DECK], t[i], t[j]); m.grey.tri([0, 0, DB], b[j], b[i])
  })

  /** A square bar between two points, closed at the ends. */
  const bar = (p: Part, a: V3, b: V3, h: number) => {
    const up = Math.abs(b[2] - a[2]) > 0.01, l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1
    const s: V3 = up ? [h, 0, 0] : [(-(b[1] - a[1]) * h) / l, ((b[0] - a[0]) * h) / l, 0], t: V3 = up ? [0, h, 0] : [0, 0, h]
    const c = (o: V3): V3[] => [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([i, j]): V3 => [o[0] + s[0] * i + t[0] * j, o[1] + s[1] * i + t[1] * j, o[2] + s[2] * i + t[2] * j])
    // rings wound counter-clockwise about the direction a to b
    const A0 = c(a), B0 = c(b)
    for (let i = 0; i < 4; i++) { const j = (i + 1) % 4; p.quad(A0[i], A0[j], B0[j], B0[i]) }
    p.quad(A0[3], A0[2], A0[1], A0[0]); p.quad(B0[0], B0[1], B0[2], B0[3])
  }
  /** Iron railing along a run of points: posts, two rails and, close up, uprights at about half their number. */
  const railing = (run: [number, number][], z: number, top: number, closed: boolean) => {
    const n = closed ? run.length : run.length - 1
    run.forEach(([x, y]) => bar(m.dark, [x, y, z - 0.03], [x, y, top], D ? 0.03 : 0.045))
    for (let i = 0; i < n; i++) {
      const [a, b] = [run[i], run[(i + 1) % run.length]], l = Math.hypot(b[0] - a[0], b[1] - a[1])
      const P = (t: number, h: number): V3 => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, h]
      bar(m.dark, P(0, top), P(1, top), D ? 0.035 : 0.045)
      if (!D) continue
      bar(m.dark, P(0, z + 0.12), P(1, z + 0.12), 0.02)
      const k = Math.round(l / 0.24)
      for (let j = 1; j < k; j++) bar(m.dark, P(j / k, z + 0.12), P(j / k, top), 0.014)
    }
  }
  const r0 = A + OUT - 0.05, r1 = BW - 0.05
  railing([[r0, -r1], [r0, r1], [r1, r0], [-r1, r0], [-r0, r1], [-r0, -r1], [-r1, -r0], [r1, -r0]], DECK, DECK + 1.13, true)

  // ---- the round turret: windows on the four axes, corbelled ring, merlons
  const RD = 1.83, half = Math.asin(0.215 / RD), per = D ? 10 : 5, zd = DECK - 0.03
  const angs: number[] = []
  for (let k = 0; k < 4; k++) for (let i = 0; i <= per; i++) angs.push((k * Math.PI) / 2 + half + ((Math.PI / 2 - 2 * half) * i) / per)
  const pt = (a: number, r: number, z: number): V3 => [r * Math.cos(a), r * Math.sin(a), z]
  const smooth = (p: Part, a: number, b: number, r: number, z0: number, z1: number) => {
    const n = (t: number): V3 => [Math.cos(t), Math.sin(t), 0]
    p.tri(pt(a, r, z0), pt(b, r, z0), pt(b, r, z1), undefined, undefined, undefined, [n(a), n(b), n(b)])
    p.tri(pt(a, r, z0), pt(b, r, z1), pt(a, r, z1), undefined, undefined, undefined, [n(a), n(b), n(a)])
  }
  const step = (p: Part, a: number, b: number, ra: number, rb: number, z: number) => // a level ledge between two radii
    ra < rb ? p.quad(pt(b, ra, z), pt(b, rb, z), pt(a, rb, z), pt(a, ra, z)) : p.quad(pt(a, rb, z), pt(a, ra, z), pt(b, ra, z), pt(b, rb, z))
  const RIM = 26.17, MER = 26.6 // foot and top of the merlons
  const ringZ: [number, number, number][] = D
    ? [[1.91, 25.2, 25.32], [1.87, 25.32, 25.56], [1.94, 25.56, 25.68], [2, 25.68, RIM]]
    : [[1.91, 25.2, 25.6], [2, 25.6, RIM]]
  const RI = 1.73, FL = 25.9 // inside of the parapet, and the gutter behind it
  angs.forEach((a, i) => {
    const b = i + 1 < angs.length ? angs[i + 1] : angs[0] + 2 * Math.PI
    if ((i + 1) % (per + 1) === 0) { // the segment that holds a window
      const z0 = 23.35, z1 = 24.6, c = (a + b) / 2, dp = 0.22
      const f = face((c * 180) / Math.PI), h = RD * Math.sin(half), d = RD * Math.cos(half)
      f.wall(m.brick, -h, h, zd, 25.22, d, [{ p: rect(0, h - 0.004, z0, z1), depth: dp, back: m.win }])
    } else smooth(m.brick, a, b, RD, zd, 25.22)
    let r = RD - 0.02
    for (const [R, z0, z1] of ringZ) { step(m.brick, a, b, r, R, z0); smooth(m.brick, a, b, R, z0, z1); r = R }
    step(m.brick, a, b, r, RI, RIM)
    m.brick.quad(pt(b, RI, FL), pt(a, RI, FL), pt(a, RI, RIM), pt(b, RI, RIM))
    step(m.grey, a, b, RI, 1, FL)
  })
  for (let k = 0; k < 22; k++) {
    const c = (2 * Math.PI * k) / 22, w = 0.078
    const block = (p: Part, r0: number, r1: number, w: number, z0: number, z1: number) => {
      const ring = (z: number) => [pt(c - w, r1, z), pt(c + w, r1, z), pt(c + w, r0, z), pt(c - w, r0, z)]
      p.loft([ring(z0), ring(z1)]); p.cap(ring(z1), true); p.cap(ring(z0), false)
    }
    if (D) { block(m.brick, RI + 0.01, 1.99, w, RIM - 0.02, MER - 0.07); block(m.grey, RI - 0.03, 2.04, w + 0.012, MER - 0.07, MER) }
    else block(m.brick, RI + 0.01, 1.99, w, RIM - 0.02, MER)
  }

  // ---- the eight-sided tiled roof with its ridges on the axes, metal tip, ball and vane
  const cone = (z: number) => 0.2 + (31 - z) * 0.245
  const oct = (r: number, z: number) => Array.from({ length: 8 }, (_, i) => pt((i * Math.PI) / 4, r, z))
  m.tile.loft([oct(cone(FL - 0.02), FL - 0.02), oct(0.2, 31)])
  if (D) for (let i = 0; i < 8; i++) { // ridge tiles
    const a = (i * Math.PI) / 4, f = face((a * 180) / Math.PI), lo = cone(FL), w = 0.075
    const foot = [f.at(-w, lo - 0.06, FL), f.at(0, lo + 0.06, FL), f.at(w, lo - 0.06, FL)], head = [f.at(-w, 0.15, 30.98), f.at(0, 0.24, 30.98), f.at(w, 0.15, 30.98)]
    for (const j of [0, 1]) m.tile.quad(foot[j], foot[j + 1], head[j + 1], head[j])
  }
  const lathe = (p: Part, prof: UZ[], n: number) => {
    for (let k = 0; k + 1 < prof.length; k++) for (let i = 0; i < n; i++) {
      const a = (2 * Math.PI * i) / n, b = (2 * Math.PI * (i + 1)) / n, [ra, za] = prof[k], [rb, zb] = prof[k + 1]
      const l = Math.hypot(ra - rb, zb - za), nn = (t: number): V3 => [(Math.cos(t) * (zb - za)) / l, (Math.sin(t) * (zb - za)) / l, (ra - rb) / l]
      if (ra > 0) p.tri(pt(a, ra, za), pt(b, ra, za), pt(b, rb, zb), undefined, undefined, undefined, [nn(a), nn(b), nn(b)])
      if (rb > 0) p.tri(pt(a, ra, za), pt(b, rb, zb), pt(a, rb, zb), undefined, undefined, undefined, [nn(a), nn(b), nn(a)])
    }
  }
  const nb = D ? 12 : 8
  lathe(m.grey, [[0, 30.92], [0.28, 30.92], [0.24, 31.05], [0.05, 31.92]], nb)
  lathe(m.grey, Array.from({ length: (D ? 8 : 4) + 1 }, (_, i): UZ => { const t = -Math.PI / 2 + (Math.PI * i) / (D ? 8 : 4); return [i === 0 || i === (D ? 8 : 4) ? 0 : 0.21 * Math.cos(t), 32.1 + 0.21 * Math.sin(t)] }), nb)
  bar(m.dark, [0, 0, 32.25], [0, 0, 34], D ? 0.025 : 0.04)
  if (D) { // the vane: a curved blade; which way it points is a guess
    const f = face(90), up: UZ[] = [], lo: UZ[] = []
    for (let i = 0; i <= 8; i++) { const t = i / 8, x = -0.4 + 0.75 * t, z = 32.95 + 1.4 * (t - 0.55) ** 2, w = 0.05 + 0.1 * Math.sin(Math.PI * t); up.push([x, z + w]); lo.push([x, z - w / 2]) }
    for (let i = 0; i < 8; i++) for (const s of [-1, 1]) {
      const d = 0.03 * s, P = ([x, z]: UZ) => f.at(x, d, z)
      if (s > 0) m.dark.quad(P(lo[i]), P(lo[i + 1]), P(up[i + 1]), P(up[i])); else m.dark.quad(P(lo[i + 1]), P(lo[i]), P(up[i]), P(up[i + 1]))
    }
    const rim = [...lo, ...up.reverse()]
    rim.forEach((a, i) => { const b = rim[(i + 1) % rim.length]; m.dark.quad(f.at(b[0], 0.03, b[1]), f.at(a[0], 0.03, a[1]), f.at(a[0], -0.03, a[1]), f.at(b[0], -0.03, b[1])) })
  }

  // ---- diagonal buttresses in two stages under sloping caps
  const C = A * Math.SQRT2, LOW = 4.86, TOP = 7.23
  for (const [deg, west] of [[45, 1], [135, 1], [225, 0], [315, 0]]) {
    const f = face(deg)
    const lw = 0.35, lr = C + 0.3, ur = C + 0.18, back = C - 0.75
    const cap = (d0: number, z0: number, d1: number, z1: number) => f.prism(m.grey, -lw - 0.05, lw + 0.05, [[d1, z1 - 0.09], [d0, z0 - 0.09], [d0, z0], [d1, z1]])
    cap(lr + 0.07, LOW + 0.02, ur - 0.1, LOW + 0.24)
    cap(ur + 0.08, TOP + 0.02, back, 7.95)
    f.box(m.brick, -lw, lw, back, lr, PL - 0.05, LOW, 'kbtlr')
    f.wall(m.brick, -lw, lw, LOW - 0.1, TOP, ur, [{ p: rect(0, D ? 0.06 : 0.08, 5.4, 6.85), depth: 0.12, back: west ? m.brick : m.grey }])
    for (const s of [-1, 1]) { // the sides, up into the thickness of the caps
      const side = [[back, PL - 0.05], [lr, PL - 0.05], [lr, LOW + 0.02], [ur, LOW + 0.11], [ur, TOP + 0.03], [back, 7.9]].map(([d, z]) => f.at(s * lw, d, z))
      for (let i = 1; i < 5; i++) s > 0 ? m.brick.tri(side[0], side[i + 1], side[i]) : m.brick.tri(side[0], side[i], side[i + 1])
    }
    f.box(m.grey, -lw - 0.12, lw + 0.12, back, lr + 0.12, -G, PL, 'kb')
  }
  for (const f of sides) f.box(m.grey, -A - 0.05, A + 0.05, A - 0.3, A + 0.18, -G, PL, 'kblr')
  if (D) for (const x of [-0.42, 0.42]) S.box(m.dark, x - 0.05, x + 0.05, A, A + 0.24, 0.2, 0.6, 'k')

  // ---- the portal: a stepped gable with blind slits over a pointed door
  const PF = A + 0.26, WF = A + 0.1
  for (const s of [-1, 1]) { // the low wings between it and the buttresses
    const [a, b] = s < 0 ? [-1.95, -1.2] : [1.2, 1.95]
    W.box(m.brick, a, b, A - 0.05, WF, PL - 0.05, 4.8, 'kbtlr')
    W.prism(m.grey, a, b, [[A - 0.05, 4.72], [WF + 0.07, 4.72], [WF + 0.07, 4.8], [A - 0.05, 4.95]])
  }
  const DS = 2.56, inner = lancet(0.62, 0.2045, DS, D ? 8 : 4), outer = lancet(0.92, 0.2045, DS, D ? 8 : 4)
  const door = ([[-0.62, PL], [0.62, PL], ...inner, ...mirror(inner).slice(1)] as UZ[]).filter((a, i, l) => i === 0 || Math.hypot(a[0] - l[i - 1][0], a[1] - l[i - 1][1]) > 1e-6)
  // the face goes up in three pairs of steps; each column is its own strip of wall
  const col: [number, number, number][] = [[-1.25, -0.84, 5.16], [-0.84, -0.42, 5.66], [-0.42, 0.42, 6.08], [0.42, 0.84, 5.66], [0.84, 1.25, 5.16]]
  const slit = (x0: number, x1: number, z0: number, z1: number): Hole => ({ p: [[x0, z0], [x1, z0], [x1, z1], [x0, z1]], depth: 0.12, back: m.white })
  W.wall(m.brick, -1.25, 1.25, PL - 0.05, 5.06, PF, [
    { p: door, depth: 0.2, back: m.dark, skip: 0 },
    ...[-1, 1].flatMap((s) => [s < 0 ? slit(-0.83, -0.7, 3.18, 4.74) : slit(0.7, 0.83, 3.18, 4.74), s < 0 ? slit(-0.555, -0.435, 3.3, 4.99) : slit(0.435, 0.555, 3.3, 4.99)]),
    { p: [[-0.29, 3.44], [0.29, 3.44], [0.29, 5.06], [-0.29, 5.06]], depth: 0.12, back: m.white, skip: 2 },
  ])
  for (const [a, b, z] of col) {
    const mid = a < 0 && b > 0
    if (mid) { // the niche's round head runs up into the top step
      const head = seg(0, 0.29, 5.06, 5.3, 5.42, ARC)
      W.wall(m.brick, a, b, 5.06, z, PF, [{ p: head, depth: 0.12, back: m.white, skip: 0 }])
    } else W.wall(m.brick, a, b, 5.06, z, PF, [])
    W.box(m.brick, a, b, A - 0.05, PF, a === -1.25 || b === 1.25 ? PL - 0.05 : 5.0, z, `fkbt${b <= 0 ? 'r' : a >= 0 ? 'l' : ''}`)
    W.box(m.grey, a - (b <= 0 || mid ? 0.05 : -0.001), b + (a >= 0 || mid ? 0.05 : -0.001), A - 0.05, PF + 0.07, z, z + 0.1, 'k')
  }
  // the arch over the door, standing out from the face
  const RF = PF + 0.08
  const oL = [...outer, ...mirror(outer).slice(1)], iL = [...inner, ...mirror(inner).slice(1)]
  for (let i = 0; i + 1 < oL.length; i++) {
    m.brick.quad(W.at(...f2(iL[i], RF)), W.at(...f2(oL[i], RF)), W.at(...f2(oL[i + 1], RF)), W.at(...f2(iL[i + 1], RF)))
    m.brick.quad(W.at(...f2(oL[i], RF)), W.at(...f2(oL[i], PF - 0.02)), W.at(...f2(oL[i + 1], PF - 0.02)), W.at(...f2(oL[i + 1], RF)))
    m.brick.quad(W.at(...f2(iL[i + 1], RF)), W.at(...f2(iL[i + 1], PF - 0.02)), W.at(...f2(iL[i], PF - 0.02)), W.at(...f2(iL[i], RF)))
  }
  for (const s of [-1, 1]) W.box(m.brick, s < 0 ? -0.92 : 0.62, s < 0 ? -0.62 : 0.92, PF - 0.02, RF, DS - 0.1, DS, 'kt')
  if (D) W.box(m.dark, -0.04, 0.04, PF - 0.22, PF - 0.13, PL, 3.3, 'kbt')
  // plinth of the portal, and the steps up to the sill
  W.box(m.grey, -1.35, 1.35, A, PF + 0.12, -G, PL, 'kb')
  for (let i = 0; i < 3; i++) W.box(m.grey, -0.85, 0.85, PF, PF + 0.4 + 0.3 * (2 - i), -G, ((i + 1) * PL) / 4, 'kb')

  // ---- the balcony on its arch, looking to the lake
  const BO = 0.9, Z0 = 12.3, BH = 0.85
  W.wall(m.brick, -BH, BH, Z0, 13.27, A + BO, [{ p: arch(0.56, Z0, D ? 12 : 8), depth: BO, skip: 0 }])
  for (const s of [-1, 1]) {
    W.box(m.brick, s < 0 ? -BH : BH - 0.1, s < 0 ? -BH + 0.1 : BH, A - 0.02, A + BO, Z0, 13.27, s < 0 ? 'fkbtr' : 'fkbtl')
    W.prism(m.brick, s < 0 ? -BH : 0.56, s < 0 ? -0.56 : BH, bracket(10.87, Z0, BO, 9))
  }
  W.box(m.grey, -0.48, 0.48, A - 0.26, A - 0.04, 13.25, 13.38, 'fkblr') // the door's sill
  W.box(m.grey, -BH - 0.06, BH + 0.06, A - 0.05, A + BO + 0.06, 13.25, 13.38, 'k')
  const b0 = BH, b1 = A + BO, run = ([[-b0, A], [-b0, b1], [b0, b1], [b0, A]] as UZ[]).map(([u, d]): [number, number] => { const v = W.at(u, d, 0); return [v[0], v[1]] })
  railing(run, 13.38, 14.4, false)

  if (G) for (const part of Object.values(m)) for (let i = 1; i < part.pos.length; i += 3) part.pos[i] += G
  return m
}
const f2 = (p: UZ, d: number): [number, number, number] => [p[0], d, p[1]]
/** A semicircular opening standing on its springing line. */
const arch = (r: number, z: number, n: number): UZ[] => [[-r, z], ...Array.from({ length: n }, (_, i): UZ => { const t = (Math.PI * i) / n; return [r * Math.cos(t), z + r * Math.sin(t)] })] // foot, then right to left

function save(file: string, D: boolean) {
  const m = build(D)
  const spec: { part: Part; material: MaterialSpec }[] = [
    { part: m.brick, material: finish('neubrandenburg-brick', 0xa96f5a) },
    { part: m.white, material: finish('neubrandenburg-plaster', 0xeee6d8) },
    { part: m.tile, material: finish('roof-tile', 0xb8694e) },
    { part: m.grey, material: finish('concrete-slate', 0x9a958d) },
    { part: m.dark, material: finish('neubrandenburg-timber', 0x5d4c44) },
    { part: m.win, material: PALETTE.window },
  ]
  if (D && !process.env.FAST) closeBacks(spec, 1500)
  const bytes = writeGlb('Aussichtsturm Behmshöhe, Neubrandenburg', spec)
  writeFileSync(join(import.meta.dir, '..', 'models', `${file}.glb`), bytes)
  console.log(file, spec.map(({ part, material }) => `${material.name} ${part.triangles}`).join(', '), 'total', spec.reduce((a, { part }) => a + part.triangles, 0), `${(bytes.length / 1000).toFixed(0)} KB`)
}
if (import.meta.main) { save(ID, false); save(`${ID}.detail`, true) }
