/**
 * Allan Gardens Conservatory, Toronto: the Palm House (1909-10, Robert
 * McCallum, City Architect) and the greenhouses joined to it — original
 * procedural geometry, CC0-1.0.
 * bun generators/tor-allan-gardens.ts
 *
 * Frame: x east-north-east +, y north-north-west +, z up, metres; origin
 * at the anchor on the ground. Bearing 343.3 (the street grid). Anchor =
 * area centroid of OSM way/33405981 (the whole conservatory, one OSM
 * building): -79.3748674, 43.6617388. The Palm House stands at the east
 * of the complex with its entrance front facing east into the park; the
 * greenhouses run north, south and north-west from it.
 *
 * Scope: the whole OSM building, because the greenhouses are joined to the
 * Palm House above ground and are one building with it in OSM.
 *
 * Identity (from the photos):
 *  1. The Palm House's glass dome: white-painted iron ribs over glass, on
 *     a low glazed drum with a white entablature, crowned by a glazed
 *     lantern and a small glass cupola.                      (p1, p2, p3)
 *  2. The two sandstone corner pavilions on the east front, each with its
 *     own small ribbed glass dome, and the glazed front between them with
 *     the stone-framed central door.                             (p1, p3)
 *  3. The long low gabled glass greenhouses either side.         (p2)
 * Glass is translucent (STYLE.md "Translucent glass": a glass pavilion),
 * with palms inside as simple green masses.
 *
 * Plan: OSM way/33405981 and its parts, turned into this frame: the dome
 * way/887746456 (circle about (15.3, -0.5), radius 9.8); its lantern
 * way/888063579; the pavilions way/888063575-76 and their domes
 * way/888063577-78; greenhouses way/887746451-55, 887746458-60; the
 * brick service blocks way/887746457 and 887746461.
 * Heights (no lidar in Canada):
 *  - City of Toronto 3D Massing 2025 (https://open.toronto.ca/dataset/3d-massing/):
 *    the dome tier averages 9.3 m (top 17.5), the lantern tier 15.1 m
 *    (top 17.3), the west brick block 3.5 m.
 *  - estimated from p3 (the pavilion's 5.9 m width = 38 px/m, with
 *    perspective to the dome): pavilion cornice 7.0 m, pavilion domes to
 *    10.2; the drum to 8.1, the dome from 8.1 to 14.5 (diameter 19.2, the
 *    width between the pavilions), the lantern 14.5-16.2, its cupola to
 *    18.4, the finial 18.9 (the massing's lidar top is 17.3; it misses
 *    the slim cupola).
 *  - greenhouses: eaves 3.2 m, ridges 5.6 m over a 0.8 m base (OSM: one
 *    part 5 m); estimated from p2.
 *  - ground: Mapterhorn z15 falls about 3 m from the Palm House (2.5 m
 *    above the model's 0) to the south brick block (0); each block stands
 *    on its own ground with its walls run down to y = 0. Elevation 0.
 *
 * Colours: the white-painted iron, the buff-brown sandstone of the
 * pavilions (p3), clear blue translucent glass, palm green.
 * Night: the glass stays dark (STYLE); the pavilions' sandstone faintly
 * floodlit.
 *
 * Photos (Wikimedia Commons, all EVIDENCE):
 *  p1 "Allan Gardens Palm House.jpg", Rosco1011, CC BY-SA 4.0 — the east front.
 *     https://commons.wikimedia.org/wiki/File:Allan_Gardens_Palm_House.jpg
 *  p2 "The Palm House at Allan Gardens.jpg", Jameskennedylives, CC BY-SA 4.0 —
 *     from the park to the east, with the greenhouse wings.
 *     https://commons.wikimedia.org/wiki/File:The_Palm_House_at_Allan_Gardens.jpg
 *  p3 "Palm house 1.jpg", Nadiatalent, CC BY-SA 4.0 — the east front square on.
 *     https://commons.wikimedia.org/wiki/File:Palm_house_1.jpg
 * Massing: City of Toronto, 3D Massing 2025 (Open Government Licence – Toronto).
 * No look-only sources. No commercial imagery.
 *
 * Doubts: the greenhouses' ridge directions and the north-west row are
 * from the OSM plan only (no photo of the west side); the brick service
 * blocks' heights are estimated; the dome's rib count is simplified (16).
 */
import { Part, type V3 } from './mesh'
import { finish, PALETTE } from './palette'
import { gableRoof, hipRoof, revolve } from './atl-tech-tower'
import { box, capPoly, ccw, circle, prism, save, type XY } from './atl-flatiron-building'

const glass = new Part(), white = new Part(), sand = new Part(), brick = new Part(), roof = new Part(), palm = new Part()
const rect = (x0: number, x1: number, y0: number, y1: number): XY[] => [[x0, y0], [x1, y0], [x1, y1], [x0, y1]]

