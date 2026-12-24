/**
 * Treptower Tor, Neubrandenburg: the main gate, the outer gate (Vortor), the Zwinger walls between them, the former
 * customs house and the telegraph office of 1856 on the south side. One model. This file also holds the shared kit of
 * the Neubrandenburg gates (niches cut into faces, pointed arches, rosettes), imported by neubrandenburg-stargarder-tor.ts.
 *
 * Frame while building: metres, x east to the town (bearing 357.9), y north, z up; the origin is at 13.25477, 53.55695 on the
 * lowest ground of the map's terrain under the complex. The street stands 0.6 m above that at the outer gate and
 * 1.1 m at the main gate, and everything is measured from there.
 *
 * Measured (© GeoBasis-DE/M-V, DOM1/DGM1 surface and ground model, DOP): ridge and eaves heights of all roofs, gable and
 * parapet heights, plan sizes. OpenStreetMap: position, direction, the walls and which buildings belong together.
 * OSM draws the two gates 15 to 20 % too small (main gate 9.6 x 7.8 m, outer gate 12.7 x 4 m); the surface model and the proportions in
 * the photos agree on 11.5 x 10 m and 15.5 x 5.5 m, which is built here.
 * Published (de.wikipedia, Neubrandenburger Stadtbefestigung): main gate 31.8 m high.
 * Scaled from rectified photos: every niche, window, arch, gable step and frieze of the four gate fronts and the south side.
 * Estimated: wall thicknesses, depth of the niches, passage vaults, the customs house's south front and the range
 * between telegraph office and main gate. Invented, as no photo shows it: the main gate's north side is plain,
 * the outer gate's north end mirrors its south end, the telegraph office's back repeats its front without the door.
 * Simplified: the outer gate's trefoil frieze is a row of teeth, rosettes have fewer bars, no lamps, signs or ivy.
 * In the low model plaster fields and windows are flat panels before the wall; in the detail model they are cut in.
 *
 * Photos, Wikimedia Commons:
 *   Neubrandenburg - Treptower Tor - 20200808182101.jpg, QCA7, CC-BY-SA-4.0
 *   Neubrandenburg - Treptower Tor - 20200808182244.jpg, QCA7, CC-BY-SA-4.0
 *   Neubrandenburg - Treptower Tor - 20200808182257.jpg, QCA7, CC-BY-SA-4.0
 *   Neubrandenburg - Treptower Tor - 20200808182437.jpg, QCA7, CC-BY-SA-4.0
 *   Neubrandenburg - Treptower Tor - 20200808182537.jpg, QCA7, CC-BY-SA-4.0
 *   19 Neubrandenburg 027.jpg, Tilman2007, CC-BY-SA-3.0
 *   19 Neubrandenburg 028.jpg, Tilman2007, CC-BY-SA-3.0
 *   19 Neubrandenburg 029.jpg, Tilman2007, CC-BY-SA-3.0
 *   19 Neubrandenburg 030.jpg, Tilman2007, CC-BY-SA-3.0
 *   19 Neubrandenburg 031.jpg, Tilman2007, CC-BY-SA-3.0
 *   19 Neubrandenburg 032.jpg, Tilman2007, CC-BY-SA-3.0
 *   NB-Treptower-Tor-11-IV-2007-060.jpg, Botaurus, Public domain
 *   NB-Treptower-Tor-11-IV-2007-061.jpg, Botaurus-stellaris, CC-BY-SA-3.0
 *   NB-Treptower-Tor-11-IV-2007-062.jpg, Botaurus stellaris, CC-BY-SA-3.0
 *   NB-Treptower-Tor-11-IV-2007-064.jpg, Botaurus stellaris, CC-BY-SA-3.0
 *   NB-Treptower-Tor-11-IV-2007-066.jpg, Botaurus stellaris, CC-BY-SA-3.0
 *   NB-Treptower-Tor-11-IV-2007-068.jpg, Botaurus, Public domain
 *   NB-Treptower-Tor-11-IV-2007-071.jpg, Botaurus stellaris, CC-BY-SA-3.0
 *   NB-Treptower-Tor-11-IV-2007-081.jpg, Botaurus, Public domain
 *   NB-Treptower-Tor-26-VIII-2007-35.jpg, Botaurus, Public domain
 *   NB-Treptower-Tor-26-VIII-2007-39.jpg, Botaurus, Public domain
 *   NB-Treptower-Tor-Vortor-Feldseite26-VIII-2007-41.jpg, Botaurus, Public domain
 *   Treptower Tor city gate Neubrandenburg-1.jpg, Grandy02, CC-BY-SA-3.0
 *   Treptower Tor city gate Neubrandenburg-2.jpg, Grandy02, CC-BY-SA-3.0
 *   Treptower Tor city gate Neubrandenburg-3.jpg, Grandy02, CC-BY-SA-3.0
 *   Treptower Tor city gate Neubrandenburg-4.jpg, Grandy02, CC-BY-SA-3.0
 *   Treptower Tor city gate Neubrandenburg-5.jpg, Grandy02, CC-BY-SA-3.0
 *   Treptower Tor city gate Neubrandenburg-6.jpg, Grandy02, CC-BY-SA-3.0
 *   Neubrandenburg Treptower Tor Telegraphenamt.JPG, LasseG, CC0-1.0
 */
