/**
 * Wafco Mills, 801 West McGee Street, Greensboro, North Carolina: a flour mill
 * of 1893 (frame), 1907 and 1912 (brick), built by North, Watson and Company,
 * condominiums since the 1980s. Original procedural geometry, CC0-1.0.
 *
 *   bun generators/gso-wafco-mills.ts
 *
 * Writes the low model and, from the same massing, the detail model.
 *
 * IDENTITY: OSM way/598241758 ("Waco Mills Condominiums", a misspelling), 801 West
 *   McGee Street, is the frame mill and both brick mills in one outline. The
 *   neighbours 598241752 to 598241757 are later flats (the plan and the aerials
 *   show separate modern blocks) and are left to the map. OSM leaves out the low
 *   west wings, which belong to the mill and are drawn here.
 * Frame: bearing 3.5; x east, y north, z up over the terrain grid's zero
 *   (239.26 m); BASE, the lowest ground at the walls, becomes the model's 0.
 *
 * PUBLISHED, National Register nomination (1979), https://files.nc.gov/ncdcr/nr/GF0018.pdf:
 *   frame mill of 1893 at the south end with a loading platform under a shed roof;
 *   brick mill of 1907; northern mill of 1912, four bays wide at its ends with a
 *   two-bay monitor above, pilasters between the bays, windows in pairs on the
 *   north, segmental arches under corbelled brickwork; one-storey office with a
 *   low hipped roof and two-storey engine room with a hipped roof on the west.
 *   It gives no dimensions. Its west gable of 1907 is gone: the aerials show one
 *   flat roof.
 * PLAN: OSM, borne out within a metre by NC OneMap aerials of three flights; west
 *   wings, roof hatches and platforms from those aerials.
 * MEASURED: photos 1 to 4 solved together against the outline (59 points, mostly
 *   within 4 px): heights, windows, piers, both signs. Heights share one doubt of
 *   0.3 m, how high the cameras stood; the foot of the south platform and the
 *   terrain tie them. Over BASE: parapet 15.0, monitor 16.9, frame mill 15.1.
 * PHOTOS (evidence), Wikimedia Commons:
 *   1. "Wafco Mills.jpg", Upstateherd, 2015, CC BY-SA 4.0 (from the north-east)
 *   2. "Wafco Mills (Greensboro, North Carolina) 1.jpg", Rhpotter, CC BY-SA 3.0 (north)
 *   3. "Wafco Mills (Greensboro, North Carolina) 2.jpg", Rhpotter, CC BY-SA 3.0 (south-east)
 *   4. "WAFCO MILLS - panoramio.jpg", Greensboro, NC, 2012, CC BY-SA 3.0 (north-east)
 *   Aerials: NC OneMap 2012-15, 2016-19 and latest, "free and unrestricted use".
 *
 * SIGNS: FEED - FLOUR WAFCO MILLS CORN MEAL painted along the north front, and
 *   FEEDS FLOUR, WAFCO MILLS, CORN MEAL on the frame mill: each letter's place and
 *   width is read off photos 2 and 3. They are what the mill is known by, so the low
 *   model carries them too, without the two-line words of the south sign. This goes
 *   beyond STYLE.md, "Famous signs", at the user's wish.
 * NIGHT: no night photo; only windows are lit. BARE METAL: none.
 * ESTIMATED (no photo): the whole west side: heights of its wings (two storeys and
 *   one, the office's east parapet measured), its windows; the east windows and
 *   doors behind the trees, repeated from the storeys above; platform depths.
 * LEFT OUT: glazing bars finer than the sash, drainpipes, condensers beside the
 *   platform, fences, the house number, planting.
 */
import { Kit, type Wall, type XY } from './dur-hill-building'
import { rect } from './gso-preyer-courthouse'
import { plate, turned } from './gso-woolworth'
import { Pen, strokes, type Pt } from './lettering'
import type { V3 } from './mesh'
import { finish } from './palette'

const BASE = 0.45
/** Walls: east, west of the 1912 mill, its north and south fronts, the older mills' west and south. */
const E = 8.6, W = -14.1, N = 31.5, NS = 20.3, OW = -6.2, S = -5.1, JOIN = 8.9
const LOW = 15.47, HIGH = 17.37, M0 = 22.74, M1 = 28.95, EAVE = 14.87, T = 0.45
const ANCHOR: XY = [0, 13]
type Row = readonly [number, number]
const R1: Row = [2.8, 4.52], R2: Row = [6.72, 8.45], R3: Row = [10.86, 12.55], R4: Row = [14.3, 16.05]

