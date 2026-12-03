/**
 * Gran Teatro de La Habana "Alicia Alonso" (Palacio del Centro Gallego,
 * 1907–1915, Paul Belau), Paseo del Prado at Parque Central: the
 * neo-baroque block of pale stone over an arcade, two tall storeys of
 * great arched windows between paired columns, a balustraded cornice, a
 * red-tiled roof behind it and the round corner towers whose green domes
 * carry bronze angels. Original procedural geometry, CC0-1.0.
 *   bun generators/hav-gran-teatro.ts
 *
 * Map frame: x east, y north, z up, metres, turned to bearing 350 so the
 * block's sides run along the axes; origin at the anchor on the lowest
 * ground. Anchor -82.35959, 23.136895 = area centroid of the outer ring of
 * OSM relation/19355360 (way/23905470).
 *
 * Plan (OSM, exact as tagged): the block outline way/23905470; the corner
 * towers at the north-east (Prado / San Rafael, way/936188241 + 242), the
 * south-east (Prado / San José, 936188237 + 238) and the south-west
 * (936188239 + 240), each 5.6 m across with a 3.7 m upper stage; the
 * auditorium's dome way/1414523318 (concrete and glass, 18 m across) with
 * its glass crown way/1414923030; the flat roof way/1414923032 and the
 * lower gabled roof way/936188243 (4 levels) over the north-west quarter.
 * The relation's inner ring (way/1414923031, a 98 m² light well) is not
 * cut out.
 *
 * Heights (no lidar or open aerials cover Cuba), measured from Knomrm's
 * night view of the Prado front (the NE tower's drum 70 px, the bays about
 * 6 m, so 11.7–12.5 px a metre at the corner): the arcade storey to the
 * balcony line at 9.2 m; the two upper storeys of tall arched windows
 * between the paired columns (drawn as piers) to the cornice at 24.5, the
 * balustrade to 25.8 with pedestals over the piers; the tiled roof rising
 * 3.2 m behind it. The main (NE) tower rises 0.8 x the façade above the
 * cornice (about 1.8 x the façade overall, as Gorupdebesanez's photo also
 * shows): an octagonal base stage 7.8 m across to 28.5–29.1, the arcaded
 * drum (5.6 m, OSM) to 34.7–35.3, the arcaded lantern (4.0 m) to 38.5–39,
 * a small stage, the green cupola to 42, the angel (Giuseppe Moretti's
 * bronze, drawn about 3.3 m) to 45.4. The SE tower is drawn at 0.9 and the
 * SW one at 0.7 of that (the SE one stands about as tall in Knomrm's photo;
 * the SW one is only seen far off).
 * Colour: the weathered warm-grey stone of the daylight photos, pulled to
 * the palette's lightness (teatro-stone #d8d0c2).
 *
 * Ground: Mapterhorn is only z12 here and shows a 5 m pit under the block
 * that the flat Prado doesn't have; the walls run down to y = 0, so the
 * street sides stand a few metres into the drawn ground. Elevation 0.
 *
 * Photos (Wikimedia Commons, all EVIDENCE):
 *  - Gran Teatro de La Habana (Jan 2014).jpg, Gorupdebesanez, CC BY-SA 3.0
 *    (the Prado and San Rafael fronts with the NE tower, the SE tower
 *    beyond)
 *    https://commons.wikimedia.org/wiki/File:Gran_Teatro_de_La_Habana_(Jan_2014).jpg
 *  - Gran Teatro de La Habana.jpg, Marc-Lautenbacher, CC BY-SA 4.0 (the
 *    Prado front close up: arcade, windows, statue groups)
 *    https://commons.wikimedia.org/wiki/File:Gran_Teatro_de_La_Habana.jpg
 *  - Gran Teatro de La Habana desde el Capitolio.jpg, Luis Alvaz,
 *    CC BY-SA 4.0 (the San José front from the south, the tiled roof)
 *    https://commons.wikimedia.org/wiki/File:Gran_Teatro_de_La_Habana_desde_el_Capitolio.jpg
 *  - Gran teatro de La Habana visto desde la calle San José.jpg, Al-Baco,
 *    CC BY-SA 4.0 (the SE tower from below)
 *    https://commons.wikimedia.org/wiki/File:Gran_teatro_de_La_Habana_visto_desde_la_calle_San_Jos%C3%A9.jpg
 * No commercial imagery, no 3D tiles. Look-only: none.
 *
 * Doubts: the SW corner tower is only seen far off (Alvaz) and its size is
 * a guess. The auditorium's dome (OSM way/1414523318, 1414923030) shows in
 * no photo and is not drawn; the tiled roof's extent behind the balustrade
 * is a guess (no aerial). The Consulado (west) front has no photo and is drawn
 * like the others without the arcade. The statue groups, paired columns,
 * balconies and pinnacles are left out (too fine); the windows are drawn
 * as one round-headed panel per bay spanning the two tall storeys.
 */
