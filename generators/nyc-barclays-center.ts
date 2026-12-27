/**
 * Barclays Center (2012), Brooklyn: two ribbons of pre-rusted steel lattice
 * over a glass street front, parting to show a long slot of glass between
 * them, the planted roof swelling over the upper one, and the lower one
 * running out over the plaza at Flatbush and Atlantic as a canopy with an
 * oval oculus through it. Original procedural geometry, CC0-1.0.
 * bun generators/nyc-barclays-center.ts writes the low model and the .detail.glb.
 *
 * The plaza, the subway entrance's planted roof under the canopy with its
 * neon sculpture "You belong here", and the streets are not part of the
 * model.
 *
 * Frame: BEARING 15.5 (Atlantic Avenue), +x along Atlantic Avenue towards the
 * east-south-east, +y north-north-east, z up, metres. Origin = area centroid
 * of the OSM outline (relation/8610205, outer way/250992428): -73.97532637,
 * 40.68265278. z = 0 is the plaza, about 14 m NAVD88 in the lidar. The
 * ground falls 3 m to the east, so the model is written STREET higher, its
 * walls running down to y = 0; elevation 0.
 *
 * Signs. STYLE.md letters famous signs only; the arena's own name signs are
 * lettered here as an exception the user asked for (2026-12-26). All read
 * "BARCLAYS CENTER" beside the Barclays shield with its white eagle, lit
 * blue:
 * - on the canopy's visor over the plaza: capitals 2.24 m, 32 m long in all;
 * - on the lobby glass along Flatbush Avenue: capitals 1.75 m;
 * - at the far end of the Atlantic Avenue side, the same size, and a small
 *   one over the door by the canopy's leg (detail model only);
 * - across the planted roof in white, 76 m long with 6.35 m capitals, unlit,
 *   from the 2019 aerial, the newest open view of the roof from above.
 *   Nothing newer confirms it.
 * The letters are the outlines of the published wordmark; the shield and
 * eagle are traced from the Flatbush Avenue sign. Left out: what the screens
 * show, sponsors' names over the doors and shop signs. The screens (in the
 * oculus and behind the plaza glass) are blank and share the signs' blue.
 *
 * Evidence
 * - OSM relation/8610205: the outline of drum and canopy, and inner
 *   way/620716943, the oculus. Two low service annexes on the south-east are
 *   left out.
 * - Measured, USGS 3DEP lidar NY_NewYorkCity (flown 2014), 1 m, in this
 *   frame: the drum's plan; the crest by angle (24.5 m on the east, 27-30 m
 *   on the west, 33-34 m on the long sides); the roof, a fitted dome of 39.9
 *   m (0.4 m rms); the canopy's roof, 14 m at the drum and 16 m at the tip.
 * - Measured on photos with solved cameras: "Barclays Center - front
 *   view.jpg" (Bf0325, CC BY 4.0), 3 px: the visor (11 to 16 m), its sign,
 *   the oculus's lower edge and screen, the plaza glass and its screen;
 *   "Barclays Center - 2026 (55268559424).jpg" (Ajay Suresh, CC BY 4.0): the
 *   ribbons' edges and the slot along Atlantic Avenue, the leg by the plaza;
 *   "Barclays Center 17 January 2024.jpg" (Emabarto01, CC BY-SA 4.0): the
 *   Flatbush Avenue sign and ribbon. The lobby's corner is where two of them
 *   agree.
 * - The approved model's canopy tip rose to 23 m and its rim was near level
 *   at 25-28 m; both are corrected to these measurements. Plan, anchor and
 *   bearing are unchanged.
 * - USGS NAIP, 30 August 2019: the roof's lettering, the plan.
 * - Wordmark: "Barclays Center Brooklyn text logo.svg" (author unknown,
 *   Public domain).
 * - More photos (Wikimedia Commons): "Barclays Center from Flatbush.jpg"
 *   (Andrew nyr, CC BY-SA 4.0); "Barclays Center, Brooklyn New York,
 *   2023.jpg" (Weber Areiv, CC BY-SA 4.0); "Barclays Center
 *   (54458684337).jpg" (Eden, Janine and Jim, CC BY 2.0); "BarclayCenter-2
 *   (48034233762).jpg" (Ajay Suresh, CC BY 2.0); "Barclays Center main
 *   entrance night 2012-09-29.jpg" (Undeviginti, CC BY 3.0); "Barclays Center
 *   Rain Night.jpg" (Mikhail Kim, CC BY-SA 2.0).
 * - Published (Wikipedia): opened 2012, SHoP Architects and AECOM (Ellerbe
 *   Becket); the planted roof was added in 2015.
 *
 * Estimated: the ribbons along the Dean Street and east sides, which no open
 * photo shows, the slot on the Flatbush side, the depth of the lattice's
 * joints (drawn at about half their real number) and the size of the Atlantic
 * Avenue sign.
 *
 * Night: the shields, letters and screens glow blue, as photographed in 2012
 * and 2019; the eagles are lit white; the lobby and the slot glow as
 * `window`. Weathering steel is not bare metal, so nothing is `metal`.
 */
import { Part, writeGlb, type V3 } from './mesh'
import { PALETTE, finish } from './palette'
import { type XY, add2, v3, ccw, rayHit } from './nyc-yankee-stadium'

