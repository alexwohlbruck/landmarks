/**
 * San Francisco International Airport (SFO): Harvey Milk Terminal 1 with
 * Boarding Areas B and C — the terminal rebuilt in phases 2019-2024
 * (Boarding Area B 2019-2021, the headhouse and its north link to C
 * 2021-2024) and the older Boarding Area C pier it joins — procedural,
 * CC0-1.0, no textures.
 *
 *   bun generators/sf-sfo-terminal-1.ts
 *
 * Writes models/sf-sfo-terminal-1.glb (low) and .detail.glb (finer
 * glazing with mullions, transoms, every jet-bridge leg with its rotunda,
 * post and cab). Also the SFO kit (colours, levels cut from the OSM
 * outline, robust line splitting for concave outlines, curtain walls,
 * canopies, vaults, solar arrays, jet bridges) that sf-sfo-terminal-2 and
 * sf-sfo-terminal-3 import; importing this file builds nothing.
 *
 * Map frame: x east, y north, z up, metres, bearing 0 (the complex has no
 * one axis: B runs 205 deg, C 117 deg, the headhouse is an arc). Anchor
 * -122.3849, 37.6138: the area centroid of the outline (relation
 * 17538425, which already wraps Boarding Area C).
 *
 * y = 0 is the ground: apron and lower road are level within a metre
 * (Mapterhorn 0.2-1.9 m across the site; terrain check ok).
 *
 * Boarding Area C: folded in. OSM's T1 multipolygon (outer ways 26788172
 * and 1278226546) runs round C, and way/941702166 is a building:part
 * inside it; the lidar and the 2026 aerial show C joined wall to wall to
 * the new north link of the headhouse, and SFO counts C as part of T1. So
 * sf-sfo-boarding-area-c is not a separate model.
 *
 * Identity (photos, aerials): a long flat-roofed headhouse curving along
 * the departures road under rows of solar panels, its road front a tall
 * sage-grey fritted glass wall over the curb canopy; Boarding Area B
 * running south-south-west from it with a kink, a raised clerestory spine
 * near the head, glazed gate rooms over a pale apron level and two short
 * gate arms on its west side; Boarding Area C east-south-east under a
 * shallow vault with a dark crest skylight; jet bridges all round.
 *
 * Evidence
 * - OSM: relation/17538425 (Harvey Milk Terminal 1, height 20, 4 levels;
 *   outer ways 26788172 and 1278226546), way/941702166 (Boarding Area C,
 *   building:part), way/1071760352 (building:part inside the outline);
 *   37 aeroway=jet_bridge ways (drawn, not replaced).
 * - Lidar: USGS 3DEP CA_CaliforniaGaps_3_B23 (2023 work unit; the
 *   finished headhouse, its north link and B are in it), 1 m grid, read in
 *   this frame: headhouse and B main roof 18 m; B's spine 22.5 for 110 m
 *   from the head; B's east (apron) band and its west edge 13; a 6 m strip
 *   along B's west side between the gate arms, the arms themselves 8-9;
 *   C: eaves 12-13, crest 17-17.5, the link 18 with a row of 21 m roof
 *   lanterns; plant rooms 20.5-24.
 * - Photos (Wikimedia Commons, EVIDENCE):
 *   San_Francisco_International_Airport_aerial_view,_Sept._2026_-_01.jpg,
 *     SounderBruce, CC BY-SA 4.0 (the whole airport from the north, high:
 *     the solar rows over the headhouse and B, C beside the tower);
 *   2025-08-12_09_08_29_The_front_of_Harvey_Milk_Terminal_1_viewed_from_AirTrain_SFO...jpg,
 *     Famartin, CC BY-SA 4.0 (the road front: tall fritted glass in two
 *     tiers of big panels, the thin canopy over the curb);
 *   Aerial_view_of_San_Francisco_International_Airport_dllu.jpg, Daniel
 *     L. Lu, CC BY-SA 4.0 (2018, from the west: B newly built, C);
 *   Terminal_1_AirTrain_station_from_Terminal_3,_August_2018.JPG,
 *     Pi.1415926535, CC BY-SA 3.0 (the landside from across the loop).
 *   USGS NAIP for the plan (it predates the north link).
 * - Colours: roof pale membrane with darker grey patches (the gate-level
 *   bands, B's spine, the north link), solar arrays dark blue-grey as broad
 *   fields, walls light grey panel, airside glass grey-blue, the road
 *   front's glass sage grey-green with bold silver fins (Famartin),
 *   fascias, canopy and jet bridges silver-white (about 4 m wide, cab box
 *   at the aircraft end).
 *
 * Estimated: the front: curb glass to 6 m, canopy band at 6.4 m, 6 m deep,
 *   the sage glass wall 7.6-17.2 m with fins every 8 m
 *   (scaled from Famartin's photo against the 18 m roof); glazing on
 *   the airside walls (no close licensed airside photo of T1); jet-bridge
 *   floor 4.6 m; C's vault as a parabola through the lidar eaves and
 *   crest; solar rows placed as broad fields with service gaps, following
 *   the aerials' layout, not panel by panel.
 * Left out: the AirTrain station and its bridges (way/1167439555), the
 *   elevated roads, the roof's small vents.
 * Doubts: the airside walls are drawn from aerials and the lidar only;
 *   the C pier's own facade is generic glazing.
 */
import { Part, type V3, type MaterialSpec } from './mesh'
import { finish, windowVariant } from './palette'
import { clean, cap, walls, area, lathe, type XY } from './clt-terminal'
import { panelRow, mullions, bandRow, len2, writeModel } from './la-lax-tom-bradley-terminal'

export type { XY }

// ---------------------------------------------------------------------------
// The SFO kit (shared by sf-sfo-terminal-2 and sf-sfo-terminal-3)

