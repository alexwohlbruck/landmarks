/**
 * Ministerio de las Fuerzas Armadas Revolucionarias (MINFAR), the
 * Edificio Sierra Maestra, Plaza de la Revolución, Havana — procedural,
 * CC0-1.0, no textures.
 *   bun generators/hav-minfar.ts
 *
 * The tall slab south-east of the memorial: a 19-storey tower on a wide
 * glazed podium, its long faces three bays of cream vertical fins over
 * dark glazing, framed by solid stone end piers and two stone pilasters,
 * a recessed pale-yellow top storey and two rooftop turrets.
 *
 * Map frame: x east, y north, z up, metres; bearing 18.7°, the slab's long
 * axis (OSM edges). Anchor at the area centroid of OSM way/252175228:
 * -82.3842465, 23.1218677. The model's -x face (facing 288.7°) is the
 * front on the plaza and the memorial.
 *
 * Evidence
 * - OSM (measured): way/252175228 (building, part, 21 levels, "Edificio
 *   Sierra Maestra", government=ministry): x -10.9…10.6, y ±36.4, drawn
 *   as the podium; way/1204403186 (part, 21 levels): the tower, x
 *   -7.3…8.4, y ±32.6, with its core bump on the east side x 8.4…13.5,
 *   y -2.2…6.0; way/1204403187 and way/1204403188 (parts, 22 levels): the
 *   turrets at y 27.1…30.2 and -27.6…-24.5. The 4- and 8-level blocks
 *   east of it (way/1204403174, way/320272901, way/320272903) are
 *   separate buildings, not drawn.
 * - Identity: es.wikipedia "Fuerzas Armadas Revolucionarias de Cuba" (the
 *   MINFAR's seat is the Edificio Sierra Maestra on the plaza).
 * - Photos (Wikimedia Commons, all EVIDENCE):
 *   - Edificio del Ministerio de las Fuerzas Armadas Revolucionarias.jpg,
 *     Luis Alvaz, CC BY-SA 4.0
 *     https://commons.wikimedia.org/wiki/File:Edificio_del_Ministerio_de_las_Fuerzas_Armadas_Revolucionarias.jpg
 *   - Cuban ministry of defence.jpg, James Emery, CC BY 2.0
 *     https://commons.wikimedia.org/wiki/File:Cuban_ministry_of_defence.jpg
 *   - Plaza de la Revolución (La Havana, Cuba) 20250829 005.jpg and 007.jpg, Germanramos2, CC BY-SA 4.0
 *     (from the memorial: the symmetric bays, the top storey, turrets)
 *     https://commons.wikimedia.org/wiki/File:Plaza_de_la_Revoluci%C3%B3n_(La_Havana,_Cuba)_20250829_005.jpg
 *
 * Numbers (no published height found; estimated)
 * - The tower face is as tall as 0.96 of its 65 m width on both photos:
 *   podium 10 m (a recessed ground floor and two glazed storeys under a
 *   stone fascia), 19 storeys of 3.3 m to the main roof at 72.7 (21 OSM
 *   levels = 2 + 19), the recessed top storey to 76.5, turrets to 81.5.
 * - Long faces (aerial, symmetric): stone end piers 5 m, fin bays 9.8 m,
 *   stone pilasters 2.6 m, the central bay 29.9 m; fins every 1.2 m in
 *   reality, drawn every 1.65 m and a little wider (0.44 m), so the bays read
 *   cream as in the photos rather than dark, with a sun shelf
 *   every third storey. End faces plain stone (photos).
 *
 * Night: the glazing glows behind the fins.
 */
import { Part, writeGlb, type V3 } from './mesh'
import { finish, PALETTE, windowVariant } from './palette'
import { box, face, panel, proud, type XY } from './hav-plaza-kit'

const stone = new Part(), fin = new Part(), glass = new Part(), shade = new Part(), roof = new Part(), top = new Part()

const PX0 = -10.9, PX1 = 10.6, PY = 36.4, PH = 10
const TX0 = -7.3, TX1 = 8.4, TY = 32.6, ROOF = PH + 19 * 3.3, PENT = ROOF + 3.8, TUR = PENT + 5

