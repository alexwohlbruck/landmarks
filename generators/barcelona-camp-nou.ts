/**
 * Spotify Camp Nou, Barcelona, as rebuilt in 2023-2026 — original
 * procedural geometry, CC0-1.0. bun generators/barcelona-camp-nou.ts
 *
 * Uses the kit exported by generators/barcelona-arc-de-triomf.ts. Writes the
 * low model and the detail model (from zoom 16), both from build(detail).
 *
 * Modelled as it stood in 2026: two tiers of seats in use, a bare concrete
 * third tier over a glazed gallery, the outside three broad concourse decks
 * cantilevered on raking steel from tall concrete columns. The new roof was
 * not yet built and is not modelled; nor are cranes, scaffolds, nets and
 * hoardings.
 *
 * Frame: built turned to the pitch, BEARING 68.4: +-x is the pitch's long
 * axis (north-north-west / south-south-east), +-y its short axis (+y the
 * lateral, -y the main stand). z up, metres. Origin = the centroid of the OSM
 * stadium outline way/34607291, the centre spot; y = 0 is the pitch.
 * `elevation` 0: the map's terrain already holds the bowl.
 *
 * Evidence
 * - ICGC orthophotos (Institut Cartografic i Geologic de Catalunya, WMS
 *   geoserveis.icgc.cat orto-territorial, CC BY 4.0): layer
 *   ortofoto_color_provisional, "ultim vol (2026)", and
 *   ortofoto_25cm_color_2025. The plan: superellipses fitted over the 2026
 *   one. As measured there: top deck edge +-144.5 x +-127.5, third tier's
 *   back +-134 x +-111, its front +-114 x +-92, second tier's back +-111 x
 *   +-88, its front +-83 x +-58.5. The outer rings are drawn 1-2% smaller to
 *   allow for the outward displacement of high edges in an orthophoto (an
 *   estimate): deck +-142.5 x +-125.5, third tier's back +-131 x +-109.3.
 *   Also from it: 54 bays of second-tier aisles 10.4 m apart, first-tier
 *   aisles at every other one, the vomitories, the long box on the main
 *   stand's second tier and the small one at the south-east, the bare third
 *   tier, the dark stair wells in the top deck.
 * - Seat pattern, same 2026 orthophoto: two gold roundels with three blue
 *   arcs (the Spotify mark), about 24 m across, in the second tier behind
 *   each goal; also there in the 2025 one. Traced in plan; they read upright
 *   from the pitch. No "MES QUE UN CLUB" is visible in either orthophoto (it
 *   was in the old lateral stand, last photographed here in 2018), so none is
 *   built. The seats turn from garnet below to blue above:
 *   the orthophoto's red-to-blue ratio falls steadily up the second tier (1.00
 *   to 0.93 in 2026; 1.16 to 1.08 in 2025), too faint to show where one colour
 *   ends, so the line at the walkway is a drawing. The photo is nearly grey
 *   (the seats are folded up and small against the concrete); the two hues are
 *   those of the seats in the 2018 photo, pulled to the palette's lightness.
 * - Photos (Wikimedia Commons):
 *   "Photograph of construction work at Camp Nou in December 2025.jpg"
 *   (JaflaumS05, CC0): the three decks, the columns, rakers and trusses;
 *   "Obres del Camp Nou - 20250718 193920.jpg" and "- 20250929 155936.jpg"
 *   (Pere Lopez Brosa, CC BY-SA 4.0): the same closer;
 *   "Camp Nou under renovation - Sept. 21, 2025.jpg" (SimpleObjects-9ei,
 *   CC BY-SA 4.0);
 *   "Camp Nou 2018 100.jpg" (Nicholas Gemini, CC BY-SA 4.0): the first and
 *   second tiers, kept in the rebuilding.
 *   The earlier version of this file cites "Camp nou 2026.png" (Elad
 *   Eisenhammer, CC BY 4.0, 16 September 2026); it is no longer on Commons
 *   and could not be looked at again.
 * - Heights. Decks: a camera fitted to the December 2025 photo (rings of
 *   known plan, 3 px rms of 3840) puts them 10.5 m apart; a second fit to the
 *   July 2025 photo, from the street on the terrain's 13.7 m, puts the lowest
 *   underside at about 30 m over the pitch: 29.2, 39.7 and 50. Tiers 1 and 2:
 *   a camera fitted to the pitch lines of the 2018 photo (4 px rms of 1600):
 *   first tier to 7.5, second 9 to about 26.6, its walkway at 17. Estimated:
 *   the third tier's front at 37.4 (from its depth and a 36 degree rake up to
 *   the rim), the gallery's two storeys, the main stand boxes' heights.
 * - Mapterhorn terrain: the pitch 10-12 m below its surroundings.
 * - OSM way/34607291, relation/5503051 and the old stands' parts
 *   relation/4094584, 4094585, 4094587, 4094588: the old stadium's outline
 *   (+-104 x +-81), smaller than the new one.
 * - Look-only: news pages of September and October 2026 saying that seats
 *   began to go into the third tier in mid-September 2026. Not followed: no
 *   licensed photo shows them.
 *
 * Simplified: three real rows to a step; 54 columns and 108 brackets a deck
 * (the photo's spacing, about 15 and 8 m, not a count); one plane of truss
 * between the rakers. Concrete and steel colours from the
 * daylight photos, seat colours as said above.
 *
 * Doubts: the third tier's east end was still open in the 2026 orthophoto and
 * is drawn complete; no licensed photo of the inside since the reopening
 * could be looked at, so the gallery's face is a plain guess at glazed bays;
 * the brown slatted cladding begun on one outside stair is left out.
 */