export const SFO = {
  /** Walls: light grey metal panel (aerials, KSFO3/4), pulled a step darker than the roofs. */
  wall: finish('sfo-wall', 0xbec3c6),
  /** Airside glass: grey-blue, darker than the walls (lit at night). */
  window: windowVariant(2, 0x6f899c),
  /** Landside front glass: overridden per terminal (T1's sage frit). */
  front: windowVariant(3, 0x7f97a6),
  /** Flat roofs: pale membrane (aerials); darker patches use the wall grey. */
  roof: finish('sfo-roof', 0xd0d3d2),
  /** Fascias, fins, canopies and the jet bridges: silver-white metal. */
  trim: finish('sfo-trim', 0xe4e8ea),
  /** Rooftop solar arrays: dark blue-grey (aerials). */
  solar: finish('sfo-solar', 0x4d5a6a, 0.5),
}

export type Parts = { wall: Part; win: Part; front: Part; roof: Part; trim: Part; solar: Part }
export const newParts = (): Parts => ({ wall: new Part(), win: new Part(), front: new Part(), roof: new Part(), trim: new Part(), solar: new Part() })
export const materials = (P: Parts, m: Partial<Record<keyof Parts, MaterialSpec>> = {}): Array<{ part: Part; material: MaterialSpec }> => [
  { part: P.wall, material: m.wall ?? SFO.wall },
  { part: P.win, material: m.win ?? SFO.window },
  { part: P.front, material: m.front ?? SFO.front },
  { part: P.roof, material: m.roof ?? SFO.roof },
  { part: P.trim, material: m.trim ?? SFO.trim },
  { part: P.solar, material: m.solar ?? SFO.solar },
]

/** An oriented rectangle `w` wide about the axis a->b, counter-clockwise. */
export function strip(a: XY, b: XY, w: number, ext = 0): XY[] {
  const L = len2(a, b), u: XY = [(b[0] - a[0]) / L, (b[1] - a[1]) / L], n: XY = [-u[1] * w / 2, u[0] * w / 2]
  const A: XY = [a[0] - u[0] * ext, a[1] - u[1] * ext], B: XY = [b[0] + u[0] * ext, b[1] + u[1] * ext]
  const r: XY[] = [[A[0] - n[0], A[1] - n[1]], [B[0] - n[0], B[1] - n[1]], [B[0] + n[0], B[1] + n[1]], [A[0] + n[0], A[1] + n[1]]]
  return area(r) < 0 ? r.reverse() : r
}

/**
 * The parts of a simple ring left of the line a->b, each its own simple
 * ring (a concave ring cut by a line can fall into several pieces; plain
 * Sutherland-Hodgman would join them by zero-width bridges, which ear
 * clipping then fills with stray triangles).
 */
export function splitLeft(r: XY[], a: XY, b: XY): XY[][] {
  const L = len2(a, b), u: XY = [(b[0] - a[0]) / L, (b[1] - a[1]) / L]
  const f = (p: XY) => { const v = u[0] * (p[1] - a[1]) - u[1] * (p[0] - a[0]); return Math.abs(v) < 1e-7 ? 1e-7 : v } // > 0: left
  const t = (p: XY) => u[0] * (p[0] - a[0]) + u[1] * (p[1] - a[1])
  type V = { p: XY; left: boolean; x?: number; pair?: number; exit?: boolean }
  const V: V[] = []
  for (let i = 0; i < r.length; i++) {
    const p = r[i], q = r[(i + 1) % r.length], fp = f(p), fq = f(q)
    V.push({ p, left: fp > 0 })
    if ((fp > 0) !== (fq > 0)) {
      const k = fp / (fp - fq), c: XY = [p[0] + (q[0] - p[0]) * k, p[1] + (q[1] - p[1]) * k]
      V.push({ p: c, left: false, x: t(c), exit: fp > 0 })
    }
  }
  const xs = V.map((v, i) => i).filter((i) => V[i].x !== undefined).sort((i, j) => V[i].x! - V[j].x!)
  if (!xs.length) return V.every((v) => v.left) ? [r.slice()] : []
  for (let k = 0; k + 1 < xs.length; k += 2) { V[xs[k]].pair = xs[k + 1]; V[xs[k + 1]].pair = xs[k] }
  const seen = new Set<number>(), out: XY[][] = []
  for (let s = 0; s < V.length; s++) {
    if (!V[s].left || seen.has(s)) continue
    const ring: XY[] = []
    let i = s, guard = 0
    while (guard++ < 4 * V.length) {
      if (V[i].left) { if (seen.has(i)) break; seen.add(i) }
      ring.push(V[i].p)
      if (V[i].exit && V[i].pair !== undefined) { i = V[i].pair!; ring.push(V[i].p) }
      i = (i + 1) % V.length
    }
    if (ring.length >= 3 && Math.abs(area(ring)) > 0.5) out.push(ring)
  }
  return out
}

/** A ring clipped to a convex polygon: zero or more pieces. */
export function clipConvex(r: XY[], poly: XY[]): XY[][] {
  const p = area(poly) < 0 ? poly.slice().reverse() : poly
  let out = [r]
  for (let i = 0; i < p.length && out.length; i++) out = out.flatMap((q) => splitLeft(q, p[i], p[(i + 1) % p.length]))
  return out
}

/** Whether the edge a-b lies along the open polyline `line` (within tol). */
export const along = (line: XY[], tol = 0.6) => (a: XY, b: XY) => {
  const m: XY = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]
  for (let i = 0; i < line.length - 1; i++) if (distRing(m, [line[i], line[i + 1]]) < tol) return true
  return false
}

/**
 * The landside glass wall along an open polyline (outside to the right):
 * one continuous sheet of the front glass from z0 to z1, divided into broad
 * vertical panels by bold fins (0.6 m wide, standing 0.9 m proud) every
 * `fin` metres along the whole run, a sill and head band in trim.
 */
