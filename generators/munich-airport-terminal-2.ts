/**
 * Munich Airport Terminal 2 (2003) — procedural, CC0-1.0, no textures.
 *
 *   bun generators/munich-airport-terminal-2.ts
 *
 * Writes models/munich-airport-terminal-2.glb (low) and .detail.glb. Uses
 * the airport kit in frankfurt-airport-terminal-1.ts and the Munich colours
 * in munich-airport-terminal-1.ts.
 *
 * Map frame: metres, turned to bearing 352.5 (square to runways 08/26):
 * +y runs along the pier (north-north-west), +x is the airside (east), -x
 * the landside (the MAC forum). Anchor = area-weighted centroid of the
 * outline way/360544293 (11.7914936, 48.3542147). y = 0 is the apron.
 *
 * Identity (photos): a tall glass check-in hall facing the MAC forum, and
 * from it a 980 m pier along the apron: a long glass curtain wall over a
 * white base, a flat roof with long rooflight strips, and a regular row of
 * white gate houses with jet bridges along the east front.
 *
 * Evidence
 * - OSM: way/360544293 "Terminal 2" (one outline: hall, pier, gate houses,
 *   the two west fingers). The MAC's roofs way/360500666 and way/360500667
 *   that touch the hall belong to the MAC and are not drawn. The People
 *   Mover to the satellite runs underground and is not part of the outline.
 * - No lidar or surface model (Bavaria's are not on the evidence list):
 *   heights are photo-scaled.
 * - Photos (Wikimedia Commons, EVIDENCE):
 *   Aerial_view_of_Terminal_2_of_Munich_Airport.jpg, Vasyatka1, CC BY-SA
 *     4.0 (from the north-east, above: the pier, the gate houses, the
 *     hall's glass front behind, the MAC roof);
 *   Munich_Airport,_Terminal_2_5531.jpg and _5514.jpg, Henry Kellner, CC
 *     BY-SA 4.0 (the apron front close and far: glass over a white base,
 *     the white "M" gate houses);
 *   Terminal_2_-_Airport_M%C3%BCnchen_-_panoramio.jpg, Oliver Pitzke, CC BY
 *     3.0 (the hall's glass front across the MAC forum);
 *   Munich_Airport_Terminal_2_afternoon_Lufthansa_fleet_MUC_2015.jpg,
 *     Julian Herzog, CC BY 4.0 (the pier from the east, far).
 * - Heights (estimated, scaled against A320 tails at 11.8 m and the MAC's
 *   six storeys): check-in hall 26 m (rooflight bands across it); pier 16 m; gate houses 22 m at the pier sloping to 17 m at the apron end; the
 *   west fingers 9 m; jet-bridge floor 5 m.
 * - Colours: white panels and fascias, blue-green glass (continuous on the
 *   hall front), mid-grey roofs with glazed rooflight strips.
 * Doubts: the west fingers are seen only from above; the rooflight strips
 *   and the plant are drawn as regular patterns, not traced.
 */
import { Part, type V3 } from './mesh'
import { clean, clip, cap, walls, area, capTo, type XY } from './clt-terminal'
import { writeModel, clipBox, len2 } from './la-lax-tom-bradley-terminal'
import { newKit, mass, spinePlant, jetBridge, canopy, kitMaterials, type MassOpts } from './frankfurt-airport-terminal-1'
import { MUC } from './munich-airport-terminal-1'

export const ANCHOR = { lng: 11.7914936, lat: 48.3542147 }
export const BEARING = 352.5

