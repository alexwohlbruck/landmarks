/**
 * Cologne Cathedral (Hohe Domkirche St. Petrus, Kölner Dom) — procedural,
 * CC0-1.0, no textures. First built by OnlyHudson, reworked in the Cologne
 * batch.
 * bun generators/cologne-cathedral.ts
 *
 * Writes two levels of detail in the same frame:
 * - models/cologne-cathedral.glb, the low model (under 250 KB): the twin
 *   west towers with stepped buttresses, wimpergs, octagons and closed
 *   spires, the five-aisled nave and choir with transverse aisle roofs,
 *   flying buttresses, the chevet, the transept fronts, the pale roof and
 *   the ridge turret. Windows are glass in a pale frame on the wall.
 * - models/cologne-cathedral.detail.glb (under 1.5 MB), drawn from zoom 16:
 *   the same masses with windows set back in splayed openings, stepped
 *   portals, blind tracery on buttresses and walls, pierced balustrades,
 *   two-tier flyers, and spires as real openwork: a pierced panel in every
 *   tier and face between crocketed ribs, a tier of two lights, long slits.
 *
 * Other generators import the helpers above build() (Strasbourg Cathedral,
 * Bran Castle, the Monte Carlo casino, Neuschwanstein): keep them as they are.
 *
 * Frame: built turned to the church's axis. The nave ridge (OSM
 * way/207377041) runs at 88.57° true, so the placement bearing is 358.57:
 * +x is the axis towards the choir (east), +y liturgical north, z up,
 * metres. Origin = area centroid of the OSM outline way/4532022 (lng
 * 6.958088, lat 50.941311).
 *
 * Ground. The map puts y = 0 on the lowest terrain under the model, and its
 * grid (Mapterhorn, z15) has a pit under the south choir and a low strip
 * south-east of the chevet: the Domplatte round the west front and both
 * transepts is drawn 5.5–6.5 m higher. The church is therefore drawn from
 * the Domplatte (z = 0 in this file) and raised by LIFT at the end, with its
 * walls run down to y = 0. Doors stand a step (0.2 m) over the Domplatte, the tops
 * keep their real height above it; elevation stays 0.
 *
 * Evidence
 * - OpenStreetMap way/4532022 (height 157.38) and its parts: central vessel
 *   way/207377041 and transept way/207377043 (ridge 61.1, eaves 45.6), apse
 *   way/239682230, tower stages (20.34, 45.81, 70.95), octagon
 *   way/645732604 (16.8 m across the flats) with the spire's bands
 *   way/416846331…392, corner pinnacles 109.89, ridge turret way/207377040
 *   (8.1 m wide) and its spire way/691952287, aisle roofs
 *   way/691226036…041, the buttress rows way/691239654…667 and
 *   way/691247247…263, which give the bay lines.
 * - Measured, Geobasis NRW (dl-de/zero-2-0), surface model
 *   https://www.wcs.nrw.de/geobasis/wcs_nw_dom and bare earth
 *   https://www.wcs.nrw.de/geobasis/wcs_nw_dgm, 1 m grid: gallery at the
 *   spires' foot about 99.8 m above the Domplatte, nave ridge 60.5, ridge
 *   turret to 107 at x = 8, the level Domplatte and the lower east side.
 * - Published (en.wikipedia "Cologne Cathedral", Dimensions): length 144.58,
 *   width 86.25, west front 61.54 wide, transept front 39.95 wide and 69.95
 *   high, towers 157.31 and 157.38, ridge turret 109, ridge 61.10.
 * - Commons photos:
 *   "Kölner Dom Westfassade 2011 (2573-75).jpg" (Raimond Spekking,
 *     CC BY-SA 4.0): stages, windows, wimpergs, portals and buttresses of
 *     the west front, scaled from its 157 m,
 *   "Kölner Dom Südfassade 2011 (2600-02).jpg" (Raimond Spekking,
 *     CC BY-SA 4.0): south transept front, aisle roofs, turret,
 *   "Nordfassade Kölner Dom mit Treppe vom Bahnhofsvorplatz (3956-58).jpg"
 *     (Raimond Spekking, CC BY-SA 4.0): north transept front,
 *   "Kölner Dom von Osten.jpg" (Thomas Wolf, www.foto-tw.de,
 *     CC BY-SA 3.0 de): chevet, flyers, turret, the spires' tiers,
 *   "Kölner Dom nachts 2013.jpg" (Thomas Wolf, www.foto-tw.de,
 *     CC BY-SA 3.0 de): stone floodlit, roof dimmer, windows dark.
 *   "Kölner Dom vom KölnTriangle.jpg" (Raimond Spekking, CC BY-SA 4.0) and
 *     "Dom (Deutzer Brücke).jpg" (Jörg Braukmann, CC BY-SA 4.0) served the
 *     first version.
 *
 * Measured off the photos (about 0.3 m): all window, portal and wimperg
 * heights below. Estimated: depths of jambs, portals and buttresses, blind
 * tracery patterns, the inner flyers. Colours: soot-dark towers with paler
 * projecting work, a warmer mid stone on nave, transepts and choir, pale
 * lead roofs, all pulled to the palette's lightness.
 *
 * Simplified or left out: portal sculpture beyond a few jamb figures,
 * gargoyles, tracery cusps, most of the small pinnacles and crockets; four
 * lights stand for the windows' finer division; the two smallest tiers of
 * the spires have simpler openings; chapels are regular 5/8 polygons.
 */
import { Part, sub, writeGlb, type V3 } from './mesh'
import { finish } from './palette'
import { closeUp, roomFor } from './close-backs'
import {
  add, archPts, archRise, at, bar, box, cen, circlePts, fanPlane, hipRoof, lathe, obox, prism, qf,
  sweep4, tf, unit2, writeModel, type P2, type PF, type XY,
} from './prague-st-vitus-cathedral'

// ---------------------------------------------------------------------------
// Plan (metres, this frame)

const HW = 7.4 // clerestory half-width, outer wall face
const EAVE = 45.5, RIDGE = 61.1
const AISLE = 17.2 // aisle wall top
const AW = 23.0 // outer aisle wall
const MID = 15.2 // middle pier line
const X_TE = -46.0 // the towers' east face, where the nave starts
const XV = X_TE - 0.3 // the nave's walls start inside the towers (their east face is at -46.1), so no slot is left between
const XT0 = 0.5, XT1 = 15.7, XTC = (XT0 + XT1) / 2 // transept vessel
const XA0 = -7.2, XA1 = 23.4 // transept aisle walls
const YT = 38.6 // transept fronts
const NAVE_BAYS = [X_TE, -37.7, -30.0, -22.4, -14.7, XA0]
const CHOIR_BAYS = [XA1, 30.7, 38.2, 45.72]
const AC: XY = [47.7, 0], AR = HW / Math.sin((105 * Math.PI) / 180) // 7/12 apse: ±105° vertices on x = 45.72
const RM = 15.8, RCH = 4.4 // ambulatory radius, chapel radius
const TX = -56.6, TY = 16.5, TH = 10.5 // tower centres and core half-width
const H3 = 10.0 // third stage half-width
const XW = TX - TH // west face of the towers
const S1 = 20.3, S2 = 45.8, S3 = 71, OCT = 98, SPIRE = 148, TOP = 157.4
const OA = 8.4 // octagon apothem
const SA = 7.5 // spire foot apothem
const LIFT = 5.9 // the Domplatte above the lowest ground the map draws; see the header
const GB = -LIFT // foot of the ground-level walls

export const D2R = Math.PI / 180
export const dir = (deg: number): XY => [Math.cos(deg * D2R), Math.sin(deg * D2R)]
const apseV = (deg: number, r = AR): XY => [AC[0] + r * Math.cos(deg * D2R), AC[1] + r * Math.sin(deg * D2R)]
export const nz = (v: V3): V3 => { const l = Math.hypot(v[0], v[1], v[2]) || 1; return [v[0] / l, v[1] / l, v[2] / l] }
const UV = [0, 0]

/** A wall plane with outward normal n; u runs to the viewer's right. */
export const face = (o: XY, n: XY, z = 0): PF => ({ o: [o[0], o[1], z], u: [-n[1], n[0], 0], n: [n[0], n[1], 0] })
export const xy = (v: V3): XY => [v[0], v[1]]

/** A triangular slab on a plane (a gable or wimperg), from d0 to d1 off it. */
export function gableSlab(p: Part, F: PF, a0: number, a1: number, zb: number, zt: number, d0: number, d1: number, back = false, bottom = false) {
  const g: P2[] = [[a0, zb], [a1, zb], [(a0 + a1) / 2, zt]]
  const f0 = g.map(([a, z]) => at(F, a, z, d0)), f1 = g.map(([a, z]) => at(F, a, z, d1))
  tf(p, f1[0], f1[1], f1[2], F.n)
  const c0 = cen(...f0)
  for (let i = bottom ? 0 : 1; i < 3; i++) {
    const j = (i + 1) % 3
    qf(p, f0[i], f0[j], f1[j], f1[i], sub(cen(f0[i], f0[j]), c0))
  }
  if (back) tf(p, f0[0], f0[1], f0[2], [-F.n[0], -F.n[1], 0])
}

/** A gabled roof with its ridge along y (x0..x1 eaves, y0..y1), gable ends as triangles. */
export function gableRoofY(p: Part, x0: number, x1: number, y0: number, y1: number, ze: number, zr: number, ends: 0 | 1 | 2 | 3 = 3) {
  const xm = (x0 + x1) / 2
  qf(p, [x0, y0, ze], [x0, y1, ze], [xm, y1, zr], [xm, y0, zr], [-(zr - ze), 0, (xm - x0)])
  qf(p, [x1, y0, ze], [x1, y1, ze], [xm, y1, zr], [xm, y0, zr], [(zr - ze), 0, (x1 - xm)])
  if (ends & 1) tf(p, [x0, y0, ze], [x1, y0, ze], [xm, y0, zr], [0, -1, 0])
  if (ends & 2) tf(p, [x0, y1, ze], [x1, y1, ze], [xm, y1, zr], [0, 1, 0])
}

/**
 * A pinnacle as a four-sided spike with smooth normals: shaft z0..z1, then
 * a pyramid to the tip. Shares its corners, so it is cheap.
 */
export function spike(p: Part, c: XY, hu: number, z0: number, z1: number, tip: number, rot = 0) {
  const r = hu * Math.SQRT2
  const cs = [0, 1, 2, 3].map((i) => dir(rot + 45 + 90 * i))
  const P = (k: number, z: number): V3 => [c[0] + cs[k][0] * r, c[1] + cs[k][1] * r, z]
  const up = r / Math.max(0.1, tip - z1)
  const N = (k: number, s: number): V3 => nz([cs[k][0], cs[k][1], s])
  const T: V3 = [c[0], c[1], tip]
  for (let k = 0; k < 4; k++) {
    const l = (k + 1) % 4
    if (z1 > z0 + 0.01) {
      p.tri(P(k, z0), P(l, z0), P(l, z1), UV, UV, UV, [N(k, 0), N(l, 0), N(l, 0)])
      p.tri(P(k, z0), P(l, z1), P(k, z1), UV, UV, UV, [N(k, 0), N(l, 0), N(k, 0)])
    }
    p.tri(P(k, z1), P(l, z1), T, UV, UV, UV, [N(k, up), N(l, up), [0, 0, 1]])
  }
}

/** A crocket: a small leaf spike standing out from an edge. */
export function crock(p: Part, base: V3, out: XY, s: number) {
  const tip: V3 = [base[0] + out[0] * s * 1.3, base[1] + out[1] * s * 1.3, base[2] + s * 0.8]
  const v: XY = [-out[1], out[0]]
  const a: V3 = [base[0] + v[0] * s * 0.45, base[1] + v[1] * s * 0.45, base[2]]
  const b: V3 = [base[0] - v[0] * s * 0.45, base[1] - v[1] * s * 0.45, base[2]]
  const c: V3 = [base[0], base[1], base[2] + s * 1.1]
  tf(p, a, b, tip, [out[0], out[1], -0.6])
  tf(p, b, c, tip, [out[0] - v[0], out[1] - v[1], 0.5])
  tf(p, c, a, tip, [out[0] + v[0], out[1] + v[1], 0.5])
}

/** A knob or small finial: a four-sided double pyramid. */
export function knob(p: Part, c: XY, z: number, r: number, h = r * 2.6) {
  for (let k = 0; k < 4; k++) {
    const a = dir(90 * k), b = dir(90 * (k + 1)), m = dir(90 * k + 45)
    const A: V3 = [c[0] + a[0] * r, c[1] + a[1] * r, z + h * 0.35], B: V3 = [c[0] + b[0] * r, c[1] + b[1] * r, z + h * 0.35]
    tf(p, A, B, [c[0], c[1], z + h], [m[0], m[1], 0.6])
    tf(p, A, B, [c[0], c[1], z], [m[0], m[1], -0.6])
  }
}

/** A pinnacle: a spike; in detail with crockets up its edges and a knob finial. */
export function pin(p: Part, c: XY, hu: number, z0: number, z1: number, tip: number, D: boolean, rot = 0) {
  spike(p, c, hu, z0, z1, tip, rot)
  if (!D || tip - z1 < 2.5) return
  const r = hu * Math.SQRT2
  for (let k = 0; k < 4; k++) {
    const d = dir(rot + 45 + 90 * k)
    for (const f of [0.45]) crock(p, [c[0] + d[0] * r * (1 - f), c[1] + d[1] * r * (1 - f), z1 + (tip - z1) * f], d, Math.max(0.22, hu * 0.35))
  }
  knob(p, c, tip - hu * 0.2, Math.max(0.15, hu * 0.32))
}

