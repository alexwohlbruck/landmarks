/**
 * Harden Thomas Martin House, 204 North Mendenhall Street, Greensboro, North Carolina: a white
 * frame house of 1909 by G. Will Armfield with a bowed two-storey Ionic portico, a porch on
 * three sides and a porte-cochere. Original procedural geometry, CC0-1.0.
 *
 *   bun generators/gso-martin-house.ts
 *
 * Writes the low and the detail model. Frame: bearing 92.8, x along the front to the south, y
 * into the house (east) from the main front wall, metres; z is read above the porch floor and
 * the model's y = 0 is z = BASE, the lowest ground at the back.
 *
 * PLAN: the OSM outline (way/677335513) mixes porch and house and is up to 1.5 m off, so roof edges, hips,
 *   gables and dormers come from NC OneMap orthophotos (latest, 2016-19), which agree to 0.5 m.
 * HEIGHTS: none are published and there is no lidar. Two photos were solved together on that plan
 *   (24 points, mostly within 3 px): porch eaves 3.15, portico columns 6.09, main eaves 6.7,
 *   side gable 9.2, front gable 10.9, good to about 0.2 m. The front windows measured in the
 *   two photos separately agree within 0.1 m in plan and 0.25 m in height.
 * FACTS (National Register nomination, 1985, GF0175.pdf): two and a half storeys under a hip roof;
 *   Mount Airy granite foundation; gabled projections at the sides and the back; two one-storey
 *   hip-roofed rear wings; three chimneys with corbelled stacks; triple windows either side of
 *   a door with sidelights and transom; a semicircular bay on the south; four fluted Ionic
 *   columns with terra cotta capitals; Tuscan porch columns and turned balusters.
 * UNSEEN: the south side, drawn after the north one with the bay the nomination describes, and
 *   the back. Trees hide the rear wings in every aerial: their plan follows gutters seen between
 *   branches and the outline, their height and all windows at the back are estimates.
 * ESTIMATED: the chimneys' depths and the two hidden ones' heights, the slope of the rear roofs.
 * LEFT OUT: clapboard lines, window curtains, fans, downpipes, wires, planting, and the
 *   street wall with its small house plaque and steps, which stand apart from the house.
 * NIGHT: the windows and two porch lanterns glow; no photo shows the house after dark.
 * METAL: none.
 *
 * PHOTOS (evidence), commons.wikimedia.org/wiki/File:
 *   Harden_Thomas_Martin_House.jpg, Upstateherd, CC BY-SA 4.0 (10 March 2015): north-west corner;
 *   Harden_Thomas_Martin_House_(Greensboro,_North_Carolina)_1.jpg, Rhpotter, CC BY-SA 3.0
 *   (September 2012): the front. Aerials: NC OneMap, free and unrestricted use.
 */
import { Kit, Wall, type XY } from './dur-hill-building'
import { pitched, poly } from './gso-hillside'
import type { V3 } from './mesh'
import { finish } from './palette'

const BASE = -2.1
/** The anchor, the OSM outline's centroid, in the frame above. */
const ANCHOR: XY = [0.15, 10.05]
const EAVE = 6.7, PORCH = 3.15, UP: V3 = [0, 0, 1], DOWN: V3 = [0, 0, -1]
/** The portico: its centre, and the radii of cornice, frieze and columns. */
const CY = -2.6, RC = 2.92, RF = 2.2, RK = 1.95
const box = (x0: number, x1: number, y0: number, y1: number): XY[] => [[x0, y0], [x1, y0], [x1, y1], [x0, y1]]

