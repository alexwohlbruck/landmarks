/**
 * Trask Coliseum (Raiford G. Trask Coliseum), University of North Carolina
 * Wilmington: the basketball arena. Low and detail models, procedural,
 * CC0-1.0.
 *   bun generators/ilm-trask-coliseum.ts
 *
 * Map frame: x east, y north, z up, metres, turned to bearing 30, so the front
 * faces -x (west-north-west). Origin -77.878347, 34.224938; the code works 1 m
 * and 8 m off it, about the grid's centre. y = 0 is the lowest ground under the
 * footprint; heights in the code are above the lidar's ground_min and settle()
 * takes them down to it. Elevation 0.
 *
 * IDENTITY. OSM way/965900458 "Trask Coliseum": one outline over the arena,
 * its corner stair blocks, the east wing and the south annex, lettered NIXON
 * ANNEX (p2). A low link (roof 6 m) runs from the south-east corner to the
 * next sports building, relation/12997475, which is a separate outline and is
 * not here. The link is in neither outline, so it is drawn here, plain.
 *
 * FEATURES. The big square brick box; the deep white entablature with dentils
 * all round; the shingled mansard with its brown rim; the front with six tall
 * brick piers and five pairs of arches opening on a recessed loggia, the
 * middle pair closed with teal; the broad steps; the low corner blocks with
 * white cornices and arched windows; the Nixon Annex with its four tall bays.
 *
 * MEASURED: USGS lidar NC_HurricaneFlorence_2_2020, 0.5 m grid. Eaves 15.6 to
 * 16, mansard to 19.6, roof ridge 20.3 along y; corner blocks 9.95, parapet
 * 10.4; east wing 9.8 and 10.4; annex 10.9 and 11.35, its neck 10.1; front
 * terrace 1.7, north terrace 2.3, steps; roof hatches. The lidar and the OSM
 * outline agree within a metre; the lidar is followed.
 * SOLVED from p2 (camera position fitted to lidar corners, 18 mm lens): the
 * annex's bays, sills, heads and cornice, and the frieze's underside (13).
 * SCALED from p1, p3 and p4 against the lidar: pier spacing 7.4 m, arches
 * 2.7 m wide, string course, the blocks' windows and cornices.
 * ESTIMATED: the loggia's depth, the ramp walls beside the front steps, the
 * white bay on the south wall beside the annex (its right edge is in p2).
 * DOUBTS: no open photo shows the north or east sides, the east wing or the
 * link: their brick is plain. The entablature and roof are carried round them
 * from the lidar's even eaves, and the blocks' cornices are repeated, but not
 * their windows. The annex's west side is behind trees in p5 and is plain.
 * LEFT OUT: the name on the frieze (small raised letters, not a famous sign),
 * gate signs, planters, lamp posts, handrails, the radio mast behind (p2, not
 * in the lidar over this building).
 *
 * Photos (evidence, all Wikimedia Commons, CC BY-SA 4.0). p1 to p5 are
 * "University of North Carolina Wilmington Main Campus (15 August 2023) N.jpg"
 * by DiscoA340, https://commons.wikimedia.org/wiki/File:University_of_North_Carolina_Wilmington_Main_Campus_(15_August_2023)_N.jpg
 *  p1 N=124: the front, square on      p2 N=119: the south side and annex
 *  p3 N=123: the front from the right  p4 N=122: the front from the south-west
 *  p5 N=121: the south-west, over trees
 *  p6 "Trask Coliseum.jpg", Edward Orde, https://commons.wikimedia.org/wiki/File:Trask_Coliseum.jpg: the loggia and steps, 2016
 * and USGS NAIP (public domain) for the roof.
 * Night: windows glow; nothing else is lit (no night photo found).
 */
