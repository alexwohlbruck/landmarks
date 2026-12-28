/**
 * Forsyth County Courthouse (1926), now the 50 West Fourth apartments,
 * Winston-Salem: procedural, CC0-1.0.
 * bun generators/wsnc-forsyth-courthouse.ts writes
 * models/wsnc-forsyth-courthouse.glb and .detail.glb (same frame and materials).
 *
 * Identity: OSM way/343485380 (unnamed), the block between Third, Fourth,
 * Main and Liberty Streets. The photos settle it: Winston Tower stands behind
 * it to the east and the Reynolds Building to the north-east. It is not the
 * unnamed 12-level way/343485377 one block south, nor the newer county
 * courthouse, way/1110373545. It stands alone; nothing joins it above ground.
 *
 * Map frame: x east, y north, z up, metres, turned to bearing 352.2 (the OSM
 * outline's long sides); the origin is the outline's centre. The lidar roof
 * sits 1 m south of the outline, and is moved onto it here.
 * Ground: about 1.5 m higher on Liberty Street (west) than at the north-east
 * corner; y = 0 is the lowest ground. Elevation 0.
 *
 * Measured: USGS lidar USGS_LPC_NC_Phase4_Forsyth_2017_LAS_2019 (2017); L(h)
 * turns metres above that grid's lowest ground (281.75 m) into model heights.
 * Main block parapet 18.0, roof slopes from 17.7 to a flat at 20.4, the
 * T-shaped arm to the south, wings' parapet 14.6 and roof 14.2, roof houses,
 * two light wells. Window rows, bays, string courses and portals are measured
 * on photos rectified to those heights (c1, c2, c3, c4), to about 0.2 m.
 *
 * Photos (evidence):
 *  c1 "FORYSTH COUNTY COURTHOUSE.jpg", Jerrye & Roy Klotz, MD, CC BY-SA 3.0
 *     https://commons.wikimedia.org/wiki/File:FORYSTH_COUNTY_COURTHOUSE.jpg
 *     — the south wing square on: eleven bays, the portal, string courses.
 *  c2 "Old Forsyth County Courthouse, Winston-Salem, NC (49035759263).jpg",
 *     Warren LeMay, CC0
 *     https://commons.wikimedia.org/wiki/File:Old_Forsyth_County_Courthouse,_Winston-Salem,_NC_(49035759263).jpg
 *     — the whole east front: bays, parapet, oculus.
 *  c3 "Old Forsyth County Courthouse, Winston-Salem, NC (49036494037).jpg",
 *     Warren LeMay, CC0
 *     https://commons.wikimedia.org/wiki/File:Old_Forsyth_County_Courthouse,_Winston-Salem,_NC_(49036494037).jpg
 *     — the north wing and its portal.
 *  c4 "Winston Tower (Former Wachovia Building) Behind the Forsyth County
 *     Courthouse.jpg", Upstateherd, CC BY-SA 4.0
 *     https://commons.wikimedia.org/wiki/File:Winston_Tower_(Former_Wachovia_Building)_Behind_the_Forsyth_County_Courthouse.jpg
 *     — the west front square on.
 *  c5 "Former Forsyth County Courthouse, North Carolina.jpg", Indy beetle, CC0
 *     https://commons.wikimedia.org/wiki/File:Former_Forsyth_County_Courthouse,_North_Carolina.jpg
 *     — from the south-west: massing, metal roof, both wings.
 *  c6 "Old Forsyth County Courthouse, Winston-Salem, NC (49036256171).jpg",
 *     Warren LeMay, CC0
 *     https://commons.wikimedia.org/wiki/File:Old_Forsyth_County_Courthouse,_Winston-Salem,_NC_(49036256171).jpg
 *     — west front close up: swags, rustication, dentils, parapet, frames.
 * Aerial: NC OneMap orthoimagery (terms: free and unrestricted use),
 * services.nconemap.gov Orthoimagery_Latest: roof plan and colours.
 *
 * Estimated or doubtful: the north front's upper windows east of the portal
 * stand behind trees and are placed over the lower ones; the parts of the main
 * block that rise behind the wings are kept plain, no photo shows them whole.
 * Left out: lettering over the portals, frieze scrollwork, vents, air
 * conditioners, garden walls, the bin gate and the war memorial.
 */
