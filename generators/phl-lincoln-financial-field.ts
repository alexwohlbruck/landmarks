/**
 * Lincoln Financial Field, Philadelphia (NFL, Philadelphia Eagles; 2003,
 * NBBJ with Agoos Lovera) — procedural, CC0-1.0, no textures.
 * bun generators/phl-lincoln-financial-field.ts
 *
 * Map frame: x across the field (east sideline +x), y along it towards the
 * north end zone, z up, metres. Placed at bearing 351°, the field's long
 * axis (OSM inner ring way/172058912, minimum-area rectangle 171°/351°).
 * The anchor is the area centroid of the stadium outline (building=stadium
 * relation/2294758, outer way/32891768): -75.167523, 39.900800. The bowl is
 * centred on the field, C = (2, -1) in this frame (lidar).
 *
 * z = 0 is the field. The lidar puts the field 1.0 m below the parking lots
 * round the stadium (Mapterhorn agrees, 1.0-1.5 m); that is within the map
 * terrain's error, so `elevation` is 0 and the outer walls start at the
 * field's level. The pitch itself is the map's (STYLE.md, "Don't model the
 * ground"): the model is the bowl, its stands, roofs and towers.
 *
 * What makes it read as itself, from the photos: the two long wing-shaped
 * canopies over the east and west stands, pale on top, held on exposed dark
 * steel masts and ribs that rise above the roof ("wing like canopies above
 * the east and west stands", Wikipedia); the open corners, where the bowl
 * drops to the lower tier and the steel stair frames show; the three tiers
 * of midnight-green seats on the sidelines (lower bowl, club deck, upper
 * deck, with glazed suite bands between them); the end-zone upper decks
 * over the two video boards; the dark lattice wall of the south end on
 * I-95; the glass sideline walls between orange brick piers; the grey
 * east tower.
 *
 * Evidence
 * - OSM: outline relation/2294758 (outer way/32891768, field ring
 *   way/172058912). The solar-panel roofs relation/15668151 nearby are over
 *   a parking lot, not the stadium, and are not replaced.
 * - Measured, lidar: USGS_LPC_DE_DelawareValley_HD_2015_LAS_2017 (flown
 *   2015, after the 2013-14 renovation), 1 m grid sampled in this frame
 *   (all heights above the field, which is 1.6 m above the box's lowest
 *   ground):
 *   - field wall 37 m either side of the centre line, 63-64 m to the ends;
 *   - lower bowl rising to 7-9 m: 66 m out at the 50-yard line, curving in
 *     to 51 m at the corners; 93 m to the north, 96 m to the south;
 *   - sidelines: club deck 15-21 m, its front 66 m out at midfield; suite
 *     band to 29 m; upper deck from 79 m out (curving in to 67 m at the
 *     ends), hidden by the canopy from 89 m;
 *   - canopies: top 53 m (55-56 m on the steel), one roof covering most
 *     of the upper deck: inner edge 84-90 m out at midfield, 80-86 m at
 *     60 m along and 76-82 m at 100 m; outer edge 106-112 m at midfield,
 *     98-104 m at 60 m and 88-92 m at 100 m; running from 118 m south to
 *     117 m north of the centre;
 *   - north end: deck from 22 m (95 m out) to 35 m (113 m), a 38-44 m
 *     band of lamps along its back, a 28-30 m terrace to 127 m;
 *   - south end: deck from 20 m (98 m out) to 40 m (119 m), the lattice
 *     wall 30-33 m high at 121-133 m, running further west than east;
 *   - corner and outer blocks: the east tower (110-130 m out, v -15..35,
 *     38 m), west stair and service blocks (28-38 m), the north-east stair
 *     frame (29 m), the north-west sign tower (67 m).
 * - Measured, USGS NAIP orthophoto (2022, 0.42 m): plan of the canopies,
 *   the bowl and the corner blocks; canopy tops white-grey (solar panels).
 * - Published (Wikipedia, "Lincoln Financial Field"): opened 2003; NBBJ;
 *   wing-like canopies; brick facade with exposed steel; the eagle logo in
 *   the dark green upper-deck seats; video boards 192 x 27 ft (north) and
 *   160 x 27 ft (south), from the 2013-14 renovation.
 * - Photos (Wikimedia Commons):
 *   Ron Reiring, "Lincoln Financial Field (Aerial view)" (CC BY 2.0,
 *     from the south over I-95)
 *     https://commons.wikimedia.org/wiki/File:Lincoln_Financial_Field_(Aerial_view).jpg
 *   Dough4872, "Lincoln Financial Field, Philadelphia, Pennsylvania, United
 *     States" (CC BY-SA 4.0, aerial from the south-south-west)
 *     https://commons.wikimedia.org/wiki/File:Lincoln_Financial_Field,_Philadelphia,_Pennsylvania,_United_States.jpg
 *   Dough4872, "Lincoln Financial Field and Wells Fargo Center from airplane
 *     approaching PHL" (CC BY-SA 4.0, aerial from the south-west)
 *     https://commons.wikimedia.org/wiki/File:Lincoln_Financial_Field_and_Wells_Fargo_Center_from_airplane_approaching_PHL.jpeg
 *   JJonahJackalope, "Lincoln Financial Field, Philadelphia, 2024" (CC BY-SA
 *     4.0, inside: tiers, end-zone boards, seat colour)
 *     https://commons.wikimedia.org/wiki/File:Lincoln_Financial_Field,_Philadelphia,_2024.jpg
 *   Betp (fr.wikipedia), "Lincoln Financial Field, Philadelphia" (CC BY-SA
 *     3.0, inside, sideline tiers)
 *     https://commons.wikimedia.org/wiki/File:Lincoln_Financial_Field,_Philadelphia.jpg
 *   Sp. Union-Rail, "TheLinc-outside" (CC BY 3.0, the east canopy and
 *     south wall from I-95)
 *     https://commons.wikimedia.org/wiki/File:TheLinc-outside.jpg
 *   Андрей Бобровский, "South Philadelphia East, Philadelphia, PA, USA -
 *     panoramio" (3), (4), (13), (19) (CC BY 3.0, east side, east tower,
 *     north end, corner stair frames)
 *     https://commons.wikimedia.org/wiki/File:South_Philadelphia_East,_Philadelphia,_PA,_USA_-_panoramio_(4).jpg
 *   Justin Wolfe, "Lincoln Financial Field during 2011 Temple-Penn State
 *     game" (CC BY 2.0, inside, the end-zone board's position)
 *     https://commons.wikimedia.org/wiki/File:Lincoln_Financial_Field_during_2011_Temple-Penn_State_game.jpg
 *   NASA, "South Philadelphia Sports Complex" (public domain, satellite)
 *     https://commons.wikimedia.org/wiki/File:South_Philadelphia_Sports_Complex.jpg
 * - Photos added for the detail model (Wikimedia Commons):
 *   Oleg Yunakov, "Aerial view featuring Lincoln Financial Field"
 *     (2024-01-03, CC BY-SA 4.0, from the south-west: south front, signs)
 *     https://commons.wikimedia.org/wiki/File:Aerial_view_featuring_Lincoln_Financial_Field.jpg
 *   "2025-04-02 10 23 33 View south along Interstate 95" (CC BY-SA 4.0, the
 *     east side and the south-east corner today)
 *
 * The plan follows the lidar facets: each side stand is a middle piece and
 * two ends folding inwards 34.7 m from the middle. The seats of the club
 * tier are grey, all others midnight green, drawn lighter than they are so
 * the steps can be read.
 *
 * Detail model (`.detail.glb`): stepped rows (one step for two or three real
 * rows), aisles, vomitories, suite bands with posts, ribbon and video
 * boards; the eagle's head in the upper-deck seats of both sideline stands,
 * beak to the left as seen from the field (rows and seat blocks counted in
 * the 2024 photo; direction in the west from the 2012 aerial); the masts,
 * struts and chord of the canopies; "Lincoln Financial Field" on both
 * canopies (NAIP 2022), the north parapet (2013) and the south parapet
 * (2024, 2025); "Home of the Philadelphia Eagles" over the south-east
 * corner; the pale lattice before the south front; the arched windows of
 * the north front; stair frames and the north-west sign tower.
 *
 * Estimated: everything under the canopies (the upper deck's back at 106 m
 * and 47 m, the outer wall), heights inside the glass walls, sizes of the
 * steel, vomitory positions, the plant boxes on the terraces, the lettering's
 * depth, the plant building's length behind the south letters, the west outer wall (no photo shows it up close; it mirrors the
 * east). Left out: the wind turbines on the north rim (in the 2013 photos,
 * not in the 2025 ones), adverts and banners, the tower's fabric picture, the bank's
 * head mark beside the south letters,
 * stair flights in the frames, railings except on the terraces, the field.
 * Doubt: the canopy tips look upswept from street level, but the lidar has
 * them 1-2 m lower than the middle, so the model follows the lidar.
 */
import { Part, cross, sub, writeGlb, type V3 } from './mesh'
import { PALETTE, finish, FLOODLIGHT } from './palette'
import { quad, box, prism, cylinder, triangulate, type XY } from './dc-nationals-park'
import { Pen, strokes } from './lettering'

// ---------------------------------------------------------------------------
// Helpers shared with phl-citizens-bank-park.ts and phl-xfinity-mobile-arena.ts.

const unit = (a: V3): V3 => { const l = Math.hypot(...a) || 1; return [a[0] / l, a[1] / l, a[2] / l] }

/**
 * Loft a cross-section along a path. `rows[k]` holds the same section's
 * points at the k-th station; edge i (point i to i+1) is drawn in
 * `parts[i]` (null skips it), facing `hint(i, k)`.
 */
export function stripLoft(rows: V3[][], parts: (Part | null)[], hint: (i: number, k: number) => V3) {
  for (let k = 0; k < rows.length - 1; k++)
    for (let i = 0; i < rows[k].length - 1; i++) {
      const p = parts[i]
      if (!p) continue
      quad(p, [rows[k][i], rows[k + 1][i], rows[k + 1][i + 1], rows[k][i + 1]], hint(i, k))
    }
}

/** Close a lofted section with a flat cap, triangulated in its own (a, b) coordinates. */
export function sectionCap(p: Part, pts: V3[], flat: XY[], n: V3) {
  for (const [a, b, c] of triangulate(flat)) quad(p, [pts[a], pts[b], pts[c], pts[c]], n)
}

/** A panel just proud of a vertical face from a to b (plan points), between t0..t1 along it and z0..z1. */
export function facePanel(p: Part, a: XY, b: XY, out: XY, t0: number, t1: number, z0: number, z1: number, d = 0.06) {
  const P = (t: number, z: number): V3 => [a[0] + (b[0] - a[0]) * t + out[0] * d, a[1] + (b[1] - a[1]) * t + out[1] * d, z]
  quad(p, [P(t0, z0), P(t1, z0), P(t1, z1), P(t0, z1)], [out[0], out[1], 0])
}

