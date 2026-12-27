/**
 * Speicher XI, Bremen-Überseestadt: the warehouses XI and XIII of the Überseehafen, 1908 to
 * 1912, joined by an infill of 1947 to 1949 and converted 2001 to 2003. Ways 167453515 and
 * 55491587, Q2308565. It stands free on all sides.
 *
 *   bun generators/bremen-speicher-xi.ts      (kit from bremen-baumwollboerse.ts)
 *
 * Frame: placed with bearing 37.39; x runs along the building to the south-east, y to the
 * north-east. The street front faces +y, the yard front with the loading platform -y.
 *
 * Sources
 * - Plan: OpenStreetMap ways above and their parts (ODbL facts only).
 * - Walls and heights: LoD2 building model of Bremen, Landesamt GeoInformation
 *   Bremen, CC BY 4.0, https://gdi2.geo.bremen.de/inspire/download/LoD/data/LOD2_CITYGML_HB.zip
 * - From above: DOP20 orthophoto 2023, Landesamt GeoInformation Bremen, CC BY 4.0,
 *   https://geodienste.bremen.de/wms_dop20_2023
 * - History: https://de.wikipedia.org/wiki/Speicher_XI
 * - Photos, https://commons.wikimedia.org/wiki/Category:Speicher_XI_(Bremen)
 *   JoachimKohler-HB, CC BY-SA 4.0:
 *     Speicher XI in der Überseestadt in Bremen (2024).jpg
 *     Hafenkran & Speicher XI in Bremen-Walle (2024).jpg
 *   Matthias Süßen, CC BY-SA 3.0:
 *     SpeicherXI-2-2.jpg
 *   Matthias Süßen, CC BY 3.0:
 *     Bremen Speicher XI msu.jpg
 *     Bremen Speicher XI msu84.jpg
 *     Bremen Speicher XI msu91.jpg
 *   Dirk Duckhorn, CC BY-SA 2.0:
 *     Speicher XI, Bremen (2012)-01.jpg
 *   Pedelecs, CC BY-SA 3.0:
 *     Hafenmuseum Speicher IX Bremen 559-vLd.jpg
 *     Speicher XI Überseestadt Bremen 557-vLd.jpg
 *     Hochschule Künste Überseestadt 565-vLd.jpg
 *   Garitzko, Public domain:
 *     Speicher XI.jpg
 *     Speicher XI Lager.jpg
 *     Hochschule der Kuenste Bremen Speicher XI.jpg
 *   ROMWriter, CC BY-SA 3.0:
 *     061011-120443-Überseestadt-SpeicherXI.jpg
 *     061011-120507-Überseestadt-SpeicherXI.jpg
 *
 * State: photos of 7 February 2024 (yard front, east end, restaurant); the street front as in 2014.
 *
 * Measured: plan 396.3 m long (OSM; Wikipedia says 403 m, which fits only with the west annex
 * below), places of all stair towers, hatches, fire walls, steps and rooflights (aerial),
 * roof 14.8 m and stair houses 17.1 to 17.7 m (LoD2).
 * Counted: 8 stair towers, 15 single hatches, 7 fire-wall piers on the yard, 4 storeys.
 * Estimated from photos: storey heights, the roof's fall to the yard (eaves 15.25 to
 * 14.15 m), gable tops, windows, decks, depths. Yard windows between towers and hatches
 * follow one rule and may be off by half a metre in places.
 * Invented: the west end (panels without windows; no photo shows it), the infill's
 * street windows. The street front repeats the bay of the 2014 photo along its length.
 * Left out: way 230913816, a west annex that the aerial of 2023 no longer shows; the Kocks
 * crane, the harbour clock, the museum's yard shelter, terraces, containers, signs.
 * Simplified: flat roof, steps, rails and downpipes share one grey; the brown of the
 * coping stands for black brick sills too.
 *
 * Ground: z = 0 is the lowest map terrain under the plan (the street side). The yard lies
 * about 0.4 m up. The map's ground includes the real loading platform, up to 1.9 m high, and in
 * the west half a hump before it: the platform is set at 1.95 m to stay clear of it, the steps
 * in the west are few.
 */
import { Part, type MaterialSpec, type V3 } from './mesh'
import { PALETTE, finish } from './palette'
import { Pen, strokes } from './lettering'
import { type Face, type XY, face, makeKit, poly, rect, save, shift, triangulate } from './bremen-baumwollboerse'

// ===== Levels, metres over the lowest map ground (street front about 0.1, yard about 0.4) ====
const P = 1.95 // loading platform: the map's ground carries the real one, up to 1.9 m
const FL = [1.62, 4.8, 8.05, 11.3] // floors
const ZS = 14.15, ZN = 15.25 // eaves over the yard and over the street: the roof falls to the yard
const PAR = 15.4 // end walls
const H1 = 5.0, B0 = 10.95, B1 = 11.28, B2 = 13.72 // render from H1; brick band B0 to B1; cornice from B2

// ===== Plan, x along the building to the south-east =========================================
const XW = -196.6, XE = 199.7, YS = -9.5, YN = 10.2
const INF: XY = [4.95, 18.0] // the infill of 1947 to 1949 between the two warehouses of 1912
/** Stair towers with two hatches; the last has one. */
const TOWERS = [-171.24, -120.56, -70.69, -20.53, 48.63, 98.75, 149.08], LAST: XY = [173.42, 181.47], THW = 5.68
/** Single hatches under a small gable. */
const HATCH = [-188.8, -154.0, -138.4, -103.7, -88.2, -53.3, -38.1, -3.2, 31.2, 65.9, 81.4, 116.1, 131.7, 166.3, 193.0], HHW = 2.48
/** Fire walls whose piers stand over the yard eaves, and all of them over the street. */
const PIERS = [-146.3, -96.3, -46.1, 4.4, 18.55, 73.4, 123.7], PW = 0.55
const FIRE = [-171.2, -146.3, -121.2, -96.3, -71.1, -46.1, -20.7, 4.4, 18.55, 48.5, 73.4, 98.8, 123.7, 148.9, 173.9]
/** Pairs of windows in the yard front; `l` puts the escape ladder on that side of the pair. */
const PAIRS: { x: number; l?: 1 | -1 }[] = []
{
  const dl = 2.6, dt = 2.2
  for (const [t, h0, h1] of [[-171.24, -188.8, -154.0], [-120.56, -138.4, -103.7], [-70.69, -88.2, -53.3], [-20.53, -38.1, -3.2], [48.63, 31.2, 65.9], [98.75, 81.4, 116.1], [149.08, 131.7, 166.3]]) {
    PAIRS.push({ x: t - THW - dt }, { x: h0 + HHW + dl, l: 1 }, { x: t + THW + dt }, { x: h1 - HHW - dl, l: -1 })
    if (h0 !== 31.2) PAIRS.push({ x: h0 - HHW - 2.45 })
    if (t !== 149.08) PAIRS.push({ x: h1 + HHW + 2.45 })
  }
  PAIRS.push({ x: 26.0 }, { x: 21.6 }, { x: 171.1 }, { x: LAST[1] + dt }, { x: 193.0 - HHW - dl, l: -1 })
}
/** Yard steps up to the platform, from the aerial. */
const STEPS: XY[] = [[-125.8, -116.3], [-50.2, -21.4], [4.4, 17.8], [28.8, 33.6], [43.0, 47.9], [93.3, 98.3], [112.2, 140.9], [143.3, 148.3], [175.8, 180.8]]