/** A pier box rising into a pinnacle. */
export function pier(p: Part, c: XY, u: XY, hu: number, hv: number, z0: number, z1: number, tip: number, D: boolean) {
  obox(p, c, u, hu, hv, z0, z1, D)
  const ang = Math.atan2(u[1], u[0]) / D2R
  pin(p, c, Math.min(hu, hv) * 0.85, z1, z1 + (tip - z1) * 0.38, tip, D, ang)
}

/** An openwork flying buttress: straight coping, arched rib, two struts. */
export function openFlyer(p: Part, A: XY, B: XY, topA: number, topB: number, botA: number, botB: number, w: number) {
  const d = unit2([A[0] - B[0], A[1] - B[1]]), v: XY = [-d[1], d[0]]
  const plan = (s: number): XY => [B[0] + (A[0] - B[0]) * s, B[1] + (A[1] - B[1]) * s]
  const top = (s: number) => topB + (topA - topB) * s
  const bot = (s: number) => botB + (botA - botB) * Math.sin((s * Math.PI) / 2)
  const sec = (s: number, zt: number, zb: number, hw = w / 2): V3[] => {
    const q = plan(s)
    return [[q[0] + v[0] * hw, q[1] + v[1] * hw, zt], [q[0] - v[0] * hw, q[1] - v[1] * hw, zt], [q[0] - v[0] * hw, q[1] - v[1] * hw, zb], [q[0] + v[0] * hw, q[1] + v[1] * hw, zb]]
  }
  sweep4(p, [0, 1].map((s) => sec(s, top(s), top(s) - 0.55)), false)
  sweep4(p, [0, 0.33, 0.66, 1].map((s) => sec(s, bot(s) + 0.5, bot(s), w * 0.42)), false)
  for (const s of [0.33, 0.66]) {
    const z0 = bot(s) + 0.5, z1 = top(s) - 0.55
    if (z1 - z0 > 0.4) obox(p, plan(s), d, 0.14, w * 0.3, z0, z1, false, false)
  }
}

// ---------------------------------------------------------------------------
// Economical kit of the rework: mouldings and small spires share their corners
// (smooth normals), which costs 25-35 bytes a triangle where flat bars cost 62.

type Prof = [number, number][]
/** A plane that may lean: the depth grows by `sl` for each metre up. */
type LF = PF & { sl?: number }
const pt = (F: LF, a: number, z: number, d: number): V3 => at(F, a, z, d + (F.sl ?? 0) * z)
const on = (F: LF, d: number): LF => ({ ...F, o: add(F.o, F.n, d) })

/** In-plane mitre directions of a path, pointing away from an opening drawn up the left jamb and down the right. */
function mitres(path: P2[], closed = false): P2[] {
  const N = path.length
  const seg = (i: number): P2 => { const a = path[(i + N) % N], b = path[(i + 1) % N], l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1; return [-(b[1] - a[1]) / l, (b[0] - a[0]) / l] }
  return path.map((_, i) => {
    const a = closed || i > 0 ? seg(i - 1) : seg(i), b = closed || i < N - 1 ? seg(i) : seg(i - 1)
    const x = a[0] + b[0], y = a[1] + b[1], l2 = x * x + y * y || 1, k = Math.min(1.8, 2 / l2)
    return [x * k, y * k]
  })
}
const offset = (path: P2[], e: number, drop = 0): P2[] => {
  const m = mitres(path)
  return path.map((q, i) => [q[0] + m[i][0] * e, q[1] + m[i][1] * e - (i === 0 || i === path.length - 1 ? drop : 0)])
}

/**
 * A moulding: the profile [offset from the path, depth] swept along a path on
 * a plane. `loop` closes the profile, `closed` the path, `crisp` keeps the
 * profile's edges sharp, `drop` slopes the foot of a jamb down to the front.
 */
function mould(p: Part, F: LF, path: P2[], prof: Prof, o: { loop?: boolean; closed?: boolean; crisp?: boolean; drop?: number } = {}) {
  const m = mitres(path, o.closed), N = path.length, K = prof.length, S = o.loop ? K : K - 1
  const emax = Math.max(...prof.map((q) => q[0])) || 1
  const sn = Array.from({ length: S }, (_, k) => { const a = prof[k], b = prof[(k + 1) % K], l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1; return [-(b[1] - a[1]) / l, (b[0] - a[0]) / l] as P2 })
  const pn = prof.map((_, k) => { const a = sn[o.loop ? (k - 1 + S) % S : Math.max(0, k - 1)], b = sn[o.loop ? k : Math.min(S - 1, k)]; return [a[0] + b[0], a[1] + b[1]] as P2 })
  const V = (i: number, k: number): V3 => {
    const e = prof[k][0], end = i === 0 || i === N - 1
    return pt(F, path[i][0] + m[i][0] * e, path[i][1] + m[i][1] * e - (end && o.drop ? (o.drop * e) / emax : 0), prof[k][1])
  }
  const Nm = (i: number, q: P2): V3 => { const l = Math.hypot(m[i][0], m[i][1]) || 1, a = (m[i][0] / l) * q[0], z = (m[i][1] / l) * q[0]; return nz([F.u[0] * a + F.n[0] * q[1], F.u[1] * a + F.n[1] * q[1], z]) }
  for (let i = 0; i < (o.closed ? N : N - 1); i++) {
    const j = (i + 1) % N
    for (let k = 0; k < S; k++) {
      const l = (k + 1) % K, a = o.crisp ? sn[k] : pn[k], b = o.crisp ? sn[k] : pn[l]
      p.tri(V(i, k), V(j, k), V(j, l), UV, UV, UV, [Nm(i, a), Nm(j, a), Nm(j, b)])
      p.tri(V(i, k), V(j, l), V(i, l), UV, UV, UV, [Nm(i, a), Nm(j, b), Nm(i, b)])
    }
  }
}
/** A ridge moulding: two sloping faces meeting in an edge. */
const ridge = (p: Part, F: LF, path: P2[], hw: number, d0: number, d1: number, closed = false) => mould(p, F, path, [[-hw, d0], [0, d1], [hw, d0]], { closed })
/** A bar all round, for work that is seen from behind too. */
const barAll = (p: Part, F: LF, path: P2[], hw: number, d0: number, d1: number, closed = false) => mould(p, F, path, [[-hw, d0], [-hw, d1], [hw, d1], [hw, d0]], { closed, loop: true })

/** A four-cornered bar through sections, sharing its corners. */
function tube(p: Part, secs: V3[][], caps = false) {
  const N = secs.map((s) => { const c = cen(...s); return s.map((q) => nz(sub(q, c))) })
  for (let i = 0; i < secs.length - 1; i++) for (let k = 0; k < 4; k++) {
    const l = (k + 1) % 4
    p.tri(secs[i][k], secs[i][l], secs[i + 1][l], UV, UV, UV, [N[i][k], N[i][l], N[i + 1][l]])
    p.tri(secs[i][k], secs[i + 1][l], secs[i + 1][k], UV, UV, UV, [N[i][k], N[i + 1][l], N[i + 1][k]])
  }
  if (caps) for (const [a, b] of [[0, 1], [secs.length - 1, secs.length - 2]]) qf(p, secs[a][0], secs[a][1], secs[a][2], secs[a][3], sub(cen(...secs[a]), cen(...secs[b])))
}
/** A horizontal rail between two plan points: flat on top, its sides drawn together below. */
function rail(p: Part, a: XY, b: XY, hw: number, z0: number, z1: number) {
  const d = unit2([b[0] - a[0], b[1] - a[1]]), v: XY = [-d[1], d[0]], up: V3 = [0, 0, 1]
  const s = [a, b].map((q) => [[q[0] + v[0] * hw, q[1] + v[1] * hw, z1], [q[0] - v[0] * hw, q[1] - v[1] * hw, z1], [q[0], q[1], z0]] as V3[])
  const l = nz([v[0], v[1], 0.5]), r = nz([-v[0], -v[1], 0.5]), lo: V3 = [v[0], v[1], 0], ro: V3 = [-v[0], -v[1], 0]
  for (const [i, j, m, n] of [[0, 1, l, r], [0, 2, l, lo], [1, 2, r, ro]] as [number, number, V3, V3][]) {
    const h = i + j === 1 ? up : i === 0 ? lo : ro
    const q = [s[0][i], s[1][i], s[1][j], s[0][j]], N = [m, m, n, n].map((x) => nz(add(x, h, 1)))
    p.tri(q[0], q[1], q[2], UV, UV, UV, [N[0], N[1], N[2]]); p.tri(q[0], q[2], q[3], UV, UV, UV, [N[0], N[2], N[3]])
  }
}
/** A post without caps, four-cornered or (sides = 3) a slim three-cornered baluster. */
function post(p: Part, c: XY, u: XY, h: number, z0: number, z1: number, sides = 4, top = false) {
  const n = Array.from({ length: sides }, (_, k) => { const t = Math.atan2(u[1], u[0]) + ((k + 0.5) * 2 * Math.PI) / sides; return [Math.cos(t), Math.sin(t)] as XY })
  const r = h * (sides === 3 ? 1.7 : Math.SQRT2), P = (k: number, z: number): V3 => [c[0] + n[k][0] * r, c[1] + n[k][1] * r, z], N = (k: number): V3 => [n[k][0], n[k][1], 0]
  for (let k = 0; k < sides; k++) {
    const l = (k + 1) % sides
    p.tri(P(k, z0), P(l, z0), P(l, z1), UV, UV, UV, [N(k), N(l), N(l)])
    p.tri(P(k, z0), P(l, z1), P(k, z1), UV, UV, UV, [N(k), N(l), N(k)])
  }
  if (top) qf(p, P(0, z1), P(1, z1), P(2, z1), P(3, z1), [0, 0, 1])
}
/** A pierced balustrade: foot rail, posts, top rail. */
function balustrade(p: Part, pts: XY[], z: number, h: number, gap = 1.5) {
  for (let i = 0; i < pts.length - 1; i++) {
    const a = pts[i], b = pts[i + 1], L = Math.hypot(b[0] - a[0], b[1] - a[1]), d = unit2([b[0] - a[0], b[1] - a[1]])
    rail(p, a, b, 0.2, z + h - 0.34, z + h)
    const n = Math.max(1, Math.round(L / gap))
    for (let k = 0; k < n; k++) { const s = (k + 0.5) / n; post(p, [a[0] + (b[0] - a[0]) * s, a[1] + (b[1] - a[1]) * s], d, 0.11, z - 0.03, z + h - 0.22, 3) }
  }
}
/** A leaf standing out from an edge: four shared corners. */
function leaf(p: Part, b: V3, out: V3, side: V3, s: number) {
  const a = add(b, side, s * 0.32), c = add(b, side, -s * 0.32), up = nz(add([0, 0, 1], out, -out[2] / (out[0] ** 2 + out[1] ** 2 + out[2] ** 2))), t = add(b, up, s * 0.9), q = add(add(b, up, s * 0.5), out, s * 1.15)
  const na = nz(add(out, side, 1)), nc = nz(add(out, side, -1)), nt = nz(add(out, up, 1.5))
  const e = sub(q, b), under: V3 = [side[1] * e[2] - side[2] * e[1], side[2] * e[0] - side[0] * e[2], side[0] * e[1] - side[1] * e[0]], nq = nz(under[2] > 0 ? [-under[0], -under[1], -under[2]] : under)
  p.tri(a, c, q, UV, UV, UV, [na, nc, nq])
  p.tri(c, t, q, UV, UV, UV, [nc, nt, nq])
  p.tri(t, a, q, UV, UV, UV, [nt, na, nq])
}
/** A cross-flower: a bud with four lobes and a tip. */
function flower(p: Part, c: XY, z: number, h: number, r: number, big = false, rot = 0) {
  lathe(p, c[0], c[1], big
    ? [[r * 0.3, z], [r * 0.3, z + h * 0.3], [r, z + h * 0.45], [r * 0.32, z + h * 0.56], [r * 0.6, z + h * 0.74], [0, z + h]]
    : [[r * 0.35, z], [r, z + h * 0.45], [0, z + h]], 4, rot, true)
}
/** A pinnacle: shaft, flared foot of the spirelet, `tiers` rings of crockets, and a flower (none when tiers is -1). Rotated so its sides follow `rot` degrees. */
function pinn(p: Part, c: XY, hu: number, z0: number, z1: number, tip: number, rot = 0, tiers = 0) {
  const r = hu * Math.SQRT2, h = tip - z1, R = (f: number) => r * 0.92 * (1 - f)
  const prof: [number, number][] = [[r, z0], [r, z1]]
  for (let k = 1; k <= tiers; k++) { const f = (k / (tiers + 1)) * 0.85; prof.push([R(f) + r * 0.26, z1 + h * (f + 0.02)], [R(f + 0.06), z1 + h * (f + 0.06)]) }
  if (tiers >= 0) prof.push([r * 0.14, z1 + h * 0.82], [r * 0.42, z1 + h * 0.9])
  prof.push([0, tip])
  lathe(p, c[0], c[1], prof, 4, ((rot + 45) * Math.PI) / 180, true)
}

