/**
 * Palacio Ferrer (Casa de la Cultura Benjamín Duarte, 1918), corner of Calle
 * 25 and Avenida 54 on the west side of Parque Martí, Cienfuegos: the
 * sky-blue eclectic palace with white trim, a ground-floor arcade of round
 * arches on columns, an upper storey of tall arched windows with balconies
 * and a balustraded roof, and at the street corner its rounded bay carrying
 * the famous lookout: a ring of slender columns with a spiral stair inside,
 * under an open, arched, blue-tiled dome with a crown. Original procedural
 * geometry, CC0-1.0.
 *   bun generators/cienfuegos-palacio-ferrer.ts
 *
 * Map frame: x east, y north, z up, metres; bearing 6.5. Anchor -80.454202,
 * 22.145832 = area centroid of OSM way/419736626 (building=public, 2
 * levels). The lookout stands on the south-east (street) corner, as the
 * photos and the streets round the block show (Calle 25 east, Avenida 54
 * south).
 *
 * Plan (OSM, exact as tagged): way/419736626, 39 x 22 m; the corner is
 * rounded in the model (4 m radius) where OSM has a square corner.
 *
 * Heights (no lidar), estimated from Velvet's and Burkhard Mücke's photos,
 * scaled by the arcade's bays (about 4.4 m): the arcade storey to 6.5 m,
 * the upper storey to the cornice at 11.5 and the balustrade to 12.5. The
 * lookout stands on the rounded corner (7.8 m across, its centre the
 * corner's), rising about as tall again as the palace (Mücke's close-up,
 * scaled by the upper storey): the balustraded ring to 13.5, ten columns
 * to 19.5, the cornice to 20.6, the open arched stage to 23.3, the ribbed
 * blue dome to 26.3 and the white crown to 28. The roof pergola over the
 * middle is a light frame (3 m).
 *
 * Photos (Wikimedia Commons, all EVIDENCE):
 *  - Cienfuegos palacio ferrer.JPG, Velvet, CC BY-SA 4.0 (the park front and
 *    the corner lookout)
 *    https://commons.wikimedia.org/wiki/File:Cienfuegos_palacio_ferrer.JPG
 *  - 2020-12-30 Cienfuegos 33.jpg, Burkhard Mücke, CC BY-SA 4.0 (the
 *    lookout close up)
 *    https://commons.wikimedia.org/wiki/File:2020-12-30_Cienfuegos_33.jpg
 *  - Ferrer Palace and a Car (48062440941).jpg, kuhnmi, CC BY 2.0 (from
 *    Avenida 54)
 *    https://commons.wikimedia.org/wiki/File:Ferrer_Palace_and_a_Car_(48062440941).jpg
 * No commercial imagery, no 3D tiles. Look-only: none.
 *
 * Night: the walls and the lookout are floodlit (_FLOODLIGHT).
 *
 * Doubts: the west and north faces have no photo; the corner's exact radius
 * and the spiral stair (left out) are estimated; the reliefs are left out.
 */
import { Part, type V3 } from './mesh'
import { finish, PALETTE } from './palette'
import { at, box, circle, offset, prism, save, smoothWall, type XY } from './atl-flatiron-building'
import { archShape, onWall, rectShape, revolve } from './atl-tech-tower'
import { parapet } from './hav-castillo-real-fuerza'

// the outline with its south-east corner rounded (radius 4 m, centre at (12.2, -6.2))
const CC: XY = [12.2, -6.2], RR = 4.0
const arc: XY[] = Array.from({ length: 7 }, (_, k) => {
  const a = -Math.PI / 2 + (k / 6) * (Math.PI / 2)
  return [CC[0] + RR * Math.cos(a), CC[1] + RR * Math.sin(a)] as XY
})
const OUT: XY[] = [[-23.07, -10.3], ...arc, [16.22, 11.53], [-20.51, 11.44], [-23.08, 11.43]]

const BLUE = { ...finish('ferrer-blue', 0xadc9e6), floodlight: (_p: V3, n: V3) => (n[2] > 0.7 ? 0.2 : 0.9) }
const wall = new Part(), trim = new Part(), win = new Part(), dome = new Part(), roof = new Part()

const ARC = 6.5, CORN = 11.5, PTOP = 12.5
prism(wall, OUT, 0, CORN, null, 0)
trim.loft([at(OUT, ARC - 0.4), at(offset(OUT, 0.9), ARC - 0.1), at(offset(OUT, 0.9), ARC + 0.3), at(OUT, ARC + 0.4)]) // the balcony band
trim.loft([at(OUT, CORN - 0.8), at(offset(OUT, 0.7), CORN - 0.2), at(offset(OUT, 0.7), CORN), at(OUT, CORN)])
const inner = parapet(trim, null, OUT, CORN, PTOP, 0.4, 0.05, CORN)
prism(roof, inner, CORN - 0.5, CORN - 0.1, roof, 0)

