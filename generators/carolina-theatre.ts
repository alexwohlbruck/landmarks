/**
 * Carolina Theatre, 230 North Tryon Street, Charlotte (1927 movie palace,
 * restored and reopened in 2025 behind the new Belk Place lobby) —
 * procedural, CC0-1.0, no textures.
 * bun generators/carolina-theatre.ts
 *
 * Map frame: x east, y north, z up, metres, placed at bearing 47.3°, the
 * street grid's axis: the model's +y runs north-east along North Tryon Street
 * toward 6th Street, +x runs south-east along 6th Street toward College
 * Street. So the Tryon front is the model's west face and 6th Street its
 * north face. The anchor is the metre-based area centroid of the theatre's
 * OSM outline, way/502725466.
 *
 * What stands there today. The theatre's 1927 Tryon Street lobby building
 * is long gone (the 2016 lidar shows an empty lot and an older block where
 * it stood), so there is no historic brick facade on Tryon any more. The
 * Tryon front is the glass Belk Place pavilion (2024-25): a two-tier glass
 * box with the vertical CAROLINA blade sign beside its door. The 1927
 * brick shows on 6th Street: the auditorium's long wall, the stage house,
 * and the low annexes with three round-arched windows. The InterContinental
 * hotel planned with Belk Place is not in OSM and stands outside this
 * outline (its site is across 6th Street), so it is not modelled and
 * `replaces` does not touch it.
 *
 * Two levels: the low model, and a detail model with the glass joints, the
 * blade's outline and BELK PLACE.
 *
 * Signs (rework of 2026-12-26). STYLE.md letters only famous signs; the user
 * asked for these buildings' own name signs, so they are the exception.
 * - The CAROLINA blade: a pale metal case with a dark face, an ogee head, a
 *   slim shaft and a round foot, and bulb letters down both faces that burn
 *   warm white. Placed by triangulating it between the March 2025 day photo
 *   and the December 2025 night photo, their cameras fitted to the pavilion's
 *   plan: the letters' lines cross within 0.1 m. It hangs at y -2 to -2.8,
 *   x -31.1 to -32.15, 6.8 m tall, just south of the door. The old one was a
 *   blank box 5 m too far south and 2.2 m wide (now 1.05).
 * - The door's portal is with it: y -1.7 to 2.95, 12.2 m high (was y -5.9 to
 *   -1.9, 11.2 m).
 * - BELK PLACE runs down both street faces of the corner pier behind the
 *   glass: black letters 0.42 m high, halo-lit blue-white. Detail model only.
 *   The model lights the pier instead of drawing the halo.
 * - Left out: the 1927 marquee's rebuilt front, which stands inside the lobby;
 *   the street number; BANK OF AMERICA HALL on an inside wall. The blue neon
 *   CAROLINA of 2015 on the old side wall is gone, covered by the pavilion.
 * - At night the lobby is lit up to its ceiling beam and every floor above is
 *   dark, so the lobby is `window` and the rest `glass`.
 * The fit makes the pavilion 27.9 +- 0.3 m high against OSM's 27, which is
 * kept; heights read from the photos are scaled to it.
 *
 * Parts follow OSM's building:parts of way/502725466:
 * - the pavilion (1410822079-085, 091; OSM 23-29 m): a lower lobby of clear
 *   glass inside a pale frame that stands proud on Tryon and turns 9 m onto
 *   6th Street (1410822091, 16 m), white piers and a mezzanine beam showing
 *   through it; above, two floors of reflective blue glass, a dark louvre
 *   strip and a white coping band at 27 m;
 * - the auditorium (1410822084): red brick, eaves 17 m and a low gable ridge
 *   at 21.5 m along its length (lidar);
 * - the stage house (1410822086): 24.5 m (lidar);
 * - the annexes along 6th Street (1410822087, 088, 090): 8, 5.5 and 8 m
 *   (lidar), the two-storey one with its three round-arched windows;
 * - the back-of-house blocks on the south side (1410822092-095): 27, 25 and
 *   23 m (lidar).
 *
 * Evidence:
 * - OSM way/502725466 and parts (plan; pavilion heights).
 * - Lidar: USGS 3DEP NC Phase 4 Mecklenburg 2016 (flown before the
 *   pavilion), heights above the lowest ground: auditorium eaves 17 /
 *   ridge 21.5, stage house 24.5, back blocks 27/25/23, annexes 8/5.5/8.
 *   The ground falls about 1.4 m from Tryon to the College Street end, so
 *   y = 0 is the College Street end and each block sits on its own ground.
 * - Photos (Wikimedia Commons, all CC BY-SA 4.0): City Dweller 2,
 *   "Carolina Theater entrance Late March 2025" (from across Tryon at 6th,
 *   day), "Intercontinental Hotel at Belk Place site before construction
 *   Late December 2024" (same corner, day),
 *   "Carolina Theater December 26, 2025" (from across 6th Street, night),
 *   "Carolina Theater along North Tryon St December 26, 2025" (Tryon,
 *   night); Fortibus, "Carolina Theatre Charlotte 1" and "2" (6th Street
 *   side, before restoration). USGS NAIP orthoimagery (public domain).
 * - NC OneMap state orthoimagery, latest (NC OneMap terms: free and
 *   unrestricted use): the pale roofs.
 * - Not bare metal: the coping, frame and portal are painted panels, matte in
 *   every photo.
 * - Not seen in any licensed photo: the College Street end and the south
 *   blocks' faces; drawn plain, with one band of windows on the stage-house
 *   block's College face as before.
 */
