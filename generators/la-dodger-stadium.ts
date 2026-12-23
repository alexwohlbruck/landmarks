/**
 * Dodger Stadium, Los Angeles (1962, Emil Praeger) — procedural, CC0-1.0.
 * bun generators/la-dodger-stadium.ts   writes the low and the detail GLB
 *
 * Map frame: x across the field, y from home plate out to centre field, z up,
 * metres. Placed at bearing 27°, home plate to centre field (the symmetry
 * axis of the LARIAC 2020 grandstand footprint and of OSM way/1353249584,
 * fitted by mirror distance). The anchor is the area centroid of OSM
 * way/1353249584 (leisure=stadium, the grandstand and both pavilions).
 * y = 0 is the playing field (152.8 m, USGS 3DEP), the lowest ground under
 * the footprint. The stadium is cut into Chavez Ravine: behind home plate
 * the ground stands 38 m above the field, level with the top deck's
 * concourse, along the sides 28 m, level with the reserve level's, and it
 * falls to 8-13 m at the ends and 1-4 m behind the pavilions. So the back of
 * the stands runs down to y = 0 inside the hill.
 *
 * What makes it Dodger Stadium: the horseshoe of overhanging decks, each
 * with its own seat colour (yellow field level, light orange loge, sea-green
 * reserve, sky-blue top deck behind home plate only); the thin folded
 * concrete canopy over the last rows, which steps down where the top deck
 * ends; the lift tower behind home plate with the Dodgers script; eight tall
 * light standards; the two outfield pavilions under zigzag roofs with the
 * gabled six-sided video boards over them; the centre-field building of
 * 2020 between them.
 *
 * Section and plan: measured. USGS 3DEP lidar CA_LosAngeles_1_B23 on a
 * 0.5 m grid (the LA County 2006 grid of the first version read the sides
 * 5-8 m too high), read along normals to the reserve level's front edge at
 * 21 stations on both halves, which mirror each other within 1 m. d is the
 * distance out from that edge, s the distance along it from the axis.
 *   field wall d -31..-22; dugout-club rows 0.3-0.9 m to d -21; field level
 *   0.9 to 3.7 m at d -6 and on under the loge; loge lip 7.0 m at d -5.6,
 *   9.0 m at d 0; reserve lip 17.6 m, rake 0.57; top deck (|s| < 59 m only)
 *   lip 29.7 m at d 10.6 to 36 m at d 20, concourse 38.1 m; reserve's back
 *   row on the sides 27.5-28.3 m at d 18, concourse 27.5 m; canopy 42.4 m
 *   (front) to 40.5 m behind home plate, 36.7 to 34.9 m on the sides, d 20.4
 *   to 30.5, with folds of 5.2 m; light standards 53.0-53.5 m; lift tower
 *   47.3 m; pavilions 2.4-7 m, roofs 12.7/11.7 m; boards' tops 27.8 m, their
 *   discs 33.6 m; centre-field building 8.8 and 12.3 m, its loudspeaker
 *   towers 24.5 m, flagpoles 31.9 m; foul poles at least 31.6 m.
 *
 * LIFTED FOR THE MAP'S GROUND: the terrain the map draws under the stands is
 * one straight slope from the field wall to the top of the hill (the bare
 * earth is interpolated there), 6-10.5 m high at the back of the field level
 * where the real rows are at 3.7 m. The field level's back is therefore
 * raised by up to 7.6 m, the loge's lip by up to 6.1 m and its back row by
 * up to 5.3 m, the press level's lettered band (foot at 14.1 m) by 1.3 m,
 * from |s| 0 to about 150 m, fading to nothing at the ends of the stand, just
 * enough to clear the drawn ground (table GF, GB, GL below). The
 * decks stay separate steps with their fascias; the opening between loge and
 * reserve is lower than it is. On the sides the reserve concourse stands at
 * 28.4 instead of 27.5 m for the same reason. Reserve, top deck, canopy and
 * everything in the outfield are at their true heights.
 *
 * Sources (Commons unless named; the year says what each part rests on):
 * - Plan and colours: USGS NAIP orthophoto; LARIAC 2020 footprint
 *   2014092851630000; OSM way/1353249584 and its building:parts (pavilions'
 *   seats, back blocks, 14 roof panels each).
 * - "Dodger Stadium and Chavez Ravine near view, Chicago Cubs at Los Angeles
 *   Dodgers, (April 12, 2025)", "... grandstand with focus on Dodgers
 *   Logo ...", "... grandstand with lights ...", "Dodgers Stadium grandstand
 *   ... - Copy", "... upper deck on first / third base side ..." (Spatms,
 *   CC BY-SA 4.0): decks, seat colours, tower and its script, the press
 *   level's sign, boards, centre-field building, light racks, dugout roofs.
 * - "Dodger Stadium - September 11, 2024" (Sammythecat7, CC0): the same at
 *   night; "Dodgerstadium2025nlds", "DodgerstadiumNLWC" (Spanneraol, CC
 *   BY-SA 4.0, October 2025): centre-field building from the plaza,
 *   left-field pavilion, board shapes; "Aerial view of Dodger Stadium, April
 *   2024" (Pi.1415926535, CC BY-SA 4.0).
 * - "Dodger Stadium ... LCCN2013632695" (Carol M. Highsmith, public domain,
 *   2012) and "Dodger Stadium and DTLA" (Cody Williams, CC BY-SA 4.0, 2016):
 *   ends of the stand and the blue end towers, outer wall, boards' backs.
 *   "Dodger Stadium (36133702030)" (redlegsfan21, CC BY-SA 2.0, 2017): seat
 *   colours empty. "Entrance, Dodger Stadium ... (14331403567 / 14516759572)"
 *   (Ken Lund, CC BY-SA 2.0, 2014): canopy columns and folds.
 *
 * Lettering (detail only): "Dodgers" with the ball on the lift tower, traced
 * from the April 2025 photo; "WELCOME TO DODGER STADIUM" on the press level's
 * band, same date; "DODGER STADIUM" on the first-base dugout's roof and the
 * script of "Los Angeles Dodgers" on the third-base one, same date (only the
 * word "Dodgers", in the tower's letterforms). No seats
 * spell anything in any photo. The 2016 photo has "LA" and the Dodgers
 * script on the boards' backs; no later photo shows the backs, so they are
 * plain. Advertising faces are blank.
 *
 * Estimated: the depth under each overhang, step counts (one step is about
 * three rows), post sections, rack depth, flagpole heights on the top-deck
 * building, openings in the outer wall and in the ends (from the 2012 and
 * 2016 photos), dugout height (raised over the drawn ground).
 * The centre-field building is charcoal; it is drawn in the walls' blue, as
 * the one dark material here is the one that is lit at night.
 * Left out: the plaza buildings of 2013-2020 outside the outline, the 76
 * and other advertising, netting, railings, flags, people.
 */
import { Part, cross, sub, writeGlb, type V3 } from './mesh'
import { PALETTE, finish, windowVariant } from './palette'
import { Pen, strokes, type Pt } from './lettering'

export const dot = (a: V3, b: V3) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2]
export const add = (a: V3, b: V3): V3 => [a[0] + b[0], a[1] + b[1], a[2] + b[2]]
export const mul = (a: V3, k: number): V3 => [a[0] * k, a[1] * k, a[2] * k]
export const unit = (a: V3): V3 => mul(a, 1 / (Math.hypot(...a) || 1))
export const mix = (a: number, b: number, t: number) => a + (b - a) * t
const UP: V3 = [0, 0, 1]

/** Linear interpolation in a table of [x, y], held constant past its ends. */
function tab(t: [number, number][], x: number) {
  if (x <= t[0][0]) return t[0][1]
  for (let i = 1; i < t.length; i++) if (x <= t[i][0]) return mix(t[i - 1][1], t[i][1], (x - t[i - 1][0]) / (t[i][0] - t[i - 1][0]))
  return t[t.length - 1][1]
}

/** A triangle wound to face `hint`; slivers are dropped. */
export function tri(p: Part, a: V3, b: V3, c: V3, hint: V3) {
  const n = cross(sub(b, a), sub(c, a))
  if (Math.hypot(...n) < 1e-7) return
  if (dot(n, hint) >= 0) p.tri(a, b, c)
  else p.tri(a, c, b)
}
export function quad(p: Part, a: V3, b: V3, c: V3, d: V3, hint: V3) {
  tri(p, a, b, c, hint)
  tri(p, a, c, d, hint)
}

