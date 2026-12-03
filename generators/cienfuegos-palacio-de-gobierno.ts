/**
 * Palacio de Gobierno (Ayuntamiento; Gobierno Provincial de Cienfuegos,
 * 1929–1952), south side of Parque Martí, Cienfuegos: the two-storey
 * blue-grey eclectic palace with white pilasters and cornices, yellow
 * doors and shutters, a balustrade with end pavilions, and over its centre
 * the columned portico, the square drum with its great arched yellow window
 * and the ribbed red dome with its lantern. Original procedural geometry,
 * CC0-1.0.
 *   bun generators/cienfuegos-palacio-de-gobierno.ts
 *
 * Map frame: x along the front (east), y toward the park (north), z up,
 * metres; bearing 7.6. Anchor -80.452548, 22.145255 = area centroid of the
 * outer ring of OSM relation/18810775 (way/340313438). The relation's three
 * small inner rings (light wells) are not cut out.
 *
 * Plan (OSM, exact as tagged): the outer way/340313438, 66 m along the park
 * front and 48 m deep, with a notch at the south-west.
 *
 * Heights (no lidar), estimated from Anton Zelenov's and Dan Lundberg's
 * front views, scaled by the 66 m front: the two storeys to the cornice at
 * 13, the balustrade to 14.2, the end pavilions' attics to 15.5; the
 * portico's six columns to 13; the square drum (16 m) to its cornice at 21,
 * the round tambour to 23.2, the ribbed dome (14 m across) to 29.5, the
 * lantern to 32.5. G = 1: the z12 ground tilts 2–3 m across the site.
 *
 * Colours: the blue-grey walls pulled to the palette's lightness
 * (#b3bccb), white trim, yellow doors, shutters and the drum's window, the
 * red dome with white ribs, from the daylight photos.
 *
 * Photos (Wikimedia Commons, all EVIDENCE):
 *  - Cienfuegos town hall.jpg, Anton Zelenov, CC BY-SA 3.0 (the park front)
 *    https://commons.wikimedia.org/wiki/File:Cienfuegos_town_hall.jpg
 *  - 20160320 Cuba 4856 Cienfuegos sRGB (27200268102).jpg, Dan Lundberg,
 *    CC BY-SA 2.0 (the front and west side)
 *    https://commons.wikimedia.org/wiki/File:20160320_Cuba_4856_Cienfuegos_sRGB_(27200268102).jpg
 *  - City Hall, Cienfuegos, Cuba (11805451365).jpg, Joe Ross, CC BY-SA 2.0
 *    https://commons.wikimedia.org/wiki/File:City_Hall,_Cienfuegos,_Cuba_(11805451365).jpg
 * No commercial imagery, no 3D tiles. Look-only: none.
 *
 * Night: the walls, portico and dome are floodlit (_FLOODLIGHT).
 *
 * Doubts: the back and the roofs have no photo; the sculpture on the attics
 * and the window surrounds are left out.
 */
import { Part, type V3 } from './mesh'
import { finish, PALETTE } from './palette'
import { at, box, offset, prism, save, type XY } from './atl-flatiron-building'
import { archShape, onWall, rectShape, revolve } from './atl-tech-tower'
import { parapet } from './hav-castillo-real-fuerza'

const OUT: XY[] = [[-31.45, -14.2], [-22.41, -13.95], [-22.12, -25.17], [32.85, -24.48], [32.37, 22.98], [-33.59, 23.05]]
const GREY = { ...finish('gobierno-blue-grey', 0xb3bccb), floodlight: (_p: V3, n: V3) => (n[2] > 0.7 ? 0.2 : 0.9) }
const wall = new Part(), trim = new Part(), yellow = new Part(), dome = new Part(), roof = new Part(), win = new Part()

const G = 1, CORN = 13, PTOP = 14.2, FY = 23.0, CX = -0.6
prism(wall, OUT, 0, CORN, null, 0)
trim.loft([at(OUT, 6.3), at(offset(OUT, 0.35), 6.5), at(offset(OUT, 0.35), 6.9), at(OUT, 7.1)])
trim.loft([at(OUT, CORN - 1.0), at(offset(OUT, 0.8), CORN - 0.3), at(offset(OUT, 0.8), CORN), at(OUT, CORN)])
const inner = parapet(trim, null, OUT, CORN, PTOP, 0.45, 0.05, CORN)
prism(roof, inner, CORN - 0.5, CORN - 0.1, roof, 0)

// ── the fronts: white pilasters, a yellow door below and a shuttered window above per bay ──
for (let i = 0; i < OUT.length; i++) {
  const a = OUT[i], b = OUT[(i + 1) % OUT.length], L = Math.hypot(b[0] - a[0], b[1] - a[1])
  if (L < 9) continue
  const n = Math.max(1, Math.round(L / 4.2)), w = L / n
  for (let k = 0; k < n; k++) {
    const s = w * (k + 0.5)
    const x = a[0] + ((b[0] - a[0]) * s) / L
    if (Math.abs(a[1] - FY) < 0.5 && Math.abs(x - CX) < 10) continue // the portico
    onWall(yellow, a, b, rectShape(s - 0.75, s + 0.75, G, G + 3.6), 0.06)
    onWall(yellow, a, b, rectShape(s - 0.7, s + 0.7, 7.9, 10.9), 0.06)
  }
  for (let k = 0; k <= n; k++) onWall(trim, a, b, rectShape(Math.max(0, w * k - 0.35), Math.min(L, w * k + 0.35), G + 0.4, CORN - 1.0), 0.12)
}
// the end pavilions' attics on the park front
for (const x of [-28.5, 27.3]) box(trim, x - 4.5, x + 4.5, FY - 2.0, FY + 0.1, PTOP - 0.2, 15.6, trim, 0.2)

