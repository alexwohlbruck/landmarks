/**
 * Biltmore Depot (Southern Railway Passenger Depot), 30 Lodge Street, Biltmore
 * Village, Asheville (Richard Morris Hunt, 1896) — original procedural
 * geometry, CC0-1.0, no textures.
 * bun generators/avl-biltmore-depot.ts   (writes the low and the detail GLB)
 *
 * Map frame: x, y, z up, metres; catalog bearing 7.9, so Lodge Street is at -y
 * and the tracks at +y. Anchor = centroid of OSM way/596985071.
 *
 * Identity: OSM names the way after its last tenant, Village Wayside Bar &
 * Grille. Its photos, the National Register entry and news reports place the
 * depot at that address. It flooded in September 2024 and still stands: sold
 * by January 2026 (WLOS), with a permit of 11 September 2026 for interior
 * alterations to a restaurant (828 News Now, 15 September 2026).
 *
 * What makes it recognisable: one long, low hipped red roof with very deep
 * eaves on big curved timber brackets; cream pebbledash with dark
 * half-timbering, V and X braces under the windows; the brick base; the
 * glazed-in porte cochere with its cross gable on the street side.
 *
 * Evidence
 * - Lidar: USGS 3DEP NC_Phase5_Buncombe_2017, 0.5 m grid, moved about 1.4 m
 *   north to sit on the OSM outline. y = 0 is 0.25 m over its ground_min.
 *   Measured: eaves 32.8 x 11 m at 2.95, ridge 6.1, porch gable 4.6, chimneys
 *   6.9-7.2.
 * - Published: National Register nomination (hipped roof, central porte
 *   cochere, half-timbering, pebbledash, brick watertable, chamfered brackets)
 *   https://files.nc.gov/ncdcr/nr/BN0156.pdf
 * - Photo-scaled: wall lines under the eaves, openings, braces, brackets, the
 *   glazed infill.
 *
 * Photos (all evidence)
 *  - Biltmore Village Depot, Biltmore Village, NC (39692896823).jpg, Warren LeMay, CC0
 *    https://commons.wikimedia.org/wiki/File:Biltmore_Village_Depot,_Biltmore_Village,_NC_(39692896823).jpg
 *  - Biltmore Village Depot, Biltmore Village, NC (39692898523).jpg, Warren LeMay, CC0
 *    https://commons.wikimedia.org/wiki/File:Biltmore_Village_Depot,_Biltmore_Village,_NC_(39692898523).jpg
 *  - Biltmore Village Depot, Biltmore Village, NC (39692900103).jpg, Warren LeMay, CC0
 *    https://commons.wikimedia.org/wiki/File:Biltmore_Village_Depot,_Biltmore_Village,_NC_(39692900103).jpg
 *  - Biltmore Village Depot, Biltmore Village, NC (46605345532).jpg, Warren LeMay, CC0
 *    https://commons.wikimedia.org/wiki/File:Biltmore_Village_Depot,_Biltmore_Village,_NC_(46605345532).jpg
 *
 * Doubts: no open photo shows the track side or the west end. The nomination
 * calls the building symmetrical, so the west end mirrors the east and the
 * track side repeats the same bays round a plain door. The tenant's awning,
 * signs and fence are left out: that restaurant has gone.
 */
import { Part, writeGlb, type V3 } from './mesh'
import { PALETTE, finish } from './palette'
import { bar, box, face, frame, onWall, pitched, rect, rod, roof, type P2 } from './avl-cathedral-all-souls'

const ID = 'avl-biltmore-depot'
const F = frame(0, 0)
const CY = 0.6 // the ridge line
const EX = 16.4, EY = 5.5, EZ = 2.95 // eaves, from the centre
const KX = EX - 1.6, KY = EY - 1.5, KZ = 3.55, RX = 10.2, RZ = 6.1 // the kick of the roof, and its ridge
const WX = 14.3, WY = 3.4 // the station's walls