import { Part, writeGlb, type V3 } from './mesh'
import { PALETTE, finish } from './palette'
import { Pen, strokes, type Pt } from './lettering'
import { box, shape, type Face } from './venue-kit'

let brick = new Part(), silver = new Part(), dark = new Part()
let win = new Part(), glass = new Part(), bulbs = new Part()

type XY = [number, number]
const unit = (v: V3): V3 => { const l = Math.hypot(...v) || 1; return [v[0] / l, v[1] / l, v[2] / l] }
function quadN(p: Part, a: V3, b: V3, c: V3, d: V3, n?: V3[]) {
  p.tri(a, b, c, undefined, undefined, undefined, n && [n[0], n[1], n[2]])
  p.tri(a, c, d, undefined, undefined, undefined, n && [n[0], n[2], n[3]])
}

// ---------------------------------------------------------------------------
// Polygon helpers: rings counter-clockwise from above.

function triangulate(r: XY[]): [number, number, number][] {
  const idx = r.map((_, i) => i), out: [number, number, number][] = []
  const cr = (a: XY, b: XY, c: XY) => (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0])
  const inside = (p: XY, a: XY, b: XY, c: XY) => cr(a, b, p) > 1e-9 && cr(b, c, p) > 1e-9 && cr(c, a, p) > 1e-9
  let guard = 0
  while (idx.length > 3 && guard++ < 5000) {
    for (let i = 0; i < idx.length; i++) {
      const a = idx[(i + idx.length - 1) % idx.length], b = idx[i], c = idx[(i + 1) % idx.length]
      if (cr(r[a], r[b], r[c]) <= 1e-9) continue
      if (idx.some((j) => j !== a && j !== b && j !== c && inside(r[j], r[a], r[b], r[c]))) continue
      out.push([a, b, c]); idx.splice(i, 1); break
    }
  }
  out.push([idx[0], idx[1], idx[2]])
  return out
}
function offset(r: XY[], d: number): XY[] {
  const n = r.length
  return r.map((p, i) => {
    const a = r[(i + n - 1) % n], b = r[(i + 1) % n]
    const e1 = unit([p[0] - a[0], p[1] - a[1], 0]), e2 = unit([b[0] - p[0], b[1] - p[1], 0])
    const n1: XY = [e1[1], -e1[0]], n2: XY = [e2[1], -e2[0]]
    const m = unit([n1[0] + n2[0], n1[1] + n2[1], 0]), cos = m[0] * n1[0] + m[1] * n1[1]
    const k = d / Math.max(cos, 0.3)
    return [p[0] + m[0] * k, p[1] + m[1] * k]
  })
}
function ccw(r: XY[]): XY[] {
  let a = 0
  r.forEach((p, i) => { const q = r[(i + 1) % r.length]; a += p[0] * q[1] - q[0] * p[1] })
  return a < 0 ? [...r].reverse() : r
}
const edgeN = (a: XY, b: XY): V3 => unit([b[1] - a[1], -(b[0] - a[0]), 0])
function walls(p: Part, r: XY[], z0: number, z1: number, skip: number[] = []) {
  for (let i = 0; i < r.length; i++) {
    if (skip.includes(i)) continue
    const j = (i + 1) % r.length, a = r[i], b = r[j], N = edgeN(a, b)
    quadN(p, [a[0], a[1], z0], [b[0], b[1], z0], [b[0], b[1], z1], [a[0], a[1], z1], [N, N, N, N])
  }
}
function cap(p: Part, r: XY[], z: number) {
  const N: V3 = [0, 0, 1]
  for (const [a, b, c] of triangulate(r))
    p.tri([r[a][0], r[a][1], z], [r[b][0], r[b][1], z], [r[c][0], r[c][1], z], undefined, undefined, undefined, [N, N, N])
}
/** A solid with a chamfered top edge of size b (in `edge`); the top goes to `top`. */
function prism(p: Part, r: XY[], z0: number, z1: number, b: number, top: Part | null = p, edge: Part = p) {
  r = ccw(r)
  walls(p, r, z0, z1 - b)
  const r2 = offset(r, -b)
  for (let i = 0; i < r.length; i++) {
    const j = (i + 1) % r.length, N = edgeN(r[i], r[j]), M = unit([N[0], N[1], 1])
    quadN(edge, [r[i][0], r[i][1], z1 - b], [r[j][0], r[j][1], z1 - b], [r2[j][0], r2[j][1], z1], [r2[i][0], r2[i][1], z1], [M, M, M, M])
  }
  if (top) cap(top, r2, z1)
}
const rect = (x0: number, x1: number, y0: number, y1: number): XY[] => [[x0, y0], [x1, y0], [x1, y1], [x0, y1]]
/** A flat panel on a vertical wall, from p to q along it (outside on the right), pushed out by o. */
function panel(part: Part, p: XY, q: XY, z0: number, z1: number, o = 0.04) {
  const N = edgeN(p, q), a: XY = [p[0] + N[0] * o, p[1] + N[1] * o], b: XY = [q[0] + N[0] * o, q[1] + N[1] * o]
  quadN(part, [a[0], a[1], z0], [b[0], b[1], z0], [b[0], b[1], z1], [a[0], a[1], z1], [N, N, N, N])
}
/** A round-headed window on a wall running along +x at y (facing +y), flush. */
function archNorth(part: Part, xc: number, y: number, w: number, z0: number, zs: number, o = 0.04) {
  const r = w / 2, N: V3 = [0, 1, 0], pts: XY[] = [[xc + r, z0], [xc + r, zs]]
  for (let k = 1; k < 8; k++) { const t = k * Math.PI / 8; pts.push([xc + r * Math.cos(t), zs + r * Math.sin(t)]) }
  pts.push([xc - r, zs], [xc - r, z0])
  for (let i = 1; i < pts.length - 1; i++)
    part.tri([pts[0][0], y + o, pts[0][1]], [pts[i + 1][0], y + o, pts[i + 1][1]], [pts[i][0], y + o, pts[i][1]], undefined, undefined, undefined, [N, N, N])
}

