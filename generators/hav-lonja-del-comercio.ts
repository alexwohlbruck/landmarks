/**
 * Lonja del Comercio, Havana — procedural, CC0-1.0, no textures.
 * bun generators/hav-lonja-del-comercio.ts
 *
 * Map frame: x east, y north, z up, metres; built in the building's turned
 * frame. Anchor at the area centroid of OSM way/31745082 (-82.3485280,
 * 23.1381282); bearing 27°, the outline's axis. The model's -y is the main
 * front on the Plaza de San Francisco (facing 207°), with the arcaded
 * central pavilion, the clock and the pediment.
 *
 * Evidence
 * - OSM (measured): outline way/31745082 (building=office, 7 levels):
 *   main block x ±23.3, y -22.4…24.1; front pavilion x ±9.2 to y -31.1;
 *   back pavilion x ±9.4 to y 28.7. Roof part way/1411925641 at the centre
 *   (x -7.5…6.4, y -6.5…7.3): the dome.
 * - Published: built 1907–1909 (architect Tomás Mur), the Produce Exchange;
 *   a dome crowned by a bronze statue of Mercury; restored 1990s
 *   (Wikipedia, "Lonja del Comercio de La Habana").
 * - Photos (Wikimedia Commons; looked at, measured on the frontal old
 *   photo, not traced):
 *   front from the plaza, Tacorontey, CC BY-SA 4.0,
 *     https://commons.wikimedia.org/wiki/File:Lonja_del_comercio,_La_Habana.jpg;
 *   east side from Avenida del Puerto, Tacorontey, CC BY-SA 4.0,
 *     https://commons.wikimedia.org/wiki/File:Lonja_del_Comercio_de_La_Habana_vista_desde_la_Avenida_del_Puerto.jpg;
 *   side front, Haydn Blackey, CC BY-SA 2.0,
 *     https://commons.wikimedia.org/wiki/File:Lonja_del_Comercio_de_La_Habana.jpg;
 *   front, visentico (Flickr), CC BY-SA 2.0, https://commons.wikimedia.org/wiki/File:Lonja_del_comercio.jpg;
 *   Mercury on the dome, Yerandy1990, CC BY-SA 3.0,
 *     https://commons.wikimedia.org/wiki/File:Mercurio_de_la_Lonja_del_Comercio.JPG;
 *   front, early 20th century, unknown, public domain,
 *     https://commons.wikimedia.org/wiki/File:Lonja_del_Comercio_building,_Havana,_Cuba.jpg
 *     (frontal; scaled to OSM's 18.4 m pavilion, 14.6 px/m).
 *
 * Numbers (measured on the frontal photo at 14.6 px/m)
 * - Pavilion: arcade of three arches 3.6 × 7.7 m on 4.9 m centres, belt
 *   at 9; giant order 9.6–18.8 with a tall round-headed window per bay;
 *   main cornice 19.3; a row of small arched windows 19.9–22; cornice 23.4;
 *   attic storey with the clock to 27.7; pediment to 29.7.
 * - Wings: main cornice 17.9, top storey to 26.0, bays about 3.6 m.
 * - Dome: a low saucer about 9.4 m across behind the pediment, to 29.8; the
 *   ball and Mercury to 35 (statue about 3.8 m, estimated from the photo).
 * - Estimated: the back (north) pavilion is drawn at the wings' height with
 *   the same arcade and order, no pediment (no licensed photo of it was
 *   found); the side and back facades repeat the front wings' bays.
 *
 * Doubts: the roof between the parapets (flat, grey) and the dome's colour
 * (pale, as in the old photo) are not in any recent licensed photo.
 * Terrain: Mapterhorn z12 only; see the report.
 *
 * Night: floodlit stone (`_FLOODLIGHT` on stone and trim); windows glow.
 */
import { Part, writeGlb, type V3 } from './mesh'
import { finish, PALETTE } from './palette'

type XY = [number, number]
const stone = new Part(), trim = new Part(), roof = new Part(), win = new Part(), bronze = new Part(), shade = new Part()