/** A block against a wall: a back and an underside only where it stands free. */
function block(p: Part, F: LF, a: number, hw: number, d0: number, d1: number, z0: number, z1: number, back = false, bot = false) {
  const q = (s: number, d: number, z: number) => pt(F, a + s * hw, z, d), U = (s: number): V3 => [F.u[0] * s, F.u[1] * s, 0]
  qf(p, q(-1, d1, z0), q(1, d1, z0), q(1, d1, z1), q(-1, d1, z1), F.n)
  for (const s of [-1, 1]) qf(p, q(s, d0, z0), q(s, d1, z0), q(s, d1, z1), q(s, d0, z1), U(s))
  qf(p, q(-1, d0, z1), q(1, d0, z1), q(1, d1, z1), q(-1, d1, z1), [0, 0, 1])
  if (back) qf(p, q(-1, d0, z0), q(1, d0, z0), q(1, d0, z1), q(-1, d0, z1), [-F.n[0], -F.n[1], 0])
  if (bot) qf(p, q(-1, d0, z0), q(1, d0, z0), q(1, d1, z0), q(-1, d1, z0), [0, 0, -1])
}
/** A cap or ledge block with rounded shading: eight shared corners. */
function cap(p: Part, c: XY, u: XY, hu: number, hv: number, z0: number, z1: number) {
  const v: XY = [-u[1], u[0]], P = (s: number, t: number, q: number): V3 => [c[0] + u[0] * hu * s + v[0] * hv * t, c[1] + u[1] * hu * s + v[1] * hv * t, q > 0 ? z1 : z0]
  const N = (s: number, t: number, q: number): V3 => nz([u[0] * s + v[0] * t, u[1] * s + v[1] * t, q * 0.8])
  const Q = (a: number[][]) => { const w = a.map(([s, t, q]) => P(s, t, q)), m = a.map(([s, t, q]) => N(s, t, q)); p.tri(w[0], w[1], w[2], UV, UV, UV, [m[0], m[1], m[2]]); p.tri(w[0], w[2], w[3], UV, UV, UV, [m[0], m[2], m[3]]) }
  for (const s of [-1, 1]) { Q([[s, -1, -1], [s, 1, -1], [s, 1, 1], [s, -1, 1]]); Q([[-1, s, -1], [1, s, -1], [1, s, 1], [-1, s, 1]]); Q([[-1, -1, s], [1, -1, s], [1, 1, s], [-1, 1, s]]) }
}
/** The low model's pinnacle: one slender pyramid. */
function needle(p: Part, c: XY, hu: number, z0: number, tip: number, rot = 0) {
  const N = [0, 1, 2, 3].map((k) => dir(rot + 45 + 90 * k)), r = hu * Math.SQRT2, P = (k: number): V3 => [c[0] + N[k][0] * r, c[1] + N[k][1] * r, z0]
  for (let k = 0; k < 4; k++) { const l = (k + 1) % 4; p.tri(P(k), P(l), [c[0], c[1], tip], UV, UV, UV, [[N[k][0], N[k][1], 0], [N[l][0], N[l][1], 0], [0, 0, 1]]) }
}
/** The outline of a pointed opening: up the left jamb, over the arch, down the right. */
const lancetPath = (ac: number, hw: number, z0: number, z1: number, k: number, seg: number): P2[] => {
  const rise = Math.min(archRise(2 * hw, k), z1 - z0 - 0.1)
  return [[ac - hw, z0], ...archPts(ac - hw, ac + hw, z1 - rise, k, seg), [ac + hw, z0]]
}
/** A wall panel with an opening: no stone behind the glass, no T-joints. */
function holed(p: Part, F: LF, a0: number, a1: number, z0: number, z1: number, h: P2[], d = 0) {
  const n = h.length - 1, m = n / 2, BL: P2 = [a0, z0], BR: P2 = [a1, z0], TL: P2 = [a0, z1], TR: P2 = [a1, z1]
  const t = (a: P2, b: P2, c: P2) => tf(p, pt(F, a[0], a[1], d), pt(F, b[0], b[1], d), pt(F, c[0], c[1], d), F.n)
  if (h[0][1] > z0 + 1e-6) { t(BL, BR, h[n]); t(BL, h[n], h[0]) }
  t(BL, h[0], h[1]); t(BL, h[1], TL); t(BR, h[n], h[n - 1]); t(BR, h[n - 1], TR)
  for (let i = 1; i < m; i++) { t(TL, h[i], h[i + 1]); t(TR, h[n - i], h[n - i - 1]) }
  t(TL, h[m], TR)
}
const wall = (p: Part, F: LF, a0: number, a1: number, z0: number, z1: number, d = 0) => qf(p, pt(F, a0, z0, d), pt(F, a1, z0, d), pt(F, a1, z1, d), pt(F, a0, z1, d), F.n)

/** An openwork flying buttress in shared-corner bars: coping, arched rib, struts. */
function flyerSpan(p: Part, A: XY, B: XY, topA: number, topB: number, botA: number, botB: number, w: number, struts: number) {
  const d = unit2([A[0] - B[0], A[1] - B[1]]), v: XY = [-d[1], d[0]]
  const plan = (s: number): XY => [B[0] + (A[0] - B[0]) * s, B[1] + (A[1] - B[1]) * s]
  const top = (s: number) => topB + (topA - topB) * s, bot = (s: number) => botB + (botA - botB) * Math.sin((s * Math.PI) / 2)
  const sec = (s: number, zt: number, zb: number, hw: number): V3[] => { const q = plan(s); return [[q[0] + v[0] * hw, q[1] + v[1] * hw, zt], [q[0] - v[0] * hw, q[1] - v[1] * hw, zt], [q[0] - v[0] * hw, q[1] - v[1] * hw, zb], [q[0] + v[0] * hw, q[1] + v[1] * hw, zb]] }
  if (!struts) { tube(p, [0, 1].map((s) => sec(s, top(s), bot(s), w / 2))); return }
  tube(p, [0, 1].map((s) => sec(s, top(s), top(s) - 0.6, w / 2)))
  tube(p, [0, 0.5, 1].map((s) => sec(s, bot(s) + 0.6, bot(s), w * 0.42)))
  for (let k = 1; k <= struts; k++) { const s = k / (struts + 1), z0 = bot(s) + 0.5, z1 = top(s) - 0.5; if (z1 - z0 > 0.4) post(p, plan(s), d, 0.15, z0, z1) }
}

// ---------------------------------------------------------------------------

