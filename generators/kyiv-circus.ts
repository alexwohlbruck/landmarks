/**
 * National Circus of Ukraine, Halytska Square (until 2023 Peremohy Square), Kyiv, opened 1960.
 *
 * A round hall behind a curved portico of ten columns, a shallow dome of metal
 * scales with a columned lantern and a ringed spire, granite steps that follow
 * the curve, and two wings that meet at the back round two small courts.
 *
 * FRAME: x right and y back as seen from the square, z up, metres; the portico
 * looks to -y. Bearing 14 turns it to the square (azimuth 194). The anchor is
 * the hall's axis, 50.447767 N 30.492509 E. z = 0 in the code is the portico's
 * floor, G above the forecourt; `raise` lifts all by G + LIFT.
 *
 * SOURCES (photos, all Wikimedia Commons)
 * [A] Національний Цирк України.jpg, Rodion Leshchina, CC BY-SA 4.0, 7 April 2023: front
 * [B] Державний цирк P1940861.jpg, Posterrr, CC BY-SA 4.0, 23 October 2021: front with both wings
 * [C] Державний цирк. Київ.jpg, Georgii Zukhar, CC BY-SA 4.0, 10 August 2019: front from the left
 * [D] Державний цирк IMG 3601.jpg, Сарапулов, CC BY-SA 4.0, 1 March 2017: east wing, its end and its long street side
 * [E] Київський цирк 05.jpg, Kon v ant, CC BY-SA 4.0, 5 August 2019: from above, roofs, steps and cheek blocks
 * [F] Національний цирк України.jpg, Bodramin, CC BY-SA 4.0, 9 September 2019: from the south-west, west wing
 * [G] Київський цирк.jpg, Камалія, CC BY-SA 4.0, 14 January 2022: the front lit at night
 * Plan: OSM relation/7390464 and its parts.
 * Facts: uk.wikipedia.org/wiki/Національний_цирк_України (1958-1960, Valentin Zhukov; pink
 * granite plinth, light ceramic tiles, columns of white Inkerman stone, metal scales).
 *
 * MEASURED: two cameras, [A] 103 m and [B] 162 m from the axis, fitted to the
 * corners of OSM's plan; both give the same heights, and within half a metre
 * those tagged in OSM. The columns stand 6.35 degrees apart in [A] and [B];
 * OSM draws them at 8.25 and is not followed there.
 *
 * ESTIMATED: depth of the portico, the roofs behind the wings' street fronts.
 * NEVER SEEN: the two courts, the north end and the back of the hall: courts
 * bare, the north end given the windows of the sides. Left and right are
 * mirrored: fronts seen on both sides in [B]; the long west side is only seen
 * slanting in [F] and copies the east one of [D].
 * EAST SIDE: the map's ground covers the foot of the east wing; its lowest
 * windows lie flush in the wall there.
 * NOT MODELLED: adverts on the boards, banners, flags, garlands, cables.
 * NIGHT, [G]: letters and roof tubes lit (white-blue round red), warm light in
 * the doors, soft light in the portico. Its coloured festive light is not
 * shown. [G] is from before the war; in a blackout of December 2022 all was dark.
 * STATE: no report of war damage found; newest photo April 2023.
 */
import { Part, type MaterialSpec, type V3 } from './mesh'
import { finish } from './palette'
import { strokes, type Pt } from './lettering'
import { block, curve, lathe, on, plane, raise, save, thin, wall, type Hole, type Plane } from './kyiv-saint-sophia-cathedral'

export const LIFT = 2.7
const D = Math.PI / 180, G = 3.1
type P2 = [number, number]

/** Point at radius r, `a` degrees from the front, positive to the right. */
const pol = (r: number, a: number, z: number): V3 => [r * Math.sin(a * D), -r * Math.cos(a * D), z]
const range = (a: number, b: number, n: number) => Array.from({ length: n + 1 }, (_, i) => a + ((b - a) * i) / n)

/** A turned band between two angles; `prof` [radius, z] runs so that the outside lies to its right when it climbs. */
function arc(p: Part, a0: number, a1: number, n: number, prof: P2[], ends = false) {
  const A = range(a0, a1, n)
  for (let k = 0; k + 1 < prof.length; k++) {
    const [q, s] = [prof[k], prof[k + 1]], l = Math.hypot(s[0] - q[0], s[1] - q[1]) || 1, nr = (s[1] - q[1]) / l, nz = (q[0] - s[0]) / l
    const N = (a: number): V3 => [Math.sin(a * D) * nr, -Math.cos(a * D) * nr, nz]
    for (let i = 0; i < n; i++) {
      const [a, b] = [A[i], A[i + 1]]
      p.tri(pol(q[0], a, q[1]), pol(q[0], b, q[1]), pol(s[0], b, s[1]), undefined, undefined, undefined, [N(a), N(b), N(b)])
      p.tri(pol(q[0], a, q[1]), pol(s[0], b, s[1]), pol(s[0], a, s[1]), undefined, undefined, undefined, [N(a), N(b), N(a)])
    }
  }
  if (ends) for (const [a, s] of [[a0, -1], [a1, 1]] as const) for (let k = 0; k + 1 < prof.length; k++) { // closes back to a radius well inside
    const [q, t] = [prof[k], prof[k + 1]], r = 26.5
    if (t[1] - q[1] < 1e-3) continue
    const f = [pol(r, a, q[1]), pol(q[0], a, q[1]), pol(t[0], a, t[1]), pol(r, a, t[1])]
    s < 0 ? p.quad(f[0], f[1], f[2], f[3]) : p.quad(f[1], f[0], f[3], f[2])
  }
}
/** The wall faces added since `from` get the normals of the round they follow. */
function smooth(p: Part, from: number) {
  for (let i = from; i < p.pos.length; i += 3) {
    const x = p.pos[i], z = p.pos[i + 2], l = Math.hypot(x, z)
    if ((p.nrm[i] * x + p.nrm[i + 2] * z) / l > 0.985) { p.nrm[i] = x / l; p.nrm[i + 1] = 0; p.nrm[i + 2] = z / l }
  }
}

