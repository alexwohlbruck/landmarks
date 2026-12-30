/**
 * St. Johannis, Neubrandenburg: the brick church of the former Franciscan friary, and the friary's wings that still close the ring round
 * its courtyard (today the regional museum and offices). Low and detail model from one build(); the detail is the same one step finer.
 *
 * Frame: metres, x along the church to the east, y north, z up; bearing 2.6, the origin at 13.26072, 53.55965. In the code heights are metres
 * above sea level; save() takes off Z0 = 17.5, the lowest terrain under the plan. The ground rises 0.7 m from the street to the church.
 *
 * One model, because the walls meet above ground: OSM's west wing (ways 239726961, 325712123) shares its nodes with the church's aisle
 * (110528602) and the refectory wing (110528601), the museum block (110528607) with the refectory wing, the glass hall (495220750) with the
 * block. The surface model shows no gap at any of these joints, and photos show the west wing running into the aisle wall (2009-19, 2014 027), the block
 * against the refectory (2014 026) and the street wall ending at the block (2014 028). The wall with the glazed stone store is not in OSM.
 * Left out, as they stand apart: the kindergarten (way 139360147), the neighbouring houses, trees, fences.
 *
 * Measured (© GeoBasis-DE/M-V, DOM1/DGM1 surface and ground model, DOP; cameras fitted to photos of each side of the church): plan, eaves, ridges
 * and roof slopes of all parts; the church's windows, buttresses, gables, porch, ridge turret, corner pinnacles, the aisle's six tents and stair turret.
 * North, south, east and west were each measured, none is mirrored. The south wall's and east gable's heights are good to 0.3 m, the north wall's to 0.4 m.
 * The wings' windows and the courtyard front are read from single photos along the known walls, to about half a metre.
 * Estimated: depths of reveals, niches and mouldings, the ridge turret's upper parts, the stair in the courtyard, the glass store's frame.
 * No photo shows the refectory's north and west walls or the block's north side: they stay plain, with the buttresses OSM draws.
 * Doubt: the west wing was ochre in 2009 and grey in 2014; the later grey is used.
 *
 * Simplified: roses have six blunt foils, friezes are hanging points; the lead between the tents and the green copper finials share the slate; the grey
 * plaster shares the fieldstone and the pale metal panels the white plaster, as six materials are the limit. The fieldstone's ragged
 * edge on the aisle wall is a straight one. The dormer strips have evenly spaced windows. The glass is not seen through.
 * Left out: downpipes, lightning rods, skylights and snow guards, stair rails, wall anchors, the museum's lettering, courtyard canopy.
 * Night: the windows are lit; the dusk photos show the church itself dark, so there is no floodlight.
 *
 * Photos, Wikimedia Commons:
 *   19 Neubrandenburg 016.jpg, Tilman2007, CC-BY-SA-3.0
 *   20030708330DR Neubrandenburg Franziskanerkloster.jpg, Jörg Blobelt, CC0-1.0
 *   Franziskanerkloster Neubrandenburg 2014 3 29 027.JPG, Concord, CC-BY-SA-3.0
 *   NB-St-Johannes-Kirche-26-VIII-2007-32.jpg, Botaurus, Public domain
 *   NB-St-Johannes-Kirche-26-VIII-2007-33.jpg, Botaurus, Public domain
 *   NB-St.-Johannes-Kirche-03-04-2009-21.jpg, Botaurus, Public domain
 *   NB-St.-Johannes-Kirche-03-04-2009-22.jpg, Botaurus, Public domain
 *   NB-St.-Johannes-Kirche-03-04-2009-27.jpg, Botaurus, Public domain
 *   NB-St.-Johannes-Kirche-ehm.-Franziskanerkloster-03-04-2009-19.jpg, Botaurus, Public domain
 *   NB-St.-Johanneskirche-02-06-2008-057b.jpg, Botaurus, Public domain
 *   Neubrandenburg St. Johannis.JPG, Anaconda74, CC0-1.0
 *   Neubrandenburg Stargarder Straße Nord.JPG, LasseG, CC0-1.0
 *   Neubrandenburg, die St. Johanneskirche.jpg, Dguendel, CC-BY-3.0
 *   Franziskanerkloster Neubrandenburg 2014 3 29 026.JPG, Concord, CC-BY-SA-3.0
 *   Franziskanerkloster Neubrandenburg 2014 3 29 028.JPG, Concord, CC-BY-SA-3.0
 *   Franziskanerkloster Neubrandenburg 2015-09-01 01.JPG, Herbord von Raven, CC-BY-SA-4.0
 *   Franziskanerkloster Neubrandenburg 2015-09-01 02.JPG, Herbord von Raven, CC-BY-SA-4.0
 * Outline: OpenStreetMap contributors, ODbL.
 * Looked at only, nothing measured from it: J. Naruhn, Diplomarbeit 2011 (digibib.hs-nb.de), for the friary's building history.
 * Not used, as they show former states: the 1843 view and the Bundesarchiv pictures of 1962 and 1967.
 */
import { ShapeUtils, Vector2 } from 'three'
import { writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { closeBacks } from './close-backs'
import { Part, writeGlb, type MaterialSpec, type V3 } from './mesh'
import { finish, PALETTE } from './palette'

const ID = 'neubrandenburg-st-johannis'
type XY = [number, number]
type Face = { x: number; y: number; nx: number; ny: number }
type Cut = { p: XY[]; d: number; m?: Part; side?: Part; open?: boolean; in?: Cut[] }

/** Heights are written as metres above sea level (DHHN), as the surface model gives them; Z0 is the lowest terrain under the plan. */
const Z0 = 17.5

// ------------------------------------------------------------------ geometry kit
const at = (f: Face, u: number, z: number, d = 0): V3 => [f.x - f.ny * u + f.nx * d, f.y + f.nx * u + f.ny * d, z]
const faceAt = (x: number, y: number, a: number): Face => ({ x, y, nx: Math.round(Math.cos(a) * 1e9) / 1e9, ny: Math.round(Math.sin(a) * 1e9) / 1e9 })
const E = 0, N = Math.PI / 2, W = Math.PI, S = -Math.PI / 2
const poly = (p: Part, pts: V3[]) => { for (let i = 1; i + 1 < pts.length; i++) p.tri(pts[0], pts[i], pts[i + 1]) }
const rect = (u0: number, u1: number, z0: number, z1: number): XY[] => [[u0, z0], [u1, z0], [u1, z1], [u0, z1]]
const disc = (u: number, z: number, r: number, n: number, a0 = 0.5): XY[] => Array.from({ length: n }, (_: unknown, i: number): XY => { const a = (2 * Math.PI * (i + a0)) / n; return [u + r * Math.cos(a), z + r * Math.sin(a)] })
/** A two-centred pointed arch on its jambs, n segments a side. */
function arch(c: number, hw: number, z0: number, zs: number, zt: number, n: number): XY[] {
  const r = zt - zs, R = (hw * hw + r * r) / (2 * hw), top = Math.atan2(r, R - hw), right: XY[] = []
  for (let i = 0; i < n; i++) { const a = (top * i) / n; right.push([hw - R + R * Math.cos(a), zs + R * Math.sin(a)]) }
  return [[c - hw, z0], [c + hw, z0], ...right.map(([x, z]: XY): XY => [c + x, z]), [c, zt], ...right.reverse().map(([x, z]: XY): XY => [c - x, z])]
}
/** A plane outline at depth d with holes. */
function plane(m: Part, f: Face, p: XY[], d = 0, holes: XY[][] = [], back = false) {
  const v = (q: XY[]) => q.map(([u, z]: XY) => new Vector2(u, z)), all = [p, ...holes].flat()
  for (const t of ShapeUtils.triangulateShape(v(p), holes.map(v))) {
    const [a, b, c] = t.map((i: number) => all[i]) as [XY, XY, XY]
    const s = (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0])
    if (Math.abs(s) < 1e-7) continue
    const q = s > 0 !== back ? [a, b, c] : [a, c, b]
    m.tri(at(f, q[0][0], q[0][1], d), at(f, q[1][0], q[1][1], d), at(f, q[2][0], q[2][1], d))
  }
}
/** The edge of a counter-clockwise outline, from depth d0 (back) to d1 (front), facing out of it; `inner` faces into it. */
function rim(m: Part, f: Face, p: XY[], d0: number, d1: number, inner = false, skip: (a: XY, b: XY) => boolean = () => false) {
  for (let i = 0; i < p.length; i++) {
    const a = p[i], b = p[(i + 1) % p.length]
    if (skip(a, b)) continue
    const q: V3[] = [at(f, a[0], a[1], d0), at(f, b[0], b[1], d0), at(f, b[0], b[1], d1), at(f, a[0], a[1], d1)]
    poly(m, inner ? q.reverse() : q)
  }
}
/** A face with its niches, recursively. */
function relief(m: Part, f: Face, p: XY[], d: number, cuts: Cut[] = []) {
  plane(m, f, p, d, cuts.map((c: Cut) => c.p))
  for (const c of cuts) {
    if (c.d !== d) rim(c.side ?? m, f, c.p, c.d, d, true, (a: XY, b: XY) => a[1] < Z0 + 0.01 && b[1] < Z0 + 0.01)
    if (!c.open) relief(c.m ?? m, f, c.p, c.d, c.in ?? [])
  }
}
/** A plate with holes standing before a wall: front and all edges. */
function plate(m: Part, f: Face, p: XY[], holes: XY[][], d0: number, d1: number, outer = true, inner = true) {
  plane(m, f, p, d1, holes)
  if (outer) rim(m, f, p, d0, d1)
  if (inner) for (const h of holes) rim(m, f, h, d0, d1, true)
}
/** A section in (d, z), counter-clockwise, run along the face from u0 to u1; `skip` lists edges not drawn. */
function ext(m: Part, f: Face, sec: XY[], u0: number, u1: number, skip: number[] = [], ends = '') {
  sec.forEach((a: XY, i: number) => {
    const b = sec[(i + 1) % sec.length]
    if (!skip.includes(i)) m.quad(at(f, u0, a[1], a[0]), at(f, u1, a[1], a[0]), at(f, u1, b[1], b[0]), at(f, u0, b[1], b[0]))
  })
  if (!ends.includes('l')) poly(m, sec.map((q: XY) => at(f, u0, q[1], q[0])))
  if (!ends.includes('r')) poly(m, [...sec].reverse().map((q: XY) => at(f, u1, q[1], q[0])))
}
/** A box on a face, without its back; `skip` any of b r t l. */
function box(m: Part, f: Face, u0: number, u1: number, z0: number, z1: number, d0: number, d1: number, skip = '') {
  ext(m, f, [[d0, z0], [d1, z0], [d1, z1], [d0, z1]], u0, u1, [3, ...(skip.includes('b') ? [0] : []), ...(skip.includes('t') ? [2] : [])], skip)
}
/** A bar between two points of a face: front and long sides; `ends` and `back` close the rest. */
function bar(m: Part, f: Face, a: XY, b: XY, w: number, d0: number, d1: number, ends = false, back = false) {
  const l = Math.hypot(b[0] - a[0], b[1] - a[1]), x = (-(b[1] - a[1]) / l) * (w / 2), y = ((b[0] - a[0]) / l) * (w / 2)
  const p: XY[] = [[a[0] - x, a[1] - y], [b[0] - x, b[1] - y], [b[0] + x, b[1] + y], [a[0] + x, a[1] + y]]
  poly(m, p.map((q: XY) => at(f, q[0], q[1], d1)))
  if (back) poly(m, [...p].reverse().map((q: XY) => at(f, q[0], q[1], d0)))
  rim(m, f, p, d0, d1, false, (s: XY, t: XY) => !ends && ((s === p[1] && t === p[2]) || (s === p[3] && t === p[0])))
}
const ring = (cx: number, cy: number, r: number, n: number, a0: number, z: number): V3[] => Array.from({ length: n }, (_: unknown, i: number): V3 => [cx + r * Math.cos(a0 + (2 * Math.PI * i) / n), cy + r * Math.sin(a0 + (2 * Math.PI * i) / n), z])
const cone = (m: Part, base: V3[], tip: V3) => base.forEach((a: V3, i: number) => m.tri(a, base[(i + 1) % base.length], tip))
/** A closed upright box, turned by `a`. */
function post(m: Part, cx: number, cy: number, hx: number, hy: number, z0: number, z1: number, a = 0, caps = 'tb') {
  const c = Math.cos(a), s = Math.sin(a), r = (z: number): V3[] => ([[-hx, -hy], [hx, -hy], [hx, hy], [-hx, hy]] as XY[]).map(([x, y]: XY): V3 => [cx + x * c - y * s, cy + x * s + y * c, z])
  m.loft([r(z0), r(z1)])
  if (caps.includes('t')) m.cap(r(z1), true)
  if (caps.includes('b')) m.cap(r(z0), false)
}

