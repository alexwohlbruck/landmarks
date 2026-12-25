/**
 * Militärhistorisches Museum der Bundeswehr, Dresden: the main arsenal of the
 * Albertstadt (1873-1877), a three-winged neo-Renaissance block, and the steel
 * and concrete wedge that Daniel Libeskind drove through it (opened 2011).
 *
 * Frame: x along the front (right when seen from the terrace is +x), y away
 * from the terrace, z up, turned by bearing 27.3; zero is about 141.6 m a.s.l.
 * Built from the OSM outline and parts (relation 8283747), the LoD2 roof
 * planes, the DOM1 surface model, DOP20 and photos.
 *
 * Measured: the plan of the arsenal, eaves, ridges and attic (OSM, LoD2, DOM1);
 * the roof plane of the wedge (fitted to 1,850 cells of DOM1) and its corners
 * (DOM1, DOP20), which put the tip at 30.0 m and the lean of the front face at
 * 0.32 m per metre. Published: a tip of about 30 m.
 * Scaled from photos: storeys, axes, orders, the niche and the portal, the
 * long opening in the skin (through a camera solved for one front photo) and
 * the direction of the lamellae, which stand square to the roof edge of each
 * face. Estimated: the court front of the main range and the light well by the
 * east wing, which no photo shows well.
 * Simplified: the lamellae are drawn wider apart than they are (0.5 m in the
 * detail model, 1.6 m in the low one, about 0.35 m in reality) on a closed
 * skin, so the steel frame does not show through; reliefs, wreaths, capitals.
 * Left out: the terrace with its stairs, the red figures, downpipes, vents.
 * No night photo was found, so the windows glow, as STYLE.md has it for facade windows.
 */
import { Part, type V3 } from './mesh'
import { PALETTE, finish } from './palette'
import { archShape, face, poly, triangulate, writeModel, type Face, type Open, type XY } from './dresden-semperoper'
import { softKit } from './dresden-kunstakademie'

type Win = [number, number] // sill, head
const GR: Win = [1.3, 4.5], I: Win = [7.4, 10.35], II: Win = [12.45, 13.8], BAND = 6.4, COR = 15.0, TOP = 16.9, RIDGE = 20.1
const axes = (c: number, n: number, u: number): number[] => Array.from({ length: n }, (_: unknown, i: number) => c + (i - (n - 1) / 2) * u)
const sub = (a: V3, b: V3): V3 => [a[0] - b[0], a[1] - b[1], a[2] - b[2]], dot = (a: V3, b: V3) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2]
const crs = (a: V3, b: V3): V3 => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]], unit = (a: V3): V3 => { const l = Math.hypot(...a); return [a[0] / l, a[1] / l, a[2] / l] }