/** An oriented box: centre, three unit axes, half extents; `skip` leaves out faces, e.g. '-2' for the underside. */
export function box(p: Part, c: V3, ax: [V3, V3, V3], h: [number, number, number], skip = '', face?: { key: string, part: Part }) {
  const P = (v: number[]) => add(add(add(c, mul(ax[0], v[0] * h[0])), mul(ax[1], v[1] * h[1])), mul(ax[2], v[2] * h[2]))
  for (let i = 0; i < 3; i++) for (const s of [1, -1]) {
    const key = `${s > 0 ? '+' : '-'}${i}`
    if (skip.includes(key)) continue
    const o = [0, 1, 2].filter(x => x !== i)
    const at = (a: number, b: number) => { const v = [0, 0, 0]; v[i] = s; v[o[0]] = a; v[o[1]] = b; return P(v) }
    quad(face?.key === key ? face.part : p, at(-1, -1), at(1, -1), at(1, 1), at(-1, 1), mul(ax[i], s))
  }
}
const AX: [V3, V3, V3] = [[1, 0, 0], [0, 1, 0], [0, 0, 1]]
/** An upright post between two heights. */
export function post(p: Part, x: number, y: number, z0: number, z1: number, r: number, side: V3 = [1, 0, 0], r2 = r, skip = '-2') {
  box(p, [x, y, (z0 + z1) / 2], [side, unit(cross(UP, side)), UP], [r, r2, (z1 - z0) / 2], skip)
}

type DZ = [number, number]
/** Ear clipping of a simple polygon (either winding); returns index triples. */
export function earclip(q: DZ[]): [number, number, number][] {
  const ix = q.map((_, i) => i).filter(i => { const j = (i + 1) % q.length; return Math.hypot(q[i][0] - q[j][0], q[i][1] - q[j][1]) > 1e-6 })
  const cr = (a: DZ, b: DZ, c: DZ) => (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0])
  let area = 0
  ix.forEach((i, k) => { const j = ix[(k + 1) % ix.length]; area += q[i][0] * q[j][1] - q[j][0] * q[i][1] })
  const sg = Math.sign(area), out: [number, number, number][] = []
  while (ix.length > 3) {
    let best = -1, bq = -1
    for (let k = 0; k < ix.length; k++) {
      const a = ix[(k + ix.length - 1) % ix.length], b = ix[k], c = ix[(k + 1) % ix.length]
      const w = sg * cr(q[a], q[b], q[c])
      if (w < 1e-9) { if (Math.abs(w) < 1e-9 && bq < 0) { best = k; bq = 0 } continue }
      if (ix.some(i => i !== a && i !== b && i !== c && sg * cr(q[a], q[b], q[i]) > -1e-9 && sg * cr(q[b], q[c], q[i]) > -1e-9 && sg * cr(q[c], q[a], q[i]) > -1e-9)) continue
      const quality = w / (Math.hypot(q[a][0] - q[c][0], q[a][1] - q[c][1]) ** 2 + 1e-6)
      if (quality > bq) { bq = quality; best = k }
    }
    if (best < 0) throw new Error('earclip: not a simple polygon')
    const a = ix[(best + ix.length - 1) % ix.length], b = ix[best], c = ix[(best + 1) % ix.length]
    if (bq > 0) out.push([a, b, c])
    ix.splice(best, 1)
  }
  out.push([ix[0], ix[1], ix[2]])
  return out
}

// ---------------------------------------------------------------------------
// The plan. BASE is the reserve level's front edge (lidar), every 9.17 m from
// the axis behind home plate to the end of the stand beside the pavilion; the
// west half is its mirror. Everything in the grandstand is placed by s, the
// distance along it (positive on the first-base side, +x), and d, the
// distance out along its normal.
const BASE: DZ[] = [[0, -83.1], [9.1, -82.4], [18, -80.1], [26.3, -76.3], [33.8, -71], [40.3, -64.5], [45.6, -57.1], [50.2, -49.1], [54.7, -41.2], [59.6, -33.4], [64.1, -25.4], [68.7, -17.5], [73.3, -9.6], [78.1, -1.8], [82.7, 6.2], [87.1, 14.2], [90.4, 22.8], [92, 31.8], [92.2, 40.9], [90.9, 50], [88.7, 58.9]]
const DS = 9.17, SE = DS * 20
const N0: DZ[] = BASE.map((p, i) => {
  if (i === 0) return [0, -1]
  if (i === BASE.length - 1) return [0.922, 0.387] // along the end wall
  const a = BASE[i - 1], b = BASE[i + 1], l = Math.hypot(b[0] - a[0], b[1] - a[1])
  return [(b[1] - a[1]) / l, -(b[0] - a[0]) / l]
})
/** Outward normal at s, from normals smoothed along the curve. */
const NS: DZ[] = N0.map((n, i) => {
  if (i === 0 || i === N0.length - 1) return n
  const v: DZ = [N0[i - 1][0] + 2 * n[0] + N0[i + 1][0], N0[i - 1][1] + 2 * n[1] + N0[i + 1][1]], l = Math.hypot(...v)
  return [v[0] / l, v[1] / l]
})
function plan(s: number): { p: DZ, n: DZ } {
  const sg = s < 0 ? -1 : 1, a = Math.min(Math.abs(s), SE) / DS, i = Math.min(19, Math.floor(a)), t = a - i
  const g = (k: number): DZ => k < 0 ? [-BASE[-k][0], BASE[-k][1]] : k > 20 ? [2 * BASE[20][0] - BASE[19][0], 2 * BASE[20][1] - BASE[19][1]] : BASE[k]
  const cr = (j: 0 | 1) => {
    const [p0, p1, p2, p3] = [g(i - 1)[j], g(i)[j], g(i + 1)[j], g(i + 2)[j]]
    return 0.5 * (2 * p1 + (p2 - p0) * t + (2 * p0 - 5 * p1 + 4 * p2 - p3) * t * t + (3 * p1 - p0 - 3 * p2 + p3) * t ** 3)
  }
  const n: DZ = [mix(NS[i][0], NS[i + 1][0], t), mix(NS[i][1], NS[i + 1][1], t)], l = Math.hypot(...n)
  return { p: [sg * cr(0), cr(1)], n: [(sg * n[0]) / l, n[1] / l] }
}
const at = (s: number, d: number, z: number): V3 => { const { p, n } = plan(s); return [p[0] + n[0] * d, p[1] + n[1] * d, z] }
const outw = (s: number): V3 => { const { n } = plan(s); return [n[0], n[1], 0] }

// Tables along |s| (metres). W: the field wall. GF, GB, GL: the least heights
// that clear the drawn terrain at the field level's front and back and at the
// loge's back row (see LIFTED in the header).
const W: DZ[] = [[0, -31], [128, -29.5], [133, -27.5], [138, -26.3], [147, -24.2], [156, -22.2], [SE, -22]]
const GF: DZ[] = [[0, 1.8], [46, 1.5], [64, 1.6], [83, 3.1], [110, 3.5], [119, 4], [128, 3.4], [138, 2.5], [147, 1.7], [156, 1.2], [165, 0.9]]
const GB: DZ[] = [[0, 10], [28, 10], [64, 10], [83, 10.4], [92, 10.8], [119, 11.2], [128, 10.3], [133, 9.4], [138, 8], [147, 6.3], [156, 5], [165, 3.8]]
const GL: DZ[] = [[0, 13.7], [64, 13.7], [83, 13.8], [110, 14.1], [119, 14.3], [128, 13.4], [138, 10.2], [147, 9.4], [152, 9], [SE, 9]]
/** Foot of the press level's band. */
const band = (s: number) => tab([[125, 15.4], [142, 14.1]], Math.abs(s))
/** Where the top deck and the high canopy end (lidar: between 55 and 64 m). */
const ST = 59.2

type Mat = 'field' | 'loge' | 'res' | 'top' | 'sky' | 'conc' | 'navy'
type P = Record<Mat, Part>
type Pn = { d: number, z: number, m: Mat, tier?: Mat }

