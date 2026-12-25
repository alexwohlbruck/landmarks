/**
 * Bremen Hauptbahnhof (Hubert Stier, opened 1889): the brick entrance hall with
 * its arched gable between two pylons, the low links and end pavilions, two
 * stair turrets, and the train shed standing against the back, open for the
 * trains.
 *
 * Frame: x to the right of the main front, y into the station, z up, metres;
 * turned by the bearing 38.1. Origin on the hall's axis, 68.7 m behind the
 * front wall. z 0 is the lowest ground of the footprint (the forecourt); the
 * tracks lie about 4 m higher, so shed supports and walls run down to 0 and
 * the train openings begin at 10.5 to 13 m.
 *
 * Measured: plan from OSM (relation/3340527 and its parts, ODbL) and the LoD2
 * model; shed length and width, courts, skylights, glazed lantern and roof
 * walks from the 2023 orthophoto; heights from the LoD2 model and a camera
 * solved on JoachimKohler-HB's view of 2025; widths, bays and heights of the
 * front from Alvesgaspar's photo (25.3 px/m).
 * Estimated: flanks of the end pavilions, partly known from one photo of 2016
 * and otherwise repeated from the front; the stage division of the shed ends;
 * the wall facing the platforms (regular bays, no open photo shows it whole).
 * Simplified: figures, spandrel reliefs and coats of arms are blocked out; the
 * dark red brick courses appear only as shallow bands on the pylons.
 * Simplified: the four platforms under the train shed are plain slabs, outlines
 * from OpenStreetMap, height estimated from the map's ground; their stairs down
 * to the tunnel are closed. The shed ends' pale edges and eaves girders are
 * painted steel and share the sandstone, so that they do not light up at night.
 * Left out: platform roofs and tracks, the 20th-century building on
 * the Buergerweide side, shop signs and the DB sign.
 *
 * Sources: LoD2 building model and DOP20 orthophoto 2023, Landesamt
 * GeoInformation Bremen (CC BY 4.0); OpenStreetMap; and photos from Wikimedia
 * Commons:
 *   Alvesgaspar, CC BY-SA 3.0:
 *     Bremen October 2012-12.jpg
 *   Daniel Schwen, CC BY-SA 4.0:
 *     Bremen Hbf pano.jpg
 *   JoachimKohler-HB, CC BY-SA 4.0:
 *     Bremen Hauptbahnhof Empfangsgebäude (2025).jpg
 *     Bremen Hauptbahnhof (2013).jpg
 *     Bremen Hbf - Teilansicht des Empfangsgebäudes (2016).jpg
 *     Bremen Hbf Fassadendetail Bremer Wappen (2023).jpg
 *     Bremen Hbf Fassadendetail Reichsadler, Uhr, Merkur (2023).jpg
 *     Bremen Hbf Fassadendetail Schifffahrt (2023).jpg
 *     Bremen Hbf Fassadendetail Eisenbahn (2023).jpg
 *   Freddy2001, CC BY-SA 4.0:
 *     Bremen Hbf front.jpg
 *   Olga Ernst, CC BY-SA 4.0:
 *     Train sheds at Bremen Hbf.jpg
 *   Hwyrd, CC BY-SA 4.0:
 *     Bremen HBF Nacht.jpg
 *   Thomas Kniess, CC BY-SA 4.0:
 *     Bremen Hauptbahnhof mit Umsteigebahnhof bei Nacht.jpg (the shed ends are dark)
 *   Godewind, CC BY-SA 3.0:
 *     Bremen Hauptbahnhof - Allegorie Eisenbahnverkehr (2013).jpg
 *     Bremen Hauptbahnhof - Eckpfeiler links (2013).jpg
 *     Bremen Hauptbahnhof - Eckpfeiler rechts (2013).jpg
 */
import { Part, type V3, type MaterialSpec } from './mesh'
import { PALETTE, finish } from './palette'
import { Pen, strokes } from './lettering'
import { type XY, type Face, face, rect, poly, triangulate, makeKit, save } from './bremen-baumwollboerse'
import { dropHidden } from './bremen-hidden'

const YF = -68.7 // wall of the hall front
const YS = -29.4 // station wall under the train shed's south eave
const SX = 65.5 // half length of the train shed
const HX = 18.1 // hall side walls
const RZ = -3.2, RO = 26.5 // centre and radius of the gable arc (crown 23.3)
const PX0 = 46.1, PX1 = 61.4, PX2 = 65.0 // end pavilions
const PY0 = -60.2, PY1 = -35.0
const LY0 = -56.6, LY1 = -40.2 // link buildings

const on = (cx: number, cz: number, r: number, a: number): XY => [cx + r * Math.cos(a), cz + r * Math.sin(a)]
const range = (n: number) => Array.from({ length: n }, (_: unknown, i: number) => i)