/** The corners of a path pushed out by d, mitred; the outside lies to the right-hand side of its run. */
function push(path: P2[], d: number): P2[] {
  const n = (a: P2, b: P2): P2 => { const l = Math.hypot(b[0] - a[0], b[1] - a[1]); return [(b[1] - a[1]) / l, -(b[0] - a[0]) / l] }
  return path.map((q, i) => {
    const e = i ? n(path[i - 1], q) : n(q, path[1]), f = i + 1 < path.length ? n(q, path[i + 1]) : e, k = d / (1 + e[0] * f[0] + e[1] * f[1])
    return [q[0] + (e[0] + f[0]) * k, q[1] + (e[1] + f[1]) * k]
  })
}
/** A moulding along a path: `prof` is [out, z], foot first. */
function run(p: Part, path: P2[], prof: P2[]) {
  const R = prof.map(([o]) => push(path, o))
  for (let k = 0; k + 1 < prof.length; k++) for (let i = 0; i + 1 < path.length; i++) p.quad([...R[k][i], prof[k][1]], [...R[k][i + 1], prof[k][1]], [...R[k + 1][i + 1], prof[k + 1][1]], [...R[k + 1][i], prof[k + 1][1]])
}
const poly = (p: Part, q: V3[]) => { for (let i = 1; i + 1 < q.length; i++) p.tri(q[0], q[i], q[i + 1]) }
function bar(p: Part, a: V3, b: V3, w: number) {
  const d: V3 = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], l = Math.hypot(...d), up = Math.abs(d[2]) / l > 0.9 ? [1, 0, 0] : [0, 0, 1]
  const c = (x: number[], y: number[]): V3 => { const q = [x[1] * y[2] - x[2] * y[1], x[2] * y[0] - x[0] * y[2], x[0] * y[1] - x[1] * y[0]], m = Math.hypot(...q); return q.map((v) => v / m) as V3 }
  const u = c(up, d), v = c(d, u), R = (o: V3): V3[] => [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([s, t]) => o.map((q, i) => q + ((u[i] * s + v[i] * t) * w) / 2) as V3)
  const r = R(a), s = R(b); p.loft([r, s]); p.cap(s, true); p.cap(r, false)
}

// ------------------------------------------------------------------ plan, heights above the portico's floor
const BAY = 6.35, ANTA = 5.5 * BAY, SIDE = 55.5, LINK = 76.4          // degrees from the front
const RW = 27.8, RC = 29.75, RF = 30.5, RS = 29                       // wall behind the columns, columns, frieze, the lower round beside it
const EAVE = 14.6
const E: P2[] = [[28.18, -6.8], [33.6, -6.8], [38.6, -13.2], [55.9, 4.1], [9.6, 50.4]]
const flip = (q: P2): P2 => [-q[0], q[1]]
const OUTER: P2[] = [...E, ...[...E].reverse().map(flip)]
const COURT: P2[] = [[13.6, 24.4], [19.8, 30.6], [38.7, 11.7], [32.9, 5.9], [27.9, 5.9]]
const CORNICE: P2[] = [[0, 13.3], [0.25, 13.38], [0.25, 13.68], [0.6, 13.82], [0.6, 14.12], [1, 14.28], [1, EAVE]]
const STRIP: P2[] = [[0, 12.28], [0.1, 12.3], [0.1, 12.82], [0, 12.86]]

