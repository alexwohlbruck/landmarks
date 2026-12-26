/**
 * Worrell Professional Center (Wake Forest University School of Law),
 * Winston-Salem (1993): procedural, CC0-1.0.
 * bun generators/wsnc-worrell-center.ts writes models/wsnc-worrell-center.glb
 * and models/wsnc-worrell-center.detail.glb (same frame and materials).
 *
 * Identity: OSM way/31274393, "Worrell Professional Center (Wake Forest
 * School of Law)"; the entrance reads "SCHOOL OF LAW / WORRELL PROFESSIONAL
 * CENTER" (p2). The U of wings round the courtyard, the two gabled front
 * wings, the gate pavilions and the west and east annexes all join above
 * ground (lidar), and OSM draws them as one outline: one model.
 *
 * Map frame: x east, y north, z up, metres, turned to bearing 327 (mirror
 * fit of the lidar roof); x = 0 on the courtyard's axis, the entrance front
 * faces -y (south-east). OSM's outline sits about 1.2 m to -x of the lidar;
 * the anchor puts the model on OSM's outline.
 * Ground, in metres above the lidar grid's lowest ground (283.21 m): 7.1 in
 * the courtyard, 3.1 on the west, 9 to 10 on the east, 4 to 8 at the back.
 * L(h) turns those into model heights. y = 0 is where the map stands the model:
 * 0.3 m under the lowest ground its terrain has under the footprint (285.4 m,
 * at the west edge); walls run down to it. Elevation 0.
 *
 * Measured: USGS lidar USGS_LPC_NC_Phase4_Forsyth_2017_LAS_2019 (2017).
 * Main block 50 x 36 m, roof 20.9, parapet 21.6; drum 20 m across, top 27.0;
 * wings 13 m wide, their copper edge rising from 19.7 to 21.1; front wings
 * gabled, eaves 19.6, ridge 23.2, the east one turned 10.4 degrees; entrance
 * block 13.1; courtyard walks 12.2; gate pavilions 13.1, the east one under a
 * barrel vault to 15.9; west annex 16.7 and 12.4; east annex 12.5.
 * Measured from p2 against the lidar heights: window sizes and spacing
 * (3.42 m), string course, cream bay, arcade, entrance piers, drum bands.
 *
 * Photos (evidence):
 *  p1 "Worrell.jpg", Wakemba, CC BY-SA 3.0
 *     https://commons.wikimedia.org/wiki/File:Worrell.jpg
 *     — the court from the road: front, drum, east wing, both gate pavilions.
 *  p2 "Worrell, Wake Forest University.jpg", Boltlm17, CC BY-SA 4.0
 *     https://commons.wikimedia.org/wiki/File:Worrell,_Wake_Forest_University.jpg
 *     — the entrance front square on, in daylight.
 * Aerial: NC OneMap orthoimagery (terms: free and unrestricted use),
 * services.nconemap.gov Orthoimagery_Latest: the copper has turned green
 * since p1; dark flat roofs, the west annex's white roof.
 *
 * Estimated: the wings' upper window band and string course are seen in p1
 * only on the courtyard side and the east front wing, and are repeated round
 * both wings; the lower punched windows continue the front's. The back of
 * the main block repeats the front's windows. No open photo shows the west
 * and east annexes: they are plain brick with a coping. The west pavilion's
 * south side is taken as the east one's.
 * Left out: lettering, the globe lamps on the piers, roof plant, trees.
 */
import { Part, type V3 } from './mesh'
import { PALETTE, finish } from './palette'
import { type XY, type Face, arc, capRing, extrudeShape, flatShape, lathe, prism, rect } from './sea-tacoma-union-station'
import { box, quadO } from './nash-tennessee-state-capitol'
import { emit, offsetRing, parapet, rectS, slab, slope } from './wsnc-wait-chapel'
import { gableRoof } from './wsnc-reynolds-library'

const L = (h: number) => h - 1.9
const PITCH = 3.42

