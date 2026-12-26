/**
 * Groß St. Martin, Köln: the Romanesque church by the Rhine with the square
 * crossing tower and its four corner turrets. The generator also exports the
 * Romanesque kit (windows, blind arches, friezes, dwarf galleries, apse roofs,
 * helms) that the other Romanesque churches of Köln build on.
 *
 * Frame: x along the nave towards the choir, y to the north, z up from the
 * street. Bearing 356.4. Anchor 6.96162, 50.93858.
 *
 * Sources
 * - Plan: OpenStreetMap way/25270980 and its building parts (ODbL).
 * - Heights: Geobasis NRW surface and terrain model, LoD2 and orthophoto
 *   (https://www.opengeodata.nrw.de, dl-de/zero-2-0).
 * - Tower height 75 m: KuLaDig, Landschaftsverband Rheinland
 *   (https://www.kuladig.de/Objektansicht/Drucken/KLD-343488), read in the
 *   search result only, the page itself did not open.
 * - Photos and drawings, Wikimedia Commons, https://commons.wikimedia.org/wiki/File:
 *   "Gross Sankt Martin, Koeln, from SE.jpg" (author not given, CC BY-SA 3.0)
 *   "Église Saint Martin - Cologne (DEA2) - 2026-09-29 - 8.jpg" (Chabe01, CC BY-SA 4.0)
 *   "Groß St Martin Westseite Frühling.jpg", "Köln - Groß St. Martin vom Dom.jpg",
 *   "Fischmarkt mit Groß St. Martin, Köln-6037.jpg", "Gross St Martin - Westportal.jpg",
 *   "Groß St. Martin bei Nacht.jpg" and "Groß St. Martin, Fischmarkt, Ratshausturm und
 *   Rheinpromenade Köln in der blauen Stunde-8850.jpg" (Raimond Spekking, CC BY-SA 4.0)
 *   "Gross St Martin - südwestliches Türmchen.jpg", "Gross St Martin - Aussenansicht
 *   Nordschiff.jpg", "Gross St Martin - Nordportal.jpg" (Raymond - Raimond Spekking, CC BY-SA 3.0)
 *   "Groß St. Martin Nordseite.jpg" (Photo.s, CC BY-SA 3.0 de)
 *   "Groß St. Martin vom Rheinufer aus.jpg" (TeKappa, CC BY-SA 4.0)
 *   "Koelner Altstadt im Schnee.jpg" (Franz Gerd Frank, CC BY-SA 4.0)
 *   "DKdm Stadt Köln Band7 Abt1 - 0423.jpg" and "- 0425.jpg" (Clemen and Rahtgens 1911, public domain)
 *   "Gross St Martin - Zeichnung 1896.jpg" (E. v. Rechenberg, public domain)
 *   "Groß St. Martin, Zwerggalerie, Zeichnung von Oscar Bluemner.jpg" (public domain)
 *
 * Measured: plan, eaves, ridges, turret positions (surface model and the 1911
 * elevation: 14.4 m apart, OSM's 15.6 m is too wide), top of the cross at about 80 m.
 * Published: 75 m to the ball on the spire.
 * Read from photos: stage heights of tower and turrets, openings, galleries
 * (21 arches to an apse, 11 to a tower side), portals, colours, night light.
 * Assumed: the south aisle and the south block repeat the north side, as they
 * are hardly to be seen in any open photo; the end wall of the north annex.
 * Simplified: the slab friezes have 5 slabs to an apse bay and 2 to a turret
 * side (really 6 and 3), the belfry 2 louvres to a light; the colonnettes of
 * the turrets' niches above the main cornice, the carving of the west portal
 * and the ornament of the cross are left out.
 *
 * LIFT: the terrain the map draws has a false pit inside the footprint and
 * stands 1.3 to 1.6 m above the model's base round the church. So plain wall
 * runs up to LIFT, and doors, windows and all heights count from there.
 */
import { Part, writeGlb, type V3 } from './mesh'
import { PALETTE, finish } from './palette'
import { closeUp, roomFor } from './close-backs'

// ===========================================================================
// ROMANESQUE KIT. Shared by the Köln churches: import from this file.
//
// Everything is drawn on a `Facet`: one flat piece of wall with its own
// coordinates, seen from outside:
//   s  metres along the wall, left to right
//   z  height
//   d  metres out of the wall's front plane (negative is into the wall)
// `walls()` turns a plan outline into facets that meet in mitred corners, so
// an apse is simply a many-sided outline, and every layer (wall, blind field,
// cornice) meets its neighbour at the corner whatever its depth.
//
// Relief is cut INTO the front plane, never laid on it: a window is a hole in
// the wall with four real reveals and the glass at the bottom of it. So there
// are no loose plates, and no two colours lie closer than the reveal's depth.
// ===========================================================================
export type XY = [number, number]
/** A closed outline on a facet, [s, z], counter-clockwise seen from outside. */
export type Contour = XY[]

export type Facet = {
  /** Length of the front plane; s runs 0..w. */
  w: number
  at: (s: number, z: number, d: number) => V3
  /** Left and right end of the plane `d` metres out: the mitre with the neighbours. */
  l: (d: number) => number
  r: (d: number) => number
  /** Normal at s: turned towards the neighbours where the wall is round. */
  n: (s: number) => V3
  round: boolean
  /** How many pieces the horizontal edges are cut into (curved walls). */
  cuts?: number
}

/** A triangle, unless it is degenerate. */
export function tri(p: Part, a: V3, b: V3, c: V3, n?: V3[]) {
  const u = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], v = [c[0] - a[0], c[1] - a[1], c[2] - a[2]]
  if (Math.hypot(u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]) < 1e-5) return
  p.tri(a, b, c, undefined, undefined, undefined, n)
}
export function quad(p: Part, a: V3, b: V3, c: V3, d: V3) { tri(p, a, b, c); tri(p, a, c, d) }

/**
 * Facets for a plan outline, counter-clockwise from above (the outside is on
 * the right). `round` shades it as a curve. An open outline has square ends.
 */
export function walls(pts: XY[], closed = false, round = false): Facet[] {
  const n = pts.length, m = closed ? n : n - 1
  const dir = (i: number) => { const a = pts[(i + n) % n], b = pts[(i + 1 + n) % n]; return Math.atan2(b[1] - a[1], b[0] - a[0]) }
  const turn = (i: number) => { // at the start of side i
    if (!closed && (i === 0 || i === m)) return 0
    let t = dir(i) - dir(i - 1)
    while (t > Math.PI) t -= 2 * Math.PI
    while (t < -Math.PI) t += 2 * Math.PI
    return t
  }
  return Array.from({ length: m }, (_, i) => {
    const a = pts[i], b = pts[(i + 1) % n], w = Math.hypot(b[0] - a[0], b[1] - a[1])
    const u = [(b[0] - a[0]) / w, (b[1] - a[1]) / w], t0 = turn(i), t1 = turn((i + 1) % (closed ? n : n + 1))
    const k0 = Math.tan(t0 / 2), k1 = Math.tan(t1 / 2), g = Math.atan2(-u[0], u[1])
    return {
      w, round,
      at: (s, z, d) => [a[0] + u[0] * s + u[1] * d, a[1] + u[1] * s - u[0] * d, z],
      l: (d) => -d * k0, r: (d) => w + d * k1,
      n: (s) => { const e = round ? g + (s / w - 0.5) * (s < w / 2 ? t0 : t1) : g; return [Math.cos(e), Math.sin(e), 0] },
    } satisfies Facet
  })
}

/**
 * A curved wall round (cx, cy), one bay from angle `a0` to `a1` (degrees,
 * counter-clockwise). Everything drawn on it bends with it. `cuts` is how many
 * straight pieces its mouldings have; give `moulding` the same `arc`.
 */
export function curve(cx: number, cy: number, r: number, a0: number, a1: number, cuts = 3): Facet {
  const w = (r * (a1 - a0) * Math.PI) / 180, g = (s: number) => ((a0 + ((a1 - a0) * s) / w) * Math.PI) / 180
  return { w, round: true, cuts, l: () => 0, r: () => w, n: (s) => [Math.cos(g(s)), Math.sin(g(s)), 0],
    at: (s, z, d) => { // on the straight piece between two cuts, where the mouldings run
      const i = Math.max(0, Math.min(cuts - 1, Math.floor((s / w) * cuts + 1e-9))), a = g((i * w) / cuts), b = g(((i + 1) * w) / cuts), t = (s / w) * cuts - i
      return [cx + (r + d) * (Math.cos(a) * (1 - t) + Math.cos(b) * t), cy + (r + d) * (Math.sin(a) * (1 - t) + Math.sin(b) * t), z]
    } }
}

/** Points of an arc in plan, for `walls`: `n` sides from angle `a0` to `a1` (degrees, 0 = east, counter-clockwise). */
export const arc = (cx: number, cy: number, r: number, a0: number, a1: number, n: number): XY[] =>
  Array.from({ length: n + 1 }, (_, i) => { const a = ((a0 + ((a1 - a0) * i) / n) * Math.PI) / 180; return [cx + r * Math.cos(a), cy + r * Math.sin(a)] })
/** A regular polygon with a side (not a corner) facing east, by its inner radius. */
export const ngon = (cx: number, cy: number, inner: number, n = 8, turn = 0): XY[] =>
  Array.from({ length: n }, (_, i) => { const a = ((i - 0.5) / n) * 2 * Math.PI + turn, r = inner / Math.cos(Math.PI / n); return [cx + r * Math.cos(a), cy + r * Math.sin(a)] })

/** The outline of a round-arched opening `w` wide about `c`: sill at `z0`, springing at `zs`. */
export function arch(c: number, w: number, z0: number, zs: number, seg = 8): Contour {
  const r = w / 2, out: Contour = [[c - r, z0], [c + r, z0]]
  for (let i = 0; i <= seg; i++) { const a = (Math.PI * i) / seg; out.push([c + r * Math.cos(a), zs + r * Math.sin(a)]) }
  return out
}
/** A pointed arch `w` wide whose point lies `rise` over the springing `zs`. */
export function pointed(c: number, w: number, z0: number, zs: number, rise: number, seg = 5): Contour {
  const h = w / 2, R = (h * h + rise * rise) / (2 * h), e = Math.asin(Math.min(1, rise / R)), out: Contour = [[c - h, z0], [c + h, z0]]
  for (let i = 0; i <= seg; i++) out.push([c + h - R + R * Math.cos((e * i) / seg), zs + R * Math.sin((e * i) / seg)])
  for (let i = seg - 1; i >= 0; i--) out.push([c - h + R - R * Math.cos((e * i) / seg), zs + R * Math.sin((e * i) / seg)])
  return out
}
export const rect = (s0: number, s1: number, z0: number, z1: number): Contour => [[s0, z0], [s1, z0], [s1, z1], [s0, z1]]
/** A round or lobed opening: `foils` lobes (0 = plain circle, 4 = quatrefoil). */
export function roundel(c: number, z: number, r: number, seg = 12, foils = 0): Contour {
  return Array.from({ length: seg }, (_, i) => {
    const a = ((i + 0.5) / seg) * 2 * Math.PI - Math.PI * 0.75
    const q = foils ? r * (0.72 + 0.28 * Math.abs(Math.cos((foils * (a - Math.PI / 2)) / 2))) : r
    return [c + q * Math.cos(a), z + q * Math.sin(a)]
  })
}

