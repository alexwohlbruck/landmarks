/**
 * Greensboro History Museum, 130 Summit Avenue, Greensboro, North Carolina: the First
 * Presbyterian Church of 1892 (L. B. Valk & Son), its Smith Memorial Building of 1903
 * (C. C. Hook), the link of 1938 between them (William C. Holleyman Jr.), and a later
 * brick wing to the east. Original procedural geometry, CC0-1.0.
 *
 *   bun generators/gso-history-museum.ts
 *
 * Writes the low and the detail model. Frame: x east, y north (bearing 0), metres about
 * the centroid of OSM way/414239324; y = 0 of the model is the lowest ground under it,
 * at the north-east corner. The lawn on Church Street is about 1.5 higher.
 *
 * HEIGHTS (no lidar covers Greensboro; none published): five photos of the west side
 *   solved together on the OSM outline (G24, G17, G5, G40, G41 below), eye heights from
 *   the terrain grid; residuals mostly under 5 px, standard error about 0.25 all
 *   together and better against each other. Above y = 0: church ridge 14.6, tower 15.4,
 *   cupola 18.5, Smith ridge 17.5, link ridge 11.7. Four more photos of the north side,
 *   tied in by the sill course, give the rotunda's eaves 13.5 and the wing 10.3 (+/- 0.4).
 *   Windows, courses, arches and bays are read off rectified photos.
 * PLAN: OSM for the outline; NC OneMap orthophotos for ridges, hips, dormers, the
 *   rotunda, the flat roofs, plant and the wing's second curve.
 * FACTS (National Register nomination GF0178, 1984): dates, architects, the tower cut
 *   down in 1954, the eleven bays, the cemetery behind.
 * ESTIMATED from the aerials alone: heights of the roofs behind the church and link.
 * UNSEEN: the rear walls of church and link, the wing's east end and most of its south
 *   wall. They follow the seen parts in plain windows; the nomination counts eleven
 *   behind the link, the model draws ten.
 *   The wing is newer than the nomination; no source found gives its date or architect.
 * LEFT OUT: snow guards, slate courses, about half the glazing bars, lamps on posts, benches, the
 *   flagpole and the plaques (not the building), the two changing banners.
 *
 * LETTERING beyond STYLE.md's "Famous signs", at the user's wish: GREENSBORO HISTORICAL
 *   MUSEUM over both doors, in the detail model. MUSEUM is about 0.2 high; FOUNDED 1924
 *   below it, 0.1 high, is left out.
 * STAINED GLASS: the big west window is dark glass from outside, drawn as `window`.
 * METAL: none; the tower roof and finial are green, weathered copper.
 * NIGHT: no night photo was found; the wall lanterns and the windows glow.
 *
 * PHOTOS (evidence), commons.wikimedia.org/wiki/File:...
 *   Warren LeMay, CC0 (11 Oct 2019), in Greensboro, NC (...).jpg:
 *     Old First Presbyterian Church (Richardson Civic Center): 48988031021 (G24),
 *       48987473438 (G17), 48987466003 (G10), 48987470908 (G12), 48988029741 (G22)
 *     Richardson Civic Center: 48987468183 (G29)
 *     Smith Memorial Building (Richardson Civic Center): 48987474113 (G40),
 *       48987474218 (G41), 48987467023 (G37), 48987474758 (G42), 48988033656 (G51),
 *       48987464028 (G33), 48988217152 (G54)
 *     History Museum Addition, (Richardson Civic Center): 48987464913 (G7), 48987475128 (G8),
 *       48988229502 (G9)
 *   Indy beetle, CC BY-SA 4.0 (26 Sept 2016): Greensboro_Historical_Museum.jpg (G5)
 *   Greensboro, NC (panoramio), CC BY-SA 3.0 (2012): the 360 degree pan from the park (G6)
 * Aerials: NC OneMap, terms: free and unrestricted use.
 */
import { Kit, type Wall, type XY } from './dur-hill-building'
import { plate, turned } from './gso-woolworth'
import { Pen, strokes, type Pt } from './lettering'
import type { V3 } from './mesh'
import { PALETTE, finish } from './palette'

/** The lowest ground under the outline, in the photo fits' heights. */
const B = 1.0
type Win = {
  s: number; w: number; z0: number; z1: number
  /** Flat head, round head or full circle. */
  k?: 'r' | 'a' | 'o'
  /** Width of a brick pier that splits a pair. */
  split?: number
  /** Two round-headed lights under a small round one. */
  twin?: boolean
  sheet?: string; lin?: 'flat' | 'flare'; ring?: number; sill?: boolean
  bars?: [number, number]
  /** Laid on the wall instead of cut into it. */
  flat?: boolean
}
const arcs = (s: number, z: number, r: number, a0: number, a1: number, n: number): Pt[] => Array.from({ length: n + 1 }, (_, i) => { const a = a0 + ((a1 - a0) * i) / n; return [s + r * Math.cos(a), z + r * Math.sin(a)] })
const rect = (x0: number, x1: number, y0: number, y1: number): XY[] => [[x0, y0], [x1, y0], [x1, y1], [x0, y1]]

/** The sign's capitals on their centre lines, cap height 1: [advance, strokes]. */
const LETTERS: Record<string, [number, (p: Pen) => void]> = {
  G: [0.95, (p) => p.moveTo([0.68, 0.82]).cubicTo([0.3, 1.2], [0, 0.8], [0, 0.5], 4).cubicTo([0, 0.1], [0.4, -0.15], [0.7, 0.12], 4).lineTo([0.7, 0.42]).lineTo([0.48, 0.42])],
  R: [0.8, (p) => { p.moveTo([0.05, 0]).lineTo([0.05, 1]).lineTo([0.3, 1]).cubicTo([0.62, 1], [0.62, 0.52], [0.3, 0.52], 4).lineTo([0.05, 0.52]); p.moveTo([0.3, 0.52]).lineTo([0.62, 0]) }],
  E: [0.72, (p) => { p.moveTo([0.52, 1]).lineTo([0.05, 1]).lineTo([0.05, 0]).lineTo([0.54, 0]); p.moveTo([0.05, 0.52]).lineTo([0.42, 0.52]) }],
  N: [0.92, (p) => p.moveTo([0.05, 0]).lineTo([0.05, 1]).lineTo([0.7, 0]).lineTo([0.7, 1])],
  S: [0.7, (p) => p.moveTo([0.48, 0.84]).cubicTo([0.36, 1.08], [0, 1], [0.05, 0.72], 3).cubicTo([0.1, 0.5], [0.52, 0.55], [0.52, 0.27], 3).cubicTo([0.52, -0.05], [0.1, -0.08], [0, 0.18], 3)],
  B: [0.76, (p) => { p.moveTo([0.05, 0.52]).lineTo([0.28, 0.52]).cubicTo([0.52, 0.55], [0.52, 1], [0.26, 1], 3).lineTo([0.05, 1]).lineTo([0.05, 0]).lineTo([0.3, 0]).cubicTo([0.64, 0], [0.64, 0.5], [0.28, 0.52], 3) }],
  O: [1, (p) => { p.circle([0.4, 0.5], 0.4, 0.5, 10) }],
  H: [0.92, (p) => { p.moveTo([0.05, 0]).lineTo([0.05, 1]); p.moveTo([0.68, 0]).lineTo([0.68, 1]); p.moveTo([0.05, 0.52]).lineTo([0.68, 0.52]) }],
  I: [0.32, (p) => p.moveTo([0.05, 0]).lineTo([0.05, 1])],
  T: [0.76, (p) => { p.moveTo([0, 1]).lineTo([0.6, 1]); p.moveTo([0.3, 1]).lineTo([0.3, 0]) }],
  C: [0.88, (p) => p.moveTo([0.68, 0.82]).cubicTo([0.3, 1.2], [0, 0.8], [0, 0.5], 4).cubicTo([0, 0.1], [0.4, -0.15], [0.7, 0.18], 4)],
  A: [0.86, (p) => { p.moveTo([0, 0]).lineTo([0.34, 1]).lineTo([0.68, 0]); p.moveTo([0.12, 0.34]).lineTo([0.56, 0.34]) }],
  L: [0.68, (p) => p.moveTo([0.05, 1]).lineTo([0.05, 0]).lineTo([0.5, 0])],
  M: [1.08, (p) => p.moveTo([0, 0]).lineTo([0.1, 1]).lineTo([0.42, 0.1]).lineTo([0.74, 1]).lineTo([0.84, 0])],
  U: [0.9, (p) => p.moveTo([0.05, 1]).lineTo([0.05, 0.32]).cubicTo([0.08, -0.12], [0.64, -0.12], [0.67, 0.32], 5).lineTo([0.67, 1])],
  '.': [0.6, (p) => p.moveTo([0.12, 0.5]).lineTo([0.26, 0.5])],
}

