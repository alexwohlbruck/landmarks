/**
 * Roosevelt Island Bridge (1955, as the Welfare Island Bridge; Knappen-Tippetts-
 * Abbett-McCarthy, consulting engineers) - procedural, CC0-1.0, no textures. Low
 * and detail models.
 * bun generators/nyc-roosevelt-island-bridge.ts
 *
 * The whole of its OSM outline as one placement: the vertical-lift truss span over
 * the East River's east channel, its two towers, the short deck to the island's
 * garage ramps, and the girder approach down to 36th Avenue in Queens as far as
 * its first walled ramp. The span is down, as it almost always is. The spiral
 * ramps on the island lie outside the outline and stay with the map. The helpers at
 * the top are shared with nyc-wards-island-bridge.ts and nyc-cross-bay-bridge.ts, so
 * merge this one first.
 *
 * What makes it itself: two open towers under plated heads whose landward side
 * curves over like a hood; a long low truss with a bowed top chord; all of it
 * dark red; the caged footway along the north side only.
 *
 * Frame: x across (+x north-east, the footway's side), y along it towards the
 * island, z up, metres; origin midway between the towers, on the water. Bearing
 * 304.33, the line of the truss chords and towers in the lidar, measured in the
 * map's own mercator frame (src/roadways.ts, planFrame).
 *
 * Heights: z = NAVD88 + 1.63 (`nav`): the map lays the river at -1.63, and takes the
 * model for one whose feet follow its terrain, so it stands there without a sink.
 * Feet on land run down to the map's own terrain (Mapterhorn). The map owns the road; the footway's surface is the model's.
 * Roadway built to (NAVD88, lidar): `ROAD`, 14.25 at midspan, 13.55 in the towers,
 * 12.05 over the shore pier, 9.72 at the outline's Queens end, 13.05 at the island.
 *
 * Measured (USGS 3DEP lidar, NY_NewYorkCity, flown March-April 2014, every return
 * within 14 m of the outline): the heads' curve, 51.4 m at its top, plates down to
 * 41.4; tower legs, braces' levels (33.5, 24, 19.2) and the balconies; the top
 * chord at every panel point, 12 panels of 10.72 m; portal and sway struts; the
 * footway, 0.5 m over the road, and its cage; deck edges; pier tops, 10.75; the
 * fenders' plan and height; the shore pier's plinth; signal platforms; masts.
 * Placed from a photo: the two steel bents at y = -136.5 and -153.5 and the
 * abutment at -170.5, by the projective scale of the truss's panels along the deck.
 * Estimated from photos: members' sizes, girders' depths, the cab over the road,
 * the counterweight, the shore pier's columns, the hoods' feet.
 * Published (https://en.wikipedia.org/wiki/Roosevelt_Island_Bridge): lift span 418 ft
 * (127.4 m; 128.6 m between bearings here), opened 18 May 1955.
 *
 * Colour: repainted in the 2010-12 rehabilitation. The new paint was a bright
 * crimson (2010 and 2012 photos); by 2019 and in the sun it is a duller, browner
 * red, and that is the one used, lightened to the palette.
 *
 * OSM: outline way/395985758; piers way/1016496518 (island), way/1016496519.
 *
 * Photos (https://commons.wikimedia.org/wiki/File:<title>), all evidence:
 * - "Roosevelt Island Bridge from the south (41860).jpg" and "... from the north
 *   (41835).jpg", "... (41831).jpg", Rhododendrites, CC BY-SA 4.0: both flanks;
 * - "RI Bridge from east zoom jeh.jpg", Jim.henderson, CC BY-SA 4.0, 2019: the
 *   Queens tower's landward face, the approach;
 * - "RI Bridge closeup jeh.jpg", Jim.henderson, CC0: the island tower and cab;
 * - "Welfare Island Bridge - Roosevelt Island, New York - 8066376843.jpg",
 *   "... 8066379418.jpg", "... 8066381810.jpg", Dougtone, CC BY-SA 2.0, 2012: the
 *   Queens approach, the underside and piers, the roadway and footway;
 * - "View from Roosevelt Island 017.jpg", Kidfly182, CC BY 4.0, March 2026: the
 *   bridge today.
 * No look-only source was used.
 *
 * Night: no open photo shows the bridge lit after dark. Its street lamps and the
 * lamps under the sway struts are drawn as lamps and nothing is floodlit.
 *
 * Left out: the traffic gates' raised arms, power cables, ladders and maintenance
 * cradles, signs. Doubts: the bents' places (about 1 m); the lamps' spacing on the
 * span; the Queens cab, half hidden in every photo, drawn like the island's.
 */
import { Part, writeGlb, type V3 } from './mesh'
import { finish, PALETTE, type Swatch } from './palette'
import { beam, countParts } from './nyc-manhattan-bridge'
import { band, bead, piecewise, stations, strip } from './bridge-kit'
import { block, poly, solid } from './nyc-triborough-bridge'

type P2 = [number, number]
const UP: V3 = [0, 0, 1], DOWN: V3 = [0, 0, -1]

// ---- Shared with nyc-wards-island-bridge and nyc-cross-bay-bridge ----------------------------------------------