type Mats = { brick: Part; white: Part; tile: Part; dark: Part; grey: Part; win: Part }
type Rose = { u: number; z: number; r: number }
type Tracery = { z0: number; zs: number; zt: number; w: number; out: number; zo: number; n: number; ls: number; lt: number; roses: Rose[]; plate: Part; back: Part; pane?: Part; star?: boolean }

// ------------------------------------------------------------------ plan and heights
const G = 18.2 // the ground round the church
const XW = -21.3, XE = 21.5, YS = -7.6, YN = 4.7, YC = -1.45, YA = 11.45, XA = 14.65 // nave and choir walls, the nave's axis, the aisle's north and east walls
const RIDGE = 42.6, SL = 1.64, EAVE = 32.25
const roofZ = (y: number) => RIDGE - SL * Math.abs(y - YC)
const leanZ = (y: number) => 36.0 - 0.52 * y // the lead roof between the tents
const TENTS = [10.7, 5.15, -0.4, -5.95, -11.5, -17.1]
const SWIN = [-17.2, -11.8, -6.1, 5.0, 10.6, 17.4]
const SBUT: [number, number, number][] = [[-14.7, 0.55, 1.25], [-9.2, 0.57, 1.25], [-3.35, 0.5, 1.25], [2.05, 0.5, 1.25], [7.7, 0.55, 1.35], [13.8, 0.85, 1.6]]

