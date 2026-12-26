/**
 * Market-Fire Engine House, Salem Square, Old Salem, Winston-Salem (1803, taken
 * down 1858, rebuilt on its foundations 1955): procedural, CC0-1.0.
 * bun generators/wsnc-market-fire-house.ts  (writes the low and detail GLBs)
 *
 * Map frame: x east, y north, z up, metres, turned to bearing -8, the axis of
 * OSM way/168186748. Origin: that outline's centroid (-80.241843, 36.087126).
 * Its front faces west onto Main Street. Elevation 0.
 *
 * Measured: USGS_LPC_NC_Phase4_Forsyth_2017_LAS_2019 (flown 2017) at 0.5 m.
 * Z() takes lidar metres above 249.45 m and subtracts B = 0.4, the lowest
 * ground at the walls (the square, on the east, is 0.4 m higher). Ridge 7.1,
 * eaves 4.3. The outline is close to the roof's edge, so the walls stand inside
 * it; the lidar roof sits 0.4 m east and 0.6 m south and the model keeps to OSM.
 * Measured from photos (a projective fit along the front): both arches, their
 * height, the eaves, the blind window in the north gable.
 *
 * Published: Old Salem Historic District National Historic Landmark nomination
 * (https://files.nc.gov/historic-preservation/nr/FY0009.pdf): one storey, two
 * bays, a wide round arch front and rear in each, another in the north end; a
 * blind window in the north gable, and in the south end one at the main level
 * and one in the gable; a kick at the eaves; stone foundation.
 *
 * Photos (evidence, all https://commons.wikimedia.org/wiki/File:...):
 *  Old_FIre_House,_Salem_Square,_Old_Salem,_Winston-Salem,_NC_(49036503022).jpg
 *  (west front), ..._(49036281196).jpg and ..._(49036503302).jpg (north-west),
 *  Warren LeMay, CC0
 * Roof: NC OneMap state orthophotos (terms: free and unrestricted use).
 * Look-only: none.
 *
 * Estimated: the south end and the rear (no photo; openings from the
 * nomination, sizes repeated from the photographed sides, the engine bay's
 * rear doors taken as shut like the front's). The north bay, the old meat
 * market, really is open and is modelled so. Nothing on it is lit at night.
 * Left out: brick bond and the dark-header chevron, the barrel, bench and
 * cupboard, the downpipe, the square's fence.
 */
import { Part } from './mesh'
import { PALETTE, finish } from './palette'
import { type XY, type Face, arc, archBand, archShape, extrudeShape, flatShape } from './sea-tacoma-union-station'
import { box } from './nash-tennessee-state-capitol'
import { prismY } from './ral-holy-name-of-jesus-cathedral'
import { bar, solid, writePair } from './wsnc-home-moravian-church'

const B = 0.4 // lidar metres (above 249.45) of the model's y = 0
const Z = (l: number) => l - B
const X = 3.2, Y = 4.8 // half the plan
const R = 1.0, SP = Z(2.7) // the arches: radius, springing
const YN = 1.7, YS = -2.3, YP = -0.1 // market arch, engine arch, the wall between the bays
const EAVE = Z(4.15)