/** A box between two points (a beam or a mast), w wide and h deep. */
export function beam(p: Part, a: V3, b: V3, w: number, h: number) {
  const ax = unit(sub(b, a))
  const up: V3 = Math.abs(ax[2]) > 0.9 ? [1, 0, 0] : [0, 0, 1]
  const s = unit(cross(ax, up)), t = unit(cross(s, ax))
  const c: V3 = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2]
  box(p, c, [s, t, ax], [w / 2, h / 2, Math.hypot(...sub(b, a)) / 2], true)
}

export async function save(id: string, name: string, parts: { part: Part; material: { name: string; color: number; roughness?: number } }[], extras: Record<string, unknown>, maxTris = 5000) {
  const tris = parts.reduce((s, { part }) => s + part.triangles, 0)
  for (const { part, material } of parts) console.log(material.name.padEnd(20), part.triangles)
  if (tris > maxTris) throw new Error(`Triangle budget exceeded: ${tris}`)
  const glb = writeGlb(name, parts.filter((p) => p.part.triangles > 0), { license: 'CC0-1.0', frame: 'Y up, -Z north, +X east, metres; origin at the ground anchor', ...extras })
  if (glb.length > 250000) throw new Error(`File budget exceeded: ${glb.length}`)
  const out = new URL(`../models/${id}.glb`, import.meta.url).pathname
  await Bun.write(out, glb)
  console.log(`${out}: ${tris} triangles, ${glb.length} bytes`)
}

// ---------------------------------------------------------------------------
// Lincoln Financial Field.

const Z3: [V3, V3, V3] = [[1, 0, 0], [0, 1, 0], [0, 0, 1]]
const X0 = 4.3 // the field's centre line in the model frame (lidar)
export const mix = (a: number, b: number, t: number) => a + (b - a) * t
export const mix3 = (a: V3, b: V3, t: number): V3 => [mix(a[0], b[0], t), mix(a[1], b[1], t), mix(a[2], b[2], t)]
export const len2 = (a: XY, b: XY) => Math.hypot(b[0] - a[0], b[1] - a[1])

/** A side line: `d` metres from the centre line at midfield, straight to its fold, then closing in by `k` per metre. */
type Line = [d: number, k: number]
const FOLD = (l: Line) => 30 + 0.08 * (l[0] - 42.5)
const CUT = 0.74 // the stands' and canopies' ends are cut on the diagonal
/** Distance from the centre line of side line `l` at `y`. */
const off = (l: Line, y: number) => l[0] - l[1] * Math.max(0, Math.abs(y) - FOLD(l))
/** Where line `l` meets the diagonal end cut y = c + 0.74 d. */
const endY = (l: Line, c: number) => { const d = (l[0] + l[1] * (FOLD(l) - c)) / (1 + l[1] * CUT); return c + CUT * d }
const STAND = 35.4, ROOF = 47.3 // the two cuts' offsets

const KINK = 34.68 // where the wall line folds, and a mast stands

const L = {
  club: [67, 0.333] as Line, clubIn: [70, 0.333] as Line, up: [80, 0.32] as Line, upIn: [83, 0.32] as Line,
  back: [106, 0.285] as Line, back2: [107, 0.285] as Line, core: [92, 0.3] as Line, wall: [101, 0.27] as Line,
  roofIn: [87.5, 0.148] as Line, eave: [104, 0.268] as Line, roofOut: [109.3, 0.293] as Line, ridge: [113, 0.31] as Line,
}

/** The seat, concrete, ... parts a build writes into. */
type Parts = { seats: Part; conc: Part; steel: Part; top: Part; glass: Part; lamp: Part; brick: Part }

/** Loft a section through stations; every face points to the outside, found from edge `ref`, which must face `up`. */
export function shell(st: V3[][], parts: (Part | null)[], up: V3, ref: number) {
  const nrm = (i: number, k: number) => cross(sub(st[k][i + 1], st[k][i]), sub(st[k + 1][i], st[k][i]))
  const n0 = nrm(ref, 0), s = n0[0] * up[0] + n0[1] * up[1] + n0[2] * up[2] >= 0 ? 1 : -1
  for (let k = 0; k < st.length - 1; k++) for (let i = 0; i < parts.length; i++) {
    const p = parts[i]
    if (!p) continue
    let n = nrm(i, k)
    if (Math.hypot(...n) < 1e-6) n = cross(sub(st[k + 1][i + 1], st[k][i + 1]), sub(st[k][i], st[k][i + 1])).map((v) => -v) as V3
    quad(p, [st[k][i], st[k + 1][i], st[k + 1][i + 1], st[k][i + 1]], [n[0] * s, n[1] * s, n[2] * s])
  }
}
/** Close a section standing in a vertical plane. */
export function endCap(p: Part, pts: V3[], out: V3) {
  const o = pts[0], far = pts.reduce((m, q) => (Math.hypot(q[0] - o[0], q[1] - o[1]) > Math.hypot(m[0] - o[0], m[1] - o[1]) ? q : m), pts[0])
  const l = Math.hypot(far[0] - o[0], far[1] - o[1]), u: XY = [(far[0] - o[0]) / l, (far[1] - o[1]) / l]
  sectionCap(p, pts, pts.map((q): XY => [(q[0] - o[0]) * u[0] + (q[1] - o[1]) * u[1], q[2]]), out)
}
/** Stepped rows between a front and a back point: the points after `a`, up to and including `b`. n = 1 is a plain slope. */
export function stepPts(a: V3, b: V3, n: number): V3[] {
  if (n <= 1) return [b]
  const out: V3[] = [], z = (k: number) => mix(a[2], b[2], (k + 0.5) / n)
  for (let k = 0; k < n; k++) {
    const f = mix3(a, b, k / n), g = mix3(a, b, (k + 1) / n)
    out.push([f[0], f[1], z(k)], [g[0], g[1], z(k)])
  }
  out.push(b)
  return out
}
export const stepN = (n: number) => (n <= 1 ? 1 : 2 * n + 1)

/** A box standing on a plan rectangle: centre c, half sizes along and across the direction u. */
export function block(p: Part, c: XY, u: XY, hu: number, hv: number, z0: number, z1: number, bottom = false) {
  const l = Math.hypot(...u) || 1, a: V3 = [u[0] / l, u[1] / l, 0], b: V3 = [-a[1], a[0], 0]
  box(p, [c[0], c[1], (z0 + z1) / 2], [a, b, [0, 0, 1]], [hu, hv, (z1 - z0) / 2], bottom)
}
/** A closed prism, underside included. */
export function solid(poly: XY[], z0: number, z1: number, side: Part, top: Part) {
  prism(poly, z0, z1, side, top)
  if (z0 > 0.01) for (const [i, j, k] of triangulate(poly)) quad(side, [[...poly[i], z0], [...poly[j], z0], [...poly[k], z0], [...poly[k], z0]] as V3[], [0, 0, -1])
}
/** An aisle: a ribbon of stairs laid over the rows from a to b, w wide, its sides closed. */
export function aisle(p: Part, a: V3, b: V3, n: number, along: XY, w = 1.1) {
  const dz = (b[2] - a[2]) / n, l = Math.hypot(...along), u: XY = [along[0] / l * w / 2, along[1] / l * w / 2]
  const run = Math.hypot(b[0] - a[0], b[1] - a[1]), e = 0.14 / run // the foot stands a little out from the first riser
  const A: V3 = [a[0] - (b[0] - a[0]) * e, a[1] - (b[1] - a[1]) * e, a[2] + dz / 2 + 0.1], B: V3 = [b[0], b[1], b[2] + dz / 2 + 0.1]
  const P = (q: V3, s: number, z: number): V3 => [q[0] + s * u[0], q[1] + s * u[1], q[2] + z]
  quad(p, [P(A, -1, 0), P(A, 1, 0), P(B, 1, 0), P(B, -1, 0)], [0, 0, 1])
  const dn = -dz - 0.15
  for (const s of [-1, 1]) quad(p, [P(A, s, 0), P(B, s, 0), P(B, s, dn), P(A, s, dn)], [u[0] * s, u[1] * s, 0])
  quad(p, [P(A, -1, 0), P(A, 1, 0), P(A, 1, dn), P(A, -1, dn)], sub(A, B))
  const up = Math.max(dn, -dz / 2 - 0.6) // the back, down past the top row
  quad(p, [P(B, -1, 0), P(B, 1, 0), P(B, 1, up), P(B, -1, up)], sub(B, A))
}
/** A stair mouth in a bank of seats: side walls, a lintel slab and a dark back, open to the field. `out` points away from the field. */
export function mouth(p: Pick<Parts, 'conc' | 'steel'>, c: V3, out: XY, w = 3.2, h = 2.7, depth = 3.6, dark = 1) {
  const l = Math.hypot(...out), o: XY = [out[0] / l, out[1] / l], u: XY = [-o[1], o[0]]
  const at = (a: number, b: number): XY => [c[0] + u[0] * a + o[0] * b, c[1] + u[1] * a + o[1] * b]
  for (const s of [-1, 1]) block(p.conc, at(s * (w / 2 - 0.2), depth / 2), u, 0.2, depth / 2, c[2] - 0.6, c[2] + h)
  block(p.conc, at(0, depth / 2 + 0.3), u, w / 2 - 0.2, depth / 2 - 0.3, c[2] + h - 0.45, c[2] + h, true)
  const a = at(-w / 2 + 0.3, dark), b = at(w / 2 - 0.3, dark)
  quad(p.steel, [[...a, c[2] - 0.6], [...b, c[2] - 0.6], [...b, c[2] + h - 0.4], [...a, c[2] + h - 0.4]] as V3[], [-o[0], -o[1], 0])
}

