/**
 * Fortaleza de San Carlos de La Cabaña, La Habana (1763–1774): the long
 * bastioned fortress on the ridge east of the harbour, seen from the whole
 * old town as a pale stone wall along the green crest with the flat roofs
 * of its barracks behind. Drawn at readable scale: the enceinte as one
 * walled platform with its cordon and thick parapet, garitas on the main
 * salients, the long two-storey barracks blocks round the parade, and the
 * San Julián ravelin before the north front. Original procedural geometry,
 * CC0-1.0.
 *   bun generators/hav-la-cabana.ts
 * Uses the fort kit in hav-castillo-real-fuerza.ts (merge that first).
 *
 * Map frame: x east, y north, z up, metres; bearing 0. Anchor -82.349541,
 * 23.146731 = area centroid of the enceinte, OSM way/23880668
 * (barrier=city_wall, the main outer member of site relation/2732747).
 *
 * Plan (OSM, as tagged): the enceinte way/23880668; the ravelin
 * way/23918422 (building=yes, also an outer member of the site); the
 * barracks blocks way/235908931, way/235908930, way/279647376 (Museo de la
 * Comandancia del Che), way/235909010, the L-shaped block way/235911560 and
 * the curved block way/279647378; four small huts on the terreplein
 * (way/1100852794, way/1100914557, 1100914558, 1100914559, 1100914560) lie
 * under the platform and are listed in replaces. The relation is a site
 * boundary (type=site), not a building. The ditches (way/279647373,
 * way/260057475, retaining walls) and the hornwork wall way/23918423 to the
 * east are ground and walls outside the platform and are not modelled.
 *
 * Heights (no lidar or open aerials cover Cuba): the parade and terreplein
 * at about 40 m above the sea, estimated from Mapterhorn's z12 ground over
 * the ridge (36–44 m inside the walls) and Mariordo's panorama from the
 * Malecón, where the wall stands about 10 m over the hillside under it;
 * the parapet 1.2 m over that (Rob Oo's and Mmoyaq's photos); the barracks
 * two storeys, 8.5 m over the parade (Rob Oo's street photo, scaled by the
 * doors); the ravelin 3 m lower than the main platform. The south-east
 * end (x > 150) stands 5 m higher, at about 45 m: the z12 ground rises to
 * 42–44 m there along the ridge (estimated; no photo shows that end well).
 * The model's y = 0 is BASE = 18 m above the sea, the lowest ground the
 * map draws under the footprint (`terrain.ts check` reports 17.8 m).
 *
 * Ground: Mapterhorn is only z12 (about 30 m a pixel). It smears the
 * harbour-side scarp into a slope reaching sea level inside the footprint's
 * south-west edge, so the walls there run down further than the real ones
 * (they stand on the ridge, about 10 m tall). Elevation 0. See the report.
 *
 * Photos (Wikimedia Commons, all EVIDENCE):
 *  - Habana 01 2014 Fortaleza de San Carlos de la Cabaña 7516.JPG,
 *    Mariordo (Mario Roberto Durán Ortiz), CC BY-SA 3.0 (the harbour front
 *    from the Malecón, south-west)
 *    https://commons.wikimedia.org/wiki/File:Habana_01_2014_Fortaleza_de_San_Carlos_de_la_Caba%C3%B1a_7516.JPG
 *  - Havana - Cabaña Fortress (2017).jpg, P. Hughes, CC BY 4.0 (the wall
 *    on the crest from across the harbour)
 *    https://commons.wikimedia.org/wiki/File:Havana_-_Caba%C3%B1a_Fortress_(2017).jpg
 *  - Plaça d'Armes Fortalessa de San Carlos de la Cabaña 2.JPG, Mmoyaq,
 *    CC BY-SA 3.0 (the parade, barracks fronts and the chapel)
 *    https://commons.wikimedia.org/wiki/File:Pla%C3%A7a_d%27Armes_Fortalessa_de_San_Carlos_de_la_Caba%C3%B1a_2.JPG
 *  - Fortaleza de San Carlos de la Cabaña (38843543412).jpg, Rob Oo,
 *    CC BY 2.0 (a barracks street: the stone fronts and arched doors)
 *    https://commons.wikimedia.org/wiki/File:Fortaleza_de_San_Carlos_de_la_Caba%C3%B1a_(38843543412).jpg
 * No commercial imagery, no 3D tiles. Look-only: none.
 *
 * Review changes (lead, round 2): the Plaza de Armas (OSM way/1509786042)
 * is sunk 3.5 m below the ramparts with pale retaining walls and a pale
 * floor (Mmoyaq's photo, taken from the rampart, shows the drop and the
 * low wall); the terreplein is a mid grey (cabana-talus, paving and worn
 * grass) inside the pale cordon and parapet, and the scarp faces are the
 * same weathered grey as in Mariordo's and Hughes's harbour views, so the
 * walls read as walls with a pale edge. The Capilla de San Carlos (OSM
 * node/9331094522) is drawn as a white front on the barracks block north
 * of the parade with its belfry and small dome (Mmoyaq's photo); the
 * Puerta Principal as a pale gate mass with its arch on the land-front
 * curtain behind the San Julián ravelin (position from the published plan
 * of the fort, Wikipedia; no open photo of the gate itself).
 *
 * Doubts: the barracks' roofs are drawn as flat grey terraces: the photos
 * show parapeted flat roofs, no tile. The streets between the barracks lie
 * at rampart level here. The moat and the hornwork are left out. The
 * barracks blocks are OSM's outlines, which group rows of buildings and the
 * streets between them. The chapel's belfry is simplified to a square stage
 * with a small dome.
 */
