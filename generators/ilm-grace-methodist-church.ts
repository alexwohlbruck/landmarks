/**
 * Grace United Methodist Church, 401 Grace Street at North Fourth Street,
 * Wilmington, North Carolina (cornerstone 1950, dedicated 15 May 1955): a
 * neo-Gothic church in golden fieldstone with limestone dressings, a square
 * tower with one corner turret on Grace Street, and the tan-brick education
 * complex joined to its north-east corner.
 *
 * Frame: x east along Grace Street, y north, turned to bearing -5.7. Heights
 * in this file count from 15.6 m NAVD88, where the church's own ground is
 * about 0.8 (front) to 1.8 (east lawn). The map's terrain is lowest under the
 * north end of the gymnasium, 15.16 m, so LIFT raises everything above the
 * foot of the walls by 0.6 m: y = 0 of the GLB is 15.0 m NAVD88.
 *
 * IDENTITY: OSM has no building outline here, only the place-of-worship node
 * 357815053, so `replaces` is empty. The congregation is active under this
 * name in 2026 (gracedowntown.church). Dates from the cornerstone and the
 * roadside marker, both photographed below.
 *
 * MEASURED, USGS 3DEP lidar NC_HurFlo_NOAA_14_2020 (raw returns): the plan of
 * every block; tower parapet 21.1, roof deck 19.3, turret 23.4; nave ridge
 * 15.7 and eaves 10.4; transept ridge 13.5 and eaves 8.6; cross gable beside
 * the tower 12.4; tower wings 8.0; aisles 5.3; west porch 5.8; the education
 * blocks 6.5 to 10.8. The anchor is the lidar's own point moved 0.6 m east and
 * 0.9 m north, the shift between this lidar and the OSM outlines round it.
 * MEASURED from photos 1, 2 and 7 with cameras solved from the lidar corners:
 * the tower openings, string courses, porch, doors, window sizes and heights.
 *
 * PHOTOS (evidence), all Wikimedia Commons:
 * - Grace United Methodist Church - Wilmington, North Carolina 01.jpg to
 *   06.jpg, Farragutful, CC BY-SA 4.0 (01 from the south-east, 02 and 03 the
 *   front, 04 the 1950 stone, 05 the sign, 06 the marker)
 *   https://commons.wikimedia.org/wiki/File:Grace_United_Methodist_Church_-_Wilmington,_North_Carolina_01.jpg
 * - Grace United Methodist Church, Wilmington, NC IMG 4372.JPG, Billy Hathorn,
 *   CC BY-SA 3.0 (from the south-west)
 *   https://commons.wikimedia.org/wiki/File:Grace_United_Methodist_Church,_Wilmington,_NC_IMG_4372.JPG
 * - USGS NAIP orthophoto, public domain (roofs)
 *
 * ESTIMATED: the tower's north opening, copied from the other three; the
 * window rhythm along the education building's Grace Street wall, continued
 * from the one bay photo 01 shows; the reveal depths.
 * NOT PHOTOGRAPHED, left plain: the transept ends, the chancel, the north and
 * east sides of the education complex and its gymnasium.
 *
 * NIGHT: photos 02 and 07 show floodlights on the porch and wings aimed up at
 * the tower, so the tower is floodlit.
 *
 * The Gothic helpers are exported for ilm-fifth-avenue-methodist-church.
 */
import { Part, type V3 } from './mesh'
import { PALETTE, finish } from './palette'
import { type XY, type Face, south, north, west, east, at, plate, prism, rect, bar, box, offset } from './ilm-thalian-hall'
import { capRing } from './sea-tacoma-union-station'
import { writeLod } from './ilm-federal-courthouse'

// ================================================= Gothic helpers