export type Kit = { steel: Part; second: Part; shade: Part; stone: Part; walk: Part; window: Part; lamp: Part; detail: boolean }
export const newKit = (detail: boolean): Kit => ({ steel: new Part(), second: new Part(), shade: new Part(), stone: new Part(), walk: new Part(), window: new Part(), lamp: new Part(), detail })

/** A member: a square bar in the detail model, a flat strip facing `n` in the low one. */
export function member(k: Kit, p: Part, a: V3, b: V3, w: number, n: V3, d = w * 0.8) {
  if (k.detail) beam(p, a, b, w, d, n)
  else strip(p, a, b, w * 1.15, n)
}

/** A wall standing on `foot(x, y)`: a plan ring, counter-clockwise from above, up to z1, its sides split every 3 m. */
export function footed(p: Part, ring: P2[], foot: (x: number, y: number) => number, z1: number, lid = true) {
  const c: P2 = [ring.reduce((s, q) => s + q[0], 0) / ring.length, ring.reduce((s, q) => s + q[1], 0) / ring.length]
  ring.forEach((a, i) => {
    const b = ring[(i + 1) % ring.length], n = Math.max(1, Math.ceil(Math.hypot(b[0] - a[0], b[1] - a[1]) / 3))
    const flat = foot(...a) === foot(...b) && foot((a[0] + b[0]) / 2, (a[1] + b[1]) / 2) === foot(...a), m = flat ? 1 : n
    const at = (t: number): P2 => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]
    for (let j = 0; j < m; j++) {
      const [u, v] = [at(j / m), at((j + 1) / m)]
      poly(p, [[...u, foot(...u)], [...v, foot(...v)], [...v, z1], [...u, z1]], [(a[0] + b[0]) / 2 - c[0], (a[1] + b[1]) / 2 - c[1], 0])
    }
  })
  if (lid) poly(p, ring.map(([x, y]) => [x, y, z1] as V3), UP)
}

/** A plan ring with rounded short ends: half width hx, half depth hy about (x, y). */
export function rounded(x: number, y: number, hx: number, hy: number, n = 6): P2[] {
  const out: P2[] = [], w = hx - hy * 0.75
  for (const s of [1, -1]) for (let i = 0; i <= n; i++) { const a = -Math.PI / 2 + (Math.PI * i) / n; out.push([x + s * (w + hy * 0.75 * Math.cos(a)), y + s * hy * Math.sin(a)]) }
  return out
}

/** Write a bridge's two models, held to their budgets. */
export async function save(id: string, name: string, colours: { steel: Swatch; second?: Swatch; shade: Swatch; stone: Swatch; lamp?: Swatch }, make: (k: Kit) => void, extras: Record<string, unknown>) {
  for (const detail of [false, true]) {
    const k = newKit(detail)
    make(k)
    const parts = [
      { part: k.steel, material: { ...colours.steel, doubleSided: true } }, { part: k.second, material: { ...(colours.second ?? colours.steel), doubleSided: true } }, { part: k.shade, material: { ...colours.shade, doubleSided: true } }, { part: k.stone, material: colours.stone },
      { part: k.walk, material: finish('path', 0xb9b2a6) }, { part: k.window, material: PALETTE.window }, { part: k.lamp, material: colours.lamp ?? { name: 'lamp', color: 0xc9c4b8 } },
    ].filter((p) => p.part.triangles)
    const n = countParts(parts), glb = writeGlb(name, parts, { license: 'CC0-1.0', ...extras }), file = `${id}${detail ? '.detail' : ''}.glb`
    console.log(`${file}: ${n} triangles, ${glb.length} bytes;`, parts.map((p) => `${p.material.name} ${p.part.triangles}`).join(', '))
    if (n > (detail ? 40000 : 6500) || glb.length > (detail ? 1_500_000 : 250_000)) throw new Error(`${file} is over budget`)
    await Bun.write(new URL(`../models/${file}`, import.meta.url), glb)
  }
}

// ---- Measured -------------------------------------------------------------------------

const nav = (h: number) => h + 1.63
/** The roadway's crown, [y, NAVD88]. */
const ROAD: P2[] = [[-180, 9.65], [-164, 10.27], [-146, 10.95], [-128, 11.67], [-110, 12.37], [-92, 12.96], [-80, 13.27], [-68, 13.52], [-56, 13.75], [-44, 13.94],
  [-32, 14.09], [-20, 14.18], [0, 14.25], [20, 14.18], [32, 14.07], [44, 13.92], [56, 13.72], [68, 13.53], [80, 13.26], [88, 13.03]]
const road = piecewise(ROAD.map(([y, z]) => [y, nav(z)]))
/** How far the approach's middle lies aside: it curves off past y = -145. */
const aside = piecewise([[-180, 2.0], [-172, 1.15], [-160, 0.55], [-145, 0], [0, 0]])
/** The map's terrain at both landings, NAVD88, [y, height], nearly the same across the deck. */
const landQ = piecewise([[-184, 4.4], [-176, 3.9], [-140, 3.8], [-136, 3.4], [-132, 1.7], [-128, 0], [-124, -1.3], [-120, -1.63]])
const landI = piecewise([[74, -1.63], [76, -0.3], [78, 1.1], [80, 2.3], [82, 2.9], [90, 3.4]])
const land = (_: number, y: number) => Math.max(0, nav((y < 0 ? landQ : landI)(y)))