/** Fills a convex outline at depth `d` (a pane, the back of a niche). */
export function fill(p: Part, f: Facet, c: Contour, d: number) {
  for (let i = 1; i < c.length - 1; i++) flatTri(p, f, c[0], c[i], c[i + 1], d)
}
function flatTri(p: Part, f: Facet, a: XY, b: XY, c: XY, d: number) {
  tri(p, f.at(...a, d), f.at(...b, d), f.at(...c, d), f.round ? [f.n(a[0]), f.n(b[0]), f.n(c[0])] : undefined)
}

/**
 * A piece of wall at depth `d` with any number of holes: the outline and the
 * holes may have any shape, counter-clockwise. The holes must lie inside the
 * outline and apart from each other. Only the given points are used, so it
 * meets the reveals exactly.
 */
export function plate(p: Part, f: Facet, outer: Contour, holes: Contour[] = [], d = 0) {
  const area = (a: XY, b: XY, c: XY) => (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0])
  const same = (a: XY, b: XY) => Math.abs(a[0] - b[0]) < 1e-9 && Math.abs(a[1] - b[1]) < 1e-9
  const clean = (c: Contour) => c.filter((x, i) => !same(x, c[(i + 1) % c.length]))
  let ring = clean(outer)
  // cut the outline open to each hole, the rightmost hole first
  const todo = holes.map((h) => clean(h).reverse()).sort((x, y) => Math.max(...y.map((v) => v[0])) - Math.max(...x.map((v) => v[0])))
  const crosses = (a: XY, b: XY, c: XY, e: XY) => !same(a, c) && !same(a, e) && !same(b, c) && !same(b, e) && area(a, b, c) * area(a, b, e) < 1e-12 && area(c, e, a) * area(c, e, b) < 1e-12
  todo.forEach((h, q) => {
    const edges: [XY, XY][] = [ring, ...todo.slice(q)].flatMap((r) => r.map((x, i): [XY, XY] => [x, r[(i + 1) % r.length]]))
    let best = Infinity, bi = 0, bj = 0
    ring.forEach((a, i) => h.forEach((b, j) => {
      const l = Math.hypot(a[0] - b[0], a[1] - b[1])
      if (l >= best) return
      const u = ring[(i + ring.length - 1) % ring.length], v = ring[(i + 1) % ring.length] // the cut must leave the corner on its inside
      const inside = area(u, a, v) >= 0 ? area(u, a, b) >= -1e-12 && area(a, v, b) >= -1e-12 : area(u, a, b) >= -1e-12 || area(a, v, b) >= -1e-12
      if (!inside || edges.some(([c, e]) => crosses(a, b, c, e))) return
      best = l; bi = i; bj = j
    }))
    if (best === Infinity) throw new Error('plate: a hole touches the outline or another hole')
    ring = [...ring.slice(0, bi + 1), ...h.slice(bj), ...h.slice(0, bj + 1), ...ring.slice(bi)]
  })
  // clip ears, the roundest first
  const v = ring.slice()
  while (v.length > 3) {
    let at = -1, q = -1
    for (let i = 0; i < v.length; i++) {
      const a = v[(i + v.length - 1) % v.length], b = v[i], c = v[(i + 1) % v.length], s = area(a, b, c)
      if (s < -1e-10) continue
      const l = Math.max(Math.hypot(a[0] - b[0], a[1] - b[1]), Math.hypot(c[0] - b[0], c[1] - b[1]), Math.hypot(a[0] - c[0], a[1] - c[1]))
      const score = s < 1e-10 ? 1e-9 : s / (l * l)
      if (score <= q) continue
      if (s >= 1e-10 && v.some((x) => !same(x, a) && !same(x, b) && !same(x, c) && area(a, b, x) > -1e-10 && area(b, c, x) > -1e-10 && area(c, a, x) > -1e-10)) continue
      if (s < 1e-10 && !same(a, c) && (a[0] - b[0]) * (c[0] - b[0]) + (a[1] - b[1]) * (c[1] - b[1]) < 0 && v.length > 4) { if (at < 0) { at = i; q = 0 } continue }
      q = score; at = i
    }
    if (at < 0) throw new Error('plate: the outline crosses itself')
    const a = v[(at + v.length - 1) % v.length], b = v[at], c = v[(at + 1) % v.length]
    if (area(a, b, c) > 1e-10) flatTri(p, f, a, b, c, d)
    v.splice(at, 1)
  }
  flatTri(p, f, v[0], v[1], v[2], d)
}

/**
 * The strip between two outlines of the same count: the reveal of an opening,
 * straight or (with a smaller `b`) splayed. Bends under 50 degrees are shaded
 * round. `sill` false leaves out the first edge, the bottom.
 */
export function reveal(p: Part, f: Facet, a: Contour, da: number, b: Contour, db: number, sill = true) {
  const n = a.length, A = a.map((x) => f.at(...x, da)), B = b.map((x) => f.at(...x, db)), i0 = sill ? 0 : 1
  const N = A.map((_, i): V3 => { // of the side from i to i + 1
    const j = (i + 1) % n, u = A[j].map((x, q) => x - A[i][q]), v = B[i].map((x, q) => x - A[i][q]), c = [u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]], l = Math.hypot(...c) || 1
    return [c[0] / l, c[1] / l, c[2] / l]
  })
  const soft = (i: number, j: number): V3 => { const x = N[i], y = N[j]; if (x[0] * y[0] + x[1] * y[1] + x[2] * y[2] < 0.64) return x; const s = [x[0] + y[0], x[1] + y[1], x[2] + y[2]], l = Math.hypot(...s); return [s[0] / l, s[1] / l, s[2] / l] }
  for (let i = i0; i < n; i++) {
    const j = (i + 1) % n, na = soft(i, (i + n - 1) % n), nb = soft(i, j)
    tri(p, A[i], A[j], B[j], [na, nb, nb]); tri(p, A[i], B[j], B[i], [na, nb, na])
  }
}

/**
 * A round-arched window: an optional stepped outer order, a splayed reveal and
 * the glass set back at the bottom. Returns its outline: pass that to `plate`
 * as a hole.
 */
export function window(p: { wall: Part; glass: Part }, f: Facet, d: number,
  o: { c: number; w: number; z0: number; zs: number; seg?: number; depth?: number; splay?: number; order?: number }): Contour {
  const seg = o.seg ?? 8, st = o.order ?? 0, sp = o.splay ?? 0, inner = arch(o.c, o.w, o.z0, o.zs, seg), mid = arch(o.c, o.w + 2 * sp, o.z0 - sp * 0.8, o.zs, seg)
  let at = d, out = mid
  if (st) {
    out = arch(o.c, o.w + 2 * (sp + st), o.z0 - (sp + st) * 0.8, o.zs, seg)
    reveal(p.wall, f, out, d, out, d - 0.14); plate(p.wall, f, out, [mid], d - 0.14); at = d - 0.14
  }
  reveal(p.wall, f, mid, at, inner, at - (o.depth ?? 0.35)); fill(p.glass, f, inner, at - (o.depth ?? 0.35))
  return out
}

/**
 * A pair of lights under one round arch, with a column between them. `w` and
 * `zs` are the big arch; the lights are `lw` wide and spring at `lz`. `seg` cuts
 * the big arch, `lseg` the small ones. Returns the outline for `plate`.
 */
export function biforium(p: { wall: Part; glass: Part; shaft: Part }, f: Facet, d: number,
  o: { c: number; w: number; z0: number; zs: number; lw: number; lz: number; seg?: number; lseg?: number; step?: number; depth?: number; r?: number; sides?: number }): Contour {
  const seg = o.seg ?? 8, big = arch(o.c, o.w, o.z0, o.zs, seg), a = d - (o.step ?? 0.2), b = a - (o.depth ?? 0.35), m = (o.w / 2 - o.lw) * 0.42, e = o.lw / 2
  reveal(p.wall, f, big, d, big, a)
  const lights = [-1, 1].map((k) => arch(o.c + k * (e + m), o.lw, o.z0 + 0.04, o.lz, o.lseg ?? Math.max(3, seg - 2)))
  plate(p.wall, f, big, lights, a)
  for (const l of lights) { reveal(p.wall, f, l, a, l, b); fill(p.glass, f, l, b) }
  if (o.r) { const [x, y] = f.at(o.c, 0, a + o.r * 0.8), g = f.n(o.c); column(p.shaft, x, y, o.z0, o.lz + 0.05, o.r, o.sides ?? 6, Math.atan2(g[1], g[0]), o.r > 0.11) }
  return big
}

/**
 * The outline of a sunk wall field whose top edge is a Rundbogenfries of `n`
 * small arches. Crowns at `z1`. Use it with `sink`. `leg` is the share of the
 * wall between two arches, `corbel` how far that hangs below the springing, in radii.
 * `rake` makes the arches climb a gable: it gives the crowns' height at s, and
 * the outline then runs over both sides up to the middle.
 */
export function friezeField(s0: number, s1: number, z0: number, z1: number, n: number, o: { seg?: number; leg?: number; corbel?: number; rake?: (s: number) => number } = {}): Contour {
  const seg = o.seg ?? 6, pitch = (s1 - s0) / n, leg = pitch * (o.leg ?? 0.24), r = (pitch - leg) / 2, drop = r * (o.corbel ?? 0), out: Contour = [[s0, z0], [s1, z0]]
  let was = NaN
  for (let i = 0; i < n; i++) { // right to left
    const c = s1 - (i + 0.5) * pitch, top = o.rake ? o.rake(c + (c > (s0 + s1) / 2 ? pitch / 2 : -pitch / 2)) : z1, zs = top - r, zb = zs - drop
    if (zb !== was) { if (i) out.push([c + pitch / 2, was]); out.push([i ? c + pitch / 2 : s1, zb]) } // a step in a climbing frieze
    was = zb
    if (drop) out.push([c + r, zb])
    for (let k = 0; k <= seg; k++) { const a = (Math.PI * k) / seg; out.push([c + r * Math.cos(a), zs + r * Math.sin(a)]) }
    if (drop) out.push([c - r, zb])
  }
  out.push([s0, was])
  return out.filter((x, i) => i === 0 || Math.hypot(x[0] - out[i - 1][0], x[1] - out[i - 1][1]) > 1e-6)
}

