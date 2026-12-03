/**
 * Rostock Hauptbahnhof: original procedural geometry, CC0-1.0.
 * bun generators/rostock-hauptbahnhof.ts
 * Writes models/rostock-hauptbahnhof.glb and, with the platform steelwork,
 * models/rostock-hauptbahnhof.detail.glb.
 *
 * Frame: placed at bearing 49, so the model's x runs along the tracks
 * (toward the south-east) and its north faces the Konrad-Adenauer-Platz.
 * This file writes plan points as (x, s): x along the tracks, s toward the
 * south side (the Albrecht-Kossel-Platz), h up; metres. Origin =
 * 12.1311246 E, 54.0781503 N (OSM node/987773654), between the platforms.
 * "North" and "south" below mean the model's own: really north-east and
 * south-west.
 *
 * Ground. h = 0 is 14.9 m above sea level, about the lowest ground under the
 * model, at the south building. The north forecourt is at h 1.4, the tracks
 * and platforms at about 2.0 to 2.4, the south forecourt at 0.2 (state
 * terrain model, and Mapterhorn agrees). Walls and posts run down to h = 0.
 * The platforms themselves are ground and are not modelled.
 *
 * What makes it the Hauptbahnhof, and how each is drawn
 * 1. The curved pale blue north front of 1913: white pilasters, cornice and
 *    open balustrade, the pedimented entrance with its clock and
 *    "Hauptbahnhof" under it, the DB logo to its left and the S-Bahn logo to
 *    its right.
 * 2. Behind it the cream-banded brick hall, tall round-headed windows below
 *    and small pairs above, under pale hipped metal roofs with a tall
 *    pyramid over the entrance.
 * 3. The long white butterfly platform roofs on single rows of grey steel,
 *    with bare frames and short end roofs beyond them (in the Low LOD only
 *    the frames' beam).
 * 4. The south building: a concave glass wall between salmon stone blocks,
 *    an oval roof on two columns and a curved canopy over the doors, both
 *    arched: higher in the middle than at the sides.
 * 5. On the middle platforms the green glass hall under its glass roof and
 *    the red brick remnant of the 1886 station building with its clock.
 * Also the glass lift hall west of the north front, the blue end pavilion
 * and brick goods building (Radstation) east of it, and the small platform
 * buildings.
 *
 * Sources
 * - OSM (c) OpenStreetMap contributors, ODbL: way/236880508 and its parts
 *   (front line, pilasters as 0.8 m parts, skylights, hall and tower
 *   roofs), way/33896805 and its parts (south building), the platform roofs
 *   way/341788132, 341788133, 341788135, 341788136, 341788141, 341788142 and
 *   788935725-729, way/292210498, way/33896595 and the small buildings.
 *   relation/4850751, the underground passage tagged building:part, is also
 *   replaced so it is not extruded through the platforms.
 * - State open data, (c) GeoBasis-DE/M-V 2026 (Landesamt für innere
 *   Verwaltung Mecklenburg-Vorpommern; use requires that credit):
 *   digital surface model 1 m (WCS mv_dom1) and terrain model (mv_dgm):
 *   every roof height; orthophoto flown 2024-08-14 (WMS mv_dop): the plan,
 *   roof colours, the bare frames.
 * - https://de.wikipedia.org/wiki/Rostock_Hauptbahnhof (history).
 * - Photos (Wikimedia Commons), opened and compared:
 *   "Rostock main station.jpg" (aerial), Arne Müseler, CC BY-SA 3.0 de
 *     https://commons.wikimedia.org/wiki/File:Rostock_main_station.jpg
 *   "Rostock Hauptbahnhof, 2019 (01).jpg", "(02)", "(03)", "(04)",
 *     Bahnfrend, CC BY-SA 4.0 (north front)
 *     https://commons.wikimedia.org/wiki/File:Rostock_Hauptbahnhof,_2019_(01).jpg
 *     https://commons.wikimedia.org/wiki/File:Rostock_Hauptbahnhof,_2019_(02).jpg
 *     https://commons.wikimedia.org/wiki/File:Rostock_Hauptbahnhof,_2019_(03).jpg
 *     https://commons.wikimedia.org/wiki/File:Rostock_Hauptbahnhof,_2019_(04).jpg
 *   "Rostock Hauptbahnhof - Hauptzugang von Norden (6513102085).jpg",
 *     IngolfBLN, CC BY-SA 2.0 (north front at dusk)
 *     https://commons.wikimedia.org/wiki/File:Rostock_Hauptbahnhof_-_Hauptzugang_von_Norden_(6513102085).jpg
 *   "Rostock Hauptbahnhof - Zugang von Süden (6512456955).jpg", IngolfBLN,
 *     CC BY-SA 2.0
 *     https://commons.wikimedia.org/wiki/File:Rostock_Hauptbahnhof_-_Zugang_von_S%C3%BCden_(6512456955).jpg
 *   "Rostock Hauptbahnhof building south 20070518.jpg", Wieder at Japanese
 *     Wikipedia, CC BY-SA 3.0
 *     https://commons.wikimedia.org/wiki/File:Rostock_Hauptbahnhof_building_south_20070518.jpg
 *   "Rostock-hbf-süd.jpg", Armin Emde (BR 146), CC BY-SA 2.5 (south building
 *     from the south-east)
 *     https://commons.wikimedia.org/wiki/File:Rostock-hbf-s%C3%BCd.jpg
 *   "RostockHbfRestMittelgebäide.jpg", "RostockHbfRestMittelgebäudeOstfassade.jpg",
 *     Global Fish, CC BY-SA 4.0 (brick remnant)
 *     https://commons.wikimedia.org/wiki/File:RostockHbfRestMittelgeb%C3%A4ide.jpg
 *     https://commons.wikimedia.org/wiki/File:RostockHbfRestMittelgeb%C3%A4udeOstfassade.jpg
 *   "RostockHbfEilgutgebäudeNW.jpg", "RostockHbfEilgutgebäudeGleisseite.jpg",
 *     Global Fish, CC BY-SA 4.0 (blue pavilion and goods building)
 *     https://commons.wikimedia.org/wiki/File:RostockHbfEilgutgeb%C3%A4udeNW.jpg
 *     https://commons.wikimedia.org/wiki/File:RostockHbfEilgutgeb%C3%A4udeGleisseite.jpg
 *   "Hauptbahnhof, Rostock (20180402 180739).jpg", Matti Blume, CC BY-SA 4.0
 *     (platform roof and green hall)
 *     https://commons.wikimedia.org/wiki/File:Hauptbahnhof,_Rostock_(20180402_180739).jpg
 *   "IC2, Rostock (LRM 20260103 100457).jpg", Matti Blume, CC BY-SA 4.0 (the
 *     brick hall from the tracks)
 *     https://commons.wikimedia.org/wiki/File:IC2,_Rostock_(LRM_20260103_100457).jpg
 *   "Rostock Hauptbahnhof.jpg", Lukas Beck, CC BY-SA 4.0 (bare frames)
 *     https://commons.wikimedia.org/wiki/File:Rostock_Hauptbahnhof.jpg
 *   "Rostock station 2023 3.jpg", Smiley.toerist, CC BY-SA 4.0 (lift hall
 *     roof, platform roof, banded brick)
 *     https://commons.wikimedia.org/wiki/File:Rostock_station_2023_3.jpg
 *
 * Measured / published / estimated
 * - From OSM: every plan line; the orthophoto agrees to about 1 m.
 * - Measured on the surface model (about 0.3 m): the north wing's roof
 *   h 7.5, hall eaves and ridge 10.6 and 13.9, the cross roof 17, the south
 *   roof 7.7 and oval roof 10.5, platform roofs 6.4 to 7.1, the green hall's
 *   roof 10.4, the brick remnant 11.4.
 * - Estimated from photos: all window, door and pilaster sizes and levels,
 *   the pediment, clock and signs, the platform column spacing (12 m) and the
 *   depth of the roofs' V, the south canopy's height and both south roofs'
 *   arch (rise 0.8 and 0.9 m, from the dusk photos from the south; the
 *   surface model shows about 0.6 m on the upper one), the small buildings.
 * - Night, from the dusk photos: windows, doors, the station's name and the
 *   platform lights glow; the DB and S-Bahn logos and the clock face are lit
 *   in their own colours (_FLOODLIGHT). The south building's upper glass
 *   stays dark. No facade floodlighting is seen, so there is none.
 * - Signs: the name and logos are drawn from "Hauptzugang von Norden
 *   (6513102085)", the logos about twice their real size so they read.
 * - Doubts: the backs of both buildings are seen only from above and from the
 *   platforms, so their windows are plain and estimated; the goods
 *   building's far end and the platform shelters are simplified. The forecourt
 *   kiosks are separate businesses and are left to the map. Only six
 *   materials: the red brick, the salmon stone and the DB red share one brick
 *   finish; the green hall, the lift hall and the S-Bahn disc one green glass;
 *   the pale blue stucco also stands for the south building's upper glass.
 */
import { Part, type V3, type MaterialSpec, cross, sub } from './mesh'
import { writeModel } from './london-buckingham-palace'
import { PALETTE, finish } from './palette'
import { Pen } from './lettering'

type XY = [number, number]

const makeKit = () => ({ blue: new Part(), white: new Part(), grey: new Part(), brick: new Part(), win: new Part(), green: new Part() })
type Kit = ReturnType<typeof makeKit>

/** Plan (x, s) and height to the kit's map frame (x, north, up). */
const at = (x: number, s: number, h: number): V3 => [x, -s, h]

