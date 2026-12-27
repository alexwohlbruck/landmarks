/**
 * Gläserne Manufaktur, Dresden (Henn, 2001): Volkswagen's glass car factory, two long glass wings round a square exhibition hall
 * with a floating roof, a round glass tower of parked cars, a leaning metal cone and a rounded restaurant box on stilts.
 *
 * Frame: x east, y north, z up before the bearing of 31.65 degrees. +y is the long wing on Stübelallee, +x the wing beside the
 *   loading yard, -x/-y the terrace over the pond. z = 0 is 110.4 m a.s.l., the loading yard; the pond's bank lies at 3.7 m.
 *   In the code heights are written over 110 m and lowered by G at the end.
 *
 * One model with the car tower: the roof of the hall is cut to the tower's curve and touches it, the tower's glass is the
 *   hall's inner wall (interior photo 2026, aerial photo 2024) and a glazed link ties it to the south wing. OSM tags the tower
 *   way/798975642 as a building of its own; it is replaced here with the rest.
 *
 * Measured: outlines (OSM way/120520646 and its parts, DOP20); every roof height (DOM1): wings 29.5, inner ring 25.2 with a
 *   vaulted lantern to 29.3, hall 28.6, tower 41.7 with its drum to 44.7, terrace 7.6, loading roof 7.7 to 8.4; the cone's foot,
 *   rim and windows, the restaurant's outline and the stilts by solving the camera of the 2024 aerial photo.
 * Published: tower 40 m (OSM).
 * Estimated: 14 levels in the tower (counted on a 2020 photo, the lowest behind the railing), storey heights in the wings, thickness of the hall roof, size and place of
 *   the ball inside the hall. Loading roof: posts and back wall are not on any photo found, only its roof is known. Invented: the yard's
 *   paving, the low walls that close the yard to the south, which cars stand where in the tower.
 * Simplified: cars are plain two-box shapes; the foot bridges over the pond stay with the map, which draws them; the
 *   street front is one even glass wall, as photos of 2016 and 2023 show it, though half of it looked paler in 2001.
 */
import { Part, type V3 } from './mesh'
import { strokes, type Pt } from './lettering'
import { finish, PALETTE } from './palette'
import { poly, triangulate, writeModel, type XY } from './dresden-semperoper'

const G = 0.4
const add = (a: V3, b: V3, k = 1): V3 => [a[0] + b[0] * k, a[1] + b[1] * k, a[2] + b[2] * k]
const crs = (a: V3, b: V3): V3 => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]]
const unit = (a: V3): V3 => { const l = Math.hypot(a[0], a[1], a[2]) || 1; return [a[0] / l, a[1] / l, a[2] / l] }
const mix = (a: V3, b: V3, t: number): V3 => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t]
const neg = (a: V3): V3 => [-a[0], -a[1], -a[2]]
const at = (q: XY, z: number): V3 => [q[0], q[1], z]

// ---------------------------------------------------------------- plan
const X0 = -95.5, XB = -88.3, XR = 40.3, X1 = 51.9, XH = -8.5
const Y1 = 89.6, YS = 77.7, YH = 29.3, YB = -51, Y0 = -59.2
/** The glass skin of the two wings, clockwise, with the height each side reaches. */
const SKIN: [XY, number][] = [[[X0, Y1], 29.5], [[X1, Y1], 29.5], [[X1, Y0], 29.5], [[XR, Y0], 29.5], [[XR, YB], 25.2], [[XH, YB], 25.2], [[XH, YH], 25.2], [[XB, YH], 25.2], [[XB, YS], 29.5], [[X0, YS], 29.5]]
const TER = 7.6 // the terrace and the floor of the hall
const TC: XY = [-31.5, -29.9], TR = 14.75, TOP = 41.7, LEVELS = 14
const HALL: XY[] = [[-67.9, YH], [-67.9, -2.8], [-62.4, -24.7], [-46.1, -26]]
const RT = 28.6

