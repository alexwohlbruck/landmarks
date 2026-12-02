/**
 * Narita International Airport Terminal 1 (1978; central building, the
 * North Wing with Satellites 1 and 2, the South Wing with Satellites 3-5;
 * central building and North Wing renovated 1999, South Wing 2006) —
 * procedural, CC0-1.0, no textures.
 *
 *   bun generators/tokyo-narita-terminal-1.ts
 *
 * Writes models/tokyo-narita-terminal-1.glb (low) and .detail.glb. Uses the
 * airport kit in frankfurt-airport-terminal-1.ts and the helpers exported
 * by osaka-kansai-terminal-1.ts.
 *
 * Map frame: x east, y north (bearing 0), z up, metres. Anchor: the area
 * centroid of the OSM outline way/117802100 (140.3856917, 35.7635589).
 * y = 0 is the apron.
 *
 * How OSM splits it: one outline, way/117802100 (aeroway=terminal, height
 * 12, 3 levels), drawn round everything above ground: the central building,
 * the North Wing with its two round satellites (Satellite 1 to the north,
 * Satellite 2 to the west), the South Wing's long finger to the
 * south-south-east with its bow-tie head and its finger to the north-east,
 * and the jet bridges, which OSM draws as narrow spurs of the outline.
 * Inside it, building:parts way/1435258795 (5 levels: the central building
 * and the V-shaped root of the north-east finger), way/1435258793 (5
 * levels: the North Wing's hall), way/1435258794 and way/1435251057 (the
 * round satellites, 12.9 m). No satellite stands apart: every one meets
 * the wings above ground inside the one outline, so this is one model.
 * The roof way/776664258 over the forecourt and the car parks are separate.
 *
 * Identifying features (aerial photos): the broad grey-roofed central
 * building, the white-roofed North Wing ending in two round white
 * satellites, the long white finger to the south-south-east with its
 * bow-tie head, the white north-east finger rising from a V; jet bridges
 * all round.
 *
 * Evidence
 * - OSM above (height 12 and levels on the outline; levels on the parts;
 *   12.9 m on Satellite 1).
 * - Published: opened 1978, central building and North Wing renovated 1999,
 *   South Wing 2006, departures on the 4th floor (Japanese Wikipedia,
 *   成田国際空港).
 * - No open lidar or surface model is used for Japan (none on the evidence
 *   list); heights are OSM's or photo-scaled.
 * - Photos (Wikimedia Commons, EVIDENCE):
 *   Aerial_view_of_Narita_Airport_-_Dec_2019_(cropped).jpg, Cabeza2000,
 *     CC BY-SA 4.0 (the whole terminal from above: plan, roof colours, the
 *     central building's height over the wings);
 *   Narita_Airport_aerial_view_2026-05-16.jpg, LMP 2001, CC BY-SA 4.0, and
 *     An_aerial_view_of_Narita_International_Airport.jpg, Marufish,
 *     CC BY-SA 2.0 (far aerials);
 *   Narita_International_Airport_Terminal_1.JPG, 名無し野電車区,
 *     CC BY-SA 3.0 (the central building's landside front: two glazed
 *     storeys over a white band, the departures deck and canopies);
 *   Narita_International_Airport_Terminal_1_Observation_Deck_(13002336584).jpg
 *     and Observation_Deck_at_Narita_International_Airport_(13001947735).jpg,
 *     William J Sisti, CC BY-SA 2.0, and
 *     成田空港第1ビル展望デッキ_Narita_airport_observation_deck_-_panoramio.jpg,
 *     iloverjoa, CC BY 3.0 (the roof deck: white panel walls, dark glass);
 *   The_night_view_of_Tokyo_Narita_Airport_Terminal_1.JPG, Nanashinodensyaku,
 *     CC BY-SA 4.0 (night).
 * - Heights: outline 12 m (OSM) for the fingers and links; satellites 12.9 m
 *   (OSM) with a low domed roof to 15 m (aerial); central building 24 m and
 *   North Wing hall 20 m (5 levels, photo-scaled from the aerial shadows
 *   against the 12 m fingers); the V root of the north-east finger and the
 *   South Wing's bow-tie head 15-16 m (aerial); jet-bridge floor 5 m.
 *   All estimated except where OSM gives them.
 * - Colours from the photos, pulled to the palette: a grey central roof,
 *   white wing and satellite roofs, pale grey walls, grey-blue glass.
 * Terrain: Mapterhorn (z14 here) puts the apron 5.7 m over the lowest
 *   ground under the footprint, the landside forecourt's cut beside the
 *   North Wing; everything stands on the apron (LIFT), walls running down
 *   to y = 0 (terrain.ts check: ok, ok).
 * Doubts: the wings' and fingers' airside faces are seen only from the air
 *   (no licensed apron-level photo found); the low hub west of the central
 *   building is drawn at 14.5 m under a grey roof with a few plant masses
 *   (the aerial shows darker roofs and plant there); the rooftop
 *   "Narita Airport Terminal 1" sign is left out.
 */
