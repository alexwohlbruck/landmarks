/**
 * Narita International Airport Terminal 2 (1992; main building with its
 * north and south piers, and the satellite joined to it by an elevated
 * walkway) — procedural, CC0-1.0, no textures.
 *
 *   bun generators/tokyo-narita-terminal-2.ts
 *
 * Writes models/tokyo-narita-terminal-2.glb (low) and .detail.glb. Uses the
 * airport kit in frankfurt-airport-terminal-1.ts and helpers from
 * osaka-kansai-terminal-1.ts and tokyo-narita-terminal-1.ts.
 *
 * Map frame: x and y in metres turned to bearing 330 (the main building's
 * long axis): +y runs north-north-west along the building, +x is the
 * airside (towards the satellite), -x the landside (the departures road
 * and car parks). Anchor: the area centroid of the main relation's outer
 * ring, the satellite and the walkway (140.3896962, 35.7735238). y = 0 is
 * the apron.
 *
 * How OSM splits it: the main building is relation/12656065 (aeroway=
 * terminal), outer way/22804129 with one inner ring; inside it
 * building:parts way/937797655 (the main hall, 4 levels) and way/457156608
 * and way/457156609 (the north and south piers, 10 m, 3 levels; the south
 * pier's part also covers the relation's inner ring, so that ring is filled
 * at the pier's height, and it runs on past the outer ring with the south
 * pier's jet bridges). The satellite is way/94054874 (15 m, 3 levels,
 * skillion), joined to the main building by the walkway building
 * way/239663217 (3 levels), which touches both: they meet above ground,
 * so the satellite stays in this model rather than an id of its own. The
 * Terminal 2 Connector (way/937781618, a hotel) and the car parks are
 * separate.
 *
 * Identifying features (photos): the landside front, a long glazed hall
 * under a deep dark steel truss band carrying the "Narita Airport Terminal
 * 2" letters, with a row of tall sloping roof monitors standing on the roof
 * behind it; the long dark brown-grey main building with its piers; the
 * long satellite with roof-light strips and a raised central hub; the two
 * parallel elevated walkways between them.
 *
 * Evidence
 * - OSM above (heights 10 and 15 m and levels as tagged).
 * - Published: in use from December 1992; main building and satellite
 *   joined by a walkway with moving walkways, which replaced the shuttle
 *   train (Japanese Wikipedia, 成田国際空港).
 * - No open lidar or surface model is used for Japan; heights are OSM's or
 *   photo-scaled.
 * - Photos (Wikimedia Commons, EVIDENCE):
 *   Narita_International_Air_Port_(cropped).jpg, PSnyan, CC BY-SA 3.0
 *     (aerial from the south-east: the satellite, its hub and the two
 *     walkways in front, the main building and piers behind; colours);
 *   Narita_International_Airport_aerial_view_2025-05-28.jpg, LMP 2001,
 *     CC BY-SA 4.0 (the satellite's airside face and roof from the east);
 *   Narita_Airport_Terminal_2_exterior.jpg, Banbam1029, CC BY-SA 4.0, and
 *     JP-12_Narita_Airport_Terminal2_building.jpg, (WT-ja) Tatata,
 *     CC BY-SA 4.0 (the landside front: the truss band, the roof monitors,
 *     the glazed hall);
 *   Narita_Airport_Terminal_2_front_2025-05-28.jpg, LMP 2001, CC BY-SA 4.0
 *     (the front from the car parks);
 *   The_night_view_of_Tokyo-Narita_Airport_Terminal_2.JPG,
 *     Nanashinodensyaku, CC BY-SA 4.0 (night: the hall lit behind the
 *     band).
 * - Heights: piers 10 m and satellite 15 m (OSM); main hall 22 m, the
 *   landside truss band from 13 to 22.6 m, 2.5 m deep, and the six roof
 *   monitors 30 m wide and 30 m deep rising to 34 m (scaled against the
 *   band, which they stand well above in the landside photos),
 *   the walkways 6.5-13 m, the satellite hub's vault to 19 m (estimated,
 *   scaled from the photos against the 10 m piers and the buses at the
 *   kerb); jet-bridge floor 5 m.
 * - Colours from the photos, pulled to the palette: tan walls, a darker grey
 *   main roof, pale grey pier roofs and jet bridges, a dark grey truss band
 *   with pale diagonals, white monitors, grey-blue glass.
 * Doubts: the monitors' number and spacing are read from two landside
 *   photos that show four of them; the walkways are drawn as two parallel
 *   bridges inside the one OSM polygon (the aerial shows the gap between
 *   them); the main building's airside face is seen only from the air.
 */