const TX = 5.95, PANEL = 10.72, END = 64.3
const CHORD = [29.16, 29.14, 28.78, 28.38, 27.17, 25.93, 24.4]
const chord = (i: number) => nav(CHORD[Math.abs(i)])
const RF = 65.55, LF = piecewise([[13, 74.85], [33.5, 74.6], [41.4, 73.9]])
const HEAD: P2[] = [[65, 41.4], [74.35, 41.4], [74.1, 43.6], [73.5, 45.6], [72.6, 47.6], [71.5, 49.2], [70.2, 50.4], [68.8, 51.15], [67.5, 51.4], [66.2, 51.1], [65, 50.4]]
const HOOD: P2[] = [[65, 44.3], [63.3, 44.3], [63.3, 47.2], [63.6, 48.2], [64.2, 48.95], [65, 49.4]]

// ---- The lift span ----------------------------------------------------------------------

function span(k: Kit) {
  const side: V3 = [1, 0, 0], at = (x: number, i: number, top: boolean): V3 => [x, i * PANEL, top ? chord(i) - 0.35 : road(i * PANEL) - 0.95]
  for (const s of [-1, 1]) {
    const x = s * TX
    for (let i = -6; i < 6; i++) {
      beam(k.steel, at(x, i, true), at(x, i + 1, true), 0.75, 0.6, side)
      // Apexes stand at the odd panel points: diagonals rise to them from the even ones.
      const up = i % 2 !== 0
      member(k, k.steel, at(x, i, up), at(x, i + 1, !up), Math.abs(i + 0.5) > 5 ? 0.75 : 0.6, side)
      if (Math.abs(i) < 6) member(k, k.steel, at(x, i, true), at(x, i, false), 0.45, side)
    }
    const ys = stations(-END, END, PANEL * (k.detail ? 1 : 2))
    // The bottom chord, deep enough to hide the floor behind it.
    band(k.steel, x - s * 0.3, x + s * 0.3, ys, (y) => road(y) - 0.1, (y) => road(y) - 1.85, { out: true, in: k.detail, top: true, bottom: true, ends: true })
  }
  for (let i = -5; i <= 5; i++) {
    const y = i * PANEL, z = chord(i) - 0.35, a = Math.abs(i), low = nav(a === 5 ? 24.2 : a === 4 ? 22.2 : 23.8)
    member(k, k.steel, [-TX, y, z], [TX, y, z], 0.5, UP)
    if (!k.detail) strip(k.steel, [-TX, y, z - 0.3], [TX, y, z - 0.3], 0.8, [0, 1, 0])
    if (a < 5) {
      beam(k.steel, [-TX, y, low], [TX, y, low], 0.35, 0.3, UP)
      if (k.detail) for (const s of [-1, 1]) { beam(k.steel, [s * TX, y, low], [s * 2, y, z], 0.28, 0.24, [0, 1, 0]); beam(k.steel, [0, y, low], [s * 2, y, z], 0.28, 0.24, [0, 1, 0]) }
      if (k.detail && a % 2 === 0) for (const s of [-1, 1]) bead(k.lamp, [s * 3, y, low - 0.35], 0.3)
    }
    // Top laterals.
    if (i < 5) {
      const z2 = chord(i + 1) - 0.35
      member(k, k.steel, [-TX, y, z], [TX, y + PANEL, z2], 0.35, UP)
      if (k.detail) member(k, k.steel, [TX, y, z], [-TX, y + PANEL, z2], 0.35, UP)
    }
  }
  for (const s of [-1, 1]) {
    // The portal across the inclined end posts, and the last bay's struts to the tower.
    const f = (t: number): [number, number] => [s * (END - PANEL * t), road(END) - 0.95 + (chord(5) - 0.35 - road(END) + 0.95) * t]
    const [y, z] = f(0.66)
    member(k, k.steel, [-TX, y, z], [TX, y, z], 0.5, UP)
    if (k.detail) for (const e of [-1, 1]) { const [v, w] = f(1); beam(k.steel, [0, y, z], [e * TX, v, w], 0.35, 0.3, UP); beam(k.steel, [e * TX, v, w], [-e * TX, s * END, chord(6) - 0.35], 0.35, 0.3, UP) }
    member(k, k.steel, [-TX, s * END, chord(6) - 0.35], [TX, s * END, chord(6) - 0.35], 0.6, UP)
  }
  // The floor under the open grating: a soffit, floor beams at every panel point, laterals below.
  deckUnder(k, -END, END, -TX, TX, -0.5, -1)
  if (k.detail) for (let i = -6; i <= 6; i++) {
    const y = i * PANEL * 0.999, z = road(y)
    for (const e of [-0.2, 0.2]) poly(k.shade, [[-TX, y + e, z - 1], [TX, y + e, z - 1], [TX, y + e, z - 1.9], [-TX, y + e, z - 1.9]], [0, e, 0])
    poly(k.shade, [[-TX, y - 0.2, z - 1.9], [TX, y - 0.2, z - 1.9], [TX, y + 0.2, z - 1.9], [-TX, y + 0.2, z - 1.9]], DOWN)
    if (i < 6) for (const s of [-1, 1]) strip(k.shade, [-s * TX, y, z - 1.85], [s * TX, y + PANEL, road(y + PANEL) - 1.85], 0.3, DOWN)
  }
}

