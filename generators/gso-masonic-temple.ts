/**
 * Greensboro Masonic Temple, 426 West Market Street, Greensboro, North Carolina.
 * John B. Crawford; cornerstone laid 20 March 1928. Original procedural geometry,
 * CC0-1.0.
 *
 *   bun generators/gso-masonic-temple.ts
 *
 * Writes the low and the detail model. Frame: x along Market Street to the east, y
 * north away from it (bearing 2.92), metres about the middle of OSM way/325370744;
 * y = 0 of the model is the lowest ground. The pavement in front is about 1.2 higher.
 *
 * HEIGHTS (no lidar covers Greensboro; none published): two photos from the south-west
 *   and south-east solved together on the OSM outline, eye heights from the terrain
 *   grid, a third resected on them; residuals mostly under 4 px. Key band 8.05 to 8.65,
 *   soffit over the columns 17.0, eaves of the pediment 19.0, peak 22.4, palmette 23.7,
 *   all +/- 0.4 together and better against each other. Doorway, windows, letters and
 *   bands are read off rectified photos.
 * REAR PARTS from the south-east photo alone: hall eaves 19.35, stage house 26.4,
 *   chimney 25.6, side ranges 16.4 (+/- 0.7); lift tower 14.4 (+/- 1).
 * PLAN: OSM for the outline; NC OneMap orthophotos for hall, side ranges, stage house,
 *   chimney, vents and the lift tower, which OSM leaves out.
 * ESTIMATED: depth of the column recess (1.0) and of the doorway (0.65).
 * UNSEEN: the north and west walls and the foot of the east wall, plain brick.
 * LEFT OUT: joints of the stone, leaf ornament of capitals and palmettes, street sign,
 *   flagpole, notice case, shrubs. The seals between the columns are much simplified;
 *   the third, in shadow in every photo, is only an indication.
 *
 * LETTERING beyond STYLE.md's "Famous signs", at the user's wish: the cut Greek motto
 *   EIS DOXAN THEOU ("to the glory of God"), 0.48 m capitals drawn after the photo.
 * METAL: none; the lanterns are green, weathered copper and the doors dark frames.
 * NIGHT: no night photo was found; the two lanterns and the windows glow.
 *
 * PHOTOS (evidence)
 *   Warren LeMay, CC0 (2 Sept 2019), commons.wikimedia.org/wiki/File:
 *     Greensboro_Masonic_Temple,_Greensboro,_NC_(...).jpg: 48992717138, 48992717593,
 *     48993455442, 48993455922
 * Architect: PocketSights, Center City Greensboro Historic Architecture (the only source
 *   found that names one; web.archive.org copy of 9 Sept 2024). Cornerstone: masonictemplegso.com/aboutus.
 * Aerials: NC OneMap, terms: free and unrestricted use.
 */
import { Kit, type Hole, type Wall, type XY } from './dur-hill-building'
import { plate, turned } from './gso-woolworth'
import { Pen, strokes, type Pt } from './lettering'
import type { V3 } from './mesh'
import { finish } from './palette'

/** Front planes: wings, middle block, basement of the order; and the wall behind the columns. */
const VW = -18.75, VM = -19.47, VC = -19.65, BACK = -18.45, REAR = 19.66
const A = 9.35, B = 7.5, C = 5.3, ATTIC = 7.35
const K0 = 8.05, K1 = 8.65, HEAD = 17.0, EAVE = 19.03, APEX = 22.42
const box = (u0: number, u1: number, v0: number, v1: number): XY[] => [[u0, v0], [u1, v0], [u1, v1], [u0, v1]]
const disc = (s: number, z: number, r: number, n: number): Pt[] => Array.from({ length: n }, (_, i) => [s + r * Math.cos((2 * Math.PI * i) / n), z + r * Math.sin((2 * Math.PI * i) / n)])