function tri(p: Part, a: V3, b: V3, c: V3, n?: V3[]) { p.tri(a, b, c, undefined, undefined, undefined, n) }
function quad(p: Part, a: V3, b: V3, c: V3, d: V3) { tri(p, a, b, c); tri(p, a, c, d) }
function box(p: Part, x0: number, x1: number, y0: number, y1: number, z0: number, z1: number, top: Part | null = p) {
  quad(p, [x0, y0, z0], [x1, y0, z0], [x1, y0, z1], [x0, y0, z1])
  quad(p, [x1, y0, z0], [x1, y1, z0], [x1, y1, z1], [x1, y0, z1])
  quad(p, [x1, y1, z0], [x0, y1, z0], [x0, y1, z1], [x1, y1, z1])
  quad(p, [x0, y1, z0], [x0, y0, z0], [x0, y0, z1], [x0, y1, z1])
  if (top) quad(top, [x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1])
}
/** A vertical face: origin o (its left end seen from outside), along t, length L. */
type Face = { o: XY; t: XY; L: number }
const nrm = (f: Face): XY => [f.t[1], -f.t[0]] // outward
const at = (f: Face, u: number, off: number, z: number): V3 => {
  const n = nrm(f)
  return [f.o[0] + f.t[0] * u + n[0] * off, f.o[1] + f.t[1] * u + n[1] * off, z]
}
function panel(p: Part, f: Face, u: number, w: number, z0: number, z1: number, arch = false, off = 0.05) {
  const r = w / 2, sp = arch ? z1 - r : z1
  quad(p, at(f, u - r, off, z0), at(f, u + r, off, z0), at(f, u + r, off, sp), at(f, u - r, off, sp))
  if (arch) for (let k = 0; k < 8; k++) {
    const a0 = (k * Math.PI) / 8, a1 = ((k + 1) * Math.PI) / 8
    tri(p, at(f, u, off, sp), at(f, u + r * Math.cos(a0), off, sp + r * Math.sin(a0)), at(f, u + r * Math.cos(a1), off, sp + r * Math.sin(a1)))
  }
}
/** A moulded band along a face from u0 to u1: proud by `out`, z0..z1, bevelled underside. */
function band(p: Part, f: Face, u0: number, u1: number, z0: number, z1: number, out: number) {
  const zm = z0 + (z1 - z0) * 0.4
  quad(p, at(f, u0, 0, z0), at(f, u1, 0, z0), at(f, u1, out, zm), at(f, u0, out, zm))
  quad(p, at(f, u0, out, zm), at(f, u1, out, zm), at(f, u1, out, z1), at(f, u0, out, z1))
  quad(p, at(f, u0, out, z1), at(f, u1, out, z1), at(f, u1, 0, z1), at(f, u0, 0, z1))
  // End caps.
  for (const [u, s] of [[u0, -1], [u1, 1]] as [number, number][]) {
    const a = at(f, u, 0, z0), b = at(f, u, out, zm), c = at(f, u, out, z1), d = at(f, u, 0, z1)
    if (s > 0) { tri(p, a, b, c); tri(p, a, c, d) } else { tri(p, a, c, b); tri(p, a, d, c) }
  }
}
const bays = (L: number, pitch: number, margin: number) => {
  const n = Math.max(1, Math.round((L - 2 * margin) / pitch))
  return Array.from({ length: n }, (_, k) => margin + ((L - 2 * margin) * (k + 0.5)) / n)
}

// ---------------------------------------------------------------------------
// Massing (OSM plan, mirrored about x = 0).

