/**
 * Accor Arena (Palais omnisports de Paris-Bercy; Andrault, Parat and
 * Guvan, 1984), Bercy — procedural, CC0-1.0, no textures.
 * bun generators/paris-accor-arena.ts
 *
 * Frame: bearing 50.4° (the outline's axes); +y north-west, +x north-east
 * in the turned frame. Anchor: the area centroid of way/252506849, lng
 * 2.3787897, lat 48.8386895.
 *
 * Covers and replaces: the outline way/252506849 and every building:part
 * inside it (the 7 m plinth, the 20 m hall and its sloped skillion wedges,
 * the 29 m upper body and slopes, the four columns, the stairs, the low
 * terraces and roofs), and the two lattice multipolygons relation/3388216
 * and relation/3388217 (min_height 24, height 27). The full list is in the
 * placement; the model covers the whole outline.
 *
 * Evidence
 * - OSM (measured): the outline; the plinth (way/136432166, 7 m), the hall
 *   (way/252495431, 20 m), the upper body (way/252495478, 29 m), the four
 *   pylons (32 m) at the middle of each side, the lattice halves either side
 *   of the north-west–south-east axis (24–27 m, coloured blue).
 * - Photos (Wikimedia Commons):
 *   · "AccorHotels Arena (Bercy Arena).jpg", hiro449944, CC BY 3.0
 *     https://commons.wikimedia.org/wiki/File:AccorHotels_Arena_(Bercy_Arena).jpg
 *   · "AccorHotels Arena @ Bercy @ Paris (27157316713).jpg", Guilhem
 *     Vellut, CC BY 2.0
 *     https://commons.wikimedia.org/wiki/File:AccorHotels_Arena_@_Bercy_@_Paris_(27157316713).jpg
 *   · "Palais Omnisports de Paris-Bercy in Paris.jpg", DiscoA340, CC BY-SA 4.0
 *     https://commons.wikimedia.org/wiki/File:Palais_Omnisports_de_Paris-Bercy_in_Paris.jpg
 *   · "Palais Omnisports de Paris-Bercy 2007.jpg", Jan Zubíček, CC BY-SA 2.0
 *     https://commons.wikimedia.org/wiki/File:Palais_Omnisports_de_Paris-Bercy_2007.jpg
 *   They show the steep grass walls, glazed facets at the corners, the
 *   concrete pylon in the middle of each side, and the space frame of steel
 *   tubes rising in a V either side of each pylon. The tubes are painted
 *   blue in every photo (and OSM tags them blue), so they are drawn a
 *   muted blue, not white.
 * - Ground: Mapterhorn 10–17 m over the outline's lowest point (a dip at
 *   the south-west side); the plaza round the arena about G0 = 12 m. The
 *   OSM heights are taken above G0; walls run down to y = 0.
 * - Estimated: the grass slopes from the plinth (G0 + 7) to G0 + 24, the
 *   OSM hall and upper-body outlines 11 m apart in plan (about 57°, steep
 *   as in the photos); the glazed band to G0 + 29 (OSM's upper body); the
 *   corner glazing as one tall triangle per chamfer; the lattice
 *   4 m deep, high at the pylons (G0 + 38) and falling to G0 + 27 at the
 *   outer edges (the V of the photos); the pylons to G0 + 39, standing above it as in the photos (OSM 32); the outline's low terraces drawn as one deck at 16.8 m.
 * - Simplified: the space frame as bold tubes on a ~13 m grid in two layers
 *   with diagonals round the edge; the grand stairs as the plinth's walls.
 * - Night: the glazed band and corner facets glow (`window-2`).
 */
import { Part, type V3, sub, cross } from './mesh'
import { finish, windowVariant, PALETTE } from './palette'
import { save } from './dc-white-house'
import { type XY, capPoly } from './nyc-570-lexington'

