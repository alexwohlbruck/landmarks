/**
 * Ministerio de Comunicaciones (MINCOM, now Ministerio de Comunicaciones,
 * earlier Ministerio de la Informática y las Comunicaciones), Plaza de la
 * Revolución, Havana — procedural, CC0-1.0, no textures.
 *   bun generators/hav-mincom.ts
 *
 * The bent ribbon-windowed slab on the plaza's north-east side, its plain
 * stair tower at the west end, and on its front the tall white tiled panel
 * carrying Enrique Ávila González's steel portrait of Camilo Cienfuegos
 * (October 2009) with "Vas bien, Fidel".
 *
 * Map frame: x east, y north, z up, metres; bearing 68°, the long axis of
 * the outline. Anchor at the area centroid of OSM way/23876190:
 * -82.3844878, 23.1252391. The model's -y side (facing 248°) is the front
 * on the plaza.
 *
 * Evidence
 * - OSM (measured): way/23876190 (building=office, 9 levels): the bent
 *   slab, its front nearly straight from (-3.4, -11.5) to the east end
 *   (32.5, -2.3), curving back west of that to the stair tower; its west
 *   end block x -32.7…-21.9 is the plain stair tower (12 m face, as the
 *   photos show it). way/323524057 (6 levels, also MINCOM) is the block
 *   behind; not drawn, not replaced. The lattice mast stands behind the
 *   curved wing, outside this outline, and is left out.
 * - Published: the Camilo relief, Enrique Ávila González, inaugurated
 *   October 2009, "Vas bien, Fidel" (es.wikipedia "Ministerio de
 *   Comunicaciones (Cuba)").
 * - Photos (Wikimedia Commons, all EVIDENCE):
 *   - Camilo Cienfuegos Havana Vas Bien Fidel.JPG, Escla, CC BY-SA 3.0
 *     https://commons.wikimedia.org/wiki/File:Camilo_Cienfuegos_Havana_Vas_Bien_Fidel.JPG
 *     — the panel square-on, close; the relief and script traced from it.
 *   - Cuba 2013-01-21 (8481624442).jpg, Guillaume Baviere, CC BY 2.0
 *     https://commons.wikimedia.org/wiki/File:Cuba_2013-01-21_(8481624442).jpg
 *     — the whole front, telephoto, ground to mast: all heights.
 *   - Гавана - panoramio (5).jpg, Андрей Бобровский, CC BY 3.0
 *     https://commons.wikimedia.org/wiki/File:%D0%93%D0%B0%D0%B2%D0%B0%D0%BD%D0%B0_-_panoramio_(5).jpg
 *     — near square-on: the curved wing, the stair tower, ribbon windows.
 *   - Mural de Camilo Cienfuegos en Plaza de la Revolución - panoramio.jpg,
 *     DnTrotaMundos, CC BY 3.0 (the panel's depth and its foot)
 *   - Plaza de la Revolución (La Havana, Cuba) 20250829 008.jpg, Germanramos2, CC BY-SA 4.0 (from the
 *     memorial: the panel stands flush on the straight east wing, at its
 *     west end where the curve begins; the wing runs on 0.97 panel-widths
 *     past it, as in the front photo)
 *
 * Numbers (Baviere's front photo, 11.55 px/m on the 19.3 m panel)
 * - Panel: 19.3 m (its width against the storeys) from 2.7 to 37.8 m,
 *   1.2 m deep, 0.6 m proud of the straight wing's wall from (-3.4,
 *   -11.5) east: the wing then runs 17.7 m past it, as both photos show
 *   (the previous model set it 10 m further west, over the curve, which
 *   left the east wing half as long again as it looks); plain white (its
 *   fine tile joints left out).
 * - Slab: roof 30.2 m; a 3.4 m recessed ground floor and 8 storeys of
 *   3.35 m, each a ribbon of glazing 2.1 m tall over a concrete band,
 *   mullions about every 2.4 m (photos).
 * - Stair tower: 35.3 m, plain, a column of small windows on its front
 *   (photo).
 * - Relief: traced from the rectified close-up (rods darker than 60/255,
 *   wires opened away, thinned, simplified to 7.5 cm), scaled to the
 *   19.3 m panel and set on it by the hat's top (30.7 m above the panel's
 *   foot in the front photo). The shoulder lines run to the panel's
 *   edges. "Vas / bien / Fidel" is hand-traced as Pen centre-lines from
 *   the same photo. Rods 0.45 m (face), 0.25 m (frame), 0.35 m (script),
 *   0.35 m deep, 0.5 m off the panel.
 *
 * Rights: the portrait is Enrique Ávila González's artwork. Its geometry
 * was traced and added at the repository owner's explicit decision; see
 * the pull request.
 *
 * Roof: the red-brown membrane seen from the memorial, pulled light.
 *
 * Night: the panel is floodlit (the relief is lit from within and its
 * light bounces off the panel, photos); ribbon windows glow.
 */
