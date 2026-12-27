/**
 * Olympisch Stadion, Amsterdam: Jan Wils's stadium for the 1928 Games, as it
 * stands since the restoration of 1996-2000, with the Marathon Tower.
 * Wikidata Q503319; OSM relation/898908, tower way/98662844.
 *
 * Frame: metres, x along the short axis (east stand and tower at +x), y along
 * the long one, turned 13.1 degrees west of north by the catalog bearing. The
 * building itself stands 0.6 degrees off that frame, which `sk` carries.
 * y = 0 is the paving outside, NAP +0.85 m.
 *
 * Measured from AHN (0.5 m surface model, PDOK) and the 8 cm aerials of 2023
 * and 2025 (Beeldmateriaal Nederland, PDOK, CC BY 4.0): the outline of the
 * ring in six stretches, whose ends stand 1-3 m forward of the sides with a
 * step at each mast; coping 13.2 m round the ends, 11.9 m round the sides;
 * terraces 4.3 to 11.9 m, 22 rows, 16 stairwells; west roof 18.05 m, east
 * roof 13.0 m with its solar panels; scoreboard block 19.85 m; four masts of
 * 40 m; tower 45.1 m.
 *
 * Photos (Wikimedia Commons, all after the restoration):
 *   ov05, ov150, ov151, cafe, ingang: RCE 20409334 (Serge Technau, 2005) and
 *     20320150-20320155 (Gerard Dukker, 2000), CC BY-SA 4.0: ring, gates,
 *     masts, south cafe, scoreboard block
 *   osams (Arch, 2008, public domain): south-east side
 *   west08, entr, front1 (CC BY-SA 3.0), gracht, zijde (CC BY-SA 2.5), Vincent
 *     Steenberg, 2007-2008: west front, corner loggia, a gate
 *   oranges (24oranges.nl, 2008-04-13, CC BY-SA 2.0): the Marathon entrance,
 *     its rings and "CITIUS-ALTIUS-FORTIUS"
 *   mt18 (Ceescamel, 2018-10-05), mtnn (Matthias Nonnenmacher, 2018-10-03),
 *     CC BY-SA 4.0: the tower, its rings
 *   glas19, g403, g466 (Daniel from Glasgow, 2019-03-10, CC BY 2.0), and the
 *     2016 European Championships interiors (CC BY-SA 2.0): stands, terraces
 *   achter19 (Milliped, 2019-11-06, CC BY-SA 4.0): the west front at night
 *
 * Estimated: the middle of the north end, the glazing under the terraces,
 * window positions between the gates that trees or cars hide, truss members
 * grouped to about half their number, aisles in the stands. The tower's
 * balcony plates are simplified. Six materials: the yellow ring is
 * pale stone and the green one dark. Left out: flags, advertising, field and
 * track, planters, lamps, the statues' figures (plain blocks stand for them).
 *
 * The Marathon Tower stands free, 10-12 m of paving from the east front. It
 * has been in this model from the start; that is unchanged here.
 *
 * Night: `window` glows; the tower's head takes floodlight.
 */
import { Part, writeGlb, type V3 } from './mesh'
import { PALETTE, finish, type Swatch, FLOODLIGHT, materialLimit } from './palette'
import { Pen, strokes, type Pt } from './lettering'

const ID = 'amsterdam-olympic-stadium'
const rad = (d: number) => (d * Math.PI) / 180
const mix = (a: number, b: number, t: number) => a + (b - a) * t
type P2 = [number, number]

// ── Small kit ───────────────────────────────────────────────────────────
const cross = (a: V3, b: V3): V3 => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]]
const sub = (a: V3, b: V3): V3 => [a[0] - b[0], a[1] - b[1], a[2] - b[2]]
const dot = (a: V3, b: V3) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2]
const unit = (a: V3): V3 => { const l = Math.hypot(...a) || 1; return [a[0] / l, a[1] / l, a[2] / l] }
const v3 = (p: P2, z: number): V3 => [p[0], p[1], z]
/** A triangle turned to face `want`; nothing when it has no area. */
function tri(part: Part, a: V3, b: V3, c: V3, want: V3) {
  const n = cross(sub(b, a), sub(c, a))
  if (Math.hypot(...n) < 1e-4) return
  if (dot(n, want) >= 0) part.tri(a, b, c); else part.tri(a, c, b)
}
function face(part: Part, a: V3, b: V3, c: V3, d: V3, want: V3) { tri(part, a, b, c, want); tri(part, a, c, d, want) }
/** A plan frame: an origin, a unit direction along (t) and one outwards (n). */
type Frame = { o: P2; t: P2; n: P2 }
const frame = (o: P2, t: P2): Frame => { const l = Math.hypot(...t); const d: P2 = [t[0] / l, t[1] / l]; return { o, t: d, n: [d[1], -d[0]] } }
const pt = (f: Frame, u: number, w: number, z: number): V3 => [f.o[0] + f.t[0] * u + f.n[0] * w, f.o[1] + f.t[1] * u + f.n[1] * w, z]
/** A quad with a normal at each corner, so neighbours share corners. The winding follows the normals. */
function soft(part: Part, p: V3[], n: V3[]) {
  for (const t of [[0, 1, 2], [0, 2, 3]]) if (Math.hypot(...cross(sub(p[t[1]], p[t[0]]), sub(p[t[2]], p[t[0]]))) > 1e-5) part.tri(p[t[0]], p[t[1]], p[t[2]], undefined, undefined, undefined, t.map((k) => n[k]))
}
/** A box in a frame: along u, outwards w, up z. `skip` leaves out faces: b back, f front, l r ends, t top, d under; s shares the corners' normals, for thin things. */
function box(part: Part, f: Frame, u0: number, u1: number, w0: number, w1: number, z0: number, z1: number, skip = '') {
  const p = (i: number, j: number, k: number) => pt(f, i ? u1 : u0, j ? w1 : w0, k ? z1 : z0), n: V3 = [f.n[0], f.n[1], 0], t: V3 = [f.t[0], f.t[1], 0]
  const neg = (a: V3): V3 => [-a[0], -a[1], -a[2]]
  if (skip.includes('s')) {
    const N = (i: number, j: number, k: number): V3 => { const a = i ? 1 : -1, b = j ? 1 : -1; return unit([t[0] * a + n[0] * b, t[1] * a + n[1] * b, skip.includes('h') ? (k ? 5 : -0.2) : k ? 1 : -1]) }
    const F: [string, number[][]][] = [['f', [[0, 1, 0], [1, 1, 0], [1, 1, 1], [0, 1, 1]]], ['b', [[1, 0, 0], [0, 0, 0], [0, 0, 1], [1, 0, 1]]], ['l', [[0, 0, 0], [0, 1, 0], [0, 1, 1], [0, 0, 1]]], ['r', [[1, 1, 0], [1, 0, 0], [1, 0, 1], [1, 1, 1]]], ['t', [[0, 0, 1], [1, 0, 1], [1, 1, 1], [0, 1, 1]]], ['d', [[0, 0, 0], [1, 0, 0], [1, 1, 0], [0, 1, 0]]]]
    for (const [k, c] of F) if (!skip.includes(k)) soft(part, c.map(([a, b, d]) => p(a, b, d)), c.map(([a, b, d]) => N(a, b, d)))
    return
  }
  if (!skip.includes('f')) face(part, p(0, 1, 0), p(1, 1, 0), p(1, 1, 1), p(0, 1, 1), n)
  if (!skip.includes('b')) face(part, p(0, 0, 0), p(1, 0, 0), p(1, 0, 1), p(0, 0, 1), neg(n))
  if (!skip.includes('l')) face(part, p(0, 0, 0), p(0, 1, 0), p(0, 1, 1), p(0, 0, 1), neg(t))
  if (!skip.includes('r')) face(part, p(1, 0, 0), p(1, 1, 0), p(1, 1, 1), p(1, 0, 1), t)
  if (!skip.includes('t')) face(part, p(0, 0, 1), p(1, 0, 1), p(1, 1, 1), p(0, 1, 1), [0, 0, 1])
  if (!skip.includes('d')) face(part, p(0, 0, 0), p(1, 0, 0), p(1, 1, 0), p(0, 1, 0), [0, 0, -1])
}
/** A closed square bar between two points; its corners share normals. `ends` false where both run into something solid. */
function bar(part: Part, a: V3, b: V3, w: number, h = w, up: V3 = [0, 0, 1], ends = true) {
  const d = unit(sub(b, a)), s = unit(cross(d, Math.abs(dot(d, up)) > 0.98 ? [1, 0, 0] : up)), u = cross(s, d)
  const at = (p: V3, i: number, j: number): V3 => [0, 1, 2].map((k) => p[k] + (s[k] * i * w) / 2 + (u[k] * j * h) / 2) as V3
  const N = (i: number, j: number, e: number): V3 => unit([0, 1, 2].map((k) => s[k] * i + u[k] * j + d[k] * e * 0.4) as V3)
  const c = [[-1, -1], [1, -1], [1, 1], [-1, 1]]
  for (let k = 0; k < 4; k++) { const [i, j] = c[k], [m, n] = c[(k + 1) % 4]; soft(part, [at(a, i, j), at(b, i, j), at(b, m, n), at(a, m, n)], [N(i, j, -1), N(i, j, 1), N(m, n, 1), N(m, n, -1)]) }
  if (ends) for (const [p, e] of [[a, -1], [b, 1]] as [V3, number][]) soft(part, c.map(([i, j]) => at(p, i, j)), c.map(([i, j]) => N(i, j, e)))
}
/** A turned solid. */
function lathe(part: Part, c: P2, prof: [number, number][], n: number) {
  for (let i = 0; i < n; i++) {
    const a = (2 * Math.PI * i) / n, b = (2 * Math.PI * (i + 1)) / n, m = (a + b) / 2
    for (let k = 0; k + 1 < prof.length; k++) {
      const [r0, z0] = prof[k], [r1, z1] = prof[k + 1], q = (r: number, t: number, z: number): V3 => [c[0] + r * Math.cos(t), c[1] + r * Math.sin(t), z]
      const nr = z1 - z0, nz = r0 - r1
      face(part, q(r0, a, z0), q(r0, b, z0), q(r1, b, z1), q(r1, a, z1), [Math.cos(m) * nr, Math.sin(m) * nr, nz])
    }
  }
}
// ── The measured plan (AHN, polar about C, angles in degrees) ───────────
const C: P2 = [1.5, 0.5]
const poly = (p: number[], m: number) => (a: number) => { const x = (a - m) / 30; return p.reduce((s, c) => s * x + c, 0) }
/** The outer wall, in six stretches; the two ends stand forward of the sides, with a step at each mast. */
const NEND = poly([-1.58, 0.25, -8.5, -1.07, 120.16], 88.75), SEND = poly([1.8, 0.91, -11.23, 0.39, 121.84], 270)
const NE = poly([-1.29, 20.29, 102.37], 46.75), NW = poly([-1.03, -20.97, 99.06], 132), SW = poly([2.57, 21.81, 100.41], 228), SE = poly([-5.49, -21.61, 102.18], 313)
const NIN = poly([0, 0.94, 0.25, -11.37, -2.01, 101.3], 89.75), SIN = poly([-0.02, 1.04, 0, -12.19, 0.91, 102.84], 270.25)
/** Coping: 13.2 m round the ends, 11.9 m round the sides. */
const HIGH = 13.2, LOW = 11.9
type Stretch = { a0: number; a1: number; r: (a: number) => number; inn: (a: number) => number; top: number; end: boolean }
const NEND_A: P2 = [59.4, 117.7], SEND_A: P2 = [241.9, 298.5]
const STRETCH: Stretch[] = [
  { a0: 30.8, a1: NEND_A[0], r: NE, inn: NIN, top: LOW, end: false }, { a0: NEND_A[0], a1: NEND_A[1], r: NEND, inn: NIN, top: HIGH, end: true },
  { a0: NEND_A[1], a1: 143.4, r: NW, inn: NIN, top: LOW, end: false }, { a0: 216, a1: SEND_A[0], r: SW, inn: SIN, top: LOW, end: false },
  { a0: SEND_A[0], a1: SEND_A[1], r: SEND, inn: SIN, top: HIGH, end: true }, { a0: SEND_A[1], a1: 327.2, r: SE, inn: SIN, top: LOW, end: false },
]
const polar = (a: number, r: number): P2 => [C[0] + r * Math.cos(rad(a)), C[1] + r * Math.sin(rad(a))]
/** The front row's height: 4.3 m round the ends, down to 2.6 m beside the stands. */
const frontZ = (a: number) => { const d = Math.abs(a - (a < 180 ? 90 : 270)); return d < 30 ? 4.3 : 4.3 - ((d - 30) / 20) * 1.75 }
const RISE = 0.43
/** The gates, two in each end and one in each side. */
const GATES = [45, 75, 105, 135, 225, 255, 285, 315]
/** The stairwells in the terraces (aerial, AHN): angle and distance from C. */
const WELLS: P2[] = [[136.9, 87.5], [122.8, 97.5], [109.4, 106.4], [96.1, 112], [81.1, 113], [68, 108.6], [54.2, 99.2], [40.5, 90], [222.7, 87.6], [236.2, 98], [250, 108.6], [262.6, 113], [277.6, 113], [290.3, 109.3], [303.9, 100.7], [317.2, 90.6]]
const MASTS: P2[] = [[59.6, 93.8], [-50.9, 95.4], [-52.5, -95.2], [57, -96.7]]
/** The stands stand 0.6 degrees off the frame: x moves 1.05 cm per metre of y. */
const SKEW = 0.0105
const sk = (x: number, y: number): P2 => [x + SKEW * y, y]
const angleOf = (p: P2) => ((Math.atan2(p[1] - C[1], p[0] - C[0]) * 180) / Math.PI + 360) % 360
const TOWER: P2 = [96, 10]

