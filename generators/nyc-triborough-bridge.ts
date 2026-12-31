/**
 * Triborough Bridge (Robert F. Kennedy Bridge, 1936; engineers Othmar Ammann
 * and Allston Dana, architect Aymar Embury II) - procedural, CC0-1.0, no
 * textures. Low and detail models.
 * bun generators/nyc-triborough-bridge.ts
 *
 * This model is the East River suspension span, Queens to Wards Island, with
 * its towers and anchorages. The crossing is three bridges joined by viaducts,
 * 4 km of deck, and is eight models, which use the kit exported here:
 * - nyc-triborough-bridge-queens-viaduct: the approach from Astoria;
 * - nyc-triborough-bridge-wards-island-viaduct: the anchorage to Little Hell Gate;
 * - nyc-triborough-bridge-randalls-island: the junction's three roads and ramps;
 * - nyc-triborough-bridge-toll-plaza: the plaza and ramps towards Manhattan;
 * - nyc-triborough-bridge-harlem-river: the vertical-lift bridge;
 * - nyc-triborough-bridge-manhattan-viaduct: the loop and ramps at 125th Street;
 * - nyc-triborough-bridge-bronx-kill: the truss spans to the Bronx.
 * One model can't hold it: the eight low models come to about 26,000 triangles
 * and 1.3 MB, against 6,500 and 250 KB for one. It would also stand on one
 * height, where the ground runs from the river to 12 m in Astoria. The viaducts
 * share OSM's one outline, relation/5891266, so it is replaced only because
 * together they draw the structure across all of it.
 *
 * Which OSM way is which: way/576000507 is the middle of the suspension span,
 * way/576003316 the Harlem River lift bridge (not the Bronx Kill trusses, which
 * are inside the relation).
 *
 * Map frame: x across the bridge, y along it towards Wards Island, z up,
 * metres; origin midway between the towers. Placed at bearing 330.04, the line
 * between the towers' tops in the map's own mercator scale, so it needs no
 * further correction (with the plain 111,320 and 110,574 m a degree it comes out
 * 0.17 degrees different, as the Queensboro's did by 0.09).
 *
 * What makes it the Triborough: two slim steel towers whose legs end in stepped
 * Art Deco lanterns, joined by flat struts pierced with crosses and by four thin
 * uprights; tall tubes on the trusses, two at every suspender; granite piers in
 * steps; concrete anchorages that lean back under the deck.
 *
 * Heights. y = 0 is the river as the map draws it (`D0`); everything here is
 * m NAVD88 less that.
 *
 * Sources:
 * - OSM: way/576000507 and relation/5891266 (man_made=bridge), towers
 *   way/1016642595 and way/1016642596 (bridge:support=pylon, height 96).
 * - Lidar (USGS 3DEP NY_NewYorkCity, flown March–April 2014), every return within 14 m of the OSM
 *   outline, heights in m NAVD88.
 *   Measured: tower tops 105.8, lantern steps 97, 100.5 and 102.3, struts'
 *   tops 95.3, 75.9 and 60.7; cables' parabola, 55.4 at mid-span and 96.6 at the
 *   saddles; the road (`ROAD`), 47.9 at mid-span, 43.5 at the towers; trusses
 *   29.1 m apart, tops 3.6 m over the road; walks 3.1 m over it; suspenders
 *   8.8 m apart and the tubes' tops 7.75 m over the road; piers' steps; the
 *   anchorages' plan, lean, wings and buttresses; the middle lamps.
 * - Published (Wikipedia "Robert F. Kennedy Bridge", citing Rastorfer 2000):
 *   main span 1,380 ft (420.6 m), which sets the towers' places (the lidar's
 *   tops are 418.7 to 421 m apart); towers 315 ft over high water; clearance
 *   143 ft.
 * - Photos (Wikimedia Commons), all evidence:
 *   - the span from Wards Island (Rublov, CC BY-SA 4.0):
 *     https://commons.wikimedia.org/wiki/File:Triborough_Bridge,_February_2022.jpg
 *   - the Wards Island tower and anchorage from Queens (Kidfly182, CC BY 4.0):
 *     https://commons.wikimedia.org/wiki/File:Triborough_Bridge_September_2026_02.jpg
 *   - the towers and cables from Astoria (Sashimi-b, CC BY-SA 4.0):
 *     https://commons.wikimedia.org/wiki/File:Triborough_Bridge_viewed_from_Astoria_Blvd.jpg
 *   - a tower's top (Dave Frieder, CC BY 3.0):
 *     https://commons.wikimedia.org/wiki/File:Triborough_Bridge_-_saddle_housing.jpg
 *   - the span (HAER) (Lowe, Jet, Public domain):
 *     https://commons.wikimedia.org/wiki/File:TRIBOROUGH_SUSPENSION_BRIDGE_FROM_QUEENS_TO_RANDALL%27S_ISLAND._-_Triborough_Bridge,_Passing_through_Queens,_Manhattan_and_the_Bronx,_Queens_(subdivision),_Queens_County,_NY_HAER_NY,41-QUE,2-9.tif
 *   - the Wards Island side from the air (HAER) (Lowe, Jet, Public domain):
 *     https://commons.wikimedia.org/wiki/File:RANDALL%27S_ISLAND_TOWER,_ANCHORAGE_AND_VIADUCT_OF_THE_TRIBOROUGH_SUSPENSION_BRIDGE._-_Triborough_Bridge,_Passing_through_Queens,_Manhattan_and_the_Bronx,_Queens_(subdivision),_HAER_NY,41-QUE,2-14.tif
 *   - the cable lights by night (Metropolitan Transportation Authority of the State of New York, CC BY 2.0):
 *     https://commons.wikimedia.org/wiki/File:Blizzard_of_2015-_Bridges_and_Tunnels_(16378972705).jpg
 * - Scaled from photos: the struts' depth and crosses, the legs' flare below the
 *   deck, the trusses' web, the anchorages' ribs.
 * - Colour: the paint is a pale grey with a green to blue cast in daylight.
 *
 * Night: white lights along the cables, one at every suspender, and the street
 * lamps down the middle; the steel itself is dark, as in the 2015 photo.
 *
 * Doubts: the strut under the deck is fitted to one photo; the cables are drawn
 * 1 m thick against about 0.5; the housings where the cables go into the
 * anchorages are simplified.
 */
import { Part, cross, sub, writeGlb, type V3 } from './mesh'
import { finish, type Swatch } from './palette'
import { add, beam, box, countParts, loftSolid, mul, norm, xPanel } from './nyc-manhattan-bridge'
import { band, bead, chamferedRect, piecewise, rod, stations, strip, tube } from './bridge-kit'

// ---- The kit the six models share -------------------------------------------------

export const STEEL: Swatch = finish('triborough-grey', 0xb5c4c3)
export const SHADE: Swatch = finish('steel-shade', 0x889b9f)
export const STONE: Swatch = finish('concrete', 0xcbbfaa)
export const PARAPET: Swatch = finish('parapet', 0xc8c3b6)
export const WALK: Swatch = finish('path', 0xb9b2a6)
export const LAMP: Swatch = { name: 'lamp', color: 0xb4c5c7 }

/** The parts of a model, one a material. */
export type Kit = { steel: Part; shade: Part; stone: Part; parapet: Part; walk: Part; lamp: Part; detail: boolean }
export const newKit = (detail: boolean): Kit =>
  ({ steel: new Part(), shade: new Part(), stone: new Part(), parapet: new Part(), walk: new Part(), lamp: new Part(), detail })