export function glassWall(P: Parts, line: XY[], z0: number, z1: number, detail: boolean, fin = 9) {
  const cum = [0]; for (let i = 1; i < line.length; i++) cum.push(cum[i - 1] + len2(line[i - 1], line[i]))
  for (let i = 0; i < line.length - 1; i++) {
    const a = line[i], b = line[i + 1], L = len2(a, b)
    if (L < 0.2) continue
    const n: XY = [(b[1] - a[1]) / L, -(b[0] - a[0]) / L], o = 0.08
    P.front.quad([a[0] + n[0] * o, a[1] + n[1] * o, z0], [b[0] + n[0] * o, b[1] + n[1] * o, z0], [b[0] + n[0] * o, b[1] + n[1] * o, z1], [a[0] + n[0] * o, a[1] + n[1] * o, z1])
    bandRow(P.trim, a, b, z1, z1 + 0.6, 0.25); bandRow(P.trim, a, b, z0 - 0.4, z0, 0.25)
  }
  const step = detail ? fin / 2 : fin
  for (let s = step / 2; s < cum.at(-1)!; s += step) {
    let i = 1; while (i < line.length - 1 && cum[i] < s) i++
    const a = line[i - 1], b = line[i], L = len2(a, b), t = (s - cum[i - 1]) / L
    const u: XY = [(b[0] - a[0]) / L, (b[1] - a[1]) / L], n: XY = [u[1], -u[0]], c: XY = [a[0] + u[0] * L * t, a[1] + u[1] * L * t]
    const r: XY[] = [[c[0] - u[0] * 0.3, c[1] - u[1] * 0.3], [c[0] + u[0] * 0.3, c[1] + u[1] * 0.3], [c[0] + u[0] * 0.3 + n[0] * 0.9, c[1] + u[1] * 0.3 + n[1] * 0.9], [c[0] - u[0] * 0.3 + n[0] * 0.9, c[1] - u[1] * 0.3 + n[1] * 0.9]]
    const q = area(r) < 0 ? r.reverse() : r
    walls(P.trim, q, z0 - 0.4, z1 + 0.6); cap(P.trim, q, z1 + 0.6)
  }
}

/** Glass below the canopy (the curb-level entrance front): broad dark panels on piers. */
export function curbGlass(P: Parts, line: XY[], z0: number, z1: number, detail: boolean) {
  for (let i = 0; i < line.length - 1; i++) {
    const a = line[i], b = line[i + 1], L = len2(a, b)
    if (L < 1) continue
    panelRow(P.win, a, b, z0, z1, { bay: detail ? 6 : 12, gap: 1.0, end: 0.3, out: 0.07 })
  }
}

/** Distance from p to the nearest edge of a ring. */
export function distRing(p: XY, r: XY[]) {
  let d = Infinity
  for (let i = 0; i < r.length; i++) {
    const a = r[i], b = r[(i + 1) % r.length], L2 = (b[0] - a[0]) ** 2 + (b[1] - a[1]) ** 2 || 1
    const t = Math.max(0, Math.min(1, ((p[0] - a[0]) * (b[0] - a[0]) + (p[1] - a[1]) * (b[1] - a[1])) / L2))
    d = Math.min(d, Math.hypot(p[0] - a[0] - t * (b[0] - a[0]), p[1] - a[1] - t * (b[1] - a[1])))
  }
  return d
}

/**
 * A flat-roofed mass: the outline (clipped to the convex `poly`, if given)
 * from z0 to z1, a pale fascia round its top, its roof, and glazing on
 * every wall long enough: broad panels between piers, from `glaze[0]` to
 * `glaze[1]` (default: the gate level over the apron for a mass standing
 * on the ground, a clerestory for a raised one). `skip` leaves a wall plain.
 */
export type Mass = { poly?: XY[]; z0?: number; z1: number; glaze?: [number, number] | null; bay?: number; skip?: (a: XY, b: XY) => boolean; fascia?: number; roof?: 'roof' | 'trim' | 'solar' }
export function mass(P: Parts, outline: XY[], m: Mass, detail: boolean): XY[] {
  const q = clean(m.poly ? clipConvex(outline, m.poly)[0] ?? [] : outline, 0.3)
  if (q.length < 3 || Math.abs(area(q)) < 4) return q
  const z0 = m.z0 ?? 0, z1 = m.z1
  walls(P.wall, q, z0, z1)
  cap(P[m.roof ?? 'roof'], q, z1)
  const g = m.glaze === undefined ? (z0 < 1 ? [5.6, Math.min(z1 - 2.2, 14.5)] as [number, number] : [z0 + 0.9, z1 - 1.3] as [number, number]) : m.glaze
  const fz = m.fascia ?? 1.0
  for (let i = 0; i < q.length; i++) {
    const a = q[i], b = q[(i + 1) % q.length], L = len2(a, b)
    if (L < 1.5) continue
    if (fz > 0) bandRow(P.trim, a, b, z1 - fz, z1, 0.1)
    if (!g || g[1] - g[0] < 1.8 || L < (detail ? 6 : 9) || m.skip?.(a, b)) continue
    const bay = (m.bay ?? 9) * (detail ? 0.66 : 1)
    panelRow(P.win, a, b, g[0], g[1], { bay, gap: 1.3, end: 0.9 })
    if (detail) mullions(P.trim, a, b, g[0], g[1], 2.6, 0.14, 0.1)
  }
  return q
}

/** A ring minus a convex polygon, in pieces. */
export function minusConvex(r: XY[], poly: XY[]): XY[][] {
  const p = area(poly) < 0 ? poly.slice().reverse() : poly
  const out: XY[][] = []
  let rest = [r]
  for (let i = 0; i < p.length && rest.length; i++) {
    const a = p[i], b = p[(i + 1) % p.length]
    out.push(...rest.flatMap((q) => splitLeft(q, b, a)))
    rest = rest.flatMap((q) => splitLeft(q, a, b))
  }
  return out
}
/** Pieces minus several convex polygons. */
export const subtract = (pieces: XY[][], polys: XY[][]) => polys.reduce((ps, poly) => ps.flatMap((p) => minusConvex(p, poly)), pieces)

