/**
 * King Abdulaziz International Airport (JED), Jeddah: the air traffic
 * control tower beside the new Terminal 1 (ADPI, completed 2017; 136 m,
 * with a 9 m antenna) and the teardrop-shaped base building wrapped round
 * its foot — procedural, CC0-1.0, no textures. A PLAIN VERSION: see Doubts.
 *
 *   bun generators/jeddah-kaia-control-tower.ts
 *
 * Map frame: x east, y north, z up, metres, bearing 0. Anchor = centre of
 * the OSM tower outline way/270974697 (39.168811, 21.673098).
 * y = 0 is the apron-level ground (the airport is flat; no lidar here).
 *
 * Evidence
 * - OSM: way/270974697 (aeroway=tower, man_made=tower,
 *   tower:type=aircraft_control, height 136): a 15.3 m circle, the shaft;
 *   way/270974712 (building=yes): the base building, a teardrop ring about
 *   100 x 165 m wrapped round a 38 m round court with the tower in it, its
 *   two tails running north-north-west.
 * - Published: 136 m high with a 9 m antenna, "the tallest control tower
 *   in the world" (Arab News, "Jeddah's new airport terminal: Saudi
 *   Arabia's latest landmark", 2019, https://www.arabnews.com/node/1559406);
 *   completed 2017, all-concrete, architect ADPI (CTBUH Skyscraper Center,
 *   https://skyscrapercenter.com/building/king-abdulaziz-international-airport-air-traffic-control-tower/30724).
 * - Photos (EVIDENCE): only far views.
 *   King_Abdul_Aziz_International_Airport-_South_Terminal_and_Terminal_1_(2020-02-16).jpeg,
 *     Amineshaker, CC BY-SA 4.0 (from a departing aircraft, west: the
 *     tower as a slender pale grey shaft with a wider, darker head);
 *   Sentinel-2 cloudless 2025 mosaic (EOX, s2maps.eu, contains modified
 *     Copernicus Sentinel data; LOOK-ONLY, CC BY-NC-SA 4.0): the base
 *     building's roof reads copper-orange like the terminal's, with the
 *     tower's pale top in its court.
 * - Searched without result: Commons ("Jeddah control tower" is the sea
 *   port's tower, 2003), Openverse, the Terminal 1 photo sets (Skytrax,
 *   Tahir mq: interiors and the North Terminal). Mapillary could not be
 *   searched (no access token in this environment).
 *
 * Estimated (no measured or published figure): the shaft's taper (15.3 m
 *   at the foot, from OSM, to 9.4 m under the head: the photo shows a
 *   slender shaft thickening toward its foot); the head: a drum 1.6
 *   times the shaft's width from 104 m, the glazed cab 118-128 m, a
 *   roof ring and a short crown to 136 m, all from the Amineshaker photo's
 *   proportions (a wider head over the top fifth); the base building 11 m
 *   with a copper roof (Sentinel-2 colour), glazed in a band.
 * Invented: nothing beyond the plain forms above; no ribs, balconies or
 *   ornament are drawn because no open photo shows them.
 * Doubts: the tower's real form (shaft section, head profile, any
 *   cladding pattern) is not readable from any open photo. This is the
 *   best plain version from what is visible and should be revisited when a
 *   licensed close photo exists. Night: the cab is drawn as `window` (cab
 *   glass is lit in every control tower), nothing else lit.
 */
import { Part, type MaterialSpec } from './mesh'
import { finish, windowVariant, PALETTE } from './palette'
import { clean, cap, walls, lathe, type XY } from './clt-terminal'
import { panelRow, writeModel, len2 } from './la-lax-tom-bradley-terminal'
import { JED } from './jeddah-kaia-terminal-1'

export const ANCHOR = { lng: 39.168811, lat: 21.673098 }
export const BEARING = 0

