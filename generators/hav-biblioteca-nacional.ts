/**
 * Biblioteca Nacional José Martí, Plaza de la Revolución, Havana —
 * procedural, CC0-1.0, no textures.
 *   bun generators/hav-biblioteca-nacional.ts
 *
 * The national library (opened 1958; architects Evelio Govantes and Félix
 * Cabarrocas, per OSM): a travertine-clad stack tower whose plaza face is
 * a recessed field of eleven window columns between twelve stone
 * pilasters, its middle rising a step above its shoulders; a two-storey
 * front wing with the tall stone-framed portal, dark red marble panels
 * and a round drum on its roof; a U-shaped two-storey wing behind.
 *
 * Map frame: x east, y north, z up, metres; bearing 12.1°, the outline's
 * axis. Anchor at the area centroid of OSM way/1068759361: -82.3833473,
 * 23.1238881. The model's -x face (facing 282°) is the front on the plaza.
 *
 * Evidence
 * - OSM (measured): outline way/1068759361 (building, amenity=library,
 *   start_date 1958-02-21, wikidata Q5728066); parts way/252175230 (15
 *   levels): the tower x -14.8…1.9, y ±24.45; way/23876232 (2 levels):
 *   the front wing x -31.9…-14.8, y ±21.4; way/292762424 (2 levels): the
 *   U-shaped wing behind, x 1.9…40.4.
 * - Photos (all EVIDENCE):
 *   - Library on Revolution Square, Havana, Cuba LCCN2010638760.jpg,
 *     Carol M. Highsmith, public domain (Library of Congress)
 *     https://commons.wikimedia.org/wiki/File:Library_on_Revolution_Square,_Havana,_Cuba_LCCN2010638760.jpg
 *     — square-on to the front: all front heights and the bays.
 *   - Auto am Revolutionsplatz, Havanna, Kuba.jpg, Victoria Tschirch,
 *     public domain
 *     https://commons.wikimedia.org/wiki/File:Auto_am_Revolutionsplatz,_Havanna,_Kuba.jpg
 *   - Plaza de la Revolución (La Havana, Cuba) 20250829 007.jpg,
 *     Germanramos2, CC BY-SA 4.0 (from the memorial: the wings, the
 *     drum, the roofs)
 *     https://commons.wikimedia.org/wiki/File:Plaza_de_la_Revoluci%C3%B3n_(La_Havana,_Cuba)_20250829_007.jpg
 *
 * Numbers (Highsmith, 36.4 px/m on the 48.9 m tower face)
 * - Tower: shoulders 35.7 m; the middle 84% of the face to 38.9 m. The
 *   field 26.5 m wide (its shallow recess read through the pilasters); 12 pilasters 0.9 m wide,
 *   0.6 m proud, rising to 36.8; ten storeys of windows from 13.7 to
 *   35.0, drawn two storeys to a panel. The back face repeats the field
 *   (estimated; seen only obliquely), the ends are plain.
 * - Front wing: 11 m, glazed in two bands; the portal 9.9 m wide and
 *   12.6 m tall, 1.2 m proud, its dark marble beside a glazed doorway;
 *   the drum 6.4 m across, 1.4 m tall, over the portal (aerial).
 * - Back wing: 9.5 m (two storeys, estimated from the aerial).
 *
 * Night: windows glow; the portal's glazing is lit.
 */
import { Part, writeGlb, type V3 } from './mesh'
import { finish, PALETTE, windowVariant } from './palette'
import { box, face, panel, proud, prism, type XY } from './hav-plaza-kit'

const stone = new Part(), trim = new Part(), win = new Part(), marble = new Part(), roof = new Part(), entrance = new Part()

// Tower.
const TX0 = -14.8, TX1 = 1.9, TY = 24.45, SH = 35.7, TOP = 38.9, MID = 20.55
box(stone, TX0, TX1, -TY, TY, 0, SH, roof)
box(stone, TX0, TX1, -MID, MID, SH, TOP, roof)
/** The window field on a long face: recessed panel, pilasters, windows. */
function field(a: XY, b: XY) {
  const f = face(a, b), c = f.L / 2, W = 26.5
  const u0 = c - W / 2, u1 = c + W / 2
  const cols = 11, pw = 0.9, cw = (W - 12 * pw) / cols
  for (let k = 0; k < 12; k++) {
    const u = u0 + k * (cw + pw)
    proud(trim, f, u, u + pw, 12.8, 36.8, 0.6)
  }
  for (let k = 0; k < cols; k++) {
    const ua = u0 + pw + k * (cw + pw) + 0.25, ub = ua + cw - 0.5
    for (let g = 0; g < 5; g++) {
      const z0 = 13.7 + g * 4.26
      panel(win, f, ua, ub, z0 + 0.35, z0 + 3.9, 0.05)
    }
  }
  proud(trim, f, u0, u1, 36.8, 37.4, 0.6) // the field's cap
}
field([TX0, TY], [TX0, -TY])
field([TX1, -TY], [TX1, TY])