import { Part, writeGlb, type V3 } from './mesh'
import { finish, windowVariant } from './palette'
import { type Pt } from './lettering'
import { face, panel, prism, proud, relief, quad, capRing, type XY } from './hav-plaza-kit'

const wall = new Part(), white = new Part(), win = new Part(), roof = new Part(), steel = new Part(), shade = new Part()

// OSM's two chords of the curved wing, (-22.2, -8.2) → (-13.7, -12.5) →
// (-3.4, -11.5), drawn as the smooth curve the photos show (a quadratic
// through OSM's middle point as control), six segments.
const CURVE: XY[] = Array.from({ length: 5 }, (_, i) => {
  const t = (i + 1) / 6, a: XY = [-22.2, -8.2], c: XY = [-13.7, -12.5], b: XY = [-3.4, -11.5]
  return [(1 - t) ** 2 * a[0] + 2 * t * (1 - t) * c[0] + t * t * b[0], (1 - t) ** 2 * a[1] + 2 * t * (1 - t) * c[1] + t * t * b[1]] as XY
})
const PLAN: XY[] = [
  [-32.7, -0.8], [-32.0, -1.3], [-22.2, -8.2], ...CURVE, [-3.4, -11.5], [5.3, -9.3], [32.5, -2.3], [29.0, 13.2],
  [-7.5, 3.1], [-21.9, 12.6], [-22.8, 13.3],
]
const TOWER: XY[] = [[-32.7, -0.8], [-32.0, -1.3], [-22.2, -8.2], [-21.9, 12.6], [-22.8, 13.3]]
const H = 30.2, GF = 3.4, ST = 3.35, NS = 8, TH = 35.3

// The slab and the stair tower.
prism(wall, PLAN, 0, H, roof)
prism(wall, TOWER, H, TH, roof)

// The panel's chord along the front.
const PA: XY = [-3.4, -11.5], PB: XY = [15.3, -6.7]
const PF = face(PA, PB)
const onPanel = (a: XY, b: XY) => [a, b].every((p) => Math.abs((p[0] - PA[0]) * PF.n[0] + (p[1] - PA[1]) * PF.n[1]) < 1.2 && (p[0] - PA[0]) * PF.t[0] + (p[1] - PA[1]) * PF.t[1] > -0.5 && (p[0] - PA[0]) * PF.t[0] + (p[1] - PA[1]) * PF.t[1] < PF.L + 0.5)
const inTower = (a: XY, b: XY) => [a, b].every((p) => p[0] < -22.0)

// Ribbon windows on every slab face; the stair tower plain but for a column of small windows.
const ring = PLAN // already counter-clockwise from above
for (let i = 0; i < ring.length; i++) {
  const a = ring[i], b = ring[(i + 1) % ring.length]
  const f = face(a, b)
  if (f.L < 2.5) continue
  if (inTower(a, b)) {
    if (f.L > 10) for (let s = 0; s < 9; s++) panel(win, f, f.L / 2 - 0.8, f.L / 2 + 0.8, 4 + s * 3.35, 5.2 + s * 3.35) // small stair windows
    continue
  }
  if (onPanel(a, b)) { panel(shade, f, 0.6, f.L - 0.6, 0.3, GF - 0.3); continue }
  const u0 = a[0] < -21.8 ? 0.3 : 0.6, u1 = f.L - 0.6
  panel(shade, f, u0, u1, 0.3, GF - 0.3) // recessed, glazed ground floor in shadow
  for (let s = 0; s < NS; s++) {
    const z0 = GF + s * ST + 0.9
    panel(win, f, u0, u1, z0, z0 + 2.1)
    const n = Math.max(1, Math.round((u1 - u0) / 2.4))
    for (let k = 1; k < n; k++) {
      const u = u0 + ((u1 - u0) * k) / n
      panel(wall, f, u - 0.1, u + 0.1, z0, z0 + 2.1, 0.09) // mullion
    }
  }
}

