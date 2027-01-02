/**
 * Leuchtturm List Ost, Ellenbogen, Sylt (Denmark, 1857, lit 1 January 1858; cast iron; listed
 * monument 9024) - original procedural geometry, CC0-1.0, no textures.
 * bun generators/sylt-leuchtturm-list-ost.ts   (writes the low and the detail GLB)
 *
 * This file also holds `buildTower` and `writeTower`, shared with its twin
 * sylt-leuchtturm-list-west.ts: both carry the same lantern and gallery; the towers differ.
 *
 * Map frame: x east, y north, z up, metres, catalog bearing 0. Azimuths are compass degrees.
 * Anchor = the tower's centre in the state survey, 8.4437686, 55.0494265. The OSM outline
 * way/1088240902 (radius 1.7 m) lies 2.7 m west of it; the survey's building outline, surface
 * model and aerial photo agree with each other, so the model stands there.
 *
 * What makes it recognisable: a slim white cone with one broad red band and a red foot; a red
 * gallery on eight white scroll brackets; a red lantern with zigzag glazing bars, a pointed red
 * roof with a ball, and a crown of twelve lightning rods leaning outwards.
 *
 * List Ost against List West (from the photos): 13.6 m against 11.3 m, slimmer; red band against
 * plain white; two arched windows against one; hatch under the gallery 100 degrees from the door
 * against 69; a small ball on the top rod against a plain rod. Lantern and gallery are the same.
 *
 * Evidence
 * - Published: height 13.6 m, light 22 m above sea, cast iron, 1857 (de.wikipedia.org "Leuchtturm
 *   List Ost"; Wikidata Q1821436; OSM). Light sectors from OSM's seamark tags.
 * - Measured, (c) GeoBasis-DE/LVermGeo SH/CC BY 4.0, https://geodaten.schleswig-holstein.de :
 *   bDOM20 2024 surface model and DGM1 ground, 20 cm aerial, LoD2. Centre, gallery radius 1.65-1.7,
 *   top 12.1 m over the ground (it smooths the thin tip), shadow of a gallery 3.4 m wide.
 * - Scaled from the photos against 13.6 m, estimates to about 5 cm: "in 2026" was taken 228 m
 *   away (GPS in the file), so it is nearly an elevation. Radii 1.60 at the foot to 1.03 under
 *   the gallery, rings at 1.72, 3.48, 5.24, 6.96, 8.72 m, red band 4.34-6.96 m, windows
 *   4.7-5.6 and 7.3-8.2 m, gallery deck 9.55 m, glazing 10.5-11.4 m.
 * - Azimuths from the camera positions: door and windows 79 degrees (east), hatch 179, one gallery
 *   bracket at 111 and then every 45. Good to about 5 degrees.
 *
 * Photos (all evidence, Wikimedia Commons, https://commons.wikimedia.org/wiki/File:...)
 * - Leuchtturm_List_Ost_in_2026.jpg, Unukorno, CC BY 4.0 (from 159 degrees)
 * - Leuchtturm_List–Ost@Ellenbogen_Sylt_(7).JPG and _(8).JPG, Hajotthu, CC BY-SA 3.0
 * - Sylt_Leuchtturm_List_Ost_2021.jpg, Oberlausitzerin64, CC BY-SA 4.0 (door side)
 * - List_Ost_Leuchtturm.jpg, Oberlausitzerin64, CC BY-SA 4.0 (from the north, 2014, scaffold)
 * - Leuchtturm_Sylt_Nord.jpg, Mario Kepinski, CC BY-SA 4.0
 * No look-only sources.
 *
 * Low model: everything above, with fewer rail posts, solid brackets and wedges at the foot.
 * Detail model adds: the rail's balusters (48 for the real 64), pierced brackets with their
 * scroll rings, the plate rings, glazing bars, the lantern's door, the paired foot plates.
 * Left out: rivets, the lightning cables, the door's warning sign, the green sector glass
 * (six materials). Invented: the lens inside is a plain barrel with a belt.
 *
 * Night: the lantern glows (translucent `window-2` glazing, `window` lens, `lamp` belt). No
 * licensed night photo was found; that the lantern is the lit part follows from its use.
 *
 * Doubts: no photo shows the west side; it stays plain. The lens is only seen as a dark core.
 * Ground: elevation 0. The map puts y = 0 0.3 m under the lowest ground, which would swallow
 * most of the red foot and the door's threshold. So the real ground level is at y = 0.32 in both
 * towers, the foot, the anchor plates and the door frame run on down to y = 0, and the model is
 * 13.92 m high for the real 13.6. All heights above are over the real ground. The drawn ground
 * falls 0.3 m from west to east here: the foot sinks in on the west, the door stands on the east.
 */