import { Part } from './mesh'
import { finish, PALETTE } from './palette'
import { at, box, capPoly, ccw, prism, save, type XY } from './atl-flatiron-building'
import { onWall, archShape, revolve } from './atl-tech-tower'
import { capWithHole, clip, coralStone, cordon, courtWalls, garita, onScarp, OPENING, parapet, scarp } from './hav-castillo-real-fuerza'

const ANCHOR = { lng: -82.349541, lat: 23.146731 }
/** Height above the sea of the model's y = 0 (the lowest ground the map draws under the footprint). */
const BASE = 18

const ENCEINTE: XY[] = ccw([[-12.76, -63.13], [-11.4, -72.57], [-1.19, -78.27], [1.42, -82.45], [7.91, -89.19], [17.56, -92.78], [27.1, -99.22], [23.79, -103.89], [91.41, -155.14], [105.96, -166.33], [135.57, -183.55], [142.44, -206.73], [233.53, -219.15], [242.97, -220.4], [283.94, -211.58], [263.03, -189.1], [197.26, -117.75], [191.7, -116.34], [187.99, -118.14], [187.77, -123.82], [189.03, -132.8], [180.07, -138.62], [166.17, -142.11], [157.06, -129.01], [96.65, 6.64], [77.84, 11.35], [99.52, 26.25], [113.66, 31.53], [122.22, 21.64], [129.41, 22.33], [133.12, 31.95], [122.1, 114.22], [120.3, 127.8], [21.14, 116.19], [18.55, 114.28], [16.14, 112.5], [17.76, 104.98], [22.42, 101.3], [28.46, 97.83], [27.26, 83.97], [14.62, 67.51], [5.94, 74.54], [-62.96, 84.4], [-68.16, 85.29], [-137.39, 98.98], [-150.16, 96.39], [-151.02, 110.0], [-148.87, 119.66], [-147.12, 125.85], [-134.75, 129.72], [-132.84, 136.43], [-135.11, 142.31], [-268.79, 204.72], [-265.36, 152.31], [-272.08, 150.23], [-275.79, 139.18], [-273.7, 134.35], [-263.67, 127.18], [-244.51, 106.06], [-235.66, 61.59], [-218.17, 47.03], [-214.51, 43.97], [-206.91, 50.94], [-195.35, 40.61], [-125.98, 0.36], [-57.97, -6.74], [-16.52, -52.94]])
const RAVELIN: XY[] = ccw([[-94.74, 155.91], [-73.12, 150.96], [-70.95, 159.05], [-65.34, 164.01], [-60.99, 167.87], [-47.58, 174.88], [-31.64, 153.11], [-29.62, 141.47], [-6.23, 136.95], [-8.43, 155.12], [-44.26, 197.78], [-80.94, 178.9], [-85.23, 176.45]])
const BLOCKS: XY[][] = [
  [[-65.69, 57.84], [-70.29, 28.59], [-16.16, 20.18], [-11.54, 49.43]], // way/235908930
  [[-186.08, 76.57], [-191.03, 45.72], [-80.14, 28.22], [-75.21, 59.08]], // way/235908931
  [[52.35, -27.59], [78.71, -16.74], [129.38, -138.22], [103.02, -149.05]], // way/235909010
  [[44.89, 98.48], [109.43, 108.43], [111.53, 95.01], [108.42, 94.54], [111.84, 72.68], [106.16, 71.81], [108.03, 59.89], [92.1, 57.44], [86.58, 92.71], [46.75, 86.57]], // way/235911560
  [[-102.62, 21.02], [-54.3, 16.29], [-55.52, 3.88], [-103.86, 8.63]], // way/279647376
  [[162.23, -147.97], [172.29, -147.27], [181.41, -145.41], [189.35, -140.3], [197.07, -132.88], [203.14, -138.91], [194.96, -147.5], [186.78, -152.14], [172.99, -155.16], [161.76, -155.39]], // way/279647378
]

