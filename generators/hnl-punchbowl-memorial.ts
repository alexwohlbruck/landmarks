/**
 * Honolulu Memorial, National Memorial Cemetery of the Pacific (Punchbowl),
 * Honolulu: the memorial at the head of the cemetery's central mall (1964-66,
 * architects Weihe, Frick & Kruse; ABMC). The grand stairway with its
 * landings climbs between the Courts of the Missing (marble walls with the
 * names of the missing, on terraces stepping up each side) to the Court of
 * Honor, where Lady Columbia, carved on the front of a tall pylon over a
 * fountain, stands before the chapel, between the two angled map galleries.
 * Original procedural geometry, CC0-1.0, no textures.
 * bun generators/hnl-punchbowl-memorial.ts   (writes the low and the detail GLB)
 *
 * Map frame: x east, y north, z up, metres; origin on the ground at the
 * anchor. Built turned to the memorial's axis: catalog bearing 310.9, the
 * line of the OSM steps way/987548349 (model +y climbs the stairs to the
 * pylon, north-west; +x is north-east). The anchor is on the axis at the
 * middle of the stairway, -157.84755, 21.31367. z = 0 is the paving at the
 * foot of the stairway (about 113.5 m above the lidar's datum); the site
 * climbs 12.7 m to the chapel's back.
 *
 * Identity, in order: the pale pylon with the relief statue and its fountain;
 * the two map-gallery wings with their massive end portals; the broad
 * stairway; the stepped terraces with the court walls each side; the chapel
 * behind the pylon.
 *
 * Evidence
 * - OSM: the cemetery is way/61956399 (landuse=cemetery, not modelled). The
 *   memorial's own structures in OSM: way/421680495 (building=chapel), one
 *   outline round the galleries, their end blocks and the pylon; the court
 *   units (building=shrine) A, B, 1-8 and an unnumbered one on the top
 *   terrace (way/987548342, 5 x 4 m, not identified in the photos, so not
 *   drawn); the stairway's line (highway=steps way/987548349). OSM sits about
 *   2.5 m up the axis and 3 degrees off the lidar; the lidar is followed.
 * - Lidar: HI_NOAAMauiOahu_2_B20 (NOAA, 2020), 0.5 m grid read along the
 *   axis. Heights above the stairway's foot (h 2.0 over datum 111.49 m):
 *   lower plaza 0.7; stairway 0.6 at its foot to 10.4 at its head, with
 *   landings near 2.0, 4.8, 6.2, 7.5 and 9.0; court terraces 2.1, 4.9, 7.7
 *   and 10.4 with court walls 3.5 m over each; Court of Honor 10.5; gallery
 *   roofs 16.9 (6.4 m over the court), each gallery a 5 m band at 45
 *   degrees to the axis; pylon top 24.6-25.0, about 8 x 6 m, 0.75 m east of
 *   the stair line with the galleries and chapel; chapel roof 18.4 over
 *   12 x 9 m; the ground behind 12.7.
 * - The map's terrain (Mapterhorn) is a smooth ramp here, not terraces, and
 *   0.3-0.6 m higher than the lidar by the pylon. So that no terrace sits
 *   under it, the terrace risers stand 1.5-3 m further down the axis than
 *   the lidar's (at y -28.6, -18, -4.6 and 9), the lower terraces are
 *   0.1-0.3 m higher (plaza 0.95, terraces 2.4, 5.0, 7.8), the top terrace
 *   stops at x -17 where the hill rises west of the axis, and the Court of
 *   Honor rises 0.55 m from the stairway to the pylon.
 * - Photos (ABMC, CC0) and Commons photos below, for the arrangement, the
 *   pylon's stepped sides, the statue (about 8.5 m tall, feet 5.3 m over the
 *   court), the fountain, the gallery loggias and end portals, the chapel's
 *   stained glass, and the flagpoles. Colours: pale limestone #e9e3d6,
 *   brick court paving #a98a74, light stair granite #cfcac0.
 *
 * Photos (all evidence):
 *  - American Battle Monuments Commission, "Honolulu Memorial" set
 *    (51950752527, 51950752582, 51951734766, 51951734771, 51951809233,
 *    51952338995, 51952339005), CC0
 *  - "Honolulu Memorial, National Memorial Cemetery of the Pacific Hawaii",
 *    NARA 6003563, public domain (aerial elevation)
 *  - Gage Skidmore, "National Memorial Cemetery of the Pacific" (51871630202,
 *    51873233825, 51872592396), CC BY-SA 2.0
 *  - Daniel Ramirez, "Punchbowl Chapel" (8216057472) and "- Rear"
 *    (8214998045), CC BY 2.0
 *
 * Estimated: the statue's form, the gallery loggias' bays, the chapel's
 * windows, the flagpoles' height (15 m), the court walls' lengths and the
 * terraces' outer edges (trees cover them in the lidar). Not modelled: the
 * grave field, the trees and planting, the mosaic maps, the handrails.
 */
