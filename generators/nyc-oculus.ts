/**
 * The Oculus (World Trade Center Transportation Hub; Santiago Calatrava,
 * opened 2016): procedural, CC0-1.0, no textures.
 *   bun generators/nyc-oculus.ts
 * writes models/nyc-oculus.glb (low) and models/nyc-oculus.detail.glb.
 *
 * Model frame (as mesh.ts): x = model east, y = model north, z up, metres.
 * The long axis runs along y; the placement turns it to bearing 128°, the
 * axis of the OSM outline. Anchor: area centroid of way/278033606. z = 0 is
 * the plaza.
 *
 * What it is: a hall about 100 x 33 m (OSM's eye-shaped outline) under 114
 * steel ribs, 57 a side. Each rib is one member: it stands on the plaza,
 * leans in up the hall's wall, then sweeps out in one curve to a thin tip.
 * Side by side they make two wings. The wings are not mirror images: each
 * reaches furthest at one end, the -x wing at Church Street, the +x wing at
 * Greenwich Street. At both ends the last ribs run into a smooth white prow
 * over a portal with the doors, below the round end of the skylight.
 *
 * Reworked December 2026 (second time), from open evidence only. Changes to
 * the massing, and why:
 * - the wings' tips no longer turn back in at the tall ends but run on out
 *   to 55 and 41 m (were 32): the NAIP plan shows both wings as wedges with
 *   straight edges, widest at the last rib, and so does "from above";
 * - each rib is one tapering blade instead of two parallel bars or a slat;
 * - the ends are a scooped prow over a recessed portal, not a flat plate;
 * - the skylight is a 4 m strip with round ends in a smooth white rim.
 *
 * Measured
 * - OSM way/278033606: the ribs' feet, and the ends of the prows.
 * - USGS NAIP Plus orthophoto (public domain), 0.1 m, turned into the model
 *   frame: the wings' edges in plan, once its own lean is taken out (about
 *   0.12 m sideways and 0.16 m along for each metre of height, fitted with
 *   the photos below); rib pitch 1.7 m; the stiffener's line.
 * - The tips' heights and reach: a least-squares fit of three cameras and
 *   the wing tables to 25 points in the three photos marked *, and the NAIP
 *   edges. Points land within about 15 px of 1280 (1-3 m). The fit peaks at
 *   55 m; the published wings are 49-51 m above grade, and the fit was held
 *   between, 54.2 m above the low, Greenwich Street end. Uncertain by 3 m.
 * - The plaza falls about 3 m from Church to Greenwich Street (Mapterhorn
 *   terrain); z = 0 is the low end, and the Church Street doors stand at 3 m.
 * Published: 114 rafters; a 330 ft (100 m) skylight; hall ~350 x 115 ft;
 *   wings 160-168 ft above grade (Metals in Construction, Spring 2017;
 *   Arch2O; Parametric Architecture).
 * Lidar (USGS 3DEP "NY_NewYorkCity") flew in March 2014, with the ribs half
 *   up, so it gives only the hall's centre and the skylight's level.
 * Estimated: the ribs' depth and thickness, the sweep's shape between foot
 *   and tip, the arch over the glass, the panels above it, the portal.
 *
 * Photos (evidence)
 * - * Harvey Barrison, "WTC Hub December 2016 from above vc.jpg", CC BY-SA 2.0
 *   https://commons.wikimedia.org/wiki/File:WTC_Hub_December_2016_from_above_vc.jpg
 * - * Bob P. B., "WTC Hub November 2025 vc.jpg", CC BY 4.0 (north-west)
 *   https://commons.wikimedia.org/wiki/File:WTC_Hub_November_2025_vc.jpg
 * - * Marco Almbauer, "The WTC Transportation Hub.jpg", public domain (the
 *   Church Street end)
 *   https://commons.wikimedia.org/wiki/File:The_WTC_Transportation_Hub.jpg
 * - Kevin Rutherford, "WTC Hub July 2024 vc.jpg", CC BY-SA 4.0 (night: the
 *   wings' undersides floodlit, the skylight, glass and portal lit)
 *   https://commons.wikimedia.org/wiki/File:WTC_Hub_July_2024_vc.jpg
 * - ScottandYanling, "World Trade Center Oculus Transportation Hub", CC BY 2.0
 *   (the north flank: glass under an arch, white panels over it)
 *   https://www.flickr.com/photos/197148448@N03/52587724864 and /52586988712
 * - jikatu, "Calatrava's World Trade Center Oculus | 170427-0133", CC BY-SA 2.0
 *   (the ribs from below, thinning to the tips; the stiffener)
 *   https://www.flickr.com/photos/7221539@N06/33497795424
 * - pburka, "Oculus", CC BY-SA 2.0 (night, the flank's glass lit)
 *   https://www.flickr.com/photos/30047235@N03/48633468968
 * The earlier versions also used Commons photos by Ronnie Macdonald,
 * Kidfly182, Matt Rice, Anthony Quintano, Rhododendrites, Opencooper, Leandro
 * Neumann Ciuffo and Benoit Prieur, and looked at renders of a third-party
 * model of unknown licence. Nothing here is taken from those renders.
 *
 * Drawn as: one blade a rib, white on its edge and greyer on its sides, for
 * the shade between ribs. The low model has every second rib, thicker, and
 * panels between them out to the stiffener, so the wings hold as surfaces
 * from far off with a fringe of tips; the detail model has all 57 a side
 * with the sky between them. The hall's glass and the skylight are `window`,
 * as both glow at night.
 *
 * The map's terrain (Mapterhorn) still has the 2014 construction pit here, 12
 * to 15 m below the plaza, under the hall. With terrain on, a flat model goes
 * on the lowest ground under it, so the map sets this one on the pit's
 * floor. Feet built to the streets (a plane falling 2.6%, 2.8 m end to end)
 * were tried, to have the map fit them as it does a bridge's
 * (web/landmark-ground.ts): only 11 of its 256 contacts line up on the
 * streets where it asks for 1.25 times the flat reading's 15 to 22, since
 * half the feet stand over the pit; and without the fill that a flat model
 * gets, those would hang up to 14 m over an open hole.
 *
 * Doubts: the south flank, close to 3 WTC, is drawn as the north one; no
 * photo shows it whole. The ribs stand in parallel planes; the end ones may
 * lean out a little.
 */
