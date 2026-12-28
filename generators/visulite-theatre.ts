/**
 * Visulite Theatre, Elizabeth, Charlotte (1938 Art Deco cinema, now a music
 * venue) — procedural, CC0-1.0.
 * bun generators/visulite-theatre.ts   (writes the low and the detail GLB)
 *
 * Map frame: x east, y north, z up, metres, placed at bearing 46°: the
 * model's +y runs back from Elizabeth Avenue along the outline's long side
 * (way/957552031, 13.6 × 38.3 m), so the street front is the model's south
 * face. The anchor is the outline's centroid; y = 0 is the front sidewalk (the
 * back lane is 0.8 m higher, and the walls sink into it).
 *
 * What makes it recognisable: the V-shaped black marquee over the middle of
 * the front, with a round-shouldered drum at its point, a white attraction
 * board on each wing and "VISULITE Theatre" standing on each; the black panel
 * behind it, the terracotta band under the parapet, and the two bricked-up
 * windows in terracotta frames.
 *
 * Lettering is the exception to "no lettering" in STYLE.md that the owner
 * asked for in the sign rework of 2026-12: the theatre's own name is lettered.
 * The attraction boards list changing shows and stay blank.
 *
 * Rework (2026-12, signs): the whole front is redrawn. The earlier one (a
 * square marquee on the west half, a silver eagle, a striped pier and a tall
 * blade) rested on look-only references and matches no photo found of this
 * building. The walls, the roof (5.1 m) and the parapet (6.7 m) are kept.
 *
 * Measured
 * - Front: photos 1 and 2 solved together for both cameras and the front's
 *   sizes (within 14 px on 1920; most under 5), the scale set by the lidar
 *   parapet and the real 14.8 m front. Marquee boards 3.85 × 0.82 m, their
 *   foot 3.17 m up; wings from 4.08 m off centre at the wall to 0.91 m at
 *   3 m out; drum top 4.53 m. The 2016 lidar has a marquee there too, its top
 *   4.2-4.5 m above the sidewalk.
 * - Letters: traced from photo 3, squared up on the board.
 * - Heights: USGS 3DEP lidar, NC Phase 4 Mecklenburg 2016.
 * - Roof: white, NC OneMap latest orthophoto.
 *
 * Doubts: the real front is 14.8 m wide in the lidar and the orthophoto, the
 * OSM outline 13.6. The outline is kept, as it is what the map hides; the
 * marquee has its real size and the wall panels beside it are narrower. The
 * photos are from March 2022, the newest open ones found. The depth of the
 * entrance recess is estimated. Night: the boards are lit from inside; the
 * name is unlit but for a small lamp on an arm (photo 3), drawn as a soft
 * floodlight.
 *
 * Photos (evidence), Norman Plant, 23 March 2022, CC BY 3.0:
 *  1 https://cinematreasures.org/theaters/4740/photos/436235 (front)
 *  2 https://cinematreasures.org/theaters/4740/photos/436236 (from the east)
 *  3 https://cinematreasures.org/theaters/4740/photos/436237 (east wing)
 * Look only: Cinema Treasures 286221 (1970s front) and 215802 (2000s);
 * Flickr 2743619908 (the boards lit at night, all rights reserved).
 */
import { strokes, Pen, type Pt } from './lettering'
import { Part, writeGlb, type V3 } from './mesh'
import { finish } from './palette'
import { box, flat, rect, shape, type Face } from './venue-kit'

const X0 = -6.8, X1 = 6.8, Y0 = -19.17, Y1 = 19.17
const Z_BODY = 5.1            // auditorium roof (lidar)
const Z_FRONT = 6.7           // front parapet (lidar)
const Z_BAND = 5.4            // foot of the terracotta band
const D = 0.5                 // depth of the parapet
const wall: Face = (u, v, w) => [u, Y0 - w, v]

