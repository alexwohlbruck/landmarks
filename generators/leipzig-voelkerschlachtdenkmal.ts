/**
 * Völkerschlachtdenkmal (Monument to the Battle of the Nations), Leipzig: Bruno Schmitz, 1898-1913.
 * Original procedural geometry, CC0-1.0. Two models from one source: low, and a detail GLB.
 *
 * FRAME. The front (relief, forecourt, pool) faces the model's south, true bearing 310.2 (north-west), so the
 * placement's bearing is 130.2, the main axis of OSM's building parts. Anchor: the centre of the great steps as
 * surveyed in GeoSN's LoD2 and surface model, 12.413290 51.312338. OSM's parts are the same size and shape but
 * lie 2.6 m to the west of the survey; the terrain the map draws follows the survey, so the anchor does too.
 *
 * GROUND. y = 0 is the forecourt before the relief, 145.05 m a.s.l., the lowest ground under the model. The
 * monument stands on an artificial mound: at the sides and back the lawn meets the terrace kerb at 17.0-17.6 m,
 * beside the relief at 7.6 m. The mound, the pool, the paving and the grass are the map's; every wall here runs
 * down to y = 0 and sinks into the mound. The published height of 91 m counts from the pool's level about 4.3 m
 * lower: the surface model has the platform's parapet at 230.8 m a.s.l., 90.1 m above the ground at the pool
 * and 85.75 m above y = 0.
 * LIFT. The ground the map draws ramps up towards the walls that hold back the mound: to about 4 m at the arms' inner
 * faces and 1.6 m at the foot of the lower flights. So the arms' five openings start at 4.6 m (in the photos 0.85 m),
 * their slots by the corner at 5.3-5.85 m (3.6 m), and the lower flights at 2.1 m, over plain wall down to y = 0. The arms' inner faces
 * stand 0.7 m further in than measured, clear of that slope.
 *
 * SOURCES
 * - GeoSN, DOM1 and DGM1 (1 m), LoD2, DOP20, https://www.geodaten.sachsen.de/, DL-DE-BY-2.0.
 * - OpenStreetMap way/21357018 and its building parts, ODbL.
 * - Photos (Wikimedia Commons):
 *   "Völkerschlachtdenkmal mit Wasserbecken Luftaufnahme Mai 2023 von schräg hinten" and
 *     "Ritterfiguren am Völkerschlachtdenkmal", RealPixelStreet, CC BY-SA 4.0: back and side, steps, guardians;
 *   "Völkerschlachtdenkmal Leipzig beim Nacht", Stein53, CC BY-SA 4.0: the square front view, and the floodlight;
 *   "Völkerschlachtdenkmal Tag" and "Völkerschlachtdenkmal Nacht", Tobi 87, CC BY-SA 3.0: front, wing walls, night;
 *   "Völkerschlachtdenkmal in Leipzig 2H1A7916WI", Kora27, CC BY-SA 4.0: the crown;
 *   "Völkerschlachtdenkmal Leipzig von der Friedhofseite aufgenommen", Karl-Heinz Schmidt, CC BY-SA 3.0: a corner;
 *   "Leipzig - Völkerschlachtdenkmal (4)", Fred Romero, CC BY 2.0: crown and cornice;
 *   "Erzengel (27606921792)", wolfgang.mller54, CC BY 2.0: Saint Michael;
 *   "Fassadendetail 1 Völkerschlachtsdenkmal", Furfur, CC BY-SA 3.0: relief and stairs.
 *
 * MEASURED (surface model, 1 m): terrace, steps (21.2, 24.0, 26.8), cornice, corner blocks, guardians' ledge 61.0,
 * drum top 75.5, dome steps, platform and parapet; the steps' and terrace's plan; relief wall tiers, both pairs of flights,
 * wing walls and arms. FROM OSM: axis, 13.5/15/18 m plan of the body, dome rings.
 * SCALED FROM THE SQUARE FRONT PHOTO (its camera solved from measured edges, good to about 0.3 m): arched
 * windows, body batter, small windows, doors, corner steps of the body, relief figures, letters.
 * ESTIMATED: depths of recesses and reliefs, the guardians' roundness (12 figures, about 11 m by the photo),
 * the number of stair steps (drawn at about half the real count), courses (real ones are about 0.6 m, drawn
 * 0.9 m on the body, 1.5 m on the walls), the arched windows' depth (the reveal in the corner photo is about 3 m deep; drawn 2.8 m
 * to the frame), the wedge stones round them (41 to an arch in three
 * lengths, those at the sides level with the courses they run into; the real ones vary freely).
 * The south-western arm was scaffolded in the front photos and is drawn as the mirror of the other.
 * The other three sides' floodlight is assumed to match the front's.
 * At night the windows and the small door stay dark (both night photos); only the arms' openings glow.
 * LEFT OUT: pool, its steps and blocks (separate structures), the low bench at the arms' foot, railings, lightning rods, minor relief figures.
 */
import { writeFileSync } from 'node:fs'
import { closeUp, roomFor } from './close-backs'
import { Pen, strokes } from './lettering'
import { Part, writeGlb, cross, sub, type MaterialSpec, type V3 } from './mesh'
import { finish, PALETTE } from './palette'

type P2 = [number, number]
/** Maps (u right, h up, d out of the face) to the model: x right, y back, z up; the front looks to -y. */
type Place = (u: number, h: number, d: number) => V3

const dot = (a: V3, b: V3) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2]
const rad = Math.PI / 180

// ---- measured levels, metres above the forecourt (145.05 m a.s.l.)
const PLAT = 18.12 // the terrace round the monument, level with the crypt door: 17.85 measured, plus the 0.3 m the map sinks a model
const STEP = [[28.5, 21.2], [25.2, 24.0], [21.7, 26.8]] // half width and top of the three great steps
const SLOT = 6.9 // half width of the niche with the flights to the doors, and radius of the great arches
const ARCH = 32.3, SILL = 30.3 // centre and sill of the great arched windows
const BODY0 = 29.3, BODY1 = 49.6 // the battered body
const MAIN = 12.05 // half width of the body's main faces
const aOut = (h: number) => 18.1 - ((h - 30.8) * 1.5) / 18.8 // the main faces' distance from the centre
const bOut = (h: number) => aOut(h) - 1.6 // the corners behind them
const RING = 61.0 // the ledge the guardians stand on
const TOP = 85.75