import { Part, writeGlb, type V3 } from './mesh'
import { PALETTE, finish } from './palette'
import { lathe, onWall, type XY } from './chi-aon-center'

const ID = 'hnl-punchbowl-memorial'
const ANCHOR: [number, number] = [21.31367, -157.84755]
const BEARING = 310.9

type Mat = { stone: Part; pave: Part; stair: Part; dark: Part; win: Part; hedge: Part }
function face(p: Part, pts: V3[], n: V3) {
  let gx = 0, gy = 0, gz = 0
  for (let i = 0; i < pts.length; i++) {
    const a = pts[i], b = pts[(i + 1) % pts.length]
    gx += (a[1] - b[1]) * (a[2] + b[2]); gy += (a[2] - b[2]) * (a[0] + b[0]); gz += (a[0] - b[0]) * (a[1] + b[1])
  }
  const q = gx * n[0] + gy * n[1] + gz * n[2] >= 0 ? pts : [...pts].reverse()
  for (let i = 1; i < q.length - 1; i++) p.tri(q[0], q[i], q[i + 1])
}
const rect = (x0: number, y0: number, x1: number, y1: number): XY[] => [[x0, y0], [x1, y0], [x1, y1], [x0, y1]]
function box(p: Part, x0: number, y0: number, z0: number, x1: number, y1: number, z1: number, skip = 'b') {
  const c = rect(x0, y0, x1, y1)
  for (let i = 0; i < 4; i++) {
    if (skip.includes('senw'[i])) continue
    const a = c[i], b = c[(i + 1) % 4]
    face(p, [[a[0], a[1], z0], [b[0], b[1], z0], [b[0], b[1], z1], [a[0], a[1], z1]], [b[1] - a[1], a[0] - b[0], 0])
  }
  if (!skip.includes('t')) face(p, c.map(([x, y]) => [x, y, z1] as V3), [0, 0, 1])
  if (!skip.includes('b')) face(p, c.map(([x, y]) => [x, y, z0] as V3), [0, 0, -1])
}
function pane(p: Part, a: XY, b: XY, s0: number, s1: number, z0: number, z1: number, out = 0.04) {
  const { P, n } = onWall(a, b)
  face(p, [P(s0, z0, out), P(s1, z0, out), P(s1, z1, out), P(s0, z1, out)], [n[0], n[1], 0])
}
/** A pointed (equilateral) lancet as one flat panel: sill z0, springing zs, width wd. */
function lancet(p: Part, a: XY, b: XY, s: number, wd: number, z0: number, zs: number, out = 0.04, seg = 3) {
  const { P, n } = onWall(a, b)
  const h = wd / 2, pts: V3[] = [P(s - h, z0, out), P(s + h, z0, out)]
  for (let i = 0; i < seg; i++) { const t = (Math.PI / 3) * (i / seg); pts.push(P(s - h + wd * Math.cos(t), zs + wd * Math.sin(t), out)) }
  pts.push(P(s, zs + wd * Math.sin(Math.PI / 3), out))
  for (let i = seg - 1; i >= 0; i--) { const t = (Math.PI / 3) * (i / seg); pts.push(P(s + h - wd * Math.cos(t), zs + wd * Math.sin(t), out)) }
  face(p, pts, [n[0], n[1], 0])
}
/** A round-headed opening as one flat panel. */
function arch(p: Part, a: XY, b: XY, s: number, wd: number, z0: number, zs: number, out = 0.04, seg = 6) {
  const { P, n } = onWall(a, b)
  const pts: V3[] = [P(s - wd / 2, z0, out), P(s + wd / 2, z0, out)]
  for (let i = 0; i <= seg; i++) { const t = (Math.PI * i) / seg; pts.push(P(s + (wd / 2) * Math.cos(t), zs + (wd / 2) * Math.sin(t), out)) }
  face(p, pts, [n[0], n[1], 0])
}
/** A box standing out from wall a→b: s0..s1 along, depth d out, z0..z1. */
function wbox(p: Part, a: XY, b: XY, s0: number, s1: number, d: number, z0: number, z1: number, top = true) {
  const { P, u, n } = onWall(a, b)
  const A = P(s0, 0), B = P(s1, 0), C = P(s1, 0, d), D = P(s0, 0, d)
  const q = (x: V3, y: V3, nn: V3) => face(p, [[x[0], x[1], z0], [y[0], y[1], z0], [y[0], y[1], z1], [x[0], x[1], z1]], nn)
  q(D, C, [n[0], n[1], 0]); q(A, D, [-u[0], -u[1], 0]); q(C, B, [u[0], u[1], 0])
  if (top) face(p, [[A[0], A[1], z1], [B[0], B[1], z1], [C[0], C[1], z1], [D[0], D[1], z1]], [0, 0, 1])
}
/** One wall face a→b (outward to the right), z0..z1. */
function seg(p: Part, a: XY, b: XY, z0: number, z1: number) {
  p.quad([a[0], a[1], z0], [b[0], b[1], z0], [b[0], b[1], z1], [a[0], a[1], z1])
}
/** A closed prism on any convex ring, outward faces found from the centroid. */
function prism(p: Part, r: XY[], z0: number, z1: number, top = true) {
  const cx = r.reduce((t, q) => t + q[0], 0) / r.length, cy = r.reduce((t, q) => t + q[1], 0) / r.length
  for (let i = 0; i < r.length; i++) {
    const a = r[i], b = r[(i + 1) % r.length], mx = (a[0] + b[0]) / 2 - cx, my = (a[1] + b[1]) / 2 - cy
    face(p, [[a[0], a[1], z0], [b[0], b[1], z0], [b[0], b[1], z1], [a[0], a[1], z1]], [mx, my, 0])
  }
  if (top) face(p, r.map(([x, y]) => [x, y, z1] as V3), [0, 0, 1])
}