import { Part, type V3 } from './mesh'
import { finish, PALETTE } from './palette'
import { at, box, capPoly, offset, prism, save, toFrame, type XY } from './atl-flatiron-building'
import { archShape, onWall, rectShape, revolve } from './atl-tech-tower'
import { parapet } from './hav-castillo-real-fuerza'

const ANCHOR = { lng: -82.35959, lat: 23.136895 }, BEARING = 350
const R = toFrame([[-82.3593097, 23.1372303], [-82.3592868, 23.1372231], [-82.3592712, 23.1372052], [-82.3592486, 23.1370741], [-82.3592282, 23.1369565], [-82.3592051, 23.1368225], [-82.3591818, 23.1366876], [-82.3591839, 23.1366721], [-82.3591949, 23.1366631], [-82.3598545, 23.1365548], [-82.3598719, 23.1365577], [-82.359883, 23.1365678], [-82.3599406, 23.1368101], [-82.360007, 23.1371145], [-82.3595786, 23.1371865]], ANCHOR, BEARING)

const STONE = { ...finish('teatro-stone', 0xd8d0c2), floodlight: (_p: V3, n: V3) => (n[2] > 0.7 ? 0.2 : 0.95) }
const stone = new Part(), win = new Part(), tile = new Part(), green = new Part(), bronze = new Part()

const ARC = 9.2, CORN = 24.5, PTOP = 25.8
prism(stone, R, 0, CORN, null, 0)
// the balcony line over the arcade, the cornice and the balustrade
stone.loft([at(R, ARC - 0.5), at(offset(R, 0.8), ARC - 0.1), at(offset(R, 0.8), ARC + 0.35), at(R, ARC + 0.35)])
stone.loft([at(R, CORN - 1.2), at(offset(R, 0.8), CORN - 0.2), at(offset(R, 0.8), CORN), at(R, CORN)])
parapet(stone, null, R, CORN, PTOP, 0.6, 0.05, CORN)