import { Part, type V3 } from './mesh'
import { PALETTE, finish } from './palette'
import { type XY, type Face, prism, rect, arc, archShape, archBand, extrudeShape, flatShape, onFace, outward } from './sea-tacoma-union-station'
import { box, panel, quadO } from './nash-tennessee-state-capitol'
import { writeLod, slab } from './ilm-federal-courthouse'
import { offset, block } from './ilm-skyline-center'

// ================================================================ helpers, also used by ilm-kenan-auditorium

/** A closed moulding round a counter-clockwise ring: out by d, z0..z1, capped above and below. */
export function belt(p: Part, r: XY[], z0: number, z1: number, d: number, inner = 0) {
  const out = offset(r, d), inn = inner ? offset(r, inner) : r
  prism(p, null, out, z0, z1)
  out.forEach((a, i) => {
    const j = (i + 1) % r.length
    quadO(p, [...a, z1], [...out[j], z1], [...inn[j], z1], [...inn[i], z1], [0, 0, 1])
    quadO(p, [...a, z0], [...out[j], z0], [...inn[j], z0], [...inn[i], z0], [0, 0, -1])
  })
}
/** Dentils along every side of a ring. */
export function dentils(p: Part, r: XY[], z0: number, z1: number, d0: number, d1: number, pitch: number, w: number, sides = r.map((_, i) => i)) {
  for (const i of sides) {
    const a = r[i], b = r[(i + 1) % r.length], L = Math.hypot(b[0] - a[0], b[1] - a[1]), n = Math.floor(L / pitch), f: Face = { o: [...a, 0], n: outward(a, b) }
    for (let k = 0; k < n; k++) { const s = L / 2 + (k - (n - 1) / 2) * pitch; slab(p, f, s - w / 2, s + w / 2, z0, z1, d0, d1) }
  }
}
/** A wall s0..s1, z0..z1 with round-headed openings through it, d deep. */
export function arcade(p: Part, f: Face, s0: number, s1: number, z0: number, z1: number, open: { s: number; r: number; zs: number }[], d: number, seg: number, reveal = p) {
  const n: V3 = [f.n[0], f.n[1], 0], q = (a: number, b: number, za: number, zb: number) => quadO(p, onFace(f, a, za), onFace(f, b, za), onFace(f, b, zb), onFace(f, a, zb), n)
  let at = s0
  for (const o of open) {
    q(at, o.s - o.r, z0, z1)
    at = o.s + o.r
    const c = onFace(f, o.s, o.zs, -d / 2), line: XY[] = [[o.s + o.r, z0], ...arc(o.s, o.zs, o.r, 0, 180, seg), [o.s - o.r, z0]]
    for (let i = 0; i + 1 < line.length; i++) {
      const [a, za] = line[i], [b, zb] = line[i + 1]
      if (i > 0 && i < line.length - 2) quadO(p, onFace(f, a, za), onFace(f, b, zb), onFace(f, b, z1), onFace(f, a, z1), n)
      const A = onFace(f, a, za), B = onFace(f, b, zb), m: V3 = [(A[0] + B[0]) / 2, (A[1] + B[1]) / 2, (A[2] + B[2]) / 2]
      quadO(reveal, A, B, onFace(f, b, zb, -d), onFace(f, a, za, -d), [c[0] - m[0], c[1] - m[1], c[2] - m[2]])
    }
  }
  q(at, s1, z0, z1)
}
/** Shift finished geometry: x and y onto the anchor, z down to y = 0, nothing below it. Parts hold glTF's axes: x, up, -y. */
export function settle(parts: Part[], dx: number, dy: number, dz: number) {
  for (const p of parts) for (let i = 0; i < p.pos.length; i += 3) { p.pos[i] += dx; p.pos[i + 1] = Math.max(0, p.pos[i + 1] + dz); p.pos[i + 2] -= dy }
}

// ================================================================ the model

const YC = 14.9 // the middle of the arena across its front
const WALL = rect(-31.6, YC - 34.1, 31.6, YC + 34.1)
const FRONT: Face = { o: [-31.6, YC, 0], n: [-1, 0] } // s runs to -y
const FLOOR = 1.7, STRING = 5.85, FRIEZE = 13

