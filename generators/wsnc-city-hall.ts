/**
 * Winston-Salem City Hall (1926), 101 North Main Street: procedural, CC0-1.0.
 * bun generators/wsnc-city-hall.ts writes models/wsnc-city-hall.glb and
 * models/wsnc-city-hall.detail.glb (same frame and materials).
 *
 * Identity: OSM way/342657497, named and addressed, Wikidata Q18706200. It
 * stands alone between Main, First and Church Streets; the Bryce A. Stuart
 * building across First Street and the parking decks do not touch it.
 *
 * Map frame: x east, y north, z up, metres, turned to bearing 351.7 (the OSM
 * outline's long sides); the origin is the outline's centre. The lidar roof
 * sits 0.6 m south of the outline and is moved onto it here.
 * Ground: falls about 3 m from the north to First Street (south), so a whole
 * storey shows there that is buried on the other sides. y = 0 is the lowest
 * ground; the walls run down to it. Elevation 0.
 *
 * Measured: USGS lidar USGS_LPC_NC_Phase4_Forsyth_2017_LAS_2019 (2017); L(h)
 * turns metres above that grid's lowest ground (275.95 m) into model heights.
 * Parapet 21.6, roof 20.0, two penthouses 25.1 with the plant yard between
 * them, roof houses 22.6 and 22.9, the low yard annexe 10.0, landing before
 * the door 5.2, the ground before the steps 4.1 to 4.4. The window rows, bays, pilasters, string
 * courses, door and arches are measured on photos rectified to those heights
 * (h1, h2, h3, h5), to about 0.2 m; the flagpole's height from h2.
 *
 * Photos (evidence):
 *  h1 "City Hall, Winston-Salem, NC (49030479998).jpg", Warren LeMay, CC0
 *     https://commons.wikimedia.org/wiki/File:City_Hall,_Winston-Salem,_NC_(49030479998).jpg
 *     — the west front's north half: wing, pilasters, balustrade, hoods.
 *  h2 "City Hall, Winston-Salem, NC (49030480268).jpg", Warren LeMay, CC0
 *     https://commons.wikimedia.org/wiki/File:City_Hall,_Winston-Salem,_NC_(49030480268).jpg
 *     — the middle bays: door, lanterns, pediments, raised parapet, steps.
 *  h3 "City Hall, Winston-Salem, NC (49030482093).jpg", Warren LeMay, CC0
 *     https://commons.wikimedia.org/wiki/File:City_Hall,_Winston-Salem,_NC_(49030482093).jpg
 *     — from the south-west: the First Street front's nine bays, penthouse.
 *  h4 "City Hall, Winston-Salem, NC (49031204092).jpg", Warren LeMay, CC0
 *     https://commons.wikimedia.org/wiki/File:City_Hall,_Winston-Salem,_NC_(49031204092).jpg
 *     — the middle bays again, with both flights of steps.
 *  h5 "Winston-Salem City Hall.jpg", David Bjorgen, CC BY-SA 3.0
 *     https://commons.wikimedia.org/wiki/File:Winston-Salem_City_Hall.jpg
 *     — the west front's south half and the corner.
 *  h6 "Front view of Winston-Salem City Hall.jpg", Breawycker, CC BY-SA 4.0
 *     https://commons.wikimedia.org/wiki/File:Front_view_of_Winston-Salem_City_Hall.jpg
 *     — the yellow door leaves and fanlight.
 * Aerial: NC OneMap orthoimagery (terms: free and unrestricted use),
 * services.nconemap.gov Orthoimagery_Latest: roofs, plant, yard.
 *
 * Estimated or doubtful: no photo shows the north side, the ends on Church
 * Street or the yard behind. They carry the same storeys in plain windows, at
 * the First Street front's spacing, without hoods or pediments; the low
 * annexe is left blank. The roof is drawn at the cornice (20.8). The First Street door is seen only at a slant.
 * Left out: the CITY HALL lettering, capitals' leaves, swags, window grilles,
 * window air conditioners, the lower flight of steps and the garden walls,
 * which belong to the street.
 */
