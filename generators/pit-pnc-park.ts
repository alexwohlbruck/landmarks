/**
 * PNC Park, Pittsburgh (Pittsburgh Pirates; 2001, HOK Sport with L.D.
 * Astorino) — procedural, CC0-1.0, no textures.
 * bun generators/pit-pnc-park.ts   writes the low and the detail GLB
 *
 * Map frame: x east, y north, z up, metres (bearing 0). The anchor is the
 * area centroid of the outline (building=stadium relation/2947501, outer
 * way/24722803 less the inner ring way/222405398): -80.005932, 40.447005.
 * Home plate is at the north-west corner of the field, the foul lines run
 * south (first base, to right field on the river) and east (third base, to
 * left field). z = 0 is the field, 221.09 m in the lidar.
 *
 * What makes it read as itself: the two-tier grandstand of dark navy-grey
 * seats wrapped round home plate under a thin grey metal roof, its dark blue
 * steel showing behind; the buff limestone base with arches below and small
 * windows above; the open ring ramps at both ends of the stand, each under
 * an open steel dome; the curved Home Plate entrance; limestone stair towers
 * with curved roofs; seven lattice light towers, two of them carrying the
 * scoreboard; and the open outfield onto the Allegheny, with the high
 * Clemente wall and the arcade along the river walk.
 *
 * Measured, USGS 3DEP lidar PA_WesternPA_2_2019 (0.5 m grid) and USGS NAIP.
 * d is the distance out from the upper deck's front edge (BASE):
 *   lower bowl to 4.85 m at d 0; deck lip 13.2-17.2 m; rows 16.2-21.6 m to
 *   d 11.4, walk 21.8 m, rows to 28.2 m at d 23.2 (published: top seat
 *   88 ft); concourse 21.8 m to d 33; roof 36.7 m at d 18.3 to 34.4 m at
 *   d 31.8; Clemente wall 6.3 m (published 21 ft), seats over it to 11.2 m;
 *   bleachers 4.9-9 m; batter's eye 11-12 m; base blocks 13.3 m with 0.75 m
 *   parapets; stair towers 20-37.5 m; ramps' rings r 12-16.8 m, falling
 *   4.85 m a turn, domes' eaves 27.7 m; light towers 62.5 m (five round the
 *   stand) and 55 m (two in left field); foul poles 30 m.
 * The first version had closed drums for the open ramps, limestone rings for
 * the domes and no stair towers; its seats were a clear blue.
 *
 * LIFTED FOR THE MAP'S GROUND: the river side of the outline reaches down the
 * bank, so the map sets the whole model about 1.1-1.4 m low, and the drawn
 * field and streets would cover the lowest parts. The first rows start at
 * 1.8 m instead of about 0.7 m (the lower bowl's top is unchanged), their
 * wall is 2.2 m high; the front rows in left field start at 1.9 m instead of
 * 0.8 m and the walk behind them is at 3.6 m instead of 2.3 m; the plaza at Federal Street
 * is at 5.35 m instead of 3.4 m, with the stall and poles on it; the
 * dugouts' roofs are at 2.8 m; the ground-floor arches start at 3.6-4.8 m
 * and end 7.4 m; the ramps stop where they meet the ground, at 4 m.
 *
 * Sources (Wikimedia Commons; the year says what each part rests on)
 * - "PNC Park, 2024-06-08" (Cbaile19, CC0): bowl, portals, press box and its
 *   lettering, roof, towers.
 * - "PNC park with 6th street bridge and Pittsburgh skyline" (JMTEH, CC BY-SA
 *   4.0, 2 September 2025): the scoreboard as replaced since the lidar (one
 *   wide screen), its letters, batter's eye, bullpens, barrel-roofed stall.
 * - "PNC-Park-exterior-in-evening-May-2020" and "PNC Park exterior at dusk
 *   May 2019" (Y2kcrazyjoker4, CC BY-SA 4.0): entrance and sign, base, stair
 *   towers, ramps, dome, roof brackets.
 * - "PNC Park with Roberto Clemente Bridge May 2018" (Y2kcrazyjoker4, CC
 *   BY-SA 4.0): river side, big letters, pylons.
 * - "PNC Park (16190813495)" (17 June 2014) and "PNC Park (25509297558)"
 *   (1 August 2017) (redlegsfan21, CC BY-SA 2.0): dugout roofs.
 * - "PNC Park - Pittsburgh, PA (14570963901)" (Dan Gaken, CC BY 2.0, 2014),
 *   "PNC Park Pittsburgh PA" (Justin417, CC BY-SA 4.0, 2015), "PNC Park
 *   P6210268" (Chris Light, CC BY-SA 4.0, 2011), "PNCParkPittsburgh2" (Dr EG,
 *   CC BY 2.0, 2012): Federal Street side, arcade, general checks.
 *
 * Lettering (detail only): "PNC PARK" over the Home Plate gates (12 May
 * 2020), on the back of the right-field seats to the river (May 2018, partly
 * behind trees in June 2024) and on the scoreboard (September 2025); "WORLD
 * SERIES CHAMPIONS" and pennants 1909, 1925, 1960, 1971, 1979 on the press
 * box (8 June 2024); "PIRATES" (third base) and "WELCOME TO PNC PARK" (first
 * base) on the dugout roofs (2014 and 2017; no later photo shows them). No
 * seats spell anything in any photo. Gold and white letters share the
 * limestone and roof colours; screens and advertising faces are blank.
 *
 * Estimated: the suites' recess and everything under the decks, row counts
 * (one step is about three to five rows), arch and window counts on the
 * streets, bar sections and the number of lamps, the steel under the
 * concourse, scoreboard bracing, the stair flights (drawn as landings round
 * a dark core), the dugouts' depth.
 * Left out: the field, "HOME OF THE PITTSBURGH PIRATES" (small, under the
 * entrance sign and the board's letters), statues, stalls, umbrellas,
 * railings, netting, flags, adverts, people.
 */
import { Part, cross, sub, writeGlb, type V3 } from './mesh'
import { finish, windowVariant, FLOODLIGHT } from './palette'
import { Pen, strokes } from './lettering'
import { add, box, dot, earclip, mix, mul, post, quad, tri, unit, word as caps } from './la-dodger-stadium'

type XY = [number, number]
const UP: V3 = [0, 0, 1]
const v3 = (p: XY, z: number): V3 => [p[0], p[1], z]
type Mat = 'seats' | 'steel' | 'lime' | 'grey' | 'green' | 'glass' | 'lamp'
type P = Record<Mat, Part>

/** A straight bar between two points, closed; `side` is its width, `r` half sizes. */
function bar(p: Part, a: V3, b: V3, r = 0.2, r2 = r, skip = '') {
  const d = sub(b, a), L = Math.hypot(...d), u = unit(d), s = Math.abs(u[2]) > 0.98 ? [1, 0, 0] as V3 : unit(cross(UP, u))
  box(p, mul(add(a, b), 0.5), [u, s, unit(cross(u, s))], [L / 2, r, r2], skip)
}
/** A bent bar through points, mitred at the bends; `side` is square to the plane it bends in. */
function chain(p: Part, q: V3[], side: V3, r: number, r2: number) {
  const dir = (i: number) => unit(sub(q[Math.min(q.length - 1, i + 1)], q[Math.max(0, i - 1)]))
  const R = q.map((c, i) => { const n = unit(cross(side, dir(i))); return [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([a, b]) => add(c, add(mul(side, a * r), mul(n, b * r2)))) })
  for (let i = 1; i < q.length; i++) for (let j = 0; j < 4; j++) {
    const k = (j + 1) % 4, A = R[i - 1], B = R[i], m = sub(mul(add(A[j], A[k]), 0.5), q[i - 1])
    quad(p, A[j], B[j], B[k], A[k], m)
  }
  for (const [i, s] of [[0, -1], [q.length - 1, 1]]) quad(p, R[i][0], R[i][1], R[i][2], R[i][3], mul(dir(i), s))
}
/** Offset a polygon inward by k (mitred corners). */
function inset(g: XY[], k: number): XY[] {
  const area = g.reduce((s, a, i) => { const b = g[(i + 1) % g.length]; return s + a[0] * b[1] - b[0] * a[1] }, 0), sg = Math.sign(area)
  const nrm = (a: XY, b: XY): XY => { const l = Math.hypot(b[0] - a[0], b[1] - a[1]); return [(-sg * (b[1] - a[1])) / l, (sg * (b[0] - a[0])) / l] }
  return g.map((b, i) => {
    const n = nrm(g[(i + g.length - 1) % g.length], b), m = nrm(b, g[(i + 1) % g.length]), c = 1 + n[0] * m[0] + n[1] * m[1]
    return [b[0] + ((n[0] + m[0]) * k) / c, b[1] + ((n[1] + m[1]) * k) / c]
  })
}
const wallRing = (part: Part, g: XY[], z0: number, z1: number, inward = false) => {
  const sg = Math.sign(g.reduce((s, a, i) => { const b = g[(i + 1) % g.length]; return s + a[0] * b[1] - b[0] * a[1] }, 0)) * (inward ? -1 : 1)
  g.forEach((a, i) => { const b = g[(i + 1) % g.length]; quad(part, v3(a, z0), v3(b, z0), v3(b, z1), v3(a, z1), [sg * (b[1] - a[1]), -sg * (b[0] - a[0]), 0]) })
}
const flat = (part: Part, g: XY[], z: number, up = true) => { for (const [a, b, c] of earclip(g)) tri(part, v3(g[a], z), v3(g[b], z), v3(g[c], z), up ? UP : [0, 0, -1]) }
/** A building block on a plan: walls, roof, and with `par` a parapet round the roof. */
function block(p: P, g: XY[], z0: number, z1: number, wall: Mat = 'lime', top: Mat = 'grey', par = 0) {
  if (!par) { wallRing(p[wall], g, z0, z1); flat(p[top], g, z1); return }
  const q = inset(g, 0.45)
  wallRing(p[wall], g, z0, z1 + par); wallRing(p[wall], q, z1, z1 + par, true); flat(p[top], q, z1)
  g.forEach((a, i) => { const j = (i + 1) % g.length; quad(p[wall], v3(a, z1 + par), v3(g[j], z1 + par), v3(q[j], z1 + par), v3(q[i], z1 + par), UP) })
}