// ---------------------------------------------------------------------------
// Ground: 1.4 m higher on Tryon than at the College Street end.
const g = (x: number) => Math.max(0, 1.4 * (30.5 - x) / 61)

/** A flat band or strip on a wall, on several faces at once. */
const strips = (part: Part, faces: [XY, XY][], z0: number, z1: number, o = 0.05) => faces.forEach(([p, q]) => panel(part, p, q, z0, z1, o))
/** Points along p→q at fraction t. */
const along = (p: XY, q: XY, t: number): XY => [p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t]

// ---------------------------------------------------------------------------
// Lettering, in units of the cap height, each letter centred on u = 0.

/** The blade's letters: round-ended sans capitals set with bulbs. `n` segments to a bowl. */
function bladeLetter(c: string, n: number): Pt[][] {
  const pen = new Pen()
  if (c === 'C') pen.moveTo([0.34, 0.74]).arc([0, 0.5], 2 * Math.PI - 1.24, n * 2)
  if (c === 'A') { pen.moveTo([-0.4, 0.1]).lineTo([0, 0.9]).lineTo([0.4, 0.1]); pen.moveTo([-0.27, 0.35]).lineTo([0.27, 0.35]) }
  if (c === 'R') { pen.moveTo([-0.3, 0.1]).lineTo([-0.3, 0.9]).lineTo([0.08, 0.9]).arc([0.08, 0.68], -Math.PI, n).lineTo([-0.3, 0.46]); pen.moveTo([0.02, 0.46]).lineTo([0.32, 0.1]) }
  if (c === 'O') pen.circle([0, 0.5], 0.4, 0.4, n * 2 + 2)
  if (c === 'L') pen.moveTo([-0.3, 0.9]).lineTo([-0.3, 0.1]).lineTo([0.34, 0.1])
  if (c === 'I') pen.moveTo([0, 0.1]).lineTo([0, 0.9])
  if (c === 'N') pen.moveTo([-0.34, 0.1]).lineTo([-0.34, 0.9]).lineTo([0.34, 0.1]).lineTo([0.34, 0.9])
  return pen.paths
}
/** BELK PLACE: a heavy geometric sans, square-ended. */
function belkLetter(c: string): Pt[][] {
  const pen = new Pen(), W = 0.11 // half the stroke
  if (c === 'B') {
    pen.moveTo([-0.24, 0]).lineTo([-0.24, 1])
    pen.moveTo([-0.24, 1 - W]).lineTo([0.06, 1 - W]).arc([0.06, 0.71], -Math.PI, 5).lineTo([-0.24, 0.53])
    pen.moveTo([0.06, 0.53]).lineTo([0.09, 0.53]).arc([0.09, 0.32], -Math.PI, 5).lineTo([-0.24, W])
  }
  if (c === 'E') { pen.moveTo([-0.22, 0]).lineTo([-0.22, 1]); for (const [v, u] of [[W, 0.33], [0.5, 0.27], [1 - W, 0.33]]) pen.moveTo([-0.22, v]).lineTo([u, v]) }
  if (c === 'L') { pen.moveTo([-0.22, 0]).lineTo([-0.22, 1]); pen.moveTo([-0.22, W]).lineTo([0.33, W]) }
  if (c === 'K') { pen.moveTo([-0.26, 0]).lineTo([-0.26, 1]); pen.moveTo([0.3, 1]).lineTo([-0.2, 0.4]); pen.moveTo([-0.05, 0.6]).lineTo([0.34, 0]) }
  if (c === 'P') { pen.moveTo([-0.24, 0]).lineTo([-0.24, 1]); pen.moveTo([-0.24, 1 - W]).lineTo([0.06, 1 - W]).arc([0.06, 0.64], -Math.PI, 5).lineTo([-0.24, 0.39]) }
  if (c === 'A') { pen.moveTo([-0.4, 0]).lineTo([-0.02, 1]); pen.moveTo([0.4, 0]).lineTo([0.02, 1]); pen.moveTo([-0.26, 0.27]).lineTo([0.26, 0.27]) }
  if (c === 'C') pen.moveTo([0.32, 0.77]).arc([0.04, 0.5], 2 * Math.PI - 1.54, 10)
  return pen.paths
}