/** Cross-section at s as a closed polygon, from the foot of the field wall over the decks to the foot of the back; `m` paints the edge that leaves the point. */
function section(s0: number, home: boolean, detail: boolean): Pn[] {
  const s = Math.abs(s0), q: Pn[] = []
  const go = (d: number, z: number, m: Mat, tier?: Mat) => q.push({ d, z, m, tier })
  /** Rows from (d0, z0) to (d1, z1): n steps, each tread at the rake's height at its back; one slope in the low model. */
  const rake = (d0: number, z0: number, d1: number, z1: number, n: number, m: Mat) => {
    if (!detail) { go(d0, z0, m, m); return }
    for (let i = 0; i < n; i++) {
      const z = mix(z0, z1, (i + 1) / n)
      if (i) go(mix(d0, d1, i / n), mix(z0, z1, i / n), m, m)
      go(mix(d0, d1, i / n), z, m, m)
    }
  }
  const w = tab(W, s), f = Math.max(-20.6, w + 0.9), lo = detail ? 0.15 : 0.5, gf = Math.max(1.1, tab(GF, s) + lo), gb = tab(GB, s) + lo
  const lb = tab(GL, s) + (detail ? 0 : 0.25), ll = Math.min(Math.max(7, gb + 1.9), lb - 0.9)
  // field wall and the light-blue dugout-club rows
  go(w, 0, 'sky'); go(w, 1.35, 'sky')
  if (detail) {
    go(w + 0.3, 1.35, 'sky')
    const c0 = 0.95, c1 = Math.max(1.3, gf - 0.55), a = Math.min(w + 0.31, f - 0.3), b = f - 0.28
    go(w + 0.3, c0, 'sky', 'sky'); rake(a, c0, b, c1, 2, 'sky'); go(b, c1, 'sky')
    go(f - 0.28, gf + 0.75, 'sky'); go(f, gf + 0.75, 'sky')
  } else go(f, gf, 'field')
  // field level, running back under the loge
  const LF = -5.7
  rake(f, gf, -5.2, gb, 6, 'field'); go(-5.2, gb, 'conc')
  const bk = -3.9 // the walkway rises with the ground behind the last row
  go(bk, gb + 1.15, 'navy'); go(bk, ll - 0.75, 'conc')
  // loge: lip with its ribbon board, rows, walkway under the reserve level
  go(LF, ll - 0.75, 'navy'); go(LF, ll + (detail ? 0.55 : 0.05), detail ? 'navy' : 'loge')
  if (detail) { go(LF + 0.3, ll + 0.55, 'navy'); go(LF + 0.3, ll, 'loge') }
  rake(detail ? LF + 0.3 : LF, ll, 0.6, lb, 3, 'loge'); go(0.6, lb, 'conc')
  const rb = band(s)
  go(1.9, lb + 0.95, 'navy')
  if (detail) {
    // press and club level: the lettered band, a sill, the glass
    go(1.9, rb, 'conc'); go(0.1, rb, 'navy'); go(0.1, rb + 1.1, 'conc'); go(1.1, rb + 1.1, 'navy'); go(1.1, 17.15, 'conc')
  } else { go(1.9, rb, 'conc'); go(0.1, rb, 'navy'); go(0.1, 17.15, 'conc') }
  // reserve level
  go(0.1, 17.15, 'conc'); go(0.1, detail ? 18.35 : 17.6, 'conc')
  if (detail) { go(0.4, 18.35, 'conc'); go(0.4, 17.6, 'res') }
  if (home) {
    rake(detail ? 0.4 : 0.1, 17.6, 13.6, 25, 7, 'res')
    if (detail) { go(13.6, 25, 'res'); go(13.6, 25.95, 'res'); go(13.85, 25.95, 'res') }
    go(detail ? 13.85 : 13.6, 25.02, 'conc'); go(17.4, 25.04, 'navy'); go(17.4, 28.5, 'conc')
    // top deck
    go(10.4, 28.5, 'conc'); go(10.4, detail ? 30.4 : 29.7, detail ? 'conc' : 'top')
    if (detail) { go(10.7, 30.4, 'conc'); go(10.7, 29.7, 'top') }
    rake(detail ? 10.7 : 10.4, 29.7, 20, 36, 6, 'top')
    go(20, 36, detail ? 'top' : 'conc')
    if (detail) { go(20, 39, 'top'); go(20.25, 39, 'top'); go(20.25, 38.1, 'conc') } else go(20, 38.1, 'conc')
    go(36.5, 38.1, 'conc')
    if (detail) { go(36.5, 39.1, 'conc'); go(36.8, 39.1, 'conc') }
    go(detail ? 36.8 : 36.5, 0, 'conc')
  } else {
    const zf = tab([[128, 28.4], [138, 27.5]], s), dO = tab([[112, 32], [132, 36.3]], s)
    rake(detail ? 0.4 : 0.1, 17.6, 18, 27.5, 8, 'res'); go(18, 27.5, 'res')
    if (detail) { go(18, zf + 0.95, 'res'); go(18.25, zf + 0.95, 'res'); go(18.25, zf, 'conc') } else go(18, zf, 'conc')
    go(dO, zf, 'conc'); go(dO, zf + 1, 'conc'); go(dO + 0.3, zf + 1, 'sky')
    go(dO + 0.3, 0, 'conc')
  }
  return q
}

/**
 * Extrude a cross-section along stations and close both ends. With `split`,
 * the tier edges of segment k are cut at that station and the part beyond it
 * is an aisle; the cut lies on the segment's chord, so the undivided edges
 * beside it still meet it.
 */
function extrude(p: P, ss: number[], sec: (s: number) => Pn[], place = at, out = outw, smooth = true, split?: (k: number) => number | undefined, aisle: (q: Pn, k: number) => boolean = () => true) {
  const R = ss.map(sec), V = R.map((r, k) => r.map(q => place(ss[k], q.d, q.z))), n = R[0].length
  for (const r of R) if (r.length !== n) throw new Error('section size changes')
  for (let k = 0; k < ss.length - 1; k++) {
    const cut = split?.(k)
    for (let i = 0; i < n; i++) {
      const j = (i + 1) % n
      if (R[k][i].z === 0 && R[k][j].z === 0) continue // the underside, on the ground
      const dd = R[k][j].d - R[k][i].d, dz = R[k][j].z - R[k][i].z
      const ee = R[k + 1][j].d - R[k + 1][i].d, ez = R[k + 1][j].z - R[k + 1][i].z
      if (Math.abs(dd) + Math.abs(dz) + Math.abs(ee) + Math.abs(ez) < 1e-6) continue
      const A = V[k][i], B = V[k + 1][i], C = V[k + 1][j], D = V[k][j], q = R[k][i]
      if (!smooth) { quad(p[q.m], A, B, C, D, add(mul(out((ss[k] + ss[k + 1]) / 2), -(dz + ez)), [0, 0, dd + ee])); continue }
      // normals follow the curve, so neighbouring segments share their corners
      const na = unit(add(mul(out(ss[k]), -dz), [0, 0, dd])), nb = unit(add(mul(out(ss[k + 1]), -ez), [0, 0, ee]))
      const put = (part: Part, a: V3, b: V3, c: V3, d: V3, x: V3, y: V3) => {
        const t = (e: V3, f: V3, g: V3, u: V3, v: V3, w: V3) => { if (Math.hypot(...cross(sub(f, e), sub(g, e))) > 1e-7) part.tri(e, f, g, undefined, undefined, undefined, [u, v, w]) }
        t(a, b, c, x, y, y); t(a, c, d, x, y, x)
      }
      if (cut === undefined || !q.tier || !aisle(q, k)) { put(p[q.m], A, B, C, D, na, nb); continue }
      const f = (cut - ss[k]) / (ss[k + 1] - ss[k]), m = (a: V3, b: V3) => add(mul(a, 1 - f), mul(b, f)), nm = unit(m(na, nb)), E = m(A, B), F = m(D, C)
      put(p[q.m], A, E, F, D, na, nm); put(p.conc, E, B, C, F, nm, nb)
    }
  }
  for (const [k, l] of [[0, 1], [ss.length - 1, ss.length - 2]]) {
    const hint = sub(V[k][0], V[l][0])
    for (const [a, b, c] of earclip(R[k].map(q => [q.d, q.z] as DZ))) tri(p.conc, V[k][a], V[k][b], V[k][c], hint)
  }
}

// ---------------------------------------------------------------------------

/** Aisle positions along s: 29 sections of the field level per half. */
const AIS = 29, AP = SE / AIS

function grandstand(p: P, detail: boolean) {
  const run = (a: number, b: number, home: boolean) => {
    const ss = [a], cuts: (number | undefined)[] = [], nr: number[] = []
    if (detail) {
      // a station at the far edge of every aisle, 1.1 m wide
      for (let i = Math.ceil((a + 1.5) / AP); i * AP < b - 1.5; i++) { nr[ss.length - 1] = i; cuts[ss.length - 1] = i * AP - 0.55; ss.push(i * AP + 0.55) }
      ss.push(b)
    } else { const n = home ? 14 : 10; for (let i = 1; i <= n; i++) ss.push(mix(a, b, i / n)) }
    // on the sides the reserve level has half as many aisles as the field level
    extrude(p, ss, s => section(s, home, detail), at, outw, true, k => cuts[k], (q, k) => home || q.tier !== 'res' || nr[k] % 2 === 0)
  }
  run(-ST, ST, true); run(ST, SE, false); run(-SE, -ST, false)
}