// ---------------------------------------------------------------------------
// The grandstand's plan: BASE is the upper deck's front edge (lidar), from the
// river end round home plate to the left-field end. Every line of the stand is
// a mitred offset of it; s runs along it, d outward from it.
const BASE: XY[] = [[-5, -98.5], [-26.4, -73.1], [-34.7, -63.2], [-39.1, -53.4], [-47.7, -33.3], [-57.2, -12.3], [-60.4, -3], [-61.6, 2.8], [-61.9, 8], [-61.4, 13.2], [-60.1, 18.4], [-58.1, 23.3], [-55.8, 28], [-52.6, 32.2], [-48.9, 36], [-44.7, 39.3], [-40.1, 41.8], [-35.2, 43.8], [-30, 45], [0, 52.4], [30.5, 59.9], [48, 64.2], [63.5, 54.4], [79, 44.5]]
const CUM = BASE.reduce<number[]>((c, p, i) => (c.push(i ? c[i - 1] + Math.hypot(p[0] - BASE[i - 1][0], p[1] - BASE[i - 1][1]) : 0), c), [])
const LEN = CUM[CUM.length - 1]
const SEG = BASE.slice(1).map((b, i): XY => { const a = BASE[i], l = CUM[i + 1] - CUM[i]; return [-(b[1] - a[1]) / l, (b[0] - a[0]) / l] })
const NRM = BASE.map((_, i): XY => {
  const a = SEG[Math.max(0, i - 1)], b = SEG[Math.min(SEG.length - 1, i)], c = 1 + a[0] * b[0] + a[1] * b[1]
  return [(a[0] + b[0]) / c, (a[1] + b[1]) / c]
})
function plan(s: number): { p: XY, n: XY, k: number } {
  let k = 0
  while (k < SEG.length - 1 && CUM[k + 1] < s) k++
  const t = (s - CUM[k]) / (CUM[k + 1] - CUM[k])
  return { p: [mix(BASE[k][0], BASE[k + 1][0], t), mix(BASE[k][1], BASE[k + 1][1], t)], n: [mix(NRM[k][0], NRM[k + 1][0], t), mix(NRM[k][1], NRM[k + 1][1], t)], k }
}
const at = (s: number, d: number, z: number): V3 => { const { p, n } = plan(s); return [p[0] + n[0] * d, p[1] + n[1] * d, z] }
/** The true unit normal of the wall at s. */
const outw = (s: number): V3 => { const n = SEG[plan(s).k]; return [n[0], n[1], 0] }

/** The normal to shade with at s, seen from a face with normal o: the mean at a gentle bend, the face's own at a corner. */
const soft = (s: number, o: V3): V3 => {
  const k = CUM.findIndex(c => Math.abs(c - s) < 1e-6)
  if (k <= 0 || k >= SEG.length || SEG[k][0] * SEG[k - 1][0] + SEG[k][1] * SEG[k - 1][1] < 0.96) return o
  return unit([NRM[k][0], NRM[k][1], 0])
}

/** The field wall along the grandstand (NAIP). */
const WALL: XY[] = [[9.5, -92], [7.6, -83.3], [6, -73.3], [0, -61], [-12.2, -49.4], [-23.3, -24.4], [-33.9, 0], [-35, 8], [-32.8, 15], [-25.5, 20.5], [8.9, 28.3], [41, 37.2], [50, 32.2], [71.7, 38.9], [82, 33]]
function wallAt(s: number) {
  const { p, n } = plan(s)
  let best = 40
  for (let i = 1; i < WALL.length; i++) {
    const a = WALL[i - 1], b = WALL[i], ex = b[0] - a[0], ey = b[1] - a[1], det = n[0] * ey - n[1] * ex
    const t = ((p[0] - a[0]) * ey - (p[1] - a[1]) * ex) / det, u = ((p[1] - a[1]) * n[0] - (p[0] - a[0]) * n[1]) / det
    if (u >= -1e-6 && u <= 1 + 1e-6 && t > 4 && t < best) best = t
  }
  return -best
}

type Pn = { d: number, z: number, m: Mat, tier?: number }
type Sec = (s: number) => Pn[]
/** Loft a closed section along stations; `cuts[k]` splits the tier edges of segment k, the rest of it is an aisle. */
function loft(p: P, ss: number[], sec: Sec, cap: Mat, place = at, out = outw, cuts: (number | undefined)[] = [], bend = soft) {
  const R = ss.map(sec), V = R.map((r, k) => r.map(q => place(ss[k], q.d, q.z))), n = R[0].length
  for (let k = 0; k < ss.length - 1; k++) {
    const o = out((ss[k] + ss[k + 1]) / 2), cut = cuts[k]
    for (let i = 0; i < n; i++) {
      const j = (i + 1) % n, a = R[k][i], b = R[k][j], c = R[k + 1][i], e = R[k + 1][j]
      if (a.z === 0 && b.z === 0) continue
      const hint = add(mul(o, -(b.z - a.z + e.z - c.z)), [0, 0, b.d - a.d + e.d - c.d])
      if (Math.hypot(...hint) < 1e-6) continue
      const A = V[k][i], B = V[k + 1][i], C = V[k + 1][j], D = V[k][j]
      // shared normals: along a gentle curve they turn with it, so the corners weld
      const nr = (w: V3, dd: number, dz: number) => unit(add(mul(w, -dz), [0, 0, dd])), na = nr(bend(ss[k], o), b.d - a.d, b.z - a.z), nb = nr(bend(ss[k + 1], o), e.d - c.d, e.z - c.z)
      const put = (part: Part, w: V3, x: V3, y: V3, z: V3, nw: V3, nx: V3) => {
        const t = (g: V3, h: V3, l: V3, ng: V3, nh: V3, nl: V3) => { if (Math.hypot(...cross(sub(h, g), sub(l, g))) > 1e-6) part.tri(g, h, l, undefined, undefined, undefined, [ng, nh, nl]) }
        if (dot(cross(sub(x, w), sub(y, w)), hint) + dot(cross(sub(y, w), sub(z, w)), hint) > 0) { t(w, x, y, nw, nx, nx); t(w, y, z, nw, nx, nw) } else { t(w, y, x, nw, nx, nx); t(w, z, y, nw, nw, nx) }
      }
      if (cut === undefined || !a.tier) { put(p[a.m], A, B, C, D, na, nb); continue }
      const f = (cut - ss[k]) / (ss[k + 1] - ss[k]), m = (x: V3, y: V3) => add(mul(x, 1 - f), mul(y, f)), E = m(A, B), F = m(D, C), nm = unit(m(na, nb))
      put(p[a.m], A, E, F, D, na, nm); put(p.grey, E, B, C, F, nm, nb)
    }
  }
  for (const [k, l] of [[0, 1], [ss.length - 1, ss.length - 2]]) {
    const hint = sub(V[k][0], V[l][0])
    for (const [a, b, c] of earclip(R[k].map(q => [q.d, q.z] as XY))) tri(p[cap], V[k][a], V[k][b], V[k][c], hint)
  }
}
/** Points of a section, with rows as steps in the detail and one slope in the low model. */
function sectionPen(detail: boolean) {
  const q: Pn[] = []
  const go = (d: number, z: number, m: Mat, tier?: number) => { q.push({ d, z, m, tier }) }
  const rows = (d0: number, z0: number, d1: number, z1: number, n: number, tier: number, walk = -1) => {
    if (!detail) { go(d0, z0, 'seats', tier); return }
    for (let i = 0; i < n; i++) {
      const z = mix(z0, z1, (i + 1) / n), d = mix(d0, d1, i / n)
      if (i) go(d, mix(z0, z1, i / n), 'seats', tier)
      go(d, z, i === walk ? 'grey' : 'seats', tier)
    }
  }
  return { q, go, rows }
}

const NB = 28, BAY = LEN / NB
/** Lower bowl: ends short of the river end, where the field gate passes under the right-field seats. */
const S0 = 11
/** Where the press box fills the space under the roof (photos 2020, 2024). */
const PS0 = 101, PS1 = 178

