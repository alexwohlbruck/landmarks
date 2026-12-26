/**
 * Millennium Center, Winston-Salem: the former main post office and federal
 * building, 101 West Fifth Street. Procedural, CC0-1.0.
 * bun generators/wsnc-millennium-center.ts writes models/wsnc-millennium-center.glb
 * and models/wsnc-millennium-center.detail.glb (same frame and materials).
 *
 * Identity: OSM relation/5694334, an unnamed building with two light wells
 * between Fifth, Trade and Liberty Streets, across Fifth Street from the
 * Clark Campbell Transportation Center. The photos below name it, and its
 * plan and roof match them. It stands alone.
 *
 * Map frame: x east, y north, z up, metres, turned to bearing 353.7, read from
 * the lidar and the aerial; the origin is the plan's middle. The OSM outline's
 * south edge is skewed by about 1.5 m against both, and is squared here.
 * Ground: falls about 2 m from Trade Street (west) to Liberty Street (east),
 * so the base course shows on the east and is buried on the west. y = 0 is
 * the lowest ground. Elevation 0.
 *
 * Measured: USGS lidar USGS_LPC_NC_Phase4_Forsyth_2017_LAS_2019 (2017); L(h)
 * turns metres above that grid's lowest ground (283.52 m) into model heights.
 * Parapet 14.3, flat roof 12.8, green roof's ridge 15.7, middle block 15.7
 * (parapet 16.3), well floors 8.5, stair house 16.4, chimney 20.2, rear dock
 * 6.0, portico floor 2.6. Column pitch 3.86 m and every height and width of
 * the front are measured on m1, scaled between the floor and the parapet; the
 * Liberty Street bays on m4 and the Trade Street door bay on m5, by
 * perspective, to about 0.3 m.
 *
 * Photos (evidence):
 *  m1 "Post office and federal building, Winston-Salem, 2025-02-28.jpg", Cbaile19, CC0
 *     https://commons.wikimedia.org/wiki/File:Post_office_and_federal_building,_Winston-Salem,_2025-02-28.jpg
 *     — the middle of the front, square on.
 *  m2 "Post office and federal building, Winston-Salem, 2025-02-28-2.jpg", Cbaile19, CC0
 *     https://commons.wikimedia.org/wiki/File:Post_office_and_federal_building,_Winston-Salem,_2025-02-28-2.jpg
 *     — the whole front from the south-west: ten columns.
 *  m3 "Post office and federal building, Winston-Salem, 2025-02-28-1.jpg", Cbaile19, CC0
 *     https://commons.wikimedia.org/wiki/File:Post_office_and_federal_building,_Winston-Salem,_2025-02-28-1.jpg
 *     — from the south-east.
 *  m4 "Millennium Center (Old Federal Building), Winston-Salem, NC (49031247127).jpg", Warren LeMay, CC0
 *     https://commons.wikimedia.org/wiki/File:Millennium_Center_(Old_Federal_Building),_Winston-Salem,_NC_(49031247127).jpg
 *     — the front and the Liberty Street side.
 *  m5 "Millennium Center (Old Federal Building), Winston-Salem, NC (49030513503).jpg", Warren LeMay, CC0
 *     https://commons.wikimedia.org/wiki/File:Millennium_Center_(Old_Federal_Building),_Winston-Salem,_NC_(49030513503).jpg
 *     — the Trade Street door between paired pilasters.
 *  m6 "Capital, post office and federal building, Winston-Salem, 2025-02-28.jpg", Cbaile19, CC0
 *     https://commons.wikimedia.org/wiki/File:Capital,_post_office_and_federal_building,_Winston-Salem,_2025-02-28.jpg
 *  m7 "Millennium Center, Winston-Salem (January 2023).jpg", DiscoA340, CC BY-SA 4.0
 *     https://commons.wikimedia.org/wiki/File:Millennium_Center,_Winston-Salem_(January_2023).jpg
 * Aerial: NC OneMap orthoimagery (terms: free and unrestricted use),
 * services.nconemap.gov Orthoimagery_Latest: roofs, wells, rear dock.
 *
 * Estimated or doubtful: no photo shows the rear, the wells or Trade Street
 * beyond its third window. Trade Street's windows carry on at the spacing
 * seen; the rear is left plain. The portico's depth (2.6 m behind the columns'
 * axis) and the flagpole's height are scaled from m1 and m2.
 * Colour: the portico's back wall, always in the entablature's shadow in the
 * photos, takes a darker tone of the limestone so that the columns stand clear
 * of it; the bronze door leaves and the flagpole share it, as do the low model's
 * balustrade openings.
 * Left out: the capitals' leaves, the carving round the corner windows and in
 * the wave band, glazing bars beyond each window's cross and fan, the awnings'
 * lettering, the flag, street railings and window air conditioners.
 */