export function build(detail: boolean) {
  const brick = new Part(), stone = new Part(), glass = new Part(), lamp = new Part(), dark = new Part(), red = new Part(), blue = new Part()

  // ── Openings on walls ─────────────────────────────────────────────────
  /** A red-framed window standing out of the brick, its glass set back in the frame. */
  const window = (f: Frame, u: number, w: number, z0: number, z1: number, lights = 2, frameOut = 0.16) => {
    if (!detail) { box(glass, f, u - w / 2, u + w / 2, -0.6, 0.08, z0, z1, 'b'); return } // closed at the sides: a wide one stands off the curve at its ends
    const b = 0.12, n: V3 = [f.n[0], f.n[1], 0], t: V3 = [f.t[0], f.t[1], 0]
    const q = (i: number, w1: number, k: number): V3 => { const c = [[u - w / 2 + k, z0 + k], [u + w / 2 - k, z0 + k], [u + w / 2 - k, z1 - k], [u - w / 2 + k, z1 - k]][i % 4]; return pt(f, c[0], w1, c[1]) }
    const dirs: V3[] = [[0, 0, -1], t, [0, 0, 1], [-t[0], -t[1], 0]]
    // one closed ring; its corners share a normal, which halves its size
    const nm = (i: number, out: number): V3 => { const a = dirs[(i + 3) % 4], d = dirs[i % 4]; return unit([n[0] * 1.6 + (a[0] + d[0]) * out, n[1] * 1.6 + (a[1] + d[1]) * out, n[2] + (a[2] + d[2]) * out]) }
    for (let i = 0; i < 4; i++) {
      const O = nm(i, 1), P = nm(i + 1, 1), I = nm(i, -1), J = nm(i + 1, -1), k = i + 1
      soft(red, [q(i, frameOut, 0), q(k, frameOut, 0), q(k, frameOut, b), q(i, frameOut, b)], [O, P, J, I])
      soft(red, [q(i, -0.05, 0), q(k, -0.05, 0), q(k, frameOut, 0), q(i, frameOut, 0)], [O, P, P, O])
      soft(red, [q(i, 0.06, b), q(k, 0.06, b), q(k, frameOut, b), q(i, frameOut, b)], [I, J, J, I])
    }
    for (let k = 1; k < lights; k++) { const c = u - w / 2 + (w * k) / lights; box(red, f, c - 0.05, c + 0.05, 0.05, frameOut, z0 + b, z1 - b, 'btds') }
    face(glass, q(0, 0.07, b), q(1, 0.07, b), q(2, 0.07, b), q(3, 0.07, b), n)
  }
  /** A red door: a solid leaf below, glass above. */
  const door = (f: Frame, u: number, w: number, z1 = 2.6) => {
    if (!detail) { window(f, u, w, 0, z1); return }
    window(f, u, w, 1.05, z1, 1); box(red, f, u - w / 2, u + w / 2, -0.05, 0.16, 0, 1.05, 'bdt')
  }

  // ── The ring wall ─────────────────────────────────────────────────────
  type Node = { a: number; p: P2; tag: string }
  const wallPoints: { s: Stretch; nodes: Node[] }[] = STRETCH.map((s) => {
    const n = Math.ceil((s.a1 - s.a0) / (detail ? 3 : 6)), cuts: number[] = []
    // angles at which a gate's parts begin and end: ±3.9 m the gate, ±11 m its wings
    const gates = GATES.filter((g) => g > s.a0 && g < s.a1), deg = (m: number, g: number) => (m / s.r(g)) * (180 / Math.PI)
    if (detail) for (const g of gates) for (const m of [-11, -7.4, -3.9, 0, 3.9, 7.4, 11]) cuts.push(g + deg(m, g))
    else for (const g of gates) for (const m of [-3.9, 3.9]) cuts.push(g + deg(m, g))
    const near = (a: number) => cuts.some((c) => Math.abs(c - a) < (detail ? 1.3 : 1.6))
    const as = [s.a0, ...Array.from({ length: n - 1 }, (_, i) => s.a0 + ((i + 1) * (s.a1 - s.a0)) / n).filter((a) => !near(a)), ...cuts, s.a1].sort((x, y) => x - y)
    const tag = (a: number) => { for (const g of gates) { const m = Math.abs(((a - g) / 180) * Math.PI * s.r(g)); if (m < 3.9) return 'gate'; if (detail && m < 11) return 'wing' } return '' }
    return { s, nodes: as.map((a, i) => ({ a, p: polar(a, s.r(a)), tag: i + 1 < as.length ? tag((a + as[i + 1]) / 2) : '' })) }
  })
  const WALL = 0.7 // the parapet's thickness
  const inner = (s: Stretch, a: number, d = WALL) => polar(a, s.r(a) - d)
  /** The point on the wall's drawn face at an angle, with the frame of its facet. */
  const onWall = (g: number, m: number): Frame => {
    const { s, nodes } = wallPoints.find(({ s }) => g > s.a0 && g < s.a1)!, a = g + (m / s.r(g)) * (180 / Math.PI)
    let i = 0; while (i < nodes.length - 2 && nodes[i + 1].a < a) i++
    const A = nodes[i].p, B = nodes[i + 1].p, d: P2 = [Math.cos(rad(a)), Math.sin(rad(a))], e: P2 = [B[0] - A[0], B[1] - A[1]]
    const k = ((A[0] - C[0]) * e[1] - (A[1] - C[1]) * e[0]) / (d[0] * e[1] - d[1] * e[0])
    return frame([C[0] + d[0] * k, C[1] + d[1] * k], e)
  }
  for (const { s, nodes } of wallPoints) {
    const COP = 0.35, top = s.top
    for (let i = 0; i + 1 < nodes.length; i++) {
      const A = nodes[i], B = nodes[i + 1], f = frame(A.p, [B.p[0] - A.p[0], B.p[1] - A.p[1]]), n: V3 = [f.n[0], f.n[1], 0], back: V3 = [-n[0], -n[1], 0]
      const strip = (z0: number, z1: number) => face(brick, v3(A.p, z0), v3(B.p, z0), v3(B.p, z1), v3(A.p, z1), n)
      if (A.tag === 'gate') strip(7.6, top - COP)
      else if (A.tag === 'wing') { strip(0, 6.2); strip(7.6, top - COP) }
      else strip(0, top - COP)
      // the coping, 12 cm proud, and the parapet's inner face
      const o = detail ? 0.12 : 0, a0 = polar(A.a, s.r(A.a) + o), b0 = polar(B.a, s.r(B.a) + o), a1 = inner(s, A.a), b1 = inner(s, B.a)
      face(stone, v3(a0, top - COP), v3(b0, top - COP), v3(b0, top), v3(a0, top), n)
      face(stone, v3(a0, top), v3(b0, top), v3(b1, top), v3(a1, top), [0, 0, 1])
      if (detail) face(stone, v3(A.p, top - COP), v3(B.p, top - COP), v3(b0, top - COP), v3(a0, top - COP), [0, 0, -1])
      face(brick, v3(a1, top - 4), v3(b1, top - 4), v3(b1, top), v3(a1, top), back)
    }
    // the ends of a stretch: full-height cheeks, seen at the steps beside the masts
    const DEEP = 4.2
    for (const [e, g] of [[nodes[0], -1], [nodes.at(-1)!, 1]] as [Node, number][]) {
      const t: V3 = [-Math.sin(rad(e.a)) * g, Math.cos(rad(e.a)) * g, 0], q = polar(e.a, s.r(e.a) - (s.end ? DEEP : WALL)), o = polar(e.a, s.r(e.a) + (detail ? 0.12 : 0)), i1 = inner(s, e.a)
      face(brick, v3(q, 0), v3(e.p, 0), v3(e.p, top - COP), v3(q, top - COP), t)
      if (s.end) { // the return wall at the step has a second side and a cap, seen from the terrace
        const i2 = inner(s, e.a, WALL - 0.2), k: V3 = [-t[0], -t[1], 0], d = (p: P2): P2 => [p[0] - t[0] * 0.6, p[1] - t[1] * 0.6]
        face(brick, v3(d(q), top - 5), v3(d(i2), top - 5), v3(d(i2), top - COP), v3(d(q), top - COP), k); face(brick, v3(q, top - 5), v3(d(q), top - 5), v3(d(q), top - COP), v3(q, top - COP), [C[0] - q[0], C[1] - q[1], 0])
        face(stone, v3(q, top - COP), v3(i2, top - COP), v3(d(i2), top - COP), v3(d(q), top - COP), [0, 0, 1])
      }
      face(stone, v3(i1, top - COP), v3(o, top - COP), v3(o, top), v3(i1, top), t)
    }
  }

  // ── The gates ─────────────────────────────────────────────────────────
  for (const g of GATES) {
    const s = STRETCH.find((q) => g > q.a0 && g < q.a1)!, F = onWall(g, 0.01), n: V3 = [F.n[0], F.n[1], 0], D = 2
    const nodes = wallPoints.find((w) => w.s === s)!.nodes
    // the recess: cheeks, back, ceiling
    const cut = nodes.filter((q, i) => q.tag === 'gate' || (i > 0 && nodes[i - 1].tag === 'gate')).filter((q) => Math.abs(q.a - g) < 6)
    const A = cut[0], B = cut.at(-1)!, gn = frame(A.p, [B.p[0] - A.p[0], B.p[1] - A.p[1]]).n, a1: P2 = [A.p[0] - gn[0] * D, A.p[1] - gn[1] * D], b1: P2 = [B.p[0] - gn[0] * D, B.p[1] - gn[1] * D], t: V3 = [F.t[0], F.t[1], 0]
    face(brick, v3(A.p, 0), v3(a1, 0), v3(a1, 7.6), v3(A.p, 7.6), t); face(brick, v3(B.p, 0), v3(b1, 0), v3(b1, 7.6), v3(B.p, 7.6), [-t[0], -t[1], 0])
    face(dark, v3(a1, 0), v3(b1, 0), v3(b1, 7.6), v3(a1, 7.6), n)
    for (let i = 0; i + 1 < cut.length; i++) face(brick, v3(cut[i].p, 7.6), v3(cut[i + 1].p, 7.6), v3(b1, 7.6), v3(a1, 7.6), [0, 0, -1])
    if (cut.length === 3) tri(brick, v3(cut[1].p, 7.6), v3(a1, 7.6), v3(b1, 7.6), [0, 0, -1])
    const grid = frame([(A.p[0] + B.p[0]) / 2, (A.p[1] + B.p[1]) / 2], [B.p[0] - A.p[0], B.p[1] - A.p[1]]), hw = Math.hypot(B.p[0] - A.p[0], B.p[1] - A.p[1]) / 2
    if (!detail) {
      box(brick, grid, -hw + 0.3, hw - 0.3, -1.2, -0.6, 3.5, 7.4, 'b'); box(stone, grid, -hw, hw, -1.4, -0.4, 2.8, 3.5, 'blr')
      for (const e of [-1, 1]) { // the open wings, as dark strips under the white slab
        const f = onWall(g, e * 7.5), k: V3 = [f.n[0], f.n[1], 0]
        face(dark, pt(f, -3.2, 0.1, 6.2), pt(f, 3.2, 0.1, 6.2), pt(f, 3.2, 0.1, 7.5), pt(f, -3.2, 0.1, 7.5), k)
      }
      box(stone, F, -11, 11, -0.6, 0.55, 7.55, 7.9)
      continue
    }
    // brick fins in groups of three, the beam with its raised letter blocks, the bars of the gates
    for (let k = 0; k < 6; k++) for (const m of [-0.3, 0, 0.3]) { const u = mix(-hw + 0.55, hw - 0.55, k / 5) + m; box(brick, grid, u - 0.085, u + 0.085, -1.95, -1.05, 3.5, 7.35, 'bts') }
    box(stone, grid, -hw, hw, -1.6, -0.75, 7.3, 7.6, 'btlr')
    box(stone, grid, -hw, hw, -1.98, -0.7, 2.8, 3.55, 'blr')
    for (let k = 0; k < 5; k++) { const u = mix(-hw + 0.9, hw - 0.9, k / 4); box(stone, grid, u - 0.24, u + 0.24, -0.75, -0.55, 2.95, 3.4, 'bs') }
    for (let k = 0; k <= 10; k++) { const u = mix(-hw + 0.1, hw - 0.1, k / 10); box(dark, grid, u - 0.05, u + 0.05, -1.35, -1.25, 0, 2.7, 'tds') }
    for (const z of [0.25, 2.45]) box(dark, grid, -hw + 0.02, hw - 0.02, -1.38, -1.22, z, z + 0.12, 'lrs')
    face(stone, pt(grid, -hw, -1.97, 0.1), pt(grid, hw, -1.97, 0.1), pt(grid, hw, -1.72, 1.5), pt(grid, -hw, -1.72, 1.5), n)
    // the open wings: floor, ceiling, dark back and square stone posts
    for (let i = 0; i + 1 < nodes.length; i++) {
      const P = nodes[i], Q = nodes[i + 1]
      if (P.tag !== 'wing' || Math.abs(P.a - g) > 9) continue
      const deep = (q: Node): P2 => (q === A ? a1 : q === B ? b1 : polar(q.a, s.r(q.a) - D)), p1 = deep(P), q1 = deep(Q)
      if (Q === A) face(brick, v3(A.p, 6.2), v3(a1, 6.2), v3(a1, 7.6), v3(A.p, 7.6), [-t[0], -t[1], 0])
      if (P === B) face(brick, v3(B.p, 6.2), v3(b1, 6.2), v3(b1, 7.6), v3(B.p, 7.6), t)
      face(dark, v3(p1, 6.2), v3(q1, 6.2), v3(q1, 7.6), v3(p1, 7.6), n)
      face(stone, v3(P.p, 6.2), v3(Q.p, 6.2), v3(q1, 6.2), v3(p1, 6.2), [0, 0, 1]); face(stone, v3(P.p, 7.6), v3(Q.p, 7.6), v3(q1, 7.6), v3(p1, 7.6), [0, 0, -1])
    }
    const wingEnds = [nodes.find((q) => q.tag === 'wing' && Math.abs(q.a - g) < 9)!, [...nodes].reverse().find((q, k, all) => k > 0 && all[k].tag === 'wing' && Math.abs(q.a - g) < 9)!]
    const last = nodes[nodes.indexOf(wingEnds[1]) + 1]
    for (const [q, e] of [[wingEnds[0], 1], [last, -1]] as [Node, number][]) { const r = polar(q.a, s.r(q.a) - D); face(brick, v3(q.p, 6.2), v3(r, 6.2), v3(r, 7.6), v3(q.p, 7.6), [t[0] * e, t[1] * e, 0]) }
    for (const m of [-10.35, -7.4, -4.4, 4.4, 7.4, 10.35]) { const f = onWall(g, m); box(stone, f, -0.26, 0.26, -0.75, -0.13, 6.2, 7.6, 'td') }
    // the white slab over the whole group, following the wall
    const cutsM = [-11.6, -7.4, -3.9, 0, 3.9, 7.4, 11.6]
    const slab = (m: number, w: number) => { const f = onWall(g, m); return pt(f, 0, w, 0) }
    for (let i = 0; i + 1 < cutsM.length; i++) {
      const p = (k: number, w: number, z: number): V3 => { const q = slab(cutsM[i + k], w); return [q[0], q[1], z] }, z0 = 7.6, z1 = 7.92, o = 0.65
      face(stone, p(0, o, z0), p(1, o, z0), p(1, o, z1), p(0, o, z1), n); face(stone, p(0, 0, z1), p(1, 0, z1), p(1, o, z1), p(0, o, z1), [0, 0, 1]); face(stone, p(0, 0, z0), p(1, 0, z0), p(1, o, z0), p(0, o, z0), [0, 0, -1])
      if (i === 0) face(stone, p(0, 0, z0), p(0, o, z0), p(0, o, z1), p(0, 0, z1), [-t[0], -t[1], 0])
      if (i === cutsM.length - 2) face(stone, p(1, 0, z0), p(1, o, z0), p(1, o, z1), p(1, 0, z1), t)
    }
    // the low ticket boxes either side of the gate, under their own slabs
    for (const e of [-1, 1]) {
      const f = onWall(g, e * 6.6)
      box(brick, f, -2.5, 2.5, -0.25, 1.35, 0, 2.05, 'bdt'); box(stone, f, -2.75, 2.75, -0.35, 1.75, 2.05, 2.3)
      const w: Frame = { ...f, o: [f.o[0] + f.n[0] * 1.35, f.o[1] + f.n[1] * 1.35] }; window(w, e * 0.9, 2.2, 1.05, 1.9, 3)
    }
  }

  // ── Windows and doors of the ring ─────────────────────────────────────
  const row = (g: number, ms: number[], w: number, z0: number, z1: number, lights = 2) => { for (const m of ms) window(onWall(g, m), 0, w, z0, z1, lights) }
  for (const g of GATES) {
    const end = [75, 105, 255, 285].includes(g), s0 = STRETCH.find((q) => g > q.a0 && g < q.a1)!
    // the side of the gate on which the nearest mast stands
    const e = [75, 135, 255, 315].includes(g) ? -1 : 1
    if (end) {
      // towards the mast: six windows over a white canopy with nine red doors (ov05, ov151)
      if (detail) {
        const mast = MASTS.reduce((b, q) => (Math.abs(angleOf(q) - g) < Math.abs(angleOf(b) - g) ? q : b)), lim = Math.abs(rad(angleOf(mast) - g)) * s0.r(g + e * 6) - 7.4, m0 = 12.1
        const bays = Math.round((lim - m0) / 5), L = (lim - m0) / bays, w = Math.min(1.15, L / 3 - 0.24)
        for (let b = 0; b < bays; b++) {
          const c = m0 + L * (b + 0.5), p = onWall(g, (c - L / 2) * e), q = onWall(g, (c + L / 2) * e), [a, z] = e > 0 ? [p, q] : [q, p], f = frame(a.o, [z.o[0] - a.o[0], z.o[1] - a.o[1]])
          for (const k of [-1, 0, 1]) { door(onWall(g, (c + (k * L) / 3.15) * e), 0, w); window(onWall(g, (c + (k * L) / 3.15) * e), 0, w + 0.1, 4.1, 5.6) }
          box(stone, f, 0, Math.hypot(z.o[0] - a.o[0], z.o[1] - a.o[1]), -0.4, 1.3, 2.85, 3.1, 'b')
          if (b) { const v = onWall(g, (c - L / 2) * e); box(stone, v, -0.12, 0.12, 0.8, 1.1, 0, 2.86, 'td') }
        }
        // towards the middle of the end
        row(g, [-13.3, -14.5].map((m) => m * e), 0.7, 1.3, 2.3, 1)
      } else { row(g, [14.1, 17.9].map((m) => m * e), 3.3, 4.1, 5.5); row(g, [14.1, 17.9].map((m) => m * e), 3.6, 0.2, 2.5) }
    } else if (detail) {
      row(g, [13.6, 15.1, 16.6, 18.1].map((m) => m * e), 0.6, 1.2, 2.3, 1)
      row(g, [13.2, 15].map((m) => m * -e), 1.3, 4.1, 5.5); row(g, [13.2, 15].map((m) => m * -e), 1.3, 1.1, 2.4)
      row(g, [19.6, 21.4].map((m) => m * e), 1.3, 1.1, 2.4)
      if (g !== 135 && g !== 225) row(g, [15.9, 17.7, 19.5].map((m) => m * e), 1.3, 4.1, 5.5)
    } else { row(g, [14].map((m) => m * -e), 3.4, 4.1, 5.5); row(g, [16].map((m) => m * e), 5, 1.1, 2.3) }
  }
  // the south end's café: two glazed storeys under white slabs (cafe). The north end's middle is
  // hidden in every photo used and is drawn the same way: an estimate.
  for (const g of [270, 88.75]) {
    const ms = detail ? [-9.6, -4.8, 0, 4.8, 9.6] : [-7, 0, 7], w = detail ? 4.2 : 6.6
    for (const m of ms) {
      const f = onWall(g, m)
      window(f, 0, w, 6.2, 7.5, 3); window(f, 0, w, 3.1, 4.3, 3)
      if (detail) { box(stone, f, -2.55, 2.55, -0.3, 0.6, 7.62, 7.9); box(stone, f, -2.55, 2.55, -0.3, 0.42, 5.85, 6.1); box(stone, f, -2.55, 2.55, -0.3, 1.3, 2.75, 2.98); door(f, -0.7, 1.2, 2.55); door(f, 0.7, 1.2, 2.55); box(brick, f, 2, 2.48, -0.2, 1, 0, 2.76, 'btd') }
      else box(stone, f, -3.6, 3.6, -0.3, 0.6, 7.6, 7.9)
    }
  }
  // flagpoles on corbels, about 5.9 m apart, and the coping's teeth (ov05, entr)
  if (detail) for (const { s, nodes } of wallPoints) {
    const L = rad(s.a1 - s.a0) * s.r((s.a0 + s.a1) / 2), n = Math.round(L / 5.9), g = (s.a0 + s.a1) / 2
    for (let i = 0; i < n; i++) {
      const m = ((i + 0.5) / n - 0.5) * L * 0.98, f = onWall(g, m)
      if (s.end && s.a0 < 90 && f.o[0] > -11 && f.o[0] < 20.5) continue // the scoreboard stands there
      box(stone, f, -0.22, 0.22, -0.1, 0.5, s.top - 1.75, s.top - 1.35, 'bs')
      const p = pt(f, 0, 0.32, s.top - 1.4), q = pt(f, 0, 0.32, s.top + 3.6)
      bar(stone, p, q, 0.13, 0.13, [f.n[0], f.n[1], 0], false); box(dark, f, -0.12, 0.12, 0.2, 0.44, s.top + 3.55, s.top + 4.05, 's')
    }
    const c = Math.round(L / 8)
    for (let i = 0; i < c; i++) { const f = onWall(g, ((i + 0.5) / c - 0.5) * L * 0.985); box(stone, f, -0.14, 0.14, 0.02, 0.3, s.top - 0.6, s.top - 0.12, 'bs') }
    void nodes
  }

  // ── The terraces ──────────────────────────────────────────────────────
  // Rows of 0.75 m (22 of them, counted on the aerial) behind a 1.6 m walk,
  // cut along the stands' ends; under the front edge a set-back glazed wall.
  const NB = 48.35, NBE = 46.75, SB = -47.15, SBE = -48.75
  const ROWS = detail ? 22 : 1
  // (the last two numbers are where the stands' own fronts end)
  for (const [a0, a1, y0, y1, inn, xf0, xf1] of [[28, 148, NBE, NB, NIN, 64.2, -56.1], [212, 331, SB, SBE, SIN, -57.2, 64.4]] as [number, number, number, number, (a: number) => number, number, number][]) {
    const north = a0 < 180, S3 = STRETCH.slice(north ? 0 : 3, north ? 3 : 6), stretch = (a: number) => S3[a < S3[1].a0 + 0.04 ? 0 : a > S3[1].a1 - 0.04 ? 2 : 1]
    const wells = detail ? WELLS.filter(([a]) => a > a0 && a < a1) : [], hw = (r: number) => (2.1 / r) * (180 / Math.PI)
    // inner end angles per radius come from the stands' end walls
    const endAngle = (first: boolean, r: number) => { let a = first ? (north ? 33 : 214) : north ? 146 : 326; for (let k = 0; k < 12; k++) { const q = polar(a, r), y = first ? y0 : y1; a += ((y - q[1]) / (r * Math.cos(rad(a)))) * (180 / Math.PI) } return a }
    const outR = (a: number) => { const s = stretch(a); return s.r(a) - 0.08 } // into the wall, so that no slit opens behind the parapet
    const steps = [...[a0 + 14, a1 - 14].filter((x) => !wells.some(([a, r]) => Math.abs(a - x) < hw(r) + 1)), ...wells.flatMap(([a, r]) => [a - hw(r), a + hw(r)]), ...STRETCH.filter((s) => s.end && s.a0 > a0 && s.a1 < a1).flatMap((s) => [s.a0 + 0.02, s.a0 + 0.14, s.a1 - 0.14, s.a1 - 0.02])]
    const lo = a0 + 14, hi = a1 - 14, base = Array.from({ length: 13 }, (_, i) => mix(lo, hi, i / 12)).filter((a) => !steps.some((s) => Math.abs(s - a) < 2.2))
    const A = [...new Set([...steps, ...base])].sort((p, q) => p - q)
    /** Column k: 0 is the first end wall, 1 runs to the corner where the ring wall stops, then the angles, and the same at the other end. */
    const cols = A.length + 4
    const walk = 1.6, zF = (a: number) => frontZ(Math.min(Math.max(a, a0 + 12), a1 - 12))
    const first1 = (k: number) => k < 2
    /** f 0..1 from the back of the front walk to the wall. */
    const P = (k: number, f: number): { p: P2; a: number } => {
      if (k > 1 && k < cols - 2) { const a = A[k - 2], r = mix(inn(a) + walk, outR(a), f); return { p: polar(a, r), a } }
      // an end: a straight line in x from the stand's front to the wall
      const first = first1(k), y = first ? y0 : y1, xf = (first ? xf0 : xf1) + SKEW * y, r = outR(first ? a0 + 4 : a1 - 4); let a = endAngle(first, r)
      a = endAngle(first, outR(a))
      const q = polar(a, outR(a)), o = [Math.max(q[0], north ? -71.4 : -73), y], x = mix(xf + Math.sign(xf) * walk, o[0], f)
      const near = first1(k) ? A[0] : A.at(-1)! // both end columns climb like the last regular one
      if (k === 0 || k === cols - 1) return { p: [x, y], a: near }
      const af = (near + angleOf([xf + Math.sign(xf) * walk, y])) / 2, ao = first1(k) ? S3[0].a0 + 0.15 : S3[2].a1 - 0.15, i0 = polar(af, inn(af) + walk), o1 = polar(ao, outR(ao))
      const c: P2 = [mix(i0[0], o1[0], f), mix(i0[1], o1[1], f)]
      return { p: c, a: near }
    }
    const Zr = (a: number, f: number) => zF(a) + f * (outR(Math.min(Math.max(a, a0 + 6), a1 - 6)) - inn(a) - walk) * RISE
    const pit = (k: number, i: number) => { if (!detail || k < 2 || k >= A.length + 1) return false; const m = (A[k - 2] + A[k - 1]) / 2, w = wells.find(([a, r]) => Math.abs(a - m) < hw(r) * 0.6); if (!w) return false; const r = mix(inn(m) + walk, outR(m), (i + 0.5) / ROWS); return Math.abs(r - w[1]) < 1.7 }
    for (let k = 0; k + 1 < cols; k++) {
      const edge = (q: number, w: number) => { const e = P(q, 0), ends = q === 0 || q === cols - 1, d = ends ? [-Math.sign(e.p[0]), 0] : unit([C[0] - e.p[0], C[1] - e.p[1], 0]); return { p: [e.p[0] + d[0] * w, e.p[1] + d[1] * w] as P2, a: e.a } }
      const inwd = (q: V3): V3 => [C[0] - q[0], C[1] - q[1], 0]
      const a = P(k, 0), b = P(k + 1, 0), za = zF(a.a), zb = zF(b.a)
      const e0 = edge(k, walk), e1 = edge(k + 1, walk), c0 = edge(k, walk - 0.22), c1 = edge(k + 1, walk - 0.22), u0 = edge(k, -0.9), u1 = edge(k + 1, -0.9), W = inwd(v3(e0.p, 0))
      const out: V3 = [-W[0], -W[1], 0], ph = 0.95, sl = 0.75
      face(stone, v3(c0.p, za), v3(c1.p, zb), v3(b.p, zb), v3(a.p, za), [0, 0, 1])
      // the parapet and the edge of the slab below it
      face(stone, v3(e0.p, za - sl), v3(e1.p, zb - sl), v3(e1.p, zb + ph), v3(e0.p, za + ph), W)
      face(stone, v3(e0.p, za + ph), v3(e1.p, zb + ph), v3(c1.p, zb + ph), v3(c0.p, za + ph), [0, 0, 1])
      face(stone, v3(c0.p, za), v3(c1.p, zb), v3(c1.p, zb + ph), v3(c0.p, za + ph), out)
      // its underside slopes back to the wall, which is glazed between piers
      face(stone, v3(e0.p, za - sl), v3(e1.p, zb - sl), v3(u1.p, zb - sl - 0.5), v3(u0.p, za - sl - 0.5), [0, 0, -1])
      face(brick, v3(u0.p, 0), v3(u1.p, 0), v3(u1.p, zb - sl - 0.5), v3(u0.p, za - sl - 0.5), W)
      if (detail) {
        const f = frame(u1.p, [u0.p[0] - u1.p[0], u0.p[1] - u1.p[1]]), L = Math.hypot(u0.p[0] - u1.p[0], u0.p[1] - u1.p[1]), z1 = Math.min(za, zb) - sl - 0.75
        const m = Math.max(1, Math.round(L / 7)); for (let i = 0; i < m; i++) { const u = ((i + 0.5) * L) / m, w = Math.min(6.4, L / m - 0.6); if (w > 0.9 && z1 > 1.4) { box(dark, f, u - w / 2, u + w / 2, -0.1, 0.12, 0.45, z1, 'b'); face(glass, pt(f, u - w / 2 + 0.12, 0.19, 0.6), pt(f, u + w / 2 - 0.12, 0.19, 0.6), pt(f, u + w / 2 - 0.12, 0.19, z1 - 0.12), pt(f, u - w / 2 + 0.12, 0.19, z1 - 0.12), W) } }
      }
      for (let i = 0; i < ROWS; i++) {
        const f0 = i / ROWS, f1 = (i + 1) / ROWS, p = P(k, f0), q = P(k + 1, f0), p1 = P(k, f1), q1 = P(k + 1, f1)
        if (!detail) { face(stone, v3(p.p, Zr(p.a, 0)), v3(q.p, Zr(q.a, 0)), v3(q1.p, Zr(q1.a, 1)), v3(p1.p, Zr(p1.a, 1)), [0, 0, 1]); continue }
        if (pit(k, i)) continue
        const z0 = Zr(p.a, f0), z1 = Zr(q.a, f0), z2 = Zr(p.a, f1), z3 = Zr(q.a, f1)
        // neighbours share corners: the risers' normals point at the field, the treads' straight up
        const np: V3 = unit(inwd(v3(p.p, 0))), nq: V3 = unit(inwd(v3(q.p, 0))), up: V3 = [0, 0, 1]
        soft(stone, [v3(p.p, z0), v3(q.p, z1), v3(q.p, z3), v3(p.p, z2)], [np, nq, nq, np])
        soft(stone, [v3(p.p, z2), v3(q.p, z3), v3(q1.p, Zr(q1.a, f1)), v3(p1.p, Zr(p1.a, f1))], [up, up, up, up])
      }
    }
    // the terraces' end walls, standing against the stands' and rising above them
    for (const [k, y] of [[0, y0], [cols - 1, y1]] as P2[]) {
      const a = P(k, 0), b = P(k, 1), d = north ? 1 : -1, ya = y - d * 0.1, yb = y + d * 0.4, za = Zr(a.a, 0) + 1.05, zb = Math.min(Zr(b.a, 1) + 0.8, LOW - 0.4), w: V3 = [-Math.sign(a.p[0]), 0, 0]
      const L: P2[] = [[(k ? xf1 : xf0) + SKEW * y, za], [a.p[0], za], [b.p[0], zb]], Q = (i: number, q: number, up = true): V3 => [L[i][0], q, up ? L[i][1] : 0]
      for (const i of [0, 1]) { for (const [q, e] of [[ya, -d], [yb, d]] as P2[]) face(brick, Q(i, q, false), Q(i + 1, q, false), Q(i + 1, q), Q(i, q), [0, e, 0]); face(stone, Q(i, ya), Q(i + 1, ya), Q(i + 1, yb), Q(i, yb), [0, 0, 1]) }
      face(brick, Q(0, ya, false), Q(0, yb, false), Q(0, yb), Q(0, ya), w); face(brick, Q(2, ya, false), Q(2, yb, false), Q(2, yb), Q(2, ya), [-w[0], 0, 0])
    }
    if (!detail) continue
    // stairwells: a floor, a dark doorway in the back wall, side walls with a raking white cap
    const fAt = (a: number, r: number) => (r - inn(a) - walk) / (outR(a) - inn(a) - walk)
    for (const [a, r] of wells) {
      const ka = a - hw(r), kb = a + hw(r), i0s = Array.from({ length: ROWS }, (_, i) => i).filter((i) => Math.abs(mix(inn(a) + walk, outR(a), (i + 0.5) / ROWS) - r) < 1.7), f0 = i0s[0] / ROWS, f1 = (i0s.at(-1)! + 1) / ROWS
      const R = (x: number, f: number) => mix(inn(x) + walk, outR(x), f), floor = Math.min(Zr(ka, f0), Zr(kb, f0)), top = Math.max(Zr(ka, f1), Zr(kb, f1)) + 1
      const q = (x: number, f: number, z: number) => v3(polar(x, R(x, f)), z), nIn: V3 = [-Math.cos(rad(a)), -Math.sin(rad(a)), 0]
      face(stone, q(ka, f0, floor), q(kb, f0, floor), q(kb, f1, floor), q(ka, f1, floor), [0, 0, 1])
      face(stone, q(ka, f0, floor - 0.05), q(kb, f0, floor - 0.05), q(kb, f0, Zr(kb, f0)), q(ka, f0, Zr(ka, f0)), [-nIn[0], -nIn[1], 0])
      const f = frame([(q(ka, f1, 0)[0] + q(kb, f1, 0)[0]) / 2, (q(ka, f1, 0)[1] + q(kb, f1, 0)[1]) / 2], [q(ka, f1, 0)[0] - q(kb, f1, 0)[0], q(ka, f1, 0)[1] - q(kb, f1, 0)[1]])
      box(brick, f, -2.5, 2.5, -0.3, 0.1, floor - 0.4, top, 'td'); box(stone, f, -2.58, 2.58, -0.36, 0.2, top, top + 0.14)
      box(dark, f, -1.7, 1.7, 0.05, 0.18, floor, top - 0.35, 'bd')
      for (const [x, e] of [[ka, -1], [kb, 1]] as P2[]) {
        const o = x + e * 0.13, i = x - e * 0.05, za = Zr(x, f0) + 0.95, t: V3 = [-Math.sin(rad(x)) * e, Math.cos(rad(x)) * e, 0], tn: V3 = [-t[0], -t[1], 0], fb = f1 - 0.004, fa = f0 - 0.008
        face(brick, q(i, fa, floor - 0.3), q(i, fb, floor - 0.3), q(i, fb, top), q(i, fa, za), tn); face(brick, q(o, fa, floor - 0.3), q(o, fb, floor - 0.3), q(o, fb, top), q(o, fa, za), t)
        face(brick, q(i, fb, floor - 0.3), q(o, fb, floor - 0.3), q(o, fb, top), q(i, fb, top), [-nIn[0], -nIn[1], 0]); face(brick, q(i, fa, floor - 0.3), q(o, fa, floor - 0.3), q(o, fa, za), q(i, fa, za), nIn); face(stone, q(i, fa, za), q(o, fa, za), q(o, fb, top), q(i, fb, top), [0, 0, 1])
      }
      // the stair from the walk up to the stairwell
      stair(a, 0, f0)
    }
    /** An aisle: one half step in every row, 1.2 m wide. */
    function stair(a: number, f0: number, f1: number) {
      const n = Math.round((f1 - f0) * ROWS), i0 = Math.round(f0 * ROWS), w = 0.6
      for (let i = i0; i < i0 + n; i++) {
        const r0 = mix(inn(a) + walk, outR(a), i / ROWS), r1 = mix(inn(a) + walk, outR(a), (i + 1) / ROWS), zlo = Zr(a, i / ROWS), d = r1 - r0
        // stands on the row below, against its riser
        const f = frame(polar(a, r0), [Math.sin(rad(a)), -Math.cos(rad(a))]); box(stone, f, -w, w, -0.05, d * 0.5, zlo - 0.1, zlo + (Zr(a, (i + 1) / ROWS) - zlo) * 0.5, 'bdsh')
      }
    }
    const mids = wells.map(([a]) => a).sort((p, q) => p - q)
    for (let i = 0; i + 1 < mids.length; i++) if (i !== 3) stair((mids[i] + mids[i + 1]) / 2, 0, 1 - 1 / ROWS) // the scoreboard and the café have none
  }

  // ── The two covered stands ────────────────────────────────────────────
  // x runs from the field outwards on side g (-1 west, 1 east), y along.
  const stand = (g: number, o: { y0: number; y1: number; front: P2[]; seat: number; zF: number; back: number; wall: number; top: number; rows: number; r0: number; r1: number; roofLo: number; roofHi: number; col: number; colZ: number; cols: number[]; frames: number }) => {
    const p = (x: number, y: number, z: number): V3 => v3(sk(x, y), z), f = g < 0 ? frame(sk(o.back, 0), [-SKEW, -1]) : frame(sk(o.back, 0), [SKEW, 1])
    // y in the facade's frame runs along t; west's t points south
    const U = (y: number) => (g < 0 ? -y : y)
    const xs = (i: number, n: number) => mix(o.seat, o.back - g * 1.1, i / n), zTop = o.top - 1.05, inward: V3 = [-g, 0, 0], outw: V3 = [g, 0, 0]
    // brick back, its coping, and the end walls raking down with the seats
    face(brick, p(o.back, o.y0, 0), p(o.back, o.y1, 0), p(o.back, o.y1, o.top - 0.3), p(o.back, o.y0, o.top - 0.3), outw)
    box(stone, f, U(g < 0 ? o.y1 : o.y0) - 0.1, U(g < 0 ? o.y0 : o.y1) + 0.1, -0.9, detail ? 0.1 : 0.02, o.top - 0.3, o.top)
    face(brick, p(o.back - g * 0.85, o.y0, zTop - 0.3), p(o.back - g * 0.85, o.y1, zTop - 0.3), p(o.back - g * 0.85, o.y1, o.top - 0.25), p(o.back - g * 0.85, o.y0, o.top - 0.25), inward)
    for (const [y, s] of [[o.y0, -1], [o.y1, 1]] as P2[]) {
      const w = 0.45, yi = y - s * w, x0 = o.seat - g * 0.2, x1 = o.back, zA = o.zF + 1.15, zB = o.top - 0.02
      const quadY = (yy: number, d: number) => { face(brick, p(x0, yy, 0), p(x1, yy, 0), p(x1, yy, zB), p(x0, yy, zA), [0, d, 0]) }
      quadY(y, s); quadY(yi, -s); face(brick, p(x1 - g * 0.85, y, zTop - 0.6), p(x1, y, zTop - 0.6), p(x1, y, o.top - 0.25), p(x1 - g * 0.85, y, o.top - 0.25), [0, s, 0]) // the parapet's end, above the rake
      face(stone, p(x0, y, zA), p(x1, y, zB), p(x1, yi, zB), p(x0, yi, zA), [0, 0, 1]); face(brick, p(x0, y, 0), p(x0, yi, 0), p(x0, yi, zA), p(x0, y, zA), inward)
    }
    // the walk along the front, its parapet and the wall below, following the ring's inner line
    const F = o.front
    for (let i = 0; i + 1 < F.length; i++) {
      const [a, b] = [F[i], F[i + 1]], q = (r: P2, w: number, z: number): V3 => p(r[0] + g * w, r[1], z), z = o.zF
      face(stone, q(a, 0.22, z), q(b, 0.22, z), p(o.seat, b[1], z), p(o.seat, a[1], z), [0, 0, 1])
      face(stone, q(a, 0, z - 0.75), q(b, 0, z - 0.75), q(b, 0, z + 0.95), q(a, 0, z + 0.95), inward); face(stone, q(a, 0, z + 0.95), q(b, 0, z + 0.95), q(b, 0.22, z + 0.95), q(a, 0.22, z + 0.95), [0, 0, 1]); face(stone, q(a, 0.22, z), q(b, 0.22, z), q(b, 0.22, z + 0.95), q(a, 0.22, z + 0.95), outw)
      face(stone, q(a, 0, z - 0.75), q(b, 0, z - 0.75), q(b, 1.6, z - 0.95), q(a, 1.6, z - 0.95), [0, 0, -1]); face(brick, q(a, 1.6, 0), q(b, 1.6, 0), q(b, 1.6, z - 0.95), q(a, 1.6, z - 0.95), inward)
    }
    // seat rows in two tiers with a cross aisle and a white wall between
    const Y0 = o.y0 + 0.4, Y1 = o.y1 - 0.4, n = detail ? o.rows : 1, wallH = 0.9
    const lower = detail ? Math.round(n * 0.4) : 0, dz = (zTop - o.zF - (detail ? wallH : 0)) / n, dx = (xs(1, 1) - o.seat - (detail ? g * 1.5 : 0)) / n
    let x = o.seat, z = o.zF
    if (!detail) { face(stone, p(x, Y0, z), p(x, Y1, z), p(xs(1, 1), Y1, zTop), p(xs(1, 1), Y0, zTop), [-g * 0.4, 0, 1]); face(stone, p(xs(1, 1), Y0, zTop), p(xs(1, 1), Y1, zTop), p(o.back - g * 0.85, Y1, zTop), p(o.back - g * 0.85, Y0, zTop), [0, 0, 1]) }
    else {
      const aisles = Array.from({ length: 6 }, (_, i) => mix(Y0 + 7, Y1 - 7, i / 5)), af = (xx: number, y: number) => frame(sk(xx, y), g < 0 ? [0, 1] : [0, -1])
      for (let i = 0; i < n; i++) {
        if (i === lower) {
          face(stone, p(x, Y0, z), p(x, Y1, z), p(x + g * 1.5, Y1, z), p(x + g * 1.5, Y0, z), [0, 0, 1]); x += g * 1.5
          face(stone, p(x, Y0, z), p(x, Y1, z), p(x, Y1, z + wallH), p(x, Y0, z + wallH), inward); z += wallH
          for (const y of [-26, -8.7, 8.7, 26]) box(dark, af(x, y), -1.6, 1.6, -0.05, 0.08, z - wallH, z - 0.12, 'bd')
        }
        face(stone, p(x, Y0, z), p(x, Y1, z), p(x, Y1, z + dz), p(x, Y0, z + dz), inward); face(stone, p(x, Y0, z + dz), p(x, Y1, z + dz), p(x + dx, Y1, z + dz), p(x + dx, Y0, z + dz), [0, 0, 1])
        if (i !== lower) for (const y of aisles) box(stone, af(x, y), -0.55, 0.55, -0.05, Math.abs(dx) * 0.5, z - 0.08, z + dz * 0.5, 'bdsh')
        x += dx; z += dz
      }
      face(stone, p(x, Y0, z), p(x, Y1, z), p(o.back - g * 0.85, Y1, z), p(o.back - g * 0.85, Y0, z), [0, 0, 1])
    }
    // the roof: a flat slab, trusses hanging below it
    const rx0 = Math.min(o.r0, o.r1), rx1 = Math.max(o.r0, o.r1), rf: Frame = { o: [0, 0], t: [SKEW, 1], n: [1, 0] }, ry0 = o.y0 - 0.2, ry1 = o.y1 + 0.2
    box(stone, rf, ry0, ry1, rx0, rx1, o.roofLo, o.roofHi)
    const seatZ = (xx: number) => { const k = Math.min(1, Math.max(0, (xx - o.seat) / (xs(1, 1) - o.seat))); return mix(o.zF, zTop, k) - 0.6 }
    const colBase = seatZ(o.col)
    for (const y of o.cols) bar(dark, p(o.col, y, colBase), p(o.col, y, o.colZ + 0.1), 0.42, 0.42, [0, 1, 0])
    const chord = o.roofLo - 0.12, wallX = o.back - g * 0.45, wallZ = o.top - 0.1
    const B = detail ? 0.2 : 0.35
    const Ys = Array.from({ length: o.frames }, (_, i) => mix(o.y0 + 0.35, o.y1 - 0.35, i / (o.frames - 1))), tip = o.r0 + g * 0.5
    for (const y of detail ? Ys : [Ys[0], ...o.cols, Ys.at(-1)!]) {
      bar(dark, p(tip, y, chord), p(o.col, y, o.colZ), B, B); bar(dark, p(o.col, y, o.colZ), p(wallX, y, wallZ + 0.75), B, B); if (!detail) continue
      bar(dark, p(wallX, y, wallZ - 0.1), p(wallX, y, o.roofLo + 0.05), 0.22, 0.22, [0, 1, 0])
      const zl = (xx: number) => ((xx - o.col) * g < 0 ? mix(chord, o.colZ, (xx - tip) / (o.col - tip)) : mix(o.colZ, wallZ + 0.75, (xx - o.col) / (wallX - o.col)))
      const m = g < 0 ? 5 : 3, N = (g < 0 ? 2 : 1) + m, X = [...Array.from({ length: g < 0 ? 2 : 1 }, (_, i) => mix(tip, o.col, (i + 1) / (g < 0 ? 3 : 2))), ...Array.from({ length: m }, (_, i) => mix(o.col, wallX, i / m))]
      for (let i = 0; i < N; i++) { const a = X[i], b = i + 1 < N ? X[i + 1] : wallX; if (i % 2 === 0) bar(dark, p(a, y, zl(a)), p(a, y, o.roofLo + 0.14), 0.13, 0.13, [0, 1, 0], false); bar(dark, p(a, y, zl(a)), p(b, y, o.roofLo + 0.14), 0.13, 0.13, [0, 1, 0], false) }
    }
    if (detail) for (const [xx, zz] of [[o.col, o.colZ + 0.15], [wallX, wallZ + 0.85]] as P2[]) {
      // the lattice girders along the columns and over the back wall
      bar(dark, p(xx, o.y0 + 0.4, zz), p(xx, o.y1 - 0.4, zz), 0.18)
      const m = 16; for (let i = 0; i < m; i++) { const ya = mix(o.y0 + 0.5, o.y1 - 0.5, i / m), yb = mix(o.y0 + 0.5, o.y1 - 0.5, (i + 1) / m); bar(dark, p(xx, ya, i % 2 ? zz : o.roofLo + 0.14), p(xx, yb, i % 2 ? o.roofLo + 0.14 : zz), 0.12, 0.12, [1, 0, 0], false) }
    }
    return { p, f, U, rf }
  }
  const west = stand(-1, { y0: -47.4, y1: 48.6, front: [[-57.2, -47.4], [-58.5, -38], [-59.1, -27], [-58.9, 0], [-58.6, 25], [-57.4, 40], [-56.1, 48.6]], seat: -61.4, zF: 2.9, back: -87.1, wall: 0.8, top: 15.1, rows: 28, r0: -57.7, r1: -87.7, roofLo: 17.6, roofHi: 18.05, col: -64.6, colZ: 15.4, cols: [-43.5, -26, -8.7, 8.7, 26, 43.5], frames: 6 })
  const east = stand(1, { y0: -49, y1: 47, front: [[64.4, -49], [66.5, -28.6], [67, -10.3], [67.3, 8], [67.2, 21], [66, 36], [64.2, 47]], seat: 69.6, zF: 2.6, back: 81.9, wall: 0.8, top: 10.8, rows: 14, r0: 63.6, r1: 82.8, roofLo: 12.65, roofHi: 13, col: 70.6, colZ: 11.2, cols: [-39, -19.6, -0.6, 18.3, 37.2], frames: 6 })
  // the roofs' solar panels (aerial 2025), and the east roof's open lattice strips
  const panels = (rf: Frame, y0: number, y1: number, x0: number, x1: number, z: number, nx: number) => {
    if (!detail) { box(dark, rf, y0, y1, x0, x1, z - 0.05, z + 0.12, 'd'); return }
    for (let i = 0; i < nx; i++) box(dark, rf, y0, y1, mix(x0, x1, i / nx) + (i ? 0.12 : 0), mix(x0, x1, (i + 1) / nx) - (i < nx - 1 ? 0.12 : 0), z - 0.05, z + 0.22, 'd')
  }
  for (const [a, b] of detail ? [[-42.6, -15.2], [-14.3, 13.9], [14.8, 44.2]] : [[-42.6, 44.2]]) panels(west.rf, a, b, -86, -64.6, 18.05, 4)
  const slots = [-39, -19.6, -0.6, 18.3, 37.2]
  slots.forEach((y, i) => {
    box(dark, east.rf, y - 0.85, y + 0.85, 64.8, 81.4, 12.95, detail ? 13.12 : 13.1, 'd')
    if (detail) for (const x of [66.5, 69, 71.5, 74, 76.5, 79]) box(stone, east.rf, y - 0.95, y + 0.95, x - 0.09, x + 0.09, 13, 13.24, 'ds')
    const y0 = y + 1.5, y1 = i + 1 < slots.length ? slots[i + 1] - 1.5 : 44.6
    for (const [x0, x1] of [[65.4, 71.8], [73.4, 80.2]]) panels(east.rf, y0, y1, x0, x1, 13, 2)
    if (i === 0) for (const [x0, x1] of [[65.4, 71.8], [73.4, 80.2]]) panels(east.rf, -45.6, y - 1.5, x0, x1, 13, 2)
  })

  // ── The west front, on the canal (gracht, zijde) ──────────────────────
  {
    const f = west.f, y0 = -48.6, y1 = 47.4 // u = -y
    const band = (u0: number, u1: number, z0: number, z1: number, w: number) => box(stone, f, u0, u1, -0.1, w, z0, z1, 'b')
    band(y0, y1, 9.8, 10.12, detail ? 0.45 : 0.25)
    if (detail) {
      band(-30.6, 30.6, 6.6, 6.85, 0.4); band(-9.6, 9.6, 7.1, 7.35, 0.7)
      // first upper strip: windows in the middle, open galleries at the ends
      for (let i = 0; i < 12; i++) window(f, mix(-29, 29, i / 11), 4.6, 8.45, 9.65, 3)
      for (const e of [-1, 1]) for (const [a, b] of [[32.6, 37], [37.6, 42], [42.6, 46.6]]) { box(dark, f, Math.min(e * a, e * b), Math.max(e * a, e * b), -0.05, 0.1, 8.2, 9.8, 'bt'); box(stone, f, e * (b + 0.3) - 0.25, e * (b + 0.3) + 0.25, -0.05, 0.22, 8.2, 9.8, 'bt') }
      for (const u of [-28.2, -24.4, -20.6, -14.8, -11, -4.6, 0, 4.6, 11, 14.8, 20.6, 24.4, 28.2]) window(f, u, 3.1, 5.1, 6.45, 3)
      for (const u of [-36.6, -34.9, -33.2, 33.2, 34.9, 36.6]) { window(f, u, 1, 5, 6.2, 1); window(f, u, 1.3, 1.3, 2.6) }
      for (const u of [-27.6, -25.8, -24, -15, -13.2, 13.2, 15, 24, 25.8, 27.6]) door(f, u, 1.35, 3)
      for (const u of [-20.4, -18.8, 18.8, 20.4, -9, 9]) window(f, u, 1.2, 1.3, 3)
      // roller shutters under small slabs, and the main door under its canopy on two posts
      for (const u of [-41.5, 41.5]) { box(stone, f, u - 3, u + 3, -0.05, 0.12, 0, 2.5, 'bd'); band(u - 3.3, u + 3.3, 2.7, 2.95, 1) }
      for (const u of [-2.4, 0, 2.4]) door(f, u, 1.9, 2.9)
      box(stone, f, -5, 5, -0.1, 3.2, 3.3, 3.62, 'b'); for (const u of [-4.3, 4.3]) box(stone, f, u - 0.16, u + 0.16, 2.5, 2.82, 0, 3.32, 'td')
    } else {
      const g = (u0: number, u1: number, z0: number, z1: number) => window(f, (u0 + u1) / 2, u1 - u0, z0, z1)
      g(-46, 46, 8.4, 9.7); g(-30, 30, 5.1, 6.5); g(-29, -12, 0.3, 2.8); g(12, 29, 0.3, 2.8); box(stone, f, -5, 5, -0.1, 3, 3.2, 3.6, 'b')
    }
    // the open corner loggias, on white columns
    for (const [ya, yb, e] of [[48.6, 55.6, 1], [-47.4, -53.8, -1]] as [number, number, number][]) {
      const F: Frame = { o: sk(0, 0), t: [1, 0], n: [0, -1] }, x0 = -86.8, x1 = e > 0 ? -71.6 : -73.2, lo = Math.min(ya, yb), hi = Math.max(ya, yb)
      const B = (part: Part, a: number, b: number, c: number, d: number, z0: number, z1: number, skip = '') => box(part, { ...F, o: [SKEW * ((c + d) / 2), 0] }, a, b, -d, -c, z0, z1, skip)
      B(stone, x0 - 0.5, x1, lo - (e < 0 ? 0.3 : 0.1), hi + (e > 0 ? 0.3 : 0.1), 9.85, 10.25)
      B(stone, x0 - 0.2, x1, lo - 0.1, hi + 0.1, 3, 3.25)
      const outer = e > 0 ? [hi - 0.35, hi - 0.05] : [lo + 0.05, lo + 0.35]
      B(brick, x0 + 0.05, x1, outer[0], outer[1], 3.25, 6.6, 'd'); B(brick, x0 + 0.05, x0 + 0.3, e > 0 ? lo + 0.05 : outer[1], e > 0 ? outer[0] : hi - 0.05, 3.25, 6.6, 'd')
      // the rooms behind: a dark wall set back, below and above
      const back = e > 0 ? [lo - 0.12, lo + 1.6] : [hi - 1.6, hi + 0.12]
      B(dark, x0 + 4, x1 + 0.3, back[0], back[1], 0, 3, 'tdr'); B(brick, x0 + 6.5, x1 + 0.3, back[0], back[1], 3.25, 9.85, 'tdr')
      for (const x of detail ? [x0 + 0.1, x0 + 5, x0 + 10, x1 - 0.5] : [x0 + 0.1, x0 + 7]) { const c = e > 0 ? hi - 0.2 : lo + 0.2; B(stone, x - 0.32, x + 0.32, c - 0.3, c + 0.42, 0, 9.86, 'td') }
      { const c = e > 0 ? lo + 0.9 : hi - 0.9; B(stone, x0 - 0.12, x0 + 0.52, c - 0.35, c + 0.35, 0, 9.86, 'td') }
      // the ring's end wall beside it
      B(brick, x1 - 0.05, x1 + (e > 0 ? 1.4 : 1.7), lo - 1.4, hi + 0.2, 0, LOW - 0.36, 'd')
    }
  }

  // ── The east front with the Marathon entrance (oranges, front1) ───────
  {
    const f = east.f, u0 = -49, u1 = 47, E0 = -8.6, E1 = 6.2, mid = (E0 + E1) / 2, W = 2.1
    const g: Frame = { ...f, o: [f.o[0] + f.n[0] * W, f.o[1] + f.n[1] * W] }
    for (const [a, b] of [[u0 + 0.5, E0 - 1.4], [E1 + 1.4, u1 - 0.5]]) {
      box(stone, f, a, b, -0.1, detail ? 0.95 : 0.7, 3.6, 3.9, 'b')
      if (!detail) { window(f, (a + b) / 2, b - a - 2, 0.6, 3); continue }
      const n = Math.round((b - a) / 6.6)
      for (let i = 0; i < n; i++) { const c = mix(a, b, (i + 0.5) / n); if (i) box(stone, f, mix(a, b, i / n) - 0.14, mix(a, b, i / n) + 0.14, -0.05, 0.75, 0, 3.62, 'btd'); if (i % 3 === 1) { door(f, c - 0.85, 1.4, 2.7); door(f, c + 0.85, 1.4, 2.7) } else { window(f, c - 0.95, 1.6, 1.2, 2.9); window(f, c + 0.95, 1.6, 1.2, 2.9) } }
      for (const c of [mix(a, b, 0.3), mix(a, b, 0.7)]) bar(stone, pt(f, c, 0.16, 3.9), pt(f, c, 0.16, 10.5), 0.14, 0.14, [f.n[0], f.n[1], 0])
    }
    // the block: brick, open below for the way through
    const D0 = mid - 3.3, D1 = mid + 3.3
    box(brick, f, E0, E1, -0.2, W, 4.4, 10.1, 'bd'); box(brick, f, E0, D0, -0.2, W, 0, 4.4, 'btd'); box(brick, f, D1, E1, -0.2, W, 0, 4.4, 'btd')
    face(dark, pt(f, D0, 0.1, 0), pt(f, D1, 0.1, 0), pt(f, D1, 0.1, 4.4), pt(f, D0, 0.1, 4.4), [f.n[0], f.n[1], 0]); face(brick, pt(f, D0, 0, 4.4), pt(f, D1, 0, 4.4), pt(f, D1, W, 4.4), pt(f, D0, W, 4.4), [0, 0, -1])
    box(stone, g, E0 - 1.6, E1 + 1.6, 0, 1.5, 4.4, 4.72); box(stone, g, E0 + 1.2, E1 - 1.2, 0.1, 0.9, 4.72, 5.12, 'bd')
    box(stone, f, E0 - 2.6, E0 + 0.6, -0.2, W + 0.9, 10.1, 10.4); box(stone, f, E1 - 0.6, E1 + 2.6, -0.2, W + 0.9, 10.1, 10.4)
    box(brick, f, E0 + 0.6, E1 - 0.6, -0.2, W - 0.25, 10.1, 10.45, 'bd')
    const n = 5, a = E0 + 1.1, b = E1 - 1.1
    for (let i = 0; i < n; i++) window(g, mix(a, b, (i + 0.5) / n), (b - a) / n - 0.5, 8.6, 9.95, 2)
    for (let i = 0; i <= n; i++) { const u = mix(a, b, i / n); box(stone, g, u - 0.16, u + 0.16, -0.5, 0.42, 8.3, detail ? 12.6 : 12.4); if (detail) for (const [z, w] of [[9.2, 0.58], [10.3, 0.58], [11.4, 0.58]]) box(stone, g, u - 0.16, u + 0.16, 0.4, w, z, z + 0.55, 'bs') }
    if (detail) {
      // the way through: gate posts, bars, and the two standing figures as plain blocks
      for (const e of [-1, 1]) { box(stone, g, mid + e * 3.75 - 0.35, mid + e * 3.75 + 0.35, -0.05, 0.65, 1.1, 3.7, 'bd'); box(brick, g, mid + e * 3.75 - 0.5, mid + e * 3.75 + 0.5, -0.05, 0.85, 0, 1.1, 'bd'); box(stone, f, mid + e * 2.9 - 0.12, mid + e * 2.9 + 0.12, 0.6, 0.9, 0, 4.4, 'td') }
      for (let i = 0; i <= 12; i++) { const u = mix(D0 + 0.55, D1 - 0.55, i / 12); box(stone, f, u - 0.04, u + 0.04, 0.5, 0.58, 0, 2.2, 'ds') }
      for (const z of [0.3, 1.9]) box(stone, f, D0 + 0.45, D1 - 0.45, 0.47, 0.61, z, z + 0.1, 'lr')
      for (const e of [-1, 1]) window(g, mid + e * 5.6, 1.9, 1.5, 3.4)
      rings(g, mid, 7.42, 0.39, 0.09)
      // "CITIUS–ALTIUS–FORTIUS", blue letters 6.8 m wide (oranges, 2008)
      const G = lettersOf('CITIUS-ALTIUS-FORTIUS'), K = 6.8 / G.width
      strokes(blue, G.paths.map((q) => q.map(([x, y]) => [x * K, y * 0.33] as Pt)), { width: 0.075, depth: 0.12, place: (x, y, w) => pt(g, mid - 3.4 + x, w - 0.02, 6.2 + y) })
    }
    // low houses at the stand's two ends
    for (const [c, l] of [[-51.6, 5], [49.8, 5]] as P2[]) { box(brick, f, c - l / 2, c + l / 2, -3.4, 1.6, 0, 3.1, 'td'); box(stone, f, c - l / 2 - 0.4, c + l / 2 + 0.4, -3.6, 2.2, 3.1, 3.4); if (detail) { const h: Frame = { ...f, o: [f.o[0] + f.n[0] * 1.6, f.o[1] + f.n[1] * 1.6] }; window(h, c - 1, 1.5, 1.2, 2.5); window(h, c + 1, 1.5, 1.2, 2.5) } }
  }
  /**
   * The five rings, the lower two 8 cm in front so nothing lies level. The
   * budget is six materials: blue, black and red are true, the yellow ring
   * is drawn in the pale stone and the green one in the dark finish.
   */
  function rings(f: Frame, u: number, z: number, r: number, w: number, back = false) {
    const n = 14, nn: V3 = [f.n[0], f.n[1], 0]
    for (const [k, part] of [blue, dark, red, stone, dark].entries()) {
      const cu = u + (k < 3 ? (k - 1) * 2.3 * r : (k - 3.5) * 2.3 * r), cz = z + (k < 3 ? 0 : -r), w0 = -0.03, w1 = k < 3 ? 0.13 : 0.21
      const q = (t: number, rr: number, ww: number) => pt(f, cu + Math.cos(t) * rr, ww, cz + Math.sin(t) * rr), d = (t: number, s: number): V3 => unit([f.t[0] * Math.cos(t) * s + nn[0], f.t[1] * Math.cos(t) * s + nn[1], Math.sin(t) * s])
      for (let i = 0; i < n; i++) {
        const a = (2 * Math.PI * i) / n, b = (2 * Math.PI * (i + 1)) / n
        soft(part, [q(a, r, w1), q(b, r, w1), q(b, r - w, w1), q(a, r - w, w1)], [d(a, 1), d(b, 1), d(b, -1), d(a, -1)])
        if (back) soft(part, [q(a, r, w0), q(b, r, w0), q(b, r - w, w0), q(a, r - w, w0)], [0, 1, 2, 3].map(() => [-nn[0], -nn[1], 0] as V3))
        soft(part, [q(a, r, w0), q(b, r, w0), q(b, r, w1), q(a, r, w1)], [d(a, 1), d(b, 1), d(b, 1), d(a, 1)]); soft(part, [q(a, r - w, w0), q(b, r - w, w0), q(b, r - w, w1), q(a, r - w, w1)], [d(a, -1), d(b, -1), d(b, -1), d(a, -1)])
      }
    }
  }

  // ── The scoreboard block over the north end (ov151, AHN) ──────────────
  {
    const f = frame(sk(0, 119.2), [1, -SKEW]), x0 = -10, x1 = 19.5, D = -3.9 // n points to the field (south)
    const z0 = 5.6, z1 = 19.45, r = 0.9
    box(brick, f, x0, x1, D, D + 1, z0, z1, 'ft'); box(brick, f, x0, x0 + 1.1, D + 1, 0, z0, z1, 'bt'); box(brick, f, x1 - 1.1, x1, D + 1, 0, z0, z1, 'bt')
    face(brick, pt(f, x0, D, z0), pt(f, x1, D, z0), pt(f, x1, 0, z0), pt(f, x0, 0, z0), [0, 0, -1])
    box(brick, f, x0 + 1.1, x1 - 1.1, D + 1, -0.15, z0, 14.2, 'bdlr')
    box(stone, f, x0 - 0.5, x1 + 0.5, D - 0.4, 0.7, z1, 19.85)
    const n: V3 = [f.n[0], f.n[1], 0]; face(stone, pt(f, x0 + 1.1, -r, 14.2), pt(f, x1 - 1.1, -r, 14.2), pt(f, x1 - 1.1, -r, z1), pt(f, x0 + 1.1, -r, z1), n)
    if (detail) {
      for (let i = 1; i < 11; i++) { const u = mix(x0 + 1.1, x1 - 1.1, i / 11); box(dark, f, u - 0.06, u + 0.06, -r - 0.05, -r + 0.1, 14.3, z1, 'bt') }
      for (const z of [15.5, 16.8, 18.1]) box(dark, f, x0 + 1.1, x1 - 1.1, -r - 0.05, -r + 0.16, z - 0.05, z + 0.05, 'blr')
      const b: Frame = frame(pt(f, 0, D, 0).slice(0, 2) as P2, [-f.t[0], -f.t[1]])
      box(stone, b, -x1 - 0.15, -x0 + 0.15, -0.1, 0.35, 7.3, 7.6)
      for (const u of [-17.6, -16.4, 6.9, 8.1]) window(b, u, 0.6, 5.95, 7, 1)
      for (const u of [1.6, 6, 13]) box(dark, f, u - 0.45, u + 0.45, -2.6, -1.4, 19.8, 20.6, 'd')
    }
    for (const u of detail ? [x0 + 0.5, -2.4, 4.75, 11.9, x1 - 0.5] : [x0 + 0.5, 4.75, x1 - 0.5]) box(stone, f, u - 0.3, u + 0.3, D + 0.2, D + 0.8, 0, z0 + 0.05, 'td')
  }

  // ── The floodlight masts ──────────────────────────────────────────────
  // Two legs that lean in over the first 9 m, a braced ladder, and from
  // 33.6 m the round-topped frame with three galleries of lamps (ov05).
  for (const m of MASTS) {
    const a = Math.atan2(m[1] - C[1], m[0] - C[0]), f = frame([m[0] + Math.cos(a) * 0.5, m[1] + Math.sin(a) * 0.5], [-Math.sin(a), Math.cos(a)]), at = (u: number, w: number, z: number) => pt(f, u, w, z), nV: V3 = [f.n[0], f.n[1], 0]
    const HW = 2.45, top = 37.4, L = detail ? 0.5 : 0.6
    for (const e of [-1, 1]) {
      bar(stone, at(e * (HW + 0.35), 1, detail ? 0 : 0.1), at(e * HW, 0, 8.7), L, L * 1.4, nV); bar(stone, at(e * HW, 0, 8.6), at(e * HW, 0, top), L, L * 1.2, nV)
      if (detail) bar(stone, at(e * (HW + 0.2), 1, 0.05), at(e * HW, -0.2, 8.7), 0.25, 0.25, nV)
    }
    const arch = detail ? 12 : 4
    for (let i = 0; i < arch; i++) { const p = (k: number) => at(-Math.cos((Math.PI * k) / arch) * HW, 0, top + Math.sin((Math.PI * k) / arch) * HW); bar(stone, p(i), p(i + 1), L * 1.2, L, nV) }
    const bays = detail ? 6 : 2
    for (let i = 0; i <= bays; i++) { const z = mix(8.7, 33.4, i / bays); bar(stone, at(-HW, 0, z), at(HW, 0, z), 0.24, 0.24, nV, false) }
    for (let i = 0; i < bays; i++) { const z = mix(8.7, 33.4, i / bays), y = mix(8.7, 33.4, (i + 1) / bays), k = 0.35; bar(stone, at(-HW, 0, z), at(-k, 0, y), 0.2, 0.2, nV, !detail); bar(stone, at(HW, 0, z), at(k, 0, y), 0.2, 0.2, nV, !detail) }
    for (const z of detail ? [33.6, 35.6, 37.6] : [33.6, 36.6]) {
      box(stone, f, -HW, HW, -1.1, 0.35, z, z + 0.16)
      if (detail) {
        for (const h of [0.95]) bar(stone, at(-HW, 0.3, z + h), at(HW, 0.3, z + h), 0.08, 0.08, nV)
        for (const u of [-1.5, 0, 1.5]) { box(dark, f, u - 0.42, u + 0.42, -1.15, -0.75, z + 0.3, z + 0.95, 's'); box(lamp, f, u - 0.36, u + 0.36, -1.23, -1.1, z + 0.36, z + 0.89, 'fs') }
        for (const u of [-0.9, 0.9]) box(dark, f, u - 0.05, u + 0.05, -1, -0.9, z + 0.1, z + 0.35, 'tds')
      } else { box(dark, f, -HW + 0.4, HW - 0.4, -1.2, -0.7, z + 0.3, z + 0.95); lamp.lens(at(0.6 - HW, -1.2, z + 0.62), at(HW - 0.6, -1.2, z + 0.62), 0.5, [-nV[0], -nV[1], 0]) }
    }
    if (detail) { // the ladder
      for (const u of [1.55, 1.95]) bar(stone, at(u, 0.32, 3), at(u, 0.32, 33.6), 0.08, 0.08, nV)
      for (let i = 0; i < 8; i++) { const z = mix(4.5, 32, i / 7); box(stone, f, 1.55, 1.95, 0.29, 0.35, z - 0.03, z + 0.03, 'lrs') }
    }
    // the brick piers and planter at its foot, on the end's side
    const e = (a > 0 && a < Math.PI / 2) || (a < -Math.PI / 2) ? 1 : -1, deg = ((a * 180) / Math.PI + 360) % 360
    const w = onWall(deg + (e * 5.2 * 180) / Math.PI / Math.hypot(m[0], m[1]), 0)
    box(brick, w, -0.75, 0.75, -0.2, 1.1, 0, 9.2, 'bd'); box(brick, w, -0.75 - e * 1.4, 0.75 - e * 1.4, -0.2, 0.9, 0, 7.4, 'bd'); if (detail) box(brick, w, -2.6 - e * 0.6, 2.6 - e * 0.6, 1.05, 3.3, 0, 1.7, 'd')
  }

  // ── The Marathon Tower, 11 m clear of the east front ──────────────────
  {
    const T = TOWER, side = (k: number): Frame => { const a = (k * Math.PI) / 2 + rad(-0.6); return frame([T[0], T[1]], [-Math.sin(a), Math.cos(a)]) }
    const E = side(0), sq = (part: Part, h: number, z0: number, z1: number, skip = '') => box(part, E, -h, h, -h, h, z0, z1, skip)
    sq(brick, 2.6, 0, 6.5, 'd'); sq(brick, 2.2, 6.5, 9.2, 'd')
    sq(detail ? stone : glass, 1.45, 9.2, 35.9, 'd')
    for (let k = 0; k < 4; k++) {
      const f = side(k), c = 1.1
      box(brick, f, -c, c, 1.3, 1.92, 9.2, 35.8, 'bd') // a brick slab on each face; the corners between are glazed
      box(stone, f, -1.15, 1.15, 1.1, 3.2, 36.15, 36.5) // the four balcony slabs
      if (!detail) continue
      box(stone, f, 1.75, 2.75, 1.75, 2.75, 9.15, 9.42) // corner corbels at the foot
      for (const e of [-1, 1]) for (let i = 0; i < 11; i++) {
        const z = mix(9.7, 33.4, i / 10.0) + 0.1
        // glazing in the corner slots, a small stone shelf between storeys
        if (i === 0) box(glass, f, Math.min(e * 1.04, e * 1.38), Math.max(e * 1.04, e * 1.38), 1.4, 1.53, z, 35.4, 'b')
        if (e > 0) box(stone, f, 1.12, 1.8, 1.12, 1.8, z + 2.02, z + 2.2)
      }
      // rails round the slabs
      for (const h of [1.05]) bar(stone, pt(f, -1.05, 3.1, 36.5 + h), pt(f, 1.05, 3.1, 36.5 + h), 0.08)
      for (const u of [-1.05, 1.05]) { bar(stone, pt(f, u, 3.1, 36.45), pt(f, u, 3.1, 37.6), 0.08, 0.08, [0, 1, 0]); bar(stone, pt(f, u, 1.2, 37.5), pt(f, u, 3.1, 37.5), 0.08) }
      // the slanted plates over the balconies
      for (const u of [-0.62, 0.62]) for (const [z, dz] of [[38, -0.95], [39.1, 0.95]]) bar(stone, pt(f, u, 1, z), pt(f, u, 2.35, z + dz), 0.3, 0.9, [f.n[0] * -dz, f.n[1] * -dz, 1.35])
      box(stone, f, -0.55, 0.55, 1.1, 1.55, 38.3, 39.6)
    }
    sq(stone, 1.25, 35.9, 40, 'd'); sq(stone, 0.95, 40, 41.7, 'd')
    if (!detail) for (let k = 0; k < 4; k++) box(stone, side(k), -0.8, 0.8, 1.2, 2.1, 38, 39.4)
    lathe(stone, T, [[0.5, 41.7], [0.5, 42.7], [0.95, 43], [1.55, 43.7], [1.8, 44.4], [1.72, 45], [1.45, 45.1], [1.1, 44.6], [0, 44.4]], detail ? 20 : 10)
    if (detail) { for (let k = 0; k < 4; k++) box(stone, side(k), -0.22, 0.22, 0.4, 1.15, 42.35, 42.7); rings({ ...E, o: pt(E, 0, 1.92, 0).slice(0, 2) as P2 }, 0, 35.45, 0.6, 0.13, true) }
  }

  const flood = (p: V3, _n: V3) => (Math.hypot(p[0] - TOWER[0], p[1] - TOWER[1]) < 4.5 && p[2] > 35 ? 0.9 : 0)
  return [
    { part: brick, material: finish('olympic-brick', 0xa5725a) },
    { part: stone, material: { ...finish('olympic-stone', 0xdfdacf), floodlight: flood } },
    { part: glass, material: { ...PALETTE.window } },
    { part: lamp, material: FLOODLIGHT },
    { part: dark, material: finish('olympic-dark', 0x59616b, 0.7) },
    { part: red, material: finish('olympic-red', 0xc4382d, 0.8) },
    { part: blue, material: finish('olympic-blue', 0x3b7fc0, 0.8) },
  ].filter((p) => p.part.triangles > 0) as { part: Part; material: Swatch }[]
}