// ---------------------------------------------------------------------------
// The Belk Place pavilion on the Tryon corner.

const PX0 = -30.1, PX1 = -9.0, PY0 = -9.4, PY1 = 19.6
const GP = g(-20)
const Z_LOBBY = GP + 16        // top of the lower lobby's frame (OSM strip, 16 m; photos)
const Z_TOP = GP + 27          // pavilion coping (OSM 27 m)
const Z_BAND = Z_TOP - 1.8     // the white coping band
const Z_LOUVRE = Z_BAND - 1.3  // the dark louvre strip under it
const Z_FLOOR = (Z_LOBBY + Z_LOUVRE) / 2 // the one floor line in the upper glass
const O = 0.25, F = 0.4, XF = PX0 - O, YF = PY1 + O, XR = -20.4
/** Heights fitted in the photos above the pavement at the corner, on OSM's 27 m scale. */
const Z = (fitted: number) => 1.27 + 0.968 * fitted
/** The lobby is lit up to the ceiling beam; the floor over it is dark. */
const Z_BEAM0 = Z(10.5), Z_BEAM1 = Z(11.5)
/** The Tryon door's portal. */
const DOOR = { y0: -1.7, y1: 2.95, x: XF - 0.5, z: Z(11.25), jamb: 0.48 }