const UP: V3 = [0, 0, 1], DOWN: V3 = [0, 0, -1]
const dot3 = (a: V3, b: V3) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2]
const neg = (a: V3): V3 => [-a[0], -a[1], -a[2]]
const mixV = (a: V3, b: V3, t: number): V3 => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t]
const up = (p: V3, dz: number): V3 => [p[0], p[1], p[2] + dz]
const setZ = (p: V3, z: number): V3 => [p[0], p[1], z]

/** A flat convex polygon fanned from its first corner, wound to face `hint`. */
export function poly(p: Part, pts: V3[], hint: V3) {
  let n: V3 = [0, 0, 0]
  for (let i = 1; i + 1 < pts.length; i++) n = add(n, cross(sub(pts[i], pts[0]), sub(pts[i + 1], pts[0])))
  if (Math.hypot(...n) < 1e-6) return
  n = norm(n)
  if (dot3(n, hint) < 0) n = neg(n)
  for (let i = 1; i + 1 < pts.length; i++)
    if (Math.hypot(...cross(sub(pts[i], pts[0]), sub(pts[i + 1], pts[0]))) > 1e-4) p.tri(pts[0], pts[i], pts[i + 1], undefined, undefined, undefined, [n, n, n])
}

/** A solid between two matching rings of corners, each face turned outward; `ends` draws the rings themselves. */
export function solid(p: Part, a: V3[], b: V3[], ends: [boolean, boolean] = [true, true], skip: number[] = []) {
  const c = mul([...a, ...b].reduce((s, q) => add(s, q), [0, 0, 0] as V3), 1 / (a.length + b.length))
  const mid = (q: V3[]) => mul(q.reduce((s, v) => add(s, v), [0, 0, 0] as V3), 1 / q.length)
  const out = (q: V3[]) => poly(p, q, sub(mid(q), c))
  if (ends[0]) out(a)
  if (ends[1]) out(b)
  for (let i = 0; i < a.length; i++) if (!skip.includes(i)) { const j = (i + 1) % a.length; out([a[i], a[j], b[j], b[i]]) }
}

/** An upright block round (x, y), its sides along `u`: half sizes hu, hv at the foot and gu, gv at the top. */
export function block(p: Part, x: number, y: number, z0: number, z1: number, hu: number, hv: number, gu = hu, gv = hv, u: [number, number] = [1, 0], { bottom = false, top = true, cut = 0 } = {}) {
  const ring = (a: number, b: number, z: number): V3[] => (cut
    ? [[-a + cut, -b], [a - cut, -b], [a, -b + cut], [a, b - cut], [a - cut, b], [-a + cut, b], [-a, b - cut], [-a, -b + cut]]
    : [[-a, -b], [a, -b], [a, b], [-a, b]]).map(([s, t]) => [x + u[0] * s - u[1] * t, y + u[1] * s + u[0] * t, z] as V3)
  solid(p, ring(hu, hv, z0), ring(gu, gv, z1), [bottom, top])
}

/** A member of a truss or lattice: a flat strip in the plane facing `n` for a low model, a square bar for a detail one. */
export function bar(k: Kit, p: Part, a: V3, b: V3, w: number, n: V3, d = w) {
  if (k.detail) beam(p, a, b, w, d, n)
  else strip(p, a, b, w, n)
}

/** Deck cross-sections as the roads were surveyed: left edge, right edge, height at left, middle and right, and whether another deck joins on at either side. */
export type Row = [number, number, number, number, number, number, number, number, number]
export type Site = { e: number; n: number; d0: number }

/** One stretch of deck between two edges, placed in a model whose origin is `site`. */
export class Deck {
  constructor(readonly rows: Row[], readonly site: Site) {}
  at(s: number) {
    const R = this.rows, i = Math.min(Math.max(Math.floor(s), 0), R.length - 2), u = s - i, a = R[i], b = R[i + 1]
    const q = (k: number) => a[k] + (b[k] - a[k]) * u, { e, n, d0 } = this.site
    const L: V3 = [q(0) - e, q(1) - n, q(4) - d0], Rt: V3 = [q(2) - e, q(3) - n, q(6) - d0]
    const M: V3 = [(L[0] + Rt[0]) / 2, (L[1] + Rt[1]) / 2, q(5) - d0]
    const w = Math.hypot(Rt[0] - L[0], Rt[1] - L[1]) || 1, across: V3 = [(Rt[0] - L[0]) / w, (Rt[1] - L[1]) / w, 0]
    /** The point `t` metres from the left edge (or, negative, from the right), at the deck's height plus dz. */
    const p = (t: number, dz = 0): V3 => {
      const f = Math.min(Math.max((t < 0 ? w + t : t) / w, 0), 1), z = f < 0.5 ? L[2] + (M[2] - L[2]) * f * 2 : M[2] + (Rt[2] - M[2]) * (f * 2 - 1)
      return [L[0] + (Rt[0] - L[0]) * f, L[1] + (Rt[1] - L[1]) * f, z + dz]
    }
    return { w, across, along: [-across[1], across[0], 0] as V3, p, joinL: a[7] && b[7], joinR: a[8] && b[8] }
  }
  get last() { return this.rows.length - 1 }
  /** Metres between two stations along the middle. */
  length(a: number, b: number) {
    let d = 0
    const n = Math.max(1, Math.ceil((b - a) * 2))
    for (let i = 0; i < n; i++) { const u = this.at(a + ((b - a) * i) / n), v = this.at(a + ((b - a) * (i + 1)) / n); d += Math.hypot(...sub(v.p(v.w / 2), u.p(u.w / 2))) }
    return d
  }
  /** The stations a level needs: every surveyed row in the detail model, in the low one only where the deck bends. */
  stations(detail: boolean): number[] {
    const all = this.rows.map((_, i) => i)
    if (detail) return all
    const off = (a: number, b: number, i: number) => {
      const [A, B, C] = [a, b, i].map((s) => this.at(s)), t = (i - a) / (b - a)
      return Math.max(...[0, -0.001].map((e) => Math.min(Math.hypot(...sub(C.p(e), mixV(A.p(e), B.p(e), t))), Math.hypot(...cross(sub(C.p(e), A.p(e)), sub(B.p(e), A.p(e)))) / Math.max(1, Math.hypot(...sub(B.p(e), A.p(e)))))))
    }
    const keep = (a: number, b: number): number[] => {
      let worst = 0, k = -1
      const flag = (i: number) => this.rows[i][7] * 2 + this.rows[i][8]
      for (let i = a + 1; i < b; i++) { const d = off(a, b, i) + (flag(i) !== flag(a) ? 0.01 : 0); if (d > worst) { worst = d; k = i } }
      return worst > 0.7 || b - a > 16 ? (k < 0 && (k = (a + b) >> 1), [...keep(a, k), ...keep(k, b)]) : [a]
    }
    return [...keep(0, this.last), this.last]
  }
}

/**
 * A stretch of viaduct deck. The map draws the roads on it, so its concrete
 * slab lies 0.45 m under them; at the edges stand the concrete parapets, and
 * under those, set back, the plate girders `depth` metres deep.
 */