// VISULITE, letter outlines in metres on the board's plane: u from the
// board's left end, v from its foot. Tall V and E, the rest hung from their
// tops. S and U are strokes.
const LETTERS: Pt[][] = [
  [[0.55, 1.55], [0.69, 1.55], [0.82, 1.09], [0.94, 1.55], [1.075, 1.55], [0.9, 0.93], [0.735, 0.93]], // V
  rect(1.156, 1.256, 1.2, 1.55),
  [[2.023, 1.55], [2.023, 1.2], [2.253, 1.2], [2.253, 1.28], [2.116, 1.28], [2.116, 1.55]], // L
  rect(2.337, 2.437, 1.2, 1.55),
  [[2.5, 1.55], [2.5, 1.475], [2.593, 1.475], [2.593, 1.2], [2.698, 1.2], [2.698, 1.475], [2.784, 1.475], [2.784, 1.55]], // T
  [[2.867, 1.55], [2.867, 0.94], [3.272, 0.94], [3.272, 1.03], [3, 1.03], [3, 1.19], [3.223, 1.19], [3.223, 1.292],
    [3, 1.292], [3, 1.443], [3.251, 1.443], [3.251, 1.55]], // E
]
const curves = (n: number) => new Pen()
  .moveTo([1.553, 1.468]).cubicTo([1.51, 1.525], [1.385, 1.53], [1.383, 1.45], n).cubicTo([1.383, 1.375], [1.53, 1.385], [1.53, 1.3], n)
  .cubicTo([1.525, 1.225], [1.4, 1.235], [1.352, 1.285], n)                                          // S
  .moveTo([1.721, 1.55]).lineTo([1.721, 1.33]).cubicTo([1.721, 1.225], [1.881, 1.225], [1.881, 1.33], n + 1).lineTo([1.881, 1.55]) // U
  .paths
// "Theatre", a flowing brush script on the plate under ISULIT.
const script = new Pen()
  .moveTo([1.66, 1.075]).lineTo([1.628, 1.095]).quadTo([1.63, 1.115], [1.74, 1.137], 3).lineTo([1.672, 0.995])  // T
  .moveTo([1.79, 1.14]).lineTo([1.735, 1]).lineTo([1.735, 1.02]).quadTo([1.8, 1.09], [1.815, 1.07], 3).quadTo([1.78, 0.985], [1.835, 1.015], 3)  // h
  .lineTo([1.88, 1.05]).quadTo([1.89, 1.095], [1.86, 1.07], 3).quadTo([1.81, 0.98], [1.9, 1.01], 4)  // e
  .moveTo([1.98, 1.065]).quadTo([1.915, 1.08], [1.912, 1.02], 3).quadTo([1.93, 0.99], [1.975, 1.05], 3).quadTo([1.945, 0.985], [2, 1.02], 3)  // a
  .lineTo([2.065, 1.138]).lineTo([2.02, 1.01]).quadTo([2.04, 0.99], [2.075, 1.075], 4).lineTo([2.115, 1.065]).quadTo([2.075, 0.98], [2.13, 1.01], 3)  // t, r
  .lineTo([2.185, 1.045]).quadTo([2.18, 1.095], [2.145, 1.05], 3).quadTo([2.135, 0.97], [2.215, 1.03], 4)  // e
  .moveTo([2.015, 1.09]).lineTo([2.065, 1.09])
  .paths