function build(detail: boolean) {
  const D = detail
  const dark = new Part(), stone = new Part(), roof = new Part(), pale = new Part(), win = new Part(), gold = new Part()
  const door = dark // the doors are near black in the photos: they share the dark stone
  const parts = [dark, stone, pale, roof, win, gold]
  let last = 0
  const mark = (label: string) => {
    const t = parts.reduce((s, q) => s + q.triangles, 0)
    if (process.env.DEBUG) console.log(label.padEnd(14), t - last)
    last = t
  }
  const SEG = D ? 3 : 2

  type Win = { k?: number; lights?: number; splay?: number; dep?: number; ring?: boolean; trim?: Part; drop?: number; lip?: number; band?: [number, number]; plain?: boolean; seg?: number; one?: boolean }
  /**
   * A window set back in its wall: the wall panel a0..a1 × z0..z1 with a real
   * opening, splayed jambs, the glass at the back, and tracery on the glass.
   * Returns the outline of the opening on the wall face.
   */
  function window(p: Part, F: LF, rect: [number, number, number, number], ac: number, hw: number, zs: number, zt: number, o: Win = {}): P2[] {
    const k = o.k ?? 0.8, tr = o.trim ?? stone, sp = o.splay ?? 0.5, dep = o.dep ?? 0.7, drop = o.drop ?? 0.4
    if (!D) {
      wall(p, F, ...rect)
      const g = lancetPath(ac, hw, zs, zt, k, 2), e = offset(g, sp, drop)
      if (sp > 0.8) fanPlane(tr, F, e, 0.08)
      fanPlane(win, F, g, sp > 0.8 ? 0.16 : 0.08)
      return e
    }
    const g = lancetPath(ac, hw, zs, zt, k, o.seg ?? SEG), out = offset(g, sp, drop)
    holed(p, F, ...rect, out)
    mould(tr, F, g, [[0, -dep], ...(D && sp > 0.8 && !o.one ? [[sp * 0.5, -dep * 0.62]] as Prof : []), [sp, 0]], { crisp: D && sp > 1.2, drop })
    const under = D && sp > 0.8 && !o.one ? sp * 0.3 : 0 // the sill runs on under a jamb of two slopes
    qf(tr, pt(F, g[0][0] - under, zs, -dep), pt(F, g[g.length - 1][0] + under, zs, -dep), pt(F, out[out.length - 1][0], out[out.length - 1][1], 0), pt(F, out[0][0], out[0][1], 0), [F.n[0], F.n[1], 1])
    fanPlane(win, F, g, -dep)
    if (D && !o.plain) {
      const L = o.lights ?? 2, w = 2 * hw, sw = w / L, a0 = ac - hw, rise = Math.min(archRise(w, k), zt - zs - 0.1), spz = zt - rise, bw = Math.min(0.16, 0.07 + w * 0.016), df = -dep + 0.26
      for (let i = 1; i < L; i++) ridge(tr, F, [[a0 + sw * i, zs], [a0 + sw * i, spz]], bw * (L > 2 && i === L / 2 ? 1.35 : 1), -dep, df)
      const sub: P2[] = [], big = L >= 4 ? 2 : L, bs = w / big
      sub.push([a0, spz])
      for (let i = 0; i < big; i++) { const h = Math.min(bs * 0.8, rise * 0.62); sub.push(...(w > 6 ? [[a0 + bs * (i + 0.18), spz + h * 0.6]] as P2[] : []), [a0 + bs * (i + 0.5), spz + h], ...(w > 6 ? [[a0 + bs * (i + 0.82), spz + h * 0.6]] as P2[] : []), [a0 + bs * (i + 1), spz]) }
      ridge(tr, F, sub, bw, -dep, df)
      if (o.ring !== false) { const r = Math.min(hw * 0.4, rise * 0.24); ridge(tr, F, circlePts(ac, spz + rise * 0.68, r, w > 6 ? 10 : o.seg === 2 ? 4 : 6, o.seg === 2 ? 0 : Math.PI / 6), bw, -dep, df, true) }
      if (L >= 4 && w > 6) for (const s of [-1, 1]) ridge(tr, F, circlePts(ac + (s * bs) / 2, spz + rise * 0.16, bs * 0.2, 6), bw * 0.9, -dep, df, true)
    }
    if (o.band) mould(tr, F, [[ac - hw - 0.5, (o.band[0] + o.band[1]) / 2], [ac + hw + 0.5, (o.band[0] + o.band[1]) / 2]], [[-(o.band[1] - o.band[0]) / 2, -dep], [-(o.band[1] - o.band[0]) / 2, -dep + 0.4], [(o.band[1] - o.band[0]) / 2, -dep + 0.4], [(o.band[1] - o.band[0]) / 2, -dep]], { crisp: true })
    if (o.lip) mould(tr, F, out.slice(1, -1), [[0, 0], [0, o.lip]], { crisp: true })
    return out
  }

  /**
   * A wimperg: a gable over an arch, standing free above the wall top `zw`.
   * Its panel is cut round the arch, its rakes are bars all round with
   * leaves, a roundel sits in it and a flower on top.
   */
  function wimperg(F: LF, arch: P2[], hw: number, zb: number, zt: number, zw: number, o: { panel?: Part; trim?: Part; d?: number; leaves?: number; fin?: number; ring?: boolean } = {}) {
    const pp = D ? o.panel ?? stone : o.trim ?? stone, tr = o.trim ?? stone, d = D || o.d === 0.36 ? o.d ?? 0.3 : 0.15, a = arch.slice(1, -1), ac = (a[0][0] + a[a.length - 1][0]) / 2
    if (!D) zt += (o.fin ?? 0) * 0.6 // the flower, drawn as a longer tip
    const T: P2 = [ac, zt], ed = (z: number) => (hw * (zt - z)) / (zt - zb)
    const run: P2[] = [[ac - hw, zb], ...a.filter((q) => q[1] >= zb && Math.abs(q[0] - ac) < ed(q[1])), [ac + hw, zb]]
    for (let i = 0; i < run.length - 1; i++) tf(pp, pt(F, ...T, d), pt(F, ...run[i], d), pt(F, ...run[i + 1], d), F.n)
    if (!D) {
      const L = pt(F, ac - hw, zb, d), R = pt(F, ac + hw, zb, d), A = pt(F, ...T, d), b = (q: V3): V3 => add(q, F.n, -d)
      qf(tr, L, A, b(A), b(L), [-F.u[0], -F.u[1], 0.5]); qf(tr, R, A, b(A), b(R), [F.u[0], F.u[1], 0.5]); const zk = Math.max(...a.map((q) => q[1])) // the back starts over the arch
      tf(tr, b(pt(F, ac - ed(zk), zk, d)), b(pt(F, ac + ed(zk), zk, d)), b(A), [-F.n[0], -F.n[1], 0])
      return
    }
    const zbk = Math.min(zw, zt - 0.5)
    tf(pp, pt(F, ...T, 0), pt(F, ac - ed(zbk), zbk, 0), pt(F, ac + ed(zbk), zbk, 0), [-F.n[0], -F.n[1], 0])
    const bw = D ? Math.min(0.26, 0.12 + hw * 0.035) : 0.3
    mould(tr, F, [[ac - hw, zb], T, [ac + hw, zb]], [[-bw, -0.07], [0, d + 0.3], [bw, -0.07]], { loop: true })
    if (D) for (const s of [-1, 1]) { // the feet of the rakes
      const l = Math.hypot(hw, zt - zb), q = (e: number, dd: number) => pt(F, ac + s * hw + (s * e * (zt - zb)) / l, zb + (e * hw) / l, dd)
      tf(tr, q(-bw, -0.07), q(0, d + 0.3), q(bw, -0.07), [F.u[0] * s * 0.3, F.u[1] * s * 0.3, -1])
    }
    const top = pt(F, ac, 0, d / 2)
    if (o.fin) flower(tr, xy(top), zt - 0.3, o.fin + 0.2, o.fin * 0.21, D && o.fin > 3)
    if (!D) return
    const archTop = a[(a.length - 1) / 2][1]
    if (o.ring !== false) {
      const h = zt - archTop, z = archTop + h * 0.3
      if (hw > 5) { ridge(tr, F, circlePts(ac, z, Math.min(h * 0.16, ed(z) * 0.5), 8), 0.13, d, d + 0.2, true); ridge(tr, F, [[ac, z + h * 0.17], [ac, zt - 0.6]], 0.12, d, d + 0.2) }
      else ridge(tr, F, [[ac - ed(archTop) * 0.62, archTop + h * 0.02], [ac, z + h * 0.12], [ac + ed(archTop) * 0.62, archTop + h * 0.02]], 0.12, d, d + 0.2)
    }
    const n = o.leaves ?? 3
    for (let i = 1; i <= n; i++) for (const s of [-1, 1]) {
      const z = zb + ((zt - zb) * (i - 0.2)) / n * 0.96, l = Math.hypot(hw, zt - zb), ux = (s * (zt - zb)) / l, uz = hw / l
      leaf(tr, pt(F, ac + s * (ed(z) + bw * 0.7), z, d / 2), [F.u[0] * ux, F.u[1] * ux, uz], [F.n[0], F.n[1], 0], 0.55)
    }
  }

  /** Blind tracery: a pointed panel drawn as a ridge moulding. */
  const blind = (p: Part, F: LF, ac: number, hw: number, z0: number, z1: number, d = 0, head = hw * 1.7) =>
    ridge(p, F, [[ac - hw, z0], [ac - hw, z1 - head], [ac, z1], [ac + hw, z1 - head], [ac + hw, z0]], 0.13, d - 0.01, d + 0.17)

  /** A portal: stepped orders into the wall, doors under a tympanum up a step, and a wimperg. */
  function portal(p: Part, F: LF, rect: [number, number, number, number], ac: number, hw: number, lintel: number, zt: number, sp: number, dep: number, gable: number, o: { fin?: number; gild?: boolean; tr?: Part; panel?: Part; leaves?: number } = {}) {
    const step = 0.2, tr = o.tr ?? stone, g = lancetPath(ac, hw, step, zt - sp * 1.15, 0.8, SEG), out = offset(g, sp)
    if (!D && hw < 1.6) {
      wall(p, F, ...rect)
      fanPlane(tr, F, out, 0.08); wall(door, F, ac - hw, ac + hw, step, lintel, 0.16)
      wimperg(F, out, hw + sp + 0.35, out[1][1] - 0.4, gable, rect[3], { trim: tr, fin: o.fin ?? 2.4 })
      return
    }
    holed(p, F, ...rect, out)
    const n = D ? (hw > 1.6 ? 3 : 2) : 1, prof: Prof = [[0, -dep]]
    for (let i = 0; i < n; i++) {
      const e = (sp * i) / n, e1 = (sp * (i + 1)) / n, d1 = -dep + (dep * (i + 0.6)) / n, d2 = -dep + (dep * (i + 1)) / n; if (D) prof.push([e + 0.06, d1])
      prof.push([e1, d2])
    }
    mould(tr, F, g, prof, { crisp: true })
    qf(tr, pt(F, ac - hw, step, -dep), pt(F, ac + hw, step, -dep), pt(F, out[out.length - 1][0], step, 0), pt(F, out[0][0], step, 0), [0, 0, 1])
    // tympanum over the lintel, two door leaves with a trumeau between them
    const head = g.slice(1, -1), zsp = head[0][1]
    fanPlane(o.gild ? gold : tr, F, [[ac - hw, lintel], ...(zsp > lintel + 0.05 ? head : head.filter((q) => q[1] > lintel)), [ac + hw, lintel]], -dep)
    wall(door, F, ac - hw, ac + hw, step, lintel, -dep)
    const bar4 = (a0: number, a1: number, z0: number, z1: number, d: number) => mould(tr, F, [[(a0 + a1) / 2, z0], [(a0 + a1) / 2, z1]], [[-(a1 - a0) / 2, -dep], [-(a1 - a0) / 2, d], [(a1 - a0) / 2, d], [(a1 - a0) / 2, -dep]], { crisp: true })
    if (D) {
      mould(tr, F, [[ac - hw, lintel], [ac + hw, lintel]], [[-0.22, -dep], [-0.22, -dep + 0.3], [0.22, -dep + 0.3], [0.22, -dep]], { crisp: true })
      if (hw > 1.6) bar4(ac - 0.28, ac + 0.28, step, lintel, -dep + 0.35)
      // jamb figures under canopies
      for (const s of [-1, 1]) for (let i = 0; i < (hw > 1.6 ? 2 : 0); i++) {
        const f = (i + 0.75) / n, q = pt(F, ac + s * (hw + sp * f + 0.02), 0, -dep + dep * f + 0.12)
        lathe(tr, q[0], q[1], [[0.26, 1.6], [0.3, 3], [0.14, 3.6], [0, 4.4]], 4, 0, true)
      }
      const r = (zt - sp * 1.15 - lintel) * 0.2
      ridge(o.gild ? gold : tr, F, [[ac - hw * 0.8, lintel + r * 1.9], [ac + hw * 0.8, lintel + r * 1.9]], 0.12, -dep, -dep + 0.18)
    }
    mould(tr, F, out.slice(1, -1), [[0, 0], [0, D ? 0.3 : 0.36]], { crisp: true })
    wimperg(F, out, hw + sp + 0.35, out[1][1] - 0.4, gable, rect[3], { panel: o.panel, trim: tr, fin: o.fin ?? 2.4, leaves: o.leaves ?? 4, d: D ? undefined : 0.36 })
  }

  /** A stage of a buttress on a plane: the shaft, blind panels on its front and sides, and a weathered cap. */
  function buttress(p: Part, F: LF, a: number, hw: number, d0: number, d1: number, z0: number, z1: number, o: { panels?: number; tiers?: number; cap?: boolean; trim?: Part; sides?: boolean; back?: boolean; bot?: boolean } = {}) {
    const tr = o.trim ?? stone
    block(p, F, a, hw, d0, d1, z0, z1, o.back, o.bot)
    if (D && o.cap !== false) cap(tr, xy(pt(F, a, 0, (d0 + d1 + 0.1) / 2)), xy(F.u), hw + 0.2, (d1 + 0.3 - d0) / 2, z1 - 0.5, z1 + 0.1)
    if (!D) return
    const P = o.panels ?? 2, zb = Math.max(z0, 0.4), T = o.tiers ?? 1, w = (hw - 0.12) / (P || 1)
    for (let t = 0; t < T; t++) for (let i = 0; i < P; i++) {
      const lo = zb + ((z1 - 0.8 - zb) * t) / T + 0.35, hi = zb + ((z1 - 0.8 - zb) * (t + 1)) / T - 0.1
      blind(tr, F, a - hw + 0.12 + w * (2 * i + 1), w - 0.1, lo, hi, d1)
    }
    if (o.sides) for (const s of [-1, 1]) {
      const G = face(xy(pt(F, a + s * hw, 0, (d0 + d1) / 2)), [F.u[0] * s, F.u[1] * s])
      blind(tr, G, 0, (d1 - d0) / 2 - 0.35, zb + 0.4, z1 - 0.9)
    }
  }

  /** A pinnacle in detail, a plain spike in the low model. */
  const pn = (p: Part, c: XY, hu: number, z0: number, z1: number, tip: number, rot = 0, tiers = 0) => (D ? pinn(p, c, hu, z0, z1, tip, rot, tiers) : needle(p, c, hu * 1.1, z0, tip, rot))

  // =========================================================================
  // Central vessel: nave, choir and the 7/12 apse; transept vessel.
  const apseAngles = [-105, -75, -45, -15, 15, 45, 75, 105]
  const bayCentres = (xs: number[]) => xs.slice(0, -1).map((x, i) => [(x + xs[i + 1]) / 2, xs[i + 1] - x] as [number, number])
  const CL0 = AISLE - 0.2
  const clere = (F: LF, w: number, hw: number, lights: number) => {
    const o = window(stone, F, [-w / 2, w / 2, CL0, EAVE], 0, hw, 26, 42.6, { lights, seg: 2, ring: false, splay: 0.55, dep: 0.8, lip: 0, trim: pale })
    if (D) wimperg(F, o, hw + 0.75, o[1][1] + 0.6, 49.6, EAVE, { leaves: 1, fin: 2.2, trim: pale, ring: false })
  }
  for (const s of [-1, 1]) {
    for (const [xc, w] of [...bayCentres(NAVE_BAYS.map((x, i) => (i ? x : XV))), ...bayCentres(CHOIR_BAYS)]) clere(face([xc, s * HW], [0, s]), w, 2.5, 4)
    for (const [x0, x1] of [[XA0, XT0], [XT1, XA1]]) wall(stone, face([(x0 + x1) / 2, s * HW], [0, s]), -(x1 - x0) / 2, (x1 - x0) / 2, CL0, EAVE)
    for (const [y0, y1] of [[HW, 13.6], [13.6, 21.6], [21.6, 29.9], [29.9, YT]]) for (const [x, n] of [[XT0, -1], [XT1, 1]] as [number, number][]) {
      const F = face([x, (s * (y0 + y1)) / 2], [n, 0]), w = y1 - y0
      if (y0 < 13) wall(stone, F, -w / 2, w / 2, CL0, EAVE)
      else clere(F, w, 2.5, 4)
    }
  }
  for (let i = 0; i < 7; i++) {
    const a = apseV(-105 + 30 * i), b = apseV(-75 + 30 * i)
    clere(face([(a[0] + b[0]) / 2, (a[1] + b[1]) / 2], dir(-90 + 30 * i)), Math.hypot(a[0] - b[0], a[1] - b[1]), 1.05, 2)
  }
  mark('clerestory')
  {
    const ov = 0.25
    prism(stone, [[XV, -HW - ov], ...apseAngles.map((t) => apseV(t, AR + ov)), [XV, HW + ov]], EAVE - 0.6, EAVE, true, D)
    box(stone, XT0 - ov, XT1 + ov, -YT + 1.25, YT - 1.25, EAVE - 0.61, EAVE + 0.01, true, D)
  }
  // the roof runs on between the towers to the back of the west gable (its end is inside the gable)
  const XR = XW + 0.8, RI = 0.45
  hipRoof(roof, [[XR, -HW + RI], ...apseAngles.map((t) => apseV(t, AR - RI)), [XR, HW - RI]], EAVE, [[XR, 0], AC], RIDGE)
  gableRoofY(roof, XT0 + RI, XT1 - RI, -YT + 0.6, YT - 0.6, EAVE, RIDGE)
  if (D) {
    const o = HW + 0.06
    for (const s of [-1, 1]) {
      balustrade(pale, [[XV, s * o], [XT0 - 0.06, s * o], [XT0 - 0.06, s * (YT - 1)]], EAVE, 1.15, 3.6)
      balustrade(pale, [[45.72, s * o], [XT1 + 0.06, s * o], [XT1 + 0.06, s * (YT - 1)]], EAVE, 1.15, 3.6)
      rail(roof, [XTC, s * 4.2], [XTC, s * (YT - 0.42)], 0.12, RIDGE - 0.1, RIDGE + 0.55)
    }
    balustrade(pale, apseAngles.map((t) => apseV(t, AR + 0.06)), EAVE, 1.15, 3)
    rail(roof, [X_TE, 0], [XTC - 4.2, 0], 0.12, RIDGE - 0.1, RIDGE + 0.55)
    rail(roof, [XTC + 4.2, 0], AC, 0.12, RIDGE - 0.1, RIDGE + 0.55)
  }
  // the gilt cross on the choir roof
  bar(gold, [AC[0], 0, RIDGE - 0.4], [AC[0], 0, 67.6], D ? 0.22 : 0.4, D ? 0.22 : 0.4)
  bar(gold, [AC[0], -1.5, 65.9], [AC[0], 1.5, 65.9], D ? 0.24 : 0.4, D ? 0.24 : 0.42)
  if (D) lathe(gold, AC[0], 0, [[0, 62.4], [0.55, 63], [0, 63.6]], 6, 0, true)
  mark('vessel')

  // =========================================================================
  // Aisles: the double aisles of nave and choir, the transept aisles.
  const aisleWin = (F: LF, w: number, hw: number) => window(stone, F, [-w / 2, w / 2, GB, AISLE], 0, hw, 3.6, 15.3, { lights: 2, seg: 2, splay: 0.45, dep: 0.7, trim: pale })
  for (const s of [-1, 1]) {
    const Y = (a: number, b: number): [number, number] => (s < 0 ? [-b, -a] : [a, b])
    for (const [xc, w] of [...bayCentres(NAVE_BAYS.map((x, i) => (i ? x : XV))), ...bayCentres(CHOIR_BAYS)]) aisleWin(face([xc, s * AW], [0, s]), w, 2.1)
    for (const [y0, y1] of [[AW, 29.9], [29.9, YT]]) for (const [x, n] of [[XA0, -1], [XA1, 1]] as [number, number][]) aisleWin(face([x, (s * (y0 + y1)) / 2], [n, 0]), y1 - y0, 1.9)
    // flat roof level behind the parapet, and the transverse gablets over each bay (pale lead)
    for (const [x0, x1] of [[XV, XA0], [XA1, 45.72]]) {
      box(stone, x0, x1, ...Y(HW, AW + 0.25), AISLE - 0.55, AISLE, true, D)
      if (D) balustrade(pale, [[x0, s * (AW + 0.05)], [x1, s * (AW + 0.05)]], AISLE, 1.05, 3.2)
    }
    for (const [x0, x1] of [[XA0 - 0.25, XT0], [XT1, XA1 + 0.25]]) box(stone, x0, x1, ...Y(HW, YT - 0.1), AISLE - 0.56, AISLE - 0.01, true, D)
    if (D) for (const x of [XA0 - 0.05, XA1 + 0.05]) { balustrade(pale, [[x, s * (AW + 0.4)], [x, s * (YT - 1)]], AISLE, 1.05, 3.2); tf(pale, [x - 0.2, s * (AW + 0.4), AISLE + 1.05], [x + 0.2, s * (AW + 0.4), AISLE + 1.05], [x, s * (AW + 0.4), AISLE + 0.71], [0, -s, 0]) }
    for (const xs of [NAVE_BAYS, CHOIR_BAYS]) for (let i = 0; i < xs.length - 1; i++) {
      const x0 = xs[i] + 0.3, x1 = xs[i + 1] - 0.3, xm = (x0 + x1) / 2, ye = s * (AW - 0.9), yr = s * (AW - 4.2)
      // hipped to the parapet, as from the south
      qf(roof, [x0, s * HW, AISLE], [x0, ye, AISLE], [xm, yr, 23], [xm, s * HW, 23], [-5.8, 0, 3.6])
      qf(roof, [x1, s * HW, AISLE], [x1, ye, AISLE], [xm, yr, 23], [xm, s * HW, 23], [5.8, 0, 3.6])
      tf(roof, [x0, ye, AISLE], [x1, ye, AISLE], [xm, yr, 23], [0, s * 5.8, 3.3])
    }
    gableRoofY(roof, XA0 + 0.5, XT0, ...Y(HW, YT - 0.4), AISLE - 0.1, 23, 0)
    gableRoofY(roof, XT1, XA1 - 0.5, ...Y(HW, YT - 0.4), AISLE - 0.1, 23, 0)
  }
  mark('aisles')

  // Chevet: ambulatory and seven radiating chapels.
  {
    const amb: XY[] = [[45.72, -AW], ...[-75, -45, -15, 15, 45, 75].map((t) => apseV(t, RM)), [45.72, AW]]
    prism(stone, amb, GB, AISLE, true)
    const inner = apseAngles.map((t) => apseV(t, AR - 0.1))
    const outer: XY[] = [[45.72, -AW], ...[-75, -45, -15, 15, 45, 75].map((t) => apseV(t, RM + 0.3)), [45.72, AW]]
    for (let i = 0; i < outer.length - 1; i++) {
      const o0 = outer[i], o1 = outer[i + 1], i0 = inner[i], i1 = inner[i + 1]
      qf(roof, [o0[0], o0[1], AISLE], [o1[0], o1[1], AISLE], [i1[0], i1[1], 25], [i0[0], i0[1], 25], [(o0[0] + o1[0] - i0[0] - i1[0]) / 2, (o0[1] + o1[1] - i0[1] - i1[1]) / 2, 9])
    }
    // the lean-to's west ends, seen over the aisle roofs
    for (const s of [-1, 1]) tf(roof, [45.73, s * AW, AISLE], [45.73, s * (HW - 0.2), AISLE], [45.73, s * (HW - 0.2), 25.12], [-1, 0, 0])
    for (const phi of [-90, -60, -30, 0, 30, 60, 90]) {
      const q = apseV(phi, RM + RCH * Math.cos(67.5 * D2R))
      const at8 = (t: number, r: number): XY => [q[0] + r * Math.cos((phi + t) * D2R), q[1] + r * Math.sin((phi + t) * D2R)]
      const ang = [-112.5, -67.5, -22.5, 22.5, 67.5, 112.5], W = RCH * Math.sin(22.5 * D2R)
      for (const t of [-90, -45, 0, 45, 90]) {
        const F = face(at8(t, RCH * Math.cos(22.5 * D2R)), dir(phi + t))
        if (Math.abs(t) > 60) wall(stone, F, -W, W, GB, AISLE)
        else window(stone, F, [-W, W, GB, AISLE], 0, 0.8, 3.4, 15.4, { lights: 2, seg: 2, ring: false, splay: 0.35, dep: 0.55, trim: pale })
      }
      const lip = ang.map((t) => at8(t, RCH + 0.32))
      if (D) prism(stone, lip, AISLE - 0.55, AISLE + 0.02, true, true)
      hipRoof(roof, ang.map((t) => at8(t, D ? RCH - 0.45 : RCH)), AISLE + 0.02, [q], 24.2)
      if (D) {
        balustrade(pale, [-67.5, -22.5, 22.5, 67.5].map((t) => at8(t, RCH + 0.1)), AISLE, 1.0, 5)
        for (const t of [-67.5, -22.5, 22.5, 67.5]) {
          post(stone, at8(t, RCH + 0.3), dir(phi + t), 0.5, GB, AISLE - 0.3, 4, true)
          spike(pale, at8(t, RCH + 0.3), 0.4, AISLE - 0.4, AISLE + 1.8, AISLE + 5.4, phi + t)
        }
      } else for (const t of [-22.5, 22.5]) needle(stone, at8(t, RCH), 0.7, GB, AISLE + 6, phi + t)
    }
  }
  mark('chevet')

  // =========================================================================
  // Flying buttresses: wall pier, middle pier, outer pier; two spans, two tiers.
  /** A pier: shaft with blind panels, gablets, and a cluster of pinnacles. */
  const tower = (c: XY, d: XY, hu: number, hv: number, z0: number, z1: number, tip: number, big: boolean) => {
    const ang = Math.atan2(d[1], d[0]) / D2R, zs = 33
    if (!D) { const h = big ? 1.1 : 0.7; post(stone, c, d, h, z0, z1); needle(pale, c, h, z1, tip, ang); return }
    if (!big) { obox(stone, c, d, hu, hv, z0, z1, true); pinn(pale, c, Math.min(hu, hv) * 0.56, z1, z1 + (tip - z1) * 0.35, tip, ang, -1); return }
    obox(stone, c, d, hu, hv, z0, zs, true)
    obox(stone, c, d, hu * 0.72, hv * 0.72, zs, z1, true)
    blind(pale, face([c[0] + d[0] * hu, c[1] + d[1] * hu], d), 0, hv - 0.25, AISLE + 1, zs - 0.4)
    for (const s of [-1, 1]) { const v: XY = [-d[1] * s, d[0] * s]; blind(pale, face([c[0] + v[0] * hv, c[1] + v[1] * hv], v), 0, hu - 0.35, AISLE + 1, zs - 0.4) }
    pinn(pale, c, Math.min(hu, hv) * 0.52, z1, z1 + (tip - z1) * 0.3, tip, ang)
    for (const [s, t] of [[1, -1], [1, 1]]) spike(pale, [c[0] + d[0] * hu * 0.8 * s - d[1] * hv * 0.68 * t, c[1] + d[1] * hu * 0.8 * s + d[0] * hv * 0.68 * t], 0.28, zs - 0.1, z1 - 1, z1 + (tip - z1) * 0.42, ang)
  }
  const span = (A: XY, B: XY, up: boolean) => {
    const h = up ? [EAVE - 1.0, 39.8, EAVE - 3.4, 36.6, 37.2, 33.0, 35.0, 30.4] : [38.9, 36.2, 36.6, 33.4, 32.8, 29.6, 30.6, 27.0]
    if (D) {
      flyerSpan(stone, A, B, h[0], h[1], h[2], h[3], 0.8, 1)
      flyerSpan(stone, A, B, h[4], h[5], h[6], h[7], 0.7, 0)
    } else flyerSpan(stone, A, B, h[0] - 0.4, h[1] - 0.8, h[2] - 1.4, h[3] - 2, 0.9, 0)
  }
  function buttressSet(W: XY, d: XY, midOff: number, outOff: number | null, hv = 0.9, midBig = false) {
    const P = (s: number): XY => [W[0] + d[0] * s, W[1] + d[1] * s], ang = Math.atan2(d[1], d[0]) / D2R
    if (D) post(stone, P(0.35), d, 0.62, AISLE + 1, EAVE - 0.5, 4, true)
    if (D) pinn(pale, P(0.42), 0.46, EAVE - 0.7, EAVE + 2.6, EAVE + 7.8, ang, -1)
    if (midBig) tower(P(midOff), d, 1.8, 1.15, GB, 40, 51, true)
    else tower(P(midOff), d, 0.95, 0.9, AISLE - 0.1, 40.5, 51, false)
    const ho = midBig ? 1.2 : 0.8
    span(P(D ? 0.8 : -0.3), P(midOff - ho), true)
    if (outOff === null) return
    tower(P(outOff + (D ? 0.12 : 0.75)), d, 1.85, 1.1, GB, 38, 50.5, true) // both models reach equally far, so the map sets them equally high
    span(P(midOff + 0.7), P(outOff - (D ? 1.1 : 0.2)), false)
  }
  for (const s of [-1, 1]) {
    for (const x of [...NAVE_BAYS.slice(1, -1), ...CHOIR_BAYS.slice(1)]) buttressSet([x, s * HW], [0, s], MID - HW, AW + 1.9 - HW)
    // transept: rows at y ±13.6 and ±21.6 rise out of the aisle roofs; ±29.9 stands on the ground
    for (const y of D ? [13.6, 21.6, 29.9] : [21.6, 29.9]) for (const [x, n] of [[XT0, -1], [XT1, 1]] as [number, number][]) {
      const inAisle = y < AW, off = n < 0 ? XT0 - XA0 : XA1 - XT1
      buttressSet([x, s * y], [n, 0], inAisle ? off - 1.6 : off + 1.5, null, 0.9, !inAisle)
    }
  }
  for (const t of [-75, -45, -15, 15, 45, 75]) buttressSet(apseV(t), dir(t), RM - AR, RM + 2 * RCH * Math.cos(67.5 * D2R) + 2.4 - AR, 0.55)
  mark('buttresses')

  // =========================================================================
  // Transept fronts (north and south).
  for (const s of [-1, 1]) {
    const F: LF = face([XTC, s * YT], [0, s]), hv = XTC - XT0 // 7.6
    portal(stone, F, [-hv, hv, GB, 21], 0, 2.35, 4.6, 15.6, 2.6, 2.2, 25.6, { fin: 3.2, tr: pale, panel: stone })
    const o = window(stone, F, [-hv, hv, 21, 48.6], 0, 4.35, 22.2, 44.6, { lights: 4, splay: 1.3, dep: 1.2, k: 0.8, band: [26.6, 28.3], drop: 0.3, trim: pale, lip: 0.35 })
    wimperg(F, o, 6.3, o[1][1] - 0.2, 56.6, 48.6, { fin: 3.2, leaves: 4, d: 0.35, trim: pale })
    // the gable behind it
    gableSlab(stone, F, -hv - 0.5, hv + 0.5, 48.4, 65.4, -0.7, 0, true)
    mould(pale, F, [[-hv - 0.5, 48.4], [0, 65.4], [hv + 0.5, 48.4]], [[-0.3, -0.8], [-0.3, 0.3], [0.3, 0.3], [0.3, -0.8]], { loop: true })
    // the wall's top behind the gable, clear of the window's arch
    for (const [x0, x1, z] of [[XT0, XTC - 2.6, 45.4], [XTC - 2.6, XTC + 2.6, 47.4], [XTC + 2.6, XT1, 45.4]]) box(stone, x0, x1, s < 0 ? -YT + 0.05 : YT - 0.7, s < 0 ? -YT + 0.7 : YT - 0.05, z, 48.5, true, true)
    flower(pale, [XTC, s * (YT - 0.25)], 65.2, 4.9, 0.95, D)
    if (D) {
      for (const [a, zt] of [[-4.9, 53.5], [-3.2, 57.2], [3.2, 57.2], [4.9, 53.5]]) blind(pale, F, a, 0.7, 49.8, zt)
      blind(pale, F, 0, 0.7, 57.5, 62)
      for (let i = 1; i <= 6; i++) for (const q of [-1, 1]) { const f = (i - 0.3) / 6.4; leaf(pale, pt(F, q * ((hv + 0.5) * (1 - f) + 0.25), 48.4 + 17 * f, -0.25), [q * F.u[0] * 0.89, q * F.u[1] * 0.89, 0.45], [F.n[0], F.n[1], 0], 0.85) }
      for (const z of [21, 48.4]) balustrade(pale, [xy(pt(F, -6.7, 0, 0.12)), xy(pt(F, 6.7, 0, 0.12))], z, 1.05, 1.4)
      for (const a of [-6.1, 6.1]) blind(pale, F, a, 0.55, 15.5, 20.4)
    }
    // flanking turrets with tall pinnacles, and corner buttresses at the aisle ends
    for (const a of [-8.1, 8.1]) {
      buttress(stone, F, a, 1.35, -1.4, D ? 1.5 : 1.7, GB, 21, { panels: 1, trim: pale })
      buttress(stone, F, a, 1.25, -1.4, 1.2, 21, 48.4, { panels: 1, back: true, trim: pale })
      const c = xy(pt(F, a, 0, -0.1))
      obox(stone, c, [1, 0], 1.0, 1.0, 48.4, 57.5, true)
      pn(pale, c, 0.85, 57.5, 60, 69.4)
      for (const [i, j] of [[-1, 1], [1, 1]].map(([i, j]) => [i, j * s])) if (D) { spike(pale, [c[0] + i * 0.9, c[1] + j * 0.9], 0.28, 48.3, 57, 62, 0) }
    }
    for (const a of [-16.2, 16.2]) {
      buttress(stone, F, a, 1.5, -1.4, D ? 1.5 : 1.7, GB, 21, { panels: 1, back: true, trim: pale })
      buttress(stone, F, a, 1.3, -1.4, 1.1, 21, 41, { panels: 1, back: true, trim: pale })
      const c = xy(pt(F, a, 0, -0.15))
      pn(pale, c, 0.8, 41, 44, 53)
      if (D) for (const [i, j] of [[-1, 1], [1, 1]].map(([i, j]) => [i, j * s])) spike(pale, [c[0] + i * 0.95, c[1] + j * 0.95], 0.26, 40.9, 43, 47.5, 0)
    }
    // aisle ends: side portals, a glazed gallery over them, and the flyers that lean on the turrets
    for (const [x0, x1] of [[XA0, XT0], [XT1, XA1]]) {
      const Fa: LF = face([(x0 + x1) / 2, s * YT], [0, s]), w = (x1 - x0) / 2
      portal(stone, Fa, [-w, w, GB, 21], 0, 1.05, 3.9, 11.5, 1.55, 1.6, 17.0, { fin: 2, leaves: 2, tr: pale, panel: stone })
      window(stone, Fa, [-w, w, 21, 28], 0, 2.1, 22.3, 27, { lights: 3, splay: 0.4, dep: 0.35, ring: false, k: 0.62, trim: pale })
      box(stone, x0, x1, s < 0 ? -YT + 0.42 : YT - 1.4, s < 0 ? -YT + 1.4 : YT - 0.42, AISLE - 1, 28, true) // behind the glass
      qf(stone, [x0, s * YT, 28], [x1, s * YT, 28], [x1, s * (YT - 0.42), 28], [x0, s * (YT - 0.42), 28], [0, 0, 1])
      if (D) {
        for (const z of [21, 28]) balustrade(pale, [xy(pt(Fa, -w + 0.4, 0, 0.1)), xy(pt(Fa, w - 0.4, 0, 0.1))], z, 1.0, 1.5)
        for (const a of [-2.3, 2.3]) blind(pale, Fa, a, 0.5, 14, 20.4)
      }
      const q = x0 < 0 ? 1 : -1, A = xy(pt(F, 0, 0, -0.5)), y = A[1], xt = q > 0 ? XT0 - 1.5 : XT1 + 1.5, xp = q > 0 ? XA0 + 0.3 : XA1 - 0.3
      flyerSpan(stone, [xt, y], [xp, y], 47, 39.5, 44, 34.5, 0.8, D ? 1 : 0)
      if (D) flyerSpan(stone, [xt, y], [xp, y], 38, 33, 35, 29, 0.7, 0)
    }
  }
  mark('transept')

  // =========================================================================
  // Ridge turret over the crossing: a closed octagon and an open lantern, mid grey as in the east and night photos,
  // with the ring of angels at its top, a scaled needle, a gilt star.
  {
    const c: XY = [XTC, 0], ap = 3.95, c8 = Math.cos(Math.PI / 8), r8 = ap / c8, W = ap * Math.tan(Math.PI / 8)
    lathe(stone, c[0], c[1], [[r8, 50], [r8, 66]], 8, Math.PI / 8)
    lathe(stone, c[0], c[1], [[r8, 65.6], [r8 + 0.35, 65.8], [r8 + 0.35, 66.1], [0, 66.1]], 8, Math.PI / 8)
    if (!D) lathe(roof, c[0], c[1], [[r8 + 0.5, 77.2], [r8 + 0.5, 78.4], [2.6, 79.2], [0.24, 101.8], [0, 106.8]], 8, Math.PI / 8)
    else lathe(roof, c[0], c[1], [[0, 77.2], [r8, 77.2], [r8 + 0.55, 77.7], [r8 + 0.55, 78.4], [2.45, 79.2], [2.6, 79.2], [0.24, 101.8], [0.5, 102.4], [0.2, 102.9], [0, 106.8]], 8, Math.PI / 8)
    for (let i = 0; i < 8; i++) {
      const tm = 45 * i, F: LF = face([c[0] + ap * Math.cos(tm * D2R), c[1] + ap * Math.sin(tm * D2R)], dir(tm))
      const g = lancetPath(0, W - 0.5, 66.1, 76.4, 0.75, 2)
      if (D) holed(stone, F, -W, W, 66, 77.3, g)
      else wall(stone, F, -W, W, 66, 77.3)
      if (D) {
        const B: LF = { o: at(F, 0, 0, -0.75), u: [-F.u[0], -F.u[1], 0], n: [-F.n[0], -F.n[1], 0] }, wb = (ap - 0.75) * Math.tan(Math.PI / 8)
        const gi = lancetPath(0, W - 0.62, 66.1, 76.4, 0.75, 2)
        holed(stone, B, -wb, wb, 66, 77.3, gi)
        for (let k = 0; k < g.length - 1; k++) { const m = g.length - 1 - k; qf(stone, at(F, ...g[k]), at(F, ...g[k + 1]), at(B, ...gi[m - 1]), at(B, ...gi[m]), sub(at(F, 0, 72, -0.4), at(F, (g[k][0] + g[k + 1][0]) / 2, (g[k][1] + g[k + 1][1]) / 2, -0.4))) }
        balustrade(stone, [xy(at(F, -W + 0.4, 0, -0.35)), xy(at(F, W - 0.4, 0, -0.35))], 66.1, 1.2, 0.8)
        for (const a of [-0.55, 0.55]) blind(dark, F, a, 0.42, 58.5, 65)
        // the scales of the needle
        for (let k = 0; k < 5; k++) {
          const z = 82 + k * 3.6, r = (2.6 + ((0.24 - 2.6) * (z - 79.2)) / 22.6) * c8, G: LF = face([c[0] + r * Math.cos(tm * D2R), c[1] + r * Math.sin(tm * D2R)], dir(tm))
          const w = r * 0.4
          tf(roof, at(G, -w, z - 0.9, -0.05), at(G, 0, z + 0.5, 0.42), at(G, 0, z + 1.2, -0.25), [F.u[0] * -1 + F.n[0], F.u[1] * -1 + F.n[1], 1])
          tf(roof, at(G, w, z - 0.9, -0.05), at(G, 0, z + 0.5, 0.42), at(G, 0, z + 1.2, -0.25), [F.u[0] + F.n[0], F.u[1] + F.n[1], 1])
          tf(roof, at(G, -w, z - 0.9, -0.05), at(G, 0, z + 0.5, 0.42), at(G, w, z - 0.9, -0.05), [F.n[0], F.n[1], -1])
        }
      } else {
        fanPlane(win, F, g, 0.08)
      }
      // an angel at each corner, wings spread along the ring
      const t = tm + 22.5, q: XY = [c[0] + (r8 + 0.45) * Math.cos(t * D2R), c[1] + (r8 + 0.45) * Math.sin(t * D2R)]
      if (D) {
        lathe(roof, q[0], q[1], [[0.12, 74.3], [0.34, 75.2], [0.24, 77.6], [0.34, 78.5], [0, 79.1]], 4, t * D2R, true)
        obox(stone, [c[0] + (r8 + 0.02) * Math.cos(t * D2R), c[1] + (r8 + 0.02) * Math.sin(t * D2R)], dir(t), 0.22, 0.3, 50, 77.4, false)
      }
    }
    for (let i = 0; i < 4; i += D ? 1 : 2) {
      const t = (Math.PI / 4) * i
      bar(gold, [c[0] - Math.cos(t) * 1.2, c[1], 107.6 - Math.sin(t) * 1.2], [c[0] + Math.cos(t) * 1.2, c[1], 107.6 + Math.sin(t) * 1.2], 0.4, 0.35)
    }
    bar(roof, [c[0], c[1] - 1.1, 104.3], [c[0], c[1] + 1.1, 104.3], 0.35, 0.35)
  }
  mark('turret')

  // =========================================================================
  // West towers.
  const TB = 9.6, BH = 2.0 // corner buttresses: offset from the tower's middle, half-width
  for (const sy of [-1, 1]) {
    const c: XY = [TX, sy * TY]
    for (const [z, h, o] of [[S1, TH, 0.18], [S2, TH, 0.2], [S3, H3, 0.25]]) box(stone, c[0] - h - o, c[0] + h + o, c[1] - h - o, c[1] + h + o, z - 0.55, z + 0.1, true, true)
    for (const n of [[-1, 0], [1, 0], [0, -1], [0, 1]] as XY[]) {
      const F1: LF = face([c[0] + n[0] * TH, c[1] + n[1] * TH], n), F3: LF = face([c[0] + n[0] * H3, c[1] + n[1] * H3], n)
      const isWest = n[0] < 0, isEast = n[0] > 0, isInner = n[1] === -sy, front = isWest || (!isEast && !isInner)
      const innerA = isWest ? (sy > 0 ? 1 : -1) : 0
      if (front) for (const sd of [-1, 1]) {
        const rc = (z0: number, z1: number): [number, number, number, number] => (sd < 0 ? [-TH, 0, z0, z1] : [0, TH, z0, z1])
        const ac = sd * 4.25
        // stage 1: a portal in the inner bay of the west face, tall windows elsewhere, all under wimpergs
        if (sd === innerA) {
          portal(dark, F1, rc(GB, S1), ac, 1.05, 4.6, 12.2, 1.85, 2.2, 17.2, { fin: 2.2, leaves: 3 })
          if (D) { const g = lancetPath(ac, 2.75, 10, 18, 0.8, 3); ridge(stone, F1, g.slice(1, -1), 0.16, 0, 0.25); wimperg(F1, g, 3.2, 14.2, 23.6, S1, { fin: 2.4, panel: dark, d: 0.22, leaves: 3, ring: false }) }
        } else {
          const o = window(dark, F1, rc(GB, S1), ac, 1.87, 3.4, 16.5, { splay: 1.1, dep: 1.5, lights: 2, lip: 0.3 })
          wimperg(F1, o, 3.3, o[1][1], 23.6, S1, { fin: 2.4, panel: dark, leaves: 2 })
        }
        // stage 2: a pair of tall windows
        const o = window(dark, F1, rc(S1, S2), ac, 1.87, 26, 41.4, { splay: 1.1, dep: 1.5, lights: 2, lip: 0.3 })
        wimperg(F1, o, 3.3, o[1][1], 48.4, S2, { fin: 2.8, panel: dark, leaves: 2 })
        if (D) for (const a of [-1, 1]) blind(stone, F1, ac + a, 0.8, 21.6, 25.2)
      } else {
        wall(dark, F1, -TH, TH, GB, S2)
        if (D && isEast) for (const a of [-3.5, 3.5]) blind(stone, F1, a, 2.4, 25, 43)
      }
      // stage 3: one big window under a tall wimperg, a niche each side
      if (D && isInner) {
        wall(dark, F3, -H3, H3, S2, S3)
        for (const a of [-2.4, 2.4]) blind(stone, F3, a, 1.8, 50, 66.5)
      } else {
        const o3 = window(dark, F3, [-H3, H3, S2, S3], 0, 2.05, 50.6, 65.4, { splay: 1.45, dep: 1.7, lights: 2, k: 0.78, lip: 0.4, one: !front })
        wimperg(F3, o3, 3.95, o3[1][1], 74.2, S3, { fin: 2.8, panel: dark, d: 0.4, leaves: 3 })
      }
      if (D) for (const a of [-5.6, 5.6]) { blind(stone, F3, a, 1.0, 50, 66.5, 0, 2.6) }
      if (D && (front || isEast)) balustrade(stone, [xy(pt(F3, -6.2, 0, 0.1)), xy(pt(F3, 6.2, 0, 0.1))], S3 + 0.1, 1.2, 2.5)
      if (D && front) balustrade(stone, [xy(pt(F1, -7.6, 0, 0.02)), xy(pt(F1, 7.6, 0, 0.02))], S2 + 0.1, 1.2, 1.8)

      // buttresses: wide pairs at the corners and a slim one in the middle, stepping back at every stage
      const bt = (a: number, w: number, d1: number, z0: number, z1: number, P: number, T: number) => buttress(dark, F1, a, w, -0.6, d1, z0, z1, { panels: P, tiers: T })
      const pinAt = (a: number, d: number, hu: number, z0: number, z1: number, tip: number, t = 1) => pn(stone, xy(pt(F1, a, 0, d)), hu, z0, z1, tip, 0, t)
      for (const sd of [-1, 1]) {
        const a = sd * TB
        if (front) {
          bt(a, BH, 3.6, GB, S1, 2, 1); pinAt(a, 3.25, 0.5, S1 - 0.1, S1 + 3.2, S1 + 8)
          bt(a, BH - 0.12, 2.9, S1, S2, 2, 1); pinAt(a, 2.5, 0.5, S2 - 0.1, S2 + 3.4, S2 + 9)
        } else if (isEast && sd === sy) bt(a, BH, 0.9, GB, S2, 1, 1)
        const F = F1, lo = front ? S2 : S2 + 0.05
        if (!D) { block(dark, F, a - sd * 0.2, BH - 0.3, -1.0, 1.8, lo, S3, true, !front); if (front) pinAt(a - sd * 0.3, 0.65, 0.6, S3 - 0.1, 79, 88.5); continue }
        buttress(dark, F, a - sd * 0.15, BH - 0.25, -1.0, 2.1, lo, 59, { panels: front ? 2 : 0, cap: front, bot: !front }); if (front) pinAt(a - sd * 0.15, 1.75, 0.45, 58.9, 61.6, 67)
        buttress(dark, F, a - sd * 0.3, BH - 0.4, -1.0, 1.3, 59, S3, { panels: front ? 1 : 0, cap: front })
        pinAt(a - sd * 0.3, 0.65, 0.6, S3 - 0.1, 79, 88.5, -1)
      }
      if (front) {
        bt(0, 0.9, 2.5, GB, S1, 1, 1); pinAt(0, 2.0, 0.4, S1 - 0.1, S1 + 3, S1 + 7)
        bt(0, 0.8, 1.8, S1, S2, 1, 1); pinAt(0, 1.2, 0.5, S2 - 0.1, 54, 62.5)
      }
    }
    // the corner clusters round the octagon, stage on stage
    for (const [ax, ay] of [[-1, -1], [1, -1], [1, 1], [-1, 1]] as XY[]) {
      const st: [number, number, number, number][] = [[8.3, 2.7, S3, 79.5], [8.8, 2.1, 79.5, 86.5], [9.2, 1.55, 86.5, 96], [9.5, 1.05, 96, 100]]
      for (const [i, [o, h, z0, z1]] of st.entries()) {
        if (!D && i > 2) break
        const q: XY = [c[0] + ax * o, c[1] + ay * o]
        if (D) obox(dark, q, [1, 0], h, h, z0, z1, true)
        else post(dark, q, [1, 0], h, z0, z1, 4, true)
        if (i < 3 && D) cap(stone, q, [1, 0], h + 0.17, h + 0.17, z1 - 0.4, z1 + 0.1)
        for (const n of [[ax, 0], [0, ay]] as XY[]) {
          const F: LF = face([q[0] + n[0] * h, q[1] + n[1] * h], n)
          if (i < 1 && D) blind(stone, F, 0, h - 0.4, z0 + 0.4, z1 - 0.7)
        }
        if (i < 3) {
          const e: XY = [q[0] + ax * (h - 0.35), q[1] + ay * (h - 0.35)]; if (D) spike(stone, e, 0.42, z1, z1 + 2.6, z1 + 7.6); else needle(stone, e, 0.5, z1, z1 + 7.6)
        }
      }
      const q: XY = [c[0] + ax * 9.5, c[1] + ay * 9.5]
      if (D) pinn(dark, q, 0.7, 100, 102, 108)
      else needle(dark, q, 1.2, 95.9, 110)
      if (D) for (const [i, j] of [[ax, -ay], [ax, ay], [-ax, ay]]) spike(stone, [q[0] + i * 0.9, q[1] + j * 0.9], 0.24, 95.9, 100.5, 104.5)
    }

    // octagon: a deep window under a wimperg on each face, piers with pinnacles at its corners, a gallery on top
    const c8 = Math.cos(Math.PI / 8), r8 = OA / c8, rs = SA / c8, W = OA * Math.tan(Math.PI / 8)
    lathe(stone, c[0], c[1], [[r8, OCT - 0.6], [r8 + 0.25, OCT - 0.5], [r8 + 0.25, OCT], [0, OCT]], 8, Math.PI / 8)
    for (let i = 0; i < 8; i++) {
      const tm = 45 * i, F: LF = face([c[0] + OA * Math.cos(tm * D2R), c[1] + OA * Math.sin(tm * D2R)], dir(tm))
      const o = window(dark, F, [-W, W, S3, OCT], 0, 1.6, 76.8, 90.4, { splay: 1.05, dep: 1.4, lights: 2, lip: i % 2 ? 0 : 0.4, plain: i % 2 > 0, seg: i % 2 ? 2 : 3, one: i % 2 > 0 })
      if (i % 2 === 0) wimperg(F, o, 2.95, o[1][1], 99.8, OCT, { fin: 2.8, panel: dark, d: 0.4, leaves: 2 })
      if (D) balustrade(stone, [xy(pt(F, -W, 0, 0.05)), xy(pt(F, W, 0, 0.05))], OCT, 1.3, 3.6)
      const tv = tm + 22.5, dv = dir(tv), q: XY = [c[0] + (r8 + 0.25) * dv[0], c[1] + (r8 + 0.25) * dv[1]]
      if (D) obox(dark, q, dv, 0.8, 0.72, S3, 96, true)
      else post(dark, q, dv, 0.76, S3, 96.5)
      if (D) { cap(stone, q, dv, 0.97, 0.89, 95.6, 96.1) }
      pn(dark, q, 0.55, 96, 101, 109.9, tv)
    }
    spire(c, rs)
    kreuzblume(dark, c, SPIRE - 0.5, TOP, D)
  }
  mark('towers')

  /**
   * The openwork spire: eight crocketed ribs, a band at every tier, and in
   * each tier and face a panel pierced by a quatrefoil; above them a tier of
   * two lights, then long slits up to the solid tip. All of it has a back, so
   * the hollow spire can be looked through.
   */
  function spire(c: XY, rs: number) {
    const tipR = 0.6, c8 = Math.cos(Math.PI / 8), rot = Math.PI / 8
    const R = (z: number) => rs + ((tipR - rs) * (z - OCT)) / (SPIRE - OCT)
    if (!D) {
      lathe(dark, c[0], c[1], [[rs, OCT], [tipR, SPIRE], [0, SPIRE]], 8, rot)
      return
    }
    const tiers = [OCT - 0.02, 102.8, 107, 111, 114.7, 118.2], tall = 125.6, slit = 137
    for (let i = 0; i < 8; i++) {
      const d = dir(22.5 + 45 * i), v: XY = [-d[1], d[0]]
      const sec = (z: number, h: number): V3[] => { const r = R(z); return [[c[0] + d[0] * (r + h * 0.7), c[1] + d[1] * (r + h * 0.7), z], [c[0] + d[0] * r + v[0] * h, c[1] + d[1] * r + v[1] * h, z], [c[0] + d[0] * (r - h), c[1] + d[1] * (r - h), z], [c[0] + d[0] * r - v[0] * h, c[1] + d[1] * r - v[1] * h, z]] }
      tube(dark, [sec(OCT, 0.55), sec(slit, 0.38), sec(SPIRE - 0.4, 0.2)])
      const nk = 11
      for (let k = 0; k < nk; k++) { const z = 101 + (k * (SPIRE - 2.5 - 101)) / (nk - 1), r = R(z) + 0.4 - (0.28 * (z - OCT)) / (SPIRE - OCT) - 0.2; leaf(stone, [c[0] + d[0] * r, c[1] + d[1] * r, z], [d[0], d[1], 0.1], [v[0], v[1], 0], 0.85 - k * 0.018) }
    }
    const ringBand = (z: number, h: number) => {
      // three corners in section, shared all the way round
      const sec: [number, number, number, number][] = [[R(z) + 0.12, z + h, 0.6, 0.8], [R(z) - 0.45, z + h, -0.6, 0.8], [R(z) - 0.16, z - h, 0.3, -1]]
      const V = (i: number, j: number): V3 => { const d = dir(22.5 + 45 * i); return [c[0] + d[0] * sec[j][0], c[1] + d[1] * sec[j][0], sec[j][1]] }
      const M = (i: number, j: number): V3 => { const d = dir(22.5 + 45 * i); return nz([d[0] * sec[j][2], d[1] * sec[j][2], sec[j][3]]) }
      for (let i = 0; i < 8; i++) for (let j = 0; j < 3; j++) {
        const k = (j + 1) % 3
        stone.tri(V(i, j), V(i + 1, j), V(i + 1, k), UV, UV, UV, [M(i, j), M(i + 1, j), M(i + 1, k)])
        stone.tri(V(i, j), V(i + 1, k), V(i, k), UV, UV, UV, [M(i, j), M(i + 1, k), M(i, k)])
      }
    }
    for (const z of [...tiers.slice(1), tall, slit]) ringBand(z, 0.3)
    lathe(dark, c[0], c[1], [[0, slit], [R(slit), slit], [R(SPIRE), SPIRE], [0, SPIRE]], 8, rot)
    const sl = (((tipR - rs) / (SPIRE - OCT)) * c8)
    for (let i = 0; i < 8; i++) {
      const n = dir(45 * i + 45), w = (z: number) => R(z) * Math.sin(Math.PI / 8), th = 0.32
      const G = (z: number): LF => { const r = R(z) * c8; return { ...face([c[0] + n[0] * r, c[1] + n[1] * r], n, z), sl } }
      for (let k = 0; k < tiers.length - 1; k++) {
        const z0 = tiers[k], z1 = tiers[k + 1], h = z1 - z0, F = G(z0), hw = (w(z0) + w(z1)) / 2 - 0.35
        const rr = Math.min(hw, h / 2 - 0.16), zc = h / 2
        // four lobes with cusps between them
        const m = k < 3 ? 3 : 2, N = 4 * m // three points to a lobe and cusp, two in the small upper tiers
        const hole = Array.from({ length: N }, (_, j) => {
          const t = m === 3 ? (j * Math.PI) / 6 + Math.PI / 12 : (j * Math.PI) / 4 + Math.PI / 4, cusp = m === 3 ? j % 3 === 1 : j % 2 === 0, rad = cusp ? rr * 0.66 : rr * (m === 3 ? 1 : 1.08)
          return [rad * Math.cos(t), zc + rad * Math.sin(t)] as P2
        })
        const cor = [[w(z1), h], [-w(z1), h], [-w(z0), 0], [w(z0), 0]] as P2[]
        const quadOf = (j: number) => Math.floor(j / m) // corner that hole points j..j+1 look to
        for (const [dd, f] of [[0, 1], [-th, -1]]) {
          const P = (q: P2) => pt(F, q[0], q[1], dd), hint: V3 = [n[0] * f, n[1] * f, -sl * f]
          for (let j = 0; j < N; j++) {
            const j1 = (j + 1) % N
            if (j % m === m - 1) { tf(dark, P(hole[j]), P(cor[quadOf(j)]), P(cor[(quadOf(j) + 1) % 4]), hint); tf(dark, P(hole[j]), P(cor[(quadOf(j) + 1) % 4]), P(hole[j1]), hint) }
            else tf(dark, P(hole[j]), P(cor[quadOf(j)]), P(hole[j1]), hint)
          }
        }
        mould(dark, F, hole, [[0, 0], [0, -th]], { closed: true })
      }
      // the tier of two lights and the long slits
      const F = G(tiers[5]), h = tall - tiers[5], wm = w(tiers[5]) - 0.3
      barAll(dark, F, [[0, 0], [0, h - 0.2]], 0.2, -0.3, 0.05)
      barAll(dark, F, [[-wm, h - 1.8], [0, h - 0.3], [wm, h - 1.8]], 0.2, -0.3, 0.05)
      const S = G(tall), hs = slit - tall
      for (const s of [-1, 1]) for (const [dd, f] of [[0, 1], [-th, -1]]) {
        const a = [[s * w(slit), hs], [s * w(tall), 0], [s * 0.36, 0], [s * 0.24, hs - 1], [s * 0.02, hs]] as P2[]
        for (let j = 1; j < 4; j++) tf(dark, pt(S, ...a[0], dd), pt(S, ...a[j], dd), pt(S, ...a[j + 1], dd), [n[0] * f, n[1] * f, -sl * f])
        if (f > 0) for (let j = 2; j < 4; j++) qf(dark, pt(S, ...a[j], 0), pt(S, ...a[j + 1], 0), pt(S, ...a[j + 1], -th), pt(S, ...a[j], -th), [S.u[0] * -s, S.u[1] * -s, 0])
      }
    }
  }
  mark('spires')

  // West front: the centre bay between the towers.
  {
    const xf = XW + 0.3, F: LF = face([xf, 0], [-1, 0]), W = 6.4, ZT = 48.3
    portal(dark, F, [-W, W, GB, S1], 0, 2.45, 4.6, 14.6, 2.3, 2.6, 21.6, { fin: 3.2, gild: true, leaves: 5 })
    const o = window(dark, F, [-W, W, S1, ZT], 0, 3.35, 26.1, 40.6, { splay: 1.35, dep: 1.6, lights: 4, lip: 0.3 })
    wimperg(F, o, 5.15, o[1][1] - 0.2, 50.4, ZT, { fin: 3.2, panel: dark, leaves: 4 })
    if (D) {
      for (const a of [-2.7, -0.9, 0.9, 2.7]) blind(stone, F, a, 0.75, 21.8, 25.3)
      balustrade(stone, [[xf - 0.3, -4.8], [xf - 0.3, 4.8]], S1 + 0.1, 1.1, 1.0)
      balustrade(stone, [[xf - 0.25, -4.8], [xf - 0.25, 4.8]], S2 + 0.1, 1.3, 0.9)
    }
    for (const z of [S1, S2]) mould(stone, F, [[-6, z - 0.2], [6, z - 0.2]], [[-0.3, 0], [-0.3, 0.2], [0.3, 0.2], [0.3, 0]], { crisp: true })
    // the gable, 0.5 m or more above the nave roof, which runs on between the towers behind it
    gableSlab(dark, F, -W, W, ZT, 62.8, -1.0, 0, true)
    box(dark, xf + 0.02, xf + 1.0, -W, W, 44.5, ZT, false)
    mould(stone, F, [[-W, ZT], [0, 62.8], [W, ZT]], [[-0.3, -1.08], [-0.3, 0.28], [0.3, 0.28], [0.3, -1.08]], { loop: true })
    flower(stone, [xf + 0.4, 0], 62.6, 5.4, 1.05, D)
    if (D) {
      for (const [a, zt] of [[-3.7, 53], [-2.1, 56.2], [2.1, 56.2], [3.7, 53]]) blind(stone, F, a, 0.62, 49.4, zt)
      blind(stone, F, 0, 0.62, 52, 60)
      for (let i = 1; i <= 5; i++) for (const q of [-1, 1]) { const f = (i - 0.3) / 5.4; leaf(stone, pt(F, q * (W * (1 - f) + 0.25), ZT + 14.5 * f, -0.4), [0, -q * 0.9, 0.42], [1, 0, 0], 0.9) }
    }
  }
  mark('westfront')

  // Everything above is drawn from the Domplatte up; the map's lowest ground lies LIFT below it.
  for (const p of parts) for (let i = 1; i < p.pos.length; i += 3) p.pos[i] += LIFT
  const lit = (base: number) => (_p: V3, n: V3) => (n[2] > 0.7 ? 0.45 : base)
  return [
    { part: dark, material: { ...finish('cologne-dark-stone', 0x5a544b), floodlight: lit(1) } },
    { part: stone, material: { ...finish('cologne-stone', 0x8f8371), floodlight: lit(0.95) } },
    { part: pale, material: { ...finish('cologne-pale-stone', 0xb0a48e), floodlight: lit(1) } },
    { part: roof, material: { ...finish('cologne-lead', 0xbcc3c8), floodlight: (_p: V3, n: V3) => (n[2] > 0.2 ? 0.5 : 0.8) } },
    // stained glass: dark at night, as the night photo shows (the stone is floodlit, the windows are not lit from inside)
    { part: win, material: { name: 'glass', color: 0x56646f, roughness: 0.35 } },
    { part: gold, material: { ...finish('cologne-gilt', 0xbf9f55), floodlight: lit(0.9) } },
  ]
}

