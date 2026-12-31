/**
 * Childs Restaurant Building on the Boardwalk, Coney Island (Dennison &
 * Hirons, 1923; terracotta by the Atlantic Terra Cotta Company from models
 * by Max Keck, coloured by Duncan Smith; restored 2015–16; NYC landmark
 * 2003) — procedural, CC0-1.0, no textures.
 * bun generators/nyc-childs-coney-island.ts
 *
 * Map frame: x = east, y = north, z up, metres, in the building's own frame
 * at bearing 351.5 (its long walls along West 21st Street). Anchor: area
 * centroid of OSM way/248474798 (-73.9876078, 40.5729067). The Boardwalk
 * front is the south edge, 9.6° off square to the side walls.
 *
 * Only the Childs building. The amphitheatre beside it (OSM way/518329921)
 * is a model of its own, `nyc-ford-amphitheater`; nothing here reaches past
 * this building's own outline on that side.
 *
 * The state it shows: August 2025 (Allison Meier's photo). The La Tombola
 * restaurant's window signs of 2021 are gone, no name stands on the front,
 * and the city has since sought a new operator (NYCEDC, 2026). The roof
 * sign's steel frame still stands without its blue Ford oval, and the row of
 * letters on its lower edge, facing east, still reads AMPHITHEATER (photos of
 * July 2024). They are lettered as the exception for a building's own sign;
 * their bulbs are dark in every photo, so they stay unlit.
 *
 * Terracotta: the reliefs are drawn as bold flat shapes, one over the other,
 * in their own glazes: buff, sea blue, deep blue, sea green, ochre, rust.
 * Traced from Rhododendrites' square-on photo; the roundels of Neptune and
 * of the ship from close-ups. Left to right the four roundels are Neptune
 * with his trident, a galleon, a ship under a single sail, and two dolphins
 * at a fountain. The first model drew all of it in one teal.
 *
 * Evidence
 * - OSM: way/248474798 (2102 Boardwalk West, height 12.9), 30.3 × 76–80 m.
 *   City building footprint (NYC Open Data): roof 12.9 m over the ground.
 * - Published: LPC designation report LP-2106 (4 February 2003): the
 *   architects, Keck and Smith, the glazes, the West 21st Street wall's 14
 *   bays (12 arches between two higher end bays) with roundels between, the
 *   plain brick west wall. Wikipedia, "Childs Restaurant (Boardwalk)".
 * - Lidar: USGS 3DEP NY_NewYorkCity (flown 2014, during the works): the roof
 *   10.9 m over the lowest ground, 7.5 m over the Boardwalk, at the level of
 *   the roof garden's floor; the street walls stand 3.2 m higher. The first
 *   model's hall filled that up to a flat roof 10.8 m over the Boardwalk.
 * - USGS NAIP orthophoto (public domain): one flat pale roof, the pergola.
 * - Photos:
 *   - "Childs' Restaurant (84184p).jpg", Rhododendrites, CC BY-SA 4.0
 *     (July 2021): the Boardwalk front square on, 58.05 px a metre on the
 *     30.7 m front; every front dimension is scaled from it
 *   - "Childs Restaurant Building", Allison Meier, CC BY 4.0 (Flickr,
 *     August 2025): the front today, the columns' marbles, the roof frame,
 *     placed by fitting this camera and the last one together
 *   - "Ship", Kevin (kschlot1), CC BY 2.0 (Flickr); "Poseidon" and "Child's
 *     Restaurant Detail", Allison Meier, CC BY 2.0 (Flickr, 2011)
 *   - "Childs", a.hahn, CC BY 2.0 (Flickr, 2010), before the restoration
 *   - "Ford Amphitheater in Coney Island 003, 022, 026.jpg", Kidfly182: the
 *     West 21st Street wall and the corner pavilion's side, used for the
 *     first model and not seen again for this one
 *   - "Ford Amphitheater in Coney Island 021, 024.jpg", Kidfly182, CC BY 4.0
 *     (July 2024): the letters AMPHITHEATER, traced from 024 and scaled to
 *     the frame above them (1.1 m high, 7.8 m long)
 * - Terrain (Mapterhorn): 0.5 m at the north-east corner to 2.5 m at the
 *   Boardwalk, so the Boardwalk front starts 2.0 m up (FG) and the walls run
 *   down to y = 0.
 *
 * Estimated: the pavilions' depth (5.5 m), the pergola's (7 m), the West
 * 21st Street wall's openings, the reliefs on the pavilions' sides (the same
 * as in front), the roof frame's far end (its near post is measured: 4.7 m
 * behind the front, 20 m over the Boardwalk). Two flagpoles are left out.
 */
import { Part, type V3 } from './mesh'
import { PALETTE, finish } from './palette'
import { prism, capPoly, type XY } from './nyc-570-lexington'
import { Pen, strokes } from './lettering'
import { curve, type Pt } from './outline-letters'
import { type At, arcPts, arched, band, bar, disc, raised, rect, rod, save, shape, turned, wall } from './coney-kit'

const FG = 2.0
const A: XY = [-15.0, -41.2], B: XY = [15.3, -36.1], C: XY = [15.3, 38.7], D: XY = [-15.0, 38.7]
const TW = 5.4, TD = 5.5, TERRACE = 7.0
const F = wall(A, B), L = F.L
const SHOULDER = FG + 11.8, DECK = FG + 7.5, PARAPET = FG + 10.7
/** Photo pixels of the front (84184p at 1920 px) to metres along it and up. */
const X = (px: number) => (px - 67.3) / 58.05, Z = (py: number) => FG + (1110 - py) / 58.05
const ARCHES = [0, 1, 2, 3, 4].map((k) => X(965.5) + 4.12 * (k - 2)), ROUNDELS = [609.5, 847.7, 1087, 1323.6].map(X)
const SPRING = Z(860), R0 = 1.63, R1 = 1.98, R2 = 2.36

type Glazes = Record<'stucco' | 'buff' | 'blue' | 'navy' | 'green' | 'ochre' | 'rust' | 'win' | 'roof' | 'grille' | 'dark' | 'lamp', Part>

/** Mirrors a right-hand outline (from the axis round and back to it) into a whole one. */
const both = (r: Pt[]): Pt[] => [...r, ...r.slice().reverse().filter(([x]) => x > 0).map(([x, y]) => [-x, y] as Pt)]

