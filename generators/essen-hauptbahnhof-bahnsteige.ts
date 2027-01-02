/**
 * Essen Hauptbahnhof, the platform roofs: four long steel roofs on two rows of columns, folded
 * down toward the gutters over the columns, and a flat one over Gleis 21/22. One model each; the tracks, the platforms and the
 * viaduct below them are the map's.
 *
 * Sources
 * - OSM ways 259226807 (Gleis 1/2), 259200330 (Gleis 4-6), 259200333 (Gleis 7-10), 259200344
 *   (Gleis 11/12), 259200339 (Gleis 21/22); the numbers are those of the platform relations 3488780, 3488783, 3488784,
 *   3488781 and 3488782 under them. https://www.openstreetmap.org/way/259226807 (ODbL)
 * - DOM, DGM and DOP of Nordrhein-Westfalen, Geobasis NRW, dl-de/zero-2-0,
 *   https://www.opengeodata.nrw.de/produkte/geobasis/
 * Photos
 * - Essen-Hauptbahnhof-Bahnsteig-2013.jpg, Tuxyso, CC BY-SA 3.0 (Gleis 10: fascia, beams, columns)
 * - Peron Essen Hbf.jpg, MOs810, CC BY 4.0, 11 November 2025 (end of a roof)
 * - Panoramax 421a6810, 1e6495b0, 409be158, 8a65eeb0, VeeBack02, CC BY-SA 4.0, 14 November 2026
 *   (Gleis 11/12, underside and lamps)
 * - Clp 20140730 2034 94 80 0425 529-5 D-DB Essen Hbf.jpg, Christian Liebscher (Platte), CC BY-SA 3.0,
 *   30 July 2014 (Gleis 21/22: smooth fascia, flush underside, round lamps)
 *
 * Measured
 * - Outlines (OSM, checked with the DOP). Section (DOM, every 20 m): edge 13.1, folds 12.7, middle
 *   12.8 m above 84.6 m a.s.l.; Gleis 11/12 edge 12.9, middle 12.55. Lift housings to 13.7. Joints (DOP).
 *   Gleis 21/22: flat at 11.7, a parapet to 12.5 along its west part.
 * Estimated
 * - The columns of Gleis 21/22, which no open photo shows, set as under the others.
 * - Fascia 0.95 m deep, column rows and their spacing of 6.6 m, a beam at half that.
 *
 * The columns run down to y = 0, the lowest ground under the roof: the map's terrain carries the
 * embankment with its platforms, but dips at the street underpasses, where they show as long legs.
 * Left out: stairs, lifts, kiosks, signs and overhead line masts under and through the roofs.
 */
import { writeFileSync } from 'node:fs'
import { closeUp, roomFor } from './close-backs'
import { Part, writeGlb, type MaterialSpec, type V3 } from './mesh'
import { PALETTE, finish } from './palette'

type XY = [number, number]
const at = (p: XY, z: number): V3 => [p[0], p[1], z]
const lerp = (a: XY, b: XY, t: number): XY => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]
const dist = (a: XY, b: XY) => Math.hypot(b[0] - a[0], b[1] - a[1])
/** Outward normal of an edge of a counter-clockwise outline. */
const out = (a: XY, b: XY): XY => { const l = dist(a, b); return [(b[1] - a[1]) / l, -(b[0] - a[0]) / l] }
const push = (p: XY, n: XY, d: number): XY => [p[0] + n[0] * d, p[1] + n[1] * d]

