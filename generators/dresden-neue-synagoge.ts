/**
 * Neue Synagoge, Dresden. Wandel Hoefer Lorch + Hirsch, 2001: a windowless block of cast
 * stone whose 34 courses each turn a little against the one below, from the line of the
 * plot at the foot towards the east at the top.
 *
 * Plan frame: x east, y north before the bearing of 15.1 deg (the foot course lies square to
 * it). z = m a.s.l. less 111.15, which puts the door on the courtyard as the map draws
 * it; y = 0 is the lowest map terrain under the footprint, at the north-west corner. The street
 * on the west lies at about 0.3-1, the courtyard at 3.3, the tram street on the east at 5.3. Low and detail come from the same code.
 *
 * Sources
 * - OSM way/131765139 and its 34 parts, way/1583053930 to way/236683230 (ODbL).
 * - GeoSN LoD2, DOM1, DGM1, DOP20 (DL-DE-BY-2.0). The LoD2 ground plan is the foot course and
 *   the top course laid over each other, which gives both rectangles.
 * - de.wikipedia "Neue Synagoge (Dresden)": 24 m, 34 courses, door 2.2 x 5.5 m, coloured
 *   cast concrete, the inscription over the door.
 * - Commons photos, titles and licences in the catalog entry.
 *
 * Measured: 25.8 x 23.4 m; foot course at 15.1 deg, top course at 6.7 deg (LoD2; the
 *   orthophoto gives about 6; OSM has 14.4 and 6.5), so 8.4 deg in 33 steps of 0.25 deg,
 *   which moves each corner about 5.5 cm per course. Parapet 135.4, roof 133.85, courtyard
 *   114.4 m a.s.l. (DOM1). Roof light from DOM1 and the orthophoto.
 * Counted on photos: 34 courses from the courtyard to the top, so 0.62 m each; OSM spreads its
 *   34 parts over the full 24 m from the street, which the photos contradict. Below the
 *   courtyard the plinth runs on in plain courses. Blocks about 1.22 m long.
 * Read off photos: door 0.5 m left of the middle, nine courses high; the four slits in the
 *   west wall in the second course; the star behind the upper pane.
 * Estimated: bond offsets and which blocks are paler or darker (the photos show scattered
 *   ones, not these); depth of door and slits; the shadow under each overhang is drawn as a
 *   dark strip, a little taller than in life, taller again in the low model.
 * Left out: the courtyard's walls, stairs and trees, and the community centre
 *   (way/23059279), which stands apart across the courtyard.
 */
import { Part, type V3, cross, sub } from './mesh'
import { Pen, strokes } from './lettering'
import { finish, PALETTE } from './palette'
import { writeModel } from './dresden-semperoper'

type XY = [number, number]
const A = 12.92, B = 11.69 // half sizes, east-west and north-south
const N = 34, FOOT = 3.27, TOP = 24.27, H = (TOP - FOOT) / N, ROOF = 22.7
const TWIST = (8.4 * Math.PI) / 180, STEP = TWIST / (N - 1)
const DOOR: XY = [-1.65, 0.65], DOOR_COURSES = 9, DOOR_Y = -B + 0.5
const SLITS = [-6.0, -2.1, 1.7, 5.5], SLIT_W = 1.2, SLIT_COURSE = 1

const rot = (p: XY, a: number): XY => [p[0] * Math.cos(a) - p[1] * Math.sin(a), p[0] * Math.sin(a) + p[1] * Math.cos(a)]
/** Sides run counter-clockwise: 0 south, 1 east, 2 north, 3 west. */
const half = (s: number) => (s % 2 ? B : A), dist = (s: number) => (s % 2 ? A : B)
/** Point on side s of a course turned by `a`, t metres from its middle, `inn` metres inside the face. */
const at = (s: number, t: number, a: number, inn = 0): XY => rot([t, -dist(s) + inn], a + (s * Math.PI) / 2)
const turn = (k: number) => Math.max(0, k) * STEP
const hash = (a: number, b: number, c: number) => { const v = Math.sin(a * 127.1 + b * 311.7 + c * 74.7) * 43758.5453; return v - Math.floor(v) }