/**
 * The great cartouche round a pavilion's oval window, about (c, z0). Units:
 * the photo's enlarged pixels, 174.15 a metre, u from the axis, v downward.
 */
function cartouche(g: Glazes, at: At, c: number, det: boolean) {
  const K = 174.15, z = (v: number) => FG + (2520 - v) / K
  const put = (ring: Pt[]) => ring.map(([u, v]) => [c + u / K, z(v)] as Pt)
  const flat = (p: Part, ring: Pt[], d: number) => shape(p, at, put(ring), d)
  const twin = (p: Part, ring: Pt[], d: number) => { flat(p, ring, d); flat(p, ring.map(([u, v]) => [-u, v]), d) }
  const line = (p: Part, pts: Pt[], w: number, d: number) => { for (const q of [1, -1]) strokes(p, [pts.map(([u, v]) => [q * u, v] as Pt)], { width: w, depth: 0, flat: true, place: (u, v, e) => at(c + u / K, z(v), d + e) }) }

  // The buff scrollwork behind everything, with the broken pediment on top.
  const back = both([[0, 495], [48, 505], [62, 482], [92, 468], [118, 482], [160, 530], [232, 565], [226, 610], [226, 690], [242, 735], [212, 800], [285, 812], [297, 868], [262, 915], [232, 935], [250, 1000], [252, 1090], [215, 1150], [150, 1120], [100, 1060], [0, 1060]])
  if (det) raised(g.buff, at, put(back), 0, 0.12)
  else flat(g.buff, back, 0.06)
  flat(g.green, both([[0, 1055], [165, 1062], [168, 1175], [122, 1188], [84, 1152], [56, 1205], [22, 1260], [0, 1264]]), det ? 0.14 : 0.09)
  flat(g.blue, both([[0, 640], [60, 650], [155, 676], [160, 800], [185, 850], [190, 940], [165, 1020], [158, 1072], [0, 1075]]), det ? 0.16 : 0.12)
  flat(g.ochre, both([[0, 698], [45, 704], [80, 730], [117, 730], [120, 772], [142, 830], [146, 900], [136, 960], [114, 988], [112, 1026], [75, 1032], [40, 1056], [0, 1062]]), det ? 0.2 : 0.15)
  flat(g.grille, disc(0, 886, 117, 160, det ? 20 : 10), det ? 0.23 : 0.18)
  if (!det) {
    for (const q of [-1, 1]) {
      flat(g.green, [[q * 262, 1000], [q * 350, 1090], [q * 432, 1010], [q * 432, 960], [q * 350, 1035], [q * 290, 960]], 0.06)
      flat(g.buff, [[q * 405, 740], [q * 459, 740], [q * 459, 1230], [q * 405, 1230]], 0.05)
    }
    return
  }
  // The window's iron lattice.
  for (let i = -3; i <= 3; i++) { const u = i * 33, h = 160 * Math.sqrt(Math.max(0, 1 - (u / 117) ** 2)); if (h > 30) strokes(g.dark, [[[u, 886 - h], [u, 886 + h]]], { width: 6, depth: 0, flat: true, place: (a, b, e) => at(c + a / K, z(b), 0.26 + e) }) }
  for (let i = -4; i <= 4; i++) { const v = i * 35, h = 117 * Math.sqrt(Math.max(0, 1 - (v / 160) ** 2)); strokes(g.dark, [[[-h, 886 + v], [h, 886 + v]]], { width: 6, depth: 0, flat: true, place: (a, b, e) => at(c + a / K, z(b), 0.27 + e) }) }
  // The pediment's rust mouldings and dentils, its scallop shell and its fish.
  line(g.rust, [[60, 497], [72, 480], [92, 472], [114, 486], [160, 534], [232, 566]], 17, 0.17)
  line(g.rust, [[226, 590], [158, 596]], 14, 0.17)
  for (const u of [170, 186, 202, 218]) twin(g.dark, [[u, 604], [u + 7, 604], [u + 7, 616], [u, 616]], 0.15)
  const shell = (u0: number, v0: number, r: number, a0: number, a1: number, p: Part, d: number) => {
    const pts: Pt[] = [[u0, v0]]
    for (let i = 0; i <= 6; i++) { const a = ((a0 + ((a1 - a0) * i) / 6) * Math.PI) / 180; pts.push([u0 + r * Math.cos(a), v0 - r * Math.sin(a)]) }
    flat(p, pts, d)
  }
  shell(0, 632, 62, 15, 165, g.buff, 0.24)
  shell(0, 632, 40, 60, 120, g.navy, 0.26)
  flat(g.rust, both([[0, 500], [40, 520], [46, 548], [0, 540]]), 0.2)
  flat(g.green, both([[0, 540], [52, 552], [52, 582], [0, 578]]), 0.2)
  flat(g.buff, [[-16, 500], [16, 500], [24, 455], [14, 410], [28, 366], [4, 378], [-22, 362], [-10, 410], [-22, 455]], 0.12)
  flat(g.green, [[24, 440], [44, 458], [20, 470]], 0.13)
  flat(g.green, [[-24, 440], [-44, 458], [-20, 470]], 0.13)
  // Leaves of seaweed over the blue.
  for (const q of [1, -1]) for (const [u, v, a, l] of [[60, 668, -20, 52], [120, 700, -70, 46], [138, 780, -80, 42], [166, 850, -60, 44], [170, 930, -100, 46], [140, 1000, -120, 44], [92, 1050, -160, 48], [30, 672, 5, 36]]) {
    const t = (a * Math.PI) / 180, dx = Math.cos(t), dy = -Math.sin(t)
    flat(u % 4 ? g.green : g.buff, [[q * u, v], [q * (u + dx * l * 0.5 - dy * 9), v + dy * l * 0.5 + dx * 9], [q * (u + dx * l), v + dy * l], [q * (u + dx * l * 0.5 + dy * 9), v + dy * l * 0.5 - dx * 9]], 0.215)
  }
  // Scrolls and scallops at the sides.
  for (const q of [1, -1]) {
    shell(q * 210, 868, 78, q > 0 ? -62 : 118, q > 0 ? 62 : 242, g.rust, 0.14)
    shell(q * 210, 868, 62, q > 0 ? -58 : 122, q > 0 ? 58 : 238, g.buff, 0.17)
    for (const [u, v, r] of [[204, 660, 26], [212, 760, 24], [205, 825, 24], [222, 1098, 28]]) { flat(g.rust, disc(q * u, v, r, r, 10), 0.15); flat(g.buff, disc(q * u, v, r * 0.6, r * 0.6, 8), 0.17) }
    flat(g.ochre, [[q * 62, 1080], [q * 112, 1084], [q * 128, 1122], [q * 96, 1136], [q * 58, 1120]], 0.18)
  }
  // Neptune's bearded head under the window.
  flat(g.ochre, both([[0, 1062], [30, 1070], [46, 1096], [38, 1112], [0, 1100]]), 0.24)
  flat(g.buff, both([[0, 1078], [32, 1092], [36, 1140], [20, 1172], [0, 1180]]), 0.27)
  flat(g.green, both([[0, 1165], [30, 1150], [34, 1200], [12, 1248], [0, 1255]]), 0.29)
  for (const q of [-13, 13]) flat(g.dark, disc(q, 1118, 5, 4, 6), 0.29)
  // Garlands of shells to a slim urn on each side, with pendants under it.
  for (const q of [1, -1]) {
    const swag = curve([q * 262, 985], [q * 345, 1155], [q * 425, 995], 7)
    swag.forEach(([u, v], i) => flat([g.green, g.buff, g.blue][i % 3], disc(u, v, 30, 28, 7), 0.12 + 0.012 * (i % 3)))
    flat(g.rust, [[q * 414, 742], [q * 432, 712], [q * 450, 742]], 0.12)
    flat(g.buff, [[q * 403, 745], [q * 461, 745], [q * 446, 772], [q * 442, 805], [q * 456, 850], [q * 452, 910], [q * 412, 910], [q * 408, 850], [q * 422, 805], [q * 418, 772]], 0.12)
    flat(g.ochre, [[q * 414, 850], [q * 450, 850], [q * 447, 905], [q * 417, 905]], 0.14)
    flat(g.rust, [[q * 396, 912], [q * 468, 912], [q * 456, 938], [q * 408, 938]], 0.14)
    flat(g.buff, disc(q * 432, 996, 34, 34, 10), 0.15)
    flat(g.blue, disc(q * 432, 996, 19, 19, 8), 0.17)
    flat(g.green, disc(q * 432, 1072, 30, 32, 8), 0.12)
    flat(g.buff, disc(q * 432, 1068, 15, 18, 6), 0.14)
    flat(g.green, [[q * 412, 1110], [q * 452, 1110], [q * 458, 1160], [q * 444, 1240], [q * 420, 1240], [q * 406, 1160]], 0.1)
    flat(g.buff, disc(q * 432, 1150, 15, 15, 6), 0.13)
  }
}