function grandstand(p: P, detail: boolean) {
  const stations = (a: number, b: number) => {
    const ss = [a], cuts: (number | undefined)[] = []
    if (!detail) { for (const c of CUM) if (c > a + 1.5 && c < b - 1.5) ss.push(c); ss.push(b); return { ss, cuts } }
    const ev: { s: number, aisle?: boolean }[] = CUM.filter(c => c > a + 0.8 && c < b - 0.8).map(s => ({ s }))
    for (let i = 0; i < NB; i++) {
      let s = (i + 0.5) * BAY
      for (const c of CUM) if (Math.abs(c - s) < 0.9) s = c + (s < c ? -0.9 : 0.9)
      if (s > a + 1.5 && s < b - 1.5) ev.push({ s: s + 0.6, aisle: true })
    }
    ev.sort((x, y) => x.s - y.s)
    for (const e of ev) { if (e.aisle) cuts[ss.length - 1] = e.s - 1.2; ss.push(e.s) }
    ss.push(b)
    return { ss, cuts }
  }
  const lower: Sec = s => {
    const { q, go, rows } = sectionPen(detail), w = wallAt(s)
    go(w, 0, 'green'); go(w, 2.2, detail ? 'green' : 'seats')
    if (detail) { go(w + 0.25, 2.2, 'green'); go(w + 0.25, 1.8, 'seats') }
    if (detail) rows(w + 0.25, 1.8, 7, 6.1, 7, 1, 2)
    else q[q.length - 1].tier = 1
    go(7, 6.1, 'steel'); go(7, 0, 'steel')
    return q
  }
  const upper: Sec = () => {
    const { q, go, rows } = sectionPen(detail)
    go(6.9, 0, 'steel'); go(6.9, 9.4, 'steel')
    if (detail) { go(2.2, 9.4, 'steel'); go(2.2, 10.5, 'grey'); go(3.6, 10.5, 'glass'); go(3.6, 13.2, 'steel'); go(0, 13.2, 'steel'); go(0, 14.7, 'glass'); go(0, 15.8, 'steel'); go(0, 17.2, 'grey'); go(0.3, 17.2, 'steel'); go(0.3, 16.25, 'seats') }
    else { go(3.6, 9.4, 'glass'); go(3.6, 13.2, 'steel'); go(0, 13.2, 'steel'); go(0, 16.4, 'seats') }
    if (detail) rows(0.3, 16.25, 11.4, 21.75, 4, 2)
    if (detail) go(11.4, 21.8, 'grey'); else q[q.length - 1].tier = 2
    go(14.5, 21.8, 'grey')
    if (detail) go(14.5, 22.9, 'grey')
    else go(14.5, 23.2, 'seats')
    if (detail) rows(14.5, 22.9, 23.2, 28.2, 4, 3)
    go(23.2, 28.2, 'steel')
    if (detail) go(23.2, 29.2, 'steel')
    go(23.5, detail ? 29.2 : 28.2, 'lime'); go(23.5, 27.4, 'lime')
    // the deck's sloping underside and the open concourse behind and under it
    go(17.6, 24.4, 'lime'); go(17.6, 21.8, 'grey')
    go(33, 21.8, 'steel')
    if (detail) { go(33, 22.9, 'steel'); go(33.15, 22.9, 'steel') }
    go(detail ? 33.15 : 33, 20.7, 'steel'); go(26, 20.7, 'steel'); go(26, 13.8, 'grey'); go(30.9, 13.8, 'lime'); go(30.9, 0, 'lime')
    return q
  }
  const lo = stations(S0, LEN - 0.2), up = stations(0, LEN)
  loft(p, lo.ss, lower, 'lime', at, outw, lo.cuts); loft(p, up.ss, upper, 'steel', at, outw, up.cuts)
  // the roof: grey metal, falling to the back, dark below
  const rf = [0, ...CUM.filter(c => c > 1 && c < LEN - 1), LEN]
  loft(p, rf, () => ([[18.3, 36.05, 'steel'], [18.3, 36.75, 'grey'], [30.2, 35.6, 'grey'], [31.8, 34.4, 'steel'], [31.6, 33.9, 'steel'], [30, 34.9, 'steel']] as [number, number, Mat][]).map(([d, z, m]) => ({ d, z, m })), 'steel')
  // press box
  const ps = [PS0, ...CUM.filter(c => c > PS0 + 1 && c < PS1 - 1), PS1]
  loft(p, ps, () => ([[20.6, 26.6, 'steel'], [20.6, 31.3, 'glass'], [20.6, 33.5, 'steel'], [20.6, 36.2, 'steel'], [30.6, 35.2, 'steel'], [30.6, 33.7, 'glass'], [30.6, 31.7, 'lime'], [30.6, 29.9, 'lime'], [23.4, 29.1, 'steel']] as [number, number, Mat][]).map(([d, z, m]) => ({ d, z, m })), 'steel')
  for (let i = 0; i <= NB; i++) {
    const s = Math.min(LEN - 0.4, Math.max(0.4, i * BAY)), o = outw(s), side = unit(cross(UP, o)), pt = (d: number, z: number) => at(s, d, z)
    if (!detail && i % 4) continue
    const c = pt(32.2, 0), t = pt(28.4, 0)
    post(p.steel, c[0], c[1], 0, 21, detail ? 0.35 : 0.5, side, detail ? 0.35 : 0.5, detail ? '' : '-2+2')
    if (s < PS0 || s > PS1) post(p.steel, t[0], t[1], 21.6, 35.3, detail ? 0.3 : 0.5, side, detail ? 0.3 : 0.5, detail ? '' : '-2+2')
    if (!detail) continue
    // struts: forward to the roof's front, back to the bracket on its edge
    if (s < PS0 || s > PS1) bar(p.steel, pt(28.3, 30.1), pt(20.3, 36.3), 0.2, 0.25, '-0+0')
    else for (const z of [31.3, 33.9]) bar(p.steel, pt(30.75, z - 0.9), pt(30.75, z + 0.4), 0.35, 0.15)
    chain(p.steel, [pt(28.6, 26.5), pt(32.5, 34.5), pt(30.4, 36)], side, 0.25, 0.28)
    bar(p.steel, pt(23.8, 28), pt(28.4, 23), 0.18, 0.2, s < PS0 || s > PS1 ? '-0+0' : '-0')
    if (i === NB) continue
    // arched trusses under the concourse
    const s1 = Math.min(LEN - 0.4, (i + 1) * BAY), h = 4
    chain(p.steel, Array.from({ length: h + 1 }, (_, x) => at(mix(s, s1, x / h), 32.2, 16.2 + 4 * Math.sin((x / h) * Math.PI) ** 0.7)), outw((s + s1) / 2), 0.16, 0.2)
  }
  if (!detail) return
  // glazing bars of the press box, and the portals in the upper seats
  for (let i = 0; i < NB * 2; i++) {
    const s = (i + 0.5) * BAY / 2, side = unit(cross(UP, outw(s)))
    if (s > PS0 + 1 && s < PS1 - 1) { const b = at(s, 20.6, 0); post(p.steel, b[0], b[1], 31.2, 33.6, 0.14, side, 0.18, '') }
    if (i % 2 || i >= NB * 2 - 1) continue
    const m = (i / 2 + 1) * BAY
    if (m > LEN - 4 || CUM.some(c => Math.abs(c - m) < 1.8)) continue
    const oo = outw(m), sd = unit(cross(UP, oo)), c = at(m, 16.2, 23.4)
    box(p.lime, c, [sd, oo, UP], [1.8, 1.85, 1.2]); box(p.glass, add(at(m, 14.32, 22.95), [0, 0, 0]), [sd, oo, UP], [0.75, 0.09, 1])
  }
}

/** Plain capitals (as on the Dodgers' boards), with the letters that alphabet lacks. */
function word(t: string, gap: number) {
  const pen = new Pen()
  let u = 0
  for (const c of t) {
    const p = new Pen(), l = (...q: XY[]) => { p.moveTo(q[0]); q.slice(1).forEach(r => p.lineTo(r)) }
    let w = 0.62
    if (c === 'H') { l([0, 0], [0, 1]); l([0.62, 0], [0.62, 1]); l([0, 0.5], [0.62, 0.5]) }
    else if (c === 'N') l([0, 0], [0, 1], [0.62, 0], [0.62, 1])
    else if (c === 'K') { l([0, 0], [0, 1]); l([0.55, 1], [0.05, 0.42]); l([0.2, 0.6], [0.58, 0]) }
    else if (c === 'P') { p.moveTo([0, 0]).lineTo([0, 1]).lineTo([0.3, 1]).arc([0.3, 0.72], -Math.PI, 6).lineTo([0, 0.44]); w = 0.58 }
    else { const g = caps(c, 0); p.add(g.pen); w = g.w }
    pen.add(p, u); u += w + gap
  }
  return { pen, w: u - gap }
}