const Z0 = -0.6
const SW = 7 // the stairway's half width
const COURT = 10.5 // the Court of Honor at its front (the top of the stairway)
const CB = 11.35 // ... and at the pylon: the court rises 0.6 m to the back, as the map's terrain does
const ROOF = 16.9 // the galleries
const REAR = 12.7 // the ground behind the pylon

/** A block with stone sides and a top of its own: x0..x1, y0..y1, Z0..z1. */
function blk(m: Mat, top: Part, x0: number, y0: number, x1: number, y1: number, z1: number, skip = '') {
  box(m.stone, x0, y0, Z0, x1, y1, z1, 'tb' + skip)
  face(top, rect(x0, y0, x1, y1).map(([x, y]) => [x, y, z1] as V3), [0, 0, 1])
}
/** Both sides of the axis. */
const both = (f: (s: number) => void) => { f(1); f(-1) }
function sbox(p: Part, s: number, x0: number, y0: number, z0: number, x1: number, y1: number, z1: number, skip = 'b') {
  box(p, Math.min(s * x0, s * x1), y0, z0, Math.max(s * x0, s * x1), y1, z1, skip)
}

/** The stairway: flights between landings, [y, z] at each landing's start and end. */
const LAND: [number, number][] = [[-27.5, 0.95], [-23, 2.0], [-20.5, 2.0], [-8, 4.9], [-5.5, 4.9], [-1, 6.35], [2.5, 6.35], [5.5, 7.5], [8.5, 7.5], [13, 9.0], [16, 9.0], [20, 10.5]]
function stairs(m: Mat, det: boolean) {
  const rise = det ? 0.155 : 0.31
  const side = (y0: number, y1: number, z: number) => {
    for (const s of [-1, 1]) face(m.stone, [[s * SW, y0, Z0], [s * SW, y1, Z0], [s * SW, y1, z], [s * SW, y0, z]], [s, 0, 0])
  }
  for (let i = 0; i < LAND.length - 1; i++) {
    const [ya, za] = LAND[i], [yb, zb] = LAND[i + 1]
    if (zb === za) {
      face(m.stair, rect(-SW, ya, SW, yb).map(([x, y]) => [x, y, za] as V3), [0, 0, 1]); side(ya, yb, za)
      continue
    }
    const n = Math.max(1, Math.round((zb - za) / rise)), run = (yb - ya) / n, h = (zb - za) / n
    for (let k = 0; k < n; k++) {
      const y = ya + k * run, z = za + k * h
      face(m.stair, [[-SW, y, z], [SW, y, z], [SW, y, z + h], [-SW, y, z + h]], [0, -1, 0])
      face(m.stair, rect(-SW, y, SW, y + run).map(([x, yy]) => [x, yy, z + h] as V3), [0, 0, 1])
      side(y, y + run, z + h)
    }
  }
  // the lower plaza at the foot, three steps down to the mall at the front
  blk(m, m.stair, -31, -46.5, 31, -28.6, PLAZA, 'n')
  for (let k = 0; k < 2; k++) box(m.stair, -16, -46.5 - 0.45 * (k + 1), Z0, 16, -46.5 - 0.45 * k, PLAZA - 0.25 * (k + 1), 'bn')
}

