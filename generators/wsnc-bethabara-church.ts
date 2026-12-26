/**
 * Bethabara Moravian Church, the 1788 Gemeinhaus of Historic Bethabara Park,
 * 2147 Bethabara Road, Winston-Salem: procedural, CC0-1.0.
 * bun generators/wsnc-bethabara-church.ts  (writes the low and detail GLBs)
 *
 * The chapel (Saal) and the minister's house under one line of roofs, with a
 * white cupola where they meet. Friedrich Wilhelm von Marschall, 1788
 * (Wikipedia, "Bethabara Moravian Church"; National Register 71000586).
 *
 * OSM: way/1181501992, an unnamed outline. It is this building: its size,
 * the lidar, the orthophoto and the GNIS "Bethabara Church" node beside it
 * agree. way/340912334, which carries the name in OSM, is the congregation's
 * present church at 2100 Bethabara Road, and way/340915011 is the ruins.
 *
 * Map frame: x along the ridge to the south-east, y north-east to the road,
 * z up, metres. Origin: the outline's centroid (-80.296992, 36.154922),
 * bearing 43.8, the outline's axis. Elevation 0.
 *
 * Measured: USGS_LPC_NC_Phase4_Forsyth_2017_LAS_2019 (flown 2017), read in
 * this frame from the raw points. Z() takes lidar metres above 238.14 m and
 * subtracts B = 3.45, the lowest ground at the walls (the west corner); the
 * road side stands about 0.6 m higher. House ridge 12.65, chapel ridge 13.4,
 * eaves 8.0 and 8.7, chimneys 14.05 and 14.2, cupola eave 16.7, vane 21.7.
 * The walls follow the lidar, which sits about 1 m south-east of the OSM
 * outline (traced by Microsoft) and 0.3 m south-west of it.
 * Doors, windows, shutters, plinth and gables: cameras fitted to photos a, c
 * and d against the lidar's ridges, eaves and chimneys, good to about 0.2 m.
 * The cupola's profile and its square plan with narrow cut corners: photos
 * a, b and c, scaled to the lidar's eave and vane.
 *
 * Photos (evidence, all https://commons.wikimedia.org/wiki/File:...):
 *  a Bethabara_Moravian_Church.JPG, Jelliclegerbils, CC BY-SA 3.0: from the east
 *  b Steeple_of_Bethabara_Moravian_Church.JPG, Jelliclegerbils, CC BY-SA 3.0
 *  c Winston-Salem_-_Bethabara_03.jpg, P. Hughes, CC BY 4.0: from the west
 *  d Winston-Salem_-_Bethabara_05.jpg, P. Hughes, CC BY 4.0: the house gable
 *  e Winston-Salem_-_Bethabara_06.jpg, P. Hughes, CC BY 4.0: from the south
 *  f Bethabara_Historic_Park-1.jpg, David Bjorgen, CC BY-SA 3.0: from the west
 * Plan and roofs: NC OneMap state orthophotos (terms: free and unrestricted
 * use) and USGS NAIP (public domain). Look-only: none.
 *
 * Estimated: the foot of the house gable and the lean-to's lower walls, which
 * a board fence hides, and the depth of the door and window recesses.
 * Left out: the board fence round the yard, the stone ruins, gravestone and
 * barrel, the lettering on the plaque, gutters, lightning cable. The shutters
 * and downpipes share the brick's red, and the vane and ball the stucco's
 * ochre, to stay within six materials.
 * Night: windows only; no photo shows floodlighting.
 */
import { Part, type V3 } from './mesh'
import { PALETTE, finish } from './palette'
import { type XY, type Face, flatShape, extrudeShape, arc, lathe } from './sea-tacoma-union-station'
import { box, quadO } from './nash-tennessee-state-capitol'
import { prismX } from './ral-holy-name-of-jesus-cathedral'
import { solid, bar, sash, writePair } from './wsnc-home-moravian-church'

const B = 3.45 // lidar metres (above 238.14) of the model's y = 0
const Z = (l: number) => l - B
const YC = -0.32
const YS = -5.55, YN = 4.9 // the long walls
const XW = -10.45, XM = 0.75, XE = 12.4 // house gable, the step, chapel gable
const REC = 0.34 // depth of the recesses in the long walls