// Letters, one unit to the cap height: a plain bold face for the stadium's
// signs, with short serifs for the roof (NAIP shows the older serif face there).
const GLYPH: Record<string, [number, (p: Pen) => void]> = {
  L: [0.62, (p) => p.moveTo([0.1, 1]).lineTo([0.1, 0.08]).lineTo([0.56, 0.08])],
  i: [0.24, (p) => p.moveTo([0.12, 0]).lineTo([0.12, 0.66]).moveTo([0.12, 0.82]).lineTo([0.12, 0.98])],
  n: [0.6, (p) => p.moveTo([0.1, 0]).lineTo([0.1, 0.68]).moveTo([0.1, 0.45]).quadTo([0.14, 0.62], [0.3, 0.62], 3).quadTo([0.48, 0.62], [0.48, 0.4], 3).lineTo([0.48, 0])],
  c: [0.54, (p) => p.moveTo([0.48, 0.55]).quadTo([0.1, 0.78], [0.1, 0.33], 4).quadTo([0.1, -0.1], [0.48, 0.12], 4)],
  o: [0.62, (p) => p.circle([0.31, 0.34], 0.22, 0.27, 10)],
  l: [0.24, (p) => p.moveTo([0.12, 0]).lineTo([0.12, 1])],
  a: [0.58, (p) => p.circle([0.27, 0.32], 0.18, 0.25, 8).moveTo([0.46, 0.66]).lineTo([0.46, 0])],
  d: [0.6, (p) => p.circle([0.27, 0.32], 0.18, 0.25, 8).moveTo([0.47, 1]).lineTo([0.47, 0])],
  e: [0.58, (p) => p.moveTo([0.1, 0.34]).lineTo([0.48, 0.34]).quadTo([0.46, 0.62], [0.29, 0.62], 3).quadTo([0.1, 0.6], [0.1, 0.33], 3).quadTo([0.1, 0.0], [0.46, 0.12], 4)],
  F: [0.6, (p) => p.moveTo([0.54, 0.92]).lineTo([0.1, 0.92]).lineTo([0.1, 0]).moveTo([0.1, 0.5]).lineTo([0.46, 0.5])],
  P: [0.64, (p) => p.moveTo([0.1, 0]).lineTo([0.1, 0.92]).lineTo([0.32, 0.92]).quadTo([0.55, 0.9], [0.55, 0.68], 3).quadTo([0.55, 0.45], [0.32, 0.44], 3).lineTo([0.1, 0.44])],
  H: [0.74, (p) => p.moveTo([0.1, 0]).lineTo([0.1, 1]).moveTo([0.64, 0]).lineTo([0.64, 1]).moveTo([0.1, 0.5]).lineTo([0.64, 0.5])],
  I: [0.26, (p) => p.moveTo([0.13, 0]).lineTo([0.13, 1])],
  A: [0.78, (p) => p.moveTo([0.06, 0]).lineTo([0.39, 0.94]).lineTo([0.72, 0]).moveTo([0.2, 0.3]).lineTo([0.58, 0.3])],
  C: [0.74, (p) => p.moveTo([0.64, 0.8]).quadTo([0.1, 1.15], [0.1, 0.5], 5).quadTo([0.1, -0.15], [0.64, 0.2], 5)],
  R: [0.68, (p) => p.moveTo([0.1, 0]).lineTo([0.1, 0.92]).lineTo([0.32, 0.92]).quadTo([0.55, 0.9], [0.55, 0.7], 3).quadTo([0.55, 0.5], [0.32, 0.48], 3).lineTo([0.1, 0.48]).moveTo([0.3, 0.48]).lineTo([0.6, 0])],
  U: [0.74, (p) => p.moveTo([0.1, 1]).lineTo([0.1, 0.34]).quadTo([0.12, 0.08], [0.37, 0.08], 4).quadTo([0.62, 0.08], [0.64, 0.34], 4).lineTo([0.64, 1])],
  D: [0.72, (p) => p.moveTo([0.1, 0.08]).lineTo([0.1, 0.92]).lineTo([0.3, 0.92]).quadTo([0.62, 0.9], [0.62, 0.5], 4).quadTo([0.62, 0.1], [0.3, 0.08], 4).lineTo([0.1, 0.08])],
  E: [0.6, (p) => p.moveTo([0.54, 0.92]).lineTo([0.1, 0.92]).lineTo([0.1, 0.08]).lineTo([0.54, 0.08]).moveTo([0.1, 0.5]).lineTo([0.48, 0.5])],
  G: [0.76, (p) => p.moveTo([0.62, 0.78]).quadTo([0.1, 1.15], [0.1, 0.5], 5).quadTo([0.1, -0.08], [0.64, 0.16], 5).lineTo([0.64, 0.46]).lineTo([0.42, 0.46])],
  S: [0.62, (p) => p.moveTo([0.52, 0.8]).quadTo([0.3, 1.02], [0.12, 0.8], 4).quadTo([0.08, 0.58], [0.32, 0.5], 3).quadTo([0.58, 0.4], [0.52, 0.2], 3).quadTo([0.32, -0.04], [0.08, 0.2], 4)],
  T: [0.62, (p) => p.moveTo([0.04, 0.92]).lineTo([0.58, 0.92]).moveTo([0.31, 0.92]).lineTo([0.31, 0])],
  O: [0.84, (p) => p.circle([0.42, 0.5], 0.32, 0.42, 12)],
  M: [0.88, (p) => p.moveTo([0.1, 0]).lineTo([0.12, 0.94]).lineTo([0.44, 0.2]).lineTo([0.76, 0.94]).lineTo([0.78, 0])],
}
const SERIF: Record<string, [number, number][]> = { L: [[0.1, 0.96]], i: [[0.12, 0.05]], n: [[0.1, 0.05], [0.48, 0.05]], l: [[0.12, 0.05]], F: [[0.1, 0.05]], d: [[0.44, 0.95]] }
/** A line of text as strokes; returns the pen and its length. */
export function text(t: string, gap = 0.06, serif = false) {
  const pen = new Pen()
  let u = 0
  for (const ch of t) {
    if (ch === ' ') { u += 0.34; continue }
    const [w, draw] = GLYPH[ch], g = new Pen()
    draw(g)
    if (serif) for (const [x, y] of SERIF[ch] ?? []) g.moveTo([x - 0.13, y]).lineTo([x + 0.13, y])
    pen.add(g, u)
    u += w + gap
  }
  return { pen, length: u - gap }
}

// The eagle's head in the upper-deck seats, read from the 2024 photo of the
// east stand (see the header): rows from the top one down, each a list of
// [from, to] in seat-block units from the left, 0..100 over 16.6 m; W white, K black.
type Spans = [number, number][]
const EAGLE_W = 16.6, EAGLE_TOP = 3 // metres wide; seat rows between its top and the back row
const EAGLE: [Spans, Spans][] = [
  [[[58.3,67.1],[75.6,100.0]],[[47.7,58.3],[67.1,75.6]]],
  [[[45.7,84.5]],[[32.2,45.7],[84.5,96.1]]],
  [[[33.1,85.7]],[[22.5,33.1],[85.7,94.2]]],
  [[[27.1,39.9],[42.2,76.2]],[[13.8,27.1],[39.9,42.2],[76.2,94.2]]],
  [[[23.3,57.8]],[[8.9,23.3],[57.8,90.3]]],
  [[[13.0,24.8],[34.5,84.5]],[[4.1,13.0],[24.8,34.5]]],
  [[[8.9,18.0],[32.6,67.8]],[[1.2,8.9],[18.0,32.6],[67.8,90.3]]],
  [[[5.0,16.1],[31.4,66.7]],[[0.0,5.0],[16.1,31.4],[66.7,86.4]]],
  [[[2.5,14.9],[30.2,55.8]],[[14.9,30.2],[55.8,84.5]]],
  [[[0.0,7.0],[28.3,48.4],[54.1,62.4]],[[7.0,28.3],[48.4,54.1],[62.4,78.7]]],
  [[[16.3,18.4],[26.6,50.8]],[[3.1,16.3],[18.4,26.6],[50.8,74.8]]],
  [[[23.3,51.0]],[[7.0,23.3],[51.0,70.9]]],
  [[[18.6,49.0]],[[8.9,18.6],[49.0,67.1]]],
  [[[22.9,34.1],[36.8,41.7]],[[12.8,22.9],[34.1,36.8],[41.7,61.2]]],
  [[],[[16.7,55.4]]],
  [[],[[24.4,47.7]]],
]

