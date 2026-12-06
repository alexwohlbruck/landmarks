/**
 * Cathedral Basilica of Our Lady of Peace, 1184 Bishop Street on Fort
 * Street Mall, Honolulu (1840-43, built of coral blocks; the oldest Roman
 * Catholic cathedral in continuous use in the United States) — original
 * procedural geometry, CC0-1.0, no textures.
 * bun generators/hnl-cathedral-our-lady-of-peace.ts   (writes the low and the detail GLB)
 *
 * Map frame: x east, y north, z up, metres; origin on the ground at the
 * anchor. Built turned to the cathedral's own axes: catalog bearing 140.7
 * (the outline's long walls run at 140.7 / 320.7 degrees). Model -y is the
 * pedimented front on Fort Street Mall (north-west, "Ewa" in HABS), +y the
 * rear end with the bell tower; -x is the mauka side (north-east).
 * Anchor = area centroid of OSM way/430143958: -157.8595941, 21.3107216.
 *
 * Identity, in order: the white rendered front with its pediment, round
 * window and four tall columns before three doors (the middle one arched);
 * the long hall under a steep red mission-tile gable roof, its sides
 * divided into nine bays by pilasters, each with two round-headed windows
 * one over the other, on a plinth, with a cornice and small frieze vents;
 * the square belfry rising over the rear end of the roof, with two
 * round-arched openings a face, a cornice and a red-tiled pyramid roof
 * with a ball and cross. (There is no tall spire and the tower is at the
 * rear, not on the Fort Street front; the 1843 wooden steeple is gone.)
 *
 * Evidence
 * - OSM way/430143958 (building=cathedral, height 8, 2 levels, gabled):
 *   a 16.6 x 48.6 m rectangle. No building:part inside; the Catholic
 *   Diocese building (way/496123139) stands 13 m away, not joined.
 * - HABS HI-28 measured drawings (1967, Roy K. Yamamoto), sheet 3, front
 *   (Ewa) and side (mauka) elevations at 3/32" = 1'-0", with figured
 *   dimensions: plinth 4'-0" (1.22), plinth to cornice 24'-6" (eaves 8.69),
 *   roof 19'-3" more (ridge 14.55); belfry 15'-6" over the ridge (19.27),
 *   its roof 4'-10 1/2" (20.75) and ball and cross 5'-4 1/4" (22.37);
 *   tower 4.6 m square at the rear end; columns 1 m thick at x +-2.4 and
 *   +-7.2, standing 2.2 m out from the front wall, to 8.2 with the
 *   entablature to the eaves; pediment round window at 10.8; nine bays,
 *   the rearmost 6 m long, the others 4.6-5.2; lower windows 1.3-3.9,
 *   upper 4.5-6.6; the side door with its tiled hood in the sixth bay from
 *   the rear.
 * - Lidar: HI_NOAAMauiOahu_2_B20 (NOAA, flown 2020), 0.5 m grid, in the
 *   model frame (about 2 m off OSM, which is followed). Above the ground
 *   (7.8 m abs.): eaves 9.2, ridge 14.6, the tower 21.7 at the rear end.
 * - Colours from Farragutful's photos: white render #efe9da, trim #faf7ef,
 *   red mission tile #b5603f, dark oak doors #6e4428.
 *
 * Photos and drawings (all evidence):
 *  - HABS HI-28 (HABS HI,2-HONLU,21-), sheets 1-8, public domain
 *    https://commons.wikimedia.org/wiki/File:Our_Lady_of_Peace_Cathedral,_1183_Fort_Street,_Honolulu,_Honolulu_County,_HI_HABS_HI,2-HONLU,21-_(sheet_3_of_8).png
 *  - Farragutful, "Cathedral Basilica of Our Lady of Peace - Honolulu
 *    01-04", CC BY-SA 4.0
 *  - blahedo, "Cathedral of Our Lady of Peace east.jpg" and "west.jpg",
 *    CC BY-SA 2.5
 *
 * Doubts: the makai side is drawn like the measured mauka side; the
 * portico's columns stand inside the OSM rectangle (OSM's 48.6 m against
 * HABS's 47 m with the portico).
 */
import { Part, writeGlb, type V3 } from './mesh'
import { PALETTE, finish } from './palette'
import { cap, lathe, onWall, walls, type XY } from './chi-aon-center'

const ID = 'hnl-cathedral-our-lady-of-peace'
const ANCHOR: [number, number] = [21.3107216, -157.8595941]
const BEARING = 140.7

type Mat = { wall: Part; trim: Part; roof: Part; win: Part; door: Part }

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
function arch(p: Part, a: XY, b: XY, s: number, wd: number, z0: number, zs: number, out = 0.04, seg = 8) {
  const { P, n } = onWall(a, b)
  const pts: V3[] = [P(s - wd / 2, z0, out), P(s + wd / 2, z0, out)]
  for (let i = 0; i <= seg; i++) { const t = (Math.PI * i) / seg; pts.push(P(s + (wd / 2) * Math.cos(t), zs + (wd / 2) * Math.sin(t), out)) }
  face(p, pts, [n[0], n[1], 0])
}