function build(D: boolean) {
  const base = {
    brick: finish('red-brick', 0xb36a57), granite: finish('pale-granite', 0xdcd8cf), slate: finish('blue-grey-slate', 0x76818d),
    window: { ...PALETTE.window, color: 0x4c565f }, green: finish('dark-green-trim', 0x46554d), metal: finish('red-metal-roof', 0xc08270),
    lantern: finish('neon-lantern', 0xebe8de, 0.5),
  }
  const k = new Kit(D ? {
    ...base, brown: finish('brown-brick', 0xa5705a), red: finish('dark-red-paint', 0x8f5049), white: finish('white-roof', 0xe9e8e3),
    copper: finish('green-copper', 0x9cc2ae), bronze: finish('lion-bronze', 0x62554e),
  } : base, 'brick', D)
  if (!D) Object.assign(k.parts, { brown: k.parts.brick, red: k.parts.metal, white: k.parts.granite, copper: k.parts.slate, bronze: k.parts.green })
  const P = k.parts, N = D ? 8 : 5
  const W = (x0: number, y0: number, x1: number, y1: number) => k.wall([x0, y0], [x1, y1])

  // ---- Windows
  const shape = (o: Win, i = 0): Pt[] => {
    const r = o.w / 2 - i
    if (o.k === 'o') return arcs(o.s, (o.z0 + o.z1) / 2, r, 0, 2 * Math.PI, N * 2).slice(0, -1)
    if (o.k === 'a') return [[o.s - r, o.z0 + i], [o.s + r, o.z0 + i], ...arcs(o.s, o.z1 - o.w / 2, r, 0, Math.PI, N)]
    return [[o.s - r, o.z0 + i], [o.s + r, o.z0 + i], [o.s + r, o.z1 - i], [o.s - r, o.z1 - i]]
  }
  const dress = (w: Wall, o: Win) => {
    const cut = D && !o.flat, d = cut ? -0.2 : 0.02, h = o.w / 2, sh = o.sheet ?? 'window'
    if (o.ring) {
      const c = o.z1 - (o.k === 'o' ? h : h), n = D ? 8 : 5
      plate(P.granite, w, [...arcs(o.s, c, h + o.ring, 0, Math.PI, n), ...arcs(o.s, c, h, Math.PI, 0, n)], 0.05)
    }
    if (o.lin) { const f = o.lin === 'flare' ? 0.12 : 0, t = o.lin === 'flare' ? 0.4 : 0.26, e = f ? 0.02 : 0.14; if (D && !f) w.block('granite', o.s - h - e, o.s + h + e, o.z1, o.z1 + t, 0, 0.06, true); else plate(P.granite, w, [[o.s - h - e, o.z1], [o.s + h + e, o.z1], [o.s + h + e + f, o.z1 + t], [o.s - h - e - f, o.z1 + t]], 0.05) }
    if (o.sill) { if (D) w.block('granite', o.s - h - 0.12, o.s + h + 0.12, o.z0 - 0.14, o.z0, 0, 0.09, true); else w.rect('granite', o.s - h - 0.1, o.s + h + 0.1, o.z0 - 0.16, o.z0, 0.05) }
    if (!D) { if (o.w > 0.8 && !o.split && sh === 'window' && o.w * (o.z1 - o.z0) > 2) plate(P.green, w, shape(o), 0.02); plate(P[sh], w, shape(o, o.w > 0.8 && sh === 'window' && !o.split ? 0.1 : 0), 0.04); if (o.split) w.rect(k.main, o.s - o.split / 2, o.s + o.split / 2, o.z0, o.z1, 0.05); return }
    if (sh !== 'window') { plate(P[sh], w, shape(o), d); return }
    const f = o.w < 0.7 ? 0.06 : 0.1
    const lights = o.split ? [-1, 1].map((e) => ({ s: o.s + e * (h + o.split! / 2) / 2, w: h - o.split! / 2 })) : [{ s: o.s, w: o.w }]
    if (o.twin) {
      const q = h - f, r = q / 2 - 0.04, zs = o.z1 - h + 0.02
      plate(P.green, w, shape(o), d)
      for (const e of [-1, 1]) plate(P.window, w, shape({ ...o, k: 'a', s: o.s + (e * q) / 2, w: 2 * r, z0: o.z0 + f, z1: zs + r }), d + 0.02)
      plate(P.window, w, arcs(o.s, zs + q * 0.66, q * 0.27, 0, 2 * Math.PI, 8).slice(0, -1), d + 0.02)
      for (const e of [-1, 1]) { w.rect('red', o.s + (e * q) / 2 - 0.02, o.s + (e * q) / 2 + 0.02, o.z0 + f, zs + r, d + 0.035); const z = (o.z0 + zs) / 2; w.rect('red', o.s + (e * q) / 2 - r, o.s + (e * q) / 2 + r, z - 0.025, z + 0.025, d + 0.035) }
      return
    }
    for (const l of lights) {
      const q = { ...o, s: l.s, w: l.w }, x0 = l.s - l.w / 2 + f, x1 = l.s + l.w / 2 - f, top = o.k === 'a' ? o.z1 - h : o.z1 - f
      plate(P.green, w, shape(q), d); plate(P.window, w, shape(q, f), d + 0.02)
      const [c, r] = (([a, b]) => [Math.min(a, o.flat || o.split ? 2 : 3), b > 3 || o.flat ? Math.min(b, 2) : b])(o.bars ?? [2, 3]), bar = (a: number, b: number, z: number, y: number) => w.rect('red', a, b, z, y, d + 0.035)
      for (let i = 1; i < c; i++) { const x = x0 + ((x1 - x0) * i) / c; bar(x - 0.03, x + 0.03, o.z0 + f, top) }
      for (let i = 1; i < r; i++) { const z = o.z0 + f + ((top - o.z0 - f) * i) / r; bar(x0, x1, z - 0.03, z + 0.03) }
      if (o.k === 'a') { bar(x0, x1, top - 0.025, top + 0.025); for (const a of [0.25, 0.5, 0.75]) strokes(P.red, [[[l.s, top], [l.s + (h - f) * Math.cos(a * Math.PI), top + (h - f) * Math.sin(a * Math.PI)]]], { figure: true, width: 0.04, depth: 0, flat: true, place: (s, z) => w.p(s, z, d + 0.04) }) }
      if (o.k === 'o') { bar(l.s - 0.04, l.s + 0.04, o.z0 + f, o.z1 - f); strokes(P.red, [[[-0.7, -0.7], [0.7, 0.7]], [[-0.7, 0.7], [0.7, -0.7]]].map((p) => p.map(([a, b]): Pt => [l.s + a * (h - f), (o.z0 + o.z1) / 2 + b * (h - f)])), { figure: true, width: 0.04, depth: 0, flat: true, place: (s, z) => w.p(s, z, d + 0.03) }) }
    }
    if (o.split) { const a = o.s - o.split / 2, b = o.s + o.split / 2, q = cut ? 0 : 0.05; w.rect(k.main, a, b, o.z0, o.z1, q); w.cross(k.main, a, o.z0, o.z1, d, q, false); w.cross(k.main, b, o.z0, o.z1, d, q, true) }
  }
  /** A stretch of wall with its windows cut in. */
  const face = (w: Wall, s0: number, s1: number, z0: number, z1: number, wins: Win[] = [], m = k.main) => {
    const holes = D ? wins.filter((o) => !o.flat) : [], cols: { a: number; b: number; in: Win[] }[] = []
    for (const o of [...holes].sort((p, q) => p.s - p.w / 2 - q.s + q.w / 2)) {
      const a = o.s - o.w / 2, b = o.s + o.w / 2, c = cols.at(-1)
      if (c && a < c.b + 0.01) { c.b = Math.max(c.b, b); c.in.push(o) } else cols.push({ a, b, in: [o] })
    }
    let at = s0
    for (const c of cols) {
      w.rect(m, at, c.a, z0, z1); at = c.b
      let z = z0
      for (const o of c.in.sort((p, q) => p.z0 - q.z0)) {
        const a = o.s - o.w / 2, b = o.s + o.w / 2, ring = shape(o)
        w.rect(m, c.a, c.b, z, o.z0); w.rect(m, c.a, a, o.z0, o.z1); w.rect(m, b, c.b, o.z0, o.z1); z = o.z1
        const fill = (q: Pt[], edge: number) => { for (let i = 0; i + 1 < q.length; i++) { const [p, r] = q[i][0] < q[i + 1][0] ? [q[i], q[i + 1]] : [q[i + 1], q[i]]; if (edge > p[1]) P[m].quad(w.p(...p), w.p(...r), w.p(r[0], edge), w.p(p[0], edge)); else P[m].quad(w.p(p[0], edge), w.p(r[0], edge), w.p(...r), w.p(...p)) } }
        if (o.k === 'a') fill(ring.slice(2), o.z1)
        if (o.k === 'o') { fill(arcs(o.s, (o.z0 + o.z1) / 2, o.w / 2, 0, Math.PI, N), o.z1); fill(arcs(o.s, (o.z0 + o.z1) / 2, o.w / 2, 0, -Math.PI, N), o.z0) }
        ring.forEach((p, i) => { const q = ring[(i + 1) % ring.length]; if (Math.hypot(p[0] - q[0], p[1] - q[1]) > 1e-6) P[o.k === 'o' ? m : 'green'].quad(w.p(...p, 0), w.p(...q, 0), w.p(...q, -0.2), w.p(...p, -0.2)) })
      }
      w.rect(m, c.a, c.b, z, z1)
    }
    w.rect(m, at, s1, z0, z1)
    for (const o of wins) dress(w, o)
  }
  /** A granite course, left out where a window crosses it. */
  const belt = (w: Wall, z0: number, z1: number, gaps: Win[] = [], s0 = 0, s1 = w.L, d = 0.07) => {
    let at = s0
    const put = (a: number, b: number) => { if (b - a > 0.05) { if (D) w.block('granite', a, b, z0, z1, 0, d, true); else w.rect('granite', a, b, z0 - 0.04, z1 + 0.04, 0.05) } }
    for (const o of [...gaps].sort((a, b) => a.s - b.s)) { put(at, o.s - o.w / 2 - (o.ring ?? 0)); at = o.s + o.w / 2 + (o.ring ?? 0) }
    put(at, s1)
  }
  /** Little brick arches under the eaves: shadowed recesses. */
  const scallops = (w: Wall, c: number, n: number, gap: number, z0: number, z1: number, wd: number, m = 'red') => { for (let i = 0; i < n; i++) { const s = c + (i - (n - 1) / 2) * gap; plate(P[m], w, [[s - wd / 2, z0], [s + wd / 2, z0], ...arcs(s, z1 - wd / 2, wd / 2, 0, Math.PI, 4)], 0.012) } }

  // ---- Roofs
  /** A roof plane with its thickness, dark green below and at the edges; `bare` leaves those out. */
  const slope = (pts: V3[], m = 'slate', t = 0.28, bare = false) => {
    const nz = (pts[1][0] - pts[0][0]) * (pts[2][1] - pts[0][1]) - (pts[1][1] - pts[0][1]) * (pts[2][0] - pts[0][0]), q = nz > 0 ? pts : [...pts].reverse(), lo = q.map(([x, y, z]): V3 => [x, y, z - t])
    for (let i = 1; i + 1 < q.length; i++) { P[m].tri(q[0], q[i], q[i + 1]); if (!bare) P.green.tri(lo[0], lo[i + 1], lo[i]) }
    if (!bare) q.forEach((a, i) => { const j = (i + 1) % q.length; P.green.quad(lo[i], lo[j], q[j], a) })
  }
  const mirror = (pts: V3[], y0: number) => pts.map(([x, y, z]): V3 => [x, 2 * y0 - y, z])
  const cornice = (w: Wall, z0: number, z1: number, out: number, s0 = 0, s1 = w.L) => w.block('green', s0, s1, z0, z1, 0, out, true)

  // ======== The church of 1892
  const RY = -25.24, RZ = 15.63, AX = -37.46, AW = -39.05, AN = -15.21, AS = -35.35, TX = -18.7, KY = 4.69, KZ = 10.14, EZ = 7.2
  const chBase = (w: Wall, gaps: Win[] = [], s0 = 0, s1 = w.L) => { belt(w, 3.38, 3.62, [], s0, s1, 0.1); belt(w, 4.53, 4.67, gaps, s0, s1) }
  {
    // The three-sided bay on Church Street.
    const ring: XY[] = [[AW, -18.6], [-43.33, -22.79], [-43.33, -27.69], [AW, -31.88]]
    for (let i = 0; i < 3; i++) {
      const w = k.wall(ring[i], ring[i + 1]), big: Win = { s: w.L / 2, w: 1.58, z0: 4.7, z1: 7.65, k: 'a', ring: 0.38, bars: [4, 4] }
      face(w, 0, w.L, B, 8.4, [big, ...(i === 1 ? [1.65, 3.25] : [w.L / 2]).map((s): Win => ({ s, w: i === 1 ? 0.95 : 1.3, z0: 2.45, z1: 3.36, sheet: 'green', flat: true }))]); chBase(w); belt(w, 6.82, 6.95, [big])
      if (D && i === 1) w.rect('granite', 2.15, 2.7, 3.98, 4.3, 0.02)
    }
    const o: V3[] = [[AW + 0.1, -17.9, 8.35], [-43.72, -22.55, 8.35], [-43.72, -27.93, 8.35], [AW + 0.1, -32.58, 8.35]]
    for (let i = 0; i < 3; i++) slope([o[i], o[i + 1], [AX, RY, RZ]])
    // The aisles' west walls and long sides.
    for (const e of [1, -1]) {
      const a: XY = [AW, e > 0 ? AN : AS], b: XY = [AW, e > 0 ? -18.6 : -31.88], w = e > 0 ? k.wall(a, b) : k.wall(b, a), s = e > 0 ? 2.1 : w.L - 2.1
      const o: Win = { s, w: 1.5, z0: 4.7, z1: 6.6, lin: 'flare', bars: [5, 4] }
      face(w, 0, w.L, B, EZ - 0.1, [o]); chBase(w); if (D) w.block('granite', s - 0.95, s + 0.95, 6.98, 7.06, 0, 0.14, true)
      const c = e > 0 ? 0 : w.L, dir = e > 0 ? 1 : -1
      plate(P.brick, w, [[c, EZ - 0.1], [c + dir * w.L, EZ - 0.1], [c + dir * w.L, EZ + 1.7]], 0)
    }
    const nw = W(-25.2, AN, AW, AN), nWins = [0.85, 4.4, 7.9, 11.05].map((s): Win => ({ s, w: 1.15, z0: 4.7, z1: 6.45, lin: 'flare', bars: [4, 4] }))
    face(nw, 0, nw.L, B, EZ, nWins); chBase(nw)
    const sw = W(AW, AS, -29.68, AS), sWins = [3.25, 6.2].map((s): Win => ({ s, w: 1.1, z0: 4.7, z1: 6.5, lin: 'flare', bars: [4, 4] }))
    face(sw, 0, sw.L, B, EZ, sWins); chBase(sw)
    for (const e of [1, -1]) {
      const m = (p: V3[]) => (e > 0 ? p : mirror(p, RY)), east = e > 0 ? -24.6 : -24.4
      slope(m([[AW - 0.25, RY + 10.35, EZ - 0.1], [AW - 0.25, RY + KY, KZ], [-22.5, RY + KY, KZ], [east, RY + 10.35, EZ - 0.1]]))
      slope(m([[AW - 0.25, RY + KY, KZ], [AX, RY, RZ], [TX, RY, RZ], [TX - 2, RY + KY, KZ]]), 'slate', 0.28, true)
      // Four dormers a side.
      for (const x of [-35.8, -32.7, -29.6, -26.5]) {
        const f = e > 0 ? W(x + 0.72, -19.4, x - 0.72, -19.4) : W(x - 0.72, 2 * RY + 19.4, x + 0.72, 2 * RY + 19.4), y0 = RY + 5.84
        plate(P.green, f, [[0, 9.4], [f.L, 9.4], [f.L, 11.5], [f.L / 2, 12.3], [0, 11.5]], 0)
        dress(f, { s: 0.72, w: 1.1, z0: 9.7, z1: 11.4, flat: true, bars: [4, 4] })
        for (const q of [-1, 1]) {
          const c = m([[x + q * 0.72, y0, 9.4], [x + q * 0.72, y0, 11.5], [x + q * 0.72, RY + 3.53, 11.5], [x + q * 0.72, RY + KY, 10.1]])
          const flip = (q > 0) !== (e > 0); P.slate.quad(...((flip ? [c[3], c[0], c[1], c[2]].reverse() : [c[0], c[3], c[2], c[1]].reverse()) as [V3, V3, V3, V3]))
          slope(m([[x + q * 0.98, y0 + 0.3, 11.25], [x, y0 + 0.3, 12.5], [x, RY + 2.6, 12.5], [x + q * 0.98, RY + 3.6, 11.25]]), 'slate', 0.16)
        }
      }
    }
    // Transept: a tall gable to the north, and to the south behind the tower.
    const G = 15.45, ge = 8.35, HW = 6.5, k1 = (G - ge) / HW
    const tn = W(-12.2, -14.2, -25.2, -14.2), tw: Win = { s: 11.3, w: 1.15, z0: 4.7, z1: 6.6, lin: 'flare', bars: [4, 4] }
    face(tn, 9.7, 13, B, ge, [tw]); chBase(tn, [], 9.7, 13); tn.rect('brick', 0, 9.7, 6, ge)
    plate(P.brick, tn, [[0, ge], [13, ge], [6.5, G]], 0); for (const z of [11.6, 13.2]) belt(tn, z, z + 0.14, [], 6.5 - (G - z) / k1 + 0.4, 6.5 + (G - z) / k1 - 0.4)
    W(-25.2, -14.2, -25.2, AN).rect('brick', 0, 1.01, B, ge)
    const ts = W(-25.2, -36.3, -12.2, -36.3); plate(P.brick, ts, [[0, 6], [13, 6], [13, ge], [6.5, G], [0, ge]], 0)
    slope([[TX - 6.8, -13.95, ge - 0.33], [TX, -13.95, G], [TX, -36.5, G], [TX - 6.8, -36.5, ge - 0.33]]); slope([[TX + 6.8, -13.95, ge - 0.33], [TX, -13.95, G], [TX, -36.5, G], [TX + 6.8, -36.5, ge - 0.33]])
    k.box(rect(-19.1, -18.3, -15.1, -14.25), 14.4, 16.3, 'brick', 'granite')
    if (D) k.box(rect(-19.2, -18.2, -15.2, -14.15), 16.1, 16.3, 'granite', 'granite', true)
    // The cupola where the ridges cross.
    const cx = TX - 0.1, cy = -25.1, h = 1.05
    k.box(rect(cx - h, cx + h, cy - h, cy + h), 14.2, 16.7, 'green')
    for (const [a, b] of [[[-h, h], [-h, -h]], [[-h, -h], [h, -h]], [[h, -h], [h, h]], [[h, h], [-h, h]]]) { const w = W(cx + a[0], cy + a[1], cx + b[0], cy + b[1]); for (const e of [-1, 1]) dress(w, { s: h + e * 0.5, w: 0.8, z0: 15.65, z1: 16.55, flat: true, bars: [2, 2] }) }
    const sq = (r: number, z: number): V3[] => rect(cx - r, cx + r, cy - r, cy + r).map(([x, y]) => [x, y, z])
    P.green.loft([sq(h, 16.6), sq(1.38, 16.68), sq(1.38, 16.8)]); P.slate.loft(D ? [sq(1.38, 16.8), sq(0.95, 17.4), sq(0.2, 18.75)] : [sq(1.38, 16.8), sq(0.15, 18.75)])
    turned(P.copper, [cx, cy], D ? [[0.2, 18.72], [0.13, 19.05], [0.17, 19.3], [0, 19.5]] : [[0.2, 18.7], [0, 19.5]], D ? 8 : 5, false)
  }
  {
    const ge = 8.35
    // Rear of the church, seen only from above: the chancel, a catslide to the south, a low wing to the north.
    const cz = (d: number) => 15.4 - 1.17 * d, E = -4.94, ye = -21.2, ys = -29.3
    const e = W(E, ys, E, ye); e.rect('brick', 0, e.L, B, cz(4.05)); plate(P.brick, e, [[0, cz(4.05)], [e.L, cz(4.05)], [e.L / 2, 15.3]], 0)
    for (const s of [2.6, 4.05, 5.5]) dress(e, { s, w: 0.75, z0: 11, z1: 12.2, flat: true, bars: [2, 2] }); if (D) for (const z of [10.86, 12.2]) belt(e, z, z + 0.14, [], 1.6, 6.5)
    for (const s of [1.7, 4.05, 6.4]) dress(e, { s, w: 1.1, z0: 4.8, z1: 6.7, flat: true, bars: [3, 4] })
    slope([[E + 0.25, RY, 15.4], [-19, RY, 15.4], [-14.6, ye + 0.25, cz(4.29)], [E + 0.25, ye + 0.25, cz(4.29)]])
    slope([[E + 0.25, RY, 15.4], [-19, RY, 15.4], [-14.6, ys - 0.25, cz(4.31)], [E + 0.25, ys - 0.25, cz(4.31)]])
    slope([[-7.3, ys - 0.2, cz(4.26)], [-14, ys - 0.2, cz(4.26)], [-14, -34.9, cz(9.66)], [-10.2, -34.9, cz(9.66)]], 'slate', 0.28, true)
    W(-12.2, -36.3, -12.2, -14.2).rect('brick', 0, 22.1, 5, ge)
    const n = W(E, ye, -12.4, ye); n.rect('brick', 0, n.L, B, cz(4.05)); W(-10.5, ys, E, ys).rect('brick', 0, 5.56, B, cz(4.05))
    k.box(rect(-14, -7.3, -32.09, ys + 0.1), B, 7.4, 'brick', 'slate')
    const w = W(-8.06, ye, -8.06, -16.2); w.rect('brick', 0, 5, B, 7.4); plate(P.brick, w, [[0, 7.4], [5, 7.4], [2.5, 9.6]], 0); dress(w, { s: 2.5, w: 1.1, z0: 4.8, z1: 6.7, flat: true, bars: [3, 4] })
    for (const [y0, y1] of [[ye, -18.7], [-16, -18.7]]) slope([[-7.8, y0, 7.35], [-7.8, y1, 9.75], [-14, y1, 9.75], [-14, y0, 7.35]])
    k.lid(rect(-14, -8.06, ye, -14.2), 7.3, 'slate'); W(-8.06, -16.2, -8.06, -14.2).rect('brick', 0, 2, B, 7.3)
    k.box(rect(-9.6, -8.6, -25.9, -24.9), 13, 17, 'brick', 'granite')
  }
  {
    // The tower, cut down in 1954, under a low copper roof.
    const x0 = -28.62, x1 = -24.18, y0 = -38.76, y1 = -34.0, T = 16.05
    const sides: [Wall, boolean][] = [[W(x0, y1, x0, y0), true], [W(x0, y0, x1, y0), true], [W(x1, y0, x1, y1), false], [W(x1, y1, x0, y1), false]]
    sides.forEach(([w, front], i) => {
      const top: Win = { s: w.L / 2, w: 0.62, z0: 14.12, z1: 15.42, k: 'a', ring: 0.28, sill: true, bars: [2, 3] }, mid: Win = { ...top, z0: i === 1 ? 7.6 : 10.95, z1: i === 1 ? 9.2 : 12.15 }
      const low: Win = { s: w.L / 2, w: 1.7, z0: 4.75, z1: 6.45, split: 0.35, lin: 'flat', sill: true, bars: [2, 3] }
      face(w, 0, w.L, i > 1 ? (i === 2 ? 5.3 : 8) : B, T, front ? [top, mid, ...(i === 1 ? [low] : [])] : [top]); belt(w, 15.0, 15.12, [top])
      if (i === 1) belt(w, 3.38, 3.62, [], 0, w.L, 0.1)
      cornice(w, T, T + 0.3, 0.28, -0.28, w.L + 0.28)
    })
    const r = rect(x0 - 0.4, x1 + 0.4, y0 - 0.4, y1 + 0.4), lo = r.map(([x, y]): V3 => [x, y, T + 0.28]), hi = r.map(([x, y]): V3 => [x, y, T + 0.4])
    P.green.loft([lo, hi]); P.green.cap(lo, false); for (let i = 0; i < 4; i++) P.copper.tri(hi[i], hi[(i + 1) % 4], [(x0 + x1) / 2, (y0 + y1) / 2, T + 1.45])
    if (D) { const b = W(x1 - 0.3, y0, x1, y0); b.block('brick', -0.35, 0.3, B, 7.3, 0, 0.35); plate(P.granite, W(x1, y0 - 0.36, x1, y0), [[0, 7.3], [0.36, 7.3], [0.36, 7.85]], 0.01) }
    // The turret that wraps its corner.
    const X = -29.68, Y = -39.7, R = 1.75, c: XY = [X + R, Y + R], n = D ? 8 : 4
    const ring: XY[] = [[X, AS], ...Array.from({ length: n + 1 }, (_, i): XY => { const a = Math.PI + (i / n) * (Math.PI / 2); return [c[0] + R * Math.cos(a), c[1] + R * Math.sin(a)] }), [-26.6, Y], [-26.2, y0]]
    const front = k.wall(ring[0], ring[1]), wn = (s: number, z0: number, z1: number): Win => ({ s, w: 0.52, z0, z1, lin: 'flare', sill: true, bars: [1, z1 - z0 > 1.5 ? 4 : 3] })
    face(front, 0, front.L, B, 9.3, [wn(0.55, 7.75, 8.75), wn(2.0, 7.75, 8.75)]); belt(front, 3.38, 3.62, [], 0, front.L, 0.1)
    const at = (z: number, o = 0) => ring.slice(1).map(([x, y], i): V3 => { const l = i > n, dx = l ? 0 : x - c[0], dy = l ? -1 : y - c[1], h = Math.hypot(dx, dy); return [x + (o * dx) / h, y + (o * dy) / h, z] })
    const strip = (m: string, a: V3[], b: V3[]) => { for (let i = 0; i + 1 < a.length; i++) P[m].quad(a[i], a[i + 1], b[i + 1], b[i]) }
    strip('brick', at(B), at(9.3)); strip('granite', at(3.38, 0.1), at(3.62, 0.1)); if (D) strip('granite', at(3.62, 0.1), at(3.62))
    const all = (z: number, o: number): V3[] => [[X - o, AS + 0.2, z], ...at(z, o)]
    strip('green', all(9.2, 0.02), all(9.4, 0.38)); strip('green', all(9.4, 0.38), all(9.75, 0.42))
    { const e = all(9.75, 0.42), p: V3 = [x0 - 0.02, -38.6, 12.15], q: V3 = [x0 - 0.02, -36.4, 12.15]; P.slate.tri(q, [x0, AS + 0.2, 9.75], e[0]); P.slate.quad(e[0], e[1], p, q); for (let i = 1; i + 1 < e.length; i++) P.slate.tri(e[i], e[i + 1], p) }
    for (const i of D ? [2, 5] : [2]) { const w = k.wall(ring[i + 1], ring[i + 2]), g = D ? 0.17 : 0.25; for (const [a, b] of [[7.75, 8.75], [4.75, 6.6]]) { w.rect('window', w.L / 2 - g, w.L / 2 + g, a, b, 0.04); w.rect('granite', w.L / 2 - g - 0.06, w.L / 2 + g + 0.06, b, b + 0.4, 0.05) } }
    // The old church door in its gabled porch.
    const px = -31.1, yc = -36.65, hw = 1.45, w = W(px, yc + hw, px, yc - hw), s = hw, spr = 5.05, r0 = 1.0, r1 = 1.38
    face(w, 0, 2 * hw, B, 6.35, [{ s, w: 2 * r0, z0: 3.58, z1: spr + r0, k: 'a', sheet: 'red', ring: r1 - r0 }]); plate(P.brick, w, [[0, 6.35], [2 * hw, 6.35], [s, 7.75]], 0)
    if (D) { w.block('granite', 0, s - r0, spr - 0.26, spr, 0, 0.07, true); w.block('granite', s + r0, 2 * hw, spr - 0.26, spr, 0, 0.07, true); w.rect('green', s - 0.02, s + 0.02, 3.58, spr + r0, -0.18); w.rect('green', s - r0, s + r0, 4.9, 4.94, -0.18) }
    W(px, yc - hw, X, yc - hw).rect('brick', 0, X - px, B, 6.35); W(X, yc + hw, px, yc + hw).rect('brick', 0, X - px, B, 6.35)
    for (const e of [-1, 1]) slope([[px - 0.22, yc + e * (hw + 0.25), 6.2], [px - 0.22, yc, 7.88], [x0, yc, 7.88], [x0, yc + e * (hw + 0.25), 6.2]], 'slate', 0.22)
    { const q = W(px - 0.02, yc - hw - 0.45, px + 0.9, yc - hw - 0.45); q.block('brick', 0, 0.9, B, 4.6, -0.45, 0); W(px, yc - hw, px, yc - hw - 0.45).rect('brick', 0, 0.45, B, 4.6); P.granite.quad([px, yc - hw - 0.47, 4.6], [px + 0.9, yc - hw - 0.47, 4.6], [px + 0.9, yc - hw, 5.05], [px, yc - hw, 5.05]) }
    for (let i = 0; i < 6; i += D ? 1 : 2) k.box(rect(px - 1.1 - i * 0.32, px, yc - hw - 0.1, yc + hw - 0.1), B, 3.5 - i * 0.18, 'granite')
  }
  {
    // The gable of 1938 behind the tower, and the flat annex in the corner.
    const x0 = -24.19, x1 = -13.9, yS = -42.05, rx = -19.05, z = 5.7, rz = 12.57, s = W(x0, yS, x1, yS), q = (x: number) => x - x0
    face(s, 0, s.L, B, z, []); plate(P.brick, s, [[0, z], [s.L, z], [s.L / 2, rz]], 0); belt(s, 3.38, 3.62, [], 0, s.L, 0.05)
    for (const x of [-20.4, -19.05, -17.7]) { dress(s, { s: q(x), w: 0.8, z0: 7.7, z1: 8.75, flat: true, sill: true, bars: [2, 3] }); dress(s, { s: q(x), w: 0.8, z0: 4.4, z1: 6.05, flat: true, sill: true, bars: [2, 4] }) }
    W(x0, y0S, x0, yS).rect('brick', 0, y0S - yS, B, z); W(x1, yS, x1, -36.3).rect('brick', 0, 5.75, B, z)
    for (const e of [-1, 1]) slope([[rx + e * 5.4, yS - 0.25, z - 0.35], [rx, yS - 0.25, rz + 0.1], [rx, -36.2, rz + 0.1], [rx + e * 5.4, -36.2, z - 0.35]])
    const r = rect(-13.9, -8.62, -42.17, -32.09); k.ring(r).forEach((w) => w.rect('brick', 0, w.L, B, 6.39)); k.roof(r, 6.45, 6.1, 0.3, 'white', 0.06, 'granite')
    const a = W(-13.9, -42.17, -8.62, -42.17); dress(a, { s: 1.6, w: 0.95, z0: 2.2, z1: 4.4, flat: true, sheet: 'red' }); dress(a, { s: 3.1, w: 0.8, z0: 3.1, z1: 4.6, flat: true, bars: [2, 3] })
    const b = W(-8.62, -42.17, -8.62, -32.09); for (const s of [2.2, 5, 7.8]) dress(b, { s, w: 1, z0: 3.1, z1: 4.8, flat: true, bars: [3, 4] })
  }

  // ======== The link of 1938
  {
    const X = -21.9, y0 = -14.2, y1 = -4.45, w = W(X, y1, X, y0), s = (y: number) => y1 - y, c = s(-9.4), eave = 9.25
    const up = [-6.05, -12.75].map((y): Win => ({ s: s(y), w: 1.2, z0: 7.9, z1: 9.3, sill: true, bars: [4, 3] })), lo = [-6.05, -12.75].map((y): Win => ({ s: s(y), w: 1.12, z0: 4.33, z1: 6.45, sill: true, bars: [4, 6] }))
    face(w, 0, w.L, B, 3.4); face(w, 0, w.L, 3.4, 6.95, [...lo], 'granite'); face(w, 0, w.L, 6.95, eave, up.map((o) => ({ ...o, z1: eave })))
    if (D) for (const o of [-1, 1]) for (let i = 0; i < 4; i++) plate(P.granite, w, [[c + o * (2.3 + i * 0.77) - 0.26, 6.95], [c + o * (2.3 + i * 0.77) + 0.26, 6.95], ...arcs(c + o * (2.3 + i * 0.77), 6.95, 0.26, 0, Math.PI, 5)], 0.02)
    cornice(w, eave - 0.28, eave, 0.3, 0, s(-6.05) - 0.75); cornice(w, eave - 0.28, eave, 0.3, s(-6.05) + 0.75, s(-12.75) - 0.75); cornice(w, eave - 0.28, eave, 0.3, s(-12.75) + 0.75, w.L)
    const pitch = (12.69 - eave) / 3.3
    slope([[X - 0.35, y1 + 0.2, eave - 0.05], [-18.65, 0.07, 12.69], [-18.65, y0, 12.69], [X - 0.35, y0, eave - 0.05]]); slope([[-16.9, 0.07, 10.85], [-18.65, 0.07, 12.69], [-18.65, y0, 12.69], [-16.9, y0, 10.85]], 'slate', 0.28, true)
    for (const y of [-6.05, -12.75]) {
      plate(P.brick, w, [[s(y) - 0.95, eave], [s(y) + 0.95, eave], [s(y), 10.5]], 0.02)
      const deep = X - 0.25 + (10.7 - eave) / pitch + 0.4
      for (const e of [-1, 1]) slope([[X - 0.27, y + e * 1.25, 9.2], [X - 0.27, y, 10.72], [deep, y, 10.72], [X + 0.1, y + e * 1.25, 9.2]], 'slate', 0.2)
    }
    // The main door: columns, round arch, zigzag, and the name on its field.
    const spr = 6.43, step = 3.55, f = (m: string, r: number, d: number, d0 = 0) => plate(P[m], w, [[c - r, spr], [c + r, spr], ...arcs(c, spr, r, 0, Math.PI, D ? 14 : 8)], d, d0)
    f('granite', 1.85, 0.22); if (D) { f('green', 1.52, 0.225, 0.225); f('granite', 1.49, 0.23, 0.23); f('green', 1.02, 0.235, 0.235) }
    f('white', 0.98, 0.24, 0.24)
    if (D) { const z = Array.from({ length: 29 }, (_, i): Pt => { const a = (Math.PI * (i + 0.5)) / 29, r = i % 2 ? 1.36 : 1.14; return [c + r * Math.cos(a), spr + r * Math.sin(a)] }); strokes(P.bronze, [z], { figure: true, width: 0.035, depth: 0, flat: true, place: (a, b) => w.p(a, b, 0.24) }) }
    w.rect('red', c - 0.86, c + 0.86, step, 6.28, 0.03); w.block('granite', c - 0.98, c + 0.98, 6.28, spr, 0, 0.2, true)
    if (D) { w.rect('green', c - 0.02, c + 0.02, step, 5.62, 0.045); w.rect('green', c - 0.86, c + 0.86, 5.62, 5.68, 0.045); for (const e of [-1, 1]) for (let i = 0; i < 4; i++) w.rect('bronze', c + e * 0.43 - 0.28, c + e * 0.43 + 0.28, step + 0.35 + i * 0.5, step + 0.38 + i * 0.5, 0.04) }
    for (const e of [-1, 1]) {
      const a = c + e * 1.42, q = (u: number) => w.p(u, 0, 0)
      w.block('granite', a - 0.45, a + 0.45, step, spr, 0, D ? 0.1 : 0.2, true)
      if (D) for (const o of [-0.22, 0.17]) turned(P.granite, [q(a + e * o)[0] - 0.12, q(a + e * o)[1]], [[0.13, step], [0.12, 5.95], [0.18, 6.2], [0.18, spr]], 6, false)
      const l = w.p(c + e * 2.3, 0, 0.18); turned(P.lantern, [l[0], l[1]], [[0.12, 5.75], [0.12, 6.05]], 6, false); turned(P.bronze, [l[0], l[1]], [[0.03, 5.4], [0.13, 5.5], [0.13, 5.76]], 6, true); turned(P.bronze, [l[0], l[1]], [[0.13, 6.04], [0.13, 6.25], [0.03, 6.36]], 6, true)
    }
    if (D) sign(w, c, spr, 0.98, 'bronze', 0.25)
    // Landing, steps and the two lions from a house since pulled down.
    k.box(rect(X - 1.9, X, -13.6, -5.2), B, 3.5, 'granite')
    for (let i = 0; i < 5; i += D ? 1 : 2) k.box(rect(X - 2.2 - i * 0.32, X - 1.8, -12.2 - i * 0.08, -6.6 + i * 0.08), B, 3.32 - i * 0.17, 'granite')
    for (const y of [-5.75, -13.05]) {
      const r = rect(X - 2.9, X - 1.5, y - 0.62, y + 0.62); k.box(r, B, 3.5, 'brick'); k.box(k.inset(r, -0.08), 3.5, 3.75, 'granite', 'granite', true)
      const x = X - 2.2; k.box(rect(x - 0.45, x + 0.5, y - 0.3, y + 0.3), 3.75, 4.12, 'bronze'); turned(P.bronze, [x - 0.4, y], D ? [[0.22, 3.75], [0.36, 4.05], [0.36, 4.35], [0.2, 4.55]] : [[0.3, 3.75], [0.2, 4.5]], D ? 8 : 5)
    }
    // The gabled bay beside it, with its three round-headed windows.
    const gx = -22.4, g0 = 4.6, g = W(gx, g0, gx, y1), gc = g.L / 2, ez = 7.0, gz = 12.6, wins: Win[] = [[-1.32, 0.76, 7.3], [0, 0.9, 7.75], [1.32, 0.76, 7.3]].map(([o, wd, z]) => ({ s: gc + o, w: wd, z0: 4.75, z1: z, k: 'a', ring: 0.24, sill: true, bars: [3, 4] }))
    face(g, 0, g.L, B, 8.1, wins); belt(g, 3.38, 3.62, [], 0, g.L, 0.1); plate(P.brick, g, [[0.55, 8.1], [g.L - 0.55, 8.1], [gc, gz]], 0); scallops(g, gc, 5, 0.42, 9.6, 10.35, 0.2)
    for (const e of [-1, 1]) {
      slope([[gx - 0.3, 0.075 + e * 4.85, ez - 0.3], [gx - 0.3, 0.075, gz + 0.12], [-8.5, 0.075, gz + 0.12], [e > 0 ? -14.5 : -16.9, 0.075 + e * 4.85, ez - 0.3]])
      if (D) turned(P.red, [gx - 0.36, 0.075 + e * 4.72], [[0.2, 6.75], [0.2, 7.1]], 8)
    }
    const n = W(-16.25, g0, gx, g0); face(n, 0, n.L, B, ez, [{ s: 4.25, w: 1.4, z0: 4.85, z1: 6.75, lin: 'flat', sill: true, bars: [5, 4] }, { s: 1.35, w: 1.05, z0: 3.55, z1: 6.05, lin: 'flat', sheet: 'red' }]); belt(n, 3.38, 3.62, [], 2.4, n.L, 0.1)
    // Flat roofs behind, their white parapets as in the aerial; the plain rear wall is not photographed.
    const r = rect(-17, -7.95, -14.2, -1.99); k.ring(r).forEach((q) => q.rect('brick', 0, q.L, B, 10.74)); k.roof(r, 10.8, 10.3, 0.45, 'white', 0.06, 'granite')
    k.box(rect(-15.6, -9.6, -7.6, -3.6), 10.3, 11.0, 'white', 'slate')
    const e = W(-7.95, -14.2, -7.95, -1.99); for (const z of [4, 7.4]) for (const s of [1.5, 3.8, 6.1, 8.4, 10.7]) dress(e, { s, w: 1.05, z0: z, z1: z + 1.8, flat: true, bars: [3, 4] })
    // Porch of the side entrance, between the bay and the Smith building.
    const p = W(-16.25, 11.5, -16.25, g0), pw = [2.2, 3.95, 5.65].map((s): Win => ({ s, w: 1.18, z0: 5.02, z1: 6.85, lin: 'flare', sill: true, bars: [4, 4] }))
    face(p, 0, p.L, B, 7.2, pw); belt(p, 3.7, 3.83)
    slope([[-16.75, 11.9, 7.15], [-11.6, 11.9, 10.15], [-11.6, 1.6, 10.15], [-16.75, g0 - 0.3, 7.15]]); slope([[-11.6, -2.3, 10.15], [-10.73, -2.3, 11.2], [-4.8, 3.5, 18.55], [-4.8, 24.1, 18.55], [-11.6, 24.1, 10.15]], 'slate', 0.28, true); slope([[-12.4, 11.9, 9.7], [-11.6, 11.9, 10.15], [-11.6, 22.2, 10.15], [-12.4, 22.2, 9.7]])
    for (const s of [3.08, 4.8]) { const l = p.p(s, 0, 0.18); turned(P.lantern, [l[0], l[1]], [[0.12, 6.3], [0.12, 6.62]], 6, false); turned(P.bronze, [l[0], l[1]], [[0.13, 6.61], [0.13, 6.78], [0.03, 6.9]], 6, true); turned(P.bronze, [l[0], l[1]], [[0.1, 6.18], [0.13, 6.31]], 6, true) }
    k.box(rect(-19.6, -16.25, g0, 11.5), B, 2.95, 'brick', 'granite')
    k.box(rect(-19.9, -19.5, 9.4, 11.6), B, 3.1, 'brick', 'granite'); k.box(rect(-19.9, -19.5, g0, 6.7), B, 3.1, 'brick', 'granite'); k.box(rect(-18.2, -17.8, g0, 6.5), 2.95, 3.9, 'brick', 'granite')
    for (let i = 0; i < 5; i += D ? 1 : 2) k.box(rect(-19.8 - i * 0.3, -19.5, 6.7, 9.4), B, 2.8 - i * 0.18, 'granite')
  }
  /** GREENSBORO . HISTORICAL round the arch over MUSEUM; FOUNDED 1924, 0.1 m high, is left out. */
  function sign(w: Wall, c: number, z: number, r: number, m: string, d: number) {
    const line = (t: string) => { const pen = new Pen(); let u = 0; for (const ch of t) { const [a, f] = LETTERS[ch], q = new Pen(); f(q); pen.add(q, u); u += a + 0.12 } return { p: pen.paths, u: u - 0.3 } }
    const m1 = line('MUSEUM'), h = r * 0.165; strokes(P[m], m1.p, { width: 0.17, depth: 0, flat: true, place: (a, b) => w.p(c + (a - m1.u / 2) * h * 1.12, z + r * 0.19 + b * h, d) })
    const m2 = line('GREENSBORO.HISTORICAL'), g = r * 0.115, a0 = Math.PI * 0.94, k2 = (Math.PI * 0.88) / m2.u
    strokes(P[m], m2.p, { width: 0.17, depth: 0, flat: true, place: (a, b) => { const t = a0 - a * k2, q = r * 0.79 + b * g; return w.p(c + q * Math.cos(t), z + q * Math.sin(t), d) } })
  }

  // ======== The Smith Memorial Building of 1903
  const smBase = (w: Wall, s0 = 0, s1 = w.L) => { belt(w, 2.93, 3.06, [], s0, s1); belt(w, 3.7, 3.83, [], s0, s1) }
  const cellar = (s: number, w = 0.9): Win => ({ s, w, z0: 1.95, z1: 2.62, flat: true, lin: 'flat', bars: [2, 2] })
  {
    // The octagonal bay at the corner of Church and Summit.
    const ring: XY[] = [[-11.82, 20.27], [-15.83, 20.27], [-18.53, 17.59], [-18.53, 13.69], [-16.25, 11.5]]
    for (let i = 0; i < 4; i++) {
      const w = k.wall(ring[i], ring[i + 1]), m = w.L / 2
      const wins: Win[] = i === 1 ? [{ s: m, w: 1.5, z0: 3.9, z1: 5.97, k: 'a', ring: 0.4, bars: [4, 4] }, cellar(m)] : i === 2 ? [{ s: m, w: 2.0, z0: 3.86, z1: 6.6, k: 'a', ring: 0.4, bars: [1, 2] }, cellar(m - 0.72, 0.85), cellar(m + 0.68, 0.85)] : i === 3 ? [{ s: m, w: 1.25, z0: 2.97, z1: 5.85, k: 'a', ring: 0.4, sheet: 'red' }] : []
      face(w, 0, w.L, B, 8.27, wins); if (i < 3) smBase(w); belt(w, 5.12, 5.24, wins.filter((o) => o.k)); if (i) scallops(w, m, 4, i === 3 ? 0.62 : 0.8, 7.3, 8.08, 0.42)
      if (i === 2 && D) w.rect('granite', m - 0.55, m + 0.55, 3.07, 3.66, 0.09)
      cornice(w, 8.27, 8.68, 0.32)
    }
    const o = ring.map(([x, y], i): V3 => [x + [0, -0.2, -0.45, -0.45, -0.45][i], y + [0.45, 0.45, 0.2, -0.2, -0.4][i], 8.7]), a: V3 = [-13.65, 15.5, 13.27]
    for (let i = 1; i < 3; i++) slope([o[i], o[i + 1], a], 'slate', 0.12)
    slope([o[0], o[1], a, [-9, 15.5, 13.27]], 'slate', 0.12); slope([o[3], [-15.6, 11.2, 8.7], [-12.8, 11.2, 8.7], [-9, 15.5, 13.27], a], 'slate', 0.12)
    // The stair tower beside it, and the tall block on the street corner.
    const st = W(-11.82, 26.28, -11.82, 20.27), sw: Win[] = [{ s: 2.15, w: 1.35, z0: 3.86, z1: 5.8, k: 'a', ring: 0.42, bars: [4, 4] }, { s: 5.15, w: 1.35, z0: 3.86, z1: 5.8, k: 'a', ring: 0.36, bars: [4, 4] }]
    face(st, 0, st.L, B, 6.4, [...sw, cellar(2.15), cellar(5.15)]); smBase(st); belt(st, 5.0, 5.12, sw)
    face(st, 0, 4.2, 6.4, 11.3, [{ s: 2.15, w: 0.62, z0: 8.45, z1: 9.75, k: 'a', ring: 0.3, sill: true, bars: [2, 3] }]); face(st, 4.2, st.L, 6.4, 9.6, [4.7, 5.62].map((s): Win => ({ s, w: 0.55, z0: 7.5, z1: 8.8, sill: true, lin: 'flat', bars: [2, 3] })))
    const sn = W(-8.23, 26.28, -11.82, 26.28), nWin: Win = { s: 1.8, w: 1.35, z0: 3.86, z1: 5.8, k: 'a', ring: 0.42, bars: [4, 4] }; face(sn, 0, sn.L, B, 11.3, [nWin]); smBase(sn); belt(sn, 5.0, 5.12, [nWin])
    W(-11.82, 22.08, -8.23, 22.08).rect('brick', 0, 3.6, 9, 11.3)
    for (const [w, s0, s1] of [[st, -0.3, 4.5], [sn, 0, sn.L + 0.3]] as [Wall, number, number][]) cornice(w, 11.3, 11.65, 0.3, s0, s1)
    { const a: V3 = [-9.1, 24.18, 14.3], q: V3[] = [[-8.1, 26.65, 11.65], [-12.2, 26.65, 11.65], [-12.2, 21.7, 11.65], [-8.1, 21.7, 11.65]]; slope([q[1], q[2], a], 'slate', 0.1); slope([q[0], q[1], a, [-8.1, 24.18, 14.3]], 'slate', 0.1); slope([q[2], q[3], [-8.1, 24.18, 14.3], a], 'slate', 0.1) }
    const T = 14.05, bw = W(-8.23, 28.85, -8.23, 21.6), bn = W(-2.1, 28.85, -8.23, 28.85)
    face(bw, 0, 2.57, B, T); smBase(bw, 0, 2.57); bw.rect('brick', 2.57, bw.L, 11, T)
    const c2 = [1.35, 4.1], bay = (s: number): Win[] => [{ s, w: 1.45, z0: 3.86, z1: 6.05, k: 'a', ring: 0.4, twin: true }, { s, w: 1.45, z0: 7.6, z1: 9.85, split: 0.4, lin: 'flat', bars: [2, 4] }, { s, w: 1.15, z0: 11.95, z1: 13.1, k: 'o' }, cellar(s)]
    face(bn, 0, bn.L, B, T, c2.flatMap(bay)); smBase(bn); belt(bn, 7.42, 7.56); scallops(bn, 3, 6, 0.75, 13.3, 13.95, 0.3)
    if (D) for (const s of [0.18, bn.L - 0.25]) { bn.block('brick', s - 0.3, s + 0.3, B, 6.1, 0, 0.35); bn.block('granite', s - 0.3, s + 0.3, 6.1, 6.55, 0, 0.3) }
    cornice(bw, T, T + 0.4, 0.4, -0.4, bw.L); cornice(bn, T, T + 0.4, 0.4, 0, bn.L + 0.4)
    // The steep slate roof and its hips.
    slope([[-8.65, 21.5, 14.43], [-4.8, 21.5, 18.55], [-4.8, 25.3, 18.55], [-8.65, 29.27, 14.43]], 'slate', 0.1); slope([[-8.65, 29.27, 14.43], [-4.8, 25.3, 18.55], [-2.1, 29.27, 14.43]], 'slate', 0.1)
    slope([[-10.73, -2.3, 11.2], [-4.8, 3.5, 18.55], [1.35, -2.3, 11.2]], 'slate', 0.28, true); slope([[1.35, -2.3, 11.2], [-4.8, 3.5, 18.55], [-4.8, 8, 18.55], [1.35, 8, 11.2]], 'slate', 0.28, true)
    slope([[-4.8, 3.6, 18.55], [-4.8, 25.3, 18.55], [-2.1, 29.27, 14.43], [-1, 24, 13.9], [-1, 6, 13.9]].map((p) => p as V3), 'slate', 0.1, true)
    const s = W(-7.95, -1.99, 1.06, -1.99), e = W(1.06, -1.99, 1.06, 3.6); s.rect('brick', 0, s.L, B, 11); e.rect('brick', 0, e.L, B, 11); cornice(s, 11, 11.35, 0.3, 0, s.L + 0.3); cornice(e, 11, 11.35, 0.3, -0.3, 3)
    for (const x of [2.4, 6.2]) dress(s, { s: x, w: 2.2, z0: 8, z1: 9.6, flat: true, lin: 'flat', split: 0.3, bars: [3, 3] }); for (const x of [1.6, 4.5, 7.4]) dress(s, { s: x, w: 1.1, z0: 4.4, z1: 6.2, flat: true, lin: 'flat', bars: [4, 4] })
    dress(e, { s: 1.9, w: 1.2, z0: 8, z1: 9.6, flat: true, lin: 'flat', bars: [3, 3] })
    k.box(rect(0.1, 2.3, 2.3, 4.2), B, 17.6, 'brick'); k.box(rect(-0.02, 2.42, 2.18, 4.32), 17.6, 18.3, 'brick', 'granite', true)
  }
  {
    // The rotunda: eleven bays of a half circle.
    const c: XY = [-2.1, 16.4], R = 12.84, n = 11, dt = 176 / n, T = 14.05, v = (i: number, r = R): XY => { const a = ((90 - i * dt) * Math.PI) / 180; return [c[0] + r * Math.cos(a), c[1] + r * Math.sin(a)] }
    for (let i = 0; i < n; i++) {
      // Bays 5 and 6 stand inside the later wing up to its roof.
      const w = k.wall(v(i + 1), v(i)), m = w.L / 2, hid = i === 5 || i === 6, z0 = hid ? 11 : B
      const top: Win = { s: m, w: 1.25, z0: 11.95, z1: 13.2, k: 'o' }, arch: Win = { s: m, w: 1.62, z0: 3.86, z1: 6.12, k: 'a', ring: 0.42, twin: true }
      face(w, 0, w.L, z0, T, hid ? [top] : [top, arch, { s: m, w: 1.5, z0: 7.6, z1: 9.85, split: 0.38, lin: 'flat', bars: [2, 4] }, ...(i === 9 || i === 10 ? [] : [cellar(m)])])
      if (D) for (const r of [0.86, 1.12]) strokes(P.red, [arcs(m, 12.575, r, 0, 2 * Math.PI, 16)], { width: 0.05, depth: 0, flat: true, place: (a, b) => w.p(a, b, 0.012) })
      if (!hid) { belt(w, 3.1, 3.22, [], 0.4, w.L - 0.4); belt(w, 3.7, 3.83, [], 0.4, w.L - 0.4); belt(w, 7.42, 7.56, [], 0.4, w.L - 0.4) }
      cornice(w, T, T + 0.4, 0.38, -0.05, w.L + 0.05)
    }
    for (let i = 0; i <= n; i++) {
      if (i > 5 && i < 8) continue
      const a = ((90 - i * dt) * Math.PI) / 180, p = v(i, R - 0.05), t: XY = [-Math.sin(a), Math.cos(a)], w = k.wall([p[0] - t[0] * 0.38, p[1] - t[1] * 0.38], [p[0] + t[0] * 0.38, p[1] + t[1] * 0.38]), q = w.L
      if (D) w.block('brick', 0, q, 10.4, T, 0, 0.12)
      for (const [z0, z1, d, d2] of [[B, 6.0, 0.5, 0.3], [6.5, 9.9, 0.3, 0.12]]) {
        w.rect('brick', 0, q, z0, z1, d); w.cross('brick', 0, z0, z1, 0, d, false); w.cross('brick', q, z0, z1, 0, d, true)
        const z2 = z1 + 0.5; P.granite.quad(w.p(0, z1, d + 0.03), w.p(q, z1, d + 0.03), w.p(q, z2, d2), w.p(0, z2, d2)); plate(P.granite, k.wall(w.a, [w.a[0] + w.n[0], w.a[1] + w.n[1]]), [[0, z1], [d, z1], [d2, z2], [0, z2]].map(([a, b]): Pt => [a, b]), 0); P.granite.quad(w.p(q, z1, d), w.p(q, z1, 0), w.p(q, z2, 0), w.p(q, z2, d2))
      }
      if (D && i % 2 === 0) for (const [z0, z1, d] of [[2, 6.5, 0.6], [6.5, 10.4, 0.4], [10.4, T, 0.22]]) w.block('green', 0.05, 0.17, z0, z1, 0, d)
    }
    const apex: V3 = [-2.1, 16.4, 15.9]; for (let i = 0; i < n; i++) { const a = v(i, R + 0.42), b = v(i + 1, R + 0.42); P.metal.tri([...b, 14.52], [...a, 14.52], apex); P.metal.quad([...b, 14.4], [...a, 14.4], [...a, 14.52], [...b, 14.52]) }
    k.box(rect(-3.6, -0.6, 14.9, 18.4), 15, 16.6, 'white', 'slate')
  }

  // ======== The wing of about 1990, round its forecourt
  const main = k.main; k.main = 'brown'
  {
    const c: XY = [9.14, 36.93], R = 16.95, ang = [-19.1, -33.5, -44.8, -55.4, -65.9, -76.4, -86.9], v = (i: number, r = R): XY => { const a = (ang[i] * Math.PI) / 180; return [c[0] + r * Math.cos(a), c[1] + r * Math.sin(a)] }, T = 11.15
    const E = 51.38, V = ang.map((_, i) => v(i)), Nn = V[0][1], S = 9.98, arch = (s: number): Win => ({ s, w: 1.6, z0: 3.86, z1: 6.05, k: 'a', ring: 0.4, twin: true }), pair = (s: number, wd = 1.5): Win => ({ s, w: wd, z0: 7.5, z1: 9.65, split: 0.36, lin: 'flat', bars: [2, 4] }), low = (s: number, wd = 1.7): Win => ({ s, w: wd, z0: 1.55, z1: 3.18, split: 0.12, bars: [2, 3] })
    for (let i = 0; i < 6; i++) {
      const w = k.wall(V[i], V[i + 1]), m = w.L / 2 + (i === 0 ? 0.5 : 0), door = i === 2
      face(w, 0, w.L, B, T, door ? [pair(m)] : [pair(m), arch(m), low(m)], 'brown')
      if (!door) { belt(w, 3.2, 3.33); belt(w, 3.7, 3.83) } belt(w, 7.36, 7.48)
      for (const s of i === 0 ? [0.55, w.L] : [w.L]) {
        const a = s === w.L ? V[i + 1] : ([w.p(s, 0)[0], w.p(s, 0)[1]] as XY), h = Math.hypot(c[0] - a[0], c[1] - a[1]), nn: XY = [(c[0] - a[0]) / h, (c[1] - a[1]) / h], u: XY = [-nn[1], nn[0]], p = k.wall([a[0] - u[0] * 0.36, a[1] - u[1] * 0.36], [a[0] + u[0] * 0.36, a[1] + u[1] * 0.36])
        p.block('brown', 0, p.L, B, T, -0.05, 0.26); if (D || i % 2) for (const z of [6.0, 9.75]) p.rect('granite', 0, p.L, z, z + 0.5, 0.275)
      }
    }
    // Pairs of windows every four metres along Lindsay Street, a triple window below the first.
    const nw = W(E, Nn, V[0][0], Nn), xs = [28, 32, 36, 40, 44, 48], at = (x: number) => E - x, big: Win[] = [32, 44].map((x) => ({ s: at(x), w: 1.9, z0: 3.86, z1: 6.15, k: 'a', ring: 0.42, twin: true }))
    const side = big.flatMap((o) => [-1.75, 1.75].map((d): Win => ({ s: o.s + d, w: 0.8, z0: 3.86, z1: 5.2, bars: [2, 3] })))
    face(nw, 0, nw.L, B, T, [...xs.map((x) => pair(at(x))), ...big, ...side, ...xs.map((x) => low(at(x), 1.9))]); belt(nw, 3.2, 3.33); belt(nw, 3.7, 3.83); belt(nw, 5.22, 5.36, [...big].map((o) => ({ ...o, ring: 0.42 })))
    const sw = W(8.9, S, E, S), ew = W(E, S, E, Nn), sx = [4.2, 7.5, 11.5, 15.5, 19.5, 23.5, 27.5, 31.5, 35.5, 39.5]
    face(sw, 0, sw.L, B, T, sx.flatMap((s): Win[] => [{ ...pair(s), flat: s > 12 }, { ...pair(s, 1.7), z0: 3.86, z1: 6.2, flat: s > 12 }])); belt(sw, 3.7, 3.83)
    face(ew, 0, ew.L, B, T, [4.5, 10.7, 17].map((s): Win => ({ s, w: 0.7, z0: 7.6, z1: 9.6, lin: 'flat', bars: [2, 4], flat: true })))
    // The higher part begins at a second curve, as the aerial shows.
    const H = 11.85, low0: XY[] = [...V].reverse(), curve: XY[] = [[33.4, Nn], [32.4, 27.6], [30, 23.4], [26.6, 19.4], [21, 15.6], [21, S]]
    const west: XY[] = [...low0, ...curve, [8.9, S]], hi: XY[] = [[21, S], [E, S], [E, Nn], ...curve.slice(0, 5)]
    k.lid([...west].reverse(), T - 0.15, 'white')
    for (const w of [...V.slice(1).map((p, i) => k.wall(V[i], p)), W(33.4, Nn, V[0][0], Nn), W(8.9, S, 21, S)]) { w.block('white', 0, w.L, T, T + 0.16, -0.4, 0.06); w.behind('white', 0, w.L, T - 0.15, T + 0.16, -0.4) }
    P.brown.loft([hi.map(([x, y]): V3 => [x, y, T - 0.15]), hi.map(([x, y]): V3 => [x, y, H + 0.1])]); k.roof(hi, H + 0.15, H - 0.2, 0.4, 'white', 0.05, 'white')
    for (const [x, y, a, b, z] of [[32.6, 19.4, 1.5, 1.3, 1.3], [42.6, 24.6, 1.4, 2, 1.5], [46, 26.8, 1.1, 0.8, 1.1], [42, 14.6, 1, 0.9, 1]]) k.box(rect(x - a, x + a, y - b, y + b), H - 0.2, H + z, 'white', 'slate')
    // The granite portal and its barrel roof.
    const p0 = k.wall(V[2], V[3]), m = p0.L / 2, w = p0.out(1.75), hw = 1.95, z = 3.85, s = (d: number) => m + d, r = 1.72
    w.rect('granite', s(-hw), s(-1.02), B, z - 0.2, 0); w.rect('granite', s(1.02), s(hw), B, z - 0.2, 0); w.cross('granite', s(-hw), B, z, -1.8, 0, false); w.cross('granite', s(hw), B, z, -1.8, 0, true)
    w.block('granite', s(-hw - 0.08), s(hw + 0.08), z - 0.22, z, -1.8, 0.1, true); w.rect('red', s(-1.02), s(1.02), B, z - 0.22, -0.35); for (const e of [-1, 1]) w.cross('granite', s(e * 1.02), B, z - 0.22, -0.35, 0, e < 0)
    if (D) for (const e of [-1, 1]) { for (const [a, b] of [[1.25, 1.75], [1.95, 2.6], [2.8, 3.1]]) w.rect('window', s(e * 0.5) - 0.32, s(e * 0.5) + 0.32, a, b, -0.33); const q = w.p(s(e * 1.45), 0, 0.05); turned(P.granite, [q[0], q[1]], [[0.24, B], [0.24, 1.35], [0.16, 1.5], [0.15, 3.2], [0.22, 3.45], [0.22, 3.62]], 8, false) }
    const nA = D ? 14 : 8, o = arcs(m, z, r, 0, Math.PI, nA); plate(P.granite, w, o, 0); for (let i = 0; i < nA; i++) P.white.quad(w.p(...o[i], 0), w.p(...o[i], -1.8), w.p(...o[i + 1], -1.8), w.p(...o[i + 1], 0))
    if (D) { sign(w, m, z, 1.45, 'green', 0.02); strokes(P.slate, [arcs(m, z + 0.02, 1.36, 0.02, Math.PI - 0.02, 12)], { width: 0.03, depth: 0, flat: true, place: (a, b) => w.p(a, b, 0.015) }) }
  }
  k.main = main
  for (const p of new Set(Object.values(P))) for (let i = 1; i < p.pos.length; i += 3) p.pos[i] -= B
  return k
}
/** North end of the south gable's west wall, behind the tower. */
const y0S = -38.76

if (import.meta.main) for (const d of [false, true]) await build(d).write('gso-history-museum', `gso-history-museum${d ? '.detail' : ''}.glb`, 0, 0)