const OUTLINE: XY[] = [[58.2,-96.9],[60.7,-94.4],[58.2,-91.9],[62.4,-87.8],[65.0,-90.3],[67.5,-88.0],[67.5,-85.7],[71.1,-85.6],[92.0,-66.2],[92.0,-59.4],[106.7,-44.3],[90.9,-27.9],[91.0,-24.8],[85.0,-23.5],[85.0,-20.4],[85.0,-17.4],[91.0,-17.3],[91.1,-14.3],[107.2,3.5],[108.9,5.3],[110.3,6.8],[71.3,46.8],[76.5,51.9],[73.2,55.1],[85.7,68.1],[52.8,100.7],[55.1,103.0],[49.0,109.2],[40.3,118.1],[22.9,118.5],[-40.3,117.8],[-42.9,115.2],[-44.5,113.7],[-59.5,99.2],[-61.7,97.1],[-66.7,102.3],[-71.7,97.3],[-75.2,93.8],[-77.8,91.2],[-83.5,85.6],[-80.0,82.1],[-82.3,79.8],[-85.8,83.2],[-93.5,75.7],[-93.5,65.2],[-93.6,59.8],[-89.0,59.8],[-89.0,57.1],[-80.8,57.0],[-80.8,53.6],[-80.8,49.6],[-88.9,49.7],[-80.8,48.6],[-80.9,45.4],[-80.8,40.7],[-88.9,40.7],[-88.8,18.8],[-90.2,15.9],[-92.3,14.0],[-92.9,-6.4],[-85.4,-6.4],[-93.6,-8.0],[-93.5,-19.6],[-93.5,-30.9],[-85.3,-30.8],[-85.5,-34.2],[-93.3,-34.4],[-93.2,-54.2],[-90.5,-55.7],[-88.8,-57.5],[-89.4,-62.6],[-78.3,-73.6],[-77.6,-76.0],[-72.9,-75.9],[-73.0,-78.8],[-77.6,-78.8],[-77.6,-81.3],[-70.7,-88.3],[-68.1,-85.6],[-63.8,-90.0],[-66.5,-92.5],[-59.1,-99.8],[-56.9,-99.3],[-56.7,-94.7],[-54.0,-94.7],[-54.1,-99.3],[-51.6,-99.3],[-35.1,-115.7],[-32.1,-115.7],[-29.5,-117.5],[-27.3,-119.7],[-11.5,-120.6],[-4.1,-120.9],[3.3,-120.8],[20.0,-120.8],[22.8,-119.5],[24.8,-117.7],[26.3,-113.8],[30.4,-113.8],[30.2,-118.3],[35.7,-118.3],[40.1,-114.4],[43.7,-113.7],[43.8,-106.1],[46.8,-103.2],[49.9,-100.3],[56.4,-100.3],[56.5,-96.9]]  // way/252506849, 108 pts
const PLINTH: XY[] = [[-20.1,-112.3],[-22.2,-110.2],[-24.4,-108.1],[-32.8,-108.1],[-51.6,-89.2],[-55.3,-89.1],[-59.0,-89.0],[-67.0,-81.2],[-67.0,-77.5],[-67.1,-73.6],[-81.3,-59.6],[-81.3,-50.4],[-83.2,-48.5],[-85.0,-46.6],[-85.5,-34.2],[-85.3,-30.8],[-85.5,-10.2],[-85.5,-7.9],[-85.3,5.9],[-82.9,8.3],[-80.8,10.3],[-80.8,40.7],[-80.9,45.4],[-80.8,48.6],[-80.8,53.6],[-80.8,57.0],[-80.8,59.9],[-89.0,59.8],[-93.6,59.8],[-93.5,65.2],[-83.8,65.1],[-72.8,76.8],[-71.2,74.4],[-68.8,72.8],[-71.3,71.3],[-76.5,65.1],[-71.7,60.2],[-70.1,58.0],[-65.9,54.3],[-64.1,51.7],[-59.1,47.3],[-53.9,52.4],[-51.2,54.0],[-42.7,63.6],[-40.1,65.1],[-44.2,69.3],[-41.7,71.7],[-37.6,67.6],[-35.3,69.8],[-38.3,72.9],[-38.1,75.2],[-35.9,75.3],[-32.8,72.2],[-30.7,74.2],[-33.8,77.4],[-33.5,79.8],[-31.2,80.0],[-28.1,76.8],[-26.0,78.9],[-29.1,82.0],[-28.9,84.3],[-26.6,84.4],[-23.5,81.3],[-21.4,83.4],[-24.5,86.5],[-24.1,89.0],[-21.6,89.3],[-18.6,86.1],[-16.6,88.1],[-19.6,91.3],[-19.4,93.5],[-14.0,90.5],[-11.9,92.6],[-10.1,95.7],[-7.4,97.1],[-2.7,103.1],[2.4,97.8],[3.9,95.3],[6.9,93.1],[8.4,90.5],[16.0,83.6],[17.8,80.8],[20.2,79.1],[22.1,76.3],[26.2,72.9],[29.6,76.2],[54.9,50.9],[58.3,47.3],[61.9,43.7],[60.1,41.8],[58.0,39.9],[78.2,19.6],[77.9,10.9],[75.9,8.6],[73.8,6.3],[73.7,-6.7],[75.6,-8.7],[77.6,-10.7],[77.6,-14.4],[77.6,-17.2],[77.6,-23.5],[77.6,-26.2],[77.6,-30.2],[75.2,-32.7],[73.6,-47.6],[75.9,-49.6],[78.2,-51.8],[78.1,-66.8],[71.1,-73.8],[67.6,-73.8],[44.3,-97.0],[42.2,-99.0],[40.2,-101.0],[32.4,-108.4],[16.1,-108.6],[14.1,-110.5],[12.1,-112.4],[3.3,-120.8],[-3.1,-120.8],[-11.5,-120.6]]  // way/136432166, 120 pts

