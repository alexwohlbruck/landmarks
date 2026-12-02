/**
 * Munich Airport: the Terminal 2 satellite (2016), freestanding on the
 * apron east of Terminal 2 — procedural, CC0-1.0, no textures.
 *
 *   bun generators/munich-airport-satellite.ts
 *
 * Writes models/munich-airport-satellite.glb (low) and .detail.glb. Uses
 * the airport kit in frankfurt-airport-terminal-1.ts and the Munich colours
 * in munich-airport-terminal-1.ts.
 *
 * Map frame: metres, turned to bearing 352.5 (square to runways 08/26):
 * +y runs along the building (north-north-west). Anchor = area-weighted
 * centroid of the outline (11.7987756, 48.3547367); the brief's
 * 48.3488, 11.7885 is 700 m off, on the apron. y = 0 is the apron.
 *
 * Identity (photos): a 620 m glass bar on a white base with a thin white
 * roof edge, white "M" gate houses with jet bridges on both long sides,
 * and in the middle of the east side a taller glazed block under an
 * overhanging white roof carrying the apron-control cab: a sea-green glass
 * box leaning outward, on a pale stone base.
 *
 * Evidence
 * - OSM: relation/7290182 "Terminal 2 Satellit" (7 levels; outer
 *   way/26558418 and three 1 m slot inners, which are not drawn) and the
 *   building:part way/212870801 "Vorfeldkontrolle" (the apron-control cab
 *   on the roof). The People Mover tunnel to Terminal 2 is underground.
 * - No lidar or surface model (Bavaria's are not on the evidence list):
 *   heights are photo-scaled.
 * - Photos (Wikimedia Commons, EVIDENCE):
 *   Aerial_view_of_Terminal_2_Satellite_of_Munich_Airport_(1).jpg and _(2),
 *     Vasyatka1, CC BY-SA 4.0 (from the north-east, above: the bar, the
 *     centre block, the cab, the gate houses, the roof plant);
 *   Munich_Airport,_Terminal_2_Satellite_5525.jpg, Henry Kellner, CC BY-SA
 *     4.0 (the centre block and the cab, close, from the apron);
 *   Munich_Airport,_Terminal_2_Satellite_5522.jpg and _5523.jpg, Henry
 *     Kellner, CC BY-SA 4.0 (the glass front, the "M" gate houses);
 *   MUC_T2_satellite_2.jpg, Andrzej Otrębski, CC BY-SA 4.0 (far, whole).
 * - Heights (estimated, scaled against A320s at 11.8 m tail and 4 m
 *   fuselage): bar 18 m, its raised roof middle 22 m; centre block 24.5 m; cab base 25.5-30 m, cab
 *   glass 30-39 m (15 m across at the foot, 21 m at the top: it flares), roof to 40.2 m, antennas 43.4 m (drawn a little bolder than measured so the
 *   cab reads at map size, as the review asked); gate houses 10 m;
 *   jet-bridge floor 5 m.
 * - Colours: white panels, end blocks and roof edge; dark blue-green glass
 *   on the bar; sea-green cab glass; mid-grey roofs.
 * Doubts: the west side is seen only from above; the roof plant is drawn
 *   as a regular field of boxes.
 */
import { finish } from './palette'
import { type MaterialSpec } from './mesh'
import { clean, clip, cap, walls, lathe, type XY } from './clt-terminal'
import { writeModel, clipBox } from './la-lax-tom-bradley-terminal'
import { newKit, mass, spinePlant, jetBridge, kitMaterials, type Kit, type MassOpts } from './frankfurt-airport-terminal-1'
import { MUC } from './munich-airport-terminal-1'

export const ANCHOR = { lng: 11.7987756, lat: 48.3547367 }
export const BEARING = 352.5

