/**
 * Francis McNairy House, in the park behind the Greensboro History Museum, Greensboro,
 * North Carolina: an 18th-century house of two storeys, brought here in 1967 (Greensboro Daily Photo). Original
 * procedural geometry, CC0-1.0.
 *
 *   bun generators/gso-mcnairy-house.ts
 *
 * Writes the low and the detail model. Frame: x east, y north (bearing 0), metres about
 * the centroid of OSM way/414246360; y = 0 of the model is the lowest ground, on the south.
 *
 * It is a log house, but no log shows: the museum has it under clapboard, as in the 1820s
 *   (greensborohistory.org/explore/mary-lynn-richardson-park/), and so do all photos.
 * HEIGHTS (no lidar; none published): four photos solved together on the OSM outline,
 *   residuals mostly under 7 px. Eaves 6.3, ridge 9.0, chimneys 10.0 above y = 0 (+/- 0.3).
 *   Windows, doors, porch and chimney are read off the same photos.
 * PLAN: the solved 7.9 x 5.5 m; OSM's box is 7.7 x 5.7.
 * UNSEEN: the east gable, of which only the chimney top shows; it repeats the west one.
 * ESTIMATED: the depth of the stone footing, hidden by gravel; door panels.
 * LEFT OUT: most laps of the boards and glazing bars, the ragged comb of the shingles, the sign, and
 *   the kitchen and the other houses of the park, which stand apart.
 * NIGHT: no night photo was found; only the windows glow.
 *
 * PHOTOS (evidence): Warren LeMay, CC0 (11 Oct 2019), commons.wikimedia.org/wiki/File:
 *   Francis_McNairy_House,_Richardson_Park,_Greensboro,_NC_(...).jpg: 48987476228, 48987477128, 48988020271, 48988231512
 * Aerials: NC OneMap, terms: free and unrestricted use.
 */
import { Kit, type Wall, type XY } from './dur-hill-building'
import { plate } from './gso-woolworth'
import type { Pt } from './lettering'
import type { V3 } from './mesh'
import { finish } from './palette'

const X = 3.93, Y = 2.77, EAVE = 6.7, RIDGE = 9.4
const box = (u0: number, u1: number, v0: number, v1: number): XY[] => [[u0, v0], [u1, v0], [u1, v1], [u0, v1]]