import { Part, type V3 } from './mesh'
import { PALETTE, finish } from './palette'
import { type XY, type Face, arc, capRing, extrudeShape, flatShape, onFace, rect } from './sea-tacoma-union-station'
import { box, quadO } from './nash-tennessee-state-capitol'
import { cornice, edgeFace, emit, offsetRing, parapet, rectS, slope } from './wsnc-wait-chapel'

// ================================================================ kit (shared with wsnc-city-hall)

/** A rectangular opening in a wall: centre, width, sill and head, how deep the reveal is, and which end runs on into the wall above or below. */
export type Hole = { s: number; w: number; z0: number; z1: number; d?: number; cut?: 'top' | 'bottom' }
/** One storey of equal openings. */
export const row = (at: number[], w: number, z0: number, z1: number, d?: number): Hole[] => at.map((s) => ({ s, w, z0, z1, d }))

/** A closed block standing on a wall face: front, sides, top and bottom, and on request its back. */
export function block(p: Part, f: Face, s0: number, s1: number, z0: number, z1: number, d0: number, d1: number, back = false) {
  extrudeShape(p, f, [[s0, z0], [s1, z0], [s1, z1], [s0, z1]], d0, d1)
  if (back) quadO(p, onFace(f, s0, z0, d0), onFace(f, s1, z0, d0), onFace(f, s1, z1, d0), onFace(f, s0, z1, d0), [-f.n[0], -f.n[1], 0])
}

/** A flat wall from s0 to s1 and z0 to z1 cut round its openings, with their reveals (in `sides`' material). */
export function pierced(p: Part, f: Face, s0: number, s1: number, z0: number, z1: number, holes: Hole[], reveal: number, back?: Part, sides = p) {
  const zs = [...new Set([z0, z1, ...holes.flatMap((h) => [h.z0, h.z1])])].filter((z) => z >= z0 && z <= z1).sort((a, b) => a - b)
  for (let k = 0; k + 1 < zs.length; k++) {
    const [a, b] = [zs[k], zs[k + 1]]
    let s = s0
    for (const h of holes.filter((q) => q.z0 < b - 1e-6 && q.z1 > a + 1e-6).sort((u, v) => u.s - v.s)) {
      flatShape(p, f, [[s, a], [h.s - h.w / 2, a], [h.s - h.w / 2, b], [s, b]], 0)
      s = h.s + h.w / 2
    }
    flatShape(p, f, [[s, a], [s1, a], [s1, b], [s, b]], 0)
  }
  const o: Face = { o: [0, 0, 0], n: f.n }
  for (const h of holes) {
    const d = -(h.d ?? reveal), r = rectS(h.s, h.w, h.z0, h.z1)
    r.forEach((u, i) => {
      if ((h.cut === 'bottom' && i === 0) || (h.cut === 'top' && i === 2)) return
      const v = r[(i + 1) % 4]
      quadO(sides, onFace(f, u[0], u[1]), onFace(f, v[0], v[1]), onFace(f, v[0], v[1], d), onFace(f, u[0], u[1], d), onFace(o, h.s - (u[0] + v[0]) / 2, (h.z0 + h.z1) / 2 - (u[1] + v[1]) / 2))
    })
    if (back) flatShape(back, f, r, d)
  }
}