export function model(fine: boolean): { part: Part; material: MaterialSpec }[] {
  const N = () => new Part(), stone = N(), tile = N(), granite = N(), metal = N(), glass = N(), door = N(), neon = N()
  const pink = fine ? N() : granite, steps = fine ? N() : granite, roof = fine ? N() : metal, frame = fine ? N() : glass, board = fine ? N() : glass
  const win = (u: number, w: number, sill: number, top: number): Hole => ({ u, w, sill, top, head: 'flat', fill: glass, depth: 0.28, ...(fine ? { sillPart: frame } : {}) })
  /** Glazing bars of the three window sizes, as in [A]: one upright, one level, two level; the doors get both. */
  const sash = (P: Plane, u: number, w: number, sill: number, top: number, h: number, D = 0.28) => {
    const d = 0.05, q = (a: P2, b: P2, x: number, y: number) => { const c = (k: number, o: number): V3 => { const t = k ? b : a; return on(P, t[0] + x * o, t[1] + y * o, o ? -D : -D + 0.09) }; frame.quad(c(0, -d), c(0, 0), c(1, 0), c(1, -d)); frame.quad(c(0, 0), c(0, d), c(1, d), c(1, 0)) }
    if (h === 1 || h === 4) q([u, sill], [u, top], 1, 0)
    for (const t of h === 2 ? [0.68] : h === 3 ? [0.34, 0.66] : h === 4 ? [0.72] : []) { const z = sill + (top - sill) * t; q([u + w / 2, z], [u - w / 2, z], 0, 1) }
  }
  // a wall whose panes lie flush in it: nothing sticks out or in where the map's ground covers it
  const flush = (p: Part, P: Plane, u0: number, u1: number, z0: number, z1: number, us: number[], w: number, sill: number, top: number) => {
    const q = (m: Part, a: number, b: number, c: number, d: number) => m.quad(on(P, a, c, 0), on(P, b, c, 0), on(P, b, d, 0), on(P, a, d, 0))
    q(p, u0, u1, z0, sill); q(p, u0, u1, top, z1); let at = u0
    for (const u of us) { q(p, at, u - w / 2, sill, top); q(glass, u - w / 2, u + w / 2, sill, top); at = u + w / 2 }
    q(p, at, u1, sill, top)
  }
  const row = (p: Part, P: Plane, L: number, z0: number, z1: number, us: number[], w: number, sill: number, top: number, h: number) => { wall(p, P, 0, L, z0, z1, us.map((u) => win(u, w, sill, top)), fine); if (fine) for (const u of us) sash(P, u, w, sill, top, h) }
  /** Three storeys of windows on one wall. */
  const storeys = (p: Part, P: Plane, L: number, us: number[], w = 1.45, top = 13.4) => {
    row(p, P, L, 0, 4.6, us, w, 0.95, 3.6, 2); row(p, P, L, 4.6, 9.2, us, w, 5.5, 8.2, 3); row(p, P, L, 9.2, top, us, w, 10, 11.5, 1)
  }

  // ---- portico: eleven bays behind ten columns
  for (let k = 0; k < 11; k++) {
    const a = -ANTA + k * BAY, P = plane(pol(RW, a, 0), pol(RW, a + BAY, 0)), L = 2 * RW * Math.sin((BAY * D) / 2), f0 = tile.pos.length, f1 = granite.pos.length
    wall(granite, P, 0, L, 0, 4, [{ u: L / 2, w: 1.75, sill: 0.08, top: 3.35, head: 'flat', fill: door, depth: 0.35 }], fine); if (fine) sash(P, L / 2, 1.75, 0.08, 3.35, 4, 0.35)
    row(tile, P, L, 4, 8.6, [L / 2], 1.4, 5.45, 8.1, 3); row(tile, P, L, 8.6, 11.73, [L / 2], 1.4, 9.9, 11.3, 1)
    smooth(tile, f0); smooth(granite, f1)
    if (fine) { block(stone, P, L / 2 - 0.75, L / 2 + 0.75, 4.12, 4.34, 0, 0.22); if (k === 4) { block(frame, P, L / 2 - 0.85, L / 2 + 0.85, 2.5, 3.3, -0.3, -0.06); word(stone, 'ВХІД', P, L / 2 - 0.68, 2.64, 0.5, 0.09) } }
  }
  if (fine) arc(pink, -ANTA, ANTA, 44, [[RW, 3.78], [RW + 0.14, 3.84], [RW + 0.14, 4.02], [RW, 4.06]])
  for (let k = 0; k < 10; k++) {
    const a = (k - 4.5) * BAY, [x, y] = pol(RC, a, 0)
    lathe(stone, [x, y], fine ? [[0.72, 0], [0.72, 0.18], [0.6, 0.26], [0.54, 10.38], [0.62, 10.45], [0.62, 10.61], [0.58, 11.08], [0.86, 11.41]] : [[0.6, 0], [0.54, 10.53], [0.85, 11.41]], fine ? 16 : 8, true)
    const P = plane(pol(RC, a, 0), pol(RC, a + 0.01, 0)); block(stone, P, -0.92, 0.92, 11.39, 11.75, -0.92, 0.92)
    if (fine) { // flutes as slim ribs, and the capital's leaves
      for (let i = 0; i < 16; i++) { const t = (i * 22.5 + a) * D, g = (r: number, z: number): V3 => [x + r * Math.sin(t), y - r * Math.cos(t), z], s: V3 = [Math.cos(t) * 0.045, Math.sin(t) * 0.045, 0], o = (v: V3, m: number): V3 => [v[0] + s[0] * m, v[1] + s[1] * m, v[2]], u = g(0.59, 3.05), v = g(0.535, 10.38), U = g(0.655, 3.1), V = g(0.6, 10.33); stone.quad(o(u, -1.6), U, V, o(v, -1.6)); stone.quad(U, o(u, 1.6), o(v, 1.6), V) }
      for (let i = 0; i < 8; i++) { const t = a + i * 45, c: V3 = [x + 0.6 * Math.sin(t * D), y - 0.6 * Math.cos(t * D), 0], R = plane(c, [c[0] + Math.cos(t * D), c[1] + Math.sin(t * D), 0]); block(stone, R, -0.12, 0.12, 10.63, 10.95, -0.1, 0.1, false) }
    }
  }
  const seg = fine ? 4 : 2
  for (const s of [-1, 1]) { // the square pier and the stone wall at each end
    const P = plane(pol(RF + 0.12, s * ANTA, 0), pol(RF + 0.12, s * ANTA + 0.01, 0))
    block(stone, P, -0.9, 0.9, -0.1, 11.75, -3, 0)
    if (fine) { block(stone, P, -1, 1, 10.45, 10.63, -1.9, 0.1); block(stone, P, -1.12, 1.12, 11.33, 11.77, -2, 0.24); for (const u of [-0.66, -0.33, 0, 0.33, 0.66]) { block(stone, P, u - 0.1, u + 0.1, 3, 10.33, 0, 0.06); block(stone, P, u - 0.11, u + 0.11, 10.71, 11.08, 0, 0.1) } }
    const cut = s < 0 ? [-SIDE, -47.6, -41.4, -36.4] : [36.4, 41.4, 47.6, SIDE]
    for (let k = 0; k < 3; k++) {
      const P = plane(pol(RF, cut[k], 0), pol(RF, cut[k + 1], 0)), L = 2 * RF * Math.sin(((cut[k + 1] - cut[k]) * D) / 2), f = stone.pos.length
      if (k === 1) {
        wall(stone, P, 0, L, 0, 4.6, [{ u: L / 2, w: 1.5, sill: 0.1, top: 3.2, head: 'flat', fill: door, depth: 0.35, ...(fine ? { frame: { w: 0.5, out: 0.12, part: granite } } : {}) }], fine); if (fine) sash(P, L / 2, 1.5, 0.1, 3.2, 4, 0.35)
        row(stone, P, L, 4.6, 8.8, [L / 2], 1.6, 5.2, 8.1, 3); row(stone, P, L, 8.8, 11.78, [L / 2], 1.6, 9.85, 11.3, 1)
        if (fine) block(roof, P, L / 2 - 1.1, L / 2 + 1.1, 3.95, 4.05, 0, 0.9)
      } else wall(stone, P, 0, L, 0, 11.78, [], fine)
      smooth(stone, f)
    }
    // pilaster that ends the stone wall, and the step back to the tiles
    const e = s < 0 ? -SIDE : SIDE, q = [pol(RS - 0.3, e, 0), pol(RF, e, 0), pol(RF, e, 11.78), pol(RS - 0.3, e, 11.78)]
    s < 0 ? stone.quad(q[0], q[1], q[2], q[3]) : stone.quad(q[1], q[0], q[3], q[2])
    if (fine) { const P = plane(pol(RF, e - s * 1.1, 0), pol(RF, e - s * 1.1 + 0.01, 0)); block(stone, P, -0.5, 0.5, 0, 11.75, -0.3, 0.1); block(stone, P, -0.6, 0.6, 11.23, 11.76, -0.3, 0.22) }
    // the lower round of tiles between portico and wing
    const c2 = s < 0 ? [-LINK, -64.5, -SIDE] : [SIDE, 64.5, LINK]
    for (let k = 0; k < 2; k++) { const P = plane(pol(RS, c2[k], 0), pol(RS, c2[k + 1], 0)), L = 2 * RS * Math.sin(((c2[k + 1] - c2[k]) * D) / 2), f = tile.pos.length; storeys(tile, P, L, [L / 2], 1.3); smooth(tile, f) }
    const [b0, b1] = s < 0 ? [-LINK, -SIDE] : [SIDE, LINK], rr = (q: P2[]): P2[] => q.map(([o, z]) => [RS + o, z])
    arc(pink, b0, b1, seg * 2, rr(CORNICE)); if (fine) arc(pink, b0, b1, seg * 2, rr(STRIP)); arc(granite, b0, b1, seg * 2, [[RS + 0.15, -G - LIFT], [RS + 0.15, -0.4], [RS, 0]])
    // the hall's back in the courts
    const [h0, h1] = s < 0 ? [-153, -100.5] : [100.5, 153]; arc(tile, h0, h1, seg * 4, [[28.8, -G - LIFT], [28.8, 13.4]]); arc(pink, h0, h1, seg * 4, [[28.8, 13.3], [29.4, 13.9], [30, EAVE]])
  }
  // entablature: white band, stone frieze, pink cornice
  const M = fine ? 44 : 24
  arc(stone, -SIDE, SIDE, M, [[RF + 0.12, 11.73], [RF + 0.12, 12.11], [RF, 12.13], [RF, 13]], true)
  arc(stone, -SIDE, SIDE, M, [[RW - 0.1, 11.73], [RF + 0.12, 11.73]])
  arc(pink, -SIDE, SIDE, M, CORNICE.map(([o, z]) => [RF + o, z - 0.3]), true)
  arc(roof, -SIDE, SIDE, M, [[RF + 1, EAVE - 0.3], [29.3, 15.03]])
  for (const [a, s] of [[-SIDE, 1], [SIDE, -1]] as const) { const t = [pol(RF + 1, a, EAVE - 0.3), pol(29.3, a, 15.03), pol(29.3, a, EAVE - 0.3)]; s > 0 ? roof.tri(t[0], t[1], t[2]) : roof.tri(t[1], t[0], t[2]) }

  // ---- forecourt level: floor of the portico, steps along the curve, cheek blocks and side steps
  const A1 = 39.5, B0 = 47.5, B1 = 52, C1 = 59, n1 = fine ? 24 : 16, R0 = 32.5
  for (const [a, b, n] of [[-C1, -B1, 2], [-B1, -B0, 2], [-B0, -A1, 2], [-A1, A1, n1], [A1, B0, 2], [B0, B1, 2], [B1, C1, 2]]) arc(steps, a, b, n, [[R0, 0], [RW - 0.5, 0]]) // same sides as the steps and cheeks
  const flight = (a0: number, a1: number, n: number) => {
    const T = fine ? 18 : 6, h = G / T, prof: P2[] = [[R0 + 7.1, -G]]
    let r = R0 + 7.1
    for (let i = 0; i < T; i++) { const z = -G + (i + 1) * h; prof.push([r, z]); r -= i === (fine ? 4 : 1) ? 7.1 - (T - 2) * (fine ? 0.34 : 1.02) : fine ? 0.34 : 1.02; if (i < T - 1) prof.push([r, z]) }
    arc(steps, a0, a1, n, prof); arc(roof, a0, a1, n, [[R0 + 7.1, -G - LIFT], [R0 + 7.1, -G]])
  }
  flight(-A1, A1, n1)
  for (const s of [-1, 1]) {
    const S = (a: number, b: number): [number, number] => s < 0 ? [-b, -a] : [a, b]
    flight(...S(B0, B1), 2)
    for (const [a, b] of [[A1, B0], [B1, C1]]) {
      const [p, q] = S(a, b), n = 2
      for (const [r, z, ri, re] of [[36.4, 0.07, R0, 28.9], [39.8, -G + 1, 36.4, 36.4]]) {
        arc(granite, p, q, n, [[r, -G - LIFT], [r, z], [ri, z]])
        for (const [e, t] of [[p, -1], [q, 1]] as const) { const f = [pol(re, e, -G - LIFT), pol(r, e, -G - LIFT), pol(r, e, z), pol(re, e, z)]; t < 0 ? granite.quad(f[0], f[1], f[2], f[3]) : granite.quad(f[1], f[0], f[3], f[2]) }
      }
      const m = (p + q) / 2, c = pol(36.9, m, 0), P = plane(c, [c[0] + Math.cos(m * 0.5 * D), c[1] + Math.sin(m * 0.5 * D), 0]) // the boards look half-way to the square
      if (fine) {
        const bw = a === A1 ? 2.05 : 1.45; box(frame, P, -bw, bw, -2.12, 0.3, -0.25, 0.18); block(board, P, 0.14 - bw, bw - 0.14, -1.9, 0.16, 0.1, 0.25)
        const [x, y] = pol(38.6, m, 0); lathe(granite, [x, y], [[0.3, -G + 0.9], [0.3, -G + 1.05], [0.85, -G + 1.35], [0.9, -G + 1.5], [0.7, -G + 1.5], [0, -G + 1.4]], 14, true)
        for (const a of range(p + 0.4, q - 0.4, 6)) bar(frame, pol(33, a, 0), pol(33, a, 0.95), 0.05); for (let i = 0, R = range(p + 0.4, q - 0.4, 4); i < 4; i++) bar(frame, pol(33, R[i], 0.95), pol(33, R[i + 1], 0.95), 0.07)
      }
    }
  }

  // ---- roofs of the round and the dome
  lathe(roof, [0, 0], [...(fine ? [[29.6, EAVE]] as P2[] : []), [fine ? 30.09 : 30.13, EAVE + (fine ? 0.01 : -0.02)], [29.5, 15], [18.15, 19.35]], fine ? 72 : 36, true)
  const shape: P2[] = [[18.3, 19.3], [18.25, 19.6], [17.4, 20.75], [14.3, 23.5], [10.6, 25.85], [7.7, 27.1], [4.9, 28]], dome = curve(shape, 4)
  lathe(metal, [0, 0], fine ? thin(dome, 14) : thin(dome, 7), fine ? 54 : 36, true)
  if (fine) { // rows of metal scales, each hanging over the next
    const len = [0]; dome.forEach((q, i) => { if (i) len.push(len[i - 1] + Math.hypot(q[0] - dome[i - 1][0], q[1] - dome[i - 1][1])) })
    const at = (s: number): P2 => { let i = 1; while (i < len.length - 1 && len[i] < s) i++; const t = (s - len[i - 1]) / (len[i] - len[i - 1]); return [dome[i - 1][0] + (dome[i][0] - dome[i - 1][0]) * t, dome[i - 1][1] + (dome[i][1] - dome[i - 1][1]) * t] }
    const rows = 17, from = 0.35, to = len[len.length - 1] - 0.3, n = 50
    for (let j = 0; j < rows; j++) {
      const s0 = from + ((to - from) * j) / rows, lo = at(s0), hi = at(s0 + ((to - from) / rows) * 0.98), l = Math.hypot(hi[0] - lo[0], hi[1] - lo[1]), o: P2 = [(hi[1] - lo[1]) / l, (lo[0] - hi[0]) / l], k = (360 / n) / 2
      for (let i = 0; i < n; i++) {
        const a = (i + (j % 2) / 2) * (360 / n), P = (q: P2, d: number, da: number): V3 => pol((q[0] + o[0] * d) / Math.cos(da * D), a + da, q[1] + o[1] * d)
        const T0 = P(hi, 0, -k * 0.97), T1 = P(hi, 0, k * 0.97), b0 = P(lo, 0.17, -k * 0.62), b1 = P(lo, 0.17, k * 0.62), g0 = P(lo, -0.06, -k * 0.62), g1 = P(lo, -0.06, k * 0.62)
        metal.quad(b0, b1, T1, T0); metal.quad(g0, g1, b1, b0); metal.tri(g0, b0, T0); metal.tri(g1, T1, b1)
      }
    }
    for (let i = 0; i < 36; i++) { const a = i * 10 + 5; if (Math.abs(((a + 180) % 360) - 180) < 102) bar(roof, pol(29.3, a, 15.1), pol(18.4, a, 19.28), 0.09) } // standing seams
  }
  // ---- lantern and spire
  const Q = fine ? 32 : 16
  lathe(metal, [0, 0], [[5.25, 27.75], [4.98, 28.08], [4.2, 28.35], [2.95, 28.5], [2.8, 28.55], [2.8, 30.85]], Q, true)
  lathe(metal, [0, 0], fine ? [[2.8, 30.8], [3.05, 30.95], [3.1, 31.3], [3.3, 31.4], [3.4, 31.95], [3.2, 32.05], [1.4, 32.35]] : [[2.8, 30.8], [3.25, 31.2], [3.4, 31.95], [1.4, 32.35]], Q, true)
  lathe(metal, [0, 0], fine ? [[1.45, 32.2], [1.5, 32.7], [1.2, 33], [0.8, 33.35], [0.72, 33.8], [0.55, 33.9], [0.5, 34.3], [0.24, 37.1], [0.36, 37.35], [0.36, 37.5], [0.14, 37.6], [0.14, 37.95], [0, 37.99]] : [[1.45, 32.2], [1.5, 32.7], [0.75, 33.5], [0.5, 34.2], [0.22, 37.9], [0, 37.98]], fine ? 12 : 8, true)
  ringOf(metal, 38.85, 0.58, 0.13, fine ? 28 : 12, fine ? 6 : 4)
  if (fine) {
    for (let i = 0; i < 24; i++) { const a = (i * 360) / 24, P = plane(pol(2.8, a, 0), pol(2.8, a + 0.01, 0)); block(metal, P, -0.13, 0.13, 28.5, 30.9, -0.1, 0.2, false) }
    for (let i = 0; i < 24; i++) { const a = (i * 360) / 24; bar(metal, pol(4.6, a, 28), pol(4.6, a, 29.25), 0.07); bar(metal, pol(4.6, a, 29.25), pol(4.6, a + 360 / 24, 29.25), 0.08); bar(metal, pol(4.6, a, 28.75), pol(4.6, a + 360 / 24, 28.75), 0.05) }
    for (const s of [-1, 1]) for (const d of [-0.62, 0.62]) { const a = s * 47 + d * 2.2, q = pol(27.4, a, 0); lathe(roof, [q[0], q[1]], [[0.24, 15.6], [0.24, 16]], 8, true); horn(roof, a, 26.3, 28.2, 16.55, 0.55) }
    for (const a of [-52, -30, -16, 17, 31, 52]) { const P = plane(pol(27.5, a, 0), pol(27.5, a + 0.01, 0)); box(roof, P, -0.35, 0.35, 15.4, 16.5, -0.35, 0.35); box(roof, P, -0.5, 0.5, 16.5, 16.62, -0.5, 0.5) }
  }

  // ---- neon: three tubes along the cornice and the word ЦИРК
  for (const z of fine ? [14.98, 15.24, 15.5] : [15.25]) arc(neon, -50, 50, fine ? 30 : 20, fine ? [[30.2, z - 0.05], [30.3, z - 0.05], [30.3, z + 0.05], [30.2, z + 0.05], [30.2, z - 0.05]] : [[30.3, 15], [30.3, 15.5]])
  if (fine) for (const z of [14.98, 15.24, 15.5]) for (const a of [-50, 50]) { const q = [pol(30.2, a, z - 0.05), pol(30.3, a, z - 0.05), pol(30.3, a, z + 0.05), pol(30.2, a, z + 0.05)]; a < 0 ? neon.quad(q[0], q[1], q[2], q[3]) : neon.quad(q[1], q[0], q[3], q[2]) }
  if (fine) {
    for (const a of range(-50, 50, 24)) bar(roof, pol(30.12, a, 14.7), pol(30.12, a, 15.56), 0.08)
    for (let i = 0, R = range(-54.5, 54.5, 28); i < 28; i++) { bar(roof, pol(30.95, R[i], 14.6), pol(30.95, R[i], 15.6), 0.05); bar(roof, pol(30.95, R[i], 15.6), pol(30.95, R[i + 1], 15.6), 0.05) }
  }
  ;[['Ц', -10.6], ['И', -3.6], ['Р', 3.5], ['К', 10.2]].forEach(([c, a]) => {
    const P = plane(pol(29.6, a as number, 0), pol(29.6, (a as number) + 0.01, 0))
    if (!fine) return letter(neon, c as string, P, 15.55, 1.75, 0.42, 0, 0.12)
    letter(stone, c as string, P, 15.55, 1.75, 0.5, -0.3, 0); letter(neon, c as string, P, 15.55, 1.75, 0.22, 0, 0.09)
    for (const u of [-0.7, 0.7]) bar(roof, on(P, u, 14.85, -0.15), on(P, u, 15.75, -0.15), 0.12)
  })

  // ---- the wings: street sides
  const street = E.length - 1, FOOT = push(OUTER, 0.15)
  OUTER.forEach((a, i) => {
    if (i + 1 === OUTER.length) return
    const b = OUTER[i + 1], P = plane([...a, 0], [...b, 0]), L = Math.hypot(b[0] - a[0], b[1] - a[1]), k = i <= street ? i : OUTER.length - 2 - i, west = i > street
    const us = k === 0 ? [1.4, 4] : k === 1 ? [0.46 * L] : k === 2 ? range(L / 2 - 6.7, L / 2 + 6.7, 4) : k === 3 ? range(2.2, L - 2.2, 18) : range(2.6, L - 2.6, 4), U = west ? us.map((u) => L - u).reverse() : us
    // where the map's ground stands over the lower windows (east and north), they are plain panels
    const deep = (u: number) => (k === 3 && !west && u > 8) || k === 4 || (k === 0 && !west), near = U.filter((u) => !deep(u)), far = U.filter(deep)
    if (far.length && fine) {
      const m = near.length ? 7.6 : 0
      if (m) row(tile, P, m, 0, 4.6, near, 1.45, 0.95, 3.6, 2)
      flush(tile, P, m, L, 0, 4.6, far, 1.45, 0.95, 3.6); row(tile, P, L, 4.6, 9.2, U, 1.45, 5.5, 8.2, 3); row(tile, P, L, 9.2, 13.4, U, 1.45, 10, 11.5, 1)
    } else storeys(tile, P, L, U)
    if (fine) {
      const A = FOOT[i], B = FOOT[i + 1], Q = plane([...A, 0], [...B, 0]), du = (a[0] - A[0]) * Q.u[0] + (a[1] - A[1]) * Q.u[1]
      const W = Math.hypot(B[0] - A[0], B[1] - A[1]), V = U.map((u) => u + du)
      if (!west && (k === 1 || k === 2)) flush(granite, Q, 0, W, -G - LIFT, -0.4, V, 1.35, -2.35, -0.95)
      else wall(granite, Q, 0, W, -G - LIFT, -0.4, k === 1 || k === 2 ? V.map((u) => ({ u, w: 1.35, sill: -2.35, top: -0.95, head: 'flat' as const, fill: glass, depth: 0.28 })) : [], true)
      if (k >= 2) for (let j = 0; j + 1 < U.length; j++) block(tile, P, U[j] + 0.98, U[j + 1] - 0.98, -0.33, 12.28, 0, 0.12)
      if (k === 3) for (const u of U) glass.quad(on(P, u - 0.6, 12.95, 0.07), on(P, u + 0.6, 12.95, 0.07), on(P, u + 0.6, 13.28, 0.07), on(P, u - 0.6, 13.28, 0.07))  // the low attic lights under the cornice, [D]
    }
  })
  if (!fine) run(granite, OUTER, [[0.15, -G - LIFT], [0.15, -0.4]])
  run(granite, OUTER, [[0.15, -0.4], [0, 0]]); run(pink, OUTER, CORNICE); if (fine) run(pink, OUTER, STRIP)
  run(tile, COURT, [[0, -G - LIFT], [0, 13.4]]); run(tile, COURT.map(flip).reverse(), [[0, -G - LIFT], [0, 13.4]])
  for (const c of [COURT, COURT.map(flip).reverse()]) run(pink, c, [[0, 13.3], [0.6, 13.9], [0.95, EAVE]])
  if (fine) for (const s of [-1, 1]) for (const [x, y] of push(E, 0.22).slice(1, 4)) { const g = (z: number): V3 => [s * x, y, z]; bar(roof, g(-G - LIFT + 0.1), g(12.1), 0.2) }

  // ---- the wings' roofs: a hipped block at each end, the link to the hall, the narrow rear wings and a flat middle
  const O = push(OUTER, 1), C = push(COURT, 0.95)
  for (const s of [-1, 1]) {
    const F = (...q: V3[]) => poly(roof, s > 0 ? q : q.map(([x, y, z]) => [-x, y, z] as V3).reverse()), v = (q: P2, z = EAVE): V3 => [q[0], q[1], z]
    const a0 = O[2], a1 = O[3], e: P2 = [0.7071, 0.7071], f: P2 = [-0.7071, 0.7071], m = (q: P2, d: P2, l: number): P2 => [q[0] + d[0] * l, q[1] + d[1] * l]
    const a2 = m(a1, f, 19.5), a3 = m(a0, f, 19.5), b0 = O[1], r0 = m(m(a0, f, 9.65), e, 9.7), r1 = m(m(a1, f, 9.65), e, -9.7), H = 19.1
    F(v(a0), v(a1), v(r1, H), v(r0, H)); F(v(a1), v(a2), v(r1, H)); F(v(a2), v(a3), v(r0, H), v(r1, H)); F(v(r0, H), v(a3), v(b0), v(a0))
    F([22, -7.8, EAVE], [39, -7.8, EAVE], [39, -0.45, 18.85], [17, -0.45, 18.85]); F([39, 6.85, EAVE], [22, 6.85, EAVE], [17, -0.45, 18.85], [39, -0.45, 18.85])
    // rear wing: outer slope, court slope, and the slope round the corner to the hall
    const h = 16.3, n1 = O[4], M1: P2 = [8.3, 46.9], A: P2 = [19.8, 35.4], B: P2 = [5.5, 21.1], S: P2 = [45.7, 9.5]
    F(v(m(n1, [0.7071, -0.7071], 54)), v(n1), v(M1, h), v(S, h)); F(v(C[1]), v(m(C[2], [0.7071, -0.7071], 6)), v(S, h), v(A, h)); F(v(m(C[0], e, -9)), v(C[1]), v(A, h), v(B, h))
    F([0, 21.1, h], v(B, h), v(A, h), v(M1, h), [0, 46.9, h]); F(v(n1), [0, n1[1], EAVE], [0, 46.9, h], v(M1, h))
  }
  // closed underneath
  const zb = -G - LIFT, ring = (a0: number, a1: number, r1: number, n: number) => arc(stone, a0, a1, n, [[28.7, zb], [r1, zb]])
  lathe(stone, [0, 0], [[0, zb], [28.8, zb]], 24); ring(-A1, A1, R0 + 7.1, n1); for (const [a, b, q] of [[A1, B0, 39.8], [B0, B1, R0 + 7.1], [B1, C1, 39.8]]) { ring(a, b, q, 2); ring(-b, -a, q, 2) }; ring(-LINK, -C1, RS + 0.15, 3); ring(C1, LINK, RS + 0.15, 3)
  const under: P2[][] = [[[28.1, -6.9], [33.7, -6.9], [32.9, 5.9], [28.1, 5.9]], [[33.7, -6.9], [38.6, -13.4], [56.1, 4.1], [47.35, 12.85], [38.7, 11.7], [32.9, 5.9]], [[47.35, 12.85], [9.7, 50.5], [19.8, 30.6], [38.7, 11.7]], [[9.7, 50.5], [0, 50.5], [0, 25], [13.6, 24.4], [19.8, 30.6]]]
  for (const q of under) { poly(stone, [...q].reverse().map(([x, y]) => [x, y, zb] as V3)); poly(stone, q.map(([x, y]) => [-x, y, zb] as V3)) }

  const lit: MaterialSpec['floodlight'] = (p) => { const z = p[2] - G - LIFT, r = Math.hypot(p[0], p[1]), a = Math.abs(Math.atan2(p[0], -p[1])) / D; return a < 37 && r > 27 && r < 30.45 && z > 0 && z < 11.5 ? (r < 28.2 ? 0.55 : 0.4) * (0.45 + (0.55 * z) / 11.5) : 0 }
  const F = (name: string, c: number, r = 0.9): MaterialSpec => finish(name, c, r)
  const mats: [Part, MaterialSpec][] = [
    [stone, { ...F('circus-stone', 0xdedbd1), floodlight: lit }], [tile, { ...F('circus-tile', 0xe2dbc9), floodlight: lit }], [granite, F('circus-granite', 0xa8938a)], [metal, F('circus-dome', 0xbabfc2, 0.5)],
    [glass, { name: 'glass', color: 0x56616a, roughness: 0.3 }], [door, { name: 'entrance', color: 0x4a362c, roughness: 0.7 }], [neon, F('neon-circus', 0xe6ecea, 0.6)],
  ]
  if (fine) mats.push([pink, F('circus-cornice', 0xb7a59f)], [steps, F('circus-steps', 0xaf9087)], [roof, F('circus-roof', 0xa9acab, 0.7)], [frame, F('circus-frame', 0x4b342c, 0.8)], [board, F('circus-board', 0x626b78, 0.7)])
  const out = mats.map(([part, material]) => ({ part, material }))
  raise(out.map((q) => q.part), G + LIFT)
  return out
}
const shift = (P: Plane, d: number): Plane => ({ ...P, o: [P.o[0] + P.n[0] * d, P.o[1] + P.n[1] * d, 0] })

