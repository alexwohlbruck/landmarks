/**
 * Saechsisches Staendehaus, Dresden (now the higher regional court). Paul Wallot, 1901-1907.
 *
 * Plan frame: x east and y north before the bearing of 23.2 deg, so the front on
 * Schlossplatz looks to -x. z = m a.s.l. less 111.0; y = 0 is the lowest drawn ground,
 * at the north-east corner. Low and detail come from the same code.
 *
 * Sources
 * - OSM relation/5760 (outline, court, light wells) and way/265962555 (tower).
 * - GeoSN DOM1, DGM1, LoD2, DOP20 (DL-DE-BY-2.0): heights, roof edges, skylights.
 * - Commons photos by Albrecht Voss (near-frontal west front, the main elevation source),
 *   Maksym Kozlenko, Joerg Blobelt, Fred Romero, dronepicr, SchiDD, Leonhard Lenz,
 *   Bybbisch94, Mwintirew and Ralf Roletschek (titles in the catalog entry).
 *
 * Measured: plan; cornice 23.6, parapet 25.1, flat of the roof 32.45, tower base 23.6,
 *   its cornices at about 35.3 and 44.3, dome top about 52; west front's openings from
 *   the frontal photo.
 * Estimated from photos: top of the gable (38), Saxonia (55.8 to the head; DOM1's highest
 *   return is 54.3, LoD2 says 59.9 and is not followed), all windows and dressings of the
 *   south, east and north sides, attic pavilions, reliefs.
 * Ground: Bruehl's Terrace (7.5) meets the building only at the tower. Along the rest of
 *   the north side runs a sunken lane at street level, so that wall is drawn to the
 *   ground; the tower's door stands at terrace level.
 * Weathering: the base sandstone (0xc4b08c) is the Hofkirche's, darker than the batch's;
 *   browner ledges and odd stones, blackened cornice tops, parapets and statues.
 * Invented: the place of each odd stone, poses, windows of court and wells, the windows
 *   at lane level on the north side, backs of the attics, unseen tower chambers.
 * Exaggerated: relief of frames and sills, glazing bars, tower rails; the parapet's scroll reliefs are plain lozenges.
 * Night: from three photos: Schlossplatz front and terrace side floodlit, tower dimmer,
 *   roofs dark, windows dark (a glass* material). No night photo of the south and east
 *   sides was found: they stay dark.
 * Left out: the monument before the portico, lamps, chimneys, lightning rods, wires.
 */
import { Part, type V3 } from './mesh'
import { PALETTE, finish } from './palette'
import { archShape, discShape, face, faceAt, makeKit, offsetLine, orient, poly, rect, rectShape, writeModel, type Face, type Open, type XY } from './dresden-semperoper'

// Heights: z = m a.s.l. less 111.0
const PL = 2.5 // plinth
const LW = [4.2, 7.2], MW = [10.5, 13.4], UW = [16.45, 19.65] // the three window rows of the street fronts
const ST = [14.65, 16.15] // string course between first and second floor
const HL = 20.8 // moulding the window hoods stand on
const CO = [22.3, 23.6], PA = 25.1 // main cornice, parapet
const RZ = 32.45 // the flat on top of the roof
const TE = 7.45 // Bruehl's Terrace before the tower door

// Plan (counter-clockwise, OSM relation 5760, small breaks dropped)
const SW: XY = [-43.45, -22.7], NW: XY = [-43.53, 22.45], SE: XY = [38.38, -36.37], NE: XY = [33.79, 36.33]
const A1: XY = [-21.53, -26.72], A2: XY = [-21.58, -27.35], A3: XY = [11.93, -33.35], A4: XY = [12.04, -32.76], A5: XY = [33.22, -36.42], A6: XY = [33.35, -35.43]
const E1: XY = [39.52, -30.04], E2: XY = [40.03, -30.03], E3: XY = [39.98, -20.46], E4: XY = [39.19, -20.57], E5: XY = [37.85, 13.14], E6: XY = [38.58, 13.33], E7: XY = [37.04, 22.0], E8: XY = [36.07, 22.0]
const N1: XY = [29.8, 35.65], N2: XY = [29.7, 36.19], N3: XY = [22.53, 34.97], N4: XY = [22.62, 34.51], N5: XY = [-10.02, 28.58], N6: XY = [-10.07, 28.86], N7: XY = [-13.49, 28.25]
const T1: XY = [-14.48, 33.58], T2: XY = [-22.25, 32.16], T3: XY = [-21.29, 26.93], W1: XY = [-28.64, 25.65], W2: XY = [-28.56, 25.21]
const PY = -0.13 // axis of the portico
const XU = -44.2 // its upper wall
const UP1: XY = [-43.51, PY + 8.85], UP2: XY = [XU, PY + 8.85], UP3: XY = [XU, PY - 8.85], UP4: XY = [-43.47, PY - 8.85]
/** The curved east wall: a cubic through the four mapped points, one facet per bay. */
const BAYS = 11
const CURVE: XY[] = Array.from({ length: BAYS + 1 }, (_: unknown, i: number): XY => {
  const P: XY[] = [E4, [39.42, -1.46], [38.84, 7.15], E5], y = E4[1] + ((E5[1] - E4[1]) * i) / BAYS
  return [P.reduce((s: number, p: XY, k: number) => s + p[0] * P.reduce((m: number, q: XY, j: number) => (j === k ? m : (m * (y - q[1])) / (p[1] - q[1])), 1), 0), y]
})
const COURT: XY[] = [[-12, -7.76], [9.6, -11.75], [9.75, 11.75], [-11.95, 7.75]]
const WELLS: Array<{ r: XY[]; z: number }> = [
  { r: [[-31.54, 7.01], [-17.47, 6.79], [-18.87, 14.67], [-31.49, 12.41]], z: 4 }, { r: [[-31.69, -12.31], [-18.38, -14.63], [-17.14, -7.38], [-31.63, -7.21]], z: 4 },
  { r: [[14.44, 13.07], [26.89, 15.3], [25.55, 22.6], [13.15, 20.34]], z: 9.9 }, { r: [[13.3, -20.85], [24.42, -22.87], [25.67, -15.67], [14.58, -13.69]], z: 9.9 },
]
const TC: XY = [-18.43, 27.95], TN: XY = [-0.1795, 0.9838] // tower centre and the way its front looks