/** The frieze's cut capitals, each about its middle, cap height 1: [thick strokes, thin strokes and serifs]. */
const GREEK: Record<string, (t: Pen, h: Pen) => void> = {
  E: (t, h) => { t.moveTo([-0.24, 0]).lineTo([-0.24, 1]); h.moveTo([-0.42, 0.96]).lineTo([0.34, 0.96]).lineTo([0.34, 0.76]); h.moveTo([-0.42, 0.04]).lineTo([0.38, 0.04]).lineTo([0.38, 0.25]); h.moveTo([-0.24, 0.52]).lineTo([0.2, 0.52]); h.moveTo([0.2, 0.64]).lineTo([0.2, 0.4]) },
  I: (t, h) => { t.moveTo([0, 0]).lineTo([0, 1]); h.moveTo([-0.17, 0.97]).lineTo([0.17, 0.97]); h.moveTo([-0.17, 0.03]).lineTo([0.17, 0.03]) },
  S: (t, h) => { t.moveTo([-0.36, 0.96]).lineTo([0.1, 0.52]); h.moveTo([0.1, 0.52]).lineTo([-0.38, 0.05]); h.moveTo([-0.4, 0.96]).lineTo([0.36, 0.96]).lineTo([0.36, 0.76]); t.moveTo([-0.4, 0.06]).lineTo([0.4, 0.06]); h.moveTo([0.4, 0.02]).lineTo([0.42, 0.28]) },
  D: (t, h) => { t.moveTo([0, 1]).lineTo([0.44, 0.05]); h.moveTo([0, 1]).lineTo([-0.46, 0.05]).lineTo([0.48, 0.05]) },
  O: (t, h) => { t.moveTo([-0.33, 0.83]).arc([0, 0.5], Math.PI / 2, 5); t.moveTo([0.33, 0.17]).arc([0, 0.5], Math.PI / 2, 5); h.moveTo([-0.33, 0.17]).arc([0, 0.5], Math.PI / 2, 5); h.moveTo([0.33, 0.83]).arc([0, 0.5], Math.PI / 2, 5) },
  X: (t, h) => { t.moveTo([-0.36, 0.92]).lineTo([0.36, 0.92]); t.moveTo([-0.4, 0.08]).lineTo([0.4, 0.08]); t.moveTo([-0.22, 0.51]).lineTo([0.22, 0.51]); for (const [x, z] of [[-0.38, 0.88], [0.38, 0.88], [-0.42, 0.12], [0.42, 0.12], [-0.22, 0.51], [0.22, 0.51]]) h.moveTo([x, z - 0.12]).lineTo([x, z + 0.12]) },
  A: (t, h) => { t.moveTo([0, 1]).lineTo([0.38, 0.03]); h.moveTo([0, 1]).lineTo([-0.36, 0.03]); h.moveTo([-0.24, 0.34]).lineTo([0.24, 0.34]); h.moveTo([-0.5, 0.03]).lineTo([-0.22, 0.03]); h.moveTo([0.22, 0.03]).lineTo([0.52, 0.03]) },
  N: (t, h) => { t.moveTo([-0.36, 0.98]).lineTo([0.36, 0.02]); h.moveTo([-0.34, 0.98]).lineTo([-0.34, 0.03]); h.moveTo([0.36, 0.02]).lineTo([0.36, 0.97]); h.moveTo([-0.48, 0.03]).lineTo([-0.2, 0.03]); h.moveTo([0.22, 0.97]).lineTo([0.5, 0.97]) },
  Q: (t, h) => { GREEK.O(t, h); h.moveTo([-0.22, 0.5]).lineTo([0.22, 0.5]); h.moveTo([-0.22, 0.39]).lineTo([-0.22, 0.61]); h.moveTo([0.22, 0.39]).lineTo([0.22, 0.61]) },
  Y: (t, h) => { t.moveTo([-0.36, 0.97]).lineTo([0, 0.45]).lineTo([0, 0.02]); h.moveTo([0, 0.45]).lineTo([0.36, 0.97]); h.moveTo([-0.5, 0.97]).lineTo([-0.22, 0.97]); h.moveTo([0.22, 0.97]).lineTo([0.5, 0.97]); h.moveTo([-0.17, 0.03]).lineTo([0.17, 0.03]) },
}
const MOTTO: [string, number][] = [['E', -4.39], ['I', -3.86], ['S', -3.24], ['D', -1.99], ['O', -1.19], ['X', -0.34], ['A', 0.4], ['N', 1.24], ['Q', 2.49], ['E', 3.23], ['O', 3.94], ['Y', 4.66]]