/** Centre offset and radius of a pointed arch of half width r and rise h. */
const arc2 = (r: number, h: number) => { const k = (h * h - r * r) / (2 * r); return { k, R: r + k } }
/** Points of a pointed arch from its right foot over the apex to its left foot, grown outward by `g`. */
export function pointed(s: number, r: number, zs: number, zt: number, seg: number, g = 0): XY[] {
  const { k, R } = arc2(r, zt - zs), Q = R + g, a1 = Math.acos(Math.min(1, k / Q)), right: XY[] = []
  for (let i = 0; i <= seg; i++) { const a = (a1 * i) / seg; right.push([Q * Math.cos(a) - k, zs + Q * Math.sin(a)]) }
  right[seg][0] = 0
  return [...right.map(([x, z]): XY => [s + x, z]), ...right.slice(0, -1).reverse().map(([x, z]): XY => [s - x, z])]
}
/** A pointed window as one polygon: half width r, sill z0, springing zs, apex zt. */
export const lancet = (s: number, r: number, z0: number, zs: number, zt: number, seg = 4): XY[] => [[s - r, z0], [s + r, z0], ...pointed(s, r, zs, zt, seg)]
/** A moulding round a pointed opening, `w` wide, down its jambs to z0. */
export function surround(p: Part, f: Face, s: number, r: number, z0: number, zs: number, zt: number, w: number, d1: number, seg = 4, d0 = 0) {
  const legs = (g: number): XY[] => [[s + r + g, z0], ...pointed(s, r, zs, zt, seg, g), [s - r - g, z0]]
  const inn = legs(0), out = legs(w)
  for (let i = 0; i + 1 < inn.length; i++) {
    const [a, b, c, e] = [inn[i], out[i], out[i + 1], inn[i + 1]]
    plate(p, f, [a, b, c, e], d1)
    p.quad(at(f, b[0], b[1], d0), at(f, c[0], c[1], d0), at(f, c[0], c[1], d1), at(f, b[0], b[1], d1))
    p.quad(at(f, e[0], e[1], d0), at(f, a[0], a[1], d0), at(f, a[0], a[1], d1), at(f, e[0], e[1], d1))
  }
}
/** Y tracery: a mullion to the springing and its fork, inside a pointed window. */
export function yTracery(p: Part, f: Face, s: number, r: number, z0: number, zs: number, zt: number, b: number, d: number) {
  bar(p, f, s - b / 2, s + b / 2, z0, zs, d, 0.04)
  const top = zs + (zt - zs) * 0.62, x = r * 0.55
  for (const q of [-1, 1]) {
    const poly: XY[] = [[s - b / 2, zs], [s + b / 2, zs], [s + q * x + b / 2, top], [s + q * x - b / 2, top]]
    plate(p, f, poly, d)
  }
}
/** Extrude a convex section (v across, z up; counter-clockwise seen from +u) along u, turned to run along x or y. */
export function extr(p: Part, axis: 'x' | 'y', c: number, sec: XY[], u0: number, u1: number, ends = true) {
  const P = (u: number, q: XY): V3 => (axis === 'x' ? [u, c + q[0], q[1]] : [c - q[0], u, q[1]])
  sec.forEach((a, i) => {
    const b = sec[(i + 1) % sec.length]
    if (a[1] === 0 && b[1] === 0) return
    p.quad(P(u1, a), P(u0, a), P(u0, b), P(u1, b))
  })
  if (!ends) return
  p.cap(sec.map((q) => P(u1, q)), true)
  p.cap(sec.map((q) => P(u0, q)), false)
}
/** The two sloping slabs of a gabled roof, `t` thick, their outer top edges at half width hw and height ze. */
export function slopes(p: Part, axis: 'x' | 'y', c: number, hw: number, ze: number, zr: number, t: number, u0: number, u1: number) {
  extr(p, axis, c, [[0, zr - t], [hw, ze - t], [hw, ze], [0, zr]], u0, u1)
  extr(p, axis, c, [[-hw, ze - t], [0, zr - t], [0, zr], [-hw, ze]], u0, u1)
}
/** A gabled block: walls, a roof over its eaves, and a coped parapet on the ends listed in `coped` (0 and 1). */
export function gabled(wall: Part, roof: Part, cope: Part, axis: 'x' | 'y', c: number, hw: number, ze: number, zr: number, u0: number, u1: number, coped: number[], o = { eave: 0.3, up: 0.35, w: 0.45 }) {
  const k = (zr - ze) / hw, sec = (d: number): XY[] => [[-hw, 0], [hw, 0], [hw, ze + d], [0, zr + d], [-hw, ze + d]]
  extr(wall, axis, c, sec(-0.05), u0, u1)
  slopes(roof, axis, c, hw + o.eave, ze - o.eave * k, zr, 0.22, u0 + 0.01, u1 - 0.01)
  for (const e of coped) {
    const a = e ? u1 - o.w : u0 - 0.05, b = e ? u1 + 0.05 : u0 + o.w
    extr(wall, axis, c, [[-hw - 0.05, ze - 0.8], [hw + 0.05, ze - 0.8], [hw + 0.05, ze + o.up], [0, zr + o.up], [-hw - 0.05, ze + o.up]], a, b)
    slopes(cope, axis, c, hw + 0.2, ze + o.up + 0.18 - 0.2 * k, zr + o.up + 0.18, 0.2, a - 0.08, b + 0.08)
  }
}
/** A buttress on a face: a shaft with a sloping weathered cap. */
export function buttress(p: Part, cap: Part, f: Face, s: number, w: number, z0: number, z1: number, d: number, h = 0.8) {
  bar(p, f, s - w / 2, s + w / 2, z0, z1, d)
  const a = s - w / 2, b = s + w / 2
  cap.quad(at(f, a, z1, d + 0.04), at(f, b, z1, d + 0.04), at(f, b, z1 + h, 0), at(f, a, z1 + h, 0))
  cap.tri(at(f, a, z1, d + 0.04), at(f, a, z1 + h, 0), at(f, a, z1, 0))
  cap.tri(at(f, b, z1, 0), at(f, b, z1 + h, 0), at(f, b, z1, d + 0.04))
}
/** A wall panel s0..s1, z0..z1 with a pointed opening cut through it. */
export function pierced(p: Part, f: Face, s0: number, s1: number, z0: number, z1: number, s: number, r: number, zs: number, zt: number, seg: number, d: number) {
  plate(p, f, rect(s0, s - r, z0, z1), d)
  plate(p, f, rect(s + r, s1, z0, z1), d)
  const pts = pointed(s, r, zs, zt, seg)
  for (let i = 0; i + 1 < pts.length; i++) { const a = pts[i], b = pts[i + 1]; plate(p, f, [a, [a[0], z1], [b[0], z1], b], d) }
}
/** A bar on a face that is seen from behind too, such as a parapet. */
export function solid(p: Part, f: Face, s0: number, s1: number, z0: number, z1: number, d1: number, d0: number) {
  bar(p, f, s0, s1, z0, z1, d1, d0)
  p.quad(at(f, s1, z0, d0), at(f, s0, z0, d0), at(f, s0, z1, d0), at(f, s1, z1, d0))
}
/** A flat-roofed block over a counter-clockwise outline, with a parapet and a pale coping. */
export function flatRing(wall: Part, roof: Part, ring: XY[], zr: number, zp: number, w = 0.4, z0 = 0) {
  const O = offset(ring, 0.08, true), I = offset(ring, -w, true), v = (q: XY, z: number): V3 => [q[0], q[1], z]
  ring.forEach((a, i) => {
    const j = (i + 1) % ring.length, b = ring[j]
    wall.quad(v(a, z0), v(b, z0), v(b, zp - 0.2), v(a, zp - 0.2))
    wall.quad(v(I[j], zr), v(I[i], zr), v(I[i], zp), v(I[j], zp))
    roof.quad(v(O[i], zp - 0.22), v(O[j], zp - 0.22), v(O[j], zp), v(O[i], zp))
    roof.quad(v(O[i], zp), v(O[j], zp), v(I[j], zp), v(I[i], zp))
    roof.quad(v(a, zp - 0.22), v(b, zp - 0.22), v(O[j], zp - 0.22), v(O[i], zp - 0.22))
  })
  capRing(roof, I, zr)
}
export const flat = (wall: Part, roof: Part, x0: number, x1: number, y0: number, y1: number, zr: number, zp: number, w = 0.4) =>
  flatRing(wall, roof, [[x0, y0], [x1, y0], [x1, y1], [x0, y1]], zr, zp, w)

