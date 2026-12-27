/**
 * St. George Ferry Terminal, Staten Island — procedural, CC0-1.0, no textures.
 * bun generators/nyc-st-george-terminal.ts
 *
 * Reworked by Claude Opus 5.6 (December 2026): the arch, the slip houses' roofs, the
 * brick ranges and the south-east block, corrected from lidar and photos.
 *
 * Signs: none. The harbour front of 2023 and the terminal from the air carry no lettering;
 * the STATEN ISLAND FERRY sign with the little ferry hangs inside, over the
 * concourse doors ("Staten Island Ferry - St George Terminal", Shannon McGee, CC BY-SA 2.0,
 * https://www.flickr.com/photos/shan213/9739253316/), so it is not drawn. No open
 * photo found shows a sign over the street or bus-ramp doors, and none is invented.
 *
 * The Staten Island end of the ferry, rebuilt 1951 and renovated 2005: a
 * long deck over the railway and bus ramps, a glass waiting room whose roof
 * rises towards the harbour, four brick slip houses fanning along the water
 * with flat cantilevered steel roofs, and a white steel arch over the ramp
 * on the north-west side.
 *
 * Map frame: x = compass 146° (along the waterfront, south-east), y = compass
 * 56° (towards the harbour), z up, metres. Placed at bearing 56. Anchor:
 * area centroid of the OSM outline way/241853804.
 * z = 0 is the harbour (lidar water surface, -0.6 m NAVD88), the lowest
 * ground under the footprint; Richmond Terrace is about 3 m above it.
 * Not modelled: the water, the ferries, the fender racks, the gangways and
 * transfer bridges inside the slips, the bus ramps and shelters outside the
 * outline. The slip houses are included: they are
 * the fingers of the OSM outline. The outline covers the slips' houses but
 * not the open water of the slips beyond them.
 *
 * Evidence
 * - OSM: outline way/241853804 (building=transportation, height 18.5); no
 *   parts. In this frame it spans x -100…110, y -98…67: the terminal, the
 *   west lobe over the railway, and four fingers on the harbour (the slip
 *   houses).
 * - Lidar: USGS 3DEP NY_NewYorkCity (flown 2017), 1 m grid in this frame,
 *   heights above the water: the deck 13.1 over most of the outline; the
 *   west lobe 8…10 (9.0 used); the waiting room x -8…53, y -8…35, its roof
 *   one plane from 15.8 (land side) to 19.4 (harbour side); the slip houses' roofs
 *   18.5 m deep, level at 17.6 and rising over the last 8 m to 19.5 at the
 *   water; the middle two houses' backs 16.5; the south-east block 18.3; the stair range
 *   on the land side 16.2.
 * - The arch, sampled across its width every 4 m: a ribbon 6 to 8 m wide that starts at
 *   the street (12…14 m), levels at 27…28 and twists as it comes down, ending
 *   in the air at 17.5 (land edge) to 22 m (harbour edge) in front of the waiting room.
 * - Published: terminal of 1951, renovated 2005 (Wikipedia "St. George
 *   Terminal"); serves the Staten Island Ferry and the Staten Island Railway.
 * - Photos (Wikimedia Commons, all EVIDENCE):
 *   harbour front, frontal: "St. George Ferry Terminal, Staten Island, New York City, 20231002 1621.jpg",
 *     Jakub Hałun, CC BY 4.0,
 *     https://commons.wikimedia.org/wiki/File:St._George_Ferry_Terminal,_Staten_Island,_New_York_City,_20231002_1621.jpg
 *   a slip house close up: "Docking at St. George Terminal (9739245386).jpg", Shannon from Huntsville, CC BY-SA 2.0,
 *     https://commons.wikimedia.org/wiki/File:Docking_at_St._George_Terminal_(9739245386).jpg
 *   harbour front at dusk: "Staten Island Ferry Terminal (29271095528).jpg", Eric Kilby, CC BY-SA 2.0,
 *     https://commons.wikimedia.org/wiki/File:Staten_Island_Ferry_Terminal_(29271095528).jpg
 *   harbour front with the arch: "St. George from Staten Island Ferry (7231533884).jpg", InSapphoWeTrust, CC BY-SA 2.0,
 *     https://commons.wikimedia.org/wiki/File:St._George_from_Staten_Island_Ferry_(7231533884).jpg
 *   the arch from Richmond Terrace: "Staten Island Ferry Terminal (7231534458).jpg", InSapphoWeTrust, CC BY-SA 2.0,
 *     https://commons.wikimedia.org/wiki/File:Staten_Island_Ferry_Terminal_(7231534458).jpg
 *   the roof deck: "Staten Island Ferry Terminal at St. George and Lower Manhattan skyline….jpg",
 *     Andre Carrotflower, CC BY-SA 4.0
 *   land side (deck edge, ramps): "St. George Terminal td (2022-06-19) 001.jpg", Tdorante10, CC BY-SA 4.0,
 *     https://commons.wikimedia.org/wiki/File:St._George_Terminal_td_(2022-06-19)_001.jpg
 *   Aerial plan: USGS NAIP (public domain).
 *
 * Numbers
 * - Measured: footprint (OSM), all heights above (lidar), the waiting room
 *   and slip houses' extents (lidar, NAIP).
 * - Estimated from the photos: the slip houses' brick piers 4 to 5 m wide, the slip openings
 *   11 m high under a cream steel lintel with a curved soffit, the roofs overhanging
 *   the brick by 3 m at the front; the glazing between the slip houses
 *   (3…12.5 m); the arch's masts, whose tops lidar catches and whose feet are placed
 *   on the deck's edge; the arch's louvres, at about half their real number.
 * - Colours from daylight photos: red-brown brick (pulled light), pale
 *   concrete and steel, light grey glass, grey roofs.
 *
 * Shape corrected in the rework (old → new): the arch came down to the deck at both ends and had no
 * masts, now it ends free at 17.5…22 m on ten masts; the middle slip houses' roofs were
 * 26 m deep, now 18.5; the south-east block 13.1 → 18.3 m; the ranges beside the end
 * slip houses are brick; the deck's roofs are white, as in the 2022 and 2024 New York
 * State orthophotos (orthos.its.ny.gov, public).
 *
 * Doubts: the land side is mostly hidden behind the bus ramps and only
 * seen in passing in photos; its walls are drawn plain. The west lobe's
 * roof (over the railway) is drawn flat at 9 m.
 */