/**
 * The cross-flower (Kreuzblume) that tops each spire: a stem, a ring of
 * four leaves, and a knob with a smaller flower above.
 */
function kreuzblume(p: Part, c: XY, z0: number, z1: number, detail: boolean) {
  const h = z1 - z0, r = h * 0.2
  // a neck down into the spire's tip, so the flower stands on it and is closed below
  lathe(p, c[0], c[1], [[0.3, z0 - 0.7], [r * 0.55, z0], [r * 0.45, z0 + h * 0.3], [r * 0.75, z0 + h * 0.36], [r * 0.35, z0 + h * 0.44], [r * 0.3, z0 + h * 0.72], [r * 0.5, z0 + h * 0.8], [0, z1]], detail ? 8 : 4, Math.PI / 4, true)
  const arm = h * 0.26
  if (!detail) for (const d of [[1, 0], [0, 1]] as XY[]) bar(p, [c[0] - d[0] * arm, c[1] - d[1] * arm, z0 + h * 0.38], [c[0] + d[0] * arm, c[1] + d[1] * arm, z0 + h * 0.38], h * 0.1, h * 0.09)
  if (detail) for (const d of [[1, 0], [0, 1], [-1, 0], [0, -1]] as XY[]) {
    const z = z0 + h * 0.34
    bar(p, [c[0] + d[0] * r * 0.4, c[1] + d[1] * r * 0.4, z], [c[0] + d[0] * arm, c[1] + d[1] * arm, z + h * 0.1], h * 0.1, h * 0.08)
    if (detail) bar(p, [c[0] + d[0] * r * 0.2, c[1] + d[1] * r * 0.2, z0 + h * 0.76], [c[0] + d[0] * arm * 0.55, c[1] + d[1] * arm * 0.55, z0 + h * 0.83], h * 0.06, h * 0.05)
  }
}