// Front wing, two storeys, glazed in two bands between stone piers.
const FX0 = -31.9, FY = 21.4, FH = 11
box(stone, FX0, TX0, -FY, FY, 0, FH, roof)
for (const [a, b] of [[[FX0, FY], [FX0, -FY]], [[FX0, -FY], [TX0, -FY]], [[TX0, FY], [FX0, FY]]] as [XY, XY][]) {
  const f = face(a, b), front = a[0] === FX0 && b[0] === FX0
  const n = Math.round(f.L / 4.3)
  for (let k = 0; k < n; k++) {
    const ua = (f.L * k) / n + 0.35, ub = (f.L * (k + 1)) / n - 0.35
    if (front && Math.abs((ua + ub) / 2 - f.L / 2) < 6) continue // the portal
    panel(win, f, ua, ub, 1.0, 4.6)
    panel(win, f, ua, ub, 5.8, 9.6)
  }
}
// The portal: a stone frame proud of the front, dark marble, glazed door.
{
  const f = face([FX0, FY], [FX0, -FY]), c = f.L / 2, W = 9.9, D = 1.2
  proud(trim, f, c - W / 2, c - W / 2 + 0.9, 0, 12.6, D)
  proud(trim, f, c + W / 2 - 0.9, c + W / 2, 0, 12.6, D)
  proud(trim, f, c - W / 2, c + W / 2, 11.2, 12.6, D)
  proud(trim, f, c - 0.45, c + 0.45, 0, 11.2, D * 0.8) // middle pier
  panel(entrance, f, c - W / 2 + 0.9, c - 0.45, 0, 11.2, 0.3) // glazed doorway, left as seen
  panel(marble, f, c + 0.45, c + W / 2 - 0.9, 0, 11.2, 0.3) // dark marble, right
  // The round drum on the roof above it.
  const cx = FX0 + 3.6, r = 3.2, n = 14
  const ring = (z: number): V3[] => Array.from({ length: n }, (_, k) => [cx + r * Math.cos((2 * Math.PI * k) / n), r * Math.sin((2 * Math.PI * k) / n), z] as V3)
  const r0 = ring(FH), r1 = ring(FH + 1.4)
  for (let k = 0; k < n; k++) trim.quad(r0[k], r0[(k + 1) % n], r1[(k + 1) % n], r1[k])
  for (let k = 1; k < n - 1; k++) trim.tri(r1[0], r1[k], r1[k + 1])
}

// Back wing: the U of OSM's part, two storeys, a window band each floor.
const BACK: XY[] = [[1.9, -21.6], [39.6, -21.5], [39.6, -10.1], [18.5, -10.2], [18.5, 8.6], [40.4, 8.7], [40.4, 21.3], [1.9, 21.2]]
prism(stone, BACK, 0, 9.5, roof)
for (let i = 0; i < BACK.length; i++) {
  const a = BACK[i], b = BACK[(i + 1) % BACK.length], f = face(a, b)
  if (f.L < 6 || (a[0] === 1.9 && b[0] === 1.9)) continue
  panel(win, f, 0.8, f.L - 0.8, 1.2, 3.8)
  panel(win, f, 0.8, f.L - 0.8, 5.6, 8.2)
}

const parts = [
  { part: stone, material: finish('biblioteca-travertine', 0xe6dccb) },
  { part: trim, material: PALETTE.trim },
  { part: win, material: windowVariant(2, 0x6f7f88) },
  { part: marble, material: finish('biblioteca-marble', 0x9b6a5e) },
  { part: roof, material: PALETTE.roof },
  { part: entrance, material: PALETTE.entrance },
]
const triangles = parts.reduce((s, { part }) => s + part.triangles, 0)
if (triangles > 5000) throw new Error(`Triangle budget exceeded: ${triangles}`)
const glb = writeGlb('Biblioteca Nacional José Martí', parts, {
  license: 'CC0-1.0', frame: 'Y up, -Z north, +X east, metres; origin at the ground anchor',
  bearing: 12.1, osm: 'way/1068759361', height: TOP,
})
if (glb.length > 256000) throw new Error(`File budget exceeded: ${glb.length}`)
const out = new URL('../models/hav-biblioteca-nacional.glb', import.meta.url).pathname
await Bun.write(out, glb)
console.log(`${out}: ${triangles} triangles, ${glb.length} bytes (${(glb.length / 1024).toFixed(1)} KiB)`)
for (const { part, material } of parts) console.log(`  ${material.name}: ${part.triangles}`)
