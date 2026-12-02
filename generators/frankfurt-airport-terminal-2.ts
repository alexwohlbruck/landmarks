/**
 * Frankfurt Airport Terminal 2 (1994; Halls and Piers D and E) —
 * procedural, CC0-1.0, no textures.
 *
 *   bun generators/frankfurt-airport-terminal-2.ts
 *
 * Writes models/frankfurt-airport-terminal-2.glb (low) and .detail.glb.
 * Uses the airport kit in frankfurt-airport-terminal-1.ts.
 *
 * Map frame: metres, turned to bearing 70 (the runway grid): +y runs
 * east-north-east along the terminal, +x is the airside (south-south-east),
 * -x the landside forecourt. Anchor = area-weighted centroid of the seven
 * outer ways (8.58603, 50.0512642). y = 0 is the apron.
 *
 * Identity (photos): a long, flat-roofed glass terminal behind a row of grey
 * solid pylons, with one shallow glazed arch at the middle of the landside
 * front (the "Frankfurt Airport" logo gable, a glazed barrel) over the entrance bay, where
 * Halls D and E meet; long glazed roof lanterns over the two halls; the
 * glass west block (D west, building 186) with its roof courts; the
 * one-storey gate buildings (156) along the apron with jet bridges.
 *
 * Evidence
 * - OSM: relation/1702567 "Terminal 2 Flugsteig D" (outers way/34852292
 *   hall D, way/1307457493 building 151-152, way/1307457494 building 186,
 *   way/1307457492) and relation/1702568 "Flugsteig E" (way/34852314 hall
 *   E, way/1307457491 building 149-150, way/1307457490), 5 levels on E;
 *   relations 17931841/17931842 (149-150, 151-152) with light-well inners;
 *   the hall ways are also tagged building=yes "157". Seven one-level gate
 *   buildings way/152367117-122 and way/522070110 ("156") stand 6 m off the
 *   apron front, joined to it by the stubs, and are drawn and replaced as
 *   part of the terminal. OSM notes the terminal out of service since
 *   2026-06-09 (after Terminal 3 opened); the building stands.
 * - No lidar or surface model (Hesse's are not on the evidence list):
 *   heights are photo-scaled.
 * - Photos (Wikimedia Commons, EVIDENCE):
 *   Frankfurt_Flughafen_Terminal_2.20130901.jpg, Epizentrum, CC BY-SA 3.0
 *     (the whole landside front from the north: the arch, the pylons, the
 *     flat glass front);
 *   Frankfurt_Airport_Terminal_2.JPG, Ceddyfresse, public domain (the arched
 *     logo gable and its grey pylons, close);
 *   Airport_Terminal_2,_Frankfurt_(P1070325).jpg, Matti Blume, CC BY-SA 4.0
 *     (aerial from the north-east: the roofs, the lanterns, the glass west
 *     block with its courts, the forecourt canopies);
 *   Lufthansa_Flight_(Airbus_A320)_at_Frankfurt_Airport_Terminal_(2).jpg,
 *     Gnoeee, CC BY-SA 4.0 (the apron side with jet bridges).
 * - Heights (estimated from the photos, scaled against the 5 OSM levels and
 *   cars): main roof 20 m; the arch rises from 19 m to 32 m over 77 m of
 *   the 85 m landside bay (y 50-135), framed by slim 4 m frames, with
 *   narrow pale stone side blocks (10 m wide, 24.5 m, one dark slot each)
 *   on the main front either side; the fronts either side are continuous
 *   blue glass in two tall ribbons between thin white fascias;
 *   the logo is a plain blue panel, not lettering; lanterns 3 m over the roof; the west block
 *   16 m; gate buildings 6 m; jet-bridge floor 4.8 m.
 * - Colours: silver-grey metal pylons and cladding, blue-grey glass, pale
 *   grey roofs, white fascias.
 * Doubts: the apron side is seen only from above and in one apron photo;
 *   the hall roofs' lanterns are read from one aerial; the arch's depth
 *   into the building (to x = 15) is estimated.
 */
