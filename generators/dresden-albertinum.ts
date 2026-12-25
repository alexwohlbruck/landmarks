/**
 * Albertinum, Dresden (arsenal of 1559-1563, rebuilt as a museum by Carl Adolf Canzler, 1884-1887; courtyard roof
 * by Volker Staab, 2010): four wings round a court on a skewed plan, banded sandstone storeys over a rusticated
 * ground floor, tiled roofs, a centre block with a sculpture group on three sides, and the arcaded terrace front.
 *
 * Frame: x along the terrace front to the south-east, y to the north-east (Bruehl's Terrace), z up, metres;
 * bearing 47. z = 0 is 112.2 m a.s.l., the lowest map terrain under the outline less 0.3 m. The city sides stand on
 * 0.5 to 1.5, the terrace on 5.1 (west) falling to 2.6 (east); the walls run down to 0 on all sides.
 *
 * Measured: plan and breaks from OpenStreetMap way/23059208 and its parts; ridge, parapets, court roof, its slots
 * and the tops of the sculpture groups from DOM1; window axes counted and spaced on photos from all four sides.
 * Estimated: storey heights scaled from photos between the measured ground and parapet; depths of mouldings.
 * The court: the 2010 roof is a flat box over the old court, 2 to 7 m of slot open towards the two long wings.
 * Night: no photo was found. The windows glow, as STYLE.md has it for facade windows; the roof lights are drawn in the
 * bronze and zinc colours, so that they stay dark.
 * Left out: lettering, banners, meander friezes, drainpipes, roof railing posts of the maintenance walk.
 */
import { Part, type V3 } from './mesh'
import { PALETTE, finish } from './palette'
import { face, offsetLine, poly, writeModel, type Face, type XY } from './dresden-semperoper'
import { softKit } from './dresden-kunstakademie'

// Heights over z = 0 (112.2 m a.s.l.)
const PL = 3.1 // plinth
const G1 = 8.1 // ground floor
const F2 = 15.3 // first floor
const CO = { b: 19.0, t: 20.5 }, PA = 21.2 // main cornice and parapet
const RI = 28.1 // ridge and the flat behind it
const BOX = 28.6 // the court roof
const RC = { b: 21.4, t: 22.7 }, AT = 25.0 // centre blocks on the city sides: cornice, attic
const BANDS = [9.85, 11.05, 12.18, 13.35] // the dark rough courses of the first floor
const NC = { str: 13.0, sill: 15.4, b: 21.9, t: 23.3, att: 26.0 } // the terrace front's centre block