// OSM outline in the model frame (OSM API map call, simplified 0.4 m)
/** relation/7290182 */
export const SAT: XY[][] = [[[-37.9,-303.2],[0.7,-303.8],[0.6,-310.9],[51.7,-311.8],[51.8,-302.2],[49.1,-302.1],[49.1,-298.1],[46.4,-298.1],[46.4,-296.4],[44.5,-296.4],[44.4,-301.4],[43.1,-301.4],[43.2,-291.5],[47.6,-291.6],[47.7,-289.0],[43.5,-288.9],[43.6,-284.5],[39.1,-285.2],[38.9,-301.9],[16.0,-301.5],[17.3,-218.4],[50.9,-219.0],[51.0,-210.4],[47.1,-210.3],[47.2,-206.2],[44.6,-206.2],[44.7,-197.0],[40.8,-196.9],[40.7,-205.8],[30.3,-205.6],[30.3,-207.2],[16.3,-206.9],[17.5,-129.6],[37.5,-130.0],[37.4,-134.3],[54.5,-134.6],[54.6,-123.8],[37.7,-123.5],[37.7,-126.1],[17.4,-125.7],[17.7,-104.9],[60.2,-105.6],[60.3,-101.8],[63.8,-101.8],[64.0,-93.3],[70.4,-93.5],[70.6,-82.2],[68.2,-82.2],[68.2,-82.8],[63.3,-82.8],[63.3,-86.2],[62.0,-86.2],[61.9,-88.4],[59.1,-88.3],[59.0,-94.0],[60.3,-94.0],[60.2,-99.6],[58.8,-99.6],[58.7,-101.7],[17.9,-101.0],[18.0,-99.3],[51.0,-99.8],[51.9,-43.2],[56.7,-43.3],[57.0,-23.8],[66.7,-24.0],[66.5,-34.0],[63.3,-33.9],[63.1,-48.9],[73.5,-49.1],[73.5,-45.2],[72.0,-45.2],[72.2,-34.3],[68.0,-34.3],[68.2,-22.4],[57.1,-22.3],[57.2,-17.9],[67.2,-18.1],[67.4,-1.9],[69.9,-1.9],[69.8,-4.0],[71.2,-4.0],[71.2,-2.3],[72.8,-2.3],[72.9,6.2],[71.6,6.2],[71.7,13.1],[64.3,13.3],[64.1,-2.2],[65.4,-2.3],[65.2,-15.1],[57.2,-15.0],[57.9,26.8],[66.2,26.7],[66.5,44.7],[72.5,44.6],[72.8,60.1],[64.4,60.2],[63.9,28.7],[57.9,28.8],[58.2,49.2],[53.0,49.3],[53.8,106.0],[21.3,106.5],[21.4,111.8],[62.9,111.1],[62.8,103.0],[64.4,103.0],[64.2,91.2],[66.1,91.1],[66.0,87.0],[73.7,86.8],[73.9,103.0],[67.2,103.1],[67.3,105.8],[66.4,105.8],[66.6,115.1],[21.4,115.9],[22.0,149.9],[55.0,149.3],[55.1,156.0],[54.0,156.0],[54.0,159.9],[51.9,159.9],[51.9,163.6],[49.8,163.7],[49.9,169.4],[46.0,169.4],[45.9,161.8],[35.4,162.0],[35.4,160.7],[21.5,160.9],[22.6,235.6],[51.3,235.1],[51.3,236.0],[57.4,235.9],[57.6,247.3],[56.2,247.3],[56.2,244.2],[53.2,244.2],[53.3,250.3],[51.3,250.3],[51.4,256.2],[47.0,256.3],[46.8,249.3],[36.9,249.5],[36.9,247.9],[22.9,248.2],[23.7,304.5],[-22.8,305.3],[-22.8,310.4],[-52.4,310.9],[-52.3,316.7],[-64.9,316.9],[-65.1,306.6],[-28.5,306.2],[-28.8,284.7],[-52.6,285.1],[-52.5,291.3],[-64.0,291.5],[-64.1,280.0],[-53.6,279.8],[-53.5,281.3],[-28.8,280.9],[-29.5,241.6],[-53.2,242.0],[-53.1,246.8],[-49.5,246.7],[-49.5,248.9],[-54.6,249.0],[-54.7,247.2],[-57.2,247.2],[-57.2,246.7],[-66.6,246.9],[-66.8,236.5],[-53.3,236.7],[-53.3,237.7],[-29.5,237.3],[-30.1,201.3],[-53.0,201.7],[-52.9,207.0],[-49.7,207.0],[-49.7,208.7],[-54.3,208.8],[-54.4,206.7],[-67.1,206.6],[-67.3,196.1],[-61.0,196.0],[-60.9,197.4],[-30.1,196.9],[-30.8,157.1],[-54.2,157.5],[-54.2,162.1],[-51.3,162.0],[-51.2,165.9],[-56.3,166.0],[-56.4,162.2],[-67.9,162.0],[-68.1,151.6],[-55.1,151.4],[-55.0,153.0],[-30.8,152.6],[-31.7,100.4],[-55.0,100.8],[-54.9,105.9],[-48.3,105.8],[-48.3,109.2],[-56.4,109.4],[-56.4,107.4],[-68.2,107.6],[-68.3,96.0],[-31.7,95.3],[-32.6,42.6],[-56.4,43.0],[-56.3,45.7],[-59.5,45.7],[-59.5,45.1],[-72.3,45.4],[-72.3,44.4],[-77.9,44.5],[-78.1,34.2],[-71.4,34.1],[-71.5,29.5],[-57.6,29.3],[-57.4,38.6],[-32.6,38.2],[-33.6,-22.4],[-57.3,-22.0],[-57.2,-16.3],[-69.8,-16.1],[-71.3,-16.4],[-71.5,-26.7],[-57.2,-26.9],[-57.2,-26.2],[-33.6,-26.6],[-34.5,-81.3],[-58.6,-80.9],[-58.5,-76.2],[-73.4,-75.9],[-73.4,-76.9],[-81.5,-76.7],[-81.5,-78.1],[-78.2,-78.1],[-78.3,-89.9],[-59.0,-90.2],[-58.9,-85.1],[-34.5,-85.5],[-35.3,-134.4],[-58.9,-134.0],[-58.8,-128.1],[-72.4,-127.9],[-72.5,-133.4],[-74.9,-133.4],[-74.9,-135.1],[-73.5,-135.1],[-73.5,-137.7],[-35.4,-137.9],[-36.0,-177.0],[-59.3,-176.6],[-59.2,-172.1],[-63.4,-172.0],[-63.3,-170.1],[-65.0,-170.1],[-65.0,-171.6],[-67.8,-171.6],[-67.8,-173.1],[-73.4,-173.0],[-73.5,-180.3],[-36.0,-180.9],[-36.6,-217.6],[-60.6,-217.2],[-60.5,-211.9],[-63.5,-211.8],[-63.5,-209.9],[-65.6,-209.9],[-65.6,-210.9],[-71.4,-210.8],[-71.4,-211.8],[-74.1,-211.8],[-74.2,-222.6],[-60.9,-222.3],[-60.8,-221.4],[-36.7,-221.8],[-37.2,-259.0],[-61.2,-258.5],[-61.1,-253.0],[-57.8,-253.0],[-57.8,-249.2],[-62.2,-249.1],[-61.7,-253.0],[-74.2,-253.4],[-74.4,-264.0],[-37.3,-264.6]]]
/** relation/7290182:inner */
export const SAT_IN: XY[][] = [[[22.4,154.2],[36.9,153.9],[37.0,157.6],[22.5,157.9]],[[23.3,240.4],[38.3,239.9],[38.4,243.9],[23.5,244.4]],[[16.3,-214.1],[30.8,-214.5],[30.9,-211.0],[16.4,-210.6]]]
/** way/212870801 */
export const TWR: XY[][] = [[[19.1,9.6],[18.5,-7.9],[35.7,-8.6],[36.3,9.0]]]