export function viaduct(k: Kit, d: Deck, { depth: full = 2.6, inset = 1.1, rail = true, shallow = [] as number[], ends = [true, true] as [boolean, boolean] } = {}) {
  const ss = d.stations(k.detail)
  const slab = -0.45, hang = -0.6, top = 1.0
  for (let i = 0; i + 1 < ss.length; i++) {
    // Shallower girders where a road passes close underneath.
    const depth = ss[i + 1] > shallow[0] && ss[i] < shallow[1] ? 1.25 : full
    const a = d.at(ss[i]), b = d.at(ss[i + 1] - 1e-6), h = Math.max(...[a, b].map((s) => (s.w < 5 ? 0.3 : inset)))
    const joinL = d.at(ss[i] + 0.01).joinL, joinR = d.at(ss[i] + 0.01).joinR
    for (const [f, g] of [[0, 0.5], [0.5, 1]]) poly(k.parapet, [a.p(a.w * f, slab), a.p(a.w * g, slab), b.p(b.w * g, slab), b.p(b.w * f, slab)], UP)
    const under = k.detail ? Math.min(1.05, depth) : depth
    poly(k.shade, [a.p(h, -under), a.p(-h, -under), b.p(-h, -under), b.p(h, -under)], DOWN)
    for (const [join, s] of [[joinL, 1], [joinR, -1]] as [unknown, number][]) {
      if (join) continue
      const n = mul(a.across, -s), e = (q: typeof a, t: number, z: number) => q.p(s * (t || 1e-6), z)
      poly(k.parapet, [e(a, 0, top), e(b, 0, top), e(b, 0, hang), e(a, 0, hang)], n)
      poly(k.parapet, [e(a, 0, top), e(b, 0, top), e(b, 0.45, top), e(a, 0.45, top)], UP)
      if (k.detail) poly(k.parapet, [e(a, 0.45, top), e(b, 0.45, top), e(b, 0.45, slab), e(a, 0.45, slab)], neg(n))
      poly(k.steel, [e(a, h, hang), e(b, h, hang), e(b, h, -depth), e(a, h, -depth)], n)
      poly(k.shade, [e(a, 0, hang), e(b, 0, hang), e(b, h, hang), e(a, h, hang)], DOWN)
      if (!k.detail) continue
      // The girder's flange, the brackets that carry the parapet out over it, and the fence on top.
      poly(k.steel, [e(a, h - 0.25, -depth), e(b, h - 0.25, -depth), e(b, h + 0.25, -depth), e(a, h + 0.25, -depth)], DOWN)
      const L = d.length(ss[i], ss[i + 1]), m = Math.max(1, Math.round(L / 5))
      for (let j = 0; j < m; j++) {
        const q = d.at(ss[i] + ((ss[i + 1] - ss[i]) * (j + 0.5)) / m)
        poly(k.steel, [e(q, 0.15, hang), e(q, h, hang), e(q, h, -Math.min(depth, 2.1))], q.along)
        if (rail) strip(k.shade, e(q, 0.2, top), e(q, 0.2, top + 1.15), 0.14, n)
      }
      if (rail) for (const z of [1.15, 0.6]) strip(k.shade, e(a, 0.2, top + z), e(b, 0.2, top + z), 0.12, n)
    }
    if (k.detail) {
      // The girders between the edges, and the floor beams across them.
      const m = Math.max(1, Math.round(Math.min(a.w, b.w) / 7))
      for (let j = 1; j < m; j++) {
        const f = j / m, line = (q: typeof a, z: number) => q.p(h + (q.w - 2 * h) * f, z)
        poly(k.shade, [line(a, -under), line(b, -under), line(b, -depth), line(a, -depth)], a.across)
      }
      const L = d.length(ss[i], ss[i + 1]), c = Math.max(1, Math.round(L / 9))
      for (let j = 0; j < c; j++) { const q = d.at(ss[i] + ((ss[i + 1] - ss[i]) * (j + 0.5)) / c); poly(k.shade, [q.p(h, -under), q.p(-h, -under), q.p(-h, -Math.max(under + 0.2, depth - 0.5)), q.p(h, -Math.max(under + 0.2, depth - 0.5))], q.along) }
    }
  }
  for (const [s, on, sign] of [[0, ends[0], -1], [d.last - 1e-6, ends[1], 1]] as [number, boolean, number][])
    if (on) { const q = d.at(s); poly(k.shade, [q.p(1e-6, slab), q.p(q.w / 2, slab), q.p(-1e-6, slab), q.p(-1e-6, hang), q.p(-inset, -full), q.p(inset, -full), q.p(1e-6, hang)], mul(q.along, sign)) }
}

/** What a deck stands on: concrete columns joined by arches, the newer flat-capped pairs, or steel columns under arched floor beams. */
export type BentKind = 'old' | 'new' | 'steel'

/**
 * The bents under a deck: each is its columns in order across it, three numbers
 * a column, east and north in the survey's frame and the road's height over it
 * (m NAVD88). They run down to y = 0.
 */
export function bents(k: Kit, site: Site, kind: BentKind, list: number[][], depth = 2.6) {
  for (const flat of list) {
    const all: V3[] = Array.from({ length: flat.length / 3 }, (_, i) => [flat[i * 3] - site.e, flat[i * 3 + 1] - site.n, flat[i * 3 + 2] - site.d0 - depth])
    // Under a wide deck the low model keeps the outer columns and the middle one, and leaves out the columns no view from afar reaches.
    const cols = k.detail || all.length < 5 ? all : [all[0], all[all.length >> 1], all[all.length - 1]]
    const first = cols[0], last = cols[cols.length - 1], len = Math.hypot(last[0] - first[0], last[1] - first[1])
    const u: [number, number] = len > 0.1 ? [(last[0] - first[0]) / len, (last[1] - first[1]) / len] : [1, 0], along: V3 = [-u[1], u[0], 0]
    /** The point `t` metres from the first column along the bent, `dz` under the girders, `a` to its side. */
    const at = (t: number, dz: number, a = 0): V3 => { const f = len > 0.1 ? Math.min(Math.max(t / len, 0), 1) : 0; return [first[0] + u[0] * t - u[1] * a, first[1] + u[1] * t + u[0] * a, first[2] + (last[2] - first[2]) * f - dz] }
    const half = { old: 1.25, new: 0.95, steel: 0.5 }[kind], thick = { old: 1.15, new: 0.95, steel: 0.55 }[kind], part = kind === 'steel' ? k.steel : k.stone
    for (const [x, y, top] of cols) {
      const z = top - (kind === 'new' ? 1.5 : 0)
      block(part, x, y, 0, z, half, thick, half * 0.94, thick * 0.94, u, { top: false, cut: k.detail && kind !== 'steel' ? 0.42 : 0 })
      if (k.detail && kind === 'old') block(part, x, y, z - 1.1, z - 0.02, half + 0.2, thick + 0.2, half + 0.2, thick + 0.2, u, { bottom: true, cut: 0.42 })
    }
    if (kind === 'new') {
      // The cap beam runs on past the columns either side, its ends cut up underneath.
      const t = 1.05, [a, b] = [-1.5, len + 1.5]
      const ring = (q: number): V3[] => (k.detail ? [at(a, 0, q), at(b, 0, q), at(b, 0.9, q), at(len, 1.6, q), at(0, 1.6, q), at(a, 0.9, q)] : [at(a, 0, q), at(b, 0, q), at(b, 1.6, q), at(a, 1.6, q)])
      if (len > 0.1) solid(k.stone, ring(-t), ring(t))
      else solid(k.stone, [[-1.5, -t], [1.5, -t], [1.5, t], [-1.5, t]].map(([x, y]) => [first[0] + x, first[1] + y, first[2] - 1.6] as V3), [[-1.5, -t], [1.5, -t], [1.5, t], [-1.5, t]].map(([x, y]) => [first[0] + x, first[1] + y, first[2]] as V3))
      continue
    }
    for (let i = 0; i + 1 < cols.length; i++) {
      const reach = (c: V3) => Math.hypot(c[0] - first[0], c[1] - first[1]), a = reach(cols[i]) + half, span = reach(cols[i + 1]) - half - a
      if (span < 1 || span > 24) continue
      const rise = kind === 'old' ? Math.min(3.4, span / 2.6) : 1.5, crown = kind === 'old' ? 1.3 : 0.5, t = kind === 'old' ? 0.85 : 0.28
      const cuts = k.detail ? stations(0, 1, 1 / 8) : [0, 0.2, 0.8, 1], under = (g: number) => crown + rise * (1 - Math.sqrt(Math.max(0, 1 - (2 * g - 1) ** 2)))
      for (let j = 0; j + 1 < cuts.length; j++) {
        const [g0, g1] = [cuts[j], cuts[j + 1]], [t0, t1] = [a + span * g0, a + span * g1]
        for (const e of [-1, 1]) poly(part, [at(t0, 0, e * t), at(t1, 0, e * t), at(t1, under(g1), e * t), at(t0, under(g0), e * t)], mul(along, e))
        if (k.detail) poly(part, [at(t0, under(g0), -t), at(t0, under(g0), t), at(t1, under(g1), t), at(t1, under(g1), -t)], DOWN)
      }
    }
  }
}