/** Sign letters: left and right edges in metres from the wall's east end, read off photo 2. */
const FRONT: [string, number, number][] = [
  ['F', 0.42, 0.82], ['E', 0.97, 1.37], ['E', 1.53, 1.91], ['D', 2.02, 2.49], ['-', 2.72, 3.1], ['F', 3.37, 3.81], ['L', 3.99, 4.32], ['O', 4.42, 4.9], ['U', 4.98, 5.41], ['R', 5.53, 5.95],
  ['W', 7.22, 8.4], ['A', 8.42, 9.25], ['F', 9.29, 9.83], ['C', 9.9, 10.62], ['O', 10.69, 11.58], ['M', 12.34, 13.27], ['I', 13.3, 13.54], ['L', 13.91, 14.51], ['L', 14.75, 15.4], ['S', 15.57, 16.23],
  ['C', 16.92, 17.49], ['O', 17.53, 18.06], ['R', 18.09, 18.6], ['N', 18.69, 19.22], ['M', 19.77, 20.4], ['E', 20.56, 20.92], ['A', 20.96, 21.51], ['L', 21.54, 21.98],
]
/** Plain painted capitals: centre lines inside a w by h box for a brush t wide. */
function letter(c: string, w: number, h: number, t: number): Pen {
  const q = new Pen(), a = t / 2, r = w - a, u = h - a, m = w / 2
  switch (c) {
    case '-': q.moveTo([0, h * 0.5]).lineTo([w, h * 0.5]); break
    case 'I': q.moveTo([m, 0]).lineTo([m, h]); break
    case 'L': q.moveTo([a, h]).lineTo([a, a]).lineTo([w, a]); break
    case 'F': q.moveTo([a, 0]).lineTo([a, u]).lineTo([w, u]); q.moveTo([a, h * 0.5]).lineTo([w * 0.88, h * 0.5]); break
    case 'E': q.moveTo([w, u]).lineTo([a, u]).lineTo([a, a]).lineTo([w, a]); q.moveTo([a, h * 0.51]).lineTo([w * 0.92, h * 0.51]); break
    case 'D': q.moveTo([a, a]).lineTo([a, u]).lineTo([w * 0.4, u]).quadTo([r, u], [r, h * 0.5], 3).quadTo([r, a], [w * 0.4, a], 3).lineTo([a, a]); break
    case 'O': q.circle([m, h / 2], m - a, h / 2 - a, 12); break
    case 'C': q.moveTo([w, h * 0.78]).quadTo([w * 0.85, u], [m, u], 2).quadTo([a, u], [a, h / 2], 3).quadTo([a, a], [m, a], 3).quadTo([w * 0.85, a], [w, h * 0.22], 2); break
    case 'U': q.moveTo([a, h]).lineTo([a, h * 0.36]).quadTo([a, a], [m, a], 3).quadTo([r, a], [r, h * 0.36], 3).lineTo([r, h]); break
    case 'R': q.moveTo([a, 0]).lineTo([a, u]).lineTo([m, u]).quadTo([r, u], [r, h * 0.73], 2).quadTo([r, h * 0.47], [m, h * 0.47], 2).lineTo([a, h * 0.47]); q.moveTo([m, h * 0.45]).lineTo([r, 0]); break
    case 'S': q.moveTo([w * 0.95, h * 0.8]).quadTo([w * 0.8, u], [m, u], 2).quadTo([a, u], [a, h * 0.74], 2).quadTo([a, h * 0.58], [m, h * 0.51], 2).quadTo([r, h * 0.43], [r, h * 0.27], 2).quadTo([r, a], [m, a], 2).quadTo([w * 0.18, a], [w * 0.04, h * 0.2], 2); break
    case 'N': q.moveTo([a, 0]).lineTo([a, h]); q.moveTo([a, h * 0.94]).lineTo([r, h * 0.06]); q.moveTo([r, 0]).lineTo([r, h]); break
    case 'M': q.moveTo([a, 0]).lineTo([a + w * 0.06, h]); q.moveTo([a + w * 0.06, h * 0.93]).lineTo([m, h * 0.28]).lineTo([r - w * 0.06, h * 0.93]); q.moveTo([r - w * 0.06, h]).lineTo([r, 0]); break
    case 'A': q.moveTo([a, 0]).lineTo([m, u]).lineTo([r, 0]); q.moveTo([w * 0.24, h * 0.3]).lineTo([w * 0.76, h * 0.3]); break
    case 'W': q.moveTo([a, h]).lineTo([w * 0.29, a]).lineTo([m, h * 0.8]).lineTo([w * 0.71, a]).lineTo([r, h]); break
    default: throw new Error(`no letter ${c}`)
  }
  return q
}