/** A convex polygon wound to face `out` (map frame). */
function poly(p: Part, pts: V3[], out: V3) {
  for (let i = 1; i < pts.length - 1; i++) {
    let b = pts[i], c = pts[i + 1]
    const n = cross(sub(b, pts[0]), sub(c, pts[0]))
    if (Math.hypot(...n) < 1e-6) continue
    if (n[0] * out[0] + n[1] * out[1] + n[2] * out[2] < 0) [b, c] = [c, b]
    p.tri(pts[0], b, c)
  }
}
const UP: V3 = [0, 0, 1], DOWN: V3 = [0, 0, -1]

const area2 = (r: XY[]) => r.reduce((sum, a, i) => { const b = r[(i + 1) % r.length]; return sum + a[0] * b[1] - b[0] * a[1] }, 0)

/** Ear clipping, for the flat roofs of rings that are not convex. */
function earcut(ring: XY[]): XY[][] {
  const pts = area2(ring) < 0 ? [...ring].reverse() : [...ring], tris: XY[][] = []
  const turn = (a: XY, b: XY, c: XY) => (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0])
  for (let guard = 0; pts.length > 3 && guard < 500; guard++) {
    for (let i = 0; i < pts.length; i++) {
      const a = pts[(i + pts.length - 1) % pts.length], b = pts[i], c = pts[(i + 1) % pts.length]
      if (turn(a, b, c) <= 1e-9) continue
      if (pts.some((q) => q !== a && q !== b && q !== c && turn(a, b, q) >= 0 && turn(b, c, q) >= 0 && turn(c, a, q) >= 0)) continue
      tris.push([a, b, c]); pts.splice(i, 1); break
    }
  }
  tris.push(pts)
  return tris
}

const flat = (p: Part, ring: XY[], h: number, up = true) => {
  for (const t of earcut(ring)) poly(p, t.map(([x, s]) => at(x, s, h)), up ? UP : DOWN)
}

/** Walls round a ring. */
function walls(p: Part, ring: XY[], h0: number, h1: number) {
  const sign = area2(ring) > 0 ? 1 : -1
  ring.forEach((a, i) => {
    const b = ring[(i + 1) % ring.length]
    const nx = (b[1] - a[1]) * sign, ns = -(b[0] - a[0]) * sign
    poly(p, [at(a[0], a[1], h0), at(b[0], b[1], h0), at(b[0], b[1], h1), at(a[0], a[1], h1)], [nx, -ns, 0])
  })
}

function prism(wall: Part, top: Part, ring: XY[], h0: number, h1: number, bottom?: Part) {
  walls(wall, ring, h0, h1)
  flat(top, ring, h1)
  if (bottom) flat(bottom, ring, h0, false)
}

const rect = (x0: number, x1: number, s0: number, s1: number): XY[] => [[x0, s0], [x1, s0], [x1, s1], [x0, s1]]
const box = (p: Part, x0: number, x1: number, s0: number, s1: number, h0: number, h1: number) => prism(p, p, rect(x0, x1, s0, s1), h0, h1)

/** An upright round column. */
function column(p: Part, x: number, s: number, r: number, h0: number, h1: number, n = 10) {
  const pt = (i: number, h: number) => at(x + r * Math.cos(2 * Math.PI * i / n), s + r * Math.sin(2 * Math.PI * i / n), h)
  const nm = (i: number): V3 => [Math.cos(2 * Math.PI * i / n), -Math.sin(2 * Math.PI * i / n), 0]
  for (let i = 0; i < n; i++) {
    const a = pt(i, h0), b = pt(i + 1, h0), c = pt(i + 1, h1), d = pt(i, h1)
    p.tri(a, b, c, undefined, undefined, undefined, [nm(i), nm(i + 1), nm(i + 1)])
    p.tri(a, c, d, undefined, undefined, undefined, [nm(i), nm(i + 1), nm(i)])
  }
}

/** A wall seen from outside: u runs from a to b, out along its normal. */
type Face = { a: XY; t: XY; n: XY; len: number }
function face(a: XY, b: XY, hint?: XY): Face {
  const len = Math.hypot(b[0] - a[0], b[1] - a[1])
  const t: XY = [(b[0] - a[0]) / len, (b[1] - a[1]) / len]
  let n: XY = [t[1], -t[0]]
  if (hint && n[0] * hint[0] + n[1] * hint[1] < 0) n = [-n[0], -n[1]]
  return { a, t, n, len }
}
const on = (f: Face, u: number, h: number, d = 0): V3 => at(f.a[0] + f.t[0] * u + f.n[0] * d, f.a[1] + f.t[1] * u + f.n[1] * d, h)
const outOf = (f: Face): V3 => [f.n[0], -f.n[1], 0]

/** A flat panel on a face, `d` proud of it. */
function panel(p: Part, f: Face, u0: number, u1: number, h0: number, h1: number, d = 0.05) {
  poly(p, [on(f, u0, h0, d), on(f, u1, h0, d), on(f, u1, h1, d), on(f, u0, h1, d)], outOf(f))
}

/** A round-headed panel: jambs to `hs`, then a semicircle. */
function arched(p: Part, f: Face, uc: number, w: number, h0: number, hs: number, d = 0.05, n = 8) {
  const r = w / 2
  panel(p, f, uc - r, uc + r, h0, hs, d)
  const pts: V3[] = []
  for (let i = 0; i <= n; i++) pts.push(on(f, uc + r * Math.cos(Math.PI * i / n), hs + r * Math.sin(Math.PI * i / n), d))
  poly(p, pts, outOf(f))
}

function disc(p: Part, f: Face, uc: number, hc: number, r: number, d: number, n = 14) {
  const pts: V3[] = []
  for (let i = 0; i < n; i++) pts.push(on(f, uc + r * Math.cos(2 * Math.PI * i / n), hc + r * Math.sin(2 * Math.PI * i / n), d))
  poly(p, pts, outOf(f))
}

/** A thin straight bar drawn on a face between two (u, h) points. */
function bar(p: Part, f: Face, a: XY, b: XY, w: number, d: number) {
  const l = Math.hypot(b[0] - a[0], b[1] - a[1]), px = -(b[1] - a[1]) / l * w / 2, py = (b[0] - a[0]) / l * w / 2
  poly(p, [on(f, a[0] + px, a[1] + py, d), on(f, b[0] + px, b[1] + py, d), on(f, b[0] - px, b[1] - py, d), on(f, a[0] - px, a[1] - py, d)], outOf(f))
}

/** An upright oval-ended slot, for the balustrade's openings. */
function slot(p: Part, f: Face, uc: number, w: number, h0: number, h1: number, d: number, n = 4) {
  const r = w / 2, pts: V3[] = []
  for (let i = 0; i <= n; i++) pts.push(on(f, uc + r * Math.cos(Math.PI * i / n), h1 - r + r * Math.sin(Math.PI * i / n), d))
  for (let i = 0; i <= n; i++) pts.push(on(f, uc - r * Math.cos(Math.PI * i / n), h0 + r - r * Math.sin(Math.PI * i / n), d))
  poly(p, pts, outOf(f))
}

/** A box standing `d` proud of a face, its two front edges chamfered. */
function pier(p: Part, f: Face, uc: number, w: number, h0: number, h1: number, d: number, c = 0.12, top = true, bottom = false) {
  const prof: XY[] = [[-w / 2, -0.02], [-w / 2, d - c], [-w / 2 + c, d], [w / 2 - c, d], [w / 2, d - c], [w / 2, -0.02]]
  const dir = (u: number, o: number): V3 => [f.t[0] * u + f.n[0] * o, -(f.t[1] * u + f.n[1] * o), 0]
  const side = dir(-1, 0), front = dir(0, 1), other = dir(1, 0)
  const normals: [V3, V3][] = [[side, side], [side, front], [front, front], [front, other], [other, other]]
  for (let i = 0; i < prof.length - 1; i++) {
    const [u0, o0] = prof[i], [u1, o1] = prof[i + 1], [n0, n1] = normals[i]
    const a = on(f, uc + u0, h0, o0), b = on(f, uc + u1, h0, o1), cc = on(f, uc + u1, h1, o1), dd = on(f, uc + u0, h1, o0)
    p.tri(a, b, cc, undefined, undefined, undefined, [n0, n1, n1])
    p.tri(a, cc, dd, undefined, undefined, undefined, [n0, n1, n0])
  }
  if (top) poly(p, prof.map(([u, o]) => on(f, uc + u, h1, o)), UP)
  if (bottom) poly(p, prof.map(([u, o]) => on(f, uc + u, h0, o)), DOWN)
}

/** A moulding following a path: from `in` to `out` proud of it, mitred at the corners, with a chamfered top. */
function band(p: Part, path: XY[], h0: number, h1: number, inner: number, outer: number, c = 0.12, under = true) {
  const faces = path.slice(1).map((b, i) => face(path[i], b))
  const off = (i: number, d: number): XY => {
    const a = faces[Math.max(0, i - 1)].n, b = faces[Math.min(faces.length - 1, i)].n
    const k = d / (1 + a[0] * b[0] + a[1] * b[1])
    return [path[i][0] + (a[0] + b[0]) * k, path[i][1] + (a[1] + b[1]) * k]
  }
  const v = (i: number, d: number, h: number) => { const q = off(i, d); return at(q[0], q[1], h) }
  faces.forEach((f, i) => {
    const j = i + 1, out = outOf(f), back: V3 = [-out[0], -out[1], 0]
    poly(p, [v(i, outer, h0), v(j, outer, h0), v(j, outer, h1 - c), v(i, outer, h1 - c)], out)
    poly(p, [v(i, outer, h1 - c), v(j, outer, h1 - c), v(j, outer - c, h1), v(i, outer - c, h1)], [out[0], out[1], 1])
    poly(p, [v(i, outer - c, h1), v(j, outer - c, h1), v(j, inner, h1), v(i, inner, h1)], UP)
    if (under) poly(p, [v(i, outer, h0), v(j, outer, h0), v(j, inner, h0), v(i, inner, h0)], DOWN)
    if (inner < -0.05) poly(p, [v(i, inner, h0), v(j, inner, h0), v(j, inner, h1), v(i, inner, h1)], back)
  })
  for (const [i, f, s] of [[0, faces[0], -1], [path.length - 1, faces[faces.length - 1], 1]] as [number, Face, number][])
    poly(p, [v(i, inner, h0), v(i, outer, h0), v(i, outer, h1 - c), v(i, outer - c, h1), v(i, inner, h1)], [f.t[0] * s, -f.t[1] * s, 0])
}