import { Part, writeGlb, type V3, type MaterialSpec } from './mesh'
import { PALETTE, finish, windowVariant, materialLimit } from './palette'
import { type XY, prism, area } from './nyc-570-lexington'
import { block, wallFrame, spread } from './nyc-city-hall'

/** A planar polygon, wound so its normal points along `n`. */
function face(p: Part, pts: V3[], n: V3) {
  const [a, b, c] = pts
  const u = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], v = [c[0] - a[0], c[1] - a[1], c[2] - a[2]]
  const k = (u[1] * v[2] - u[2] * v[1]) * n[0] + (u[2] * v[0] - u[0] * v[2]) * n[1] + (u[0] * v[1] - u[1] * v[0]) * n[2]
  const q = k < 0 ? [...pts].reverse() : pts
  for (let i = 1; i < q.length - 1; i++) p.tri(q[0], q[i], q[i + 1])
}
const L = (a: XY, b: XY) => Math.hypot(b[0] - a[0], b[1] - a[1])
const ccw = (r: XY[]) => (area(r) < 0 ? [...r].reverse() : r)

type House = { f1: XY; f2: XY; depth: number }
const HOUSES: House[] = [
  { f1: [-66.8, 43.2], f2: [-45.4, 51.0], depth: 18 },
  { f1: [-8.0, 66.8], f2: [15.0, 67.0], depth: 26.5 },
  { f1: [42.6, 64.3], f2: [63.0, 60.6], depth: 26 },
  { f1: [89.2, 54.0], f2: [109.4, 46.3], depth: 21 },
]
const back = (h: House): [XY, XY] => {
  const len = L(h.f1, h.f2), ux = (h.f2[0] - h.f1[0]) / len, uy = (h.f2[1] - h.f1[1]) / len
  const nx = uy, ny = -ux // landward
  return [[h.f1[0] + nx * h.depth, h.f1[1] + ny * h.depth], [h.f2[0] + nx * h.depth, h.f2[1] + ny * h.depth]]
}
const HB = HOUSES.map(back)

