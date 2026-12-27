/**
 * Seoul Olympic Stadium (서울올림픽주경기장, Jamsil Sports Complex, Songpa-gu;
 * architect Kim Swoo-geun, completed 29 September 1984): original
 * procedural geometry, CC0-1.0.
 * bun generators/seoul-olympic-stadium.ts
 * Writes the low model and its detail model, both from build().
 *
 * State shown: August/September 2022, the newest usable photos, before the
 *  renovation that began in August 2023. The press (July 2026) plans the
 *  reopening for March 2027 with about 60,000 seats and the outside kept:
 *  look at seats, decks and boards again then.
 *
 * Map frame: x east, y north, z up, metres. Anchor = area centroid of OSM
 * relation/20348235 (building=stadium, wikidata Q392086; outer ways
 * 1490290949 and 1490290950, inner way/1490290951), lng 127.0727668, lat
 * 37.5158310. Bearing 355.6: the long axis of the OSM inner ring.
 *
 * Evidence (all open):
 *  - Plan: OpenStreetMap contributors, ODbL 1.0. The outline is a
 *    superellipse, half axes 131.3 x 135.4 m, exponent 2.05 (0.75 m rms),
 *    round (2.85, 3.29). The relation's inner ring is the canopy's
 *    opening, not the edge of the stands; the arena floor's edge is the
 *    inner way of relation/16563392. Entrance ramp: way/408436815.
 *  - Photos, Wikimedia Commons (https://commons.wikimedia.org/wiki/File:<title>):
 *    "Seoul Sports Complex.jpg" (Seoul Institute, CC BY 4.0, 2020): south
 *    front, rings, ramp. "Seoul Aerial Shot 03.jpg" (Republic of Korea, CC
 *    BY-SA 2.0, 24 Aug 2022): canopy, seat pattern, gates. "Seoul Jamsil
 *    Main Stadium.jpg" (Jeong seolah, CC0, 18 Sep 2022). "2014-04-18
 *    15.08.40 종합운동장.jpg" and four more of that day (최광모, CC0): the
 *    tiers from the field. "서울올림픽 주경기장 (레울파크).jpg" (Kiyong2, CC BY-SA
 *    4.0): the front from the ramp. "蚕室 02.jpg" to "06.jpg" (MCFC795, CC
 *    BY-SA 4.0, 2018). "Olympic Stadium (5678222011).jpg" (InSapphoWeTrust,
 *    CC BY-SA 2.0, 1994). "View of the Seoul Sports Complex from the
 *    Jamsil Baseball Stadium.jpg" (Christophe95, CC BY-SA 4.0). "Toward
 *    Seoul Olympic Stadium.jpg" (Danleo, CC BY 2.5).
 *  - Heights: no published height was found. They come from cameras solved
 *    together against the OSM plan (piers, canopy edge, floor edge), so
 *    about 1 to 2 m either way: pier tips 28.5 m over the ends and 40.9 m
 *    over the sides, canopy edge 31 and 45.8 m. The same solution counts
 *    80 piers (76 and 84 fit clearly worse) and 40 gates in each tier.
 *  No commercial imagery, no 3D tiles.
 *
 * Seats: red on white in the lower tier, traced from the 2022 aerial for the
 *  east half; the west half is the same turned by 180 degrees, as the 2018
 *  photos show. Upper benches faded gold on the sides, dark green
 *  at the ends. No lettering on the fixed seats in any photo.
 *
 * Invented or simplified: rows are drawn in broad steps, about one for
 *  three or four real ones; ribs on the panels four to a bay; the
 *  concourse's cores and the boxes behind the middle balcony are plain
 *  dark blocks. Six materials are the limit, so white seats share the
 *  concrete, aisles the canopy, and the five rings take the blue, dark, red,
 *  gold and green of the building. Left out: the cauldron and flagpoles
 *  (they stand free), the tower beside the stadium, the raised decks round
 *  it, the running track, advertising, temporary stands.
 *
 * Terrain: the arena floor is one plain disc, 0.3 m up, for the map alone.
 *  Mapterhorn (z12 here, a surface model) has the stadium itself as a mound
 *  of about 40 m, and the map flattens the ground only under what a model
 *  covers: without the disc the mound would stand in the bowl. At exactly
 *  y = 0 it would flicker against the flattened ground.
 */
import { Part, writeGlb, type MaterialSpec, type V3 } from './mesh'
import { finish, FLOODLIGHT } from './palette'

const ID = 'seoul-olympic-stadium', BEARING = 355.6, ANCHOR: [number, number] = [37.515831, 127.0727668]
const CX = 2.85, CY = 3.29 // centre of the superellipse fitted to the OSM outline
const NP = 80 // piers
const RAD = Math.PI / 180, TAU = 2 * Math.PI

/** Polar radius of a superellipse with half-axes a (x), b (y), exponent e. */
const se = (f: number, a: number, b: number, e: number) =>
  Math.pow(Math.pow(Math.abs(Math.cos(f) / a), e) + Math.pow(Math.abs(Math.sin(f) / b), e), -1 / e)