const MX = 23.3, MY0 = -22.4, MY1 = 24.1, WH = 26.0 // main block
const PX = 9.2, PY0 = -31.1, PH = 27.7 // front pavilion
const BX = 9.4, BY1 = 28.7 // back pavilion
box(stone, -MX, MX, MY0, MY1, 0, WH, null)
box(stone, -PX, PX, PY0, MY0 + 0.01, 0, PH, null)
box(stone, -BX, BX, MY1 - 0.01, BY1, 0, WH, null)
// Roofs: flat behind a low parapet; the front pavilion's attic roof.
quad(roof, [-MX + 0.6, MY0 + 0.6, WH - 0.4], [MX - 0.6, MY0 + 0.6, WH - 0.4], [MX - 0.6, MY1 - 0.6, WH - 0.4], [-MX + 0.6, MY1 - 0.6, WH - 0.4])
quad(roof, [-BX + 0.6, MY1 - 0.6, WH - 0.4], [BX - 0.6, MY1 - 0.6, WH - 0.4], [BX - 0.6, BY1 - 0.6, WH - 0.4], [-BX + 0.6, BY1 - 0.6, WH - 0.4])
quad(roof, [-PX, PY0, PH], [PX, PY0, PH], [PX, MY0, PH], [-PX, MY0, PH])
// Parapet inner faces (the strip between the wall top and the sunk roof).
for (const [x0, x1, y0, y1] of [[-MX + 0.6, MX - 0.6, MY0 + 0.6, MY1 - 0.6]] as [number, number, number, number][]) {
  quad(stone, [x1, y0, WH], [x0, y0, WH], [x0, y0, WH - 0.4], [x1, y0, WH - 0.4])
  quad(stone, [x0, y1, WH], [x1, y1, WH], [x1, y1, WH - 0.4], [x0, y1, WH - 0.4])
  quad(stone, [x0, y0, WH], [x0, y1, WH], [x0, y1, WH - 0.4], [x0, y0, WH - 0.4])
  quad(stone, [x1, y1, WH], [x1, y0, WH], [x1, y0, WH - 0.4], [x1, y1, WH - 0.4])
  quad(stone, [-MX, MY0, WH], [MX, MY0, WH], [x1, y0, WH], [x0, y0, WH])
  quad(stone, [MX, MY1, WH], [-MX, MY1, WH], [x0, y1, WH], [x1, y1, WH])
  quad(stone, [-MX, MY1, WH], [-MX, MY0, WH], [x0, y0, WH], [x0, y1, WH])
  quad(stone, [MX, MY0, WH], [MX, MY1, WH], [x1, y1, WH], [x1, y0, WH])
}

// ---------------------------------------------------------------------------
// Wing facades: rusticated ground storey with arched windows, belt, two
// storeys grouped in one tall window per bay, main cornice, a storey of
// small arched windows, the top storey, top cornice.

function wingFace(f: Face, u0: number, u1: number) {
  band(trim, f, u0 - 0.3, u1 + 0.3, 8.6, 9.2, 0.35)
  band(trim, f, u0 - 0.7, u1 + 0.7, 17.3, 17.9, 0.7)
  band(trim, f, u0 - 0.3, u1 + 0.3, 22.6, 23.0, 0.3)
  band(trim, f, u0 - 0.5, u1 + 0.5, 25.4, 26.0, 0.5)
  for (const u of bays(u1 - u0, 3.6, 1.2).map((b) => b + u0)) {
    panel(win, f, u, 1.7, 2.0, 7.2, true)
    panel(trim, f, u, 2.1, 9.8, 16.9, false, 0.03) // stone frame grouping the two storeys
    panel(win, f, u, 1.6, 10.2, 16.2)
    panel(trim, f, u, 2.4, 16.2, 16.6, false, 0.1) // the hood over the upper window
    panel(win, f, u, 1.1, 18.8, 21.6, true)
    panel(win, f, u, 1.2, 23.6, 25.0)
  }
}
const F = (o: XY, t: XY, L: number): Face => ({ o, t, L })
// Front wings, either side of the pavilion.
wingFace(F([-MX, MY0], [1, 0], MX - PX), 0, MX - PX)
wingFace(F([PX, MY0], [1, 0], MX - PX), 0, MX - PX)
// Sides (east to the harbour, west to Oficios).
wingFace(F([MX, MY0], [0, 1], MY1 - MY0), 0, MY1 - MY0)
wingFace(F([-MX, MY1], [0, -1], MY1 - MY0), 0, MY1 - MY0)
// Back wings and back pavilion faces.
wingFace(F([MX, MY1], [-1, 0], MX - BX), 0, MX - BX)
wingFace(F([-BX, MY1], [-1, 0], MX - BX), 0, MX - BX)
wingFace(F([BX, BY1], [-1, 0], 2 * BX), 0, 2 * BX)
wingFace(F([BX, MY1], [0, 1], BY1 - MY1), 0, BY1 - MY1)
wingFace(F([-BX, BY1], [0, -1], BY1 - MY1), 0, BY1 - MY1)

// ---------------------------------------------------------------------------
// The front pavilion: the three-arch arcade, the giant order with a tall
// round-headed window per bay, the small arched windows over the cornice,
// the attic storey with the clock, and the pediment.

