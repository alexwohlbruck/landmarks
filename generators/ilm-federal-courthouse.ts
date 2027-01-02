/**
 * Alton Lennon Federal Building and United States Courthouse, Wilmington, NC
 * (completed 1919, Office of the Supervising Architect, James A. Wetmore):
 * low and detail models, procedural, CC0-1.0.
 *   bun generators/ilm-federal-courthouse.ts
 *
 * Map frame: x east, y north, z up, metres, turned to bearing -6.2 (353.8).
 * Origin -77.9497, 34.23583, in the forecourt by the middle of the centre
 * block. y = 0 is the Water Street pavement at the south-west corner, the
 * lowest ground under the footprint. Elevation 0.
 *
 * IDENTITY. OSM way/680389562 ("Alnton Lennon Federal Courthouse", a
 * misspelling). The frieze reads ALTON LENNON FEDERAL BUILDING / UNITED
 * STATES COURT HOUSE (p1). National Register nomination (NPS form 10-306,
 * https://files.nc.gov/ncdcr/nr/NH0002.pdf): "Federal Building and
 * Courthouse / Custom House", North Water Street between Market and Princess;
 * still known locally as the Custom House.
 *
 * MEASURED: USGS lidar NC_HurFlo_NOAA_14_2020 (flown 2020), 0.5 m grid: plan
 * edges (101.7 m long against a published 332 ft = 101.2 m), the parapet at
 * 20.2 m and roofs at 18.8 m all round, the light well in the south-east, the
 * two roof houses, the forecourt at 2.5 m, its wall and the run of the stair.
 * The OSM outline agrees to about a metre; it squares off the light well and
 * draws the south-east part about 4 m too far east, so the lidar is followed.
 * PUBLISHED (nomination): 15 openings on the centre, 5 on each river wing, 8
 * on Market Street, 7 on Princess Street with three entrances under carved urn
 * keystones; rusticated ground floor under a string course; recesses with
 * columns alternating with flush bays between pilasters; five pedimented
 * French doors at the main entrance, plain architraves on the others.
 * SCALED from p1, p3, p6 and p7: window sizes and rows, the 1-3-1-5-1-3-1 bay
 * rhythm, the wing porticoes, the five bays of the north return and three of
 * the south one, the string course, columns, cornice, flagpoles, fountain.
 * ESTIMATED: how the 7 and 8 bays of the end streets divide into recess and
 * flush bays (only the first two Market Street bays are in p4); all of the
 * alley side, which no photo shows and which is kept plain.
 * LEFT OUT: the incised lettering, capital leaves, balcony scrollwork, the
 * trees (the map's) and the guyed radio mast on the south wing.
 *
 * Photos (evidence, all on Wikimedia Commons):
 *  p1-p5 Carol M. Highsmith, public domain (Library of Congress LCCN
 *     2013634211, -212, -213, -214 and the river view -224)
 *  p6 "Federal Building and Courthouse (Wilmington, NC) 3.JPG", p7 "... 2.JPG",
 *     p8 "Federal Building and Courthouse (Wilmington, NC).JPG", Sanfranman59,
 *     CC BY-SA 3.0
 *  p9 "U.S. Courthouse, Wilmington, NC IMG 4357.JPG", Billy Hathorn, CC BY-SA 3.0
 * Aerial: USGS NAIP (public domain): flat pale roofs.
 * Night: windows glow; no night photo was found, so the stone stays unlit.
 */
import { Part, writeGlb, type V3 } from './mesh'
import { PALETTE, finish, type Swatch } from './palette'
import { type XY, type Face, prism, capRing, outward, onFace, extrudeShape, lathe, disc } from './sea-tacoma-union-station'
import { box, grow, slabRing, panel, column, quadO } from './nash-tennessee-state-capitol'

// ================================================= shared with ilm-murchison-building