import { ShapeUtils, Vector2 } from 'three'
import { writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { closeBacks } from './close-backs'
import { cross, Part, sub, writeGlb, type V3 } from './mesh'
import { carpenter } from './neubrandenburg-timber'
import { finish, PALETTE } from './palette'

// --- shared kit, also used by neubrandenburg-stargarder-tor.ts ---------------------------
export type XY = [number, number]
/** A vertical face: u runs to the right seen from outside, d outwards. */
export type Face = { x: number; y: number; nx: number; ny: number; z: number }
/** Something cut into (d below the parent's plane) or standing on (above it) a face. */
export type Cut = { p: XY[]; d: number; m?: Part; side?: Part; open?: boolean; in?: Cut[] }

export const at = (f: Face, u: number, z: number, d = 0): V3 => [f.x - f.ny * u + f.nx * d, f.y + f.nx * u + f.ny * d, f.z + z]
export const faceTo = (x: number, y: number, dir: 'E' | 'N' | 'W' | 'S', z = 0): Face => ({ x, y, z, nx: dir === 'E' ? 1 : dir === 'W' ? -1 : 0, ny: dir === 'N' ? 1 : dir === 'S' ? -1 : 0 })

/** Fan over a convex polygon, counter-clockwise from outside. */
export function poly(p: Part, pts: V3[]) {
  for (let i = 1; i + 1 < pts.length; i++) p.tri(pts[0], pts[i], pts[i + 1])
}
export const rect = (u0: number, u1: number, z0: number, z1: number): XY[] => [[u0, z0], [u1, z0], [u1, z1], [u0, z1]]
export const disc = (u: number, z: number, r: number, n: number, rz = r): XY[] =>
  Array.from({ length: n }, (_, i): XY => { const a = (2 * Math.PI * (i + 0.5)) / n; return [u + r * Math.cos(a), z + rz * Math.sin(a)] })
/** A two-centred pointed arch on its jambs; `n` segments a side. */
export function arch(c: number, hw: number, z0: number, zs: number, zt: number, n: number): XY[] {
  const r = zt - zs, R = (hw * hw + r * r) / (2 * hw), top = Math.atan2(r, R - hw)
  const right: XY[] = []
  for (let i = 0; i < n; i++) { const a = (top * i) / n; right.push([hw - R + R * Math.cos(a), zs + R * Math.sin(a)]) }
  return [[c - hw, z0], [c + hw, z0], ...right.map(([x, z]): XY => [c + x, z]), [c, zt], ...right.reverse().map(([x, z]): XY => [c - x, z])]
}
/** A flat segmental head. */
export function segm(c: number, hw: number, z0: number, zs: number, rise: number, n: number): XY[] {
  const out: XY[] = [[c - hw, z0], [c + hw, z0]]
  for (let i = 0; i <= n; i++) { const t = 1 - (2 * i) / n; out.push([c + hw * t, zs + rise * (1 - t * t)]) }
  return out
}
export const mirror = (p: XY[]): XY[] => p.map(([u, z]): XY => [-u, z]).reverse()

/** A plane outline at depth d with holes, as triangles. */
function plane(m: Part, f: Face, p: XY[], d: number, holes: XY[][]) {
  const v = (q: XY[]) => q.map(([u, z]) => new Vector2(u, z))
  const all = [p, ...holes].flat()
  for (const t of ShapeUtils.triangulateShape(v(p), holes.map(v))) {
    const [a, b, c] = t.map((i: number) => all[i])
    const s = (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0])
    if (Math.abs(s) < 1e-7) continue
    const q = s > 0 ? [a, b, c] : [a, c, b]
    m.tri(at(f, ...q[0], d), at(f, ...q[1], d), at(f, ...q[2], d))
  }
}
/** In the low model plaster fields, windows and doors are flat panels 6 cm before their wall instead of real niches. */
export const lod = { flat: false }
const isPanel = (c: Cut, m: Part) => lod.flat && !c.open && c.m !== undefined && c.m !== m
function panel(f: Face, c: Cut, d: number) {
  plane(c.m!, f, c.p, d + 0.06, [])
  for (const i of c.in ?? []) panel(f, { ...i, m: i.m ?? c.m }, d + 0.06)
}
/** A face with its niches: each cut gets its reveals and its own back, recursively. */
export function relief(m: Part, f: Face, p: XY[], d: number, cuts: Cut[]) {
  if (process.env.CHECK) nested(p, cuts)
  for (const c of cuts) if (isPanel(c, m)) panel(f, c, d)
  cuts = cuts.filter((c) => !isPanel(c, m))
  plane(m, f, p, d, cuts.map((c) => c.p))
  for (const c of cuts) {
    const side = c.side ?? m, n = c.p.length
    if (c.d !== d) for (let i = 0; i < n; i++) {
      const a = c.p[i], b = c.p[(i + 1) % n]
      if (c.open && a[1] === b[1] && f.z + a[1] < 0.01) continue // a passage has no sill
      side.quad(at(f, ...a, d), at(f, ...b, d), at(f, ...b, c.d), at(f, ...a, c.d))
    }
    if (!c.open) relief(c.m ?? m, f, c.p, c.d, c.in ?? [])
  }
}
/** CHECK=1: every cut lies inside its parent and clear of its neighbours. */
function nested(p: XY[], cuts: Cut[]) {
  const inside = (q: XY, r: XY[]) => { let c = false; for (let i = 0, j = r.length - 1; i < r.length; j = i++) if (r[i][1] > q[1] !== r[j][1] > q[1] && q[0] < ((r[j][0] - r[i][0]) * (q[1] - r[i][1])) / (r[j][1] - r[i][1]) + r[i][0]) c = !c; return c }
  const say = (w: string, c: Cut) => console.log(w, 'u', c.p[0][0].toFixed(2), 'z', c.p[0][1].toFixed(2), 'in', p[0].map((v) => v.toFixed(2)).join())
  cuts.forEach((c, i) => {
    if (!c.p.every((q) => inside(q, p))) say('outside its parent', c)
    cuts.forEach((e, j) => { if (i !== j && c.p.some((q) => inside(q, e.p))) say('overlaps', c) })
  })
}
/** A free-standing wall: relief on the front, the same openings seen plain from the back, its edges. */
export function slab(m: Part, f: Face, p: XY[], d0: number, d1: number, cuts: Cut[], edge: (a: XY, b: XY) => boolean = () => true, back: XY[] | null = p) {
  relief(m, f, p, d0, cuts)
  const through = (cs: Cut[]): XY[][] => cs.flatMap((c) => (c.open ? [c.p] : through(c.in ?? [])))
  const g: Face = { x: f.x + f.nx * d1, y: f.y + f.ny * d1, nx: -f.nx, ny: -f.ny, z: f.z }
  if (back) plane(m, g, mirror(back), 0, through(cuts).map(mirror))
  for (let i = 0; i < p.length; i++) {
    const a = p[i], b = p[(i + 1) % p.length]
    if (edge(a, b)) m.quad(at(f, ...a, d1), at(f, ...b, d1), at(f, ...b, d0), at(f, ...a, d0))
  }
}
/** A box standing on a face, without its back. */
export function box(m: Part, f: Face, u0: number, u1: number, z0: number, z1: number, d0: number, d1: number, skip = '') {
  const q = (a: XY, b: XY) => m.quad(at(f, ...a, d0), at(f, ...b, d0), at(f, ...b, d1), at(f, ...a, d1))
  poly(m, [at(f, u0, z0, d1), at(f, u1, z0, d1), at(f, u1, z1, d1), at(f, u0, z1, d1)])
  if (!skip.includes('b')) q([u0, z0], [u1, z0])
  if (!skip.includes('r')) q([u1, z0], [u1, z1])
  if (!skip.includes('t')) q([u1, z1], [u0, z1])
  if (!skip.includes('l')) q([u0, z1], [u0, z0])
  if (skip.includes('+')) poly(m, [at(f, u1, z0, d0), at(f, u0, z0, d0), at(f, u0, z1, d0), at(f, u1, z1, d0)])
}
/** A bar between two points of a face. */
export function bar(m: Part, f: Face, a: XY, b: XY, w: number, d0: number, d1: number, back = false) {
  const l = Math.hypot(b[0] - a[0], b[1] - a[1]), x = (-(b[1] - a[1]) / l) * (w / 2), y = ((b[0] - a[0]) / l) * (w / 2)
  const p: XY[] = [[a[0] - x, a[1] - y], [b[0] - x, b[1] - y], [b[0] + x, b[1] + y], [a[0] + x, a[1] + y]]
  poly(m, p.map((q) => at(f, ...q, d1)))
  for (let i = 0; i < 4; i++) { const s = p[i], t = p[(i + 1) % 4]; m.quad(at(f, ...s, d0), at(f, ...t, d0), at(f, ...t, d1), at(f, ...s, d1)) }
  if (back) poly(m, [...p].reverse().map((q) => at(f, ...q, d0)))
}
/** An upright shaft, square or not, with a spire: pinnacles and merlons. */
export function shaft(m: Part, x: number, y: number, hx: number, hy: number, z0: number, z1: number, zt: number, ring = 0, cap: Part = m) {
  const r = (a: number, b: number, z: number): V3[] => [[x - a, y - b, z], [x + a, y - b, z], [x + a, y + b, z], [x - a, y + b, z]]
  m.loft([r(hx, hy, z0), r(hx, hy, z1)])
  const a = hx + ring, b = hy + ring
  if (ring) { cap.cap(r(a, b, z1), false); cap.loft([r(a, b, z1), r(a, b, z1 + 0.14)]) }
  const base = r(a, b, ring ? z1 + 0.14 : z1), tip: V3 = [x, y, zt]
  for (let i = 0; i < 4; i++) cap.tri(base[i], base[(i + 1) % 4], tip)
}
/** An extrusion along an axis from a closed section, ends optional. `pt(s, t, w)` places section point (s, t) at w. */
export function prism(m: Part, sec: XY[], w0: number, w1: number, pt: (s: number, t: number, w: number) => V3, ends = true) {
  const n = sec.length
  const c = (w: number): V3 => pt(sec.reduce((a, q) => a + q[0], 0) / n, sec.reduce((a, q) => a + q[1], 0) / n, w)
  const centre = lerp3(c(w0), c(w1), 0.5)
  const put = (q: V3[], ref: V3) => {
    const g = cross(sub(q[1], q[0]), sub(q[2], q[0])), o = sub(q[0], ref)
    poly(m, g[0] * o[0] + g[1] * o[1] + g[2] * o[2] < 0 ? [...q].reverse() : q)
  }
  // sections are convex, so outwards is away from the axis
  for (let i = 0; i < n; i++) { const a = sec[i], b = sec[(i + 1) % n]; put([pt(...a, w0), pt(...b, w0), pt(...b, w1), pt(...a, w1)], centre) }
  if (ends) for (const w of [w0, w1]) put(sec.map((q) => pt(...q, w)), centre)
}
const lerp3 = (a: V3, b: V3, t: number): V3 => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t]
const turn = (c: XY, r: number, a: number): XY => [c[0] + r * Math.cos(a), c[1] + r * Math.sin(a)]
/** A brick rosette: a ring of leaf-shaped voids showing the white ground behind, in the wheel also an inner star. */
export function rosette(u: number, z: number, r: number, n: number, d: number, ground: Part, big: boolean, detail: boolean): Cut[] {
  const c: XY = [u, z], out: Cut[] = []
  const leaf = (a: number, r0: number, r1: number, w: number, pts: number) => {
    const p: XY[] = [turn(c, r0, a)]
    for (let i = 0; i <= pts; i++) { const t = -1 + (2 * i) / pts; p.push(turn(c, r1 - (r1 - r0) * 0.38 * t * t, a + (w * t) / r1)) }
    out.push({ p, d, m: ground })
  }
  const k = detail ? n : Math.max(5, Math.round(n / 2))
  for (let i = 0; i < k; i++) leaf((2 * Math.PI * (i + 0.5)) / k, r * (big ? 0.5 : 0.28), r * 0.9, (r * 0.9 * Math.PI * 0.8) / k, detail ? 4 : 2)
  if (big) out.push({ p: detail ? Array.from({ length: 16 }, (_, i) => turn(c, i % 2 ? r * 0.2 : r * 0.4, (Math.PI * i) / 8)) : disc(u, z, r * 0.3, 6), d, m: ground })
  return out
}

export type Mats = { brick: Part; white: Part; tile: Part; stone: Part; win: Part; wood: Part }
export const newMats = (): Mats => ({ brick: new Part(), white: new Part(), tile: new Part(), stone: new Part(), win: new Part(), wood: new Part() })
export function save(title: string, name: string, m: Mats) {
  const spec = [
    { ...finish('brick', 0xa96f5a), part: m.brick }, { ...finish('plaster', 0xeee6d8), part: m.white },
    { ...finish('roof-tile', 0x8f5b4a), part: m.tile }, { ...finish('fieldstone', 0xa79d90), part: m.stone },
    { ...PALETTE.window, part: m.win }, { ...finish('timber', 0x6f5b49), part: m.wood },
  ].filter((s) => s.part.triangles)
  const parts = spec.map(({ part, ...material }) => ({ part, material }))
  if (name.endsWith('.detail')) closeBacks(parts, 1500) // where the back of a face shows
  const glb = writeGlb(title, parts)
  writeFileSync(join(import.meta.dir, '..', 'models', name + '.glb'), glb)
  console.log(name, spec.reduce((t, s) => t + s.part.triangles, 0), 'triangles', glb.length, 'bytes')
}

// --- the gate ------------------------------------------------------------------------------
const CY = 4.5 // the main gate's middle, across the street
const E1 = 21.75, W1 = 11.7, HW = 5.75 // its town face, field face and half width
const GM = 1.1, GV = 0.6 // street level on the map's terrain at the two gates
const V = { x0: -27.6, x1: -22.1, cy: 3.4, hw: 7.75 } // the outer gate