const mix3 = (a: V3, b: V3, t: number) => add(mul(a, 1 - t), mul(b, t))
/** World-series band on the press box's face: "WORLD SERIES CHAMPIONS" and the five years (June 2024). */
function champions(p: P) {
  const t = word('WORLD SERIES CHAMPIONS', 0.3), k = 1.05
  // seen from the field the reader's right is toward larger s
  const place = (s0: number, scale: number) => (u: number, v: number, w: number): V3 => at(s0 + u * scale, 20.6 - w, 29 + v * scale)
  strokes(p.lime, t.pen.paths, { width: 0.2, depth: 0.09, place: place(PS0 + 2, k) })
  let s = PS0 + 4 + t.w * k + 1.5
  for (const y of ['1909', '1925', '1960', '1971', '1979']) {
    // a swallow-tailed pennant with the year cut dark into it
    const e0 = at(s, 20.6, 28.95), e1 = at(s + 3, 20.6, 28.95), o: V3 = unit(cross(sub(e0, e1), UP)), g: XY[] = [[0, 0], [3, 0.12], [2.5, 0.6], [3, 1.08], [0, 1.2]], sg = dot(o, outw(s)) > 0 ? -1 : 1
    // flat, on the chord of the curved face
    const f = (u: number, v: number, w: number): V3 => add(add(mix3(e0, e1, u / 3), mul(o, sg * w)), [0, 0, v])
    for (const [i, j, l] of earclip(g)) tri(p.lime, f(...g[i], 0.08), f(...g[j], 0.08), f(...g[l], 0.08), mul(o, sg))
    g.forEach((q, i) => { const r = g[(i + 1) % g.length], c: XY = [1.3, 0.6]; const m = sub(f((q[0] + r[0]) / 2, (q[1] + r[1]) / 2, 0), f(...c, 0)); quad(p.lime, f(...q, -0.2), f(...r, -0.2), f(...r, 0.08), f(...q, 0.08), i === 1 ? f(...r, 0).map((x, h) => x - f(...q, 0)[h] + m[h]) as V3 : m) })
    strokes(p.steel, digits(y).paths, { width: 0.13, depth: 0.15, place: (u, v, w) => f(0.3 + u * 0.72, 0.25 + v * 0.7, w) })
    s += 4.6
  }
}
/** Numerals of cap height 1 for the pennants. */
function digits(t: string) {
  const pen = new Pen(), T = Math.PI
  let u = 0
  for (const c of t) {
    const d = new Pen()
    if (c === '0') d.circle([0.25, 0.5], 0.25, 0.5, 10)
    if (c === '1') d.moveTo([0.1, 0.8]).lineTo([0.3, 1]).lineTo([0.3, 0])
    if (c === '2') d.moveTo([0, 0.75]).arc([0.25, 0.75], -T, 5).lineTo([0, 0]).lineTo([0.52, 0])
    if (c === '5') d.moveTo([0.5, 1]).lineTo([0.05, 1]).lineTo([0, 0.55]).cubicTo([0.3, 0.75], [0.6, 0.5], [0.5, 0.2], 4).quadTo([0.3, -0.1], [0, 0.1], 3)
    if (c === '6') { d.circle([0.25, 0.28], 0.25, 0.28, 8); d.moveTo([0.42, 1]).quadTo([0, 0.7], [0, 0.28], 3) }
    if (c === '7') d.moveTo([0, 1]).lineTo([0.5, 1]).lineTo([0.15, 0])
    if (c === '9') { d.circle([0.25, 0.72], 0.25, 0.28, 8); d.moveTo([0.5, 0.72]).quadTo([0.5, 0.3], [0.1, 0], 3) }
    pen.add(d, u); u += c === '1' ? 0.6 : 0.78
  }
  return pen
}

/**
 * "PNC PARK" as on the signs: a bracketed slab-serif capital alphabet, cap
 * height 1, traced from the 2020 (entrance) and 2018 (river) photos.
 */
function pnc(c: string): { pen: Pen, w: number } {
  const p = new Pen(), T = Math.PI
  const l = (...q: XY[]) => { p.moveTo(q[0]); q.slice(1).forEach(r => p.lineTo(r)) }
  const foot = (x: number, r = 0.15) => l([x - r, 0.05], [x + r, 0.05]), head = (x: number, r = 0.15) => l([x - r, 0.95], [x + r, 0.95])
  switch (c) {
    case 'P': l([0.15, 0.05], [0.15, 0.95]); foot(0.15); p.moveTo([0, 0.95]).lineTo([0.4, 0.95]).arc([0.4, 0.7], -T, 6).lineTo([0.15, 0.45]); return { pen: p, w: 0.68 }
    case 'N': l([0.15, 0.05], [0.15, 0.95], [0.65, 0.05], [0.65, 0.95]); foot(0.15); head(0.65); l([0, 0.95], [0.15, 0.95]); return { pen: p, w: 0.8 }
    case 'C': p.moveTo([0.66, 0.72]).lineTo([0.62, 0.85]).cubicTo([0.4, 1.02], [0.08, 0.95], [0.08, 0.5], 5).cubicTo([0.08, 0.05], [0.4, -0.02], [0.66, 0.2], 5); l([0.66, 0.98], [0.66, 0.7]); return { pen: p, w: 0.72 }
    case 'A': l([0.12, 0.05], [0.4, 0.95], [0.68, 0.05]); foot(0.12, 0.12); foot(0.68, 0.12); l([0.22, 0.33], [0.58, 0.33]); return { pen: p, w: 0.8 }
    case 'R': l([0.15, 0.05], [0.15, 0.95]); foot(0.15); p.moveTo([0, 0.95]).lineTo([0.4, 0.95]).arc([0.4, 0.72], -T, 6).lineTo([0.15, 0.49]); l([0.4, 0.49], [0.62, 0.05], [0.76, 0.05]); return { pen: p, w: 0.76 }
    default: l([0.15, 0.05], [0.15, 0.95]); foot(0.15); head(0.15); l([0.62, 0.95], [0.17, 0.42]); l([0.3, 0.58], [0.64, 0.05]); head(0.62, 0.12); foot(0.64, 0.14); return { pen: p, w: 0.78 }
  }
}