// ── the portico: six columns two storeys tall, the balcony over the door, the entablature ──
box(wall, CX - 9, CX + 9, FY - 0.2, FY + 0.6, 0, CORN, null, 0)
for (const dx of [-7.5, -4.5, -1.5, 1.5, 4.5, 7.5]) revolve(trim, [CX + dx, FY + 1.6], [[0.6, 0], [0.6, G + 0.8], [0.5, G + 1.0], [0.5, CORN - 1.4], [0.7, CORN - 1.0], [0.7, CORN - 0.6]], 12, 0, false, true)
box(trim, CX - 9, CX + 9, FY + 0.6, FY + 2.6, CORN - 0.8, CORN + 0.2, trim, 0.2)
box(trim, CX - 2.6, CX + 2.6, FY + 0.6, FY + 2.2, 6.6, 7.0, trim, 0.1)
for (const dx of [-3, 0, 3]) onWall(yellow, [CX + 9, FY + 0.6], [CX - 9, FY + 0.6], rectShape(9 - dx - 0.9, 9 - dx + 0.9, G, G + 4.2), 0.06)
for (const dx of [-3, 0, 3]) onWall(win, [CX + 9, FY + 0.6], [CX - 9, FY + 0.6], rectShape(9 - dx - 0.8, 9 - dx + 0.8, 7.8, 11.2), 0.06)

// ── the drum, the tambour, the ribbed red dome, the lantern ──
{
  const c: XY = [CX, FY - 9], h = 8
  const sq = (k: number): XY[] => [[c[0] - k, c[1] - k], [c[0] + k, c[1] - k], [c[0] + k, c[1] + k], [c[0] - k, c[1] + k]]
  prism(wall, sq(h), CORN - 1, 21, null, 0)
  trim.loft([at(sq(h), 20.2), at(sq(h + 0.6), 20.6), at(sq(h + 0.6), 21.0), at(sq(h - 0.6), 21.1)])
  const q = sq(h)
  for (let i = 0; i < 4; i++) {
    onWall(trim, q[i], q[(i + 1) % 4], archShape(h, 7.6, 14.2, 17.2, 12), 0.06)
    onWall(yellow, q[i], q[(i + 1) % 4], archShape(h, 6.4, 14.2, 17.2, 12), 0.12)
    for (const f of [0.08, 0.92]) onWall(trim, q[i], q[(i + 1) % 4], rectShape(2 * h * f - 0.5, 2 * h * f + 0.5, 14.2, 20.2), 0.1)
  }
  revolve(wall, c, [[7.0, 21.0], [7.0, 23.0], [7.3, 23.2], [7.3, 23.5], [7.0, 23.55]], 16, 0, false, true)
  for (let k = 0; k < 8; k++) {
    const ang = (k * Math.PI) / 4, u: XY = [Math.cos(ang), Math.sin(ang)], t: XY = [-u[1], u[0]]
    const pts = rectShape(-1.0, 1.0, 21.5, 22.6).map(([s, z]): V3 => [c[0] + u[0] * 7.05 + t[0] * s, c[1] + u[1] * 7.05 + t[1] * s, z])
    win.tri(pts[0], pts[1], pts[2]); win.tri(pts[0], pts[2], pts[3])
  }
  const prof: [number, number][] = [[7.0, 23.5], [6.8, 25.0], [6.1, 26.6], [4.9, 28.0], [3.0, 29.1], [1.3, 29.5]]
  revolve(dome, c, prof, 16, 0, false, false)
  for (let k = 0; k < 8; k++) {
    const ang = (k * Math.PI) / 4 + Math.PI / 8, u: XY = [Math.cos(ang), Math.sin(ang)], t: XY = [-u[1], u[0]]
    for (let m = 0; m < prof.length - 1; m++) {
      const [r0, z0] = prof[m], [r1, z1] = prof[m + 1], w = 0.3
      const P = (r: number, z: number, s: number): V3 => [c[0] + u[0] * (r + 0.1) + t[0] * s, c[1] + u[1] * (r + 0.1) + t[1] * s, z]
      trim.quad(P(r0, z0, -w), P(r0, z0, w), P(r1, z1, w), P(r1, z1, -w))
    }
  }
  revolve(trim, c, [[1.4, 29.3], [1.4, 31.2], [1.6, 31.4], [1.0, 31.8], [0.3, 32.0], [0, 32.5]], 12, 0, false, true)
}

await save('cienfuegos-palacio-de-gobierno', 'Palacio de Gobierno', [
  { part: wall, material: GREY },
  { part: trim, material: { ...PALETTE.trim, floodlight: () => 0.9 } },
  { part: yellow, material: finish('gobierno-yellow', 0xe3c25e) },
  { part: dome, material: { ...finish('gobierno-dome', 0xb64e48), floodlight: () => 0.8 } },
  { part: roof, material: PALETTE.roof },
  { part: win, material: PALETTE.window },
], { height: 32.5, anchor: [22.145255, -80.452548], bearing: 7.6 }, 5000)