/** A roof from an eaves ring up to a ridge from r0 to r1 (or a point). */
function hip(p: Part, eaves: XY[], he: number, r0: XY, r1: XY, hr: number) {
  const near = (q: XY) => (Math.hypot(q[0] - r0[0], q[1] - r0[1]) <= Math.hypot(q[0] - r1[0], q[1] - r1[1]) ? r0 : r1)
  const sign = area2(eaves) > 0 ? 1 : -1
  eaves.forEach((a, i) => {
    const b = eaves[(i + 1) % eaves.length], ra = near(a), rb = near(b)
    const out: V3 = [(b[1] - a[1]) * sign, (b[0] - a[0]) * sign, 1]
    const A = at(a[0], a[1], he), B = at(b[0], b[1], he)
    if (ra === rb) poly(p, [A, B, at(ra[0], ra[1], hr)], out)
    else { poly(p, [A, B, at(rb[0], rb[1], hr)], out); poly(p, [A, at(rb[0], rb[1], hr), at(ra[0], ra[1], hr)], out) }
  })
  flat(p, eaves, he, false)
}

// ---------------------------------------------------------------------------
// Signs: the entrance lettering and the DB and S-Bahn logos. They are the
// face of the station, so they carry their real letters (an exception to
// STYLE.md's plain boxes, asked for by the author).
// ---------------------------------------------------------------------------

/** Faces lit after dark, filled as the signs are placed. */
const LIT: { f: Face; uc: number; hc: number; hw: number; hh: number; d: number }[] = []
const lit = (p: V3, n: V3) => LIT.some(({ f, uc, hc, hw, hh, d }) => {
  const dx = p[0] - f.a[0], ds = -p[1] - f.a[1]
  const u = dx * f.t[0] + ds * f.t[1], out = dx * f.n[0] + ds * f.n[1]
  return Math.abs(u - uc) < hw + 0.02 && Math.abs(p[2] - hc) < hh + 0.02 && out > d - 0.005 && out < d + 0.15 &&
    n[0] * f.n[0] - n[1] * f.n[1] > 0.5
}) ? 1 : 0

/**
 * Letter centre-lines painted flat on a face, `scale` metres to a letter unit,
 * with u running to the reader's right from the sign's middle.
 */
function ink(p: Part, f: Face, uc: number, hc: number, scale: number, paths: XY[][], width: number, d: number) {
  const reader = f.t[0] * f.n[1] - f.t[1] * f.n[0]
  const to = (u: number, v: number) => on(f, uc + reader * u * scale, hc + v * scale, d)
  const unit = (a: XY, b: XY): XY => { const l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1; return [(b[0] - a[0]) / l, (b[1] - a[1]) / l] }
  for (const path of paths) {
    const last = path.length - 1
    const closed = Math.hypot(path[0][0] - path[last][0], path[0][1] - path[last][1]) < 1e-6
    const sides = path.map((q, i) => {
      const before = i > 0 ? unit(path[i - 1], q) : closed ? unit(path[last - 1], q) : unit(q, path[1])
      const after = i < last ? unit(q, path[i + 1]) : closed ? unit(q, path[1]) : before
      const a: XY = [-before[1], before[0]], b: XY = [-after[1], after[0]]
      const k = width / 2 / Math.max(0.5, 1 + a[0] * b[0] + a[1] * b[1])
      const off: XY = [(a[0] + b[0]) * k, (a[1] + b[1]) * k]
      return [to(q[0] + off[0], q[1] + off[1]), to(q[0] - off[0], q[1] - off[1])]
    })
    for (let i = 0; i < last; i++) poly(p, [sides[i][0], sides[i + 1][0], sides[i + 1][1], sides[i][1]], outOf(f))
  }
}

/** "Hauptbahnhof" in the station's bold sans: cap height 1, x-height 0.74. */
function hauptbahnhof(n: number): { paths: XY[][]; width: number } {
  const stem = (p: Pen, u: number, from: number, to: number) => p.moveTo([u, from]).lineTo([u, to])
  const arch = (p: Pen) => p.moveTo([0.1, 0.48]).quadTo([0.18, 0.65], [0.32, 0.65], n).quadTo([0.51, 0.65], [0.51, 0.42], n).lineTo([0.51, 0])
  const bowl = (p: Pen) => p.moveTo([0.1, 0.53]).quadTo([0.18, 0.65], [0.31, 0.65], n).quadTo([0.53, 0.65], [0.53, 0.37], n)
    .quadTo([0.53, 0.09], [0.31, 0.09], n).quadTo([0.18, 0.09], [0.1, 0.21], n)
  const glyphs: Record<string, [number, (p: Pen) => void]> = {
    H: [0.77, (p) => { stem(p, 0.1, 0, 1); stem(p, 0.67, 0, 1); p.moveTo([0.1, 0.52]).lineTo([0.67, 0.52]) }],
    a: [0.61, (p) => {
      p.moveTo([0.09, 0.52]).quadTo([0.13, 0.65], [0.3, 0.65], n).quadTo([0.51, 0.65], [0.51, 0.45], n).lineTo([0.51, 0])
      p.moveTo([0.51, 0.39]).quadTo([0.1, 0.4], [0.1, 0.23], n).quadTo([0.1, 0.09], [0.27, 0.09], n).quadTo([0.45, 0.09], [0.51, 0.23], n)
    }],
    u: [0.61, (p) => { p.moveTo([0.1, 0.74]).lineTo([0.1, 0.32]).quadTo([0.1, 0.09], [0.29, 0.09], n).quadTo([0.45, 0.09], [0.51, 0.25], n); stem(p, 0.51, 0, 0.74) }],
    p: [0.63, (p) => { stem(p, 0.1, -0.27, 0.74); bowl(p) }],
    t: [0.42, (p) => { p.moveTo([0.17, 0.93]).lineTo([0.17, 0.22]).quadTo([0.17, 0.08], [0.38, 0.1], n); p.moveTo([0, 0.64]).lineTo([0.39, 0.64]) }],
    b: [0.63, (p) => { stem(p, 0.1, 0, 1.02); bowl(p) }],
    h: [0.61, (p) => { stem(p, 0.1, 0, 1.02); arch(p) }],
    n: [0.61, (p) => { stem(p, 0.1, 0, 0.74); arch(p) }],
    o: [0.66, (p) => { p.circle([0.33, 0.37], 0.23, 0.28, n * 3) }],
    f: [0.4, (p) => { p.moveTo([0.17, 0]).lineTo([0.17, 0.8]).quadTo([0.17, 0.95], [0.39, 0.92], n); p.moveTo([0, 0.64]).lineTo([0.37, 0.64]) }],
  }
  const word = new Pen()
  let at = 0
  for (const c of 'Hauptbahnhof') {
    const [w, draw] = glyphs[c], pen = new Pen()
    draw(pen)
    word.add(pen, at)
    at += w + 0.1
  }
  const width = at - 0.1
  word.translate(-width / 2)
  return { paths: word.paths, width }
}

/** The DB logo: heavy red letters on a white panel inside a red frame. */
function dbSign(k: Kit, f: Face, uc: number, hc: number, w: number, d: number, detail: boolean) {
  const h = w * 0.7
  const rounded = (hw: number, hh: number, r: number, out: number) => {
    const pts: V3[] = []
    for (const [su, sv, from] of [[1, 1, 0], [-1, 1, 1], [-1, -1, 2], [1, -1, 3]]) for (let i = 0; i <= 2; i++) {
      const a = (from + i / 2) * Math.PI / 2
      pts.push(on(f, uc + su * (hw - r) + r * Math.cos(a), hc + sv * (hh - r) + r * Math.sin(a), out))
    }
    return pts
  }
  poly(k.brick, rounded(w / 2, h / 2, h * 0.17, d), outOf(f))
  poly(k.white, rounded(w / 2 - h * 0.12, h / 2 - h * 0.12, h * 0.08, d + 0.02), outOf(f))
  const n = detail ? 7 : 3, pen = new Pen()
  pen.moveTo([-0.8, -0.5]).lineTo([-0.8, 0.5])
  pen.moveTo([-0.93, 0.39]).lineTo([-0.55, 0.39]).cubicTo([-0.02, 0.39], [-0.02, -0.39], [-0.55, -0.39], n).lineTo([-0.93, -0.39])
  pen.moveTo([0.22, -0.5]).lineTo([0.22, 0.5])
  pen.moveTo([0.09, 0.39]).lineTo([0.55, 0.39]).cubicTo([0.88, 0.39], [0.88, 0.02], [0.55, 0.02], n).lineTo([0.22, 0.02])
  pen.moveTo([0.55, 0.02]).cubicTo([0.97, 0.02], [0.97, -0.39], [0.57, -0.39], n).lineTo([0.09, -0.39])
  ink(k.brick, f, uc, hc, h * 0.54, pen.paths, 0.23, d + 0.04)
  LIT.push({ f, uc, hc, hw: w / 2, hh: h / 2, d })
}