/**
 * One roof level: pieces of the outline (a partition, each a simple ring)
 * from z0 to z1. Walls between two pieces of the same level are left out;
 * every other wall gets a pale fascia at its top and, if long enough, a
 * band of broad glass panels between piers (default: z0 + 0.8 to z1 - 1.2,
 * none on a level under 3.5 m tall).
 */
export type Level = { pieces: XY[][]; z0: number; z1: number; glaze?: [number, number] | null; roof?: keyof Parts; fascia?: number; bay?: number; minGlaze?: number; skip?: (a: XY, b: XY) => boolean }
export function level(P: Parts, lv: Level, detail: boolean) {
  const ps = lv.pieces.map((p) => clean(p, detail ? 0.25 : 0.7)).filter((p) => p.length >= 3 && Math.abs(area(p)) > 3)
  const g = lv.glaze !== undefined ? lv.glaze : lv.z1 - lv.z0 >= 3.5 ? [lv.z0 + 0.45, lv.z1 - 0.75] as [number, number] : null
  const fz = lv.fascia ?? 0.6, bay = (lv.bay ?? 12) * (detail ? 0.5 : 1)
  for (const q of ps) {
    cap(P[lv.roof ?? 'roof'], q, lv.z1)
    for (let i = 0; i < q.length; i++) {
      const a = q[i], b = q[(i + 1) % q.length], L = len2(a, b)
      if (L < 0.05) continue
      const n: XY = [(b[1] - a[1]) / L, -(b[0] - a[0]) / L], m: XY = [(a[0] + b[0]) / 2 + n[0] * 0.5, (a[1] + b[1]) / 2 + n[1] * 0.5]
      if (ps.some((o) => o !== q && inside(m, o))) continue
      P.wall.quad([a[0], a[1], lv.z0], [b[0], b[1], lv.z0], [b[0], b[1], lv.z1], [a[0], a[1], lv.z1])
      const sk = lv.skip?.(a, b) ?? false
      if (fz > 0 && L > 1 && !sk) bandRow(P.trim, a, b, lv.z1 - fz, lv.z1, 0.1)
      if (!g || sk || L < (lv.minGlaze ?? (detail ? 5 : 7))) continue
      panelRow(P.win, a, b, g[0], g[1], { bay, gap: detail ? 1.0 : 1.8, end: 0.9 })
    }
  }
  return ps
}

/** A frame along an edge: P(s, d) = o + u s + w d, w = u turned left (inward on a counter-clockwise ring's edge). */
export function frame(o: XY, to: XY) {
  const L = len2(o, to), u: XY = [(to[0] - o[0]) / L, (to[1] - o[1]) / L], w: XY = [-u[1], u[0]]
  const P = (s: number, d: number): XY => [o[0] + u[0] * s + w[0] * d, o[1] + u[1] * s + w[1] * d]
  const quad = (s0: number, s1: number, d0: number, d1: number): XY[] => [P(s0, d0), P(s1, d0), P(s1, d1), P(s0, d1)]
  return { P, quad, u, w, L }
}

/**
 * A shallow vault over the frame's band s0..s1, d0..d1 (crest along the
 * middle), from eaves at z0 to the crest at z1, gable ends closed; the
 * `sky` middle share of it dark glass (a crest skylight).
 */
export function vaultRoof(P: Parts, f: ReturnType<typeof frame>, s0: number, s1: number, d0: number, d1: number, z0: number, z1: number, detail: boolean, sky = 0.25) {
  const n = detail ? 12 : 6, dm = (d0 + d1) / 2, hw = (d1 - d0) / 2
  const z = (d: number) => z0 + (z1 - z0) * (1 - ((d - dm) / hw) ** 2)
  const ds = Array.from({ length: n + 1 }, (_, i) => d0 + ((d1 - d0) * i) / n)
  for (let i = 0; i < n; i++) {
    const da = ds[i], db = ds[i + 1], A = f.P(s0, da), B = f.P(s1, da), C = f.P(s1, db), D = f.P(s0, db)
    const part = Math.abs((da + db) / 2 - dm) < hw * sky ? P.solar : P.roof
    const nrm = (d: number): V3 => { const k = (-2 * (z1 - z0) * (d - dm)) / (hw * hw); const l = Math.hypot(k, 1); return [(-k * f.w[0]) / l, (-k * f.w[1]) / l, 1 / l] }
    part.tri([A[0], A[1], z(da)], [B[0], B[1], z(da)], [C[0], C[1], z(db)], undefined, undefined, undefined, [nrm(da), nrm(da), nrm(db)])
    part.tri([A[0], A[1], z(da)], [C[0], C[1], z(db)], [D[0], D[1], z(db)], undefined, undefined, undefined, [nrm(da), nrm(db), nrm(db)])
    // gable ends
    P.wall.tri([A[0], A[1], z0], [D[0], D[1], z0], [D[0], D[1], z(db)]); P.wall.tri([A[0], A[1], z0], [D[0], D[1], z(db)], [A[0], A[1], z(da)])
    P.wall.tri([B[0], B[1], z0], [C[0], C[1], z(db)], [C[0], C[1], z0]); P.wall.tri([B[0], B[1], z0], [B[0], B[1], z(da)], [C[0], C[1], z(db)])
  }
}

/** A plain box on a roof (plant rooms, stair and lift cores). */
export function plant(P: Parts, r: XY[], z0: number, z1: number, top: 'roof' | 'trim' = 'roof') {
  const q = clean(r, 0.1)
  walls(P.wall, q, z0, z1); cap(P[top], q, z1)
}

/**
 * Solar arrays on a roof at z along the axis a->b, `w` wide: broad slabs
 * `len` long with service gaps between them (the aerials' grouped panel
 * fields), each kept inside `within` by `margin`.
 */