// ---------------------------------------------------------------------------
// The limestone base: blocks from the lidar's plan and heights (above the
// field); the inner edges run in under the stand.
const NORTH: XY = [0.9715, 0.237] // along General Robinson Street
const BLOCKS: { g: XY[], z: number, par?: number }[] = [
  { g: [[-97, 68.8], [-60.4, 77.6], [-57.5, 64], [-78, 48], [-85.5, 53], [-92, 60.5]], z: 13.3 },
  { g: [[-46.8, 81], [-31.2, 84.8], [-28.4, 72], [-44, 68]], z: 13.3 },
  { g: [[-31.2, 84.6], [-25.6, 86], [-22.6, 73], [-28.4, 72]], z: 9 },
  { g: [[-25.6, 86.2], [-4.6, 91.3], [-1.5, 78.5], [-22.6, 73]], z: 13.3 },
  { g: [[11.4, 95.2], [30.6, 99.8], [33.8, 87], [14.5, 82.5]], z: 13.3 },
  { g: [[30.6, 99.6], [37, 101.2], [40.2, 89], [33.8, 87]], z: 9 },
  { g: [[37, 101.4], [83.6, 112.3], [93.5, 70.5], [86, 73], [80, 88], [66, 93.5], [57, 91], [40.2, 89]], z: 13.4 },
  { g: [[80, 87.8], [86, 73], [84, 71], [60, 86.5], [57, 91], [66, 93.3]], z: 8.9 },
  { g: [[-120.4, 31], [-90, 32.5], [-88, 20.5], [-116.8, 19]], z: 13.4 },
  { g: [[-116.6, 19], [-88, 20.5], [-88, 10.4], [-114.9, 10.4]], z: 8.7 },
  { g: [[-114.9, 10.4], [-88, 10.4], [-86.5, -3], [-104, -6.4], [-111, -5.6]], z: 13.3 },
  { g: [[-108.7, -17], [-86, -12.4], [-80, -26], [-104.6, -30.4]], z: 13.4 },
  { g: [[-109.3, -31], [-95.4, -30.2], [-92, -47.5], [-105, -49]], z: 13.5 },
  { g: [[-101.7, -55], [-90, -53.3], [-81.7, -75.4], [-85.8, -85], [-97.5, -81.7]], z: 13.5 },
  { g: [[-105, -48.6], [-90, -29], [-80, -26], [-56, -84], [-62, -102], [-77.5, -107], [-79.5, -96], [-86.6, -85.4], [-97.3, -81.3]], z: 9 },
  { g: [[-85.8, -40], [-73, -36], [-62, -62], [-76.7, -62.5]], z: 13.5 },
  { g: [[-75.8, -92.5], [-65, -92], [-64, -101.5], [-74.6, -102.5]], z: 11.7 },
  { g: [[-70.5, -76.5], [-60.5, -72], [-46, -89.5], [-57.5, -97], [-68.5, -80]], z: 16.5 },
]
/** An arched or square opening on a wall: dark panel 0.1 m proud, closed. */
function opening(p: Part, c: XY, u: XY, out: XY, w: number, z0: number, z1: number, rise = 0, segs = 6) {
  const g: XY[] = [[-w / 2, z0], [w / 2, z0], [w / 2, z1 - rise]]
  if (rise) for (let i = 1; i < segs; i++) { const a = (Math.PI * i) / segs; g.push([(w / 2) * Math.cos(a), z1 - rise + rise * Math.sin(a)]) }
  g.push([-w / 2, z1 - rise])
  const f = (q: XY, k: number): V3 => [c[0] + u[0] * q[0] + out[0] * k, c[1] + u[1] * q[0] + out[1] * k, q[1]], o: V3 = [out[0], out[1], 0], mz = (z0 + z1) / 2
  for (let i = 1; i < g.length - 1; i++) tri(p, f(g[0], 0.1), f(g[i], 0.1), f(g[i + 1], 0.1), o)
  g.forEach((a, i) => { const b = g[(i + 1) % g.length], m: XY = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2 - mz]; quad(p, f(a, -0.05), f(b, -0.05), f(b, 0.1), f(a, 0.1), [u[0] * m[0], u[1] * m[0], m[1]]) })
}
/** Two rows on a street front: big arches below, small square windows above. */
function front(p: P, a: XY, b: XY, detail: boolean, pitch = 7.6, top = 10.9, z0 = 3.7) {
  const L = Math.hypot(b[0] - a[0], b[1] - a[1]), u: XY = [(b[0] - a[0]) / L, (b[1] - a[1]) / L], out: XY = [-u[1], u[0]]
  const n = Math.max(1, Math.round((L - 2) / (detail ? pitch : pitch * 1.9))), P0 = (t: number): XY => [a[0] + u[0] * t, a[1] + u[1] * t]
  for (let i = 0; i < n; i++) opening(p.glass, P0(1 + ((i + 0.5) * (L - 2)) / n), u, out, (L - 2) / n * 0.66, z0, 7.4, 1.7, detail ? 6 : 3)
  if (!detail) return
  const m = Math.round((L - 2) / 5.8)
  for (let i = 0; i < m; i++) opening(p.glass, P0(1 + ((i + 0.5) * (L - 2)) / m), u, out, 1.15, top - 1.3, top)
}
/** A curved metal roof across a stair tower. */
function vault(p: P, c: V3, u: V3, v: V3, hu: number, hv: number, rise: number, n: number, end: Mat) {
  const X = (i: number, z = 0): [number, number] => { const a = Math.PI * (0.15 + (0.7 * i) / n); return [-Math.cos(a) / Math.cos(Math.PI * 0.15) * hu, ((Math.sin(a) - Math.sin(Math.PI * 0.15)) / (1 - Math.sin(Math.PI * 0.15))) * rise + z] }
  const f = (q: [number, number], s: number): V3 => add(add(add(c, mul(u, q[0])), mul(v, s * hv)), [0, 0, q[1]])
  for (let i = 0; i < n; i++) {
    const a = X(i), b = X(i + 1), m = (a[0] + b[0]) / 2
    quad(p.grey, f(a, -1), f(b, -1), f(b, 1), f(a, 1), add(mul(u, m / hu * 0.5), UP))
    quad(p.steel, f([a[0], a[1] - 0.4], -1), f([b[0], b[1] - 0.4], -1), f([b[0], b[1] - 0.4], 1), f([a[0], a[1] - 0.4], 1), add(mul(u, -m / hu * 0.5), [0, 0, -1]))
    for (const s of [-1, 1]) {
      quad(p[end], f([a[0], a[1] - 0.4], s), f([b[0], b[1] - 0.4], s), f(b, s), f(a, s), mul(v, s))
    }
  }
  for (const i of [0, n]) { const a = X(i); quad(p[end], f([a[0], a[1] - 0.4], -1), f([a[0], a[1] - 0.4], 1), f(a, 1), f(a, -1), mul(u, i ? 1 : -1)) }
}
/** Stair and lift towers: a limestone shaft under a curved roof, open flights in steel beside it. */
function tower(p: P, c: XY, u: XY, hu: number, hv: number, z: number, detail: boolean, stair?: { c: XY, hu: number, hv: number, z: number }) {
  const U: V3 = [u[0], u[1], 0], V: V3 = [-u[1], u[0], 0], ax: [V3, V3, V3] = [U, V, UP]
  box(p.lime, [c[0], c[1], z / 2], ax, [hu, hv, z / 2], '-2', { key: '+2', part: p.grey })
  if (stair) vault(p, [c[0], c[1], z + 0.35], U, V, hu + 0.35, hv + 0.35, 1.5, detail ? 6 : 3, 'steel')
  if (!stair) return
  const q = stair
  box(p.steel, [q.c[0], q.c[1], q.z / 2 - 1], ax, [q.hu - 0.5, q.hv - 0.9, q.z / 2 - 1], '-2')
  vault(p, [q.c[0], q.c[1], q.z - 1.4], U, V, q.hu + 0.15, q.hv, 1.6, detail ? 5 : 2, 'steel')
  for (let h = 5.2; detail && h < q.z - 4; h += 4.1) {
    box(p.grey, [q.c[0], q.c[1], h], ax, [q.hu, q.hv, 0.2]); box(p.steel, [q.c[0], q.c[1], h + 0.75], ax, [q.hu + 0.1, q.hv + 0.1, 0.35])
  }
}
function base(p: P, detail: boolean) {
  for (const b of BLOCKS) block(p, b.g, 0, b.z, 'lime', 'grey', detail && b.z > 12 ? 0.75 : 0)
  // street fronts: General Robinson Street, Mazeroski Way
  front(p, [-96, 69.1], [-61, 77.5], detail); front(p, [-46.4, 81.1], [-31.8, 84.7], detail); front(p, [-25, 86.4], [-5, 91.2], detail)
  front(p, [12, 95.4], [30, 99.7], detail); front(p, [37.6, 101.6], [83, 112.2], detail, 7.6, 10.9, 4.2)
  front(p, [-111.1, -5.2], [-114.8, 10], detail); front(p, [-117, 19.4], [-120.2, 30.6], detail)
  front(p, [-104.8, -30], [-108.6, -17.4], detail); front(p, [-105.2, -48.6], [-109.2, -31.4], detail); front(p, [-97.6, -81.3], [-101.6, -55.4], detail)
  // stair towers (lidar)
  const W: XY = [0.978, 0.21]
  tower(p, [-50.3, 77.6], NORTH, 4.4, 6.2, 36.2, detail, { c: [-57, 76.2], hu: 2.3, hv: 5.8, z: 33.5 })
  tower(p, [6.2, 91], NORTH, 5, 6.3, 30, detail, { c: [-1.6, 89.1], hu: 2.7, hv: 5.5, z: 27 })
  tower(p, [-97.9, -5.8], [-W[1], W[0]], 4.6, 7.4, 30, detail, { c: [-96.4, -12.7], hu: 2.2, hv: 6.9, z: 26.5 })
  tower(p, [-69.7, -65], W, 5.4, 3.7, 30.2, detail)
  tower(p, [-67.4, -72.4], W, 5, 3.8, 20, detail)
  tower(p, [-50.8, -102], [0.645, -0.765], 4.6, 5.2, 29.4, detail, { c: [-46.2, -107.3], hu: 2.2, hv: 5, z: 25.5 })
}

const RW: XY = [-101, 46], RE: XY = [107, 49.1]
const pol = (c: XY, r: number, a: number, z: number): V3 => [c[0] + r * Math.cos((a * Math.PI) / 180), c[1] + r * Math.sin((a * Math.PI) / 180), z]
/** A rotunda: a ramp wound round an open middle, under an open octagonal dome of steel ribs. */
function rotunda(p: P, c: XY, seam: number, dir: 1 | -1, detail: boolean) {
  const z = (t: number) => 21.8 - 4.85 * t // t turns down from the concourse
  const N = 12, TN = 44
  if (detail) {
    const S: XY[] = [[12, -0.35], [12, 1.05], [12.18, 1.05], [12.18, 0], [16.62, 0], [16.62, 1.05], [16.8, 1.05], [16.8, -0.35]]
    const ring = (k: number) => S.map(([r, h]) => pol(c, r, seam + dir * k * (360 / N), Math.max(0.02, z(k / N) + h)))
    for (let k = 0; k < TN; k++) {
      const A = ring(k), B = ring(k + 1), mid = pol([0, 0], 1, seam + dir * (k + 0.5) * (360 / N), 0)
      S.forEach((a, i) => {
        const j = (i + 1) % 8, b = S[j], part = i === 3 || i === 7 ? p.grey : p.steel, h = (w: V3) => unit(add(mul(w, -(b[1] - a[1])), [0, 0, b[0] - a[0]]))
        const na = h(pol([0, 0], 1, seam + dir * k * (360 / N), 0)), nb = h(pol([0, 0], 1, seam + dir * (k + 1) * (360 / N), 0)), t = (x: V3, y: V3, z: V3, u: V3, v: V3, w: V3) => dot(cross(sub(y, x), sub(z, x)), h(mid)) > 0 ? part.tri(x, y, z, undefined, undefined, undefined, [u, v, w]) : part.tri(x, z, y, undefined, undefined, undefined, [u, w, v])
        t(A[i], B[i], B[j], na, nb, nb); t(A[i], B[j], A[j], na, nb, na)
      })
      if (k === 0 || k === TN - 1) {
        const R = k ? B : A, h = mul(pol([0, 0], 1, seam + dir * (k ? k + 1 : 0) * (360 / N) + (k ? 90 : -90) * dir, 0), 1)
        for (const [q, r, s] of earclip(S)) tri(p.steel, R[q], R[r], R[s], h)
      }
    }
    for (let i = 0; i < 8; i++) { const q = pol(c, 16.2, seam + 22.5 + i * 45, 0); post(p.steel, q[0], q[1], 0, z(dir > 0 ? (22.5 + i * 45) / 360 : (337.5 - i * 45) / 360) - 0.2, 0.28, UP[0] ? UP : [1, 0, 0], 0.28, '') }
  } else {
    const S: XY[] = [[16.8, 0], [16.8, 19.5], [12, 19.5], [12, 0]]
    for (let k = 0; k < N; k++) for (let i = 0; i < 3; i++) {
      const a0 = (k * 360) / N, a1 = ((k + 1) * 360) / N, m = pol([0, 0], 1, (a0 + a1) / 2, 0)
      quad(i === 1 ? p.grey : p.steel, pol(c, S[i][0], a0, S[i][1]), pol(c, S[i][0], a1, S[i][1]), pol(c, S[i + 1][0], a1, S[i + 1][1]), pol(c, S[i + 1][0], a0, S[i + 1][1]), i === 1 ? UP : mul(m, i ? -1 : 1))
    }
  }
  const E = 11.3
  for (let i = 0; i < 8; i++) {
    const a = 8 + i * 45, v = pol(c, E, a, 27.5)
    bar(p.steel, v, pol(c, E, a + 45, 27.5), 0.25, 0.35, '-0+0')
    post(p.steel, v[0], v[1], 0, detail ? 27.6 : 27.8, detail ? 0.28 : 0.4, [1, 0, 0], detail ? 0.28 : 0.4, '-2')
    if (!detail) { bar(p.steel, v, pol(c, 0, a, 30), 0.35, 0.4, '-0+0'); continue }
    bar(p.steel, pol(c, E, a, 23.2), pol(c, E, a + 45, 23.2), 0.16, 0.2, '-0+0')
    const T = (k: number): V3 => pol(c, E * Math.cos((k * Math.PI) / 8), a, 27.6 + 2.5 * Math.sin((k * Math.PI) / 8)), B = (k: number): V3 => pol(c, (E - 0.4) * Math.cos((k * Math.PI) / 8), a, 24 + 5 * Math.sin((k * Math.PI) / 8))
    const sd = pol([0, 0], 1, a + 90, 0), K = [0, 1, 2, 3, 4]
    chain(p.steel, K.map(T), sd, 0.16, 0.16); chain(p.steel, K.map(B), sd, 0.14, 0.14)
    for (let k = 0; k < 3; k++) { if (k) bar(p.steel, T(k), B(k), 0.1, 0.1, '-0+0') }
  }
}