/** The terraces each side, stepping up with the stairway. */
const PLAZA = 0.95
const TER: [number, number, number][] = [[-28.6, -18, 2.4], [-18, -4.6, 5.0], [-4.6, 9, 7.8]]
/** The courts: y0, y1, floor, inner and outer |x|. */
const COURTS: [number, number, number, number, number][] = [
  [-46.5, -40.5, PLAZA, 19.5, 30.5], [-37, -29.3, PLAZA, 15.5, 28], [-26, -18.3, 2.4, 14.5, 27], [-12.4, -4.7, 5.0, 14.5, 27], [1, 8.7, 7.8, 14.5, 27],
]
function terraces(m: Mat, det: boolean) {
  both((s) => {
    for (const [y0, y1, z] of TER) sbox(m.stone, s, SW, y0, Z0, 28, y1, z, 'tb'), face(m.stair, rect(Math.min(s * SW, s * 28), y0, Math.max(s * SW, s * 28), y1).map(([x, y]) => [x, y, z] as V3), [0, 0, 1])
    for (const [y0, y1, z] of [...TER, [9, 29.5, COURT]]) sbox(m.hedge, s, SW + 0.4, y0 + 0.6, z, SW + 1.6, y1 - 0.6, z + 0.9)
    const H = 3.5, t = 0.6
    for (const [y0, y1, f, xi, xo] of COURTS) {
      sbox(m.stone, s, xi, y0, f, xo, y0 + t, f + H)
      sbox(m.stone, s, xi, y1 - t, f, xo, y1, f + H)
      sbox(m.stone, s, xo - t, y0 + t, f, xo, y1 - t, f + H, 'b')
      if (det) {
        // the name panels on the inner faces, a shade darker
        for (const [ya, n] of [[y0 + t + 0.07, 1], [y1 - t - 0.07, -1]] as [number, number][]) {
          const xa = s * (xi + 0.6), xb = s * (xo - t - 0.4)
          face(m.stair, [[xa, ya, f + 0.6], [xb, ya, f + 0.6], [xb, ya, f + 3.0], [xa, ya, f + 3.0]], [0, n, 0])
        }
        // copings
        sbox(m.stone, s, xi - 0.1, y0 - 0.1, f + H, xo + 0.1, y0 + t + 0.1, f + H + 0.2)
        sbox(m.stone, s, xi - 0.1, y1 - t - 0.1, f + H, xo + 0.1, y1 + 0.1, f + H + 0.2)
      }
    }
  })
}