export function solar(P: Parts, a: XY, b: XY, w: number, z: number, within: XY[], o: { len?: number; gap?: number; margin?: number } = {}) {
  const len = o.len ?? 14, gap = o.gap ?? 3, margin = o.margin ?? 1.5
  const L = len2(a, b), k = Math.max(1, Math.round((L + gap) / (len + gap))), sl = (L - (k - 1) * gap) / k
  const u: XY = [(b[0] - a[0]) / L, (b[1] - a[1]) / L]
  for (let i = 0; i < k; i++) {
    const s0 = i * (sl + gap), s1 = s0 + sl
    const A: XY = [a[0] + u[0] * s0, a[1] + u[1] * s0], B: XY = [a[0] + u[0] * s1, a[1] + u[1] * s1]
    const r = strip(A, B, w)
    if (r.some((p) => !inside(p, within) || distRing(p, within) < margin)) continue
    walls(P.solar, r, z, z + 0.45); cap(P.solar, r, z + 0.45)
  }
}

/** Solar slabs along a polyline offset `d` to its left, `len` long with `gap` between. */
export function solarPath(P: Parts, line: XY[], d: number, w: number, z: number, within: XY[], o: { len?: number; gap?: number; margin?: number } = {}) {
  const len = o.len ?? 13, gap = o.gap ?? 3, margin = o.margin ?? 1.5
  const off = line.map((p, i) => {
    const a = line[Math.max(0, i - 1)], b = line[Math.min(line.length - 1, i + 1)], L = len2(a, b)
    return [p[0] - ((b[1] - a[1]) / L) * d, p[1] + ((b[0] - a[0]) / L) * d] as XY
  })
  const cum = [0]; for (let i = 1; i < off.length; i++) cum.push(cum[i - 1] + len2(off[i - 1], off[i]))
  const at = (s: number): XY => { let i = 1; while (i < off.length - 1 && cum[i] < s) i++; const t = (s - cum[i - 1]) / (cum[i] - cum[i - 1] || 1); return [off[i - 1][0] + (off[i][0] - off[i - 1][0]) * t, off[i - 1][1] + (off[i][1] - off[i - 1][1]) * t] }
  for (let s = gap; s + len <= cum.at(-1)!; s += len + gap) {
    const A = at(s), B = at(s + len), r = strip(A, B, w)
    if (r.some((p) => !inside(p, within) || distRing(p, within) < margin)) continue
    walls(P.solar, r, z, z + 0.45); cap(P.solar, r, z + 0.45)
  }
}

export function inside(p: XY, r: XY[]) {
  let c = false
  for (let i = 0, j = r.length - 1; i < r.length; j = i++) {
    const a = r[i], b = r[j]
    if ((a[1] > p[1]) !== (b[1] > p[1]) && p[0] < ((b[0] - a[0]) * (p[1] - a[1])) / (b[1] - a[1]) + a[0]) c = !c
  }
  return c
}

/**
 * A landside canopy: a slab `d` deep out from the line a->b (to its right),
 * at z, on posts (every 18 m; 9 m in detail).
 */
export function canopy(P: Parts, line: XY[], d: number, z: number, detail: boolean, t = 0.7, posts = true) {
  for (let i = 0; i < line.length - 1; i++) {
    const a = line[i], b = line[i + 1], L = len2(a, b)
    const u: XY = [(b[0] - a[0]) / L, (b[1] - a[1]) / L], n: XY = [u[1], -u[0]]
    const r: XY[] = [a, [a[0] + n[0] * d, a[1] + n[1] * d], [b[0] + n[0] * d, b[1] + n[1] * d], b]
    const q = area(r) < 0 ? r.slice().reverse() : r
    walls(P.trim, q, z, z + t); cap(P.trim, q, z + t); cap(P.trim, q, z, false)
    if (!posts) continue
    const step = detail ? 9 : 18, k = Math.max(1, Math.round(L / step))
    for (let j = 0; j <= k; j++) {
      if (!detail && j % 1) continue
      const s = (L * j) / k, c: XY = [a[0] + u[0] * s + n[0] * (d - 1.2), a[1] + u[1] * s + n[1] * (d - 1.2)]
      walls(P.trim, strip([c[0] - u[0] * 0.25, c[1] - u[1] * 0.25], [c[0] + u[0] * 0.25, c[1] + u[1] * 0.25], 0.5), 0, z)
    }
  }
}

/**
 * Jet bridges along OSM aeroway=jet_bridge lines (building end first),
 * floor at z over the apron (y = 0). Low: one box per bridge, building to
 * aircraft. Detail: each leg, round rotundas on posts at the bends, the
 * drive column and the cab at the aircraft end.
 */
export function jetBridges(p: Part, lines: XY[][], z: number, detail: boolean, W = 4.0, H = 3.8) {
  const leg = (a: XY, b: XY, w: number, h: number, zz: number, bottom: boolean) => {
    const L = len2(a, b); if (L < 0.8) return
    const r = strip(a, b, w)
    walls(p, r, zz, zz + h); cap(p, r, zz + h); if (bottom) cap(p, r, zz, false)
  }
  const post = (c: XY, z1: number, s = 0.5) => walls(p, strip([c[0] - s, c[1]], [c[0] + s, c[1]], 2 * s), 0, z1)
  for (const l of lines) {
    const L = l.slice(1).reduce((s, q, i) => s + len2(l[i], q), 0)
    if (L > 60 || L < 4) continue
    const a = l.at(-2)!, b = l.at(-1)!, Lb = len2(a, b), u: XY = [(b[0] - a[0]) / Lb, (b[1] - a[1]) / Lb]
    const cabA: XY = [b[0] - u[0] * 3.2, b[1] - u[1] * 3.2], cabB: XY = [b[0] + u[0] * 0.5, b[1] + u[1] * 0.5]
    if (!detail) {
      leg(l[0], cabA, W, H, z, true)
      leg(cabA, cabB, 5.2, H + 0.8, z - 0.4, true)
      post([b[0] - u[0] * 6, b[1] - u[1] * 6], z, 0.6)
      continue
    }
    for (let i = 0; i < l.length - 2; i++) leg(l[i], l[i + 1], W, H, z, true)
    leg(a, cabA, W, H, z, true)
    for (let i = 1; i < l.length - 1; i++) {
      lathe(p, l[i][0], l[i][1], [[0.01, z - 0.2], [2.9, z - 0.2], [2.9, z + H + 0.2], [0.01, z + H + 0.2]], 12)
      post(l[i], z - 0.2, 0.7)
    }
    leg(cabA, cabB, 5.2, H + 0.8, z - 0.4, true)
    post([b[0] - u[0] * 6, b[1] - u[1] * 6], z, 0.6)
  }
}