{
  const f = F([-PX, PY0], [1, 0], 2 * PX), mid = PX
  band(trim, f, -0.3, 2 * PX + 0.3, 9.0, 9.6, 0.4)
  band(trim, f, -0.8, 2 * PX + 0.8, 18.7, 19.3, 0.8)
  band(trim, f, -0.4, 2 * PX + 0.4, 22.9, 23.4, 0.4)
  band(trim, f, -0.6, 2 * PX + 0.6, 27.1, 27.7, 0.5)
  for (const k of [-1, 0, 1]) {
    const u = mid + k * 4.9
    panel(trim, f, u, 4.4, 0, 8.3, true, 0.03) // arch surround
    panel(shade, f, u, 3.6, 0, 7.7, true) // the open arcade
    panel(win, f, u, 2.6, 10.4, 16.8, true)
    for (const d of [-1.1, 0, 1.1]) panel(win, f, u + d, 0.75, 19.9, 22.0, true)
  }
  // Giant pilasters between and beside the bays.
  for (const u of [0.9, mid - 2.45, mid + 2.45, 2 * PX - 0.9]) {
    const a = at(f, u - 0.45, 0, 9.6), b = at(f, u + 0.45, 0, 9.6)
    box(trim, Math.min(a[0], b[0]), Math.max(a[0], b[0]), PY0 - 0.45, PY0, 9.6, 18.7, null)
  }
  // Attic: two windows a side, the clock in the middle.
  for (const u of [mid - 6.2, mid - 4.4, mid + 4.4, mid + 6.2]) panel(win, f, u, 1.0, 24.1, 26.3)
  const clock: V3[] = Array.from({ length: 12 }, (_, k) => at(f, mid + 1.15 * Math.cos((k * Math.PI) / 6), 0.12, 25.3 + 1.15 * Math.sin((k * Math.PI) / 6)))
  for (let k = 1; k < 11; k++) tri(trim, clock[0], clock[k], clock[k + 1])
  // Pediment: a shallow triangle with a raking cornice.
  const y0 = PY0 + 0.2, y1 = PY0 + 2.2, base = PH, apex = 29.7, hw = 7.2
  quad(stone, [-hw, y0, base], [hw, y0, base], [0, y0, apex], [0, y0, apex])
  tri(trim, [-hw - 0.4, y0 - 0.15, base - 0.05], [-hw, y0 - 0.15, base - 0.05], [0, y0 - 0.15, apex + 0.3])
  tri(trim, [hw, y0 - 0.15, base - 0.05], [hw + 0.4, y0 - 0.15, base - 0.05], [0, y0 - 0.15, apex + 0.3])
  quad(roof, [hw + 0.4, y0 - 0.15, base], [hw, y1, base], [0, y1, apex + 0.3], [0, y0 - 0.15, apex + 0.3])
  quad(roof, [-hw, y1, base], [-hw - 0.4, y0 - 0.15, base], [0, y0 - 0.15, apex + 0.3], [0, y1, apex + 0.3])
  // Side faces of the pavilion: one window column per storey.
  for (const sf of [F([PX, PY0], [0, 1], MY0 - PY0), F([-PX, MY0], [0, -1], MY0 - PY0)]) {
    band(trim, sf, -0.3, sf.L, 9.0, 9.6, 0.4)
    band(trim, sf, -0.8, sf.L, 18.7, 19.3, 0.8)
    band(trim, sf, -0.4, sf.L, 22.9, 23.4, 0.4)
    band(trim, sf, -0.6, sf.L, 27.1, 27.7, 0.5)
    for (const u of bays(sf.L, 3.8, 1.0)) {
      panel(win, sf, u, 1.7, 2.0, 7.2, true)
      panel(win, sf, u, 1.6, 10.2, 16.2)
      panel(win, sf, u, 1.0, 19.9, 22.0, true)
      panel(win, sf, u, 1.0, 24.1, 26.3)
    }
  }
}
// The back pavilion's arcade (drawn like the front's ground storey).
{
  const f = F([BX, BY1], [-1, 0], 2 * BX)
  for (const k of [-1, 0, 1]) panel(shade, f, BX + k * 4.9, 3.6, 0, 7.7, true, 0.07)
}