function pavilion(hi: boolean) {
  // The box: reflective glass up to the louvre strip, the strip (which stops
  // half-way along 6th Street), then the pale coping with a soft top edge.
  walls(glass, rect(PX0, PX1, PY0, PY1), 0, Z_BAND)
  strips(dark, [[[PX0, PY1], [PX0, PY0]], [[-20, PY1], [PX0, PY1]]], Z_LOUVRE, Z_BAND)
  prism(silver, offset(ccw(rect(PX0, PX1, PY0, PY1)), 0.15), Z_BAND, Z_TOP, 0.45)
  // The back extension over the auditorium's front (1410822081, 26 m) and
  // the plant screen on the roof (1410822080, 29 m).
  const back = rect(PX1, -4.9, -2.2, 12.2)
  walls(glass, back, 0, Z_TOP - 1.6, [3])
  prism(silver, back, Z_TOP - 1.6, Z_TOP - 0.9, 0.25)
  prism(silver, rect(-16.1, -9.6, 2.4, 12.2), Z_TOP - 0.2, Z_TOP + 1.4, 0.35)

  // Upper glass: the floor line, and in the detail model a joint at every
  // pane: pale fins on Tryon, thin dark joints on 6th Street.
  const lines = (part: Part, p: XY, q: XY, z0: (at: XY) => number, n: number, w: number, floor: number) => {
    if (floor) panel(part, p, q, Z_FLOOR - floor, Z_FLOOR + floor, 0.13)
    const L = Math.hypot(q[0] - p[0], q[1] - p[1]), d = w / 2 / L
    for (let k = 1; k < n; k++) panel(part, along(p, q, k / n - d), along(p, q, k / n + d), z0(along(p, q, k / n)), Z_LOUVRE, 0.12)
  }
  lines(silver, [PX0, PY1], [PX0, PY0], () => Z_LOBBY, hi ? 20 : 1, 0.09, hi ? 0.1 : 0.2)
  if (hi) lines(dark, [PX1, PY1], [PX0, PY1], ([x]) => x < XR ? Z_LOBBY : x > -17.4 ? Z(11) : g(x), 15, 0.07, 0.07)

  // The lower lobby: a pale frame just proud of the box on Tryon, turning the
  // corner onto 6th Street, with clear glass in it.
  prism(silver, [[XF, PY0 + 0.3], [PX0, PY0 + 0.3], [PX0, PY1], [XF, PY1]], 0, Z_LOBBY, 0.15)
  prism(silver, [[XF, PY1], [XR, PY1], [XR, YF], [XF, YF]], 0, Z_LOBBY, 0.15)
  const yA = YF - 0.03, yB = PY0 + 0.3 + F, xB = XR - F, xA = XF + 0.03, z0 = Z(0.9), z1 = Z_LOBBY - 0.4
  for (const [part, lo, up] of [[win, z0, Z_BEAM0], [glass, Z_BEAM0, z1]] as [Part, number, number][]) {
    panel(part, [XF, yA], [XF, yB], lo, up, 0.03)
    panel(part, [xB, YF], [xA, YF], lo, up, 0.03)
  }
  // The white piers and the ceiling beam seen through the glass.
  panel(silver, [XF, yA], [XF, yB], Z_BEAM0, Z_BEAM1, 0.09)
  panel(silver, [xB, YF], [xA, YF], Z_BEAM0, Z_BEAM1, 0.09)
  const pier = (yc: number, lo: number, hi1: number) => panel(silver, [XF, yc + 0.46], [XF, yc - 0.46], lo, hi1, 0.1)
  for (const y of [18.93, 11.8]) { pier(y, z0, Z_BEAM0); pier(y, Z_BEAM1 + 0.02, z1) }
  for (const y of [2.5, -2.2]) pier(y, Z_BEAM1 + 0.02, z1)
  const PIER6 = -29.35
  panel(silver, [PIER6 + 0.46, YF], [PIER6 - 0.46, YF], z0, Z_BEAM0, 0.1)

  // The door: a tall portal standing 0.5 m out, glass over a lintel and doors.
  const D = DOOR, lintel = [Z(3.35), Z(4)]
  for (const [a, b] of [[D.y0, D.y0 + D.jamb], [D.y1 - D.jamb, D.y1]]) box(silver, D.x, XF, a, b, g(-30.6), D.z - 0.5, 'WNS')
  box(silver, D.x, XF, D.y0, D.y1, D.z - 0.5, D.z, 'WNSTB')
  box(silver, D.x + 0.15, XF, D.y0 + D.jamb, D.y1 - D.jamb, lintel[0], lintel[1], 'WTB')
  panel(win, [XF, D.y1 - D.jamb], [XF, D.y0 + D.jamb], g(-30.6), z0, 0.03)

  if (hi) {
    // The structural glass's joints: rows 2.4 m apart, panes 2 m wide.
    const rows = [Z(3.8), Z(6.25), Z(8.8)], up = Z(13.8)
    const inDoor = (y: number) => y < D.y1 && y > D.y0
    const vert = (y: number, lo = z0) => panel(dark, [XF, y + 0.04], [XF, y - 0.04], lo, z1, 0.17)
    for (const y of [18.45, 16.5, 14.55, 12.55, 10.6, 8.6, 6.6, 4.6, -4.9, -6.9]) vert(y)
    for (const y of [1.3, -0.3]) { vert(y, D.z); panel(dark, [XF, y + 0.04], [XF, y - 0.04], g(-30.6), D.z - 0.5, 0.17) }
    for (const z of [...rows, up]) {
      for (const [a, b] of z > D.z ? [[yA, yB]] : [[yA, D.y1], [D.y1 - D.jamb, D.y0 + D.jamb], [D.y0, yB]]) {
        if (inDoor((a + b) / 2) && z === rows[0]) continue
        panel(dark, [XF, a], [XF, b], z - 0.05, z + 0.05, 0.18)
      }
      panel(dark, [xB, YF], [xA, YF], z - 0.05, z + 0.05, 0.18)
    }
    for (const x of [-28.85, -26.85, -24.85, -22.85]) panel(dark, [x + 0.04, YF], [x - 0.04, YF], z0, z1, 0.17)
    // The black frame of the second entrance, on 6th Street.
    panel(dark, [-11.4, PY1], [-17.2, PY1], Z(10.6), Z(11), 0.12)
    for (const x of [-11.6, -17]) panel(dark, [x + 0.2, PY1], [x - 0.2, PY1], g(-14), Z(10.6), 0.12)
    // BELK PLACE down both faces of the corner pier, black against the
    // blue-white glow that lights the pier at night.
    const CAP = 0.42, names: [string, number][] = [...'BELK'].map((c, i) => [c, 6.56 - 0.6 * i])
    names.push(...[...'PLACE'].map((c, i): [string, number] => [c, 3.98 - 0.617 * i]))
    for (const f of [(u, v, w) => [XF - 0.24 - w, 18.93 - u, v], (u, v, w) => [PIER6 - u, YF + 0.24 + w, v]] as Face[])
      for (const [c, z] of names)
        strokes(dark, belkLetter(c), { lines: [0.105, 0.895], width: 0.25, depth: 0, flat: true, place: (u, v, w) => f(u * CAP * 1.06, Z(z) + (v - 0.5) * CAP, w) })
  }
}