/** The concrete walls some ramps stand on: [side (0 left, 1 right), from station, to station], from y = 0 up to the girder. */
export function walls(k: Kit, d: Deck, list: number[][], depth = 2.6, inset = 1) {
  for (const [side, s0, s1] of list) {
    const inner = d.stations(k.detail).filter((s) => s > s0 + 0.2 && s < s1 - 0.2), ss = [s0, ...inner, s1], s = side ? -1 : 1
    const e = (q: ReturnType<Deck['at']>, t: number, z?: number): V3 => { const p = q.p(s * t, -Math.min(depth, 1.7)); return z === undefined ? p : setZ(p, z) }
    for (let i = 0; i + 1 < ss.length; i++) {
      const a = d.at(ss[i]), b = d.at(ss[i + 1] - 1e-6), n = mul(a.across, -s)
      if (a.w < 3 || b.w < 3) continue
      poly(k.stone, [e(a, inset, 0), e(b, inset, 0), e(b, inset), e(a, inset)], n)
      if (k.detail) {
        // The walls are cast in panels: a rib at every joint.
        const m = Math.max(1, Math.round(d.length(ss[i], ss[i + 1]) / 6))
        for (let j = 0; j < m; j++) { const q = d.at(ss[i] + ((ss[i + 1] - ss[i]) * (j + 0.5)) / m); strip(k.parapet, e(q, inset - 0.06, 0), e(q, inset - 0.06), 0.5, n) }
      }
    }
    for (const [q, dir] of [[d.at(s0), -1], [d.at(s1 - 1e-6), 1]] as [ReturnType<Deck['at']>, number][])
      if (q.w > 3) solid(k.stone, [e(q, inset, 0), e(q, inset + 1, 0), e(q, inset + 1), e(q, inset)], [e(q, inset, 0), e(q, inset + 1, 0), e(q, inset + 1), e(q, inset)].map((v) => add(v, mul(q.along, -dir * 0.8))), [true, false])
  }
}

/** A cantilevered or separate walkway: its surface between the two edges, a fascia and a railing each side. */
export function walkway(k: Kit, d: Deck, { depth = 0.9, inner = true, cage = false, rise = 0 } = {}) {
  const ss = d.stations(k.detail)
  for (let i = 0; i + 1 < ss.length; i++) {
    const a = d.at(ss[i]), b = d.at(ss[i + 1] - 1e-6)
    poly(k.walk, [a.p(1e-6, rise), a.p(-1e-6, rise), b.p(-1e-6, rise), b.p(1e-6, rise)], UP)
    poly(k.shade, [a.p(1e-6, rise - depth), a.p(-1e-6, rise - depth), b.p(-1e-6, rise - depth), b.p(1e-6, rise - depth)], DOWN)
    for (const s of inner ? [1, -1] : [1]) {
      const n = mul(a.across, -s)
      poly(k.steel, [a.p(s * 1e-6, rise + 0.25), b.p(s * 1e-6, rise + 0.25), b.p(s * 1e-6, rise - depth), a.p(s * 1e-6, rise - depth)], n)
      if (k.detail) for (const z of [0.7, 1.25]) strip(k.steel, a.p(s * 0.05, rise + z), b.p(s * 0.05, rise + z), 0.12, n)
      else strip(k.steel, a.p(s * 0.05, rise + 1.2), b.p(s * 0.05, rise + 1.2), 0.22, n)
    }
    if (!k.detail) continue
    const m = Math.max(1, Math.round(d.length(ss[i], ss[i + 1]) / (cage ? 4 : 4.4)))
    for (let j = 0; j < m; j++) {
      const q = d.at(ss[i] + ((ss[i + 1] - ss[i]) * (j + 0.5)) / m)
      for (const s of inner ? [1, -1] : [1]) strip(k.steel, q.p(s * 0.05, rise + 0.2), q.p(s * 0.05, rise + 1.25), 0.14, q.along)
      // The hoops that carry the fence over the path.
      if (cage) { const arc = [0, 1, 2, 3, 4].map((h) => { const t = Math.PI * (h / 4); return q.p(q.w / 2 - Math.cos(t) * (q.w / 2 - 0.05), rise + 1.25 + 1.5 * Math.sin(t)) }); for (let h = 0; h < 4; h++) strip(k.steel, arc[h], arc[h + 1], 0.16, q.along) }
    }
  }
}

/** Street lamps in a detail model: [x, y, foot height, height, the arms' direction in degrees from north, the arms' reach either side]. */
export function streetLamps(k: Kit, list: [number, number, number, number, number, number, number][]) {
  if (!k.detail) return
  for (const [x, y, z, h, dir, l, r] of list) {
    const t = (dir * Math.PI) / 180, u: V3 = [Math.sin(t), Math.cos(t), 0]
    beam(k.steel, [x, y, z - 0.45], [x, y, z + h + 0.6], 0.3, 0.3, u)
    beam(k.steel, add([x, y, z + h], mul(u, -l)), add([x, y, z + h], mul(u, r)), 0.2, 0.16, UP)
    for (const e of [-l, r]) if (e) bead(k.lamp, add([x, y, z + h - 0.15], mul(u, e)), 0.34)
  }
}

/**
 * Two through trusses, one each side of the road. `nodes` are the top chord's
 * panel points, [place along, height]; between two of them the web comes down
 * to the bottom chord midway, where a post and an overhead strut stand. A first
 * or last panel under 11 m is a half one, with a single diagonal and an upright
 * end; otherwise the end post slopes down to `feet`.
 */