function build(D = false): Parts {
  const p: Parts = { seats: new Part(), conc: new Part(), steel: new Part(), top: new Part(), glass: new Part(), lamp: new Part(), brick: new Part() }
  const { seats, conc, steel, top, glass, brick } = p
  const P = (s: number, l: Line, y: number, z: number): V3 => [X0 + s * off(l, y), y, z]
  const N = D ? { lower: 9, club: 5, upper: 14, end: 11 } : { lower: 1, club: 1, upper: 1, end: 1 }

  // -------------------------------------------------------------------------
  // The south stand's lines. East of x = 45 they run on the diagonal that
  // joins the east stand (lidar): offsets o are measured outward from the
  // upper deck's front.
  const DN: XY = [0.603, -0.797], DP: XY = [67, -86]
  const diag = (o: number, along: number): XY => [DP[0] + DN[0] * o - 0.797 * along, DP[1] + DN[1] * o - 0.603 * along]
  const flat = (o: number) => -103.3 - o
  const corner = (o: number): XY => { const s = (DP[1] + DN[1] * o - flat(o)) / 0.603; return diag(o, s) }
  const v3 = (q: XY, z: number): V3 => [q[0], q[1], z]

  // -------------------------------------------------------------------------
  // The lower bowl, all the way round.
  const ring: [XY, XY, number][] = []
  const E = (y: number): XY => [X0 + off(L.club, y), y], W = (y: number): XY => [X0 - off(L.club, y), y]
  const eN = endY(L.club, STAND)
  ring.push(
    [[46.8, 0], E(0), 7.8], [[46.8, 30], E(FOLD(L.club)), 7.8], [[39.5, 56], E(eN), 7.8], [[36, 60.5], [52, 81], 8], [[30, 63.5], [41, 92.42], 8.4],
    [[10, 63.5], [10, 92.42], 8.4], [[-19, 63.5], [-20, 92.42], 8.4], [[-24, 62.3], [-31, 95], 8.4], [[-27, 60], [-42, 88], 8.2], [[-28.5, 57], W(eN), 7.8],
    [[-38, 30], W(FOLD(L.club)), 7.8], [[-38, 0], W(0), 7.8], [[-38, -30], W(-FOLD(L.club)), 7.8], [[-28.5, -57], W(-eN), 7.8], [[-26, -61], [-50, -87], 8.6], [[-20, -65], [-34, -99.62], 9.6],
    [[0, -65], [0, -99.62], 9.8], [[23, -65], [22.5, -99.62], 9.8], [[26, -65], [28.5, corner(-14.1)[1] - 0.2], 7.8], [[30, -64.5], corner(-14.1), 7.8], [[36.5, -60.5], E(-eN), 7.8], [[46.8, -30], E(-FOLD(L.club)), 7.8],
  )
  {
    const st = [...ring, ring[0]].map(([a, b, z]): V3[] => [v3(a, 0), v3(a, 1.4), ...stepPts(v3(a, 1.4), v3(b, z), N.lower), v3(b, 0)])
    shell(st, [conc, ...Array(stepN(N.lower)).fill(seats), conc], [0, 0, 1], N.lower > 1 ? 2 : 1)
    if (D) for (let i = 0; i < ring.length; i++) {
      const [a0, b0, z0] = ring[i], [a1, b1, z1] = ring[(i + 1) % ring.length]
      const m = Math.max(1, Math.round(len2(b0, b1) / 9.6)), along: XY = [b1[0] - b0[0], b1[1] - b0[1]]
      for (let k = 0; k < m; k++) aisle(conc, [mix(a0[0], a1[0], k / m), mix(a0[1], a1[1], k / m), 1.4], [mix(b0[0], b1[0], k / m), mix(b0[1], b1[1], k / m), mix(z0, z1, k / m)], N.lower, along)
    }
  }

  // -------------------------------------------------------------------------
  // The sideline stands: suites, club tier, suites, upper deck, its raking
  // underside, the terrace at 24.5 m and the outer wall.
  const sideSec = (s: number, end: number | null, y0: number): V3[] => {
    const q = (l: Line, z: number): V3 => P(s, l, end === null ? Math.sign(y0) * FOLD(l) : end * endY(l, STAND), z)
    return [
      q(L.club, 7.8), q(L.clubIn, 7.8), q(L.clubIn, 12.6), q(L.club, 12.6), q(L.club, 14.9), ...stepPts(q(L.club, 14.9), q(L.up, 21.3), N.club),
      q(L.upIn, 21.3), q(L.upIn, 26.8), q(L.up, 26.8), q(L.up, 29.3), q(L.upIn, 29.3), ...stepPts(q(L.upIn, 29.6), q(L.back, 46), N.upper),
      q(L.back, 47), q(L.back2, 47), q(L.back2, 45), q(L.core, 34.5), q(L.core, 24.5), q(L.wall, 24.5), q(L.wall, 0),
    ]
  }
  const sideParts = [conc, glass, conc, conc, ...Array(stepN(N.club)).fill(steel), conc, glass, conc, conc, conc, ...Array(stepN(N.upper)).fill(seats), conc, conc, conc, conc, conc, conc, conc]
  for (const s of [1, -1]) {
    const st = [sideSec(s, -1, 0), sideSec(s, null, -1), sideSec(s, null, 1), sideSec(s, 1, 0)]
    // The walkway behind the lower bowl, facing up, orients the shell.
    shell(st, sideParts, [0, 0, 1], 0)
    for (const k of [0, 3]) {
      const c = st[k], foot: V3 = [c[0][0], c[0][1], 0]
      endCap(steel, [foot, ...c], [s * -CUT, k ? 1 : -1, 0])
    }
  }

  // -------------------------------------------------------------------------
  // The south stand: the club tier carried round the corner, the upper deck,
  // the terrace at 30.2 m.
  const cutE = (l: Line, z: number): V3 => P(1, l, -endY(l, STAND), z)
  {
    const sec = (q: (o: number, z: number) => V3): V3[] => [q(-14.1, 7.8), q(-11, 7.8), q(-11, 12.6), q(-14.1, 12.6), q(-14.1, 14.9), ...stepPts(q(-14.1, 14.9), q(0, 21.3), N.club), q(3, 21.3), q(3, 7.8)]
    const a = sec((o, z) => cutE(o === -11 ? L.clubIn : o === -14.1 ? L.club : o === 0 ? L.up : L.upIn, z))
    const b = sec((o, z) => v3(corner(o), z)), c = sec((o, z) => [27 - (o + 14.1) * 0.35, flat(o), z])
    shell([a, b, c], [conc, glass, conc, conc, ...Array(stepN(N.club)).fill(steel), conc, null], [0, 0, 1], 0)
    const e = c.length - 1
    endCap(conc, [[c[1][0], c[1][1], 0], ...c.slice(1), [c[e][0], c[e][1], 0]], [-1, 0, 0])
    prism([[23, -99.4], [27.4, flat(-14.1) + 0.6], [c[1][0] + 0.4, c[1][1] - 0.4], [21.6, -105.8]], 0, 7.7, conc, conc) // the floor beside it
  }
  const southUp = (q: (o: number, z: number) => V3): V3[] => [
    q(3, 21.3), q(3, 26.8), q(0, 26.8), q(0, 29.2), q(2, 29.2), ...stepPts(q(2, 29.4), q(18.2, 41.4), N.end),
    q(18.2, 42.4), q(19.2, 42.4), q(19.2, 40.4), q(11.5, 35), q(11.5, 30.2), q(27.7, 30.2), q(27.7, 0),
  ]
  // the club floor runs back to the suites' glass, which stands askew to it
  { const a = cutE(L.upIn, 0), k = corner(3); prism([[a[0], a[1]], k, diag(3, 0)], 20.5, 21.3, conc, conc) }
  const westX = (o: number) => -32 - 0.357 * Math.min(o, 19.2)
  {
    const a = southUp((o, z) => v3(diag(o, 0), z)), b = southUp((o, z) => v3(corner(o), z)), c = southUp((o, z) => [westX(o), flat(o), z])
    shell([a, b, c], [glass, conc, conc, conc, ...Array(stepN(N.end)).fill(seats), conc, conc, conc, conc, conc, conc, steel], [0, 0, 1], 3)
    endCap(conc, [v3(diag(3, 0), 0), ...a], [0.797, 0.603, 0])
    endCap(steel, [[westX(3), flat(3), 0], ...c], [-1, 0, 0])
    // The flat roof strip behind the corner deck's rim (lidar, 39 m).
    solid([diag(19.2, 1), diag(24, 1), diag(24, 30), diag(19.2, 30)], 37.8, 39, steel, conc)
  }
  // Under the board: the end wall, and a short ledge of seats over it.
  prism([[-32, -99.5], [23.6, -99.5], [22, -106.3], [-32, -106.3]], 0, 21.3, conc, conc)
  // The stair and landing between the east stand and the corner deck.
  {
    const w = P(1, L.wall, -endY(L.wall, STAND), 0), k = P(1, L.core, -endY(L.core, STAND), 0), u = cutE(L.up, 0)
    prism([[u[0], u[1]], diag(0, 0), diag(17, 0), [k[0], k[1]]], 0, 29.4, conc, conc)
    prism([[k[0], k[1]], diag(17, 0), diag(27.7, 0), [w[0], w[1]]], 0, 24.5, steel, conc)
  }
  // The south-west corner: a small deck of club seats, the block behind it,
  // and the terrace running on west over the concourse.
  {
    const A: XY[] = [[-59, -97.5], [-50, -86.5], [-34, -98.5], [-43, -109.5]]
    const st = [[A[1], A[0]], [A[2], A[3]]].map(([f, b]): V3[] => [v3(f, 0), v3(f, 21), ...stepPts(v3(f, 21), v3(b, 26.2), D ? 5 : 1), v3(b, 0)])
    shell(st, [conc, ...Array(stepN(D ? 5 : 1)).fill(steel), conc], [0, 0, 1], D ? 2 : 1)
    endCap(conc, st[0], [-0.8, -0.6, 0]); endCap(conc, st[1], [0.8, 0.6, 0])
    prism([[-73, -95.5], [-59, -97.5], [-43, -109.5], [-34, -98.5], [-32, -104], [-30, -109], [-30, -117.5], [-46, -117.5], [-62, -106]], 0, 30.3, steel, conc)
  }
  prism([[-80, -117.4], [-38, -117.4], [-38, -131], [-80, -131]], 0, 30.2, steel, conc)

  // The screen on I-95: dark panels under a pale diamond lattice, hung in
  // front of the terrace's wall, both ends raked (2024 and 2025 photos; the
  // X-braced panels of the 2012 aerial are behind it).
  const screen = (a: XY, b: XY, la: number, lb: number, pitch: number, w: number) => {
    const l = len2(a, b), u: XY = [(b[0] - a[0]) / l, (b[1] - a[1]) / l], o: XY = [u[1], -u[0]]
    const z0 = 7.2, z1 = 31.6, at = (s: number, d: number, z: number): V3 => [a[0] + u[0] * s + o[0] * d, a[1] + u[1] * s + o[1] * d, z]
    const fa = (z: number) => la * (z1 - z) / (z1 - z0), fb = (z: number) => l - lb * (z1 - z) / (z1 - z0)
    const F = (d: number) => [at(fa(z0), d, z0), at(fb(z0), d, z0), at(fb(z1), d, z1), at(fa(z1), d, z1)]
    const f = F(1.5), g = F(0.6)
    quad(steel, f, [o[0], o[1], 0]); quad(steel, g, [-o[0], -o[1], 0])
    for (let i = 0; i < 4; i++) { const j = (i + 1) % 4, n: V3 = i === 0 ? [0, 0, -1] : i === 2 ? [0, 0, 1] : [u[0] * (i === 1 ? 1 : -1), u[1] * (i === 1 ? 1 : -1), 0]; quad(steel, [f[i], f[j], g[j], g[i]], n) }
    // the lattice: diagonals clipped to the panel, as closed bars
    const H = z1 - z0
    for (const sg of [1, -1]) for (let c = -H; c < l + H; c += pitch) {
      const S = (z: number) => c + sg * (z - z0) + (sg < 0 ? H : 0)
      let t0 = z0 + 0.15, t1 = z1 - 0.15
      // clip s between the raked ends (both linear in z)
      for (const [lim, side] of [[(z: number) => fa(z) + 0.4, 1], [(z: number) => fb(z) - 0.4, -1]] as [(z: number) => number, number][]) {
        const g0 = (S(t0) - lim(t0)) * side, g1 = (S(t1) - lim(t1)) * side
        if (g0 < 0 && g1 < 0) { t0 = t1; break }
        const x = t0 + (t1 - t0) * g0 / (g0 - g1)
        if (g0 < 0) t0 = x; else if (g1 < 0) t1 = x
      }
      if (t1 - t0 < 1) continue
      const A = at(S(t0), 1.5, t0), B = at(S(t1), 1.5, t1), h = w / 2 * Math.SQRT2
      const q = (Q: V3, k: number, d: number): V3 => [Q[0] + u[0] * k * h + o[0] * d, Q[1] + u[1] * k * h + o[1] * d, Q[2]]
      const d = sg > 0 ? 0.24 : 0.16
      quad(conc, [q(A, -1, d), q(A, 1, d), q(B, 1, d), q(B, -1, d)], [o[0], o[1], 0])
      for (const k of [-1, 1]) quad(conc, [q(A, k, 0), q(B, k, 0), q(B, k, d), q(A, k, d)], [u[0] * k, u[1] * k, -sg * k])
      for (const [Q, z] of [[A, -1], [B, 1]] as [V3, number][]) quad(conc, [q(Q, -1, 0), q(Q, 1, 0), q(Q, 1, d), q(Q, -1, d)], [0, 0, z])
    }
  }
  const sc = corner(27.7), dEnd = diag(27.7, 0)
  screen([-91, -131], [sc[0], sc[1]], 9, 0, D ? 4.6 : 13, D ? 0.34 : 0.7)
  screen([sc[0], sc[1]], [dEnd[0] + 4, dEnd[1] + 3], 0, 7, D ? 4.6 : 13, D ? 0.34 : 0.7)

  // -------------------------------------------------------------------------
  // The north stand: the board wall, the front rows, the deck, its rim, the
  // terrace at 28.3 m, a low block along the outside.
  {
    const q = (x: number, w: number) => (y: number, z: number): V3 => [x + w * (y - 92.3), y, z]
    const sec = (f: (y: number, z: number) => V3): V3[] => [
      f(92.3, 0), f(92.3, 24.2), f(95.6, 24.2), f(95.6, 25.6), ...stepPts(f(95.6, 25.6), f(116.6, 39.8), N.end), f(116.6, 40.8), f(117.8, 40.8), f(117.8, 38.9), f(110.5, 33.8), f(110.5, 28.3), f(125.2, 28.3), f(125.2, 0),
    ]
    const st = [sec(q(-20, 0)), sec(q(43.5, 0.17))]
    shell(st, [conc, conc, conc, ...Array(stepN(N.end)).fill(seats), conc, conc, conc, conc, conc, conc, conc], [0, 0, 1], 1)
    endCap(conc, st[0], [-1, 0, 0]); endCap(conc, st[1], [1, 0, 0])
    prism([[-17, 125], [48, 125], [48, 130], [-17, 130]], 0, 6.6, conc, conc)
    // The north front (2013 photo): three great arched windows between brick
    // piers, a narrow bay beside them, a grey parapet over all.
    const yw = 125.2, piers: [number, number][] = [[46.6, 1.3], [29, 1.3], [11.4, 1.3], [-7.6, 2.4], [-18.6, 1.3]]
    for (const [x, w] of piers) block(brick, [x, yw + 0.45], [1, 0], w, 0.55, x < -17 ? 0 : 6.5, 25.6)
    block(steel, [14, yw + 0.35], [1, 0], 34.05, 0.6, 25.55, 28.5, true)
    for (let k = 0; k < 4; k++) {
      const x1 = piers[k][0] - piers[k][1], x0 = piers[k + 1][0] + piers[k + 1][1], c = (x0 + x1) / 2, h = (x1 - x0) / 2
      const q = (x: number, z: number, d: number): V3 => [x, yw + d, z]
      const n = k < 3 ? (D ? 10 : 6) : 1, zs = (t: number) => (k < 3 ? 19.6 + 3 * Math.sqrt(Math.max(0, 1 - (0.93 * t) ** 2)) : 24.6) // the arch's line
      for (let m = 0; m < n; m++) {
        const a = -1 + (2 * m) / n, e = -1 + (2 * (m + 1)) / n, xa = c + a * h, xe = c + e * h
        quad(glass, [q(xa, 6.6, 0.1), q(xe, 6.6, 0.1), q(xe, zs(e), 0.1), q(xa, zs(a), 0.1)], [0, 1, 0])
        quad(steel, [q(xa, zs(a), 0.32), q(xe, zs(e), 0.32), q(xe, 25.7, 0.32), q(xa, 25.7, 0.32)], [0, 1, 0])
        quad(steel, [q(xa, zs(a), 0.02), q(xe, zs(e), 0.02), q(xe, zs(e), 0.32), q(xa, zs(a), 0.32)], [0, 0, -1])
      }
      if (D) {
        if (k < 3) { block(steel, [c, yw + 0.18], [1, 0], 0.3, 0.2, 6.5, 22.5); for (const t of [-0.5, 0.5]) block(steel, [c + t * h, yw + 0.16], [1, 0], 0.12, 0.16, 6.5, 22) }
        for (const z of [10.6, 14.8, 19]) block(steel, [c, yw + 0.17], [1, 0], h, 0.18, z, z + 0.35, true)
      }
    }
    // the timing booth on the rim, and its twin on the south rim (lidar)
    block(conc, [5, 116.2], [1, 0], 3, 2, 38, 42.6, true)
    block(conc, [4, -121], [1, 0], 4, 2.2, 39.5, 44.8, true)
  }

  // The video boards on the end walls, 192 x 27 ft (north) and 160 x 27 ft (south).
  for (const [y, w, z0, uc] of [[92.3, 58.5, 11.6, 11.5], [-99.5, 48.8, 11.2, -4.6]] as [number, number, number, number][]) {
    const f = -Math.sign(y)
    block(steel, [uc, y + f * 0.45], [1, 0], w / 2 + 0.7, 0.45, z0 - 0.7, z0 + 8.9, true)
    const q = (x: number, z: number): V3 => [uc + x, y + f * (0.9 + 0.08), z]
    quad(glass, [q(-w / 2, z0), q(w / 2, z0), q(w / 2, z0 + 8.2), q(-w / 2, z0 + 8.2)], [0, f, 0])
    if (D) { // a raised rim round the screen
      const r = (x: number, z: number, hx: number, hz: number) => box(steel, [uc + x, y + f * 1.05, z], Z3, [hx, 0.2, hz], true)
      r(0, z0 - 0.35, w / 2 + 0.7, 0.35); r(0, z0 + 8.55, w / 2 + 0.7, 0.35)
      for (const k of [-1, 1]) r(k * (w / 2 + 0.35), z0 + 4.1, 0.35, 4.1)
      for (const k of [-0.3, 0.3]) r(k * w, z0 + 4.1, 0.15, 4.1)
    }
  }

  // -------------------------------------------------------------------------
  // The canopies: one roof over each upper deck, folded in plan with the
  // stand; white, with grey panels let into it (solar panels on the ends, the
  // sign's field in the middle, NAIP), a white skirt rolling down at the back.
  for (const s of [1, -1]) {
    const yr = (l: Line, t: number) => (Math.abs(t) === 2 ? Math.sign(t) * endY(l, ROOF) : Math.sign(t) * FOLD(l))
    const sec = (t: number): V3[] => ([[L.roofIn, 51.9], [L.roofIn, 53.6], [L.eave, 53], [L.roofOut, 49.6], [L.roofOut, 48.9], [L.eave, 51.4], [L.roofIn, 51.9]] as [Line, number][])
      .map(([l, z]) => { const y = yr(l, t), e = Math.abs(t) === 2 ? -1.6 * (1 - (off(L.roofIn, y) - 60) / 27) : 0; return P(s, l, y, z + Math.max(-1.2, e)) })
    const st = [-2, -1, 1, 2].map(sec)
    shell(st, [steel, top, top, steel, steel, steel], [0, 0, 1], 1)
    for (const k of [0, 3]) endCap(steel, st[k].slice(0, 6), [s * -CUT, k ? 1 : -1, 0])
    // panels, 0.14 m proud with closed sides
    const zt = (y: number, f: number) => { const a = Math.abs(y), e = a > 34 ? Math.max(-1.2, -1.6 * (1 - (off(L.roofIn, a) - 60) / 27)) * Math.min(1, (a - 34) / 75) : 0; return mix(53.6, 53, f) + e }
    const pane = (y0: number, y1: number, f0: number, f1: number) => {
      const q = (y: number, f: number, h: number): V3 => [X0 + s * mix(off(L.roofIn, y), off(L.eave, y), f), y, zt(y, f) + h]
      const c = [[y0, f0], [y1, f0], [y1, f1], [y0, f1]] as XY[]
      quad(steel, c.map(([y, f]) => q(y, f, 0.16)), [0, 0, 1])
      for (let i = 0; i < 4; i++) { const a = c[i], b = c[(i + 1) % 4]; quad(steel, [q(...a, 0.16), q(...b, 0.16), q(...b, -0.1), q(...a, -0.1)], i === 0 ? [-s, 0, 0] : i === 2 ? [s, 0, 0] : [0, i === 1 ? 1 : -1, 0]) }
    }
    pane(-32.5, 32.5, 0.06, 0.95)
    for (const g of [1, -1]) if (D) for (let k = 0; k < 6; k++) pane(...([g * (39 + k * 10.4), g * (49 + k * 10.4)].sort((a, b) => a - b) as XY), 0.24, 0.7)
    else pane(...([g * 39, g * 101].sort((a, b) => a - b) as XY), 0.24, 0.7)

    // The steel: raking masts from the terrace up past the roof's back edge
    // to a chord along the tops, with struts back to the roof (photos). NAIP
    // gives the spacing: 9.8 m in the middle, 9.3 m along y on the ends.
    const ys: number[] = [4.9, 14.6, 24.4, KINK]
    for (let k = 1; k <= 6; k++) ys.push(KINK + 9.3 * k)
    const all = [...ys.map((v) => -v).reverse(), ...ys]
    const crown = (y: number): V3 => P(s, L.ridge, y, 55.8)
    for (const y of all.filter((_, i) => D || i % 2 === 0 || i === 19)) {
      const foot: V3 = [X0 + s * (off(L.wall, y) - 1.6), y, 24.3], c = crown(y)
      beam(steel, foot, c, D ? 0.75 : 1, D ? 0.95 : 1.2)
      beam(steel, [c[0], y, c[2] - 0.2], [X0 + s * (off(L.eave, y) - 4), y, 53.1], 0.45, 0.5)
      // the raker under the deck
      beam(steel, [X0 + s * (off(L.core, y) - 0.3), y, 33.2], [X0 + s * (off(L.back2, y) + 0.4), y, 43.7], 0.7, 1.3)
      if (D) beam(steel, [X0 + s * (off(L.wall, y) + 0.6), y, 29.6], [X0 + s * (off(L.core, y) + 3), y, 36], 0.4, 0.45)
    }
    const line = [...[-117.5, ...all, 117.5].filter((y) => Math.abs(y) > 117 || Math.abs(y) === KINK)]
    for (let k = 0; k < line.length - 1; k++) beam(steel, k === 0 ? P(s, L.ridge, line[0], 54.2) : crown(line[k]), k === line.length - 2 ? P(s, L.ridge, line[k + 1], 54.2) : crown(line[k + 1]), 0.6, 0.6)
    const eaveAt = (y: number, z: number): V3 => [X0 + s * (off(L.roofOut, y) + 0.45), y, z]
    for (const [a, c] of [[-110, -KINK], [-KINK, KINK], [KINK, 110]]) beam(steel, eaveAt(a, 49.1), eaveAt(c, 49.1), 0.5, 0.9)
    for (const g of [-1, 1]) beam(steel, eaveAt(g * 109.5, 49.1), P(s, L.ridge, g * 117.4, 54.2), 0.45, 0.5)
    for (const y of [99, 108]) for (const g of [-1, 1]) beam(steel, P(s, L.ridge, g * y, 55), [X0 + s * (off(L.eave, y) - 3), g * y, 52], 0.45, 0.5)

    if (D) {
      // floodlights along the inner edge, under the roof
      for (let i = 0; i < all.length - 1; i++) {
        if (i % 2 && Math.abs(all[i]) > 30) continue
        const y = (all[i] + all[i + 1]) / 2, c = P(s, [L.roofIn[0] + 1.2, L.roofIn[1]], y, 50.6)
        const u: XY = [-s * L.roofIn[1] * (Math.abs(y) > 34 ? Math.sign(y) : 0), 1]
        block(steel, [c[0], c[1]], u, 2.6, 0.35, 49.9, 52.2, true)
        block(p.lamp, [c[0] - s * 0.42, c[1]], u, 2.4, 0.12, 50.1, 51.3, true)
      }
    }
  }

  // -------------------------------------------------------------------------
  // The sideline facades: a ribbed plinth, an open dark ground storey, a
  // band of green-tinted glass, two storeys of glazing; twin brick piers and
  // dark columns by turns, standing on the masts' lines (2012, 2024, 2025).
  const ys2 = [4.9, 14.6, 24.4, KINK, 43.5, 52.8, 62.1, 71.4, 80.7, 90]
  const col = [...ys2.map((v) => -v).reverse(), ...ys2]
  const isBrick = (y: number) => { const a = Math.abs(y); return a === 14.6 || a === KINK || a === 52.8 || a === 71.4 || a === 90 }
  for (const s of [1, -1]) {
    // [y0, y1] ranges of the wall that stand clear of the towers
    const hid = (y: number) => (s > 0 ? y > -17 && y < 36 : (y > -82 && y < -36) || (y > 34 && y < 78))
    for (let i = 0; i < col.length - 1; i++) {
      const y0 = col[i], y1 = col[i + 1], ym = (y0 + y1) / 2
      if (hid(ym) && hid(y0) && hid(y1)) continue
      const q = (y: number, d: number, z: number): V3 => [X0 + s * (off(L.wall, y) + d), y, z]
      const face = (part: Part, z0: number, z1: number, d = 0.08, e = 0) => quad(part, [q(y0 + e, d, z0), q(y1 - e, d, z0), q(y1 - e, d, z1), q(y0 + e, d, z1)], [s, 0, 0])
      if (D) {
        face(steel, 5.2, 11.6); face(glass, 12, 15.4); face(glass, 16, 23.6)
        const band = (z0: number, z1: number, d: number, part = conc) => beam2(part, q(y0, 0, z0), q(y1, 0, z0), z1 - z0, d, s)
        band(0, 5.2, 0.3); band(11.5, 12.1, 0.5); band(15.3, 16.1, 0.5, steel); band(19.6, 19.95, 0.35, steel); band(23.5, 24.5, 0.6)
        for (const t of [1 / 3, 2 / 3]) { const m = q(mix(y0, y1, t), 0.15, 0); block(steel, [m[0], m[1]], [0, 1], 0.12, 0.2, 16.05, 23.55) }
      } else { face(steel, 4.5, 11.4); face(glass, 12.4, 23.4) }
    }
    for (const y of col) {
      if (hid(y)) continue
      const d = off(L.wall, y), br = isBrick(y)
      if (br && D) for (const g of [-1, 1]) block(brick, [X0 + s * (d + 0.6), y + g * 0.85], [0, 1], 0.65, 0.9, 5.2, 24.7)
      else if (br) block(brick, [X0 + s * (d + 0.6), y], [0, 1], 1.5, 0.9, 4.5, 24.7, true)
      if (D && br) block(conc, [X0 + s * (d + 0.6), y], [0, 1], 1.7, 1.05, 0, 5.2)
      if (D && !br) block(steel, [X0 + s * (d + 0.45), y], [0, 1], 0.35, 0.65, 0, 25.4)
    }
    if (D) {
      // the terrace: a rail on posts, and the white stalls against the core wall
      for (let i = 0; i < col.length - 1; i++) {
        const y0 = col[i], y1 = col[i + 1], e = (y: number, z: number): V3 => [X0 + s * (off(L.wall, y) - 0.25), y, z]
        beam(steel, e(y0, 25.6), e(y1, 25.6), 0.12, 0.12)
        beam(steel, e((y0 + y1) / 2, 24.45), e((y0 + y1) / 2, 25.6), 0.12, 0.12)
        if (i % 3 !== 2) {
          const ym = (y0 + y1) / 2, u: XY = [-s * (Math.abs(ym) > 34 ? 0.3 * Math.sign(ym) : 0), 1], c: XY = [X0 + s * (off(L.core, ym) + 2), ym]
          block(top, c, u, 3.4, 2.1, 24.5, 28.6)
          const o: XY = [s * u[1], -s * u[0]], l = Math.hypot(...o)
          block(steel, [c[0] + o[0] / l * 2.12, c[1] + o[1] / l * 2.12], u, 2.4, 0.12, 25.6, 27.7, true)
        }
      }
    }
  }

  // -------------------------------------------------------------------------
  // The blocks outside, at their lidar places and heights.
  // East tower, turned 15 degrees: 38.5 m at its south end, 34 m, 28 m.
  {
    const o: XY = [113.4, -17.5], u: XY = [0.259, 0.966], v: XY = [0.966, -0.259]
    const q = (a: number, b: number): XY => [o[0] + u[0] * a + v[0] * b, o[1] + u[1] * a + v[1] * b]
    prism([[105, -17.5], q(0, 0), q(0, 11.5), q(23, 14), q(23, -8)], 0, 38.5, conc, conc)
    prism([[105, 5], q(23, 0), q(23, 14), q(41, 17), q(41, -8)], 0, 34.5, conc, conc)
    const stair: XY[] = [[105, 23], q(41, 0), q(41, 17), q(52, 19), q(54, -4), [105, 36]]
    if (!D) prism(stair, 0, 28, conc, conc)
    else {
      prism([[104.2, 23.5], q(41.5, 0), q(41.5, 14), q(49, 15.5), q(51, -4), [104.2, 34]], 0, 27.6, brick, conc)
      for (const z of [4.8, 9.6, 14.4, 19.2, 23.6, 27.6]) solid(stair, z, z + 0.5, conc, conc)
      for (const [a, c] of [[42, 16.6], [47, 17.5], [51.6, 18.4], [52.4, 12], [53, 5], [53.4, -1]]) block(steel, q(a, c), u, 0.25, 0.25, 0, 29.2)
    }
    // its dark recessed bay and the board on its outer face
    const f = (a: number, d: number): XY => { const b = a < 23 ? mix(11.5, 14, a / 23) : mix(14, 17, (a - 23) / 18); return q(a, b + d) }
    const slab = (a0: number, a1: number, z0: number, z1: number, d: number, part: Part) => {
      const A = f(a0, 0), B = f(a1, 0), n: XY = [B[1] - A[1], -(B[0] - A[0])], l = Math.hypot(...n)
      block(part, [(A[0] + B[0]) / 2 + n[0] / l * d * 0.375, (A[1] + B[1]) / 2 + n[1] / l * d * 0.375], [B[0] - A[0], B[1] - A[1]], len2(A, B) / 2, 0.625 * d, z0, z1, true)
    }
    slab(4, 10, 8, 33, 0.35, steel); slab(25, 39, 9, 27, 0.6, steel)
    if (D) { slab(12, 13, 0.1, 36, 0.3, steel); for (const z of [14, 20, 26]) slab(4.15, 9.85, z, z + 0.5, 0.6, conc); slab(1, 20, 5.4, 6.2, 0.4, steel); slab(14, 20, 0.1, 4, 0.4, steel) }
  }
  // West: the two sign towers either side of the west gate, each with a
  // lower stair block behind it.
  for (const [x0, x1, y0, y1, h] of [[-113.5, -99, -53, -36, 38.3], [-113.5, -95, -68, -53, 33.5], [-112, -100, -81, -68, 28.3], [-113, -100, 34, 48.5, 37.8], [-111.5, -100, 48.5, 89, 28.2], [-100, -90, 50, 77, 34.4], [-100, -92, -78, -68, 30]] as number[][]) {
    const cx = (x0 + x1) / 2, cy = (y0 + y1) / 2, frame = D && (h === 28.3 || h === 28.2)
    if (!frame) { block(conc, [cx, cy], [1, 0], (x1 - x0) / 2, (y1 - y0) / 2, 0, h); continue }
    openFrame(p, [x0, y0, x1, y1], h, 5)
  }
  prism([[-110.5, -34], [-98, -34], [-98, 34], [-110.5, 34]], 0, 7.4, conc, conc) // the west gate's roof
  if (D) {
    for (const [x, y, w] of [[-113.5, -44.5, 5.5], [-113, 41, 4.5]]) { // dark sign fields on the towers
      block(steel, [x - 0.15, y], [0, 1], w, 0.17, 12, 32, true)
    }
    block(brick, [-105, -53.6], [1, 0], 5, 0.7, 4, 33.9)
    for (const y of [-28, -20, -12, -4, 4, 12, 20, 28]) { block(conc, [-110.9, y], [0, 1], 0.4, 0.45, 0, 7.4); if (y < 28) block(steel, [-110.55, y + 4], [0, 1], 3.2, 0.1, 0.2, 5.6) }
  }
  // North-west: the round bar deck, the lift block and the lattice sign tower.
  {
    const c: XY = [-35.5, 109]
    cylinder(steel, c, 8, 0, 25.2, D ? 16 : 10, conc)
    if (D) for (const z of [8.5, 13, 17.5, 22]) { cylinder(conc, c, 8.5, z, z + 0.7, 16, conc); disc(conc, c, 8.5, z, 16) }
    block(steel, [-28, 112], [1, 0], 4.2, 9.2, 0, 34.3)
    const X = [-38.2, -31.4], Y = [102.6, 118.6]
    for (const x of X) for (const y of Y) beam(steel, [x, y, 24], [x, y, 67], 0.7, 0.7)
    const levels = D ? [31, 37, 43, 49, 55, 61, 66.7] : [36, 49, 66.5]
    for (const z of levels) { for (const x of X) beam(steel, [x, Y[0], z], [x, Y[1], z], 0.45, 0.45); for (const y of Y) beam(steel, [X[0], y, z], [X[1], y, z], 0.45, 0.45) }
    if (D) for (let i = 0; i < levels.length - 1; i++) for (const x of X) { const g = i % 2; beam(steel, [x, Y[g], levels[i]], [x, Y[1 - g], levels[i + 1]], 0.3, 0.3) }
    block(steel, [-34.8, 103], [1, 0], 3, 0.5, 26, 62, true) // the sign panel, towards the field
    if (D) for (const z of [33, 45, 57]) { block(steel, [-34.8, 110.6], [1, 0], 3.2, 7.8, z, z + 0.3, true) }
  }
  // North-east: the seat block's end house, its bridge and the slanted ramp.
  {
    prism([[41, 92.3], [52, 81], [60, 81], [67, 91], [60, 96], [50, 104], [45.4, 104]], 0, 23.8, conc, conc)
    solid([[48, 99], [62.5, 89], [66, 93.5], [51, 104.5]], 23.7, 28.9, conc, top)
    solid([[66, 90], [80, 95.4], [80, 98.4], [65, 93.4]], 22.8, 26, conc, conc)
    const r: XY[] = [[68.5, 131.5], [79, 134.5], [88, 109.5], [82, 98.5], [78.5, 98.5]]
    if (!D) prism(r, 0, 27.6, steel, conc)
    else {
      const inn: XY[] = r.map(([x, y]) => [78 + (x - 78) * 0.6, 115 + (y - 115) * 0.88])
      prism(inn, 0, 27, steel, conc)
      for (const z of [4.6, 9.2, 13.8, 18.4, 23, 27.2]) solid(r, z, z + 0.55, conc, conc)
      for (let i = 0; i < r.length; i++) { const a = r[i], b = r[(i + 1) % r.length], m = Math.max(1, Math.round(len2(a, b) / 6)); for (let k = 0; k < m; k++) { const c: XY = [mix(a[0], b[0], k / m), mix(a[1], b[1], k / m)], g: XY = [c[0] + (78 - c[0]) * 0.035, c[1] + (115 - c[1]) * 0.035]; block(steel, g, [1, 0], 0.28, 0.28, 0, 28.8) } }
    }
    // the open stair at the west stand's north end (2013 photo; lidar 29 m)
    if (D) openFrame(p, [-74.5, 94, -67.5, 108], 29, 4.8)
    else block(steel, [-71, 101], [1, 0], 3.5, 7, 0, 29)
    // the raised plazas in the open north corners (lidar, 7.4 m)
    prism([[45.4, 104], [50, 104], [66, 93.5], [78.5, 98.5], [76, 113], [54, 116], [48.4, 121]], 0, 7.3, conc, conc)
    prism([[-46.5, 75.5], [-42, 88], [-31, 95.2], [-20, 92.5], [-20, 100], [-46, 112], [-66, 108], [-74, 96]], 0, 7.3, conc, conc)
  }

  if (D) details(p, { diag, corner, flat, all: col })
  return p
}