/** A roundel: a wreath of fish and shells round a picture on blue. */
function roundel(g: Glazes, at: At, c: number, z: number, k: number, det: boolean) {
  const r = 0.445, put = (ring: number[][]) => ring.map(([u, v]) => [c + u * r, z + v * r] as Pt), pic = (p: Part, ring: number[][], d: number) => shape(p, at, put(ring), d)
  if (det) raised(g.green, at, disc(c, z, 0.64, 0.64, 18), 0, 0.12)
  else shape(g.green, at, disc(c, z, 0.66, 0.66, 10), 0.06)
  if (det) {
    for (let i = 0; i < 14; i++) { const a = (2 * Math.PI * i) / 14; shape([g.buff, g.blue, g.buff, g.ochre][i % 4], at, disc(c + 0.55 * Math.cos(a), z + 0.55 * Math.sin(a), 0.075, 0.06, 6), 0.14) }
    shape(g.buff, at, disc(c, z, 0.48, 0.48, 18), 0.145)
  }
  shape(g.navy, at, disc(c, z, det ? r : 0.48, det ? r : 0.48, det ? 18 : 10), det ? 0.16 : 0.09)
  const d = det ? 0.17 : 0.1
  if (k === 0) { // Neptune, seated on the waves with his trident
    pic(g.buff, [[-0.3, 0.45], [0.05, 0.42], [0.45, 0.32], [0.78, 0.3], [0.8, 0.18], [0.3, 0.12], [0.42, -0.18], [0.62, -0.5], [0.05, -0.55], [-0.12, -0.2], [-0.35, 0.1]], d)
    pic(g.buff, disc(-0.18, 0.62, 0.17, 0.2, 8), d)
    pic(g.ochre, [[-0.36, 0.74], [-0.02, 0.72], [0.02, 0.95], [-0.1, 0.84], [-0.18, 0.98], [-0.26, 0.85], [-0.38, 0.96]], d + 0.01)
    if (det) {
      pic(g.green, [[-0.34, 0.6], [-0.14, 0.46], [-0.02, 0.58], [-0.1, 0.28], [-0.32, 0.3]], d + 0.01)
      strokes(g.ochre, [put([[0.82, 0.55], [-0.62, -0.42]]), put([[-0.3, -0.42], [-0.62, -0.42], [-0.62, -0.12]])], { width: 0.035, depth: 0, flat: true, place: (u, v, w) => at(u, v, d + 0.02 + w) })
      pic(g.green, [[-0.88, -0.05], [-0.55, 0.12], [-0.4, -0.1], [-0.6, -0.45], [-0.82, -0.38]], d + 0.005)
    }
  } else if (k === 1) { // the galleon
    pic(g.rust, [[-0.75, -0.42], [-0.78, 0.12], [-0.62, 0.42], [-0.3, 0.3], [-0.2, -0.02], [0.35, -0.12], [0.62, -0.05], [0.5, -0.42]], d)
    pic(g.buff, [[-0.1, 0.72], [0.35, 0.62], [0.55, 0.25], [0.35, -0.02], [-0.12, 0.05], [-0.02, 0.4]], d + 0.01)
    pic(g.buff, [[0.52, 0.45], [0.82, 0.3], [0.86, -0.02], [0.55, 0.02], [0.62, 0.22]], d + 0.01)
    if (det) { pic(g.ochre, [[-0.7, 0.42], [-0.35, 0.42], [-0.32, 0.6], [-0.52, 0.78], [-0.7, 0.62]], d + 0.02); pic(g.ochre, disc(0.18, 0.3, 0.14, 0.14, 8), d + 0.02); strokes(g.dark, [put([[-0.16, 0.86], [-0.08, -0.05]])], { width: 0.03, depth: 0, flat: true, place: (u, v, w) => at(u, v, d + 0.03 + w) }) }
  } else if (k === 2) { // a ship under one great sail
    pic(g.rust, [[-0.72, -0.28], [-0.2, -0.22], [0.35, -0.12], [0.45, 0.3], [0.75, 0.35], [0.7, -0.2], [0.5, -0.48], [-0.5, -0.5]], d)
    pic(g.buff, [[-0.08, 0.78], [-0.55, 0.35], [-0.72, -0.1], [-0.38, -0.02], [0.0, -0.08], [0.05, 0.35]], d + 0.01)
    if (det) { pic(g.ochre, disc(-0.3, 0.2, 0.13, 0.13, 8), d + 0.02); strokes(g.dark, [put([[0.06, 0.88], [0.1, -0.15]])], { width: 0.03, depth: 0, flat: true, place: (u, v, w) => at(u, v, d + 0.03 + w) }); pic(g.ochre, [[0.08, 0.8], [0.42, 0.72], [0.1, 0.6]], d + 0.02) }
  } else { // two dolphins at a fountain
    if (det) pic(g.blue, disc(0, 0, 0.98, 0.98, 18), 0.165)
    for (const q of [-1, 1]) pic(g.buff, [[q * 0.12, -0.42], [q * 0.4, -0.32], [q * 0.62, -0.02], [q * 0.6, 0.35], [q * 0.4, 0.5], [q * 0.85, 0.42], [q * 0.82, -0.1], [q * 0.55, -0.55]], d)
    pic(g.buff, [[-0.05, -0.4], [0.05, -0.4], [0.12, 0.6], [0, 0.82], [-0.12, 0.6]], d + 0.01)
  }
  if (det) pic(g.blue, [[-0.86, -0.42], [-0.45, -0.34], [0, -0.46], [0.45, -0.34], [0.86, -0.42], [0.55, -0.78], [0, -0.94], [-0.55, -0.78]], d + 0.035)
  else if (k !== 3) pic(g.blue, [[-0.85, -0.45], [0.85, -0.45], [0.4, -0.86], [-0.4, -0.86]], d + 0.02)
}