import { Part, cross, sub, type V3 } from './mesh'
import { PALETTE, finish } from './palette'
import { polyTris } from './berlin-oberbaum-bridge'
import { writeModel, type Slot } from './pretoria-union-buildings'

type XY = [number, number]
const ID = 'nyc-oculus', NAME = 'The Oculus'
const X0 = 1.2, Y0 = -0.4 // the building's centre relative to the anchor (lidar, NAIP)
const YE = 47.8 // the last ribs stand this far from the centre
const YP = 54.4 // the prows' points
/** The plaza falls 3 m from Church Street (+y) to Greenwich Street (−y), whose level is z = 0. */
const FLOOR: Record<number, number> = { [-1]: 0.15, 1: 3.0 }
const PROW: Record<number, number> = { [-1]: 5.5, 1: 7.2 }

// The hall along y, the same towards both ends: the ribs' feet (half-width),
// the skylight rim's height, the arch over the glazing, the height at which
// the ribs start to bend out.
const HALL: number[][] = [
  // y   b     zs    g     za
  [0, 16.4, 30.6, 13.8, 15.0],
  [12, 15.7, 29.7, 13.4, 14.4],
  [22, 14.5, 27.3, 12.4, 13.2],
  [30, 13.1, 24.4, 11.0, 11.6],
  [37, 11.5, 21.0, 9.4, 9.8],
  [43, 9.8, 17.3, 7.8, 8.2],
  [YE, 8.3, 14.2, 6.6, 7.0],
]
// The ribs' tips: reach from the spine and height, by s, the distance along
// the axis towards the wing's own tall end (+y for the −x wing, −y for +x).
const WING: Record<number, number[][]> = {
  [-1]: [[-YE, 14.8, 20.6], [-32, 20.8, 39.0], [-14, 28.9, 52.6], [4, 38.0, 54.2], [22, 46.4, 54.2], [36, 50.9, 53.8], [YE, 55.4, 51.0]],
  1: [[-YE, 13.2, 20.5], [-32, 16.7, 36.0], [-14, 22.9, 46.4], [4, 28.6, 52.4], [22, 33.0, 53.2], [36, 37.0, 49.4], [YE, 40.7, 41.4]],
}