/** A block with its back closed too. */
function box(p: Part, P: Plane, u0: number, u1: number, z0: number, z1: number, d0: number, d1: number) {
  block(p, P, u0, u1, z0, z1, d0, d1); p.quad(on(P, u1, z0, d0), on(P, u0, z0, d0), on(P, u0, z1, d0), on(P, u1, z1, d0))
}
/** The ring on the spire: upright, facing the square. */
function ringOf(p: Part, z: number, R: number, t: number, n: number, m: number) {
  const P = (i: number, j: number): [V3, V3] => { const a = (i * 2 * Math.PI) / n, b = (j * 2 * Math.PI) / m, c = Math.cos(b), s = Math.sin(b); return [[(R + t * c) * Math.cos(a), t * s, z + (R + t * c) * Math.sin(a)], [c * Math.cos(a), s, c * Math.sin(a)]] }
  for (let i = 0; i < n; i++) for (let j = 0; j < m; j++) { const [a, b, c, d] = [P(i, j), P(i + 1, j), P(i + 1, j + 1), P(i, j + 1)]; p.tri(a[0], b[0], c[0], undefined, undefined, undefined, [a[1], b[1], c[1]]); p.tri(a[0], c[0], d[0], undefined, undefined, undefined, [a[1], c[1], d[1]]) }
}
/** One of the paired ducts on the roof, lying along the radius. */
function horn(p: Part, a: number, r0: number, r1: number, z: number, r: number) {
  const n = 10, P = (q: number, i: number, k = 1): V3 => { const t = (i * 2 * Math.PI) / n, c = pol(q, a, z + r * k * Math.sin(t)); return [c[0] + Math.cos(a * D) * r * k * Math.cos(t), c[1] + Math.sin(a * D) * r * k * Math.cos(t), c[2]] }
  for (let i = 0; i < n; i++) { p.quad(P(r1, i), P(r1, i + 1), P(r0, i + 1), P(r0, i)); p.tri(P(r1 - 0.25, 0, 0), P(r1 - 0.25, i, 0.8), P(r1 - 0.25, i + 1, 0.8)); p.quad(P(r1, i, 0.8), P(r1, i), P(r1, i + 1), P(r1, i + 1, 0.8)); p.quad(P(r1 - 0.25, i, 0.8), P(r1, i, 0.8), P(r1, i + 1, 0.8), P(r1 - 0.25, i + 1, 0.8)); p.tri(P(r0, 0, 0), P(r0, i + 1), P(r0, i)) }
}