export function build(D: boolean): Mats {
  const M: Mats = { brick: new Part(), white: new Part(), tile: new Part(), dark: new Part(), grey: new Part(), win: new Part() }
  const { brick, white, tile, dark, grey, win } = M
  const FS = faceAt(0, YS, S), FN = faceAt(0, YA, N), FE = faceAt(XE, YC, E), FW = faceAt(XW, YC, W)
  const floor = (a: XY, b: XY) => a[1] < Z0 + 0.01 && b[1] < Z0 + 0.01

  // ---------------------------------------------------------------- windows
  /** A window of `n` lights under roses, in a stepped reveal. Returns the cut; the tracery stands in it. */
  function tracery(f: Face, c: number, t: Tracery): Cut {
    const d1 = D ? -0.22 : 0, d2 = -0.5, dp = -0.34, seg = D ? 4 : 2
    // the plate: a pointed head whose lower edge is the heads of the lights
    const lw = (2 * t.w) / t.n, bar2 = D ? 0.07 : 0.09, low: XY[] = [[c - t.w, t.ls]]
    for (let i = 0; i < t.n; i++) {
      const m = c - t.w + lw * (i + 0.5), h = lw / 2 - bar2
      if (D) for (const q of arch(m, h, 0, t.ls, t.lt, 2).slice(2).reverse()) low.push(q)
      else low.push([m - h, t.ls], [m, t.lt], [m + h, t.ls])
    }
    const head = arch(c, t.w, 0, t.zs, t.zt, seg).slice(2), p: XY[] = [...low, [c + t.w, t.ls], ...(t.ls < t.zs - 0.01 ? head : head.slice(1, -1))]
    const holes = t.roses.map((r: Rose): XY[] => (t.star ? Array.from({ length: D ? 20 : 10 }, (_: unknown, i: number): XY => { const n = D ? 20 : 10, a = Math.PI / 2 + (2 * Math.PI * i) / n, q = r.r * (0.82 + 0.18 * Math.cos(5 * (a - Math.PI / 2))); return [c + r.u + q * Math.cos(a), r.z + q * Math.sin(a)] }) : disc(c + r.u, r.z, r.r, D ? 12 : 6)))
    plate(t.plate, f, p, holes, d2, dp, false, true)
    // the lower edge of the plate
    for (let i = 0; i + 1 < low.length; i++) poly(t.plate, [at(f, low[i][0], low[i][1], d2), at(f, low[i + 1][0], low[i + 1][1], d2), at(f, low[i + 1][0], low[i + 1][1], dp), at(f, low[i][0], low[i][1], dp)])
    for (let i = 1; i < t.n; i++) box(brick, f, c - t.w + lw * i - bar2, c - t.w + lw * i + bar2, t.z0, t.ls, d2, dp + 0.0, 'bt')
    if (D && !t.star) for (const r of t.roses) {
      plate(brick, f, disc(c + r.u, r.z, r.r + 0.11, 12), [disc(c + r.u, r.z, r.r - 0.03, 12)], dp, dp + 0.09)
      foils(f, c + r.u, r.z, r.r - 0.02, d2, dp - 0.03)
    }
    // brick edges of the lights' heads
    if (D && t.plate !== brick) for (let i = 0; i + 1 < low.length; i++) if (Math.abs(low[i][1] - low[i + 1][1]) > 0.01) bar(brick, f, low[i], low[i + 1], 0.11, d2, dp + 0.07, true)
    if (t.pane) for (const r of t.roses) plane(t.pane, f, disc(c + r.u, r.z, r.r + 0.05, D ? 12 : 6), d2 + 0.07)
    const inner: Cut = { p: arch(c, t.w, t.z0, t.zs, t.zt, seg), d: d2, m: t.back }
    // the glazing's crossbars
    if (D && t.back === win) for (let z = t.z0 + 1.1; z < t.ls - 0.3; z += 1.1) box(dark, f, c - t.w, c + t.w, z - 0.035, z + 0.035, d2, d2 + 0.07, 'lr')
    if (!D) return inner
    // the sloping sill in front of the outer reveal
    ext(brick, f, [[d2, t.z0 - 0.02], [d2, t.z0 - 0.4], [0.02, t.z0 - 0.4], [0.02, t.z0 - 0.36]], c - t.out, c + t.out, [0, 1, 2], '')
    return { p: arch(c, t.out, t.z0 - 0.4, t.zs, t.zo, seg), d: d1, in: [inner] }
  }
  /** The six foils of a rose: blunt cusps standing in from its rim. */
  function foils(f: Face, u: number, z: number, r: number, d0: number, d1: number) {
    for (let i = 0; i < 6; i++) {
      const a = (Math.PI / 3) * i, w = 0.26, q = (b: number, s: number): XY => [u + s * r * Math.cos(b), z + s * r * Math.sin(b)], p: XY[] = [q(a - w, 1), q(a + w, 1), q(a, 0.5)]
      plane(brick, f, p, d1); rim(brick, f, p, d0, d1)
    }
  }
  const small = (z0: number, zs: number, zt: number, w: number, d = -0.4, m: Part = win, side = brick) => (c: number): Cut => ({ p: arch(c, w, z0, zs, zt, D ? 4 : 2), d, m, side })
  /** Hanging points under a band, for the brick friezes. */
  function frieze(f: Face, u0: number, u1: number, z: number, pitch: number, h: number, d: number) {
    const n = Math.max(1, Math.round((u1 - u0) / pitch)), w = (u1 - u0) / n
    for (let i = 0; i < n; i++) { const c = u0 + w * (i + 0.5), a = at(f, c - w * 0.42, z, d), b = at(f, c, z - h, d), e = at(f, c + w * 0.42, z, d), a0 = at(f, c - w * 0.42, z, 0), b0 = at(f, c, z - h, 0), e0 = at(f, c + w * 0.42, z, 0); brick.tri(a, b, e); poly(brick, [a0, b0, b, a]); poly(brick, [b0, e0, e, b]) }
  }
  /** A band run round a plan path whose outside lies to the right: section [offset, z] pairs from the bottom to the top. */
  function band(m: Part, path: XY[], sec: XY[]) {
    const n = path.length, off = (i: number, o: number): XY => {
      const d = (a: XY, b: XY): XY => { const l = Math.hypot(b[0] - a[0], b[1] - a[1]); return [(b[1] - a[1]) / l, -(b[0] - a[0]) / l] }
      const p = i ? d(path[i - 1], path[i]) : d(path[0], path[1]), q = i < n - 1 ? d(path[i], path[i + 1]) : p, k = 1 + p[0] * q[0] + p[1] * q[1]
      return k < 0.01 ? [path[i][0] + p[0] * o, path[i][1] + p[1] * o] : [path[i][0] + ((p[0] + q[0]) / k) * o, path[i][1] + ((p[1] + q[1]) / k) * o]
    }
    for (let i = 0; i + 1 < n; i++) for (let k = 0; k + 1 < sec.length; k++) {
      const [o0, z0] = sec[k], [o1, z1] = sec[k + 1], a = off(i, o0), b = off(i + 1, o0), c = off(i + 1, o1), e = off(i, o1)
      m.quad([a[0], a[1], z0], [b[0], b[1], z0], [c[0], c[1], z1], [e[0], e[1], z1])
    }
    for (const i of [0, n - 1]) { const v = sec.map(([o, z]: XY): V3 => { const q = off(i, o); return [q[0], q[1], z] }); poly(m, i ? v.reverse() : v) }
  }
  /** Buttresses: a section in (d, z) from the ground up, with its sloping caps. */
  const buttress = (f: Face, u: number, hw: number, sec: XY[]) => ext(brick, f, [[0, Z0], [sec[0][0], Z0], ...sec, [0, sec[sec.length - 1][1]]], u - hw, u + hw, [0, sec.length + 2, ...(sec[sec.length - 1][0] === 0 ? [sec.length + 1] : [])])
  /** A dark slit: a panel standing 7 cm before the wall, sides closed. */
  const slit = (f: Face, p: XY[]) => { plane(dark, f, p, 0.07); rim(dark, f, p, 0, 0.07) }
  const octagon = (cx: number, cy: number, r: number, z: number) => ring(cx, cy, r / Math.cos(Math.PI / 8), 8, Math.PI / 8, z)
  /** Stacked rings, closed below and above. */
  function lathe(m: Part, cx: number, cy: number, pr: XY[]) {
    m.loft(pr.map(([r, z]: XY) => octagon(cx, cy, r, z)))
    m.cap(octagon(cx, cy, pr[0][0], pr[0][1]), false); m.cap(octagon(cx, cy, pr[pr.length - 1][0], pr[pr.length - 1][1]), true)
  }

  // ---------------------------------------------------------------- south wall
  const sw: Tracery = { z0: 22.45, zs: 28.95, zt: 30.3, w: 0.76, out: 0.98, zo: 30.6, n: 2, ls: 27.85, lt: 28.4, roses: [{ u: 0, z: 29.13, r: 0.6 }], plate: white, back: win }
  relief(brick, FS, rect(XW, XE, Z0, EAVE), 0, SWIN.map((c: number) => tracery(FS, c, sw)))
  for (const [u, hw, d] of SBUT) buttress(FS, u, hw, [[d, 28.6], [0, 31.0]])
  buttress(FS, XW + 0.55, 0.55, [[1.2, 28.6], [0, 31.0]])
  box(white, FS, XW + 1.1, XE - 1.4, 31.1, 31.75, 0, 0.08)
  const step = (d: number): XY[] => [[d, 26.6], [d * 0.55, 27.6], [d * 0.55, 29.6], [0, 30.95]]
  // ---------------------------------------------------------------- choir: east wall, gable, buttresses, pinnacles
  {
    const big: Tracery = { z0: 22.5, zs: 28.2, zt: 31.3, w: 1.22, out: 1.52, zo: 31.65, n: 3, ls: 27.75, lt: 28.35, roses: [{ u: 0, z: 30.17, r: 0.62 }, { u: -0.59, z: 28.98, r: 0.47 }, { u: 0.59, z: 28.98, r: 0.47 }], plate: white, back: win }
    const side: Tracery = { z0: 22.5, zs: 27.45, zt: 28.85, w: 0.78, out: 1.03, zo: 29.15, n: 2, ls: 26.35, lt: 26.85, roses: [{ u: 0, z: 27.6, r: 0.6 }], plate: white, back: win }
    const cuts = [tracery(FE, 0, big), tracery(FE, -3.16, side), tracery(FE, 3.16, side)]
    // the gable's twin blind windows and its lancet
    for (const s of [-1, 1]) {
      const c = s * 1.24
      cuts.push({ p: arch(c, 0.84, 32.95, 34.9, 36.35, D ? 4 : 2), d: -0.14, m: white, in: [] })
      const back = D ? -0.14 : -0.14
      bar(brick, FE, [c, 33.0], [c, 34.3], 0.14, back, back + 0.1)
      for (const t of [-1, 1]) for (const k of [-1, 1]) bar(brick, FE, [c + t * 0.42 + k * 0.36, 34.2], [c + t * 0.42, 34.85], 0.12, back, back + 0.1, true)
      if (D) for (let i = 0; i < 6; i++) { const a = (Math.PI / 3) * i + Math.PI / 6, r = (b: number, q: number): XY => [c + q * Math.cos(b), 35.45 + q * Math.sin(b)]; bar(brick, FE, r(a, 0.4), r(a + Math.PI / 6, 0.22), 0.07, back, back + 0.08); bar(brick, FE, r(a + Math.PI / 6, 0.22), r(a + Math.PI / 3, 0.4), 0.07, back, back + 0.08) }
      // one light is a real slit
      if (s < 0) box(dark, FE, c + 0.33, c + 0.51, 33.4, 34.3, back, back + 0.07)
    }
    cuts.push(D ? { p: arch(0, 0.24, 37.35, 39.7, 40.2, 3), d: -0.2, m: brick, in: [{ p: rect(-0.13, 0.13, 37.5, 39.6), d: -0.3, m: white }] } : { p: arch(0, 0.24, 37.35, 39.7, 40.2, 1), d: -0.2, m: white })
    const T = 0.85, rake = (u: number) => 43.15 - SL * Math.abs(u), out: XY[] = [[-6.15, Z0], [6.15, Z0], [6.15, rake(6.15)], [1.05, rake(1.05)], [0.95, 43.6], [-0.95, 43.6], [-1.05, rake(1.05)], [-6.15, rake(6.15)]]
    relief(brick, FE, out, 0, cuts)
    plane(brick, FE, [[-6.15, 31.5], [6.15, 31.5], ...out.slice(2)], -T, [], true)
    rim(brick, FE, out, -T, 0, false, (a: XY, b: XY) => floor(a, b))
    for (const s of [-1, 1]) bar(brick, FE, [s * 5.4, rake(5.4) + 0.02], [s * 1.0, rake(1.0) + 0.02], 0.22, -T - 0.07, 0.1, true, true)
    // the chimney-like top with its little saddle roof
    ext(brick, FE, [[-T - 0.07, 43.3], [0.07, 43.3], [0.07, 43.75], [-T / 2, 44.45], [-T - 0.07, 43.75]], -1.03, 1.03, [])
    if (D) box(brick, FE, -5.4, 5.4, 32.45, 32.7, 0, 0.13)
    for (const s of [-1, 1]) {
      const cx = XE - 0.5, cy = YC + s * 5.65
      lathe(brick, cx, cy, [[0.3, 31.0], [1.0, 32.25], [1.0, 36.1]])
      if (D) { lathe(brick, cx, cy, [[1.07, 32.45], [1.12, 32.6], [1.02, 32.75]]); lathe(brick, cx, cy, [[1.02, 33.5], [1.12, 33.62], [1.02, 33.8]]) }
      lathe(brick, cx, cy, [[1.12, 36.05], [1.12, 36.3], [0.98, 36.5], [0.15, 43.75]])
      if (D) lathe(dark, cx, cy, [[0.27, 43.75], [0.27, 44.05]])
      for (let i = 0; i < 8; i += 1) {
        const a = (i * Math.PI) / 4, h = faceAt(cx + Math.cos(a), cy + Math.sin(a), a)
        if (Math.cos(a) < -0.5 || i % 2 === (D ? 9 : 0)) continue
        slit(h, arch(0, 0.14, 34.0, 35.1, 35.5, 1))
      }
      const y = s < 0 ? -5.3 : 5.03 // the east buttresses stand a little apart from the corners
      buttress(FE, y, 0.47, step(1.3))
      buttress(s < 0 ? FS : faceAt(0, YN, N), s < 0 ? XE - 0.6 : -(XE - 0.6), 0.6, step(1.4))
      post(brick, XE + 0.08, YC + s * 6.2, 0.36, 0.36, 21.7, 31.2, Math.PI / 4)
    }
    // the choir's short north wall
    const fn = faceAt(0, YN, N)
    relief(brick, fn, rect(-XE, -XA, Z0, EAVE), 0, [tracery(fn, -17.5, sw)])
    box(white, fn, -XE + 1.4, -XA, 31.1, 31.75, 0, 0.08)
  }
  // ---------------------------------------------------------------- west front
  westFront()
  function westFront() {
    const f = FW, T = 0.85
    const half: XY[] = [[6.15, 42.0], [5.56, 42.0], [5.56, 39.85], [3.94, 42.4], [2.32, 39.9], [2.32, 42.75], [1.63, 42.75], [1.63, 40.8]]
    const out: XY[] = [[-6.15, Z0], [6.15, Z0], ...half, [0, 43.25], ...[...half].reverse().map(([u, z]: XY): XY => [-u, z])]
    const cuts: Cut[] = [], holes: XY[][] = []
    // three windows, their lights walled up and plastered
    cuts.push(tracery(f, 0, { z0: 24.05, zs: 27.5, zt: 30.7, w: 1.42, out: 1.68, zo: 31.05, n: 3, ls: 26.8, lt: 27.4, roses: [{ u: 0, z: 29.35, r: 0.68 }, { u: -0.68, z: 28.1, r: 0.5 }, { u: 0.68, z: 28.1, r: 0.5 }], plate: white, back: white, pane: win }))
    for (const s of [-1, 1]) cuts.push(tracery(f, s * 3.25, { z0: 22.75, zs: 27.2, zt: 28.75, w: 0.72, out: 1.0, zo: 29.05, n: 2, ls: 26.1, lt: 26.65, roses: [{ u: 0, z: 27.65, r: 0.52 }], plate: brick, back: white, star: true }))
    // the rose: eight plastered roundels round a glazed eye
    const zr = 35.4
    cuts.push({ p: disc(0, zr, 2.2, D ? 24 : 16), d: -0.24, m: white })
    const rg = (u: number, z: number, r: number, w: number, n: number, d: number) => plate(brick, f, disc(u, z, r + w, n), [disc(u, z, r, n)], -0.24, d)
    if (D) for (let i = 0; i < 8; i++) { const a = (Math.PI / 4) * (i + 0.5); rg(1.6 * Math.cos(a), zr + 1.6 * Math.sin(a), 0.49, 0.1, 12, -0.08) }
    else for (let i = 0; i < 8; i++) { const a = (Math.PI / 4) * i; bar(brick, f, [0.95 * Math.cos(a), zr + 0.95 * Math.sin(a)], [2.15 * Math.cos(a), zr + 2.15 * Math.sin(a)], 0.24, -0.24, -0.1) }
    rg(0, zr, 0.76, 0.26, D ? 16 : 10, -0.04)
    plane(win, f, disc(0, zr, 0.8, D ? 16 : 10), -0.17)
    if (D) { for (let i = 0; i < 10; i++) { const a = (Math.PI / 5) * i, q = (b: number, r: number): XY => [r * Math.cos(b), zr + r * Math.sin(b)], p: XY[] = [q(a - 0.12, 0.78), q(a + 0.12, 0.78), q(a, 0.6)]; plane(brick, f, p, -0.08); rim(brick, f, p, -0.17, -0.08) } box(white, f, -0.72, 0.72, zr - 0.03, zr + 0.03, -0.17, -0.1, 'lr'); box(white, f, -0.03, 0.03, zr - 0.72, zr + 0.72, -0.17, -0.1, 'bt') }
    // tall twin niches, open to the sky above the roof behind
    for (const s of [-1, 1]) for (const [c, w] of [[4.2, 0.31], [3.38, 0.31]] as XY[]) {
      const n = D ? 3 : 1, a = arch(s * c, w - 0.05, 0, 37.9, 38.42, n), rz = (u: number) => roofZ(YC + u) + 0.25
      const o: XY[] = [[a[0][0], rz(a[0][0])], [a[1][0], rz(a[1][0])], ...a.slice(2)]
      holes.push(o)
      cuts.push({ p: arch(s * c, w, 33.2, 37.9, 38.5, n), d: D ? -0.16 : -0.1, in: [{ p: o, d: -T, open: true }] })
    }
    // the middle gable's twin blind lancets
    for (const s of [-1, 1]) cuts.push({ p: arch(s * 0.37, 0.27, 40.0, 41.5, 41.78, D ? 4 : 2), d: -0.14, m: white })
    cuts.push({ p: arch(0, 1.5, Z0, 20.5, 22.75, D ? 5 : 3), d: -0.3, open: true }) // the portal stands before this
    relief(brick, f, out, 0, cuts)
    plane(brick, f, [[-6.15, 28], [6.15, 28], ...out.slice(2)], -T, holes, true)
    rim(brick, f, out, -T, 0, false, floor)
    // copings of the gables, caps and finials of the piers
    const fin = (u: number, z: number, h: number, w: number) => { const x = XW + T / 2, y = YC - u; post(brick, x, y, 0.06, 0.07, z - 0.1, z + h, 0, 't'); post(brick, x, y, 0.055, w, z + h * 0.45, z + h * 0.72) }
    const slope = (a: XY, b: XY) => bar(brick, f, a, b, 0.14, -T - 0.05, 0.08, true, true)
    for (const s of [-1, 1]) {
      slope([s * 5.56, 39.92], [s * 3.94, 42.47]); slope([s * 2.32, 39.97], [s * 3.94, 42.47]); slope([s * 1.63, 40.87], [0, 43.32])
      for (const [a, b, z, h] of [[5.56, 6.15, 42.0, 0], [1.63, 2.32, 42.75, 0.55]]) {
        const c = s * ((a + b) / 2), w = (b - a) / 2 + 0.07
        ext(brick, f, [[-T - 0.07, z - 0.16], [0.07, z - 0.16], [0.07, z], [-T / 2, z + 0.32], [-T - 0.07, z]], c - w, c + w, [])
        if (D && h) fin(c, z + 0.32, 0.45, 0.17)
      }
      if (D) fin(s * 3.94, 42.45, 0.55, 0.18)
    }
    if (D) {
      fin(0, 43.3, 0.55, 0.18)
      box(brick, f, -6.15, 6.15, 39.62, 39.8, 0, 0.13, 'lr'); frieze(f, -6.0, 6.0, 39.62, 0.42, 0.2, 0.11)
      box(brick, f, -5.7, 5.7, 32.55, 32.8, 0, 0.13); frieze(f, -5.6, 5.6, 32.55, 0.42, 0.22, 0.11)
    }
    // the portal in its shallow block
    const d = 0.35, w = 1.62, blk = rect(-w, w, Z0, 22.95)
    const a = (h: number, t: number) => arch(0, h, Z0, 20.5, t, D ? 5 : 3), leaf: Cut = { p: a(1.08, 22.05), d: d - 0.6, m: dark }
    relief(brick, f, blk, d, [D ? { p: a(1.42, 22.6), d: d - 0.18, in: [{ p: a(1.25, 22.33), d: d - 0.36, in: [leaf] }] } : { ...leaf, d: -0.2 }])
    const fan = arch(0, 0.98, 20.6, 20.62, 21.92, D ? 5 : 3)
    plane(win, f, fan, D ? d - 0.53 : -0.13)
    if (D) for (const u of [-0.6, -0.2, 0.2, 0.6]) box(dark, f, u - 0.03, u + 0.03, 20.6, 21.9 - Math.abs(u) * 0.75, d - 0.53, d - 0.46, 'bt')
    if (D) { box(dark, f, -1.06, 1.06, 20.42, 20.62, d - 0.6, d - 0.44); box(dark, f, -0.04, 0.04, G, 20.42, d - 0.6, d - 0.53, 'bt') }
    rim(brick, f, blk, 0, d, false, (p: XY, q: XY) => floor(p, q) || (p[1] > 22 && q[1] > 22))
    ext(brick, f, [[0, 22.95], [d, 22.95], [d + 0.08, 22.95], [d + 0.08, 23.08], [0, 24.02]], -w - 0.1, w + 0.1, [4])
  }
  // ---------------------------------------------------------------- nave roof
  {
    const x0 = XW + 0.8, x1 = XE - 0.8, th = 0.24
    for (const s of [-1, 1]) {
      const e = (s < 0 ? YS : YN) + s * 0.38, z = roofZ(e), put = (m: Part, r: V3[]) => poly(m, s < 0 ? r : [...r].reverse()), i = e - s * 0.42
      put(tile, [[x0, e, z], [x1, e, z], [x1, YC, RIDGE], [x0, YC, RIDGE]])
      put(dark, [[x0, e, z - th], [x1, e, z - th], [x1, e, z], [x0, e, z]])
      put(dark, [[x0, i, z - th], [x1, i, z - th], [x1, e, z - th], [x0, e, z - th]])
      for (const [x, q] of [[x0, 1], [x1, -1]]) { const r: V3[] = [[x, e, z - th], [x, i, z - th], [x, i, roofZ(i)], [x, e, z]]; poly(dark, s * q > 0 ? r : r.reverse()) }
    }
    if (D) ext(tile, faceAt(0, YC, S), [[-0.2, RIDGE - 0.35], [0.2, RIDGE - 0.35], [0.1, RIDGE + 0.12], [-0.1, RIDGE + 0.12]], x0, x1, [0])
  }
  // ---------------------------------------------------------------- north aisle
  {
    const stone: XY[] = [[-11.4, Z0], [7.3, Z0], [7.3, 25.4], [2.4, 25.9], [-6.2, 26.2], [-11.4, 25.4]]
    const lan = (c: number, blind = false): Cut => (D ? { p: arch(c, 0.52, 23.1, 26.7, 27.2, 3), d: -0.18, side: brick, m: brick, in: [{ p: arch(c, 0.36, 23.5, 26.6, 26.95, 3), d: -0.4, m: blind ? brick : win }] } : { p: arch(c, 0.45, 23.3, 26.7, 27.1, 2), d: -0.2, m: blind ? brick : win })
    const seg = (c: number, w: number, z0: number, z1: number, d: number, m: Part): Cut => ({ p: [[c - w, z0], [c + w, z0], [c + w, z1 - 0.35], [c + w * 0.55, z1 - 0.06], [c, z1], [c - w * 0.55, z1 - 0.06], [c - w, z1 - 0.35]], d, m, side: brick })
    // the fieldstone of the first church up to the windows' heads, brick over it: one wall face, two materials side by side
    const inStone = [lan(-8.1, true), lan(-3.6), lan(0.6), lan(4.9)], lows = [seg(-4.2, 1.0, Z0, 21.75, -0.12, brick), seg(1.05, 1.22, 19.85, 21.75, -0.35, win), seg(6.05, 1.0, Z0, 21.5, -0.12, brick)]
    const top = 29.85, zs = 25.2
    // below zs the stone field, above it brick; the lancets are cut through both, so the seam runs at their middle
    const split = (c: Cut, lo: boolean): Cut => { const cutP = (p: XY[]): XY[] => { const x0 = Math.min(...p.map((q: XY) => q[0])), x1 = Math.max(...p.map((q: XY) => q[0])); return lo ? [[x0, p[0][1]], [x1, p[1][1]], [x1, zs], [x0, zs]] : [[x0, zs], [x1, zs], ...p.slice(2)] }; return { ...c, p: cutP(c.p), in: c.in?.map((q: Cut) => split(q, lo)) } }
    void stone
    const wallN = (m: Part, u0: number, u1: number, z0: number, z1: number, cuts: Cut[]) => {
      // cuts that reach the seam are cut out as notches of the outline
      const lo = z1 === zs, p: XY[] = []
      const notch = [...cuts].sort((a: Cut, b: Cut) => (lo ? b.p[0][0] - a.p[0][0] : a.p[0][0] - b.p[0][0]))
      if (lo) { p.push([u0, z0], [u1, z0], [u1, z1]); for (const c of notch) p.push([c.p[2][0], zs], [c.p[1][0], c.p[1][1]], [c.p[0][0], c.p[0][1]], [c.p[3][0], zs]); p.push([u0, z1]) }
      else { p.push([u0, z0]); for (const c of notch) p.push([c.p[0][0], zs], ...[...c.p.slice(2)].reverse(), [c.p[1][0], zs]); p.push([u1, z0], [u1, z1], [u0, z1]) }
      return { m, p }
    }
    const loC = inStone.map((c: Cut) => split(c, true)), hiC = inStone.map((c: Cut) => split(c, false))
    const A = wallN(grey, -11.4, 7.3, Z0, zs, loC), B = wallN(brick, -11.4, 7.3, zs, top, hiC)
    plane(A.m, FN, A.p, 0, lows.map((c: Cut) => c.p)); plane(B.m, FN, B.p, 0)
    for (const c of lows) { rim(brick, FN, c.p, c.d, 0, true, floor); plane(c.m!, FN, c.p, c.d) }
    const deep = (c: Cut, d: number, inner = false) => {
      rim(c.side ?? brick, FN, c.p, c.d, d, true, (a: XY, b: XY) => Math.abs(a[1] - zs) < 1e-6 && Math.abs(b[1] - zs) < 1e-6)
      const kids = c.in ?? []
      if (!kids.length) plane(c.m ?? brick, FN, c.p, c.d)
      else { // a ring round the inner light, open at the seam
        const k = kids[0], lo = c.p[0][1] < zs - 0.01
        const o = lo ? [c.p[0], c.p[1], c.p[2], k.p[2], k.p[1], k.p[0], k.p[3], c.p[3]] : [c.p[0], k.p[0], ...[...k.p.slice(2)].reverse(), k.p[1], c.p[1], ...c.p.slice(2)]
        plane(brick, FN, o, c.d)
        for (const q of kids) deep(q, c.d, true)
      }
      void inner
    }
    for (const c of [...loC, ...hiC]) deep(c, 0)
    // brick to both sides of it, and the grille in the wide low window
    plane(brick, FN, rect(-XA, -11.4, Z0, top), 0); plane(brick, FN, rect(7.3, -XW, Z0, top), 0)
    if (D) { for (const u of [0.45, 1.05, 1.65]) box(brick, FN, u - 0.07, u + 0.07, 19.85, 21.6, -0.35, -0.2, 'bt'); box(brick, FN, -XA, 18.3, 27.65, 27.85, 0, 0.1); frieze(FN, -XA, 7.2, 27.65, 0.5, 0.18, 0.08) }
    // east and west ends
    poly(brick, [[XA, YN, Z0], [XA, YA, Z0], [XA, YA, leanZ(YA)], [XA, 3.7, leanZ(3.7)], [XA, YN, 32.0]])
    poly(brick, [[XW, YA, Z0], [XW, YN, Z0], [XW, YN, top], [XW, YA, top]])
    // the lead roof between and behind the tents
    const y1 = YA + 0.3, y0 = 3.6, z1 = leanZ(y1), z0 = leanZ(y0), xe = XA + 0.2, xw = TENTS[5]
    poly(dark, [[xe, y1, z1], [xw, y1, z1], [xw, y0, z0], [xe, y0, z0]])
    poly(dark, [[xe, y1, z1 - 0.22], [XW - 0.25, y1, z1 - 0.22], [XW - 0.25, y1, z1], [xe, y1, z1]])
    poly(dark, [[xe, YA - 0.05, z1 - 0.22], [XW - 0.25, YA - 0.05, z1 - 0.22], [XW - 0.25, y1, z1 - 0.22], [xe, y1, z1 - 0.22]])
    poly(dark, [[xe, y0, z0 - 0.22], [xe, y1, z1 - 0.22], [xe, y1, z1], [xe, y0, z0]]); poly(dark, [[XA - 0.05, y0, z0 - 0.22], [XA - 0.05, y1, z1 - 0.22], [xe, y1, z1 - 0.22], [xe, y0, z0 - 0.22]])
    // the tents: steep hipped cross roofs, one to a bay; the westernmost runs down to the west wall
    TENTS.forEach((c: number, i: number) => {
      const R = 35.45, yh = 8.6, ye = y1 + 0.03, zf = z1 + 0.04, hw = 2.15, wx = i === 5 ? XW - 0.28 : c - hw, yi = 2.85
      const a: V3 = [c, yh, R], b: V3 = [c, yi, R], e: V3 = [c + hw, ye, zf], w: V3 = [wx, ye, zf]
      poly(tile, [e, w, a]); poly(tile, [[c + hw, yi, zf], e, a, b]); 
      if (i === 5) { // west of the nave's gable wall only beside it
        const xg = XW + 0.8, zg = R - ((c - xg) / (c - wx)) * (R - zf), yw = YN + 0.01
        poly(tile, [w, [wx, yw, zf], [c, yw, R], a]); poly(tile, [[xg, yw, zg], [xg, yi, zg], b, [c, yw, R]])
      } else poly(tile, [w, [wx, yi, zf], b, a])
      if (i === 5) { poly(dark, [[wx, ye, zf - 0.24], [wx, YN, zf - 0.24], [wx, YN, zf], w]); poly(dark, [[wx, ye, zf - 0.24], [XW + 0.05, ye, zf - 0.24], [XW + 0.05, YN, zf - 0.24], [wx, YN, zf - 0.24]]) }
      if (D) { post(dark, c, yh, 0.07, 0.07, R - 0.15, R + 0.9); post(dark, c, yh, 0.11, 0.11, R + 0.9, R + 1.08) }
    })
    // the stair turret on the north-west corner
    const tx = [XW - 0.1, -18.55], ty = [8.45, YA + 0.1], cx = (tx[0] + tx[1]) / 2, cy = (ty[0] + ty[1]) / 2, hx = (tx[1] - tx[0]) / 2, hy = (ty[1] - ty[0]) / 2
    const sq = (o: number, z: number): V3[] => [[cx - hx - o, cy - hy - o, z], [cx + hx + o, cy - hy - o, z], [cx + hx + o, cy + hy + o, z], [cx - hx - o, cy + hy + o, z]]
    post(brick, cx, cy, hx, hy, 29, 34.0, 0, '')
    // its broad foot, weathered back below the roof
    brick.loft([sq(0.22, Z0), sq(0.22, 28.7), sq(0, 29.8)])
    dark.loft([sq(0.18, 33.85), sq(0.18, 34.05)]); dark.cap(sq(0.18, 33.85), false)
    cone(tile, sq(0.2, 34.03), [cx, cy, 38.9])
    if (D) post(dark, cx, cy, 0.08, 0.08, 38.5, 39.7)
    for (const g of [faceAt(tx[0], cy, W), faceAt(cx, ty[1], N)]) if (D) { const p = arch(0, 0.3, 31.4, 32.6, 33.1, 3); plate(brick, g, arch(0, 0.42, 31.25, 32.6, 33.28, 3), [p], 0, 0.14); slit(g, p) }
    if (D) band(brick, [[tx[0], ty[1]], [tx[0], ty[0]]], [[0, 33.55], [0.1, 33.6], [0.1, 33.85]])
  }
  // ---------------------------------------------------------------- south porch
  {
    const x0 = -4.0, x1 = 2.5, c = -0.75, yf = -11.6, T = 0.5, f = faceAt(0, yf, S)
    const out: XY[] = [[x0, Z0], [x1, Z0], [x1, 25.35], [1.38, 25.35], [1.38, 25.6], [c, 29.1], [-2.88, 25.6], [-2.88, 25.35], [x0, 25.35]]
    const a = (w: number, z: number) => arch(c, w, Z0, 20.35, z, D ? 5 : 3), leaf: Cut = { p: a(0.93, 21.85), d: D ? -0.75 : -0.4, m: dark }
    const cuts: Cut[] = [D ? { p: a(1.3, 22.4), d: -0.2, in: [{ p: a(1.12, 22.13), d: -0.4, in: [leaf] }] } : leaf]
    for (const s of [-1, 1]) cuts.push({ p: arch(c + s * 0.46, 0.25, 23.4, 25.7, 26.15, D ? 3 : 1), d: -0.2, in: D ? [{ p: rect(c + s * 0.46 - 0.13, c + s * 0.46 + 0.13, 23.75, 25.2), d: -0.34, m: dark }] : [] })
    relief(brick, f, out, 0, cuts)
    if (D) box(dark, f, c - 0.03, c + 0.03, G, 21.75, -0.75, -0.69, 'bt')
    const top = out.slice(2)
    plane(brick, f, [[x0, 23.2], [x1, 23.2], ...top], -T, [], true)
    rim(brick, f, [[x0, 23.9], [x1, 23.9], ...top], -T, 0, false, (p: XY, q: XY) => p[1] < 24 && q[1] < 24)
    for (const s of [-1, 1]) { bar(brick, f, [c + s * 2.2, 25.52], [c, 29.18], 0.2, -T - 0.06, 0.08, true, true); const u = s < 0 ? -3.45 : 1.95; box(brick, f, u - 0.63, u + 0.63, 25.3, 25.52, -T - 0.06, 0.08); plane(brick, f, rect(u - 0.63, u + 0.63, 25.3, 25.52), -T - 0.06, [], true) }
    if (D) { box(brick, f, c - 2.1, c + 2.1, 23.0, 23.12, 0, 0.08); frieze(f, c - 2.05, c + 2.05, 23.0, 0.3, 0.16, 0.07) }
    // side walls, the plastered strip under the eaves, small windows
    for (const s of [-1, 1]) {
      const g = faceAt(s < 0 ? x0 : x1, (yf + YS) / 2, s < 0 ? W : E), h = (YS - yf) / 2
      relief(brick, g, rect(-h, h, Z0, 24.0), 0, [D ? { p: arch(0, 0.55, 19.7, 21.0, 21.65, 3), d: -0.18, in: [{ p: arch(0, 0.33, 19.95, 21.0, 21.4, 3), d: -0.35, m: win }] } : { p: arch(0, 0.4, 19.8, 21.0, 21.5, 2), d: -0.2, m: win }])
      box(white, g, s < 0 ? -h + 1.25 : -h + 0.3, s < 0 ? h - 0.3 : h - 1.25, 22.95, 23.75, 0, 0.07)
      if (D) box(brick, g, -h, h, 22.5, 22.65, 0, 0.12, 'lr')
      const ex = c + s * 3.55, ze = 24.0, R = 28.6, put = (m: Part, r: V3[]) => poly(m, s < 0 ? r : [...r].reverse()), ya = yf + T - 0.05, yb = YS + 0.05
      put(tile, [[ex, yb, ze], [ex, ya, ze], [c, ya, R], [c, yb, R]])
      put(dark, [[ex, yb, ze - 0.2], [ex, ya, ze - 0.2], [ex, ya, ze], [ex, yb, ze]])
      put(dark, [[ex - s * 0.4, yb, ze - 0.2], [ex - s * 0.4, ya, ze - 0.2], [ex, ya, ze - 0.2], [ex, yb, ze - 0.2]])
      { const r: V3[] = [[ex, ya, ze - 0.2], [ex - s * 0.4, ya, ze - 0.2], [ex - s * 0.4, ya, ze + 0.4 * ((R - ze) / 3.55)], [ex, ya, ze]]; poly(dark, s < 0 ? r : r.reverse()) }
    }
  }
  // ---------------------------------------------------------------- string course and plinth round the church
  if (D) {
    const but = (u: number, hw: number, d: number): XY[] => [[u - hw, YS], [u - hw, YS - d], [u + hw, YS - d], [u + hw, YS]]
    const sec: XY[] = [[0, 21.5], [0.13, 21.6], [0.13, 21.76], [0, 21.92]], ped: XY[] = [[0.09, Z0], [0.09, 18.75], [0, 18.82]]
    const south1: XY[] = [[XW, YC - 1.75], [XW, YS - 1.2], [XW + 1.1, YS - 1.2], [XW + 1.1, YS], ...SBUT.slice(0, 2).flatMap(([u, hw, d]: [number, number, number]) => but(u, hw, d)), [-4.0, YS]]
    const y = YC - 5.3, n = YC + 5.03, south2: XY[] = [[2.55, YS], ...SBUT.slice(4).flatMap(([u, hw, d]: [number, number, number]) => but(u, hw, d)), [XE - 1.2, YS], [XE - 1.2, YS - 1.4], [XE, YS - 1.4], [XE, y - 0.47], [XE + 1.3, y - 0.47], [XE + 1.3, y + 0.47], [XE, y + 0.47], [XE, n - 0.47], [XE + 1.3, n - 0.47], [XE + 1.3, n + 0.47], [XE, n + 0.47], [XE, YN + 1.4], [XE - 1.2, YN + 1.4], [XE - 1.2, YN], [XA, YN]]
    for (const p of [south1, south2, [[XW, 8.1], [XW, YC + 1.75]] as XY[]]) band(brick, p, sec)
    for (const p of [south1.slice(1), south2]) band(grey, p, ped)
  }
  // ---------------------------------------------------------------- ridge turret
  {
    const cx = -0.55, cy = YC, hf = (r: number) => r * Math.tan(Math.PI / 8)
    lathe(dark, cx, cy, [[1.72, 39.2], [1.7, 41.4], [1.47, 43.3]])
    lathe(dark, cx, cy, [[1.6, 43.3], [1.6, 43.5], [1.4, 43.62]])
    for (let i = 0; i < 8; i++) {
      const a = (i * Math.PI) / 4, f = faceAt(cx + 1.38 * Math.cos(a), cy + 1.38 * Math.sin(a), a), v = a + Math.PI / 8, r = 1.32 / Math.cos(Math.PI / 8), h = hf(1.38)
      post(dark, cx + r * Math.cos(v), cy + r * Math.sin(v), 0.13, 0.15, 43.55, 46.1, v, '')
      if (D) { // the pointed heads of the lantern's openings
        const p: XY[] = [[-h, 45.35], [-h + 0.17, 45.35], [-0.15, 45.72], [0, 45.95], [0.15, 45.72], [h - 0.17, 45.35], [h, 45.35], [h, 46.12], [-h, 46.12]]
        plane(dark, f, p, 0); plane(dark, f, p, -0.1, [], true); rim(dark, f, p, -0.1, 0, false, (_q: XY, w: XY) => w[1] > 46)
      }
      // steep gablets with a small trefoil opening, running back into the spire
      const g = faceAt(cx + 1.4 * Math.cos(a), cy + 1.4 * Math.sin(a), a), w = hf(1.4), L = at(g, -w, 46.4), R = at(g, w, 46.4), T = at(g, 0, 48.5, -0.12), B = at(g, 0, 48.3, -0.62)
      dark.tri(L, R, T); dark.tri(R, B, T); dark.tri(T, B, L)
      const q = 1.46 / Math.cos(Math.PI / 8)
      if (D) post(dark, cx + q * Math.cos(v), cy + q * Math.sin(v), 0.08, 0.08, 46.35, 48.45, v, 't')
      if (D) { post(dark, cx + 1.26 * Math.cos(a), cy + 1.26 * Math.sin(a), 0.05, 0.05, 48.3, 49.3, a, 't'); post(dark, cx + q * Math.cos(v), cy + q * Math.sin(v), 0.12, 0.12, 47.95, 48.05, v) }
    }
    lathe(dark, cx, cy, [[1.45, 46.05], [1.62, 46.15], [1.62, 46.38]])
    lathe(dark, cx, cy, [[1.2, 46.3], [0.84, 49.1], [0.1, 60.0]])
    lathe(dark, cx, cy, [[0.1, 59.9], [0.24, 60.05], [0.24, 60.2], [0.1, 60.35]])
    if (D) { post(dark, cx, cy, 0.04, 0.04, 60.3, 62.0); post(dark, cx, cy, 0.04, 0.5, 61.25, 61.33) }
    else { post(dark, cx, cy, 0.07, 0.07, 60.3, 62.0); post(dark, cx, cy, 0.07, 0.5, 61.2, 61.36) }
  }
  friary(M, D)
  return M
}

