/**
 * Pepper Building (1928, Northup and O'Brien), West Fourth and North Liberty
 * Streets, Winston-Salem, since May 2019 the Hotel Indigo Winston-Salem
 * Downtown: procedural, CC0-1.0.
 * bun generators/wsnc-pepper-building.ts writes models/wsnc-pepper-building.glb
 * and .detail.glb (same frame and materials).
 *
 * Identity: OSM way/343485378, tagged Hotel Indigo with alt_name Pepper
 * Building, at 104 West Fourth. The National Register nomination (FY2489,
 * listed 2014-10-29) gives 100-106 West Fourth, the south-west corner with
 * Liberty Street, five bays by three, six storeys: this outline.
 * It stands alone: its neighbours to the south and west were pulled down (the
 * west one in 2001). The hotel conversion added a stair tower and a low block
 * at the south-east corner, inside the OSM outline; both are modelled.
 *
 * Map frame: x east, y north, z up, metres, turned to bearing 352.7 (the OSM
 * outline's long sides); the origin is the outline's centre. The lidar roof
 * lies 0.6 m south of the outline and is moved onto it.
 * Ground: the two streets are 3 to 4 m above the lots to the west and south;
 * y = 0 is that lower ground. Elevation 0.
 *
 * Measured: USGS lidar USGS_LPC_NC_Phase4_Forsyth_2017_LAS_2019 (2017); L(h)
 * turns metres above that grid's lowest ground (280.88 m) into model heights.
 * Parapet 33.4, roof 32.6, lift house 37.1 and 35.4, chimney 38.0. The storeys
 * come out at 4.33 m on p2 scaled to that parapet, against 14 ft in the
 * nomination. Windows, piers, storefronts, the new tower (32.8) and low block
 * (10.7) are measured on p2; Fourth Street's bays on p6; the south wall's
 * windows and the west wall's marks on p9; all to about 0.2 m.
 *
 * Photos (evidence), all from https://commons.wikimedia.org/wiki/File:...
 *  p2 Pepper_Building,_Winston-Salem,_2025-02-28.jpg, Cbaile19, CC0
 *     - Liberty Street square on, with the new tower.
 *  p6 Pepper_Building,_Winston-Salem,_2025-03-01.jpg, Cbaile19, CC0
 *     - from the north-east, both street fronts.
 *  p3 Pepper_Building,_Winston-Salem,_2025-02-28-PM.jpg, Cbaile19, CC0
 *     - from the north-west: Fourth Street's storefronts, canopy, west wall.
 *  p9 Downtown_in_the_evening,_Winston-Salem,_2025-03-01.jpg, Cbaile19, CC0
 *     - from the south-west: rear walls, lift house, new tower and low block.
 *  p4 ..._2025-03-01-2.jpg, p5 ..._2025-03-01-1.jpg, p7 ..._2025-03-01-4.jpg,
 *  p8 ..._2025-03-01-3.jpg (all Pepper_Building,_Winston-Salem,), Cbaile19, CC0
 *     - sills and frieze, parapet panels, pilaster and lion head, its crown.
 *  p1 Pepper_Building_in_Winston-Salem.jpg, Nyttend, public domain
 *     - from the north-west before the conversion.
 * Aerial: NC OneMap orthoimagery (terms: free and unrestricted use),
 * services.nconemap.gov Orthoimagery_Latest: roof plan, the tower's length.
 * Published: https://files.nc.gov/ncdcr/nr/FY2489.pdf (Tiffany N. White and
 * Linwood R. King III).
 *
 * Estimated: the height of the plant screen on the roof (1.1 m; newer than the
 * lidar); the canopy's reach (2.2 m); the bare brick on the painted west wall is
 * simplified to its pier lines, a band and the bricked-up openings.
 * Left out: the painted lettering (the name band and the bakery sign are drawn
 * as blank panels), the hotel's lettering, wall lamps, vents, the loading
 * steps on the south side.
 */
import { Part } from './mesh'
import { PALETTE, finish } from './palette'
import { type XY, type Face, capRing, extrudeShape, flatShape, onFace, rect } from './sea-tacoma-union-station'
import { box, quadO } from './nash-tennessee-state-capitol'
import { emit, offsetRing, parapet, rectS, slope } from './wsnc-wait-chapel'
import { block, pierced } from './wsnc-forsyth-courthouse'