import { Part, type V3, type MaterialSpec } from './mesh'
import { PALETTE, finish } from './palette'
import { clean, clip, cap, walls, type XY } from './clt-terminal'
import { len2, clipBox, panelRow, bandRow, writeModel } from './la-lax-tom-bradley-terminal'
import { newKit, kitMaterials, mass, spinePlant, skyStrips, canopy, inRing, type Kit, type MassOpts } from './frankfurt-airport-terminal-1'
import { spurBridge, face } from './osaka-kansai-terminal-1'
import { splitOutline } from './tokyo-narita-terminal-1'

export const ANCHOR = { lng: 140.3896962, lat: 35.7735238 }
export const BEARING = 330

// ---------------------------------------------------------------------------
// OSM outlines in the model frame (OSM API map call, simplified 0.3 m)

/** relation/12656065 */
export const OUTER: XY[][] = [[[-73.1,-272.0],[-68.4,-384.0],[-69.7,-407.7],[-110.5,-437.6],[-109.6,-550.1],[-136.1,-568.6],[-120.6,-589.9],[-65.4,-550.8],[-66.0,-521.1],[-66.3,-449.6],[-74.0,-449.4],[-50.9,-433.0],[-46.8,-427.5],[-44.3,-423.2],[-42.0,-417.7],[-40.8,-407.8],[-41.1,-388.5],[-51.1,-388.6],[-51.8,-335.8],[-44.0,-336.0],[-44.1,-329.0],[-41.8,-329.0],[-41.7,-326.8],[-42.9,-240.7],[-52.5,-240.7],[-53.5,-172.6],[-43.4,-172.9],[-42.0,-122.6],[-42.4,-88.2],[-28.6,-87.6],[-28.5,-92.3],[-23.7,-92.2],[-23.8,-83.9],[-42.4,-84.2],[-43.1,-28.3],[-3.3,-10.7],[-2.8,18.5],[2.8,21.4],[2.3,-11.8],[9.1,-16.8],[47.0,-15.5],[47.7,34.8],[28.7,34.6],[27.7,122.7],[-45.2,152.7],[-45.3,159.5],[-25.4,159.6],[-25.4,168.8],[-30.6,169.0],[-31.3,163.6],[-45.4,163.5],[-46.3,244.2],[-32.3,244.7],[-32.2,239.2],[-27.4,239.2],[-27.6,247.9],[-58.0,247.9],[-59.4,317.0],[-48.5,316.8],[-48.4,318.4],[-28.5,318.5],[-28.6,327.3],[-33.5,327.4],[-33.4,322.0],[-48.8,322.1],[-49.7,400.9],[-34.1,400.9],[-34.0,397.3],[-29.0,397.4],[-29.2,404.4],[-49.8,404.3],[-49.9,405.9],[-56.7,406.0],[-57.1,460.2],[-22.4,460.1],[-22.2,454.7],[-17.8,454.6],[-18.0,463.8],[-57.2,463.6],[-57.2,464.3],[-60.3,464.4],[-60.5,477.6],[-32.1,520.5],[-41.5,520.5],[-73.7,475.5],[-74.2,460.3],[-70.9,460.0],[-69.9,424.7],[-74.7,424.9],[-74.2,394.9],[-70.0,394.9],[-69.5,368.8],[-75.2,368.6],[-75.2,358.0],[-69.1,358.3],[-69.2,325.9],[-72.8,325.9],[-72.8,317.5],[-70.6,317.3],[-69.6,247.8],[-96.6,247.6],[-96.4,227.4],[-109.0,227.3],[-109.4,258.6],[-162.5,258.3],[-162.4,251.3],[-178.9,251.2],[-178.8,237.0],[-188.2,237.0],[-184.5,-93.0],[-168.3,-93.0],[-167.8,-136.3],[-157.0,-136.0],[-155.6,-271.3]]]
/** relation/12656065:inner */
export const INNER: XY[][] = [[[-84.1,-220.2],[-83.9,-201.6],[-63.6,-202.1],[-64.2,-172.0],[-68.0,-171.9],[-68.1,-161.2],[-64.3,-161.4],[-65.4,-122.7],[-95.9,-122.9],[-96.1,-101.6],[-132.5,-101.9],[-132.3,-135.2],[-144.1,-135.6],[-141.9,-220.6]]]
/** way/94054874 */
export const SAT: XY[][] = [[[311.4,21.2],[311.5,-2.2],[282.2,-2.0],[282.1,-5.8],[311.5,-5.6],[311.7,-61.1],[283.2,-61.1],[283.4,-65.4],[311.7,-65.5],[312.1,-162.6],[284.3,-162.0],[284.2,-165.8],[312.1,-166.4],[312.2,-182.2],[312.8,-187.4],[313.0,-200.0],[317.0,-200.2],[316.8,-182.2],[340.0,-182.2],[354.6,-209.8],[358.2,-208.3],[344.7,-182.2],[346.0,-182.2],[346.0,-179.0],[364.9,-178.9],[364.8,-175.4],[360.7,-175.0],[346.0,-175.0],[345.8,-121.8],[363.6,-121.4],[363.9,-113.1],[345.8,-113.7],[345.5,-46.9],[363.6,-46.9],[363.5,-38.6],[345.5,-38.5],[345.2,28.0],[362.6,28.0],[362.6,35.8],[345.2,35.9],[345.0,102.8],[361.3,102.8],[361.1,110.9],[344.9,110.8],[344.7,177.4],[361.3,177.7],[361.1,186.2],[344.7,186.0],[344.4,253.1],[360.4,253.0],[360.3,261.0],[344.4,261.1],[344.2,307.4],[368.3,307.4],[368.3,312.0],[344.2,312.1],[344.2,313.1],[338.8,313.2],[350.4,325.3],[346.8,328.5],[332.0,313.2],[312.0,313.2],[312.0,330.7],[308.3,330.6],[308.8,313.2],[309.1,245.4],[299.8,250.4],[298.1,247.2],[306.6,242.7],[306.1,241.3],[298.5,241.3],[298.7,237.1],[309.1,237.3],[309.3,191.3],[293.6,191.6],[293.5,187.2],[309.0,186.8],[309.6,111.1],[281.7,111.1],[246.3,85.1],[246.3,80.1],[250.2,80.1],[250.3,49.5],[246.8,49.5],[246.9,44.5],[290.8,21.3]]]
/** way/239663217 */
export const WALK: XY[][] = [[[246.8,49.5],[250.3,49.5],[250.2,80.1],[246.3,80.1],[246.3,85.1],[27.9,86.8],[28.6,39.1],[122.0,39.8],[246.9,44.5]]]
/** way/937797655 */
export const MAIN: XY[][] = [[[-186.0,43.8],[-184.5,-93.0],[-158.6,-92.9],[-132.5,-101.9],[-96.1,-101.6],[-95.9,-122.9],[-42.0,-122.6],[-43.1,-28.3],[-3.3,-10.7],[-2.8,18.5],[28.7,34.6],[27.7,122.7],[-45.2,152.7],[-46.4,247.9],[-96.6,247.6],[-96.4,227.4],[-109.0,227.3],[-109.4,258.6],[-162.5,258.3],[-162.4,251.3],[-178.9,251.2],[-178.8,237.0],[-188.2,237.0]]]
/** way/457156608 */
export const NPIER: XY[][] = [[[-58.0,247.9],[-59.4,317.0],[-48.5,316.8],[-48.4,318.4],[-28.5,318.5],[-28.6,327.3],[-33.5,327.4],[-33.4,322.0],[-48.8,322.1],[-49.7,400.9],[-34.1,400.9],[-34.0,397.3],[-29.0,397.4],[-29.2,404.4],[-49.8,404.3],[-49.9,405.9],[-56.7,406.0],[-57.1,460.2],[-22.4,460.1],[-22.2,454.7],[-17.8,454.6],[-18.0,463.8],[-57.2,463.6],[-57.2,464.3],[-60.3,464.4],[-60.5,477.6],[-32.1,520.5],[-41.5,520.5],[-73.7,475.5],[-74.2,460.3],[-70.9,460.0],[-69.9,424.7],[-74.7,424.9],[-74.2,394.9],[-70.0,394.9],[-69.5,368.8],[-75.2,368.6],[-75.2,358.0],[-69.1,358.3],[-69.2,325.9],[-72.8,325.9],[-72.8,317.5],[-70.6,317.3],[-69.6,247.8]]]
/** way/457156609 */
export const SPIER: XY[][] = [[[-65.4,-122.7],[-64.3,-161.4],[-68.1,-161.2],[-68.0,-171.9],[-64.2,-172.0],[-63.6,-202.1],[-83.9,-201.6],[-84.1,-220.2],[-156.2,-220.9],[-155.6,-271.3],[-73.1,-272.0],[-68.4,-384.0],[-69.7,-407.7],[-110.5,-437.6],[-109.6,-550.1],[-136.1,-568.6],[-120.6,-589.9],[-117.3,-587.4],[-107.6,-601.3],[-108.1,-607.7],[-101.1,-616.8],[-98.5,-614.8],[-103.6,-608.1],[-96.4,-602.7],[-110.8,-582.8],[-65.4,-550.8],[-65.8,-531.7],[-54.9,-540.5],[-54.0,-546.8],[-45.1,-553.9],[-42.4,-550.6],[-48.9,-545.4],[-43.8,-539.4],[-66.0,-521.1],[-66.3,-449.6],[-74.0,-449.4],[-54.4,-435.4],[-42.1,-441.7],[-45.3,-448.0],[-29.5,-462.4],[-27.2,-459.8],[-30.5,-456.9],[-28.8,-453.3],[-37.9,-445.4],[-35.6,-440.9],[-50.9,-433.0],[-46.8,-427.5],[-44.3,-423.2],[-42.0,-417.7],[-40.8,-407.8],[-41.3,-391.9],[-25.8,-391.6],[-25.4,-396.9],[-20.9,-396.6],[-21.1,-388.4],[-51.1,-388.6],[-51.8,-335.8],[-44.0,-336.0],[-44.1,-329.0],[-41.8,-329.0],[-41.7,-326.8],[-21.5,-326.6],[-21.2,-318.1],[-26.9,-318.1],[-27.1,-323.5],[-42.0,-323.5],[-42.9,-244.4],[-27.1,-244.3],[-27.0,-248.0],[-22.2,-247.9],[-22.2,-240.8],[-52.5,-240.7],[-53.5,-172.6],[-43.4,-172.9],[-43.3,-170.4],[-23.4,-170.0],[-23.2,-161.9],[-27.9,-161.7],[-28.1,-166.8],[-43.1,-166.7],[-42.0,-122.6]]]