/** Jet-bridge lines turned to start at the building: the end nearer any of the rings first. */
export function orient(lines: XY[][], rings: XY[][]): XY[][] {
  const d = (p: XY) => Math.min(...rings.map((r) => distRing(p, r)))
  return lines.map((l) => (d(l.at(-1)!) < d(l[0]) ? l.slice().reverse() : l))
}

export { writeModel, len2 }

// ---------------------------------------------------------------------------
// Harvey Milk Terminal 1 with Boarding Areas B and C

export const ANCHOR = { lng: -122.3849, lat: 37.6138 }
export const BEARING = 0

/** T1 */
export const T1_T1: XY[] = [[60.9, 99.3], [88.3, 151.1], [89, 152.5], [90.7, 155.6], [95.1, 153.2], [96.6, 152.5], [99.7, 150.9], [108.8, 145.9], [109.8, 145.5], [110, 146], [111.4, 145.3], [112.6, 144.6], [113.5, 146.4], [114.2, 147.8], [153.2, 127.3], [151.7, 124.4], [153.3, 123.6], [154.7, 122.9], [155.5, 124.5], [156.2, 125.7], [157.1, 125.3], [181.2, 112.6], [190.4, 107.8], [188.9, 104.9], [190.1, 104.2], [191.5, 103.5], [193.1, 106.4], [209.7, 97.4], [208.1, 94.2], [209.5, 93.5], [218.2, 88.6], [231.9, 89.9], [232.7, 91.4], [242.3, 110.6], [243, 111.9], [237, 123.2], [227.9, 127.5], [226.2, 128.4], [224.7, 125.5], [214.2, 131], [196.2, 140.4], [171.6, 153.3], [170.8, 153.7], [171.3, 154.6], [172.5, 156.7], [171, 157.5], [169.5, 158.3], [167.9, 155.3], [135.4, 172.5], [134.4, 173], [129.2, 175.7], [129.7, 176.6], [130.9, 178.9], [129.2, 179.8], [128.5, 180.1], [127.3, 180.8], [120, 184.7], [113.3, 188.4], [105.6, 192.6], [92.2, 199.1], [64.4, 213.2], [62.5, 209.7], [52.2, 215], [47.4, 206.2], [44.8, 201.5], [34.2, 181.9], [32.2, 178.3], [40.5, 173.5], [37.8, 169], [30.8, 158.2], [26.6, 152.4], [22.4, 146.3], [13.1, 135.9], [9.2, 132.1], [6.5, 129.5], [3.8, 127], [-1.5, 122.7], [-6.6, 119.2], [-13.1, 114.9], [-22.3, 109.3], [-23.9, 108.5], [-27, 106.9], [-30.1, 105.4], [-38.8, 101], [-41.8, 99.6], [-45.7, 98.3], [-46.2, 98.2], [-47.3, 98], [-48.7, 97.6], [-49.7, 97.2], [-50.9, 96.9], [-52.2, 96.5], [-53.7, 96], [-55.9, 95.4], [-57.2, 95], [-61.7, 93.7], [-70.4, 92], [-74.9, 91.3], [-85.5, 90.3], [-94.9, 89.9], [-101.9, 89.7], [-114.5, 90.7], [-117.9, 91.2], [-121.4, 91.7], [-140.3, 96.2], [-143.7, 97.3], [-147.5, 98.6], [-158.7, 103.2], [-165.4, 106.4], [-168.8, 108], [-173.9, 110.5], [-181.7, 114.3], [-183.5, 115.2], [-185.9, 116.3], [-189.5, 118], [-192.1, 113], [-200, 97.8], [-211.2, 103.6], [-219.7, 108.4], [-222.4, 103.1], [-234, 81.7], [-235.9, 78.2], [-233, 69], [-241.8, 66.3], [-239.9, 60.4], [-227.7, 64.3], [-226.1, 63.5], [-219.8, 60], [-208.7, 54.2], [-201.8, 50.8], [-178.9, 39.2], [-171.2, 36.3], [-164.4, 34.2], [-143.5, 28.2], [-136.4, 27], [-133.7, 26.5], [-116.2, 24.5], [-101.7, 16.7], [-106.1, 8.2], [-96.4, 3.2], [-88, -1.2], [-84.8, -2.9], [-82.4, 1.6], [-80.4, 5.5], [-60.5, -5.1], [-57.9, -6.5], [-28.9, -22], [-20.2, -26.6], [-9.9, -32], [-8.9, -35.3], [2.3, -71], [-10.1, -74.7], [-3.4, -96.9], [-16.9, -122.7], [-40, -110.7], [-42.9, -116.4], [-45, -120.1], [-39, -123.2], [-37.8, -123.8], [-34.5, -125.5], [-32.9, -126.3], [-25.4, -130.3], [-22, -132.1], [-60.4, -206], [-77.1, -197.3], [-84.4, -193.5], [-90, -204.3], [-85.1, -206.8], [-83.2, -207.8], [-76.6, -211.2], [-66.3, -216.4], [-86.8, -256], [-89.4, -254.6], [-90.1, -256], [-106.6, -287.4], [-109.5, -292.7], [-126.1, -324.4], [-128.1, -328.3], [-137.7, -346.4], [-131.8, -349.4], [-115.2, -358.1], [-110.7, -360.4], [-94.2, -368.9], [-88.4, -371.9], [-76.4, -348.9], [-75.6, -347.5], [-67.6, -332.3], [-62.8, -323], [-58.6, -315.2], [-56.3, -310.7], [-38.4, -276.5], [-18.8, -238.8], [-4.7, -212.6], [0.1, -203.4], [0.6, -202.4], [2.1, -199.5], [21.7, -162.2], [40.9, -125.8], [63.3, -83.1], [61.5, -77.2], [57.5, -64.3], [54.3, -54.2], [50.8, -42.9], [46.3, -28.2], [42.6, -16.6], [38.7, -3.4], [37.3, 1], [37, 1.9], [36.1, 4.9], [32.9, 15.2], [28.7, 28.7], [26.9, 34.6], [28, 36.6], [39.3, 58.3], [40, 59.6], [41.6, 62.6], [53.2, 84.8]]
/** C */
export const T1_C: XY[] = [[90.7, 155.6], [95.1, 153.2], [96.6, 152.5], [99.7, 150.9], [108.8, 145.9], [109.8, 145.5], [110, 146], [111.4, 145.3], [112.6, 144.6], [113.5, 146.4], [114.2, 147.8], [153.2, 127.3], [151.7, 124.4], [153.3, 123.6], [154.6, 122.9], [154.7, 122.9], [155.5, 124.5], [156.2, 125.7], [157.1, 125.3], [181.2, 112.6], [190.4, 107.8], [188.9, 104.9], [190.1, 104.2], [191.5, 103.5], [193.1, 106.4], [209.7, 97.4], [209.2, 96.4], [208.1, 94.2], [209.5, 93.5], [211.1, 92.7], [218.2, 88.6], [231.9, 89.9], [232.7, 91.4], [242.3, 110.6], [243, 111.9], [237, 123.2], [229.1, 126.9], [227.9, 127.5], [226.2, 128.4], [225.3, 126.6], [224.7, 125.5], [214.2, 131], [196.2, 140.4], [171.6, 153.3], [170.8, 153.7], [171.3, 154.6], [172.5, 156.7], [171, 157.5], [169.5, 158.3], [167.9, 155.3], [135.4, 172.5], [134.4, 173], [129.2, 175.7], [129.7, 176.6], [130.9, 178.9], [129.2, 179.8], [128.5, 180.1], [127.3, 180.8], [120, 184.7], [113.3, 188.4], [105.6, 192.6], [92.2, 199.1], [64.4, 213.2], [62.5, 209.7], [52.2, 215], [47.4, 206.2], [44.8, 201.5], [34.2, 181.9]]
export const T1_JB: XY[][] = [[[54.3, -54.2], [63.2, -51.8], [72.2, -49.3], [71.1, -45.8], [62.1, -49], [61.3, -46.7], [72.1, -36.7]], [[57.5, -64.3], [78.3, -57.2], [100.9, -53.3]], [[61.5, -77.2], [78.5, -72.1], [79.5, -74.7], [74.5, -76.1], [75, -78.2], [93.2, -80.7]], [[40.9, -125.8], [52.9, -132.3], [80.3, -122.2]], [[21.7, -162.2], [33.8, -168.6], [54, -162.8]], [[0.6, -202.4], [12.2, -208.4], [33, -201.1]], [[-18.8, -238.8], [-7.1, -244.9], [13, -238.6]], [[-38.4, -276.5], [-27.1, -283], [-7.7, -278.7]], [[-56.3, -310.7], [-45, -317], [-27.6, -312.5]], [[-76.4, -348.9], [-65.4, -355.9], [-52.7, -347.1]], [[-94.2, -368.9], [-98.5, -378], [-89.2, -382.4], [-73.1, -381.1]], [[-110.7, -360.4], [-115.8, -370.7], [-115.6, -377], [-106.8, -388.5], [-95, -403.9]], [[-115.2, -358.1], [-127.2, -383.2], [-128.2, -405.6]], [[-131.8, -349.4], [-135.6, -358.2], [-144.3, -363.5], [-157.8, -384.3]], [[-128.1, -328.3], [-139.6, -330.3], [-155.7, -354.7], [-175.5, -359.5]], [[-126.1, -324.4], [-140.4, -326.9], [-172.2, -346.9], [-196.6, -346.2]], [[-106.6, -287.4], [-125.4, -278.8], [-145.1, -279]], [[-109.5, -292.7], [-122.3, -294.4], [-141.3, -301.6]], [[-85.1, -206.8], [-87, -209], [-117.3, -234]], [[-76.6, -211.2], [-80.2, -218.1], [-112.3, -239.8]], [[-42.9, -116.4], [-67.5, -103.3]], [[-39, -123.2], [-42.2, -126.4], [-56.7, -137.3], [-61.6, -142.6]], [[-32.9, -126.3], [-40.7, -139.9], [-72.5, -161.4]], [[-82.4, 1.6], [-67.7, -5.8], [-69.2, -8.3], [-89.1, -17.3]], [[-60.5, -5.1], [-61.8, -8.5], [-57.4, -27.5]], [[242.3, 110.6], [244.2, 109.7], [241.3, 103.7], [243.5, 102.5], [263.9, 109.3], [265.3, 112.1]], [[227.9, 127.5], [229.6, 129.1], [239.2, 124.5], [257.6, 131.4], [257.9, 133.6]], [[129.2, 179.8], [143.3, 202.2], [141.3, 204.8]], [[171, 157.5], [173.3, 161.7], [189.4, 153.7], [190.2, 155.8], [190.7, 175.4], [188.8, 177.4]], [[214.2, 131], [216.8, 135.4], [225.1, 137.3], [230, 155], [228.1, 157.4]], [[-166.1, 34.9], [-142, 16]], [[209.5, 93.5], [207.3, 89.6], [203.2, 91.5], [202.4, 89.8], [213.2, 63.7], [218.2, 62.8]], [[232.7, 91.4], [235.6, 89.9], [234.7, 88.4], [227.5, 85.8], [228.4, 83.5], [243.7, 80.4], [247.4, 83]], [[190.1, 104.2], [187.6, 99.7], [181.1, 102.9], [180.4, 101.3], [183.5, 78.2], [187.6, 75.5]], [[153.3, 123.6], [150.9, 119.2], [136.7, 126.4], [135.8, 124.5], [150.5, 101.1], [153, 99.6]], [[36.1, 4.9], [47.4, 8.4], [51.4, -4.7], [54, -4.1], [52.8, 19.4]], [[41.6, 62.6], [57.5, 54.2], [70.2, 67.7]]]