// ---- heights (HABS HI-28 sheet 3) ----
const PLINTH = 1.22
const EAVE = 8.69
const RIDGE = 14.55
const BELL = 19.27 // the belfry's cornice
const TROOF = 20.75
const TOP = 22.37
// ---- plan ----
const HX = 8.28, Y0 = -24.3, Y1 = 24.3
const FW = Y0 + 2.2 // the front wall, behind the portico's columns
const TW = 2.3, TY0 = Y1 - 4.6 // the tower, on the rear end
const COLS = [-7.2, -2.4, 2.4, 7.2]
// pilasters along the sides, from the rear: the rear bay 6 m, the rest even
const PIL = [Y1, Y1 - 6.0, ...Array.from({ length: 8 }, (_, i) => Y1 - 6.0 - ((Y1 - 6.0 - FW) * (i + 1)) / 8)]

function hall(m: Mat, det: boolean) {
  // walls run 1.2 m below y = 0: the map's terrain falls away to the makai side
  walls(m.wall, rect(-HX, FW, HX, Y1), -1.2, EAVE)
  // the plinth and the cornice round the hall
  walls(m.trim, rect(-HX - 0.08, FW - 0.08, HX + 0.08, Y1 + 0.08), -1.2, PLINTH)
  walls(m.trim, rect(-HX - 0.2, Y0, HX + 0.2, Y1 + 0.2), EAVE - 0.5, EAVE)
  cap(m.trim, rect(-HX - 0.2, Y0, HX + 0.2, Y1 + 0.2), EAVE - 0.5, false)
  // the gable roof: the front pediment's raking cornice carries it to y = Y0
  const oh = 0.35, xo = HX + oh, k = (RIDGE - EAVE) / HX
  const zE = EAVE - oh * k
  for (const s of [-1, 1]) {
    const pts: V3[] = [[s * xo, Y0 - 0.3, zE], [s * xo, Y1 + oh, zE], [0, Y1 + oh, RIDGE + 0.05], [0, Y0 - 0.3, RIDGE + 0.05]]
    face(m.roof, pts, [s * k, 0, 1])
    face(m.trim, pts.map(([x, y, z]) => [x, y, z - 0.12] as V3), [-s * k, 0, -1])
  }
  // the gables: the rear one plain, the front a pediment over the portico
  for (const [y, nrm] of [[Y1, 1], [Y0, -1]] as const) face(nrm < 0 ? m.trim : m.wall, [[-HX, y, EAVE], [HX, y, EAVE], [0, y, RIDGE]], [0, nrm, 0])
  face(m.wall, [[-HX + 0.6, Y0 - 0.02, EAVE + 0.4], [HX - 0.6, Y0 - 0.02, EAVE + 0.4], [0, Y0 - 0.02, RIDGE - 0.6]], [0, -1, 0])
  // the raking cornices
  for (const s of [-1, 1]) {
    face(m.trim, [[s * (HX + 0.2), Y0 - 0.3, EAVE - 0.1], [0, Y0 - 0.3, RIDGE + 0.15], [0, Y0 - 0.3, RIDGE - 0.35], [s * (HX + 0.2), Y0 - 0.3, EAVE - 0.6]], [0, -1, 0])
  }
  // the pediment's round window
  const segs = det ? 16 : 8, rw = 0.75, zw = 10.8
  const ring: V3[] = []
  for (let i = 0; i < segs; i++) { const t = (2 * Math.PI * i) / segs; ring.push([rw * Math.cos(t), Y0 - 0.06, zw + rw * Math.sin(t)]) }
  face(m.win, ring, [0, -1, 0])
  // the sides: pilasters and two tiers of round-headed windows; frieze vents
  for (const s of [-1, 1]) {
    const a: XY = s < 0 ? [-HX, Y1] : [HX, FW], b: XY = s < 0 ? [-HX, FW] : [HX, Y1]
    const S = (y: number) => (s < 0 ? Y1 - y : y - FW)
    // the pilasters stand out as buttresses, set back once at the upper sill
    for (const y of PIL) {
      const y0 = Math.max(FW, y - 0.42), y1 = Math.min(Y1, y + 0.42)
      if (s > 0) { box(m.trim, HX, y0, -1.2, HX + 0.55, y1, 4.2); box(m.trim, HX, y0 + 0.05, 4.2, HX + 0.32, y1 - 0.05, EAVE - 0.5, 'bt') }
      else { box(m.trim, -HX - 0.55, y0, -1.2, -HX, y1, 4.2); box(m.trim, -HX - 0.32, y0 + 0.05, 4.2, -HX, y1 - 0.05, EAVE - 0.5, 'bt') }
    }
    for (let i = 0; i < PIL.length - 1; i++) {
      const c = S((PIL[i] + PIL[i + 1]) / 2)
      const door = s < 0 && i === 5
      if (door) {
        pane(m.door, a, b, c - 0.8, c + 0.8, 0, 2.6)
        box(m.roof, ...(() => { const { P } = onWall(a, b); const p0 = P(c - 1.2, 2.8, 0), p1 = P(c + 1.2, 2.8, 0.9); return [Math.min(p0[0], p1[0]), Math.min(p0[1], p1[1]), 2.8, Math.max(p0[0], p1[0]), Math.max(p0[1], p1[1]), 3.2] as const })())
      } else arch(m.win, a, b, c, 1.15, 1.3, 3.3, 0.04, det ? 8 : 4)
      arch(m.win, a, b, c, 1.1, 4.5, 6.05, 0.04, det ? 8 : 4)
      if (det) {
        pane(m.trim, a, b, c - 0.75, c + 0.75, 1.15, 1.3, 0.08)
        pane(m.trim, a, b, c - 0.7, c + 0.7, 4.35, 4.5, 0.08)
        pane(m.win, a, b, c - 0.35, c + 0.35, 7.45, 7.75, 0.03)
      }
    }
  }
  // the rear end is a pediment too: raking cornices, pilasters
  for (const sx of [-1, 1]) face(m.trim, [[sx * (HX + 0.2), Y1 + 0.3, EAVE - 0.1], [0, Y1 + 0.3, RIDGE + 0.15], [0, Y1 + 0.3, RIDGE - 0.35], [sx * (HX + 0.2), Y1 + 0.3, EAVE - 0.6]], [0, 1, 0])
  for (const x of [-HX + 0.4, -2.6, 2.6, HX - 0.4]) box(m.trim, x - 0.4, Y1, PLINTH, x + 0.4, Y1 + 0.15, EAVE - 0.5, 's')
  // the clock in the rear pediment
  const cr: V3[] = [], cz = 10.9
  for (let i = 0; i < segs; i++) { const t = (2 * Math.PI * i) / segs; cr.push([0.85 * Math.cos(t), Y1 + 0.08, cz + 0.85 * Math.sin(t)]) }
  face(m.trim, cr, [0, 1, 0])
  if (det) {
    face(m.door, [[-0.04, Y1 + 0.1, cz], [0.04, Y1 + 0.1, cz], [0.04, Y1 + 0.1, cz + 0.65], [-0.04, Y1 + 0.1, cz + 0.65]], [0, 1, 0])
    face(m.door, [[0, Y1 + 0.1, cz - 0.04], [0.45, Y1 + 0.1, cz - 0.04], [0.45, Y1 + 0.1, cz + 0.04], [0, Y1 + 0.1, cz + 0.04]], [0, 1, 0])
  }
  // the rear wall's door and windows
  const ra: XY = [HX, Y1], rb: XY = [-HX, Y1]
  arch(m.door, ra, rb, HX, 1.8, 0, 2.4, 0.04, det ? 8 : 4)
  for (const d of [-4.5, 4.5]) { arch(m.win, ra, rb, HX + d, 1.1, 1.3, 3.3); arch(m.win, ra, rb, HX + d, 1.1, 4.5, 6.05) }
}