// OSM outline in the model frame (OSM API map call, simplified 0.4 m)
/** way/360544293 */
export const T2: XY[][] = [[[71.5,482.4],[54.2,482.7],[53.9,461.6],[30.9,462.1],[26.1,162.5],[8.7,162.8],[10.0,246.7],[-3.4,246.9],[-6.1,81.0],[-145.5,84.6],[-148.9,-87.5],[-9.5,-89.8],[-11.7,-175.2],[-12.4,-257.2],[-0.3,-257.5],[0.9,-175.3],[20.6,-175.6],[16.3,-471.8],[38.4,-472.2],[37.9,-498.8],[68.5,-499.3],[68.7,-489.6],[47.6,-489.3],[48.2,-451.1],[73.7,-451.5],[73.9,-441.0],[48.0,-440.5],[48.7,-399.6],[75.0,-400.1],[75.2,-389.1],[48.2,-388.6],[48.7,-357.1],[75.2,-357.6],[75.3,-347.9],[49.1,-347.5],[49.3,-334.1],[76.4,-334.6],[76.5,-325.7],[49.1,-325.3],[49.7,-292.2],[75.0,-292.6],[75.2,-282.4],[50.4,-282.0],[50.9,-249.7],[75.5,-250.1],[75.7,-241.4],[50.9,-241.0],[51.2,-220.0],[77.1,-220.4],[77.3,-211.2],[52.2,-210.7],[52.8,-176.1],[76.1,-176.5],[76.3,-165.5],[53.1,-165.1],[53.7,-129.1],[78.2,-129.5],[78.4,-116.7],[53.7,-116.3],[54.2,-89.4],[89.6,-90.0],[90.1,-56.2],[55.7,-55.6],[55.8,-50.8],[78.7,-51.2],[78.9,-41.9],[58.8,-41.6],[59.3,-12.2],[78.4,-12.6],[78.6,-0.7],[59.1,-0.3],[59.6,31.3],[80.6,30.9],[80.8,42.1],[60.1,42.4],[60.7,73.8],[80.9,73.5],[81.0,82.4],[60.8,82.7],[61.1,104.0],[81.6,103.7],[81.8,113.0],[61.4,113.4],[61.6,149.8],[81.8,149.4],[82.0,158.8],[62.5,159.4],[62.8,202.2],[82.6,201.8],[82.7,212.0],[63.1,212.4],[63.6,248.0],[83.1,247.6],[83.3,257.2],[63.8,257.6],[64.3,288.5],[83.9,288.1],[84.1,297.6],[64.5,297.9],[64.8,312.8],[84.8,312.4],[84.9,321.5],[65.1,321.9],[65.6,354.2],[86.2,353.9],[86.3,363.9],[65.6,364.2],[66.2,401.3],[86.4,401.0],[86.5,410.2],[66.4,410.6],[66.6,426.9],[87.6,426.5],[87.7,435.8],[66.7,436.1],[67.3,470.4],[88.1,470.1],[88.2,482.1]]]

/** The pier's east front leans a little across the frame: x = 51 + 0.006 y; cut 1.5 m east of it. */
const FACE = 52.5, LEAN = 0.006

