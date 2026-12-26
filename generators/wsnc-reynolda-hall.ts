/**
 * Reynolda Hall, Wake Forest University, Winston-Salem (Larson & Larson,
 * 1956): procedural, CC0-1.0.
 * bun generators/wsnc-reynolda-hall.ts writes models/wsnc-reynolda-hall.glb
 * and models/wsnc-reynolda-hall.detail.glb (same frame and materials).
 *
 * Identity: OSM way/31269041, the main building between Hearn Plaza (the
 * upper quad, north-west) and Manchester Plaza (the lower quad, south-east),
 * opposite Wait Chapel.
 *
 * Map frame: x east, y north, z up, metres, turned to bearing 322 (mirror
 * fit of the lidar roof), x = 0 on the building's axis; the entrance front
 * faces +y (Hearn Plaza). y keeps the lidar grid's zero. OSM's outline sits
 * about 1 m west of the lidar roof; the anchor is put on OSM's axis.
 * Ground: the plaza front stands 4.4 m above the garden front. y = 0 is the
 * lowest ground under the footprint as the map draws it (285.2 m, about 1 m
 * under the foot of the terrace); walls run down to it. Elevation 0.
 *
 * Measured: USGS lidar USGS_LPC_NC_Phase4_Forsyth_2017_LAS_2019 (2017); L(h)
 * turns metres above that grid's lowest ground (282.87 m) into model
 * heights. Plaza 7.9, arcade deck 12.3, main eaves 20.9, crown flat 26.0
 * with its railing at 27.2, chimneys 30.2; portico ridge 24.0 (north) and
 * 23.4 (south), eaves 21.2 and 20.7; connectors 20.5; the side ranges'
 * hipped and gabled roofs, ridge 20–21, eaves 17; four range chimneys 22.4;
 * garden terrace 8.05 above ground 3.6; the front stairs' flights.
 * The south portico: no open photo shows the garden front, but the raw
 * lidar points do show it is a portico like the north one. Under its gabled
 * roof, pulses reach a deck at 12.3 up to 3.5 m in from the edge, with six
 * clusters of returns between deck and roof at x ±8, ±4.9, ±1.6 (columns)
 * and six piers below them at the same places. The known-open north portico
 * gives the same pattern.
 *
 * Photos (evidence):
 *  h1 "Reynolda Hall 2023.jpg", Seasider53, CC BY-SA 4.0
 *     https://commons.wikimedia.org/wiki/File:Reynolda_Hall_2023.jpg
 *     — the north portico: six fluted columns, pilasters, modillion cornice,
 *     rosettes, stone arcade of three, stairs, segmental and square windows.
 *  hd "ReynoldaHallatdusk.jpg", JHMM14, public domain
 *     https://commons.wikimedia.org/wiki/File:ReynoldaHallatdusk.jpg
 *     — the whole front: bays, arcade, quoins, roof railing, chimneys, wings;
 *     and the evening light in the arcade.
 *  h3 "Joe Biden in front of Reynolda Hall (2968122526).jpg", Robert
 *     Vidrine, CC BY-SA 2.0
 *     https://commons.wikimedia.org/wiki/File:Joe_Biden_in_front_of_Reynolda_Hall_(2968122526).jpg
 *     — brick, cream and stone in daylight.
 * Aerial: NC OneMap orthoimagery (terms: free and unrestricted use),
 * services.nconemap.gov Orthoimagery_Latest: green copper roofs, hips, flats.
 * Night (hd): lit windows, and lamps inside the arcade that wash its brick.
 * Look-only (all rights reserved; nothing rests on it):
 *  https://zsr.wfu.edu/files/Reynolda-Hall.jpg, the front from the north-west.
 *
 * Estimated or doubtful: the garden front's windows and doors repeat the
 * plaza front's; the ranges' outer windows continue the rhythm seen on their
 * plaza ends (five bays, three on the return); the terrace's front wall is unphotographed and kept plain.
 * Left out: lettering and rosettes on the frieze, fluting, balcony
 * scrollwork, the radio masts, banners, benches, roof vents.
 */