function build(det: boolean) {
  const g = Object.fromEntries(['stucco', 'buff', 'blue', 'navy', 'green', 'ochre', 'rust', 'win', 'roof', 'grille', 'dark', 'lamp'].map((k) => [k, new Part()])) as Glazes
  if (!det) { g.navy = g.blue; g.green = g.blue; g.grille = g.rust; g.ochre = g.buff; g.dark = g.roof }
  const { stucco, buff, blue, green, ochre, rust, win, roof, dark } = g
  const at = F.at, n = det ? 16 : 8
  const back = (p: XY, k: number): XY => [p[0], p[1] + k]

  // ------------------------------------------------------------- the masses
  // One flat roof at the roof garden's level, inside higher street walls.
  const fa = F.xy(TW), fb = F.xy(L - TW)
  prism({ wall: stucco, win: null, roof: null, ring: [back(A, TD), fa, fb, back(B, TD), C, D], z0: 0, z1: DECK, facade: null, bevel: 0 })
  capPoly(roof, [back(A, TD), fa, fb, back(B, TD), C, D], DECK)
  const T = 0.4
  for (const [a, b, c, d] of [
    [back(B, TD), C, [C[0] - T, C[1] - T], [B[0] - T, B[1] + TD]],
    [C, D, [D[0] + T, D[1] - T], [C[0] - T, C[1] - T]],
    [D, back(A, TD), [A[0] + T, A[1] + TD], [D[0] + T, D[1] - T]],
  ] as XY[][]) prism({ wall: stucco, win: null, roof: stucco, ring: [a, b, c, d], z0: DECK, z1: PARAPET, facade: null, bevel: 0 })

  // The two corner pavilions, a scrolled gable on every side.
  const gable: Pt[] = both([[0, 12.96], [0.36, 12.96], [0.38, 12.6], [0.5, 12.34], [0.6, 12.42], [0.62, 12.78], [0.78, 12.95], [1.02, 12.96], [1.26, 12.84], [1.42, 12.68], [1.72, 12.34], [2.05, 12.05], [TW / 2, 11.8]].map(([u, z]) => [u, z + FG] as Pt))
  for (const a of [A, F.xy(L - TW)]) {
    const ring: XY[] = [a, [a[0] + F.u[0] * TW, a[1] + F.u[1] * TW], [a[0] + F.u[0] * TW, a[1] + F.u[1] * TW + TD], [a[0], a[1] + TD]]
    prism({ wall: stucco, win: null, roof, ring, z0: 0, z1: SHOULDER, facade: null, bevel: 0 })
    for (let i = 0; i < 4; i++) {
      const w = wall(ring[i], ring[(i + 1) % 4]), k = w.L / TW, c = w.L / 2
      const out = gable.map(([u, z]) => [c + u * k, z] as Pt)
      raised(stucco, w.at, out, -0.35, 0.02)
      shape(stucco, (s, z, d = 0) => w.at(w.L - s, z, -0.35 - d), out.map(([s, z]) => [w.L - s, z]), 0)
      for (const q of [-1, 1]) { // the scrolls
        if (det) { raised(stucco, w.at, disc(c + q * 0.95 * k, FG + 12.55, 0.42, 0.42, 14), 0, 0.14); shape(buff, w.at, disc(c + q * 0.95 * k, FG + 12.55, 0.3, 0.3, 12), 0.17); shape(stucco, w.at, disc(c + q * 0.95 * k, FG + 12.55, 0.23, 0.23, 10), 0.19); shape(buff, w.at, disc(c + q * 0.95 * k, FG + 12.55, 0.1, 0.1, 8), 0.21) }
        else shape(buff, w.at, disc(c + q * 0.95 * k, FG + 12.55, 0.42, 0.42, 8), 0.06)
      }
      if (det) for (let j = 0; j < out.length; j++) { // the coping, down each shoulder
        const [p, q] = [out[j], out[(j + 1) % out.length]].sort((a, b) => b[0] - a[0])
        if (Math.min(Math.abs(p[0] - c), Math.abs(q[0] - c)) < 1.3 * k || Math.abs(p[0] - q[0]) > 1) continue
        buff.quad(w.at(p[0], p[1] - 0.18, 0.08), w.at(p[0], p[1] + 0.03, 0.08), w.at(q[0], q[1] + 0.03, 0.08), w.at(q[0], q[1] - 0.18, 0.08))
      }
    }
    // The painted urn over the middle.
    const [cx, cy] = wall(ring[0], ring[1]).xy(TW / 2, -0.5), m = det ? 12 : 6, z = FG + 12.96
    prism({ wall: buff, win: null, roof: buff, ring: [[cx - 0.36, cy - 0.4], [cx + 0.36, cy - 0.4], [cx + 0.36, cy + 0.4], [cx - 0.36, cy + 0.4]], z0: SHOULDER, z1: z, facade: null, bevel: 0 })
    turned(buff, cx, cy, [[0.26, z], [0.13, z + 0.12], [0.17, z + 0.3]], m)
    turned(green, cx, cy, [[0.17, z + 0.3], [0.32, z + 0.52]], m)
    turned(g.navy, cx, cy, [[0.32, z + 0.52], [0.37, z + 0.95]], m)
    turned(buff, cx, cy, [[0.37, z + 0.95], [0.38, z + 1.1], [0.12, z + 1.2], [0.1, z + 1.4], [0.16, z + 1.45]], m)
    turned(rust, cx, cy, [[0.1, z + 1.45], [0.12, z + 1.58], [0, z + 1.8]], m)
  }

  // ----------------------------------------------- the pavilions' ornament
  const side = wall(B, back(B, TD)), west = wall(back(A, TD), A)
  cartouche(g, at, X(223.7), det)
  cartouche(g, at, L - X(223.7), det)
  cartouche(g, side.at, TD / 2, det)
  cartouche(g, west.at, TD / 2, det)
  /** A doorway in its terracotta frame, a broken pediment and an urn on top. */
  const door = (w: At, c: number, leaves: boolean) => {
    const z1 = FG + 3.55, hw = 1.0
    if (det) {
      bar(buff, w, c - 1.5, c - hw, FG, z1, 0, 0.14, 'lr'); bar(buff, w, c + hw, c + 1.5, FG, z1, 0, 0.14, 'lr')
      bar(buff, w, c - 1.5, c + 1.5, z1, FG + 4.15, 0, 0.14, 'lrb')
      bar(buff, w, c - 1.62, c + 1.62, FG + 4.15, FG + 4.3, 0, 0.28, 'lrtb')
      for (let i = 0; i < 9; i++) for (const q of [-1, 1]) shape([blue, green, rust][i % 3], w, disc(c + q * 1.25, FG + 0.45 + i * 0.36, 0.11, 0.11, 6), 0.16)
      for (const q of [-1, 1]) { shape(rust, w, disc(c + q * 0.55, FG + 3.85, 0.3, 0.12, 8), 0.16); shape(buff, w, [[c + q * 1.45, FG + 4.3], [c + q * 0.9, FG + 4.42], [c + q * 0.45, FG + 4.75], [c + q * 0.2, FG + 4.82], [c + q * 0.2, FG + 4.3]], 0.1); shape(blue, w, disc(c + q * 0.5, FG + 4.72, 0.13, 0.13, 8), 0.13); shape(rust, w, disc(c + q * 1.38, FG + 4.46, 0.1, 0.1, 8), 0.13) }
      raised(buff, w, [[c, FG + 3.6], [c + 0.2, FG + 3.75], [c + 0.14, FG + 4.12], [c - 0.14, FG + 4.12], [c - 0.2, FG + 3.75]], 0.14, 0.22)
      shape(blue, w, [[c - 0.15, FG + 4.32], [c + 0.15, FG + 4.32], [c, FG + 4.75]], 0.13)
    } else {
      rect(buff, w, c - 1.5, c + 1.5, FG, FG + 4.3, 0.06)
      shape(buff, w, [[c - 1.5, FG + 4.3], [c + 1.5, FG + 4.3], [c, FG + 4.95]], 0.06)
    }
    shape(buff, w, [[c - 0.14, FG + 4.85], [c + 0.14, FG + 4.85], [c + 0.12, FG + 5.02], [c + 0.42, FG + 5.22], [c + 0.44, FG + 5.34], [c - 0.44, FG + 5.34], [c - 0.42, FG + 5.22], [c - 0.12, FG + 5.02]], 0.1)
    shape(rust, w, [[c - 0.1, FG + 5.34], [c + 0.1, FG + 5.34], [c, FG + 5.62]], 0.1)
    rect(win, w, c - hw, c + hw, FG + (leaves ? 0 : 0.35), z1, det ? 0.03 : 0.1)
    if (det) {
      bar(dark, w, c - hw, c + hw, FG + 2.38, FG + 2.5, 0.03, 0.08, 'tb')
      for (const s of [-hw + 0.05, hw - 0.05, ...(leaves ? [0] : [])]) bar(dark, w, c + s - 0.06, c + s + 0.06, FG, s ? z1 : FG + 2.4, 0.03, 0.08, 'lr')
      if (leaves) { for (const q of [-1, 1]) for (const s of [0.12, 0.9]) rect(dark, w, c + q * s - 0.05, c + q * s + 0.05, FG, FG + 2.4, 0.07); rect(dark, w, c - hw, c + hw, FG, FG + 0.2, 0.08) }
    }
  }
  door(at, X(238), true)
  door(at, L - X(238) + 0.1, false)

  // ------------------------------------------------------------- the arcade
  const cut = (c: number, r: number, m: number): Pt[] => arcPts(c, SPRING, r, r, m).map(([s, z]) => [Math.max(c - 2.06, Math.min(c + 2.06, s)), z])
  ARCHES.forEach((c, k) => {
    // The glass behind its reveal, under a black steel fan.
    shape(win, at, arched(c, 2 * R0, FG + 0.05, SPRING, R0, n), 0.03)
    // The arch's face: a buff rope, then shells and leaves on blue.
    band(stucco, at, cut(c, R0, n), cut(c, R1, n), 0.1)
    if (det) {
      band(buff, at, cut(c, R1, n), cut(c, R1 + 0.07, n), 0.2)
      band(blue, at, cut(c, R1 + 0.07, n), cut(c, R2 - 0.09, n), 0.17)
      band(buff, at, cut(c, R2 - 0.09, n), cut(c, R2, n), 0.22)
      const ri = cut(c, R0, n), ro = cut(c, R2, n)
      for (let i = 0; i < n; i++) { stucco.quad(at(...ri[i + 1], 0.03), at(...ri[i], 0.03), at(...ri[i], 0.1), at(...ri[i + 1], 0.1)); buff.quad(at(...ro[i], 0.22), at(...ro[i], 0), at(...ro[i + 1], 0), at(...ro[i + 1], 0.22)) }
      for (let i = 1; i < 28; i++) { const a = (Math.PI * i) / 28, s = 2.13 * Math.cos(a); if (Math.abs(s) < 2) shape(i % 2 ? buff : ochre, at, disc(c + s, SPRING + 2.13 * Math.sin(a), 0.075, 0.075, 6), 0.19) }
      const rib = (a: number, b: number, m: number, r: number) => band(dark, at, arcPts(c, SPRING, r - 0.05, r - 0.05, m), arcPts(c, SPRING, r + 0.05, r + 0.05, m), 0.09 + a * b * 0)
      rib(0, 0, n, R0 - 0.05); rib(0, 0, 12, 0.93)
      for (const a of [45, 90, 135]) { const t = (a * Math.PI) / 180; strokes(dark, [[[c + 0.95 * Math.cos(t), SPRING + 0.95 * Math.sin(t)], [c + 1.6 * Math.cos(t), SPRING + 1.6 * Math.sin(t)]]], { width: 0.08, depth: 0, flat: true, place: (u, v, w) => at(u, v, 0.085 + w) }) }
      rect(dark, at, c - R0, c + R0, SPRING - 0.05, SPRING + 0.05, 0.095)
      for (const s of [-R0 + 0.05, -0.93, 0.93, R0 - 0.05]) rect(dark, at, c + s - 0.05, c + s + 0.05, FG, SPRING, 0.09)
      for (const [a, b] of [[-R0, -0.93], [0.93, R0]]) for (const z of [1.75, 2.85]) rect(dark, at, c + a, c + b, FG + z, FG + z + 0.08, 0.09)
      rect(dark, at, c - R0, c + R0, FG, FG + 0.55, 0.092)
      if (k === 1 || k === 3) { rect(dark, at, c - 0.93, c + 0.93, FG + 2.35, FG + 2.5, 0.094); rect(dark, at, c - 0.08, c + 0.08, FG, FG + 2.4, 0.096) } // the doors
    } else band(blue, at, cut(c, R1, n), cut(c, R2, n), 0.12)
  })
  // Columns of four marbles between the arches, capitals of scrolls and crabs.
  const marble = det ? [buff, green, roof, g.grille] : [buff, buff, buff, buff]
  for (let k = 0; k <= 5; k++) {
    const s = ARCHES[0] - 2.06 + 4.12 * k, end = k === 0 || k === 5
    if (det && !end) {
      const [x, y] = F.xy(s, 0.05)
      turned(marble[k - 1], x, y, [[0.3, FG + 0.25], [0.27, FG + 3.9]], 10)
      turned(buff, x, y, [[0.4, FG], [0.4, FG + 0.12], [0.3, FG + 0.25]], 10)
      bar(ochre, at, s - 0.42, s + 0.42, FG + 4.18, SPRING + 0.02, 0, 0.42)
      bar(rust, at, s - 0.32, s + 0.32, FG + 3.9, FG + 4.18, 0, 0.36, 'lrb')
      for (const q of [-1, 1]) { raised(rust, at, disc(s + q * 0.33, FG + 4.12, 0.15, 0.15, 10), 0.36, 0.46); shape(ochre, at, disc(s + q * 0.33, FG + 4.12, 0.08, 0.08, 8), 0.48) }
      // The cone of sea leaves where two arches meet.
      shape(ochre, at, [[s, SPRING + 0.1], [s + 0.16, SPRING + 0.5], [s + 0.09, SPRING + 0.95], [s, SPRING + 1.25], [s - 0.09, SPRING + 0.95], [s - 0.16, SPRING + 0.5]], 0.24)
      shape(buff, at, disc(s, SPRING + 0.85, 0.1, 0.1, 8), 0.26)
    } else {
      rect(marble[0], at, s - 0.28, s + 0.28, FG, FG + 3.9, 0.16)
      bar(rust, at, s - 0.4, s + 0.4, FG + 3.9, SPRING, 0, det ? 0.25 : 0.2, det ? 'lrtb' : '')
    }
  }
  bar(stucco, at, TW, L - TW, DECK, FG + 8.45, -0.3, 0, 't')
  rect(stucco, (u, z, d = 0) => at(L - u, z, -0.3 - d), TW, L - TW, DECK, FG + 8.45, 0)
  ROUNDELS.forEach((c, k) => roundel(g, at, c, Z(716.5), k, det))

  // The frieze of leaping dolphins, a box on brackets under each opening.
  ARCHES.forEach((c) => {
    const a = c - 1.76, b = c + 1.76, o = det ? 0.32 : 0.12
    bar(blue, at, a, b, FG + 8.1, FG + 8.42, 0, o, det ? 'lr' : '')
    bar(det ? green : blue, at, a, b, FG + 7.88, FG + 8.1, 0, o - (det ? 0.08 : 0), det ? 'lrb' : '')
    bar(det ? rust : buff, at, a - 0.03, b + 0.03, FG + 8.42, FG + 8.52, -0.2, o + 0.05, 'tblr')
    if (!det) return
    for (const s of [a + 0.14, b - 0.14]) { bar(buff, at, s - 0.13, s + 0.13, FG + 7.64, FG + 8.0, 0, 0.28); shape(ochre, at, disc(s, FG + 8.26, 0.16, 0.16, 10), o + 0.03) }
    shape(buff, at, disc(c, FG + 8.26, 0.16, 0.16, 12), o + 0.02); shape(blue, at, disc(c, FG + 8.24, 0.09, 0.09, 8), o + 0.03)
    for (const q of [-1, 1]) for (const s0 of [0.32, 0.98]) { // a dolphin, tail toward the shell
      const P = (u: number, v: number): Pt => [c + q * (s0 + u), FG + 8.12 + v]
      shape(buff, at, [P(0, 0.05), P(0.1, 0.2), P(0.26, 0.26), P(0.44, 0.2), P(0.56, 0.04), P(0.4, 0.1), P(0.26, 0.13), P(0.12, 0.08)], o + 0.02)
      shape(green, at, [P(0.02, 0.0), P(0.55, 0.0), P(0.28, 0.07)], o + 0.015)
    }
    bar(dark, at, a + 0.15, b - 0.15, FG + 9.05, FG + 9.11, -0.12, -0.06)
    for (const s of [a + 0.18, c - 0.6, c + 0.6, b - 0.18]) bar(dark, at, s - 0.03, s + 0.03, FG + 8.5, FG + 9.05, -0.12, -0.06, 'lr')
    for (const z of [8.65, 8.8, 8.95]) rect(dark, at, a + 0.15, b - 0.15, FG + z, FG + z + 0.025, -0.08)
  })

  // ------------------------------------------ the roof garden and its pergola
  const PB = FG + 10.9, PT = FG + 11.24
  const q = (s: number, d: number): At => (u, z, e = 0) => { const p = F.xy(s + u, e); return [p[0], p[1] + d, z] }
  for (const s of ROUNDELS) {
    bar(stucco, at, s - 0.57, s + 0.57, DECK, FG + 10.36, -0.65, 0.02, 'lr'); rect(stucco, (u, z, d = 0) => at(2 * s - u, z, -0.65 - d), s - 0.57, s + 0.57, DECK, FG + 10.36, 0)
    bar(det ? green : blue, at, s - 0.57, s + 0.57, FG + 10.36, PB, -0.65, 0.08, 'lrb')
    if (det) {
      shape(buff, at, disc(s, FG + 10.6, 0.2, 0.13, 8), 0.1) // a crab
      for (const e of [-1, 1]) {
        for (const c of [0.3, 0.42]) shape(buff, at, disc(s + e * 0.42, FG + 10.3 + c, 0.09, 0.14, 8), 0.12)
        raised(ochre, at, [[s + e * 0.57, FG + 10.88], [s + e * 1.12, FG + 10.88], [s + e * 1.1, FG + 10.68], [s + e * 0.86, FG + 10.6], [s + e * 0.78, FG + 10.34], [s + e * 0.62, FG + 10.24], [s + e * 0.57, FG + 10.36]], -0.3, 0)
        shape(green, at, disc(s + e * 0.92, FG + 10.74, 0.11, 0.09, 8), 0.02)
      }
    }
  }
  const s0 = TW - 0.55, s1 = L - TW + 0.55
  for (const d of [0, TERRACE - 0.5]) { const w = q(0, d); bar(stucco, w, s0, s1, PB, PT, -0.45, 0.14, 'tb'); if (d) for (const s of [TW + 0.3, ...ROUNDELS, L - TW - 0.3]) bar(stucco, w, s - 0.2, s + 0.2, DECK, PB, -0.4, 0, 'lr') }
  for (const s of [s0, s1]) rect(stucco, wall(F.xy(s, s === s0 ? -0.45 : 0.14), F.xy(s, s === s0 ? 0.14 : -0.45)).at, 0, 0.59, PB, PT, 0)
  const raft = det ? 29 : 13
  for (let i = 0; i < raft; i++) {
    const s = s0 + 0.35 + ((s1 - s0 - 0.7) * i) / (raft - 1), w = det ? 0.09 : 0.14, P = (u: number, y: number, z: number): V3 => { const p = F.xy(s + u, 0.3); return [p[0], p[1] + y, z] }
    const y1 = TERRACE + 0.5, z0 = PT, z1 = PT + 0.24
    stucco.quad(P(-w, 0, z1), P(w, 0, z1), P(w, y1, z1), P(-w, y1, z1)); stucco.quad(P(-w, 0, z0), P(w, 0, z0), P(w, 0, z1), P(-w, 0, z1))
    if (det) { stucco.quad(P(w, 0, z0), P(w, y1, z0), P(w, y1, z1), P(w, 0, z1)); stucco.quad(P(-w, y1, z0), P(-w, 0, z0), P(-w, 0, z1), P(-w, y1, z1)); stucco.quad(P(-w, y1, z0), P(w, y1, z0), P(w, 0, z0), P(-w, 0, z0)) }
  }
  // Black lanterns leaning out over the front, which they light at night.
  for (const px of [358, 478, 598, 727, 857, 960, 1083, 1204, 1325, 1449, 1574]) {
    const s = X(px), foot = at(s + 0.35, PT, -0.1), head = at(s, FG + 12.15, 0.55)
    if (det) { rod(dark, foot, head, 0.07); turned(dark, head[0], head[1], [[0, head[2] - 0.36], [0.17, head[2] - 0.36], [0.13, head[2] - 0.02], [0, head[2] + 0.1]], 8) }
    turned(g.lamp, head[0], head[1], [[0, head[2] - 0.55], [0.15, head[2] - 0.42], [0, head[2] - 0.36]], 6)
  }
  // The frame of the roof sign behind the east pavilion.
  {
    const p = (y: number, z: number, e = 0): V3 => { const o = F.xy(28.5); return [o[0] + e, o[1] + y, FG + z] }, w = det ? 0.16 : 0.28
    for (const y of [4.7, 8.5]) { rod(roof, p(y, 7.4, -0.3), p(y, 20, -0.3), det ? 0.32 : 0.4); rod(roof, p(y, 7.4, -5.6), p(y, 15.6, -0.3), det ? 0.26 : 0.34) }
    for (const z of det ? [17.3, 18.8, 20.3] : [17.3, 20.3]) rod(roof, p(2.9, z), p(10.3, z), w)
    for (const y of det ? [2.9, 4.7, 6.6, 8.5, 10.3] : [2.9, 10.3]) rod(roof, p(y, 17.3), p(y, 20.3), w)
    // Its letters: deep blue boxes on two rails, read from the east. Each is
    // [left, right] in 024's pixels, which run 214 to the metre.
    for (const z of det ? [16.25, 17.0] : [16.25]) rod(roof, p(3.1, z), p(10.2, z), det ? 0.1 : 0.2)
    const H = 1.1, pen = new Pen()
    const letter = (ch: string, l: number, r: number) => {
      const a = 2.9 + (l + 14 - 60) / 214.2, b = 2.9 + (r - 14 - 60) / 214.2, m = (a + b) / 2, t = H - 0.08, o = 0.08, h = H * 0.52
      const bowl = () => pen.moveTo([a, t]).lineTo([b - 0.2, t]).quadTo([b, t], [b, (t + h) / 2], det ? 4 : 1).quadTo([b, h], [b - 0.2, h], det ? 4 : 1).lineTo([a, h])
      if (ch === 'A') pen.moveTo([a, 0]).lineTo([m, H]).lineTo([b, 0]).moveTo([a + 0.12, 0.34]).lineTo([b - 0.12, 0.34])
      if (ch === 'M') pen.moveTo([a, 0]).lineTo([a, H]).moveTo([a, H]).lineTo([m, 0.05]).lineTo([b, H]).moveTo([b, H]).lineTo([b, 0])
      if (ch === 'T') pen.moveTo([a - 0.06, t]).lineTo([b + 0.06, t]).moveTo([m, t]).lineTo([m, 0])
      if ('PHIER'.includes(ch)) pen.moveTo([ch === 'I' ? m : a, 0]).lineTo([ch === 'I' ? m : a, H])
      if (ch === 'H') pen.moveTo([b, 0]).lineTo([b, H]).moveTo([a, h]).lineTo([b, h])
      if (ch === 'E') for (const z of [o, h, t]) pen.moveTo([a, z]).lineTo([b + 0.06, z])
      if (ch === 'P' || ch === 'R') bowl()
      if (ch === 'R') pen.moveTo([m, h]).lineTo([b, 0])
    }
    const X24 = [43, 192, 212, 380, 413, 540, 555, 685, 715, 750, 765, 890, 903, 1030, 1062, 1180, 1187, 1332, 1303, 1428, 1445, 1568, 1582, 1715]
    ;[...'AMPHITHEATER'].forEach((ch, i) => letter(ch, X24[2 * i], X24[2 * i + 1]))
    const o = { width: det ? 0.16 : 0.19, place: (u: number, v: number, e: number) => p(u, 16.1 + v, e) }
    if (det) strokes(g.navy, pen.paths, { ...o, depth: 0.3, back: true })
    else for (const q of [1, -1]) strokes(g.navy, pen.paths, { ...o, depth: 0.25, flat: true, place: (u, v, e) => p(u, 16.1 + v, e * q) })
  }

  // ------------------------------------------------------- West 21st Street
  // Twelve arches with roundels between, over a plain ground storey, and a
  // squared window in the higher bay at the north end.
  {
    const E = wall(back(B, TD), C), pitch = (E.L - 5.6) / 12, z0 = FG + 0.6, sp = FG + 3.6
    for (let k = 0; k < 12; k++) {
      const c = 0.4 + pitch * (k + 0.5)
      shape(win, E.at, arched(c, 3.1, z0, sp, 1.55, det ? 12 : 6), 0.05)
      if (det) {
        band(buff, E.at, arcPts(c, sp, 1.55, 1.55, 12), arcPts(c, sp, 1.65, 1.65, 12), 0.12)
        band(blue, E.at, arcPts(c, sp, 1.65, 1.65, 12), arcPts(c, sp, 1.92, 1.92, 12), 0.1)
        band(buff, E.at, arcPts(c, sp, 1.92, 1.92, 12), arcPts(c, sp, 2.0, 2.0, 12), 0.12)
        rect(dark, E.at, c - 1.55, c + 1.55, sp - 0.05, sp + 0.05, 0.08)
        for (const s of [-0.75, 0.75]) rect(dark, E.at, c + s - 0.05, c + s + 0.05, z0, sp + 1.3, 0.08)
        bar(buff, E.at, c - 1.65, c + 1.65, z0 - 0.15, z0, 0, 0.12, 'tb')
      } else band(blue, E.at, arcPts(c, sp, 1.55, 1.55, 6), arcPts(c, sp, 1.95, 1.95, 6), 0.08)
      if (k < 11) roundel(g, E.at, c + pitch / 2, FG + 5.95, det ? k % 4 : 3, false)
    }
    bar(buff, E.at, 0, E.L, PARAPET - 0.3, PARAPET + 0.03, -0.45, 0.1, 'tb')
    rect(win, E.at, E.L - 3.9, E.L - 1.5, z0, FG + 4.6, 0.05)
    if (det) for (const [a, b] of [[E.L - 4.15, E.L - 3.9], [E.L - 1.5, E.L - 1.25]]) bar(buff, E.at, a, b, z0, FG + 4.85, 0, 0.1, 'lr')
    if (det) bar(buff, E.at, E.L - 3.9, E.L - 1.5, FG + 4.6, FG + 4.85, 0, 0.1, 'tb')
  }
  return g
}