/** The plaza above the lowest ground under the model, metres. */
const STREET = 3
let rust = new Part(), dark = new Part(), sedum = new Part(), glass = new Part(), blue = new Part(), white = new Part()

/** A quad, counter-clockwise from its front; collapsed ones are skipped. */
function face(p: Part, a: V3, b: V3, c: V3, d: V3) {
  const tri = (x: V3, y: V3, z: V3) => {
    const u = [y[0] - x[0], y[1] - x[1], y[2] - x[2]], v = [z[0] - x[0], z[1] - x[1], z[2] - x[2]]
    if (Math.hypot(u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]) > 1e-3) p.tri(x, y, z)
  }
  tri(a, b, c); tri(a, c, d)
}
/** A curve through [x, y] pairs in ascending x, straight between them. */
const curve = (pts: [number, number][]) => (x: number) => {
  let i = 1
  while (i < pts.length - 1 && x > pts[i][0]) i++
  const [x0, y0] = pts[i - 1], [x1, y1] = pts[i]
  return y0 + (y1 - y0) * Math.min(1, Math.max(0, (x - x0) / (x1 - x0)))
}

// ---------------------------------------------------------------------------
// The drum: a rounded rectangle, corner radii from the lidar and NAIP.

const X0 = -58, X1 = 81, Y0 = -66.6, Y1 = 59.5
const CX = (X0 + X1) / 2, CY = (Y0 + Y1) / 2
function drum(off = 0, scale = 1, seg = 6): XY[] {
  const hx = ((X1 - X0) / 2) * scale + off, hy = ((Y1 - Y0) / 2) * scale + off
  const corners: [number, number, number, number][] = [ // centre sign x, sign y, radius, start angle
    [1, -1, 30, -90], [1, 1, 38, 0], [-1, 1, 28, 90], [-1, -1, 28, 180],
  ]
  const pts: XY[] = []
  for (const [sx, sy, r0, a0] of corners) {
    const r = Math.max(0.5, Math.min(r0 * scale + off, Math.min(hx, hy) - 0.01))
    const ccx = CX + sx * (hx - r), ccy = CY + sy * (hy - r)
    for (let k = 0; k <= seg; k++) {
      const a = ((a0 + (90 * k) / seg) * Math.PI) / 180
      pts.push([ccx + r * Math.cos(a), ccy + r * Math.sin(a)])
    }
  }
  return pts
}
const degrees = (p: XY) => ((Math.atan2(p[1] - CY, p[0] - CX) * 180) / Math.PI + 360) % 360

// Heights round the drum, by angle about its centre.
// The crest of the upper ribbon: lidar, and on Atlantic Avenue the 2026 photo
// (the roof swells straight up from behind it there and hides it in the lidar).
const crest = curve([[0, 24.5], [10, 25.1], [20, 25.6], [30, 27.3], [40, 28.8], [53, 28.4], [67, 30.3], [81, 33], [97, 33.6], [110, 32.5], [122, 30.8], [130, 30.2], [140, 29.1], [150, 28.3], [160, 27.6], [180, 27.1], [200, 27.5], [210, 28], [220, 29.9], [230, 30.4], [240, 31.6], [250, 33], [270, 34.3], [290, 33.2], [300, 31.8], [315, 29.4], [330, 26.5], [345, 25.2], [360, 24.5]])
// The lower edge of the lower ribbon, over the street glass.
const foot = curve([[0, 7.7], [20, 6.8], [45, 7], [54, 6.6], [62, 5.6], [85, 3.4], [112, 2.8], [122, 2], [130, 0.8], [142, 0.8], [149, 8], [156, 11.5], [198, 11.5], [212, 5], [250, 3.8], [270, 4], [290, 7], [320, 9.5], [340, 9], [360, 7.7]])
// The slot of glass between the two ribbons: the lower one's top, the upper one's foot.
const slotFoot = curve([[0, 13], [50, 12], [89, 12], [112, 13.2], [122, 14.2], [160, 14.2], [195, 13], [215, 12.6], [225, 12.3], [248, 11.3], [270, 13], [360, 13]])
const slotHead = curve([[0, 13], [50, 12], [62, 13.6], [89, 17.3], [112, 20], [122, 21.7], [132, 20.3], [141, 18.6], [150, 16.4], [160, 14.2], [195, 13], [204, 14.2], [215, 16.3], [225, 16.8], [238, 14.5], [248, 11.3], [270, 13], [360, 13]])
/** The roof under its planting: a fit to the lidar (0.4 m rms). */
const dome = (x: number, y: number) => 38.91 + 0.1404 * x - 0.0088 * y - 0.00482 * x * x - 0.0016 * y * y

type Station = { p: XY; n: XY; a: number }
/** n places evenly spaced along the drum's outline, each with its outward normal. */
function stations(n: number): Station[] {
  const D = drum(0, 1, 12), cum = [0]
  for (let i = 0; i < D.length; i++) cum.push(cum[i] + Math.hypot(D[(i + 1) % D.length][0] - D[i][0], D[(i + 1) % D.length][1] - D[i][1]))
  const at = (s: number): XY => {
    const L = cum[D.length], t = ((s % L) + L) % L
    let i = 0
    while (i < D.length - 1 && t > cum[i + 1]) i++
    const f = (t - cum[i]) / (cum[i + 1] - cum[i] || 1), a = D[i], b = D[(i + 1) % D.length]
    return [a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f]
  }
  return Array.from({ length: n }, (_, k) => {
    const s = (cum[D.length] * k) / n, p = at(s), q = at(s + 1.5), o = at(s - 1.5), l = Math.hypot(q[0] - o[0], q[1] - o[1])
    return { p, n: [(q[1] - o[1]) / l, (o[0] - q[0]) / l], a: degrees(p) }
  })
}
const out = (s: Station, d: number, z: number): V3 => [s.p[0] + s.n[0] * d, s.p[1] + s.n[1] * d, z]