export function buildAlbertinum(detail: boolean, log = false) {
  /** S sandstone, D dark rough stone, R tiles, M roof metal, W windows, K bronze and the brown doors */
  const S = new Part(), D = new Part(), R = new Part(), M = new Part(), W = new Part(), K = new Part(), all = [S, D, R, M, W, K]
  const { fpoly, cap, prism, extrude, column: openColumn, hood, balustrade, lump, limb, fbox: plateBox, K: kit, run, brackets, archBand, statue, rectW, arch, sq, segm, roofQ, P2, line, outA, bandP, wings, bars } = softKit(detail, { D, R: M, W })
  /** Roof lights stay dark at night: zinc panes with dark bars on the tiles, dark panes with zinc bars on the flat. */
  const onTiles = softKit(detail, { D, R: K, W: M }).skylight, onFlat = softKit(detail, { D, R: M, W: K }).skylight
  /** Columns whose capitals can be seen from above. */
  const column: typeof openColumn = (part, x, y, r, z0, z1, o = {}) => openColumn(part, x, y, r, z0, z1, { ...o, closed: true })
  /** Boxes that stand free of a wall keep all their sides in the Low model too. */
  const fbox: typeof plateBox = (part, F, s0, s1, h0, h1, d0, d1, skip = '') => (!detail && d0 < -0.2 ? kit.fbox : plateBox)(part, F, s0, s1, h0, h1, d0, d1, skip)
  /** Low: the cornices have no lid, so what stands on one starts a little below its top. */
  const dn = detail ? 0 : 0.3
  let last = 0
  const mark = (n: string) => { const t = all.reduce((s: number, p: Part) => s + p.triangles, 0); if (log) console.log(`  ${n}: ${t - last}`); last = t }

  /** A palmette on a light scroll foot; its leaves lie in two depths. A plain block in Low. */
  const palmette = (F: Face, s: number, d: number, z: number, h: number, part: Part) => {
    if (!detail) { kit.fbox(part, F, s - h * 0.3, s + h * 0.3, z, z + h * 0.92, d - 0.35, d, 'b'); return }
    const w = h * 0.36, y = z + h * 0.26
    kit.fbox(S, F, s - w, s + w, z - 0.05, y, d - 0.36, d + 0.04, 'b')
    for (let i = 0; i < 7; i++) {
      const a = Math.PI * (0.06 + (0.88 * i) / 6), l = h * (0.42 + 0.32 * Math.sin(a) ** 2), u = [Math.cos(a), Math.sin(a)], v = [-u[1], u[0]], b = h * 0.115, o = i % 2 ? 0.07 : 0
      extrude(part, F, ([[0, -0.35], [0.72, -1], [0.93, -0.7], [1, 0], [0.93, 0.7], [0.72, 1], [0, 0.35]] as XY[]).map(([p, q]): XY => [s + u[0] * p * l + v[0] * q * b, y - 0.03 + u[1] * p * l + v[1] * q * b]), d - 0.3 + o, d - 0.07 + o)
    }
  }
  // ---- parts of a storey
  /** A street door cut through the plinth: the leaf stands just proud of it between jambs. Arched when `spring` is given. */
  const doorway = (F: Face, c: number, w: number, top: number, spring = 0, leaf: Part = K) => {
    const h = w / 2, z = spring || top
    extrude(leaf, F, spring ? arch(c, w, 0, spring).shape : [[c - h, 0], [c + h, 0], [c + h, top], [c - h, top]], 0, 0.42, { back: false })
    if (!detail) return
    for (const g of [-1, 1]) kit.fbox(D, F, c + g * (h + 0.2) - 0.22, c + g * (h + 0.2) + 0.22, 0, spring ? z : z + 0.12, 0, 0.6, 'kb')
    if (spring) kit.archBand(D, F, c, w, spring, 0.42, 0.6, { n: 7 }); else kit.fbox(S, F, c - h - 0.6, c + h + 0.6, top, top + 0.35, 0, 0.7, 'k')
    if (leaf !== K) return // boarded up, no panels
    fpoly(D, F, [[c - 0.05, 0.2], [c + 0.05, 0.2], [c + 0.05, z], [c - 0.05, z]], 0.5)
    for (const g of [-1, 1]) for (const [a, b] of [[1.7, 2.9], [3.1, z - 0.2]]) if (b - a > 0.5) fpoly(D, F, [[c + g * h * 0.52 - h * 0.3, a], [c + g * h * 0.52 + h * 0.3, a], [c + g * h * 0.52 + h * 0.3, b], [c + g * h * 0.52 - h * 0.3, b]], 0.5)
  }
  /** A pediment `w` wide standing on z, its field in dark stone so that the mouldings read. */
  const gable = (F: Face, c: number, w: number, z: number, rise: number, d: number) => {
    if (detail) hood(S, F, c, w, z, rise, d); else extrude(S, F, [[c - w / 2, z], [c + w / 2, z], [c, z + rise + 0.18]], 0, d, { back: false })
    const t = detail ? 0.3 : 0.2, k = 0.62; fpoly(D, F, [[c - (w / 2) * k, z + t], [c + (w / 2) * k, z + t], [c, z + t + rise * k]], d + 0.07)
  }
  /** The diamond grille of the ground floor and terrace windows, between z0 and z1. */
  const lattice = (F: Face, c: number, w: number, z0: number, z1: number, d: number) => {
    if (!detail) return
    const h = z1 - z0, e = 0.035
    for (const g of [-1, 1]) for (let k = 0.45; k < w + h; k += 0.8) { // lines u + v = k, mirrored
      const a: XY = [Math.min(k, w), Math.max(0, k - w)], b: XY = [Math.max(0, k - h), Math.min(k, h)], q = ([u, v]: XY, o: number): XY => [c + g * (u - w / 2 + o), z0 + v + o]
      if (Math.hypot(a[0] - b[0], a[1] - b[1]) > 0.3) fpoly(S, F, [q(a, -e), q(a, e), q(b, e), q(b, -e)], d)
    }
  }
  /** Ground floor window: grilled, segment-headed, with a fan of three stones. */
  const groundWin = (F: Face, c: number) => {
    if (!detail) { fpoly(W, F, segm(c, 2.2, 3.5, 6.4, 0.5).shape, 0.08); fpoly(S, F, [[c - 0.3, 6.35], [c + 0.3, 6.35], [c + 0.45, 7.7], [c - 0.45, 7.7]], 0.12); return }
    lattice(F, c, 2.15, 3.5, 5.95, -0.2)
    for (const g of [-1, 0, 1]) extrude(g ? D : S, F, [[c + g * 0.75 - 0.3, 6.42 - Math.abs(g) * 0.2], [c + g * 0.75 + 0.3, 6.42 - Math.abs(g) * 0.2], [c + g * 0.98 + 0.36, 7.75 - Math.abs(g) * 0.3], [c + g * 0.98 - 0.36, 7.75 - Math.abs(g) * 0.3]], 0, g ? 0.2 : 0.28, { back: false })
    fbox(S, F, c - 1.35, c + 1.35, 3.2, 3.5, 0, 0.18, 'k')
  }
  /** First floor window: moulded frame, entablature, pediment. */
  const firstWin = (F: Face, c: number, cols = false) => {
    if (!detail) { fpoly(S, F, [[c - 1.4, 8.2], [c + 1.4, 8.2], [c + 1.4, 12.8], [c - 1.4, 12.8]], 0.12); fpoly(W, F, [[c - 0.95, 8.7], [c + 0.95, 8.7], [c + 0.95, 12.1], [c - 0.95, 12.1]], 0.18); gable(F, c, 3.9, 12.75, 1.1, 0.6); return }
    bars(F, c, 1.9, 8.7, 12.1, 11.1)
    for (const g of [-1, 1]) if (cols) { const p = F.P(c + g * 1.32, 0, 0.42); column(S, p[0], p[1], 0.24, 8.55, 12.3, { n: 7, capH: 0.45 }); fbox(S, F, c + g * 1.32 - 0.32, c + g * 1.32 + 0.32, 8.1, 8.55, 0, 0.72, 'k'); fbox(S, F, c + g * 1.32 - 0.24, c + g * 1.32 + 0.24, 6.95, 7.9, 0, 0.55, 'k') } else fbox(S, F, c + g * 1.2 - 0.24, c + g * 1.2 + 0.24, 8.15, 12.3, 0, 0.24, 'kb')
    const e = cols ? 0.72 : 0.36
    fbox(S, F, c - 1.65, c + 1.65, 12.3, 12.75, 0, e, 'k'); gable(F, c, 3.9, 12.75, 1.15, e + 0.35); fbox(S, F, c - 1.0, c + 1.0, 8.35, 8.7, 0, 0.18, 'k')
  }
  /** Second floor: a pair of lights with a colonnette between broad pilasters. */
  const pairWin = (F: Face, c: number) => {
    if (!detail) { fpoly(W, F, [[c - 1.2, 15.8], [c + 1.2, 15.8], [c + 1.2, 18.1], [c - 1.2, 18.1]], 0.08); fpoly(S, F, [[c - 0.2, 15.8], [c + 0.2, 15.8], [c + 0.2, 18.1], [c - 0.2, 18.1]], 0.13); return }
    for (const g of [-1, 1]) { fbox(S, F, c + g * 1.62 - 0.3, c + g * 1.62 + 0.3, 15.45, 18.35, 0, 0.2, 'kb'); fbox(S, F, c + g * 1.62 - 0.36, c + g * 1.62 + 0.36, 18.1, 18.4, 0, 0.28, 'k'); fpoly(D, F, [[c + g * 0.72 - 0.47, 17.3], [c + g * 0.72 + 0.47, 17.3], [c + g * 0.72 + 0.47, 17.42], [c + g * 0.72 - 0.47, 17.42]], -0.24) }
    fbox(S, F, c - 0.2, c + 0.2, 15.7, 18.3, 0, 0.16, 'kb')
  }
  /** The dark courses between s0 and s1, interrupted at the openings; the Low model runs them through behind the frames. */
  const bands = (F: Face, s0: number, s1: number, cs: number[], half: number, d = 0) => {
    if (!detail) { for (const z of BANDS) { const a = s0 < 0.01 ? s0 - 0.06 : s0, b = s1 > F.L - 0.01 ? s1 + 0.06 : s1; fpoly(D, F, [[a, z], [b, z], [b, z + 0.52], [a, z + 0.52]], d + 0.06) } return } // round the corners
    const e = [s0, ...cs.flatMap((c: number) => [c - half, c + half]), s1]
    for (let i = 0; i < e.length; i += 2) { const w = e[i + 1] - e[i]; if (w < 0.25) continue; const n = Math.max(1, Math.round(w / 1.7)); for (const z of BANDS) for (let k = 0; k < n; k++) fbox(D, F, e[i] + (k * w) / n + (k ? 0.03 : 0), e[i] + ((k + 1) * w) / n - (k < n - 1 ? 0.03 : 0), z, z + 0.52, d, d + 0.13, 'k') }
  }
  /** Rough courses of the ground floor between s0 and s1, clear of the openings. */
  const rough = (F: Face, s0: number, s1: number, cs: number[], half: number, z0 = PL + 0.25, z1 = G1 - 0.4) => {
    if (!detail) return
    const e = [s0, ...cs.flatMap((c: number) => [c - half, c + half]), s1], m = Math.round((z1 - z0) / 0.9), h = (z1 - z0) / m
    for (let i = 0; i < e.length; i += 2) { const w = e[i + 1] - e[i]; if (w < 0.3) continue; const n = Math.max(1, Math.round(w / 2.2)); for (let r = 0; r < m; r++) for (let k = 0; k < n; k++) fbox(D, F, e[i] + (k * w) / n + 0.04, e[i] + ((k + 1) * w) / n - 0.04, z0 + r * h + 0.05, z0 + (r + 1) * h - 0.05, 0, 0.13, 'k') }
  }
  /** A stretch of city front: ground floor, first floor, second floor, one axis at each of cs. `doors` are axes without a ground floor window. */
  const front = (F: Face, s0: number, s1: number, cs: number[], doors: Record<number, 'door' | 'portal'> = {}, o: { cols?: boolean; z1?: number; upper?: 'pair' | 'arch' } = {}) => {
    const top = o.z1 ?? CO.b + 0.2, upper = o.upper ?? 'pair'
    if (!detail) { rectW(D, F, s0, s1, 0, G1); rectW(S, F, s0, s1, G1, top) }
    const e = [s0, ...cs.slice(1).map((c: number, i: number) => (c + cs[i]) / 2), s1]
    bands(F, s0, s1, cs, o.cols ? 1.66 : 1.46); rough(F, s0, s1, cs.filter((_: number, i: number) => doors[i] !== 'portal'), 1.42)
    cs.forEach((c: number, i: number) => {
      const k = doors[i]
      if (detail) {
        rectW(D, F, e[i], e[i + 1], 0, G1, k === 'door' ? [sq(c, 1.7, 1.2, 6.2, 0.5, K)] : k === 'portal' ? [] : [segm(c, 2.2, 3.5, 6.4, 0.5, 0.45)])
        rectW(S, F, e[i], e[i + 1], G1, F2, [sq(c, 1.9, 8.7, 12.1)])
        rectW(S, F, e[i], e[i + 1], F2, top, upper === 'pair' ? [sq(c - 0.72, 0.95, 15.8, 18.1), sq(c + 0.72, 0.95, 15.8, 18.1)] : [arch(c, 2.1, 15.9, 18.3, 0.5)])
      }
      if (k === 'door') { doorway(F, c, 1.7, 5.1); if (detail) { fpoly(S, F, [[c - 0.85, 5.0], [c + 0.85, 5.0], [c + 0.85, 6.2], [c - 0.85, 6.2]], -0.4); extrude(S, F, [[c - 0.4, 6.25], [c + 0.4, 6.25], [c + 0.55, 7.7], [c - 0.55, 7.7]], 0, 0.28, { back: false }) } } else if (!k) groundWin(F, c)
      firstWin(F, c, o.cols)
      if (upper === 'pair') pairWin(F, c)
      else { if (!detail) fpoly(W, F, arch(c, 2.1, 15.9, 18.3).shape, 0.08); archBand(S, F, c, 2.1, 18.3, 0.42, 0.3, { n: detail ? 8 : 4 }); if (detail) { for (const g of [-1, 1]) { const p = F.P(c + g * 1.28, 0, 0.2); column(S, p[0], p[1], 0.2, 15.6, 18.3, { n: 6, capH: 0.4, closed: true }); cap(S, Array.from({ length: 6 }, (_: unknown, k: number): XY => [p[0] + 0.28 * Math.cos((Math.PI * (k + 0.5)) / 3), p[1] + 0.28 * Math.sin((Math.PI * (k + 0.5)) / 3)]), 15.6, false) } bars(F, c, 2.1, 15.9, 18.3, 17.9, 0.5); fbox(S, F, c - 0.2, c + 0.2, 19.2, 20.1, 0, 0.45, 'k') } }
    })
    // second floor: framed panels between the pairs
    if (detail && upper === 'pair') for (let i = 0; i <= cs.length; i++) { const a = (i ? cs[i - 1] : s0 - 2) + 2.2, b = (i < cs.length ? cs[i] : s1 + 2) - 2.2; if (b - a > 0.6) fbox(S, F, a, b, 15.9, 18.0, 0, 0.09, 'k') }
  }
  /** The base, strings, frieze consoles and head line along a line of wall. */
  const strings = (ln: XY[], o: { frieze?: boolean; plinth?: boolean; ends?: boolean } = {}) => {
    if (!detail) { run(S, ln, [[-0.02, G1 - 0.35], [0.3, G1 - 0.1], [-0.02, G1 + 0.1]], { ends: false }); run(S, ln, [[-0.02, F2 - 0.35], [0.28, F2 - 0.1], [-0.02, F2 + 0.05]], { ends: false }); return }
    if (o.plinth !== false) run(D, ln, [[0.16, 0], [0.16, PL - 0.2], [0.34, PL - 0.05], [0.34, PL + 0.12], [-0.02, PL + 0.22]], { ends: false })
    if (o.plinth !== false && o.ends) for (const e of [0, 1]) { // the plinth's end faces
      const F = e ? face(ln[ln.length - 2], ln[ln.length - 1]) : face(ln[0], ln[1]), g = e ? 1 : -1
      for (const q of [[[-0.02, 0], [0.16, 0], [0.16, PL - 0.2], [-0.02, PL + 0.22]], [[0.16, PL - 0.2], [0.34, PL - 0.05], [0.34, PL + 0.12], [-0.02, PL + 0.22]]] as XY[][]) poly(D, q.map(([d, z]: XY) => F.P(e ? F.L : 0, z, d)), [F.t[0] * g, F.t[1] * g, 0])
    }
    const ends = o.plinth === false || !!o.ends; run(S, ln, bandP(G1 - 0.35, G1 + 0.08, 0.32), { ends }); run(S, ln, bandP(F2 - 0.32, F2 + 0.1, 0.34), { ends })
    if (o.frieze !== false) { run(S, ln, bandP(14.35, 14.55, 0.12), { ends: !!o.ends }); run(S, ln, bandP(18.4, 18.65, 0.14), { ends: !!o.ends }); brackets(S, ln, 14.5, 14.98, 0, 0.26, 0.42, 0.2) }
  }
  const mainCor = (ln: XY[]) => {
    run(S, ln, detail ? [[-0.02, CO.b], [0.16, CO.b + 0.5], [0.95, CO.b + 0.85], [1.0, CO.t], [0, CO.t]] : [[-0.02, CO.b], [1.0, CO.t - 0.35], [0, CO.t]], { ends: false }); brackets(S, ln, CO.b + 0.42, CO.b + 0.78, 0.12, 0.74, 0.42, 0.2)
    run(D, ln, [[0, CO.t - dn], [0, PA]], { ends: false })
  }

  // ================= plan =================
  const on = (p: XY, d: number, n: XY): XY => [p[0] + n[0] * d, p[1] + n[1] * d]
  const nW: XY = [-0.9855, -0.1698], nE: XY = [0.9912, 0.1327]
  const wA: XY = [-54.32, 4.1], wB: XY = [-52.48, -6.7], eA: XY = [54.46, -6.4], eB: XY = [52.95, 4.9]
  // walls from centre block to centre block, counter-clockwise, with the corner bays' half-metre breaks
  const SW: XY[] = [wB, [-49.6, -23.4], [-50.05, -23.5], [-49.15, -28.7], [-3.9, -28.7]]
  const SE: XY[] = [[14.5, -28.7], [57.9, -28.7], [57.2, -23.45], [56.75, -23.5], eA]
  const NE: XY[] = [eB, [50.7, 21.7], [51.15, 21.75], [50.4, 27.8], [41.9, 27.8], [41.9, 28.8], [35.2, 28.8], [35.2, 27.8], [6.1, 27.8]]
  const NW: XY[] = [[-13.2, 27.8], [-42.0, 27.8], [-42.0, 28.8], [-48.7, 28.8], [-48.7, 27.8], [-58.65, 27.8], [-57.75, 21.4], [-57.3, 21.3], wA]

  // ---- the south-west front: six axes, three, six
  const sL = [6.2, 13.0, 19.8, 26.6, 33.4, 40.2], sR = [4.0, 10.6, 17.2, 23.8, 30.4, 37.0]
  front(face(SW[3], SW[4]), 0, 45.25, sL); front(face(SE[0], SE[1]), 0, 43.4, sR)
  // the string over the ground floor turns the two north corners, where two runs meet, on a corner stone
  for (const [q0, q1, e] of [[[-48.7, 27.8], [-58.65, 27.8], 1], [[50.4, 27.8], [41.9, 27.8], 0]] as Array<[XY, XY, number]>) { const V = face(q0, q1), c = e ? V.L : 0; kit.fbox(S, V, c - (e ? 0.1 : 0.35), c + (e ? 0.35 : 0.1), G1 - 0.36, G1 + 0.09, -0.1, 0.35) }

  // ---- the short sides: three axes either side of the centre block; corner bays with a big panel
  const FwS = face(SW[0], SW[1]), FeS = face(SE[3], SE[4]), FeN = face(NE[0], NE[1]), FwN = face(NW[7], NW[8])
  front(FwS, 0, FwS.L, [2.8, 8.4, 14.2], { 1: 'portal' }); front(FeS, 0, FeS.L, [2.8, 8.4, 14.2], { 0: 'door' }); front(FeN, 0, FeN.L, [2.8, 8.4, 14.2]); front(FwN, 0, FwN.L, [3.2, 9.3, 14.9], { 1: 'portal' })
  for (const [a, b, dr] of [[SW[2], SW[3], 0], [SE[1], SE[2], 0], [NE[2], NE[3], 2], [NW[5], NW[6], 1]] as Array<[XY, XY, number]>) {
    const F = face(a, b), m = F.L / 2
    rectW(D, F, 0, F.L, 0, G1, []); rectW(S, F, 0, F.L, G1, CO.b + 0.2); bands(F, 0, F.L, [], 0); rough(F, 0.1, F.L - 0.1, dr ? [m] : [], 1.1)
    if (dr) doorway(F, m, 1.4, 0, 3.5, dr === 2 ? S : K)
    fbox(detail ? D : S, F, m - 1.7, m + 1.7, 15.9, 18.3, 0, 0.1, 'k'); if (detail) { fpoly(S, F, [[m - 1.45, 16.1], [m + 1.45, 16.1], [m + 1.45, 18.1], [m - 1.45, 18.1]], 0.16); for (const g of [-1, 1]) fbox(S, F, m + g * 2.1 - 0.28, m + g * 2.1 + 0.28, 15.45, 18.35, 0, 0.2, 'kb') }
  }
  for (const [a, b] of [[SW[1], SW[2]], [SE[2], SE[3]], [NE[1], NE[2]], [NW[6], NW[7]]]) { const F = face(a, b); rectW(D, F, 0, F.L, 0, G1); rectW(S, F, 0, F.L, G1, CO.b + 0.2) }
  mark('city fronts')
  // the two portals on Georg-Treu-Platz
  for (const [F, c] of [[FwN, 9.3], [FwS, 8.4]] as Array<[Face, number]>) {
    const o = arch(c, 2.5, 0.4, 3.3, 0.8, K)
    if (detail) {
      extrude(D, F, [[c - 2.68, 0], [c - 1.25, 0], ...o.shape.slice(2).reverse(), [c + 1.25, 0], [c + 2.68, 0], [c + 2.68, 5.4], [c - 2.68, 5.4]], 0.16, 0.6, { back: false }); fpoly(K, F, o.shape, 0.2)
      fpoly(W, F, arch(c, 2.2, 3.35, 3.4).shape, 0.27); fpoly(D, F, [[c - 0.05, 0.4], [c + 0.05, 0.4], [c + 0.05, 3.3], [c - 0.05, 3.3]], 0.27); archBand(S, F, c, 2.42, 3.3, 0.5, 0.7, { n: 8 }); fbox(S, F, c - 0.3, c + 0.3, 4.5, 5.5, 0.6, 0.95, 'k')
      for (const g of [-1, 1]) { const p = F.P(c + g * 2.1, 0, 0.75); column(D, p[0], p[1], 0.42, 1.55, 5.4, { n: 8, capH: 0.4 }); fbox(D, F, c + g * 2.1 - 0.56, c + g * 2.1 + 0.56, 0, 1.6, 0.3, 1.32, 'kb'); for (const z of [2.2, 3.7]) fbox(S, F, c + g * 2.1 - 0.48, c + g * 2.1 + 0.48, z, z + 0.7, 0.5, 1.22, 'k') }
      fbox(S, F, c - 2.75, c + 2.75, 5.4, 6.5, 0, 1.25, 'k'); for (const g of [-1, 1]) fbox(D, F, c + g * 2.45 - 0.35, c + g * 2.45 + 0.35, 6.4, 7.75, 0, 0.8, 'kb')
    } else { fbox(D, F, c - 2.6, c + 2.6, 0, 5.4, 0, 0.6, 'kbt'); fpoly(K, F, o.shape, 0.68); fbox(S, F, c - 2.75, c + 2.75, 5.4, 6.5, 0, 1.2, 'k') }
    gable(F, c, 4.3, 6.5, 1.3, 1.2)
  }
  for (const ln of [SW, SE]) strings(ln)
  strings(NE.slice(0, 4), { ends: true }); strings(NW.slice(5), { ends: true })
  mark('portals and strings')

  // ================= the centre blocks on the city sides =================
  /** A centre block standing proud: front from b0 to b1, side walls running back into the roof. */
  const block = (a: XY, b: XY, n: XY, proj: number, back: number, cs: number[], doors: Record<number, 'door' | 'portal'>, kind: 'cols' | 'piers') => {
    const a1 = on(a, proj, n), b1 = on(b, proj, n), a0 = on(a, -back, n), b0 = on(b, -back, n), F = face(a1, b1), L = F.L, ln = [a0, a1, b1, b0]
    if (kind === 'cols') front(F, 0, L, cs, doors, { cols: true, z1: RC.b + 0.2, upper: 'arch' })
    else { // Tzschirnerplatz: gate below, arched lights between banded piers, a free-standing order above
      const m = L / 2
      rectW(D, F, 0, L, 0, G1, []); doorway(F, m, 2.9, 0, 4.2)
      rough(F, 0.1, L - 0.1, [m], 2.1, PL + 0.25); if (detail) fbox(S, F, m - 0.35, m + 0.35, 5.8, 7.6, 0, 0.95, 'k')
      rectW(S, F, 0, L, G1, F2, detail ? cs.map((c: number) => segm(c, 1.6, 8.7, 12.7, 0.6, 0.5)) : []); bands(F, 0, L, cs, 0.82); if (!detail) for (const c of cs) fpoly(W, F, segm(c, 1.6, 8.7, 12.7, 0.6).shape, 0.14)
      if (detail) for (const c of cs) { bars(F, c, 1.6, 8.7, 12.5, 11.3, 0.5); fbox(S, F, c - 0.32, c + 0.32, 12.75, 14.2, 0, 0.5, 'k') }
      rectW(S, F, 0, L, F2, RC.b + 0.2, detail ? cs.map((c: number) => arch(c, 1.7, 15.9, 18.9, 0.5)) : []); if (!detail) for (const c of cs) fpoly(W, F, arch(c, 1.7, 15.9, 18.9).shape, 0.08)
      if (detail) for (const c of cs) { archBand(S, F, c, 1.7, 18.9, 0.3, 0.2, { n: 6 }); bars(F, c, 1.7, 15.9, 19.6, 18.6, 0.5); fbox(S, F, c - 0.18, c + 0.18, 19.7, 20.4, 0, 0.4, 'k') }
      for (const c of [cs[0] - 1.5, cs[0] + 1.5, cs[2] - 1.5, cs[2] + 1.5]) { const p = F.P(c, 0, 0.42); column(S, p[0], p[1], 0.36, 15.4, 20.5, { n: detail ? 9 : 5, capH: 0.9 }) }
      fbox(S, F, cs[0] - 2.0, cs[2] + 2.0, 20.5, RC.b + 0.1, 0, 0.85, 'k')
    }
    for (const [p, q, r] of [[a0, a1, 1], [b1, b0, 0]] as Array<[XY, XY, number]>) {
      const V = face(p, q), s0 = r ? back : 0, s1 = r ? V.L : proj
      rectW(D, V, s0, s1, 0, G1); rectW(S, V, s0, s1, G1, CO.b); rectW(S, V, 0, V.L, CO.b, RC.b + 0.2); if (detail) { bands(V, s0, s1, [], 0); fbox(S, F, r ? 0 : L - 0.9, r ? 0.9 : L, 15.45, 20.1, 0, 0.2, 'ktb') }
    }
    if (kind === 'piers') fbox(S, F, cs[0] - 2.1, cs[2] + 2.1, F2 - 0.35, 15.45, 0, 1.0, 'k'); else if (cs.length > 2) for (const s of [(cs[0] + cs[1]) / 2, (cs[1] + cs[2]) / 2]) fbox(S, F, s - 0.95, s + 0.95, F2 - 0.35, 15.45, 0, 0.85, 'k')
    const short = [on(a, 0, n), a1, b1, on(b, 0, n)]; strings(short, { frieze: false })
    if (detail) { run(S, ln, bandP(20.1, 20.35, 0.2), { ends: false }) }
    run(S, ln, detail ? [[-0.02, RC.b], [0.16, RC.b + 0.4], [0.95, RC.b + 0.75], [1.0, RC.t], [0, RC.t]] : [[-0.02, RC.b], [1.0, RC.t - 0.35], [0, RC.t]], { ends: false }); brackets(S, ln, RC.b + 0.35, RC.b + 0.7, 0.12, 0.74, 0.42, 0.2)
    cap(M, ln, RC.t)
    return { F, L, m: L / 2 }
  }
  /** Attic of piers and balusters with a pedestal in the middle. */
  const attic = (F: Face, L: number, back: number, pw: number, pz: number) => {
    const m = L / 2
    for (const g of [0, 1]) { fbox(S, F, g ? L - 1.38 : 0.1, g ? L - 0.1 : 1.38, RC.t - dn, AT - 0.25, -1.4, 0, 'b'); fbox(D, F, g ? L - 1.48 : 0, g ? L : 1.48, AT - 0.25, AT, -1.5, 0.1); const a = g ? m + pw : 1.47, b = g ? L - 1.47 : m - pw; if (detail) balustrade(S, line(F, [[a, -0.5], [b, -0.5]]), RC.t, AT - RC.t - 0.1, { t: 0.4, postW: 0, post: 20, pitch: 0.75 }); else fbox(S, F, a, b, RC.t, AT - 0.15, -0.75, -0.3, 'blr'); fbox(S, F, g ? L - 0.75 : 0.25, g ? L - 0.25 : 0.75, RC.t, AT - 0.2, -back, -1.4, 'b') }
    fbox(S, F, m - pw, m + pw, RC.t - 0.12 - dn, AT + 0.1, -1.7, 0.15, 'b'); fbox(D, F, m - pw + 0.4, m + pw - 0.4, AT + 0.1, pz, -1.6, 0.05, 'b')
  }
  /** A bronze group: a standing figure `h` tall with a seated one at each side. */
  const group = (F: Face, s: number, d: number, z: number, h: number, o: { wing?: boolean; side?: number; crown?: boolean }) => {
    const dir = outA(F), p = P2(F, s, d); statue(K, p[0], p[1], z, h, dir, { pose: 'raise', side: 1 })
    lump(K, p[0], p[1], z + h * 0.3, h * 0.17, h * 0.2, h * 0.34, dir) // robe
    if (o.wing) wings(K, p[0], p[1], z, h * 0.95, dir, 0.72, 0.46)
    if (o.crown && detail) lump(K, p[0], p[1], z + h * 1.0, 0.2, 0.2, 0.22, dir)
    const q = o.side ?? 1.6; for (const g of [-1, 1]) { const t = P2(F, s + g * q, d + 0.1); statue(K, t[0], t[1], z - 0.05, h * 0.62, dir + g * -0.7, { pose: 'seat', side: g as 1 | -1 }); if (detail) lump(K, ...P2(F, s + g * q * 0.6, d - 0.3), z + h * 0.16, 0.55, 0.45, h * 0.2, dir) }
  }
  { // south-west, three axes: a winged figure between seated ones
    const { F, L, m } = block([-3.9, -28.7], [14.5, -28.7], [0, -1], 1.3, 3.0, [3.9, 9.2, 14.5], { 1: 'door' }, 'cols')
    for (const s of [6.55, 11.85]) for (const e of detail ? [-0.42, 0.42] : [0]) { const p = F.P(s + e, 0, 0.35); column(S, p[0], p[1], detail ? 0.3 : 0.42, 15.4, 20.1, { n: detail ? 8 : 5, capH: 0.8 }); if (!detail) fbox(S, F, s - 0.5, s + 0.5, 20.05, 20.35, 0, 0.85, 'k') }
    attic(F, L, 4.2, 3.2, 25.9); group(F, m, -0.75, 25.9, 4.4, { wing: true, side: 1.9 })
  }
  { // north-west, two axes: a solid attic with a stepped crest
    const { F, L, m } = block(wA, wB, nW, 1.35, 3.6, [2.75, L2()], {}, 'cols')
    fbox(D, F, 0.1, L - 0.1, RC.t - dn, AT - 0.3, -4.6, 0, 'b'); fbox(D, F, 0, L, AT - 0.3, AT, -4.7, 0.12); if (detail) for (const s of [1.4, L - 1.4]) fbox(S, F, s - 1.0, s + 1.0, 23.1, 24.4, 0, 0.1, 'k')
    fbox(D, F, m - 2.6, m + 2.6, AT, 25.4, -1.2, 0.1, 'b'); fbox(D, F, m - 1.2, m + 1.2, 25.4, 26.1, -1.0, 0.1, 'b'); fbox(D, F, m - 0.7, m + 0.7, 26.1, 26.6, -0.9, 0.1, 'b')
    if (detail) { extrude(S, F, arch(m, 1.5, 23.4, 24.9).shape, 0, 0.3, { back: false }); for (const g of [-1, 1]) lump(D, ...P2(F, m + g * 1.6, 0.1), 23.9, 0.6, 0.25, 0.5, Math.atan2(F.t[1], F.t[0])); lump(S, ...P2(F, m, 0.2), 20.7, 0.7, 0.3, 0.7, Math.atan2(F.t[1], F.t[0])) }
  }
  function L2() { return 10.95 - 2.75 }
  { // south-east, three narrow axes: Saxonia with her children
    const { F, L, m } = block(eA, eB, nE, 1.7, 3.0, [5.7 - 3.0, 5.7, 5.7 + 3.0], {}, 'piers')
    attic(F, L, 4.6, 1.9, 25.4); group(F, m, -0.75, 25.4, 4.3, { crown: true, side: 1.25 })
  }
  mark('centre blocks')

  // ================= the terrace front =================
  /** An arched terrace window with frame, imposts and keystone. */
  const terWin = (F: Face, c: number) => {
    if (!detail) { fpoly(S, F, arch(c, 2.9, 8.15, 11.95).shape, 0.12); fpoly(W, F, arch(c, 1.95, 8.25, 11.95).shape, 0.18); return }
    for (const g of [-1, 1]) { fbox(S, F, c + g * 1.2 - 0.22, c + g * 1.2 + 0.22, 8.2, 11.7, 0, 0.22, 'kb'); fbox(S, F, c + g * 1.2 - 0.28, c + g * 1.2 + 0.28, 11.7, 11.98, 0, 0.3, 'k') }
    archBand(S, F, c, 1.95, 11.95, 0.46, 0.24, { n: 8 }); fbox(S, F, c - 0.24, c + 0.24, 12.9, 14.3, 0, 0.45, 'k'); fbox(S, F, c - 1.45, c + 1.45, 7.95, 8.25, 0, 0.25, 'k')
    lattice(F, c, 1.95, 8.3, 11.95, -0.2)
  }
  const medal = (F: Face, c: number) => { const o = (r: number, n: number): XY[] => Array.from({ length: n }, (_: unknown, i: number): XY => [c + r * Math.cos((i * 2 * Math.PI) / n), 16.9 + r * Math.sin((i * 2 * Math.PI) / n)]); if (detail) { extrude(S, F, o(1.05, 14), 0, 0.14, { back: false }); fpoly(D, F, o(0.78, 14), 0.2); lump(S, ...P2(F, c, 0.2), 16.9, 0.4, 0.22, 0.55, 0) } else fpoly(D, F, o(0.95, 6), 0.08) }
  const terWall = (F: Face, s0: number, s1: number, cs: number[]) => {
    const e = [s0, ...cs.slice(1).map((c: number, i: number) => (c + cs[i]) / 2), s1]
    rectW(D, F, s0, s1, 0, G1 - 0.1); bands(F, s0, s1, cs, 1.44)
    if (detail) cs.forEach((c: number, i: number) => rectW(S, F, e[i], e[i + 1], G1 - 0.1, F2, [arch(c, 1.95, 8.25, 11.95, 0.45)])); else rectW(S, F, s0, s1, G1 - 0.1, F2)
    cs.forEach((c: number) => terWin(F, c)); rectW(S, F, s0, s1, F2, CO.b + 0.2)
    if (detail) for (let i = 0; i <= cs.length; i++) { const x = e[i]; if (i && i < cs.length) extrude(D, F, [[x - 0.55, 13.75], [x + 0.55, 13.75], [x + 0.85, 14.25], [x + 0.5, 14.5], [x - 0.5, 14.5], [x - 0.85, 14.25]], 0, 0.14, { back: false }) } // lozenges between the keystones
    rough(F, s0 + 0.05, s1 - 0.05, [], 0, 4.8, 7.8)
  }
  for (const side of [-1, 1]) {
    const F = side < 0 ? face([-13.2, 27.8], [-42.0, 27.8]) : face([35.2, 27.8], [6.1, 27.8]), L = F.L
    terWall(F, 0, L, Array.from({ length: 7 }, (_: unknown, i: number) => ((i + 0.5) * (L - 0.6)) / 7 + 0.3))
    // reliefs: roundel, long, short, long, roundel, between flat pilasters
    for (const [c, w] of [[L / 2 - 6.2, 6.0], [L / 2, 2.0], [L / 2 + 6.2, 6.0]]) { fpoly(K, F, [[c - w / 2, 15.85], [c + w / 2, 15.85], [c + w / 2, 17.95], [c - w / 2, 17.95]], detail ? 0.05 : 0.07); if (detail) { for (const g of [-1, 1]) fbox(S, F, c + g * (w / 2 + 0.55) - 0.4, c + g * (w / 2 + 0.55) + 0.4, 15.5, 18.4, 0, 0.18, 'k'); for (let i = 0, n = Math.round(w / 0.9); i < n; i++) lump(K, ...P2(F, c - w / 2 + ((i + 0.5) * w) / n, 0.04), 16.8 + 0.12 * Math.sin(i * 2.1), 0.26, 0.13, 0.8, 0, 5) } }
    medal(F, 2.3); medal(F, L - 2.3)
    for (const s of [1.6, 8.4, L - 8.4, L - 1.6]) { fbox(S, F, s - 0.35, s + 0.35, CO.t - dn, PA + 0.15, -0.35, 0.12, 'kb'); palmette(F, s, 0.1, PA + 0.15, 1.05, K) }
    // the end bays and the gabled pavilion between
    const px = side < 0 ? -45.35 : 38.55, G = face([px + 3.35, 28.8], [px - 3.35, 28.8]), c = 3.35
    terWall(G, 0, 6.7, [c]); fbox(detail ? D : S, G, c - 1.5, c + 1.5, 15.9, 18.1, 0, 0.1, 'k'); if (detail) { fpoly(S, G, [[c - 1.3, 16.05], [c + 1.3, 16.05], [c + 1.3, 17.95], [c - 1.3, 17.95]], 0.17); for (const g of [-1, 1]) fbox(S, G, c + g * 2.4 - 0.5, c + g * 2.4 + 0.5, 15.45, CO.b, 0, 0.2, 'kb') }
    for (const g of [-1, 1]) { const V = g > 0 ? face([px + 3.35, 27.8], [px + 3.35, 28.8]) : face([px - 3.35, 28.8], [px - 3.35, 27.8]); rectW(D, V, 0, 1, 0, G1); rectW(S, V, 0, 1, G1, CO.b + 0.2); if (detail) bands(V, 0, 1, [], 0) }
    fbox(S, G, c - 2.7, c + 2.7, CO.t - dn, 22.5, -2.6, -0.05, 'b'); fbox(S, G, c - 2.95, c + 2.95, 22.5, 22.8, -2.8, 0.2); extrude(S, G, [[c - 2.7, 22.8], [c + 2.7, 22.8], [c, 24.1]], -2.6, 0.1); fpoly(D, G, [[c - 1.5, 23.0], [c + 1.5, 23.0], [c, 23.7]], 0.17)
    if (detail) fbox(D, G, c - 1.6, c + 1.6, 21.3, 22.2, -0.05, 0.05, 'k')
    palmette(G, c, -0.2, 23.9, 1.5, K); for (const g of [-1, 1]) palmette(G, c + g * 2.4, -0.1, 22.74, 1.15, K)
    const bx = side < 0 ? [-48.7, -58.65] : [50.4, 41.9], H = face([bx[0], 27.8], [bx[1], 27.8]), wc = side < 0 ? 2.5 : H.L - 2.5
    terWall(H, 0, H.L, [wc]); medal(H, wc); fbox(S, H, side < 0 ? 5.6 : 0.8, side < 0 ? H.L - 0.8 : 3.8, 15.9, 18.0, 0, 0.09, 'k')
    // light wells in the base
    if (detail) for (const [V, s] of [[G, c], [H, wc]] as Array<[Face, number]>) { fpoly(W, V, segm(s, 1.9, 4.6, 6.0, 0.7).shape, 0.2); extrude(S, V, [[s - 0.35, 6.05], [s + 0.35, 6.05], [s + 0.5, 7.4], [s - 0.5, 7.4]], 0, 0.3, { back: false }) }
  }
  for (const ln of [NE.slice(3), NW.slice(0, 6)]) { strings(ln, { frieze: false, plinth: false }); if (detail) run(S, ln, bandP(18.45, 18.65, 0.14), { ends: false }) }
  for (const ln of [SW, SE, NE, NW]) mainCor(ln)
  mark('terrace wings')

  { // the centre block: portal below, a triumphal order above, attic and gable with the winged group
    const x0 = -13.2, x1 = 6.1, y = 32.3, F = face([x1, y], [x0, y]), L = F.L, m = L / 2, hw = 4.0, pr = 0.8
    const seg: Array<[number, number, number]> = [[0, m - hw, 0], [m - hw, m + hw, pr], [m + hw, L, 0]]
    for (const [a, b, d] of seg) {
      const c = (a + b) / 2, mid = d > 0
      rectW(S, F, a, b, 0, NC.str, detail && !mid ? [sq(c, 1.2, 5.6, 7.9, 0.3, W)] : [], d); rectW(S, F, a, b, NC.str, NC.b + 0.2, [], d)
      const G = { ...F, P: (s: number, h: number, q = 0): V3 => F.P(s, h, q + d) } as Face
      fbox(D, G, a, b, 0, 5.2, 0, 0.12, mid ? 'kb' : 'kblr'); for (const z of [6.6, 8.2, 9.8, 11.4]) { if (mid) { fbox(D, G, a, a + 1.35, z, z + 0.55, 0, 0.09, 'kb'); fbox(D, G, b - 1.35, b, z, z + 0.55, 0, 0.09, 'kb') } else if (detail && z < 9) { fbox(D, G, a, c - 1.15, z, z + 0.55, 0, 0.12, 'k'); fbox(D, G, c + 1.15, b, z, z + 0.55, 0, 0.12, 'k') } else fbox(D, G, a, b, z, z + 0.55, 0, 0.09, 'klr') }
      if (!mid) { if (detail) { for (const g of [-1, 1]) fbox(S, F, c + g * 0.85 - 0.2, c + g * 0.85 + 0.2, 4.9, 8.0, 0, 0.24, 'k'); fbox(S, F, c - 1.2, c + 1.2, 8.0, 8.4, 0, 0.35, 'k'); fbox(S, F, c - 0.67, c + 0.67, 5.3, 5.6, 0, 0.3, 'k'); gable(F, c, 2.9, 8.4, 0.95, 0.6) } else { fpoly(W, F, [[c - 0.6, 5.6], [c + 0.6, 5.6], [c + 0.6, 7.9], [c - 0.6, 7.9]], 0.14); gable(F, c, 2.9, 8.35, 0.9, 0.5) } }
      if (detail) { fbox(S, G, c - (mid ? 1.8 : 1.5), c + (mid ? 1.8 : 1.5), 13.55, 14.85, 0, 0.12, 'k'); if (!mid) lump(S, ...P2(G, c, 0.12), 14.2, 1.1, 0.12, 0.45, 0) }
      // the great arched window with its own small columns
      const gw = 2.5; fpoly(W, G, arch(c, gw, 15.7, 19.0).shape, 0.07); archBand(S, G, c, gw, 19.0, 0.5, 0.42, { n: detail ? 9 : 5 })
      for (const g of [-1, 1]) { if (detail) { fbox(S, G, c + g * 1.62 - 0.34, c + g * 1.62 + 0.34, 15.5, 18.9, 0, 0.3, 'kb'); const p = G.P(c + g * 0.98, 0, 0.3); column(S, p[0], p[1], 0.17, 15.5, 18.9, { n: 6, capH: 0.35 }); fbox(S, G, c + g * 1.4 - 0.62, c + g * 1.4 + 0.62, 18.75, 19.0, 0, 0.48, 'k') } else fpoly(S, G, [[c + g * 1.5 - 0.25, 15.6], [c + g * 1.5 + 0.25, 15.6], [c + g * 1.5 + 0.25, 19.0], [c + g * 1.5 - 0.25, 19.0]], 0.1) }
      if (detail) { fpoly(D, G, [[c - 0.07, 15.7], [c + 0.07, 15.7], [c + 0.07, 20.1], [c - 0.07, 20.1]], 0.12); fpoly(D, G, [[c - gw / 2, 18.4], [c + gw / 2, 18.4], [c + gw / 2, 18.56], [c - gw / 2, 18.56]], 0.16); fbox(S, G, c - 0.22, c + 0.22, 20.1, 21.0, 0, 0.55, 'k') }
    }
    for (const g of [-1, 1]) { const V = g < 0 ? face([x1 - (m - hw), y], [x1 - (m - hw), y + pr]) : face([x0 + (m - hw), y + pr], [x0 + (m - hw), y]); rectW(S, V, 0, pr, 0, NC.b + 0.2) }
    if (!detail) for (const g of [-1, 1]) fbox(S, F, m + g * (hw - 0.9) - 0.95, m + g * (hw - 0.9) + 0.95, 21.7, NC.b + 0.12, pr, pr + 0.76, 'k')
    for (const g of [-1, 1]) fbox(S, F, m + g * (hw - 0.9) - 1.05, m + g * (hw - 0.9) + 1.05, 13.1, NC.sill + 0.06, 0, pr + 0.95, 'k')
    // coupled columns on the middle's corners, pilasters at the ends
    for (const g of [-1, 1]) { for (const e of [-0.9, 0]) { const p = F.P(m + g * (hw - 0.45 + e), 0, pr + 0.35); column(S, p[0], p[1], 0.33, NC.sill, NC.b, { n: detail ? 9 : 5, capH: 0.95 }) } fbox(S, F, m + g * (m - 0.5) - 0.45, m + g * (m - 0.5) + 0.45, NC.sill, NC.b, 0, 0.25, 'kb') }
    // portal
    const Pm = { ...F, P: (s: number, h: number, q = 0): V3 => F.P(s, h, q + pr) } as Face
    fpoly(detail ? D : K, Pm, arch(m, 2.4, detail ? 4.9 : 5.25, 8.6).shape, detail ? 0.05 : 0.14); archBand(S, Pm, m, 2.4, 8.6, 0.5, 0.35, { n: detail ? 9 : 4 }); if (detail) { fpoly(K, Pm, [[m - 1.05, 4.9], [m + 1.05, 4.9], [m + 1.05, 8.4], [m - 1.05, 8.4]], 0.2); fpoly(W, Pm, arch(m, 2.1, 8.6, 8.65).shape, 0.2); for (const g of [-1, 1]) fbox(S, Pm, m + g * 1.45 - 0.25, m + g * 1.45 + 0.25, 4.9, 8.6, 0, 0.35, 'kb') }
    for (const g of [-1, 1]) { const p = Pm.P(m + g * 2.15, 0, 0.75); column(S, p[0], p[1], 0.36, 5.4, 10.4, { n: detail ? 9 : 5, capH: 0.8 }); fbox(S, Pm, m + g * 2.15 - 0.5, m + g * 2.15 + 0.5, 0, 5.4, 0, 1.25, 'kb') }
    fbox(S, Pm, m - 2.7, m + 2.7, 10.4, 11.5, 0, 1.2, 'k'); fbox(S, Pm, m - 2.95, m + 2.95, 11.5, 11.85, 0, 1.5, 'k')
    for (let i = 0; i < (detail ? 2 : 1); i++) fbox(D, Pm, m - 1.65, m + 1.65, 0, 4.88 - i * 0.18, i * 0.45, 1.2 + i * 0.45, 'kb')
    // sides
    for (const [a, b] of [[[x1, 19.9], [x1, y]], [[x0, y], [x0, 19.9]]] as XY[][]) {
      const V = face(a, b), out = (s: number) => (a[1] < b[1] ? s : V.L - s), r = (u: number, v: number): [number, number] => [Math.min(out(u), out(v)), Math.max(out(u), out(v))], [s0, s1] = r(7.9, 12.4)
      rectW(S, V, s0, s1, 0, PA); rectW(S, V, 0, V.L, PA, NC.b + 0.2); fbox(D, V, s0, s1, 0, 5.2, 0, 0.12, 'kb'); for (const z of [6.6, 8.2, 9.8, 11.4]) fbox(D, V, s0, s1, z, z + 0.55, 0, 0.09, 'k'); if (detail) rough(V, s0, s1, [], 0, 15.9, 21.2)
    }
    const ring: XY[] = [[x1, 19.9], [x1, y], ...line(F, [[m - hw, 0], [m - hw, pr], [m + hw, pr], [m + hw, 0]]), [x0, y], [x0, 19.9]], low: XY[] = [[x1, 27.8], ...ring.slice(1, 7), [x0, 27.8]]
    run(S, low, bandP(NC.str - 0.35, NC.str + 0.05, 0.3), { ends: false }); run(S, low, bandP(NC.sill - 0.35, NC.sill + 0.05, 0.4), { ends: false }); if (detail) run(S, low, bandP(21.0, 21.25, 0.2), { ends: false })
    run(S, ring, detail ? [[-0.02, NC.b], [0.4, NC.b + 0.1], [0.4, NC.b + 0.5], [1.0, NC.b + 0.85], [1.05, NC.t], [0, NC.t]] : [[-0.02, NC.b], [1.05, NC.t - 0.4], [0, NC.t]], { ends: false }); brackets(S, ring, NC.b + 0.45, NC.b + 0.8, 0.3, 0.85, 0.4, 0.2)
    // attic: panels all round, the middle higher under a gable
    const at = offsetLine([[x1, 19.9], [x1, y], [x0, y], [x0, 19.9]], -0.15); cap(M, ring, NC.t)
    for (let i = 0; i < 3; i++) { const V = face(at[i], at[i + 1]); rectW(S, V, 0, V.L, NC.t - 0.02 - dn, NC.att); const n = i === 1 ? [[0.9, 4.6], [V.L - 4.6, V.L - 0.9]] : [[V.L / 2 - 3.8, V.L / 2 - 0.4], [V.L / 2 + 0.4, V.L / 2 + 3.8]]; for (const [a, b] of n) fbox(D, V, a, b, 23.9, 25.4, 0, 0.09, 'k') }
    run(S, at, [[0, NC.att - 0.3], [0.2, NC.att - 0.2], [0.2, NC.att], [-0.3, NC.att], [-0.3, NC.att - 0.14]], { ends: false }); cap(M, at, NC.att - 0.12)
    const A = { ...F, P: (s: number, h: number, q = 0): V3 => F.P(s, h, q + 0.55) } as Face
    fbox(S, A, m - 3.4, m + 3.4, NC.t - dn, 26.5, -2.6, 0, 'b'); fbox(S, A, m - 3.7, m + 3.7, 26.5, 26.9, -2.8, 0.35); extrude(S, A, [[m - 3.7, 26.9], [m + 3.7, 26.9], [m + 3.7, 27.08], [m, 29.28], [m - 3.7, 27.08]], -2.6, 0.3)
    if (detail) { hood(S, A, m, 7.4, 26.9, 2.2, 0.55); fpoly(D, A, [[m - 2.5, 27.25], [m + 2.5, 27.25], [m, 28.7]], 0.62); fbox(D, A, m - 1.7, m + 1.7, 24.1, 25.8, 0, 0.12, 'k'); fpoly(S, A, [[m - 1.5, 24.3], [m + 1.5, 24.3], [m + 1.5, 25.6], [m - 1.5, 25.6]], 0.19); for (const g of [-1, 1]) fbox(S, A, m + g * 2.6 - 0.45, m + g * 2.6 + 0.45, NC.t, 26.5, 0, 0.25, 'kb') }
    // metal hipped roof with the two flat vents beside it, the chimney by the ridge
    const rx = m, u0 = x1 - rx - 4.6, u1 = x1 - rx + 4.6, z0 = NC.att - 0.1, yb = 20.2, yf = 30.6; const r0: V3 = [x1 - rx, 23.4, 29.1], r1: V3 = [x1 - rx, yf, 29.1]
    roofQ(M, [[u0, yb, z0], [u1, yb, z0], r0]); roofQ(M, [[u1, yb, z0], [u1, yf, z0], r1, r0]); roofQ(M, [[u0, yf, z0], [u0, yb, z0], r0, r1]); poly(M, [[u1, yf, z0], [u0, yf, z0], r1], [0, 1, 0])
    for (const x of [x0 + 2.4, x1 - 2.4]) { prism(S, [[x - 0.9, 23.8], [x + 0.9, 23.8], [x + 0.9, 29.2], [x - 0.9, 29.2]], NC.att, 27.0); if (detail) for (const v of [25.0, 26.5, 28.0]) fbox(D, F, x1 - x - 0.4, x1 - x + 0.4, 26.8, 27.35, v - 0.4 - y, v + 0.4 - y, 'b') }
    prism(S, [[-15.4, 19.2], [-13.4, 19.2], [-13.4, 21.2], [-15.4, 21.2]], 25.5, 29.6, { top: null }); prism(S, [[-15.6, 19.0], [-13.2, 19.0], [-13.2, 21.4], [-15.6, 21.4]], 29.6, 30.0, { bottom: true })
    for (const [i, s] of [[1, 0.35], [1, 1.25], [1, L - 1.6], [1, L - 0.7]]) { const V = face(at[i], at[i + 1]); palmette(V, s, 0, NC.att, 1.0, K) }
    if (detail) for (const i of [0, 2]) { const V = face(at[i], at[i + 1]); for (const s of i ? [0.9, 5.5, 6.4] : [V.L - 0.9, V.L - 5.5, V.L - 6.4]) palmette(V, s, 0, NC.att, 1.0, K) }
    // pedestal astride the gable, the winged figure with her companions
    fbox(D, A, m - 1.45, m + 1.45, 27.6, 30.0, -1.8, 0.1, 'b'); group(A, m, -0.8, 30.0, 4.6, { wing: true, side: 0.95 })
  }
  mark('terrace centre')

  // ================= roofs =================
  const Q0: XY[] = [[-48.7, -28.7], [57.45, -28.7], [49.9, 27.8], [-58.4, 27.8]], ev = offsetLine(Q0, -0.5, true), rg = offsetLine(Q0, -8, true)
  cap(M, [...SW, ...SE, ...NE, ...NW.slice(0, -1), wA], PA, true, [ev])
  ev.forEach((p: XY, i: number) => {
    const j = (i + 1) % 4, q: V3[] = [[...p, PA], [...ev[j], PA], [...rg[j], RI], [...rg[i], RI]]; roofQ(R, q)
    if (i === 2) { const at = (x: number) => (ev[2][0] - x) / (ev[2][0] - ev[3][0]); onTiles(q, at(44.5), at(8.6), 0.06, 0.52, 0.13); onTiles(q, at(-15.8), at(-52.5), 0.06, 0.52, 0.13) } // the glass of the picture galleries
    if (detail) { const a: V3[] = [q[1], q[2]]; limb(R, [a[0][0], a[0][1], a[0][2] + 0.05], [a[1][0], a[1][1], a[1][2] + 0.05], 0.16, 0.16, 4) } // hip tiles
  })
  if (detail) run(M, rg, [[0.3, RI - 0.25], [0.12, RI + 0.28], [-0.25, RI + 0.28], [-0.25, RI]], { closed: true })
  // the flat behind the ridge, the 2010 court roof and the slots beside it
  const bx: XY[] = [[-39.2, -10.0], [41.8, -10.5], [38.6, 14.3], [-42.8, 14.3]], hole: XY[] = [[-38.4, -15.3], [42.4, -15.3], [37.95, 19.3], [-43.55, 19.3]], ft = 21.4
  cap(M, rg, RI, true, [hole])
  roofQ(M, [[...hole[0], RI], [...hole[1], RI], [...bx[1], ft], [...bx[0], ft]]); roofQ(M, [[...hole[2], RI], [...hole[3], RI], [...bx[3], ft], [...bx[2], ft]])
  for (const [h, b, o] of [[hole[0], bx[0], 1], [hole[1], bx[1], -1], [hole[2], bx[2], -1], [hole[3], bx[3], 1]] as Array<[XY, XY, number]>) poly(M, [[...h, RI], [...b, RI], [...b, ft]], [o, 0, 0])
  bx.forEach((p: XY, i: number) => { const V = face(p, bx[(i + 1) % 4]), z0 = i % 2 ? RI - 0.02 : ft - 0.05; rectW(M, V, 0, V.L, z0, BOX - 0.25); if (detail && i % 2 === 0) for (let k = 0, n = 26; k < n; k++) fbox(M, V, ((k + 0.5) * V.L) / n - 0.06, ((k + 0.5) * V.L) / n + 0.06, ft + 0.6, BOX - 0.25, 0, 0.14, 'ktb') })
  run(M, bx, [[-0.02, BOX - 0.3], [0.2, BOX - 0.3], [0.2, BOX], [-0.3, BOX]], { closed: true })
  { const c0: V3 = [-28, 2, BOX + 0.35], c1: V3 = [28, 2, BOX + 0.35], q = bx.map((p: XY): V3 => [...p, BOX]); roofQ(M, [q[0], q[1], c1, c0]); roofQ(M, [q[1], q[2], c1]); roofQ(M, [q[2], q[3], c0, c1]); roofQ(M, [q[3], q[0], c0]) }
  if (detail) { // the maintenance rail along two sides, small lights in the south slope
    const rl = offsetLine([bx[3], bx[0], bx[1]], 0.75).slice(0, 3); for (let i = 0; i < 2; i++) { const V = face(rl[i], rl[i + 1]), a = i ? 1.5 : 1, b = V.L - (i ? 3 : 1); if (i === 0) { fbox(M, V, a, b, 29.05, 29.12, -0.04, 0.04); fbox(M, V, a, b, 28.6, 28.66, -0.03, 0.03); for (let s = a; s <= b; s += (b - a) / 9) fbox(M, V, s - 0.05, s + 0.05, RI, 29.08, -0.05, 0.05, 'b') } }
    for (const [x, w] of [[-26, 1.8], [-5.5, 1.6], [3.5, 1.2], [14.5, 1.8], [23.5, 1.8], [38, 1.6]]) { const V = (y: number): number => RI - ((y + 15.3) * (RI - ft)) / 5; const q: V3[] = [[x - w / 2, -13.9, V(-13.9) + 0.3], [x + w / 2, -13.9, V(-13.9) + 0.3], [x + w / 2, -12.4, V(-12.4) + 0.3], [x - w / 2, -12.4, V(-12.4) + 0.3]]; roofQ(K, q); q.forEach((a: V3, i: number) => { const b = q[(i + 1) % 4]; poly(M, [a, b, [b[0], b[1], b[2] - 0.5], [a[0], a[1], a[2] - 0.5]], [b[1] - a[1], a[0] - b[0], 0]) }) }
  }
  // ridged skylights on the flat: south-west and both short sides
  const ridge = (a: XY, b: XY, w: number) => { // from a to b, w wide, ridge 1.6 up
    const F = face(a, b), z0 = RI + 0.25, L = F.L, e = [F.P(0, z0, w / 2), F.P(L, z0, w / 2), F.P(L, z0, -w / 2), F.P(0, z0, -w / 2)], r0 = F.P(0, 29.65, 0), r1 = F.P(L, 29.65, 0)
    prism(M, e.map((p: V3): XY => [p[0], p[1]]), RI - 0.05, z0, { top: null })
    for (const q of [[e[0], e[1], r1, r0], [e[2], e[3], r0, r1]] as V3[][]) { if (detail) roofQ(M, q); if (detail) onFlat(q, 0.01, 0.99, 0.06, 0.94, 0.08); else roofQ(K, q) }
    if (detail) fbox(M, F, 0, L, 29.6, 29.8, -0.16, 0.16, 'b') // ridge bar
    if (detail) for (const [a, b] of [[e[0], r0], [e[3], r0], [e[1], r1], [e[2], r1]] as Array<[V3, V3]>) limb(M, a, b, 0.13, 0.13, 4) // end frames
    poly(M, [e[3], e[0], r0], [-F.t[0], -F.t[1], 0]); poly(M, [e[1], e[2], r1], [F.t[0], F.t[1], 0])
  }
  ridge([-31, -18.3], [40.5, -18.3], 3.9); ridge([-45.4, 11.5], [-41.1, -13.5], 3.4); ridge([45.2, -13.5], [41.9, 11.5], 3.4)
  mark('roofs')
  return { S, D, R, M, W, K }
}

if (import.meta.main) {
  for (const detail of [false, true]) {
    const m = buildAlbertinum(detail, process.argv.includes('-v'))
    writeModel(`models/dresden-albertinum${detail ? '.detail' : ''}.glb`, 'dresden-albertinum', [
      { part: m.S, material: finish('sandstone', 0xd8c4a0) },
      { part: m.D, material: finish('sandstone-old', 0x867762) },
      { part: m.R, material: finish('roof-tiles', 0xb0705a) },
      { part: m.M, material: finish('zinc-roof', 0x9aa6ae) },
      { part: m.W, material: { ...PALETTE.window, color: 0x728b90 } },
      { part: m.K, material: finish('bronze', 0x665746) },
    ])
  }
}
