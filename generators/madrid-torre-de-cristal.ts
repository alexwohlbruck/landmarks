/**
 * Torre de Cristal, Cuatro Torres Business Area, Madrid: original
 * procedural geometry, CC0-1.0.
 * bun generators/madrid-torre-de-cristal.ts
 *
 * Pelli Clarke Pelli, 2008; 249 m with its crown, 52 floors.
 * Identity, in order (with the photo that shows it):
 *  1. the faceted shaft: each corner of the rectangular plan is cut by an
 *     inclined plane that starts at the corner at the foot and widens to the
 *     top, so the tower narrows to a hexagon and reads as a cut crystal
 *     (Zaqarbal 780606102; diegoalbero 4655715284 at dusk);
 *  2. the glass crown, a lighter box of the top floors where the winter
 *     garden is (Zaqarbal 780606102 and 293302148);
 *  3. the clear blue-grey glass all over (Zaqarbal; jl.cernadas);
 *  4. the sloped glass skirt round the lobby (diegoalbero, lit at dusk).
 *
 * Frame: built turned to the plan, BEARING 11.55 (the rectangle's sides in
 * OSM way/979555466): x east-south-east, y north-north-east, z up, metres.
 * Origin = the area centroid of way/979555466 (40.4782074, -3.6875085).
 *
 * Evidence
 * - OSM (ODbL): way/979555466 (outline, 249 m, 52 levels, glass) and its
 *   parts. In this frame: the shaft x -25.3..24.2, y +-16.2; the corner
 *   wedges (skillion) way/979555469 and way/979555472 (east, to 249) and
 *   way/979555476, way/979555477 (west, to 226.37) from 12 m, which leave
 *   the hexagon way/979555475 at the top: (24.1, 0), (15.3, 16.1),
 *   (-14.4, 16.3), (-25.3, 0), (-14.6, -16.2), (15.5, -16.3); the skirt
 *   (skillion glass) way/979555464, 467, 468, 470 to 22 m and
 *   way/979555465, 471, 474 to 12 m on the east, out to x +-27, y +-19.
 * - Published: 249 m, 52 floors, Pelli Clarke Pelli, 2008 (OSM tags;
 *   CTBUH). Wikipedia could not be reached from this session.
 * - Photos (Flickr via Openverse, all EVIDENCE):
 *   - "Torre de Cristal (Madrid) 04a" and "03a", Zaqarbal, CC BY-SA 2.0,
 *     https://www.flickr.com/photos/44949176@N00/780606102 and /293302148 :
 *     the facets and the crown; the shaft under construction;
 *   - "Torre de Cristal, Madrid", diegoalbero, CC BY 2.0,
 *     https://www.flickr.com/photos/29175430@N02/4655715284 : the facets
 *     narrowing to the top and the lit skirt at dusk;
 *   - "3068/3069/3072-Cuatro Torres en la Castellana (Madrid)",
 *     jl.cernadas, CC BY 2.0,
 *     https://www.flickr.com/photos/38035878@N07/8437148025 , /8438231470 ,
 *     /8443297487 .
 *   No look-only source, no commercial imagery, no 3D tiles, no lidar.
 *
 * Numbers: plan and heights are OSM's (measured). Estimated: the crown's
 * depth (the top 17 m, from the Zaqarbal photo's lighter glass), the floor
 * lines (every three floors).
 *
 * Night: the office floors glow (`window`), the lobby skirt is `entrance`,
 * the crown's glass stays dark (`glass`).
 */
import { Part, type V3 } from './mesh'
import { PALETTE } from './palette'
import { saveLods, type Layer } from './madrid-torre-moeve'
import { cap, type XY } from './chi-aon-center'

const BEARING = 11.55
const E = 24.2, W = -25.3, Y = 16.2
const TOP = 249, WEST_TOP = 226.37, Z_CUT = 12, CROWN = 232
const HEX: XY[] = [[24.1, 0], [15.3, 16.1], [-14.4, 16.3], [-25.3, 0], [-14.6, -16.2], [15.5, -16.3]]

