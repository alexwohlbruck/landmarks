/**
 * Munich Airport Terminal 1 (1992; modules A-E, and the west pier of the
 * T1 extension) — procedural, CC0-1.0, no textures.
 *
 *   bun generators/munich-airport-terminal-1.ts
 *
 * Writes models/munich-airport-terminal-1.glb (low) and .detail.glb, and
 * exports the Munich colours the other Munich generators use. Uses the
 * airport kit in frankfurt-airport-terminal-1.ts.
 *
 * Map frame: metres, turned to bearing 352.5 (square to runways 08/26):
 * +y runs along the terminal (north-north-west), -x is the airside (the
 * apron, west), +x the landside (the forecourt roads and the MAC). Anchor
 * = area-weighted centroid of the outline (11.7834023, 48.3541242). y = 0
 * is the apron.
 *
 * Identity (photos): a 1.1 km long, low, white terminal with a pale
 * glazed band along the apron, jet bridges on hooked gate stubs, and the
 * module halls (A-E) bulging out to the landside, each a glass pavilion
 * under a glazed hipped roof; on the west, the T1 extension: a four-storey
 * white hub with dark window bands and a long pier with glazed gate
 * houses on both sides.
 *
 * Evidence
 * - OSM: relation/20577238 "Terminal 1" (4 levels; outer way/228360977,
 *   three light-well inners way/1502806343-45). The outline includes the
 *   T1 extension's hub and west pier (built 2019-2025; the 2024 aerial
 *   shows its shell finished), so it is drawn.
 * - No lidar or surface model (Bavaria's are not on the evidence list):
 *   heights are photo-scaled.
 * - Photos (Wikimedia Commons, EVIDENCE):
 *   MUC_Airport_Terminal_1_Extension_Construction_10-Oct-2024.jpg, Ilya
 *     Hirschberg, CC BY-SA 4.0 (aerial from the west: the whole terminal,
 *     the extension's hub and pier, the tower behind);
 *   Aerial_view_of_Terminal_1_of_Munich_Airport.jpg, Vasyatka1, CC BY-SA
 *     4.0 (from the south-west, above);
 *   Terminal_1_A.JPG and Terminal_1_Geb%C3%A4ude.JPG, User:My name, CC
 *     BY-SA 3.0 (a module's glass pavilion, close);
 *   Munich_Airport,_Terminal_1_5632_Planar_3.jpg and _5635.jpg, Henry
 *     Kellner, CC BY-SA 4.0 (the apron front from the west, far).
 * - Heights (estimated: 4 OSM levels, A320 tails at 11.8 m in the apron
 *   photos): body 17 m; module pavilions 14 m walls under glass roofs to
 *   21 m; extension hub 22 m; its pier 15 m; jet-bridge floor 5 m.
 * - Colours: white panels and fascias, blue-green glass, mid-grey roof
 *   membranes with glazed rooflight strips (roof tone set darker than the
 *   photos' sunlit roofs so the white edges read at map size).
 * Doubts: the landside fronts are mostly hidden behind the forecourt
 *   roads; the pavilion roofs are drawn as plain hips; the extension's
 *   final cladding may differ from the 2024 shell.
 */
import { finish, PALETTE } from './palette'
import { type MaterialSpec } from './mesh'
import { clean, clip, cap, walls, inset, type XY } from './clt-terminal'
import { writeModel, clipBox, len2 } from './la-lax-tom-bradley-terminal'
import { newKit, mass, spinePlant, skyStrips, stubs, jetBridge, canopy, kitMaterials, type Kit, type MassOpts } from './frankfurt-airport-terminal-1'

export const ANCHOR = { lng: 11.7834023, lat: 48.3541242 }
export const BEARING = 352.5

/** Munich colours (photos, pulled to the palette). */
export const MUC: Record<keyof Kit, MaterialSpec> = {
  roof: finish('muc-roof', 0x959b9f),
  wall: finish('muc-white-panel', 0xeceeec),
  win: { name: 'window', color: 0x6a8fa1, roughness: 0.35 },
  glass: { name: 'glass', color: 0x9fc0cf, roughness: 0.24 },
  trim: PALETTE.trim,
  metal: finish('muc-metal-grey', 0xb8bdc1, 0.6),
}