// The white panel: 1.2 m deep, 0.6 m proud of the wing, 2.7 → 37.8 m.
const P0 = 2.7, P1 = 37.8, PROUD = 0.6, PD = 1.2
{
  const A = (u: number, d: number, z: number): V3 => PF.at(u, z, d)
  quad(white, A(0, PROUD, P0), A(PF.L, PROUD, P0), A(PF.L, PROUD, P1), A(0, PROUD, P1)) // face
  quad(white, A(PF.L, PROUD, P0), A(PF.L, -PD, P0), A(PF.L, -PD, P1), A(PF.L, PROUD, P1)) // east side
  quad(white, A(0, -PD, P0), A(0, PROUD, P0), A(0, PROUD, P1), A(0, -PD, P1)) // west side
  quad(white, A(PF.L, -PD, H), A(0, -PD, H), A(0, -PD, P1), A(PF.L, -PD, P1)) // back, above the roof
  quad(white, A(0, PROUD, P1), A(PF.L, PROUD, P1), A(PF.L, -PD, P1), A(0, -PD, P1)) // top
  quad(shade, A(0, -PD, P0), A(PF.L, -PD, P0), A(PF.L, PROUD, P0), A(0, PROUD, P0)) // soffit
}

// The relief, on the panel's face.
const K = 19.3 / 19.3, VOFF = 0.42 // trace foot is 0.42 m above the panel's foot
const onWall = (u: number, v: number, out: number): V3 => PF.at(u, P0 + v, PROUD + out)
const isScript = (p: Pt[]) => p.every(([u, v]) => u > 14.6 && u < 19.0 && v > 0.9 && v < 9.4)
const isBar = (p: Pt[]) => p.length === 2 && (Math.abs(p[0][0] - p[1][0]) < 0.15 || Math.abs(p[0][1] - p[1][1]) < 0.15)
const shifted = CAMILO().map((p) => p.map(([u, v]) => [u, v + VOFF] as Pt))
relief(steel, { paths: shifted, scale: K, wall: onWall, width: 0.45, depth: 0.35, standoff: 0.5 }, (p) => (isScript(p.map(([u, v]) => [u, v - VOFF] as Pt)) ? 0.35 : isBar(p) ? 0.25 : 0.45))
// The frame's legs run on below the panel to the ground (photo).
for (const p of CAMILO()) if (p.length === 2 && Math.abs(p[0][0] - p[1][0]) < 0.15 && Math.min(p[0][1], p[1][1]) < 0.05) {
  const u = p[0][0]
  proud(steel, PF, u - 0.125, u + 0.125, 0, P0 + VOFF, 0.35, PROUD + 0.5)
}

const flood = (_p: V3, n: V3): number => (n[2] > 0.7 ? 0.2 : 1)
const parts = [
  { part: wall, material: finish('mincom-concrete', 0xe3ddd0) },
  { part: white, material: { ...finish('mincom-panel', 0xf4f2ec), floodlight: flood } },
  { part: win, material: windowVariant(2, 0x8fb1bd) },
  { part: shade, material: finish('ground-shade', 0x6f6a64) },
  { part: roof, material: finish('mincom-roof', 0xc99a86) }, // the red roof membrane (aerial), pulled light
  { part: steel, material: finish('relief-steel', 0x4a4f57) },
]
const triangles = parts.reduce((s, { part }) => s + part.triangles, 0)
if (triangles > 6500) throw new Error(`Triangle budget exceeded: ${triangles}`)
const glb = writeGlb('Ministerio de Comunicaciones', parts, {
  license: 'CC0-1.0', frame: 'Y up, -Z north, +X east, metres; origin at the ground anchor',
  bearing: 68, osm: 'way/23876190', height: P1,
})
if (glb.length > 256000) throw new Error(`File budget exceeded: ${glb.length}`)
const out = new URL('../models/hav-mincom.glb', import.meta.url).pathname
await Bun.write(out, glb)
console.log(`${out}: ${triangles} triangles, ${glb.length} bytes (${(glb.length / 1024).toFixed(1)} KiB)`)
for (const { part, material } of parts) console.log(`  ${material.name}: ${part.triangles}`)
void capRing

