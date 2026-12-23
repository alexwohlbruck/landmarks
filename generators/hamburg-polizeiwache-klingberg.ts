/**
 * Polizeiwache Klingberg, Klingberg 1 / Depenau 1, Hamburg: the former offices
 * of the Landherrenschaften with a police station (Albert Erbe, 1906-1908),
 * the red house the Chilehaus was built round in 1924. Original procedural
 * geometry, CC0-1.0.
 * bun generators/hamburg-polizeiwache-klingberg.ts
 * Writes models/hamburg-polizeiwache-klingberg.glb (Low) and
 * models/hamburg-polizeiwache-klingberg.detail.glb (High: banded brickwork,
 * dentils, six-pane windows, gable scrolls, balcony bars, portal figures,
 * the siren).
 *
 * Model frame: x east, y north, z up, metres, bearing 0. Origin = the area
 * centroid of the two OSM outlines, 10.0008712 E, 53.5482625 N.
 *
 * Why it is its own model
 * The Hamburg monument list enters it apart from the Chilehaus: object 29140,
 * "Depenau 1, Klingberg 1, ehem. Dienstgebaeude der Landherrenschaften
 * (Polizeiwache), 1906-1908, Albert Erbe", against 29133 for the Chilehaus
 * (1922-1924, Fritz Hoeger). OSM's year and photo on way/59528563 agree; its
 * architect tag (Hoeger) and the house number 3 on way/59528560 are the
 * Chilehaus's.
 *
 * What makes it this house
 * 1. The tall curved gable on Klingberg: volutes, swept sides, an arched
 *    sandstone cap with a vase, the oval window and a balcony.
 * 2. Bright red brick against the Chilehaus's dark clinker.
 * 3. Four storeys of large white windows in sandstone surrounds under one
 *    dentilled cornice; a steep dark tiled roof.
 * 4. Two pointed gables and four dormers on Depenau.
 * 5. Two baroque sandstone portals with green doors.
 * Left out: the POLIZEI letters (the station closed in September 2023; no
 * later photo was found), carved ornament, downpipes, aerials.
 *
 * Sources
 * - OSM (c) OpenStreetMap contributors, ODbL: outlines way/59528563 and
 *   way/59528560, parts way/800458949, 800458950, 800458952-800458955,
 *   800458960: the plan.
 * - Hamburg LoD2-DE building model, Freie und Hansestadt Hamburg, LGV,
 *   dl-de/by-2-0, https://api.hamburg.de/datasets/v1/lod2_hamburg:
 *   measuredHeight 30.01 m (object DEHHALKAJ0000uHz); only that number.
 * - LGV Hamburg orthophotos, dl-de/by-2-0: DOP Zeitreihe belaubt 2024 and
 *   unbelaubt 2020, 2022, 2026: ridges, flat roofs, the rear wing.
 * - Published: https://de.wikipedia.org/wiki/Ehemaliges_Dienstgeb%C3%A4ude_der_Hamburger_Landherrenschaften
 *   (dates, architect, storeys, axes, portals, closure) and the Denkmalliste
 *   in https://de.wikipedia.org/wiki/Liste_der_Kulturdenkm%C3%A4ler_in_Hamburg-Altstadt
 * - Photos (Wikimedia Commons), opened and compared:
 *   "Depenau 1, Klingberg 1 (Hamburg-Altstadt).1.29140.ajb", Ajepbah, CC BY-SA 3.0 de
 *   "Depenau 1, Klingberg 1 (Hamburg-Altstadt).2.29140.ajb", Ajepbah, CC BY-SA 3.0 de
 *   "Klingberg 1 (Hamburg-Altstadt).ajb.", Ajepbah, CC BY-SA 3.0
 *   "Klingberg 1 (Hamburg-Altstadt).Giebel.ajb", Ajepbah, CC BY-SA 3.0 de
 *   "Klingberg 1.Ansicht.nnw", NordNordWest, CC BY-SA 3.0 de
 *   "Klingberg 1 2015", Uwe Barghaan, CC BY-SA 3.0
 *   "Klingberg 1 Nebeneingang 2016", Uwe Barghaan, CC BY-SA 3.0
 *   "Grundriss Landherrenschaften Erdgeschoss", Uwe Barghaan, CC BY-SA 3.0
 *   "Altstadt, Hamburg, Germany - panoramio (147)", hh oldman, CC BY 3.0
 *   "Hh-klingberg-portal", Staro1, CC BY-SA 3.0
 *   "Chilehaus (Hamburg-Altstadt).Depenau.29132.ajb", Ajepbah, CC BY-SA 3.0 de
 *   "Chilehaus (Hamburg-Altstadt).Anschluss Klingberg 1.ajb", Ajepbah, CC BY-SA 3.0 de
 *   "Hamburg, die Haeuser Klingberg 1 und Messberg 2", Dguendel, CC BY 4.0
 *   (URLs in catalog/models/hamburg-polizeiwache-klingberg.json)
 * - No look-only sources were used.
 *
 * Measured / estimated
 * - Plan: OSM. The walls against the Chilehaus run 0.8 m past the outline to
 *   the Chilehaus model's own party walls (it holds back by that much) and
 *   2 cm into them, so the two meet without a gap or a shared plane.
 * - Heights: cameras of six photos were solved from the OSM corners, and the
 *   heights read off the facade planes: string course 5.4 m, cornice 17.0 m,
 *   gable cap 28.6-29.0 m, vase 30.4 m, street gables 22.5 m, ridges about
 *   25.3 m, siren 29.9 m. LoD2's 30.0 m is an independent check.
 * - The same solution puts the Chilehaus's main cornice 20.4-20.7 m over this
 *   house's corner, so its street really stands 0.5 m over the Chilehaus's datum.
 * - Window axes and sizes, portals, dormers: read the same way, +-0.3 m.
 * - The doors: no steps at either, a stone threshold a few centimetres over
 *   the pavement ("Altstadt, Hamburg, Germany - panoramio (147)", "Klingberg 1
 *   Nebeneingang 2016", "Klingberg 1 (Hamburg-Altstadt).ajb."). Measured from
 *   the plinth band on them: 1.66 m wide, 3.3 m to the crown, the threshold
 *   0.25 m over the corner's pavement on Klingberg and 0.8 m on Depenau.
 * - Ground: the map draws the ground falling from 2.3 m at the corner to
 *   1.2 m before the Klingberg door and 1.7 m before the Depenau door. With
 *   LIFT = 0.95 m both thresholds lie on it. The house so stands 2.95 m above
 *   sea level, lower than it should, and 4.2 m lower against the Chilehaus
 *   than in the photos (that model stands near its true height, for its prow
 *   under the map's false hump); the party walls run past each other, so no
 *   gap opens. Elevation 0.
 * - Inferred: the yard walls' windows and the rear wing's height (20.3 m; seen
 *   only from above; OSM says 23, and scales its other heights high).
 * - Night: lit windows only; no night photo was found.
 */