const TERM: XY[] = [
  HB[0][0], HB[0][1], [-34.8, 25.2], [-40.6, 22.8], [-38.2, 16.8], [-35.9, 17.3], [-28.5, 19.9], [-22.2, 21.8], [-18.4, 22.7],
  [-18.2, 39.7], HB[1][0], HB[1][1], [34.6, 38.2], HB[2][0], HB[2][1], [59.8, 33.7], [77.4, 29.0], HB[3][0], HB[3][1], [97.3, 10.7],
  [65.6, 21.6], [65.1, 13.2], [64.3, 5.9], [63.4, -2.4], [80.5, -2.2], [80.6, -9.2], [80.6, -16.7], [80.6, -19.7], [68.5, -19.8],
  [69.1, -16.9], [69.8, -14.0], [21.9, -13.9], [21.5, -24.1], [19.1, -25.6], [17.9, -26.4], [15.6, -28.3], [13.5, -30.3], [11.6, -32.4],
  [9.9, -34.8], [8.4, -37.2], [7.0, -39.8], [6.5, -41.1], [5.5, -43.9], [1.6, -43.7], [1.3, -45.5], [-51.2, -45.2],
  // the west lobe over the railway
  [-36.0, -88.6], [-36.7, -88.9], [-61.4, -97.6], [-81.0, -41.8], [-82.2, -38.3], [-93.7, -38.2],
  [-99.6, -38.2], [-92.2, -34.5], [-80.8, -29.5], [-78.8, -28.7], [-73.1, -26.4], [-69.2, -25.0], [-61.4, -22.4], [-53.1, -19.8],
  [-58.0, -6.9], [-59.9, -2.1], [-48.5, 2.8], [-50.0, 6.5], [-53.9, 17.9], [-58.7, 16.2], [-62.9, 27.8],
]
const LOBE0 = TERM.findIndex((p) => p[0] === -36.0 && p[1] === -88.6), LOBE1 = TERM.findIndex((p) => p[0] === -93.7)
// The deck leaves out the lobe's south part: from (-51.2, -45.2) straight across to (-93.7, -38.2).
const DECK: XY[] = [...TERM.slice(0, LOBE0), [-56.0, -41.0], ...TERM.slice(LOBE1)]

const LOW = 9.0, DECK_Z = 13.1