// ── the façades: the arcade, then one tall round-headed panel per bay over the two upper
// storeys between bold piers (the paired columns), and a small attic light ──
const bay = (L: number) => Math.max(1, Math.round(L / 6.0))
for (let i = 0; i < R.length; i++) {
  const a = R[i], b = R[(i + 1) % R.length], L = Math.hypot(b[0] - a[0], b[1] - a[1])
  if (L < 5) continue
  const t: XY = [(b[0] - a[0]) / L, (b[1] - a[1]) / L], nn: XY = [t[1], -t[0]]
  const nx = nn[0] // the west (Consulado) front faces -x
  const n = bay(L)
  for (let k = 0; k < n; k++) {
    const s = (L * (k + 0.5)) / n
    if (nx > -0.9) onWall(win, a, b, archShape(s, 3.6, 0, 4.8, 8), 0.06) // the portales
    else onWall(win, a, b, rectShape(s - 0.9, s + 0.9, 1.0, 5.0), 0.06)
    onWall(win, a, b, archShape(s, 3.2, ARC + 0.9, 19.6, 8), 0.06)
    onWall(win, a, b, rectShape(s - 0.9, s + 0.9, 21.6, 22.8), 0.06)
  }
  // the piers between the bays, standing proud from the balcony line to the cornice
  for (let k = 1; k < n; k++) {
    const s = (L * k) / n, p: XY = [a[0] + t[0] * s + nn[0] * 0.3, a[1] + t[1] * s + nn[1] * 0.3]
    const q: XY[] = [[p[0] - t[0] * 0.75 - nn[0] * 0.3, p[1] - t[1] * 0.75 - nn[1] * 0.3], [p[0] + t[0] * 0.75 - nn[0] * 0.3, p[1] + t[1] * 0.75 - nn[1] * 0.3], [p[0] + t[0] * 0.75 + nn[0] * 0.3, p[1] + t[1] * 0.75 + nn[1] * 0.3], [p[0] - t[0] * 0.75 + nn[0] * 0.3, p[1] - t[1] * 0.75 + nn[1] * 0.3]]
    const ring = q.map((v) => v) as XY[]
    // keep it counter-clockwise from above
    const ar = ring.reduce((acc, v, j) => { const w = ring[(j + 1) % 4]; return acc + v[0] * w[1] - w[0] * v[1] }, 0)
    prism(stone, ar < 0 ? ring.reverse() : ring, ARC + 0.35, CORN - 1.0, stone, 0)
  }
}

// ── the tiled roof behind the balustrade (low, as it shows from the street) ──
{
  // the block as a plain quadrilateral (OSM's chamfered corners dropped), for clean inset rings
  const Q: XY[] = [[-35.8, -32.3], [37.2, -32.3], [38.1, 31.5], [-37.8, 31.3]]
  const r0 = offset(Q, -1.0), r1 = offset(Q, -7.5)
  tile.loft([at(r0, CORN), at(r1, CORN + 3.2)])
  capPoly(tile, r1, CORN + 3.2, true)
}

// ── the skyline of pedestals and statue groups along the balustrade, over the piers ──
for (let i = 0; i < R.length; i++) {
  const a = R[i], b = R[(i + 1) % R.length], L = Math.hypot(b[0] - a[0], b[1] - a[1])
  if (L < 5) continue
  const n = bay(L), t: XY = [(b[0] - a[0]) / L, (b[1] - a[1]) / L], nn: XY = [t[1], -t[0]]
  for (let k = 1; k < n; k++) {
    const s = (L * k) / n, p: XY = [a[0] + t[0] * s - nn[0] * 0.3, a[1] + t[1] * s - nn[1] * 0.3]
    box(stone, p[0] - 0.5, p[0] + 0.5, p[1] - 0.5, p[1] + 0.5, PTOP - 0.2, PTOP + 1.5, stone, 0.12)
    revolve(stone, p, [[0.35, PTOP + 1.5], [0, PTOP + 2.6]], 4, Math.PI / 4, true, false)
  }
}