import { Part, writeGlb, type V3 } from './mesh'
import { finish, windowVariant, type Swatch } from './palette'
import { quadN, save } from './barcelona-arc-de-triomf'

type XY = [number, number]
type Ring = [a: number, b: number, n: number]

// --- plan: superellipses |x/a|^n + |y/b|^n = 1 about the centre spot ---
const T1_FRONT: Ring = [61.5, 42.5, 7], T1_BACK: Ring = [82.5, 58.2, 3]
const T2_FRONT: Ring = [82.8, 58.5, 3], T2_LOW: Ring = [96.2, 73.4, 2.7], T2_WALK: Ring = [97.6, 74.8, 2.7], T2_BACK: Ring = [111, 88, 2.7]
const GALLERY: Ring = [116.5, 94.8, 2.7], T3_FRONT: Ring = [113, 91, 2.7], T3_BACK: Ring = [131, 109.3, 2.6]
const WALL: Ring = [131.6, 112, 2.6], FRAME: Ring = [133.8, 115.5, 2.6] // the back wall and the column line
const DECKS: { r: Ring; z: number }[] = [ // each deck's edge and underside
  { r: [139.3, 122.3, 2.6], z: 29.2 },
  { r: [141, 124, 2.6], z: 39.7 },
  { r: [142.5, 125.5, 2.6], z: 50 },
]
const TOP = 51.2, THICK = 0.9, DROP = 8.5 // the rim; a deck's depth; how far a bracket's foot lies below its deck

// The stands are cut across by the normals of one middle ring, so aisles run
// straight down the rake. BAYS aisles, one of them on the halfway line.
const BASE: Ring = [97, 74, 2.7], BAYS = 54
const BASE_PTS = (() => {
  const [a, b, n] = BASE, K = 20000, pts: XY[] = [], cum = [0]
  for (let i = 0; i <= K; i++) {
    const t = Math.PI / 2 + (2 * Math.PI * i) / K, c = Math.cos(t), s = Math.sin(t)
    pts.push([a * Math.sign(c) * Math.abs(c) ** (2 / n), b * Math.sign(s) * Math.abs(s) ** (2 / n)])
    if (i) cum.push(cum[i - 1] + Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]))
  }
  return { pts, cum, L: cum[K] }
})()
const BAY = BASE_PTS.L / BAYS // about 10.4 m
const inside = (r: Ring, x: number, y: number) => Math.abs(x / r[0]) ** r[2] + Math.abs(y / r[1]) ** r[2] < 1
/** The middle ring's point and outward normal, s metres counter-clockwise from the halfway line's north end. */
const foot = (() => {
  const seen = new Map<number, { p: XY; n: XY }>()
  return (s0: number) => {
    const s = ((s0 % BASE_PTS.L) + BASE_PTS.L) % BASE_PTS.L, had = seen.get(s)
    if (had) return had
    let lo = 0, hi = BASE_PTS.cum.length - 1
    while (hi - lo > 1) { const m = (lo + hi) >> 1; if (BASE_PTS.cum[m] <= s) lo = m; else hi = m }
    const f = (s - BASE_PTS.cum[lo]) / (BASE_PTS.cum[hi] - BASE_PTS.cum[lo] || 1), A = BASE_PTS.pts[lo], B = BASE_PTS.pts[hi]
    const p: XY = [A[0] + (B[0] - A[0]) * f, A[1] + (B[1] - A[1]) * f]
    const [a, b, n] = BASE, g: XY = [(Math.sign(p[0]) * Math.abs(p[0] / a) ** (n - 1)) / a, (Math.sign(p[1]) * Math.abs(p[1] / b) ** (n - 1)) / b], l = Math.hypot(...g)
    const out = { p, n: [g[0] / l, g[1] / l] as XY }
    seen.set(s, out)
    return out
  }
})()
/** Where the normal at s meets a ring. */
const on = (() => {
  const seen = new Map<string, XY>()
  return (r: Ring, s: number): XY => {
    const k = r.join() + '/' + s, had = seen.get(k)
    if (had) return had
    const { p, n } = foot(s)
    let lo = -50, hi = 70
    for (let i = 0; i < 44; i++) { const m = (lo + hi) / 2; if (inside(r, p[0] + n[0] * m, p[1] + n[1] * m)) lo = m; else hi = m }
    const q: XY = [p[0] + n[0] * lo, p[1] + n[1] * lo]
    seen.set(k, q)
    return q
  }
})()
const mix = (a: XY, b: XY, t: number): XY => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]
const at = (p: XY, z: number): V3 => [p[0], p[1], z]
const out3 = (s: number, k = 1): V3 => { const n = foot(s).n; return [n[0] * k, n[1] * k, 0] }
const UP: V3 = [0, 0, 1], DOWN: V3 = [0, 0, -1]