/** The folded canopy: front edge straight, ridges and valleys across it every 2.6 m, on a row of columns. */
function canopy(p: P, a: number, b: number, zf: number, floor: (s: number) => number, detail: boolean) {
  const len = Math.abs(b - a) * (zf > 40 ? 1.35 : 1.12), n = detail ? 2 * Math.round(len / 5.2) : Math.max(4, Math.round(len / 13))
  const ss = Array.from({ length: n + 1 }, (_, i) => mix(a, b, i / n))
  const sec = (s: number): Pn[] => {
    const i = Math.round(((s - a) / (b - a)) * n), f = detail ? (i % 2 ? -0.32 : 0.32) : 0
    const q: DZ[] = detail
      ? [[20.4, zf - 0.45], [20.4, zf], [24.2, zf - 1.05 + f], [30.5, zf - 1.8 + f * 0.6], [30.5, zf - 2.3 + f * 1.4], [24.2, zf - 1.75 + f * 1.4]]
      : [[20.4, zf - 0.6], [20.4, zf], [30.5, zf - 1.8], [30.5, zf - 2.5]]
    return q.map(([d, z]) => ({ d, z, m: 'conc' }))
  }
  extrude(p, ss, sec, at, outw, !detail)
  for (let i = 1; i < n; i += detail ? 2 : 3) {
    const o = outw(ss[i]), c = at(ss[i], 25, 0), side = unit(cross(UP, o))
    post(p.conc, c[0], c[1], floor(ss[i]) - 0.2, zf - (detail ? 2.2 : 1.6), 0.3, side, 0.55, '')
  }
}

/** A light standard: posts, a rack of rails and three rows of lamps facing `f`. */
function standard(p: P, c: DZ, dir: DZ, len: number, top: number, zb: number, posts: number, detail: boolean) {
  const sgn = -Math.sign(-dir[1] * (c[0]) + dir[0] * (c[1] + 5)) // which normal looks at the infield
  const u: V3 = [dir[0], dir[1], 0], f: V3 = [-dir[1] * sgn, dir[0] * sgn, 0]
  const P0 = (t: number, w: number, z: number): V3 => [c[0] + u[0] * t + f[0] * w, c[1] + u[1] * t + f[1] * w, z]
  const zl = top - 4.5
  for (let i = 0; i < posts; i++) {
    const t = ((i + 0.5) / posts - 0.5) * len, q = P0(t, -0.35, 0)
    post(p.conc, q[0], q[1], zb, detail ? top - 0.3 : top - 2, detail ? 0.28 : 0.4, u)
  }
  if (!detail) { box(p.conc, P0(0, 0, top - 2.25), [u, f, UP], [len / 2, 0.5, 2.25], '', { key: '+1', part: p.navy }); return }
  for (const z of [zl, zl + 1.55, zl + 3.1, top - 0.15]) box(p.conc, P0(0, 0, z), [u, f, UP], [len / 2, 0.42, 0.14])
  const n = Math.round(len / 2.6)
  for (let r = 0; r < 3; r++) for (let i = 0; i < n; i++) {
    const t = ((i + 0.5) / n - 0.5) * (len - 0.4)
    box(p.conc, P0(t, 0.45, zl + 0.8 + r * 1.53), [u, f, UP], [0.62, 0.4, 0.5], '', { key: '+1', part: p.navy })
  }
}

/** Letters of the band and the dugout roofs: a plain geometric sans, cap height 1. Returns the pen and the advance. */
function glyph(c: string): { pen: Pen, w: number } {
  const p = new Pen(), T = Math.PI
  const line = (...q: Pt[]) => { p.moveTo(q[0]); q.slice(1).forEach(r => p.lineTo(r)) }
  switch (c) {
    case 'W': line([0, 1], [0.25, 0], [0.5, 0.9], [0.75, 0], [1, 1]); return { pen: p, w: 1 }
    case 'E': line([0.55, 1], [0, 1], [0, 0], [0.55, 0]); line([0, 0.5], [0.48, 0.5]); return { pen: p, w: 0.55 }
    case 'L': line([0, 1], [0, 0], [0.5, 0]); return { pen: p, w: 0.5 }
    case 'C': p.moveTo([0.85, 0.82]).arc([0.5, 0.5], 1.5 * T, 10); return { pen: p, w: 0.85 }
    case 'O': p.circle([0.5, 0.5], 0.5, 0.5, 12); return { pen: p, w: 1 }
    case 'M': line([0, 0], [0.08, 1], [0.45, 0.2], [0.82, 1], [0.9, 0]); return { pen: p, w: 0.9 }
    case 'T': line([0, 1], [0.7, 1]); line([0.35, 1], [0.35, 0]); return { pen: p, w: 0.7 }
    case 'D': p.moveTo([0, 0]).lineTo([0, 1]).lineTo([0.3, 1]).arc([0.3, 0.5], -T, 8).lineTo([0, 0]); return { pen: p, w: 0.8 }
    case 'G': p.moveTo([0.85, 0.82]).arc([0.5, 0.5], 1.6 * T, 10).lineTo([0.95, 0.45]).lineTo([0.55, 0.45]); return { pen: p, w: 0.97 }
    case 'R': p.moveTo([0, 0]).lineTo([0, 1]).lineTo([0.3, 1]).arc([0.3, 0.74], -T, 6).lineTo([0, 0.48]); line([0.25, 0.48], [0.58, 0]); return { pen: p, w: 0.58 }
    case 'S': p.moveTo([0.55, 0.85]).cubicTo([0.3, 1.12], [-0.05, 0.95], [0.05, 0.7], 5).cubicTo([0.15, 0.48], [0.6, 0.55], [0.58, 0.25], 5).cubicTo([0.55, -0.08], [0.15, -0.08], [0, 0.15], 5); return { pen: p, w: 0.6 }
    case 'A': line([0, 0], [0.4, 1], [0.8, 0]); line([0.15, 0.34], [0.65, 0.34]); return { pen: p, w: 0.8 }
    case 'I': line([0, 0], [0, 1]); return { pen: p, w: 0 }
    case 'U': p.moveTo([0, 1]).lineTo([0, 0.32]).arc([0.33, 0.33], T, 7).lineTo([0.66, 1]); return { pen: p, w: 0.66 }
    default: return { pen: p, w: 0.45 }
  }
}
export function word(t: string, gap: number) {
  const p = new Pen()
  let u = 0
  for (const c of t) { const g = glyph(c); p.add(g.pen, u); u += g.w + gap }
  return { pen: p, w: u - gap }
}

/**
 * The Dodgers script and ball, traced from the April 2025 photo of the lift
 * tower, squared up from its slant. Photo pixels (a 2.6× crop) in, metres
 * out: 155 px to the metre, the origin at the middle of the word.
 */