/** The S-Bahn logo: a white S on a green disc. */
function sSign(k: Kit, f: Face, uc: number, hc: number, r: number, d: number, detail: boolean) {
  disc(k.green, f, uc, hc, r, d, detail ? 24 : 16)
  const n = detail ? 8 : 5, pen = new Pen()
  pen.moveTo([0.4, 0.34]).cubicTo([0.27, 0.64], [-0.43, 0.64], [-0.4, 0.28], n).cubicTo([-0.37, 0.02], [0.4, 0.04], [0.42, -0.26], n)
    .cubicTo([0.45, -0.64], [-0.3, -0.64], [-0.43, -0.32], n)
  ink(k.white, f, uc, hc, r, pen.paths, 0.24, d + 0.025)
  LIT.push({ f, uc, hc, hw: r, hh: r, d })
}

// ---------------------------------------------------------------------------
// The north building: the 1913 front, the brick hall behind and its ends.
// ---------------------------------------------------------------------------

const GN = 1.4 // forecourt
/** The front wall line, a vertex under every pilaster (OSM's 0.8 m parts). */
const FRONT: XY[] = [
  [-18.4, -63.8], [-14.5, -63.9], [-11, -63.95], [-6.7, -64.1], [-3.3, -64.1], [-0.5, -65.65], [2.2, -67.35], [4.8, -68.35],
  [7.6, -69.1], [11.4, -69.75], [14.5, -69.8], [17.6, -69.8], [21.2, -69.25], [23.9, -68.3], [26.9, -67.05], [29.9, -65.6],
  [32.7, -64.5], [36.4, -64.5], [40.3, -64.5], [43.8, -64.45],
]
const PORTAL = [9, 10]

function northFront(k: Kit, detail: boolean) {
  const { blue, white, grey, brick, win, green } = k
  const path: XY[] = [[-18.6, -52.5], ...FRONT, [43.8, -61.1], [47.8, -61.2]]
  const ring: XY[] = [...path, [47.8, -52.2]]
  walls(grey, ring, 0, GN + 0.45)
  walls(blue, ring, GN + 0.45, 6.5)
  flat(grey, ring, 7.4)
  band(white, path, 6.3, 6.85, -0.02, 0.5)
  band(white, path, 6.85, 7.9, -0.25, 0.12, 0.08, false)

  path.slice(1).forEach((b, i) => {
    const f = face(path[i], b)
    const bay = i - 1 // bay of FRONT
    const front = bay >= 0 && bay < FRONT.length - 1
    // Openings in the balustrade, showing the sky behind.
    if (f.len > 2) {
      const n = detail ? Math.max(2, Math.round((f.len - 1) / 0.55)) : 2
      const from = 0.6, step = (f.len - 1.2) / n
      for (let j = 0; j < n; j++) {
        if (detail) slot(blue, f, from + (j + 0.5) * step, step * 0.58, 7.05, 7.66, 0.14)
        else panel(blue, f, from + j * step + step * 0.18, from + (j + 1) * step - step * 0.18, 7.05, 7.62, 0.14)
      }
    }
    // The brackets under the cornice.
    if (detail && f.len > 2) for (const t of [0.32, 0.68]) pier(white, f, f.len * t, 0.28, 5.92, 6.3, 0.4, 0.08, false, true)
    if (front && PORTAL.includes(bay)) {
      panel(win, f, 0.42, f.len - 0.42, GN, GN + 4.45, 0.05)
      for (const h of [GN + 2.4, GN + 3.45]) panel(grey, f, 0.42, f.len - 0.42, h - 0.07, h + 0.07, 0.08)
      panel(grey, f, f.len / 2 - 0.07, f.len / 2 + 0.07, GN, GN + 4.45, 0.08)
      return
    }
    // The two storeys of white-framed windows; the end walls have two bays.
    const centres = f.len > 6 ? [f.len * 0.28, f.len * 0.72] : f.len > 2.2 ? [f.len / 2] : []
    for (const c of centres) {
      const w = Math.min(1.7, f.len - 1.1)
      for (const [h0, h1] of [[GN + 0.75, GN + 2.25], [GN + 2.95, GN + 4.4]]) {
        panel(white, f, c - w / 2 - 0.14, c + w / 2 + 0.14, h0 - 0.14, h1 + 0.14, 0.025)
        panel(win, f, c - w / 2, c + w / 2, h0, h1, 0.05)
        if (detail) {
          panel(white, f, c - 0.05, c + 0.05, h0, h1, 0.065)
          panel(white, f, c - w / 2, c + w / 2, h1 - 0.5, h1 - 0.4, 0.065)
        }
      }
    }
  })

  // Giant pilasters with capitals, and their blocks above the cornice.
  FRONT.forEach((q, i) => {
    const prev = FRONT[Math.max(0, i - 1)], next = FRONT[Math.min(FRONT.length - 1, i + 1)]
    const l = Math.hypot(next[0] - prev[0], next[1] - prev[1])
    const t: XY = [(next[0] - prev[0]) / l, (next[1] - prev[1]) / l]
    const f: Face = { a: q, t, n: [t[1], -t[0]], len: 0 }
    if (detail) pier(grey, f, 0, 0.98, 0, GN + 0.45, 0.46, 0.08)
    pier(white, f, 0, 0.8, detail ? GN + 0.45 : GN, detail ? 5.9 : 6.3, 0.36, 0.12, false)
    if (detail) pier(white, f, 0, 1.04, 5.9, 6.3, 0.46, 0.1, false, true)
    if (detail) pier(white, f, 0, 0.92, 6.85, 8.2, 0.3, 0.1)
    else {
      panel(white, f, -0.46, 0.46, 6.85, 8.2, 0.3)
      poly(white, [on(f, -0.46, 8.2, 0.3), on(f, 0.46, 8.2, 0.3), on(f, 0.46, 8.2, -0.02), on(f, -0.46, 8.2, -0.02)], UP)
      for (const u of [-0.46, 0.46]) poly(white, [on(f, u, 6.85, 0.3), on(f, u, 8.2, 0.3), on(f, u, 8.2, -0.02), on(f, u, 6.85, -0.02)], [f.t[0] * u, -f.t[1] * u, 0])
    }
  })

  // The pediment over the entrance.
  const ped = face([10.7, -70.32], [18.3, -70.32], [0, -1])
  const base = 6.85, apex = 9.6, half = ped.len / 2
  band(white, [[10.7, -69.75], [10.7, -70.3], [18.3, -70.3], [18.3, -69.75]], 6.3, base, -0.5, 0.22, 0.1)
  poly(white, [on(ped, 0, base), on(ped, ped.len, base), on(ped, half, apex)], outOf(ped))
  for (const [u0, u1] of [[0, half], [ped.len, half]]) {
    // Raking cornice, then the little roof running back from it.
    const a = on(ped, u0, base, 0.22), b = on(ped, u1, apex, 0.22)
    const a2 = on(ped, u0, base + 0.32, 0.22), b2 = on(ped, u1, apex + 0.32, 0.22)
    poly(white, [a, b, b2, a2], outOf(ped))
    poly(white, [a, b, on(ped, u1, apex), on(ped, u0, base)], DOWN)
    const side: V3 = [u0 < half ? -1 : 1, 0, 1.6]
    poly(grey, [a2, b2, on(ped, u1, apex + 0.32, -3.6), on(ped, u0, base + 0.32, -3.6)], side)
    poly(white, [on(ped, u0, base, -3.6), on(ped, u1, apex, -3.6), on(ped, u1, apex + 0.32, -3.6), on(ped, u0, base + 0.32, -3.6)], [0, -1, 0])
  }
  // Clock, lit from behind at night.
  disc(grey, ped, half, 8.6, 0.64, 0.03, 16)
  disc(white, ped, half, 8.6, 0.54, 0.05, 16)
  LIT.push({ f: ped, uc: half, hc: 8.6, hw: 0.54, hh: 0.54, d: 0.05 })
  bar(green, ped, [half, 8.6], [half, 9.05], 0.1, 0.07)
  bar(green, ped, [half, 8.6], [half - 0.3, 8.43], 0.12, 0.07)
  // The station's name under the clock: dark by day, lit at night.
  const name = hauptbahnhof(detail ? 5 : 2)
  ink(win, ped, half, 7.16, 0.56, name.paths, 0.22, 0.05)
  // DB to the left of the pediment, S-Bahn to the right.
  dbSign(k, face(FRONT[11], FRONT[12]), 1.95, 7.5, 1.75, 0.38, detail)
  sSign(k, face(FRONT[8], FRONT[9]), 1.93, 7.5, 0.72, 0.38, detail)

  // Three hipped skylights standing on the flat roof.
  for (const [x, s] of [[3.7, -59], [14.8, -61.2], [25.7, -58.5]] as XY[]) {
    walls(white, rect(x - 2.4, x + 2.4, s - 2.4, s + 2.4), 7.4, 8.5)
    hip(grey, rect(x - 2.6, x + 2.6, s - 2.6, s + 2.6), 8.5, [x, s], [x, s], 9.35)
  }
}