/** The letters of the motto: a thin even sans, as mounted on the entrance. */
function lettersOf(text: string): { paths: Pt[][]; width: number } {
  const G: Record<string, [number, (p: Pen) => void]> = {
    C: [0.95, (p) => { p.moveTo([0.75, 0.95]).lineTo([0.25, 0.95]).lineTo([0.08, 0.75]).lineTo([0.08, 0.25]).lineTo([0.25, 0.05]).lineTo([0.75, 0.05]) }],
    I: [0.35, (p) => { p.moveTo([0.1, 0]).lineTo([0.1, 1]) }],
    T: [0.95, (p) => { p.moveTo([0.02, 0.95]).lineTo([0.76, 0.95]); p.moveTo([0.39, 0.95]).lineTo([0.39, 0]) }],
    U: [1, (p) => { p.moveTo([0.08, 1]).lineTo([0.08, 0.25]).lineTo([0.25, 0.05]).lineTo([0.6, 0.05]).lineTo([0.77, 0.25]).lineTo([0.77, 1]) }],
    S: [0.95, (p) => { p.moveTo([0.74, 0.95]).lineTo([0.08, 0.95]).lineTo([0.08, 0.52]).lineTo([0.74, 0.48]).lineTo([0.74, 0.05]).lineTo([0.06, 0.05]) }],
    A: [1.05, (p) => { p.moveTo([0.04, 0]).lineTo([0.44, 1]); p.moveTo([0.84, 0]).lineTo([0.44, 1]); p.moveTo([0.2, 0.32]).lineTo([0.68, 0.32]) }],
    L: [0.8, (p) => { p.moveTo([0.08, 1]).lineTo([0.08, 0.05]).lineTo([0.65, 0.05]) }],
    F: [0.85, (p) => { p.moveTo([0.7, 0.95]).lineTo([0.08, 0.95]).lineTo([0.08, 0]); p.moveTo([0.08, 0.5]).lineTo([0.6, 0.5]) }],
    O: [1.1, (p) => { p.moveTo([0.25, 0.05]).lineTo([0.65, 0.05]).lineTo([0.85, 0.27]).lineTo([0.85, 0.73]).lineTo([0.65, 0.95]).lineTo([0.25, 0.95]).lineTo([0.05, 0.73]).lineTo([0.05, 0.27]).lineTo([0.25, 0.05]) }],
    R: [0.95, (p) => { p.moveTo([0.08, 0]).lineTo([0.08, 0.95]).lineTo([0.68, 0.95]).lineTo([0.68, 0.48]).lineTo([0.08, 0.45]); p.moveTo([0.4, 0.45]).lineTo([0.72, 0]) }],
    '-': [0.8, (p) => { p.moveTo([0.1, 0.45]).lineTo([0.6, 0.45]) }],
  }
  const pen = new Pen(); let x = 0
  for (const ch of text) { const g = new Pen(); G[ch][1](g); pen.add(g, x); x += G[ch][0] }
  return { paths: pen.paths, width: x }
}

// ── Write ───────────────────────────────────────────────────────────────
if (import.meta.main) {
  for (const detail of [false, true]) {
    const parts = build(detail).filter((p) => p.part.triangles), triangles = parts.reduce((s, p) => s + p.part.triangles, 0)
    const glb = writeGlb('Olympisch Stadion', parts, { frame: 'Y up, -Z north, +X east; metres; ground anchor', anchor: [52.343488, 4.85408], bearing: 346.9 })
    const out = new URL(`../models/${ID}${detail ? '.detail' : ''}.glb`, import.meta.url).pathname
    await Bun.write(out, glb)
    console.log(parts.map((p) => `${p.material.name}: ${p.part.triangles}`).join(', '))
    console.log(`${out}: ${triangles} triangles, ${glb.length} bytes`)
    if (parts.length > materialLimit(parts.map((p) => p.material.name), detail) || triangles > (detail ? 40_000 : 5500) || glb.length > (detail ? 1_460_000 : 250_000)) throw new Error(`${ID}: over budget`)
  }
}