function build(D: boolean) {
  const base = {
    stone: finish('limestone', 0xe6dbc8), shade: finish('limestone-shadow', 0xbfb39e), window: { name: 'window', color: 0x4d5355, roughness: 0.35 },
    brick: finish('tan-brick', 0xcfb896), roof: finish('grey-roof', 0xb6bdc4), weathered: finish('weathered-cornice', 0x8d8474),
    lantern: finish('neon-lantern', 0xe3d6de, 0.5),
  }
  const k = new Kit(D ? { ...base, white: finish('white-roof', 0xe9eae8), patina: finish('green-copper', 0x7fa893), bronze: finish('dark-bronze', 0x57504a, 0.6) } : base, 'stone', D)
  if (!D) Object.assign(k.parts, { white: k.parts.roof, patina: k.parts.weathered, bronze: k.parts.weathered })
  const P = k.parts
  /** A flat stroke drawing on a wall: raised or cut lines. */
  const draw = (w: Wall, m: string, paths: Pt[][], width: number, s: number, z: number, h: number, d: number, depth = 0) => strokes(P[m], paths, { width, depth, flat: depth === 0, place: (a, b, c) => w.p(s + a * h, z + b * h, d + c) })
  /** A run of Greek key on a band. */
  const key = (w: Wall, s0: number, s1: number, z0: number, z1: number, d: number, skip?: number) => {
    if (!D) { w.rect('shade', s0 + 0.1, s1 - 0.1, (z0 + z1) / 2 - 0.09, (z0 + z1) / 2 + 0.09, d); return }
    const h = z1 - z0, n = Math.max(1, Math.round((s1 - s0) / (h * 1.12))), g = (s1 - s0) / n
    for (let i = 0; i < n; i++) {
      if (skip && Math.abs(s0 + (i + 0.5) * g - skip) < 0.2) continue
      const pen = new Pen().moveTo([0.04, 0.04]).lineTo([0.04, 0.96]).lineTo([0.88, 0.96]).lineTo([0.88, 0.3]).lineTo([0.36, 0.3]).lineTo([0.36, 0.64]).lineTo([0.62, 0.64])
      draw(w, 'shade', pen.paths, 0.13, s0 + i * g, z0, h, d)
    }
  }
  const S = (u0: number, u1: number, v: number) => k.wall([u0, v], [u1, v])
  const f = S(-10, 10, VC), at = (u: number) => u + 10, off = (v: number) => VC - v

  // ---- Ground storey in channelled stone, breaking forward twice, under a band of Greek key
  const CH = [3.7, 4.42, 5.13, 5.83, 6.53, 7.25], winW = 0.86
  const base0 = (u0: number, u1: number, v: number, holes: Hole[] = []) => {
    const w = S(u0, u1, v)
    w.face(0, w.L, 0, K0, holes)
    w.block('stone', 0, w.L, K0, K1, 0, 0.1, true)
    key(w, 0.08, w.L - 0.08, K0 + 0.13, K1 - 0.13, 0.115)
    const door = holes.find((h) => h.z0 < 3.55), feet = door ? [[0, door.s - door.w / 2], [door.s + door.w / 2, w.L]] : [[0, w.L]]
    for (const [a, b] of feet) w.block('stone', a, b, 0, 3.55, 0, 0.06)
    CH.forEach((z, i) => {
      if (!D && i % 2) return
      const cuts = [[0, w.L]]
      for (const h of holes) if (z > h.z0 && z < h.z1) { const [a, b] = cuts.pop()!; cuts.push([a, h.s - h.w / 2], [h.s + h.w / 2, b]) }
      for (const [a, b] of cuts) w.rect('shade', a, b, z - (D ? 0.03 : 0.05), z + (D ? 0.03 : 0.05), 0.012)
    })
  }
  const c = (u: number) => u + C
  base0(-C, C, VC, [{ s: c(-3), w: winW, z0: 4.35, z1: 6.1, depth: 0.25, sheet: 'window' }, { s: c(0), w: 1.72, z0: 3.42, z1: 6.95, depth: 0.65, sheet: 'window' }, { s: c(3), w: winW, z0: 4.35, z1: 6.1, depth: 0.25, sheet: 'window' }])
  for (const e of [-1, 1]) {
    base0(Math.min(e * C, e * B), Math.max(e * C, e * B), VM); base0(Math.min(e * B, e * A), Math.max(e * B, e * A), VW)
    f.cross('stone', at(e * C), 0, K0, off(VM), 0, e > 0); f.cross('stone', at(e * C), K0, K1, off(VM), 0.1, e > 0)
    f.cross('stone', at(e * B), 0, K0, off(VW), off(VM), e > 0); f.cross('stone', at(e * B), K0, K1, off(VW), off(VM) + 0.1, e > 0)
  }

  // ---- Wings beside the middle block
  for (const e of [-1, 1]) {
    const w = S(Math.min(e * B, e * A), Math.max(e * B, e * A), VW), r = e > 0 ? k.wall([A, VW], [A, VW + 0.75]) : k.wall([-A, VW + 0.75], [-A, VW])
    w.rect('stone', 0, w.L, K1, 16.64); r.rect('stone', 0, r.L, 0, 16.64)
    w.block('stone', e > 0 ? 0 : -0.1, e > 0 ? w.L + 0.1 : w.L, 15.16, 15.82, 0, 0.1, true); r.block('stone', 0, r.L, 15.16, 15.82, 0, 0.1, true)
    key(w, 0.08, w.L - 0.05, 15.27, 15.71, 0.115)
    w.level('white', 0, w.L, 16.64, -0.75, 0); w.block('weathered', 0, w.L, 16.56, 16.66, -0.1, 0.04, true)
    w.behind('stone', 0, w.L, 16.0, 16.64, -0.75)
  }

  // ---- The middle block: broad piers, and four Ionic columns in the recess between them
  for (const e of [-1, 1]) {
    const w = S(Math.min(e * C, e * B), Math.max(e * C, e * B), VM); w.rect('stone', 0, w.L, K1, HEAD)
    f.cross('stone', at(e * B), K1, EAVE, off(-17.3), off(VM), e > 0)
    f.cross('stone', at(e * C), K1, HEAD, off(BACK), off(VM), e < 0)
  }
  f.level('stone', at(-C), at(C), K1, off(BACK), 0.1); f.level('stone', at(-C), at(C), HEAD, off(BACK), off(VM), false)
  {
    const b = S(-C, C, BACK), bays = [-3, 0, 3], slots = bays.map((u): Hole => ({ s: c(u), w: 0.32, z0: 9.25, z1: 10.5, depth: 0.12, sheet: 'window' }))
    b.face(0, b.L, K1, HEAD, slots)
    for (const u of bays) {
      const s = c(u)
      // Frame, lattice, the tall panel's moulding, key band with a rosette, and the seal.
      for (const [a, q, z0, z1] of [[s - 0.3, s - 0.24, 9.1, 10.72], [s + 0.24, s + 0.3, 9.1, 10.72], [s - 0.3, s + 0.3, 10.66, 10.72]]) b.rect('shade', a, q, z0, z1, 0.015)
      b.block('stone', s - 1.0, s + 1.0, 14.95, 15.75, 0, 0.08, true); key(b, s - 0.95, s + 0.95, 15.15, 15.55, 0.095, s)
      b.rect('shade', s - 0.95, s + 0.95, 14.78, 14.95, 0.02)
      plate(P.shade, b, disc(s, 16.32, 0.49, D ? 16 : 10), D ? 0.05 : 0.02, D ? 0 : 0.02); plate(P.stone, b, disc(s, 16.32, 0.42, D ? 16 : 10), D ? 0.07 : 0.03)
      if (!D) continue
      plate(P.stone, b, disc(s, 15.35, 0.15, 8), 0.12, 0.08)
      for (let i = 0; i < 4; i++) draw(b, 'stone', [[[-0.15, 0], [0.15, 0.31]], [[-0.15, 0.31], [0.15, 0]]], 0.05, s, 9.25 + i * 0.3125, 1, -0.06)
    }
    if (D) {
      // The seals: a delta, a double-headed eagle, and a third with an arch, all much simplified.
      draw(b, 'shade', [[[-0.18, -0.12], [0.18, -0.12], [0, 0.19], [-0.18, -0.12]]], 0.04, c(-3), 16.32, 1, 0.08)
      plate(P.shade, b, ([[-0.05, -0.22], [0.05, -0.22], [0.07, -0.08], [0.28, 0.1], [0.24, 0.2], [0.1, 0.1], [0.12, 0.22], [0.02, 0.2], [0, 0.12], [-0.02, 0.2], [-0.12, 0.22], [-0.1, 0.1], [-0.24, 0.2], [-0.28, 0.1], [-0.07, -0.08]] as Pt[]).map(([x, z]): Pt => [c(0) + x, 16.32 + z]), 0.08)
      draw(b, 'shade', [[[-0.2, -0.2], [-0.2, 0.16]], [[0.2, -0.2], [0.2, 0.16]], [[-0.25, -0.2], [0.25, -0.2]], [[-0.1, -0.2], [-0.1, 0.06], [0, 0.16], [0.1, 0.06], [0.1, -0.2]]], 0.04, c(3), 16.32, 1, 0.08)
    }
  }
  for (const u of [-4.5, -1.5, 1.5, 4.5]) {
    const y = VM + 0.42, n = D ? 32 : 10, ring = (r: number, z: number) => Array.from({ length: n }, (_, i): V3 => { const a = (2 * Math.PI * i) / n, q = D && i % 2 ? r * 0.91 : r; return [u + q * Math.cos(a), y + q * Math.sin(a), z] })
    P.stone.loft([ring(0.4, 8.95), ring(0.34, 16.4)])
    turned(P.stone, [u, y], D ? [[0.56, K1], [0.56, 8.75], [0.48, 8.82], [0.5, 8.88], [0.42, 8.97]] : [[0.54, K1], [0.43, 8.97]], D ? 14 : 8, false)
    const w = S(u - 1, u + 1, y - 0.36)
    if (!D) { w.block('stone', 0.4, 1.6, 16.38, 16.92, -0.6, 0, true); continue }
    w.block('stone', 0.56, 1.44, 16.86, HEAD, -0.72, 0.02, true); w.block('stone', 0.5, 1.5, 16.62, 16.86, -0.6, 0, true)
    for (const e of [-1, 1]) { const s = 1 + e * 0.42; plate(P.stone, w, disc(s, 16.58, 0.26, 12), 0.05, -0.65); draw(w, 'shade', new Pen().moveTo([0, 0.24]).arc([0, 0], e * 1.5 * Math.PI, 7).quadTo([0, 0.12], [e * 0.08, 0.04], 2).paths, 0.03, s, 16.58, 0.8, 0.06) }
  }

  // ---- Entablature with the motto, cornice and pediment
  const front = S(-B, B, VM), m = (u: number) => u + B
  front.rect('stone', 0, 2 * B, HEAD, 18.6); for (const z of D ? [17.22, 17.45, 17.68, 17.82] : [17.7]) front.rect('shade', 0, 2 * B, z, z + (D ? 0.04 : 0.08), 0.015)
  {
    const t = new Pen(), h = new Pen()
    for (const [g, u] of MOTTO) { const a = new Pen(), b = new Pen(); GREEK[g](a, b); t.add(a, u / 0.48); h.add(b, u / 0.48) }
    if (D) { draw(front, 'weathered', t.paths, 0.16, B, 18.04, 0.48, 0.02); draw(front, 'weathered', h.paths, 0.08, B, 18.04, 0.48, 0.02) }
    else draw(front, 'weathered', [...t.paths, ...h.paths], 0.15, B, 18.04, 0.48, 0.02)
  }
  {
    const E = 0.62, half = 8.16, z0 = 18.6, bed = 18.95, th = 0.62, dz = (APEX - EAVE) / half, w = front
    w.block('stone', m(-7.95), m(7.95), z0, bed, 0, E - 0.12, true)
    plate(P.stone, w, [[m(-7.6), bed], [m(7.6), bed], [m(0), APEX - th - 0.02]], 0.02)
    for (const e of [-1, 1]) {
      const pt = (o: number, z: number): Pt => [m(e * o), z], L = (q: Pt[]) => (e > 0 ? q : [...q].reverse())
      // Raking cornice: dark weathered crown over a pale bed, with its soffit and the roof behind it.
      plate(P.weathered, w, L([pt(half, EAVE - 0.3), pt(half, EAVE), pt(0, APEX), pt(0, APEX - 0.3)]), E)
      plate(P.stone, w, L([pt(half - 0.2, EAVE - 0.3 + 0.2 * dz), pt(0, APEX - 0.3), pt(0, APEX - th), pt(half - 0.2, EAVE - th + 0.2 * dz)]), E - 0.12)
      const a = w.p(...pt(half, EAVE), E), b = w.p(...pt(0, APEX), E), a1 = w.p(...pt(half, EAVE), -1.4), b1 = w.p(...pt(0, APEX), -1.4), p = w.p(...pt(half, EAVE - th), E - 0.05), q = w.p(...pt(0, APEX - th), E - 0.05), p1 = w.p(...pt(half, EAVE - th), 0), q1 = w.p(...pt(0, APEX - th), 0)
      if (e > 0) { P.weathered.quad(a, a1, b1, b); P.stone.quad(p, q, q1, p1) } else { P.weathered.quad(b, b1, a1, a); P.stone.quad(p1, q1, q, p) }
      w.cross('weathered', m(e * half), EAVE - 0.3, EAVE, -1.4, E, e > 0); w.cross('stone', m(e * half), EAVE - 0.72, EAVE - 0.3, -1.4, E, e > 0)
      w.level('stone', Math.min(m(e * half), m(e * B)), Math.max(m(e * half), m(e * B)), EAVE - 0.72, -1.4, E, false); w.rect('stone', Math.min(m(e * half), m(e * 7.9)), Math.max(m(e * half), m(e * 7.9)), EAVE - 0.72, EAVE - 0.29, E - 0.01)
    }
    plate(P.weathered, S(B, -B, VM + 1.4), [[B - half, EAVE - 0.3], [B + half, EAVE - 0.3], [B + half, EAVE], [B, APEX], [B - half, EAVE]], 0)
    // Square and compasses round a G, in a ring.
    const cz = 20.2
    if (D) {
      strokes(P.stone, new Pen().circle([m(0), cz], 0.7, 0.7, 20).paths, { width: 0.13, depth: 0.07, place: (a, b, d) => w.p(a, b, 0.02 + d) }); draw(w, 'shade', new Pen().circle([0, 0], 0.62, 0.62, 20).paths, 0.03, m(0), cz, 1, 0.03)
      draw(w, 'shade', [[[-0.4, -0.36], [0, 0.56], [0.4, -0.36]], [[-0.54, 0.02], [0, -0.52], [0.54, 0.02]]], 0.08, m(0), cz, 1, 0.05); draw(w, 'shade', new Pen().moveTo([0.13, 0.12]).arc([0, 0], 1.6 * Math.PI, 8).lineTo([0.05, 0]).paths, 0.05, m(0), cz, 1, 0.05)
    } else draw(w, 'shade', [...new Pen().circle([0, 0], 0.66, 0.66, 10).paths, [[-0.4, -0.36], [0, 0.56], [0.4, -0.36]], [[-0.5, 0], [0, -0.5], [0.5, 0]]], 0.12, m(0), cz, 1, 0.04)
    // Palmette on the peak.
    const o: Pt[] = [[-0.62, APEX - 0.35], [0.62, APEX - 0.35], [0.62, 22.75], [0.42, 23.2], [0.24, 23.55], [0, 23.68], [-0.24, 23.55], [-0.42, 23.2], [-0.62, 22.75]]
    plate(P.stone, w, o.map(([x, z]): Pt => [m(x), z]), E - 0.1, E - 0.75, true)
    if (D) draw(w, 'shade', [-0.32, -0.17, 0, 0.17, 0.32].map((x): Pt[] => [[x * 0.25, 22.8], [x, 23.5 - Math.abs(x) * 0.9]]), 0.05, m(0), 0, 1, E - 0.09)
  }

  // ---- Doorway: fluted frame, consoles, small pediment, lattice over glass doors
  {
    const w = f, z0 = 7.55, h = 1.85, E = 0.85, top = 8.45, e0 = 7.72
    for (const e of [-1, 1]) {
      const a = at(e * 0.86), b = at(e * 1.3), [p, q] = [Math.min(a, b), Math.max(a, b)]
      w.block('stone', p, q, 3.42, 7.3, 0, 0.12); w.block('stone', at(e * 1.42) - 0.12, at(e * 1.42) + 0.12, 6.75, z0, 0, 0.45, true)
      if (D) { for (let i = 0; i < 16; i++) w.rect('shade', p + 0.1, q - 0.1, 3.7 + i * 0.21, 3.75 + i * 0.21, 0.125); for (const z of [4.85, 6.05, 7.15]) plate(P.bronze, w, disc((p + q) / 2, z, 0.08, 8), 0.16, 0.12) }
    }
    w.block('stone', at(-1.3), at(1.3), 6.95, z0, 0, 0.12, true)
    w.block('stone', at(-1.7), at(1.7), z0, e0, 0, E - 0.1, true)
    plate(P.shade, w, [[at(-1.6), e0], [at(1.6), e0], [at(0), top - 0.2]], E - 0.3)
    for (const e of [-1, 1]) {
      const g = (o: number, z: number, d: number) => w.p(at(e * o), z, d), pt = (o: number, z: number): Pt => [at(e * o), z], L = (q: Pt[]) => (e > 0 ? q : [...q].reverse())
      plate(P.weathered, w, L([pt(h, e0 - 0.02), pt(h, e0 + 0.1), pt(0, top), pt(0, top - 0.2)]), E)
      const q: [V3, V3, V3, V3] = [g(h, e0 + 0.1, E), g(h, e0 + 0.1, 0), g(0, top, 0), g(0, top, E)]
      if (e > 0) P.weathered.quad(...q); else P.weathered.quad(q[3], q[2], q[1], q[0])
      w.cross('weathered', at(e * h), e0 - 0.02, e0 + 0.1, 0, E, e > 0)
      // Lanterns on brackets.
      const x = e * 2.05, y = VC - 0.42, r = 0.17
      turned(P.lantern, [x, y], [[r, 5.98], [r, 6.52]], 6, false)
      turned(P.patina, [x, y], D ? [[0.05, 5.72], [r + 0.03, 5.92], [r + 0.03, 6.0]] : [[0.05, 5.75], [r + 0.03, 5.98]], 6); turned(P.patina, [x, y], D ? [[r + 0.03, 6.5], [r + 0.03, 6.58], [0.1, 6.68], [0.14, 6.78], [0, 6.95]] : [[r + 0.03, 6.5], [0, 6.9]], 6, false)
      if (D) { for (let i = 0; i < 6; i++) { const a = (i / 6) * 2 * Math.PI + Math.PI / 6; k.box(box(x + r * Math.cos(a) - 0.02, x + r * Math.cos(a) + 0.02, y + r * Math.sin(a) - 0.02, y + r * Math.sin(a) + 0.02), 5.98, 6.52, 'patina') } }
      k.box(box(x - 0.04, x + 0.04, y - 0.04, y + 0.04), 5.42, 5.75, 'patina', 'patina', true); k.box(box(x - 0.05, x + 0.05, y, VC), 5.42, 5.52, 'patina', 'patina', true); plate(P.patina, w, disc(at(x), 5.45, 0.17, 8), 0.1, 0)
      // White lattice in the windows, and their sills.
      const s = at(e * 3), g0 = s - winW / 2, gw = winW / 3, gh = 1.75 / 6
      w.block('stone', s - 0.58, s + 0.58, 4.2, 4.33, 0, 0.12, true)
      for (let i = 1; i < 3; i++) w.rect('stone', g0 + i * gw - (D ? 0.022 : 0.04), g0 + i * gw + (D ? 0.022 : 0.04), 4.35, 6.1, -0.12)
      for (let i = D ? 1 : 2; i < 6; i += D ? 1 : 2) w.rect('stone', g0, g0 + winW, 4.35 + i * gh - 0.022, 4.35 + i * gh + 0.022, -0.115)
      if (D) for (let i = 0; i < 3; i++) draw(w, 'stone', [[[-winW / 2, 0], [winW / 2, 2 * gh]], [[-winW / 2, 2 * gh], [winW / 2, 0]]], 0.045, s, 4.35 + i * 2 * gh, 1, -0.11)
    }
    const dr = f.out(-0.65)
    dr.rect('stone', at(-0.86), at(0.86), 6.0, 6.2, 0.1)
    if (D) {
      for (let i = 0; i <= 3; i++) draw(dr, 'stone', [[[-0.2, 0], [0.2, 0.75]], [[-0.2, 0.75], [0.2, 0]], [[-0.215, 0], [-0.215, 0.75]]], 0.04, at(-0.645 + i * 0.43), 6.2, 1, 0.08)
      dr.rect('stone', at(-0.86), at(0.86), 6.55, 6.59, 0.085)
      for (const u of [-0.84, 0, 0.84]) dr.rect('bronze', at(u) - 0.035, at(u) + 0.035, 3.42, 6.0, 0.05); for (const z of [4.55, 5.65]) dr.rect('bronze', at(-0.86), at(0.86), z, z + 0.06, 0.05)
      for (const [u, z] of [[-1.6, 7.85], [1.6, 7.85], [0, 8.4]]) plate(P.stone, w, ([[-0.15, 0], [0.15, 0], [0.14, 0.2], [0, 0.4], [-0.14, 0.2]] as Pt[]).map(([x, y]): Pt => [at(u) + x, z + y]), E - 0.1, E - 0.3, true)
    }
    // Steps between cheek blocks, the lowest three spreading in front of them.
    const y0 = VC, n = 8, rise = (3.42 - 1.9) / n
    for (const e of [-1, 1]) { const q = e > 0 ? box(1.95, 3.6, y0 - 1.75, y0) : box(-3.6, -1.95, y0 - 1.75, y0); k.box(q, 0, 3.65, 'stone'); if (D) k.box(box(e * 2.8 - 0.6, e * 2.8 + 0.6, y0 - 1.1, y0 - 0.75), 3.65, 3.92, 'bronze') }
    for (let i = 0; i < n; i++) {
      const z = 3.42 - i * rise, wd = i < 5 ? 1.95 : 1.95 + (i - 4) * 0.45, y = y0 - 0.65 - (i + 1) * 0.31
      if (!D && i % 2 === 0 && i < n - 1) continue
      k.box(box(-wd, wd, y, i < 5 ? y0 : y0 - 1.75), i < 5 ? 1.5 : 0, z, 'stone')
      if (D) S(-wd, wd, y).rect('shade', 0, 2 * wd, z - rise, z - rise + 0.03, 0.01)
    }
    if (D) for (const e of [-1, 1]) for (const [y, z, l] of [[y0 - 0.75, 3.42, 0.95], [y0 - 1.75, 2.85, 0.95], [y0 - 2.7, 2.1, 0.95]]) k.box(box(e * 1.1 - 0.03, e * 1.1 + 0.03, y - 0.03, y + 0.03), z - 0.2, z + l, 'shade')
    if (D) for (const e of [-1, 1]) for (const [a, za, b, zb] of [[y0 - 0.72, 4.37, y0 - 1.78, 3.8], [y0 - 1.72, 3.8, y0 - 2.73, 3.05]]) { const x = e * 1.1, t = 0.035, r = (y: number, z: number): V3[] => [[x - t, y, z - t], [x + t, y, z - t], [x + t, y, z + t], [x - t, y, z + t]], p = r(b, zb), q = r(a, za); for (let i = 0; i < 4; i++) { const j = (i + 1) % 4; P.shade.quad(p[i], p[j], q[j], q[i]) } }
  }

  // ---- Behind: brick hall with lower side ranges, stage house, chimney and lift tower
  const Y = VW + 0.75, HALL = 19.35
  k.wall([A, Y], [A, REAR]).rect('brick', 0, REAR - Y, 0, 16.2); k.wall([-A, REAR], [-A, Y]).rect('brick', 0, REAR - Y, 0, 16.2); k.wall([A, REAR], [-A, REAR]).rect('brick', 0, 2 * A, 0, 16.2)
  k.box(box(-ATTIC, ATTIC, -17.3, 15), 15.7, HALL, 'brick', 'roof'); k.box(box(-B, B, VM + 0.6, -17.2), HEAD + 0.05, 20.55, 'stone', 'white')
  for (const e of [-1, 1]) {
    const o = e * A, i = e * ATTIC, q = box(Math.min(o, i), Math.max(o, i), Y, REAR)
    k.lid(q, 15.75, 'white')
    const w = e > 0 ? k.wall([A, Y], [A, REAR]) : k.wall([-A, REAR], [-A, Y])
    w.block('weathered', 0, w.L, 16.1, 16.35, -0.3, 0.06, true); w.behind('brick', 0, w.L, 15.75, 16.1, -0.3)
    const h = e > 0 ? k.wall([ATTIC, -17.3], [ATTIC, 15]) : k.wall([-ATTIC, 15], [-ATTIC, -17.3])
    h.block('weathered', 0, h.L, 18.75, HALL, 0, 0.12, true)
  }
  const stage = box(-7.2, 7.2, 15, 20.3), sz = (z: number) => stage.map(([u, v]): V3 => [u, v, z])
  P.brick.loft([sz(0), sz(26.25)]); k.roof(stage, 26.35, 26.0, 0.35, 'white', 0.1, 'brick')
  k.box(box(8.2, 9.5, 19.1, 20.4), 0, 25.6, 'brick', 'weathered'); k.box(box(A, 11.5, -10, -7.1), 0, 14.4, 'brick', 'white')
  k.box(box(-1.8, 1.9, 17, 20), 26, 27, 'roof')
  const east = k.wall([A, Y], [A, REAR]), y = (v: number) => v - Y
  // What shows of the east wall above the neighbour: three windows, and two copper pipes.
  for (const [a, b, z0, z1] of [[-17.75, -17.15, 11.35, 13.0], [-17.0, -16.4, 11.35, 13.0], [-13.8, -13.1, 11.8, 13.0]]) { if (D) east.rect('stone', y(a) - 0.05, y(b) + 0.05, z0 - 0.12, z0, 0.03); east.rect('window', y(a), y(b), z0, z1, 0.03) }
  if (D) for (const v of [-16, 1.2]) { east.block('patina', y(v) - 0.07, y(v) + 0.07, 3, 15.7, 0, 0.14); east.block('patina', y(v) - 0.2, y(v) + 0.2, 15.6, 16.0, 0, 0.25, true) }
  if (D) for (const [u, v] of [[0, 11], [0, 2.7], [0, -5.2], [0, -13.2], [-5.2, 9.7], [5.2, 9.7], [-5.2, -1], [5.2, -1], [-5.2, -11.8], [5.2, -11.8]]) k.box(box(u - 0.45, u + 0.45, v - 0.45, v + 0.45), HALL, HALL + 0.6, 'white')
  return k
}

if (import.meta.main) for (const d of [false, true]) await build(d).write('gso-masonic-temple', `gso-masonic-temple${d ? '.detail' : ''}.glb`, 0, 0)