export function build(hi: boolean) {
  const L = new Part(), W = new Part(), A = new Part(), D = new Part(), N = new Part(), P = new Part()

  const bar = (p: Part, a: V3, b: V3, w: number, n = 3, ends = false) => {
    const d = unit(add(b, a, -1)), u: V3 = Math.abs(d[2]) > 0.95 ? [1, 0, 0] : [0, 0, 1], s = unit(crs(d, u)), t = unit(crs(s, d))
    const o = Array.from({ length: n }, (_: unknown, i: number): V3 => { const q = (2 * Math.PI * i) / n + Math.PI / n; return add(add([0, 0, 0], s, Math.cos(q)), t, Math.sin(q)) })
    const R = (w / 2) * (n === 4 ? Math.SQRT2 : n === 3 ? 1.2 : 1), Q = o.map((v: V3) => add(a, v, R)), Z = o.map((v: V3) => add(b, v, R))
    for (let k = 0; k < n; k++) { const l = (k + 1) % n; poly(p, [Q[k], Q[l], Z[l], Z[k]], add(o[k], o[l])) }
    if (ends) { poly(p, Q, neg(d)); poly(p, Z, d) }
  }
  const box = (p: Part, x0: number, x1: number, y0: number, y1: number, z0: number, z1: number, f = 'nsewtb') => {
    if (f.includes('s')) poly(p, [[x0, y0, z0], [x1, y0, z0], [x1, y0, z1], [x0, y0, z1]], [0, -1, 0])
    if (f.includes('n')) poly(p, [[x0, y1, z0], [x1, y1, z0], [x1, y1, z1], [x0, y1, z1]], [0, 1, 0])
    if (f.includes('w')) poly(p, [[x0, y0, z0], [x0, y1, z0], [x0, y1, z1], [x0, y0, z1]], [-1, 0, 0])
    if (f.includes('e')) poly(p, [[x1, y0, z0], [x1, y1, z0], [x1, y1, z1], [x1, y0, z1]], [1, 0, 0])
    if (f.includes('t')) poly(p, [[x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1]], [0, 0, 1])
    if (f.includes('b')) poly(p, [[x0, y0, z0], [x1, y0, z0], [x1, y1, z0], [x0, y1, z0]], [0, 0, -1])
  }
  const flat = (p: Part, ring: XY[], z: number, n: number) => { for (const t of triangulate(ring)) poly(p, t.map((q: XY) => at(q, z)), [0, 0, n]) }
  /** An upright pane from a to b; n points outwards. */
  const pane = (p: Part, a: XY, b: XY, z0: number, z1: number, n: XY, off = 0) => {
    const o = (q: XY, z: number): V3 => [q[0] + n[0] * off, q[1] + n[1] * off, z]
    poly(p, [o(a, z0), o(b, z0), o(b, z1), o(a, z1)], [n[0], n[1], 0])
  }
  const normal = (a: XY, b: XY): XY => { const l = Math.hypot(b[0] - a[0], b[1] - a[1]); return [-(b[1] - a[1]) / l, (b[0] - a[0]) / l] } // left of the way: outwards on a clockwise ring
  const lerp = (a: XY, b: XY, t: number): XY => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]
  /** Glass with its grid of bars: `rows` heights, posts about `post` metres apart. */
  const curtain = (a: XY, b: XY, z0: number, z1: number, rows: number[], post: number, n: XY, w = 0.12) => {
    pane(L, a, b, z0, z1, n)
    const o = (q: XY, z: number): V3 => [q[0] + n[0] * 0.05, q[1] + n[1] * 0.05, z]
    const e = hi ? 0.07 / Math.hypot(b[0] - a[0], b[1] - a[1]) : 0 // capped ends stay clear of the next wall's glass
    for (const z of rows) if (z >= z0 - 0.01 && z <= z1 + 0.01) bar(A, o(lerp(a, b, e), z), o(lerp(a, b, 1 - e), z), z > z1 - 0.1 ? w * 1.8 : w, 3, hi)
    const k = Math.max(1, Math.round(Math.hypot(b[0] - a[0], b[1] - a[1]) / post))
    for (let i = 0; i <= k; i++) bar(A, o(lerp(a, b, i / k), z0), o(lerp(a, b, i / k), z1), i % k ? w * 0.7 : w, 3, hi && i % k === 0)
  }

  // ============================================================== the wings
  {
    const n = SKIN.length, ring = SKIN.map(([q]: [XY, number]) => q)
    const inset = (d: number): XY[] => ring.map((q: XY, i: number) => { // every corner is square
      const p = normal(ring[(i + n - 1) % n], q), o = normal(q, ring[(i + 1) % n])
      return [q[0] - (p[0] + o[0]) * d, q[1] - (p[1] + o[1]) * d]
    })
    const core = inset(3.4), edge = inset(0.45)
    const storeys = [7.6, 12, 16.4, 20.8, 25.1], rows = hi ? Array.from({ length: 9 }, (_: unknown, i: number) => 5.2 + ((25.2 - 5.2) * i) / 8).concat([27.4, 29.5]) : [7.6, 16.4, 25.2, 29.5]
    ring.forEach((a: XY, i: number) => {
      const j = (i + 1) % n, b = ring[j], o = normal(a, b), top = SKIN[i][1], inHall = i === 6
      const z0 = i === 1 || i === 3 || i === 8 ? 7.9 : 5.2
      if (i === 6) { // the ring's north side: the hall inside, the terrace outside
        const m: XY = [HALL[0][0], YH]
        curtain(a, m, TER, top, hi ? storeys : [16.4], 12, o); curtain(m, b, TER, top, rows, hi ? 2.7 : 9, o)
      } else if (i === 5) { const m: XY = [XH, -32.7]; curtain(a, m, TER, top, rows, hi ? 2.7 : 9, o); curtain(m, b, TER, top, hi ? storeys : [16.4], 12, o) }
      else if (i === 3 || i === 8) { // the outer wings end in glass, with a closed strip where they meet the inner ones
        const m = i === 3 ? lerp(a, b, 0.79) : lerp(a, b, 0.2), [c, d, e, f] = i === 3 ? [a, m, m, b] : [m, b, a, m]
        curtain(c, d, z0, top, rows, hi ? 2.95 : 12, o); pane(A, e, f, z0, top - 0.05, o); pane(A, e, f, z0, top - 0.05, [-o[0], -o[1]], 0.1)
      } else curtain(a, b, z0, top, rows, hi ? 2.95 : 12, o)
      pane(i === 1 ? D : A, a, b, G, inHall || i === 5 ? TER : z0, o)
      // the opaque middle, and the floors that stop just behind the glass
      pane(D, core[i], core[j], z0 - 0.2, top === 25.2 ? 25.2 : 29.4, o)
      poly(A, [at(a, top - 0.2), at(b, top - 0.2), at(core[j], top - 0.2), at(core[i], top - 0.2)], [0, 0, -1]) // ceiling under the roof's edge
      if (inHall || i === 5) pane(D, lerp(a, b, 0.004), lerp(a, b, 0.996), G, TER - 0.1, [-o[0], -o[1]], 0.18) // seen from inside through the corner's glass
      if (!inHall && i !== 5) poly(A, [at(a, z0), at(b, z0), at(core[j], z0), at(core[i], z0)], [0, 0, 1]) // the lowest floor
      for (const z of storeys) {
        if (z > top - 0.3) continue
        if (z > top || (i === 1 && z < 8)) continue
        poly(A, [at(edge[i], z), at(edge[j], z), at(core[j], z), at(core[i], z)], [0, 0, 1])
        poly(A, [at(edge[i], z - 0.45), at(edge[j], z - 0.45), at(core[j], z - 0.45), at(core[i], z - 0.45)], [0, 0, -1])
        pane(A, edge[i], edge[j], z - 0.45, z, o)
      }
    })
    // grey blinds behind the glass towards the pond, with the clear storey above them
    pane(D, [XB, YH + 1], [XB, YS - 1], 7.6, 24.6, [-1, 0], -0.25)
    // the pale, closed stretch of the yard side next to the street (photos of 2001, 2016 and 2024; its south end is estimated)
    pane(A, [X1, Y1 - 2.4], [X1, 36], 7.95, 29.1, [1, 0], -0.25)
    // roofs
    flat(A, [[X0, Y1], [X1, Y1], [X1, Y0], [XR, Y0], [XR, YS], [X0, YS]], 29.45, 1)
    flat(A, [[XB, YS], [XR, YS], [XR, YB], [XH, YB], [XH, YH], [XB, YH]], 25.2, 1)
    pane(A, [XB, YS], [XR, YS], 25.2, 29.45, [0, -1]); pane(A, [XR, YS], [XR, YB], 25.2, 29.45, [-1, 0])
    pane(D, [XB, YS], [XR + 0.1, YS], 25.2, 29.45, [0, 1], 0.1); pane(D, [XR, YS + 0.1], [XR, YB + 0.1], 25.2, 29.45, [1, 0], 0.1) // their inner faces, seen through the end glass
    flat(A, [[XB, YS], [XR, YS], [XR, YS + 3.4], [XB, YS + 3.4]], 29.3, -1); flat(A, [[XR, YB], [XR + 3.4, YB], [XR + 3.4, YS + 3.4], [XR, YS + 3.4]], 29.3, -1)
    // the vaulted lantern: clerestory and low vault round the corner
    const V: [number, number][] = [[-8.7, 28.2], [-5.4, 28.95], [0, 29.3], [5.4, 28.95], [8.7, 28.2]], C: XY = [17, 54.2], E: XY = [-71, 54.2], S: XY = [17, -34.6]
    const bend = (k: number): XY => [C[0] + k, C[1] + k], west = (k: number): XY => [E[0], C[1] + k], south = (k: number): XY => [C[0] + k, S[1]]
    for (let i = 1; i < V.length; i++) for (const far of [west, south]) {
      const [a, za] = V[i - 1], [b, zb] = V[i]
      poly(W, [at(far(a), za), at(bend(a), za), at(bend(b), zb), at(far(b), zb)], [0, 0, 1])
    }
    for (const far of [west, south]) {
      for (const k of [-8.4, 8.4]) {
        const o: XY = far === west ? [0, k] : [k, 0]
        pane(D, far(k), bend(k), 25.2, 28.25, [Math.sign(o[0]), Math.sign(o[1])])
        // eaves
        const e = Math.sign(k) * 8.7; poly(A, [at(far(k), 28.2), at(bend(k), 28.2), at(bend(e), 28.2), at(far(e), 28.2)], [0, 0, -1])
        if (hi) for (let i = 0; i <= 28; i++) { const q = lerp(far(k), bend(k), i / 28); bar(A, [q[0] + Math.sign(o[0]) * 0.04, q[1] + Math.sign(o[1]) * 0.04, 25.2], [q[0] + Math.sign(o[0]) * 0.04, q[1] + Math.sign(o[1]) * 0.04, 28.2], 0.14) }
      }
      const ends: V3[] = [at(far(-8.4), 25.2), ...V.map(([k, z]: [number, number]) => at(far(Math.max(-8.4, Math.min(8.4, k))), Math.max(z, 28.27))), at(far(8.4), 25.2)]
      poly(D, ends, far === west ? [-1, 0, 0] : [0, -1, 0])
      if (hi) for (let i = 0; i < 11; i++) for (const k of [-3.6, 3.6]) { // round roof lights
        const s = i * 7.4 + 4 + (k > 0 ? 3.4 : 0), c: V3 = far === west ? [E[0] + s, C[1] + k, 29.03] : [C[0] + k, S[1] + s, 29.03]
        for (let m = 0; m < 6; m++) { const q = (t: number): V3 => [c[0] + 0.8 * Math.cos((t * Math.PI) / 3), c[1] + 0.8 * Math.sin((t * Math.PI) / 3), c[2]]; poly(W, [q(m), q(m + 1), [c[0], c[1], c[2] + 0.55]], [Math.cos(((m + 0.5) * Math.PI) / 3), Math.sin(((m + 0.5) * Math.PI) / 3), 1]) }
      }
    }
    if (hi) { // plant and roof lights
      box(A, -31, -26, 13, 17, RT, RT + 1.6, 'nsewt'); box(W, -20, -14.5, 1, 3.4, RT, RT + 0.9, 'nsewt')
      for (let i = 0; i < 9; i++) box(A, X0 + 14 + i * 15, X0 + 15.6 + i * 15, 83, 84.6, 29.45, 29.95, 'nsewt')
      for (let i = 0; i < 9; i++) box(A, 45.4, 47, Y0 + 9 + i * 14, Y0 + 10.6 + i * 14, 29.45, 29.95, 'nsewt')
      for (let i = 0; i < 5; i++) for (let k = 0; k < 4; k++) if ((i + k) % 2 === 0) box(D, -63 + i * 10, -61 + i * 10, -9 + k * 9, -8.3 + k * 9, RT, RT + 0.25, 'nsewt')
    }
  }

  // a flat bottom under everything, which tells the map that the factory stands on one level
  for (const [x0, x1, y0, y1] of [[X0, XB, YS, Y1], [XB + 1.6, XH, YB + 1.6, YH], [XB, XH, YH, Y1], [XH, XR, YB, Y1], [XR, X1, Y0, Y1], [X1, 75.3, -57.4, 82.3], [XR, 75.3, -87.1, -59.2]]) {
    const n = hi ? 3 : 2
    for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) box(D, x0 + ((x1 - x0) * i) / n, x0 + ((x1 - x0) * (i + 1)) / n, y0 + ((y1 - y0) * j) / n, y0 + ((y1 - y0) * (j + 1)) / n, G, G, 'b')
  }
  for (const [x0, y0, y1] of [[X1, -57.4, 82.6], [XR, -87.4, -57.4]]) flat(A, [[x0, y0], [75.6, y0], [75.6, y1], [x0, y1]], G + 0.06, 1) // the yard's paving

  // ============================================================== hall: roof, glass, floor
  {
    const arc: XY[] = [], k = hi ? 20 : 10, a0 = (188.5 * Math.PI) / 180, a1 = (-11 * Math.PI) / 180
    for (let i = 0; i <= k; i++) { const a = a0 + ((a1 - a0) * i) / k; arc.push([TC[0] + (TR + 0.12) * Math.cos(a), TC[1] + (TR + 0.12) * Math.sin(a)]) }
    const ring: XY[] = [[-69.8, arc[0][1]], ...arc, [XH + 0.3, arc[k][1]], [XH + 0.3, 30.7], [-69.8, 30.7]]
    // the flat soffit starts 3.5 m in from the free edges, where the wedge ends
    const b0 = Math.PI - Math.asin((-28.8 - TC[1]) / (TR + 0.12)), b1 = Math.asin((-28.8 - TC[1]) / (TR + 0.12))
    const inner: XY[] = [[-66.3, -28.8], ...arc.map((_: XY, i: number): XY => { const a = b0 + ((b1 - b0) * i) / k; return [TC[0] + (TR + 0.12) * Math.cos(a), TC[1] + (TR + 0.12) * Math.sin(a)] }), [XH + 0.3, -28.8], [XH + 0.3, 30.7], [-66.3, 30.7]]
    flat(A, ring, RT, 1); flat(D, inner, 27.4, -1)
    ring.forEach((a: XY, i: number) => {
      const j = (i + 1) % ring.length, b = ring[j], o = normal(b, a)
      pane(A, a, b, RT - 0.4, RT, o)
      poly(A, [at(a, RT - 0.4), at(b, RT - 0.4), at(inner[j], 27.4), at(inner[i], 27.4)], [o[0] * 0.4, o[1] * 0.4, -1])
    })
    // the clear strip between the ring's roof and the hall's
    const strip = (a: XY, b: XY, n: XY) => { pane(L, a, b, 25.2, 27.4, n); const m = hi ? Math.round(Math.hypot(b[0] - a[0], b[1] - a[1]) / 4) : 4; for (let i = 0; i <= m; i++) bar(A, at(lerp(a, b, i / m), 25.2), at(lerp(a, b, i / m), 27.4), 0.14) }
    strip([XH + 0.22, -28.8], [XH + 0.22, YH + 0.22], [1, 0]); strip([XH + 0.22, YH + 0.22], [HALL[0][0], YH + 0.22], [0, 1])
    for (let i = 1; i < HALL.length; i++) curtain(HALL[i], HALL[i - 1], TER, 27.4, hi ? [TER, 10.9, 14.2, 17.5, 20.8, 24.1] : [14.2, 20.8], hi ? 3.6 : 8, normal(HALL[i], HALL[i - 1]).map((v: number) => -v) as XY, 0.14)
    curtain([-17.7, -24.9], [XH, -24.9], TER, 27.4, hi ? [TER, 10.9, 14.2, 17.5, 20.8, 24.1] : [17.5], 4, [0, -1])
    flat(D, [[XB, YB], [XH, YB], [XH, YH], [XB, YH]], TER, 1)
    // slim round columns under the overhang and inside
    for (const [x, y] of [[-68.7, 5.2], [-63, -31.1], [-51, -31.1], [-55, 14], [-55, -6], [-36, 14], [-20, 14], [-20, -4]] as XY[]) bar(A, [x, y, TER], [x, y, y < -30 || x < -66 ? 28 : 27.4], 0.75, hi ? 10 : 5)
    // the ball that stands in the hall
    const c: V3 = [-50, -13, 9.5], R = 5.4, nu = hi ? 16 : 8, nv = hi ? 6 : 3, q = (u: number, v: number): V3 => { const a = (2 * Math.PI * u) / nu, h = -0.35 + ((Math.PI / 2 + 0.35) * v) / nv; return [c[0] + R * Math.cos(a) * Math.cos(h), c[1] + R * Math.sin(a) * Math.cos(h), c[2] + R * Math.sin(h)] }
    for (let u = 0; u < nu; u++) for (let v = 0; v < nv; v++) { const m = mix(q(u, v), q(u + 1, v + 1), 0.5); poly(A, [q(u, v), q(u + 1, v), q(u + 1, v + 1), q(u, v + 1)], add(m, c, -1)) }
  }

  // ============================================================== terrace over the pond
  {
    const a: XY = [XB, YH], b: XY = [XB, YB], c: XY = [XH, YB]
    for (const [p, q, n] of [[a, b, [-1, 0]], [b, c, [0, -1]]] as [XY, XY, XY][]) {
      pane(D, p, q, 6.4, TER, n)
      const i = (r: XY): XY => [Math.max(r[0], XB + (r === a || r === b ? 1.6 : 0)), Math.max(r[1], YB + 1.6)], pi = i(p), qi = i(q)
      poly(D, [at(p, 6.4), at(q, 6.4), at(qi, 6.4), at(pi, 6.4)], [0, 0, -1])
      pane(D, pi, qi, 4.9, 6.4, n); pane(A, pi, qi, G, 4.9, n)
      const k = Math.round(Math.hypot(q[0] - p[0], q[1] - p[1]) / (hi ? 3.4 : 16))
      for (let m = 0; m < k; m++) { const u = lerp(pi, qi, (m + 0.06) / k), v = lerp(pi, qi, (m + 0.94) / k); pane(hi && m % 5 === 2 ? A : L, u, v, 4.96, 6.34, n, 0.06) }
      if (hi) { // railing and planters
        const s = (r: XY, z: number): V3 => [r[0] - n[0] * 0.15, r[1] - n[1] * 0.15, z]
        for (const z of [8.05, 8.4, 8.75]) bar(A, s(p, z), s(q, z), z > 8.7 ? 0.09 : 0.05)
        for (let m = 0; m <= 24; m++) bar(A, s(lerp(p, q, m / 24), TER), s(lerp(p, q, m / 24), 8.75), 0.08)
        for (let m = 1; m < 24; m++) if (m % 6 !== 3) { const r = lerp(p, q, (m + 0.5) / 24), x = r[0] - n[0] * 1.9, y = r[1] - n[1] * 1.9; box(D, x - 0.7, x + 0.7, y - 0.7, y + 0.7, TER + 0.05, 8.2, 'nsewt') }
      }
    }
  }

  // ============================================================== the car tower
  {
    const n = hi ? 32 : 24, p = (i: number, r: number, z: number): V3 => { const a = (2 * Math.PI * i) / n; return [TC[0] + r * Math.cos(a), TC[1] + r * Math.sin(a), z] }
    const out = (i: number): V3 => { const a = (2 * Math.PI * (i + 0.5)) / n; return [Math.cos(a), Math.sin(a), 0] }
    const wall = (m: Part, r: number, z0: number, z1: number, s = 1) => { for (let i = 0; i < n; i++) poly(m, [p(i, r, z0), p(i + 1, r, z0), p(i + 1, r, z1), p(i, r, z1)], s > 0 ? out(i) : neg(out(i))) }
    const disc = (m: Part, r0: number, r1: number, z: number, s: number) => { for (let i = 0; i < n; i++) poly(m, r0 ? [p(i, r0, z), p(i, r1, z), p(i + 1, r1, z), p(i + 1, r0, z)] : [p(i, r1, z), p(i + 1, r1, z), at(TC, z)], [0, 0, s]) }
    const H = (TOP - TER) / LEVELS
    wall(L, TR, TER, TOP)
    for (let l = 0; l <= LEVELS; l += hi ? 1 : 2) {
      const h = hi ? 0.16 : 0.3, z = l === LEVELS ? TOP - h : TER + l * H
      wall(A, TR + 0.07, z, z + h); wall(A, TR - 0.12, z, z + h, -1)
      if (hi) disc(A, TR - 0.12, TR + 0.07, z + h, 1)
    }
    for (let i = 0; i < n; i += hi ? 1 : 2) bar(A, p(i, TR + 0.03, TER), p(i, TR + 0.03, TOP), hi ? 0.1 : 0.16)
    // floors with cars parked nose outwards round an open lift shaft
    if (!hi) wall(D, 5.05, TER, TOP - 0.25)
    for (let l = hi ? 1 : 2; l < LEVELS; l += hi ? 1 : 2) { const z = TER + l * H; disc(D, 5, 13.6, z, 1); disc(D, 5, 13.6, z - 0.12, -1); wall(A, 13.6, z - 0.12, z) }
    const posts = hi ? 16 : 8
    for (let i = 0; i < posts; i++) { const a = (2 * Math.PI * (i + 0.5)) / posts, q = (r: number, z: number): V3 => [TC[0] + r * Math.cos(a), TC[1] + r * Math.sin(a), z]; if (i % 2 === 0) bar(A, q(5.2, TER), q(5.2, TOP), 0.3); if (hi) bar(A, q(13.3, TER), q(13.3, TOP), 0.22) }
    let seed = 11
    const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647
    if (hi) for (let l = 0; l < LEVELS; l++) for (let i = 0; i < 16; i++) {
      const pick = rnd(); if (pick > 0.86 || l === LEVELS - 1) continue
      const a = (2 * Math.PI * i) / 16, z = TER + l * H + 0.02, d: V3 = [Math.cos(a), Math.sin(a), 0], t: V3 = [-d[1], d[0], 0], m = pick < 0.48 ? W : pick < 0.68 ? D : A
      const q = (u: number, v: number, w: number): V3 => add(add([TC[0], TC[1], z + w], d, u), t, v)
      const solid = (s: Part, u0: number, u1: number, v: number, z0: number, z1: number, tp: number) => {
        const lo = [q(u0, -v, z0), q(u1, -v, z0), q(u1, v, z0), q(u0, v, z0)], up = [q(u0 + tp, -v + tp * 0.3, z1), q(u1 - tp, -v + tp * 0.3, z1), q(u1 - tp, v - tp * 0.3, z1), q(u0 + tp, v - tp * 0.3, z1)], o = [neg(t), d, t, neg(d)]
        for (let k = 0; k < 4; k++) if (k !== 3) poly(s, [lo[k], lo[(k + 1) % 4], up[(k + 1) % 4], up[k]], o[k])
        poly(s, up, [0, 0, 1])
      }
      solid(m, 8.6, 12.9, 0.88, 0.25, 0.85, 0.1); solid(D, 8.9, 11.7, 0.78, 0.85, 1.4, 0.55)
    }
    // lights under the floors, seen at night
    for (let l = 1; l < LEVELS; l += hi ? 1 : 3) for (let i = 0; i < (hi ? 10 : 5); i++) {
      const a = (2 * Math.PI * (i + (l % 2) * 0.5 + 0.2)) / (hi ? 10 : 5), c: V3 = [TC[0] + 11 * Math.cos(a), TC[1] + 11 * Math.sin(a), TER + l * H - 0.35], r = hi ? 0.3 : 0.4
      const e = [0, 1, 2, 3].map((k: number): V3 => add(c, [Math.cos((k * Math.PI) / 2) * r, Math.sin((k * Math.PI) / 2) * r, 0]))
      for (let k = 0; k < 4; k++) for (const s of [-1, 1]) { const f = [e[k], e[(k + 1) % 4], add(c, [0, 0, s * r])]; poly(P, f, add(add(e[k], e[(k + 1) % 4]), add(c, [0, 0, -s * r]), -2)) }
    }
    // roof: gallery, railing, white drum, lift head
    disc(W, 9.1, hi ? TR - 0.12 : TR + 0.07, TOP, 1); disc(D, 0, TR - 0.13, TOP - 0.25, -1)
    if (hi) { wall(A, TR + 0.05, TOP + 1.05, TOP + 1.15); wall(A, TR - 0.02, TOP + 1.05, TOP + 1.15, -1); disc(A, TR - 0.02, TR + 0.05, TOP + 1.15, 1); disc(A, TR - 0.02, TR + 0.05, TOP + 1.05, -1) }
    if (hi) for (let i = 0; i < n; i += 2) bar(A, p(i, TR, TOP), p(i, TR, TOP + 1.1), 0.08)
    wall(W, 9.1, TOP, 44.7); disc(W, 0, 9.1, 44.7, 1)
    if (hi) { wall(A, 9.4, 44.45, 44.85); disc(A, 9.1, 9.4, 44.45, -1); disc(A, 9.1, 9.4, 44.85, 1); wall(A, 9.1, 44.7, 44.85, -1) }
    // the closed lift shaft on the hall's side
    const d: V3 = unit([-10, 5.6, 0]), t: V3 = [-d[1], d[0], 0], q = (u: number, v: number, z: number): V3 => add(add([TC[0], TC[1], z], d, u), t, v)
    for (const [u0, u1, v0, v1] of [[9.7, 9.7, -2.6, 2.6], [13.5, 13.5, -2.6, 2.6], [9.7, 13.5, -2.6, -2.6], [9.7, 13.5, 2.6, 2.6]]) poly(W, [q(u0, v0, TER), q(u1, v1, TER), q(u1, v1, 45), q(u0, v0, 45)], u0 === u1 ? (u0 > 10 ? d : neg(d)) : v0 > 0 ? t : neg(t))
    poly(W, [q(9.7, -2.6, 45), q(13.5, -2.6, 45), q(13.5, 2.6, 45), q(9.7, 2.6, 45)], [0, 0, 1])
  }
  // the glazed link from the tower to the south wing
  {
    const s: XY = [-19.4, -38.8], e: XY = [XH, -38.8], s2: XY = [-17.6, -34.6], e2: XY = [XH, -34.6]
    for (const [z, k, m] of [[13.4, 1, W], [10.5, -1, D]] as [number, number, Part][]) poly(m, [at(s, z), at(e, z), at(e2, z), at(s2, z)], [0, 0, k])
    for (const [a, b, n] of [[s, e, [0, -1]], [s2, e2, [0, 1]]] as [XY, XY, XY][]) { pane(A, a, b, 13.05, 13.4, n); pane(A, a, b, 10.5, 10.85, n); pane(L, a, b, 10.85, 13.05, n); if (hi) for (let i = 1; i < 5; i++) { const q = lerp(a, b, i / 5); bar(A, [q[0], q[1] + n[1] * 0.08, 10.8], [q[0], q[1] + n[1] * 0.08, 13.1], 0.1, 3, true) } }
    poly(D, [at(s, 10.85), at(e, 10.85), at(e2, 10.85), at(s2, 10.85)], [0, 0, 1])
    poly(D, [at(s, 10.5), at(s2, 10.5), at(s2, 13.4), at(s, 13.4)], [-1, 0.4, 0])
    for (const x of [-11, -16]) bar(A, [x, -36.7, TER], [x, -36.7, 10.5], 0.45, hi ? 8 : 4)
  }

  // ============================================================== the leaning cone
  {
    const n = hi ? 40 : 30, z1 = 26.5, f = (z: number) => (z - TER) / (25.6 - TER)
    const p = (deg: number, z: number, o = 0): V3 => { const t = f(z), a = (deg * Math.PI) / 180, r = 8.5 + 3.5 * t + o; return [-70.5 + 2 * t + r * Math.cos(a), -18.5 + 3 * t + r * Math.sin(a), z] }
    const patch = (m: Part, d0: number, d1: number, za: number, zb: number, o = 0, s = 1) => {
      const a = (((d0 + d1) / 2) * Math.PI) / 180
      poly(m, [p(d0, za, o), p(d1, za, o), p(d1, zb, o), p(d0, zb, o)], [Math.cos(a) * s, Math.sin(a) * s, 0])
    }
    const st = 360 / n
    for (let i = 0; i < n; i++) {
      patch(A, i * st, (i + 1) * st, TER, z1)
      patch(A, i * st, (i + 1) * st, 23.7, z1, -0.25, -1)
      poly(A, [p(i * st, z1), p((i + 1) * st, z1), p((i + 1) * st, z1, -0.25), p(i * st, z1, -0.25)], [0, 0, 1])
      poly(W, [p(i * st, 23.7, -0.25), p((i + 1) * st, 23.7, -0.25), [-68.8, -16, 23.7]], [0, 0, 1])
    }
    if (hi) box(W, -72.5, -66, -16, -13, 23.7, 25.4, 'nsewt')
    // window bands: panes lie on the cone's own facets
    const band = (d0: number, d1: number, za: number, zb: number, m: Part) => {
      for (let i = Math.round(d0 / st); i < Math.round(d1 / st); i++) {
        const nx = (d: number) => p(d, za, 0.06)
        patch(m, i * st, (i + 1) * st, za, zb, 0.06)
        // edges, so that the pane is not a loose sheet
        if (hi && m === N && (i - Math.round(d0 / st)) % 2) bar(A, nx((i + 1) * st), p((i + 1) * st, zb, 0.06), 0.12)
      }
      if (hi) { const a = Math.round(d0 / st), b = Math.round(d1 / st); for (const z of [za, zb]) for (let i = a; i < b; i++) bar(A, p(i * st, z, 0.08), p((i + 1) * st, z, 0.08), 0.12); bar(A, p(a * st, za, 0.08), p(a * st, zb, 0.08), 0.12) }
    }
    band(153, 279, 18.7, 21.3, N); band(153, 198, 14.2, 16.4, N); band(288, 306, 14.0, 16.2, N); band(216, 252, TER + 0.05, 11.4, W)
  }

  // ============================================================== the restaurant box
  {
    const side: [number, number][] = [[27.6, 13.2], [27.6, 25.6], [18, 25.7], [15.2, 25.1], [13, 23.6], [11.8, 21.3], [11.9, 18.9], [13.2, 16.6], [15.3, 14.8], [18, 13.4]]
    const xa = -75, xb = -60, prof = side.map(([y, z]: [number, number]): XY => [y, z])
    for (const t of triangulate(prof)) { poly(A, t.map(([y, z]: XY): V3 => [xa, y, z]), [-1, 0, 0]); poly(A, t.map(([y, z]: XY): V3 => [xb, y, z]), [1, 0, 0]) }
    prof.forEach((a: XY, i: number) => { const b = prof[(i + 1) % prof.length]; poly(A, [[xa, a[0], a[1]], [xb, a[0], a[1]], [xb, b[0], b[1]], [xa, b[0], b[1]]], [0, (a[0] + b[0]) / 2 - 20.5, (a[1] + b[1]) / 2 - 19.4]) })
    const win = (y0: number, y1: number, z0: number, z1: number) => {
      poly(N, [[xa - 0.06, y0, z0], [xa - 0.06, y1, z0], [xa - 0.06, y1, z1], [xa - 0.06, y0, z1]], [-1, 0, 0])
      if (hi) for (let i = 0; i <= 5; i++) { const y = y0 + ((y1 - y0) * i) / 5; bar(A, [xa - 0.07, y, z0], [xa - 0.07, y, z1], 0.1) }
    }
    win(14.6, 24, 18.6, 21.2); win(17.2, 24, 14.8, 16.2)
    // a band of windows wraps the curved side
    const s = (x: number, i: number, o = 0.07): V3 => { const [y, z] = side[i]; const q = Math.hypot(y - 20.5, z - 19.4); return [x, y + ((y - 20.5) / q) * o, z + ((z - 19.4) / q) * o] }
    poly(N, [s(-73.6, 5), s(-68.6, 5), s(-68.6, 6), s(-73.6, 6)], [0, -1, 0]); poly(N, [s(-73.6, 7), s(-68.6, 7), s(-68.6, 8), s(-73.6, 8)], [0, -1, -1])
    for (const i of [5, 7]) for (const [x, m] of [[-73.6, -1], [-68.6, 1]]) poly(A, [s(x, i, -0.03), s(x, i), s(x, i + 1), s(x, i + 1, -0.03)], [m, 0, 0])
    for (const [i, j] of [[5, 6], [6, 5], [7, 8], [8, 7]]) { const [p, q] = [side[i], side[j]]; poly(A, [s(-73.6, i, -0.03), s(-68.6, i, -0.03), s(-68.6, i), s(-73.6, i)], [0, p[0] - q[0], p[1] - q[1]]) }
    // stair drum and slanting stilts
    bar(W, [-70, 23.4, TER], [-70, 23.4, 13.3], 3.4, hi ? 12 : 6)
    for (const [x, y, u, v] of [[-73.4, 13.2, -73, 17], [-73.2, 17.5, -72.6, 19.5], [-69.4, 12.6, -70, 16.6], [-73.8, 26, -73.8, 25.4]]) bar(A, [x, y, TER], [u, v, 14.2], 0.42, hi ? 6 : 4)
  }

  // ============================================================== roof over the loading yard
  {
    const xs: [number, number, number, number][] = [[X1, 75.9, -57.4, 82.6], [XR, 75.9, -87.7, -57.4]], h = (x: number) => 7.7 + ((x - XR) / (75.9 - XR)) * 0.6
    for (const [x0, x1, y0, y1] of xs) {
      const k = Math.round((y1 - y0) / 8.05), d = (y1 - y0) / k
      poly(D, [[x0, y0, h(x0) - 0.35], [x1, y0, h(x1) - 0.35], [x1, y1, h(x1) - 0.35], [x0, y1, h(x0) - 0.35]], [0, 0, -1])
      for (let i = 0; i < k; i++) {
        const y = y0 + i * d, g = y + 5.9
        poly(W, [[x0, y, h(x0)], [x1, y, h(x1)], [x1, g, h(x1)], [x0, g, h(x0)]], [0, 0, 1])
        poly(D, [[x0, g, h(x0)], [x1, g, h(x1)], [x1, y + d, h(x1)], [x0, y + d, h(x0)]], [0, 0, 1])
        if (hi) for (let m = 1; m < 6; m++) { const x = x0 + ((x1 - x0) * m) / 6; bar(A, [x, g, h(x) + 0.03], [x, y + d, h(x) + 0.03], 0.14) }
        bar(A, [75.4, y + 0.3, G], [75.4, y + 0.3, h(75.4) - 0.3], 0.4, 4)
      }
      poly(A, [[x1, y0, h(x1) - 0.35], [x1, y1, h(x1) - 0.35], [x1, y1, h(x1)], [x1, y0, h(x1)]], [1, 0, 0])
      for (const [y, s] of [[y0, -1], [y1, 1]]) if (!(y === -57.4 && s < 0)) poly(A, [[x0, y, h(x0) - 0.35], [x1, y, h(x1) - 0.35], [x1, y, h(x1)], [x0, y, h(x0)]], [0, s, 0])
    }
    // low walls that close it towards the park and the street
    for (const [y, m] of [[-87.5, -1], [-87.2, 1]]) poly(A, [[XR, y, G], [75.6, y, G], [75.6, y, h(75.6) - 0.34], [XR, y, h(XR) - 0.34]], [0, m, 0])
    pane(A, [75.6, -87.5], [75.6, -87.2], G, h(75.6) - 0.34, [1, 0]); box(A, XR, XR + 0.3, -87.5, Y0, G, 7.36, 'nsew')
    poly(A, [[XR, -87.7, h(XR) - 0.35], [XR, Y0, h(XR) - 0.35], [XR, Y0, h(XR)], [XR, -87.7, h(XR)]], [-1, 0, 0])
  }

  if (hi) sign(W, 'DIE GLÄSERNE MANUFAKTUR', 12.6, 0.95, (u: number, v: number, w: number) => {
    const a = HALL[2], b = HALL[3], l = Math.hypot(b[0] - a[0], b[1] - a[1]), d: XY = [(b[0] - a[0]) / l, (b[1] - a[1]) / l]
    return [a[0] + d[0] * (u + 3.4) + d[1] * (0.25 + w), a[1] + d[1] * (u + 3.4) - d[0] * (0.25 + w), 11.6 + v]
  })
  for (const p of [L, W, A, D, N, P]) for (let i = 1; i < p.pos.length; i += 3) p.pos[i] = Math.max(0, p.pos[i] - G)
  return { L, W, A, D, N, P }
}