/** Sinks a field of any outline `depth` into the wall: its sides (`rim`, a darker part makes low relief readable) and its back with `holes` in it. Returns the outline for `plate`. */
export function sink(p: Part, f: Facet, c: Contour, d: number, depth: number, holes: Contour[] = [], back: Part = p, rim: Part = p): Contour {
  reveal(rim, f, c, d, c, d - depth)
  if (holes.length || c.length > 5) plate(back, f, c, holes, d - depth); else fill(back, f, c, d - depth)
  return c
}
/** The outline of a whole facet from z0 to z1 at depth `d`; `n` cuts its top and bottom edge (on a curved wall, as the mouldings are cut). */
export function whole(f: Facet, z0: number, z1: number, d = 0, n = f.cuts ?? 1): Contour {
  const a = f.l(d), b = f.r(d), t = Array.from({ length: n + 1 }, (_, i) => a + ((b - a) * i) / n)
  return [...t.map((s): XY => [s, z0]), ...t.reverse().map((s): XY => [s, z1])]
}
/** A plain piece of wall over the whole facet, at depth `d`. */
export const plain = (p: Part, f: Facet, z0: number, z1: number, d = 0) => plate(p, f, whole(f, z0, z1, d), [], d)

/** A round (`n`-sided) column with a cushion capital and a block base. `base` false leaves the base out (small shafts). */
export function column(p: Part, x: number, y: number, z0: number, z1: number, r: number, n = 6, turn = 0, base = true) {
  const b = r * 1.45, hb = base ? r * 1.2 : 0, hc = r * 2.2, c = Math.cos(turn), s = Math.sin(turn)
  const q = (h: number, z: number): V3[] => ([[-h, -h], [h, -h], [h, h], [-h, h]] as XY[]).map(([u, v]) => [x + u * c - v * s, y + u * s + v * c, z])
  if (base) { p.loft([q(b, z0), q(b, z0 + hb)]); p.cap(q(b, z0 + hb), true) }
  const ring = (z: number) => Array.from({ length: n }, (_, i): V3 => { const a = ((i + 0.5) / n) * 2 * Math.PI + turn; return [x + r * Math.cos(a), y + r * Math.sin(a), z] })
  const lo = ring(z0 + hb), hi = ring(z1 - hc)
  for (let i = 0; i < n; i++) {
    const j = (i + 1) % n, nn = (v: V3): V3 => [(v[0] - x) / r, (v[1] - y) / r, 0]
    p.tri(lo[i], lo[j], hi[j], undefined, undefined, undefined, [nn(lo[i]), nn(lo[j]), nn(hi[j])]); p.tri(lo[i], hi[j], hi[i], undefined, undefined, undefined, [nn(lo[i]), nn(hi[j]), nn(hi[i])])
  }
  p.loft([q(r * 0.9, z1 - hc), q(b, z1)]); p.cap(q(b, z1), true)
}

/** Half a small shaft with its capital, standing against a wall: three sides, `g` its outward normal. For nook shafts too small for `column`. */
export function engaged(p: Part, x: number, y: number, z0: number, z1: number, r: number, g: V3) {
  const at = (a: number, b: number, z: number): V3 => [x - g[1] * a + g[0] * b, y + g[0] * a + g[1] * b, z], hc = r * 2.2, c = r * 1.4 // a to the right seen from outside, b out
  const s = [at(-r, -r, 0), at(-r * 0.5, r * 0.8, 0), at(r * 0.5, r * 0.8, 0), at(r, -r, 0)], t = [at(-c, -r, 0), at(-c, c, 0), at(c, c, 0), at(c, -r, 0)], up = (v: V3, z: number): V3 => [v[0], v[1], z]
  for (let i = 0; i < 3; i++) { quad(p, up(s[i], z0), up(s[i + 1], z0), up(s[i + 1], z1 - hc), up(s[i], z1 - hc)); quad(p, up(s[i], z1 - hc), up(s[i + 1], z1 - hc), up(t[i + 1], z1), up(t[i], z1)) }
}

/**
 * Zwerggalerie (dwarf gallery): a real passage behind `n` round arches, `deep`
 * metres into the wall, from the sill `z0` to the top of the wall over the
 * arches `z1`. It runs on round the corner to the next facet; `ends` closes it
 * where it stops. `s0`/`s1` leave a pier at either side of the facet. Columns
 * stand at the springings (`r`: their radius, 0 for none); at a pier each side
 * has its own; `t` is the depth of the arches they stand under. `dark(i)` backs an arch with `glass` (an opening) instead of wall.
 */
export function dwarfGallery(p: { wall: Part; shaft: Part; glass: Part }, f: Facet, z0: number, z1: number, n: number,
  o: { deep?: number; t?: number; leg?: number; spring: number; r?: number; seg?: number; sides?: number; ends?: [boolean, boolean]; s0?: number; s1?: number; dark?: (i: number) => boolean }) {
  const D = o.deep ?? 0.9, t = o.t ?? 0.34, s0 = o.s0 ?? 0, s1 = o.s1 ?? f.w, pitch = (s1 - s0) / n, seg = o.seg ?? 6, leg = pitch * (o.leg ?? 0.2), r = (pitch - leg) / 2
  const zs = o.spring, ceil = Math.min(z1, zs + r + 0.05), a0 = f.l(0), b0 = f.r(0), k = f.cuts ?? 1
  // the wall over the arches: one outline, its lower edge the arches from right to left
  const low: Contour = []
  for (let i = n - 1; i >= 0; i--) {
    const c = s0 + (i + 0.5) * pitch
    for (let j = 0; j <= seg; j++) { const a = (Math.PI * j) / seg; low.push([c + r * Math.cos(a), zs + r * Math.sin(a)]) }
  }
  const edge: Contour = [[b0, zs], ...low, [a0, zs]], tops = Array.from({ length: k + 1 }, (_, i): XY => [a0 + ((b0 - a0) * i) / k, z1])
  plate(p.wall, f, [...edge.slice().reverse(), ...tops.reverse()], [], 0)
  const back = (x: XY): XY => (x[0] === a0 ? [f.l(-D), x[1]] : x[0] === b0 ? [f.r(-D), x[1]] : x)
  const E = [edge[edge.length - 1], ...edge.slice(0, -1)] // the closing edge first, so that `reveal` leaves it out
  reveal(p.wall, f, E, 0, E.map(back), -D, false) // each arch is a small vault back to the wall, which closes the shell
  const cut = (d: number) => { const a = f.l(d), b = f.r(d); return Array.from({ length: k + 1 }, (_, i) => a + ((b - a) * i) / k) }
  const F = cut(0), B = cut(-D)
  for (let i = 0; i < k; i++) {
    quad(p.wall, f.at(F[i], z0, 0), f.at(F[i + 1], z0, 0), f.at(B[i + 1], z0, -D), f.at(B[i], z0, -D)) // floor
  }
  if (!o.dark) for (let i = 0; i < k; i++) fill(p.glass, f, rect(B[i], B[i + 1], z0, ceil), -D)
  else for (let i = 0; i < n; i++) fill(o.dark(i) ? p.glass : p.wall, f, rect(i ? s0 + i * pitch : f.l(-D), i < n - 1 ? s0 + (i + 1) * pitch : f.r(-D), z0, ceil), -D)
  if (o.ends?.[0]) quad(p.glass, f.at(a0, z0, 0), f.at(a0, z0, -D), f.at(a0, ceil, -D), f.at(a0, ceil, 0))
  if (o.ends?.[1]) quad(p.glass, f.at(b0, z0, -D), f.at(b0, z0, 0), f.at(b0, ceil, 0), f.at(b0, ceil, -D))
  const cr = o.r ?? Math.min(0.11, leg * 0.45)
  if (cr) for (let i = 0; i <= n; i++) {
    const s = s0 + i * pitch
    if ((i === 0 && s0 - cr * 1.5 < a0) || (i === n && s1 + cr * 1.5 > b0)) continue // cut off by the wall it ends at, or the next facet's
    const [x, y] = f.at(s, 0, -t / 2), g = f.n(s)
    column(p.shaft, x, y, z0, zs, cr, o.sides ?? 6, Math.atan2(g[1], g[0]), cr > 0.11)
  }
}

/**
 * Plattenfries: the band of dark slabs in a pale frame under a gallery: one
 * sunk strip along the whole facet with two rails, and `n` posts standing in
 * it (one on the facet's left edge, so the next facet closes the row).
 */
export function slabFrieze(p: { frame: Part; slab: Part }, f: Facet, z0: number, z1: number, n: number, o: { post?: number; rail?: number; depth?: number; d?: number; s0?: number; s1?: number } = {}) {
  const d = o.d ?? 0, e = d - (o.depth ?? 0.14), a = o.s0 ?? f.l(d), b = o.s1 ?? f.r(d), w = o.post ?? 0.16, h = o.rail ?? 0.12, k = f.cuts ?? 1, pitch = (b - a) / n
  for (let i = 0; i < k; i++) {
    const s = (q: number, j: number) => { const x = f.l(q), y = f.r(q); return x + ((y - x) * j) / k }, [x0, x1, y0, y1] = [s(d, i), s(d, i + 1), s(e, i), s(e, i + 1)]
    fill(p.frame, f, rect(x0, x1, z0, z0 + h), d); fill(p.frame, f, rect(x0, x1, z1 - h, z1), d); fill(p.slab, f, rect(y0, y1, z0 + h, z1 - h), e)
    quad(p.frame, f.at(x0, z0 + h, d), f.at(x1, z0 + h, d), f.at(y1, z0 + h, e), f.at(y0, z0 + h, e)); quad(p.frame, f.at(y0, z1 - h, e), f.at(y1, z1 - h, e), f.at(x1, z1 - h, d), f.at(x0, z1 - h, d))
  }
  const half = (mitre: number) => Math.max(w / 2, mitre + 0.01) // round a sharp corner as wide as the strip is deep, or one looks in behind it
  for (let i = 0; i <= n; i++) { // half a post at either end, meeting the neighbour's
    const c = a + i * pitch, x0 = i === n ? c - half(f.r(d) - f.r(e)) : i ? c - w / 2 : c, x1 = i === 0 ? c + half(f.l(e) - f.l(d)) : i < n ? c + w / 2 : c
    fill(p.frame, f, rect(x0, x1, z0 + h, z1 - h), d)
    if (i) quad(p.frame, f.at(x0, z0 + h, e), f.at(x0, z0 + h, d), f.at(x0, z1 - h, d), f.at(x0, z1 - h, e))
    if (i < n) quad(p.frame, f.at(x1, z0 + h, d), f.at(x1, z0 + h, e), f.at(x1, z1 - h, e), f.at(x1, z1 - h, d))
  }
}

/**
 * A straight bar on a facet from a to b, `h` high (across), standing out from
 * depth `d0` to `d1`: a gable's rake, a sill, a tracery bar, a louvre. `skip`
 * leaves out faces that touch a wall: 'e' the two ends, 't' the top.
 */
export function bar(p: Part, f: Facet, a: XY, b: XY, h: number, d0: number, d1: number, skip = '') {
  const l = Math.hypot(b[0] - a[0], b[1] - a[1]), u = [(b[0] - a[0]) / l, (b[1] - a[1]) / l], n = [-u[1] * h, u[0] * h]
  const c: Contour = [a, b, [b[0] + n[0], b[1] + n[1]], [a[0] + n[0], a[1] + n[1]]]
  fill(p, f, c, d1)
  for (let i = 0; i < 4; i++) { if ((i % 2 && skip.includes('e')) || (i === 2 && skip.includes('t'))) continue; const j = (i + 1) % 4; quad(p, f.at(...c[i], d0), f.at(...c[j], d0), f.at(...c[j], d1), f.at(...c[i], d1)) }
}