/**
 * A ribbon's face with the dark joints between its rows of steel panels.
 * `at(k, t)` is station k at t of the way up; `gap(k)` is a joint's share of it.
 */
function ribbon(n: number, at: (k: number, t: number, off: number) => V3, rows: number, gap: (k: number) => number, steps: number) {
  for (let k = 0; k < n; k++) {
    for (let i = 0; i < steps; i++) face(rust, at(k, i / steps, 0), at(k + 1, i / steps, 0), at(k + 1, (i + 1) / steps, 0), at(k, (i + 1) / steps, 0))
    for (let r = 1; r < rows; r++) {
      const t = r / rows, g0 = gap(k), g1 = gap(k + 1)
      face(dark, at(k, t - g0, 0.09), at(k + 1, t - g1, 0.09), at(k + 1, t + g1, 0.09), at(k, t + g0, 0.09))
    }
  }
}

function drumWalls(detail: boolean) {
  const n = detail ? 96 : 44, S = stations(n), s = (k: number) => S[k % n]
  const ring = (f: (q: Station) => V3, g: (q: Station) => V3, p: Part) => { for (let k = 0; k < n; k++) face(p, f(s(k)), f(s(k + 1)), g(s(k + 1)), g(s(k))) }
  const hidden = (q: Station) => q.a > 150 && q.a < 205 // inside the canopy and its lobby
  // The street glass, set back under the lower ribbon.
  ring((q) => out(q, 0, 0), (q) => out(q, 0, foot(q.a)), glass)
  ring((q) => out(q, 0, foot(q.a)), (q) => out(q, 0.8, foot(q.a)), dark)
  // The lower ribbon, leaning out as it rises, its flat top and the slot's glass.
  const lowTop = (q: Station) => 0.8 + (hidden(q) ? 0 : 0.7)
  const h1 = (q: Station) => slotFoot(q.a) - foot(q.a)
  ribbon(n, (k, t, d) => out(s(k), 0.8 + (lowTop(s(k)) - 0.8) * t + d, foot(s(k).a) + h1(s(k)) * t), detail ? 10 : 4, (k) => (detail ? 0.1 : 0.16) / h1(s(k)), 1)
  ring((q) => out(q, lowTop(q), slotFoot(q.a)), (q) => out(q, -0.6, slotFoot(q.a)), rust)
  ring((q) => out(q, -0.6, slotFoot(q.a)), (q) => out(q, -0.6, slotHead(q.a)), glass)
  // The upper ribbon: it swells out over the slot and rolls back over its crest.
  ring((q) => out(q, -0.6, slotHead(q.a)), (q) => out(q, 1.6, slotHead(q.a)), dark)
  const up = (q: Station, t: number, d: number): V3 => {
    const z0 = slotHead(q.a), z1 = crest(q.a) - 1.6
    return out(q, 1.6 + 1.1 * Math.sin(Math.PI * t) - 1.4 * t * t + d, z0 + (z1 - z0) * t)
  }
  ribbon(n, (k, t, d) => up(s(k), t, d), detail ? 14 : 4, (k) => (detail ? 0.1 : 0.16) / (crest(s(k).a) - 1.6 - slotHead(s(k).a)), detail ? 5 : 2)
  ring((q) => up(q, 1, 0), (q) => out(q, -3.2, crest(q.a)), rust)
  ring((q) => out(q, -3.2, crest(q.a)), (q) => { const [x, y] = out(q, -7, 0); return [x, y, Math.min(crest(q.a) + 1.6, dome(x, y))] }, rust)
  // The planted roof.
  const R = detail ? [1, 0.86, 0.72, 0.58, 0.44, 0.3, 0.16] : [1, 0.8, 0.6, 0.4, 0.2]
  const seam = (q: Station): V3 => { const [x, y] = out(q, -7, 0); return [x, y, Math.min(crest(q.a) + 1.6, dome(x, y))] }
  const inner = (q: Station, f: number): V3 => { const e = seam(q); if (f === 1) return e; const x = CX + (e[0] - CX) * f, y = CY + (e[1] - CY) * f; return [x, y, dome(x, y)] }
  for (let i = 0; i + 1 < R.length; i++) ring((q) => inner(q, R[i]), (q) => inner(q, R[i + 1]), sedum)
  for (let k = 0; k < n; k++) sedum.tri(inner(s(k), R[R.length - 1]), inner(s(k + 1), R[R.length - 1]), [CX, CY, dome(CX, CY)])
}

// ---------------------------------------------------------------------------
// The canopy over the plaza, with the oculus through it.