function northHall(k: Kit, detail: boolean) {
  const { white, grey, brick, win } = k
  const hall: XY[] = [[-10.7, -44.2], [-10.6, -52.5], [-8, -55.1], [38, -55.3], [40.8, -52.2], [40.7, -44.4], [38.4, -42.2], [-7.8, -41.7]]
  walls(brick, hall, 0, 10.6)
  hip(white, [[-11.3, -44], [-11.2, -52.7], [-8.2, -55.7], [38.2, -55.9], [41.4, -52.4], [41.3, -44.2], [38.6, -41.6], [-8, -41.1]],
    10.6, [-3.4, -48.6], [33.4, -48.6], 13.95)
  // Cream bands, tall round-headed windows below and small pairs above.
  const back = face([-7.8, -41.7], [38.4, -42.2], [0, 1])
  const north = face([-8, -55.1], [38, -55.3], [0, -1])
  const ends = [face([-10.7, -44.2], [-10.6, -52.5], [-1, 0]), face([40.8, -52.2], [40.7, -44.4], [1, 0])]
  const corners = [face([-7.8, -41.7], [-10.7, -44.2], [-1, 1]), face([38.4, -42.2], [40.7, -44.4], [1, 1])]
  const bands = (f: Face) => {
    for (const h of detail ? [3, 4.25, 6.35, 7.3] : [3.4, 6.35, 7.3]) panel(white, f, 0, f.len, h, h + 0.32, 0.03)
    if (detail) for (const h of [1.9, 5.3]) panel(white, f, 0, f.len, h, h + 0.16, 0.025)
    panel(grey, f, 0, f.len, 10.25, 10.6, 0.04)
  }
  for (const f of [back, ...ends, ...corners]) bands(f)
  panel(grey, north, 0, north.len, 10.25, 10.6, 0.04)
  const spread = (from: number, to: number, gap: number, draw: (c: number) => void) => {
    const n = Math.max(1, Math.round((to - from) / gap))
    for (let i = 0; i < n; i++) draw(from + (to - from) * (i + 0.5) / n)
  }
  const small = (f: Face, c: number, w: number, h0: number, h1: number) => {
    if (detail) panel(white, f, c - w / 2 - 0.12, c + w / 2 + 0.12, h0 - 0.12, h1 + 0.12, 0.035)
    panel(win, f, c - w / 2, c + w / 2, h0, h1, 0.05)
  }
  const tall = (f: Face, c: number) => {
    if (detail) arched(white, f, c, 2.15, 2.6, 4.95, 0.035)
    arched(win, f, c, 1.75, 2.6, 4.95)
    if (detail) {
      panel(white, f, c - 0.06, c + 0.06, 2.6, 5.8, 0.065)
      panel(white, f, c - 0.87, c + 0.87, 4.9, 5, 0.065)
    }
  }
  const tracks = (f: Face, from: number, to: number) => spread(from, to, 3, (c) => {
    tall(f, c)
    // A pair of small windows; one broad one from afar.
    if (detail) for (const d of [-0.62, 0.62]) small(f, c + d, 0.85, 7.9, 9.5)
    else small(f, c, 1.9, 7.9, 9.5)
  })
  // The cross wing hides x 10.2 to 19.7 of the long walls.
  tracks(back, 0.4, 17.9)
  tracks(back, 27.6, back.len - 0.4)
  spread(1.2, 17.6, 3, (c) => small(north, c, 1.3, 8.3, 9.7))
  spread(28.4, north.len - 1.2, 3, (c) => small(north, c, 1.3, 8.3, 9.7))
  for (const f of ends) spread(0.8, f.len - 0.8, 2.6, (c) => small(f, c, 1.2, 8, 9.5))
  for (const f of corners) small(f, f.len / 2, 1.2, 7.9, 9.5)

  // The cross wing and its tall pyramid.
  const cw = rect(10.3, 19.6, -56.3, -39.5)
  walls(brick, cw, 0, 13.3)
  hip(white, rect(9.8, 20.1, -56.9, -39), 13.3, [14.95, -49.6], [14.95, -46.4], 17.05)
  const cn = face([10.3, -56.3], [19.6, -56.3], [0, -1]), cs = face([10.3, -39.5], [19.6, -39.5], [0, 1])
  const ce = face([10.3, -56.3], [10.3, -39.5], [-1, 0]), cx = face([19.6, -56.3], [19.6, -39.5], [1, 0])
  for (const f of [cn, cs, ce, cx]) {
    panel(grey, f, 0, f.len, 12.95, 13.3, 0.04)
    // The louvre band under the eaves.
    panel(grey, f, 0.5, f.len - 0.5, 11.85, 12.55, 0.04)
  }
  bands(cs)
  spread(0.8, cn.len - 0.8, 2.7, (c) => small(cn, c, 1.4, 8.4, 10.9))
  tracks(cs, 0.4, cs.len - 0.4)

  // The low brick ends.
  for (const [x0, x1, h] of [[-15.8, -10.6, 8.5], [40.8, 46.2, 8.4]]) {
    walls(brick, rect(x0, x1, -52.5, -44.3), 0, h)
    flat(grey, rect(x0, x1, -52.5, -44.3), h)
    const f = face([x0, -44.3], [x1, -44.3], [0, 1])
    panel(grey, f, 0, f.len, h - 0.35, h, 0.04)
    for (const b of [3, 5.7]) panel(white, f, 0, f.len, b, b + 0.32, 0.03)
    spread(0.5, f.len - 0.5, 2.4, (c) => { small(f, c, 1.2, 3.7, 5.4); small(f, c, 1.2, 6.2, 7.6) })
  }
  if (detail) for (const x of [-2, 5, 24, 31]) box(grey, x - 0.35, x + 0.35, -49.4, -48.4, 13.2, 14.5)
}

function liftHall(k: Kit, detail: boolean) {
  const { white, grey, green } = k
  // Glass walls under a roof that rounds down toward the tracks.
  const prof: XY[] = [[-60.7, 5.7], [-59.2, 6.2], [-54.2, 6.2], [-52, 5.6], [-50, 4.6], [-48, 3.6], [-46, 2.9], [-44.2, 2.5]]
  const x0 = -33.8, x1 = -24.2
  for (const [x, dir] of [[x0, -1], [x1, 1]]) {
    for (let i = 0; i < prof.length - 1; i++) {
      const [a, ha] = prof[i], [b, hb] = prof[i + 1]
      poly(green, [at(x, a, 0), at(x, b, 0), at(x, b, hb), at(x, a, ha)], [dir, 0, 0])
      poly(white, [at(x + dir * 0.06, a, ha - 0.35), at(x + dir * 0.06, b, hb - 0.35), at(x + dir * 0.06, b, hb), at(x + dir * 0.06, a, ha)], [dir, 0, 0])
    }
  }
  for (let i = 0; i < prof.length - 1; i++) {
    const [a, ha] = prof[i], [b, hb] = prof[i + 1]
    poly(grey, [at(x0, a, ha), at(x1, a, ha), at(x1, b, hb), at(x0, b, hb)], UP)
  }
  const n = face([x0, -60.7], [x1, -60.7], [0, -1]), s = face([x0, -44.2], [x1, -44.2], [0, 1])
  panel(green, n, 0, n.len, 0, 5.7, 0)
  panel(green, s, 0, s.len, 0, 2.5, 0)
  panel(white, n, 0, n.len, 5.35, 5.7, 0.04)
  const posts = detail ? 8 : 3
  for (let i = 0; i <= posts; i++) bar(white, n, [i * n.len / posts, GN], [i * n.len / posts, 5.5], detail ? 0.12 : 0.18, 0.05)
  const n8 = detail ? 12 : 6
  for (const q of detail ? [-58.4, -55.8] : [-57.2]) {
    const ring: XY[] = Array.from({ length: n8 }, (_, i) => [-29 + 0.95 * Math.cos(2 * i * Math.PI / n8), q + 0.95 * Math.sin(2 * i * Math.PI / n8)])
    flat(green, ring, 6.25)
  }
  // The passage joining it to the front.
  prism(green, white, rect(-24.2, -18.6, -59.6, -52.6), 0, 5.4)
}