/** The CAROLINA blade, just south of the portal: 1.05 m wide, 6.8 m tall, 0.8 m thick. */
function blade(hi: boolean) {
  const BX = -31.62, BN = -1.98, BS = -2.78, top = Z(10.28), foot = Z(4.95), pitch = (top - foot) / 7
  // Its outline: an ogee head with square shoulders, a slim shaft, and a wider
  // foot with a round end. `d` draws it in for the dark face.
  const half = (d: number): Pt[] => [
    ...(hi ? [[0.13, top + 0.74 - d], [0.28, top + 0.5 - d]] as Pt[] : []), [0.53 - d, top + 0.33 - d], [0.53 - d, top - 0.46 + d], [0.41 - d, top - 0.58 + d],
    [0.41 - d, foot + 0.55 - d], [0.53 - d, foot + 0.42 - d], [0.53 - d, foot - 0.26 + d], ...(hi ? [[0.4, foot - 0.5 + d], [0.2, foot - 0.63 + d]] as Pt[] : [[0.3, foot - 0.62 + d]] as Pt[]),
  ]
  const ring = (d: number): Pt[] => { const h = half(d); return [[0, top + 0.88 - d], ...h, ...h.map(([u, v]): Pt => [-u, v]).reverse()] }
  const north: Face = (u, v, w) => [BX - u, BN + w, v], south: Face = (u, v, w) => [BX + u, BS - w, v]
  shape(silver, north, ring(0), 0, BS - BN, true)
  for (const f of [north, south]) {
    shape(dark, f, ring(0.09), 0.03)
    ;[...'CAROLINA'].forEach((c, i) => strokes(bulbs, bladeLetter(c, hi ? 4 : 2), {
      width: hi ? 0.2 : 0.28, depth: hi ? 0.06 : 0, flat: !hi,
      place: (u, v, w) => f(u * 0.5, top - pitch * i + (v - 0.5) * 0.5, 0.05 + w),
    }))
  }
  // The two brackets back to the wall.
  if (hi) for (const z of [Z(10.1), Z(5.1)]) box(silver, BX + 0.4, XF, -2.6, -2.2, z - 0.35, z + 0.35, 'NSTB')
}