/** The coping of a gable as one mitred chevron: apex at `top` over `c`, down to both sides over `half`, `h` thick, standing out `d`. */
export function gableCoping(p: Part, f: Facet, c: number, half: number, z0: number, top: number, h: number, d: number) {
  const v = h * Math.hypot(1, (top - z0) / half), A: Contour = [[c - half, z0 - v], [c, top - v], [c + half, z0 - v], [c + half, z0], [c, top], [c - half, z0]]
  fill(p, f, [A[0], A[1], A[4], A[5]], d); fill(p, f, [A[1], A[2], A[3], A[4]], d)
  A.forEach((a, i) => { const b = A[(i + 1) % 6]; quad(p, f.at(...a, 0), f.at(...b, 0), f.at(...b, d), f.at(...a, d)) })
}

/**
 * A moulding swept along a plan outline (counter-clockwise, outside on the
 * right): string course, cornice, plinth or eaves. `profile` runs from the
 * wall at the bottom, out, and back to the wall at the top, as [out, z]. Its
 * underside is part of it. Open ends are capped. `only` leaves out sides that
 * stand inside another part.
 */
export function moulding(p: Part, pts: XY[], closed: boolean, profile: [number, number][], round = false, only: (side: number) => boolean = () => true) {
  const F = walls(pts, closed, round)
  F.forEach((f, i) => {
    if (!only(i)) return
    for (let k = 0; k < profile.length - 1; k++) {
      const [d0, z0] = profile[k], [d1, z1] = profile[k + 1]
      const q = [f.at(f.l(d0), z0, d0), f.at(f.r(d0), z0, d0), f.at(f.r(d1), z1, d1), f.at(f.l(d1), z1, d1)]
      if (!round) { quad(p, q[0], q[1], q[2], q[3]); continue }
      const h = Math.hypot(d1 - d0, z1 - z0) || 1, o = (z1 - z0) / h, v = (d0 - d1) / h, a = f.n(0), b = f.n(f.w)
      const na: V3 = [a[0] * o, a[1] * o, v], nb: V3 = [b[0] * o, b[1] * o, v]
      tri(p, q[0], q[1], q[2], [na, nb, nb]); tri(p, q[0], q[2], q[3], [na, nb, na])
    }
    if (closed) return
    const c = profile.map(([d, z]) => [d, z] as XY)
    if (i === 0) for (let k = 1; k < c.length - 1; k++) tri(p, f.at(0, c[0][1], c[0][0]), f.at(0, c[k][1], c[k][0]), f.at(0, c[k + 1][1], c[k + 1][0]))
    if (i === F.length - 1) for (let k = 1; k < c.length - 1; k++) tri(p, f.at(f.w, c[0][1], c[0][0]), f.at(f.w, c[k + 1][1], c[k + 1][0]), f.at(f.w, c[k][1], c[k][0]))
  })
}
/** A cornice profile: `out` metres wide and `h` high on top of the wall at `z`, with a sloped underside. */
export const cornice = (z: number, out: number, h: number): [number, number][] => [[0, z], [out, z + h * 0.55], [out, z + h], [0, z + h]]

/** A roof running from an eaves line up to one point: a cone (`round`) or a pyramid. Closed underneath when `floor` is set. */
export function coneRoof(p: Part, eaves: V3[], apex: V3, o: { round?: boolean; closed?: boolean; floor?: boolean } = {}) {
  const n = eaves.length, m = o.closed ? n : n - 1
  const N = (i: number): V3 => { // across the two faces that meet in the ridge at i
    const e = eaves[i], c: V3 = [e[0] - apex[0], e[1] - apex[1], 0], h = Math.hypot(c[0], c[1]), v = apex[2] - e[2], l = Math.hypot(h, v)
    return [(c[0] / h) * (v / l), (c[1] / h) * (v / l), h / l]
  }
  for (let i = 0; i < m; i++) {
    const j = (i + 1) % n, a = N(i), b = N(j)
    tri(p, eaves[i], eaves[j], apex, o.round ? [a, b, [a[0] + b[0], a[1] + b[1], a[2] + b[2]].map((x) => x / Math.hypot(a[0] + b[0], a[1] + b[1], a[2] + b[2])) as V3] : undefined)
  }
  if (o.floor) for (let i = 1; i < n - 1; i++) tri(p, eaves[0], eaves[i + 1], eaves[i])
}

/** A gabled roof as a closed slab `t` thick over [x0,x1]×[y0,y1], its ridge along `axis`. `z0` is the underside at the eaves line. */
export function gableRoof(p: Part, x0: number, x1: number, y0: number, y1: number, z0: number, ridge: number, axis: 'x' | 'y', t = 0.25) {
  const P = (u: number, v: number, z: number): V3 => (axis === 'x' ? [u, v, z] : [v, u, z])
  const [a0, a1, b0, b1] = axis === 'x' ? [x0, x1, y0, y1] : [y0, y1, x0, x1], c = (b0 + b1) / 2
  const S: XY[] = [[b0, z0], [c, ridge], [b1, z0], [b1, z0 + t], [c, ridge + t], [b0, z0 + t]]
  const Q = (a: V3, b: V3, g: V3, d: V3) => (axis === 'x' ? quad(p, a, b, g, d) : quad(p, d, g, b, a))
  for (let i = 0; i < 6; i++) { const s = S[i], e = S[(i + 1) % 6]; Q(P(a1, ...s), P(a0, ...s), P(a0, ...e), P(a1, ...e)) }
  for (const [u, k] of [[a0, 0], [a1, 1]]) for (const g of [[0, 1, 4, 5], [1, 2, 3, 4]]) {
    const v = g.map((i) => P(u, ...S[i])); if (k) Q(v[0], v[1], v[2], v[3]); else Q(v[3], v[2], v[1], v[0])
  }
}

/** The four corners of a square, counter-clockwise from the south-west. */
export const sq = (cx: number, cy: number, h: number): XY[] => [[cx - h, cy - h], [cx + h, cy - h], [cx + h, cy + h], [cx - h, cy + h]]

/**
 * Rhombic helm (Rautendach): four gables of height `gable` on a square tower
 * and four diamonds that rise from the corners, between the gables, to one
 * point (flat diamonds when `apex` is `z0` + 2 × `gable`). Draws the gable walls into `wall` and the roof into `roof`.
 * `over` is how far the roof stands past the walls, with its own underside.
 */
export function rhombicHelm(p: { wall: Part; roof: Part }, cx: number, cy: number, h: number, z0: number, gable: number, apex: number, over = 0.25) {
  const c = sq(cx, cy, h), H = h + over, C = sq(cx, cy, H), dz = over * 0.6
  const top: V3 = [cx, cy, apex], mid = (i: number, r: number): XY => [cx + [0, r, 0, -r][i], cy + [-r, 0, r, 0][i]] // the gable over side i
  for (let i = 0; i < 4; i++) {
    const j = (i + 1) % 4, k = (i + 3) % 4, e = z0 - dz
    tri(p.wall, [...c[i], z0], [...c[j], z0], [...mid(i, h), z0 + gable])
    const b: V3 = [...C[i], e], gl: V3 = [...mid(k, H), z0 + gable], gr: V3 = [...mid(i, H), z0 + gable] // the diamond over corner i
    tri(p.roof, b, gr, top); tri(p.roof, b, top, gl)
    const wb: V3 = [...c[i], e - 0.05], wr: V3 = [...mid(i, h), z0 + gable - 0.15], wl: V3 = [...mid(k, h), z0 + gable - 0.15]
    quad(p.roof, b, wb, wr, gr); quad(p.roof, gl, wl, wb, b) // the undersides along the gables
  }
}

/**
 * Folded roof (Faltdach): a steep gable on every side of a polygon and a
 * pleated spire, whose ridges run from the gable tops and whose valleys run
 * from the corners. Works for any convex plan (square, octagon). `valley`
 * (0..1) is how deep the folds are cut: 1 is a plain pyramid from the corners.
 */
export function foldedHelm(p: { wall: Part; roof: Part }, plan: XY[], z0: number, gable: number, apex: V3, over = 0.15) {
  const n = plan.length, [cx, cy] = apex, G = walls(plan, true)
  const g = G.map((f): V3 => f.at(f.w / 2, z0 + gable, over)), k = plan.map(([x, y], i): V3 => { const f = G[i]; return f.at(f.l(over), z0 - over * 0.5, over) })
  for (let i = 0; i < n; i++) {
    const f = G[i], j = (i + 1) % n
    tri(p.wall, f.at(0, z0, 0), f.at(f.w, z0, 0), f.at(f.w / 2, z0 + gable, 0))
    tri(p.roof, k[i], g[i], [cx, cy, apex[2]]); tri(p.roof, g[i], k[j], [cx, cy, apex[2]])
    const a = f.at(0, z0 - over * 0.5 - 0.05, 0), t = f.at(f.w / 2, z0 + gable - 0.12, 0), b = f.at(f.w, z0 - over * 0.5 - 0.05, 0)
    quad(p.roof, k[i], a, t, g[i]); quad(p.roof, g[i], t, b, k[j])
  }
}

/** A spire on any plan, optionally flared at the foot (`foot`: how far out, how high), closed underneath. */
export function spire(p: Part, plan: XY[], z0: number, apex: V3, o: { over?: number; foot?: [number, number]; round?: boolean } = {}) {
  const F = walls(plan, true), out = (d: number, z: number) => F.map((f): V3 => f.at(f.l(d), z, d)), ov = o.over ?? 0.2
  const lo = out(ov + (o.foot?.[0] ?? 0), z0)
  let e = lo
  if (o.foot) { e = out(ov, z0 + o.foot[1]); for (let i = 0; i < lo.length; i++) { const j = (i + 1) % lo.length; quad(p, lo[i], lo[j], e[j], e[i]) } }
  coneRoof(p, e, apex, { round: o.round, closed: true })
  for (let i = 1; i < lo.length - 1; i++) tri(p, lo[0], lo[i + 1], lo[i])
}

/**
 * The octagonal spire of a square tower, spread at its foot: each side runs
 * down to the whole eaves line, and a triangle fills each corner. `r1` is the
 * octagon's inner radius at `z1`, where the spread begins. Closed underneath.
 */
export function broachSpire(p: Part, cx: number, cy: number, h: number, z0: number, r1: number, z1: number, apex: number, over = 0.3) {
  const c = sq(cx, cy, h + over).map(([x, y]): V3 => [x, y, z0]), o = ngon(cx, cy, r1).map(([x, y]): V3 => [x, y, z1]) // o[i], o[i+1]: side i, 0 = east
  for (const [side, a, b] of [[0, 1, 2], [2, 2, 3], [4, 3, 0], [6, 0, 1]]) quad(p, c[a], c[b], o[(side + 1) % 8], o[side])
  for (const [side, a] of [[1, 2], [3, 3], [5, 0], [7, 1]]) tri(p, c[a], o[(side + 1) % 8], o[side])
  for (let i = 0; i < 8; i++) tri(p, o[i], o[(i + 1) % 8], [cx, cy, apex])
  quad(p, c[3], c[2], c[1], c[0])
}