function eastEnd(k: Kit, detail: boolean) {
  const { blue, white, grey, brick, win } = k
  // The blue pavilion, front of the same 1913 design.
  const ring = rect(47.8, 55.2, -64.6, -61.2)
  walls(grey, ring, 0, GN + 0.45)
  walls(blue, ring, GN + 0.45, 6.5)
  flat(grey, ring, 7.4)
  const path: XY[] = [[47.8, -61.2], [47.8, -64.6], [55.2, -64.6], [55.2, -61.2]]
  band(white, path, 6.3, 6.85, -0.02, 0.42)
  band(white, path, 6.85, 7.9, -0.25, 0.1, 0.08)
  const f = face([47.8, -64.6], [55.2, -64.6], [0, -1])
  for (const u of [0.35, 3.8, f.len - 0.35]) {
    pier(white, f, u, 0.7, GN + 0.45, 6.3, 0.3, 0.12, false)
    pier(white, f, u, 0.8, 6.85, 8.2, 0.26, 0.1)
  }
  for (const u of [2.05, 5.4]) {
    panel(white, f, u - 0.98, u + 0.98, GN + 2.15, GN + 4.4, 0.025)
    panel(win, f, u - 0.85, u + 0.85, GN + 2.28, GN + 4.27, 0.05)
    for (let i = 0; i < (detail ? 4 : 2); i++) panel(blue, f, u - 1.2 + i * 0.7, u - 0.9 + i * 0.7, 7.05, 7.6, 0.12)
  }
  // The brick house behind it and the long goods building (Radstation).
  const house = rect(47.8, 55.2, -61.2, -51.9)
  walls(brick, house, 0, 8.9)
  for (const s of [-61.2, -51.9]) poly(brick, [at(47.8, s, 8.9), at(55.2, s, 8.9), at(51.5, s, 9.95)], [0, s < -55 ? 1 : -1, 0])
  for (const [a, b] of [[47.4, 51.5], [55.6, 51.5]])
    poly(grey, [at(a, -61.5, 8.8), at(b, -61.5, 10.05), at(b, -51.6, 10.05), at(a, -51.6, 8.8)], [a < b ? -0.3 : 0.3, 0, 1])
  const hs = face([47.8, -51.9], [55.2, -51.9], [0, 1])
  for (const u of [1.8, 5.4]) for (const [h0, h1] of [[3, 4.8], [6, 7.6]]) arched(win, hs, u, 1.1, h0, h1 - 0.3)
  const shed = rect(55.2, 68.9, -61.4, -52)
  walls(brick, shed, 0, 5.6)
  for (const [a, b] of [[-61.9, -56.7], [-51.5, -56.7]])
    poly(grey, [at(55.2, a, 5.5), at(69.2, a, 5.5), at(69.2, b, 7.75), at(55.2, b, 7.75)], [0, a < b ? 0.4 : -0.4, 1])
  for (const x of [55.2, 68.9]) poly(brick, [at(x, -61.4, 5.6), at(x, -52, 5.6), at(x, -56.7, 7.7)], [x > 60 ? 1 : -1, 0, 0])
  const sn = face([55.2, -61.4], [68.9, -61.4], [0, -1])
  panel(win, sn, 5.2, 7.4, 1.9, 4.2)
  for (const u of [2, 10.4, 12.4]) panel(win, sn, u - 0.5, u + 0.5, 3, 4.3)
}

/**
 * A canopy bent across x, higher in the middle than at its sides, the same
 * thickness all over: stations of x with the back and front edge (s). Returns
 * the height of its underside at an x.
 */
function canopy(rim: Part, roof: Part, soffit: Part, at3: [number, number, number][], apex: number, rise: number, thick: number) {
  const mid = (at3[0][0] + at3[at3.length - 1][0]) / 2, half = (at3[at3.length - 1][0] - at3[0][0]) / 2
  const top = (x: number) => apex - rise * ((x - mid) / half) ** 2
  const normal = (x: number, up: number): V3 => {
    const k = 2 * rise * (x - mid) / half ** 2, l = Math.hypot(k, 1)
    return [up * k / l, 0, up / l]
  }
  at3.slice(1).forEach((b, i) => {
    const a = at3[i]
    for (const [drop, up, p] of [[0, 1, roof], [thick, -1, soffit]] as [number, number, Part][]) {
      const q = [at(a[0], a[1], top(a[0]) - drop), at(b[0], b[1], top(b[0]) - drop), at(b[0], b[2], top(b[0]) - drop), at(a[0], a[2], top(a[0]) - drop)]
      const na = normal(a[0], up), nb = normal(b[0], up)
      p.tri(q[0], q[1], q[2], undefined, undefined, undefined, [na, nb, nb])
      p.tri(q[0], q[2], q[3], undefined, undefined, undefined, [na, nb, na])
    }
    for (const [e, dir] of [[1, -1], [2, 1]]) {
      poly(rim, [at(a[0], a[e], top(a[0]) - thick), at(b[0], b[e], top(b[0]) - thick), at(b[0], b[e], top(b[0])), at(a[0], a[e], top(a[0]))],
        [-(b[e] - a[e]) * dir, -(b[0] - a[0]) * dir, 0])
    }
  })
  for (const [q, dir] of [[at3[0], -1], [at3[at3.length - 1], 1]] as [[number, number, number], number][])
    poly(rim, [at(q[0], q[1], top(q[0]) - thick), at(q[0], q[2], top(q[0]) - thick), at(q[0], q[2], top(q[0])), at(q[0], q[1], top(q[0]))], [dir, 0, 0])
  return { top, under: (x: number) => top(x) - thick }
}

// ---------------------------------------------------------------------------
// The south building (2000s).
// ---------------------------------------------------------------------------

const GS = 0.2

function southBuilding(k: Kit, detail: boolean) {
  const { white, grey, brick, win, blue: sky } = k
  /** The concave front, from the south-east corner westward. */
  const front: XY[] = [[-2.1, 80.8], [-4.8, 80.1], [-7.9, 79.2], [-11.3, 78.2], [-14, 77.9], [-22.5, 77.6], [-26.5, 77.8], [-29.6, 78.6], [-31.8, 79.2], [-36.2, 80.3]]
  const ring: XY[] = [...front, [-35.9, 72.4], [-35.5, 65.9], [-35.8, 60.7], [-1.4, 61.1], [-1.4, 72.7]]
  walls(brick, ring, 0, 8)
  flat(grey, ring, 7.7)
  band(grey, [...ring, ring[0]].reverse(), 7.9, 8.1, -0.3, 0.12, 0.05)

  const segs = front.slice(1).map((b, i) => face(front[i], b, [0, 1]))
  // The glass wall, between the two stone end blocks.
  segs.slice(1, -1).forEach((f, bay) => {
    // The shops downstairs are lit at night; upstairs only an office or two.
    panel(win, f, 0, f.len, GS + 0.35, 2.9, 0.05)
    panel(bay === 1 ? win : sky, f, 0, f.len, 2.9, 5.3, 0.05)
    panel(sky, f, 0, f.len, 5.3, 7.65, 0.05)
    const every = detail ? 1.35 : 3.4
    const n = Math.max(1, Math.round(f.len / every))
    for (let i = 0; i <= n; i++) panel(white, f, Math.max(0, i * f.len / n - 0.05), Math.min(f.len, i * f.len / n + 0.05), GS + 0.35, 7.65, 0.065)
    for (const h of detail ? [1.7, 2.9, 4.1, 5.3, 6.5] : [2.9, 5.3]) panel(white, f, 0, f.len, h, h + 0.09, 0.065)
  })
  // The stone portal in front of the glass, the doors in it.
  const portal: XY[] = [[-11.5, 78.2], [-14, 77.9], [-22.5, 77.6], [-25, 77.72]]
  for (let i = 0; i < 3; i++) panel(brick, face(portal[i], portal[i + 1], [0, 1]), 0, face(portal[i], portal[i + 1]).len, 0, 4.6, 0.22)
  const door = face([-21.9, 77.62], [-14.6, 77.88], [0, 1])
  panel(win, door, 0, door.len, GS, 3.1, 0.27)
  for (let i = 0; i <= 4; i++) bar(grey, door, [i * door.len / 4, GS], [i * door.len / 4, 3.1], 0.12, 0.29)
  bar(grey, door, [0, 2.5], [door.len, 2.5], 0.12, 0.29)

  // Both entrance roofs are bent: high in the middle, drooping to the sides.
  canopy(white, grey, grey, [[-24.2, 77.6, 82], [-22.8, 77.6, 82.7], [-20.8, 77.65, 83.4], [-18.3, 77.8, 83.7], [-15.8, 77.9, 83.4],
    [-13.8, 77.95, 82.7], [-12.4, 78, 82]], 4.95, 0.8, 0.55)
  const roof = canopy(white, white, grey, [[-23.05, 66, 82.2], [-22.1, 63.8, 82.7], [-20.3, 62.8, 83.4], [-18.2, 62.5, 83.7], [-16.1, 62.8, 83.4],
    [-14.3, 63.8, 82.7], [-13.35, 66, 82.2]], 10.65, 0.9, 0.7)
  // Four square roof lights.
  for (const x of [-19.95, -17.05]) for (const s2 of [68.7, 71.55]) {
    const [x0, x1] = [x - 1.1, x + 1.1]
    poly(grey, [at(x0, s2 - 1.1, roof.top(x0) + 0.06), at(x1, s2 - 1.1, roof.top(x1) + 0.06), at(x1, s2 + 1.1, roof.top(x1) + 0.06), at(x0, s2 + 1.1, roof.top(x0) + 0.06)], UP)
  }
  for (const x of [-21.9, -14.5]) column(grey, x, 81.3, 0.34, 0, roof.under(x) + 0.03)
  // The glazed drum, up to the underside of the roof.
  const drum: XY[] = Array.from({ length: 16 }, (_, i) => [-18.2 + 3.8 * Math.cos(i * Math.PI / 8), 69.8 + 4.2 * Math.sin(i * Math.PI / 8)])
  drum.forEach((a, i) => {
    const b = drum[(i + 1) % drum.length]
    poly(win, [at(a[0], a[1], 7.7), at(b[0], b[1], 7.7), at(b[0], b[1], roof.under(b[0]) + 0.03), at(a[0], a[1], roof.under(a[0]) + 0.03)],
      [(a[0] + b[0]) / 2 + 18.2, -((a[1] + b[1]) / 2 - 69.8), 0])
  })
  for (let i = 0; i < 16; i += detail ? 1 : 2) {
    const q = drum[i]
    if (detail) column(white, q[0], q[1], 0.09, 7.7, roof.under(q[0]) + 0.02, 4)
    else if (q[1] > 69) panel(white, face(q, drum[i + 1], [0, 1]), 0, 0.16, 7.7, roof.under(q[0]) - 0.05, 0.04)
  }
  const sign = face([-19.4, 77.9], [-17, 77.9], [0, 1])
  dbSign(k, sign, 1.2, 8.86, 2.1, 0.34, detail)

  // The flanks: a tall window each side, and the plain backs.
  const west = face([-35.9, 72.4], [-36.2, 80.3], [-1, 0]), east = face([-1.4, 72.7], [-2.1, 80.8], [1, 0])
  panel(win, west, 3, 4.4, GS + 0.3, 6.8)
  panel(win, east, 3, 4.4, GS + 0.3, 6.8)
  const back = face([-35.8, 60.7], [-1.4, 61.1], [0, -1])
  for (let i = 0; i < (detail ? 5 : 3); i++) for (const [h0, h1] of [[2.4, 3.8], [5, 6.5]]) {
    const step = detail ? 6.6 : 11
    panel(win, back, 1.8 + i * step, 1.8 + i * step + step * 0.6, h0, h1)
  }

  // The wings: an open canopy west, a stone block, canopy and annex east.
  prism(white, white, [[-44.8, 60.6], [-35.8, 60.6], [-35.9, 73.2], [-44.7, 73]], 3.15, 3.75, grey)
  for (const [x, s] of [[-44, 61.5], [-44, 72], [-39, 72.2]]) column(grey, x, s, 0.18, 0, 3.2, 6)
  prism(brick, grey, [[-1.4, 72.7], [-1.4, 61.1], [1.5, 61.1], [1.5, 66.3], [0.8, 72.9]], 0, 7.2)
  panel(win, face([1.5, 61.1], [1.5, 66.3], [1, 0]), 1.8, 3.2, 0.8, 6.4)
  prism(white, white, rect(1.2, 6.6, 63, 72.8), 3.3, 3.8, grey)
  for (const [x, s] of [[6.1, 63.6], [6.1, 72.2]]) column(grey, x, s, 0.18, 0, 3.35, 6)
  prism(brick, grey, [[-0.4, 61.1], [-0.4, 55.8], [7.2, 55.4], [7, 63], [1.5, 63], [1.5, 61.1]], 0, 2.1)
}