export function throughTruss(k: Kit, X: number, nodes: [number, number][], feet: [number, number], road: (y: number) => number, { w = 0.66, drop = 1.4, half = 11 } = {}) {
  const bot = (y: number) => road(y) - drop, N = nodes.length - 1, side: V3 = [1, 0, 0]
  const isHalf = (i: number) => (i === 0 || i === N - 1) && nodes[i + 1][0] - nodes[i][0] < half
  const line: [number, number][] = [[feet[0], bot(feet[0])], ...nodes, [feet[1], bot(feet[1])]]
  const low = stations(feet[0], feet[1], 40)
  for (const x of [-X, X]) {
    for (let i = 0; i + 1 < line.length; i++) beam(k.steel, [x, ...line[i]], [x, ...line[i + 1]], 0.95, 0.85, side)
    for (let i = 0; i + 1 < low.length; i++) beam(k.steel, [x, low[i], bot(low[i])], [x, low[i + 1], bot(low[i + 1])], 0.95, 0.8, side)
    for (let i = 0; i < N; i++) {
      const [[a, za], [b, zb]] = [nodes[i], nodes[i + 1]], m = (a + b) / 2
      if (isHalf(i)) { if (i) bar(k, k.steel, [x, a, za], [x, b, bot(b)], w * 1.1, side); else bar(k, k.steel, [x, b, zb], [x, a, bot(a)], w * 1.1, side); continue }
      bar(k, k.steel, [x, a, za], [x, m, bot(m)], w * 1.1, side)
      bar(k, k.steel, [x, m, bot(m)], [x, b, zb], w * 1.1, side)
      bar(k, k.steel, [x, m, bot(m)], [x, m, (za + zb) / 2], w * 0.75, side)
      if (k.detail) for (const [q] of [[a], [b]]) if (Math.abs(q - feet[0]) > 7 && Math.abs(q - feet[1]) > 7) bar(k, k.steel, [x, q, bot(q)], [x, q, q === a ? za : zb], w * 0.6, side)
    }
  }
  const over = (y: number, z: number, end: boolean) => {
    // A strut over the road, curved up from the trusses underneath.
    const d = end ? 1.4 : 1, n = k.detail ? 8 : 4, lo = (x: number) => z - d - (end ? 1.7 : 1.3) * (x / X) ** 4
    for (let j = 0; j < n; j++) {
      const [a, b] = [-X + (2 * X * j) / n, -X + (2 * X * (j + 1)) / n]
      for (const e of k.detail ? [-0.3, 0.3] : [0]) poly(k.steel, [[a, y + e, z], [b, y + e, z], [b, y + e, lo(b)], [a, y + e, lo(a)]], [0, e || 1, 0])
      if (k.detail) poly(k.steel, [[a, y - 0.3, lo(a)], [b, y - 0.3, lo(b)], [b, y + 0.3, lo(b)], [a, y + 0.3, lo(a)]], DOWN)
    }
    strip(k.steel, [-X, y, z + 0.02], [X, y, z + 0.02], k.detail ? 0.6 : 0.8, UP)
  }
  over(...nodes[0], true)
  over(...nodes[N], true)
  for (let i = 0; i < N; i++) {
    const [[a, za], [b, zb]] = [nodes[i], nodes[i + 1]], m = isHalf(i) ? (i ? b : a) : (a + b) / 2, zm = isHalf(i) ? (i ? zb : za) : (za + zb) / 2
    if (!isHalf(i)) over(m, zm, false)
    for (const s of [-1, 1]) for (const [q, z] of [[a, za], [b, zb]]) if (q !== m) bar(k, k.steel, [0, m, zm - 0.1], [s * X, q, z - 0.1], k.detail ? 0.45 : 0.7, UP)
  }
}

/** The walks outside a pair of trusses, a surface on brackets with a fascia and a railing, from x0 to x1 either side. */
export function sideWalks(k: Kit, x0: number, x1: number, y0: number, y1: number, road: (y: number) => number, dz: number, every: number) {
  const ys = stations(y0, y1, k.detail ? 20 : 45), w = (y: number) => road(y) + dz
  for (const s of [-1, 1]) {
    const [a, b] = [s * x0, s * x1]
    band(k.walk, a, b, ys, w, w, { top: true })
    band(k.steel, a, b, ys, (y) => w(y) + 0.12, (y) => w(y) - 1.15, { out: true, bottom: true })
    band(k.steel, b - s * 0.12, b, ys, (y) => w(y) + 1.2, (y) => w(y) + (k.detail ? 1 : 0.9), { out: true, in: true })
    if (!k.detail) continue
    band(k.steel, b - s * 0.08, b, ys, (y) => w(y) + 0.65, (y) => w(y) + 0.53, { out: true, in: true })
    for (const y of stations(y0, y1, every)) strip(k.steel, [b, y, w(y)], [b, y, w(y) + 1.1], 0.16, [1, 0, 0])
    for (const y of stations(y0, y1, every * 2)) poly(k.steel, [[a, y, w(y) - 1.15], [b, y, w(y) - 1.15], [a, y, w(y) - 2.5]], [0, 1, 0])
  }
}

/** The floor of a truss or suspended span: a slab under the road, floor beams across, and the edge girders below it. */
export function floor(k: Kit, half: number, y0: number, y1: number, road: (y: number) => number, every: number, depth = 2.2) {
  const ys = stations(y0, y1, k.detail ? every : every * 3)
  for (let i = 0; i + 1 < ys.length; i++) {
    const [a, b] = [ys[i], ys[i + 1]], q = (x: number, y: number, dz: number): V3 => [x, y, road(y) + dz]
    poly(k.shade, [q(-half, a, -0.45), q(half, a, -0.45), q(half, b, -0.45), q(-half, b, -0.45)], UP)
    poly(k.shade, [q(-half, a, -1), q(half, a, -1), q(half, b, -1), q(-half, b, -1)], DOWN)
    if (!k.detail) continue
    for (const e of [-0.18, 0.18]) poly(k.shade, [q(-half, a + e, -1), q(half, a + e, -1), q(half * 0.8, a + e, -depth - 0.25), q(-half * 0.8, a + e, -depth - 0.25)], [0, e, 0])
    poly(k.shade, [q(-half * 0.8, a - 0.3, -depth - 0.25), q(half * 0.8, a - 0.3, -depth - 0.25), q(half * 0.8, a + 0.3, -depth - 0.25), q(-half * 0.8, a + 0.3, -depth - 0.25)], DOWN)
    for (const s of [-1, 1]) strip(k.shade, q(-half * s, a, -depth), q(half * s, b, -depth), 0.35, DOWN)
    for (const x of [-half * 0.6, -half * 0.2, half * 0.2, half * 0.6]) poly(k.shade, [q(x, a, -1), q(x, b, -1), q(x, b, -1.7), q(x, a, -1.7)], [1, 0, 0])
  }
}