// ---------------------------------------------------------------------------

export function build(detail: boolean) {
  const K = newKit()
  const main = splitOutline(OUTER[0]), sat = splitOutline(SAT[0]), sp = splitOutline(SPIER[0])
  const walk = clean(WALK[0], 0.3)
  const foot = [main.body, sat.body, walk, sp.body]
  const M = (r: XY[], z0: number, z1: number, o: MassOpts = {}) => mass(K, r, z0, z1, foot, detail, o)

  // --- the main building's low parts: piers and links at 10 m (OSM)
  M(main.body, 0, 10, { glaze: [[3.8, 8.6]], upper: [], fascia: 0.8, bay: 9 })
  M(sp.body, 0, 10, { glaze: [[3.8, 8.6]], upper: [], fascia: 0.8, bay: 9, skip: (a, b) => inRing([(a[0] + b[0]) / 2, (a[1] + b[1]) / 2], OUTER[0]) })
  // --- the main hall: 22 m
  const hall = clean(MAIN[0], 0.3)
  M(hall, 10, 22, { glaze: [[11.2, 20.4]], upper: [[11.2, 20.4]], fascia: 1.0, bay: 10, roof: K.metal })
  spinePlant(K.roof, clean(clipBox(hall, -120, -110, 20, 240), 0.3), 22, 3, [26, 12, 2.6], 20)
  // the landside front (x = -188): the deep dark truss band standing out from the face, its white top
  // edge, the glazed departures hall under it, a glass canopy over the kerb
  const FX = Math.min(...hall.map((p) => p[0]))
  const fy0 = -92, fy1 = 236, TD = 2.5, TZ0 = 13, TZ1 = 22.6
  {
    const band: XY[] = [[FX - TD, fy0], [FX, fy0], [FX, fy1], [FX - TD, fy1]]
    walls(K.glass, band, TZ0, TZ1); cap(K.glass, band, TZ0, false)
    cap(K.trim, band, TZ1)
    bandRow(K.trim, [FX - TD, fy1], [FX - TD, fy0], TZ1 - 0.9, TZ1, 0.08)
    const x = FX - TD - 0.1
    const n = detail ? 28 : 14
    for (let i = 0; i < n; i++) { // the truss's diagonals, pale steel on the dark band
      const y0 = fy1 + ((fy0 - fy1) * i) / n, y1 = fy1 + ((fy0 - fy1) * (i + 1)) / n
      const [za, zb] = i % 2 ? [TZ0 + 0.4, TZ1 - 1.2] : [TZ1 - 1.2, TZ0 + 0.4]
      const w = detail ? 0.3 : 0.55
      const q: V3[] = [[x, y0, za - w], [x, y1, zb - w], [x, y1, zb + w], [x, y0, za + w]]
      const nx: V3 = [-1, 0, 0]
      K.roof.tri(q[0], q[2], q[1], undefined, undefined, undefined, [nx, nx, nx]); K.roof.tri(q[0], q[3], q[2], undefined, undefined, undefined, [nx, nx, nx])
    }
  }
  canopy(K.trim, [FX - TD, fy1], [FX - TD, fy0], 7, 12.2, 0.6, detail ? 12 : 0, detail)
  // the roof monitors: six big white wedges standing on the roof behind the band,
  // low at the front and high at the back (scaled to the truss band in the photos)
  const MX0 = FX + 3, MX1 = FX + 33, ZB = 22, ZM = 34, MW = 30
  for (let k = 0; k < 6; k++) {
    const y0 = fy0 + 10 + k * 55, y1 = y0 + MW
    const A: V3 = [MX0, y0, ZB + 1.5], B: V3 = [MX0, y1, ZB + 1.5], C: V3 = [MX1, y1, ZM], D: V3 = [MX1, y0, ZM]
    const s: V3 = [-(ZM - ZB - 1.5), 0, MX1 - MX0], L = Math.hypot(s[0], s[2]); const ns: V3 = [s[0] / L, 0, s[2] / L]
    K.trim.tri(A, B, C, undefined, undefined, undefined, [ns, ns, ns]); K.trim.tri(A, C, D, undefined, undefined, undefined, [ns, ns, ns])
    face(K.trim, [[MX0, y1, ZB], [MX0, y0, ZB], [MX0, y0, ZB + 1.5], [MX0, y1, ZB + 1.5]], [-1, 0, 0])
    face(K.trim, [[MX1, y0, ZB], [MX1, y1, ZB], [MX1, y1, ZM], [MX1, y0, ZM]], [1, 0, 0])
    face(K.trim, [[MX0, y0, ZB], [MX1, y0, ZB], [MX1, y0, ZM], [MX0, y0, ZB + 1.5]], [0, -1, 0])
    face(K.trim, [[MX1, y1, ZB], [MX0, y1, ZB], [MX0, y1, ZB + 1.5], [MX1, y1, ZM]], [0, 1, 0])
    // the monitor's glazing: a dark strip along the top of its sloping face
    const g0: V3 = [MX1 - 4, y0 + 2, ZM - 1.6 + 0.08], g1: V3 = [MX1 - 4, y1 - 2, ZM - 1.6 + 0.08], g2: V3 = [MX1 - 0.6, y1 - 2, ZM - 0.2 + 0.08], g3: V3 = [MX1 - 0.6, y0 + 2, ZM - 0.2 + 0.08]
    K.glass.tri(g0, g1, g2, undefined, undefined, undefined, [ns, ns, ns]); K.glass.tri(g0, g2, g3, undefined, undefined, undefined, [ns, ns, ns])
  }

  // --- the satellite: 15 m (OSM), roof-light strips, the hub raised under a shallow vault
  M(sat.body, 0, 15, { glaze: [[3.8, 13.4]], upper: [], fascia: 1.0, bay: 10 })
  const pier = clean(clipBox(sat.body, 300, -200, 360, 330), 0.3)
  skyStrips(K, clean(clipBox(pier, 300, -175, 360, 10), 0.3), 15, { offs: [-6, 6], seg: 36, gap: 8, w: 3 })
  skyStrips(K, clean(clipBox(pier, 300, 120, 360, 305), 0.3), 15, { offs: [-6, 6], seg: 36, gap: 8, w: 3 })
  const hub = clean(clipBox(sat.body, 248, 18, 346, 112), 0.3)
  const hx0 = Math.min(...hub.map((p) => p[0])) + 4, hx1 = Math.max(...hub.map((p) => p[0])) - 4
  {
    const y0 = 24, y1 = 106, n = detail ? 10 : 5, zs = 15, rise = 4
    const prof: XY[] = Array.from({ length: n + 1 }, (_, i) => { const t = i / n; return [y0 + (y1 - y0) * t, zs + rise * Math.sin(Math.PI * t)] })
    for (let i = 0; i < n; i++) {
      const [ya, za] = prof[i], [yb, zb] = prof[i + 1]
      K.roof.quad([hx1, ya, za], [hx1, yb, zb], [hx0, yb, zb], [hx0, ya, za])
      face(K.wall, [[hx1, ya, zs], [hx1, yb, zs], [hx1, yb, zb], [hx1, ya, za]], [1, 0, 0])
      face(K.wall, [[hx0, yb, zs], [hx0, ya, zs], [hx0, ya, za], [hx0, yb, zb]], [-1, 0, 0])
    }
    for (let i = 1; i < n; i += 2) { // roof-light bands across the vault
      const [ya, za] = prof[i], [yb, zb] = prof[i + 1]
      K.glass.quad([hx1 - 6, ya + 2, za + 0.08], [hx1 - 6, yb - 2, zb + 0.08], [hx0 + 6, yb - 2, zb + 0.08], [hx0 + 6, ya + 2, za + 0.08])
    }
  }

  // --- the walkways: two parallel bridges along the polygon's long edges, on piers
  const wy = walk.map((p) => p[1]), wx = walk.map((p) => p[0])
  const wy0 = Math.min(...wy), wy1 = Math.max(...wy), wx0 = Math.min(...wx) - 0.5, wx1 = Math.max(...wx) + 0.5
  for (const [a, b] of [[wy0 + 1.5, wy0 + 17.5], [wy1 - 13.5, wy1 - 1.5]] as [number, number][]) {
    const r: XY[] = clean(clipBox(walk, wx0, a, wx1, b), 0.3)
    walls(K.wall, r, 6.5, 13); cap(K.roof, r, 13); cap(K.wall, r, 6.5, false)
    for (let i = 0; i < r.length; i++) {
      const p = r[i], q = r[(i + 1) % r.length]
      if (len2(p, q) > 60) { panelRow(K.win, p, q, 7.4, 11.6, { bay: detail ? 6 : 14, gap: 0.9 }); bandRow(K.trim, p, q, 12.3, 13.2, 0.1) }
    }
    for (let x = wx0 + 30; x < wx1 - 20; x += detail ? 24 : 48) {
      const c: XY = [x, (a + b) / 2]
      walls(K.wall, [[c[0] - 1, c[1] - 1.5], [c[0] + 1, c[1] - 1.5], [c[0] + 1, c[1] + 1.5], [c[0] - 1, c[1] + 1.5]], 0, 6.5)
    }
  }

  // --- jet bridges on the outlines' spurs (the south pier's past the outer ring)
  let n = 0
  const spurs = [...main.bridges, ...sat.bridges, ...sp.bridges.filter((s) => !inRing(s[Math.floor(s.length / 2)], OUTER[0]))]
  for (const s of spurs) spurBridge({ ...K, metal: K.roof }, s, 5, detail, n++)
  for (const b of [...main.blocks, ...sat.blocks]) M(clean(b, 0.3), 0, 10, { glaze: [], fascia: 0.6 })
  if (import.meta.main) console.log(detail ? 'detail' : 'low', 'bridges', spurs.length, 'blocks', main.blocks.length + sat.blocks.length)
  return kitMaterials(K, NRT2)
}

/** Narita Terminal 2 colours (photos, pulled to the palette). */
export const NRT2: Record<keyof Kit, MaterialSpec> = {
  roof: finish('narita-t2-roof', 0xc2c4c3),
  wall: finish('narita-t2-wall', 0xc4b39b),
  win: { name: 'window', color: 0x5a6e7f, roughness: 0.35 },
  glass: finish('narita-t2-truss', 0x4c5157, 0.6),
  trim: PALETTE.trim,
  metal: finish('narita-t2-main-roof', 0x8f9396),
}

if (import.meta.main) {
  const o = { bearing: BEARING, height: 34 }
  await writeModel('tokyo-narita-terminal-2.glb', 'Narita International Airport Terminal 2', build(false), { ...o, maxTris: 6500, maxBytes: 250_000 })
  await writeModel('tokyo-narita-terminal-2.detail.glb', 'Narita International Airport Terminal 2', build(true), { ...o, maxTris: 40_000, maxBytes: 1_572_864 })
}