/** The friary's wings round the courtyard, plainer than the church: west wing, refectory, museum block, glass hall and the old street wall. */
function friary(M: Mats, D: boolean) {
  const { brick, white, tile, dark, grey, win } = M
  const floor = (a: XY, b: XY) => a[1] < Z0 + 0.01 && b[1] < Z0 + 0.01
  /** A white wooden window in a plaster wall. */
  const sash = (f: Face, c: number, w: number, z0: number, z1: number, rows: number): Cut => {
    if (D) {
      plate(white, f, rect(c - w, c + w, z0, z1), [rect(c - w + 0.11, c + w - 0.11, z0 + 0.11, z1 - 0.11)], -0.14, -0.05)
      box(white, f, c - 0.05, c + 0.05, z0 + 0.1, z1 - 0.1, -0.14, -0.06, 'bt')
      for (let i = 1; i < rows; i++) { const z = z0 + ((z1 - z0) * i) / rows + 0.1; box(white, f, c - w + 0.1, c + w - 0.1, z - 0.04, z + 0.04, -0.14, -0.07, 'lr') }
      box(dark, f, c - w - 0.08, c + w + 0.08, z0 - 0.08, z0, 0, 0.08)
    }
    return { p: rect(c - w, c + w, z0, z1), d: D ? -0.14 : 0, m: win, side: white }
  }

  // ---------------------------------------------------------------- west wing: two plastered storeys under a long tiled roof
  {
    const x0 = -17.4, x1 = -7.2, y0 = YA, y1 = 49.3, xc = -12.3, top = 24.45, ym = (y0 + y1) / 2, h = (y1 - y0) / 2, R = 29.1, k = 0.86
    const up = { w: [48.3, 47.0, 44.6, 43.3, 40.8, 38.25, 37.05, 35.6, 34.25, 33.05, 31.8, 30.55, 29.1, 27.65, 25.05, 22.85, 21, 18.9, 17.5, 16.2], e: [48.1, 46.6, 45.2, 42.6, 40.0, 36.5, 32.3, 28.4, 25.2, 22.3, 19.3, 16.7, 14.2] }
    const lo = { w: [47.8, 44.0, 37.95, 35.5, 32.95, 30.1, 27.25, 24.75, 22.55, 20.5], e: [47.8, 44.9, 39.7, 36.2, 33.2, 29.3, 26.2, 23.3, 20.2, 15.2] }
    for (const s of [-1, 1]) {
      const f = faceAt(s < 0 ? x0 : x1, ym, s < 0 ? W : E), u = (y: number) => s * (y - ym), door = s < 0 ? 40.9 : 18.0
      relief(grey, f, rect(-h, h, Z0, top), 0, [
        ...(s < 0 ? up.w : up.e).map((y: number) => sash(f, u(y), 0.47, 22.25, 23.8, 3)), ...(s < 0 ? lo.w : lo.e).map((y: number) => sash(f, u(y), 0.58, 19.3, 21.0, 2)),
        { p: rect(u(door) - 0.6, u(door) + 0.6, 18.45, 21.0), d: -0.25, m: dark, side: white },
      ])
      if (s < 0) { box(grey, f, u(door) - 1.1, u(door) + 1.1, Z0, 18.42, 0, 1.2, 'b'); if (D) box(grey, f, u(door) - 1.1, u(door) + 1.1, Z0, 18.2, 1.2, 1.55, 'b') }
      // roof
      const ex = xc + s * 5.62, ze = R - k * 5.62, yb = 51.9, ya = YA, put = (m: Part, r: V3[]) => poly(m, s < 0 ? r : [...r].reverse())
      put(tile, [[ex, y1, ze], [ex, ya, ze], [xc, ya, R], [xc, yb, R], [xc + s * 2, yb, R - k * 2], [xc + s * 5.0, y1 + 0.02, R - k * 5.0]])
      put(dark, [[ex, y1, ze - 0.2], [ex, ya, ze - 0.2], [ex, ya, ze], [ex, y1, ze]])
      put(dark, [[ex - s * 0.6, y1, ze - 0.2], [ex - s * 0.6, ya, ze - 0.2], [ex, ya, ze - 0.2], [ex, y1, ze - 0.2]])
      // the long dormer: a strip of windows between dark posts under a flat metal roof
      const d0 = 15.2, d1 = 48.4, dm = (d0 + d1) / 2, dh = (d1 - d0) / 2, g = faceAt(xc + s * 4.62, dm, s < 0 ? W : E), zr = (o: number) => 27.62 - 0.36 * (o - 1.9)
      const zt = zr(4.62) - 0.1, n = 26, pitch = (2 * dh) / n, cuts: Cut[] = []
      if (D) for (let i = 0; i < n; i++) { const c = -dh + pitch * (i + 0.5); cuts.push({ p: rect(c - 0.44, c + 0.44, 25.45, 26.42), d: -0.12, m: win, side: white }) }
      else cuts.push({ p: rect(-dh + 0.35, dh - 0.35, 25.45, 26.42), d: -0.12, m: win })
      relief(dark, g, rect(-dh, dh, 24.95, zt), 0, cuts)
      const X = (o: number) => xc + s * o
      for (const [y, q] of [[d0, 1], [d1, -1]]) { const r: V3[] = [[X(1.9), y, 27.3], [X(4.62), y, 24.95], [X(4.62), y, zr(4.62) - 0.02], [X(1.9), y, 27.6]]; poly(dark, s * q > 0 ? r : r.reverse()) }
      const ya2 = d0 - 0.12, yb2 = d1 + 0.12
      put(dark, [[X(4.85), yb2, zr(4.85)], [X(4.85), ya2, zr(4.85)], [X(1.75), ya2, zr(1.75)], [X(1.75), yb2, zr(1.75)]])
      put(dark, [[X(4.85), yb2, zr(4.85) - 0.16], [X(4.85), ya2, zr(4.85) - 0.16], [X(4.85), ya2, zr(4.85)], [X(4.85), yb2, zr(4.85)]])
      put(dark, [[X(1.75), yb2, zr(1.75) - 0.16], [X(1.75), ya2, zr(1.75) - 0.16], [X(4.85), ya2, zr(4.85) - 0.16], [X(4.85), yb2, zr(4.85) - 0.16]])
      for (const [y, q] of [[ya2, 1], [yb2, -1]]) { const r: V3[] = [[X(1.75), y, zr(1.75) - 0.16], [X(4.85), y, zr(4.85) - 0.16], [X(4.85), y, zr(4.85)], [X(1.75), y, zr(1.75)]]; poly(dark, s * q > 0 ? r : r.reverse()) }
    }
  }
  // ---------------------------------------------------------------- the refectory wing: brick, with the buttressed courtyard front
  {
    const x0 = -17.5, x1 = 12, y0 = 49.3, y1 = 61, yc = 55.15, R = 33.4, k = 1.26, top = 25.95, c = (x0 + x1) / 2, h = (x1 - x0) / 2
    const f = faceAt(c, y0, S), n = faceAt(c, y1, N), X = (px: number) => 3.83 + (px - 640) / 32.2 - c
    const cuts: Cut[] = []
    // the walk's great arches, glazed; the second is the way in
    for (const [px, w, z0] of [[404, 0.93, 18.7], [508, 1.0, Z0], [622, 1.05, 18.7], [740, 1.08, 18.7]]) {
      const u = X(px), a = (g: number, zt: number) => arch(u, w - g, z0, 20.55, zt, D ? 4 : 2)
      cuts.push(D ? { p: a(0, 22.45), d: -0.18, in: [{ p: a(0.2, 22.15), d: -0.42, m: win }] } : { p: a(0.08, 22.35), d: -0.3, m: win })
      if (D) { box(dark, f, u - 0.05, u + 0.05, z0, 21.95, -0.42, -0.34, 'bt'); box(dark, f, u - w + 0.2, u + w - 0.2, 20.35, 20.47, -0.42, -0.33, 'lr') }
    }
    for (const px of [837, 878]) cuts.push({ p: [[X(px) - 0.6, 18.75], [X(px) + 0.6, 18.75], [X(px) + 0.6, 20.95], [X(px), 21.25], [X(px) - 0.6, 20.95]], d: -0.15 })
    for (const px of [410, 494, 529, 609, 643, 719, 752, 825, 857]) cuts.push({ p: arch(X(px), 0.27, 24.2, 24.95, 25.35, D ? 3 : 1), d: -0.2, m: win })
    cuts.push({ p: rect(X(350), X(384), 23.55, 25.75), d: -0.2, m: dark })
    relief(brick, f, rect(-h, h, Z0, top), 0, cuts)
    for (const px of [334, 448, 562, 681, 799]) {
      const u = X(px)
      if (px === 334) continue // behind the stair
      if (D) { ext(brick, f, [[0, Z0], [1.0, Z0], [1.0, 20.6], [0.68, 20.6], [0.68, 23.2], [0.36, 23.2], [0.36, 25.05], [0, 25.05]], u - 0.47, u + 0.47, [0, 7]); for (const [d0, d1, z] of [[0.68, 1.06, 20.6], [0.36, 0.74, 23.2], [0, 0.42, 25.05]]) ext(dark, f, [[d0, z], [d1, z], [d1, z + 0.08], [d0, z + 0.36]], u - 0.51, u + 0.51, [3]) }
      else ext(brick, f, [[0, Z0], [0.95, Z0], [0.95, 20.7], [0.4, 23.6], [0.4, 25.05], [0, 25.4]], u - 0.47, u + 0.47, [0, 5])
    }
    // the spiral stair to the upper floor
    {
      const sx = X(337) + c, sy = y0 - 1.55, r = 1.35
      post(dark, sx, sy, 0.09, 0.09, Z0, 24.6)
      if (D) {
        const N1 = 22, a0 = Math.PI * 0.95, turn = (Math.PI * 3.1) / N1
        for (let i = 0; i < N1; i++) {
          const z = 18.3 + ((23.5 - 18.3) * (i + 1)) / N1, a = a0 - turn * i, q = (b: number, e: number, zz: number): V3 => [sx + e * Math.cos(b), sy + e * Math.sin(b), zz], b = a + turn * 1.08
          dark.loft([[q(a, 0.08, z - 0.22), q(a, r, z - 0.22), q(b, r, z - 0.22), q(b, 0.08, z - 0.22)], [q(a, 0.08, z), q(a, r, z), q(b, r, z), q(b, 0.08, z)]])
          dark.cap([q(a, 0.08, z - 0.22), q(a, r, z - 0.22), q(b, r, z - 0.22), q(b, 0.08, z - 0.22)], false); dark.cap([q(a, 0.08, z), q(a, r, z), q(b, r, z), q(b, 0.08, z)], true)
        }
      }
      box(dark, f, X(337) - 0.2, X(384) + 0.35, 23.36, 23.5, 0, 1.7)
      if (D) box(dark, f, X(337) - 0.2, X(384) + 0.35, 24.4, 24.47, 1.63, 1.7)
    }
    relief(brick, n, rect(-h, h, Z0, top), 0)
    for (const x of [-11.9, -3.9, 6.9]) ext(brick, n, [[0, Z0], [1.0, Z0], [1.0, 23.4], [0, 25.2]], -(x - c) - 0.5, -(x - c) + 0.5, [0, 3])
    // gable walls standing a little above the tiles
    for (const s of [-1, 1]) {
      const g = faceAt(s < 0 ? x0 : x1, yc, s < 0 ? W : E), H = 5.85, T = 0.55, rk = (u: number) => R + 0.4 - k * Math.abs(u)
      const o: XY[] = [[-H, Z0], [H, Z0], [H, rk(H)], [0.35, rk(0.35)], ...(s > 0 ? [[0.35, 34.35], [-0.35, 34.35]] as XY[] : []), [-0.35, rk(0.35)], [-H, rk(H)]]
      relief(brick, g, o, 0); plane(brick, g, [[-H, 25.6], [H, 25.6], ...o.slice(2)], -T, [], true); rim(brick, g, o, -T, 0, false, floor)
      if (s < 0) for (const y of [49.75, 53.3, 57.0]) ext(brick, g, [[0, Z0], [1.3, Z0], [1.3, 22.6], [0, 24.8]], -(y - yc) - 0.55, -(y - yc) + 0.55, [0, 3])
      const e = (yc + s * (H + 0.4)), ze = R - k * (H + 0.4), a = x0 + T - 0.05, b = x1 - T + 0.05, put = (m: Part, r: V3[]) => poly(m, s < 0 ? r : [...r].reverse())
      put(tile, [[a, e, ze], [b, e, ze], [b, yc, R], [a, yc, R]])
      put(dark, [[a, e, ze - 0.2], [b, e, ze - 0.2], [b, e, ze], [a, e, ze]])
      put(dark, [[a, e - s * 0.45, ze - 0.2], [b, e - s * 0.45, ze - 0.2], [b, e, ze - 0.2], [a, e, ze - 0.2]])
      for (const [x, q] of [[a, 1], [b, -1]]) { const r: V3[] = [[x, e, ze - 0.2], [x, e - s * 0.45, ze - 0.2], [x, e - s * 0.45, ze + 0.45 * k], [x, e, ze]]; poly(dark, s * q > 0 ? r : r.reverse()) }
    }
    for (const x of [-8.0, 2.3]) {
      const q = (y: number, d: number): V3 => [0, y - d * 0.783, R - k * (yc - y) + d * 0.622], ya = 53.65, yb = 54.35, w = 0.5
      const ringAt = (d: number, g = 0): V3[] => [[x - w + g, q(ya + g, d)[1], q(ya + g, d)[2]], [x + w - g, q(ya + g, d)[1], q(ya + g, d)[2]], [x + w - g, q(yb - g, d)[1], q(yb - g, d)[2]], [x - w + g, q(yb - g, d)[1], q(yb - g, d)[2]]]
      dark.loft([ringAt(-0.05), ringAt(0.12)]); win.cap(ringAt(0.12), true)
    }
  }
  // ---------------------------------------------------------------- museum block of 2013 on the old east wing's wall: brick below, pale metal above
  {
    const x0 = 10.4, xn = 11.3, x1 = 16.9, ya = 34.6, ym = 41.7, yb = 53.75, Y0 = 40.2, top = 29.5, e = faceAt(x1, 44, E), s = faceAt(13, ya, S)
    const roof: V3[] = [[x0, ya, top], [x1, ya, top], [x1, yb, top], [xn, yb, top], [xn, ym, top], [x0, ym, top]]
    poly(grey, roof)
    const seams = (f: Face, u0: number, u1: number, z0: number) => { if (D) for (let z = 28.0; z > z0 + 0.5; z -= 1.35) box(grey, f, u0, u1, z - 0.03, z + 0.03, 0, 0.03, 'lr') }
    // south: panels, a louvre band, and the glazed stair at the street corner
    plane(white, s, rect(x0 - 13, 14.2 - 13, Z0, top)); seams(s, x0 - 13, 1.2, Z0)
    box(dark, s, x0 - 13, 1.2, 28.35, 28.85, 0, 0.05)
    plane(win, s, rect(1.2, x1 - 13, Z0, top)); plane(win, e, rect(ya - 44, 37.6 - 44, 21.45, top)); plane(grey, e, rect(ya - 44, Y0 - 44, Z0, 21.45)) // the stone wall runs on under the glass
    for (const [f, u0, u1] of [[s, 1.2, 3.96], [e, ya - 44 - 0.06, 37.6 - 44]] as [Face, number, number][]) {
      for (const z of D ? [22.0, 23.3, 26.0, 29.05] : [23.3, 26.0, 29.05]) box(dark, f, u0, u1, z - 0.09, z + (z > 29 ? 0.47 : 0.09), 0, 0.09)
      for (const u of [u0 + 0.08, (u0 + u1) / 2, u1 - 0.08]) box(dark, f, u - 0.08, u + 0.08, 21.6, 29.0, 0, 0.07, 'b')
    }
    // east: the old wall with four plastered niches under the panels
    relief(brick, e, [[37.6 - 44, 21.45], [Y0 - 44, 21.45], [Y0 - 44, Z0], [yb - 44, Z0], [yb - 44, 27.4], [37.6 - 44, 27.4]], 0, [41.3, 44.7, 47.7, 50.3].map((y: number) => ({ p: arch(y - 44, 0.42, 24.6, 25.55, 26.15, D ? 3 : 2), d: -0.12, m: white })))
    relief(white, e, rect(37.6 - 44, yb - 44, 27.4, top), 0.06); rim(white, e, rect(37.6 - 44, yb - 44, 27.4, top), 0, 0.06)
    seams(faceAt(x1 + 0.06, 44, E), 37.6 - 44, yb - 44, 27.4)
    // west and north
    const w = faceAt(x0, 44, W), w2 = faceAt(xn, 44, W)
    plane(white, w, rect(44 - ym, 44 - ya, Z0, top)); seams(w, 44 - ym, 44 - ya, Z0); box(dark, w, 44 - ym, 44 - ya, 28.35, 28.85, 0, 0.05)
    poly(white, [[x0, ym, top], [x0, ym, Z0], [xn, ym, Z0], [xn, ym, top]].reverse() as V3[])
    plane(win, w2, rect(44 - 45, 44 - ym, Z0, 28.2)); plane(brick, w2, rect(44 - 49.35, 44 - 45, Z0, 26.4)); plane(white, w2, [[44 - yb, 26.4], [-1, 26.4], [-1, 28.2], [44 - ym, 28.2], [44 - ym, top], [44 - yb, top]])
    for (const z of [22, 25.1]) box(dark, w2, -1, 44 - ym, z - 0.1, z + 0.1, 0, 0.08)
    if (D) for (const u of [-0.93, 0.6]) box(dark, w2, u - 0.07, u + 0.07, Z0, 28.2, 0, 0.07, 'b')
    const nf = faceAt(14, yb, N); plane(brick, nf, rect(14 - x1, 14 - xn, Z0, 27.4)); relief(white, nf, rect(14 - x1, 14 - xn, 27.4, top), 0.06); rim(white, nf, rect(14 - x1, 14 - xn, 27.4, top), 0, 0.06)
    post(dark, 13.0, 40.0, 1.5, 1.05, top - 0.05, 31.3)
    // the glass entrance hall
    const X0 = x1, X1 = 23.0, Y1 = 51.7, H = 23.6
    const sides: [Face, number, number, number][] = [[faceAt((X0 + X1) / 2, Y0, S), (X1 - X0) / 2, 4, 2], [faceAt(X1, (Y0 + Y1) / 2, E), (Y1 - Y0) / 2, 6, 3], [faceAt((X0 + X1) / 2, Y1, N), (X1 - X0) / 2, 4, 2]]
    for (const [f, hw, nD, nL] of sides) {
      plane(win, f, rect(-hw, hw, Z0, H))
      const n = D ? nD : nL
      for (let i = 0; i <= n; i++) { const u = -hw + 0.07 + ((2 * hw - 0.14) * i) / n; box(dark, f, u - 0.07, u + 0.07, Z0, H - 0.3, 0, 0.09, 'bt') }
      box(dark, f, -hw - 0.09, hw + 0.09, 21.15, 21.4, 0, 0.12)
    }
    ext(dark, sides[1][0], [[-X1 + X0, H - 0.32], [0.14, H - 0.32], [0.14, H + 0.1], [-X1 + X0, H + 0.1]], -5.89, 5.89, [3, 2]); poly(grey, [[X0, Y0 - 0.14, H + 0.1], [X1 + 0.14, Y0 - 0.14, H + 0.1], [X1 + 0.14, Y1 + 0.14, H + 0.1], [X0, Y1 + 0.14, H + 0.1]])
  }
  // ---------------------------------------------------------------- street wall of fieldstone with the glazed stone store behind it
  {
    const f = faceAt(16.9, 24.6, E), b = faceAt(16.1, 24.6, W), u0 = 14.5 - 24.6, u1 = 34.6 - 24.6, top = 21.45
    const cuts: Cut[] = ([[20.4, 0.62, 20.3], [25.7, 0.6, 19.75], [32.6, 0.6, 19.85]] as V3[]).map(([y, w, z]: V3, i: number): Cut => ({ p: arch(y - 24.6, w, Z0, z - 0.8, z, D ? 3 : 2), d: i ? -0.4 : -0.5, m: i ? brick : dark, side: brick }))
    relief(grey, f, rect(u0, u1, Z0, top), 0, cuts)
    if (D) for (const [y, w, z] of [[20.4, 0.62, 20.3], [25.7, 0.6, 19.75], [32.6, 0.6, 19.85]] as V3[]) { const o = arch(y - 24.6, w + 0.3, Z0, z - 0.8, z + 0.34, 3), q = arch(y - 24.6, w, Z0, z - 0.8, z, 3); plate(brick, f, [o[1], ...o.slice(2), o[0], q[0], ...[...q.slice(2)].reverse(), q[1]], [], 0, 0.06) }
    poly(grey, [[16.1, 14.5, top], [16.9, 14.5, top], [16.9, 34.6, top], [16.1, 34.6, top]])
    poly(grey, [[16.1, 14.5, Z0], [16.9, 14.5, Z0], [16.9, 14.5, top], [16.1, 14.5, top]])
    plane(grey, b, rect(-u1, -u0, Z0, top))
    // glass front to the courtyard, glass roof on dark beams
    const g = faceAt(10.7, 24.9, W), y0 = 15.2, y1 = 34.6, hw = (y1 - y0) / 2, n = D ? 9 : 4, zr = (x: number) => 21.55 + (16.95 - x) * 0.07
    plane(win, g, rect(-hw, hw, Z0, 21.85)); poly(win, [[10.7, y0, Z0], [16.1, y0, Z0], [16.1, y0, 21.5], [10.7, y0, 21.87]])
    const slab = (z: number): V3[] => [[10.1, y0 - 0.3, zr(10.1) + z], [16.95, y0 - 0.3, zr(16.95) + z], [16.95, y1, zr(16.95) + z], [10.1, y1, zr(10.1) + z]]
    dark.loft([slab(-0.18), slab(0.06)]); dark.cap(slab(-0.18), false); dark.cap(slab(0.06), true) // dark glass, unlit in the dusk photos
    for (let i = 0; i <= n; i++) {
      const y = y0 + 0.08 + ((y1 - y0 - 0.16) * i) / n
      box(dark, g, 24.9 - y - 0.06, 24.9 - y + 0.06, Z0, 21.87, 0, 0.09, 'bt')
      const c = (x: number, z: number): V3[] => [[x, y - 0.07, zr(x) + z], [x, y + 0.07, zr(x) + z]], A = [...c(10.1, 0.06), ...c(16.95, 0.06)], B = [...c(10.1, 0.2), ...c(16.95, 0.2)]
      poly(dark, [B[0], B[2], B[3], B[1]]); poly(dark, [A[0], A[2], B[2], B[0]]); poly(dark, [B[1], B[3], A[3], A[1]]); poly(dark, [A[2], A[3], B[3], B[2]]); poly(dark, [A[1], A[0], B[0], B[1]])
    }
  }
}