export function buildMuseum(detail: boolean, log = false) {
  /** S plaster and sandstone, M metal lamellae, D dark gaps, Z zinc roofs, W glass, F red-brown frames and gates */
  const S = new Part(), M = new Part(), D = new Part(), Z = new Part(), W = new Part(), F = new Part()
  const all = [S, M, D, Z, W, F]
  let last = 0
  const mark = (n: string) => { const t = all.reduce((s: number, p: Part) => s + p.triangles, 0); if (log) console.log(`  ${n}: ${t - last}`); last = t }
  const { K, cap, run, rectW, lathe, lump, sq, fbox, roofQ, strip } = softKit(detail, { D: S, R: Z, W })
  const quad = (part: Part, H: Face, s0: number, s1: number, h0: number, h1: number, d: number) => poly(part, [H.P(s0, h0, d), H.P(s1, h0, d), H.P(s1, h1, d), H.P(s0, h1, d)], H.N)
  const flat = (part: Part, pts: XY[], h: (x: number, y: number) => number) => { for (const t of triangulate(pts)) poly(part, t.map(([x, y]: XY): V3 => [x, y, h(x, y)]), [0, 0, 1]) }

  // ================= the arsenal of 1873-1877 =================
  const arc = detail ? 6 : 4
  const cross = (H: Face, c: number, w: number, z0: number, z1: number, tr: number[], dep: number) => { if (detail) { quad(F, H, c - 0.05, c + 0.05, z0, z1, 0.07 - dep); for (const h of tr) quad(F, H, c - w / 2, c + w / 2, h - 0.05, h + 0.05, 0.13 - dep) } }
  const arched = (H: Face, c: number, w = 1.55, [z0, z1]: Win = GR, back: Part = W): Open => { if (back === W) cross(H, c, w, z0, z1 - 0.1, [z0 + 1.0, z0 + 2.1], 0.35); return { shape: archShape(c, w, z0, z1 - w / 2, arc), depth: 0.35, back } }
  /** Pediment over a window of the main floor, pointed or curved. */
  const ped = (H: Face, c: number, w: number, z: number, h: number, d: number, seg: boolean) => {
    if (detail) { K.hood(S, H, c, w, z, h, d, seg ? 'seg' : undefined); for (const g of [-1, 1]) fbox(S, H, c + g * (w / 2 - 0.32) - 0.1, c + g * (w / 2 - 0.32) + 0.1, z - 0.6, z, 0, d * 0.7, 'kt'); return }
    const a = (s: number, y: number, e: number): V3 => H.P(c + s, z - 0.5 + y, e), t = h * 1.3, m = w / 2
    const fn: V3 = [H.N[0] * 0.8, H.N[1] * 0.8, -0.6] // tipped down: in the wall's own shade only the lit slope would show, as a loose stroke
    S.tri(a(-m, 0, d), a(m, 0, d), a(0, t, d), [0, 0], [1, 0], [0.5, 1], [fn, fn, fn]); poly(S, [a(-m, 0, -0.02), a(m, 0, -0.02), a(m, 0, d), a(-m, 0, d)], [0, 0, -1])
    for (const g of [-1, 1]) poly(S, [a(g * m, 0, -0.02), a(g * m, 0, d), a(0, t, d), a(0, t, -0.02)], [H.t[0] * g * 0.4, H.t[1] * g * 0.4, 0.9])
  }
  /** Shadow lines of the banded ground floor, broken at the openings [centre, half width, sill, head]. */
  const courses = (H: Face, s0: number, s1: number, holes: number[][]) => {
    if (!detail) return
    for (let k = 1; k < 9; k++) {
      const a = 0.95 + k * 0.62; let s = s0
      for (const [c, w] of [...holes.filter(([, , p, q]: number[]) => a + 0.1 > p && a < q), [s1 + 9, 9]]) { const e = Math.min(s1, c - w); if (e - s > 0.12) poly(S, [H.P(s, a, 0.02), H.P(e, a, 0.02), H.P(e, a + 0.1, 0.09), H.P(s, a + 0.1, 0.09)], [H.o[0], H.o[1], -1.2]), poly(S, [H.P(s, a + 0.1, 0.09), H.P(e, a + 0.1, 0.09), H.P(e, a + 0.11, -0.01), H.P(s, a + 0.11, -0.01)], [0, 0, 1]), [s, e].forEach((u: number, i: number) => poly(S, [H.P(u, a, -0.01), H.P(u, a, 0.02), H.P(u, a + 0.1, 0.09), H.P(u, a + 0.11, -0.01)], [H.t[0] * (i * 2 - 1), H.t[1] * (i * 2 - 1), 0])); s = c + w }
    }
  }
  const pilaster = (H: Face, s: number, w = 0.85) => {
    K.fbox(S, H, s - w / 2, s + w / 2, 6.8, 14.4, 0, 0.2, 'kbt')
    if (detail) { fbox(S, H, s - w / 2 - 0.1, s + w / 2 + 0.1, 6.85, 7.35, 0.1, 0.3, 'kb'); fbox(S, H, s - w / 2 - 0.08, s + w / 2 + 0.08, 13.65, 14.05, 0.12, 0.32, 'kt'); fbox(S, H, s - w / 2 - 0.18, s + w / 2 + 0.18, 14.05, 14.4, 0.12, 0.42, 'k') }
  }
  type Fac = { gate?: number; gateIn?: Part; gateW?: number; pil?: number[]; plain?: boolean; seg?: number; skip?: Array<[number, number]>; top?: number }
  /** A front of three storeys: arched ground floor, tall main floor, small paired windows under the cornice. `skip`: [axis, storey] hidden by the wedge. */
  const front = (a: XY, b: XY, cs: number[], o: Fac = {}): Face => {
    const H = face(a, b), op: Open[] = [], no = (i: number, k: number) => (o.skip ?? []).some(([p, q]: [number, number]) => p === i && q === k), holes: number[][] = []
    for (const [i, c] of cs.entries()) {
      if (!no(i, 0)) { if (o.gate === i) { const w = o.gateW ?? 2.6; op.push({ shape: archShape(c, w, 0.45, 4.7 - w / 2, arc), depth: 0.35, back: o.gateIn ?? D }); holes.push([c, w / 2 + 0.1, 0.45, 4.7]) } else { op.push(arched(H, c)); holes.push([c, 0.95, GR[0], GR[1]]) } }
      if (!no(i, 1)) { cross(H, c, 1.6, I[0], I[1], [I[0] + 1.0, I[0] + 1.95], 0.35); op.push(sq(c, 1.6, I[0], I[1], 0.35)); if (!o.plain) ped(H, c, 2.7, 10.95, 0.62, 0.42, (i + (o.seg ?? 0)) % 2 === 1); if (detail) { fbox(S, H, c - 1.1, c + 1.1, 7.1, 7.38, 0, 0.22, 'k'); if (!o.plain) for (const [a, b, u, v] of [[-1.08, -0.82, I[0], I[1]], [0.82, 1.08, I[0], I[1]], [-1.08, 1.08, I[1] + 0.02, I[1] + 0.26]]) K.fbox(S, H, c + a, c + b, u, v, 0, 0.1, 'kb') } }
      if (!no(i, 2)) { if (detail) for (const s of [-0.45, 0.45]) { cross(H, c + s, 0.68, II[0], II[1], [II[0] + 0.75], 0.3); op.push(sq(c + s, 0.68, II[0], II[1], 0.3)) } else op.push(sq(c, 1.55, II[0], II[1])) }
    }
    rectW(S, H, 0, H.L, 0, o.top ?? TOP, op); if (!o.plain) courses(H, 0.03, H.L - 0.03, holes)
    for (const s of o.pil ?? []) pilaster(H, s)
    return H
  }
  const X = 60.83, PO = 55.89, PI = 39.35, CX = 15.25, WI = 34.5, Y0 = -27.3, YP = -32.35, YB = 39.85, YI = -1.0
  const between = (cs: number[], L: number, e = 0.75): number[] => [e, ...cs.slice(1).map((c: number, i: number) => (c + cs[i]) / 2), L - e]
  // the long outer sides, thirteen axes, with one red gate
  const side = axes((YB - Y0) / 2, 13, 5.03)
  front([X, Y0], [X, YB], side, { pil: between(side, YB - Y0), gate: 9, gateIn: F, gateW: 2.2 }); front([-X, YB], [-X, Y0], side, { pil: between(side, YB - Y0), gate: 8, gateIn: F, gateW: 2.2 })
  // the north ends
  const nb = axes((X - WI) / 2, 5, 5.0)
  front([X, YB], [WI, YB], nb, { pil: between(nb, X - WI), gate: 2 }); front([-WI, YB], [-X, YB], nb, { pil: between(nb, X - WI), gate: 2 })
  mark('sides')
  // the front: corner strips, pedimented pavilions, connecting wings
  for (const g of [-1, 1]) {
    front(g > 0 ? [PO, Y0] : [-X, Y0], g > 0 ? [X, Y0] : [-PO, Y0], [2.3], { pil: [g > 0 ? 4.4 : 0.54] })
    for (const x of [PI, PO]) { const o = x === PO ? g : -g, H = o > 0 ? face([g * x, YP], [g * x, Y0]) : face([g * x, Y0], [g * x, YP]); rectW(S, H, 0, H.L, 0, 16.2); courses(H, 0.03, H.L - 0.03, []) }
    const pc = axes((PO - PI) / 2, 3, 5.1), H = front(g > 0 ? [PI, YP] : [-PO, YP], g > 0 ? [PO, YP] : [-PI, YP], pc, { pil: between(pc, PO - PI, 0.65), gate: 1, gateW: 3.1, top: 15.8 }), L = H.L, m = L / 2
    if (detail) { K.extrude(S, H, [[m - 0.3, 4.75], [m + 0.3, 4.75], [m + 0.42, 5.8], [m - 0.42, 5.8]], 0, 0.3, { back: false }) }
    // pediment and its roof
    poly(S, [H.P(0, 15.7, 0), H.P(L, 15.7, 0), H.P(L, 16.15, 0), H.P(m, 18.25, 0), H.P(0, 16.15, 0)], H.N); { const Q = face(g > 0 ? [PI, Y0] : [-PO, Y0], g > 0 ? [PO, Y0] : [-PI, Y0]); quad(S, Q, 0, L, 15.5, 16.95, 0) }
    for (const e of [-1, 1]) { const p = (s: number, z: number): XY => [m + e * s, z]; K.extrude(S, H, [p(m + 0.55, 15.75), p(0, 17.95), p(0, 18.4), p(m + 0.55, 16.2)], -0.3, 0.6) }
    if (detail) { lump(S, ...H.P(m, 16.75, 0.05), 0.95, 0.2, 0.32, 0, 7); lump(S, ...H.P(m + 0.7, 17.15, 0.05), 0.35, 0.18, 0.4, 0, 6); for (const s of [-0.6, 0.7]) lump(S, ...H.P(m + s, 16.4, 0.05), 0.14, 0.12, 0.4, 0, 5) }
    for (const e of [-1, 1]) { const xe = g * 47.62 + e * (L / 2 + 0.5), xm = g * 47.62; roofQ(Z, [[xe, YP + 0.3, 16.18], [xe, -25.5, 16.18], [xm, -20.5, 18.38], [xm, YP + 0.3, 18.38]]); poly(Z, [[xe, YP + 0.3, 16.18], [xe, -25.5, 16.18], [xe - e * 0.6, -25.5, 16.18], [xe - e * 0.6, YP + 0.3, 16.18]], [0, 0, -1]) }
  }
  const cw = axes((PI - CX) / 2, 5, 4.82), cp5 = between(cw, PI - CX, 0.6)
  front([CX, Y0], [PI, Y0], cw, { pil: cp5 }); front([-PI, Y0], [-CX, Y0], cw, { pil: [cp5[0], cp5[4], cp5[5]], seg: 1, skip: [[1, 0], [1, 1], [1, 2], [2, 0], [2, 1], [2, 2], [3, 1], [3, 2]] })
  mark('front')
  for (const g of [-1, 1]) { const H = g > 0 ? face([CX, -32.3], [CX, Y0]) : face([-CX, Y0], [-CX, -32.3]); rectW(S, H, 0, H.L, 0, TOP); courses(H, 0.03, H.L - 0.03, []) }
  // the plain court fronts: inside of the wings, back of the main range
  const cs8 = axes((YB - YI) / 2, 8, 5.0)
  front([WI, YB], [WI, YI], cs8, { plain: true, skip: [2, 3, 4, 5].flatMap((i: number): Array<[number, number]> => i === 5 ? [[5, 1]] : [[i, 0], [i, 1], [i, 2]]) }); front([-WI, YI], [-WI, YB], cs8, { plain: true })
  front([WI, YI], [-WI, YI], [3.2, 8.1, 60.6, 65.3], { plain: true })
  mark('courts')
  const ring: XY[] = [[-X, Y0], [-PO, Y0], [-PO, YP], [-PI, YP], [-PI, Y0], [-CX, Y0], [-CX, -32.3], [CX, -32.3], [CX, Y0], [PI, Y0], [PI, YP], [PO, YP], [PO, Y0], [X, Y0], [X, YB], [WI, YB], [WI, YI], [-WI, YI], [-WI, YB], [-X, YB]]
  const open: XY[] = [[3.42, -32.3], ...ring.slice(7), ...ring.slice(0, 7), [-3.42, -32.3]]
  const bp = (z0: number, z1: number, d: number): XY[] => (detail ? [[-0.03, z0], [d, z0 + 0.12], [d, z1 - 0.05], [-0.03, z1]] : [[0.02, z0], [d, z1], [-0.03, z1 + 0.01]])
  run(S, ring, bp(BAND, BAND + 0.4, 0.32), { closed: true })
  run(S, open, detail ? [[-0.03, 14.4], [0.22, 14.5], [0.22, 14.85], [0.42, 15.05], [0.8, 15.4], [0.85, 15.75], [-0.05, 15.85]] : [[-0.03, 14.7], [0.85, 15.4], [0.85, 15.75], [-0.05, 15.85]])
  if (detail) { run(S, open, [[0.18, 0], [0.18, 0.85], [-0.03, 0.95]]); run(S, ring, [[-0.03, 7.1], [0.12, 7.2], [-0.03, 7.32]], { closed: true }) }
  // eaves lip: not across the pediments
  for (const l of [[[10.3, -32.3], ring[7], ring[8], ring[13], ring[14], ring[15], ring[16], ring[17], ring[18], ring[19], ring[0], ring[5], ring[6], [-10.3, -32.3]]] as XY[][]) run(Z, l, detail ? [[-0.02, 16.7], [0.22, 16.75], [0.22, 17.0], [-0.5, 17.1], [-0.5, 16.9]] : [[-0.02, 16.7], [0.22, 17.0], [-0.5, 17.1], [-0.5, 16.9]], { ends: false })
  // roofs: ridges meeting at the corners of the U
  const RX = 47.65, RY = -14.2, e0 = 16.95
  roofQ(Z, [[-WI, Y0, e0], [WI, Y0, e0], [RX, RY, RIDGE], [-RX, RY, RIDGE]]); roofQ(Z, [[-WI, YI, e0], [-RX, RY, RIDGE], [RX, RY, RIDGE], [WI, YI, e0]])
  for (const g of [-1, 1]) {
    roofQ(Z, [[g * WI, YI, e0], [g * RX, RY, RIDGE], [g * RX, 26.7, RIDGE], [g * WI, YB, e0]]); roofQ(Z, [[g * X, Y0, e0], [g * RX, RY, RIDGE], [g * RX, 26.7, RIDGE], [g * X, YB, e0]])
    roofQ(Z, [[g * WI, YB, e0], [g * X, YB, e0], [g * RX, 26.7, RIDGE]]); roofQ(Z, [[g * X, Y0, e0], [g * WI, Y0, e0], [g * RX, RY, RIDGE]])
    if (detail) for (const y of [-6, 4, 13, 22]) { K.box(Z, g * RX + 2.2, g * RX + 3.1, y - 0.45, y + 0.45, 19, 20.5, 'b'); K.box(D, g * RX - 6.6, g * RX - 5.7, y + 2.6, y + 3.8, 18.2, 19.0, 'b') }
  }
  for (const [x0, x1, y] of [[-CX, -10.3, -32.3], [10.3, CX, -32.3], [-10.3, 10.3, -30.2]]) cap(Z, [[x0, y], [x1, y], [x1, Y0], [x0, Y0]], e0) // the projecting middle, round its attic
  mark('cornices and roofs')

  // ----- the triumphal middle
  {
    const A = -33.55, B = -32.3, N = -32.9
    for (const g of [-1, 1]) {
      const sp = (x0: number, x1: number): [XY, XY] => (g > 0 ? [[x0, B], [x1, B]] : [[-x1, B], [-x0, B]])
      { const [a, b] = sp(10.15, CX); front(a, b, [g > 0 ? 12.55 - 10.15 : CX - 12.55], { pil: [g > 0 ? 4.45 : 0.65], seg: 0 }) }
      { const [a, b] = sp(3.4, 10.15), H = face(a, b), c = g > 0 ? 6.75 - 3.4 : 10.15 - 6.75, op: Open[] = [sq(c, 1.6, I[0], I[1], 0.35)] // wall behind the columns
        cross(H, c, 1.6, I[0], I[1], [I[0] + 1.0, I[0] + 1.95], 0.35); ped(H, c, 2.5, 10.95, 0.62, 0.42, true)
        if (detail) for (const s of [-0.45, 0.45]) { cross(H, c + s, 0.68, II[0], II[1], [II[0] + 0.75], 0.3); op.push(sq(c + s, 0.68, II[0], II[1], 0.3)) } else op.push(sq(c, 1.55, II[0], II[1]))
        rectW(S, H, 0, H.L, 6.3, 16.2, op) }
      { const p: XY = g > 0 ? [3.5, A] : [-10.15, A], q: XY = g > 0 ? [10.15, A] : [-3.5, A], H = face(p, q), c = g > 0 ? 3.25 : 6.65 - 3.25; rectW(S, H, 0, H.L, 0, 7.45, [arched(H, c)]); courses(H, 0.03, H.L - 0.03, [[c, 0.95, GR[0], GR[1]]]) // base storey under the columns
        for (const [x, o] of [[3.5, -g], [10.15, g]]) { const V = o > 0 ? face([g * x, A], [g * x, B]) : face([g * x, B], [g * x, A]); rectW(S, V, 0, V.L, 0, 7.45); courses(V, 0.03, V.L - 0.03, []) }
        cap(S, [[p[0], A], [q[0], A], [q[0], B], [p[0], B]], 7.45)
        const l: XY[] = [[p[0], B], p, q, [q[0], B]]; run(S, l, bp(BAND, BAND + 0.45, 0.35), { ends: false }); if (detail) run(S, l, [[0.18, 0], [0.18, 0.85], [-0.03, 0.95]], { ends: false }) }
      for (const x of [2.8, 4.15, 5.3, 8.55, 9.65]) { // columns, on their pedestals and under their broken entablature
        const px = g * x, py = A + 0.52
        if (detail) { lathe(S, px, py, [[0.52, 7.4], [0.52, 7.6], [0.44, 7.75], [0.42, 7.85], [0.35, 13.5]], 10, { top: false }); lathe(S, px, py, [[0.35, 13.45], [0.42, 13.55], [0.38, 13.65], [0.5, 14.1], [0.6, 14.42]], 8) } else lathe(S, px, py, [[0.45, 7.45], [0.38, 13.5], [0.62, 14.42]], 6, { top: false })
      }
      for (const [x0, x1] of [[2.25, 5.9], [8.0, 10.3]]) {
        const q0 = g > 0 ? x0 : -x1, q1 = g > 0 ? x1 : -x0; K.box(S, q0, q1, A - 0.05, B, 14.4, 15.45, 't')
        const l: XY[] = [[q0, B], [q0, A - 0.05], [q1, A - 0.05], [q1, B]]; run(S, l, detail ? [[-0.03, 15.0], [0.12, 15.1], [0.42, 15.5], [0.42, 15.8], [-0.7, 15.9]] : [[-0.03, 15.2], [0.42, 15.5], [0.42, 15.8], [-0.7, 15.9]], { ends: false }); cap(S, l, 15.85)
        K.box(S, g > 0 ? x0 + 1.4 * (x0 < 3 ? 1 : 0) : -x1, g > 0 ? x1 : -x0 - 1.4 * (x0 < 3 ? 1 : 0), N - 0.28, N, 15.8, 20.65, 'k')
      }
    }
    { // ground floor of the middle bay with the portal
      const H = face([-3.5, B], [3.5, B]), c = 3.5; rectW(S, H, 0, 7, 0, 6.8, [{ shape: archShape(c, 3.7, 0.55, 2.95, detail ? 10 : 6), depth: 0.6, back: W }])
      if (detail) { for (const s of [-1.75, -0.62, 0, 0.62, 1.75]) quad(D, H, c + s - 0.05, c + s + 0.05, 0.55, s && Math.abs(s) < 1 ? 2.9 : s ? 3.3 : 4.75, -0.53); quad(D, H, c - 1.85, c + 1.85, 2.85, 3.0, -0.47)
        const n = 9; for (let k = 0; k < n; k++) { const t0 = (Math.PI * k) / n + 0.03, t1 = (Math.PI * (k + 1)) / n - 0.03, r = 1.88, q = k % 2 ? 2.62 : 2.85; K.extrude(S, H, [[c + r * Math.cos(t0), 2.95 + r * Math.sin(t0)], [c + q * Math.cos(t0), 2.95 + q * Math.sin(t0)], [c + q * Math.cos(t1), 2.95 + q * Math.sin(t1)], [c + r * Math.cos(t1), 2.95 + r * Math.sin(t1)]], 0, k % 2 ? 0.16 : 0.26, { back: false }) }
        for (const g of [-1, 1]) for (const z of [0.95, 1.95]) K.fbox(S, H, c + g * 2.4 - 0.5, c + g * 2.4 + 0.5, z, z + 0.7, 0, 0.24, 'k'); lump(S, ...H.P(c, 5.45, 0.25), 0.4, 0.35, 0.5, 0, 7, 4) }
      K.box(S, -3.45, 3.45, A + 0.05, B, 6.45, 6.75) // balcony
      for (const g of [-1, 1]) K.box(S, g > 0 ? 2.28 : -3.5, g > 0 ? 3.5 : -2.28, A + 0.02, B, 6.7, 7.45, 'b') // pedestals of the inner columns
      if (detail) { for (let k = -8; k < 9; k++) lathe(S, k * 0.28, A + 0.3, [[0.07, 6.75], [0.11, 6.95], [0.06, 7.2]], 5, { top: false }); K.box(S, -2.45, 2.45, A + 0.17, A + 0.43, 7.18, 7.4) } else K.box(S, -2.45, 2.45, A + 0.17, A + 0.43, 6.7, 7.4)
    }
    { // the great niche and the attic
      const H = face([-10.3, N], [10.3, N]), c = 10.3, z0 = 6.7, r = 2.72, sp = 16.15, n = detail ? 14 : 8, back = 2.6
      K.wall(S, H, [[c - 3.42, z0], [c + 3.42, z0], [c + 3.42, 20.7], [c - 3.42, 20.7]], [{ shape: archShape(c, 2 * r, z0 + 0.05, sp, n), depth: back, back: null, cut: true }]); for (const g of [0, 1]) quad(S, H, g ? c + 3.42 : 0, g ? 2 * c : c - 3.42, 15.8, 20.7, 0)
      for (const g of [-1, 1]) { const V = g > 0 ? face([3.42, N], [3.42, B]) : face([-3.42, B], [-3.42, N]); rectW(S, V, 0, V.L, 6.7, 15.9); const E = g > 0 ? face([10.3, N], [10.3, -30.2]) : face([-10.3, -30.2], [-10.3, N]); rectW(S, E, 0, E.L, 15.6, 20.7) }
      { const E = face([10.3, -30.2], [-10.3, -30.2]); rectW(S, E, 0, E.L, 16.5, 20.7) }
      const at: XY[] = [[-10.3, N], [10.3, N], [10.3, -30.2], [-10.3, -30.2]], pr = [[-0.03, 20.5], [0.3, 20.6], [0.75, 20.95], [0.8, 21.2], [0.45, 21.25], [0.45, 21.6]] as XY[]
      run(S, at, detail ? pr : [[-0.03, 20.5], [0.75, 20.95], [0.75, 21.2], [0.45, 21.6]], { closed: true }); cap(Z, [[-10.75, N - 0.45], [10.75, N - 0.45], [10.75, -29.75], [-10.75, -29.75]], 21.6)
      const V: Face = { ...H, P: (s: number, h: number, q = 0): V3 => H.P(s, h, q - back) } as Face // back of the niche
{ const n: V3 = unit([H.o[0], H.o[1], -1.3]), a = archShape(c, 2 * r, z0 + 0.05, sp, (detail ? 14 : 8)).map(([x, h]: XY): V3 => V.P(x, h, 0)); for (let k = 1; k + 1 < a.length; k++) S.tri(a[0], a[k], a[k + 1], undefined, undefined, undefined, [n, n, n]) } // normals tipped down: the niche lies in shade in every photo
      quad(W, V, c - 0.85, c + 0.85, 7.5, 10.1, 0.07); ped(V, c, 2.7, 10.75, 0.7, 0.4, false)
      { const q = (e: number, k: number, d: number): V3 => H.P(c + e * Math.cos((Math.PI * k) / n), sp + e * Math.sin((Math.PI * k) / n), d), ks = Array.from({ length: n + 1 }, (_: unknown, k: number) => k), Ns = ks.map((): V3 => H.N), Os = ks.map((k: number): V3 => { const g = (Math.PI * k) / n; return [H.t[0] * Math.cos(g), H.t[1] * Math.cos(g), Math.sin(g)] })
        strip(S, ks.map((k: number) => q(r, k, 0.22)), ks.map((k: number) => q(r + 0.42, k, 0.22)), Ns, Ns); strip(S, ks.map((k: number) => q(r + 0.42, k, 0.22)), ks.map((k: number) => q(r + 0.42, k, -0.02)), Os, Os) ; const In = Os.map(([x, y, z]: V3): V3 => [-x, -y, -z]); strip(S, ks.map((k: number) => q(r, k, -0.02)), ks.map((k: number) => q(r, k, 0.22)), In, In) }
      if (detail) {
        quad(F, V, c - 0.05, c + 0.05, 7.5, 10.1, 0.14); for (const h of [8.5, 9.3]) quad(F, V, c - 0.85, c + 0.85, h - 0.05, h + 0.05, 0.2); fbox(S, V, c - r + 0.02, c + r - 0.02, 15.4, 15.8, 0, 0.25, 'k')
        fbox(S, H, c - 0.25, c + 0.25, 18.75, 19.45, 0, 0.3, 'k')
        for (const g of [-1, 1]) { const w = c + g * 3.15; for (let k = 0; k < 9; k++) lump(S, ...H.P(w + 0.42 * Math.cos((k * Math.PI) / 4.5), 18.75 + 0.42 * Math.sin((k * Math.PI) / 4.5), 0.05), 0.17, 0.12, 0.17, 0, 5); for (let k = 0; k < 3; k++) lump(S, ...H.P(w + g * (0.12 - k * 0.1), 18.0 - k * 0.42, 0.04), 0.16, 0.1, 0.24, 0, 5)
          { const p = c + g * 6.95; for (const [a, b, u, v] of [[-1.05, -0.93, 17.2, 20.1], [0.93, 1.05, 17.2, 20.1], [-0.93, 0.93, 17.2, 17.32], [-0.93, 0.93, 19.98, 20.1]]) K.fbox(S, H, p + a, p + b, u, v, 0, 0.08) } }
        for (let k = 0; k < 22; k++) fbox(S, H, 0.35 + k * 0.945, 0.63 + k * 0.945, 20.3, 20.75, 0, 0.5, 'kt')
      }
      // roof behind it
      for (const g of [-1, 1]) roofQ(Z, [[g * 12, -30.2, 16.95], [g * 12, Y0, 16.95], [0, RY, RIDGE + 0.02], [0, -30.2, RIDGE + 0.05]])
      poly(Z, [[-12, -30.2, 16.95], [12, -30.2, 16.95], [0, -30.2, 20.16]], [0, -1, 0]); for (const g of [-1, 1]) cap(Z, g > 0 ? [[3.42, B], [CX, B], [CX, Y0 + 0.4], [3.42, Y0 + 0.4]] : [[-CX, B], [-3.42, B], [-3.42, Y0 + 0.4], [-CX, Y0 + 0.4]], 17.08)
    }
  }
  mark('middle')

  // ================= the wedge of 2011 =================
  const hp = (x: number, y: number) => 20.84 - 0.113 * x - 0.1027 * y // roof plane fitted to the surface model
  const top = ([x, y]: XY): V3 => [x, y, hp(x, y)], gd = ([x, y]: XY): V3 => [x, y, 0]
  const T0: XY = [-37.65, -48.2], T1: XY = [-15.1, 52.7], T2: XY = [-1.1, 39.8], NO: XY = [-13.2, -10.2], BE: XY = [12, 11.7], E2: XY = [34.6, 18.9], E1: XY = [34.6, 12]
  const B0: XY = [-35, -34.3], B1: XY = [-18.128, 40.5], B2: XY = [-3.9, 27.617], B3: XY = [34.6, 18.218], B4: XY = [-4.502, 25], G1: XY = [10.35, 17.05], G2: XY = [26.8, 29.648], G3: XY = [34.6, 31.2]
  /** Lamellae: dark gaps along `dir` every `pitch` on the plane polygon q, each clipped to it. */
  const lines = (part: Part, q: V3[], n: V3, dir: V3, pitch: number, w: number, off: number, ph = 0) => {
    const v = unit(dir), u = unit(crs(v, n)), us = q.map((p: V3) => dot(p, u)), lo = Math.min(...us), hi = Math.max(...us)
    const cut = (t: number): [V3, V3] | null => { const r: V3[] = []; q.forEach((a: V3, i: number) => { const b = q[(i + 1) % q.length], p = us[i] - t, s = us[(i + 1) % q.length] - t; if (p * s < 0) { const k = p / (p - s); r.push([0, 1, 2].map((j: number) => a[j] + (b[j] - a[j]) * k + n[j] * off) as V3) } }); return r.length === 2 ? (dot(r[0], v) < dot(r[1], v) ? [r[0], r[1]] : [r[1], r[0]]) : null }
    for (let t = lo + pitch * (0.5 + ph); t < hi - w; t += pitch) { const a = cut(t - w / 2), b = cut(t + w / 2); if (a && b) { const e = [0.35, -0.35].map((k: number) => (p: V3): V3 => [p[0] + v[0] * k, p[1] + v[1] * k, p[2] + v[2] * k]); if (dot(sub(a[1], a[0]), v) > 1 && dot(sub(b[1], b[0]), v) > 1) poly(part, [e[0](a[0]), e[0](b[0]), e[1](b[1]), e[1](a[1])], n) } }
  }
  const PT = detail ? 0.5 : 1.6, PW = detail ? 0.12 : 0.32
  /** One skin face: lamellae square to `edge` (the roof edge of the face), cross joints along it. */
  const skin = (q: V3[], out: V3, edge: V3, k = 1) => {
    const n0 = unit(crs(sub(q[1], q[0]), sub(q[2], q[0]))), n = (dot(n0, out) < 0 ? n0.map((c: number) => -c) : n0) as V3
    for (let i = 1; i + 1 < q.length; i++) poly(M, [q[0], q[i], q[i + 1]], n)
    const dir = crs(edge, n); lines(D, q, n, dir, PT * k, PW * k, 0.06)
    if (detail) lines(M, q, n, edge, 4.2, 0.12, 0.1)
    return n
  }
  { // south-east face over the front, leaning out
    const q: V3[] = [gd(B0), gd(B3), top(E1), top(T0)], ed = sub(top(E1), top(T0)), n = skin(q, [0.6, -0.8, 0], ed), O = gd(B0)
    const on = (x: number, h: number, d: number): V3 => { const y = (n[0] * (O[0] - x) + n[2] * (O[2] - h)) / n[1] + O[1]; return [x + n[0] * d, y + n[1] * d, h + n[2] * d] }
    // the long opening before the viewing platform, only every lamella's edge runs across it
    const w: XY[] = detail ? [[-35.1, 21.9], [-32.0, 20.4], [-25.5, 18.0], [-19.0, 16.1], [-17.4, 20.0], [-24.5, 23.3], [-33.4, 26.1]] : [[-34.9, 21.9], [-19.0, 16.1], [-17.4, 20.0], [-33.4, 26.1]]
    for (const t of triangulate(w)) poly(D, t.map(([x, h]: XY) => on(x, h, 0.07)), n)
    lines(M, w.map(([x, h]: XY) => on(x, h, 0)), n, crs(ed, n), PT, detail ? 0.1 : 0.3, 0.13)
  }
  skin([gd(B1), gd(B0), top(T0), top(T1)], [-1, 0.2, 0], sub(top(T1), top(T0)))
  skin([gd(B2), gd(B1), top(T1), top(T2)], [0.6, 0.7, 0], sub(top(T2), top(T1)))
  skin([gd(B4), gd(B2), top(T2), top(B4)], [1, -0.2, 0], sub(top(T2), top(NO)))
  skin([[...NO, 16.8], [...B4, 16.8], top(B4), top(NO)], [1, -0.2, 0], sub(top(T2), top(NO)))
  skin([[...BE, 16.8], [...NO, 16.8], top(NO), top(BE)], [-0.6, 0.8, 0], sub(top(BE), top(NO)))
  // the slope behind the eastern arm, two folded facets
  skin([gd(G2), gd(G1), top(BE)], [-0.6, 0.8, 0.3], sub(gd(G2), gd(G1))); skin([gd(G3), gd(G2), top(BE), top(E2)], [-0.2, 0.9, 0.5], sub(top(E2), top(BE)))
  { // roof with its bright rim
    const o: XY[] = [T0, E1, E2, BE, NO, B4, T2, T1], i: XY[] = [[-35.4, -44.4], [33.6, 12.5], [33.6, 17.7], [12.4, 11.0], [-14.9, -12.7], [-2.3, 39.2], [-14.6, 50.4]]
    flat(M, o, hp); flat(Z, i, (x: number, y: number) => hp(x, y) + 0.07)
    if (detail) for (const [a, b, w] of [[[-23.6, -20], [-10.5, -14.2], 0.55], [[-22.5, 1.5], [-18.4, 19.5], 0.6], [[-12.4, 18.5], [-8, 37.5], 0.5], [[8, 4.6], [19.8, 11.6], 0.7], [[1, -3.2], [3.4, 2.4], 0.5]] as Array<[XY, XY, number]>) { const l = Math.hypot(b[0] - a[0], b[1] - a[1]), p = (-(b[1] - a[1]) / l) * w, r = ((b[0] - a[0]) / l) * w; flat(D, [[a[0] - p, a[1] - r], [b[0] - p, b[1] - r], [b[0] + p, b[1] + r], [a[0] + p, a[1] + r]], (x: number, y: number) => hp(x, y) + 0.14) }
    if (detail) for (const [x, y] of [[-26, -27], [-14, 12], [-9.5, 27], [-12, 46], [12.5, 6], [26, 14]]) K.box(Z, x - 0.6, x + 0.6, y - 0.6, y + 0.6, hp(x, y) - 0.5, hp(x, y) + 0.9, 'b')
  }
  { // the plastered stair block between the arms
    const N1: XY = [9.9, 24.6], H = face(N1, B4), V = face(G1, N1)
    rectW(S, H, 0, H.L, 0, 16.85, [arched(H, 3.4, 1.5, [0.4, 4.0], D), sq(3.4, 1.5, I[0], I[1], 0.35), sq(11.2, 1.5, I[0], I[1], 0.35)]); rectW(S, V, 0, V.L, 0, 16.85); { const t = 1 - 16.8 / hp(...BE); poly(M, [[...BE, 16.8], top(BE), [BE[0] + (G1[0] - BE[0]) * t, BE[1] + (G1[1] - BE[1]) * t, 16.8]], [-1, -0.3, 0]); const U = face(BE, G1); rectW(S, U, 0, U.L, 0, 16.85) }
    run(S, [BE, G1, N1, B4], detail ? [[-0.03, 15.9], [0.3, 16.3], [0.3, 16.9], [-0.3, 16.95], [-0.3, 16.75]] : [[-0.03, 16.0], [0.3, 16.9], [-0.3, 16.95], [-0.3, 16.75]], { ends: false }); if (detail) run(S, [G1, N1, B4], bp(BAND, BAND + 0.35, 0.2), { ends: false })
    flat(Z, [B4, NO, BE, G1, N1], () => 16.8); K.box(D, -5, 5, 7.9, 11, 16.8, 19.6, 'b')
  }
  mark('wedge')
  return { S, M, D, Z, W, F }
}

if (import.meta.main) for (const detail of [false, true]) {
  const m = buildMuseum(detail, process.argv.includes('-v'))
  writeModel(`models/dresden-militaerhistorisches-museum${detail ? '.detail' : ''}.glb`, 'dresden-militaerhistorisches-museum', [
    { part: m.S, material: finish('plaster', 0xe6dbbf) },
    { part: m.M, material: finish('metal', 0x989792) },
    { part: m.D, material: finish('metal-dark', 0x3f4244) },
    { part: m.Z, material: finish('zinc', 0x9aa6aa) },
    { part: m.W, material: PALETTE.window },
    { part: m.F, material: finish('frames', 0x7a3c38) },
  ])
}