/** Boarding Area B, south of the kink: its straight east (apron) wall, tip to kink. */
const B_S = frame([-88.4, -371.9], [63.3, -83.1])
/** Boarding Area B, north of the kink: its east wall, kink to the head. */
const B_N = frame([63.3, -83.1], [26.9, 34.6])
/** Boarding Area C: its axis, the link at the west end to the tip. */
const C_AX = frame([45, 200], [240, 102])

export function build(detail: boolean) {
  const P = newParts()
  const O = T1_T1
  // the glass front on the departures road (the arc, west of the link)
  const FRONT = O.slice(65, 116), front = along(FRONT)
  // B's ramp-level strip along its west side (lidar 6 m) and the two gate arms
  const LOW = B_S.quad(140, 305, 41, 95)
  const ARMS = [B_S.quad(147.3, 160.6, 41, 95), B_S.quad(242.6, 254.6, 41, 95)]
  // apron level: service walls all round
  level(P, { pieces: [O], z0: 0, z1: 6, glaze: null, fascia: 0 }, detail)
  // gate level (13): everything but the ramp-level strip
  level(P, { pieces: minusConvex(O, LOW), z0: 6, z1: 13, skip: front, roof: 'wall' }, detail)
  level(P, { pieces: subtract(clipConvex(O, LOW), ARMS), z0: 6, z1: 6.6, glaze: null, fascia: 0.5, roof: 'wall' }, detail)
  level(P, { pieces: ARMS.flatMap((a) => clipConvex(O, a)), z0: 6, z1: 9.2, glaze: [6.6, 8.6] }, detail)
  // the main roof (18): headhouse, the link to C and B's middle
  const bandS = B_S.quad(-10, 340, -5, 11), bandN = B_N.quad(-15, 128, -5, 11), cPier = C_AX.quad(88, 270, -40, 40)
  // (the north link's roof is the darker grey membrane in the 2026 aerial)
  const LINK: XY[] = [[20, 60], [130, 60], [130, 260], [20, 260]]
  const main = subtract([O], [bandS, bandN, cPier, LOW])
  level(P, { pieces: subtract(main, [LINK]), z0: 13, z1: 18, skip: front }, detail)
  level(P, { pieces: main.flatMap((q) => clipConvex(q, LINK)), z0: 13, z1: 18, skip: front, roof: 'wall' }, detail)
  // B's raised spine near the head (lidar 22.5), clerestories all round
  level(P, { pieces: clipConvex(O, B_N.quad(-12, 102, 14, 39)), z0: 18, z1: 22.5, roof: 'wall' }, detail)
  // C: a shallow vault (eaves 13, crest 17.5) with its crest skylight
  vaultRoof(P, C_AX, 92, 222, -11, 11, 13, 17.5, detail)
  // plant rooms and stair cores on the roofs (lidar)
  for (const [x0, y0, x1, y1, z0, z1] of [[-65, 2, -48, 17, 18, 22], [-58, 52, -51, 78, 18, 21], [-29, 46, -18, 60, 18, 21], [-16, 27, -10, 43, 18, 21], [57, 174, 70, 186, 18, 20.6], [45, -102, 54, -64, 13, 23]] as number[][])
    plant(P, [[x0, y0], [x1, y0], [x1, y1], [x0, y1]], z0, z1)
  // the link's row of roof lanterns (lidar 21 m, five in a line)
  for (let k = 0; k < 5; k++) { const c: XY = [57 + k * 6.8, 198 - k * 3.4]; plant(P, strip([c[0] - 2.5, c[1] + 1.25], [c[0] + 2.5, c[1] - 1.25], 5), 18, 21, 'trim') }
  // solar arrays over the headhouse and B (aerials: the roof is mostly panels)
  // (broad fields with narrow service gaps, so they read as arrays at map size)
  for (const d of [14, 28, 42, 56]) solarPath(P, O.slice(80, 112), d, 12.5, 18, O, { len: 30, gap: 1.6, margin: 2 })
  solar(P, B_S.P(8, 26), B_S.P(300, 26), 23, 18, O, { len: 40, gap: 2, margin: 1.5 })
  solar(P, B_N.P(-8, 45), B_N.P(100, 45), 9, 18, O, { len: 34, gap: 2, margin: 1.5 })
  // the departures canopy along the glass front on the upper road
  // the front: glazed curb level, a clear canopy band, then the tall sage
  // glass wall divided by bold fins (Famartin's photo)
  curbGlass(P, FRONT, 0.6, 6.0, detail)
  canopy(P, FRONT, 6, 6.4, detail, 0.8, false)
  glassWall(P, FRONT, 7.6, 17.2, detail, 8)
  jetBridges(P.trim, orient(T1_JB, [O]), 4.6, detail)
  // T1's fritted glass reads sage grey-green (Famartin's photo of the front)
  return materials(P, { front: windowVariant(3, 0x7c978a) })
}

if (import.meta.main) {
  const o = { bearing: BEARING, height: 23 }
  await writeModel('sf-sfo-terminal-1.glb', 'Harvey Milk Terminal 1', build(false), { ...o, maxTris: 6500, maxBytes: 250_000 })
  await writeModel('sf-sfo-terminal-1.detail.glb', 'Harvey Milk Terminal 1', build(true), { ...o, maxTris: 40_000, maxBytes: 1536 * 1024 })
}