/** Hermite spline through a table's rows (column 0 is the station). */
function interp(rows: number[][], y: number) {
  const a = Math.max(rows[0][0], Math.min(y, rows[rows.length - 1][0]))
  let i = 0
  while (i < rows.length - 2 && rows[i + 1][0] < a) i++
  const r0 = rows[i], r1 = rows[i + 1], h = r1[0] - r0[0], t = (a - r0[0]) / h
  const tan = (k: number, c: number) => {
    const p = rows[Math.max(0, k - 1)], n = rows[Math.min(rows.length - 1, k + 1)]
    return (n[c] - p[c]) / (n[0] - p[0] || 1)
  }
  const h00 = 2 * t ** 3 - 3 * t ** 2 + 1, h10 = t ** 3 - 2 * t ** 2 + t, h01 = -2 * t ** 3 + 3 * t ** 2, h11 = t ** 3 - t ** 2
  return (c: number) => h00 * r0[c] + h10 * h * tan(i, c) + h01 * r1[c] + h11 * h * tan(i + 1, c)
}
const lerp1 = (a: number, b: number, t: number) => a + (b - a) * t
const lerp2 = (a: XY, b: XY, t: number): XY => [lerp1(a[0], b[0], t), lerp1(a[1], b[1], t)]
const lerp3 = (a: V3, b: V3, t: number): V3 => [lerp1(a[0], b[0], t), lerp1(a[1], b[1], t), lerp1(a[2], b[2], t)]
const quad3 = (a: V3, c: V3, b: V3, t: number): V3 => lerp3(lerp3(a, c, t), lerp3(c, b, t), t)
const bez = (p: XY[], t: number): XY => {
  const a = lerp2(p[0], p[1], t), b = lerp2(p[1], p[2], t), c = lerp2(p[2], p[3], t)
  return lerp2(lerp2(a, b, t), lerp2(b, c, t), t)
}
/** Half-width of the skylight's glass; it narrows a little towards its round ends. */
const slot = (y: number) => 2.2 - 0.7 * (y / YE) ** 2
const RIM = 1.9 // the smooth white rim round the skylight

/** One rib's cross-section on `side`, as (distance from the spine, height). */
function rib(y: number, side: number) {
  const h = interp(HALL, Math.abs(y)), w = interp(WING[side], -side * y)
  const b = h(1), zs = h(2), g = h(3), za = h(4), tip: XY = [w(1), w(2)]
  const sx = slot(y), R: XY = [sx + RIM, zs + 0.45]
  const top = (u: number): number => R[1] + ((tip[1] - R[1]) * (u - R[0])) / (tip[0] - R[0])
  const lean = 0.19 - 0.06 * (y / YE) ** 2
  const A: XY = [b - lean * za, za] // straight up from the plaza, leaning in, to here
  // From there one sweep out to the tip: deep at the knee, thinning to a point.
  const u2 = A[0] + (tip[0] - A[0]) * 0.36, P2: XY = [u2, top(u2) - (3.0 + 2.6 * (1 - (y / YE) ** 2) * 0.6)]
  const z1 = A[1] + (P2[1] - A[1]) * 0.62, P1: XY = [A[0] - lean * (z1 - za) * 0.6, z1]
  const sweep = (t: number) => bez([A, P1, P2, tip], t)
  const wall = (z: number): XY => [b - lean * z, z]
  return { b, zs, g, za, tip, sx, R, top, A, sweep, wall }
}
type Rib = ReturnType<typeof rib>

const P3 = (side: number, u: number, y: number, z: number): V3 => [X0 + side * u, Y0 + y, Math.max(0, z)]

