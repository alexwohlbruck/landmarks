/**
 * Norwegenkai terminal (Color Line), Kiel, Germany: the ferry terminal finished in 1997 on the east bank of the Hoern, a
 * hall raised on columns behind a leaning glass front, under a hanging roof curve. Built as photographed 2024 to 2026.
 * Original procedural geometry, CC0-1.0. Writes models/kiel-norwegenkai.glb and models/kiel-norwegenkai.detail.glb.
 * The wall helpers come from kiel-rathaus.ts, the letters' strokes from lettering.ts.
 *
 * Sources (all looked at for this model; nothing copied from any map or 3D imagery):
 *  - LoD2 building model (heights, roof section), DGM1 (ground) and DOP20 (roof plan, bents of both bridges),
 *    GeoBasis-DE/LVermGeo SH, CC BY 4.0, https://www.schleswig-holstein.de/LVERMGEOSH/
 *  - OpenStreetMap way/18922875 with its parts 734260751 to 734260754 and way/776085020, OpenStreetMap contributors, ODbL 1.0
 *  - Wikimedia Commons (https://commons.wikimedia.org/wiki/File:<title>):
 *    "Color Line Faehrterminal Kiel & Hafenhaus (2024).jpg" (umlaut; south-west end and back), JoachimKohler-HB, CC BY-SA 4.0
 *    "Kiel, Color Fantasy - 20260806 - 05.jpg" (August 2026: leaning glass, brackets, footbridge), AleWi, CC BY-SA 4.0
 *    "Norwegenkai msu2017-8896.jpg", "...-8897.jpg" (harbour front square on), "...-8488.jpg" (dusk, lit signs),
 *    Matthias Suessen, CC BY-SA 4.0; "Hoern und Norwegenkai.jpg" (umlaut; dusk), simmmox, CC BY-SA 4.0
 *    "Kiel, Color Line- 20260806 - 06.jpg", "Kiel, Color Line terminal, 20240712 - 15.jpg" (inside), AleWi, CC BY-SA 4.0
 *    "Norwegenkai, Kiel - 01.jpg" to "Norwegenkai, Kiel - 08.jpg" (2015 and 2018: gangway 02, walkway 04, ground floor 05
 *    and 06, north-east end 07, stair tower 08), DYVER, CC BY-SA 4.0
 *  - "Norwegenkai", de.wikipedia.org, CC BY-SA 4.0 (year of completion)
 *
 * Measured: outline, roof edge and section (LoD2), window rows and sign of the south-west end (photo rectified on the
 * wall's corners), pane grid, columns and signs of the harbour front (square-on photo), rooflights, solar panels and
 * bridge bents (DOP20). Published: the year. Estimated: the lean of the glass (1.4 m over its height, from the August
 * 2026 photo), depths of the ground-floor blocks' windows, the stairs.
 * Doubts: the back is only seen near its two ends; its window rhythm (three over four, every 7.2 m) is carried on between.
 * The stair towers further along the walkway are placed by the aerial photo and copied from the nearest one; the walkway
 * beyond 100 m from the hall is outside the aerial photo used and follows OpenStreetMap with the same bay.
 * Compromise: the blue of the round mark, of the Color Line letters on the end wall and of the port's sign shares the dark
 * stone's charcoal, to stay within six materials.
 * Left out: ships, the telescoping gangway beyond its fixed round head with its portal on the quay, the movable branch of
 * the walkway (way/776085019), floodlight masts, propeller, fences, border sheds, the podium the footbridge ends at, the
 * Hoernbruecke; colours of the round Color Line mark, block courses of the stone and the inside of the hall behind its glass.
 *
 * Local frame: -y is the harbour front to the north-west (bearing 307.4), +x the south-west end; heights in metres above
 * the ground, which is level here to a few decimetres and lies 1.25 m above y = 0, the lowest spot under the plan.
 */
import { Pen, strokes } from './lettering'
import { finish, PALETTE } from './palette'
import type { MaterialSpec, V3 } from './mesh'
import { Face, Kit, write, type Hole, type P2 } from './kiel-rathaus'

/** G: lit rooms; H: the hall's upper panes and the walkways, which stay dark in the dusk photos; B (signs) shares the dark stone's colour. */
const G = 'window', H = 'glazing', C = 'stone', S = 'slate', M = 'steel', W = 'sign', B = S
const MATS: Record<string, MaterialSpec> = {
  window: PALETTE.window,
  stone: finish('kiel-norwegenkai-pale-block', 0xcdc6b8),
  glazing: finish('kiel-norwegenkai-hall-glazing', 0x5f7b89, 0.35),
  slate: finish('kiel-norwegenkai-dark-stone', 0x505359),
  steel: finish('kiel-norwegenkai-light-metal', 0xb0b1ad, 0.6),
  sign: finish('neon-norwegenkai-white', 0xf1f0ea, 0.6),
}
const X0 = -50.6, X1 = 50.2, YF = -13.9, YB = 13.3, ZG = 6.3, LEAN = 1.4 / 12.2
/** The roof: its surface over y, a hanging curve lowest 8.6 m in from the back eave. */
const RX0 = -52.75, RX1 = 52.3, RY0 = -14.55, RY1 = 14.1, RT = 0.38
const roof = (y: number) => 15.4 + 0.0094 * (14.1 - y - 8.6) ** 2
const under = (y: number) => roof(y) - RT

/** The ground at the terminal, above the lowest spot under the long plan (a dip under the hall), where y = 0 is. */
const GROUND = 1.25
/** Everything is drawn from the ground up and lifted onto it; what starts at 0 runs down to y = 0. */
class Lifted extends Kit { override tri(m: string, a: V3, b: V3, c: V3) { const l = (p: V3): V3 => [p[0], p[1], Math.abs(p[2]) < 1e-9 ? 0 : p[2] + GROUND]; super.tri(m, l(a), l(b), l(c)) } }

/** The harbour front leans back as it rises. */
class Lean extends Face { override at(u: number, z: number, d = 0): V3 { return [this.a[0] + u, this.a[1] + (z - ZG) * LEAN - d, z] } }