function build(detail: boolean) {
  const brick = new Part(), stone = new Part(), roof = new Part(), win = new Part(), glass = new Part(), white = new Part()
  const K = makeKit(detail, stone, win, roof), { flat, fbox, box, plate, lathe, limb, reveal } = K
  const D = <T,>(a: T, b: T): T => (detail ? a : b)

  // ===== helpers ==============================================================
  /** Flat polygon with holes at depth d on a face. */
  const pane = (p: Part, F: Face, pts: XY[], d: number, holes: XY[][] = []) => { for (const t of triangulate(pts, holes)) poly(p, t.map(([s, h]: XY) => F.P(s, h, d)), F.N) }
  /** An arched opening's outline: feet z0, springing zs, top zt (circle through the feet of the arch). */
  function arch(c: number, hw: number, z0: number, zs: number, zt: number, n: number): XY[] {
    const rise = zt - zs, r = (hw * hw + rise * rise) / (2 * rise), cz = zt - r, a = Math.asin(Math.min(1, hw / r)), A = rise > hw - 1e-6 ? Math.PI / 2 : a
    const p: XY[] = z0 < zs - 1e-6 ? [[c - hw, z0], [c + hw, z0]] : []
    for (const i of range(n + 1)) { const t = Math.PI / 2 - A + (2 * A * i) / n; p.push(on(c, cz, r, t)) }
    return p
  }
  /** A curved band between radii r0 < r1 and angles a0 < a1 (per radius), from depth d0 out to d1. skip: i(nner) o(uter) e(nds). */
  function band(p: Part, F: Face, cx: number, cz: number, r0: number, r1: number, a0: number, a1: number, n: number, d0: number, d1: number, skip = '', b0 = a0, b1 = a1, back = false) {
    const A = range(n + 1).map((i: number) => on(cx, cz, r0, a0 + ((a1 - a0) * i) / n)), B = range(n + 1).map((i: number) => on(cx, cz, r1, b0 + ((b1 - b0) * i) / n))
    const V = (a: number, b: number): V3 => [F.t[0] * a, F.t[1] * a, b]
    for (const i of range(n)) {
      const m = a0 + ((a1 - a0) * (i + 0.5)) / n, q = [A[i], A[i + 1], B[i + 1], B[i]]
      poly(p, q.map(([s, h]: XY) => F.P(s, h, d1)), F.N)
      if (back) poly(p, q.map(([s, h]: XY) => F.P(s, h, d0)), [-F.N[0], -F.N[1], 0])
      if (!skip.includes('o')) poly(p, [F.P(...B[i], d0), F.P(...B[i + 1], d0), F.P(...B[i + 1], d1), F.P(...B[i], d1)], V(Math.cos(m), Math.sin(m)))
      if (!skip.includes('i')) poly(p, [F.P(...A[i], d0), F.P(...A[i + 1], d0), F.P(...A[i + 1], d1), F.P(...A[i], d1)], V(-Math.cos(m), -Math.sin(m)))
    }
    if (!skip.includes('e')) for (const [i, k] of [[0, 1], [n, -1]] as XY[]) { const a = i ? a1 : a0; poly(p, [F.P(...A[i], d0), F.P(...B[i], d0), F.P(...B[i], d1), F.P(...A[i], d1)], V(Math.sin(a) * k, -Math.cos(a) * k)) }
  }
  /** Half-round band on two jambs (feet at z0). */
  function hood(p: Part, F: Face, c: number, z0: number, zs: number, r0: number, r1: number, n: number, d0: number, d1: number, skip = '') {
    band(p, F, c, zs, r0, r1, 0, Math.PI, n, d0, d1, skip + 'e')
    if (z0 < zs - 1e-6) for (const k of [-1, 1]) fbox(p, F, c + (k < 0 ? -r1 : r0), c + (k < 0 ? -r0 : r1), z0, zs, d0, d1, 'kt')
  }
  /** Segmental band matching `arch` with rise. */
  function segHood(p: Part, F: Face, c: number, hw: number, zs: number, zt: number, g0: number, g1: number, n: number, d0: number, d1: number) {
    const rise = zt - zs, r = (hw * hw + rise * rise) / (2 * rise), a = Math.asin(hw / r)
    band(p, F, c, zt - r, r + g0, r + g1, Math.PI / 2 - a, Math.PI / 2 + a, n, d0, d1)
  }
  function corbels(p: Part, F: Face, s0: number, s1: number, z0: number, z1: number, step: number, w: number, d: number, d0 = 0) {
    if (!detail) { fbox(p, F, s0, s1, z0 + (z1 - z0) * 0.45, z1, d0, d0 + d, 'kt'); return }
    const n = Math.max(1, Math.round((s1 - s0) / step))
    for (const i of range(n)) { const c = s0 + ((s1 - s0) * (i + 0.5)) / n; wedge(p, F, c - w / 2, c + w / 2, z0, z1, d0, d0 + d) }
  }
  /** A bracket: a slope from the wall up and out, with its two cheeks. */
  function wedge(p: Part, F: Face, a: number, b: number, z0: number, z1: number, d0: number, d1: number) {
    const T: V3 = [F.t[0], F.t[1], 0]; poly(p, [F.P(a, z0, d0), F.P(b, z0, d0), F.P(b, z1, d1), F.P(a, z1, d1)], [F.N[0], F.N[1], -0.5])
    poly(p, [F.P(a, z0, d0), F.P(a, z1, d1), F.P(a, z1, d0)], [-T[0], -T[1], 0]); poly(p, [F.P(b, z0, d0), F.P(b, z1, d1), F.P(b, z1, d0)], T)
  }
  /** Prism between two rectangles (pedestals, plinths). */
  function frustum(p: Part, cx: number, cy: number, ax: number, ay: number, z0: number, bx: number, by: number, z1: number, top = true) {
    const R = (x: number, y: number, z: number): V3[] => [[cx - x, cy - y, z], [cx + x, cy - y, z], [cx + x, cy + y, z], [cx - x, cy + y, z]]
    const A = R(ax, ay, z0), B = R(bx, by, z1), N: V3[] = [[0, -1, 0.2], [1, 0, 0.2], [0, 1, 0.2], [-1, 0, 0.2]]
    for (const i of range(4)) poly(p, [A[i], A[(i + 1) % 4], B[(i + 1) % 4], B[i]], N[i])
    if (top) poly(p, B, [0, 0, 1])
  }
  /** A small pyramid stud on a face. */
  const stud = (p: Part, F: Face, q: XY, r: number, d0: number, d1: number) => { for (const i of range(4)) { const a = (Math.PI * i) / 2, m = a + Math.PI / 4; poly(p, [F.P(...on(q[0], q[1], r, a), d0), F.P(...on(q[0], q[1], r, a + Math.PI / 2), d0), F.P(q[0], q[1], d1)], [F.t[0] * Math.cos(m) + F.N[0] * 0.5, F.t[1] * Math.cos(m) + F.N[1] * 0.5, Math.sin(m)]) } }
  const ball = (p: Part, x: number, y: number, z: number, r: number, n = D(6, 5), k = 1) => lathe(p, x, y, D([[0, z - r * k], [r * 0.75, z - r * 0.66 * k], [r, z], [r * 0.75, z + r * 0.66 * k], [0, z + r * k]], [[0, z - r * k], [r, z], [0, z + r * k]]) as [number, number][], n, { top: false })
  /** A small stone finial. */
  const finial = (x: number, y: number, z: number, h: number, r = 0.32) => lathe(stone, x, y, D([[r, z], [r * 0.45, z + h * 0.3], [r * 0.95, z + h * 0.52], [0, z + h]], [[r, z], [r * 0.7, z + h * 0.5], [0, z + h]]) as [number, number][], 4, { top: false })
  /** A seated allegory with a smaller companion, facing south; k = side of the companion. */
  function group(x: number, y: number, z: number, k: number) {
    const L = (a: V3, b: V3, r0: number, r1: number, n = D(5, 4)) => limb(stone, [x + a[0] * k, y + a[1], z + a[2]], [x + b[0] * k, y + b[1], z + b[2]], r0, r1, n)
    const B = (a: V3, r: number, kz = 1) => ball(stone, x + a[0] * k, y + a[1], z + a[2], r, D(6, 5), kz)
    box(stone, x - 1.15, x + 1.15, y - 0.95, y + 0.95, z, z + 0.25, 'b')
    if (detail) L([-0.15, 0.35, 0.2], [-0.1, 0.25, 1.15], 0.72, 0.55) // seat and draped hips
    if (!detail) { box(stone, x - 0.75, x + 0.75, y - 1.0, y + 0.1, z + 0.25, z + 1.3, 'b'); L([-0.1, 0.1, 1.2], [-0.1, 0.05, 2.3], 0.6, 0.34); B([-0.1, 0.02, 2.5], 0.32, 1.15); L([0.9 * 1, -0.3, 0.25], [0.9, -0.25, 1.5], 0.32, 0.2); return }
    L([-0.4, -0.75, 1.0], [-0.35, -0.7, 0.2], 0.27, 0.34); L([0.12, -0.8, 1.05], [0.2, -0.75, 0.2], 0.27, 0.36) // shins under the robe
    L([-0.3, 0.2, 1.05], [-0.4, -0.72, 1.05], 0.34, 0.27); L([0.05, 0.2, 1.05], [0.12, -0.78, 1.1], 0.34, 0.27) // thighs
    L([-0.12, 0.25, 1.0], [-0.1, 0.12, D(2.05, 2.35)], 0.5, D(0.44, 0.3)); B([-0.1, 0.02, 2.5], 0.27, 1.2) // torso, head
    if (detail) { L([-0.1, 0.1, 2.0], [-0.1, 0.05, 2.4], 0.16, 0.13); L([-0.5, 0.1, 1.98], [-0.85, -0.25, 1.45], 0.17, 0.13); L([-0.85, -0.25, 1.45], [-0.6, -0.75, 1.25], 0.13, 0.1); L([0.3, 0.1, 1.98], [0.75, -0.1, 1.6], 0.17, 0.13); L([0.75, -0.1, 1.6], [0.85, -0.45, 1.75], 0.13, 0.1); L([-0.1, 0.3, 2.0], [-0.5, 0.75, 0.3], 0.5, 0.6); B([-0.1, 0.05, 2.78], 0.2, 0.7) }
    // companion
    L([0.8, -0.35, 0.2], [0.8, -0.2, 1.1], 0.34, 0.26); B([0.8, -0.28, 1.48], 0.2, 1.15)
    if (detail) { L([0.8, -0.2, 1.05], [0.8, -0.22, 1.35], 0.24, 0.12); L([0.62, -0.2, 1.1], [0.3, -0.5, 1.2], 0.1, 0.08); L([0.98, -0.2, 1.1], [1.02, -0.6, 0.8], 0.1, 0.08); L([-0.95, -0.4, 0.25], [-0.95, -0.35, 0.95], 0.3, 0.2) }
  }
  /** Low hipped roof over a rectangle, ridge along x (or y) between r0 and r1. */
  function hip(x0: number, x1: number, y0: number, y1: number, z0: number, z1: number, r0: number, r1: number, along: 'x' | 'y') {
    const cx = (x0 + x1) / 2, cy = (y0 + y1) / 2, A: V3[] = [[x0, y0, z0], [x1, y0, z0], [x1, y1, z0], [x0, y1, z0]]
    const P: V3 = along === 'x' ? [r0, cy, z1] : [cx, r0, z1], Q: V3 = along === 'x' ? [r1, cy, z1] : [cx, r1, z1]
    if (along === 'x') { poly(roof, [A[0], A[1], Q, P], [0, -1, 2]); poly(roof, [A[2], A[3], P, Q], [0, 1, 2]); poly(roof, [A[1], A[2], Q], [1, 0, 2]); poly(roof, [A[3], A[0], P], [-1, 0, 2]) }
    else { poly(roof, [A[1], A[2], Q, P], [1, 0, 2]); poly(roof, [A[3], A[0], P, Q], [-1, 0, 2]); poly(roof, [A[0], A[1], P], [0, -1, 2]); poly(roof, [A[2], A[3], Q], [0, 1, 2]) }
  }
  /** Glazing bars across a pane at depth d. */
  const bars = (p: Part, F: Face, c: number, hw: number, zs: number[], top: number, vs: number[], z0: number, d: number, w = 0.09) => {
    if (!detail) return
    for (const z of zs) fbox(p, F, c - hw, c + hw, z - w / 2, z + w / 2, d, d + 0.08, 'klr')
    for (const v of vs) fbox(p, F, c + v - w / 2, c + v + w / 2, z0, top, d, d + 0.1, 'kb')
  }

  // ===== the hall front =========================================================
  const F = face([0, YF], [1, YF]) // s = x
  const NA = D(14, 7), NW = D(12, 6)
  const bays = [-10.4, -3.05, 3.05, 10.4]
  const aOf = (r: number, x = 15.5): [number, number] => { const a = Math.acos(x / r); return [a, Math.PI - a] }
  {
    const top = range(D(27, 11)).map((i: number) => { const [a, b] = aOf(25.6); return on(0, RZ, 25.6, a + ((b - a) * i) / (D(27, 11) - 1)) })
    const holes: XY[][] = []
    if (detail) for (const c of bays) { holes.push(rect(c - 2.15, c + 2.15, 5.9, 10.7)); holes.push(arch(c, 2.15, 0.05, 2.9, 4.25, 10)) }
    for (const c of [-10.4, 10.4]) holes.push(arch(c, 3.0, 11.14, 12.2, 15.2, NA))
    holes.push(arch(0, 5.3, 11.14, 12.4, 17.7, D(22, 11)))
    pane(brick, F, [[-15.5, 0], [15.5, 0], ...top], 0, holes)

    // the gable's arched crown, from the top down
    const ring = (p: Part, r0: number, r1: number, d0: number, d1: number, skip = '', back = false) => { const [a, b] = aOf(r0), [c, d] = aOf(r1); band(p, F, 0, RZ, r0, r1, a, b, D(26, 10), d0, d1, skip + 'e', c, d, back) }
    { const [a, b] = aOf(26.32), [c, d] = aOf(26.5); band(stone, F, 0, RZ, 26.32, 26.5, a, b, D(26, 10), -0.75, 0.55, '', c, d, true) }
    ring(brick, 25.6, 26.32, -0.7, 0.3, 'oi', true)
    { const [a, b] = aOf(25.15), [c, d] = aOf(25.6); band(stone, F, 0, RZ, 25.15, 25.6, a, b, D(26, 10), 0, 0.92, '', c, d) }
    if (detail) ring(stone, 23.95, 24.15, 0, 0.2)
    if (detail) ring(brick, 22.35, 22.55, 0, 0.3)
    if (detail) ring(stone, 21.75, 22.35, 0, 0.36); else ring(stone, 21.7, 22.35, 0, 0.1, 'i')
    if (!detail) ring(brick, 24.35, 25.15, 0, 0.55, 'o')
    if (detail) {
      const tooth = (r0: number, r1: number, n: number, w: number, d0: number, d1: number, p: Part) => { const [a, b] = aOf(r0, 15.2); for (const i of range(n)) { const m = a + ((b - a) * (i + 0.5)) / n, h = w / r0 / 2; band(p, F, 0, RZ, r0, r1, m - h, m + h, 1, d0, d1, r0 === 22.55 ? 'i' : 'o') } }
      tooth(24.3, 25.15, 40, 0.38, 0, 0.62, brick) // big brackets
      tooth(22.55, 22.85, 42, 0.36, 0, 0.28, brick) // dentils
      tooth(25.62, 26.32, 25, 0.26, 0.3, 0.5, stone) // piers of the parapet
      const [a, b] = aOf(26, 15.0); for (const i of range(24)) stud(brick, F, on(0, RZ, 25.97, a + ((b - a) * (i + 1)) / 25), 0.22, 0.3, 0.5)
      ring(brick, 24.15, 24.3, 0, 0.1)
    }
    // stone field between the arches
    const R = 21.75
    const zAt = (x: number) => { const o = Math.abs(Math.abs(x) - 10.4) < 3.9 ? 12.2 + Math.sqrt(3.9 * 3.9 - (Math.abs(x) - 10.4) ** 2) : 0, c = Math.abs(x) < 6.45 ? 12.4 + Math.sqrt(6.45 * 6.45 - x * x) : 0; return Math.max(o, c, 12.3) }
    const xs = [...new Set([...range(D(43, 21)).map((i: number) => -15.45 + (30.9 * i) / D(42, 20)), -14.3, -14.25, -14.0, 14.0, 14.25, 14.3, -6.5, 6.5, -6.42, 6.42, -6.2, 6.2].map((x: number) => Math.round(x * 1000) / 1000))].sort((a: number, b: number) => a - b)
    const tz = (x: number) => RZ + Math.sqrt(R * R - x * x)
    for (const i of range(xs.length - 1)) { const [x0, x1] = [xs[i], xs[i + 1]], q: XY[] = [[x0, Math.min(zAt(x0), tz(x0))], [x1, Math.min(zAt(x1), tz(x1))], [x1, tz(x1)], [x0, tz(x0)]]; if (q[3][1] - q[0][1] + q[2][1] - q[1][1] > 0.02) poly(stone, q.map(([s, h]: XY) => F.P(s, h, 0.1)), F.N) }
  }

  // arches and windows of the upper storey
  const lunette = (c: number, d: number) => { // three lights behind two stone posts
    pane(win, F, arch(c, 2.3, 11.2, 12.2, 14.5, NW), d - 0.35)
    for (const s of [-1.02, 1.02]) { fbox(stone, F, c + s - 0.17, c + s + 0.17, 11.2, 13.95, d - 0.35, d + 0.05, D('kb', 'ktb')); if (detail) { fbox(stone, F, c + s - 0.24, c + s + 0.24, 13.2, 13.4, d - 0.3, d + 0.12, 'k'); fbox(stone, F, c + s - 0.24, c + s + 0.24, 11.2, 11.5, d - 0.3, d + 0.12, 'kb') } }
    bars(brick, F, c, 1.95, [12.2], 14.2, [0], 11.2, d - 0.35); bars(brick, F, c, 1.6, [13.2], 0, [], 0, d - 0.35)
  }
  for (const c of [-10.4, 10.4]) {
    hood(stone, F, c, 12.2, 12.2, 3.68, 3.9, NA, 0, D(0.42, 0.32), D('', 'i'))
    hood(brick, F, c, 11.2, 12.2, 3.0, 3.68, NA, 0, 0.26, 'o')
    const h = arch(c, 3.0, 11.14, 12.2, 15.2, NA); reveal(brick, F, h, -0.35, 0)
    band(brick, F, c, 12.2, 2.12, 3.14, 0, Math.PI, NW, -0.7, -0.35, 'oe'); for (const k of [-1, 1]) fbox(brick, F, c + (k < 0 ? -3.0 : 2.12), c + (k < 0 ? -2.12 : 3.0), 11.2, 12.2, -0.7, -0.35, D('kt', k < 0 ? 'ktbl' : 'ktbr'))
    lunette(c, -0.35)
    if (detail) { for (const i of range(13)) stud(brick, F, on(c, 12.2, 2.81, (Math.PI * (i + 0.5)) / 13), 0.17, -0.35, -0.14) }
    keystone(c, 14.75, 16.35, 0.36)
  }
  function keystone(c: number, z0: number, z1: number, w: number, d = 0.6) {
    plate(stone, F, [[c - w * 0.7, z0], [c + w * 0.7, z0], [c + w, z1], [c - w, z1]], 0, d)
    if (detail) { fbox(stone, F, c - w * 1.25, c + w * 1.25, z1, z1 + 0.18, 0, d + 0.15, 'k'); const P = F.P(c, 0, d); ball(stone, P[0], P[1], (z0 + z1) / 2 + 0.05, w * 0.62, 6, 1.25) }
  }
  { // the great arch over the two middle bays
    hood(stone, F, 0, 12.4, 12.4, 6.2, 6.45, D(22, 11), 0, D(0.5, 0.36), D('', 'i'))
    hood(brick, F, 0, 11.2, 12.4, 5.3, 6.2, D(22, 11), 0, 0.3, 'o')
    const N = D(22, 11); reveal(brick, F, arch(0, 5.3, 11.14, 12.4, 17.7, N), -0.8, 0)
    if (detail) { for (const i of range(25)) stud(brick, F, on(0, 12.4, 5.43, (Math.PI * (i + 0.5)) / 25), 0.16, 0.3, 0.5) }
    keystone(0, 17.5, 19.27, 0.52, 0.85)
    pane(win, F, arch(0, 5.3, 12.2, 12.4, 17.7, N), -0.8)
    // brick field with the two inner arches
    const lim = (p: XY): XY => { const h = 12.4 + Math.sqrt(Math.max(0, 5.3 * 5.3 - p[0] * p[0])); return [p[0], Math.min(p[1], h)] }
    const pts: XY[] = [[-5.3, 11.2], [5.3, 11.2], [5.3, 12.4]], S = D(16, 9)
    for (const c of [3.05, -3.05]) for (const i of range(S + 1)) { const p = on(c, 12.2, 2.95, (Math.PI * i) / S); if (Math.abs(p[0]) < 5.29) pts.push(lim(p)) }
    pts.push([-5.3, 12.4])
    pane(brick, F, pts, -0.4, [-3.05, 3.05].map((c: number) => arch(c, 2.12, 11.2 + 1e-3, 12.2, 14.32, NW)))
    for (let i = 2; i < pts.length - 1; i++) { const [a, b] = [pts[i], pts[i + 1]]; poly(brick, [F.P(...a, -0.8), F.P(...b, -0.8), F.P(...b, -0.4), F.P(...a, -0.4)], [b[1] - a[1], 0, -(b[0] - a[0])]) }
    for (const c of [-3.05, 3.05]) {
      band(brick, F, c, 12.2, 2.12, 2.4, 0, Math.PI, NW, D(-0.75, -0.4), -0.28, D('e', 'oe'))
      for (const k of [-1, 1]) if (c * k < 0 || detail) fbox(brick, F, c + (k < 0 ? -2.4 : 2.12), c + (k < 0 ? -2.12 : 2.2), 11.2, 12.2, -0.75, -0.28, 'kt')
      if (detail) hood(stone, F, c, 12.2, 12.2, 2.72, 2.9, 1, -0.4, -0.395, 'oi')
      lunette(c, -0.4)
      if (detail) plate(stone, F, [[c - 0.24, 14.35], [c + 0.24, 14.35], [c + 0.34, 15.3], [c - 0.34, 15.3]], -0.4, 0)
    }
    // the clock
    const cz = 15.75, disc = (r: number, n: number): XY[] => range(n).map((i: number) => on(0, cz, r, (2 * Math.PI * (i + 0.5)) / n))
    plate(brick, F, disc(1.72, D(20, 12)), -0.8, 0.02)
    if (detail) band(brick, F, 0, cz, 1.4, 1.6, 0, 2 * Math.PI, 20, 0.02, 0.16, 'e')
    plate(white, F, disc(1.34, D(20, 12)), 0.02, 0.1)
    if (detail) for (const i of range(12)) { const a = (Math.PI * i) / 6; K.bar(roof, F, on(0, cz, i % 3 ? 1.05 : 0.95, a), on(0, cz, 1.22, a), 0.09, 0.1, 0.165, true) }
    K.bar(roof, F, [0, cz - 0.12], [0.0, cz + 1.08], D(0.09, 0.14), 0.1, 0.165, true); K.bar(roof, F, on(0, cz, 0.12, -Math.PI * 1.2), on(0, cz, 0.72, -Math.PI * 0.2), D(0.13, 0.18), 0.1, 0.2, true)
    // the crest below it, on the middle pier
    const P = F.P(0, 0, 0)
    plate(stone, F, [[-0.3, 11.9], [0.3, 11.9], [0.62, 12.7], [0.55, 13.5], [0, 13.95], [-0.55, 13.5], [-0.62, 12.7]], -0.4, 0.45)
    if (detail) { ball(stone, P[0], P[1] - 0.45, 13.0, 0.38, 6); ball(stone, P[0], P[1] - 0.4, 13.65, 0.24, 6); for (const k of [-1, 1]) { limb(stone, [k * 0.3, YF - 0.4, 12.6], [k * 0.75, YF - 0.3, 13.25], 0.2, 0.08); limb(stone, [k * 0.25, YF - 0.4, 12.3], [k * 0.6, YF - 0.35, 12.0], 0.16, 0.08) } }
  }

  // paired windows of the main storey, and the entrances
  for (const c of bays) {
    if (!detail) { pane(stone, F, rect(c - 2.15, c + 2.15, 5.8, 10.85), 0.06); for (const s of [-1.05, 1.05]) pane(win, F, arch(c + s, 0.82, 6.25, 9.35, 10.15, 5), 0.12); pane(win, F, arch(c, 2.15, 0.05, 2.9, 4.25, 5), 0.06) }
    else {
    reveal(brick, F, rect(c - 2.15, c + 2.15, 5.9, 10.7), -0.25, 0)
    const w = [-1.05, 1.05].map((s: number) => arch(c + s, 0.8, 6.25, 9.35, 10.15, D(10, 6)))
    pane(stone, F, rect(c - 2.15, c + 2.15, 5.9, 10.7), -0.25, w)
    for (const s of [-1.05, 1.05]) {
      reveal(stone, F, arch(c + s, 0.8, 6.25, 9.35, 10.15, D(10, 6)), -0.5, -0.25)
      pane(win, F, arch(c + s, 0.8, 6.25, 9.35, 10.15, D(10, 6)), -0.5)
      bars(brick, F, c + s, 0.8, [7.25, 8.3, 9.35], 10.1, [0], 6.25, -0.5, 0.08)
      if (detail) { hood(stone, F, c + s, 9.35, 9.35, 0.8, 1.02, 7, -0.25, -0.08, 'i'); fbox(stone, F, c + s - 0.13, c + s + 0.13, 10.1, 10.55, -0.25, 0.05, 'k') }
    }
    if (detail) {
      const P = F.P(c, 0, -0.18); lathe(stone, P[0], P[1], [[0.24, 6.1], [0.24, 6.35], [0.17, 6.45], [0.15, 9.0], [0.26, 9.1], [0.26, 9.35]], 6)
      for (const k of [-1, 1]) fbox(stone, F, c + k * 2.0 - 0.13, c + k * 2.0 + 0.13, 6.1, 9.35, -0.25, -0.1, 'k')
      for (const s of [-1.05, 1.05]) fbox(brick, F, c + s - 0.8, c + s + 0.8, 5.15, 5.65, 0, 0.09, 'k')
    }
    fbox(stone, F, c - 2.2, c + 2.2, 5.75, 6.1, -0.25, 0.22, 'k')
    }
    fbox(stone, F, c - 2.2, c + 2.2, 10.85, 11.2, -0.7, 0.3, D('k', 'klr'))
    // entrance: glazed segmental arch under a curved canopy
    const E = arch(c, 2.15, 0.05, 2.9, 4.25, D(10, 6))
    if (detail) { reveal(brick, F, E, -0.7, 0); pane(win, F, E, -0.7) }
    bars(roof, F, c, 2.15, [2.45], 3.6, [-1.1, 1.1], 0.05, -0.7, 0.11); bars(roof, F, c, 1, [], 4.2, [0], 2.45, -0.7, 0.11)
    if (detail) segHood(stone, F, c, 2.95, 4.3, 5.55, -0.22, 0, D(8, 6), 0, 0.3)
    const hw = Math.abs(c) > 5 ? 3.45 : 2.95, n = D(8, 5), rise = 1.45, r = (hw * hw + rise * rise) / (2 * rise), a = Math.asin(hw / r), cz = 5.05 - r
    band(roof, F, c, cz, r - 0.18, r, Math.PI / 2 - a, Math.PI / 2 + a, n, 0, 3.0)
    if (detail) {
      band(roof, F, c, cz, r - 0.34, r + 0.05, Math.PI / 2 - a, Math.PI / 2 + a, n, 2.95, 3.12)
      for (const k of [-1, 1]) { limb(roof, F.P(c + k * (hw - 0.25), 7.6, 0.5), F.P(c + k * (hw - 0.15), 3.72, 2.8), 0.045, 0.045, 4); fbox(roof, F, c + k * (hw - 0.25) - 0.13, c + k * (hw - 0.25) + 0.13, 7.4, 7.8, 0, 0.56, '') }
    }
  }

  // piers between the bays
  const pier = (s: number, w: number, eagle: boolean) => {
    fbox(stone, F, s - w - 0.12, s + w + 0.12, 0, 0.95, 0, 0.62, 'kb')
    fbox(brick, F, s - w, s + w, 0.95, 10.85, 0, 0.45, 'ktb')
    if (detail) fbox(brick, F, s - w - 0.35, s + w + 0.35, 0.95, 10.85, 0, 0.08, 'ktb')
    fbox(stone, F, s - w - 0.1, s + w + 0.1, 4.45, 4.8, 0, 0.62, 'k')
    if (detail) { for (const i of range(5)) fbox(brick, F, s - w + ((2 * w - 0.2) * i) / 4, s - w + ((2 * w - 0.2) * i) / 4 + 0.2, 10.35, 10.85, 0.45, 0.65, 'kt'); fbox(brick, F, s - w - 0.05, s + w + 0.05, 4.2, 4.45, 0, 0.53, 'k') }
    fbox(stone, F, s - w - 0.25, s + w + 0.25, 10.85, 11.2, 0, 0.8, 'k')
    if (detail) { fbox(brick, F, s - w * 0.9, s + w * 0.9, 11.2, 11.85, 0, 0.6, 'k'); fbox(stone, F, s - w, s + w, 11.85, 12.05, 0, 0.72, 'k') } else fbox(brick, F, s - w * 0.9, s + w * 0.9, 11.2, 12.05, 0, 0.6, 'kb')
    if (!eagle) return
    // winged wheel on the pier
    const y = YF - 0.4, W = (k: number): XY[] => [[s + k * 0.15, 12.1], [s + k * 0.45, 12.3], [s + k * 0.95, 13.2], [s + k * 0.55, 13.1], [s + k * 0.2, 12.95]]
    for (const k of [-1, 1]) plate(stone, F, W(k), 0.15, 0.55, false)
    if (!detail) { fbox(stone, F, s - 0.35, s + 0.35, 12.05, 12.95, 0, 0.75, 'kb'); return }
    ball(stone, s, y, 12.55, 0.4, 6); if (detail) { ball(stone, s, y - 0.12, 13.02, 0.2, 6); fbox(stone, F, s - 0.75, s + 0.75, 12.05, 12.25, 0, 0.6, 'kb') }
  }
  pier(0, 0.82, false); for (const k of [-1, 1]) { pier(k * 6.73, 0.98, true); pier(k * 14.0, 0.95, true) }
  if (detail) for (const k of [-1, 1]) for (const [a, b] of [[7.98, 8.25], [4.95, 5.5], [12.55, 12.8]] as XY[]) fbox(stone, F, Math.min(k * a, k * b), Math.max(k * a, k * b), 10.85, 11.2, 0, 0.3, 'k')
  if (detail) for (const k of [-1, 1]) fbox(stone, F, Math.min(k * 5.7, k * 1.05), Math.max(k * 5.7, k * 1.05), 10.6, 10.85, 0, 0.14, 'k')

  // the two spandrel reliefs: seafaring with an oar, a ship's prow and a billowing cloth on the left,
  // the railway as a youth on a winged wheel with a dragon on the right
  for (const k of [-1, 1]) {
    const L = (a: XY, b: XY, r0: number, r1: number, d = 0.3) => limb(stone, F.P(k * a[0], a[1], d), F.P(k * b[0], b[1], d), r0, r1, D(5, 4)), X = (q: XY[]): XY[] => q.map(([s, z]: XY): XY => [k * s, z])
    const h = F.P(k * 6.55, 0, 0.45); L([6.85, 16.25], [6.6, 17.3], 0.38, 0.42, 0.34); ball(stone, h[0], h[1], 17.85, 0.29, D(6, 5), 1.15)
    if (k < 0) {
      L([6.9, 16.2], [7.75, 16.35], 0.44, 0.36, 0.45); L([7.75, 16.35], [7.1, 14.75], 0.42, 0.5, 0.36); if (detail) L([6.95, 16.0], [6.85, 14.6], 0.42, 0.34, 0.25) // robed legs
      if (!detail) continue
      L([6.3, 17.35], [5.75, 17.2], 0.16, 0.12, 0.4); L([5.75, 17.2], [5.85, 17.8], 0.12, 0.09, 0.42); L([6.95, 17.3], [7.95, 17.35], 0.16, 0.1, 0.42); L([7.55, 18.0], [8.5, 15.6], 0.08, 0.1, 0.42); L([6.6, 17.45], [6.55, 17.7], 0.16, 0.14, 0.42)
      plate(stone, F, X([[8.1, 15.75], [8.8, 16.05], [9.5, 16.3], [9.95, 16.95], [9.6, 16.95], [9.2, 16.75], [8.4, 16.55], [8.05, 16.4]]), 0.1, 0.38); L([9.6, 16.4], [9.9, 17.0], 0.14, 0.2, 0.36); plate(stone, F, X([[8.75, 17.0], [9.4, 17.1], [9.3, 17.75], [8.9, 17.5]]), 0.1, 0.26)
      for (const [a, b, w] of [[[5.9, 17.85], [4.9, 18.25], 0.24], [[4.9, 18.25], [4.1, 18.55], 0.18], [[5.8, 17.65], [4.7, 17.95], 0.2]] as [XY, XY, number][]) L(a, b, w, w * 0.6, 0.26)
    } else {
      band(stone, F, 7.55, 15.35, 0.62, 0.84, 0, 2 * Math.PI, D(16, 8), 0.1, 0.46, 'e')
      L([6.85, 16.2], [7.75, 16.45], 0.36, 0.26, 0.55); L([7.75, 16.45], [8.35, 15.7], 0.24, 0.15, 0.55); L([6.9, 16.15], [7.35, 15.3], 0.36, 0.25, 0.55); L([7.35, 15.3], [7.2, 14.3], 0.22, 0.14, 0.55)
      if (!detail) continue
      for (const i of range(3)) { const a = (Math.PI * i) / 3 + 0.2; K.bar(stone, F, on(7.55, 15.35, 0.65, a), on(7.55, 15.35, 0.65, a + Math.PI), 0.1, 0.1, 0.32) }
      L([6.25, 17.3], [5.75, 16.75], 0.17, 0.12, 0.42); L([5.75, 16.75], [5.9, 17.4], 0.12, 0.09, 0.42); L([6.95, 17.3], [7.6, 16.95], 0.17, 0.12, 0.42); L([7.6, 16.95], [8.2, 17.15], 0.12, 0.09, 0.45); L([6.6, 17.45], [6.58, 17.7], 0.16, 0.14, 0.42)
      plate(stone, F, X([[6.1, 17.55], [5.4, 18.2], [4.3, 18.5], [4.0, 18.25], [4.9, 17.9], [5.6, 17.3]]), 0.1, 0.36); L([4.2, 18.35], [3.7, 18.5], 0.16, 0.08, 0.28)
      for (const [a, b, w] of [[[8.1, 16.0], [8.5, 16.9], 0.24], [[8.5, 16.9], [9.1, 16.75], 0.24], [[9.1, 16.75], [9.6, 16.35], 0.22], [[9.6, 16.35], [10.3, 16.75], 0.2], [[10.3, 16.75], [10.75, 16.6], 0.2]] as [XY, XY, number][]) L(a, b, w, w * 0.92, 0.3)
    }
  }

  if (detail) { // HAUPTBAHNHOF along the arc, a wide sans-serif
    const G: Record<string, [Pen, number]> = {
      H: [new Pen().moveTo([0, 0]).lineTo([0, 1]).moveTo([0.62, 0]).lineTo([0.62, 1]).moveTo([0, 0.5]).lineTo([0.62, 0.5]), 0.62],
      A: [new Pen().moveTo([0, 0]).lineTo([0.36, 1]).lineTo([0.72, 0]).moveTo([0.13, 0.33]).lineTo([0.59, 0.33]), 0.72],
      U: [new Pen().moveTo([0, 1]).lineTo([0, 0.3]).arc([0.3, 0.3], Math.PI, 7).lineTo([0.6, 1]), 0.6],
      P: [new Pen().moveTo([0, 0]).lineTo([0, 1]).lineTo([0.25, 1]).arc([0.25, 0.74], -Math.PI, 6).lineTo([0, 0.48]), 0.5],
      T: [new Pen().moveTo([0.3, 0]).lineTo([0.3, 1]).moveTo([0, 1]).lineTo([0.6, 1]), 0.6],
      B: [new Pen().moveTo([0, 0]).lineTo([0, 1]).lineTo([0.24, 1]).arc([0.24, 0.76], -Math.PI, 5).lineTo([0, 0.52]).moveTo([0.24, 0.52]).arc([0.24, 0.26], -Math.PI, 5).lineTo([0, 0]), 0.5],
      N: [new Pen().moveTo([0, 0]).lineTo([0, 1]).lineTo([0.62, 0]).lineTo([0.62, 1]), 0.62],
      O: [new Pen().circle([0.45, 0.5], 0.45, 0.5, 14), 0.9],
      F: [new Pen().moveTo([0, 0]).lineTo([0, 1]).lineTo([0.48, 1]).moveTo([0, 0.52]).lineTo([0.42, 0.52]), 0.48],
    }
    const word = [...'HAUPTBAHNHOF'], cap = 1.0, r0 = 22.98, gap = (18.2 - word.reduce((s: number, c: string) => s + G[c][1] * cap, 0)) / (word.length - 1)
    let u = -9.1
    for (const c of word) {
      const [pen, w] = G[c], m = Math.PI / 2 - (u + (w * cap) / 2) / 23.5, O = on(0, RZ, r0, m), e: XY = [Math.sin(m), -Math.cos(m)], n: XY = [Math.cos(m), Math.sin(m)]
      strokes(white, pen.paths, { width: 0.15, depth: 0.16, place: (x: number, y: number, d: number): V3 => F.P(O[0] + e[0] * (x - w / 2) * cap + n[0] * y * cap, O[1] + e[1] * (x - w / 2) * cap + n[1] * y * cap, 0.16 + d), back: true })
      u += w * cap + gap
    }
    { const [a, b] = [Math.PI / 2 - 9.4 / 23.5, Math.PI / 2 + 9.4 / 23.5]; for (const r of [23.45]) band(roof, F, 0, RZ, r - 0.04, r + 0.04, a, b, 8, 0, 0.16, '') }
  }

  // ===== the corner pylons ========================================================
  for (const k of [-1, 1]) {
    const c = k * 17.6, y0 = YF - 1.5, y1 = -66.0, cy = (y0 + y1) / 2, hy = (y1 - y0) / 2
    const sides = (p: Part, hx: number, g: number, z0: number, z1: number, cap = false) => {
      const [x0, x1, a, b] = [c - hx - g, c + hx + g, y0 - g, y1 + g]
      box(p, x0, x1, a, b, z0, z1, cap ? '' : 'tb')
    }
    sides(stone, 2.2, 0.18, 0, 0.95, true); sides(brick, 2.2, 0, 0.95, 10.75)
    sides(stone, 2.2, 0.16, 4.45, 4.8, true); if (detail) sides(brick, 2.2, 0.08, 4.15, 4.45, true)
    sides(stone, 2.2, 0.28, 10.75, 11.2, true); sides(brick, 2.02, -0.02, 11.2, 16.9)
    if (detail) sides(stone, 2.02, 0.06, 11.65, 11.85, true)
    sides(stone, 2.2, 0.32, 16.95, 17.45, true)
    const S = face([c - 2.02, y0 + 0.02], [c + 2.02, y0 + 0.02]), O = k > 0 ? face([c + 2.02, y0 + 0.02], [c + 2.02, y1 - 0.02]) : face([c - 2.02, y1 - 0.02], [c - 2.02, y0 + 0.02])
    const I = k > 0 ? face([c - 2.02, YF], [c - 2.02, y0 + 0.02]) : face([c + 2.02, y0 + 0.02], [c + 2.02, YF])
    for (const G of [S, O, I]) { corbels(brick, G, 0.02, G.L - 0.02, 16.1, 16.95, 0.5, 0.26, 0.24); if (detail) { fbox(brick, G, 0, G.L, 15.85, 16.05, 0, 0.1, 'k') } }
    const S2 = face([c - 2.2, y0], [c + 2.2, y0]); if (detail) corbels(brick, S2, 0.05, 4.35, 10.35, 10.75, 0.55, 0.26, 0.18)
    // medallion with a coat of arms
    const m = 2.02, mz = 14.0
    for (const A of detail ? [S, O] : [S]) {
      plate(stone, A, rect(m - 1.18, m + 1.18, mz - 1.18, mz + 1.18), 0, 0.12)
      band(stone, A, m, mz, 0.82, 1.06, 0, 2 * Math.PI, D(14, 8), 0.12, D(0.34, 0.2), D('e', 'ie'))
      plate(stone, A, [[m - 0.48, mz + 0.55], [m - 0.52, mz - 0.05], [m, mz - 0.68], [m + 0.52, mz - 0.05], [m + 0.48, mz + 0.55]], 0.12, 0.26)
      if (!detail) continue
      if (k < 0) { // the key of Bremen, slanting across the shield
        const B = (a: XY, b: XY, w: number) => K.bar(stone, A, [m + a[0], mz + a[1]], [m + b[0], mz + b[1]], w, 0.26, 0.4)
        B([0.22, -0.34], [-0.14, 0.26], 0.13); B([-0.36, 0.2], [0.02, 0.42], 0.24); const P = A.P(m + 0.25, 0, 0.3); ball(stone, P[0], P[1], mz - 0.38, 0.17, 6)
      } else { fbox(stone, A, m - 0.3, m + 0.3, mz - 0.25, mz + 0.1, 0.26, 0.4, 'k'); for (const e of [-0.24, 0, 0.24]) fbox(stone, A, m + e - 0.09, m + e + 0.09, mz + 0.1, mz + 0.38, 0.26, 0.4, 'k') }
      for (const [a, b] of [[-1, -1], [1, -1], [1, 1], [-1, 1]] as XY[]) { stud(stone, A, [m + a * 0.98, mz + b * 0.98], 0.17, 0.12, 0.28) }
    }
    // a small round-headed light near the ground
    { const h = arch(2.2, 0.28, 1.7, 2.7, 2.98, D(6, 4)); if (detail) hood(stone, S2, 2.2, 1.6, 2.7, 0.28, 0.46, 6, 0, 0.1); pane(win, S2, h, 0.06) }
    if (detail) for (const z of [2.4, 3.4, 5.9, 7.4, 8.9]) sides(brick, 2.2, 0.14, z, z + 0.22, true)
    // pedestal and figures
    frustum(stone, c, cy, 2.1, hy + 0.05, 17.45, 2.0, hy - 0.05, 18.15); frustum(stone, c, cy, 1.95, 1.85, 18.15, 1.4, 1.35, 18.85); frustum(stone, c, cy, 1.4, 1.35, 18.85, 1.32, 1.28, 19.75, false); frustum(stone, c, cy, 1.55, 1.5, 19.75, 1.5, 1.45, 20.05); poly(stone, [[c - 1.55, cy - 1.5, 19.75], [c + 1.55, cy - 1.5, 19.75], [c + 1.55, cy + 1.5, 19.75], [c - 1.55, cy + 1.5, 19.75]], [0, 0, -1])
    group(c, cy, 20.05, k)
    // the hall's side wall behind it
    const W = k > 0 ? face([HX, y1 - 0.3], [HX, YS + 0.3]) : face([-HX, YS + 0.3], [-HX, y1 - 0.3])
    poly(brick, [W.P(0, 0), W.P(W.L, 0), W.P(W.L, 17.45), W.P(0, 17.45)], W.N)
    fbox(stone, W, 0, W.L, 16.95, 17.45, -0.4, 0.3, ''); if (detail) { corbels(brick, W, 0.3, W.L - 0.3, 16.3, 16.95, 0.85, 0.38, 0.22); fbox(stone, W, 0, W.L, 10.85, 11.1, 0, 0.12, 'k') }
    for (const i of range(5)) { // five three-light lunettes, as at the front
      const y = -62.3 + 6.75 * i, q = k > 0 ? y - (y1 - 0.3) : YS + 0.3 - y
      if (detail) {
        pane(win, W, arch(q, 2.0, 11.2, 12.2, 14.2, 10), 0.06); hood(brick, W, q, 11.2, 12.2, 2.0, 2.75, 10, 0, 0.28, 'o'); hood(stone, W, q, 12.2, 12.2, 2.75, 2.95, 10, 0, 0.36, 'i')
        for (const e of [-0.95, 0.95]) fbox(stone, W, q + e - 0.14, q + e + 0.14, 11.2, 13.9, 0.06, 0.2, 'ktb')
        plate(stone, W, [[q - 0.2, 14.3], [q + 0.2, 14.3], [q + 0.3, 15.4], [q - 0.3, 15.4]], 0, 0.5)
        bars(brick, W, q, 1.9, [12.2, 13.2].slice(0, 1), 14, [0], 11.2, 0.06)
      } else { pane(win, W, arch(q, 2.0, 11.2, 12.2, 14.2, 6), 0.06); band(brick, W, q, 12.2, 2.0, 2.75, 0, Math.PI, 5, 0, 0.25, 'ie') }
      if (i < 4 && detail) fbox(brick, W, k > 0 ? q + 2.95 : q - 3.8, k > 0 ? q + 3.8 : q - 2.95, 9.9, 16.3, 0, 0.2, 'ktb')
    }
    // the brick pier where the hall meets the shed
    box(brick, k > 0 ? 16.4 : -19.4, k > 0 ? 19.4 : -16.4, -30.4, -27.6, 16.4, 22.8, ''); box(stone, k > 0 ? 16.2 : -19.6, k > 0 ? 19.6 : -16.2, -30.6, -27.4, 22.8, 23.3, '')
  }

  // ===== the hall's vault ==========================================================
  /** The great shed's roof line, south to north: a flat arc with flicked-up eaves. */
  const SHED: XY[] = [[-28.4, 17.8], [-26.4, 18.65], [-24.5, 20.2], [-22.6, 21.95], ...range(D(17, 8)).map((i: number): XY => { const u = -23.2 + (46.4 * i) / D(16, 7); return [2.6 + u, -1.9 + Math.sqrt(34.6 * 34.6 - u * u)] }), [27.8, 21.95], [29.7, 20.2], [31.6, 18.65], [33.6, 17.7]]
  const N1 = D(20, 10), HR = 28.5, HZ = -5.55, hallZ = (x: number) => HZ + Math.sqrt(HR * HR - x * x)
  const hallA = (i: number) => { const a = Math.asin((HX - 0.05) / HR); return Math.PI / 2 - a + (2 * a * i) / N1 }
  const shedY = (z: number) => { for (let i = 0; i < SHED.length - 1; i++) if (z <= SHED[i + 1][1]) return SHED[i][0] + ((SHED[i + 1][0] - SHED[i][0]) * Math.max(0, z - SHED[i][1])) / (SHED[i + 1][1] - SHED[i][1]); return 0 }
  const u0: number[] = [0, 0]
  for (const i of range(N1)) {
    const a = hallA(i), b = hallA(i + 1), p = on(0, HZ, HR, a), q = on(0, HZ, HR, b), y = YF + 0.3, n = (t: number): V3 => [Math.cos(t), 0, Math.sin(t)]
    const e = (z: number) => shedY(z) + (z < 18.6 ? -0.5 : 0.25)
    const A: V3 = [p[0], y, p[1]], B: V3 = [q[0], y, q[1]], C: V3 = [q[0], e(q[1]), q[1]], E: V3 = [p[0], e(p[1]), p[1]]
    roof.tri(A, C, B, u0, u0, u0, [n(a), n(b), n(b)]); roof.tri(A, E, C, u0, u0, u0, [n(a), n(a), n(b)])
  }
  if (detail) { // standing seams, ridge strip and skylights
    for (const y of [-60.5, -52.5, -44.5]) for (const k of [-1, 1]) { const x = k * 3.1, z = hallZ(3.1); box(glass, x - 0.6, x + 0.6, y - 1.25, y + 1.25, z - 0.3, z + 0.35, 'b') }
    box(roof, -0.85, 0.85, YF + 0.3, -34.0, hallZ(0) - 0.2, hallZ(0) + 0.09, 'b')
  }
  return finishUp()

  function finishUp() {
    shed(); wings();
    const S = (part: Part, material: MaterialSpec) => ({ part, material })
    return [S(brick, finish('brick', 0xad6b55)), S(stone, finish('sandstone', 0xb3a48d)), S(roof, finish('roof-sheet', 0x8f948f)), S(win, PALETTE.window), S(glass, { ...PALETTE.glass, color: 0x8b9ba0 }), S(white, { name: 'neon-white', color: 0xe6e4dc, roughness: 0.6 })].filter((p: { part: Part }) => p.part.triangles > 0)
  }
  function shed() {
    const LX = SX, sides = [1, -1]
    const lowN = (p: XY[]) => (detail ? p : p.filter((_: XY, i: number) => i % 2 === 0 || i === p.length - 1))
    const big = SHED, north: XY[] = lowN([[33.6, 17.7], [35.3, 18.75], [37.2, 20.05], [39.6, 21.25], [42.2, 22.0], [44.95, 22.25], [47.7, 22.0], [50.3, 21.2], [52.6, 19.9], [54.6, 18.6], [56.4, 17.9]])
    const T = 0.55
    for (const P of [big, north]) {
      const nrm = P.map((_: XY, i: number): V3 => { const a = P[Math.max(0, i - 1)], b = P[Math.min(P.length - 1, i + 1)], l = Math.hypot(b[0] - a[0], b[1] - a[1]); return [0, -(b[1] - a[1]) / l, (b[0] - a[0]) / l] })
      for (const i of range(P.length - 1)) {
        const [a, b] = [P[i], P[i + 1]], q = (x: number, p: XY, d = 0): V3 => [x, p[0], p[1] - d]
        const N = [nrm[i], nrm[i + 1]], M = N.map((n: V3): V3 => [0, -n[1], -n[2]])
        roof.tri(q(-LX, a), q(LX, a), q(LX, b), u0, u0, u0, [N[0], N[0], N[1]]); roof.tri(q(-LX, a), q(LX, b), q(-LX, b), u0, u0, u0, [N[0], N[1], N[1]])
        roof.tri(q(-LX, a, T), q(LX, b, T), q(LX, a, T), u0, u0, u0, [M[0], M[1], M[0]]); roof.tri(q(-LX, a, T), q(-LX, b, T), q(LX, b, T), u0, u0, u0, [M[0], M[1], M[1]])
        for (const k of sides) poly(stone, [q(k * LX, a), q(k * LX, b), q(k * LX, b, T), q(k * LX, a, T)], [k, 0, 0])
      }
    }
    const e0 = SHED[0], e1 = north[north.length - 1]
    poly(roof, [[-LX, e0[0], e0[1] - T], [LX, e0[0], e0[1] - T], [LX, e0[0], e0[1]], [-LX, e0[0], e0[1]]], [0, -1, 0]); poly(roof, [[-LX, e1[0], e1[1] - T], [LX, e1[0], e1[1] - T], [LX, e1[0], e1[1]], [-LX, e1[0], e1[1]]], [0, 1, 0])
    const zP = (P: XY[], y: number) => { for (const i of range(P.length - 1)) if (y <= P[i + 1][0]) return P[i][1] + ((P[i + 1][1] - P[i][1]) * (y - P[i][0])) / (P[i + 1][0] - P[i][0]); return P[P.length - 1][1] }
    /** A solid bar between two points on a gable. */
    const slat = (p: Part, G: Face, a: XY, b: XY, w: number, d0: number, d1: number, back = false, ends = false) => {
      const l = Math.hypot(b[0] - a[0], b[1] - a[1]), nx = (-(b[1] - a[1]) / l) * (w / 2), nh = ((b[0] - a[0]) / l) * (w / 2), q: XY[] = [[a[0] + nx, a[1] + nh], [a[0] - nx, a[1] - nh], [b[0] - nx, b[1] - nh], [b[0] + nx, b[1] + nh]]
      if (!detail) { flat(p, G, q[0][0] === q[1][0] && q[0][1] === q[1][1] ? q : (q[0][0] * q[1][1] - q[1][0] * q[0][1] + q[1][0] * q[2][1] - q[2][0] * q[1][1] + q[2][0] * q[3][1] - q[3][0] * q[2][1] + q[3][0] * q[0][1] - q[0][0] * q[3][1] < 0 ? [...q].reverse() : q), d1); return }
      const V = (e: number, f: number): V3 => [G.t[0] * e, G.t[1] * e, f], at = (k: number, d: number) => G.P(q[k][0], q[k][1], d)
      poly(p, [at(0, d1), at(1, d1), at(2, d1), at(3, d1)], G.N); poly(p, [at(0, d0), at(3, d0), at(3, d1), at(0, d1)], V(nx, nh)); poly(p, [at(1, d0), at(2, d0), at(2, d1), at(1, d1)], V(-nx, -nh))
      if (ends) { poly(p, [at(0, d0), at(1, d0), at(1, d1), at(0, d1)], V(a[0] - b[0], a[1] - b[1])); poly(p, [at(2, d0), at(3, d0), at(3, d1), at(2, d1)], V(b[0] - a[0], b[1] - a[1])) }
      if (back) poly(p, [at(0, d0), at(1, d0), at(2, d0), at(3, d0)], [-G.N[0], -G.N[1], 0])
    }
    for (const k of sides) {
      const G = k > 0 ? face([LX, 0], [LX, 1]) : face([-LX, 1], [-LX, 0]), s = (y: number) => (k > 0 ? y : 1 - y), m = (p: XY): XY => [s(p[0]), p[1]]
      // the great gable: glazing behind a lattice arch, a girder at the eaves, a glazed apron below it
      const pane2: XY[] = [...big.map(([y, z]: XY): XY => [y, z - T + 0.05]), [33.4, 13.3], [-28.2, 13.3]]
      for (const [d, n] of [[-0.55, 1], [-0.72, -1]] as XY[]) for (const t of triangulate(pane2.map(m))) poly(glass, t.map(([a, z]: XY) => G.P(a, z, d)), [G.N[0] * n, 0, 0])
      poly(glass, [G.P(s(-28.2), 13.3, -0.72), G.P(s(-28.2), 13.3, -0.55), G.P(s(-28.2), 17.2, -0.55), G.P(s(-28.2), 17.2, -0.72)], [0, -1, 0])
      const inner = big.map(([y, z]: XY, i: number): XY => { const a = big[Math.max(0, i - 1)], b = big[Math.min(big.length - 1, i + 1)], l = Math.hypot(b[0] - a[0], b[1] - a[1]); return [y + ((b[1] - a[1]) / l) * 2.1, z - ((b[0] - a[0]) / l) * 2.1] }).filter(([y, z]: XY) => z > 17.9 && y > -27 && y < 32.4)
      for (const i of range(inner.length - 1)) slat(roof, G, m(inner[i]), m(inner[i + 1]), D(0.32, 0.5), -0.55, -0.2, true)
      if (detail) for (const i of range(16)) { // the lattice
        const t = (i: number) => { const u = -23.6 + (47.2 * i) / 16, r = 34.6, z = Math.sqrt(r * r - u * u); return [u / r, z / r] }, [a, b] = [t(i), t(i + 1)], Q = (n: number[], r: number): XY => [2.6 + n[0] * r, -1.9 + n[1] * r]
        slat(roof, G, m(Q(a, i % 2 ? 32.6 : 34.1)), m(Q(b, i % 2 ? 34.1 : 32.6)), 0.2, -0.5, -0.25, true)
      }
      for (const z of D([21.1, 24.3, 27.5], [22.6, 27.2])) { const ys = [-28, 33.2].map((y: number) => { let v = y; for (let t = 0; t < 400; t++) { if (zP(big, v) - T - 1.2 > z) break; v += y < 0 ? 0.1 : -0.1 } return v }); slat(roof, G, m([ys[0], z]), m([ys[1], z]), D(0.24, 0.4), -0.55, -0.3, false, true) }
      const nv = D(14, 7); for (const i of range(nv - 1)) { const y = -28.4 + (62 * (i + 1)) / nv; slat(roof, G, m([y, 13.4]), m([y, zP(big, y) - T]), D(0.2, 0.36), -0.55, D(-0.34, -0.35)) }
      const beam = (p: Part, y0: number, y1: number, z0: number, z1: number, d0: number, d1: number) => fbox(p, G, Math.min(s(y0), s(y1)), Math.max(s(y0), s(y1)), z0, z1, d0, d1, '')
      beam(stone, -27.6, 33.4, 17.45, 17.9, -0.9, 0.35); beam(roof, -28.3, 33.5, 12.95, 13.4, -0.95, 0.05)
      // the northern gable: steel plate with a wide glazed arch
      const sp: XY[] = [...north.map(([y, z]: XY): XY => [y, z - T + 0.05]), [56.4, 10.5], [33.8, 10.5]], h = arch(44.95, 9.75, 11.2, 11.3, 20.75, D(18, 10))
      const pts = sp.map(m), hm = h.map(m)
      for (const [d, n] of [[-0.1, 1], [-0.72, -1]] as XY[]) for (const t of triangulate(pts, [hm])) poly(roof, t.map(([a, z]: XY) => G.P(a, z, d)), [G.N[0] * n, 0, 0])
      reveal(roof, G, hm, -0.72, -0.1); for (const [d, n] of [[-0.4, 1], [-0.5, -1]] as XY[]) for (const t of triangulate(hm)) poly(glass, t.map(([a, z]: XY) => G.P(a, z, d)), [G.N[0] * n, 0, 0])
      poly(roof, [G.P(s(33.8), 10.5, -0.72), G.P(s(56.4), 10.5, -0.72), G.P(s(56.4), 10.5, -0.1), G.P(s(33.8), 10.5, -0.1)], [0, 0, -1])
      poly(roof, [G.P(s(33.8), 10.5, -0.72), G.P(s(33.8), 17.2, -0.72), G.P(s(33.8), 17.2, -0.1), G.P(s(33.8), 10.5, -0.1)], [0, -1, 0])
      for (const z of D([14.4, 17.6], [16])) { const w = Math.sqrt(9.6 * 9.6 - (z - 11.2) ** 2); slat(roof, G, m([44.95 - w, z]), m([44.95 + w, z]), D(0.14, 0.3), -0.42, -0.24) }
      const nn = D(10, 5); for (const i of range(nn - 1)) { const y = 35.2 + (19.5 * (i + 1)) / nn, z = 11.3 + Math.sqrt(Math.max(0, 9.5 * 9.5 - (y - 44.95) ** 2)); slat(roof, G, m([y, 11.2]), m([y, z]), D(0.14, 0.3), -0.42, -0.24) }
      if (detail) { beam(roof, 34, 56.4, 12.2, 12.32, 0.1, 0.2); for (const i of range(6)) { const y = 34.4 + i * 4.2; beam(roof, y, y + 0.1, 10.7, 12.2, 0.1, 0.2) } }
      beam(roof, 33.8, 56.5, 10.5, 10.75, -0.1, 0.35)
    }
    // the platforms: tracks 1, 2 and 3, 5 and 6, 7 and 8 (the map's ground reaches 4.1 m at the tracks)
    for (const [w0, w1, e0, e1] of [[YS + 0.6, -18.3, YS + 0.6, -18.5], [-10.9, -1.0, -11.3, -1.6], [15.9, 28.4, 15.5, 28.0], [36.8, 47.9, 36.8, 47.4]]) {
      const z = 4.9, p: XY[] = [[-LX, w0], [LX, e0], [LX, e1], [-LX, w1]], n: V3[] = [[0, -1, 0], [1, 0, 0], [0, 1, 0], [-1, 0, 0]]
      poly(stone, p.map(([x, y]: XY): V3 => [x, y, z]), [0, 0, 1])
      for (const i of range(4)) { const [a, b] = [p[i], p[(i + 1) % 4]]; poly(stone, [[a[0], a[1], 0], [b[0], b[1], 0], [b[0], b[1], z], [a[0], a[1], z]], n[i]) }
    }
    // supports between the two sheds, ribs under the roofs
    const nr = D(11, 6)
    for (const i of range(nr)) {
      const x = -LX + 0.5 + ((2 * LX - 1) * i) / (nr - 1)
      const w = i === 0 || i === nr - 1 ? 0.4 : 0.45
      const leg = (y: number) => { const lo: V3[] = [[x - w, y - 0.75, 0], [x + w, y - 0.75, 0], [x + w, y + 0.75, 0], [x - w, y + 0.75, 0]], hi: V3[] = [[x - w, y - 0.32, 17.3], [x + w, y - 0.32, 17.3], [x + w, y + 0.32, 17.3], [x - w, y + 0.32, 17.3]], N: V3[] = [[0, -1, 0], [1, 0, 0], [0, 1, 0], [-1, 0, 0]]; for (const j of range(4)) poly(roof, [lo[j], lo[(j + 1) % 4], hi[(j + 1) % 4], hi[j]], N[j]) }
      leg(33.6)
      if (!detail) continue
      if (i % 2 === 0 && i > 0 && i < nr - 1) for (const P of [big, north].map((q: XY[]) => q.filter((_: XY, j: number) => j % 2 === 0 || j === q.length - 1))) for (const j of range(P.length - 1)) { const [a, b] = [P[j], P[j + 1]], R = 1.35, c: V3[] = [[x - 0.17, a[0], a[1] - T], [x - 0.17, b[0], b[1] - T], [x - 0.17, b[0], b[1] - T - R], [x - 0.17, a[0], a[1] - T - R]], e = c.map(([, y, z]: V3): V3 => [x + 0.17, y, z]); poly(roof, c, [-1, 0, 0]); poly(roof, e, [1, 0, 0]); poly(roof, [c[2], c[3], e[3], e[2]], [0, (b[1] - a[1]) / (b[0] - a[0]), -1]) }
      for (const k of [-1, 1]) limb(roof, [x, 33.6 + k * 0.3, 11.5], [x, 33.6 + k * 4.2, k < 0 ? 18.2 : 19.0], 0.2, 0.2, 4)
      if (i < nr - 1) limb(roof, [x, 33.6, 16.2], [x + (2 * LX - 1) / (nr - 1), 33.6, 16.2], 0.22, 0.22, 4)
    }
    // the clad north wall
    const NW = face([LX, 56.4], [-LX, 56.4]), NI = face([-LX, 56.1], [LX, 56.1])
    for (const G of [NW, NI]) poly(roof, [G.P(0, 0), G.P(G.L, 0), G.P(G.L, 17.4), G.P(0, 17.4)], G.N)
    for (const k of sides) poly(roof, [[k * LX, 56.1, 0], [k * LX, 56.4, 0], [k * LX, 56.4, 17.4], [k * LX, 56.1, 17.4]], [k, 0, 0])
    const nb = D(20, 10); for (const i of range(nb)) { const c = (NW.L * (i + 0.5)) / nb, w = NW.L / nb / 2; pane(glass, NW, rect(c - w * 0.72, c + w * 0.72, 6.2, 16.2), 0.06); if (detail) { fbox(roof, NW, Math.max(0, c - w - 0.12), c - w + 0.12, 0, 17.3, 0, 0.3, 'kb'); pane(roof, NW, rect(c - 0.09, c + 0.09, 6.2, 16.2), 0.13) } }
    fbox(roof, NW, 0, NW.L, 10.9, 11.2, 0, 0.2, 'k')
    // glazed lantern along the northern roof
    const lan: XY[] = [[40.2, 21.2], [40.2, 22.0], [42.5, 22.55], [44.7, 22.75], [47, 22.55], [49, 22.0], [49, 21.2]]
    for (const i of range(6)) { const [a, b] = [lan[i], lan[i + 1]]; poly(i === 0 || i === 5 ? roof : glass, [[-51, a[0], a[1]], [51, a[0], a[1]], [51, b[0], b[1]], [-51, b[0], b[1]]], [0, -(b[1] - a[1]), b[0] - a[0]]) }
    for (const k of sides) for (const t of triangulate([...lan, [44.7, 21.85]])) poly(roof, t.map(([y, z]: XY): V3 => [k * 51, y, z]), [k, 0, 0])
    if (detail) { for (const i of range(13)) { const x = -50.9 + (101.8 * i) / 12; for (const j of [1, 2, 3, 4]) { const [a, b] = [lan[j], lan[j + 1]], q = (e: number, p: XY, h: number): V3 => [x + e, p[0], p[1] + h]; poly(roof, [q(-0.08, a, 0.1), q(0.08, a, 0.1), q(0.08, b, 0.1), q(-0.08, b, 0.1)], [0, 0, 1]); for (const e of [-0.08, 0.08]) poly(roof, [q(e, a, 0), q(e, b, 0), q(e, b, 0.1), q(e, a, 0.1)], [e, 0, 0]) } } box(roof, -51, 51, 44.5, 44.9, 22.6, 22.9, 'b')
      // inspection walks on the great roof
      for (const [y0, y1] of [[20.5, 32.5], [-14, -27]] as XY[]) { const z = zP(big, y0); box(roof, -48, 48, y0 - 0.12, y0 + 0.12, z - 0.4, z + 0.75, 'b'); for (const x of [-48, 48]) for (const i of range(3)) { const a = y0 + ((y1 - y0) * i) / 3, b = y0 + ((y1 - y0) * (i + 1)) / 3; limb(roof, [x, a, zP(big, a) + 0.3], [x, b, zP(big, b) + 0.3], 0.22, 0.22, 4) } }
      for (const x of [-42, -21, 0, 21, 42]) for (const y of [-6, 19]) box(roof, x - 0.45, x + 0.45, y - 0.45, y + 0.45, zP(big, y) - 0.5, zP(big, y) + 0.8, 'b')
    }
    // gutter between the station wall and the shed
    box(roof, -64.1, 64.1, -30.0, -28.3, 17.3, 17.75, '')
    // the station's wall towards the platforms
    const B = face([PX1, YS + 0.6], [-PX1, YS + 0.6]); platformWall(B)
    for (const k of sides) poly(brick, [[k * PX1, YS, 0], [k * PX1, YS + 0.6, 0], [k * PX1, YS + 0.6, 17.5], [k * PX1, YS, 17.5]], [k, 0, 0])
  }
  function platformWall(B: Face) {
    const n = D(18, 10), cs = range(n).map((i: number) => (B.L * (i + 0.5)) / n), hw = D(1.55, 2.0)
    pane(brick, B, rect(0, B.L, 0, 17.5), 0)
    for (const c of cs) {
      const h = arch(c, hw, 4.1, 8.55 - hw, 8.55, D(8, 4)); pane(win, B, h, 0.06)
      if (detail) { bars(brick, B, c, 1.55, [6.9], 8.4, [], 4.1, 0.06, 0.12); pane(win, B, arch(c, 1.85, 11.0, 12.9, 14.75, 8), 0.06) }
    }
    if (detail) for (const i of range(n + 1)) { const s = Math.max(0.5, Math.min(B.L - 0.5, (B.L * i) / n)); fbox(brick, B, s - 0.5, s + 0.5, 0, 16.8, 0, 0.35, 'kb') }
    fbox(stone, B, 0.1, B.L - 0.1, 9.3, 9.7, 0, 0.42, 'k')
  }
  function wings() {
    for (const k of [-1, 1]) link(k); 
    for (const k of [-1, 1]) { pavilion(k); turret(k * 60.9, -29.9); }
  }
  /** A face on side k: given for the east side, mirrored for the west. */
  function side(k: number, a: XY, b: XY): Face { return k > 0 ? face(a, b) : face([-b[0], b[1]], [-a[0], a[1]]) }
  /** A small arcaded or slotted parapet: niches cut into a brick band. */
  function parapet(G: Face, s0: number, s1: number, z0: number, z1: number, round: boolean, d = 0, e0 = 0, e1 = 0) { // e0, e1: how far the inner side runs on past the ends
    const step = D(round ? 1.35 : 1.8, 2.8), n = Math.max(1, Math.round((s1 - s0 - 0.3) / step)), w = D(round ? 0.44 : 0.52, 0.95), at = (i: number) => s0 + 0.15 + ((s1 - s0 - 0.3) * i) / n
    if (detail || d > 0 || G.L < 14) poly(brick, [G.P(s0 - e0, z0, d - 0.26), G.P(s1 + e1, z0, d - 0.26), G.P(s1 + e1, z1, d - 0.26), G.P(s0 - e0, z1, d - 0.26)], [-G.N[0], -G.N[1], 0])
    if (!detail) { pane(brick, G, rect(s0, s1, z0, z1), d); for (const i of range(n)) pane(roof, G, rect(at(i + 0.5) - w, at(i + 0.5) + w, z0 + 0.14, z1 - 0.14), d + 0.06); return }
    pane(roof, G, rect(s0, s1, z0, z1), d - 0.2)
    for (const i of range(n + 1)) { // posts; the arcade's ones spread into the arches at the top
      const a = i ? at(i - 0.5) + w : s0, b = i < n ? at(i + 0.5) - w : s1, zs = z1 - 0.42, zt = z1 - 0.12, T: V3 = [G.t[0], G.t[1], 0], c0 = i ? a - w * 0.6 : a, c1 = i < n ? b + w * 0.6 : b
      if (!round) { fbox(brick, G, a, b, z0, z1, d - 0.2, d, 'ktb'); continue }
      poly(brick, [G.P(a, z0, d), G.P(b, z0, d), G.P(b, zs, d), G.P(a, zs, d)], G.N); poly(brick, [G.P(a, zs, d), G.P(b, zs, d), G.P(c1, zt, d), G.P(c1, z1, d), G.P(c0, z1, d), G.P(c0, zt, d)], G.N)
      if (i) { poly(brick, [G.P(a, z0, d - 0.2), G.P(a, zs, d - 0.2), G.P(a, zs, d), G.P(a, z0, d)], [-T[0], -T[1], 0]); poly(brick, [G.P(a, zs, d - 0.2), G.P(c0, zt, d - 0.2), G.P(c0, zt, d), G.P(a, zs, d)], [-T[0], -T[1], -1]) }
      if (i < n) { poly(brick, [G.P(b, z0, d - 0.2), G.P(b, zs, d - 0.2), G.P(b, zs, d), G.P(b, z0, d)], T); poly(brick, [G.P(b, zs, d - 0.2), G.P(c1, zt, d - 0.2), G.P(c1, zt, d), G.P(b, zs, d)], [T[0], T[1], -1]) }
    }
    if (round) for (const i of range(n)) fbox(brick, G, at(i + 0.5) - w * 0.4, at(i + 0.5) + w * 0.4, z1 - 0.12, z1, d - 0.2, d, 'kltr')
  }
  function link(k: number) {
    const G = side(k, [HX, LY0], [PX0, LY0]), at = (x: number) => (k > 0 ? x - HX : PX0 - x), cs = range(5).map((i: number) => at(22.35 + 5.42 * i))
    const hs = cs.map((c: number) => arch(c, 1.45, 0.62, 4.75, 6.2, D(10, 4)))
    pane(brick, G, rect(0, G.L, 0, 9.0), 0, D(hs, []))
    cs.forEach((c: number, i: number) => {
      if (detail) reveal(brick, G, hs[i], -0.45, 0); pane(win, G, hs[i], D(-0.45, 0.06))
      if (detail) {
        hood(brick, G, c, 4.75, 4.75, 1.6, 2.0, 8, 0, 0.2); plate(stone, G, [[c - 0.2, 6.1], [c + 0.2, 6.1], [c + 0.3, 6.95], [c - 0.3, 6.95]], 0, 0.42)
        bars(brick, G, c, 1.45, [3.0, 4.75], 6.1, [-0.5, 0.5], 0.62, -0.45, 0.09); band(brick, G, c, 4.75, 0.7, 0.8, 0, Math.PI, 6, -0.45, -0.37, 'ie')
        for (const e of [-0.9, 0.9]) { plate(brick, G, rect(c + e - 0.75, c + e + 0.75, 7.45, 8.05), 0, 0.09) }
      } else band(brick, G, c, 4.75, 1.45, 1.95, 0, Math.PI, 4, 0, 0.12, 'ioe')
    })
    const ps = [...range(6).map((i: number) => at(22.35 + 5.42 * (i - 0.5)))].filter((s: number) => s > 0.5 && s < G.L - 0.4)
    for (const s of ps) { fbox(brick, G, s - 0.55, s + 0.55, 0.9, 8.75, 0, 0.35, 'ktb'); if (detail) { fbox(stone, G, s - 0.65, s + 0.65, 0, 0.9, 0, 0.48, 'kb'); fbox(stone, G, s - 0.68, s + 0.68, 4.55, 4.85, 0, 0.5, 'k') } }
    if (detail) { for (const c of cs) for (const q of [-1, 1]) fbox(stone, G, c + (q < 0 ? -2.2 : 1.45), c + (q < 0 ? -1.45 : 2.2), 4.58, 4.82, 0, 0.24, 'k'); fbox(stone, G, 0, G.L, 7.05, 7.25, 0, 0.41, 'k'); fbox(stone, G, 0, G.L, 0, 0.6, 0, 0.12, 'k'); corbels(brick, G, 0, G.L, 8.35, 8.75, 0.75, 0.36, 0.32) }
    fbox(stone, G, 0, G.L, 8.75, 9.15, -0.3, 0.55, 'k')
    parapet(G, 0, G.L, 9.15, 10.25, true, 0.2)
    fbox(stone, G, 0, G.L, 10.25, 10.45, -0.3, 0.36, '')
    // hipped sheet roof, back wall, and the roof over the court behind
    const [x0, x1] = k > 0 ? [HX, PX0] : [-PX0, -HX]
    hip(x0, x1, LY0 + 0.1, LY1, 9.75, 11.7, x0 + 6.8, x1 - 6.8, 'x')
    const B = face([x1, LY1], [x0, LY1]); poly(brick, [B.P(0, 8), B.P(B.L, 8), B.P(B.L, 9.75), B.P(0, 9.75)], B.N)
    const cr = (LY1 + YS) / 2, m = k < 0 ? glass : roof
    poly(m, [[x0, LY1, 8.6], [x1, LY1, 8.6], [x1, cr, 9.5], [x0, cr, 9.5]], [0, -1, 5]); poly(m, [[x0, YS, 8.6], [x1, YS, 8.6], [x1, cr, 9.5], [x0, cr, 9.5]], [0, 1, 5])
    if (detail && k < 0) for (const i of range(9)) { const x = x0 + ((x1 - x0) * (i + 0.5)) / 9; for (const [a, b] of [[LY1, cr], [YS, cr]] as XY[]) limb(roof, [x, a, 8.65], [x, b, 9.55], 0.13, 0.13, 4) }
    if (detail) { box(roof, x0, x1, cr - 0.18, cr + 0.18, 9.4, 9.66, 'b'); for (const [x, y] of [[0.25, -46.2], [0.25, -51.4], [0.55, -46.2]] as XY[]) { const X = x0 + (x1 - x0) * (k > 0 ? x : 1 - x); box(glass, X - 0.55, X + 0.55, y - 0.55, y + 0.55, 10.4, 11.75, 'b') } }
    // station wall under the shed's eave, with thermal windows
    const W = face([x0, YS], [x1, YS]); poly(brick, [W.P(0, 8), W.P(W.L, 8), W.P(W.L, 17.5), W.P(0, 17.5)], W.N)
    for (const i of range(4)) {
      const c = k > 0 ? 26.6 + 6.6 * (i - 0) - 4.6 : 28 - (26.6 + 6.6 * i - 4.6 - HX) - 0, s = k > 0 ? c - HX : c
      pane(win, W, arch(s, 1.85, 11.0, 12.9, 14.75, D(10, 4)), 0.06); if (detail) { band(brick, W, s, 12.9, 1.85, 2.6, 0, Math.PI, 8, 0, 0.25, 'ie'); for (const v of [-0.6, 0.6]) fbox(brick, W, s + v - 0.09, s + v + 0.09, 11.0, 14.5, 0, 0.16, 'kb'); fbox(brick, W, s - 1.8, s + 1.8, 12.84, 12.96, 0, 0.16, 'k'); plate(stone, W, [[s - 0.18, 14.7], [s + 0.18, 14.7], [s + 0.26, 15.6], [s - 0.26, 15.6]], 0, 0.4) }
    }
    if (detail) for (const i of range(5)) { const s = Math.max(0.6, Math.min(W.L - 0.6, k > 0 ? 0.6 + 6.6 * i : W.L - 0.6 - 6.6 * i)); fbox(brick, W, s - 0.45, s + 0.45, 9.0, 16.6, 0, 0.3, 'ktb') }
    fbox(stone, W, 0, W.L, 16.6, 16.95, 0, 0.55, 'k'); if (detail) corbels(brick, W, 0, W.L, 16.0, 16.6, 0.85, 0.38, 0.4)
  }
  function pavilion(k: number) {
    const W = k < 0
    const S = side(k, [PX0, PY0], [PX1, PY0]), I = side(k, [PX0, YS], [PX0, PY0]) // front and the wall over the link (outward to the hall)
    const O1 = side(k, [PX1, PY0], [PX1, -54.2]), R1 = side(k, [PX1, -54.2], [PX2, -54.2]), O2 = side(k, [PX2, -54.2], [PX2, -41.4]), R2 = side(k, [PX2, -41.4], [PX1, -41.4]), O3 = side(k, [PX1, -41.4], [PX1, YS])
    const pairAt = (G: Face, c: number, z0 = 10.45, z1 = 13.05, single = false) => { for (const e of single ? [0] : [-0.72, 0.72]) {
      const h = arch(c + e, 0.46, z0, z1 - 0.46, z1, D(6, 3)); pane(win, G, h, 0.06)
      if (detail) { band(brick, G, c + e, z1 - 0.46, 0.46, 0.7, 0, Math.PI, 5, 0, 0.17, 'ie'); fbox(stone, G, c + e - 0.72, c + e + 0.72, z0 - 0.2, z0, 0, 0.2, 'k') } } }
    const lower = (G: Face, c: number) => { for (const [z0, z1, w] of D([[5.25, 7.6, 0.6], [1.35, 3.4, 0.6]], [[5.0, 7.7, 0.7], [1.2, 3.5, 0.7]]).slice(0, G === O3 ? 1 : 2)) { pane(win, G, rect(c - w, c + w, z0, z1), 0.06); if (detail) { fbox(stone, G, c - w - 0.2, c + w + 0.2, z1, z1 + 0.3, 0, 0.16, 'k'); fbox(stone, G, c - w - 0.15, c + w + 0.15, z0 - 0.2, z0, 0, 0.16, 'k'); fbox(brick, G, c - 0.05, c + 0.05, z0, z1, 0, 0.14, 'ktb') } } }
    for (const G of [S, I, O1, R1, O2, R2, O3]) {
      const lo = G === I ? 7.5 : 0; if (G === I) { const w = LY0 - PY0 + 0.1; poly(brick, [G.P(k > 0 ? G.L - w : 0, 0), G.P(k > 0 ? G.L : w, 0), G.P(k > 0 ? G.L : w, 7.5), G.P(k > 0 ? G.L - w : 0, 7.5)], G.N) }
      poly(brick, [G.P(0, lo), G.P(G.L, lo), G.P(G.L, 14.65), G.P(0, 14.65)], G.N)
      const ext = detail && (G === S || G === O2), x0 = ext ? -0.27 : 0, x1 = ext ? G.L + 0.27 : G.L
      if (lo === 0 && (detail || G === S || G === O2)) { if (G !== O3) fbox(stone, G, x0, x1, 0, 0.9, 0, 0.27, 'kb'); fbox(stone, G, x0, x1, 4.4, 4.7, 0, 0.27, 'k') }
      const g0 = G === S || G === O2 ? -0.4 : 0, g1 = G === S || G === O2 ? G.L + 0.4 : G.L
      if (detail || (G !== I && G !== R1 && G !== R2)) fbox(stone, G, g0, g1, 9.25, 9.6, 0, G === I ? 0.47 : 0.4, 'k'); if (detail) { if (G !== I && G !== R2) corbels(brick, G, 0, G.L, 8.85, 9.25, 1.0, 0.44, 0.26); fbox(stone, G, x0, x1, 8.05, 8.2, 0, 0.27, 'k') }
      if (detail) corbels(brick, G, 0, G.L, 13.9, 14.65, 0.9, 0.38, 0.36); fbox(stone, G, g0 - 0.1 * (g0 < 0 ? 1 : 0), g1 + 0.1 * (g1 > G.L ? 1 : 0), 14.65, 15.0, -0.2, 0.5, 'k')
      { const q = (G === O1 || G === R2) === k > 0 ? 1 : 0, inner = G === O1 || G === R1 || G === R2 || G === O3 ? 0.26 : 0; parapet(G, 0, G.L, 15.0, 15.95, false, 0.0, q ? 0 : inner, q ? inner : 0) }
      const c0 = G === (k > 0 ? O3 : O1), c1 = G === (k > 0 ? O1 : O3) // run on over the inner corner
      fbox(stone, G, g0 < 0 ? -0.18 : c0 ? -0.45 : 0, g1 > G.L ? G.L + 0.18 : c1 ? G.L + 0.45 : G.L, 15.95, 16.18, -0.45, 0.18, D('', G === S ? 'lr' : ''))
      const pil = (s: number, w = 0.75) => fbox(brick, G, Math.max(0.07, s - w), Math.min(G.L - 0.07, s + w), 0.9, 13.9, 0, 0.2, D('kb', 'ktb'))
      if (!detail && G !== S && G !== O2) continue
      if (G !== I) { pil(0.75); pil(G.L - 0.75) } else fbox(brick, G, k > 0 ? G.L - 1.5 : 0.07, k > 0 ? G.L - 0.07 : 1.5, 9.6, 13.9, 0, 0.2, 'ktb')
    }
    const c = S.L / 2
    for (const e of [-4.6, 0, 4.6]) pairAt(S, c + e)
    for (const e of [-5.3, 5.3]) lower(S, c + e)
    for (const y of [-52.4, -48.9, -45.4, -41.9]) pairAt(I, k > 0 ? YS - y : y - PY0 + (I.L - (YS - PY0)), 10.75, 13.05, true)
    { // the flank: an arcade of stone columns above, tall shouldered lights below
      const m = O2.L / 2, n = 8, st = 1.16
      for (const i of range(n)) { const q = m + (i - (n - 1) / 2) * st; if (detail) { pane(win, O2, arch(q, 0.4, 10.4, 12.75, 13.15, 6), 0.06); hood(brick, O2, q, 12.75, 12.75, 0.4, 0.58, 4, 0, 0.3) } }
      if (detail) for (const i of range(n + 1)) { const q = m + (i - n / 2) * st, P = O2.P(q, 0, 0.17); lathe(stone, P[0], P[1], [[0.2, 10.3], [0.13, 10.5], [0.12, 12.4], [0.22, 12.76]], 4); fbox(stone, O2, q - 0.13, q + 0.13, 9.6, 10.3, 0, 0.32, 'kb') }
      else pane(win, O2, arch(m, 4.5, 10.4, 12.9, 13.1, 4), 0.06)
      if (detail) fbox(stone, O2, m - 4.8, m + 4.8, 10.2, 10.32, 0, 0.38, 'k')
      for (const i of range(4)) { const q = m + (i - 1.5) * 2.3; pane(win, O2, [[q - 0.45, 1.6], [q + 0.45, 1.6], [q + 0.45, 7.3], [q + 0.25, 7.75], [q - 0.25, 7.75], [q - 0.45, 7.3]], 0.06); if (detail) { plate(stone, O2, [[q - 0.45, 7.3], [q - 0.25, 7.75], [q + 0.25, 7.75], [q + 0.45, 7.3], [q + 0.75, 7.3], [q + 0.62, 8.05], [q - 0.62, 8.05], [q - 0.75, 7.3]], 0, 0.22) } }
    }
    pairAt(O1, O1.L / 2); lower(O1, O1.L / 2); for (const s of [3.4, 8.2]) { const q = k > 0 ? s : O3.L - s; pairAt(O3, q); lower(O3, q) }
    // the porch with its balcony
    const P = shiftOut(S, 1.6), a = c - 3.45, b = c + 3.45
    const door = arch(c, W ? 1.25 : 1.65, 0.1, 2.5, 3.5, D(8, 5)), up = W ? [arch(c, 1.45, 4.95, 5.35, 6.8, D(12, 6))] : [-1.35, 0, 1.35].map((e: number) => arch(c + e, 0.48, 5.0, 7.3, 7.55, D(6, 4)))
    pane(brick, P, rect(a, b, 0, 9.0), 0, D([door, ...up], [])); for (const h of [door, ...up]) { if (detail) reveal(brick, P, h, -0.4, 0); pane(win, P, h, D(-0.4, 0.06)) }
    for (const q of [a, b]) { const n: V3 = [q === a ? -1 : 1, 0, 0]; poly(brick, [P.P(q, 0), S.P(q, 0), S.P(q, 9.0), P.P(q, 9.0)], n) }
    if (detail) { fbox(stone, P, a - 0.15, b + 0.15, 0, 0.54, -1.6, 0.15, 'kb'); fbox(stone, P, a - 0.12, c - 1.85, 4.4, 4.7, -1.6, 0.26, 'k'); fbox(stone, P, c + 1.85, b + 0.12, 4.4, 4.7, -1.6, 0.26, 'k') }
    fbox(stone, P, a - 0.4, b + 0.4, 9.0, 9.4, -1.6, 0.4, 'k')
    if (detail) {
      corbels(brick, P, a, b, 8.55, 9.0, 0.5, 0.24, 0.24); for (const q of [a, b]) fbox(brick, P, q === a ? a : b - 1.0, q === a ? a + 1.0 : b, 0.9, 8.5, 0, 0.18, 'ktb')
      if (W) { hood(brick, P, c, 5.35, 5.35, 1.45, 1.85, 12, 0, 0.18); plate(stone, P, [[c - 0.2, 6.75], [c + 0.2, 6.75], [c + 0.28, 7.5], [c - 0.28, 7.5]], 0, 0.36) } else for (const e of [-0.68, 0.68]) fbox(stone, P, c + e - 0.12, c + e + 0.12, 5.0, 7.3, -0.4, 0.08, 'k')
      segHood(brick, P, c, W ? 1.25 : 1.65, 2.5, 3.5, 0.02, 0.35, 8, 0, 0.14); bars(roof, P, c, W ? 1.25 : 1.65, [2.3], 3.4, [0], 0.1, -0.4, 0.1)
      // balcony rail: posts, arcade and coping
      for (const z of [[9.4, 9.55], [10.2, 10.42]] as XY[]) { fbox(stone, P, a - 0.1, b + 0.1, z[0], z[1], -0.22, 0.1, ''); for (const q of [a, b]) fbox(stone, P, q - 0.1, q + 0.12, z[0], z[1], -1.6, -0.22, 'k') }
      for (const i of range(12)) { const s = a + 0.1 + ((b - a - 0.2) * i) / 11; fbox(stone, P, s - 0.1, s + 0.1, 9.55, 10.2, -0.16, 0.04, 'tb') }
      for (const q of [a, b]) for (const d of [-0.6, -1.1]) fbox(stone, P, q - 0.07, q + 0.09, 9.55, 10.2, d - 0.09, d + 0.09, 'tb')
    } else { fbox(stone, P, a, b, 9.4, 10.4, -0.25, 0.05, ''); for (const q of [a, b]) fbox(stone, P, q - (q === a ? 0 : 0.2), q + (q === a ? 0.2 : 0), 9.4, 10.4, -1.6, -0.25, 'k') }
    poly(roof, [P.P(a, 9.47, -1.6), P.P(b, 9.47, -1.6), P.P(b, 9.47, -0.2), P.P(a, 9.47, -0.2)], [0, 0, 1])
    // roofs behind the parapet
    const [x0, x1] = k > 0 ? [PX0, PX1] : [-PX1, -PX0]
    hip(x0 + 0.1, x1 - 0.1, PY0 + 0.1, -33.0, 15.7, 17.8, PY0 + 7.4, -40.4, 'y')
    const [q0, q1] = k > 0 ? [PX0 + 7, PX2 - 0.1] : [-PX2 + 0.1, -PX0 - 7]; hip(q0, q1, -54.1, -41.5, 15.72, 17.3, k > 0 ? q0 : q0 + 5.2, k > 0 ? q1 - 5.2 : q1, 'x')
    poly(roof, [[x0, -34, 15.75], [x1, -34, 15.75], [x1, YS, 16.4], [x0, YS, 16.4]], [0, 0, 1])
    if (W) for (const s of D([0.3, 3.9, c, S.L - 3.9, S.L - 0.3], [0.3, S.L - 0.3])) { const p = S.P(s, 0, -0.15); finial(p[0], p[1], 16.18, s < 1 || s > S.L - 1 ? 2.1 : 1.3, s < 1 || s > S.L - 1 ? 0.34 : 0.26) }
    if (W && detail) for (const y of [-52, -44]) finial(-PX0 - 0.15, y, 16.18, y === -44 ? 2.1 : 1.2, 0.28)
    if (detail) { box(roof, x0 + 3.0, x0 + 6.4, -39.8, -37.2, 15.7, 18.2, 'b'); lathe(roof, (x0 + x1) / 2 + 2.6, -36.4, [[0.9, 15.7], [0.9, 18.4], [0.7, 18.7]], 10); lathe(roof, (x0 + x1) / 2 - 2.6, -52.5, [[0.35, 16], [0.35, 18.2]], 6) }
    // station wall above the pavilion's rear, up to the shed's eave
    const Q = side(k, [PX0, YS], [SX - 3, YS]); poly(brick, [Q.P(0, 15), Q.P(Q.L, 15), Q.P(Q.L, 17.5), Q.P(0, 17.5)], Q.N); fbox(stone, Q, 0, Q.L, 16.75, 17.1, 0, 0.5, 'k')
  }
  function shiftOut(G: Face, d: number): Face { return face([G.a[0] + G.o[0] * d, G.a[1] + G.o[1] * d], [G.b[0] + G.o[0] * d, G.b[1] + G.o[1] * d]) }
  /** The stair turret at the shed's corner: two brick stages, a crown of round pediments and a stone cap. */
  function turret(x: number, y: number) {
    const Fs = (h: number): Face[] => [face([x - h, y - h], [x + h, y - h]), face([x + h, y - h], [x + h, y + h]), face([x + h, y + h], [x - h, y + h]), face([x - h, y + h], [x - h, y - h])]
    const sq = (p: Part, h: number, z0: number, z1: number, cap = false) => box(p, x - h, x + h, y - h, y + h, z0, z1, cap ? '' : 'tb')
    sq(brick, 1.68, 0, 26.0); sq(stone, 1.95, 17.6, 18.0, true); if (detail) sq(stone, 1.95, 25.95, 26.2, true); sq(stone, 2.25, 26.2, 26.75, true)
    for (const G of Fs(1.68)) {
      const c = 1.68
      if (detail) { for (const s of [0.36, 3.0]) fbox(brick, G, s - 0.36, s + 0.36, 18.0, 25.3, 0, 0.18, 'kb'); corbels(brick, G, 0, 3.36, 25.3, 25.95, 0.56, 0.28, 0.34); hood(brick, G, c, 19.4, 23.6, 0.42, 0.7, 8, 0, 0.18); fbox(brick, G, c - 0.07, c + 0.07, 19.4, 23.7, 0, 0.12, 'kb') }
      pane(roof, G, arch(c, 0.42, 19.4, 23.6, 24.02, D(8, 4)), 0.06)
    }
    frustum(stone, x, y, 2.0, 2.0, 26.75, 1.35, 1.35, 28.5)
    for (const G of Fs(2.0)) { plate(stone, G, arch(2.0, 1.35, 26.75, 26.9, 28.15, D(8, 4)), -0.9, 0.12); if (detail) { stud(stone, G, [2.0, 27.3], 0.62, 0.12, 0.4); const q = G.P(0.15, 0, -0.15); finial(q[0], q[1], 26.75, 1.35, 0.3) } }
    sq(brick, 1.2, 28.3, 32.4)
    for (const G of Fs(1.2)) { pane(roof, G, arch(1.2, 0.36, 29.3, 31.1, 31.46, D(8, 4)), 0.06); if (detail) { hood(stone, G, 1.2, 29.3, 31.1, 0.36, 0.52, 8, 0, 0.12); for (const s of [0.2, 2.2]) fbox(brick, G, s - 0.2, s + 0.2, 28.5, 32.0, 0, 0.12, 'kb') } }
    if (detail) sq(stone, 1.42, 32.0, 32.3, true); sq(stone, 1.6, 32.3, 32.75, true)
    if (detail) for (const a of [-1, 1]) for (const b of [-1, 1]) finial(x + a * 1.35, y + b * 1.35, 32.75, 0.8, 0.2)
    const q = Math.SQRT2; lathe(stone, x, y, ([[1.15 * q, 32.75], [0.98 * q, 33.6], [0.62 * q, 34.9], [0.42 * q, 35.7], [0.5 * q, 35.8], [0.5 * q, 36.05], [0.22, 36.3], [0.3, 36.7], [0, 37.3]] as [number, number][]).filter((_: [number, number], i: number) => detail || [0, 2, 3, 5, 8].includes(i)), 4, { flat: true, ph: Math.PI / 4, top: false })
  }
}
if (import.meta.main) await save('bremen-hauptbahnhof', (detail: boolean) => (detail ? build(detail) : dropHidden(build(detail))))