/** A deck's body under the road: its top (half hidden by the map's road) and its soffit. */
function deckUnder(k: Kit, y0: number, y1: number, x0: number, x1: number, top: number, bot: number) {
  const ys = stations(y0, y1, k.detail ? 8 : 18)
  for (let i = 0; i + 1 < ys.length; i++) {
    const q = (y: number, x: number, dz: number): V3 => [aside(y) + x, y, road(y) + dz], [a, b] = [ys[i], ys[i + 1]]
    poly(k.shade, [q(a, x0, top), q(a, x1, top), q(b, x1, top), q(b, x0, top)], UP)
    poly(k.shade, [q(a, x0, bot), q(a, x1, bot), q(b, x1, bot), q(b, x0, bot)], DOWN)
  }
}

/** A railing or fascia along the deck, x from the deck's middle, heights over the road. */
function run(k: Kit, p: Part, y0: number, y1: number, x: number, lo: number, hi: number, step = k.detail ? 8 : 18) {
  const ys = stations(y0, y1, step)
  for (let i = 0; i + 1 < ys.length; i++) {
    const [a, b] = [ys[i], ys[i + 1]], q = (y: number, dz: number): V3 => [aside(y) + x, y, road(y) + dz]
    poly(p, [q(a, lo), q(b, lo), q(b, hi), q(a, hi)], [Math.sign(x), 0, 0])
  }
}

/** The low railing beside the traffic. */
function railing(k: Kit, y0: number, y1: number, x: number, h = 1.4) {
  if (!k.detail) {
    run(k, k.steel, y0, y1, x, h - 0.75, h)
    for (const y of stations(y0, y1, 9)) strip(k.steel, [aside(y) + x, y, road(y)], [aside(y) + x, y, road(y) + h], 0.35, [1, 0, 0])
    return
  }
  for (const z of [0.55, 0.85, 1.15]) run(k, k.steel, y0, y1, x, z - 0.06, z + 0.06)
  run(k, k.steel, y0, y1, x, h - 0.14, h)
  for (const y of stations(y0, y1, 2.3)) strip(k.steel, [aside(y) + x, y, road(y) - 0.3], [aside(y) + x, y, road(y) + h], 0.16, [1, 0, 0])
}

/** The footway from x0 to x1 beside the road, `rise` over it, with its curved cage. */
function footway(k: Kit, y0: number, y1: number, x0: number, x1: number, rise: number, brackets = 0) {
  const ys = stations(y0, y1, k.detail ? 8 : 18), q = (y: number, x: number, dz: number): V3 => [aside(y) + x, y, road(y) + rise + dz]
  for (let i = 0; i + 1 < ys.length; i++) {
    const [a, b] = [ys[i], ys[i + 1]]
    poly(k.walk, [q(a, x0, 0), q(a, x1, 0), q(b, x1, 0), q(b, x0, 0)], UP)
    poly(k.shade, [q(a, x0, -0.35), q(a, x1, -0.35), q(b, x1, -0.35), q(b, x0, -0.35)], DOWN)
    poly(k.steel, [q(a, x0, 0), q(b, x0, 0), q(b, x0, -0.6), q(a, x0, -0.6)], [-1, 0, 0])
  }
  run(k, k.steel, y0, y1, x1, rise - 0.6, rise + 0.12)
  const cage: P2[] = [[x1, 0.1], [x1, 1.5], [x1 - 0.25, 2.05], [x1 - 0.95, 2.35]]
  if (!k.detail) { run(k, k.steel, y0, y1, x1, rise + 1, rise + 1.35); run(k, k.steel, y0, y1, x1 - 0.2, rise + 1.95, rise + 2.25); for (const y of stations(y0, y1, 9)) strip(k.steel, q(y, x1, 0), q(y, x1 - 0.2, 2.1), 0.35, [1, 0, 0]); return }
  for (const z of [0.45, 0.8, 1.2]) run(k, k.steel, y0, y1, x1, rise + z - 0.07, rise + z + 0.07)
  for (let i = 0; i + 1 < ys.length; i++) for (const [x, z] of [cage[2], cage[3]]) strip(k.steel, q(ys[i], x, z), q(ys[i + 1], x, z), 0.16, [1, 0, 1])
  run(k, k.steel, y0, y1, x0 + 0.05, rise + 1.0, rise + 1.12)
  for (const y of stations(y0, y1, 2.68)) for (let j = 0; j < 3; j++) strip(k.steel, q(y, ...cage[j]), q(y, ...cage[j + 1]), 0.15, [0, 1, 0])
  if (brackets) for (const y of stations(y0, y1, brackets)) poly(k.steel, [q(y, x0 - 0.6, -0.35), q(y, x1, -0.35), q(y, x1, -0.6), q(y, x0 - 0.6, -2.1)], [0, 1, 0])
}

// ---- Towers -------------------------------------------------------------------------------