/** Letters as centre lines, cap height 1: width, strokes. */
const ring = (w: number, h: number, n = 10): P2[] => Array.from({ length: n + 1 }, (_, i) => { const a = (i / n) * 2 * Math.PI + 0.3; return [w / 2 + (w / 2 - 0.08) * Math.cos(a), h / 2 + (h / 2 - 0.08) * Math.sin(a)] })
const GLYPHS: Record<string, [number, P2[][]]> = {
  N: [0.74, [[[0.08, 0], [0.08, 0.95], [0.66, 0.05], [0.66, 1]]]],
  O: [0.86, [ring(0.86, 1)]],
  R: [0.62, [[[0.08, 0], [0.08, 0.92], [0.38, 0.92], [0.51, 0.82], [0.51, 0.6], [0.38, 0.48], [0.16, 0.48]], [[0.34, 0.42], [0.56, 0]]]],
  W: [1.02, [[[0.05, 1], [0.27, 0.05], [0.51, 0.9], [0.75, 0.05], [0.97, 1]]]],
  E: [0.54, [[[0.54, 0.92], [0.08, 0.92], [0.08, 0.08], [0.54, 0.08]], [[0.16, 0.5], [0.48, 0.5]]]],
  G: [0.8, [[[0.7, 0.78], [0.58, 0.9], [0.4, 0.93], [0.2, 0.84], [0.08, 0.5], [0.2, 0.16], [0.4, 0.07], [0.6, 0.1], [0.72, 0.2], [0.72, 0.46], [0.46, 0.46]]]],
  K: [0.64, [[[0.08, 0], [0.08, 1]], [[0.58, 1], [0.14, 0.46]], [[0.27, 0.62], [0.6, 0]]]],
  A: [0.72, [[[0.05, 0], [0.36, 0.95], [0.67, 0]], [[0.17, 0.28], [0.55, 0.28]]]],
  I: [0.16, [[[0.08, 0], [0.08, 1]]]],
  C: [0.72, [[[0.68, 0.76], [0.56, 0.9], [0.4, 0.93], [0.2, 0.82], [0.08, 0.48], [0.18, 0.16], [0.36, 0.07], [0.54, 0.1], [0.68, 0.26]]]],
  L: [0.58, [[[0.12, 1], [0.12, 0.08], [0.56, 0.08], [0.58, 0.24]]]],
  o: [0.54, [ring(0.54, 0.68, 8)]],
  l: [0.2, [[[0.1, 1], [0.1, 0]]]],
  i: [0.2, [[[0.1, 0.66], [0.1, 0]], [[0.1, 0.96], [0.1, 0.82]]]],
  n: [0.52, [[[0.08, 0], [0.08, 0.66]], [[0.08, 0.44], [0.22, 0.6], [0.38, 0.59], [0.44, 0.44], [0.44, 0]]]],
  e: [0.5, [[[0.12, 0.35], [0.42, 0.35], [0.4, 0.53], [0.26, 0.61], [0.13, 0.53], [0.08, 0.35], [0.13, 0.15], [0.27, 0.07], [0.44, 0.16]]]],
  r: [0.38, [[[0.08, 0], [0.08, 0.66]], [[0.08, 0.42], [0.2, 0.58], [0.38, 0.6]]]],
  w: [0.74, [[[0.05, 0.66], [0.2, 0.05], [0.37, 0.6], [0.54, 0.05], [0.69, 0.66]]]],
  g: [0.52, [ring(0.52, 0.68, 8), [[0.44, 0.66], [0.44, -0.12], [0.3, -0.24], [0.1, -0.18]]]],
  k: [0.48, [[[0.08, 0], [0.08, 1]], [[0.43, 0.66], [0.14, 0.32]], [[0.23, 0.42], [0.46, 0]]]],
  a: [0.52, [ring(0.52, 0.68, 8), [[0.44, 0.66], [0.44, 0]]]],
}