/** The top terrace: beside the stairway, then across. West of the axis the hill
 * rises past it beyond x -17 (lidar ground 0.3 m over the court there). */
function top(m: Mat) {
  both((s) => blk(m, m.stair, Math.min(s * SW, s * 28), 9, Math.max(s * SW, s * 28), 22, COURT, 'n'))
  blk(m, m.stair, -17, 20, 28, 30, COURT, 's')
}

/** Order wall a-b so that its outward side (onWall's n) faces the point t. */
function toward(a: XY, b: XY, t: XY): [XY, XY] {
  const { n } = onWall(a, b), mx = (a[0] + b[0]) / 2, my = (a[1] + b[1]) / 2
  return n[0] * (t[0] - mx) + n[1] * (t[1] - my) > 0 ? [a, b] : [b, a]
}

/**
 * The Court of Honor and the map galleries, centred on the pylon (the whole top
 * group is moved DX east after building). Lidar: each gallery a 5 m band at 45
 * degrees to the axis, from an end block at the head of the stairway to a link
 * beside the pylon; OSM way/421680495 has the same plan, 2.5 m further up.
 */
const GA: XY = [20, 35.5], GB: XY = [9.5, 46], GC: XY = [13, 52.5], GD: XY = [27, 35.5] // the gallery band
const EB = [20, 29.5, 26.8, 35.5] // the end block: |x| 20..26.8, y 29.5..35.5
function court(m: Mat, det: boolean) {
  const zc = (y: number) => COURT + 0.3 + ((y - 30) / 16) * (CB - COURT - 0.3)
  face(m.pave, ([[-20, 30], [20, 30], [20, 35.5], [9.5, 46], [-9.5, 46], [-20, 35.5]] as XY[]).map(([x, y]) => [x, y, zc(y)] as V3), [0, 0, 1])
  box(m.stone, -20, 29.99, Z0, 20, 30, zc(30), 'tb') // the step up into the court
  both((s) => {
    const r = (q: XY): XY => [s * q[0], q[1]]
    prism(m.stone, [r(GA), r(GB), r(GC), r(GD)], Z0, ROOF)
    sbox(m.stone, s, EB[0], EB[1], Z0, EB[2], EB[3], ROOF + 0.4, 'b')
    sbox(m.stone, s, 4.4, 46, Z0, 13, 52.5, ROOF, 'b')
    // the loggia on the court side: a dark recess between piers
    const [a, b] = toward(r(GA), r(GB), [0, 30])
    const { L, P, n } = onWall(a, b), z0 = zc(41)
    face(m.dark, [P(0.6, z0 - 0.3, 0.07), P(L - 0.6, z0 - 0.3, 0.07), P(L - 0.6, z0 + 4.4, 0.07), P(0.6, z0 + 4.4, 0.07)], [n[0], n[1], 0])
    const bays = det ? 7 : 4
    for (let i = 0; i <= bays; i++) {
      const c = 0.6 + ((L - 1.2) * i) / bays
      wbox(m.stone, a, b, c - 0.4, c + 0.4, det ? 0.6 : 0.16, z0 - 0.3, z0 + 4.4, det)
    }
    if (det) wbox(m.stone, a, b, 0, L, 0.7, ROOF - 1.6, ROOF - 0.4) // the lintel over the loggia
    // the end block: a tall portal into the gallery on the court side, an eagle facing the stairway
    const [e, f] = toward(r([EB[0], EB[1]]), r([EB[0], EB[3]]), [0, 32])
    const o = onWall(e, f), M = o.L / 2, ze = zc(32)
    face(m.dark, [o.P(M - 1.4, ze, 0.07), o.P(M + 1.4, ze, 0.07), o.P(M + 1.4, ze + 4.6, 0.07), o.P(M - 1.4, ze + 4.6, 0.07)], [o.n[0], o.n[1], 0])
    if (det) {
      wbox(m.stone, e, f, M - 1.8, M + 1.8, 0.3, ze + 4.9, ze + 6.4)
      sbox(m.stone, s, EB[0] + 1.6, EB[1] - 0.3, ze + 3.2, EB[2] - 1.6, EB[1], ze + 5.4) // eagle relief
      sbox(m.stone, s, EB[0] - 0.1, EB[1] - 0.1, ROOF - 0.2, EB[2] + 0.1, EB[3] + 0.1, ROOF + 0.6)
    }
    // the door beside the pylon, an eagle over it
    face(m.dark, [[s * 5.8, 45.93, CB], [s * 8.2, 45.93, CB], [s * 8.2, 45.93, CB + 3.2], [s * 5.8, 45.93, CB + 3.2]].map((v) => v as V3), [0, -1, 0])
    if (det) sbox(m.stone, s, 5.6, 45.7, CB + 3.5, 8.4, 46, CB + 4.7)
    if (det) sbox(m.stone, s, 4.4, 45.8, ROOF - 0.5, 9.6, 46, ROOF)
    // the flagpoles behind the gallery ends
    lathe(m.stone, s * 23.5, 46.5, [[0.18, REAR - 0.5], [0.12, REAR + 15], [0, REAR + 15.2]], det ? 8 : 5)
    if (det) lathe(m.stone, s * 23.5, 46.5, [[0.7, REAR - 0.5], [0.7, REAR + 0.4], [0.3, REAR + 0.6], [0, REAR + 0.6]], 8)
  })
}

