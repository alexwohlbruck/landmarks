/**
 * St. Maria Lyskirchen, the smallest of the twelve Romanesque churches of
 * Köln, about 1220, on the bank of the Rhine: a short galleried basilica with
 * one finished tower in the north-east under a folded helm, the stump of its
 * twin in the south, a round apse and Gothic windows. Tower, aisles and choir
 * are painted pink and grey, the west front is bare tuff. The sexton's house
 * with the sacristy is built against the apse and belongs to the same model.
 *
 * Frame: x along the nave to the apse (east), y north, z up, in metres;
 * y = 0 of the model is 44.2 m above sea level, the lowest ground at the walls
 * (along the bank). The street in the west lies 0.4 to 0.9 m higher, the court
 * in the north 1.0 to 1.2 m. Walls run down to 0; no lift.
 *
 * Measured
 * - Outline, buttresses, sexton's house and sacristy: OpenStreetMap. The north
 *   wall of the tower stands 0.6 m further out than drawn there: orthophoto,
 *   surface model and photos agree on it.
 * - Roofs, from the surface model of Geobasis NRW: nave ridge 19.8, apse eave
 *   15.4, aisles 11.9 to 12.4, stump 12.2 to 18.35, house 6.1 to 8.85,
 *   sacristy 3.5 to 5.9, tip of the helm about 30.5.
 * - Heights of windows, strings, gables and portal: read from three photos whose
 *   camera was solved from known points (fit within 0.15 to 0.25 m).
 *
 * Estimated from photos
 * - Depth of recesses and mouldings, ball, iron cross and cock above the helm
 *   (31.6 to 34.1), roof lights, the colours.
 * - Tracery: number of lights and the shape of the heads follow the photos, the
 *   small figures in the heads of the lower windows are simplified.
 *
 * Invented or taken over
 * - West and south side of the tower above the roofs are seen only at a slant;
 *   they repeat the other two sides. The belfry openings have the same width on
 *   all four.
 * - Which corner stones are pale, and the pattern of basalt rubble at the foot
 *   of the house.
 * - No photo shows the court side of the sexton's house (left plain), the gap
 *   between it and the apse (closed by a dark block below the eaves), the feet
 *   of tower and apse there, or the south wall behind the trees below 3 m.
 *
 * Left out: the parsonage in the north, the garden wall beside the house, the
 * wall and gate of the court, the iron anchors, lettering and flood marks at the
 * portal. No open photo shows the church at night, so nothing is lit but windows.
 *
 * Photos used (Wikimedia Commons)
 * - José Luiz, CC BY-SA 4.0: Facade - St. Maria Lyskirchen (Köln) - Cologne -
 *   Germany 2017.jpg; Side view - St. Maria Lyskirchen (Köln) - Cologne -
 *   Germany 2017.jpg
 * - Johan Bakker, edited by MenkinAlRire, CC BY-SA 4.0: Kirche St. Maria in
 *   Lyskirchen 3-edit.jpg
 * - Willy Horsch (HOWI), CC BY 3.0: St-Maria-Lyskirchen-Südosten.jpg
 * - Rolf Heinrich, Köln, CC BY 3.0: St. Maria Lyskirchen 2013-08-10.JPG
 * - Raimond Spekking, CC BY-SA 4.0: Küsterhaus und Sakristei von St. Maria
 *   Lyskirchen, Am Leystapel 1, Köln-6511.jpg; St. Maria in Lyskirchen
 *   (8548-8556).jpg
 * - Yair-haklai, CC BY-SA 4.0: Exterior of St. Maria Lyskirchen (Köln).jpg
 * - Cmcmcm1, CC BY-SA 4.0: Köln, St. Maria Lyskirchen (Außenansicht) (1).jpg to
 *   (5).jpg
 * - Arabsalam, CC BY-SA 4.0: Lyskirchen Köln 184.jpg
 * - Zairon, CC BY-SA 3.0: Köln St. Maria in Lyskirchen Front.jpg
 * - MenkinAlRire, CC BY-SA 4.0: Köln, Sankt Maria Lyskirchen, Portal mit
 *   Hochwassermarken 1.jpg
 * - Triptychon, CC BY-SA 4.0: Grundriss St. Maria Lyskirchen.jpg (plan)
 */
import { Part, writeGlb, type V3 } from './mesh'
import { PALETTE, finish } from './palette'
import { closeUp, roomFor } from './close-backs'
import * as K from './cologne-gross-st-martin'
import type { Contour, Facet, XY } from './cologne-gross-st-martin'
import { backing } from './cologne-st-gereon'
import { band, box, hole, ring, strip, wall } from './cologne-st-caecilien'
import { gothic, lobes } from './cologne-st-severin'

const YC = -0.3, HN = 4.5, RIDGE = 19.8, SL = 0.93 // axis and half width of nave and choir, their roof
const AX = 11.2, AR = 4.35 // the apse
const T: XY[] = [[6.05, 2.85], [12.65, 2.85], [12.65, 8.1], [6.05, 8.1]], TC: XY = [9.35, 5.48], TZ = 18.62, TG = 5.6, TA = 30.7 // the tower: plan, middle, foot of the gables, their height, apex
const SX0 = 6.05, SX1 = 12.7, SY = -9.05, SR = 9.35 // the southern stump and the middle of its roof
const AE = 11.9 // eaves of the aisles