function build(D: boolean): Mats {
  lod.flat = !D
  const M = newMats(), { brick, white, tile, stone, win, wood } = M
  const A = D ? 6 : 3 // segments a side of a small arch
  const light = (u0: number, u1: number, z0: number, zt: number, d: number, inner: Cut[] = []): Cut => {
    const hw = (u1 - u0) / 2
    return { p: arch((u0 + u1) / 2, hw, z0, zt - hw * 1.25, zt, D ? 4 : 2), d, m: white, in: inner }
  }
  const pane = (u: number, w: number, z0: number, z1: number, d: number): Cut => ({ p: D ? segm(u, w / 2, z0, z1 - 0.1, 0.1, 4) : rect(u - w / 2, u + w / 2, z0, z1), d, m: win })
  const slit = (u: number, w: number, z0: number, z1: number, d: number): Cut => ({ p: D ? [[u - w / 2, z0], [u + w / 2, z0], [u + w / 2, z1 - 0.2], [u + w / 5, z1 - 0.2], [u + w / 5, z1], [u - w / 5, z1], [u - w / 5, z1 - 0.2], [u - w / 2, z1 - 0.2]] : rect(u - w / 2, u + w / 2, z0, z1), d, m: win })
  const only = <T,>(...c: T[]): T[] => (D ? c : [])
  /** In the detail model great arches step back in two orders. */
  const stepped = (c: number, hw: number, z0: number, zs: number, zt: number, n: number, d: number, inner: Cut[]): Cut =>
    D ? { p: arch(c, hw, z0, zs, zt, n), d: d / 2, in: [{ p: arch(c, hw - 0.14, z0 + 0.03, zs, zt - 0.17, n), d, in: inner }] } : { p: arch(c, hw, z0, zs, zt, n), d, in: inner }

  for (const part of [mainGate, outerGate, walls, customsHouse, telegraph]) {
    const n = () => Object.values(M).reduce((t, p) => t + p.triangles, 0), before = n()
    part()
    if (process.env.CHECK) console.log(part.name, n() - before)
  }
  return M

  function mainGate() {
    const E = faceTo(E1, CY, 'E', GM), W = faceTo(W1, CY, 'W', GM)
    const X = 1.027 // town-side heights: photo scale brought to the published 31.8 m
    const z = (v: number) => v * X
    const passE = arch(-0.5, 2.5, -GM, z(2.35), z(5.25), D ? 10 : 5), passW = arch(0.1, 2.45, -GM, 2.7, 5.5, D ? 10 : 5)

    // --- town side: five-part stepped gable, great blind arch, four flanking niches
    const SILL = z(19.85)
    const flankLow = (c: number): Cut => stepped(c, 1.22, z(7.05), z(11.6), z(13.6), D ? 8 : 3, -0.3, [
      { p: disc(c, z(12.85), 0.37, D ? 14 : 6), d: -0.5, m: white },
      ...[-1, 1].flatMap((s): Cut[] => [
        { p: disc(c + s * 0.56, z(11.62), 0.36, D ? 14 : 6), d: -0.5, m: white },
        ...[-1, 1].map((t) => light(c + s * 0.56 + t * 0.27 - 0.17, c + s * 0.56 + t * 0.27 + 0.17, z(7.15), z(11.1), -0.5)),
      ]),
    ])
    const flankUp = (c: number): Cut => stepped(c, 0.98, z(14.3), z(17), z(18.85), D ? 7 : 3, -0.3, [
      light(c - 0.82, c - 0.36, z(14.4), z(17.2), -0.5), light(c - 0.21, c + 0.21, z(14.4), z(18.3), -0.5), light(c + 0.36, c + 0.82, z(14.4), z(17.2), -0.5),
    ])
    const shield = (u: number): Cut => ({ p: D ? [[u - 0.37, z(19)], [u - 0.36, z(18.6)], [u - 0.2, z(18.38)], [u, z(18.28)], [u + 0.2, z(18.38)], [u + 0.36, z(18.6)], [u + 0.37, z(19)]] : [[u - 0.37, z(19)], [u - 0.2, z(18.34)], [u + 0.2, z(18.34)], [u + 0.37, z(19)]], d: -0.2, m: white })
    const C0 = -0.1
    const centre: Cut = stepped(C0, 2.55, z(7), z(14.3), z(17.75), D ? 12 : 5, -0.45, [
      ...[[-1.88, -1.2, 15.6], [-0.95, -0.32, 15.35], [0.16, 0.8, 15.35], [1.05, 1.73, 15.6]].map(([a, b, t], i) => {
        const m = (a + b) / 2
        return light(a, b, z(7.05), z(t), -0.65, [pane(m, 0.38, z(10.2), z(11.1), -0.82), ...(i === 1 || i === 2 ? [pane(m, 0.38, z(13.7), z(14.7), -0.82), ...only(slit(m, 0.34, z(7.5), z(8.4), -0.82))] : [])])
      }),
      { p: disc(-1.02 + C0 + 0.04, z(15.85), 0.25, D ? 12 : 6), d: -0.65, m: white }, { p: disc(0.98 + C0, z(15.85), 0.25, D ? 12 : 6), d: -0.65, m: white },
      { p: disc(C0, z(16.65), 0.36, D ? 14 : 6), d: -0.7, m: win },
    ])
    const lower: Cut[] = [{ p: passE, d: -1, open: true }, centre, flankLow(-4.12), flankLow(4.12), flankUp(-4.1), flankUp(4.1), ...[-2.65, -1.6, -0.53, 0.53, 1.6, 2.65].map(shield)]
    if (D) {
      // the dentil course under the great arch
      for (let i = 0; i < 17; i++) box(brick, E, -2.45 + i * 0.29, -2.45 + i * 0.29 + 0.15, z(6.2), z(6.36), 0, 0.08, 't')
      box(brick, E, -2.5, 2.4, z(6.36), z(6.46), 0, 0.1)
    }
    relief(brick, E, rect(-HW, HW, -GM, SILL), 0, lower)
    const T = 0.75, steps: XY[] = [[-HW, SILL], [HW, SILL], [HW, z(24.4)], [3.45, z(24.4)], [3.45, z(27.2)], [1.45, z(27.2)], [1.45, z(29.9)], [-1.45, z(29.9)], [-1.45, z(27.2)], [-3.45, z(27.2)], [-3.45, z(24.4)], [-HW, z(24.4)]]
    const field = (c: number, hw: number, z0: number, zt: number, eye: 0 | 1 | 2, eyeZ: number, eyeR: number, top: number, wins: Cut[]): Cut => ({
      p: arch(c, hw, z(z0), z(zt) - hw * 1.3, z(zt), D ? 6 : 2), d: -0.22, in: [
        { p: disc(c, z(eyeZ), eyeR, D ? 14 : 6), d: eye ? -T : -0.36, m: white, open: eye > 0 },
        light(c - hw + 0.08, c - 0.07, z(z0 + 0.08), z(top), -0.36, wins.filter((w) => w.p[0][0] < c)), light(c + 0.07, c + hw - 0.08, z(z0 + 0.08), z(top), -0.36, wins.filter((w) => w.p[0][0] >= c)),
      ],
    })
    const gableWins = (a: number, b: number, slits: number[]): Cut[] => !D ? [pane(a, 0.28, z(20.45), z(21.5), -0.5), pane(b, 0.28, z(20.45), z(21.5), -0.5)] : [pane(a, 0.26, z(20.45), z(21.35), -0.5), pane(b, 0.26, z(20.45), z(21.35), -0.5), ...slits.map((u) => slit(u, 0.28, z(22.75), z(23.6), -0.5))]
    slab(brick, E, steps, 0, -T, [
      field(-4.35, 0.68, 20, 23.75, 0, 22.95, 0.34, 22.4, []), field(4.35, 0.68, 20, 23.75, 0, 22.95, 0.34, 22.4, []),
      field(-2.3, 0.68, 20.1, 26.8, 1, 25.85, 0.4, 25.25, gableWins(-2.66, -1.94, [-2.66])), field(2.3, 0.68, 20.1, 26.8, 1, 25.85, 0.4, 25.25, gableWins(1.94, 2.66, [2.66])),
      field(0, 0.72, 20.2, 29.4, 2, 28.6, 0.22, 28.05, gableWins(-0.38, 0.38, [-0.38, 0.38])),
    ], (a, b) => !(a[1] === SILL && b[1] === SILL))
    // corner piers of the steps with their pointed caps, standing a little proud
    for (const s of [-1, 1]) for (const [u, zt, tip, w] of [[5.44, 24.75, 25.85, 0.27], [3.3, 27.5, 28.4, 0.27], [1.28, 30.15, 31, 0.27]]) {
      const base = u > 5 ? SILL : u > 3 ? z(24.4) : z(27.2)
      shaft(brick, E1 - T / 2 + 0.03, CY + s * u, T / 2 + 0.07, w, GM + base - (u > 5 ? 0 : 0.5), GM + z(zt) - 0.3, GM + z(tip), D ? 0.06 : 0)
      if (D) box(brick, E, s * u - 0.2, s * u + 0.2, SILL + 0.1, base + (u > 5 ? 0.2 : 0), 0, 0.1) // the piers run down between the fields
    }
    if (D) {
      // the weather vane with the flag
      shaft(wood, E1 - 0.4, CY, 0.04, 0.04, GM + z(29.8), GM + 33.1, GM + 33.2)
      box(wood, faceTo(E1 - 0.36, CY, 'E', GM), 0.02, 0.62, 32.3, 32.7, -0.08, 0, '+')
    }

    // --- field side: side bays standing proud, battlements, the gable set back behind a walk
    const PZ = 23.3, BL = -2.5, BR = 2.75, IN = -0.3
    const F = 1.02, w = (v: number) => v * F
    const tall = (c: number, hw: number, zt: number, inner: Cut[]): Cut => stepped(c, hw, w(9.65), w(zt) - hw * 1.5, w(zt), D ? 8 : 3, -0.28, inner)
    const niche3 = (us: number[], hw: number, z0: number, z1: number): Cut[] => us.map((u) => ({ ...light(u - hw, u + hw, w(z0), w(z1), -0.18) }))
    const gap = (u: number, hw: number, z0: number, z1: number): Cut => ({ p: segm(u, hw, w(z0), w(z1) - 0.12, 0.12, D ? 4 : 1), d: -0.35, m: win })
    relief(brick, W, rect(-HW, BL, -GM, PZ), 0, [
      { p: disc(-4.18, w(6.9), 1.1, D ? 28 : 10), d: -0.14, m: white },
      tall(-4.17, 1.21, 19.7, [
        light(-5.18, -4.58, w(9.75), w(18.35), -0.45, [...only(slit(-4.95, 0.2, w(10.3), w(11), -0.6))]),
        light(-4.45, -3.87, w(9.75), w(19.4), -0.45, [...only(slit(-4.2, 0.2, w(10.3), w(11), -0.6)), pane(-4.18, 0.42, w(14), w(14.6), -0.6), pane(-4.18, 0.42, w(16.95), w(17.5), -0.6)]),
        light(-3.74, -3.16, w(9.75), w(18.35), -0.45, [pane(-3.43, 0.42, w(14), w(14.6), -0.6), pane(-3.43, 0.42, w(16.95), w(17.5), -0.6)]),
      ]),
      ...niche3([-4.87, -4.0, -3.13], 0.3, 20.3, 21.1), gap(-4.75, 0.36, 21.5, 22), gap(-3.4, 0.36, 21.5, 22),
    ])
    relief(brick, W, rect(BR, HW, -GM, PZ), 0, [
      { p: disc(4.2, w(6.8), 0.85, D ? 24 : 10), d: -0.14, m: white },
      tall(4.25, 0.96, 19.75, [
        { p: disc(4.25, w(19.02), 0.36, D ? 14 : 6), d: -0.45, m: white },
        ...[3.83, 4.67].map((c) => light(c - 0.31, c + 0.31, w(9.75), w(18.45), -0.45, [pane(c, 0.4, w(16.4), w(16.9), -0.6), ...only(slit(c, 0.2, w(10.1), w(11), -0.6))])),
      ]),
      ...niche3([3.52, 4.25, 4.98], 0.24, 20.6, 21.4), gap(3.9, 0.27, 21.7, 22.2), gap(4.85, 0.27, 21.7, 22.2),
    ])
    const sub3 = [-1.6, 0.13, 1.88]
    relief(brick, W, rect(BL, BR, -GM, PZ - 0.45), IN, [
      { p: passW, d: -1.2, open: true },
      stepped(0.13, 2.57, w(9.95), w(16), w(19.45), D ? 12 : 5, IN - 0.45, [
        ...sub3.flatMap((c): Cut[] => [
          { p: disc(c, w(16), 0.4, D ? 14 : 6), d: IN - 0.62, m: white },
          ...[-1, 1].map((s) => {
            const m = c + s * 0.385, lit = !(c < 0 && s < 0) && !(c > 1 && s > 0)
            return light(m - 0.28, m + 0.28, w(10.02), w(15.45), IN - 0.62, lit ? [pane(m, 0.38, w(14.05), w(15), IN - 0.78), pane(m, 0.38, w(10.45), w(12), IN - 0.78)] : [])
          }),
        ]),
        // white fields either side of the little twin-windowed tabernacle
        { p: [[-1.5, w(16.85)], [-0.78, w(16.55)], [-0.78, w(18.05)]], d: IN - 0.62, m: white }, { p: [[1.04, w(16.55)], [1.76, w(16.85)], [1.04, w(18.05)]], d: IN - 0.62, m: white },
        ...[-0.22, 0.48].map((u): Cut => ({ p: arch(u, 0.24, w(17), w(17.55), w(17.95), D ? 6 : 1), d: IN - 0.62, m: win })),
        ...only<Cut>({ p: [[-0.2, w(18.32)], [0.13, w(17.95)], [0.46, w(18.32)], [0.13, w(18.6)]], d: IN - 0.62, m: white }),
      ]),
      ...niche3([-2, -1.15, -0.3, 0.55, 1.42, 2.28], 0.29, 20, 20.85).map((c) => lower3(c)),
      ...[-1.82, -0.52, 0.78, 2.08].map((u) => ({ ...gap(u, 0.37, 21.05, 21.75), d: IN - 0.35 })),
    ])
    function lower3(c: Cut): Cut { return { ...c, d: IN - 0.18 } }
    if (D) box(brick, W, -0.95, 1.2, w(16.62), w(16.8), IN - 0.45, IN - 0.3) // the tabernacle's sill
    // the bays' flanks beside the recessed middle, and the parapet's back and top
    const step = (u: number, right: boolean) => { const q = [at(W, u, -GM, IN), at(W, u, -GM, 0), at(W, u, PZ, 0), at(W, u, PZ, IN)]; poly(brick, right ? q : [...q].reverse()) }
    step(BL, false); step(BR, true)
    const WZ = 22.4, B = -0.75
    const cap = (u0: number, u1: number, zt: number, d0: number) => {
      poly(brick, [at(W, u0, zt, d0), at(W, u1, zt, d0), at(W, u1, zt, B), at(W, u0, zt, B)])
      poly(brick, [at(W, u1, WZ, B), at(W, u0, WZ, B), at(W, u0, zt, B), at(W, u1, zt, B)])
    }
    cap(-HW, BL, PZ, 0); cap(BR, HW, PZ, 0); cap(BL, BR, PZ - 0.45, IN)
    poly(brick, [at(W, BL, PZ - 0.45, IN), at(W, BL, PZ - 0.45, B), at(W, BL, PZ, B), at(W, BL, PZ, IN)])
    poly(brick, [at(W, BR, PZ - 0.45, B), at(W, BR, PZ - 0.45, IN), at(W, BR, PZ, IN), at(W, BR, PZ, B)])
    const merlon = (u: number, base: number, top: number, x: number, hy = 0.23) => shaft(brick, x, CY - u, 0.25, hy, GM + base, GM + top - 0.2, GM + top + 0.06, D ? 0.05 : 0)
    for (const u of [-5.5, -4.15, -2.75, 3.02, 4.28, 5.5]) merlon(u, PZ, PZ + 1, W1 + 0.27)
    for (const u of [-2.02, -1, 0.22, 1.42, 2.42]) merlon(u, PZ - 0.45, PZ + 0.35, W1 - IN + 0.27)
    // the walk and the two short returns of the parapet
    const GX = 13.75, g = (v: number) => 23 + (v - 23) * 1.03 * F // the set-back gable's heights
    poly(stone, [[W1 + 0.6, CY - HW, GM + WZ], [GX + 0.1, CY - HW, GM + WZ], [GX + 0.1, CY + HW, GM + WZ], [W1 + 0.6, CY + HW, GM + WZ]])
    for (const s of [-1, 1]) {
      const R = faceTo(0, CY + s * HW, s < 0 ? 'S' : 'N', GM), a = (x: number) => x * -s
      const lo = Math.min(a(W1 + 0.1), a(GX + 0.35)), hi = Math.max(a(W1 + 0.1), a(GX + 0.35))
      const q: V3[] = [at(R, hi, WZ, -0.45), at(R, lo, WZ, -0.45), at(R, lo, PZ, -0.45), at(R, hi, PZ, -0.45)]
      poly(brick, q); poly(brick, [at(R, lo, PZ), at(R, hi, PZ), at(R, hi, PZ, -0.45), at(R, lo, PZ, -0.45)])
      const e = s < 0 ? hi : lo, end: V3[] = [at(R, e, 19.9), at(R, e, 19.9, -0.45), at(R, e, PZ, -0.45), at(R, e, PZ)]
      poly(brick, s < 0 ? end : [...end].reverse())
    }
    const G = faceTo(GX, CY, 'W', GM), GT = 0.6
    const gst: XY[] = [[-HW + 0.45, 19.9], [HW - 0.45, 19.9], [HW - 0.45, PZ - 0.1], [3.45, PZ - 0.1], [3.45, g(24.3)], [2.05, g(24.3)], [2.05, g(26.3)], [0.55, g(26.3)], [0.55, g(28.05)], [-0.65, g(28.05)], [-0.65, g(26.3)], [-2.15, g(26.3)], [-2.15, g(24.3)], [-3.55, g(24.3)], [-3.55, PZ - 0.1], [-HW + 0.45, PZ - 0.1]]
    const gl = (u: number, hw: number, zt: number, wi: boolean): Cut => light(u - hw, u + hw, 22.75, g(zt), -0.2, wi ? [pane(u, 0.34, 22.9, 23.8, -0.36)] : [])
    slab(brick, G, gst, 0, -GT, [
      gl(-0.05, 0.22, 27.8, true), gl(-1.55, 0.23, 25.9, false), gl(-0.8, 0.23, 25.9, true), gl(0.7, 0.23, 25.9, true), gl(1.45, 0.23, 25.9, false),
      ...[-3.1, -2.45, 2.35, 3.0].map((u) => gl(u, 0.22, 23.95, false)),
    ], (a, b) => !(a[1] === 19.9 && b[1] === 19.9))
    for (const [u, b, t] of [[-3.3, 24.3, 25.5], [-2.6, 24.3, 25.5], [2.5, 24.3, 25.5], [3.2, 24.3, 25.5], [-1.92, 26.3, 27.5], [-1.2, 26.3, 27.5], [1.1, 26.3, 27.5], [1.82, 26.3, 27.5], [-0.42, 28.05, 29.2], [0.32, 28.05, 29.2]]) merlon(u, g(b), g(t), GX + 0.3, 0.2)
    if (D) for (const [a, b, zz] of [[-3.55, -2.15, 24.1], [2.05, 3.45, 24.1], [-2.15, -0.65, 26.1], [0.55, 2.05, 26.1]]) box(brick, G, a, b, g(zz), g(zz) + 0.12, 0, 0.07)

    // --- the plain sides; the south one has a traceried group, a pair of lancets and two windows
    const EAVE = 19.9, side = (s: number): XY[] => {
      const p: XY[] = [[W1, -GM], [E1, -GM], [E1, SILL], [E1 - T, SILL], [E1 - T, EAVE], [GX + 0.35, EAVE], [GX + 0.35, PZ], [W1, PZ]]
      return s < 0 ? p : mirror(p)
    }
    const SF = faceTo(0, CY - HW, 'S', GM), NF = faceTo(0, CY + HW, 'N', GM), sx = (u: number) => W1 + u
    relief(brick, SF, side(-1), 0, [
      stepped(sx(6.75), 1.75, 12.1, 15.9, 18.5, D ? 9 : 3, -0.25, [
        { p: disc(sx(6.75), 17.55, 0.45, D ? 16 : 6), d: -0.42, m: white },
        ...[-1, 1].flatMap((s): Cut[] => [
          { p: disc(sx(6.75) + s * 0.8, 16.65, 0.42, D ? 16 : 6), d: -0.42, m: white },
          ...[-1, 1].map((t) => { const c = sx(6.75) + s * 0.8 + t * 0.37; return light(c - 0.29, c + 0.29, 12.2, 16.1, -0.42, [pane(c, 0.4, 14.1, 15.1, -0.58)]) }),
        ]),
      ]),
      ...[-1, 1].flatMap((s) => [-1, 1].map((t): Cut => { const c = sx(6.75) + s * 0.8 + t * 0.37; return { p: segm(c, 0.28, 9.7, 11.4, 0.2, D ? 6 : 1), d: -0.25, m: win } })),
      { p: arch(sx(1.45), 0.92, 12.8, 17.9, 19.2, D ? 7 : 3), d: -0.2, in: [-1, 1].map((s) => light(sx(1.45) + s * 0.42 - 0.33, sx(1.45) + s * 0.42 + 0.33, 12.9, 18.5, -0.38, [pane(sx(1.45) + s * 0.42, 0.34, 13, 13.6, -0.54)])) },
      { p: segm(sx(4.5), 0.3, 17.1, 18.3, 0.2, D ? 6 : 1), d: -0.25, m: win }, { p: segm(sx(3.4), 0.3, 10.2, 11.5, 0.2, D ? 6 : 1), d: -0.25, m: win },
    ])
    relief(brick, NF, side(1), 0, [])

    // --- roof between the gables
    const RG = 28.15, OV = 0.28
    prism(tile, [[-HW - OV, EAVE - 0.02], [HW + OV, EAVE - 0.02], [0, RG]], GX + 0.3, E1 - T + 0.1, (s, t, v) => [v, CY + s, GM + t])

    // --- granite plinth and the passage
    for (const [f, a, b] of [[E, -3, 2], [W, -2.35, 2.55]] as [Face, number, number][]) for (const s of [-1, 1]) {
      const y0 = s < 0 ? -HW : b, y1 = s < 0 ? a : HW
      if (f === E) box(stone, f, y0, y1, -GM, 1.15, 0, 0.08)
      else if (s < 0) box(stone, f, -HW, BL, -GM, 1.0, 0, 0.08)
      else box(stone, f, BR, HW, -GM, 1.0, 0, 0.08)
    }
    const hall = { x0: W1 + 1.2, x1: E1 - 1, y0: 1.35, y1: 7.2, zt: 6.3 }
    const hw = faceTo(hall.x1, CY, 'W', GM), he = faceTo(hall.x0, CY, 'E', GM)
    relief(brick, hw, rect(CY - hall.y1, CY - hall.y0, -GM, hall.zt), 0, [{ p: mirror(passE), d: 0, open: true }])
    relief(brick, he, rect(hall.y0 - CY, hall.y1 - CY, -GM, hall.zt), 0, [{ p: mirror(passW), d: 0, open: true }])
    relief(stone, faceTo(0, hall.y0, 'N', GM), rect(-hall.x1, -hall.x0, -GM, hall.zt), 0, [])
    relief(stone, faceTo(0, hall.y1, 'S', GM), rect(hall.x0, hall.x1, -GM, hall.zt), 0, D ? [{ p: arch(hall.x1 - 1.2, 0.55, 1.0, 2.3, 3.2, 6), d: -0.2, m: wood }] : [])
    if (D) for (let i = 0; i < 5; i++) box(brick, faceTo(0, hall.y1, 'S', GM), hall.x1 - 1.9 - 0.3 * (4 - i), hall.x1 - 0.01, i ? i * 0.2 : -GM, (i + 1) * 0.2, 0, 1.1, i ? 'b' : '')
    poly(brick, [[hall.x0, hall.y1, GM + hall.zt], [hall.x1, hall.y1, GM + hall.zt], [hall.x1, hall.y0, GM + hall.zt], [hall.x0, hall.y0, GM + hall.zt]])
  }

  function outerGate() {
    const W = faceTo(V.x0, V.cy, 'W', GV), E = faceTo(V.x1, V.cy, 'E', GV), z = (v: number) => v * 0.98
    const N2 = D ? 10 : 4
    const front = arch(-1.19, 3.34, -GV, z(3.4), z(7.95), N2), town = arch(1.0, 3.2, -GV, z(3.4), 7.4, N2), gate = arch(-1.1, 3.0, -GV, z(3.4), z(7.45), N2)
    const X = { gate: V.x0 + 1.3, back: V.x1 - 0.9 }
    // --- field side, lower storey
    const ros = (c: number, zz: number, d: number): Cut[] => (D ? rosette(c, zz, 0.42, 6, d, white, false, true) : rosette(c, zz, 0.42, 5, d, white, false, false))
    const SZ = z(8.62)
    const pair = (c: number, wins: Cut[]): Cut => ({ p: arch(c, 0.6, z(2.7), z(6.75), z(7.72), A), d: -0.16, in: [...ros(c, z(6.72), -0.3), light(c - 0.45, c - 0.07, z(2.76), z(6.12), -0.3), light(c + 0.07, c + 0.45, z(2.76), z(6.12), -0.3, wins)] })
    relief(brick, W, rect(-V.hw, V.hw, -GV, SZ), 0, [
      { p: front, d: V.x0 - X.gate, open: true },
      ...[-7.04, -6.48, -5.9, -5.35].map((c) => light(c - 0.2, c + 0.2, z(2.83), z(6.2), -0.22)),
      ...[-6.74, -5.65].flatMap((c): Cut[] => (D ? [{ p: disc(c, z(6.85), 0.47, 16), d: -0.12, in: ros(c, z(6.85), -0.26) }] : ros(c, z(6.85), -0.22))),
      pair(3.25, []), pair(4.85, [{ p: segm(5.11, 0.16, z(2.8), z(3.65), 0.1, D ? 5 : 2), d: -0.45, m: win }]),
      { p: arch(6.5, 0.72, z(2.7), z(6.6), z(7.72), A), d: -0.16, in: [light(5.95, 6.21, z(2.76), z(6.95), -0.3), light(6.37, 6.63, z(2.76), z(7.45), -0.3), light(6.79, 7.05, z(2.76), z(6.95), -0.3)] },
      { p: rect(-7.45, -2.55, z(7.98), z(8.28)), d: -0.16, m: D ? white : tile }, { p: rect(0.12, 7.45, z(7.98), z(8.28)), d: -0.16, m: D ? white : tile },
      ...only(slit(-6.62, 0.12, z(1.85), z(2.4), -0.25)),
    ])
    for (const [a, b] of [[-7.45, -2.55], [0.12, 7.45]]) { // the openwork frieze: brick teeth before the white ground
      const n = Math.round((b - a) / (D ? 0.3 : 0.9))
      for (let i = 0; i < n; i++) { const u = a + ((i + 0.5) * (b - a)) / n, hw = D ? 0.075 : 0.22; D ? poly3(u, hw) : box(brick, W, u - hw, u + hw, z(7.98) - 0.02, z(8.28) + 0.02, 0, 0.12) }
    }
    function poly3(u: number, hw: number) { // a tooth widening to its head, like the trefoil heads of the real one
      box(brick, W, u - hw, u + hw, z(7.98), z(8.13), -0.16, -0.02, 'bt')
      box(brick, W, u - hw * 1.65, u + hw * 1.65, z(8.13), z(8.28), -0.16, -0.02, 't')
    }
    // --- the four gables with their wheels, between five white-faced piers
    const gc = [-5.5, -1.78, 1.94, 5.6], pc = [-7.43, -3.65, 0.08, 3.82, 7.43], T = 0.75, FOOT = z(12.15)
    const top: XY[] = [[-V.hw + 0.05, SZ], [V.hw - 0.05, SZ], [V.hw - 0.05, FOOT]]
    for (const c of [...gc].reverse()) top.push([c + 1.6, FOOT], [c, z(14.75)], [c - 1.6, FOOT])
    top.push([-V.hw + 0.05, FOOT])
    slab(brick, W, top, 0, -T, gc.map((c): Cut => ({
      p: arch(c, 1.02, z(8.68), z(11.7), z(13.55), D ? 8 : 3), d: -0.2, in: [
        ...(D ? [{ p: disc(c, z(12.25), 0.78, 24), d: -0.14, in: rosette(c, z(12.25), 0.74, 12, -0.4, white, true, true) }] as Cut[] : rosette(c, z(12.25), 0.76, 12, -0.4, white, true, false)),
        ...[-1, 1].flatMap((s): Cut[] => {
          const r = ros(c + s * 0.5, z(10.75), -0.4)
          const sp: XY[] = [[c + s * 0.96, z(11.3)], [c + s * 0.52, z(11.28)], [c + s * 0.92, z(12)]]
          return [...(D ? [{ p: disc(c + s * 0.5, z(10.75), 0.45, 16), d: -0.14, in: r }] as Cut[] : r), { p: s > 0 ? [sp[0], sp[2], sp[1]] : sp, d: -0.4, m: white },
            ...[-1, 1].map((t): Cut => { const m = c + s * 0.55 + t * 0.235; return { p: segm(m, 0.165, z(8.74), z(10.12), 0.12, D ? 4 : 2), d: -0.4, m: white, in: [pane(m, 0.27, z(9.12), z(9.98), -0.56)] } })]
        }),
        ...only<Cut>({ p: [[c - 0.26, z(13.17)], [c + 0.26, z(13.17)], [c, z(13.32)]], d: -0.4, m: white }),
      ],
    })), (a, b) => !(a[1] === SZ && b[1] === SZ))
    if (D) for (const c of gc) for (const s of [-1, 1]) { // raking copings and their crockets
      const a: XY = [c + s * 1.62, FOOT - 0.02], b: XY = [c + s * 0.02, z(14.78)]
      bar(brick, W, s > 0 ? a : b, s > 0 ? b : a, 0.2, -T, 0.1, true)
      for (let i = 1; i <= 6; i++) { const t = i / 6.4; shaft(brick, V.x0 - 0.0, V.cy - (a[0] + (b[0] - a[0]) * t), 0.08, 0.08, GV + a[1] + (b[1] - a[1]) * t + 0.02, GV + a[1] + (b[1] - a[1]) * t + 0.22, GV + a[1] + (b[1] - a[1]) * t + 0.3) }
    }
    for (const u of pc) {
      const hw = 0.3, d = 0.14
      relief(brick, W, rect(u - hw, u + hw, SZ, z(14.5)), d, (D ? [[8.66, 10.75], [10.92, 13], [13.12, 14.35]] : [[8.66, 10.75], [10.92, 14.35]]).map(([a, b]): Cut => light(u - 0.18, u + 0.18, z(a), z(b), d - 0.1)))
      for (const s of [-1, 1]) { const q = [at(W, u + s * hw, SZ, d), at(W, u + s * hw, SZ, -0.45), at(W, u + s * hw, z(14.5), -0.45), at(W, u + s * hw, z(14.5), d)]; poly(brick, s > 0 ? q : [...q].reverse()) }
      poly(brick, [at(W, u + hw, z(11.5), -0.45), at(W, u - hw, z(11.5), -0.45), at(W, u - hw, z(14.5), -0.45), at(W, u + hw, z(14.5), -0.45)])
      poly(brick, [at(W, u - hw, SZ, 0), at(W, u + hw, SZ, 0), at(W, u + hw, SZ, d), at(W, u - hw, SZ, d)])
      shaft(brick, V.x0 + 0.155, V.cy - u, 0.295, hw, GV + z(14.5) - 0.02, GV + z(14.5), GV + z(15.65), D ? 0.05 : 0)
    }
    // --- town side: tracery niches either side of the arch, dentils, slits, the little door
    const EV = 9.95, f2 = (c: number): Cut => ({ p: arch(c, 0.6, 3.3, 6.2, 7.15, A), d: -0.16, in: [...ros(c, 6.35, -0.3), light(c - 0.45, c - 0.07, 3.36, 5.85, -0.3), light(c + 0.07, c + 0.45, 3.36, 5.85, -0.3)] })
    const f3 = (c: number): Cut => ({ p: arch(c, 0.68, 3.3, 6.2, 7.2, A), d: -0.16, in: [light(c - 0.55, c - 0.26, 3.36, 6.35, -0.3), light(c - 0.14, c + 0.14, 3.36, 6.9, -0.3), light(c + 0.26, c + 0.55, 3.36, 6.35, -0.3)] })
    relief(brick, E, rect(-V.hw, V.hw, -GV, EV), 0, [
      { p: town, d: X.back - V.x1, open: true }, f2(5.2), f2(6.75), f2(-3.55), f3(-5.4),
      { p: segm(5.35, 0.5, 0.45, 2.3, 0.2, D ? 6 : 3), d: -0.18, m: wood },
      ...[-6.0, -2.6, 2.7, 5.8].map((u): Cut => ({ p: rect(u - 0.13, u + 0.13, 8.65, 9.35), d: -0.25, m: win })),
    ])
    if (D) for (const [a, b] of [[-7.6, -0.4], [2.35, 7.6]]) {
      box(brick, E, a, b, 7.95, 8.06, 0, 0.1); box(brick, E, a, b, 7.62, 7.7, 0, 0.08)
      const n = Math.round((b - a) / 0.3); for (let i = 0; i < n; i++) box(brick, E, a + (i * (b - a)) / n + 0.06, a + (i * (b - a)) / n + 0.22, 7.7, 7.95, 0, 0.08, 'bt')
    }
    // --- ends: a raking parapet over the roof, two blind openings and a small window, pinnacles
    const RX = -25.4, RZ = 14.15, rake = (x: number) => (x < RX ? 12.35 + ((x - V.x0) * (RZ + 0.35 - 12.35)) / (RX - V.x0) : RZ + 0.35 - ((x - RX) * (RZ + 0.35 - EV - 0.3)) / (V.x1 - RX))
    for (const s of [-1, 1]) {
      const F = faceTo(0, V.cy + s * V.hw, s < 0 ? 'S' : 'N', GV)
      const p: XY[] = [[V.x0, -GV], [V.x1, -GV], [V.x1, rake(V.x1)], [RX, rake(RX)], [V.x0, rake(V.x0)]]
      const cuts: Cut[] = [...[-25.55, -24.1].map((c): Cut => ({ p: arch(c, 0.5, 8.75, 11, 11.9, A), d: -0.16, in: [light(c - 0.36, c - 0.06, 8.85, 11.1, -0.3), light(c + 0.06, c + 0.36, 8.85, 11.1, -0.3)] })), { p: segm(-25.35, 0.24, 12.35, 13, 0.14, D ? 5 : 2), d: -0.25, m: win }]
      slab(brick, F, s < 0 ? p : mirror(p), 0, -0.5, s < 0 ? cuts : cuts.map(flip), (a, b) => a[1] > 9 && b[1] > 9, (s < 0 ? (q: XY[]) => q : mirror)([[V.x0, 9.5], [V.x1, 9.5], [V.x1, rake(V.x1)], [RX, rake(RX)], [V.x0, rake(V.x0)]]))
      if (D) box(brick, F, s < 0 ? V.x0 : -V.x1, s < 0 ? V.x1 : -V.x0, 8.2, 8.34, 0, 0.08)
      shaft(brick, RX, V.cy + s * (V.hw - 0.25), 0.2, 0.25, GV + RZ, GV + RZ + 0.5, GV + RZ + 1.1)
      // the corner pinnacle over the eaves, white on its face to the Zwinger
      const cy = V.cy + s * (V.hw - 0.28), P = faceTo(V.x1 + 0.1, cy, 'E', GV)
      shaft(brick, V.x1 - 0.18, cy, 0.28, 0.28, GV + 9.2, GV + 12.5, GV + 13.6, D ? 0.05 : 0)
      relief(brick, P, rect(-0.28, 0.28, 8.2, 12.5), 0.16, [light(-0.17, 0.17, 8.3, 10.2, 0.06), light(-0.17, 0.17, 10.35, 12.3, 0.06)])
      for (const t of [-1, 1]) { const q = [at(P, t * 0.28, 8.2, 0.16), at(P, t * 0.28, 8.2, -0.12), at(P, t * 0.28, 12.5, -0.12), at(P, t * 0.28, 12.5, 0.16)]; poly(brick, t > 0 ? q : [...q].reverse()) }
      poly(brick, [at(P, -0.28, 12.5, 0.16), at(P, 0.28, 12.5, 0.16), at(P, 0.28, 12.5, -0.12), at(P, -0.28, 12.5, -0.12)])
      poly(brick, [at(P, 0.28, 8.2, 0.16), at(P, -0.28, 8.2, 0.16), at(P, -0.28, 8.2, -0.12), at(P, 0.28, 8.2, -0.12)])
    }
    function flip(c: Cut): Cut { return { ...c, p: mirror(c.p), in: c.in?.map(flip) } }
    // --- tile roof: short slope behind the gables, long one to the town
    const y0 = V.cy - V.hw + 0.3, y1 = V.cy + V.hw - 0.3, x2 = V.x1 + 0.4, e2 = EV - 0.1
    poly(tile, [[RX, y1, GV + RZ], [RX, y0, GV + RZ], [x2, y0, GV + e2], [x2, y1, GV + e2]])
    poly(tile, [[V.x0 + 0.6, y0, GV + 11.7], [RX, y0, GV + RZ], [RX, y1, GV + RZ], [V.x0 + 0.6, y1, GV + 11.7]])
    poly(tile, [[x2, y0, GV + e2 - 0.14], [x2, y1, GV + e2 - 0.14], [x2, y1, GV + e2], [x2, y0, GV + e2]])
    poly(tile, [[V.x1 - 0.05, y0, GV + e2 - 0.14], [V.x1 - 0.05, y1, GV + e2 - 0.14], [x2, y1, GV + e2 - 0.14], [x2, y0, GV + e2 - 0.14]])
    for (const y of [y0, y1]) { const q: V3[] = [[V.x1 - 0.1, y, GV + e2 - 0.14], [x2, y, GV + e2 - 0.14], [x2, y, GV + e2], [V.x1 - 0.1, y, GV + e2 + 0.5]]; poly(tile, y === y0 ? q : [...q].reverse()) }
    // the skylight to the Zwinger
    const sl = (x: number) => GV + RZ - ((x - RX) * (RZ - e2)) / (x2 - RX)
    prism(win, [[-0.45, 0.1], [0.45, 0.1], [0.45, -0.1], [-0.45, -0.1]], -24.1, -23.2, (s, t, x) => [x, V.cy - 1.4 + s, sl(x) + t])
    // --- plinth, passage, timber gate with its beam and iron grille
    for (const [f, a, b] of [[W, -4.53, 2.15], [E, -2.2, 4.2]] as [Face, number, number][]) { box(stone, f, -V.hw, a - 0.02, -GV, 0.55, 0, 0.08, 'l'); f === W ? box(stone, f, b + 0.02, V.hw, -GV, 0.55, 0, 0.08, 'r') : (box(stone, f, b + 0.02, 4.75, -GV, 0.55, 0, 0.08), box(stone, f, 5.95, V.hw, -GV, 0.55, 0, 0.08)) }
    const lf = faceTo(0, V.cy - V.hw, 'S', GV); box(stone, lf, V.x0 - 0.08, V.x1 + 0.08, -GV, 0.55, 0, 0.08)
    box(stone, faceTo(0, V.cy + V.hw, 'N', GV), -V.x1 - 0.08, -V.x0 + 0.08, -GV, 0.55, 0, 0.08)
    const yl = V.cy + 1.1 - 3.0 - 0.6, yh = V.cy + 1.1 + 3.0 + 0.6, zc = 7.95 // the space between the inner arches
    const Q = faceTo(X.gate, V.cy, 'W', GV)
    relief(brick, Q, front, 0, [{ p: shrink(gate), d: -0.35, open: true }])
    const R1 = faceTo(X.gate + 0.35, V.cy, 'E', GV), R2 = faceTo(X.back, V.cy, 'W', GV)
    relief(brick, R1, rect(yl - V.cy, yh - V.cy, -GV, zc), 0, [{ p: mirror(shrink(gate)), d: 0, open: true }])
    relief(brick, R2, rect(V.cy - yh, V.cy - yl, -GV, zc), 0, [{ p: mirror(town), d: 0, open: true }])
    relief(brick, faceTo(0, yl, 'N', GV), rect(-X.back, -X.gate - 0.35, -GV, zc), 0, []); relief(brick, faceTo(0, yh, 'S', GV), rect(X.gate + 0.35, X.back, -GV, zc), 0, [])
    poly(brick, [[X.gate + 0.35, yh, GV + zc], [X.back, yh, GV + zc], [X.back, yl, GV + zc], [X.gate + 0.35, yl, GV + zc]])
    function shrink(p: XY[]): XY[] { return p.map(([u, q]): XY => [u, q]) }
    const K = faceTo(X.gate + 0.1, V.cy, 'W', GV)
    box(wood, K, -4.05, 1.85, 4.05, 4.4, -0.2, 0.0, '+')
    const bars = D ? 22 : 6, head = (u: number) => { const R = (9 + 4.0 * 4.0) / 6, dx = Math.abs(u + 1.1); return z(3.4) + Math.sqrt(Math.max(0, R * R - (dx + R - 3) ** 2)) }
    for (let i = 1; i < bars; i++) { const u = -4.1 + (6 * i) / bars, big = D && i % 4 === 3, hw = D ? (big ? 0.07 : 0.03) : 0.06, t = Math.min(head(u) - 0.02, big || !D ? 99 : 6.35); if (t > 4.5) box(wood, K, u - hw, u + hw, 4.4, t, -0.14, -0.06, 'b+') }
    if (D) for (const zz of [4.62, 5.55]) box(wood, K, -3.95, 1.75, zz, zz + 0.07, -0.16, -0.04, '+')
    // leaves folded back along the passage, ajar
    for (const s of [-1, 1]) {
      const hy = V.cy + 1.1 + s * 2.95, hx = X.gate + 0.4, ang = 0.2, dx = Math.cos(ang), dy = -s * Math.sin(ang)
      const pt = (a: number, t: number, zz: number): V3 => [hx + a * dx - t * dy, hy - s * 0.12 + a * dy + t * dx, GV + zz]
      prism(wood, rect(0, 2.5, 0.06, 4.0), -0.07, 0.07, (a, b, t) => pt(a, t, b))
      if (D) for (const [a, b] of [[0.35, 0.65], [1.9, 2.2], [3.4, 3.7]]) for (const t of [-0.13, 0.07]) prism(wood, rect(0.05, 2.45, a, b), t, t + 0.06, (c, e, q) => pt(c, q, e))
    }
  }

  /** A wall crowned by a little tile roof. */
  function coped(y0: number, y1: number, x0: number, x1: number, z0: number, top: number, rise: number, ends = true) {
    prism(tile, [[y0 - 0.12, top], [y1 + 0.12, top], [y1 + 0.12, top + 0.1], [(y0 + y1) / 2, top + rise], [y0 - 0.12, top + 0.1]], x0, x1, (s, t, v) => [v, s, z0 + t], ends)
  }
  function walls() {
    // --- north wall of the Zwinger: a row of sixteen pointed niches to the street
    const x0 = V.x1 - 0.1, x1 = W1 + 0.1, y0 = 9.05, y1 = 9.95, g = 0.85, top = 3.2
    const f = faceTo(0, y0, 'S', g)
    const cuts = Array.from({ length: 16 }, (_, i): Cut => { const c = -20.75 + i * 1.6; return D ? { p: arch(c, 0.55, 0.62, 2.05, 2.8, 5), d: -0.16, in: [{ p: arch(c, 0.42, 0.64, 2.05, 2.62, 5), d: -0.4 }] } : { p: arch(c, 0.5, 0.62, 2.05, 2.75, 1), d: -0.32 } })
    relief(brick, f, rect(x0, x1, -g, top), 0, cuts)
    relief(brick, faceTo(0, y1, 'N', g), rect(-x1, -x0, -g, top), 0, [])
    box(stone, f, x0 + 0.15, x1 - 0.1, -g, 0.5, 0, 0.12); box(stone, faceTo(0, y1, 'N', g), -x1 + 0.1, -x0 + 0.15, -g, 0.5, 0, 0.12)
    coped(y0, y1, x0, x1, g, top, 0.8, false)
  }

  function customsHouse() {
    const g = 0.75, x0 = V.x1 - 0.3, x1 = -7.2, yn = -0.65, ys = -8.35, ry = -4.4, rz = 8.5, Z = (v: number) => g + v
    // north front on the street: brick, pointed niches, shuttered windows, a door
    const N = faceTo(0, yn, 'N', g), tx = -3.35, nx = (x: number) => -x
    const ni = (x: number): Cut => (D ? { p: arch(nx(x), 0.46, 0.6, 1.95, 2.6, 5), d: -0.14, in: [{ p: arch(nx(x), 0.34, 0.62, 1.95, 2.45, 5), d: -0.3 }] } : { p: arch(nx(x), 0.42, 0.6, 1.95, 2.55, 1), d: -0.25 })
    relief(brick, N, rect(nx(tx), nx(x0), -g, 3.35), 0, [
      ...[-4.2, -5.35, -6.5, -8.2, -12.6, -13.8, -18.6, -20.2].map(ni),
      ...[-10.3, -16.9].map((x): Cut => ({ p: rect(nx(x) - 0.5, nx(x) + 0.5, 0.95, 2.6), d: -0.15, m: win })),
      { p: rect(nx(-15) - 0.48, nx(-15) + 0.48, 0.36, 2.45), d: -0.15, m: wood },
    ])
    for (const x of [-10.3, -16.9]) {
      for (const s of [-1, 1]) box(wood, N, nx(x) + s * 0.8 - 0.27, nx(x) + s * 0.8 + 0.27, 0.95, 2.6, 0, 0.08)
      if (D) { box(white, N, nx(x) - 0.05, nx(x) + 0.05, 0.95, 2.6, -0.15, -0.08); box(white, N, nx(x) - 0.5, nx(x) + 0.5, 1.9, 1.98, -0.15, -0.08) }
    }
    box(stone, N, nx(tx), nx(x0) - 0.4, -g, 0.35, 0, 0.1)
    // the garden wall that carries on to the telegraph office, and the glazed link behind it
    poly(brick, [[x1, yn - 0.5, 0], [tx, yn - 0.5, 0], [tx, yn - 0.5, Z(3.35)], [x1, yn - 0.5, Z(3.35)]])
    poly(brick, [[tx, yn - 0.5, 0], [tx, yn, 0], [tx, yn, Z(3.35)], [tx, yn - 0.5, Z(3.35)]])
    coped(yn - 0.5, yn, x1 + 0.02, tx, g, 3.35, 0.55)
    prism(stone, rect(yn - 0.6, -7.2, -g, 3.7), x1 - 0.3, tx + 0.1, (s, t, v) => [v, s, g + t])
    poly(win, [[x1 + 0.35, -7.27, 0.3 + g], [tx - 0.35, -7.27, 0.3 + g], [tx - 0.35, -7.27, Z(2.6)], [x1 + 0.35, -7.27, Z(2.6)]])
    // gables and south front: timber frame on a fieldstone footing. West gable as on QCA7's 20200808182437, the east one as on
    // Tilman2007's 029; behind the outer gate and the telegraph office the rails just run on.
    const W = D ? 0.2 : 0.24, top = rz - 0.15, xw = V.x1 + 0.12
    const kick: XY = [-7.6, 4.7], ends = top - ((top - kick[1]) / (ry - kick[0])) * (ry - ys) // the roof flares at the eaves
    const window = (f: Face, u: number, hw: number, z0: number, z1: number) => { // a cased window between its posts
      box(wood, f, u - hw - 0.1, u + hw + 0.1, z0 - 0.12, z0, 0, 0.12)
      if (D) { box(white, f, u - 0.03, u + 0.03, z0, z1, -0.12, -0.05); box(white, f, u - hw, u + hw, z0 + (z1 - z0) * 0.55 - 0.03, z0 + (z1 - z0) * 0.55 + 0.03, -0.12, -0.05) }
    }
    { // west
      const f = faceTo(xw, 0, 'W', g), kn = (top - 4) / (yn - ry), wy = -5.63
      const P: XY[] = [[ys, 0.6], [yn, 0.6], [yn, 4.18], [-1.3, 4.8], [ry, top], kick, [ys, 4]]
      relief(white, f, P.map(([y, z]): XY => [-y, z]).reverse(), 0, [{ p: rect(-wy - 0.3, -wy + 0.3, 4.58, 5.66), d: -0.12, m: win }])
      const c = carpenter(wood, { at: (y, z, d) => at(f, -y, z, d), flip: true, outline: [[ys, 0.6], [yn - 0.1, 0.6], [yn - 0.1, 4 + kn * 0.1], [ry, top], [ys, ends]] }, W, D)
      for (const z of [0.7, 1.73, 2.74, 3.75, 5.75, 6.75]) c.rail(z, ys, yn)
      c.rail(4.75, ys, -5.96); c.rail(4.75, wy + 0.3, yn)
      c.corner(ys, -1, 0.6, 3.9); c.post(-6.45, 0.6, 3.75); c.post(-5.23, 0.6, 9)
      c.post(-6.03, 3.75, 5.75); c.post(-6.8, 3.75, 4.75)
      c.brace([-6.6, 3.75], [-8.2, 0.7])
      c.rafter([ys - 0.02, 3.98], kick, W * 1.4); c.rafter(kick, [ry, top], W * 1.7); if (D) c.rafter([ry, top], [yn - 0.1, 4 + kn * 0.1], W * 1.7)
      window(f, -wy, 0.3, 4.58, 5.66)
    }
    { // east: the gable runs out over the street to the eaves
      const f = faceTo(x1, 0, 'E', g), wy = -3.47, e0 = 3.1, tip: XY = [0.3, 3.29], bend: XY = [-1.3, 4.8], kn = (top - bend[1]) / (bend[0] - ry)
      relief(white, f, [[ys, -g], [yn, -g], [yn, e0], [tip[0], e0], tip, bend, [ry, top], kick, [ys, 4]], 0, [{ p: rect(wy - 0.42, wy + 0.42, 4.7, 5.6), d: -0.12, m: win }])
      const c = carpenter(wood, { at: (y, z, d) => at(f, y, z, d), flip: false, outline: [[ys, 0.6], [bend[0] + (bend[1] - 0.6) / kn, 0.6], [ry, top], [ys, ends]] }, W, D)
      c.board([[ys, e0], [tip[0], e0], tip, [tip[0] - 0.15, e0 + W], [ys, e0 + W]], 0.07, false)
      c.rail(4.5, ys, yn + 2); c.rail(5.75, ys, 0); c.rail(6.95, ys, 0)
      for (const y of [-4.05, -2.89]) c.post(y, 4.5, 9)
      c.post(-2.89, e0, 4.5); c.post(-1.45, e0, 9); c.post(-5.6, e0, 9); c.post(-6.9, e0, 9)
      c.corner(ys, -1, 0.6, 3.9)
      if (D) for (const z of [0.7, 1.73]) c.rail(z, ys, -7.1)
      c.rafter([ys - 0.02, 3.98], kick, W * 1.4); c.rafter(kick, [ry, top]); c.rafter([ry, top], bend); c.rafter(bend, tip, W * 0.9)
      window(f, wy, 0.42, 4.7, 5.6)
      // boarded soffit over the street
      poly(white, [[x0, yn, Z(e0)], [x0, tip[0] + 0.12, Z(e0)], [x1, tip[0] + 0.12, Z(e0)], [x1, yn, Z(e0)]])
    }
    const S = faceTo(0, ys, 'S', g), sw = [-19.5, -16, -12.5, -9.2]
    relief(white, S, rect(xw, x1, 0.6, 3.75), 0, sw.map((x): Cut => ({ p: rect(x - 0.45, x + 0.45, 1.84, 3.0), d: -0.12, m: win })))
    {
      const c = carpenter(wood, { at: (x, z, d) => at(S, x, z, d), flip: false, outline: rect(xw - 0.07, x1 + 0.07, 0.6, 3.75) }, W, D)
      for (const z of [0.7, 1.73, 3.6]) c.rail(z, xw - 0.07, x1 + 0.07)
      c.corner(xw, -1, 0.6, 3.75); c.corner(x1, 1, 0.6, 3.75)
      for (const x of sw) for (const q of [-0.55, 0.55]) c.post(x + q, 0.6, 3.75)
      if (D) {
        const stops = [xw, ...sw.flatMap((x) => [x - 0.55, x + 0.55]), x1]
        for (let i = 0; i < stops.length; i += 2) { c.rail(2.74, stops[i], stops[i + 1]); if (stops[i + 1] - stops[i] > 1.8) c.post((stops[i] + stops[i + 1]) / 2, 0.6, 3.75) }
      }
    }
    box(stone, faceTo(x1, 0, 'E', g), ys - 0.13, -7.1, -g, 0.62, -0.1, 0.13)
    box(stone, S, V.x1 + 0.02, x1 + 0.12, -g, 0.62, -0.1, 0.13); box(stone, faceTo(V.x1 + 0.12, 0, 'W', g), -(V.cy - V.hw) - 0.1, -ys + 0.13, -g, 0.62, -0.1, 0.13)
    // roof, flared at the eaves
    const sec: [number, number][] = [[-9.2, 3.35], [-7.6, 4.85], [ry, rz], [-1.3, 4.95], [0.45, 3.3]], a0 = V.x1 - 0.12, a1 = x1 + 0.3, TH = 0.18
    for (let i = 0; i < 4; i++) {
      const [p, q] = [sec[i], sec[i + 1]]
      poly(tile, [[a0, p[0], Z(p[1])], [a1, p[0], Z(p[1])], [a1, q[0], Z(q[1])], [a0, q[0], Z(q[1])]])
      poly(tile, [[a0, q[0], Z(q[1] - TH)], [a1, q[0], Z(q[1] - TH)], [a1, p[0], Z(p[1] - TH)], [a0, p[0], Z(p[1] - TH)]])
      for (const [x, e] of [[a0, 0], [a1, 1]]) { const r: V3[] = [[x, p[0], Z(p[1] - TH)], [x, q[0], Z(q[1] - TH)], [x, q[0], Z(q[1])], [x, p[0], Z(p[1])]]; poly(tile, e ? r : r.reverse()) }
    }
    for (const [q, s] of [[sec[0], -1], [sec[4], 1]] as [XY, number][]) { const r: V3[] = [[a0, q[0], Z(q[1] - TH)], [a1, q[0], Z(q[1] - TH)], [a1, q[0], Z(q[1])], [a0, q[0], Z(q[1])]]; poly(tile, s < 0 ? r : r.reverse()) }
    // the wall heads under the eaves
    for (const [y, f, t] of [[yn, N, 3.35], [ys, S, 3.75]] as [number, Face, number][]) box(f === N ? brick : white, f, f === N ? -x1 : V.x1 + 0.2, f === N ? -x0 : x1 - 0.1, t, f === N ? 4.25 : 4.0, -0.1, 0, f === N ? 'bl' : 'b')
    shaft(brick, -10.5, ry, 0.35, 0.35, Z(rz - 0.6), Z(rz + 0.75), Z(rz + 0.95), D ? 0.06 : 0)
  }

  function telegraph() {
    const g = 1.0, x0 = -3.35, x1 = 7.3, yn = -1.1, ys = -10.6, cx = (x0 + x1) / 2, hw = (x1 - x0) / 2, ev = 6.1, rz = 10.3
    const N = faceTo(cx, yn, 'N', g), S = faceTo(cx, ys, 'S', g), T = 0.45
    const P: XY[] = [[-hw, -g], [hw, -g], [hw, ev + 0.75], [hw - 0.55, ev + 0.75], [0.95, rz + 0.1], [0.95, rz + 0.55], [0.42, rz + 0.55], [0.42, rz + 1.35], [-0.42, rz + 1.35], [-0.42, rz + 0.55], [-0.95, rz + 0.55], [-0.95, rz + 0.1], [-hw + 0.55, ev + 0.75], [-hw, ev + 0.75]]
    // stepped-headed brick niches of 1856, five to seven across the gable
    const st = (u: number, w: number, z0: number, z1: number, d: number, i: Cut[] = []): Cut => ({ p: D ? [[u - w, z0], [u + w, z0], [u + w, z1 - 0.3], [u + w * 0.5, z1 - 0.3], [u + w * 0.5, z1], [u - w * 0.5, z1], [u - w * 0.5, z1 - 0.3], [u - w, z1 - 0.3]] : rect(u - w, u + w, z0, z1), d, in: i })
    const face = (door: boolean): Cut[] => [
      { p: segm(0, 0.62, 5.1, 6.95, 0.22, D ? 6 : 2), d: -0.22, m: win },
      ...[-1, 1].flatMap((s): Cut[] => [st(s * 1.35, 0.36, 5.0, 8.3, -0.14), st(s * 2.35, 0.36, 5.0, 7.6, -0.14), st(s * 3.35, 0.34, 5.0, 6.9, -0.14, [{ p: rect(s * 3.35 - 0.2, s * 3.35 + 0.2, 5.2, 6.3), d: -0.3, m: win }]), ...only(st(s * 4.3, 0.32, 5.0, 6.3, -0.14)), ...only(st(s * 0.42, 0.26, 7.6, 8.9, -0.14))]),
      ...only(st(0, 0.17, 9.4, 10.9, -0.14)),
      st(4.0, 0.75, 1.3, 4.1, -0.14), st(-4.1, 0.6, 1.3, 4.1, -0.14), ...only(st(-0.1, 0.55, 1.3, 4.1, -0.14)),
      { p: rect(-2.55, -1.55, 1.75, 4.1), d: -0.22, m: win },
      ...(door ? [{ p: segm(2.05, 0.62, 0.5, 2.65, 0.2, D ? 6 : 2), d: -0.22, m: wood }, { p: rect(1.4, 2.7, 3.15, 4.1), d: -0.22, m: win }] as Cut[] : [{ p: rect(1.5, 2.5, 1.75, 4.1), d: -0.22, m: win }] as Cut[]),
    ]
    const roofLine = (p: XY[]) => p.filter((q) => q[1] > 0)
    slab(brick, N, P, 0, -T, face(true), (a, b) => !(a[1] < 0 && b[1] < 0) && !(Math.abs(a[0]) === hw && a[0] === b[0]), [[-hw, ev], ...[[hw, ev]] as XY[], ...roofLine(P)])
    slab(brick, S, P, 0, -T, face(false), (a, b) => !(a[1] < 0 && b[1] < 0) && !(Math.abs(a[0]) === hw && a[0] === b[0]), [[-hw, ev], ...[[hw, ev]] as XY[], ...roofLine(P)])
    if (D) {
      for (const f of [N, S]) for (let i = 0; i < 20; i++) { const u = -4.6 + i * 0.475; box(brick, f, u, u + 0.2, 4.55, 4.75, 0, 0.08) }
      box(stone, N, 1.0, 3.1, -g, 0.34, 0, 1.1); box(stone, N, 1.2, 2.9, 0.34, 0.48, 0, 0.7, 'b')
    }
    // long sides: eaves frieze, windows
    for (const s of [-1, 1]) {
      const f = faceTo(s > 0 ? x1 : x0, (yn + ys) / 2, s > 0 ? 'E' : 'W', g), h = (yn - ys) / 2
      relief(brick, f, rect(-h, h, -g, ev), 0, [-3, 0, 3].map((u): Cut => ({ p: rect(u - 0.5, u + 0.5, 2.6, 4.2), d: -0.2, m: win })))
      for (const t of [-1, 1]) { // the gables' shouldered ends
        const q = [at(f, t * h, ev), at(f, t * (h - T), ev), at(f, t * (h - T), ev + 0.75), at(f, t * h, ev + 0.75)]; poly(brick, t < 0 ? q : [...q].reverse())
      }
      if (D) { box(brick, f, -h + 0.3, h - 0.3, 5.75, 5.9, 0, 0.1); for (let i = 0; i < 22; i++) { const u = -h + 0.4 + i * 0.4; box(brick, f, u, u + 0.18, 5.25, 5.75, 0, 0.08, 't') } }
    }
    prism(tile, [[-hw - 0.2, ev], [hw + 0.2, ev], [0, rz]], ys + T - 0.05, yn - T + 0.05, (s, t, v) => [cx + s, v, g + t], true)
    for (const y of D ? [-3.4, -7.2] : []) prism(win, rect(-0.3, 0.3, -0.1, 0.1), 2.2, 3.1, (s, t, v) => [cx + v, y + s, g + rz - (v * (rz - ev)) / (hw + 0.2) + t])
    // the low range on to the town wall: brick to the street, tile and sheet-metal slopes
    const a = x1 - 0.1, b = 19.7, n0 = -2.3, rid = -3.75, s0 = -7.4
    prism(brick, [[n0, -g], [n0, 2.3], [rid, 2.85], [s0 + 0.1, 1.75], [s0 + 0.1, -g]].reverse() as XY[], a - 0.1, b, (s, t, v) => [v, s, g + t])
    prism(tile, [[n0 + 0.2, 2.3], [rid, 3.0], [rid, 2.84], [n0 + 0.2, 2.16]], a, b + 0.1, (s, t, v) => [v, s, g + t])
    prism(stone, [[s0 - 0.1, 1.85], [rid, 3.0], [rid, 2.84], [s0 - 0.1, 1.69]], a, b + 0.1, (s, t, v) => [v, s, g + t])
    // the three-metre wall between it and the main gate's foot
    prism(brick, rect(-3.0, -1.35, -g, 2.6), 13.2, 13.65, (s, t, v) => [v, s, g + t]); coped2(13.2, 13.65, -3.0, -1.3, g, 2.6)
  }
  function coped2(x0: number, x1: number, y0: number, y1: number, z0: number, top: number) {
    prism(tile, [[x0 - 0.1, top], [x1 + 0.1, top], [(x0 + x1) / 2, top + 0.35]], y0, y1, (s, t, v) => [s, v, z0 + t])
  }
}

if (import.meta.main) {
  save('Treptower Tor, Neubrandenburg', 'neubrandenburg-treptower-tor', build(false))
  save('Treptower Tor, Neubrandenburg', 'neubrandenburg-treptower-tor.detail', build(true))
}