/** Ends of a stretch of roof, south and north edge, in metres east and north of 7.01464, 51.4517. */
type Station = [XY, XY]
type Roof = { id: string; bearing: number; lift: number; origin: XY; narrow?: boolean; flat?: boolean; parts: Station[][]; joints: number[]; housings: [number, number, number][] }
const ROOFS: Roof[] = [
  { id: '1-2', bearing: 351.7, lift: -5.44, origin: [26, 7], joints: [-21.7, 61.7], housings: [[-83.4, -8.3, 3.6]], parts: [
    [[[-93.5, -17.1], [-94.9, -5.7]], [[27, -0.4], [24.7, 13.5]], [[57.1, 3.8], [54.7, 18.1]], [[87.1, 7.9], [84.9, 22.1]], [[147.3, 16.7], [145.4, 30.5]]]] },
  { id: '4-6', bearing: 352.2, lift: -6.77, origin: [17.5, -20.8], joints: [-15.3, 64.9], housings: [[-77.1, -33, 3.8], [27.9, -19.2, 1.6]], parts: [
    [[[-89.2, -42], [-91, -29.1]], [[-69.3, -39.5], [-71.2, -26.3]], [[101, -16.4], [99.4, -2.9]], [[125.9, -12.5], [124.3, 0.5]]]] },
  { id: '7-10', bearing: 353, lift: -0.73, origin: [-34, -48], joints: [-89.1, -12.9], housings: [[-76.8, -55.2, 3.6]], parts: [
    [[[-175.3, -73.2], [-176, -66.8]], [[-147.4, -69.65], [-148.1, -63.25]]],
    [[[-147, -69.6], [-148.3, -58.3]], [[33.9, -46.6], [32.4, -33.9]]],
    [[[33.8, -41.26], [32.9, -33.85]], [[106.9, -32.2], [105.7, -24]]]] },
  { id: '11-12', bearing: 353, lift: -0.91, origin: [-58, -71], narrow: true, joints: [-87.1, -22.9], housings: [[-72.3, -74.3, 3.2]], parts: [
    [[[-144.8, -86.2], [-145.6, -78.2]], [[-101.2, -81.4], [-102.4, -72.9]], [[-57.6, -76.5], [-58.6, -67.3]], [[29.3, -65.3], [27.9, -55.8]]]] },
  { id: '21-22', bearing: 351, lift: -2.35, origin: [161, 48.5], flat: true, joints: [], housings: [], parts: [
    [[[54.2, 27.5], [52.8, 38.2]], [[71, 29.7], [70.8, 40.1]]],
    [[[71.4, 29.8], [71, 44.7]], [[205, 47.5], [203, 61.5]], [[224.5, 50.7], [222.5, 64]], [[247.9, 55.4], [246, 66.9]], [[268.8, 60.7], [267.2, 69.6]]]] },
]

