/**
 * Aula Magna, Universidad de La Habana — procedural, CC0-1.0, no textures.
 * A PLAIN PLACEHOLDER: no licensed exterior photo was found.
 * bun generators/hav-aula-magna.ts
 *
 * Map frame: x east, y north, z up, metres; bearing 140°, the outline's
 * axis. Anchor at the area centroid of OSM way/141711541: -82.3826969,
 * 23.1357353.
 *
 * Evidence
 * - OSM (measured): way/141711541 (building=university, 2 levels, "Aula
 *   Magna"), 18.2 × 29.4 m.
 * - Photos (Wikimedia Commons): the hall's interior only (Demontaud, public
 *   domain, https://commons.wikimedia.org/wiki/File:Aula_Magna_UH.JPG;
 *   Susanne Bollinger, CC BY-SA 4.0,
 *   https://commons.wikimedia.org/wiki/File:SB018_Universidad_Havana_4.JPG,
 *   showing tall round-headed clerestory windows), and the fluted pilasters
 *   by its door (Susanne Bollinger, CC BY-SA 4.0,
 *   https://commons.wikimedia.org/wiki/File:SB017_Universidad_Havana_3.JPG).
 *   Also the interior, akasenn, CC BY-SA 3.0,
 *   https://commons.wikimedia.org/wiki/File:Aula_magna_de_UH.JPG, with
 *   the semicircular clerestory windows high in the hall.
 *   Licensed exterior photos: none found on Commons or Openverse (only
 *   look-only NC photos of events inside).
 *
 * Colour: the fluted wall by the door (SB017) is a warm peach stone,
 * pulled to the palette's lightness; pilasters a paler shade of it.
 *
 * Doubt: no exterior photo; the massing, roof, window rows and the door's
 * side are estimates from the OSM outline and the interior photos.
 *
 * Numbers (estimated): a single tall hall, walls to 14 m (two OSM levels of
 * a double-height hall), cornice band, low hipped roof to 16; fluted
 * pilasters between bays; round-headed windows, one per bay, 7.5–12.5 m
 * (interior photo); the entrance on the short end toward the Plaza Cadenas
 * (which end is a guess).
 */
import { Part, writeGlb, type V3 } from './mesh'
import { finish, PALETTE } from './palette'

const stone = new Part(), trim = new Part(), win = new Part(), roof = new Part(), door = new Part()
function tri(p: Part, a: V3, b: V3, c: V3) { p.tri(a, b, c) }
function quad(p: Part, a: V3, b: V3, c: V3, d: V3) { tri(p, a, b, c); tri(p, a, c, d) }
function box(p: Part, x0: number, x1: number, y0: number, y1: number, z0: number, z1: number, top = true) {
  quad(p, [x0, y0, z0], [x1, y0, z0], [x1, y0, z1], [x0, y0, z1])
  quad(p, [x1, y0, z0], [x1, y1, z0], [x1, y1, z1], [x1, y0, z1])
  quad(p, [x1, y1, z0], [x0, y1, z0], [x0, y1, z1], [x1, y1, z1])
  quad(p, [x0, y1, z0], [x0, y0, z0], [x0, y0, z1], [x0, y1, z1])
  if (top) quad(p, [x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1])
}
type Face = { o: [number, number]; t: [number, number]; L: number }
const at = (f: Face, u: number, off: number, z: number): V3 => [f.o[0] + f.t[0] * u + f.t[1] * off, f.o[1] + f.t[1] * u - f.t[0] * off, z]
function arch(p: Part, f: Face, u: number, w: number, z0: number, z1: number, off = 0.05) {
  const r = w / 2, sp = z1 - r
  quad(p, at(f, u - r, off, z0), at(f, u + r, off, z0), at(f, u + r, off, sp), at(f, u - r, off, sp))
  for (let k = 0; k < 8; k++) {
    const a0 = (k * Math.PI) / 8, a1 = ((k + 1) * Math.PI) / 8
    tri(p, at(f, u, off, sp), at(f, u + r * Math.cos(a0), off, sp + r * Math.sin(a0)), at(f, u + r * Math.cos(a1), off, sp + r * Math.sin(a1)))
  }
}

const X = 9.0, Y = 14.7, H = 14, R = 16
box(stone, -X, X, -Y, Y, 0, H, false)
box(trim, -X - 0.4, X + 0.4, -Y - 0.4, Y + 0.4, H - 1.2, H, false)
box(trim, -X - 0.2, X + 0.2, -Y - 0.2, Y + 0.2, 0, 1.0, false)
// Low hipped roof.
quad(roof, [-X - 0.4, -Y - 0.4, H], [X + 0.4, -Y - 0.4, H], [0, -Y + X, R], [0, -Y + X, R])
quad(roof, [X + 0.4, -Y - 0.4, H], [X + 0.4, Y + 0.4, H], [0, Y - X, R], [0, -Y + X, R])
quad(roof, [X + 0.4, Y + 0.4, H], [-X - 0.4, Y + 0.4, H], [0, Y - X, R], [0, Y - X, R])
quad(roof, [-X - 0.4, Y + 0.4, H], [-X - 0.4, -Y - 0.4, H], [0, -Y + X, R], [0, Y - X, R])
const faces: Face[] = [
  { o: [-X, -Y], t: [1, 0], L: 2 * X }, { o: [X, -Y], t: [0, 1], L: 2 * Y },
  { o: [X, Y], t: [-1, 0], L: 2 * X }, { o: [-X, Y], t: [0, -1], L: 2 * Y },
]
faces.forEach((f, i) => {
  const n = Math.round(f.L / 4.9), bw = f.L / n
  for (let k = 0; k <= n; k++) {
    // Fluted pilasters, drawn plain.
    const u = k * bw, a = at(f, Math.max(0, u - 0.45), 0, 0), b = at(f, Math.min(f.L, u + 0.45), 0.35, 0)
    box(trim, Math.min(a[0], b[0]), Math.max(a[0], b[0]), Math.min(a[1], b[1]), Math.max(a[1], b[1]), 1.0, H - 1.2, false)
  }
  for (let k = 0; k < n; k++) {
    const u = (k + 0.5) * bw
    if (i === 0 && k === Math.floor(n / 2)) { arch(trim, f, u, 3.4, 1.0, 6.6); arch(door, f, u, 2.6, 1.0, 6.0, 0.08) }
    else arch(win, f, u, 1.4, 2.4, 5.2)
    arch(win, f, u, 2.0, 7.5, 12.5)
  }
})

const flood = (_p: V3, n: V3): number => (n[2] > 0.7 ? 0.2 : 1)
const parts = [
  { part: stone, material: { ...finish('aula-peach', 0xe9cdb6), floodlight: flood } },
  { part: trim, material: { ...finish('aula-pilaster', 0xf2ddca), floodlight: flood } },
  { part: win, material: PALETTE.window },
  { part: roof, material: PALETTE.roof },
  { part: door, material: finish('door-oak', 0x7d5d48) },
]
const triangles = parts.reduce((s, { part }) => s + part.triangles, 0)
const glb = writeGlb('Aula Magna', parts, {
  license: 'CC0-1.0', frame: 'Y up, -Z north, +X east, metres; origin at the ground anchor',
  bearing: 140, osm: 'way/141711541', height: R,
})
const out = new URL('../models/hav-aula-magna.glb', import.meta.url).pathname
await Bun.write(out, glb)
console.log(`${out}: ${triangles} triangles, ${glb.length} bytes (${(glb.length / 1024).toFixed(1)} KiB)`)