function build(detail: boolean) {
  const brick = new Part(), tile = new Part(), trim = new Part(), stone = new Part(), dark = new Part()
  const W: Face = { o: [-X, 0, 0], n: [-1, 0] } // s = -y
  const E: Face = { o: [X, 0, 0], n: [1, 0] } // s = y
  const N: Face = { o: [0, Y, 0], n: [0, 1] } // s = -x
  const S: Face = { o: [0, -Y, 0], n: [0, -1] } // s = x
  const segs = detail ? 14 : 8, T = 0.22

  /** Up one jamb, over the arch and down the other, left to right. */
  const over = (s: number, r = R): XY[] => [[s - r, 0], ...arc(s, SP, r, 180, 0, segs), [s + r, 0]]
  /** The white lining of an opening, the brick arch over it, and the stone beside it. */
  const dress = (f: Face, s: number) => {
    solid(trim, f, archBand(s, SP, R - 0.07, R, 0, segs), -0.42, 0.03)
    extrudeShape(dark, f, archBand(s, SP, R, R + 0.3, SP, segs), 0, 0.03)
  }
  const footing = (f: Face, a: number, b: number, z: number) => extrudeShape(stone, f, bar(a, 0, b, z), 0, 0.07)

  // ============================================================ the long walls: brick outside, whitewash inside
  for (const f of [W, E]) {
    const k = f === W ? -1 : 1, a = k * YN, b = k * YS
    const arches = [a, b].sort((p, q) => p - q)
    solid(brick, f, [[-Y, 0], ...arches.flatMap((s) => over(s)), [Y, 0], [Y, EAVE], [-Y, EAVE]], -T, 0)
    const m0 = Math.min(k * YP, k * (Y - T)), m1 = Math.max(k * YP, k * (Y - T))
    solid(trim, f, [[m0, 0], ...over(a), [m1, 0], [m1, EAVE - 0.2], [m0, EAVE - 0.2]], -0.4, -T)
    dress(f, a); dress(f, b)
    const zf = f === W ? Z(0.95) : Z(1.2)
    footing(f, -Y - 0.07, arches[0] - R, zf); footing(f, arches[0] + R, arches[1] - R, zf); footing(f, arches[1] + R, Y + 0.07, zf)
    // the engine bay's double doors, boarded on the slant
    solid(trim, f, archShape(b, 2 * R - 0.1, 0, SP, segs), -0.3, -0.1)
    if (detail) {
      flatShape(stone, f, bar(b - 0.02, Z(0.65), b + 0.02, SP + R - 0.12), -0.055)
      for (const z of [Z(1.0), SP]) extrudeShape(trim, f, bar(b - R + 0.09, z - 0.05, b + R - 0.09, z + 0.05), -0.1, -0.06)
    }
    // white boxed eaves
    prismY(trim, -Y, Y, [[k * X, EAVE - 0.25], [k * (X + 0.1), EAVE - 0.25], [k * (X + 0.3), EAVE - 0.02], [k * (X + 0.32), EAVE + 0.12], [k * X, EAVE + 0.3]])
  }

  // ============================================================ the gable ends, each in two halves about its openings
  const line: XY[] = [[X, Z(4.45)], [2.3, Z(5.1)], [0, Z(6.98)]] // the brickwork under the roof
  const gable = (f: Face, open: boolean, blind: [number, number, number][]) => {
    for (const sg of [-1, 1]) {
      const p: XY[] = [[X, 0], ...line]
      // down the middle, round each blind window and the arch
      for (const [h, z0, z1] of [...blind].sort((q, r) => r[1] - q[1])) p.push([0, z1 + 0.16], [h * 0.55, z1 + 0.12], [h, z1], [h, z0], [0, z0])
      if (open) p.push(...arc(0, SP, R, 90, 0, segs / 2), [R, 0])
      else p.push([0, 0])
      solid(brick, f, p.map(([s, z]) => [sg * s, z] as XY), -T, 0)
    }
    for (const [h, z0, z1] of blind) {
      flatShape(dark, f, bar(-h, z0, h, z1 + 0.18), -0.1)
      solid(trim, f, bar(-h - 0.04, z0 - 0.13, h + 0.04, z0 + 0.02), -0.13, 0.05)
    }
    // white rake boards, bent at the kick
    for (const sg of [-1, 1]) {
      const rake: XY[] = [[0, Z(7.02)], [2.3, Z(5.14)], [3.55, Z(4.24)]]
      for (let i = 0; i < 2; i++) {
        const [u, v] = [rake[i], rake[i + 1]]
        solid(trim, f, [[sg * u[0], u[1]], [sg * v[0], v[1]], [sg * v[0], v[1] - 0.2], [sg * u[0], u[1] - 0.22]], -0.02, 0.1)
      }
    }
  }
  const upper: [number, number, number] = [0.5, Z(5.05), Z(6.2)]
  gable(N, true, [upper]); gable(S, false, [upper, [0.55, Z(1.7), Z(3.3)]])
  dress(N, 0)
  solid(trim, N, [[-X + T, 0], ...over(0), [X - T, 0], [X - T, EAVE - 0.2], [-X + T, EAVE - 0.2]], -0.4, -T)
  footing(N, -X, -R, Z(1.05)); footing(N, R, X, Z(1.05)); footing(S, -X, X, Z(1.05))

  // the market bay's back wall and ceiling
  box(trim, -X + T, YP - 0.2, X - T, YP, 0, EAVE - 0.2)
  box(trim, -X + T, YP - 0.2, X - T, Y - T, EAVE - 0.2, EAVE - 0.05)

  // ============================================================ the roof, kicked out at the eaves
  prismY(tile, -Y - 0.14, Y + 0.14, [
    [-3.62, Z(4.3)], [-2.3, Z(5.28)], [0, Z(7.15)], [2.3, Z(5.28)], [3.62, Z(4.3)],
    [3.6, Z(4.18)], [2.3, Z(5.13)], [0, Z(7.0)], [-2.3, Z(5.13)], [-3.6, Z(4.18)]])

  // ============================================================ picket gates
  if (detail) {
    /** One leaf from its hinge at s0, `dir` along the wall, d metres out; its pickets rise away from the hinge. */
    const leaf = (f: Face, s0: number, dir: number, d: number, z0: number) => {
      const w = 0.98, n = 5
      for (let i = 0; i < n; i++) {
        const s = s0 + dir * (0.06 + i * (w - 0.12) / (n - 1)), h = 2.35
        solid(trim, f, bar(s - 0.055, z0, s + 0.055, z0 + h + i * 0.05), d, d + 0.035)
      }
      for (const z of [0.4, 1.95]) { const a = s0, b = s0 + dir * w; solid(trim, f, bar(Math.min(a, b), z0 + z, Math.max(a, b), z0 + z + 0.13), d + 0.035, d + 0.075) }
      const a = s0 + dir * 0.08, b = s0 + dir * (w - 0.08), z = z0 + 0.53
      solid(trim, f, [[a, z], [a + dir * 0.13, z], [b, z + 1.42], [b - dir * 0.13, z + 1.42]], d + 0.035, d + 0.065)
    }
    // folded back against the front; shut across the rear, half shut in the north arch
    leaf(W, -YN - R - 0.05, -1, 0.09, Z(0.75)); leaf(W, -YN + R + 0.05, 1, 0.09, Z(0.75))
    leaf(E, YN - 0.96, 1, -0.2, Z(0.9)); leaf(E, YN + 0.96, -1, -0.2, Z(0.9)); leaf(N, 0.96, -1, -0.2, Z(0.9))
  }

  return [
    { part: brick, material: finish('salem-brick', 0xbb866b) },
    { part: dark, material: finish('shadowed-brick', 0x9b6b57) },
    { part: tile, material: finish('painted-shingle', 0x9a6357) },
    { part: trim, material: PALETTE.trim },
    { part: stone, material: finish('foundation-stone', 0xbdb5a8) },
  ]
}

if (import.meta.main) await writePair('wsnc-market-fire-house', 'Market-Fire Engine House', build, { bearing: -8, height: Z(7.15), replaces: ['way/168186748'] })
