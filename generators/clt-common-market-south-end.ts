/**
 * Common Market South End, 235 West Tremont Avenue, Charlotte —
 * procedural, CC0-1.0.
 * bun generators/clt-common-market-south-end.ts
 *
 * The deli, bottle shop and bar that moved here in 2018. It took over a
 * gabled metal shed and stripped about a third of it back to its red steel
 * frame, which now stands open over the patio on the west and north.
 *
 * Reworked December 2026 for the sign sweep. THE SIGN IS NOT MODELLED: no
 * open photo of the building was found (Wikimedia Commons categories, Flickr's
 * open licences, KartaView, Panoramax), and the plain panel the first version
 * drew over the corner was invented, so it is gone. The market was still
 * listed as open under this name at this address in December 2026.
 *
 * The first version was a flat-roofed box 5.5 m high. That was wrong: it took
 * the 2016 lidar's 9 m shed for an older building. The state aerial shows the
 * same shed, its ridge and its frame lines in the same places, so the lidar
 * heights hold.
 *
 * Model frame: bearing 0; coordinates below are about (-80.86358,
 * 35.21035); the anchor is the OSM outline's centroid.
 *
 * Measured:
 *  - Lidar, USGS 3DEP NC Phase 4 Mecklenburg 2016, 0.5 m: the shed x -11..8.9,
 *    y -9..11, eaves 8.6 m, ridge 9.4 m along y = 1, above ground 0.3 m over
 *    the lowest point.
 *  - NC OneMap orthoimagery, latest (NC OneMap terms: free and unrestricted
 *    use), https://services.nconemap.gov/secure/rest/services/Imagery/Orthoimagery_Latest/ImageServer,
 *    shifted onto the OSM outline: the roof still closed over x -5..8.9 south
 *    of y = 3 and x 1.2..8.9 south of y = 5.9; red portal frames at x -10.9,
 *    -4.7, 1.2 and 8.7; pale purlins 1.5 m apart; two skylights; a red awning
 *    over the patio's west side.
 *  - OSM way/553077609 (the outline, which takes in the patio).
 * Estimated: the awning's height (3 m) and the members' thickness, drawn a
 * little bold. No open photo shows the walls: their pale grey is the roof's
 * colour, and the ground-floor glazing on the patio and street sides is the
 * first version's guess, kept.
 */
import { Part, type V3 } from './mesh'
import { PALETTE, finish } from './palette'
import { quad, write, type Built } from './clt-highland-park-mill-3'
import { box } from './venue-kit'

const wall = new Part(), win = new Part(), roof = new Part(), red = new Part(), pale = new Part()