import { Part, writeGlb, type MaterialSpec, type V3 } from './mesh'
import { PALETTE, finish } from './palette'
import { along, cap, ccw, earcut, poly, wall, type XY } from './hamburg-chilehaus'

// ===== Plan, in the Chilehaus model's frame, then moved to this anchor =====
const ORIGIN: XY = [-76.749, 1.139]
type Line = [XY, XY]
/** Move a line to its right by d. */
const shift = ([a, b]: Line, d: number): Line => { const { o } = along(a, b); return [[a[0] + o[0] * d, a[1] + o[1] * d], [b[0] + o[0] * d, b[1] + o[1] * d]] }
function meet([a, b]: Line, [c, d]: Line): XY {
  const r: XY = [b[0] - a[0], b[1] - a[1]], s: XY = [d[0] - c[0], d[1] - c[1]], k = ((c[0] - a[0]) * s[1] - (c[1] - a[1]) * s[0]) / (r[0] * s[1] - r[1] * s[0])
  return [a[0] + r[0] * k, a[1] + r[1] * k]
}
const A0: XY = [-89.4, -6.1], B0: XY = [-73.05, -15.61], D0: XY = [-80.99, 14.31]
const KLINGBERG: Line = [A0, B0], DEPENAU: Line = [D0, A0]
// The Chilehaus model's party walls, as its GLB has them, 2 cm further in.
const IN = 0.02
const PS = shift([[-72.5, -16.58], [-68.62, -3.9]], IN)
const PN1 = shift([[-75.79, 13.02], [-80.69, 15.05]], IN)
const PN2 = shift([[-74.11, 17.05], [-75.79, 13.02]], IN)
const PN3 = shift([[-67.78, 15.56], [-74.11, 17.05]], IN)
const YARD: Line = [[-69.0, -3.77], [-85.62, 3.14]]
const move = (p: XY): XY => [p[0] - ORIGIN[0], p[1] - ORIGIN[1]]
const A = move(A0), B = move(meet(KLINGBERG, PS)), D = move(meet(DEPENAU, PN1))
const C1 = move(meet(PS, YARD)), C2 = move([-76.88, -0.46]), C3 = move([-75.73, 2.49])
const N1 = move(meet(PN1, PN2)), N2 = move(meet(PN2, PN3)), N3 = move(meet(PN3, [[-67.28, 14.62], [-68.49, 11.53]]))
/** The round end of the rear stair, inside OSM's corner. */
const ROUND: XY[] = [0, 1, 2, 3, 4].map((i) => { const c: XY = move([-73.62, 3.5]), a = (-112 + 22.5 * i) * Math.PI / 180; return [c[0] + 1.95 * Math.cos(a), c[1] + 1.95 * Math.sin(a)] })
/** The main house and the rear wing with the cells. */
const REAR: XY[] = ccw([C3, ...ROUND, move([-71.8, 3.26]), move([-66.98, 1.28]), move([-63.85, 9.68]), move([-68.49, 11.53]), N3, N2, N1, move([-79.1, 5.1])])

// ===== Heights over the pavement at the corner of Depenau ==================
// The map draws the ground at 1.2 m over y = 0 before the Klingberg door and at
// 1.75 m before the one on Depenau. Their thresholds stand 0.25 and 0.8 m over
// the pavement at the corner, so with this LIFT both lie on the drawn ground.
const LIFT = 0.95                   // pavement at the corner over y = 0
const STRING = 5.4                  // top of the string course
const EAVE = 17.0                   // top of the main cornice
const RIDGE = 25.3
const REAR_TOP = 20.3
const ROWS: [number, number][] = [[2.35, 4.6], [6.2, 8.35], [9.95, 12.05], [13.6, 15.7]]

// ===== Roof grid: s along Klingberg from A, e along Depenau from A =========
const TS = along(A, B).t, TE = along(A, D).t
const at = (s: number, e: number, z: number): V3 => [A[0] + TS[0] * s + TE[0] * e, A[1] + TS[1] * s + TE[1] * e, z]
const xy = (s: number, e: number): XY => [A[0] + TS[0] * s + TE[0] * e, A[1] + TS[1] * s + TE[1] * e]
/** Where a line of constant s (or e) meets a wall. */
const eAt = (s: number, l: Line) => { const q = meet([xy(s, 0), xy(s, 1)], [move(l[0]), move(l[1])]), p = xy(s, 0); return (q[0] - p[0]) * TE[0] + (q[1] - p[1]) * TE[1] }
const sAt = (e: number, l: Line) => { const q = meet([xy(0, e), xy(1, e)], [move(l[0]), move(l[1])]), p = xy(0, e); return (q[0] - p[0]) * TS[0] + (q[1] - p[1]) * TS[1] }