/** A sheet through sections (one per station, each a path in (u, z)), facing the right of the path's travel. */
function sheet(p: Part, side: number, ys: number[], paths: XY[][]) {
  const pts = paths.map((q, i) => q.map(([u, z]) => P3(side, u, ys[i], z)))
  const N = pts.length, M = pts[0].length
  const nrm = (i: number, j: number): V3 => {
    const q = paths[i], a = q[Math.max(0, j - 1)], b = q[Math.min(M - 1, j + 1)]
    const o: V3 = [side * (b[1] - a[1]), 0, -(b[0] - a[0])]
    let n = cross(sub(pts[Math.min(N - 1, i + 1)][j], pts[Math.max(0, i - 1)][j]), sub(pts[i][Math.min(M - 1, j + 1)], pts[i][Math.max(0, j - 1)]))
    const l = Math.hypot(...n) || 1, s = n[0] * o[0] + n[2] * o[2] < 0 ? -1 / l : 1 / l
    return [n[0] * s, n[1] * s, n[2] * s]
  }
  for (let i = 0; i < N - 1; i++) for (let j = 0; j < M - 1; j++) {
    const a = nrm(i, j), b = nrm(i + 1, j), c = nrm(i + 1, j + 1), d = nrm(i, j + 1)
    p.tri(pts[i][j], pts[i + 1][j], pts[i + 1][j + 1], undefined, undefined, undefined, [a, b, c])
    p.tri(pts[i][j], pts[i + 1][j + 1], pts[i][j + 1], undefined, undefined, undefined, [a, c, d])
  }
}
/** A smooth grid of points, facing away from `from`. */
function skin(p: Part, rows: V3[][], from: (q: V3) => V3) {
  const N = rows.length, M = rows[0].length
  const nrm = (i: number, j: number): V3 => {
    const n = cross(sub(rows[Math.min(N - 1, i + 1)][j], rows[Math.max(0, i - 1)][j]), sub(rows[i][Math.min(M - 1, j + 1)], rows[i][Math.max(0, j - 1)]))
    const q = rows[i][j], o = sub(q, from(q)), l = Math.hypot(...n) || 1, s = n[0] * o[0] + n[1] * o[1] + n[2] * o[2] < 0 ? -1 / l : 1 / l
    return [n[0] * s, n[1] * s, n[2] * s]
  }
  for (let i = 0; i < N - 1; i++) for (let j = 0; j < M - 1; j++) {
    const a = nrm(i, j), b = nrm(i + 1, j), c = nrm(i + 1, j + 1), d = nrm(i, j + 1)
    p.tri(rows[i][j], rows[i + 1][j], rows[i + 1][j + 1], undefined, undefined, undefined, [a, b, c])
    p.tri(rows[i][j], rows[i + 1][j + 1], rows[i][j + 1], undefined, undefined, undefined, [a, c, d])
  }
}
function flat(p: Part, q: V3[], n: V3) {
  for (let k = 1; k < q.length - 1; k++) p.tri(q[0], q[k], q[k + 1], undefined, undefined, undefined, [n, n, n])
}

/**
 * One rib as a blade: `edge` is its outer edge from the plaza to the tip,
 * then its straight top edge back to the skylight's rim; `back` the line it
 * is closed along, out of sight inside the hall. `t(u)` is its thickness.
 * Its sides go to `faces`: the greyer panel finish, which draws the shade
 * between the ribs that tells them apart, but white at the two ends.
 */
function blade(p: Part, edge: XY[], tipAt: number, back: XY[], y: number, side: number, t: (q: XY) => number, faces: Record<number, Part>) {
  const poly = [...edge, ...back]
  const key = new Map(poly.map((q) => [`${q[0]},${q[1]}`, t(q)]))
  const T = (q: XY) => key.get(`${q[0]},${q[1]}`) ?? t(q)
  for (const [a, b, c] of polyTris(poly)) for (const f of [-1, 1]) {
    const n: V3 = [0, f, 0], at = (q: XY) => P3(side, q[0], y + (f * T(q)) / 2, q[1])
    faces[f].tri(at(a), at(b), at(c), undefined, undefined, undefined, [n, n, n])
  }
  const segN = (i: number): XY => {
    const a = edge[i], b = edge[i + 1], l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1
    return [(b[1] - a[1]) / l, -(b[0] - a[0]) / l]
  }
  for (let i = 0; i < edge.length - 1; i++) {
    const e = segN(i), avg = (k: number): XY => {
      if (k <= 0 || k >= edge.length - 1 || k === tipAt) return e
      const m = segN(k - 1), n = segN(k), l = Math.hypot(m[0] + n[0], m[1] + n[1]) || 1
      return [(m[0] + n[0]) / l, (m[1] + n[1]) / l]
    }
    const a = edge[i], b = edge[i + 1], na = avg(i), nb = avg(i + 1)
    const A: V3 = [side * na[0], 0, na[1]], B: V3 = [side * nb[0], 0, nb[1]], ta = T(a) / 2, tb = T(b) / 2
    const q = [P3(side, a[0], y - ta, a[1]), P3(side, b[0], y - tb, b[1]), P3(side, b[0], y + tb, b[1]), P3(side, a[0], y + ta, a[1])]
    p.tri(q[0], q[1], q[2], undefined, undefined, undefined, [A, B, B])
    p.tri(q[0], q[2], q[3], undefined, undefined, undefined, [A, B, A])
  }
}