/** One tower, s = -1 in Queens, 1 at the island. `Y` measures away from midspan. */
function tower(k: Kit, s: number) {
  const det = k.detail, p = (x: number, Y: number, z: number): V3 => [x, s * Y, nav(z)]
  const out = (Y: number): V3 => [0, s * Y, 0], W = 0.62
  // Legs: the river ones plumb, the landward ones leaning in.
  for (const e of [-1, 1]) {
    solid(k.steel, legRing(p, e, RF, 0.5, 10.9), legRing(p, e, RF, 0.45, 41.5), [false, false])
    const zs = [10.9, 33.5, 41.5]
    for (let i = 0; i < 2; i++) solid(k.steel, legRing(p, e, LF(zs[i]), 0.5, zs[i]), legRing(p, e, LF(zs[i + 1]), 0.45, zs[i + 1]), [false, false])
    // The flanks: struts, and one diagonal a bay from the landward leg down to the river leg.
    const x = e * TX, side: V3 = [e, 0, 0]
    for (const [z, w] of [[33.5, 0.7], [24.1, 0.95]]) member(k, k.steel, p(x, RF, z), p(x, LF(z), z), w, side)
    member(k, k.steel, p(x, LF(41), 41), p(x, RF, 33.9), W, side)
    member(k, k.steel, p(x, LF(33.2), 33.2), p(x, RF, 24.5), W, side)
    member(k, k.steel, p(x, LF(23.8), 23.8), p(x, RF, 13.6), W, side)
    // The girder that carries the road between the legs.
    solid(k.steel, [p(e * 5.6, 63.9, 11.45), p(e * 6.3, 63.9, 11.45), p(e * 6.3, 76, 11.45), p(e * 5.6, 76, 11.45)], [p(e * 5.6, 63.9, 13.35), p(e * 6.3, 63.9, 13.35), p(e * 6.3, 76, 13.35), p(e * 5.6, 76, 13.35)])
  }
  // Across the bridge: a V in each open bay, and the zigzag over the cab.
  for (const land of [false, true]) {
    const Y = (z: number) => (land ? LF(z) : RF), n = out(land ? 1 : -1)
    for (const [z, w] of [[33.5, 0.75], [24.1, land ? 1.1 : 0.8]]) member(k, k.steel, p(-TX, Y(z), z), p(TX, Y(z), z), w, n)
    for (const e of [-1, 1]) {
      member(k, k.steel, p(e * TX, Y(41), 41.2), p(e * 0.3, Y(33.8), 33.8), W, n)
      member(k, k.steel, p(e * TX, Y(33), 33.2), p(e * 0.3, Y(24.6), 24.5), W, n)
      if (land) { member(k, k.steel, p(e * TX, Y(23.6), 23.6), p(e * 3, Y(19), 19.2), 0.5, n); member(k, k.steel, p(e * 0.2, Y(23.6), 23.6), p(e * 3, Y(19), 19.2), 0.5, n) }
    }
    if (land) member(k, k.steel, p(-TX, Y(19), 18.9), p(TX, Y(19), 18.9), 0.7, n)
  }
  // The operator's cab over the road, its floor clear of the 13 ft 6 in signed under it.
  const cab = (z: number, y1: number): V3[] => [p(-5.35, 68.3, z), p(5.35, 68.3, z), p(5.35, y1, z), p(-5.35, y1, z)]
  solid(k.shade, cab(17.7, 74.1), cab(23.7, 74.1), [true, true])
  const pane = (x0: number, x1: number, z0: number, z1: number, Y: number) => poly(k.window, [p(x0, Y, z0), p(x1, Y, z0), p(x1, Y, z1), p(x0, Y, z1)], out(1))
  for (const [a, b] of det ? [[-0.75, 0.35], [0.55, 1.65], [-4.6, -3.7], [3.7, 4.6]] : [[-0.75, 1.65]]) pane(a, b, 18.9, 20.5, 74.15)
  if (det) for (const e of [-1, 1]) poly(k.window, [p(e * 5.4, 71.2, 20.6), p(e * 5.4, 72.1, 20.6), p(e * 5.4, 72.1, 22), p(e * 5.4, 71.2, 22)], [e, 0, 0])
  // The plated head: flat cheeks, a curved landward roof, a flat river face.
  const X = 6.4
  for (const e of [-1, 1]) poly(k.steel, HEAD.map(([Y, z]) => p(e * X, Y, z)), [e, 0, 0])
  const curve = HEAD.slice(1), nrm = curve.map((_, i): V3 => {
    const [a, b] = [curve[Math.max(0, i - 1)], curve[Math.min(curve.length - 1, i + 1)]], l = Math.hypot(b[1] - a[1], b[0] - a[0])
    return [0, (s * (b[1] - a[1])) / l, -(b[0] - a[0]) / l]
  })
  for (let i = 0; i + 1 < curve.length; i++) {
    const [a, b] = [curve[i], curve[i + 1]], q = [p(-X, ...a), p(X, ...a), p(X, ...b), p(-X, ...b)]
    k.steel.tri(q[0], q[1], q[2], undefined, undefined, undefined, [nrm[i], nrm[i], nrm[i + 1]])
    k.steel.tri(q[0], q[2], q[3], undefined, undefined, undefined, [nrm[i], nrm[i + 1], nrm[i + 1]])
  }
  poly(k.steel, [p(-X, 65, 41.4), p(X, 65, 41.4), p(X, 65, 50.4), p(-X, 65, 50.4)], out(-1))
  poly(k.shade, [p(-X, 65, 41.4), p(X, 65, 41.4), p(X, 74.35, 41.4), p(-X, 74.35, 41.4)], DOWN)
  for (const x of det ? [-1.35, 0, 1.35] : [0]) {
    const h = det ? 0.45 : 1.75
    poly(k.window, [p(x - h, 64.95, 47.2), p(x + h, 64.95, 47.2), p(x + h, 64.95, 48.8), p(x - h, 64.95, 48.8)], out(-1))
    // The skylights on the curve, laid on the facet between two points of it.
    const [a, b] = [curve[4], curve[5]], on = (t: number, dx: number): V3 => p(x + dx, a[0] + (b[0] - a[0]) * t + 0.06, a[1] + (b[1] - a[1]) * t + 0.05)
    poly(k.window, [on(0.15, -h), on(0.15, h), on(0.9, h), on(0.9, -h)], [0, s, 1])
  }
  // The hoods over the sheaves, and the ropes that drop from them to the span.
  for (const e of [-1, 1]) {
    const [x0, x1] = [e * 2.9, e * 5.6]
    for (const x of [x0, x1]) poly(k.steel, HOOD.map(([Y, z]) => p(x, Y, z)), [x === x1 ? e : -e, 0, 0])
    for (let i = 1; i + 1 < HOOD.length; i++) poly(k.steel, [p(x0, ...HOOD[i]), p(x1, ...HOOD[i]), p(x1, ...HOOD[i + 1]), p(x0, ...HOOD[i + 1])], [0, -s, i - 1])
    poly(k.shade, [p(x0, ...HOOD[0]), p(x1, ...HOOD[0]), p(x1, ...HOOD[1]), p(x0, ...HOOD[1])], DOWN)
    for (const x of det ? [3.6, 4.1, 4.6, 5.1] : [4.3]) strip(k.shade, p(e * x, 64.2, 24.3), p(e * x, 64.2, 44.4), det ? 0.14 : 0.5, [0, 1, 0])
  }
  // The counterweight, up under the head while the span is down.
  const weight = (z: number, c: number): V3[] => [p(-5 + c, 66.4 + c / 3, z), p(5 - c, 66.4 + c / 3, z), p(5 - c, 71 - c / 3, z), p(-5 + c, 71 - c / 3, z)]
  solid(k.shade, weight(38.6, 0), weight(41.4, 0), [false, false]); solid(k.shade, weight(37.3, 1.3), weight(38.6, 0), [true, false])
  // The lift shaft up the landward side.
  const shaft: P2[] = [[-0.95, 71.4], [0.95, 71.4], [0.95, 73.2], [-0.95, 73.2]]
  for (const [i, [x, Y]] of shaft.entries()) {
    const [x2, Y2] = shaft[(i + 1) % 4], n: V3 = i % 2 ? [1, 0, 0] : [0, 1, 0], zs = stations(23.7, 41.4, det ? 2.2 : 6)
    strip(k.shade, p(x, Y, 23.7), p(x, Y, 41.4), det ? 0.22 : 0.4, n)
    for (let j = 0; j + 1 < zs.length; j++) strip(k.shade, p(x, Y, zs[j]), p(x2, Y2, zs[j + 1]), det ? 0.14 : 0.3, n)
  }
  if (det) {
    // Balconies at the upper strut, and the walk round them.
    for (const e of [-1, 1]) {
      const [a, b] = [e * 6.4, e * 8.9]
      solid(k.shade, [p(a, 69.6, 33.3), p(b, 69.6, 33.3), p(b, 73, 33.3), p(a, 73, 33.3)], [p(a, 69.6, 33.5), p(b, 69.6, 33.5), p(b, 73, 33.5), p(a, 73, 33.5)])
      for (const z of [34, 34.5]) { strip(k.steel, p(b, 69.6, z), p(b, 73, z), 0.12, [1, 0, 0]); for (const Y of [69.6, 73]) strip(k.steel, p(a, Y, z), p(b, Y, z), 0.12, [0, 1, 0]) }
      for (const Y of [69.6, 71.3, 73]) strip(k.steel, p(b, Y, 33.5), p(b, Y, 34.5), 0.14, [1, 0, 0])
      beam(k.steel, p(a, 66.6, 30.2), p(e * 8.7, 66.6, 30.2), 0.3, 0.3, UP)
      for (const Y of [71.6, 73]) strip(k.shade, p(e * 8.75, Y, 14.6), p(e * 8.75, Y, 33.3), 0.12, [0, 1, 0])
      // The railing on top of the strut at 24.
      strip(k.steel, p(e * TX, RF, 25.6), p(e * TX, LF(25.6), 25.6), 0.12, [1, 0, 0])
      for (const Y of stations(RF, LF(25.6), 2.3)) strip(k.steel, p(e * TX, Y, 24.5), p(e * TX, Y, 25.6), 0.12, [1, 0, 0])
    }
    strip(k.steel, p(-TX, LF(34.6), 34.6), p(TX, LF(34.6), 34.6), 0.12, [0, 1, 0])
    for (const x of stations(-TX, TX, 2)) strip(k.steel, p(x, LF(34), 33.5), p(x, LF(34), 34.6), 0.12, [0, 1, 0])
    // The screened stair on the island tower's north flank.
    if (s > 0) poly(k.shade, [p(6.5, 66.4, 14.4), p(6.5, 74.3, 14.4), p(6.5, 74.3, 23.2)], [1, 0, 0])
  }
  // Piers, one under each pair of legs, and the bearings on them.
  for (const [Y, hx, hy] of [[64.8, 9.05, 2.15], [75.1, 8.65, 1.75]]) {
    footed(k.stone, rounded(0, s * Y, hx, hy, det ? 6 : 3), s > 0 && Y > 70 ? land : () => 0, nav(10.75))
    for (const e of [-1, 1]) block(k.steel, e * TX, s * (Y < 70 ? RF : LF(13)), nav(10.7), nav(11.5), 0.95, 0.9, 0.7, 0.7)
  }
}
const legRing = (p: (x: number, Y: number, z: number) => V3, e: number, Y: number, h: number, z: number): V3[] =>
  [p(e * TX - 0.45, Y - h, z), p(e * TX + 0.45, Y - h, z), p(e * TX + 0.45, Y + h, z), p(e * TX - 0.45, Y + h, z)]