function build(D: boolean) {
  const base = {
    siding: finish('white-clapboard', 0xeeede7), trim: finish('white-trim', 0xf7f5ee), slate: finish('grey-slate', 0x8b8e90),
    stone: finish('mount-airy-granite', 0xb9b3a7), window: { name: 'window', color: 0x59666c, roughness: 0.35 }, brick: finish('red-brick', 0xb0705f),
  }
  const k = new Kit(D ? { ...base, shingle: finish('grey-shingle', 0xa3a7a9), sash: finish('dark-sash', 0x4f5a56), door: finish('dark-door', 0x5c4f48), floor: finish('porch-floor', 0xa7aaa8), iron: finish('iron', 0x4d5052), lantern: finish('neon-lantern', 0xe8e0c8) } : base, 'siding', D)
  if (!D) Object.assign(k.parts, { shingle: k.parts.slate, sash: k.parts.window, door: k.parts.window, floor: k.parts.stone, iron: k.parts.slate })
  const P = k.parts, W = (a: XY, b: XY) => k.wall(a, b), at = (r: XY[], z: number) => r.map(([x, y]): V3 => [x, y, z])
  const slab = (r: XY[], z0: number, z1: number, m: string, top = m) => { P[m].loft([at(r, z0), at(r, z1)]); P[top].cap(at(r, z1), true); P[m].cap(at(r, z0), false) }
  /** The outline of the portico at radius r: straight from the wall, then a half circle. */
  const dee = (r: number, n = D ? 20 : 12, back = 0.2): XY[] => [[-r, back], ...Array.from({ length: n + 1 }, (_, i): XY => { const t = Math.PI + (Math.PI * i) / n; return [r * Math.cos(t), CY + r * Math.sin(t)] }), [r, back]]
  const round = (x: number, y: number, r: number, n: number, flute = 1): XY[] => Array.from({ length: n }, (_, i): XY => { const t = (2 * Math.PI * (i + 0.5)) / n, q = i % 2 ? r * flute : r; return [x + q * Math.cos(t), y + q * Math.sin(t)] })
  /** Window or door openings in a white casing. */
  const win = (w: Wall, a: number, b: number, z0: number, z1: number, rail = true, m = 'window') => {
    const f = 0.13
    if (!D) { w.rect('trim', a - f, b + f, z0 - f, z1 + f, 0.02); w.rect(m, a, b, z0, z1, 0.05); return }
    w.block('trim', a - f, b + f, z0 - 0.1, z1 + 0.16, 0, 0.05, true); w.rect('sash', a, b, z0, z1, 0.06)
    const g = 0.05, h = (z0 + z1) / 2
    if (rail) { w.rect(m, a + g, b - g, z0 + g, h - 0.03, 0.075); w.rect(m, a + g, b - g, h + 0.03, z1 - g, 0.075) } else w.rect(m, a + g, b - g, z0 + g, z1 - g, 0.075)
  }
  /**
   * A gabled roof running out along `w` to s1, eaves at depths d, with a closed pediment.
   * The inner end s0 dies into the main roof.
   */
  const gable = (w: Wall, s0: number, s1: number, d: [number, number], z: number, ridge: number, t: number, wallAt: number) => {
    const m = (d[0] + d[1]) / 2, [lo, hi] = [Math.min(...d), Math.max(...d)]
    pitched(k, w, { s: [s0, s1], d: [hi, lo], z: [z, z], ridge: [m, ridge], open: [true, false], t }, 'slate', 'trim', 'trim')
    const q = (s: number, dd: number, zz: number) => w.p(s, zz, dd), out: V3 = [w.u[0], w.u[1], 0], e = s1 - Math.min(0.3, (s1 - wallAt) * 0.6)
    poly(P.shingle, [q(e, lo, z - t), q(e, hi, z - t), q(e, m, ridge - t)], out)
    poly(P.trim, [q(s1, lo, z - t), q(s1, hi, z - t), q(s1, hi - 0.25, z), q(s1, lo + 0.25, z)], out)
    poly(P.slate, [q(s1, lo + 0.25, z), q(s1, hi - 0.25, z), q(e, hi - 0.25, z + 0.05), q(e, lo + 0.25, z + 0.05)], UP)
    poly(P.trim, [q(wallAt, lo, z - t), q(wallAt, hi, z - t), q(s1, hi, z - t), q(s1, lo, z - t)], DOWN)
    if (D) { const c = w.p(s1 - 0.1, 0, m); slab(box(c[0] - 0.06, c[0] + 0.06, c[1] - 0.06, c[1] + 0.06), ridge - 0.05, ridge + 0.25, 'iron') }
  }

  // ---- Main block: clapboard walls, wide eaves, a hip roof cut off by a flat deck.
  const main = box(-7.3, 7.3, 0, 11.8), [front, south, rear, north] = k.ring(main)
  for (const w of [front, south, rear, north]) {
    w.rect('siding', 0, w.L, -0.3, 6.45); w.rect('stone', 0, w.L, BASE, -0.3); w.rect('trim', 0, w.L, 6.1, 6.45, 0.03)
    if (D) for (const [a, b] of [[0, 0.2], [w.L - 0.2, w.L]]) w.rect('trim', a, b, -0.3, 6.1, 0.03)
  }
  {
    const o = box(-8, 8, -0.95, 12.65), i = box(-2.45, 2.45, 4.55, 7.25), O = at(o, EAVE), I = at(i, 10.82)
    P.trim.loft([at(o, 6.45), O]); P.trim.cap(at(o, 6.45), false)
    for (let n = 0; n < 4; n++) { const m = (n + 1) % 4; poly(P.slate, [O[n], O[m], I[m], I[n]], UP) }
    P.trim.cap(I, true)
    if (D) for (const w of k.ring(o)) w.block('trim', 0, w.L, 6.6, 6.72, 0, 0.09, true)
  }
  // Gabled projections: north and south beside the porch, and the back.
  const outN = W([0, 0], [-1, 0]), outS = W([0, 0], [1, 0]), outE = W([0, 0], [0, 1])
  const wing = (r: XY[], z1: number) => { for (const w of k.ring(r)) { w.rect('siding', 0, w.L, -0.3, z1); w.rect('stone', 0, w.L, BASE, -0.3); if (D) for (const [a, b] of [[0, 0.18], [w.L - 0.18, w.L]]) w.rect('trim', a, b, -0.3, z1, 0.03) } return k.ring(r) }
  const nw = wing(box(-8.35, -7, 7.15, 12), 6.5), sw = wing(box(7, 8.5, 6.05, 10.7), 6.5), ew = wing(box(-2.8, 2.8, 11.5, 14.3), 6.5)
  gable(outN, 4.6, 9.2, [6.25, 12.65], EAVE, 9.07, 0.25, 8.35); gable(outS, 4.6, 9.4, [-5.15, -11.55], EAVE, 9.13, 0.25, 8.5); gable(outE, 9, 15.2, [-3.5, 3.5], EAVE, 9.36, 0.25, 14.3)
  // Small dormers under pediments: two in front, one on each side.
  const dormer = (w: Wall, s: number, c: number) => {
    // `w` runs outward, s is the dormer's front and c its centre across.
    const h = 0.74, z = 8.45, f = W([w.p(s, 0, c + h)[0], w.p(s, 0, c + h)[1]], [w.p(s, 0, c - h)[0], w.p(s, 0, c - h)[1]])
    f.rect('trim', 0, f.L, 7.2, z - 0.2)
    f.cross('shingle', 0, 7.2, z - 0.2, -1.5, 0, false); f.cross('shingle', f.L, 7.2, z - 0.2, -1.5, 0, true)
    if (D) { f.rect('sash', f.L / 2 - 0.5, f.L / 2 + 0.5, 7.36, 8.24, 0.02); f.rect('window', f.L / 2 - 0.43, f.L / 2 + 0.43, 7.42, 7.78, 0.035); f.rect('window', f.L / 2 - 0.43, f.L / 2 + 0.43, 7.83, 8.18, 0.035) } else f.rect('window', f.L / 2 - 0.45, f.L / 2 + 0.45, 7.4, 8.2, 0.03)
    gable(w, s - 2.75, s + 0.35, [c - 1.15, c + 1.15], z, 9.4, 0.2, s)
  }
  const outW = W([0, 0], [0, -1])
  // Across `outW` depth runs to minus x.
  dormer(outW, 0.1, 4.4); dormer(outW, 0.1, -4.4); dormer(outN, 7.15, 3.6); dormer(outS, 7.15, -3.6)

  // ---- Large gable over the portico, with a fanlight window.
  {
    const y = -0.25, h = 2.25, e = 3, z = 8.85, top = 10.88, f = W([-h, y], [h, y])
    pitched(k, outW, { s: [-4.55, 0.85], d: [e, -e], z: [z, z], ridge: [0, top], open: [true, false], t: 0.24 }, 'slate', 'trim', 'trim')
    poly(P.siding, [f.p(0, 6.7), f.p(2 * h, 6.7), f.p(2 * h, z + 0.25), f.p(h, top - 0.22), f.p(0, z + 0.25)], [0, -1, 0])
    f.cross('shingle', 0, 6.7, z + 0.2, -3.4, 0, false); f.cross('shingle', 2 * h, 6.7, z + 0.2, -3.4, 0, true)
    // Ends of the eaves turn the corner.
    for (const s of [-1, 1]) k.box(box(Math.min(s * 1.75, s * 2.98), Math.max(s * 1.75, s * 2.98), -0.83, y + 0.02), z - 0.24, z + 0.02, 'trim', 'slate', true)
    if (D) { for (const [a, b] of [[0, 0.18], [2 * h - 0.18, 2 * h]]) f.rect('trim', a, b, 6.7, z - 0.2, 0.03); slab(box(-0.06, 0.06, -0.8, -0.68), top - 0.05, top + 0.25, 'iron') }
    const n = D ? 14 : 8, c = 8.75, fan = (r: number, m: string, d: number) => poly(P[m], [f.p(h - r, 7.7, d), f.p(h + r, 7.7, d), ...Array.from({ length: n + 1 }, (_, i) => f.p(h + r * Math.cos((Math.PI * i) / n), c + r * Math.sin((Math.PI * i) / n), d))], [0, -1, 0])
    fan(1.05, 'trim', 0.03); fan(0.88, 'window', 0.05)
    if (D) { f.rect('trim', h - 0.88, h + 0.88, c - 0.06, c + 0.03, 0.07); for (const s of [-0.38, 0.38]) f.rect('trim', h + s - 0.04, h + s + 0.04, 7.7, c - 0.06, 0.07) }
  }

  // ---- Bowed portico on four giant columns.
  P.trim.loft([at(dee(RF), 6.09), at(dee(RF), 6.68)]); P.trim.cap(at(dee(RF), 6.09), false)
  P.trim.loft([at(dee(RF), 6.68), at(dee(RC - 0.06), 6.7), at(dee(RC), 6.84), at(dee(RC), 6.98)]); P.trim.cap(at(dee(RC), 6.98), true)
  if (D) P.trim.loft([at(dee(RF), 6.36), at(dee(RF + 0.05), 6.38), at(dee(RF + 0.05), 6.43), at(dee(RF), 6.45)])
  for (const a of [-1.27, -0.6, 0.6, 1.27]) {
    // Angles from straight ahead: two close pairs with the way in between.
    const x = RK * Math.sin(a), y = CY - RK * Math.cos(a), n = D ? 24 : 8, fl = D ? 0.91 : 1, [ox, oy] = [Math.sin(a), -Math.cos(a)]
    if (D) { P.trim.loft([at(round(x, y, 0.46, 12), 0), at(round(x, y, 0.46, 12), 0.12), at(round(x, y, 0.4, 12), 0.26)]); P.trim.cap(at(round(x, y, 0.4, 12), 0.26), true) }
    P.trim.loft([at(round(x, y, 0.38, n, fl), D ? 0.24 : 0), at(round(x, y, 0.37, n, fl), 2.2), at(round(x, y, 0.31, n, fl), 5.72)])
    const sq = (t: number, o: number): XY => [x - oy * t + ox * o, y + ox * t + oy * o], ring = (t: number, o: number): XY[] => [sq(-t, o), sq(t, o), sq(t, -o), sq(-t, -o)]
    const cc = (r: XY[]) => ((r[1][0] - r[0][0]) * (r[2][1] - r[1][1]) - (r[1][1] - r[0][1]) * (r[2][0] - r[1][0]) > 0 ? r : [...r].reverse())
    if (!D) { slab(cc(ring(0.44, 0.33)), 5.72, 6.09, 'trim'); continue }
    P.trim.loft([at(round(x, y, 0.33, 12), 5.66), at(round(x, y, 0.42, 12), 5.86)]); slab(cc(ring(0.34, 0.33)), 5.84, 5.98, 'trim'); slab(cc(ring(0.4, 0.36)), 5.98, 6.09, 'trim')
    // Volutes: rolls lying along the capital's two sides.
    for (const e of [-1, 1]) {
      const r = 0.18, z = 5.82, face = (o: number) => Array.from({ length: 10 }, (_, i): V3 => { const t = (2 * Math.PI * i) / 10, q = sq(e * 0.39 + r * Math.cos(t), o); return [q[0], q[1], z + r * Math.sin(t)] }), f = face(0.36), b = face(-0.36)
      poly(P.trim, f, [ox, oy, 0]); poly(P.trim, b, [-ox, -oy, 0])
      for (let i = 0; i < 10; i++) { const j = (i + 1) % 10, t = (2 * Math.PI * (i + 0.5)) / 10; poly(P.trim, [f[i], f[j], b[j], b[i]], [-oy * Math.cos(t), ox * Math.cos(t), Math.sin(t)]) }
      const eye = Array.from({ length: 6 }, (_, i): V3 => { const t = (Math.PI * i) / 3, q = sq(e * 0.39 + 0.07 * Math.cos(t), 0.37); return [q[0], q[1], z + 0.07 * Math.sin(t)] }); poly(P.shingle, eye, [ox, oy, 0])
    }
  }

  // ---- Balusters and rails along a line of points.
  const rail = (pts: XY[], z: number, h = 0.72) => {
    for (let i = 0; i < pts.length - 1; i++) {
      const w = W(pts[i], pts[i + 1])
      for (const [a, b] of [[z + h - 0.08, z + h], [z + 0.08, z + 0.15]]) { w.rect('trim', 0, w.L, a, b, 0.05); w.behind('trim', 0, w.L, a, b, -0.05); w.level('trim', 0, w.L, b, -0.05, 0.05) }
      if (!D) continue
      const n = Math.max(1, Math.round(w.L / 0.3))
      for (let j = 0; j < n; j++) {
        const [x, y] = w.p(((j + 0.5) * w.L) / n, 0), q = (r: number): XY[] => [[x - r, y], [x, y - r], [x + r, y], [x, y + r]]
        P.trim.loft([at(q(0.035), z + 0.15), at(q(0.065), z + 0.32), at(q(0.03), z + h - 0.08)])
      }
    }
  }

  // ---- Bowed balcony behind the columns.
  {
    const r = 1.55, n = D ? 14 : 8
    P.trim.loft([at(dee(r - 0.2, n), 2.57), at(dee(r - 0.2, n), 3), at(dee(r, n), 3.05), at(dee(r, n), 3.27)]); k.parts.floor.cap(at(dee(r, n), 3.27), true); P.trim.cap(at(dee(r - 0.2, n), 2.57), false)
    rail(dee(r - 0.08, D ? 14 : 8, 0), 3.27, 0.72)
    for (const s of [-1, 1]) k.box(box(s * 1.5 - 0.12, s * 1.5 + 0.12, -2.25, -2.01), 3.27, 4.1, 'trim')
  }

  // ---- Porch round three sides, on a granite foundation.
  {
    const floor: XY[] = [[-9.8, -3.05], [9.8, -3.05], [9.8, 6.05], [7, 6.05], [7, 7.15], [-9.8, 7.15]], inner = k.inset(floor, 0.12)
    for (const [r, i] of [[floor, inner], [dee(2.5), dee(2.4)]] as [XY[], XY[]][]) { P.stone.loft([at(i, BASE), at(i, -0.22)]); P.trim.loft([at(i, -0.22), at(r, -0.2), at(r, 0)]); k.lid(r, 0, 'floor') }
    // Roof, rising to the wall, over a flat ceiling.
    const w0 = 4.3, X = 10, Y = -3.1, N = 7.4, S = 6.1, q = (x: number, y: number, z: number): V3 => [x, y, z]
    // The front slope stops on each side of the balcony, which lies open to its floor.
    for (const e of [-1, 1]) {
      poly(P.slate, [q(e * X, Y, PORCH), q(e * 1.55, Y, PORCH), q(e * 1.55, 0, w0), q(e * 7.3, 0, w0)], UP)
      poly(P.siding, [q(e * 1.55, Y, PORCH), q(e * 1.55, 0, PORCH), q(e * 1.55, 0, w0)], [-e, 0, 0])
    }
    poly(P.slate, [q(-X, Y, PORCH), q(-7.3, 0, w0), q(-7.3, N, w0), q(-X, N, PORCH)], UP); poly(P.slate, [q(X, Y, PORCH), q(7.3, 0, w0), q(7.3, S, w0), q(X, S, PORCH)], UP)
    const eave: XY[] = [[-X, N], [-X, Y], [X, Y], [X, S]]
    for (let i = 0; i < 3; i++) { const w = W(eave[i], eave[i + 1]); w.rect('trim', 0, w.L, 2.95, PORCH); if (D) w.block('trim', 0, w.L, PORCH - 0.1, PORCH + 0.02, 0, 0.09, true) }
    poly(P.trim, [q(-X, Y, 2.95), q(X, Y, 2.95), q(X, 0, 2.95), q(-X, 0, 2.95)], DOWN); poly(P.trim, [q(-X, 0, 2.95), q(-7.3, 0, 2.95), q(-7.3, N, 2.95), q(-X, N, 2.95)], DOWN); poly(P.trim, [q(X, 0, 2.95), q(7.3, 0, 2.95), q(7.3, S, 2.95), q(X, S, 2.95)], DOWN)
    for (const [e, y] of [[-1, N], [1, S]]) { poly(P.siding, [q(e * X, y, PORCH), q(e * 7.3, y, PORCH), q(e * 7.3, y, w0)], [0, 1, 0]); poly(P.trim, [q(e * X, y, 2.95), q(e * 7.3, y, 2.95), q(e * 7.3, y, PORCH), q(e * X, y, PORCH)], [0, 1, 0]) }
    // The beam and its Tuscan columns.
    const C = 9.5, cy = -2.75, beam = (r: XY[]) => { P.trim.loft([at(r, 2.55), at(r, 2.95)]); P.trim.cap(at(r, 2.55), false) }
    beam(box(-C - 0.17, -2, cy - 0.17, cy + 0.17)); beam(box(2, C + 0.17, cy - 0.17, cy + 0.17)); beam(box(-C - 0.17, -C + 0.17, cy + 0.17, 7.15)); beam(box(C - 0.17, C + 0.17, cy + 0.17, 6.05))
    for (const [x, y] of [[-C, cy], [-6.15, cy], [-2.35, cy], [2.35, cy], [6.15, cy], [C, cy], [-C, 0.25], [-C, 3.15], [-C, 6.85], [C, 0.25], [C, 3.15], [C, 5.8]]) {
      const n = D ? 12 : 6
      P.trim.loft([at(round(x, y, 0.19, n), D ? 0.1 : 0), at(round(x, y, 0.15, n), D ? 2.42 : 2.55)])
      if (D) { k.box(box(x - 0.23, x + 0.23, y - 0.23, y + 0.23), 0, 0.1, 'trim'); k.box(box(x - 0.21, x + 0.21, y - 0.21, y + 0.21), 2.45, 2.56, 'trim', 'trim', true) }
    }
    rail([[-C, 3], [-C, cy], [-2.5, cy]], 0); rail([[2.5, cy], [C, cy], [C, 5.6]], 0)
  }

  // ---- Porte-cochere on the north: two columns on granite piers.
  {
    pitched(k, outS, { s: [-13.5, -7.6], d: [-2.75, -7.45], z: [PORCH, PORCH], ridge: [-5.1, 4.15], hip: [2.3, 0], open: [false, true], t: 0.2 }, 'slate', 'trim', 'trim')
    for (const r of [box(-13.15, -9.6, 3, 3.4), box(-13.15, -9.6, 6.8, 7.2), box(-13.15, -12.75, 3.4, 6.8)]) { P.trim.loft([at(r, 2.55), at(r, 2.95)]); P.trim.cap(at(r, 2.55), false) }
    for (const y of [3.2, 7]) {
      const x = -12.95; k.box(box(x - 0.4, x + 0.4, y - 0.4, y + 0.4), BASE, 0.2, 'stone'); P.trim.loft([at(round(x, y, 0.19, D ? 12 : 6), 0.2), at(round(x, y, 0.15, D ? 12 : 6), 2.55)])
      if (D) { k.box(box(x - 0.23, x + 0.23, y - 0.23, y + 0.23), 0.2, 0.3, 'trim'); k.box(box(x - 0.21, x + 0.21, y - 0.21, y + 0.21), 2.45, 2.56, 'trim', 'trim', true) }
    }
    // Steps up to the porch from the drive.
    for (let i = 0; i < (D ? 5 : 2); i++) { const n = D ? 5 : 2, z = -((i + 1) * 0.95) / (n + 1); k.box(box(-9.8 - (i + 1) * (1.5 / n), -9.8, 3.7, 6.4), BASE, z, 'stone') }
  }
  // Front steps between the middle columns.
  { const n = D ? 4 : 2; for (let i = 0; i < n; i++) k.box(box(-1, 1, -5.05 - (i + 1) * (1.3 / n), -4.9), BASE, -((i + 1) * 0.78) / (n + 1), 'stone') }
  if (D) for (const x of [-0.92, 0.92]) for (const s of [-0.025]) {
    const y0 = -5, y1 = -6.3, a = 0.88, b = 0.2; for (const [t, u] of [[0, 0.05], [-0.62, 0.04]]) { const r = [y0, y1].map((y, i): V3[] => { const z = (i ? b : a) + t; return [[x + s, y, z], [x - s, y, z], [x - s, y, z + u], [x + s, y, z + u]] }); for (let i = 0; i < 4; i++) { const j = (i + 1) % 4; poly(P.iron, [r[0][i], r[0][j], r[1][j], r[1][i]], [[0, 0, -1], [1, 0, 0], [0, 0, 1], [-1, 0, 0]][i] as V3) } }
    for (let i = 0; i <= 6; i++) { const y = y0 + ((y1 - y0) * i) / 6, z = a + ((b - a) * i) / 6; k.box(box(x - 0.02, x + 0.02, y - 0.02, y + 0.02), z - (i % 6 ? 0.6 : 0.9), z + 0.02, 'iron') }
  }

  // ---- Openings of the front: triple windows, the door between sidelights, the balcony doors.
  const F = (x: number) => x + 7.3
  for (const c of [-4.85, 4.85]) { for (const [a, b] of [[-1.43, -0.6], [-0.55, 0.55], [0.6, 1.43]]) { const g = a < -1 ? -0.1 : b > 1 ? 0.1 : 0; win(front, F(c + a + g), F(c + b + g), 0.72, 2.72) } win(front, F(c - 0.55), F(c + 0.55), 4.42, 6.02) }
  const entry = (z0: number, z1: number, t0: number, t1: number) => {
    if (!D) { front.rect('trim', F(-1.12), F(1.12), z0, t1 + 0.12, 0.02); front.rect('window', F(-0.95), F(0.95), z0, t1, 0.05); return }
    front.block('trim', F(-1.15), F(1.15), z0, t1 + 0.16, 0, 0.06)
    for (const [a, b] of [[-0.98, -0.62], [-0.5, 0.5], [0.62, 0.98]]) { front.rect('window', F(a), F(b), t0, t1, 0.075); front.rect(b - a > 0.6 ? 'door' : 'window', F(a), F(b), z0 + (b - a > 0.6 ? 0.03 : 0.25), z1, 0.075) }
    front.rect('window', F(-0.28), F(0.28), z0 + 0.6, z1 - 0.2, 0.09)
  }
  entry(0, 2.15, 2.28, 2.7); entry(3.27, 5.4, 5.5, 5.95)
  // Sides: s runs from the back on the north wall and from the front on the south one.
  for (const [w, s] of [[north, 11.8 - 2.62], [south, 2.62]] as [Wall, number][]) {
    win(w, s - 0.45, s + 0.45, 4.42, 6.02); win(w, s - 0.45, s + 0.45, 0.95, 2.6)
    if (D) for (const e of [-0.83, 0.83]) w.rect('sash', s + e - 0.22, s + e + 0.22, 0.9, 2.65, 0.05)
  }
  win(north, 11.8 - 6.6, 11.8 - 5.65, 0.02, 2.5, false, 'door')
  const nEnd = nw[3], sEnd = sw[1], mid = [nEnd.L / 2, sEnd.L / 2]
  win(nw[0], 0.12, 0.85, 4.42, 5.9); win(nEnd, mid[0] - 0.55, mid[0] + 0.55, 4.42, 6.02); win(nEnd, mid[0] - 0.55, mid[0] + 0.55, 0.72, 2.55); win(sw[0], 0.45, 1.35, 0.05, 2.5, false)
  win(sEnd, mid[1] - 0.55, mid[1] + 0.55, 4.42, 6.02)
  for (const s of [1.4, 4.2]) win(ew[2], s - 0.5, s + 0.5, 4.42, 6.02)
  for (const s of [2.2, 12.2]) win(rear, s - 0.5, s + 0.5, 4.75, 6.02)

  // ---- Semicircular bay of the dining room, on the south gable's wall.
  {
    const c = 8.4, r = 1.75, n = 6, ring = (q: number): XY[] => Array.from({ length: n + 1 }, (_, i): XY => { const t = -Math.PI / 2 + (Math.PI * i) / n; return [8.5 + q * Math.cos(t), c + q * Math.sin(t)] }), a = ring(r), e = ring(r + 0.35)
    for (let i = 0; i < n; i++) {
      const w = W(a[i], a[i + 1]), g = W(e[i], e[i + 1]); w.rect('stone', 0, w.L, BASE, -0.3); w.rect('siding', 0, w.L, -0.3, 2.95); g.rect('trim', 0, g.L, 2.95, PORCH)
      poly(P.trim, [w.p(0, 2.95), w.p(w.L, 2.95), g.p(g.L, 2.95), g.p(0, 2.95)], DOWN); poly(P.slate, [g.p(0, PORCH), g.p(g.L, PORCH), [8.5, c, 4]], UP)
      if (i > 0 && i < n - 1) win(w, 0.12, w.L - 0.12, 0.72, 2.6)
    }
  }

  // ---- One-storey rear wings under hip roofs.
  for (const [r, hip] of [[box(3, 8.9, 11.6, 17.7), 2.9], [box(-4.2, 3, 14, 16.8), 1.4], [box(-7.5, -4.2, 11.6, 14.4), 1.5]] as [XY[], number][]) {
    const [[x0, y0], , [x1, y1]] = r, m = (x0 + x1) / 2, wide = x1 - x0 > 2 * (y1 - y0), o = 0.35, w = wing(r, 3)
    pitched(k, wide ? outS : outE, wide ? { s: [x0 - o, x1 + o], d: [-y0 + o, -y1 - o], z: [PORCH, PORCH], ridge: [-(y0 + y1) / 2, 4.2], hip: [hip, hip], t: 0.2 } : { s: [y0, y1 + o], d: [x1 + o, x0 - o], z: [PORCH, PORCH], ridge: [m, PORCH + (x1 - x0) * 0.24], hip: [0, hip], open: [true, false], t: 0.2 }, 'slate', 'trim', 'trim')
    win(w[2], w[2].L / 2 - 0.5, w[2].L / 2 + 0.5, 0.95, 2.5)
  }

  // ---- Three corbelled chimneys.
  for (const [x, y] of [[-4.4, 4.8], [2.45, 5], [-3, 9.4]]) {
    const r = (q: number) => box(x - 0.45 - q, x + 0.45 + q, y - 0.32 - q, y + 0.32 + q); k.box(r(0), 8.6, 12.9, 'brick')
    if (D) { P.brick.loft([at(r(0), 12.05), at(r(0.09), 12.15), at(r(0.09), 12.6), at(r(0), 12.7)]); k.lid(k.inset(r(0), 0.13), 12.92, 'sash') } else P.brick.loft([at(r(0), 12), at(r(0.09), 12.15), at(r(0.09), 12.65), at(r(0), 12.7)])
  }
  // Hanging lanterns at the front door and in the porte-cochere.
  if (D) for (const [x, y, z] of [[0, -2, 2.57], [-11.4, 5.1, 2.95]]) { k.box(box(x - 0.015, x + 0.015, y - 0.015, y + 0.015), z - 0.45, z, 'iron'); k.box(box(x - 0.12, x + 0.12, y - 0.12, y + 0.12), z - 0.8, z - 0.5, 'lantern', 'iron', true); slab(box(x - 0.16, x + 0.16, y - 0.16, y + 0.16), z - 0.5, z - 0.43, 'iron') }

  for (const p of new Set(Object.values(P))) for (let i = 0; i < p.pos.length; i += 3) { p.pos[i] -= ANCHOR[0]; p.pos[i + 1] -= BASE; p.pos[i + 2] += ANCHOR[1] }
  return k
}

if (import.meta.main) for (const d of [false, true]) await build(d).write('gso-martin-house', `gso-martin-house${d ? '.detail' : ''}.glb`, 0, 0)