/**
 * Drops the triangles nobody can see: the faces of boxes buried in walls, the
 * feet of pinnacles inside their piers. From points spread over a triangle,
 * rays go out all round its front; if none of them
 * reaches open air, it goes.
 * This pays for the relief. The points and rays are fixed, so the file is the
 * same every time.
 */
function dropHidden(parts: Part[], rays = 26, least = 1): number {
  const T: number[] = [], own: [number, number][] = []
  parts.forEach((p, m) => { for (let i = 0; i < p.pos.length; i += 9) { for (let k = 0; k < 9; k += 3) T.push(p.pos[i + k], -p.pos[i + k + 2], p.pos[i + k + 1]); own.push([m, i]) } })
  const n = own.length, V = Float64Array.from(T), ord = Int32Array.from({ length: n }, (_, i) => i), box: number[] = [], kid: number[] = []
  const mid = (t: number, k: number) => V[t * 9 + k] + V[t * 9 + 3 + k] + V[t * 9 + 6 + k]
  const make = (a: number, b: number): number => {
    const id = kid.length / 3, lo = [1e9, 1e9, 1e9], hi = [-1e9, -1e9, -1e9]; kid.push(0, 0, 0)
    for (let i = a; i < b; i++) for (let k = 0; k < 9; k++) { const x = V[ord[i] * 9 + k]; lo[k % 3] = Math.min(lo[k % 3], x); hi[k % 3] = Math.max(hi[k % 3], x) }
    box.push(...lo.map((x) => x - 1e-6), ...hi.map((x) => x + 1e-6))
    if (b - a <= 4) { kid[id * 3] = -1; kid[id * 3 + 1] = a; kid[id * 3 + 2] = b; return id }
    const w = [0, 1, 2].map((k) => hi[k] - lo[k]), ax = w.indexOf(Math.max(...w))
    ord.subarray(a, b).sort((x, y) => mid(x, ax) - mid(y, ax))
    const h = (a + b) >> 1, l = make(a, h), r = make(h, b); kid[id * 3] = l; kid[id * 3 + 1] = r
    return id
  }
  make(0, n)
  const B = Float64Array.from(box), K = Int32Array.from(kid), st = new Int32Array(128)
  const blocked = (o: V3, d: V3, skip: number, far = 1e6): boolean => {
    let sp = 0; st[sp++] = 0
    const I = d.map((x) => 1 / (x || 1e-12))
    while (sp) {
      const q = st[--sp], b = q * 6
      let t0 = 1e-4, t1 = far
      for (let k = 0; k < 3; k++) { const x = (B[b + k] - o[k]) * I[k], y = (B[b + 3 + k] - o[k]) * I[k]; t0 = Math.max(t0, Math.min(x, y)); t1 = Math.min(t1, Math.max(x, y)) }
      if (t0 > t1) continue
      if (K[q * 3] >= 0) { st[sp++] = K[q * 3]; st[sp++] = K[q * 3 + 1]; continue }
      for (let i = K[q * 3 + 1]; i < K[q * 3 + 2]; i++) {
        const t = ord[i], c = t * 9
        if (t === skip) continue
        const ax = V[c + 3] - V[c], ay = V[c + 4] - V[c + 1], az = V[c + 5] - V[c + 2], bx = V[c + 6] - V[c], by = V[c + 7] - V[c + 1], bz = V[c + 8] - V[c + 2]
        const px = d[1] * bz - d[2] * by, py = d[2] * bx - d[0] * bz, pz = d[0] * by - d[1] * bx, det = ax * px + ay * py + az * pz
        if (Math.abs(det) < 1e-12) continue
        const tx = o[0] - V[c], ty = o[1] - V[c + 1], tz = o[2] - V[c + 2], u = (tx * px + ty * py + tz * pz) / det
        if (u < 0 || u > 1) continue
        const qx = ty * az - tz * ay, qy = tz * ax - tx * az, qz = tx * ay - ty * ax, v = (d[0] * qx + d[1] * qy + d[2] * qz) / det
        if (v < 0 || u + v > 1) continue
        if ((bx * qx + by * qy + bz * qz) / det > 1e-4 && (bx * qx + by * qy + bz * qz) / det < far) return true
      }
    }
    return false
  }
  // points over a triangle: near its corners and edges first, then inside
  const W: V3[] = [[0.94, 0.03, 0.03], [0.03, 0.94, 0.03], [0.03, 0.03, 0.94], [0.49, 0.49, 0.02], [0.02, 0.49, 0.49], [0.49, 0.02, 0.49], [0.34, 0.33, 0.33]]
  for (let i = W.length; i < 400; i++) { let u = (i * 0.7548777) % 1, v = (i * 0.5698403) % 1; if (u + v > 1) { u = 1 - u; v = 1 - v } const w: V3 = [u, v, 1 - u - v]
    if (i % 3) { const k = i % 9 > 5 ? 2 : i % 9 > 2 ? 1 : 0, l = (k + 1) % 3; w[l] += w[k] - 0.012; w[k] = 0.012 } // two in three along the edges
    W.push(w) }
  const SKY: V3[] = [[0.01, 0.013, 1], [0.7, 0.1, 0.7], [-0.7, 0.1, 0.7], [0.1, 0.7, 0.7], [0.1, -0.7, 0.7]]
  const gone = parts.map(() => new Set<number>())
  for (let t = 0; t < n; t++) {
    const c = t * 9, A: V3 = [V[c], V[c + 1], V[c + 2]], e: V3 = [V[c + 3] - A[0], V[c + 4] - A[1], V[c + 5] - A[2]], f: V3 = [V[c + 6] - A[0], V[c + 7] - A[1], V[c + 8] - A[2]]
    const N = nz([e[1] * f[2] - e[2] * f[1], e[2] * f[0] - e[0] * f[2], e[0] * f[1] - e[1] * f[0]])
    const h: V3 = Math.abs(N[2]) < 0.9 ? [0, 0, 1] : [1, 0, 0], a = nz([N[1] * h[2] - N[2] * h[1], N[2] * h[0] - N[0] * h[2], N[0] * h[1] - N[1] * h[0]])
    const b: V3 = [N[1] * a[2] - N[2] * a[1], N[2] * a[0] - N[0] * a[2], N[0] * a[1] - N[1] * a[0]]
    const area = Math.hypot(e[1] * f[2] - e[2] * f[1], e[2] * f[0] - e[0] * f[2], e[0] * f[1] - e[1] * f[0]) / 2, points = Math.round(Math.min(400, 36 + area * 8))
    let seen = 0
    for (let i = 0; i < points && seen < least; i++) {
      const o = [0, 1, 2].map((k) => A[k] + e[k] * W[i][1] + f[k] * W[i][2] + N[k] * 1e-3) as V3
      for (let j = 0; j < rays && seen < least; j++) {
        const w = (j + 0.5) / rays, s = Math.sqrt(1 - w * w), p = j * 2.39996 + i * 0.9
        const d = [0, 1, 2].map((k) => N[k] * w + s * (a[k] * Math.cos(p) + b[k] * Math.sin(p))) as V3
        // open: 11 m of free air (less where it meets the ground), and the sky in sight from there
        const g = d[2] < -0.02 ? Math.min(11, o[2] / -d[2]) : 11
        if (blocked(o, d, t, g)) continue
        const e = [o[0] + d[0] * g, o[1] + d[1] * g, o[2] + d[2] * g + 0.01] as V3
        if (SKY.every((s) => blocked(e, s, -1))) continue
        seen++
      }
    }
    if (seen < least) gone[own[t][0]].add(own[t][1])
  }
  parts.forEach((p, m) => {
    const keep = (q: number[], per: number) => q.filter((_, i) => !gone[m].has(Math.floor(i / (per * 3)) * 9))
    p.uv = keep(p.uv, 2); p.nrm = keep(p.nrm, 3); p.pos = keep(p.pos, 3)
  })
  return gone.reduce((s, g) => s + g.size, 0)
}