const O: XY = [-85, 37] // inside the oculus; both rings are star-shaped from here
/** Cubic curves through points, n steps each; an open run keeps its ends. */
function smooth(pts: XY[], n: number, closed: boolean): XY[] {
  const m = pts.length, at = (i: number) => (closed ? pts[(i + m) % m] : pts[Math.min(m - 1, Math.max(0, i))]), res: XY[] = []
  for (let i = 0; i < (closed ? m : m - 1); i++) for (let k = 0; k < n; k++) {
    const t = k / n, [p, q, r, u] = [at(i - 1), at(i), at(i + 1), at(i + 2)]
    res.push([0, 1].map((c) => 0.5 * (2 * q[c] + (r[c] - p[c]) * t + (2 * p[c] - 5 * q[c] + 4 * r[c] - u[c]) * t * t + (3 * q[c] - p[c] - 3 * r[c] + u[c]) * t ** 3)) as XY)
  }
  return closed ? res : [...res, pts[m - 1]]
}
// OSM's inner ring, and its outline from Atlantic Avenue round the tip and
// down Flatbush Avenue: the run along which the visor and its sign are measured.
const OCULUS: XY[] = ccw([
  [-82.3, 53.4], [-87.3, 47.7], [-92.4, 39.5], [-95.2, 33.7], [-96.6, 29.0], [-96.4, 24.8], [-94.6, 21.7], [-92.2, 20.1],
  [-88.5, 19.5], [-84.1, 20.3], [-78.9, 23.5], [-75.8, 29.1], [-73.3, 37.7], [-72.4, 46.7], [-73.0, 50.8], [-75.4, 54.2], [-78.8, 55.0],
])
const TIP: XY[] = [[-58.2, 61.9], [-76.7, 60.9], [-83.1, 59.1], [-86.9, 56.2], [-97.7, 41.5], [-102.8, 32.7], [-106.7, 24.0], [-107.4, 18.5], [-105.5, 13.8]]
let HOLE: XY[] = [], RUN: XY[] = [], CUM: number[] = [], OUT: XY[] = []
function outline(n: number) {
  HOLE = smooth(OCULUS, n, true)
  RUN = [[-14, 59.6], ...smooth(TIP, n, false), [-27.1, -66.8]]
  CUM = RUN.reduce<number[]>((c, p, i) => [...c, i ? c[i - 1] + Math.hypot(p[0] - RUN[i - 1][0], p[1] - RUN[i - 1][1]) : -16.06], []) // so that 28.2 is the corner at (-58.2, 61.9)
  OUT = ccw([...RUN, [-27.1, -40], [-30, 0]])
}
function along(p: XY): number | null {
  for (let i = 0; i + 1 < RUN.length; i++) {
    const a = RUN[i], b = RUN[i + 1], L = CUM[i + 1] - CUM[i], e: XY = [(b[0] - a[0]) / L, (b[1] - a[1]) / L]
    const u = (p[0] - a[0]) * e[0] + (p[1] - a[1]) * e[1], w = (p[0] - a[0]) * e[1] - (p[1] - a[1]) * e[0]
    if (Math.abs(w) < 0.01 && u >= -0.01 && u <= L + 0.01) return CUM[i] + u
  }
  return null
}
// Measured along that run: the visor's foot and its top edge.
const visorFoot = curve([[0, 2], [22, 0.8], [43.6, 0.6], [49.5, 5], [55, 9.3], [62, 10.8], [72, 11.6], [93, 11.2], [106, 11], [120, 10.7], [133, 9.3], [160, 6.5], [187, 4.5], [220, 4]])
const visorTop = curve([[0, 14.2], [28, 14.7], [50, 15.3], [60, 16], [106, 16], [122, 15.4], [135, 14.5], [187, 12.6], [220, 12.2]])
// The oculus's lower edge, by angle about O: down at the Atlantic Avenue leg, up over the plaza.
const oculusFoot = curve([[-180, 11], [-100, 11], [-80, 10.8], [-75, 10.1], [-50, 8.8], [-5, 7], [32, 5], [49, 4], [57, 4.4], [73, 6.3], [82, 7.5], [105, 10], [135, 11], [180, 11]])

function canopy(detail: boolean) {
  const ang = (p: XY) => Math.atan2(p[1] - O[1], p[0] - O[0])
  const as = [...OUT.map(ang), ...HOLE.map(ang)], n = detail ? 60 : 24
  for (let k = 0; k < n; k++) as.push(-Math.PI + (2 * Math.PI * k) / n)
  as.sort((a, b) => a - b)
  const A = as.filter((a, i) => i === 0 || a - as[i - 1] > (detail ? 0.012 : 0.05))
  const st = [...A, A[0] + 2 * Math.PI].map((a) => {
    const d: XY = [Math.cos(a), Math.sin(a)], hit = (r: XY[]) => add2(O, d, rayHit(O, d, r)!)
    const h = hit(HOLE), o = hit(OUT), s = along(o), deg = ((((a * 180) / Math.PI + 180) % 360) + 360) % 360 - 180
    return { d, h, o, s, hf: oculusFoot(deg), of: s === null ? 10 : visorFoot(s), ot: s === null ? 14 : visorTop(s) }
  })
  const HT = 14.6, LED = 11.8 // the oculus's upper edge; the top of its screen
  const e = (q: (typeof st)[0], t: number, off: number): V3 => [q.o[0] + q.d[0] * off, q.o[1] + q.d[1] * off, q.of + (q.ot - q.of) * t]
  const rows = detail ? 7 : 3, half = detail ? 0.1 : 0.16
  for (let k = 0; k + 1 < st.length; k++) {
    const p = st[k], q = st[k + 1]
    face(blue, v3(q.h, q.hf), v3(p.h, p.hf), v3(p.h, Math.max(p.hf, LED)), v3(q.h, Math.max(q.hf, LED)))
    face(rust, v3(q.h, Math.max(q.hf, LED)), v3(p.h, Math.max(p.hf, LED)), v3(p.h, HT), v3(q.h, HT))
    face(rust, v3(p.h, HT), v3(p.o, p.ot), v3(q.o, q.ot), v3(q.h, HT))
    // Under the canopy: a fall from the visor, then flatter to the oculus.
    face(dark, v3(p.o, p.of), v3(p.h, p.hf), v3(q.h, q.hf), v3(q.o, q.of))
    if (p.s === null || q.s === null) continue
    face(rust, e(p, 0, 0), e(q, 0, 0), e(q, 1, 0), e(p, 1, 0))
    for (let r = 1; r < rows; r++) {
      const t = r / rows, gp = half / (p.ot - p.of), gq = half / (q.ot - q.of)
      face(dark, e(p, t - gp, 0.09), e(q, t - gq, 0.09), e(q, t + gq, 0.09), e(p, t + gp, 0.09))
    }
  }
}