/** The Plaza de Armas, OSM way/1509786042 (place=square): the parade, sunk below the ramparts. */
const PLAZA: XY[] = ccw([[-48.4, 11.49], [-48.73, 4.8], [39.28, -90.71], [70.98, -122.14], [73.66, -106.12], [33.19, -11.72], [0.24, 13.12], [-9.26, 8.56], [-18.28, 5.81]])

const STONE = coralStone('cabana-stone', 0xe0d9c9)
const TALUS = { ...finish('cabana-talus', 0xb3aea3), floodlight: () => 0.7 }
const stone = new Part(), talus = new Part(), white = new Part(), roof = new Part(), win = new Part(), dark = new Part()
const block = white

const ZP = 40 - BASE, BAT = 0.07, SINK = 3.5

/** A walled platform: battered scarp from y = 0, cordon, thick parapet, terreplein at zTop. */
function platform(ring: XY[], zTop: number, hole?: XY[]) {
  const zc = zTop - 0.6
  // the weathered grey scarp under the pale cordon and parapet, as the harbour views show it
  scarp(talus, ring, 0, zc - 0.25, BAT)
  cordon(stone, ring, zc, 0.25)
  // pale parapet round a mid-grey terreplein (paving and worn grass), so the walls read as an edge
  const inner = parapet(stone, null, ring, zc + 0.25, zTop + 1.2, 2.4, 0.6, zTop)
  if (hole) {
    capWithHole(talus, inner, hole, zTop)
    courtWalls(stone, hole, zTop - SINK, zTop)
    capPoly(white, hole, zTop - SINK, true) // the parade's pale paths and lawns read lighter than the ramparts
  } else capPoly(talus, inner, zTop, true)
}
// the south-east end stands on higher ground along the ridge: a second terrace, 5 m up
const ZSE = ZP + 5, CUT = 150
platform(clip(ENCEINTE, (p) => CUT - p[0]), ZP, PLAZA)
platform(clip(ENCEINTE, (p) => p[0] - CUT), ZSE)
platform(RAVELIN, ZP - 3)

// ── the barracks blocks: two storeys of stone with a row of arched doors and upper windows ──
const BH = 8.5
for (const b of BLOCKS) {
  const ring = ccw(b), z0 = ring.every((p) => p[0] > CUT) ? ZSE : ZP
  prism(block, ring, z0 - 0.5, z0 + BH, roof, 0.35)
  for (let i = 0; i < ring.length; i++) {
    const a = ring[i], c = ring[(i + 1) % ring.length], L = Math.hypot(c[0] - a[0], c[1] - a[1])
    if (L < 8) continue
    const n = Math.floor((L - 3) / 8)
    for (let k = 0; k < n; k++) {
      const s = 1.5 + ((L - 3) * (k + 0.5)) / n
      onWall(dark, a, c, archShape(s, 1.5, z0, z0 + 2.3, 6), 0.05)
      onWall(win, a, c, [[s - 0.6, z0 + 4.8], [s + 0.6, z0 + 4.8], [s + 0.6, z0 + 6.6], [s - 0.6, z0 + 6.6]], 0.05)
    }
  }
}

