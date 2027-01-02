/**
 * St. Juergen, List, Sylt: procedural, CC0-1.0, no textures.
 * bun generators/sylt-st-juergen.ts   (writes the low and the detail GLB)
 *
 * Former garrison church of the List naval air base, consecrated on 27 October 1935: a brick hall under a
 * steep slate roof whose eaves flare out over a white coved cornice, a broad saddle-roofed tower across
 * the east end, two lean-tos stepping down the tower's south foot, and a gabled brick porch.
 *
 * Map frame: x east, y north, z up, metres, bearing 0 (the ridge runs within 0.2 degrees of east-west).
 * The code uses the survey's coordinates about 8.4306 55.0194; the last step moves them to the anchor,
 * the middle of the outline, 8.4306235 55.0193865, and takes DROP off the heights. The churchyard falls
 * 1.8 m from the porch to the tower door; the walls run down to y = 0 all round.
 *
 * Measured, (c) GeoBasis-DE/LVermGeo SH/CC BY 4.0, https://geodaten.schleswig-holstein.de: the outline
 * with the porch, lean-tos and tower (LoD2, from the cadastre), the ground (DGM1), roof plan (aerial).
 * From photos: one camera fit over the four exterior photos against that outline gives every height, roof
 * profile and opening to about 0.1 m. Nave ridge 12.3 m and tower ridge 15.9 m over their own ground. The
 * bDOM20 surface model reads 1.2 m and 0.8 m lower at the ridges and 1 m higher at the eaves; it smears
 * the dark slate, and the LoD2 heights agree with the photos, so it was not used.
 * Published: de.wikipedia.org "St. Juergen (List)" (date, garrison church, listed 1997), Wikidata Q18123781.
 *
 * Photos (evidence, https://commons.wikimedia.org/wiki/File:...), Siegfried von Brilon, CC BY-SA 3.0 DE:
 * - Denkmalgeschuetzte_Kirche_St._Juergen_List_(Sylt).Aussenansicht._fuer_WLM.JPG (south)
 * - Denkmalgeschuetzte_Kirche_St._Juergen_List_(Sylt)_Portalanischt.JPG (south-west)
 * - Denkmalgeschuetzte_Kirche_St._Juergen_List_(Sylt)._Rueckwand.JPG (west)
 * - Denkmalgeschuetzte_Kirche_St._Juergen_List_Blick_durch_die_Kirche_auf_den_Altarraum.JPG and
 *   ..._auf_die_Orgelempore.JPG (inside: windows of the north wall)
 * - List_Sylt_St._Juergen-Kirche@20160101_(2).JPG, Hajotthu, CC BY-SA 3.0 (south-east)
 * No look-only sources.
 *
 * Colours: medians of the sunlit brick and slate, lightened.
 * Doubts: no photo shows the outside of the north side. The inside photos show tall windows there like the
 * southern ones, drawn as their mirror image, and one short window high in the tower's north wall, whose
 * place and size are estimates. The tower's west gable shows only above the nave roof. The porch is drawn
 * 0.6 m deep to the door. Nothing is known to be floodlit.
 * Left out: lamps, bench, notice box, roof hooks, brick bond.
 */
import { Part, type V3 } from './mesh'
import { finish, PALETTE } from './palette'
import { bar } from './sylt-leuchtturm-kampen'
import { ears } from './sylt-quermarkenfeuer'
import { archBand, flat, outline, poly, rect, relief, wall, write, type Face, type Head, type Layer, type Opening, type UZ } from './sylt-st-severin'

const DROP = 0.2, CX = 1.5, CY = -1.5
/** Plan, survey coordinates. */
const W = -10.16, E = 8.83, S = -6, N = 3.3, MID = -1.35
const TW = { x0: 8.2, x1: 13.44, y0: -4.78, y1: 2.08 }
/** Roof profiles: distance from the ridge, height of the slate. */
const NAVE: UZ[] = [[0, 14.55], [3.3, 10.12], [3.9, 9.36], [4.5, 8.74], [5.1, 8.3]]
const TOWER: UZ[] = [[0, 16.42], [2.5, 13.0], [3.1, 12.2], [3.5, 11.77], [3.8, 11.5]]
/** Lean-tos: from the tower wall down to the eaves. */
const L1 = { x0: 8.4, x1: 11.36, top: 7.71, eave: 5.05 }, L2 = { x0: 11.36, x1: 13.36, top: 5.06, eave: 2.5 }, LY = -6.72, LE = -6.92