import { Part, writeGlb, type MaterialSpec, type V3 } from './mesh'
import { finish } from './palette'
import { closed } from './close-backs'

type XY = [number, number]
/** The map sets y = 0 this far under the lowest ground, so the real ground level is here. */
const SUNK = 0.32
type M = Record<'white' | 'red' | 'glass' | 'window' | 'dark' | 'lamp', Part>
const RAD = Math.PI / 180
/** A point at azimuth `a` (degrees): `d` out from the axis, `s` clockwise along the wall. */
const at = (a: number, d: number, s: number, z: number): V3 => {
  const S = Math.sin(a * RAD), C = Math.cos(a * RAD)
  return [S * d + C * s, C * d - S * s, z]
}
const minus = (a: V3, b: V3): V3 => [a[0] - b[0], a[1] - b[1], a[2] - b[2]]
const dot = (a: V3, b: V3) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2]
const crs = (a: V3, b: V3): V3 => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]]

/** A convex polygon facing `n`; slivers are dropped. */
function face(p: Part, pts: V3[], n: V3) {
  for (let i = 1; i < pts.length - 1; i++) {
    const g = crs(minus(pts[i], pts[0]), minus(pts[i + 1], pts[0]))
    if (Math.hypot(...g) < 1e-7) continue
    if (dot(g, n) >= 0) p.tri(pts[0], pts[i], pts[i + 1]); else p.tri(pts[0], pts[i + 1], pts[i])
  }
}
/** A turned surface: every step of the profile keeps its own edge, round about the axis. Outside is to the right of the way up. */
function rev(p: Part, prof: XY[], n: number, a0 = 0, a1 = 360) {
  for (let i = 0; i < prof.length - 1; i++) {
    const [r0, z0] = prof[i], [r1, z1] = prof[i + 1], l = Math.hypot(r1 - r0, z1 - z0)
    if (l < 1e-6) continue
    const N = (a: number): V3 => { const q = at(a, (z1 - z0) / l, 0, 0); return [q[0], q[1], -(r1 - r0) / l] }
    for (let k = 0; k < n; k++) {
      const a = a0 + ((a1 - a0) * k) / n, b = a0 + ((a1 - a0) * (k + 1)) / n
      const A = at(a, r0, 0, z0), B = at(b, r0, 0, z0), C = at(b, r1, 0, z1), D = at(a, r1, 0, z1)
      if (r0 > 1e-6) p.tri(A, B, C, undefined, undefined, undefined, [N(a), N(b), N(b)])
      if (r1 > 1e-6) p.tri(A, C, D, undefined, undefined, undefined, [N(a), N(b), N(a)])
    }
  }
}
/** A bar from A to B, `w` wide and `t` deep; `up` is roughly its deep direction. */
function bar(p: Part, A: V3, B: V3, w: number, t: number, up: V3) {
  const d = minus(B, A), u = crs(d, up), ul = Math.hypot(...u), U = u.map((x) => (x / ul) * (w / 2)) as V3
  const v = crs(u, d), vl = Math.hypot(...v), V = v.map((x) => (x / vl) * (t / 2)) as V3
  const ring = (P: V3): V3[] => [[1, 1], [-1, 1], [-1, -1], [1, -1]].map(([i, j]) => [0, 1, 2].map((k) => P[k] + i * U[k] + j * V[k]) as V3)
  const a = ring(A), b = ring(B), ns = [V, U.map((x) => -x) as V3, V.map((x) => -x) as V3, U]
  for (let i = 0; i < 4; i++) face(p, [a[i], a[(i + 1) % 4], b[(i + 1) % 4], b[i]], ns[i])
  face(p, a, minus(A, B)); face(p, b, d)
}
/** A polygon in (s, z) at azimuth `a`, pushed out from d0 to d1 (each a function of z). */
function plate(p: Part, a: number, poly: XY[], d0: (z: number) => number, d1: (z: number) => number) {
  const out = at(a, 1, 0, 0), f = poly.map(([s, z]) => at(a, d1(z), s, z)), b = poly.map(([s, z]) => at(a, d0(z), s, z))
  const cs = poly.reduce((q, x) => q + x[0], 0) / poly.length, cz = poly.reduce((q, x) => q + x[1], 0) / poly.length
  face(p, f, out)
  poly.forEach(([s, z], i) => {
    const j = (i + 1) % poly.length, m = at(a, 0, (s + poly[j][0]) / 2 - cs, (z + poly[j][1]) / 2 - cz)
    face(p, [b[i], b[j], f[j], f[i]], m)
  })
}
/** A frame between two matching outlines in (s, z), its front at d1 and its back at d0; `close` joins the last point to the first. */
function frame(p: (z: number) => Part, a: number, outer: XY[], inner: XY[], d0: (z: number) => number, d1: (z: number) => number, close: boolean) {
  const P = ([s, z]: XY, d: (z: number) => number) => at(a, d(z), s, z), out = at(a, 1, 0, 0), n = outer.length
  for (let i = 0; i < (close ? n : n - 1); i++) {
    const j = (i + 1) % n, o0 = outer[i], o1 = outer[j], i0 = inner[i], i1 = inner[j], q = p((o0[1] + o1[1]) / 2)
    const away = at(a, 0, (o0[0] + o1[0] - i0[0] - i1[0]) / 2, (o0[1] + o1[1] - i0[1] - i1[1]) / 2)
    face(q, [P(o0, d1), P(o1, d1), P(i1, d1), P(i0, d1)], out)
    // the outline's own normal: a step in it (the door's hood) faces down, not outwards
    const e: V3 = at(a, 0, o1[1] - o0[1], -(o1[0] - o0[0]))
    face(q, [P(o0, d0), P(o1, d0), P(o1, d1), P(o0, d1)], Math.abs(dot(e, away)) < 1e-9 || o0[1] === o1[1] && o0[1] < 1.7 && !close ? [0, 0, -1] : away)
    face(q, [P(i0, d0), P(i1, d0), P(i1, d1), P(i0, d1)], away.map((x) => -x) as V3)
  }
}
/** An outline with a round head: `w` wide, from z0 to z1 at the crown. */
function arch(w: number, z0: number, z1: number, n: number): XY[] {
  const r = w / 2, out: XY[] = [[r, z0]]
  for (let i = 0; i <= n; i++) { const t = (Math.PI * i) / n; out.push([r * Math.cos(t), z1 - r + r * Math.sin(t)]) }
  out.push([-r, z0])
  return out
}