// The glass lobby under the canopy: the plaza front and the Flatbush Avenue
// front meet at CORNER (two photos' sight lines), under the soffit.
type Axes = { L: number; P: (u: number, z: number, w?: number) => V3 }
function axes(A: XY, B: XY): Axes {
  const L = Math.hypot(B[0] - A[0], B[1] - A[1]), e: XY = [(B[0] - A[0]) / L, (B[1] - A[1]) / L]
  return { L, P: (u, z, w = 0) => [A[0] + e[0] * u + e[1] * w, A[1] + e[1] * u - e[0] * w, z] }
}
const CORNER: XY = [-92.4, 3.9]
const PLAZA = axes([-57.5, 24.9], CORNER)
const FLATBUSH = axes(CORNER, [CORNER[0] + 62 * 0.697, CORNER[1] - 62 * 0.717])
function lobby(detail: boolean) {
  const rect = (p: Part, a: Axes, u0: number, u1: number, z0: number, z1: number, w: number) => p.quad(a.P(u0, z0, w), a.P(u1, z0, w), a.P(u1, z1, w), a.P(u0, z1, w))
  rect(glass, PLAZA, 0, PLAZA.L, 0, 11.6, 0)
  // Its top follows the ribbon's foot down towards the drum.
  const foot = (u: number) => visorFoot(122.9 + u), top = (u: number) => foot(u) + 0.5, N = 8
  for (let i = 0; i < N; i++) {
    const a = (FLATBUSH.L * i) / N, b = (FLATBUSH.L * (i + 1)) / N
    glass.quad(FLATBUSH.P(a, 0), FLATBUSH.P(b, 0), FLATBUSH.P(b, top(b)), FLATBUSH.P(a, top(a)))
    dark.quad(FLATBUSH.P(a, top(a)), FLATBUSH.P(b, top(b)), FLATBUSH.P(b, foot(b), 2.45), FLATBUSH.P(a, foot(a), 2.45))
  }
  rect(blue, PLAZA, 2, PLAZA.L - 1, 4.8, 8.4, 0.12) // the lobby's screen
  if (!detail) return
  for (let u = 1.6; u < PLAZA.L; u += 3.2) { rect(dark, PLAZA, u - 0.07, u + 0.07, 0, 4.7, 0.08) }
  for (let u = 1.6; u < FLATBUSH.L; u += 3.2) rect(dark, FLATBUSH, u - 0.07, u + 0.07, 0, top(u) - 0.1, 0.08)
  rect(dark, PLAZA, 0, PLAZA.L, 3.1, 3.3, 0.09); rect(dark, FLATBUSH, 0, FLATBUSH.L, 3.1, 3.3, 0.09)
}

// ---------------------------------------------------------------------------
// The signs: the Barclays shield and "BARCLAYS CENTER".