import { Part, type V3, type MaterialSpec } from './mesh'
import { PALETTE, finish } from './palette'
import { clean, clip, cap, walls, area, lathe, roundOf, type XY } from './clt-terminal'
import { len2, clipBox, writeModel } from './la-lax-tom-bradley-terminal'
import { despur } from './tokyo-haneda-terminal-1'
import { newKit, kitMaterials, mass, spinePlant, canopy, type Kit, type MassOpts } from './frankfurt-airport-terminal-1'
import { spurBridge } from './osaka-kansai-terminal-1'

export const ANCHOR = { lng: 140.3856917, lat: 35.7635589 }
export const BEARING = 0
/**
 * The apron's height over the lowest ground under the footprint: the map
 * sets y = 0 at the lowest point, which here is the landside forecourt's cut
 * by the North Wing (Mapterhorn z14: apron 7.3-8.3 m over the table's
 * lowest point, the footprint's lowest 2.1 m over it). Every height above is
 * over the apron; the walls run down to y = 0.
 */
const LIFT = 5.7

// ---------------------------------------------------------------------------
// OSM outlines in the model frame (OSM API map call, simplified 0.3 m)

/** way/117802100 */
export const OUT: XY[][] = [[[-51.8,-239.7],[-39.7,-233.1],[-36.2,-238.9],[-34.9,-239.4],[-33.6,-239.4],[-32.4,-238.8],[-31.5,-237.1],[-31.8,-236.0],[-37.5,-226.9],[-53.9,-236.2],[-98.6,-160.4],[-86.0,-138.6],[-104.5,-107.6],[-85.8,-74.7],[-62.1,-74.7],[-57.9,-67.6],[160.7,-62.8],[160.9,-78.3],[170.5,-78.0],[170.2,-63.3],[172.5,-63.1],[174.0,-60.8],[204.7,-112.9],[195.2,-135.9],[199.1,-137.8],[202.0,-131.0],[205.2,-130.0],[203.7,-126.7],[207.6,-117.7],[224.2,-144.6],[229.3,-144.7],[229.2,-165.0],[233.2,-165.1],[233.2,-158.1],[235.7,-156.0],[233.2,-153.8],[233.3,-144.6],[242.6,-143.9],[260.0,-165.5],[263.4,-162.6],[259.6,-158.3],[259.7,-154.5],[255.9,-154.3],[246.8,-143.6],[249.4,-143.3],[261.2,-118.1],[284.5,-128.4],[286.4,-124.3],[280.4,-121.7],[279.0,-118.6],[275.9,-119.6],[263.1,-113.9],[291.8,-49.9],[308.6,-57.7],[306.3,-64.1],[312.8,-67.2],[317.5,-56.1],[311.4,-53.7],[309.6,-50.5],[306.6,-51.9],[293.4,-45.9],[324.8,24.3],[343.0,16.4],[341.6,12.7],[343.6,12.0],[345.2,15.5],[349.3,13.7],[350.7,17.7],[344.7,20.4],[343.1,23.9],[339.7,22.7],[327.0,28.5],[343.2,63.4],[381.9,72.3],[384.9,78.7],[388.1,79.7],[386.7,82.8],[389.8,89.4],[386.2,90.4],[378.8,76.2],[345.0,68.4],[347.7,74.1],[325.3,69.5],[327.9,75.4],[336.6,75.6],[348.6,102.5],[356.0,90.7],[365.1,96.2],[354.3,114.2],[397.7,212.0],[404.5,209.2],[405.3,211.1],[416.4,201.6],[417.2,195.1],[425.5,188.3],[428.4,191.6],[421.8,197.3],[424.5,201.0],[407.1,214.9],[430.6,265.5],[442.7,260.0],[445.1,254.0],[454.8,250.0],[456.7,254.0],[448.8,257.8],[450.5,261.3],[432.2,269.4],[433.2,271.6],[408.2,284.0],[403.7,274.6],[399.3,276.6],[381.2,236.0],[385.9,233.6],[315.8,80.2],[312.9,81.2],[310.4,74.4],[318.7,74.5],[315.8,67.6],[311.8,58.3],[307.9,59.7],[297.3,36.9],[148.3,34.8],[141.6,46.9],[31.5,43.7],[-60.2,43.6],[-89.7,92.2],[-24.4,210.2],[-71.3,290.1],[-79.6,290.2],[-99.7,325.2],[-87.9,332.1],[-76.5,313.1],[-63.0,320.8],[-73.6,338.7],[-83.5,333.5],[-86.4,338.9],[-92.9,335.1],[-96.0,336.0],[-97.1,332.8],[-102.3,329.8],[-111.7,346.3],[-114.4,344.8],[-115.3,346.5],[-110.9,354.6],[-109.4,358.9],[-108.7,369.0],[-109.6,374.4],[-99.7,375.3],[-100.4,381.5],[-111.5,380.4],[-118.7,393.6],[-124.5,400.3],[-117.5,418.3],[-121.6,420.0],[-128.0,403.7],[-132.8,407.0],[-138.0,409.1],[-150.7,410.7],[-159.8,442.1],[-163.4,439.1],[-155.0,410.0],[-160.8,407.9],[-166.3,405.2],[-171.1,401.3],[-174.2,397.4],[-187.4,406.4],[-190.3,402.2],[-177.2,393.3],[-178.5,390.4],[-180.2,384.1],[-180.8,377.8],[-179.5,368.4],[-190.3,364.4],[-188.8,360.8],[-178.1,364.9],[-174.2,356.5],[-171.0,351.1],[-166.4,345.5],[-161.3,341.0],[-169.0,332.2],[-166.1,329.6],[-162.1,333.8],[-158.8,333.9],[-158.9,337.4],[-158.0,338.5],[-155.8,337.1],[-152.3,335.9],[-147.1,334.8],[-139.9,334.1],[-123.8,306.3],[-131.0,293.9],[-121.8,277.8],[-127.1,269.8],[-122.5,261.2],[-179.9,159.6],[-189.6,159.2],[-194.6,150.4],[-201.5,150.1],[-213.3,129.5],[-225.1,129.7],[-225.2,138.3],[-219.3,138.4],[-218.6,138.8],[-217.6,140.5],[-217.5,141.7],[-217.8,143.0],[-218.8,143.9],[-230.9,143.8],[-230.9,129.7],[-252.4,129.6],[-252.5,120.0],[-254.1,125.4],[-258.4,133.4],[-261.9,137.2],[-265.9,140.5],[-270.4,143.1],[-275.3,145.0],[-272.0,164.8],[-277.2,165.6],[-280.4,146.1],[-285.6,146.4],[-290.7,145.9],[-295.8,144.5],[-300.5,142.4],[-304.9,139.6],[-317.3,151.7],[-320.5,148.3],[-314.7,142.9],[-314.6,139.3],[-309.7,135.1],[-314.6,127.5],[-316.4,122.7],[-317.4,117.6],[-317.6,113.8],[-327.7,113.6],[-327.5,109.0],[-317.2,109.2],[-315.6,102.3],[-313.4,97.6],[-310.4,93.3],[-306.8,89.6],[-302.7,86.4],[-298.3,84.1],[-300.2,76.9],[-308.5,78.8],[-309.8,77.6],[-310.1,75.4],[-309.0,74.0],[-297.1,71.0],[-294.4,82.4],[-288.1,81.2],[-282.9,81.1],[-277.7,81.8],[-272.7,83.3],[-268.1,85.6],[-263.8,88.6],[-260.0,92.2],[-252.1,90.9],[-209.2,17.2],[-245.6,-4.5],[-250.9,4.4],[-265.2,-4.0],[-263.0,-8.1],[-252.3,-1.7],[-247.5,-10.1],[-228.9,0.8],[-226.8,-2.8],[-204.6,9.7],[-161.5,-62.9],[-198.0,-84.2],[-201.6,-78.4],[-202.4,-77.8],[-204.5,-77.7],[-205.6,-78.5],[-206.2,-79.7],[-206.2,-81.0],[-200.4,-90.4],[-182.4,-80.0],[-180.4,-83.6],[-157.6,-70.5],[-150.0,-83.3],[-176.5,-98.6],[-150.6,-141.9],[-165.4,-149.9],[-163.0,-153.8],[-148.2,-145.7],[-112.2,-206.9],[-126.0,-215.2],[-124.0,-218.5],[-110.2,-210.3],[-75.0,-270.4],[-89.5,-279.2],[-87.3,-282.6],[-72.9,-274.0],[-28.9,-347.9],[-45.8,-357.4],[-43.6,-361.1],[-26.7,-351.5],[3.1,-401.2],[6.6,-399.4],[15.6,-414.7],[-5.1,-426.5],[-3.0,-429.6],[17.5,-418.1],[25.8,-431.5],[23.4,-435.0],[50.7,-481.7],[32.3,-492.5],[34.0,-495.6],[52.2,-484.8],[63.7,-503.6],[65.7,-503.6],[67.6,-525.6],[52.9,-542.8],[56.3,-545.4],[72.4,-526.9],[70.6,-503.6],[76.6,-503.5],[76.2,-513.9],[88.6,-538.2],[92.2,-536.5],[80.3,-513.5],[81.0,-503.3],[83.9,-503.5],[91.8,-489.1],[101.7,-494.8],[98.5,-500.3],[119.5,-512.0],[121.2,-508.5],[104.1,-498.8],[105.3,-496.7],[111.7,-500.3],[113.8,-496.7],[93.9,-485.5],[113.3,-451.3],[124.4,-457.8],[147.4,-451.6],[148.3,-455.1],[175.4,-447.5],[174.5,-444.0],[168.7,-445.5],[167.7,-441.6],[125.1,-452.3],[115.7,-447.1],[122.9,-434.5],[107.6,-407.4],[123.9,-397.7],[121.3,-393.0],[104.7,-402.7],[98.6,-392.5],[47.7,-392.8],[43.2,-400.8],[23.8,-367.9],[39.2,-359.5],[42.7,-365.3],[43.9,-365.8],[45.3,-365.8],[46.5,-365.2],[47.4,-363.4],[47.1,-362.4],[41.4,-353.2],[21.8,-364.4],[-15.3,-301.5],[-2.9,-294.8],[0.6,-300.6],[1.8,-301.1],[3.1,-301.1],[4.3,-300.5],[5.2,-298.7],[4.9,-297.7],[-0.7,-288.5],[-17.4,-298.0]]]
/** way/1435258795 */
export const CENTRAL: XY[][] = [[[-111.3,-35.0],[-86.3,-64.1],[172.5,-63.1],[175.6,-63.5],[223.2,-144.7],[246.8,-143.6],[273.6,-90.5],[347.7,74.1],[315.8,67.6],[253.1,-68.5],[239.9,-62.3],[240.1,-91.4],[234.0,-95.6],[228.1,-93.9],[225.2,-65.1],[212.9,-69.6],[141.6,46.9],[-60.2,43.6]]]
/** way/1435258793 */
export const NORTH: XY[][] = [[[-170.6,175.9],[-201.0,124.8],[-183.6,94.8],[-90.2,95.7],[-24.4,210.2],[-71.3,290.1],[-105.1,291.2]]]
/** way/1435258794 */
export const SAT2: XY[][] = [[[-275.3,145.0],[-280.4,146.1],[-285.6,146.4],[-290.7,145.9],[-295.8,144.5],[-304.9,139.6],[-309.7,135.1],[-312.0,132.0],[-314.6,127.5],[-316.4,122.7],[-317.4,117.6],[-317.2,109.2],[-315.6,102.3],[-313.4,97.6],[-310.4,93.3],[-306.8,89.6],[-302.7,86.4],[-294.4,82.4],[-288.1,81.2],[-282.9,81.1],[-277.7,81.8],[-272.7,83.3],[-268.1,85.6],[-263.8,88.6],[-260.0,92.2],[-257.1,98.7],[-254.7,100.4],[-252.8,109.5],[-251.8,112.3],[-252.5,120.0],[-254.1,125.4],[-255.7,129.0],[-258.4,133.4],[-261.9,137.2],[-265.9,140.5]]]
/** way/1435251057 */
export const SAT1: XY[][] = [[[-132.8,335.2],[-120.6,342.4],[-113.8,350.7],[-109.1,361.8],[-108.8,365.8],[-109.6,374.4],[-115.3,387.9],[-118.7,393.6],[-122.9,398.8],[-128.0,403.7],[-132.8,407.0],[-138.0,409.1],[-150.7,410.7],[-155.0,410.0],[-160.8,407.9],[-166.3,405.2],[-171.1,401.3],[-177.2,393.3],[-178.5,390.4],[-180.2,384.1],[-180.8,377.8],[-179.9,370.0],[-177.7,363.6],[-171.0,351.1],[-166.4,345.5],[-158.0,338.5],[-152.3,335.9],[-147.1,334.8],[-139.9,334.1]]]