/** Copy `from` into `to`, turned by `deg` counter-clockwise about the origin and moved to (x, y). */
function place(to: Part, from: Part, deg: number, x: number, y: number) {
  const c = Math.cos((deg * Math.PI) / 180), s = Math.sin((deg * Math.PI) / 180)
  for (let i = 0; i < from.pos.length; i += 3) {
    // a Part stores glTF's frame: (x, z, -y)
    const [px, pz, py] = from.pos.slice(i, i + 3), [nx, nz, ny] = from.nrm.slice(i, i + 3)
    to.pos.push(x + px * c + py * s, pz, -(y + px * s - py * c))
    to.nrm.push(nx * c + ny * s, nz, -(nx * s - ny * c))
  }
  to.uv.push(...from.uv)
}

function build(D: boolean) {
  const mk = () => ({ brick: new Part(), cream: new Part(), stone: new Part(), copper: new Part(), roof: new Part(), win: new Part() })
  type Set = ReturnType<typeof mk>
  const M = mk(), { brick, cream, stone, copper, roof, win } = M
  const N = (y: number, x = 0): Face => ({ o: [x, y, 0], n: [0, 1] }), S = (y: number, x = 0): Face => ({ o: [x, y, 0], n: [0, -1] })
  const EW = (sx: number, x: number, y = 0): Face => ({ o: [sx * x, y, 0], n: [sx, 0] })

  /** A punched window: a grey stone surround, a cream frame and, in detail, its horizontal bars. */
  const punched = (m: Set, f: Face, s: number, w: number, z0: number, z1: number, b: number) => {
    if (D) {
      extrudeShape(m.stone, f, rectS(s, w + 2 * b + 0.24, z0 - b - 0.12, z1 + b + 0.12), 0, 0.08)
      extrudeShape(m.cream, f, rectS(s, w + 0.24, z0 - 0.12, z1 + 0.12), 0.08, 0.13)
      flatShape(m.win, f, rectS(s, w, z0, z1), 0.16)
      for (let k = 1; k < 4; k++) { const z = z0 + ((z1 - z0) * k) / 4; flatShape(m.cream, f, rectS(s, w, z - 0.04, z + 0.04), 0.19) }
    } else {
      flatShape(m.stone, f, rectS(s, w + 2 * b + 0.24, z0 - b - 0.12, z1 + b + 0.12), 0.03)
      flatShape(m.win, f, rectS(s, w + 0.1, z0 - 0.05, z1 + 0.05), 0.07)
    }
  }
  const upper = (m: Set, f: Face, s: number) => punched(m, f, s, 1.15, L(17.65), L(19.1), 0.22)
  const middle = (m: Set, f: Face, s: number) => punched(m, f, s, 1.45, L(13.5), L(15.2), 0.1)
  /** The wings' band of windows under the eaves: a light in each bay, with dark brick piers between. */
  const ribbon = (m: Set, f: Face, s: number, w = PITCH - 0.7) => {
    flatShape(m.win, f, rectS(s, w, L(17.15), L(18.95)), 0.05)
    if (D) for (const [a, b, c, d] of [[s, 0.09, 17.15, 18.95], [s, w, 18.35, 18.43], [s, w, 17.72, 17.8]]) flatShape(m.cream, f, rectS(a, b, L(c), L(d)), 0.09)
  }
  const bandBox = (p: Part, r: XY[], d: number, z0: number, z1: number) => slab(p, offsetRing(r, d), L(z0), L(z1))

  // ------------------------------------------------------------ main block
  const main = rect(-25, 11.2, 25, 47.2)
  prism(brick, null, main, 0, L(20.9), 0)
  capRing(roof, main, L(20.9))
  parapet(stone, main, L(20.9), L(21.6), 0.45)
  bandBox(stone, main, 0.12, 17.15, 17.45)
  const bays = [8.5, 11.92, 15.34, 18.76, 22.18]
  for (const sx of [-1, 1]) for (const b of bays) {
    upper(M, S(11.2), sx * b); middle(M, S(11.2), sx * b)
    upper(M, N(47.2), sx * b); middle(M, N(47.2), sx * b); punched(M, N(47.2), sx * b, 1.45, L(9.2), L(11.2), 0.1)
    // tall windows at the back of the arcade
    flatShape(cream, S(11.2), rectS(sx * b, 1.75, L(7.6), L(10.5)), 0.03); flatShape(win, S(11.2), rectS(sx * b, 1.45, L(7.8), L(10.35)), 0.07)
  }
  for (const s of [-5.1, -1.7, 1.7, 5.1]) { upper(M, N(47.2), s); middle(M, N(47.2), s); punched(M, N(47.2), s, 1.45, L(9.2), L(11.2), 0.1) }

  // drum: a glazed band under a brick ring between stone courses
  const DX = 0.4, DY = 29.2, SEG = D ? 56 : 32
  const cyl = (p: Part, r: number, z0: number, z1: number) => lathe(p, DX, DY, [[r, L(z0)], [r, L(z1)]], SEG)
  const ring = (r: number) => arc(DX, DY, r, 0, 360, SEG).slice(0, -1)
  cyl(stone, 9.75, 20.9, 21.7); cyl(win, 9.65, 21.7, 24.5)
  for (let k = 0; k < (D ? 32 : 16); k++) {
    const a = (k * 2 * Math.PI) / (D ? 32 : 16), f: Face = { o: [DX + 9.6 * Math.cos(a), DY + 9.6 * Math.sin(a), 0], n: [Math.cos(a), Math.sin(a)] }
    extrudeShape(k % 2 ? cream : stone, f, rectS(0, D ? (k % 2 ? 0.14 : 0.5) : 0.6, L(21.6), L(24.5)), 0, 0.17)
  }
  capRing(stone, ring(10.2), L(24.5), false); cyl(stone, 10.2, 24.5, 24.85); capRing(stone, ring(10.2), L(24.85))
  cyl(brick, 10.05, 24.85, 26.3)
  capRing(stone, ring(10.17), L(26.3), false); cyl(stone, 10.17, 26.3, 27.0)
  const o = ring(10.17), i = ring(9.75)
  for (let k = 0; k < o.length; k++) {
    const j = (k + 1) % o.length
    quadO(stone, [...o[k], L(27)], [...o[j], L(27)], [...i[j], L(27)], [...i[k], L(27)], [0, 0, 1])
    quadO(stone, [...i[k], L(26.55)], [...i[j], L(26.55)], [...i[j], L(27)], [...i[k], L(27)], [DX - i[k][0], DY - i[k][1], 0])
  }
  capRing(roof, i, L(26.55))

  // the cream bay over the entrance, between brick pilasters
  const BY = 10.3, bay = S(BY)
  box(cream, -4.4, BY, 4.4, 11.4, L(12.9), L(20.4))
  const piece = (s0: number, s1: number, z0: number, z1: number, d = 0.55) => box(cream, s0, BY - d, s1, BY + 0.05, L(z0), L(z1))
  piece(-4.4, -2.95, 12.95, 20.4); piece(2.95, 4.4, 12.95, 20.4)
  piece(-2.95, 2.95, 19.5, 20.4); piece(-2.95, 2.95, 15.0, 16.3)
  box(cream, -3.1, BY - 0.95, 3.1, BY - 0.5, L(19.5), L(20.1)); box(cream, -3.1, BY - 0.95, 3.1, BY - 0.5, L(15.0), L(15.55))
  flatShape(win, bay, rectS(0, 5.9, L(16.3), L(19.5)), 0.03); flatShape(win, bay, rectS(0, 5.9, L(13.0), L(15.0)), 0.03)
  for (const s of [-1, 1]) { piece(s - 0.13, s + 0.13, 16.3, 19.5, 0.22); piece(s - 0.13, s + 0.13, 13.0, 15.0, 0.22) }
  piece(-2.95, 2.95, 16.85, 17.1, 0.2)
  if (D) for (const z of [17.65, 18.2, 18.75, 13.6, 14.2]) flatShape(cream, bay, rectS(0, 5.9, L(z), L(z + 0.07)), 0.06)
  for (const sx of [-1, 1]) {
    const a = sx > 0 ? 4.4 : -5.9
    box(brick, a, 10.75, a + 1.5, 11.3, L(12.9), L(20.75))
    box(stone, a - 0.03, 10.68, a + 1.53, 11.3, L(19.85), L(20.25)); box(stone, a - 0.03, 10.62, a + 1.53, 11.3, L(17.15), L(17.45))
  }

  // ------------------------------------------------------------ entrance block, arcade and terrace
  const FL = L(7.6), EY = 5.9
  box(stone, -25, 5.0, 25, 11.3, 0, FL)
  box(stone, -7.4, 4.3, 7.4, 5.1, 0, FL - 0.18)
  box(brick, -7.1, EY, 7.1, 11.3, L(10.5), L(12.85), null)
  slab(stone, rect(-7.17, EY - 0.07, 7.17, 11.2), L(12.85), L(13.1))
  slab(stone, rect(-7.15, EY - 0.05, 7.15, 11.2), L(11.95), L(12.15))
  box(stone, -6.15, EY - 0.05, 6.15, EY + 0.6, L(10.48), L(10.92))
  for (const sx of [-1, 1]) {
    for (const [a, b] of [[2.75, 4.0], [5.9, 7.1]]) box(brick, sx > 0 ? a : -b, EY, sx > 0 ? b : -a, EY + 1.15, FL - 0.1, L(10.5), null)
    box(brick, sx > 0 ? 5.9 : -7.1, 9.3, sx > 0 ? 7.1 : -5.9, 11.2, FL - 0.1, L(10.5), null)
    box(stone, sx > 0 ? 4.0 : -5.9, EY + 0.25, sx > 0 ? 5.9 : -4.0, EY + 0.75, FL - 0.1, L(8.05))
  }
  box(cream, -2.8, EY + 0.75, 2.8, EY + 1.1, FL - 0.1, L(10.5), null)
  const doors = S(EY + 0.75)
  for (const c of [-1.83, 0, 1.83]) {
    flatShape(win, doors, rectS(c, 1.6, L(9.85), L(10.35)), 0.04)
    for (const u of [-0.42, 0.42]) flatShape(win, doors, rectS(c + u, 0.58, L(7.95), L(9.6)), 0.04)
    if (D) for (const u of [-0.42, 0.42]) flatShape(cream, doors, rectS(c + u, 0.58, L(8.4), L(8.5)), 0.07)
  }
  // the arcade: a cream fascia on square piers, a pier between each pair of bays
  const fascia = (x0: number, y0: number, x1: number, y1: number) => { box(cream, x0, y0, x1, y1, L(10.7), L(12.0), null); slab(cream, rect(x0 - 0.05, y0 - 0.05, x1 + 0.05, y1 + 0.05), L(12.0), L(12.2), roof) }
  const post = (x: number, y: number, z = FL - 0.1) => box(cream, x - 0.35, y - 0.35, x + 0.35, y + 0.35, z, L(10.7), null)
  for (const sx of [-1, 1]) {
    fascia(sx > 0 ? 7.1 : -25.5, 8.1, sx > 0 ? 25.5 : -7.1, 11.3)
    for (let k = 0; k < 4; k++) post(sx * (10.21 + k * PITCH), 8.5)
    // the walk along each wing, and the link across the front to the gate pavilion
    fascia(sx > 0 ? 23.4 : -25.6, -21.4, sx > 0 ? 25.6 : -23.4, 8.1)
    box(stone, sx > 0 ? 23.2 : -25.6, -21.4, sx > 0 ? 25.6 : -23.2, 5.1, 0, L(7.4))
    for (let k = 0; k <= 8; k++) post(sx * 23.8, 8.5 - k * PITCH, 0)
    const lx0 = sx > 0 ? 11.6 : -25.6, lx1 = sx > 0 ? 25.6 : -11.6
    fascia(lx0, -31.5, lx1, -21.4)
    for (let k = 0; k <= 3; k++) post(sx * (12.0 + k * PITCH), -21.8, 0)
    for (const y of [-25.2, -28.6]) post(sx * 12.0, y, 0)
    box(brick, lx0 + (sx > 0 ? 3.5 : 0), -31.4, lx1 - (sx > 0 ? 0 : 3.5), -24.3, 0, L(10.75), null)
  }

  // ------------------------------------------------------------ the wings either side of the court
  for (const sx of [-1, 1]) {
    const w = rect(sx > 0 ? 25.55 : -38.6, sx > 0 ? -30.2 : -28.5, sx > 0 ? 38.6 : -25.55, 36.6)
    prism(brick, null, w, 0, L(19.5), 0)
    bandBox(stone, w, 0.1, 16.75, 17.05)
    // no gap where the wing stands against the main block
    box(brick, sx > 0 ? 24.9 : -25.9, 11.3, sx > 0 ? 25.9 : -24.9, 36.5, 0, L(20.85), roof)
    // the copper edge: a fascia, then a slope up to a lip round the flat roof
    const e = offsetRing(w, 0.4), lip = offsetRing(w, -0.75)
    capRing(copper, e, L(19.3), false); slope(copper, e, L(19.3), e, L(19.75)); slope(copper, e, L(19.75), lip, L(21.15))
    slope(copper, lip, L(21.15), offsetRing(w, -1.0), L(20.7)); capRing(roof, offsetRing(w, -1.0), L(20.7))
    for (let k = 0; k < 9; k++) { const y = 6.2 - k * PITCH, f: Face = { o: [sx * 25.55, 0, 0], n: [-sx, 0] }; ribbon(M, f, -sx * y); middle(M, f, -sx * y) }
    for (let k = 0; k < 18; k++) {
      const y = 33.8 - k * PITCH, f = EW(sx, 38.6)
      ribbon(M, f, sx * y); middle(M, f, sx * y)
    }
    for (const s of [-3.42, 0, 3.42]) { const f = N(36.6, sx * 32.1); ribbon(M, f, s); middle(M, f, s) }
  }

  // ------------------------------------------------------------ the two gabled front wings
  const frontWing = (len: number, deg: number, cx: number, cy: number, inner: 1 | -1, skipN: (u: number) => boolean) => {
    const m = mk(), h = len / 2, b = rect(-h + 0.5, -6.6, h - 0.5, 6.6)
    prism(m.brick, null, b, 0, L(19.37), 0)
    slab(m.stone, offsetRing(b, 0.1), L(16.75), L(17.05))
    gableRoof(m.copper, m.cream, m.brick, 'x', -h, h, -7.3, 7.3, L(19.6), L(23.25), { lip: 0.5, band: 0.3 })
    const n = Math.floor((len - 5) / PITCH)
    for (let k = 0; k < n; k++) {
      const u = (k - (n - 1) / 2) * PITCH
      ribbon(m, S(-6.6), u); middle(m, S(-6.6), u)
      if (!skipN(u)) { ribbon(m, N(6.6), -u); middle(m, N(6.6), -u) }
    }
    for (const s of [-1.71, 1.71]) middle(m, EW(-inner, h - 0.5), s)
    for (const k of Object.keys(m) as (keyof Set)[]) place(M[k], m[k], deg, cx, cy)
  }
  frontWing(45, 0, -37, -32, 1, (u) => u > -3.5 && u < 13)
  frontWing(51.7, -10.4, 40.4, -36.6, -1, (u) => u > -18.5 && u < 0)

  // ------------------------------------------------------------ gate pavilions
  for (const sx of [-1, 1]) {
    const x0 = sx > 0 ? 7.4 : 8.4, x1 = 14.6, y0 = -39.3, y1 = -31.4
    const X = (a: number, b: number): [number, number] => (sx > 0 ? [a, b] : [-b, -a])
    const pier = (a: number, b: number, c: number, d: number) => { const [p, q] = X(a, b); box(stone, p, c, q, d, 0, L(10.45), null) }
    pier(x0, x0 + 1, y0, -37.7); pier(x0, x0 + 1, -34.0, y1) // either side of the way through
    pier(x0 + 2.8, x0 + 3.7, y0, y0 + 0.9); pier(12.9, x1, y0, y1)
    { const [p, q] = X(x0 + 0.9, 13); box(stone, p, y0 + 0.05, q, y0 + 0.75, 0, L(8.3)) } // the sill wall under the south openings
    const [p, q] = X(x0, x1), r = rect(p, y0, q, y1)
    box(stone, p, y0, q, y1, L(10.45), L(11.2))
    box(brick, p, y0, q, y1, L(11.2), L(12.65), null)
    slab(stone, offsetRing(r, 0.03), L(12.0), L(12.25)); slab(stone, offsetRing(r, 0.05), L(12.65), L(13.1), roof)
    // lintels
    { const [a, b] = X(x0 + 0.7, 13.2); box(roof, a, y0 - 0.05, b, y0 + 0.4, L(10.42), L(10.78)) }
    { const [a, b] = X(x0 - 0.05, x0 + 0.4); box(roof, a, -38.1, b, -33.6, L(10.42), L(10.78)) }
    if (sx > 0) { // barrel vault, its end over the gateway
      const C = -35.35, R = 2.95, pts = arc(C, L(13.05), R, 0, 180, D ? 20 : 12), xa = 7.95, xb = 15.2
      for (let k = 0; k + 1 < pts.length; k++) {
        const [a, b] = [pts[k], pts[k + 1]], nn = (v: XY): V3 => [0, (v[0] - C) / R, (v[1] - L(13.05)) / R]
        const A: V3 = [xa, ...a], B: V3 = [xb, ...a], Cc: V3 = [xb, ...b], E: V3 = [xa, ...b]
        copper.tri(A, B, Cc, undefined, undefined, undefined, [nn(a), nn(a), nn(b)]); copper.tri(A, Cc, E, undefined, undefined, undefined, [nn(a), nn(b), nn(b)])
      }
      flatShape(copper, EW(-1, -xa), pts.map(([y, z]) => [-y, z] as XY), 0)
      if (D) for (let j = 0; j <= 10; j++) { // the vault's standing seams
        const x = xa + 0.02 + j * 0.62, big = arc(C, L(13.05), R + 0.07, 0, 180, 20), f: Face = EW(1, x + 0.06)
        const hoop = [...big, ...pts.slice().reverse()].map(([y, z]) => [y, z] as XY)
        extrudeShape(copper, f, hoop, -0.06, 0); flatShape(copper, EW(-1, -x), hoop.map(([y, z]) => [-y, z] as XY), 0)
      }
    } else { // a small pyramid skylight, set square to the diagonal
      const c: XY = [-10.9, -35.3], d = 2.0, dia: XY[] = [[c[0], c[1] - d], [c[0] + d, c[1]], [c[0], c[1] + d], [c[0] - d, c[1]]]
      slab(stone, dia, L(13.1), L(13.5))
      for (let k = 0; k < 4; k++) win.tri([...(offsetRing(dia, -0.2)[k]), L(13.5)], [...(offsetRing(dia, -0.2)[(k + 1) % 4]), L(13.5)], [c[0], c[1], L(14.4)])
    }
  }

  // ------------------------------------------------------------ annexes: plain, no open photo shows them
  const annex = (x0: number, y0: number, x1: number, y1: number, zr: number, zp: number, top: Part) => {
    const r = rect(x0, y0, x1, y1)
    prism(brick, null, r, 0, L(zr), 0); capRing(top, r, L(zr)); parapet(stone, r, L(zr), L(zp), 0.45)
  }
  annex(-50.6, -24.5, -38.5, 31, 11.6, 12.4, roof)
  annex(-67.6, -8.8, -50.0, 34.3, 16.1, 16.7, cream)
  annex(38.5, 2.0, 62.2, 19.4, 12.0, 12.6, roof)

  return [
    { part: brick, material: finish('worrell-brick', 0xc98a6a) },
    { part: cream, material: finish('worrell-cream', 0xf4ecd8) },
    { part: stone, material: finish('worrell-limestone', 0xc9c5bd) },
    { part: copper, material: finish('worrell-green-copper', 0x8fbdae) },
    { part: roof, material: PALETTE.roof },
    { part: win, material: PALETTE.window },
  ]
}

if (import.meta.main)
  await emit('wsnc-worrell-center', 'Worrell Professional Center', build, { bearing: 327, height: L(27), replaces: ['way/31274393'] }, 6500)