function poly(p: Part, pts: V3[], want: V3) {
  if (pts.length < 3) return
  let n: V3 = [0, 0, 0]
  for (let i = 1; i < pts.length - 1; i++) { const c = cross(sub(pts[i], pts[0]), sub(pts[i + 1], pts[0])); n = [n[0] + c[0], n[1] + c[1], n[2] + c[2]] }
  const q = n[0] * want[0] + n[1] * want[1] + n[2] * want[2] < 0 ? [...pts].reverse() : pts
  for (let i = 1; i < q.length - 1; i++) p.tri(q[0], q[i], q[i + 1])
}
/** Keep the part of a convex polygon where sign * (x - c) >= 0. */
function clip(pts: XY[], c: number, sign: number): XY[] {
  const out: XY[] = []
  pts.forEach((p: XY, i: number) => {
    const q = pts[(i + 1) % pts.length], a = sign * (p[0] - c), b = sign * (q[0] - c)
    if (a >= 0) out.push(p)
    if (a * b < 0) { const f = a / (a - b); out.push([p[0] + (q[0] - p[0]) * f, p[1] + (q[1] - p[1]) * f]) }
  })
  return out
}
const lift = (p: XY[], z: number): V3[] => p.map(([x, y]: XY): V3 => [x, y, z])
/** Intersection of side s of the course turned by a with side r of the course turned by b. */
function meet(s: number, a: number, r: number, b: number): XY {
  const p = at(s, 0, a), u = rot([1, 0], a + (s * Math.PI) / 2), q = at(r, 0, b), v = rot([1, 0], b + (r * Math.PI) / 2)
  const f = ((q[0] - p[0]) * v[1] - (q[1] - p[1]) * v[0]) / (u[0] * v[1] - u[1] * v[0])
  return [p[0] + u[0] * f, p[1] + u[1] * f]
}