// ── garitas on the main salients ──
const cx = ENCEINTE.reduce((s, p) => s + p[0], 0) / ENCEINTE.length, cy = ENCEINTE.reduce((s, p) => s + p[1], 0) / ENCEINTE.length
for (const g of [[283.94, -211.58], [142.44, -206.73], [27.1, -99.22], [-268.79, 204.72], [133.12, 31.95]] as XY[]) {
  const ang = Math.atan2(g[1] - cy, g[0] - cx)
  const c: XY = [g[0] - Math.cos(ang) * 2.2, g[1] - Math.sin(ang) * 2.2]
  const zp = (g[0] > CUT ? ZSE : ZP) + 1.2
  garita(stone, white, dark, c, 1.6, zp - 2.2, zp, 2.6, ang)
}

// ── the Capilla de San Carlos: its white baroque front on the barracks block north of the
// parade (OSM node/9331094522 at -48.8, 29.6), with the belfry over it ──
{
  const a: XY = [-16.16, 20.18], b: XY = [-70.29, 28.59] // the block's south face, outside to the right
  const L = Math.hypot(b[0] - a[0], b[1] - a[1]), t: XY = [(b[0] - a[0]) / L, (b[1] - a[1]) / L], n: XY = [t[1], -t[0]]
  const s0 = 31 // along the face to the chapel's axis (x ≈ -47)
  const P = (s: number, d: number): XY => [a[0] + t[0] * s + n[0] * d, a[1] + t[1] * s + n[1] * d]
  const q = ccw([P(s0 - 5, -0.2), P(s0 + 5, -0.2), P(s0 + 5, 0.9), P(s0 - 5, 0.9)])
  prism(white, q, ZP - 0.5, ZP + BH + 1.6, white, 0.25)
  onWall(dark, P(s0 - 5, 0.9), P(s0 + 5, 0.9), archShape(5, 2.2, ZP, ZP + 3.2, 8), 0.05)
  onWall(win, P(s0 - 5, 0.9), P(s0 + 5, 0.9), archShape(5, 1.4, ZP + 5.2, ZP + 6.6, 8), 0.05)
  // the belfry: a square stage with arched openings and a small dome, standing on the front
  const c = P(s0, -1.6)
  const bq = ccw([[c[0] - 1.7, c[1] - 1.7], [c[0] + 1.7, c[1] - 1.7], [c[0] + 1.7, c[1] + 1.7], [c[0] - 1.7, c[1] + 1.7]])
  prism(white, bq, ZP + BH, ZP + BH + 4.2, null, 0)
  for (let i = 0; i < 4; i++) onWall(dark, bq[i], bq[(i + 1) % 4], archShape(1.7, 1.4, ZP + BH + 1.8, ZP + BH + 3.1, 6), 0.05)
  revolve(roof, c, [[2.0, ZP + BH + 4.2], [2.0, ZP + BH + 4.5], [1.6, ZP + BH + 5.4], [0.9, ZP + BH + 6.0], [0.2, ZP + BH + 6.2], [0, ZP + BH + 6.9]], 12, Math.PI / 4, false, true)
}

// ── the Puerta Principal: the gate mass on the land-front curtain behind the San Julián ravelin ──
{
  const a: XY = [5.94, 74.54], b: XY = [-62.96, 84.4] // north curtain, outside to the right (north)
  const L = Math.hypot(b[0] - a[0], b[1] - a[1]), t: XY = [(b[0] - a[0]) / L, (b[1] - a[1]) / L], n: XY = [t[1], -t[0]]
  const sm = L / 2, P = (s: number, d: number): XY => [a[0] + t[0] * s + n[0] * d, a[1] + t[1] * s + n[1] * d]
  const g = ccw([P(sm - 7, -0.5), P(sm + 7, -0.5), P(sm + 7, 1.6), P(sm - 7, 1.6)])
  prism(white, g, 0, ZP + 3.0, white, 0.3)
  onScarp(dark, P(sm - 7, 1.6), P(sm + 7, 1.6), archShape(7, 4.2, ZP - 4.5, ZP - 1.4, 10), ZP, 0, 0.06)
}

await save('hav-la-cabana', 'Fortaleza de San Carlos de La Cabaña', [
  { part: stone, material: STONE },
  { part: talus, material: TALUS },
  { part: white, material: { ...PALETTE.stone, floodlight: () => 0.4 } },
  { part: roof, material: PALETTE.roof },
  { part: win, material: PALETTE.window },
  { part: dark, material: OPENING },
], { height: ZSE + BH, anchor: [ANCHOR.lat, ANCHOR.lng], bearing: 0 }, 6500)