/** `lift` takes heights above 84.6 m a.s.l. to y = 0, which the map puts 0.3 m under the lowest ground at the columns. */
function build(r: Roof, detail: boolean) {
  const top = new Part(), edge = new Part(), steel = new Part(), under = new Part(), lamp = new Part()
  const t = (r.bearing * Math.PI) / 180, C = Math.cos(t), S = Math.sin(t)
  const local = ([x, y]: XY): XY => { const e = x - r.origin[0], n = y - r.origin[1]; return [e * C - n * S, e * S + n * C] }
  const [HI, LO, MID] = r.flat ? [11.7, 11.7, 11.7] : r.narrow ? [12.95, 12.6, 12.55] : [13.1, 12.7, 12.8], DEEP = r.flat ? 0.85 : 0.95
  /** One cross-section: points across the roof with the height of its top and of its underside. */
  type Cut = { p: XY; z: number; u: number }[]
  const cut = ([s, n]: Station): Cut => {
    const w = dist(s, n), e = Math.min(4.2, 0.4 * w), q = (d: number) => lerp(s, n, d / w), m = w < 9 ? LO : MID
    if (r.flat) return [s, q(e), q(w / 2), q(w - e), n].map((p) => ({ p, z: HI, u: HI - DEEP + 0.08 })) // flush panels
    return [{ p: s, z: HI, u: HI - 0.55 }, { p: q(e), z: LO, u: LO - 0.5 }, { p: q(w / 2), z: m, u: LO - 0.5 }, { p: q(w - e), z: LO, u: LO - 0.5 }, { p: n, z: HI, u: HI - 0.55 }]
  }
  const mix = (a: Station, b: Station, k: number): Station => [lerp(a[0], b[0], k), lerp(a[1], b[1], k)]
  /** A box between two points, w wide, its underside falling from z0a to z0b. */
  const beam = (p: Part, a: XY, b: XY, w: number, z0a: number, z0b: number, za: number, zb: number, ends = false) => {
    const n = out(a, b), [a0, b0, a1, b1] = [push(a, n, w / 2), push(b, n, w / 2), push(a, n, -w / 2), push(b, n, -w / 2)]
    p.quad(at(a0, z0a), at(b0, z0b), at(b0, zb), at(a0, za)); p.quad(at(b1, z0b), at(a1, z0a), at(a1, za), at(b1, zb)); p.quad(at(b0, z0b), at(a0, z0a), at(a1, z0a), at(b1, z0b))
    if (ends) { p.quad(at(a1, z0a), at(a0, z0a), at(a0, za), at(a1, za)); p.quad(at(b0, z0b), at(b1, z0b), at(b1, zb), at(b0, zb)) }
  }
  const box = (p: Part, x0: number, y0: number, x1: number, y1: number, z0: number, z1: number) => {
    const q: XY[] = [[x0, y0], [x1, y0], [x1, y1], [x0, y1]]
    q.forEach((a, i) => { const b = q[(i + 1) % 4]; p.quad(at(a, z0), at(b, z0), at(b, z1), at(a, z1)) }); p.quad(at(q[0], z1), at(q[1], z1), at(q[2], z1), at(q[3], z1))
  }
  for (const raw of r.parts) {
    const part = raw.map(([s, n]): Station => [local(s), local(n)]), cuts = part.map(cut)
    for (let i = 0; i < part.length - 1; i++) {
      const a = cuts[i], b = cuts[i + 1]
      for (let k = 0; k < 4; k++) {
        top.quad(at(a[k].p, a[k].z), at(b[k].p, b[k].z), at(b[k + 1].p, b[k + 1].z), at(a[k + 1].p, a[k + 1].z))
        under.quad(at(b[k].p, b[k].u), at(a[k].p, a[k].u), at(a[k + 1].p, a[k + 1].u), at(b[k + 1].p, b[k + 1].u))
      }
      // the fascia, a hollow box hanging 0.95 m deep along each edge
      for (const [p, q] of [[part[i][0], part[i + 1][0]], [part[i + 1][1], part[i][1]]] as [XY, XY][]) {
        const n = out(p, q), [p1, q1, p2, q2] = [push(p, n, 0.04), push(q, n, 0.04), push(p, n, -0.22), push(q, n, -0.22)], f = HI + 0.1, g = HI - DEEP
        edge.quad(at(p1, g), at(q1, g), at(q1, f), at(p1, f)); edge.quad(at(q2, g), at(p2, g), at(p2, f), at(q2, f))
        edge.quad(at(p1, f), at(q1, f), at(q2, f), at(p2, f)); edge.quad(at(q1, g), at(p1, g), at(p2, g), at(q2, g))
        if (detail && !r.flat) for (const z of [g + 0.3, g + 0.52]) { const [p3, q3] = [push(p, n, 0.12), push(q, n, 0.12)]; edge.quad(at(p3, z), at(q3, z), at(q3, z + 0.09), at(p3, z + 0.09)); edge.quad(at(p3, z + 0.09), at(q3, z + 0.09), at(q1, z + 0.14), at(p1, z + 0.14)); edge.quad(at(q3, z), at(p3, z), at(p1, z - 0.05), at(q1, z - 0.05)) }
      }
    }
    // its ends, the same height as the section behind them
    for (const [c, s] of [[cuts[0], 1], [cuts[cuts.length - 1], -1]] as [Cut, number][]) for (let k = 0; k < 4; k++) {
      const a = c[s > 0 ? k + 1 : k], b = c[s > 0 ? k : k + 1], n = out(a.p, b.p), [a1, b1, a2, b2] = [push(a.p, n, 0.06), push(b.p, n, 0.06), push(a.p, n, -0.2), push(b.p, n, -0.2)], inner = r.flat && (s > 0 ? raw !== r.parts[0] : raw === r.parts[0]), f = inner ? 0.04 : 0.12, g = (h: { z: number }) => h.z - DEEP
      edge.quad(at(a1, g(a)), at(b1, g(b)), at(b1, b.z + f), at(a1, a.z + f)); edge.quad(at(b2, g(b)), at(a2, g(a)), at(a2, a.z + f), at(b2, b.z + f))
      // its top runs parallel to the roof plane behind it
      const o = s > 0 ? cuts[1] : cuts[cuts.length - 2], j = s > 0 ? k + 1 : k, l = dist(a.p, o[j].p), nx = -(o[j].p[1] - a.p[1]) / l, ny = (o[j].p[0] - a.p[0]) / l
      const tilt = (b.z - a.z) / ((b.p[0] - a.p[0]) * nx + (b.p[1] - a.p[1]) * ny), up = (q: XY) => at(q, a.z + f + tilt * ((q[0] - a.p[0]) * nx + (q[1] - a.p[1]) * ny))
      // (at the step in the outline of Gleis 21/22 one felt runs on)
      ;(inner ? top : edge).quad(up(a1), up(b1), up(b2), up(a2)); edge.quad(at(b1, g(b)), at(a1, g(a)), at(a2, g(a)), at(b2, g(b)))
      if (k === 0) for (const [p1, p2, h] of s > 0 ? [[b1, b2, b]] as const : [[a2, a1, a]] as const) edge.quad(at(p1, g(h)), at(p2, g(h)), at(p2, h.z + f), at(p1, h.z + f))
      if (k === 3) for (const [p1, p2, h] of s > 0 ? [[a2, a1, a]] as const : [[b1, b2, b]] as const) edge.quad(at(p1, g(h)), at(p2, g(h)), at(p2, h.z + f), at(p1, h.z + f))
    }
    // columns, the beams along their rows and across the roof
    const x0 = Math.max(part[0][0][0], part[0][1][0]), x1 = Math.min(part[part.length - 1][0][0], part[part.length - 1][1][0]), L = x1 - x0
    const across = (x: number): Station => {
      const i = Math.max(0, Math.min(part.length - 2, part.findIndex((s, k) => k > 0 && (s[0][0] + s[1][0]) / 2 >= x) - 1)), [a, b] = [part[i], part[i + 1]]
      const on = (p: XY, q: XY): XY => lerp(p, q, (x - p[0]) / (q[0] - p[0]))
      return [on(a[0], b[0]), on(a[1], b[1])]
    }
    const n = Math.max(2, Math.round((L - 3) / 6.6)), step = (L - 3) / n, B = LO - (r.flat ? DEEP - 0.08 : 1.05)
    const rows = (s: Station): [XY, XY] => { const w = dist(s[0], s[1]), h = w > 11 ? 2.4 : w > 7.8 ? 1.5 : 1.1; return [lerp(s[0], s[1], 0.5 - h / w), lerp(s[0], s[1], 0.5 + h / w)] }
    for (let i = 0; i <= n; i++) {
      const x = x0 + 1.5 + i * step, s = across(x), [p, q] = rows(s)
      for (const c of [p, q]) box(steel, c[0] - 0.22, c[1] - 0.22, c[0] + 0.22, c[1] + 0.22, -99, B + 0.1)
      if (r.flat) { // no beams under the panels, a round lamp in every bay
        if (i < n) for (const [c, k] of [[0, p], [1, q]] as [0 | 1, XY][]) {
          const d = lerp(lerp(s[c], k, 0.45), lerp(across(x + step)[c], rows(across(x + step))[c], 0.45), 0.5), R = detail ? 0.2 : 0.3, m = detail ? 10 : 4, z = B - 0.12
          const ring = Array.from({ length: m }, (_, j): XY => [d[0] + R * Math.cos((j * 2 * Math.PI) / m), d[1] + R * Math.sin((j * 2 * Math.PI) / m)])
          ring.forEach((a, j) => { const b = ring[(j + 1) % m]; lamp.quad(at(a, z), at(b, z), at(b, B + 0.02), at(a, B + 0.02)); if (j > 0 && j < m - 1) lamp.tri(at(ring[0], z), at(b, z), at(a, z)) })
        }
        continue
      }
      if (i < n) { const e = rows(across(x + step)); beam(steel, p, e[0], 0.3, B, B, LO - 0.45, LO - 0.45, i === 0); beam(steel, q, e[1], 0.3, B, B, LO - 0.45, LO - 0.45, i === 0) }
      if (i === n) { const e: XY = [p[0] + 0.3, p[1]], f: XY = [q[0] + 0.3, q[1]]; beam(steel, p, e, 0.3, B, B, LO - 0.45, LO - 0.45, true); beam(steel, q, f, 0.3, B, B, LO - 0.45, LO - 0.45, true) }
      for (const o of detail && i < n ? [0, step / 2] : [0]) {
        const a = across(x + o), [u, v] = rows(a), w = dist(a[0], a[1]), g = HI - 0.75
        beam(steel, u, lerp(a[0], a[1], 0.2 / w), 0.2, B + 0.06, g, LO - 0.4, HI - 0.5); beam(steel, v, lerp(a[0], a[1], 1 - 0.2 / w), 0.2, B + 0.06, g, LO - 0.4, HI - 0.5)
        beam(steel, u, v, 0.2, B + 0.12, B + 0.12, LO - 0.45, LO - 0.45)
        // a lamp in every bay, across the middle of each side
        if (i < n && (detail || i % 2 === 0)) for (const [c, k] of [[0, u], [1, v]] as [0 | 1, XY][]) {
          const d = lerp(a[c], k, 0.5), y = d[1] + (across(x + o + 1.6)[c][1] - a[c][1]) / 2, z = (LO + HI) / 2 - 0.62, sx = detail ? 0.75 : 2
          const m: XY[] = [[d[0] + 1.6 - sx, y - 0.12], [d[0] + 1.6 + sx, y - 0.12], [d[0] + 1.6 + sx, y + 0.12], [d[0] + 1.6 - sx, y + 0.12]]
          m.forEach((g0, j) => { const g1 = m[(j + 1) % 4]; lamp.quad(at(g0, z), at(g1, z), at(g1, z + 0.25), at(g0, z + 0.25)) }); lamp.quad(at(m[3], z), at(m[2], z), at(m[1], z), at(m[0], z))
        }
      }
    }
    // the raised joints
    const [X0, X1] = [x0, x1]
    for (const j of r.joints) {
      const x = local([j, r.origin[1] + (j - r.origin[0]) * Math.tan(-t)])[0]; if (x < X0 + 1 || x > X1 - 1) continue
      const a = cut(across(x)), b = cut(across(x + 0.45)), h = 0.18
      for (let k = 0; k < 4; k++) {
        const [a0, a1, b0, b1] = [a[k], a[k + 1], b[k], b[k + 1]], u = (c: { p: XY; z: number }, up: number) => at(c.p, c.z + up)
        edge.quad(u(a0, h), u(b0, h), u(b1, h), u(a1, h)); edge.quad(u(a1, 0), u(a0, 0), u(a0, h), u(a1, h)); edge.quad(u(b0, 0), u(b1, 0), u(b1, h), u(b0, h))
      }
    }
  }
  if (r.flat) { // the parapet that parts off the roof beside the yard
    const run: XY[] = ([[55, 32], [72, 34.4], [107.5, 39], [106.6, 48.6]] as XY[]).map(local)
    for (let i = 0; i < 3; i++) beam(edge, run[i], run[i + 1], 0.3, LO - 0.05, LO - 0.05, 12.5, 12.5, true)
    for (let i = 0; i < 3; i++) { const n = out(run[i], run[i + 1]), [a, b] = [run[i], run[i + 1]]; edge.quad(at(push(a, n, 0.15), 12.5), at(push(b, n, 0.15), 12.5), at(push(b, n, -0.15), 12.5), at(push(a, n, -0.15), 12.5)) }
  }
  for (const [x, y, w] of r.housings) { const [a, b] = local([x, y]); box(edge, a - w / 2, b - 0.8, a + w / 2, b + 0.8, LO - 0.1, 13.65); if (detail) box(top, a - w / 2 - 0.1, b - 0.9, a + w / 2 + 0.1, b + 0.9, 13.6, 13.76) }
  return { top, edge, steel, under, lamp }
}

