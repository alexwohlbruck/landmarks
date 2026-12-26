/**
 * Cape Fear Museum, Market Street Campus, 814 Market Street, Wilmington, NC:
 * the museum's home from 1970 until the end of 2025, in a 1930s National
 * Guard armory enlarged about 1991. Low and detail models, procedural, CC0-1.0.
 *   bun generators/ilm-cape-fear-museum.ts
 *
 * STATUS. The museum has moved: its galleries here closed on 31 December 2025
 * and reopened at 230 Grace Street on 18 August 2026
 * (https://www.nhcgov.com/496/Project-Grace). New Hanover County keeps this
 * building, not open to the public, for the museum's collections, research
 * and exhibit work, and calls it the Market Street Campus
 * (https://www.nhcgov.com/2918/Market-Street-Campus). It sought designers to
 * refit it in 2026 (RFQ 26-0312); no change to the outside was found. The
 * county's pages refuse automated readers, so this was read from web search
 * results that summarise them (26 December 2026), not from the pages.
 *
 * Map frame: x east, y north, z up, metres, turned to bearing -4.5 (355.5).
 * Origin -77.938386, 34.235815. The code uses the lidar's own offsets and
 * heights; DX, DY and LIFT move them to the anchor and to y = 0, the lowest
 * ground, at the south-east corner. The ground rises 2 m to the west.
 *
 * IDENTITY. OSM way/746280301, unnamed, on the south side of Market Street at
 * the brick-paved side street; OSM's museum node 367912240 is beside it.
 *
 * MEASURED: USGS lidar NC_HurFlo_NOAA_14_2020 (flown 2020), 0.5 m grid, and
 * 0.25 m along the north front: every wall, the three projections on the west
 * half's front, the stepped north and east fronts of the east half, roofs
 * 10.6, 12.1 and 11.7 m, parapets 11.4 to 12.8 m (over ground_min).
 * PUBLISHED: 1935-37, H. Colvin Linthicum, architect
 * (https://ncarchitects.lib.ncsu.edu/buildings/B001636); WPA; museum from
 * 1970; reopened enlarged in January 1992 (https://www.ncpedia.org/cape-fear-museum).
 * SCALED from p1: the sign, the panel joints and the brick base. p1 is placed
 * on the Market Street front of the east half by the lidar: flanks 12.5 m
 * high, the bay between 0.2 m lower and set back, the oak at its right.
 * ESTIMATED: the glazed recess at the right of p1. Its glass, brick base and
 * lower joint are in p1 and its depth in the lidar; its head (an oak hides
 * it) and its mullions are guessed, and any door in it is not drawn.
 * DOUBTS: p1 is the ONLY open exterior photo found (Commons, Flickr; Openverse
 * was over its quota). Every other wall is plain, in p1's colour, although
 * the armory half may be brick; its doors and windows are not drawn. p1 is
 * from 2012, and the sign may have gone with the museum.
 * LEFT OUT: the sign's lettering, the vertical panel joints, the park and the
 * sheds west of the building, planting.
 *
 * Photo (evidence, Wikimedia Commons):
 *  p1 "Cape Fear Museum in Wilmington, NC IMG 4427.JPG", Billy Hathorn, CC BY-SA 3.0
 *     https://commons.wikimedia.org/wiki/File:Cape_Fear_Museum_in_Wilmington,_NC_IMG_4427.JPG
 * and USGS NAIP (public domain): white roofs.
 * Night: the glazed recess glows; no night photo was found.
 */
import { Part } from './mesh'
import { PALETTE, finish } from './palette'
import { type XY, extrudeShape, flatShape, prism, rect } from './sea-tacoma-union-station'
import { box, panel } from './nash-tennessee-state-capitol'
import { writeLod, slab, edgeFace } from './ilm-federal-courthouse'
import { block } from './ilm-skyline-center'

const DX = -18, DY = 22, LIFT = -1.1