/** A model made of surveyed decks: what is under each, its street lamps, and any walks among them (named `-path`). */
export type Survey = {
  decks: Record<string, Row[]>; bents: Record<string, [BentKind, number[][]]>; walls?: Record<string, number[][]>
  lamps: [number, number, string, number, number, number][]; site: Site
  /** Stations between which a deck's girders are shallow, for a road just under it. */
  shallow?: Record<string, number[]>
}
/** Girder depth by the kind of deck. */
const DEPTH: Record<BentKind, number> = { old: 3, new: 2.4, steel: 2.3 }
export function approaches(k: Kit, { decks, bents: under, walls: solidWalls = {}, lamps, site, shallow = {} }: Survey, ends: Record<string, [boolean, boolean]>, cage = false) {
  for (const [n, rows] of Object.entries(decks)) {
    const d = new Deck(rows, site)
    if (n.endsWith('-path')) {
      walkway(k, d, { cage })
      if (solidWalls[n]) walls(k, d, solidWalls[n], 0.85, 0.2)
      if (under[n]) bents(k, site, under[n][0], under[n][1], 0.85)
      continue
    }
    const depth = under[n] ? DEPTH[under[n][0]] : 2.4
    viaduct(k, d, { depth, shallow: shallow[n], ends: ends[n] ?? [false, false] })
    if (under[n]) bents(k, site, under[n][0], under[n][1], depth)
    if (solidWalls[n]) walls(k, d, solidWalls[n], depth)
  }
  streetLamps(k, lamps.map(([e, n, d, h, dir, reach]) => {
    const mid = (r: Row) => Math.hypot((r[0] + r[2]) / 2 - e, (r[1] + r[3]) / 2 - n), r = decks[d].reduce((a, b) => (mid(a) < mid(b) ? a : b))
    return [e - site.e, n - site.n, r[5] - site.d0, h, dir, reach > 4.5 ? reach / 2 : 0, reach > 4.5 ? reach / 2 : reach]
  }))
}

/** Write one level of a model, checked against its budget. */
export async function save(id: string, name: string, k: Kit, extras: Record<string, unknown>) {
  // At night the lamps on the cables and decks catch the steel a little; nothing on the bridge is floodlit.
  const parts = [
    { part: k.steel, material: { ...STEEL, doubleSided: true } }, { part: k.shade, material: { ...SHADE, doubleSided: true } }, { part: k.stone, material: STONE },
    { part: k.parapet, material: { ...PARAPET, doubleSided: true } }, { part: k.walk, material: WALK }, { part: k.lamp, material: LAMP },
  ].filter((p) => p.part.triangles)
  const low = Math.min(...parts.map(({ part }) => { let m = Infinity; for (let i = 1; i < part.pos.length; i += 3) m = Math.min(m, part.pos[i]); return m }))
  const triangles = countParts(parts), [most, bytes] = k.detail ? [40000, 1_500_000] : [6500, 250_000]
  const glb = writeGlb(name, parts, { license: 'CC0-1.0', ...extras }), file = `${id}${k.detail ? '.detail' : ''}.glb`
  console.log(`${file}: ${triangles} triangles, ${glb.length} bytes, lowest ${low.toFixed(2)};`, parts.map((p) => `${p.material.name} ${p.part.triangles}`).join(', '))
  if (triangles > most || glb.length > bytes) throw new Error(`${file} is over budget`)
  await Bun.write(new URL(`../models/${file}`, import.meta.url), glb)
}

// ---- The suspension span ------------------------------------------------------------

/** NAVD88 height of y = 0: where the map stands the model, the lowest ground under it. */
const D0 = -1.93
const nav = (z: number) => z - D0

const ROAD = piecewise(([[0, 47.88], [20, 47.85], [40, 47.73], [60, 47.54], [80, 47.27], [100, 46.92], [120, 46.46], [140, 45.93], [160, 45.32], [180, 44.63], [200, 43.88],
  [240, 42.42], [280, 41.02], [320, 39.6], [360, 38.16], [400, 36.65], [420, 35.93], [440, 35.26], [470, 34.3]] as [number, number][]).map(([a, z]) => [a, nav(z)]))
const road = (y: number) => ROAD(Math.abs(y))

const TY = 210.3                 // tower centres, |y|
const TRUSS = 14.55              // stiffening trusses, |x|
const CABLE = 14.93              // cables, |x|
const CHORD = 3.6, LOW = -3.0    // the trusses' top and bottom, from the road
const FRONT = { q: 415, w: 412 } // where the anchorages' upper blocks begin, |y|
const END = 431                  // the cables' bend down into the anchorages

const cable = (y: number) => {
  const a = Math.abs(y)
  return nav(a <= TY ? 55.13 + 9.29e-4 * a * a : a <= 424 ? 9.629e-4 * a * a - 0.8601 * a + 234.95 : 43.5)
}
/** The suspenders: 8.8 m apart, 23 each side of the middle and 23 on each side span. */
const HANG = 8.8
const hangers = [...Array.from({ length: 47 }, (_, i) => (i - 23) * HANG), ...[-1, 1].flatMap((s) => Array.from({ length: 22 }, (_, i) => s * (218.2 + i * HANG)))]
const spans: [number, number][] = [[-FRONT.q, -TY], [-TY, TY], [TY, FRONT.w]]

function trusses(k: Kit) {
  const top = (y: number) => road(y) + CHORD, bot = (y: number) => road(y) + LOW
  for (const s of [-1, 1]) for (const [a, b] of spans) {
    const x0 = s * (TRUSS - 0.4), x1 = s * (TRUSS + 0.4), ys = stations(a, b, k.detail ? 20 : 45)
    band(k.steel, x0, x1, ys, top, (y) => top(y) - 0.85, { out: true, in: true, top: true, bottom: k.detail })
    band(k.steel, x0, x1, ys, (y) => bot(y) + 0.85, bot, { out: true, in: true, top: k.detail, bottom: true })
    // The web: two panels to a suspender, a post at every other point and the diagonals between.
    const n = Math.round((b - a) / (k.detail ? HANG : HANG * 2)), step = (b - a) / n, t = (y: number) => top(y) - 0.8, u = (y: number) => bot(y) + 0.8
    for (let i = 0; i <= n; i++) {
      const y = a + i * step, m = y + step / 2
      if (k.detail) {
        beam(k.steel, [s * TRUSS, y, u(y)], [s * TRUSS, y, t(y)], 0.42, 0.5, [1, 0, 0])
        if (i < n) for (const [p, q] of [[y, m], [y + step, m]]) beam(k.steel, [s * TRUSS, p, t(p)], [s * TRUSS, q, u(q)], 0.5, 0.45, [1, 0, 0])
      } else if (i < n) for (const [p, q] of [[y, m], [y + step, m]]) strip(k.steel, [s * TRUSS, p, t(p)], [s * TRUSS, q, u(q)], 1.0, [1, 0, 0])
    }
    // The walkway outside the truss at its top, on brackets, and its railing.
    const w = (y: number) => road(y) + 3.12, wx0 = s * 15.2, wx1 = s * 17.4
    band(k.walk, wx0, wx1, ys, w, (y) => w(y) - 0.05, { top: true })
    band(k.steel, wx0, wx1, ys, (y) => w(y) + 0.12, (y) => w(y) - 0.65, { out: true, bottom: true })
    band(k.steel, wx1 - s * 0.12, wx1, ys, (y) => w(y) + 1.15, (y) => w(y) + (k.detail ? 0.93 : 0.85), { out: true, in: true, top: k.detail })
    if (k.detail) {
      band(k.steel, wx1 - s * 0.08, wx1, ys, (y) => w(y) + 0.6, (y) => w(y) + 0.5, { out: true, in: true })
      for (let i = 0; i < 2 * n; i++) {
        const y = a + (i + 0.5) * (step / 2)
        strip(k.steel, [wx1, y, w(y)], [wx1, y, w(y) + 1], 0.14, [1, 0, 0])
        if (i % 2) poly(k.steel, [[wx0 - s * 0.3, y, w(y) - 0.65], [wx1, y, w(y) - 0.65], [wx0 - s * 0.3, y, w(y) - 2]], [0, 1, 0])
      }
    }
  }
  for (const [a, b] of spans) floor(k, 14.1, a, b, road, 8.8, 2.8)
}

