/**
 * Thomaskirche, Leipzig: the late Gothic hall church (1482-1496) where Bach was
 * cantor, with its octagonal tower (1537, 1702) and the neo-Gothic west
 * front by Constantin Lipsius (1884-1889).
 *
 * This file also holds the church kit of the Leipzig batch (see below).
 *
 * Frame: x east along the nave, y north, z up, metres. Origin at 12.3726127,
 * 51.3393355; bearing 353.9 (the survey's axis; OSM draws nave and choir on one
 * mean line, 1 degree off). Height 0 is the lowest ground under the church,
 * 111.75 m a.s.l.; the ground rises about 1.3 m towards the choir, so the doors
 * sit at their own ground and the walls run down to 0. No lift was needed.
 *
 * Sources
 * - GeoSN (Landesamt fuer Geobasisinformation Sachsen), dl-de/by-2-0,
 *   https://www.geodaten.sachsen.de/: LoD2 building (plan, eaves), DOM1 and DGM1
 *   (ridge, tower, ground), orthophoto (roofs, dormers, colours).
 * - OpenStreetMap contributors, ODbL 1.0, way 41803555 and its parts.
 * - Photos on Wikimedia Commons (the title after https://commons.wikimedia.org/wiki/File:):
 *   Leipzig Thomaskirche von oben.jpg - Appaloosa, CC BY-SA 3.0: from the City-Hochhaus, south-east: roof, tower, dormers
 *   Église Saint Thomas - Leipzig (DED5) - 2025-11-25 - 1.jpg - Chabe01, CC BY-SA 4.0: west front
 *   Église Saint Thomas - Leipzig (DED5) - 2025-11-25 - 23.jpg - Chabe01, CC BY-SA 4.0: north-east
 *   Église Saint Thomas - Leipzig (DED5) - 2025-11-25 - 17.jpg - Chabe01, CC BY-SA 4.0: tower portal, south
 *   2026-06-04 Thomaskirche Leipzig außen 03.jpg - Burkhard Mücke, CC BY-SA 4.0: north-east
 *   2026-06-04 Thomaskirche Leipzig außen 01.jpg - Burkhard Mücke, CC BY-SA 4.0: south side
 *   2026-06-04 Thomaskirche Leipzig außen 17.jpg - Burkhard Mücke, CC BY-SA 4.0: at night
 *   Exterior of Thomaskirche (Leipzig) west.jpg - Thomas Dahlstrøm Nielsen, CC BY 4.0: west front
 *   Exterior of Thomaskirche (Leipzig) 2025.jpg - Tdn70, CC BY 4.0: south side and tower
 *   St. Thomas Church in Leipzig, the tower.jpg - Robert von Oliva, CC0-1.0: tower
 *   Thomaskirche Mendelsohn Portal.jpg - Appaloosa, CC BY-SA 3.0: west portal
 *   20090314450DR Leipzig Thomaskirche Apostel-Portal.jpg - Jörg Blobelt, CC BY-SA 4.0: north porch
 *   20090908300DR Leipzig Thomaskirche Gotischer Chor.jpg - Jörg Blobelt, CC BY-SA 4.0: choir
 *   Leipzig-Thomaskirchhof-vSüden-IMG 2579-8x3B-360x180G-PanoS-07-10-2022.jpg - Joachim Köhler, CC BY-SA 4.0: south side, chapels
 *   Leipzig Thomaskirche Seiteneingang.jpg - Canon55D, CC BY-SA 4.0: south porch
 *   20200912 Thomaskirche Leipzig 01.jpg - Flocci Nivis, CC BY 4.0: south side, frontal: windows, buttresses, south porch
 *   Leipzig Thomaskirche lub 2025-03-22 img01.jpg - Lukas Beck, CC BY 4.0: sacristy door
 *   Thomaskirche Seitansicht bei Nacht 1.jpg - Furfur, CC BY-SA 4.0: at night
 *
 * Published: tower 68 m. "Leipzig - Thomaskirchhof - Thomaskirche 13 ies.jpg"
 * (Frank Vincentz, CC BY-SA 3.0) shows the notice board: ridge over 45 m, roof
 * at 63 degrees; both agree with the survey.
 * Measured: plan, roof planes, ridge and eaves, ground, and the bend of 5
 * degrees between nave and choir from GeoSN; heights of windows, strings,
 * pinnacles, porches and tower storeys from six photos whose cameras were
 * fitted to surveyed points (within about 0.3 m).
 * Estimated: the south chapels' windows and buttresses (half hidden in every
 * photo), the back of the west porch, depths of reveals and mouldings.
 * Glass is dark leaded glass by day (tower and 2020 south side photos). The
 * belfry openings are louvred and the gables' loft windows open, so they take
 * the dark finish, and the dormers' wooden shutters the red-brown one. No bare
 * metal: the photos show gilding only on the tower's ball and vane, the
 * gallery's knobs and the stair turret's vane, too small to read.
 * The west front, 1884-1889, is after designs by Constantin Lipsius (German
 * Wikipedia, "Thomaskirche (Leipzig)").
 * Simplified or left out: ashlar joints, the net pattern of the tracery, relief
 * and statuary (the four apostles are plain figures in the wall's stone), lightning rods and
 * most downpipes, the terrace steps before the west front, the
 * Bach monument (an object of its own).
 */
import { Part, writeGlb, type V3 } from './mesh'
import { PALETTE, finish } from './palette'
import { closeUp, roomFor } from './close-backs'

// ===========================================================================
// CHURCH KIT. Shared by the Leipzig churches: import from this file.
//
// Everything is drawn on a `Facet`: one flat piece of wall with its own
// coordinates, seen from outside: s metres along it (left to right), z height,
// d metres out of its front plane (negative is into the wall). Openings are cut
// INTO the wall: a helper draws the reveal and the glass and returns the
// outline, which goes to `plate` as a hole.
//
// The basic pieces (facets, plate, reveal, moulding, bar, slabs) come from the
// Romanesque kit of the Cologne batch (cologne-gross-st-martin.ts, CC0); the
// Gothic ones below them are new.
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
  const h = w / 2, R = (h * h + rise * rise) / (2 * h), e = rise < h ? Math.PI - Math.asin(rise / R) : Math.asin(Math.min(1, rise / R)), out: Contour = [[c - h, z0], [c + h, z0]]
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
  const todo = holes.filter((h) => h.length).map((h) => clean(h).reverse()).sort((x, y) => Math.max(...y.map((v) => v[0])) - Math.max(...x.map((v) => v[0])))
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
    if (at < 0) throw new Error('plate: the outline crosses itself: ' + JSON.stringify({ outer, holes, left: v }, (_, x) => (typeof x === 'number' ? +x.toFixed(3) : x)))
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
 * A round-arched window (pointed with `rise`, the height of its point over the springing): an optional stepped outer order, a splayed reveal and
 * the glass set back at the bottom. Returns its outline: pass that to `plate`
 * as a hole.
 */
