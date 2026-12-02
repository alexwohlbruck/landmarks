/**
 * Narita International Airport air traffic control tower (1993) —
 * procedural, CC0-1.0, no textures.
 *
 *   bun generators/tokyo-narita-control-tower.ts
 *
 * Which tower: Narita has had three. The 1978 tower (later the ramp tower)
 * was demolished in 2021; the white Ramp Central Tower opened in 2020
 * (about 60 m); the tall dark ATC tower between Terminals 1 and 2, in use
 * since 2 February 1993, is this one. OSM maps it as way/191207087
 * ("Narita Airport Traffic Control Tower", aeroway=tower; a 17.5 m round
 * outline, the cab's), with building:parts way/937781620 (the square shaft,
 * 11.7 x 13.1 m, 12 levels) and way/937781619 (the round cab, level 12-13).
 * The low office building at its foot (way/937781621) is a separate
 * building and is not drawn.
 *
 * Map frame: x and y in metres turned to bearing 330.5 (the shaft's faces
 * and the T2 grid), z up. Anchor: the OSM outline's centroid
 * (140.3858646, 35.7699404). y = 0 is the ground.
 *
 * Evidence
 * - OSM ways above (footprints; no heights tagged: height=0 on the outline).
 * - Height: 87.3 m overall ("全高は87.3メートル"), Japanese Wikipedia,
 *   成田国際空港, 管制塔 section; published.
 * - Photos (Wikimedia Commons, EVIDENCE):
 *   Narita_Airport_Control_Towers_2020.jpg, Banbam1029, CC BY-SA 4.0
 *     (the three towers; this one on the left: dark shaft, light cab band,
 *     radome);
 *   Plum_trees_and_control_tower.jpg, 4th protocol, CC BY-SA 4.0 (the shaft
 *     from the ground, its faces near-vertical, the cab rings);
 *   Austrian_Airlines_Boeing_777-200ER_taxiing_at_Tokyo_Narita_Airport.JPG,
 *     名無し野電車区, CC BY-SA 3.0 (head-on top: balcony ring, out-leaning
 *     cab glass under an overhanging roof, a drum and a white radome; three
 *     small window pairs high on the shaft);
 *   Narita_International_Airport_aerial_view_2025-05-28.jpg, LMP 2001,
 *     CC BY-SA 4.0 (the tower over Terminal 2).
 * - Proportions of the head scaled from the Austrian photo (shaft seen
 *   corner-on, 16.5 m across the diagonal): shaft top 70 m, balcony 15 m
 *   across, cab glass 12 to 13.6 m across, cab roof 14.2 m, drum 6.6 m,
 *   radome 4.2 m; estimated (a 17 m head over a 70 m shaft, scaled from the
 *   head's share of the whole tower in the Austrian photo).
 * - Colours from the photos, pulled to the palette: a warm dark grey shaft,
 *   a pale grey-beige cab band, dark cab glass, white radome.
 * Doubts: the shaft's slight taper is read from one ground photo; the faces'
 *   few windows are drawn as three pairs per face near the top, as the
 *   Austrian photo shows on one face; the other faces are assumed alike.
 */
import { Part, type V3, type MaterialSpec } from './mesh'
import { finish, PALETTE } from './palette'
import { lathe, cap, walls, type XY } from './clt-terminal'
import { writeModel } from './la-lax-tom-bradley-terminal'

export const ANCHOR = { lng: 140.3858646, lat: 35.7699404 }
export const BEARING = 330.5

/** A rectangle (half sizes hx, hy) with chamfered corners c, counter-clockwise, at z. */
const cham = (hx: number, hy: number, c: number, z: number): V3[] =>
  ([[hx, -hy + c], [hx, hy - c], [hx - c, hy], [-hx + c, hy], [-hx, hy - c], [-hx, -hy + c], [-hx + c, -hy], [hx - c, -hy]] as XY[]).map(([x, y]) => [x, y, z] as V3)