// --- the seat roundels, traced from the 2026 orthophoto in metres about the
// disc's centre: u to the viewer's right, v away from the pitch ---
const DISC_R = 12
const DISCS = [{ x: -99.2, y: 1.4, side: -1 }, { x: 98.9, y: -1.6, side: 1 }]
const ARCS: { half: number; line: XY[] }[] = [
  { half: 1.2, line: [[-7.7, 3.9], [-3.8, 4.35], [-0.9, 4.35], [1.5, 4], [4.4, 3.5], [7, 2.7], [8.7, 1.5]] },
  { half: 0.95, line: [[-7.5, 0.4], [-3.8, 0.87], [-0.9, 0.87], [2, 0.6], [4.2, 0.1], [6.2, -0.7]] },
  { half: 0.8, line: [[-3.9, -2.8], [-0.9, -2.9], [1.5, -3.4], [3.9, -4.3]] },
]
type Seat = 'garnet' | 'blue' | 'gold'
function roundel(x: number, y: number): Seat | null {
  for (const d of DISCS) {
    const v = (x - d.x) * d.side, u = -(y - d.y) * d.side
    if (Math.hypot(u, v) > DISC_R) continue
    for (const { half, line } of ARCS)
      for (let i = 0; i + 1 < line.length; i++) {
        const [a, b] = [line[i], line[i + 1]], ex = b[0] - a[0], ey = b[1] - a[1]
        const t = Math.max(0, Math.min(1, ((u - a[0]) * ex + (v - a[1]) * ey) / (ex * ex + ey * ey)))
        if (Math.hypot(u - a[0] - ex * t, v - a[1] - ey * t) < half) return 'blue'
      }
    return 'gold'
  }
  return null
}