// ---------------------------------------------------------------------------
// The middle platforms.
// ---------------------------------------------------------------------------

function middle(k: Kit, detail: boolean) {
  const { white, grey, brick, win, green } = k
  // The green glass hall under its broad glass roof.
  const glass = rect(-37.5, -18, -11.6, -2.6)
  walls(green, glass, 0, 9.8)
  for (let i = 0; i < 4; i++) {
    const f = face(glass[i], glass[(i + 1) % 4], [[0, -1], [1, 0], [0, 1], [-1, 0]][i] as XY)
    const n = Math.round(f.len / (detail ? 1.5 : 4.5))
    for (let j = 0; j <= n; j++) bar(grey, f, [j * f.len / n, 2.2], [j * f.len / n, 9.8], 0.14, 0.03)
    bar(white, f, [0, 5.6], [f.len, 5.6], 0.2, 0.05)
  }
  const roof: XY[] = [[-42.2, -14.1], [-15.8, -14.1], [-14.8, -10.8], [-14.5, -7], [-14.8, -3.2], [-15.8, 0.1], [-42.2, 0.1], [-43.2, -3.2], [-43.5, -7], [-43.2, -10.8]]
  prism(white, green, roof, 9.8, 10.35, grey)
  for (const s of [-10.5, -7, -3.5]) box(grey, -42.8, -15.2, s - 0.26, s + 0.26, 10.3, 10.52)
  const fins = detail ? 22 : 8
  for (let i = 0; i <= fins; i++) {
    const x = -42 + i * 26.4 / fins
    const w = detail ? 0.11 : 0.2
    flat(grey, rect(x - w, x + w, -13.7, -0.3), 10.44)
  }
  for (const x of [-41.6, -16]) for (const s of [-13, -1]) column(grey, x, s, 0.2, 0, 9.85, 6)

  // The remnant of the old station building: two storeys of red brick.
  const block = rect(-13.2, -3.1, -15.6, -2.9)
  walls(brick, block, 0, 10.8)
  hip(grey, rect(-13.4, -2.9, -15.8, -2.7), 10.8, [-8.2, -11.4], [-8.2, -7.1], 11.65)
  const faces = [face([-13.2, -2.9], [-3.1, -2.9], [0, 1]), face([-13.2, -15.6], [-3.1, -15.6], [0, -1]),
    face([-3.1, -15.6], [-3.1, -2.9], [1, 0]), face([-13.2, -15.6], [-13.2, -2.9], [-1, 0])]
  for (const f of faces) {
    panel(white, f, 0, f.len, 6.5, 6.9, 0.04)
    panel(white, f, 0, f.len, 10.45, 10.8, 0.04)
    panel(white, f, 0.5, f.len - 0.5, 7.7, 9.6, 0.02)
    const n = Math.floor(f.len / 3.2)
    for (let i = 0; i < n; i++) {
      const c = f.len * (i + 0.5) / n
      arched(win, f, c, 1.1, 7.5, 9.1)
      arched(win, f, c, 1.4, 3.2, 5.1)
    }
  }
  // The round-headed gable with its eye over the east and south fronts.
  for (const [f, uc] of [[faces[2], faces[2].len / 2], [faces[0], faces[0].len / 2]] as [Face, number][]) {
    arched(brick, f, uc, 4.2, 10.6, 10.65, 0.07, 10)
    disc(white, f, uc, 11.3, 0.85, 0.09)
    disc(brick, f, uc, 11.3, 0.55, 0.11)
  }
  // The low pavilion at its east end, with the clock gable.
  const pav: XY[] = [[-3.1, -13.6], [-0.7, -12.2], [-0.9, -6.4], [-3.1, -4.6]]
  walls(brick, pav, 0, 6.2)
  hip(grey, [[-3.1, -14], [-0.4, -12.4], [-0.6, -6.2], [-3.1, -4.2]], 6.2, [-3.1, -9.3], [-3.1, -9.3], 7.9)
  const pe = face([-0.75, -12.2], [-0.9, -6.4], [1, 0])
  arched(brick, pe, 2.9, 2.1, 6.2, 7.15, 0.06, 10)
  panel(brick, face([-1.3, -12.2], [-1.45, -6.4], [-1, 0]), 1.85, 3.95, 6.2, 7.15, 0)
  disc(white, pe, 2.9, 7.25, 0.62, 0.08)
  bar(win, pe, [2.9, 7.25], [2.9, 7.7], 0.1, 0.1)
  bar(win, pe, [2.9, 7.25], [3.2, 7.1], 0.12, 0.1)
  for (const u of [1.5, 4.3]) arched(win, pe, u, 1.1, 3.1, 5)

  // Kiosk, glass shelters and the service building beside the tracks.
  prism(brick, grey, rect(-51.2, -42.9, -11.6, -4.9), 0, 5.6)
  for (const [s, d] of [[-11.6, -1], [-4.9, 1]]) panel(win, face([-51.2, s], [-42.9, s], [0, d]), 0.6, 7.7, 3, 4.7)
  for (const r of [rect(-74.9, -71.2, -10.4, -1.7), rect(22.7, 25.8, -12.1, -6.2)]) prism(green, grey, r, 0, 4.9)
  prism(brick, grey, rect(-11, -1.5, 35, 39.5), 0, 5.6)
}

// ---------------------------------------------------------------------------
// Platform roofs: a shallow V on a single row of steel.
// ---------------------------------------------------------------------------

/** Stations along a roof: x, north edge, south edge. A repeated x makes a step. */
type Roof = { at: [number, number, number][]; edge: number; centre?: (x: number) => number; posts?: boolean }

const ROOFS: Roof[] = [
  // Platform 1/2.
  { at: [[-108.6, -36.1, -29.1], [-42.8, -35.6, -27.5], [-9.5, -35.3, -27.5], [27.4, -35.3, -28.3]], edge: 7.15 },
  // North side of the main platform, stepped round the glass hall.
  {
    at: [[-108.9, -21.1, -14.1], [-62.8, -20.7, -13.6], [-44.1, -20.6, -13], [-44.1, -20.6, -15], [-17.2, -20.45, -15],
      [-17.2, -20.45, -16.4], [3, -20.55, -16.5], [3, -20.55, -13.5], [83.5, -21, -13.3]],
    edge: 7.2, centre: () => -17.5,
  },
  // South side of the main platform, wider at its east end.
  { at: [[-136.3, -0.1, 8.4], [-94.7, -1.4, 7.4], [-50.5, -0.6, 7.5], [-12.3, -0.2, 7.4], [28.7, -0.6, 7.3]], edge: 6.9 },
  { at: [[28.7, -7.1, 7.2], [83.4, -6.3, 7.1]], edge: 6.9 },
  { at: [[-136.3, 15.8, 24.5], [-103.6, 13.9, 23.3], [-70.3, 13.7, 22.2], [-3.7, 13.7, 21.5]], edge: 6.85 },
  { at: [[-135.4, 33.9, 42.3], [-11, 31.9, 40.5]], edge: 7.05 },
  // Short roofs beyond the bare frames (OSM way/788935725-729).
  { at: [[147.5, -5.2, 2.5], [157.5, -5.2, 2.5]], edge: 6.9 },
  { at: [[147.9, -20.3, -12.7], [157.6, -20.3, -12.7]], edge: 7.2 },
  { at: [[-189, 36.2, 43.1], [-183, 36, 42.8]], edge: 7.05 },
  { at: [[-190.4, 21.4, 29], [-183, 20.6, 28.2]], edge: 6.85 },
  { at: [[-179.8, 3.4, 11.8], [-172.3, 2.9, 11.4]], edge: 6.9 },
]

const DIP = 0.55, THICK = 0.4