export function build(detail: boolean) {
  const K = makeKit(detail)
  const { fpoly, wall, cap, prism, extrude, run, lathe, column, archBand, hood, lump, limb, statue, rustic, brackets } = K
  const S = new Part(), W = new Part(), D = new Part(), R = new Part(), G = new Part(), A = new Part()
  const hi = detail

  // ===== helpers =====
  let seed = 11
  const rnd = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647 }
  /** A box on a face whose sides share their corner vertices: soft edges, half the bytes. Thin plates are one quad in the Low model. */
  const sbox = (part: Part, F: Face, s0: number, s1: number, h0: number, h1: number, d0: number, d1: number, skip = 'k') => {
    if (!hi && d1 <= 0.2 && d0 >= 0) { fpoly(part, F, [[s0, h0], [s1, h0], [s1, h1], [s0, h1]], Math.max(d1, 0.06)); return }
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
  type Box4 = [number, number, number, number] // s0 s1 z0 z1
  /** Odd stones: browner and a few black ones in small stepped clusters, 6.5 cm before the wall, clear of `avoid` and of each other. */
  const age = (F: Face, s0: number, s1: number, z0: number, z1: number, avoid: Box4[], per100: number, base: Part = S, d = 0) => {
    const c = hi ? 0.55 : 1.05, used: Box4[] = [...avoid], n = Math.round(((s1 - s0) * (z1 - z0) * per100) / 100 * (hi ? 1 : 0.13))
    for (let k = 0; k < n; k++) {
      const row = Math.floor(rnd() * ((z1 - z0) / c)); let x = s0 + rnd() * (s1 - s0)
      const m = 1 + Math.floor(rnd() * 3.6)
      for (let j = 0; j < m; j++) {
        const w = c * (1.1 + 1.5 * rnd()), a = Math.max(s0 + 0.05, Math.min(s1 - w - 0.05, x - w / 2)), z = z0 + (row + j) * c
        x += (rnd() - 0.5) * 1.6 * c
        if (z + c > z1 || a < s0) continue
        if (used.some(([p, q, u, v]: Box4) => a < q + 0.04 && a + w > p - 0.04 && z < v + 0.02 - 0.03 && z + c > u + 0.01)) continue
        used.push([a, a + w, z, z + c]); const r = rnd()
        fpoly(base === S ? (r < 0.8 ? W : D) : r < 0.45 ? S : D, F, [[a, z], [a + w, z], [a + w, z + c], [a, z + c]], d + 0.065)
      }
    }
  }
  type Win = { s: number; w: number; h0: number; h1: number; arch?: boolean; trim?: 'plain' | 'key' | 'frame' | 'tri' | 'flat' | 'shield' | 'rust' | 'thin' | 'none'; bars?: 'cross' | 'grille' | 'none'; low?: boolean }
  const shape = (o: Win): XY[] => (o.arch ? archShape(o.s, o.w, o.h0, o.h1 - o.w / 2, hi ? 8 : 5) : rectShape(o.s, o.w, o.h0, o.h1))
  /** What surrounds a window: jambs, lintel, key, sill, hood; glazing bars. */
  const dress = (F: Face, o: Win) => {
    const { s, w, h0, h1 } = o, t = o.trim ?? 'plain', L = s - w / 2, Rr = s + w / 2
    if (t === 'tri' || t === 'flat' || t === 'shield') { // hood on its two brackets
      if (hi) { sbox(S, F, L - 0.55, Rr + 0.55, h1 + 0.75, HL, 0, 0.3); }
      if (t === 'tri') { if (hi) { hood(W, F, s, w + 1.7, HL + 0.05, 0.85, 0.55); fpoly(S, F, [[s - w / 2 - 0.35, HL + 0.28], [s + w / 2 + 0.35, HL + 0.28], [s, HL + 0.85]], 0.62) } else fpoly(D, F, [[s - w / 2 - 0.85, HL + 0.1], [s + w / 2 + 0.85, HL + 0.1], [s, HL + 1.15]], 0.3) }
      if (t === 'shield') {
        const p = pt(F, s, 0.25), rot = Math.atan2(F.t[1], F.t[0])
        if (hi) { lump(D, p[0], p[1], HL + 0.75, 0.5, 0.3, 0.7, rot, 7, 4); for (const g of [-1, 1]) { const q = pt(F, s + g * 0.85, 0.2); lump(D, q[0], q[1], HL + 0.42, 0.6, 0.24, 0.32, rot) } } else fpoly(D, F, [[s - 1.2, HL + 0.1], [s + 1.2, HL + 0.1], [s + 0.35, HL + 1.2], [s - 0.35, HL + 1.2]], 0.3)
      }
    }
    if (!hi) return
    const b = t === 'rust' ? 0.62 : 0.32
    if (t === 'rust') {
      const n = Math.round((h1 - h0 + 0.4) / 0.55), c = (h1 - h0 + 0.4) / n
      for (let i = 0; i < n; i++) for (const g of [-1, 1]) { const e = s + g * (w / 2 + 0.03 + b / 2); sbox(i % 3 === 1 ? W : S, F, e - b / 2, e + b / 2, h0 - 0.4 + i * c + 0.04, h0 - 0.4 + (i + 1) * c - 0.04, 0, 0.17) }
      for (let i = 0; i < 5; i++) { const c0 = -1 + 0.4 * i, x0 = s + c0 * (w / 2 + 0.05), x1 = s + (c0 + 0.4) * (w / 2 + 0.05), y0 = s + c0 * (w / 2 + b), y1 = s + (c0 + 0.4) * (w / 2 + b); extrude(i === 2 ? W : S, F, [[x0 + 0.02, h1 + 0.04], [x1 - 0.02, h1 + 0.04], [y1 - 0.03, h1 + (i === 2 ? 1.0 : 0.8)], [y0 + 0.03, h1 + (i === 2 ? 1.0 : 0.8)]], 0, i === 2 ? 0.34 : 0.25, { back: false }) }
    } else if (t === 'thin') {
      fpoly(S, F, rectShape(L - b / 2, b, h0, h1 + b), 0.08); fpoly(S, F, rectShape(Rr + b / 2, b, h0, h1 + b), 0.08); sbox(S, F, L, Rr, h1 + 0.02, h1 + b, 0, 0.1, 'klr'); sbox(W, F, L - b, Rr + b, h0 - 0.28, h0, 0, 0.24)
    } else if (t !== 'none' && !o.arch) {
      sbox(S, F, L - b, L - 0.02, h0, h1 + b, 0, 0.1); sbox(S, F, Rr + 0.02, Rr + b, h0, h1 + b, 0, 0.1); sbox(S, F, L - 0.02, Rr + 0.02, h1 + 0.02, h1 + b, 0, 0.1, 'klr')
      if (t === 'key') { sbox(W, F, s - 0.26, s + 0.26, h1 - 0.05, h1 + 0.85, 0, 0.24) }
      if (t === 'plain' || t === 'key' || t === 'frame') sbox(W, F, L - b - 0.1, Rr + b + 0.1, h0 - 0.3, h0, 0, 0.26)
    } else if (t === 'none') return
    // glazing: cross bars or a grille 8 cm before the pane
    const e = -0.27, bar = (a: number, c: number, z0: number, z1: number) => fpoly(D, F, [[a, z0], [c, z0], [c, z1], [a, z1]], e), top = o.arch ? h1 - o.w / 2 : h1
    if (o.bars === 'grille') for (let i = 1; i <= 4; i++) { const x = L + (w * i) / 5; bar(x - 0.045, x + 0.045, h0, h1) }
    else if (o.bars !== 'none') {
      const zt = h0 + (top - h0) * (o.arch ? 1 : 0.6)
      if (o.arch) for (const g of [-1, 1]) bar(s + g * w * 0.17 - 0.05, s + g * w * 0.17 + 0.05, h0, h1 - 0.18); else bar(s - 0.05, s + 0.05, h0, h1)
      const x = o.arch ? w / 2 - 0.02 : w / 2; for (const [a, c] of o.arch ? [[s - x, s - w * 0.17 - 0.05], [s - w * 0.17 + 0.05, s + w * 0.17 - 0.05], [s + w * 0.17 + 0.05, s + x]] : [[s - x, s - 0.05], [s + 0.05, s + x]]) bar(a, c, zt - 0.06, zt + 0.06)
    }
  }
  /** A wall between two heights with its windows, their dressings and some aged stones. */
  const front = (F: Face, z0: number, z1: number, wins: Win[], o: { s0?: number; s1?: number; age?: number; part?: Part; ageFrom?: number; keep?: Box4[] } = {}) => {
    const s0 = o.s0 ?? 0, s1 = o.s1 ?? F.L, base = o.part ?? S
    wall(base, F, rectShape((s0 + s1) / 2, s1 - s0, z0, z1), wins.map((w: Win): Open => ({ shape: shape(w), depth: 0.35, back: G })))
    wins.forEach((w: Win) => dress(F, w))
    if (o.age !== 0) age(F, s0 + 0.1, s1 - 0.1, Math.max(z0, o.ageFrom ?? PL), z1, wins.map((w: Win): Box4 => [w.s - w.w / 2 - 0.75, w.s + w.w / 2 + 0.75, w.h0 - 0.45, w.h1 + 1.15]).concat(o.keep ?? []), o.age ?? 5, base)
  }
  const line = (...p: XY[]) => p
  const plinth = (l: XY[], z = PL, d = 0.28) => run(W, l, hi ? [[d, 0], [d, z - 0.15], [d - 0.13, z], [0, z]] : [[d, 0], [d, z], [0, z]], { ends: true, back: [[0, 0]] })
  const string = (l: XY[]) => { run(W, l, hi ? [[0, ST[0]], [0.16, ST[0]], [0.16, ST[0] + 0.55], [0.1, ST[0] + 0.6], [0.1, ST[1] - 0.4], [0.42, ST[1] - 0.18]] : [[0, ST[0]], [0.35, ST[1] - 0.3]], { back: [[0, ST[1] - (hi ? 0.18 : 0.3)]] }); run(D, l, hi ? [[0.42, ST[1] - 0.18], [0.42, ST[1]], [0, ST[1] + 0.05]] : [[0.35, ST[1] - 0.3], [0.35, ST[1]], [0, ST[1]]], { back: [[0, ST[1] - (hi ? 0.18 : 0.3)]] }) }
  const sill = (l: XY[]) => { if (hi) run(W, l, [[0, HL - 0.12], [0.3, HL], [0.3, HL + 0.1], [0, HL + 0.14]]) }
  /** The big cornice: bed moulding, dentil blocks, dark weathered crown. */
  const cornice = (l: XY[]) => {
    if (hi) run(S, l, [[0, CO[0] - 0.3], [0.18, CO[0] - 0.15], [0.18, CO[0] + 0.45], [0, CO[0] + 0.45]], { closed: true })
    run(W, l, hi ? [[0, CO[0] + 0.45], [0.8, CO[0] + 0.5], [0.8, CO[1] - 0.5]] : [[0, CO[0] + 0.1], [1.0, CO[0] + 0.7]], { closed: true })
    run(D, l, hi ? [[0.8, CO[1] - 0.5], [1.05, CO[1] - 0.12], [1.05, CO[1]], [-0.55, CO[1] + 0.02]] : [[1.0, CO[0] + 0.7], [1.0, CO[1]], [-0.55, CO[1]]], { closed: true })
  }
  /** The solid parapet; on the show fronts with posts and scrolled relief panels between them. */
  const parapet = (l: XY[], rich: boolean) => {
    run(D, l, [[0.1, CO[1]], [0.1, PA], [-0.5, PA], [-0.5, CO[1] - 0.2]], {})
    if (rich && hi) for (let i = 0; i < l.length - 1; i++) {
      const F = face(l[i], l[i + 1]); if (F.L < 2) continue
      const n = Math.max(1, Math.round(F.L / 4.1)), p = F.L / n
      for (let k = 0; k <= n; k++) { const s = Math.max(0.5, Math.min(F.L - 0.5, k * p)); sbox(D, F, s - 0.5, s + 0.5, CO[1], PA + 0.08, 0.1, 0.3); fpoly(D, F, [[s - 0.5, PA - 0.02], [s + 0.5, PA - 0.02], [s + 0.5, PA + 0.08], [s - 0.5, PA + 0.08]], 0.1, -1) }
      for (let k = 0; k < n; k++) {
        const c = (k + 0.5) * p; fpoly(W, F, rectShape(c, p - 1.5, CO[1] + 0.3, PA - 0.25), 0.17)
for (const q of [-1, 0, 1]) { const e = (p - 1.6) / 3, m = c + q * e, z = (CO[1] + PA) / 2 + 0.02; fpoly(D, F, [[m - e * 0.46, z], [m - e * 0.2, z - 0.3], [m + e * 0.2, z - 0.3], [m + e * 0.46, z], [m + e * 0.2, z + 0.3], [m - e * 0.2, z + 0.3]], 0.235) }
      }
    }
  }
  const three = [3.47, 7.49, 11.5]
  const rows = (cs: number[], w = 1.75, hoods: Array<'tri' | 'flat' | 'shield' | 'frame'> = [], o: { grille?: boolean; rust?: boolean } = {}) => ({
    lo: [...cs.map((s: number): Win => ({ s, w, h0: LW[0], h1: LW[1], trim: o.rust ? 'rust' : 'key', bars: o.grille === false ? 'cross' : 'grille' })), ...cs.map((s: number): Win => ({ s, w, h0: MW[0], h1: MW[1], trim: o.rust ? 'rust' : 'plain' }))],
    up: cs.map((s: number, i: number): Win => ({ s, w, h0: UW[0], h1: UW[1], trim: hoods[i] ?? 'flat' })),
  })

  // ===== west front, Schlossplatz =====
  for (const [a, b, flip] of [[NW, UP1, false], [UP4, SW, true]] as Array<[XY, XY, boolean]>) {
    const F = face(a, b), cs = flip ? three.map((s: number) => F.L - s) : three, r = rows(cs, 1.75, ['tri', 'shield', 'tri'])
    front(F, 0, ST[0] + 0.1, r.lo, { age: 7 }); front(F, ST[1] - 0.1, CO[0] + 0.1, r.up, { ageFrom: ST[1] + 0.1 })
  }
  { // the portico: engaged Tuscan columns in pairs, the big arch with the door aedicule, statues above
    const X = -45.04, FB = face([X, PY + 8.85], [X, PY - 8.85]), c = 8.85
    for (const g of [-1, 1]) {
      const s0 = c + g * 6.05 - 2.8, s1 = c + g * 6.05 + 2.8, sm = c + g * 6.24
      front(FB, 0, 13.0, [{ s: sm, w: 1.3, h0: 4.2, h1: 7.3, trim: 'key', bars: 'grille' }], { s0, s1, age: 3 })
      for (const q of [s0, s1]) { const out = q === s0 ? -1 : 1, from = pt(FB, q, 0), back: XY = [Math.abs(q - c) > 5 ? -43.5 : -44.5, from[1]], H = out < 0 ? face(back, from) : face(from, back); fpoly(S, H, rectShape(H.L / 2, H.L, 0, 13.0)) }
      if (hi) sbox(W, FB, s0, s1, 10.3, 10.7, 0, 0.22)
      const P0 = pt(FB, s0, 0), P1 = pt(FB, s1, 0), in0: XY = [Math.abs(s0 - c) > 5 ? -43.6 : -44.45, P0[1]], in1: XY = [Math.abs(s1 - c) > 5 ? -43.6 : -44.45, P1[1]], ln = line(in0, P0, P1, in1)
      for (const k of [4.73, 7.93]) {
        const q = c + g * k, p = pt(FB, q, 0.12)
        sbox(W, FB, q - 0.85, q + 0.85, 0, PL + 0.1, 0, 0.95, 'kb')
        if (hi) { lathe(S, p[0], p[1], [[0.78, PL + 0.1], [0.78, PL + 0.35], [0.66, PL + 0.6], [0.62, 7.5], [0.54, 12.55], [0.66, 12.8]], 12, { top: false }); sbox(S, FB, q - 0.78, q + 0.78, 12.8, 13.1, 0, 0.92) } else lathe(S, p[0], p[1], [[0.66, PL + 0.1], [0.58, 13.0]], 6, { top: false })
      }
      // entablature over the pair, with triglyph blocks and a ledge for the statues
      run(S, ln, hi ? [[0, 12.95], [0.85, 12.95], [0.85, 13.7], [0.78, 13.8], [0.78, 15.0]] : [[0, 12.95], [0.8, 12.95], [0.8, 15.0]], { back: [[0, 15.0]] })
      run(W, ln, hi ? [[0.78, 15.0], [1.35, 15.3], [1.35, 15.65], [1.45, 15.8], [1.45, 16.1], [-0.1, 16.2]] : [[0.8, 15.0], [1.45, 15.5], [1.45, 16.1], [-0.1, 16.2]], { back: [[-0.1, 15]] })
      if (hi) for (const k of [3.75, 4.73, 5.7, 6.95, 7.93]) sbox(S, off(FB, 0.78), c + g * k - 0.28, c + g * k + 0.28, 13.85, 14.95, 0, 0.13)
      cap(W, [[-43.6, FB.a[1] - s0], [X - 0.05, FB.a[1] - s0], [X - 0.05, FB.a[1] - s1], [-43.6, FB.a[1] - s1]], 16.2)
      for (const k of [4.73, 7.93]) { const p = pt(FB, c + g * k, 0.45); sbox(D, FB, c + g * k - 0.42, c + g * k + 0.42, 16.15, 16.75, 0, 0.9, 'b'); statue(D, p[0], p[1], 16.7, 3.5, Math.PI, { pose: k > 6 ? 'raise' : 'stand', side: g > 0 ? 1 : -1 }) }
    }
    // centre: arch wall, niche behind it, lunette, pedimented door on two columns
    const FA = face([-44.5, PY + 3.25], [-44.5, PY - 3.25]), m = 3.25, aw = 5.5, spr = 10.6
    wall(S, FA, rectShape(m, 6.5, 0, 16.3), [{ shape: archShape(m, aw, 1.95, spr, hi ? 12 : 6), depth: 1.3, back: S, cut: true }])
    archBand(S, FA, m, aw, spr, 0.75, 0.2, { n: hi ? 12 : 6 })
    if (hi) for (const g of [-1, 1]) sbox(W, FA, m + g * 2.98 - 0.27, m + g * 2.98 + 0.27, 10.25, 10.62, 0, 0.3)
    const FI = off(FA, -1.3)
    { const sh = archShape(m, 3.9, 10.75, 11.35, hi ? 10 : 6); fpoly(G, FI, sh, 0.07); if (hi) for (const q of [-1.1, -0.35, 0.35, 1.1]) fpoly(D, FI, rectShape(m + q, 0.12, 10.75, 11.3 + Math.sqrt(1.95 ** 2 - q * q) - 0.05), 0.14) }
    // segmental cornice over the arch and its mask
    { const seg = (r: number, w: number): XY[] => Array.from({ length: hi ? 9 : 5 }, (_: unknown, i: number): XY => { const u = (2 * i) / (hi ? 8 : 4) - 1; return [m + u * w, 15.35 + r * (1 - u * u) ] }), lo = seg(0.95, 3.25), up = lo.map(([a, b]: XY): XY => [a, b + 0.55]); extrude(W, FA, [...lo, ...up.reverse()], -0.3, 0.75, { back: false }) }
    { const p = pt(FA, m, 0.3); if (hi) { lump(S, p[0], p[1], 15.0, 0.35, 0.5, 0.7, 0, 8, 4); for (const g of [-1, 1]) lump(S, p[0], p[1] + g * 0.95, 15.0, 0.2, 0.75, 0.42, 0, 6, 3) } else fpoly(W, FA, discShape(m, 15.0, 0.7, 6), 0.32) }
    fpoly(D, FI, rectShape(m, 2.1, 2.1, 6.1), 0.08); if (hi) { fpoly(W, FI, rectShape(m, 0.08, 2.1, 6.1), 0.145); for (let i = 0; i < 4; i++) for (const g of [-1, 1]) sbox(W, FI, m + g * 0.52 - 0.27, m + g * 0.52 + 0.27, 2.45 + i * 0.93, 3.0 + i * 0.93, 0.08, 0.17) }
    sbox(W, FI, m - 1.05, m + 1.05, 6.15, 7.2, 0, 0.14)
    for (const g of [-1, 1]) { const p = pt(FI, m + g * 1.95, 0.75); sbox(W, FI, m + g * 1.95 - 0.55, m + g * 1.95 + 0.55, 2.0, 2.7, 0, 1.25, 'kb'); column(S, p[0], p[1], 0.4, 2.7, 7.6, { rot: 0 }) }
    sbox(S, FI, m - 2.45, m + 2.45, 7.6, 8.9, 0, 1.2, 'kt')
    extrude(W, FI, [[m - 2.72, 8.9], [m + 2.72, 8.9], [m + 2.72, 9.15], [m, 10.35], [m - 2.72, 9.15]], 0, 1.4, { back: false }); if (hi) fpoly(S, FI, [[m - 1.7, 9.15], [m + 1.7, 9.15], [m, 9.92]], 1.47)
    for (let i = 0; i < (hi ? 4 : 2); i++) { const n = hi ? 4 : 2, z = 2.05 - (i * 0.85) / n; run(W, line([-44.4, PY + 3.0], [-44.5 - 0.4 - i * 0.38 * (4 / n), PY + 3.0], [-44.5 - 0.4 - i * 0.38 * (4 / n), PY - 3.0], [-44.4, PY - 3.0]), [[0, 0], [0, z]], { ends: false }); cap(W, rect(-44.5 - 0.4 - i * 0.38 * (4 / n), i ? -44.5 - 0.4 - (i - 1) * 0.38 * (4 / n) : -43.25, PY - 3.0, PY + 3.0), z) }
    // upper storey: triple window, side windows, four pilasters
    const FU = face(UP2, UP3)
    const big: Win[] = [-1.55, 0, 1.55].map((q: number): Win => ({ s: c + q, w: q ? 0.95 : 1.6, h0: 16.7, h1: 21.1, trim: 'none' }))
    front(FU, 16.0, CO[0] + 0.5, [...big, ...[-6.33, 6.33].map((q: number): Win => ({ s: c + q, w: 1.35, h0: 16.95, h1: 20.2, trim: 'frame' }))], { age: 3, ageFrom: 20.9 })
    if (hi) {
      sbox(S, FU, c - 2.55, c - 2.08, 16.6, 21.7, 0, 0.16); sbox(S, FU, c + 2.08, c + 2.55, 16.6, 21.7, 0, 0.16); sbox(S, FU, c - 2.08, c + 2.08, 21.14, 21.7, 0, 0.16, 'klr')
      for (const q of [-1.55, 0, 1.55]) { fpoly(D, FU, rectShape(c + q, q ? 0.95 : 1.6, 18.95, 19.08), -0.27); fpoly(D, FU, rectShape(c + q, 0.1, 16.7, 18.95), -0.27); fpoly(D, FU, rectShape(c + q, 0.1, 19.08, 21.1), -0.27) }
      const p = pt(FU, c, 0.3); lump(D, p[0], p[1], 22.2, 0.35, 0.55, 0.75, 0, 7, 4); for (const g of [-1, 1]) lump(W, p[0] + 0.08, p[1] + g * 1.1, 21.95, 0.2, 0.75, 0.25)
    } else fpoly(D, FU, discShape(c, 22.0, 0.7, 6), 0.3)
    for (const g of [-1, 1]) for (const k of [4.73, 7.93]) { const q = c + g * k; sbox(S, FU, q - 0.55, q + 0.55, 16.2, 21.7, 0, 0.34, 'kt'); if (hi) extrude(W, FU, [[q - 0.55, 21.7], [q + 0.55, 21.7], [q + 0.78, CO[0] + 0.35], [q - 0.78, CO[0] + 0.35]], 0, 0.42, { back: false }); else sbox(W, FU, q - 0.7, q + 0.7, 21.7, CO[0] + 0.4, 0, 0.36) }
    for (const [a, b] of [[UP1, UP2], [UP3, UP4]] as Array<[XY, XY]>) { const H = face(a, b); fpoly(S, H, rectShape(H.L / 2, H.L, 15.9, CO[0] + 0.5)) }
    // attic plinth and the great scrolled gable
    const FC = face([XU - 0.3, PY + 8.8], [XU - 0.3, PY - 8.8]), k = 8.8
    prism(D, rect(XU - 0.3, XU + 1.9, PY - 8.8, PY + 8.8), CO[1] - 0.1, 25.9); if (hi) for (const g of [-1, 1]) { sbox(D, FC, k + g * 6.4 - 2.3, k + g * 6.4 + 2.3, CO[1], 25.75, 0, 0.3); sbox(W, FC, k + g * 6.4 - 2.0, k + g * 6.4 + 2.0, 24.2, 25.4, 0.3, 0.4) } ; if (hi) sbox(W, FC, k - 3.9, k + 3.9, 24.2, 25.4, 0, 0.12)
    const B = face([XU + 0.1, PY + 4.28], [XU + 0.1, PY - 4.28]), h = 4.28, bk = 1.7
    K.fbox(W, B, 0, 2 * h, 25.85, 31.4, -bk, 0, 'b')
    for (const g of [-1, 1]) {
      sbox(D, B, h + g * 3.1 - 1.0, h + g * 3.1 + 1.0, 25.9, 31.4, 0, hi ? 0.2 : 0.08, 'kb'); if (hi) { sbox(W, B, h + g * 3.1 - 0.35, h + g * 3.1 + 0.35, 26.6, 30.6, 0.2, 0.28); }
      extrude(D, B, ([[h + g * 4.28, 25.9], [h + g * 6.1, 25.9], [h + g * 5.2, 26.9], [h + g * 4.7, 28.4], [h + g * 4.55, 30.4], [h + g * 4.28, 30.6]] as XY[]), -1.2, -0.25)
    }
    run(D, line([XU + 1.8, PY + h], [XU + 0.1, PY + h], [XU + 0.1, PY - h], [XU + 1.8, PY - h]), hi ? [[0, 31.3], [0.25, 31.4], [0.35, 31.7], [0.95, 31.8], [0.95, 32.15], [-0.4, 32.2]] : [[0, 31.3], [0.95, 31.8], [0.95, 32.15], [-0.4, 32.2]], { ends: true })
    cap(D, rect(XU + 0.2, XU + 1.8, PY - h, PY + h), 32.18); poly(D, [[XU + 1.8, PY - h - 0.02, 31.42], [XU + 1.8, PY + h + 0.02, 31.42], [XU + 1.8, PY + h + 0.02, 32.18], [XU + 1.8, PY - h - 0.02, 32.18]], [1, 0, 0])
    { const n = hi ? 12 : 4, arc = (w: number, z: number, r: number): XY[] => Array.from({ length: n + 1 }, (_: unknown, i: number): XY => { const u = 1 - (2 * i) / n; return [h + u * w, z + r * (1 - u * u)] })
      extrude(D, B, [...arc(5.25, 32.15, 2.45), ...arc(4.95, 32.05, 2.1).reverse()], -1.5, 0.95, { back: true }); extrude(W, B, [[h - 4.6, 32.1], [h + 4.6, 32.1], ...arc(4.6, 32.2, 2.0)], -1.3, 0.3, { back: true }) }
    // the crowning block with its figures, and the coat of arms below it
    K.fbox(D, B, h - 1.95, h + 1.95, 31.9, 36.9, -1.2, 0.55, ''); extrude(D, B, [[h - 1.95, 36.9], [h + 1.95, 36.9], [h + 1.3, 37.7], [h + 0.5, 38.1], [h - 0.5, 38.1], [h - 1.3, 37.7]], -1.2, 0.55)
    for (const q of [-1.15, 0, 1.15]) { const p = pt(B, h + q, hi ? 0.7 : 0.4); statue(hi ? W : D, p[0], p[1], 32.4 + (q ? 0 : 0.2), hi ? 3.7 : 3.6, Math.PI, { pose: q ? 'stand' : 'raise', side: q > 0 ? -1 : 1 }) }
    if (hi) { const p = pt(B, h, 0.65); sbox(D, B, h - 1.7, h + 1.7, 31.9, 32.45, 0.55, 1.15, 'k'); lump(D, p[0] + 0.3, p[1], 38.3, 0.4, 0.45, 0.45); for (const q of [-1.6, 1.6]) lump(D, p[0], p[1] + q, 36.9, 0.5, 0.45, 0.5) }
    { const sh: XY[] = [[h - 1.15, 30.6], [h - 1.2, 28.3], [h - 0.7, 27.5], [h, 27.1], [h + 0.7, 27.5], [h + 1.2, 28.3], [h + 1.15, 30.6]]; extrude(D, B, sh, 0, 0.3, { back: false }); if (hi) { fpoly(W, B, sh.map(([a, z]: XY): XY => [h + (a - h) * 0.75, 29 + (z - 29) * 0.75]), 0.38); for (const g of [-1, 1]) for (const [q, z, r] of [[1.55, 30.3, 0.5], [1.6, 29.1, 0.42], [1.45, 27.9, 0.45], [0.7, 26.9, 0.4]]) { const p = pt(B, h + g * q, 0.2); lump(D, p[0], p[1], z, 0.3, r, 0.55) } ; const p = pt(B, h, 0.25); lump(D, p[0], p[1], 31.0, 0.4, 0.9, 0.45, 0, 8) } }
    // reclining groups on either side
    for (const g of [-1, 1]) {
      const at = (q: number, d: number): XY => pt(B, h + g * q, d)
      const p = at(7.2, -0.4), q = at(5.3, -0.4); statue(D, p[0], p[1], 25.85, 3.6, Math.PI + g * 0.5, { pose: 'seat', side: g > 0 ? -1 : 1 }); statue(D, q[0], q[1], 25.85, 2.6, Math.PI - g * 0.4, { pose: 'seat', side: 1 })
      if (hi) { const a = at(6.3, -0.3); lump(D, a[0], a[1], 26.5, 0.55, 1.2, 0.65, 0, 7, 4); const b = at(8.1, -0.5); lump(D, b[0], b[1], 27.0, 0.5, 0.6, 1.1); lump(D, b[0] + 0.1, b[1], 28.4, 0.4, 0.5, 0.5) }
    }
    // barrel roof behind the gable, its dark wall below
    { const n = hi ? 10 : 4, x0 = XU + 1.75, x1 = -34.8, Y = 4.6, pr = Array.from({ length: n + 1 }, (_: unknown, i: number): XY => { const t = (Math.PI * i) / n; return [PY - Y * Math.cos(t), 29.8 + 2.3 * Math.sin(t)] })
      for (let i = 0; i < n; i++) poly(i > 1 && i < n - 2 && hi ? G : R, [[x0, ...pr[i]], [x1, ...pr[i]], [x1, ...pr[i + 1]], [x0, ...pr[i + 1]]] as V3[], [0, pr[i][0] + pr[i + 1][0] - 2 * PY, 3])
      poly(D, pr.map(([y, z]: XY): V3 => [x0 + 0.01, y, z]), [-1, 0, 0]); poly(R, pr.map(([y, z]: XY): V3 => [x1, y, z]), [1, 0, 0])
      for (const g of [-1, 1]) poly(R, [[x0, PY + g * Y, 23.6], [x1, PY + g * Y, 23.6], [x1, PY + g * Y, 29.8], [x0, PY + g * Y, 29.8]], [0, g, 0]); poly(D, [[x0 + 0.01, PY - Y, 23.6], [x0 + 0.01, PY + Y, 23.6], [x0 + 0.01, PY + Y, 29.8], [x0 + 0.01, PY - Y, 29.8]], [-1, 0, 0]) }
  }
  // corner obelisks
  for (const [p, q] of [[NW, [1, -1]], [SW, [1, 1]]] as Array<[XY, XY]>) {
    const x = p[0] + 0.55 * q[0] - 0.1, y = p[1] + 0.55 * q[1]
    K.box(D, x - 0.75, x + 0.75, y - 0.75, y + 0.75, CO[1], PA + 0.25, 'b')
    lathe(q[1] < 0 ? S : D, x, y, hi ? [[0.95, PA + 0.2], [0.8, PA + 0.55], [0.52, PA + 1.1], [0.4, PA + 3.0], [0.4, PA + 3.3], [0.68, PA + 3.45], [0.68, PA + 3.7]] : [[0.95, PA + 0.2], [0.45, PA + 1.3], [0.42, PA + 3.2], [0.66, PA + 3.6]], 4, {})
    lathe(D, x, y, [[0.4, PA + (hi ? 3.7 : 3.6)], [0.42, PA + 4.3], [0.12, PA + 4.75], [0, PA + 5.0]], hi ? 7 : 4, {})
  }

  // ===== south front, Augustusstrasse =====
  const five = (F: Face, first: number) => {
    const cs = [0, 1, 2, 3, 4].map((i: number) => first + 4.05 * i), r = rows(cs, 1.75, ['tri', 'flat', 'tri', 'flat', 'tri'], { grille: false })
    front(F, 0, ST[0] + 0.1, r.lo, { age: 7 }); front(F, ST[1] - 0.1, CO[0] + 0.1, r.up, { ageFrom: ST[1] + 0.1 })
  }
  five(face(SW, A1), 3.1); five(face(A4, A5), 2.65)
  fpoly(S, face(A1, A2), rectShape(face(A1, A2).L / 2, face(A1, A2).L, 0, CO[1])); fpoly(S, face(A3, A4), rectShape(face(A3, A4).L / 2, face(A3, A4).L, 0, CO[1])); fpoly(S, face(A5, A6), rectShape(face(A5, A6).L / 2, face(A5, A6).L, 0, CO[1]))
  {
    const F = face(A2, A3), c = F.L / 2, tq = 13.7, lowS = [-tq, -9.1, -4.7, 4.7, 9.1, tq].map((q: number) => c + q)
    const r = rows(lowS, 1.8, [], { rust: true, grille: false })
    front(F, 0, ST[0] + 0.1, [...r.lo, { s: c, w: 1.7, h0: 9.95, h1: 13.2, trim: 'none' }, { s: c, w: 2.9, h0: 1.95, h1: 7.1, arch: true, trim: 'none', bars: 'none' }], { age: 5 })
    front(F, ST[1] - 0.1, CO[0] + 0.1, [...[-4.2, 0, 4.2].map((q: number): Win => ({ s: c + q, w: 1.9, h0: UW[0], h1: UW[1], trim: 'frame' })), ...[-8.5, 8.5].map((q: number): Win => ({ s: c + q, w: 1.35, h0: UW[0], h1: UW[1], trim: 'frame' })), ...[-tq, tq].map((q: number): Win => ({ s: c + q, w: 1.7, h0: UW[0], h1: UW[1], trim: 'none' }))], { ageFrom: 20.9 })
    // portal: two atlantes on pedestals carry the balcony
    fpoly(D, F, rectShape(c, 2.8, 1.97, 5.0), hi ? -0.25 : 0.12); if (hi) { fpoly(W, F, rectShape(c, 0.09, 1.97, 5.0), -0.18); fpoly(W, F, rectShape(c, 2.8, 5.0, 5.2), -0.2); for (const q of [-0.7, 0, 0.7]) fpoly(D, F, rectShape(c + q, 0.09, 5.2, 5.6 + Math.sqrt(1.42 ** 2 - q * q)), -0.27); for (const g of [-1, 1]) for (const [a, b] of [[2.4, 3.2], [3.45, 4.6]]) sbox(W, F, c + g * 0.68 - 0.45, c + g * 0.68 + 0.45, a, b, -0.25, -0.17) }
    archBand(S, F, c, 2.9, 5.65, 0.5, 0.25, { n: hi ? 10 : 5 }); if (hi) for (const g of [-1, 1]) sbox(S, F, c + g * 1.7 - 0.24, c + g * 1.7 + 0.24, 1.9, 5.65, 0, 0.25, 'kb')
    for (const g of [-1, 1]) {
      const q = c + g * 2.55, p = pt(F, q, 0.6); sbox(W, F, q - 0.6, q + 0.6, 0, 4.35, 0, 1.15, 'kb')
      statue(S, p[0], p[1], 4.3, 4.0, Math.atan2(F.o[1], F.o[0]), { side: g > 0 ? 1 : -1 }); sbox(S, F, q - 0.5, q + 0.5, 8.1, 8.75, 0, 1.1, 'kt')
      sbox(W, F, q - 0.5, q + 0.5, 9.85, 10.95, 0.2, 1.4, 'b'); const u = pt(F, q, 0.8); lump(D, u[0], u[1], 11.2, 0.3, 0.3, 0.3)
    }
    if (hi) { const p = pt(F, c, 0.35), rot = Math.atan2(F.t[1], F.t[0]); lump(S, p[0], p[1], 7.75, 0.6, 0.4, 0.6, rot, 8, 4); for (const g of [-1, 1]) { const u = pt(F, c + g * 1.25, 0.25); lump(S, u[0], u[1], 7.75, 0.75, 0.25, 0.3, rot) } }
    K.fbox(D, F, c - 3.35, c + 3.35, 8.7, 9.35, 0, 1.55, 'k'); K.fbox(W, F, c - 3.15, c + 3.15, 9.35, 9.9, 0, 1.4, 'kb')
    if (hi) { sbox(D, F, c - 2.05, c + 2.05, 10.85, 10.95, 1.1, 1.2, ''); for (let i = 0; i < 13; i++) sbox(D, F, c - 1.92 + i * 0.32 - 0.035, c - 1.92 + i * 0.32 + 0.035, 9.9, 10.85, 1.12, 1.18, 'ktb') } else fpoly(D, F, rectShape(c, 4.1, 9.9, 10.9), 1.3)
    // balcony window and its bowed hood
    for (const g of [-1, 1]) sbox(S, F, c + g * 1.35 - 0.42, c + g * 1.35 + 0.42, 9.9, 14.9, 0, 0.3)
    extrude(D, F, [[c - 2.1, 14.75], [c + 2.1, 14.75], [c + 2.1, 15.1], [c + 1.2, 15.75], [c, 16.0], [c - 1.2, 15.75], [c - 2.1, 15.1]], 0, 0.95, { back: false })
    if (hi) { const p = pt(F, c, 0.25), rot = Math.atan2(F.t[1], F.t[0]); lump(S, p[0], p[1], 14.1, 0.42, 0.35, 0.6, rot, 8, 4); fpoly(D, F, rectShape(c, 1.7, 11.95, 12.05), -0.27); fpoly(D, F, rectShape(c, 0.1, 9.95, 11.95), -0.27); fpoly(D, F, rectShape(c, 0.1, 12.05, 13.2), -0.27) }
    for (let i = 0; i < (hi ? 4 : 2); i++) { const n = hi ? 4 : 2, d = 0.5 + ((i + 1) * 1.4) / n, z = 1.95 - (i * 1.05) / n; sbox(W, F, c - 1.9, c + 1.9, 0, z, i ? 0.5 + (i * 1.4) / n - 0.01 : 0, d, 'kb') }
    // quoins of the end bays, block frames of their upper windows, pilasters on consoles
    for (const g of [-1, 1]) {
      const e = c + g * tq
      for (const q of [-1, 1]) { const x = e + q * 2.55; if (hi) rustic(S, F, x - 0.72, x + 0.72, PL + 0.1, ST[0] - 0.1, { soft: true, course: 0.62, d: 0.25, joint: 0.1 }); else sbox(S, F, x - 0.7, x + 0.7, PL, ST[0], 0, 0.2) }
      for (const q of [-1, 1]) sbox(S, F, e + q * 2.75 - 0.55, e + q * 2.75 + 0.55, ST[1], CO[0], 0, 0.25, 'ktb')
      if (hi) for (const q of [-1, 1]) for (const z of [17.1, 18.9]) sbox(W, F, e + q * 1.35 - 0.45, e + q * 1.35 + 0.45, z, z + 0.95, 0, 0.4)
      if (hi) { sbox(W, F, e - 1.75, e + 1.75, 19.75, 20.35, 0, 0.42); extrude(D, F, [[e - 2.0, 20.5], [e + 2.0, 20.5], [e + 1.7, 21.0], [e + 0.9, 21.4], [e + 0.9, 22.1], [e - 0.9, 22.1], [e - 0.9, 21.4], [e - 1.7, 21.0]], 0, 0.6, { back: false }) } else fpoly(D, F, [[e - 1.9, 20.2], [e + 1.9, 20.2], [e, 21.8]], 0.4)
    }
    for (const q of [-6.3, -2.1, 2.1, 6.3]) { sbox(S, F, c + q - 0.45, c + q + 0.45, ST[1], 20.6, 0, 0.2, 'kt'); sbox(D, F, c + q - 0.55, c + q + 0.55, 20.6, CO[0] + 0.5, 0, 0.5, 'kt') }
    if (hi) for (const q of [-4.2, 0, 4.2]) sbox(W, F, c + q - 0.55, c + q + 0.55, 20.45, 21.35, 0, 0.3)
    // pediment between the two attic pavilions
    const pw = 8.15, z = CO[1] - 0.05, ap = 27.0
    extrude(W, F, [[c - pw, z + 0.08], [c + pw, z + 0.08], [c, ap]], -2.8, 0.1); extrude(D, F, [[c - pw - 0.6, z], [c - pw + 0.5, z], [c, ap - 0.3], [c + pw - 0.5, z], [c + pw + 0.6, z], [c, ap + 0.35]], -3, 0.85, { back: false })
    if (hi) { const p = pt(F, c, 0.25), rot = Math.atan2(F.o[1], F.o[0]); statue(D, p[0], p[1], 23.7, 2.5, rot, { pose: 'seat' }); for (const g of [-1, 1]) { const u = pt(F, c + g * 1.8, 0.2); lump(D, u[0], u[1], 24.1, 0.3, 1.4, 0.5, rot) } } else fpoly(D, F, [[c - 2.4, 23.7], [c + 2.4, 23.7], [c, 25.8]], 0.4)
    { const a = F.P(c - pw - 0.6, z, 0.7), b = F.P(c + pw + 0.6, z, 0.7), t = F.P(c, ap + 0.35, 0.7), t2 = F.P(c, ap + 0.35, -4.2), a2 = F.P(c - pw - 0.6, z, -4.2), b2 = F.P(c + pw + 0.6, z, -4.2); const up = (v: V3): V3 => [v[0], v[1], v[2] + 0.06]; poly(R, [a, t, t2, a2].map(up), [F.t[0] * -0.4, F.t[1] * -0.4, 1]); poly(R, [t, b, b2, t2].map(up), [F.t[0] * 0.4, F.t[1] * 0.4, 1]) }
    for (const g of [-1, 1]) { // attic pavilions
      const e = c + g * tq, h = 3.3, H = off(F, -0.15), z0 = CO[1] - 0.05, z1 = 29.6
      const opens = [-1.35, 0, 1.35].map((q: number): Open => ({ shape: rectShape(e + q, 0.9, 25.6, 28.6), depth: 0.6, back: D }))
      wall(W, H, rectShape(e, 2 * h, z0, z1), opens); age(H, e - h + 0.1, e + h - 0.1, z0 + 0.2, z1, [[e - 2.1, e + 2.1, 25.4, 28.8]], 14, W)
      const ring = [pt(H, e - h, 0), pt(H, e + h, 0), pt(H, e + h, -7), pt(H, e - h, -7)]
      for (const i of [1, 2, 3]) { const X = face(ring[i], ring[(i + 1) % 4]); fpoly(i === 2 ? R : D, X, rectShape(X.L / 2, X.L, z0, z1)) }
      run(D, ring, hi ? [[0, z1 - 0.1], [0.3, z1], [0.3, z1 + 0.45], [0.85, z1 + 0.65], [0.85, z1 + 1.1], [0.7, z1 + 1.15]] : [[0, z1 - 0.1], [0.85, z1 + 0.65], [0.85, z1 + 1.1], [0.7, z1 + 1.15]], { closed: true })
      brackets(W, [ring[0], ring[1]], z1 + 0.02, z1 + 0.6, 0.25, 0.7, 0.8, 0.32)
      const o = offsetLine(ring, 0.7, true), top: V3[] = [F.P(e, 31.9, -3.0), F.P(e, 31.9, -4.6)], q = o.map(([x, y]: XY): V3 => [x, y, z1 + 1.15])
      poly(R, [q[0], q[1], top[0]], [F.o[0], F.o[1], 2]); poly(R, [q[1], q[2], top[1], top[0]], [F.t[0], F.t[1], 2]); poly(R, [q[2], q[3], top[1]], [-F.o[0], -F.o[1], 2]); poly(R, [q[3], q[0], top[0], top[1]], [-F.t[0], -F.t[1], 2])
    }
  }
  { // south-east corner bay with its side door
    const F = face(A6, SE), s = 2.2
    front(F, 0, ST[0] + 0.1, [{ s, w: 1.7, h0: MW[0], h1: MW[1], trim: 'plain' }], { age: 6, keep: [[s - 1.5, s + 1.5, 0, 7]] }); front(F, ST[1] - 0.1, CO[0] + 0.1, [{ s, w: 1.7, h0: UW[0], h1: UW[1], trim: 'flat' }], { ageFrom: 16.3 })
    fpoly(D, F, rectShape(s, 1.5, 1.7, 4.9), 0.08); extrude(W, F, [[s - 1.1, 4.95], [s + 1.1, 4.95], [s + 1.1, 5.3], [s - 1.1, 5.3]], 0, 0.3, { back: false }); fpoly(D, F, archShape(s, 1.8, 5.3, 5.6, hi ? 8 : 5), 0.08); archBand(S, F, s, 1.8, 5.6, 0.35, 0.16, { n: hi ? 8 : 5 })
    if (hi) for (const g of [-1, 1]) sbox(S, F, s + g * 0.98 - 0.2, s + g * 0.98 + 0.2, 1.7, 4.95, 0, 0.16, 'kb')
    for (let i = 0; i < (hi ? 3 : 1); i++) sbox(W, F, s - 1.2, s + 1.2, 0, 1.7 - i * 0.28, i * 0.35, 0.8 + i * 0.35, 'kb')
  }

  // ===== east side, Bruehlsche Gasse =====
  const blank = (a: XY, b: XY, p = 9) => { const F = face(a, b); front(F, 0, ST[0] + 0.1, [], { age: p }); front(F, ST[1] - 0.1, CO[0] + 0.1, [], { age: p, ageFrom: ST[1] + 0.1 }) }
  blank(SE, E1); blank(NE, N1)
  const sidePav = (a: XY, b: XY) => {
    const F = face(a, b), c = F.L / 2, W3: Win[] = [[3.2, 5.3], [7.7, 10.4], [12.6, 15.4]].map(([h0, h1]: number[], i: number): Win => ({ s: c, w: 1.7, h0, h1, trim: 'frame', bars: i ? 'cross' : 'grille' }))
    front(F, 0, CO[0] + 0.1, [...W3, { s: c, w: 1.7, h0: 20.0, h1: 21.2, trim: 'plain' }], { age: 6 })
    for (const g of [-1, 1]) sbox(S, F, c + g * (c - 0.85) - 0.8, c + g * (c - 0.85) + 0.8, PL, 18.6, 0, 0.3, 'k')
    run(W, [pt(F, 0, 0), pt(F, F.L, 0)], hi ? [[0, 18.5], [0.35, 18.6], [0.35, 18.9], [0.6, 19.15], [0.6, 19.35], [0, 19.45]] : [[0, 18.5], [0.6, 19.1], [0.6, 19.35], [0, 19.45]])
    if (hi) for (const [, z] of [[0, 6.3], [0, 11.4], [0, 16.4]]) sbox(W, F, c - 1.5, c + 1.5, z - 0.3, z, 0, 0.35)
    if (hi) for (const g of [-1, 1]) { sbox(S, F, c + g * 1.6 - 0.28, c + g * 1.6 + 0.28, PL + 0.1, 16.3, 0, 0.14, 'kb'); const p = pt(F, c + g * 1.45, 0.25); statue(W, p[0], p[1], 19.5, 1.9, Math.atan2(F.o[1], F.o[0]), { side: g > 0 ? 1 : -1 }) }
  }
  sidePav(E2, E3); sidePav(E6, E7)
  for (const [a, b] of [[E1, E2], [E3, E4], [E5, E6], [E7, E8], [N1, N2], [N3, N4], [N5, N6], [W1, W2]] as Array<[XY, XY]>) { const F = face(a, b); fpoly(S, F, rectShape(F.L / 2, F.L, 0, CO[1])) }
  const tiers = (c: number, w = 1.45): { lo: Win[]; up: Win[] } => ({
    lo: [{ s: c, w: w - 0.15, h0: 1.7 + 1.1, h1: 4.4, trim: 'thin', bars: 'grille' }, { s: c, w: w - 0.15, h0: 5.9, h1: 8.4, trim: 'thin' }, { s: c, w, h0: 9.7, h1: 12.7, trim: 'thin' }],
    up: [{ s: c, w, h0: 16.4, h1: 19.0, trim: 'thin' }, { s: c, w, h0: 19.95, h1: 21.5, trim: 'thin', bars: 'none' }],
  })
  for (let i = 0; i < BAYS; i++) {
    const F = face(CURVE[i], CURVE[i + 1]), t = tiers(F.L / 2)
    front(F, 0, ST[0] + 0.1, t.lo, { age: 4 }); front(F, ST[1] - 0.1, CO[0] + 0.1, t.up, { age: 0 })
    if (i) { const H = faceAt(CURVE[i], [F.o[0], F.o[1]], 1); sbox(S, H, 1 - 0.36, 1 + 0.36, ST[1], CO[0], -0.1, 0.32, 'ktb') }
  }
  { const F = face(E8, NE), a = tiers(2.3), b = tiers(4.9); front(F, 0, ST[0] + 0.1, [...a.lo, ...b.lo], { age: 7 }); front(F, ST[1] - 0.1, CO[0] + 0.1, [...a.up, ...b.up], { age: 7, ageFrom: ST[1] + 0.1 }) }

  // ===== north front, Bruehl's Terrace (a sunken lane runs along it, so the lower storey shows) =====
  {
    const F = face(N2, N3), c = F.L / 2, r = rows([c], 1.75, ['tri'])
    front(F, 0, ST[0] + 0.1, r.lo, { age: 8 }); front(F, ST[1] - 0.1, CO[0] + 0.1, r.up, { ageFrom: 16.3, age: 8 })
    // its gabled attic
    const h = 2.9, H = off(F, -0.2), z0 = CO[1] - 0.05, z1 = 29.4
    wall(W, H, rectShape(c, 2 * h, z0, z1), [-1.35, 0, 1.35].map((q: number): Open => ({ shape: rectShape(c + q, q ? 0.75 : 1.15, 25.7, 28.8), depth: 0.4, back: G })))
    age(H, c - h + 0.1, c + h - 0.1, z0 + 0.2, z1, [[c - 2.0, c + 2.0, 25.5, 28.9]], 16, W)
    for (const g of [-1, 1]) sbox(D, H, c + g * 2.45 - 0.42, c + g * 2.45 + 0.42, PA, z1, 0, hi ? 0.2 : 0.08, 'kt')
    const ring = [pt(H, c - h, 0), pt(H, c + h, 0), pt(H, c + h, -9), pt(H, c - h, -9)]
    for (const i of [1, 3]) { const X = face(ring[i], ring[(i + 1) % 4]); fpoly(D, X, rectShape(X.L / 2, X.L, z0, z1 + 0.1)) }
    run(D, [ring[3], ring[0], ring[1], ring[2]], hi ? [[0, z1 - 0.1], [0.25, z1], [0.25, z1 + 0.35], [0.8, z1 + 0.5], [0.8, z1 + 0.85], [-0.2, z1 + 0.9]] : [[0, z1 - 0.1], [0.8, z1 + 0.5], [0.8, z1 + 0.85], [-0.2, z1 + 0.9]])
    const G0: XY[] = [[c - 2.7, z1 + 0.8], [c + 2.7, z1 + 0.8], [c + 2.7, z1 + 1.9], [c + 2.1, z1 + 2.5], [c + 1.9, z1 + 3.4], [c + 1.0, z1 + 4.1], [c, z1 + 4.35], [c - 1.0, z1 + 4.1], [c - 1.9, z1 + 3.4], [c - 2.1, z1 + 2.5], [c - 2.7, z1 + 1.9]]
    extrude(D, H, G0, -0.9, 0.05); extrude(D, H, [[c - 2.4, z1 + 3.4], [c - 1.0, z1 + 4.05], [c, z1 + 4.3], [c + 1.0, z1 + 4.05], [c + 2.4, z1 + 3.4], [c + 2.4, z1 + 3.75], [c + 1.0, z1 + 4.45], [c, z1 + 4.7], [c - 1.0, z1 + 4.45], [c - 2.4, z1 + 3.75]], -0.95, 0.4)
    const rot = Math.atan2(F.t[1], F.t[0]), p = pt(H, c, 0.2)
    if (hi) { extrude(W, H, [[c - 0.8, z1 + 3.0], [c - 0.8, z1 + 1.7], [c, z1 + 1.05], [c + 0.8, z1 + 1.7], [c + 0.8, z1 + 3.0]], 0.05, 0.3, { back: false }); for (const g of [-1, 1]) { const u = pt(H, c + g * 1.35, 0.15); lump(D, u[0], u[1], z1 + 1.9, 0.45, 0.35, 0.95, rot); const v = pt(H, c + g * 2.6, -0.3); lump(D, v[0], v[1], z1 + 2.2, 0.5, 0.5, 0.5) } ; lump(D, p[0], p[1], z1 + 3.5, 0.6, 0.35, 0.5, rot); lump(D, p[0], p[1], z1 + 4.9, 0.3, 0.3, 0.4) } else fpoly(W, H, [[c - 0.8, z1 + 3.0], [c - 0.8, z1 + 1.7], [c, z1 + 1.05], [c + 0.8, z1 + 1.7], [c + 0.8, z1 + 3.0]], 0.15)
    const e = z1 + 0.88, tz = 32.3, a = pt(H, c - h - 0.7, -0.5), b = pt(H, c + h + 0.7, -0.5), a2 = pt(H, c - h - 0.7, -8.9), b2 = pt(H, c + h + 0.7, -8.9), m = pt(H, c, -0.5), m2 = pt(H, c, -8.9)
    poly(R, [[...a, e], [...m, tz], [...m2, tz], [...a2, e]], [-F.t[0] * 0.5, -F.t[1] * 0.5, 1]); poly(R, [[...m, tz], [...b, e], [...b2, e], [...m2, tz]], [F.t[0] * 0.5, F.t[1] * 0.5, 1]); poly(R, [[...a, e], [...b, e], [...b2, e], [...a2, e]], [0, 0, -1]); poly(R, [[...a, e], [...b, e], [...m, tz]], [F.o[0], F.o[1], 0])
  }
  {
    const F = face(N4, N5), pitch = F.L / 8, cs = Array.from({ length: 8 }, (_: unknown, i: number) => (i + 0.5) * pitch), r = rows(cs, 1.75)
    front(F, 0, ST[0] + 0.1, r.lo, { age: 6 })
    front(F, ST[1] - 0.1, CO[0] + 0.1, cs.map((s: number): Win => ({ s, w: 2.4, h0: 16.4, h1: 20.55, arch: true })), { age: 0 })
    for (const s of cs) { archBand(S, F, s, 2.4, 19.35, 0.45, 0.16, { n: hi ? 8 : 5 }); if (hi) for (const g of [-1, 1]) { sbox(S, F, s + g * 1.42 - 0.2, s + g * 1.42 + 0.2, 16.3, 19.1, 0, 0.14, 'kb'); sbox(W, F, s + g * 1.42 - 0.24, s + g * 1.42 + 0.24, 19.1, 19.36, 0, 0.24) } }
    for (let i = 1; i < 8; i++) {
      const s = i * pitch, p = pt(F, s, 0.2); if (hi) lathe(W, p[0], p[1], [[0.42, 16.2], [0.42, 16.5], [0.33, 16.65], [0.28, 20.7], [0.42, 21.1]], 8, { top: false, bottom: true }); else lathe(W, p[0], p[1], [[0.36, 16.2], [0.32, 21.1]], 4, { top: false })
      sbox(W, F, s - 0.42, s + 0.42, 21.1, CO[0] + 0.48, 0, 0.76, 'kt')
      if (hi) { const q = pt(F, s, 0.6); lump(D, q[0], q[1], 21.75, 0.32, 0.25, 0.36, Math.atan2(F.t[1], F.t[0])) }
    }
    // little windows in the attic parapet
    for (const s of cs) { fpoly(G, F, rectShape(s, 1.35, 24.0, 24.65), 0.17); if (hi) for (const g of [-1, 1]) sbox(D, F, s + g * pitch / 2 * (1) - 0.4 * 1, s + g * pitch / 2 * 1 + (Math.abs(s + g * pitch / 2) < 0.1 ? 0.4 : 0.4), CO[1], PA + 0.05, 0.1, 0.24) ; }
  }
  { const F = face(N6, N7), w: Win[] = [{ s: 1.7, w: 1.15, h0: UW[0], h1: UW[1], trim: 'frame' }]; front(F, 0, ST[0] + 0.1, [{ s: 1.7, w: 1.15, h0: MW[0], h1: MW[1] }], { age: 5 }); front(F, ST[1] - 0.1, CO[0] + 0.1, w, { age: 5, ageFrom: 16.3 })
    const p = pt(F, 1.7, -0.6); sbox(D, F, 0.75, 2.65, PA, 26.0, -1.5, 0.15, 'b'); statue(D, p[0], p[1], 25.95, 3.2, Math.PI / 2, { pose: 'raise' }) }
  { // the bay between tower and north-west wing, above the annex
    const F = face(T3, W1); front(F, 0, ST[0] + 0.1, [], { age: 0 }); front(F, ST[1] - 0.1, CO[0] + 0.1, [{ s: 5.6, w: 1.15, h0: UW[0], h1: UW[1], trim: 'frame' }], { age: 5, ageFrom: 16.3 })
    const G4 = face(W2, NW), cs = [1.9, 4.8, 8.1, 11.75], r = rows(cs, 1.7, ['flat', 'tri', 'flat', 'tri'])
    front(G4, 0, ST[0] + 0.1, r.lo, { age: 8 }); front(G4, ST[1] - 0.1, CO[0] + 0.1, r.up, { age: 6, ageFrom: ST[1] + 0.1 })
    // annex beside the tower door
    const b0: XY = [-22.2, 31.6], b1: XY = [-27.01, 30.72], b2: XY = [-26.13, 25.9], X = face(b0, b1), Y = face(b1, b2)
    front(X, 0, ST[0] + 0.1, [{ s: 2.2, w: 1.35, h0: 11.6, h1: 14.0, trim: 'frame' }, { s: 2.2, w: 1.7, h0: 8.0, h1: 10.9, trim: 'frame', bars: 'none' }], { age: 6, ageFrom: 9 }); front(Y, 0, ST[0] + 0.1, [{ s: 2.5, w: 1.35, h0: MW[0], h1: MW[1], trim: 'plain' }], { age: 6, ageFrom: 4 })
    string([b0, b1, b2]); cap(R, [b0, b1, b2, [-21.4, 26.8]], ST[1] + 0.05)
  }

  // ===== tower =====
  const tdir = (i: number): XY => { let d = TN; for (let k = 0; k < i; k++) d = [d[1], -d[0]]; return d }
  const tface = (i: number, half: number, out: number) => { const d = tdir(i); return faceAt([TC[0] + d[0] * out, TC[1] + d[1] * out], d, half) }
  const tpt = (a: number, b: number): XY => [TC[0] - TN[1] * -a * 1 + TN[0] * b, TC[1] + TN[0] * -a + TN[1] * b] // a along the front (east), b out of it (north)
  const sq = (h: number): XY[] => [tpt(-h, -h), tpt(h, -h), tpt(h, h), tpt(-h, h)]
  { // the base block: portal on the terrace, window with a broken hood
    const F = face(T1, T2), c = F.L / 2, zb = TE + 0.6
    front(F, 0, ST[0] + 0.1, [], { age: 9, ageFrom: 5, keep: [[c - 3.2, c + 3.2, 0, 14.7]] }); front(F, ST[1] - 0.1, CO[0] + 0.1, [{ s: c, w: 1.7, h0: 16.6, h1: 19.7, trim: 'frame' }], { age: 8, ageFrom: 16.3 })
    fpoly(D, F, rectShape(c, 2.2, zb, zb + 3.2), 0.08); fpoly(D, F, rectShape(c, 2.2, zb + 3.35, zb + 4.5), 0.08); if (hi) { fpoly(W, F, rectShape(c, 0.08, zb, zb + 3.2), 0.13); for (const g of [-1, 1]) for (const [a, b] of [[0.3, 1.0], [1.2, 2.2], [2.4, 2.95]]) sbox(W, F, c + g * 0.55 - 0.35, c + g * 0.55 + 0.35, zb + a, zb + b, 0.08, 0.16); fpoly(W, F, rectShape(c, 2.2, zb + 3.2, zb + 3.35), 0.13) }
    for (const g of [-1, 1]) { sbox(S, F, c + g * 1.35 - 0.24, c + g * 1.35 + 0.24, zb, zb + 5.0, 0, 0.25, 'kb'); const p = pt(F, c + g * 2.45, 0.2); sbox(D, F, c + g * 2.45 - 0.68, c + g * 2.45 + 0.68, 0, zb + 0.7, 0, 0.95, 'kb'); column(S, p[0], p[1], 0.46, zb + 0.7, 13.6, { rot: Math.atan2(F.t[1], F.t[0]) }); sbox(S, F, c + g * 2.45 - 0.6, c + g * 2.45 + 0.6, 13.6, ST[0] + 0.05, 0, 0.85, 'k') }
    sbox(S, F, c - 1.1, c + 1.1, zb + 4.55, zb + 5.0, 0, 0.25, 'klr')
    for (let i = 0; i < (hi ? 4 : 2); i++) { const n = hi ? 4 : 2; sbox(W, F, c - 1.75 - (hi ? i * 0.3 : 0), c + 1.75 + (hi ? i * 0.3 : 0), 0, zb - (i * 0.62) / n, i ? 0.6 + (i * 1.3) / n : 0, 0.6 + ((i + 1) * 1.3) / n, i ? 'b' : 'kb') }
    const rot = Math.atan2(F.t[1], F.t[0]), p = pt(F, c, 0.3)
    for (const g of [-1, 1]) extrude(D, F, [[c + g * 0.55, 21.0], [c + g * 1.9, 20.35], [c + g * 1.9, 20.1], [c + g * 0.55, 20.45]], 0, 0.6, { back: false })
    if (hi) { lump(D, p[0], p[1], 21.3, 0.45, 0.35, 0.8, rot, 7, 4); for (const g of [-1, 1]) { const q = pt(F, c + g * 0.75, 0.25); lump(D, q[0], q[1], 21.0, 0.4, 0.25, 0.5, rot); const b = pt(F, c + g * 2.3, 0.35); lump(D, b[0], b[1], 16.75, 0.5, 0.5, 0.5) } } else fpoly(D, F, discShape(c, 21.2, 0.65, 6), 0.5)
    for (const [a, b] of [[N7, T1], [T2, T3]] as Array<[XY, XY]>) { const X = face(a, b); front(X, 0, ST[0] + 0.1, [], { age: 6, ageFrom: 5 }); front(X, ST[1] - 0.1, CO[0] + 0.1, [], { age: 9, ageFrom: 16.3 }) }
  }
  /** A storey of the tower: an opening in each face, with its thickness, a floor and a ceiling. */
  const stage = (part: Part, h: number, z0: number, z1: number, op: XY[], th: number, zf: number) => {
    for (let i = 0; i < 4; i++) {
      const F = tface(i, h, h), I = tface(i, h - th, h - th), inner = op.map(([s, z]: XY): XY => [s - th, z])
      wall(part, F, rectShape(h, 2 * h, z0, z1), [{ shape: op, depth: th, back: null, cut: true }]); fpoly(D, I, rectShape(h - th, 2 * (h - th), zf, z1), 0, -1, [inner])
      age(F, 0.05, 2 * h - 0.05, z0, z1, [[0.05, 1.5, z0, z1], [2 * h - 1.5, 2 * h - 0.05, z0, z1], [1.0, 2 * h - 1.0, zf - 0.3, z1 - 1]], 12, part)
    }
    cap(D, sq(h - th), zf); cap(D, sq(h - th), z1, false)
  }
  /** The tower's plan with a block standing out over every column, corners cut back between them. */
  const ress = (h: number, a0: number, a1: number, o: number): XY[] => { if (!hi) return sq(o - 0.25)
    const q: XY[] = [[a0, -h], [a0, -o], [a1, -o], [a1, -a1], [o, -a1], [o, -a0], [h, -a0]], out: XY[] = []; for (let i = 0; i < 4; i++) for (const [x, y] of q) { let v: XY = [x, y]; for (let k = 0; k < i; k++) v = [-v[1], v[0]]; out.push(tpt(v[0], v[1])) } return out }
  {
    cap(D, offsetLine(orient([N7, T1, T2, T3], true), 0.3, true), CO[1] - 0.08); run(D, orient([N7, T1, T2, T3], true), [[0.3, CO[1] - 0.4], [0.3, CO[1] - 0.08]], { closed: true })
    prism(W, sq(3.88), CO[0] + 0.5, 26.0, { top: null }); run(D, sq(3.88), [[0, 25.7], [0.25, 25.8], [0.25, 26.1], [-1.2, 26.15]], { closed: true })
    prism(D, sq(4.13), 26.0, 26.9, { top: null }); cap(D, sq(4.13), 26.9)
    const h = 3.35; stage(S, h, 26.85, 34.1, archShape(h, 3.0, 27.0, 31.2, hi ? 10 : 4), 0.95, 26.97)
    for (let i = 0; i < 4; i++) {
      const F = tface(i, h, h); if (hi) archBand(S, F, h, 3.0, 31.2, 0.42, 0.16, { n: 10 })
      if (hi) for (const g of [-1, 1]) { sbox(S, F, h + g * 1.72 - 0.2, h + g * 1.72 + 0.2, 26.95, 30.9, 0, 0.14, 'kb'); sbox(W, F, h + g * 1.72 - 0.26, h + g * 1.72 + 0.26, 30.9, 31.22, 0, 0.24) }
      if (hi) for (const z of [27.75, 28.1]) sbox(D, F, h - 1.48, h + 1.48, z, z + 0.07, -0.3, -0.23, '')
      for (const g of [-1, 1]) { const p = pt(F, h + g * 2.75, 0.22); if (hi) { lathe(W, p[0], p[1], [[0.55, 26.9], [0.55, 27.2], [0.43, 27.45], [0.37, 33.0], [0.42, 33.55]], 9, { top: false }); sbox(D, F, h + g * 2.75 - 0.47, h + g * 2.75 + 0.47, 33.5, 33.85, 0, 0.62) } else lathe(W, p[0], p[1], [[0.46, 26.9], [0.42, 33.8]], 4, { top: false }) }
    }
    const L1 = ress(3.46, 2.2, 3.3, 4.05); run(W, L1, [[0, 33.8], [0, 34.35]], { closed: true }); run(D, L1, hi ? [[0, 34.35], [0.3, 34.5], [0.3, 34.75], [0.62, 34.95], [0.62, 35.25], [-0.9, 35.35]] : [[0, 34.35], [0.62, 34.95], [0.62, 35.25], [-0.9, 35.35]], { closed: true }); cap(D, L1, 33.82, false); cap(D, sq(3.3), 35.33)
    prism(W, sq(3.1), 35.3, 38.6, { top: null }); run(D, sq(3.1), [[0, 38.3], [0.22, 38.45], [0.22, 38.8], [-0.6, 38.85]], { closed: true })
    for (let i = 0; i < 4; i++) age(tface(i, 3.1, 3.1), 0.1, 6.1, 35.6, 38.2, [], 22, W)
    for (const [x, y] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) { const p = tpt(x * 3.45, y * 3.45); statue(D, p[0], p[1], 35.3, 2.5, Math.atan2(p[1] - TC[1], p[0] - TC[0]), { pose: hi ? 'seat' : 'stand', side: x > 0 ? 1 : -1 }) }
    const u = 2.62; cap(D, sq(3.2), 38.82); stage(W, u, 38.8, 43.0, rectShape(u, 2.3, 39.35, 42.0), 0.7, 39.3)
    for (let i = 0; i < 4; i++) {
      const F = tface(i, u, u)
      if (hi) { for (const g of [-1, 1]) sbox(D, F, u + g * 1.32 - 0.15, u + g * 1.32 + 0.15, 39.2, 42.35, 0, 0.13); sbox(D, F, u - 1.17, u + 1.17, 42.05, 42.35, 0, 0.13, 'klr'); extrude(D, F, [[u - 0.3, 42.1], [u + 0.3, 42.1], [u + 0.45, 42.95], [u - 0.45, 42.95]], 0.13, 0.35, { back: false }) }
      for (const g of [-1, 1]) { const p = pt(F, u + g * 2.05, 0.2); if (hi) lathe(W, p[0], p[1], [[0.42, 38.85], [0.32, 39.2], [0.28, 42.5], [0.42, 42.95]], 8, { top: false }); else lathe(D, p[0], p[1], [[0.36, 38.85], [0.32, 42.9]], 4, { top: false }) }
    }
    const L2 = ress(2.7, 1.62, 2.5, 3.15); run(W, L2, [[0, 42.9], [0, 43.35]], { closed: true }); run(D, L2, hi ? [[0, 43.35], [0.25, 43.5], [0.25, 43.75], [0.55, 43.95], [0.55, 44.25], [-0.8, 44.35]] : [[0, 43.35], [0.55, 43.95], [0.55, 44.25], [-0.8, 44.35]], { closed: true }); cap(D, L2, 42.92, false); cap(D, sq(2.6), 44.33)
    // attic with round openings, dome, Saxonia
    const r8 = Array.from({ length: 8 }, (_: unknown, i: number): XY => { const a = Math.PI / 8 + (Math.PI * i) / 4; return tpt(3.22 * Math.cos(a), 3.22 * Math.sin(a)) })
    r8.forEach((a: XY, i: number) => { const F = face(a, r8[(i + 1) % 8]), c = F.L / 2, eye = i % 2 === 1, o = discShape(c, 45.9, 0.6, hi ? 12 : 6)
      wall(W, F, rectShape(c, F.L, 44.3, 47.5), eye ? [{ shape: o, depth: 0.45, back: D }] : []); if (hi && eye) { const n = 12, O = discShape(c, 45.9, 0.88, n), I = discShape(c, 45.9, 0.62, n); for (let k = 0; k < n; k++) { const j = (k + 1) % n; extrude(D, F, [O[k], O[j], I[j], I[k]], 0, 0.16, { back: false }) } }
      if (!eye && !hi) fpoly(D, F, rectShape(c, 1.1, 44.4, 47.0), 0.3); if (!eye && hi) { sbox(D, F, c - 0.55, c + 0.55, 44.3, 46.2, 0, 0.55, 'kb'); const p = pt(F, c, 0.35); lump(D, p[0], p[1], 46.7, 0.55, 0.55, 0.65); sbox(D, F, c - 0.4, c + 0.4, 46.2, 47.6, 0, 0.3, 'kb') } })
    run(D, r8, hi ? [[0, 47.3], [0.35, 47.5], [0.35, 47.85], [-0.6, 48.0]] : [[0, 47.3], [0.35, 47.85], [-0.6, 48.0]], { closed: true })
    if (hi) for (let i = 0; i < 16; i++) { const a = (Math.PI * i) / 8, p = tpt(2.95 * Math.cos(a), 2.95 * Math.sin(a)); lump(D, p[0], p[1], 48.05, 0.38, 0.38, 0.4, 0, 5) }
    const dome: XY[] = hi ? [[2.95, 47.7], [2.93, 48.4], [2.8, 49.2], [2.55, 50.0], [2.15, 50.8], [1.6, 51.5], [0.95, 52.0], [0.55, 52.15]] : [[2.95, 47.7], [2.85, 49.0], [2.2, 50.7], [1.1, 51.9], [0.55, 52.15]]
    lathe(D, TC[0], TC[1], dome, hi ? 20 : 12, { top: false }); if (hi) for (const [q, z] of [[2.9, 48.75], [2.7, 49.6], [2.36, 50.45], [1.86, 51.2]]) lathe(D, TC[0], TC[1], [[q + 0.02, z - 0.05], [q + 0.09, z], [q - 0.12, z + 0.07]], 20, { top: false })
    lathe(D, TC[0], TC[1], hi ? [[0.75, 51.95], [0.75, 52.25], [0.42, 52.5], [0.5, 53.0]] : [[0.75, 51.95], [0.5, 53.0]], hi ? 8 : 5)
    const fa = Math.atan2(TN[1], TN[0]); if (hi) { statue(A, TC[0], TC[1], 52.95, 2.7, fa, { pose: 'stand' }); const p = tpt(0.62, 0.2); limb(A, [p[0], p[1], 52.95], [p[0], p[1], 56.1], 0.06, 0.05, 4) } else lathe(A, TC[0], TC[1], [[0.52, 53.0], [0.36, 54.2], [0.5, 55.0], [0.12, 55.3], [0.22, 55.55], [0, 55.8]], 5)
  }

  // ===== plinth, string course, cornice, parapet round the building =====
  plinth(line([-43.47, PY - 8.85], SW, A1, A2, pt(face(A2, A3), 14, 0))); plinth(line(pt(face(A2, A3), 20.1, 0), A3, A4, A5, A6, pt(face(A6, SE), 0.9, 0))); plinth(line(pt(face(A6, SE), 3.5, 0), SE, E1, E2, E3, E4, ...CURVE.slice(1, -1), E5, E6, E7, E8, NE, N1, N2, N3, N4, N5, N6, N7)); plinth(line(W1, W2, NW, [-43.51, PY + 8.85]))
  string(line(UP4, SW, A1, A2, A3, A4, A5, A6, SE, E1)); string(line(...CURVE)); string(line(E8, NE, N1, N2, N3, N4, N5, N6, N7, T1, T2, T3)); string(line([-26.2, 26.08], W1, W2, NW, UP1))
  sill(line(UP4, SW, A1)); sill(line(A4, A5, A6, SE)); sill(line(N2, N3)); sill(line(W2, NW, UP1))
  const ring: XY[] = [NW, UP1, UP2, UP3, UP4, SW, A1, A2, A3, A4, A5, A6, SE, E1, E2, E3, ...CURVE, E6, E7, E8, NE, N1, N2, N3, N4, N5, N6, N7, T1, T2, T3, W1, W2]
  { // cornice in one closed run; blocks under it on the ornate fronts only
    cornice([...ring])
    const br = (l: XY[]) => { for (let i = 0; i < l.length - 1; i++) { const F = face(l[i], l[i + 1]), n = Math.max(1, Math.round((F.L - 0.5) / 0.92)); for (let k = 0; k < n; k++) { const s = ((k + 0.5) * F.L) / n; sbox(S, F, s - 0.2, s + 0.2, CO[0] - 0.02, CO[0] + 0.49, 0.1, 0.66, 'kt') } } }
    if (hi) { br([W2, NW, UP1]); br([UP4, SW, A1]); br([A2, A3]); br([A4, A5]); br([N4, N5]) }
  }
  parapet([W1, W2, NW, UP1], true); parapet([UP4, SW, A1, A2], true); parapet([A3, A4, A5, A6, SE, E1, E2, E3, ...CURVE, E6, E7, E8, NE, N1, N2, N3, N4, N5, N6, N7], false)
  parapet([A2, pt(face(A2, A3), 0.4, 0)], false)

  // ===== roof =====
  const inn = offsetLine(ring.filter((p: XY) => ![UP2, UP3, T1, T2, T3].includes(p)), -0.45, true)
  { // a gutter behind the parapet, straight slopes (the small breaks of the walls stay below them), the flat
    const gz = CO[1] - 0.12, up: V3 = [0, 0, 1], q = (i: number, d: number): XY => [CURVE[i][0] - d, CURVE[i][1]]
    const O: XY[] = [[-42.6, 21.55], [-42.6, -21.75], [37.35, -35.4], q(0, 1.3), q(3, 1.3), q(6, 1.3), q(9, 1.3), [35.1, 21.5], [32.9, 34.5]]
    const P: XY[] = [[-35.2, 15.4], [-35.2, -16.2], [34.0, -28.5], [34.4, -20.5], [34.3, -10], [34, 0], [33.2, 10], [32.0, 18], [29.3, 27.4]]
    cap(R, orient(inn, true), gz, true, [O])
    O.forEach((a: XY, i: number) => { const k = (i + 1) % O.length, b = O[k]; poly(R, [[...a, gz], [...b, gz], [...P[k], RZ]], up); poly(R, [[...a, gz], [...P[k], RZ], [...P[i], RZ]], up) })
    const cr = offsetLine(orient(COURT, true), 1.9, true)
    cap(R, P, RZ, true, [cr, ...WELLS.map((w: { r: XY[] }) => orient(w.r, true))])
    // court: steep roof edge, eaves, walls with four rows of windows
    const c0 = orient(COURT, true)
    c0.forEach((a: XY, i: number) => {
      const b = c0[(i + 1) % 4], F = face(b, a), n = Math.round(F.L / 3.3), cs = Array.from({ length: n }, (_: unknown, k: number) => ((k + 0.5) * F.L) / n)
      poly(R, [[...cr[i], RZ], [...cr[(i + 1) % 4], RZ], [...b, 27.6], [...a, 27.6]], [F.o[0], F.o[1], 0.6])
      wall(S, F, rectShape(F.L / 2, F.L, 0, 27.6), cs.flatMap((s: number) => (hi ? [[5.2, 7.9], [10, 13], [15.6, 19], [21.4, 24.4]] : [[15.6, 24.4]]).map(([h0, h1]: number[]): Open => ({ shape: rectShape(s, 1.4, h0, h1), depth: 0.3, back: G }))))
      if (hi) { sbox(W, F, 0, F.L, 14.1, 14.6, 0, 0.2, 'klr'); sbox(W, F, 0, F.L, 27.0, 27.6, 0, 0.35, 'klr'); for (let k = 0; k < n; k++) { const s = cs[k]; const H = off(F, -0.35); sbox(R, H, s - 0.65, s + 0.65, 28.0, 30.6, -1.6, 0, 'b'); fpoly(G, H, rectShape(s, 0.9, 28.4, 30.2), 0.06)} }
    })
    // stair bay in the court
    prism(S, rect(-12.1, -10, PY - 3.3, PY + 3.3), 0, 26.6, { top: R }); { const F = face([-10, PY - 3.3], [-10, PY + 3.3]); for (const [a, b] of [[6, 9], [11, 14], [16, 19], [21, 24]]) for (const s of [2.0, 4.6]) fpoly(G, F, rectShape(s, 1.2, a, b), 0.06) }
    for (const { r, z } of WELLS) {
      const o = orient(r, true); run(R, o, [[0.35, RZ - 0.1], [0.35, RZ + 0.4], [0, RZ + 0.4], [0, RZ - 0.2]], { closed: true })
      o.forEach((a: XY, i: number) => { const F = face(o[(i + 1) % 4], a), n = Math.max(2, Math.round(F.L / 3)); wall(S, F, rectShape(F.L / 2, F.L, z, RZ - 0.2), []); for (let k = 0; k < n; k++) for (const [p, q] of hi ? [[z + 5, z + 7.8], [z + 11, z + 13.6], [z + 16, z + 18.6]] : []) if (q < 31.6) fpoly(G, F, rectShape(((k + 0.5) * F.L) / n, 1.3, p, q), 0.06) })
      cap(R, o, z)
    }
    // skylights: five glazed ridges over the east wing, long ones over north and south
    const X0 = 15.6, X1 = 28.4
    for (let i = 0; i < 5; i++) {
      const y0 = -10.6 + i * 4.05, y1 = y0 + 3.95, ym = (y0 + y1) / 2, zt = RZ + 1.35, zb = RZ + (hi ? 0.25 : 0.05)
      if (hi) K.box(R, X0, X1, y0, y1, RZ - 0.1, zb, 'b'); poly(G, [[X0 + 0.15, y0 + 0.1, zb + 0.05], [X1 - 0.15, y0 + 0.1, zb + 0.05], [X1 - 1.2, ym, zt], [X0 + 1.2, ym, zt]], [0, -1, 1]); poly(G, [[X0 + 0.15, y1 - 0.1, zb + 0.05], [X1 - 0.15, y1 - 0.1, zb + 0.05], [X1 - 1.2, ym, zt], [X0 + 1.2, ym, zt]], [0, 1, 1])
      poly(G, [[X0 + 0.15, y0 + 0.1, zb + 0.05], [X0 + 0.15, y1 - 0.1, zb + 0.05], [X0 + 1.2, ym, zt]], [-1, 0, 1]); poly(G, [[X1 - 0.15, y0 + 0.1, zb + 0.05], [X1 - 0.15, y1 - 0.1, zb + 0.05], [X1 - 1.2, ym, zt]], [1, 0, 1])
      if (hi) for (let k = 0; k <= 5; k++) { const x = X0 + 1.2 + k * 2.08; limb(R, [x, y0 + 0.1, zb + 0.07], [x, ym, zt + 0.03], 0.06, 0.06, 4); limb(R, [x, y1 - 0.1, zb + 0.07], [x, ym, zt + 0.03], 0.06, 0.06, 4) }
      if (hi) limb(R, [X0 + 1.15, ym, zt], [X1 - 1.15, ym, zt], 0.09, 0.09, 4)
    }
    for (const [a, b] of [[[-8.4, 17.4], [4.2, 19.8]], [[3.4, -19.9], [-9.0, -17.6]]] as Array<[XY, XY]>) {
      const F = face(a, b); K.fbox(R, F, 0, F.L, RZ - 0.1, RZ + 0.3, -2.2, 0, 'b'); K.fbox(G, F, 0.15, F.L - 0.15, RZ + 0.3, RZ + 0.37, -2.05, -0.15, 'b'); if (hi) for (let k = 1; k < 9; k++) sbox(R, F, (F.L * k) / 9 - 0.08, (F.L * k) / 9 + 0.08, RZ + 0.3, RZ + 0.45, -2.13, -0.07, 'b')
    }
  }
  return { S, W, D, R, G, A }
}

