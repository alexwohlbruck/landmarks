/**
 * Universidad de La Habana: the Escalinata, the Alma Mater and the
 * Rectorado — procedural, CC0-1.0, no textures.
 * bun generators/hav-universidad-escalinata.ts
 *
 * Map frame: x east, y north, z up, metres; bearing 46°, the Rectorado's
 * axis. Anchor at the area centroid of OSM way/346668759 (Rectorado):
 * -82.3818067, 23.1365496. The model's +y (46°) runs from the Rectorado's
 * portico down the Escalinata toward Calle San Lázaro.
 *
 * Evidence
 * - OSM (measured): Rectorado way/346668759 (building=university, 5
 *   levels): body x -27.9…27.3, y -7.3…7.9, front portico x -9.1…8.4 to
 *   y 11.8, rear block to y -12.4. Escalinata: area way/420149990
 *   (highway=pedestrian) x -15.2…10.6, y 17.3…105.8 and steps
 *   way/141711549; Alma Mater node/2933418033 at (-1.4, 25.6).
 * - Published: 88 steps (Wikipedia, "Universidad de La Habana"); Alma
 *   Mater by Mario Korbel, bronze, 1919; Rectorado 1937, neoclassical.
 * - Photos (Wikimedia Commons; looked at, not traced):
 *   portico and Alma Mater, Roryjm0, CC BY-SA 4.0,
 *     https://commons.wikimedia.org/wiki/File:Universidad_de_La_Habana.jpg;
 *   the top of the stair, Knomrm, CC BY-SA 4.0,
 *     https://commons.wikimedia.org/wiki/File:Entrada_Universidad_de_la_Habana.jpg;
 *   down the stair's axis, Pedro Urra, CC BY 2.0,
 *     https://commons.wikimedia.org/wiki/File:Habanacocotaxineptunodesdeuh.JPG;
 *   portico front, akasenn, public domain,
 *     https://commons.wikimedia.org/wiki/File:Universidad_de_la_habana_fachada.JPG.
 *
 * Numbers
 * - Stair rise 13.2 m: 88 steps at about 0.15 m (estimated riser),
 *   in three flights with two landings over OSM's 88.5 m run.
 * - Rectorado: body 14 m over its terrace,
 *   portico columns 13.2–25.8 (1.3 m diameter, measured
 *   against the 17.5 m portico width), entablature to 29, pediment to 33.6,
 *   above the wings' 27.2 m parapet; six columns across the front, a
 *   second row of six behind.
 * - Alma Mater: granite pedestal 2.6 m, seated bronze figure 3.4 m.
 *
 * Doubt (terrain): Mapterhorn serves z12 here and shows the hill as flat
 * (about 1 m across the footprint), where the stair really climbs about
 * 13 m. The model is built true to the photos, with the hill as a stone
 * mass under the terrace and Rectorado; on the coarse terrain the
 * Rectorado will stand on that mass. See the report.
 *
 * Night: the portico and stair are floodlit (`_FLOODLIGHT`).
 */
import { Part, writeGlb, type V3 } from './mesh'
import { finish, PALETTE } from './palette'

const stone = new Part(), trim = new Part(), win = new Part(), roof = new Part(), bronze = new Part(), shade = new Part()