/** The pylon with Lady Columbia, the fountain at its foot, and the chapel behind. */
const DX = 0.75 // the pylon, galleries and chapel stand this far east of the stair line (lidar)
const PX = 4.0, PY0 = 45.5, PY1 = 51.5, PTOP = 24.6
function pylon(m: Mat, det: boolean) {
  box(m.stone, -PX, PY0, Z0, PX, PY1, PTOP)
  both((s) => sbox(m.stone, s, PX, PY0 + 0.9, Z0, PX + 0.6, PY1, PTOP - 1.4))
  if (det) {
    both((s) => sbox(m.stone, s, PX - 0.5, PY0 - 0.15, PTOP - 2.2, PX, PY0, PTOP - 1.6)) // the small capitals
    box(m.stone, -PX - 0.1, PY0 - 0.12, PTOP - 0.5, PX + 0.1, PY1 + 0.1, PTOP)
  }
  // Columbia in relief: a robed figure half out of the face, on a ship's prow
  const fy = PY0, feet = COURT + 5.3
  const prof: XY[] = [[0.0, feet - 0.9], [0.55, feet - 0.6], [0.75, feet], [0.95, feet + 1.6], [0.85, feet + 4.2], [0.98, feet + 6.0], [0.6, feet + 6.5], [0.3, feet + 6.8], [0.42, feet + 7.2], [0.36, feet + 7.8], [0, feet + 8.3]]
  const half = det ? 6 : 4
  for (let k = 0; k < half; k++) {
    const a0 = Math.PI + (k / half) * Math.PI, a1 = Math.PI + ((k + 1) / half) * Math.PI
    for (let i = 0; i < prof.length - 1; i++) {
      const [r0, z0] = prof[i], [r1, z1] = prof[i + 1]
      const P = (r: number, z: number, t: number): V3 => [r * Math.cos(t), fy + r * Math.sin(t) * 0.8, z]
      face(m.stone, [P(r0, z0, a0), P(r0, z0, a1), P(r1, z1, a1), P(r1, z1, a0)], [Math.cos((a0 + a1) / 2), Math.sin((a0 + a1) / 2), 0.2])
    }
  }
  // the arm with the laurel, down her right side
  face(m.stone, [[-0.9, fy - 0.3, feet + 5.8], [-1.5, fy - 0.5, feet + 3.4], [-1.1, fy - 0.6, feet + 3.2], [-0.6, fy - 0.5, feet + 5.6]], [0, -1, 0])
  // the inscription panel and the fountain
  const seg = det ? 10 : 6, R = 3.0, ring: XY[] = []
  for (let i = 0; i <= seg; i++) { const t = Math.PI + (Math.PI * i) / seg; ring.push([R * Math.cos(t), PY0 + R * Math.sin(t) * 0.9]) }
  for (let i = 0; i < seg; i++) {
    const a = ring[i], b = ring[i + 1], c = [a[0] * 0.85, PY0 + (a[1] - PY0) * 0.85], d = [b[0] * 0.85, PY0 + (b[1] - PY0) * 0.85]
    face(m.stone, [[a[0], a[1], CB], [b[0], b[1], CB], [b[0], b[1], CB + 0.55], [a[0], a[1], CB + 0.55]], [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2 - PY0, 0])
    face(m.stone, [[a[0], a[1], CB + 0.55], [b[0], b[1], CB + 0.55], [d[0], d[1], CB + 0.55], [c[0], c[1], CB + 0.55]], [0, 0, 1])
  }
  face(m.win, ring.map(([x, y]) => [x * 0.85, PY0 + (y - PY0) * 0.85, CB + 0.4] as V3), [0, 0, 1])
  if (det) box(m.stone, -2.6, PY0 - 0.6, CB, 2.6, PY0, CB + 1.2, 'b')
  // the chapel: a plain block, three tall stained-glass windows each side
  box(m.stone, -6, PY1, Z0, 6, 61, 18.4)
  if (det) box(m.stone, -6.15, PY1, 18.0, 6.15, 61.15, 18.6, 'b')
  both((s) => {
    const [a, b] = toward([s * 6, PY1], [s * 6, 61], [s * 9, 56])
    for (const c of [2.2, 4.75, 7.3]) arch(m.win, a, b, c, 1.4, REAR + 0.8, REAR + 4.4, 0.07, det ? 6 : 3)
  })
}