/** Write one level of detail: the low GLB, or `<id>.detail.glb`. */
export async function writeLod(id: string, name: string, parts: { part: Part; material: Swatch }[], extras: Record<string, unknown>, detail: boolean) {
  const live = parts.filter((p) => p.part.triangles)
  const triangles = live.reduce((n, p) => n + p.part.triangles, 0)
  const glb = writeGlb(name, live, { license: 'CC0-1.0', elevation: 0, frame: 'Y up, -Z north, +X east, metres; origin at the anchor on the ground', ...extras })
  if (live.length > 6 || triangles > (detail ? 40000 : 6500) || glb.length > (detail ? 1500000 : 250000)) throw new Error(`over budget: ${live.length} materials, ${triangles} triangles, ${glb.length} bytes`)
  await Bun.write(new URL(`../models/${id}${detail ? '.detail' : ''}.glb`, import.meta.url).pathname, glb)
  console.log(`${id}${detail ? ' detail' : ''}: ${triangles} triangles, ${glb.length} bytes`)
}
/** The face over edge a-b of a counter-clockwise ring; s runs from a. */
export const edgeFace = (a: XY, b: XY): Face => ({ o: [a[0], a[1], 0], n: outward(a, b) })
/** A block on a face: s0..s1 wide, z0..z1 high, from d0 to d1 out from the wall. */
export const slab = (p: Part, f: Face, s0: number, s1: number, z0: number, z1: number, d0: number, d1: number) =>
  extrudeShape(p, f, [[s0, z0], [s1, z0], [s1, z1], [s0, z1]], d0, d1)
/** A parapet's coping and inner side over a roof at zr. */
export function parapet(p: Part, ring: XY[], zr: number, z1: number, w: number) {
  const inn = grow(ring, -w)
  ring.forEach((a, i) => {
    const j = (i + 1) % ring.length, b = ring[j], c = inn[j], d = inn[i], n = outward(a, b)
    quadO(p, [a[0], a[1], z1], [b[0], b[1], z1], [c[0], c[1], z1], [d[0], d[1], z1], [0, 0, 1])
    quadO(p, [d[0], d[1], zr], [c[0], c[1], zr], [c[0], c[1], z1], [d[0], d[1], z1], [-n[0], -n[1], 0])
  })
}

// ================================================================ the model

const STRING = 6.0, FLOOR2 = 6.4, ARCH = 16.0, CORN = 17.5, CORN1 = 18.1, TOP = 20.2, ROOF = 18.8
const JOINTS = [1.05, 2.1, 3.15, 4.2, 5.1] // the ground floor's rustication
const REC = 0.7 // depth of the recesses behind the columns
const COURT = 2.5 // forecourt
const MID = 0.65 // y of the river front's centre line
const XW = 1, XE = 13.7
/** Seen from above, counter-clockwise from the Market Street corner on the river. */
const RING: XY[] = [
  [-14.9, -50.2], [20.4, -50.2], [20.4, -36.3], [XE, -36.3], [XE, -30.3], [20.4, -30.3], [20.4, -21.6], [XE, -21.6],
  [XE, 51.5], [-18.7, 51.5], [-18.7, 29.2], [XW, 29.2], [XW, -27.9], [-14.9, -27.9],
]

type Recess = { at: number[]; cols: number[]; ped?: boolean | number[] }
type Bays = { flush: number[]; recess: Recess[]; ground?: number[]; doors?: number[]; zg?: number }