import { Part, type V3 } from './mesh'
import { PALETTE, finish } from './palette'
import { type XY, type Face, arc, archBand, archShape, capRing, extrudeShape, flatShape, lathe, onFace, prism, rect } from './sea-tacoma-union-station'
import { box, quadO } from './nash-tennessee-state-capitol'
import { cornice, edgeFace, emit, offsetRing, parapet, rectS } from './wsnc-wait-chapel'
import { type Hole, band, block, courses, pierced, row } from './wsnc-forsyth-courthouse'

const L = (h: number) => h - 1.3
const W = -18.4, E = 15.7, S = -32.6, N = 32.6, REAR = -0.3 // walls
const JOG = 0.45, HALF = 19.1 // the pilastered middle of the west front
const STRING = L(10.1), CORN = L(19.2), PAR = L(20.8), TOP = L(21.6), ROOF = L(20.0)

function build(D: boolean) {
  const brick = new Part(), stone = new Part(), white = new Part(), win = new Part(), lamp = new Part(), dark = new Part(), gold = new Part()
  const REV = 0.22

  /** A wall in two parts, stone below the string course and brick above, with its windows set in it. */
  const wall = (f: Face, s0: number, s1: number, holes: Hole[]) => {
    const lo = holes.filter((h) => h.z1 < STRING), hi = holes.filter((h) => h.z0 > STRING)
    pierced(stone, f, s0, s1, 0, STRING, D ? lo : [], REV, win)
    pierced(brick, f, s0, s1, STRING, CORN, D ? hi : [], REV, win, white)
    for (const h of holes) {
      const r = rectS(h.s, h.w, h.z0, h.z1)
      if (!D) { flatShape(white, f, r, 0.04); flatShape(win, f, rectS(h.s, h.w - 0.26, h.z0 + 0.13, h.z1 - 0.13), 0.08); continue }
      // white sashes: the frame, a rail above the hopper, and a cross of bars
      const e = h.w / 2, q = 0.12, bar = (a: number, b: number, z0: number, z1: number, d = 0.05) => flatShape(white, f, [[a, z0], [b, z0], [b, z1], [a, z1]], -REV + d)
      bar(h.s - e, h.s - e + q, h.z0, h.z1); bar(h.s + e - q, h.s + e, h.z0, h.z1); bar(h.s - e, h.s + e, h.z0, h.z0 + q); bar(h.s - e, h.s + e, h.z1 - q, h.z1)
      bar(h.s - e, h.s + e, h.z0 + 0.5, h.z0 + 0.6)
      if (h.w > 1) { bar(h.s - 0.035, h.s + 0.035, h.z0, h.z1, 0.04); bar(h.s - e, h.s + e, (h.z0 + 0.6 + h.z1) / 2 - 0.035, (h.z0 + 0.6 + h.z1) / 2 + 0.035, 0.04) }
    }
  }
  const top = (at: number[], w = 1.5) => row(at, w, L(16.3), L(18.45)), main = (at: number[], w = 1.5) => row(at, w, L(10.75), L(13.75)), ground = (at: number[], w = 1.35) => row(at, w, L(6.0), L(8.35))
  /** A moulded stone frame round a top-floor window. */
  const frame = (f: Face, h: Hole, b = 0.22, d = 0.08) => {
    if (!D) { flatShape(stone, f, rectS(h.s, h.w + 2 * b, h.z0 - b, h.z1 + b), 0.02); return }
    const x = h.s - h.w / 2, y = h.s + h.w / 2
    block(stone, f, x - b, x, h.z0 - b, h.z1 + b, 0, d); block(stone, f, y, y + b, h.z0 - b, h.z1 + b, 0, d)
    block(stone, f, x, y, h.z1, h.z1 + b, 0, d); block(stone, f, x - b - 0.06, y + b + 0.06, h.z0 - b - 0.04, h.z0, 0, d + 0.08)
  }
  /** A main-floor window's surround, with a flat hood on brackets or a pediment, and its iron balcony. */
  const hood = (f: Face, h: Hole, o: { pediment?: boolean; brackets?: boolean }) => {
    const e = h.w / 2, b = 0.3, z = L(14.2)
    if (D) {
      block(stone, f, h.s - e - b, h.s - e, L(10.6), z, 0, 0.12); block(stone, f, h.s + e, h.s + e + b, L(10.6), z, 0, 0.12)
      block(stone, f, h.s - e, h.s + e, h.z1, z, 0, 0.12)
    } else flatShape(stone, f, rectS(h.s, h.w + 2 * b, L(10.6), z), 0.02)
    const w = e + b + (o.brackets || o.pediment ? 0.22 : 0.08), out = o.brackets || o.pediment ? 0.42 : 0.24
    block(stone, f, h.s - w, h.s + w, z, z + 0.2, 0, out)
    if (o.pediment) extrudeShape(stone, f, [[h.s - w, z + 0.2], [h.s + w, z + 0.2], [h.s, z + 0.78]], 0, out)
    if (D && (o.brackets || o.pediment)) for (const u of [-1, 1]) {
      const c = h.s + u * (e + b + 0.05)
      block(stone, f, c - 0.1, c + 0.1, z - 0.28, z, 0, 0.36); block(stone, f, c - 0.08, c + 0.08, z - 0.75, z - 0.28, 0, 0.2)
    }
    if (!D) return
    const a = h.s - e - 0.24, c = h.s + e + 0.24
    block(dark, f, a, c, L(11.28), L(11.34), 0.32, 0.38, true); block(dark, f, a, c, L(10.66), L(10.72), 0.32, 0.38, true)
    for (let k = 0; k <= 10; k++) { const s = a + 0.02 + ((c - a - 0.04) * k) / 10; block(dark, f, s - 0.02, s + 0.02, L(10.6), L(11.3), 0.33, 0.37, true) }
    for (const s of [a, c]) quadO(dark, onFace(f, s, L(11.28), 0), onFace(f, s, L(11.28), 0.38), onFace(f, s, L(11.34), 0.38), onFace(f, s, L(11.34), 0), onFace({ o: [0, 0, 0], n: f.n }, s < h.s ? -1 : 1, 0))
  }

  // ------------------------------------------------------------ body: a C round the yard behind
  const ring: XY[] = [[W, S], [E, S], [E, -16.8], [7.3, -16.8], [7.3, -13], [REAR, -13], [REAR, 17.6], [E, 17.6], [E, N], [W, N], [W, HALF], [W - JOG, HALF], [W - JOG, -HALF], [W, -HALF]]
  const Wf: Face = { o: [W, 0, 0], n: [-1, 0] }, Cf: Face = { o: [W - JOG, 0, 0], n: [-1, 0] } // s runs south
  const Sf: Face = { o: [0, S, 0], n: [0, -1] }
  // west front, the wings
  for (const u of [-1, 1]) {
    const at = [-28.4, -25.05, -21.7].map((s) => (u < 0 ? s : -s))
    const t = top(at), m = main(at), g = ground(at)
    wall(Wf, u < 0 ? -N : HALF, u < 0 ? -HALF : N, [...t, ...m, ...g])
    for (const h of t) frame(Wf, h)
    for (const h of m) hood(Wf, h, { brackets: true })
    if (D) courses(stone, Wf, u < 0 ? -N : HALF, u < 0 ? -HALF : N, L(5.3), STRING, 7, g)
  }
  // west front, the middle: nine bays between pilasters, a slit window at each end
  const bays = [-14.4, -10.8, -7.2, -3.6, 0, 3.6, 7.2, 10.8, 14.4], slits = [-17.4, 17.4]
  const DW = 1.85, DZ = L(5.3), DS = L(7.95) // the door: width, sill and springing
  {
    const t = top(bays), m = main(bays), g = ground(bays.filter((s) => s !== 0))
    const ends = [...row(slits, 0.6, L(16.3), L(18.45)), ...row(slits, 0.6, L(10.75), L(13.75)), ...row(slits, 0.6, L(6.0), L(8.35))]
    wall(Cf, -HALF, HALF, [...t, ...m, ...g, ...ends])
    for (const h of m) hood(Cf, h, { pediment: Math.abs(h.s) < 4 })
    block(stone, Cf, -HALF + 0.9, HALF - 0.9, L(15.95), L(16.18), 0, 0.06)
    for (const s of bays) {
      if (D) { // the relieving arch in the brick, and its keystone
        extrudeShape(brick, Cf, archBand(s, L(14.3), 1.1, 1.32, L(14.25), 12), 0, 0.05)
        block(stone, Cf, s - 0.12, s + 0.12, L(15.5), L(15.95), 0, 0.09)
      }
      if (s) { // blind arches round the ground-floor windows
        if (D) extrudeShape(stone, Cf, archBand(s, L(7.95), 1.0, 1.2, L(5.3), 12), 0, 0.12)
        else extrudeShape(stone, Cf, archBand(s, L(7.95), 1.0, 1.2, L(5.3), 6), 0, 0.12)
      }
    }
    for (const s of [-18.55, -16.25, -12.6, -9, -5.4, -1.8, 1.8, 5.4, 9, 12.6, 16.25, 18.55]) {
      block(stone, Cf, s - 0.42, s + 0.42, L(10.9), L(18.5), 0, 0.28)
      block(stone, Cf, s - 0.54, s + 0.54, L(10.55), L(10.95), 0, 0.4)
      extrudeShape(stone, Cf, [[s - 0.42, L(18.5)], [s + 0.42, L(18.5)], [s + 0.52, L(19.1)], [s - 0.52, L(19.1)]], 0, 0.36)
      block(stone, Cf, s - 0.55, s + 0.55, L(19.08), CORN + 0.02, 0, 0.42)
      if (D) {
        for (const k of [-0.26, 0, 0.26]) extrudeShape(stone, Cf, [[s + k - 0.1, L(18.55)], [s + k + 0.1, L(18.55)], [s + k + 0.06, L(18.95)], [s + k - 0.06, L(18.95)]], 0.36, 0.43)
        extrudeShape(stone, Cf, arc(s, L(19.75), 0.2, 0, 360, 10).slice(0, -1), 0, 0.12)
      }
    }
    if (D) {
      const arches = [...g.map((h) => ({ ...h, w: 2.4, z1: L(9.15), z0: 0 })), ...row(slits, 0.6, L(6.0), L(8.35)), { s: 0, w: 2.6, z0: 0, z1: L(9.3) }]
      courses(stone, Cf, -HALF, HALF, L(5.3), STRING, 7, arches)
    }
    // the door: yellow leaves under a fanlight, in a moulded arch
    const n = D ? 14 : 8
    extrudeShape(stone, Cf, archBand(0, DS, DW / 2, 1.2, DZ, n), 0, 0.16)
    extrudeShape(gold, Cf, archBand(0, DS, DW / 2 - 0.1, DW / 2, DZ, n), 0, 0.1)
    flatShape(win, Cf, archShape(0, DW - 0.2, DS, DS, n), 0.05)
    block(gold, Cf, -DW / 2 + 0.05, DW / 2 - 0.05, DS - 0.22, DS + 0.02, 0, 0.12)
    flatShape(gold, Cf, rectS(0, DW - 0.15, DZ, DS - 0.2), 0.05)
    if (D) {
      flatShape(dark, Cf, rectS(0, 0.05, DZ, DS - 0.22), 0.07)
      for (const u of [-0.43, 0.43]) for (const [a, b] of [[0.25, 0.9], [1.05, 1.62], [1.75, 2.25]]) block(gold, Cf, u - 0.29, u + 0.29, DZ + a, DZ + b, 0.05, 0.1)
      for (const a of [36, 72, 108, 144]) {
        const c = Math.cos((a * Math.PI) / 180), q = Math.sin((a * Math.PI) / 180), h = 0.025
        flatShape(gold, Cf, [[c * 0.25 - q * h, DS + q * 0.25 + c * h], [c * 0.25 + q * h, DS + q * 0.25 - c * h], [c * 0.8 + q * h, DS + q * 0.8 - c * h], [c * 0.8 - q * h, DS + q * 0.8 + c * h]], 0.08)
      }
    }
    for (const s of [-1.8, 1.8]) { // lanterns: iron cage and cap on a bracket, the lit pane inside
      const [x, y] = onFace(Cf, s, 0, 0.42), q = D ? 8 : 6
      lathe(dark, x, y, [[0.05, L(6.75)], [0.17, L(7.0)]], q); lathe(D ? lamp : white, x, y, [[0.15, L(7.0)], [0.22, L(7.75)]], q)
      lathe(dark, x, y, [[0.3, L(7.73)], [0.24, L(7.9)], [0.04, L(8.15)]], q); capRing(dark, arc(x, y, 0.3, 0, 360, q).slice(0, -1), L(7.73), false)
      block(dark, Cf, s - 0.05, s + 0.05, L(6.85), L(6.97), 0, 0.5); block(dark, Cf, s - 0.05, s + 0.05, L(7.85), L(7.95), 0, 0.45)
      if (D) for (let k = 0; k < 4; k++) { const a = (k * Math.PI) / 2, r = 0.21; box(dark, x + Math.cos(a) * r - 0.02, y + Math.sin(a) * r - 0.02, x + Math.cos(a) * r + 0.02, y + Math.sin(a) * r + 0.02, L(7.0), L(7.75), null) }
    }
  }
  // First Street: nine bays about the middle, the central three pedimented, over a full lower storey
  const nine = [-4, -3, -2, -1, 0, 1, 2, 3, 4].map((k) => -1.35 + k * 3.35)
  {
    const t = top(nine), m = main(nine), g = ground(nine), low = row(nine.filter((_, i) => i !== 4), 1.3, L(2.6), L(4.45))
    wall(Sf, W, E, [...t, ...m, ...g, ...low])
    for (const h of t) frame(Sf, h)
    m.forEach((h, i) => hood(Sf, h, { pediment: Math.abs(i - 4) < 2, brackets: true }))
    if (D) courses(stone, Sf, W, E, L(5.3), STRING, 7, g)
    const c = nine[4]
    block(stone, Sf, c - 1.25, c - 0.8, 0, L(4.6), 0, 0.14); block(stone, Sf, c + 0.8, c + 1.25, 0, L(4.6), 0, 0.14)
    block(stone, Sf, c - 1.4, c + 1.4, L(4.6), L(4.9), 0, 0.5)
    flatShape(dark, Sf, rectS(c, 1.6, 0, L(4.6)), 0.05)
    flatShape(win, Sf, rectS(c, 1.2, L(3.9), L(4.45)), 0.08)
  }
  // north side, the two ends on Church Street and the yard: plain windows
  const plain = (f: Face, s0: number, s1: number, at: number[]) => {
    const t = top(at), m = main(at), g = ground(at)
    wall(f, s0, s1, [...t, ...m, ...g])
    for (const h of [...t, ...m]) frame(f, h, 0.18, 0.06)
  }
  plain({ o: [0, N, 0], n: [0, 1] }, -E, -W, nine.map((x) => -x))
  for (const y of [25.1, -24.7]) plain({ o: [E, y, 0], n: [1, 0] }, y > 0 ? 17.6 - y : S - y, y > 0 ? N - y : -16.8 - y, [-5, -1.7, 1.7, 5])
  plain({ o: [REAR, 0, 0], n: [1, 0] }, -13, 17.6, [-9.8, -6.4, -3, 0.4, 3.8, 7.2, 10.6, 14])
  plain({ o: [0, -16.8, 0], n: [0, 1] }, -E, -7.3, [-13, -9.8])
  plain({ o: [0, -13, 0], n: [0, 1] }, -7.3, -REAR, [-3.6])
  plain({ o: [7.3, 0, 0], n: [1, 0] }, -16.8, -13, [])
  { // over the annexe the north arm's yard side has only its upper storeys
    const f: Face = { o: [0, 17.6, 0], n: [0, -1] }, at = [2.6, 6.2, 9.6, 13], t = top(at), m = main(at)
    wall(f, REAR, E, [...t, ...m]); for (const h of [...t, ...m]) frame(f, h, 0.18, 0.06)
  }
  for (const u of [-1, 1]) { // the sides of the west front's projection
    const a: XY = [W, u * HALF], b: XY = [W - JOG, u * HALF], q = (p: Part, z0: number, z1: number) => quadO(p, [...a, z0], [...b, z0], [...b, z1], [...a, z1], [0, u, 0])
    q(stone, 0, STRING); q(brick, STRING, CORN)
  }

  // ------------------------------------------------------------ string courses, entablature, balustrade
  band(stone, ring, L(5.05), L(5.35), 0.12)
  band(stone, ring, STRING, L(10.6), 0.2)
  prism(stone, null, offsetRing(ring, 0.05), CORN, L(20.35), 0)
  capRing(stone, offsetRing(ring, 0.05), CORN, false)
  cornice(stone, offsetRing(ring, 0.05), L(20.3), PAR, 0.45)
  if (D) {
    band(stone, offsetRing(ring, 0.05), L(19.45), L(19.55), 0.06)
    for (let k = 0; k < 100; k++) { const s = (k - 49.5) * 0.38; block(stone, Cf, s - 0.1, s + 0.1, L(20.12), L(20.32), 0, 0.2) }
  }
  capRing(white, offsetRing(ring, -0.4), PAR + 0.02)
  // the parapet: open balusters over the bays on the street fronts, solid elsewhere
  const open: { f: Face; at: number[]; w: number }[] = [
    { f: Wf, at: [-28.6, -25.2, -21.6, 21.6, 25.2, 28.6], w: 2.5 }, { f: Cf, at: [-14.7, -11.2, -7.5, 7.5, 11.2, 14.7], w: 2.7 }, { f: Sf, at: nine, w: 2.5 }]
  const T = 0.4
  if (!D) parapet(stone, ring, PAR - 0.05, TOP, T)
  else ring.forEach((a, i) => {
    const b = ring[(i + 1) % ring.length], e = edgeFace(a, b), len = Math.hypot(b[0] - a[0], b[1] - a[1])
    const g = open.find((o) => o.f.n[0] === Math.round(e.n[0]) && o.f.n[1] === Math.round(e.n[1]) && Math.abs((o.f.o[0] - a[0]) * e.n[0] + (o.f.o[1] - a[1]) * e.n[1]) < 0.01 && len > 5)
    const mid = g ? (e.o[0] - g.f.o[0]) * -g.f.n[1] + (e.o[1] - g.f.o[1]) * g.f.n[0] : 0
    const gaps = g ? g.at.map((s) => s - mid).filter((s) => Math.abs(s) < len / 2 - 1).sort((p, q) => p - q) : []
    // shorten the run where the next wall's parapet already fills the corner, lengthen it round an inner corner
    const turnAt = (k: number) => { const p = ring[(k + ring.length - 1) % ring.length], q = ring[k % ring.length], r = ring[(k + 1) % ring.length]; return (q[0] - p[0]) * (r[1] - q[1]) - (q[1] - p[1]) * (r[0] - q[0]) > 0 }
    let s = -len / 2 + (turnAt(i) ? T : 0)
    const last = len / 2 + (turnAt(i + 1) ? 0 : T), z0 = PAR - 0.05
    for (const c of gaps) {
      const [p, q] = [c - g!.w / 2, c + g!.w / 2]
      block(stone, e, s, p, z0, TOP, -T, 0, true)
      block(stone, e, p, q, z0, PAR + 0.16, -T, 0, true); block(stone, e, p, q, TOP - 0.16, TOP, -T, 0, true)
      for (let k = 0; k < 8; k++) { const m = p + (g!.w * (k + 0.5)) / 8, [x, y] = onFace(e, m, 0, -T / 2); lathe(stone, x, y, [[0.06, PAR + 0.16], [0.1, PAR + 0.32], [0.05, TOP - 0.16]], 5) }
      s = q
    }
    block(stone, e, s, last, z0, TOP, -T, 0, true)
  })
  // the raised, swagged block over the door, and the flagpole
  {
    const crest: XY[] = [[-3, TOP - 0.05], [3, TOP - 0.05], [3, TOP + 0.12], [2.4, TOP + 0.4], [1.2, TOP + 0.62], [0, TOP + 0.7], [-1.2, TOP + 0.62], [-2.4, TOP + 0.4], [-3, TOP + 0.12]]
    extrudeShape(stone, Cf, crest, -T, 0.06)
    flatShape(stone, { o: [W - JOG + T, 0, 0], n: [1, 0] }, crest.map(([s, z]) => [-s, z] as XY), 0)
    if (D) {
      extrudeShape(stone, Cf, [[-0.4, L(21.15)], [0, L(20.98)], [0.4, L(21.15)], [0.42, L(21.85)], [-0.42, L(21.85)]], 0.06, 0.16)
      for (const u of [-1, 1]) { const p = [0, 0.25, 0.5, 0.75, 1], d = (t: number) => L(21.75) - 0.35 * Math.sin(Math.PI * t), x = (t: number) => u * (0.5 + t * 0.9); extrudeShape(stone, Cf, [...p.map((t) => [x(t), d(t) - 0.13] as XY), ...[...p].reverse().map((t) => [x(t), d(t)] as XY)], 0.06, 0.13) }
    }
    const px = W + 1.8
    lathe(dark, px, 0, [[D ? 0.09 : 0.13, ROOF], [D ? 0.06 : 0.1, L(31)]], 6)
    lathe(gold, px, 0, [[0.02, L(30.95)], [0.17, L(31.12)], [0.02, L(31.3)]], 6)
  }

  // ------------------------------------------------------------ roof: two pale penthouses with the plant between them
  for (const [y0, y1] of [[4.8, 19.3], [-18.8, -3.3]]) {
    const r = rect(-14.8, y0, -1.1, y1)
    prism(white, null, r, ROOF, L(24.8), 0)
    parapet(white, offsetRing(r, 0.06), L(24.7), L(25.15), 0.35)
    capRing(stone, offsetRing(r, -0.2), L(24.82))
  }
  box(white, 3.2, 19.8, 10.7, 25, ROOF, L(22.6)); box(white, 6.9, -27.2, 10.8, -24.2, ROOF, L(22.9))
  const plant: [number, number, number, number, number][] = [[-12.6, 1.6, -7, 4.2, 22.8], [-12.6, -2.6, -7, 0, 22.8], [-5.6, -1.6, -3.8, 2.6, 22.2]]
  for (const [x0, y0, x1, y1, z] of plant) box(dark, x0, y0, x1, y1, L(20.5), L(z))
  if (D) for (const y of [2.9, -1.3]) for (let k = 0; k < 4; k++) { const c = arc(-11.8 + k * 1.35, y, 0.55, 0, 360, 10).slice(0, -1); prism(white, null, c, L(22.8), L(23), 0); capRing(dark, c, L(22.98)) }

  // ------------------------------------------------------------ the low annexe in the yard, and the steps to the door
  box(stone, 4.9, 5, 15.3, 17.7, 0, L(9.7), null)
  parapet(stone, rect(4.85, 4.95, 15.35, 17.6), L(9.6), L(10.05), 0.35); capRing(white, rect(4.9, 5, 15.3, 17.6), L(9.72))
  const X0 = W - JOG, LAND = L(5.3), PLAZA = L(4.4), HW = 5.0, steps = D ? 7 : 4, run = 3.2
  box(stone, X0 - 4.4, -HW, X0 + 0.1, HW, 0, LAND)
  for (let k = 0; k < steps; k++) box(stone, X0 - 4.4 - (run * (steps - k)) / steps, -HW, X0 - 4.4 - (run * (steps - k - 1)) / steps + 0.01, HW, 0, PLAZA + ((LAND - PLAZA) * (k + 0.5)) / steps)
  for (const u of [-1, 1]) { // cheek walls: a scroll falling from the landing to a low block
    const f: Face = { o: [X0 - 4.4, u * (u < 0 ? HW + 1.0 : HW), 0], n: [0, -1] }
    const prof: XY[] = [[-3.6, 0], [3.4, 0], [3.4, LAND + 0.15], [1.6, LAND + 0.25], [0.6, LAND + 0.62], [-0.8, LAND + 0.68], [-1.7, LAND + 0.4], [-2.3, PLAZA + 0.75], [-3.6, PLAZA + 0.65]]
    extrudeShape(stone, f, prof, -1.0, 0)
    flatShape(stone, { o: [f.o[0], f.o[1] + 1.0, 0], n: [0, 1] }, prof.map(([s, z]) => [-s, z] as XY), 0)
    if (D) { // handrail beside the door
      const y = u * 0.95, P = (x: number, z: number): V3 => [x, y, z], xs = [X0 - 7.5, X0 - 4.4, X0 - 2.6], zs = [PLAZA + 0.95, LAND + 0.95, LAND + 0.95]
      for (let k = 0; k < 2; k++) for (const [d, o] of [[-0.04, [0, -1, 0]], [0.04, [0, 1, 0]]] as [number, V3][]) {
        const a = P(xs[k], zs[k]), b = P(xs[k + 1], zs[k + 1])
        quadO(dark, [a[0], y + d, a[2]], [b[0], y + d, b[2]], [b[0], y + d, b[2] + 0.09], [a[0], y + d, a[2] + 0.09], o)
        if (d > 0) for (const [h, n] of [[0.09, 1], [0, -1]]) quadO(dark, [a[0], y - 0.04, a[2] + h], [b[0], y - 0.04, b[2] + h], [b[0], y + 0.04, b[2] + h], [a[0], y + 0.04, a[2] + h], [0, 0, n])
      }
      xs.forEach((x, k) => box(dark, x - 0.04, y - 0.04, x + 0.04, y + 0.04, zs[k] - 1.0, zs[k] + 0.05))
    }
  }

  return [
    { part: brick, material: finish('cityhall-brick', 0xb87560) },
    { part: stone, material: finish('cityhall-limestone', 0xe9dfcb) },
    { part: white, material: finish('cityhall-white', 0xf1f0ea) },
    { part: win, material: PALETTE.window },
    { part: lamp, material: finish('neon-lantern', 0xf3ead2) },
    { part: dark, material: finish('cityhall-iron', 0x5b5d61) },
    { part: gold, material: finish('cityhall-door-yellow', 0xd9bb62) },
  ]
}

if (import.meta.main)
  await emit('wsnc-city-hall', 'Winston-Salem City Hall', build, { bearing: 351.7, height: L(31.3), replaces: ['way/342657497'] }, 6500)