import { Part, type V3 } from './mesh'
import { PALETTE, finish } from './palette'
import { type XY, type Face, arc, archBand, archShape, capRing, extrudeShape, flatShape, onFace, prism, rect } from './sea-tacoma-union-station'
import { box, column, quadO, triO } from './nash-tennessee-state-capitol'
import { type Glazing, cornice, emit, offsetRing, pediment, rectS, roundWindow, sash, slab, slope } from './wsnc-wait-chapel'

const L = (h: number) => h - 2.35
const DECK = L(12.3), PLAZA = L(7.9), TERR = L(8.05)

/** A wall panel with round-headed openings through it: front and back faces, reveals and a flat top. */
function arcade(p: Part, f: Face, s0: number, s1: number, arches: number[], w: number, zb: number, z0: number, zs: number, z1: number, t: number, segs: number) {
  const back: Face = { o: onFace(f, 0, 0, -t), n: [-f.n[0], -f.n[1]] }
  const both = (poly: XY[]) => { flatShape(p, f, poly, 0); flatShape(p, back, poly.map(([s, z]) => [-s, z] as XY), 0) }
  let s = s0
  for (const c of [...arches].sort((a, b) => a - b)) {
    both([[s, zb], [c - w / 2, zb], [c - w / 2, zs], [c - w / 2, z1], [s, z1]])
    const a = arc(c, zs, w / 2, 180, 90, segs), b = arc(c, zs, w / 2, 90, 0, segs)
    both([...a, [c, z1], [c - w / 2, z1]])
    both([...b, [c + w / 2, z1], [c, z1]])
    if (z0 > zb) both(rectS(c, w, zb, z0))
    const rim: XY[] = [[c - w / 2, z0], ...a, ...b.slice(1), [c + w / 2, z0]]
    for (let i = 0; i + 1 < rim.length; i++) {
      const [u, v] = [rim[i], rim[i + 1]], m: XY = [c - (u[0] + v[0]) / 2, zs - (u[1] + v[1]) / 2]
      const q = onFace({ o: [0, 0, 0], n: f.n }, m[0], 0)
      quadO(p, onFace(f, u[0], u[1]), onFace(f, v[0], v[1]), onFace(f, v[0], v[1], -t), onFace(f, u[0], u[1], -t), [q[0], q[1], Math.max(-9, Math.min(0, m[1]))])
    }
    s = c + w / 2
  }
  both([[s, zb], [s1, zb], [s1, z1], [s, z1]])
}

/** A hipped roof over a rectangle: ridge along the longer side, closed underneath by a soffit. */
function hip(p: Part, x0: number, y0: number, x1: number, y1: number, ze: number, zr: number) {
  const alongY = y1 - y0 >= x1 - x0, h = Math.min(x1 - x0, y1 - y0) / 2, cx = (x0 + x1) / 2, cy = (y0 + y1) / 2
  const a: V3 = alongY ? [cx, y0 + h, zr] : [x0 + h, cy, zr], b: V3 = alongY ? [cx, y1 - h, zr] : [x1 - h, cy, zr]
  const A: V3 = [x0, y0, ze], B: V3 = [x1, y0, ze], C: V3 = [x1, y1, ze], E: V3 = [x0, y1, ze]
  if (alongY) { triO(p, A, B, a, [0, -1, 1]); triO(p, C, E, b, [0, 1, 1]); quadO(p, B, C, b, a, [1, 0, 1]); quadO(p, E, A, a, b, [-1, 0, 1]) }
  else { triO(p, B, C, b, [1, 0, 1]); triO(p, E, A, a, [-1, 0, 1]); quadO(p, A, B, b, a, [0, -1, 1]); quadO(p, C, E, a, b, [0, 1, 1]) }
}