const SATM: Record<keyof Kit, MaterialSpec> = { ...MUC, win: { name: 'window', color: 0x4f7589, roughness: 0.35 }, glass: { name: 'glass', color: 0x7fc0bd, roughness: 0.24 } }

/** Cluster a ring's points along y (gaps over `gap`) into the boxes they bound. */
function boxesAlongY(r: XY[], gap: number) {
  const ys = r.map((p) => p[1]).sort((a, b) => a - b), runs: [number, number][] = []
  let a0 = ys[0]
  for (let i = 1; i < ys.length; i++) if (ys[i] - ys[i - 1] > gap) { runs.push([a0, ys[i - 1]]); a0 = ys[i] }
  runs.push([a0, ys.at(-1)!])
  return runs
}

export function build(detail: boolean) {
  const K = newKit()
  const ring = SAT[0], foot = [ring]
  const M = (r: XY[], z0: number, z1: number, o: MassOpts = {}) => mass(K, r, z0, z1, foot, detail, o)
  // the bar's long faces lean a little across the frame
  const west = clip(ring, 1, -0.0089, -36.5), east = clip(ring, -1, 0.0095, -20.3)
  const bar = clip(clip(ring, -1, 0.0089, 36.5), 1, -0.0095, 20.3)
  // the bar: one big dark curtain wall over a white base, white end blocks (no glass on the end faces or the last 14 m)
  M(bar, 0, 18, { glaze: [[4.6, 17]], fascia: 0.6, ribbon: true, ribbonMull: 10, mull: 3, glazeIf: (a, b) => Math.abs((a[1] + b[1]) / 2) < 290 && Math.abs(a[1] - b[1]) > 3 })
  // the thin white roof edge projecting 1.6 m all round the bar
  const barEave: XY[] = [[-38.1 + 0.0089 * -305, -305], [21.9 + 0.0095 * -305, -305], [21.9 + 0.0095 * 308, 308], [-38.1 + 0.0089 * 308, 308]]
  walls(K.trim, barEave, 17.7, 18.5); cap(K.trim, barEave, 17.7, false)
  // its top: a 1.6 m ring at 18.5 with an inner lip down to the bar's roof at 18
  const lean = (y: number): [number, number] => [-36.5 + 0.0089 * y, 20.3 + 0.0095 * y]
  const inner: XY[] = [[lean(-303.4)[0], -303.4], [lean(-303.4)[1], -303.4], [lean(306.4)[1], 306.4], [lean(306.4)[0], 306.4]]
  for (let i = 0; i < 4; i++) {
    const a = barEave[i], b = barEave[(i + 1) % 4], c = inner[(i + 1) % 4], d = inner[i]
    K.trim.quad([a[0], a[1], 18.5], [b[0], b[1], 18.5], [c[0], c[1], 18.5], [d[0], d[1], 18.5])
    K.trim.quad([c[0], c[1], 18], [d[0], d[1], 18], [d[0], d[1], 18.5], [c[0], c[1], 18.5])
  }
  // the raised middle of the roof, its sides glazed as clerestories
  const ridge = clean(clipBox(bar, -24, -298, 6, 298), 0.3)
  M(ridge, 18, 22, { upper: [[18.6, 21.2]], fascia: 0.8, bay: 14 })
  spinePlant(K.metal, ridge, 22, 5, [36, 10, 2.6])
  // the centre block on the east side, 24.5 m, under an overhanging roof
  const centre = clean(clipBox(east, 0, -101, 56, 112), 0.3)
  const cb = clean(clipBox(ring, 0, -101, 54, 112), 0.3)
  M(cb, 0, 24.5, { glaze: [[7, 23.4]], fascia: 0, ribbon: true, ribbonMull: 8, upper: [[7, 23.4]], minEdge: 4, mull: 3 })
  const eave: XY[] = [[12, -103], [57.5, -103], [57.5, 114], [12, 114]]
  walls(K.trim, eave, 24.5, 25.5); cap(K.roof, eave, 25.5); cap(K.trim, eave, 24.5, false)
  spinePlant(K.metal, [[14, -95], [50, -95], [50, -15], [14, -15]], 25.5, 2, [26, 12, 3])
  spinePlant(K.metal, [[14, 18], [50, 18], [50, 105], [14, 105]], 25.5, 2, [28, 12, 3])
  // the apron-control cab on the OSM part: stone base, sea-green glass leaning out, white roof
  const T = TWR[0], cx = (Math.min(...T.map((p) => p[0])) + Math.max(...T.map((p) => p[0]))) / 2, cy = (Math.min(...T.map((p) => p[1])) + Math.max(...T.map((p) => p[1]))) / 2
  const sq = (h: number): XY[] => [[cx - h, cy - h], [cx + h, cy - h], [cx + h, cy + h], [cx - h, cy + h]]
  walls(K.wall, sq(7), 25.5, 30); cap(K.roof, sq(7), 30)
  walls(K.glass, sq(7), 30, 39, sq(10.4))
  walls(K.trim, sq(10.7), 39, 40.2); cap(K.roof, sq(10.7), 40.2); cap(K.trim, sq(10.7), 39, false)
  for (const [dx, dy, h] of [[-3, 2, 43.4], [2.5, -3, 42.6]] as [number, number, number][]) lathe(K.metal, cx + dx, cy + dy, [[0.18, 40.2], [0.18, h], [0.01, h]], 6)
  // gate houses on both sides, 10 m, each with a jet bridge from its outer end
  let n = 0
  for (const [side, part] of [[-1, west], [1, east]] as [number, XY[]][]) {
    for (const [y0, y1] of boxesAlongY(part, 12)) {
      if (side > 0 && y0 > -101 && y1 < 112) continue // the centre block's own stubs
      const g = clean(clipBox(part, -200, y0 - 0.5, 200, y1 + 0.5), 0.3)
      if (g.length < 3) continue
      M(g, 0, 10, { glaze: [[6.4, 8.8]], fascia: 0.7, bay: 7, minEdge: 7 })
      const xs = g.map((p) => p[0]), tipX = side < 0 ? Math.min(...xs) : Math.max(...xs)
      jetBridge(K.metal, [tipX, (y0 + y1) / 2], [side, 0], 5, 16, (n++ % 2 ? 1 : -1) * 12, detail)
    }
  }
  if (import.meta.main) console.log('gate houses / jet bridges', n)
  void centre
  return kitMaterials(K, SATM)
}

if (import.meta.main) {
  const o = { bearing: BEARING, height: 43.4 }
  await writeModel('munich-airport-satellite.glb', 'Munich Airport Terminal 2 Satellite', build(false), { ...o, maxTris: 8000, maxBytes: 256_000 })
  await writeModel('munich-airport-satellite.detail.glb', 'Munich Airport Terminal 2 Satellite', build(true), { ...o, maxTris: 40_000, maxBytes: 1_572_864 })
}