function tri(p: Part, a: V3, b: V3, c: V3) { p.tri(a, b, c) }
function quad(p: Part, a: V3, b: V3, c: V3, d: V3) { tri(p, a, b, c); tri(p, a, c, d) }
function box(p: Part, x0: number, x1: number, y0: number, y1: number, z0: number, z1: number, top: Part | null = p) {
  quad(p, [x0, y0, z0], [x1, y0, z0], [x1, y0, z1], [x0, y0, z1])
  quad(p, [x1, y0, z0], [x1, y1, z0], [x1, y1, z1], [x1, y0, z1])
  quad(p, [x1, y1, z0], [x0, y1, z0], [x0, y1, z1], [x1, y1, z1])
  quad(p, [x0, y1, z0], [x0, y0, z0], [x0, y0, z1], [x0, y1, z1])
  if (top) quad(top, [x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1])
}
function column(c: [number, number], z0: number, z1: number, r: number) {
  for (let k = 0; k < 8; k++) {
    const a0 = (k * Math.PI) / 4, a1 = ((k + 1) * Math.PI) / 4
    const n0: V3 = [Math.cos(a0), Math.sin(a0), 0], n1: V3 = [Math.cos(a1), Math.sin(a1), 0]
    trim.tri([c[0] + r * n0[0], c[1] + r * n0[1], z0], [c[0] + r * n1[0], c[1] + r * n1[1], z0], [c[0] + r * 0.88 * n1[0], c[1] + r * 0.88 * n1[1], z1], undefined, undefined, undefined, [n0, n1, n1])
    trim.tri([c[0] + r * n0[0], c[1] + r * n0[1], z0], [c[0] + r * 0.88 * n1[0], c[1] + r * 0.88 * n1[1], z1], [c[0] + r * 0.88 * n0[0], c[1] + r * 0.88 * n0[1], z1], undefined, undefined, undefined, [n0, n1, n0])
  }
}

const TOP = 13.2 // the hilltop: terrace, Rectorado floor

// ---------------------------------------------------------------------------
// The Escalinata: three flights down the hill, two landings, between broad
// stone cheek walls; the hill under the terrace as a stone mass.
{
  const X0 = -15.2, X1 = 10.6, Y0 = 17.3, Y1 = 105.8
  const flights: [number, number, number, number][] = [[Y0 + 12, 42, TOP, 9.0], [48, 72, 9.0, 4.6], [78, Y1, 4.6, 0]] // [y start, y end, z top, z bottom]
  // Top terrace in front of the portico, and the landings.
  const flats: [number, number, number][] = [[Y0 - 5.5, Y0 + 12, TOP], [42, 48, 9.0], [72, 78, 4.6]]
  for (const [ya, yb, z] of flats) quad(stone, [X0 + 1.4, ya, z], [X1 - 1.4, ya, z], [X1 - 1.4, yb, z], [X0 + 1.4, yb, z])
  for (const [ya, yb, z0, z1] of flights) {
    const n = 8
    for (let k = 0; k < n; k++) {
      const y0 = ya + ((yb - ya) * k) / n, y1 = ya + ((yb - ya) * (k + 1)) / n
      const za = z0 - ((z0 - z1) * k) / n, zb = z0 - ((z0 - z1) * (k + 1)) / n
      quad(stone, [X0 + 1.4, y0, za], [X1 - 1.4, y0, za], [X1 - 1.4, y1, za], [X0 + 1.4, y1, za]) // tread
      quad(trim, [X0 + 1.4, y1, za], [X1 - 1.4, y1, za], [X1 - 1.4, y1, zb], [X0 + 1.4, y1, zb]) // riser, facing down the hill
    }
  }
  // Cheek walls, stepping down with the flights, 1 m above the treads.
  const profile: [number, number][] = [[Y0 - 5.5, TOP], [Y0 + 12, TOP], [42, 9.0], [48, 9.0], [72, 4.6], [78, 4.6], [Y1, 0]]
  for (const [xa, xb] of [[X0, X0 + 1.4], [X1 - 1.4, X1]]) {
    for (let i = 0; i < profile.length - 1; i++) {
      const [ya, za] = profile[i], [yb, zb] = profile[i + 1]
      quad(trim, [xa, ya, za + 1], [xb, ya, za + 1], [xb, yb, zb + 1], [xa, yb, zb + 1]) // coping
      quad(stone, [xa, ya, 0], [xa, yb, 0], [xa, yb, zb + 1], [xa, ya, za + 1]) // outer face
      quad(stone, [xb, yb, 0], [xb, ya, 0], [xb, ya, za + 1], [xb, yb, zb + 1])
    }
    quad(stone, [xa, Y1, 0], [xb, Y1, 0], [xb, Y1, 1], [xa, Y1, 1])
  }
  // The hill mass's front under the terrace (the terrace edge beside the stair is the cheek walls).
  quad(stone, [X0, Y0 - 5.5, 0], [X0, Y0 - 5.5, TOP + 1], [X1, Y0 - 5.5, TOP + 1], [X1, Y0 - 5.5, 0])
  // Alma Mater: pedestal and seated figure with outstretched arms, facing down the stair.
  const [ax, ay] = [-1.4, 25.6]
  box(stone, ax - 1.6, ax + 1.6, ay - 1.6, ay + 1.6, TOP - 2, TOP + 2.6, trim)
  const z = TOP + 2.6
  box(bronze, ax - 0.9, ax + 0.9, ay - 0.9, ay + 0.5, z, z + 1.3) // seat and lap
  box(bronze, ax - 0.8, ax + 0.8, ay - 0.2, ay + 1.3, z, z + 1.0) // knees and robe
  box(bronze, ax - 0.6, ax + 0.6, ay - 0.8, ay + 0.2, z + 1.3, z + 2.9) // torso
  box(bronze, ax - 1.9, ax + 1.9, ay - 0.2, ay + 0.3, z + 2.2, z + 2.6) // outstretched arms
  box(bronze, ax - 0.32, ax + 0.32, ay - 0.6, ay, z + 2.9, z + 3.5) // head
}