// ---------------------------------------------------------------------------
// The 1927 theatre in red brick.

function theatre() {
// Auditorium: brick walls to the eaves with a slim parapet on the long
// sides, a low gable roof whose ridge runs back from Tryon.
const AX0 = -9.6, AX1 = 20.7, AY0 = -9.3, AY1 = 16.4, AYC = (AY0 + AY1) / 2
const ZE = 17, ZR = 21.5
{
  walls(brick, rect(AX0, AX1, AY0, AY1), 0, ZE)
  prism(brick, rect(AX0, AX1, AY1 - 0.6, AY1), ZE, ZE + 0.9, 0.25)
  prism(brick, rect(AX0, AX1, AY0, AY0 + 0.6), ZE, ZE + 0.9, 0.25)
  const nS = unit([0, -(ZR - ZE), AYC - AY0]), nN = unit([0, ZR - ZE, AYC - AY0])
  quadN(silver, [AX0, AY0 + 0.6, ZE + 0.5], [AX1, AY0 + 0.6, ZE + 0.5], [AX1, AYC, ZR], [AX0, AYC, ZR], [nS, nS, nS, nS])
  quadN(silver, [AX1, AY1 - 0.6, ZE + 0.5], [AX0, AY1 - 0.6, ZE + 0.5], [AX0, AYC, ZR], [AX1, AYC, ZR], [nN, nN, nN, nN])
  // Brick gable ends, a little above the roof.
  for (const [x, s] of [[AX0, -1], [AX1, 1]] as [number, number][]) {
    const N: V3 = [s, 0, 0], A: V3 = [x, AY0, ZE + 0.9], B: V3 = [x, AY1, ZE + 0.9], C: V3 = [x, AYC, ZR + 0.6]
    if (s > 0) brick.tri(A, B, C, undefined, undefined, undefined, [N, N, N])
    else brick.tri(B, A, C, undefined, undefined, undefined, [N, N, N])
  }
}
// Stage house at the College Street end, taller than the auditorium.
prism(brick, rect(20.7, 30.5, -4.0, 14.7), 0, 24.5, 0.4, silver)

// The annexes along 6th Street.
const ZA = g(-4.5) + 8
prism(brick, rect(-8.9, -0.1, 16.3, 19.5), 0, ZA, 0.35, silver)
prism(brick, rect(-0.1, 20.8, 16.3, 19.5), 0, g(10) + 5.5, 0.35, silver)
prism(brick, rect(20.7, 30.6, 14.7, 19.6), 0, 8, 0.35, silver)
// Pale stone sills and a coping line on the two-storey annex.
panel(silver, [-0.1, 19.5], [-8.9, 19.5], ZA - 0.6, ZA - 0.2, 0.06)
panel(silver, [-0.4, 19.5], [-8.6, 19.5], g(-4.5) + 3.4, g(-4.5) + 3.75, 0.06)
// Its three round-arched windows, in a pale brick arch surround.
for (const xc of [-6.5, -4.5, -2.5]) {
  archNorth(silver, xc, 19.5, 1.75, g(-4.5) + 3.75, g(-4.5) + 5.9, 0.05)
  archNorth(glass, xc, 19.5, 1.25, g(-4.5) + 3.75, g(-4.5) + 5.9, 0.09)
}
// The one-storey annex: two big grid windows and the old side door.
for (const [a, b] of [[1.0, 5.6], [6.4, 11.0]]) panel(glass, [b, 19.5], [a, 19.5], g(3) + 0.9, g(3) + 3.9)
panel(win, [16.4, 19.5], [14.6, 19.5], g(15), g(15) + 2.8)
for (const xc of [23.2, 25.6, 28.0]) panel(glass, [xc + 0.6, 19.6], [xc - 0.6, 19.6], 1.4, 3.4)

// The back-of-house blocks on the south side.
prism(brick, [[-12.0, -20.9], [-5.6, -21.4], [-5.1, -9.3], [-11.5, -9.3]], 0, 27, 0.4, silver)
prism(brick, [[-12.2, -26.1], [-3.5, -26.7], [-3.0, -21.5], [-5.6, -21.4], [-12.0, -20.9]], 0, 27, 0.4, silver)
prism(brick, rect(7.2, 15.0, -14.0, -9.3), 0, 25, 0.4, silver)
prism(brick, [[7.2, -14.0], [15.0, -14.0], [14.7, -19.3], [18.5, -19.3], [18.5, -28.2], [15.5, -28.0], [-3.5, -26.7], [-3.0, -21.5], [-5.6, -21.4], [-5.1, -9.3], [7.2, -9.3]], 0, 23, 0.4, silver)
// Two bands of windows on the stage-house block's College Street face.
for (const z of [7, 13]) panel(glass, [18.5, -27.4], [18.5, -20.0], z, z + 2.6)
}