export type Tower = {
  /** Outer radius of the iron cone by height, foot to gallery. */
  wall: XY[]
  /** Top of the red foot. */
  foot: number
  /** The red band, if any. */
  band?: [number, number]
  /** Heights where the rings of plates meet. */
  seams: number[]
  /** Underside of the lantern part: heights below are given for a deck at 7.25 m, and raised by this. */
  lift: number
  door: { az: number; front: number }
  windows: { z0: number; z1: number; red: boolean }[]
  /** Azimuths: the hatch under the gallery, the first bracket, the first pair of glazing bars' head. */
  hatch: number
  bracket: number
  glazing: number
  /** Azimuths of the plates that anchor the foot. */
  lugs: number[]
  /** Red sector glass in the lantern, from azimuth to azimuth. */
  sectors: [number, number][]
  /** Azimuth of the first lightning rod, and the small ball on the middle one. */
  rods: number
  rodBall: boolean
}

export function buildTower(t: Tower, det: boolean): M {
  const m: M = { white: new Part(), red: new Part(), glass: new Part(), window: new Part(), dark: new Part(), lamp: new Part() }
  const N = det ? 40 : 24, L = t.lift
  const R = (z: number) => {
    const w = t.wall
    let i = 0
    while (i < w.length - 2 && z > w[i + 1][1]) i++
    const f = (z - w[i][1]) / (w[i + 1][1] - w[i][1])
    return w[i][0] + (w[i + 1][0] - w[i][0]) * f
  }
  const up = (prof: XY[]): XY[] => prof.map(([r, z]) => [r, z + L])

  // ---- the iron cone, white, with its red foot and band
  const wallTop = L + 7.2
  const cut = [t.foot, ...(t.band ?? []), wallTop].flatMap((z, i, a) => (i ? [[a[i - 1], z] as XY] : []))
  cut.forEach(([z0, z1]) => {
    const zs = [z0, ...t.wall.map((w) => w[1]).filter((z) => z > z0 + 0.05 && z < z1 - 0.05), z1]
    rev(t.band && z0 === t.band[0] ? m.red : m.white, zs.map((z) => [R(z), z]), N)
  })
  rev(m.red, [[0, 0], [R(0) + 0.02, 0], [R(t.foot) + 0.02, t.foot], [R(t.foot) - 0.05, t.foot]], N)
  if (det) for (const z of t.seams) {
    const p = t.band && z > t.band[0] && z < t.band[1] - 0.1 ? m.red : m.white
    rev(p, [[R(z) - 0.02, z - 0.05], [R(z) + 0.022, z - 0.03], [R(z) + 0.022, z + 0.03], [R(z) - 0.02, z + 0.05]], N)
  }
  // ---- anchor plates round the foot
  for (const a of t.lugs) {
    const r = R(0) - 0.05, tri = (s: number, w: number, r1: number, h: number) => {
      const P = (d: number, q: number, z: number) => at(a, d, q, z)
      const A = [P(r, s - w / 2, 0), P(r1, s - w / 2, 0), P(r1, s - w / 2, 0.05), P(r, s - w / 2, h)], B = [P(r, s + w / 2, 0), P(r1, s + w / 2, 0), P(r1, s + w / 2, 0.05), P(r, s + w / 2, h)]
      const side = at(a, 0, 1, 0)
      face(m.red, A, side.map((x) => -x) as V3); face(m.red, B, side)
      face(m.red, [A[1], B[1], B[2], A[2]], at(a, 1, 0, 0)); face(m.red, [A[2], B[2], B[3], A[3]], at(a, 1, 0, 2))
    }
    if (det) {
      tri(-0.12, 0.04, r + 0.52, 0.34); tri(0.12, 0.04, r + 0.52, 0.34)
      plate(m.red, a, [[-0.1, 0], [0.1, 0], [0.1, 0.09], [-0.1, 0.09]], () => r, () => r + 0.48)
      plate(m.red, a, [[-0.05, 0.09], [0.05, 0.09], [0.05, 0.17], [-0.05, 0.17]], () => r + 0.32, () => r + 0.42)
    } else tri(0, 0.26, r + 0.52, 0.34)
  }

  // ---- the door: a gabled iron frame that stands out of the cone, the dark leaf set back in it
  {
    const { az, front } = t.door, f = () => front, f0 = () => R(0) - 0.4, zf = t.foot
    const outer: XY[] = [[0.46, 0], [0.46, zf], [0.46, 1.55], [0.51, 1.55], [0.51, 1.84], [0, 1.98], [-0.51, 1.84], [-0.51, 1.55], [-0.46, 1.55], [-0.46, zf], [-0.46, 0]]
    const inner: XY[] = [[0.3, 0], [0.3, zf], [0.3, 1.55], [0.3, 1.55], [0.3, 1.67], [0, 1.74], [-0.3, 1.67], [-0.3, 1.55], [-0.3, 1.55], [-0.3, zf], [-0.3, 0]]
    frame((z) => (z < zf ? m.red : m.white), az, outer, inner, f0, f, false)
    const leaf = inner.filter((_, i) => i !== 1 && i !== 2 && i !== 3 && i !== 7 && i !== 8 && i !== 9)
    plate(m.dark, az, leaf, () => front - 0.3, () => front - 0.07)
    if (det) for (const q of [[[0.21, 1.05], [0.21, 1.55], [0, 1.6], [-0.21, 1.55], [-0.21, 1.05]], [[0.21, 0.2], [0.21, 0.85], [-0.21, 0.85], [-0.21, 0.2]]] as XY[][])
      plate(m.dark, az, q, () => front - 0.09, () => front - 0.045)
  }
  // ---- arched windows over the door: frame, glass set back, glazing bars
  for (const w of t.windows) {
    const p = w.red ? m.red : m.white, n = det ? 10 : 6, a = t.door.az
    const outer = arch(0.46, w.z0, w.z1, n), inner = arch(0.33, w.z0 + 0.07, w.z1 - 0.065, n)
    frame(() => p, a, outer, inner, (z) => R(z) - 0.08, (z) => R(z) + 0.075, true)
    plate(m.window, a, inner, (z) => R(z) - 0.05, (z) => R(z) + 0.03)
    if (det) {
      const h = w.z1 - w.z0
      plate(p, a, [[-0.014, w.z0 + 0.04], [0.014, w.z0 + 0.04], [0.014, w.z1 - 0.04], [-0.014, w.z1 - 0.04]], (z) => R(z) + 0.01, (z) => R(z) + 0.065)
      for (const z of [w.z0 + h * 0.36, w.z0 + h * 0.66]) plate(p, a, [[-0.18, z - 0.014], [0.18, z - 0.014], [0.18, z + 0.014], [-0.18, z + 0.014]], (q) => R(q) + 0.01, (q) => R(q) + 0.06)
    }
  }
  // ---- the hatch under the gallery
  {
    const r = R(L + 6.5) + 0.045, w = 17
    rev(m.white, [[r - 0.1, L + 6.52], [r, L + 6.52], [r, L + 7.18]], 6, t.hatch - w, t.hatch + w)
    for (const s of [-1, 1]) {
      const a = t.hatch + s * w
      face(m.white, [at(a, r, 0, L + 6.52), at(a, r, 0, L + 7.18), at(a, r - 0.2, 0, L + 7.18), at(a, r - 0.1, 0, L + 6.52)], at(a, 0, s, 0))
    }
  }

  // ---- gallery: deck, eight brackets, railing
  const G = 1.7
  rev(m.red, up([[R(L + 7.05) - 0.1, 7.08], [R(L + 7.05) + 0.05, 7.08], [G, 7.16], [G, 7.25], [0.95, 7.25]]), N)
  for (let k = 0; k < 8; k++) {
    const a = t.bracket + 45 * k, zb = L + 6.52, zt = L + 7.16, r0 = R(zb), r1 = 1.62
    // the arm sweeps from the wall out to the deck's edge as a quarter of an ellipse
    const n = det ? 7 : 4, w = det ? 0.055 : 0.08
    const arc = (r: number, i: number, inset: number): V3 => { const q = (Math.PI / 2) * (i / n); return at(a, r + (r1 - r) * (1 - Math.cos(q)) - inset * Math.cos(q), 0, zb + (zt - 0.05 - zb) * Math.sin(q) - inset * -Math.sin(q)) }
    const S = at(a, 0, w / 2, 0), off = (P: V3, s: number): V3 => [P[0] + s * S[0], P[1] + s * S[1], P[2]]
    const low = Array.from({ length: n + 1 }, (_, i) => arc(r0 + 0.03, i, 0))
    // the low bracket is a solid web up to the deck; the real one is an open arm
    const hi = low.map((P, i) => (det ? arc(r0 + 0.03, i, 0.06) : at(a, i === n ? r1 : r0 - 0.05 + (r1 - r0) * (i / n) * 0.9, 0, i === 0 ? zb + 0.1 : zt + 0.01)))
    for (let i = 0; i < n; i++) {
      const c: V3 = minus(low[i], hi[i]), e = [low[i], low[i + 1], hi[i + 1], hi[i]]
      for (const s of [-1, 1]) face(m.white, e.map((P) => off(P, s)), S.map((x) => x * s) as V3)
      face(m.white, [off(low[i], -1), off(low[i + 1], -1), off(low[i + 1], 1), off(low[i], 1)], c)
      if (det) face(m.white, [off(hi[i], -1), off(hi[i + 1], -1), off(hi[i + 1], 1), off(hi[i], 1)], c.map((x) => -x) as V3)
    }
    if (det) {
      face(m.white, [off(low[0], -1), off(low[0], 1), off(hi[0], 1), off(hi[0], -1)], [0, 0, -1])
      face(m.white, [off(low[n], -1), off(low[n], 1), off(hi[n], 1), off(hi[n], -1)], at(a, 1, 0, 0))
      // the scroll ring in the corner between arm, wall and deck
      const rc = 0.095, cd = R(L + 7) + 0.14, cz = L + 7.0, K = 8
      for (let i = 0; i < K; i++) {
        const P = (j: number, r: number) => at(a, cd + r * Math.cos((j * 2 * Math.PI) / K), 0, cz + r * Math.sin((j * 2 * Math.PI) / K))
        const q = [P(i, rc - 0.04), P(i + 1, rc - 0.04), P(i + 1, rc), P(i, rc)], c = minus(P(i + 0.5, 1), P(i + 0.5, 0))
        for (const s of [-1, 1]) face(m.white, q.map((x) => off(x, s * 0.8)), S.map((x) => x * s) as V3)
        face(m.white, [off(q[3], -0.8), off(q[2], -0.8), off(q[2], 0.8), off(q[3], 0.8)], c)
        face(m.white, [off(q[0], -0.8), off(q[1], -0.8), off(q[1], 0.8), off(q[0], 0.8)], c.map((x) => -x) as V3)
      }
    }
    // the bolt end under the deck's edge
    plate(m.white, a, [[-0.035, L + 7.05], [0.035, L + 7.05], [0.035, L + 7.2], [-0.035, L + 7.2]], () => G - 0.09, () => G + 0.02)
  }
  {
    const r = G - 0.03, zt = L + 8.15, ring = (z: number, h: number, w: number, n: number) => rev(m.red, [[r - w / 2, z - h / 2], [r + w / 2, z - h / 2], [r + w / 2, z + h / 2], [r - w / 2, z + h / 2], [r - w / 2, z - h / 2]], n)
    ring(zt, det ? 0.05 : 0.07, det ? 0.05 : 0.07, N)
    ring(L + 7.35, det ? 0.03 : 0.05, det ? 0.035 : 0.05, N)
    const posts = det ? 48 : 16
    for (let k = 0; k < posts; k++) {
      const main = k % (posts / 8) === 0, a = t.bracket + (360 * k) / posts, w = main ? 0.05 : det ? 0.026 : 0.045
      bar(m.red, at(a, r, 0, L + 7.22), at(a, r, 0, zt), w, w, at(a, 1, 0, 0))
    }
  }

  // ---- lantern: drum, glazing, zigzag bars, light
  rev(m.red, up([[1.03, 7.2], [1.0, 8.1], [1.045, 8.1], [1.045, 8.24], [0, 8.24]]), N)
  if (det) {
    // the lantern's own door onto the gallery, on the hatch's side, under a drip ledge
    const a = t.hatch, w = 19
    rev(m.red, up([[1.0, 7.3], [1.065, 7.3], [1.035, 7.92], [0.98, 7.92]]), 6, a - w, a + w)
    rev(m.red, up([[0.98, 7.94], [1.09, 7.94], [1.09, 7.985], [0.98, 7.985]]), 8, a - w - 5, a + w + 5)
    for (const s of [-1, 1]) {
      const b = a + s * w, c = a + s * (w + 5)
      face(m.red, [at(b, 0.98, 0, L + 7.3), at(b, 1.065, 0, L + 7.3), at(b, 1.035, 0, L + 7.92), at(b, 0.98, 0, L + 7.92)], at(b, 0, s, 0))
      face(m.red, [at(c, 0.98, 0, L + 7.94), at(c, 1.09, 0, L + 7.94), at(c, 1.09, 0, L + 7.985), at(c, 0.98, 0, L + 7.985)], at(c, 0, s, 0))
    }
  }
  rev(m.glass, up([[0.975, 8.24], [0.975, 9.13]]), N)
  for (let k = 0; k < 6; k++) for (const s of [-1, 1]) {
    // two bars meet, not quite, at the head every 60 degrees and at the foot halfway between
    const a = t.glazing + 60 * k + s * 4, b = t.glazing + 60 * k + s * 26, w = det ? 0.045 : 0.06, r = 1.01
    const P = (f: number): V3 => at(a + (b - a) * f, r, 0, L + 9.14 + (8.22 - 9.14) * f)
    const n = det ? 3 : 2
    for (let i = 0; i < n; i++) bar(m.red, P(i / n), P((i + 1) / n), w, 0.05, at(a + ((b - a) * (i + 0.5)) / n, 1, 0, 0))
  }
  // the lens: a dark barrel that glows at night, with the light in a belt round it
  rev(m.window, up([[0.32, 8.24], [0.42, 8.4], [0.42, 8.97], [0.32, 9.13]]), det ? 20 : 12)
  rev(m.lamp, up([[0.4, 8.58], [0.47, 8.6], [0.47, 8.77], [0.4, 8.79]]), det ? 16 : 10)
  for (const [a0, a1] of t.sectors) {
    const n = Math.max(2, Math.round((a1 - a0) / 12))
    rev(m.red, up([[0.62, 8.26], [0.66, 8.26], [0.66, 9.08], [0.62, 9.08], [0.62, 8.26]]), n, a0, a1)
    for (const [a, s] of [[a0, -1], [a1, 1]]) face(m.red, [at(a, 0.62, 0, L + 8.26), at(a, 0.66, 0, L + 8.26), at(a, 0.66, 0, L + 9.08), at(a, 0.62, 0, L + 9.08)], at(a, 0, s, 0))
  }

  // ---- roof: ceiling and cornice, walkway, cone, ball and rod
  rev(m.dark, up([[0, 9.12], [0.99, 9.12]]), N) // the ceiling reads dark through the glass
  rev(m.red, up([[0.985, 9.12], [1.045, 9.12], [1.045, 9.2], [1.27, 9.2], [1.27, 9.265], [1.06, 9.265], [1.03, 9.33], [0.92, 9.43], [0.68, 9.65], [0.39, 9.93], [0.21, 10.13], [0.165, 10.21]]), N)
  const n = det ? 16 : 10
  rev(m.red, up([[0.16, 10.21], [0.19, 10.22], [0.19, 10.255], [0.12, 10.27], [0.105, 10.3], [0.135, 10.33], [0.135, 10.36], [0.1, 10.38], [0.105, 10.4], [0.15, 10.44], [0.17, 10.51], [0.15, 10.59], [0.09, 10.65], [0.045, 10.71], [0.06, 10.74], [0.06, 10.77], [0.025, 10.79]]), n)
  rev(m.red, up([[0.028, 10.77], [0.022, 11.05], [0, 11.3]]), 6)
  if (t.rodBall) rev(m.red, up([[0.01, 11.05], [0.045, 11.09], [0.045, 11.12], [0.01, 11.16]]), 8)
  // the crown of lightning rods, held by the walkway's rings
  const rings: XY[] = det ? [[1.275, 9.345], [1.295, 9.44], [1.315, 9.54]] : [[1.31, 9.52]]
  for (const [r, z] of rings) { const h = det ? 0.016 : 0.028; rev(m.red, [[r - h, z + L - h], [r + h, z + L - h], [r + h, z + L + h], [r - h, z + L + h], [r - h, z + L - h]], N) }
  for (let k = 0; k < 12; k++) {
    const a = t.rods + 30 * k, w = det ? 0.03 : 0.045
    bar(m.red, at(a, 1.255, 0, L + 9.22), at(a, 1.65, 0, L + 10.3), w, w, at(a, 1, 0, 0))
  }
  // everything stands SUNK higher, and what touches the ground runs down to y = 0 (see the header)
  for (const p of Object.values(m)) for (let i = 1; i < p.pos.length; i += 3) if (p.pos[i] > 1e-9) p.pos[i] += SUNK
  return m
}