function build(detail: boolean) {
  const paint = new Part(), red = new Part(), black = new Part(), white = new Part(), board = new Part()

  // The auditorium: a plain painted box under a flat white roof.
  box(paint, X0, X1, Y0 + D, Y1, 0, Z_BODY, 'ENW')
  flat(white, [X0, Y0 + D, Z_BODY], [X1, Y0 + D, Z_BODY], [X1, Y1, Z_BODY], [X0, Y1, Z_BODY], [0, 0, 1])
  // The front parapet's ends, back and coping.
  box(paint, X0, X1, Y0, Y0 + D, 0, Z_BAND, 'EW')
  box(red, X0, X1, Y0, Y0 + D, Z_BAND, Z_FRONT - 0.12, 'SEW')
  box(paint, X0, X1, Y0, Y0 + D, Z_BODY, Z_FRONT - 0.12, 'N')
  box(paint, X0 - 0.04, X1 + 0.04, Y0 - 0.06, Y0 + D + 0.04, Z_FRONT - 0.12, Z_FRONT, 'SENWTB')

  // The front wall, open in the middle for the entrance recess.
  const R = 3.88, ZR = 3.05, A = 4.23, IN = 1.3, RB = 2.9
  shape(paint, wall, rect(X0, -R, 0, Z_BAND), 0)
  shape(paint, wall, rect(R, X1, 0, Z_BAND), 0)
  shape(paint, wall, rect(-R, R, ZR, Z_BAND), 0)
  shape(black, wall, rect(-A, A, ZR, Z_BAND), 0.015)
  for (const s of [-1, 1]) {
    shape(black, wall, rect(s * A, s * X1, 3.15, 3.37), 0.015)
    // The bricked-up window, brick in a terracotta frame.
    if (detail) shape(red, wall, rect(s * 4.55, s * 6.4, 0.46, 2.62), 0.05, 0)
    else shape(red, wall, rect(s * 4.55, s * 6.4, 0.46, 2.62), 0.02)
    // The recess's splayed side.
    flat(paint, [s * R, Y0, 0], [s * RB, Y0 + IN, 0], [s * RB, Y0 + IN, ZR], [s * R, Y0, ZR], [-s, -0.6, 0])
  }
  const inner: Face = (u, v, w) => [u, Y0 + IN - w, v]
  shape(paint, inner, rect(-RB, RB, 0, ZR), 0)
  shape(black, inner, rect(-2.05, 2.05, 0, 2.3), 0.02)
  flat(black, [-R, Y0, ZR], [R, Y0, ZR], [RB, Y0 + IN, ZR], [-RB, Y0 + IN, ZR], [0, 0, -1])
  if (detail) {
    for (const u of [-1.45, -0.45, 0.55]) shape(board, inner, rect(u - 0.12, u + 0.12, 2.5, 2.74), 0.06)
    // Joints between the four door leaves, and the box-office window.
    for (const u of [-1.02, 0, 1.02]) shape(paint, inner, rect(u - 0.02, u + 0.02, 0, 2.25), 0.035)
    const e = (t: number): [number, number] => [R + (RB - R) * t - 0.012, Y0 + IN * t - 0.01]
    const [a, b] = [e(0.3), e(0.75)]
    flat(black, [...a, 1.05], [...b, 1.05], [...b, 1.85], [...a, 1.85], [-1, -0.6, 0])
    // Black bars on the white-grey corner pier at the west end.
    for (let i = 0; i < 12; i++) shape(black, wall, rect(X0, X0 + 0.36, 0.35 + i * 0.4, 0.47 + i * 0.4), 0.015)
  }

  // The marquee: two wings meeting in a flat-faced drum. Each wing's face runs
  // from P (by the drum) to Q (by the wall).
  const P: Pt = [0.91, -2.9], Q: Pt = [4.08, -0.72], L = Math.hypot(Q[0] - P[0], Q[1] - P[1])
  const d: Pt = [(Q[0] - P[0]) / L, (Q[1] - P[1]) / L]
  const Z0 = 3.02, Z1 = 4.1, ZB = 3.17
  const along = (t: number): Pt => [P[0] + d[0] * t, P[1] + d[1] * t]
  const nose = along(-0.33), end = along(L + 0.14)
  const half: Pt[] = [nose, end, [end[0] + 0.05, 0]]
  const ring: Pt[] = [...half, ...half.map(([x, y]): Pt => [-x, y]).reverse()]
  ring.forEach((a, i) => {
    const b = ring[(i + 1) % ring.length]
    if (a[1] === 0 && b[1] === 0) return // against the wall
    flat(black, [a[0], Y0 + a[1], Z0], [b[0], Y0 + b[1], Z0], [b[0], Y0 + b[1], Z1], [a[0], Y0 + a[1], Z1], [b[1] - a[1], a[0] - b[0], 0])
  })
  for (const [z, up] of [[Z1, 1], [Z0, -1]]) shape(black, (u, v, w) => [u, Y0 + v, z + up * w], ring, 0)

  // Each wing read from the street: (u, v, w) from the left end of its board.
  const east: Face = (u, v, w) => [P[0] + d[0] * u + d[1] * w, Y0 + P[1] + d[1] * u - d[0] * w, ZB + v]
  const west: Face = (u, v, w) => [-Q[0] + d[0] * u - d[1] * w, Y0 + Q[1] - d[1] * u - d[0] * w, ZB + v]
  for (const f of [east, west]) {
    const drum = f === east ? -0.33 : L + 0.33, dir = f === east ? 1 : -1
    // The drum's rounded shoulder, a quarter round falling onto the wing.
    const n = detail ? 7 : 3, ear: Pt[] = [[drum, Z1 - ZB]]
    for (let i = 0; i <= n; i++) {
      const a = Math.PI / 2 * i / n
      ear.push([drum + dir * 0.55 * Math.cos(a), Z1 - ZB + 0.45 * Math.sin(a)])
    }
    shape(black, f, ear, 0.03, -0.95, true)
    // The attraction board, blank, in its white frame.
    if (detail) {
      shape(white, f, rect(0, L, 0, 0.82), 0.07, 0)
      shape(board, f, rect(0.06, L - 0.06, 0.06, 0.76), 0.08)
    } else shape(board, f, rect(0, L, 0, 0.82), 0.05)
    // The plate under the short letters, then the name.
    shape(black, f, rect(1.09, 2.78, Z1 - ZB, 1.2), 0, -0.04, true)
    if (detail) {
      for (const l of LETTERS) shape(white, f, l, 0.04, -0.03, true)
      strokes(white, curves(4), { width: 0.095, depth: 0.07, back: true, place: (u, v, w) => f(u, v, w - 0.03) })
      strokes(white, script, { width: 0.022, depth: 0.02, flat: true, place: f })
    } else {
      for (const l of LETTERS) shape(white, f, l, 0.02)
      strokes(white, curves(2), { width: 0.1, depth: 0.02, flat: true, place: f })
    }
  }
  // The drum itself.
  box(black, -nose[0], nose[0], Y0 + nose[1] - 0.02, Y0 + nose[1] + 0.95, Z1, Z1 + 0.45, 'SNT')
  // Silver fluted ends beside the wall.
  for (const s of [-1, 1]) {
    const a = s > 0 ? 4.26 : -4.44
    box(white, a, a + 0.18, Y0 - 0.42, Y0, 2.92, 4.2, 'SEWTB')
    if (detail) box(white, a + 0.03, a + 0.15, Y0 - 0.52, Y0 - 0.42, 2.85, 3.95, 'SEWTB')
  }

  return [
    { part: paint, material: finish('visulite-paint', 0xa9b7be) },
    { part: red, material: finish('visulite-terracotta', 0xb9685a) },
    { part: black, material: finish('visulite-black', 0x4a4f57) },
    {
      part: white,
      material: {
        ...finish('visulite-white', 0xeceef0),
        // The lamp on the name; the roof and the frames stay dark.
        floodlight: (p: V3, n: V3) => (p[1] < Y0 - 0.6 && p[2] > ZB + 0.9 && Math.abs(n[2]) < 0.5 ? 0.6 : 0),
      },
    },
    { part: board, material: finish('neon-visulite-board', 0xf6f3ea) },
  ]
}

for (const [suffix, detail, limit] of [['', false, 1500], ['.detail', true, 5000]] as const) {
  const parts = build(detail)
  const triangles = parts.reduce((s, { part }) => s + part.triangles, 0)
  if (triangles > limit) throw new Error(`Triangle budget exceeded: ${triangles}`)
  const glb = writeGlb('Visulite Theatre', parts, {
    license: 'CC0-1.0', frame: 'Y up, -Z north, +X east, metres; origin at the ground anchor',
    bearing: 46, osm: 'way/957552031', height: Z_FRONT,
  })
  const out = new URL(`../models/visulite-theatre${suffix}.glb`, import.meta.url).pathname
  await Bun.write(out, glb)
  console.log(`${out}: ${triangles} triangles, ${glb.length} bytes; ${parts.map(({ part, material }) => `${material.name} ${part.triangles}`).join(', ')}`)
}