function build(D: boolean) {
  const base = {
    board: finish('cream-clapboard', 0xe6e2d6), brick: finish('old-brick', 0xa56b57), shingle: finish('weathered-shingle', 0x8b8a88),
    window: { name: 'window', color: 0x5d6970, roughness: 0.35 }, door: finish('dark-red-door', 0x7c4d48), shade: finish('board-shadow', 0xc6c2b8),
  }
  const k = new Kit(D ? { ...base, stone: finish('field-stone', 0xa39c92) } : base, 'board', D)
  if (!D) k.parts.stone = k.parts.shade
  const P = k.parts, B = 0.45, SILL = 0.95
  const N = k.wall([X, Y], [-X, Y]), S = k.wall([-X, -Y], [X, -Y]), E = k.wall([X, -Y], [X, Y]), W = k.wall([-X, Y], [-X, -Y])
  const gable = (w: Wall) => plate(P.board, w, [[0, EAVE], [w.L, EAVE], [w.L, 6.9], [w.L / 2, RIDGE - 0.1], [0, 6.9]], 0)
  for (const w of [N, S, E, W]) { w.rect('stone', 0, w.L, B, SILL, -0.04); w.rect('board', 0, w.L, SILL, EAVE) }
  gable(E); gable(W)
  /** Laps of the boards as thin shadow lines, broken at the openings. */
  const laps = (w: Wall, holes: [number, number, number, number][], top = EAVE) => {
    if (!D) return
    for (let z = SILL + 0.45; z < top - 0.1; z += 0.45) {
      const m = z > EAVE ? ((z - EAVE) / (RIDGE - EAVE)) * (w.L / 2) + 0.1 : 0; let at = m
      for (const [a, b, z0, z1] of [...holes].sort((p, q) => p[0] - q[0])) if (z > z0 - 0.1 && z < z1 + 0.15) { if (a - 0.12 > at) w.rect('shade', at, a - 0.12, z - 0.02, z + 0.02, 0.008); at = b + 0.12 }
      if (w.L - m > at) w.rect('shade', at, w.L - m, z - 0.02, z + 0.02, 0.008)
    }
  }
  const sash = (w: Wall, a: number, b: number, z0: number, z1: number, rows = 2, cols = 3) => {
    if (D) w.block('board', a - 0.12, b + 0.12, z0 - 0.1, z1 + 0.13, 0, 0.06, true); else w.rect('shade', a - 0.1, b + 0.1, z0 - 0.1, z1 + 0.1, 0.02)
    w.rect('window', a, b, z0, z1, D ? 0.07 : 0.04)
    if (!D) return
    for (let i = 1; i < cols; i++) { const s = a + ((b - a) * i) / cols; w.rect('board', s - 0.02, s + 0.02, z0, z1, 0.08) }
    for (let i = 1; i < rows; i++) { const z = z0 + ((z1 - z0) * i) / rows, h = 0.03; w.rect('board', a, b, z - h, z + h, 0.08) }
  }
  const door = (w: Wall, a: number, b: number, z0: number, z1: number) => {
    if (D) w.block('board', a - 0.12, b + 0.12, z0, z1 + 0.13, 0, 0.06); w.rect('door', a, b, z0, z1, D ? 0.07 : 0.04)
    if (D) for (const q of [0.1, 0.56]) for (const d of [0.38, 0.76, 0.94]) w.rect('shade', a + q * (b - a), a + (q + 0.34) * (b - a), z0 + d * (z1 - z0), z0 + d * (z1 - z0) + 0.015, 0.075)
  }
  // North front, seen on two photos; s runs from the east corner.
  const n: [number, number, number, number][] = [[1.76, 2.42, 4.95, 6.14], [5.47, 6.09, 4.95, 6.14], [1.52, 2.14, 2.18, 3.49], [5.72, 6.34, 2.18, 3.49]], nd: [number, number, number, number] = [3.44, 4.3, 1.4, 3.34]
  for (const o of n) sash(N, ...o); door(N, ...nd); laps(N, [...n, nd])
  // South side.
  const q: [number, number, number, number][] = [[1.7, 2.3, 5.1, 6.22], [5.45, 6.05, 5.1, 6.22], [1.42, 2.0, 2.0, 3.2]], sd: [number, number, number, number] = [3.5, 4.3, 1.15, 3.2], vent: [number, number, number, number] = [6.2, 6.65, 1.65, 2.1]
  for (const o of q) sash(S, ...o); door(S, ...sd); S.rect('shade', vent[0], vent[1], vent[2], vent[3], 0.03); laps(S, [...q, sd, vent])
  // Chimney gables; the east one, not photographed close up, repeats the west.
  for (const w of [W, E]) {
    const c = w.L / 2
    for (const e of [-1, 1]) sash(w, c + e * 0.9 - 0.25, c + e * 0.9 + 0.25, 7.5, 8.18, 2, 2)
    laps(w, [[c - 1.15, c + 1.15, 7.5, 8.18], [c - 0.92, c + 0.92, 0, 7.4]], 9)
    const b = (h: number, z: number, d: number): V3[] => [w.p(c - h, z, -0.05), w.p(c - h, z, d), w.p(c + h, z, d), w.p(c + h, z, -0.05)]
    P.brick.loft([b(0.92, B, 0.55), b(0.92, 5.8, 0.55), b(0.54, 6.75, 0.5), b(0.54, 10.2, 0.5)])
    const cap = (h: number, z: number) => [w.p(c - h, z, -0.05 - (h - 0.54)), w.p(c - h, z, 0.5 + h - 0.54), w.p(c + h, z, 0.5 + h - 0.54), w.p(c + h, z, -0.05 - (h - 0.54))]
    P.brick.loft([cap(0.54, 10.1), cap(0.61, 10.22), cap(0.61, 10.45)]); P.brick.cap(cap(0.61, 10.45), true)
  }
  if (D) {
    // Cellar hatch against the west chimney.
    const c = W.L / 2 + 0.92; W.block('board', c, c + 0.8, B, 2.2, 0, 0.5); const p = (s: number, z: number, d: number) => W.p(s, z, d); P.shingle.quad(p(c, 2.2, 0.6), p(c + 0.95, 2.2, 0.6), p(c + 0.95, 2.55, 0), p(c, 2.55, 0)); P.board.tri(p(c + 0.8, 2.2, 0.5), p(c + 0.8, 2.2, 0), p(c + 0.8, 2.5, 0))
  }
  // Roof: two shingled slopes with their edges and soffits, and boxed eaves.
  const slope = (a: V3, b: V3, c: V3, d: V3, t: number) => {
    const f = [a, b, c, d], lo = f.map(([x, y, z]): V3 => [x, y, z - t]); P.shingle.quad(a, b, c, d); P.board.quad(lo[3], lo[2], lo[1], lo[0]); f.forEach((p, i) => P.shingle.quad(lo[i], lo[(i + 1) % 4], f[(i + 1) % 4], p))
  }
  const o = 0.12, y = Y + 0.32, z = EAVE + 0.03
  slope([-X - o, -y, z], [X + o, -y, z], [X + o, 0, RIDGE], [-X - o, 0, RIDGE], 0.1); slope([X + o, y, z], [-X - o, y, z], [-X - o, 0, RIDGE], [X + o, 0, RIDGE], 0.1)
  N.block('board', 0, N.L, EAVE - 0.33, EAVE - 0.06, 0, 0.26, true); S.block('board', 0, S.L, EAVE - 0.33, EAVE - 0.06, 0, 0.26, true)
  // Porch: a gable on four square posts over a low floor.
  const D0 = 1.73, H = 1.8, pw = N.out(D0), c = X, top = 3.78, peak = 5.2
  k.box(box(-H - 0.1, H + 0.1, Y, Y + D0 + 0.1), B, 1.15, 'board', 'shade'); if (D) k.box(box(-0.75, 0.75, Y + D0 + 0.1, Y + D0 + 0.55), B, 0.85, 'stone')
  for (const e of [-1, 1]) { k.box(box(e * (H - 0.08) - 0.08, e * (H - 0.08) + 0.08, Y + D0 - 0.16, Y + D0), 1.15, top - 0.18, 'board'); if (D) k.box(box(e * (H - 0.08) - 0.08, e * (H - 0.08) + 0.08, Y, Y + 0.1), 1.15, top - 0.18, 'board') }
  k.box(box(-H, H, Y, Y + D0), top - 0.18, top, 'board', 'board', true); plate(P.board, pw, ([[c - H, top], [c + H, top], [c, peak - 0.12]] as Pt[]), 0.0)
  for (const e of [1, -1]) { const a: V3 = [e * (H + 0.22), Y + D0 + 0.15, top - 0.12], b: V3 = [0, Y + D0 + 0.15, peak], b0: V3 = [0, Y, peak], a0: V3 = [e * (H + 0.22), Y, top - 0.12]; if (e > 0) slope(a, b, b0, a0, 0.08); else slope(a0, b0, b, a, 0.08) }
  for (const p of new Set(Object.values(P))) for (let i = 1; i < p.pos.length; i += 3) p.pos[i] -= B
  return k
}

if (import.meta.main) for (const d of [false, true]) await build(d).write('gso-mcnairy-house', `gso-mcnairy-house${d ? '.detail' : ''}.glb`, 0, 0)