function cables(k: Kit) {
  const line = (x: number): V3[] => {
    const main = k.detail ? 12 : 26, out: V3[] = [[x, -END - 4, road(END + 4) + 0.2], [x, -END, nav(41.2)]]
    for (const [a, b] of [[-424, -TY], [-TY, TY], [TY, 424]]) out.push(...stations(a, b, main).slice(a === -424 ? 0 : 1).map((y) => [x, y, cable(y)] as V3))
    return [...out, [x, END, nav(41.2)], [x, END + 4, road(END + 4) + 0.2]]
  }
  for (const s of [-1, 1]) {
    const x = s * CABLE, path = line(x)
    tube(k.steel, path, k.detail ? 0.5 : 0.62, k.detail ? 8 : 5)
    for (const y of k.detail ? hangers : hangers.filter((_, i) => i % 3 === 0)) {
      const foot = road(y) + CHORD, z = cable(y), head = Math.min(road(y) + 7.75, z - 0.6)
      // Each suspender comes down into a pair of tall steel tubes on the truss.
      if (k.detail) {
        if (head > foot + 0.6) for (const e of [-0.42, 0.42]) tube(k.steel, [[x, y + e, foot - 0.1], [x, y + e, head]], 0.4, 6)
        if (head > foot + 0.6) poly(k.steel, [[x - 0.4, y - 0.8, head], [x + 0.4, y - 0.8, head], [x + 0.4, y + 0.8, head], [x - 0.4, y + 0.8, head]], [0, 0, 1])
        rod(k.steel, [x, y, Math.max(foot, head - 0.1)], [x, y, z], 0.17, 3)
        beam(k.steel, [x, y - 0.35, cable(y - 0.35)], [x, y + 0.35, cable(y + 0.35)], 1.25, 1.25, [1, 0, 0])
      } else if (head > foot + 1) for (const n of [[1, 0, 0], [0, 1, 0]] as V3[]) strip(k.steel, [x, y, foot], [x, y, head], 1.3, n)
    }
    // Lights along the cables, one at every suspender.
    for (const y of k.detail ? hangers : hangers.filter((_, i) => i % 2 === 0)) bead(k.lamp, [x, y, cable(y) + (k.detail ? 0.95 : 1.1)], k.detail ? 0.42 : 0.62, !k.detail)
  }
  if (k.detail) streetLamps(k, LAMPS.map((y) => [0, y, road(y), 9.4, 90, 3.1, 3.1]))
}

/** The street lamps down the middle, |x| = 0, as the lidar shows them. */
const LAMPS = [-408, -379, -351, -326, -298, -269, -242, -187, -157, -127, -98, -69, -41, -14, 13, 42, 68, 95, 123, 152, 179, 235, 264, 294, 322, 350, 380, 409, 443]

/** A strut between the legs, from z0 to z1, pierced with `n` crosses; `arch` hangs a curved haunch below it. */
function strut(k: Kit, yc: number, half: number, z0: number, z1: number, n: number, t: number, arch: number) {
  const p = k.steel, flange = 0.9
  for (const [a, b] of [[z0, z0 + flange], [z1 - flange, z1]]) solid(p, [[-half, yc - t, a], [half, yc - t, a], [half, yc + t, a], [-half, yc + t, a]], [[-half, yc - t, b], [half, yc - t, b], [half, yc + t, b], [-half, yc + t, b]], [true, true], [1, 3])
  const step = (2 * half) / n, lo = z0 + flange, hi = z1 - flange
  for (let i = 0; i < n; i++) {
    const [a, b] = [-half + i * step, -half + (i + 1) * step]
    if (i) box(p, a - 0.35, a + 0.35, yc - t, yc + t, lo, hi, { r: 0, bottom: false })
    if (k.detail) xPanel(p, a, b, lo, hi, yc, 1.35, t * 1.7)
    else for (const [q, r] of [[lo, hi], [hi, lo]]) strip(p, [a, yc, q], [b, yc, r], 1.5, [0, 1, 0])
  }
  if (!arch) return
  const m = k.detail ? 12 : 6, under = (x: number) => z0 - arch * (1 - Math.sqrt(Math.max(0, 1 - (x / half) ** 2)))
  for (let i = 0; i < m; i++) {
    const [a, b] = [-half + (2 * half * i) / m, -half + (2 * half * (i + 1)) / m]
    for (const e of [-1, 1]) poly(p, [[a, yc + e * t, z0], [b, yc + e * t, z0], [b, yc + e * t, under(b)], [a, yc + e * t, under(a)]], [0, e, 0])
    poly(p, [[a, yc - t, under(a)], [a, yc + t, under(a)], [b, yc + t, under(b)], [b, yc - t, under(b)]], [0, 0, -1])
  }
}