function build(hi: boolean) {
  const pink = new Part(), house = new Part(), tuff = new Part(), trim = new Part(), slate = new Part(), glass = new Part()
  const S = (n: number, low: number) => (hi ? n : low)
  const eaves = (z: number, o: number, h: number): [number, number][] => (hi ? [[0, z - h], [o * 0.4, z - h * 0.72], [o * 0.4, z - h * 0.45], [o, z - h * 0.18], [o, z], [0, z]] : [[0, z - h], [o, z - h * 0.2], [o, z], [0, z]])
  /** The aisle cornice: grey mouldings under a dark lip of lead. */
  const cornice = (pts: XY[]) => { const e = eaves(AE, 0.32, 0.62), k = e.length - 3; K.moulding(trim, pts, false, [...e.slice(0, k + 1), [0, e[k][1]]]); K.moulding(slate, pts, false, [[0, e[k][1]], ...e.slice(k)]) }
  const string = (z: number, o = 0.14): [number, number][] => (hi ? [[0, z - 0.14], [o, z - 0.05], [o, z + 0.05], [0, z + 0.14]] : [[0, z - 0.14], [o, z], [0, z + 0.14]])
  /** Interlacing tracery: the mullions run on as two arcs each, parallel to the sides of the arch. */
  const inter = (f: Facet, c: number, w: number, z0: number, zs: number, rise: number, d: number, n = 3) => {
    const h = w / 2, R = (h * h + rise * rise) / (2 * h), b = 0.09, step = w / n, at = (z: number) => h - R + Math.sqrt(R * R - (z - zs) ** 2) // half the width at z
    for (let i = 1; i < n; i++) {
      const s = c - h + i * step; K.bar(trim, f, [s + b / 2, z0], [s + b / 2, zs], b, d, d + 0.1)
      for (const e of [-1, 1]) { // the arc that leans towards e
        const from = s - (c + e * -h), end = zs + rise * Math.min(0.97, e > 0 ? 1 - (i - 0.35) / n * 0.5 : 1 - (n - i - 0.35) / n * 0.5)
        const p = (z: number): XY => [c - e * at(z) + from, z]; let a = p(zs)
        for (let k = 1; k <= 4; k++) { const z = zs + ((end - zs) * k) / 4, q = p(z); if (Math.abs(q[0] - c) > at(z) - 0.03) break; const l = Math.hypot(q[0] - a[0], q[1] - a[1]), n2 = [((q[1] - a[1]) / l) * b / 2, (-(q[0] - a[0]) / l) * b / 2]; K.bar(trim, f, [a[0] + n2[0], a[1] + n2[1]], [q[0] + n2[0], q[1] + n2[1]], b, d, d + 0.1); a = q }
      }
    }
  }
  /** A tall Gothic window of the aisles. */
  const tall = (f: Facet, c: number, z0: number, zs: number, o: { w?: number; rise?: number; d?: number; splay?: number; n?: number } = {}): Contour => {
    const w = o.w ?? 1.65, d = o.d ?? 0, q = gothic({ frame: trim, glass }, f, d, { c, w, z0, zs, rise: o.rise ?? 1.35, n: o.n ?? 3, seg: S(5, 3), splay: S(o.splay ?? 0.14, 0.1), depth: 0.3, trace: hi, bar: hi ? 0.1 : 0.16 })
    if (hi) { box(trim, f, c - w / 2 - 0.24, c + w / 2 + 0.24, z0 - 0.3, z0 - 0.17, d - 0.02, d + 0.12); for (let z = z0 + 0.95; z < zs - 0.9; z += 0.95) K.bar(trim, f, [c - w / 2 + 0.02, z], [c + w / 2 - 0.02, z], 0.05, d - 0.44, d - 0.36) }
    return q
  }
  /** A window of the upper row. */
  const upper = (f: Facet, c: number, w = 1.8, z0 = 9.05, zs = 9.85, rise = 1.2): Contour => {
    const g = S(5, 3), out = K.pointed(c, w + 0.2, z0 - 0.08, zs, rise * (1 + 0.2 / w), g), inn = K.pointed(c, w, z0, zs, rise, g)
    K.reveal(trim, f, out, 0, inn, -0.3); backing(glass, f, inn, [], -0.3); if (hi) { inter(f, c, w, z0, zs, rise, -0.3); box(trim, f, c - w / 2 - 0.2, c + w / 2 + 0.2, z0 - 0.23, z0 - 0.1, -0.02, 0.12) } else for (const e of [-1, 1]) K.bar(trim, f, [c + e * w / 6 + 0.06, z0], [c + e * w / 6 + 0.06, zs + rise * 0.55], 0.12, -0.3, -0.2, 'e')
    return out
  }
  /** Coupled lights with a column under a stepped arch, a parapet of two slabs below. `h` is the height of the whole arch. */
  const pair = (f: Facet, c: number, z0: number, w: number, h: number, d: number, slabs = false): Contour => {
    const zs = z0 + h - w / 2
    if (!hi) { // from afar: a dark arch behind one plate that is column and tympanum
      const o = K.arch(c, w, z0, zs, 3); K.reveal(trim, f, o, d, o, d - 0.25); K.fill(slate, f, o, d - 0.25); K.plate(trim, f, [[c - 0.08, z0], [c + 0.08, z0], [c + 0.08, zs + w * 0.12], [c + w * 0.43, zs + w * 0.12], ...o.slice(3, 5), [c - w * 0.43, zs + w * 0.12], [c - 0.08, zs + w * 0.12]], [], d - 0.1)
      if (slabs) box(slate, f, c - w * 0.52, c + w * 0.52, z0 - 0.74, z0 - 0.22, d, d + 0.08)
      return o
    }
    const q = K.biforium({ wall: trim, glass: slate, shaft: trim }, f, d, { c, w, z0, zs, lw: w * 0.4, lz: zs - w * 0.02, seg: S(8, 3), lseg: S(5, 2), step: 0.05, depth: 0.3, r: hi ? 0.07 : 0, sides: 6 })
    if (hi) {
      band(trim, f, K.arch(c, w + 0.26, z0, zs, 8), K.arch(c, w + 0.02, z0, zs, 8), d, d + 0.07)
      box(trim, f, c - w / 2 - 0.2, c + w / 2 + 0.2, z0 - 0.13, z0 - 0.005, d - 0.02, d + 0.12)
      for (const e of [-1, 1]) for (const z of [z0 + h * 0.16, z0 + h * 0.34]) box(trim, f, c + e * w * 0.242 - w * 0.2, c + e * w * 0.242 + w * 0.2, z, z + 0.05, d - 0.35, d - 0.27)
    }
    if (slabs) box(trim, f, c - w / 2 - 0.13, c + w / 2 + 0.13, z0 - 0.86, z0 - 0.12, d - 0.02, d + 0.06)
    if (slabs) for (const e of [-1, 1]) box(slate, f, c + e * w * 0.29 - w * 0.23, c + e * w * 0.29 + w * 0.23, z0 - 0.74, z0 - 0.22, d, d + 0.13)
    return q
  }
  /** A quoined corner: stones of two lengths standing a little out of facet `f` along its edge `s`, towards `e`. */
  const quoins = (f: Facet, s: number, e: number, z0: number, z1: number, d = 0) => {
    if (!hi) return box(trim, f, Math.min(s - e * 0.07, s + e * 0.57), Math.max(s - e * 0.07, s + e * 0.57), z0, z1, d - 0.02, d + 0.07)
    const n = Math.round((z1 - z0) / 0.36); for (let k = 0; k < n; k++) { const l = k % 2 ? 0.42 : 0.72, a = z0 + ((z1 - z0) * k) / n, b = z0 + ((z1 - z0) * (k + 1)) / n; box(hi && k % 5 === 2 ? tuff : trim, f, Math.min(s - e * 0.07, s + e * l), Math.max(s - e * 0.07, s + e * l), a, b, d - 0.02, d + 0.07) }
  }
  /** A roof with four hips over a rectangle; closed below. The ridge runs from y `r0` to `r1` at x `xr`. */
  const hip = (x0: number, x1: number, y0: number, y1: number, z: number, xr: number, r0: number, r1: number, zr: number, t = 0.16) => {
    const q: V3[] = [[x0, y0, z], [x1, y0, z], [x1, y1, z], [x0, y1, z]], lo = q.map(([x, y]): V3 => [x, y, z - t]), a: V3 = [xr, r0, zr], b: V3 = [xr, r1, zr]
    slate.loft([lo, q]); K.quad(slate, lo[3], lo[2], lo[1], lo[0]); K.tri(slate, q[0], q[1], a); K.quad(slate, q[1], q[2], b, a); K.tri(slate, q[2], q[3], b); K.quad(slate, q[3], q[0], a, b)
  }

  // ---- the west front: one slanting plane, the lower storey standing 20 cm out
  const F = wall(-13.75, 9.7, -11.95, -9.3), W = F.w, C = 9.7, LO = 0.2, ZL = 8.1
  {
    const g0 = C - 4.55, g1 = C + 4.55, top: Contour = [[0, ZL], [W, ZL], [W, AE - 0.1], [g1, AE - 0.1], [g1, 17.1], [g1 - 0.85, 17.1], [g1 - 0.85, 20.2 - 3.7 * 0.97], [C, 20.2], [g0 + 0.85, 20.2 - 3.7 * 0.97], [g0 + 0.85, 17.1], [g0, 17.1], [g0, AE - 0.1], [0, AE - 0.1]]
    const H: Contour[] = [], eye = (c: number, z: number, r: number, d: number, n: number, depth = 0.3) => { // a round window with a foiled frame
      const o = K.roundel(c, z, r, S(24, 8)); K.reveal(trim, F, o, d, o, d - depth)
      const i = lobes(c, z, r * 0.42, r * (n > 3 ? 0.36 : 0.42), n, S(5, 2)); K.plate(tuff, F, o, [hole(tuff, glass, F, i, d - depth, 0.22)], d - depth)
      if (hi) { const u = K.roundel(c, z, r * 0.46, 18), v = K.roundel(c, z, r * 0.36, 18); K.plate(trim, F, u, [v], d - depth - 0.1); K.reveal(trim, F, u, d - depth - 0.22, u, d - depth - 0.1); K.reveal(trim, F, v, d - depth - 0.1, v, d - depth - 0.22) } // the round pane in the middle
      if (hi) { const a = K.roundel(c, z, r + 0.17, 24), b = K.roundel(c, z, r + 0.01, 24); K.plate(trim, F, a, [b], d + 0.07); K.reveal(trim, F, a, d, a, d + 0.07); K.reveal(trim, F, b, d + 0.07, b, d) }
      return o
    }
    H.push(eye(3.1, 10.1, 1.08, 0, 4), eye(15.9, 10.1, 1.08, 0, 4))
    { // the great round window, walled up inside its lobed frame
      const o = K.roundel(C, 13.15, 1.9, S(32, 12)), i = lobes(C, 13.15, 1.18, 0.49, 8, S(5, 2)); K.reveal(trim, F, o, 0, o, -0.3); K.plate(trim, F, o, [i], -0.3); K.reveal(trim, F, i, -0.3, i, -0.5); K.plate(tuff, F, i, [], -0.5)
      if (hi) { const a = K.roundel(C, 13.15, 2.1, 32), b = K.roundel(C, 13.15, 1.91, 32); K.plate(trim, F, a, [b], 0.07); K.reveal(trim, F, a, 0, a, 0.07); K.reveal(trim, F, b, 0.07, b, 0) }
      H.push(o)
    }
    { // the three arches of the gable
      const z0 = 16.35, zc = 17.45, a = (c: number, r: number, zs: number) => Array.from({ length: S(8, 4) + 1 }, (_, i): XY => { const t = (Math.PI * i) / S(8, 4); return [c + r * Math.cos(t), zs + r * Math.sin(t)] })
      const c: Contour = [[C - 1.55, z0], [C + 1.55, z0], ...a(C + 1.18, 0.37, zc), [C + 0.66, zc], ...a(C, 0.66, 18.35), [C - 0.66, zc], ...a(C - 1.18, 0.37, zc)]
      const eyeO = K.roundel(C, 18.35, 0.4, S(14, 8)), small = K.arch(C, 0.62, z0 + 0.08, 17.2, S(8, 4)); K.reveal(tuff, F, c, 0, c, -0.36); K.plate(tuff, F, c, [hole(trim, glass, F, eyeO, -0.36, 0.2), hole(tuff, slate, F, small, -0.36, 0.2)], -0.36)
      for (const e of [-1, 1]) { const [x, y] = F.at(C + e * 0.735, 0, -0.17); K.column(trim, x, y, z0 + 0.02, zc, 0.09, S(8, 5), 0, true) }
      box(trim, F, C - 1.7, C + 1.7, z0 - 0.2, z0 - 0.07, -0.02, 0.1); H.push(c)
    }
    K.plate(tuff, F, top, H)
    const B: Facet = { w: W, round: false, at: (s, z, d) => F.at(W - s, z, -1 - d), l: () => 0, r: () => W, n: () => [1, 0, 0] }, hd: Contour = [[g0, 11.5], [g1, 11.5], ...top.slice(4, 11)]
    K.plate(tuff, B, hd.map(([s, z]): XY => [W - s, z]).reverse()); K.reveal(tuff, F, hd, -1, hd, 0)
    // copings: the caps of the shoulders and the rakes between them
    const rk = (d0: number, d1: number) => { const z = (s: number) => 20.2 - Math.abs(s - C) * 0.97, c: Contour = [[C - 3.72, z(C - 3.7)], [C, 20.2], [C + 3.72, z(C + 3.7)], [C + 3.72, z(C + 3.7) + 0.22], [C, 20.44], [C - 3.72, z(C - 3.7) + 0.22]].map(([s, h]): XY => [s, h - 0.04]); for (const q of [[0, 1, 4, 5], [1, 2, 3, 4]]) { const m = q.map((i) => c[i]); K.fill(trim, F, m, d1); K.fill(trim, B, m.map(([s, h]): XY => [W - s, h]).reverse(), -1 - d0) } K.reveal(trim, F, c, d0, c, d1) }
    rk(-1.12, 0.12)
    for (const s of [g0, g1 - 0.85]) { box(trim, F, s - 0.1, s + 0.95, 17.06, 17.28, -1.12, 0.14); K.fill(trim, B, K.rect(W - s - 0.95, W - s + 0.1, 17.06, 17.28), 0.12) }
    { const [x, y] = F.at(C, 0, -0.5); K.block(trim, x - 0.3, x + 0.3, y - 0.3, y + 0.3, 20.1, 20.75); K.finialCross(trim, x, y, 20.7, 1.5, 0.95, 0.24, 'y') }
    for (const [s, e] of [[g0, 1], [g1, -1]] as const) quoins(F, s, e, AE + 0.05, 16.2)
    { const side = (s: number, m: number) => { const a = F.at(s, 0, m > 0 ? -1 : 0), b = F.at(s, 0, m > 0 ? 0 : -1), f = wall(a[0], a[1], b[0], b[1]); for (let k = 0, z = AE + 0.5, n = S(10, 1); k < n; k++) { const h = (16.2 - z) / n, l = !hi ? 0.72 : k % 2 ? 0.55 : 0.9; box(trim, f, m > 0 ? 1 - l : 0.1, m > 0 ? 0.9 : l, z + k * h, z + (k + 1) * h, -0.02, 0.07) } }; if (hi) { side(g0, -1); side(g1, 1) } }
    quoins(F, 0, 1, ZL + 0.15, AE - 0.72); quoins(F, W, -1, ZL + 0.15, AE - 0.72)

    // the lower storey
    const L: Contour[] = []
    { // the portal in its wide recess
      const zs = 4.95, r = 2.75, o = K.arch(C, 2 * r, 0, zs, S(20, 7)), d = -0.3, a = (q: number) => K.arch(C, 2 * q, 0, zs, S(20, 7))
      K.reveal(trim, F, o, LO, o, d, false)
      const side = [-1, 1].map((e) => { const q = K.arch(C + e * 2.32, 0.52, 3.35, 4.65, S(6, 3)); K.reveal(trim, F, q, d, q, d - 0.25); backing(glass, F, q, [], d - 0.25); return q })
      { const i = a(1.5), c: Contour = [o[0], i[0], ...i.slice(2).reverse(), i[1], o[1], ...o.slice(2)]; K.plate(tuff, F, c, side, d) }
      K.plate(trim, F, strip(a(1.97), a(1.5)), [], -0.02); { const q = a(1.97); K.reveal(trim, F, q, d, q, -0.02, false) }
      const D1 = -0.72, D2 = -0.95; K.reveal(trim, F, a(1.5), -0.02, a(1.5), D1, false); K.plate(trim, F, strip(a(1.5), a(1.12)), [], D1); K.reveal(trim, F, a(1.12), D1, a(1.12), D2, false)
      const door = K.rect(C - 0.82, C + 0.82, 1.42, 4.32), back: Contour = [[C - 1.12, 0], [C + 1.12, 0], ...a(1.12).slice(2)]
      const foils = hi ? [10, 36.7, 63.3, 90, 116.7, 143.3, 170].map((g) => { const t = (g * Math.PI) / 180, q = K.roundel(C + 0.78 * Math.cos(t), zs + 0.2 + 0.7 * Math.sin(t), 0.155, 10); K.sink(tuff, F, q, D2, 0.09); return q }) : []
      K.plate(tuff, F, back, [hole(trim, slate, F, door, D2, 0.22), ...foils], D2)
      if (hi) { // panelled leaves
        box(slate, F, C - 0.07, C + 0.07, 1.42, 4.32, D2 - 0.22, D2 - 0.1); for (const z of [2.62, 3.12]) box(slate, F, C - 0.82, C + 0.82, z, z + 0.08, D2 - 0.22, D2 - 0.12)
        for (const e of [-1, 1]) for (const x of [0.28, 0.6]) for (const [z, h] of [[1.55, 0.42], [2.1, 0.42], [3.32, 0.8]]) box(slate, F, C + e * x - 0.12, C + e * x + 0.12, z, z + h, D2 - 0.22, D2 - 0.15)
      }
      { const g: Contour = [[C - 1.1, 4.4], [C + 1.1, 4.4], [C + 1.1, 5.0], [C, 5.34], [C - 1.1, 5.0]]; K.fill(trim, F, g, D2 + 0.12); K.reveal(trim, F, g, D2, g, D2 + 0.12); for (const e of [-1, 1]) { const p: XY = [C - 1.1, 4.98], q: XY = [C, 5.32]; if (e < 0) K.bar(slate, F, p, [q[0] + 0.03, q[1]], 0.13, D2, D2 + 0.24); else K.bar(slate, F, [C - 0.03, 5.32], [C + 1.1, 4.98], 0.13, D2, D2 + 0.24) } }
      if (hi) { const m = K.roundel(C, 4.78, 0.27, 14); K.fill(trim, F, m, D2 + 0.18); K.reveal(trim, F, m, D2 + 0.12, m, D2 + 0.18) } // the medallion over the door
      for (const e of [-1, 1]) {
        const [x, y] = F.at(C + e * 1.31, 0, D1 + 0.24); K.column(slate, x, y, 1.72, 4.95, 0.115, S(10, 6), 0, false)
        const b = (r0: number, r1: number, z0: number, z1: number, d0: number, d1: number) => box(trim, F, Math.min(C + e * r0, C + e * r1), Math.max(C + e * r0, C + e * r1), z0, z1, d0, d1)
        b(1.42, 2.08, 0, 1.72, d, 0.12); b(1.05, 1.5, 0, 1.72, D2, D1 + 0.44); if (!hi) { b(1.02, 2.06, 4.6, 5.04, D2, 0.08); continue }
        b(1.05, 1.5, 4.32, 4.86, D1 - 0.01, D1 + 0.42); b(1.45, 2.06, 4.86, 5.04, d, 0.08); b(1.0, 1.52, 4.86, 5.04, D2, D1 + 0.48)
      }
      ring(trim, F, C, 5.0, 1.17, 1.43, D1, D1 + S(0.24, 0.2), S(20, 7)) // the carved roll
      for (const [k, h] of [1.42, 1.2, 0.98, 0.76].entries()) if (hi || k % 3 === 0) box(slate, F, C - 1.2 - (k > 1 ? 0.1 : 0), C + 1.2 + (k > 1 ? 0.1 : 0), 0.08, h, D2, D2 + 0.3 + k * 0.32)
      band(trim, F, K.arch(C, 6.0, 1.35, zs, S(20, 7)), K.arch(C, 5.52, 1.35, zs, S(20, 7)), LO, LO + 0.07)
      L.push([o[0], o[1], ...o.slice(2)])
    }
    { // the blind arch in the south, once the way under the church's corner
      const c = 15.35, zs = 5.0, o = K.arch(c, 4.7, 0, zs, S(18, 7)), d = -0.18
      const n = (hi ? [-1, 1] : []).map((e) => { const q = K.arch(c + e * 1.35, 0.6, 4.2, 5.2, S(6, 3)); K.sink(tuff, F, q, d, 0.22); if (hi) box(trim, F, c + e * 1.35 - 0.36, c + e * 1.35 + 0.36, 3.88, 4.12, d - 0.02, d + 0.08); return q })
      K.sink(trim, F, o, LO, LO - d, [eye(c, 6.05, 0.55, d, 4, 0.2), ...n], tuff); band(trim, F, K.arch(c, 5.26, 1.35, zs, S(18, 7)), K.arch(c, 4.72, 1.35, zs, S(18, 7)), LO, LO + 0.07)
      const door = K.rect(c + 1.25, c + 1.95, 0, 2.35); K.fill(tuff, F, door, d + 0.07); K.reveal(tuff, F, door, d, door, d + 0.07); box(trim, F, c + 1.02, c + 2.18, 2.35, 2.72, d, d + 0.12); box(trim, F, c + 1.02, c + 1.25, 0, 2.35, d, d + 0.12)
      box(slate, F, c - 2.34, c + 1.0, 0.06, 1.3, d, d + 0.14)
      L.push(o)
    }
    L.push(eye(3.1, 5.95, 0.42, LO, 4, 0.2), eye(4.35, 4.05, 0.78, LO, 3, 0.3))
    { const o = L[0], q = L[1]; K.plate(tuff, F, [[0, 0], o[0], ...o.slice(2).reverse(), o[1], q[0], ...q.slice(2).reverse(), q[1], [W, 0], [W, ZL], [0, ZL]], L.slice(2), LO) }
    quoins(F, 0, 1, 1.35, ZL - 0.2, LO); quoins(F, W, -1, 1.35, ZL - 0.2, LO);
    // the ends of the lower storey, its ledge and the basalt foot
    for (const [s, e] of [[0, 1], [W, -1]] as const) { const q = [F.at(s, 0, 0), F.at(s, 0, LO), F.at(s, ZL, LO), F.at(s, ZL, 0)]; if (e < 0) K.quad(trim, q[1], q[0], q[3], q[2]); else K.quad(trim, q[0], q[1], q[2], q[3]) }
    { const y0 = ZL, pr: XY[] = [[LO, y0 - 0.22], [LO + 0.16, y0 - 0.06], [LO + 0.16, y0 + 0.02], [0, y0 + 0.2]]; const at = (s: number, p: XY) => F.at(s, p[1], p[0]); for (let i = 0; i < 3; i++) K.quad(trim, at(-0.12, pr[i]), at(W + 0.12, pr[i]), at(W + 0.12, pr[i + 1]), at(-0.12, pr[i + 1])); const e = [...pr, [0, y0 - 0.22] as XY]; for (let i = 1; i < 4; i++) { K.tri(trim, at(-0.12, e[0]), at(-0.12, e[i + 1]), at(-0.12, e[i])); K.tri(trim, at(W + 0.12, e[0]), at(W + 0.12, e[i]), at(W + 0.12, e[i + 1])) } }
    for (const [a, b] of [[-0.1, 7.02], [12.38, 13.07], [17.62, W + 0.1]]) { box(slate, F, a, b, 0.06, 1.33, LO - 0.3, LO + 0.13) }
    // the cornice over both aisles
    for (const [a, b] of [[-0.3, g0], [g1, W + 0.3]]) { const pr = eaves(AE, 0.32, 0.62), at = (s: number, p: [number, number]) => F.at(s, p[1], p[0]); for (let i = 0; i < pr.length - 1; i++) K.quad(i >= pr.length - 3 ? slate : trim, at(a, pr[i]), at(b, pr[i]), at(b, pr[i + 1]), at(a, pr[i + 1])); for (let i = 1; i < pr.length - 1; i++) { K.tri(trim, at(a, pr[0]), at(a, pr[i + 1]), at(a, pr[i])); K.tri(trim, at(b, pr[0]), at(b, pr[i]), at(b, pr[i + 1])) } }
  }

  // ---- the south side
  const XS = -11.95, sy = (x: number) => -9.3 + (0.25 * (x - XS)) / 24.65
  const Sf = wall(XS, -9.3, SX0, sy(SX0)), Nf = wall(5.85, 9.55, -13.75, 9.7)
  {
    const f = Sf, H: Contour[] = []
    for (const s of [3.75, 9.5, 15.55]) H.push(tall(f, s, 3.35, 6.45), upper(f, s))
    K.plate(pink, f, K.rect(0, f.w, 0, AE), H)
    const but = (a: number, b: number, d: number, z: number) => { box(trim, f, a, b, 0, z, -0.05, d); const m = (s: number): V3[] => [f.at(s, z - 0.06, d + 0.12), f.at(s, z + 0.06, d + 0.12), f.at(s, z + 0.62, -0.05), f.at(s, z + 0.5, -0.05)], p = m(a - 0.08), q = m(b + 0.08); for (let i = 0; i < 3; i++) { const j = i; K.quad(slate, p[j], q[j], q[j + 1], p[j + 1]) } K.quad(slate, q[0], p[0], p[3], q[3]); K.quad(slate, p[0], p[1], p[2], p[3]); K.quad(slate, q[3], q[2], q[1], q[0]) }
    but(0.55, 2.45, 0.62, 6.85); but(5.3, 7.95, 0.62, 6.85); but(11.0, 13.6, 0.62, 6.85)
    // the stone pier of the corner with the stump of a broken arch
    { box(trim, f, -0.05, 0.56, 0, 7.0, -0.05, 0.42); const z = 7.0, q = (s: number): V3[] => [f.at(s, z, 0.5), f.at(s, z + 0.1, 0.5), f.at(s, z + 0.62, -0.05)], a = q(-0.1), b = q(0.6); K.quad(slate, a[0], b[0], b[1], a[1]); K.quad(slate, a[1], b[1], b[2], a[2]); K.tri(slate, a[0], a[1], a[2]); K.tri(slate, b[0], b[2], b[1]); K.quad(slate, b[0], a[0], f.at(-0.1, z, -0.05), f.at(0.6, z, -0.05))
      if (hi) for (let k = 0; k < 4; k++) box(trim, f, 0.1, 0.56, 4.55 + k * 0.28, 4.85 + k * 0.28, 0.4, 0.52 + k * 0.09) }
    for (const [a, b] of [[1.3, 1.95], [6.35, 6.98], [12.05, 12.65]]) box(trim, f, a, b, S(6.9, 7), AE - 0.5, -0.02, 0.12)
    box(trim, f, f.w - 0.75, f.w + 0.02, 0, AE - 0.5, -0.02, 0.32)
    for (const [a, b] of [[2.45, 5.3], [7.95, 11.0], [13.6, f.w - 0.75]]) box(slate, f, a - 0.05, b + 0.05, 0.06, 1.3, -0.02, 0.1)
    quoins(f, 0, 1, 7.75, AE - 0.7)
    if (hi) for (const s of [5.0, 17.05]) box(trim, f, s - 0.06, s + 0.06, 1.3, AE - 0.3, 0, 0.16)
  }
  { // ---- the north side
    const f = Nf, H: Contour[] = [], X = (x: number) => 5.85 - x
    for (const x of [3.15, -2.65, -7.95]) {
      const s = X(x), a = K.arch(s, 2.75, 3.0, 6.35, S(14, 6)); H.push(hi ? K.sink(pink, f, a, 0, 0.12, [tall(f, s, 3.45, 5.95, { d: -0.12, rise: 1.25 })]) : tall(f, s, 3.45, 5.95, { rise: 1.25 }), upper(f, s))
    }
    K.plate(pink, f, K.rect(0, f.w, 0, AE), H)
    for (const x of [0.05, -5.5, -10.2]) { // buttresses with a gablet and a finial
      const c = X(x), h = 0.48; box(trim, f, c - h - 0.08, c + h + 0.08, 0, 4.4, -0.05, 1.05); box(trim, f, c - h, c + h, 4.4, 7.2, -0.05, 0.92); if (hi) box(trim, f, c - h - 0.12, c + h + 0.12, 4.36, 4.5, -0.02, 1.12); box(slate, f, c - h - 0.14, c + h + 0.14, 0, 1.55, -0.02, 1.12)
      const g = (d: number): V3[] => [f.at(c - h, 7.2, d), f.at(c + h, 7.2, d), f.at(c, 7.95, d)], o = g(0.92); K.tri(trim, o[0], o[1], o[2])
      const r = (e: number): [XY, XY] => [[c + e * (h + 0.14), 7.02], [c, 8.05]]; for (const e of [-1, 1]) { const [a, b] = r(e); if (e < 0) K.bar(slate, f, a, b, 0.14, -0.05, 1.02); else K.bar(slate, f, b, a, 0.14, -0.05, 1.02) }
      if (hi) { const [x1, y1] = f.at(c, 0, 0.86); K.block(slate, x1 - 0.07, x1 + 0.07, y1 - 0.07, y1 + 0.07, 8.0, 8.42); K.block(slate, x1 - 0.14, x1 + 0.14, y1 - 0.14, y1 + 0.14, 8.38, 8.62) }
      box(trim, f, c - 0.34, c + 0.34, 7.6, AE - 0.5, -0.02, 0.12)
    }
    box(trim, f, -0.07, 0.6, 0, AE - 0.5, -0.02, 0.12); box(slate, f, -0.16, f.w + 0.05, 0, 1.45, -0.02, 0.2)
    if (hi) for (const s of [0.75, f.w - 0.75]) box(trim, f, s - 0.06, s + 0.06, 1.45, AE - 0.3, 0, 0.16)
    quoins(f, f.w, -1, 1.45, AE - 0.7)
    // the everyday door beside the front, under a small canopy
    K.block(trim, -11.0, -10.6, 9.5, 11.05, 0, 3.2); { const d = wall(-11.0, 11.05, -11.0, 9.5); box(slate, d, 0.28, 1.32, 0, 2.95, -0.02, 0.1) } K.block(slate, -12.6, -10.55, 9.6, 11.3, 3.2, 3.4); K.block(slate, -12.3, -11.0, 9.6, 11.0, 0, 1.25)
  }
  cornice([[-11.75, -9.3], [SX0 + 0.07, sy(SX0)]]); cornice([[5.85, 9.55], [-13.6, 9.7]])
  { // the flat roofs of the aisles; the northern one ends in a low wall beside the tower
    const s = (x: number, y: number, z: number): V3 => [x, y, z], t = 0.14, zi = 12.42, zo = AE + 0.02
    K.roofSlab(trim, [s(-12.02, -9.47, zo), s(SX0 + 0.1, sy(SX0) - 0.18, zo), s(SX0 + 0.1, YC - HN + 0.05, zi), s(-12.45, YC - HN + 0.05, zi)], t)
    K.roofSlab(trim, [s(-13.1, YC + HN - 0.05, zi), s(6.1, YC + HN - 0.05, zi), s(6.1, 9.73, zo), s(-13.8, 9.88, zo)], t)
    K.fill(trim, F, [[0, 11.5], [C - 4.57, 11.5], [C - 4.57, zi - 0.06], [0, zo - 0.06]], -0.12); K.fill(trim, F, [[C + 4.57, 11.5], [W, 11.5], [W, zo - 0.06], [C + 4.57, zi - 0.06]], -0.12) // under their western edge
    for (const [a, b] of [[0.02, C - 4.57], [C + 4.57, W - 0.02]]) box(trim, F, a, b, AE - 0.1, AE + 0.04, -0.3, 0) // top of the front wall
    const e = wall(5.85, 7.9, 5.85, 9.55); K.plain(pink, e, 0, 11.6); box(trim, e, -0.1, 1.86, AE - 0.62, AE + 0.12, -0.25, 0.3)
  }

  // ---- nave and choir
  {
    const y0 = YC - HN, y1 = YC + HN, EZ = 15.6, n = wall(AX, y1, -13.0, y1), s = wall(-12.1, y0, AX, y0), H: Contour[] = []
    for (const x of [3.5, -2.1, -8.6]) { const c = AX - x, a = K.arch(c, 3.1, 12.2, 13.5, S(14, 6)), w = K.pointed(c, 1.6, 12.6, 13.7, 1.15, S(5, 3)); K.reveal(trim, n, w, hi ? -0.1 : 0, w, -0.35); backing(glass, n, w, [], -0.35); if (hi) inter(n, c, 1.6, 12.6, 13.7, 1.15, -0.35); H.push(hi ? K.sink(pink, n, a, 0, 0.1, [w]) : w) }
    K.plate(pink, n, K.rect(0, n.w, 11.8, EZ), H); K.plate(pink, s, K.rect(0, s.w, 11.8, EZ), hi ? [-8.35, -2.4].map((x) => K.sink(pink, s, K.arch(x + 12.1, 3.0, 11.9, 12.0, 16), 0, 0.09)) : [])
    const o = HN + 0.36, zu = RIDGE - 0.18; K.gableRoof(slate, -12.35, AX, YC - o, YC + o, zu - SL * o, zu, 'x', 0.18)
    for (const [y, m] of [[y0, -1], [y1, 1]]) K.moulding(trim, m < 0 ? [[-12.1, y], [AX - 0.1, y]] : [[AX - 0.1, y], [-13.0, y]], false, [[0, EZ - 0.35], [0.2, EZ - 0.2], [0.2, EZ], [0, EZ]])
    // roof lights
    const dorm = (x: number, m: number, dy: number) => { const y = YC + m * dy, z = RIDGE - SL * dy, w = 0.42, a = y + m * 0.0, b = YC + m * (dy - 1.0), f = m > 0 ? wall(x + w, a, x - w, a) : wall(x - w, a, x + w, a); K.block(slate, x - w, x + w, Math.min(a, b), Math.max(a, b), z - 0.3, z + 0.5); box(trim, f, 0.14, 2 * w - 0.14, z + 0.06, z + 0.42, -0.01, 0.07); const u = 0.62, v0 = Math.min(a + m * 0.22, YC + m * (dy - 1.5)), v1 = Math.max(a + m * 0.22, YC + m * (dy - 1.5)); K.gableRoof(slate, x - u, x + u, v0, v1, z + 0.38, z + 0.9, 'y', 0.1) }
    dorm(-6.4, -1, 3.0); dorm(-1.1, 1, 3.0); if (hi) dorm(4.1, -1, 3.0)
    for (const m of [-1, 1]) K.block(trim, AX - 0.5, AX + 0.45, m < 0 ? y0 - 0.12 : y1 - 0.6, m < 0 ? y0 + 0.6 : y1 - 0.1, 0, 15.45) // the pier at the start of the apse
    // the apse
    const A = [-90, -74, -38, -13, 13, 38, 74, 90], cuts = [1, S(4, 2), S(3, 1), S(3, 2), S(3, 1), S(4, 2), 1]
    const pts = A.slice(1).flatMap((b, i) => Array.from({ length: cuts[i] }, (_, k) => A[i] + ((b - A[i]) * k) / cuts[i])).concat(90), rim = (r: number): XY[] => pts.map((a) => [AX + r * Math.cos((a * Math.PI) / 180), YC + r * Math.sin((a * Math.PI) / 180)])
    for (let i = 0; i < 7; i++) {
      const f = K.curve(AX, YC, AR, A[i], A[i + 1], cuts[i]), c = f.w / 2
      const w = i === 3 ? [tall(f, c, 7.6, 12.4, { w: 1.1, rise: 1.2, splay: 0.22, n: 2 })] : i === 1 || i === 5 ? [tall(f, c, 7.6, 12.35, { w: 2.0, rise: 1.4, splay: 0.2 })] : []
      K.plate(pink, f, K.whole(f, 0, 15.1), w)
    }
    K.moulding(trim, rim(AR), false, eaves(15.32, 0.36, 0.5), true); if (hi) K.moulding(pink, rim(AR), false, [[0, 14.42], [0.07, 14.47], [0.07, 14.55], [0, 14.58]], true)
    { const e = rim(AR + 0.52).map(([x, y]): V3 => [x, y, RIDGE - SL * (AR + 0.52)]), lo = e.map(([x, y, z]): V3 => [x, y, z - 0.14]), n1 = e.length - 1; for (let i = 0; i < n1; i++) { K.quad(slate, lo[i], lo[i + 1], e[i + 1], e[i]); K.tri(slate, lo[0], lo[i + 1], lo[i]) } K.coneRoof(slate, e, [AX, YC, RIDGE], { round: true }) }
  }

  // ---- the tower
  {
    const Z1 = 8.85, Z2 = 12.65, ZF = 17.95, FC = K.walls(T, true) // south, east, north, west
    /** A trefoil-headed blind niche. */
    const niche = (f: Facet, c: number): Contour => {
      const n = S(5, 2), arcp = (x: number, z: number, r: number, a0: number, a1: number): XY[] => Array.from({ length: n + 1 }, (_, i) => { const t = ((a0 + ((a1 - a0) * i) / n) * Math.PI) / 180; return [x + r * Math.cos(t), z + r * Math.sin(t)] })
      const q = (k: number): Contour => { const w = 0.6 + k; return [[c - w, 13.85], [c + w, 13.85], ...arcp(c + 0.3, 14.72, 0.3 + k, 0, 85), ...arcp(c, 15.16, 0.31 + k, -10, 190), ...arcp(c - 0.3, 14.72, 0.3 + k, 95, 180)] }
      const o = q(0); K.sink(pink, f, o, -0.12, 0.2, [], pink, trim); if (hi) { const u = q(0.11), v = q(0.012); K.plate(trim, f, strip(u, v), [], -0.05); K.reveal(trim, f, strip(u, v), -0.12, strip(u, v), -0.05); box(trim, f, c - 0.85, c + 0.85, 13.7, 13.84, -0.14, 0.0) }
      return o
    }
    FC.forEach((f, i) => {
      const wide = i % 2 === 0, m = wide ? 0.68 : 0.92, c = f.w / 2, H: Contour[] = [], D = -0.12
      // the belfry storey: two lights under the frieze, and the blind niche
      for (const e of [-1, 1]) { const q = K.arch(c + e * 0.35, 0.54, 16.05, 17.1, S(6, 4)); K.reveal(trim, f, q, D, q, D - 0.32); backing(slate, f, q, [], D - 0.32); if (hi) for (const z of [16.25, 16.5, 16.75, 17.0]) K.bar(trim, f, [c + e * 0.35 - 0.29, z], [c + e * 0.35 + 0.29, z], 0.06, D - 0.32, D - 0.22); H.push(q) }
      if (hi) { const [x, y] = f.at(c, 0, D + 0.03); K.column(trim, x, y, 16.05, 17.12, 0.07, 6, 0, false); box(trim, f, c - 0.8, c + 0.8, 15.83, 15.97, D - 0.02, D + 0.12) }
      if (i && hi) H.push(niche(f, c))
      const fld = K.friezeField(m, f.w - m, i === 0 ? 15.8 : Z2 + 0.12, ZF, wide ? S(6, 5) : S(5, 4), { seg: S(5, 2), corbel: hi ? 0.35 : 0, leg: 0.2 })
      const z0 = i === 0 ? 15.4 : i === 3 ? 11.9 : 0, holes = [K.sink(trim, f, fld, 0, 0.12, H, pink, trim)]
      if (i === 1 || i === 2) { // the storey of the gallery
        const g = (i === 1 ? [1.82, 3.68] : [1.75]).map((s) => pair(f, s, 10.5, 1.22, 1.68, D, true)); if (i === 1 || i === 2) holes.push(K.sink(trim, f, K.rect(m, f.w - m, Z1 + 0.14, Z2 - 0.16), 0, 0.12, g, pink, trim))
        if (hi) holes.push(K.sink(trim, f, K.rect(m, f.w - m, 1.6, Z1 - 0.18), 0, 0.12, [], pink, trim))
      }
      K.plate(trim, f, K.whole(f, z0, 18.1), holes)
    })
    K.moulding(trim, T, true, string(Z2), false, (i) => i > 0); K.moulding(trim, T, true, string(Z1), false, (i) => i === 1 || i === 2)
    if (hi) for (const i of [1, 2]) { const f = FC[i], m = i === 1 ? 0.92 : 0.68, n = i === 1 ? 16 : 24, w = (f.w - 2 * m) / n; for (const z of [Z1 - 0.2, Z2 - 0.2]) for (let k = 0; k < n; k++) { const a = m + k * w, t: Contour = [[a + 0.02, z], [a + w / 2, z - 0.12], [a + w - 0.02, z]]; K.fill(slate, f, t, -0.05); K.reveal(slate, f, t, -0.12, t, -0.05) } } // the painted sawtooth band
    K.moulding(trim, T, true, eaves(TZ, 0.26, 0.55))
    // four gables and the helm of four folded lozenges between them
    const ov = 0.2, tip: V3 = [TC[0], TC[1], TA]
    FC.forEach((f, i) => {
      const c = f.w / 2, H = (i % 2 ? [-0.72, 0.72] : [-0.84, 0.84]).map((e) => pair(f, c + e, 19.35, 1.02, 1.45, 0))
      if (i % 2) { const q = K.arch(c, 0.42, 21.35, 21.95, S(6, 3)); K.reveal(trim, f, q, 0, q, -0.3); backing(slate, f, q, [], -0.3); if (hi) box(trim, f, c - 0.34, c + 0.34, 21.22, 21.34, -0.02, 0.1); H.push(q) } else H.push(pair(f, c, 21.25, 0.92, 1.25, 0))
      K.plate(pink, f, [[0, TZ], [f.w, TZ], [c, TZ + TG]], H)
      const t = f.w / 2, k = Math.hypot(t, TG), th = 0.34 * (k / t), A: Contour = [[-0.02, TZ - 0.0], [c, TZ + TG], [f.w + 0.02, TZ], [f.w + 0.02 - 0.34 * (k / TG), TZ], [c, TZ + TG - th], [0.34 * (k / TG) - 0.02, TZ]] // the painted rake
      for (const q of [[0, 5, 4, 1], [1, 4, 3, 2]]) K.fill(trim, f, q.map((j) => A[j]), 0.09)
      K.quad(trim, f.at(...A[4], 0), f.at(...A[4], 0.09), f.at(...A[5], 0.09), f.at(...A[5], 0)); K.quad(trim, f.at(...A[4], 0.09), f.at(...A[4], 0), f.at(...A[3], 0), f.at(...A[3], 0.09))
      const g: V3 = f.at(c, TZ + TG + 0.1, ov), a: V3 = f.at(f.l(ov), TZ - 0.05, ov), b: V3 = f.at(f.r(ov), TZ - 0.05, ov)
      K.tri(slate, a, g, tip); K.tri(slate, g, b, tip)
      // a zinc strip along the edge, its underside on the wall
      const e = 0.2, dn = (v: V3): V3 => [v[0], v[1], v[2] - e], inn = (s: number, z: number): V3 => f.at(s, z, -0.02)
      K.quad(trim, dn(a), dn(g), g, a); K.quad(trim, dn(g), dn(b), b, g); K.quad(trim, dn(g), dn(a), inn(-0.02, TZ - 0.3), inn(c, TZ + TG - 0.16)); K.quad(trim, dn(b), dn(g), inn(c, TZ + TG - 0.16), inn(f.w + 0.02, TZ - 0.3))
    })
    // ball, wrought-iron cross and the cock
    K.ball(tuff, TC[0], TC[1], TA - 0.25, 31.6, 0.36, S(12, 8)); K.finialCross(slate, TC[0], TC[1], 31.8, 1.75, 0.1, S(0.08, 0.13), 'y')
    const v = wall(TC[0] + 0.03, TC[1] - 1, TC[0] + 0.03, TC[1] + 1), u = wall(TC[0] - 0.03, TC[1] + 1, TC[0] - 0.03, TC[1] - 1), both = (p: Part, c: Contour) => { K.plate(p, v, c.map(([s, z]): XY => [s + 1, z]), [], 0.02); K.plate(p, u, c.map(([s, z]): XY => [1 - s, z]).reverse(), [], 0.02); K.reveal(p, v, c.map(([s, z]): XY => [s + 1, z]), -0.08, c.map(([s, z]): XY => [s + 1, z]), 0.02) }
    if (hi) { const z = 32.55; for (const [a, b] of [[[-0.55, z - 0.04], [0.55, z - 0.04]], [[-0.32, z - 0.32], [0.32, z + 0.32]], [[-0.32, z + 0.32], [0.32, z - 0.32]]] as [XY, XY][]) { const l = Math.hypot(b[0] - a[0], b[1] - a[1]), n = [(-(b[1] - a[1]) / l) * 0.07, ((b[0] - a[0]) / l) * 0.07]; both(slate, [a, b, [b[0] + n[0], b[1] + n[1]], [a[0] + n[0], a[1] + n[1]]]) } for (const [y, h] of [[-0.55, 0], [0.55, 0]]) both(slate, K.roundel(y, z + h, 0.1, 6)) } else both(slate, [[-0.55, 32.48], [0.55, 32.48], [0.55, 32.62], [-0.55, 32.62]])
    both(tuff, [[-0.14, 33.5], [0.12, 33.5], [0.3, 33.68], [0.5, 33.72], [0.46, 34.02], [0.24, 33.92], [0.02, 33.84], [-0.14, 34.1], [-0.3, 34.12], [-0.4, 33.98], [-0.26, 33.9]])
  }
  { // the stair turret in the corner of tower and aisle
    const p: XY[] = [[8.45, 7.7], [8.45, 8.8], [7.65, 9.6], [5.8, 9.6]], Z = 10.05
    K.walls(p).forEach((f, i) => K.plate(pink, f, K.whole(f, 0, Z), i === 1 ? [3.2, 6.6].map((z) => hole(trim, slate, f, K.rect(f.w / 2 - 0.09, f.w / 2 + 0.09, z, z + 1.1), 0, 0.25)) : [])); K.moulding(trim, p, false, eaves(Z, 0.2, 0.3)); K.moulding(slate, p, false, [[0.1, 0], [0.1, 1.4], [0, 1.5]])
    const O = K.walls(p), e = [O[0].at(0, Z, 0.34), ...[1, 2].map((i) => O[i].at(O[i].l(0.34), Z, 0.34)), O[2].at(O[2].w, Z, 0.34)], lo = e.map(([x, y, z]): V3 => [x, y, z - 0.12]); for (let i = 0; i < 3; i++) K.quad(slate, lo[i], lo[i + 1], e[i + 1], e[i]); K.coneRoof(slate, e, [6.75, 8.0, 12.35]); K.tri(slate, e[3], [5.78, 8.0, 12.0], [6.75, 8.0, 12.35])
    { const v: XY[] = [[5.8, 8.0], ...lo.map(([x, y]): XY => [x, y])]; K.fill(slate, { w: 1, l: () => 0, r: () => 1, n: () => [0, 0, -1], at: (s: number, z: number) => [s, z, Z - 0.12] } as unknown as Facet, v.reverse(), 0) }
    if (hi) K.ball(trim, 6.75, 8.12, 12.0, 13.0, 0.1, 6)
  }

  // ---- the southern tower, left as a stump under a hipped roof
  {
    const SE = 12.15, s = wall(SX0, sy(SX0), SX1, SY), e = wall(SX1, SY, SX1, YC - HN + 0.2), w = wall(SX0, YC - HN, SX0, sy(SX0)), m = 0.62
    { const f = s, H: Contour[] = [], c = 3.15; const sq = K.rect(3.45, 4.35, 10.0, 11.05); H.push(hole(trim, slate, f, sq, -0.1, 0.4))
      if (hi) { const o = K.rect(3.27, 4.53, 9.82, 11.23), n = K.rect(3.44, 4.36, 9.99, 11.06); K.plate(trim, f, o, [n], -0.03); K.reveal(trim, f, o, -0.1, o, -0.03); box(trim, f, 3.15, 4.65, 9.68, 9.83, -0.12, 0.05); for (const x of [3.7, 3.9, 4.1]) K.bar(trim, f, [x + 0.03, 10], [x + 0.03, 11.05], 0.05, -0.5, -0.4) }
      const a = K.arch(c, 3.0, 3.6, 6.35, S(14, 6)), lowf = K.sink(trim, f, K.rect(m + 0.3, f.w - m, 1.5, 8.85), 0, 0.1, [hi ? K.sink(pink, f, a, -0.1, 0.14, [tall(f, c, 4.0, 6.3, { d: -0.24, rise: 1.25 })]) : tall(f, c, 4.0, 6.3, { d: -0.1, rise: 1.25 })], pink, trim)
      K.plate(trim, f, K.rect(0, f.w, 0, SE - 0.1), [lowf, K.sink(trim, f, K.rect(m + 0.3, f.w - m, 9.12, SE - 0.35), 0, 0.1, H, pink, trim)]) }
    { const f = e, g = [1.42, 3.05].map((x) => pair(f, x, 10.15, 1.15, 1.45, -0.1, true)); K.plate(trim, f, K.rect(0, f.w, 0, SE - 0.1), [K.sink(trim, f, K.rect(m, f.w - 0.35, 9.12, SE - 0.25), 0, 0.1, g, pink, trim), K.sink(trim, f, K.friezeField(m, f.w - 0.35, 6.4, 8.72, 5, { seg: S(5, 2), corbel: hi ? 0.4 : 0 }), 0, 0.1, [], pink, trim)]) }
    K.plain(pink, w, 11.7, SE); K.plain(pink, wall(SX1, YC - HN + 0.2, AX, YC - HN + 0.2), 0, SE); K.moulding(trim, [[SX0, sy(SX0)], [SX1, SY], [SX1, YC - HN + 0.1]], false, string(8.98)); if (hi) for (const [f, a, b] of [[s, m + 0.3, s.w - m], [e, m, e.w - 0.35]] as const) for (const z of f === s ? [8.78, SE - 0.36] : [SE - 0.28]) { const n = Math.round((b - a) / 0.22), q = (b - a) / n; for (let k = 0; k < n; k++) { const t: Contour = [[a + k * q + 0.02, z], [a + (k + 0.5) * q, z - 0.12], [a + (k + 1) * q - 0.02, z]]; K.fill(slate, f, t, -0.03); K.reveal(slate, f, t, -0.1, t, -0.03) } }
    // roof: hips to three sides, its ridge runs into the roof of the choir
    const x0 = SX0 - 0.35, x1 = SX1 + 0.4, y0 = SY - 0.45, z = SE + 0.02, yr = -5.35, zr = 18.35, yi = YC - (RIDGE - zr) / SL + 0.1, yb = YC - HN, a: V3 = [x0, y0, z], b: V3 = [x1, y0, z], p: V3 = [SR, yr, zr], q: V3 = [SR, yi, zr], t = 0.16
    const c: V3 = [x1, yb, z], d: V3 = [x0, yb, z]; K.tri(slate, a, b, p); for (const [u, v, k] of [[b, c, 1], [d, a, -1]] as const) { const m1: V3 = [SR, yb, zr]; if (k > 0) { K.quad(slate, u, v, m1, p); K.tri(slate, v, q, m1) } else { K.quad(slate, u, v, p, m1); K.tri(slate, u, m1, q) } }
    K.tri(slate, c, d, q) // closes it towards the choir
    { const lo = [a, b, c, d].map(([x, y]): V3 => [x, y, z - t]), hiQ = [a, b, c, d]; for (const i of [0, 1, 3]) { const j = (i + 1) % 4; K.quad(slate, lo[i], lo[j], hiQ[j], hiQ[i]) } K.quad(slate, lo[3], lo[2], lo[1], lo[0]) }
    K.block(slate, 6.35, 7.3, -5.3, -4.3, 14.2, 16.75) // a slated box between stump and nave
  }

  // ---- the sexton's house and the sacristy along the bank
  {
    const x0 = 13.3, x1 = 18.5, y0 = -8.8, y1 = 12.75, Z = 6.1, f = wall(x1, y0, x1, y1), H: Contour[] = []
    const win = (g: Facet, c: number, z0: number, z1: number, wd = 0.86, door = false) => {
      if (!hi) { const o = K.rect(c - wd / 2, c + wd / 2, z0, z1), q = K.rect(c - wd / 2 - 0.21, c + wd / 2 + 0.21, z0 - 0.2, z1 + 0.24); K.plate(trim, g, q, [o], 0.07); K.reveal(trim, g, q, 0, q, 0.07); K.reveal(trim, g, o, 0.07, o, -0.18); K.fill(door ? slate : glass, g, o, -0.18); return o }
      const o: Contour = [[c - wd / 2, z0], [c + wd / 2, z0], [c + wd / 2, z1], [c, z1 + (door ? 0 : 0.1)], [c - wd / 2, z1]]; const q = hole(trim, door ? slate : glass, g, o, 0, 0.22)
      const fr: Contour = [[c - wd / 2 - 0.21, z0 - 0.2], [c + wd / 2 + 0.21, z0 - 0.2], [c + wd / 2 + 0.21, z1 + 0.18], [c, z1 + (door ? 0.18 : 0.3)], [c - wd / 2 - 0.21, z1 + 0.18]], i: Contour = [[c - wd / 2 - 0.01, z0 - 0.01], [c + wd / 2 + 0.01, z0 - 0.01], [c + wd / 2 + 0.01, z1], [c, z1 + (door ? 0.01 : 0.11)], [c - wd / 2 - 0.01, z1]]
      K.plate(trim, g, fr, [i], 0.07); K.reveal(trim, g, fr, 0, fr, 0.07); K.reveal(trim, g, i, 0.07, i, 0)
      if (hi && !door) { K.bar(trim, g, [c + 0.04, z0], [c + 0.04, z1 + 0.03], 0.08, -0.22, -0.12); K.bar(trim, g, [c - wd / 2, z0 + (z1 - z0) * 0.62], [c + wd / 2, z0 + (z1 - z0) * 0.62], 0.06, -0.22, -0.13) } return q }
    const ys = [-7.2, -4.7, -2.15, 0.45, 3.05, 5.65, 8.25, 10.85]
    for (const y of ys) H.push(win(f, y - y0, 4.05, 5.45)); for (const y of [ys[0], ys[2], ys[4], ys[6], ys[7]]) H.push(win(f, y - y0, 1.2, 2.55)); H.push(win(f, ys[1] - y0, 0.24, 2.55, 0.95, true))
    K.plate(house, f, K.rect(0, f.w, 0, Z), H); K.plain(house, wall(x1, y1, x0, y1), 0, Z); K.plain(house, wall(x0, y1, x0, y0), 0, Z); K.plain(house, wall(x0, y0, x1, y0), 0, Z)
    K.block(slate, 12.5, 13.5, y0 + 0.3, 7.3, 0, 5.98) // the gap towards the church
    hip(x0 - 0.35, x1 + 0.4, y0 - 0.35, y1 + 0.4, Z + 0.08, 15.95, -5.6, 9.9, 8.85); box(trim, f, -0.22, f.w + 0.22, Z - 0.22, Z + 0.0, 0.0, 0.47)
    for (const y of [-1.0, 4.95]) { const z = 7.05, g = wall(17.45, y - 0.5, 17.45, y + 0.5), a = K.arch(0.5, 0.84, z - 0.2, z + 0.32, S(8, 4)), fr = K.arch(0.5, 1.0, z - 0.3, z + 0.32, S(8, 4)); K.plate(slate, g, fr, [hole(slate, glass, g, a, 0, 0.12)], 0); K.reveal(slate, g, fr, -1.2, fr, 0); band(slate, g, K.arch(0.5, 1.22, z + 0.2, z + 0.34, S(8, 4)), K.arch(0.5, 1.02, z + 0.2, z + 0.34, S(8, 4)), -0.3, 0.12) }
    // the old rubble of basalt in the foot of the wall
    { let r = 11; const rnd = () => (r = (r * 16807) % 2147483647) / 2147483647; const inDoor = (s: number) => Math.abs(s - (ys[1] - y0)) < 1.05; if (hi) for (const z of [0.06, 0.36, 0.64]) for (let s = 0.4 + rnd() * 0.3; s < f.w - 0.5;) { const w = 0.26 + rnd() * 0.3, h = 0.22, x = s + w / 2; s += w + 0.07 + (rnd() < 0.3 ? rnd() * 0.7 : 0); if (inDoor(x) || (z > 0.6 && rnd() < 0.55)) continue; const c: Contour = [[x - w / 2, z + 0.06], [x - w * 0.2, z], [x + w * 0.3, z + 0.02], [x + w / 2, z + h * 0.6], [x + w * 0.15, z + h], [x - w * 0.35, z + h * 0.9]]; K.fill(slate, f, c, 0.065); K.reveal(slate, f, c, 0, c, 0.065) } else for (const [a, b] of [[0.3, 3.0], [5.2, f.w - 0.3]]) box(slate, f, a, b, 0, 0.7, -0.02, 0.07) }
    if (hi) box(trim, f, 0.3, 0.42, 0, Z, 0, 0.12)
    // the low wing in the south
    const a0 = 12.95, a1 = 18.3, b0 = -15.1, Q = 3.45, g = wall(a1, b0, a1, y0 + 0.05); K.plate(house, g, K.rect(0, g.w, 0, Q), [win(g, 1.75, 1.15, 2.5, 0.8), win(g, 4.3, 1.15, 2.5, 0.8)]); K.plain(house, wall(a0, b0, a1, b0), 0, Q); K.plain(house, wall(a0, y0 + 0.05, a0, b0), 0, Q)
    K.moulding(trim, [[a0, y0], [a0, b0], [a1, b0], [a1, y0]], false, [[0.08, 0], [0.08, 0.95], [0, 1.02]], false, () => true); hip(a0 - 0.4, a1 + 0.4, b0 - 0.4, y0 + 0.2, Q + 0.08, 15.65, -11.9, y0 + 0.19, 5.9)
  }

  return [
    { part: pink, material: finish('painted-wall', 0xe5c3ae) },
    { part: house, material: finish('red-brick-paint', 0xdaa798) },
    { part: tuff, material: finish('tuff', 0xa99c85) },
    { part: trim, material: finish('grey-stone', 0xa39d90) },
    { part: slate, material: finish('slate-and-basalt', 0x5d6067) },
    { part: glass, material: PALETTE.window },
  ]
}

if (import.meta.main) {
  for (const [hi, file, maxTris, maxBytes] of [[false, 'cologne-st-maria-lyskirchen.glb', 6300, 243e3], [true, 'cologne-st-maria-lyskirchen.detail.glb', 38000, 1.5e6]] as const) {
    if (process.env.ONLY && (process.env.ONLY === 'detail') !== hi) continue
    const parts = build(hi).filter((p) => p.part.triangles), size = () => writeGlb('St. Maria Lyskirchen', parts), n = () => parts.reduce((a, p) => a + p.part.triangles, 0), t0 = n(), b0 = size().length
    if (!process.env.OPEN) closeUp(parts, roomFor(t0, maxTris, b0, maxBytes))
    const glb = size(); await Bun.write(new URL(`../models/${file}`, import.meta.url).pathname, glb)
    console.log(file, n(), 'triangles (', t0, 'before closing )', (glb.length / 1000).toFixed(0), 'kB', parts.map((p) => `${p.material.name} ${p.part.triangles}`).join(', '))
  }
}