// ── the corner towers, measured from Knomrm's night view of the Prado front (the NE drum,
// 5.6 m across in OSM, is 70 px; the cornice is 24.5 m): an octagonal base stage, the tall
// arcaded drum, a narrower arcaded lantern, a small stage with the green cupola, the angel ──
function tower(c: XY, k: number) {
  const Z = (dz: number) => CORN + dz * k
  // the octagonal base stage over the rounded corner, 7.2 m across, with its cornice
  revolve(stone, c, [[3.9 * k, CORN - 3], [3.9 * k, Z(4.0)], [4.3 * k, Z(4.2)], [4.3 * k, Z(4.6)], [2.9 * k, Z(4.65)]], 8, Math.PI / 8, true, true)
  // the drum (columns and arched openings), a ring cornice, the lantern, the top stage
  revolve(stone, c, [[2.8 * k, Z(4.6)], [2.8 * k, Z(10.2)], [3.2 * k, Z(10.4)], [3.2 * k, Z(10.8)], [2.0 * k, Z(10.85)], [2.0 * k, Z(14.0)], [2.3 * k, Z(14.2)], [2.3 * k, Z(14.5)], [1.5 * k, Z(14.55)], [1.5 * k, Z(15.4)]], 12, 0, false, true)
  const ring = (r: number, w: number, z0: number, zs: number, cnt: number) => {
    for (let j = 0; j < cnt; j++) {
      const ang = (j * 2 * Math.PI) / cnt + Math.PI / cnt, u: XY = [Math.cos(ang), Math.sin(ang)], t: XY = [-u[1], u[0]]
      const q = archShape(0, w, z0, zs, 6).map(([s, z]): V3 => {
        const rr = r * Math.cos(Math.asin(Math.min(1, Math.abs(s) / r))) + 0.05
        return [c[0] + u[0] * rr + t[0] * s, c[1] + u[1] * rr + t[1] * s, z]
      })
      for (let m = 1; m < q.length - 1; m++) win.tri(q[0], q[m], q[m + 1])
    }
  }
  ring(2.8 * k, 1.5 * k, Z(5.4), Z(8.6), 8)
  ring(2.0 * k, 1.0 * k, Z(11.5), Z(13.1), 8)
  revolve(green, c, [[1.6 * k, Z(15.4)], [1.5 * k, Z(16.2)], [1.1 * k, Z(16.9)], [0.5 * k, Z(17.3)], [0.2, Z(17.4)], [0.2, Z(17.6)], [0, Z(17.7)]], 12, 0, false, true)
  // the angel: a bold bronze figure with spread wings, facing out over the street corner
  const z0 = Z(17.6)
  box(bronze, c[0] - 0.42, c[0] + 0.42, c[1] - 0.36, c[1] + 0.36, z0, z0 + 2.2, bronze, 0.1)
  box(bronze, c[0] - 0.24, c[0] + 0.24, c[1] - 0.24, c[1] + 0.24, z0 + 2.2, z0 + 2.75, bronze, 0.08)
  const w = new Part()
  for (const sg of [-1, 1]) {
    const x0 = c[0] + sg * 0.35, x1 = c[0] + sg * 1.8
    w.quad([x0, c[1], z0 + 1.0], [x1, c[1], z0 + 2.3], [x1, c[1], z0 + 3.3], [x0, c[1], z0 + 2.1])
    w.quad([x0, c[1], z0 + 2.1], [x1, c[1], z0 + 3.3], [x1, c[1], z0 + 2.3], [x0, c[1], z0 + 1.0])
  }
  const ang = Math.atan2(c[1], c[0]) + Math.PI / 2, ca = Math.cos(ang), sa = Math.sin(ang)
  for (let i = 0; i < w.pos.length; i += 9) {
    const v = [0, 3, 6].map((m): V3 => {
      const x = w.pos[i + m] - c[0], y = -w.pos[i + m + 2] - c[1]
      return [c[0] + x * ca - y * sa, c[1] + x * sa + y * ca, w.pos[i + m + 1]]
    })
    bronze.tri(v[0], v[1], v[2])
  }
}
tower([33.0, 27.0], 1.0) // Prado / San Rafael: the main tower
tower([33.4, -28.3], 0.9) // Prado / San José
tower([-31.4, -28.1], 0.7) // San José / Consulado: the smallest

await save('hav-gran-teatro', 'Gran Teatro de La Habana', [
  { part: stone, material: STONE },
  { part: win, material: PALETTE.window },
  { part: tile, material: PALETTE.terracotta },
  { part: green, material: PALETTE.copper },
  { part: bronze, material: finish('angel-bronze', 0x5a5a4e) },
], { height: 45.4, anchor: [ANCHOR.lat, ANCHOR.lng], bearing: BEARING }, 6500)