/** An arched window over a pale panel, in a pale surround (p4). */
function archWindow(win: Part, trim: Part, f: Face, s: number, w: number, foot: number, sill: number, top: number, D: boolean) {
  const zs = top - w / 2, seg = D ? 10 : 6
  panel(trim, f, s, w + 0.24, foot, sill, 0.05)
  flatShape(win, f, archShape(s, w, sill, zs, seg), 0.05)
  if (!D) return
  extrudeShape(trim, f, archBand(s, zs, w / 2, w / 2 + 0.14, sill, seg), 0, 0.12)
  slab(trim, f, s - w / 2 - 0.2, s + w / 2 + 0.2, sill - 0.14, sill, 0, 0.16)
  slab(trim, f, s - 0.04, s + 0.04, sill, top, 0.05, 0.1)
  slab(trim, f, s - w / 2, s + w / 2, zs - 0.04, zs + 0.04, 0.05, 0.1)
}

function build(D: boolean) {
  const brick = new Part(), trim = new Part(), shingle = new Part(), shade = new Part(), win = new Part(), teal = new Part(), pale = trim, flat = shingle // the paving shares the white, the flat roofs the mansard's grey (NAIP, p6)
  const [SW, SE, NE, NW] = WALL

  // ---------------------------------------------------------------- the box: three plain walls and the front
  for (const [a, b] of [[SW, SE], [SE, NE], [NE, NW]] as XY[][]) quadO(brick, [...a, 0], [...b, 0], [...b, FRIEZE], [...a, FRIEZE], [...outward(a, b), 0])
  const wall = (s0: number, s1: number, z0: number, z1: number) => quadO(brick, onFace(FRONT, s0, z0), onFace(FRONT, s1, z0), onFace(FRONT, s1, z1), onFace(FRONT, s0, z1), [-1, 0, 0])
  const E = 18.5, B = 7.4, R = 1.35, DEEP = 2.8
  wall(-34.1, -E, 0, FRIEZE); wall(E, 34.1, 0, FRIEZE); wall(-E, E, STRING, FRIEZE)
  const arches = [-2, -1, 0, 1, 2].flatMap((k) => [-1.62, 1.62].map((o) => ({ s: k * B + o, r: R, zs: 3.65 })))
  arcade(brick, FRONT, -E, E, FLOOR, STRING, arches, 0.6, D ? 10 : 6, shade)
  // the loggia behind the arches, with white doors under dark lights (p3, p6)
  {
    const back: Face = { o: [-31.6 + DEEP, YC, 0], n: [-1, 0] }, x0 = -31.6 + 0.6, x1 = -31.6 + DEEP, y0 = YC - E, y1 = YC + E, zt = 5.3
    quadO(shade, [x1, y0, FLOOR], [x1, y1, FLOOR], [x1, y1, zt], [x1, y0, zt], [-1, 0, 0])
    quadO(shade, [x0, y0, zt], [x1, y0, zt], [x1, y1, zt], [x0, y1, zt], [0, 0, -1])
    quadO(shade, [x0, y0, FLOOR], [x1, y0, FLOOR], [x1, y0, zt], [x0, y0, zt], [0, 1, 0])
    quadO(shade, [x0, y1, FLOOR], [x1, y1, FLOOR], [x1, y1, zt], [x0, y1, zt], [0, -1, 0])
    quadO(pale, [-31.6, y0, FLOOR], [x1, y0, FLOOR], [x1, y1, FLOOR], [-31.6, y1, FLOOR], [0, 0, 1])
    for (const a of arches) {
      if (Math.abs(a.s) < 3) { flatShape(teal, FRONT, archShape(a.s, 2 * R, FLOOR, a.zs, D ? 10 : 6), -0.15); continue }
      panel(trim, back, a.s, 1.9, FLOOR, 3.85, 0.05)
      panel(win, back, a.s, 1.9, 3.95, 4.5, 0.05)
      if (D) for (const e of [-1, 1]) panel(win, back, a.s + e * 0.45, 0.34, 2.9, 3.5, 0.08)
    }
  }
  // six piers and the string course between them (p1)
  for (let k = 0; k < 6; k++) { 
    const s = (k - 2.5) * B
    panel(brick, FRONT, s, 1.1, 0, FRIEZE, 0.9)
    for (const e of [-1, 1]) quadO(shade, onFace(FRONT, s + e * 0.55, 0), onFace(FRONT, s + e * 0.55, 0, 0.9), onFace(FRONT, s + e * 0.55, FRIEZE, 0.9), onFace(FRONT, s + e * 0.55, FRIEZE), [0, -e, 0])
  }
  for (let k = -2; k <= 2; k++) slab(trim, FRONT, k * B - 3.15, k * B + 3.15, STRING, STRING + 0.32, 0, 0.1)

  // ---------------------------------------------------------------- entablature, mansard, roof
  belt(trim, WALL, FRIEZE, 15, 0.95)
  if (D) {
    belt(trim, WALL, 13.75, 13.9, 1.03, 0.9)
    dentils(trim, WALL, 14.72, 15, 0.95, 1.2, 0.72, 0.36)
  }
  belt(trim, WALL, 15, 15.45, D ? 1.35 : 1.5, 0.9)

  belt(trim, WALL, 15.45, 15.85, 1.65, 0.9)
  const eave = offset(WALL, 1.6), rim = offset(WALL, -1.95)
  eave.forEach((a, i) => { const j = (i + 1) % 4, n = outward(a, eave[j]); quadO(shingle, [...a, 15.85], [...eave[j], 15.85], [...rim[j], 19.5], [...rim[i], 19.5], [n[0], n[1], 1]) })
  belt(shade, rim, 19.4, 19.85, 0.12, -0.4)
  {
    const [a, b, c, d] = offset(rim, -0.4), z = 19.6, zr = 20.3
    quadO(flat, [...a, z], [0, a[1], zr], [0, d[1], zr], [...d, z], [0, 0, 1])
    quadO(flat, [0, b[1], zr], [...b, z], [...c, z], [0, c[1], zr], [0, 0, 1])
    // the low ends of the ridge, seen over the rim
    for (const [p, q, y, n] of [[a, b, a[1], -1], [d, c, d[1], 1]] as [XY, XY, number, number][]) quadO(flat, [...p, z], [...q, z], [0, y, zr], [0, y, zr], [0, n, 0])
  }
  for (const [x, y] of [[-22, 40], [22, 40], [-7, 24], [7, 24], [-7, 5.6], [7, 5.6], [-22, -10], [22, -10]]) {
    const z = 20.3 - Math.abs(x) * 0.024
    if (D) box(flat, x - 1.5, y - 1.1, x + 1.5, y + 1.1, z - 0.3, z + 0.65)
  }

  // ---------------------------------------------------------------- the eight corner blocks and the east wing
  const corner = (x0: number, y0: number, x1: number, y1: number) => {
    const r = rect(x0, y0, x1, y1)
    block(brick, flat, r, 0, 9.95, 10.4, 0.35)
    belt(trim, r, 7.85, 8.45, 0.1)
    belt(trim, r, 8.45, 8.9, 0.45)
    if (D) belt(trim, r, 10.3, 10.46, 0.08, -0.36)
  }
  for (const e of [-1, 1]) {
    const y = YC + e * 27
    corner(-38.2, y - 5.2, -31.6, y + 5.2)
    corner(31.6, y - 5.2, 38, y + 5.2)
    for (const s of [-2.3, 2.3]) archWindow(win, trim, { o: [-38.2, y, 0], n: [-1, 0] }, s, 1.75, 2.8, 4.6, 6.35, D)
    corner(e * 25.8 - 4.2, -23.6, e * 25.8 + 4.2, YC - 34)
    corner(e * 25.8 - 4.2, YC + 34, e * 25.8 + 4.2, 53.5)
  }
  block(brick, flat, rect(31.6, -2.2, 45.5, 31.3), 0, 9.8, 10.4, 0.4)
  if (D) belt(trim, rect(31.6, -2.2, 45.5, 31.3), 10.3, 10.46, 0.08, -0.41)
  // the low link to the next building
  box(brick, 31.6, -8, 49.7, -3.4, 0, 6.1, flat)

  // ---------------------------------------------------------------- the Nixon Annex (p2)
  {
    const A: XY[] = [[-7.7, -46.7], [10.4, -46.7], [11.3, -23.6], [-6.1, -23.6]], f: Face = { o: [1.6, -46.7, 0], n: [0, -1] }
    block(brick, flat, A, 0, 10.9, 11.35, 0.4)
    box(brick, -5.2, -23.7, 11, -19, 0, 10.1, flat)
    belt(trim, A, 9.05, 9.5, 0.1)
    belt(trim, A, 9.5, 9.95, 0.5)
    if (D) { belt(trim, A, 11.25, 11.42, 0.08, -0.41); dentils(trim, A, 9.32, 9.5, 0.1, 0.28, 0.5, 0.25, [0, 1, 3]) }
    for (let k = 0; k < 4; k++) {
      const s = (k - 1.5) * 4
      archWindow(win, trim, f, s, 1.65, 1.0, 5.9, 8.55, D)
      panel(win, f, s, 1.6, 1.7, 3.45, 0.1)
      if (D) { slab(trim, f, s - 0.04, s + 0.04, 1.7, 3.45, 0.1, 0.14); slab(trim, f, s - 0.8, s + 0.8, 2.54, 2.62, 0.1, 0.14); slab(trim, f, s - 0.8, s + 0.8, 6.7, 6.78, 0.05, 0.1) }
    }
    const w: Face = { o: [0, WALL[0][1], 0], n: [0, -1] }
    panel(trim, w, 19.9, 2.4, 1, FRIEZE, 0.06)
    panel(win, w, 20, 1.5, 9.05, 9.85, 0.12)
  }

  // ---------------------------------------------------------------- terraces and steps
  const steps = D ? 6 : 3, W = 21.8
  for (let i = 0; i < steps; i++) box(pale, -39.9 - (i * 2.5) / steps, YC - W, -31.6, YC + W, 0, FLOOR - (i * 0.9) / steps)
  for (let i = 0; i < (D ? 5 : 3); i++) { const n = D ? 5 : 3; box(pale, -21.6, YC + 34, 21.6, 51.6 + (i * 2.2) / n, 0, 2.3 - (i * 1.3) / n) }
  for (const e of [-1, 1]) {
    const a = YC + e * W, b = YC + e * 31.4, y0 = Math.min(a, b), y1 = Math.max(a, b)
    box(pale, -41.3, y0, -38.2, y1, 0, 1.25)
    box(brick, -41.6, y0, -41.2, y1, 0, 1.9)
    box(trim, -41.7, y0 - 0.05, -41.1, y1 + 0.05, 1.9, 2.05)
  }

  const parts = [brick, trim, shingle, shade, win, teal]
  settle(parts, -1, -8, -0.6)
  return writeLod('ilm-trask-coliseum', 'Trask Coliseum', [
    { part: brick, material: finish('trask-brick', 0xad6a5c) },
    { part: trim, material: finish('trask-white', 0xeeebe4) },
    { part: shingle, material: finish('trask-shingle', 0xa3aba8) },
    { part: shade, material: finish('trask-shaded-brick', 0x7a4a42) },
    { part: win, material: PALETTE.window },
    { part: teal, material: finish('trask-teal', 0x45b5a5) },
  ], { bearing: 30, height: 19.7, replaces: ['way/965900458'] }, D)
}
if (import.meta.main) { await build(false); await build(true) }