const LK = 1 / 155
const L = (x: number, y: number): Pt => [(x - 0.07 * y - 400) * LK, -(y - 0.1 * x - 540) * LK]
function script(): { thick: Pen, thin: Pen, ball: Pen } {
  const thick = new Pen(), thin = new Pen(), ball = new Pen()
  // D: stem with its foot loop, then the bowl and the top swash
  thick.moveTo(L(168, 545)).quadTo(L(150, 640), L(112, 715), 4)
  thin.moveTo(L(112, 715)).cubicTo(L(75, 735), L(85, 770), L(118, 745), 4).lineTo(L(130, 712))
  thick.moveTo(L(130, 712)).cubicTo(L(215, 712), L(255, 640), L(245, 580), 6).cubicTo(L(235, 520), L(190, 490), L(140, 492), 5)
  thin.moveTo(L(140, 492)).cubicTo(L(80, 500), L(50, 560), L(58, 610), 5).cubicTo(L(68, 645), L(105, 640), L(120, 605), 4)
  // o d
  thick.circle(L(315, 612), 38 * LK, 46 * LK, 12); thin.moveTo(L(265, 672)).lineTo(L(285, 640))
  thin.moveTo(L(345, 590)).lineTo(L(378, 590))
  thick.circle(L(405, 588), 32 * LK, 44 * LK, 12); thick.moveTo(L(444, 430)).lineTo(L(438, 590)).quadTo(L(450, 615), L(474, 590), 3)
  // g with its long tail loop
  thick.circle(L(505, 545), 32 * LK, 42 * LK, 12); thick.moveTo(L(546, 508)).lineTo(L(532, 640)).cubicTo(L(528, 770), L(490, 770), L(490, 705), 6)
  thin.moveTo(L(490, 705)).quadTo(L(495, 660), L(560, 580), 4)
  // e r s
  thin.moveTo(L(566, 540)).quadTo(L(628, 515), L(620, 483), 3)
  thick.moveTo(L(620, 483)).cubicTo(L(600, 462), L(565, 500), L(572, 535), 5).quadTo(L(585, 575), L(625, 545), 3)
  thin.moveTo(L(625, 545)).lineTo(L(657, 445))
  thin.moveTo(L(654, 452)).quadTo(L(675, 478), L(708, 458), 3)
  thick.moveTo(L(706, 460)).quadTo(L(682, 515), L(690, 532), 3).lineTo(L(712, 528))
  thin.moveTo(L(710, 529)).lineTo(L(768, 415))
  thick.moveTo(L(768, 418)).quadTo(L(775, 450), L(797, 470), 3).quadTo(L(808, 500), L(780, 517), 3).lineTo(L(756, 512))
  // the tail under the word
  thin.moveTo(L(800, 508)).cubicTo(L(850, 505), L(870, 560), L(825, 598), 6)
  thick.moveTo(L(825, 598)).quadTo(L(780, 622), L(640, 638), 4).quadTo(L(480, 665), L(262, 795), 5)
  for (const [a, b, c, d] of [[503, 225, 420, 370], [412, 385, 325, 540], [525, 275, 470, 415], [562, 292, 512, 472], [592, 292, 563, 468], [632, 266, 608, 462], [243, 695, 135, 885], [375, 645, 340, 720], [300, 812, 245, 933], [435, 742, 375, 945], [500, 780, 478, 915], [590, 580, 582, 640], [575, 690, 552, 858]])
    ball.moveTo(L(a, b)).lineTo(L(c, d))
  ball.circle(L(574, 196), 70 * LK, 70 * LK, 14)
  ball.moveTo(L(545, 134)).quadTo(L(575, 185), L(526, 235), 4); ball.moveTo(L(632, 165)).quadTo(L(580, 200), L(612, 262), 4)
  return { thick, thin, ball }
}

/** The lift tower behind home plate, z 36 to 47.3, with the Dodgers script on its field side. */
function tower(p: P, detail: boolean) {
  const x0 = -2.3, x1 = 5.4, y0 = -115.7, y1 = -107.5
  box(p.conc, [(x0 + x1) / 2, (y0 + y1) / 2, 41.65], AX, [(x1 - x0) / 2, (y1 - y0) / 2, 5.65], '-2')
  if (!detail) return
  // roof kerb and the plant room on it
  box(p.conc, [0.8, -112.5, 47.9], AX, [1.6, 1.8, 0.7], '-2')
  // seen from the field the reader's right is west (-x)
  const place = (h: number) => (u: number, v: number, w: number): V3 => [1.55 - u * 0.88, y1 + h + w, 43 + v * 0.88]
  const { thick, thin, ball } = script()
  strokes(p.loge, ball.paths, { width: 0.1, depth: 0.09, place: place(0) })
  strokes(p.navy, thin.paths, { width: 0.12, depth: 0.19, place: place(0) })
  strokes(p.navy, thick.paths, { width: 0.18, depth: 0.2, place: place(0) })
}

/** "WELCOME TO DODGER STADIUM" on the press level's band, first-base side of home plate, and the window posts over it. */
function pressLevel(p: P) {
  const { pen, w } = word('WELCOME TO DODGER STADIUM', 0.62), S0 = 34.4, S1 = 6.7, k = (S0 - S1) / w
  strokes(p.conc, pen.paths, { width: 0.24, depth: 0.2, place: (u, v, z) => { const s = S0 - u * k; return at(s, 0.1 - z, band(s) + 0.13 + v * 0.86) } })
  for (let i = -AIS + 1; i < AIS; i++) {
    if (Math.abs(i * AP) > ST && i % 2) continue
    const s = (i + 0.5) * AP, c = at(s, 0.72, 0), o = outw(s)
    post(p.conc, c[0], c[1], band(s) + 1.05, 17.25, 0.16, unit(cross(UP, o)), 0.45, '')
  }
  // columns in the open concourses: behind the reserve level at home, and under the loge and reserve lips
  for (let i = -9; i <= 9; i++) {
    const s = (i + 0.5) * AP
    if (Math.abs(s) > ST - 1) continue
    const c = at(s, 14.8, 0), side = unit(cross(UP, outw(s)))
    post(p.conc, c[0], c[1], 24.9, 28.6, 0.35, side, 0.45, '')
  }
  for (let i = -AIS + 1; i < AIS; i += 2) {
    const s = i * AP, side = unit(cross(UP, outw(s))), c = at(s, 1.1, 0), a = Math.abs(s)
    post(p.conc, c[0], c[1], tab(GL, a) - 0.1, band(s) + 0.1, 0.3, side, 0.4, '')
  }
}

/** Dugouts: a dark opening to the field under a blue roof lettered to be read from the seats. */
function dugouts(p: P, detail: boolean) {
  for (const sg of [1, -1]) {
    const a = at(sg * 46.5, -27.9, 0), b = at(sg * 65.5, -27.9, 0)
    const u = unit(sub(b, a)), o = unit(cross(u, mul(UP, sg))), c = mul(add(a, b), 0.5), hl = Math.hypot(...sub(b, a)) / 2
    const oo = dot(o, outw(sg * 56)) > 0 ? o : mul(o, -1)
    box(p.sky, [c[0], c[1], 1.05], [u, oo, UP], [hl, 1.7, 1.05], '-2', { key: '-1', part: p.navy })
    if (!detail) continue
    box(p.conc, [c[0], c[1], 2.16], [u, oo, UP], [hl + 0.45, 2.05, 0.1])
    box(p.sky, [c[0], c[1], 2.3], [u, oo, UP], [hl + 0.2, 1.8, 0.1], '-2')
    // read from the seats: the letters' tops point to the field
    const r = unit(cross(mul(oo, -1), UP))
    const flat = (k: number, v0: number) => (x: number, v: number, w: number): V3 => {
      const q = add(c, add(mul(r, x * k), mul(oo, -(v * k + v0)))); return [q[0], q[1], 2.4 + w]
    }
    if (sg > 0) {
      const t = word('DODGER STADIUM', 0.32); t.pen.translate(-t.w / 2, -0.5)
      strokes(p.conc, t.pen.paths, { width: 0.19, depth: 0.08, place: flat(Math.min(1.35, (2 * hl - 0.4) / t.w), 0) })
    } else {
      const { thick, thin } = script()
      const place = (x: number, v: number, w: number) => flat(0.88, 0)(x, v + 0.1, w)
      strokes(p.conc, thin.paths, { width: 0.12, depth: 0.08, place }); strokes(p.conc, thick.paths, { width: 0.17, depth: 0.09, place })
    }
  }
}