/**
 * A flat footing at y = 0, always under the ground, where the terrain grid dips lowest (the south choir). The map sets a
 * model by the lowest ground under a sample of its lowest points: with the same footing in both files, both stand equally high.
 */
function footing(p: Part) {
  const at = (i: number, j: number): V3 => [33 + 2.8 * i, 0, 22.5 + 2.4 * j]
  for (let i = 0; i < 4; i++) for (let j = 0; j < 2; j++) {
    const q = [at(i, j), at(i + 1, j), at(i + 1, j + 1), at(i, j + 1)]
    for (const t of [[0, 2, 1], [0, 3, 2]]) for (const k of t) { p.pos.push(...q[k]); p.nrm.push(0, 1, 0); p.uv.push(0, 0) }
  }
}

if (import.meta.main) {
  const extras = { name: 'Cologne Cathedral', source: 'generators/cologne-cathedral.ts' }
  for (const [file, D, tris, bytes, trisCap, byteCap] of [
    ['cologne-cathedral.glb', false, 6450, 238_000, 6500, 243_000],
    ['cologne-cathedral.detail.glb', true, 39_700, 1_446_000, 40_000, 1_500_000],
  ] as [string, boolean, number, number, number, number][]) {
    const all = build(D), hidden = dropHidden(all.map((q) => q.part))
    footing(all[1].part)
    const parts = all.filter((q) => q.part.triangles), n = parts.reduce((s, q) => s + q.part.triangles, 0), size = writeGlb('size', parts).length
    if (process.env.DEBUG) console.log(file, n, 'triangles', size, 'bytes before closing; hidden', hidden)
    const added = process.env.NOLIMIT ? 0 : closeUp(parts, roomFor(n, tris, size, bytes))
    if (process.env.DEBUG) console.log('closed', added)
    await writeModel(file, 'Cologne Cathedral', parts, process.env.NOLIMIT ? 1e9 : trisCap, process.env.NOLIMIT ? 1e9 : byteCap, extras)
  }
}