// Podium: recessed dark ground floor, a glazed band, a stone fascia.
box(shade, PX0 + 1.5, PX1 - 1.5, -PY + 1.5, PY - 1.5, 0, 4, null)
box(glass, PX0, PX1, -PY, PY, 4, 8.8, null)
box(stone, PX0, PX1, -PY, PY, 8.8, PH, roof)
for (const y of [-PY + 0.6, PY - 0.6]) for (const x of [PX0 + 0.6, PX1 - 0.6]) box(stone, x - 0.5, x + 0.5, y - 0.5, y + 0.5, 0, 4, null) // corner columns
// Glazing bars on the podium band, every 4.5 m.
for (const [a, b] of [[[PX0, PY], [PX0, -PY]], [[PX1, -PY], [PX1, PY]]] as [XY, XY][]) {
  const f = face(a, b)
  for (let u = 4.5; u < f.L - 1; u += 4.5) panel(stone, f, u - 0.15, u + 0.15, 4, 8.8, 0.06)
}

// Tower: stone body, fin bays on the long faces.
box(stone, TX0, TX1, -TY, TY, PH, ROOF, roof)
box(stone, TX1, 13.5, -2.2, 6.0, PH, ROOF, roof) // core on the east
const bays: [number, number][] = [[5, 14.8], [17.4, 47.3], [49.9, 59.7]] // along the face, from its start, of 65.2 m
function finFace(a: XY, b: XY) {
  const f = face(a, b), k = f.L / 64.7
  for (const [u0r, u1r] of bays) {
    const u0 = u0r * k, u1 = u1r * k
    panel(glass, f, u0, u1, PH + 0.3, ROOF - 0.3, 0.04)
    const n = Math.round((u1 - u0) / 1.65)
    for (let i = 0; i <= n; i++) {
      const u = u0 + ((u1 - u0) * i) / n
      proud(fin, f, Math.max(u0, u - 0.22), Math.min(u1, u + 0.22), PH, ROOF, 0.75)
    }
    for (let s = 3; s < 19; s += 3) {
      const z = PH + s * 3.3
      proud(fin, f, u0, u1, z - 0.12, z + 0.12, 0.75)
    }
  }
}
finFace([TX0, TY], [TX0, -TY]) // west, the front
finFace([TX1, -TY], [TX1, TY]) // east

// Top storey, recessed, pale yellow with a window band; the two turrets.
box(top, TX0 + 1.4, TX1 - 1.4, -TY + 1.4, TY - 1.4, ROOF, PENT, roof)
for (const [a, b] of [[[TX0 + 1.4, TY - 1.4], [TX0 + 1.4, -TY + 1.4]], [[TX1 - 1.4, -TY + 1.4], [TX1 - 1.4, TY - 1.4]]] as [XY, XY][]) {
  const f = face(a, b)
  panel(glass, f, 2, f.L - 2, ROOF + 1.1, PENT - 0.8)
}
box(top, -2.6, 2.0, 27.1, 30.2, PENT, TUR, roof)
box(top, -2.4, 2.2, -27.6, -24.5, PENT, TUR, roof)
// A parapet lip round the main roof.
for (const [x0, x1, y0, y1] of [[TX0, TX1, TY - 0.4, TY], [TX0, TX1, -TY, -TY + 0.4], [TX0, TX0 + 0.4, -TY, TY], [TX1 - 0.4, TX1, -TY, TY]]) box(fin, x0, x1, y0, y1, ROOF, ROOF + 1.0, fin)

const parts = [
  { part: stone, material: finish('minfar-stone', 0xdcd6ca) },
  { part: fin, material: finish('minfar-fin', 0xece0bd) },
  { part: glass, material: windowVariant(2, 0x9c8a80) }, // the dark, reddish glazing behind the fins, pulled light
  { part: shade, material: finish('ground-shade', 0x6f6a64) },
  { part: roof, material: PALETTE.roof },
  { part: top, material: finish('minfar-top', 0xefe2b4) },
]
const triangles = parts.reduce((s, { part }) => s + part.triangles, 0)
if (triangles > 5000) throw new Error(`Triangle budget exceeded: ${triangles}`)
const glb = writeGlb('Ministerio de las Fuerzas Armadas Revolucionarias', parts, {
  license: 'CC0-1.0', frame: 'Y up, -Z north, +X east, metres; origin at the ground anchor',
  bearing: 18.7, osm: 'way/252175228', height: TUR,
})
if (glb.length > 256000) throw new Error(`File budget exceeded: ${glb.length}`)
const out = new URL('../models/hav-minfar.glb', import.meta.url).pathname
await Bun.write(out, glb)
console.log(`${out}: ${triangles} triangles, ${glb.length} bytes (${(glb.length / 1024).toFixed(1)} KiB)`)
for (const { part, material } of parts) console.log(`  ${material.name}: ${part.triangles}`)
void ([] as V3[])