/** A square tube along a line of points that runs mainly in y. */
function tube(p: Part, pts: V3[], w: number) {
  const h = w / 2, c: XY[] = [[h, h], [-h, h], [-h, -h], [h, -h]]
  for (let i = 0; i < pts.length - 1; i++) for (let k = 0; k < 4; k++) {
    const u = c[k], v = c[(k + 1) % 4], n: V3 = [(u[0] + v[0]) / w, 0, (u[1] + v[1]) / w]
    const at = (q: V3, d: XY): V3 => [q[0] + d[0], q[1], q[2] + d[1]]
    flat(p, [at(pts[i], u), at(pts[i + 1], u), at(pts[i + 1], v), at(pts[i], v)], n)
  }
}

function build(detail: boolean): Slot[] {
  const steel = new Part(), panel = new Part(), win = new Part(), door = new Part()
  const nRib = detail ? 57 : 29 // 57 a side is the real count (114 rafters, published)
  const ys = Array.from({ length: nRib }, (_, k) => -YE + (2 * YE * k) / (nRib - 1))
  const ribs: Record<number, Rib[]> = { [-1]: ys.map((y) => rib(y, -1)), 1: ys.map((y) => rib(y, 1)) }
  const nk = detail ? 9 : 6, inset = detail ? 1.1 : 0.8

  for (const side of [-1, 1]) {
    const R = ribs[side]
    // --- Between the ribs: glass from the plaza to an arch, white panels above it. ---
    const nz = detail ? 3 : 1
    sheet(win, side, ys, R.map((r) => Array.from({ length: nz + 1 }, (_, k): XY => { const q = r.wall((r.g * k) / nz); return [q[0] - inset, q[1]] })))
    if (detail) {
      // The panels close the hall: up from the arch, in under the wing, to the smooth white band along the rim.
      sheet(panel, side, ys, R.map((r) => {
        const G = r.wall(r.g), a: XY = [G[0] - inset + 0.35, G[1]], u = r.R[0] + 4.2 - 1.6 * (Math.abs(r.b - 16.4) / 8), B: XY = [u, r.top(u) - 0.5]
        const c: XY = [Math.min(a[0], r.A[0] - 1.6), Math.min(B[1] - 1.5, lerp1(a[1], B[1], 0.8))]
        const out: XY[] = [[a[0] - 0.4, a[1]], a]
        for (let k = 1; k <= 5; k++) out.push(lerp2(lerp2(a, c, k / 5), lerp2(c, B, k / 5), k / 5))
        return out
      }))
      sheet(steel, side, ys, R.map((r) => {
        const u = r.R[0] + 4.2 - 1.6 * (Math.abs(r.b - 16.4) / 8)
        return [[u, r.top(u) - 0.5], [r.R[0], r.R[1] - 0.4]]
      }))
    } else {
      // From far off the wing reads as one white sheet with a fringe of tips:
      // panels fill it out to the stiffener, and the ribs stand proud of them.
      sheet(panel, side, ys, R.map((r) => {
        const G = r.wall(r.g), out: XY[] = [[G[0] - inset, G[1]]]
        const S = 0.76
        for (const t of [0, 0.25, 0.48, S]) {
          const a = r.sweep(Math.max(0, t - 0.02)), b = r.sweep(t + 0.02), l = Math.hypot(b[0] - a[0], b[1] - a[1]), q = r.sweep(t)
          out.push([q[0] - (0.55 * (b[1] - a[1])) / l, q[1] + (0.55 * (b[0] - a[0])) / l])
        }
        const e = out[out.length - 1]
        out.push([e[0] + 0.1, Math.max(e[1] + 0.1, r.top(e[0]) - 0.45)], [r.R[0], r.R[1] - 0.45])
        return out
      }))
    }
    // --- The ribs: one tapering blade each, plaza to tip. ---
    const t0 = detail ? 0.72 : 1.3, t1 = detail ? 0.5 : 0.95
    ys.forEach((y, i) => {
      const r = R[i], edge: XY[] = [[r.b, 0], r.A]
      for (let k = 1; k <= nk; k++) edge.push(k === nk ? [r.tip[0], r.tip[1] - 0.45] : r.sweep((k / nk) ** 0.85))
      const tipAt = edge.length
      edge.push(r.tip, r.R)
      const back: XY[] = [[r.R[0], r.R[1] - 1.2], [r.A[0] - 2.4, Math.min(r.zs - 3, r.g + 5)], [r.wall(r.g)[0] - 1.7, r.g], [r.b - 1.7, 0]]
      const th = (q: XY) => lerp1(t0, t1, Math.max(0, Math.min(1, (q[0] - r.b) / (r.tip[0] - r.b))))
      blade(steel, edge, tipAt, back, y, side, th, { [-1]: i === 0 ? steel : panel, 1: i === nRib - 1 ? steel : panel })
    })
    // The stiffener threaded through the ribs, about 0.72 of the way out.
    tube(steel, ys.map((y, i) => {
      const r = R[i], u = r.tip[0] * 0.72 + 1.2
      let k = 0.5
      for (let s = 0; s < 20; s++) k += (u - r.sweep(k)[0]) / 60
      return P3(side, u, y, (r.top(u) + r.sweep(k)[1]) / 2)
    }), detail ? 0.5 : 0.9)
  }

  // --- The skylight: a smooth white rim, glass, and a white beam down its middle ---
  const na = detail ? 6 : 4, zAt = (y: number) => interp(HALL, Math.min(YE, Math.abs(y)))(2)
  const ye = YE - RIM - slot(YE) + 0.6 // the glass ends in a half circle centred here
  const loop: { c: V3; o: V3 }[] = [] // the rim's inner and outer edge, all round
  const mid = ys.filter((y) => Math.abs(y) < ye - 0.5)
  const at = (u: number, y: number, dz: number): V3 => [X0 + u, Y0 + y, zAt(y) + dz]
  for (const y of mid) loop.push({ c: at(slot(y), y, 0.35), o: at(slot(y) + RIM, y, 0.5) })
  for (let k = 0; k <= 2 * na; k++) {
    const a = (Math.PI * k) / (2 * na), s = slot(ye)
    loop.push({ c: at(s * Math.cos(a), ye + s * Math.sin(a), 0.35), o: at((s + RIM) * Math.cos(a), ye + (s + RIM) * Math.sin(a), 0.5) })
  }
  for (const y of [...mid].reverse()) loop.push({ c: at(-slot(y), y, 0.35), o: at(-slot(y) - RIM, y, 0.5) })
  for (let k = 0; k <= 2 * na; k++) {
    const a = Math.PI + (Math.PI * k) / (2 * na), s = slot(ye)
    loop.push({ c: at(s * Math.cos(a), -ye + s * Math.sin(a), 0.35), o: at((s + RIM) * Math.cos(a), -ye + (s + RIM) * Math.sin(a), 0.5) })
  }
  loop.push(loop[0])
  const down = (q: V3): V3 => [q[0], q[1], q[2] - 5]
  skin(steel, [loop.map((q) => q.o), loop.map((q) => q.c)], down)
  // its outer edge turned down, so no gap shows between it and the ends
  skin(steel, [loop.map((q) => q.o), loop.map((q): V3 => [q.o[0], q.o[1], q.o[2] - 1.4])], (q) => [X0, Math.max(Y0 - ye, Math.min(Y0 + ye, q[1])), q[2]])
  skin(steel, [loop.map((q) => q.c), loop.map((q): V3 => [q.c[0], q.c[1], q.c[2] - 0.5])], (q) => [2 * q[0] - X0, q[1] + Math.sign(q[1] - Y0) * 3, q[2]])
  const gy = [-ye - slot(ye) * 0.92, -ye - slot(ye) * 0.6, -ye, ...mid, ye, ye + slot(ye) * 0.6, ye + slot(ye) * 0.92]
  const gw = (y: number) => Math.abs(y) <= ye ? slot(y) : Math.sqrt(Math.max(0, slot(ye) ** 2 - (Math.abs(y) - ye) ** 2))
  skin(win, gy.map((y) => [-1, 0, 1].map((k) => at(k * gw(y), y, k ? 0 : 0.35))), down)
  tube(steel, gy.map((y) => at(0, y, 0.4)), 0.5)
  if (detail) for (const y of mid) {
    const w = gw(y)
    flat(steel, [at(-w, y - 0.14, 0.12), at(0, y - 0.14, 0.47), at(0, y + 0.14, 0.47), at(-w, y + 0.14, 0.12)], [0, 0, 1])
    flat(steel, [at(0, y - 0.14, 0.47), at(w, y - 0.14, 0.12), at(w, y + 0.14, 0.12), at(0, y + 0.14, 0.47)], [0, 0, 1])
  }

  // --- The two ends: the last pair of ribs run down into a smooth white prow
  // over the doors, and the trunk under it stands round a portal. ---
  for (const f of [-1, 1]) {
    const i = f < 0 ? 0 : nRib - 1, zf = FLOOR[f], zp = PROW[f]
    const n = detail ? 10 : 6, m = detail ? 6 : 4
    // Columns from the −x wing's edge, across the prow, to the +x wing's.
    type Col = { T: V3; B: V3; rows: V3[] }
    const cols: Col[] = []
    const YF = YP - 1.3 // the trunk's face
    for (const side of [-1, 1]) {
      const r = ribs[side][i]
      // Where the prow's lower edge leaves the rib's: where the rib has turned out to about 45 degrees.
      let tm = 0.05
      while (tm < 0.6) { const a = r.sweep(tm), b = r.sweep(tm + 0.01); if ((b[1] - a[1]) / Math.max(1e-6, b[0] - a[0]) < 1.0 && b[0] > a[0]) break; tm += 0.01 }
      const Q = r.sweep(tm), Qd = r.sweep(tm + 0.02), sl = (Qd[1] - Q[1]) / (Qd[0] - Q[0])
      const ctl: XY = [Math.max(Q[0] * 0.35, Q[0] - (Q[1] - zp) / sl), zp] // the V's round bottom
      const part: Col[] = []
      for (let k = 0; k <= n; k++) {
        const v = k / n // 0 at the centre, 1 at the rib
        const b2 = lerp2(lerp2([0, zp], ctl, v), lerp2(ctl, Q, v), v)
        const w = Math.max(0, 1 - v * v) ** 1.6, yb = f * lerp1(YE, YP, w)
        const B: V3 = P3(side, b2[0], yb, b2[1])
        const uT = lerp1(0, Q[0], v), s = slot(YE) + RIM
        // The top edge: round the skylight's rim, then along the rib's own top.
        const T: V3 = uT < s ? P3(side, uT, f * Math.max(YE, ye + Math.sqrt(Math.max(0, s * s - uT * uT))), zAt(YE) + 0.5) : P3(side, uT, f * YE, r.top(uT))
        // The trunk under it: foot, waist, lip.
        const e = 2.6, th = (Math.PI / 2) * v, du = r.b * Math.min(1, Math.sin(th) ** (2 / e)), dy = lerp1(YE, YF, Math.min(1, Math.cos(th) ** (2 / e)))
        const D: V3 = P3(side, du, f * dy, 0)
        const rows: V3[] = []
        for (let q = 0; q <= m; q++) {
          const s1 = q / m
          // The rib's own edge at this height, so the trunk grows out of it.
          const zq = lerp1(0, Q[1], s1), own: XY = zq <= r.za ? r.wall(zq) : (() => { let t = 0; while (t < tm && r.sweep(t)[1] < zq) t += 0.004; return r.sweep(t) })()
          const c: V3 = [X0 + (D[0] - X0) * 0.86, D[1] - f * 0.5, B[2] * 0.72]
          const free = quad3(D, c, B, s1), k3 = v ** 3
          rows.push(lerp3(free, P3(side, own[0], f * YE, own[1]), k3))
        }
        part.push({ T, B, rows })
      }
      cols.push(...(side < 0 ? part.reverse() : part.slice(1)))
    }
    const face = (q: V3): V3 => [X0, Y0 + f * 40, q[2] + 1]
    // The scoop from the skylight down to the prow's lip, a little hollow.
    const hollow = (c: Col, t: number): V3 => { const q = lerp3(c.T, c.B, t), d = 4 * t * (1 - t) * 0.5; return [q[0], q[1] - f * d * 0.5, q[2] - d * 0.6] }
    skin(steel, cols.map((c) => (detail ? [0, 0.25, 0.5, 0.75, 1] : [0, 0.5, 1]).map((t) => hollow(c, t))), (q) => [q[0], q[1] - f * 4, q[2] - 6])
    // The trunk, open where the portal is.
    const pw = 6.1, zTop = (u: number) => zf + 2.8 + 0.5 * (1 - Math.abs(u) / pw)
    /** Where a column first reaches height z, as a row number with its fraction. */
    const rowAt = (c: Col, z: number) => {
      for (let q = 0; q < m; q++) if (c.rows[q + 1][2] >= z) return q + (z - c.rows[q][2]) / (c.rows[q + 1][2] - c.rows[q][2] || 1)
      return m
    }
    const onRow = (c: Col, k: number): V3 => { const q = Math.min(m - 1, Math.floor(k)); return lerp3(c.rows[q], c.rows[q + 1], k - q) }
    const onCol = (c: Col, z: number): V3 => onRow(c, rowAt(c, z))
    const mids = cols.map((c) => onCol(c, zf + 2)[0] - X0)
    const isIn = mids.map((u) => Math.abs(u) < pw + 0.4)
    const cut = cols.map((c, k) => {
      if (!isIn[k]) return c.rows
      const z = Math.min(zTop(mids[k]), c.B[2] - 0.6)
      const k0 = rowAt(c, z)
      return Array.from({ length: m + 1 }, (_, q) => onRow(c, lerp1(k0, m, q / m)))
    })
    const a0 = isIn.indexOf(true), a1 = isIn.lastIndexOf(true)
    const zc = X0, back = (q: V3): V3 => [zc, Y0 + f * 40, q[2]]
    // Left jamb, over the portal, right jamb: the jambs keep their full height.
    skin(steel, [...cols.slice(0, a0 + 1).map((c) => c.rows)], back)
    skin(steel, cut.slice(a0, a1 + 1), back)
    skin(steel, [...cols.slice(a1).map((c) => c.rows)], back)
    // Inside it: white reveals and ceiling back to the doors.
    const deep = f * 2.6, head = cut.slice(a0, a1 + 1).map((r) => r[0])
    const inn = (q: V3): V3 => [q[0], Y0 + f * YF - deep, q[2]]
    skin(steel, [head, head.map(inn)], (q) => [q[0], q[1], q[2] + 5])
    // The jambs' reveals follow the trunk's own edge down to the plaza.
    const jamb = (c: Col, q: V3): V3[] => [...c.rows.filter((r) => r[2] < q[2] - 0.05), q]
    const jl = jamb(cols[a0], head[0]), jr = jamb(cols[a1], head[head.length - 1])
    skin(steel, [jl, jl.map(inn)], (q) => [q[0] - 5, q[1], q[2]])
    skin(steel, [jr, jr.map(inn)], (q) => [q[0] + 5, q[1], q[2]])
    const L = inn(head[0]), Rr = inn(head[head.length - 1])
    const yL = L[1] // the doors stand in one plane
    flat(door, [head[Math.floor(head.length / 2)], ...jl.slice().reverse(), ...jr].map((q): V3 => [q[0], yL, q[2]]), [0, f, 0])
    // The deck's corners between the skylight's round end and the last ribs.
    for (const side of [-1, 1]) {
      const s = slot(YE) + RIM, z = zAt(YE) + 0.5, arc: V3[] = []
      const a1 = Math.asin(Math.min(1, (YE - ye) / s))
      for (let k = 0; k <= 4; k++) arc.push(P3(side, s * Math.cos((a1 * k) / 4), f * (ye + s * Math.sin((a1 * k) / 4)), z))
      flat(steel, [P3(side, s, f * YE, z), ...arc], [0, 0, 1])
    }
    // The white pier between the two sets of doors.
    const yd = L[1] + f * 0.12
    flat(steel, [[X0 - 1.6, yd, 0], [X0 + 1.6, yd, 0], [X0 + 1.6, yd, zf + 2.95], [X0 - 1.6, yd, zf + 2.95]], [0, f, 0])
    if (detail) {
      flat(steel, [[L[0], yd, zf + 2.35], [Rr[0], yd, zf + 2.35], [Rr[0], yd, zf + 2.55], [L[0], yd, zf + 2.55]], [0, f, 0])
      for (const u of [-4.6, -3.1, 3.1, 4.6]) flat(steel, [[X0 + u - 0.09, yd, 0], [X0 + u + 0.09, yd, 0], [X0 + u + 0.09, yd, zf + 2.4], [X0 + u - 0.09, yd, zf + 2.4]], [0, f, 0])
    }
  }

  // Night: the wings' undersides are floodlit, the trunk and the tops dim.
  const flood = (p: V3, n: V3) => {
    const up = Math.max(0, n[2]), dn = Math.max(0, -n[2])
    return Math.max(0.1, 0.42 + 0.4 * dn - 0.32 * up) * (p[2] < 26 ? 1 : Math.max(0.55, 1 - (p[2] - 26) / 55))
  }
  return [
    { part: steel, material: { ...finish('oculus-steel', 0xf4f3ef), floodlight: flood } },
    { part: panel, material: { ...finish('oculus-panel', 0xd3d6d8), floodlight: flood } },
    { part: win, material: { ...PALETTE.window, color: 0x66767f } },
    { part: door, material: { ...PALETTE.entrance, color: 0x8fa1ae } },
  ]
}

if (import.meta.main) {
  const extras = { bearing: 128.0, osm: 'way/278033606', height: 54.2 }
  await writeModel(`${ID}.glb`, NAME, build(false), extras, 6500, 250_000)
  await writeModel(`${ID}.detail.glb`, NAME, build(true), extras, 40_000, 1_536_000)
}
