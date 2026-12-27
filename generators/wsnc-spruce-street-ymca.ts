/**
 * Spruce Street YMCA (1927), 315 North Spruce Street, Winston-Salem, now the
 * YMCA Condominium: procedural, CC0-1.0.
 * bun generators/wsnc-spruce-street-ymca.ts writes
 * models/wsnc-spruce-street-ymca.glb and .detail.glb (same frame and materials).
 *
 * Identity: OSM way/601147671 (unnamed). The National Register nomination
 * (FY0800, 1984) puts the building at 315 North Spruce, on the east side south
 * of Fourth Street; its plat, the geotagged photos and the aerial all match
 * this outline: a four-storey bar along Spruce Street with wings behind it.
 * Converted to flats and offices in 1984-85, when the gymnasium and lobby
 * court behind the front were roofed.
 * Joined above ground: a narrow enclosed white bridge crosses the alley on the
 * north side to the building at way/277375143. It is modelled to just short of
 * that building, which stays the map's. The terrace, canopy and curved walls
 * on the south side belong to the park and are left out.
 *
 * Map frame: x east, y north, z up, metres, turned to bearing 352.5 (the OSM
 * outline's long sides); the origin is the outline's centre. The lidar roof
 * lies 0.4 m east and 0.9 m south of the outline and is moved onto it.
 * Ground: about 2.3 m higher on Spruce Street's north end than at the
 * south-west corner; y = 0 is the lowest ground. Elevation 0.
 *
 * Measured: USGS lidar USGS_LPC_NC_Phase4_Forsyth_2017_LAS_2019 (2017); L(h)
 * turns metres above that grid's lowest ground (280.76 m) into model heights.
 * Roofs 18.7, parapets 19.6 (centre 20.0, middle 20.6), cornice 18.9, court
 * roof 20.3 to 23.8, gymnasium 18.5, south-east block 15.4, bridge 10.8.
 * Window rows, bays, pilasters, entrances and courses are measured on y13
 * scaled to those heights and checked on y14 and y7 with fitted cameras, to
 * about 0.2 m.
 *
 * Photos (evidence), all from https://commons.wikimedia.org/wiki/File:...
 *  y13 Spruce_Street_YMCA,_Winston-Salem,_2025-02-28-1.jpg, Cbaile19, CC0
 *      - the whole front square on.
 *  y10 Spruce_Street_YMCA,_Winston-Salem,_2025-02-28.jpg, Cbaile19, CC0
 *      - from the south-west, with the south end and the court's skylights.
 *  y11 Men’s_entrance,_Spruce_Street_YMCA,_Winston-Salem,_2025-02-28.jpg, and
 *  y12 Boys’_entrance,_Spruce_Street_YMCA,_Winston-Salem,_2025-02-28.jpg,
 *      Cbaile19, CC0 - the two entrances.
 *  y14 Winston-Salem_-_Spruce_Street_YMCA_Building_01.jpg, P. Hughes, CC BY 4.0
 *      - from the north-west, with the north side.
 *  y1  Spruce_Street_YMCA.jpg, Nyttend, public domain - from the north-west.
 *  y6  Spruce_Street_YMCA,_Winston-Salem,_NC_(49031214657).jpg, and
 *  y7  Spruce_Street_YMCA,_Winston-Salem,_NC_(49030490068).jpg, Warren LeMay,
 *      CC0 - the centre close up; from the south-west.
 * Aerial: NC OneMap orthoimagery (terms: free and unrestricted use),
 * services.nconemap.gov Orthoimagery_Latest: roof plan and colours.
 * Published: https://files.nc.gov/ncdcr/nr/FY0800.pdf (Gwynne S. Taylor).
 *
 * Estimated: on the north side the windows east of the bridge repeat the ones
 * photographed west of it (the nomination puts dormitory rooms along the outer
 * walls); the bridge's underside; the depth of the entrance halls,
 * whose walls are drawn dark, as the shaded arches read from the street.
 * Not photographed, kept plain: the east side, the south wall of the middle
 * block and the east side of the south wing.
 * Left out: the lettering on the frieze and over the doors, wall lamps,
 * downpipes, plaques and window grilles.
 */