const rTip = (f: number) => se(f, 132.8, 136.9, 2.05)
const rEdge = (f: number) => se(f, 91.5, 113.2, 2.0)
/** The arena floor's edge (OSM relation/16563392, inner way): an oval 6 m west of the bowl's centre. */
const rFloor = (f: number) => {
  let lo = 40, hi = 110
  for (let i = 0; i < 30; i++) {
    const r = (lo + hi) / 2, x = r * Math.cos(f) + 6.1, y = r * Math.sin(f) + 0.5
    if (Math.pow(Math.abs(x / 69.5), 2.25) + Math.pow(Math.abs(y / 92.7), 2.25) < 1) lo = r; else hi = r
  }
  return lo
}
/** 1 at the middle of the long sides, 0 at the ends: how the building's back rises. */
const S = (f: number) => Math.pow(Math.abs(Math.cos(f)), 2.24)
const up = (z: number, d: number) => (f: number) => z + d * S(f)
const zTip = up(28.5, 12.4), zBeamT = up(27.6, 12.2), zBeamB = up(26.0, 12.1)
const zPanT = up(25.0, 12), zPanB = up(18.3, 12), zUT = up(23.3, 12)
const zParT = up(12.3, 12), zParB = up(10.4, 12), zUFl = up(11.3, 12)
const zFB = up(10.2, 6.3), zFT = up(12.5, 6.2), zL2 = up(8.0, 5.5)
const zEdge = (f: number) => 31 + 14.8 * Math.pow(Math.abs(Math.cos(f)), 1.93)
const Z_WALL = 2.0, Z_L1 = 4.9, Z_X = 5.9
const F_L1 = 0.205, F_X = 0.235, F_L2 = 0.5, F_U = 0.515

/** Angles at equal steps along the outline: k = 0 is the bay of the rings, on the south axis; k + 0.5 is a pier. */
const ARC = (() => {
  const M = 7200, a: number[] = [0]
  let px = rTip(0), py = 0
  for (let i = 1; i <= M; i++) {
    const f = (i / M) * TAU, x = rTip(f) * Math.cos(f), y = rTip(f) * Math.sin(f)
    a.push(a[i - 1] + Math.hypot(x - px, y - py)); px = x; py = y
  }
  return (k: number) => {
    const L = ((((0.75 + k / NP) % 1) + 1) % 1) * a[M]
    let lo = 0, hi = M
    while (hi - lo > 1) { const m = (lo + hi) >> 1; if (a[m] <= L) lo = m; else hi = m }
    return ((lo + (L - a[lo]) / (a[hi] - a[lo])) / M) * TAU
  }
})()

const add = (a: V3, b: V3): V3 => [a[0] + b[0], a[1] + b[1], a[2] + b[2]]
const sub = (a: V3, b: V3): V3 => [a[0] - b[0], a[1] - b[1], a[2] - b[2]]
const mul = (a: V3, s: number): V3 => [a[0] * s, a[1] * s, a[2] * s]
const dot = (a: V3, b: V3) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2]
const crs = (a: V3, b: V3): V3 => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]]
const unit = (a: V3): V3 => mul(a, 1 / (Math.sqrt(dot(a, a)) || 1))
const at = (r: number, f: number, z: number): V3 => [CX + r * Math.cos(f), CY + r * Math.sin(f), z]

function tri(p: Part, a: V3, b: V3, c: V3, n: V3) {
  const g = crs(sub(b, a), sub(c, a))
  if (dot(g, g) < 1e-8) return
  if (dot(g, n) >= 0) p.tri(a, b, c); else p.tri(a, c, b)
}
function quad(p: Part, a: V3, b: V3, c: V3, d: V3, n: V3) { tri(p, a, b, c, n); tri(p, a, c, d, n) }