function save(file: string, m: Mats, closed: boolean) {
  for (const p of Object.values(m)) for (let i = 1; i < p.pos.length; i += 3) p.pos[i] -= Z0
  const parts = ([
    [m.brick, finish('brick', 0xa96f5a)], [m.white, finish('plaster', 0xeee6d8)], [m.tile, finish('roof-tile', 0xb8694e)],
    [m.dark, finish('slate', 0x5f676d)], [m.grey, finish('fieldstone', 0xa09e9a)], [m.win, PALETTE.window],
  ] as [Part, MaterialSpec][]).filter(([p]: [Part, MaterialSpec]) => p.triangles).map(([part, material]: [Part, MaterialSpec]) => ({ part, material }))
  if (closed) closeBacks(parts, 1500)
  const bytes = writeGlb('St. Johannis, Neubrandenburg', parts)
  writeFileSync(join(import.meta.dir, '..', 'models', `${file}.glb`), bytes)
  console.log(file, parts.map((p: { part: Part; material: MaterialSpec }) => `${p.material.name} ${p.part.triangles}`).join(', '), 'total', parts.reduce((a: number, p: { part: Part }) => a + p.part.triangles, 0), `${(bytes.length / 1000).toFixed(0)} KB`)
}
if (import.meta.main) { save(ID, build(false), false); save(`${ID}.detail`, build(true), !process.argv.includes('--fast')) }