// ---------------------------------------------------------------------------

/** Split an outline into its body and the spurs OSM draws as jet bridges; wide spurs (blocks) go back as masses. */
export function splitOutline(r: XY[], maxK = 12) {
  const { body, spurs } = despur(clean(r, 0.2), 9.5, maxK)
  const bridges: XY[][] = [], blocks: XY[][] = []
  for (const s of spurs) {
    let L = 0
    const a = s[0], b = s[s.length - 1], root: XY = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]
    for (const q of s) L = Math.max(L, len2(q, root))
    if (Math.abs(area(s)) / Math.max(L, 1) > 7) blocks.push(s); else bridges.push(s)
  }
  return { body: clean(body, 0.3), bridges, blocks }
}

/** A satellite drum: walls to z1, a low dome over it, a glazed band. */
export function drumSat(K: Kit, top: Part, ring: XY[], z1: number, dome: number, detail: boolean, lift = 0) {
  const { c, r } = roundOf(ring)
  const zg = 4.4 + lift
  z1 += lift
  const seg = detail ? 32 : 16
  lathe(K.wall, c[0], c[1], [[r, 0], [r, z1 - 1]], seg)
  lathe(K.trim, c[0], c[1], [[r, z1 - 1], [r + 0.15, z1 - 1], [r + 0.15, z1], [r - 0.3, z1]], seg)
  const prof: XY[] = []
  const n = detail ? 6 : 3
  for (let i = 0; i <= n; i++) { const t = i / n; prof.push([Math.max(0.01, (r - 0.3) * Math.cos((Math.PI / 2) * t)), z1 + dome * Math.sin((Math.PI / 2) * t)]) }
  lathe(top, c[0], c[1], prof, seg)
  // the glazed gate-level band, set just proud of the drum: one pane on each
  // of the drum's flat faces, so none stands off the wall
  for (let i = 0; i < seg; i++) {
    const A = (i / seg) * 2 * Math.PI, B = ((i + 1) / seg) * 2 * Math.PI, m = (A + B) / 2
    const at = (t: number, z: number): V3 => {
      const x = c[0] + r * (Math.cos(A) + (Math.cos(B) - Math.cos(A)) * t), y = c[1] + r * (Math.sin(A) + (Math.sin(B) - Math.sin(A)) * t)
      return [x + 0.06 * Math.cos(m), y + 0.06 * Math.sin(m), z]
    }
    K.win.quad(at(0.08, zg), at(0.92, zg), at(0.92, z1 - 2), at(0.08, z1 - 2))
  }
  return { c, r }
}

