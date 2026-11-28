/**
 * Temple of Castor and Pollux (Tempio dei Dioscuri), Roman Forum, Rome:
 * procedural, CC0-1.0, no textures. The ruin as it stands.
 *   bun generators/rome-temple-of-castor-and-pollux.ts
 *
 * Map frame: x, y, z up, metres, turned to bearing 294.8: the three
 * standing columns run along +x (bearing 24.8), the bearing of OSM's
 * podium edges. Origin: the centroid of the podium relation/1842083
 * (building=temple, ruins) at 12.4856148, 41.8916634. y = 0 is the lowest
 * ground the map draws under it.
 *
 * Modelled: the three white marble Corinthian columns at OSM's places
 * (fluted shafts drawn smooth, flared leafy capitals as bold bells), the
 * entablature fragment they carry (architrave and frieze, the projecting
 * cornice, the broken block above it), and the brown concrete core of the
 * podium, its facing robbed, on OSM's plan, its top broken a metre lower
 * away from the columns.
 *
 * Sources
 * - OSM (ODbL), fetched 2026-11-28: the site relation/1842061 ("Templum
 *   Castoris", historic=archaeological_site, not a building); the podium
 *   relation/1842083 (building=temple, ruins); the columns way/131451711,
 *   way/131451704, way/131451718 (building=yes, building:part=column,
 *   ruins), 2 m circles 3.35 m apart. Other small ruins in the site
 *   (way/131451786, 131451804 and the like) are bases at ground level and
 *   are left to the map, except way/131451767, which the core's edge touches
 *   and which is replaced; relation/1842095 and relation/13426218
 *   are separate structures.
 * - Published (Wikipedia en/it): the three columns of Pentelic marble,
 *   Corinthian, about 12.5 m tall, of the rebuilding under Tiberius; the
 *   podium of opus caementicium about 7 m high, its facing stripped.
 * - Photos (Wikimedia Commons, EVIDENCE):
 *   1 Jebulon, "Castor and Pollux Temple Forum Romanum, Rome.jpg", CC0
 *     (from below, square on to the column row: the entablature's layers,
 *     the capitals, the shafts' width);
 *     https://commons.wikimedia.org/wiki/File:Castor_and_Pollux_Temple_Forum_Romanum,_Rome.jpg
 *   2 Radosław Botev, "Temple of Castor and Pollux, Rome (1).jpg", CC BY 3.0
 *     (against the light: the silhouette and the core below);
 *     https://commons.wikimedia.org/wiki/File:Temple_of_Castor_and_Pollux,_Rome_(1).jpg
 * - Terrain: Mapterhorn z13 only. Elevation 0.
 *
 * Numbers
 * - From OSM: the column centres, the podium plan.
 * - Published: columns 12.5 m; podium about 7 m.
 * - Measured on photo 1 (column spacing 3.35 m = 278 px): shafts 1.45 m at
 *   the foot; the architrave and frieze 1.4 m, the cornice 0.8 m standing
 *   out 0.5 m, the broken block above 1.2 m, set back and shorter.
 * - Estimated: the core's broken top levels (H - 2.4, H - 1.4, H - 0.6),
 *   greyer tufa-brown; the top block in two steps (reworked after review).
 *
 * Night: the columns are floodlit.
 */
import { Part, type V3 } from './mesh'
import { finish } from './palette'
import { extrude, prism, rect, save, smooth, type XY } from './dc-wwii-memorial'

const marble = new Part()
const core = new Part()

function box(p: Part, x0: number, x1: number, y0: number, y1: number, z0: number, z1: number, b = 0) {
  prism(p, rect((x0 + x1) / 2, (y0 + y1) / 2, Math.abs(x1 - x0) / 2, Math.abs(y1 - y0) / 2), z0, z1, b)
}
function lathe(p: Part, cx: number, cy: number, prof: [number, number][], n: number) {
  smooth(p, m => {
    m.loft(prof.map(([r, z]) => Array.from({ length: n }, (_, i) => {
      const a = ((i + 0.5) / n) * Math.PI * 2
      return [cx + r * Math.cos(a), cy + r * Math.sin(a), z] as V3
    })))
  }, 50)
}

const H = 7.0 // podium top under the columns
const POD: XY[] = [[3.8, 9.5], [3.8, 4.0], [7.3, 4.0], [7.3, 9.5], [16.6, 9.5], [16.5, -6.4], [7.6, -6.4], [7.6, -0.7], [4.8, -0.7], [4.8, -6.6], [4.8, -10.5], [8.1, -10.5], [8.1, -13.7], [-2.5, -13.7], [-2.5, -7.2], [-15.9, -7.1], [-15.8, 9.6]]
// The core's broken top in a few levels (photo 2): the whole plan to
// H - 2.4, the middle to H - 1.4, a ridge toward the columns to H - 0.6.
extrude(core, POD, 0, H - 2.4, undefined, { caps: [false, true] })
box(core, -12.5, 13.5, -6.5, 7.5, 0, H - 1.4)
box(core, -6.0, 8.0, -9.6, 2.0, 0, H - 0.6)
// The corner under the columns stands to the full height.
box(core, -2.5, 8.1, -13.7, -9.6, 0, H)

const COLS: [number, number][] = [[-0.36, -11.94], [2.95, -11.96], [6.31, -11.9]]
const CAP = H + 12.5
for (const [x, y] of COLS) {
  box(marble, x - 0.95, x + 0.95, y - 0.95, y + 0.95, H, H + 0.3)
  lathe(marble, x, y, [[0.85, H + 0.3], [0.76, H + 0.7], [0.73, H + 0.7], [0.63, H + 10.9]], 8)
  // The Corinthian capital: a bell of leaves flaring to the abacus.
  lathe(marble, x, y, [[0.66, H + 10.9], [0.9, H + 12.0], [1.1, H + 12.3]], 8)
  box(marble, x - 1.05, x + 1.05, y - 1.05, y + 1.05, H + 12.2, CAP)
}
// The entablature fragment.
box(marble, -1.35, 7.3, -12.95, -10.9, CAP, CAP + 1.4)
box(marble, -1.85, 7.8, -13.45, -10.4, CAP + 1.4, CAP + 2.2, 0.15)
box(marble, 0.3, 6.6, -13.1, -10.9, CAP + 2.2, CAP + 2.9)
box(marble, 1.6, 5.2, -12.9, -11.1, CAP + 2.9, CAP + 3.4)

const up = (n: V3) => (n[2] > 0.7 ? 0.5 : 1)
console.log({ marble: marble.triangles, core: core.triangles })
await save('rome-temple-of-castor-and-pollux', 'Temple of Castor and Pollux', [
  // Colours from photos 1 and 2, pulled to the palette's lightness: the
  // weathered white Pentelic marble, the brown concrete core.
  { part: marble, material: { ...finish('dioscuri-marble', 0xe9e2d6), floodlight: (_p: V3, n: V3) => up(n) } },
  { part: core, material: finish('dioscuri-core', 0xa69a88) },
], { bearing: 294.8, osm: 'relation/1842083' })