for (const r of ROOFS) for (const detail of [false, true]) {
  const m = build(r, detail)
  for (const p of Object.values(m)) for (let i = 1; i < p.pos.length; i += 3) p.pos[i] = p.pos[i] < -90 ? 0 : p.pos[i] + r.lift
  const parts: { part: Part; material: MaterialSpec }[] = [
    { part: m.top, material: finish('roof-felt', 0x74797d) },
    { part: m.edge, material: finish('fascia-grey', r.flat ? 0xc4c1bc : 0xaba9a3, 0.7) },
    { part: m.steel, material: finish('steel-grey', 0x7f7c79, 0.7) },
    { part: m.under, material: finish('soffit-grey', 0xb9b5ab) },
    { part: m.lamp, material: { ...PALETTE.window, color: 0xd8d2bf } },
  ]
  const id = `essen-hauptbahnhof-bahnsteig-${r.id}`
  const tris = () => parts.reduce((a, p) => a + p.part.triangles, 0), before = tris(), size = writeGlb(id, parts).length
  if (!process.env.PLAIN) closeUp(parts, detail ? roomFor(before, 40000, size, 1_500_000) : roomFor(before, 5000, size, 250_000))
  const glb = writeGlb(id, parts), file = `models/${id}${detail ? '.detail' : ''}.glb`
  writeFileSync(file, glb)
  console.log(file, before, size, '->', tris(), 'triangles', glb.length, 'bytes')
}