// ---------------------------------------------------------------------------

// Colours from the daylight photos: the orange-red brick pulled light; one
// pale silver for the pavilion's painted aluminium frame, piers and coping,
// the blade's case and the roofs (white in the state orthophoto); the lobby's
// clear glass, grey-green by day and lit white at night; the reflective blue
// glass of the upper floors, which stay dark at night; near-black for the
// louvres, the glass joints and the blade's face; and the blade's bulbs.
function build(hi: boolean) {
  ;[brick, silver, dark, win, glass, bulbs] = Array.from({ length: 6 }, () => new Part())
  pavilion(hi)
  blade(hi)
  theatre()
  // At night the lobby's white piers and ceiling beam are washed with light.
  const inLobby = (p: V3) => (p[0] < XF - 0.085 && p[0] > XF - 0.105 && p[1] < YF) || (p[1] > YF + 0.085 && p[1] < YF + 0.105 && p[0] < XR)
  const parts = [
    { part: brick, material: finish('carolina-brick', 0xc07a62) },
    { part: silver, material: { ...finish('pavilion-silver', 0xdfe0dc), floodlight: (p: V3) => inLobby(p) && p[2] < Z_BEAM1 + 0.01 ? 0.9 : 0 } },
    { part: win, material: { ...PALETTE.window, color: 0xa9bbbf } },
    { part: glass, material: { ...PALETTE.glass, color: 0x86a5bd } },
    { part: dark, material: finish('sign-charcoal', 0x4a4f57) },
    { part: bulbs, material: finish('neon-carolina-bulbs', 0xf4cd85) },
  ]
  const triangles = parts.reduce((t, { part }) => t + part.triangles, 0)
  console.log(parts.map(({ part, material }) => `${material.name}: ${part.triangles}`).join(', '))
  if (triangles > (hi ? 5000 : 1500)) throw new Error(`Triangle budget exceeded: ${triangles}`)
  const glb = writeGlb('Carolina Theatre', parts, {
    license: 'CC0-1.0', frame: 'Y up, -Z north, +X east, metres; origin at the ground anchor',
    bearing: 47.3, osm: 'way/502725466', height: Z_TOP + 1.4,
  })
  if (glb.length > 256000) throw new Error(`File budget exceeded: ${glb.length}`)
  return { glb, triangles }
}
for (const hi of [false, true]) {
  const { glb, triangles } = build(hi)
  const file = new URL(`../models/carolina-theatre${hi ? '.detail' : ''}.glb`, import.meta.url).pathname
  await Bun.write(file, glb)
  console.log(`${file}: ${triangles} triangles, ${glb.length} bytes`)
}