/** The ends of the stand, the blue end towers and the wall behind the seats down to the lots. */
function ends(p: P, detail: boolean) {
  for (const sg of [1, -1]) {
    const o = outw(sg * SE), t = unit(cross(UP, o)), tt = dot(t, sub(at(sg * SE, 0, 0), at(sg * (SE - 5), 0, 0))) > 0 ? t : mul(t, -1)
    const e = (d: number, z: number, w: number): V3 => add(at(sg * SE, d, z), mul(tt, w))
    // end tower with its shelter
    box(p.sky, e(38.4, 14.2, -3.4), [o, tt, UP], [4.6, 4.2, 14.2], '-2')
    box(p.conc, e(39.6, 32.9, -3.8), [o, tt, UP], [4.4, 4.2, 0.35])
    for (const dd of detail ? [36.4, 42.8] : [39.6]) for (const w of detail ? [-7, -0.8] : [-3.8]) { const q = e(dd, 0, w); post(p.conc, q[0], q[1], 28.3, 32.7, detail ? 0.3 : 1.2, o) }
    if (!detail) continue
    // blue face, then open floors as dark bays between concrete slabs and piers (2012 and 2016 photos)
    box(p.sky, e(29.4, 15.6, 0.08), [o, tt, UP], [4.4, 0.14, 11.3], '-1')
    const top = (d: number) => mix(17.6, 27.5, (d - 0.4) / 17.6)
    for (const [z0, z1] of [[5, 7.6], [10, 13.4], [15.2, 18.6], [20.4, 23.6]]) for (let i = 0; i < 5; i++) {
      const a = 2 + i * 4.5, b = a + 3.5
      if (top(a) < z1 + 1.2) continue
      box(p.navy, e((a + b) / 2, (z0 + z1) / 2, 0.02), [o, tt, UP], [(b - a) / 2, 0.1, (z1 - z0) / 2], '-1')
    }
    // the outer wall's open concourses, where it stands clear of the hill
    for (let i = 21; i < AIS - 1; i++) {
      const s = sg * (i + 0.5) * AP, q = outw(s), side = unit(cross(UP, q))
      for (const [z0, z1] of [[17.8, 20], [22, 25.2]]) {
        if (i < 23 && z0 < 20) continue
        const dO = tab([[112, 32], [132, 36.3]], Math.abs(s)) + 0.3
        const A = at(sg * (i + 0.12) * AP, dO, 0), B = at(sg * (i + 0.88) * AP, dO, 0), u = unit(sub(B, A)), m = mul(add(A, B), 0.5)
        const f = dot(cross(u, UP), q) > 0 ? cross(u, UP) : cross(UP, u)
        box(p.navy, [m[0], m[1], (z0 + z1) / 2], [u, f, UP], [Math.hypot(...sub(B, A)) / 2, 0.22, (z1 - z0) / 2], '-1')
      }
      const c = at(sg * i * AP, tab([[112, 32], [132, 36.3]], i * AP) + 0.35, 0)
      post(p.conc, c[0], c[1], 0, 27, 0.35, side, 0.4, '-2')
    }
  }
}

/** The building behind the top deck's concourse: roof 41.5 m, blue fascia, open counters; flagpoles along its front. */
function topDeckBuilding(p: P, detail: boolean) {
  const back = (x: number) => -134 + (Math.abs(x) / 33) ** 2 * 5
  const n = detail ? 14 : 8, X = Array.from({ length: n + 1 }, (_, i) => mix(-33, 33, i / n))
  const front = (x: number) => { let s = x / 1.62; for (let i = 0; i < 8; i++) s += (x - at(s, 35, 0)[0]) / 1.6; return at(s, 35, 0)[1] }
  const F = X.map(front), B = X.map(back)
  for (let i = 0; i < n; i++) {
    const a = X[i], b = X[i + 1]
    quad(p.conc, [a, F[i], 41.5], [b, F[i + 1], 41.5], [b, B[i + 1], 41.5], [a, B[i], 41.5], UP)
    for (const [Y, h] of [[F, 1], [B, -1]] as [number[], number][]) {
      quad(p.conc, [a, Y[i], h > 0 ? 36 : 0], [b, Y[i + 1], h > 0 ? 36 : 0], [b, Y[i + 1], 40.5], [a, Y[i], 40.5], [0, h, 0])
      quad(p.sky, [a, Y[i], 40.5], [b, Y[i + 1], 40.5], [b, Y[i + 1], 41.5], [a, Y[i], 41.5], [0, h, 0])
      if (!detail) continue
      const A: V3 = [a, Y[i], 0], C: V3 = [b, Y[i + 1], 0], u = unit(sub(C, A)), f = mul([-u[1], u[0], 0], h), m = mul(add(A, C), 0.5)
      if (h > 0 || i % 3 !== 1) box(p.navy, [m[0], m[1], h > 0 ? 39.25 : 39.9], [u, f, UP], [Math.hypot(...sub(C, A)) * 0.36, 0.1, h > 0 ? 1.15 : 0.55], '-1')
    }
  }
  for (const i of [0, n]) {
    const x = X[i]
    quad(p.conc, [x, F[i], 0], [x, B[i], 0], [x, B[i], 41.5], [x, F[i], 41.5], [x, 0, 0])
  }
  // flat underside of the front part, over the concourse's edge
  if (!detail) return
  for (let i = -5; i <= 5; i++) { const x = i * 5.8 + 0.8, y = front(x) - 0.6; post(p.conc, x, y, 41.4, 50, 0.13) }
  // the two blue covers over the stairs that climb the hill to the top deck
  for (const sg of [1, -1]) {
    const a: V3 = [sg * 76, -110, 31.2], b: V3 = [sg * 59, -118.6, 40.8], c: V3 = [sg * 48, -124, 41.3]
    for (const [q, r] of [[a, b], [b, c]]) {
      const u = unit(sub(r, q)), side = unit(cross(UP, u)), up = unit(cross(u, side)), m = mul(add(q, r), 0.5)
      box(p.sky, m, [u, side, up[2] > 0 ? up : mul(up, -1)], [Math.hypot(...sub(r, q)) / 2 + 0.15, 1.9, 0.25])
    }
    for (const t of [0.05, 0.35, 0.65, 0.95]) for (const h of [-1.5, 1.5]) {
      const q = add(a, mul(sub(b, a), t)), side = unit(cross(UP, sub(b, a)))
      post(p.conc, q[0] + side[0] * h, q[1] + side[1] * h, 0, q[2] - 0.1, 0.16)
    }
    for (const x of [48.6, 54]) for (const h of [-1.5, 1.5]) post(p.conc, sg * x + sg * h * 0.4, -118.6 - (59 - x) * 0.49 + h, 0, 41.1, 0.16)
  }
}

// ---------------------------------------------------------------------------
// Outfield. Pavilions from OSM (west one; the east one is its mirror) with
// the lidar's section: PF the outfield wall, PB the back row, PO the back.
const PF: DZ[] = [[-65.5, 55.1], [-62.4, 57.5], [-47.4, 69.2], [-34.4, 76.9], [-22.2, 82.4], [-11, 86.4]]
const PO: DZ[] = [[-81.2, 72.9], [-77.3, 76.1], [-73.3, 79.3], [-69.2, 82.5], [-65.2, 85.4], [-60.8, 88.3], [-56.6, 91], [-51.7, 93.8], [-46.9, 96.7], [-41.9, 99.2], [-36.8, 101.6], [-31.8, 103.7], [-26.5, 105.8], [-21.1, 107.7], [-15.5, 109.6]]
/** The point a fraction t along a polyline. */
function along(poly: DZ[], t: number): DZ {
  const cum = [0]
  for (let i = 1; i < poly.length; i++) cum.push(cum[i - 1] + Math.hypot(poly[i][0] - poly[i - 1][0], poly[i][1] - poly[i - 1][1]))
  const s = Math.min(1, Math.max(0, t)) * cum[cum.length - 1]
  let j = 0
  while (j < poly.length - 2 && cum[j + 1] < s) j++
  const f = (s - cum[j]) / (cum[j + 1] - cum[j])
  return [mix(poly[j][0], poly[j + 1][0], f), mix(poly[j][1], poly[j + 1][1], f)]
}
const FOLDS = 14