/** The fenders: walls of timber and concrete standing in the water, open in the middle. */
function fender(k: Kit, line: P2[], w: number, top: number) {
  for (let i = 0; i + 1 < line.length; i++) {
    const [a, b] = [line[i], line[i + 1]], l = Math.hypot(b[0] - a[0], b[1] - a[1]), n: P2 = [((b[1] - a[1]) / l) * w, (-(b[0] - a[0]) / l) * w]
    const c = (z: number): V3[] => [[...a, z], [...b, z], [b[0] - n[0], b[1] - n[1], z], [a[0] - n[0], a[1] - n[1], z]] as V3[]
    solid(k.stone, c(0), c(nav(top)), [false, true])
    if (!k.detail) continue
    for (const z of [2.95, 3.5]) strip(k.stone, [...a, nav(z)], [...b, nav(z)], 0.2, [n[0], n[1], 0])
    for (const t of stations(0, 1, 2.6 / l)) { const q: P2 = [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]; strip(k.stone, [...q, nav(top)], [...q, nav(3.5)], 0.22, [n[0], n[1], 0]) }
  }
}

// ---- Approaches ------------------------------------------------------------------------------

const PIER = -119.5, BENTS = [-136.5, -153.5], ABUT = -170.5, OUT = -179.4, ISLAND = 87.4
const L = -5.65, R = 7.1             // the approach's edges from its middle