/** Camilo Cienfuegos, traced (see header); u right from the panel's west edge, v up from 0.42 m above its foot. */
function CAMILO(): Pt[][] {
  return [
  [[10.70, 20.62], [11.20, 20.93], [11.47, 20.73], [11.57, 20.40], [11.43, 20.25], [11.03, 20.27]],
  [[11.25, 20.93], [11.45, 21.20], [12.30, 21.12], [12.97, 20.70], [13.00, 20.32], [13.22, 19.90], [13.18, 18.95], [12.62, 18.07], [12.32, 16.98], [12.20, 16.85], [11.68, 16.77], [11.57, 17.45], [11.07, 17.85], [10.50, 18.00], [9.53, 17.98], [9.20, 18.25], [7.78, 18.18], [7.42, 17.75], [7.05, 17.68], [6.53, 17.70], [6.22, 17.90], [6.28, 19.18], [5.92, 19.68], [5.72, 20.55], [5.92, 21.60], [6.20, 22.00], [5.85, 23.30], [5.85, 23.75], [6.08, 24.05], [6.75, 24.48], [7.40, 25.10], [7.60, 25.55], [8.38, 25.88], [9.35, 25.88], [11.50, 25.23], [12.18, 24.80], [12.90, 24.02], [13.35, 23.27], [13.65, 22.40], [13.65, 21.82], [13.38, 21.55], [13.28, 20.88], [12.95, 20.73]],
  [[7.60, 25.55], [7.03, 25.52], [6.08, 24.98], [5.25, 24.12], [4.62, 22.48], [3.70, 22.10], [2.83, 21.40], [2.45, 21.27], [2.12, 21.70], [1.70, 22.68], [1.43, 23.57], [1.25, 24.75], [1.45, 26.48], [2.23, 27.95], [3.10, 28.82], [4.72, 29.62], [6.60, 30.00], [9.28, 30.05], [11.28, 29.75], [13.10, 29.12], [14.43, 28.32], [15.90, 26.85], [16.80, 25.45], [17.48, 23.70], [17.75, 21.90], [17.75, 20.10], [17.57, 19.07], [17.15, 18.35], [16.60, 18.05], [16.45, 17.65], [16.02, 17.27], [15.15, 17.00], [14.50, 16.10], [13.40, 15.65], [13.35, 14.88], [13.22, 14.78], [12.97, 13.82], [12.53, 13.12], [11.53, 10.68], [10.50, 8.97], [9.53, 8.82], [8.55, 9.05], [8.25, 9.47], [7.67, 9.78], [7.53, 10.35], [7.03, 10.72], [6.70, 11.38], [6.55, 12.07], [6.25, 12.25], [6.08, 12.10], [6.05, 0.17]],
  [[2.88, 28.62], [2.50, 28.25]],
  [[17.62, 22.65], [14.00, 22.73], [13.65, 22.43], [13.95, 22.70]],
  [[6.20, 22.02], [6.83, 21.80], [7.35, 21.95], [8.10, 21.98], [8.97, 21.70], [9.28, 21.48], [9.35, 21.12], [9.25, 20.60], [9.10, 20.52]],
  [[13.65, 21.88], [13.93, 21.62], [14.32, 20.62], [15.32, 19.70], [15.50, 19.05], [16.50, 19.07], [16.95, 19.48]],
  [[6.83, 21.80], [6.83, 21.40], [6.97, 21.23], [7.65, 21.10], [8.15, 21.27], [9.03, 21.02], [9.35, 21.05]],
  [[2.45, 21.27], [2.10, 20.15], [2.17, 19.65], [2.40, 19.40], [2.60, 18.82], [2.10, 18.15], [2.08, 17.57], [2.83, 16.45], [3.30, 16.45], [3.55, 16.65], [3.65, 17.62], [3.85, 17.80], [4.47, 17.77], [4.70, 17.45], [4.53, 16.77], [4.40, 16.65], [3.90, 16.65], [3.58, 16.80]],
  [[11.57, 20.50], [12.10, 20.38], [12.25, 20.23], [11.88, 19.95], [11.57, 20.40]],
  [[13.25, 19.30], [15.00, 19.23], [15.43, 18.93], [15.70, 18.38], [16.60, 18.05]],
  [[13.82, 19.25], [13.85, 16.05], [13.97, 15.93]],
  [[10.75, 18.40], [10.55, 18.05]],
  [[9.47, 18.02], [9.40, 17.50], [9.22, 17.18], [8.05, 17.10], [7.65, 16.93], [7.65, 16.35], [8.28, 15.85], [8.65, 15.80], [8.93, 15.90], [9.15, 16.30], [8.97, 16.57], [8.95, 17.18]],
  [[10.22, 17.98], [10.22, 17.18], [10.12, 17.07], [9.22, 17.18]],
  [[10.20, 17.15], [10.12, 17.00], [10.25, 16.73], [10.57, 16.85], [11.53, 16.73], [11.40, 15.95], [11.03, 15.60], [10.55, 15.53], [10.05, 16.12], [10.07, 16.50], [10.22, 16.75]],
  [[10.43, 16.73], [10.82, 16.32]],
  [[4.40, 16.65], [4.47, 15.70], [4.67, 14.93], [5.08, 14.30], [5.88, 13.65], [6.15, 12.88], [6.22, 12.25]],
  [[10.20, 16.65], [10.65, 16.15]],
  [[9.12, 16.27], [9.75, 16.30], [10.05, 16.20]],
  [[11.38, 15.93], [11.47, 15.82], [12.95, 15.82], [13.45, 15.70]],
  [[0.17, 15.28], [0.38, 15.45], [2.08, 15.88], [2.67, 16.30]],
  [[13.35, 14.90], [14.25, 14.50], [16.65, 12.43], [17.48, 12.25], [19.00, 12.28]],
  [[12.32, 12.47], [12.47, 12.32], [15.35, 12.28], [16.43, 12.28], [16.57, 12.45], [16.45, 12.30]],
  [[13.82, 12.30], [13.85, 14.45], [13.97, 14.55], [13.88, 14.47]],
  [[13.82, 12.30], [13.85, 0.20]],
  [[10.53, 9.00], [10.68, 8.85], [13.85, 8.85]],
  [[6.05, 8.93], [8.35, 8.88], [8.53, 9.05], [8.40, 8.93]],
  [[9.85, 8.82], [9.97, 8.70], [9.97, 0.20]],
  [[9.97, 1.85], [13.85, 1.85]],
  [[5.95, 19.65], [5.80, 19.50], [2.52, 19.57], [2.40, 19.43], [2.52, 19.57]],
  [[6.25, 17.88], [6.08, 17.68], [6.05, 13.88], [5.88, 13.70], [6.03, 13.85]],
  [[16.33, 8.63], [16.02, 8.10], [15.73, 7.43], [16.04, 7.43], [16.63, 7.98], [17.29, 8.58]],
  [[17.67, 7.86], [17.26, 7.81], [17.02, 7.53], [17.24, 7.34], [17.58, 7.48], [17.71, 7.71], [17.77, 7.36]],
  [[17.98, 7.96], [18.31, 7.91], [18.04, 7.69], [18.21, 7.53], [17.83, 7.36]],
  [[16.42, 5.89], [15.85, 5.44], [15.38, 4.88], [15.27, 4.64]],
  [[15.38, 4.78], [15.75, 5.11], [16.04, 5.03], [15.94, 4.69], [15.56, 4.61]],
  [[16.23, 4.90], [16.13, 4.63]],
  [[16.50, 4.77], [16.83, 5.02], [16.73, 5.17], [16.48, 4.98], [16.48, 4.69], [16.83, 4.63]],
  [[17.13, 4.63], [17.29, 5.05], [17.67, 5.11], [17.60, 4.65], [17.75, 4.88], [17.92, 5.07], [18.21, 5.07], [18.15, 4.63]],
  [[15.41, 2.98], [15.94, 3.02], [16.52, 3.03]],
  [[15.75, 2.98], [15.42, 2.46], [15.08, 1.88]],
  [[15.35, 2.24], [15.94, 2.28]],
  [[16.21, 2.33], [16.10, 1.80]],
  [[16.81, 2.11], [16.54, 2.21], [16.33, 2.04], [16.35, 1.80], [16.63, 1.80], [16.81, 2.09]],
  [[17.02, 2.98], [16.90, 2.38], [16.79, 1.80]],
  [[17.12, 2.07], [17.40, 2.27], [17.31, 2.42], [17.10, 2.23], [17.12, 1.80], [17.42, 1.80]],
  [[18.44, 3.01], [18.13, 2.46], [17.77, 1.80]],
]
}