function build(detail: boolean) {
  const k = new Lifted(0, 0, detail)
  /** A word spread from u0 to u1 on `at(u, z, d)`, standing in the surface behind it. */
  const word = (m: string, at: (u: number, z: number, d: number) => V3, text: string, u0: number, u1: number, z: number, cap: number, d0: number, d1: number, o: { shear?: number; w?: number; back?: boolean } = {}) => {
    const gap = 0.16, ws = [...text].map((c) => (c === ' ' ? 0.3 : GLYPHS[c][0])), sum = ws.reduce((a, b) => a + b, 0) + gap * (text.length - 1), s = (u1 - u0) / sum; let u = u0
    ;[...text].forEach((c, i) => { if (c !== ' ') { const p = new Pen(), a = u; for (const l of GLYPHS[c][1]) { const q = detail || l.length < 10 ? l : l.filter((_, j) => j % 2 === 0 || j === l.length - 1); p.moveTo(q[0]); for (const r of q.slice(1)) p.lineTo(r) } strokes(k.part(m), p.paths, { width: o.w ?? 0.16, depth: d1 - d0, back: o.back, place: (x, v, d) => { const p = at(a + x * s + v * cap * (o.shear ?? 0), z + v * cap, d0 + d); return [p[0], p[1], p[2] + GROUND] } }) } u += (ws[i] + gap) * s }) }
  const post = (m: string, x: number, y: number, r: number, z0: number, z1: number, capped = false) => { const n = detail ? 12 : 5, c = (z: number): V3[] => Array.from({ length: n }, (_, i) => { const a = ((i + 0.5) / n) * 2 * Math.PI; return [x + r * Math.cos(a), y + r * Math.sin(a), z] }); k.loft(m, [c(z0), c(z1)], capped) }
  /** A straight beam of rectangular section between two points of equal or unequal height, `w` wide and `h` high below the line. */
  const beam = (m: string, a: V3, b: V3, w: number, h: number) => { const l = Math.hypot(b[0] - a[0], b[1] - a[1]), nx = (-(b[1] - a[1]) / l) * (w / 2), ny = ((b[0] - a[0]) / l) * (w / 2), P = (p: V3, s: number, d: number): V3 => [p[0] + nx * s, p[1] + ny * s, p[2] - d]
    k.quad(m, P(a, -1, 0), P(b, -1, 0), P(b, 1, 0), P(a, 1, 0)); k.quad(m, P(a, 1, h), P(b, 1, h), P(b, -1, h), P(a, -1, h)); k.quad(m, P(a, -1, h), P(b, -1, h), P(b, -1, 0), P(a, -1, 0)); k.quad(m, P(b, 1, h), P(a, 1, h), P(a, 1, 0), P(b, 1, 0)); k.quad(m, P(a, 1, h), P(a, -1, h), P(a, -1, 0), P(a, 1, 0)); k.quad(m, P(b, -1, h), P(b, 1, h), P(b, 1, 0), P(b, -1, 0)) }

  // ---------------------------------------------------------------- the roof
  const ys = Array.from({ length: (detail ? 16 : 7) + 1 }, (_, i) => RY0 + ((RY1 - RY0) * i) / (detail ? 16 : 7))
  for (let i = 0; i + 1 < ys.length; i++) { const a = ys[i], b = ys[i + 1], q = (x: number, y: number, d: number): V3 => [x, y, roof(y) - d]
    k.quad(M, q(RX0, a, 0), q(RX1, a, 0), q(RX1, b, 0), q(RX0, b, 0)); k.quad(M, q(RX0, b, RT), q(RX1, b, RT), q(RX1, a, RT), q(RX0, a, RT)); k.quad(M, q(RX1, a, RT), q(RX1, b, RT), q(RX1, b, 0), q(RX1, a, 0)); k.quad(M, q(RX0, b, RT), q(RX0, a, RT), q(RX0, a, 0), q(RX0, b, 0)) }
  k.quad(M, [RX0, RY0, under(RY0)], [RX1, RY0, under(RY0)], [RX1, RY0, roof(RY0)], [RX0, RY0, roof(RY0)]); k.quad(M, [RX1, RY1, under(RY1)], [RX0, RY1, under(RY1)], [RX0, RY1, roof(RY1)], [RX1, RY1, roof(RY1)])
  /** The roof drawn is made of flat strips: its height there. */
  const top = (y: number) => { const i = Math.min(ys.length - 2, Math.max(0, ys.findIndex((v) => v > y) - 1)), t = (y - ys[i]) / (ys[i + 1] - ys[i]); return roof(ys[i]) + (roof(ys[i + 1]) - roof(ys[i])) * t }
  if (detail) for (let n = 0; n <= 72; n++) { const x = RX0 + 0.35 + (n * (RX1 - RX0 - 0.7)) / 72, w = 0.035, h = 0.075; for (let i = 0; i + 1 < ys.length; i++) { const a = ys[i], b = ys[i + 1], q = (u: number, y: number, e: number): V3 => [u, y, roof(y) + e]
    k.quad(M, q(x - w, a, h), q(x + w, a, h), q(x + w, b, h), q(x - w, b, h)); k.quad(M, q(x + w, a, 0), q(x + w, b, 0), q(x + w, b, h), q(x + w, a, h)); k.quad(M, q(x - w, b, 0), q(x - w, a, 0), q(x - w, a, h), q(x - w, b, h)); if (!i) k.quad(M, q(x - w, a, 0), q(x + w, a, 0), q(x + w, a, h), q(x - w, a, h)); if (i === ys.length - 2) k.quad(M, q(x + w, b, 0), q(x - w, b, 0), q(x - w, b, h), q(x + w, b, h)) } }
  { // the valley gutter, rooflights, two vent hoods
    const pad = (m: string, x0: number, x1: number, y0: number, y1: number, h: number, sink = 0.1) => { const P = (x: number, y: number, e: number): V3 => [x, y, top(y) + e], c: P2[] = [[x0, y0], [x1, y0], [x1, y1], [x0, y1]]; k.poly(m, c.map(([x, y]) => P(x, y, h))); c.forEach(([x, y], i) => { const [v, w] = c[(i + 1) % 4]; k.quad(m, P(x, y, -sink), P(v, w, -sink), P(v, w, h), P(x, y, h)) }) }
    pad(S, -49.2, 49.4, 6.2, 6.6, 0.15)
    for (let i = 0; i < 8; i++) { const x = -36 + i * 9 + (i > 3 ? 9 : 0); pad(M, x - 1.15, x + 1.15, -9.4, -7.6, 0.16); if (detail) pad(H, x - 0.95, x + 0.95, -9.2, -7.8, 0.24, -0.1) }
    for (const x of [-32.6, 21.2]) { post(M, x, 2.9, 0.75, top(2.9) - 0.2, top(2.9) + 0.9, true); if (detail) k.lathe(M, x, 2.9, [[0.75, top(2.9) + 0.85], [1, top(2.9) + 0.95], [1, top(2.9) + 1.15], [0.2, top(2.9) + 1.4]], 12) }
  }

  // ---------------------------------------------------------------- the leaning glass to the harbour
  const F = new Lean(k, [X0, YF], [X1, YF]), L = F.L, ZT = 18.35, ZL = 11.7
  F.rect(G, 0, L, 7.5, ZL); F.rect(H, 0, L, ZL, ZT)
  { // the dark foot of the glass, its underside and the floor slab behind
    F.block(S, 0.12, L - 0.12, ZG - 0.25, 7.5, 0.09, 0, 'blr'); k.quad(M, [X0, -13.3, ZG - 0.25], [X1, -13.3, ZG - 0.25], [X1, F.at(0, ZG - 0.25)[1], ZG - 0.25], [X0, F.at(0, ZG - 0.25)[1], ZG - 0.25])
    k.box(M, X0 + 0.05, X1 - 0.05, -13.3, YB - 0.05, 5.6, 6.2, 't'); k.quad(M, [X0 + 0.05, YB - 0.05, 6.2], [X0 + 0.05, -13.3, 6.2], [X1 - 0.05, -13.3, 6.2], [X1 - 0.05, YB - 0.05, 6.2])
    const us = [1.1, ...Array.from({ length: 44 }, (_, i) => 1.1 + ((L - 2.3) * (i + 1)) / 44)], w = detail ? 0.045 : 0.075, e = 0.17
    for (const [i, u] of us.entries()) if (detail || i % 2 === 0) F.block(M, u - w, u + w, ZG - 0.25, ZT, e, detail ? 0.05 : 0, 'btu')
    F.block(M, 0, 0.12, ZG - 0.25, ZT, e, 0, 'bt'); F.block(M, L - 0.12, L, ZG - 0.25, ZT, e, 0, 'bt')
    for (const z of [7.5, 9.6, 11.7, 13.7, 15.7]) F.block(M, 0.12, L - 0.12, z - w, z + w, e - 0.03, 0, 'blr')
  }
  { // signs on the front
    const at = (u: number, z: number, d: number) => F.at(u, z, d), cx = -X0 - 40.55, d0 = detail ? 0.25 : 0
    F.block(B, cx - 0.98, cx + 0.98, 16.05, 18.1, 0.42, 0, 'b')
    for (let i = 0; i < 5; i++) { const a = (i / 5) * 2 * Math.PI + Math.PI / 2, r = 0.5, p = (s: number, t: number): P2 => [cx + Math.cos(a) * s - Math.sin(a) * t, 17.15 + Math.sin(a) * s + Math.cos(a) * t]; F.slab(W, [p(r - 0.3, 0), p(r, -0.2), p(r + 0.24, 0), p(r, 0.2)], 0.5, 0.42) }
    if (detail) F.block(W, cx - 0.7, cx + 0.7, 16.22, 16.34, 0.5, 0.42, 'b')
    word(W, at, 'NORWEGENKAI', -X0 - 39.1, -X0 - 29.1, 15.9, 1, d0, 0.42, { w: 0.18, back: detail })
    word(W, at, 'Color Line', -X0 + 22.8, -X0 + 32.1, 15.75, 1.5, d0, 0.42, { shear: 0.2, w: 0.17, back: detail })
    // near by, the letters stand before the glazing bars on two carrier rails each
    if (detail) for (const [a, b, z] of [[-39.05, -29.15, 16.05], [-39.05, -29.15, 16.65], [23, 31.95, 15.95], [23.2, 32, 16.55]]) F.block(M, a - X0, b - X0, z, z + 0.09, 0.27, 0, 'b')
    if (detail) F.block(M, 30.105 - X0 - 0.07, 30.105 - X0 + 0.07, 17, 17.14, 0.27, 0, 'b') // the dot of the i
  }
  // brackets carrying the front eave, one to each column
  const cols = Array.from({ length: 12 }, (_, i) => X0 + 1.1 + 8.97 * i)
  for (const x of cols) { const w = 0.16, pr: P2[] = [[-12.45, under(-12.45) - 0.62], [-14.25, under(-14.25) - 0.22], [-14.25, under(-14.25) + 0.08], [-12.45, under(-12.45) + 0.08]], P = (s: number) => pr.map(([y, z]): V3 => [x + s * w, y, z])
    k.poly(M, P(-1)); k.poly(M, P(1).reverse()); const a = P(-1), b = P(1); k.quad(M, a[1], a[0], b[0], b[1]); k.quad(M, a[2], a[1], b[1], b[2]) }

  // ---------------------------------------------------------------- the two ends and the back
  /** Fill between a level and the underside of the roof on an end wall, in slices that follow the curve. */
  const curved = (f: Face, m: string, y0: number, y1: number, u: (y: number) => number, z: number, d = 0) => { const n = Math.max(1, Math.round((y1 - y0) / (detail ? 1.6 : 5))); for (let i = 0; i < n; i++) { const a = y0 + ((y1 - y0) * i) / n, b = y0 + ((y1 - y0) * (i + 1)) / n, q = [f.at(u(a), z, d), f.at(u(b), z, d), f.at(u(b), top(b) - 0.2, d), f.at(u(a), top(a) - 0.2, d)]; k.poly(m, u(b) > u(a) ? q : q.reverse()) } }
  const narrow = (u: number, z0: number, z1: number, w = 0.85): Hole => ({ u0: u, u1: u + w, z0, z1, depth: 0.32, bars: [0, [0.72]], bar: M, frame: true })
  const rail = (f: Face, u0: number, u1: number, z: number, us: number[]) => { if (!detail) return; for (const e of [0, 0.23]) f.block(M, u0, u1, z + e, z + e + 0.05, 0.27, 0.21, ''); for (const u of us) f.block(M, u - 0.03, u + 0.03, z - 0.04, z + 0.32, 0.21, 0, 'b') }
  const end = (f: Face, sw: boolean) => {
    const u = (y: number) => (sw ? y - YF : YB - y), g = sw ? -10 : -6.7, yt = YF + (ZT - ZG) * LEAN, lo = ZG - 0.25
    // glass: the sloping sliver, then upright slices
    { const e = (z: number) => u(YF + (z - ZG) * LEAN), put = (m: string, ...p: V3[]) => k.poly(m, sw ? p : p.reverse()); put(G, f.at(e(lo), lo), f.at(u(g), lo), f.at(u(g), ZL), f.at(e(ZL), ZL)); put(H, f.at(e(ZL), ZL), f.at(u(yt), ZL), f.at(u(yt), ZT)) }
    curved(f, H, yt, g, u, ZL); curved(f, H, g, YB, u, 14.2, -0.08)
    // stone with its windows, returned round the glass
    const a = sw ? u(g) : -0.12, b = sw ? u(YB) + 0.12 : u(g), hs: Hole[] = []
    if (sw) for (const [z0, z1] of [[11.5, 13.2], [7.65, 9.65]]) { for (let i = 0; i < 3; i++) hs.push(narrow(6.98 + 1.76 * i, z0, z1)); for (let i = 0; i < 6; i++) hs.push(narrow(13.72 + 1.76 * i, z0, z1)); rail(f, 6.1, 23.7, z0 + 0.3, [6.6, 9.75, 13.2, 16.9, 20.4, 23.6]) }
    else for (const [z0, z1] of [[11.5, 13.2], [7.65, 9.65]]) { for (let i = 0; i < 3; i++) hs.push(narrow(1.6 + 1.76 * i, z0, z1)); rail(f, 1.1, 6.5, z0 + 0.3, [1.3, 3.05, 6.3]) }
    f.wall(C, a, b, 5.98, 14.2, hs, 0.12); k.quad(C, ...((q: V3[]) => q as [V3, V3, V3, V3])([f.at(a, 14.2, 0.12), f.at(b, 14.2, 0.12), f.at(b, 14.2, -0.3), f.at(a, 14.2, -0.3)])); k.quad(C, f.at(a, 5.98, -0.3), f.at(b, 5.98, -0.3), f.at(b, 5.98, 0.12), f.at(a, 5.98, 0.12))
    if (sw) k.quad(C, f.at(a, 5.98, -0.3), f.at(a, 5.98, 0.12), f.at(a, 14.2, 0.12), f.at(a, 14.2, -0.3)); else k.quad(C, f.at(b, 5.98, 0.12), f.at(b, 5.98, -0.3), f.at(b, 14.2, -0.3), f.at(b, 14.2, 0.12))
    for (const h of hs) if (detail) f.block(M, h.u0 - 0.05, h.u1 + 0.05, h.z0 - 0.06, h.z0 + 0.07, 0.22, -0.16, 'b')
    // glazing bars: uprights to the roof, rails along the panes
    const w = detail ? 0.04 : 0.07, bar = (y: number, z0: number, d: number) => { const c = u(y), m = Math.min(top(y - 0.1), top(y + 0.1)) - 0.2; f.block(M, c - w, c + w, z0, m, d + 0.08, d, 'btu') }
    for (let y = g - 0.15; y > yt; y -= sw ? 1.65 : 2.05) bar(y, lo, 0); for (let y = g + 2.24; y < YB - 0.5; y += 2.24) if (detail || Math.round((y - g) / 2.24) % 2 === 0) bar(y, 14.2, -0.08)
    for (const z of [7.5, 9.6, 11.7, 13.7, 15.7]) { const y0 = YF + (z - ZG) * LEAN + 0.06, uu = [u(y0), u(g)].sort((p, q) => p - q); f.block(M, uu[0], uu[1], z - w, z + w, 0.06, 0, 'b') } f.block(M, Math.min(u(YF), u(g)) + (sw ? 0.12 : 0), Math.max(u(YF), u(g)) - (sw ? 0 : 0.12), lo, lo + 0.3, 0.09, 0, 'b')
    { const at = (z: number, e: number, d: number) => f.at(u(YF + (z - ZG) * LEAN) + (sw ? e : -e), z, d), q = (...v: V3[]) => k.poly(M, sw ? v : v.reverse()); q(at(lo, -0.05, 0.1), at(lo, 0.13, 0.1), at(ZT, 0.13, 0.1), at(ZT, -0.05, 0.1)); q(at(lo, 0.13, 0.1), at(lo, 0.13, 0), at(ZT, 0.13, 0), at(ZT, 0.13, 0.1)); q(at(lo, -0.05, 0), at(lo, -0.05, 0.1), at(ZT, -0.05, 0.1), at(ZT, -0.05, 0)); q(at(lo, -0.05, 0), at(lo, 0.13, 0), at(lo, 0.13, 0.1), at(lo, -0.05, 0.1)) }
  }
  const SW = k.face([X1, YF], [X1, YB]), NE = k.face([X0, YB], [X0, YF]), R = k.face([X1, YB], [X0, YB])
  end(SW, true); end(NE, false)
  { // Color Line on the south-west end: the round mark and the name in blue
    const f = SW; word(B, (u, z, d) => f.at(u, z, d), 'Color Line', 16.4, 21.4, 10.12, 0.82, 0.12, 0.3, { shear: 0.2, w: 0.18 }); const n = detail ? 14 : 8, c = (r: number, s = 1): P2[] => Array.from({ length: n }, (_, i) => [15.5 + r * s * Math.cos((i / n) * 2 * Math.PI), 10.5 + r * Math.sin((i / n) * 2 * Math.PI)] as P2)
    f.slab(B, c(0.46), 0.26, 0.12); if (detail) f.slab(W, c(0.27), 0.33, 0.26)
  }
  { // the back: three windows over four in every bay, glass strip and fins under the eave
    const hs: Hole[] = []; for (let g = 0; g < 14; g++) { const u = 2.1 + 7.2 * g; for (let i = 0; i < 3; i++) hs.push(narrow(u + 1.8 * i, 11.5, 13.2, 1.2)); for (let i = 0; i < (g === 13 ? 3 : 4); i++) hs.push(narrow(u + 1.8 * i, 7.65, 9.65, 1.2)); rail(R, u - 0.45, u + 5.25, 11.8, [u - 0.3, u + 1.5, u + 5.05]) } rail(R, 1.6, 99.2, 7.95, Array.from({ length: 28 }, (_, i) => 1.8 + 3.6 * i))
    R.wall(C, -0.12, R.L + 0.12, 5.98, 14.2, hs, 0.12); k.quad(C, R.at(-0.12, 14.2, 0.12), R.at(R.L + 0.12, 14.2, 0.12), R.at(R.L + 0.12, 14.2, -0.3), R.at(-0.12, 14.2, -0.3)); k.quad(C, R.at(-0.12, 5.98, -0.3), R.at(R.L + 0.12, 5.98, -0.3), R.at(R.L + 0.12, 5.98, 0.12), R.at(-0.12, 5.98, 0.12))
    if (detail) for (const h of hs) R.block(M, h.u0 - 0.05, h.u1 + 0.05, h.z0 - 0.06, h.z0 + 0.07, 0.22, -0.16, 'b')
    const zt = top(YB) - 0.2; R.rect(H, 0.08, R.L - 0.08, 14.2, zt, -0.08); const n = 45, w = detail ? 0.045 : 0.08; for (let i = 0; i <= n; i++) if (detail || i % 5 === 0) { const u = Math.min(R.L - 0.25, Math.max(0.25, (R.L * i) / n)); R.block(M, u - w, u + w, 14.2, zt, 0.0, -0.08, 'btu') }
    for (const x of cols) { const u = X1 - x; R.block(M, u - 0.09, u + 0.09, 15.02, top(YB + 0.75) - 0.25, 0.78, -0.08, 'bt') }
  }

  // ---------------------------------------------------------------- below the hall
  for (const x of cols) { post(M, x, -12.85, 0.44, 0, 5.62); post(M, x, 12.2, 0.44, 0, 5.62) } for (const x of [cols[0], cols[11]]) for (const y of [-4.5, 4]) post(M, x, y, 0.44, 0, 5.62)
  /** Bands of windows: [from, to, sill, head, panes]. */
  const bands = (l: [number, number, number, number, number][]): Hole[] => l.map(([u0, u1, z0, z1, n]) => ({ u0, u1, z0, z1, depth: 0.25, bars: [n - 1, []], bar: M, frame: true }))
  const block = (x0: number, x1: number, y0: number, y1: number, holes: Hole[][]) => { const c: P2[] = [[x0, y0], [x1, y0], [x1, y1], [x0, y1]]; return c.map((a, i) => { const f = k.face(a, c[(i + 1) % 4]); f.wall(S, 0, f.L, 0, 5.62, holes[i]); return f }) }
  { // the south-west block: offices behind bands of windows
    const x0 = 12.1, f = block(x0, 47.1, -10.2, 9.8, [
      bands([[11.6, 14.8, 4.05, 5, 2], [16.3, 19.4, 4.05, 5, 2], [22, 27.7, 4.05, 5, 4], [29, 34.4, 4.05, 5, 4], [4.8, 10.1, 0.95, 2, 4], [12.9, 18.8, 0.95, 2, 4], [22, 27.7, 0.95, 2, 4], [29, 34.4, 0.95, 2, 4]]),
      bands([[1.2, 6.3, 3.95, 5.05, 2], [1.2, 7.6, 0.75, 2.2, 2], [16.4, 18.4, 3.95, 5.05, 1], [16.4, 18.8, 0.75, 2.2, 1]]),
      bands([[1.6, 9.6, 3.95, 5.05, 5], [1.6, 9.6, 0.75, 2.2, 5], [12.6, 20.6, 3.95, 5.05, 5], [12.6, 20.6, 0.75, 2.2, 5], [23.8, 31.8, 3.95, 5.05, 5], [23.8, 31.8, 0.75, 2.2, 5]]),
      bands([[1.6, 5.4, 0.95, 2.2, 2], [13.6, 17.4, 0.95, 2.2, 2]])])
    // two glazed entrances with a door frame each
    for (const [g, u] of [[f[1], 10.6], [f[3], 9.2]] as [Face, number][]) { const w = 2.3; g.block(G, u, u + w, 0, 5.62, 0.1, 0, 'bt'); for (const a of [u - 0.05, u + w / 2 - 0.05, u + w - 0.05]) g.block(M, a, a + 0.1, 0, 5.62, 0.2, 0, 'bt'); for (const z of [2.45, 4]) g.block(M, u + 0.05, u + w - 0.05, z, z + 0.12, 0.17, 0.1, 'blr') }
    if (detail) for (const u of [2.2, 13.6]) for (let i = 0; i < 5; i++) f[3].block(M, u, u + 3.2, 3.65 + i * 0.26, 3.75 + i * 0.26, 0.1, 0, 'b')
  }
  { // the north-east block: plant rooms with louvred doors, the quay's name by the corner
    const f = block(-44, -22, -10.2, 9.8, [[], [], [], []])
    for (const [u, w] of [[2.1, 1.1], [4.7, 1.1], [6.5, 1.1], [10.2, 1.7], [13.7, 1.1], [17.2, 1.1]]) { f[0].block(M, u, u + w, 0.1, 2.75, 0.07, 0, 'b'); if (detail) for (let i = 0; i < 8; i++) f[0].block(S, u + 0.1, u + w - 0.1, 0.25 + i * 0.31, 0.4 + i * 0.31, 0.14, 0.07, 'b') }
    if (detail) word(W, (u, z, d) => f[3].at(u, z, d), 'Norwegenkai', 0.7, 3, 3.1, 0.42, 0, 0.09)
  }
  { // the glazed stair and escalator hall between them
    const x0 = -8.4, x1 = 5.2, y0 = -7, y1 = 7, c: P2[] = [[x0, y0], [x1, y0], [x1, y1], [x0, y1]]
    c.forEach((a, i) => { const f = k.face(a, c[(i + 1) % 4]), n = detail ? 9 : 4, w = detail ? 0.05 : 0.08; f.rect(G, 0, f.L, 0.3, 5.62); f.block(S, -0.06, f.L + 0.06, 0, 0.3, 0.06, 0, 'b'); for (let j = 0; j <= n; j++) { const u = Math.min(f.L - w, Math.max(w, (f.L * j) / n)); f.block(M, u - w, u + w, 0.3, 5.62, 0.12, 0, 'btu') } for (const z of detail ? [2.5, 4.1] : [2.5]) f.block(M, 0, f.L, z - w, z + w, 0.08, 0, 'blr')
      if (i % 2 === 0) { const s = i ? -1 : 1, m = f.L / 2, p = (u: number, z: number): P2 => [m + s * u, z], v = [p(-4.6, 0.35), p(-3.4, 0.35), p(5.2, 5.5), p(3.9, 5.5)]; f.slab(S, s > 0 ? v : v.reverse(), 0.2, 0) } })
  }

  // ---------------------------------------------------------------- the glazed walkway to the north-east
  const bent = (m: string, x: number, y: number, half: number, zt: number, w: number, mid: number) => { for (const s of [-1, 1]) { const c = y + s * half; if (detail) { k.box(m, x - w, x + w, c - w, c - w + 0.06, 0, zt, 'tu'); k.box(m, x - w, x + w, c + w - 0.06, c + w, 0, zt, 'tu'); k.box(m, x - 0.04, x + 0.04, c - w + 0.06, c + w - 0.06, 0, zt, 'tufb') } else k.box(m, x - w, x + w, c - w, c + w, 0, zt, 'tu') }
    k.box(m, x - w * 0.8, x + w * 0.8, y - half + w, y + half - w, zt - 0.45, zt, 'tfb'); if (detail) k.box(m, x - w * 0.7, x + w * 0.7, y - half + w, y + half - w, mid, mid + 0.3, 'fb') }
  { const xa = -50.75, xb = -205.35, yc = (x: number) => 0.29 + ((x - xa) / (xb - xa)) * 3.65, hw = 1.93, P = (x: number, s: number): P2 => [x, yc(x) + s * hw], z0 = 6, z1 = 6.8, z2 = 9.4, z3 = 9.9
    const har = k.face(P(xb, -1), P(xa, -1)), land = k.face(P(xa, 1), P(xb, 1)), far = k.face(P(xb, 1), P(xb, -1)), n = detail ? 88 : 10
    for (const f of [har, land, far]) { f.block(M, -0.08, f.L + 0.08, z0, z1, 0.08, 0, f === far ? 'b' : 'blr'); f.rect(H, 0, f.L, z1, z2); f.block(M, -0.2, f.L + 0.2, z2, z3, 0.2, 0, f === far ? 'b' : 'blr')
      const m = f === far ? 2 : n; for (let i = 0; i <= m; i++) { const w = detail ? 0.04 : 0.09, u = Math.min(f.L - w, Math.max(w, (f.L * i) / m)); f.block(M, u - w, u + w, z1, z2, 0.08, 0, 'btu') } if (detail) f.block(M, 0, f.L, 7.85, 7.93, 0.06, 0, 'blr') }
    const o = 0.2, q = (x: number, s: number, z: number, e: number): V3 => [x, yc(x) + s * (hw + e), z]
    k.quad(M, q(xb - o, -1, z3, o), q(xa, -1, z3, o), q(xa, 1, z3, o), q(xb - o, 1, z3, o)); k.quad(M, q(xb - 0.08, 1, z0, 0.08), q(xa, 1, z0, 0.08), q(xa, -1, z0, 0.08), q(xb - 0.08, -1, z0, 0.08))
    // solar panels between the vents
    for (const [a, b] of [[-74.6, -58.8], [-84.3, -76.6], [-93.8, -86], [-109.4, -95.6], [-127, -110.2], [-144.5, -127.8], [-161.5, -145.3], [-178.5, -162.3], [-195.5, -179.3]]) { const f = k.face([a, yc((a + b) / 2) - 1.55], [b, yc((a + b) / 2) - 1.55]); f.block(S, 0, b - a, z3 - 0.02, z3 + 0.14, 0, -3.1, 'u'); if (detail) for (let i = 1; i < Math.round((b - a) / 2); i++) { const u = ((b - a) * i) / Math.round((b - a) / 2); f.block(M, u - 0.04, u + 0.04, z3 + 0.14, z3 + 0.2, -0.05, -3.05, 'u') } }
    for (const x of [-56.6, -75.6, -85.15, -94.7]) { k.box(M, x - 0.55, x + 0.55, yc(x) - 0.55, yc(x) + 0.55, z3, z3 + 0.55, 'u'); if (detail) k.box(M, x - 0.7, x + 0.7, yc(x) - 0.7, yc(x) + 0.7, z3 + 0.55, z3 + 0.72) }
    for (let i = 0; i < 12; i++) { const x = -66 - 12 * i; bent(M, x, yc(x), 1.35, z0, 0.21, 3.7) }
    // stair towers: a concrete slab with a flight on each side
    for (const x of [-65.2, -113.2, -161.2]) { const y = yc(x) + 4.1, m = y + 0.22; k.box(M, x - 1.2, x + 1.2, y - 0.22, m, 0, 13.1)
      const flight = (xa: number, za: number, xb: number, zb: number, y0: number, y1: number) => { const n = detail ? 12 : 0; for (const yy of detail ? [y0 + 0.05, y1 - 0.05] : [(y0 + y1) / 2]) beam(M, [xa, yy, za + 0.14], [xb, yy, zb], detail ? 0.1 : y1 - y0, 0.3); for (let i = 0; i < n; i++) { const t = i / n, c = xa + (xb - xa) * (t + 0.5 / n), z = za + (zb - za) * ((i + 1) / n) - 0.03; k.box(M, c - 0.17, c + 0.17, y0 + 0.1, y1 - 0.1, z - 0.05, z) }
        if (detail) for (const yy of [y0 + 0.05, y1 - 0.05]) { beam(M, [xa, yy, za + 1.05], [xb, yy, zb + 1], 0.05, 0.05); beam(M, [xa, yy, za + 0.6], [xb, yy, zb + 0.55], 0.04, 0.04); for (let i = 0; i <= 3; i++) { const t = i / 3, c = xa + (xb - xa) * t, z = za + (zb - za) * t; k.box(M, c - 0.03, c + 0.03, yy - 0.03, yy + 0.03, z - 0.05, z + 1.02, 'u') } } }
      const pad = (xa: number, xb: number, y0: number, y1: number, z: number, open: string) => { k.box(M, xa, xb, y0, y1, z - 0.22, z); if (!detail) return; const g = open.includes('f') ? 0.3 : 0.04, s: [string, V3, V3][] = [['l', [xa + 0.04, y0 + g, 0], [xa + 0.04, y1 - 0.04, 0]], ['r', [xb - 0.04, y0 + g, 0], [xb - 0.04, y1 - 0.04, 0]], ['f', [xa + 0.04, y0 + 0.04, 0], [xb - 0.04, y0 + 0.04, 0]], ['b', [xa + 0.04, y1 - 0.04, 0], [xb - 0.04, y1 - 0.04, 0]]]
        for (const [c, a, b] of s) if (!open.includes(c)) { for (const h of [0.5, 1.02]) beam(M, [a[0], a[1], z + h], [b[0], b[1], z + h], 0.05, 0.05); for (const p of [a, b]) k.box(M, p[0] - 0.03, p[0] + 0.03, p[1] - 0.03, p[1] + 0.03, z, z + 1.02, 'u') } }
      const lo = [m, m + 1.4], up = [y - 1.62, y - 0.22]
      flight(x - 3.9, 0.3, x + 1.1, 3.2, lo[0], lo[1]); pad(x + 1.1, x + 3, up[0], lo[1], 3.2, 'l'); flight(x + 1.1, 3.2, x - 2.6, 6.55, up[0], up[1]); pad(x - 4.1, x - 2.6, yc(x) + hw + 0.02, up[1], 6.7, 'rf')
    }
    { // the nearest tower carries the quay's name upright and a thin mast
      const x = -65.2, y = yc(x) + 4.1 + 0.22; k.lathe(M, x - 1.12, y - 0.05, [[0.06, 13.05], [0.05, 17.6]], detail ? 6 : 4); if (detail) word(W, (u, z, d) => [x - 1 + z, y + d, 7.9 + u] as V3, 'Norwegenkai', 0, 4.7, 0, 0.62, 0, 0.09) }
  }

  // ---------------------------------------------------------------- the open footbridge to the south-west
  { const xa = X1 + 0.1, xb = 134.1, y = -10.35, hw = 1.7, zd = 6.95
    k.box(S, xa, xb, y - hw, y + hw, zd - 0.16, zd, 'l'); for (const s of [-1, 1]) k.box(S, xa, xb - 0.05, y + s * 1.25 - 0.16, y + s * 1.25 + 0.16, 6.2, zd - 0.16, 'tl')
    const n = detail ? 60 : 8; for (const s of [-1, 1]) { const c = y + s * (hw + 0.06); for (const h of detail ? [0.12, 0.36, 0.6, 0.84, 1.1] : [0.5, 1.1]) { const t = h > 1 ? 0.04 : detail ? 0.018 : 0.03; k.box(M, xa, xb, c - t, c + t, zd + h - 2 * t, zd + h) }
      for (let i = 0; i <= n; i++) { const x = xa + 0.2 + ((xb - xa - 0.4) * i) / n; k.box(M, x - 0.035, x + 0.035, c - 0.045, c + 0.045, detail ? zd - 0.3 : zd, zd + 1.08, 'tu'); if (detail) k.box(S, x - 0.06, x + 0.06, s > 0 ? y + 1.41 : y - hw + 0.02, s > 0 ? y + hw - 0.02 : y - 1.41, zd - 0.38, zd - 0.16, 't' + (s > 0 ? 'f' : 'b')) } }
    for (const x of [63.7, 78.2, 92.6, 106.9, 121.2]) bent(S, x, y, 1.25, 6.2, 0.2, 3.7)
    // the door from the hall
    for (const [y0, y1] of [[-12.35, -12.2], [-10.35, -10.2]]) k.box(M, X1, X1 + 0.3, y0, y1, zd, 9.5, 'l'); k.box(M, X1, X1 + 0.3, -12.2, -10.35, 9.3, 9.5, 'lfb'); k.box(M, X1, X1 + 0.16, -11.32, -11.22, zd, 9.3, 'ltu')
  }

  // ---------------------------------------------------------------- the fixed length of the ship gangway
  { const xc = -27, y0 = -13.6, y1 = -34, hw = 1.55, z0 = 6.5, z1 = 6.95, z2 = 9.2, z3 = 9.6, a = k.face([xc - hw, y0], [xc - hw, y1]), b = k.face([xc + hw, y1], [xc + hw, y0])
    for (const f of [a, b]) { f.block(M, 0, f.L, z0, z1, 0.1, 0, 'blr'); f.rect(H, 0, f.L, z1, z2); f.block(M, 0, f.L, z2, z3, 0.1, 0, 'blr'); const n = 8; for (let i = 1; i < n; i++) { const u = (f.L * i) / n; f.block(M, u - 0.05, u + 0.05, z1, z2, 0.1, 0, 'btu') }
      if (detail) for (let i = 0; i < n; i++) { const p = (f.L * i) / n + 0.05, q = (f.L * (i + 1)) / n - 0.05, up = i % 2 === 0; f.slab(M, up ? [[p, z1], [p + 0.14, z1], [q, z2], [q - 0.14, z2]] : [[q - 0.14, z1], [q, z1], [p + 0.14, z2], [p, z2]], 0.08, 0) } }
    k.quad(M, [xc - hw - 0.1, y1, z3], [xc + hw + 0.1, y1, z3], [xc + hw + 0.1, y0, z3], [xc - hw - 0.1, y0, z3]); k.quad(M, [xc - hw - 0.1, y0, z0], [xc + hw + 0.1, y0, z0], [xc + hw + 0.1, y1, z0], [xc - hw - 0.1, y1, z0])
    // the round head on its column, where the movable part begins
    const cy = -35.1, n = detail ? 16 : 6; k.lathe(M, xc, cy, [[2.1, 6.3], [2.35, 6.45], [2.35, 9.95], [2.1, 10.1]], n); k.poly(M, Array.from({ length: n }, (_, i): V3 => { const t = ((i + 0.5) / n) * 2 * Math.PI; return [xc + 2.1 * Math.cos(t), cy + 2.1 * Math.sin(t), 6.3] }).reverse()); post(M, xc, cy, 0.62, 0, 6.35); if (detail) post(M, xc, cy, 1.1, 0, 0.35, true)
    if (detail) { post(M, xc, cy, 0.85, 0, 1.6, true); for (const s of [-1, 1]) { beam(M, [xc, cy + s * 0.55, 3.6], [xc, cy + s * 1.9, 6.4], 0.3, 0.35); beam(M, [xc + s * 0.55, cy, 4.9], [xc + s * 1.9, cy, 6.4], 0.3, 0.35) } k.box(H, xc - 0.8, xc + 0.8, cy - 2.45, cy - 1.9, 7, 9.2, 'b') }
    // its stair to the quay
    const beamStair = (xa: number, za: number, xb: number, zb: number) => { for (const s of detail ? [-0.6, 0.6] : [0]) { beam(M, [xa, cy + s, za], [xb, cy + s, zb], detail ? 0.1 : 1.3, 0.3); if (detail) { beam(M, [xa, cy + s, za + 1], [xb, cy + s, zb + 1], 0.05, 0.05); for (let i = 0; i <= 3; i++) { const t = i / 3; k.box(M, xa + (xb - xa) * t - 0.03, xa + (xb - xa) * t + 0.03, cy + s - 0.03, cy + s + 0.03, za + (zb - za) * t - 0.1, za + (zb - za) * t + 0.98, 'u') } } } if (detail) for (let i = 0; i < 12; i++) { const t = (i + 0.5) / 12, z = za + (zb - za) * t; k.box(M, xa + (xb - xa) * t - 0.17, xa + (xb - xa) * t + 0.17, cy - 0.55, cy + 0.55, z - 0.12, z - 0.07) } }
    k.box(M, xc + 2.1, xc + 4, cy - 0.7, cy + 0.7, 6.5, 6.72); beamStair(xc + 4, 6.72, xc + 9.6, 3.35); k.box(M, xc + 9.6, xc + 11, cy - 0.7, cy + 0.7, 3.13, 3.35); beamStair(xc + 11, 3.35, xc + 16.6, 0.1); for (const x of [xc + 3.8, xc + 10.3]) k.box(M, x - 0.1, x + 0.1, cy - 0.1, cy + 0.1, 0, x < xc + 5 ? 6.5 : 3.13, 'tu')
  }
  return k
}

if (import.meta.main) {
  write('kiel-norwegenkai', 'Norwegenkai terminal', build(false), MATS, 6500, 244900)
  write('kiel-norwegenkai', 'Norwegenkai terminal', build(true), MATS, 39900, 1490000)
}