/** A segmental or round head from (s - w/2, zs) over a rise to (s + w/2, zs). */
function head(s: number, w: number, zs: number, rise: number, n: number): XY[] {
  const h = w / 2, R = (h * h + rise * rise) / (2 * rise), a = Math.asin(Math.min(1, h / R)) * 180 / Math.PI
  return arc(s, zs + rise - R, R, 90 + a, 90 - a, n)
}
type Open = { s: number; w: number; zb: number; zs: number; rise: number }
/** The outer skin of a wall, `REC` thick, with real arched recesses through it. */
function skin(p: Part, f: Face, s0: number, s1: number, z1: number, opens: Open[], n: number) {
  let s = s0
  for (const o of [...opens].sort((a, b) => a.s - b.s)) {
    const l = o.s - o.w / 2, r = o.s + o.w / 2
    solid(p, f, bar(s, 0, l, z1), -REC, 0)
    solid(p, f, bar(l, 0, r, o.zb), -REC, 0)
    solid(p, f, [...head(o.s, o.w, o.zs, o.rise, n), [r, z1], [l, z1]], -REC, 0)
    s = r
  }
  solid(p, f, bar(s, 0, s1, z1), -REC, 0)
}

function build(detail: boolean) {
  const stucco = new Part(), brick = new Part(), stone = new Part(), roof = new Part(), trim = new Part(), win = new Part()
  const n = detail ? 10 : 6
  const north: Face = { o: [0, YN, 0], n: [0, 1] } // s runs to -x
  const south: Face = { o: [0, YS, 0], n: [0, -1] } // s runs to +x
  const west: Face = { o: [XW, 0, 0], n: [-1, 0] } // s runs to -y
  const east: Face = { o: [XE, 0, 0], n: [1, 0] } // s runs to +y
  const back = (f: Face): Face => ({ o: [f.o[0], f.o[1] - f.n[1] * REC, 0], n: f.n })

  // ============================================================ roofs, kicked out at the eaves
  const section = (ridge: number, knee: number, zk: number, eave: number, ze: number): XY[] => {
    const t = 0.2
    return [[YC - eave, ze], [YC - knee, zk], [YC, ridge], [YC + knee, zk], [YC + eave, ze], [YC + eave, ze - t], [YC + knee, zk - t], [YC, ridge - t], [YC - knee, zk - t], [YC - eave, ze - t]]
  }
  prismX(roof, -10.85, XM, section(Z(12.65), 5.0, Z(8.33), 5.62, Z(8.0)))
  prismX(roof, 0.55, 12.75, section(Z(13.4), 5.1, Z(9.07), 5.75, Z(8.72)))

  // ============================================================ walls
  const inS = YS + REC, inN = YN - REC
  prismX(stucco, XW, XM, [[inS, 0], [inN, 0], [inN, Z(8.0)], [YC + 4.4, Z(8.6)], [YC, Z(12.4)], [YC - 4.4, Z(8.6)], [inS, Z(8.0)]])
  prismX(stucco, XM - 0.1, XE, [[inS, 0], [inN, 0], [inN, Z(8.8)], [YC + 4.5, Z(9.32)], [YC, Z(13.15)], [YC - 4.5, Z(9.32)], [inS, Z(8.8)]])

  // openings: [x, kind]
  const houseWin = (s: number): Open => ({ s, w: 1.02, zb: Z(5.32), zs: Z(6.98), rise: 0.36 })
  const tallDoor = (s: number, zb: number, top: number): Open => ({ s, w: 1.08, zb: Z(zb), zs: Z(top - 0.5), rise: 0.5 })
  const lowDoor = (s: number): Open => ({ s, w: 1.12, zb: Z(4.55), zs: Z(6.82), rise: 0.3 })
  const hN = [-0.12, -2.65, -5.78, -8.42].map((x) => houseWin(-x)), dN = [lowDoor(-8.2), tallDoor(-3.0, 4.55, 7.72)]
  const hS = [-3.8, -0.63].map(houseWin), dS = [tallDoor(-7.5, 4.7, 7.5), tallDoor(3.25, 4.7, 7.62)]
  const split = (f: Face, sgn: number, list: Open[]) => {
    const house = list.filter((o) => o.s * sgn < XM), chapel = list.filter((o) => o.s * sgn > XM)
    const H: XY = sgn > 0 ? [XW, XM] : [-XM, -XW], C: XY = sgn > 0 ? [XM, XE] : [-XE, -XM]
    skin(stucco, f, H[0], H[1], Z(7.95), house, n)
    skin(stucco, f, C[0], C[1], Z(8.75), chapel, n)
  }
  split(north, -1, [...hN, ...dN]); split(south, 1, [...hS, ...dS])

  const door = (f: Face, o: Open, head: number, lights: boolean) => {
    const g = back(f), h = o.w / 2 - 0.02
    extrudeShape(trim, g, bar(o.s - h, o.zb, o.s + h, Z(head)), 0, 0.08)
    if (lights) flatShape(win, g, bar(o.s - h + 0.16, Z(head) - 0.46, o.s + h - 0.16, Z(head) - 0.14), 0.1)
    if (!detail) return
    // the frame stands forward of the leaf; two panels
    for (const k of [-1, 1]) extrudeShape(trim, g, bar(o.s + k * h - (k > 0 ? 0.13 : 0), o.zb, o.s + k * h + (k < 0 ? 0.13 : 0), Z(head)), 0.08, 0.14)
    extrudeShape(trim, g, bar(o.s - h, Z(head) - 0.12, o.s + h, Z(head)), 0.08, 0.15)
    if (lights) { extrudeShape(trim, g, bar(o.s - h, Z(head) - 0.56, o.s + h, Z(head) - 0.48), 0.08, 0.13); flatShape(trim, g, bar(o.s - 0.03, Z(head) - 0.46, o.s + 0.03, Z(head) - 0.14), 0.12) }
    const zt = Z(head) - (lights ? 0.68 : 0.3), zm = o.zb + (zt - o.zb) * 0.42
    for (const [a, b] of [[o.zb + 0.2, zm - 0.07], [zm + 0.07, zt]]) extrudeShape(trim, g, bar(o.s - h + 0.24, a, o.s + h - 0.24, b), 0.08, 0.105)
  }
  door(north, dN[0], 6.8, false); door(north, dN[1], 7.1, true); door(south, dS[0], 7.05, true); door(south, dS[1], 7.05, true)
  for (const o of hN) sash(trim, win, back(north), o.s, 0.78, Z(5.42), Z(6.95), detail)
  for (const o of hS) sash(trim, win, back(south), o.s, 0.78, Z(5.42), Z(6.95), detail)
  for (const x of [10.2, 6.0]) sash(trim, win, north, -x, 0.86, Z(6.08), Z(8.12), detail, true)
  for (const x of [6.1, 10.1]) sash(trim, win, south, x, 0.86, Z(6.08), Z(8.05), detail, true)
  // the dark red shutters, folded back flat on the wall
  const shutter = (f: Face, s: number, zb = 5.42, zt = 6.95) => {
    extrudeShape(brick, f, bar(s - 0.31, Z(zb), s + 0.31, Z(zt)), 0, 0.07)
    if (detail) for (const [a, b] of [[zb + 0.12, (zb + zt) / 2 - 0.06], [(zb + zt) / 2 + 0.06, zt - 0.12]]) extrudeShape(brick, f, bar(s - 0.2, Z(a), s + 0.2, Z(b)), 0.07, 0.095)
  }
  for (const x of [-0.98, -1.72, -3.54, -7.58]) shutter(north, -x)
  for (const x of [-2.94, -1.49]) shutter(south, x)

  // ============================================================ the fieldstone plinth and the steps
  const ST = Z(4.6), pl = 0.09
  box(stone, XW - pl, YS - pl, XE + pl, YS + 0.02, 0, ST); box(stone, XW - pl, YN - 0.02, XE + pl, YN + pl, 0, ST)
  box(stone, XE - 0.02, YS, XE + pl, YN, 0, ST); box(stone, XW - pl, YS, XW + 0.02, YN, 0, ST)
  const steps = (x: number, sg: number, y: number, g: number, w: number) => {
    const k = detail ? 3 : 2
    for (let i = 0; i < k; i++) {
      const d = 0.45 + (k - 1 - i) * (0.9 / k), z = g + (4.62 - g) * (i + 1) / k
      const a = y, b = y + sg * d
      box(stone, x - w / 2 - (k - 1 - i) * 0.12, Math.min(a, b), x + w / 2 + (k - 1 - i) * 0.12, Math.max(a, b), 0, Z(z))
    }
  }
  steps(8.2, 1, YN, 4.05, 1.5); steps(3.0, 1, YN, 4.1, 1.5); steps(3.25, -1, YS, 3.65, 1.7); steps(-7.5, -1, YS, 3.5, 1.7)

  // white box cornices under the eaves
  for (const sg of [-1, 1]) {
    const y = sg < 0 ? YS : YN, e = (o: number) => y + sg * o
    prismX(trim, XW, XM - 0.2, [[e(0), Z(7.68)], [e(0.06), Z(7.68)], [e(0.3), Z(7.86)], [e(0.3), Z(7.92)], [e(0), Z(7.98)]])
    prismX(trim, XM - 0.2, XE, [[e(0), Z(8.38)], [e(0.06), Z(8.38)], [e(0.3), Z(8.63)], [e(0.3), Z(8.7)], [e(0), Z(8.8)]])
  }

  // ============================================================ the gables: brick above, white rake boards
  const rake = (f: Face, sgn: number, sec: [number, number, number, number, number], proj: number) => {
    const [ridge, knee, zk, eave, ze] = sec, c = YC * sgn, t = 0.26
    for (const k of [-1, 1]) extrudeShape(trim, f, [[c, Z(ridge) - 0.2], [c + k * knee, Z(zk) - 0.2], [c + k * eave, Z(ze) - 0.2], [c + k * eave, Z(ze) - 0.2 - t], [c + k * knee, Z(zk) - 0.2 - t], [c, Z(ridge) - 0.2 - t * 1.25]], 0, proj)
  }
  rake(west, -1, [12.65, 5.0, 8.33, 5.62, 8.0], 0.3); rake(east, 1, [13.4, 5.1, 9.07, 5.75, 8.72], 0.25)
  const brickGable = (f: Face, sgn: number, zb: number, ridge: number, k: number) => {
    const c = YC * sgn, h = (ridge - 0.35 - zb) / k
    extrudeShape(brick, f, [[c - h, Z(zb)], [c + h, Z(zb)], [c, Z(ridge - 0.35)]], 0, 0.04)
  }
  brickGable(east, 1, 10.5, 13.4, 0.85)
  // the house gable is brick from the eaves up
  extrudeShape(brick, west, [[-YC - 4.75, Z(8.2)], [-YC + 4.75, Z(8.2)], [-YC, Z(12.3)]], 0, 0.04)

  const w1: Face = { o: [XW - 0.04, 0, 0], n: [-1, 0] }, e1: Face = { o: [XE + 0.04, 0, 0], n: [1, 0] }
  // chapel gable
  for (const k of [-1, 1]) sash(trim, win, east, YC + k * 1.3, 0.86, Z(6.02), Z(8.08), detail, true)
  sash(trim, win, east, YC, 0.62, Z(8.9), Z(9.72), detail, true)
  const hole = (f: Face, s: number, z: number) => flatShape(roof, f, arc(s, Z(z), detail ? 0.18 : 0.21, 0, 360, 10).slice(0, -1), 0.03)
  for (const k of [-1, 1]) hole(e1, YC + k * 1.02, 11.62)
  hole(e1, YC, 12.45)
  extrudeShape(stucco, e1, [[YC - 0.26, Z(11.2)], [YC + 0.26, Z(11.2)], ...arc(YC, Z(11.76), 0.26, 0, 180, n)], 0, 0.03)
  // house gable
  for (const y of [0.92, -1.72]) sash(trim, win, w1, -y, 0.74, Z(8.95), Z(10.18), detail)
  for (const y of [2.5, -3.26]) sash(trim, win, w1, -y, 0.34, Z(8.96), Z(9.62), false)
  for (const y of [0.25, -1.12]) hole(w1, -y, 11.58)
  for (const y of [2.82, -4.0]) sash(trim, win, west, -y, 0.78, Z(5.42), Z(6.95), detail)
  if (detail) for (const y of [2.82, -4.0]) extrudeShape(stucco, west, [...head(-y, 1.05, Z(7.0), 0.36, 10), ...head(-y, 1.25, Z(7.0), 0.48, 10).reverse()], 0, 0.05)
  shutter(west, -1.92); shutter(west, 4.86)

  // the little slanted attic lights in the step between the roofs
  for (const k of [-1, 1]) {
    const at = (y: number) => Z(12.65) - Math.abs(y) * 0.855
    const s = -YC - k * 3.0, g = (d: number): number => at(3.0 + d)
    if (detail) {
      flatShape(trim, { o: [XM - 0.12, 0, 0], n: [-1, 0] }, [[s - 0.45, g(k * 0.45) + 0.08], [s + 0.45, g(-k * 0.45) + 0.08], [s + 0.45, g(-k * 0.45) + 0.5], [s - 0.45, g(k * 0.45) + 0.5]], 0.02)
      flatShape(win, { o: [XM - 0.12, 0, 0], n: [-1, 0] }, [[s - 0.36, g(k * 0.36) + 0.15], [s + 0.36, g(-k * 0.36) + 0.15], [s + 0.36, g(-k * 0.36) + 0.43], [s - 0.36, g(k * 0.36) + 0.43]], 0.04)
    }
  }

  // ============================================================ chimneys, the hearth bay and its lean-to
  const cap = (x0: number, y0: number, x1: number, y1: number, zb: number, zt: number) => {
    box(brick, x0, y0, x1, y1, zb, Z(zt) - 0.22); box(brick, x0 - 0.06, y0 - 0.06, x1 + 0.06, y1 + 0.06, Z(zt) - 0.22, Z(zt))
  }
  cap(XW - 0.14, -0.78, -9.55, 0.1, Z(7.9), 14.05); cap(-5.75, -0.82, -4.65, 0.18, Z(12), 14.2)
  box(stucco, -11.55, -3.5, XW, 0.5, 0, Z(7.35)); box(brick, -11.55, -3.5, XW, 0.5, Z(7.35), Z(7.72))
  const pent = (x0: number, x1: number, y0: number, y1: number, z0: number, z1: number, t = 0.13) => {
    const q = (z: number): V3[] => [[x0, y0, z0 + z], [x1, y0, z1 + z], [x1, y1, z1 + z], [x0, y1, z0 + z]]
    const a = q(0), b = q(t)
    quadO(roof, b[0], b[1], b[2], b[3], [0, 0, 1]); quadO(roof, a[0], a[1], a[2], a[3], [0, 0, -1])
    quadO(roof, a[0], a[1], b[1], b[0], [0, -1, 0]); quadO(roof, a[3], a[2], b[2], b[3], [0, 1, 0]); quadO(roof, a[0], a[3], b[3], b[0], [-1, 0, 0]); quadO(roof, a[1], a[2], b[2], b[1], [1, 0, 0])
  }
  pent(-11.75, XW, -3.65, 0.65, Z(7.68), Z(8.02))
  // the lean-to: sloped side walls under its own shingles
  {
    const x0 = -12.8, x1 = -11.5, y0 = -3.2, y1 = -0.35, z0 = Z(6.05), z1 = Z(6.72)
    for (const [y, o] of [[y0, -1], [y1, 1]]) quadO(stucco, [x0, y, 0], [x1, y, 0], [x1, y, z1], [x0, y, z0], [0, o, 0])
    quadO(stucco, [x0, y0, 0], [x0, y1, 0], [x0, y1, z0], [x0, y0, z0], [-1, 0, 0])
    pent(x0 - 0.2, x1, y0 - 0.18, y1 + 0.18, z0 - 0.06, z1)
    if (detail) box(trim, x0 - 0.05, y0 - 0.05, x0 + 0.05, y1 + 0.05, z0 - 0.2, z0 - 0.04)
  }
  // downpipes at the chapel's gable corners and the house's
  if (detail) {
    for (const y of [YS + 0.16, YN - 0.16]) { box(brick, XE, y - 0.08, XE + 0.2, y + 0.08, 0, Z(8.3)); box(brick, XE, Math.min(y, y - Math.sign(-y) * 0.4), XE + 0.16, Math.max(y, y - Math.sign(-y) * 0.4), Z(8.3), Z(8.42)) }
    for (const y of [YS + 0.16, YN - 0.16]) box(brick, XW - 0.18, y - 0.07, XW, y + 0.07, 0, Z(7.7))
  }

  // ============================================================ the cupola: a square with narrow cut corners
  {
    const cx = 2.75, cy = YC + 0.05, R = 0.98, L = 0.575
    const ring = (a: number, z: number): V3[] => {
      const h = a * L / R
      return ([[a, -h], [a, h], [h, a], [-h, a], [-a, h], [-a, -h], [-h, -a], [h, -a]] as XY[]).map(([x, y]) => [cx + x, cy + y, z])
    }
    const loft = (p: Part, prof: XY[], top = false, bottom = false) => {
      const r = prof.map(([a, z]) => ring(a, Z(z)))
      p.loft(r); if (top) p.cap(r[r.length - 1], true); if (bottom) p.cap(r[0], false)
    }
    loft(trim, [[1.03, 11.9], [1.03, 14.2], [1.12, 14.24], [1.12, 14.32], [1.0, 14.36]], true)
    const zb = Z(14.34), zr = Z(15.22), zs = Z(16.12), zt = Z(16.62), th = 0.16
    for (let k = 0; k < 8; k++) {
      const wide = k % 2 === 0, a = k * Math.PI / 4, nn: XY = [Math.cos(a), Math.sin(a)]
      const dist = wide ? R : (R + L) / Math.SQRT2, half = wide ? L : (R - L) / Math.SQRT2
      const f: Face = { o: [cx + nn[0] * dist, cy + nn[1] * dist, 0], n: nn }, h = half - (wide ? 0.13 : 0.11)
      for (const sg of [-1, 1]) solid(trim, f, bar(Math.min(sg * half, sg * h), zb, Math.max(sg * half, sg * h), zs), -th, 0)
      const rise = wide ? 0.32 : h
      solid(trim, f, [...head(0, 2 * h, zs, rise, detail ? 8 : 5), [half, zs], [half, zt], [-half, zt], [-half, zs]], -th, 0)
      if (detail) {
        solid(trim, f, bar(-h, zr - 0.09, h, zr), -0.12, -0.03); solid(trim, f, bar(-h, zb + 0.06, h, zb + 0.14), -0.12, -0.03)
        const c = wide ? 5 : 2
        for (let i = 0; i < c; i++) { const s = -h + (i + 1) * 2 * h / (c + 1); solid(trim, f, bar(s - 0.028, zb + 0.14, s + 0.028, zr - 0.09), -0.1, -0.05) }
        // the little imposts
        for (const sg of [-1, 1]) extrudeShape(trim, f, bar(Math.min(sg * half, sg * (h - 0.03)), zs - 0.06, Math.max(sg * half, sg * (h - 0.03)), zs + 0.03), 0, 0.04)
      } else solid(trim, f, bar(-h, zb, h, zr - 0.15), -0.12, -0.03)
    }
    loft(trim, [[1.0, 16.55], [1.16, 16.68]], false, true)
    loft(roof, detail
      ? [[1.24, 16.66], [1.24, 16.74], [0.98, 16.98], [0.75, 17.3], [0.55, 17.72], [0.38, 18.25], [0.23, 18.85], [0.11, 19.45], [0.06, 19.85]]
      : [[1.24, 16.66], [1.24, 16.74], [0.75, 17.3], [0.4, 18.2], [0.08, 19.85]], true, true)
    // the ball, the vane and its star
    const r = detail ? 0.2 : 0.24
    lathe(stucco, cx, cy, arc(0, 0, 1, -90, 90, detail ? 6 : 4).map(([c, s]) => [Math.max(c, 0) * r, Z(20.05) + s * r]), detail ? 12 : 8)
    const rod = detail ? 0.035 : 0.06
    box(stone, cx - rod, cy - rod, cx + rod, cy + rod, Z(20.2), Z(21.75))
    const v: Face = { o: [cx, cy, 0], n: [0, -1] }
    solid(stucco, v, [[0.05, Z(20.85)], [0.85, Z(20.8)], [0.68, Z(20.98)], [0.9, Z(21.18)], [0.05, Z(21.14)]], -0.03, 0.03)
    solid(stucco, v, [[-0.95, Z(21.0)], [-0.6, Z(20.88)], [-0.6, Z(20.96)], [-0.04, Z(20.96)], [-0.04, Z(21.04)], [-0.6, Z(21.04)], [-0.6, Z(21.12)]], -0.025, 0.025)
    solid(stucco, v, Array.from({ length: 16 }, (_, i): XY => { const a = i * Math.PI / 8, q = i % 2 ? 0.07 : 0.17; return [Math.cos(a) * q, Z(21.8) + Math.sin(a) * q] }), -0.03, 0.03)
    // the bell
    if (detail) { lathe(stone, cx, cy, [[0.3, Z(15.3)], [0.2, Z(15.5)], [0.15, Z(15.8)], [0, Z(15.92)]], 10); box(stone, cx - 0.04, cy - 0.04, cx + 0.04, cy + 0.04, Z(15.88), Z(16.6)) }
  }

  return [
    { part: stucco, material: finish('bethabara-stucco', 0xe0bf8c) },
    { part: brick, material: finish('bethabara-brick', 0x9d6350) },
    { part: stone, material: finish('fieldstone', 0xa08c76) },
    { part: roof, material: finish('shingle', 0x8d7c76) },
    { part: trim, material: PALETTE.trim },
    { part: win, material: PALETTE.window },
  ]
}

if (import.meta.main)
  await writePair('wsnc-bethabara-church', 'Bethabara Moravian Church', build, { bearing: 43.8, height: Z(21.97), replaces: ['way/1181501992'] })