function build(D: boolean) {
  const base = {
    brick: finish('red-brick', 0xa8604f), siding: finish('cream-siding', 0xece7da), window: { name: 'window', color: 0x7d8f9c, roughness: 0.35 },
    roof: finish('dark-roof', 0x767c82), black: finish('sign-black', 0x43464d), wood: finish('weathered-timber', 0x8f8578),
  }
  const k = new Kit(D ? { ...base, corbel: finish('dark-corbel', 0x7d4a40), red: finish('red-paint', 0x95433b), sash: finish('white-sash', 0xf4f1ea), cap: finish('coping', 0x8c4a40), shade: finish('shaded-recess', 0x625c57), vent: finish('grey-metal', 0xb9bcbd) } : base, 'brick', D)
  if (!D) Object.assign(k.parts, { corbel: k.parts.brick, red: k.parts.brick, sash: k.parts.siding, cap: k.parts.brick, shade: k.parts.black, vent: k.parts.roof })
  const P = k.parts, wall = (a: XY, b: XY) => k.wall(a, b)
  const quad = (m: string, a: V3, b: V3, c: V3, d: V3) => P[m].quad(a, b, c, d)

  // ---- Openings.
  /** Sash window under a segmental arch, in brick; `door` runs a red leaf up to a transom. */
  const arched = (w: Wall, s: number, half: number, [z0, z1]: Row, door = false) => {
    if (!D) { w.rect('window', s - half, s + half, z0, z1 + 0.12, 0.04); return }
    const arc: Pt[] = Array.from({ length: 6 }, (_, i) => { const t = 1 - (2 * i) / 5; return [s + t * (half + 0.05), z1 + 0.27 - 0.2 * t * t] })
    plate(P.red, w, [[s - half - 0.05, z0 - 0.02], [s + half + 0.05, z0 - 0.02], ...arc], 0.02)
    const g = half - 0.05
    w.rect('sash', s - half, s + half, z0, z1, 0.035)
    if (door) {
      w.rect('window', s - g, s + g, z1 - 0.42, z1 - 0.05, 0.05)
      w.rect('red', s - half, s + half, z0, z1 - 0.48, 0.045)
      const n = half > 0.55 ? 2 : 1, q = (2 * g) / n
      for (let i = 0; i < n; i++) w.rect('window', s - g + i * q + 0.09, s - g + (i + 1) * q - 0.09, z0 + 0.35, z1 - 0.58, 0.06)
      return
    }
    const mid = (z0 + z1) / 2
    w.rect('window', s - g, s + g, z0 + 0.05, z1 - 0.05, 0.05)
    w.rect('sash', s - g, s + g, mid - 0.03, mid + 0.03, 0.065)
    for (const e of [-1, 1]) w.rect('sash', s + (e * g) / 3 - 0.014, s + (e * g) / 3 + 0.014, z0 + 0.05, z1 - 0.05, 0.06)
    w.block('corbel', s - half - 0.08, s + half + 0.08, z0 - 0.13, z0 - 0.02, 0, 0.09, true)
  }
  /** The corbelled ripple over a bay's windows. */
  const ripple = (w: Wall, a: number, b: number, at: number[], z1: number) => {
    if (!D) return
    const pts: Pt[] = [[a, z1 + 0.22]]
    at.forEach((c, i) => {
      if (i) pts.push([(c + at[i - 1]) / 2, z1 + 0.26]); else if (c - 0.72 > a + 0.05) pts.push([c - 0.72, z1 + 0.22])
      pts.push([c - 0.38, z1 + 0.41], [c, z1 + 0.49], [c + 0.38, z1 + 0.41])
    })
    if (at[at.length - 1] + 0.72 < b - 0.05) pts.push([at[at.length - 1] + 0.72, z1 + 0.22])
    pts.push([b, z1 + 0.22])
    strokes(P.corbel, [pts], { width: 0.13, depth: 0, flat: true, place: (u, v) => w.p(u, v, 0.05) })
  }
  /** Sash window in plain boards, in siding. */
  const boarded = (w: Wall, s: number, half: number, [z0, z1]: Row) => {
    if (!D) { w.rect('window', s - half, s + half, z0, z1, 0.04); return }
    w.block('sash', s - half - 0.13, s + half + 0.13, z0 - 0.13, z1 + 0.13, 0, 0.04, true)
    w.rect('red', s - half, s + half, z0, z1, 0.05)
    const g = half - 0.05, mid = (z0 + z1) / 2
    w.rect('window', s - g, s + g, z0 + 0.06, z1 - 0.05, 0.06); w.rect('red', s - g, s + g, mid - 0.03, mid + 0.03, 0.075)
    for (const e of [-1, 1]) w.rect('sash', s + (e * g) / 3 - 0.014, s + (e * g) / 3 + 0.014, z0 + 0.06, z1 - 0.05, 0.07)
  }

  // ---- The mill of 1912. North front: x runs from the east end.
  const nf = wall([E, N], [W, N]), nx = (x: number) => E - x
  nf.rect('brick', 0, nf.L, BASE, EAVE - 0.35)
  const bays: [number, number, number[]][] = [[5.03, 8.6, [7.81, 6.25]], [0.04, 5.03, [3.38, 1.84]], [-4.76, 0.04, [-1.43, -2.99]], [-9.6, -4.76, [-6.28, -7.87]], [W, -9.6, [-10.97, -12.5]]]
  for (const [a, b, at] of bays) {
    const s0 = nx(b) + 0.2, s1 = nx(a) - 0.2
    for (const r of [R2, R3]) { for (const x of at) arched(nf, nx(x), 0.47, r); ripple(nf, s0, s1, at.map(nx), r[1]) }
    ripple(nf, s0, s1, at.map(nx), R1[1])
  }
  const D1: Row = [2.42, 4.52]
  for (const [x, half, door] of [[7.81, 0.47, 0], [6.25, 0.42, 1], [3.38, 0.5, 0], [1.76, 0.5, 0], [-1.2, 0.72, 1], [-2.98, 0.4, 1], [-6.28, 0.48, 0], [-8.05, 0.72, 1], [-10.97, 0.47, 0], [-12.5, 0.47, 0]]) arched(nf, nx(x), half, door ? D1 : R1, !!door)
  // Piers up to a corbelled course.
  const PD = 0.13
  for (const x of [5.03, 0.04, -4.76, -9.6]) nf.block('brick', nx(x) - 0.26, nx(x) + 0.26, BASE, 14.02, 0, PD)
  nf.block('brick', 0, 0.22, BASE, 14.02, 0, PD); nf.block('brick', nf.L - 0.3, nf.L, BASE, 14.02, 0, PD)
  nf.block('brick', 0, nf.L, 14.02, EAVE - 0.35, 0, PD + 0.02, true)
  // Painted sign, carried over the piers.
  {
    const z0 = 9.03, z1 = 10.58, d = PD + 0.02, a = 0.05, b = nx(-13.62)
    if (D) nf.block('black', a, b, z0, z1, 0, d, true); else nf.rect('black', a, b, z0, z1, d + 0.02)
    const f = d + (D ? 0.012 : 0.05), t = 0.09, i = 0.03
    for (const [p, q, r, s] of [[a + i, b - i, z0 + i, z0 + i + t], [a + i, b - i, z1 - i - t, z1 - i], [a + i, a + i + t, z0 + i + t, z1 - i - t], [b - i - t, b - i, z0 + i + t, z1 - i - t]]) nf.rect('sash', p, q, r, s, f)
    FRONT.forEach(([c, l, r], n) => {
      const big = n > 9 && n < 20, h = big ? 0.99 : 0.67, t = c === 'I' ? r - l : big ? 0.24 : 0.16
      strokes(P.sash, letter(c, r - l, h, t).paths, { lines: [], width: t, depth: 0, flat: true, place: (u, v) => nf.p(l + u, (big ? 9.34 : 9.46) + v, f) })
    })
  }
  // Ends: four bays, the middle two rising as the monitor. y runs from the south on the east, from the north on the west.
  const YS = [22.15, 24.62, 27.08, 29.6]
  for (const east of [true, false]) {
    const w = east ? wall([E, NS], [E, N]) : wall([W, N], [W, NS]), at = (y: number) => (east ? y - NS : N - y)
    const pts: Pt[] = [[0, BASE], [w.L, BASE], [w.L, LOW]]
    const [m0, m1] = east ? [at(M0), at(M1)] : [at(M1), at(M0)]
    pts.push([m1, LOW], [m1, HIGH], [m0, HIGH], [m0, LOW], [0, LOW])
    plate(P.brick, w, pts, 0)
    // Backs of the parapets over the roofs, and their copings.
    for (const [a, b, z, r] of [[NS, M0, LOW, 14.6], [M0, M1, HIGH, 15.9], [M1, N, LOW, 14.6]] as const) {
      const [s0, s1] = [at(a), at(b)].sort((p, q) => p - q)
      w.behind('brick', s0, s1, r, z, -T)
      if (D) w.block('cap', s0 - 0.06, s1 + 0.06, z, z + 0.13, -T - 0.06, 0.12, true); else w.level('brick', s0, s1, z, -T, 0)
      if (D) w.behind('cap', s0 - 0.06, s1 + 0.06, z, z + 0.13, -T - 0.06)
      w.cross('brick', s0, r, z, -T, 0, false); w.cross('brick', s1, r, z, -T, 0, true)
    }
    if (D) for (const [a, b, z] of [[NS, M0, LOW], [M0, M1, HIGH], [M1, N, LOW]] as const) { const [s0, s1] = [at(a), at(b)].sort((p, q) => p - q); w.block('brick', s0, s1, z - 0.55, z - 0.3, 0, 0.07, true); w.block('brick', s0, s1, z - 0.3, z, 0, 0.12, true) }
    for (const [y, half, top] of [[20.6, 0.3, LOW - 0.55], [23.2, 0.25, 14], [25.75, 0.25, HIGH - 0.55], [28.45, 0.25, 14], [31.2, 0.3, LOW - 0.55]]) w.block('brick', at(y) - half, at(y) + half, BASE, top, 0, PD)
    const edges = [20.9, 23.2, 25.75, 28.45, 30.9]
    YS.forEach((y, i) => {
      const hidden = !east && i < 2, c = at(y), [a, b] = [at(edges[i]), at(edges[i + 1])].sort((p, q) => p - q)
      for (const r of [R1, R2, R3]) {
        if (hidden && r !== R3) continue
        if (r === R1 && !east && i === 2) continue
        r === R1 && i === 0 ? arched(w, c, 0.55, D1, true) : arched(w, c, 0.42, r); ripple(w, a + 0.24, b - 0.24, [c], r[1])
      }
      if (i === 1 || i === 2) { arched(w, c, 0.42, R4); ripple(w, a + 0.24, b - 0.24, [c], R4[1]) }
    })
  }
  // Roofs: a slope each side of the monitor, its windowed walls and flat top.
  {
    const a = W + T, b = E - T, in0 = 15.2
    quad('roof', [a, N + 0.3, EAVE], [a, M1, in0], [b, M1, in0], [b, N + 0.3, EAVE])
    // Dark gutter board under the eave.
    nf.block('roof', 0.02, nf.L - 0.02, EAVE - 0.4, EAVE, 0, 0.32, true)
    quad('roof', [a, M0, in0], [a, NS, in0 - 0.2], [b, NS, in0 - 0.2], [b, M0, in0])
    wall([W + T, NS], [OW, NS]).rect('brick', 0, OW - W - T, BASE, in0 - 0.2)
    wall([W, NS], [OW, NS]).rect('brick', 0, OW - W, BASE, in0 - 0.2, 0.01)
    const c = wall([b, M1 - 0.05], [a, M1 - 0.05]), sth = wall([a, M0 + 0.05], [b, M0 + 0.05]), s = (x: number) => b - x
    c.rect('siding', 0, c.L, in0 - 0.05, 16.2); sth.rect('siding', 0, sth.L, in0 - 0.05, 16.2)
    for (const x of [7.68, 6.05, 3.41, 2.3, -1.1, -2.95, -6.38, -7.5, -10.64, -12.3]) {
      if (D) c.rect('red', s(x) - 0.46, s(x) + 0.46, 15.4, 16.06, 0.02)
      c.rect('window', s(x) - 0.4, s(x) + 0.4, 15.46, 16.02, 0.04)
    }
    k.box(rect(a, b, M0 - 0.25, M1 + 0.25), 16.2, 16.42, 'roof', 'roof', true)
    k.box(rect(-5.6, -0.4, NS - 0.4, M0 - 0.2), 14.9, 16.4, 'siding', 'roof')
    if (D) for (const x of [6.91, 4.61, 1.18, -0.06, -4.08, -4.94, -8.71, -11.39]) turned(P.cap, [x, 30.3], [[0.1, 14.9], [0.1, 15.24], [0.3, 15.24], [0.04, 15.42]], 8)
  }

  // ---- The mills of 1893 (boards) and 1907 (brick), under one roof that falls to the west.
  const ZE = 15.59, ZW = 14.82, fall = (x: number) => ZW + ((ZE - ZW) * (x - OW)) / (E - OW)
  const F: Row[] = [[6.12, 7.92], [9.14, 10.94], [12.33, 14.12]], F0: Row = [2.75, 4.35]
  const es = wall([E, S], [E, JOIN]), eb = wall([E, JOIN], [E, NS])
  es.rect('siding', 0, es.L, BASE, ZE); eb.rect('brick', 0, eb.L, BASE, ZE - 0.1)
  for (const r of [...F, F0]) { boarded(es, -0.16 - S, 0.4, r); if (r !== F0) for (const y of [4.55, 5.83]) boarded(es, y - S, 0.4, r) }
  const door = (w: Wall, s: number, half: number, z0: number, z1: number) => { w.rect('sash', s - half - 0.14, s + half + 0.14, z0, z1 + 0.14, 0.03); w.rect('shade', s - half, s + half, z0, z1, 0.05) }
  door(es, 5.2 - S, 0.8, 2.42, 4.5)
  for (const y of [9.8, 13.62, 18.2]) for (const r of [[12.18, 13.9], [8.95, 10.65], [5.85, 7.55]] as Row[]) arched(eb, y - JOIN, 0.38, r)
  for (const y of [11.6, 16]) arched(eb, y - JOIN, 0.7, D1, true)
  arched(eb, 13.8 - JOIN, 0.38, R1)
  // West side, unseen in photos: the same rhythm on the two upper storeys.
  const wb = wall([OW, NS], [OW, JOIN]), ws = wall([OW, JOIN], [OW, S])
  wb.rect('brick', 0, wb.L, BASE, ZW); ws.rect('siding', 0, ws.L, BASE, ZW)
  for (const y of [18.2, 13.62]) for (const r of [[12.18, 13.9], [8.95, 10.65]] as Row[]) arched(wb, NS - y, 0.38, r)
  for (const y of [5.2, -0.16]) for (const r of F.slice(1)) boarded(ws, JOIN - y, 0.4, r)
  // South front, its top stepped up over the middle.
  const sf = wall([OW, S], [E, S]), sx = (x: number) => x - OW, L = sf.L
  const top: Pt[] = [[L, ZE + 0.13], [L - 0.3, ZE + 0.13], [L - 0.3, ZE - 0.04], [sx(5.1), 15.3], [sx(5.1), 15.8], [sx(2.16), 15.8], [sx(2.16), 15.16], [0, ZW]]
  plate(P.siding, sf, [[0, BASE], [L, BASE], ...top], 0, -0.3, true)
  if (D) {
    // Coping along the top, and the ledge under the terrace screen.
    strokes(P.cap, [[[sx(5.1), 15.86], [sx(2.16), 15.86]]], { width: 0.12, depth: 0.42, place: (u, v, d) => sf.p(u, v, d - 0.36) })
    for (const [a, b, za, zb] of [[sx(2.16), 0, 15.2, ZW + 0.04], [L - 0.3, sx(5.1), ZE, 15.34]]) strokes(P.roof, [[[a, za], [b, zb]]], { width: 0.1, depth: 0.42, place: (u, v, d) => sf.p(u, v, d - 0.36) })
    strokes(P.sash, [[[0, 12.72], [sx(2.16), 13.12]], [[sx(2.16), 13.12], [sx(2.16), 15.1]]], { width: 0.09, depth: 0.05, place: (u, v, d) => sf.p(u, v, d) })
  }
  // The terrace's corner opening.
  sf.rect('sash', sx(-5.98), sx(-4.66), 12.76, 14.42, 0.03); sf.rect(D ? 'shade' : 'black', sx(-5.84), sx(-4.8), 12.88, 14.3, 0.05)
  for (const r of F) { boarded(sf, sx(5.42), 0.4, r); boarded(sf, sx(6.64), 0.4, r) }
  for (const r of F.slice(0, 2)) { boarded(sf, sx(1.02), 0.4, r); boarded(sf, sx(-3.72), 0.4, r) }
  for (const x of [5.22, 6.44, -4.65]) boarded(sf, sx(x), 0.38, F0)
  door(sf, sx(0.62), 0.95, 1.72, 4)
  // Board lines, few and faint, stand for the siding.
  if (D) for (const z of [5.6, 13.0, 14.4]) for (const w of [es]) w.block('siding', 0, w.L, z, z + 0.05, 0, 0.025, true)
  {
    const z0 = 8.08, z1 = 8.98, f = D ? 0.05 : 0.1
    sf.rect('black', 0, L - 0.12, z0, z1, D ? 0.035 : 0.05)
    const word = (text: string, a: number, b: number, z: number, h: number, t: number) => {
      const adv = (c: string) => (c === 'I' ? 0.36 : c === 'W' ? 1.3 : c === 'M' ? 1.15 : c === 'L' || c === 'E' || c === 'F' ? 0.72 : 0.9), gap = 0.16
      const q = (b - a) / ([...text].reduce((n, c) => n + adv(c) + gap, 0) - gap); let u = a
      for (const c of text) { const w = adv(c) * q; strokes(P.sash, letter(c, w, h, c === 'I' ? Math.min(t, w) : t).paths, { lines: [], width: c === 'I' ? w * 0.8 : t, depth: 0, flat: true, place: (p, v) => sf.p(sx(u) + p, z + v, f) }); u += w + gap * q }
    }
    word('WAFCO', -2.45, 0.68, 8.19, 0.67, 0.19); word('MILLS', 1.18, 3.77, 8.19, 0.67, 0.19)
    if (D) { word('FEEDS', -5.72, -4.34, 8.57, 0.33, 0.085); word('FLOUR', -5.84, -4.3, 8.18, 0.33, 0.085); word('CORN', 6.05, 7.42, 8.6, 0.34, 0.085); word('MEAL', 6, 7.44, 8.19, 0.34, 0.085) }
  }
  // Their roof, with the east and west walls' lips over it.
  {
    const d = 0.14
    quad('roof', [OW, S, fall(OW) - d], [E, S, fall(E) - d], [E, NS, fall(E) - d], [OW, NS, fall(OW) - d])
    // Where the roof ends above the 1912 mill's southern slope.
    quad('brick', [E - T, NS, 14.9], [OW, NS, 14.9], [OW, NS, fall(OW) - d], [E - T, NS, fall(E - T) - d])
    for (const [w, z] of [[es, ZE], [eb, ZE - 0.1], [wb, ZW], [ws, ZW]] as const) { w.level(w === es || w === ws ? 'siding' : 'brick', 0, w.L, z, -0.25, 0); w.behind('roof', 0, w.L, z - 0.4, z, -0.25); if (D) w.block('cap', 0, w.L, z, z + 0.07, -0.25, 0.05, true) }
    const on = (x: number, y: number, a: number, b: number, h: number, m: string) => k.box(rect(x - a / 2, x + a / 2, y - b / 2, y + b / 2), fall(x) - 0.35, fall(x) - d + h, m)
    for (const x of [-4.1, -2.6]) for (const y of [18.2, 11.7]) on(x, y, 1.2, 1.2, 0.35, D ? 'vent' : 'siding')
    on(-2.6, 15.2, 1, 2.5, 0.45, 'brick')
    if (D) { on(3.2, 11.9, 1.9, 3, 0.3, 'roof'); for (const [x, y] of [[0.6, 4.6], [0.4, 2], [4.2, 4.3], [4.3, 2.2], [3.7, 17.2], [4.2, 15.6]]) on(x, y, 0.8, 0.8, 0.75, 'vent') }
  }

  // ---- South loading platform under its shed roof.
  const FL = 1.7, OUT = -8.5, deck = (r: XY[], z: number) => k.box(r, BASE, z, 'wood')
  deck(rect(1.5, E, OUT, S), FL); deck(rect(-6.3, -0.75, OUT, S), FL); deck(rect(-0.75, 1.5, -7, S), FL)
  { const n = D ? 6 : 3; for (let i = 1; i < n; i++) deck(rect(-0.75, 1.5, OUT + ((i - 1) * 1.5) / (n - 1), -7), BASE + ((FL - BASE) * i) / n) }
  {
    const a = OW - 0.2, b = E, y0 = S, y1 = -8.05, z0 = 5.4, z1 = 4.55, t = 0.18
    quad('roof', [a, y1, z1], [b, y1, z1], [b, y0, z0], [a, y0, z0]); quad('roof', [a, y0, z0 - t], [b, y0, z0 - t], [b, y1, z1 - t], [a, y1, z1 - t])
    quad('roof', [a, y1, z1 - t], [b, y1, z1 - t], [b, y1, z1], [a, y1, z1])
    quad('siding', [b, y1, z1 - t], [b, y0, z0 - t], [b, y0, z0], [b, y1, z1]); quad('siding', [a, y0, z0 - t], [a, y1, z1 - t], [a, y1, z1], [a, y0, z0])
    for (const x of [8.05, 4.95, 1.83, -1.2, -4.4]) k.box(rect(x - 0.18, x + 0.18, -7.78, -7.42), FL, 4.55, 'black')
  }
  // ---- Platform along the north front and the east side.
  const NF = 2.4, ND = 33.1, EX = 9.9
  deck(rect(-3.6, EX, N, ND), NF); deck(rect(-13.4, -6.1, N, ND), NF); deck(rect(-6.1, -3.6, N, 32.1), NF); deck(rect(E, EX, 8.9, N), NF)
  { const n = D ? 6 : 3; for (let i = 1; i < n; i++) deck(rect(-6.1, -3.6, 32.1, ND + 0.6 - ((i - 1) * 1.6) / (n - 1)), BASE + ((NF - BASE) * i) / n) }
  if (D) {
    // Red rails on posts.
    const rail = (a: XY, b: XY, z: number) => {
      const w = wall(a, b), n = Math.max(1, Math.round(w.L / 2.4))
      for (const h of [0.5, 0.95]) { w.block('red', 0, w.L, z + h - 0.05, z + h + 0.05, -0.06, 0, true); w.behind('red', 0, w.L, z + h - 0.05, z + h + 0.05, -0.06) }
      for (let i = 0; i <= n; i++) { const s = Math.min(w.L - 0.05, Math.max(0.05, (i * w.L) / n)); w.block('red', s - 0.05, s + 0.05, z, z + 1, -0.06, 0.02); w.behind('red', s - 0.05, s + 0.05, z, z + 1, -0.06) }
    }
    rail([1.5, OUT + 0.08], [E, OUT + 0.08], FL); rail([-6.3, OUT + 0.08], [-0.75, OUT + 0.08], FL)
    rail([EX - 0.05, ND - 0.08], [-3.6, ND - 0.08], NF); rail([-6.1, ND - 0.08], [-13.4, ND - 0.08], NF); rail([EX - 0.08, 8.9], [EX - 0.08, ND - 0.05], NF)
  }

  // ---- West wings, from the aerials: office, the range behind it, engine room.
  const hip = (r: XY[], z: number, h: number, t: number) => {
    const o = k.inset(r, -0.3), i = k.inset(r, t), at = (q: XY[], y: number) => q.map(([x, v]): V3 => [x, v, y])
    P.siding.loft([at(r, z - 0.15), at(o, z - 0.15), at(o, z)]); P.roof.loft([at(o, z), at(i, z + h)]); k.lid(i, z + h, 'roof')
  }
  const off = rect(-12.1, -6.45, -7.8, -1.2), O: Row = [3.1, 5.1]
  k.ring(off).forEach((w, i) => { w.rect('brick', 0, w.L, BASE, 6.5); if (i === 0) for (const q of [0.27, 0.73]) arched(w, w.L * q, 0.5, O); if (i === 3) for (const q of [0.25, 0.75]) arched(w, w.L * q, 0.5, O) })
  hip(off, 6.5, 0.9, 2.5)
  k.box(rect(-6.62, OW, -7.95, S), BASE, 7.3, 'brick', D ? 'cap' : 'brick')
  { const r = rect(-10.6, OW, -1.2, 13.4), w = wall([-10.6, 13.4], [-10.6, -1.2]); w.rect('brick', 0, w.L, BASE, 6.4); for (const y of [2, 5.5, 9]) arched(w, 13.4 - y, 0.5, O); quad('roof', [r[0][0] - 0.2, r[0][1], 6.38], [OW, r[1][1], 7.1], [OW, r[2][1], 7.1], [r[3][0] - 0.2, r[3][1], 6.38]); w.block('siding', 0, w.L, 6.2, 6.38, 0, 0.2, true); wall([OW, 13.4], [-10.6, 13.4]).rect('brick', 0, 4.4, BASE, 6.7) }
  const eng = rect(-21.2, W, 13.4, 26.7), G: Row[] = [[2.9, 4.9], [6.3, 8]]
  k.ring(eng).forEach((w, i) => {
    w.rect('brick', 0, w.L, BASE, 8.9)
    const at = i === 3 ? [0.14, 0.38, 0.62, 0.86] : i === 1 ? [] : [0.28, 0.72]
    for (const q of at) for (const r of G) arched(w, w.L * q, 0.62, r)
  })
  hip(eng, 8.9, 1.15, 2.9)
  k.box(rect(-21.4, W, 26.4, 26.85), 8.6, 9.6, 'brick', D ? 'cap' : 'brick', true)
  { const w = wall([W, 14], [-9.9, 14]); w.rect('brick', 0, w.L, BASE, 8.8); arched(w, w.L / 2, 0.6, G[1]); wall([-9.9, 14], [-9.9, NS]).rect('brick', 0, NS - 14, BASE, 8.8); k.lid(rect(W, -9.9, 14, NS), 8.8, 'roof') }

  for (const p of new Set(Object.values(P))) for (let i = 1; i < p.pos.length; i += 3) { p.pos[i] -= BASE; p.pos[i - 1] -= ANCHOR[0]; p.pos[i + 1] += ANCHOR[1] }
  return k
}

if (import.meta.main) for (const d of [false, true]) await build(d).write('gso-wafco-mills', `gso-wafco-mills${d ? '.detail' : ''}.glb`, 0, 0)