// The letters are the outlines of the arena's published wordmark, in
// hundredths of a capital's height from the B's left foot; each letter is its
// outline and then its counters. The shield and its eagle are traced from the
// Flatbush Avenue sign, in thousandths of the shield's width from its centre.
const WORDS = {
  high: [[[0,1,38,1,50,3,61,7,72,16,77,28,75,41,72,47,67,51,51,57,65,64,71,72,73,83,71,90,67,95,60,98,52,100,7,100,10,89,8,46,5,14],[26,48,42,48,48,46,53,42,56,37,56,30,55,23,51,18,38,14,29,14,24,16],[27,61,30,87,42,88,51,83,53,79,53,74,48,66,39,62]],[[73,1,96,1,97,12,105,29,128,30,139,32,147,7,151,2,156,0,173,1,166,12,160,28,140,100,119,100,120,93,107,63,86,20],[127,76,137,43,111,42]],[[186,100,188,91,186,44,184,16,179,1,205,1,203,10,203,22,204,44,206,45,211,41,243,-2,250,-3,269,-2,262,4,227,50,240,56,248,67,250,81,246,92,240,97,231,99],[206,57,208,87,219,88,227,84,229,81,230,74,226,64,217,58]],[[339,100,311,102,298,99,283,91,272,78,265,57,264,35,270,18,278,9,285,4,298,-1,314,0,328,6,337,16,340,25,328,18,317,14,306,15,296,19,290,24,286,32,284,43,284,52,286,65,291,75,296,82,302,87,312,89,322,88,330,84,337,75]],[[492,1,486,12,480,27,460,100,439,100,440,94,437,87,405,19,393,14,376,14,372,15,371,24,376,82,380,100,354,100,356,92,354,48,351,16,347,1,416,1,417,11,425,29,449,30,459,32,467,8,471,1,476,0],[447,76,457,42,431,42]],[[507,1,533,1,531,9,531,25,533,42,554,77,572,100,547,100,548,92,546,88,527,58,514,90,508,99,504,101,484,100,492,90,500,74,513,42,511,17]],[[631,100,613,102,596,101,586,98,577,90,574,84,572,76,574,62,583,52,609,33,612,24,610,18,605,14,599,12,590,12,582,14,576,18,567,29,565,5,583,0,599,-1,612,3,620,7,626,13,631,26,631,32,629,40,619,52,595,68,592,72,591,78,594,86,600,88,608,89,618,87,629,77]],[[759,100,730,102,716,99,700,90,689,76,683,55,683,34,686,23,690,15,695,9,704,3,719,-2,736,0,748,7,757,18,759,24,747,17,738,14,726,14,717,17,711,22,706,30,703,39,702,49,704,60,707,71,714,82,721,87,729,89,741,88,750,83,756,75]],[[835,100,773,100,775,91,775,78,773,40,770,13,767,0,820,0,828,3,831,10,833,25,823,17,814,13,803,11,791,12,790,22,792,47,793,48,826,47,828,63,814,61,793,61,795,88,817,88,832,83]],[[935,100,917,100,911,34,870,100,851,100,853,91,851,50,848,16,844,0,863,1,868,65,909,1,928,0,926,8,928,57,931,87]],[[965,0,991,0,989,11,989,26,994,86,997,88,1004,88,1014,86,1022,82,1024,100,945,99,944,82,953,86,964,88,973,88,974,85,970,23,968,9]],[[1096,100,1035,100,1037,90,1037,78,1035,45,1032,15,1028,0,1081,0,1089,3,1092,10,1094,25,1084,17,1075,13,1064,11,1052,12,1051,22,1053,47,1054,48,1087,47,1089,63,1075,61,1054,61,1057,88,1078,88,1093,83]],[[1112,100,1114,88,1112,47,1109,12,1105,0,1132,0,1129,7,1129,18,1130,42,1132,45,1137,42,1169,-2,1176,-4,1196,-3,1188,5,1153,49,1167,57,1175,67,1177,79,1176,87,1173,92,1166,97,1157,100],[1132,57,1135,87,1145,88,1153,85,1157,78,1156,70,1153,64,1145,58]]],
  low: [[[0,1,50,3,72,16,75,41,67,51,51,57,71,72,73,83,67,95,52,100,7,100,8,46],[26,48,53,42,56,30,51,18,38,14,24,16],[27,61,30,87,51,83,53,74,48,66]],[[73,1,96,1,105,29,139,32,151,2,173,1,160,28,140,100,119,100,107,63],[127,76,137,43,111,42]],[[186,100,186,44,179,1,205,1,206,45,243,-2,269,-2,227,50,248,67,246,92,231,99],[206,57,208,87,227,84,230,74,226,64]],[[339,100,298,99,272,78,264,35,270,18,285,4,314,0,337,16,340,25,317,14,296,19,286,32,284,52,291,75,302,87,322,88,337,75]],[[492,1,480,27,460,100,439,100,437,87,405,19,376,14,371,24,380,100,354,100,354,48,347,1,416,1,425,29,459,32,471,1],[447,76,457,42,431,42]],[[507,1,533,1,533,42,572,100,547,100,546,88,527,58,508,99,484,100,513,42]],[[631,100,596,101,577,90,572,76,574,62,609,33,612,24,605,14,590,12,576,18,567,29,565,5,599,-1,626,13,631,26,629,40,595,68,591,78,594,86,608,89,629,77]],[[759,100,716,99,700,90,689,76,683,34,690,15,704,3,736,0,757,18,759,24,738,14,717,17,706,30,702,49,707,71,721,87,741,88,756,75]],[[835,100,773,100,773,40,767,0,828,3,833,25,814,13,791,12,792,47,826,47,828,63,793,61,795,88,832,83]],[[935,100,917,100,911,34,870,100,851,100,851,50,844,0,863,1,868,65,909,1,928,0,928,57]],[[965,0,991,0,994,86,1022,82,1024,100,945,99,944,82,964,88,974,85]],[[1096,100,1035,100,1035,45,1028,0,1089,3,1094,25,1075,13,1052,12,1053,47,1087,47,1089,63,1054,61,1057,88,1093,83]],[[1112,100,1112,47,1105,0,1132,0,1132,45,1169,-2,1196,-3,1153,49,1175,67,1173,92,1157,100],[1132,57,1135,87,1153,85,1157,78,1153,64]]],
}
const SHIELD = { high: [507,305,438,134,379,39,360,-18,340,-156,359,-290,406,-467,169,-462,173,-527,-182,-572,-184,-459,-405,-483,-354,-239,-359,-91,-466,195,-496,321,-239,386,-220,306,-181,526,189,498,146,276,225,414], low: [507,305,379,39,340,-156,406,-467,169,-462,173,-527,-182,-572,-184,-459,-405,-483,-359,-91,-496,321,-239,386,-220,306,-181,526,189,498,146,276,225,414] }
const EAGLE = { high: [0,-376,-183,-266,-126,-178,-94,-93,-153,-175,-213,-232,-224,-217,-188,-138,-182,-101,-214,-162,-248,-186,-291,-96,-310,10,-302,120,-269,205,-223,254,-162,266,-114,238,-109,204,-140,184,-105,157,-51,170,-18,215,-19,269,-47,284,-88,292,-54,326,6,340,61,327,86,282,91,208,119,164,160,148,193,159,172,191,183,226,219,244,273,230,315,174,335,88,326,-22,294,-121,251,-194,200,-112,224,-231,194,-221,146,-166,117,-97,139,-180,184,-270], low: [0,-376,-183,-266,-94,-93,-213,-232,-182,-101,-248,-186,-310,10,-302,120,-223,254,-162,266,-114,238,-140,184,-51,170,-19,269,-88,292,6,340,61,327,119,164,193,159,183,226,219,244,273,230,335,88,326,-22,251,-194,200,-112,224,-231,117,-97,184,-270] }