const GLYPH: Record<string, { w: number; p: Pt[][] }> = {
  Ц: { w: 1.2, p: [[[0.14, 1], [0.14, 0.13], [0.92, 0.13]], [[0.92, 1], [0.92, 0.13], [1.14, 0.13], [1.14, -0.1]]] },
  И: { w: 1.1, p: [[[0.14, 1], [0.14, 0]], [[0.96, 1], [0.96, 0]], [[0.14, 0.12], [0.96, 0.88]]] },
  Р: { w: 1, p: [[[0.14, 0], [0.14, 0.87], [0.62, 0.87], [0.82, 0.78], [0.86, 0.64], [0.82, 0.5], [0.62, 0.4], [0.14, 0.4]]] },
  К: { w: 1.1, p: [[[0.14, 1], [0.14, 0]], [[0.96, 1], [0.2, 0.47]], [[0.42, 0.62], [1, 0]]] },
  В: { w: 0.8, p: [[[0.12, 0.08], [0.12, 0.92], [0.5, 0.92], [0.64, 0.72], [0.5, 0.52], [0.12, 0.52]], [[0.5, 0.52], [0.7, 0.3], [0.5, 0.08], [0.12, 0.08]]] },
  Х: { w: 0.9, p: [[[0.1, 0], [0.76, 1]], [[0.1, 1], [0.76, 0]]] },
  І: { w: 0.35, p: [[[0.14, 0], [0.14, 1]]] },
  Д: { w: 1, p: [[[0.04, -0.12], [0.04, 0.1], [0.9, 0.1], [0.9, -0.12]], [[0.2, 0.1], [0.3, 0.92], [0.74, 0.92], [0.74, 0.1]]] },
}
function letter(p: Part, c: string, P: Plane, z: number, h: number, width: number, d0: number, depth: number) {
  const g = GLYPH[c]; strokes(p, g.p, { width: width / h, depth: depth - d0, back: true, lines: [], place: (u, v, w) => on(P, (u - g.w / 2) * h, z + v * h, d0 + w) })
}
function word(p: Part, text: string, P: Plane, u: number, z: number, h: number, width: number) {
  let x = 0
  const paths = [...text].flatMap((c) => { const g = GLYPH[c], x0 = x; x += g.w * 0.95; return g.p.map((l) => l.map(([a, b]): Pt => [x0 + a, b])) })
  strokes(p, paths, { width: width / h, depth: 0.05, back: true, place: (a, b, w) => on(P, u + a * h, z + b * h, -0.06 + w) })
}

if (import.meta.main) for (const fine of [false, true]) save('kyiv-circus', 'National Circus of Ukraine', model(fine), fine)