/** The name over the entrance. */
function sign(p: Part, text: string, width: number, h: number, place: (u: number, v: number, w: number) => V3) {
  const g: Record<string, Pt[][]> = {
    D: [[[0, 0], [0, 1], [0.32, 1], [0.62, 0.72], [0.62, 0.28], [0.32, 0], [0, 0]]], I: [[[0, 0], [0, 1]]], E: [[[0.5, 1], [0, 1], [0, 0], [0.5, 0]], [[0, 0.52], [0.44, 0.52]]], L: [[[0, 1], [0, 0], [0.5, 0]]],
    G: [[[0.62, 0.84], [0.4, 1], [0.2, 1], [0, 0.74], [0, 0.26], [0.2, 0], [0.4, 0], [0.62, 0.18], [0.62, 0.46], [0.36, 0.46]]], S: [[[0.56, 0.88], [0.32, 1], [0.06, 0.86], [0.1, 0.6], [0.52, 0.4], [0.55, 0.14], [0.3, 0], [0, 0.12]]],
    A: [[[0, 0], [0.36, 1], [0.72, 0]], [[0.14, 0.3], [0.58, 0.3]]], Ä: [[[0, 0], [0.36, 1], [0.72, 0]], [[0.14, 0.3], [0.58, 0.3]], [[0.1, 1.05], [0.1, 1.22]], [[0.62, 1.05], [0.62, 1.22]]],
    R: [[[0, 0], [0, 1], [0.42, 1], [0.58, 0.77], [0.42, 0.5], [0, 0.5]], [[0.34, 0.5], [0.6, 0]]], N: [[[0, 0], [0, 1], [0.62, 0], [0.62, 1]]], M: [[[0, 0], [0, 1], [0.38, 0.35], [0.76, 1], [0.76, 0]]],
    U: [[[0, 1], [0, 0.25], [0.18, 0.03], [0.44, 0.03], [0.62, 0.25], [0.62, 1]]], F: [[[0, 0], [0, 1], [0.52, 1]], [[0, 0.52], [0.46, 0.52]]], K: [[[0, 0], [0, 1]], [[0.56, 1], [0, 0.42]], [[0.18, 0.56], [0.58, 0]]], T: [[[0, 1], [0.64, 1]], [[0.32, 1], [0.32, 0]]],
  }
  const wd = (c: string) => (c === ' ' ? 0.15 : Math.max(...g[c].flat().map((q: Pt) => q[0]))), total = [...text].reduce((s: number, c: string) => s + wd(c), 0), k = h * 0.8, gap = (width - total * k) / (text.length - 1)
  let u = 0
  for (const c of text) { if (c !== ' ') strokes(p, g[c].map((l: Pt[]) => l.map((q: Pt): Pt => [u + q[0] * k, q[1] * h])), { width: 0.15, depth: 0.1, place, back: true }); u += wd(c) * k + gap }
}

if (import.meta.main) {
  for (const detail of [false, true]) {
    const m = build(detail)
    writeModel(`models/dresden-glaeserne-manufaktur${detail ? '.detail' : ''}.glb`, 'dresden-glaeserne-manufaktur', [
      { part: m.W, material: finish('manufaktur-roof', 0xcfd1ce) },
      { part: m.A, material: finish('manufaktur-aluminium', 0xb9bfc2) },
      { part: m.D, material: finish('manufaktur-slate', 0x646b6e) },
      { part: m.N, material: { ...PALETTE.window, color: 0x5c676b } },
      { part: m.P, material: finish('lamp', 0xd9dad6) },
      { part: m.L, material: { name: 'glass', color: 0x74929a, roughness: 0.2, opacity: 0.32, doubleSided: true } },
    ])
  }
}