// ---------------------------------------------------------------------------
// The Rectorado: wings with grouped windows, the deep portico of eight
// columns under the pediment, on the hill mass.
{
  const ZF = TOP, H = TOP + 14, BX0 = -27.9, BX1 = 27.3, BY0 = -7.3, BY1 = 7.9
  box(stone, BX0, BX1, BY0, BY1, 0, H, null)
  box(stone, -8.4, 8.5, -12.3, BY0, 0, H, roof) // rear block
  quad(roof, [BX0, BY0, H], [BX1, BY0, H], [BX1, BY1, H], [BX0, BY1, H])
  // Cornice band and plinth line.
  for (const [z0, z1, out] of [[H - 1.6, H - 0.8, 0.5], [ZF - 0.3, ZF + 0.6, 0.3]] as [number, number, number][]) box(trim, BX0 - out, BX1 + out, BY0 - out, BY1 + out, z0, z1, null)
  // Windows: tall panels, two storeys each, along the front and back.
  for (const y of [BY1 + 0.05, BY0 - 0.05]) for (let x = BX0 + 2.5; x < BX1 - 1.5; x += 4.2) {
    if (y > 0 && x > -10.5 && x < 9.5) continue
    const yy = y
    const P = (u: number, z: number): V3 => [x + u, yy, z]
    const f = y > 0 ? 1 : -1
    if (f < 0) quad(win, P(-0.9, ZF + 1.6), P(0.9, ZF + 1.6), P(0.9, ZF + 10.6), P(-0.9, ZF + 10.6))
    else quad(win, P(0.9, ZF + 1.6), P(-0.9, ZF + 1.6), P(-0.9, ZF + 10.6), P(0.9, ZF + 10.6))
  }
  const PX0 = -9.1, PX1 = 8.4, PY = 11.8
  // Portico: a deep hexastyle front of six bold columns (1.3 m diameter)
  // with a second row behind, a full entablature carrying the
  // UNIVERSIDAD DE LA HABANA frieze (drawn as a plain band), and the tall
  // pediment rising clearly above the wings' parapet.
  const colTop = ZF + 12.6, entTop = ZF + 15.8, ped = ZF + 20.4
  quad(shade, [PX0 + 0.6, BY1 + 0.02, ZF], [PX1 - 0.6, BY1 + 0.02, ZF], [PX1 - 0.6, BY1 + 0.02, colTop], [PX0 + 0.6, BY1 + 0.02, colTop])
  box(stone, PX0, PX1, BY1, PY, 0, ZF, stone) // portico floor on the hill
  for (const y of [PY - 0.9, PY - 3.2]) for (let k = 0; k < 6; k++) column([PX0 + 0.9 + ((PX1 - PX0 - 1.8) * (k + 0.5)) / 6, y], ZF, colTop, 0.66)
  quad(trim, [PX1, BY1, colTop], [PX0, BY1, colTop], [PX0, PY, colTop], [PX1, PY, colTop]) // soffit, facing down
  box(trim, PX0 - 0.3, PX1 + 0.3, BY1, PY + 0.3, colTop, entTop)
  // The frieze band, a little recessed look: a slightly darker strip.
  quad(shade, [PX0 + 0.6, PY + 0.32, colTop + 1.2], [PX1 - 0.6, PY + 0.32, colTop + 1.2], [PX1 - 0.6, PY + 0.32, colTop + 1.5], [PX0 + 0.6, PY + 0.32, colTop + 1.5])
  // Pediment and its roof.
  const mx = (PX0 + PX1) / 2, yF = PY + 0.3
  tri(trim, [PX0 - 0.3, yF, entTop], [PX1 + 0.3, yF, entTop], [mx, yF, ped])
  quad(roof, [PX1 + 0.3, yF, entTop], [PX1 + 0.3, BY0, entTop], [mx, BY0, ped], [mx, yF, ped])
  quad(roof, [PX0 - 0.3, BY0, entTop], [PX0 - 0.3, yF, entTop], [mx, yF, ped], [mx, BY0, ped])
  tri(stone, [PX1 + 0.3, BY0, entTop], [PX0 - 0.3, BY0, entTop], [mx, BY0, ped])
  // Basement windows in the podium under the wings, beside the stair.
  for (let x = BX0 + 2.5; x < BX1 - 1.5; x += 4.2) {
    if (x > -16.5 && x < 12) continue
    quad(win, [x + 0.7, BY1 + 0.05, ZF - 4.2], [x - 0.7, BY1 + 0.05, ZF - 4.2], [x - 0.7, BY1 + 0.05, ZF - 1.6], [x + 0.7, BY1 + 0.05, ZF - 1.6])
  }
  // Steps up from the terrace to the portico floor are level here: the
  // terrace is at the floor's height.
}