// OSM outline in the model frame (OSM API map call, simplified 0.4 m)
/** relation/20577238 */
export const T1: XY[][] = [[[105.4,227.9],[106.3,274.8],[78.0,304.7],[80.8,440.4],[61.4,459.8],[53.0,460.2],[53.1,464.1],[47.6,464.4],[47.9,474.7],[54.5,474.6],[54.4,479.0],[46.0,479.2],[41.7,474.5],[41.8,470.2],[9.8,470.8],[9.9,471.6],[4.7,471.7],[4.5,465.7],[10.4,459.8],[16.7,459.6],[16.8,464.6],[9.4,464.8],[9.5,467.2],[41.8,466.4],[41.8,464.4],[35.9,464.5],[35.4,436.8],[17.4,437.3],[17.4,438.3],[8.0,438.5],[7.8,431.6],[17.2,431.4],[17.3,432.8],[35.4,432.3],[35.2,420.8],[10.8,421.3],[10.8,422.3],[6.2,422.4],[5.9,410.4],[10.7,404.5],[19.1,404.3],[19.2,408.8],[11.0,408.9],[11.0,410.4],[35.0,409.9],[34.4,373.2],[8.5,373.8],[8.5,374.7],[3.9,374.8],[3.6,362.8],[8.4,356.9],[16.8,356.8],[16.9,361.2],[8.7,361.4],[8.7,362.8],[34.2,362.3],[33.3,306.5],[7.4,307.0],[7.4,308.0],[2.8,308.1],[2.5,296.1],[7.3,290.2],[15.7,290.0],[15.8,294.5],[7.6,294.6],[7.6,296.1],[33.2,295.6],[32.6,258.9],[6.6,259.4],[6.6,260.3],[2.0,260.4],[1.7,248.4],[6.5,242.6],[14.9,242.4],[15.0,246.8],[6.7,247.0],[6.8,248.4],[32.4,247.9],[31.6,216.4],[10.1,216.7],[10.3,227.4],[-75.3,228.6],[-75.9,181.8],[-91.5,171.4],[-97.2,170.4],[-100.5,170.5],[-99.7,207.7],[-113.1,208.2],[-113.6,170.7],[-187.6,171.9],[-187.0,209.1],[-200.5,209.6],[-201.3,172.1],[-274.8,173.3],[-273.6,210.4],[-287.6,210.8],[-288.7,173.6],[-325.7,174.2],[-325.9,158.5],[-348.8,158.7],[-349.7,105.2],[-335.9,105.1],[-335.5,148.6],[-316.7,148.1],[-316.9,136.6],[-262.2,136.0],[-262.6,104.1],[-248.7,103.9],[-248.5,135.8],[-174.7,134.8],[-175.0,102.7],[-161.1,102.6],[-161.2,134.7],[-99.5,133.9],[-93.6,132.8],[-90.7,131.1],[-76.7,116.8],[-77.1,81.3],[8.3,80.0],[8.3,83.1],[29.8,82.8],[29.1,48.6],[3.2,49.1],[3.3,50.1],[-1.4,50.2],[-1.6,38.2],[3.1,32.3],[11.6,32.1],[11.6,36.6],[3.4,36.7],[3.4,38.2],[29.0,37.7],[28.4,1.0],[2.4,1.5],[2.4,2.4],[-2.3,2.5],[-2.5,-9.5],[2.3,-15.3],[10.7,-15.5],[10.8,-11.1],[2.5,-10.9],[2.6,-9.5],[28.2,-10.0],[27.3,-66.1],[1.5,-65.6],[1.5,-64.7],[-3.2,-64.6],[-3.4,-76.6],[1.4,-82.5],[9.8,-82.6],[9.9,-78.2],[1.6,-78.0],[1.6,-76.6],[27.1,-77.1],[26.5,-114.1],[0.5,-113.6],[0.5,-112.6],[-4.2,-112.5],[-4.4,-124.5],[0.4,-130.4],[8.8,-130.6],[8.9,-126.1],[0.6,-126.0],[0.6,-124.5],[26.3,-125.1],[25.7,-161.7],[-0.3,-161.2],[-0.2,-160.3],[-4.9,-160.2],[-5.1,-172.2],[-0.4,-178.0],[8.0,-178.2],[8.1,-173.8],[-0.1,-173.6],[-0.1,-172.2],[25.5,-172.7],[24.9,-209.7],[-0.9,-209.2],[-0.8,-208.2],[-5.5,-208.2],[-5.6,-214.6],[-10.7,-214.5],[-11.2,-240.2],[-81.2,-238.6],[-81.3,-266.1],[-6.4,-269.1],[-5.6,-220.4],[-1.0,-226.0],[7.5,-226.2],[7.5,-221.8],[-0.7,-221.6],[-0.7,-220.2],[24.7,-220.7],[23.7,-285.8],[-2.2,-285.3],[-2.2,-284.3],[-6.9,-284.2],[-7.1,-296.2],[-2.3,-302.1],[6.1,-302.3],[6.2,-297.9],[-2.1,-297.7],[-2.0,-296.3],[23.5,-296.8],[23.1,-322.9],[-2.7,-322.4],[-2.7,-321.4],[-7.4,-321.3],[-7.6,-333.3],[-2.8,-339.2],[5.6,-339.4],[5.7,-334.9],[-2.6,-334.8],[-2.5,-333.3],[22.9,-333.9],[22.3,-370.6],[-3.5,-370.1],[-3.5,-369.1],[-8.1,-369.1],[-8.4,-381.1],[-3.6,-386.9],[4.8,-387.1],[4.9,-382.7],[-3.3,-382.5],[-3.3,-381.1],[22.1,-381.6],[21.6,-412.1],[3.8,-411.9],[3.9,-410.6],[-2.1,-410.5],[-2.3,-417.1],[3.6,-417.2],[3.7,-415.8],[21.6,-416.0],[21.5,-418.7],[-3.8,-418.2],[-3.8,-417.2],[-8.5,-417.1],[-8.7,-429.1],[-3.9,-435.0],[4.5,-435.2],[4.6,-430.7],[-3.7,-430.6],[-3.6,-429.1],[21.3,-429.6],[20.4,-485.8],[-5.1,-485.3],[-5.1,-484.4],[-9.8,-484.3],[-10.0,-496.3],[-5.2,-502.1],[3.2,-502.3],[3.3,-497.9],[-5.0,-497.7],[-5.0,-496.3],[20.2,-496.8],[19.6,-535.9],[-5.6,-535.7],[-5.7,-534.6],[-10.7,-534.5],[-10.7,-541.9],[-6.0,-547.8],[2.4,-547.9],[2.5,-543.5],[-5.7,-543.3],[-5.7,-541.9],[25.7,-542.2],[26.0,-552.5],[19.9,-552.4],[18.9,-580.5],[-10.2,-579.6],[-10.5,-585.1],[18.8,-585.8],[18.4,-611.6],[42.2,-611.5],[43.7,-567.9],[51.4,-567.8],[57.6,-572.4],[60.0,-569.4],[54.2,-565.0],[43.7,-564.8],[44.2,-552.6],[34.3,-552.7],[34.2,-550.2],[47.9,-550.5],[48.8,-527.4],[65.4,-527.7],[66.7,-428.7],[93.5,-403.0],[94.1,-353.3],[67.4,-326.4],[69.5,-220.6],[98.0,-193.9],[98.4,-174.9],[98.7,-145.6],[70.6,-115.7],[72.3,-10.7],[101.6,17.3],[102.7,64.4],[74.5,93.9],[75.7,199.4]]]
/** relation/20577238:inner */
export const T1_IN: XY[][] = [[[31.5,206.3],[10.0,206.6],[9.6,175.4],[31.1,175.1]],[[30.6,138.1],[30.9,165.4],[9.4,165.8],[9.1,138.4]],[[30.4,128.0],[8.9,128.3],[8.4,93.6],[29.9,93.3]]]