/** The Home Plate entrance: a wall curved round the west rotunda between two piers, three gates, the sign. */
function entrance(p: P, detail: boolean) {
  const A0 = 101, A1 = 194, n = detail ? 12 : 5, H = 18.4
  for (let i = 0; i < n; i++) {
    const a = mix(A0, A1, i / n), b = mix(A0, A1, (i + 1) / n), m = pol([0, 0], 1, (a + b) / 2, 0)
    quad(p.lime, pol(RW, 19.2, a, 0), pol(RW, 19.2, b, 0), pol(RW, 19.2, b, H), pol(RW, 19.2, a, H), m)
    quad(p.lime, pol(RW, 17.7, a, 0), pol(RW, 17.7, b, 0), pol(RW, 17.7, b, H), pol(RW, 17.7, a, H), mul(m, -1))
    quad(p.lime, pol(RW, 19.2, a, H), pol(RW, 19.2, b, H), pol(RW, 17.7, b, H), pol(RW, 17.7, a, H), UP)
  }
  for (const a of [A0, A1]) quad(p.lime, pol(RW, 17.7, a, 0), pol(RW, 19.2, a, 0), pol(RW, 19.2, a, H), pol(RW, 17.7, a, H), pol([0, 0], 1, a + (a === A0 ? -90 : 90), 0))
  block(p, [[-111.8, 65.7], [-96.9, 69.2], [-95.6, 63.6], [-104.4, 63.6], [-110.3, 61.4]], 0, 17, 'lime', 'grey', detail ? 1 : 0)
  block(p, [[-123.2, 43], [-119.2, 43.6], [-118.4, 39], [-113.4, 32.6], [-120.2, 31.2]], 0, 17, 'lime', 'grey', detail ? 1 : 0)
  const dir = (a: number): { c: XY, u: XY, o: XY } => { const q = pol(RW, 19.2 * Math.cos((3.9 * Math.PI) / 180) + 0.16, a, 0), o = pol([0, 0], 1, a, 0); return { c: [q[0], q[1]], u: [o[1], -o[0]], o: [o[0], o[1]] } }
  for (const a of [133, 147.5, 162]) {
    const { c, u, o } = dir(a)
    opening(p.glass, c, u, o, 3.9, 3.6, 7.4, 1.5, detail ? 6 : 3)
    if (detail) for (const s of [-1, 1]) opening(p.glass, [c[0] + u[0] * s * 0.85, c[1] + u[1] * s * 0.85], u, o, 0.95, 9.6, 13)
  }
  if (!detail) return
  // the steel canopy over the gates
  for (let i = 0; i < 8; i++) {
    const a = 124 + i * 5.875, b = a + 5.875, m = pol([0, 0], 1, a + 3, 0)
    quad(p.steel, pol(RW, 19, a, 8.9), pol(RW, 19, b, 8.9), pol(RW, 21.9, b, 8.4), pol(RW, 21.9, a, 8.4), UP); quad(p.steel, pol(RW, 19, a, 8.4), pol(RW, 19, b, 8.4), pol(RW, 21.9, b, 7.9), pol(RW, 21.9, a, 7.9), [0, 0, -1])
    quad(p.steel, pol(RW, 21.9, a, 7.9), pol(RW, 21.9, b, 7.9), pol(RW, 21.9, b, 8.4), pol(RW, 21.9, a, 8.4), m)
  }
  for (const a of [124, 171]) quad(p.steel, pol(RW, 19, a, 8.4), pol(RW, 21.9, a, 7.9), pol(RW, 21.9, a, 8.4), pol(RW, 19, a, 8.9), pol([0, 0], 1, a + (a < 150 ? -90 : 90), 0))
  // "PNC PARK", its foot arched, on the curve (May 2020)
  const T = signWord(0.17), K = 8.6 / T.w
  const place = (u: number, v: number, w: number): V3 => { const x = (T.w / 2 - u) * K, y = v * K * (1 + 0.3 * ((2 * u) / T.w - 1) ** 2) - 0.75 * ((2 * u) / T.w - 1) ** 2; return pol(RW, 19.25 + w, 147.5 - (x / 19.3) * (180 / Math.PI), 14.7 + y) }
  // the wide outline folds over itself inside the tight bowls: turn those pieces of its front the right way out
  const wide = new Part(), front = 19.25 + 0.14 - 0.01
  strokes(wide, longer(T.pen.paths, 0.1), { width: 0.32, depth: 0.34, place: (u, v, w) => place(u, v, w - 0.2) })
  for (let i = 0; i < wide.pos.length; i += 9) {
    const [a, b, c] = [0, 3, 6].map((k): V3 => [wide.pos[i + k], -wide.pos[i + k + 2], wide.pos[i + k + 1]])
    const flatOn = [a, b, c].every(q => Math.hypot(q[0] - RW[0], q[1] - RW[1]) > front), n = cross(sub(b, a), sub(c, a))
    if (!flatOn || n[0] * (a[0] - RW[0]) + n[1] * (a[1] - RW[1]) > 0) p.grey.tri(a, b, c); else p.grey.tri(a, c, b)
  }
  strokes(p.steel, T.pen.paths, { width: 0.14, depth: 0.08, place: (u, v, w) => place(u, v, w + 0.142) })
}
/** Open strokes run on by e at both ends: the white outline round the blue. */
const longer = (paths: XY[][], e: number): XY[][] => paths.map(q => {
  const a = q[0], b = q[q.length - 1]
  if (Math.hypot(a[0] - b[0], a[1] - b[1]) < 1e-6) return q
  const go = (p: XY, f: XY): XY => { const l = Math.hypot(p[0] - f[0], p[1] - f[1]) || 1; return [p[0] + ((p[0] - f[0]) / l) * e, p[1] + ((p[1] - f[1]) / l) * e] }
  return [go(a, q[1]), ...q.slice(1, -1), go(b, q[q.length - 2])]
})
function signWord(gap: number, space = 0.45) {
  const pen = new Pen()
  let u = 0
  for (const c of 'PNC PARK') { if (c === ' ') { u += space; continue } const g = pnc(c); pen.add(g.pen, u); u += g.w + gap }
  return { pen, w: u - gap }
}

/** A light tower: four braced legs, a bank of lamps held out toward the infield (lidar places and tops). */
function lightTower(p: P, c: XY, top: number, detail: boolean, half = 3.75) {
  const g: V3 = unit([5 - c[0], 5 - c[1], 0]), t = unit(cross(UP, g)), Q = (a: number, w: number, z: number): V3 => [c[0] + t[0] * a + g[0] * w, c[1] + t[1] * a + g[1] * w, z]
  const h = 1.45, legs: XY[] = [[-h, -h], [h, -h], [h, h], [-h, h]]
  for (const [a, w] of legs) { const q = Q(a, w, 0); post(p.steel, q[0], q[1], 0, top - (detail ? 4.5 : 9), detail ? 0.24 : 0.42, t, detail ? 0.24 : 0.42, '-2') }
  const step = detail ? 9.5 : 21
  for (let z = 6, k = 0; z < top - 10; z += step, k++) legs.forEach(([a, w], i) => {
    const [b, x] = legs[(i + 1) % 4]
    bar(p.steel, Q(a, w, z), Q(b, x, z), detail ? 0.12 : 0.25, detail ? 0.12 : 0.25, '-0+0')
    if (detail && z + step < top - 8) bar(p.steel, k % 2 ? Q(a, w, z) : Q(b, x, z), k % 2 ? Q(b, x, z + step) : Q(a, w, z + step), 0.11, 0.11, '-0+0')
  })
  if (!detail) { box(p.steel, Q(0, 1.2, top - 5.4), [t, g, UP], [half, 1.2, 5.4]); box(p.lamp, Q(0, 2.42, top - 5.4), [t, g, UP], [half - 0.5, 0.08, 4.9]); return }
  for (const a of [-half, 0, half]) { const q = Q(a, 2, 0); post(p.steel, q[0], q[1], top - 11, top, 0.16, t, 0.16, '') }
  for (let r = 0; r < 5; r++) {
    const z = top - 10.2 + r * 2.15
    box(p.steel, Q(0, 2, z), [t, g, UP], [half, 0.22, 0.12])
    for (let i = 0; i < 3; i++) box(p.lamp, Q(((i + 0.5) / 3 - 0.5) * 2 * half * 0.97, 2.5, z + 0.7), [t, g, UP], [half / 3 - 0.14, 0.34, 0.62])
  }
}