function build(D: boolean) {
  const ash = new Part(), rough = new Part(), tread = new Part(), glass = new Part(), entrance = new Part(), wedge = new Part()
  const leaf = D ? wedge : glass // door leaves, not glazing, which would mirror the sky

  // ---------------------------------------------------------------- tools
  /** A convex polygon turned to face `n`. */
  const fan = (p: Part, q: V3[], n: V3) => {
    let g: V3 = [0, 0, 0]
    for (let i = 1; i + 1 < q.length; i++) { const c = cross(sub(q[i], q[0]), sub(q[i + 1], q[0])); g = [g[0] + c[0], g[1] + c[1], g[2] + c[2]] }
    const r = D && dot(g, n) < 0 ? [q[0], ...q.slice(1).reverse()] : dot(g, n) < 0 ? [...q].reverse() : q // a hollow corner may come first
    for (let i = 1; i + 1 < r.length; i++) {
      const c = cross(sub(r[i], r[0]), sub(r[i + 1], r[0]))
      if (Math.hypot(...c) > 1e-7) p.tri(r[0], r[i], r[i + 1])
    }
  }
  const out = (pl: Place, u = 0, h = 0): V3 => sub(pl(u, h, 1), pl(u, h, 0))
  /** A solid on a face: a convex outline from d0 out to d1, its front drawn in by `bev`. */
  const block = (p: Part, pl: Place, q: P2[], d0: number, d1: number, bev = 0, back = false) => {
    const area = q.reduce((s, a, i) => { const b = q[(i + 1) % q.length]; return s + a[0] * b[1] - b[0] * a[1] }, 0)
    const o = D && area < 0 ? [q[0], ...q.slice(1).reverse()] : area < 0 ? [...q].reverse() : q, n = o.length
    const e = o.map((a, i) => { const b = o[(i + 1) % n], l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1; return [(b[1] - a[1]) / l, -(b[0] - a[0]) / l] as P2 }) // outward normals
    const f = o.map((a, i) => { // corners moved in by `bev`
      const m = e[(i + n - 1) % n], k = e[i], c = Math.max(0.35, 1 + m[0] * k[0] + m[1] * k[1])
      return [a[0] - ((m[0] + k[0]) * bev) / c, a[1] - ((m[1] + k[1]) * bev) / c] as P2
    })
    const F = f.map(([u, h]) => pl(u, h, d1)), B = o.map(([u, h]) => pl(u, h, d0)), nn = sub(F[0], pl(f[0][0], f[0][1], d0))
    fan(p, F, nn)
    if (back) fan(p, B, [-nn[0], -nn[1], -nn[2]])
    for (let i = 0; i < n; i++) {
      if (!back && e[i][1] < -0.99 && (pl(o[i][0], o[i][1], d0)[2] < 0.01 || (D ? o[i][1] === SILL : p !== ash || [70.8, SILL].includes(o[i][1])))) continue // no undersides on what stands on something
      const j = (i + 1) % n, c = pl(o[i][0], o[i][1], d0), side = sub(pl(o[i][0] + e[i][0], o[i][1] + e[i][1], d0), c)
      fan(p, [B[i], B[j], F[j], F[i]], [side[0] + nn[0] * 1e-3, side[1] + nn[1] * 1e-3, side[2] + nn[2] * 1e-3])
    }
  }
  const rect = (u0: number, u1: number, h0: number, h1: number): P2[] => [[u0, h0], [u1, h0], [u1, h1], [u0, h1]]
  const bar = (p: Part, pl: Place, u0: number, u1: number, h0: number, h1: number, d0: number, d1: number, bev = 0, back = false) => block(p, pl, rect(u0, u1, h0, h1), d0, d1, bev, back)
  /** An upright box in plan coordinates; `r` rounds its top edge. */
  const box = (p: Part, x0: number, x1: number, y0: number, y1: number, z0: number, z1: number, r = 0, top = p, under = false) => {
    const R = (i: number, z: number): V3[] => [[x0 + i, y0 + i, z], [x1 - i, y0 + i, z], [x1 - i, y1 - i, z], [x0 + i, y1 - i, z]]
    const s = r ? [R(0, z0), R(0, z1 - r), R(r, z1)] : [R(0, z0), R(0, z1)]
    p.loft(s); top.cap(s[s.length - 1], true)
    if (under) p.cap(s[0], false)
  }
  /** Ellipses stacked along h: [centre u, centre d, radius u, radius d, h]. */
  const stack = (p: Part, pl: Place, rows: number[][], n: number, topCap = true, bottom = false) => {
    const pt = ([cu, cd, ru, rd, h]: number[], i: number) => { const a = ((i + 0.5) / n) * 2 * Math.PI; return pl(cu + ru * Math.cos(a), h, cd + rd * Math.sin(a)) }
    const o = pl(0, 0, 0)
    const nr = (k: number, i: number): V3 => { // smooth round and along, so neighbours share their corners
      const lo = rows[Math.max(0, k - 1)], hi = rows[Math.min(rows.length - 1, k + 1)], r = rows[k], a = ((i + 0.5) / n) * 2 * Math.PI, dh = hi[4] - lo[4] || 1
      const g = Math.max(-2, Math.min(2, (lo[2] + lo[3] - hi[2] - hi[3]) / 2 / dh)), A = Math.cos(a) / Math.max(0.1, r[2]), B = Math.sin(a) / Math.max(0.1, r[3]), q = Math.hypot(A, B)
      const v = sub(pl(A / q, g, B / q), o), l = Math.hypot(...v)
      return [v[0] / l, v[1] / l, v[2] / l]
    }
    for (let k = 0; k + 1 < rows.length; k++) for (let i = 0; i < n; i++) {
      const a = pt(rows[k], i), b = pt(rows[k], i + 1), c = pt(rows[k + 1], i + 1), d = pt(rows[k + 1], i), a0 = nr(k, i), b0 = nr(k, i + 1), c0 = nr(k + 1, i + 1), d0 = nr(k + 1, i)
      p.tri(a, b, c, undefined, undefined, undefined, [a0, b0, c0]); p.tri(a, c, d, undefined, undefined, undefined, [a0, c0, d0])
    }
    const up = sub(pl(0, 1, 0), pl(0, 0, 0)), end = (r: number[], s: number) => fan(p, Array.from({ length: n }, (_, i) => pt(r, i)), [up[0] * s, up[1] * s, up[2] * s])
    if (topCap) end(rows[rows.length - 1], 1)
    if (bottom) end(rows[0], -1)
  }
  /** A round limb between two points of a face frame. */
  const limb = (p: Part, pl: Place, a: V3, b: V3, ra: number, rb: number, n: number) => {
    const A = pl(...a), B = pl(...b), d = sub(B, A), l = Math.hypot(...d), w: V3 = [d[0] / l, d[1] / l, d[2] / l]
    const h: V3 = Math.abs(w[2]) < 0.8 ? [0, 0, 1] : [1, 0, 0]
    let s = cross(w, h); const sl = Math.hypot(...s); s = [s[0] / sl, s[1] / sl, s[2] / sl]
    const t = cross(w, s), at = (c: V3, r: number, i: number): [V3, V3] => { const g = (i / n) * 2 * Math.PI, m = [0, 1, 2].map((k) => s[k] * Math.cos(g) + t[k] * Math.sin(g)) as V3; return [[c[0] + m[0] * r, c[1] + m[1] * r, c[2] + m[2] * r], m] }
    for (let i = 0; i < n; i++) {
      const [a0, m0] = at(A, ra, i), [a1, m1] = at(A, ra, i + 1), [b0] = at(B, rb, i), [b1] = at(B, rb, i + 1)
      p.tri(a0, a1, b1, undefined, undefined, undefined, [m0, m1, m1]); p.tri(a0, b1, b0, undefined, undefined, undefined, [m0, m1, m0])
    }
    fan(p, Array.from({ length: n }, (_, i) => at(A, ra, i)[0]), [-w[0], -w[1], -w[2]])
    fan(p, Array.from({ length: n }, (_, i) => at(B, rb, i)[0]), w)
  }
  /** A smooth limb through several points [u, h, d, radius] of a face frame. */
  const tube = (p: Part, pl: Place, pts: number[][], n: number) => {
    const o = pl(0, 0, 0), ref = sub(pl(0, 0, 1), o), P = pts.map(([u, h, d]) => pl(u, h, d)), unit = (v: V3): V3 => { const l = Math.hypot(...v) || 1; return [v[0] / l, v[1] / l, v[2] / l] }
    const rings = P.map((c, k) => {
      const t = unit(sub(P[Math.min(P.length - 1, k + 1)], P[Math.max(0, k - 1)])), a = unit(cross(t, ref)), b = cross(a, t)
      return Array.from({ length: n }, (_, i) => { const g = (i / n) * 2 * Math.PI, m = [0, 1, 2].map((x) => a[x] * Math.cos(g) + b[x] * Math.sin(g)) as V3; return [[0, 1, 2].map((x) => c[x] + m[x] * pts[k][3]) as V3, m] as [V3, V3] })
    })
    for (let k = 0; k + 1 < rings.length; k++) for (let i = 0; i < n; i++) {
      const j = (i + 1) % n, [a, an] = rings[k][i], [b, bn] = rings[k][j], [c, cn] = rings[k + 1][j], [d, dn] = rings[k + 1][i]
      p.tri(a, b, c, undefined, undefined, undefined, [an, bn, cn]); p.tri(a, c, d, undefined, undefined, undefined, [an, cn, dn])
    }
    const L = rings.length - 1
    fan(p, rings[0].map((x) => x[0]), sub(P[0], P[1])); fan(p, rings[L].map((x) => x[0]), sub(P[L], P[L - 1]))
  }
  /** One of the four sides: 0 front, 1 right, 2 back, 3 left; d is the distance from the centre. */
  const side = (k: number): Place => { const c = Math.round(Math.cos(k * 90 * rad)), s = Math.round(Math.sin(k * 90 * rad)); return (u, h, d) => [u * c + d * s, u * s - d * c, h] }
  /** A radial frame of the round upper stage, `deg` counter-clockwise from the front. */
  const radial = (deg: number): Place => { const c = Math.cos(deg * rad), s = Math.sin(deg * rad); return (u, h, d) => [u * c + d * s, u * s - d * c, h] }
  /** The body's plan: a square of half `a` with its corners stepped back to `b`, main faces 2w wide. */
  const plus = (a: number, w: number, b: number, z: number): V3[] => {
    const q: P2[] = [[w, -a], [w, -b], [b, -b], [b, -w], [a, -w]], r: V3[] = []
    for (let k = 0; k < 4; k++) { const c = Math.round(Math.cos(k * 90 * rad)), s = Math.round(Math.sin(k * 90 * rad)); for (const [x, y] of q) r.push([x * c - y * s, x * s + y * c, z]) }
    return r
  }
  const plusCap = (p: Part, a: number, w: number, b: number, z: number) => {
    p.cap([[-w, -a, z], [w, -a, z], [w, -b, z], [-w, -b, z]], true); p.cap([[-w, b, z], [w, b, z], [w, a, z], [-w, a, z]], true)
    p.cap([[-b, -b, z], [b, -b, z], [b, b, z], [-b, b, z]], true)
    p.cap([[-a, -w, z], [-b, -w, z], [-b, w, z], [-a, w, z]], true); p.cap([[b, -w, z], [a, -w, z], [a, w, z], [b, w, z]], true)
  }
  const circle = (r: number, z: number, n: number): V3[] => Array.from({ length: n }, (_, i) => { const a = (i / n) * 2 * Math.PI; return [r * Math.cos(a), r * Math.sin(a), z] })
  /** A turned wall, smooth round the axis. */
  const turned = (p: Part, rows: P2[], n: number, top = p) => {
    for (let k = 0; k + 1 < rows.length; k++) {
      const [r0, z0] = rows[k], [r1, z1] = rows[k + 1], l = Math.hypot(r1 - r0, z1 - z0), nr = (z1 - z0) / l, nz = (r0 - r1) / l
      const to = Math.abs(z1 - z0) < 1e-6 ? top : p, A = circle(r0, z0, n), B = circle(r1, z1, n)
      for (let i = 0; i < n; i++) {
        const j = (i + 1) % n, m = (q: number): V3 => [Math.cos((q / n) * 2 * Math.PI) * nr, Math.sin((q / n) * 2 * Math.PI) * nr, nz]
        to.tri(A[i], A[j], B[j], undefined, undefined, undefined, [m(i), m(i + 1), m(i + 1)]); to.tri(A[i], B[j], B[i], undefined, undefined, undefined, [m(i), m(i + 1), m(i)])
      }
    }
    top.cap(circle(rows[rows.length - 1][0], rows[rows.length - 1][1], n), true)
  }

  // ---------------------------------------------------------------- terrace, plinth, great steps
  const kerb = 31.3, edge = 30.6, FZ = -9.5
  box(ash, -edge, edge, FZ + 0.01, edge, 0, PLAT, 0, tread)
  box(ash, -kerb, -edge, FZ, kerb, 0, PLAT + 0.32); box(ash, edge, kerb, FZ, kerb, 0, PLAT + 0.32); box(ash, -edge, edge, edge, kerb, 0, PLAT + 0.32)
  { // the plinth that shows below the steps at the front, battered and rough
    const w = (h: number) => 30.2 - (h * 1.75) / 21.2, rows: P2[] = [], R = (h: number, d: number): P2 => [w(h) + d, h]
    if (D) { rows.push(R(0, 0)); for (let i = 0; i < 10; i++) { const a = 1 + i * 1.95, b = a + 1.95; rows.push(R(a + 0.1, -0.16), R(a + 0.26, 0), R(b - 0.1, 0)) } } else rows.push(R(0, 0), R(16.6, 0), R(20.4, 0))
    for (let k = 0; k + 1 < rows.length; k++) {
      const [a, h0] = rows[k], [b, h1] = rows[k + 1], front = (u0: number, u1: number) => rough.quad([Math.max(-a, Math.min(a, u0)), -a, h0], [Math.max(-a, Math.min(a, u1)), -a, h0], [Math.max(-b, Math.min(b, u1)), -b, h1], [Math.max(-b, Math.min(b, u0)), -b, h1])
      if (h0 < 16.5) front(-99, 99); else { front(-99, -SLOT); front(SLOT, 99) } // open where the landing leads to the crypt door
      rough.quad([a, -a, h0], [a, FZ, h0], [b, FZ, h1], [b, -b, h1]); rough.quad([-a, FZ, h0], [-a, -a, h0], [-b, -b, h1], [-b, FZ, h1])
      const k0 = 28.1 // and closed against the first great step, which stands just inside it
      if (h0 > 16.5) for (const q of [-1, 1]) { fan(rough, [[q * SLOT, -a, h0], [q * SLOT, -k0, h0], [q * SLOT, -k0, h1], [q * SLOT, -b, h1]], [-q, 0, 0]); fan(rough, [[q * a, FZ, h0], [q * k0, FZ, h0], [q * k0, FZ, h1], [q * b, FZ, h1]], [0, 1, 0]) }
      if (k + 2 === rows.length) { for (const q of [-1, 1]) { fan(rough, [[q * SLOT, -b, h1], [q * b, -b, h1], [q * k0, -k0, h1], [q * SLOT, -k0, h1]], [0, 0, 1]); fan(rough, [[q * b, -b, h1], [q * b, FZ, h1], [q * k0, FZ, h1], [q * k0, -k0, h1]], [0, 0, 1]) } }
    }
  }
  STEP.forEach(([H, h1], i) => {
    const h0 = i ? STEP[i - 1][1] : 15
    for (const sx of [-1, 1]) for (const sy of [-1, 1]) {
      const R = (d: number, z: number): V3[] => { const a = SLOT, b = H - d, c: V3[] = [[a, a, z], [b, a, z], [b, b, z], [a, b, z]]; const q = c.map(([x, y]) => [x * sx, y * sy, z] as V3); return sx * sy < 0 ? q.reverse() : q }
      const hm = (Math.max(h0, i ? STEP[i - 1][1] : 18.4) + h1 - 0.75) / 2
      const rows = D ? [R(0.3, h0), R(0.12, h0 + 0.8), R(0.12, hm - 0.12), R(0.3, hm), R(0.12, hm + 0.12), R(0.12, h1 - 0.95), R(0.3, h1 - 0.8)] : [R(0, h0), R(0, h1 - 0.35)]
      rough.loft(rows)
      const cap = D ? [R(0.3, h1 - 0.8), R(0, h1 - 0.62), R(0, h1 - 0.25), R(0.35, h1)] : [R(0, h1 - 0.35), R(0.35, h1)]
      ash.loft(cap); tread.cap(cap[cap.length - 1], true)
    }
  })
  // the roll the body stands on
  for (const sx of [-1, 1]) for (const sy of [-1, 1]) {
    const R = (b: number, z: number): V3[] => { const a = SLOT, q = ([[a, a], [b, a], [b, b], [a, b]] as P2[]).map(([x, y]) => [x * sx, y * sy, z] as V3); return sx * sy < 0 ? q.reverse() : q }
    const s = D ? [R(19.15, 26.8), R(19.35, 27.2), R(19.35, 28.5), R(19.15, 28.95), R(18.5, BODY0)] : [R(19.3, 26.8), R(19.3, 28.5), R(18.6, BODY0)]
    ash.loft(s); ash.cap(s[s.length - 1], true)
    // and the hollow moulding that leads up to the corners
    const C = (d: number, z: number): V3[] => { const w = MAIN - 0.3, b = d, q = ([[w, w], [b, w], [b, b], [w, b]] as P2[]).map(([x, y]) => [x * sx, y * sy, z] as V3); return sx * sy < 0 ? q.reverse() : q }
    const hollow = D ? [C(18.4, 29.25), C(18.4, 29.6), C(17.5, 30.0), C(17.0, 30.6), C(16.7, 32.33)] : [C(18.4, 29.25), C(17.3, 30.2), C(16.6, 31.9)]
    ash.loft(hollow); ash.cap(hollow[hollow.length - 1], true)
  }

  // ---------------------------------------------------------------- the body
  { // its corners, in rough courses
    const seg = (h: number, d: number): V3[] => plus(aOut(h) - (D ? 0.16 : 0), MAIN, bOut(h) + d, h) // behind the main faces' courses, whose own ends show
    const rows: V3[][] = []
    if (D) { const n = 18, h0 = ARCH - 0.03, s = (48.2 - h0) / n; for (let i = 0; i < n; i++) { const a = h0 + i * s; rows.push(seg(a, -0.16), seg(a + 0.15, 0), seg(a + s - 0.15, 0)) } rows.push(seg(48.2, -0.16)) } else rows.push(seg(29.2, 0), seg(48.2, 0))
    for (let k = 0; k + 1 < rows.length; k++) for (let i = 0; i < 20; i++) { // the main faces (from i % 5 = 4 to 0) follow below
      if (i % 5 === 4) continue
      const j = (i + 1) % 20; rough.quad(rows[k][i], rows[k][j], rows[k + 1][j], rows[k + 1][i])
    }
    const rim = (h: number, d: number) => plus(aOut(h) + d, MAIN, bOut(h) + d, h), band = [rim(48.2, 0.12), rim(BODY1 + 0.1, 0.12)], under = [rim(48.2, D ? -0.16 : 0), rim(48.2, 0.12)]
    for (const r of [under, band]) for (let i = 0; i < 20; i++) if (i % 5 !== 4) { const j = (i + 1) % 20; ash.quad(r[0][i], r[0][j], r[1][j], r[1][i]) }
  }
  for (let k = 0; k < 4; k++) {
    const S = side(k), face: Place = (u, h, d) => S(u, h, aOut(h) + d), n = D ? 20 : 8
    // the wall round the arch
    const T = 45.3, base = D ? -0.16 : 0, w = MAIN, w0 = base < 0 ? rough : rough
    const ang = [...Array.from({ length: n + 1 }, (_, i) => (i / n) * Math.PI)], ca = Math.atan2(T - ARCH, w)
    for (const c of [ca, Math.PI - ca]) if (!ang.some((a) => Math.abs(a - c) < 1e-3)) ang.push(c)
    ang.sort((a, b) => a - b)
    const edgeAt = (a: number): P2 => { const s = Math.sin(a), c = Math.cos(a), r = Math.min(s > 1e-6 ? (T - ARCH) / s : 1e9, Math.abs(c) > 1e-6 ? w / Math.abs(c) : 1e9); return [r * c, ARCH + r * s] }
    const on = (a: number, r: number): P2 => [r * Math.cos(a), ARCH + r * Math.sin(a)]
    const rim = (a: number) => { const e = Math.PI / n, m = (Math.min(n - 1, Math.floor(a / e + 1e-9)) + 0.5) * e; return on(a, (SLOT * Math.cos(e / 2)) / Math.cos(a - m)) } // on the arch as it is drawn, in straight pieces
    const P = (q: P2, d: number) => face(q[0], q[1], d), N = out(S)
    for (let i = 0; i + 1 < ang.length; i++) fan(D ? wedge : w0, [P(rim(ang[i]), base), P(edgeAt(ang[i]), base), P(edgeAt(ang[i + 1]), base), P(rim(ang[i + 1]), base)], N)
    // smooth footing either side of the arch
    for (const s of [-1, 1]) { if (D) bar(ash, face, s * SLOT, s * w, 26.5, ARCH - 0.03, -2.2, 0.14, 0); else fan(ash, [face(s * SLOT, 27, 0), face(s * w, 27, 0), face(s * w, 32, 0), face(s * SLOT, 32, 0)], N); fan(rough, [face(s * SLOT, 32, base), face(s * w, 32, base), face(s * w, ARCH, base), face(s * SLOT, ARCH, base)], N) }
    // upper wall with its three deep openings
    const cu = [-5.35, 0, 5.35], hw = 1.35
    const piers: P2[] = [[-w, cu[0] - hw], [cu[0] + hw, -hw], [hw, cu[2] - hw], [cu[2] + hw, w]]
    for (const [a, b] of piers) {
      fan(rough, [face(a, T, base), face(b, T, base), face(b, 48.2, base), face(a, 48.2, base)], N)
      if (D) bar(ash, face, a, b, 48.2, BODY1 + 0.1, -1.2, 0.12)
      else fan(ash, [face(a, 48.2, 0), face(b, 48.2, 0), face(b, BODY1 + 0.1, 0), face(a, BODY1 + 0.1, 0)], N)
      if (D) for (let i = 0; i < 2; i++) bar(rough, face, a, b, T + i * 1.42, T + 1.42 + i * 1.42, base, 0, 0.12)
    }
    for (const c of cu) {
      const back = -0.95
      if (!D) { // the low model: one deep opening with its glass, under a plain head
        const o = [face(c - 1.1, 45.5, 0), face(c + 1.1, 45.5, 0), face(c + 1.1, 48.1, 0), face(c - 1.1, 48.1, 0)], q = [face(c - 1.1, 45.5, -0.6), face(c + 1.1, 45.5, -0.6), face(c + 1.1, 48.1, -0.6), face(c - 1.1, 48.1, -0.6)]
        const O = [face(c - hw, T, 0), face(c + hw, T, 0), face(c + hw, BODY1 + 0.1, 0), face(c - hw, BODY1 + 0.1, 0)], mid = face(c, 46.8, -0.3)
        for (let i = 0; i < 4; i++) { const j = (i + 1) % 4, m = [0, 1, 2].map((x) => (o[i][x] + o[j][x]) / 2) as V3; fan(i === 2 ? ash : rough, [O[i], O[j], o[j], o[i]], N); fan(ash, [o[i], o[j], q[j], q[i]], sub(mid, m)) }
        fan(glass, q, N)
        continue
      }
      for (const s of [-1, 1]) fan(rough, [face(c + s * hw, T, base), face(c + s * hw, 48.2, base), face(c + s * hw, 48.2, back), face(c + s * hw, T, back)], sub(face(0, 0, 0), face(s, 0, 0)))
      fan(ash, [face(c - hw, T, base), face(c + hw, T, base), face(c + hw, T, back), face(c - hw, T, back)], [0, 0, 1])
      fan(ash, [face(c - hw, BODY1, 0.3), face(c + hw, BODY1, 0.3), face(c + hw, BODY1, back), face(c - hw, BODY1, back)], [0, 0, -1]) // the cornice's underside over it
      // the frame, and the glass set back in it
      bar(ash, face, c - hw, c - 0.92, T, BODY1, back, -0.5); bar(ash, face, c + 0.92, c + hw, T, BODY1, back, -0.5)
      bar(ash, face, c - 0.92, c + 0.92, 47.95, BODY1, back, -0.4); bar(ash, face, c - 0.92, c + 0.92, T, 45.75, back, -0.45)
      fan(glass, [face(c - 0.92, 45.75, back + 0.12), face(c + 0.92, 45.75, back + 0.12), face(c + 0.92, 47.95, back + 0.12), face(c - 0.92, 47.95, back + 0.12)], N)
    }
    // rough courses beside the fan of radiating stones, and the fan itself
    if (D) {
      // Long wedge stones, closed into a ring by sunk joints. At the sides each one runs on into a course of its own
      // height; three lengths alternate, so the ring and the courses interlock. Eleven more close the crown.
      const NC = 15, CR = 11, top = T - ARCH, half = 0.06
      const bend = [[0, 9.55], [4, 9.4], [7, 8.7], [10, 7.1], [top, 4.7]] // where the stones turn into the courses, scaled from the corner photo
      const xAt = (y: number) => { let k = 0; while (k < 3 && y > bend[k + 1][0]) k++; const [y0, x0] = bend[k], [y1, x1] = bend[k + 1]; return x0 + ((x1 - x0) * (y - y0)) / (y1 - y0) }
      const stone = (q: P2[], d: number) => { // drawn in by half a joint
        const n = q.length, area = q.reduce((a, p, i) => a + p[0] * q[(i + 1) % n][1] - q[(i + 1) % n][0] * p[1], 0), o = area < 0 ? [q[0], ...q.slice(1).reverse()] : q
        const e = o.map((a, i) => { const b = o[(i + 1) % n], l = Math.hypot(b[0] - a[0], b[1] - a[1]); return [(b[1] - a[1]) / l, -(b[0] - a[0]) / l] as P2 })
        block(rough, face, o.map((a, i) => { const m = e[(i + n - 1) % n], k = e[i], c = Math.max(0.35, 1 + m[0] * k[0] + m[1] * k[1]); return [a[0] - ((m[0] + k[0]) * half) / c, a[1] - ((m[1] + k[1]) * half) / c] as P2 }), base, d, 0.03)
      }
      const ri = SLOT - 0.03, inner = (x: number, y: number): P2 => { const l = Math.hypot(x, y); return [(x / l) * ri, ARCH + (y / l) * ri] }
      for (const q of [-1, 1]) for (let i = 0; i < NC; i++) {
        const y0 = (i * top) / NC, y1 = ((i + 1) * top) / NC, x0 = xAt(y0), x1 = xAt(y1), tail = [0, 1.0, 0, 0.5][i % 4], d = i % 2 ? 0.1 : 0.02, end = x0 + tail
        const a = inner(q * x0, y0), b = inner(q * x1, y1), lo: P2 = [q * x0, ARCH + y0], hi: P2 = [q * x1, ARCH + y1]
        if (tail) stone([lo, [q * end, ARCH + y0], [q * end, ARCH + y1], hi, b, a], d)
        else stone([lo, hi, b, a], d)
        block(rough, face, tail ? rect(q * (end + half), q * w, ARCH + y0, ARCH + y1) : [[q * (x0 + half), ARCH + y0], [q * w, ARCH + y0], [q * w, ARCH + y1], [q * (x1 + half), ARCH + y1]], base, 0, 0.055)
      }
      const a0 = Math.atan2(top, bend[4][1]), step = (Math.PI - 2 * a0) / CR
      for (let i = 0; i < CR; i++) {
        const a = a0 + i * step, b = a + step, cut = i % 2 ? [12.2, 11.6][((i - 1) / 2) % 2] : top, at = (g: number, y: number): P2 => [y / Math.tan(g), ARCH + y]
        stone([on(a, ri), at(a, cut), at(b, cut), on(b, ri)], i % 2 ? 0.02 : 0.1)
        if (i % 2) stone([at(a, cut), at(a, top), at(b, top), at(b, cut)], 0.02)
      }
    } else { // one raised band in the low model
      const R1 = 10.2, d = 0.3
      for (let i = 0; i < n; i++) {
        const a = (i / n) * Math.PI, b = ((i + 1) / n) * Math.PI, m = (a + b) / 2
        fan(wedge, [P(on(a, SLOT), d), P(on(a, R1), d), P(on(b, R1), d), P(on(b, SLOT), d)], N)
        fan(wedge, [P(on(a, R1), 0), P(on(b, R1), 0), P(on(b, R1), d), P(on(a, R1), d)], sub(S(Math.cos(m), Math.sin(m), 0), S(0, 0, 0)))
      }
      for (const q of [-1, 1]) fan(wedge, [P([q * SLOT, ARCH], 0), P([q * R1, ARCH], 0), P([q * R1, ARCH], d), P([q * SLOT, ARCH], d)], [0, 0, -1])
    }
    // the reveal of the arch
    const FR = 15.2, deep = (h: number) => FR - aOut(h), up = (h: number): number => (D ? base : 0.3 + 0 * h) // about 2.8 m deep to the window's frame
    for (let i = 0; i < n; i++) {
      const p = on((i / n) * Math.PI, SLOT), q = on(((i + 1) / n) * Math.PI, SLOT), m = ((i + 0.5) / n) * Math.PI
      fan(rough, [P(p, up(p[1])), P(q, up(q[1])), P(q, deep(q[1])), P(p, deep(p[1]))], sub(S(0, 0, 0), S(Math.cos(m), Math.sin(m), 0)))
    }
    for (const s of [-1, 1]) {
      const n = sub(S(0, 0, 0), S(s, 0, 0))
      fan(ash, [face(s * SLOT, ARCH, base), S(s * SLOT, ARCH, FR - 0.1), S(s * SLOT, SILL - 0.05, FR - 0.1), face(s * SLOT, SILL - 0.05, base)], n)
      fan(ash, [face(s * SLOT, SILL - 0.05, base), S(s * SLOT, SILL - 0.05, 16.2), S(s * SLOT, 28.6, 16.2), face(s * SLOT, 28.6, base)], n)
    }
    // an inner arch ring, the window and its piers
    const GL = 14.35, IN = 6.1, nI = D ? 20 : 8
    for (let i = 0; i < nI; i++) {
      const a = (i / nI) * Math.PI, b = ((i + 1) / nI) * Math.PI, m = (a + b) / 2, at = (q: P2, d: number) => S(q[0], q[1], d)
      fan(ash, [at(on(a, IN), FR), at(on(a, SLOT + 0.05), FR), at(on(b, SLOT + 0.05), FR), at(on(b, IN), FR)], N)
      fan(ash, [at(on(a, IN), GL - 0.1), at(on(a, IN), FR), at(on(b, IN), FR), at(on(b, IN), GL - 0.1)], sub(S(0, 0, 0), S(Math.cos(m), Math.sin(m), 0)))
    }
    for (const s of [-1, 1]) bar(ash, S, s * IN, s * (SLOT + 0.05), SILL, ARCH, GL - 0.1, FR)
    const arc = Array.from({ length: nI + 1 }, (_, i) => on((i / nI) * Math.PI, IN + 0.02))
    fan(glass, [[IN + 0.02, SILL] as P2, ...arc, [-IN - 0.02, SILL] as P2].map(([u, h]) => S(u, h, GL)), N)
    const headAt = (u: number) => ARCH + Math.sqrt(Math.max(0, (IN + 0.1) ** 2 - u * u))
    const mull = (u0: number, u1: number, d: number) => block(ash, S, [[u0, SILL], [u1, SILL], [u1, headAt(u1)], [u0, headAt(u0)]], GL - 0.1, d)
    for (const s of [-1, 1]) mull(s * 1.85, s * 3.0, FR + 0.05)
    if (D) { for (const u of [-0.98, 0, 0.98]) mull(u - 0.22, u + 0.22, FR - 0.35); for (const s of [-1, 1]) for (const u of [3.82, 4.92]) mull(s * (u - 0.22), s * (u + 0.22), FR - 0.35) } else mull(-0.35, 0.35, FR - 0.1)
    // the wall under the window with the two upper doors, and the porch of the middle door
    if (D) bar(ash, S, -SLOT - 0.1, SLOT + 0.1, 27.2, SILL, 14, 16.95)
    else { fan(ash, [S(-SLOT, 27.2, 16.95), S(SLOT, 27.2, 16.95), S(SLOT, SILL, 16.95), S(-SLOT, SILL, 16.95)], N); fan(ash, [S(-SLOT, SILL, 14.2), S(SLOT, SILL, 14.2), S(SLOT, SILL, 16.95), S(-SLOT, SILL, 16.95)], [0, 0, 1]) }
    if (D) bar(ash, S, -3.4, 3.4, 28.6, SILL + 0.12, 16.9, 17.5, 0.12)
    fan(ash, [S(-SLOT - 0.1, PLAT, 16.35), S(SLOT + 0.1, PLAT, 16.35), S(SLOT + 0.1, 27.2, 16.35), S(-SLOT - 0.1, 27.2, 16.35)], N)
    fan(ash, [S(-SLOT - 0.1, 27.2, 16.35), S(SLOT + 0.1, 27.2, 16.35), S(SLOT + 0.1, 27.2, 16.95), S(-SLOT - 0.1, 27.2, 16.95)], [0, 0, -1])
    const land = 24.4 // the upper doors' landing
    for (const s of [-1, 1]) {
      if (D) { bar(ash, S, s * 3.35, s * 4.15, land, 27.2, 16.3, 16.95); bar(ash, S, s * 6.05, s * (SLOT + 0.1), land, 27.2, 16.3, 16.95) }
      fan(leaf, [S(s * 4.15, land, 16.5), S(s * 6.05, land, 16.5), S(s * 6.05, 27.2, 16.5), S(s * 4.15, 27.2, 16.5)], N)
      // the flight up to it
      const ns = 12, z0 = 18.4, z1 = 27.6
      if (!D) { // a plain ramp in the low model
        const a = 3.4, b = SLOT, up = (u: number) => [S(s * u, PLAT, z1), S(s * u, land, z0)]
        fan(ash, [...up(a), ...up(b).reverse()], sub(S(0, 1, 0.6), S(0, 0, 0)))
        fan(ash, [S(s * a, PLAT, z1), S(s * a, land, z0), S(s * a, PLAT, z0)], sub(S(-s, 0, 0), S(0, 0, 0)))
        fan(ash, [S(s * a, land, z0), S(s * b, land, z0), S(s * b, land, 16.3), S(s * a, land, 16.3)], [0, 0, 1])
        continue
      }
      for (let i = 0; i < ns; i++) { // risers and treads, between the cheeks and the great steps
        const h = PLAT + ((land - PLAT) * (i + 1)) / ns, h0 = h - (land - PLAT) / ns, o1 = z1 - ((z1 - z0) * i) / ns, o0 = i === ns - 1 ? 16.3 : o1 - (z1 - z0) / ns, u0 = s * 3.35, u1 = s * (SLOT + 0.02)
        fan(ash, [S(u0, h0, o1), S(u1, h0, o1), S(u1, h, o1), S(u0, h, o1)], N); fan(ash, [S(u0, h, o1), S(u1, h, o1), S(u1, h, o0), S(u0, h, o0)], [0, 0, 1])
      }
    }
    // stepped, round-nosed cheeks beside the middle passage, and the lintel block over its door
    const stackH: P2[] = D ? [[27.7, 21.0], [24.6, 23.85], [21.9, 26.7]] : [[24.6, 24.4]]
    for (const s of [-1, 1]) for (const [o, h] of stackH) {
      const x0 = 1.65, x1 = 3.4, nose = D ? 0.9 : 0.6, rows: P2[] = D ? [[o, PLAT - 0.4], [o, h - nose], [o - 0.2, h - nose * 0.35], [o - 0.8, h]] : [[o, PLAT - 0.4], [o, h - nose], [o - 0.7, h]]
      for (let i = 0; i + 1 < rows.length; i++) fan(ash, [S(s * x0, rows[i][1], rows[i][0]), S(s * x1, rows[i][1], rows[i][0]), S(s * x1, rows[i + 1][1], rows[i + 1][0]), S(s * x0, rows[i + 1][1], rows[i + 1][0])], sub(S(0, 0.4, 1), S(0, 0, 0)))
      fan(ash, [S(s * x0, h, o - (D ? 0.8 : 0.7)), S(s * x1, h, o - (D ? 0.8 : 0.7)), S(s * x1, h, 16.4), S(s * x0, h, 16.4)], [0, 0, 1])
      for (const x of [x0, x1]) fan(ash, [S(s * x, PLAT - 0.4, 16.4), ...rows.map(([a, b]) => S(s * x, b, a)), S(s * x, h, 16.4)], sub(S(x === x1 ? s : -s, 0, 0), S(0, 0, 0)))
    }
    bar(ash, S, -1.66, 1.66, 21.9, 26.7, 16.4, 21.4, D ? 0.15 : 0, true)
    fan(leaf, [S(-1.66, PLAT, 20.6), S(1.66, PLAT, 20.6), S(1.66, 21.95, 20.6), S(-1.66, 21.95, 20.6)], N)
    if (D) bar(ash, S, -0.12, 0.12, PLAT, 21.95, 20.55, 20.75)
  }

  // ---------------------------------------------------------------- cornice, gallery, corner blocks
  {
    const G = (d: number, z: number) => plus(17.8 + d, 12.75 + d, 16.2 + d, z)
    const rows = D ? [G(-1.35, 49.5), G(-0.95, 49.55), G(-0.72, 49.8), G(-0.72, 50.05), G(-0.3, 50.2), G(0, 50.35), G(0, 52.35), G(-0.12, 52.68), G(-0.45, 52.85)] : [G(-1.35, 49.5), G(0, 50.2), G(0, 52.5), G(-0.4, 52.85)]
    ash.loft(rows)
    const a = rows[rows.length - 1], b = G(-1.05, 52.85), c = G(-1.05, 51.5)
    for (let i = 0; i < 20; i++) { const j = (i + 1) % 20; ash.quad(a[i], a[j], b[j], b[i]); ash.quad(b[i], b[j], c[j], c[i]) }
    plusCap(tread, 16.75, 11.7, 15.15, 51.5)
    const r = D ? 0.25 : 0
    for (const sx of [-1, 1]) for (const sy of [-1, 1]) {
      const B = (x0: number, x1: number, y0: number, y1: number, h: number) => box(ash, Math.min(sx * x0, sx * x1), Math.max(sx * x0, sx * x1), Math.min(sy * y0, sy * y1), Math.max(sy * y0, sy * y1), 51.4, h, r)
      B(6.9, 13.4, 6.9, 13.4, 60.9)
      if (!D) { B(7.3, 14.7, 7.3, 14.7, 57.6); continue }
      B(7.3, 12.4, 13, 14.7, 57.9); B(13, 14.7, 7.3, 12.4, 57.9)
      B(12, 15.1, 12, 15.1, 56.1)
    }
  }

  // ---------------------------------------------------------------- the round stage
  const nr = D ? 32 : 16
  turned(ash, D ? [[15.45, 51.4], [15.3, 57], [15.15, 60.0], [14.95, 60.6], [14.5, RING]] : [[15.45, 51.4], [15.15, 60.2], [14.5, RING]], nr)
  turned(rough, [[11.3, RING - 0.1], [11.3, 75.45]], nr)
  for (let i = 0; i < 12; i++) {
    const R = radial(i * 30) // a pier with its window, between two guardians
    if (!D) {
      bar(rough, R, -1.8, 1.8, RING - 0.1, 67.2, 11, 12.7)
      fan(glass, [R(-0.75, 62.7, 12.76), R(0.75, 62.7, 12.76), R(0.75, 67, 12.76), R(-0.75, 67, 12.76)], out(R))
      bar(ash, R, -1.95, 1.95, 67, 70.8, 11, 13.35, 0.3, true); bar(ash, R, -1.72, 1.72, 70.8, 75.5, 11, 12.3, 0.1)
      continue
    }
    bar(ash, R, -1.95, 1.95, RING - 0.1, 62.7, 11, 13.7, 0.12)
    for (const s of [-1, 1]) bar(rough, R, s * 0.7, s * 1.95, 62.7, 67.03, 11, 12.75)
    if (D) bar(rough, R, -0.7, 0.7, 62.7, 63.5, 11, 12.55)
    fan(glass, [R(-0.7, 62.7, 12.3), R(0.7, 62.7, 12.3), R(0.7, 67.2, 12.3), R(-0.7, 67.2, 12.3)], out(R))
    // the thick roll over the window, then the pier in setbacks
    const roll = (u: number, d: number, h: number, r: number, n: number) => {
      const q = Array.from({ length: n + 1 }, (_, j) => { const a = -Math.PI / 2 + (j / n) * Math.PI; return [d + r * Math.cos(a), h + r * Math.sin(a)] as P2 })
      for (let j = 0; j < n; j++) { const m = -Math.PI / 2 + ((j + 0.5) / n) * Math.PI; fan(ash, [R(-u, q[j][1], q[j][0]), R(u, q[j][1], q[j][0]), R(u, q[j + 1][1], q[j + 1][0]), R(-u, q[j + 1][1], q[j + 1][0])], sub(R(0, Math.sin(m), Math.cos(m)), R(0, 0, 0))) }
      for (const s of [-1, 1]) fan(ash, [R(s * u, h - r, 11), ...q.map(([a, b]) => R(s * u, b, a)), R(s * u, h + r, 11)], sub(R(s, 0, 0), R(0, 0, 0)))
      fan(ash, [R(-u, h - r, 11), R(u, h - r, 11), R(u, h - r, d), R(-u, h - r, d)], [0, 0, -1])
    }
    roll(1.95, 12.7, 67.75, 0.72, D ? 6 : 3)
    bar(ash, R, -1.95, 1.95, 68.4, 69.8, 11, 13.0, D ? 0.1 : 0); bar(ash, R, -1.9, 1.9, 69.7, 70.8, 11, 12.75, D ? 0.1 : 0)
    block(ash, (u, h, d) => R(u, h, d > 11.5 ? d - (h - 70.8) * 0.1 : d), rect(-1.72, 1.72, 70.7, 75.5), 11, 12.55, D ? 0.12 : 0)
  }
  for (let i = 0; i < 12; i++) guardian(radial(15 + i * 30), i % 2 ? -1 : 1)

  /** One of the twelve guardians with his backing slab, sword and lion head. */
  function guardian(R: Place, s: number) {
    bar(rough, R, -1.75, 1.75, RING - 0.1, 70.4, 11, 13.35, D ? 0.25 : 0)
    // the upper roll and beam behind his head
    const S0: Place = (u, h, d) => R(u, h, d)
    if (D) limb(ash, S0, [-1.65, 74.0, 11.35], [1.65, 74.0, 11.35], 0.62, 0.62, 8)
    if (D) bar(ash, R, -1.7, 1.7, 74.55, 75.5, 11, 11.75)
    const L: Place = (u, h, d) => R(u * s, RING + h, 13.9 + d), n = D ? 7 : 5
    // plinth of the lion head, running down over the drum's edge
    bar(ash, L, -0.75, 0.55, D ? -1.7 : -0.6, D ? 0.1 : 1.5, -0.5, 1.5, D ? 0.12 : 0, D)
    if (D) {
      bar(ash, L, -0.72, 0.52, 0.1, 1.55, -0.3, 1.45, 0.2)
      stack(ash, L, [[-0.1, 1.45, 0.42, 0.24, 0.2], [-0.1, 1.5, 0.5, 0.5, 0.55], [-0.1, 1.5, 0.46, 0.42, 0.95], [-0.1, 1.4, 0.36, 0.18, 1.35]], 6, true, true) // muzzle
      for (const e of [-1, 1]) bar(ash, L, -0.1 + e * 0.42, -0.1 + e * 0.72, 1.2, 1.62, 0.4, 1.25, 0.05) // ears
      for (const [u, d] of [[-1.15, 0.35], [1.25, 0.5]] as P2[]) { // legs and boots
        stack(ash, L, [[u, d, 0.44, 0.5, 0], [u, d, 0.42, 0.46, 0.8], [u * 0.98, d, 0.58, 0.6, 1.9], [u * 0.92, d, 0.46, 0.5, 2.7], [u * 0.88, d + 0.05, 0.62, 0.62, 3.1], [u * 0.8, d - 0.2, 0.6, 0.5, 4.2]], n)
        bar(ash, L, u - 0.38, u + 0.38, 0, 0.45, d, d + 0.95, 0.14)
      }
      stack(ash, L, [[0.02, 0.15, 1.6, 0.9, 3.55], [0.02, 0.15, 1.65, 0.95, 3.9], [0, 0.1, 1.42, 0.88, 5.2], [0, 0.1, 1.25, 0.85, 6.3], [0, 0.1, 1.4, 0.95, 7.4], [0, 0.05, 1.5, 0.9, 8.3], [0, -0.05, 1.15, 0.7, 9.0], [0, 0, 0.58, 0.52, 9.25]], 10, true, true) // coat of mail
      stack(ash, L, [[0, 0.05, 0.52, 0.5, 9.1], [0, 0.15, 0.6, 0.66, 9.55], [0, 0.15, 0.68, 0.74, 10.1], [0, 0.08, 0.7, 0.74, 10.6], [0, 0, 0.45, 0.5, 11.05]], n) // head
      stack(rough, L, [[0, 0.5, 0.2, 0.14, 8.95], [0, 0.58, 0.5, 0.34, 9.3], [0, 0.5, 0.62, 0.42, 9.75]], 7, true, true) // beard
      stack(rough, L, [[0, -0.25, 0.72, 0.5, 9.3], [0, -0.25, 0.86, 0.7, 9.9], [0, -0.1, 0.84, 0.8, 10.6], [0, -0.03, 0.74, 0.76, 10.95], [0, -0.05, 0.4, 0.4, 11.25]], 7, true, true) // hair
      bar(ash, L, -0.42, 0.42, 10.25, 10.42, 0.4, 0.96, 0.05) // brow
      stack(rough, L, [[0, 0.05, 1.33, 0.9, 6.0], [0, 0.05, 1.38, 0.95, 6.12], [0, 0.05, 1.33, 0.9, 6.3]], 9) // belt
      bar(ash, L, -0.12, 0.12, 9.85, 10.35, 0.6, 1.04, 0.05) // nose
      for (const e of [-1, 1]) {
        stack(ash, L, [[e * 1.5, 0, 0.4, 0.5, 7.6], [e * 1.55, 0, 0.6, 0.72, 8.3], [e * 1.45, 0, 0.5, 0.6, 8.85], [e * 1.3, 0, 0.15, 0.2, 9.0]], n, true, true) // shoulder pieces
        limb(ash, L, [e * 1.5, 8.0, 0.05], [e * 1.5, 6.55, 0.35], 0.5, 0.45, 6)
        limb(ash, L, [e * 1.5, 6.55, 0.3], [e * 0.25, 6.75, 1.25], 0.44, 0.32, 6)
      }
      stack(ash, L, [[-0.05, 1.2, 0.42, 0.3, 6.3], [-0.05, 1.22, 0.52, 0.38, 6.6], [-0.05, 1.2, 0.5, 0.36, 7.0], [-0.05, 1.18, 0.3, 0.2, 7.2]], n, true, true) // both hands on the hilt
      block(ash, L, [[-0.42, 1.5], [0.24, 1.5], [0.3, 6.35], [-0.42, 6.35]], 0.9, 1.45, 0.14, true) // the sword
    } else {
      stack(ash, L, [[0, 0.25, 1.3, 0.65, 0], [0, 0.15, 1.45, 0.85, 3.7], [0, 0.1, 1.25, 0.85, 6.0], [0, 0.05, 1.95, 0.85, 8.0], [0, 0, 1.2, 0.55, 9.1]], 5)
      stack(ash, L, [[0, 0.1, 0.45, 0.5, 8.8], [0, 0.12, 0.62, 0.66, 10.0], [0, 0.05, 0.42, 0.45, 10.95]], 5)
      block(ash, L, [[-0.45, 0.1], [0.3, 0.1], [0.4, 7.1], [-0.55, 7.1]], 0.5, 1.35, 0.1)
    }
  }

  // ---------------------------------------------------------------- the stepped dome, its four piers and the square platform
  if (D) turned(tread, [[11.6, 75.4], [11.6, 75.58]], nr)
  for (const [r0, r1, h0, h1] of !D ? [[10.8, 9.6, 75.4, 76.7], [9.0, 8.0, 76.6, 78.3]] : [[11.0, 10.85, 75.4, 76.1], [10.05, 9.9, 76, 76.85], [9.15, 9.0, 76.8, 77.6], [8.25, 8.1, 77.5, 78.3]]) turned(ash, D ? [[r0, h0], [r0, h1 - 0.2], [r1 - 0.05, h1]] : [[r0, h0], [r1, h1]], nr)
  turned(tread, [[5.3, 78.2], [5.3, 82.4]], D ? 24 : 12)
  if (D) { // a low ring wall between the piers carries a curved lintel
    const n = D ? 32 : 16, a = circle(6.25, 80.3, n), b = circle(6.25, 81.45, n), c = circle(5.2, 81.45, n), d = circle(5.2, 80.3, n)
    for (let i = 0; i < n; i++) { const j = (i + 1) % n; ash.quad(a[i], a[j], b[j], b[i]); ash.quad(b[i], b[j], c[j], c[i]); ash.quad(d[i], d[j], a[j], a[i]) }
  }
  for (let k = 0; k < 4; k++) {
    const S = side(k), w = 2.55, prof: P2[] = D ? [[7.35, 78], [6.95, 80.4], [6.75, 81.7], [6.45, 82.3], [5.9, 82.6], [4.5, 82.65]] : [[7.35, 78], [6.75, 81.8], [5.9, 82.6], [4.5, 82.65]]
    for (let i = 0; i + 1 < prof.length; i++) fan(ash, [S(-w, prof[i][1], prof[i][0]), S(w, prof[i][1], prof[i][0]), S(w, prof[i + 1][1], prof[i + 1][0]), S(-w, prof[i + 1][1], prof[i + 1][0])], sub(S(0, 0.6, 1), S(0, 0, 0)))
    for (const s of [-1, 1]) fan(ash, [S(s * w, 78, 4.5), ...prof.map(([d, h]) => S(s * w, h, d))], sub(S(s, 0, 0), S(0, 0, 0)))
  }
  {
    const q = (a: number, z: number): V3[] => [[-a, -a, z], [a, -a, z], [a, a, z], [-a, a, z]], a = 5.2, c = D ? 0.08 : 0, t = 4.4, f = 84.4
    ash.cap(q(a, 82.2), false); ash.loft(D ? [q(a, 82.2), q(a, TOP - c), q(a - c, TOP)] : [q(a, 82.2), q(a, TOP)])
    const o = q(a - c, TOP), i0 = q(t, TOP), i1 = q(t, f)
    for (let i = 0; i < 4; i++) { const j = (i + 1) % 4; ash.quad(o[i], o[j], i0[j], i0[i]); ash.quad(i0[i], i0[j], i1[j], i1[i]) }
    tread.cap(i1, true)
    if (D) turned(ash, [[1.35, f - 0.1], [1.35, 85.3], [1.15, 85.45]], 16)
    turned(glass, D ? [[1.05, 85.4], [0.95, 85.9], [0.6, 86.15]] : [[1.1, f - 0.1], [0.8, 86.1]], D ? 12 : 6)
  }

  // ---------------------------------------------------------------- the front: relief wall, flights, wing walls
  front()

  function front() {
    const S = side(0), wall: Place = (u, h, d) => S(u, h, 36.7 - (h * 2.9) / 19 + d) // the battered face
    const tiers: P2[] = [[30.6, 8.9], [27.6, 11.1], [23.6, 13.6], [18.4, 16.2], [12.6, 18.95]]
    // solid tiers with ashlar tops
    tiers.forEach(([w, h1], i) => {
      const h0 = i ? tiers[i - 1][1] : 0, b = 32.05
      const L = (h: number): V3[] => [S(-w, h, 0), S(w, h, 0)].map((v, j) => [v[0], wall(j ? w : -w, h, 0)[1], h] as V3)
      const [a0, a1] = L(h0), [c0, c1] = L(h1), bk = (x: number, z: number): V3 => [x, -b, z]
      const cut = D ? Math.max(h0, h1 - 0.45) : h1
      const nx = i < 4 ? tiers[i + 1][0] : 0
      fan(rough, [a0, a1, c1, c0], [0, -1, 0])
      if (D && i < 4) for (const s of [-1, 1]) bar(ash, wall, s * nx, s * (w + 0.06), cut, h1 + 0.02, -0.2, 0.2, 0.06)
      fan(tread, [c0, c1, bk(w, h1), bk(-w, h1)], [0, 0, 1]); fan(rough, [bk(-w, i ? h0 : 0), bk(w, i ? h0 : 0), bk(w, h1), bk(-w, h1)], [0, 1, 0])
      for (const s of [-1, 1]) fan(rough, [bk(s * w, h0), wall(s * w, h0, 0), wall(s * w, h1, 0), bk(s * w, h1)], [s, 0, 0])
      if (D && h1 > 10) { const m = (h0 + h1 - 0.45) / 2, inner = 6.9; for (const [p, q] of [[h0 + 0.05, m], [m, h1 - 0.45]] as P2[]) if (i < 4) for (const s of [-1, 1]) bar(rough, wall, s * (p > 10.9 ? inner : 16.5), s * (w - 0.05), p, q, 0, 0.16, 0.11) }
    })
    if (D) bar(ash, wall, -12.65, 12.65, 18.45, 19.05, -0.6, 0.18, 0.06, true)
    // the low ashlar course at its foot, and the landing behind it
    for (const s of [-1, 1]) if (D) { for (let i = 0; i < 6; i++) bar(rough, wall, s * (3.6 + i * 2.6), s * (6.2 + i * 2.6), 0, 1.45, -0.3, 0.42, 0.08); bar(rough, wall, s * 3.6, s * 19.2, 1.45, 2.75, -0.3, 0.24, 0.08) } else bar(rough, wall, s * 1.25, s * 19.2, 0, 2.7, -0.3, 0.4)
    box(ash, -8.4, 8.4, -32.0, -16.4, 0, PLAT + 0.03, 0, tread)
    // upper flights, terrace to landing
    const n2 = D ? 12 : 4, n1 = D ? 11 : 3
    for (const s of [-1, 1]) {
      if (!D) { // a ramp in the low model
        const y0 = -32.1, y1 = -28, a = s * 31, b = s * 8.3
        fan(tread, [[a, y0, 8.2], [a, y1, 8.2], [b, y1, PLAT - 0.02], [b, y0, PLAT - 0.02]], [0, 0, 1])
        fan(rough, [[a, y0, 0], [a, y1, 0], [a, y1, 8.2], [a, y0, 8.2]], [s, 0, 0])
        for (const y of [y0, y1]) fan(rough, [[a, y, 0], [b, y, 0], [b, y, PLAT - 0.02], [a, y, 8.2]], [0, y === y0 ? -1 : 1, 0])
      }
      if (D) flight(s, 31, 8.4, 7.9, PLAT, -32.1, -28, n2)
      // lower flights, forecourt to terrace
      box(rough, s > 0 ? 29.3 : -31.2, s > 0 ? 31.2 : -29.3, -40.4, -35.3, 0, 7.88, 0, tread)
      flight(s, 19.3, 29.3, 2.1, 7.9, /* starts at 2.1, where the map's ground meets it */ -40.4, -35.3, n1)
      // the terrace's paving edge under both flights
      wing(s)
    }
    relief(wall)
    lettersFront(wall)
  }

  /** A solid flight along x from u0 to u1, its ends and sides straight down to y = 0. */
  function flight(s: number, u0: number, u1: number, h0: number, h1: number, y0: number, y1: number, n: number) {
    const q = (u: number, y: number, h: number): V3 => [s * u, y, h], fwd = s * Math.sign(u0 - u1)
    for (let i = 0; i < n; i++) {
      const a = u0 + ((u1 - u0) * i) / n, b = u0 + ((u1 - u0) * (i + 1)) / n, lo = i ? h0 + ((h1 - h0) * i) / n : 0, h = h0 + ((h1 - h0) * (i + 1)) / n - (i === n - 1 ? 0.02 : 0)
      fan(tread, [q(a, y0, h), q(b, y0, h), q(b, y1, h), q(a, y1, h)], [0, 0, 1])
      fan(rough, [q(a, y0, lo), q(a, y1, lo), q(a, y1, h), q(a, y0, h)], [fwd, 0, 0])
      fan(rough, [q(a, y0, 0), q(b, y0, 0), q(b, y0, h), q(a, y0, h)], [0, -1, 0]); fan(rough, [q(a, y1, 0), q(b, y1, 0), q(b, y1, h), q(a, y1, h)], [0, 1, 0])
    }
    fan(rough, [q(u1, y0, 0), q(u1, y1, 0), q(u1, y1, h1 - 0.02), q(u1, y0, h1 - 0.02)], [-fwd, 0, 0])
  }

  /** The retaining wall beside the forecourt, its head by the stairs, and the arm with the service rooms. */
  function wing(s: number) {
    const X: Place = (u, h, d) => [s * u, -d, h] // seen from the front; d towards the forecourt
    const bat = (h: number) => 43.75 - h * 0.045
    const F: Place = (u, h, d) => X(u, h, bat(h) + d)
    // wall z 40.3 to 43.4, coping 8.75
    const x0 = 23.4, x1 = 57.6
    bar(rough, F, x0 + 0.1, x1 - 0.1, 0, 8.56, -3.1, D ? -0.12 : 0, 0, true)
    if (D) for (let i = 1; i < 5; i++) bar(rough, F, x0, 53.5, i > 1 ? 0.3 + i * 1.52 : 0, i < 4 ? 0.3 + (i + 1) * 1.52 : 8.35, -0.12, 0.02, 0.1)
    box(ash, Math.min(s * x0, s * x1), Math.max(s * x0, s * x1), -43.65, -40.15, 7.9, 8.75, D ? 0.25 : 0, ash, true)
    // the wall's head: a rounded pylon over a stepped pedestal
    const prof: P2[] = D ? [[24.4, 0], [18.3, 0], [18.3, 0.85], [19.2, 0.85], [19.2, 2.7], [20.7, 2.75], [21.1, 3.2], [21.35, 4.4], [21.4, 8.2], [21.6, 8.85], [22.1, 9.2], [23.4, 9.25], [24.0, 9.0], [24.4, 8.5]] : [[24.4, 0], [18.3, 0], [18.3, 2.6], [21.2, 2.75], [21.4, 8.6], [22.1, 9.2], [24.4, 8.9]]
    const d0 = 40.05, d1 = 44.1
    for (let i = 1; i + 1 < prof.length; i++) { const [a, h0] = prof[i], [b, h1] = prof[i + 1]; fan(ash, [X(a, h0, d0), X(a, h0, d1), X(b, h1, d1), X(b, h1, d0)], sub(X(-(h1 - h0), b - a, 0), X(0, 0, 0))) }
    fan(ash, [X(24.4, 0, d0), X(24.4, 0, d1), X(24.4, prof[prof.length - 1][1], d1), X(24.4, prof[prof.length - 1][1], d0)], [s, 0, 0])
    // its two flat faces, cut into convex pieces
    const cols = prof.slice(1)
    for (const [d, n] of [[d0, 1], [d1, -1]] as P2[]) for (let i = 0; i + 1 < cols.length; i++) { const [a, h0] = cols[i], [b, h1] = cols[i + 1]; if (Math.abs(b - a) > 1e-6) fan(ash, [X(a, 0, d), X(b, 0, d), X(b, h1, d), X(a, h0, d)], [0, n, 0]) }
    if (D) { // a sunk panel on the pylon's front is framed by raised edges
      bar(ash, X, 21.5, 24.2, 7.7, 8.2, d1 - 0.1, d1 + 0.14, 0.04); bar(ash, X, 21.5, 21.9, 3.4, 7.7, d1 - 0.1, d1 + 0.12, 0.04); bar(ash, X, 23.8, 24.2, 3.4, 7.7, d1 - 0.1, d1 + 0.12, 0.04)
    }
    // the arm: faces the forecourt, u runs along it away from the monument
    const IN = 53.3, /* about 54 measured; moved out of the map's blurred slope */ OUT = 57.8, A: Place = (u, h, d) => [s * (IN - d), -u, h]
    const Z0 = 43.2, Z1 = 74.7, rowsOpen = [52.6, 55.7, 58.8, 61.9, 65.0], slots = [45.3, 46.9, 48.5, 69.2, 70.8, 72.4], ow = 1.05, sw = 0.42
    const LIFT = 4.6 // sill of the openings; in the photos they reach down to 0.85, but the map's ground is higher here
    // wall behind, coping, and the return at the far end
    box(ash, Math.min(s * (IN + 0.9), s * OUT), Math.max(s * (IN + 0.9), s * OUT), -Z1, -42, 0, 8.7)
    box(ash, Math.min(s * (IN - 0.1), s * OUT), Math.max(s * (IN - 0.1), s * OUT), -Z1 - 0.1, -43.4, 7.9, 8.75, D ? 0.25 : 0)
    for (const [a, b] of [[IN - 0.1, IN + 0.2]]) fan(ash, [[s * a, -Z1, 7.9], [s * b, -Z1, 7.9], [s * b, -43.4, 7.9], [s * a, -43.4, 7.9]], [0, 0, -1]) // the underside of its overhang
    // piers and panels of the face, openings left free
    const cuts: number[][] = [...rowsOpen.map((c) => [c - ow, c + ow, LIFT, 6.4]), ...slots.map((c) => [c - sw, c + sw, c < 60 ? 5.85 - (c - 45.3) * 0.17 : 3.6, 6.7])].sort((a, b) => a[0] - b[0])
    let at = Z0
    if (!D) { cuts.length = 0; for (const c of rowsOpen) fan(entrance, [A(c - ow, LIFT, 0.06), A(c + ow, LIFT, 0.06), A(c + ow, 6.4, 0.06), A(c - ow, 6.4, 0.06)], [-s, 0, 0]) }
    for (const [a, b, h0, h1] of cuts) {
      bar(ash, A, at, a, 0, 8.5, -0.95, 0)
      bar(ash, A, a, b, 0, h0, -0.95, 0); bar(ash, A, a, b, h1, 8.5, -0.95, 0, 0, true)
      const g = b - a > 1.5 ? entrance : glass
      fan(g, [A(a, h0, -0.45), A(b, h0, -0.45), A(b, h1, -0.45), A(a, h1, -0.45)], [-s, 0, 0])
      at = b
    }
    bar(ash, A, at, Z1, 0, 8.5, -0.95, 0)
    if (D) for (const c of [51.05, 54.15, 57.25, 60.35, 63.45, 66.55]) block(ash, A, [[c - 0.42, 0], [c + 0.42, 0], [c + 0.36, 6.4], [c - 0.36, 6.4]], 0, 0.42, 0.1) // tapering pillars
    const E: Place = (u, h, d) => X(u, h, 77 - h * 0.05 + d)
    bar(rough, E, IN + 0.1, 64.6, 0, 8.4, -2.3, 0, 0, true); box(ash, Math.min(s * (IN - 0.1), s * 64.7), Math.max(s * (IN - 0.1), s * 64.7), -76.85, -74.4, 7.9, 8.78, D ? 0.2 : 0, ash, true)
    if (D) for (const [a, b] of [[0, 6.38], [6.38, 8.3]]) bar(rough, E, IN + 0.15, 64.55, a, b, 0, 0.14, 0.1)
  }

  /** Saint Michael in his niche, the rays and wings, the two furies and the fallen. */
  function relief(W: Place) {
    // everything here stands on the battered wall; the figure itself stands upright in front of it
    const V: Place = (u, h, d) => side(0)(u, h, 36.5 + d)
    // pedestal with the small door
    for (const s of [-1, 1]) bar(ash, V, s * 0.62, s * 1.45, 0, 3.5, -3, 1.3, D ? 0.12 : 0)
    bar(ash, V, -1.45, 1.45, 2.8, 3.62, -3, 1.36, D ? 0.14 : 0, true)
    fan(leaf, [V(-0.62, 0, 0.75), V(0.62, 0, 0.75), V(0.62, 2.8, 0.75), V(-0.62, 2.8, 0.75)], [0, -1, 0])
    // the niche: two shield-like leaves either side of the figure, and the arch over it
    const jamb = (s: number, a: number, b: number, h0: number, h1: number, d: number, p = ash) => bar(p, W, s * a, s * b, h0, h1, -0.3, d, D ? 0.1 : 0)
    for (const s of [-1, 1]) {
      jamb(s, 2.55, 2.95, 3.3, 11.6, 1.25); jamb(s, 2.95, 3.85, 3.6, 8.72, 0.7)
      if (D) block(tread, W, [[s * 1.0, 3.3], [s * 2.6, 3.3], [s * 2.6, 11.2], [s * 2.2, 11.6], [s * 1.0, 11.6]], -0.1, 0.3, 0.1) // the leaves behind him
      // foot of the relief: a heavy table with drum ends
      bar(ash, W, s * 1.4, s * 5.2, 1.5, 3.3, -0.3, 1.0, D ? 0.12 : 0, true)
      if (D) { limb(ash, W, [s * 5.0, 2.45, 0.55], [s * 6.3, 2.45, 0.55], 0.95, 0.95, 12); limb(ash, W, [s * 6.3, 2.45, 0.55], [s * 6.95, 2.45, 0.55], 0.55, 0.5, 8) }
      // rays over the shoulders
      const c: P2 = [s * 2.3, 10.6], nray = D ? 9 : 3
      for (let i = 0; i < nray; i++) {
        const a0 = (i / nray) * 88 * rad + (D ? 0.014 : 0.03), a1 = ((i + 1) / nray) * 88 * rad - (D ? 0.014 : 0.03), r1 = Math.min(3.45 / Math.max(0.01, Math.cos((a0 + a1) / 2)), 4.6, 4.1 / Math.max(0.01, Math.sin((a0 + a1) / 2))), at = (a: number, r: number): P2 => [c[0] + s * r * Math.cos(a), c[1] + r * Math.sin(a)]
        block(ash, W, [at(a0, 1.65), at(a0, r1), at(a1, r1), at(a1, 1.65)], -0.1, 0.55, D ? 0.09 : 0.1)
      }
      if (D) for (let i = 0; i < 6; i++) { const a = (i / 6) * 90 * rad, b = ((i + 1) / 6) * 90 * rad; block(ash, W, [[c[0] + s * 1.15 * Math.cos(a), c[1] + 1.15 * Math.sin(a)], [c[0] + s * 1.6 * Math.cos(a), c[1] + 1.6 * Math.sin(a)], [c[0] + s * 1.6 * Math.cos(b), c[1] + 1.6 * Math.sin(b)], [c[0] + s * 1.15 * Math.cos(b), c[1] + 1.15 * Math.sin(b)]], -0.1, 0.85, 0.06) }
      // the eagle's spread wings
      block(ash, W, [[s * 3.0, 9.7], [s * 6.1, 9.7], [s * 6.5, 10.3], [s * 5.4, 10.55], [s * 3.0, 10.55]], -0.1, 0.5, D ? 0.08 : 0)
      block(ash, W, [[s * 7.2, 10.0], [s * 10.5, 9.85], [s * 15.2, 10.9], [s * 15.6, 11.5], [s * 7.0, 11.55], [s * 6.0, 10.7]], -0.1, 0.34, 0.12)
      if (D) for (let i = 0; i < 6; i++) block(ash, W, [[s * (7.6 + i * 1.15), 10.12 + Math.max(0, i - 2) * 0.17], [s * (8.3 + i * 1.15), 10.15 + Math.max(0, i - 2) * 0.17], [s * (9.1 + i * 1.05), 11.35], [s * (8.5 + i * 1.05), 11.35]], 0.3, 0.46, 0.06)
      // a fury: the crouching body, the tail, the outstretched arms with torches
      if (D) {
        const T = (n: number, ...q: number[][]) => tube(ash, W, q.map(([u, h, d, r]) => [s * u, h, d, r]), n)
        T(8, [4.3, 3.7, 0.5, 0.3], [4.55, 4.4, 0.8, 0.85], [5.1, 5.5, 1.0, 0.78], [5.6, 6.5, 1.1, 0.8], [5.5, 7.4, 1.15, 0.72], [4.9, 8.1, 1.1, 0.38]) // hip, back, neck
        T(6, [4.7, 4.3, 1.0, 0.6], [5.7, 5.0, 1.3, 0.56], [6.5, 5.1, 1.3, 0.45], [6.4, 4.4, 1.15, 0.36], [6.0, 3.7, 1.0, 0.3], [5.4, 3.5, 1.0, 0.24]) // leg
        T(6, [6.9, 5.4, 0.5, 0.2], [7.0, 4.6, 0.7, 0.34], [6.6, 4.0, 0.7, 0.36], [7.1, 3.5, 0.6, 0.32], [7.7, 3.8, 0.5, 0.2]) // the snake
        T(6, [5.3, 7.7, 1.0, 0.5], [6.6, 8.2, 1.0, 0.42], [7.7, 8.3, 1.0, 0.5], [9.0, 8.2, 0.9, 0.42], [10.0, 8.0, 0.8, 0.36], [10.9, 8.1, 0.6, 0.2]) // arms and torches
        stack(ash, (u, h, d) => W(s * 4.5 + u, 8.35 + h, 1.05 + d), [[0, 0, 0.25, 0.25, -0.55], [0, 0, 0.45, 0.45, -0.1], [0, 0, 0.4, 0.4, 0.35], [0, 0, 0.1, 0.1, 0.55]], 7, true, true)
        for (let i = 0; i < 4; i++) bar(ash, W, s * (4.0 + i * 0.2), s * (9.9 - i * 0.6), 8.55 + i * 0.2, 8.73 + i * 0.2, -0.1, 0.6 - i * 0.1, 0.03)
        for (let i = 0; i < 4; i++) limb(ash, W, [s * (8.9 + i * 0.55), 7.55 + (i % 2) * 0.25, 0.75], [s * (9.4 + i * 0.5), 8.8 - (i % 2) * 0.2, 0.6], 0.3, 0.14, 6)
      } else { block(ash, W, [[s * 3.9, 3.6], [s * 6.6, 4.0], [s * 6.4, 7.0], [s * 5.2, 8.0], [s * 3.9, 8.0]], -0.1, 1.1, 0.4); bar(ash, W, s * 4.0, s * 10.8, 7.7, 9.1, -0.1, 0.9, 0.3) }
      // the fallen, laid along the foot, and the horse's head at the end
      if (D) {
        for (const [x, l, h, r] of [[7.8, 3.4, 3.55, 0.55], [11.0, 3.6, 3.5, 0.6], [9.2, 3.4, 4.55, 0.42], [12.6, 3.0, 4.6, 0.42]]) { tube(ash, W, [[s * x, h - 0.1, 0.25, r * 0.4], [s * (x + l * 0.22), h + 0.25, 0.4, r * 0.7], [s * (x + l * 0.45), h, 0.4, r * 0.85], [s * (x + l * 0.75), h + 0.12, 0.45, r], [s * (x + l), h + 0.05, 0.3, r * 0.45]], 6); stack(ash, (u, v, d) => W(s * (x + l + 0.25) + u, h + 0.15 + v, 0.35 + d), [[0, 0, 0.2, 0.2, -0.35], [0, 0, 0.36, 0.36, 0], [0, 0, 0.15, 0.15, 0.36]], 6, true, true) }
        block(ash, W, [[s * 15.6, 2.9], [s * 18.9, 2.9], [s * 19.0, 4.6], [s * 18.2, 6.0], [s * 17.2, 6.1], [s * 16.6, 5.4]], -0.1, 0.55, 0.14) // neck
        block(ash, W, [[s * 14.9, 4.0], [s * 15.7, 3.9], [s * 17.6, 5.0], [s * 18.0, 6.2], [s * 17.2, 6.5], [s * 16.2, 5.9]], 0.3, 0.85, 0.16) // head
        block(ash, W, [[s * 11.3, 5.6], [s * 20.5, 6.4], [s * 20.5, 7.3], [s * 11.3, 6.9]], -0.1, 0.3, 0.12) // the band of foliage over them
      } else bar(ash, W, s * 7.4, s * 18.9, 2.9, 5.3, -0.1, 0.55, 0.3)
    }
    bar(ash, W, -2.35, 2.35, 13.9, 14.9, -0.1, 0.75, D ? 0.12 : 0, true)
    // Saint Michael
    const M: Place = (u, h, d) => V(u, h, d - 0.35)
    const n = D ? 10 : 6
    if (D) {
      limb(ash, W, [0, 12.65, 0.1], [0, 12.65, 0.75], 1.6, 1.6, 14); limb(ash, W, [0, 12.65, 0.7], [0, 12.65, 0.92], 1.15, 1.1, 12) // the halo
      for (const s of [-1, 1]) {
        stack(ash, M, [[s * 1.35, 0.6, 0.36, 0.42, 3.5], [s * 1.12, 0.45, 0.28, 0.32, 4.2], [s * 1.08, 0.35, 0.4, 0.42, 5.2], [s * 0.95, 0.35, 0.36, 0.38, 6.0], [s * 0.8, 0.25, 0.55, 0.55, 7.4]], 8)
        bar(ash, M, s * 1.05, s * 1.75, 3.5, 3.85, 0.3, 1.35, 0.1)
        stack(ash, M, [[s * 1.3, 0, 0.2, 0.25, 10.4], [s * 1.36, 0, 0.42, 0.5, 11.0], [s * 1.2, 0, 0.42, 0.45, 11.5], [s * 0.95, 0, 0.15, 0.2, 11.8]], 8, true, true)
        tube(ash, M, [[s * 1.34, 11.2, 0, 0.36], [s * 1.5, 10.3, 0.1, 0.33], [s * 1.42, 9.45, 0.35, 0.3], [s * 0.8, 8.95, 0.9, 0.26], [s * 0.05, 8.75, 1.1, 0.24]], 7)
      }
      stack(ash, M, [[0, 0.25, 0.95, 0.6, 6.6], [0, 0.2, 1.25, 0.72, 7.6], [0, 0.15, 1.2, 0.7, 8.6], [0, 0.1, 0.95, 0.62, 9.5], [0, 0.12, 1.15, 0.78, 10.7], [0, 0, 1.05, 0.6, 11.5], [0, 0, 0.4, 0.38, 11.9]], 12, true, true)
      stack(ash, M, [[0, 0.05, 0.4, 0.4, 11.7], [0, 0.15, 0.6, 0.6, 12.1], [0, 0.1, 0.66, 0.64, 12.8], [0, 0, 0.45, 0.48, 13.4], [0, 0, 0.1, 0.12, 13.75]], 10)
      block(rough, M, [[-0.2, 12.05], [0.2, 12.05], [0.33, 12.5], [0.3, 12.85], [0, 13.05], [-0.3, 12.85], [-0.33, 12.5]], 0.4, 0.79, 0.05) // the opening of his helmet
      block(ash, M, [[-0.12, 3.7], [0.12, 3.7], [0.78, 7.6], [0.6, 8.6], [-0.6, 8.6], [-0.78, 7.6]], 0.7, 1.15, 0.16, true) // the shield before him
    } else {
      stack(ash, M, [[0, 0.4, 1.2, 0.5, 3.5], [0, 0.3, 1.2, 0.7, 7.6], [0, 0.2, 0.95, 0.7, 9.5], [0, 0, 1.5, 0.7, 11.2], [0, 0, 0.45, 0.4, 11.9], [0, 0, 0.65, 0.6, 12.7], [0, 0, 0.2, 0.2, 13.6]], n)
      limb(ash, W, [0, 12.65, 0.1], [0, 12.65, 0.75], 1.6, 1.6, 10)
    }
  }

  /** "Gott mit uns" in the wall's own uncial letters, and the date on the cornice. */
  function lettersFront(W: Place) {
    if (!D) return
    const word = (glyphs: [Pen, number][], gap: number) => { const all = new Pen(); let x = 0; for (const [p, w] of glyphs) { all.add(p, x); x += w + gap } return { all, width: x - gap } }
    const sp: [Pen, number] = [new Pen(), 0.55]
    const G = new Pen(); G.moveTo([0.9, 0.93]).quadTo([0.1, 1.05], [0.09, 0.48], 5).quadTo([0.1, 0.02], [0.55, 0.08], 4).quadTo([0.82, 0.12], [0.82, 0.55], 3).lineTo([0.52, 0.55])
    const O = new Pen(); O.circle([0.45, 0.5], 0.37, 0.42, 12)
    const T = () => { const p = new Pen(); p.moveTo([0.02, 0.8]).quadTo([0.12, 0.93], [0.4, 0.92], 3).lineTo([0.9, 0.92]); p.moveTo([0.46, 0.84]).quadTo([0.12, 0.62], [0.2, 0.36], 3).quadTo([0.32, 0.04], [0.85, 0.1], 4); return p }
    const Mm = new Pen(); Mm.moveTo([0.62, 0.92]).quadTo([0.08, 0.9], [0.09, 0.5], 4).quadTo([0.1, 0.08], [0.5, 0.09], 4); Mm.moveTo([0.62, 0.96]).lineTo([0.62, 0.08]); Mm.moveTo([0.74, 0.92]).quadTo([1.2, 0.95], [1.2, 0.5], 4).quadTo([1.2, 0.05], [0.78, 0.09], 4)
    const I = new Pen(); I.moveTo([0.1, 0.96]).lineTo([0.1, 0.06])
    const U = new Pen(); U.moveTo([0.62, 0.92]).quadTo([0.08, 0.95], [0.09, 0.5], 4).quadTo([0.1, 0.05], [0.42, 0.09], 3).lineTo([0.72, 0.09]); U.moveTo([0.72, 0.96]).lineTo([0.72, 0.17])
    const Nn = new Pen(); Nn.moveTo([0.1, 0.96]).lineTo([0.1, 0.06]); Nn.moveTo([0.18, 0.78]).quadTo([0.42, 1.0], [0.6, 0.82], 3).quadTo([0.68, 0.6], [0.5, 0.42], 3).lineTo([0.76, 0.07])
    const Ss = new Pen(); Ss.moveTo([0.82, 0.86]).quadTo([0.12, 1.08], [0.13, 0.7], 5).quadTo([0.16, 0.52], [0.46, 0.51], 3).quadTo([0.84, 0.48], [0.82, 0.28], 3).quadTo([0.74, -0.06], [0.08, 0.14], 5)
    const t = word([[G, 0.92], [O, 0.9], [T(), 0.9], [T(), 0.9], sp, [Mm, 1.28], [I, 0.2], [T(), 0.9], sp, [U, 0.8], [Nn, 0.78], [Ss, 0.92]], 0.16)
    const H = 1.75, k = 23.2 / t.width
    strokes(ash, t.all.paths, { width: 0.17, depth: 0.2, place: (u, v, w) => W((u - t.width / 2) * k, 16.5 + v * H, w) })
    bar(ash, W, -12.62, 12.62, 16.2, 16.42, -0.2, 0.18, 0.05)

    const L = (f: (p: Pen) => unknown, w: number): [Pen, number] => { const p = new Pen(); f(p); return [p, w] }
    const one = () => L((p) => p.moveTo([0.08, 0]).lineTo([0.08, 1]), 0.16), eight = () => L((p) => { p.circle([0.42, 0.29], 0.38, 0.29, 8); p.circle([0.42, 0.79], 0.25, 0.21, 7) }, 0.84)
    const e = word([one(), eight(), L((p) => p.moveTo([0.05, 0]).lineTo([0.05, 0.13]), 0.12), L((p) => p.circle([0.55, 0.5], 0.55, 0.5, 11), 1.1), L((p) => { p.moveTo([0.06, 0]).lineTo([0.06, 1]); p.moveTo([0.8, 1]).lineTo([0.1, 0.5]).lineTo([0.82, 0]) }, 0.86), L((p) => { p.moveTo([0, 0.95]).lineTo([0.9, 0.95]); p.moveTo([0.45, 0.88]).lineTo([0.45, 0]) }, 0.9),
      L((p) => p.circle([0.55, 0.5], 0.55, 0.5, 11), 1.1), L((p) => { p.moveTo([0.06, 0]).lineTo([0.06, 1]); p.moveTo([0.12, 0.95]).lineTo([0.6, 0.93]).quadTo([0.86, 0.73], [0.6, 0.53], 3).lineTo([0.12, 0.52]); p.moveTo([0.6, 0.52]).quadTo([1.05, 0.28], [0.66, 0.05], 3).lineTo([0.12, 0.05]) }, 0.9), L((p) => { p.moveTo([0.8, 0.95]).lineTo([0.06, 0.95]).lineTo([0.06, 0.05]).lineTo([0.82, 0.05]); p.moveTo([0.12, 0.45]).lineTo([0.72, 0.45]) }, 0.84),
      L((p) => { p.moveTo([0.06, 0]).lineTo([0.06, 1]); p.moveTo([0.12, 0.95]).lineTo([0.6, 0.93]).quadTo([0.9, 0.7], [0.6, 0.47], 3).lineTo([0.12, 0.46]); p.moveTo([0.45, 0.42]).lineTo([0.88, 0]) }, 0.9), [new Pen(), 0.12], one(), eight(), one(), L((p) => p.moveTo([0.08, 0.95]).lineTo([0.62, 0.95]).lineTo([0.34, 0.58]).quadTo([0.75, 0.5], [0.66, 0.25], 3).quadTo([0.5, -0.05], [0.04, 0.1], 3), 0.72)], 0.2)
    const S = side(0), kk = 13.4 / e.width
    strokes(ash, e.all.paths, { width: 0.11, depth: 0.12, place: (u, v, w) => S((u - e.width / 2) * kk, 50.55 + v * 1.0, 17.8 + w) })
  }

  // ---------------------------------------------------------------- night: floodlit as in the night photos
  const clamp = (x: number) => Math.max(0, Math.min(1, x))
  const flood = (p: V3, n: V3): number => {
    const [x, y, z] = p, r = Math.hypot(x, y), a = Math.max(Math.abs(x), Math.abs(y)), b = Math.min(Math.abs(x), Math.abs(y)), up = n[2] > 0.75 ? 0.2 : 1
    if (z > 82) return 0.45 * up
    if (z > 75.4) return 0.32 * up + 0.05
    if (z > RING - 1.8 && r > 13.05) return 0.95 * (n[2] > 0.75 ? 0.5 : 1) // the guardians
    if (z > RING) return 0.28 * up
    if (z > 51.3) return (z < 58 ? 0.42 : 0.2) * up
    if (z > 49) return (n[2] < -0.3 ? 0.9 : z < 50.4 ? 0.7 : 0.25) * up
    if (z > 26.9 && a > 14) return (b > 11.8 ? clamp(1.0 - (z - 29) * 0.022) : 0.24 + 0.3 * clamp(1 - Math.abs(Math.hypot(b, z - ARCH) - 7) / 2)) * up
    if (z > 17.5 && -y < 33) return 0.14 * up + (b < SLOT + 0.1 && b > 3.3 ? 0.35 : 0)
    if (y < -32 && Math.abs(x) < 31.3) return (Math.abs(x) < 11 ? 0.75 : 0.42) * up
    if (y < -39.9) return 0.32 * up
    return 0.1 * up
  }
  const granite = finish('voelki-granite', 0xbfa286), rock = finish('voelki-rock', 0x997e66), pave = finish('voelki-paving', 0xa3947f)
  const m = (part: Part, material: MaterialSpec) => ({ part, material })
  const parts = [m(ash, { ...granite, floodlight: flood }), m(rough, { ...rock, floodlight: flood }), m(tread, { ...pave, floodlight: flood }), m(glass, { ...PALETTE.glass, color: 0x50545a }), m(entrance, { ...PALETTE.entrance, color: 0x8b7a68 }), m(wedge, { ...(D ? finish('voelki-joint', 0x6f5b49) : finish('voelki-wedge', 0xaf947a)), floodlight: flood })]
  return parts
}

const ID = 'leipzig-voelkerschlachtdenkmal'
for (const [detail, tris, kb] of [[false, 6400, 236], [true, 39000, 1393]] as [boolean, number, number][]) {
  const parts = build(detail), n = () => parts.reduce((s, p) => s + p.part.triangles, 0), before = n()
  const name = ID + (detail ? '.detail' : '')
  closeUp(parts, roomFor(before, tris, writeGlb(ID, parts).length, kb * 1024))
  const glb = writeGlb(ID, parts)
  writeFileSync(new URL(`../models/${name}.glb`, import.meta.url), glb)
  console.log(name, before, '->', n(), 'triangles', (glb.length / 1024).toFixed(0), 'KB')
}