export function build(hi: boolean) {
  const S = new Part(), L = new Part(), D = new Part(), J = new Part(), G = new Part(), O = new Part()
  const tones = [S, L, D], U = D // upright joints are tight and pale in the photos
  const zAt = (k: number) => FOOT + k * H
  const joint = 0.022, thin = hi ? 0.018 : 0.03, thick = hi ? 0.085 : 0.13

  for (let k = -5; k < N; k++) {
    const a = turn(k), z0 = k < 0 ? (FOOT * (k + 5)) / 5 : zAt(k), z1 = k < 0 ? (FOOT * (k + 6)) / 5 : zAt(k + 1)
    const twist = k >= 0 && k < N - 1
    for (let s = 0; s < 4; s++) {
      const h = half(s), d = dist(s), out = rot([0, -1], a + (s * Math.PI) / 2), want: V3 = [out[0], out[1], 0]
      const X = d * Math.tan(STEP / 2) // where the next course's face crosses this one
      /** Height of the dark strip under the next course: tapers from the corner to the crossing. */
      const strip = (t: number) => k === N - 1 ? 0 : !twist ? thin : t < X ? thin + ((thick - thin) * (X - t)) / (X + h) : thin
      const P = (t: number, z: number, inn = 0): V3 => { const p = at(s, t, a, inn); return [p[0], p[1], z] }
      const holes: XY[] = []
      if (s === 0 && k >= 0 && k < DOOR_COURSES) holes.push(DOOR.map((x: number) => (x - d * Math.sin(a)) / Math.cos(a)) as XY)
      if (s === 3 && k === SLIT_COURSE) for (const c of SLITS) holes.push([c - SLIT_W / 2, c + SLIT_W / 2])
      const inHole = (t: number) => holes.some(([p, q]: XY) => t > p && t < q)

      // blocks in running bond, a few paler and a few darker
      const n = Math.round((2 * h) / 1.22), w = (2 * h) / n, off = ((k + 40) % 2 ? 0.5 : 0) + (hash(k, s, 1) - 0.5) * 0.35
      const cuts: Array<{ t: number; tone: number }> = []
      for (let i = -1; i <= n; i++) {
        const t = -h + (i + off) * w
        if (t + w <= -h + 0.05 || t >= h - 0.05) continue
        const v = hash(k * 3.1, i, s + 2), band = 0.03 * Math.sin(k * 0.7 + i * 0.4 + s)
        cuts.push({ t: Math.max(-h, t), tone: v > (hi ? 0.88 : 0.91) + band ? 1 : v < (hi ? 0.14 : 0.1) + band ? 2 : 0 })
      }
      if (cuts[0].t > -h) cuts[0].t = -h
      const runs: Array<{ a: number; b: number; tone: number }> = []
      cuts.forEach((c, i: number) => {
        const b = i + 1 < cuts.length ? cuts[i + 1].t : h, last = runs[runs.length - 1]
        if (!hi && last && last.tone === c.tone) last.b = b; else runs.push({ a: c.t, b, tone: c.tone })
      })
      const face = (p: Part, t0: number, t1: number) => {
        const ts = [t0, t1, ...holes.flat(), ...(twist ? [X] : [])].filter((t: number) => t >= t0 && t <= t1).sort((p0: number, p1: number) => p0 - p1)
        for (let i = 0; i + 1 < ts.length; i++) {
          if (ts[i + 1] - ts[i] < 1e-4 || inHole((ts[i] + ts[i + 1]) / 2)) continue
          poly(p, [P(ts[i], z0), P(ts[i + 1], z0), P(ts[i + 1], z1 - strip(ts[i + 1])), P(ts[i], z1 - strip(ts[i]))], want)
          if (k === N - 1 && p !== J) { // the rim, cut like the faces so the edge stays tight
            const f = (h - 0.58) / h, q0 = P(ts[i] * f, z1, 0.58), q1 = P(ts[i + 1] * f, z1, 0.58)
            poly(L, [P(ts[i], z1), P(ts[i + 1], z1), q1, q0], [0, 0, 1])
          }
        }
      }
      runs.forEach((r, i: number) => {
        const g = hi && i > 0 && k < N - 1 ? joint : 0
        if (g) face(U, r.a, r.a + g)
        face(tones[r.tone], r.a + g, r.b)
      })
      if (k < N - 1) { // the shadow strip
        const ts = [-h, h, ...holes.flat(), ...(twist ? [X] : [])].sort((p0: number, p1: number) => p0 - p1)
        for (let i = 0; i + 1 < ts.length; i++) if (!inHole((ts[i] + ts[i + 1]) / 2) && strip(ts[i]) + strip(ts[i + 1]) > 1e-6)
          poly(J, [P(ts[i], z1 - strip(ts[i])), P(ts[i + 1], z1 - strip(ts[i + 1])), P(ts[i + 1], z1), P(ts[i], z1)], want)
      }
      // reveals of the slits
      if (s === 3) for (const [p, q] of holes) {
        const dp = 0.22, along = rot([1, 0], a + (s * Math.PI) / 2)
        poly(S, [P(p, z0), P(p, z1), P(p, z1, dp), P(p, z0, dp)], [along[0], along[1], 0]); poly(S, [P(q, z0), P(q, z1), P(q, z1, dp), P(q, z0, dp)], [-along[0], -along[1], 0])
        poly(L, [P(p, z0), P(q, z0), P(q, z0, dp), P(p, z0, dp)], [0, 0, 1]); poly(J, [P(p, z1), P(q, z1), P(q, z1, dp), P(p, z1, dp)], [0, 0, -1])
        poly(J, [P(p, z0, dp), P(q, z0, dp), P(q, z1, dp), P(p, z1, dp)], want)
        poly(G, [P(p + 0.07, z0 + 0.07, dp - 0.06), P(q - 0.07, z0 + 0.07, dp - 0.06), P(q - 0.07, z1 - 0.07, dp - 0.06), P(p + 0.07, z1 - 0.07, dp - 0.06)], want)
      }
      // door jambs, course by course
      if (s === 0) for (const [p, q] of holes) for (const [t, x, sg] of [[p, DOOR[0], 1], [q, DOOR[1], -1]] as Array<[number, number, number]>)
        poly(S, [P(t, z0), P(t, z1), [x, DOOR_Y, z1], [x, DOOR_Y, z0]], [sg, 0, 0])

      // the step to the next course: a ledge at one end of each side, an overhang at the other
      if (twist) {
        const b = turn(k + 1), r = (s + 3) % 4, Y = meet(s, a, r, b)
        const soffit: XY[] = [meet(s, a, s, b), Y, at(s, -h, b)], ledge: XY[] = [meet(r, a, r, b), at(s, -h, a), Y]
        const cut = (p: XY[], side: number, z: number) => k < DOOR_COURSES && side === 0 && z < 0 ? [clip(p, DOOR[0], -1), clip(p, DOOR[1], 1)] : [p]
        for (const p of cut(soffit, s, k < DOOR_COURSES - 1 ? -1 : 1)) poly(J, lift(p, z1), [0, 0, -1])
        if (r === 1 && k < 3) { // under the tram street: a steep fillet, since a flat top there would lie buried
          const [X0, C, Y0] = ledge, up: V3 = [Y0[0], Y0[1], z1 + 0.2], o = rot([0, -1], a + (r * Math.PI) / 2)
          poly(S, [[X0[0], X0[1], z1], [C[0], C[1], z1], up], [o[0], o[1], 0.2]); poly(S, [[C[0], C[1], z1], [Y0[0], Y0[1], z1], up], want)
        } else for (const p of cut(ledge, r, -1)) poly(L, lift(p, z1), [0, 0, 1])
      }
    }
  }

  // door: dark bronze frame, two glazed leaves and a tall pane with the old synagogue's star behind it
  {
    const [x0, x1] = DOOR, zt = FOOT + DOOR_COURSES * H, b = turn(DOOR_COURSES), y0 = DOOR_Y, mx = (x0 + x1) / 2
    const lx = (x: number): XY => at(0, (x - B * Math.sin(b)) / Math.cos(b), b)
    poly(J, lift([lx(x0), lx(x1), [x1, y0], [x0, y0]], zt), [0, 0, -1])
    poly(L, lift([[x0, -B], [x1, -B], [x1, y0], [x0, y0]], FOOT), [0, 0, 1])
    poly(J, [[x0, y0, FOOT], [x1, y0, FOOT], [x1, y0, zt], [x0, y0, zt]], [0, -1, 0])
    const pane = (p: number, q: number, z0: number, z1: number) => {
      const y = y0 - 0.07
      poly(G, [[p, y, z0], [q, y, z0], [q, y, z1], [p, y, z1]], [0, -1, 0]); poly(G, [[p, y, z1], [q, y, z1], [q, y0, z1], [p, y0, z1]], [0, 0, 1]); poly(G, [[p, y, z0], [q, y, z0], [q, y0, z0], [p, y0, z0]], [0, 0, -1])
      poly(G, [[p, y, z0], [p, y, z1], [p, y0, z1], [p, y0, z0]], [-1, 0, 0]); poly(G, [[q, y, z0], [q, y, z1], [q, y0, z1], [q, y0, z0]], [1, 0, 0])
    }
    pane(x0 + 0.14, mx - 0.07, FOOT + 0.16, FOOT + 2.5); pane(mx + 0.07, x1 - 0.14, FOOT + 0.16, FOOT + 2.5); pane(x0 + 0.14, x1 - 0.14, FOOT + 2.68, zt - 0.12)
    const star = new Pen(), c = FOOT + 3.75, R = 0.5
    for (const f of [0, 1]) { for (let i = 0; i <= 3; i++) { const an = Math.PI / 2 + f * Math.PI + (i * 2 * Math.PI) / 3, p: XY = [R * Math.cos(an), R * Math.sin(an)]; if (i) star.lineTo(p); else star.moveTo(p) } const pth = star.paths[star.paths.length - 1]; pth[3] = [...pth[0]] as XY }
    star.moveTo([0, R]).lineTo([0, R + 0.3]); star.moveTo([0, -R]).lineTo([0, -R - 0.42])
    strokes(O, star.paths, { figure: true, width: 0.09, depth: 0.07, place: (u: number, v: number, w: number): V3 => [mx + u, y0 - 0.07 - w, c + v] })
    if (hi) for (const s of [-1, 1]) { // pull handles
      const x = mx + s * 0.2, y = y0 - 0.07
      strokes(O, [[[x, FOOT + 0.8], [x, FOOT + 1.7]]], { figure: true, width: 0.05, depth: 0.07, place: (u: number, v: number, w: number): V3 => [u, y - w, v] })
    }
  }
  if (hi) inscription(J)

  // roof behind the parapet, the roof light and four round lights
  const tw = TWIST, ring = (inn: number, z: number, a = tw): V3[] => [[-A + inn, -B + inn], [A - inn, -B + inn], [A - inn, B - inn], [-A + inn, B - inn]].map((p: number[]): V3 => { const q = rot(p as XY, a); return [q[0], q[1], z] })
  L.cap(ring(0.58, ROOF), true)
  { const lo = ring(0.58, ROOF), up = ring(0.58, TOP); for (let i = 0; i < 4; i++) { const j = (i + 1) % 4; poly(S, [lo[i], lo[j], up[j], up[i]], [-(lo[i][0] + lo[j][0]), -(lo[i][1] + lo[j][1]), 0]) } }
  {
    const cx = 2.4, x0 = cx - 4.05, x1 = cx + 4.05, y0 = -3.7, y1 = 3.7
    const T = (x: number, y: number, z: number): V3 => { const q = rot([x, y], tw); return [q[0], q[1], ROOF + z] }
    const way = (x: number, y: number, z = 0): V3 => { const q = rot([x, y], tw); return [q[0], q[1], z] }
    // a barrel of pale glass, its axis east-west, on a low kerb; a hatch in the west end
    const m = hi ? 12 : 6, kerb = 0.25, rise = 1.5, hw = (y1 - y0) / 2, R = (hw * hw + rise * rise) / (2 * rise), half0 = Math.asin(hw / R)
    const arc = (i: number, r = R): XY => { const an = -half0 + (2 * half0 * i) / m; return [r * Math.sin(an), kerb + rise - R + r * Math.cos(an)] }
    const e = 0.12
    poly(L, [T(x0 - e, y0 - e, 0), T(x1 + e, y0 - e, 0), T(x1 + e, y0 - e, kerb), T(x0 - e, y0 - e, kerb)], way(0, -1)); poly(L, [T(x0 - e, y1 + e, 0), T(x1 + e, y1 + e, 0), T(x1 + e, y1 + e, kerb), T(x0 - e, y1 + e, kerb)], way(0, 1))
    for (const [x, sg] of [[x0 - e, -1], [x1 + e, 1]]) poly(L, [T(x, y0 - e, 0), T(x, y1 + e, 0), T(x, y1 + e, kerb), T(x, y0 - e, kerb)], way(sg, 0))
    poly(L, [T(x0 - e, y0 - e, kerb), T(x1 + e, y0 - e, kerb), T(x1 + e, y1 + e, kerb), T(x0 - e, y1 + e, kerb)], [0, 0, 1])
    for (let i = 0; i < m; i++) {
      const [p, zp] = arc(i), [q, zq] = arc(i + 1), n0 = way(0, p, zp - (kerb + rise - R)), n1 = way(0, q, zq - (kerb + rise - R)), un = (v: V3): V3 => [v[0] / R, v[1] / R, v[2] / R]
      // clear bays between white bars, which from the air turn the barrel pale
      const bars = hi ? 9 : 5, pitch = (x1 - x0) / (2 * bars + 1)
      for (let k = 0; k <= 2 * bars; k++) {
        const u = x0 + k * pitch, v = u + pitch, M = k % 2 ? G : L
        M.tri(T(u, p, zp), T(v, p, zp), T(v, q, zq), undefined, undefined, undefined, [un(n0), un(n0), un(n1)]); M.tri(T(u, p, zp), T(v, q, zq), T(u, q, zq), undefined, undefined, undefined, [un(n0), un(n1), un(n1)])
      }
    }
    const end = Array.from({ length: m + 1 }, (_: unknown, i: number): XY => arc(i))
    for (const [x, sg] of [[x0, -1], [x1, 1]]) poly(G, end.map(([y, z]: XY): V3 => T(x, y, z)), way(sg, 0))
    poly(J, [T(x0 - 0.07, -0.6, kerb), T(x0 - 0.07, 0.6, kerb), T(x0 - 0.07, 0.6, 1.15), T(x0 - 0.07, -0.6, 1.15)], way(-1, 0)); poly(J, [T(x0 - 0.07, -0.6, 1.15), T(x0 - 0.07, 0.6, 1.15), T(x0, 0.6, 1.15), T(x0, -0.6, 1.15)], [0, 0, 1])
    for (const y of [-0.6, 0.6]) poly(J, [T(x0 - 0.07, y, kerb), T(x0, y, kerb), T(x0, y, 1.15), T(x0 - 0.07, y, 1.15)], way(0, Math.sign(y)))
    const c = hi ? 12 : 8
    for (const [x, y] of [[-8.7, -6.1], [8.7, -6.1], [8.7, 6.1], [-8.7, 6.1]]) {
      const r = (rad: number, z: number) => Array.from({ length: c }, (_: unknown, i: number): V3 => T(x + rad * Math.cos((i * 2 * Math.PI) / c), y + rad * Math.sin((i * 2 * Math.PI) / c), z))
      D.loft([r(0.5, 0), r(0.5, 0.2)]); L.loft([r(0.5, 0.2), r(0.32, 0.36)]); L.cap(r(0.32, 0.36), true)
    }
  }
  // an inner wall behind the courses, so no hairline between two of them can show the sky
  {
    const lv = 8, rings: V3[][] = []
    for (let i = 0; i <= lv; i++) { const z = ((ROOF - 0.05) * i) / lv; rings.push(ring(0.72, z, turn(Math.min(N - 1, (z - FOOT) / H)))) }
    S.loft(rings)
  }
  return { S, L, D, J, G, O }
}