/** A straight run of seats: a loft along the line a-b, d to its left-hand outside. */
function bank(p: P, a: XY, b: XY, out: XY, sec: Sec, cap: Mat, aisles: number, detail: boolean) {
  const L = Math.hypot(b[0] - a[0], b[1] - a[1]), l = Math.hypot(...out), o: V3 = [out[0] / l, out[1] / l, 0]
  const place = (s: number, d: number, z: number): V3 => [mix(a[0], b[0], s) + o[0] * d, mix(a[1], b[1], s) + o[1] * d, z]
  const ss = [0], cuts: number[] = []
  if (detail) for (let i = 1; i < aisles; i++) { cuts[ss.length - 1] = i / aisles - 0.55 / L; ss.push(i / aisles + 0.55 / L) }
  ss.push(1)
  loft(p, ss, sec, cap, place, () => o, cuts, () => o)
  return { place, o, u: unit([b[0] - a[0], b[1] - a[1], 0]), L }
}

/** Federal Street plaza: 3.4 m over the field in the lidar, lifted clear of the ground the map draws there. */
const PLAZA = 5.35
/** Where the grandstand's lower bowl ends on the left-field wall. */
const CORNER = ((q): XY => [q[0], q[1]])(at(LEN - 0.12, wallAt(LEN - 0.2), 0))
function outfield(p: P, detail: boolean) {
  // right field: the Clemente wall (21 ft), the seats over it, the walk behind them on its steel arches
  const A: XY = [-7.8, -90.2], B: XY = [56.3, -80.9]
  const rf = bank(p, A, B, [0.1436, -0.9896], () => {
    const { q, go, rows } = sectionPen(detail)
    go(0, 0, 'green'); go(0, 6.3, 'green')
    if (detail) { go(0.3, 6.3, 'green'); go(0.3, 5.8, 'seats'); rows(0.3, 5.8, 9.4, 11.2, 5, 1) } else go(0.3, 6.3, 'seats', 1)
    go(9.4, 11.2, 'grey'); go(11.6, 11.2, 'steel')
    if (detail) { go(11.6, 12.3, 'steel'); go(11.8, 12.3, 'steel') }
    go(detail ? 11.8 : 11.6, 9.9, 'steel'); go(6, 8.6, 'steel'); go(6, 3.2, 'grey'); go(11, 3.2, 'lime'); go(11, 0, 'lime')
    return q
  }, 'steel', 6, detail)
  const X = (m: number, d: number, z: number) => rf.place(m / rf.L, d, z)
  // six lattice pylons on the back of the walk
  for (let i = 0; i < 6; i++) {
    const m = 5 + i * 11.6
    if (!detail && i % 2) continue
    if (!detail) { const q = X(m, 11.2, 0); post(p.steel, q[0], q[1], 3, 17.8, 0.6, rf.u, 0.5, ''); continue }
    for (const a of [-0.65, 0.65]) { const q = X(m + a, 11.35, 0); post(p.steel, q[0], q[1], 3, 17.8, 0.16, rf.u, 0.16, '') }
    for (let z = 4, k = 0; z < 16; z += 2.3, k++) bar(p.steel, X(m + (k % 2 ? 0.65 : -0.65), 11.35, z), X(m + (k % 2 ? -0.65 : 0.65), 11.35, z + 2.3), 0.09, 0.09, '-0+0')
    if (i === 5) continue
    chain(p.steel, Array.from({ length: 5 }, (_, x) => X(m + (x / 4) * 11.6, 11.2, 6.4 + 3.2 * Math.sin((x / 4) * Math.PI))), rf.o, 0.13, 0.18)
  }
  if (detail) {
    // "PNC PARK" to the river, 3.7 m capitals, blue in white (May 2018)
    'PNC PARK'.replace(' ', '').split('').forEach((c, i) => {
      const m = [1.9, 9.4, 17.2, 31.9, 40.2, 48.4, 56.8][i], g = pnc(c)
      const place = (u: number, v: number, w: number) => X(m + (u - g.w / 2) * 3.7, 11.9 + w, 5.5 + v * 3.7)
      strokes(p.grey, longer(g.pen.paths, 0.11), { width: 0.4, depth: 0.2, place, back: true }); strokes(p.steel, g.pen.paths, { width: 0.2, depth: 0.2, place: (u, v, w) => place(u, v, w + 0.12) })
      for (const a of [-0.8, 0.8]) bar(p.steel, X(m + a, 11.7, 10), X(m + a, 11.95, 8.4), 0.08)
    })
  }
  // right-centre: seats behind the low wall
  bank(p, B, [81, -56.7], [0.7, -0.7143], () => {
    const { q, go, rows } = sectionPen(detail)
    go(0, 0, 'green'); go(0, 3, detail ? 'green' : 'seats')
    if (detail) { go(0.3, 3, 'green'); go(0.3, 2.1, 'seats'); rows(0.3, 2.1, 9, 4.9, 4, 1) } else q[q.length - 1].tier = 1
    go(9, 4.9, 'grey'); go(9.4, 4.9, 'lime'); go(9.4, 0, 'lime')
    return q
  }, 'lime', 4, detail)
  // left field: a low bank, a walk, the bleachers under the scoreboard
  const lfA: XY = [90.6, 27.2], lfB: XY = [100.5, -16.9], lo: XY = [0.9757, 0.219]
  bank(p, lfA, lfB, lo, () => {
    const { q, go, rows } = sectionPen(detail)
    go(0, 0, 'green'); go(0, 2.4, detail ? 'green' : 'seats')
    if (detail) { go(0.3, 2.4, 'green'); go(0.3, 1.9, 'seats'); rows(0.3, 1.9, 7, 3.6, 3, 1) } else q[q.length - 1].tier = 1
    go(7, 3.6, 'grey'); go(12, 3.6, 'lime'); go(12, 4.9, 'seats')
    if (detail) rows(12, 4.9, 24.6, 9, 6, 2); else q[q.length - 1].tier = 2
    go(24.6, 9, 'grey'); go(28.5, 9, 'steel'); go(28.5, 0, 'steel')
    return q
  }, 'lime', 5, detail)
  bank(p, CORNER, [90.4, 27.6], [0.517, 0.856], () => {
    const { q, go, rows } = sectionPen(detail)
    go(0, 0, 'green'); go(0, 2.4, detail ? 'green' : 'seats')
    if (detail) { go(0.3, 2.4, 'green'); go(0.3, 1.9, 'seats'); rows(0.3, 1.9, 8.5, 3.4, 3, 1) } else q[q.length - 1].tier = 1
    go(8.5, 3.4, 'lime'); go(8.5, 0, 'lime')
    return q
  }, 'lime', 3, detail)
  // batter's eye, bullpens, the wall across them
  const wall = (part: Part, a: XY, b: XY, z: number, r = 0.25) => { const u = unit([b[0] - a[0], b[1] - a[1], 0]); box(part, [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2, z / 2], [u, unit(cross(UP, u)), UP], [Math.hypot(b[0] - a[0], b[1] - a[1]) / 2, r, z / 2], '-2') }
  block(p, [[81.2, -56.5], [88, -64.2], [98.5, -49.4], [98.4, -45], [89.6, -45.4]], 0, 3, 'green', 'green')
  wall(p.green, [87.8, -64.4], [98.4, -49.4], 11, 0.9); wall(p.green, [98.4, -49.4], [98.2, -44.6], 11, 0.6)
  wall(p.green, [89.6, -45.4], [96, -19.4], 2.8); wall(p.green, [96, -19.4], [100.6, -17.2], 2.8); wall(p.green, [98.1, -44.6], [106.2, -42.7], 11.6, 0.6); wall(p.green, [106.2, -42.7], [108.4, -35], 6, 0.35); wall(p.green, [108.4, -35], [109.6, -31], 5.9); wall(p.green, [109.6, -31], [105.8, -18], 5.9)
  // the river walk's deck and the plaza (3.4 m), limestone to the river
  const deck: XY[] = [[-17, -108], [-12, -101], [-9.6, -101.5], [54.6, -92.2], [64, -84.6], [87.9, -63.6], [98.6, -49], [98.8, -44.6], [106.1, -46.2], [112.6, -45.8], [105.7, -55.4], [98.4, -70.3], [89.1, -80.9], [79.8, -88.4], [69.3, -94.3], [56.1, -98.5], [0.7, -112.2], [-27.7, -118.8]]
  block(p, deck, 0, 3.4, 'lime', 'grey')
  block(p, [[106.1, -46.2], [110.2, -31], [106.2, -18], [131.5, -20], [152.5, -15.5], [155.2, -32.2], [136.6, -36.6], [123.9, -39.9], [112.6, -45.8]], 0, PLAZA, 'lime', 'grey')
  if (detail) {
    const e = deck.slice(10)
    for (let i = 1; i < e.length; i++) { const a = e[i - 1], b = e[i], u = unit([b[0] - a[0], b[1] - a[1], 0]), o: V3 = [-u[1], u[0], 0]; box(p.lime, [(a[0] + b[0]) / 2 - o[0] * 0.3, (a[1] + b[1]) / 2 - o[1] * 0.3, 3.9], [u, o, UP], [Math.hypot(b[0] - a[0], b[1] - a[1]) / 2, 0.25, 0.55], '-2') }
  }
  // the arcade in the river wall
  const R: XY[] = [[-27.7, -118.8], [0.7, -112.2], [56.1, -98.5], [69.3, -94.3], [79.8, -88.4], [89.1, -80.9]]
  for (let i = 1; i < R.length; i++) {
    const a = R[i - 1], b = R[i], L = Math.hypot(b[0] - a[0], b[1] - a[1]), n = Math.floor(L / (detail ? 5.6 : 11)), u: XY = [(b[0] - a[0]) / L, (b[1] - a[1]) / L]
    for (let k = 0; k < n; k++) { const t = ((k + 0.5) / n) * L; opening(p.steel, [a[0] + u[0] * t, a[1] + u[1] * t], u, [u[1], -u[0]], detail ? 3.7 : 6, 0.25, 2.9, 1.3, detail ? 5 : 3) }
  }
  // the building along Federal Street behind the scoreboard
  const FB: XY[] = [[117.5, 35], [126.5, 45.2], [145.6, 49.8], [160, -11.8], [152.5, -15.5], [131, -20.2], [120.4, 27]]
  block(p, FB, 0, 13.3, 'lime', 'grey', detail ? 0.8 : 0)
  block(p, [[128, 31.5], [127, 44.6], [139, 47.5], [142, 34.5]], 13, 18, 'lime', 'grey'); block(p, [[137, -11.5], [138.4, -5.5], [152.6, -2.6], [153.8, -8.4]], 13, 16.6, 'lime', 'grey')
  block(p, [[124.6, 22], [133.4, 24], [139, -1], [130.2, -3]], 13, 16.8, 'steel', 'grey')
  front(p, [145.9, 48.4], [159.6, -10.4], detail, 7.2, 10.9, 4.8)
  // two light towers carry the scoreboard; its screen is that of the September 2025 photo
  const T0: XY = [118.6, 24.4], T1: XY = [129.8, -20]
  lightTower(p, T0, 55, detail, 3.4); lightTower(p, T1, 55, detail, 3.4)
  const bc: XY = [(T0[0] + T1[0]) / 2 + 1.4, (T0[1] + T1[1]) / 2 + 0.3], bu: V3 = unit([T1[0] - T0[0], T1[1] - T0[1], 0]), bo: V3 = [bu[1], -bu[0], 0], G = (a: number, w: number, z: number): V3 => [bc[0] + bu[0] * a + bo[0] * w, bc[1] + bu[1] * a + bo[1] * w, z]
  if (bo[0] > 0) throw new Error('scoreboard faces away')
  const n = detail ? 8 : 4, og: XY[] = [[-20.6, 18.4], [20.6, 18.4], [20.6, 30.2], [10, 30.2]]
  for (let i = 1; i < n; i++) { const a = (Math.PI * i) / n; og.push([10 * Math.cos(a), 30.2 + 3 * Math.sin(a)]) }
  og.push([-10, 30.2], [-20.6, 30.2])
  for (const [a, b, c] of earclip(og)) for (const w of [1.1, -1.1]) tri(p.steel, G(og[a][0], w, og[a][1]), G(og[b][0], w, og[b][1]), G(og[c][0], w, og[c][1]), mul(bo, w))
  og.forEach((a, i) => { const b = og[(i + 1) % og.length], d: XY = [b[0] - a[0], b[1] - a[1]]; quad(p.steel, G(a[0], -1.1, a[1]), G(b[0], -1.1, b[1]), G(b[0], 1.1, b[1]), G(a[0], 1.1, a[1]), add(mul(bu, d[1]), [0, 0, -d[0]])) })
  box(p.glass, G(0, 1.15, 24.2), [bu, bo, UP], [18.4, 0.1, 5.1])
  for (const a of detail ? [-19, -9.5, 0, 9.5, 19] : [-12, 0, 12]) { const q = G(a, -0.4, 0); post(p.steel, q[0], q[1], 8.8, 18.6, 0.4, bu, 0.4, ''); if (detail) bar(p.steel, G(a, -1, 29), G(a, -9, 13), 0.22, 0.3) }
  if (detail) {
    for (let a = -19; a < 18; a += 4.75) bar(p.steel, G(a, 0.2, 14.8), G(a + 4.75, 0.2, 18.5), 0.14, 0.14, '-0+0')
    bar(p.steel, G(-20, 0.2, 14.8), G(20, 0.2, 14.8), 0.2)
    // reader's right is -bu seen from the field? keep it explicit
    const T = signWord(0.16), K = 15.5 / T.w, sg = dot(cross(UP, bo), bu) > 0 ? 1 : -1
    const place = (u: number, v: number, w: number): V3 => { const x = (2 * u) / T.w - 1; return G(sg * x * 7.75, 0.2 + w, 32.9 - 1.7 * x * x + v * K * (1 + 0.16 * x * x)) }
    for (const x of [-6, -2, 2, 6]) bar(p.steel, G(x, 0, 31), G(x, 0, 33.6), 0.12)
    strokes(p.lime, T.pen.paths, { width: 0.22, depth: 1, place, back: true })
  }
  // foul poles (lidar), flagpoles, the barrel-roofed stall by the bullpens
  for (const [x, y] of [[74.6, 37.4], [10.6, -88.1]] as XY[]) {
    post(p.lime, x, y, 0, 30, detail ? 0.2 : 0.3, [1, 0, 0], detail ? 0.2 : 0.3, '')
    if (detail) { const w = unit([28 - x, -28 - y, 0]); box(p.lime, [x + w[0] * 0.75, y + w[1] * 0.75, 20], [w, unit(cross(UP, w)), UP], [0.6, 0.06, 9.5]) }
  }
  if (!detail) return
  for (const [x, y, z] of [[114.8, -22.5, 27], [113.6, -28, 31], [111.6, -34.5, 27]]) post(p.grey, x, y, PLAZA - 0.1, z, 0.14, [1, 0, 0], 0.14, '')
  for (const [a, w] of [[-3.3, -5], [3.3, -5], [-3.3, 5], [3.3, 5]]) { const q: XY = [119 + 0.97 * a + 0.2 * w, -29 + 0.2 * a - 0.97 * w]; post(p.steel, q[0], q[1], PLAZA - 0.1, 7.7, 0.15, [1, 0, 0], 0.15, '') }
  vault(p, [119, -29, 7.6], [0.97, 0.243, 0], [-0.243, 0.97, 0], 4, 6, 1.6, 5, 'steel')
}