/** Night: Schlossplatz and terrace fronts floodlit, tower dimmer, roofs, street sides and glass dark. */
const flood = (k: number) => (p: V3, n: V3) => {
  if (n[2] > 0.75) return 0
  const onTower = Math.hypot(p[0] - TC[0], p[1] - TC[1]) < 7 && p[2] > CO[1]
  if (onTower) return 0.45 * k
  if (p[2] > PA + 0.3 && !(p[0] < -41 && Math.abs(p[1] - PY) < 9)) return 0
  if (p[0] < -43 && n[0] < 0.3 && Math.abs(p[1]) < 23) return k
  const north = 28.25 + 0.1795 * (p[0] + 13.49) // the terrace front's line
  return p[1] > north - 3.6 && p[0] < 31 && n[1] > -0.3 ? k : 0
}
if (import.meta.main) {
  for (const detail of [false, true]) {
    const m = build(detail)
    writeModel(`models/dresden-staendehaus${detail ? '.detail' : ''}.glb`, 'dresden-staendehaus', [
      { part: m.S, material: { ...finish('sandstone', 0xc4b08c), floodlight: flood(1) } },
      { part: m.W, material: { ...finish('sandstone-weathered', 0xa08c70), floodlight: flood(0.95) } },
      { part: m.D, material: { ...finish('sandstone-black', 0x6f665a), floodlight: flood(0.85) } },
      { part: m.R, material: finish('copper-grey', 0x868d84) },
      { part: m.G, material: { ...PALETTE.window, name: 'glass' } },
      { part: m.A, material: { ...finish('gold', 0xd9ae4a), floodlight: flood(1) } },
    ])
  }
}
