/**
 * Quarterback Immobilien Arena, Leipzig (opened 2002 as Arena Leipzig, asp Arat, Siegel und Partner): one long hall of
 * 77 by 148 m under a shallow barrel roof, standing in a low storey of 91 by 162 m whose flat roof runs round it as a canopy.
 *
 * Frame: y runs along the hall (bearing 340.8), x to the right of it, z up; the origin is the middle of the map outline.
 * Heights in the code count from the forecourt, 109.35 m above sea level. The sunken sports yard at the north end lies
 * 3.5 m lower and is the lowest ground the building touches, so y = 0 of the GLB is there (LIFT) and all walls run down to it.
 *
 * Sources
 * - Plan: OpenStreetMap way/18942836 and its three building parts (ODbL), https://www.openstreetmap.org/way/18942836
 * - DOM1, DGM1, LoD2 and DOP20: GeoSN, DL-DE-BY-2.0, https://www.geodaten.sachsen.de/
 * - History, name, 11 May 2002: https://de.wikipedia.org/wiki/Arena_Leipzig (CC BY-SA 4.0)
 * - Architects: https://www.metalocus.es/en/author/asp-architekten (facts only)
 * Photos (Wikimedia Commons, file pages in the catalog entry):
 * - Arena leipzig, CC BY-SA 3.0 (south-west corner: canopy, lean-to, gable, glass band, soffit)
 * - Arena leipzig 2, CC BY-SA 3.0 (west entrance straight on, sign, glass strip of the roof)
 * - Arena Leipzig - panoramio and (1), Appaloosa_LE, CC BY-SA 3.0 (whole west side; entrance, lattice of the roof lights)
 * - ArenaJahnallee, Andreas Wolf 01, CC0 (south gable with the present name, 2026)
 * - Arenaleipzig, Andrevruas, CC BY-SA 3.0 (west entrance)
 * - Zentrum-Nordwest, Leipzig, Germany - panoramio (43) and (45), Timur Y, CC BY 3.0 (north-east corner; west side close)
 *
 * Measured: outline, roof arc (radius 115 m, top 17.2 m above the forecourt), roof ends, canopy height 4.05 m, yard and
 * the flat roof over it (surface model); roof lights, glass strip, six hatches (orthophoto set onto the surface model);
 * posts of the long sides every 10 m with one bay of 15 m over the entrance, knee at 8 m, sign, portal (two photos with solved cameras).
 * Published height: about 18 m (structurae.net, city of Leipzig); the ridge frame is 17.5 m, the glass roof lights reach 18.8 m.
 * Estimated: how far the glass leans (1.1 to 1.4 m), depth of the portal, ground floor of the south-east corner, spacing of roof seams (drawn coarser than they are).
 * No photo shows the east side or the front to the yard: the east side repeats the west without its sign, on the evidence of the
 * orthophoto (same canopy, same glass over an entrance); the yard front is a plain wall.
 * The west sign still reads ARENA LEIPZIG in the newest photo of that side; only the south gable is known to carry the new name.
 * Left out: steel air shafts standing free in the grass, flags, posters, blinds, aerials, safety rails, inside of the hall.
 */
import { Part, type V3 } from './mesh'
import { PALETTE, finish } from './palette'
import { strokes, type Pt } from './lettering'
import { write } from './leipzig-kroch-hochhaus'

const LIFT = 3.55
const PALE = finish('leipzig-arena-pale-panel', 0xbfc3c1), GREEN = finish('leipzig-arena-green-panel', 0x808c7b), DARK = finish('leipzig-arena-dark-steel', 0x3b4147)
const RED = finish('leipzig-arena-red', 0xa8282b), GLASS = { ...PALETTE.window, color: 0x34403f }, TEAL = { ...PALETTE.glass, color: 0x7fb0a8 }
const UP: V3 = [0, 0, 1], DN: V3 = [0, 0, -1]
const range = (n: number) => Array.from({ length: n }, (_, i) => i)
const mix = (a: number, b: number, t: number) => a + (b - a) * t

// ---- measures
const R = 115, TOP = 17.15, RX = 38.7, S = -74.4, N = 73.6 // roof
const roof = (x: number) => TOP - (R - Math.sqrt(R * R - x * x))
const KX = 35.6, KZ = 8, GX = 37, GS = -72, GN = 71.3, LEAN = 1.1, FOOT = 39.55 // knee, head of the glass, gable planes, foot of the slope
const CW = -46, CE = 45.5, CS = -81.2, CN = 80.8, CAN = 4.05, UND = 3.5 // canopy
const YX = 24.3, YN = 82.4, YZ = 1.5 // flat roof over the yard
const POSTS = [65, 55, 45, 35, 25, 15, 5, -5, -15, -25, -35, -50.5, -61]
const LIGHTS = [47.5, 32.5, 17.5, 2.5, -12.5], LX = 22.8, LZ = 18.8, LK = 0.53
const G0 = -38.7, G1 = -46.4 // glass strip across the roof
const WX = 42.5, WW = -27, WE = 36.5, WY = -79.6 // ground floor

// capitals of the signs as centre lines, height 1
const ar = (cx: number, cz: number, rx: number, rz: number, a: number, b: number, n: number): Pt[] => range(n + 1).map((i) => { const t = ((a + ((b - a) * i) / n) * Math.PI) / 180; return [cx + rx * Math.cos(t), cz + rz * Math.sin(t)] })
const CAPS: Record<string, [number, Pt[][]]> = {
  A: [0.84, [[[0, 0], [0.42, 1], [0.84, 0]], [[0.17, 0.34], [0.67, 0.34]]]],
  B: [0.58, [[[0, 0], [0, 1], ...ar(0.32, 0.76, 0.2, 0.24, 90, -90, 6), [0, 0.52]], [[0.3, 0.52], ...ar(0.32, 0.26, 0.26, 0.26, 90, -90, 6), [0, 0]]]],
  C: [0.84, [ar(0.48, 0.5, 0.48, 0.5, 42, 318, 12)]], E: [0.5, [[[0.5, 1], [0, 1], [0, 0], [0.5, 0]], [[0, 0.52], [0.46, 0.52]]]],
  G: [0.92, [[...ar(0.48, 0.5, 0.48, 0.5, 42, 360, 14), [0.52, 0.5]]]], I: [0, [[[0, 0], [0, 1]]]], K: [0.6, [[[0, 0], [0, 1]], [[0.56, 1], [0.03, 0.45]], [[0.2, 0.62], [0.6, 0]]]],
  L: [0.44, [[[0, 1], [0, 0], [0.44, 0]]]], M: [0.84, [[[0, 0], [0.08, 1], [0.42, 0.1], [0.76, 1], [0.84, 0]]]], N: [0.72, [[[0, 0], [0, 1], [0.72, 0], [0.72, 1]]]],
  O: [0.96, [ar(0.48, 0.5, 0.48, 0.5, 0, 360, 16)]], P: [0.52, [[[0, 0], [0, 1], ...ar(0.28, 0.74, 0.24, 0.26, 90, -90, 6), [0, 0.48]]]],
  Q: [0.96, [ar(0.48, 0.5, 0.48, 0.5, 0, 360, 16), [[0.58, 0.3], [0.92, -0.02]]]], R: [0.56, [[[0, 0], [0, 1], ...ar(0.28, 0.74, 0.24, 0.26, 90, -90, 6), [0, 0.48]], [[0.24, 0.48], [0.56, 0]]]],
  T: [0.6, [[[0, 1], [0.6, 1]], [[0.3, 1], [0.3, 0]]]], U: [0.68, [[[0, 1], [0, 0.34], ...ar(0.34, 0.34, 0.34, 0.34, 180, 360, 8), [0.68, 1]]]], Z: [0.62, [[[0, 1], [0.62, 1], [0, 0], [0.62, 0]]]],
}