function build(det: boolean) {
  const m = { roof: new Part(), stucco: new Part(), timber: new Part(), brick: new Part(), window: new Part() }
  const both = (g: (s: 1 | -1) => void) => { g(1); g(-1) }
  const S: P2 = [0, -1], N: P2 = [0, 1]

  // ---- the long hipped roof, kicking out at the eaves
  const ring = (x: number, y: number, z: number): V3[] => [[-x, CY - y, z], [x, CY - y, z], [x, CY + y, z], [-x, CY + y, z]]
  const e = ring(EX, EY, EZ), k = ring(KX, KY, KZ), a: V3 = [-RX, CY, RZ], b: V3 = [RX, CY, RZ]
  roof(m.roof, m.timber, F, [
    ...[0, 1, 2, 3].map((i) => [e[i], e[(i + 1) % 4], k[(i + 1) % 4], k[i]]),
    [k[0], k[1], b, a], [k[1], k[2], b], [k[2], k[3], a, b], [k[3], k[0], a],
  ], 0.22)
  if (det) { rod(m.roof, F, a, b, 0.22); k.forEach((p, i) => { rod(m.roof, F, p, i === 1 || i === 2 ? b : a, 0.2); rod(m.roof, F, e[i], p, 0.2) }) }

  // ---- walls: brick to the sill, pebbledash in dark half-timbering above
  box(m.brick, F, -WX - 0.08, WX + 0.08, CY - WY - 0.08, CY + WY + 0.08, 0, 0.9)
  box(m.stucco, F, -WX, WX, CY - WY, CY + WY, 0.9, 3.7)
  /** A run of wall: c its middle, n outward; windows at u with braces under them and brackets either side. */
  const T = det ? 0.2 : 0.26
  const post = (c: P2, n: P2, u: number) => onWall(m.timber, F, c, n, rect(T, 0.95, 3.2, u), 0.08)
  const bracket = (c: P2, n: P2, u: number, reach = 1.65) => { // springs from halfway down the wall to the eave
    const at = (o: number, z: number): V3 => [c[0] - n[1] * u + n[0] * o, c[1] + n[0] * u + n[1] * o, z]
    const w = 0.22
    if (!det) { rod(m.timber, F, at(0.05, 1.6), at(reach * 0.45, 2.45), w); rod(m.timber, F, at(reach * 0.45, 2.45), at(reach, 2.8), w); return }
    const pts = [[0.1, 1.5], [0.16, 1.95], [0.45, 2.4], [0.95, 2.7], [reach, 2.84]] as P2[]
    for (let i = 0; i + 1 < pts.length; i++) rod(m.timber, F, at(...pts[i]), at(...pts[i + 1]), w)
    rod(m.timber, F, at(0.1, 1.3), at(0.1, 2.9), w)
    rod(m.timber, F, at(0, 2.86), at(reach + 0.1, 2.86), 0.2)
  }
  const bay = (c: P2, n: P2, u: number, w: number, brace: 'V' | 'X') => {
    onWall(m.window, F, c, n, rect(w, 1.95, 2.85, u), 0.05)
    if (det) { onWall(m.timber, F, c, n, rect(0.1, 1.95, 2.85, u), 0.09); onWall(m.timber, F, c, n, rect(w, 1.8, 1.97, u), 0.1); onWall(m.timber, F, c, n, rect(w, 2.83, 3, u), 0.1) }
    else onWall(m.timber, F, c, n, rect(w, 1.78, 1.97, u), 0.08)
    for (const s of [1, -1]) {
      post(c, n, u + s * (w / 2 + 0.08))
      const lo = u + s * (w / 2 - 0.1)
      onWall(m.timber, F, c, n, brace === 'V' ? bar([lo, 1], [u + s * 0.16, 1.85], 0.16) : bar([lo, 1], [u - s * (w / 2 - 0.1), 1.85], 0.16), brace === 'X' && s < 0 ? 0.07 : 0.08)
      bracket(c, n, u + s * (w / 2 + 0.08))
    }
  }
  both((s) => {
    const n: P2 = [s, 0], c: P2 = [s * WX, CY]
    both((q) => bay(c, n, q * 1.9, 1.35, 'X'))
    onWall(m.timber, F, c, n, rect(1.15, 0.2, 2.8), 0.12)
    for (const [y, d] of [[CY - WY, S], [CY + WY, N]] as [number, P2][]) {
      onWall(m.timber, F, c, n, rect(0.28, 0.95, 3.2, (y > CY ? 1 : -1) * s * (WY - 0.12)), 0.1)
      const wc: P2 = [s * 12, y]
      onWall(m.timber, F, [s * (WX - 0.14), y], d, rect(0.28, 0.95, 3.2), 0.1)
      both((q) => bay(wc, d, q * 1.05, 1.3, 'V'))
      // the big diagonal bracket at each corner
      const z = det ? [[0.1, 1.5], [0.5, 2.3], [1.5, 2.8]] : [[0.05, 1.6], [1.4, 2.78]]
      for (let i = 0; i + 1 < z.length; i++) { const P = ([o, h]: number[]): V3 => [s * (WX + o), y + d[1] * o, h]; rod(m.timber, F, P(z[i]), P(z[i + 1]), 0.24) }
    }
  })
  // the track side: no open photo shows it, so it repeats the bays seen on the other sides
  for (const u of [-7.5, -3.75, 0, 3.75, 7.5]) {
    if (u === 0) { onWall(m.timber, F, [0, CY + WY], N, rect(1.9, 0.2, 2.85), 0.1); both((s) => bracket([0, CY + WY], N, s * 1.2)) }
    else bay([u, CY + WY], N, 0, 1.5, 'V')
  }

  // ---- the glazed-in front veranda between the open ends, and the old porte cochere, glazed too
  const glazed = (c: P2, n: P2, u0: number, u1: number, bays: number, top: number) => {
    const w = (u1 - u0) / bays
    for (let i = 0; i < bays; i++) onWall(m.window, F, c, n, rect(w - 0.22, 1, top, u0 + w * (i + 0.5)), 0.06)
    onWall(m.timber, F, c, n, rect(u1 - u0, top, top + 0.22, (u0 + u1) / 2), 0.1)
    if (det) for (let i = 0; i <= bays; i++) onWall(m.timber, F, c, n, rect(0.2, 0.95, top, u0 + w * i + (i === 0 ? 0.1 : i === bays ? -0.1 : 0)), 0.12)
  }
  const VY = CY - EY + 0.35
  box(m.brick, F, -8.4, 9.7, VY - 0.06, CY, 0, 0.95)
  box(m.stucco, F, -8.35, 9.65, VY, CY, 0.95, 2.85)
  glazed([0, VY], S, -8.35, -2.2, det ? 5 : 2, 2.55)
  glazed([0, VY], S, 5, 9.65, det ? 4 : 2, 2.55)
  onWall(m.timber, F, [3.9, VY], S, rect(1.5, 0.15, 2.5), 0.12)
  both((s) => glazed([s > 0 ? 9.65 : -8.35, (VY + CY - WY) / 2], [s, 0], -0.85, 0.85, 1, 2.55))

  const PX0 = -2, PX1 = 2.6, PY = -9.6, RY = -7.4 // the porch room and its cross gable
  box(m.brick, F, PX0 - 0.06, PX1 + 0.06, PY - 0.06, VY, 0, 0.95)
  box(m.stucco, F, PX0, PX1, PY, VY, 0.95, 3.3)
  glazed([(PX0 + PX1) / 2, PY], S, -2.3, 2.3, det ? 4 : 2, 2.75)
  both((s) => glazed([s > 0 ? PX1 : PX0, RY], [s, 0], -2.1, 2.1, det ? 3 : 1, 2.75))
  roof(m.roof, m.timber, F, pitched(PX0 - 0.6, PX1 + 0.6, RY - 2.7, RY + 2.7, 3.05, 4.65), 0.2)
  const link: V3[][] = [1, -1].map((s) => [[0.3, RY, 4.6], [0.3, CY - 1.5, 4.6], [0.3 + s * 2.9, CY - 1.5, 3.05], [0.3 + s * 2.9, RY + 2.7, 3.05]])
  roof(m.roof, m.timber, F, link, 0.2)
  both((s) => {
    const c: P2 = [s > 0 ? PX1 : PX0, RY], n: P2 = [s, 0]
    face(m.stucco, F, [[c[0], RY - 2.2, 3.1], [c[0], RY + 2.2, 3.1], [c[0], RY, 4.4]], [s, 0, 0])
    const v: P2 = [c[0] + s * 0.55, RY] // bargeboards
    both((q) => onWall(m.timber, F, v, n, [[0, 4.57], [q * 2.7, 2.97], [q * 2.5, 2.8], [0, 4.2]], 0.1, -0.06))
    onWall(m.timber, F, c, n, rect(0.24, 3, 4.4), 0.08)
  })

  // ---- chimneys and the kitchen vent
  box(m.brick, F, 9.8, 10.9, 0.1, 2, 4.8, 7)
  box(m.timber, F, 9.7, 11, 0, 2.1, 7, 7.25, true)
  box(m.brick, F, 1.5, 2.3, 1.7, 2.5, 4.8, 6.85)
  box(m.brick, F, -10.9, -9.4, 1.4, 2.9, 4.4, 6.9)
  if (det) { box(m.stucco, F, 9.7, 11, 0, 2.1, 6.6, 6.8, true); box(m.stucco, F, 1.4, 2.4, 1.6, 2.6, 6.6, 6.75, true); box(m.brick, F, 1.75, 2.05, 1.95, 2.25, 6.85, 7.3) }
  return m
}

function save(det: boolean) {
  const m = build(det)
  const parts = [
    { part: m.roof, material: finish('shingle-red', 0xa0605a) },
    { part: m.stucco, material: PALETTE.stone },
    { part: m.timber, material: finish('dark-timber', 0x705a50) },
    { part: m.brick, material: finish('depot-brick', 0xba7360) },
    { part: m.window, material: PALETTE.window },
  ]
  const triangles = parts.reduce((s, x) => s + x.part.triangles, 0)
  const glb = writeGlb('Biltmore Depot', parts, { license: 'CC0-1.0', frame: 'Y up, -Z north, +X east; metres; ground anchor', anchor: [35.5676659, -82.5424516], bearing: 7.9, height: 7.3 })
  const [maxT, maxB] = det ? [40000, 1_500_000] : [5000, 250_000]
  console.log(`${ID}${det ? '.detail' : ''}: ${triangles} triangles, ${glb.length} bytes`)
  if (triangles > maxT || glb.length > maxB) throw new Error('budget exceeded')
  return Bun.write(new URL(`../models/${ID}${det ? '.detail' : ''}.glb`, import.meta.url).pathname, glb)
}
if (import.meta.main) { await save(false); await save(true) }