import { Part, type V3 } from './mesh'
import { PALETTE, finish } from './palette'
import { type XY, type Face, arc, archShape, capRing, extrudeShape, flatShape, onFace, rect } from './sea-tacoma-union-station'
import { box, quadO } from './nash-tennessee-state-capitol'
import { edgeFace, emit, offsetRing, parapet, rectS, roundWindow, sash, slope } from './wsnc-wait-chapel'
import { block } from './wsnc-forsyth-courthouse'

/** A moulding swept along an open path (the building on its left): `prof` is [out, z] from the bottom round to the top. Both ends are closed. */
export function moulding(p: Part, path: XY[], prof: XY[]) {
  const dir = path.slice(1).map((b, i) => { const a = path[i], l = Math.hypot(b[0] - a[0], b[1] - a[1]); return [(b[0] - a[0]) / l, (b[1] - a[1]) / l] as XY })
  const nor = dir.map(([x, y]) => [y, -x] as XY), last = path.length - 1
  const mitre = path.map((_, i) => {
    const a = nor[Math.max(0, i - 1)], b = nor[Math.min(last - 1, i)], k = 1 + a[0] * b[0] + a[1] * b[1]
    return [(a[0] + b[0]) / k, (a[1] + b[1]) / k] as XY
  })
  const at = (i: number, [o, z]: XY): V3 => [path[i][0] + mitre[i][0] * o, path[i][1] + mitre[i][1] * o, z]
  for (let i = 0; i < last; i++) for (let k = 0; k + 1 < prof.length; k++) p.quad(at(i, prof[k]), at(i + 1, prof[k]), at(i + 1, prof[k + 1]), at(i, prof[k + 1]))
  for (const [i, s] of [[0, -1], [last, 1]]) {
    const d = dir[i ? last - 1 : 0], f: Face = { o: [path[i][0], path[i][1], 0], n: [d[0] * s, d[1] * s] }
    flatShape(p, f, prof.map(([o, z]) => [-s * o, z] as XY), 0)
  }
}
/** A mass: outer walls from the ground, a parapet with a back, a roof. */
export function mass(wall: Part, roof: Part, r: XY[], zRoof: number, zTop: number, t = 0.4) {
  slope(wall, r, 0, r, zRoof)
  parapet(wall, r, zRoof, zTop, t)
  capRing(roof, offsetRing(r, -t), zRoof)
}

const L = (h: number) => h - 1.5
const C = -2.85, W = -15.2, WC = W - 0.45, HC = 8.6 // centre of the front, its wall, the projecting centre and its half width
const N = 18.9, S = -24.6, XS = -6.36, XE = 16.65, PAV = -11.3