const stone = new Part(), grass = new Part(), glass = new Part(), steel = new Part(), roof = new Part()
const unit = (v: V3): V3 => { const l = Math.hypot(v[0], v[1], v[2]) || 1; return [v[0] / l, v[1] / l, v[2] / l] }
const add = (a: V3, b: V3, k = 1): V3 => [a[0] + b[0] * k, a[1] + b[1] * k, a[2] + b[2] * k]
function bar(p: Part, a: V3, b: V3, w: number) {
  const d = unit(sub(b, a)), ref: V3 = Math.abs(d[2]) > 0.9 ? [1, 0, 0] : [0, 0, 1]
  const s = unit(cross(d, ref)), u = unit(cross(s, d)), h = w / 2
  const off = [[-h, -h], [h, -h], [h, h], [-h, h]]
  const A = off.map(([i, j]) => add(add(a, s, i), u, j)), B = off.map(([i, j]) => add(add(b, s, i), u, j))
  for (let k = 0; k < 4; k++) { const l = (k + 1) % 4; p.quad(A[k], A[l], B[l], B[k]) }
}
const area = (r: XY[]) => r.reduce((s, p, i) => { const q = r[(i + 1) % r.length]; return s + p[0] * q[1] - q[0] * p[1] }, 0) / 2
const ccw = (r: XY[]) => (area(r) > 0 ? r : [...r].reverse())
function prism(p: Part, ring: XY[], z0: number, z1: number, top: Part) {
  const r = ccw(ring)
  for (let i = 0; i < r.length; i++) { const a = r[i], b = r[(i + 1) % r.length]; p.quad([a[0], a[1], z0], [b[0], b[1], z0], [b[0], b[1], z1], [a[0], a[1], z1]) }
  capPoly(top, r, z1)
}

const G0 = 12

// ---- The low terraces over the whole outline, and the plinth.
prism(stone, OUTLINE, 0, 16.8, stone)
prism(stone, PLINTH, 0, G0 + 7, stone)

// ---- The pyramid: grass slopes at 45° from the plinth to the top of the
// slopes, the four corner facets glazed; then the glazed band and roof.
const B: XY[] = ([[-64, -52], [-63, 12], [-26, 49], [19, 49], [56, 13], [56, -53], [21, -90], [-26, -90]] as XY[]).reverse() // counter-clockwise
const U: XY[] = ([[-53, -47], [-52, 8], [-21, 38], [14, 38], [45, 9], [45, -48], [16, -79], [-21, -79]] as XY[]).reverse()
const Z0 = G0 + 7, Z1 = G0 + 24, Z2 = G0 + 29
for (let i = 0; i < 8; i++) {
  const j = (i + 1) % 8
  grass.quad([B[i][0], B[i][1], Z0], [B[j][0], B[j][1], Z0], [U[j][0], U[j][1], Z1], [U[i][0], U[i][1], Z1])
  if (i % 2 === 1) {
    // the chamfered corners carry a tall glazed triangle, point down, 0.1 m proud
    const nb = unit(cross(sub([U[i][0], U[i][1], Z1], [B[i][0], B[i][1], Z0]), sub([B[j][0], B[j][1], Z0], [B[i][0], B[i][1], Z0])))
    const m0: V3 = [(B[i][0] + B[j][0]) / 2, (B[i][1] + B[j][1]) / 2, Z0], m1: V3 = [(U[i][0] + U[j][0]) / 2, (U[i][1] + U[j][1]) / 2, Z1]
    const ux = (U[j][0] - U[i][0]), uy = (U[j][1] - U[i][1]), ul = Math.hypot(ux, uy)
    const off = (p: V3): V3 => [p[0] - nb[0] * 0.1, p[1] - nb[1] * 0.1, p[2] - nb[2] * 0.1]
    const t1: V3 = [m1[0] - (ux / ul) * 10, m1[1] - (uy / ul) * 10, Z1], t2: V3 = [m1[0] + (ux / ul) * 10, m1[1] + (uy / ul) * 10, Z1]
    glass.tri(off(m0), off(t2), off(t1), undefined, undefined, undefined)
    glass.tri(off(m0), off(t1), off(t2), undefined, undefined, undefined)
  }
  // the band: glass with steel mullions
  const a = U[i], b = U[j]
  glass.quad([a[0], a[1], Z1], [b[0], b[1], Z1], [b[0], b[1], Z2], [a[0], a[1], Z2])
  const L = Math.hypot(b[0] - a[0], b[1] - a[1]), n = Math.max(1, Math.round(L / 9))
  const nx = (b[1] - a[1]) / L, ny = -(b[0] - a[0]) / L
  for (let k = 0; k <= n; k++) { const t = k / n, x = a[0] + (b[0] - a[0]) * t + nx * 0.3, y = a[1] + (b[1] - a[1]) * t + ny * 0.3; bar(steel, [x, y, Z1], [x, y, Z2], 0.5) }
  bar(steel, [a[0] + nx * 0.3, a[1] + ny * 0.3, Z2 - 0.3], [b[0] + nx * 0.3, b[1] + ny * 0.3, Z2 - 0.3], 0.6)
}
capPoly(roof, ccw(U), Z2)