export function buildCommonMarket(): Built {
  const XW = -11.0, XE = 8.9, YS = -9.0, YN = 11.0, YR = 1.0, EAVE = 8.6, RIDGE = 9.4
  const zr = (y: number) => EAVE + (RIDGE - EAVE) * (1 - Math.abs(y - YR) / (YN - YR))
  // The closed part, in two blocks: each a gabled slice of the shed.
  const X0 = -5.0, XS = 1.2, Y0 = 3.0, Y1 = 5.9
  /** A wall facing west or east at x, from y a to b, up to the roof. */
  const side = (x: number, a: number, b: number, n: V3) => {
    const ys = a < YR && b > YR ? [a, YR, b] : [a, b]
    for (let i = 1; i < ys.length; i++) quad(wall, [x, ys[i - 1], 0], [x, ys[i], 0], [x, ys[i], zr(ys[i])], [x, ys[i - 1], zr(ys[i - 1])], n)
  }
  const north = (x0: number, x1: number, y: number) => quad(wall, [x1, y, 0], [x0, y, 0], [x0, y, zr(y)], [x1, y, zr(y)], [0, 1, 0])
  quad(wall, [X0, YS, 0], [XE, YS, 0], [XE, YS, EAVE], [X0, YS, EAVE], [0, -1, 0])
  side(X0, YS, Y0, [-1, 0, 0]); side(XS, Y0, Y1, [-1, 0, 0]); side(XE, YS, Y1, [1, 0, 0])
  north(X0, XS, Y0); north(XS, XE, Y1)
  const slab = (x0: number, x1: number, a: number, b: number) =>
    quad(roof, [x0, a, zr(a) + 0.03], [x1, a, zr(a) + 0.03], [x1, b, zr(b) + 0.03], [x0, b, zr(b) + 0.03])
  slab(X0, XE, YS, YR); slab(X0, XE, YR, Y0); slab(XS, XE, Y0, Y1)
  // Two skylights in the south slope.
  for (const x of [-1.0, 5.4]) quad(pale, [x - 0.4, -5.2, zr(-5.2) + 0.06], [x + 0.4, -5.2, zr(-5.2) + 0.06], [x + 0.4, -2.2, zr(-2.2) + 0.06], [x - 0.4, -2.2, zr(-2.2) + 0.06])

  // Ground-floor glazing onto the patio and the street.
  const d = 0.05, z0 = 0.5, z1 = 3.7
  quad(win, [X0 - d, Y0 - 1, z0], [X0 - d, YS + 1.2, z0], [X0 - d, YS + 1.2, z1], [X0 - d, Y0 - 1, z1], [-1, 0, 0])
  quad(win, [X0 + 1.2, YS - d, z0], [XE - 1.2, YS - d, z0], [XE - 1.2, YS - d, z1], [X0 + 1.2, YS - d, z1], [0, -1, 0])
  quad(win, [XE - 1.2, Y1 + d, z0], [XS + 1, Y1 + d, z0], [XS + 1, Y1 + d, z1], [XE - 1.2, Y1 + d, z1], [0, 1, 0])

  // The open frame: portal frames across the shed, eaves beams between them.
  const t = 0.16
  /** A rafter along y at x from a to b, under the roof line. */
  const rafter = (x: number, a: number, b: number) => {
    const P = (s: number, y: number, dz: number): V3 => [x + s * t, y, zr(y) - dz]
    for (const s of [-1, 1]) quad(red, P(s, a, 0.4), P(s, b, 0.4), P(s, b, 0), P(s, a, 0), [s, 0, 0])
    quad(red, P(-1, a, 0), P(1, a, 0), P(1, b, 0), P(-1, b, 0))
    quad(red, P(-1, a, 0.4), P(-1, b, 0.4), P(1, b, 0.4), P(1, a, 0.4), [0, 0, -1])
  }
  const post = (x: number, y: number) => box(red, x - t, x + t, y - t, y + t, 0, zr(y) - 0.3, 'SENW')
  const xw = XW + t, xe = XE - t
  rafter(xw, YS, YR); rafter(xw, YR, YN); rafter(X0 - t, Y0, YN); rafter(XS - t, Y1, YN); rafter(xe, Y1, YN)
  for (const y of [YS + t, YR, YN - t]) post(xw, y)
  for (const x of [X0 - t, XS - t, xe]) post(x, YN - t)
  box(red, xw, xe, YN - 2 * t, YN, EAVE - 0.35, EAVE, 'SNTB')
  box(red, xw, X0, YS, YS + 2 * t, EAVE - 0.35, EAVE, 'SNTB')
  // Purlins, at half their real number.
  for (let y = YS + 2.5; y < YN - 1; y += 2.5) {
    const x1 = y < Y0 ? X0 : y < Y1 ? XS : xe
    box(pale, xw, x1, y - 0.07, y + 0.07, zr(y), zr(y) + 0.16, 'SNTB')
  }
  // The red awning over the patio's west side, on four posts.
  box(red, -10.4, -7.9, -2.3, 4.1, 3.0, 3.15, 'SENWTB')
  for (const x of [-10.3, -8.0]) for (const y of [-2.2, 4.0]) box(red, x - 0.07, x + 0.07, y - 0.07, y + 0.07, 0, 3.0, 'SENW')

  return {
    id: 'clt-common-market-south-end', name: 'Common Market South End', anchor: [-1.75, 1.0], height: RIDGE + 0.2,
    parts: [
      { part: wall, material: finish('market-siding', 0xd3d0c8) },
      { part: roof, material: PALETTE.roof },
      { part: win, material: PALETTE.window },
      { part: red, material: finish('market-red-steel', 0xb4625a) },
      { part: pale, material: PALETTE.trim },
    ],
  }
}

if (import.meta.main) await write(buildCommonMarket())