const flood = (_p: V3, n: V3): number => (n[2] > 0.7 ? 0.25 : 1)
const parts = [
  { part: stone, material: { ...finish('uh-stone', 0xf1e9d8), floodlight: flood } },
  { part: trim, material: { ...finish('uh-trim', 0xfbf4e7), floodlight: flood } },
  { part: win, material: PALETTE.window },
  { part: roof, material: PALETTE.roof },
  { part: bronze, material: finish('bronze', 0x5a5a50) },
  { part: shade, material: finish('portico-shade', 0x9c9586) },
]
const triangles = parts.reduce((s, { part }) => s + part.triangles, 0)
if (triangles > 5000) throw new Error(`Triangle budget exceeded: ${triangles}`)
const glb = writeGlb('Universidad de La Habana: Escalinata and Rectorado', parts, {
  license: 'CC0-1.0', frame: 'Y up, -Z north, +X east, metres; origin at the ground anchor',
  bearing: 46, osm: 'way/346668759', height: TOP + 17.8,
})
if (glb.length > 256000) throw new Error(`File budget exceeded: ${glb.length}`)
const out = new URL('../models/hav-universidad-escalinata.glb', import.meta.url).pathname
await Bun.write(out, glb)
console.log(`${out}: ${triangles} triangles, ${glb.length} bytes (${(glb.length / 1024).toFixed(1)} KiB)`)
for (const { part, material } of parts) console.log(`  ${material.name}: ${part.triangles}`)