/** Dugouts, their roofs lettered to be read from the seats (2014, 2017). */
function dugouts(p: P, detail: boolean) {
  for (const [a, b, t] of [[[-19.6, 22.4], [7.5, 28.6], 'PIRATES'], [[-23.8, -24.8], [-33.4, -2.6], 'WELCOME TO PNC PARK']] as [XY, XY, string][]) {
    const u = unit([b[0] - a[0], b[1] - a[1], 0]), h = Math.hypot(b[0] - a[0], b[1] - a[1]) / 2, m: XY = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]
    let o: V3 = [-u[1], u[0], 0]
    if (o[0] * (m[0] + 5) + o[1] * (m[1] - 5) < 0 && t !== 'PIRATES') o = mul(o, -1)
    const c: V3 = [m[0] + o[0] * 1.1, m[1] + o[1] * 1.1, 1.3]
    box(p.steel, c, [u, o, UP], [h, 1.7, 1.3], '-2')
    box(p.glass, [c[0] - o[0] * 1.73, c[1] - o[1] * 1.73, 2.13], [u, o, UP], [h - 0.4, 0.05, 0.36], '+1')
    box(p.steel, [c[0], c[1], 2.7], [u, o, UP], [h + 0.3, 1.9, 0.14])
    if (!detail) continue
    const w = word(t, 0.3), k = Math.min(1.7, (2 * h - 1.4) / w.w), r = unit(cross(mul(o, -1), UP))
    strokes(p.lime, w.pen.paths, { width: t === 'PIRATES' ? 0.2 : 0.18, depth: 0.09, place: (x, v, z) => { const q = add(c, add(mul(r, (x - w.w / 2) * k), mul(o, -(v - 0.5) * k))); return [q[0], q[1], 2.84 + z] } })
  }
}

export function build(detail: boolean) {
  const parts: P = { seats: new Part(), steel: new Part(), lime: new Part(), grey: new Part(), green: new Part(), glass: new Part(), lamp: new Part() }
  grandstand(parts, detail)
  if (detail) champions(parts)
  base(parts, detail)
  entrance(parts, detail)
  rotunda(parts, RW, 330, -1, detail)
  rotunda(parts, RE, 145, -1, detail)
  for (const c of [[-76, -36], [-60.8, -72], [-25.4, -115], [-20.6, 76], [18.8, 85.2]] as XY[]) lightTower(parts, c, 62.5, detail)
  outfield(parts, detail)
  dugouts(parts, detail)
  if (!detail) parts.steel.take(parts.seats) // the low model's six materials: the two navies share one
  return [
    { part: parts.seats, material: finish('pnc-navy', 0x4b566e) },
    { part: parts.steel, material: finish('pnc-steel', 0x3f5273) },
    { part: parts.lime, material: finish('pnc-limestone', 0xe3d4ab) },
    { part: parts.grey, material: finish('pnc-roof', 0xb9bfc3) },
    { part: parts.green, material: finish('pnc-green', 0x5c8468) },
    { part: parts.glass, material: windowVariant(3, 0x5b6b7d) },
    { part: parts.lamp, material: FLOODLIGHT },
  ]
}

if (import.meta.main) {
  for (const detail of [false, true]) {
    const parts = build(detail), triangles = parts.reduce((s, { part }) => s + part.triangles, 0)
    console.log(parts.map(({ part, material }) => `${material.name} ${part.triangles}`).join(', '))
    const glb = writeGlb('PNC Park', parts, { license: 'CC0-1.0', frame: 'Y up, -Z north, +X east, metres; origin at the ground anchor', bearing: 0, osm: 'relation/2947501', height: 62.5, elevation: 0 })
    const out = new URL(`../models/pit-pnc-park${detail ? '.detail' : ''}.glb`, import.meta.url).pathname
    await Bun.write(out, glb)
    console.log(`${out}: ${triangles} triangles, ${glb.length} bytes`)
    if (triangles > (detail ? 40000 : 6500) || glb.length > (detail ? 1.53e6 : 250000)) throw new Error('Budget exceeded')
  }
}