const on = (prof: UZ[], b: number) => {
  const d = Math.abs(b), i = Math.max(1, prof.findIndex((p) => p[0] >= d - 1e-9)), [p, q] = [prof[i - 1], prof[i]]
  return p[1] + ((q[1] - p[1]) * (d - p[0])) / (q[0] - p[0])
}
/** A profile in (y, z), counter-clockwise seen from the east, drawn out from x0 to x1. */
function prism(part: Part, x0: number, x1: number, ring: UZ[]) {
  let a = 0
  ring.forEach((p, i) => { const q = ring[(i + 1) % ring.length]; a += p[0] * q[1] - q[0] * p[1] })
  const r = a < 0 ? [...ring].reverse() : ring
  r.forEach((p, i) => { const q = r[(i + 1) % r.length]; part.quad([x1, p[0], p[1]], [x0, p[0], p[1]], [x0, q[0], q[1]], [x1, q[0], q[1]]) })
  ears(r, (p, q, s) => { part.tri([x1, p[0], p[1]], [x1, q[0], q[1]], [x1, s[0], s[1]]); part.tri([x0, s[0], s[1]], [x0, q[0], q[1]], [x0, p[0], p[1]]) })
}

function build(detail: boolean): Layer[] {
  const brick = new Part(), slate = new Part(), white = new Part(), zinc = new Part(), dark = new Part(), glass = new Part()
  const A = detail ? 10 : 6
  const all = (part: Part) => [{ part, to: () => 1e6 }]
  const box = (part: Part, x0: number, x1: number, y0: number, y1: number, z0: number, z1: number) => prism(part, x0, x1, [[y0, z0], [y1, z0], [y1, z1], [y0, z1]])

  /** A roof slab over a profile, both slopes; in the detail model the slates lie in courses. */
  const roof = (prof: UZ[], x0: number, x1: number, t: number) => {
    for (const s of [-1, 1]) {
      const Y = (b: number) => MID + s * b, up: V3 = [0, s * 0.8, 0.6]
      const cuts: UZ[] = []
      if (detail) {
        const slope = Math.hypot(prof[1][0], prof[1][1] - prof[0][1]), n = Math.round(slope / 0.42)
        for (let i = 0; i <= n; i++) cuts.push([(prof[1][0] * i) / n, prof[0][1] + ((prof[1][1] - prof[0][1]) * i) / n])
        cuts.push(...prof.slice(2))
      } else cuts.push(...prof)
      const lap = detail ? 0.05 : 0
      for (let i = 0; i < cuts.length - 1; i++) {
        const [a, za] = cuts[i], [b, zb] = cuts[i + 1], q = i === cuts.length - 2 ? 0 : lap
        poly(slate, [[x0, Y(a), za], [x1, Y(a), za], [x1, Y(b), zb + q], [x0, Y(b), zb + q]], up)
        if (q) poly(slate, [[x0, Y(b), zb + q], [x1, Y(b), zb + q], [x1, Y(b), zb], [x0, Y(b), zb]], [0, s, 0])
      }
      for (let i = 0; i < prof.length - 1; i++) poly(slate, [[x0, Y(prof[i][0]), prof[i][1] - t], [x1, Y(prof[i][0]), prof[i][1] - t], [x1, Y(prof[i + 1][0]), prof[i + 1][1] - t], [x0, Y(prof[i + 1][0]), prof[i + 1][1] - t]], [0, 0, -1])
      const e = prof[prof.length - 1]
      poly(slate, [[x0, Y(e[0]), e[1]], [x1, Y(e[0]), e[1]], [x1, Y(e[0]), e[1] - t], [x0, Y(e[0]), e[1] - t]], [0, s, 0])
    }
  }
  /** The verge: a strip along the profile, a little proud of the slates, from distance `from` on. */
  const verge = (part: Part, prof: UZ[], x0: number, x1: number, t: number, sides = [-1, 1], from = 0) => {
    for (const s of sides) {
      const p = prof.filter((q) => q[0] > from + 0.01), top: UZ[] = [[from, on(prof, from)], ...p], end = top[top.length - 1]
      if (part === zinc) top[top.length - 1] = [end[0] + 0.07, end[1] - 0.05]
      for (let i = 0; i < top.length - 1; i++) {
        const [a, b] = [top[i], top[i + 1]], o = 0.12
        prism(part, x0, x1, [[MID + s * a[0], a[1] + o], [MID + s * b[0], b[1] + o], [MID + s * b[0], b[1] - t], [MID + s * a[0], a[1] - t]])
      }
    }
  }
  /** An opening's outline; the flat arches rise by a tenth of their width. */
  const shape = (u: number, w: number, z0: number, z1: number, head: Head): UZ[] =>
    head !== 'segment' ? outline(u, w, z0, z1, head, A) : [[u - w / 2, z0], [u + w / 2, z0], ...Array.from({ length: A + 1 }, (_, k): UZ => { const t = 1 - (2 * k) / A; return [u + (w / 2) * t, z1 - 0.1 * w * t * t] })]
  /** A white casement in a wall: the opening, its frame and bars, the glass set back. */
  const win = (P: Face, u: number, w: number, z0: number, z1: number, head: Head, cols: number, rows: number, mid = false): Opening => {
    const f = w > 0.55 || !detail ? 0.075 : 0.055, d = 0.17, g = 0.06
    const o = shape(u, w, z0, z1, head), i = shape(u, w - 2 * f, z0 + f, z1 - f, head)
    // the wall is cut square; under a flat arch the corners are filled back in
    if (head === 'segment') for (let k = 2; k < o.length - 1; k++) {
      brick.quad(P(...o[k + 1]), P(...o[k]), P(o[k][0], z1), P(o[k + 1][0], z1)); brick.quad(P(...o[k]), P(...o[k + 1]), P(...o[k + 1], d), P(...o[k], d))
    }
    o.forEach((p, k) => {
      const j = (k + 1) % o.length
      if (Math.hypot(p[0] - o[j][0], p[1] - o[j][1]) < 1e-5) return
      white.quad(P(...p, g), P(...o[j], g), P(...i[j], g), P(...i[k], g)); white.quad(P(...i[k], g), P(...i[j], g), P(...i[j], d), P(...i[k], d))
    })
    const F: Face = (a, z, q = 0) => P(a, z, d + q), b = detail ? 0.02 : 0.03, spring = head === 'round' ? z1 - w / 2 : z1 - w * (head === 'segment' ? 0.1 : 0)
    for (let c = 1; c < cols; c++) { const x = u - w / 2 + (w * c) / cols, k = mid && c * 2 === cols ? 0.07 : b; relief(white, F, rect(x - k, x + k, z0 + f, (Math.abs(x - u) < 0.01 ? z1 : spring) - f - 0.01), 0.07) }
    for (let r = 1; r < rows; r++) { const z = z0 + ((spring + (z1 - spring) * 0.6 - z0) * r) / rows; relief(white, F, rect(u - w / 2 + f, u + w / 2 - f, z - b, z + b), 0.078) }
    if (detail) relief(brick, P, rect(u - w / 2 - 0.06, u + w / 2 + 0.06, z0 - 0.08, z0), 0.06)
    return { u, w, z0, z1, head: head === 'segment' ? 'flat' : head, n: A, fill: glass, depth: d, reveal: brick }
  }
  /** The flat arch of upright bricks over a window. */
  const lintel = (P: Face, u: number, w: number, z1: number) => {
    if (!detail) return
    const o = shape(u, w, z1 - 1, z1, 'segment').slice(2)
    for (let k = 0; k < o.length - 1; k++) relief(brick, P, [o[k], [o[k][0], o[k][1] + 0.26], [o[k + 1][0], o[k + 1][1] + 0.26], o[k + 1]], 0.045)
  }

  // ---- the hall
  const nS = flat(0, S, 1, 0), nN = flat(0, N, -1, 0), nW = flat(W, N, 0, -1), nE = flat(E, S, 0, 1), half = (N - S) / 2
  const T = 0.2, tall = [-2.03, 2.01, 6.05]
  const row = detail ? 6 : 4
  wall(nS, [W, E], () => 8.1, all(brick), tall.map((x) => win(nS, x, 0.72, 4.02, 7.13, 'segment', 2, row)))
  wall(nN, [-E, -W], () => 8.1, all(brick), tall.map((x) => win(nN, -x, 0.72, 4.02, 7.13, 'segment', 2, row)))
  for (const x of tall) { lintel(nS, x, 0.72, 7.13); lintel(nN, -x, 0.72, 7.13) }
  const brk = [3.3, 3.9, 4.5].flatMap((b) => [half - b, half + b])
  const peak = (u: number) => on(NAVE, u - half) - T * 0.5
  const three = [-1.33, -2.64, -3.95]
  wall(nW, [0, ...brk, half, 2 * half].sort((a, b) => a - b), peak, all(brick), [
    win(nW, N - 2.31, 0.5, 4.46, 5.38, 'round', 1, 1),
    ...three.map((y) => win(nW, N - y, 0.95, 3.71, 4.49, 'segment', detail ? 4 : 2, 2, true)),
  ])
  if (detail) archBand(brick, nW, N - 2.31, 5.13, 0.27, 0.5, 0.045, A)
  for (const y of three) lintel(nW, N - y, 0.95, 4.49)
  wall(nE, [0, ...brk, half, 2 * half].sort((a, b) => a - b), peak, all(brick))
  roof(NAVE, W - 0.03, E + 0.03, T)
  prism(slate, W - 0.02, TW.x0, [[MID - 0.16, 14.36], [MID + 0.16, 14.36], [MID, 14.66]])
  verge(slate, NAVE, W - 0.08, W + 0.14, T + 0.03)
  verge(zinc, NAVE, E - 0.1, E + 0.09, T + 0.03, [-1, 1], 3.45)
  // the white cornice: fillet, cove, crown, and the gutter on it
  for (const s of [-1, 1]) {
    const y0 = s < 0 ? S : N, Y = (d: number) => y0 + s * d
    const cove: UZ[] = detail ? [[0.1, 7.75], [0.14, 7.9], [0.24, 8.02], [0.36, 8.08]] : [[0.1, 7.75], [0.36, 8.08]]
    prism(white, W - 0.04, E + 0.04, ([[-0.1, 7.53], [0.1, 7.53], ...cove, [0.36, 8.17], [-0.1, 8.17]] as UZ[]).map(([d, z]): UZ => [Y(d), z]))
    prism(white, W - 0.06, E + 0.06, ([[0.34, 8.1], [0.42, 8.06], [0.54, 8.09], [0.58, 8.24], [0.34, 8.24]] as UZ[]).map(([d, z]): UZ => [Y(d), z]))
    if (detail) for (const x of [W + 0.45, 8.12]) {
      const yp = y0 + s * 0.09
      bar(white, [x, yp + s * 0.36, 8.08], [x, yp, 7.4], 0.05, 6); bar(white, [x, yp, 7.42], [x, yp, 0.05], 0.05, 6)
    }
  }

  // ---- the porch
  {
    const x = -5.85, P = flat(x, -6.7, 1, 0), w = 1.54, a = 1.02, sp = 4.3, rise = 0.58, sill = 2.36, zE = 4.72, zA = 6.72, k = (zA - zE) / 1.8, d = 0.62
    const arch: UZ[] = Array.from({ length: 2 * A + 1 }, (_, i) => { const t = (Math.PI * i) / (2 * A); return [a * Math.cos(t), sp + rise * Math.sin(t)] })
    const under = (u: number) => zA - k * Math.abs(u) - 0.08
    // the front in two halves about the arch
    for (const s of [-1, 1]) {
      const r = arch.filter((p) => p[0] * s >= -1e-9).sort((p, q) => (q[0] - p[0]) * s)
      const ring: UZ[] = [[s * a, 0], [s * w, 0], [s * w, under(w)], [0, under(0)], ...r.reverse().map((p): UZ => [Math.abs(p[0]) < 1e-9 ? 0 : p[0], p[1]])]
      ears(s > 0 ? ring : [...ring].reverse(), (p, q, t) => brick.tri(P(...p), P(...q), P(...t)))
      poly(brick, [P(s * w, 0), P(s * w, 0, 0.8), P(s * w, under(w), 0.8), P(s * w, under(w))], [s, 0, 0])
      poly(brick, [P(s * a, 0), P(s * a, 0, d), P(s * a, sp, d), P(s * a, sp)], [-s, 0, 0])
      // roof: slate slab, pale coping on the front
      const M = (b: number, up: number, q: number) => P(s * b, zA - k * b + up, q), n: V3 = [s * k, 0, 1]
      const slab = (part: Part, q0: number, q1: number, up: number, low: number, b1: number) => {
        const y = [q0, q1]
        poly(part, [M(0, up, y[0]), M(0, up, y[1]), M(b1, up, y[1]), M(b1, up, y[0])], n)
        poly(part, [M(0, low, y[0]), M(0, low, y[1]), M(b1, low, y[1]), M(b1, low, y[0])], [-n[0], 0, -1])
        poly(part, [M(b1, low, y[0]), M(b1, low, y[1]), M(b1, up, y[1]), M(b1, up, y[0])], [s, 0, 0])
        poly(part, [M(0, up, y[0]), M(b1, up, y[0]), M(b1, low, y[0]), M(0, low, y[0])], [0, -1, 0])
        poly(part, [M(0, up, y[1]), M(b1, up, y[1]), M(b1, low, y[1]), M(0, low, y[1])], [0, 1, 0])
      }
      slab(slate, 0.1, 0.75, 0, -0.16, 1.8); slab(zinc, -0.09, 0.12, 0.07, -0.23, 1.87)
    }
    for (let i = 0; i < 2 * A; i++) brick.quad(P(...arch[i]), P(...arch[i + 1]), P(...arch[i + 1], d), P(...arch[i], d))
    if (detail) for (let i = 0; i < 2 * A; i++) { const o = (p: UZ): UZ => [p[0] * 1.2, sp + (p[1] - sp) * 1.28]; relief(brick, P, [arch[i], o(arch[i]), o(arch[i + 1]), arch[i + 1]], 0.045) }
    const D: Face = (u, z, q = 0) => P(u, z, d + q)
    dark.cap(([[-a, sill], [a, sill], ...arch] as UZ[]).map((p) => D(...p)), true)
    relief(brick, D, rect(-a, a, 0, sill), d + 0.12, 0)
    // two leaves with their panels
    relief(dark, D, rect(-0.04, 0.04, sill, sp + rise - 0.03), 0.07)
    if (detail) for (const s of [-1, 1]) { relief(dark, D, rect(s * 0.52 - 0.32, s * 0.52 + 0.32, sill + 0.85, sp - 0.1), 0.05); relief(dark, D, rect(s * 0.52 - 0.32, s * 0.52 + 0.32, sill + 0.15, sill + 0.7), 0.05) }
    // the round window over the gable's tip
    const o = -6.0, c = 7.14
    relief(glass, nS, Array.from({ length: detail ? 16 : 10 }, (_, i): UZ => { const t = (2 * Math.PI * i) / (detail ? 16 : 10); return [o + 0.18 * Math.cos(t), c + 0.18 * Math.sin(t)] }), 0.065)
    archBand(white, nS, o, c, 0.17, 0.26, 0.13, detail ? 16 : 10, 0, 360)
    if (detail) { relief(white, nS, rect(o - 0.018, o + 0.018, c - 0.18, c + 0.18), 0.125, 0); relief(white, nS, rect(o - 0.18, o + 0.18, c - 0.018, c + 0.018), 0.12, 0) }
  }

  // ---- the tower
  const tS = flat(0, TW.y0, 1, 0), tN = flat(0, TW.y1, -1, 0), tE = flat(TW.x1, TW.y0, 0, 1), tW = flat(TW.x0, TW.y1, 0, -1), th = (TW.y1 - TW.y0) / 2
  const tp = (u: number) => on(TOWER, u - th) - T * 0.5, eave = on(TOWER, th) - T * 0.5
  const louvre = (P: Face, u: number): Opening => {
    const F: Face = (a, z, q = 0) => P(a, z, 0.3 + q)
    for (let i = 0; i < (detail ? 5 : 3); i++) { const z = 9.76 + (i * 0.68) / (detail ? 4 : 2); relief(zinc, F, rect(u - 0.29, u + 0.29, z, z + (detail ? 0.055 : 0.08)), 0.1) }
    if (detail) archBand(brick, P, u, 10.41, 0.31, 0.46, 0.045, A)
    relief(zinc, P, rect(u - 0.36, u + 0.36, 9.54, 9.61), 0.07)
    return { u, w: 0.61, z0: 9.68, z1: 10.71, head: 'round', n: A, fill: dark, depth: 0.3, reveal: brick }
  }
  wall(tS, [TW.x0, TW.x1], () => eave, all(brick), [9.89, 10.82, 11.74].map((x) => louvre(tS, x)))
  wall(tN, [-TW.x1, -TW.x0], () => eave, all(brick), [win(tN, -9.6, 0.72, 5.3, 7.1, 'segment', 2, detail ? 3 : 2)])
  const tb = [0, ...[2.5, 3.1].flatMap((b) => [th - b, th + b]), th, 2 * th].sort((a, b) => a - b)
  wall(tW, tb, tp, all(brick))
  // the bell in the east gable: a stepped round-headed niche
  const bu = -1.46 - TW.y0, none = new Part()
  wall(tE, tb, tp, all(brick), [{ u: bu, w: 1.16, z0: 11.6, z1: 13.17, head: 'round', n: A, fill: none, depth: 0.14, reveal: brick }])
  {
    const o = outline(bu, 1.16, 11.6, 13.17, 'round', A), i = outline(bu, 0.76, 11.6, 12.83, 'round', A), d = 0.6
    o.forEach((p, k) => {
      const j = (k + 1) % o.length
      if (k) { const q = [tE(...p, 0.14), tE(...o[j], 0.14), tE(...i[j], 0.14), tE(...i[k], 0.14)]; if (Math.hypot(p[0] - o[j][0], p[1] - o[j][1]) > 1e-5) brick.quad(q[0], q[1], q[2], q[3]) }
      if (Math.hypot(i[k][0] - i[j][0], i[k][1] - i[j][1]) > 1e-5) brick.quad(tE(...i[k], 0.14), tE(...i[j], 0.14), tE(...i[j], d), tE(...i[k], d))
    })
    dark.cap(i.map((p) => tE(...p, d)), true)
    if (detail) archBand(brick, tE, bu, 12.59, 0.8, 1.05, 0.045, 14)
    const n = detail ? 12 : 8, ring = (r: number, z: number): V3[] => Array.from({ length: n }, (_, q) => tE(bu + r * Math.cos((2 * Math.PI * q) / n), z, 0.32 - r * Math.sin((2 * Math.PI * q) / n)))
    const bell = [ring(0.25, 11.85), ring(0.24, 11.92), ring(0.16, 12.1), ring(0.13, 12.3), ring(0.06, 12.36)]
    zinc.loft(bell); zinc.cap(bell[0], false); zinc.cap(bell[4], true)
    prism(zinc, TW.x1 - 0.4, TW.x1 - 0.26, [[TW.y0 + bu - 0.3, 12.36], [TW.y0 + bu + 0.3, 12.36], [TW.y0 + bu + 0.25, 12.5], [TW.y0 + bu - 0.25, 12.5]])
  }
  roof(TOWER, TW.x0 - 0.05, TW.x1 + 0.05, T)
  prism(slate, TW.x0 - 0.04, TW.x1 + 0.04, [[MID - 0.16, 16.23], [MID + 0.16, 16.23], [MID, 16.53]])
  verge(slate, TOWER, TW.x1 - 0.14, TW.x1 + 0.1, T + 0.03); verge(slate, TOWER, TW.x0 - 0.1, TW.x0 + 0.14, T + 0.03)
  for (const s of [-1, 1]) {
    const Y = MID + s * 3.8
    prism(zinc, TW.x0 - 0.06, TW.x1 + 0.12, [[Y - s * 0.02, 11.36], [Y + s * 0.05, 11.32], [Y + s * 0.13, 11.36], [Y + s * 0.15, 11.48], [Y - s * 0.02, 11.48]])
  }
  // the zinc-clad vent on the ridge and the flashings where the tower breaks through the nave roof
  box(zinc, TW.x0 - 0.13, TW.x0 + 0.45, MID - 0.32, MID + 0.32, 15.7, 16.78)
  if (detail) box(zinc, TW.x0 + 0.04, TW.x0 + 0.28, MID - 0.12, MID + 0.12, 16.76, 16.93)
  for (const s of [-1, 1]) {
    const a = 1.5, b = 3.42
    poly(zinc, [[TW.x0 - 0.07, MID + s * a, on(NAVE, a) - 0.1], [TW.x0 - 0.07, MID + s * b, on(NAVE, b) - 0.1], [TW.x0 - 0.07, MID + s * b, on(NAVE, b) + 0.22], [TW.x0 - 0.07, MID + s * a, on(NAVE, a) + 0.22]], [-1, 0, 0])
    poly(zinc, [[TW.x0 - 0.07, MID + s * a, on(NAVE, a) + 0.22], [TW.x0 - 0.07, MID + s * b, on(NAVE, b) + 0.22], [TW.x0 + 0.02, MID + s * b, on(NAVE, b) + 0.22], [TW.x0 + 0.02, MID + s * a, on(NAVE, a) + 0.22]], [0, 0, 1])
    const y = MID + s * 3.62
    box(zinc, TW.x0 - 0.08, E + 0.12, y - 0.27, y + 0.27, 9.78, 10.06)
  }
  if (detail) bar(white, [TW.x0 + 0.22, TW.y0 - 0.1, 11.4], [TW.x0 + 0.22, TW.y0 - 0.1, 9.9], 0.05, 6)

  // ---- the two lean-tos, stairs to the loft and the door of the tower
  const east = (x: number): Face => flat(x, LY, 0, 1)
  for (const L of [L1, L2]) {
    const slope = (L.top - L.eave) / (TW.y0 - LE), z = (y: number) => L.top - slope * (TW.y0 - y), t = 0.18, first = L === L1, lw = TW.y0 - LY
    const front = flat(0, LY, 1, 0)
    wall(front, [L.x0, L.x1], () => z(LY) - t * 0.5, all(brick), first ? [win(front, 9.96, 0.82, 3.88, 4.77, 'segment', 2, 2, true)] : [win(front, 12.25, 0.46, 1.73, 2.42, 'flat', 2, 2)])
    if (first) lintel(front, 9.96, 0.82, 4.77)
    const doors: Opening[] = first ? [] : [{ u: 1.19, w: 0.92, z0: 0.5, z1: 2.54, head: 'segment', n: A, fill: dark, depth: 0.14, reveal: brick }]
    wall(east(L.x1), [0, lw], (u) => z(LY + u) - t * 0.5, all(brick), doors)
    if (!first && detail) {
      const D: Face = (u, q, k = 0) => east(L.x1)(u, q, 0.14 + k)
      for (const u of [1.02, 1.19, 1.36]) relief(dark, D, rect(u - 0.015, u + 0.015, 0.5, 2.36), 0.03)
      relief(zinc, D, rect(0.83, 0.88, 1.45, 1.65), 0.07); lintel(east(L.x1), 1.19, 0.92, 2.54)
    }
    if (first) wall(flat(L.x0, S + 0.05, 0, -1), [0, S + 0.05 - LY], (u) => z(S + 0.05 - u) - t * 0.5, all(brick))
    const X0 = first ? L.x0 - 0.02 : L.x0 - 0.05, X1 = L.x1 + 0.02, n = detail ? Math.round(3.4 / 0.42) : 1
    for (let i = 0; i < n; i++) {
      const a = TW.y0 + ((LE - TW.y0) * i) / n, b = TW.y0 + ((LE - TW.y0) * (i + 1)) / n, q = detail && i < n - 1 ? 0.05 : 0
      poly(slate, [[X0, a, z(a)], [X1, a, z(a)], [X1, b, z(b) + q], [X0, b, z(b) + q]], [0, -1, 1])
      if (q) poly(slate, [[X0, b, z(b) + q], [X1, b, z(b) + q], [X1, b, z(b)], [X0, b, z(b)]], [0, -1, 0])
    }
    poly(slate, [[X0, TW.y0, L.top - t], [X1, TW.y0, L.top - t], [X1, LE, L.eave - t], [X0, LE, L.eave - t]], [0, 1, -1])
    poly(slate, [[X0, LE, L.eave], [X1, LE, L.eave], [X1, LE, L.eave - t], [X0, LE, L.eave - t]], [0, -1, 0])
    // copings, gutter, the flashing at the tower
    const strip = (x0: number, x1: number, y0: number) => prism(zinc, x0, x1, [[y0, z(y0) + 0.12], [LE - 0.07, z(LE - 0.07) + 0.12], [LE - 0.07, z(LE - 0.07) - t - 0.07], [y0, z(y0) - t - 0.07]])
    strip(L.x1 - 0.12, L.x1 + 0.15, TW.y0 + 0.02)
    if (first) { strip(L.x0 - 0.08, L.x0 + 0.12, S - 0.02); box(zinc, L.x0 - 0.1, E + 0.02, S - 0.2, S + 0.02, z(S) - 0.1, z(S) + 0.22) }
    prism(zinc, X0, L.x1 + 0.15, [[TW.y0 + 0.02, L.top + 0.14], [TW.y0 - 0.16, L.top - 0.02], [TW.y0 - 0.16, L.top - 0.24], [TW.y0 + 0.02, L.top - 0.04]])
    prism(white, X0 - (first ? 0.13 : 0.06), L.x1 + 0.22, [[LE + 0.02, L.eave - 0.16], [LE - 0.06, L.eave - 0.19], [LE - 0.14, L.eave - 0.14], [LE - 0.15, L.eave - 0.03], [LE + 0.02, L.eave - 0.03]])
    if (detail) { const x = first ? L.x0 + 0.15 : L.x1 - 0.12; bar(white, [x, LY - 0.09, L.eave - 0.12], [x, LY - 0.09, 0.05], 0.05, 6) }
  }
  // the little zinc flue in the corner by the nave
  box(zinc, 8.98, 9.36, -5.62, -5.24, 6.3, 7.95)
  if (detail) { box(zinc, 8.9, 9.44, -5.7, -5.16, 7.93, 8.02); bar(dark, [9.17, -5.43, 8], [9.17, -5.43, 8.24], 0.09, 8) } else box(dark, 9.08, 9.26, -5.52, -5.34, 7.9, 8.2)

  for (const p of [brick, slate, white, zinc, dark, glass]) for (let i = 0; i < p.pos.length; i += 3) {
    p.pos[i] -= CX; p.pos[i + 2] += CY; p.pos[i + 1] = Math.max(0, p.pos[i + 1] - DROP)
  }
  return [
    { part: brick, material: finish('brick', 0xa5685b) }, { part: slate, material: finish('slate', 0x676c74) }, { part: white, material: finish('white-paint', 0xf4f3ef) },
    { part: zinc, material: finish('zinc', 0xb0b4b5) }, { part: dark, material: finish('dark-wood', 0x4b4c56) }, { part: glass, material: PALETTE.window },
  ]
}

if (import.meta.main) for (const detail of [false, true]) await write('sylt-st-juergen', 'St. Juergen, List', detail, build(detail), { anchor: [55.0193865, 8.4306235], bearing: 0, elevation: 0, height: 16.6 })