type Fn = (f: number) => number
type Ring = { p: V3[]; f: number[] }
/** The outward hint at angle f: hr along the radius, hz up. */
const dir = (f: number, hr: number, hz: number): V3 => [hr * Math.cos(f), hr * Math.sin(f), hz]
/** A closed band between two rings on the same directions. `p` may choose a part per cell. */
function band(p: Part | ((k: number) => Part), a: Ring, b: Ring, hr: number, hz: number) {
  const n = a.f.length
  // each cell's own normal, then the mean of its neighbours at the shared edge: smooth round the bowl, sharp across it
  const cell = a.f.map((f, i) => {
    const j = (i + 1) % n, g = unit(crs(sub(b.p[j], a.p[i]), sub(b.p[i], a.p[j])))
    return dot(g, dir(f, hr, hz)) < 0 ? mul(g, -1) : g
  })
  const N = cell.map((g, i) => unit(add(g, cell[(i + n - 1) % n])))
  for (let i = 0; i < n; i++) {
    const j = (i + 1) % n, q = typeof p === 'function' ? p(i) : p
    q.tri(a.p[i], a.p[j], b.p[j], undefined, undefined, undefined, [N[i], N[j], N[j]])
    q.tri(a.p[i], b.p[j], b.p[i], undefined, undefined, undefined, [N[i], N[j], N[i]])
  }
}
/** A closed band between rings on different directions, stitched so no crack is left. */
function stitch(p: Part, a: Ring, b: Ring, hr: number, hz: number) {
  const na = a.f.length, nb = b.f.length, f0 = a.f[0]
  const rel = (f: number) => (((f - f0) % TAU) + TAU) % TAU
  const A = a.f.map(rel)
  const o = b.f.map((f, i) => ({ d: rel(f), i })).sort((x, y) => x.d - y.d)
  const Fa = (i: number) => A[i % na] + TAU * Math.floor(i / na), Fb = (j: number) => o[j % nb].d + TAU * Math.floor(j / nb)
  const pb = (j: number) => b.p[o[j % nb].i]
  let i = 0, j = 0
  while (i < na || j < nb) {
    const h = dir(f0 + Fa(i), hr, hz)
    if (j >= nb || (i < na && Fa(i + 1) <= Fb(j + 1))) { tri(p, a.p[i % na], a.p[(i + 1) % na], pb(j), h); i++ }
    else { tri(p, a.p[i % na], pb(j), pb(j + 1), h); j++ }
  }
}
/** A solid box: centre c, half sizes along the unit vectors t and n, from height z0 to z1 (relative to c). */
function box(p: Part, c: V3, t: V3, n: V3, ht: number, hn: number, z0: number, z1: number, bottom = true) {
  const s: [number, number][] = [[-ht, -hn], [ht, -hn], [ht, hn], [-ht, hn]]
  const q = (i: number, z: number): V3 => add(add(c, mul(t, s[i][0])), add(mul(n, s[i][1]), [0, 0, z]))
  const N = [mul(n, -1), t, n, mul(t, -1)]
  for (let i = 0; i < 4; i++) { const j = (i + 1) % 4; quad(p, q(i, z0), q(j, z0), q(j, z1), q(i, z1), N[i]) }
  quad(p, q(0, z1), q(1, z1), q(2, z1), q(3, z1), [0, 0, 1])
  if (bottom) quad(p, q(0, z0), q(1, z0), q(2, z0), q(3, z0), [0, 0, -1])
}
type RZ = [number, number]
/** An upright plate of width w along direction f: `sec` lists its upper and lower edge points as (radius, height). */
function plate(p: Part, f: number, w: number, sec: [RZ, RZ][], ends: [boolean, boolean] = [true, true], lower = true, wedge = false) {
  const t: V3 = [-Math.sin(f), Math.cos(f), 0]
  const P = (q: RZ, s: number): V3 => add(at(q[0], f, q[1]), mul(t, (s * w) / 2))
  /** The lower edge point of section i; in a wedge both sides meet there, below the first section. */
  const L = (i: number, s: number) => P(sec[i][1], wedge && i ? 0 : s)
  const mid = (a: RZ, b: RZ): V3 => at((a[0] + b[0]) / 2, f, (a[1] + b[1]) / 2)
  for (let i = 0; i < sec.length - 1; i++) {
    const [u0, l0] = sec[i], [u1, l1] = sec[i + 1]
    for (const s of [-1, 1]) {
      const m = mul(t, s), N = [m, m, m], none = undefined // one normal for the whole side, so that its corners merge
      p.tri(L(i, s), L(i + 1, s), P(u1, s), none, none, none, N)
      p.tri(L(i, s), P(u1, s), P(u0, s), none, none, none, N)
    }
    const h = sub(mid(u0, u1), mid(l0, l1))
    quad(p, P(u0, -1), P(u0, 1), P(u1, 1), P(u1, -1), h)
    if (lower) quad(p, L(i, -1), L(i, 1), L(i + 1, 1), L(i + 1, -1), mul(h, -1))
  }
  const cap = (e: number, o: number) => quad(p, P(sec[e][0], -1), P(sec[e][0], 1), P(sec[e][1], 1), P(sec[e][1], -1), sub(mid(...sec[e]), mid(...sec[o])))
  if (ends[0]) cap(0, 1)
  if (ends[1]) cap(sec.length - 1, sec.length - 2)
}

/** Red seats of the lower tier (aerial of 24 Aug 2022, east half); the west half is the same turned by 180 degrees. */
const deg = (f: number) => { let d = f / RAD; while (d > 180) d -= 360; while (d <= -180) d += 360; return d }
const ramp = (x: number, a: number, b: number) => Math.max(0, Math.min(1, (x - a) / (b - a)))
const both = (one: (x: number) => boolean) => (d: number) => one(d) || one(d > 0 ? d - 180 : d + 180)
const red1 = (d: number, t: number) => both((x) => { // front block, t 0 at the pitch wall, 1 at the cross wall
  if (x >= 11 && x <= 119) return t > 0.5 + 0.2 * ramp(x, 95, 119)
  return x > 119 && x < 152 && Math.abs(t - (0.8 - 0.5 * ramp(x, 119, 152))) < 0.11
})(d)
const red2 = (d: number, t: number) => both((x) => { // rear block
  if (x >= -27 && x < 80) return t > 0.27 + 0.7 * ramp(x, 45, 80)
  return x < -27 && x > -64 && t > 0.42 && t < 0.57
})(d)
const goldSide = (d: number) => (d > -68 && d < 62) || d > 112 || d < -118