/** Triangles of an outline with holes: each hole is joined to it by a slit. */
function cut(loops: XY[][]): { pts: XY[]; tris: [number, number, number][] } {
  const turn = (r: XY[], up: boolean) => { const c = ccw(r); return up ? c : [...c].reverse() }
  let ring = turn(loops[0], true)
  const used = new Set<XY>()
  const hits = (a: XY, b: XY, r: XY[]) => r.some((p, i) => {
    const q = r[(i + 1) % r.length], s = (u: XY, v: XY, w: XY) => (v[0] - u[0]) * (w[1] - u[1]) - (v[1] - u[1]) * (w[0] - u[0])
    return s(a, b, p) * s(a, b, q) < -1e-12 && s(p, q, a) * s(p, q, b) < -1e-12
  })
  for (const raw of loops.slice(1)) {
    const h = turn(raw, false)
    let best: [number, number] = [0, 0], d = Infinity
    ring.forEach((p, i) => h.forEach((q, j) => {
      const l = Math.hypot(p[0] - q[0], p[1] - q[1])
      if (l < d && !used.has(p) && !hits(p, q, ring) && !hits(p, q, h)) { d = l; best = [i, j] }
    }))
    const [i, j] = best
    used.add(ring[i]).add(h[j]) // two slits from one corner would tangle
    ring = [...ring.slice(0, i + 1), ...h.slice(j), ...h.slice(0, j + 1), ...ring.slice(i)]
  }
  // Ears, cut one by one. The slits repeat corners, which do not block an ear.
  const id = ring.map((_, i) => i), tris: [number, number, number][] = []
  const z = (a: XY, b: XY, c: XY) => (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0]), same = (a: XY, b: XY) => a[0] === b[0] && a[1] === b[1]
  while (id.length > 3) {
    const m = id.length, k = id.findIndex((i, n) => {
      const [a, b, c] = [ring[id[(n + m - 1) % m]], ring[i], ring[id[(n + 1) % m]]]
      return z(a, b, c) > 1e-9 && !id.some((j) => { const p = ring[j]; return !same(p, a) && !same(p, b) && !same(p, c) && z(a, b, p) >= 0 && z(b, c, p) >= 0 && z(c, a, p) >= 0 })
    })
    const n = k < 0 ? id.findIndex((i, q) => Math.abs(z(ring[id[(q + m - 1) % m]], ring[i], ring[id[(q + 1) % m]])) <= 1e-9) : k
    if (n < 0) throw new Error('an outline crosses itself')
    if (k >= 0) tris.push([id[(n + m - 1) % m], id[n], id[(n + 1) % m]])
    id.splice(n, 1)
  }
  tris.push([id[0], id[1], id[2]])
  return { pts: ring, tris }
}

type Place = (u: number, v: number, w: number) => V3
/** A flat shape standing from w0 to w1 off its sign; `sides` closes its edges. */
function shape(p: Part, loops: XY[][], at: Place, w0: number, w1: number, sides: boolean) {
  const { pts, tris } = cut(loops), P = (q: XY, w: number) => at(q[0], q[1], w)
  for (const [a, b, c] of tris) p.tri(P(pts[a], w1), P(pts[b], w1), P(pts[c], w1))
  if (!sides) return
  loops.forEach((l, k) => {
    const r = k ? [...ccw(l)].reverse() : ccw(l)
    r.forEach((q, i) => { const n = r[(i + 1) % r.length]; p.quad(P(q, w0), P(n, w0), P(n, w1), P(q, w1)) })
  })
}
const pairs = (f: number[], s: number): XY[] => Array.from({ length: f.length / 2 }, (_, i) => [f[2 * i] / s, f[2 * i + 1] / s])

/** The whole sign in capitals' heights: u from the B, v from its foot. */
function sign(at: Place, level: 'high' | 'low', letters: Part, eagle: Part, o: { shield: boolean; sides: boolean; w: number }) {
  for (const l of WORDS[level]) shape(letters, l.map((r) => pairs(r, 100)), at, 0, o.w, o.sides)
  const badge = (f: number[]): XY[] => pairs(f, 1000).map(([u, v]) => [-1.52 + 1.9 * u, 0.56 + 1.9 * v])
  if (o.shield) shape(letters, [badge(SHIELD[level])], at, 0, o.w, o.sides)
  shape(eagle, [badge(o.shield ? EAGLE[level] : SHIELD[level])], at, o.w, o.w * 1.35, o.sides)
}