function approach(k: Kit) {
  // River span: plate girders at the deck's edges.
  deckUnder(k, PIER, -76, L, 6.4, -0.5, -0.9)
  deckUnder(k, ABUT, PIER, L, 6.4, -0.5, -0.9)
  run(k, k.steel, ABUT, -76, L, -0.55, 0.42)
  for (const x of [-5.25, 6.45]) {
    run(k, k.steel, PIER - 0.8, -76, x, -1.95, -0.5)
    if (k.detail) for (const y of stations(PIER, -77, 2.1)) strip(k.shade, [x * 1.012, y, road(y) - 1.95], [x * 1.012, y, road(y) - 0.55], 0.14, [1, 0, 0])
  }
  if (k.detail) for (const x of [-2, 0.6, 3.2]) run(k, k.shade, PIER, -76, x, -1.8, -0.9)
  // On land the girders stand back in the deck's shadow.
  for (const x of k.detail ? [-3, 0.6, 4.2] : [-3, 4.2]) run(k, k.shade, ABUT, PIER, x, -1.75, -0.9)
  if (k.detail) for (const y of stations(ABUT, PIER, 5.7)) poly(k.shade, [[-5.2, -0.9], [6.4, -0.9], [4.2, -1.7], [-3, -1.7]].map(([x, z]) => [aside(y) + x, y, road(y) + z] as V3), [0, 1, 0])
  railing(k, OUT, -76, L)
  footway(k, OUT, -76.6, 5.1, R, 0.4)

  // The shore pier: a plinth in the water, three columns, a cap.
  footed(k.stone, [[-8.6, PIER - 2], [9.8, PIER - 2], [9.8, PIER + 2], [-8.6, PIER + 2]], () => 0, nav(1.2))
  footed(k.stone, [[-7.6, PIER - 1.5], [8.8, PIER - 1.5], [8.8, PIER + 1.5], [-7.6, PIER + 1.5]], () => nav(1.1), nav(2.2))
  const cap = road(PIER) - 1.95
  for (const x of [-5.1, 0.6, 6.3]) block(k.stone, x, PIER, nav(2.1), cap - 1.2, 1, 1)
  block(k.stone, 0.6, PIER, cap - 1.4, cap, 6.7, 1.05, 6.7, 1.05, [1, 0], { bottom: true })
  // The two steel bents on land: one stout column with a cantilever either side.
  for (const y of BENTS) {
    const c = aside(y) + 0.6, z = road(y) - 0.9, foot = Math.min(land(0, y - 1.5), land(0, y + 1.5))
    const arm = (d: number): V3[] => [[-5.6, 0], [5.6, 0], [5.6, -1.1], [1.3, -2.3], [-1.3, -2.3], [-5.6, -1.1]].map(([x, h]) => [c + x, y + d, z + h] as V3)
    solid(k.steel, arm(-0.6), arm(0.6))
    block(k.steel, c, y, foot + 0.5, z - 2.2, 1.15, 0.8)
    block(k.stone, c, y, foot, foot + 1, 1.8, 1.5)
  }
  // The abutment and the start of the walled ramp.
  const ys = stations(OUT, ABUT, 3)
  const w = (y: number, x: number, z: number): V3 => [aside(y) + x, y, z]
  for (let i = 0; i + 1 < ys.length; i++) for (const x of [L, R]) {
    const [a, b] = [ys[i], ys[i + 1]]
    poly(k.stone, [w(a, x, land(0, a)), w(b, x, land(0, b)), w(b, x, road(b) + 0.42), w(a, x, road(a) + 0.42)], [x, 0, 0])
    if (x === L) poly(k.stone, [w(a, L, road(a) - 0.45), w(a, 5.1, road(a) - 0.45), w(b, 5.1, road(b) - 0.45), w(b, L, road(b) - 0.45)], UP)
  }
  for (const [y, d] of [[ABUT, 1], [OUT, -1]]) poly(k.stone, [w(y, L, land(0, y)), w(y, R, land(0, y)), w(y, R, road(y) - 0.45), w(y, L, road(y) - 0.45)], [0, d, 0])

  // The deck between the island tower and the garage ramps.
  deckUnder(k, 76, ISLAND, -5.9, 8.4, -0.5, -0.9)
  for (const x of [-5.95, 8.4]) run(k, k.steel, 76, ISLAND, x, -1.95, 0.05, 6)
  poly(k.shade, [[-5.9, ISLAND, road(ISLAND) - 0.5], [8.4, ISLAND, road(ISLAND) - 0.5], [8.4, ISLAND, road(ISLAND) - 1.9], [-5.9, ISLAND, road(ISLAND) - 1.9]], [0, 1, 0])
  railing(k, 76, 84, -5.85)
  footway(k, 76.6, ISLAND, 5.4, 8.6, 0.4)
  if (k.detail) {
    // Platforms for the traffic gates, hung outside the footway.
    for (const [y0, y1, x0, x1] of [[-93.2, -90, R, 11], [-118.1, -114.9, R, 11], [79, 84.3, 8.6, 11.6]]) {
      const z = road(y0) + 0.35, q = (h: number): V3[] => [[x0, y0, z + h], [x1, y0, z + h], [x1, y1, z + h], [x0, y1, z + h]]
      solid(k.steel, q(-0.5), q(0))
      for (const h of [0.6, 1.2]) { strip(k.steel, [x1, y0, z + h], [x1, y1, z + h], 0.13, [1, 0, 0]); for (const y of [y0, y1]) strip(k.steel, [x0, y, z + h], [x1, y, z + h], 0.13, [0, 1, 0]) }
      for (const [x, y] of [[x1, y0], [x1, y1], [x0, y0], [x0, y1]]) strip(k.steel, [x, y, z], [x, y, z + 1.2], 0.16, [1, 0, 0])
    }
    // Street lamps: a mast at the deck's edge, an arm over the road.
    for (const [x, y, z, tip] of [[-5.95, -122, 20.7, -3.3], [-5.3, -156, 19.4, -2.7], [7.5, -138.7, 20.4, 4.5], [7.4, -104.3, 21.9, 4.8], [9, -173.1, 19.2, 6]]) {
      beam(k.stone, [x, y, road(y) - 0.4], [x, y, nav(z) - 0.9], 0.24, 0.24, [1, 0, 0])
      beam(k.stone, [x, y, nav(z) - 0.95], [tip, y, nav(z)], 0.18, 0.18, [0, 1, 0])
      bead(k.lamp, [tip, y, nav(z) - 0.12], 0.32)
    }
  }
}