export function build(detail: boolean) {
  const shaft = new Part(), band = new Part(), glass = new Part(), win = new Part(), white = new Part(), roof = new Part()
  const seg = detail ? 32 : 16
  // --- the shaft: 11.7 x 13.1 m at the foot (OSM), tapering slightly to the top
  const HX = 5.85, HY = 6.55, ZT = 70, K = 0.94
  const rings = [cham(HX, HY, 0.7, 0), cham(HX * (1 - (1 - K) * 0.5), HY * (1 - (1 - K) * 0.5), 0.7, ZT / 2), cham(HX * K, HY * K, 0.65, ZT - 0.5)]
  shaft.loft(rings)
  // a bevelled lip to the shaft's flat top
  shaft.loft([cham(HX * K, HY * K, 0.65, ZT - 0.5), cham(HX * K - 0.4, HY * K - 0.4, 0.5, ZT)])
  roof.cap(cham(HX * K - 0.4, HY * K - 0.4, 0.5, ZT), true)
  // a pale base band (the entrance storey)
  band.loft([cham(HX + 0.12, HY + 0.12, 0.75, 0), cham(HX + 0.12, HY + 0.12, 0.75, 4.2)])
  // window pairs high on each face (three stacked pairs per face)
  const face = (f: number, z0: number, z1: number, s0: number, s1: number) => {
    // f: 0 +x, 1 +y, 2 -x, 3 -y; the face's half-size at height z
    const t = (z: number) => 1 - (1 - K) * (z / ZT)
    const n: XY = [[1, 0], [0, 1], [-1, 0], [0, -1]][f] as XY, u: XY = [-n[1], n[0]]
    const h = f % 2 ? HY : HX
    const P = (s: number, z: number): V3 => [n[0] * (h * t(z) + 0.06) + u[0] * s, n[1] * (h * t(z) + 0.06) + u[1] * s, z]
    win.quad(P(s0, z0), P(s1, z0), P(s1, z1), P(s0, z1))
  }
  for (let f = 0; f < 4; f++) for (const z of [54, 59.5, 65]) for (const s of [0.4, 2.3]) face(f, z, z + 1.9, s, s + 1.6)
  for (let f = 0; f < 4; f++) face(f, 1.0, 3.4, -3.2, 3.2) // the glazed entrance
  // --- the head: neck, balcony ring, out-leaning cab glass, overhanging roof, drum, radome
  lathe(glass, 0, 0, [[0.01, ZT], [5.2, ZT], [5.2, 71.5]], seg)
  lathe(band, 0, 0, [[5.2, 71.5], [7.3, 71.5], [7.5, 71.8], [7.5, 72.9], [7.3, 73.2], [6.0, 73.2]], seg)
  lathe(glass, 0, 0, [[6.0, 73.2], [6.8, 77.0]], seg)
  lathe(band, 0, 0, [[6.8, 77.0], [7.1, 77.0], [7.1, 78.1], [6.9, 78.4], [3.4, 78.4]], seg)
  lathe(band, 0, 0, [[3.4, 78.4], [3.4, 81.2], [3.2, 81.5], [2.0, 81.5], [2.0, 83.3], [0.01, 83.3]], seg)
  const R = 2.1, C = 85.2, n = detail ? 10 : 6
  lathe(white, 0, 0, Array.from({ length: n + 1 }, (_, i) => { const a = -Math.PI / 2 + (Math.PI * i) / n; return [Math.max(0.01, R * Math.cos(a)), C + R * Math.sin(a)] as XY }), detail ? 20 : 10)
  if (detail) {
    // mullions on the cab glass and two antenna masts on the cab roof
    for (let k = 0; k < 16; k++) {
      const a = (k / 16) * 2 * Math.PI, c = Math.cos(a), s = Math.sin(a)
      const p = (r: number, z: number, d: number): V3 => [c * r - s * d, s * r + c * d, z]
      band.quad(p(6.06, 73.2, -0.1), p(6.06, 73.2, 0.1), p(6.86, 77.0, 0.1), p(6.86, 77.0, -0.1))
    }
    for (const [x, y] of [[4.6, 1.5], [-4.2, -2.4]] as XY[]) {
      const r: XY[] = [[x - 0.12, y - 0.12], [x + 0.12, y - 0.12], [x + 0.12, y + 0.12], [x - 0.12, y + 0.12]]
      walls(white, r, 78.4, 82.6); cap(white, r, 82.6)
    }
  }
  const mats: Array<{ part: Part; material: MaterialSpec }> = [
    { part: shaft, material: finish('narita-tower-shaft', 0x75706a) },
    { part: band, material: finish('narita-tower-cab', 0xc2beb4) },
    { part: glass, material: { name: 'glass', color: 0x56636d, roughness: 0.3 } },
    { part: win, material: PALETTE.window },
    { part: white, material: PALETTE.trim },
    { part: roof, material: PALETTE.roof },
  ]
  return mats
}

if (import.meta.main) {
  const o = { bearing: BEARING, height: 87.3 }
  await writeModel('tokyo-narita-control-tower.glb', 'Narita Airport Traffic Control Tower', build(false), { ...o, maxTris: 5000, maxBytes: 250_000 })
}