// ── the arcade below and the tall arched windows above, a bay every 4.4 m ──
for (let i = 0; i < OUT.length; i++) {
  const a = OUT[i], b = OUT[(i + 1) % OUT.length], L = Math.hypot(b[0] - a[0], b[1] - a[1])
  if (L < 6) continue
  const n = Math.max(1, Math.round(L / 4.4)), w = L / n
  for (let k = 0; k < n; k++) {
    const s = w * (k + 0.5)
    onWall(win, a, b, archShape(s, w * 0.62, 0.6, 3.9, 8), 0.06)
    onWall(win, a, b, archShape(s, 1.5, ARC + 1.0, ARC + 3.4, 8), 0.06)
  }
  for (let k = 0; k <= n; k++) onWall(trim, a, b, rectShape(Math.max(0, w * k - 0.35), Math.min(L, w * k + 0.35), 0, CORN - 0.8), 0.12)
}

// ── the roof pergola over the middle of the park front ──
for (const y of [-2.5, 2.5]) for (const x of [6, 9, 12]) box(trim, x - 0.25, x + 0.25, y - 0.25, y + 0.25, CORN, CORN + 3.0, null, 0)
for (const x of [6, 9, 12]) box(trim, x - 0.3, x + 0.3, -3.4, 3.4, CORN + 2.6, CORN + 3.0, trim, 0.05)

// ── the corner lookout, standing on the rounded corner itself (centre = the corner arc's
// centre, radius = the arc's): a balustraded ring, a ring of columns, a cornice, the open
// arched stage, the ribbed blue dome and the white crown ──
{
  const c: XY = CC, R = 3.9
  revolve(trim, c, [[R + 0.1, PTOP - 0.6], [R + 0.3, PTOP - 0.2], [R + 0.3, PTOP + 0.9], [R, PTOP + 1.0]], 16, 0, true, true)
  for (let k = 0; k < 10; k++) {
    const a = (k / 10) * Math.PI * 2
    smoothWall(trim, circle([c[0] + (R - 0.5) * Math.cos(a), c[1] + (R - 0.5) * Math.sin(a)], 0.3, 8), PTOP + 1.0, 19.5)
  }
  smoothWall(wall, circle(c, 0.8, 10), PTOP + 1.0, 19.5) // the spiral stair's core
  revolve(trim, c, [[R - 0.3, 19.4], [R + 0.2, 19.8], [R + 0.2, 20.5], [R - 0.4, 20.6]], 16, 0, true, true)
  // the open arched stage under the dome: piers between six round-headed openings
  revolve(wall, c, [[R - 0.6, 20.5], [R - 0.6, 23.0], [R - 0.4, 23.1], [R - 0.4, 23.3], [R - 0.7, 23.35]], 16, 0, false, false)
  for (let k = 0; k < 6; k++) {
    const ang = (k * Math.PI) / 3 + Math.PI / 6, u: XY = [Math.cos(ang), Math.sin(ang)], t: XY = [-u[1], u[0]]
    const q = archShape(0, 2.0, 20.7, 22.0, 8).map(([s2, z]): V3 => [c[0] + u[0] * (R - 0.58) + t[0] * s2, c[1] + u[1] * (R - 0.58) + t[1] * s2, z])
    for (let m = 1; m < q.length - 1; m++) win.tri(q[0], q[m], q[m + 1])
  }
  const prof: [number, number][] = [[R - 0.7, 23.3], [R - 0.85, 24.4], [R - 1.4, 25.4], [R - 2.3, 26.1], [0.9, 26.3]]
  revolve(dome, c, prof, 16, 0, false, false)
  for (let k = 0; k < 8; k++) {
    const ang = (k * Math.PI) / 4, u: XY = [Math.cos(ang), Math.sin(ang)], t: XY = [-u[1], u[0]]
    for (let m = 0; m < prof.length - 1; m++) {
      const [r0, z0] = prof[m], [r1, z1] = prof[m + 1]
      const P = (r: number, z: number, s2: number): V3 => [c[0] + u[0] * (r + 0.08) + t[0] * s2, c[1] + u[1] * (r + 0.08) + t[1] * s2, z]
      trim.quad(P(r0, z0, -0.18), P(r0, z0, 0.18), P(r1, z1, 0.18), P(r1, z1, -0.18))
    }
  }
  // the crown: a small square crenellated box on the dome
  box(trim, c[0] - 1.0, c[0] + 1.0, c[1] - 1.0, c[1] + 1.0, 26.1, 27.4, trim, 0.1)
  for (const [sx, sy] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) box(trim, c[0] + sx * 0.8 - 0.25, c[0] + sx * 0.8 + 0.25, c[1] + sy * 0.8 - 0.25, c[1] + sy * 0.8 + 0.25, 27.4, 28.0, null, 0)
}

await save('cienfuegos-palacio-ferrer', 'Palacio Ferrer', [
  { part: wall, material: BLUE },
  { part: trim, material: { ...PALETTE.trim, floodlight: () => 0.9 } },
  { part: win, material: PALETTE.window },
  { part: dome, material: finish('ferrer-dome', 0x6e89bb) },
  { part: roof, material: PALETTE.roof },
], { height: 28, anchor: [22.145832, -80.454202], bearing: 6.5 }, 5000)