function build(det: boolean) {
  const stone = new Part(), brick = new Part(), roof = new Part(), win = new Part(), glass = new Part(), dark = new Part()

  prism({ wall: stone, win: null, roof, ring: ccw(TERM), z0: 0, z1: LOW, facade: null, bevel: 0.3 })
  prism({ wall: stone, win: null, roof, ring: ccw(DECK), z0: LOW, z1: DECK_Z, facade: null, bevel: 0.3 })
  // The south-east block and the stair range on the land side.
  prism({ wall: stone, win: null, roof, ring: [[69.2, -19.75], [80.65, -19.65], [80.55, -2.25], [69.2, -2.3]], z0: 0, z1: 18.3, facade: null, bevel: 0.3 })
  prism({ wall: stone, win: null, roof, ring: [[-13, -45.25], [-2.6, -45.25], [-2.6, -23], [-13, -23]], z0: DECK_Z - 0.1, z1: 16.2, facade: null, bevel: 0.3 })

  // Walls towards the harbour: brick beside the end slip houses, glass between the others.
  {
    const r = ccw(DECK)
    for (let i = 0; i < r.length; i++) {
      const a = r[i], b = r[(i + 1) % r.length], len = L(a, b)
      if (HB.some(([p, q]) => (L(p, a) < 0.1 && L(q, b) < 0.1) || (L(p, b) < 0.1 && L(q, a) < 0.1))) continue // a slip's back wall
      const f = wallFrame(a, b, 0.06), m: XY = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]
      const pan = (p: Part, s0: number, s1: number, z0: number, z1: number, d = 0.06) => face(p, [f.at(s0, z0, d), f.at(s1, z0, d), f.at(s1, z1, d), f.at(s0, z1, d)], f.n)
      if ((m[0] < -34.7 && m[1] > 16.9) || (m[0] > 77 && m[1] > 10)) {
        pan(brick, 0, len, 0, DECK_Z)
        if (len > 6) for (const s of det ? [len / 2 - 1.1, len / 2 + 1.1] : [len / 2]) { pan(win, s - (det ? 0.8 : 1.8), s + (det ? 0.8 : 1.8), 8, 10.6, 0.12); if (det) { pan(stone, s - 0.06, s + 0.06, 8, 10.6, 0.16); pan(stone, s - 0.8, s + 0.8, 9.24, 9.36, 0.16) } }
        continue
      }
      if (len < 4 || f.n[1] < 0.6 || Math.min(a[1], b[1]) < 15) continue // only the harbour side
      pan(glass, 1, len - 1, 3, 12.5)
      if (det) {
        for (const s of spread(1, len - 1, Math.round((len - 2) / 2.6)).slice(1).map((v) => v - (len - 2) / Math.round((len - 2) / 2.6) / 2)) pan(stone, s - 0.06, s + 0.06, 3, 12.5, 0.14)
        for (const z of [6.1, 9.3]) pan(stone, 1, len - 1, z - 0.07, z + 0.07, 0.14)
      }
    }
  }

  // --- The waiting room: glass walls under a roof rising towards the harbour ---
  {
    const x0 = -8, x1 = 53, y0 = -8, y1 = 35
    const rz = (y: number) => 15.8 + ((y - y0) / (y1 - y0)) * (19.4 - 15.8)
    const c: XY[] = [[x0, y0], [x1, y0], [x1, y1], [x0, y1]]
    for (let i = 0; i < 4; i++) {
      const a = c[i], b = c[(i + 1) % 4], f = wallFrame(a, b, 0)
      face(glass, [[a[0], a[1], DECK_Z], [b[0], b[1], DECK_Z], [b[0], b[1], rz(b[1])], [a[0], a[1], rz(a[1])]], f.n)
      const fd = wallFrame(a, b, 0.08), len = L(a, b), n = Math.round(len / (det ? 4 : 8)), zt = (s: number) => rz(a[1] + (b[1] - a[1]) * (s / len))
      for (let k = 1; k < n; k++) {
        const s = (len * k) / n, w = det ? (k % 2 ? 0.09 : 0.2) : 0.25
        face(stone, [fd.at(s - w, DECK_Z), fd.at(s + w, DECK_Z), fd.at(s + w, zt(s)), fd.at(s - w, zt(s))], f.n)
      }
      if (det) face(stone, [fd.at(0, 14.55), fd.at(len, 14.55), fd.at(len, 14.7), fd.at(0, 14.7)], f.n)
      face(stone, [fd.at(0, rz(a[1]) - 0.9), fd.at(len, rz(b[1]) - 0.9), fd.at(len, rz(b[1]) + 0.1), fd.at(0, rz(a[1]) + 0.1)], f.n)
    }
    // The roof overhangs by a metre all round.
    const e: XY[] = [[x0 - 1, y0 - 1], [x1 + 1, y0 - 1], [x1 + 1, y1 + 1], [x0 - 1, y1 + 1]], at = (d: number) => e.map(([x, y]) => [x, y, rz(y) + d] as V3)
    face(roof, at(0), [0, 0, 1]); face(stone, at(-0.6), [0, 0, -1])
    for (let i = 0; i < 4; i++) { const j = (i + 1) % 4, t = at(0), u = at(-0.6); face(stone, [u[i], u[j], t[j], t[i]], wallFrame(e[i], e[j], 0).n) }
    // Glazed strips along the roof's two long edges.
    for (const [ya, yb] of [[y0 - 0.2, y0 + 1.3], [y1 - 3.2, y1 - 0.4]]) face(glass, [[x0 + 1, ya, rz(ya) + 0.05], [x1 - 1, ya, rz(ya) + 0.05], [x1 - 1, yb, rz(yb) + 0.05], [x0 + 1, yb, rz(yb) + 0.05]], [0, 0, 1])
  }

  // --- The slip houses: brick piers each side, a cream lintel over the slip, a canted steel roof ---
  {
    const BRICK_TOP = 16.5, OPEN_TOP = 11.0, OVER = 3.0, DEEP = 18.5
    HOUSES.forEach((h, i) => {
      const PIER = i ? 4 : 5
      const len = L(h.f1, h.f2), u: XY = [(h.f2[0] - h.f1[0]) / len, (h.f2[1] - h.f1[1]) / len], n: XY = [u[1], -u[0]], rd = Math.min(DEEP, h.depth)
      // Local point: s along the front (0 at f1), d landward from the front.
      const P = (s: number, d: number, z: number): V3 => [h.f1[0] + u[0] * s + n[0] * d, h.f1[1] + u[1] * s + n[1] * d, z]
      const toWater: V3 = [-n[0], -n[1], 0], xy = (q: V3[]) => ccw(q.map((p) => [p[0], p[1]] as XY))
      // the underside of the roof, d metres back from its edge
      const zs = (d: number) => (d < 8 ? 19.5 - (1.9 * d) / 8 : 17.6) - 0.35
      for (const [s0, s1] of [[0.5, 0.5 + PIER], [len - 0.5 - PIER, len - 0.5]]) {
        prism({ wall: brick, win: null, roof: brick, ring: xy([P(s0, OVER, 0), P(s1, OVER, 0), P(s1, h.depth, 0), P(s0, h.depth, 0)]), z0: 0, z1: BRICK_TOP, facade: null, bevel: 0.3 })
        // the brick carried up to the roof
        const Z = BRICK_TOP - 0.31, e = rd - 0.6
        face(brick, [P(s0, OVER, Z), P(s1, OVER, Z), P(s1, OVER, zs(OVER)), P(s0, OVER, zs(OVER))], toWater)
        for (const [s, k] of [[s0, -1], [s1, 1]]) for (const [d0, d1] of [[OVER, 8], [8, e]]) face(brick, [P(s, d0, Z), P(s, d1, Z), P(s, d1, zs(d1)), P(s, d0, zs(d0))], [u[0] * k, u[1] * k, 0])
      }
      // The lintel over the slip, with a gently curved soffit, and the dark slip beyond.
      const s0 = 0.5 + PIER, s1 = len - 0.5 - PIER, segs = det ? 12 : 6
      const soffit = (t: number) => OPEN_TOP + 0.9 * Math.sin(Math.PI * t)
      for (let k = 0; k < segs; k++) {
        const t0 = k / segs, t1 = (k + 1) / segs, a = s0 + (s1 - s0) * t0, b = s0 + (s1 - s0) * t1
        face(stone, [P(a, OVER, soffit(t0)), P(b, OVER, soffit(t1)), P(b, OVER, zs(OVER)), P(a, OVER, zs(OVER))], toWater)
        face(stone, [P(a, OVER, soffit(t0)), P(b, OVER, soffit(t1)), P(b, OVER + 2, soffit(t1)), P(a, OVER + 2, soffit(t0))], [0, 0, -1])
        if (det && k && k % 2 === 0) face(dark, [P(a - 0.04, OVER - 0.05, soffit(t0)), P(a + 0.04, OVER - 0.05, soffit(t0)), P(a + 0.04, OVER - 0.05, 17.2), P(a - 0.04, OVER - 0.05, 17.2)], toWater)
      }
      face(roof, [P(s0, OVER, BRICK_TOP), P(s1, OVER, BRICK_TOP), P(s1, h.depth, BRICK_TOP), P(s0, h.depth, BRICK_TOP)], [0, 0, 1])
      face(dark, [P(s0, h.depth - 0.06, 0), P(s1, h.depth - 0.06, 0), P(s1, h.depth - 0.06, OPEN_TOP + 1.2), P(s0, h.depth - 0.06, OPEN_TOP + 1.2)], toWater)
      face(dark, [P(s0, OVER + 2, OPEN_TOP + 1.2), P(s1, OVER + 2, OPEN_TOP + 1.2), P(s1, h.depth, OPEN_TOP + 1.2), P(s0, h.depth, OPEN_TOP + 1.2)], [0, 0, -1])
      // the slip is dark between its walls
      for (const [s, k] of [[s0 + 0.05, 1], [s1 - 0.05, -1]]) face(dark, [P(s, OVER + 0.4, 0), P(s, h.depth, 0), P(s, h.depth, OPEN_TOP + 1.2), P(s, OVER + 0.4, OPEN_TOP + 1.2)], [u[0] * k, u[1] * k, 0])
      // The house's back: brick over the deck, and the wall under the roof.
      face(brick, [P(s0, h.depth, OPEN_TOP), P(s1, h.depth, OPEN_TOP), P(s1, h.depth, BRICK_TOP), P(s0, h.depth, BRICK_TOP)], [n[0], n[1], 0])
      face(stone, [P(1, rd - 0.6, BRICK_TOP), P(len - 1, rd - 0.6, BRICK_TOP), P(len - 1, rd - 0.6, 17.2), P(1, rd - 0.6, 17.2)], [n[0], n[1], 0])
      // The roof: level behind, canted up over the last 8 m to the water, a thin edge on dark ribs.
      const prof: [number, number][] = [[0, 19.5], [8, 17.6], [rd, 17.6]], T = 0.35, E = 1
      for (let k = 0; k < 2; k++) {
        const [d0, z0] = prof[k], [d1, z1] = prof[k + 1]
        face(roof, [P(-E, d0, z0), P(len + E, d0, z0), P(len + E, d1, z1), P(-E, d1, z1)], [0, 0, 1])
        face(dark, [P(-E, d0, z0 - T), P(len + E, d0, z0 - T), P(len + E, d1, z1 - T), P(-E, d1, z1 - T)], [0, 0, -1])
        for (const [s, k2] of [[-E, -1], [len + E, 1]]) face(stone, [P(s, d0, z0 - T), P(s, d1, z1 - T), P(s, d1, z1), P(s, d0, z0)], [u[0] * k2, u[1] * k2, 0])
      }
      face(stone, [P(-E, 0, 19.5 - T), P(len + E, 0, 19.5 - T), P(len + E, 0, 19.5), P(-E, 0, 19.5)], toWater)
      face(stone, [P(-E, rd, 17.6 - T), P(len + E, rd, 17.6 - T), P(len + E, rd, 17.6), P(-E, rd, 17.6)], [n[0], n[1], 0])
      // ribs from the brick out to the roof's edge
      for (const s of spread(-E, len + E, det ? 9 : 4)) for (const k of [-1, 1]) face(dark, [P(s + 0.12 * k, 0.3, 19.5 - T), P(s + 0.12 * k, OVER, 19.5 - T - 0.65), P(s + 0.12 * k, OVER, 17.5), P(s + 0.12 * k, 0.3, 18.7)], [u[0] * k, u[1] * k, 0])
      if (det) face(dark, [P(-E, 1.4, 18.45), P(len + E, 1.4, 18.45), P(len + E, 1.4, 18.7), P(-E, 1.4, 18.7)], toWater)
    })
  }

  // --- The white louvred arch over the ramp, on masts ---
  {
    const A: XY = [-105.2, -35.6], D: XY = [0.924, 0.3826], N: XY = [-0.3826, 0.924] // along it, and towards the harbour
    // metres along; the land edge's offset and height; the harbour edge's
    const K = [[0, -4, 12, -0.5, 14], [8, -3.6, 14.3, 1, 17], [16, -3, 19, 2.5, 20], [24, -3, 21.6, 3, 23], [32, -3, 24, 4, 24.4], [40, -3, 26, 4.5, 26], [50, -3, 26.8, 4.5, 27.2], [60, -3.6, 27, 4.2, 28], [68, -4.2, 26.8, 3.6, 27.8], [76, -5, 24.6, 2.8, 27], [84, -6, 22.4, 2.2, 25.4], [92, -7, 19.6, 1.4, 24.2], [98, -7.6, 17.6, 0.6, 22.2]]
    const at = (t: number, k: number): V3 => {
      let i = 0
      while (i < K.length - 2 && t > K[i + 1][0]) i++
      const a = K[i], b = K[i + 1], q = (t - a[0]) / (b[0] - a[0]), m = a.map((v, j) => v + (b[j] - v) * q)
      const o = m[1] + (m[3] - m[1]) * k, z = m[2] + (m[4] - m[2]) * k
      return [A[0] + D[0] * t + N[0] * o, A[1] + D[1] * t + N[1] * o, z]
    }
    const bar = (p: V3, q: V3, r: number) => { const l = Math.hypot(q[0] - p[0], q[1] - p[1]) || 1, w: XY = [-(q[1] - p[1]) / l, (q[0] - p[0]) / l], sec = (c: V3): V3[] => [[-r, -r], [r, -r], [r, r], [-r, r]].map(([i, j]) => [c[0] + w[0] * i, c[1] + w[1] * i, c[2] + j]); stone.sweep([sec(p), sec(q)]) }
    const steps = K.map((k) => k[0])
    for (let i = 0; i < steps.length - 1; i++) {
      for (const k of det ? [0, 0.5, 1] : [0, 1]) bar(at(steps[i], k), at(steps[i + 1], k), det ? 0.22 : 0.35)
      if (!det) { const q = [at(steps[i], 0), at(steps[i + 1], 0), at(steps[i + 1], 1), at(steps[i], 1)]; for (const k of [1, -1]) { const lift = q.map((p) => [p[0], p[1], p[2] + 0.1 * k] as V3); face(stone, [lift[0], lift[1], lift[2]], [0, 0, k]); face(stone, [lift[0], lift[2], lift[3]], [0, 0, k]) } }
    }
    // the louvres, canted slats across the ribbon
    if (det) for (let t = 0.8; t < 98; t += 1.5) {
      const a = at(t, -0.06), b = at(t, 1.06), c = at(t + 0.85, 1.06), d = at(t + 0.85, -0.06), up = (p: V3, z: number): V3 => [p[0], p[1], p[2] + z]
      for (const k of [1, -1]) { const e = 0.04 * k; face(stone, [up(a, e), up(b, e), up(c, 0.35 + e)], [0, 0, k]); face(stone, [up(a, e), up(c, 0.35 + e), up(d, 0.35 + e)], [0, 0, k]) }
    }
    // ten masts, leaning back over the ribbon, their tops where lidar has them
    for (const [t, o, z] of [[7, -5, 20], [16, -5, 25], [25, -4.6, 28], [34.5, -4.6, 30.4], [44, -4.4, 32], [54, -4.8, 32.4], [64.5, -5.2, 32], [73, -6.6, 30], [81, -7.6, 28.4], [90, -8.4, 26.4]]) {
      const foot = (dt: number, oo: number, zz: number): V3 => [A[0] + D[0] * (t + dt) + N[0] * oo, A[1] + D[1] * (t + dt) + N[1] * oo, zz], w = det ? 0.24 : 0.32
      const b = foot(-1.5, t < 56 ? -5.8 : 1.2, DECK_Z - 0.2), c = foot(0.6, o, z)
      const sec = (p: V3, r: number): V3[] => [[-r, -r], [r, -r], [r, r], [-r, r]].map(([i, j]) => [p[0] + i, p[1] + j, p[2]])
      stone.loft([sec(b, w), sec(c, w * 0.7)]); stone.cap(sec(c, w * 0.7), true)
    }
  }

  // The deck's plant and the terrace's parapet.
  for (const [x0, y0, x1, y1, z] of [[-41, 1.5, -33, 8, 15.4], [-27.5, 5.5, -22, 12.5, 15.6]]) block(stone, x0, y0, x1, y1, DECK_Z, z)

  const parts: { part: Part; material: MaterialSpec }[] = [
    { part: stone, material: PALETTE.stone },
    { part: brick, material: finish('st-george-brick', 0xa9634f) },
    { part: roof, material: finish('st-george-roof', 0xe2e3df) },
    { part: win, material: PALETTE.window },
    { part: glass, material: windowVariant(2, 0x9fb6c0) },
    { part: dark, material: finish('st-george-shadow', 0x5b5f63) },
  ]
  return parts.filter((x) => x.part.triangles)
}

for (const det of [false, true]) {
  const id = `nyc-st-george-terminal${det ? '.detail' : ''}`, parts = build(det), triangles = parts.reduce((s, x) => s + x.part.triangles, 0)
  const glb = writeGlb('St. George Ferry Terminal', parts, { license: 'CC0-1.0', frame: 'Y up, -Z north, +X east, metres; origin at the ground anchor', bearing: 56, osm: 'way/241853804', height: 32.4 })
  console.log(`${id}: ${triangles} triangles, ${glb.length} bytes; ${parts.map((x) => `${x.material.name} ${x.part.triangles}`).join(', ')}`)
  if (parts.length > materialLimit(parts.map((x) => x.material.name), det)) throw new Error('too many materials')
  if (triangles > (det ? 40000 : 6500) || glb.length > (det ? 1_500_000 : 250_000)) throw new Error('budget exceeded')
  await Bun.write(new URL(`../models/${id}.glb`, import.meta.url).pathname, glb)
}