function make(k: Kit) {
  span(k)
  for (const s of [-1, 1]) tower(k, s)
  // Along the span, inside the trusses and through the towers.
  for (const x of [-5.35, 5.35]) railing(k, -64.6, 64.6, x, 1.35)
  for (const [a, b] of [[-76, -64.6], [64.6, 76]]) { railing(k, a, b, -5.35, 1.35); deckUnder(k, a, b, -5.5, 5.5, -0.5, -0.9) }
  footway(k, -76.6, 76.6, 6.75, 8.35, 0.52, PANEL / 2)
  approach(k)
  // Queens fender, all round the piers; the island's only on the channel side.
  for (const e of [1, -1]) {
    const m = (l: P2[]) => { const q = l.map(([x, y]) => [e * x, y] as P2); return e > 0 ? q : q.reverse() }
    fender(k, m([[7.6, -77.9], [13.8, -77.2], [21.7, -71.8], [21.7, -66], [13.8, -60.7], [9.4, -60.4]]), 3, 2.3)
  }
  fender(k, [[9.4, -60.6], [-9.4, -60.6]], 1, 2.3)
  fender(k, [[-21.4, 72.2], [-20.8, 66], [-12.1, 61.6], [-9.2, 61.6]].reverse() as P2[], -3, 2.2)
  fender(k, [[9.2, 61.6], [11.3, 63.2], [11.4, 67.5]].reverse() as P2[], 1.6, 2.2)
  fender(k, [[-9.4, 61.6], [9.4, 61.6]], 1, 2.2)
}

if (import.meta.main) await save('nyc-roosevelt-island-bridge', 'Roosevelt Island Bridge',
  { steel: finish('roosevelt-island-red', 0xa65350), shade: finish('red-shade', 0x763f40), stone: finish('pier-concrete', 0xcfc6b6) }, make, {
    frame: 'Y up, -Z north, +X east, metres; origin midway between the lift towers, on the water', bearing: 304.33, elevation: 0, datum: 'z = NAVD88 + 1.63', roadMidspan: road(0),
  })