const COLOURS: Record<keyof M, MaterialSpec> = {
  white: finish('tower-white', 0xf4f1ea),
  red: finish('signal-red', 0xcf2c2c),
  // the lantern's clear glazing is `window-2`, not `glass`: it is what glows on a lighthouse at night
  glass: { name: 'window-2', color: 0x558792, roughness: 0.24, opacity: 0.38, doubleSided: true },
  window: { name: 'window', color: 0x4f6a74, roughness: 0.35 },
  dark: finish('door-dark', 0x3e4244),
  lamp: { name: 'lamp', color: 0xfff0cd, roughness: 0.85 },
}

/** Builds, closes, checks the budget and writes models/<id>.glb and models/<id>.detail.glb. */
export async function writeTower(id: string, name: string, anchor: [number, number], t: Tower) {
  for (const det of [false, true]) {
    const m = build(det), maxB = det ? 1_500_000 : 250_000, maxT = det ? 40_000 : 8_000
    const parts = (Object.keys(m) as (keyof M)[]).map((k) => ({ part: m[k], material: COLOURS[k] })).filter((x) => x.part.triangles > 0)
    if (!process.env.FAST) closed(parts, maxB)
    const triangles = parts.reduce((s, x) => s + x.part.triangles, 0)
    const glb = writeGlb(name, parts, { license: 'CC0-1.0', frame: 'Y up, -Z north, +X east; metres; ground anchor', anchor, bearing: 0, height: t.lift + 11.3 + SUNK })
    if (triangles > maxT || glb.length > maxB) throw new Error(`${id}: budget exceeded: ${triangles} triangles / ${glb.length} bytes`)
    const out = new URL(`../models/${id}${det ? '.detail' : ''}.glb`, import.meta.url).pathname
    await Bun.write(out, glb)
    console.log(`${out}: ${triangles} triangles, ${glb.length} bytes`)
  }
  function build(det: boolean) { return buildTower(t, det) }
}

if (import.meta.main) {
  await writeTower('sylt-leuchtturm-list-ost', 'Leuchtturm List Ost', [55.0494265, 8.4437686], {
    wall: [[1.6, 0], [1.585, 0.53], [1.52, 1.72], [1.42, 3.48], [1.295, 5.24], [1.185, 6.96], [1.06, 8.72], [1.03, 9.5]],
    foot: 0.5, band: [4.34, 6.96], seams: [1.72, 3.48, 5.24, 6.93, 8.72], lift: 2.3,
    door: { az: 79, front: 1.81 },
    windows: [{ z0: 4.7, z1: 5.6, red: true }, { z0: 7.3, z1: 8.2, red: false }],
    hatch: 179, bracket: 111, glazing: 112,
    lugs: [112, 156, 201, 246, 291, 336, 21, 47],
    sectors: [[82, 98], [116, 143]], rods: 17, rodBall: true,
  })
}