export function build(D: boolean) {
  const conc = new Part(), slate = new Part(), win = new Part(), lamp = new Part(), red = new Part(), green = new Part(), gold = new Part()
  const kP = Array.from({ length: NP }, (_, k) => ARC(k + 0.5)), kB = Array.from({ length: D ? NP : NP / 2 }, (_, k) => ARC(D ? k : 2 * k))
  const ring = (fs: number[], r: Fn, z: Fn): Ring => ({ f: fs, p: fs.map((f) => at(r(f), f, z(f))) })
  /** A ring on the piers' directions, o metres inside their tips. */
  const P = (o: number, z: Fn) => ring(kP, (f) => rTip(f) - o, z)
  /** The radius a fraction u of the way from the floor's edge to the pier tips. */
  const R = (u: number): Fn => (f) => rFloor(f) + (rTip(f) - rFloor(f)) * u
  const B = (r: Fn, z: Fn) => ring(kB, r, z)
  const c = (z: number): Fn => () => z
  const bayDeg = (i: number) => { const a = kB[i], b = kB[(i + 1) % kB.length]; return deg((a + b + (b < a ? TAU : 0)) / 2) }
  /** A raked tier in n steps; returns the ring of its last tread's back edge. */
  const tier = (r0: Fn, z0: Fn, r1: Fn, z1: Fn, n: number, mat: (i: number, d: number) => Part, riser?: Part) => {
    let last = B(r0, z0)
    for (let i = 0; i < n; i++) {
      const rr = (s: number): Fn => (f) => r0(f) + (r1(f) - r0(f)) * s, zz = (s: number): Fn => (f) => z0(f) + (z1(f) - z0(f)) * s
      const b = B(rr((i + 1) / n), zz((i + 1) / n)), m = (k: number) => mat(i, bayDeg(k))
      if (D) { // a sloped block of seats, then the step up behind it: the rows show from the pitch and from above
        const a = B(rr((i + 1) / n), zz((i + 0.72) / n))
        band(m, last, a, -0.5, 1)
        band(riser ?? m, a, b, -1, 0)
      } else {
        const a = B(rr(i / n), zz((i + 1) / n))
        band(m, last, a, -1, 0)
        band(m, a, b, 0, 1)
      }
      last = b
    }
    return last
  }

  // --- The arena floor: one plain disc 0.3 m up, only so that the map flattens its terrain in the bowl (see the header).
  const Z_FLOOR = 0.3, fl = B(rFloor, c(Z_FLOOR))
  fl.p.forEach((q, i) => tri(green, [CX, CY, Z_FLOOR], q, fl.p[(i + 1) % fl.p.length], [0, 0, 1]))

  // --- The lower bowl, a closed ring: pitch wall, front block, cross wall, rear block, the open concourse behind it, outer wall.
  const n1 = D ? 5 : 2, n2 = D ? 7 : 3, nU = D ? 9 : 3
  band(conc, fl, B(rFloor, c(Z_WALL)), -1, 0)
  const l1 = tier(rFloor, c(Z_WALL), R(D ? F_L1 : F_X), c(Z_L1), n1, (i, d) => (red1(d, (i + 0.5) / n1) ? red : conc))
  const x0 = D ? B(R(F_X), c(Z_L1)) : l1
  if (D) band(conc, l1, x0, 0, 1)
  band(conc, x0, B(R(F_X), c(Z_X)), -1, 0)
  const l2 = tier(R(F_X), c(Z_X), R(F_L2), zL2, n2, (i, d) => (red2(d, (i + 0.5) / n2) ? red : conc))
  const zLP: Fn = (f) => zL2(f) + 1
  if (D) {
    stitch(conc, l2, P(8.0, zL2), 0, 1)
    band(conc, P(8.0, zL2), P(8.0, zLP), -1, 0)
    band(conc, P(8.0, zLP), P(7.6, zLP), 0, 1)
  } else stitch(conc, l2, P(7.6, zLP), 0, 1)
  band(conc, P(7.6, zLP), P(7.6, c(0)), 1, 0)

  // --- The upper tier, a closed ring: fascia, benches, back wall and panels, the open storey under them, its parapet.
  const uFr = R(F_U + 0.012), uBk: Fn = (f) => rTip(f) - 6.4, fk: Fn = (f) => zFT(f) - 0.6
  const fb = B(R(F_U), zFB), ft = B(R(F_U), zFT), ft2 = B(uFr, zFT)
  band(conc, fb, ft, -1, 0)
  if (D) {
    band(conc, ft, ft2, 0, 1)
    band(conc, ft2, B(uFr, fk), 1, 0)
  }
  const u = tier(D ? uFr : R(F_U), D ? fk : zFT, uBk, zUT, nU, (_, d) => (goldSide(d) ? gold : green), slate)
  const zSof: Fn = (f) => zPanB(f) - 2.6
  if (D) {
    stitch(conc, u, P(5.2, zUT), 0, 1)
    band(conc, P(5.2, zUT), P(5.2, zPanT), -1, 0)
    band(conc, P(5.2, zPanT), P(3.5, zPanT), 0, 1)
  } else stitch(conc, u, P(3.5, zPanT), 0, 1)
  band(conc, P(3.5, zPanT), P(4.4, zPanB), 1, 0)
  band(win, P(4.4, zPanB), P(10.6, zSof), 0, -1)
  band(win, P(10.6, zSof), P(10.6, D ? zUFl : zParT), 1, 0)
  if (D) {
    band(conc, P(10.6, zUFl), P(7.0, zUFl), 0, 1)
    band(conc, P(7.0, zUFl), P(7.0, zParT), -1, 0)
  }
  band(conc, P(D ? 7.0 : 10.6, zParT), P(6.4, zParT), 0, 1)
  band(conc, P(6.4, zParT), P(6.9, zParB), 1, 0)
  stitch(conc, fb, P(6.9, zParB), 0, -1)
  /** The height of that slab's underside at radius r, direction f. */
  const zUnder = (r: number, f: number) => { const a = R(F_U)(f), b = rTip(f) - 6.9; return zFB(f) + ((zParB(f) - zFB(f)) * (r - a)) / (b - a) }

  // --- The beam that ties the piers over the open slot, and the canopy, both closed.
  band(conc, P(3.2, zBeamB), P(3.2, zBeamT), 1, 0)
  if (D) {
    band(conc, P(3.2, zBeamT), P(4.8, zBeamT), 0, 1)
    band(conc, P(4.8, zBeamT), P(4.8, zBeamB), -1, 0)
    band(conc, P(4.8, zBeamB), P(3.2, zBeamB), 0, -1)
  }
  // The low model's canopy runs straight out to the beam's face.
  const eave = D ? 4.4 : 3.2, zC0 = D ? up(27.3, 12.2) : zBeamT, zS0 = D ? up(26.7, 12.1) : zBeamB
  // The rounded edge, as (radius, height) from its middle, with the hint for the face that follows.
  const nose: [number, number, number, number][] = D
    ? [[2.4, 1.45, 0, 1], [0.4, 1.45, -0.5, 1], [-0.8, 0.75, -1, 0.4], [-1.3, -0.35, -1, -0.4], [-0.7, -1.4, -0.4, -1], [0.6, -1.9, 0, -1], [2.6, -1.7, 0, -1]]
    : [[2.4, 1.45, 0, 1], [0, 1.35, -1, 0.6], [-1.3, -0.3, -0.7, -1], [0.6, -1.9, 0, -1]]
  const zCan = (f: number, t: number) => { const a = zC0(f), b = zEdge(f) + 1.45; return a + (b - a) * Math.pow(t, D ? 0.82 : 1) }
  const rCan = (f: number, t: number) => { const a = rTip(f) - eave, b = rEdge(f) + 2.4; return a + (b - a) * t }
  const can = (t: number): Ring => ring(kP, (f) => rCan(f, t), (f) => zCan(f, t))
  const ts = D ? [0, 0.25, 0.5, 0.75, 1] : [0, 1]
  for (let i = 0; i + 1 < ts.length; i++) band(slate, can(ts[i]), can(ts[i + 1]), 0, 1)
  const nr = nose.map(([dr, dz]) => ring(kP, (f) => rEdge(f) + dr, (f) => zEdge(f) + dz))
  for (let i = 0; i + 1 < nr.length; i++) band(slate, nr[i], nr[i + 1], nose[i][2], nose[i][3])
  const s0 = ring(kP, (f) => rTip(f) - eave, zS0)
  band(slate, nr[nr.length - 1], s0, 0, -1)
  if (D) band(slate, s0, can(0), 1, 0)

  // --- Piers: thin fins that swell outward to their tips and carry on as the canopy's ribs.
  for (const f of kP) {
    const rt = rTip(f), zt = zTip(f)
    // share of the height down from the tip, outer face, inner face (metres inside the tip)
    const fin = D ? [[0, 0, 6.4], [0.2, 0.15, 6.4], [0.42, 1.0, 7.6], [0.68, 3.1, 9.4], [1, 6.4, 10.4]] : [[0, 0, 6.4], [0.38, 0.8, 7.2], [1, 6.4, 10.4]]
    plate(conc, f, 1.0, fin.map(([d, o, i], j) => [[rt - o, zt * (1 - d)], [rt - i, zt * (1 - d) - (j ? 0 : 0.25)]]), [true, false], true, !D)
    const n = 4
    const rib = (i: number, dz: number): RZ => { const t = 0.02 + (i / (D ? n : 1)) * 0.98; return [rCan(f, t), zCan(f, t) + dz] }
if (!D) { // in the low model a rib is a plain ridge
      const t: V3 = [-Math.sin(f), Math.cos(f), 0], a0 = rib(0, 0.75), a1 = rib(1, -0.05), b0 = rib(0, -0.3), b1 = rib(1, -0.3)
      const A = at(a0[0], f, a0[1]), E = at(a1[0], f, a1[1])
      for (const s of [-0.5, 0.5]) quad(slate, A, E, add(at(b1[0], f, b1[1]), mul(t, s)), add(at(b0[0], f, b0[1]), mul(t, s)), add(mul(t, s), [0, 0, 0.3]))
      continue
    }
    plate(slate, f, 0.55, Array.from({ length: n + 1 }, (_, i): [RZ, RZ] => [rib(i, 0.75), rib(i, -0.35)]), [false, true], false)
    // the girder under the canopy
    const a: RZ = [rt - 6, zS0(f)], b: RZ = [rEdge(f) + 2.6, zEdge(f) - 1.7]
    plate(slate, f, 0.5, [[[a[0], a[1] + 0.4], [a[0], a[1] - 0.45]], [[b[0], b[1] + 0.4], [b[0], b[1] - 0.45]]])
  }

  // --- Behind the rear block: the concourse's cores, with daylight between them.
  for (let k = D ? 1 : 4; k < NP; k += D ? 2 : 8) {
    const f = ARC(k), t: V3 = [-Math.sin(f), Math.cos(f), 0], n: V3 = [Math.cos(f), Math.sin(f), 0], r = R(0.68)(f)
    box(win, at(r, f, 0), t, n, D ? 3.0 : 13, 1.6, zL2(f) - 0.4, zUnder(r - 1.6, f) + 0.7, D)
  }

  // --- The Olympic rings over the south entrance, held clear of the piers: blue, black, red over yellow, green.
  {
    const f = ARC(0), n: V3 = [Math.cos(f), Math.sin(f), 0], t: V3 = [-Math.sin(f), Math.cos(f), 0]
    const base = at(rTip(f) + 0.35, f, 0), Q = D ? 28 : 10
    const rings: [Part, number, number, number][] = [[slate, -6.4, 25.8, 0], [win, 0, 25.8, 0], [red, 6.4, 25.8, 0], [gold, -3.2, 23.0, 0.6], [green, 3.2, 23.0, 0.6]]
    for (const [p, uu, z, o] of rings) {
      const V = (a: number, r: number, h: number): V3 => add(add(base, mul(t, uu + r * Math.cos(a))), add(mul(n, o + h), [0, 0, z + r * Math.sin(a)]))
      const r0 = D ? 2.42 : 2.3, r1 = 3.05
      for (let i = 0; i < Q; i++) {
        const a = (i / Q) * TAU, b = ((i + 1) / Q) * TAU, rad = (w: number, s: number): V3 => add(mul(t, s * Math.cos(w)), [0, 0, s * Math.sin(w)])
        quad(p, V(a, r0, 0.4), V(b, r0, 0.4), V(b, r1, 0.4), V(a, r1, 0.4), n)
        quad(p, V(a, r0, 0), V(b, r0, 0), V(b, r1, 0), V(a, r1, 0), mul(n, -1))
        for (const [r, sg] of [[r1, 1], [r0, -1]]) { // the rims, shaded round
          const na = rad(a, sg), nb = rad(b, sg)
          p.tri(V(a, r, 0), V(b, r, 0), V(b, r, 0.4), undefined, undefined, undefined, [na, nb, nb])
          p.tri(V(a, r, 0), V(b, r, 0.4), V(a, r, 0.4), undefined, undefined, undefined, [na, nb, na])
        }
      }
      for (const s of D ? [-1, 1] : [1]) { // stays back to the building
        const a = (o ? -Math.PI / 2 : Math.PI / 2) + s * (D ? 0.8 : 0.3), L = o + 0.35 + 4.4
        box(slate, add(V(a, 2.73, 0), mul(n, 0.1 - L / 2)), t, n, 0.14, L / 2, -0.14, 0.14)
      }
    }
  }

  // --- The scoreboard over the south-west end of the upper tier.
  {
    const f = -106 * RAD, n: V3 = [-Math.cos(f), -Math.sin(f), 0], t: V3 = [-Math.sin(f), Math.cos(f), 0], m = at(R(0.62)(f), f, 0)
    box(slate, m, t, n, 20.5, 1.3, 14.6, 28.6)
    box(win, add(m, mul(n, 1.3)), t, n, 19.7, 0.12, 16.2, 28.0)
    if (D) for (const s of [-13, 0, 13]) box(slate, add(add(m, mul(t, s)), mul(n, -5)), t, n, 0.4, 4.4, 23.5, 24.3)
  }

  // --- The broad entrance ramp in front of the rings (way/408436815), 6 m up to the concourse.
  {
    const hi: V3[] = [[-8.8, -128.0, 6.2], [24.4, -126.5, 6.2]], lo: V3[] = [[-4.6, -201.8, 0.12], [34.1, -198.7, 0.12]]
    const g = (v: V3): V3 => [v[0], v[1], 0]
    quad(conc, hi[0], hi[1], lo[1], lo[0], [0, 0, 1])
    quad(conc, g(lo[0]), g(lo[1]), lo[1], lo[0], [0, -1, 0])
    quad(conc, g(hi[0]), g(hi[1]), hi[1], hi[0], [0, 1, 0])
    quad(conc, g(hi[0]), g(lo[0]), lo[0], hi[0], [-1, 0, 0])
    quad(conc, g(hi[1]), g(lo[1]), lo[1], hi[1], [1, 0, 0])
    if (D) for (const i of [0, 1]) { // its parapets
      const s = i ? -1 : 1, A = hi[i], Z = lo[i], off = (v: V3, d: number, z: number): V3 => [v[0] + s * d, v[1], v[2] + z]
      const sec = (v: V3) => [off(v, 0.1, -0.1), off(v, 0.1, 0.9), off(v, 0.6, 0.9), off(v, 0.6, -0.1)]
      const a = sec(A), z = sec(Z), hs: V3[] = [[-s, 0, 0], [0, 0, 1], [s, 0, 0]]
      hs.forEach((h, k) => quad(conc, a[k], a[k + 1], z[k + 1], z[k], h))
      quad(conc, a[0], a[1], a[2], a[3], [0, 1, 0]); quad(conc, z[0], z[1], z[2], z[3], [0, -1, 0])
    }
  }
  for (const k of [-1, 0, 1]) { // the three entrances at its head
    const f = ARC(k), n: V3 = [Math.cos(f), Math.sin(f), 0], t: V3 = [-Math.sin(f), Math.cos(f), 0], o = at(rTip(f) - 7.6, f, 0)
    box(win, add(o, mul(n, 0.05)), t, n, 3.5, 0.25, 6.0, 9.5)
    if (D) {
      for (const s of [-3.6, 0, 3.6]) box(conc, add(o, mul(t, s)), t, n, 0.25, 0.7, 5.9, 9.6)
      box(conc, add(o, mul(n, 0.6)), t, n, 4.0, 1.5, 9.4, 10.0)
    }
  }

  // --- Floodlights in a row under the canopy's edge.
  if (D) for (let k = 0; k < NP; k++) for (const h of [-0.23, 0.23]) {
    const f = ARC(k + h), n: V3 = [Math.cos(f), Math.sin(f), 0], t: V3 = [-Math.sin(f), Math.cos(f), 0]
    box(lamp, at(rEdge(f) + 1.6, f, zEdge(f) - 1.7), t, n, 1.0, 0.45, -0.95, 0)
  }

  if (D) detail()

  function detail() {
    // Ribs on the panels between the piers, on the chord from pier to pier.
    for (let k = 0; k < NP; k++) {
      const fa = ARC(k - 0.5), fc = ARC(k + 0.5)
      const L = (f: number, o: number, z: Fn): V3 => at(rTip(f) - o, f, z(f))
      const [a0, a1, b0, b1] = [L(fa, 4.4, zPanB), L(fc, 4.4, zPanB), L(fa, 3.5, zPanT), L(fc, 3.5, zPanT)]
      const t0 = sub(a1, a0), t: V3 = mul(t0, 1 / Math.sqrt(dot(t0, t0))), f = ARC(k), n: V3 = [Math.cos(f), Math.sin(f), 0]
      const on = (s: number, h: number, w: number, d: number): V3 => {
        const lo = add(a0, mul(sub(a1, a0), s)), hi = add(b0, mul(sub(b1, b0), s))
        return add(add(lo, mul(sub(hi, lo), h)), add(mul(t, w), mul(n, d)))
      }
      for (let i = 0; i < 4; i++) {
        const s = 0.17 + i * 0.22, v = (w: number, h: number, d: number) => on(s, h, w * 0.38, d), X = 0.28, h0 = 0.03, h1 = 0.94
        quad(conc, v(-1, h0, X), v(1, h0, X), v(1, h1, X), v(-1, h1, X), n)
        for (const w of [-1, 1]) quad(conc, v(w, h0, X), v(w, h0, -0.1), v(w, h1, -0.1), v(w, h1, X), mul(t, w))
        quad(conc, v(-1, h1, X), v(1, h1, X), v(1, h1, -0.1), v(-1, h1, -0.1), [0, 0, 1])
        quad(conc, v(-1, h0, X), v(1, h0, X), v(1, h0, -0.1), v(-1, h0, -0.1), [0, 0, -1])
      }
    }
    // Purlins across the canopy.
    for (const tt of [0.25, 0.5, 0.75]) {
      const rr = (dr: number, dz: number) => ring(kP, (f) => rCan(f, tt) + dr, (f) => zCan(f, tt) + dz)
      band(slate, rr(-0.3, -0.3), rr(-0.3, 0.3), -1, 0)
      band(slate, rr(-0.3, 0.3), rr(0.3, 0.3), 0, 1)
      band(slate, rr(0.3, 0.3), rr(0.3, -0.3), 1, 0)
    }
    // Aisles, gates and the walls beside them, one gate for every second bay in both tiers.
    const aisle = (f: number, a: Fn, za: Fn, b: Fn, zb: Fn, n: number, s0 = 0, s1 = 1) => {
      const h = (zb(f) - za(f)) / n, q = (s: number): RZ => [a(f) + (b(f) - a(f)) * s, za(f) + (zb(f) - za(f)) * s]
      const [r0, z0] = q(s0), [r1, z1] = q(s1)
      const m: [RZ, RZ][] = [[[r0 - 0.1, z0 + 0.14], [r0 - 0.1, z0 - 0.1]], [[r1, z1 + 0.14], [r1, z1 - h]]]
      plate(slate, f, 1.5, m, [true, true], false)
    }
    for (let k = 0; k < NP; k++) {
      const f = ARC(k), d = deg(f)
      if (k % 2) { aisle(f, R(F_X), c(Z_X), R(F_L2), zL2, n2); continue }
      aisle(f, rFloor, c(Z_WALL), R(F_L1), c(Z_L1), n1, 0, 0.62)
      if (d < -118 || d > -94) { // none behind the scoreboard
        aisle(f, uFr, fk, uBk, zUT, nU, 0.3)
        gate(f, R(0.558)(f), R(0.66)(f), zFT(f) + 0.2, zFT(f) + 4.3, 2.9, 1.7)
      }
      gate(f, R(0.15)(f), R(0.3)(f), 3.2, 7.5, 2.7, 1.6)
      for (const s of [-1, 1]) {
        const g = ARC(k + s * 0.46), t: V3 = [-Math.sin(g), Math.cos(g), 0], n: V3 = [Math.cos(g), Math.sin(g), 0]
        box(conc, at(R(F_X)(g) + 0.1, g, 0), t, n, 1.9, 0.28, 4.7, 6.9)
      }
    }
    // The middle balcony between the tiers, along both sides, and the boxes behind it.
    for (const [a, b] of [[12, 28], [52, 68]]) {
      const fs = Array.from({ length: b - a + 1 }, (_, i) => ARC(a + i))
      const V = (w: number, z: Fn) => fs.map((f) => at(R(w)(f), f, z(f)))
      const zb: Fn = (f) => zFB(f) - 2.9, zt: Fn = (f) => zFB(f) - 1.2
      const loop = [V(0.508, zb), V(0.508, zt), V(0.6, zt), V(0.6, zb)], hs: [number, number][] = [[-1, 0], [0, 1], [1, 0], [0, -1]]
      loop.forEach((r, i) => { const q = loop[(i + 1) % 4]; for (let k = 0; k + 1 < fs.length; k++) quad(conc, r[k], r[k + 1], q[k + 1], q[k], dir(fs[k], ...hs[i])) })
      for (const [e, s] of [[0, 1], [fs.length - 1, -1]]) { const f = fs[e]; quad(conc, loop[0][e], loop[1][e], loop[2][e], loop[3][e], [s * Math.sin(f), -s * Math.cos(f), 0]) }
      for (let k = a; k < b; k++) {
        const f = ARC(k + 0.5), t: V3 = [-Math.sin(f), Math.cos(f), 0], n: V3 = [Math.cos(f), Math.sin(f), 0], r = R(0.565)(f)
        box(win, at(r, f, 0), t, n, 3.6, 0.6, zt(f) - 0.2, zUnder(r + 0.6, f) + 0.4)
      }
    }
    // The tribune of honour in the middle of the west side: a loggia over the rear block.
    const t: V3 = [0, 1, 0], n: V3 = [-1, 0, 0], o = at(R(0.455)(Math.PI), Math.PI, 0)
    box(conc, o, t, n, 8.6, 2.6, 7, 11.3)
    for (const s of [-1, 1]) box(conc, add(o, [0, s * 8.3, 0]), t, n, 0.35, 2.5, 11.1, 13.9)
    box(win, add(o, [-1.9, 0, 0]), t, n, 8.15, 0.4, 11.0, 13.7)
  }

  /** A gate into the stand: jambs and lintel round a dark opening set back inside, closed on every side. */
  function gate(f: number, r0: number, r1: number, z0: number, z1: number, wo: number, wi: number) {
    const t: V3 = [-Math.sin(f), Math.cos(f), 0], n: V3 = [Math.cos(f), Math.sin(f), 0], m = (r0 + r1) / 2, h = (r1 - r0) / 2
    for (const s of [-1, 1]) box(conc, add(at(m, f, 0), mul(t, (s * (wo + wi)) / 2)), t, n, (wo - wi) / 2, h, z0, z1, false)
    box(conc, at(m, f, 0), t, n, wi + 0.08, h - 0.08, z1 - 0.9, z1 - 0.04)
    box(win, at(m + 0.5, f, 0), t, n, wi + 0.16, h - 0.7, z0 + 0.1, z1 - 0.8, false)
  }

  return [
    { part: conc, material: finish('concrete', 0xe0dacd) },
    { part: slate, material: finish('canopy', 0x6a8298) },
    { part: win, material: { name: 'window', color: 0x4d5a68, roughness: 0.4 } },
    { part: lamp, material: FLOODLIGHT },
    { part: red, material: finish('seats-red', 0xc9434a) },
    { part: green, material: finish('field-green', 0x5b8468) },
    { part: gold, material: finish('benches-gold', 0xb59a50) },
  ] as { part: Part; material: MaterialSpec }[]
}

if (import.meta.main) {
  for (const [detail, file, maxTris, maxBytes] of [[false, `${ID}.glb`, 6500, 250_000], [true, `${ID}.detail.glb`, 40000, 1_500_000]] as const) {
    const parts = build(detail), tris = parts.reduce((n, { part }) => n + part.triangles, 0)
    const glb = writeGlb('Seoul Olympic Stadium', parts, { frame: 'Y up, -Z north, +X east; metres; ground anchor', anchor: ANCHOR, bearing: BEARING })
    console.log(`${file}: ${tris} triangles, ${glb.length} bytes`, parts.map(({ part, material }) => `${material.name} ${part.triangles}`).join(', '))
    if (process.env.TRY !== '1' && (tris > maxTris || glb.length > maxBytes)) throw new Error(`${file}: over budget`)
    await Bun.write(new URL(`../models/${file}`, import.meta.url).pathname, glb)
  }
}