export function build(detail: boolean) {
  const K = newKit()
  const { body, bridges, blocks } = splitOutline(OUT[0])
  const foot = [body, ...blocks]
  const M = (r: XY[], z0: number, z1: number, o: MassOpts = {}) => mass(K, r, z0, z1, foot, detail, { lift: LIFT, ...o })
  const BASE: MassOpts = { glaze: [[4.4, 10.4]], upper: [], fascia: 0.9, bay: 9, roof: K.glass }

  // --- the whole outline at 12 m: wings, fingers, links (white roofs)
  M(body, 0, 12, BASE)
  for (const b of blocks) M(clean(b, 0.3), 0, 12, BASE)
  // the low hub west of the central building: a grey-roofed storey over the links, with plant
  const hub = clean(clipBox(body, -255, -100, -112, 92), 0.3)
  M(hub, 12, 14.5, { glaze: [], upper: [], fascia: 0.7, bay: 9 })
  spinePlant(K.metal, hub, 14.5 + LIFT, 3, [24, 10, 2.6])

  // --- the central building: 24 m, grey roof, glazed upper storeys, plant
  const central = clean(clip(CENTRAL[0], 1, 0, 145), 0.3)
  M(central, 12, 24, { glaze: [[13.2, 22.4]], upper: [[13.2, 22.4]], fascia: 1.2, bay: 11 })
  spinePlant(K.metal, central, 24 + LIFT, 4, [30, 14, 3.2], 8)
  // the departures canopy along its landside (north) curb
  for (let i = 0; i < central.length; i++) {
    const a = central[i], b = central[(i + 1) % central.length]
    if (len2(a, b) > 60 && a[1] > 30 && b[1] > 30 && b[0] < a[0]) canopy(K.trim, a, b, 9, 9.5 + LIFT, 0.8, detail ? 9 : 24, detail)
  }
  // --- the V root of the north-east finger: 16 m, white roof
  const vee = clean(clip(CENTRAL[0], -1, 0, -145), 0.3)
  M(vee, 12, 16, { glaze: [[12.6, 15.0]], upper: [[12.6, 15.0]], fascia: 0.8, bay: 8, roof: K.glass })
  // --- the North Wing hall: 20 m, white roof
  const north = clean(NORTH[0], 0.3)
  M(north, 12, 20, { glaze: [[12.8, 18.6]], upper: [[12.8, 18.6]], fascia: 1.0, bay: 10, roof: K.glass })
  spinePlant(K.metal, north, 20 + LIFT, 2, [26, 12, 2.6])
  // --- the South Wing's bow-tie head: 15 m
  const head = clean(clipBox(body, -100, -560, 200, -388), 0.3)
  M(head, 12, 15, { glaze: [[12.6, 14.2]], upper: [[12.6, 14.2]], fascia: 0.8, bay: 8, roof: K.glass })
  // --- the round satellites: 12.9 m (OSM) with a low dome
  for (const s of [SAT1[0], SAT2[0]]) drumSat(K, K.glass, s, 12.9, 2.2, detail, LIFT)

  // --- jet bridges on the outline's spurs
  let n = 0
  for (const s of bridges) spurBridge(K, s, 5 + LIFT, detail, n++)
  if (import.meta.main) console.log(detail ? 'detail' : 'low', 'body', body.length, 'bridges', bridges.length, 'blocks', blocks.length)
  return kitMaterials(K, NRT1)
}

/** Narita Terminal 1 colours (photos, pulled to the palette). */
export const NRT1: Record<keyof Kit, MaterialSpec> = {
  roof: finish('narita-t1-roof-grey', 0x95999c),
  wall: finish('narita-t1-wall', 0xd9d8d3),
  win: { name: 'window', color: 0x4f6475, roughness: 0.35 },
  glass: finish('narita-t1-roof-white', 0xdedbd4),
  trim: PALETTE.trim,
  metal: finish('narita-bridge-grey', 0xb3b7ba, 0.6),
}

if (import.meta.main) {
  const o = { bearing: BEARING, height: 24.2 + LIFT }
  await writeModel('tokyo-narita-terminal-1.glb', 'Narita International Airport Terminal 1', build(false), { ...o, maxTris: 6500, maxBytes: 250_000 })
  await writeModel('tokyo-narita-terminal-1.detail.glb', 'Narita International Airport Terminal 1', build(true), { ...o, maxTris: 40_000, maxBytes: 1_572_864 })
}