function signs(detail: boolean) {
  const level = detail ? 'high' : 'low', o = { shield: true, sides: detail, w: 0.16 }
  // On the visor over the plaza: capitals 2.24 m, their feet 12.8 m up.
  const onRun = (s: number, z: number, w: number): V3 => {
    let i = 0
    while (i < RUN.length - 2 && s > CUM[i + 1]) i++
    const a = RUN[i], b = RUN[i + 1], L = CUM[i + 1] - CUM[i], e: XY = [(b[0] - a[0]) / L, (b[1] - a[1]) / L], u = s - CUM[i]
    return [a[0] + e[0] * u + e[1] * w, a[1] + e[1] * u - e[0] * w, z]
  }
  const V = 2.24
  sign((u, v, w) => onRun(75.2 + u * V, 12.8 + v * V, 0.25 + w * V), level, blue, white, o)
  // On the glass along Flatbush Avenue.
  const F = 1.75
  sign((u, v, w) => FLATBUSH.P(4.4 + u * F, 5.95 + v * F, 0.35 + w * F), level, blue, white, o)
  // On Atlantic Avenue, at the arena's far end, round the drum's corner.
  const S = stations(192), k0 = S.findIndex((q) => q.a > 48 && q.a < 90), step = Math.hypot(S[1].p[0] - S[0].p[0], S[1].p[1] - S[0].p[1])
  const onDrum = (u: number, z: number, w: number): V3 => {
    const f = k0 + u / step, i = Math.floor(f), t = f - i, a = out(S[i], 1.15 + w, z), b = out(S[i + 1], 1.15 + w, z)
    return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, z]
  }
  sign((u, v, w) => onDrum(3.2 + u * F, 5.4 + v * F, w * F), level, blue, white, o)
  // Over the Atlantic Avenue door by the canopy's leg.
  if (detail) { const A = 0.72; sign((u, v, w) => onRun(3.6 + u * A, 2.4 + v * A, 0.15 + w * A), 'low', blue, white, { ...o, sides: false }) }
  // Across the planted roof, read from the plaza side: white, 76 m long, unlit.
  const R = 6.35, lift = detail ? 0.35 : 0.9
  sign((u, v, w) => { const x = -19.3 + v * R, y = 24.7 - u * R; return [x, y, dome(x, y) + lift + w * 0.1] }, level, white, white, { ...o, shield: false, sides: false })
}
/** Night: only the shields on the walls are lit; the roof's letters stay dark. */
const lit = (p: V3) => (p[2] < 20 ? 1 : 0)

/**
 * Everything above is measured from the street, but the map stands y = 0 on
 * the lowest ground under the model. Raise it by the difference; what starts
 * at the street runs on down to y = 0.
 */
const lift = (part: Part) => { for (let i = 1; i < part.pos.length; i += 3) if (part.pos[i] > 1e-6) part.pos[i] += STREET }
const lowered = (light: (p: V3, n: V3) => number) => (p: V3, n: V3) => light([p[0], p[1], p[2] - STREET], n)

function build(detail: boolean) {
  rust = new Part(); dark = new Part(); sedum = new Part(); glass = new Part(); blue = new Part(); white = new Part()
  outline(detail ? 3 : 2)
  drumWalls(detail); canopy(detail); lobby(detail); signs(detail)
  for (const p of [rust, dark, sedum, glass, blue, white]) lift(p)
  return [
    { part: rust, material: finish('barclays-rust', 0x9a6450) },
    { part: dark, material: finish('barclays-shadow', 0x57403a) },
    { part: sedum, material: finish('sedum-green', 0x8c9a6e) },
    { part: glass, material: PALETTE.window },
    { part: blue, material: finish('neon-barclays-blue', 0x4aa3e0) },
    { part: white, material: { ...finish('barclays-white', 0xf1f1ec), floodlight: lowered(lit) } },
  ]
}

// Both levels are built and checked before either file is written.
const levels = ([['nyc-barclays-center.glb', false, 6500, 250000], ['nyc-barclays-center.detail.glb', true, 40000, 1500000]] as const).map(([file, detail, maxTri, maxBytes]) => {
  const parts = build(detail), triangles = parts.reduce((s, { part }) => s + part.triangles, 0)
  if (triangles > maxTri) throw new Error(`${file}: ${triangles} triangles`)
  const glb = writeGlb('Barclays Center', parts, {
    license: 'CC0-1.0', frame: 'Y up, -Z north, +X east, metres; origin at the ground anchor',
    bearing: 15.5, elevation: 0, anchor: [40.68265278, -73.97532637], height: 39.9 + STREET,
    replaces: ['relation/8610205', 'way/250992428'],
  })
  if (glb.length > maxBytes) throw new Error(`${file}: ${glb.length} bytes`)
  return { file, glb, note: `${triangles} triangles, ${glb.length} bytes; ${parts.map((p) => `${p.material.name} ${p.part.triangles}`).join(', ')}` }
})
for (const { file, glb, note } of levels) {
  await Bun.write(new URL(`../models/${file}`, import.meta.url).pathname, glb)
  console.log(`${file}: ${note}`)
}