/** "My house shall be called a house of prayer for all peoples" (Isaiah 56:7), read right to left. */
function inscription(part: Part) {
  const G: Record<string, [number, XY[][]]> = {
    'כ': [0.6, [[[0, 1], [0.42, 1], [0.6, 0.82], [0.6, 0.18], [0.42, 0], [0, 0]]]],
    'י': [0.2, [[[0, 1], [0.2, 1], [0.2, 0.55]]]],
    'ב': [0.7, [[[0.05, 1], [0.42, 1], [0.56, 0.86], [0.56, 0]], [[0, 0], [0.72, 0]]]],
    'ת': [0.7, [[[0.05, 1], [0.55, 1], [0.7, 0.85], [0.7, 0]], [[0.18, 1], [0.18, 0.06], [0, 0]]]],
    'פ': [0.62, [[[0.24, 0.55], [0.05, 0.55], [0.05, 1], [0.45, 1], [0.62, 0.82], [0.62, 0.18], [0.45, 0], [0, 0]]]],
    'ל': [0.55, [[[0, 1.4], [0, 1], [0.55, 1], [0.55, 0.7], [0.2, 0]]]],
    'ה': [0.64, [[[0, 1], [0.5, 1], [0.64, 0.85], [0.64, 0]], [[0.1, 0.62], [0.1, 0]]]],
    'ק': [0.62, [[[0, 1], [0.5, 1], [0.62, 0.8], [0.36, 0.22]], [[0.08, 0.62], [0.08, -0.4]]]],
    'ר': [0.56, [[[0, 1], [0.4, 1], [0.56, 0.84], [0.56, 0]]]],
    'א': [0.68, [[[0.02, 1], [0.68, 0]], [[0.62, 1], [0.62, 0.7], [0.42, 0.42]], [[0.24, 0.66], [0.06, 0.34], [0.06, 0]]]],
    'ע': [0.64, [[[0.64, 1], [0.6, 0.45], [0.42, 0.14], [0, 0]], [[0.08, 1], [0.34, 0.12]]]],
    'מ': [0.68, [[[0, 1], [0.18, 0.72], [0, 0]], [[0.18, 0.72], [0.36, 1], [0.54, 1], [0.68, 0.84], [0.68, 0], [0.36, 0]]]],
    'ם': [0.64, [[[0, 1], [0.5, 1], [0.64, 0.86], [0.64, 0], [0.08, 0], [0.08, 1]]]],
    '־': [0.3, [[[0, 0.95], [0.3, 0.95]]]],
  }
  const text = 'כי ביתי בית־תפלה יקרא לכל־העמים', gap = 0.24
  const paths: XY[][] = []
  let x = 0
  for (const c of text) {
    if (c === ' ') { x -= 0.42; continue }
    const [w, ps] = G[c]
    for (const p of ps) paths.push(p.map(([u, v]: XY): XY => [u + x - w, v]))
    x -= w + gap
  }
  const total = -(x + gap), k = 4.0 / total, a = turn(DOOR_COURSES), z = FOOT + DOOR_COURSES * H + 0.2
  const mid = ((DOOR[0] + DOOR[1]) / 2 - B * Math.sin(a)) / Math.cos(a)
  strokes(part, paths, {
    width: 0.2, depth: 0.04 / k,
    place: (u: number, v: number, w: number): V3 => { const p = at(0, mid + (u + total / 2) * k, a, -w * k); return [p[0], p[1], z + v * k] },
  })
}

if (import.meta.main) {
  for (const detail of [false, true]) {
    const m = build(detail)
    writeModel(`models/dresden-neue-synagoge${detail ? '.detail' : ''}.glb`, 'dresden-neue-synagoge', [
      { part: m.S, material: finish('cast-stone', 0xd0c3a9) },
      { part: m.L, material: finish('cast-stone-pale', 0xd9cdb6) },
      { part: m.D, material: finish('cast-stone-dark', 0xc5b79d) },
      { part: m.J, material: finish('joint-bronze', 0x5f564a) },
      { part: m.G, material: { ...PALETTE.glass, color: 0x515e67 } },
      { part: m.O, material: finish('gold', 0xd9ae4a) },
    ])
  }
}