// ---- The four concrete pylons in the middle of each side, tapering a
// little, standing up through the slopes.
for (const [x, y] of [[55.5, -20.6], [-4.7, -79.1], [-2.9, 38.1], [-62.6, -20.2]] as XY[]) {
  const r0 = 4.2, r1 = 3.6, z1 = G0 + 39
  const q = (r: number, z: number): V3[] => [[x - r, y - r, z], [x + r, y - r, z], [x + r, y + r, z], [x - r, y + r, z]]
  stone.loft([q(r0, 0), q(r1, z1)])
  stone.cap(q(r1, z1), true)
}

// ---- The space frame: two halves either side of the axis through the
// north-west and south-east pylons, each high at the middle and falling to its outer
// edge; tubes on a ~13 m grid in two layers 4 m apart, with diagonals.
for (const [x0, x1] of [[-76, -8], [0, 68]] as [number, number][]) {
  const inner = x0 < 0 ? x1 : x0, y0 = -92, y1 = 51
  const zt = (x: number) => G0 + 38 - (11 * Math.abs(x - inner)) / Math.abs(x1 - x0) // high at the pylons, falling outward
  const NX = 4, NY = 9
  const P = (i: number, j: number, lower: boolean): V3 => {
    const x = x0 + ((x1 - x0) * i) / NX, y = y0 + ((y1 - y0) * j) / NY
    return [x, y, zt(x) - (lower ? 4 : 0)]
  }
  for (const lower of [false, true]) {
    for (let i = 0; i <= NX; i++) bar(steel, P(i, 0, lower), P(i, NY, lower), lower ? 0.6 : 0.8)
    for (let j = 0; j <= NY; j++) bar(steel, P(0, j, lower), P(NX, j, lower), lower ? 0.6 : 0.8)
  }
  // diagonals round the edges, a zig-zag between the layers
  for (let j = 0; j < NY; j++) for (const i of [0, NX]) bar(steel, P(i, j, false), P(i, j + 1, true), 0.5)
  for (let i = 0; i < NX; i++) for (const j of [0, NY]) bar(steel, P(i, j, false), P(i + 1, j, true), 0.5)
  // and a diagonal per cell in the top layer, for the triangulated look
  for (let i = 0; i < NX; i++) for (let j = 0; j < NY; j++) if ((i + j) % 2 === 0) bar(steel, P(i, j, false), P(i + 1, j + 1, false), 0.6)
  // posts from the roof to the lower layer
  for (let i = 1; i < NX; i++) for (let j = 2; j < NY - 1; j += 4) { const p = P(i, j, true); bar(steel, [p[0], p[1], Z2], p, 0.7) }
}

console.log({ stone: stone.triangles, grass: grass.triangles, glass: glass.triangles, steel: steel.triangles, roof: roof.triangles })
if (import.meta.main) await save('paris-accor-arena', 'Accor Arena', [
  { part: stone, material: finish('bercy-concrete', 0xd9d3c7) },
  { part: grass, material: finish('bercy-grass', 0x9fb27f) },
  { part: glass, material: windowVariant(2, 0xa9bfd1) },
  { part: steel, material: finish('bercy-steel-blue', 0x5b78b2) },
  { part: roof, material: PALETTE.roof },
], { bearing: 50.4, osm: 'way/252506849', footprint: [204.6, 240.0], height: G0 + 39 })