export function build(detail: boolean) {
  const garnet = new Part(), blue = new Part(), gold = new Part(), concrete = new Part(), steel = new Part(), glazing = new Part()
  const seat = { garnet, blue, gold }

  /** A quad between two stations, its normals turning with the ring (`k` 1 outward, -1 inward) or flat. */
  const pane = (p: Part, s0: number, s1: number, a: V3, b: V3, c: V3, d: V3, n: V3 | 1 | -1) => {
    const n0 = typeof n === 'number' ? out3(s0, n) : n, n1 = typeof n === 'number' ? out3(s1, n) : n
    p.tri(a, b, c, undefined, undefined, undefined, [n0, n1, n1])
    p.tri(a, c, d, undefined, undefined, undefined, [n0, n1, n0])
  }
  /** Stations round the ring: an aisle about each bay boundary, two chords of seats between. */
  const AISLE = 0.65
  type Col = { s0: number; s1: number; aisle: boolean; bay: number }
  const cols = (w: number, every = 1): Col[] => {
    const o: Col[] = []
    for (let i = 0; i < BAYS; i++) {
      const s = i * BAY
      if (!detail) { o.push({ s0: s, s1: s + BAY, aisle: false, bay: i }); continue }
      const here = w > 0 && i % every === 0, next = w > 0 && (i + 1) % every === 0
      if (here) o.push({ s0: s - w, s1: s + w, aisle: true, bay: i })
      o.push({ s0: here ? s + w : s, s1: s + BAY / 2, aisle: false, bay: i }, { s0: s + BAY / 2, s1: next ? s + BAY - w : s + BAY, aisle: false, bay: i })
    }
    return o
  }
  const EDGE = cols(0) // the plain rings: a station at each bay boundary, in the detail one between

  const wall = (p: Part, r: Ring, z0: number, z1: number, dir: 1 | -1, C: Col[] = EDGE) => {
    for (const { s0, s1 } of C) pane(p, s0, s1, at(on(r, s0), z0), at(on(r, s1), z0), at(on(r, s1), z1), at(on(r, s0), z1), dir)
  }
  const flat = (p: Part, r0: Ring, r1: Ring, z: number, up: boolean, C: Col[] = EDGE) => {
    for (const { s0, s1 } of C) pane(p, s0, s1, at(on(r0, s0), z), at(on(r0, s1), z), at(on(r1, s1), z), at(on(r1, s0), z), up ? UP : DOWN)
  }
  /** A kerb standing on a ring: both faces and the top, `w` thick outward. */
  const kerb = (p: Part, r: Ring, w: number, z0: number, z1: number, zBack = z0, C: Col[] = EDGE) => {
    const o: Ring = [r[0] + w, r[1] + w, r[2]]
    wall(p, r, z0, z1, -1, C); flat(p, r, o, z1, true, C); wall(p, o, zBack, z1, 1, C)
  }

  // --- the tiers ---
  /** Rows between two rings, `n` steps; colour by step, station and place; `tuck` runs the last tread on under what stands behind. */
  function tier(r0: Ring, r1: Ring, z0: number, z1: number, n: number, C: Col[], paint: (k: number) => Part, discs = false, tuck: Ring | null = null) {
    const P = (s: number, t: number) => mix(on(r0, s), on(r1, s), t), Z = (k: number) => z0 + ((z1 - z0) * k) / n
    if (!detail) {
      for (const { s0, s1 } of C) {
        const a = at(P(s0, 0), z0), b = at(P(s1, 0), z0), c = at(P(s1, 1), z1), d = at(P(s0, 1), z1)
        const run = Math.hypot(c[0] - b[0], c[1] - b[1]) || 1, nn = foot((s0 + s1) / 2).n, rise = (z1 - z0) / run, l = Math.hypot(1, rise)
        pane(paint(n), s0, s1, a, b, c, d, [(-nn[0] * rise) / l, (-nn[1] * rise) / l, 1 / l])
      }
      // the roundels lie on the rake as strips, a row of blocks each
      if (discs) for (const d of DISCS) {
        const sc = d.side < 0 ? BASE_PTS.L / 4 - 1.4 : (3 * BASE_PTS.L) / 4 + 1.6 * -1
        // the strips' ends: every 0.8 m, and at each bay's edge, where the rake bends
        const edges = Array.from({ length: 2 * BAYS + 1 }, (_, i) => i * BAY).filter((e) => Math.abs(e - sc) < 13)
        const S = [...Array.from({ length: 33 }, (_, i) => sc - 13 + (26 * i) / 32).filter((x) => edges.every((e) => Math.abs(x - e) > 0.4)), ...edges].sort((a, b) => a - b), M = S.length - 1
        const mid = (i: number) => (S[i] + S[i + 1]) / 2
        for (let k = 0; k < n; k++) {
          const s = (i: number) => S[i]
          // seen along the bay's chord, so the strips stay parallel to the rake below them
          const on3 = (x: number, t: number, off: number): V3 => {
            const i = Math.floor(x / BAY), f = x / BAY - i, A = P(i * BAY, t), B = P((i + 1) * BAY, t), q = mix(A, B, f)
            return at(q, z0 + (z1 - z0) * t + off)
          }
          let from = 0
          const kind = (i: number) => { const q = on3(mid(i), (k + 0.5) / n, 0); return roundel(q[0], q[1]) }
          for (let i = 1; i <= M; i++) {
            const cut = i === M || kind(i) !== kind(from) || edges.includes(S[i])
            if (!cut) continue
            const c = kind(from)
            if (c) pane(seat[c], s(from), s(i), on3(s(from), k / n, 0.52), on3(s(i), k / n, 0.52), on3(s(i), (k + 1) / n, 0.52), on3(s(from), (k + 1) / n, 0.52), UP)
            from = i
          }
        }
      }
      return
    }
    const ROWS = 3 // rows to a step: 15 to a block, 17 or 18 in reality
    const step = (p: Part, s0: number, s1: number, A0: XY, A1: XY, B0: XY, B1: XY, za: number, zb: number) => {
      pane(p, s0, s1, at(A0, za), at(A1, za), at(A1, zb), at(A0, zb), -1)
      pane(p, s0, s1, at(A0, zb), at(A1, zb), at(B1, zb), at(B0, zb), UP)
    }
    for (const c of C) {
      const { s0, s1, aisle } = c
      const q = BASE_PTS.L / 4, near = (s: number) => discs && [q, 3 * q].some((m) => Math.abs(s - m) < 1.5 * BAY - w0)
      const w0 = AISLE / 2
      if (near((s0 + s1) / 2)) {
        // round a roundel the real rows are built, each painted by the metre
        const R = n * ROWS, M = Math.max(1, Math.round((s1 - s0) / 0.75))
        for (let k = 0; k < R; k++) {
          const A0 = P(s0, k / R), A1 = P(s1, k / R), B0 = P(s0, (k + 1) / R), B1 = P(s1, (k + 1) / R), za = z0 + ((z1 - z0) * k) / R, zb = z0 + ((z1 - z0) * (k + 1)) / R
          const of = (i: number) => { const f = (i + 0.5) / M, m = mix(mix(A0, A1, f), mix(B0, B1, f), 0.5); return roundel(m[0], m[1]) }
          let from = 0
          for (let i = 1; i <= M; i++) {
            if (i < M && of(i) === of(from)) continue
            const kind = of(from), f0 = from / M, f1 = i / M
            step(kind ? seat[kind] : aisle ? concrete : paint(Math.floor(k / ROWS)), s0 + (s1 - s0) * f0, s0 + (s1 - s0) * f1, mix(A0, A1, f0), mix(A0, A1, f1), mix(B0, B1, f0), mix(B0, B1, f1), za, zb)
            from = i
          }
        }
        continue
      }
      for (let k = 0; k < n; k++) {
        const za = Z(k), zb = Z(k + 1), A0 = P(s0, k / n), A1 = P(s1, k / n), last = k === n - 1
        const B0 = last && tuck ? on(tuck, s0) : P(s0, (k + 1) / n), B1 = last && tuck ? on(tuck, s1) : P(s1, (k + 1) / n)
        step(aisle ? concrete : paint(k), s0, s1, A0, A1, B0, B1, za, zb)
        // the coarse steps' cheeks beside the fine rows of a roundel
        for (const [s, A, B, e] of [[s0, A0, B0, -1], [s1, A1, B1, 1]] as [number, XY, XY, number][]) if (near(s + e * 0.1)) {
          const v = foot(s).n
          quadN(aisle ? concrete : paint(k), at(A, za), at(B, za), at(B, zb), at(A, zb), [-v[1] * e, v[0] * e, 0])
        }
      }
    }
  }
  /** A block standing in the rake: a vomitory's three walls and lintel with its dark mouth, or a plain platform. */
  function mouth(r0: Ring, r1: Ring, z0: number, z1: number, n: number, k: number, s: number, w: number, h: number, deep: number, dark = true) {
    const N = foot(s).n, T: XY = [-N[1], N[0]], c = mix(on(r0, s), on(r1, s), k / n), z = z0 + ((z1 - z0) * k) / n - 0.05
    const q = (u: number, d: number, zz: number): V3 => [c[0] + T[0] * u + N[0] * d, c[1] + T[1] * u + N[1] * d, zz]
    const f = -0.5, x = w / 2, IN: V3 = [-N[0], -N[1], 0]
    quadN(concrete, q(-x, f, z - 1.6), q(x, f, z - 1.6), q(x, f, z + h), q(-x, f, z + h), IN)
    quadN(concrete, q(-x, f, z + h), q(x, f, z + h), q(x, deep, z + h), q(-x, deep, z + h), UP)
    for (const e of [-1, 1]) quadN(concrete, q(e * x, f, z - 1.6), q(e * x, deep, z - 1.6), q(e * x, deep, z + h), q(e * x, f, z + h), [T[0] * e, T[1] * e, 0])
    if (dark) quadN(steel, q(-x + 0.4, f - 0.07, z + 0.05), q(x - 0.4, f - 0.07, z + 0.05), q(x - 0.4, f - 0.07, z + h - 0.35), q(-x + 0.4, f - 0.07, z + h - 0.35), IN)
  }

  // tiers 1 and 3 need no station inside a bay on their straight stretches
  const thin = (C: Col[]) => C.reduce((o: Col[], c: Col) => {
    const p = o[o.length - 1], u = foot(c.s0).n
    if (detail && p && !p.aisle && !c.aisle && p.s1 === c.s0 && p.bay === c.bay && Math.max(Math.abs(u[0]), Math.abs(u[1])) > 0.97) p.s1 = c.s1
    else o.push({ ...c })
    return o
  }, [])
  const T1 = thin(cols(1.3, 2)), T2 = cols(AISLE)
  // tier 1: the pitch-side wall, garnet rows
  wall(concrete, T1_FRONT, 0, 1.6, -1, T1)
  tier(T1_FRONT, T1_BACK, 1.6, 7.5, 5, T1, () => garnet, false, [83.4, 59.1, 3])
  if (!detail) flat(concrete, T1_BACK, T2_FRONT, 7.5, true)
  // tier 2: a fascia, garnet rows that turn blue on the way up, a walkway half way
  const Z2 = 9, ZW = 17, ZU = 17.5, ZB = 26.6
  if (detail) kerb(concrete, T2_FRONT, 0.35, 6.4, 9.9, 8.6, T2)
  else wall(concrete, T2_FRONT, 7.5, Z2, -1)
  const T2_SEATS: Ring = detail ? [83, 58.7, 3] : T2_FRONT
  tier(T2_SEATS, T2_LOW, Z2, ZW, 5, T2, () => garnet, true)
  flat(concrete, T2_LOW, T2_WALK, ZW, true, T2)
  if (!detail) wall(concrete, T2_WALK, ZW, ZU, -1)
  tier(T2_WALK, T2_BACK, detail ? ZW : ZU, ZB, 5, T2, () => blue, true)
  // the gallery between tiers 2 and 3: a floor, two glazed storeys, the third tier's soffit
  const Z3 = 37.4, FL = 31.4
  flat(concrete, T2_BACK, GALLERY, ZB, true, T2)
  wall(concrete, GALLERY, ZB, Z3 - 1.2, -1, T2)
  for (const [z0, z1] of [[ZB + 0.7, FL - 0.5], [FL + 0.7, Z3 - 1.8]]) {
    const g: Ring = [GALLERY[0] - 0.1, GALLERY[1] - 0.1, GALLERY[2]]
    if (!detail) { wall(glazing, g, z0, z1, -1); continue }
    for (let i = 0; i < BAYS; i++) for (const [e0, e1] of [[1, BAY / 2 - 0.35], [BAY / 2 + 0.35, BAY - 1]]) {
      const s0 = i * BAY + e0, s1 = i * BAY + e1, a = i * BAY + (e0 < 2 ? AISLE : BAY / 2), b = i * BAY + (e0 < 2 ? BAY / 2 : BAY - AISLE)
      const p = (s: number) => mix(on(g, a), on(g, b), (s - a) / (b - a)) // on the wall's own chord
      pane(glazing, s0, s1, at(p(s0), z0), at(p(s1), z0), at(p(s1), z1), at(p(s0), z1), -1)
    }
  }
  if (detail) { // the upper gallery's balcony, one chord to a bay, its back edge inside the wall
    const B = Array.from({ length: BAYS }, (_, i): Col => ({ s0: i * BAY, s1: (i + 1) * BAY, aisle: false, bay: i }))
    const b: Ring = [GALLERY[0] - 2.2, GALLERY[1] - 2.2, GALLERY[2]], bi: Ring = [b[0] + 0.3, b[1] + 0.3, b[2]], w: Ring = [GALLERY[0] + 0.6, GALLERY[1] + 0.6, GALLERY[2]]
    flat(concrete, bi, w, FL, true, B); flat(concrete, b, w, FL - 0.4, false, B); wall(concrete, b, FL - 0.4, FL + 0.9, -1, B)
    flat(concrete, b, bi, FL + 0.9, true, B); wall(concrete, bi, FL, FL + 0.9, 1, B)
  }
  flat(concrete, T3_FRONT, GALLERY, Z3 - 1.2, false, T2)
  // tier 3: bare concrete steps
  if (detail) kerb(concrete, T3_FRONT, 0.35, Z3 - 1.2, Z3 + 0.9, Z3 - 0.4, T2)
  else wall(concrete, T3_FRONT, Z3 - 1.2, Z3, -1)
  const T3 = thin(EDGE)
  tier(detail ? [113.2, 91.2, 2.7] : T3_FRONT, T3_BACK, Z3, TOP, 7, T3, () => concrete, false, [WALL[0] + 0.3, WALL[1] + 0.3, WALL[2]])

  // --- the outside: a dark back wall, tall columns, three cantilevered decks on raking steel ---
  wall(steel, WALL, 0, DECKS[2].z, 1)
  const RIM: Ring = detail ? WALL : T3_BACK
  if (detail) kerb(concrete, WALL, 0.5, TOP - 0.3, TOP + 0.8)
  DECKS.forEach(({ r, z }, k) => {
    const top = k === 2 ? TOP : z + THICK
    flat(concrete, WALL, r, z, false); wall(concrete, r, z, top, 1); flat(concrete, k === 2 ? RIM : WALL, r, top, true)
  })
  /** A round-shaded bar of 3 or 4 sides between two points, open at the ends (they stand inside other parts). */
  const bar = (p: Part, a: V3, b: V3, w: number, sides = 4, cap = false) => {
    const d: V3 = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], L = Math.hypot(...d)
    let s: V3 = [d[1], -d[0], 0], l = Math.hypot(...s)
    if (l < 1e-3) { s = [1, 0, 0]; l = 1 }
    s = [s[0] / l, s[1] / l, 0]
    const q: V3 = [(d[1] * s[2] - d[2] * s[1]) / L, (d[2] * s[0] - d[0] * s[2]) / L, (d[0] * s[1] - d[1] * s[0]) / L]
    const R = w * (sides === 4 ? Math.SQRT1_2 : 0.66)
    const N = Array.from({ length: sides }, (_, i) => { const t = (2 * Math.PI * (i + 0.5)) / sides; return [0, 1, 2].map((m) => s[m] * Math.cos(t) + q[m] * Math.sin(t)) as V3 })
    const v = (o: V3, i: number): V3 => [0, 1, 2].map((m) => o[m] + N[i][m] * R) as V3
    for (let i = 0; i < sides; i++) {
      const j = (i + 1) % sides
      p.tri(v(a, i), v(a, j), v(b, j), undefined, undefined, undefined, [N[i], N[j], N[j]])
      p.tri(v(a, i), v(b, j), v(b, i), undefined, undefined, undefined, [N[i], N[j], N[i]])
    }
    if (cap) quadN(p, v(b, 0), v(b, 1), v(b, 2), v(b, 3), [d[0] / L, d[1] / L, d[2] / L]) // the free foot
  }
  const HALF = detail ? 2 : 1, NB = BAYS * HALF, S = (i: number) => (i * BAY) / HALF
  // the columns, one to a bay
  for (let i = 0; i < BAYS; i++) {
    const s = i * BAY, { n } = foot(s), T: XY = [-n[1], n[0]], c = on(FRAME, s)
    const post = (w: number, d0: number, d1: number, z0: number, z1: number) => {
      const v = (u: number, d: number, z: number): V3 => [c[0] + T[0] * u + n[0] * d, c[1] + T[1] * u + n[1] * d, z], x = w / 2
      quadN(concrete, v(-x, d1, z0), v(x, d1, z0), v(x, d1, z1), v(-x, d1, z1), [n[0], n[1], 0])
      for (const e of [-1, 1]) quadN(concrete, v(e * x, d0, z0), v(e * x, d1, z0), v(e * x, d1, z1), v(e * x, d0, z1), [T[0] * e, T[1] * e, 0])
    }
    const back = Math.hypot(c[0] - on(WALL, s)[0], c[1] - on(WALL, s)[1]) + 0.3
    if (!detail) { post(2.6, -back, 0.9, 0, DECKS[2].z); continue }
    post(3, -back, 1.1, 0, DECKS[0].z - DROP + 0.1)
    post(2, -back, 0.8, DECKS[0].z - DROP + 0.1, DECKS[2].z)
  }
  // the raking brackets and the truss that ties them, in the plane of the rakers
  DECKS.forEach(({ r, z }) => {
    const tip = (s: number): V3 => { const e = on(r, s), n = foot(s).n; return [e[0] - n[0] * 1.1, e[1] - n[1] * 1.1, z + 0.45] }
    const heel = (s: number): V3 => at(on(FRAME, s), z - DROP), way = (s: number, t: number): V3 => { const a = tip(s), b = heel(s); return [0, 1, 2].map((m) => a[m] + (b[m] - a[m]) * t) as V3 }
    for (let i = 0; i < NB; i++) {
      bar(steel, tip(S(i)), heel(S(i)), detail ? 0.7 : 0.9, 4, detail && i % 2 === 1)
      if (!detail) continue
      const a = way(S(i), 0.4), b = way(S(i + 1), 0.4), m = [0, 1, 2].map((q) => (a[q] + b[q]) / 2) as V3
      bar(steel, a, b, 0.5, 3)
      bar(steel, heel(S(i)), m, 0.4, 3); bar(steel, m, heel(S(i + 1)), 0.4, 3)
      if (z !== DECKS[0].z) bar(steel, heel(S(i)), heel(S(i + 1)), 0.6, 3)
    }
  })
  if (detail) {
    // the mezzanine under the first deck
    const z = DECKS[0].z - DROP - 0.4, r: Ring = [FRAME[0] + 1.4, FRAME[1] + 1.4, FRAME[2]]
    flat(concrete, WALL, r, z, false); wall(concrete, r, z, z + 0.8, 1); flat(concrete, WALL, r, z + 0.8, true)
  }
  // glazing on the back wall, between the columns: the arcade and the two concourses
  const g: Ring = [WALL[0] + 0.1, WALL[1] + 0.1, WALL[2]], levels = [[11.5, 19.2], [DECKS[0].z + 1.5, DECKS[0].z + 4.3], [DECKS[1].z + 1.5, DECKS[1].z + 4.3]]
  for (const [z0, z1] of levels) for (let i = 0; i < NB; i++) {
    const a = S(i), b = S(i + 1), e = detail ? 0.75 : 1.9, p = (s: number) => mix(on(g, a), on(g, b), (s - a) / (b - a))
    const s0 = a + (detail && i % 2 ? 0.35 : e + (detail ? 0.6 : 0)), s1 = b - (detail && !(i % 2) ? 0.35 : e + (detail ? 0.6 : 0))
    pane(glazing, s0, s1, at(p(s0), z0), at(p(s1), z0), at(p(s1), z1), at(p(s0), z1), 1)
  }

  if (detail) {
    // the dark stair wells in the top deck, behind the rim
    for (let i = 0; i < BAYS; i += 2) {
      const s = (i + 0.5) * BAY, v = foot(s).n, T: XY = [-v[1], v[0]], c = on(WALL, s)
      const q = (u: number, d: number): V3 => [c[0] + T[0] * u + v[0] * d, c[1] + T[1] * u + v[1] * d, TOP + 0.09]
      quadN(steel, q(-3.4, 1.1), q(3.4, 1.1), q(3.4, 3.7), q(-3.4, 3.7), UP)
    }
    // rails on the deck edges
    for (const { r, z } of DECKS) {
      const top = z === DECKS[2].z ? TOP : z + THICK, q: Ring = [r[0] - 0.35, r[1] - 0.35, r[2]]
      for (let i = 0; i < NB; i++) {
        bar(steel, at(on(q, S(i)), top + 1.15), at(on(q, S(i + 1)), top + 1.15), 0.18, 3)
        if (i % 2 === 0) bar(steel, at(on(q, S(i)), top - 0.1), at(on(q, S(i)), top + 1.15), 0.18, 3)
      }
    }
    // vomitories: at every aisle in tier 2's lower block, at every other bay in its upper block and in tier 3
    const south = (s: number, w: number) => Math.abs(s - BASE_PTS.L / 2) < w
    for (let i = 0; i < BAYS; i++) {
      const s = i * BAY
      mouth(T2_SEATS, T2_LOW, Z2, ZW, 5, 3, s, 2.1, 2.1, 2.6, true)
      if (i % 2 === 0 && !south(s + BAY * 0.4, 48)) mouth(T2_WALK, T2_BACK, ZW, ZB, 5, 0, s + BAY * 0.35, 2, 2.75, 2.8)
      if (i % 2 === 0) mouth([113.2, 91.2, 2.7], T3_BACK, Z3, TOP, 7, 3, s + BAY / 2, 2.6, 2.3, 3.2)
    }
    // white platforms on tier 2's front edge: behind both goals and at the north-west and north-east
    for (const s of [BASE_PTS.L / 4, (3 * BASE_PTS.L) / 4, 5.5 * BAY, -5.5 * BAY]) mouth(T2_SEATS, T2_LOW, Z2, ZW, 5, 0, s, 3.8, 1.2, 2.4, false)
    // the two boxes standing on tier 2's upper block: the main stand's long one, a smaller one at the south-east
    const box = (s0: number, s1: number, t0: number, t1: number, n: number, zr: number) => {
      const P = (s: number, t: number) => mix(on(T2_WALK, s), on(T2_BACK, s), t), step = (s1 - s0) / n, low = ZW + (ZB - ZW) * t0 - 1.5
      for (let i = 0; i < n; i++) {
        const a = s0 + i * step, b = a + step, za = low + 1.5, F = (s: number, t: number, d: number): XY => { const p = P(s, t), v = foot(s).n; return [p[0] - v[0] * d, p[1] - v[1] * d] }
        pane(concrete, a, b, at(F(a, t0, 0), low), at(F(b, t0, 0), low), at(F(b, t0, 0), zr), at(F(a, t0, 0), zr), -1)
        const A = F(a, t0, 0.1), B = F(b, t0, 0.1), m = 0.35 / step
        pane(glazing, a, b, at(mix(A, B, m), za + 1.7), at(mix(A, B, 1 - m), za + 1.7), at(mix(A, B, 1 - m), zr - 0.5), at(mix(A, B, m), zr - 0.5), -1)
        // the roof slab, a metre proud of the front
        const R = (s: number, t: number, d: number, z: number) => at(F(s, t, d), z)
        pane(concrete, a, b, R(a, t0, 1, zr + 0.5), R(b, t0, 1, zr + 0.5), R(b, t1, 0, zr + 0.5), R(a, t1, 0, zr + 0.5), UP)
        pane(concrete, a, b, R(a, t0, 1, zr), R(b, t0, 1, zr), R(b, t0, 0, zr), R(a, t0, 0, zr), DOWN)
        pane(concrete, a, b, R(a, t0, 1, zr), R(b, t0, 1, zr), R(b, t0, 1, zr + 0.5), R(a, t0, 1, zr + 0.5), -1)
        pane(concrete, a, b, R(a, t1, 0, zr - 2), R(b, t1, 0, zr - 2), R(b, t1, 0, zr + 0.5), R(a, t1, 0, zr + 0.5), 1)
      }
      for (const [s, e] of [[s0, -1], [s1, 1]]) {
        const v = foot(s).n, n3: V3 = [-v[1] * e, v[0] * e, 0], f = P(s, t0), fo: XY = [f[0] - v[0], f[1] - v[1]], bk = P(s, t1)
        quadN(concrete, at(f, low), at(bk, low), at(bk, zr), at(f, zr), n3)
        quadN(concrete, at(fo, zr), at(bk, zr), at(bk, zr + 0.5), at(fo, zr + 0.5), n3)
      }
    }
    box(BASE_PTS.L / 2 - 37, BASE_PTS.L / 2 + 37, 0.12, 0.93, 8, 26.4)
    const se = (3 * BASE_PTS.L) / 4 - 29
    box(se - 11, se + 11, 0.3, 0.95, 3, 27)
  }

  return [
    { part: garnet, material: finish('campnou-seats', 0xa45c66) },
    { part: blue, material: finish('campnou-seats-blue', 0x5c76a6) },
    { part: gold, material: finish('campnou-seats-gold', 0xe0b556) },
    { part: concrete, material: { ...finish('campnou-concrete', 0xe3e1db), floodlight: (_p: V3, n: V3) => (n[2] > 0.7 ? 0.2 : 0.7) } as Swatch },
    { part: steel, material: finish('campnou-steel', 0x4c5159) },
    { part: glazing, material: windowVariant(2, 0x6f8698) },
  ]
}

if (import.meta.main) {
  await save('barcelona-camp-nou', 'Spotify Camp Nou', [41.380885, 2.122814], 68.4, build(false), 6500)
  const parts = build(true), triangles = parts.reduce((t: number, x: { part: Part }) => t + x.part.triangles, 0)
  const glb = writeGlb('Spotify Camp Nou', parts, { frame: 'Y up, -Z north, +X east; metres; ground anchor', anchor: [41.380885, 2.122814], bearing: 68.4 })
  console.log(`detail: ${triangles} triangles, ${glb.length} bytes`)
  for (const { part, material } of parts) console.log(' ', material.name, part.triangles)
  if (triangles > 40_000 || glb.length > 1_460_000) throw new Error('detail budget exceeded')
  await Bun.write(new URL('../models/barcelona-camp-nou.detail.glb', import.meta.url).pathname, glb)
}