function build(D: boolean) {
  const stone = new Part(), trim = new Part(), roof = new Part(), win = new Part(), iron = new Part(), grass = new Part()

  // ---------------------------------------------------------------- the body
  prism(stone, null, RING, 0, STRING)
  capRing(stone, RING, 0, false)
  slabRing(trim, grow(RING, 0.22), STRING, FLOOR2)
  prism(stone, null, grow(RING, -REC), FLOOR2, ARCH)
  slabRing(stone, RING, ARCH, CORN, null)
  slabRing(trim, grow(RING, 0.3), CORN, CORN + 0.3)
  slabRing(trim, grow(RING, 0.6), CORN + 0.3, CORN1)
  prism(stone, null, RING, CORN1, TOP)
  if (D) {
    slabRing(trim, grow(RING, 0.12), ARCH + 0.62, ARCH + 0.8) // the architrave's fillet
    for (const z of JOINTS) prism(trim, null, grow(RING, 0.02), z, z + 0.07) // rustication joints
  }
  slabRing(trim, grow(RING, 0.1), TOP - 0.25, TOP, null)
  parapet(trim, grow(RING, 0.1), ROOF, TOP, 0.6)
  capRing(roof, grow(RING, -0.5), ROOF)
  // the light well's low roof (lidar)
  box(stone, XE - 0.5, -36.5, 20, -30.1, 0, 5.4, roof)

  // ---------------------------------------------------------------- openings
  /** A sash window with its white frame; `french` doors get a surround and an entablature. */
  const sash = (f: Face, s: number, w: number, z0: number, z1: number, d: number) => {
    if (D) {
      panel(trim, f, s, w + 0.3, z0 - 0.12, z1 + 0.12, d + 0.03)
      panel(win, f, s, w, z0, z1, d + 0.06)
      panel(trim, f, s, w, (z0 + z1) / 2 - 0.05, (z0 + z1) / 2 + 0.05, d + 0.09)
    } else panel(win, f, s, w + 0.1, z0, z1, d + 0.06)
  }
  const french = (f: Face, s: number, d: number, ped: boolean) => {
    if (D) {
      slab(trim, f, s - 1.05, s - 0.75, FLOOR2, 10.45, d, d + 0.14)
      slab(trim, f, s + 0.75, s + 1.05, FLOOR2, 10.45, d, d + 0.14)
      slab(trim, f, s - 1.05, s + 1.05, 10.45, 10.8, d, d + 0.14)
      panel(win, f, s, 1.5, FLOOR2 + 0.1, 10.45, d + 0.05)
      panel(trim, f, s, 0.1, FLOOR2 + 0.1, 10.45, d + 0.09)
      panel(trim, f, s, 1.5, 9.4, 9.52, d + 0.09)
    } else panel(win, f, s, 1.5, FLOOR2 + 0.1, 10.3, d + 0.06)
    slab(trim, f, s - 1.2, s + 1.2, 10.8, 11.05, d, d + 0.32)
    if (ped) extrudeShape(trim, f, [[s - 1.2, 11.05], [s + 1.2, 11.05], [s, 11.55]], d, d + 0.28)
  }
  const railing = (f: Face, s0: number, s1: number, d: number) => {
    if (!D) { slab(iron, f, s0, s1, FLOOR2 + 0.1, FLOOR2 + 0.95, d - 0.06, d); return }
    slab(iron, f, s0, s1, FLOOR2 + 0.92, FLOOR2 + 1.02, d - 0.08, d)
    slab(iron, f, s0, s1, FLOOR2 + 0.12, FLOOR2 + 0.2, d - 0.07, d - 0.01)
    const n = Math.max(2, Math.round((s1 - s0) / 0.42))
    for (let k = 0; k <= n; k++) { const s = s0 + 0.04 + ((s1 - s0 - 0.08) * k) / n; slab(iron, f, s - 0.035, s + 0.035, FLOOR2, FLOOR2 + 0.95, d - 0.07, d - 0.01) }
  }
  const door = (f: Face, s: number, w: number, z0: number, z1: number, d = 0) => {
    panel(trim, f, s, w + 0.9, z0, z1 + 0.5, d + 0.04)
    panel(iron, f, s, w, z0, z1, d + 0.08)
    if (D) {
      panel(win, f, s, w - 0.3, z1 - 0.9, z1 - 0.15, d + 0.12)
      for (const e of [-1, 1]) slab(trim, f, s + e * (w / 2 + 0.32) - 0.16, s + e * (w / 2 + 0.32) + 0.16, z1 - 0.7, STRING, d, d + 0.35) // consoles
    }
  }

  /** One front: recesses with columns, everything between them flush. */
  const front = (f: Face, L: number, b: Bays) => {
    // the flush wall: what the recesses leave
    const edges = b.recess.map((r) => { const h = r.at.length > 1 ? (r.at[1] - r.at[0]) / 2 : 1.7; return [r.at[0] - h, r.at[r.at.length - 1] + h] })
    let s = 0
    for (const [a, e] of [...edges, [L, L]]) { if (a - s > 0.05) slab(stone, f, s, a, FLOOR2, ARCH, -REC, 0); s = e }
    // a pilaster each side of every recess, and at the corners
    const pil = [...edges.flatMap(([a, e]) => [a - 0.42, e + 0.42]), 0.46, L - 0.46]
    for (const p of pil) {
      slab(stone, f, p - 0.4, p + 0.4, FLOOR2, ARCH, 0, 0.1)
      slab(stone, f, p - 0.46, p + 0.46, ARCH - 0.65, ARCH, 0, 0.18)
    }
    for (const w of b.flush) { sash(f, w, 1.35, 7.4, 10.3, 0); sash(f, w, 1.3, 12.1, 14.3, 0) }
    b.recess.forEach((r) => {
      r.at.forEach((w, i) => {
        sash(f, w, 1.3, 12.1, 14.3, -REC)
        french(f, w, -REC, Array.isArray(r.ped) ? r.ped.includes(i) : !!r.ped)
        const h = r.at.length > 1 ? (r.at[1] - r.at[0]) / 2 : 1.7
        railing(f, w - h + 0.5, w + h - 0.5, 0.12)
      })
      for (const c of r.cols) { const [x, y] = onFace(f, c, 0, -0.22); column(trim, trim, x, y, 0.42, FLOOR2, ARCH, { capH: 0.95, base: 0.25, flare: true, segs: D ? 14 : 8, ax: 1.02, ay: 1.02 }) }
    })
    const g = b.zg ?? 2.65
    for (const w of b.ground ?? [...b.flush, ...b.recess.flatMap((r) => r.at)]) if (!b.doors?.includes(w)) sash(f, w, 1.3, g, g + 2.25, 0)
  }
  const mids = (a: number[]) => a.slice(1).map((v, i) => (v + a[i]) / 2)
  const rec = (at: number[], ped?: boolean | number[]): Recess => ({ at, cols: mids(at), ped })
  const E = (i: number) => { const a = RING[i], c = RING[(i + 1) % RING.length]; return { f: edgeFace(a, c), L: Math.hypot(c[0] - a[0], c[1] - a[1]) } }

  // ---------------------------------------------------------------- the river front (p1, p5-p9)
  {
    const { f, L } = E(11), m = 29.2 - MID // s runs south from the north return
    const c = [-7.3, -3.65, 0, 3.65, 7.3].map((v) => m + v), side = (e: number) => [15.2, 18.9, 22.6].map((v) => m + e * v).sort((a, b) => a - b)
    front(f, L, { flush: [m - 26.7, m - 11.3, m + 11.3, m + 26.7], recess: [rec(side(-1)), rec(c, true), rec(side(1))], doors: [m], zg: COURT + 0.35 })
    door(f, m, 2.4, COURT, 5.1)
  }
  // ---------------------------------------------------------------- the wings' river ends, with engaged porticoes (p2, p3)
  for (const i of [9, 13]) {
    const { f: wall, L } = E(i), m = L / 2, P = 0.5, half = 6.15
    const at = [m - 3.75, m, m + 3.75]
    // the corner bays
    slab(stone, wall, 0, m - half, FLOOR2, ARCH, -REC, 0)
    slab(stone, wall, m + half, L, FLOOR2, ARCH, -REC, 0)
    for (const e of [-1, 1]) {
      sash(wall, m + e * 8.2, 1.35, 7.4, 10.3, 0); sash(wall, m + e * 8.2, 1.3, 12.1, 14.3, 0); sash(wall, m + e * 8.2, 1.3, 2.65, 4.9, 0)
      const p = e < 0 ? 0.46 : L - 0.46
      slab(stone, wall, p - 0.4, p + 0.4, FLOOR2, ARCH, 0, 0.1); slab(stone, wall, p - 0.46, p + 0.46, ARCH - 0.65, ARCH, 0, 0.18)
      // antae
      slab(stone, wall, m + e * (half - 0.55) - 0.55, m + e * (half - 0.55) + 0.55, FLOOR2, ARCH, -REC, P)
      slab(stone, wall, m + e * (half - 0.55) - 0.62, m + e * (half - 0.55) + 0.62, ARCH - 0.65, ARCH, -REC, P + 0.08)
    }
    slab(stone, wall, m - half, m + half, 0, STRING, 0, P)
    if (D) for (const z of JOINTS) panel(trim, wall, m, 2 * half, z, z + 0.07, P + 0.02)
    slab(trim, wall, m - half - 0.2, m + half + 0.2, STRING, FLOOR2, 0, P + 0.55) // the balcony slab
    slab(stone, wall, m - half, m + half, ARCH, CORN, 0, P)
    if (D) slab(trim, wall, m - half - 0.1, m + half + 0.1, ARCH + 0.62, ARCH + 0.8, 0, P + 0.12)
    slab(trim, wall, m - half - 0.55, m + half + 0.55, CORN, CORN + 0.35, 0, P + 0.55)
    // the pediment: tympanum and raking cornice
    const zb = CORN + 0.35, za = 19.95, w = half + 0.55
    extrudeShape(stone, wall, [[m - w, zb], [m + w, zb], [m, za]], 0, P)
    extrudeShape(trim, wall, [[m - w, zb], [m - w + 1.3, zb], [m, za - 0.42], [m, za]], 0, P + 0.5)
    extrudeShape(trim, wall, [[m + w, zb], [m, za], [m, za - 0.42], [m + w - 1.3, zb]], 0, P + 0.5)
    for (const s of at) { sash(wall, s, 1.3, 12.1, 14.3, -REC); french(wall, s, -REC, false) }
    for (const e of [-1, 1]) {
      const [x, y] = onFace(wall, m + e * 1.875, 0, 0.02)
      column(trim, trim, x, y, 0.45, FLOOR2, ARCH, { capH: 1.0, base: 0.25, flare: true, segs: D ? 16 : 8, ax: 1.1, ay: 1.1 })
      sash(wall, m + e * 3.75, 1.3, 2.65, 4.9, P)
    }
    railing(wall, m - half + 0.1, m + half - 0.1, P + 0.45)
    const zd = i === 9 ? 0.9 : 0.6
    door(wall, m, 2.3, zd, 4.6, P)
    for (let k = 0; k < 2; k++) slab(stone, wall, m - 2.2 - k * 0.4, m + 2.2 + k * 0.4, 0, zd - 0.05 - k * 0.25, P, P + 0.9 + k * 0.4)
  }
  // ---------------------------------------------------------------- the returns into the forecourt (p5, p9)
  {
    const n = E(10), step = 3.55, m = n.L / 2 - 0.2
    front(n.f, n.L, { flush: [m - 2 * step - 0.2, m + 2 * step + 0.2], recess: [{ ...rec([m - step, m, m + step], [1]), cols: [] }], zg: COURT + 0.35 })
    const s = E(12)
    front(s.f, s.L, { flush: [3.0, s.L - 3.0], recess: [{ at: [s.L / 2], cols: [], ped: true }], zg: COURT + 0.35 })
  }
  // ---------------------------------------------------------------- Princess Street, seven bays; Market Street, eight
  {
    const n = E(8), m = n.L / 2, st = 4.25
    const at = [-2, -1, 0, 1, 2].map((k) => m + k * st), doors = at.slice(1, 4)
    front(n.f, n.L, { flush: [m - 3 * st - 0.6, m + 3 * st + 0.6], recess: [rec(at)], doors, zg: 3.0 })
    for (const s of doors) { door(n.f, s, 2.0, 1.6, 4.9); slab(trim, n.f, s - 0.35, s + 0.35, 4.9, STRING, 0, 0.3) }
    const so = E(0), ms = so.L / 2, t = 4.05
    front(so.f, so.L, { flush: [ms - 3.5 * t - 0.6, ms + 3.5 * t + 0.6], recess: [rec([-2.5, -1.5, -0.5, 0.5, 1.5, 2.5].map((k) => ms + k * t))] })
  }
  // ---------------------------------------------------------------- the alley: plain (estimated)
  for (const [i, k] of [[1, 3], [2, 0], [3, 1], [4, 0], [5, 2], [6, 0], [7, 17]] as const) {
    const { f, L } = E(i)
    slab(stone, f, 0, L, FLOOR2, ARCH, -REC, 0)
    for (let j = 0; j < k; j++) { const s = (L * (j + 0.5)) / k; for (const [a, b] of [[7.4, 10.3], [12.1, 14.3], [3.3, 4.9]]) if (i !== 3 || a > 5) sash(f, s, 1.3, a, b, 0) }
  }

  // ---------------------------------------------------------------- roof houses (lidar, p7, p9)
  box(stone, 5.4, -15.6, 9.6, -9.8, ROOF, 23.3, roof)
  box(roof, -1, -40.2, 4.6, -36.4, ROOF, 22.4)

  // ---------------------------------------------------------------- the forecourt (p1, p6, p8; lidar)
  {
    const wx = (y: number) => -15.95 - 0.045 * y // the street wall is not quite parallel
    const s0 = MID - 8.2, s1 = MID + 8.2, back = XW + 0.1, foot = 0.45
    for (const [a, b] of [[-28, s0], [s1, 29.3]]) {
      const r: XY[] = [[wx(a), a], [back, a], [back, b], [wx(b), b]]
      prism(stone, null, r, 0, COURT); capRing(grass, r, COURT); capRing(stone, r, 0, false)
      // the wall's coping course and its balustrade, returned along the stair
      const f = edgeFace([wx(b), b], [wx(a), a]), L = b - a
      slab(trim, f, 0, L, COURT - 0.05, COURT + 0.2, -0.55, 0.08)
      if (D) {
        const n = Math.round(L / 3.6)
        for (let k = 0; k <= n; k++) { const s = 0.4 + ((L - 0.8) * k) / n; slab(stone, f, s - 0.4, s + 0.4, COURT, COURT + 1.05, -0.5, 0.02) }
        const nb = Math.round(L / 0.42)
        for (let k = 0; k < nb; k++) { const [x, y] = onFace(f, ((k + 0.5) * L) / nb, 0, -0.24); lathe(trim, x, y, [[0.07, COURT + 0.2], [0.14, COURT + 0.45], [0.07, COURT + 0.95]], 6) }
      } else slab(stone, f, 0, L, COURT + 0.2, COURT + 0.95, -0.42, -0.08)
      slab(trim, f, 0, L, COURT + 0.95, COURT + 1.15, -0.52, 0.04)
      // the pedestal at the stair
      const ye = a < 0 ? b : a, xs = wx(ye), e = a < 0 ? -1 : 1
      box(stone, xs - 1.2, Math.min(ye, ye + e * 1.4), xs + 1.5, Math.max(ye, ye + e * 1.4), 0, COURT + 1.05, null)
      box(trim, xs - 1.3, Math.min(ye - e * 0.1, ye + e * 1.5), xs + 1.6, Math.max(ye - e * 0.1, ye + e * 1.5), COURT + 1.05, COURT + 1.25)
    }
    // the paved middle and the broad stair down to Water Street
    const x1 = -13.6
    box(stone, x1, s0, back, s1, 0, COURT)
    const n = D ? 11 : 5, run = 4.3
    for (let k = 1; k < n; k++) box(stone, x1 - (run * k) / n, s0, x1 - (run * (k - 1)) / n, s1, 0, COURT - ((COURT - foot) * k) / n)
    if (D) for (const y of [MID - 3.2, MID + 3.2]) {
      const P = (t: number, dz: number): V3 => [x1 - run * t, y, COURT - (COURT - foot) * t + dz]
      const A = P(0.02, 0.9), B = P(0.98, 0.9)
      for (const e of [-1, 1]) quadO(iron, [A[0], y + e * 0.04, A[2]], [B[0], y + e * 0.04, B[2]], [B[0], y + e * 0.04, B[2] + 0.09], [A[0], y + e * 0.04, A[2] + 0.09], [0, e, 0])
      quadO(iron, [A[0], y - 0.04, A[2] + 0.09], [B[0], y - 0.04, B[2] + 0.09], [B[0], y + 0.04, B[2] + 0.09], [A[0], y + 0.04, A[2] + 0.09], [0, 0, 1])
      for (let k = 0; k <= 5; k++) { const q = P(0.04 + 0.18 * k, 0); box(iron, q[0] - 0.035, y - 0.035, q[0] + 0.035, y + 0.035, q[2] - 0.3, q[2] + 0.93) }
    }
    // the fountain: a round kerb and a tazza on a stem (p1)
    const seg = D ? 28 : 14, fx = -9.6
    lathe(trim, fx, MID, [[3.9, COURT], [3.9, COURT + 0.4], [3.4, COURT + 0.4], [3.4, COURT + 0.05]], seg)
    lathe(trim, fx, MID, [[0.6, COURT], [0.35, COURT + 0.75], [1.45, COURT + 1.4], [1.6, COURT + 1.75], [1.4, COURT + 1.75]], seg)
    disc(trim, fx, MID, 1.4, COURT + 1.7, seg)
    // flagpoles (p5, p6)
    if (D) for (const e of [-1, 1]) lathe(trim, -11.5, MID + e * 17.4, [[0.13, COURT], [0.07, 21.4], [0.16, 21.5], [0, 21.8]], 8)
  }

  return writeLod('ilm-federal-courthouse', 'Alton Lennon Federal Building and United States Courthouse', [
    { part: stone, material: finish('courthouse-limestone', 0xddd1bf) },
    { part: trim, material: finish('courthouse-trim', 0xf2eadd) },
    { part: roof, material: finish('courthouse-roof', 0xc3bfb9) },
    { part: win, material: PALETTE.window },
    { part: iron, material: finish('courthouse-iron', 0x4a4f57) },
    { part: grass, material: finish('grass', 0xa9bf8b) },
  ], { bearing: 353.8, height: 23.3, replaces: ['way/680389562'] }, D)
}

if (import.meta.main) { await build(false); await build(true) }