import { finish, PALETTE } from './palette'
import { type V3, type MaterialSpec } from './mesh'
import { clean, cap, walls, type XY } from './clt-terminal'
import { writeModel, surface, panelRow, mullions, len2 } from './la-lax-tom-bradley-terminal'
import { newKit, mass, spinePlant, jetBridge, canopy, kitMaterials, FRA, type Kit, type MassOpts } from './frankfurt-airport-terminal-1'

export const ANCHOR = { lng: 8.58603, lat: 50.0512642 }
export const BEARING = 70

// OSM outlines in the model frame (OSM API map call, simplified 0.4 m)
/** way/34852292 */
export const D: XY[][] = [[[40.5,-80.6],[40.2,-33.9],[61.5,-33.5],[61.8,-47.3],[68.0,-47.1],[64.9,-21.3],[61.6,-21.4],[61.6,-23.1],[40.1,-23.0],[39.8,47.2],[62.0,47.6],[64.3,49.1],[65.1,51.4],[64.4,53.5],[61.8,55.1],[39.7,54.9],[39.8,92.7],[-103.5,91.4],[-104.1,49.2],[-64.1,48.8],[-63.2,-81.7],[-18.6,-81.8]]]
/** way/34852314 */
export const E: XY[][] = [[[-30.1,265.9],[-30.1,259.7],[-65.2,259.5],[-64.3,133.5],[-104.1,134.0],[-103.5,91.4],[39.8,92.7],[39.6,130.0],[60.9,130.1],[61.0,125.6],[57.4,125.6],[57.4,119.2],[56.2,119.3],[56.3,111.5],[67.4,111.6],[64.3,142.3],[61.0,142.4],[61.0,140.7],[39.5,140.6],[39.3,211.8],[60.5,212.1],[60.7,206.7],[66.8,206.8],[63.7,224.2],[60.5,224.1],[60.5,222.4],[39.1,222.2],[39.1,266.5]]]
/** way/1307457493 */
export const DW: XY[][] = [[[-18.8,-88.0],[-27.9,-88.0],[-26.9,-207.1],[41.3,-205.8],[41.1,-197.9],[62.7,-197.2],[64.6,-196.5],[65.5,-194.9],[65.5,-193.0],[64.2,-190.7],[41.0,-190.5],[40.8,-116.1],[63.5,-115.2],[64.5,-114.5],[65.5,-112.0],[64.7,-109.5],[62.1,-108.7],[40.8,-108.9],[40.6,-87.8]]]
/** way/1307457491 */
export const EE: XY[][] = [[[39.1,272.5],[38.9,293.0],[61.4,293.5],[63.0,294.6],[63.7,296.9],[63.2,298.7],[62.0,300.1],[60.4,300.6],[38.7,300.4],[38.6,374.6],[60.9,375.2],[63.4,377.6],[63.0,381.0],[61.3,382.2],[59.6,382.4],[38.3,382.3],[38.3,389.5],[-29.8,389.5],[-30.0,271.2]]]
/** way/1307457494 */
export const W186: XY[][] = [[[10.7,-206.7],[10.8,-233.1],[6.3,-233.1],[7.2,-343.5],[39.5,-343.0],[39.2,-400.0],[-8.9,-448.2],[-13.6,-443.5],[-24.2,-454.1],[12.8,-491.4],[11.3,-492.9],[7.5,-489.0],[4.5,-492.1],[10.7,-498.4],[15.5,-493.6],[30.4,-508.6],[40.2,-498.7],[47.7,-506.0],[46.2,-508.3],[64.3,-525.8],[65.2,-524.5],[62.4,-514.1],[56.2,-508.4],[59.2,-504.7],[53.1,-499.2],[61.6,-490.2],[61.9,-486.7],[69.5,-486.7],[69.8,-482.0],[74.0,-482.1],[68.3,-459.7],[61.7,-459.7],[61.3,-399.0],[63.3,-398.9],[63.3,-400.5],[73.0,-400.4],[66.5,-372.4],[61.4,-372.5],[61.0,-311.9],[63.1,-311.9],[63.1,-313.6],[73.1,-313.5],[66.4,-286.3],[59.0,-286.4],[58.6,-232.8],[40.4,-232.4],[40.4,-230.7],[41.4,-230.7],[41.3,-205.8]]]
/** way/1307457492 */
export const J1: XY[][] = [[[-18.6,-81.8],[-18.8,-88.0],[40.6,-87.8],[40.5,-80.6]]]
/** way/1307457490 */
export const J2: XY[][] = [[[39.1,266.5],[39.1,272.5],[-30.0,271.2],[-30.1,265.9]]]
/** way/125031835 */
export const IN1: XY[][] = [[[-3.2,273.9],[12.6,274.0],[12.4,314.2],[-3.5,314.1]]]
/** way/125031882 */
export const IN2: XY[][] = [[[-5.6,327.0],[10.6,327.2],[10.2,368.3],[-6.0,368.1]]]
/** way/125031841 */
export const IN3: XY[][] = [[[-1.1,-179.4],[-1.2,-185.0],[13.6,-185.1],[13.3,-146.2],[-1.3,-146.6]]]
/** way/125031858 */
export const IN4: XY[][] = [[[-1.4,-128.2],[13.4,-127.8],[13.1,-88.7],[-1.4,-88.9]]]
/** way/152367117 */
export const G1: XY[][] = [[[39.7,58.7],[56.4,58.5],[56.2,126.3],[39.6,126.0]]]
/** way/152367118 */
export const G2: XY[][] = [[[43.3,307.4],[55.4,307.5],[54.9,372.4],[43.2,372.1],[43.1,345.4],[38.7,345.3],[38.7,334.0],[43.2,334.0]]]
/** way/152367119 */
export const G3: XY[][] = [[[56.9,-183.1],[57.1,-118.5],[45.5,-118.7],[45.4,-145.6],[40.9,-145.7],[40.9,-156.6],[45.5,-156.3],[45.8,-183.3]]]
/** way/152367120 */
export const G4: XY[][] = [[[56.2,45.0],[44.6,44.8],[44.6,18.3],[40.1,18.1],[40.2,7.0],[44.5,7.1],[45.1,-20.0],[56.4,-19.8]]]
/** way/152367121 */
export const G5: XY[][] = [[[45.0,-36.8],[44.9,-63.9],[40.5,-63.8],[40.5,-75.1],[44.9,-75.1],[45.2,-101.6],[56.9,-101.6],[56.6,-36.8]]]
/** way/152367122 */
export const G6: XY[][] = [[[43.6,225.5],[55.5,225.6],[55.7,290.8],[43.3,290.5],[43.5,263.6],[39.1,263.6],[39.2,252.3],[43.6,252.4]]]
/** way/522070110 */
export const G7: XY[][] = [[[39.2,170.6],[44.1,170.6],[44.1,144.0],[55.3,144.1],[55.2,208.6],[43.8,208.5],[43.9,181.9],[39.2,181.9]]]