/** OSM way/270974712 in this frame: the base building, a ring round the court. */
const BASE: XY[] = [[-60.4, 113.3], [-38.8, 52.4], [-36.5, 33.3], [-38.6, 2.3], [-36.4, -14.7], [-25.6, -28.9], [-6.1, -38.3], [17.6, -35.8], [35.5, -18.5], [39.4, -7.1], [40.4, 7.7], [36.1, 22.4], [11.1, 47.7], [-0.2, 63.8], [-26.6, 127.2], [-36.3, 115.2], [-10.3, 34.1], [1.2, 22.8], [11.5, 16.5], [19.4, 4.6], [19.7, -6.6], [8.3, -17.5], [-5.4, -18.4], [-15.6, -12.1], [-17.8, -1.5], [-13.9, 18.1], [-13.3, 32.6], [-43.4, 110.2]]

const H = { base: 11, shaftTop: 104, drum: 118, cab: 128, roof: 130.5, crown: 136, mast: 145 }

function build(detail: boolean) {
  const shaft = new Part(), head = new Part(), win = new Part(), roof = new Part(), wall = new Part(), bwin = new Part()
  const seg = detail ? 32 : 16
  // the shaft: a tapering concrete cylinder from the OSM circle
  lathe(shaft, 0, 0, [[7.65, 0], [6.4, 30], [5.4, 65], [4.7, H.shaftTop]], seg)
  // the head: a flared drum (service floors), the glazed cab, the roof ring, the crown
  lathe(head, 0, 0, [[4.7, H.shaftTop], [9.6, H.shaftTop + 7], [9.8, H.drum]], seg)
  cap(head, ring(9.8, H.drum, seg), H.drum, false)
  lathe(win, 0, 0, [[9.4, H.drum], [10.4, H.cab]], seg)
  lathe(head, 0, 0, [[10.4, H.cab], [11.6, H.cab + 0.6], [11.6, H.roof], [0.01, H.roof]], seg)
  cap(head, ring(11.6, H.cab + 0.6, seg), H.cab + 0.6, false)
  lathe(head, 0, 0, [[5.2, H.roof], [4.6, H.crown], [0.01, H.crown]], seg)
  lathe(head, 0, 0, [[0.45, H.crown], [0.2, H.mast], [0.01, H.mast]], detail ? 8 : 6)
  if (detail) {
    // the cab's mullions: a pale bar every 12 degrees
    for (let k = 0; k < 30; k++) {
      const a = (k / 30) * 2 * Math.PI, c = Math.cos(a), s = Math.sin(a), t: XY = [-s * 0.12, c * 0.12]
      const P = (r: number, z: number, e: number): [number, number, number] => [r * c + t[0] * e, r * s + t[1] * e, z]
      head.quad(P(9.5, H.drum, -1), P(9.5, H.drum, 1), P(10.5, H.cab, 1), P(10.5, H.cab, -1))
    }
  }
  // the base building: its ring to 11 m, a copper roof, a glazed band
  const r = clean(BASE, 0.3)
  walls(wall, r, 0, H.base - 0.8)
  walls(roof, r, H.base - 0.8, H.base)
  cap(roof, r, H.base)
  for (let i = 0; i < r.length; i++) {
    const a = r[i], b = r[(i + 1) % r.length]
    if (len2(a, b) < 8) continue
    panelRow(bwin, a, b, 3.6, H.base - 2.2, { bay: detail ? 9 : 16, gap: 1.8, end: 1.2 })
  }
  return [
    { part: shaft, material: finish('jed-tower-concrete', 0xd9d3c9) },
    { part: head, material: PALETTE.trim },
    { part: win, material: windowVariant(3, 0x7f9aac) },
    { part: roof, material: JED.roof },
    { part: wall, material: JED.wall },
    { part: bwin, material: JED.window },
  ] as Array<{ part: Part; material: MaterialSpec }>
}

/** A counter-clockwise circle at z (for under-caps). */
function ring(r: number, _z: number, seg: number): XY[] {
  return Array.from({ length: seg }, (_, k) => [r * Math.cos((k / seg) * 2 * Math.PI), r * Math.sin((k / seg) * 2 * Math.PI)] as XY)
}

if (import.meta.main) {
  await writeModel('jeddah-kaia-control-tower.glb', 'King Abdulaziz International Airport Control Tower', build(false), { bearing: BEARING, height: H.mast, maxTris: 5000, maxBytes: 250_000 })
}