/** A ball on a tapering rod: the finial of a tower. `z` is the roof's point, `zb` the ball's centre. */
export function ball(p: Part, x: number, y: number, z: number, zb: number, r: number, n = 8) {
  const o = (q: number, h: number): V3[] => Array.from({ length: n }, (_, i): V3 => { const a = (i * 2 * Math.PI) / n; return [x + q * Math.cos(a), y + q * Math.sin(a), h] })
  p.loft([o(r * 0.6, z - r * 0.9), o(r * 0.26, z + r * 1.1), o(r * 0.22, zb - r * 0.92), o(r * 0.75, zb - r * 0.66), o(r, zb), o(r * 0.75, zb + r * 0.66)])
  const t = o(r * 0.75, zb + r * 0.66); for (let i = 0; i < n; i++) tri(p, t[i], t[(i + 1) % n], [x, y, zb + r])
}

/** A cross on a stem from `z` to `z + h`, its arms `w` wide along `axis`; closed. */
export function finialCross(p: Part, x: number, y: number, z: number, h: number, w: number, t = 0.14, axis: 'x' | 'y' = 'y') {
  const box = (a: number, b: number, z0: number, z1: number) => { const [u, v] = axis === 'x' ? [a, b] : [b, a], q = (k: number): V3[] => [[x - u, y - v, k], [x + u, y - v, k], [x + u, y + v, k], [x - u, y + v, k]]; p.loft([q(z0), q(z1)]); p.cap(q(z1), true); p.cap(q(z0), false) }
  box(t / 2, t / 2, z, z + h); box(w / 2, t * 0.42, z + h - w * 0.62, z + h - w * 0.62 + t)
}

/** A flat roof slab with any plan, `t` thick below its top face; closed. The corners run counter-clockwise from above. */
export function roofSlab(p: Part, top: V3[], t = 0.25) {
  const low = top.map(([x, y, z]): V3 => [x, y, z - t])
  p.loft([low, top]); for (let i = 1; i < top.length - 1; i++) { tri(p, top[0], top[i], top[i + 1]); tri(p, low[0], low[i + 1], low[i]) }
}
/** A closed box from [x0,y0,z0] to [x1,y1,z1]. With `slope` its top falls by that much towards the outside, given as a compass side. */
export function block(p: Part, x0: number, x1: number, y0: number, y1: number, z0: number, z1: number, slope = 0, side: 'n' | 's' | 'e' | 'w' = 'n') {
  const h = (x: number, y: number) => z1 - ((side === 'n' ? y === y1 : side === 's' ? y === y0 : side === 'e' ? x === x1 : x === x0) ? slope : 0)
  const q = ([[x0, y0], [x1, y0], [x1, y1], [x0, y1]] as XY[]), lo = q.map(([x, y]): V3 => [x, y, z0]), hi = q.map(([x, y]): V3 => [x, y, h(x, y)])
  p.loft([lo, hi]); quad(p, hi[0], hi[1], hi[2], hi[3]); quad(p, lo[3], lo[2], lo[1], lo[0])
}

// ===========================================================================
// GROSS ST. MARTIN
// ===========================================================================
const LIFT = 1.5
const CX = 10.7, CY = -3.3 // the crossing
const DEG = Math.PI / 180
/** Side k of the crossing (0 south, 1 east, 2 north, 3 west): `a` along it, left to right seen from outside, `o` outwards. */
const P = (k: number, a: number, o: number): XY => [[CX + a, CY - o], [CX + o, CY + a], [CX - a, CY + o], [CX - o, CY - a]][k % 4] as XY