function build(D: boolean) {
  const brick = new Part(), trim = new Part(), stone = new Part(), copper = new Part(), win = new Part(), dark = new Part()
  const g: Glazing = { trim, win, detail: D }, SEG = D ? 6 : 4
  const N = (y: number, x = 0): Face => ({ o: [x, y, 0], n: [0, 1] }), Sf = (y: number, x = 0): Face => ({ o: [x, y, 0], n: [0, -1] })
  /** Main-floor window: a stone surround with a segmental head and keystone. */
  const mainWindow = (f: Face, s: number, door = false) => {
    const hw = 0.72, zb = door ? DECK : L(13.0), zt = L(15.25)
    const head = (h: number, b: number): XY[] => [[s - h, b], [s + h, b], [s + h, zt + (h - hw)], [s + h * 0.5, zt + 0.17 + (h - hw)], [s, zt + 0.23 + (h - hw)], [s - h * 0.5, zt + 0.17 + (h - hw)], [s - h, zt + (h - hw)]]
    if (D) extrudeShape(stone, f, head(1.08, zb - (door ? 0 : 0.25)), 0, 0.09)
    else flatShape(stone, f, head(1.08, zb - (door ? 0 : 0.25)), 0.03)
    if (D) extrudeShape(stone, f, [[s - 0.16, zt + 0.35], [s + 0.16, zt + 0.35], [s + 0.24, zt + 0.95], [s - 0.24, zt + 0.95]], 0, 0.17)
    flatShape(win, f, head(hw, door ? L(14.6) : zb), D ? 0.12 : 0.07)
    if (door) {
      flatShape(dark, f, rectS(s, hw * 2, DECK, L(14.5)), D ? 0.12 : 0.07)
      if (D) for (const u of [-0.36, 0.36]) flatShape(win, f, rectS(s + u, 0.42, L(13.2), L(14.35)), 0.14)
    } else if (D) { flatShape(trim, f, rectS(s, 0.08, zb, zt + 0.2), 0.15); flatShape(trim, f, rectS(s, hw * 2, L(14.15), L(14.25)), 0.16) }
  }
  const upper = (f: Face, s: number) => sash(g, f, s, 1.3, L(16.7), L(18.6))
  const low = (f: Face, s: number) => sash(g, f, s, 1.3, L(9.0), L(10.7))
  const mid = (f: Face, s: number) => sash(g, f, s, 1.3, L(13.0), L(15.0))
  /** An iron railing on the deck: rail and posts, detail only. */
  const rail = (x0: number, y0: number, x1: number, y1: number, z: number, part = dark, h = 1.0, step = 1.5) => {
    if (!D) return
    const l = Math.hypot(x1 - x0, y1 - y0), n = Math.max(1, Math.round(l / step)), alongX = Math.abs(x1 - x0) > Math.abs(y1 - y0)
    const lo: XY = [Math.min(x0, x1), Math.min(y0, y1)], hi: XY = [Math.max(x0, x1), Math.max(y0, y1)]
    for (const dz of [h - 0.08, 0.12]) box(part, lo[0] - (alongX ? 0 : 0.04), lo[1] - (alongX ? 0.04 : 0), hi[0] + (alongX ? 0 : 0.04), hi[1] + (alongX ? 0.04 : 0), z + dz, z + dz + 0.08)
    for (let k = 0; k <= n; k++) { const x = x0 + ((x1 - x0) * k) / n, y = y0 + ((y1 - y0) * k) / n; box(part, x - 0.05, y - 0.05, x + 0.05, y + 0.05, z, z + h) }
  }

  // ------------------------------------------------------------ main block
  const main = rect(-18.2, -17.2, 18.2, 1.0)
  prism(brick, null, main, 0, L(20.0), 0)
  cornice(trim, main, L(20.0), L(20.9), 0.45, copper)
  const eave = offsetRing(main, 0.42)
  const crown = rect(-12.4, -10.5, 12.4, -5.7)
  slope(copper, eave, L(20.9), crown, L(25.7))
  slab(trim, crown, L(25.6), L(26.0), stone)
  for (const sx of [-1, 1]) {
    // chimneys at the ends of the crown, with a corbelled cap
    const c = rect(sx * 12.1 - 0.95, -10.0, sx * 12.1 + 0.95, -6.4)
    prism(brick, null, c, L(23.5), L(29.6), 0)
    slab(stone, offsetRing(c, 0.15), L(29.6), L(30.2))
    // quoins at the four corners
    for (const y of [1.0, -17.2]) box(stone, sx * 18.2 - 0.45, y - 0.45, sx * 18.2 + 0.45, y + 0.45, 0, L(20.0), null)
  }
  // the white roof railing
  if (D) { rail(-11, -5.9, 11, -5.9, L(26), trim, 1.2, 2); rail(-11, -10.3, 11, -10.3, L(26), trim, 1.2, 2) }
  else for (const y of [-5.9, -10.3]) box(trim, -11, y - 0.08, 11, y + 0.08, L(26.7), L(27.15))
  if (!D) for (const y of [-5.9, -10.3]) for (const x of [-10.9, -5.5, 0, 5.5, 10.9]) box(trim, x - 0.12, y - 0.1, x + 0.12, y + 0.1, L(25.9), L(27.15))

  // garden block: a shallower projection with its own hipped roof
  const garden = rect(-11.9, -22.1, 11.9, -14)
  prism(brick, null, garden, 0, L(19.9), 0)
  cornice(trim, garden, L(19.9), L(20.65), 0.4, copper)
  slope(copper, offsetRing(garden, 0.38), L(20.65), rect(-7.2, -18.0, 7.2, -12.4), L(23.5))
  slab(stone, rect(-7.1, -17.9, 7.1, -12.8), L(23.4), L(23.6))

  // ------------------------------------------------------------ porticoes: north and south
  const portico = (dir: 1 | -1, wall: number, front: number, colY: number, ze: number, zr: number) => {
    const lo = Math.min(wall, front), hi = Math.max(wall, front), f = dir > 0 ? N(wall) : Sf(wall)
    for (const x of [-8.0, -4.85, -1.6, 1.6, 4.85, 8.0]) column(trim, trim, x, colY, 0.55, DECK, ze - 1.75, { segs: D ? 18 : 10, flare: true, capH: 0.5, base: 0.25, ax: 1.35, ay: 1.35 })
    for (const x of [-7.7, 7.7]) box(trim, x - 0.5, wall - 0.2, x + 0.5, wall + 0.2, DECK, ze - 1.75, null)
    box(trim, -8.5, lo + (dir < 0 ? 0.35 : 0), 8.5, hi - (dir > 0 ? 0.35 : 0), ze - 1.75, ze - 0.4)
    pediment(trim, copper, 0, 8.95, front, dir > 0 ? wall - 5.5 : wall + 5, dir, ze, zr, 0.5)
    if (D) { // the modillion course, under the cornice and up the rakes
      for (let k = 0; k <= 26; k++) box(trim, -8.45 + k * 0.65 - 0.12, dir > 0 ? front - 0.36 : front + 0.06, -8.45 + k * 0.65 + 0.12, dir > 0 ? front - 0.06 : front + 0.36, ze - 0.86, ze - 0.6)
      const t: Face = dir > 0 ? N(front - 0.55) : Sf(front + 0.55)
      for (let k = 1; k < 13; k++) for (const sg of [-1, 1]) {
        const x = sg * k * 0.65, z = zr - 0.62 - ((zr - ze) * Math.abs(x)) / 8.95
        extrudeShape(trim, t, [[x - 0.12, z - 0.24], [x + 0.12, z - 0.24], [x + 0.12, z], [x - 0.12, z]], 0, 0.4)
      }
    }
    // five bays behind the columns: doors either side of the middle window
    for (const s of [-6.4, -3.2, 0, 3.2, 6.4]) { upper(f, s); mainWindow(f, s, Math.abs(s) === 3.2) }
  }
  portico(1, 1.0, 5.75, 4.75, L(21.2), L(24.0))
  portico(-1, -22.1, -26.0, -25.0, L(20.75), L(23.4))

  // the bays either side of the north portico
  for (const sx of [-1, 1]) for (const s of [10.5, 13.5, 16.4]) { upper(N(1.0), sx * s); mainWindow(N(1.0), sx * s) }
  for (const sx of [-1, 1]) for (const s of [10.1]) { upper(Sf(-22.1), sx * s); mainWindow(Sf(-22.1), sx * s) }

  // ------------------------------------------------------------ stone arcade and its deck, plaza side
  const FA = 4.5, arcs = [-22.6, -19.6, -16.5, -13.5, -10.5], ZS = L(10.2)
  const deck = (x0: number, y0: number, x1: number, y1: number) => box(stone, x0, y0, x1, y1, L(11.8), DECK)
  box(stone, -26.6, 0.9, 26.6, FA - 0.1, 0, PLAZA); box(stone, -8.6, FA - 0.2, 8.6, 5.6, 0, PLAZA) // the arcade's floor
  deck(-26.6, 0.4, -8.6, FA); deck(8.6, 0.4, 26.6, FA); deck(-8.6, 0.4, 8.6, 5.7)
  for (const sx of [-1, 1]) {
    const a = arcs.map((x) => (sx > 0 ? x : -x)) // N faces: s runs west
    arcade(stone, N(FA), sx > 0 ? -26.6 : 8.6, sx > 0 ? -8.6 : 26.6, a, 2.15, 0, PLAZA, ZS, L(11.8), 0.55, SEG)
    rail(sx * 8.8, FA - 0.2, sx * 26.4, FA - 0.2, DECK)
    for (const x of arcs) low(N(1.0), x * sx)
    // the deck's return along the inner side of each range
    box(brick, sx > 0 ? 22.6 : -26.7, FA - 0.1, sx > 0 ? 26.7 : -22.6, 10.4, 0, DECK, stone)
  }
  arcade(stone, N(5.7), -8.6, 8.6, [-3.35, 0, 3.35], 2.2, 0, PLAZA, ZS, L(11.8), 0.6, SEG)
  for (const sx of [-1, 1]) box(stone, sx * 8.3 - 0.3, 0.9, sx * 8.3 + 0.3, 5.2, 0, L(11.8), null)
  roundWindow(g, N(1.0), 0, 2.0, L(8.4), L(10.2), { bars: 2, lights: 4 })
  for (const s of [-3.35, 3.35]) {
    flatShape(win, N(1.0), archShape(s, 2.0, L(10.1), L(10.2), D ? 10 : 6), 0.06)
    flatShape(dark, N(1.0), rectS(s, 2.0, PLAZA, L(10.0)), 0.06)
    if (D) { extrudeShape(trim, N(1.0), archBand(s, L(10.2), 1.0, 1.2, PLAZA, 10), 0, 0.12); for (const u of [-0.5, 0.5]) flatShape(win, N(1.0), rectS(s + u, 0.5, L(8.7), L(9.8)), 0.09) }
  }
  if (D) for (const [a, b] of [[-7.4, -5.4], [-4.3, -2.2], [-1.0, 1.0], [2.2, 4.3], [5.4, 7.4]]) if (Math.abs(a + b) < 9) rail(a, 5.5, b, 5.5, DECK)

  flatShape(brick, N(1.0), rectS(0, 51, PLAZA, L(11.79)), 0.015)

  // the double stairs: a flight straight out to a landing, then one inward to the plaza
  const flight = (x0: number, x1: number, y0: number, y1: number, zA: number, zB: number, axis: 'x' | 'y', steps: number) => {
    // from zA at the first edge of `axis` to zB at the last
    for (let k = 0; k < steps; k++) {
      const t0 = k / steps, t1 = (k + 1) / steps, z = zA + (zB - zA) * ((k + (zB < zA ? 0.5 : 0.5)) / steps)
      if (axis === 'y') box(stone, x0, y0 + (y1 - y0) * t0, x1, y0 + (y1 - y0) * t1, 0, z)
      else box(stone, Math.min(x0 + (x1 - x0) * t0, x0 + (x1 - x0) * t1), y0, Math.max(x0 + (x1 - x0) * t0, x0 + (x1 - x0) * t1), y1, 0, z)
    }
  }
  const LAND = L(10.55)
  for (const sx of [-1, 1]) {
    flight(sx > 0 ? 5.5 : -8.1, sx > 0 ? 8.1 : -5.5, 5.7, 8.7, DECK, LAND, 'y', D ? 10 : 5)
    box(stone, sx > 0 ? 5.5 : -8.2, 8.7, sx > 0 ? 8.2 : -5.5, 11.1, 0, LAND)
    flight(sx * 5.5, sx * 2.6, 8.9, 11.0, LAND, PLAZA, 'x', D ? 14 : 6)
    if (D) { // stair rails: sloping bars on posts
      const bar = (a: V3, b: V3) => {
        const ax = Math.abs(a[0] - b[0]) > Math.abs(a[1] - b[1]), w = 0.04
        const o = (p: V3, d: number, u: number): V3 => (ax ? [p[0], p[1] + d, p[2] + u] : [p[0] + d, p[1], p[2] + u])
        for (const d of [-w, w]) quadO(dark, o(a, d, 0.92), o(b, d, 0.92), o(b, d, 1.02), o(a, d, 1.02), ax ? [0, d, 0] : [d, 0, 0])
        quadO(dark, o(a, -w, 1.02), o(b, -w, 1.02), o(b, w, 1.02), o(a, w, 1.02), [0, 0, 1]); quadO(dark, o(a, -w, 0.92), o(b, -w, 0.92), o(b, w, 0.92), o(a, w, 0.92), [0, 0, -1])
        for (let k = 0; k <= 4; k++) { const t = k / 4, p: V3 = [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t]; box(dark, p[0] - 0.05, p[1] - 0.05, p[0] + 0.05, p[1] + 0.05, p[2] - 0.15, p[2] + 0.96) }
      }
      for (const x of [5.6, 8.0]) bar([sx * x, 5.7, DECK], [sx * x, 8.7, LAND])
      bar([sx * 8.1, 8.7, LAND], [sx * 8.1, 11.0, LAND]); bar([sx * 8.1, 11.0, LAND], [sx * 5.5, 11.0, LAND])
      for (const y of [8.95, 10.95]) bar([sx * 5.5, y, LAND], [sx * 2.7, y, PLAZA])
    }
  }

  // ------------------------------------------------------------ garden portico's base, terrace
  deck(-8.7, -25.7, 8.7, -21.9)
  arcade(stone, Sf(-25.7), -8.7, 8.7, [-6.4, -3.2, 0, 3.2, 6.4], 2.1, 0, TERR, ZS, L(11.8), 0.55, SEG)
  for (const sx of [-1, 1]) box(stone, sx * 8.4 - 0.3, -25.2, sx * 8.4 + 0.3, -22, 0, L(11.8), null)
  for (const s of [-6.4, -3.2, 0, 3.2, 6.4]) low(Sf(-22.1), s)
  if (D) for (const s of [-6.4, -3.2, 0, 3.2, 6.4]) rail(s - 1.0, -25.5, s + 1.0, -25.5, DECK)
  const terrace = rect(-23, -42.2, 23, -17)
  prism(stone, stone, terrace, 0, TERR, 0)
  slab(stone, rect(-23.1, -42.35, 23.1, -41.9), L(7.7), L(8.45))
  rail(-22.8, -42.1, 22.8, -42.1, L(8.45), dark, 0.9, 2.2)
  // stairs down from the terrace's outer corners
  for (const sx of [-1, 1]) flight(sx * 23, sx * 29.5, -41.6, -38.9, TERR, L(4.4), 'x', D ? 16 : 7)

  // ------------------------------------------------------------ connectors and side ranges, mirrored
  for (const sx of [-1, 1]) {
    const R = (x0: number, y0: number, x1: number, y1: number) => rect(Math.min(sx * x0, sx * x1), y0, Math.max(sx * x0, sx * x1), y1)
    const con = R(18.0, -16.4, 30, 0.6)
    prism(brick, null, con, 0, L(16.7), 0)
    cornice(trim, con, L(16.3), L(17.0), 0.3, copper)
    slope(copper, offsetRing(con, 0.28), L(17.0), R(18.0, -14.9, 30, -5.3), L(20.5))
    capRing(copper, R(18.0, -14.9, 30, -5.3), L(20.5))
    slab(stone, R(18.0, -14.6, 28.4, -6.0), L(20.4), L(20.65)) // grey membrane between the copper slopes
    slab(trim, R(23.4, -12.4, 26.0, -9.4), L(20.6), L(21.5), stone) // its roof plant
    box(brick, ...boxOf(R(13, -20.3, 27, -16)), 0, L(16.4), null)
    slab(stone, offsetRing(R(13, -20.3, 27, -16), 0.1), L(16.4), L(16.75))
    for (const s of [19.9, 22.8]) mid(N(0.6), -sx * s)
    for (const s of [14.5, 17.6, 20.7, 23.8]) { mid(Sf(-20.3), sx * s); low(Sf(-20.3), sx * s) }

    // the long range, gabled along y, with a hipped pavilion at each end
    const range = R(26.7, -25, 38.0, 11)
    prism(brick, null, range, 0, L(16.4), 0)
    const pavs = [R(22.6, 10.4, 38.6, 22.4), R(22.6, -37.2, 38.6, -24.4)]
    for (const r of pavs) prism(brick, null, r, 0, L(16.3), 0)
    for (const r of [range, ...pavs]) cornice(trim, r, L(16.3), L(17.0), 0.35, copper)
    const e = offsetRing(range, 0.33)
    hip(copper, e[0][0], -27, e[1][0], 13, L(17.0), L(20.9))
    for (const r of pavs) { const q = offsetRing(r, 0.33); hip(copper, q[0][0], q[0][1], q[2][0], q[2][1], L(17.0), L(20.4)) }
    // a low pediment in the middle of each pavilion's end
    for (const [dir, y] of [[1, 22.4], [-1, -37.2]] as [1 | -1, number][]) {
      const front = y + dir * 0.4, back = y - dir * 4.5
      pediment(trim, copper, sx * 30.6, 5.0, front, back, dir, L(17.05), L(18.6), 0.35)
      // its tympanum stands forward of the hipped roof behind it
      flatShape(trim, dir > 0 ? N(front - 0.08, sx * 30.6) : Sf(front + 0.08, sx * 30.6), [[-4.6, L(16.7)], [4.6, L(16.7)], [0, L(18.2)]], 0)
    }
    // the shallow hipped projection half-way down the outer side
    const bay = R(36, -13, 39.7, -3)
    prism(brick, null, bay, 0, L(16.3), 0)
    cornice(trim, bay, L(16.3), L(17.0), 0.3, copper)
    { const q = offsetRing(R(32.4, -13, 39.7, -3), 0.28); hip(copper, q[0][0], q[0][1], q[2][0], q[2][1], L(17.0), L(19.6)) }
    for (const y of [5.3, -21.3]) { // the ranges' own chimneys
      const c = rect(sx * 32.5 - 1.4, y - 0.6, sx * 32.5 + 1.4, y + 0.6)
      prism(brick, null, c, L(18), L(22.0), 0); slab(stone, offsetRing(c, 0.12), L(22.0), L(22.4))
    }
    // windows
    const out = (x: number): Face => ({ o: [sx * x, 0, 0], n: [sx, 0] }), inn = (x: number): Face => ({ o: [sx * x, 0, 0], n: [-sx, 0] })
    const two = (f: Face, s: number) => { mid(f, s); low(f, s) }
    const tall = (f: Face, s: number) => { sash(g, f, s, 1.4, L(12.9), L(15.3)); sash(g, f, s, 1.4, L(8.9), L(10.9)) }
    for (const s of [-5.8, -2.6, 0, 2.6, 5.8]) { tall(N(22.4, sx * 30.6), s); tall(Sf(-37.2, sx * 30.6), s) }
    for (const y of [13.0, 16.4, 19.8]) { two(out(38.6), sx * y); two(inn(22.6), -sx * y) }
    for (const y of [-34.6, -30.8, -27.0]) { two(out(38.6), sx * y); two(inn(22.6), -sx * y) }
    for (const y of [8.4, 5.0, 1.6, -1.3, -15, -18.4, -21.8]) two(out(38.0), sx * y)
    for (const y of [-4.8, -8, -11.2]) two(out(39.7), sx * y)
    // the range's doors onto the outer drive are not in any photo and are left out
  }

  // the lamps inside the arcade light its brick at night (hd)
  const arcadeLight = (p: V3, n: V3) => (n[1] > 0.9 && p[1] > 0.9 && p[1] < 1.2 && p[2] < L(11.9) && p[2] > L(7) && Math.abs(p[0]) < 26 ? 0.5 : 0)
  return [
    { part: brick, material: { ...finish('reynolda-brick', 0xbd7b64), floodlight: arcadeLight } },
    { part: trim, material: finish('reynolda-cream', 0xf4ecd8) },
    { part: stone, material: finish('reynolda-limestone', 0xcfc9bf) },
    { part: copper, material: finish('reynolda-green-copper', 0x8fbdae) },
    { part: win, material: PALETTE.window },
    { part: dark, material: finish('reynolda-iron', 0x54504f) },
  ]
}
const boxOf = (r: XY[]): [number, number, number, number] => [r[0][0], r[0][1], r[2][0], r[2][1]]

if (import.meta.main)
  await emit('wsnc-reynolda-hall', 'Reynolda Hall', build, { bearing: 322, height: L(30.2), replaces: ['way/31269041'] }, 8000)