import { Part } from './mesh'
import { PALETTE, finish } from './palette'
import { type XY, type Face, arc, archBand, capRing, extrudeShape, flatShape, lathe, onFace, prism, rect } from './sea-tacoma-union-station'
import { box, quadO } from './nash-tennessee-state-capitol'
import { edgeFace, emit, offsetRing, parapet, rectS } from './wsnc-wait-chapel'
import { block } from './wsnc-forsyth-courthouse'
import { type Op, cutWall, frame, head, outline } from './wsnc-sawtooth-center'

const L = (h: number) => h - 0.5
const F = L(2.6) // the portico floor and the top of the base course
const W = -28.2, E = 28.2, S = -22.8, N = 23
const P = 3.86, PX = 5.5 * P // column pitch; the portico's half width
const BACK = -19.25, SE = S + 0.45, CY = SE + 0.5 // portico wall, entablature face over the columns, columns' axis
const CAPB = F + 7.75, ARCH = F + 8.85, CORN = F + 10.02, PARB = F + 10.65, TOP = F + 11.7

function build(D: boolean) {
  const stone = new Part(), green = new Part(), win = new Part(), copper = new Part(), shade = new Part(), globe = new Part()
  const seg = D ? 12 : 8

  // the walls' openings
  const upper = (s: number): Op => ({ s, w: 1.6, z0: F + 6.53, zs: F + 8.4, rise: 0 })
  const arched = (s: number, z0 = F + 0.99): Op => ({ s, w: 2.13, z0, zs: F + 3.42, rise: 1.065 })
  const REV = 0.32
  /** A green timber window: its frame, middle post and bars. */
  const glazing = (f: Face, o: Op, door = false) => {
    const d = -REV + 0.05, n = seg
    if (!D) { flatShape(green, f, outline(o, 6), 0.03); flatShape(win, f, outline(o, 6, 0.17), 0.07); if (o.rise) flatShape(green, f, rectS(o.s, o.w - 0.1, o.zs - 0.22, o.zs), 0.09); return }
    frame(green, f, o, 0.13, d, n)
    const e = o.w / 2 - 0.05, zt = o.rise ? o.zs - 0.3 : o.zs
    if (o.rise) {
      block(green, f, o.s - e, o.s + e, zt, o.zs + 0.02, -REV, -REV + 0.16)
      for (const a of [36, 72, 108, 144]) { // the fan
        const c = Math.cos((a * Math.PI) / 180), q = Math.sin((a * Math.PI) / 180), h = 0.03, r0 = 0.45, r1 = o.w / 2 - 0.1
        flatShape(green, f, [[o.s + c * r0 - q * h, o.zs + q * r0 + c * h], [o.s + c * r0 + q * h, o.zs + q * r0 - c * h], [o.s + c * r1 + q * h, o.zs + q * r1 - c * h], [o.s + c * r1 - q * h, o.zs + q * r1 + c * h]], d)
      }
      flatShape(green, f, archBand(o.s, o.zs, 0.42, 0.5, o.zs, 8), d)
    }
    if (door) return
    flatShape(green, f, rectS(o.s, 0.2, o.z0, zt), d + 0.01)
    const rows = o.rise ? 4 : 3
    for (let k = 1; k < rows; k++) { const z = o.z0 + ((zt - o.z0) * k) / rows; flatShape(green, f, rectS(o.s, o.w - 0.2, z - 0.025, z + 0.025), d) }
    for (const u of [-1, 1]) flatShape(green, f, rectS(o.s + u * o.w * 0.25, 0.05, o.z0, zt), d)
  }
  /** The carved stone surround and balustraded apron of a corner window. */
  const surround = (f: Face, o: Op) => {
    const b = 0.36, r = o.w / 2
    extrudeShape(stone, f, archBand(o.s, o.zs, r, r + b, F + 0.15, seg), 0, 0.1)
    block(stone, f, o.s - r - b - 0.08, o.s + r + b + 0.08, o.z0 - 0.15, o.z0, 0, 0.2)
    if (D) for (let k = 0; k < 6; k++) { const s = o.s - r + (o.w * (k + 0.5)) / 6; extrudeShape(stone, f, [[s - 0.06, F + 0.2], [s + 0.06, F + 0.2], [s + 0.1, F + 0.42], [s + 0.05, F + 0.8], [s - 0.05, F + 0.8], [s - 0.1, F + 0.42]], 0, 0.1) }
  }
  /** A storeyed wall: arched windows below the wave band, square ones above. */
  const wall = (f: Face, s0: number, s1: number, lo: Op[], hi: Op[], base: Op[] = [], zt = ARCH + 0.02, p = stone) => {
    cutWall(p, f, s0, s1, 0, () => F, D ? base : [], REV, win, 1)
    cutWall(p, f, s0, s1, F, () => F + 6.28, D ? lo : [], REV, win, seg)
    cutWall(p, f, s0, s1, F + 6.28, () => zt, D ? hi : [], REV, win, 1)
    for (const o of [...lo, ...hi]) glazing(f, o)
    for (const o of base) if (!D) flatShape(win, f, outline(o, 1), 0.05)
    if (D) for (const o of lo) if (o.z0 > F + 0.9) block(stone, f, o.s - 1.2, o.s + 1.2, o.z0 - 0.14, o.z0, 0, 0.1)
    // the wave band, and the ledge on the base course
    block(p, f, s0, s1, F + 6.18, F + 6.4, 0, D ? 0.06 : 0.05)
    if (D) for (let k = 0, m = Math.floor((s1 - s0) / 0.42); k < m; k++) { const s = s0 + ((s1 - s0) * (k + 0.5)) / m; extrudeShape(p, f, [[s - 0.12, F + 6.24], [s + 0.12, F + 6.24], [s, F + 6.35]], 0.06, 0.1, true) }
  }
  /** A Corinthian pilaster: base, shaft and a flaring capital. */
  const pilaster = (f: Face, s: number, w = 0.95, d = 0.2, p = stone) => {
    block(p, f, s - w / 2 - 0.15, s + w / 2 + 0.15, F, F + 0.22, 0, d + 0.14)
    if (D) block(p, f, s - w / 2 - 0.07, s + w / 2 + 0.07, F + 0.22, F + 0.42, 0, d + 0.07)
    block(p, f, s - w / 2, s + w / 2, F + 0.2, CAPB, 0, d)
    extrudeShape(p, f, [[s - w / 2, CAPB], [s + w / 2, CAPB], [s + w / 2 + 0.16, ARCH - 0.16], [s - w / 2 - 0.16, ARCH - 0.16]], 0, d + 0.08)
    block(p, f, s - w / 2 - 0.22, s + w / 2 + 0.22, ARCH - 0.17, ARCH, 0, d + 0.16)
    if (D) { block(p, f, s - w / 2 - 0.04, s + w / 2 + 0.04, CAPB - 0.06, CAPB + 0.04, 0, d + 0.05); for (const [z, m, q] of [[CAPB + 0.08, 3, 0.36], [CAPB + 0.42, 2, 0.4]]) for (let k = 0; k < m; k++) { const x = s + (k - (m - 1) / 2) * (w / m) * 1.06; extrudeShape(p, f, [[x - 0.11, z], [x + 0.11, z], [x + 0.15, z + q - 0.08], [x, z + q], [x - 0.15, z + q - 0.08]], 0, d + 0.16) } }
  }

  // ------------------------------------------------------------ Fifth Street
  const Sf: Face = { o: [0, S, 0], n: [0, -1] }, Bf: Face = { o: [0, BACK, 0], n: [0, -1] }
  for (const u of [-1, 1]) {
    const c = (u * (E + PX)) / 2, a = arched(c)
    wall(Sf, u < 0 ? W : PX, u < 0 ? -PX : E, [a], [upper(c)])
    surround(Sf, a)
    // the pavilion's inner side, with the end pilaster of the row
    const f: Face = { o: [u * PX, (S + BACK) / 2, 0], n: [-u, 0] }, h = (BACK - S) / 2
    flatShape(stone, f, [[-h, 0], [h, 0], [h, ARCH + 0.02], [-h, ARCH + 0.02]], 0)
    pilaster(f, u < 0 ? S - (S + BACK) / 2 + (CY - S) : (S + BACK) / 2 - CY, 0.9, 0.24)
  }
  const bays = Array.from({ length: 11 }, (_, i) => (i - 5) * P)
  const isDoor = (s: number) => Math.abs(s) < P + 0.1
  wall(Bf, -PX, PX, bays.map((s) => (isDoor(s) ? arched(s, F) : arched(s))).filter((o) => !isDoor(o.s)), bays.map(upper), [], ARCH + 0.02, shade)
  for (const s of bays.filter(isDoor)) { // three bronze doors in green frames under their fanlights
    const o = arched(s, F)
    // the portico wall is whole behind the doors; they stand on it as a frame with their leaves set in
    extrudeShape(green, Bf, archBand(s, o.zs, 0.92, 1.065, F, seg), 0, 0.16)
    flatShape(win, Bf, [...head({ ...o, w: 1.84, rise: 0.92 }, seg).reverse(), [s - 0.92, o.zs], [s + 0.92, o.zs]], 0.05)
    block(green, Bf, s - 1.08, s + 1.08, o.zs - 0.42, o.zs + 0.04, 0, 0.24)
    flatShape(green, Bf, rectS(s, 1.86, F, o.zs - 0.4), 0.04)
    flatShape(shade, Bf, rectS(s, 1.56, F + 0.03, o.zs - 0.55), 0.08)
    if (D) {
      flatShape(green, Bf, rectS(s, 0.05, F + 0.03, o.zs - 0.55), 0.1)
      for (const u of [-0.39, 0.39]) if (s === 0) flatShape(win, Bf, rectS(s + u, 0.5, F + 1.1, F + 2.4), 0.11)
      else for (const [a, b] of [[0.3, 1.0], [1.2, 2.45]]) block(shade, Bf, s + u - 0.25, s + u + 0.25, F + a, F + b, 0.08, 0.12)
      for (const a of [22, 45, 67, 90, 113, 135, 158]) { const c = Math.cos((a * Math.PI) / 180), q = Math.sin((a * Math.PI) / 180), h = 0.02; flatShape(shade, Bf, [[s + c * 0.2 - q * h, o.zs + q * 0.2 + c * h + 0.04], [s + c * 0.2 + q * h, o.zs + q * 0.2 - c * h + 0.04], [s + c * 0.88 + q * h, o.zs + q * 0.88 - c * h], [s + c * 0.88 - q * h, o.zs + q * 0.88 + c * h]], 0.08) }
    }
  }
  for (let i = 0; i < 10; i++) {
    const s = (i - 4.5) * P
    pilaster(Bf, s, 0.95, 0.22, shade)
    // the columns: attic base, swelling shaft, two tiers of leaves and an abacus
    box(stone, s - 0.63, CY - 0.63, s + 0.63, CY + 0.63, F, F + 0.18)
    lathe(stone, s, CY, D ? [[0.6, F + 0.18], [0.61, F + 0.28], [0.52, F + 0.36], [0.55, F + 0.46], [0.475, F + 0.52], [0.475, F + 2.9], [0.42, CAPB - 0.06], [0.47, CAPB - 0.02], [0.42, CAPB + 0.04], [0.44, CAPB + 0.4], [0.56, CAPB + 0.8], [0.62, ARCH - 0.16]] : [[0.57, F + 0.18], [0.475, F + 0.5], [0.42, CAPB], [0.62, ARCH - 0.16]], D ? 16 : 10)
    box(stone, s - 0.66, CY - 0.66, s + 0.66, CY + 0.66, ARCH - 0.17, ARCH)
    if (D) for (const [r, z, q, m, off] of [[0.46, CAPB + 0.06, 0.36, 8, 0], [0.5, CAPB + 0.4, 0.38, 8, 22.5]] as const) for (let k = 0; k < m; k++) {
      const a = ((off + (k * 360) / m) * Math.PI) / 180, n: XY = [Math.cos(a), Math.sin(a)]
      extrudeShape(stone, { o: [s, CY, 0], n }, [[-0.12, z], [0.12, z], [0.16, z + q - 0.08], [0, z + q], [-0.16, z + q - 0.08]], r - 0.12, r + 0.1)
    }
    if (D) for (const [u, v] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) box(stone, s + u * 0.52 - 0.13, CY + v * 0.52 - 0.13, s + u * 0.52 + 0.13, CY + v * 0.52 + 0.13, ARCH - 0.46, ARCH - 0.16)
    if (D) extrudeShape(stone, { o: [0, SE, 0], n: [0, -1] }, arc(s, F + 9.45, 0.2, 0, 360, 10).slice(0, -1), 0, 0.07)
  }
  // portico floor, its front wall, and the steps between the lamp pedestals
  quadO(stone, [-PX, S + 0.1, F], [PX, S + 0.1, F], [PX, BACK, F], [-PX, BACK, F], [0, 0, 1])
  {
    const f: Face = { o: [0, S + 0.1, 0], n: [0, -1] }, cellar = [4, 5].map((k): Op => ({ s: k * P, w: 1.5, z0: F - 1.25, zs: F - 0.35, rise: 0 })) // west of the steps the ground is too high for any
    cutWall(stone, f, -PX, PX, 0, () => F, D ? cellar : [], REV, win, 1)
    if (!D) for (const o of cellar) flatShape(win, f, outline(o, 1), 0.05)
    const n = D ? 7 : 4, run = 2.3, H = 10
    for (let k = 0; k < n; k++) box(stone, -H, S + 0.1 - (run * (k + 1)) / n, H, S + 0.12 - (run * k) / n, 0, F - ((F - 1.25) * k) / n)
    for (const u of [-1, 1]) {
      box(stone, u * (H + 0.65) - 0.7, S - 1.5, u * (H + 0.65) + 0.7, S + 0.12, 0, F + 0.02)
      const x = u * (H + 0.65), y = S - 0.75
      lathe(green, x, y, D ? [[0.42, F], [0.42, F + 0.1], [0.2, F + 0.3], [0.17, F + 0.6], [0.13, F + 0.75], [0.12, F + 2.0], [0.24, F + 2.22], [0.12, F + 2.32]] : [[0.4, F], [0.18, F + 0.35], [0.13, F + 2.3]], 8)
      lathe(globe, x, y, ball(F + 2.6, 0.31), 10)
    }
    if (D) for (const u of [-P, P]) for (const y of [S - 0.2, S - 2.0]) box(green, u - 0.03, y - 0.03, u + 0.03, y + 0.03, 0, y > S - 1 ? F + 0.7 : F - 0.03)
    if (D) for (const u of [-P, P]) for (const [n1, d] of [[1, 0.03], [-1, -0.03]]) {
      quadO(green, [u + d, S - 0.2, F + 0.62], [u + d, S - 2.0, F - 0.11], [u + d, S - 2.0, F - 0.03], [u + d, S - 0.2, F + 0.7], [n1, 0, 0])
      quadO(green, [u - 0.03, S - 0.2, F + 0.66 + d * 1.3], [u + 0.03, S - 0.2, F + 0.66 + d * 1.3], [u + 0.03, S - 2.0, F - 0.07 + d * 1.3], [u - 0.03, S - 2.0, F - 0.07 + d * 1.3], [0, 0, n1])
    }
  }
  lathe(shade, 11.4, S - 0.55, [[0.3, 0.3], [D ? 0.11 : 0.15, 1.2], [D ? 0.07 : 0.11, L(20.8)]], 8)
  lathe(shade, 11.4, S - 0.55, ball(L(20.95), 0.18), 8)

  // ------------------------------------------------------------ Liberty Street (east) and Trade Street (west)
  const Ef: Face = { o: [E, S, 0], n: [1, 0] }, Wf: Face = { o: [W, S, 0], n: [-1, 0] } // s from the south corner; west runs negative
  const len = N - S
  const eU = [3.8, 9.0, 12.9, 16.8, 22, 27.4, 31.9, 36.5, 41.1], eA = eU.filter((s) => s !== 9.0)
  wall(Ef, 0, len, eA.map((s) => arched(s)), eU.map(upper), eA.map((s): Op => ({ s, w: 1.35, z0: F - 1.45, zs: F - 0.45, rise: 0 })))
  for (const s of [3.8, 22]) surround(Ef, arched(s))
  for (const s of [7.05, 10.95, 14.85, 18.75]) { pilaster(Ef, s); if (D) extrudeShape(stone, Ef, arc(s, F + 9.45, 0.2, 0, 360, 10).slice(0, -1), 0, 0.07) }
  const wA = [14, 18.3, 22.6, 26.9, 31.2, 35.5, 39.8], wU = [5.7, ...wA]
  wall(Wf, -len, 0, wA.map((s) => arched(-s)), wU.map((s) => upper(-s)))
  for (const s of [1.5, 3.0, 8.4, 9.9]) { pilaster(Wf, -s, 0.85); if (D) extrudeShape(stone, Wf, arc(-s, F + 9.45, 0.2, 0, 360, 10).slice(0, -1), 0, 0.07) }
  /** A street door under its domed green awning. */
  const awning = (f: Face, s: number, floor: number, zb: number) => {
    block(green, f, s - 1.05, s + 1.05, floor, zb + 0.4, 0, 0.12)
    if (D) for (const u of [-0.42, 0.42]) flatShape(win, f, rectS(s + u, 0.56, floor + 0.5, zb - 0.3), 0.15)
    else flatShape(win, f, rectS(s, 1.4, floor + 0.4, zb - 0.2), 0.15)
    const [x, y] = onFace(f, s, 0), a0 = (Math.atan2(f.n[1], f.n[0]) * 180) / Math.PI - 90, r = 1.3, zs = F + 4.6 - r, n = D ? 12 : 8
    lathe(green, x, y, [[r, zb], [r, zs], ...(D ? [20, 40, 60, 78] : [30, 60]).map((a) => [r * Math.cos((a * Math.PI) / 180), zs + r * Math.sin((a * Math.PI) / 180)] as [number, number]), [0, zs + r]], n, a0, a0 + 180)
    lathe(green, x, y, [[0, zb], [r, zb]], n, a0, a0 + 180)
  }
  awning(Ef, 9.0, L(0.85), F + 1.8)
  awning(Wf, -5.7, L(2.45), F + 2.9)
  for (const s of [-7.35, -4.05]) { // globe lamps on brackets either side of it
    const [x, y] = onFace(Wf, s, 0, 0.42)
    block(green, Wf, s - 0.06, s + 0.06, F + 2.85, F + 3.05, 0, 0.45)
    lathe(green, x, y, [[0.03, F + 1.9], [0.1, F + 2.9], [0.17, F + 3.15], [0.08, F + 3.25]], 6)
    lathe(globe, x, y, ball(F + 3.5, 0.27), 8)
  }
  flatShape(stone, { o: [0, N, 0], n: [0, 1] }, [[W, 0], [E, 0], [E, ARCH + 0.02], [W, ARCH + 0.02]], 0)

  // ------------------------------------------------------------ entablature, cornice and balustrade
  const J = 0.012 // keeps the entablature's ends off the pavilions' corners
  const ring: XY[] = [[W, S], [-PX - J, S], [-PX - J, SE], [PX + J, SE], [PX + J, S], [E, S], [E, N], [W, N]]
  prism(stone, null, ring, ARCH, CORN, 0)
  quadO(shade, [-PX, SE, ARCH], [PX, SE, ARCH], [PX, BACK, ARCH], [-PX, BACK, ARCH], [0, 0, -1]) // the portico's ceiling
  const line = (z0: number, z1: number, out: number) => ring.forEach((a, i) => { const b = ring[(i + 1) % 8], f = edgeFace(a, b), h = Math.hypot(b[0] - a[0], b[1] - a[1]) / 2; if (i !== 6 && h > 1) block(stone, f, -h - (i ? 0 : out), h + (i === 4 ? out : 0), z0, z1, 0, out) })
  line(F + 9.05, F + 9.2, 0.07)
  if (D) {
    line(F + 9.78, F + 9.86, 0.08)
    ring.forEach((a, i) => { // dentils
      const b = ring[(i + 1) % 8], f = edgeFace(a, b), l = Math.hypot(b[0] - a[0], b[1] - a[1])
      if (i === 6 || l < 1) return
      const m = Math.floor(l / 0.42)
      for (let k = 0; k < m; k++) { const s = -l / 2 + (l * (k + 0.5)) / m; block(stone, f, s - 0.12, s + 0.12, F + 9.88, CORN + 0.03, 0, 0.2) }
    })
  }
  { // the cornice, open in the middle so the roof and its wells show
    const at = (r: XY[], z: number) => r.map(([x, y]) => [x, y, z] as [number, number, number]), o = offsetRing(ring, 0.95), c = offsetRing(ring, 0.87), m = CORN + (PARB - CORN) * 0.45
    stone.loft([at(ring, CORN), at(o, m), at(o, PARB - 0.08), at(c, PARB), at(offsetRing(ring, -0.45), PARB)])
  }
  // the balustrade, open over each bay
  const T = 0.5
  const gaps: { f: Face; s0: number; s1: number; at: number[]; w: number }[] = [
    { f: Sf, s0: W, s1: -PX - J, at: [-(E + PX) / 2], w: 2.6 }, { f: Sf, s0: PX + J, s1: E, at: [(E + PX) / 2], w: 2.6 },
    { f: { o: [0, SE, 0], n: [0, -1] }, s0: -PX - J, s1: PX + J, at: bays, w: 2.85 },
    { f: Ef, s0: T, s1: len - T, at: eU, w: 2.5 }, { f: Wf, s0: -len + T, s1: -T, at: [-5.7, ...wA.map((s) => -s)], w: 2.5 }]
  const wallTop = (f: Face, a: number, b: number, z0: number, z1: number, d0 = -T, d1 = 0) => block(stone, f, a, b, z0, z1, d0, d1, true)
  for (const g of gaps) {
    if (!D) { wallTop(g.f, g.s0, g.s1, PARB - 0.02, TOP); for (const c of g.at) flatShape(shade, g.f, rectS(c, g.w, PARB + 0.36, TOP - 0.22), 0.04); continue }
    let s = g.s0
    for (const c of [...g.at].sort((a, b) => a - b)) {
      const [a, b] = [c - g.w / 2, c + g.w / 2]
      wallTop(g.f, s, a, PARB - 0.02, TOP); s = b
      wallTop(g.f, a, b, PARB - 0.02, PARB + 0.3); wallTop(g.f, a, b, TOP - 0.18, TOP)
      for (let k = 0; k < 8; k++) { const [x, y] = onFace(g.f, a + (g.w * (k + 0.5)) / 8, 0, -T / 2); lathe(stone, x, y, [[0.07, PARB + 0.3], [0.12, PARB + 0.45], [0.05, TOP - 0.18]], 5) }
    }
    wallTop(g.f, s, g.s1, PARB - 0.02, TOP)
  }
  wallTop({ o: [0, N, 0], n: [0, 1] }, W, E, PARB - 0.02, TOP)
  for (const u of [-1, 1]) wallTop({ o: [u * (PX + J), (S + SE + T) / 2, 0], n: [-u, 0] }, -(SE + T - S) / 2 + (u > 0 ? 0 : T), (SE + T - S) / 2 - (u > 0 ? T : 0), PARB - 0.02, TOP)

  // ------------------------------------------------------------ roofs: flat behind, green metal hips in front
  const ROOF = L(12.8), wells = [rect(-16.2, -10.2, -7.2, 7.1), rect(6.3, -10.2, 15.4, 7.1)], M = rect(-7.2, -10.4, 6.3, 13.6)
  const deck: XY[] = [[W + T, S + T], [E - T, S + T], [E - T, N - T], [W + T, N - T]]
  { // the flat roof round the wells: four strips
    const [x0, y0, x1, y1] = [deck[0][0], deck[0][1], deck[2][0], deck[2][1]]
    for (const [a, b, c, d] of [[x0, y0, x1, -10.2], [x0, 7.1, x1, y1], [x0, -10.2, -16.2, 7.1], [15.4, -10.2, x1, 7.1], [-7.2, -10.2, 6.3, 7.1]]) capRing(stone, rect(a, b, c, d), ROOF)
    parapetBack(stone, deck, ROOF, PARB)
  }
  for (const w of wells) { // a coping round the well, its inner walls, its floor
    const o = offsetRing(w, 0.4)
    prism(stone, null, o, ROOF, L(14.3), 0)
    w.forEach((a, i) => { const b = w[(i + 1) % 4]; quadO(stone, [...a, L(8.5)], [...b, L(8.5)], [...b, L(14.3)], [...a, L(14.3)], [-(b[1] - a[1]), b[0] - a[0], 0]); quadO(stone, [...o[i], L(14.3)], [...o[(i + 1) % 4], L(14.3)], [...b, L(14.3)], [...a, L(14.3)], [0, 0, 1]) })
    capRing(stone, w, L(8.5))
  }
  prism(stone, null, M, L(8.5), L(15.75), 0); parapet(stone, M, L(15.7), L(16.3), 0.4); capRing(stone, M, L(15.72))
  box(stone, 1.2, 8.6, 3.6, 11, L(15.7), L(16.5))
  { // the hipped roof: three wings round the front, eaves outside and in, one ridge
    const ze = L(13.25), zr = L(15.8), X = 26.9, YS = -21.2, xi = 17.6, yi = -11.7, yn = 1.4, xr = (X + xi) / 2, yr = (YS + yi) / 2, ye = yn - (X - xi) / 2 - 0.2
    const q = (a: number[], b: number[], c: number[], d: number[], o: [number, number, number]) => quadO(copper, a as [number, number, number], b as [number, number, number], c as [number, number, number], d as [number, number, number], o)
    q([-X, YS, ze], [X, YS, ze], [xr, yr, zr], [-xr, yr, zr], [0, -1, 1]); q([-xi, yi, ze], [xi, yi, ze], [xr, yr, zr], [-xr, yr, zr], [0, 1, 1])
    for (const u of [-1, 1]) {
      q([u * X, YS, ze], [u * X, yn, ze], [u * xr, ye, zr], [u * xr, yr, zr], [u, 0, 1]); q([u * xi, yi, ze], [u * xi, yn, ze], [u * xr, ye, zr], [u * xr, yr, zr], [-u, 0, 1])
      copper.tri([u * (u > 0 ? X : xi), yn, ze], [u * (u > 0 ? xi : X), yn, ze], [u * xr, ye, zr])
    }
    const eave: XY[] = [[-X, YS], [X, YS], [X, yn], [xi, yn], [xi, yi], [-xi, yi], [-xi, yn], [-X, yn]]
    prism(copper, null, eave, ROOF, ze, 0)
    if (D) { // standing seams at a third of their real count: each runs up its slope from the eave to the ridge or hip
      const seam = (a: [number, number], b: [number, number], zb: number, along: [number, number], up: [number, number, number]) => {
        const h = 0.04, P = (q: [number, number], z: number, k: number, d: number): [number, number, number] => [q[0] + along[0] * h * k, q[1] + along[1] * h * k, z + d]
        for (const k of [-1, 1]) quadO(copper, P(a, ze, k, 0), P(b, zb, k, 0), P(b, zb, k, h), P(a, ze, k, h), [along[0] * k, along[1] * k, 0])
        quadO(copper, P(a, ze, -1, h), P(a, ze, 1, h), P(b, zb, 1, h), P(b, zb, -1, h), up)
      }
      const lerp = (p: number, q: number, t: number) => p + (q - p) * t
      for (let x = -25; x < 25.1; x += 2) { const t = 1 - Math.max(0, (Math.abs(x) - xr) / (X - xr)); seam([x, YS], [x, lerp(YS, yr, t)], lerp(ze, zr, t), [1, 0], [0, -1, 2]) }
      for (let x = -17; x < 17.1; x += 2) seam([x, yi], [x, yr], zr, [1, 0], [0, 1, 2])
      for (const u of [-1, 1]) for (let y = -20; y < yn; y += 2) {
        const t = y < yr ? (y - YS) / (yr - YS) : y > ye ? (yn - y) / (yn - ye) : 1
        seam([u * X, y], [u * lerp(X, xr, t), y], lerp(ze, zr, t), [0, 1], [u, 0, 2])
        if (y > yi) seam([u * xi, y], [u * lerp(xi, xr, t), y], lerp(ze, zr, t), [0, 1], [-u, 0, 2])
      }
    }
    // the ridge's ventilators, from the aerial
    for (const [x, y] of [[-15.6, yr + 0.6], [13.4, yr + 0.6], [-xr, -4.3], [xr, -4.3], [xr, -8]]) lathe(copper, x, y, [[0.4, zr - 0.5], [0.4, zr + 0.5], [0, zr + 0.8]], 8)
  }
  // stair house, chimney, and the loading dock behind
  box(stone, -16.2, 14, -10.4, 19, ROOF, L(16.4)); box(stone, -18.5, 16, -16.9, 17.8, ROOF, L(20.2))
  box(stone, -16.9, N, 12.8, N + 5, 0, L(5.95)); box(stone, 12.8, N, 17.3, N + 8.3, 0, L(5.95))

  return [
    { part: stone, material: finish('millennium-limestone', 0xe9dfcd) },
    { part: green, material: finish('millennium-green', 0x3d6a5b) },
    { part: win, material: PALETTE.window },
    { part: copper, material: finish('millennium-roof-green', 0xa9cdc3) },
    { part: shade, material: finish('millennium-shaded-stone', 0xcfc0a6) },
    { part: globe, material: finish('neon-globe', 0xf8f3e4) },
  ]
}
/** A ball's profile about z. */
function ball(z: number, r: number): [number, number][] {
  return [-90, -45, 0, 45, 90].map((a) => [Math.abs(a) === 90 ? 0 : r * Math.cos((a * Math.PI) / 180), z + r * Math.sin((a * Math.PI) / 180)])
}
/** The inner faces of a parapet's foot, between the roof and the cornice's top. */
function parapetBack(p: Part, r: XY[], z0: number, z1: number) {
  r.forEach((a, i) => { const b = r[(i + 1) % r.length]; quadO(p, [...a, z0], [...b, z0], [...b, z1], [...a, z1], [-(b[1] - a[1]), b[0] - a[0], 0]) })
}

if (import.meta.main)
  await emit('wsnc-millennium-center', 'Millennium Center', build, { bearing: 353.7, height: L(21.1), replaces: ['relation/5694334'] }, 6500)