export function build(hi: boolean) {
  const pale = new Part(), green = new Part(), dark = new Part(), red = new Part(), glass = new Part(), teal = new Part()
  /** A flat polygon facing `n`. */
  const poly = (p: Part, q: V3[], n: V3, sm?: V3[]) => { for (let i = 1; i + 1 < q.length; i++) { const m = sm ? [sm[0], sm[i], sm[i + 1]] : [n, n, n]; const l = m.map((v) => { const k = Math.hypot(...v); return [v[0] / k, v[1] / k, v[2] / k] as V3 }); p.tri([q[0][0], q[0][1], q[0][2] + LIFT], [q[i][0], q[i][1], q[i][2] + LIFT], [q[i + 1][0], q[i + 1][1], q[i + 1][2] + LIFT], undefined, undefined, undefined, l) } }
  /** A closed box; `skip` leaves out faces: w e s n b t. */
  const box = (p: Part, x0: number, x1: number, y0: number, y1: number, z0: number, z1: number, skip = '') => {
    const f: [string, V3[], V3][] = [['w', [[x0, y0, z0], [x0, y1, z0], [x0, y1, z1], [x0, y0, z1]], [-1, 0, 0]], ['e', [[x1, y0, z0], [x1, y1, z0], [x1, y1, z1], [x1, y0, z1]], [1, 0, 0]], ['s', [[x0, y0, z0], [x1, y0, z0], [x1, y0, z1], [x0, y0, z1]], [0, -1, 0]], ['n', [[x0, y1, z0], [x1, y1, z0], [x1, y1, z1], [x0, y1, z1]], [0, 1, 0]], ['b', [[x0, y0, z0], [x1, y0, z0], [x1, y1, z0], [x0, y1, z0]], DN], ['t', [[x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1]], UP]]
    for (const [k, q, n] of f) if (!skip.includes(k)) poly(p, q, n)
  }
  /** A slanted plane with its own axes: `at(s, t, d)`, s along `u`, t up `v`, d out of it. */
  type Plane = { at: (s: number, t: number, d?: number) => V3; n: V3; u: V3; v: V3 }
  const plane = (o: V3, u: V3, v: V3, n: V3): Plane => ({ at: (s, t, d = 0) => [0, 1, 2].map((i) => o[i] + u[i] * s + v[i] * t + n[i] * d) as V3, n, u, v })
  const neg = (a: V3): V3 => [-a[0], -a[1], -a[2]]
  /** A bar lying on a plane from (s0,t0) to (s1,t1), b wide, from d0 out to d1: front and sides, ends with `ends`. */
  const bar = (p: Part, f: Plane, s0: number, t0: number, s1: number, t1: number, b: number, d1: number, d0 = -0.06, ends = false) => {
    const l = Math.hypot(s1 - s0, t1 - t0), a = (-(t1 - t0) / l) * (b / 2), c = ((s1 - s0) / l) * (b / 2), q = (k: number, e: number, d: number) => f.at(e ? s1 + a * k : s0 + a * k, e ? t1 + c * k : t0 + c * k, d)
    const sd = [0, 1, 2].map((i) => f.u[i] * a + f.v[i] * c) as V3, al = [0, 1, 2].map((i) => f.u[i] * (s1 - s0) + f.v[i] * (t1 - t0)) as V3
    poly(p, [q(-1, 0, d1), q(-1, 1, d1), q(1, 1, d1), q(1, 0, d1)], f.n)
    for (const k of [-1, 1]) poly(p, [q(k, 0, d0), q(k, 1, d0), q(k, 1, d1), q(k, 0, d1)], k > 0 ? sd : neg(sd))
    if (ends) for (const e of [0, 1]) poly(p, [q(-1, e, d0), q(1, e, d0), q(1, e, d1), q(-1, e, d1)], e ? al : neg(al))
  }
  /** A round post or tube from a to b. */
  const tube = (p: Part, a: V3, b: V3, r: number, n: number, caps = false) => {
    const d = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], l = Math.hypot(...d), t = d.map((x) => x / l), h = Math.abs(t[1]) < 0.9 ? [0, 1, 0] : [1, 0, 0]
    const x = (p: number[], q: number[]) => [p[1] * q[2] - p[2] * q[1], p[2] * q[0] - p[0] * q[2], p[0] * q[1] - p[1] * q[0]], u0 = x(h, t), ul = Math.hypot(...u0), u = u0.map((v) => v / ul), v = x(t, u)
    const nn = range(n).map((i) => { const g = (i / n) * 2 * Math.PI; return [0, 1, 2].map((k) => u[k] * Math.cos(g) + v[k] * Math.sin(g)) as V3 }), ring = (c: V3) => nn.map((m) => [0, 1, 2].map((k) => c[k] + m[k] * r) as V3), A = ring(a), B = ring(b)
    for (const i of range(n)) { const j = (i + 1) % n; poly(p, [A[i], A[j], B[j], B[i]], nn[i], [nn[i], nn[j], nn[j], nn[i]]) }
    if (caps) { poly(p, A, t.map((q) => -q) as V3); poly(p, B, t as V3) }
  }
  /** Paving slabs of a wall: flat plates over a dark ground, so the joints are real grooves. Cells given in the plane. */
  const slabs = (p: Part, f: Plane, cells: [number, number, number, number][], g = 0.03) => { const e0 = Math.min(...cells.map((c) => c[0])), e1 = Math.max(...cells.map((c) => c[1])); for (const [s0, s1, t0, t1] of cells) { const a = s0 === e0 ? s0 : s0 + g, b = s1 === e1 ? s1 : s1 - g; poly(p, [f.at(a, t0 + g), f.at(b, t0 + g), f.at(b, t1 - g), f.at(a, t1 - g)], f.n) } } // closed at the corners
  const signs = (p: Part, text: string, f: Plane, h: number, w: number, width: number, d0: number, d1: number, back = false) => {
    const gap = 0.3, tot = [...text].reduce((a, c) => a + (c === ' ' ? 0.45 : CAPS[c][0] + gap), -gap), k = width / tot; let s = 0
    const paths: Pt[][] = []; for (const c of text) { if (c === ' ') { s += 0.45; continue } for (const q of CAPS[c][1]) paths.push(q.map(([x, y]): Pt => [(s + x) * k, y * h])); s += CAPS[c][0] + gap }
    strokes(p, paths, { width: w, depth: d1 - d0, back, place: (u, v, o) => { const q = f.at(u, v, d0 + o); return [q[0], q[1], q[2] + LIFT] } })
  }

  // ---- the roof: one arc, its edge 35 cm thick, dark underside over the glass
  const n = hi ? 28 : 12, xs = range(n + 1).map((i) => mix(-RX, RX, i / n)), nr = (x: number, k = 1): V3 => [(x / R) * k, 0, Math.sqrt(1 - (x / R) ** 2) * k]
  const arc = (p: Part, x0: number, x1: number, y0: number, y1: number, d: number, m: number, up = true) => { for (const i of range(m)) { const a = mix(x0, x1, i / m), b = mix(x0, x1, (i + 1) / m), k = up ? 1 : -1; poly(p, [[a, y0, roof(a) + d], [b, y0, roof(b) + d], [b, y1, roof(b) + d], [a, y1, roof(a) + d]], nr(a, k), [nr(a, k), nr(b, k), nr(b, k), nr(a, k)]) } }
  const T = 0.36
  for (const [a, b] of [[S, G1], [G0, N]]) arc(pale, -RX, RX, a, b, 0, n)
  arc(dark, -RX, RX, S, GS + 0.3, -T, n, false); arc(dark, -RX, RX, GN - 0.3, N, -T, n, false)
  for (const k of [-1, 1]) {
    const x = k * RX, xi = k * (GX - 0.5); poly(pale, [[x, S, roof(x) - T], [x, N, roof(x) - T], [x, N, roof(x)], [x, S, roof(x)]], [k, 0, 0])
    poly(dark, [[x, GS + 0.3, roof(x) - T], [x, GN - 0.3, roof(x) - T], [xi, GN - 0.3, roof(xi) - T], [xi, GS + 0.3, roof(xi) - T]], DN)
    poly(pale, [[x, G1, roof(x)], [x, G0, roof(x)], [k * 36, G0, roof(36)], [k * 36, G1, roof(36)]], [k * 0.3, 0, 1])
    if (hi) { // gutter with snow guard where the eave begins
      const g = k * 36.45; box(dark, g - 0.06, g + 0.06, S + 0.4, G1 - 0.1, roof(g) - 0.1, roof(g) + 0.16, 'b'); box(dark, g - 0.06, g + 0.06, G0 + 0.1, N - 0.4, roof(g) - 0.1, roof(g) + 0.16, 'b'); box(dark, g - 0.06, g + 0.06, G1 - 0.1, G0 + 0.1, roof(g) - 0.1, roof(g) + 0.16, 'bsn')
      for (const i of range(58)) { const y = S + 1.4 + i * 2.53; if (y < N - 1) { const a = k * (GX - 0.25), b = k * (RX - 0.12); poly(dark, [[a, y - 0.05, roof(a) - T - 0.3], [b, y - 0.05, roof(b) - T - 0.1], [b, y - 0.05, roof(b) - T], [a, y - 0.05, roof(a) - T]], [0, -1, 0]); poly(dark, [[a, y + 0.05, roof(a) - T - 0.3], [b, y + 0.05, roof(b) - T - 0.1], [b, y + 0.05, roof(b) - T], [a, y + 0.05, roof(a) - T]], [0, 1, 0]); poly(dark, [[a, y - 0.05, roof(a) - T - 0.3], [b, y - 0.05, roof(b) - T - 0.1], [b, y + 0.05, roof(b) - T - 0.1], [a, y + 0.05, roof(a) - T - 0.3]], DN); poly(dark, [[b, y - 0.05, roof(b) - T - 0.1], [b, y + 0.05, roof(b) - T - 0.1], [b, y + 0.05, roof(b) - T], [b, y - 0.05, roof(b) - T]], [k, 0, 0]) } }
    }
  }
  for (const [y, k] of [[S, -1], [N, 1]]) {
    xs.slice(1).forEach((b, i) => poly(pale, [[xs[i], y, roof(xs[i]) - T], [b, y, roof(b) - T], [b, y, roof(b)], [xs[i], y, roof(xs[i])]], [0, k, 0]))
    if (hi) for (const i of range(31)) { const x = -36 + i * 2.4, g = y < 0 ? GS - LEAN : GN + LEAN, e = y - k * 0.12, z = roof(x) - T; for (const s of [-1, 1]) poly(dark, [[x + s * 0.06, g, z - 0.3], [x + s * 0.06, e, z - 0.12], [x + s * 0.06, e, z + 0.02], [x + s * 0.06, g, z + 0.02]], [s, 0, 0]); poly(dark, [[x - 0.06, g, z - 0.3], [x + 0.06, g, z - 0.3], [x + 0.06, e, z - 0.12], [x - 0.06, e, z - 0.12]], DN); poly(dark, [[x - 0.06, e, z - 0.12], [x + 0.06, e, z - 0.12], [x + 0.06, e, z + 0.02], [x - 0.06, e, z + 0.02]], [0, k, 0]) }
  }
  // standing seams
  if (hi) for (const y of range(77).map((i) => S + 0.9 + i * 1.92)) {
    if ((y > G1 - 0.5 && y < G0 + 0.5) || y > N - 0.4) continue
    const m = 12; for (const i of range(m)) { const a = mix(-36.3, 36.3, i / m), b = mix(-36.3, 36.3, (i + 1) / m), q = (x: number, s: number, d: number): V3 => [x, y + s * 0.05, roof(x) + d]
      poly(pale, [q(a, -1, -0.05), q(b, -1, -0.05), q(b, 0, 0.1), q(a, 0, 0.1)], [0, -1, 0.4]); poly(pale, [q(a, 1, -0.05), q(b, 1, -0.05), q(b, 0, 0.1), q(a, 0, 0.1)], [0, 1, 0.4]) }
  }
  // the glass strip across the roof
  {
    const m = hi ? 24 : 12, h = 0.14; arc(glass, -36, 36, G1, G0, h, m)
    for (const [y, k] of [[G1, -1], [G0, 1]]) for (const i of range(m)) { const a = mix(-36, 36, i / m), b = mix(-36, 36, (i + 1) / m), q = (x: number, e: number, d: number): V3 => [x, y + e, roof(x) + d], e0 = k * 0.14, e1 = -k * 0.14
      poly(pale, [q(a, e0, 0.24), q(b, e0, 0.24), q(b, e1, 0.24), q(a, e1, 0.24)], nr((a + b) / 2)); poly(pale, [q(a, e0, -0.05), q(b, e0, -0.05), q(b, e0, 0.24), q(a, e0, 0.24)], [0, k, 0]); poly(pale, [q(a, e1, 0.1), q(b, e1, 0.1), q(b, e1, 0.24), q(a, e1, 0.24)], [0, -k, 0]) }
    for (const k of [-1, 1]) box(pale, k * 36 - 0.15, k * 36 + 0.15, G1 - 0.14, G0 + 0.14, roof(36) - 0.15, roof(36) + 0.3, 'b')
    const long = hi ? [1 / 3, 2 / 3] : [0.5], b = hi ? 0.05 : 0.12
    for (const t of long) { const y = mix(G1, G0, t); for (const i of range(m)) { const a = mix(-36, 36, i / m), c = mix(-36, 36, (i + 1) / m), q = (x: number, e: number, d: number): V3 => [x, y + e, roof(x) + d]; poly(dark, [q(a, -b, 0.22), q(c, -b, 0.22), q(c, b, 0.22), q(a, b, 0.22)], nr((a + c) / 2)); for (const s of [-1, 1]) poly(dark, [q(a, s * b, 0.1), q(c, s * b, 0.1), q(c, s * b, 0.22), q(a, s * b, 0.22)], [0, s, 0]) } }
    for (const i of range(hi ? 63 : 11)) { const x = hi ? -34.9 + i * 1.126 : -30 + i * 6, w = hi ? 0.045 : 0.12, z = roof(x), q = (s: number, y: number, d: number): V3 => [x + s * w, y, roof(x + s * w) + d]; if (Math.abs(x) < 0.2) { box(dark, -0.2, 0.2, G1 - 0.2, G0 + 0.2, z, z + 0.5, 'b'); continue }
      const g0 = G1 + 0.14, g1 = G0 - 0.14; poly(dark, [q(-1, g0, 0.2), q(1, g0, 0.2), q(1, g1, 0.2), q(-1, g1, 0.2)], UP); if (hi) for (const s of [-1, 1]) poly(dark, [q(s, g0, 0.1), q(s, g1, 0.1), q(s, g1, 0.2), q(s, g0, 0.2)], [s, 0, 0]) }
    // four pairs of vents with pale green panes
    for (const x of [-24.3, 5.4, 14.9, 24.4]) { const q = (s: number, y: number, d: number): V3 => [x + s * 1.2, y, roof(x + s * 1.2) + d], y0 = G1 + 0.35, y1 = G0 - 0.35; poly(teal, [q(-1, y0, 0.3), q(1, y0, 0.3), q(1, y1, 0.3), q(-1, y1, 0.3)], nr(x)); for (const s of [-1, 1]) poly(dark, [q(s, y0, 0.1), q(s, y1, 0.1), q(s, y1, 0.3), q(s, y0, 0.3)], [s, 0, 0]); for (const [y, k] of [[y0, -1], [y1, 1]]) poly(dark, [q(-1, y, 0.1), q(1, y, 0.1), q(1, y, 0.3), q(-1, y, 0.3)], [0, k, 0]) }
  }
  // the band of roof lights along the ridge
  {
    const c = [66.6, ...LIGHTS, -33], w = 1.4
    for (const i of range(c.length - 1)) { const a = c[i + 1] + (i + 1 < c.length - 1 ? 0.95 : 0), b = c[i] - (i ? 0.95 : 0), z = TOP + 0.34; box(pale, -w, w, a, b, TOP - 0.1, z, 'b')
      poly(teal, [[-w + 0.22, a + 0.25, z + 0.07], [w - 0.22, a + 0.25, z + 0.07], [w - 0.22, b - 0.25, z + 0.07], [-w + 0.22, b - 0.25, z + 0.07]], UP); for (const s of [-1, 1]) { poly(pale, [[s * (w - 0.22), a + 0.25, z], [s * (w - 0.22), b - 0.25, z], [s * (w - 0.22), b - 0.25, z + 0.07], [s * (w - 0.22), a + 0.25, z + 0.07]], [s, 0, 0]); const y = s < 0 ? a + 0.25 : b - 0.25; poly(pale, [[-w + 0.22, y, z], [w - 0.22, y, z], [w - 0.22, y, z + 0.07], [-w + 0.22, y, z + 0.07]], [0, s, 0]) }
      const m = Math.round((b - a) / 2.5); if (hi) for (const j of range(m - 1)) { const y = mix(a, b, (j + 1) / m); box(pale, -w + 0.1, w - 0.1, y - 0.06, y + 0.06, z, z + 0.16, 'b') } }
  }
  // five glass ridges across the roof: level tops, sides of one pitch, so that the plan narrows to the middle
  for (const y of LIGHTS) {
    const m = hi ? 16 : 6, w = (x: number) => (LZ - roof(x)) * LK + 0.03
    for (const k of [-1, 1]) {
      const sl = Math.hypot(1, LK), f: V3 = [0, k / sl, LK / sl]
      for (const i of range(m)) { const a = mix(-LX, LX, i / m), b = mix(-LX, LX, (i + 1) / m), q = (x: number): V3 => [x, y + k * w(x), roof(x) - 0.05]; poly(teal, [q(a), q(b), [b, y, LZ], [a, y, LZ]], f) }
      // glazing bars run down the slope; a curb follows the foot
      if (hi) for (const i of range(23)) { const x = mix(-LX, LX, (i + 1) / 24), W = w(x), o = 0.07, c = 0.035, q = (s: number, t: number, d: number): V3 => [x + s * c, y + k * (W * t) + f[1] * d, mix(LZ, roof(x) - 0.05, t) + f[2] * d]; poly(dark, [q(-1, 0, o), q(1, 0, o), q(1, 1, o), q(-1, 1, o)], f); for (const s of [-1, 1]) poly(dark, [q(s, 0, 0), q(s, 1, 0), q(s, 1, o), q(s, 0, o)], [s, 0, 0]) }
      for (const i of range(hi ? m : 0)) { const a = mix(-LX, LX, i / m), b = mix(-LX, LX, (i + 1) / m), q = (x: number, e: number, d: number): V3 => [x, y + k * (w(x) + e), roof(x) + d]; poly(pale, [q(a, 0.2, 0.18), q(b, 0.2, 0.18), q(b, -0.15, 0.18), q(a, -0.15, 0.18)], UP); poly(pale, [q(a, 0.2, -0.05), q(b, 0.2, -0.05), q(b, 0.2, 0.18), q(a, 0.2, 0.18)], [0, k, 0]) }
      if (hi) for (const s of [-1, 1]) { const x = s * LX, q = (e: number, d: number): V3 => [x, y + k * (w(x) + e), roof(x) + d]; poly(pale, [q(0.2, -0.05), q(0.2, 0.18), q(0.02, 0.18), q(0.02, -0.05)], [s, 0, 0]) }
      // the end: a triangle with a louvre
      const X = k * LX, r = roof(LX), W = w(LX), E = plane([X, y, r], [0, k, 0], UP, [k, 0, 0]), h = LZ - r
      poly(teal, [E.at(-W, -0.05), E.at(W, -0.05), E.at(0, h)], E.n)
      if (!hi) poly(dark, [E.at(-0.55, 0.3, 0.06), E.at(0.55, 0.3, 0.06), E.at(0.55, h * 0.62, 0.06), E.at(-0.55, h * 0.62, 0.06)], E.n)
      else {
        bar(dark, E, -W, 0, 0, h, 0.12, 0.08); bar(dark, E, 0, h, W, 0, 0.12, 0.08); bar(dark, E, -W, 0.1, W, 0.1, 0.16, 0.1); for (const s of [-0.66, 0.66]) bar(dark, E, s, 0.1, s, h * 0.66, 0.07, 0.08); bar(dark, E, -0.7, h * 0.66, 0.7, h * 0.66, 0.07, 0.09)
        for (const i of range(7)) { const t = 0.35 + i * 0.3; poly(dark, [E.at(-0.62, t, 0.13), E.at(0.62, t, 0.13), E.at(0.62, t + 0.24, 0.01), E.at(-0.62, t + 0.24, 0.01)], [k, 0, 0.5]); poly(dark, [E.at(-0.62, t, 0), E.at(0.62, t, 0), E.at(0.62, t, 0.13), E.at(-0.62, t, 0.13)], DN); for (const s of [-1, 1]) poly(dark, [E.at(s * 0.62, t, 0), E.at(s * 0.62, t, 0.13), E.at(s * 0.62, t + 0.24, 0.01)], [0, k * s, 0]) }
      }
      tube(dark, [0, y, LZ + 0.02], [k * (LX + 0.12), y, LZ + 0.02], 0.06, hi ? 6 : 3, true)
    }
  }
  // six hatches over the small hall
  for (const x of [-24.5, -14.7, -4.9, 4.9, 14.7, 24.5]) {
    const y = -61, h = 1.6, q = (s: number, t: number, d: number, e = h): V3 => [x + s * e, y + t * e, roof(x + s * e) + d]
    for (const [s, t] of [[-1, 0], [1, 0], [0, -1], [0, 1]]) { const A = s ? [s, -1] : [-1, t], B = s ? [s, 1] : [1, t]; poly(pale, [q(A[0], A[1], -0.1), q(B[0], B[1], -0.1), q(B[0], B[1], 0.34), q(A[0], A[1], 0.34)], [s, t, 0]) }
    poly(pale, [q(-1, -1, 0.34), q(1, -1, 0.34), q(1, 1, 0.34), q(-1, 1, 0.34)], nr(x))
    poly(teal, [q(-1, -1, 0.42, 1.38), q(1, -1, 0.42, 1.38), q(1, 1, 0.42, 1.38), q(-1, 1, 0.42, 1.38)], nr(x)); for (const [s, t] of [[-1, 0], [1, 0], [0, -1], [0, 1]]) { const A = s ? [s, -1] : [-1, t], B = s ? [s, 1] : [1, t]; poly(pale, [q(A[0], A[1], 0.3, 1.38), q(B[0], B[1], 0.3, 1.38), q(B[0], B[1], 0.42, 1.38), q(A[0], A[1], 0.42, 1.38)], [s, t, 0]) }
    if (hi) for (const o of [-0.46, 0.46]) box(dark, x + o - 0.03, x + o + 0.03, y - 1.44, y + 1.44, roof(x + o) + 0.35, roof(x + o) + 0.48, 'b')
  }

  // ---- the long sides: a slope of green panels up to the knee, above it the glass leaning out to the eave
  const SILL = 0.38, HX = roof(GX) - T
  for (const k of [-1, 1]) {
    const len = GN - GS, a: V3 = [k * FOOT, GS, CAN], run = FOOT - KX, h = KZ - CAN, l = Math.hypot(run, h)
    const f = plane(a, [0, 1, 0], [(-k * run) / l, 0, h / l], [(k * h) / l, 0, run / l]), g0 = h / l, g1 = run / l // s from the south
    if (hi) { // grooves between the panels
      poly(dark, [f.at(-0.3, -0.1, -0.08), f.at(len + 0.3, -0.1, -0.08), f.at(len, l, -0.08), f.at(0, l, -0.08)], f.n)
      const c = [0, ...POSTS.map((y) => y - GS).sort((p, q) => p - q), len], cells: [number, number, number, number][] = []
      c.slice(1).forEach((b, i) => { const m = Math.max(1, Math.round((b - c[i]) / 2.5)); for (const j of range(m)) for (const t of range(4)) cells.push([mix(c[i], b, j / m), mix(c[i], b, (j + 1) / m), (t * l) / 4, ((t + 1) * l) / 4]) })
      slabs(green, f, cells)
    } else poly(green, [f.at(0, -0.1), f.at(len, -0.1), f.at(len, l), f.at(0, l)], f.n)
    for (const [y0, y1] of [[GS, -75.95], [GN, GN + KZ - CAN]]) poly(green, [[k * FOOT, y0, CAN], [k * FOOT, y1, CAN - 0.02], [k * KX, y0, KZ]], f.n)
    // the pale sill at the knee
    const z1 = KZ + SILL, gl = (z: number) => k * mix(KX, GX, (z - KZ) / (HX - KZ))
    poly(pale, [[k * (KX + 0.2), GS - 0.2, KZ - 0.05], [k * (KX + 0.2), GN + 0.2, KZ - 0.05], [k * (KX + 0.2), GN + 0.2, z1], [k * (KX + 0.2), GS - 0.2, z1]], [k, 0, 0]); poly(pale, [[k * (KX + 0.2), GS - 0.2, z1], [k * (KX + 0.2), GN + 0.2, z1], [gl(z1) - k * 0.2, GN + 0.2, z1], [gl(z1) - k * 0.2, GS - 0.2, z1]], UP); poly(pale, [[k * (KX + 0.2), GS - 0.2, KZ - 0.05], [k * (KX + 0.2), GN + 0.2, KZ - 0.05], [k * (KX - 0.1), GN + 0.2, KZ - 0.05], [k * (KX - 0.1), GS - 0.2, KZ - 0.05]], DN)
    for (const [y, e] of [[GS - 0.2, -1], [GN + 0.2, 1]]) poly(pale, [[k * (KX - 0.1), y, KZ - 0.05], [k * (KX + 0.2), y, KZ - 0.05], [k * (KX + 0.2), y, z1], [gl(z1) - k * 0.2, y, z1]], [0, e, 0])
    // glass; its ends lean with the gables
    const gy = (z: number, s: number) => { const t = (z - KZ) / (HX - KZ); return s < 0 ? GS - LEAN * t : GN + LEAN * t }, zt = HX + 0.05, dz = zt - z1, gn: V3 = [k * (HX - KZ), 0, -(GX - KX)], gk = Math.hypot(...gn), G = plane([gl(z1), 0, z1], [0, 1, 0], [(gl(zt) - gl(z1)) / dz, 0, 1], gn.map((v) => v / gk) as V3)
    poly(glass, [[gl(z1), gy(z1, -1), z1], [gl(z1), gy(z1, 1), z1], [gl(zt), gy(zt, 1), zt], [gl(zt), gy(zt, -1), zt]], gn)
    const all = [GS, ...POSTS.slice().reverse(), GN]
    for (const i of range(all.length - 1)) { const m = hi ? Math.max(1, Math.round((all[i + 1] - all[i]) / 1.26)) : 1; for (const j of range(m)) { const y = mix(all[i], all[i + 1], j / m); if (j) bar(dark, G, y, 0, y, dz, hi ? 0.07 : 0.16, 0.08) } }
    bar(dark, G, gy(z1, -1), 0.05, gy(z1, 1), 0.05, 0.1, 0.1); if (hi) bar(dark, G, gy(zt, -1), dz - 0.12, gy(zt, 1), dz - 0.12, 0.2, 0.1)
    // steel posts, bent at the knee
    for (const y of POSTS) { const o = 0.24, r = 0.15, m = hi ? 8 : 3, B: V3 = [k * (FOOT + 0.15 + o * g0), y, CAN - 0.1 + o * g1], K: V3 = [k * (KX + 0.42), y, KZ + 0.16], H: V3 = [k * (GX + 0.3), y, roof(GX + 0.3) - T + 0.03]; tube(dark, B, K, r, m); tube(dark, K, H, r, m); if (hi) { tube(dark, [k * (GX + 0.2), y, roof(GX) - T - 0.32], [k * (RX - 0.35), y, roof(RX) - T - 0.14], 0.16, 8, true); box(pale, k * FOOT - 0.3 + k * 0.4, k * FOOT + 0.3 + k * 0.4, y - 0.3, y + 0.3, CAN - 0.1, CAN + 0.12, 'b') } }
  }

  // ---- the gables: lean-to, arched wall of pale panels, glass band up to the roof
  const ach = (x: number) => roof(x) - 3.45, soff = (x: number) => roof(x) - T
  for (const k of [-1, 1]) {
    const Y = k < 0 ? GS : GN, c = k * LEAN, m = hi ? 24 : 12, hx = range(m + 1).map((i) => mix(-KX, KX, i / m)), P = (x: number, z: number, d = 0): V3 => [x, Y + k * d, z]
    const B0 = 7.7
    if (hi) { // panels in courses with open joints
      hx.slice(1).forEach((b, i) => { const a = hx[i]; poly(dark, [P(a, B0, -0.08), P(b, B0, -0.08), P(b, ach(b), -0.08), P(a, ach(a), -0.08)], [0, k, 0]) })
      const W = (2 * KX) / 27, H = 1.16, g = 0.025
      for (const i of range(27)) for (const j of range(6)) { const a = -KX + i * W + g, b = a + W - 2 * g, z0 = B0 + j * H + g, z1 = z0 + H - 2 * g, lo = Math.min(ach(a), ach(b)); if (z0 > lo - 0.02) { const t = ach(a) > ach(b) ? [a, mix(a, b, Math.min(1, Math.max(0, (ach(a) - z0) / (ach(a) - ach(b)))))] : [mix(b, a, Math.min(1, Math.max(0, (ach(b) - z0) / (ach(b) - ach(a) + 1e-9)))), b]; if (Math.max(ach(a), ach(b)) > z0 + 0.03) poly(pale, ach(a) > ach(b) ? [P(t[0], z0), P(t[1], z0), P(t[0], Math.min(z1, ach(a)))] : [P(t[0], z0), P(t[1], z0), P(t[1], Math.min(z1, ach(b)))], [0, k, 0]); continue }
        poly(pale, [P(a, z0), P(b, z0), P(b, Math.min(z1, ach(b))), P(a, Math.min(z1, ach(a)))], [0, k, 0]) }
    } else hx.slice(1).forEach((b, i) => { const a = hx[i]; poly(pale, [P(a, B0), P(b, B0), P(b, ach(b)), P(a, ach(a))], [0, k, 0]) })
    // glass band, leaning out; its ends meet the long sides' glass
    const X = (x: number, t: number) => x * mix(1, GX / KX, t), top = (x: number, t: number): V3 => { const xx = X(x, t); return [xx, Y + c * t, mix(ach(x) + 0.02, soff(xx) + 0.05, t)] }
    hx.slice(1).forEach((b, i) => { const a = hx[i]; poly(glass, [top(a, 0), top(b, 0), top(b, 1), top(a, 1)], [0, k, -0.3]) })
    hx.slice(1).forEach((b, i) => { const a = hx[i], q = (x: number, e: number, z: number): V3 => [x, Y + k * e, ach(x) + z]; poly(dark, [q(a, 0.14, -0.06), q(b, 0.14, -0.06), q(b, 0.14, 0.12), q(a, 0.14, 0.12)], [0, k, 0]); poly(dark, [q(a, 0.14, 0.12), q(b, 0.14, 0.12), q(b, -0.05, 0.12), q(a, -0.05, 0.12)], UP); poly(dark, [q(a, 0.14, -0.06), q(b, 0.14, -0.06), q(b, -0.09, -0.06), q(a, -0.09, -0.06)], DN) })
    for (const i of range(hi ? 57 : 13)) { const x = mix(-KX, KX, i / (hi ? 56 : 12)), e = i === 0 || i === (hi ? 56 : 12), w = e ? 0.2 : hi ? 0.035 : 0.09, d = e ? 0.16 : 0.1, A = top(x, 0), B = top(x, 1), q = (v: V3, s: number, o: number): V3 => [v[0] + s * w, v[1] + k * o, v[2]]; poly(dark, [q(A, -1, d), q(A, 1, d), q(B, 1, d), q(B, -1, d)], [0, k, 0]); for (const s of [-1, 1]) poly(dark, [q(A, s, -0.04), q(B, s, -0.04), q(B, s, d), q(A, s, d)], [s, 0, 0]) }
  }
  // lean-to of the south gable: panels at the corners, glass in between
  const lean = (k: number, foot: number, fz: number, x0: number, x1: number, p: Part, d = 0): Plane => { const Y = k < 0 ? GS : GN, dy = foot - Math.abs(Y), l = Math.hypot(dy, KZ - fz), f = plane([0, k * foot, fz], [1, 0, 0], [0, (-k * dy) / l, (KZ - fz) / l], [0, (k * (KZ - fz)) / l, dy / l]); poly(p, [f.at(x0, 0, d), f.at(x1, 0, d), f.at(x1, l, d), f.at(x0, l, d)], f.n); return f }
  const hip = (k: number, s: number, x0: number, foot: number) => { const Y = k * foot; poly(green, [[s * x0, Y, CAN - 0.02], [s * FOOT, Y, CAN - 0.02], [s * KX, k < 0 ? GS : GN, KZ], [s * x0, k < 0 ? GS : GN, KZ]], [0, k, 1]) }
  {
    const foot = 75.95, l = Math.hypot(foot + GS, KZ - CAN), Q = 29
    for (const s of [-1, 1]) hip(-1, s, Q, foot)
    const f = lean(-1, foot, CAN - 0.02, -Q, Q, glass), m = hi ? 46 : 10
    for (const i of range(m + 1)) bar(dark, f, mix(-Q, Q, i / m), 0, mix(-Q, Q, i / m), l, hi ? 0.07 : 0.18, 0.08)
    for (const t of hi ? [0.12, l * 0.66] : []) bar(dark, f, -Q, t, Q, t, 0.1, 0.1); bar(pale, f, -KX, l - 0.2, KX, l - 0.2, 0.55, 0.14, -0.05, true)
  }
  // the yard side: glass slope down to the flat roof over the yard, green slopes beside it
  {
    const foot = GN + (KZ - YZ), l = Math.hypot(foot - GN, KZ - YZ), m = hi ? 24 : 8
    const f = lean(1, foot, YZ - 0.02, -YX, YX, glass)
    for (const i of range(m + 1)) { const x = mix(-YX, YX, i / m); bar(dark, f, x, 0, x, l, hi ? 0.08 : 0.18, 0.09) }
    for (const t of hi ? [0.15, l / 3, (2 * l) / 3] : [l / 2]) bar(dark, f, -YX, t, YX, t, 0.1, 0.11); bar(pale, f, -KX, l - 0.2, KX, l - 0.2, 0.55, 0.14, -0.05, true)
    for (const s of [-1, 1]) { hip(1, s, YX, GN + KZ - CAN); poly(pale, [[s * YX, GN + KZ - CAN, CAN], [s * YX, foot, YZ], [s * YX, CN, YZ], [s * YX, CN, CAN]], [-s, 0, 0]) }
    poly(pale, [[-YX, foot - 0.05, YZ], [YX, foot - 0.05, YZ], [YX, YN, YZ], [-YX, YN, YZ]], UP); box(pale, -YX - 0.35, YX + 0.35, YN - 0.3, YN, -LIFT, YZ + 0.35)
    for (const s of [-1, 1]) box(pale, s * (YX + 0.175) - 0.175, s * (YX + 0.175) + 0.175, CN - 0.3, YN - 0.3, -LIFT, YZ + 0.35, 'n')
    if (hi) { for (const i of range(25)) tube(dark, [mix(-YX, YX, i / 24), YN - 0.15, YZ + 0.3], [mix(-YX, YX, i / 24), YN - 0.15, YZ + 1.3], 0.03, 4); for (const z of [0.8, 1.3]) tube(dark, [-YX - 0.1, YN - 0.15, YZ + z], [YX + 0.1, YN - 0.15, YZ + z], 0.035, 4, true) }
  }

  // ---- the canopy round the building: pale edge, light gravel deck (orthophoto), pale underside
  {
    const e = 0.4, D = CAN - 0.1, out: [number, number][] = [[CW, CS], [CE, CS], [CE, CN], [YX, CN], [-YX, CN], [CW, CN]]
    const inn = (x: number, y: number): [number, number] => [x + (x < -30 ? e : x > 30 ? -e : 0), y + (y < 0 ? e : -e)]
    out.forEach((a, i) => { const b = out[(i + 1) % 6]; if (i === 3) return; const A = inn(...a), B = inn(...b), n: V3 = [b[1] - a[1], -(b[0] - a[0]), 0]
      poly(pale, [[...a, UND], [...b, UND], [...b, CAN], [...a, CAN]], n); poly(pale, [[...a, CAN], [...b, CAN], [...B, CAN], [...A, CAN]], UP); poly(pale, [[...A, D], [...B, D], [...B, CAN], [...A, CAN]], neg(n)) })
    const flat = (p: Part, z: number, n: V3, x0: number, x1: number, y0: number, y1: number) => poly(p, [[x0, y0, z], [x1, y0, z], [x1, y1, z], [x0, y1, z]], n)
    for (const [p, z, n, o] of [[pale, D, UP, e], [pale, UND, DN, 0]] as [Part, number, V3, number][]) {
      const i = n === UP ? 1 : 0, sx = i ? FOOT - 0.3 : 40.9, sy = i ? 75.6 : 71.5, ny = i ? 74.9 : 71 // the deck runs under the slopes, the underside to the walls
      flat(p, z, n, CW + o, -sx, CS + o, CN - o); flat(p, z, n, sx, CE - o, CS + o, CN - o); flat(p, z, n, -sx, sx, CS + o, -sy); for (const s of [-1, 1]) flat(p, z, n, Math.min(s * YX, s * sx), Math.max(s * YX, s * sx), ny, CN - o)
    }
    for (const s of [-1, 1]) poly(pale, [[s * YX, GN - 0.5, UND], [s * YX, CN, UND], [s * YX, CN, CAN], [s * YX, GN - 0.5, CAN]], [-s, 0, 0])
    // panes in the canopy above the entrances
    for (const s of [-1, 1]) for (const i of range(6)) { const y = -46.2 + i * 1.3, x = s * 42.1; box(pale, x - 1.55, x + 1.55, y - 0.02, y + 1.12, D - 0.05, D + 0.16, 'b'); poly(teal, [[x - 1.4, y + 0.1, D + 0.23], [x + 1.4, y + 0.1, D + 0.23], [x + 1.4, y + 1, D + 0.23], [x - 1.4, y + 1, D + 0.23]], UP); for (const [a, b, n] of [[[x - 1.4, y + 0.1], [x + 1.4, y + 0.1], [0, -1, 0]], [[x - 1.4, y + 1], [x + 1.4, y + 1], [0, 1, 0]], [[x - 1.4, y + 0.1], [x - 1.4, y + 1], [-1, 0, 0]], [[x + 1.4, y + 0.1], [x + 1.4, y + 1], [1, 0, 0]]] as [number[], number[], V3][]) poly(pale, [[a[0], a[1], D + 0.16], [b[0], b[1], D + 0.16], [b[0], b[1], D + 0.23], [a[0], a[1], D + 0.23]], n) }
  }

  // ---- the ground floor
  /** Glazing between posts: four rows of panes, `pale` rows at the foot where asked. Seen from outside s runs to the right. */
  const H = UND + 0.02, zs = [0.95, 1.9, 2.75], FW = 0.39 + LIFT, FZ = 0.45 - FW / 2 // the foot rail runs on down to the yard's level
  const front = (f: Plane, s0: number, s1: number, posts: number[], solid: [number, number][] = []) => {
    poly(glass, [f.at(s0, 0), f.at(s1, 0), f.at(s1, H), f.at(s0, H)], f.n)
    bar(dark, f, s0 - 0.05, FZ, s1 + 0.05, FZ, FW, 0.12, -0.06, true); bar(dark, f, s0 - 0.05, H - 0.1, s1 + 0.05, H - 0.1, 0.2, 0.12, -0.06, true)
    for (const z of hi ? zs : [1.9]) bar(dark, f, s0 - 0.05, z, s1 + 0.05, z, hi ? 0.07 : 0.12, 0.09, -0.06, hi)
    for (const s of posts) if (hi) bar(dark, f, s, -LIFT, s, H, 0.24, 0.26, -0.06); else poly(dark, [f.at(s - 0.16, 0, 0.14), f.at(s + 0.16, 0, 0.14), f.at(s + 0.16, H, 0.14), f.at(s - 0.16, H, 0.14)], f.n)
    if (hi) { const c = [s0, ...posts, s1].sort((a, b) => a - b); c.slice(1).forEach((b, i) => { const m = Math.max(1, Math.round((b - c[i]) / 1.65)); for (const j of range(m - 1)) { const s = mix(c[i], b, (j + 1) / m); bar(dark, f, s, 0, s, H, 0.07, 0.08) } }) }
    for (const [a, b] of solid) { poly(pale, [f.at(a, 0.15, 0.17), f.at(b, 0.15, 0.17), f.at(b, 1.15, 0.17), f.at(a, 1.15, 0.17)], f.n); bar(pale, f, a, 1.12, b, 1.12, 0.06, 0.17, 0, true); for (const s of [a, b]) poly(pale, [f.at(s, 0.15, 0), f.at(s, 0.15, 0.17), f.at(s, 1.15, 0.17), f.at(s, 1.15, 0)], s === a ? neg(f.u) : f.u) }
  }
  const P0 = -37.7, P1 = -48.1 // portal, centred on the sign
  for (const k of [-1, 1]) {
    // west: s runs south; east: s runs north
    const u: V3 = [0, k, 0], f = plane([k * WX, 0, 0], u, UP, [k, 0, 0]), at = (y: number) => k * y, span = (y0: number, y1: number): [number, number] => [Math.min(at(y0), at(y1)), Math.max(at(y0), at(y1))]
    const q0 = span(GN, P0), q1 = span(P1, GS)
    front(f, ...q0, POSTS.filter((y) => y > P0 + 0.5).map(at), [span(-25, P0 + 0.3)]); front(f, ...q1, POSTS.filter((y) => y < P1 - 0.5).map(at), [span(-61, -71)])
    // the red portal: two jambs standing out, doors set back between round posts
    const xo = k * (WX + 2.1), xi = k * (WX - 1.1); for (const y of [P0, P1]) { const a = y === P0 ? y - 0.55 : y, b = a + 0.55; box(red, Math.min(xo, xi), Math.max(xo, xi), a, b, -LIFT, H) }
    const d = plane([xi, 0, 0], u, UP, [k, 0, 0]), [s0, s1] = span(P0 - 0.55, P1 + 0.55); poly(glass, [d.at(s0, 0), d.at(s1, 0), d.at(s1, H), d.at(s0, H)], d.n); bar(dark, d, s0, 2.55, s1, 2.55, 0.18, 0.14); bar(dark, d, s0, H - 0.12, s1, H - 0.12, 0.24, 0.14); bar(dark, d, s0, FZ, s1, FZ, FW, 0.14)
    for (const i of range(5)) { const s = mix(s0, s1, i / 4); bar(dark, d, s, -LIFT, s, H, 0.26, 0.2) }
    if (hi) for (const i of range(4)) { const a = mix(s0, s1, i / 4), b = mix(s0, s1, (i + 1) / 4); for (const t of [0.2, 0.5, 0.8]) bar(dark, d, mix(a, b, t), 0, mix(a, b, t), 2.5, t === 0.5 ? 0.14 : 0.1, 0.12); for (const t of [0.44, 0.56]) { const s = mix(a, b, t); tube(pale, d.at(s, 0.7, 0.22), d.at(s, 1.9, 0.22), 0.03, 6, true) } bar(dark, d, a, 1.15, b, 1.15, 0.05, 0.1) }
    for (const s of [0.27, 0.73]) { const y = mix(P0, P1, s); tube(pale, [k * (WX + 1.4), y, -LIFT], [k * (WX + 1.4), y, H], 0.17, hi ? 10 : 5) }
    // slim posts where the canopy turns the corners
    for (const y of [-80.1, ...(k < 0 ? [] : []), 79.6]) tube(pale, [k * 44.4, y, -LIFT], [k * 44.4, y, H], 0.17, hi ? 10 : 5)
    for (const y of [79.6]) for (const x of [38.5, 32.5]) tube(pale, [k * x, y, -LIFT], [k * x, y, H], 0.17, hi ? 10 : 5)
  }
  for (const x of [-38.6, -32.6, 40.5]) tube(pale, [x, -80.1, -LIFT], [x, -80.1, H], 0.17, hi ? 10 : 5)
  // south: glass in the corner recesses, between them a wall of slabs with a strip of windows under the canopy
  {
    const f = plane([0, GS, 0], [1, 0, 0], UP, [0, -1, 0]); front(f, -WX, WW, [-37.5, -32.3]); front(f, WE, WX, [])
    const w = plane([0, WY, 0], [1, 0, 0], UP, [0, -1, 0]), zb = 2.72, zt = H
    for (const [x, k] of [[WW, -1], [WE, 1]]) { const g = plane([x, GS, 0], [0, k, 0], UP, [k, 0, 0]), a = k < 0 ? 0 : WY - GS, b = k < 0 ? GS - WY : 0; wall(g, a, b, zb, zt) }
    wall(w, WW, WE, zb, zt)
  }
  function wall(g: Plane, a: number, b: number, zb: number, zt: number) {
    const m = Math.round((b - a) / 2.5)
    poly(pale, [g.at(a, -LIFT), g.at(b, -LIFT), g.at(b, 0.02), g.at(a, 0.02)], g.n)
    if (hi) { poly(dark, [g.at(a, 0, -0.08), g.at(b, 0, -0.08), g.at(b, zb, -0.08), g.at(a, zb, -0.08)], g.n); slabs(pale, g, range(m).flatMap((i) => range(3).map((j) => [mix(a, b, i / m), mix(a, b, (i + 1) / m), (j * zb) / 3, ((j + 1) * zb) / 3] as [number, number, number, number])), 0.022) } else poly(pale, [g.at(a, 0), g.at(b, 0), g.at(b, zb), g.at(a, zb)], g.n)
    poly(pale, [g.at(a, zb), g.at(b, zb), g.at(b, zb, -0.16), g.at(a, zb, -0.16)], UP); poly(glass, [g.at(a, zb - 0.02, -0.12), g.at(b, zb - 0.02, -0.12), g.at(b, zt, -0.12), g.at(a, zt, -0.12)], g.n); bar(dark, g, a, zb + 0.05, b, zb + 0.05, 0.1, -0.03, -0.13); for (const i of range(hi ? m + 1 : Math.round(m / 3) + 1)) { const s = mix(a, b, i / (hi ? m : Math.round(m / 3))); bar(dark, g, s, zb, s, zt, hi ? 0.08 : 0.2, -0.03, -0.13) }
  }
  // north: glass under the canopy on both sides of the yard roof
  for (const k of [-1, 1]) { const f = plane([0, GN, 0], [-1, 0, 0], UP, [0, 1, 0]); front(f, ...(k < 0 ? [YX, WX] : [-WX, -YX]) as [number, number], [k < 0 ? 33 : -33]); poly(pale, [[k * YX, GN - 0.3, -LIFT], [k * YX, YN - 0.3, -LIFT], [k * YX, YN - 0.3, YZ], [k * YX, CN, YZ], [k * YX, CN, UND + 0.02], [k * YX, GN - 0.3, UND + 0.02]].slice(0, 6) as V3[], [k, 0, 0]) }

  // ---- signs
  const west = plane([CW + 0.55, -38.7, CAN + 0.3], [0, -1, 0], UP, [-1, 0, 0])
  signs(pale, 'ARENA LEIPZIG', west, 1.0, 0.15, 8.6, 0, 0.16, true)
  box(dark, CW + 0.32, CW + 0.62, -47.5, -38.5, CAN + 0.14, CAN + 0.24)
  if (hi) for (const i of range(6)) { const y = mix(-38.9, -47.1, i / 5); box(dark, CW + 0.55, CW + 0.7, y - 0.04, y + 0.04, CAN - 0.1, CAN + 0.7, 'b') }
  const gable = plane([-4.4, GS, 9.05], [1, 0, 0], UP, [0, -1, 0])
  const two = plane(gable.at(0, 1.62), gable.u, UP, gable.n); signs(teal, 'QUARTERBACK', two, 1.12, 0.22, 11.8, 0.02, 0.09); signs(dark, 'IMMOBILIEN ARENA', gable, 1.12, 0.22, 15.5, 0.02, 0.09)
  { const L = plane([-7.9, GS, 9.05], [1, 0, 0], UP, [0, -1, 0]), o = { width: 0.3, depth: 0.07, figure: true, place: (u: number, v: number, w: number): V3 => { const q = L.at(u, v, 0.02 + w); return [q[0], q[1], q[2] + LIFT] } }; strokes(teal, [[[1.9, 0.15], [0.15, 0.15], [0.15, 2.6], [2.75, 2.6], [2.75, -0.4], [1.9, 0.45]], [[0.75, 1.9], [2.1, 1.9]], [[0.75, 1.3], [2.1, 1.3]], [[0.75, 0.75], [1.6, 0.75]]], o) }

  return [{ part: pale, material: PALE }, { part: green, material: GREEN }, { part: dark, material: DARK }, { part: red, material: RED }, { part: glass, material: GLASS }, { part: teal, material: TEAL }]
}

if (import.meta.main) await write('leipzig-quarterback-arena', 'Quarterback Immobilien Arena Leipzig', build)