// ---------------------------------------------------------------------------
// The dome on OSM's roof part: a low drum, a saucer dome, the ball and
// Mercury.
{
  const cx = -0.5, cy = 0.4, seg = 16
  const P = (r: number, a: number, z: number): V3 => [cx + r * Math.cos(a), cy + r * Math.sin(a), z]
  const prof: [number, number, Part][] = [[4.6, WH - 0.4, stone], [4.6, 27.0, trim], [4.9, 27.4, trim], [4.7, 27.4, trim], [4.2, 28.3, trim], [3.1, 29.1, trim], [1.6, 29.6, trim], [0.6, 29.8, trim]]
  for (let k = 0; k < prof.length - 1; k++) {
    const [r0, z0, p] = prof[k], [r1, z1] = prof[k + 1]
    for (let i = 0; i < seg; i++) {
      const a0 = (i * 2 * Math.PI) / seg, a1 = ((i + 1) * 2 * Math.PI) / seg
      quad(k === 0 ? stone : p, P(r0, a0, z0), P(r0, a1, z0), P(r1, a1, z1), P(r1, a0, z1))
    }
  }
  for (let i = 0; i < 8; i++) {
    const a = ((i + 0.5) * 2 * Math.PI) / 8, c = Math.cos(a), s = Math.sin(a), r = 4.65
    const Q = (u: number, z: number): V3 => [cx + r * c - s * u, cy + r * s + c * u, z]
    quad(win, Q(-0.45, 26.0), Q(0.45, 26.0), Q(0.45, 26.8), Q(-0.45, 26.8))
  }
  // Ball and pedestal, then the figure: a slim bronze body, the raised arm,
  // the winged cap.
  box(bronze, cx - 0.45, cx + 0.45, cy - 0.45, cy + 0.45, 29.8, 30.4)
  const ball: [number, number][] = [[0, 30.4], [0.5, 30.6], [0.65, 31.0], [0.5, 31.4], [0, 31.5]]
  for (let k = 0; k < ball.length - 1; k++) for (let i = 0; i < 8; i++) {
    const a0 = (i * Math.PI) / 4, a1 = ((i + 1) * Math.PI) / 4
    const [r0, z0] = ball[k], [r1, z1] = ball[k + 1]
    quad(bronze, P(r0, a0, z0), P(r0, a1, z0), P(r1, a1, z1), P(r1, a0, z1))
  }
  const body: [number, number][] = [[0.45, 31.4], [0.6, 32.7], [0.5, 33.7], [0.3, 34.1], [0.34, 34.6], [0, 34.9]]
  for (let k = 0; k < body.length - 1; k++) for (let i = 0; i < 6; i++) {
    const a0 = (i * Math.PI) / 3, a1 = ((i + 1) * Math.PI) / 3
    const [r0, z0] = body[k], [r1, z1] = body[k + 1]
    quad(bronze, P(r0, a0, z0), P(r0, a1, z0), P(r1, a1, z1), P(r1, a0, z1))
  }
  box(bronze, cx + 0.15, cx + 0.45, cy - 0.15, cy + 0.15, 33.4, 35.3) // raised arm with the caduceus
  box(bronze, cx - 0.75, cx + 0.75, cy - 0.08, cy + 0.08, 34.3, 34.6) // the cap's wings
}

// ---------------------------------------------------------------------------
// Colours from the daylight photos: warm cream stone pulled to the palette's
// lightness, paler carved members; grey flat roofs; bronze Mercury, dark
// but no darker than charcoal; the arcade in shadow.
const flood = (_p: V3, n: V3): number => (n[2] > 0.7 ? 0.2 : 1)
const parts = [
  { part: stone, material: { ...finish('lonja-stone', 0xe6dac4), floodlight: flood } },
  { part: trim, material: { ...finish('lonja-trim', 0xf2e9d8), floodlight: flood } },
  { part: roof, material: PALETTE.roof },
  { part: win, material: PALETTE.window },
  { part: bronze, material: finish('bronze', 0x5a5a50) },
  { part: shade, material: finish('arcade-shade', 0x77706a) },
]
const triangles = parts.reduce((s, { part }) => s + part.triangles, 0)
if (triangles > 5000) throw new Error(`Triangle budget exceeded: ${triangles}`)
const glb = writeGlb('Lonja del Comercio', parts, {
  license: 'CC0-1.0', frame: 'Y up, -Z north, +X east, metres; origin at the ground anchor',
  bearing: 27, osm: 'way/31745082', height: 35,
})
if (glb.length > 256000) throw new Error(`File budget exceeded: ${glb.length}`)
const out = new URL('../models/hav-lonja-del-comercio.glb', import.meta.url).pathname
await Bun.write(out, glb)
console.log(`${out}: ${triangles} triangles, ${glb.length} bytes (${(glb.length / 1024).toFixed(1)} KiB)`)
for (const { part, material } of parts) console.log(`  ${material.name}: ${part.triangles}`)