/** The shaft's plan at height z, as eight points (corners split for the cuts). */
function ring(z: number): XY[] {
  const fe = Math.max(0, Math.min(1, (z - Z_CUT) / (TOP - Z_CUT)))
  const fw = Math.max(0, Math.min(1, (z - Z_CUT) / (WEST_TOP - Z_CUT)))
  return [
    [E, -Y * (1 - fe)],
    [E, Y * (1 - fe)],
    [E + (HEX[1][0] - E) * fe, Y],
    [W + (HEX[2][0] - W) * fw, Y],
    [W, Y * (1 - fw)],
    [W, -Y * (1 - fw)],
    [W + (HEX[4][0] - W) * fw, -Y],
    [E + (HEX[5][0] - E) * fe, -Y],
  ]
}

function loft(p: Part, r0: XY[], z0: number[], r1: XY[], z1: number[]) {
  for (let i = 0; i < r0.length; i++) {
    const j = (i + 1) % r0.length
    const a: V3 = [r0[i][0], r0[i][1], z0[i]], b: V3 = [r0[j][0], r0[j][1], z0[j]], c: V3 = [r1[j][0], r1[j][1], z1[j]], d: V3 = [r1[i][0], r1[i][1], z1[i]]
    const bot = Math.hypot(b[0] - a[0], b[1] - a[1], b[2] - a[2]), top = Math.hypot(c[0] - d[0], c[1] - d[1], c[2] - d[2])
    if (bot < 1e-3 && top < 1e-3) continue
    if (bot < 1e-3) p.tri(a, c, d)
    else if (top < 1e-3) p.tri(a, b, c)
    else p.quad(a, b, c, d)
  }
}
const band = (p: Part, za: number, zb: number) => loft(p, ring(za), Array(8).fill(za), ring(zb), Array(8).fill(zb))

function build(detail: boolean): Layer[] {
  const glass = new Part(), trim = new Part(), roof = new Part(), skirt = new Part(), crown = new Part()

  // the skirt: from the ground out to x +-27, y +-19, sloping in to the shaft
  // at 22 m, at 12 m on the east side
  const base = ring(0)
  const out = base.map(([x, y]) => [x > 0 ? 27.0 : -27.0, y > 0 ? 19.0 : y < 0 ? -19.0 : 0] as XY).map(([x, y], i) => [x, base[i][1] === 0 ? 0 : y] as XY)
  const skirtTop = base.map(([x]) => (x > 0 ? 12 : 22))
  loft(skirt, out, Array(8).fill(0), base, skirtTop)
  // the shaft from the skirt's top to the first floor line
  const LINE = detail ? 0.4 : 0.7
  const zStart = 22
  loft(glass, base, skirtTop, ring(zStart), Array(8).fill(zStart))
  // floor lines up to the crown
  const FLOOR = (CROWN - zStart) / 48, step = detail ? FLOOR : FLOOR * 3
  for (let z = zStart; z < CROWN - 1; z += step) {
    const z1 = Math.min(CROWN, z + step)
    band(trim, z, z + LINE)
    band(glass, z + LINE, z1)
  }
  // the crown: lighter glass, a pale band at its foot and its top edge
  band(trim, CROWN, CROWN + LINE * 1.5)
  band(crown, CROWN + LINE * 1.5, TOP - 0.6)
  band(trim, TOP - 0.6, TOP)
  // the roof over the hexagon: the ring at the top, collapsed duplicate points removed
  const r = ring(TOP).filter((p, i, a) => Math.hypot(p[0] - a[(i + 1) % a.length][0], p[1] - a[(i + 1) % a.length][1]) > 1e-3)
  cap(roof, r, TOP)
  return [
    { part: glass, material: { ...PALETTE.window, color: 0x7b93a6 } },
    { part: trim, material: PALETTE.trim },
    { part: roof, material: PALETTE.roof },
    { part: skirt, material: PALETTE.entrance },
    { part: crown, material: { ...PALETTE.glass, color: 0xb4cddc } },
  ]
}

if (import.meta.main) {
  await saveLods('madrid-torre-de-cristal', 'Torre de Cristal', { anchor: [40.4782074, -3.6875085], bearing: BEARING, height: TOP }, build(false), build(true))
}