/** A green mass (a palm crown or a bed of plants): a rounded blob. */
function blob(c: XY, r: number, z0: number, z1: number) {
  const h = z1 - z0
  revolve(palm, c, [[0, z0], [r * 0.55, z0 + h * 0.1], [r, z0 + h * 0.45], [0, z1]], 6, 0, true)
}

/** A gabled (or hipped) glass greenhouse on ground g: brick knee wall, glass walls and roof, white frame. */
function greenhouse(x0: number, x1: number, y0: number, y1: number, g: number, axis: 'x' | 'y', hip = false, eave = 3.2, ridge = 5.6) {
  const k = g + 0.8, e = g + eave, r = g + ridge
  prism(brick, rect(x0, x1, y0, y1), 0, k, white, 0)
  prism(glass, rect(x0 + 0.1, x1 - 0.1, y0 + 0.1, y1 - 0.1), k, e, null, 0)
  if (hip) hipRoof(glass, x0, x1, y0, y1, e, r, 0.15)
  else gableRoof(glass, glass, x0, x1, y0, y1, e, r, axis, 0.15, 0.1)
  // the white frame: corner posts, eave plates and the ridge
  for (const [x, y] of [[x0, y0], [x1, y0], [x1, y1], [x0, y1]] as XY[]) box(white, x - 0.15, x + 0.15, y - 0.15, y + 0.15, k, e + 0.1, white, 0)
  box(white, x0 - 0.12, x1 + 0.12, y0 - 0.12, y0 + 0.12, e - 0.15, e + 0.1, white, 0)
  box(white, x0 - 0.12, x1 + 0.12, y1 - 0.12, y1 + 0.12, e - 0.15, e + 0.1, white, 0)
  box(white, x0 - 0.12, x0 + 0.12, y0, y1, e - 0.15, e + 0.1, white, 0)
  box(white, x1 - 0.12, x1 + 0.12, y0, y1, e - 0.15, e + 0.1, white, 0)
  if (!hip) {
    if (axis === 'y') box(white, (x0 + x1) / 2 - 0.12, (x0 + x1) / 2 + 0.12, y0 - 0.1, y1 + 0.1, r - 0.1, r + 0.12, white, 0)
    else box(white, x0 - 0.1, x1 + 0.1, (y0 + y1) / 2 - 0.12, (y0 + y1) / 2 + 0.12, r - 0.1, r + 0.12, white, 0)
  }
  // beds of plants inside
  const L = axis === 'y' ? y1 - y0 : x1 - x0, n = Math.max(1, Math.round(L / 14))
  for (let i = 0; i < n; i++) {
    const t = (i + 0.5) / n
    const c: XY = axis === 'y' ? [(x0 + x1) / 2, y0 + (y1 - y0) * t] : [x0 + (x1 - x0) * t, (y0 + y1) / 2]
    blob(c, Math.min(2.6, (axis === 'y' ? x1 - x0 : y1 - y0) / 3), k - 0.2, g + 3.6)
  }
}