function build(detail: boolean) {
  const brick = new Part(), render = new Part(), green = new Part(), win = new Part(), roof = new Part(), dark = new Part()
  const K = makeKit(detail, brick, win, roof), { flat, fbox, box, bar, reveal } = K
  const S = face([0, YS], [1, YS]) // yard front, s = x
  const N = face([0, YN], [-1, YN]) // street front, s = -x
  const AR = detail ? 3 : 2
  /** Outline under a flat segmental arch. */
  const seg = (s: number, w: number, h0: number, h1: number, rise: number, n = AR): XY[] => {
    const a = w / 2, r = (a * a + rise * rise) / (2 * rise), th = Math.asin(a / r), p: XY[] = [[s - a, h0], [s + a, h0]]
    for (let i = 0; i <= n; i++) { const x = th - (2 * th * i) / n; p.push([s + r * Math.sin(x), h1 - r + r * Math.cos(x)]) }
    return p
  }
  /** The brick arch over such an outline. */
  const arch = (part: Part, F: Face, s: number, w: number, h1: number, rise: number, g: number, d: number) => {
    const A = seg(s, w, 0, h1, rise).slice(2), B = seg(s, w + 2 * g * 0.8, 0, h1 + g, rise * 1.15).slice(2)
    for (let i = 0; i < A.length - 1; i++) poly(part, [A[i], A[i + 1], B[i + 1], B[i]].map(([x, y]: XY) => F.P(x, y, d)), F.N)
  }
  const pierced = (part: Part, F: Face, out: XY[], holes: XY[][]) => { for (const t of triangulate(out, holes)) poly(part, t.map(([s, h]: XY) => F.P(s, h)), F.N) }
  /** A horizontal plate: outline in (s, d) of a face, from h0 to h1. */
  const slab = (F: Face, pts: XY[], h0: number, h1: number, top: Part, side: Part, under: Part) => {
    for (const t of triangulate(pts)) { poly(top, t.map(([s, d]: XY) => F.P(s, h1, d)), [0, 0, 1]); poly(under, t.map(([s, d]: XY) => F.P(s, h0, d)), [0, 0, -1]) }
    pts.forEach(([s, d]: XY, i: number) => {
      const [s2, d2] = pts[(i + 1) % pts.length], ds = s2 - s, dd = d2 - d
      if (d < 0.01 && d2 < 0.01) return
      // outline runs counter-clockwise in (s, d): outside is to the right
      const a = F.P(s, h0, d), b = F.P(s2, h0, d2), o = F.P(s + dd, h0, d - ds), z = F.P(s, h0, d)
      poly(side, [a, b, F.P(s2, h1, d2), F.P(s, h1, d)], [o[0] - z[0], o[1] - z[1], 0])
    })
  }

  /** A sheet of glass behind a pierced wall, closed all round. */
  const pane = (F: Face, s0: number, s1: number, h0: number, h1: number, d: number) => {
    flat(win, F, rect(s0, s1, h0, h1), d)
    for (const [s, k] of [[s0, 1], [s1, -1]]) poly(brick, [F.P(s, h0, d), F.P(s, h1, d), F.P(s, h1, 0), F.P(s, h0, 0)], [F.t[0] * k, F.t[1] * k, 0])
    for (const [h, k] of [[h0, 1], [h1, -1]]) poly(brick, [F.P(s0, h, d), F.P(s1, h, d), F.P(s1, h, 0), F.P(s0, h, 0)], [0, 0, k])
  }

  // ===== windows ==============================================================================
  /** An arched steel window of the warehouse. */
  function sash(F: Face, s: number, w: number, h0: number, h1: number, rev: Part, lintel: boolean, bars = true) {
    const O = seg(s, w, h0, h1, 0.2)
    if (!detail) { flat(win, F, rect(s - w / 2, s + w / 2, h0, h1 - 0.05), 0.12); return O }
    for (const k of [-1, 1]) poly(rev, [F.P(s + (k * w) / 2, h0, -0.26), F.P(s + (k * w) / 2, h1 - 0.2, -0.26), F.P(s + (k * w) / 2, h1 - 0.2, 0), F.P(s + (k * w) / 2, h0, 0)], [-F.t[0] * k, -F.t[1] * k, 0])
    if (lintel) arch(brick, F, s, w, h1, 0.2, 0.34, 0.06)
    { // the sill: a sloping brick on edge, running in to the glass
      const a = s - w / 2 - 0.1, b = s + w / 2 + 0.1, z = h0 + 0.02
      poly(dark, [F.P(a, z, -0.26), F.P(b, z, -0.26), F.P(b, z, 0.14), F.P(a, z, 0.14)], [0, 0, 1]); poly(dark, [F.P(a, z - 0.24, 0), F.P(b, z - 0.24, 0), F.P(b, z, 0.14), F.P(a, z, 0.14)], [F.N[0], F.N[1], -0.5])
      poly(dark, [F.P(a, z - 0.24, 0), F.P(a, z, 0), F.P(a, z, 0.14)], [-F.t[0], -F.t[1], 0]); poly(dark, [F.P(b, z - 0.24, 0), F.P(b, z, 0), F.P(b, z, 0.14)], [F.t[0], F.t[1], 0])
    }
    if (bars) { flat(green, F, rect(s - 0.045, s + 0.045, h0, h1 - 0.02), -0.19); flat(green, F, rect(s - w / 2, s + w / 2, h0 + 1.02, h0 + 1.1), -0.19) }
    return O
  }
  /** A railing on posts in a face plane, d out. */
  function rail(F: Face, s0: number, s1: number, h: number, d: number, posts: number[], part = roof, hh = [0.5, 1.02]) {
    for (const z of hh) fbox(part, F, s0, s1, h + z - 0.06, h + z, d - 0.06, d, 'lr')
    for (const p of posts) fbox(part, F, p - 0.035, p + 0.035, h, h + hh[1] - 0.06, d - 0.06, d, 'tb')
  }

  // ===== yard front, the plain walls between towers, hatches and piers ==========================
  type Iv = [number, number]
  const solids: Iv[] = [...TOWERS.map((t: number): Iv => [t - THW, t + THW]), LAST, ...HATCH.map((h: number): Iv => [h - HHW, h + HHW]), ...PIERS.map((p: number): Iv => [p - PW, p + PW]), [XW, XW + 1.1], [XE - 1.1, XE]]
  solids.sort((a: Iv, b: Iv) => a[0] - b[0])
  const fields: Iv[] = []
  for (let i = 0; i + 1 < solids.length; i++) if (solids[i + 1][0] - solids[i][1] > 0.3) fields.push([solids[i][1], solids[i + 1][0]])
  const WW = 1.05, PITCH = 0.84
  for (const [a, b] of fields) {
    if (a > 4 && b < 19) continue // the infill
    const xs = PAIRS.filter((p: { x: number }) => p.x > a && p.x < b).flatMap((p: { x: number }) => [p.x - PITCH, p.x + PITCH])
    if (a > 195) xs.push((a + b) / 2)
    if (!detail) {
      flat(brick, S, rect(a, b, 0, ZS), 0)
      flat(render, S, rect(a, b, H1, B0), 0.06); flat(render, S, rect(a, b, B1, B2 - 0.1), 0.06)
      for (const x of xs) FL.forEach((f: number, i: number) => sash(S, x, WW + 0.06, f + (i === 3 ? 0.8 : 1.0), f + (i === 3 ? 2.2 : 2.7), brick, false))
      continue
    }
    const holes: XY[][][] = [[], [], []]
    for (const x of xs) FL.forEach((f: number, i: number) => { holes[[0, 1, 1, 2][i]].push(sash(S, x, WW, f + (i === 3 ? 0.8 : 1.0), f + (i === 3 ? 2.1 : 2.7), i ? render : brick, i > 0)) })
    if (xs.length) pane(S, a, b, 1.7, ZS - 0.1, -0.26) // one sheet of glass behind the whole field
    pierced(brick, S, rect(a, b, 0, H1), holes[0]); pierced(render, S, rect(a, b, H1, B0), holes[1])
    flat(brick, S, rect(a, b, B0, B1), 0); pierced(render, S, rect(a, b, B1, B2), holes[2])
    flat(brick, S, rect(a, b, B2, ZS), 0)
    fbox(brick, S, a, b, H1 - 0.3, H1 - 0.06, 0, 0.09, 'klr') // the course over the ground floor
    fbox(brick, S, a, b, B2 + 0.12, ZS - 0.1, 0, 0.12, 'klrt')
    for (let x = a + 0.35; x < b - 0.3; x += 1.05) flat(render, S, rect(x, x + 0.48, B0 + 0.09, B1 - 0.09), 0.12)
  }

  // ===== escape balconies ======================================================================
  function escape(F: Face, x: number, side: number, ladder = true) {
    for (const f of FL.slice(1)) {
      if (!detail) continue
      const h = f + 0.35, a = x - 0.75, b = x + 0.75
      fbox(green, F, a, b, h - 0.14, h, 0, 0.95, 'k'); fbox(green, F, a, b, h + 0.93, h + 1, 0.88, 0.95, 'lr')
      for (const q of [a, b - 0.07]) { fbox(green, F, q, q + 0.07, h + 0.93, h + 1, 0, 0.88, 'kfb'); fbox(green, F, q, q + 0.07, h, h + 0.93, 0.88, 0.95, 'tb') }
    }
    if (detail && ladder) for (const e of [0.95, 1.35]) fbox(green, F, x + side * e - 0.035, x + side * e + 0.035, H1 + 0.1, ZS + 0.7, 0.24, 0.32, 'b')
    if (detail && ladder) for (let h = H1 + 0.5; h < ZS + 0.6; h += 1.0) flat(green, F, rect(x + side * 1.15 - 0.2, x + side * 1.15 + 0.2, h, h + 0.06), 0.28)
  }
  for (const p of PAIRS) if (p.l) escape(S, p.x + p.l * PITCH, p.l)

  // ===== hatches =================================================================================
  const T = shift(S, 0.35)
  /** A loading platform with rounded corners. */
  const deck = (s0: number, s1: number, f: number, traps: number[]) => {
    const o = 1.2, r = 0.7
    if (!detail) { fbox(green, T, s0, s1, f - 0.3, f + 0.02, 0, o, 'k'); return }
    const c: XY[] = [[s0, 0], [s1, 0], [s1, o - r], [s1 - 0.2, o - 0.2], [s1 - r, o], [s0 + r, o], [s0 + 0.2, o - 0.2], [s0, o - r]]
    slab(T, c, f - 0.3, f + 0.02, roof, green, render)
    // the open grating at each hatch
    if (detail) for (const t of traps) poly(dark, [T.P(t - 0.85, f - 0.37, 0.15), T.P(t + 0.85, f - 0.37, 0.15), T.P(t + 0.85, f - 0.37, 1.1), T.P(t - 0.85, f - 0.37, 1.1)], [0, 0, -1])
  }
  const HW = 2.85
  /** The top of a gable, open below: front, back and edges (dark on top in the low model, for want of copings). */
  function crest(pts: XY[], d0: number) {
    flat(brick, T, pts, 0); flat(brick, T, pts, d0, -1)
    pts.forEach((p: XY, i: number) => {
      const q = pts[(i + 1) % pts.length], ds = q[0] - p[0], dh = q[1] - p[1]
      if (i > 0 && Math.hypot(ds, dh) > 1e-6) poly(!detail && ds < -0.05 ? dark : brick, [T.P(p[0], p[1], d0), T.P(q[0], q[1], d0), T.P(q[0], q[1], 0), T.P(p[0], p[1], 0)], [T.t[0] * dh, T.t[1] * dh, -ds])
    })
  }
  /** A closed coping along the top of a gable, from d0 to d1; a step in the line starts a new piece. */
  function coping(pts: XY[], d0: number, d1: number) {
    const runs: XY[][] = [[]]
    for (const p of pts) { const run = runs[runs.length - 1], q = run[run.length - 1]; if (q && Math.abs(q[0] - p[0]) < 0.02) runs.push([p]); else run.push(p) }
    for (const run of runs) {
      if (run.length < 2) continue
      const up = 0.15, lo = -0.09, w = Math.sign(run[run.length - 1][0] - run[0][0])
      run[0] = [run[0][0] - 0.06 * w, run[0][1]]; run[run.length - 1] = [run[run.length - 1][0] + 0.06 * w, run[run.length - 1][1]]
      for (let i = 0; i + 1 < run.length; i++) {
        const [a, b] = [run[i], run[i + 1]], q = (d: number): V3[] => [T.P(a[0], a[1] + lo, d), T.P(b[0], b[1] + lo, d), T.P(b[0], b[1] + up, d), T.P(a[0], a[1] + up, d)], f = q(d1), g = q(d0), k = -(b[1] - a[1]) / (b[0] - a[0])
        poly(dark, f, T.N); poly(dark, g, [-T.N[0], -T.N[1], 0])
        poly(dark, [f[3], f[2], g[2], g[3]], [T.t[0] * k, T.t[1] * k, 1]); poly(dark, [f[0], f[1], g[1], g[0]], [-T.t[0] * k, -T.t[1] * k, -1])
        for (const [on, e, v] of [[i === 0, 0, -w], [i === run.length - 2, 1, w]] as [boolean, number, number][]) if (on) poly(dark, e ? [f[1], f[2], g[2], g[1]] : [f[0], f[3], g[3], g[0]], [T.t[0] * v, T.t[1] * v, 0])
      }
    }
  }
  /** The front of a hatch bay: outline and the holes in it. */
  function hatches(c: number, i: number, wide: boolean): XY[] {
    const f = i ? FL[i] : P, dp = detail ? (wide ? 1.7 : 0.95) : 0
    if (i === 0) {
      const O = rect(c - HW / 2, c + HW / 2, f + (detail ? 0.06 : 0), 4.37)
      if (detail) fbox(green, T, c - HW / 2 - 0.1, c + HW / 2 + 0.1, 4.37, 4.62, 0, 0.06, 'klr')
      if (!detail) { flat(dark, T, O, 0.06); return O }
      reveal(brick, T, O, -dp, 0); flat(dark, T, O, -dp); flat(wide ? roof : win, T, rect(c - 0.95, c + 0.95, f, f + 2.3), -dp + 0.07)
      if (!wide) flat(green, T, rect(c - 0.04, c + 0.04, f, f + 2.3), -dp + 0.14)
      return O
    }
    if (wide) {
      const O = rect(c - HW / 2, c + HW / 2, f, f + (i === 3 ? 2.6 : 2.7))
      if (detail) fbox(green, T, c - HW / 2, c + HW / 2, O[2][1] - (i === 3 ? 0 : 0.22), O[2][1] + (i === 3 ? 0.18 : 0), 0, 0.08, i === 3 ? 'klr' : 'lr')
      if (i === 3) { const t = seg(c, HW, O[2][1] + 0.18, O[2][1] + 1.12, 0.85, detail ? 6 : 3); flat(render, T, t, 0.06); if (detail) { fbox(green, T, c - 0.95, c + 0.95, O[2][1] + 1.25, O[2][1] + 1.43, 0, 0.25, 'k') } }
      if (!detail) { flat(dark, T, O, 0.06); return O }
      reveal(brick, T, O, -dp, 0); flat(dark, T, O, -dp); flat(roof, T, rect(c - 0.75, c + 0.75, f, f + 2.1), -dp + 0.07)
    } else {
      const top = f + (i === 3 ? 2.35 : 2.65), O = seg(c, HW, f, top, 0.72, detail ? 5 : 4)
      if (!detail) { flat(win, T, O, 0.06); return O }
      reveal(brick, T, O, -dp, 0); flat(win, T, O, -dp); flat(green, T, rect(c - 0.05, c + 0.05, f, top - 0.02), -dp + 0.07)
      fbox(green, T, c - 0.95, c + 0.95, top + 0.12, top + 0.3, 0, 0.22, 'k')
    }
    fbox(green, T, c - HW / 2, c + HW / 2, f + 0.96, f + 1.03, -0.12, -0.05, 'klr'); flat(green, T, rect(c - HW / 2, c + HW / 2, f + 0.48, f + 0.54), -0.05); flat(green, T, rect(c - 0.035, c + 0.035, f, f + 0.96), -0.05)
    return wide ? rect(c - HW / 2, c + HW / 2, f, f + (i === 3 ? 2.6 : 2.7)) : seg(c, HW, f, f + (i === 3 ? 2.35 : 2.65), 0.72, 5)
  }
  for (const c of HATCH) {
    const a = c - HHW, b = c + HHW, e = ZS + 0.25, top: XY[] = [[a, e], [b, e], [b, e + 0.12], [c, ZS + 1.05], [a, e + 0.12]]
    const holes = FL.map((_: number, i: number) => hatches(c, i, false))
    if (detail) pierced(brick, T, rect(a, b, 0, e), holes); else flat(brick, T, rect(a, b, 0, e), 0)
    crest(top, -0.75); poly(brick, [T.P(a, ZS - 0.05, -0.75), T.P(b, ZS - 0.05, -0.75), T.P(b, e, -0.75), T.P(a, e, -0.75)], [0, 1, 0])
    for (const [s, k] of [[a, -1], [b, 1]]) poly(brick, [T.P(s, 0, 0), T.P(s, 0, -0.75), T.P(s, e, -0.75), T.P(s, e, 0)], [k, 0, 0])
    if (detail) coping([[a - 0.06, e + 0.07], [c, ZS + 1.05], [b + 0.06, e + 0.07]], -0.81, 0.14)
    for (const f of FL.slice(1)) deck(a - 0.15, b + 0.15, f, [c])
  }

  // ===== stair towers ==============================================================================
  function tower(a: number, b: number, c: number, cs: number[]) {
    const e = 17.0, r = 17.6, half = a > 173
    const holes: XY[][] = []
    for (const s of cs) FL.forEach((_: number, i: number) => { holes.push(hatches(s, i, true)) })
    for (const [i, f] of FL.entries()) holes.push(sash(T, c, 1.12, f + 1.0, f + 2.7, brick, false, i > 0))
    holes.push(sash(T, c, 1.12, 15.05, 16.65, brick, false))
    if (detail) pane(T, c - 1.2, c + 1.2, 1.7, 16.95, -0.26)
    if (detail) { pierced(brick, T, rect(a, b, 0, e), holes); for (const s of cs) for (const k of [-0.36, 0.36]) flat(win, T, rect(s + k - 0.22, s + k + 0.22, 15.95, 16.75), 0.06) }
    else flat(brick, T, rect(a, b, 0, e), 0)
    // the gable: shoulders, a flat curve and a stump on top
    const sh = 17.75, x0 = Math.max(a, c - 2.75), up: XY[] = [[a, e], [b, e], [b, sh - 0.3], [c + 2.75, sh]]
    const n = detail ? 6 : 3
    for (let i = 0; i <= n; i++) { const q = 2.75 - ((c + 2.75 - x0) * i) / n; up.push([c + q, sh + 0.22 + 0.55 * (1 - (q / 2.75) ** 2)]) }
    if (!half) up.push([c - 2.75, sh], [a, sh - 0.3])
    crest(up, -0.45)
    const cop = up.slice(2)
    if (detail) coping(cop, -0.51, 0.14)
    box(brick, c - 0.4, c + 0.4, T.P(0, 0, 0.08)[1], T.P(0, 0, -0.4)[1], sh + 0.6, sh + 1.3, 'b')
    // the stair house behind it
    const yf = T.P(0, 0, 0)[1], y1 = -6.65, y2 = -4.1, m = (a + b) / 2
    for (const [x, k] of [[a, -1], [b, 1]]) { poly(brick, [[x, yf, 0], [x, YS, 0], [x, YS, 13.9], [x, yf, 13.9]], [k, 0, 0]); poly(brick, [[x, yf, 13.9], [x, y1, 13.9], [x, y1, e], [x, yf, e]], [k, 0, 0]) }
    poly(brick, [[a, y1, 13.9], [b, y1, 13.9], [b, y1, e], [m, y1, r], [a, y1, e]], [0, 1, 0])
    for (const [x, k] of [[a, -1], [b, 1]]) poly(roof, [[x, yf + 0.45, e - 0.02], [m, yf + 0.45, r], [m, y1, r], [x, y1, e - 0.02]], [k * 0.1, 0, 1])
    box(brick, a + (half ? 0.05 : 0.95), b - (half ? 1.2 : 0.95), y1, y2, 14.2, 16.6, 'tbs'); box(roof, a + (half ? 0 : 0.85), b - (half ? 1.1 : 0.85), y1, y2 + 0.1, 16.6, 16.8, 'bs')
    for (const f of FL.slice(1)) deck(a - 0.3, b + 0.3, f, cs)
    if (detail) for (const x of [a - 0.22, b + 0.22]) { fbox(roof, S, x - 0.07, x + 0.07, P, ZS - 0.15, 0.06, 0.2, 'ktb'); for (const f of FL.slice(0, 3)) fbox(green, S, x - 0.2, x + 0.2, f + 1.35, f + 2.35, 0.05, 0.32, 'k')}
  }
  for (const t of TOWERS) tower(t - THW, t + THW, t, [t - 3.07, t + 3.07])
  tower(LAST[0], LAST[1], LAST[0] + 2.35, [LAST[0] + 2.35 + 3.07])

  // ===== fire-wall piers ============================================================================
  /** The head of a pier: a small brick stack under a gabled cap; `F` its outer face. */
  function stack(F: Face, s: number, h0: number, top: number, d1: number, deep: number) {
    const w = PW, g = 0.1
    fbox(brick, F, s - w, s + w, h0, top, d1 - deep, d1, 't')
    const A = (z: number, d: number, k: number): V3 => F.P(s + k * (w + g), z, d)
    const d0 = d1 - deep - g, e = d1 + g
    if (!detail) {
      for (const k of [-1, 1]) poly(dark, [A(top, d0, k), A(top, e, k), F.P(s, top + 0.55, e), F.P(s, top + 0.55, d0)], [F.t[0] * k, F.t[1] * k, 1])
      for (const [d, k] of [[d0, -1], [e, 1]]) poly(dark, [A(top, d, -1), A(top, d, 1), F.P(s, top + 0.55, d)], [F.N[0] * k, F.N[1] * k, 0])
      poly(dark, [A(top, d0, -1), A(top, e, -1), A(top, e, 1), A(top, d0, 1)], [0, 0, -1])
      return
    }
    for (const k of [-1, 1]) {
      poly(dark, [A(top, d0, k), A(top, e, k), A(top + 0.12, e, k), A(top + 0.12, d0, k)], [F.t[0] * k, F.t[1] * k, 0])
      poly(dark, [A(top + 0.12, d0, k), A(top + 0.12, e, k), F.P(s, top + 0.55, e), F.P(s, top + 0.55, d0)], [F.t[0] * k, F.t[1] * k, 1])
    }
    for (const [d, k] of [[d0, -1], [e, 1]]) poly(dark, [A(top, d, -1), A(top, d, 1), A(top + 0.12, d, 1), F.P(s, top + 0.55, d), A(top + 0.12, d, -1)], [F.N[0] * k, F.N[1] * k, 0])
    poly(dark, [A(top, d0, -1), A(top, e, -1), A(top, e, 1), A(top, d0, 1)], [0, 0, -1])
  }
  for (const p of PIERS) {
    fbox(brick, S, p - PW, p + PW, 0, ZS, -0.5, 0.12, 'ktb')
    stack(S, p, ZS - 0.9, 15.35, 0.24, 1.15)
    if (detail) for (const f of FL) fbox(green, S, p - (p > 4 && p < 5 ? 0.5 : 0.75), p + 0.45, f + 1.9, f + 2.15, 0.12, 0.3, 'k')
    if (detail) fbox(roof, S, p + (p > 4 && p < 5 ? -0.78 : 0.68), p + (p > 4 && p < 5 ? -0.64 : 0.82), P, ZS - 0.15, 0.06, 0.2, 'ktb')
  }
  for (const x of FIRE) stack(N, -x, ZN - 2.0, ZN + 0.75, 0.28, 1.03)

  // ===== the infill ==================================================================================
  {
    const F = shift(S, -0.4), [a, b] = [INF[0], INF[1]], cols = [10.6, 13.4, 16.3], holes: XY[][] = []
    const w = (s: number, wd: number, h0: number, h1: number, glazed = true) => {
      const O = rect(s - wd / 2, s + wd / 2, h0, h1); holes.push(O)
      if (!detail) { flat(glazed ? win : dark, F, O, 0.06); return }
      reveal(brick, F, O, glazed ? -0.2 : -1.3, 0); flat(glazed ? win : dark, F, O, glazed ? -0.2 : -1.3)
      if (glazed) { flat(render, F, rect(s - 0.04, s + 0.04, h0, h1), -0.13); for (let h = h0 + 0.95; h < h1 - 0.4; h += 0.95) flat(render, F, rect(s - wd / 2, s + wd / 2, h - 0.04, h + 0.04), -0.13) }
    }
    for (const c of cols) FL.forEach((f: number, i: number) => w(c, 1.1, f + (i ? 0.75 : 0.1), f + (i === 3 ? 2.2 : 2.55)))
    w(7.2, 1.25, 5.0, 11.4); w(7.2, 1.1, 12.05, 13.5); w(7.1, 3.0, P, 4.3, false)
    if (detail) { pierced(brick, F, rect(a, b, 0, ZS), holes); flat(roof, F, rect(5.95, 8.25, P, P + 2.3), -1.23) } else flat(brick, F, rect(a, b, 0, ZS), 0)
    for (const f of FL.slice(1)) { fbox(green, F, 16.3 - 0.75, 16.3 + 0.75, f + 0.4, f + 0.54, 0, 0.95, 'k'); if (detail) { fbox(green, F, 15.55, 17.05, f + 1.45, f + 1.52, 0.88, 0.95, 'lr'); for (const p of [15.55, 16.27, 16.98]) fbox(green, F, p, p + 0.07, f + 0.54, f + 1.45, 0.88, 0.95, 'tb'); for (const p of [15.55, 16.98]) fbox(green, F, p, p + 0.07, f + 1.45, f + 1.52, 0, 0.88, 'kf') } }
    if (detail) fbox(roof, F, 14.75, 14.89, P, ZS - 0.15, 0.06, 0.2, 'ktb')
  }

  // the long walls and the roof are cut in lengths: slivers of 400 m draw badly
  const CUT = [XW, -96.3, 4.4, 98.8, XE]

  // ===== street front ================================================================================
  const secs = [XW + 1.1, ...FIRE, XE - 1.1]
  const TW = 1.3
  /** Rows of render panels and tall windows between brick strips. `col` lists window places, `fld` the panels. */
  function panels(F: Face, s0: number, s1: number, top: number, fld: Iv[], cols: number[], ground: boolean, doors: number[] = [], sheet = true) {
    if (!detail) {
      for (const f of FL.slice(1)) for (const [a, b] of fld) flat(render, F, rect(a, b, f + 0.15, f + 2.88), 0.06)
      for (const c of cols) FL.forEach((f: number, i: number) => { if (i || ground) flat(doors.includes(c) && !i ? green : win, F, rect(c - TW / 2, c + TW / 2, f + 0.35, f + 2.7), i ? 0.12 : 0.06) })
      return
    }
    const light = (c: number, f: number, rev: Part, door = false) => {
      const O = rect(c - TW / 2, c + TW / 2, f + (door ? -0.95 : 0.35), f + 2.7)
      if (!sheet || door) reveal(rev, F, O, sheet ? -0.16 : -0.24, 0)
      if (door) flat(green, F, O, -0.16)
      if (!door) { flat(dark, F, rect(c + 0.17, c + 0.25, f + 0.35, f + 2.7), -0.17); if (sheet) flat(roof, F, rect(c - TW / 2 - 0.1, c + TW / 2 + 0.1, f + 1.1, f + 1.17), 0.12) }
      return O
    }
    let h = 0
    const g = ground ? cols.map((c: number) => light(c, FL[0], brick, doors.includes(c))) : []
    pierced(brick, F, rect(s0, s1, h, FL[1] + 0.15), g); h = FL[1] + 0.15
    for (const f of FL.slice(1)) {
      if (h < f + 0.1) flat(brick, F, rect(s0, s1, h, f + 0.15), 0)
      let s = s0
      for (const [a, b] of fld) {
        if (a > s + 1e-6) flat(brick, F, rect(s, a, f + 0.15, f + 2.88), 0)
        pierced(render, F, rect(a, b, f + 0.15, f + 2.88), cols.filter((c: number) => c > a && c < b).map((c: number) => light(c, f, render)))
        s = b
      }
      if (s1 > s + 1e-6) flat(brick, F, rect(s, s1, f + 0.15, f + 2.88), 0)
      h = f + 2.88
    }
    flat(brick, F, rect(s0, s1, h, top), 0)
    if (cols.length) pane(F, s0 + 0.01, s1 - 0.01, ground ? 1.7 : FL[1], top - 0.1, -0.24) // one sheet of glass behind the whole section
    flat(brick, F, rect(s0 + 0.01, s1 - 0.01, 0.1, top - 0.1), -0.32) // closes hairlines between the strips
  }
  if (!detail) for (let i = 0; i + 1 < CUT.length; i++) flat(brick, N, rect(-CUT[i + 1], -CUT[i], 0, ZN), 0)
  else for (const [a, b] of [[XW, XW + 1.1], [XE - 1.1, XE]]) flat(brick, N, rect(-b, -a, 0, ZN), 0)
  for (let i = 0; i + 1 < secs.length; i++) {
    const s0 = -secs[i + 1], s1 = -secs[i], L = s1 - s0, blind = secs[i] === 73.4
    if (secs[i] === 4.4) {
      const cols = [2.6, 7.1, 11.6].map((v: number) => s0 + v), h: XY[][] = []
      for (const c of cols) for (const f of FL) { const O = rect(c - 0.65, c + 0.65, f + 0.6, f + 2.5); h.push(O); if (detail) { reveal(brick, N, O, -0.24, 0); flat(win, N, O, -0.24) } else flat(win, N, O, 0.06) }
      if (detail) pierced(brick, N, rect(s0, s1, 0, ZN), h)
      continue
    }
    const u = (L - 0.3) / 5, long = L > 28
    const cols = blind ? [] : (long ? [0.5, 1.5, 2.5, 3.5, 4.5, 5.5].map((k: number) => s0 + (k * L) / 6) : [0.5, 1.5, 2.5, 3.5, 4.5].map((k: number) => s0 + 0.15 + k * u))
    const fld: Iv[] = long ? [[s0 + 0.6, s0 + L / 3 - 0.3], [s0 + L / 3 + 0.3, s0 + (2 * L) / 3 - 0.3], [s0 + (2 * L) / 3 + 0.3, s1 - 0.6]] : [[s0 + 0.6, s0 + 0.15 + 2 * u - 0.3], [s0 + 0.15 + 2 * u + 0.3, s0 + 0.15 + 3 * u - 0.3], [s0 + 0.15 + 3 * u + 0.3, s1 - 0.6]]
    panels(N, s0, s1, ZN, fld, cols, true, i === secs.length - 2 ? [cols[1]] : [])
  }
  if (detail) { fbox(brick, N, -XE, -XW, ZN - 0.42, ZN - 0.16, 0, 0.1, 'klrt') }

  // ===== end walls ====================================================================================
  const E = face([XE, YS], [XE, YN]), W = face([XW, YN], [XW, YS]), LE = YN - YS
  const fe: Iv[] = [0, 1, 2, 3].map((k: number): Iv => [0.72 + k * 4.86, 0.72 + k * 4.86 + 3.72])
  for (const [F, open] of [[E, true], [W, false]] as [Face, boolean][]) {
    if (!detail) flat(brick, F, rect(0, LE, 0, PAR), 0)
    panels(F, 0, LE, PAR, fe, open ? fe.map(([a, b]: Iv) => (a + b) / 2) : [], false, [], false)
    if (detail) for (const [a] of fe) for (const f of FL.slice(2)) for (let k = 0; k < 6; k++) flat(render, F, rect(a + 0.12 + k * 0.62, a + 0.12 + k * 0.62 + 0.34, f - 0.2, f - 0.02), 0.06)
  }
  // coping and the raised end walls over the falling roof
  for (const [x0, x1, x2] of [[XE - 0.45, XE, XE - 0.45], [XW, XW + 0.45, XW + 0.45]]) {
    box(roof, x0 - 0.06, x1 + 0.1, YS - 0.05, YN + 0.05, PAR, PAR + 0.14, '')
    poly(brick, [[x2, YS, ZS - 0.1], [x2, YN, ZN - 0.1], [x2, YN, PAR], [x2, YS, PAR]], [x2 > 0 ? -1 : 1, 0, 0])
  }
  // corner piers with their stacks
  for (const x of [XW + PW, XE - PW]) {
    const s = x
    fbox(brick, S, x - PW, x + PW, 0, PAR, -0.5, 0.12, 'ktb')
    stack(S, s, 13.0, 16.35, 0.24, 0.85); stack(N, -s, 13.0, 16.35, 0.28, 0.85)
    if (detail) for (const f of FL.slice(1)) { fbox(green, S, x - 0.35, x + 0.35, f + 1.9, f + 2.2, 0.12, 0.34, 'k'); fbox(green, N, -x - 0.35, -x + 0.35, f + 1.9, f + 2.2, 0, 0.24, 'k'); const F = x > 0 ? E : W; for (const q of [0.35, LE - 0.35]) fbox(green, F, q - 0.3, q + 0.3, f + 1.9, f + 2.2, 0, 0.24, 'k') }
  }
  // the restaurant's glass front on the south-east end
  {
    const a = 0.85, b = LE - 0.5, z0 = 1.15, z1 = 4.72, d = 0.55
    fbox(dark, E, a, b, z0, z0 + 0.28, 0, d, 'k'); fbox(dark, E, a - 0.1, b + 0.1, z1 - 0.3, z1, 0, d + 0.12, 'k')
    fbox(win, E, a + 0.06, b - 0.06, z0 + 0.28, z1 - 0.3, 0, d - 0.08, 'ktb')
    const n = detail ? 14 : 4
    for (let i = 0; i <= n; i++) { const s = a + ((b - a) * i) / n, w = 0.07; fbox(dark, E, Math.max(a, s - w), Math.min(b, s + w), z0 + 0.28, z1 - 0.3, 0.3, d, 'ktb') }
    if (detail) fbox(brick, E, a, b, 0, z0, 0, 0.12, 'kb')
  }
  if (detail) {
    // "Speicher XI" in green letters over the first window
    const o = new Pen()
    let u = 0
    const q = (w: number, f: (x: number) => void) => { f(u); u += w }
    q(0.62, (x: number) => { o.moveTo([x + 0.46, 0.84]).quadTo([x + 0.4, 1.0], [x + 0.24, 1.0], 3).quadTo([x + 0.02, 1.0], [x + 0.02, 0.77], 3).quadTo([x + 0.02, 0.58], [x + 0.25, 0.51], 3).quadTo([x + 0.48, 0.44], [x + 0.48, 0.24], 3).quadTo([x + 0.48, 0], [x + 0.24, 0], 3).quadTo([x + 0.05, 0], [x, 0.17], 3) })
    q(0.56, (x: number) => { o.moveTo([x, 0.66]).lineTo([x, -0.3]); o.circle([x + 0.2, 0.32], 0.2, 0.32, 9) })
    const e = (x: number) => { o.moveTo([x, 0.36]).lineTo([x + 0.4, 0.36]).quadTo([x + 0.4, 0.66], [x + 0.2, 0.66], 3).quadTo([x, 0.66], [x, 0.33], 3).quadTo([x, 0], [x + 0.21, 0], 3).quadTo([x + 0.35, 0], [x + 0.39, 0.13], 2) }
    q(0.56, e)
    const i = (x: number) => { o.moveTo([x, 0]).lineTo([x, 0.66]); o.moveTo([x, 0.86]).lineTo([x, 0.98]) }
    q(0.2, i)
    q(0.5, (x: number) => { o.moveTo([x + 0.37, 0.53]).quadTo([x + 0.32, 0.66], [x + 0.2, 0.66], 3).quadTo([x, 0.66], [x, 0.33], 3).quadTo([x, 0], [x + 0.2, 0], 3).quadTo([x + 0.33, 0], [x + 0.38, 0.13], 2) })
    q(0.53, (x: number) => { o.moveTo([x, 0]).lineTo([x, 1.05]); o.moveTo([x, 0.45]).quadTo([x + 0.05, 0.66], [x + 0.2, 0.66], 3).quadTo([x + 0.36, 0.66], [x + 0.36, 0.42], 3).lineTo([x + 0.36, 0]) })
    q(0.56, e)
    q(0.68, (x: number) => { o.moveTo([x, 0]).lineTo([x, 0.66]); o.moveTo([x, 0.42]).quadTo([x + 0.05, 0.66], [x + 0.26, 0.65], 3) })
    q(0.72, (x: number) => { o.moveTo([x, 0]).lineTo([x + 0.52, 1]); o.moveTo([x, 1]).lineTo([x + 0.52, 0]) })
    q(0.1, (x: number) => { o.moveTo([x, 0]).lineTo([x, 1]) })
    const k = 3.55 / u, s0 = 0.85
    strokes(green, o.paths, { width: 0.15, depth: 0.12, place: (a: number, v: number, w: number): V3 => E.P(s0 + a * k, 7.42 + v * 0.62, 0.12 + w) })
  }

  // ===== roof =========================================================================================
  const rz = (y: number) => ZS + ((ZN - ZS) * (y - YS)) / (YN - YS)
  const ya = YS - 0.18, yb = YN + 0.22
  for (let i = 0; i + 1 < CUT.length; i++) {
    const xa = i ? CUT[i] : XW + 0.45, xb = i === CUT.length - 2 ? XE - 0.45 : CUT[i + 1]
    poly(roof, [[xa, ya, ZS + 0.02], [xb, ya, ZS + 0.02], [xb, yb, ZN + 0.04], [xa, yb, ZN + 0.04]], [0, 0, 1])
    poly(roof, [[xa, ya, ZS - 0.15], [xb, ya, ZS - 0.15], [xb, ya, ZS + 0.02], [xa, ya, ZS + 0.02]], [0, -1, 0])
    poly(roof, [[xa, ya, ZS - 0.15], [xb, ya, ZS - 0.15], [xb, YS + 0.01, ZS - 0.15], [xa, YS + 0.01, ZS - 0.15]], [0, 0, -1])
    poly(roof, [[xa, yb, ZN - 0.16], [xb, yb, ZN - 0.16], [xb, yb, ZN + 0.04], [xa, yb, ZN + 0.04]], [0, 1, 0])
    poly(roof, [[xa, yb, ZN - 0.16], [xb, yb, ZN - 0.16], [xb, YN - 0.01, ZN - 0.16], [xa, YN - 0.01, ZN - 0.16]], [0, 0, -1])
  }
  // the gap under the roof over the recessed infill
  poly(roof, [[INF[0], YS, ZS - 0.16], [INF[1], YS, ZS - 0.16], [INF[1], YS + 0.42, ZS - 0.16], [INF[0], YS + 0.42, ZS - 0.16]], [0, 0, -1])
  /** A box on the sloping roof. */
  const on = (part: Part, x0: number, x1: number, y0: number, y1: number, h: number, lid = part) => {
    box(part, x0, x1, y0, y1, rz(y0) - 0.15, rz(y1) + h, 'tb'); poly(lid, [[x0, y0, rz(y1) + h], [x1, y0, rz(y1) + h], [x1, y1, rz(y1) + h], [x0, y1, rz(y1) + h]], [0, 0, 1])
  }
  if (detail) {
    for (const x of [-189.0, -179.0, -138.8, -128.8, -113.4, -103.6, -88.4, -78.4, -12.8, -3.1, 31.4, 35.8, 41.0, 111.4, 116.3, 121.3]) on(roof, x - 0.6, x + 0.6, -3.6, 0.2, 0.35, win)
    for (const x of [153.6, 158.5, 163.5, 168.4]) on(roof, x - 0.4, x + 0.4, 0.9, 9.6, 0.25, win)
    on(roof, 144.8, 170.6, 0.0, 0.7, 0.6); on(roof, 169.9, 170.6, 0.75, 4.6, 0.6); on(roof, 170.65, 175.2, 3.9, 4.6, 0.6)
    on(roof, -25.3, -20.6, 1.2, 1.9, 0.6); on(roof, -25.3, -24.6, -2.6, 1.15, 0.6); on(roof, -21.3, -20.6, -2.0, 1.15, 0.6)
    for (const [x, y] of [[-195, 1.6], [-167.5, 1.0], [-171, 2.0], [-146, 2.4], [-135.8, 1.2], [-122.8, 3.6], [-97.5, 3.6], [-72, 1.4], [-47.6, 1.0], [5.4, 0.8], [17.2, 2.6], [73.2, -0.6], [175.4, 0.4]]) on(roof, x - 0.6, x + 0.6, y - 0.6, y + 0.6, 0.9)
  }

  // ===== loading platform and steps =====================================================================
  {
    // the map's ground stands higher in the west: fewer steps there
    const stp = (s: number) => (s < -100 ? { n: detail ? 2 : 1, out: 1.2, g0: 1.4 } : { n: detail ? 6 : 2, out: 2.4, g0: 0.3 })
    const y0 = -11.4, a = XW + 1.4, b = XE - 2.5, f = face([a, y0], [b, y0])
    flat(brick, f, rect(0, b - a, 0, P - 0.16), 0); fbox(roof, f, 0, b - a, P - 0.16, P, -1.9, 0.08, 'k')
    for (const [x, k] of [[a, -1], [b, 1]]) poly(brick, [[x, y0, 0], [x, YS + 0.01, 0], [x, YS + 0.01, P - 0.16], [x, y0, P - 0.16]], [k, 0, 0])
    for (const [s0, s1] of STEPS) for (let i = 0; i < stp(s0).n; i++) {
      const { n, out, g0 } = stp(s0)
      const z = P - ((P - g0) * (i + 1)) / (n + 1), y = y0 - 0.08 - (out * (i + 1)) / n, yi = y0 - 0.08 - (out * i) / n, z0 = P - ((P - g0) * (i + 2)) / (n + 1) - 0.02
      poly(roof, [[s0, yi, z], [s1, yi, z], [s1, y, z], [s0, y, z]], [0, 0, 1])
      poly(roof, [[s0, y, i === n - 1 ? 0 : z0], [s1, y, i === n - 1 ? 0 : z0], [s1, y, z], [s0, y, z]], [0, -1, 0])
      for (const [x, k] of [[s0, -1], [s1, 1]]) poly(roof, [[x, yi, 0], [x, y, 0], [x, y, z], [x, yi, z]], [k, 0, 0])
    }
    // the stone steps down to the corner
    for (let i = 0, n = detail ? 5 : 1; i < n; i++) box(roof, b + (2.3 * i) / n, b + (2.3 * (i + 1)) / n, y0, YS, 0, P - ((P - 0.35) * (i + 1)) / (n + 1), 'wnb')
    if (detail) {
      // railings along the edge, open at the steps, and down both sides of them
      let x = a
      for (const [s0, s1] of [...STEPS, [b, b]] as XY[]) {
        const m = Math.max(1, Math.round((s0 - x) / 4.5)), ps = Array.from({ length: m + 1 }, (_: unknown, i: number) => x - a + 0.05 + ((s0 - x - 0.1) * i) / m)
        if (s0 - x > 1) rail(f, x - a, s0 - a, P, 0, ps)
        x = s1
        if (s1 > s0) for (const e of [s0 + 0.1, s1 - 0.1]) {
          const G = face([e, 0], [e, -1]), { out, g0 } = stp(s0), q0 = -y0, q1 = -(y0 - out)
          const d = 0.035
          bar(roof, G, [q0, P + 1.0], [q1, g0 + 1.15], 0.08, d - 0.07, d); bar(roof, face([e, 0], [e, 1]), [-q0, P + 1.0], [-q1, g0 + 1.15], 0.08, -0.07 + d, d)
          for (const [q, v, m] of [[-q1, g0 + 1.15, -1], [-q0, P + 1.0, 1]]) poly(roof, [[e - 0.035, q, v - 0.05], [e + 0.035, q, v - 0.05], [e + 0.035, q, v + 0.05], [e - 0.035, q, v + 0.05]], [0, m, 0])
          box(roof, e - 0.035, e + 0.035, -q1 + 0.03, -q1 + 0.1, 0, g0 + 1.15, 'tb')
        }
      }
    }
  }

  const M = (part: Part, material: MaterialSpec) => ({ part, material })
  return [M(brick, finish('brick', 0x9a6550)), M(render, finish('render', 0x9c927f)), M(green, finish('steel-green', 0x7f9b85)), M(win, PALETTE.window), M(roof, finish('roof-felt', 0x868c8f)), M(dark, finish('dark-steel', 0x5b534f))]
}

if (import.meta.main) await save('bremen-speicher-xi', build)