function front(m: Mat, det: boolean) {
  // the portico floor and steps, the columns, the entablature
  box(m.trim, -HX, Y0, -1.2, HX, FW, 0.7, 'bn')
  box(m.trim, -5, Y0 - 0.9, -1.2, 5, Y0, 0.45, 'bn')
  for (const x of COLS) {
    if (det) lathe(m.trim, x, Y0 + 0.6, [[0.62, 0.7], [0.62, 1.0], [0.5, 1.2], [0.44, 7.85], [0.58, 8.0], [0.62, 8.2]], 14)
    else lathe(m.trim, x, Y0 + 0.6, [[0.5, 0.7], [0.44, 7.9], [0.6, 8.2]], 8)
    if (det) box(m.trim, x - 0.65, Y0 + 0.6 - 0.65, 8.05, x + 0.65, Y0 + 0.6 + 0.65, 8.2)
  }
  box(m.trim, -HX - 0.2, Y0 - 0.1, 8.2, HX + 0.2, FW, EAVE - 0.5, 'bn')
  cap(m.trim, rect(-HX, Y0, HX, FW), 8.2, false)
  // the three doors and the lamp bracket
  const fa: XY = [-HX, FW], fb: XY = [HX, FW]
  arch(m.door, fa, fb, HX, 2.2, 0.7, 2.9, 0.13, det ? 10 : 6)
  if (det) arch(m.trim, fa, fb, HX, 2.6, 2.9, 2.9, 0.06, 10)
  for (const d of [-4.3, 4.3]) pane(m.door, fa, fb, HX + d - 0.9, HX + d + 0.9, 0.7, 2.9)
  // pilasters at the front wall's corners
  for (const x of [-HX + 0.4, HX - 0.4]) box(m.trim, x - 0.4, FW - 0.15, 0.7, x + 0.4, FW, 8.2, 'bn')
}