function tower(k: Kit, yc: number) {
  const deck = road(TY), p = k.steel, det = k.detail
  // The granite pier, stepped in from the ground.
  const foot = yc < 0 ? 9.4 : 8.2 // the ground is higher at the Queens tower
  const step: [number, number, number, number, number][] = [[20.4, 9.8, 0, foot, 0], [19.4, 8.4, foot, 10.7, 0.5], [17.9, 6.8, 10.7, 12.7, 0.4], [17.2, 5.4, 12.7, 14.8, 0.3]]
  for (const [hx, hy, a, b, r] of step) loftSolid(k.stone, [chamferedRect(-hx, hx, yc - hy, yc + hy, 1.6), chamferedRect(-hx + r, hx - r, yc - hy + r, yc + hy - r, 1.4)].map((q, i) => q.map(([x, y]) => [x, y, i ? nav(b) : Math.max(0, nav(a))] as V3)), [false, true])
  for (const s of [-1, 1]) {
    const x = s * CABLE
    // A leg: flared below the deck, straight above it, then the stepped top with its lantern.
    const leg: [number, number, number][] = [[14.8, 2.0, 3.5], [22, 1.75, 2.9], [31, 1.55, 2.4], [40, 1.45, 2.1], [97, 1.2, 1.95]]
    const at = (z: number, hx: number, hy: number, c = 0.3): V3[] => chamferedRect(x - hx, x + hx, yc - hy, yc + hy, c).map(([a, b]) => [a, b, nav(z)] as V3)
    loftSolid(p, leg.map(([z, a, b]) => at(z, a, b)), [false, true])
    // The cruciform section shows as a rib up the middle of every face.
    if (det) for (const [a, b] of [[0.55, 2.2], [1.42, 0.8]]) loftSolid(p, [[41, 1.12], [96.4, 1]].map(([z, f]) => at(z, a * f, b * f, 0.05)), [false, true])
    for (const [z0, z1, hx, hy] of [[97, 100.45, 1.2, 1.62], [100.45, 102.3, 0.95, 1.12], [102.3, 104.2, 0.72, 0.82]]) {
      loftSolid(p, [at(z0, hx, hy, 0.12), at(z1 - 0.15, hx, hy, 0.12), at(z1, hx - 0.12, hy - 0.12, 0.1)], [false, true])
      if (det) loftSolid(p, [at(z0, hx * 0.62, hy + 0.17, 0.05), at(z1 + 0.5, hx * 0.62, hy + 0.17, 0.05)], [false, true])
      if (det) loftSolid(p, [at(z0, hx + 0.17, hy * 0.62, 0.05), at(z1 + 0.5, hx + 0.17, hy * 0.62, 0.05)], [false, true])
    }
    tube(p, [[x, yc, nav(104.2)], [x, yc, nav(105.5)]], 0.55, det ? 8 : 5)
    solid(p, chamferedRect(x - 0.65, x + 0.65, yc - 0.65, yc + 0.65, 0.35).map(([a, b]) => [a, b, nav(105.5)] as V3), chamferedRect(x - 0.3, x + 0.3, yc - 0.3, yc + 0.3, 0.1).map(([a, b]) => [a, b, nav(106)] as V3))
    // The saddle's housing where the cable passes through.
    solid(p, [[x - 0.8, yc - 3.1, nav(94.1)], [x + 0.8, yc - 3.1, nav(94.1)], [x + 0.8, yc - 3.1, nav(94.9)], [x - 0.8, yc - 3.1, nav(94.9)]], [[x - 0.8, yc, nav(94.8)], [x + 0.8, yc, nav(94.8)], [x + 0.8, yc, nav(97.4)], [x - 0.8, yc, nav(97.4)]])
    solid(p, [[x - 0.8, yc + 3.1, nav(94.1)], [x + 0.8, yc + 3.1, nav(94.1)], [x + 0.8, yc + 3.1, nav(94.9)], [x - 0.8, yc + 3.1, nav(94.9)]], [[x - 0.8, yc, nav(94.8)], [x + 0.8, yc, nav(94.8)], [x + 0.8, yc, nav(97.4)], [x - 0.8, yc, nav(97.4)]])
    // The walkway passes the leg on its outer side.
    solid(p, [[x + s * 1.1, yc - 3.4, deck + 2.4], [x + s * 6.2, yc - 1.8, deck + 2.4], [x + s * 6.2, yc + 1.8, deck + 2.4], [x + s * 1.1, yc + 3.4, deck + 2.4]], [[x + s * 1.1, yc - 3.4, deck + 3.15], [x + s * 6.2, yc - 1.8, deck + 3.15], [x + s * 6.2, yc + 1.8, deck + 3.15], [x + s * 1.1, yc + 3.4, deck + 3.15]])
  }
  const half = CABLE - 1.1
  strut(k, yc, half, nav(89.9), nav(95.3), 5, 1.1, 0)                      // under the tops
  strut(k, yc, half, nav(53.4), nav(60.7), 5, 1.1, 3.6)                    // the portal over the road
  strut(k, yc, half - 0.3, nav(28.6), deck - 4.2, 3, 1.2, 5.5)               // under the deck
  for (const x of [-8.1, -2.7, 2.7, 8.1]) box(p, x - 0.42, x + 0.42, yc - 0.42, yc + 0.42, nav(60.7), nav(89.9), { r: 0, bottom: false })
  box(p, -8.1, 8.1, yc - 0.35, yc + 0.35, nav(74.9), nav(75.9), { r: 0 })
}

/** An anchorage: a concrete block whose river face leans back under the deck, with taller wings where the cables go in. */
function anchorage(k: Kit, s: number) {
  const f = s > 0 ? FRONT.w : FRONT.q, toe = s > 0 ? 400 : 405, back = s > 0 ? 470 : 466.5, y = (a: number) => s * a
  const lid = (a: number) => road(a) - 0.6, q = (x: number, a: number, z: number): V3 => [x, y(a), z]
  const quad = (x0: number, x1: number, a0: number, a1: number, z: (a: number) => number): V3[] => [q(x0, a0, z(a0)), q(x1, a0, z(a0)), q(x1, a1, z(a1)), q(x0, a1, z(a1))]
  const st = k.stone, zero = () => 0
  solid(st, quad(-20.6, 20.6, f, back, zero), quad(-20.6, 20.6, f, back, lid), [false, true])
  // The leaning front, narrower, up to the trusses' feet.
  solid(st, [q(-18, toe, 0), q(18, toe, 0), q(18, f, 0), q(-18, f, 0)], [q(-18, f - 1.2, road(f) - 3.3), q(18, f - 1.2, road(f) - 3.3), q(18, f, road(f) - 3.3), q(-18, f, road(f) - 3.3)], [false, true])
  for (const e of [-1, 1]) {
    // The wing by the cable, its top level at 40 m, and the parapet behind it.
    const [x0, x1] = [e * 17.2, e * 21]
    solid(st, quad(x0, x1, f, 433, lid), quad(x0, x1, f, 433, () => nav(40.1)), [false, true])
    solid(st, quad(e * 19.8, e * 20.8, 433, back, lid), quad(e * 19.8, e * 20.8, 433, back, (a) => road(a) + 1.1), [false, true])
    solid(k.parapet, quad(e * 16.2, e * 17.2, 426, 433, lid), quad(e * 16.2, e * 17.2, 426, 433, () => nav(38.9)), [false, true])
    // The buttress low on the side, and the plinth round the foot. The one on the Queens anchorage's west side, by the path, is a little shallower.
    const out = e < 0 && s < 0 ? 21.7 : 22.2
    solid(st, quad(e * 20.4, e * out, 447.5, back - 2, zero), quad(e * 20.4, e * out, 447.5, back - 2, () => nav(23)), [false, true])
    solid(st, quad(e * 20.4, e * 21.4, f - 0.6, 447.5, zero), quad(e * 20.4, e * 21.4, f - 0.6, 447.5, () => nav(s > 0 ? 7.7 : 15.6)), [false, true])
    if (k.detail) for (let i = 0; i < 6; i++) { const a = f + 6 + i * 4.6; solid(st, quad(e * 20.5, e * 21, a, a + 2.2, zero), quad(e * 20.5, e * 21, a, a + 2.2, () => nav(31.5)), [false, true]) }
    // The housing the cable goes down through.
    solid(k.steel, quad(e * 14, e * 15.9, 427.5, 436, (a) => road(a) - 0.5), quad(e * 14.2, e * 15.7, 427.5, 436, (a) => road(a) + 1.4))
    // The walkway comes down from the trusses' top to the road's level.
    const walk: [number, number][] = [[f, 3.12], [426, 3.05], [434, 0.05], [back + 1, 0]]
    for (let i = 0; i < 3; i++) { const [[a, za], [b, zb]] = [walk[i], walk[i + 1]]; poly(k.walk, [q(e * 15.95, a, road(a) + za), q(e * 17.15, a, road(a) + za), q(e * 17.15, b, road(b) + zb), q(e * 15.95, b, road(b) + zb)], [0, 0, 1]) }
  }
}

if (import.meta.main) for (const detail of [false, true]) {
  const k = newKit(detail)
  trusses(k)
  cables(k)
  for (const s of [-1, 1]) { tower(k, s * TY); anchorage(k, s) }
  await save('nyc-triborough-bridge', 'Triborough Bridge', k, {
    frame: 'Y up, -Z north, +X east, metres; origin midway between the towers, at the level of the river', bearing: 330.04, elevation: 0,
  })
}