function build(det: boolean): Mat {
  const m: Mat = { stone: new Part(), pave: new Part(), stair: new Part(), dark: new Part(), win: new Part(), hedge: new Part() }
  stairs(m, det)
  terraces(m, det)
  top(m)
  const t: Mat = { stone: new Part(), pave: new Part(), stair: new Part(), dark: new Part(), win: new Part(), hedge: new Part() }
  court(t, det)
  pylon(t, det)
  for (const k of Object.keys(t) as (keyof Mat)[]) {
    const p = t[k].pos
    for (let i = 0; i < p.length; i += 3) p[i] += DX // glTF x is east
    m[k].pos.push(...p); m[k].nrm.push(...t[k].nrm); m[k].uv.push(...t[k].uv)
  }
  return m
}

function save(det: boolean) {
  const m = build(det)
  const parts = [
    { part: m.stone, material: finish('pb-limestone', 0xe9e3d6) },
    { part: m.pave, material: finish('pb-brick-paving', 0xa98a74) },
    { part: m.stair, material: finish('pb-granite-steps', 0xcfcac0) },
    { part: m.dark, material: finish('pb-shadowed-opening', 0x4a4844) },
    { part: m.win, material: PALETTE.window }, // the chapel's stained glass and the lit fountain pool
    { part: m.hedge, material: finish('foliage-hedge', 0x5f7d45) },
  ].filter((x) => x.part.triangles > 0)
  const triangles = parts.reduce((s, x) => s + x.part.triangles, 0)
  console.log(parts.map((x) => `${x.material.name}:${x.part.triangles}`).join(' '))
  const glb = writeGlb('Honolulu Memorial, Punchbowl', parts, {
    license: 'CC0-1.0', frame: 'Y up, -Z north, +X east; metres; ground anchor', anchor: ANCHOR, bearing: BEARING, height: PTOP,
  })
  const [maxT, maxB] = det ? [40000, 1_500_000] : [5000, 250_000]
  if (triangles > maxT || glb.length > maxB) throw new Error(`${ID}${det ? ' detail' : ''}: budget exceeded: ${triangles} triangles / ${glb.length} bytes`)
  const out = new URL(`../models/${ID}${det ? '.detail' : ''}.glb`, import.meta.url).pathname
  Bun.write(out, glb)
  console.log(`${out}: ${triangles} triangles, ${glb.length} bytes`)
}
if (import.meta.main) { save(false); save(true) }