/** A wall panel along a facade bay: from a to b (plan points at z0), h high, standing d proud of the wall towards s. */
function beam2(part: Part, a: V3, b: V3, h: number, d: number, s: number) {
  const f = (q: V3, e: number, z: number): V3 => [q[0] + s * e, q[1], q[2] + z]
  quad(part, [f(a, d, 0), f(b, d, 0), f(b, d, h), f(a, d, h)], [s, 0, 0])
  quad(part, [f(a, 0, h), f(b, 0, h), f(b, d, h), f(a, d, h)], [0, 0, 1])
  if (a[2] > 0.01) quad(part, [f(a, 0, 0), f(b, 0, 0), f(b, d, 0), f(a, d, 0)], [0, 0, -1])
  for (const [q, t] of [[a, Math.sign(a[1] - b[1])], [b, Math.sign(b[1] - a[1])]] as [V3, number][]) quad(part, [f(q, 0, 0), f(q, d, 0), f(q, d, h), f(q, 0, h)], [0, t, 0])
}
/** A down-facing disc. */
export function disc(p: Part, c: XY, r: number, z: number, n: number) {
  const q = (k: number): V3 => [c[0] + Math.cos((k / n) * 2 * Math.PI) * r, c[1] + Math.sin((k / n) * 2 * Math.PI) * r, z]
  for (let i = 1; i < n - 1; i++) quad(p, [q(0), q(i), q(i + 1), q(i + 1)], [0, 0, -1])
}
/** An open stair block: floors on columns round a dark core. */
function openFrame(p: Parts, [x0, y0, x1, y1]: number[], h: number, floor: number) {
  const cx = (x0 + x1) / 2, cy = (y0 + y1) / 2, hx = (x1 - x0) / 2, hy = (y1 - y0) / 2, n = Math.round(h / floor)
  block(p.steel, [cx, cy], [1, 0], hx - 2, hy - 2, 0, h - 0.6)
  for (let k = 1; k <= n; k++) block(p.conc, [cx, cy], [1, 0], hx, hy, (h * k) / n - 0.6, (h * k) / n, true)
  const m = Math.max(1, Math.round((y1 - y0) / 6.5))
  for (let k = 0; k <= m; k++) for (const x of [x0 + 0.5, x1 - 0.5]) block(p.steel, [x, mix(y0 + 0.5, y1 - 0.5, k / m)], [1, 0], 0.3, 0.3, 0, h - 0.55)
}