/** Raised stone courses over a wall, stopped at its openings: rustication. */
export function courses(p: Part, f: Face, s0: number, s1: number, z0: number, z1: number, n: number, holes: Hole[], d = 0.05, gap = 0.07) {
  const step = (z1 - z0) / n
  for (let k = 0; k < n; k++) {
    const cuts = holes.map((h) => [h.z0, h.z1]).flat().filter((z) => z > z0 + k * step + 0.05 && z < z0 + (k + 1) * step - gap - 0.05)
    const zs = [z0 + k * step, ...[...new Set(cuts)].sort((a, b) => a - b), z0 + (k + 1) * step - gap]
    for (let i = 0; i + 1 < zs.length; i++) {
      let s = s0
      const m = (zs[i] + zs[i + 1]) / 2
      for (const h of holes.filter((q) => q.z0 < m && q.z1 > m).sort((a, b) => a.s - b.s)) {
        if (h.s - h.w / 2 > s + 0.02) block(p, f, s, h.s - h.w / 2, zs[i], zs[i + 1], 0, d)
        s = h.s + h.w / 2
      }
      if (s1 > s + 0.02) block(p, f, s, s1, zs[i], zs[i + 1], 0, d)
    }
  }
}

/** A string course round a ring between two heights, left out over a gap (edge index, and s from the edge's middle). */
export function band(p: Part, r: XY[], z0: number, z1: number, out: number, gap?: { edge: number; s0: number; s1: number }) {
  const o = offsetRing(r, out), m = z0 + (z1 - z0) * 0.25, k = z1 - Math.min(0.12, (z1 - z0) / 2)
  const prof: [XY[], number][] = [[r, z0], [o, m], [o, k], [r, z1]]
  r.forEach((a, i) => {
    const j = (i + 1) % r.length, len = Math.hypot(r[j][0] - a[0], r[j][1] - a[1])
    const runs = gap?.edge === i ? [[0, gap.s0 / len + 0.5], [gap.s1 / len + 0.5, 1]] : [[0, 1]]
    const at = ([ring, z]: [XY[], number], t: number): V3 => [ring[i][0] + (ring[j][0] - ring[i][0]) * t, ring[i][1] + (ring[j][1] - ring[i][1]) * t, z]
    for (const [t0, t1] of runs) for (let q = 0; q < 3; q++) p.quad(at(prof[q], t0), at(prof[q], t1), at(prof[q + 1], t1), at(prof[q + 1], t0))
  })
}

// ================================================================ the courthouse
const L = (h: number) => h - 2.6
const X = 18.5, XM = 18.9, S0 = -26.4, S1 = -11, N0 = 16.3, N1 = 26.4 // wings S0–S1 and N0–N1, main block between
const C = 2.65, PR = 6.7, JOG = 0.45 // centre and half width of the side fronts' projection