const L = (h: number) => h - 0.9
const X0 = -15.98, X1 = 13.89, Y0 = -8.39, Y1 = 12.6
const SILL = [0, 1, 2, 3, 4].map((k) => 11.94 + 4.3275 * k), WH = 2.23 // window sills of storeys two to six, and their height
const IN = -0.32 // how far the window columns are set back

function build(D: boolean) {
  const gold = new Part(), red = new Part(), stone = new Part(), win = new Part(), dark = new Part(), pale = new Part()

  // ------------------------------------------------------------ the block: plain red walls to the south and west
  const T = L(33.4), R = L(32.6)
  const main = rect(X0, Y0, X1, Y1)
  red.quad([X0, Y0, 0], [X1, Y0, 0], [X1, Y0, T], [X0, Y0, T])
  red.quad([X0, Y1, 0], [X0, Y0, 0], [X0, Y0, T], [X0, Y1, T])
  // parapet: its top and back, behind the street fronts too
  const back = offsetRing(main, -0.5)
  main.forEach((a, i) => { const j = (i + 1) % 4; stone.quad([...a, T], [...main[j], T], [...back[j], T], [...back[i], T]); red.quad([...back[j], R], [...back[i], R], [...back[i], T], [...back[j], T]) })
  capRing(pale, back, R)

  // ------------------------------------------------------------ the two street fronts
  type Bay = { a: number; b: number; kind?: 'canopy' | 'door' | 'stair' }
  const streetFront = (f: Face, s0: number, s1: number, piers: number[], cols: number[], bays: Bay[], ground: number) => {
    const w = 1.38, holes = [...cols].sort((a, b) => a - b).map((s) => ({ s, w, z0: L(SILL[0]), z1: T }))
    pierced(gold, f, s0, s1, L(10.12), T, holes, -IN)
    for (const s of cols) {
      SILL.forEach((z, k) => {
        flatShape(win, f, rectS(s, w, L(z), L(z + WH)), IN + 0.02)
        if (D) { // dark steel sashes, three lights over three
          const bar = (x: number, bw: number, z0: number, z1: number) => flatShape(dark, f, rectS(x, bw, L(z0), L(z1)), IN + 0.05)
          bar(s, w, z + WH / 2 - 0.05, z + WH / 2 + 0.05); bar(s - w / 2 + 0.05, 0.1, z, z + WH); bar(s + w / 2 - 0.05, 0.1, z, z + WH)
          for (const q of [-0.22, 0.22]) bar(s + q, 0.045, z, z + WH)
        }
        const top = z + WH
        if (k === 4) return
        // a lintel, the chequered brick panel, a sill
        const next = SILL[k + 1]
        if (D) {
          block(stone, f, s - w / 2, s + w / 2, L(top), L(top + 0.24), IN, IN + 0.12)
          block(stone, f, s - w / 2, s + w / 2, L(next - 0.25), L(next), IN, IN + 0.24)
          flatShape(red, f, rectS(s, w, L(top + 0.24), L(next - 0.25)), IN + 0.05)
          for (const u of [-0.42, 0, 0.42]) for (const v of [0.35, 0.8, 1.25]) block(red, f, s + u - 0.1, s + u + 0.1, L(top + 0.24 + v - 0.1), L(top + 0.24 + v + 0.1), IN + 0.05, IN + 0.17)
        } else {
          flatShape(red, f, rectS(s, w, L(top), L(next)), IN + 0.04)
          flatShape(stone, f, rectS(s, w, L(top), L(top + 0.26)), IN + 0.08)
          flatShape(stone, f, rectS(s, w, L(next - 0.28), L(next)), IN + 0.08)
        }
      })
      // the terracotta panel over the top window, with its beaded cartouche
      flatShape(stone, f, rectS(s, w, L(SILL[4] + WH), T), IN + 0.1)
      if (D) {
        const z = L(32.55), oct = (a: number, b: number): XY[] => [[s - a + 0.1, z - b], [s + a - 0.1, z - b], [s + a, z - b + 0.12], [s + a, z + b - 0.12], [s + a - 0.1, z + b], [s - a + 0.1, z + b], [s - a, z + b - 0.12], [s - a, z - b + 0.12]]
        const o = oct(0.38, 0.58), i = oct(0.22, 0.42)
        o.forEach((p, k) => { const j = (k + 1) % 8; extrudeShape(stone, f, [p, o[j], i[j], i[k]], IN + 0.1, IN + 0.24) })
        block(stone, f, s - w / 2, s + w / 2, T - 0.14, T, IN + 0.1, IN + 0.24)
      }
      // the second storey's sill on its brackets
      block(stone, f, s - 0.8, s + 0.8, L(11.68), L(11.96), -0.05, 0.16)
      if (D) for (const u of [-0.6, -0.2, 0.2, 0.6]) extrudeShape(stone, f, [[s + u - 0.08, L(11.5)], [s + u + 0.08, L(11.5)], [s + u + 0.12, L(11.68)], [s + u - 0.12, L(11.68)]], 0, 0.14)
    }
    // caps over every pier between the windows
    const edges = [s0, ...holes.flatMap((h) => [h.s - w / 2, h.s + w / 2]), s1]
    for (let k = 0; k < edges.length; k += 2) if (edges[k + 1] - edges[k] > 0.05) block(stone, f, edges[k], edges[k + 1], T, L(33.72), -0.5, 0.03, true)
    for (let k = 0; k < edges.length; k += 2) quadO(stone, onFace(f, edges[k], L(33.72), -0.5), onFace(f, edges[k + 1], L(33.72), -0.5), onFace(f, edges[k + 1], L(33.72), 0.03), onFace(f, edges[k], L(33.72), 0.03), [0, 0, 1])
    // the main piers: brick above, fluted terracotta pilasters with a stepped crown below
    for (const s of piers) {
      block(gold, f, s - 0.48, s + 0.48, L(11.5), L(33.72), -0.1, 0.16)
      block(stone, f, s - 0.52, s + 0.52, L(33.7), L(33.95), -0.55, 0.22, true)
      extrudeShape(stone, f, [[s - 0.52, L(33.95)], [s + 0.52, L(33.95)], [s + 0.3, L(34.08)], [s - 0.3, L(34.08)]], -0.55, 0.22)
      flatShape(stone, { o: onFace(f, 0, 0, -0.55), n: [-f.n[0], -f.n[1]] }, [[-s - 0.52, L(33.95)], [-s + 0.52, L(33.95)], [-s + 0.3, L(34.08)], [-s - 0.3, L(34.08)]], 0)
      block(stone, f, s - 0.5, s + 0.5, 0, L(11.71), IN - 0.1, 0.26)
      block(stone, f, s - 0.55, s + 0.55, L(11.71), L(12.14), 0, 0.36)
      block(stone, f, s - 0.32, s + 0.32, L(12.14), L(12.72), 0, 0.28)
      block(stone, f, s - 0.18, s + 0.18, L(12.72), L(13.13), 0, 0.24)
      if (D) {
        for (const u of [-0.21, -0.07, 0.07, 0.21]) block(stone, f, s + u - 0.04, s + u + 0.04, L(5.6), L(11.6), 0.26, 0.32)
        block(stone, f, s - 0.17, s + 0.17, L(10.2), L(10.62), 0.26, 0.5) // the lion's head
        for (const u of [-0.3, 0.3]) extrudeShape(stone, f, Array.from({ length: 8 }, (_, k) => [s + u + 0.16 * Math.cos((k * Math.PI) / 4), L(11.92) + 0.16 * Math.sin((k * Math.PI) / 4)] as XY), 0.36, 0.42)
      }
    }
    // storefronts between them
    const G = L(ground)
    for (const { a, b, kind } of bays) {
      const c = (a + b) / 2, bw = b - a
      quadO(gold, onFace(f, a, L(10.12), IN - 0.1), onFace(f, b, L(10.12), IN - 0.1), onFace(f, b, L(10.12), 0), onFace(f, a, L(10.12), 0), [0, 0, -1])
      block(stone, f, a, b, L(10.12), L(10.74), 0, 0.09)
      if (D) for (let k = 0, n = Math.round(bw / 0.72), p = bw / n; k < n; k++) { // the frieze of swags
        const s = a + (k + 0.5) * p
        extrudeShape(stone, f, [[s - p * 0.36, L(10.62)], [s - p * 0.2, L(10.3)], [s + p * 0.2, L(10.3)], [s + p * 0.36, L(10.62)]], 0.09, 0.16)
      }
      if (kind === 'stair') { // the old corner entrance keeps its steel casements
        flatShape(win, f, rectS(c, bw, L(7.9), L(10.12)), IN)
        flatShape(dark, f, rectS(c, bw, L(7.62), L(7.9)), IN + 0.04)
        if (D) { for (const q of [-0.3, -0.1, 0.1, 0.3]) flatShape(dark, f, rectS(c + q * bw, 0.07, G, L(10.12)), IN + 0.05); flatShape(dark, f, rectS(c, bw, L(8.95), L(9.03)), IN + 0.05) }
      } else {
        flatShape(pale, f, rectS(c, bw, L(8.13), L(10.12)), IN)
        block(stone, f, a, b, L(7.74), L(8.13), IN, IN + 0.16)
      }
      flatShape(win, f, rectS(c, bw, L(5.25), L(7.74)), IN)
      flatShape(dark, f, rectS(c, bw, 0, L(5.25)), IN)
      if (kind) { // double doors in a pale frame
        const dc = kind === 'stair' ? c + bw * 0.2 : c
        flatShape(pale, f, rectS(dc, 1.9, G, G + 2.45), IN + 0.06)
        for (const q of [-0.44, 0.44]) flatShape(win, f, rectS(dc + q, 0.68, G + 0.2, G + 2.25), IN + 0.09)
      }
      if (D && kind !== 'stair') for (let k = 1; k < 5; k++) { const s = a + (bw * k) / 5; if (kind && Math.abs(s - c) < 1) continue; block(pale, f, s - 0.035, s + 0.035, L(5.25), L(7.74), IN, IN + 0.08) }
      if (kind === 'canopy') { // the hotel's awning
        const z0 = L(6.95), z1 = L(7.95), out = 2.2, h = 2.35
        const q = (s: number, z: number, d: number) => onFace(f, c + s, z, d)
        quadO(dark, q(-h, z1, 0), q(h, z1, 0), q(h, z0 + 0.3, out), q(-h, z0 + 0.3, out), [f.n[0], f.n[1], 1])
        quadO(dark, q(-h, z0, out), q(h, z0, out), q(h, z0 + 0.3, out), q(-h, z0 + 0.3, out), [f.n[0], f.n[1], 0])
        quadO(dark, q(-h, z0, 0), q(h, z0, 0), q(h, z0, out), q(-h, z0, out), [0, 0, -1])
        for (const e of [-1, 1]) quadO(dark, q(e * h, z0, 0), q(e * h, z0, out), q(e * h, z0 + 0.3, out), q(e * h, z1, 0), onFace({ o: [0, 0, 0], n: f.n }, e, 0))
      }
    }
  }
  const gaps = (p: number[]): [number, number][] => { const q = [...p].sort((a, b) => a - b); return q.slice(1).map((s, i) => [q[i] + 0.5, s - 0.5]) }
  // Liberty Street: s runs north
  const Ef: Face = { o: [X1, 0, 0], n: [1, 0] }, eP = [-7.9, -1.92, 4.12, 12.1]
  streetFront(Ef, Y0, Y1, eP, [-5.9, -3.8, 0.08, 2.19, 6.0, 8.1, 10.2], gaps(eP).map(([a, b], i) => ({ a, b, kind: i === 1 ? 'door' : undefined })), 4.6)
  // Fourth Street: s runs west; five even bays
  const Nf: Face = { o: [0, Y1, 0], n: [0, 1] }, P = 5.774, nP = [0, 1, 2, 3, 4, 5].map((k) => -X1 + 0.5 + P * k)
  streetFront(Nf, -X1, -X0, nP, nP.slice(0, 5).flatMap((s) => [s + P / 2 - 1.07, s + P / 2 + 1.07]), gaps(nP).map(([a, b], i) => ({ a, b, kind: i === 2 ? 'canopy' : i === 4 ? 'stair' : undefined })), 4.6)
  // the corner between the two fronts' proud piers, and the hotel's blade sign on it
  box(gold, X1, Y1, X1 + 0.16, Y1 + 0.16, L(11.5), L(33.72)); box(stone, X1, Y1, X1 + 0.26, Y1 + 0.26, 0, L(11.71)); box(stone, X1 - 0.02, Y1 - 0.02, X1 + 0.22, Y1 + 0.22, L(33.72), L(33.95))
  {
    const k = Math.SQRT1_2, o = (a: number, b: number): XY => [X1 + 0.1 + k * (a - b), Y1 + 0.1 + k * (a + b)]
    const r: XY[] = [o(0.12, -0.13), o(1.0, -0.13), o(1.0, 0.13), o(0.12, 0.13)]
    slope(dark, r, L(12.06), r, L(15.92)); capRing(dark, r, L(15.92)); capRing(dark, r, L(12.06), false)
  }

  // ------------------------------------------------------------ rear walls
  const Sf: Face = { o: [0, Y0, 0], n: [0, -1] }, Wf: Face = { o: [X0, 0, 0], n: [-1, 0] } // s runs east; s runs south
  for (const x of [-13.95, -11.57, -7.97, -5.49, -1.86, 0.5, 4.13]) for (const z of SILL) {
    flatShape(win, Sf, rectS(x, 1.2, L(z), L(z + WH)), 0.05)
    if (D) { block(stone, Sf, x - 0.68, x + 0.68, L(z) - 0.16, L(z), 0, 0.12); flatShape(dark, Sf, rectS(x, 1.2, L(z + WH / 2) - 0.05, L(z + WH / 2) + 0.05), 0.08) }
  }
  // the west wall: the street brick turns the corner; below, the demolished neighbour's painted wall
  flatShape(gold, Wf, rectS(-Y1 + 0.5, 1, L(20.0), T), 0.03)
  flatShape(pale, Wf, [[-Y1, 0], [-Y0, 0], [-Y0, L(19.9)], [-Y1, L(20.1)]], 0.04)
  const scar = (s: number, w: number, z0: number, z1: number) => flatShape(red, Wf, rectS(s, w, L(z0), L(z1)), 0.07)
  for (const s of [-4.9, 1.0]) scar(s, D ? 0.5 : 0.7, 2.2, 19.6)
  scar(-2.1, 20.6, 19.0, 19.45)
  for (const [s, z] of [[-2.6, 14.2], [-2.6, 10.6], [2.6, 14.6], [6.4, 14.4], [2.6, 10.8], [6.4, 10.8]]) scar(s, 1.15, z - 0.95, z + 0.95) // bricked-up openings
  if (D) for (const [s, w, z0, z1] of [[-5.9, 10.6, 32.3, 32.45], [-5.9, 10.6, 27.2, 27.35], [-11.13, 0.14, 27.2, 32.45], [-0.67, 0.14, 27.2, 32.45]]) flatShape(pale, Wf, rectS(s, w, L(z0), L(z1)), 0.05) // the bakery sign's border

  // ------------------------------------------------------------ on the roof: lift house, chimney, plant screen
  const lift = rect(X0, Y0, -9.3, 4.2)
  slope(red, lift, T - 1, lift, L(37.1)); parapet(red, lift, L(37.1), L(37.4), 0.25); capRing(pale, offsetRing(lift, -0.25), L(37.1))
  box(red, -9.3, -3.9, -5.5, 4.7, R, L(35.45), pale)
  box(red, X0 + 0.02, 4.1, -13.3, 5.7, R, L(38.0), dark)
  flatShape(pale, Wf, rectS(2.1, 12.5, L(35.85), L(37.3)), 0.04); flatShape(dark, Wf, rectS(2.1, 12.1, L(36.02), L(37.12)), 0.07) // the painted name band
  const plant = rect(-3.6, -4.2, 5.8, 5.8)
  slope(dark, plant, R, plant, R + 1.1); capRing(dark, offsetRing(plant, -0.12), R + 0.12)
  { const i = offsetRing(plant, -0.12); plant.forEach((a, k) => { const j = (k + 1) % 4; dark.quad([...a, R + 1.1], [...plant[j], R + 1.1], [...i[j], R + 1.1], [...i[k], R + 1.1]); dark.quad([...i[j], R], [...i[k], R], [...i[k], R + 1.1], [...i[j], R + 1.1]) }) }
  for (const x of [-2.2, 0.4, 4.2]) { if (D) for (let k = 0; k < 7; k++) box(pale, x, -3.6 + k * 1.3, x + 0.8, -2.8 + k * 1.3, R + 0.12, R + 0.95); else box(pale, x, -3.6, x + 0.8, 5.1, R + 0.12, R + 0.9) }

  // ------------------------------------------------------------ the hotel's stair tower and low block, south-east
  const low = rect(-2.19, -15.32, X1, Y0), tower = rect(6.4, -12.5, X1 - 0.14, Y0), H = L(10.7), HT = L(32.84)
  slope(red, low, 0, low, H); parapet(red, low, H - 0.8, H - 0.02, 0.3); capRing(pale, offsetRing(low, -0.3), H - 0.8)
  slope(red, tower, H - 1, tower, HT); capRing(pale, tower, HT)
  const coping = (r: XY[], z: number) => { const o = offsetRing(r, 0.06); slope(pale, o, z - 0.22, o, z + 0.04); const i = offsetRing(r, -0.32); r.forEach((_, k) => { const j = (k + 1) % 4; pale.quad([...o[k], z + 0.04], [...o[j], z + 0.04], [...i[j], z + 0.04], [...i[k], z + 0.04]); pale.quad([...o[j], z - 0.22], [...o[k], z - 0.22], [...r[k], z - 0.22], [...r[j], z - 0.22]) }) }
  coping(low, H); coping(tower, HT)
  if (D) for (let k = 0; k < 4; k++) box(dark, 6.6 + k * 1.25, -14.6, 7.5 + k * 1.25, -13.7, H - 0.8, H + 0.3)
  const Tf: Face = { o: [X1 - 0.14, 0, 0], n: [1, 0] }
  if (D) for (const z of [11.9, 16.1, 20.5, 24.7, 29.0]) { // the joints that outline blank windows
    flatShape(dark, Tf, rectS(-10.5, 1.4, L(z + 2.1), L(z + 2.16)), 0.02); flatShape(dark, Tf, rectS(-11.2, 0.06, L(z), L(z + 2.16)), 0.02)
  }
  // its glazed door bay on Liberty Street, and the service recess beside it
  flatShape(pale, Ef, rectS(-10.53, 2.85, L(8.05), L(9.9)), 0.04)
  flatShape(win, Ef, rectS(-10.53, 2.85, L(4.5), L(8.05)), 0.04)
  for (const [s, w, z0, z1] of [[-10.53, 2.85, 7.85, 8.1], [-11, 0.08, 4.5, 8], [-10.06, 0.08, 4.5, 8], [-10.53, 2.85, 6.55, 6.65], [-11.92, 0.08, 4.5, 8], [-9.14, 0.08, 4.5, 8]]) flatShape(pale, Ef, rectS(s, w, L(z0), L(z1)), 0.07)
  flatShape(pale, Ef, rectS(-10.53, 0.95, L(4.5), L(6.6)), 0.06); flatShape(win, Ef, rectS(-10.53, 0.6, L(4.75), L(6.4)), 0.09)
  flatShape(dark, Ef, rectS(-13.85, 2.3, L(4.4), L(7.8)), 0.04)

  return [
    { part: gold, material: finish('pepper-buff-brick', 0xc69c76) },
    { part: red, material: finish('pepper-red-brick', 0xb67a62) },
    { part: stone, material: finish('pepper-terracotta', 0xeadfc3) },
    { part: win, material: PALETTE.window },
    { part: dark, material: finish('pepper-dark-metal', 0x56534f) },
    { part: pale, material: finish('pepper-pale-paint', 0xe5dfd3) },
  ]
}

if (import.meta.main)
  await emit('wsnc-pepper-building', 'Pepper Building', build, { bearing: 352.7, height: L(38.0), replaces: ['way/343485378'] }, 6500)