export function build(detail: boolean) {
  const K = newKit()
  const ring = T1[0], foot = [ring]
  const M = (r: XY[], z0: number, z1: number, o: MassOpts = {}) => mass(K, r, z0, z1, foot, detail, o)
  // --- the body along the apron (x -20..75), 17 m
  const body = clip(clip(ring, -1, 0, 20), 1, 0, 75)
  M(body, 0, 17, { glaze: [[4.6, 9.8], [10.8, 15.6]], fascia: 1.4, bay: 12 })
  for (const w of T1_IN) cap(K.glass, clean(w, 0.3), 17.06)
  // a glazed rooflight strip along the body's spine, and a few big plant blocks beside it
  skyStrips(K, clean(body, 0.3), 17, { offs: [0], seg: 60, gap: 20, w: 6 })
  spinePlant(K.metal, clean(body, 0.3), 17, 6, [26, 8, 2.8], 12)
  // --- the module halls bulging to the landside: glass pavilions with hipped glass roofs
  const land = clip(ring, -1, 0, -75)
  for (let y0 = -620; y0 < 500; y0 += 10) {
    void y0
  }
  const pav = clean(land, 0.3)
  // the bulges are separate pieces of one clipped ring: cut them apart along y where it is empty
  const ys = pav.map((p) => p[1]).sort((a, b) => a - b)
  const cuts: [number, number][] = []
  let a0 = ys[0]
  for (let i = 1; i < ys.length; i++) if (ys[i] - ys[i - 1] > 25) { cuts.push([a0, ys[i - 1]]); a0 = ys[i] }
  cuts.push([a0, ys.at(-1)!])
  for (const [y0, y1] of cuts) {
    const b = clean(clipBox(pav, 75, y0 - 1, 200, y1 + 1), 0.3)
    if (b.length < 3) continue
    const r = M(b, 0, 14, { glaze: [[1.2, 13.2]], fascia: 0.8, bay: 8, gap: 0.8, roof: null, minEdge: 6 })
    // the glass hip: in 6 m, up 7 m, over the whole pavilion and the body edge behind it
    const big = clean(clipBox(ring, 60, y0 - 1, 200, y1 + 1), 0.3)
    const top = inset(big, 7)
    walls(K.glass, big, 17, 21, top); cap(K.roof, top, 21)
    cap(K.roof, r, 14)
  }
  // --- the T1 extension: hub (x -90..-20) and west pier
  const hub = clean(clipBox(ring, -90, 78, -20, 230), 0.3)
  M(hub, 0, 22, { glaze: [[4.4, 10.6], [12.2, 20.2]], fascia: 1.2, bay: 9 })
  spinePlant(K.metal, hub, 22, 2, [20, 12, 3.2])
  const pier = clean(clipBox(ring, -400, 78, -90, 230), 0.3)
  M(pier, 0, 15, { glaze: [[4.6, 13.6]], fascia: 1.0, bay: 10 })
  // --- the departures canopy along the landside between the pavilions (not
  // north of y = 295, where OSM maps the curb roof way/1240100156 itself)
  for (let i = 0; i < body.length; i++) {
    const p = body[i], q = body[(i + 1) % body.length]
    if (p[0] > 60 && q[0] > 60 && Math.abs(p[0] - q[0]) < 3 && len2(p, q) > 30 && Math.max(p[1], q[1]) < 295) canopy(K.trim, p, q, 8, 9.6, 0.8, detail ? 10 : 24, detail)
  }
  // --- jet bridges: on the hooked gate stubs along the apron front (the
  // outline's points 8 m or more west of the front, clustered along y), and
  // on the extension pier's gate houses
  let n = 0
  const front = (y: number) => 24 + (y + 80) * 0.0115
  const pts = ring.filter((p) => p[0] < front(p[1]) - 8 && (p[1] < 70 || p[1] > 236) && p[0] > -40).sort((a, b) => a[1] - b[1])
  const groups: XY[][] = []
  for (const p of pts) { const g = groups.at(-1); if (g && p[1] - g.at(-1)![1] < 9) g.push(p); else groups.push([p]) }
  for (const g of groups) {
    const tip: XY = [Math.min(...g.map((p) => p[0])), g.reduce((t, p) => t + p[1], 0) / g.length]
    jetBridge(K.metal, tip, [-1, 0], 5, 16, (n++ % 2 ? 1 : -1) * 12, detail)
  }
  for (const g of stubs(pier, { maxW: 22, maxL: 40 })) jetBridge(K.metal, g.tip, g.out, 5, 14, (n++ % 2 ? 1 : -1) * 30, detail)
  if (import.meta.main) console.log('jet bridges', n)
  return kitMaterials(K, MUC)
}

if (import.meta.main) {
  const o = { bearing: BEARING, height: 25.2 }
  await writeModel('munich-airport-terminal-1.glb', 'Munich Airport Terminal 1', build(false), { ...o, maxTris: 8000, maxBytes: 256_000 })
  await writeModel('munich-airport-terminal-1.detail.glb', 'Munich Airport Terminal 1', build(true), { ...o, maxTris: 40_000, maxBytes: 1_572_864 })
}