export function window(p: { wall: Part; glass: Part }, f: Facet, d: number,
  o: { c: number; w: number; z0: number; zs: number; seg?: number; depth?: number; splay?: number; order?: number; rise?: number; flat?: boolean }): Contour {
  if (o.flat) return pane(p.glass, f, o.rise ? pointed(o.c, o.w, o.z0, o.zs, o.rise, 1) : arch(o.c, o.w, o.z0, o.zs, o.seg), d)
  const seg = o.seg ?? 8, st = o.order ?? 0, sp = o.splay ?? 0, A = (w: number, z0: number) => (o.rise ? pointed(o.c, w, z0, o.zs, (o.rise * w) / o.w, Math.max(2, seg >> 1)) : arch(o.c, w, z0, o.zs, seg))
  const inner = A(o.w, o.z0), mid = A(o.w + 2 * sp, o.z0 - sp * 0.8)
  let at = d, out = mid
  if (st) {
    out = A(o.w + 2 * (sp + st), o.z0 - (sp + st) * 0.8)
    reveal(p.wall, f, out, d, out, d - 0.14); plate(p.wall, f, out, [mid], d - 0.14); at = d - 0.14
  }
  reveal(p.wall, f, mid, at, inner, at - (o.depth ?? 0.35)); fill(p.glass, f, inner, at - (o.depth ?? 0.35))
  return out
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

/** A spire on any plan, optionally flared at the foot (`foot`: how far out, how high), closed underneath. */
export function spire(p: Part, plan: XY[], z0: number, apex: V3, o: { over?: number; foot?: [number, number]; round?: boolean } = {}) {
  const F = walls(plan, true), out = (d: number, z: number) => F.map((f): V3 => f.at(f.l(d), z, d)), ov = o.over ?? 0.2
  const lo = out(ov + (o.foot?.[0] ?? 0), z0)
  let e = lo
  if (o.foot) { e = out(ov, z0 + o.foot[1]); for (let i = 0; i < lo.length; i++) { const j = (i + 1) % lo.length; quad(p, lo[i], lo[j], e[j], e[i]) } }
  coneRoof(p, e, apex, { round: o.round, closed: true })
  for (let i = 1; i < lo.length - 1; i++) tri(p, lo[0], lo[i + 1], lo[i])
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


// ---- Gothic pieces

/** A closed box on a facet from a to b, `h` high (across, to the left of a→b), from depth d0 out to d1. For free-standing rails, posts and tracery. */
export function beam(p: Part, f: Facet, a: XY, b: XY, h: number, d0: number, d1: number) {
  bar(p, f, a, b, h, d0, d1)
  const l = Math.hypot(b[0] - a[0], b[1] - a[1]), n = [(-(b[1] - a[1]) / l) * h, ((b[0] - a[0]) / l) * h]
  quad(p, f.at(...a, d0), f.at(a[0] + n[0], a[1] + n[1], d0), f.at(b[0] + n[0], b[1] + n[1], d0), f.at(...b, d0))
}

/** A band `w` wide along a polyline on a facet, standing from depth d0 out to d1, corners mitred: mullions, tracery ribs, ironwork. `back` closes it behind. */
export function ribbon(p: Part, f: Facet, pts: XY[], w: number, d0: number, d1: number, back = false, ends = true) {
  const n = pts.length, L: XY[] = [], R: XY[] = []
  const ring = Math.hypot(pts[0][0] - pts[n - 1][0], pts[0][1] - pts[n - 1][1]) < 1e-6
  for (let i = 0; i < n; i++) {
    const a = i ? pts[i - 1] : ring ? pts[n - 2] : pts[0], b = i < n - 1 ? pts[i + 1] : ring ? pts[1] : pts[n - 1], c = pts[i]
    const u = [c[0] - a[0], c[1] - a[1]], v = [b[0] - c[0], b[1] - c[1]], lu = Math.hypot(...u) || 1, lv = Math.hypot(...v) || 1
    const m = [u[0] / lu + v[0] / lv, u[1] / lu + v[1] / lv], lm = Math.hypot(...m) || 1, q = [-m[1] / lm, m[0] / lm]
    const g = i < n - 1 ? [-v[1] / lv, v[0] / lv] : [-u[1] / lu, u[0] / lu], k = (w / 2) / Math.max(0.5, Math.abs(q[0] * g[0] + q[1] * g[1]))
    L.push([c[0] + q[0] * k, c[1] + q[1] * k]); R.push([c[0] - q[0] * k, c[1] - q[1] * k])
  }
  for (let i = 0; i < n - 1; i++) {
    fill(p, f, [R[i], R[i + 1], L[i + 1], L[i]], d1)
    quad(p, f.at(...R[i], d0), f.at(...R[i + 1], d0), f.at(...R[i + 1], d1), f.at(...R[i], d1))
    quad(p, f.at(...L[i + 1], d0), f.at(...L[i], d0), f.at(...L[i], d1), f.at(...L[i + 1], d1))
    if (back) quad(p, f.at(...L[i], d0), f.at(...L[i + 1], d0), f.at(...R[i + 1], d0), f.at(...R[i], d0))
  }
  if (!ring && ends) for (const [i, a, b] of [[0, L, R], [n - 1, R, L]] as const) quad(p, f.at(...a[i], d0), f.at(...b[i], d0), f.at(...b[i], d1), f.at(...a[i], d1))
}

/** A raised strip on a facet, sides closed back to the wall: a lesene, a quoin, a lintel. */
export function strip(p: Part, f: Facet, s0: number, s1: number, z0: number, z1: number, d: number) {
  const c = rect(s0, s1, z0, z1); fill(p, f, c, d); reveal(p, f, c, 0, c, d)
}

/** Ashlar quoins up both sides of a corner between two facets: long and short blocks by turns. */
export function quoins(p: Part, left: Facet, right: Facet, z0: number, z1: number, h: number, long: number, short: number, d = 0.07) {
  const n = Math.round((z1 - z0) / h), dz = (z1 - z0) / n
  for (let i = 0; i < n; i++) {
    const a = z0 + i * dz, b = a + dz, l = i % 2 ? long : short, r = i % 2 ? short : long
    for (const [f, s0, s1] of [[left, left.w - l, left.r(d)], [right, right.l(d), r]] as [Facet, number, number][]) {
      fill(p, f, rect(s0, s1, a, b), d)
      const end = f === left ? s0 : s1
      if (f === left) quad(p, f.at(end, a, 0), f.at(end, a, d), f.at(end, b, d), f.at(end, b, 0)); else quad(p, f.at(end, a, d), f.at(end, a, 0), f.at(end, b, 0), f.at(end, b, d))
      // the tooth's level edges, where a long block stands over or under a short one
      const [t0, t1] = f === left ? [left.w - long, left.w - short] : [short, long]
      if (l === long && f === left || r === long && f === right) { quad(p, f.at(t0, b, d), f.at(t1, b, d), f.at(t1, b, 0), f.at(t0, b, 0)); quad(p, f.at(t0, a, 0), f.at(t1, a, 0), f.at(t1, a, d), f.at(t0, a, d)) }
    }
  }
}

/** Points along a pointed arch of half-width `h`, rise `r`, from its left springing over the point to the right. `grow` moves the line outwards. */
export function archLine(c: number, h: number, zs: number, r: number, seg: number, grow = 0): XY[] {
  const R = (h * h + r * r) / (2 * h), e = Math.asin(Math.min(1, r / R)), out: XY[] = []
  const e1 = grow ? Math.acos(Math.max(-1, Math.min(1, (R - h) / (R + grow)))) : e
  for (let i = 0; i <= seg; i++) { const a = (e1 * i) / seg; out.push([c - h + R - (R + grow) * Math.cos(a), zs + (R + grow) * Math.sin(a)]) }
  for (let i = seg - 1; i >= 0; i--) { const a = (e1 * i) / seg; out.push([c + h - R + (R + grow) * Math.cos(a), zs + (R + grow) * Math.sin(a)]) }
  return out
}

/**
 * A traceried pointed window: splayed reveal, glass set back, `lights` lights
 * and intersecting tracery (every mullion forks into two arcs that run along
 * the arch). `zg` is where the glass starts; between the sill `z0` and `zg` the
 * lights are blind stone. `foil` puts a ring in the head instead of the arcs.
 * Returns the outline for `plate`.
 */
export function tracery(p: { wall: Part; glass: Part; bar: Part; head?: Part }, f: Facet, d: number,
  o: { c: number; w: number; z0: number; zs: number; rise: number; zg?: number; lights?: number; seg?: number; depth?: number; splay?: number; bar?: number; foil?: boolean; transoms?: number[]; bars?: boolean; flat?: boolean }): Contour {
  if (o.flat) return pane(p.glass, f, pointed(o.c, o.w + (o.splay ?? 0.25), o.zg ?? o.z0, o.zs, o.rise * 1.1, o.seg), d)
  const seg = o.seg ?? 5, sp = o.splay ?? 0.25, D = d - (o.depth ?? 0.5), n = o.lights ?? 3, h = o.w / 2, zg = o.zg ?? o.z0, bw = o.bar ?? 0.13
  const inner = pointed(o.c, o.w, o.z0, o.zs, o.rise, seg), outer = pointed(o.c, o.w + 2 * sp, o.z0 - sp * 0.9, o.zs, o.rise * (1 + sp / h) * 0.97, seg)
  reveal(p.wall, f, outer, d, inner, D)
  if (zg > o.z0) { const q = 0.1 / (o.depth ?? 0.5); fill(p.wall, f, rect(o.c - h - sp * q, o.c + h + sp * q, o.z0 - sp * 0.9 * q, zg), D + 0.1); quad(p.wall, f.at(o.c - h, zg, D + 0.1), f.at(o.c + h, zg, D + 0.1), f.at(o.c + h, zg, D), f.at(o.c - h, zg, D)) }
  fill(p.glass, f, pointed(o.c, o.w, zg, o.zs, o.rise, seg), D)
  if (o.bars === false) return outer
  const head = p.head ?? p.bar, e0 = D - 0.01, e1 = D + 0.18, R = (h * h + o.rise * o.rise) / (2 * h)
  for (let i = 1; i < n; i++) {
    const s = o.c - h + (o.w * i) / n
    ribbon(p.bar, f, [[s, o.z0], [s, o.foil ? o.zs - (o.w / n) * 0.75 : o.zs - 0.015]], bw, e0, e1, false, false)
    if (!o.foil) for (const k of [-1, 1]) { // the arcs, parallel to the arch, until they meet it
      const line: XY[] = [], m = 3, end = arcEnd(s, k, o.c, h, R)
      for (let j = 0; j <= m; j++) { const a = (end * j) / m; line.push([s + k * R * (1 - Math.cos(a)), o.zs + R * Math.sin(a)]) }
      ribbon(head, f, line, bw, e0, e1, false, false)
    }
  }
  for (const z of o.transoms ?? []) ribbon(p.bar, f, [[o.c - h, z], [o.c + h, z]], bw * 0.8, e0, e1 - 0.04, false, false)
  if (o.foil) { // small arches over the lights and a ring with its lobes
    const lw = o.w / n, r = Math.min(h * 0.62, o.rise * 0.42), zc = o.zs + o.rise * 0.42
    for (let i = 0; i < n; i++) ribbon(head, f, archLine(o.c - h + lw * (i + 0.5), lw / 2, o.zs - lw * 0.75, lw * 0.75, 3), bw, e0, e1)
    const ring: XY[] = Array.from({ length: 11 }, (_, i) => { const a = (i / 10) * 2 * Math.PI; return [o.c + r * Math.cos(a), zc + r * Math.sin(a)] })
    ribbon(head, f, ring, bw, e0, e1)
    for (let i = 0; i < 3; i++) { const a = Math.PI / 2 + (i * 2 * Math.PI) / 3; ribbon(head, f, [[o.c, zc], [o.c + r * Math.cos(a), zc + r * Math.sin(a)]], bw * 0.8, e0, e1 - 0.05) }
  }
  return outer
}
/** The angle at which an arc from (s, 0) with radius R, turning by k, meets the pointed arch of half-width h about c. */
function arcEnd(s: number, k: number, c: number, h: number, R: number): number {
  const u = (s - c) * k // towards the side it leans to: it meets the arch's far flank, whose centre lies at h - R
  let lo = 0, hi = Math.PI / 2
  for (let i = 0; i < 30; i++) { const a = (lo + hi) / 2, x = u + R * (1 - Math.cos(a)), z = R * Math.sin(a); if (Math.hypot(x - (h - R), z) < R && x < h) lo = a; else hi = a }
  return lo
}

/**
 * An opening in a raised frame, for plastered walls: the frame stands `up` out
 * of the wall with closed sides, the glass lies `depth` behind the wall.
 * `outer` and `inner` need the same number of points. Returns the outline for `plate`.
 */
export function framed(p: { frame: Part; glass: Part }, f: Facet, d: number, inner: Contour, outer: Contour, depth = 0.35, up = 0.08): Contour {
  plate(p.frame, f, outer, [inner], d + up); reveal(p.frame, f, outer, d, outer, d + up); reveal(p.frame, f, inner, d + up, inner, d - depth)
  if (inner.length > 14) plate(p.glass, f, inner, [], d - depth); else fill(p.glass, f, inner, d - depth)
  return inner
}

/** The low model's window: a pane that stands a little out of the uncut wall, its sides closed. */
export function pane(p: Part, f: Facet, c: Contour, d = 0, up = 0.08): Contour { fill(p, f, c, d + up); reveal(p, f, c, d, c, d + up, false); return [] }

/**
 * The low model's version of `framed`: a raised frame with the glass flush
 * inside it, both standing on the uncut wall. `inner` may be several openings.
 */
export function panel(p: { frame: Part; glass: Part }, f: Facet, d: number, inner: Contour[], outer: Contour) {
  plate(p.frame, f, outer, inner, d + 0.16); reveal(p.frame, f, outer, d, outer, d + 0.16); for (const c of inner) { // the pane reaches a little behind the frame
    const s = c.map((v) => v[0]), z = c.map((v) => v[1]), m = (Math.min(...s) + Math.max(...s)) / 2, n = (Math.min(...z) + Math.max(...z)) / 2, w = Math.max(...s) - m, h = Math.max(...z) - n
    fill(p.glass, f, c.map(([x, y]): XY => [m + (x - m) * (1 + 0.1 / w), n + (y - n) * (1 + 0.1 / h)]), d + 0.08)
  }
}

/**
 * A buttress on a facet about `c`, `w` wide. `prof` is its outline from the
 * foot out and up, as [d, z]: flat steps back are the weatherings, which take
 * the `cap` part. `nose` gives it a pointed front. The sides run to `base`
 * inside the wall.
 */
export function buttress(p: { wall: Part; cap: Part }, f: Facet, c: number, w: number, prof: [number, number][], o: { nose?: number; base?: number } = {}) {
  const b = o.base ?? -0.2, a0 = c - w / 2, a1 = c + w / 2, N = (d: number) => (o.nose && d > 0.05 ? d + o.nose : d)
  for (let k = 0; k < prof.length - 1; k++) {
    const [d0, z0] = prof[k], [d1, z1] = prof[k + 1], q = d1 < d0 - 0.02 && z1 > z0 ? p.cap : p.wall
    if (o.nose) { quad(q, f.at(a0, z0, d0), f.at(c, z0, N(d0)), f.at(c, z1, N(d1)), f.at(a0, z1, d1)); quad(q, f.at(c, z0, N(d0)), f.at(a1, z0, d0), f.at(a1, z1, d1), f.at(c, z1, N(d1))) }
    else quad(q, f.at(a0, z0, d0), f.at(a1, z0, d0), f.at(a1, z1, d1), f.at(a0, z1, d1))
    if (z1 > z0) { quad(p.wall, f.at(a1, z0, d0), f.at(a1, z0, b), f.at(a1, z1, b), f.at(a1, z1, d1)); quad(p.wall, f.at(a0, z0, b), f.at(a0, z0, d0), f.at(a0, z1, d1), f.at(a0, z1, b)) }
  }
}
/** The profile of a buttress: `stages` are [depth, top]; between them it steps back over a weathering with a drip edge. The last one runs up to the wall at `top`. */
export function stages(st: [number, number][], top: number, drip = 0.08): [number, number][] {
  const out: [number, number][] = [[st[0][0], 0]]
  st.forEach(([d, z], i) => {
    const next = i < st.length - 1 ? st[i + 1][0] : 0, zn = i < st.length - 1 ? z + (d - next) * 1.3 + 0.12 : top
    out.push([d, z]); if (drip) out.push([d + drip, z + 0.1])
    out.push([next, Math.max(zn, z + 0.2)])
  })
  return out
}

/** An eight-sided bud, for crockets, finials and knobs: `r` wide, `h` high, centre at z. */
export function bud(p: Part, x: number, y: number, z: number, r: number, h: number) {
  const q: V3[] = [[x + r, y, z], [x, y + r, z], [x - r, y, z], [x, y - r, z]], t: V3 = [x, y, z + h / 2], b: V3 = [x, y, z - h / 2]
  for (let i = 0; i < 4; i++) { const j = (i + 1) % 4; tri(p, q[i], q[j], t); tri(p, q[j], q[i], b) }
}
/** A crocket: a hook of `r` on an edge at `at`, standing out along `out` (a unit vector) and bent upwards; its foot is sunk in the edge. */
export function hook(p: Part, at: V3, out: V3, r: number) {
  const h = Math.hypot(out[0], out[1]), t: V3 = h > 0.05 ? [-out[1] / h, out[0] / h, 0] : [1, 0, 0], u: V3 = [out[1] * t[2] - out[2] * t[1], out[2] * t[0] - out[0] * t[2], out[0] * t[1] - out[1] * t[0]]
  const P = (a: number, b: number, c: number): V3 => [0, 1, 2].map((i) => at[i] + (t[i] * a + u[i] * b + out[i] * c) * r) as V3
  const w = Math.sign(u[2]) || 1, q = [P(-0.7, 0, -0.8), P(0, -1.1, -0.8), P(0.7, 0, -0.8), P(0, 1.1, -0.8)], tip = P(0, 0.7 * w, 1.25)
  for (let i = 0; i < 4; i++) tri(p, q[i], q[(i + 1) % 4], tip)
}
/** The cross-shaped flower on top of a pinnacle or gable: a stem, a wide bud and a small one, `h` high in all. */
export function finial(p: Part, x: number, y: number, z: number, h: number, w: number) {
  const t = w * 0.16
  p.loft([sq(x, y, t).map(([a, b]): V3 => [a, b, z - 0.15]), sq(x, y, t).map(([a, b]): V3 => [a, b, z + h * 0.8])])
  bud(p, x, y, z + h * 0.52, w / 2, h * 0.36); bud(p, x, y, z + h * 0.86, w * 0.26, h * 0.28)
}
/**
 * A pinnacle: square shaft from z0 to zs, a gablet on each side, a slim spire
 * with `n` rows of crockets, and a finial up to `top`. `a` is the shaft's half
 * width, `turn` its angle in radians. `simple` leaves gablets and crockets out.
 */
export function pinnacle(p: Part, x: number, y: number, z0: number, zs: number, top: number, a: number, o: { n?: number; turn?: number; simple?: boolean; dark?: Part } = {}) {
  const t = o.turn ?? 0, S = (h: number, z: number): V3[] => sq(0, 0, h).map(([u, v]): V3 => [x + u * Math.cos(t) - v * Math.sin(t), y + u * Math.sin(t) + v * Math.cos(t), z])
  const fin = Math.min(1.7, (top - zs) * 0.17), zt = top - fin, r1 = a * 0.13, zb = zs + a * 0.5
  if (o.simple) { const q = S(a, zs); p.loft([S(a, z0), q]); for (let i = 0; i < 4; i++) tri(o.dark ?? p, q[i], q[(i + 1) % 4], [x, y, top]); return }
  p.loft([S(a, z0), S(a, zs), S(a * 1.16, zs), S(a * 1.16, zs + a * 0.25), S(a * 0.78, zb)]); (o.dark ?? p).loft([S(a * 0.78, zb), S(r1, zt + 0.1)])
  const c = S(a * 1.12, zs), d = S(a * 0.6, zs)
  for (let i = 0; i < 4; i++) { // gablets
    const j = (i + 1) % 4, mid = (q: V3[]): V3 => [(q[i][0] + q[j][0]) / 2, (q[i][1] + q[j][1]) / 2, zs + a * 2.3], m = mid(c), k = mid(d)
    tri(p, c[i], c[j], m); tri(p, c[j], d[j], m); tri(p, d[j], k, m); tri(p, d[i], c[i], m); tri(p, k, d[i], m)
  }
  const n = o.n ?? 5
  for (let k = 0; k < n; k++) { // crockets on the four edges
    const s = (k + 0.9) / (n + 0.6), z = zb + a * 1.2 + (zt - zb - a * 1.2) * s, h = (a * 0.78 + (r1 - a * 0.78) * ((z - zb) / (zt - zb))) + a * 0.1, q = S(h, z), g = Math.max(0.1, a * 0.38 * (1 - s * 0.45))
    for (const c of q) { const e = Math.hypot(c[0] - x, c[1] - y); hook(o.dark ?? p, c, [(c[0] - x) / e, (c[1] - y) / e, 0], g * 1.15) }
  }
  finial(o.dark ?? p, x, y, zt, fin, Math.max(0.4, a * 1.5))
}

/** The back and the sloping top of a gable that stands free over its roof, `t` thick behind the facet's plane. */
export function gableBack(p: Part, f: Facet, c: number, half: number, z0: number, top: number, t: number) {
  tri(p, f.at(c + half, z0, -t), f.at(c - half, z0, -t), f.at(c, top, -t))
  quad(p, f.at(c + half, z0, 0), f.at(c + half, z0, -t), f.at(c, top, -t), f.at(c, top, 0)); quad(p, f.at(c, top, 0), f.at(c, top, -t), f.at(c - half, z0, -t), f.at(c - half, z0, 0))
}

/** An openwork gable's two rakes: one closed chevron, `w` wide, from depth d0 out to d1, its outer edge from `half` out at z0 up to `top` over `c`. Crockets with the same line sit on it. */
export function openGable(p: Part, f: Facet, c: number, half: number, z0: number, top: number, w: number, d0: number, d1: number) {
  const H = top - z0, l = Math.hypot(half, H), a = (w * l) / H, b = (w * l) / half
  const C: Contour = [[c - half, z0], [c - half + a, z0], [c, top - b], [c + half - a, z0], [c + half, z0], [c, top]]
  for (const [i, j, m, n] of [[0, 1, 2, 5], [2, 3, 4, 5]]) { quad(p, f.at(...C[i], d1), f.at(...C[j], d1), f.at(...C[m], d1), f.at(...C[n], d1)); quad(p, f.at(...C[n], d0), f.at(...C[m], d0), f.at(...C[j], d0), f.at(...C[i], d0)) }
  C.forEach((q, i) => { const r = C[(i + 1) % 6]; quad(p, f.at(...q, d0), f.at(...r, d0), f.at(...r, d1), f.at(...q, d1)) })
}

/** Crockets along both rakes of a gable on a facet, apex `top` over `c`, foot `half` out at z0; and a finial `fin` high. */
export function crockets(p: Part, f: Facet, c: number, half: number, z0: number, top: number, n: number, r: number, d: number, fin = 0) {
  for (let i = 0; i < n; i++) for (const k of [-1, 1]) { const t = (i + 0.6) / n, l = Math.hypot(half, top - z0), q = f.at(c + k * (half * (1 - t) + (r * 0.05 * (top - z0)) / l), z0 + (top - z0) * t + (r * 0.05 * half) / l, d); const o = f.at(k * (top - z0) / l, half / l, 0), a = f.at(0, 0, 0); hook(p, q, [o[0] - a[0], o[1] - a[1], o[2] - a[2]], r * 1.4) }
  if (fin) { const q = f.at(c, 0, d); finial(p, q[0], q[1], top, fin, fin * 0.55) }
}

/** An openwork parapet: bottom and top rail and `n` fields between, each a cross (`x`) or a row of posts. Closed all round, `t` thick, standing at depth d. */
export function parapet(p: Part, f: Facet, s0: number, s1: number, z0: number, z1: number, d: number, n: number, o: { kind?: 'x' | 'i'; t?: number; rail?: number; cap?: Part } = {}) {
  const t = o.t ?? 0.2, h = o.rail ?? 0.16, w = (s1 - s0) / n
  beam(p, f, [s0, z0], [s1, z0], h, d - t, d); beam(o.cap ?? p, f, [s0, z1 - h], [s1, z1 - h], h, d - t - 0.05, d + 0.05)
  for (let i = 0; i <= n; i++) { const s = Math.min(s1 - 0.07, Math.max(s0 + 0.07, s0 + i * w)); beam(p, f, [s + 0.07, z0 + h], [s + 0.07, z1 - h], 0.14, d - t, d) }
  if (o.kind !== 'i') for (let i = 0; i < n; i++) for (const k of [0, 1]) { const a = s0 + i * w + 0.07, b = a + w - 0.14; ribbon(p, f, k ? [[a, z0 + h], [b, z1 - h]] : [[a, z1 - h], [b, z0 + h]], 0.1, d - t + 0.04 + k * 0.012, d - 0.03 - k * 0.012, true, false) }
}

/** The part of a pointed arch above `zb`, drawn in by `inset`: the window over a portal's doors. `w`, `zs` and `rise` are the arch's own. */
export function archHead(c: number, w: number, zs: number, rise: number, zb: number, inset: number, seg = 5): Contour {
  const h = w / 2, R = (h * h + rise * rise) / (2 * h), Q = R - inset, a0 = zb > zs ? Math.asin((zb - zs) / Q) : 0, e = Math.acos(Math.min(1, (R - h) / Q)), side: XY[] = []
  if (zb < zs) side.push([h - inset, zb])
  for (let i = 0; i <= seg; i++) { const a = a0 + ((e - a0) * i) / seg; side.push([h - R + Q * Math.cos(a), zs + Q * Math.sin(a)]) }
  const l = side.slice(0, -1).reverse().map(([x, z]): XY => [c - x, z]), r = side.map(([x, z]): XY => [c + x, z])
  return [l[l.length - 1], ...r, ...l.slice(0, -1)]
}

/**
 * A pointed portal of `orders` stepped arches with doors at the back and a
 * window or a blind field over them. `z0` is the door sill. Returns the outline
 * for `plate`. Trim is the arches' colour.
 */
export function portal(p: { wall: Part; trim: Part; door: Part; glass: Part }, f: Facet, d: number,
  o: { c: number; w: number; z0: number; zs: number; rise: number; orders?: number; step?: number; in?: number; door: [number, number]; leaves?: number; head?: 'glass' | 'blind' | 'star'; seg?: number; tracery?: boolean; flat?: boolean }): Contour {
  const n = o.orders ?? 2, st = o.step ?? 0.35, k = o.in ?? 0.3, seg = o.seg ?? 5
  const at = (i: number) => pointed(o.c, o.w - 2 * k * i, o.z0 - 0.05 * (n - i), o.zs, o.rise * (1 - (2 * k * i) / o.w), seg)
  let e = d
  for (let i = 0; i < n; i++) { const a = at(i), b = at(i + 1); reveal(i % 2 ? p.trim : p.wall, f, a, e, a, e - st); e -= st; plate(i % 2 ? p.trim : p.wall, f, a, [b], e) }
  const back = at(n), wi = o.w - 2 * k * n, g = e - st, [dw, dh] = o.door, zd = o.z0 + dh, ri = o.rise * (1 - (2 * k * n) / o.w)
  if (o.flat) { // the low model: a raised frame round the doors and the window
    const y = pointed(o.c, o.w, 0, o.zs, o.rise, 2), x = pointed(o.c, o.w - 0.8, 0.02, o.zs, o.rise * (1 - 0.8 / o.w), 2), w = o.w / 2 - 0.4, u = d + 0.08
    plate(p.wall, f, y, [x], d + 0.2); reveal(p.wall, f, y, d, y, d + 0.2, false); reveal(p.wall, f, x, d + 0.2, x, u); fill(p.door, f, rect(o.c - w, o.c + w, 0.02, zd), u); fill(p.glass, f, archHead(o.c, o.w - 0.8, o.zs, o.rise * (1 - 0.8 / o.w), zd, 0, 2), u)
    return []
  }
  reveal(p.trim, f, back, e, back, g)
  const holes: Contour[] = [], m = o.leaves ?? 2, lw = dw / m
  for (let i = 0; i < m; i++) { const r = rect(o.c - dw / 2 + i * lw + 0.06, o.c - dw / 2 + (i + 1) * lw - 0.06, o.z0 + 0.04, zd); holes.push(sink(p.trim, f, r, g, 0.18, [], p.door)) }
  if (o.head === 'glass') {
    const zb = zd + 0.35, y = archHead(o.c, wi, o.zs, ri, zb, 0.16, seg), half = y[1][0] - o.c, top = Math.max(...y.map((v) => v[1]))
    reveal(p.trim, f, y, g, y, g - 0.25); fill(p.glass, f, y, g - 0.25); holes.push(y)
    if (o.tracery) {
      const r = Math.min(half * 0.5, (top - zb) * 0.27), zc = top - r * 1.75, ring: XY[] = Array.from({ length: 11 }, (_, i) => [o.c + r * Math.cos((i / 10) * 2 * Math.PI), zc + r * Math.sin((i / 10) * 2 * Math.PI)])
      ribbon(p.trim, f, ring, 0.12, g - 0.26, g - 0.08)
      for (let i = 0; i < 5; i++) { const a = Math.PI / 2 + (i * 2 * Math.PI) / 5; ribbon(p.trim, f, [[o.c, zc], [o.c + r * Math.cos(a), zc + r * Math.sin(a)]], 0.08, g - 0.26, g - 0.12) }
      for (const s of [-1, 1]) ribbon(p.trim, f, archLine(o.c + (s * half) / 2, half / 2 - 0.04, zb, Math.max(half / 2, Math.min(half * 0.8, zc - r - zb + 0.3)), 3), 0.11, g - 0.26, g - 0.08)
    }
  }
  if (o.head === 'star') { const zc = zd + (o.zs + ri - zd) * 0.48, y: Contour = [0, 1, 2].flatMap((i) => [[-22, 0.95], [0, 1], [22, 0.95], [40, 0.62], [60, 1.12], [80, 0.62]].map(([a, r]): XY => { const t = ((90 + i * 120 + a) * Math.PI) / 180; return [o.c + r * wi * 0.235 * Math.cos(t), zc + r * wi * 0.235 * Math.sin(t)] })); reveal(p.trim, f, y, g, y, g - 0.25); plate(p.glass, f, y, [], g - 0.25); holes.push(y) }
  plate(p.wall, f, back, holes, g)
  return at(0)
}

/** A hipped roof over [x0,x1]×[y0,y1] as a closed body: eaves at z with a fascia `t`, ridge along `axis` at `ridge`, and how far the ridge ends stand in from either end (0 = a gable end). */
export function hipRoof(p: Part, x0: number, x1: number, y0: number, y1: number, z: number, ridge: number, axis: 'x' | 'y', i0: number, i1: number, t = 0.2) {
  const c = axis === 'x' ? (y0 + y1) / 2 : (x0 + x1) / 2
  const q: V3[] = [[x0, y0, z], [x1, y0, z], [x1, y1, z], [x0, y1, z]], lo = q.map((v): V3 => [v[0], v[1], z - t])
  p.loft([lo, q]); quad(p, lo[3], lo[2], lo[1], lo[0])
  if (axis === 'x') { const a: V3 = [x0 + i0, c, ridge], b: V3 = [x1 - i1, c, ridge]; quad(p, q[0], q[1], b, a); tri(p, q[1], q[2], b); quad(p, q[2], q[3], a, b); tri(p, q[3], q[0], a) }
  else { const a: V3 = [c, y0 + i0, ridge], b: V3 = [c, y1 - i1, ridge]; tri(p, q[0], q[1], a); quad(p, q[1], q[2], b, a); tri(p, q[2], q[3], b); quad(p, q[3], q[0], a, b) }
}

/** A small roof dormer looking along `dir` (a compass side in the plan), its front at (x, y) on a slope: box, dark opening in a frame, and a pyramid (`spire` high) or a small gable. `back` is how far it runs into the roof. */
export function lucarne(p: { wall: Part; roof: Part; glass: Part }, x: number, y: number, z: number, dir: 'n' | 's', w: number, h: number, back: number, spireH: number, plainFront = false) {
  const k = dir === 'n' ? 1 : -1, a: XY = [x + (k * w) / 2, y], b: XY = [x - (k * w) / 2, y], F = walls([[a[0], y - k * back], a, b, [b[0], y - k * back]])
  const o = rect(w * 0.2, w * 0.8, z + h * 0.2, z + h * 0.85)
  plain(p.roof, F[0], z - 0.3, z + h); plain(p.roof, F[2], z - 0.3, z + h)
if (plainFront) fill(p.wall, F[1], rect(0, w, z - 0.3, z + h), 0); else plate(p.wall, F[1], [[0, z - 0.3], [w, z - 0.3], [w, z + h], [0, z + h]], [sink(p.wall, F[1], o, 0, 0.12, [], p.glass)])
  const e = 0.12, Y = (q: number) => y + k * q, q: V3[] = [[x - w / 2 - e, Y(e), z + h], [x + w / 2 + e, Y(e), z + h], [x + w / 2 + e, Y(-back), z + h], [x - w / 2 - e, Y(-back), z + h]]
  const c = k > 0 ? [q[3], q[2], q[1], q[0]] : q
  if (spireH > 0) { const t: V3 = [x, Y(-w * 0.45), z + h + spireH]; for (let i = 0; i < 4; i++) tri(p.roof, c[i], c[(i + 1) % 4], t); quad(p.roof, c[3], c[2], c[1], c[0]) }
  else { const g0: V3 = [x, Y(e), z + h - spireH], g1: V3 = [x, Y(-back + spireH * 0.51), z + h - spireH], l = k > 0 ? 1 : 0; const [w0, e0] = [q[0], q[1]]
    if (l) { tri(p.wall, e0, w0, g0); quad(p.roof, w0, q[3], g1, g0); quad(p.roof, q[2], e0, g0, g1) } else { tri(p.wall, w0, e0, g0); quad(p.roof, q[3], w0, g0, g1); quad(p.roof, e0, q[2], g1, g0) }
    quad(p.roof, c[3], c[2], c[1], c[0]) }
}

/** Copies a part drawn in its own frame into another, turned by `deg` (counter-clockwise) and moved. For choirs that bend from the nave's axis. */
export function place(to: Part, from: Part, deg: number, dx: number, dy: number) {
  const c = Math.cos((deg * Math.PI) / 180), s = Math.sin((deg * Math.PI) / 180)
  for (let i = 0; i < from.pos.length; i += 3) {
    const g = (a: number[], ox: number, oy: number) => { const x = a[i], y = -a[i + 2]; return [x * c - y * s + ox, a[i + 1], -(x * s + y * c + oy)] }
    to.pos.push(...g(from.pos, dx, dy)); to.nrm.push(...g(from.nrm, 0, 0)); to.uv.push(0, 0)
  }
}

/**
 * Takes out every triangle that can't be seen from outside: walls that run on
 * inside a roof, the undersides of blocks that stand on something. Sample
 * points every `step` metres look out in front of the triangle; it stays as
 * soon as one of them reaches the open. Call it before `closeUp`. Returns how
 * many went.
 */
export function cullHidden(parts: { part: Part }[], step = 0.25): number {
  const P: number[] = []; for (const { part } of parts) for (let i = 0; i < part.pos.length; i += 3) P.push(part.pos[i], -part.pos[i + 2], part.pos[i + 1])
  const n = P.length / 9, T = Float64Array.from(P), ord = Int32Array.from({ length: n }, (_, i) => i), box: number[] = [], kid: number[] = []
  const cen = (t: number, q: number) => T[t * 9 + q] + T[t * 9 + 3 + q] + T[t * 9 + 6 + q]
  const make = (a: number, b: number): number => { // the tree of boxes the rays run through
    const id = kid.length / 3, lo = [1e9, 1e9, 1e9], hi = [-1e9, -1e9, -1e9]; kid.push(-1, a, b); box.push(0, 0, 0, 0, 0, 0)
    for (let i = a; i < b; i++) for (let q = 0; q < 9; q++) { const x = T[ord[i] * 9 + q]; lo[q % 3] = Math.min(lo[q % 3], x); hi[q % 3] = Math.max(hi[q % 3], x) }
    for (let q = 0; q < 3; q++) { box[id * 6 + q] = lo[q] - 1e-6; box[id * 6 + 3 + q] = hi[q] + 1e-6 }
    if (b - a <= 4) return id
    const w = [0, 1, 2].map((q) => hi[q] - lo[q]), ax = w.indexOf(Math.max(...w)); ord.subarray(a, b).sort((x, y) => cen(x, ax) - cen(y, ax))
    const m = (a + b) >> 1, l = make(a, m), r = make(m, b); kid[id * 3] = l; kid[id * 3 + 1] = r
    return id
  }
  make(0, n)
  const B = Float64Array.from(box), K = Int32Array.from(kid), st = new Int32Array(128), keep = new Uint8Array(n)
  const free = (o: number[], d: number[], self: number): boolean => {
    const far = d[2] < 0 ? o[2] / -d[2] : 1e6, inv = d.map((x) => 1 / (x || 1e-12)); let sp = 0; st[sp++] = 0
    while (sp) {
      const q = st[--sp], b = q * 6; let t0 = 0, t1 = far
      for (let a = 0; a < 3; a++) { const u = (B[b + a] - o[a]) * inv[a], v = (B[b + 3 + a] - o[a]) * inv[a]; t0 = Math.max(t0, Math.min(u, v)); t1 = Math.min(t1, Math.max(u, v)) }
      if (t0 > t1) continue
      if (K[q * 3 + 2] < K[q * 3 + 1] || K[q * 3] >= 0) { st[sp++] = K[q * 3]; st[sp++] = K[q * 3 + 1]; continue }
      for (let i = K[q * 3 + 1]; i < K[q * 3 + 2]; i++) {
        const t = ord[i], c = t * 9; if (t === self) continue
        const ax = T[c + 3] - T[c], ay = T[c + 4] - T[c + 1], az = T[c + 5] - T[c + 2], bx = T[c + 6] - T[c], by = T[c + 7] - T[c + 1], bz = T[c + 8] - T[c + 2]
        const px = d[1] * bz - d[2] * by, py = d[2] * bx - d[0] * bz, pz = d[0] * by - d[1] * bx, det = ax * px + ay * py + az * pz; if (Math.abs(det) < 1e-12) continue
        const tx = o[0] - T[c], ty = o[1] - T[c + 1], tz = o[2] - T[c + 2], u = (tx * px + ty * py + tz * pz) / det; if (u < 0 || u > 1) continue
        const qx = ty * az - tz * ay, qy = tz * ax - tx * az, qz = tx * ay - ty * ax, v = (d[0] * qx + d[1] * qy + d[2] * qz) / det; if (v < 0 || u + v > 1) continue
        const r = (bx * qx + by * qy + bz * qz) / det; if (r > 1e-5 && r < far) return false
      }
    }
    return true
  }
  for (let t = 0; t < n; t++) {
    const v = [0, 3, 6].map((q) => [T[t * 9 + q], T[t * 9 + q + 1], T[t * 9 + q + 2]]), e = v[1].map((x, q) => x - v[0][q]), g = v[2].map((x, q) => x - v[0][q])
    const c = [e[1] * g[2] - e[2] * g[1], e[2] * g[0] - e[0] * g[2], e[0] * g[1] - e[1] * g[0]], l = Math.hypot(...c); if (l < 1e-7) continue
    const N = c.map((x) => x / l), h = Math.abs(N[2]) < 0.9 ? [0, 0, 1] : [1, 0, 0], a = [N[1] * h[2] - N[2] * h[1], N[2] * h[0] - N[0] * h[2], N[0] * h[1] - N[1] * h[0]], al = Math.hypot(...a), A = a.map((x) => x / al), Q = [N[1] * A[2] - N[2] * A[1], N[2] * A[0] - N[0] * A[2], N[0] * A[1] - N[1] * A[0]]
    const m = Math.max(3, Math.min(16, Math.ceil(Math.max(Math.hypot(...e), Math.hypot(...g)) / step)))
    look: for (let i = 0; i < m; i++) for (let j = 0; j < m - i; j++) {
      const u = (i + 0.04 + 0.3 * (i ? 1 : 0)) / m, w = (j + 0.04 + 0.3 * (j ? 1 : 0)) / m; if (u + w > 0.98) continue
      const o = [0, 1, 2].map((q) => v[0][q] + e[q] * u + g[q] * w + N[q] * 2e-4)
      for (let s = 0; s < 33; s++) { // straight out, then rings of ever flatter looks
        const th = s ? [0.5, 0.95, 1.25, 1.45][(s - 1) >> 3] : 0, ph = s * 0.7854 + (i * 3 + j) * 0.37 + (s >> 3) * 0.4, sn = Math.sin(th), cs = Math.cos(th)
        if (free(o, [0, 1, 2].map((q) => N[q] * cs + sn * (A[q] * Math.cos(ph) + Q[q] * Math.sin(ph))), t)) { keep[t] = 1; break look }
      }
    }
  }
  let t = 0, gone = 0
  for (const { part } of parts) {
    const pos: number[] = [], nrm: number[] = [], uv: number[] = [], m = part.pos.length / 9
    for (let i = 0; i < m; i++, t++) { if (!keep[t]) { gone++; continue } for (let q = 0; q < 9; q++) { pos.push(part.pos[i * 9 + q]); nrm.push(part.nrm[i * 9 + q]) } for (let q = 0; q < 6; q++) uv.push(part.uv[i * 6 + q] ?? 0) }
    part.pos = pos; part.nrm = nrm; part.uv = uv
  }
  return gone
}

// ===========================================================================
// THOMASKIRCHE. Heights in metres over the lowest ground under the church
// (111.75 m a.s.l., south side); the ground rises to about 1.3 at the choir.
// ===========================================================================
const XW = -31.05, XE = 12.7 // outer faces of the nave's gable walls
const YL = 13.72, YU = 13.35 // aisle walls below and above the sill
const RIDGE = 45.3, M = 1.96 // the 63 degree roof
const EAVE = 17.75
const TX = 16.2, TY = -8.6 // tower

export function build(hi: boolean) {
  const st = new Part(), pl = new Part(), pk = new Part(), sl = new Part(), gl = new Part(), cu = new Part()
  const S = (a: number, b: number) => (hi ? a : b)
  const fin = (p: Part, x: number, y: number, z: number, h: number, w: number) => (hi ? finial(p, x, y, z, h, w) : bud(p, x, y, z + h * 0.45, w * 0.35, h * 1.1))
  const wS = { wall: st, glass: gl, bar: st, head: pk }

  // ---- the nave's long walls, bay by bay between the buttresses
  const side = (north: boolean) => {
    const X = (x: number) => (north ? XE - x : x - XW), y = north ? 1 : -1
    const lo = walls(north ? [[XE, YL], [XW, YL]] : [[XW, -YL], [XE, -YL]])[0], up = walls(north ? [[XE, YU], [XW, YU]] : [[XW, -YU], [XE, -YU]])[0]
    const bt = north ? [6.37, 1.03, -4.23, -9.3, -15.2, -20.26, -25.4] : [11.15, 5.74, 0.58, -4.59, -9.75, -14.95, -20.07, -25.2]
    const wn = north ? [9.7, 3.7, -1.6, -6.8, -12.25, -17.7, -22.8, -28.1] : [8.45, 3.16, -2, -7.2, -12.35, -17.5, -22.6, -28.1]
    const cut = (north ? [XE, ...bt, XW] : [...bt, XW]).map(X).sort((a, b) => a - b) // the last south bay ends at the tower's buttress
    if (!north) cut[cut.length - 1] = X(XE)
    const c = wn.map(X).sort((a, b) => a - b)
    c.forEach((s, i) => {
      const a = cut[i], b = cut[i + 1], x = north ? XE - s : XW + s
      const zg = north ? 8 : 8.45 // the glass starts over a blind field, higher on the south
      const win = tracery(wS, up, 0, { flat: !hi, c: s, w: 2.15, z0: S(6.6, zg), zg, zs: 14.9, rise: 1.75, seg: S(4, 2), depth: 0.55, splay: S(0.42, 0.3), lights: 3, transoms: hi ? [10.3, 12.6] : [], bars: hi, bar: 0.13 })
      if (hi) plate(st, up, rect(a, b, 5.9, EAVE), [win])
      const porch = Math.abs(x + 12.3) < 1.5, stair = x < -26
      const low = porch || stair ? [] : !hi ? [pane(gl, lo, rect(s - 0.85, s + 0.85, 2.2, 4.7))] : [-0.55, 0.55].map((k) => window({ wall: st, glass: gl }, lo, 0, { flat: !hi, c: s + k, w: 0.68, z0: 2.2, zs: 4.2, seg: S(4, 3), depth: 0.35, splay: S(0.1, 0), rise: 0.6 }))
      if (!hi) return
      plate(st, lo, rect(a, b, 0, 5.55), low)
      quad(sl, lo.at(a, 5.55, 0.12), lo.at(b, 5.55, 0.12), lo.at(b, 6.15, YU - YL), lo.at(a, 6.15, YU - YL)) // weathering under the big windows
      quad(st, lo.at(a, 5.4, 0), lo.at(b, 5.4, 0), lo.at(b, 5.55, 0.12), lo.at(a, 5.55, 0.12))
    })
    if (!hi) { const e = up.w; plain(st, up, 5.9, EAVE); plain(st, lo, 0, 5.55); quad(sl, lo.at(0, 5.55, 0), lo.at(e, 5.55, 0), lo.at(e, 6.15, YU - YL), lo.at(0, 6.15, YU - YL)) }
    const p0: [number, number][] = [[0, 0], [0.16, 0], [0.16, 1.15], [0, 1.3]]
    if (hi) bt.concat(north ? [] : []).length && moulding(st, north ? [[XE, YL], [XW, YL]] : [[XW, -YL], [XE - 1.5, -YL]], false, p0.slice(1) as [number, number][])
    for (const x of bt) {
      const s = X(x), low = Math.abs(x + 12.3) < 3.6 // these stand on the porch
      if (north) buttress({ wall: st, cap: sl }, up, s, S(1.35, 1.35), hi ? stages([[low ? 0.85 : 0.95, 5.5], [0.8, 9.8], [0.71, 13.3], [0.62, 15.6]], 17.15, 0.07) : [[1.0, 0], [1.0, 15.7], [0, 17.25]], hi ? { nose: 0.55 } : {})
      else buttress({ wall: st, cap: sl }, up, s, 1.2, hi ? stages([[1.95, 5.5], [1.7, 10.6], [1.3, 15.4]], 17.15, 0.07) : [[1.7, 0], [1.7, 14.6], [0, 17.25]], {})
      if (hi) { // the slate beak on the head of a buttress
        const d = north ? 0.62 : 1.3, w = 0.72, n = north ? 0.5 : 0.05, z = 15.7
        const e: V3[] = [up.at(s - w, z, d + 0.06), up.at(s, z + 0.1, d + n + 0.12), up.at(s + w, z, d + 0.06)], t = up.at(s, 17.25, 0), l = up.at(s - w, 17.0, 0), r = up.at(s + w, 17.0, 0)
        quad(sl, e[0], e[1], t, l); quad(sl, e[1], e[2], r, t); tri(sl, e[0], l, up.at(s - w, z, 0)); tri(sl, e[2], up.at(s + w, z, 0), r)
        tri(sl, e[2], e[1], e[0]); quad(sl, e[0], up.at(s - w, z, 0), up.at(s + w, z, 0), e[2])
      }
    }
    if (hi) for (const s of [X(6.37) + 0.95, X(-4.23) + 0.95, X(-15) + 0.95]) beam(sl, up, [s, 6], [s, EAVE - 0.2], 0.14, 0.02, 0.16) // rainwater pipes
    moulding(st, north ? [[XE, YU], [XW, YU]] : [[XW, -YU], [XE - 1.7, -YU]], false, [[0, EAVE - 0.4], [0.28, EAVE - 0.25], [0.28, EAVE - 0.12], [0.5, EAVE], [0, EAVE]])
    void y
  }
  side(true); side(false)

  // ---- the nave roof: one closed slab between the gables, ridge at 45.3
  gableRoof(sl, XW + 0.55, XE - 0.55, -13.95, 13.95, RIDGE - M * 13.95 - 0.28, RIDGE - 0.28, 'x', 0.28)
  beam(sl, walls([[XW, -0.13], [XE, -0.13]])[0], [0.6, RIDGE - 0.05], [XE - XW - 0.6, RIDGE - 0.05], 0.22, -0.26, 0)
  const L = (x: number, z: number, k: number, w: number, h: number, sp: number) => { const y = (RIDGE - z) / M; lucarne({ wall: sl, roof: sl, glass: pk }, x, k * (y + 0.05), z, k > 0 ? 'n' : 's', w, h, (h + 0.45) / M + 0.35, sp, !hi || z > 40) }
  if (hi) for (const x of [9.4, 0.4, -8.2, -17, -25.2]) L(x, 19.7, 1, 0.85, 1.15, 2)
  if (hi) for (const x of [4.7, -7.4, -19.6]) L(x, 19.7, -1, 0.85, 1.15, 2)
  if (hi) {
    for (const x of [0.2, -18.2]) L(x, 31, 1, 0.9, 1, -0.6)
    for (const x of [1, -16.6]) L(x, 31, -1, 0.9, 1, -0.6)
    for (const x of [9.6, -1.6, -13.2, -24.4]) { L(x, 42.6, -1, 0.75, 0.65, -0.4); L(x, 42.6, 1, 0.75, 0.65, -0.4) }
  }

  // ---- the two plastered gables: thin walls that stand over the roof, with an open window beside each corner pinnacle
  const gable = (west: boolean) => {
    const T = 0.62, a = YU, F = walls(west ? [[XW, a], [XW, -a]] : [[XE, -a], [XE, a]])[0], c = a, G = 9.75, top = RIDGE + 0.48, zf = top - M * G
    const B = walls(west ? [[XW + T, -a], [XW + T, a]] : [[XE - T, a], [XE - T, -a]])[0], z0 = 19.4
    const line: Contour = [[0, z0], [2 * a, z0], [2 * a, zf], [c + G, zf], [c, top], [c - G, zf], [0, zf]]
    const south = !west // the tower stands in front of the east gable's south end
    const open = (s: number) => pointed(s, 1.5, 19.7, 24, 1.7, S(5, 2)), ho = [c - 11.55, c + 11.55]
    const small = (s: number) => tracery({ wall: st, glass: cu, bar: pk, head: pk }, F, 0.08, { c: s, w: 0.95, z0: 24.3, zs: 28, rise: 0.95, lights: 2, seg: S(4, 2), depth: 0.42, splay: 0.05, bars: hi, bar: 0.1 })
    const big = () => tracery({ wall: st, glass: cu, bar: pk, head: pk }, F, 0.08, { c, w: 1.7, z0: 23.9, zs: 34, rise: 1.7, lights: 3, seg: S(5, 2), depth: 0.42, splay: 0.08, bars: hi, bar: 0.12, transoms: hi ? [27.4, 30.7] : [] })
    const wins = hi ? [small(c - 2.95), big(), small(c + 2.95)] : []
    // raised porphyry frames round the three windows
    const frames = [[c - 2.95, 0.95, 24.3, 28, 0.95, 4, 2], [c, 1.7, 23.9, 34, 1.7, 5, 2], [c + 2.95, 0.95, 24.3, 28, 0.95, 4, 2]].map(([s, w, zs0, zs, r, h1, l1], i) => {
      const o = pointed(s, w + 0.86, zs0 - 0.35, zs, r * 1.32, S(h1, l1)); if (!hi) { panel({ frame: st, glass: cu }, F, 0, [pointed(s, w, zs0, zs, r, l1)], o); return [] }
      plate(st, F, o, [wins[i]], 0.08); reveal(st, F, o, 0, o, 0.08); return o
    })
    const holes = south ? [open(ho[1])] : ho.map(open)
    plate(pl, F, line, [...holes, ...frames])
    for (const o of holes) { reveal(st, F, o, hi ? 0.08 : 0, o, -T); if (!hi) continue; const s = (o[0][0] + o[1][0]) / 2, r = pointed(s, 2.1, 19.45, 24, 2.35, S(5, 2)); plate(st, F, r, [o], 0.08); reveal(st, F, r, 0, r, 0.08) }
    const mir = (o: Contour): Contour => o.map(([s, z]): XY => [2 * a - s, z]).reverse()
    plate(pl, B, line, holes.map(mir))
    const lh = (RIDGE - 0.28 - z0) / M + 0.005; fill(sl, F, [[c - lh, z0], [c + lh, z0], [c, z0 + lh * M]], -0.55) // closes the loft behind the open windows, right under the end of the roof slab
    quad(pl, F.at(0, z0, -T), F.at(0, z0, 0), F.at(0, zf, 0), F.at(0, zf, -T)); quad(pl, F.at(2 * a, z0, 0), F.at(2 * a, z0, -T), F.at(2 * a, zf, -T), F.at(2 * a, zf, 0))
    // the copings: along the rakes and the level shoulders, dark, with a drip on both sides
    const cope = (p: XY, q: XY) => { const l = Math.hypot(q[0] - p[0], q[1] - p[1]), u = [(q[0] - p[0]) / l, (q[1] - p[1]) / l]; beam(sl, F, p, q, 0.34, -T - 0.12, 0.2); void u }
    const e = 0.0
    cope([c - G - 0.1, zf - 0.2], [c - 0.02, top - 0.05 + e]); cope([c + 0.02, top - 0.05 + e], [c + G + 0.1, zf - 0.2])
    if (!south) cope([0.4, zf - 0.05], [c - G + 0.1, zf - 0.05]); cope([c + G - 0.1, zf - 0.05], [2 * a - 0.4, zf - 0.05]); if (south) cope([c - G - 1.5, zf - 0.05], [c - G + 0.1, zf - 0.05])
    if (hi) for (let i = 1; i < 17; i++) for (const k of [-1, 1]) { const t = i / 17, s = c + k * G * (1 - t), z = zf + (top - zf) * t; strip(st, F, s - 0.13 - (k > 0 ? 0.13 : -0.13), s + 0.13 - (k > 0 ? 0.13 : -0.13), z - 0.62, z + 0.25, 0.12) } // the stepped corbels under the coping
    // the cross on the point
    const x = west ? XW + 0.3 : XE - 0.3
    block(st, x - 0.2, x + 0.2, -0.28, 0.28, top - 0.3, top + 0.75)
    finialCross(cu, x, 0, top + 0.6, 1.95, 1.5, 0.3, 'y')
    if (hi) for (const [y, z] of [[0, top + 2.62], [0.78, top + 1.77], [-0.78, top + 1.77]]) bud(cu, x, y, z, 0.24, 0.42)
    return { F, B, c }
  }
  // the iron monograms of Christ on the west gable: a P over an X, fixed to the wall
  const W = gable(true); gable(false)
  if (hi) for (const [y, z, h] of [[0, 39.5, 1.25], [8.0, 23.9, 1.35], [-8.0, 23.9, 1.35]]) {
    const s = W.c - y, t = 0.13
    ribbon(sl, W.F, [[s, z - h], [s, z + h]], t, 0, 0.12)
    ribbon(sl, W.F, [[s, z + h - 0.05], [s + h * 0.42, z + h - 0.12], [s + h * 0.55, z + h * 0.66], [s + h * 0.4, z + h * 0.38], [s, z + h * 0.32]], t, 0, 0.121)
    ribbon(sl, W.F, [[s - h * 0.75, z - h * 0.75], [s + h * 0.75, z + h * 0.42]], t, 0, 0.09); ribbon(sl, W.F, [[s - h * 0.75, z + h * 0.42], [s + h * 0.75, z - h * 0.75]], t, 0, 0.09)
  }

  // ---- below the gables: the west wall of the nave in sandstone, and the corner piers with their pinnacles
  {
    const F = walls([[XW, YU], [XW, -YU]])[0]
    const win = [-1, 1].map((k) => tracery(wS, F, 0, { flat: !hi, c: YU + k * 9, w: 1.95, z0: 9.7, zs: 15.4, rise: 1.75, seg: S(4, 2), depth: 0.5, splay: S(0.42, 0.3), lights: 3, transoms: hi ? [11.6, 13.5] : [], bars: hi }))
    plate(st, F, whole(F, 0, 19.4), win)
    moulding(sl, [[XW, YU], [XW, -YU]], false, [[0, 19.15], [0.3, 19.3], [0.3, 19.42], [0.0, 19.75]])
    const E = walls([[XE, -YU], [XE, YU]])[0]
    plate(pl, E, whole(E, 0, 19.4), []) // seen only over the choir and the northern annex
    const pier = (x: number, y: number, kx: number, ky: number) => {
      const h = 0.88
      block(st, x - h, x + h, y - h, y + h, 0, 26.4)
      const f = walls([[x - h, y - h], [x + h, y - h], [x + h, y + h], [x - h, y + h]], true)
      const out = [f[ky > 0 ? 2 : 0], f[kx > 0 ? 1 : 3]]
      buttress({ wall: st, cap: sl }, out[0], h, 1.3, hi ? stages([[1.35, 5.5], [1.15, 11], [0.7, 17.6], [0.32, 23.2]], 24.6, 0.07) : [[1.2, 0], [1.2, 9.6], [0.55, 11], [0.55, 23.2], [0, 24.6]], { base: -0.1 })
      buttress({ wall: st, cap: sl }, out[1], h, 1.3, hi ? stages([[1.25, 5.5], [1.05, 11], [0.7, 17.6], [0.32, 23.2]], 24.6, 0.07) : [[1.15, 0], [1.15, 9.6], [0.45, 11], [0.45, 23.2], [0, 24.6]], { base: -0.1 })
      // gabled head of the pier, one gable to each side, and the pinnacle rising from it
      if (hi) moulding(st, sq(x, y, h), true, [[0, 26.1], [0.14, 26.25], [0.14, 26.36], [0, 26.36]])
      for (const g of f) { const t = [g.at(-0.08, 26.36, 0.08), g.at(2 * h + 0.08, 26.36, 0.08), g.at(h, 28.1, 0.08)]; tri(st, t[0], t[1], t[2]); tri(sl, t[1], [x, y, 28.1], t[2]); tri(sl, t[2], [x, y, 28.1], t[0]) }
      pinnacle(st, x, y, 26.4, 31.2, 39.9, 0.56, { simple: !hi, dark: cu, n: 5, turn: Math.PI / 4 })
      // the iron stay from the pinnacle down to the coping of the gable
      if (hi) { const F2 = walls([[x, y], [x, 0]])[0], G2 = ky > 0 ? F2 : walls([[x, y], [x, 0]])[0]; beam(sl, G2, [0.4, 31.6], [Math.abs(y) - 8.35, 29.1], 0.1, -0.05, 0.05) }
    }
    pier(XW + 0.7, 12.95, -1, 1); pier(XW + 0.7, -12.95, -1, -1); pier(XE - 0.7, 12.95, 1, 1)
  }

  // ---- low stair annexes on either side of the west porch, with a pink openwork parapet
  for (const k of [1, -1]) {
    const y0 = 5.2, y1 = 13.72, x0 = -33.45, pts: XY[] = k > 0 ? [[XW, y1], [x0, y1], [x0, y0]] : [[x0, -y0], [x0, -y1], [XW, -y1]], F = walls(pts), f = F[k > 0 ? 1 : 0], Y = (y: number) => (k > 0 ? y1 - y : y - y0)
    const w = [[11.6, 5.7], [10.55, 4.9], [9.5, 4]].map(([y, z]) => window({ wall: st, glass: gl }, f, 0, { flat: !hi, c: Y(y), w: 0.62, z0: z, zs: 6.95, rise: 0.55, seg: S(4, 2), depth: 0.35, splay: S(0.1, 0) }))
    const door = sink(st, f, rect(Y(8.2) - 0.42, Y(8.2) + 0.42, 0.55, 2.7), 0, 0.3, [], cu)
    plate(st, f, whole(f, 0, 8.2), hi ? [...w, door] : w); plain(st, F[k > 0 ? 0 : 1], 0, 8.2)
    moulding(st, pts, false, [[0, 7.85], [0.22, 8.05], [0.22, 8.25], [-0.35, 8.25]])
    block(sl, x0 + 0.2, XW, k > 0 ? y0 : -y1 + 0.2, k > 0 ? y1 - 0.2 : -y0, 8.05, 8.34)
    if (hi) { // the string that steps up with the stairs
      const z = [[12.3, 5.35], [11.05, 5.35], [11.05, 4.55], [10.0, 4.55], [10.0, 3.65], [8.6, 3.65]].map(([y, q]): XY => [Y(y), q]); ribbon(sl, f, k > 0 ? z : z.slice().reverse(), 0.16, 0, 0.14)
      parapet(pk, f, 0.15, f.w - 2.2 + (k > 0 ? 0 : 2.05), 8.3, 9.4, 0.06, 7, { t: 0.14 })
    } else strip(pk, f, k > 0 ? 0.1 : 2.6, k > 0 ? f.w - 2.6 : f.w - 0.1, 8.25, 9.35, 0.02), block(pk, x0 - 0.02, x0 + 0.25, k > 0 ? 7.8 : -13.6, k > 0 ? 13.6 : -7.8, 8.2, 9.35)
  }

  // ---- the west porch by Lipsius: tall gabled front, portal with its own gable, two stair turrets
  {
    const x0 = -37.1, H = 5.0, pts: XY[] = [[XW, H], [x0, H], [x0, -H], [XW, -H]], F = walls(pts), f = F[1], c = H, zg = 14.3
    plain(st, F[0], 0, 13.35); plain(st, F[2], 0, 13.35)
    const top = 23.9, foot = 15.1, half = (top - foot) / M
    const rose = roundel(c, 18.95, 1.15, S(16, 8)); reveal(st, f, rose, 0, rose, -0.4); plate(gl, f, rose, [], -0.4)
    if (hi) { const R = 0.98; for (let i = 0; i < 6; i++) { const a = (i * Math.PI) / 3; ribbon(pk, f, Array.from({ length: 4 }, (_, j): XY => { const t = j / 3; return [c + R * t * Math.cos(a + t * 1.1), 18.95 + R * t * Math.sin(a + t * 1.1)] }), 0.12, -0.41, -0.2) } ribbon(pk, f, Array.from({ length: 13 }, (_, i): XY => [c + R * Math.cos((i / 12) * 2 * Math.PI), 18.95 + R * Math.sin((i / 12) * 2 * Math.PI)]), 0.16, -0.41, -0.15) }
    const slits = hi ? [-1.2, 1.2].map((k) => sink(st, f, rect(c + k - 0.2, c + k + 0.2, 10.9, 12.5), 0, 0.3, [], cu)) : []
    plate(st, f, [[0, 0], [2 * H, 0], [2 * H, foot], [c + half, foot], [c, top], [c - half, foot], [0, foot]], [rose, ...slits])
    gableBack(st, f, c, half, foot, top, 0.5); quad(st, f.at(2 * H, 12.9, -0.5), f.at(0, 12.9, -0.5), f.at(0, foot, -0.5), f.at(2 * H, foot, -0.5))
    gableRoof(sl, x0 + 0.35, XW, -H - 0.15, H + 0.15, 23.2 - M * (H + 0.15), 23.2, 'x', 0.22)
    gableCoping(sl, f, c, half, foot, top + 0.1, 0.35, 0.16)
    if (hi) crockets(cu, f, c, half, foot, top + 0.1, 8, 0.21, -0.1, 0)
    { const q = f.at(c, 0, -0.1); block(st, q[0] - 0.22, q[0] + 0.22, -0.22, 0.22, top - 0.4, top + 1); fin(cu, q[0], 0, top + 0.8, 1.9, 1.1) }
    // the pink band of blind arches, and the parapet over the cornice
    if (hi) {
      const n = 11, a = 1.05, b = 2 * H - 1.05, w = (b - a) / n
      strip(pk, f, a, b, 12.95, 14.3, 0.08)
      for (let i = 0; i < n; i++) ribbon(st, f, [[a + i * w + 0.12, 13.0], [a + i * w + 0.12, 13.65], ...archLine(a + (i + 0.5) * w, w / 2 - 0.12, 13.65, 0.42, 2), [a + (i + 1) * w - 0.12, 13.65]], 0.09, 0.05, 0.16)
      for (let i = 0; i <= n; i++) if (i % 2) strip(st, f, a + i * w - 0.12, a + i * w + 0.12, 12.5, 12.95, 0.17)
      parapet(pk, f, 1.05, 2 * H - 1.05, 15.05, 16.2, 0.24, 9)
    } else { strip(pk, f, 1.05, 2 * H - 1.05, 13.0, 13.95, 0.1); beam(pk, f, [1.05, 15.05], [2 * H - 1.05, 15.05], 1.1, 0.02, 0.24) }
    moulding(st, [[x0, H], [x0, -H]], false, [[0, 14.35], [0.32, 14.65], [0.32, 15.05], [0, 15.05]])
    void zg
    // the two great buttresses of the front with their pinnacles
    for (const k of [-1, 1]) {
      const s = c + k * 4.75
      buttress({ wall: st, cap: sl }, f, s, 1.35, hi ? stages([[1.0, 5.7], [0.85, 8.7], [0.7, 13]], 14.6, 0.08) : [[0.9, 0], [0.9, 13], [0, 14.6]])
      const [x, y] = f.at(s, 0, -0.05); block(st, x - 0.6, x + 0.6, y - 0.68, y + 0.68, 12, 15.6)
      const g = walls(sq(x, y, 0.68), true); for (const q of g) { const t = [q.at(-0.06, 15.6, 0.06), q.at(1.42, 15.6, 0.06), q.at(0.68, 16.7, 0.06)]; tri(sl, t[0], t[1], t[2]); tri(sl, t[1], [x, y, 16.7], t[2]); tri(sl, t[2], [x, y, 16.7], t[0]) }
      for (const q of g) quad(sl, q.at(1.42, 15.6, 0.06), q.at(-0.06, 15.6, 0.06), q.at(0.1, 15.6, -0.1), q.at(1.26, 15.6, -0.1))
      pinnacle(st, x, y - k * 0, 15.6, 18.2, 22.6, 0.33, { simple: !hi, dark: cu, n: 4 })
    }
    // the stone block behind the gable
    block(st, XW - 1.1, XW + 0.1, -4.1, 4.1, 14, 22.9)
    moulding(sl, [[XW, 4.1], [XW - 1.1, 4.1], [XW - 1.1, -4.1], [XW, -4.1]], false, [[0, 22.85], [0.14, 22.95], [0.14, 23.1], [-1.05, 23.35]])

    // the portal
    const px = -38.55, Pw = 3.45, P = walls([[x0, Pw], [px, Pw], [px, -Pw], [x0, -Pw]]), p = P[1], d = Pw, at = 12.2, ft = 5.95, hg = (at - ft) / 2.05
    plain(st, P[0], 0, 8.5); plain(st, P[2], 0, 8.5)
    const arc0 = portal({ wall: st, trim: pk, door: cu, glass: gl }, p, 0, { flat: !hi, c: d, w: 4.6, z0: 0.85, zs: 4.75, rise: 3.1, orders: S(3, 1), step: S(0.25, 0.7), in: S(0.27, 0.8), door: [2.75, 3.3], leaves: S(2, 1), head: 'glass', seg: S(5, 3), tracery: hi })
    plate(st, p, [[0, 0], [2 * d, 0], [2 * d, 8.5], [0, 8.5]], [arc0])
    // the openwork gable: two porphyry rakes clear of the wall, crockets on them, tracery between
    openGable(pk, p, d, hg, ft, at + 0.05, 0.36, -0.2, 0.26)
    const web: Contour = [[d - 1.7, 8.0], [d + 1.7, 8.0], [d + 1.38, 8.66], [d - 1.38, 8.66]]
    fill(pk, p, web, 0.14); reveal(pk, p, web, -0.02, web, 0.14)
    if (hi) {
      const T = (l: XY[], w: number, e = 0) => ribbon(pk, p, l, w, -0.06 + e, 0.13 - e, true)
      T(Array.from({ length: 9 }, (_, i): XY => [d + 0.42 * Math.sin(i * Math.PI / 4), 9.6 - 0.42 * Math.cos(i * Math.PI / 4)]), 0.14)
      for (const q of [-1, 1]) { T([[d + q * 1.36, 8.6], [d + q * 0.7, 9.0], [d + q * 0.36, 9.44]], 0.13, 0.012); T([[d + q * 0.33, 9.8], [d + q * 0.2, 10.25], [d, 10.6]], 0.13, 0.012); T([[d, 9.2], [d + q * 0.5, 8.6]], 0.12, 0.024); T([[d + q * 0.4, 9.6], [d + q * 0.98, 9.6]], 0.12, 0.024) }
      T([[d, 10.5], [d, 11.6]], 0.13, 0.024)
      crockets(cu, p, d, hg - 0.2, ft + 0.4, at + 0.05, 7, 0.19, 0.06)
    }
    fin(cu, px - 0.03, 0, at - 0.1, 1.95, 1.05)
    block(sl, px + 0.2, x0, -Pw - 0.06, Pw + 0.06, 8.42, 8.62); block(sl, px - 0.06, px + 0.2, -2.9, 2.9, 8.42, 8.62)
    for (const k of [-1, 1]) {
      if (hi) { beam(pk, p, [d + k * 2.55 - 0.75, 8.62], [d + k * 2.55 + 0.75, 8.62], 0.14, -0.16, 0); beam(pk, p, [d + k * 2.55 - 0.75, 9.42], [d + k * 2.55 + 0.75, 9.42], 0.14, -0.16, 0.04); for (let i = 0; i < 5; i++) { const s = d + k * 2.55 - 0.62 + i * 0.31; beam(pk, p, [s + 0.05, 8.76], [s + 0.05, 9.42], 0.1, -0.13, -0.02) } }
      else beam(pk, p, [d + k * 2.55 - 0.75, 8.62], [d + k * 2.55 + 0.75, 8.62], 0.95, -0.36, 0)
      const q = p.at(d + k * 3.1, 0, 0.0); block(st, q[0] - 0.32, q[0] + 0.3, q[1] - 0.36, q[1] + 0.36, 0, 6.5)
      // a slate cap, then the free shaft of the pinnacle, set diagonally, past the balustrade
      const e = 0.27, u = q[0] - 0.02; block(sl, q[0] - 0.48, q[0] + 0.1, q[1] - 0.46, q[1] + 0.46, 6.45, 6.65)
      pinnacle(st, u, q[1], 6.65, 9.6, 11.6, e, { simple: !hi, dark: cu, n: 3, turn: Math.PI / 4 })
      if (hi) { // canopy over the empty niches of the jamb piers
        const m = p.at(d + k * 3.1, 0, 0.34); block(st, m[0] - 0.12, m[0] + 0.2, m[1] - 0.26, m[1] + 0.26, 5.1, 5.5); block(st, m[0] - 0.12, m[0] + 0.2, m[1] - 0.22, m[1] + 0.22, 2.5, 2.85); bud(st, m[0], m[1], 5.85, 0.2, 0.9) }
    }
    if (hi) for (const [r, z] of [[0.5, 0.62], [0.25, 0.68]]) block(st, px - r, px + 0.3, -2.3, 2.3, 0, z) // steps to the door
    // parapets beside the portal gable, on the ledge of the buttresses, are the ones above; the turrets:
    for (const k of [-1, 1]) {
      const pt = ngon(-34.7, k * 6.05, 1.45), T = walls(pt, true)
      T.forEach((t, i) => { const cd = Math.sin((i * Math.PI) / 4) * k < -0.5; if (cd) return
        plate(st, t, whole(t, 0, 11.9), hi ? [window({ wall: st, glass: gl }, t, 0, { flat: !hi, c: t.w / 2, w: 0.34, z0: 9.2, zs: 10.7, rise: 0.3, seg: 4, depth: 0.25 }), ...(i === 4 ? [sink(st, t, rect(t.w / 2 - 0.17, t.w / 2 + 0.17, 4.8, 6.3), 0, 0.25, [], cu)] : [])] : []) })
      if (hi) for (const z of [3.7, 7.4]) moulding(st, pt, true, [[0, z], [0.12, z + 0.1], [0.12, z + 0.2], [0, z + 0.32]])
      if (hi) moulding(st, pt, true, [[0, 11.55], [0.16, 11.75], [0.16, 11.95], [0, 11.95]])
      spire(sl, pt, 11.9, [-34.7, k * 6.05, 15], { over: 0.25 })
      if (hi) fin(cu, -34.7, k * 6.05, 14.9, 1.1, 0.5)
    }
  }

  // ---- half-octagonal stairs at the west end of both aisles
  for (const k of [1, -1]) {
    const cx = -27.95, r = 2.35, cy = k * (YL - 0.35), pt = ngon(cx, cy, r), T = walls(pt, true)
    T.forEach((t, i) => { if (Math.sin((i * Math.PI) / 4) * k < -0.1) return
      plate(st, t, whole(t, 0, 4.7), Math.sin((i * Math.PI) / 4) * k > 0.5 ? [window({ wall: st, glass: gl }, t, 0, { flat: !hi, c: t.w / 2, w: 0.75, z0: 1.7, zs: 3.4, rise: 0.65, seg: S(6, 2), depth: 0.3, splay: S(0.1, 0) })] : []) })
    if (hi) moulding(st, pt, true, [[0, 4.35], [0.2, 4.55], [0.2, 4.8], [0, 4.8]])
    spire(sl, pt, 4.75, [cx, k * (YU + 0.05), 9.2], { over: 0.3 })
  }

  // ---- the two porches in the middle of the aisles: apostles on the north, plain gable with a star window on the south
  for (const k of [1, -1]) {
    const cx = -12.3, w = 3.05, y1 = 17.0, g0 = k > 0 ? 0.65 : 0.6, g = k > 0 ? 1.0 : 0.6, f0 = k > 0 ? 0.6 : 0
    const pts: XY[] = k > 0 ? [[cx + w, YU], [cx + w, y1], [cx - w, y1], [cx - w, YU]] : [[cx - w, -YU], [cx - w, -y1], [cx + w, -y1], [cx + w, -YU]], F = walls(pts), f = F[1], c = w
    const z1 = 5.55 + f0 * 0.5, at = 9.1 + f0 * 0.4, gh = (at - z1) / 1.85, ft = z1 - 0.9, hg = (at - ft) / 1.85
    const o = portal({ wall: st, trim: st, door: cu, glass: gl }, f, 0, { flat: !hi, c, w: 3.3, z0: g + 0.3, zs: g0 + 2.95, rise: 2.0, orders: S(3, 1), step: S(0.27, 0.6), in: S(0.24, 0.7), door: [1.65, 2.75 - g + g0], leaves: S(2, 1), head: k > 0 || !hi ? 'glass' : 'star', seg: S(4, 2), tracery: hi && k > 0 })
    const ros = hi ? [roundel(c, z1 + 1.35, 0.55, 12, k > 0 ? 3 : 4)] : []
    for (const r of ros) { reveal(k > 0 ? pk : st, f, r, 0, r, -0.16); plate(k > 0 ? pk : st, f, r, [], -0.16) }
    plate(st, f, [[0, 0], [2 * w, 0], [2 * w, z1], [c + gh, z1], [c, at], [c - gh, z1], [0, z1]], [o, ...ros])
    plain(st, F[0], 0, z1); plain(st, F[2], 0, z1)
    gableBack(st, f, c, gh, z1, at, 0.4)
    gableRoof(sl, cx - gh, cx + gh, k > 0 ? YU : -y1 + 0.25, k > 0 ? y1 - 0.25 : -YU, z1 - 0.12, at - 0.55, 'y', 0.15)
    gableCoping(sl, f, c, hg, ft, at + 0.05, 0.2, 0.2)
    if (hi) crockets(cu, f, c, hg - 0.15, ft + 0.3, at + 0.05, 5, 0.17, 0.1)
    { const q = f.at(c, 0, 0); fin(cu, q[0], q[1], at - 0.1, 1.7, 0.95) }
    const e = 0.16; block(sl, cx - w - e, cx + w + e, k > 0 ? YU : -y1 - e, k > 0 ? y1 + e : -YU, z1 - 0.02, z1 + 0.16)
    for (const s of [-1, 1]) {
      const m = f.at(c + s * 2.72, 0, 0.12); block(st, m[0] - 0.42, m[0] + 0.42, m[1] - 0.42, m[1] + 0.42, 0, z1 + 0.35); pinnacle(st, m[0], m[1], z1 + 0.35, z1 + 1.9, z1 + 5.2, 0.27, { simple: !hi, dark: cu, n: 3 })
      const [a, b] = [c + s * 2.28, c + s * 1.35].sort((x, y) => x - y)
      if (hi) parapet(k > 0 ? pk : st, f, a, b, z1 + 0.16, z1 + 1.1, -0.05, 3, { kind: 'i' }); else beam(k > 0 ? pk : st, f, [a, z1 + 0.16], [b, z1 + 0.16], 0.95, -0.3, -0.05)
      if (hi) { // parapets along the sides
        const h = F[s < 0 ? 0 : 2]; parapet(k > 0 ? pk : st, h, 0.9, h.w - 0.9, z1 + 0.16, z1 + 1.1, 0, 3, { kind: 'i' })
        if (k > 0) for (const t of [-0.52, 0.45]) { // the four apostles on their corbels, under canopies
          const q = f.at(c + s * 2.72 + t * 0.9, 0, 0.72), [x, y] = q; block(st, x - 0.27, x + 0.27, y - 0.35, y + 0.27, 1.9, 2.25)
          const R = (r: number, z: number, o2 = 0): V3[] => ngon(x, y + o2, r, 6).map(([u, v]): V3 => [u, v, z])
          st.loft([R(0.23, 2.25), R(0.21, 2.75), R(0.25, 3.35), R(0.23, 3.6), R(0.09, 3.68)]); st.cap(R(0.23, 2.25), false); st.cap(R(0.09, 3.68), true); bud(st, x, y + 0.02, 3.8, 0.15, 0.38); beam(st, walls([[x + 0.22, y], [x - 0.22, y]])[0], [0.05, 3.2], [0.36, 3.02], 0.12, 0.12, 0.3)
          pinnacle(st, x, y - 0.05, 4.15, 4.6, 5.75, 0.22, { simple: true }); block(st, x - 0.2, x + 0.2, y - 0.4, y + 0.1, 4.1, 4.4)
        }
      }
    }
    const y2 = (q: number) => k * (y1 + q); for (const [r, z] of hi ? [[0.62, g - 0.05], [0.3, g + 0.12]] : [[0.5, g + 0.1]]) block(st, cx - 1.75 - r, cx + 1.75 + r, Math.min(y2(-0.05), y2(r)), Math.max(y2(-0.05), y2(r)), 0, z)
  }

  // ---- the tower: square sandstone base, plastered square storey, two octagonal storeys, gallery, drum, dome and lantern
  const deg = Math.PI / 180
  {
    const hb = 5.3, base = sq(TX, TY, hb), B = walls(base, true) // 0 south, 1 east, 2 north, 3 west
    const p = portal({ wall: st, trim: st, door: cu, glass: gl }, B[0], 0, { flat: !hi, c: hb + 0.35, w: 3.2, z0: 1.1, zs: 4.3, rise: 2.35, orders: S(3, 1), step: S(0.27, 0.6), in: S(0.25, 0.7), door: [1.75, 3.0], leaves: S(2, 1), head: 'glass', seg: S(4, 2), tracery: hi })
    const extra: Contour[] = hi ? [sink(st, B[0], rect(2.55, 3.55, 1.1, 3.2), 0, 0.3, [], cu), sink(st, B[0], rect(2.9, 3.2, 7.6, 9), 0, 0.3, [], cu), ...[-0.55, 0.55].map((q) => sink(st, B[0], rect(hb + 0.35 + q - 0.32, hb + 0.35 + q + 0.32, 13.6, 15.6), 0, 0.3, [], cu))] : []
    const field = hi ? [rect(hb + 0.35 - 2.35, hb + 0.35 + 2.35, 7.5, 12.6)] : []
    plate(st, B[0], whole(B[0], 0, 19), [p, ...extra, ...field])
    if (hi) { // the sunk field over the portal with hanging tracery, pink at the head
      const [r] = field, a = r[0][0], b = r[1][0], n = 7, w = (b - a) / n; reveal(st, B[0], r, 0, r, -0.22); fill(st, B[0], rect(a, b, 7.5, 11.7), -0.22); strip2(pk, B[0], a, b, 11.7, 12.6, -0.22)
      for (let i = 0; i < n; i++) ribbon(pk, B[0], archLine(a + (i + 0.5) * w, w / 2, 11.85, 0.5, 3), 0.1, -0.23, -0.08)
      for (let i = 1; i < n; i++) ribbon(st, B[0], [[a + i * w, 11.9], [a + i * w, [0, 10.2, 9.4, 10.7, 10.7, 9.4, 10.2][i]]], 0.12, -0.23, -0.06)
    }
    for (const i of [1, 2]) plate(st, B[i], whole(B[i], 0, 19), [])
    plate(st, B[3], whole(B[3], 0, 19), [])
    const q0 = B[0].at(hb + 0.35, 0, 0.05)
    if (hi) { gableCoping(sl, B[0], hb + 0.35, 2.15, 5.0, 8.0, 0.2, 0.2); crockets(cu, B[0], hb + 0.35, 2.05, 5.0, 8.0, 5, 0.17, 0.1); fin(cu, q0[0], q0[1] - 0.05, 7.9, 1.6, 0.85) }
    if (hi) moulding(st, base, true, [[0.3, 0], [0.3, 1.0], [0.14, 1.3], [0.14, 4.6], [0, 4.9]], false, (i) => i > 0)
    if (hi) for (const [a, b] of [[0, 2.35], [hb + 0.35 + 1.9, 2 * hb]]) { const F = B[0]; for (const [z0, z1, d0, d1] of [[0, 1, 0.3, 0.3], [1, 1.3, 0.3, 0.14], [1.3, 4.6, 0.14, 0.14], [4.6, 4.9, 0.14, 0]]) { const x0 = a ? a : F.l(d0), x1 = a ? a : F.l(d1), y0 = a ? F.r(d0) : b, y1 = a ? F.r(d1) : b; quad(st, F.at(x0, z0, d0), F.at(y0, z0, d0), F.at(y1, z1, d1), F.at(x1, z1, d1)); const e = a ? a : b; if (a) quad(st, F.at(e, z0, 0), F.at(e, z0, d0), F.at(e, z1, d1), F.at(e, z1, 0)); else quad(st, F.at(e, z0, d0), F.at(e, z0, 0), F.at(e, z1, 0), F.at(e, z1, d1)) } }
    if (hi) moulding(st, base, true, [[0, 12.75], [0.14, 12.85], [0.14, 13], [0, 13.15]])
    // weathering up to the plastered storey
    const h2 = 4.62, up = sq(TX, TY, h2), U = walls(up, true)
    { const lo = sq(TX, TY, hb + 0.14), a = lo.map(([x, y]): V3 => [x, y, 19.02]), b = up.map(([x, y]): V3 => [x, y, 19.7]), u = base.map(([x, y]): V3 => [x, y, 18.88]); for (let i = 0; i < 4; i++) { const j = (i + 1) % 4; quad(sl, a[i], a[j], b[j], b[i]); quad(sl, u[i], u[j], a[j], a[i]) } }
    U.forEach((f, i) => {
      if (i === 3) { plate(pl, f, whole(f, 19, 28.6)); strip(pk, f, f.l(0.08), f.r(0.08), 27.55, 28.6, 0.08); return }
      const c = h2 + (i === 0 ? 0.35 : 0), inn = pointed(c, 1.35, 20.7, 23.9, 1.2, S(5, 1)), o = pointed(c, 2.1, 20.35, 23.9, 1.8, S(5, 1))
      if (hi) plate(pl, f, whole(f, 19, 28.6), [framed({ frame: st, glass: cu }, f, 0, inn, o, 0.4, 0.08)]); else { plate(pl, f, whole(f, 19, 28.6)); panel({ frame: st, glass: cu }, f, 0, [inn], o) }
      if (hi) for (let j = 0; j < 6; j++) quad(sl, f.at(c - 0.62, 21 + j * 0.5, -0.12), f.at(c + 0.62, 21 + j * 0.5, -0.12), f.at(c + 0.62, 21.3 + j * 0.5, -0.38), f.at(c - 0.62, 21.3 + j * 0.5, -0.38)) // louvres
      // the pink arch frieze under the cornice
      if (!hi) { strip(pk, f, f.l(0.08), f.r(0.08), 27.55, 28.6, 0.08); return }
      const low: Contour = [[f.l(0.08), 27.55]], n = 9, w = (f.w - 0.7) / n
      for (let j = 0; j < n; j++) low.push(...arch(0.35 + (j + 0.5) * w, w - 0.16, 27.55, 27.95, 4).slice(1).map(([s, z]): XY => [0.7 + (2 * j + 1) * w - s, z]), [0.35 + (j + 0.5) * w + w / 2 - 0.08, 27.55])
      const line = low.filter((v, j) => !j || Math.hypot(v[0] - low[j - 1][0], v[1] - low[j - 1][1]) > 1e-6); line.push([f.r(0.08), 27.55])
      plate(pk, f, [...line, [f.r(0.08), 28.6], [f.l(0.08), 28.6]], [], 0.08)
      for (let j = 0; j < line.length - 1; j++) quad(pk, f.at(...line[j], 0), f.at(...line[j + 1], 0), f.at(...line[j + 1], 0.08), f.at(...line[j], 0.08))
    })
    if (hi) { quoins(st, U[0], U[1], 19.7, 27.55, 0.7, 0.95, 0.5); quoins(st, U[1], U[2], 19.7, 27.55, 0.7, 0.95, 0.5); quoins(st, U[3], U[0], 19.7, 27.55, 0.7, 0.95, 0.5) }
    else for (const [a, b] of [[0, 1], [1, 2], [3, 0]]) { const l = U[a], r = U[b]; strip(st, l, l.w - 0.6, l.r(0.08), 19.7, 27.55, 0.08); strip(st, r, r.l(0.08), 0.6, 19.7, 27.55, 0.08) }
    moulding(sl, up, true, [[0, 28.5], [0.5, 28.95], [0.5, 29.2], [0.3, 29.35]])
    // the roof over the corners, from the square to the octagon
    const a8 = 4.42, oct = ngon(TX, TY, a8), O = walls(oct, true)
    { const c = sq(TX, TY, h2 + 0.45).map(([x, y]): V3 => [x, y, 29.25]), q = oct.map(([x, y]): V3 => [x, y, 30.9]), m = (i: number, t: number): V3 => { const a = c[i], b = c[(i + 1) % 4]; return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, 29.25] }
      // side 0 of the octagon faces east (corner 0 and 1); the square's sides: 0 south, 1 east, 2 north, 3 west
      const low = oct.map(([x, y]): V3 => [x, y, 29.6]), t0 = 0.29
      for (const [sd, i] of [[1, 0], [2, 2], [3, 4], [0, 6]]) quad(sl, m(sd, t0), m(sd, 1 - t0), low[(i + 1) % 8], low[i])
      for (const [cr, i, s0, s1] of [[2, 1, 1, 2], [3, 3, 2, 3], [0, 5, 3, 0], [1, 7, 0, 1]]) { const A = m(s0, 1 - t0), Bq = m(s1, t0), C = c[cr], t: V3 = [(q[i][0] + q[(i + 1) % 8][0]) / 2, (q[i][1] + q[(i + 1) % 8][1]) / 2, 31.2]; tri(sl, A, C, t); tri(sl, C, Bq, t); tri(sl, A, t, low[i]); tri(sl, Bq, low[(i + 1) % 8], t) } }
    // storeys of the octagon: even sides look along the axes and have the windows
    O.forEach((f, i) => {
      const even = i % 2 === 0, c = f.w / 2, H: Contour[] = [], q = hi ? 5 : 1
      if (even && i !== 4 && !hi) { panel({ frame: pk, glass: cu }, f, 0, [pointed(c, 1.15, 31.9, 34.1, 0.95, q)], pointed(c, 1.8, 31.55, 34.1, 1.46, q)); panel({ frame: pk, glass: cu }, f, 0, [rect(c - 0.45, c + 0.45, 38.95, 40.75)], rect(c - 0.75, c + 0.75, 38.65, 41.15)) } else if (even && i !== 4) {
        H.push(framed({ frame: pk, glass: cu }, f, 0, pointed(c, 1.15, 31.9, 34.1, 0.95, q), pointed(c, 1.75, 31.6, 34.1, 1.42, q), 0.4))
        H.push(framed({ frame: pk, glass: cu }, f, 0, rect(c - 0.45, c + 0.45, 38.95, 40.75), rect(c - 0.75, c + 0.75, 38.65, 41.15), 0.35))
        if (hi) H.push(framed({ frame: pk, glass: cu }, f, 0, roundel(c, 43.1, 0.36, 10), roundel(c, 43.1, 0.6, 10), 0.3))
      }
      plate(pl, f, whole(f, 29, 45.7), H)
      // porphyry on the corners, and the string between the storeys
      const e = S(0.24, 0.3)
      for (const [z0, z1] of hi ? [[29.7, 37.25], [37.65, 45.35]] : [[29.7, 45.35]]) { // the two at a corner meet on the mitre, so only the inner side shows
        quad(pk, f.at(f.l(0.08), z0, 0.08), f.at(e, z0, 0.08), f.at(e, z1, 0.08), f.at(f.l(0.08), z1, 0.08)); quad(pk, f.at(e, z0, 0.08), f.at(e, z0, 0), f.at(e, z1, 0), f.at(e, z1, 0.08))
        quad(pk, f.at(f.w - e, z0, 0.08), f.at(f.r(0.08), z0, 0.08), f.at(f.r(0.08), z1, 0.08), f.at(f.w - e, z1, 0.08)); quad(pk, f.at(f.w - e, z0, 0), f.at(f.w - e, z0, 0.08), f.at(f.w - e, z1, 0.08), f.at(f.w - e, z1, 0))
      }
      // two round arches at the top of every side, their lesene long on the diagonals
      if (hi) {
        for (const k of [-1, 1]) ribbon(pk, f, Array.from({ length: 6 }, (_, j): XY => { const r = (c - e) / 2, a = Math.PI - (j * Math.PI) / 5; return [c + k * r + (r - 0.02) * Math.cos(a), 44.2 + (r - 0.02) * Math.sin(a) * 1.05] }), 0.2, 0, 0.09)
        strip(pk, f, c - 0.1, c + 0.1, even ? 43.9 : 37.65, 44.2, 0.08)
      } else if (!even && hi) strip(pk, f, c - 0.12, c + 0.12, 37.65, 45, 0.08)
      if (!hi) quad(pk, f.at(e, 44.7, 0.08), f.at(f.w - e, 44.7, 0.08), f.at(f.w - e, 45.35, 0.08), f.at(e, 45.35, 0.08)), quad(pk, f.at(e, 44.7, 0), f.at(f.w - e, 44.7, 0), f.at(f.w - e, 44.7, 0.08), f.at(e, 44.7, 0.08))
    })
    moulding(sl, oct, true, hi ? [[0, 37.2], [0.22, 37.35], [0.22, 37.5], [0, 37.7]] : [[0, 37.15], [0.24, 37.4], [0, 37.7]])
    // gallery: dark coving, deck and railing
    moulding(cu, oct, true, hi ? [[0, 45.3], [0.25, 45.6], [0.4, 46.15], [0.78, 46.45], [0.78, 46.85], [-0.5, 46.85]] : [[0, 45.3], [0.78, 46.4], [0.78, 46.85], [-0.5, 46.85]])
    const G = walls(ngon(TX, TY, a8 + 0.65), true)
    G.forEach((f) => {
if (!hi) { const [a, b] = [f.l(0), f.r(0)], q = 0.14, i0 = f.l(-q), i1 = f.r(-q); const Z = 47.7; quad(pl, f.at(a, 46.8, 0), f.at(b, 46.8, 0), f.at(b, Z, 0), f.at(a, Z, 0)); quad(pl, f.at(i1, 46.8, -q), f.at(i0, 46.8, -q), f.at(i0, Z, -q), f.at(i1, Z, -q)); quad(pl, f.at(a, Z, 0), f.at(b, Z, 0), f.at(i1, Z, -q), f.at(i0, Z, -q)); return }
      beam(pl, f, [f.l(0), 47.92], [f.r(0), 47.92], 0.09, -0.09, 0); beam(pl, f, [f.l(0), 47.05], [f.r(0), 47.05], 0.07, -0.08, -0.01)
      for (let j = 0; j < 6; j++) { const s = (j + 0.04) * (f.w / 6) + 0.06; beam(pl, f, [s, 46.8], [s, 47.95], j ? 0.05 : 0.11, -0.08, -0.02) }
      const v = f.at(0, 0, -0.03); bud(cu, v[0], v[1], 48.25, 0.13, 0.32)
    })
    // drum with porphyry cornice, pediments on the axes, and a low attic
    const dr = ngon(TX, TY, 4.05), D = walls(dr, true)
    D.forEach((f, i) => { const c = f.w / 2, r0 = rect(c - 0.42, c + 0.42, i % 2 ? 47.3 : 47.0, 48.75), r1 = rect(c - 0.68, c + 0.68, i % 2 ? 47.05 : 46.75, 49.0); if (hi) plate(pl, f, whole(f, 46.4, 49.4), [framed({ frame: pk, glass: gl }, f, 0, r0, r1, 0.3)]); else { plain(pl, f, 46.4, 49.4); if (i % 2 === 0) pane(gl, f, r0) } })
    moulding(pk, dr, true, hi ? [[0, 49.25], [0.18, 49.4], [0.18, 49.62], [0.42, 49.85], [0.42, 50.1], [-0.4, 50.25]] : [[0, 49.25], [0.42, 49.8], [0.42, 50.1], [-0.4, 50.25]])
    const at8 = ngon(TX, TY, 3.8), A = walls(at8, true)
    A.forEach((f, i) => { const c = f.w / 2
      if (i % 2 && hi) { const win = framed({ frame: pk, glass: gl }, f, 0, rect(c - 0.4, c + 0.4, 50.75, 51.45), rect(c - 0.62, c + 0.62, 50.5, 51.7), 0.25); plate(pl, f, whole(f, 50, 52.3), [win]); return }
      plain(pl, f, 50, 52.3); if (i % 2) return
      const g = D[i], w = g.w / 2 + 0.1, z = 50.1, h = 1.35, q = 0.42 // a pediment over the cornice
      const tr = (d: number, k: number): V3[] => [g.at(g.w / 2 - w * k, z, d), g.at(g.w / 2 + w * k, z, d), g.at(g.w / 2, z + h * k, d)], a = tr(q, 1), b = tr(-0.4, 1)
      const i1 = tr(q, 0.72).map((v): V3 => [v[0], v[1], v[2] + 0.16]), i2 = tr(q - 0.16, 0.72).map((v): V3 => [v[0], v[1], v[2] + 0.16])
      if (hi) { for (const [m, n] of [[0, 1], [1, 2], [2, 0]]) { quad(pk, a[m], a[n], i1[n], i1[m]); quad(pk, i1[m], i1[n], i2[n], i2[m]) } tri(pl, i2[0], i2[1], i2[2]) } else tri(pk, a[0], a[1], a[2])
      quad(cu, a[1], b[1], b[2], a[2]); quad(cu, a[2], b[2], b[0], a[0])
    })
    // the dome, eight-sided and swelling, then the open lantern
    const R = (r: number, z: number): V3[] => ngon(TX, TY, r).map(([x, y]): V3 => [x, y, z])
    const prof: [number, number][] = hi ? [[3.8, 52.05], [4.06, 52.2], [4.06, 52.4], [4.0, 53.1], [3.82, 53.9], [3.48, 54.75], [2.98, 55.55], [2.35, 56.2], [1.75, 56.7], [1.62, 56.95]] : [[3.8, 52.05], [4.06, 52.3], [3.72, 54.3], [2.4, 56.2], [1.62, 56.95]]
    cu.loft(prof.map(([r, z]) => R(r, z)))
    if (hi) for (let i = 0; i < 8; i++) for (let k = 0; k < prof.length - 4; k++) { // the raised hips
      const [r0, z0] = prof[k + 2], [r1, z1] = prof[k + 3], v0 = R(r0, z0)[i], v1 = R(r1, z1)[i], g = (i - 0.5) * 45 * deg, t: XY = [-Math.sin(g) * 0.09, Math.cos(g) * 0.09], o: XY = [Math.cos(g) * 0.1, Math.sin(g) * 0.1]
      const P = (v: V3, s: number, u: number): V3 => [v[0] + t[0] * s + o[0] * u, v[1] + t[1] * s + o[1] * u, v[2] + 0.05 * u]
      quad(cu, P(v0, 0, 1), P(v0, 1.2, -1), P(v1, 1.2, -1), P(v1, 0, 1)); quad(cu, P(v0, -1.2, -1), P(v0, 0, 1), P(v1, 0, 1), P(v1, -1.2, -1))
    }
    cu.loft(hi ? [R(1.62, 56.95), R(1.55, 57.9), R(1.72, 58.0), R(1.72, 58.15), R(0.02, 58.2)] : [R(1.62, 56.95), R(1.7, 58.1), R(0.02, 58.2)])
    if (!hi) cu.loft([R(1.3, 58), R(1.3, 61)]); else for (let i = 0; i < 8; i++) { const g = (i - 0.5) * 45 * deg, r = 1.55, x = TX + r * Math.cos(g), y = TY + r * Math.sin(g), q = (h: number, z: number): V3[] => sq(0, 0, h).map(([u, v]): V3 => [x + u * Math.cos(g) - v * Math.sin(g), y + u * Math.sin(g) + v * Math.cos(g), z]); cu.loft([q(0.2, 58), q(0.2, 61)]) }
    if (hi) { walls(ngon(TX, TY, 1.42), true).forEach((f) => { beam(cu, f, [0, 58.75], [f.w, 58.75], 0.08, -0.06, 0.02); const a = arch(f.w / 2, f.w - 0.34, 59.6, 60.35, 6); plate(cu, f, [[0, 60.35], ...a.slice(2).reverse(), [f.w, 60.35], [f.w, 61], [0, 61]] as Contour, [], 0.02); const g = walls([f.at(f.w, 0, -0.1).slice(0, 2), f.at(0, 0, -0.1).slice(0, 2)] as XY[])[0]; plate(cu, g, [[0, 60.35], ...a.slice(2).reverse(), [f.w, 60.35], [f.w, 61], [0, 61]].map(([x, y]) => [x * g.w / f.w, y]) as Contour, [], 0) }); cu.loft([ngon(TX, TY, 0.45).map(([x, y]): V3 => [x, y, 59.35]), ngon(TX, TY, 0.3).map(([x, y]): V3 => [x, y, 59.9]), ngon(TX, TY, 0.1).map(([x, y]): V3 => [x, y, 60.1]), ngon(TX, TY, 0.06).map(([x, y]): V3 => [x, y, 61.05])]); cu.cap(ngon(TX, TY, 0.45).map(([x, y]): V3 => [x, y, 59.35]), false) }
    cu.cap(R(2.05, 61.1), false)
    cu.loft(hi ? [R(1.5, 60.9), R(1.75, 61), R(2.05, 61.1), R(2.05, 61.3), R(1.55, 61.65), R(1.35, 62.0), R(1.42, 62.1), R(0.85, 62.6), R(0.4, 63.1), R(0.2, 63.9), R(0.1, 64.7)] : [R(2.05, 61.1), R(2.05, 61.3), R(0.75, 62.65), R(0.12, 64.7)])
    if (hi) ball(cu, TX, TY, 64.4, 65.05, 0.42, 10); else bud(cu, TX, TY, 65.05, 0.5, 1.0)
    const rod = (r: number, z: number): V3[] => sq(TX, TY, r).map(([x, y]): V3 => [x, y, z]); cu.loft([rod(0.07, 65.3), rod(0.05, 67.9)]); bud(cu, TX, TY, 67.95, 0.2, 0.5)
    if (hi) { const v = walls([[TX - 0.9, TY], [TX + 0.9, TY]])[0]; ribbon(cu, v, [[0.95, 66.9], [1.35, 67.15], [1.7, 66.95]], 0.2, -0.03, 0.03, true); bud(cu, TX - 0.55, TY, 67.0, 0.16, 0.4); beam(cu, v, [0.35, 66.97], [0.95, 66.97], 0.06, -0.03, 0.03) }
    // the bell beam that stands out of the upper storey on the south-west
    if (hi) { const f = O[6], [x, y] = f.at(f.w / 2 + 0.95, 0, 0); block(sl, x - 0.12, x + 0.12, y - 2.3, y + 0.1, 41.35, 41.6) }
  }
  function strip2(p: Part, f: Facet, a: number, b: number, z0: number, z1: number, d: number) { fill(p, f, rect(a, b, z0, z1), d) }

  // ---- the northern annex between gable and choir: hipped cross roof, stair turret with a spire, open passage
  {
    const x0 = XE, x1 = 20.45, y1 = 13.0, F = walls([[x1, 5], [x1, y1], [x0, y1]]), zE = 14.15
    const s = x1 - 15.2, w = tracery(wS, F[1], 0, { flat: !hi, c: s, w: 1.7, z0: 7.4, zs: 10.6, rise: 1.35, seg: S(5, 2), depth: 0.45, splay: 0.3, lights: 2, foil: hi, bars: hi })
    plain(st, F[0], 0, zE); plate(st, F[1], whole(F[1], 0, zE), [w])
    moulding(st, [[x1, 5], [x1, y1], [x0, y1]], false, [[0, 13.6], [0.25, 13.9], [0.25, 14.15], [0, 14.15]])
    hipRoof(sl, x0 - 0.05, x1 + 0.45, -4, y1 + 0.45, 14.3, 22.0, 'y', 3, 3.6, 0.2)
    { const x = (x0 + x1 + 0.4) / 2; if (hi) { fin(cu, x, y1 + 0.45 - 3.6, 21.9, 1.4, 0.4); lucarne({ wall: sl, roof: sl, glass: pk }, x, 11.95, 15.9, 'n', 0.8, 0.95, 1.2, 1.5, !hi) } }
    // the plastered block left of an older roof, against the gable
    block(pl, XE - 0.1, XE + 0.75, -3.2, 4.7, 14, 22.7); quad(sl, [XE + 0.9, -3.35, 22.65], [XE + 0.9, 4.85, 22.65], [XE, 4.85, 23.5], [XE, -3.35, 23.5]); quad(sl, [XE, -3.35, 22.6], [XE, 4.85, 22.6], [XE + 0.9, 4.85, 22.65], [XE + 0.9, -3.35, 22.65]); for (const y of [-3.35, 4.85]) { const a: V3 = [XE, y, 22.6], b: V3 = [XE + 0.9, y, 22.65], c: V3 = [XE, y, 23.5]; if (y < 0) tri(sl, a, b, c); else tri(sl, b, a, c) }
    // the passage: an open arch with a pink parapet over it
    const py = 14.1, a0 = 13.2, a1 = 17.0, P = walls([[a1, py], [a0, py]])[0], c = P.w / 2 - 0.1, z = 5.9
    const o = pointed(c, 2.3, 0.02, 3.6, 1.55, S(6, 4)); reveal(st, P, o, 0, o, -0.9, false)
    plate(st, P, rect(0, P.w, 0, z), [o]); if (hi) { const r = pointed(c, 2.9, 0.012, 3.6, 2.05, 6); void r; ribbon(st, P, archLine(c, 1.42, 3.6, 1.95, 6), 0.2, 0, 0.1) }
    const back = walls([[a1, y1 + 0.02], [a0, y1 + 0.02]])[0]; const dr = sink(st, back, rect(c - 0.85, c + 0.85, 1.35, 3.8), 0, 0.25, [], cu); plate(st, back, rect(0, P.w, 0, z), [dr])
    block(sl, a0, a1, y1, py + 0.12, z - 0.05, z + 0.12)
    if (hi) parapet(pk, P, 0.25, P.w - 0.15, z + 0.12, z + 1.3, 0, 3); else beam(pk, P, [0.25, z + 0.1], [P.w - 0.15, z + 0.1], 1.15, -0.2, 0)
    // the stair turret
    const cx = 18.65, cy = 13.85, h = 1.82; block(st, cx - h, cx + h, cy - h, cy + h, 0, 4.9)
    const oc = ngon(cx, cy, 1.68), T = walls(oc, true)
    { const lo = sq(cx, cy, h + 0.1).map(([x, y]): V3 => [x, y, 4.9]), q = oc.map(([x, y]): V3 => [x, y, 5.75]), mid = (i: number, t: number): V3 => { const a = lo[i], b = lo[(i + 1) % 4]; return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, 4.9] }
      for (const [sd, i] of [[1, 0], [2, 2], [3, 4], [0, 6]]) quad(sl, mid(sd, 0.29), mid(sd, 0.71), q[(i + 1) % 8], q[i])
      for (const [cr, i, s0, s1] of [[2, 1, 1, 2], [3, 3, 2, 3], [0, 5, 3, 0], [1, 7, 0, 1]]) { tri(sl, mid(s0, 0.71), lo[cr], q[i]); tri(sl, lo[cr], q[(i + 1) % 8], q[i]); tri(sl, lo[cr], mid(s1, 0.29), q[(i + 1) % 8]) }
      quad(st, lo[3], lo[2], lo[1], lo[0]) }
    T.forEach((f, i) => { const north = hi ? i < 5 || i === 7 : i === 1 || i === 2 || i === 3
      plate(st, f, whole(f, 4.8, 13.7), north ? [window({ wall: st, glass: gl }, f, 0, { flat: !hi, c: f.w / 2, w: 0.42, z0: 11.0, zs: 12.5, rise: 0.36, seg: S(4, 2), depth: 0.3, splay: S(0.08, 0) }), ...(hi && i === 2 ? [sink(st, f, rect(f.w / 2 - 0.2, f.w / 2 + 0.2, 7.6, 8.9), 0, 0.25, [], cu)] : [])] : []) })
    if (hi) moulding(st, oc, true, [[0, 10.2], [0.1, 10.3], [0.1, 10.42], [0, 10.55]])
    moulding(st, oc, true, [[0, 13.3], [0.18, 13.5], [0.18, 13.75], [0, 13.75]])
    spire(sl, oc, 13.72, [cx, cy, 23.7], { over: 0.16 })
    if (hi) ball(cu, cx, cy, 23.4, 24.5, 0.22, 6); else bud(cu, cx, cy, 24.1, 0.25, 1.4); if (hi) { cu.loft([sq(cx, cy, 0.04).map(([x, y]): V3 => [x, y, 24.6]), sq(cx, cy, 0.03).map(([x, y]): V3 => [x, y, 27.1])]); const v = walls([[cx - 0.5, cy], [cx + 0.7, cy]])[0]; strip2(cu, v, 0.5, 1.15, 26.3, 26.75, 0.03); const b = walls([[cx + 0.7, cy], [cx - 0.5, cy]])[0]; strip2(cu, b, 0.05, 0.7, 26.3, 26.75, 0.03) }
  }

  // ---- the northern sacristy: plaster with sandstone quoins and frames
  const pair = (f: Facet, c: number, z0: number, zs: number, w: number, gap: number): Contour => {
    const rise = w * 0.75, a = pointed(c - gap, w, z0, zs, rise, S(3, 1)), b = pointed(c + gap, w, z0, zs, rise, S(3, 1)), m = 0.2, W2 = gap + w / 2 + m, o = rect(c - W2, c + W2, z0 - 0.2, zs + rise + 0.2)
    if (!hi) { panel({ frame: st, glass: gl }, f, 0, [rect(c - gap - w / 2, c + gap + w / 2, z0, zs + rise * 0.7)], o); return [] }
    plate(st, f, o, [a, b], 0.08); reveal(st, f, o, 0, o, 0.08); for (const q of [a, b]) { reveal(st, f, q, 0.08, q, -0.12); fill(gl, f, q, -0.12) }
    return o
  }
  {
    const x0 = 28.7, x1 = 34.4, y1 = 14.63, z = 9.35, pts: XY[] = [[x1, 5.5], [x1, y1], [x0, y1], [x0, 11]], F = walls(pts)
    const e = F[0], n = F[1], c = n.w / 2, Y = (y: number) => y - 5.5
    plate(pl, e, whole(e, 0, z), [pair(e, Y(10.4), 6.7, 8.1, 0.62, 0.5), pair(e, Y(10.4), 1.75, 4.0, 0.85, 0.85)])
    const g = 1.3, zs = 3.85, p = portal({ wall: st, trim: st, door: cu, glass: st }, n, S(0.12, 0), { flat: !hi, c, w: S(1.65, 2.1), z0: g + 0.3, zs, rise: S(1.05, 1.3), orders: 1, step: 0.3, in: 0.2, door: [1.15, 1.95], head: 'blind', leaves: 1, seg: 5 })
    const o = pointed(c, 2.15, 0.02, zs, 1.35, S(5, 3)); if (hi) { plate(st, n, o, [p], 0.12); reveal(st, n, o, 0, o, 0.12); ribbon(st, n, Array.from({ length: 9 }, (_, i): XY => [c + 0.27 * Math.cos(i * Math.PI / 4), 4.13 + 0.27 * Math.sin(i * Math.PI / 4)]), 0.08, -0.5, -0.4) }
    const slim = hi ? [-1, 1].map((k) => { // the narrow windows beside it
      const q = c + k * 1.5, a = pointed(q, 0.4, 2.15, 3.75, 0.4, 3), b = rect(q - 0.36, q + 0.36, 1.9, 4.4); plate(st, n, b, [a], 0.08); reveal(st, n, b, 0, b, 0.08); reveal(st, n, a, 0.08, a, -0.12); fill(gl, n, a, -0.12); return b }) : []
    plate(pl, n, whole(n, 0, z), [...(hi ? [o] : []), pair(n, c, 6.7, 8.1, 0.68, 0.55), ...slim])
    if (hi) { quoins(st, F[0], F[1], 0.9, z, 0.55, 0.62, 0.34); quoins(st, F[1], F[2], 0.9, z, 0.55, 0.62, 0.34) } else { strip(st, F[0], F[0].w - 0.45, F[0].r(0.08), 0, z, 0.08); strip(st, F[1], F[1].l(0.08), 0.45, 0, z, 0.08) }
    plain(pl, F[2], 0, z)
    for (const l of [[[x1, 5.5], [x1, y1]], [[x0, y1], [x0, 11]]] as XY[][]) moulding(st, l, false, [[0, 0], [0.14, 0], [0.14, 1.55], [0, 1.65]])
    moulding(st, pts, false, [[0, z - 0.3], [0.2, z - 0.05], [0.2, z + 0.1], [0, z + 0.1]])
    hipRoof(sl, x0 - 0.4, x1 + 0.4, 5, y1 + 0.4, z + 0.25, 13.6, 'y', 0, 2.9, 0.18)
    if (hi) fin(cu, (x0 + x1) / 2, y1 + 0.4 - 2.9, 13.5, 1.1, 0.4)
    // the two-storeyed wing towards the turret: lean-to below, two hipped roofs above
    const w0 = 20.45, u: XY[] = [[x0, 12.6], [w0, 12.6]], l: XY[] = [[x0, 14.08], [w0, 14.08]], U = walls(u)[0], Lw = walls(l)[0]
    plate(pl, U, whole(U, 0, z), [pair(U, x0 - 26.6, 7.2, 8.35, 0.6, 0.45), pair(U, x0 - 22.6, 7.2, 8.35, 0.6, 0.45)])
    plate(pl, Lw, whole(Lw, 0, 5), [pair(Lw, x0 - 26.75, 1.75, 4.0, 0.85, 0.75), pair(Lw, x0 - 22.7, 1.75, 4.0, 0.85, 0.75)])
    moulding(st, l, false, [[0.0, 0], [0.12, 0], [0.12, 1.45], [0, 1.55]].slice(1) as [number, number][])
    quad(sl, Lw.at(0, 4.95, 0.3), Lw.at(Lw.w, 4.95, 0.3), Lw.at(Lw.w, 6.7, -1.52), Lw.at(0, 6.7, -1.52)); quad(sl, Lw.at(0, 4.8, 0), Lw.at(Lw.w, 4.8, 0), Lw.at(Lw.w, 4.95, 0.3), Lw.at(0, 4.95, 0.3))
    moulding(st, u, false, [[0, z - 0.3], [0.2, z - 0.05], [0.2, z + 0.1], [0, z + 0.1]])
    if (hi) buttress({ wall: st, cap: sl }, Lw, x0 - 24.62, 0.75, stages([[0.75, 4.3]], 5.4, 0)); if (hi) buttress({ wall: st, cap: sl }, U, x0 - 24.62, 0.6, [[0.75, 5], [0.75, 7.1], [0, 8.6]])
    for (const [a, b] of [[w0 + 0.1, 24.6], [24.6, x0 + 0.2]]) hipRoof(sl, a, b, 4, 13.05, z + 0.25, 13.3, 'y', 0, 2.3, 0.18)
    if (hi) for (const x of [22.55, 26.75]) lucarne({ wall: sl, roof: sl, glass: pk }, x, 12.75, z + 0.55, 'n', 0.9, 0.5, 0.8, -0.5)
  }

  // ---- the choir: it bends five degrees to the north, so it is drawn in its own frame (u along it, origin in the apse)
  {
    const T = [st, pl, pk, sl, gl, cu].map(() => new Part()), [s2, p2, , r2, g2, c2] = T
    const ap = 5.0, cx = 1.03, w1 = 2.071, zE = 13.35, w = { wall: s2, glass: g2, bar: s2 }
    const pts: XY[] = [[-20, -ap], [cx + w1, -ap], [cx + ap, -w1], [cx + ap, w1], [cx + w1, ap], [-20, ap]], F = walls(pts)
    F.forEach((f, i) => {
      const end = i === 0 || i === 4, c = i === 0 ? f.w - 2.4 : i === 4 ? 2.4 : f.w / 2, H: Contour[] = []
      H.push(tracery(w, f, 0, { flat: !hi, c, w: 1.95, z0: 4.75, zs: 10.7, rise: 1.65, seg: S(4, 2), depth: 0.6, splay: S(0.4, 0.3), lights: 3, foil: hi, bars: hi, transoms: hi ? [7.7] : [] }))
      plate(s2, f, whole(f, 0, zE), H); void end
    })
    moulding(s2, pts, false, hi ? [[0.35, 0], [0.35, 1.9], [0.18, 2.1], [0.18, 3.75], [0.3, 3.8], [0.3, 3.95], [0, 4.45]] : [[0.25, 0], [0.25, 3.8], [0, 4.4]])
    moulding(s2, pts, false, [[0, zE - 0.55], [0.32, zE - 0.2], [0.32, zE + 0.02], [0, zE + 0.02]])
    // buttresses on the corners of the apse
    ;[1, 2, 3, 4].forEach((i) => {
      const [x, y] = pts[i], g = Math.atan2(y, x - cx), nx = Math.cos(g), ny = Math.sin(g), f = walls([[x + ny * 0.6, y - nx * 0.6], [x - ny * 0.6, y + nx * 0.6]])[0]
      buttress({ wall: s2, cap: r2 }, f, 0.6, 1.15, hi ? stages([[2.0, 3.85], [1.75, 7.3], [1.4, 10.6]], 12.7, 0.08) : [[1.75, 0], [1.75, 9], [0, 12.7]], { base: -0.4 })
    })
    // roof: ridge at 22.1, hip over the apse
    const ev = walls(pts).flatMap((f, i, a): V3[] => [f.at(f.l(0.5), zE + 0.05, 0.5), ...(i === a.length - 1 ? [f.at(f.w, zE + 0.05, 0.5)] : [])]), ap2: V3 = [2.9, 0, 22.1], wv: V3 = [-20, 0, 22.1]
    quad(r2, ev[0], ev[1], ap2, wv); tri(r2, ev[5], ev[0], wv); tri(r2, ev[1], ev[2], ap2); tri(r2, ev[2], ev[3], ap2); tri(r2, ev[3], ev[4], ap2); quad(r2, ev[4], ev[5], wv, ap2)
    { const lo = ev.map((v): V3 => [v[0], v[1], v[2] - 0.2]); for (let i = 0; i < 5; i++) quad(r2, lo[i], lo[i + 1], ev[i + 1], ev[i]); for (let i = 1; i < 5; i++) tri(r2, lo[0], lo[i + 1], lo[i]) }
    { const z = 22; c2.loft([sq(2.9, 0, 0.12).map(([x, y]): V3 => [x, y, z - 0.3]), sq(2.9, 0, 0.04).map(([x, y]): V3 => [x, y, z + 3.6])]); if (hi) { const v = walls([[2.9, -0.6], [2.9, 0.6]])[0]; beam(c2, v, [0.0, z + 2.7], [1.2, z + 2.7], 0.08, -0.04, 0.04); for (const q of [0, 1.2]) { const e = v.at(q, 0, 0); bud(c2, e[0], e[1], z + 2.74, 0.14, 0.32) } bud(c2, 2.9, 0, z + 3.7, 0.14, 0.4) } }
    const luc = (u: number, k: number) => { const z = 15.4, y = (22.1 - z) / 1.59; lucarne({ wall: r2, roof: r2, glass: c2 }, u, k * (y + 0.05), z, k > 0 ? 'n' : 's', 0.75, 0.95, 1.15, 1.9, !hi) }
    if (hi) { luc(-3.2, 1); luc(-11, 1); luc(-5, -1) }
    if (hi) { // the one over the east window
      const E = new Part(), G = new Part(); lucarne({ wall: E, roof: E, glass: G }, 0, 0, 0, 'n', 0.75, 0.95, 1.0, 1.9, !hi)
      const q = (t: Part, f: Part) => { for (let i = 1; i < f.pos.length; i += 3) f.pos[i] += 15.4; place(t, f, -90, 5.8, 0) }; q(r2, E); q(g2, G) }

    // the three southern chapels under one front, each with its own hipped roof
    const y = -11.78, x0 = -14.65, x1 = -0.95, z = 9.5, cp: XY[] = [[x0, -4], [x0, y], [x1, y], [x1, -4]], C = walls(cp), f = C[1], B = [-11.05, -5.7], bays = [[x0, B[0]], [B[0], B[1]], [B[1], x1]]
    const pr = (f: Facet, c: number, z0: number, zs: number, w: number, gap: number): Contour => { // as `pair`, into this frame's parts
      const rise = w * 0.75, k = [-gap, gap].map((g) => pointed(c + g, w, z0, zs, rise, S(3, 1))), W2 = gap + w / 2 + 0.2, o = rect(c - W2, c + W2, z0 - 0.2, zs + rise + 0.2)
      if (!hi) { panel({ frame: s2, glass: g2 }, f, 0, [rect(c - gap - w / 2, c + gap + w / 2, z0, zs + rise * 0.7)], o); return [] }
      plate(s2, f, o, k, 0.08); reveal(s2, f, o, 0, o, 0.08); for (const q of k) { reveal(s2, f, q, 0.08, q, -0.12); fill(g2, f, q, -0.12) } return o
    }
    const one = (f: Facet, c: number): Contour => { const a = pointed(c, 1.1, 1.9, 3.7, 1, S(5, 1)), b = pointed(c, 1.7, 1.6, 3.7, 1.5, S(5, 1)); if (hi) return framed({ frame: s2, glass: g2 }, f, 0, a, b, 0.4); panel({ frame: s2, glass: g2 }, f, 0, [a], b); return [] }
    plate(p2, f, whole(f, 0, z), bays.flatMap(([a, b]) => { const c = (a + b) / 2 - x0 + (a === x0 ? 0.35 : 0); return [pr(f, c, 6.6, 8, 0.6, 0.5), one(f, c)] }))
    plain(p2, C[0], 0, z)
    plate(p2, C[2], whole(C[2], 0, z), [pr(C[2], 3.2, 6.6, 8, 0.6, 0.5), one(C[2], 3.2)])
    moulding(s2, cp, false, [[0.15, 0], [0.15, 1.2], [0, 1.3]]); moulding(s2, cp, false, [[0, z - 0.3], [0.2, z - 0.05], [0.2, z + 0.1], [0, z + 0.1]])
    const st3 = hi ? stages([[1.5, 4.3], [0.95, 7.3]], 8.7, 0) : ([[1.4, 0], [1.4, 4.3], [0, 8.7]] as [number, number][])
    for (const b of B) { buttress({ wall: s2, cap: r2 }, f, b - x0, 0.95, st3) }
    buttress({ wall: s2, cap: r2 }, f, x1 - x0 - 0.65, 0.95, st3); buttress({ wall: s2, cap: r2 }, C[2], 0.65, 0.95, st3)
    bays.forEach(([a, b], i) => { hipRoof(r2, a - (i ? 0 : 0.32), b + (i === 2 ? 0.4 : 0), y - 0.4, -3.6, z + 0.25, 13.3, 'y', 2.2, 0, 0.18); if (hi) fin(c2, (a - (i ? 0 : 0.32) + b + (i === 2 ? 0.4 : 0)) / 2, y + 1.8, 13.2, 1, 0.35) })
    const to = [st, pl, pk, sl, gl, cu]
    T.forEach((q, i) => place(to[i], q, 5, 35.6, 1.4))
  }

  // Night (2024 and 2026 photos): the plastered tower and gables and all the walls are floodlit from the ground; roofs, dome and pinnacle tops stay dark.
  const flood = ([, , z]: V3, n: V3) => (n[2] > 0.5 ? 0.12 : 1) * (z > 26 ? Math.max(0.12, 0.72 - (z - 26) * 0.045) : 0.72)
  const white = ([, , z]: V3, n: V3) => (n[2] > 0.5 ? 0.2 : 1) * (z > 46 ? 0.6 : 0.9)
  return [
    { part: st, material: { ...finish('sandstone', 0xae9f87), floodlight: flood } },
    { part: pl, material: { ...finish('plaster', 0xf3eee4), floodlight: white } },
    { part: pk, material: { ...finish('porphyry', 0xa67a6c), floodlight: white } },
    { part: sl, material: finish('slate-roof', 0x757a82) },
    { part: gl, material: { ...PALETTE.window, color: 0x4c535a } },
    { part: cu, material: finish('dark-copper', 0x4f504a) },
  ]
}

if (import.meta.main) {
  const only = process.env.ONLY // ONLY=low or detail writes one file
  for (const [hi, file, maxTris, maxBytes] of [[false, 'leipzig-thomaskirche.glb', 6400, 239.5e3], [true, 'leipzig-thomaskirche.detail.glb', 37500, 1.45e6]] as const) {
    if (only && (only === 'low') === hi) continue
    const parts = build(hi), gone = cullHidden(parts, hi ? 0.2 : 0.3), size = () => writeGlb('Thomaskirche Leipzig', parts), n = () => parts.reduce((a, p) => a + p.part.triangles, 0), t0 = n(), b0 = size().length
    if (!process.env.OPEN) closeUp(parts, roomFor(t0, maxTris, b0, maxBytes)) // OPEN=1: a quick look without the last step
    const glb = size(); await Bun.write(new URL(`../models/${file}`, import.meta.url).pathname, glb)
    console.log(file, n(), 'triangles (', t0, 'before closing,', gone, 'hidden ones out )', (glb.length / 1000).toFixed(0), 'kB', parts.map((p) => `${p.material.name} ${p.part.triangles}`).join(', '))
  }
}