function pavilion(p: P, sx: 1 | -1, detail: boolean) {
  // t runs from the foul line (0) to centre field (1); d from the outfield wall
  const dir = (t: number): V3 => { const a = along(PF, t), b = along(PO, t); return unit([sx * (b[0] - a[0]), b[1] - a[1], 0]) }
  const place = (t: number, d: number, z: number): V3 => { const a = along(PF, t), u = dir(t); return [sx * a[0] + u[0] * d, a[1] + u[1] * d, z] }
  const depth = (t: number) => { const a = along(PF, t), b = along(PO, t); return Math.hypot(a[0] - b[0], a[1] - b[1]) }
  const sec = (t: number): Pn[] => {
    const D = depth(t), q: Pn[] = [], go = (d: number, z: number, m: Mat, tier?: Mat) => q.push({ d, z, m, tier })
    go(0, 0, 'sky'); go(0, 2.4, 'sky')
    if (!detail) { go(0.5, 2.4, 'loge'); go(D - 5.6, 7, 'conc'); go(D - 5.6, 8.6, 'conc'); go(D, 8.6, 'sky'); go(D, 0, 'conc'); return q }
    go(0.4, 2.4, 'conc'); go(0.4, 1.7, 'conc'); go(4.4, 1.7, 'conc')
    // home-run seats, then the bleachers in two banks with a walk between
    const rows = (d0: number, z0: number, d1: number, z1: number, n: number) => { for (let i = 0; i < n; i++) { const z = mix(z0, z1, (i + 1) / n), d = mix(d0, d1, i / n); if (i) go(d, mix(z0, z1, i / n), 'loge', 'loge'); go(d, z, 'loge', 'loge') } }
    rows(4.4, 1.7, 13.4, 5.5, 6); go(13.4, 5.5, 'conc'); go(D - 9.4, 5.5, 'loge', 'loge')
    rows(D - 9.4, 5.5, D - 5.2, 7.2, 3); go(D - 5.2, 7.2, 'navy'); go(D - 5.2, 8.6, 'conc')
    // the standing deck behind the last row, carried out over the plaza
    go(D + 5, 8.6, 'conc'); go(D + 5, 9.6, 'sky'); go(D + 5.3, 9.6, 'sky'); go(D + 5.3, 7.8, 'conc'); go(D, 7.8, 'sky'); go(D, 0, 'conc')
    return q
  }
  const n = detail ? 8 : 7, ts = [0]
  for (let i = 1; i < n; i++) ts.push(i / n + (detail ? 0.007 : 0))
  ts.push(1)
  // the last block by centre field is covered (photos 2025)
  if (detail) extrude(p, ts.slice(0, n), sec, place, dir, true, k => ts[k + 1] - 0.014)
  if (detail) extrude({ ...p, loge: p.sky }, ts.slice(n - 1), sec, place, dir)
  else extrude(p, ts, sec, place, dir)
  if (detail) for (const t of [0.004, 0.2, 0.4, 0.6, 0.8, 0.996]) { const D = depth(t), c = place(t, D + 4.4, 0); post(p.conc, c[0], c[1], 0, 7.9, 0.4, dir(t)) }
  // zigzag roof: a thin plate folded into 14 panels, falling to the back
  const tf = Array.from({ length: FOLDS + 1 }, (_, i) => i / FOLDS), hi = (i: number) => (i % 2 ? 11.75 : 12.85), T = detail ? 0.35 : 0.5
  extrude(p, tf, t => {
    const i = Math.round(t * FOLDS), D = depth(t)
    return ([[D - 6.2, hi(i) - T], [D - 6.2, hi(i)], [D + 1, hi(i) - 1.35], [D + 1, hi(i) - 1.35 - T]] as DZ[]).map(([d, z]) => ({ d, z, m: 'conc' }))
  }, place, dir, false)
  for (let i = detail ? 0 : 1; i <= FOLDS; i += detail ? 1 : 4) {
    if (detail && i % 2 === 0 && i > 0 && i < FOLDS) continue
    const t = Math.min(0.993, Math.max(0.007, i / FOLDS)), D = depth(t), c = place(t, D - 0.8, 0), low = i % 2 ? 11.75 : 12.1
    post(p.conc, c[0], c[1], 8.5, low - 1.35, 0.28, dir(t))
  }

  // the video board: a frame with a shallow gable at its head and foot, on two
  // posts, a strip board under it, a disc on top, and its light standard
  const c: DZ = [sx * 49.6, 95.8], u: V3 = [0.876, -0.482 * sx, 0], f: V3 = [-0.482 * sx, -0.876, 0]
  const B = (a: number, w: number, z: number): V3 => [c[0] + u[0] * a + f[0] * w, c[1] + u[1] * a + f[1] * w, z]
  const hex = (k: number): DZ[] => [[-12.2 + k, 18 + k * 0.7], [0, 16.6 + k], [12.2 - k, 18 + k * 0.7], [12.2 - k, 25.6 - k * 0.7], [0, 27.9 - k], [-12.2 + k, 25.6 - k * 0.7]]
  const fan = (part: Part, h: DZ[], w: number, n0: V3) => { for (let i = 1; i < h.length - 1; i++) tri(part, B(h[0][0], w, h[0][1]), B(h[i][0], w, h[i][1]), B(h[i + 1][0], w, h[i + 1][1]), n0) }
  const rim = (part: Part, h: DZ[], w0: number, w1: number, ins = 1) => h.forEach((a, i) => {
    const b = h[(i + 1) % h.length], m: DZ = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2 - 22.2]
    quad(part, B(a[0], w0, a[1]), B(b[0], w0, b[1]), B(b[0], w1, b[1]), B(a[0], w1, a[1]), mul(add(mul(u, m[0] * 0.3), [0, 0, m[1]]), ins))
  })
  fan(p.conc, hex(0), 1.1, f); fan(p.conc, hex(0), -1.1, mul(f, -1)); rim(p.conc, hex(0), -1.1, 1.1)
  fan(p.navy, hex(0.75), 1.22, f); rim(p.navy, hex(0.75), 1.1, 1.22)
  for (const a of [-5.5, 5.5]) { const q = B(a, -0.2, 0); post(p.conc, q[0], q[1], 0, 19, 0.6, u) }
  standard(p, [sx * 51.3, 98.1], [0.876, -0.482 * sx], 26.8, 53, 0, 4, detail)
  if (detail) {
    box(p.conc, B(0, 0.2, 13.6), [u, f, UP], [9.4, 0.6, 1.3]); box(p.navy, B(0, 0.86, 13.6), [u, f, UP], [9.1, 0.08, 1.05], '-1')
    const disc = Array.from({ length: 14 }, (_, i): DZ => [2.6 * Math.cos((i / 7) * Math.PI), 31 + 2.6 * Math.sin((i / 7) * Math.PI)])
    fan(p.conc, disc, 0.7, f); fan(p.conc, disc, -0.7, mul(f, -1))
    disc.forEach((a, i) => { const b = disc[(i + 1) % 14]; quad(p.conc, B(a[0], -0.7, a[1]), B(b[0], -0.7, b[1]), B(b[0], 0.7, b[1]), B(a[0], 0.7, a[1]), add(mul(u, a[0] + b[0]), [0, 0, a[1] + b[1] - 62])) })
    const in1 = disc.map(([a, z]): DZ => [a * 0.82, 31 + (z - 31) * 0.82]); fan(p.loge, in1, 0.8, f)
    in1.forEach((a, i) => { const b = in1[(i + 1) % 14]; quad(p.loge, B(a[0], 0.7, a[1]), B(b[0], 0.7, b[1]), B(b[0], 0.8, b[1]), B(a[0], 0.8, a[1]), add(mul(u, a[0] + b[0]), [0, 0, a[1] + b[1] - 62])) })
    const nk = B(0, 0, 0); post(p.conc, nk[0], nk[1], 27.5, 28.8, 0.7, u)
    // four blank six-sided sign panels on posts behind the pavilion (lidar)
    for (const [x, y] of [[20.8, 111.5], [31.2, 108], [69.5, 86.6], [78.6, 79.7]]) {
      const g: V3 = unit([-sx * x, -40 - y, 0]), v = unit(cross(UP, g)), S = (a: number, w: number, z: number): V3 => [sx * x + v[0] * a + g[0] * w, y + v[1] * a + g[1] * w, z]
      const H = (k: number): DZ[] => [[-4.2 + k, 14 + k * 0.6], [0, 13.4 + k], [4.2 - k, 14 + k * 0.6], [4.2 - k, 17.1 - k * 0.6], [0, 17.8 - k], [-4.2 + k, 17.1 - k * 0.6]]
      const face = (part: Part, h: DZ[], w0: number, w1: number, bk: boolean) => {
        for (let i = 1; i < 5; i++) { tri(part, S(h[0][0], w1, h[0][1]), S(h[i][0], w1, h[i][1]), S(h[i + 1][0], w1, h[i + 1][1]), g); if (bk) tri(part, S(h[0][0], w0, h[0][1]), S(h[i][0], w0, h[i][1]), S(h[i + 1][0], w0, h[i + 1][1]), mul(g, -1)) }
        h.forEach((a, i) => { const b = h[(i + 1) % 6]; quad(part, S(a[0], w0, a[1]), S(b[0], w0, b[1]), S(b[0], w1, b[1]), S(a[0], w1, a[1]), add(mul(v, (a[0] + b[0]) * 0.3), [0, 0, a[1] + b[1] - 31.2])) })
      }
      face(p.conc, H(0), -0.35, 0.35, true); face(p.navy, H(0.35), 0.35, 0.44, false)
      for (const a of [-2, 2]) { const q = S(a, 0, 0); post(p.conc, q[0], q[1], 0, 14.2, 0.25, v) }
    }
  }
}