/** The lanterns light the Boardwalk front, strongest under the pergola. */
const lit = (p: V3, n: V3) => (n[2] > 0.6 || n[1] > 0.3 || p[1] > -30 || p[2] < FG || p[2] > FG + 16 ? 0 : Math.min(0.85, 0.35 + (p[2] - FG) * 0.05))

if (import.meta.main) for (const det of [false, true]) {
  const g = build(det), glow = (name: string, color: number) => ({ ...finish(name, color), floodlight: lit })
  await save('Childs Restaurant, Coney Island', 'nyc-childs-coney-island', det, [
    { part: g.stucco, material: { ...finish('childs-stucco', 0xece3d3), floodlight: (p: V3, n: V3) => (n[1] < -0.5 ? lit(p, n) : 0) } },
    { part: g.buff, material: glow('childs-buff', 0xddcbac) },
    { part: g.blue, material: glow('childs-sea-blue', 0x4f84a0) },
    { part: g.rust, material: glow('childs-rust', 0xb27e60) },
    { part: g.win, material: finish('window', 0x4f7187, 0.35) },
    { part: g.roof, material: PALETTE.roof },
    ...(det ? [
      { part: g.navy, material: glow('childs-deep-blue', 0x3464a4) },
      { part: g.green, material: glow('childs-sea-green', 0x6e8f7e) },
      { part: g.ochre, material: glow('childs-ochre', 0xd0ad60) },
      { part: g.grille, material: glow('childs-grille', 0xb58d88) },
      { part: g.dark, material: finish('childs-black-steel', 0x3f4246) },
    ] : []),
    { part: g.lamp, material: finish(det ? 'lamp-lanterns' : 'neon-lantern', 0xe8dcc0) },
  ], { bearing: 351.5, osm: 'way/248474798', height: FG + 20.4 })
}