export function build(detail: boolean) {
  const K = newKit()
  const ring = T2[0], foot = [ring]
  const M = (r: XY[], z0: number, z1: number, o: MassOpts = {}) => mass(K, r, z0, z1, foot, detail, o)
  // --- the check-in hall facing the MAC
  const hall = clean(clipBox(ring, -200, -100, -2, 95), 0.3)
  M(hall, 0, 26, { glaze: [[1.4, 11.8], [13.2, 24.6]], fascia: 1.4, ribbon: true, ribbonMull: 9, minEdge: 6 })
  // the hall roof's rooflight bands, running across it (aerial)
  for (let y = -80; y < 80; y += 20) {
    const q: XY[] = [[-140, y], [-12, y], [-12, y + 7], [-140, y + 7]]
    walls(K.trim, q, 26, 26.7); cap(K.glass, q, 26.7)
  }
  // --- the gate houses east of the front, and the pier between
  const east = clip(ring, -1, LEAN, -FACE)
  const pier = clip(clip(ring, 1, -LEAN, FACE), -1, 0, 2)
  const [westF, pierBody] = [clip(pier, 1, 0, 13), clip(pier, -1, 0, -13)]
  M(pierBody, 0, 16, { glaze: [[5.2, 14.8]], fascia: 1.2, bay: 11, gap: 1.0 })
  // fingers west of the pier (outside the hall's y band)
  for (const [y0, y1] of [[-600, -100], [95, 600]]) M(clean(clipBox(westF, -10, y0, 13, y1), 0.3), 0, 9, { glaze: [[1.4, 7.6]], fascia: 0.8, bay: 9 })
  M(clean(clipBox(westF, -10, -100, 13, 95), 0.3), 0, 16, { fascia: 0 })
  // rooflight strips along the pier roof
  for (const x0 of [22, 36]) for (let y = -480; y < 470; y += 60) {
    const y1 = y + 48
    const q: XY[] = [[x0, y], [x0 + 5, y], [x0 + 5, y1], [x0, y1]]
    walls(K.trim, q, 16, 16.8); cap(K.glass, q, 16.8)
  }
  spinePlant(K.metal, clean(clipBox(pierBody, 15, -480, 48, 470), 0.3), 16, 8, [30, 8, 2.6], -8)
  // the gate houses: white boxes, 13 m
  const ys = east.map((p) => p[1]).sort((a, b) => a - b)
  const runs: [number, number][] = []
  let a0 = ys[0]
  for (let i = 1; i < ys.length; i++) if (ys[i] - ys[i - 1] > 14) { runs.push([a0, ys[i - 1]]); a0 = ys[i] }
  runs.push([a0, ys.at(-1)!])
  let n = 0
  for (const [y0, y1] of runs) {
    const g = clean(clipBox(east, 40, y0 - 0.5, 200, y1 + 0.5), 0.3)
    if (g.length < 3 || Math.abs(area(g)) < 80) continue
    // the gate houses: tall white blocks over the pier, their roofs sloping
    // down to the apron (22 m at the pier, 17 m at the outer end)
    const xi = Math.min(...g.map((p) => p[0])) - 6, xo = Math.max(...g.map((p) => p[0]))
    const zt = (x: number) => 22 - (5 * (x - xi)) / (xo - xi)
    const gg = clean(clipBox(ring, xi, y0 - 0.5, 200, y1 + 0.5), 0.3)
    for (let i = 0; i < gg.length; i++) {
      const a = gg[i], b = gg[(i + 1) % gg.length]
      K.wall.quad([a[0], a[1], 0], [b[0], b[1], 0], [b[0], b[1], zt(b[0])], [a[0], a[1], zt(a[0])])
    }
    capTo(K.roof, gg, [y0 - 2, y1 + 2], (x) => zt(x))
    mass(K, g, 0, 17, foot, detail, { roof: null, glaze: [[13.2, 16.2]], fascia: 0, bay: 8, minEdge: 8, wall: new Part() })
    // a jet bridge from the gate house's east end
    const xm = Math.max(...g.map((p) => p[0])), ym = (y0 + y1) / 2
    jetBridge(K.metal, [xm, ym], [1, 0], 5, 16, (n++ % 2 ? 1 : -1) * 14, detail)
  }
  // --- the departures canopy along the hall's landside front
  for (let i = 0; i < hall.length; i++) {
    const p = hall[i], q = hall[(i + 1) % hall.length]
    if (p[0] < -140 && q[0] < -140 && len2(p, q) > 40) canopy(K.trim, p, q, 7, 9.4, 0.8, detail ? 10 : 30, detail)
  }
  if (import.meta.main) console.log('gate houses / jet bridges', n)
  return kitMaterials(K, MUC)
}

if (import.meta.main) {
  const o = { bearing: BEARING, height: 28.6 }
  await writeModel('munich-airport-terminal-2.glb', 'Munich Airport Terminal 2', build(false), { ...o, maxTris: 8000, maxBytes: 256_000 })
  await writeModel('munich-airport-terminal-2.detail.glb', 'Munich Airport Terminal 2', build(true), { ...o, maxTris: 40_000, maxBytes: 1_572_864 })
}