// ================================================= the church

const NC = -0.75, NHW = 5.25, NE = 10.4, NR = 15.7 // nave centre, half width, eaves, ridge
const TX0 = -4.6, TX1 = 3.3, TY0 = -11.0, TY1 = -4.2, TC = -0.65, TCY = -7.6 // tower
const LIFT = 0.6 // see the header
const DECK = 19.3, PAR = 21.1, STEP = 14.9, SILL = 8.8

export function build(D: boolean) {
  const stone = new Part(), lime = new Part(), slate = new Part(), brick = new Part(), win = new Part(), door = new Part()
  const seg = D ? 6 : 4

  // --- nave and chancel under one roof, transepts, the small cross gable by the tower
  gabled(stone, slate, lime, 'y', NC, NHW, NE, NR, -4.2, 25.9, [1])
  gabled(stone, slate, lime, 'x', 13.2, 4.35, 8.5, 13.5, -10.9, 9.6, [0, 1])
  gabled(stone, slate, lime, 'x', -5.3, 2.0, 10.3, 12.35, -5.95, 4.75, [0, 1], { eave: 0.15, up: 0.2, w: 0.45 })
  flat(stone, lime, -9.5, -5.9, 17.4, 23.0, 5.0, 5.4) // west sacristy
  // aisles
  flat(stone, lime, -7.6, -5.8, -4.6, 9.0, 5.0, 5.35)
  flat(stone, lime, 4.3, 6.3, -6.9, 9.0, 5.0, 5.35)
  const eN = east(4.5, 0), wN = west(-6.0, 0), eA = east(6.3, 0), wA = west(-7.6, 0)
  for (const [n, a, q, z0] of [[eN, eA, 1, 2.5], [wN, wA, -1, 2.4]] as [Face, Face, number, number][]) {
    for (const y of [-0.1, 3.5, 7.1]) {
      const s = y * q
      // a pair of pointed lights in one pale frame
      bar(lime, n, s - 1.05, s + 1.05, 5.5, 9.45, 0.06)
      for (const e of [-0.52, 0.52]) {
        plate(win, n, lancet(s + e, 0.4, 5.75, 8.2, 9.2, seg), 0.1)
        if (D) { bar(lime, n, s + e - 0.4, s + e + 0.4, 6.95, 7.05, 0.14, 0.1); yTracery(lime, n, s + e, 0.4, 8.1, 8.2, 9.2, 0.07, 0.13) }
      }
      if (D) bar(lime, a, s - 0.85, s + 0.85, z0 - 0.15, z0 + 1.35, 0.06)
      plate(win, a, rect(s - 0.7, s + 0.7, z0, z0 + 1.2), 0.1)
      if (D) bar(lime, a, s - 0.05, s + 0.05, z0, z0 + 1.2, 0.14, 0.1)
    }
    for (const y of [-2.0, 1.7, 5.3]) buttress(stone, lime, n, y * q, 0.85, 5.3, 8.9, 0.35, 0.6)
    bar(lime, a, q > 0 ? -6.9 : -9.0, q > 0 ? 9.0 : 4.6, 4.0, 4.2, 0.1)
  }
  // the east side door, at the lawn
  bar(lime, eA, -6.75, -4.85, 1.4, 3.75, 0.05)
  plate(door, eA, rect(-6.55, -5.05, 1.5, 3.55), 0.09)
  // slit beside the cross gable
  if (D) for (const f of [east(4.8, 0), west(-6.0, 0)]) plate(win, f, rect(f.n[0] > 0 ? -4.6 : 3.9, f.n[0] > 0 ? -3.9 : 4.6, 5.9, 7.5), 0.06)
  for (const f of [east(4.8, 0), west(-6.0, 0)]) { const c = f.n[0] > 0 ? -5.3 : 5.3; bar(lime, f, c - 2.0, c + 2.0, 9.55, 9.75, 0.1) }

  // --- the wings either side of the tower
  for (const [x0, x1] of [[-7.6, TX0 + 0.1], [TX1 - 0.1, 6.5]] as const) {
    flat(stone, lime, x0, x1, -10.8, -6.8, 7.55, 8.0)
    const out = x0 < -5 ? west(x0, 0) : east(x1, 0)
    for (const [z, h] of [[6.3, 0.2], [1.45, 0.25]]) {
      bar(lime, south(0, -10.8), x0 - 0.1, x1 + 0.1, z, z + h, 0.12)
      bar(lime, out, out.n[0] > 0 ? -10.9 : 6.8, out.n[0] > 0 ? -6.8 : 10.9, z, z + h, 0.12)
    }
  }
  bar(lime, west(-7.6, 0), 8.75, 9.85, 3.55, 6.3, 0.05)
  plate(win, west(-7.6, 0), rect(8.95, 9.65, 3.75, 6.3), 0.09)

  // --- the west porch on Fourth Street
  flat(stone, lime, -9.2, -7.5, -8.2, -4.4, 5.4, 5.8)
  const wp = west(-9.2, 0)
  bar(lime, wp, 4.35, 8.25, 4.35, 4.55, 0.1)
  bar(lime, wp, 5.1, 7.5, 1.3, 4.4, 0.12)
  plate(slate, wp, lancet(6.3, 0.8, 1.5, 3.2, 4.0, seg), 0.16)
  if (D) surround(lime, wp, 6.3, 0.8, 1.5, 3.2, 4.0, 0.18, 0.24, seg, 0.12)
  box(lime, -11.4, -9.2, -7.5, -5.1, 0, 1.45)
  for (const y of [-8.0, -5.0]) box(stone, -11.7, -9.2, y, y + 0.45, 0, 2.0, 'bt'), box(lime, -11.78, -9.15, y - 0.07, y + 0.52, 2.0, 2.2, '')

  // --- the tower: a solid base, then four corner piers round recessed stone panels
  box(stone, TX0, TX1, TY0, TY1, 0, SILL)
  const cx0 = TC - 1.15, cx1 = TC + 1.15, cy0 = TCY - 1.15, cy1 = TCY + 1.15, R = 0.5
  box(stone, TX0 + R + 0.3, TX1 - R - 0.3, TY0 + R + 0.1, TY1 - R, SILL, DECK, 'bt', lime)
  lime.quad([TX0 + 0.5, TY0 + 0.4, DECK], [TX1 - 0.5, TY0 + 0.4, DECK], [TX1 - 0.5, TY1 - 0.3, DECK], [TX0 + 0.5, TY1 - 0.3, DECK])
  const u = { x0: TX0 + 0.28, x1: TX1 - 0.28, y0: TY0, y1: TY1 }
  for (const [ux, vx] of [[u.x0, cx0], [cx1, u.x1]]) for (const [uy, vy] of [[u.y0, cy0], [cy1, u.y1]]) {
    const se = vx === u.x1 && uy === TY0
    if (!se) box(stone, ux, vx, uy, vy, SILL, DECK, 'b')
    else {
      // the south-east pier loses its corner as it rises into the turret
      box(stone, ux, vx, uy, vy, SILL, 16.3, 'b')
      const c = 0.62, ring = (z: number): V3[] => [[ux, uy, z], [vx - c, uy, z], [vx, uy + c, z], [vx, vy, z], [ux, vy, z]]
      stone.loft([ring(16.3), ring(DECK)])
      stone.cap(ring(DECK), true)
      lime.tri([vx - c, uy, 16.32], [vx, uy, 16.32], [vx, uy + c, 16.32])
      lime.tri([vx - c, uy, 16.3], [vx + 0.02, uy - 0.02, 16.3], [vx - c * 0.5, uy + c * 0.5, 17.5])
      lime.tri([vx + 0.02, uy - 0.02, 16.3], [vx, uy + c, 16.3], [vx - c * 0.5, uy + c * 0.5, 17.5])
    }
  }
  // narrow buttresses on the flanks at the front corners, with weathered offsets
  for (const [f, s] of [[east(u.x1, 0), TY0 + 0.6], [west(u.x0, 0), -TY0 - 0.6]] as [Face, number][]) buttress(stone, lime, f, s, 1.2, SILL, STEP, 0.28, 0.9)
  const faces: [Face, number, number, number][] = [
    [south(0, u.y0), TC, u.x0, u.x1], [north(0, u.y1), -TC, -u.x1, -u.x0],
    [east(u.x1, 0), TCY, u.y0, u.y1], [west(u.x0, 0), -TCY, -u.y1, -u.y0],
  ]
  faces.forEach(([f, c, s0, s1], i) => {
    // parapet: two stone lengths and the limestone panel between them; the south-east corner is cut for the turret
    const a = f.n[1] < 0 ? s1 - 0.62 : s1, b = i === 2 ? s0 + 0.62 : s0
    for (const [p0, p1] of [[b, c - 1.15], [c + 1.15, a]]) {
      solid(stone, f, p0, p1, DECK, PAR - 0.2, 0, -0.45)
      solid(lime, f, p0, p1, PAR - 0.2, PAR, 0.08, -0.5)
      bar(lime, f, p0, p1, 19.9, 20.1, 0.12)
    }
    const g: Face = { ...f, o: [f.o[0] - f.n[0] * 0.38, f.o[1] - f.n[1] * 0.38] }
    const z0 = i === 1 ? 14.2 : SILL + 0.05 // the nave roof covers the foot of the north opening
    solid(lime, g, c - 1.15, c + 1.15, z0, PAR - 0.15, 0, -0.35)
    const lz = i === 1 ? 14.9 : 9.6
    plate(slate, g, lancet(c, 0.76, lz, 15.7, 17.4, seg), 0.05)
    surround(lime, g, c, 0.76, z0, 15.7, 17.4, 0.3, 0.24, seg)
    // louvres, the mullion and the fork of the tracery
    const n = D ? 9 : 5, h = (15.4 - 9.7) / n
    for (let j = 0; j < n; j++) { const z = 9.7 + j * h; if (z < lz) continue; bar(lime, g, c - 0.76, c + 0.76, z, z + h * 0.6, 0.1, 0.05) }
    yTracery(lime, g, c, 0.76, lz, 15.7, 17.4, 0.18, 0.18)
    // four ribs up the panel over the arch
    for (const e of D ? [-0.98, -0.34, 0.34, 0.98] : [-0.95, 0, 0.95]) bar(lime, g, c + e - 0.09, c + e + 0.09, 18.2, PAR - 0.4, 0.2)
    if (z0 < 10) lime.quad(at(f, c - 1.15, SILL - 0.1, 0.12), at(f, c + 1.15, SILL - 0.1, 0.12), at(g, c + 1.15, 9.5, 0.02), at(g, c - 1.15, 9.5, 0.02))
  })
  // the octagonal turret on the south-east corner
  const oct = (r: number, z: number): V3[] => Array.from({ length: 8 }, (_, i): V3 => { const a = Math.PI / 8 + (i * Math.PI) / 4; return [u.x1 - 1.05 + r * Math.cos(a), u.y0 + 1.05 + r * Math.sin(a), z] })
  const ro = 1.05 / Math.cos(Math.PI / 8)
  stone.loft([oct(ro, DECK - 0.6), oct(ro, 23.1)])
  for (const [z, h, e] of [[19.9, 0.2, 0.1], [22.3, 0.2, 0.1], [23.1, 0.2, 0.08]]) { lime.loft([oct(ro + e, z), oct(ro + e, z + h)]); lime.cap(oct(ro + e, z + h), true); lime.cap(oct(ro + e, z), false) }

  // --- the porch: a deep pointed arch in limestone under a pierced parapet
  const pf = south(0, -12.0), PX0 = -3.3, PX1 = 2.0
  for (const [a, b] of [[PX0, TC - 1.35], [TC + 1.35, PX1]]) box(stone, a, b, -12.0, TY0, 0, 6.0, 'bn')
  box(stone, PX0, PX1, -12.0, TY0, 4.95, 6.0, 'n')
  box(lime, PX0 - 0.1, PX1 + 0.1, -12.12, TY0, 6.0, 6.3, 'n')
  const lf = south(0, -12.18)
  pierced(lime, lf, -2.95, 1.65, 0.6, 6.3, TC, 1.3, 3.0, 4.75, seg, 0)
  for (const s of [-2.95, 1.65]) box(lime, s - 0.03, s + 0.03, -12.2, -12.0, 0, 6.3, 'n')
  surround(lime, lf, TC, 1.3, 0.6, 3.0, 4.75, 0.02, 0.01, seg, -1.25) // the reveal
  surround(lime, lf, TC, 1.42, 0.9, 3.0, 4.95, 0.34, 0.16, seg)
  // back of the porch: limestone, doors, the cross over them
  const bf = south(0, TY0)
  plate(stone, bf, rect(TC - 1.35, TC + 1.35, 0.6, 4.95), 0.03)
  bar(lime, bf, TC - 1.2, TC + 1.2, 0.6, 3.15, 0.05)
  plate(door, bf, rect(TC - 0.98, TC + 0.98, 0.9, 3.0), 0.07)
  bar(lime, bf, TC - 0.09, TC + 0.09, 3.15, 4.35, 0.15); bar(lime, bf, TC - 0.38, TC + 0.38, 3.85, 4.02, 0.15)
  if (D) {
    bar(slate, bf, TC - 0.025, TC + 0.025, 0.9, 3.0, 0.1, 0.07)
    for (const e of [-0.48, 0.48]) for (const z of [1.3, 1.85, 2.4]) plate(win, bf, rect(TC + e - 0.15, TC + e + 0.15, z, z + 0.3), 0.1)
  }
  box(lime, TC - 1.3, TC + 1.3, -12.2, TY0, 0, 0.9, 'bn')
  box(lime, TC - 1.75, TC + 1.75, -12.55, -12.18, 0, 0.72, 'bn')
  if (D) box(lime, TC - 1.95, TC + 1.95, -12.85, -12.5, 0, 0.52, 'bn')
  // the raised parapet with its five openings, and a pilaster at each side
  box(lime, -2.5, 1.2, -12.2, -11.6, 6.3, 7.55, 'b')
  bar(lime, lf, -2.55, 1.25, 7.35, 7.6, 0.12)
  for (let i = 0; i < 5; i++) plate(slate, lf, rect(-2.3 + i * 0.68, -2.3 + i * 0.68 + 0.5, 6.6, 7.2), 0.05)
  for (const s of [-2.75, 1.45]) {
    bar(lime, lf, s - 0.29, s + 0.29, 0.6, 7.15, 0.22, -0.4)
    if (D) { bar(slate, lf, s - 0.08, s + 0.08, 3.2, 6.7, 0.23, 0.2); bar(lime, lf, s - 0.36, s + 0.36, 7.0, 7.3, 0.3, -0.42) }
  }
  if (D) for (const s of [-2.0, -1.35, 0.05, 0.7]) bar(lime, lf, s - 0.07, s + 0.07, 5.3, 6.0, 0.08)
  for (const s of [PX0 + 0.15, PX1 - 0.15]) buttress(stone, lime, pf, s, 0.6, 0, 4.4, 0.25, 0.8)

  // --- the education complex: tan brick, flat pale roofs
  // The link behind the church, its stepped middle and the entrance block are one roof.
  flatRing(brick, lime, [[4.6, 17.7], [9.1, 17.7], [9.1, 22.7], [14.3, 22.7], [14.3, 26.1], [23.2, 26.1], [23.2, 28.5], [26.6, 31.6], [18.3, 39.6], [14.6, 39.0], [14.6, 49.4], [-3.2, 49.4], [-3.2, 39.5], [1.2, 39.5], [1.2, 36.2], [3.4, 36.2], [3.4, 33.6], [8.9, 33.6], [8.9, 26.1], [4.6, 26.1]], 10.55, 11.0)
  flat(brick, lime, 14.35, 37.0, 9.0, 26.05, 10.5, 11.1)
  flatRing(brick, lime, [[14.3, 1.1], [45.0, 1.1], [45.0, -9.2], [57.3, -9.2], [57.3, 13.6], [37.0, 13.6], [37.0, 9.0], [14.3, 9.0]], 10.1, 10.45)
  flat(brick, lime, 43.0, 56.5, 13.6, 18.8, 6.3, 6.6)
  flat(brick, lime, 9.1, 14.4, 14.8, 22.7, 6.0, 6.4)
  flat(brick, lime, -6.3, 15.4, 49.4, 81.0, 9.0, 10.0)
  flat(brick, lime, -10.8, -6.3, 50.0, 80.0, 6.3, 6.6)
  {
    // the gabled entrance turned 45 degrees behind the complex
    const c: XY = [25.0, 38.0], k = Math.SQRT1_2, P = (a: number, b: number, z: number): V3 => [c[0] + (a - b) * k, c[1] + (a + b) * k, z]
    const s = [-5.5, 5.0], w = 3.0, ze = 6.2, zr = 7.9
    brick.quad(P(s[0], -w, 0), P(s[1], -w, 0), P(s[1], -w, ze), P(s[0], -w, ze))
    brick.quad(P(s[1], w, 0), P(s[0], w, 0), P(s[0], w, ze), P(s[1], w, ze))
    for (const e of [0, 1]) brick.cap([P(s[e], -w, 0), P(s[e], w, 0), P(s[e], w, ze), P(s[e], 0, zr), P(s[e], -w, ze)], e === 1)
    lime.quad(P(s[0], -w, ze), P(s[1], -w, ze), P(s[1], 0, zr), P(s[0], 0, zr))
    lime.quad(P(s[1], w, ze), P(s[0], w, ze), P(s[0], 0, zr), P(s[1], 0, zr))
  }
  const es = south(0, 1.1)
  bar(lime, es, 14.3, 45.0, 9.0, 9.2, 0.1)
  for (let i = 0; i < 9; i++) {
    const s = 16.2 + i * 3.35
    for (const [z, h] of [[7.2, 1.65], [3.6, 1.75]]) {
      bar(lime, es, s - 0.72, s + 0.72, z - 0.15, z + h + 0.12, 0.06)
      plate(win, es, rect(s - 0.55, s + 0.55, z, z + h), 0.1)
      if (D) { bar(lime, es, s - 0.55, s + 0.55, z + h * 0.45, z + h * 0.45 + 0.08, 0.14, 0.1); bar(lime, es, s - 0.04, s + 0.04, z, z + h, 0.14, 0.1) }
    }
  }

  // glTF y is up; the feet of the walls stay on y = 0
  for (const p of [stone, lime, slate, brick, win, door]) for (let i = 1; i < p.pos.length; i += 3) if (p.pos[i] > 0) p.pos[i] += LIFT
  const tower = (p: V3) => p[0] > TX0 - 0.7 && p[0] < TX1 + 0.3 && p[1] > TY0 - 1 && p[1] < TY1 + 0.2 && p[2] > SILL + LIFT - 0.05
  const floodlight = (p: V3, n: V3) => (tower(p) && n[2] < 0.6 ? 0.6 : 0)
  return [
    { part: stone, material: { ...finish('grace-fieldstone', 0xccb592), floodlight } },
    { part: lime, material: { ...finish('grace-limestone', 0xe9e0cc), floodlight } },
    { part: slate, material: finish('grace-slate', 0x8b9496) },
    { part: brick, material: finish('grace-brick', 0xd2b591) },
    { part: win, material: PALETTE.window },
    { part: door, material: finish('grace-doors', 0x7d5348) },
  ]
}

if (import.meta.main) for (const D of [false, true]) await writeLod('ilm-grace-methodist-church', 'Grace United Methodist Church', build(D), { bearing: -5.7, height: 23.9, replaces: [] }, D)