function build(D: boolean) {
  const wall = new Part(), roof = new Part(), brick = new Part(), blue = new Part(), win = new Part(), joint = new Part()

  // the west half: a lower roof, a taller front with three projections
  block(wall, roof, [[-3.4, -44.4], [14.2, -44.4], [14.2, -1.3], [9.8, -1.3], [9.8, -2.2], [7.5, -2.2], [7.5, -0.4], [2.8, -0.4], [2.8, -2.4], [-0.3, -2.4], [-0.3, -1.4], [-3.4, -1.4]], 0, 10.5, 11.4, 0.4)
  // the front's parapet stands higher and is open to the roof behind (lidar)
  for (const [x0, y0, x1, y1] of [
    [-3.4, -5.5, -3, -1.4], [-3, -1.8, -0.3, -1.4], [-0.7, -2.8, -0.3, -1.8], [-0.3, -2.8, 2.8, -2.4], [2.8, -2.8, 3.2, -0.4], [3.2, -0.8, 7.5, -0.4],
    [7.1, -2.6, 7.5, -0.8], [7.5, -2.6, 9.8, -2.2], [9.8, -2.6, 10.2, -1.3], [10.2, -1.7, 14.2, -1.3], [13.8, -3.1, 14.2, -1.7],
  ]) box(wall, x0, y0, x1, y1, 11.4, 12.8)
  // the block at its north-west corner
  block(wall, roof, rect(-10.4, -12.9, -3.4, -3.4), 0, 12.1, 12.5)

  // the east half: stepped flanks on Market Street and on the side street
  const E: XY[] = [
    [14.2, -44], [38, -44], [38, -39.6], [37.4, -39.6], [37.4, -22.7], [39.9, -22.7], [39.9, -17.7], [39.4, -17.7], [39.4, -6.7], [39.8, -6.7],
    [39.8, -2.2], [34.9, -2.2], [34.9, -2.65], [27, -2.65], [27, -2.35], [22, -2.35], [20.6, -3.1],
  ]
  // over the glazed recess the roof runs out to the front; below, the wall stands back (p1, lidar)
  const LINTEL = 9.4
  prism(wall, null, [...E, [20.6, -5.3], [14.2, -5.3]], 0, LINTEL)
  block(wall, roof, [...E, [14.2, -3.1]], LINTEL, 11.7, 12.3, 0.55)
  {
    const f = edgeFace([20.6, -5.3], [14.2, -5.3])
    panel(win, f, 3.2, 6.2, 3.7, 9.2)
    slab(brick, f, 0, 6.4, 0, 3.6, 0, 0.1)
    if (D) { slab(wall, f, 0.1, 6.3, 5.15, 5.28, 0.06, 0.15); for (const s of [1.65, 3.2, 4.75]) slab(wall, f, s - 0.06, s + 0.06, 3.7, 9.2, 0.06, 0.15) }
    else slab(wall, f, 3.1, 3.3, 3.7, 9.2, 0.06, 0.15)
  }
  // the flanks stand 0.2 m over the bay between them (p1, lidar)
  box(wall, 34.9, -2.75, 39.8, -2.2, 12.3, 12.55)
  box(wall, 22, -2.9, 27, -2.35, 12.3, 12.55)
  if (D) box(roof, 24, -38.4, 26.6, -35.6, 11.6, 12.1)

  // the sign: a blue board with a wavy foot and two white waves (p1)
  const bay = edgeFace([34.9, -2.65], [27, -2.65])
  const foot: XY[] = [[1.48, 7.86], [2.05, 7.87], [2.6, 7.74], [3.2, 7.46], [3.75, 7.2], [4.3, 7.06], [4.9, 7.08], [5.6, 7.25], [6.47, 7.55]]
  extrudeShape(blue, bay, [...foot, [6.47, 10.75], [1.48, 10.75]], 0, 0.18)
  /** A white band (s, middle, thickness), tapering at its ends. */
  const wave = (pts: [number, number, number][]) => {
    for (let i = 0; i + 1 < pts.length; i++) {
      const [a, za, ha] = pts[i], [b, zb, hb] = pts[i + 1]
      flatShape(roof, bay, [[a, za - ha / 2], [b, zb - hb / 2], [b, zb + hb / 2], [a, za + ha / 2]], 0.23)
    }
  }
  if (D) wave([[1.48, 8.22, 0.06], [2.2, 8.5, 0.16], [3, 8.52, 0.22], [3.8, 8.2, 0.24], [4.6, 7.82, 0.24], [5.4, 7.72, 0.2], [6.47, 8.05, 0.12]])
  wave(D
    ? [[1.48, 8.08, 0.1], [2.05, 8.14, 0.18], [2.8, 8.0, 0.22], [3.6, 7.62, 0.24], [4.3, 7.36, 0.24], [5.1, 7.38, 0.2], [6.47, 7.78, 0.12]]
    : [[1.48, 8.12, 0.24], [2.4, 8.3, 0.4], [3.2, 8.1, 0.44], [4.2, 7.65, 0.44], [5.1, 7.55, 0.4], [6.47, 7.92, 0.28]])
  // the pale tag under its right half
  for (let i = 4; i < 8; i++) {
    const [a, b] = [foot[i], foot[i + 1]]
    extrudeShape(roof, bay, [[a[0], a[1] - 0.3], [b[0], b[1] - 0.3], b, a], 0, 0.14)
  }

  // the brick base and the panel joints of the same front (p1)
  const front: [XY, XY][] = [[[39.8, -2.2], [34.9, -2.2]], [[34.9, -2.65], [27, -2.65]], [[27, -2.35], [22, -2.35]], [[22, -2.35], [20.6, -3.1]]]
  for (const [a, b] of front) {
    const f = edgeFace(a, b), L = Math.hypot(a[0] - b[0], a[1] - b[1])
    slab(brick, f, 0, L, 0, 2.9, 0, 0.08)
    if (D) for (const z of [5.2, 7.9, 10.65]) {
      const spans: [number, number][] = a[0] === 34.9 && z > 7 ? [[0, 1.48], [6.47, L]] : [[0, L]]
      for (const [s0, s1] of spans) flatShape(joint, f, [[s0, z - 0.04], [s1, z - 0.04], [s1, z + 0.04], [s0, z + 0.04]], 0.03)
    }
  }

  for (const p of [wall, roof, brick, blue, win, joint]) for (let i = 0; i < p.pos.length; i += 3) {
    p.pos[i] += DX; p.pos[i + 1] = Math.max(0, p.pos[i + 1] + LIFT); p.pos[i + 2] -= DY
  }
  return writeLod('ilm-cape-fear-museum', 'Cape Fear Museum, Market Street Campus', [
    { part: wall, material: finish('cfm-panel', 0xd8d2c6) },
    { part: roof, material: finish('cfm-roof', 0xe6e8e7) },
    { part: brick, material: finish('cfm-brick', 0x9c7f70) },
    { part: blue, material: finish('cfm-sign-blue', 0x3f77bd) },
    { part: win, material: PALETTE.window },
    { part: joint, material: finish('cfm-joint', 0xb3ac9f) },
  ], { bearing: 355.5, height: 11.7, replaces: ['way/746280301'] }, D)
}
if (import.meta.main) { await build(false); await build(true) }