function build(hi: boolean) {
  const stone = new Part(), trim = new Part(), roof = new Part(), glass = new Part(), dark = new Part(), green = new Part()
  const w = { wall: stone, glass }, S = (n: number, low = 4) => (hi ? n : low)
  const slim = (z: number, o: number, h: number): [number, number][] => (hi ? cornice(z, o, h) : [[0, z], [o, z + h * 0.7], [0, z + h]])

  // ---- the three apses: 7 bays each
  const R = 7.35, B = 9.5
  for (const k of [0, 1, 2]) {
    const [ax, ay] = P(k, 0, B), mid = [-90, 0, 90][k], cuts = 2, ring = arc(ax, ay, R, mid - 90, mid + 90, 7 * cuts)
    for (let b = 0; b < 7; b++) {
      const f = curve(ax, ay, R, mid - 90 + (b * 180) / 7, mid - 90 + ((b + 1) * 180) / 7, cuts), c = f.w / 2, lit = b % 2 === 1
      // the wall from the ground up, open where the north portal stands before it
      const foot = (z: number): Contour => (k !== 2 || b < 4 || b > 5 ? whole(f, -LIFT, z) : b === 5 ? whole(f, 5.7, z) : [[0, -LIFT], [c, -LIFT], [c, 5.7], [f.w, 5.7], [f.w, z], [c, z], [0, z]])
      if (hi) {
        plate(stone, f, foot(5.9))
        plate(stone, f, whole(f, 5.9, 9.3), (k === 2 && b > 4) || (k === 0 && b < 2) ? [] : [sink(stone, f, arch(c, 2.35, 6.3, 7.75, 6), 0, 0.22, [], stone, trim)])
        const inner = lit ? [window(w, f, -0.28, { c, w: 1.6, z0: 10.7, zs: 14.2, splay: 0.24, depth: 0.45, seg: 7 })] : []
        plate(stone, f, whole(f, 9.3, 16), (k === 2 && b === 6) || (k === 0 && b === 0) ? [] : [sink(stone, f, arch(c, 2.56, 10, 14.35, 8), 0, 0.28, inner, stone, trim)])
        const [x, y] = f.at(0, 0, 0.02); if (b) column(trim, x, y, 10, 14.35, 0.19, 5, f.n(0)[1] && Math.atan2(f.n(0)[1], f.n(0)[0]))
        slabFrieze({ frame: trim, slab: dark }, f, 16.25, 17.45, 5, { post: 0.17, rail: 0.13 })
        dwarfGallery({ wall: stone, shaft: trim, glass: dark }, f, 17.45, 20, 3, { spring: 18.8, s0: 0.2, s1: f.w - 0.2, deep: 0.8, r: 0.1, seg: 5, leg: 0.18, sides: 4 })
        for (let i = 0; i < 3; i++) bar(trim, f, [f.w / 6 + (i * f.w) / 3 - 0.15, 19.5], [f.w / 6 + (i * f.w) / 3 + 0.15, 19.5], 0.62, 0, 0.2, 't')
      } else {
        plate(stone, f, foot(16), lit ? [window(w, f, 0, { c, w: 1.9, z0: 10.4, zs: 14.2, depth: 0.45, seg: 4 })] : [])
        const h = rect(0.35, f.w - 0.35, 17.5, 19.3)
        plate(stone, f, whole(f, 16, 20), [sink(stone, f, h, 0, 0.6, [], dark)])
      }
    }
    if (hi) { moulding(stone, ring, false, [[0.16, -LIFT], [0.16, 0.6], [0, 0.75]], true, (i) => k !== 2 || i < 9 || i > 11); moulding(trim, ring, false, [[0, 9.3], [0.2, 9.55], [0, 9.85]], true) }
    if (hi) moulding(trim, ring, false, [[0, 15.95], [0.2, 16.15], [0, 16.27]], true)
    moulding(trim, ring, false, slim(19.9, 0.4, 0.5), true)
    const e = arc(ax, ay, R + 0.46, mid - 90, mid + 90, 7 * cuts).map(([x, y]): V3 => [x, y, 20.4]), top: V3 = [ax, ay, 25.5]
    coneRoof(roof, e, top, { round: true, floor: true }); tri(roof, e[e.length - 1], e[0], top)
  }

  // ---- the arms with their gables
  const A = 6.8, zE = 25, zR = 29.6, sl = (zR - zE) / A
  for (const k of [0, 1, 2]) {
    const [l, f, r] = walls([P(k, -A, 5.4), P(k, -A, B), P(k, A, B), P(k, A, 5.4)])
    plain(stone, l, 19, zE); plain(stone, r, 19, zE)
    const holes: Contour[] = [], at = (a: number) => A + a
    for (const a of [-4.25, 4.25]) { const q = roundel(at(a), 24.35, 0.62, hi ? 12 : 6, hi ? 4 : 0); reveal(stone, f, q, 0, q, -0.4); plate(dark, f, q, [], -0.4); holes.push(q) }
    { // the fan: a sunk disc with its petals round a hub; the apse's roof hides its foot
      const z = 25.95, n = hi ? 16 : 7, petals: Contour[] = [], disc = Array.from({ length: n + 1 }, (_, i): XY => { const t = (-31 + (242 * i) / n) * DEG; return [A + 2.6 * Math.cos(t), z + 2.6 * Math.sin(t)] })
      if (hi) for (let i = 0; i < 11; i++) {
        const t = (90 + (i - 5) * 21) * DEG, u = [Math.cos(t), Math.sin(t)], pt = (q: number, y: number): XY => [A + u[0] * q - u[1] * y, z + u[1] * q + u[0] * y]
        petals.push(sink(stone, f, [pt(0.8, 0), pt(1.9, -0.33), pt(2.24, -0.24), pt(2.24, 0.24), pt(1.9, 0.33)], -0.12, 0.16, [], stone, trim))
      }
      holes.push(sink(stone, f, disc, 0, hi ? 0.12 : 0.2, petals, stone, trim))
      if (hi) { const hub = roundel(A, z, 0.62, 10); reveal(stone, f, hub, -0.12, hub, 0.02); fill(stone, f, hub, 0.02) }
    }
    if (hi) {
      for (const a of [-3.35, 3.35]) { const q = roundel(at(a), 26.25, 0.36, 8); holes.push(sink(stone, f, q, 0, 0.4, [], dark)) }
      holes.push(sink(stone, f, arch(A, 0.8, 28.62, 28.66, 6), 0, 0.3, [], dark))
    }
    plate(stone, f, [[0, 19], [2 * A, 19], [2 * A, zE], [A, zR], [0, zE]], holes)
    gableCoping(trim, f, A, A, zE, zR, 0.4, 0.24)
    const [x0, y0] = P(k, -A - 0.35, 5.2), [x1, y1] = P(k, A + 0.35, B + 0.4)
    gableRoof(roof, Math.min(x0, x1), Math.max(x0, x1), Math.min(y0, y1), Math.max(y0, y1), zE - 0.35 * sl, zR, k === 1 ? 'x' : 'y', 0.25)
  }

  // ---- the four corners between them, under the turrets
  for (const k of [0, 1, 2, 3]) {
    const pts = [P(k, 6.6, B), P(k, B, B), P(k + 1, -6.6, B)], F = walls(pts)
    F.forEach((f, i) => {
      const s0 = i ? 0.35 : 0.9, s1 = i ? 2 : 2.55, east = k === 0 || k === 1, c = (s0 + s1) / 2
      if (hi) {
        plate(stone, f, whole(f, -LIFT, 16.25), east ? [sink(stone, f, arch(c, 1.25, 10, 14.75, 8), 0, 0.22, [], stone, trim)] : [])
        slabFrieze({ frame: trim, slab: dark }, f, 16.25, 17.45, 5, { post: 0.17, rail: 0.13 })
        dwarfGallery({ wall: stone, shaft: trim, glass: dark }, f, 17.45, 20, 2, { spring: 18.8, s0, s1, deep: 0.4, r: 0.1, seg: 5, sides: 5, ends: [i === 0, i === 1] })
      } else plate(stone, f, whole(f, -LIFT, 20), [sink(stone, f, rect(s0, s1, 17.5, 19.3), 0, 0.5, [], dark)])
    })
    if (hi) moulding(trim, pts, false, cornice(15.95, 0.2, 0.3))
    moulding(trim, pts, false, slim(19.9, 0.35, 0.5))
    const e = [P(k, 6, 6), P(k, 6, B + 0.4), P(k, B + 0.4, B + 0.4), P(k, B + 0.4, 6)].map(([x, y]): V3 => [x, y, 20.4]), [tx, ty] = P(k, 8.5, 8.5)
    coneRoof(roof, e, [tx, ty, 22.2], { closed: true, floor: true })
  }

  // ---- the crossing tower
  const G = 6.95, U = 6.5
  walls(sq(CX, CY, G), true).forEach((f) => {
    const at = (a: number) => G + a, holes: Contour[] = []
    if (hi) for (const a of [-3.15, 3.15]) holes.push(window({ wall: stone, glass: dark }, f, 0, { c: at(a), w: hi ? 0.6 : 0.8, z0: 28.5, zs: 29.8, seg: S(6, 3), depth: 0.4, splay: 0.12 }))
    plate(stone, f, whole(f, 19, 31.1), holes)
    if (hi) {
      slabFrieze({ frame: trim, slab: dark }, f, 31.1, 32.35, 17, { s0: at(-5.6), s1: at(5.6), post: 0.17, rail: 0.14 })
      dwarfGallery({ wall: stone, shaft: trim, glass: dark }, f, 32.35, 34.7, 11, { s0: at(-5.05), s1: at(5.05), spring: 33.75, deep: 0.55, r: 0.09, seg: 4, leg: 0.22, sides: 4, dark: (i) => [0, 1, 5, 9, 10].includes(i) })
    } else {
      const h = [-3.6, 0, 3.6].map((a) => sink(stone, f, rect(at(a - 1.5), at(a + 1.5), 32.5, 34.3), 0, 0.4, [], dark))
      plate(stone, f, whole(f, 31.1, 34.7), h)
    }
  })
  if (hi) moulding(trim, sq(CX, CY, G), true, cornice(30.85, 0.15, 0.25))
  moulding(trim, sq(CX, CY, G), true, hi ? [[0, 34.5], [0.28, 34.8], [0.28, 35], [U - G, 35.9]] : [[0, 34.5], [0.28, 34.9], [U - G, 35.9]])
  walls(sq(CX, CY, U), true).forEach((f) => {
    const holes: Contour[] = []
    for (const a of [-3.5, 0, 3.5]) {
      const c = U + a, o = { c, w: 2.3, z0: 37.8, zs: 40.9 }
      if (hi) {
        const bif = biforium({ wall: stone, glass: dark, shaft: trim }, f, -0.14, { ...o, lw: 0.82, lz: 40.75, seg: 8, step: 0.2, depth: 0.4, r: 0.1 })
        for (const e of [-1, 1]) for (let i = 0; i < 2; i++) { const m = c + e * (0.41 + (1.15 - 0.82) * 0.42); bar(trim, f, [m - 0.41, 38.5 + i * 1.15], [m + 0.41, 38.5 + i * 1.15], 0.16, -0.74, -0.46, 'e') }
        holes.push(sink(stone, f, friezeField(c - 1.6, c + 1.6, 36.4, 43.75, 4, { seg: 3 }), 0, 0.14, [bif], stone, trim))
      } else holes.push(window({ wall: stone, glass: dark }, f, 0, { ...o, w: 2, seg: 5, depth: 0.4 }))
    }
    plate(stone, f, whole(f, 35.4, 44.2), holes)
    if (hi) for (const a of [-1.75, 1.75]) { const h = 0.42; bar(trim, f, [U + a - h, 35.75], [U + a + h, 35.75], 0.55, 0, 0.3); bar(trim, f, [U + a - h - 0.1, 36.3], [U + a + h + 0.1, 36.3], 0.14, 0, 0.4) }
  })
  moulding(trim, sq(CX, CY, U), true, slim(44.1, 0.35, 0.55))
  broachSpire(roof, CX, CY, U, 44.65, 4.45, 51, 74, 0.4)
  ball(green, CX, CY, 74, 75.1, 0.5, S(8, 5)); finialCross(green, CX, CY, 75.5, 4.5, 2.3, hi ? 0.16 : 0.24)
  if (hi) { // the slate dormers of the spire, one over another
    for (let k = 0; k < 4; k++) for (const [z, s] of [[46.4, 0.62], [54.5, 0.42], [62, 0.34]]) {
      const o = z < 51 ? U + 0.4 + ((z - 44.65) / 6.35) * (4.45 - U - 0.4) : 4.45 * (1 - (z - 51) / 23)
      const q = (a: number, d: number, h: number): V3 => [...P(k, a, d), h], t = q(0, o + 0.1, z + s * 1.7), b = q(0, o - s * 1.6, z + s * 1.7), l = q(-s, o + 0.1, z), r = q(s, o + 0.1, z)
      tri(z < 51 ? trim : dark, l, r, t); tri(roof, r, b, t); tri(roof, l, t, b); tri(roof, l, b, r)
    }
  }

  // ---- the four corner turrets
  for (let k = 0; k < 4; k++) {
    const [x, y] = P(k, 7.2, 7.2), q = (7 + 2 * k) % 8, o1 = ngon(x, y, 1.8), o2 = ngon(x, y, 1.72)
    walls(o1, true).forEach((f, i) => {
      const c = f.w / 2, away = Math.min((i - q + 8) % 8, (q - i + 8) % 8), diag = i % 2 === 1
      if (away > 2) { plain(stone, f, 19.5, 44); return } // inside the tower
      if (!hi) {
        plate(stone, f, whole(f, 19.5, 31.1), [])
        plate(stone, f, whole(f, 31.1, 44), away < 2 ? [sink(stone, f, rect(c - 0.24, c + 0.24, 38, 42.3), 0, 0.3, [], dark)] : []); return
      }
      plate(stone, f, whole(f, 19.5, 25), away ? [] : [biforium({ wall: stone, glass: dark, shaft: trim }, f, 0, { c, w: 1.14, z0: 21.3, zs: 23.6, lw: 0.44, lz: 23.35, seg: 6, lseg: 3, step: 0.17, depth: 0.35, r: 0.07, sides: 4 })])
      const slit = diag ? [window({ wall: stone, glass: dark }, f, -0.12, { c, w: 0.4, z0: 27.9, zs: 29.2, seg: 3, depth: 0.35, splay: 0.05 })] : []
      plate(stone, f, whole(f, 25, 31.1), [sink(stone, f, arch(c, 0.98, 25.9, 29.9, 5), 0, 0.12, slit, stone, trim)])
      slabFrieze({ frame: trim, slab: dark }, f, 31.1, 32.35, 2, { post: 0.15, rail: 0.14 })
      plate(stone, f, whole(f, 32.35, 35), [sink(stone, f, arch(c, 0.94, 32.65, 33.95, 5), 0, 0.2)])
      for (const e of [-1, 1]) { const [cx, cy] = f.at(c + e * 0.41, 0, -0.1); engaged(trim, cx, cy, 32.65, 33.95, 0.07, f.n(c)) }
      const long = window({ wall: stone, glass: dark }, f, -0.12, { c, w: 0.4, z0: 38, zs: 41.9, seg: 3, depth: 0.35, splay: 0.05 })
      plate(stone, f, whole(f, 35, 44.1), [sink(stone, f, friezeField(c - 0.5, c + 0.5, 36.2, 43.7, 2, { seg: 3, leg: 0.3 }), 0, 0.12, [long], stone, trim)])
    })
    walls(o2, true).forEach((f, i) => {
      const c = f.w / 2, away = Math.min((i - q + 8) % 8, (q - i + 8) % 8)
      if (!hi) {
        plain(stone, f, 44, 49.2)
        plate(stone, f, whole(f, 49.2, 53.8), away < 3 ? [sink(stone, f, rect(c - 0.45, c + 0.45, 50.6, 52.9), 0, 0.4, [], dark)] : []); return
      }
      const slit = away > 2 ? [] : window({ wall: stone, glass: dark }, f, -0.24, { c, w: 0.26, z0: 45.9, zs: 47.5, seg: 2, depth: 0.25 })
      plate(stone, f, whole(f, 44.6, 49.2), away > 2 ? [] : [sink(stone, f, arch(c, 0.92, 45.7, 47.6, 5), 0, 0.24, [slit])])
      slabFrieze({ frame: trim, slab: dark }, f, 49.45, 50.75, 2, { post: 0.17, rail: 0.14 })
      plate(stone, f, whole(f, 50.75, 53.6), [away > 2 ? sink(stone, f, arch(c, 1.04, 50.8, 52.6, 6), 0, 0.3, [], dark) : biforium({ wall: stone, glass: dark, shaft: trim }, f, 0, { c, w: 1.04, z0: 50.8, zs: 52.6, lw: 0.42, lz: 52.35, seg: 4, lseg: 3, step: 0.17, depth: 0.3, r: 0.07, sides: 4 })])
    })
    const out = (i: number) => Math.min((i - q + 8) % 8, (q - i + 8) % 8) < 3, M = (pts: XY[], z: number, o: number, h: number, all = true) => moulding(trim, pts, true, slim(z, o, h), false, all ? undefined : out)
    if (hi) moulding(trim, o1, true, [[0, 24.8], [0.18, 25.05], [0, 25.25]], false, out); M(o1, 34.8, 0.32, hi ? 0.75 : 0.9, false)
    if (hi) moulding(trim, o1, true, [[0, 30.88], [0.12, 31], [0, 31.12]], false, out)
    moulding(trim, o1, true, hi ? [[0, 43.9], [0.24, 44.2], [0.42, 44.55], [0.42, 44.8], [-0.1, 45.1]] : [[0, 43.9], [0.42, 44.7], [-0.1, 45.1]])
    if (hi) moulding(trim, o2, true, [[0, 49.05], [0.18, 49.28], [0, 49.5]]); M(o2, 53.4, 0.28, 0.45)
    foldedHelm({ wall: stone, roof }, ngon(x, y, 1.9), 53.85, 1.3, [x, y, 58.8], 0.14)
    if (hi) for (const [i, f] of walls(ngon(x, y, 1.9), true).entries()) { if (Math.min((i - q + 8) % 8, (q - i + 8) % 8) > 2) continue; const c = f.w / 2, v: Contour = arch(c, 0.24, 54.1, 54.35, 3); reveal(dark, f, v, -0.02, v, 0.07); fill(dark, f, v, 0.07) }
    ball(green, x, y, 58.8, 60.6, 0.3, S(6, 4))
    // the little saddle that ties its roof to the spire
    const v = (a: number, side: number, z: number): V3 => { const [px, py] = P(k, a, a), g = (q * 45 + 90) * DEG; return [px + side * Math.cos(g), py + side * Math.sin(g), z] }
    quad(roof, v(6.6, 0, 47.1), v(3.6, 0, 47.1), v(3.6, 1.5, 44.6), v(6.6, 1.5, 44.6)); quad(roof, v(3.6, 0, 47.1), v(6.6, 0, 47.1), v(6.6, -1.5, 44.6), v(3.6, -1.5, 44.6))
  }

  // ---- the nave: three bays, clerestory over the aisles
  const X0 = -27.6, X1 = 3.6, YN = CY + 7.1, YS = CY - 7.1, NE = 23, NR = 30.6, ns = (NR - NE) / 7.1
  const bays: [number, number][] = [[-26.3, -19.85], [-18.8, -11.8], [-10.8, -3.7]]
  for (const north of [true, false]) {
    const y = north ? YN : YS, f = walls(north ? [[X1, y], [X0, y]] : [[X0, y], [X1, y]])[0], s = (x: number) => (north ? X1 - x : x - X0)
    const holes = bays.map(([a, b]) => {
      const c = s((a + b) / 2), h = (b - a) / 2, win = window(w, f, hi ? -0.14 : 0, { c, w: 1.55, z0: 15.7, zs: 19.45, splay: hi ? 0.36 : 0.1, depth: 0.5, seg: S(8) })
      return hi ? sink(stone, f, friezeField(c - h, c + h, 15, 22, 8, { seg: 3 }), 0, 0.14, [win], stone, trim) : win
    })
    if (hi) { const a = s(-2.7), b = s(1.1); holes.push(sink(stone, f, rect(Math.min(a, b), Math.max(a, b), 15, 21.9), 0, 0.14)) }
    plate(stone, f, whole(f, 9, NE), holes)
    moulding(trim, north ? [[X1, y], [X0, y]] : [[X0, y], [X1, y]], false, slim(22.05, 0.32, 0.55))
    if (hi) for (const x of [-24.6, -16.6, -8.6, -0.9]) { // slate vents
      const d = north ? 1 : -1, yy = (o: number) => CY + d * o, z = (o: number) => NR + 0.3 - ns * o, L: V3 = [x - 0.4, yy(1.95), z(1.95)], Rr: V3 = [x + 0.4, yy(1.95), z(1.95)], t: V3 = [x, yy(1.95), z(1.95) + 0.75], b: V3 = [x, yy(1.2), z(1.2)]
      const [l, r] = north ? [Rr, L] : [L, Rr]; tri(dark, l, r, t); tri(roof, r, b, t); tri(roof, l, t, b); tri(roof, l, b, r)
    }
  }
  gableRoof(roof, X0 - 0.35, CX - G + 0.3, YS - 0.45, YN + 0.45, NE - 0.45 * ns, NR, 'x', 0.28)

  // ---- the aisles
  const AN = 8.23, AS = -14.2, AW = -13.05, xa = -3, top = 14.4, zN = (y: number) => top - 0.77 * (y - YN), zS = (y: number) => top - 0.8 * (YS - y)
  const rose = (f: Facet, c: number, d: number): Contour => {
    const z = 7.95
    if (!hi) { const q = roundel(c, z, 1.35, 8); return sink(trim, f, q, d, 0.35, [], glass) }
    const o = roundel(c, z, 1.5, 14), i = roundel(c, z, 1.25, 14), g = roundel(c, z, 1.16, 24, 8)
    reveal(trim, f, o, d, i, d - 0.25); plate(trim, f, i, [g], d - 0.25); reveal(trim, f, g, d - 0.25, g, d - 0.45); plate(glass, f, g, [], d - 0.45)
    return o
  }
  {
    const f = walls([[xa, AN], [X0, AN]])[0], e = zN(AN), holes = bays.map(([a, b], i) => {
      const c = xa - (a + b) / 2, h = (b - a) / 2, inner = [rose(f, c, hi ? -0.14 : 0)]
      if (i === 1) { // the small north door
        const q = arch(c, 1.9, 0.18, 1.5, S(8, 5)), o = arch(c, 2.6, 0.18, 1.5, S(8, 5)), d = hi ? -0.14 : 0
        if (hi) { reveal(trim, f, o, d, o, d - 0.1); plate(trim, f, o, [q], d - 0.1); reveal(trim, f, q, d - 0.1, q, d - 0.5); fill(dark, f, q, d - 0.5) } else { reveal(trim, f, o, d, q, d - 0.4); fill(dark, f, q, d - 0.4) }
        inner.push(o)
      }
      return hi ? [sink(stone, f, friezeField(c - h, c + h, 0.12, e - 0.55, 8, { seg: 3 }), 0, 0.14, inner, stone, trim)] : inner
    })
    plate(stone, f, whole(f, -LIFT, e), holes.flat())
    moulding(trim, [[xa, AN], [X0, AN]], false, slim(e - 0.42, 0.25, 0.4))
  }
  {
    const pts: XY[] = [[X0, AW], [-24.5, AW], [-24.5, AS], [xa, AS]], F = walls(pts), e = zS(AS)
    plain(stone, F[0], -LIFT, zS(AW)); plate(stone, F[1], [[0, -LIFT], [F[1].w, -LIFT], [F[1].w, e], [0, zS(AW)]])
    const holes = ([[-23.9, -19.85], bays[1], bays[2]] as [number, number][]).map(([a, b], i) => {
      const c = (a + b) / 2 + 24.5, h = (b - a) / 2, r = rose(F[2], c, hi ? -0.14 : 0)
      return hi ? sink(stone, F[2], friezeField(c - h, c + h, 0.12, e - 0.55, i ? 8 : 5, { seg: 3 }), 0, 0.14, [r], stone, trim) : r
    })
    plate(stone, F[2], whole(F[2], -LIFT, e), holes)
    moulding(trim, [[-24.5, AS], [xa, AS]], false, slim(e - 0.42, 0.25, 0.4))
    moulding(trim, [[X0, AW], [-24.5, AW]], false, slim(zS(AW) - 0.42, 0.25, 0.4))
  }
  {
    const x0 = X0 - 0.3, x1 = xa + 0.3, t = 0.24, q = (x: number, y: number, z: number): V3 => [x, y, z + t], N = AN + 0.35, So = AS - 0.35, Sw = AW - 0.35
    roofSlab(roof, [q(x0, YN - 0.1, zN(YN - 0.1)), q(x1, YN - 0.1, zN(YN - 0.1)), q(x1, N, zN(N)), q(x0, N, zN(N))], t)
    roofSlab(roof, [q(-24.8, So, zS(So)), q(x1, So, zS(So)), q(x1, YS + 0.1, zS(YS + 0.1)), q(-24.8, YS + 0.1, zS(YS + 0.1))], t)
    roofSlab(roof, [q(x0, Sw, zS(Sw)), q(-24.8, Sw, zS(Sw)), q(-24.8, YS + 0.1, zS(YS + 0.1)), q(x0, YS + 0.1, zS(YS + 0.1))], t)
  }
  if (hi) { // buttresses
    for (const x of [-19.35, -11.3, -3.35]) { block(stone, x - 0.42, x + 0.42, AN - 0.1, AN + 0.5, -LIFT, 1.55, 0, 'n'); block(trim, x - 0.5, x + 0.5, AN - 0.1, AN + 0.6, 1.55, 2.2, 0.5, 'n') }
    block(stone, X0 + 0.02, X0 + 1.2, AN - 0.1, AN + 0.55, -LIFT, 6.7); block(trim, X0 - 0.06, X0 + 1.33, AN - 0.1, AN + 0.65, 6.7, 7.4, 0.55, 'n')
    block(stone, X0 - 0.55, X0 + 0.1, YN - 0.35, YN + 0.95, -LIFT, 6.9); block(trim, X0 - 0.65, X0 + 0.1, YN - 0.45, YN + 1.05, 6.9, 7.6, 0.55, 'w')
    for (const [y, out] of [[AN, 0.12]]) moulding(stone, [[xa, y], [X0, y]], false, [[out, -LIFT], [out, 0.4], [0, 0.55]])
  }

  // ---- the blocks between the aisles and the side apses
  for (const north of [true, false]) {
    const y = north ? AN + 0.12 : -14.85, m = north ? 1 : -1, x0 = xa, x1 = 5.4, e = 14.4
    const pts: XY[] = north ? [[x1, y], [x0, y], [x0, YN - 0.1]] : [[x0, YS + 0.1], [x0, y], [x1, y]], F = walls(pts), front = F[north ? 0 : 1], side = F[north ? 1 : 0], s = (x: number) => (north ? x1 - x : x - x0)
    const holes = [-0.9, 1.1].map((x) => window(w, front, hi ? -0.12 : 0, { c: s(x), w: 0.6, z0: 11.1, zs: 12.6, seg: S(6, 3), depth: 0.35, splay: hi ? 0.12 : 0 }))
    if (hi) {
      const c = s(0.2), eye = roundel(s(0.2), 8.4, 0.5, 14); sink(trim, front, eye, -0.12, 0.35, [], glass)
      plate(stone, front, whole(front, -LIFT, e), [sink(stone, front, friezeField(c - 2.4, c + 2.4, 6.6, 13.9, 6, { seg: 3 }), 0, 0.12, [...holes, eye], stone, trim)])
    } else plate(stone, front, whole(front, -LIFT, e), holes)
    plain(stone, side, -LIFT, e)
    moulding(trim, pts, false, slim(e - 0.35, 0.25, 0.4))
    const V = (x: number, yy: number, z: number): V3 => [x, yy, z], yo = y + m * 0.35, yi = CY + m * 9.2, yw = CY + m * 7, z0 = 14.45, z1 = 16.6, xw = x0 - 0.35, xi = -0.2
    const T = (...v: V3[]) => { for (let i = 1; i < v.length - 1; i++) north ? tri(roof, v[0], v[i + 1], v[i]) : tri(roof, v[0], v[i], v[i + 1]) }
    T(V(xw, yo, z0), V(x1, yo, z0), V(x1, yi, z1), V(xi, yi, z1)); T(V(xw, yo, z0), V(xi, yi, z1), V(xi, yw, z1), V(xw, yw, z0)); T(V(xi, yi, z1), V(x1, yi, z1), V(x1, yw, z1), V(xi, yw, z1))
    T(V(xw, yw, z0), V(x1, yw, z0), V(x1, yo, z0), V(xw, yo, z0)) // underneath
  }

  // ---- the west front
  {
    const f = walls([[X0, AN], [X0, AW]])[0], s = (y: number) => AN - y, c = s(CY), L = s(YN), Q = s(YS), W = f.w, holes: Contour[] = []
    const big = { z0: 13.3, seg: S(12, 6), depth: hi ? 0.5 : 0.6 }, d = hi ? -0.15 : 0
    const inner = [window(w, f, d, { ...big, c, w: 2.5, zs: 21.85, splay: hi ? 0.35 : 0 }), ...[-3.75, 3.75].map((a) => window(w, f, d, { ...big, c: c + a, w: 1.3, zs: 20.2, splay: hi ? 0.3 : 0 }))]
    { // the pointed portal
      const g = 6, O = (n: number) => pointed(c, 5 - n * 0.54, 0, 4.95, 3.3 - n * 0.45, g), o = [O(0), O(1), O(2), O(3)], n = hi ? 3 : 1
      let at = d
      if (hi) { const v = pointed(c, 6.1, 0, 4.95, 4, g); reveal(trim, f, v, d + 0.1, v, d); plate(trim, f, v, [o[0]], d + 0.1) }
      if (hi) at = d + 0.1
      for (let i = 0; i < n; i++) { reveal(trim, f, o[i], at, o[i], at - (hi ? 0.32 : 0.7)); at -= hi ? 0.32 : 0.7; plate(trim, f, o[i], [hi ? o[i + 1] : o[3]], at) }
      reveal(trim, f, o[3], at, o[3], at - 0.2); at -= 0.2
      const door = rect(c - 1.27, c + 1.27, 0, 4.75)
      reveal(trim, f, door, at, door, at - 0.3); fill(dark, f, door, at - 0.3)
      const y1 = o[3]; plate(stone, f, [[y1[0][0], 0], door[0], door[3], door[2], door[1], [y1[1][0], 0], ...y1.slice(2)], [], at)
      if (hi) {
        for (const e of [-1, 1]) for (let i = 0; i < 3; i++) { const [x, y] = f.at(c + e * (2.5 - i * 0.27 - 0.135), 0, d + 0.1 - 0.32 * i - 0.17); column(i === 1 ? dark : trim, x, y, 0.1, 4.95, 0.115, 8) }
        bar(dark, f, [c - 0.03, 0], [c + 0.03, 0], 4.75, at - 0.3, at - 0.22)
        for (const e of [-1, 1]) for (const z of [0.55, 1.6, 2.7, 3.75]) bar(dark, f, [c + e * 0.65 - 0.52, z], [c + e * 0.65 + 0.52, z], 0.1, at - 0.3, at - 0.23)
      }
      inner.push(hi ? pointed(c, 6.1, 0, 4.95, 4, g) : o[0])
    }
    if (hi) {
      // inside the field the portal reaches the ground, so the field starts there too
      const rake = (a: number) => NR - ns * Math.abs(a - c) - 0.75
      const field = friezeField(c - 6.05, c + 6.05, 0, 0, 14, { rake, seg: 4, leg: 0.28 }), v = inner.pop()!
      const [a, b, ...rest] = field, [p0, p1, ...pr] = v // the field's outline goes round the portal
      reveal(trim, f, [a, b, ...rest], 0, [a, b, ...rest], -0.15)
      plate(stone, f, [a, p0, ...pr.slice().reverse(), p1, b, ...rest], inner, -0.15)
      const all: Contour = [[0, -LIFT], [W, -LIFT], [W, zS(AW)], [Q, top], [Q, NE], [c, NR], [L, NE], [L, top], [0, zN(AN)]]
      holes.push(field)
      const pw = pointed(s(6.1), 1.5, 4.3, 7.2, 1.35, 5), pi = pointed(s(6.1), 1.25, 4.45, 7.2, 1.1, 5) // the north aisle's window
      reveal(trim, f, pw, 0, pi, -0.35); fill(glass, f, pi, -0.35)
      bar(trim, f, [s(6.1) - 0.06, 4.45], [s(6.1) + 0.06, 4.45], 2.9, -0.35, -0.2)
      for (const e of [-1, 1]) bar(trim, f, e > 0 ? [s(6.1) + 0.05, 7.3] : [s(6.1) - 0.36, 7.62], e > 0 ? [s(6.1) + 0.36, 7.62] : [s(6.1) - 0.05, 7.3], 0.1, -0.35, -0.21)
      holes.push(pw, window(w, f, 0, { c: s(-11.7), w: 0.55, z0: 4.7, zs: 5.75, splay: 0.18, depth: 0.4 }))
      plate(stone, f, all, holes)
      for (const a of [-3.75, 0, 3.75]) { const h = a ? 1 : 1.7; bar(trim, f, [c + a - h, 12.86], [c + a + h, 12.86], 0.16, -0.15, 0.08) }
      for (const a of [-3.75, 0, 3.75]) for (let z = 14.6; z < (a ? 20 : 22); z += 1.35) { const h = a ? 0.65 : 1.25; bar(dark, f, [c + a - h, z], [c + a + h, z], 0.09, -0.65, -0.58) }
      for (const a of [-0.62, 0, 0.62]) bar(dark, f, [c + a - 0.045, 13.3], [c + a + 0.045, 13.3], 8.6, -0.65, -0.58)
      for (const a of [-3.75, 3.75]) bar(dark, f, [c + a - 0.045, 13.3], [c + a + 0.045, 13.3], 7, -0.65, -0.58)
    } else plate(stone, f, [[0, -LIFT], [W, -LIFT], [W, zS(AW)], [Q, top], [Q, NE], [c, NR], [L, NE], [L, top], [0, zN(AN)]], inner)
    // rakes of the gable and the aisles
gableCoping(trim, f, c, 7.1, NE, NR, 0.42, 0.26)
    if (hi) { bar(trim, f, [W, zS(AW) - 0.38], [Q, top - 0.38], 0.3, 0, 0.2); bar(trim, f, [L, top - 0.38], [0, zN(AN) - 0.38], 0.3, 0, 0.2) }
  }

  // ---- the north portal, in the corner of the north apse
  {
    const [ax, ay] = P(2, 0, B), u: XY = [-Math.SQRT1_2, Math.SQRT1_2], v: XY = [-Math.SQRT1_2, -Math.SQRT1_2] // out, and left to right
    const at = (o: number, a: number): XY => [ax + u[0] * o + v[0] * a, ay + u[1] * o + v[1] * a], pts = [at(5, -2.55), at(7.6, -2.55), at(7.6, 2.55), at(5, 2.55)], F = walls(pts), f = F[1], c = 2.55
    plain(stone, F[0], -LIFT, 5.7); plain(stone, F[2], -LIFT, 5.7)
    const o = [arch(c, 3.7, 0, 3.4, S(10, 5)), arch(c, 3.1, 0, 3.4, S(10, 5)), arch(c, 2.5, 0, 3.4, S(10, 5))], door = rect(c - 0.82, c + 0.82, 0.3, 3.3)
    plate(stone, f, whole(f, -LIFT, 5.7), [o[0]])
    let d = 0
    for (const i of hi ? [0, 1] : [0]) { reveal(trim, f, o[i], d, o[i], d - 0.35); d -= 0.35; plate(trim, f, o[i], [hi ? o[i + 1] : o[2]], d) }
    reveal(trim, f, o[2], d, o[2], d - 0.25); d -= 0.25; plate(stone, f, o[2], [sink(trim, f, door, d, 0.25, [], dark)], d)
    if (hi) for (const e of [-1, 1]) for (const [i, q] of [[0, 1.68], [1, 1.38]]) { const [x, y] = f.at(c + e * q, 0, -0.35 * i - 0.17); column(dark, x, y, 0.3, 3.4, 0.115, 8) }
    const e = [at(5.2, -2.75), at(7.85, -2.75), at(7.85, 2.75), at(5.2, 2.75)]
    roofSlab(trim, [[...e[0], 6.5], [...e[1], 5.9], [...e[2], 5.9], [...e[3], 6.5]], 0.25)
  }

  // ---- the small gabled annex north of the apse (St. Brigiden's side)
  {
    const x0 = 7.75, x1 = 13.65, y1 = 17.3, y0 = 12, e = 6.1, r = 9.1, F = walls([[x1, y0], [x1, y1], [x0, y1], [x0, y0]]), h = (x1 - x0) / 2, m = (r - e) / h
    plain(stone, F[0], -LIFT, e)
    plate(stone, F[1], [[0, -LIFT], [2 * h, -LIFT], [2 * h, e], [h, r], [0, e]], [-1.3, 1.3].map((a) => window(w, F[1], 0, { c: h + a, w: 0.55, z0: 2.6, zs: 4, seg: S(6, 3), depth: 0.3, splay: hi ? 0.1 : 0 })))
    plate(stone, F[2], whole(F[2], -LIFT, e), hi ? [sink(stone, F[2], rect(1.7, 2.1, 3.4, 4.8), 0, 0.3, [], dark)] : [])
    gableRoof(roof, x0 - 0.3, x1 + 0.3, y0 - 0.5, y1 + 0.25, e - 0.3 * m, r, 'y', 0.22)
  }

  for (const p of [stone, trim, roof, glass, dark, green]) for (let i = 1; i < p.pos.length; i += 3) p.pos[i] += LIFT
  // Night: sodium light from the Rhine side and the squares on the tower, the gables and the apses; the nave and the north side get little; roofs stay dark.
  const flood = ([x, y, z]: V3, n: V3) => {
    const h = z - LIFT, t = x > 0.5 ? 1 : 0.22, up = n[2] > 0.5 ? 0.25 : 1, side = n[1] > 0.6 ? 0.5 : n[0] < -0.6 ? 0.6 : 1
    return t * up * side * (h > 19 ? 0.92 - Math.max(0, h - 36) * 0.012 : 0.35 + 0.5 * Math.max(0, h / 19)) * (y > 9 && h < 10 ? 0.4 : 1)
  }
  return [
    { part: stone, material: { ...finish('tuff-stone', 0xdccba9), floodlight: flood } },
    { part: trim, material: { ...finish('basalt-trim', 0xb5a78e), floodlight: flood } },
    { part: roof, material: finish('slate-roof', 0x6d747e) },
    { part: glass, material: PALETTE.window },
    { part: dark, material: finish('dark-opening', 0x575049) },
    { part: green, material: PALETTE.patina },
  ]
}

if (import.meta.main) {
  for (const [hi, file, maxTris, maxBytes] of [[false, 'cologne-gross-st-martin.glb', 5000, 243e3], [true, 'cologne-gross-st-martin.detail.glb', 36000, 1.532e6]] as const) {
    const parts = build(hi), size = () => writeGlb('Groß St. Martin', parts), n = () => parts.reduce((a, p) => a + p.part.triangles, 0), t0 = n(), b0 = size().length
    if (!process.env.OPEN) closeUp(parts, roomFor(t0, maxTris, b0, maxBytes)) // OPEN=1: a quick look without the last step
    const glb = size(); await Bun.write(new URL(`../models/${file}`, import.meta.url).pathname, glb)
    console.log(file, n(), 'triangles (', t0, 'before closing )', (glb.length / 1000).toFixed(0), 'kB', parts.map((p) => `${p.material.name} ${p.part.triangles}`).join(', '))
  }
}
