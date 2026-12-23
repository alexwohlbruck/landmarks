/**
 * Johanneum, Dresden: the electors' stables of 1586-90, made into a gallery with the double "English Stair" in
 * 1729-31 and given its Neo-Renaissance fronts in 1872-76; the Transport Museum today. Stands between the Neumarkt
 * (front, -y here), the Augustusstrasse and the Stallhof; the Langer Gang joins its north-east wing.
 *
 * Sources: OSM way 20673807 with its building parts (outline, both wings, stair block, flights and landings, glazed
 * court); Saxony's open DOM1/DGM1/LoD2 (GeoSN, dl-de/by-2-0) for heights; the open orthophoto for the roof and court;
 * photos on Wikimedia Commons, mainly "20120929330DR Dresden Neumarkt Johanneum Verkehrsmuseum" and "20121008505DR
 * Dresden Blick vom Hausmannsturm" (Joerg Blobelt, CC BY-SA 4.0), "Dresden Germany Johanneum-01" (CEphoto, Uwe Aranas,
 * CC BY-SA 3.0), "Dresden Stallhof 078/079" (JoJan, CC BY 3.0), "Johanneum, Verkehrsmuseum in Dresden IMG 7198WI"
 * (Kora27, CC BY-SA 4.0), "Dresden Johanneum Portal 1" (Andreas Praefcke, CC BY 4.0).
 *
 * Measured: plan, stair and landings (OSM); balustrade, ridge ring, court roof (DOM1: 133.4, 136.6, 128.5-129.4 m
 * a.s.l.); LoD2's ridge (138.6) and OSM's height tag (15.1 m) disagree with it and are not used. Window axes, sills
 * and mouldings of the Neumarkt front scaled from the frontal photo. Estimated: storey heights and bays of the
 * Augustusstrasse and Stallhof sides (from oblique photos), portal depths. Invented: the ground floor of the west
 * side (built like the east side; an aerial photo shows only its upper floors) and the north-west wing's end and court
 * face (blind like the north-east wing's, which a photo shows); what stands in the hall is not modelled.
 * The roof has no dormers. Night: no photo shows the lit fronts whole, so the windows glow, as STYLE.md has it, and front and
 * stair take a weak wash (one night photo shows a lit sliver). Simplified: reliefs, coats of arms and garlands are masses
 * of the right size and place; banners, lamps, the stair's iron gates and the lettering's words are left out.
 * Seam: the north end of the north-east wing is the plain wall where dresden-residenzschloss begins.
 */
import { Part, type V3 } from './mesh'
import { PALETTE, finish } from './palette'
import { archShape, discShape, face, makeKit, offsetLine, orient, poly, rect, rectShape, writeModel, type Face, type Open, type XY } from './dresden-semperoper'

// Heights: z = m a.s.l. less 112.1; the front stands on 113.15, the north-east corner on 112.1
const G0 = 1.05 // ground before the front
const PL = 1.85 // plinth
const ST = [7.62, 8.1] // string course = first floor
const SP = 14.95 // spring of the big windows, moulding round the building
const CO = [19.0, 20.2], PA = 21.35 // main cornice, balustrade
const RZ = 24.5 // ridge
const CX = -0.65 // axis of the front
// Plan (OSM way 20673807), counter-clockwise; the two centre bays stand a hand's breadth proud
const X0 = -25.1, X1 = 23.82, Y0 = -29.34, Y1 = 27.1, XW = -17.66, XE = 17.42, YW = 39.54
const SA: XY = [XE, 39.69], SB: XY = [X1, 41.84] // the seam with the Langer Gang
const C0 = CX - 7.95, C1 = CX + 7.95, YC = Y0 - 0.25, N0 = -0.15 - 3.5, N1 = -0.15 + 3.5, YN = Y1 + 0.22
const RING: XY[] = [[X0, Y0], [C0, Y0], [C0, YC], [C1, YC], [C1, Y0], [X1, Y0], SB, SA, [XE, Y1], [N1, Y1], [N1, YN], [N0, YN], [N0, Y1], [XW, Y1], [XW, YW], [X0, YW]]
const HALL: XY[] = [[-5.85, -8.0], [-3.3, -11.2], [3.6, -11.2], [6.25, -7.8], [6.25, 12.8], [-5.85, 12.8]] // the glazed court