function tower(m: Mat, det: boolean) {
  // the belfry over the rear end of the roof
  walls(m.wall, rect(-TW, TY0, TW, Y1), EAVE, BELL - 0.6)
  walls(m.trim, rect(-TW - 0.15, TY0 - 0.15, TW + 0.15, Y1 + 0.15), BELL - 0.6, BELL)
  walls(m.trim, rect(-TW - 0.1, TY0 - 0.1, TW + 0.1, Y1 + 0.1), RIDGE + 0.2, RIDGE + 0.6)
  cap(m.trim, rect(-TW - 0.15, TY0 - 0.15, TW + 0.15, Y1 + 0.15), BELL - 0.6, false)
  // two round-arched openings a face
  const c = rect(-TW, TY0, TW, Y1)
  for (let i = 0; i < 4; i++) {
    const a = c[i], b = c[(i + 1) % 4]
    for (const d of [-0.85, 0.85]) {
      arch(m.win, a, b, TW + d, 0.9, RIDGE + 1.0, BELL - 1.8, 0.04, det ? 8 : 4)
      if (det) pane(m.trim, a, b, TW + d - 0.55, TW + d + 0.55, RIDGE + 0.85, RIDGE + 1.0, 0.08)
    }
  }
  // the pyramid roof of red tile, the ball and cross
  const o = 0.45, E = rect(-TW - o, TY0 - o, TW + o, Y1 + o), apex: V3 = [0, (TY0 + Y1) / 2, TROOF]
  for (let i = 0; i < 4; i++) {
    const a = E[i], b = E[(i + 1) % 4]
    face(m.roof, [[a[0], a[1], BELL], [b[0], b[1], BELL], apex], [b[1] - a[1], a[0] - b[0], 2])
  }
  cap(m.trim, E, BELL - 0.01, false)
  const cy = (TY0 + Y1) / 2
  if (det) lathe(m.trim, 0, cy, [[0.01, TROOF - 0.1], [0.2, TROOF + 0.1], [0.28, TROOF + 0.3], [0.2, TROOF + 0.5], [0.01, TROOF + 0.6]], 10)
  box(m.trim, -0.05, cy - 0.05, TROOF, 0.05, cy + 0.05, TOP, 'b')
  box(m.trim, -0.4, cy - 0.05, TOP - 0.75, 0.4, cy + 0.05, TOP - 0.6, 'b')
}

function build(det: boolean): Mat {
  const m: Mat = { wall: new Part(), trim: new Part(), roof: new Part(), win: new Part(), door: new Part() }
  hall(m, det)
  front(m, det)
  tower(m, det)
  return m
}

// floodlit at night, the front and the tower most
const flood = (p: V3, n: V3) => (n[2] > 0.8 ? 0.05 : p[1] < -20 || p[2] > 14 ? 0.9 : 0.3)
function save(det: boolean) {
  const m = build(det)
  const parts = [
    { part: m.wall, material: { ...finish('olp-render', 0xefe9da), floodlight: flood } },
    { part: m.trim, material: { ...finish('olp-trim', 0xfaf7ef), floodlight: flood } },
    { part: m.roof, material: finish('olp-mission-tile', 0xb5603f) },
    { part: m.win, material: PALETTE.window },
    { part: m.door, material: finish('olp-oak', 0x6e4428) },
  ].filter((x) => x.part.triangles > 0)
  const triangles = parts.reduce((s, x) => s + x.part.triangles, 0)
  console.log(parts.map((x) => `${x.material.name}:${x.part.triangles}`).join(' '))
  const glb = writeGlb('Cathedral Basilica of Our Lady of Peace', parts, {
    license: 'CC0-1.0', frame: 'Y up, -Z north, +X east; metres; ground anchor', anchor: ANCHOR, bearing: BEARING, height: TOP,
  })
  const [maxT, maxB] = det ? [40000, 1_500_000] : [5000, 250_000]
  if (triangles > maxT || glb.length > maxB) throw new Error(`${ID}${det ? ' detail' : ''}: budget exceeded: ${triangles} triangles / ${glb.length} bytes`)
  const out = new URL(`../models/${ID}${det ? '.detail' : ''}.glb`, import.meta.url).pathname
  Bun.write(out, glb)
  console.log(`${out}: ${triangles} triangles, ${glb.length} bytes`)
}
if (import.meta.main) { save(false); save(true) }