/** Half of the Klingberg gable: distance from its axis, height. */
const HALF: XY[] = [
  [7.02, 17.0], [7.1, 17.9], [6.85, 18.6], [6.95, 19.4], [6.75, 20.3], [6.3, 21.0], [6.3, 21.35], [5.95, 21.4], [5.95, 21.8],
  [5.1, 22.0], [4.35, 22.55], [3.7, 23.35], [3.2, 24.3], [2.95, 25.4], [2.95, 27.6],
]
const GC = 7.02                     // the gable's axis from the corner

function build(detail: boolean) {
  const brick = new Part(), stone = new Part(), white = new Part(), win = new Part(), roof = new Part(), green = new Part()
  const K = along(A, B), U = along(D, A)
  type Frame = typeof K
  const DD = Math.hypot(D[0] - move(D0)[0], D[1] - move(D0)[1]) // measured from OSM's corner, not the model's

  /** A shape (counter-clockwise in s, z seen from the street) standing d0 to d1 out of a wall. */
  function block(part: Part, f: Frame, pts: XY[], d0: number, d1: number, back = false, sides = true) {
    const r = ccw(pts)
    for (const t of earcut(r)) {
      poly(part, t.map(([s, z]) => f.P(s, z, d1)), f.N)
      if (back) poly(part, t.map(([s, z]) => f.P(s, z, d0)), [-f.N[0], -f.N[1], 0])
    }
    if (sides) r.forEach((a, i) => {
      const b = r[(i + 1) % r.length], ds = b[0] - a[0], dz = b[1] - a[1]
      if (Math.hypot(ds, dz) > 1e-3) poly(part, [f.P(a[0], a[1], d0), f.P(b[0], b[1], d0), f.P(b[0], b[1], d1), f.P(a[0], a[1], d1)], [f.t[0] * dz, f.t[1] * dz, -ds])
    })
  }
  const box = (part: Part, f: Frame, s0: number, s1: number, z0: number, z1: number, d0: number, d1: number) => block(part, f, [[s0, z0], [s1, z0], [s1, z1], [s0, z1]], d0, d1)
  const flat = (part: Part, f: Frame, pts: XY[], d: number) => { for (const t of earcut(ccw(pts))) poly(part, t.map(([s, z]) => f.P(s, z, d)), f.N) }
  const rect = (s0: number, s1: number, z0: number, z1: number): XY[] => [[s0, z0], [s1, z0], [s1, z1], [s0, z1]]
  const arcPts = (s: number, z: number, rx: number, rz: number, n: number, a0 = 0, a1 = Math.PI): XY[] => Array.from({ length: n + 1 }, (_, i) => { const a = a0 + (a1 - a0) * i / n; return [s + rx * Math.cos(a), z + rz * Math.sin(a)] })
  const disc = (part: Part, f: Frame, s: number, z: number, r: number, d0: number, d1: number, n = 8) => block(part, f, arcPts(s, z, r, r, n, 0, 2 * Math.PI).slice(0, n), d0, d1, true)

  /** A window: sandstone surround, white frame, panes. `d` is the face it sits on; `sides` closes its edges, where it is seen from beside the wall. */
  function window(f: Frame, s: number, w: number, z0: number, z1: number, d = 0, surround = true, sides = false) {
    const h = w / 2, flat = (part: Part, f: Frame, pts: XY[], d1: number) => block(part, f, pts, sides ? d1 - 0.06 : d1, d1, false, sides)
    if (surround) flat(stone, f, rect(s - h - 0.16, s + h + 0.16, z0 - 0.18, z1 + 0.14), d + 0.06)
    block(white, f, rect(s - h, s + h, z0, z1), surround ? d + 0.06 : d, d + 0.12, false, sides)
    const cols = detail && w > 0.8 ? 2 : 1, rows = detail ? 3 : 2, g = detail ? 0.1 : 0.16, e = detail ? 0.1 : 0.12
    const pw = (w - 2 * e - (cols - 1) * g) / cols, ph = (z1 - z0 - 2 * e - (rows - 1) * g) / rows
    for (let i = 0; i < cols; i++) for (let j = 0; j < rows; j++) flat(win, f, rect(s - h + e + i * (pw + g), s - h + e + i * (pw + g) + pw, z0 + e + j * (ph + g), z0 + e + j * (ph + g) + ph), d + 0.18)
  }

  // ----- walls
  wall(brick, A, B, -LIFT, EAVE); wall(brick, D, A, -LIFT, EAVE)
  wall(brick, B, C1, -LIFT, EAVE); wall(brick, N1, D, -LIFT, EAVE)
  wall(brick, C1, C2, -LIFT, EAVE)
  wall(brick, C2, C3, -LIFT, EAVE)
  REAR.forEach((a, i) => wall(brick, a, REAR[(i + 1) % REAR.length], -LIFT, REAR_TOP))
  cap(white, REAR, REAR_TOP)

  // ----- string course, plinth, cornice; they turn the corner and stop at the portals and the Chilehaus
  const PK = 16.3, PD = 1.95 + DD, PW = 2.05                  // portal centres and half width
  const MITRE = Math.tan(Math.acos(K.t[0] * U.t[0] + K.t[1] * U.t[1]) / 2), mitre = (d: number) => d * MITRE // the corner is 98 degrees
  const band = (z0: number, z1: number, d: number, gaps: boolean) => {
    const out = mitre(d)
    for (const [f, s0, s1] of (gaps ? [[K, -out, PK - PW], [K, PK + PW, K.L], [U, PD + PW, U.L + out]] : [[K, -out, K.L], [U, 0, U.L + out]]) as [Frame, number, number][]) {
      const atA = (s: number, d2: number) => (f === K && s < 0 ? -mitre(d2) : f === U && s > U.L ? U.L + mitre(d2) : s)
      const p = (s: number, z: number, d2: number) => f.P(atA(s, d2), z, d2)
      poly(stone, [p(s0, z0, d), p(s1, z0, d), p(s1, z1, d), p(s0, z1, d)], f.N)
      poly(stone, [p(s0, z1, 0), p(s1, z1, 0), p(s1, z1, d), p(s0, z1, d)], [0, 0, 1])
      poly(stone, [p(s0, z0, 0), p(s1, z0, 0), p(s1, z0, d), p(s0, z0, d)], [0, 0, -1])
      if (f === K ? s1 >= K.L : false) poly(stone, [p(s1, z0, 0), p(s1, z0, d), p(s1, z1, d), p(s1, z1, 0)], [f.t[0], f.t[1], 0])
      if (f === U && s0 === 0) poly(stone, [p(s0, z0, 0), p(s0, z0, d), p(s0, z1, d), p(s0, z1, 0)], [-f.t[0], -f.t[1], 0])
    }
  }
  band(5.0, STRING, 0.2, true)
  band(1.2, 1.45, 0.12, true)
  band(16.2, 16.55, 0.22, false)
  band(16.55, EAVE, 0.6, false)
  if (detail) for (const f of [K, U]) {
    const n = Math.round(f.L / 0.62)
    for (let i = 0; i < n; i++) { const s = (i + 0.5) * f.L / n; if (f === K && Math.abs(s - GC) < 1.2) continue; box(stone, f, s - 0.14, s + 0.14, 16.3, 16.5, 0.22, 0.44) }
  }

  // ----- windows of the two fronts
  const KS = [2.29, 4.51, GC, 9.71, 11.92, 15.26, 17.42], US = [PD, 4.65, 6.85, 9.4, 11.7, 14.4, 16.6, 19.2].map((s, i) => (i ? s + DD : s))
  ROWS.forEach(([z0, z1], j) => {
    KS.forEach((s, i) => { if (i < 5 || j > 1) window(K, s, 1.34, z0, z1, i === 2 && j ? 0.14 : 0, i !== 2 || j === 0) })
    US.forEach((s, i) => { if (i || j > 1) window(U, s, 1.2, z0, z1, (i === 3 || i === 4) && (j === 1 || j === 2) ? 0.14 : 0, !((i === 3 || i === 4) && (j === 1 || j === 2))) })
  })
  // the sandstone bays: the gable's axis, and the two middle axes on Depenau
  box(stone, K, GC - 0.95, GC + 0.95, STRING, 16.2, 0, 0.14)
  box(stone, K, GC - 1.05, GC + 1.05, 12.75, 12.95, 0.14, 0.4)
  box(stone, K, GC - 0.75, GC + 0.75, 9.0, 9.75, 0.14, 0.3)
  for (const i of [3, 4]) {
    box(stone, U, US[i] - 0.8, US[i] + 0.8, STRING, 12.5, 0, 0.14)
    block(stone, U, [[US[i] - 0.95, 12.45], [US[i] + 0.95, 12.45], ...arcPts(US[i], 12.75, 0.95, 0.5, detail ? 8 : 5)], 0, 0.4)
    box(stone, U, US[i] - 0.65, US[i] + 0.65, 9.0, 9.6, 0.14, 0.3)
  }

  // ----- brick pilasters with their joints, and the banded ground floor (detail)
  const PIL: [Frame, number, number, number, number][] = [
    [K, 0.02, 0.85, STRING, 16.2], [K, 5.32, 6.02, STRING, 16.2], [K, 8.02, 8.72, STRING, 16.2], [K, 13.15, 14.0, STRING, 16.2], [U, U.L - 0.75, U.L - 0.02, STRING, 16.2],
    [K, 5.32, 6.02, EAVE + 0.1, 27.0], [K, 8.02, 8.72, EAVE + 0.1, 27.0],
  ]
  for (const [f, s0, s1, z0, z1] of PIL) {
    if (!detail) { box(brick, f, s0, s1, z0, z1, 0, 0.12); continue }
    const n = Math.round((z1 - z0) / 0.62), h = (z1 - z0) / n
    for (let i = 0; i < n; i++) box(brick, f, s0, s1, z0 + h * i + 0.05, z0 + h * (i + 1) - 0.05, 0, 0.12)
  }
  if (detail) for (const [f, ss, lo, hi] of [[K, KS.slice(0, 5), 0.02, PK - PW - 0.05], [U, US.slice(1), PD + PW + 0.05, U.L - 0.02]] as [Frame, number[], number, number][]) {
    const half = f === K ? 0.95 : 0.88, edges = [lo, ...ss.flatMap((s) => [s - half, s + half]), hi]
    for (let i = 0; i < edges.length; i += 2) if (edges[i + 1] > edges[i] + 0.1) for (let r = 0; r < 6; r++) box(brick, f, edges[i], edges[i + 1], 1.5 + r * 0.58, 1.5 + r * 0.58 + 0.48, 0, 0.1)
  }

  // ----- the portals
  for (const [f, s, g, two] of [[K, PK, 0.25, true], [U, PD, 0.8, false]] as [Frame, number, number, boolean][]) {
    const w = 0.83, sp = g + 2.45, dep = 0.5, n = detail ? 10 : 6, zt = 5.0
    // the sandstone block with its round opening
    const arch = arcPts(s, sp, w, w, n).reverse()             // left to right
    const face = (p: XY[]) => flat(stone, f, p, dep)
    face(rect(s - 1.85, s - w, -LIFT, zt)); face(rect(s + w, s + 1.85, -LIFT, zt)); face(rect(s - w, s + w, -LIFT, g))
    for (let i = 0; i < n; i++) {
      face([arch[i], arch[i + 1], [arch[i + 1][0], zt], [arch[i][0], zt]])
      poly(stone, [f.P(arch[i][0], arch[i][1], 0.12), f.P(arch[i + 1][0], arch[i + 1][1], 0.12), f.P(arch[i + 1][0], arch[i + 1][1], dep), f.P(arch[i][0], arch[i][1], dep)], [f.t[0] * (s - (arch[i][0] + arch[i + 1][0]) / 2), f.t[1] * (s - (arch[i][0] + arch[i + 1][0]) / 2), sp - 0.2 - arch[i][1]])
    }
    for (const q of [-1, 1]) {
      poly(stone, [f.P(s + q * w, g, 0.12), f.P(s + q * w, sp, 0.12), f.P(s + q * w, sp, dep), f.P(s + q * w, g, dep)], [-q * f.t[0], -q * f.t[1], 0])
      poly(stone, [f.P(s + q * 1.85, -LIFT, 0), f.P(s + q * 1.85, zt, 0), f.P(s + q * 1.85, zt, dep), f.P(s + q * 1.85, -LIFT, dep)], [q * f.t[0], q * f.t[1], 0])
      box(stone, f, s + q * 1.5 - 0.3, s + q * 1.5 + 0.3, -LIFT, zt, dep, dep + 0.2)
    }
    poly(stone, [f.P(s - w, g, 0.12), f.P(s + w, g, 0.12), f.P(s + w, g, dep), f.P(s - w, g, dep)], [0, 0, 1])
    // green doors with white-framed lights, a fanlight over them
    flat(green, f, rect(s - w, s + w, g, sp), 0.12)
    flat(white, f, [[s - w, sp], [s + w, sp], ...arcPts(s, sp, w, w, n).slice(1, -1)], 0.12)
    const fan = arcPts(s, sp + 0.1, w - 0.14, w - 0.2, n)
    flat(win, f, fan, 0.18)
    for (const q of [-1, 1]) { flat(white, f, rect(s + q * 0.4 - 0.25, s + q * 0.4 + 0.25, g + 0.95, g + 2.1), 0.18); flat(win, f, rect(s + q * 0.4 - 0.16, s + q * 0.4 + 0.16, g + 1.04, g + 2.01), 0.24) }
    // entablature, arched in the middle, and its shield
    const top: XY[] = [[s - 2.05, zt], [s + 2.05, zt], [s + 2.05, zt + 0.5], [s + 1.25, zt + 0.5], ...arcPts(s, zt + 0.5, 1.1, 0.75, detail ? 8 : 5), [s - 1.25, zt + 0.5], [s - 2.05, zt + 0.5]]
    block(stone, f, top, 0, 0.85)
    block(stone, f, arcPts(s, two ? zt - 0.35 : zt + 0.05, 0.5, 0.65, 8, 0, 2 * Math.PI).slice(0, 8), dep, dep + 0.3)
    // the window over it in its own surround and broken pediment
    const ww = two ? 0.95 : 0.72
    block(stone, f, [[s - ww - 0.55, zt + 0.5], [s + ww + 0.55, zt + 0.5], [s + ww + 0.28, 7.2], [s + ww + 0.28, 8.75], [s - ww - 0.28, 8.75], [s - ww - 0.28, 7.2]], 0, 0.14)
    block(stone, f, [[s - ww - 0.5, 8.6], [s + ww + 0.5, 8.6], [s + ww + 0.5, 8.8], ...arcPts(s, 8.8, ww * 0.75, 0.6, detail ? 8 : 5), [s - ww - 0.5, 8.8]], 0.14, 0.45)
    if (two) for (const q of [-1, 0, 1]) window(K, s + q * 0.62, q ? 0.44 : 0.62, 6.3, 8.4, 0.14, false)
    else window(U, s, 1.2, 6.3, 8.4, 0.14, false)
    // the two children over the Klingberg door; scrolls on Depenau
    for (const q of [-1, 1]) {
      const c = s + q * 1.65
      if (!two) { if (detail) disc(stone, f, c, zt + 0.85, 0.36, 0.2, 0.8); continue }
      box(stone, f, c - 0.27, c + 0.27, zt + 0.5, zt + 0.95, 0.15, 0.7)
      block(stone, f, [[c - 0.2, zt + 0.95], [c + 0.2, zt + 0.95], [c + 0.28, zt + 1.9], [c - 0.28, zt + 1.9]], 0.25, 0.6, true)
      if (detail) { disc(stone, f, c, zt + 2.12, 0.2, 0.26, 0.6, 6); box(stone, f, c - 0.38, c + 0.38, zt + 1.45, zt + 1.75, 0.3, 0.68) }
    }
  }

  // ----- the great gable: brick, swept sandstone edges, arched cap
  const left = HALF.map(([s, z]) => [GC - s, z] as XY), right = HALF.map(([s, z]) => [GC + s, z] as XY)
  const TH = 0.5
  block(brick, K, [...right, ...[...left].reverse()], -TH, 0, true)
  for (const [side, q] of [[left, -1], [right, 1]] as [XY[], number][]) for (let i = 0; i < side.length - 1; i++) {
    // a coping along the edge: front, outer side, inner lip
    const [p, r] = [side[i], side[i + 1]]
    if (p[1] > 25.4 - 0.01) continue
    const nrm = (k: number): XY => { // the inward mitre at a point, level where the edge is upright
      const a = side[Math.max(0, k - 1)], b = side[Math.min(side.length - 1, k + 1)], L = Math.hypot(b[0] - a[0], b[1] - a[1])
      return [-q * (b[1] - a[1]) / L * 0.42, q * (b[0] - a[0]) / L * 0.42]
    }
    const n0 = nrm(i), n1 = nrm(i + 1), pi: XY = [p[0] + n0[0], Math.max(EAVE, p[1] + n0[1])], ri: XY = [r[0] + n1[0], Math.max(EAVE, r[1] + n1[1])], O = 0.07
    const po: XY = [p[0] - n0[0] * O / 0.42, p[1] - n0[1] * O / 0.42], ro: XY = [r[0] - n1[0] * O / 0.42, r[1] - n1[1] * O / 0.42], d = 0.22
    poly(stone, [K.P(...po, d), K.P(...ro, d), K.P(...ri, d), K.P(...pi, d)], K.N)
    const out: V3 = [K.t[0] * -n0[0] - K.t[0] * n1[0], K.t[1] * -n0[0] - K.t[1] * n1[0], -n0[1] - n1[1]]
    if (i === 0) poly(stone, [K.P(...po, d), K.P(...pi, d), K.P(...pi, -TH - 0.07), K.P(...po, -TH - 0.07)], [0, 0, -1]) // its foot
    poly(stone, [K.P(...po, d), K.P(...ro, d), K.P(...ro, -TH - 0.07), K.P(...po, -TH - 0.07)], out)
    poly(stone, [K.P(...pi, d), K.P(...ri, d), K.P(...ri, 0), K.P(...pi, 0)], [-out[0], -out[1], -out[2]])
    poly(stone, [K.P(...po, -TH - 0.07), K.P(...ro, -TH - 0.07), K.P(...ri, -TH - 0.07), K.P(...pi, -TH - 0.07)], [-K.N[0], -K.N[1], 0])
  }
  for (const q of [-1, 1]) {
    disc(stone, K, GC + q * 6.35, 17.85, 0.72, 0, 0.34, detail ? 12 : 8)
    disc(stone, K, GC + q * 2.98, 25.55, 0.42, -0.3, 0.3, 8)
    if (detail) { disc(stone, K, GC + q * 6.35, 17.85, 0.4, 0.34, 0.46, 8); disc(stone, K, GC + q * 6.1, 21.45, 0.33, 0, 0.32, 8) }
  }
  const swell = (h: number, z: number, t: number, w: number, d: number, b: number) => { // a moulding that steps up and arches over the middle
    const n = detail ? 8 : 4, mid = (o: number) => arcPts(GC, z + 0.22 + o, w * 0.62, h, n)
    const lower = mid(0), upper = mid(t)
    block(stone, K, rect(GC - w, GC - w * 0.62, z, z + t), b, d, true); block(stone, K, rect(GC + w * 0.62, GC + w, z, z + t), b, d, true)
    for (let i = 0; i < n; i++) block(stone, K, [lower[i], lower[i + 1], upper[i + 1], upper[i]], b, d + 0.06, true)
  }
  block(brick, K, [[GC - 1.95, 27.5], [GC + 1.95, 27.5], ...arcPts(GC, 27.85, 1.95, 0.5, 8)], -TH, 0, true)
  swell(0.3, 26.35, 0.28, 3.15, 0.22, 0)
  swell(0.5, 27.55, 0.5, 3.3, 0.42, -TH - 0.25)
  // the vase
  {
    const ring = (r: number, z: number): V3[] => Array.from({ length: 8 }, (_, i) => { const a = i * Math.PI / 4, c = K.P(GC, z, -0.1); return [c[0] + r * Math.cos(a), c[1] + r * Math.sin(a), z] })
    const prof: [number, number][] = [[0.42, 28.6], [0.3, 28.85], [0.55, 29.15], [0.34, 29.45], [0.62, 29.95], [0.3, 30.05], [0.22, 30.4]]
    const rs = prof.map(([r, z]) => ring(r, z)); stone.loft(rs); stone.cap(rs[rs.length - 1], true)
  }
  // attic windows, the hood over the middle one, balcony, oval
  for (const s of [2.27, 4.46, 9.74, 11.9]) window(K, s, 1.0, 17.4, 18.95)
  box(stone, K, GC - 0.75, GC + 0.75, 18.2, 19.3, 0, 0.14)
  window(K, GC, 0.85, 17.95, 18.95, 0.14, false)
  block(stone, K, [[GC - 0.9, 19.3], [GC + 0.9, 19.3], ...arcPts(GC, 19.45, 0.85, 0.5, 6)], 0, 0.4)
  window(K, GC, 0.95, 21.0, 22.5)
  box(stone, K, GC - 1.15, GC + 1.15, 20.75, 20.95, 0, 0.95)
  for (const q of [-1, 1]) block(stone, K, rect(GC + q * 0.75 - 0.13, GC + q * 0.75 + 0.13, 20.2, 20.75), 0, 0.6)
  {
    const r0 = 20.95, r1 = 21.85, bal: XY[] = [[-1.08, 0.06], [-1.08, 0.9], [1.08, 0.9], [1.08, 0.06]]
    for (let i = 0; i < 3; i++) {
      const [p, r] = [bal[i], bal[i + 1]], L = Math.hypot(r[0] - p[0], r[1] - p[1]), n = detail ? Math.round(L / 0.22) : 1
      const put = (u: number, v: number, z0: number, z1: number) => { const a = K.P(GC + p[0] + (r[0] - p[0]) * u, z0, p[1] + (r[1] - p[1]) * u), b = K.P(GC + p[0] + (r[0] - p[0]) * v, z0, p[1] + (r[1] - p[1]) * v); const q: V3[] = [a, b, [b[0], b[1], z1], [a[0], a[1], z1]]; poly(roof, q, K.N); poly(roof, q, [-K.N[0], -K.N[1], 0]) }
      if (!detail) { put(0, 1, r0, r1); continue }
      put(0, 1, r1 - 0.12, r1)
      for (let k = 0; k < n; k++) put((k + 0.3) / n, (k + 0.7) / n, r0, r1 - 0.12)
    }
  }
  block(stone, K, [[GC, 24.1], [GC + 0.5, 24.5], [GC + 0.85, 25.3], [GC + 0.6, 26.0], [GC, 26.3], [GC - 0.6, 26.0], [GC - 0.85, 25.3], [GC - 0.5, 24.5]], 0, 0.28)
  flat(win, K, arcPts(GC, 25.25, 0.36, 0.55, 8, 0, 2 * Math.PI).slice(0, 8), 0.34)
  // the cornice breaks up round the city arms
  {
    const n = detail ? 8 : 5, o = arcPts(GC, 16.85, 1.75, 1.15, n), i2 = arcPts(GC, 16.6, 1.35, 0.85, n)
    for (let i = 0; i < n; i++) block(stone, K, [i2[i], o[i], o[i + 1], i2[i + 1]], 0, 0.7)
    block(stone, K, [[GC, 15.85], [GC + 0.45, 16.2], [GC + 0.6, 17.1], [GC + 0.35, 17.85], [GC - 0.35, 17.85], [GC - 0.6, 17.1], [GC - 0.45, 16.2]], 0.14, 0.95)
  }

  // ----- the main roofs
  const tri = (a: V3, b: V3, c: V3, out: V3) => poly(roof, [a, b, c], out), up: V3 = [0, 0, 1]
  const e0 = TH * 0.9, gEnd = 8.6, r1 = 5.2, r2 = 8.6, s3 = 14.1, yS = 9.6, yZ = 18.4
  const eN = (s: number) => eAt(s, PN1)
  // behind the gable: two steep slopes and a flat between them
  poly(roof, [at(0, e0, EAVE), at(r1, e0, RIDGE), at(r1, gEnd, RIDGE), at(0, gEnd, EAVE)], up)
  poly(roof, [at(r1, e0, RIDGE), at(r2, e0, RIDGE), at(r2, gEnd, RIDGE), at(r1, gEnd, RIDGE)], up)
  poly(roof, [at(r2, e0, RIDGE), at(s3, e0, EAVE), at(s3, gEnd, EAVE), at(r2, gEnd, RIDGE)], up)
  poly(roof, [at(0, gEnd, EAVE), at(s3, gEnd, EAVE), at(r2, gEnd, RIDGE), at(r1, gEnd, RIDGE)], TE.concat(0) as V3)
  // the Depenau wing, running into the Chilehaus
  poly(roof, [at(0, gEnd, EAVE), at(r1, gEnd, RIDGE), at(r1, eN(r1), RIDGE), at(0, eN(0), EAVE)], up)
  poly(roof, [at(r1, gEnd, RIDGE), at(yS, gEnd, yZ), at(yS, eN(yS), yZ), at(r1, eN(r1), RIDGE)], up)
  poly(roof, [at(0, eN(0), EAVE), at(yS, eN(yS), EAVE), at(yS, eN(yS), yZ), at(r1, eN(r1), RIDGE)], TE.concat(0) as V3)
  poly(brick, [at(yS, gEnd, EAVE), at(yS, eN(yS), EAVE), at(yS, eN(yS), yZ), at(yS, gEnd, yZ)], TS.concat(0) as V3)
  poly(brick, [at(9, gEnd, EAVE), at(yS, gEnd, EAVE), at(yS, eN(yS), EAVE), at(9, eN(9), EAVE)], [0, 0, -1]) // it stands 0.1 m out over the yard wall
  // the Klingberg wing, likewise
  const eY = (s: number) => eAt(s, YARD), rE = 5.3, zM = RIDGE - 0.35, sP = (e: number) => sAt(e, PS)
  const sR = sP(rE), sF = sP(0), c1: V3 = [C1[0], C1[1], EAVE]
  poly(roof, [at(r2, 0, EAVE), at(sF, 0, EAVE), at(sR, rE, zM), at(r2, rE, zM)], up)
  tri(at(r2, rE, zM), at(sR, rE, zM), c1, up); tri(at(r2, rE, zM), c1, at(r2, eY(r2), EAVE), up)
  tri(c1, [C2[0], C2[1], EAVE], at(r2, eY(r2), EAVE), up) // the yard wall stands up to 3 cm out of the roof's edge: closed
  poly(roof, [at(sF, 0, EAVE), c1, at(sR, rE, zM)], [TS[0], TS[1], 0])
  poly(roof, [at(r2, 0, EAVE), at(r2, eY(r2), EAVE), at(r2, rE, zM)], [-TS[0], -TS[1], 0])
  cap(roof, ccw([xy(8.2, e0), xy(s3, e0), xy(s3, gEnd + 0.02), C2, xy(8.2, gEnd)]), EAVE + 0.01)

  // ----- the railed box with the siren on the flat
  const prism = (part: Part, s0: number, s1: number, e1: number, e2: number, z0: number, z1: number) => {
    const r = ccw([xy(s0, e1), xy(s1, e1), xy(s1, e2), xy(s0, e2)])
    r.forEach((a, i) => wall(part, a, r[(i + 1) % 4], z0, z1)); cap(part, r, z1)
  }
  prism(roof, 5.5, 8.3, 5.2, 8.3, RIDGE, 27.2)
  prism(roof, 5.3, 8.5, 5.0, 8.5, 27.2, 28.0)
  cap(roof, ccw([xy(5.3, 5.0), xy(8.5, 5.0), xy(8.5, 8.5), xy(5.3, 8.5)]), 27.2, false) // it stands out all round
  if (detail) {
    prism(roof, 5.75, 5.87, 7.6, 7.72, 28.0, 29.6)
    const c = at(5.81, 7.66, 0), ring = (r: number, z: number): V3[] => Array.from({ length: 8 }, (_, i) => [c[0] + r * Math.cos(i * Math.PI / 4), c[1] + r * Math.sin(i * Math.PI / 4), z])
    roof.loft([ring(0.1, 29.4), ring(0.62, 29.6), ring(0.62, 29.75), ring(0.1, 29.95)]); roof.cap(ring(0.1, 29.95), true)
  }

  // ----- dormers: an arched front, cheeks and a lid running back into the slope
  const slope = (f: Frame) => (f === K ? rE / (zM - EAVE) : r1 / (RIDGE - EAVE)) * 0.99
  function dormer(f: Frame, s: number) {
    const w = 0.72, z0 = EAVE, z1 = 18.75, d = -0.35, back = (z: number) => -(z - EAVE) * slope(f) - 0.3
    const face: XY[] = [[s - w, z0], [s + w, z0], [s + w, z1], ...(detail ? arcPts(s, z1, w, 0.3, 6).slice(1, -1) : [[s, z1 + 0.3] as XY]), [s - w, z1]]
    flat(roof, f, face, d)
    face.forEach((a, i) => { if (!i) return; const b = face[(i + 1) % face.length], ds = b[0] - a[0], dz = b[1] - a[1]
      poly(roof, [f.P(a[0], a[1], d), f.P(b[0], b[1], d), f.P(b[0], b[1], back(b[1])), f.P(a[0], a[1], back(a[1]))], [f.t[0] * dz, f.t[1] * dz, -ds]) })
    window(f, s, 0.92, 17.25, 18.65, d, false, true)
  }
  for (const s of [15.25, 17.35]) dormer(K, s)
  for (const i of [0, 3, 4, 7]) dormer(U, US[i] + (i === 7 ? 0.2 : 0))

  // ----- the two street gables on Depenau
  for (const [i, j] of [[1, 2], [5, 6]]) {
    const s = (US[i] + US[j]) / 2, h = 2.5, zE = 20.0, zA = 22.5
    block(brick, U, [[s - h + 0.25, EAVE], [s + h - 0.25, EAVE], [s + h - 0.25, zE], [s, zA - 0.2], [s - h + 0.25, zE]], -0.45, 0, false)
    for (const k of [i, j]) window(U, US[k], 1.0, 17.35, 18.75, 0, true, true)
    box(stone, U, s - h, s + h, 19.6, zE - 0.05, 0, 0.2)
    for (const q of [-1, 1]) block(stone, U, [[s + q * (h + 0.1), zE - 0.15], [s + q * (h - 0.35), zE - 0.15], [s, zA - 0.35], [s, zA]], -0.3, 0.3, true)
    flat(win, U, arcPts(s, 20.35, 0.5, 0.5, 8), 0.06)
    if (detail) for (const q of [-1, 1]) { block(stone, U, [[s + q * 2.15, EAVE - 0.05], [s + q * 2.75, EAVE - 0.05], [s + q * 2.7, 17.8], [s + q * 2.45, 18.4], [s + q * 2.6, 19.2], [s + q * 2.45, 19.6], [s + q * 2.15, 19.6]], -0.4, 0.16, true) }
    // its roof, level, dying into the slope; brick cheeks
    const bk = (z: number) => -(z - EAVE) * slope(U) - 0.3
    for (const q of [-1, 1]) {
      const a = s + q * (h + 0.1)
      poly(roof, [U.P(a, zE - 0.15, -0.3), U.P(s, zA, -0.3), U.P(s, zA + 0.02, -0.3), U.P(a, zE - 0.1, -0.3)], U.N) // it begins behind the sandstone and stands a little over it
      poly(roof, [U.P(a, zE - 0.1, -0.3), U.P(s, zA + 0.02, -0.3), U.P(s, zA + 0.02, bk(zA)), U.P(a, zE - 0.1, bk(zE))], [U.t[0] * q, U.t[1] * q, 1])
      const c = s + q * (h - 0.25)
      poly(roof, [U.P(c, EAVE, -0.45), U.P(c, zE, -0.45), U.P(c, zE, bk(zE)), U.P(c, EAVE, -0.45)], [U.t[0] * q, U.t[1] * q, 0])
      poly(roof, [U.P(c, zE - 0.1, -0.3), U.P(a, zE - 0.1, -0.3), U.P(a, zE - 0.1, bk(zE)), U.P(c, zE - 0.1, bk(zE))], [0, 0, -1])
    }
  }

  // ----- yard windows (inferred), three storeys
  const yard: [XY, XY, number][] = [[C1, C2, 15.6], ...REAR.map((a, i) => [a, REAR[(i + 1) % REAR.length], 19.0] as [XY, XY, number])]
  for (const [a, b, zt] of yard) {
    const f = along(a, b); if (f.L < 2.8) continue
    const m: XY = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2], x = m[0] + ORIGIN[0], y = m[1] + ORIGIN[1]
    if (!(a === C1) && (x < -70.5 || y > 12.5)) continue        // inside the house or against the Chilehaus
    const n = Math.floor(f.L / 2.5), end = a === C1 ? 1.2 : 0
    for (let i = 0; i < n; i++) for (const z of [6.3, 9.95, 13.6]) { const s = end + (i + 0.5) * (f.L - end) / n; if (z + 2 < zt) window(f, s, 1.1, z, z + 2, 0, false) }
  }

  const parts = { brick, stone, white, win, roof, green }
  for (const p of Object.values(parts)) for (let i = 1; i < p.pos.length; i += 3) p.pos[i] += LIFT
  return parts
}

if (import.meta.main) {
  for (const detail of [false, true]) {
    const m = build(detail)
    const parts: { part: Part; material: MaterialSpec }[] = [
      { part: m.brick, material: finish('klingberg-brick', 0xbd6d50, 0.9) },
      { part: m.stone, material: finish('klingberg-sandstone', 0xcbb898) },
      { part: m.white, material: { ...PALETTE.trim, color: 0xf1ece2 } },
      { part: m.win, material: PALETTE.window },
      { part: m.roof, material: { ...PALETTE.roof, color: 0x645d5c } },
      { part: m.green, material: finish('klingberg-door', 0x2f6f5c) },
    ]
    const name = 'hamburg-polizeiwache-klingberg' + (detail ? '.detail' : '')
    const glb = writeGlb('hamburg-polizeiwache-klingberg', parts)
    await Bun.write(new URL(`../models/${name}.glb`, import.meta.url), glb)
    console.log(`${name} ${parts.reduce((s, p) => s + p.part.triangles, 0)} triangles, ${glb.length} bytes`, parts.map((p) => `${p.material.name}:${p.part.triangles}`).join(' '))
  }
}