function platformRoof(k: Kit, r: Roof, detail: boolean) {
  const { white, grey, win } = k
  const mid = (x: number, n: number, s: number) => r.centre?.(x) ?? (n + s) / 2
  const he = r.edge, hc = r.edge - DIP
  for (let i = 0; i < r.at.length - 1; i++) {
    const [x0, n0, s0] = r.at[i], [x1, n1, s1] = r.at[i + 1]
    if (x1 - x0 < 0.01) {
      // The end face of a step in the south edge.
      poly(grey, [at(x0, s0, he - THICK), at(x0, s1, he - THICK), at(x0, s1, he), at(x0, s0, he)], [s1 < s0 ? 1 : -1, 0, 0])
      continue
    }
    const c0 = mid(x0, n0, s0), c1 = mid(x1, n1, s1)
    for (const [e0, e1, dir] of [[n0, n1, -1], [s0, s1, 1]]) {
      // White sheeting down to the dark gutter along the middle.
      const gutter = (e: number, c: number): [number, number] => {
        const t = 0.6 / Math.abs(e - c)
        return [c + (e - c) * t, hc + DIP * t]
      }
      const [a0, g0] = gutter(e0, c0), [a1, g1] = gutter(e1, c1)
      // A darker strip along each edge outlines the roof from afar.
      const lip = (e: number, c: number): [number, number] => {
        const t = 0.4 / Math.abs(e - c)
        return [e + (c - e) * t, he - DIP * t]
      }
      const [l0, h0] = lip(e0, c0), [l1, h1] = lip(e1, c1)
      poly(grey, [at(x0, e0, he), at(x1, e1, he), at(x1, l1, h1), at(x0, l0, h0)], UP)
      poly(white, [at(x0, l0, h0), at(x1, l1, h1), at(x1, a1, g1), at(x0, a0, g0)], UP)
      poly(grey, [at(x0, a0, g0), at(x1, a1, g1), at(x1, c1, hc), at(x0, c0, hc)], UP)
      poly(grey, [at(x0, e0, he - THICK), at(x1, e1, he - THICK), at(x1, c1, hc - THICK), at(x0, c0, hc - THICK)], DOWN)
      poly(grey, [at(x0, e0, he - THICK), at(x1, e1, he - THICK), at(x1, e1, he), at(x0, e0, he)], [-(e1 - e0) * -dir, -dir * (x1 - x0), 0])
    }
    // The beam under the middle, with the platform lights along its sides.
    for (const d of [-0.25, 0.25]) {
      poly(grey, [at(x0, c0 + d, hc - THICK - 0.4), at(x1, c1 + d, hc - THICK - 0.4), at(x1, c1 + d, hc - THICK), at(x0, c0 + d, hc - THICK)], [0, -d, 0])
      const q = d * 1.08
      poly(win, [at(x0, c0 + q, hc - THICK - 0.3), at(x1, c1 + q, hc - THICK - 0.3), at(x1, c1 + q, hc - THICK - 0.1), at(x0, c0 + q, hc - THICK - 0.1)], [0, -d, 0])
    }
    if (detail) poly(grey, [at(x0, c0 - 0.25, hc - THICK - 0.4), at(x1, c1 - 0.25, hc - THICK - 0.4), at(x1, c1 + 0.25, hc - THICK - 0.4), at(x0, c0 + 0.25, hc - THICK - 0.4)], DOWN)
  }
  for (const [i, dir] of [[0, -1], [r.at.length - 1, 1]]) {
    const [x, n, s] = r.at[i], c = mid(x, n, s)
    for (const e of [n, s]) poly(grey, [at(x, e, he - THICK), at(x, c, hc - THICK), at(x, c, hc), at(x, e, he)], [dir, 0, 0])
  }
  const from = r.at[0][0], to = r.at[r.at.length - 1][0]
  const section = (x: number): [number, number, number] => {
    for (let i = 0; i < r.at.length - 1; i++) {
      const a = r.at[i], b = r.at[i + 1]
      if (x <= b[0] && b[0] > a[0]) {
        const t = (x - a[0]) / (b[0] - a[0])
        return [x, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t]
      }
    }
    return r.at[r.at.length - 1]
  }
  const n = Math.max(1, Math.round((to - from - 5) / 12))
  for (let j = 0; j <= n; j++) {
    const x = from + 2.5 + (to - from - 5) * j / n
    const [, sn, ss] = section(x), c = mid(x, sn, ss)
    // A pair of posts close together; one broader one from afar.
    for (const dx of detail ? [-0.45, 0.45] : [0]) {
      const w = detail ? 0.15 : 0.24
      walls(grey, rect(x + dx - w, x + dx + w, c - 0.3, c + 0.3), 0, hc - THICK - 0.3)
    }
  }
  // Cantilever arms under the roof.
  if (detail) for (let x = from + 1; x < to - 0.5; x += 3) {
    const [, sn, ss] = section(x), c = mid(x, sn, ss)
    for (const e of [sn, ss]) arm(grey, x, c, e + Math.sign(c - e) * 0.15, hc - THICK, he - THICK)
  }
  // Pairs of small roof lights.
  if (detail) for (const x of [-123, -95, -68, 53]) {
    if (x < from + 3 || x > to - 3) continue
    const [, sn, ss] = section(x), c = mid(x, sn, ss)
    for (const s of [c - 1.35, c + 0.55]) {
      const lift = (q: number, edge: number) => hc + DIP * Math.abs(q - c) / Math.abs(edge - c) + 0.04
      const e = s < c ? sn : ss
      poly(grey, [at(x - 0.6, s, lift(s, e)), at(x + 0.6, s, lift(s, e)), at(x + 0.6, s + 0.8, lift(s + 0.8, e)), at(x - 0.6, s + 0.8, lift(s + 0.8, e))], UP)
    }
  }
}

/** A tapered cantilever from the column line out to the edge. */
function arm(p: Part, x: number, c: number, e: number, hc: number, he: number) {
  const dir = Math.sign(e - c)
  const a = (dx: number) => [at(x + dx, c, hc - 0.45), at(x + dx, e, he - 0.12), at(x + dx, e, he), at(x + dx, c, hc)]
  const l = a(-0.09), r = a(0.09)
  poly(p, l, [-1, 0, 0])
  poly(p, r, [1, 0, 0])
  poly(p, [l[0], l[1], r[1], r[0]], [0, dir * 0.2, -1])
  poly(p, [l[1], l[2], r[2], r[1]], [0, -dir, 0])
  poly(p, [l[2], l[3], r[3], r[2]], UP)
}

/** Columns and arms standing bare where the platforms run on: x0, x1, centre at each, roof height. */
const FRAMES: [number, number, number, number, number][] = [
  [-160, -110, -32.5, -32.6, 7.15],
  [85, 146, -17.1, -16.5, 7.2], [159, 198, -16.5, -16.3, 7.2],
  [85, 146, 0.4, -1.3, 6.9],
  [-170.5, -138, 6.9, 4.3, 6.9], [-192, -181.5, 8.3, 7.7, 6.9],
  [-181.5, -138, 24.7, 20.4, 6.85],
  [-181.5, -137, 39.5, 38.4, 7.05],
]

function bareFrames(k: Kit, detail: boolean) {
  const { grey } = k
  for (const [x0, x1, c0, c1, edge] of FRAMES) {
    const hc = edge - DIP
    // From afar only the beam shows; it ties the short end roofs to the long ones.
    const f = face([x0, c0], [x1, c1], [0, 1])
    for (const d of [-0.16, 0.16]) panel(grey, { ...f, n: [f.n[0] * Math.sign(d), f.n[1] * Math.sign(d)] }, 0, f.len, hc - 0.05, hc + 0.28, 0.16)
    poly(grey, [on(f, 0, hc + 0.28, -0.16), on(f, f.len, hc + 0.28, -0.16), on(f, f.len, hc + 0.28, 0.16), on(f, 0, hc + 0.28, 0.16)], UP)
    if (!detail) continue
    const n = Math.round((x1 - x0) / 5.5)
    for (let i = 0; i <= n; i++) {
      const x = x0 + (x1 - x0) * i / n, c = c0 + (c1 - c0) * i / n
      box(grey, x - 0.16, x + 0.16, c - 0.18, c + 0.18, 0, hc - 0.1)
      for (const d of [-3, 3]) arm(grey, x, c, c + d, hc, edge - 0.1)
    }
  }
}

const m = (s: { name: string; color: number; roughness?: number }): MaterialSpec => ({ ...s })
for (const detail of [false, true]) {
  const k = makeKit()
  LIT.length = 0
  northFront(k, detail)
  northHall(k, detail)
  liftHall(k, detail)
  eastEnd(k, detail)
  southBuilding(k, detail)
  middle(k, detail)
  for (const r of ROOFS) platformRoof(k, r, detail)
  bareFrames(k, detail)
  writeModel('Rostock Hauptbahnhof', 'rostock-hauptbahnhof', [
    { part: k.blue, material: m(finish('rhbf-sky-blue', 0xaecbea)) },
    { part: k.white, material: { ...finish('rhbf-white', 0xeeebe4), floodlight: lit } },
    { part: k.grey, material: m(PALETTE.roof) },
    { part: k.brick, material: { ...finish('rhbf-brick', 0xbb604c), floodlight: lit } },
    { part: k.win, material: m(PALETTE.window) },
    { part: k.green, material: { ...finish('glass-rhbf-green', 0x4f9474, 0.3), floodlight: lit } },
  ], { bearing: 49, osm: 'way/236880508', height: 17.05 }, detail ? 40000 : 6500, detail ? 'rostock-hauptbahnhof.detail' : 'rostock-hauptbahnhof')
}