// ── The Palm House ──
const PC: XY = [15.3, -0.5], PR = 9.8, G = 3.3
{
  // the glazed drum and its white entablature
  const ring = ccw(circle(PC, PR, 16))
  prism(brick, ring, 0, G + 0.6, white, 0)
  prism(glass, ccw(circle(PC, PR - 0.1, 16)), G + 0.6, G + 5.4, null, 0)
  prism(white, ccw(circle(PC, PR + 0.15, 16)), G + 5.4, G + 6.6, white, 0.2)
  // the glazed drum the dome stands on, rising clear of the front's roof
  prism(glass, ccw(circle(PC, PR - 0.3, 16)), G + 6.6, G + 7.6, null, 0)
  prism(white, ccw(circle(PC, PR - 0.05, 16)), G + 7.6, G + 8.1, null, 0.1)
  for (let i = 0; i < 16; i++) { const a = (i / 16) * Math.PI * 2; const c: XY = [PC[0] + (PR - 0.05) * Math.cos(a), PC[1] + (PR - 0.05) * Math.sin(a)]; box(white, c[0] - 0.14, c[0] + 0.14, c[1] - 0.14, c[1] + 0.14, G + 0.6, G + 5.4, null, 0) }
  // the dome: a slightly bulging profile up to the lantern
  const P = [[9.6, 8.1], [9.4, 9.3], [8.9, 10.6], [7.9, 11.9], [6.4, 13.1], [4.7, 14.0], [3.3, 14.5]].map(([r, z]) => [r, G + z] as [number, number])
  revolve(glass, PC, P, 16, Math.PI / 16, false, false)
  // the white ribs on the dome, on the meridians between panes
  for (let i = 0; i < 24; i++) {
    const a = (i / 24) * Math.PI * 2, u: XY = [Math.cos(a), Math.sin(a)], t: XY = [-u[1], u[0]]
    for (let k = 0; k < P.length - 1; k++) {
      const [r0, z0] = P[k], [r1, z1] = P[k + 1], w0 = 0.32 * (r0 / 9.6) + 0.12, w1 = 0.32 * (r1 / 9.6) + 0.12, o = 0.1
      const q = (r: number, z: number, s: number): V3 => [PC[0] + u[0] * (r + o) + t[0] * s, PC[1] + u[1] * (r + o) + t[1] * s, z]
      white.quad(q(r0, z0, -w0), q(r0, z0, w0), q(r1, z1, w1), q(r1, z1, -w1))
    }
  }
  // the lantern: a glazed drum with white rings, its cupola and finial
  const L0 = G + 14.5
  prism(white, ccw(circle(PC, 3.4, 12)), L0 - 0.3, L0 + 0.2, white, 0.1)
  prism(glass, ccw(circle(PC, 3.1, 12)), L0 + 0.2, L0 + 1.3, null, 0)
  prism(white, ccw(circle(PC, 3.35, 12)), L0 + 1.3, L0 + 1.7, white, 0.1)
  const C = [[3.1, 0], [2.9, 0.8], [2.3, 1.5], [1.3, 2.0], [0, 2.2]].map(([r, z]) => [r, L0 + 1.7 + z] as [number, number])
  revolve(glass, PC, C, 12, 0, false, false)
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2, u: XY = [Math.cos(a), Math.sin(a)], t: XY = [-u[1], u[0]]
    for (let k = 0; k < C.length - 1; k++) {
      const [r0, z0] = C[k], [r1, z1] = C[k + 1]
      const q = (r: number, z: number, s: number): V3 => [PC[0] + u[0] * (r + 0.06) + t[0] * s, PC[1] + u[1] * (r + 0.06) + t[1] * s, z]
      white.quad(q(r0, z0, -0.14), q(r0, z0, 0.14), q(r1, z1, 0.14), q(r1, z1, -0.14))
    }
  }
  revolve(white, PC, [[0, L0 + 3.7], [0.3, L0 + 3.9], [0.25, L0 + 4.1], [0, L0 + 4.4]], 8, 0, true)
  // palms inside
  blob(PC, 4.2, G + 2.5, G + 9.8)
  for (let i = 0; i < 5; i++) { const a = (i / 5) * Math.PI * 2 + 0.4; blob([PC[0] + 5.6 * Math.cos(a), PC[1] + 5.6 * Math.sin(a)], 2.4, G + 1.5, G + 6.4) }
}

// ── The east front: glazed hall, the stone-framed door, the corner pavilions ──
{
  const x0 = 17.0, x1 = 25.8, y0 = -10.5, y1 = 9.0
  prism(brick, rect(x0, x1, y0, y1), 0, G + 0.6, white, 0)
  prism(glass, rect(x0, x1, y0, y1), G + 0.6, G + 5.2, null, 0)
  prism(white, rect(x0 - 0.1, x1 + 0.15, y0, y1), G + 5.2, G + 6.3, roof, 0.2)
  for (const y of [-7.6, -5.0, -2.6, 1.0, 3.4, 6.0]) box(white, x1 - 0.1, x1 + 0.12, y - 0.12, y + 0.12, G + 0.6, G + 5.2, null, 0)
  // the stone door frame with its datestone, and the white doors
  box(sand, x1 - 0.2, x1 + 0.5, -3.0, -2.2, 0, G + 5.8, sand, 0.1)
  box(sand, x1 - 0.2, x1 + 0.5, 0.6, 1.4, 0, G + 5.8, sand, 0.1)
  box(sand, x1 - 0.2, x1 + 0.6, -3.1, 1.5, G + 4.4, G + 6.4, sand, 0.15)
  box(white, x1 - 0.1, x1 + 0.2, -2.2, 0.6, 0, G + 3.2, null, 0)
  for (const [ya, yb] of [[4.2, 10.1], [-11.8, -5.7]] as [number, number][]) {
    const px0 = 23.9, px1 = 29.7
    prism(sand, rect(px0, px1, ya, yb), 0, G, sand, 0)
    prism(glass, rect(px0 + 0.3, px1 - 0.3, ya + 0.3, yb - 0.3), G, G + 5.6, null, 0)
    for (const [x, y] of [[px0, ya], [px1, ya], [px1, yb], [px0, yb]] as XY[]) box(sand, x - 0.6, x + 0.6, y - 0.6, y + 0.6, 0, G + 5.6, null, 0.1)
    box(sand, px0 - 0.65, px1 + 0.65, ya - 0.65, yb + 0.65, G + 5.6, G + 6.5, null, 0.1)
    prism(white, rect(px0 - 0.85, px1 + 0.85, ya - 0.85, yb + 0.85), G + 6.5, G + 7.0, roof, 0.2)
    box(white, px1 - 0.25, px1 + 0.05, (ya + yb) / 2 - 0.8, (ya + yb) / 2 + 0.8, G, G + 3.0, null, 0)
    // the small ribbed dome
    const c: XY = [(px0 + px1) / 2, (ya + yb) / 2]
    const D = [[2.6, 0], [2.6, 0.5], [2.3, 1.6], [1.7, 2.5], [0.9, 3.0], [0, 3.15]].map(([r, z]) => [r, G + 7.0 + z] as [number, number])
    revolve(glass, c, D, 12, 0, false, false)
    for (let i = 0; i < 12; i++) {
      const a = (i / 12) * Math.PI * 2, u: XY = [Math.cos(a), Math.sin(a)], t: XY = [-u[1], u[0]]
      for (let k = 0; k < D.length - 1; k++) {
        const [r0, z0] = D[k], [r1, z1] = D[k + 1]
        if (r1 < 0.01) continue
        const q = (r: number, z: number, s: number): V3 => [c[0] + u[0] * (r + 0.05) + t[0] * s, c[1] + u[1] * (r + 0.05) + t[1] * s, z]
        white.quad(q(r0, z0, -0.17), q(r0, z0, 0.17), q(r1, z1, 0.17), q(r1, z1, -0.17))
      }
    }
    revolve(white, c, [[0, G + 10.0], [0.3, G + 10.2], [0, G + 10.8]], 6, 0, true)
    blob(c, 1.7, G + 0.5, G + 4.5)
  }
}