/** The centre-field building of 2020 (lidar 2023, photos 2025) and, in the detail, the outfield's gates, bridges and foul poles. */
function outfield(p: P, detail: boolean) {
  const X = 12.6
  /** An upright prism on a convex plan. */
  const prism = (part: Part, g: DZ[], z0: number, z1: number, bottom = false) => {
    const cx = g.reduce((a, q) => a + q[0], 0) / g.length, cy = g.reduce((a, q) => a + q[1], 0) / g.length
    g.forEach((a, i) => { const b = g[(i + 1) % g.length]; quad(part, [a[0], a[1], z0], [b[0], b[1], z0], [b[0], b[1], z1], [a[0], a[1], z1], [(a[0] + b[0]) / 2 - cx, (a[1] + b[1]) / 2 - cy, 0]) })
    for (let i = 1; i < g.length - 1; i++) { tri(part, [...g[0], z1] as V3, [...g[i], z1] as V3, [...g[i + 1], z1] as V3, UP); if (bottom) tri(part, [...g[0], z0] as V3, [...g[i], z0] as V3, [...g[i + 1], z0] as V3, [0, 0, -1]) }
  }
  const body: DZ[] = [[-X, 104.4], [X, 104.4], [16.5, 117], [12, 120], [0, 121.2], [-12, 120], [-16.5, 117]]
  prism(p.sky, body, 0, 8.8)
  prism(p.sky, [[-7.4, 112.6], [0, 111.6], [7.4, 112.6], [7.4, 117.6], [0, 118.8], [-7.4, 117.6]], 8.7, 12.3)
  for (const sx of [1, -1]) {
    post(p.conc, sx * 12.2, 106, 0, 24.5, detail ? 0.45 : 1)
    if (detail) { box(p.conc, [sx * 12.2, 105.2, 20.2], AX, [0.7, 0.8, 4]); box(p.conc, [sx * 12.2, 105.5, 23.6], AX, [2, 0.8, 0.8]) }
    post(p.conc, sx * 5.8, 111, 8.6, 31.9, detail ? 0.16 : 0.3)
  }
  if (!detail) return
  // parapet, screen wall and the glazed slot over the batter's-eye wall
  box(p.sky, [0, 104.6, 9.2], AX, [X, 0.2, 0.45], '-2'); box(p.sky, [0, 107.3, 10.3], AX, [X - 1.5, 0.2, 1.6], '-2')
  box(p.navy, [0, 104.36, 6.6], AX, [9.4, 0.14, 0.75], '+1'); box(p.conc, [0, 104.3, 5.7], AX, [9.6, 0.2, 0.14], '+1')
  box(p.conc, [0, 104.36, 8.5], AX, [X, 0.14, 0.12], '+1')
  // plaza side: the pale edge of the deck and of the cabin's roof
  for (const [a, b] of [[body[3], body[4]], [body[4], body[5]]]) {
    const m: V3 = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2, 0], u = unit([b[0] - a[0], b[1] - a[1], 0]), f: V3 = u[0] < 0 ? [u[1], -u[0], 0] : [-u[1], u[0], 0], h = Math.hypot(b[0] - a[0], b[1] - a[1]) / 2
    box(p.conc, [m[0], m[1], 8.75], [u, f, UP], [h, 0.18, 0.2], '-1'); box(p.conc, [m[0], m[1], 4.6], [u, f, UP], [h, 0.18, 0.2], '-1')
    box(p.navy, [m[0], m[1], 6.8], [u, f, UP], [h * 0.94, 0.1, 0.95], '-1') // the marquee, blank
    box(p.navy, [m[0], m[1], 2.2], [u, f, UP], [h * 0.86, 0.1, 1.9], '-1-2')
    for (const k of [-0.45, 0, 0.45]) box(p.conc, [m[0] + u[0] * h * k, m[1] + u[1] * h * k, 2.3], [u, f, UP], [0.3, 0.2, 2.3], '-1-2')
  }
  for (const sx of [1, -1]) {
    // outfield wall across centre field, bullpen gates to the stand's corner
    const wall = (a: DZ, b: DZ, z1: number, part: Part, r = 0.2) => { const u = unit([b[0] - a[0], b[1] - a[1], 0]); box(part, [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2, z1 / 2], [u, unit(cross(UP, u)), UP], [Math.hypot(b[0] - a[0], b[1] - a[1]) / 2, r, z1 / 2], '-2') }
    wall([sx * 11.05, 86.55], [0, 87.6], 2.4, p.sky); wall([sx * 65.6, 55], [sx * 68.7, 50.9], 2, p.sky)
    // the bridge from the pavilion's deck to the stand (lidar 8.6 to 8.0 m)
    const a: DZ = [sx * 82.4, 73.5], b: DZ = [sx * 97.5, 62.4], u = unit([b[0] - a[0], b[1] - a[1], 0]), v = unit(cross(UP, u)), h = Math.hypot(b[0] - a[0], b[1] - a[1]) / 2
    const m: V3 = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2, 0]
    box(p.conc, [m[0], m[1], 8], [u, v, UP], [h, 1.7, 0.3])
    for (const k of [-1.75, 1.75]) box(p.sky, [m[0] + v[0] * k, m[1] + v[1] * k, 8.65], [u, v, UP], [h - 0.1, 0.12, 0.85])
    for (const k of [-0.45, 0.45]) post(p.conc, m[0] + u[0] * h * k, m[1] + u[1] * h * k, 0, 7.9, 0.4)
    // foul pole with its mesh wing toward fair ground
    const x = sx * 70.4, y = 36.9
    post(p.field, x, y, 0, 31.6, 0.2)
    const w = unit([-sx * 0.72, 0.69, 0]), wv = unit(cross(UP, w))
    box(p.field, [x + w[0] * 0.6, y + w[1] * 0.6, 23], [w, wv, UP], [0.5, 0.06, 8.2])
  }
}

/** Light standards on the stand (lidar centres, both halves averaged): centre, direction, length, posts, foot. */
const RACKS: [DZ, DZ, number, number, number][] = [[[117, 26.4], [0.14, 0.99], 26.9, 4, 27], [[85, -40.9], [0.5, 0.866], 24.5, 4, 27], [[56.2, -85.8], [0.705, 0.71], 20.4, 3, 37.8]]

function build(detail: boolean) {
  const parts: P = { field: new Part(), loge: new Part(), res: new Part(), top: new Part(), sky: new Part(), conc: new Part(), navy: new Part() }
  parts.sky = parts.top // one sky blue for the top deck's seats, the front rows and the painted walls
  grandstand(parts, detail)
  const side = (s: number) => tab([[128, 28.4], [138, 27.5]], Math.abs(s))
  canopy(parts, 5.4, ST, 42.4, () => 38.1, detail); canopy(parts, -ST, -3.1, 42.4, () => 38.1, detail)
  canopy(parts, ST, SE - 4, 36.7, side, detail); canopy(parts, -SE + 4, -ST, 36.7, side, detail)
  for (const sg of [1, -1]) for (const [c, u, l, n, z] of RACKS) standard(parts, [sg * c[0], c[1]], [sg * u[0], u[1]], l, 53.3, z, n, detail)
  tower(parts, detail)
  topDeckBuilding(parts, detail)
  ends(parts, detail)
  dugouts(parts, detail)
  if (detail) pressLevel(parts)
  pavilion(parts, 1, detail); pavilion(parts, -1, detail)
  outfield(parts, detail)
  // Colours from the 2017 and 2025 photos and NAIP, at the palette's lightness.
  // The dark blue is a window variant: ribbon boards, screens, signs and the
  // open concourses are what is lit here at night.
  return [
    { part: parts.field, material: finish('dodger-seat-yellow', 0xe8d083) },
    { part: parts.loge, material: finish('dodger-seat-orange', 0xe0ad70) },
    { part: parts.res, material: finish('dodger-seat-seagreen', 0x8fb8b2) },
    { part: parts.top, material: finish('dodger-sky-blue', 0x93b9d2) },
    { part: parts.conc, material: PALETTE.stone },
    { part: parts.navy, material: windowVariant(2, 0x3d5878) },
  ]
}

if (import.meta.main) {
  for (const detail of [false, true]) {
    const parts = build(detail), triangles = parts.reduce((s, { part }) => s + part.triangles, 0)
    console.log(parts.map(({ part, material }) => `${material.name} ${part.triangles}`).join(', '))
    const glb = writeGlb('Dodger Stadium', parts, {
      license: 'CC0-1.0', frame: 'Y up, -Z north, +X east, metres; origin at the ground anchor',
      bearing: 27, osm: 'way/1353249584',
    })
    const out = new URL(`../models/la-dodger-stadium${detail ? '.detail' : ''}.glb`, import.meta.url).pathname
    await Bun.write(out, glb)
    console.log(`${out}: ${triangles} triangles, ${glb.length} bytes`)
    if (triangles > (detail ? 40000 : 6500) || glb.length > (detail ? 1.5e6 : 250000)) throw new Error('Budget exceeded')
  }
}