function details(p: Parts, g: { diag: (o: number, a: number) => XY; corner: (o: number) => XY; flat: (o: number) => number; all: number[] }) {
  const { seats, conc, steel, top, glass } = p
  // Upper decks and club tiers on the sidelines: 13 blocks of seats between
  // 14 stairs (2024 photo), a stair mouth at the foot of each stair.
  for (const s of [1, -1]) {
    const at = (l: Line, t: number): XY => { // t from -1 (south end) to 1 (north end) along the line's own length
      const y = t * endY(l, STAND)
      return [X0 + s * off(l, y), y]
    }
    for (let k = 0; k < 12; k++) {
      const t = s * (1 - 2 * STAIRS[k])
      const f = at(L.upIn, t), b = at(L.back, t), u: XY = [s * (Math.abs(f[1]) > 34 ? -0.32 * Math.sign(f[1]) : 0), 1]
      aisle(conc, [mix(f[0], b[0], 2 / 7), mix(f[1], b[1], 2 / 7), mix(29.6, 46, 2 / 7)], [b[0], b[1], 46], 10, u)
      const m: V3 = [mix(f[0], b[0], 0.1), mix(f[1], b[1], 0.1), 30.6]
      mouth(p, m, [s, 0], 3.2, 2.7, 3.6, 1.35)
      const c = at(L.club, t), d = at(L.up, t)
      const c0 = k % 2 ? 0.6 : 0
      aisle(conc, [mix(c[0], d[0], c0), mix(c[1], d[1], c0), mix(14.9, 21.3, c0)], [d[0], d[1], 21.3], k % 2 ? 2 : 5, u)
      if (k % 2) mouth(p, [mix(c[0], d[0], 0.32), mix(c[1], d[1], 0.32), 16.9], [s, 0], 3, 2.5, 3)
    }
    // end rails of the banks: raked parapets on the diagonal cuts
    for (const e of [-1, 1]) {
      const f = at(L.upIn, e), b = at(L.back, e)
      beam(conc, [f[0], f[1], 30.6], [b[0], b[1], 47], 0.35, 1.2)
      const c = at(L.club, e), d = at(L.up, e)
      if (s < 0 || e > 0) beam(conc, [c[0], c[1], 15.7], [d[0], d[1], 22.1], 0.35, 1.1)
    }
    // ribbon boards on both fascias, and posts in the suite fronts
    for (const [l, z, h] of [[L.club, 13.3, 1.2], [L.up, 27.5, 1.2]] as [Line, number, number][]) {
      const st = [-0.985 * endY(l, STAND), -FOLD(l), FOLD(l), 0.985 * endY(l, STAND)]
      for (let i = 0; i < 3; i++) {
        const a: V3 = [X0 + s * off(l, st[i]), st[i], z], b: V3 = [X0 + s * off(l, st[i + 1]), st[i + 1], z]
        ribbon(glass, a, b, h, l === L.club ? 0.26 : 0.16, -s)
      }
    }
    for (const [l, z0, z1] of [[L.clubIn, 7.8, 12.6], [L.upIn, 21.3, 26.8]] as [Line, number, number][]) {
      const e = endY(l, STAND)
      for (let y = -e + 3; y < e - 2; y += 5.2) block(conc, [X0 + s * (off(l, y) - 0.12), y], [0, 1], 0.22, 0.14, z0, z1)
    }
  }
  // South stand: stairs and mouths on the flat and the corner deck.
  {
    const A = (o: number, k: number): XY => (k < 0 ? (() => { const c = g.corner(o), q = g.diag(o, 0), t = 1 + k; return [mix(q[0], c[0], t), mix(q[1], c[1], t)] as XY })() : [mix(g.corner(o)[0], -32 - 0.357 * o, k), g.flat(o)])
    const run = (ks: number[], u: XY, out: XY) => {
      for (const k of ks) {
        const f = A(2, k), b = A(18.2, k)
        aisle(conc, [mix(f[0], b[0], 4 / 11), mix(f[1], b[1], 4 / 11), mix(29.4, 41.4, 4 / 11)], [...b, 41.4] as V3, 7, u)
        mouth(p, [mix(f[0], b[0], 0.12), mix(f[1], b[1], 0.12), 30.3], out, 3.2, 2.7, 3.6, 1.35)
      }
    }
    run([-0.75, -0.5, -0.25], [0.797, 0.603], [0.603, -0.797])
    run([0.02, 1 / 7, 2 / 7, 3 / 7, 4 / 7, 5 / 7, 6 / 7], [1, 0], [0, -1])
    // club tier round the corner
    const cE: V3 = [X0 + off(L.club, endY(L.club, STAND)), -endY(L.club, STAND), 14.9], uE: V3 = [X0 + off(L.up, endY(L.up, STAND)), -endY(L.up, STAND), 21.3]
    const cC = g.corner(-14.1), uC = g.corner(0)
    for (const t of [0.05, 0.35, 0.65, 0.97]) aisle(conc, [mix(cE[0], cC[0], t), mix(cE[1], cC[1], t), 14.9], [mix(uE[0], uC[0], t), mix(uE[1], uC[1], t), 21.3], 5, [0.797, 0.603])
    // masts with lamps on both end rims (photos)
    const lamp = (q: XY, z: number, d: XY) => { beam(steel, [...q, z], [...q, z + 8] as V3, 0.35, 0.35); block(steel, [q[0] + d[0] * 0.5, q[1] + d[1] * 0.5], [-d[1], d[0]], 0.8, 0.3, z + 5.2, z + 7.8, true); block(p.lamp, [q[0] + d[0] * 0.88, q[1] + d[1] * 0.88], [-d[1], d[0]], 0.65, 0.1, z + 5.4, z + 7.6, true) }
    for (const k of [0.05, 0.22, 0.39, 0.72, 0.9]) lamp(A(18.8, k), 42.3, [0, 1])
    for (const k of [-0.8, -0.5, -0.2]) lamp(A(18.8, k), 42.3, [-0.603, 0.797])
    for (const x of [-16, -6, 15, 26, 36, 45]) lamp([x, 117.2], 40.7, [0, -1])
    // rakers under the rim and stalls on the terrace
    for (const k of [-0.95, -0.72, -0.48, -0.24, 0.02, 0.13, 0.25, 0.37, 0.49, 0.61, 0.73, 0.85, 0.97]) {
      const a = A(11.2, k), b = A(19.5, k), c = A(23, k)
      beam(steel, [...a, 33.6] as V3, [...b, 39.6] as V3, 0.6, 1.2)
      beam(steel, [...c, 30.1] as V3, [...b, 42.2] as V3, 0.5, 0.6)
    }
    for (const k of [0.08, 0.19, 0.31, 0.43, 0.67, 0.79, 0.91]) { const c = A(13.4, k); if (Math.abs(c[0] - 12) < 21) continue; block(top, c, [1, 0], 3, 1.9, 30.2, 34.2); block(steel, [c[0], c[1] - 1.95], [1, 0], 2, 0.12, 31.2, 33.4, true) }
    for (let x = -17; x < 48; x += 8.8) { beam(steel, [x, 110.2, 32.4], [x, 118.1, 38], 0.6, 1.2); beam(steel, [x, 121.5, 28.2], [x, 118.1, 40.6], 0.5, 0.6) }
    // terrace rail
    const e0 = g.diag(27.4, 0), e1 = g.corner(27.4)
    for (const [a, b] of [[e0, e1], [e1, [-79.7, -130.7]]] as [XY, XY][]) beam(steel, [...a, 32] as V3, [...b, 32] as V3, 0.15, 0.15)
    // fascia ribbons
    const q = g.corner(0), r = g.diag(0, 0)
    ribbonXY(glass, [r[0] - 0.4, r[1] - 0.3, 27.5] as V3, [...q, 27.5] as V3, 1.2, 0.16, [-0.603, 0.797]); ribbonXY(glass, [...q, 27.5] as V3, [-31.6, g.flat(0), 27.5], 1.2, 0.16, [0, 1])
    ribbonXY(glass, [cE[0], cE[1], 13.3], [...cC, 13.3] as V3, 1.2, 0.16, [-0.603, 0.797])
  }
  // North stand: five blocks of seats (2012, 2025), the front rows.
  for (const t of [1 / 5, 2 / 5, 3 / 5, 4 / 5]) {
    const x0 = mix(-20, 44.1, t), x1 = mix(-20, 47.6, t)
    aisle(conc, [mix(x0, x1, 3 / 11), mix(95.6, 116.6, 3 / 11), mix(25.6, 39.8, 3 / 11)], [x1, 116.6, 39.8], 8, [1, 0])
    mouth(p, [x0, 97, 26.6], [0, 1])
  }
  for (const [x0, x1, y, o] of [[-19, 43, 93.4, 1], [-31, 22, -100.6, -1]] as number[][]) { // the short front rows on both ledges
    const z = o > 0 ? 24.2 : 21.3
    block(seats, [(x0 + x1) / 2, y + o * 0.2], [1, 0], (x1 - x0) / 2, 0.45, z, z + 0.7)
    block(seats, [(x0 + x1) / 2, y + o * 1.1], [1, 0], (x1 - x0) / 2, 0.45, z, z + 1.25)
  }
  // Lettering.
  const put = (t: string, o: V3, u: V3, v: V3, n: V3, h: number, width: number, depth: number, serif = false, centre = true, part = top, free = false) => {
    const { pen, length } = text(t, serif ? 0.02 : 0.07, serif), a = centre ? -length / 2 : 0
    strokes(part, pen.paths, { width, depth, back: free, place: (x, y, w) => [0, 1, 2].map((k) => o[k] + u[k] * (a + x) * h + v[k] * y * h + n[k] * w) as V3 })
    return length * h
  }
  // On the roofs, tops of the letters towards the field (NAIP 2022).
  for (const s of [1, -1]) {
    const { length } = text('Lincoln Financial Field', 0.02, true), h = 54.5 / length
    const tilt = -0.6 / 16.5
    const d0 = 98.4 // the baseline's distance from the centre line
    const up: V3 = [-s, 0, -tilt], u: V3 = [0, s, 0]
    const o: V3 = [X0 + s * d0, s * -23.6, mix(53.6, 53, (d0 - 87.5) / 16.5) + 0.1]
    put('Lincoln Financial Field', o, u, up, [0, 0, 1], h, 0.17, 0.32, true, false)
    // the logo's frame to the left of the word
    strokes(top, [[[0, 0], [0, 1.25], [1.45, 1.25], [1.45, 0]]], { width: 0.3, depth: 0.32, place: (x, y, w) => [0, 1, 2].map((k) => o[k] + u[k] * (-7.1 + x * h) + up[k] * y * h + [0, 0, 1][k] * w) as V3 })
  }
  // On the north parapet (2013 photo; its shadow is in the 2022 aerial).
  put('Lincoln Financial Field', [17, 126.1, 28.3], [-1, 0, 0], [0, 0, 1], [0, 1, 0], 3.6, 0.17, 0.4, true, true, top, true)
  beam(steel, [36, 126.05, 28.3], [-3, 126.05, 28.3], 0.6, 0.4)
  beam(steel, [34.5, 126.05, 31.6], [0.5, 126.05, 31.6], 0.16, 0.16) // the rail that holds the dots
  // On the south parapet, white, over the lattice (2024, 2025).
  // The grey plant building stands behind them.
  put('Lincoln Financial Field', [12, -132.6, 31.75], [1, 0, 0], [0, 0, 1], [0, -1, 0], 34 / text('Lincoln Financial Field', 0.07).length, 0.17, 0.45, false, true, top, true)
  beam(steel, [-6, -132.4, 31.65], [30, -132.4, 31.65], 0.5, 0.3)
  for (let x = -5; x <= 30; x += 8.5) beam(steel, [x, -132.25, 31.5], [x, -132.25, 34.8], 0.25, 0.25)
  beam(steel, [-6, -132.3, 33], [30, -132.3, 33], 0.25, 0.25)
  block(steel, [12, -129.4], [1, 0], 18.6, 1.3, 30.2, 35.6)
  { // HOME OF THE PHILADELPHIA EAGLES, on the plant box over the corner
    const a = g.corner(25), b = g.diag(25, 0), c: XY = [mix(a[0], b[0], 0.47), mix(a[1], b[1], 0.47)], u: XY = [0.797, 0.603], n: XY = [0.603, -0.797]
    block(steel, c, u, 14, 2.4, 30.2, 37.6)
    block(conc, [c[0] + u[0] * 6 - n[0] * 1, c[1] + u[1] * 6 - n[1]], u, 3.2, 1.6, 37.5, 40)
    const o = (z: number): V3 => [c[0] + n[0] * 2.38, c[1] + n[1] * 2.38, z]
    put('PHILADELPHIA EAGLES', o(32.6), [...u, 0], [0, 0, 1], [...n, 0], 1.75, 0.2, 0.2)
    put('HOME OF THE', o(35.2), [...u, 0], [0, 0, 1], [...n, 0], 1.25, 0.2, 0.2)
  }
  eagles(p)
}