function build(D: boolean) {
  const brick = new Part(), stone = new Part(), white = new Part(), win = new Part(), dark = new Part(), glass = new Part()
  const g = { trim: white, win, detail: D }

  // ------------------------------------------------------------ masses
  const front: XY[] = [[PAV, N], [W, N], [W, C + HC], [WC, C + HC], [WC, C - HC], [W, C - HC], [W, S], [XS, S], [XS, S + 0.9]]
  const u: XY[] = [[W, S], [XS, S], [XS, -16.2], [4.97, -16.2], [4.97, -7.1], [-6.8, -7.1], [-6.8, 10.4], [XE, 10.4], [XE, N], [W, N], [W, C + HC], [WC, C + HC], [WC, C - HC], [W, C - HC]]
  const Ef = 4.93, DOOR = 2.5, SPR = L(6.7), TOP = L(18.72) // the two entrances: offset, opening, springing
  u.forEach((a, i) => {
    const b = u[(i + 1) % u.length], f = edgeFace(a, b), h = Math.hypot(b[0] - a[0], b[1] - a[1]) / 2
    if (a[0] !== WC || b[0] !== WC) return brick.quad([...a, 0], [...b, 0], [...b, TOP], [...a, TOP])
    // the centre: stone below with the two archways cut out, brick above
    const cut: XY[] = [[-h, 0]]
    for (const s of [-Ef, Ef]) cut.push([s - DOOR / 2, 0], ...arc(s, SPR, DOOR / 2, 180, 0, D ? 14 : 8), [s + DOOR / 2, 0])
    flatShape(stone, f, [...cut, [h, 0], [h, L(9.05)], [-h, L(9.05)]], 0)
    flatShape(brick, f, rectS(0, 2 * h, L(9.05), TOP), 0)
  })
  parapet(brick, u, TOP, L(19.6), 0.4)
  capRing(white, offsetRing(u, -0.4), TOP)
  // light court, gymnasium and south-east block, then the roofed court
  mass(brick, white, rect(3.6, 6.9, XE, 10.6), L(12.4), L(12.8), 0.3)
  mass(brick, white, rect(3.6, -7.1, XE, 7.0), L(18.5), L(19.4))
  mass(brick, white, rect(4.97, -16.2, XE, -7.1), L(15.4), L(16.2))
  const hx = -6.8, hy0 = -7.1, hy1 = 10.4, hall = rect(hx, hy0, 3.6, hy1), rx = -1.6, ze = L(20.3), zr = L(23.8)
  hall.forEach((a, i) => { const b = hall[(i + 1) % 4]; brick.quad([...a, L(12)], [...b, L(12)], [...b, ze], [...a, ze]) })
  for (const [y, sg] of [[hy0, -1], [hy1, 1]]) brick.tri(...(sg < 0 ? [[hx, y, ze], [3.6, y, ze], [rx, y, zr]] : [[3.6, y, ze], [hx, y, ze], [rx, y, zr]]) as [V3, V3, V3])
  for (const [x, sg] of [[hx, -1], [3.6, 1]]) {
    const at = (t: number, y: number, up = 0): V3 => [rx + (x - rx) * t, y, zr + (ze - zr) * t + up]
    quadO(dark, at(1, hy0), at(1, hy1), at(0, hy1), at(0, hy0), [sg, 0, 1])
    // two ranks of skylights on each slope
    for (const [t0, t1] of [[0.1, 0.46], [0.56, 0.92]]) {
      const n = D ? 8 : 1, step = 15.2 / n
      for (let k = 0; k < n; k++) { const y = -5.75 + k * step, w = D ? 1.35 : 15.2; quadO(glass, at(t1, y, 0.07), at(t1, y + w, 0.07), at(t0, y + w, 0.07), at(t0, y, 0.07), [sg, 0, 1]) }
    }
  }
  box(brick, 2.6, 14.7, 4.7, 17.8, TOP, L(21.2), white); box(brick, -7.4, -14.4, -5, -11.8, TOP, L(20.2), white)
  if (D) {
    const units = (x0: number, y0: number, nx: number, ny: number) => { for (let i = 0; i < nx; i++) for (let j = 0; j < ny; j++) box(dark, x0 + i * 1.35, y0 + j * 1.6, x0 + i * 1.35 + 0.8, y0 + j * 1.6 + 0.8, TOP, TOP + 0.85) }
    units(6, 11.6, 7, 3); units(-2.4, -14.8, 5, 4)
  }

  // ------------------------------------------------------------ courses round the street front
  // the plinth stops behind the entrances' pilasters, clear of the steps
  const PE = Ef - 2.2, PO = Ef + 2.2
  for (const path of [[...front.slice(0, 4), [WC, C + PO]], [[WC, C + PE], [WC, C - PE]], [[WC, C - PO], ...front.slice(4)]] as XY[][]) {
    moulding(stone, path, [[0, 0], [0.15, 0], [0.15, L(4.85)], [0, L(4.97)]])
    if (D) moulding(stone, path, [[0.05, L(4.72)], [0.24, L(4.78)], [0.24, L(4.92)], [0, L(5.02)]])
  }
  moulding(stone, front, [[0, L(9.05)], [0.16, L(9.12)], [0.16, L(9.45)], [0.3, L(9.52)], [0.3, L(9.64)], [0, L(9.7)]])
  moulding(stone, front, [[0, L(15.4)], [0.12, L(15.46)], [0.12, L(15.66)], [0, L(15.72)]])
  moulding(stone, front, [[0, L(17.27)], [0.08, L(17.27)], [0.08, L(17.94)], [0.3, L(18.1)], [0.3, L(18.25)], [0.78, L(18.45)], [0.9, L(18.72)], [0.9, L(18.86)], [0, L(18.95)]])
  if (D) for (let i = 0; i + 1 < front.length; i++) { // dentils
    const a = front[i], b = front[i + 1], len = Math.hypot(b[0] - a[0], b[1] - a[1]), f = edgeFace(a, b), n = Math.floor(len / 0.4)
    if (len < 2) continue
    for (let k = 0; k < n; k++) block(stone, f, (k - (n - 1) / 2) * 0.4 - 0.1, (k - (n - 1) / 2) * 0.4 + 0.1, L(18.0), L(18.25), 0.08, 0.38)
  }

  // ------------------------------------------------------------ faces: s runs south on the front, west on the north side, east on the south end
  const Wf: Face = { o: [W, C, 0], n: [-1, 0] }, Cf: Face = { o: [WC, C, 0], n: [-1, 0] }
  const Nf: Face = { o: [0, N, 0], n: [0, 1] }, Sf: Face = { o: [0, S, 0], n: [0, -1] }
  /** Quoins up a corner: `s` the corner, `d` which way they run in from it. */
  const quoins = (f: Face, s: number, d: number) => {
    for (const [z0, z1, n] of [[4.97, 9.05, 8], [9.7, 17.27, 15]]) for (let k = 0; k < n; k++) {
      const w = k % 2 ? 0.62 : 0.98, h = (z1 - z0) / n, a = Math.min(s, s + d * w), b = Math.max(s, s + d * w)
      if (D) block(stone, f, a, b, L(z0 + k * h), L(z0 + (k + 1) * h - 0.05), 0, 0.07)
      else flatShape(stone, f, [[a, L(z0 + k * h)], [b, L(z0 + k * h)], [b, L(z0 + (k + 1) * h)], [a, L(z0 + (k + 1) * h)]], 0.05)
    }
  }
  quoins(Wf, C - N, 1); quoins(Wf, C - S, -1)
  quoins(Nf, -W, -1); quoins(Nf, -PAV, 1)
  quoins(Sf, W, 1); quoins(Sf, XS, -1)

  const FL = [[9.9, 11.07], [12.8, 14.08], [15.84, 17.02]] // glass of the three upper storeys
  const key = (f: Face, s: number, z: number) => extrudeShape(stone, f, [[s - 0.13, z], [s + 0.13, z], [s + 0.2, z + 0.5], [s - 0.2, z + 0.5]], 0, D ? 0.12 : 0.06)
  const upper = (f: Face, s: number, w = 0.96, keys = true) => FL.forEach(([a, b], k) => { sash(g, f, s, w, L(a), L(b), 0.1); if (keys && k < 2) key(f, s, L(b) + 0.14) })
  /** A round-headed ground-floor window with its scrolled keystone, imposts and, on the front, a balustrade below. */
  const arched = (f: Face, s: number, bal: boolean, w = 1.38) => {
    roundWindow(g, f, s, w, L(5.66), L(7.4), { b: 0.1, lights: 4, bars: 2 })
    if (D) flatShape(white, f, rectS(s, w, L(7.33), L(7.47)), 0.1)
    extrudeShape(stone, f, [[s - 0.18, L(8.25)], [s + 0.18, L(8.25)], [s + 0.27, L(8.82)], [s - 0.27, L(8.82)]], 0, D ? 0.32 : 0.15)
    if (!bal) {
      block(stone, f, s - w / 2 - 0.22, s + w / 2 + 0.22, L(5.42), L(5.56), 0, 0.14)
      if (D) for (const q of [-1, 1]) block(stone, f, s + q * (w / 2 + 0.27) - 0.17, s + q * (w / 2 + 0.27) + 0.17, L(7.28), L(7.55), 0, 0.09)
    } else if (D) {
      block(stone, f, s - 0.85, s + 0.85, L(5.46), L(5.6), 0, 0.2)
      for (let k = 0; k < 7; k++) block(stone, f, s - 0.72 + k * 0.24 - 0.07, s - 0.72 + k * 0.24 + 0.07, L(5.0), L(5.46), 0, 0.16)
    } else block(stone, f, s - 0.8, s + 0.8, L(4.95), L(5.58), 0, 0.14)
  }
  /** A basement window behind bars, in the stone plinth. */
  const cellar = (f: Face, s: number, w: number, z0 = 2.95, z1 = 4.2) => {
    flatShape(white, f, rectS(s, w + 0.16, L(z0) - 0.08, L(z1) + 0.08), 0.18)
    flatShape(win, f, rectS(s, w, L(z0), L(z1)), 0.2)
    if (D) for (let k = 1, n = Math.round(w / 0.4); k < n; k++) flatShape(dark, f, rectS(s - w / 2 + (w * k) / n, 0.05, L(z0), L(z1)), 0.23)
  }

  // ------------------------------------------------------------ the front's two wings
  for (const q of [-1, 1]) {
    for (const s of [9.65, 12.15, 14.65, 17.15, 19.65]) upper(Wf, q * s)
    for (const s of [10.95, 14.7, 18.45]) arched(Wf, q * s, true)
  }
  for (const s of [10.95, 14.7, 18.45]) cellar(Wf, s, 1.5)
  // north side: the pavilion's blind windows, then the plain wall
  arched(Nf, 13.25, false); arched(Nf, 7.4, false, 1.2)
  FL.forEach(([a, b], k) => { block(stone, Nf, 12.6, 13.9, L(a) - 0.25, L(a) - 0.1, 0, 0.14); if (k < 2) key(Nf, 13.25, L(b) + 0.14) })
  for (const [x, w] of [[-10.2, 0.7], [-8.45, 1.0], [-4.9, 0.95], [-2.6, 0.85], [1.3, 0.95], [3.6, 0.85], [7.2, 0.95], [9.5, 0.85], [13.1, 0.95], [15.2, 0.85]]) upper(Nf, -x, w, false)
  // south end
  upper(Sf, -10.75); arched(Sf, -13.3, false, 1.3); arched(Sf, -8.1, false, 1.3)
  for (const x of [-13.5, -9.8, -7.3]) cellar(Sf, x, 0.85, 2.85, 4.25)

  // ------------------------------------------------------------ the centre: giant pilasters, the window groups, attic
  for (const s of [-8.15, -7.3, -2.4, 2.4, 7.3, 8.15]) {
    block(stone, Cf, s - 0.35, s + 0.35, L(9.7), L(16.35), 0, 0.3)
    extrudeShape(stone, Cf, [[s - 0.35, L(16.35)], [s + 0.35, L(16.35)], [s + 0.42, L(17.1)], [s + 0.42, L(17.27)], [s - 0.42, L(17.27)], [s - 0.42, L(17.1)]], 0, 0.38)
    if (D) {
      block(stone, Cf, s - 0.42, s + 0.42, L(9.7), L(10.0), 0, 0.37)
      for (const e of [-0.24, 0, 0.24]) for (const z of [16.4, 16.75]) extrudeShape(stone, Cf, [[s + e - 0.1, L(z)], [s + e + 0.1, L(z)], [s + e + 0.07, L(z + 0.3)], [s + e - 0.07, L(z + 0.3)]], 0.38, 0.45)
    }
  }
  for (const s of [-5.7, -3.68, -1.02, 1.02, 3.68, 5.7]) {
    const balcony = Math.abs(s) > 2
    block(stone, Cf, s - 0.8, s + 0.8, L(balcony ? 9.75 : 9.7), L(11.32), 0, 0.08)
    block(stone, Cf, s - 0.86, s + 0.86, L(11.32), L(11.5), 0, 0.2)
    FL.forEach(([a, b], k) => { if (k) sash(g, Cf, s, 0.96, L(a), L(b), 0.1) })
    const f2: Face = { o: [WC - 0.08, C, 0], n: [-1, 0] }
    sash(g, f2, s, 0.96, L(balcony ? 10.05 : 9.9), L(11.07), 0.1)
    extrudeShape(stone, Cf, [[s - 0.6, L(14.22)], [s + 0.6, L(14.22)], [s + 0.78, L(14.58)], [s + 0.22, L(14.58)], [s + 0.22, L(14.72)], [s - 0.22, L(14.72)], [s - 0.22, L(14.58)], [s - 0.78, L(14.58)]], 0, 0.1)
  }
  arched(Cf, 0, true)
  if (D) extrudeShape(stone, Cf, [...arc(0, L(7.4), 1.12, 0, 180, 12), ...arc(0, L(7.4), 1.0, 180, 0, 12)], 0, 0.07)
  for (const q of [-1.95, 1.95]) { sash(g, Cf, q, 0.42, L(5.75), L(7.22), 0.1); cellar(Cf, q, 0.45) }
  cellar(Cf, 0, 1.45)
  // attic: raised in the middle, with scrolls at its shoulders
  const attic = (s: number, z0: number, z1: number) => {
    block(brick, Cf, -s, s, z0, z1 - 0.12, -0.5, -0.02, true)
    block(stone, Cf, -s - 0.06, s + 0.06, z1 - 0.12, z1, -0.56, 0.04, true)
  }
  attic(8.45, L(18.9), L(20.02)); attic(2.65, L(20.0), L(20.6))
  for (const q of [-1, 1]) { const p: XY[] = [[q * 2.7, L(20.0)], [q * 3.25, L(20.0)], [q * 3.2, L(20.16)], [q * 2.9, L(20.26)], [q * 2.7, L(20.52)]]; extrudeShape(stone, Cf, p, -0.45, 0); flatShape(stone, { o: [WC + 0.45, C, 0], n: [1, 0] }, p.map(([s, z]) => [-s, z] as XY), 0) }

  // ------------------------------------------------------------ the Boys' and Men's entrances
  const FLOOR = L(5.0), FOOT = L(2.85), BACK = D ? -4.2 : -1.4
  for (const c of [-Ef, Ef]) {
    // pilasters and the arch's front, 0.35 m proud
    const n = D ? 14 : 8, open = arc(c, SPR, DOOR / 2, 180, 0, n)
    extrudeShape(stone, Cf, [[c - 1.85, 0], [c - DOOR / 2, 0], ...open, [c + DOOR / 2, 0], [c + 1.85, 0], [c + 1.85, L(8.35)], [c - 1.85, L(8.35)]], 0, 0.35)
    for (const q of [-2.2, 2.2]) {
      block(stone, Cf, c + q - 0.35, c + q + 0.35, 0, L(7.6), 0, 0.5)
      block(stone, Cf, c + q - 0.4, c + q + 0.4, L(7.6), L(8.35), 0, 0.57)
      if (D) {
        for (const e of [-0.24, -0.12, 0, 0.12, 0.24]) block(stone, Cf, c + q + e - 0.035, c + q + e + 0.035, L(3.5), L(7.5), 0.5, 0.55)
        for (const e of [-0.25, 0, 0.25]) extrudeShape(stone, Cf, [[c + q + e - 0.11, L(7.65)], [c + q + e + 0.11, L(7.65)], [c + q + e + 0.07, L(8.15)], [c + q + e - 0.07, L(8.15)]], 0.57, 0.63)
      }
    }
    if (D) {
      extrudeShape(stone, Cf, [...arc(c, SPR, 1.6, 0, 180, 14), ...arc(c, SPR, DOOR / 2, 180, 0, 14)], 0.35, 0.43)
      for (const q of [-1, 1]) block(stone, Cf, c + q * 1.43 - 0.2, c + q * 1.43 + 0.2, SPR - 0.2, SPR, 0.35, 0.47)
    }
    extrudeShape(stone, Cf, [[c - 0.16, L(7.85)], [c + 0.16, L(7.85)], [c + 0.24, L(8.35)], [c - 0.24, L(8.35)]], 0.35, 0.56)
    block(stone, Cf, c - 2.62, c + 2.62, L(8.35), L(9.1), 0, 0.52)
    if (D) for (let k = 0; k < 17; k++) block(stone, Cf, c + (k - 8) * 0.31 - 0.08, c + (k - 8) * 0.31 + 0.08, L(9.05), L(9.25), 0.5, 0.66)
    // the balcony on the cornice
    extrudeShape(stone, Cf, rectS(c, 5.3, L(9.1), L(9.45)), 0, 0.72)
    block(dark, Cf, c - 2.78, c + 2.78, L(9.45), L(9.98), 0, 1.15)
    if (D) {
      const rail = (a: XY, b: XY) => { // [s, d] ends of one side
        const len = Math.hypot(b[0] - a[0], b[1] - a[1]), m = Math.max(1, Math.round(len / 0.34))
        const bar = (s: number, d: number, e: number, z0: number, z1: number) => block(dark, Cf, s - e, s + e, z0, z1, d - e, d + e, true)
        const lo = [Math.min(a[0], b[0]), Math.max(a[0], b[0])], dd = [Math.min(a[1], b[1]), Math.max(a[1], b[1])]
        block(dark, Cf, lo[0] - 0.03, lo[1] + 0.03, L(10.68), L(10.75), dd[0] - 0.03, dd[1] + 0.03, true)
        for (let k = 0; k <= m; k++) bar(a[0] + ((b[0] - a[0]) * k) / m, a[1] + ((b[1] - a[1]) * k) / m, k % m ? 0.025 : 0.05, L(9.98), L(k % m ? 10.68 : 10.85))
      }
      rail([c - 2.68, 0.1], [c - 2.68, 1.05]); rail([c - 2.68, 1.05], [c + 2.68, 1.05]); rail([c + 2.68, 1.05], [c + 2.68, 0.1])
      for (const e of [-0.45, 0.45]) block(dark, Cf, c + e - 0.04, c + e + 0.04, L(9.98), L(11.05), 1.02, 1.1, true)
      block(dark, Cf, c - 0.49, c + 0.49, L(10.98), L(11.05), 1.02, 1.1, true)
      for (const r of [0.32]) { const ring: XY[] = [...arc(c, L(10.6), r, 0, 360, 14).slice(0, -1)], inner = arc(c, L(10.6), r - 0.06, 0, 360, 14).slice(0, -1); ring.forEach((p, k) => { const j = (k + 1) % ring.length; flatShape(dark, Cf, [p, ring[j], inner[j], inner[k]], 1.08) }) }
    }
    // the hall behind the arch: barrel vault, steps, oak doors with a fanlight
    const wall: XY[] = [[c - DOOR / 2, FOOT - 0.3], ...open, [c + DOOR / 2, FOOT - 0.3]]
    for (let k = 0; k + 1 < wall.length; k++) {
      const a = wall[k], b = wall[k + 1], m: XY = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]
      const inw = onFace({ o: [0, 0, 0], n: Cf.n }, c - m[0], (k === 0 || k === wall.length - 2 ? 0 : SPR - m[1]))
      quadO(dark, onFace(Cf, ...a, BACK), onFace(Cf, ...b, BACK), onFace(Cf, ...b, 0), onFace(Cf, ...a, 0), inw)
    }
    flatShape(dark, Cf, [[c - DOOR / 2, FLOOR], ...open, [c + DOOR / 2, FLOOR]], BACK) // in deep shade: the arch reads dark from the street
    const m = D ? 13 : 5, rise = (FLOOR - FOOT) / m, tread = (D ? 3.5 : 1.2) / m
    for (let k = 0; k < m; k++) {
      const d = 0.4 - k * tread, z = FOOT + k * rise
      flatShape(stone, Cf, rectS(c, DOOR, k ? z : 0, z + rise), d)
      quadO(stone, onFace(Cf, c - DOOR / 2, z + rise, d), onFace(Cf, c + DOOR / 2, z + rise, d), onFace(Cf, c + DOOR / 2, z + rise, k === m - 1 ? BACK : d - tread), onFace(Cf, c - DOOR / 2, z + rise, k === m - 1 ? BACK : d - tread), [0, 0, 1])
    }
    flatShape(brick, Cf, rectS(c, 2.1, FLOOR, L(7.0)), BACK + 0.06)
    flatShape(brick, Cf, archShape(c, 1.4, L(6.95), L(7.0), D ? 12 : 8), BACK + 0.06)
    flatShape(win, Cf, archShape(c, 1.1, L(7.02), L(7.03), D ? 12 : 8), BACK + 0.1)
    for (const q of [-0.3, 0.3]) flatShape(win, Cf, rectS(c + q, 0.42, L(5.75), L(6.8)), BACK + 0.1)
    for (const q of [-0.84, 0.84]) flatShape(win, Cf, rectS(c + q, 0.24, L(5.85), L(6.8)), BACK + 0.1)
  }

  // ------------------------------------------------------------ south-east block: concrete frame, two rows of windows
  const Ef2: Face = { o: [0, -16.2, 0], n: [0, -1] }
  block(stone, Ef2, 4.97, XE, L(14.1), L(14.9), 0, 0.06)
  for (const x of [5.8, 11.2, 16.32]) block(stone, Ef2, x - 0.32, x + 0.32, L(5), L(14.9), 0, 0.22)
  for (const x of [8.1, 13.1]) for (const z of [8.95, 12.05]) sash(g, Ef2, x, 0.9, L(z), L(z + 1.35), 0.1)
  for (const x of [9.1, 11.95]) sash(g, Ef2, x, 0.85, L(3.1), L(4.2), 0.1)

  // ------------------------------------------------------------ the bridge over the alley to the north
  const [bx0, bx1, by0, by1] = [-2.4, 0.6, N - 0.05, 24.3], bm = (bx0 + bx1) / 2, bz = L(9.95), bt = L(10.8), b0 = L(5.6)
  quadO(white, [bx0, by0, b0], [bx0, by1, b0], [bx0, by1, bz], [bx0, by0, bz], [-1, 0, 0])
  quadO(white, [bx1, by0, b0], [bx1, by1, b0], [bx1, by1, bz], [bx1, by0, bz], [1, 0, 0])
  quadO(white, [bx0, by0, b0], [bx1, by0, b0], [bx1, by1, b0], [bx0, by1, b0], [0, 0, -1])
  flatShape(white, { o: [bm, by1, 0], n: [0, 1] }, [[-1.5, b0], [1.5, b0], [1.5, bz], [0, bt], [-1.5, bz]], 0)
  for (const x of [bx0, bx1]) quadO(glass, [x, by0, bz], [x, by1, bz], [bm, by1, bt], [bm, by0, bt], [x - bm, 0, 1])

  return [
    { part: brick, material: finish('ymca-red-brick', 0xb0705d) },
    { part: stone, material: finish('ymca-limestone', 0xe9dcc4) },
    { part: white, material: finish('ymca-white', 0xf3f0e9) },
    { part: win, material: PALETTE.window },
    { part: dark, material: finish('ymca-dark-iron', 0x575250) },
    { part: glass, material: PALETTE.glass },
  ]
}

if (import.meta.main)
  await emit('wsnc-spruce-street-ymca', 'Spruce Street YMCA', build, { bearing: 352.5, height: L(23.8), replaces: ['way/601147671'] }, 6500)