// ── Greenhouses ──
greenhouse(10.6, 20.3, 11.7, 41.9, 2.6, 'y')
greenhouse(-17.8, 7.4, 34.4, 42.4, 2.7, 'x')
greenhouse(7.3, 10.7, 37.2, 39.5, 2.7, 'x', false, 2.8, 4.2)
greenhouse(-29.7, -17.7, 36.7, 41.9, 2.8, 'x', false, 2.8, 4.4)
greenhouse(-55.5, -45.1, 41.7, 50.0, 2.9, 'y')
greenhouse(-45.1, -32.2, 41.8, 50.0, 2.9, 'x', true, 3.2, 5.0)
greenhouse(-32.2, -22.2, 41.8, 50.0, 2.9, 'y')
greenhouse(-40.6, -36.7, 49.9, 52.7, 2.9, 'y', false, 2.6, 3.8)
greenhouse(10.6, 21.4, -43.1, -12.0, 2.1, 'y')
greenhouse(-11.9, 8.9, -35.3, -27.1, 1.7, 'x')
greenhouse(-11.9, 8.9, -43.2, -35.3, 1.7, 'x')
greenhouse(8.9, 10.6, -40.8, -37.7, 1.7, 'x', false, 2.8, 3.6)
// the short glazed links from the Palm House to the north and south houses
greenhouse(13.0, 18.5, 8.0, 11.9, 3.0, 'y', false, 3.2, 5.0)
greenhouse(13.0, 18.5, -12.2, -9.0, 2.9, 'y', false, 3.2, 5.0)

// ── The brick service blocks ──
{
  const w = ccw([[5.4, 4.0], [5.5, -4.5], [0.5, -4.5], [0.5, -6.1], [-15.9, -6.1], [-15.9, 5.8], [0.8, 5.8], [0.8, 4.0]])
  prism(brick, w, 0, 2.0 + 4.5, roof, 0.3)
  const s = ccw([[-11.9, -39.1], [-11.9, -46.6], [-8.7, -57.8], [-8.4, -59.1], [-8.5, -60.4], [-8.8, -61.2], [-9.7, -61.8], [-14.8, -62.8], [-15.6, -62.5], [-16.1, -61.6], [-16.6, -59.5], [-16.4, -54.3], [-19.0, -54.3], [-18.8, -39.1]])
  prism(brick, s, 0, 5.0, roof, 0.3)
  void capPoly
}

await save('tor-allan-gardens', 'Allan Gardens Conservatory', [
  { part: glass, material: { ...finish('glass', 0x7fc4de, 0.24), opacity: 0.3, doubleSided: true } },
  { part: white, material: { ...PALETTE.trim, color: 0xf6f3ec } },
  { part: sand, material: { ...finish('ag-sandstone', 0xcdb48c), floodlight: (_p: V3, n: V3) => (n[2] > 0.75 ? 0.05 : 0.5) } },
  { part: brick, material: finish('ag-brick', 0xa86a5a) },
  { part: roof, material: PALETTE.roof },
  { part: palm, material: finish('ag-palms', 0x6f9a5a) },
], { anchor: [43.6617388, -79.3748674], bearing: 343.3 }, 6500)