function build(D: boolean) {
  const stone = new Part(), base = new Part(), metal = new Part(), roof = new Part(), win = new Part(), dark = new Part()
  const BASE = L(5.55)

  /** A wall with its windows: cut and set back in the detail model, flat panels in the low one. */
  const wall = (f: Face, s0: number, s1: number, z1: number, holes: Hole[], reveal = 0.28) => {
    const low = holes.filter((h) => h.z1 <= BASE + 0.01), high = holes.filter((h) => h.z0 >= BASE), tall = holes.filter((h) => h.z0 < BASE && h.z1 > BASE + 0.01)
    const under = (h: Hole): Hole => ({ ...h, z1: BASE, cut: 'top' }), over = (h: Hole): Hole => ({ ...h, z0: BASE, cut: 'bottom' })
    if (!D) {
      pierced(base, f, s0, s1, 0, BASE, tall.map(under), reveal)
      pierced(stone, f, s0, s1, BASE, z1, tall.map(over), reveal)
      for (const h of [...low, ...high]) flatShape(win, f, rectS(h.s, h.w, h.z0, h.z1), 0.05)
      return
    }
    pierced(base, f, s0, s1, 0, BASE, [...low, ...tall.map(under)], reveal)
    pierced(stone, f, s0, s1, BASE, z1, [...high, ...tall.map(over)], reveal)
    for (const h of [...low, ...high]) {
      // dark metal casements: a mullion, a transom light over it and a hopper below
      flatShape(win, f, rectS(h.s, h.w, h.z0, h.z1), -reveal)
      const t = h.z1 - h.z0, bar = (a: number, b: number, z0: number, z1: number) => flatShape(dark, f, [[a, z0], [b, z0], [b, z1], [a, z1]], -reveal + 0.05)
      const e = h.w / 2, q = 0.07
      bar(h.s - e, h.s - e + q, h.z0, h.z1); bar(h.s + e - q, h.s + e, h.z0, h.z1)
      bar(h.s - e, h.s + e, h.z1 - q, h.z1); bar(h.s - e, h.s + e, h.z0, h.z0 + q)
      bar(h.s - e, h.s + e, h.z1 - Math.min(0.5, t * 0.25) - q, h.z1 - Math.min(0.5, t * 0.25))
      bar(h.s - q / 2, h.s + q / 2, h.z0, h.z1)
      if (t > 1.6) bar(h.s - e, h.s + e, h.z0 + 0.42, h.z0 + 0.42 + q)
    }
  }
  const disc = (s: number, z: number, r: number, n: number): XY[] => arc(s, z, r, 0, 360, n).slice(0, -1)

  // ------------------------------------------------------------ wings
  const wings: XY[][] = [rect(-X, S0, X, S1 + 0.5), rect(-X, N0 - 0.5, X, N1)]
  const PS = 1.8, PN = -1.05 // the portals' centres, along each front
  wings.forEach((r, i) => {
    // the courses stop at the portal: edge 0 is the south wing's front, edge 2 the north wing's
    const c = i ? PN : PS, gap = { edge: i ? 2 : 0, s0: c - 3.6, s1: c + 3.6 }
    band(stone, r, L(5.5), L(5.9), 0.14, gap)
    band(stone, r, L(9.42), L(9.66), 0.08, gap)
    cornice(stone, r, L(13.95), L(14.35), 0.3)
    parapet(stone, offsetRing(r, 0.02), L(14.2), L(14.62), 0.45)
    capRing(roof, offsetRing(r, -0.3), L(14.36))
  })
  const up = (at: number[]) => row(at, 1.25, L(10.6), L(12.55)), mid = (at: number[]) => row(at, 1.25, L(6.45), L(8.4)), cellar = (at: number[], w = 1.25, z0 = 4.0) => row(at, w, L(z0), L(5.2))
  const roundels = (f: Face, at: number[]) => { if (D) for (const s of at) { extrudeShape(stone, f, disc(s, L(13.72), 0.2, 8), 0, 0.07) } }

  /** The street portal: four fluted pilasters, a deep doorway, an entablature with a heavy cornice. */
  const portal = (f: Face, c: number, ground: number) => {
    const back = -1.7
    for (const u of [-3.7, -2.75, 2.75, 3.7]) {
      const s = c + u
      block(stone, f, s - 0.46, s + 0.46, 0, ground + 0.4, 0, 0.5)
      block(stone, f, s - 0.36, s + 0.36, ground + 0.4, L(8.2), 0, 0.36)
      if (D) for (const k of [-0.24, -0.08, 0.08, 0.24]) block(stone, f, s + k - 0.045, s + k + 0.045, ground + 0.6, L(8.1), 0.36, 0.42)
      // the leafy capital, flaring to its abacus
      const a = 0.36, b = 0.47
      extrudeShape(stone, f, [[s - a, L(8.2)], [s + a, L(8.2)], [s + b, L(8.75)], [s - b, L(8.75)]], 0, 0.46)
      block(stone, f, s - 0.5, s + 0.5, L(8.75), L(8.9), 0, 0.54)
      if (D) for (const k of [-0.24, 0, 0.24]) extrudeShape(stone, f, [[s + k - 0.09, L(8.25)], [s + k + 0.09, L(8.25)], [s + k + 0.06, L(8.6)], [s + k - 0.06, L(8.6)]], 0.46, 0.52)
    }
    block(stone, f, c - 2.38, c + 2.38, L(7.75), L(8.9), 0, 0.12)
    block(stone, f, c - 4.2, c + 4.2, L(8.9), L(9.85), 0, 0.42)
    block(stone, f, c - 4.55, c + 4.55, L(9.85), L(10.02), 0, 0.7)
    block(stone, f, c - 4.9, c + 4.9, L(10.02), L(10.2), 0, 1.0)
    if (D) for (const u of [-3.7, -2.75, 2.75, 3.7]) extrudeShape(stone, f, disc(c + u, L(9.4), 0.22, 10), 0.42, 0.5)
    // glazed screen and doors at the back of the recess
    flatShape(win, f, rectS(c, 4.6, L(5.35), L(7.7)), back + 0.02)
    flatShape(win, f, rectS(c, 4.6, ground, L(5.35)), back + 0.02)
    for (const u of [-1.55, 0, 1.55]) flatShape(dark, f, rectS(c + u, 0.12, ground, L(7.7)), back + 0.06)
    flatShape(dark, f, rectS(c, 4.6, L(5.3), L(5.5)), back + 0.07)
    if (D) for (const u of [-0.78, 0.78]) flatShape(dark, f, rectS(c + u, 0.09, ground, L(5.35)), back + 0.06)
  }
  // south front: s runs east
  const Sf: Face = { o: [0, S0, 0], n: [0, -1] }
  const southUp = [-16.9, -13.6, -10.3, -6.9, PS - 4.6, PS - 1.35, PS + 1.35, PS + 4.6, 10.2, 13.3, 16.5]
  wall(Sf, -X, X, L(14.2), [...up(southUp), ...mid([-16.9, -13.6, -10.3, -6.9, 10.2, 13.3, 16.5]), { s: PS, w: 4.6, z0: L(3.55), z1: L(7.7), d: 1.7 }])
  portal(Sf, PS, L(3.55)); roundels(Sf, [-17.4, -13.7, -9.9, -6.1, -2.1, 1.8, 5.7, 9.6, 13.4, 17.2])
  // north front: s runs west
  const Nf: Face = { o: [0, N1, 0], n: [0, 1] }
  wall(Nf, -X, X, L(14.2), [...up([-16.8, -13.3, -9.5, PN - 1.35, PN + 1.35, 5.5, 8.7, 11.6, 14.3, 17.0]), ...mid([-16.8, -13.3, -9.5, 5.5, 8.7, 11.6, 14.3, 17.0]), ...cellar([-16.8, -13.3, -9.5], 1.3, 3.5), { s: PN, w: 4.6, z0: L(3.85), z1: L(7.7), d: 1.7 }])
  portal(Nf, PN, L(3.85)); roundels(Nf, [-17.2, -13.4, -9.5, -5.6, -1.1, 3.4, 7.2, 10.8, 14.2, 17.4])
  // the wings' ends on Liberty and Main Streets
  for (const sx of [-1, 1]) {
    const f: Face = { o: [sx * X, 0, 0], n: [sx, 0] }, g = (ys: number[]) => ys.map((y) => sx * y)
    const ys = [-23.7, -20.85, -18.05, -15.25, -12.45], yn = [18.35, 22.5]
    const span = (a: number, b: number): [number, number] => [Math.min(sx * a, sx * b), Math.max(sx * a, sx * b)]
    wall(f, ...span(S0, S1), L(14.2), [...up(g(ys)), ...mid(g(ys)), ...cellar(g(sx > 0 ? ys : ys.slice(0, 4)), 1.3, sx > 0 ? 3.7 : 4.1)])
    wall(f, ...span(N0, N1), L(14.2), [...up(g(yn)), ...mid(g(yn)), ...cellar(g(yn), 1.3, sx > 0 ? 3.7 : 4.1)])
    if (sx < 0) flatShape(dark, f, rectS(12.45, 1.15, L(3.9), L(5.35)), 0.05) // the cellar door beside the main block
    roundels(f, g([-24.8, -21.2, -17.6, -14, 18, 21.2, 24.8]))
  }

  // ------------------------------------------------------------ main block: a T with a projecting centre on each side front
  const plain: XY[] = [[-XM, S1], [-9.8, S1], [-9.8, -17.4], [9.8, -17.4], [9.8, S1], [XM, S1], [XM, N0], [-XM, N0]]
  const P = XM + JOG
  const main: XY[] = [[-XM, S1], [-9.8, S1], [-9.8, -17.4], [9.8, -17.4], [9.8, S1], [XM, S1], [XM, C - PR], [P, C - PR], [P, C + PR], [XM, C + PR], [XM, N0],
    [9.8, N0], [9.8, N0 + 0.5], [-6.4, N0 + 0.5], [-6.4, N0], [-XM, N0], [-XM, C + PR], [-P, C + PR], [-P, C - PR], [-XM, C - PR]]
  const flank = [-11.45, -8.55, 8.55, 11.45]
  for (let i = 0; i < main.length; i++) {
    const a = main[i], b = main[(i + 1) % main.length], f = edgeFace(a, b), half = Math.hypot(b[0] - a[0], b[1] - a[1]) / 2
    const side = Math.abs(f.n[0]) > 0.9 && Math.abs(f.o[0]) > 18
    if (!side) { // the returns, and what rises behind the wings
      stone.quad([...a, 0], [...b, 0], [...b, L(16.9)], [...a, L(16.9)])
      continue
    }
    const sx = Math.sign(f.n[0]), centre = Math.abs(f.o[1] - C) < 0.1, s = (y: number) => sx * (y - f.o[1])
    const upper = centre ? (sx > 0 ? [C - 3.45, C, C + 3.45] : [C - 4.45, C - 1.5, C + 1.5, C + 4.45]) : flank.map((u) => C + u).filter((y) => Math.abs(y - f.o[1]) < half)
    const lower = centre && sx > 0 ? [0.4, 3.2, 5.2, 7.5] : upper
    const g = (ys: number[]) => ys.map(s)
    const tall = row(g(upper), 1.2, L(10.2), L(13.1)), small = row(g(upper), 1.2, L(14.25), L(15.95)), first = row(g(lower), 1.2, L(6.35), L(8.4))
    wall(f, -half, half, L(16.9), [...tall, ...small, ...first, ...cellar(g(centre && sx > 0 ? [0.6, 2.6, 5.4, 7.4] : lower), 1.1, 4.1)])
    for (const h of tall) {
      // the panel between the storeys: a swag under a carved sill
      block(stone, f, h.s - 0.66, h.s + 0.66, L(13.28), L(14.0), 0, 0.07)
      block(stone, f, h.s - 0.72, h.s + 0.72, L(14.1), L(14.25), 0, 0.12)
      if (!D) continue
      const drop = (t: number) => L(13.8) - 0.32 * Math.sin(Math.PI * t), pts = [0, 0.2, 0.4, 0.6, 0.8, 1]
      extrudeShape(stone, f, [...pts.map((t) => [h.s - 0.42 + 0.84 * t, drop(t) - 0.12] as XY), ...[...pts].reverse().map((t) => [h.s - 0.42 + 0.84 * t, drop(t)] as XY)], 0.07, 0.14)
      for (const u of [-0.48, 0.48]) block(stone, f, h.s + u - 0.05, h.s + u + 0.05, L(13.38), L(13.85), 0.07, 0.13)
      for (const u of [-1, 1]) block(stone, f, h.s + u * 0.74 - 0.05, h.s + u * 0.74 + 0.05, L(10.05), L(16.1), 0, 0.05)
      block(stone, f, h.s - 0.79, h.s + 0.79, L(16.1), L(16.22), 0, 0.07)
    }
    if (D) courses(stone, f, -half, half, L(5.95), L(9.4), 7, first, 0.05)
  }
  band(stone, main, L(5.5), L(5.95), 0.2)
  band(stone, main, L(9.45), L(10.0), 0.24)
  if (D) band(stone, main, L(16.35), L(16.5), 0.06)
  cornice(stone, main, L(16.85), L(17.3), 0.5)
  if (D) main.forEach((a, i) => { // dentils under the cornice
    const b = main[(i + 1) % main.length], f = edgeFace(a, b), len = Math.hypot(b[0] - a[0], b[1] - a[1])
    if (len < 1 || Math.abs(f.n[1]) > 0.5) return
    const n = Math.floor(len / 0.42)
    for (let k = 0; k < n; k++) { const s = (k - (n - 1) / 2) * 0.42; block(stone, f, s - 0.11, s + 0.11, L(16.72), L(16.9), 0, 0.16) }
  })
  parapet(stone, offsetRing(main, -0.05), L(17.2), L(18.0), 0.5)
  main.forEach((a, i) => { // pedestals along it, a little proud and taller
    const b = main[(i + 1) % main.length], f = edgeFace(a, b), len = Math.hypot(b[0] - a[0], b[1] - a[1])
    if (len < 3) return
    const n = Math.max(1, Math.round(len / 3.3))
    // on Main Street they flank the openwork panels
    const openwork = f.n[0] > 0.9 && Math.abs(f.o[1] - C) < 0.1
    for (const s of openwork ? [-6.15, -4.5, 4.5, 6.15] : Array.from({ length: n + 1 }, (_, k) => -len / 2 + 0.55 + ((len - 1.1) * k) / n)) {
      if (Math.abs(f.o[1] - C) < 0.1 && Math.abs(s) < 0.8) continue
      block(stone, f, s - 0.5, s + 0.5, L(17.25), L(18.14), -0.6, 0.03, true)
    }
  })
  // openwork panels either side of the oculus on Main Street
  if (D) for (const u of [-1, 1]) for (let k = 0; k < 6; k++) flatShape(dark, { o: [P - 0.05, C, 0], n: [1, 0] }, rectS(u * 3.1 + (k - 2.5) * 0.24, 0.12, L(17.45), L(17.85)), 0.02)
  // the oculus in its scrolled frame, over the middle of each side front
  for (const sx of [-1, 1]) {
    const f: Face = { o: [sx * P, C, 0], n: [sx, 0] }, z = L(18.25), n = D ? 20 : 12
    const back: Face = { o: [sx * (P - 0.6), C, 0], n: [-sx, 0] }
    extrudeShape(stone, f, disc(0, z, 1.0, n), -0.6, 0.05); flatShape(stone, back, disc(0, z, 1.0, n), 0)
    flatShape(dark, f, disc(0, z, 0.66, n), 0.09); flatShape(dark, back, disc(0, z, 0.66, n), 0.04)
    for (const u of [-1, 1]) {
      const foot: XY[] = [[u * 0.75, L(17.3)], [u * 1.9, L(17.3)], [u * 1.8, L(18.1)], [u * 1.3, L(18.25)], [u * 0.8, L(18.8)]]
      extrudeShape(stone, f, foot, -0.5, 0.02); flatShape(stone, { o: [sx * (P - 0.5), C, 0], n: [-sx, 0] }, foot.map(([s, q]) => [-s, q] as XY), 0)
    }
  }

  // ------------------------------------------------------------ roof: metal slopes to a flat top
  const IN = 0.5, TOP = 4.8, eave = offsetRing(plain, -IN), flat = offsetRing(plain, -TOP)
  slope(metal, eave, L(17.65), flat, L(20.4))
  capRing(roof, flat, L(20.4))
  if (D) plain.forEach((_, i) => { // standing seams
    const m = plain.length, f = edgeFace(eave[i], eave[(i + 1) % m]), len = Math.hypot(eave[(i + 1) % m][0] - eave[i][0], eave[(i + 1) % m][1] - eave[i][1])
    const convex = (k: number) => { const p = plain[(k + m - 1) % m], q = plain[k % m], r = plain[(k + 1) % m]; return (q[0] - p[0]) * (r[1] - q[1]) - (q[1] - p[1]) * (r[0] - q[0]) > 0 }
    const run = TOP - IN, rise = 2.75, c0 = convex(i), c1 = convex(i + 1)
    for (let s = -len / 2 + 0.7; s < len / 2 - 0.3; s += 1.15) {
      const d = Math.min(run, c0 ? s + len / 2 : run, c1 ? len / 2 - s : run)
      if (d < 0.6) continue
      const q = (u: number, t: number, h: number): V3 => onFace(f, s + u, L(17.65) + (rise * t) / run + h, -t)
      quadO(metal, q(-0.05, 0, 0.09), q(0.05, 0, 0.09), q(0.05, d, 0.09), q(-0.05, d, 0.09), [f.n[0], f.n[1], 1])
      for (const u of [-0.05, 0.05]) quadO(metal, q(u, 0, 0), q(u, d, 0), q(u, d, 0.09), q(u, 0, 0.09), onFace({ o: [0, 0, 0], n: f.n }, u, 0))
    }
  })
  // two light wells, the stair and lift houses, and in detail the ranks of air units
  for (const r of [rect(-5.7, 3.9, -2.2, 9.5), rect(-10.4, -5.0, -6.4, -2.7)]) { parapet(roof, offsetRing(r, 0.2), L(20.4), L(20.75), 0.2); capRing(dark, r, L(20.44)) }
  for (const [x, y, w, d, z] of [[5.0, 12.2, 1.4, 1.6, 23.3], [-6.8, 1.2, 1.8, 2.2, 22.4], [10.8, -1.4, 1.5, 3.4, 21.9], [-1.2, -4.8, 2.6, 3.2, 21.9]]) box(roof, x - w / 2, y - d / 2, x + w / 2, y + d / 2, L(19), L(z))
  if (D) {
    const units = (x0: number, y0: number, nx: number, ny: number, z: number) => { for (let i = 0; i < nx; i++) for (let j = 0; j < ny; j++) box(dark, x0 + i * 1.3, y0 + j * 1.2, x0 + i * 1.3 + 0.75, y0 + j * 1.2 + 0.75, z, z + 0.8) }
    units(-12.7, 20.4, 5, 3, L(14.36)); units(-13, -21.2, 5, 3, L(14.36)); units(11.2, -20, 2, 3, L(14.36)); units(3.4, 6, 3, 3, L(20.4))
    for (const [x, y] of [[2.2, 21.4], [1.2, -22]]) box(roof, x - 1.4, y - 1, x + 1.4, y + 1, L(14.36), L(15.5))
  }

  return [
    { part: stone, material: finish('forsyth-limestone', 0xe8dbc0) },
    { part: base, material: finish('forsyth-weathered-base', 0xd3c7b0) },
    { part: metal, material: finish('forsyth-metal-roof', 0x8996a1) },
    { part: roof, material: finish('forsyth-flat-roof', 0xd5d6d3) },
    { part: win, material: PALETTE.window },
    { part: dark, material: finish('forsyth-bronze-frames', 0x54565a) },
  ]
}

if (import.meta.main)
  await emit('wsnc-forsyth-courthouse', 'Forsyth County Courthouse', build, { bearing: 352.2, height: L(23.3), replaces: ['way/343485380'] }, 6500)