const T2: Record<keyof Kit, MaterialSpec> = {
  ...FRA,
  wall: finish('fra-t2-metal', 0xd4d6d6),
  win: { name: 'window', color: 0x7fa3c4, roughness: 0.35 },
  // the metal part carries only the logo here (jet bridges and plant are in the wall's silver)
  metal: finish('neon-fra-logo-blue', 0x2d5aa0),
}

const ROOF = 20, Y0 = 54, Y1 = 131, XL = -105, XE = 15, ZS = 19, ZC = 32
const R = ((Y1 - Y0) ** 2 / 4 + (ZC - ZS) ** 2) / (2 * (ZC - ZS)), YC = (Y0 + Y1) / 2
const arch = (y: number) => ZC - R + Math.sqrt(Math.max(0, R * R - (y - YC) ** 2))

export function build(detail: boolean) {
  const K = newKit()
  const G = [G1, G2, G3, G4, G5, G6, G7].map((g) => g[0])
  const main = [D[0], E[0], DW[0], EE[0], J1[0], J2[0]]
  const foot = [...main, W186[0], ...G]
  const M = (r: XY[], z0: number, z1: number, o: MassOpts = {}) => mass(K, r, z0, z1, foot, detail, o)
  // --- the main block: glass between grey pylons (wall shows as piers), 20 m
  // the fronts are continuous blue glass: two tall ribbons (each two storeys and more) between thin white fascias, pale mullions
  const FRONT: MassOpts = { glaze: [[1.0, 8.8], [9.8, 18.9]], fascia: 1.1, ribbon: true, ribbonMull: 9, minEdge: 6, mull: 3 }
  for (const r of main) M(r, 0, ROOF, FRONT)
  for (const w of [IN1, IN2, IN3, IN4]) cap(K.glass, clean(w[0], 0.3), ROOF + 0.06)
  // the halls' roof lanterns: low glazed ridges along the halls
  for (const [x0, x1] of [[-62, -46], [-18, -2]] as [number, number][]) for (const [y0, y1] of [[-76, 44], [141, 258]] as [number, number][]) {
    const zt = ROOF + 3, zm = ROOF + 0.6
    const xm = (x0 + x1) / 2
    K.trim.quad([x0, y0, zm], [x0, y1, zm], [x0, y1, ROOF], [x0, y0, ROOF])
    K.glass.quad([x0, y1, zm], [x0, y0, zm], [xm, y0, zt], [xm, y1, zt])
    K.glass.quad([x1, y0, zm], [x1, y1, zm], [xm, y1, zt], [xm, y0, zt])
    K.trim.quad([x1, y1, ROOF], [x1, y1, zm], [x1, y0, zm], [x1, y0, ROOF])
    for (const [y, s] of [[y0, -1], [y1, 1]] as [number, number][]) {
      const P: V3[] = [[x0, y, ROOF], [x1, y, ROOF], [x1, y, zm], [xm, y, zt], [x0, y, zm]]
      const q = s < 0 ? P : P.slice().reverse()
      K.trim.tri(q[0], q[1], q[2]); K.trim.tri(q[0], q[2], q[3]); K.trim.tri(q[0], q[3], q[4])
    }
  }
  spinePlant(K.wall, D[0], ROOF, 2, [26, 10, 3.2], 0)
  spinePlant(K.wall, E[0], ROOF, 2, [26, 10, 3.2], 0)
  // --- the arch over the entrance bay: a shallow barrel from the landside front into the hall
  const nu = detail ? 16 : 8
  surface(K.glass, (u, v) => { const y = Y0 + (Y1 - Y0) * v, x = XL + (XE - XL) * u; return [x, y, arch(y)] }, 1, nu)
  for (let i = 0; i < nu; i++) {
    const ya = Y0 + ((Y1 - Y0) * i) / nu, yb = Y0 + ((Y1 - Y0) * (i + 1)) / nu
    // the landside gable: glass from the pylon tops to the arch; the back end closes over the roof
    K.win.quad([XL, yb, 6], [XL, ya, 6], [XL, ya, arch(ya)], [XL, yb, arch(yb)])
    K.trim.quad([XE, ya, ROOF], [XE, yb, ROOF], [XE, yb, arch(yb)], [XE, ya, arch(ya)])
    // the arch's white rim on the gable
    K.trim.quad([XL - 0.3, yb, arch(yb) - 0.9], [XL - 0.3, ya, arch(ya) - 0.9], [XL - 0.3, ya, arch(ya) + 0.1], [XL - 0.3, yb, arch(yb) + 0.1])
  }
  for (let y = Y0 + 6.4; y < Y1 - 3; y += detail ? 3.2 : 6.4) K.trim.quad([XL - 0.12, y + 0.08, 6], [XL - 0.12, y - 0.08, 6], [XL - 0.12, y - 0.08, arch(y)], [XL - 0.12, y + 0.08, arch(y)])
  // two horizontal transoms across the arch glass (the white grid), as arcs
  for (const zz of [12.5, 19.5]) {
    const ys = [Y0 + 0.5, Y1 - 0.5]
    K.trim.quad([XL - 0.14, ys[1], zz - 0.25], [XL - 0.14, ys[0], zz - 0.25], [XL - 0.14, ys[0], zz + 0.25], [XL - 0.14, ys[1], zz + 0.25])
  }
  // the logo panel on the glass, left of centre (the blue "Frankfurt Airport" star and lettering, drawn as a plain sign)
  K.metal.quad([XL - 0.3, YC + 24, 20.5], [XL - 0.3, YC - 4, 20.5], [XL - 0.3, YC - 4, 27.5], [XL - 0.3, YC + 24, 27.5])
  // slim frames at the arch's feet, and behind them, on the main front, the
  // stone side blocks rising above the roof, each with tall dark slots
  for (const [y0, y1] of [[Y0 - 4, Y0], [Y1, Y1 + 4]]) {
    const q: XY[] = [[XL - 0.6, y0], [XL + 10, y0], [XL + 10, y1], [XL - 0.6, y1]]
    walls(K.wall, q, 0, ZS + 1); cap(K.roof, q, ZS + 1)
  }
  for (const [y0, y1] of [[Y0 - 14, Y0 - 4], [Y1 + 4, Y1 + 14]]) {
    const q: XY[] = [[-80.6, y0], [-64, y0], [-64, y1], [-80.6, y1]]
    walls(K.trim, q, 0, 24.5); cap(K.roof, q, 24.5)
    const ym = (y0 + y1) / 2
    K.win.quad([-80.7, ym + 1.4, 6], [-80.7, ym - 1.4, 6], [-80.7, ym - 1.4, 22.5], [-80.7, ym + 1.4, 22.5])
  }
  // --- the glass west block (building 186), 16 m, and the gate buildings along the apron, 6 m
  M(W186[0], 0, 16, { glaze: [[1.0, 7.6], [8.6, 15.1]], fascia: 0.9, ribbon: true, ribbonMull: 9, minEdge: 6, mull: 3 })
  for (const g of G) M(g, 0, 6, { glaze: [[1.2, 5.2]], fascia: 0.6, bay: 10, minEdge: 8 })
  // --- the departures canopy along the landside front
  for (const r of main) for (let i = 0; i < r.length; i++) {
    const a = r[i], b = r[(i + 1) % r.length]
    if (a[0] < -78 && b[0] < -78 && Math.abs(a[0] - b[0]) < 2 && len2(a, b) > 25) canopy(K.trim, a, b, 9, 10.2, 0.8, detail ? 10 : 22, detail)
  }
  // --- jet bridges from the round-ended stubs on the apron front (the
  // outline's points east of x = 50, clustered along y)
  let n = 0
  const pts = [...main, W186[0]].flatMap((r) => r.filter((p) => p[0] > 50)).sort((a, b) => a[1] - b[1])
  const groups: XY[][] = []
  for (const p of pts) { const g = groups.at(-1); if (g && p[1] - g.at(-1)![1] < 10) g.push(p); else groups.push([p]) }
  for (const g of groups) {
    const tip: XY = [Math.max(...g.map((p) => p[0])), g.reduce((s, p) => s + p[1], 0) / g.length]
    jetBridge(K.wall, tip, [1, 0], 4.8, 16, (n++ % 2 ? 1 : -1) * 20, detail)
  }
  if (import.meta.main) console.log('jet bridges', n)
  return kitMaterials(K, T2)
}

if (import.meta.main) {
  const o = { bearing: BEARING, height: 32.1 }
  await writeModel('frankfurt-airport-terminal-2.glb', 'Frankfurt Airport Terminal 2', build(false), { ...o, maxTris: 8000, maxBytes: 256_000 })
  await writeModel('frankfurt-airport-terminal-2.detail.glb', 'Frankfurt Airport Terminal 2', build(true), { ...o, maxTris: 40_000, maxBytes: 1_572_864 })
}