/** A thin lit board on a fascia from a to b, h high, standing d proud of it. */
function ribbon(part: Part, a: V3, b: V3, h: number, d: number, s: number) { ribbonXY(part, a, b, h, d, [s, 0]) }
function ribbonXY(part: Part, a: V3, b: V3, h: number, d: number, o: XY) {
  const f = (q: V3, e: number, z: number): V3 => [q[0] + o[0] * e, q[1] + o[1] * e, q[2] + z]
  const F = [f(a, d, 0), f(b, d, 0), f(b, d, h), f(a, d, h)], G = [f(a, -0.05, 0), f(b, -0.05, 0), f(b, -0.05, h), f(a, -0.05, h)]
  quad(part, F, [o[0], o[1], 0])
  const t = sub(b, a), N: V3[] = [[0, 0, -1], t, [0, 0, 1], [-t[0], -t[1], 0]]
  for (let i = 0; i < 4; i++) quad(part, [F[i], F[(i + 1) % 4], G[(i + 1) % 4], G[i]], N[i])
}

/** Shares of a bank's length from its left end at which its 12 stairs stand: 13 blocks, the seventh wider (2024 photo). */
const STAIRS = Array.from({ length: 12 }, (_, k) => (k + 1 + (k >= 6 ? 0.28 : 0)) / 13.28)