export function build(detail: boolean) {
  const K = makeKit(detail)
  const { fpoly, wall, cap, extrude, run, lathe, archBand, balustrade, lump, limb } = K
  const P = new Part(), S = new Part(), D = new Part(), R = new Part(), G = new Part(), B = new Part()
  const hi = detail

  // ===== helpers =====
  /** A box on a face whose sides share their corner vertices: soft edges, half the bytes. */
  const sbox = (part: Part, F: Face, s0: number, s1: number, h0: number, h1: number, d0: number, d1: number, skip = 'k') => {
    if (!hi && d1 <= 0.2 && d0 === 0) { fpoly(part, F, [[s0, h0], [s1, h0], [s1, h1], [s0, h1]], Math.min(d1, 0.09)); return }
    const has = (c: string) => !skip.includes(c)
    const N = (i: number, j: number): V3 => { const t = has(i ? 'r' : 'l') ? (i ? 0.55 : -0.55) : 0, u = has(j ? 't' : 'b') ? (j ? 0.6 : -0.6) : 0, l = Math.hypot(t, u, 1); return [(F.t[0] * t + F.o[0]) / l, (F.t[1] * t + F.o[1]) / l, u / l] }
    const Q = (c: number[][]) => { const v = c.map(([i, j, k]: number[]) => F.P(i ? s1 : s0, j ? h1 : h0, k ? d1 : d0)), n = c.map(([i, j]: number[]) => N(i, j)); part.tri(v[0], v[1], v[2], undefined, undefined, undefined, [n[0], n[1], n[2]]); part.tri(v[0], v[2], v[3], undefined, undefined, undefined, [n[0], n[2], n[3]]) }
    if (has('f')) Q([[0, 0, 1], [1, 0, 1], [1, 1, 1], [0, 1, 1]])
    if (has('l')) Q([[0, 0, 0], [0, 0, 1], [0, 1, 1], [0, 1, 0]])
    if (has('r')) Q([[1, 0, 1], [1, 0, 0], [1, 1, 0], [1, 1, 1]])
    if (has('t')) Q([[0, 1, 1], [1, 1, 1], [1, 1, 0], [0, 1, 0]])
    if (has('b')) Q([[0, 0, 0], [1, 0, 0], [1, 0, 1], [0, 0, 1]])
    if (has('k')) K.fbox(part, F, s0, s1, h0, h1, d0, d1, 'flrtb')
  }
  const off = (F: Face, d: number): Face => face(F.P(0, 0, d).slice(0, 2) as XY, F.P(F.L, 0, d).slice(0, 2) as XY)
  const pt = (F: Face, s: number, d: number): XY => { const p = F.P(s, 0, d); return [p[0], p[1]] }
  const rotT = (F: Face) => Math.atan2(F.t[1], F.t[0]), rotO = (F: Face) => Math.atan2(F.o[1], F.o[0])
  const blob = (part: Part, F: Face, s: number, z: number, w: number, h: number, d: number, n = 6, m = 3) => { const p = pt(F, s, d * 0.35); lump(part, p[0], p[1], z, w, d, h, rotT(F), n, m) }
  /** A figure: the kit's in the detail model, a turned body with shoulders and a head in the far one. */
  const statue = (part: Part, x: number, y: number, z: number, h: number, dir: number, o: { pose?: 'stand' | 'raise' | 'seat'; side?: 1 | -1 } = {}) => {
    if (hi) { K.statue(part, x, y, z, h, dir, o); return }
    const q: XY[] = o.pose === 'seat' ? [[0.32, 0], [0.27, 0.42], [0.17, 0.5], [0.19, 0.74], [0.07, 0.8], [0.09, 0.9], [0, 1]] : [[0.17, 0], [0.13, 0.35], [0.17, 0.72], [0.06, 0.8], [0.08, 0.9], [0, 1]]
    lathe(part, x, y, q.map(([a, t]: XY): XY => [a * h, z + t * h]), 5, { rot: dir, bottom: true })
  }
  /** Moulding round a window arch, soft-edged, so its rings share vertices. */
  const band = (part: Part, F: Face, s: number, w: number, sp: number, b: number, d: number, n: number) => {
    const q: Array<[number, number, number, number]> = [[w / 2, 0, -0.9, 0.4], [w / 2, d, -0.35, 0.94], [w / 2 + b, d, 0.6, 0.8], [w / 2 + b, 0, 0.8, 0.6]] // radius, depth, normal along the radius and outward
    const at = (k: number, i: number): [V3, V3] => { const a = (Math.PI * i) / n, c = Math.cos(a), h = Math.sin(a), [r, e, u, o] = q[k]; return [F.P(s + r * c, sp + r * h, e), [F.t[0] * c * u + F.o[0] * o, F.t[1] * c * u + F.o[1] * o, h * u]] }
    for (let k = 0; k < 3; k++) for (let i = 0; i < n; i++) { const A = at(k, i), B = at(k + 1, i), C = at(k + 1, i + 1), E = at(k, i + 1); part.tri(A[0], B[0], C[0], undefined, undefined, undefined, [A[1], B[1], C[1]]); part.tri(A[0], C[0], E[0], undefined, undefined, undefined, [A[1], C[1], E[1]]) }
  }
  type Win = { s: number; w: number; h0: number; h1: number; head?: 'arch' | 'seg'; back?: Part; depth?: number }
  const shape = ({ s, w, h0, h1, head }: Win): XY[] => {
    if (head === 'arch') return archShape(s, w, h0, h1 - w / 2, hi ? (w > 2 ? 10 : 8) : 6)
    if (!head) return rectShape(s, w, h0, h1)
    const r = w * 0.2, n = hi ? 4 : 2
    return [[s - w / 2, h0], [s + w / 2, h0], ...Array.from({ length: n + 1 }, (_: unknown, i: number): XY => { const u = 1 - (2 * i) / n; return [s + (u * w) / 2, h1 - r * u * u] })]
  }
  /** Glazing bars in the opening's plane: posts, transom, thin cross bars. */
  const bars = (F: Face, o: Win, nx: number, rows: number, depth = 0.3) => {
    if (!hi) { if (o.head === 'arch') { fpoly(D, F, rectShape(o.s, 0.12, o.h0, o.h1 - 0.1), 0.12); fpoly(D, F, rectShape(o.s, o.w, o.h1 - o.w / 2 - 0.06, o.h1 - o.w / 2 + 0.06), 0.18) } return }
    const e = -depth + 0.075, sp = o.head === 'arch' ? o.h1 - o.w / 2 : o.head ? o.h1 - o.w * 0.2 : o.h1
    const topAt = (x: number) => (o.head === 'arch' ? sp + Math.sqrt(Math.max(0, (o.w / 2) ** 2 - x * x)) : o.head ? o.h1 - o.w * 0.2 * ((2 * x) / o.w) ** 2 : o.h1)
    for (let i = 1; i < nx; i++) { const x = (i / nx - 0.5) * o.w, b = i * 2 === nx ? 0.06 : 0.035; fpoly(D, F, rectShape(o.s + x, 2 * b, o.h0, topAt(x) - 0.02), e) }
    for (let k = 1; k <= rows; k++) { const z = o.h0 + ((sp - o.h0) * k) / rows, b = k === rows || k * 2 === rows ? 0.06 : 0.03; if (!o.head && k === rows) continue; fpoly(D, F, [[o.s - o.w / 2, z - b], [o.s + o.w / 2, z - b], [o.s + o.w / 2, z + b], [o.s - o.w / 2, z + b]], e + 0.06) }
  }
  type Gap = [number, number, number, number]
  /** Channelled ashlar of the ground floor: one long soft-edged slab a course, cut at the openings. */
  const courses = (F: Face, s0: number, s1: number, gaps: Gap[]) => {
    if (!hi) return
    const n = 8, c = (ST[0] - PL) / n
    for (let i = 0; i < n; i++) {
      const z0 = PL + i * c + 0.035, z1 = PL + (i + 1) * c - 0.035
      let x = s0
      for (const [a, b] of [...gaps.filter(([, , u, v]: Gap) => z1 > u && z0 < v).sort((p: Gap, q: Gap) => p[0] - q[0]), [s1, s1, 0, 0] as Gap]) { if (a - x > 0.25) sbox(P, F, x, a, z0, z1, 0, 0.07, 'k' + (x > s0 ? 'l' : '') + (a < s1 ? 'r' : '')); x = Math.max(x, b) }
    }
  }
  /** Ground floor of a wall: openings, voussoir fan, courses. */
  const ground = (F: Face, s0: number, s1: number, wins: Win[], gaps: Gap[] = []) => {
    wall(P, F, rectShape((s0 + s1) / 2, s1 - s0, 0, ST[0] + 0.1), wins.map((o: Win): Open => ({ shape: shape(o), depth: o.depth ?? 0.3, back: o.back ?? G })))
    for (const o of wins) if (!o.back) {
      bars(F, o, 4, 3)
      if (hi) { // plain raised frame and a small sill
        const b = 0.2, L = o.s - o.w / 2, Q = o.s + o.w / 2, sp = o.head === 'arch' ? o.h1 - o.w / 2 : o.h1 - o.w * 0.2
        sbox(P, F, L - b, L, o.h0, sp, 0, 0.1, 'ktb'); sbox(P, F, Q, Q + b, o.h0, sp, 0, 0.1, 'ktb'); sbox(P, F, L - b - 0.05, Q + b + 0.05, o.h0 - 0.2, o.h0, 0, 0.18, 'k')
        if (o.head === 'arch') band(P, F, o.s, o.w, sp, b, 0.1, 8)
        else { const up = shape(o).slice(2), y = up.map(([x, z]: XY): XY => [o.s + (x - o.s) * (1 + (2 * b) / o.w), z + b]); for (let i = 0; i < up.length - 1; i++) extrude(P, F, [y[i], y[i + 1], up[i + 1], up[i]], 0, 0.1, { back: false }) }
      }
    }
    courses(F, s0, s1, [...gaps, ...wins.map((o: Win): Gap => [o.s - o.w / 2 - 0.22, o.s + o.w / 2 + 0.22, o.h0 - 0.2, o.h1 + 0.22])])
  }
  /** Thin raised rectangle of moulding (a wall panel). */
  const panel = (F: Face, a: number, b: number, z0: number, z1: number, d = 0) => { if (hi && b - a > 0.3) sbox(P, F, a, b, z0, z1, d, d + 0.07) }
  /** A turned rusticated half column of the portals. */
  const drum = (x: number, y: number, z0: number, z1: number, r: number) => {
    if (!hi) { lathe(S, x, y, [[r, z0], [r * 0.95, z1]], 6, { top: false }); return }
    const n = 6, c = (z1 - z0) / n, q: XY[] = [[r * 1.2, z0], [r * 1.2, z0 + 0.25]]
    for (let i = 0; i < n; i++) { const a = z0 + 0.25 + i * c * 0.93, b = a + c * 0.93; q.push([r * 0.88, a], [r * 1.05, a + 0.12], [r * 1.05, b - 0.12]) }
    q.push([r * 1.25, z1 - 0.1], [r * 1.25, z1]); lathe(S, x, y, q, 9, { top: false })
  }
  /** Gate of the street fronts: rusticated arch, two half columns, a heavy entablature with three heads under it. */
  const gate = (F: Face, s: number, z: number, w: number, columns: boolean): Win => {
    const spr = z + 3.15, top = spr + w / 2, half = w / 2
    fpoly(B, F, [[s - half, z + 0.05], [s + half, z + 0.05], [s + half, spr], [s - half, spr]], hi ? -0.28 : 0.09)
    const o: Win = { s, w, h0: z, h1: top, head: 'arch', back: B, depth: 0.34 }
    if (hi) {
      sbox(D, F, s - half, s + half, spr - 0.07, spr + 0.07, -0.34, -0.2, 'klr'); sbox(D, F, s - 0.04, s + 0.04, z + 0.05, spr - 0.07, -0.34, -0.21, 'ktb')
      for (const g of [-1, 1]) for (const [a, b] of [[0.35, 1.25], [1.5, 2.8]]) sbox(B, F, s + g * half * 0.52 - half * 0.36, s + g * half * 0.52 + half * 0.36, z + a, z + b, -0.28, -0.2)
      extrude(B, F, Array.from({ length: 10 }, (_: unknown, i: number): XY => [s + 0.36 * Math.cos((i + 0.5) * Math.PI / 5), spr + 0.62 + 0.42 * Math.sin((i + 0.5) * Math.PI / 5)]), -0.34, -0.24, { back: false })
      const n = 7; for (let i = 0; i < n; i++) for (const g of [-1, 1]) { const a = z + 0.05 + (i * 3.1) / n; sbox(S, F, g < 0 ? s - half - 0.72 : s + half, g < 0 ? s - half : s + half + 0.72, a, a + 3.1 / n - 0.06, 0, 0.24) }
      archBand(S, F, s, w, spr, 0.72, 0.24, { n: 11, gap: 0.1 })
    } else { archBand(S, F, s, w, spr, 0.72, 0.24, { n: 6 }); for (const g of [-1, 1]) sbox(S, F, s + g * (half + 0.36) - 0.36, s + g * (half + 0.36) + 0.36, z, spr, 0, 0.24, 'ktb') }
    if (columns) {
      if (hi) { const R0 = half + 0.6, x = half + 1.3, m = 10; fpoly(S, F, [[s + x, spr], [s + x, 6.95], [s - x, 6.95], [s - x, spr], [s - R0, spr], ...Array.from({ length: m - 1 }, (_: unknown, i: number): XY => { const a = Math.PI - (Math.PI * (i + 1)) / m; return [s + R0 * Math.cos(a), spr + R0 * Math.sin(a)] }), [s + R0, spr]], 0.1) }
      for (const g of [-1, 1]) { const p = pt(F, s + g * (half + 1.2), 0.3); drum(p[0], p[1], z + 0.55, 6.95, 0.46); sbox(S, F, s + g * (half + 1.2) - 0.62, s + g * (half + 1.2) + 0.62, 0, z + 0.57, 0, 0.92, 'kb') }
      const a = s - half - 1.85, b = s + half + 1.85, l: XY[] = [pt(F, a, -0.05), pt(F, a, 0.8), pt(F, b, 0.8), pt(F, b, -0.05)]
      run(S, l, hi ? [[-0.1, 6.93], [0, 6.93], [0, 7.2], [0.06, 7.25], [0.06, 7.85], [0.45, 8.1], [0.45, 8.3], [-0.3, 8.42]] : [[0, 6.93], [0, 7.85], [0.45, 8.1], [0.45, 8.3], [-0.3, 8.42]])
      cap(S, orient([pt(F, a, 0), pt(F, a, 0.8), pt(F, b, 0.8), pt(F, b, 0)], true), 6.94, false); cap(D, orient([pt(F, a - 0.1, 0), pt(F, a - 0.1, 0.62), pt(F, b + 0.1, 0.62), pt(F, b + 0.1, 0)], true), 8.41)
      if (hi) { blob(S, F, s, 6.3, 0.42, 0.5, 0.8, 9, 5); for (const g of [-1, 1]) { blob(S, F, s + g * 0.4, 6.6, 0.2, 0.22, 0.5); blob(S, F, s + g * 1.55, 6.35, 0.32, 0.45, 0.45, 8, 4) } }
    }
    return o
  }
  const flank = (o: Win): Gap => [o.s - o.w / 2 - 0.8, o.s + o.w / 2 + 0.8, 0, o.h1 + 0.8]
  /** A pair of small second-floor windows with a herm between them. */
  const pair = (s: number): Win[] => [-0.66, 0.66].map((q: number): Win => ({ s: s + q, w: 0.98, h0: 15.4, h1: 17.95 }))
  /** One bay of the long sides above the string course: arched window on a bracketed sill, medallions, the pair above. */
  const sideTrim = (F: Face, s: number, big: Win, pitch: number) => {
    bars(F, big, 2, 3); for (const o of pair(s)) bars(F, o, 2, 2)
    if (!hi) { band(P, F, s, big.w, big.h1 - big.w / 2, 0.26, 0.14, 5); K.fbox(P, F, s - 1.45, s + 1.45, 8.82, 9.05, 0, 0.42, 'k'); return }
    const w = big.w, sp = big.h1 - w / 2, b = 0.26
    sbox(P, F, s - w / 2 - b, s - w / 2, big.h0, sp, 0, 0.12, 'ktb'); sbox(P, F, s + w / 2, s + w / 2 + b, big.h0, sp, 0, 0.12, 'ktb'); band(P, F, s, w, sp, b, 0.12, 8)
    sbox(P, F, s - 1.5, s + 1.5, 8.82, 9.05, 0, 0.42); for (const g of [-1, 1]) { sbox(P, F, s + g * 1.15 - 0.14, s + g * 1.15 + 0.14, 8.2, 8.82, 0, 0.3, 'kt') }
    extrude(P, F, [[s - 0.2, big.h1 - 0.1], [s + 0.2, big.h1 - 0.1], [s + 0.3, big.h1 + 0.62], [s - 0.3, big.h1 + 0.62]], 0, 0.3, { back: false })
    sbox(P, F, s - 0.15, s + 0.15, 15.4, 17.95, 0, 0.2, 'kb'); blob(P, F, s, 17.55, 0.2, 0.28, 0.4)
    for (const g of [-1, 1]) sbox(P, F, s + g * 1.33 - 0.16, s + g * 1.33 + 0.16, 15.3, 18.1, 0, 0.12)
    if (pitch) { const c = s + pitch / 2; panel(F, c - 0.72, c + 0.72, 15.45, 17.9); blob(P, off(F, 0.05), c, 16.7, 0.32, 0.32, 0.2); for (const g of [-1, 1]) blob(P, off(F, 0.05), c, 16.7 + g * 0.78, 0.5, 0.26, 0.16, 6); panel(F, c - 0.85, c + 0.85, 9.1, 13.2) }
  }
  /** The mouldings that run round the building. */
  const plinth = (l: XY[]) => run(S, l, hi ? [[0.2, 0], [0.2, PL - 0.12], [0.08, PL], [0, PL]] : [[0.2, 0], [0.2, PL], [0, PL]], { ends: true, back: [[0, 0]] })
  const ring = (part: Part, prof: XY[], low: XY[]) => run(part, RING, hi ? prof : low, { closed: true })

  // ===== front on the Neumarkt =====
  const FW = face([X0, Y0], [C0, Y0]), FC = face([C0, YC], [C1, YC]), FE = face([C1, Y0], [X1, Y0])
  const big = (s: number): Win => ({ s, w: 2.7, h0: 9.1, h1: SP + 1.35, head: 'arch' }), gw = (s: number, w = 2.05): Win => ({ s, w, h0: 2.05, h1: 6.05, head: 'seg' })
  const axes = [-20.5, -15.43, -10.32].map((q: number) => CX + q - X0)
  for (const [F, cs] of [[FW, axes], [FE, axes.map((q: number) => FE.L - q)]] as Array<[Face, number[]]>) {
    const g = gate(F, cs[1], G0, 3.0, true)
    ground(F, 0, F.L, [gw(cs[0]), g, gw(cs[2])], [flank(g), [cs[1] - 3.4, cs[1] + 3.4, 0, 9]])
    wall(P, F, rectShape(F.L / 2, F.L, ST[1] - 0.1, CO[0] + 0.2), cs.map((s: number): Open => ({ shape: shape(big(s)), depth: 0.4, back: G })))
    const e = [...cs].sort((a: number, b: number) => a - b), mids = [(e[0] + e[1]) / 2, (e[1] + e[2]) / 2]
    for (const s of cs) { bars(F, big(s), 4, 6, 0.4); band(P, F, s, 2.7, SP, 0.42, 0.16, hi ? 10 : 6); if (hi) { panel(F, s - 1.1, s + 1.1, 8.3, 8.95); blob(P, F, s, SP + 2.35, 0.36, 0.55, 0.32, 7, 4); for (const q of [-1, 1]) for (const [a, z] of [[0.85, 0.32], [1.35, 0.02], [1.8, -0.22]]) blob(P, F, s + q * a, SP + 2.25 + z, 0.3, 0.2, 0.2, 5) } }
    if (hi) {
      for (const m of mids) { extrude(P, F, discShape(m, SP + 1.35, 0.78, 12), 0, 0.12, { back: false }); extrude(P, F, discShape(m, SP + 1.35, 0.58, 12), 0.12, 0.17, { back: false }); blob(P, off(F, 0.12), m, SP + 1.35, 0.3, 0.42, 0.24, 7, 4); for (const q of [-1, 0, 1]) blob(P, F, m + q * 0.42, SP + 0.35 + Math.abs(q) * 0.2, 0.26, 0.24, 0.2, 5); panel(F, m - 0.85, m + 0.85, 9.2, 14.5);  }
      const ends = [[0, e[0] - 1.35], [e[0] + 1.35, e[1] - 1.35], [e[1] + 1.35, e[2] - 1.35], [e[2] + 1.35, F.L]]
      for (const [a, b] of ends) sbox(P, F, a, b, SP - 0.12, SP + 0.14, 0, 0.17)
      const [a, b] = F === FW ? [0.35, 2.05] : [F.L - 2.05, F.L - 0.35]; panel(F, a, b, 9.2, 14.5); panel(F, a, b, 15.5, 18.2); for (const q of e) sbox(P, F, q - 0.75, q + 0.75, 18.62, 18.9, 0, 0.12)
    }
  }
  {
    const F = FC, c = F.L / 2, cs = [c - 4.8, c, c + 4.8]
    ground(F, 0, F.L, [], [[c - 8, c + 8, 0, 9]])
    wall(P, F, rectShape(c, F.L, ST[1] - 0.1, CO[0] + 0.2), cs.map((s: number): Open => ({ shape: shape(big(s)), depth: 0.4, back: G })))
    for (const s of cs) { bars(F, big(s), 4, 6, 0.4); band(P, F, s, 2.7, SP, 0.36, 0.16, hi ? 10 : 6); if (hi) { for (const q of [-1, 1]) { sbox(P, F, s + q * 1.6 - 0.2, s + q * 1.6 + 0.2, SP - 0.12, SP + 0.14, 0, 0.2); // putti in the corners over the arch
      blob(P, F, s + q * 1.35, SP + 2.1, 0.3, 0.55, 0.34, 6, 4); blob(P, F, s + q * 1.28, SP + 2.8, 0.17, 0.2, 0.3, 6); blob(P, F, s + q * 1.6, SP + 1.35, 0.22, 0.5, 0.26, 5) } sbox(P, F, s - 0.8, s + 0.8, SP + 1.9, SP + 2.5, 0, 0.18); sbox(P, F, s - 0.75, s + 0.75, 18.62, 18.9, 0, 0.12) } }
    if (hi) for (const s of [c - 7.25, c - 2.4, c + 2.4, c + 7.25]) { sbox(P, F, s - 0.45, s + 0.45, ST[1], 18.4, 0, 0.16, 'ktb'); panel(F, s - 0.28, s + 0.28, 9.2, 14.4, 0.16); panel(F, s - 0.28, s + 0.28, 15.4, 18.1, 0.16) }
    else for (const s of [c - 2.4, c + 2.4]) sbox(P, F, s - 0.45, s + 0.45, ST[1], 18.6, 0, 0.16)
  }
  for (const [a, b] of [[[C0, Y0], [C0, YC]], [[C1, YC], [C1, Y0]], [[N1, Y1], [N1, YN]], [[N0, YN], [N0, Y1]]] as Array<[XY, XY]>) { const F = face(a, b); fpoly(P, F, rectShape(F.L / 2, F.L, 0, CO[0] + 0.2)) }

  // ===== long sides: Augustusstrasse and the lane on the west =====
  const bays = Array.from({ length: 8 }, (_: unknown, i: number) => -14.7 + 5.22 * i)
  for (const east of [true, false]) {
    const F = east ? face([X1, Y0], SB) : face([X0, YW], [X0, Y0]), at = (y: number) => (east ? y - Y0 : YW - y), nn = 9
    const ys = [...bays, 29.4, east ? 35.6 : 34.8], cs = ys.map(at), bw = (s: number): Win => ({ s, w: 1.85, h0: 9.05, h1: 13.45, head: 'arch' })
    const gs: Win[] = cs.slice(0, nn).map((s: number) => ({ ...gw(s, 1.85), h0: 1.95 })), gt = east ? gate(F, cs[9], 0.15, 2.6, true) : gw(cs[9], 1.85)
    const ns = at(-22.4), z0 = 9.75
    ground(F, 0, F.L, [...gs, gt], [...(east ? [[cs[9] - 3.2, cs[9] + 3.2, 0, 9] as Gap] : []), [ns - 1.0, ns + 1.0, 3.9, 6.6]])
    const niche: Win = { s: ns, w: 1.5, h0: z0, h1: 13.35, head: 'arch' }
    wall(P, F, rectShape(F.L / 2, F.L, ST[1] - 0.1, CO[0] + 0.2), [...cs.map(bw), ...cs.flatMap(pair)].map((o: Win): Open => ({ shape: shape(o), depth: 0.3, back: G })).concat(hi ? [{ shape: shape(niche), depth: 0.6, back: P }] : []))
    cs.forEach((s: number, i: number) => sideTrim(F, s, bw(s), i === 7 || i === 9 ? 0 : east ? 5.22 : -5.22))
    { const p = pt(F, ns, -0.05); if (hi) { statue(P, p[0], p[1], z0 - 0.02, 3.0, rotO(F), {}); sbox(P, F, ns - 0.95, ns + 0.95, z0 - 0.75, z0, 0, 0.5); blob(P, F, ns, z0 - 0.95, 0.6, 0.5, 0.42, 8, 4); band(P, F, ns, 1.5, 12.6, 0.24, 0.14, 8); blob(P, F, ns, 13.75, 0.7, 0.45, 0.35, 7, 4) } else { fpoly(S, F, archShape(ns, 1.5, z0, 12.6, 4), 0.08); statue(P, pt(F, ns, 0.35)[0], pt(F, ns, 0.35)[1], z0 - 0.02, 3.0, rotO(F), {}) } }
    fpoly(S, F, discShape(ns, 5.25, 0.72, hi ? 14 : 6), 0.1); if (hi) { blob(S, off(F, 0.1), ns, 5.25, 0.36, 0.48, 0.25, 8, 4); sbox(P, F, ns - 1.0, ns + 1.0, 3.95, 4.15, 0, 0.25); sbox(P, F, ns - 1.35, ns + 1.35, 15.2, 18.1, 0, 0.09); extrude(P, F, discShape(ns, 16.7, 0.7, 12), 0.09, 0.2, { back: false }); for (const q of [-1, 1]) { panel(F, ns + q * 2.15 - 0.45, ns + q * 2.15 + 0.45, 9.2, 14.4) } const cn = at(-27.3); panel(F, cn - 1.4, cn + 1.4, 9.2, 14.4); panel(F, cn - 1.4, cn + 1.4, 15.4, 18.1) }
    for (const y of [-25.35, -19.1, 25.75]) sbox(D, F, at(y) - 0.08, at(y) + 0.08, PL - 0.15, CO[0] + 0.1, 0.02, 0.33, 'kt')
    if (hi) { for (const y of [-25.0, -19.5]) sbox(P, F, at(y) - 0.12, at(y) + 0.12, 8.1, 18.5, 0, 0.1) }
  }

  // downpipes where the centre bays step out
  for (const [F, a] of [[FW, FW.L - 0.2], [FE, 0.2], [face([XE, Y1], [N1, Y1]), XE - N1 - 0.2], [face([N0, Y1], [XW, Y1]), 0.2]] as Array<[Face, number]>) sbox(D, F, a - 0.08, a + 0.08, 8.35, CO[0] + 0.1, 0.02, 0.33, 'kt')

  // ===== Stallhof side =====
  {
    const T: Array<[Face, number[]]> = [[face([XE, Y1], [N1, Y1]), [-14.4, -9.85, -5.2]], [face([N0, Y1], [XW, Y1]), [5.2, 9.85, 14.4]]]
    for (const [F, q] of T) {
      const cs = q.map((v: number) => F.a[0] - (-0.15 - v)), low: Win[] = cs.map((s: number, i: number): Win => Math.abs(q[i]) > 14 ? gate(F, s, 0.75, 2.6, false) : Math.abs(q[i]) > 9 ? { ...gw(s, 1.9), h0: 1.95 } : { s, w: 1.65, h0: 1.95, h1: 6.1, head: 'arch' })
      ground(F, 0, F.L, low, low.filter((o: Win) => o.back).map(flank))
      const bw = (s: number): Win => ({ s, w: 1.85, h0: 9.05, h1: 13.45, head: 'arch' })
      wall(P, F, rectShape(F.L / 2, F.L, ST[1] - 0.1, CO[0] + 0.2), [...cs.map(bw), ...cs.flatMap(pair)].map((o: Win): Open => ({ shape: shape(o), depth: 0.3, back: G })))
      cs.forEach((s: number, i: number) => sideTrim(F, s, bw(s), i < 2 ? 4.6 : 0))
      if (hi) { const e = low.find((o: Win) => o.back)!; blob(P, F, e.s, e.h1 + 0.55, 0.3, 0.55, 0.7, 7, 4); for (const g of [-1, 1]) { const a = F.P(e.s + g * 0.2, e.h1 + 1.0, 0.4), b = F.P(e.s + g * 0.85, e.h1 + 1.45, 0.45); limb(D, a, b, 0.05, 0.04) } }
    }
    const F = face([N1, YN], [N0, YN]), c = F.L / 2, bw: Win = { s: c, w: 1.85, h0: 9.05, h1: 13.45, head: 'arch' }, spr = 4.35, w = 2.85, z = 0.8
    wall(P, F, rectShape(c, F.L, 0, ST[0] + 0.1), [{ shape: archShape(c, w, z, spr, hi ? 12 : 6), depth: 0.4, back: G }])
    wall(P, F, rectShape(c, F.L, ST[1] - 0.1, CO[0] + 0.2), [bw, ...pair(c)].map((o: Win): Open => ({ shape: shape(o), depth: 0.3, back: G }))); sideTrim(F, c, bw, 0)
    fpoly(B, F, rectShape(c, w, z, spr), hi ? -0.32 : 0.12)
    if (hi) { for (const g of [-1, 1]) for (const [a, b] of [[0.3, 1.1], [1.35, 3.2]]) sbox(B, F, c + g * 0.72 - 0.5, c + g * 0.72 + 0.5, z + a, z + b, -0.32, -0.24); fpoly(D, F, rectShape(c, w, spr - 0.08, spr + 0.08), -0.24); for (const q of [-0.7, 0, 0.7]) fpoly(D, F, rectShape(c + q, 0.07, spr + 0.08, spr + Math.sqrt(1.42 ** 2 - q * q) - 0.03), -0.31) }
    archBand(S, F, c, w, spr, 0.35, 0.2, { n: hi ? 12 : 6 })
    for (const g of [-1, 1]) {
      const e = c + g * 2.75; sbox(S, F, e - 0.72, e + 0.72, 0, 7.45, 0, 0.32, 'kb'); if (hi) { sbox(S, F, c + g * (w / 2 + 0.17) - 0.17, c + g * (w / 2 + 0.17) + 0.17, z, spr, 0, 0.2, 'kb'); for (const q of [-0.36, 0.36]) { extrude(S, F, [[e + q - 0.22, 5.9], [e + q + 0.22, 5.9], [e + q + 0.22, 7.35], [e + q - 0.22, 7.35]], 0.32, 0.75, { back: false }); blob(S, off(F, 0.32), e + q, 5.75, 0.2, 0.3, 0.3, 6) } }
      sbox(S, F, e - 0.72, e + 0.72, 8.0, 9.0, 0.5, 1.05, 'b')
    }
    sbox(S, F, c - 3.5, c + 3.5, 7.45, 8.02, 0, 1.2, 'k')
    if (hi) { blob(S, F, c, 6.55, 0.75, 0.85, 0.55, 9, 5); for (const g of [-1, 1]) blob(S, F, c + g * 0.85, 6.3, 0.4, 0.55, 0.35) }
    balustrade(S, [pt(F, c - 2.05, 0.85), pt(F, c + 2.05, 0.85)], 8.0, 0.98, { post: 9, postW: 0, pitch: 0.36, t: 0.26 })
  }
  // the wings: blind panels towards the Stallhof, plain wall at the seam with the Langer Gang
  for (const [a, b, n] of [[SA, [XE, Y1], 2], [[XW, Y1], [XW, YW], 2], [[XW, YW], [X0, YW], 1]] as Array<[XY, XY, number]>) {
    const F = face(a, b); ground(F, 0, F.L, [])
    const cs = Array.from({ length: n }, (_: unknown, i: number) => ((i + 0.5) * F.L) / n)
    wall(P, F, rectShape(F.L / 2, F.L, ST[1] - 0.1, CO[0] + 0.2))
    for (const s of cs) { fpoly(S, F, rectShape(s, 2.3, 15.4, 17.95), 0.08); if (hi) { sbox(P, F, s - 1.05, s + 1.05, 13.45, 14.55, 0, 0.08); blob(P, off(F, 0.08), s, 14.0, 0.38, 0.38, 0.16, 8); sbox(P, F, s - 1.3, s + 1.3, 16.8, 16.95, 0, 0.16, 'klr') } fpoly(S, F, rectShape(s, 2.4, 9.3, 13.2), 0.08); if (hi) { sbox(P, F, s - 0.15, s + 0.15, 15.4, 17.95, 0, 0.2, 'kb'); for (const g of [-1, 1]) sbox(P, F, s + g * 1.33 - 0.16, s + g * 1.33 + 0.16, 15.3, 18.1, 0, 0.12); sbox(P, F, s - 0.12, s + 0.12, 9.3, 13.2, 0.08, 0.16) } }
  }
  { const F = face(SB, SA); fpoly(P, F, rectShape(F.L / 2, F.L, 0, CO[0] + 0.2)) }

  // ===== mouldings, cornice, balustrade =====
  const gE = 35.6
  plinth([[X0, Y0], [CX - 15.43 - 3.3, Y0]]); plinth([[CX - 15.43 + 3.3, Y0], [C0, Y0], [C0, YC], [CX - 8.0 + 0.1, YC]]); plinth([[C1 - 0.05, YC], [C1, YC], [C1, Y0], [CX + 15.43 - 3.3, Y0]]); plinth([[CX + 15.43 + 3.3, Y0], [X1, Y0], [X1, gE - 3.1]]); plinth([[X1, gE + 3.1], SB]); plinth([SA, [XE, Y1], [-0.15 + 14.4 + 2.05, Y1]]); plinth([[-0.15 + 14.4 - 2.05, Y1], [N1, Y1], [N1, YN - 0.01]]); plinth([[N0, YN - 0.01], [N0, Y1], [-0.15 - 14.4 + 2.05, Y1]]); plinth([[-0.15 - 14.4 - 2.05, Y1], [XW, Y1], [XW, YW], [X0, YW], [X0, Y0]])
  ring(P, [[0, ST[0]], [0.12, ST[0] + 0.06], [0.24, ST[1] - 0.12], [0.24, ST[1]], [0, ST[1] + 0.05]], [[0, ST[0]], [0.24, ST[1] - 0.15], [0.24, ST[1]], [0, ST[1] + 0.05]])
  if (hi) {
    const sides: XY[][] = [[[X1, Y0], SB], [SA, [XE, Y1], [N1, Y1], [N1, YN], [N0, YN], [N0, Y1], [XW, Y1], [XW, YW], [X0, YW], [X0, Y0]]]
    for (const l of sides) run(P, l, [[0, SP - 0.5], [0.2, SP - 0.2], [0.2, SP - 0.05], [0, SP]], { ends: true })
    ring(P, [[0, 18.38], [0.12, 18.43], [0, 18.6]], [])
  }
  ring(P, [[0, CO[0]], [0.2, CO[0] + 0.12], [0.2, CO[0] + 0.45], [0.85, CO[0] + 0.5], [0.85, CO[0] + 0.85], [1.0, CO[1] - 0.12]], [[0, CO[0]], [0.9, CO[0] + 0.6], [0.95, CO[1] - 0.12]])
  ring(D, [[1.0, CO[1] - 0.12], [1.0, CO[1]], [-0.6, CO[1] + 0.03]], [[0.95, CO[1] - 0.12], [0.95, CO[1]], [-0.6, CO[1] + 0.03]])
  if (hi) for (let i = 0; i < RING.length; i++) { const F = face(RING[i], RING[(i + 1) % RING.length]); if (F.L < 1) continue; const n = Math.round((F.L - 0.3) / 1.45); for (let k = 0; k < n; k++) { const s = ((k + 0.5) * F.L) / n; sbox(P, F, s - 0.17, s + 0.17, CO[0] + 0.17, CO[0] + 0.49, 0.2, 0.7, 'kt') } }
  const bl = offsetLine(RING, -0.25, true)
  balustrade(S, bl, CO[1], PA - CO[1], { closed: true, t: 0.32, post: 2.8, postW: 0.5, pitch: 0.9, top: D })
  if (!hi) for (let i = 0; i < RING.length; i++) { // the pierced stretches between the posts, as dark panels
    const F = face(bl[i], bl[(i + 1) % bl.length]); if (F.L < 2) continue; const n = Math.round(F.L / 2.8); for (let k = 0; k < n; k++) fpoly(D, F, [[(k * F.L) / n + 0.3, CO[1] + 0.25], [((k + 1) * F.L) / n - 0.3, CO[1] + 0.25], [((k + 1) * F.L) / n - 0.3, PA - 0.22], [(k * F.L) / n + 0.3, PA - 0.22]], 0.215)
  }
  /** A pedestal in the balustrade with a figure. */
  const figure = (x: number, y: number, dir: number, o: { h?: number; eagle?: boolean; pose?: 'stand' | 'raise' | 'seat'; side?: 1 | -1; z?: number } = {}) => {
    const w = 0.85; K.box(S, x - w, x + w, y - w, y + w, CO[1], PA + 0.35, 'b'); const h = o.h ?? 2.2
    if (hi) sbox(D, face([x - w - 0.08, y - w - 0.08], [x + w + 0.08, y - w - 0.08]), 0, 2 * w + 0.16, PA + 0.22, PA + 0.4, -(2 * w + 0.16), 0, '')
    const z = PA + 0.38
    if (o.eagle && hi) { lump(D, x, y, z + 0.8, 0.4, 0.45, 0.85, dir, 7, 4); lump(D, x + 0.2 * Math.cos(dir), y + 0.2 * Math.sin(dir), z + 1.75, 0.25, 0.2, 0.28, dir); for (const g of [-1, 1]) { const u: XY = [x - Math.sin(dir) * g * 0.5, y + Math.cos(dir) * g * 0.5]; lump(D, u[0], u[1], z + 1.1, 0.2, 0.32, 1.0, dir + g * 0.3, 6, 4) } }
    else statue(D, x, y, z, h, dir, { pose: o.pose ?? 'seat', side: o.side ?? 1 })
  }
  const S0 = -Math.PI / 2, N_ = Math.PI / 2, fy = Y0 + 0.78
  figure(X0 + 0.78, fy, S0 - 0.5, { h: 2.4 }); figure(X1 - 0.78, fy, S0 + 0.5, { h: 2.4, side: -1 }); figure(CX - 7.2, YC + 0.78, S0, { h: 2.4 }); figure(CX + 7.2, YC + 0.78, S0, { h: 2.4, side: -1 })
  for (const x of [N0 + 0.75, N1 - 0.75]) figure(x, YN - 0.78, N_, { eagle: true }); figure(X0 + 0.78, YW - 0.78, N_ + 0.7, { eagle: true }); figure(XW - 0.78, YW - 0.78, N_ - 0.5, { eagle: true }); figure(X1 - 0.78, 39.9, 0.4, { eagle: true })
  { // the crest: inscription block, steps, arms between two lions under the crown
    const F = face([CX - 3, YC], [CX + 3, YC]), c = 3
    sbox(S, F, 0, 6, CO[1], 22.0, -1.6, 0.12, 'b'); sbox(P, F, 1.0, 5.0, CO[1] + 0.35, 21.7, 0.12, 0.2)
    if (hi) for (let i = 0; i < 11; i++) if (i !== 6) sbox(S, F, 1.35 + i * 0.3, 1.35 + i * 0.3 + 0.2, 21.0, 21.35, 0.2, 0.27)
    sbox(D, F, -0.2, 6.2, 22.0, 22.25, -1.8, 0.35, ''); sbox(S, F, 0.35, 5.65, 22.25, 22.6, -1.4, 0, 'b'); sbox(D, F, 0.8, 5.2, 22.6, 22.85, -1.2, -0.2, 'b')
    const p = pt(F, c, -0.7), r = rotT(F)
    lathe(D, p[0], p[1], hi ? [[0.75, 22.8], [1.0, 23.4], [0.95, 24.2], [0.5, 24.75], [0.35, 24.85]] : [[0.8, 22.8], [1.0, 23.8], [0.35, 24.85]], hi ? 10 : 6, { bottom: true, sx: 1, sy: 0.4, rot: r })
    if (hi) { const q = pt(F, c, -0.25); lump(S, q[0], q[1], 23.8, 0.62, 0.14, 0.78, r, 10, 4) }
    lathe(D, p[0], p[1], hi ? [[0.42, 24.8], [0.4, 24.98], [0.6, 25.2], [0.56, 25.42], [0.34, 25.6], [0.08, 25.66], [0.13, 25.85], [0, 26.0]] : [[0.38, 24.8], [0.52, 25.2], [0.4, 25.5], [0.08, 25.62], [0, 26.0]], hi ? 8 : 6, { bottom: true })
    for (const g of [-1, 1]) {
      const L = (a: number, z: number): V3 => { const q = pt(F, c + g * a, -0.7); return [q[0], q[1], z] }
      if (hi) { limb(D, L(1.75, 23.1), L(1.25, 24.2), 0.36, 0.32, 6); lump(D, L(1.2, 0)[0], L(1.2, 0)[1], 24.6, 0.36, 0.36, 0.42, r, 7, 4); limb(D, L(1.7, 23.2), L(1.5, 22.8), 0.24, 0.16, 5); limb(D, L(1.95, 23.2), L(2.0, 22.8), 0.24, 0.16, 5); limb(D, L(1.25, 24.0), L(0.85, 23.9), 0.16, 0.12, 4); limb(D, L(2.0, 23.0), L(2.35, 23.9), 0.09, 0.07, 4); lump(D, L(2.35, 0)[0], L(2.35, 0)[1], 24.0, 0.15, 0.15, 0.25) }
      else { const q = L(1.6, 0); lathe(D, q[0], q[1], [[0.55, 22.8], [0.5, 24.2], [0, 25.0]], 5) }
    }
  }

  // ===== double stair (the English Stair) =====
  {
    const a0 = -13.0, a1 = -9.17, a2 = -3.35, b2 = 1.93, b1 = 8.03, b0 = 11.5, yF = -38.82, yI = -35.07, yU = -32.27, yL = -32.8, yB = YC + 0.02
    const Z1 = G0 + 2.85, Z2 = G0 + 4.2, Z3 = ST[1] + 0.02, H = 1.0, T = 0.34
    /** Stepped or plain side view from (x0, z0) up to (x1, z1), closed at the ground. */
    const flight = (x0: number, z0: number, x1: number, z1: number, n: number, F: Face, xs: (x: number) => number): XY[] => { const q: XY[] = []; for (let i = 0; i < n; i++) { const u = x0 + ((x1 - x0) * i) / n, v = x0 + ((x1 - x0) * (i + 1)) / n, z = z0 + ((z1 - z0) * (i + 1)) / n; q.push([xs(u), z], [xs(v), z]) } return [[xs(x0), 0], ...q, [xs(x1), 0]] }
    /** A parapet between two points of a face: base slab, pierced panel (dark ovals), rail; `both` faces show. */
    const par = (F: Face, s0: number, z0: number, s1: number, z1: number, posts: 0 | 1 | 2 | 3 = 3) => {
      const q = (d: number): XY[] => [[s0, z0 - 0.25], [s1, z1 - 0.25], [s1, z1 + d], [s0, z0 + d]]
      extrude(S, F, orient(q(H - 0.14), true), -T, 0)
      extrude(D, F, orient([[s0, z0 + H - 0.14], [s1, z1 + H - 0.14], [s1, z1 + H + 0.02], [s0, z0 + H + 0.02]], true), -T - 0.07, 0.07)
      if (hi) { const n = Math.max(1, Math.round(Math.abs(s1 - s0) / 0.6)); for (let i = 0; i < n; i++) { const t = (i + 0.5) / n, s = s0 + (s1 - s0) * t, z = z0 + (z1 - z0) * t + 0.42, o = (m: number): XY[] => Array.from({ length: m }, (_: unknown, k: number): XY => [s + 0.15 * Math.cos((2 * Math.PI * k) / m), z + 0.28 * Math.sin((2 * Math.PI * k) / m)]); fpoly(D, F, o(8), 0.06); fpoly(D, F, o(6), -T - 0.06, -1) } }
      for (const [k, s, z] of [[1, s0, z0], [2, s1, z1]]) if (posts & k) sbox(S, F, s - 0.3, s + 0.3, z - 0.3, z + H + 0.12, -T - 0.12, 0.12, 'b')
    }
    const n1 = hi ? 14 : 5, n2 = hi ? 6 : 3, n3 = hi ? 14 : 5
    for (const w of [true, false]) {
      const [p0, p1, p2] = w ? [a0, a1, a2] : [b0, b1, b2], ord = (x: number, y: number): [number, number] => (x < y ? [x, y] : [y, x])
      const [xa, xb] = ord(p0, p1), foot = p2, Fs = face([Math.min(p0, p2), yF], [Math.max(p0, p2), yF]), o = Fs.a[0], xs = (x: number) => x - o, W = yI - yF
      // lower flight from the middle outwards, first platform
      extrude(S, Fs, orient(flight(foot, G0 - 0.2, p1, Z1, n1, Fs, xs), true), -W, 0)
      K.box(S, xa, xb, yF, yI, 0, Z1, 'b')
      // second flight inwards to the wall, second platform
      { const Fy = w ? face([p0, yB], [p0, yF]) : face([p0, yF], [p0, yB]), ys = (y: number) => (w ? yB - y : y - yF), d = Math.abs(p1 - p0); extrude(S, Fy, orient(flight(yI, Z1, yU, Z2, n2, Fy, ys), true), -d, 0); K.box(S, xa, xb, yU, yB, 0, Z2, 'b')
        par(Fy, ys(yF + 0.3), Z1, ys(yI), Z1, 1); par(Fy, ys(yI), Z1, ys(yU), Z2); par(Fy, ys(yU), Z2, ys(yB) - (w ? -0.05 : 0.05), Z2, 0) }
      // upper flight back to the landing
      { const Fu = face([Math.min(p1, p2), yU], [Math.max(p1, p2), yU]), us = (x: number) => x - Fu.a[0]; extrude(S, Fu, orient(flight(p1, Z2, p2, Z3, n3, Fu, us), true), -(yB - yU), 0)
        par(Fu, us(p1), Z2, us(p2), Z3, 1)
        // windows under it, a band along its slope
        const big2 = CX - 0.09 + (w ? -3.9 : 3.9), sm = CX - 0.09 + (w ? -6.3 : 6.3)
        for (const [x, ww, h] of [[big2, 1.7, 4.95], [sm, 1.9, 3.5]]) { const sh = archShape(us(x), ww, G0 + 0.35, G0 + h - ww / 2, hi ? 10 : 6); fpoly(G, Fu, sh, 0.08); if (hi) { band(S, Fu, us(x), ww, G0 + h - ww / 2, 0.24, 0.2, 10); for (const g of [-1, 1]) sbox(S, Fu, us(x) + g * (ww / 2 + 0.12) - 0.12, us(x) + g * (ww / 2 + 0.12) + 0.12, G0, G0 + h - ww / 2, 0, 0.2, 'kb'); for (const q of [-0.17, 0.17]) fpoly(D, Fu, rectShape(us(x) + q * ww, 0.06, G0 + 0.35, G0 + h - ww / 2 + ww * 0.46), 0.15); fpoly(D, Fu, rectShape(us(x), ww, G0 + h - ww / 2 - 0.05, G0 + h - ww / 2 + 0.05), 0.21); fpoly(D, Fu, rectShape(us(x), ww, G0 + 1.8, G0 + 1.87), 0.21) } }
        if (hi) { const e = 0.45; extrude(S, Fu, orient([[us(p1), Z2 - e], [us(p2), Z3 - e], [us(p2), Z3 - e + 0.2], [us(p1), Z2 - e + 0.2]], true), 0, 0.12, { back: false }) } }
      // parapets of the lower flight, both sides, and the front of the platform; the plinth and panels of the block
      par(Fs, xs(foot), G0, xs(p1), Z1); par(Fs, xs(p1), Z1, xs(p0), Z1, 0)
      { const Fi = face([Math.max(p1, p2), yI], [Math.min(p1, p2), yI]), i = (x: number) => Fi.a[0] - x; par(Fi, i(foot), G0, i(p1), Z1, 3) }
      const f0 = Math.min(xs(p0), xs(p1)), f1 = Math.max(xs(p0), xs(p1)); K.fbox(S, Fs, 0, Fs.L, 0, G0 + 0.75, 0, 0.12, 'kb'); K.fbox(D, Fs, f0 - 0.05, f1 + 0.05, Z1 - 0.38, Z1 - 0.12, 0, 0.16, 'k')
      if (hi) { sbox(S, Fs, f0 + 0.55, f1 - 0.55, G0 + 1.05, Z1 - 0.7, 0, 0.08) }
      extrude(D, Fs, orient([[xs(foot) + (w ? -1 : 1) * 1.2, G0 + 0.3], [xs(p1), Z1 - 0.62], [xs(p1), Z1 - 0.3], [xs(foot) + (w ? -1 : 1) * 1.2, G0 + 0.62]], true), 0, 0.09, { back: false })
      { const p = pt(Fs, xs(foot), -T / 2); statue(D, p[0], p[1], G0 + H + 0.1, 1.35, S0, { side: w ? 1 : -1 }) }
    }
    // the landing on its arch
    const F = face([a2, yL], [b2, yL]), c = F.L / 2, aw = 3.0, spr = G0 + 4.7
    wall(S, F, rectShape(c, F.L, 0, Z3), [{ shape: archShape(c, aw, G0 + 0.38, spr, hi ? 12 : 6), depth: 1.6, back: G, cut: true }])
    for (const [p, q] of [[[a2, yB], [a2, yL]], [[b2, yL], [b2, yB]]] as Array<[XY, XY]>) { const X = face(p, q); fpoly(S, X, rectShape(X.L / 2, X.L, 0, Z3)) }
    cap(S, rect(a2, b2, yL, yB), Z3); archBand(S, F, c, aw, spr, 0.35, 0.16, { n: hi ? 12 : 6 }); if (hi) { for (const g of [-1, 1]) sbox(S, F, c + g * (aw / 2 + 0.17) - 0.17, c + g * (aw / 2 + 0.17) + 0.17, G0, spr, 0, 0.16, 'kb'); const I = off(F, -1.6); for (const q of [-0.5, 0.5]) fpoly(D, I, rectShape(c + q * 1.6, 0.07, G0, spr + 1.2), 0.07); fpoly(D, I, rectShape(c, aw, G0 + 2.6, G0 + 2.72), 0.13) }
    sbox(S, F, -0.1, F.L + 0.1, Z3 - 0.55, Z3 - 0.05, 0, 0.22); par(F, 0.3, Z3, F.L - 0.3, Z3, 0)
    for (const g of [-1, 1]) {
      const e = c + g * (F.L / 2 - 0.35); sbox(S, F, e - 0.42, e + 0.42, Z3 - 0.1, Z3 + 1.2, -0.75, 0.2, 'b'); extrude(S, F, [[e - 0.3, Z3 - 1.8], [e + 0.3, Z3 - 1.8], [e + 0.38, Z3 - 0.5], [e - 0.38, Z3 - 0.5]], 0, 0.36, { back: false })
      const p = pt(F, e, -0.3); statue(D, p[0], p[1], Z3 + 1.18, 1.75, S0 + g * 0.4, { pose: 'seat', side: g > 0 ? 1 : -1 }); if (hi) lump(D, p[0] + g * 0.3, p[1] - 0.1, Z3 + 1.5, 0.28, 0.28, 0.4)
    }
  }

  // ===== roof =====
  {
    const gz = CO[1] - 0.02, ez = CO[1] + 0.05, up: V3 = [0, 0, 1]
    cap(R, offsetLine(RING, -0.5, true), gz, true, [HALL])
    const o: XY[] = [[X0 + 0.7, Y0 + 0.7], [X1 - 0.7, Y0 + 0.7], [X1 - 0.7, Y1 - 0.7], [X0 + 0.7, Y1 - 0.7]], r: XY[] = [[-15.4, -19.8], [15.4, -19.8], [15.4, 20.1], [-15.4, 20.1]]
    const at = (p: XY, z: number): V3 => [p[0], p[1], z]
    const faces: V3[][] = []
    for (let i = 0; i < 4; i++) { const j = (i + 1) % 4; faces.push([at(o[i], ez), at(o[j], ez), at(r[j], RZ), at(r[i], RZ)]) }
    const h = HALL, iz = ez
    faces.push([at(r[0], RZ), at(r[1], RZ), at(h[2], iz), at(h[1], iz)], [at(r[1], RZ), at(r[2], RZ), at(h[4], iz), at(h[3], iz)], [at(r[2], RZ), at(r[3], RZ), at(h[5], iz), at(h[4], iz)], [at(r[3], RZ), at(r[0], RZ), at(h[0], iz), at(h[5], iz)], [at(r[1], RZ), at(h[3], iz), at(h[2], iz)], [at(r[0], RZ), at(h[1], iz), at(h[0], iz)])
    // the wings: low hipped roofs
    const wz = 21.75
    faces.push([[X0 + 0.7, 24.3, ez], [-21.2, 24.3, wz], [-21.2, 36.6, wz], [X0 + 0.7, YW - 0.7, ez]], [[XW - 0.7, 24.3, ez], [XW - 0.7, YW - 0.7, ez], [-21.2, 36.6, wz], [-21.2, 24.3, wz]], [[X0 + 0.7, YW - 0.7, ez], [-21.2, 36.6, wz], [XW - 0.7, YW - 0.7, ez]])
    faces.push([[X1 - 0.7, 24.4, ez], [X1 - 0.7, 40.6, ez], [20.7, 38.0, wz], [20.7, 24.4, wz]], [[XE + 0.7, 24.4, ez], [20.7, 24.4, wz], [20.7, 38.0, wz], [XE + 0.7, 38.9, ez]], [[X1 - 0.7, 40.6, ez], [XE + 0.7, 38.9, ez], [20.7, 38.0, wz]])
    for (const q of faces) {
      poly(R, q, up); if (!hi) continue
      // standing seams, run down the slope
      const k = q.findIndex((p: V3, i: number) => Math.abs(p[2] - q[(i + 1) % q.length][2]) < 0.01 && (q.length === 3 || Math.hypot(p[0] - q[(i + 1) % q.length][0], p[1] - q[(i + 1) % q.length][1]) > 5)); if (k < 0 || q.length < 4) continue
      const a = q[k], b = q[(k + 1) % q.length], l = Math.hypot(b[0] - a[0], b[1] - a[1]), t: XY = [(b[0] - a[0]) / l, (b[1] - a[1]) / l], loc = q.map((p: V3): [number, V3] => [(p[0] - a[0]) * t[0] + (p[1] - a[1]) * t[1], p])
      const u0 = Math.min(...loc.map((v: [number, V3]) => v[0])), u1 = Math.max(...loc.map((v: [number, V3]) => v[0])), n = Math.round((u1 - u0) / 2.6)
      for (let i = 1; i < n; i++) { const u = u0 + ((u1 - u0) * i) / n, hit: V3[] = []; loc.forEach(([s, p]: [number, V3], j: number) => { const [s2, p2] = loc[(j + 1) % loc.length]; if ((s - u) * (s2 - u) < 0) { const f = (u - s) / (s2 - s); hit.push([p[0] + (p2[0] - p[0]) * f, p[1] + (p2[1] - p[1]) * f, p[2] + (p2[2] - p[2]) * f + 0.03]) } }); if (hit.length === 2) limb(R, hit[0], hit[1], 0.075, 0.075, 3) }
    }
    if (hi) for (let i = 0; i < 4; i++) limb(R, at(r[i], RZ + 0.03), at(r[(i + 1) % 4], RZ + 0.03), 0.14, 0.14, 3)
    // the court: walls with paired windows above the glazed hall
    h.forEach((a: XY, i: number) => {
      const F = face(h[(i + 1) % h.length], a), n = Math.floor(F.L / 4.2), cs = Array.from({ length: n }, (_: unknown, k: number) => ((k + 0.5) * F.L) / n)
      fpoly(P, F, rectShape(F.L / 2, F.L, 15.4, ez)); for (const s of cs) for (const q of [-0.62, 0.62]) fpoly(G, F, rectShape(s + q, 0.95, 17.5, 19.6), 0.08)
      run(R, [pt(F, 0, 0), pt(F, F.L, 0)], [[0, ez - 0.35], [0.22, ez - 0.2], [0.22, ez + 0.1], [-0.1, ez + 0.13], [-0.12, ez - 0.2]])
    })
    const e = 16.3, m0: V3 = [0.2, -7.0, 17.35], m1: V3 = [0.2, 12.8, 17.35], w = (p: XY): V3 => [p[0], p[1], e]
    // the hall's glass roof stays dark at night, so it is not in the windows' material
    poly(D, [w(h[3]), w(h[4]), m1, m0], up); poly(D, [w(h[5]), w(h[0]), m0, m1], up); poly(D, [w(h[1]), w(h[2]), m0], up); poly(D, [w(h[2]), w(h[3]), m0], up); poly(D, [w(h[0]), w(h[1]), m0], up)
    if (hi) { limb(R, m0, m1, 0.12, 0.12, 4); for (let i = 0; i <= 12; i++) { const y = -7.0 + (19.7 * i) / 12; limb(R, [-5.8, y, e + 0.05], [0.2, y, 17.38], 0.06, 0.06, 3); limb(R, [6.2, y, e + 0.05], [0.2, y, 17.38], 0.06, 0.06, 3) } }
  }
  return { P, S, D, R, G, B }
}

/** Night: a weak wash on the front and the stair. */
const flood = (k: number) => (p: V3, n: V3) => (n[2] < 0.75 && (p[1] < Y0 - 1.3 || (p[1] < Y0 + 1.5 && n[1] < -0.6)) ? k : 0)
if (import.meta.main) {
  for (const detail of [false, true]) {
    const m = build(detail)
    writeModel(`models/dresden-johanneum${detail ? '.detail' : ''}.glb`, 'dresden-johanneum', [
      { part: m.P, material: { ...finish('plaster', 0xe6dac0), floodlight: flood(0.6) } },
      { part: m.S, material: { ...finish('sandstone', 0xbfae8e), floodlight: flood(0.6) } },
      { part: m.D, material: finish('sandstone-black', 0x6f665a) },
      { part: m.R, material: finish('zinc-roof', 0xb4b5af) },
      { part: m.G, material: PALETTE.window },
      { part: m.B, material: finish('oak-door', 0x7d5637) },
    ])
  }
}