/** The eagle's head in both upper decks, beak to the left seen from the field. */
function eagles(p: Parts) {
  const e = endY(L.upIn, STAND), n = 14
  for (const s of [1, -1]) {
    // From the field, left is north on the east side and south on the west.
    // The head spans the sixth stair, 23 of 100 units in from the beak's tip.
    const stair = s * e * (1 - 2 * STAIRS[5]), y = (q: number) => stair + (s * (23 - q) * EAGLE_W) / 100
    const dr = (L.back[0] - L.upIn[0]) / n / 2
    const strip = (part: Part, k: number, a: number, b: number, h: number) => {
      const step = n - 1 - Math.floor(k / 2), half = k % 2 ? 0 : 1, d = L.upIn[0] + (2 * step + half) * dr
      // each row stands at its own height on the slope, down to the tread it is on
      const foot = mix(29.6, 46, (step + 0.5) / n), z1 = foot + (half ? 1.05 : 0.5) + h
      box(part, [X0 + s * (d + dr / 2), (y(a) + y(b)) / 2, (foot + z1) / 2], Z3, [dr / 2, Math.abs(y(a) - y(b)) / 2, (z1 - foot) / 2])
    }
    // the stair cuts through the picture; it fans out a little towards the top
    const fan = ((endY(L.back, STAND) - e) * (1 - 2 * STAIRS[5]) * 100) / EAGLE_W
    const cut = (k: number, a: number, b: number) => {
      const c = 23 - fan * (1 - (k + EAGLE_TOP + 0.5) / (2 * n))
      return ([[a, Math.min(b, c - 3.9)], [Math.max(a, c + 3.9), b]] as Spans).filter(([c, d]) => d - c > 0.5)
    }
    EAGLE.forEach(([white, black], k) => {
      for (const [a, b] of white) for (const [c, d] of cut(k, a, b)) strip(p.top, k + EAGLE_TOP, c, d, 0.1)
      for (const [a, b] of black) for (const [c, d] of cut(k, a, b)) strip(p.steel, k + EAGLE_TOP, c, d, 0)
    })
  }
}

async function saveDetail(id: string, name: string, p: Parts, extras: Record<string, unknown>) {
  const parts = materials(p), tris = parts.reduce((s, { part }) => s + part.triangles, 0)
  for (const { part, material } of parts) console.log(material.name.padEnd(20), part.triangles)
  if (tris > 40000) throw new Error(`Triangle budget exceeded: ${tris}`)
  const glb = writeGlb(name, parts, { license: 'CC0-1.0', frame: 'Y up, -Z north, +X east, metres; origin at the ground anchor', ...extras })
  if (glb.length > 1_500_000) throw new Error(`File budget exceeded: ${glb.length}`)
  const out = new URL(`../models/${id}.detail.glb`, import.meta.url).pathname
  await Bun.write(out, glb)
  console.log(`${out}: ${tris} triangles, ${glb.length} bytes`)
}

const materials = (p: Parts) => [
  { part: p.seats, material: finish('linc-seats', 0x34625f) },
  { part: p.conc, material: finish('linc-concrete', 0xd9d4ca) },
  { part: p.steel, material: finish('linc-steel', 0x4d545c) },
  { part: p.top, material: finish('linc-canopy', 0xe6e8e8) },
  { part: p.glass, material: PALETTE.window },
  { part: p.lamp, material: FLOODLIGHT },
  { part: p.brick, material: finish('linc-brick', 0xb46b4e) },
]

if (import.meta.main) {
  const extras = { bearing: 351, osm: 'relation/2294758', height: 57 }
  await save('phl-lincoln-financial-field', 'Lincoln Financial Field', materials(build()), extras, 6500)
  await saveDetail('phl-lincoln-financial-field', 'Lincoln Financial Field', build(true), extras)
}
