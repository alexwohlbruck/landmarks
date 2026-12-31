/**
 * Bethesda Terrace, Central Park (Calvert Vaux and Jacob Wrey Mould,
 * 1859-64): procedural, CC0-1.0, no textures.
 * bun generators/nyc-bethesda-terrace.ts  (writes both models below, each as
 * a low, a .detail and a .below GLB)
 *
 * Frame: x across the terrace, y along its axis toward the Lake (bearing
 * 16.7), z up, metres. Anchor -73.9710115, 40.7738660, at the foot of the
 * Arcade. Everything below is authored with the plaza at z = 0 and raised by
 * BASE on writing, so that y = 0 is the lowest ground the map finds.
 *
 * Redone from nothing after the first version was rejected: it had a
 * one-wall Arcade with nothing behind it, stairs flattened to low slabs, and a
 * Mall level that `elevation` -5.4 put wholly under the ground.
 *
 * Two models, both at this anchor and bearing, `elevation` 0, either side of
 * Terrace Drive, which stays the map's:
 * - nyc-bethesda-terrace: the Arcade's front and the deck over it, both side
 *   stairs with their carved ramps, piers and screen walls, the balustrades
 *   along the bank, and the lower plaza's walls and pier clusters.
 * - nyc-bethesda-terrace-mall: the grand stair in its well, the three south
 *   arches, and the stone screens and gate piers along the drive.
 * The split was made when the map lifted each vertex by the terrain under it.
 * The map now moves a model as one rigid body, so that reason is gone, and
 * with it the need for a lowered Mall and flattened stairs: both models stand
 * at their real heights and meet at the same levels. The split is kept because
 * the ids are, and it still falls where the map's roadway runs between them.
 * OSM has no building here (only pedestrian areas and a tunnel footway), so
 * `replaces` is empty.
 *
 * The ground. The map fills the terrain under a flat model from the ground
 * round it, so it climbs from the plaza to the drive through the Arcade: about
 * the lowest 0.7 m of the arches is under it, and a dark backing just inside
 * them stands for the hall. The DEM from that flight blurs the well's sheer walls into
 * slopes, which cover much of the grand stair. `terrain.ts check` reports those
 * steps as buried; they are at their real heights. `opening` cuts both places
 * open for a map that can, and `.below.glb` then draws the loggia, the hall
 * under the drive (half in each model, meeting at y = -18), its tiled ceiling
 * and the whole stair.
 *
 * Evidence
 * - Lidar: USGS 3DEP NY_NewYorkCity (flown March–April 2014), 0.5 m grid. Measured, above the
 *   plaza: drive and deck 5.9; stair landings 2.95 (drawn 3.0); flights from
 *   y = 12.2 to 4.6 and from about -0.5 to -7; walls' centre lines 11.5 and
 *   23.9 either side of the axis; screen walls' tops 8.0-8.1, urns 9.1; landing
 *   newels 5.5; foot piers 2.6; clusters 2.3-2.4 at y = 27.5 and 30; plaza
 *   walls 1.1-1.4; Arcade balustrade 7.0; bank balustrade to a pier at x = 35
 *   (east side only, trees hide the west). Grand stair: well 9.2 wide, floor at
 *   the plaza's level to y = -34, landing 2.7 from y = -40.2 to -46.3, the
 *   Mall 5.5 at y = -52.4; gate piers 2.2-2.4 and 3.3 with finials.
 *   The axis is 0.7 m east of the anchor in the lidar; OSM's edges put it
 *   at 0 for the plaza and 1.2 for the grand stair. The lidar, which the map's
 *   terrain also comes from, is followed.
 * - OSM (ODbL): plan of the plaza (relation/3170084), side stairs
 *   (way/44225604, way/44225620, 40 steps), grand stair (way/234241520),
 *   Arcade (way/234241518), washrooms off its landing (node/322546340,
 *   node/1740891617), Terrace Drive (way/31311318).
 * - Published (Wikipedia, "Bethesda Terrace and Fountain"; Central Park
 *   Conservancy): architects, dates, New Brunswick sandstone with granite
 *   steps, the Minton tile ceiling.
 * - Photos (Wikimedia Commons, File: names):
 *   "Bethesda Terrace 3.png", "Bethesda Terrace 1.png", "Bethesda Terrace
 *     2.png", Central Park Tours NYC, CC BY-SA 4.0 (front; south arches; hall)
 *   "Bethesda Terrace from west jeh.jpg", Jim.henderson, public domain
 *   "Bethesda Terrace and 432 Park Avenue from the Lake, Central Park,
 *     Manhattan, New York.jpg", Christian David, CC BY-SA 4.0
 *   "Bethesda Terrace & Fountain November 2020 01.jpg" to "07.jpg", Jay
 *     Dobkin, CC BY-SA 4.0 (stairs, ramps, clusters)
 *   "Bethesda terrace (11143p).jpg", "(11116p).jpg", Rhododendrites,
 *     CC BY-SA 4.0 (clusters)
 *   "Bethesda Terrace - DSC05938.JPG", Daderot, CC0 (a carved ramp)
 *   "Bethesda Terrace in the snow.jpg", Ralph Hockens, CC BY-SA 4.0 (screen)
 *   "Bethesda Terrace, Central Park, NYC 1a.jpg", PumpkinSky, CC BY-SA 3.0
 *   "Bethesda Terrace.jpg", Jon McIntosh, CC BY-SA 4.0; "Central Park Apr 2019
 *     122.jpg", "124.jpg", "130.jpg", Epicgenius, CC BY-SA 4.0; "At New York,
 *     USA 2017 369.jpg", Mike Peel, CC BY-SA 4.0 (the well, gates and drive)
 *   "Bethesda Terrace in the time of pandemic.jpg", Jorge Jaramillo, CC BY-SA
 *     4.0; "Bethesda Terrace Arcade, Central Park, New York City, 20231002 1841
 *     1887.jpg", Jakub Hałun, CC BY 4.0 (hall)
 *   "NYC-CentralPark (1869) p056, p060, p061, p066, p068", public domain
 *     engravings (the whole layout; the screens along the drive)
 *
 * Estimated from the photos scaled to the lidar: the arches (2.24 m wide,
 * springing 2.9 m, grouped 2-3-2 between two buttresses), the hall's ceiling
 * (4.95) and niches, the loggia's depth, the ramps' curve, panels, urns, finials
 * and post spacing. The screens' run past the gates (to x = 36) is estimated:
 * trees hide it from the lidar. The west side mirrors the measured east side.
 * The hall's lighting follows interior photos, not a night view from outside.
 * Simplified: carvings are plain shields and bosses, and the pierced panels
 * uprights and lozenges (a dark band in the low model); low flights have fewer,
 * broader steps.
 *
 * Left out: the Lake front's low parapet and the two banner poles (35 m off,
 * at the water's level, which would drag the model's ground down), the second
 * small stair west of the terrace, the free piers beside the Mall's lawns, the
 * two steps down to the fountain, and all paving off the deck.
 */
import { Part, writeGlb, type MaterialSpec, type V3 } from './mesh'

type P2 = [number, number]
type Level = 'low' | 'detail' | 'below'
type Kit = { stone: Part; trim: Part; steps: Part; hall: Part; tiles: Part; path: Part }
const kit = (): Kit => ({ stone: new Part(), trim: new Part(), steps: new Part(), hall: new Part(), tiles: new Part(), path: new Part() })

let K = kit()
/** Fine parts on (the detail and below models). */
let fine = false

// ---------------------------------------------------------------- measured
/** The terrace's axis, east of the anchor. */
const X0 = 0.7
/** The drive and the deck over the Arcade, above the plaza. */
const U = 5.92
/** The Mall at the head of the grand stair, a little below the drive. */
const MALL = 5.5
/** Stair landing, both side stairs. */
const LAND = 3.0
/** Centre lines of the side stairs' inner and outer walls, from the axis. */
const AI = 11.5, AO = 23.9
/** Top of the screen walls beside the upper flights. */
const SCREEN = 8.0
/** Arcade front face; the south end of the stairs' screen walls; the deck's south edge, where the map's paving takes over. */
const YF = 0.1, YB = -7.7, YD = -10.4
/** Grand stair: half-width of the well, its north face and south end. */
const GW = 4.6, WN = -30.6, WS = -52.4

/**
 * Metres of model under the plaza's level, so that each model's y = 0 lies on
 * the lowest ground the map finds under it; walls run down to it. Set in the
 * build below from `terrain.ts check`.
 */
let BASE = 0

// ------------------------------------------------------------------ pieces
const sideX = (s: number, a: number) => X0 + s * a

/** A quad turned to face `n`. */
function face(p: Part, a: V3, b: V3, c: V3, d: V3, n: V3) {
  const u = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], v = [d[0] - a[0], d[1] - a[1], d[2] - a[2]]
  const g = (u[1] * v[2] - u[2] * v[1]) * n[0] + (u[2] * v[0] - u[0] * v[2]) * n[1] + (u[0] * v[1] - u[1] * v[0]) * n[2]
  if (g >= 0) p.quad(a, b, c, d); else p.quad(a, d, c, b)
}

/** An axis box without its underside (unless asked), its top bevelled by `bevel`. */
function box(p: Part, x0: number, x1: number, y0: number, y1: number, z0: number, z1: number, bevel = 0, under = false) {
  const r = (i: number, z: number): V3[] => [[x0 + i, y0 + i, z], [x1 - i, y0 + i, z], [x1 - i, y1 - i, z], [x0 + i, y1 - i, z]]
  p.loft(bevel ? [r(0, z0), r(0, z1 - bevel), r(bevel, z1)] : [r(0, z0), r(0, z1)])
  p.cap(r(bevel, z1), true)
  if (under) p.cap(r(0, z0), false)
}

/** A round turned piece about a vertical axis, smooth. */
function lathe(p: Part, cx: number, cy: number, prof: P2[], n = 10) {
  const at = (r: number, z: number, k: number): V3 => [cx + r * Math.cos((k * 2 * Math.PI) / n), cy + r * Math.sin((k * 2 * Math.PI) / n), z]
  for (let i = 0; i < prof.length - 1; i++) {
    const [r0, z0] = prof[i], [r1, z1] = prof[i + 1], l = Math.hypot(r1 - r0, z1 - z0) || 1
    const nr = (z1 - z0) / l, nz = (r0 - r1) / l
    for (let k = 0; k < n; k++) {
      const N = (j: number): V3 => [nr * Math.cos((j * 2 * Math.PI) / n), nr * Math.sin((j * 2 * Math.PI) / n), nz]
      const a = at(r0, z0, k), b = at(r0, z0, k + 1), c = at(r1, z1, k + 1), d = at(r1, z1, k)
      if (r0 > 1e-6) p.tri(a, b, c, [0, 0], [0, 0], [0, 0], [N(k), N(k + 1), N(k + 1)])
      if (r1 > 1e-6) p.tri(a, c, d, [0, 0], [0, 0], [0, 0], [N(k), N(k + 1), N(k)])
    }
  }
}

/**
 * A wall standing on a plan line from a to b: `w` thick, its foot and top
 * given along it (`t` 0 to 1) at the stations `ts`. Sides, top and both ends.
 */
function strip(p: Part, a: P2, b: P2, w: number, foot: (t: number) => number, top: (t: number) => number, ts = [0, 1], under = false, ends = true) {
  under &&= fine
  const L = Math.hypot(b[0] - a[0], b[1] - a[1]), ux = (b[0] - a[0]) / L, uy = (b[1] - a[1]) / L, h = w / 2
  const P = (t: number, s: number, z: number): V3 => [a[0] + ux * L * t + uy * h * s, a[1] + uy * L * t - ux * h * s, z]
  for (let i = 0; i < ts.length - 1; i++) {
    const t = ts[i], u = ts[i + 1]
    p.quad(P(t, 1, foot(t)), P(u, 1, foot(u)), P(u, 1, top(u)), P(t, 1, top(t)))
    p.quad(P(u, -1, foot(u)), P(t, -1, foot(t)), P(t, -1, top(t)), P(u, -1, top(u)))
    p.quad(P(t, 1, top(t)), P(u, 1, top(u)), P(u, -1, top(u)), P(t, -1, top(t)))
    if (under) p.quad(P(t, -1, foot(t)), P(u, -1, foot(u)), P(u, 1, foot(u)), P(t, 1, foot(t)))
  }
  if (!ends) return
  const e = ts[0], f = ts[ts.length - 1]
  p.quad(P(e, -1, foot(e)), P(e, 1, foot(e)), P(e, 1, top(e)), P(e, -1, top(e)))
  p.quad(P(f, 1, foot(f)), P(f, -1, foot(f)), P(f, -1, top(f)), P(f, 1, top(f)))
}

/**
 * A pierced balustrade from a to b: a solid wall from `down` up to `floor`
 * (+0.2 plinth), the pierced panels and a broad rail `h` over `floor`. The
 * low model draws the panels as a shadowed band between stone margins, the
 * detail model opens them between uprights.
 */
function balustrade(a: P2, b: P2, floor: (t: number) => number, down: (t: number) => number, h = 1.05, w = 0.42) {
  const L = Math.hypot(b[0] - a[0], b[1] - a[1])
  const pl = 0.24, rail = 0.17
  const f = (d: number) => (t: number) => floor(t) + d
  strip(K.trim, a, b, w + 0.18, f(h - rail), f(h), [0, 1], true, fine)
  if (!fine) {
    strip(K.stone, a, b, w, down, f(h - rail), [0, 1], false, false) // its ends are inside posts
    // One shadowed panel per bay of about 2 m, on both faces.
    const n = Math.max(1, Math.round(L / 2.9)), m = 0.2 / L
    for (let k = 0; k < n; k++) {
      const at = (t: number): P2 => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]
      panel(at(k / n + m), at((k + 1) / n - m), w, f(pl + 0.05), f(h - rail - 0.08), (t) => k / n + m + (1 / n - 2 * m) * t)
    }
    return
  }
  strip(K.stone, a, b, w, down, f(pl))
  const n = Math.max(2, Math.round(L / 0.62))
  const ux = (b[0] - a[0]) / L, uy = (b[1] - a[1]) / L
  for (let k = 0; k <= n; k++) {
    const half = k === 0 || k === n ? 0.1 : 0.12
    const t0 = Math.max(0, k / n - half / L), t1 = Math.min(1, k / n + half / L)
    const at = (t: number): P2 => [a[0] + ux * L * t, a[1] + uy * L * t]
    strip(K.stone, at(t0), at(t1), w * 0.72, (t) => floor(t0 + (t1 - t0) * t) + pl, (t) => floor(t0 + (t1 - t0) * t) + h - rail)
    if (k === n) break
    // The carved boss in each opening: a lozenge joined to the uprights.
    const c = (k + 0.5) / n, r = 0.5 / n
    const P = (t: number, z: number, d: number): V3 => [at(t)[0] + uy * d, at(t)[1] - ux * d, floor(t) + z]
    const zc = (pl + h - rail) / 2, zr = 0.17
    for (const d of [0.07, -0.07]) face(K.stone, P(c - r, zc, d), P(c, zc - zr, d), P(c + r, zc, d), P(c, zc + zr, d), [uy * d, -ux * d, 0])
  }
}

/** A flat panel on both faces of a wall `w` thick, between two heights along it. */
function panel(a: P2, b: P2, w: number, z0: (t: number) => number, z1: (t: number) => number, along = (t: number) => t, p = K.hall, sides = [1, -1], proud = 0.015) {
  const L = Math.hypot(b[0] - a[0], b[1] - a[1]), ux = (b[0] - a[0]) / L, uy = (b[1] - a[1]) / L
  for (const s of sides) {
    const d = s * (w / 2 + proud), q = (c: P2, z: number): V3 => [c[0] + uy * d, c[1] - ux * d, z]
    face(p, q(a, z0(along(0))), q(b, z0(along(1))), q(b, z1(along(1))), q(a, z1(along(0))), [uy * s, -ux * s, 0])
  }
}
const flat = (z: number) => () => z

/** The small domed post on a balustrade. */
function post(x: number, y: number, z0: number, floor: number, h = 1.45, w = 0.6) {
  const r = w / 2
  box(K.stone, x - r, x + r, y - r, y + r, z0, floor + h - 0.34)
  dome(x, y, floor + h - 0.34, r + 0.09, 0.42)
}

/** A square cap with a rounded, four-sided dome over it and a knob. */
function dome(x: number, y: number, z: number, r: number, h: number, knob = fine) {
  const q = (i: number, zz: number): V3[] => [[x - i, y - i, zz], [x + i, y - i, zz], [x + i, y + i, zz], [x - i, y + i, zz]]
  const lip = Math.min(0.16, h * 0.3)
  const prof: P2[] = fine
    ? [[r, z], [r, z + lip], [r * 0.86, z + lip], [r * 0.76, z + h * 0.62], [r * 0.4, z + h * 0.92]]
    : r < 0.45 ? [[r, z], [r, z + lip], [r * 0.4, z + h * 0.92]] : [[r, z], [r, z + lip], [r * 0.76, z + h * 0.6], [r * 0.4, z + h * 0.92]]
  K.trim.loft(prof.map(([i, zz]) => q(i, zz)))
  K.trim.cap(q(r * 0.4, z + h * 0.92), true)
  if (fine) K.trim.cap(q(r, z), false)
  if (knob) lathe(K.trim, x, y, [[r * 0.2, z + h * 0.9], [r * 0.22, z + h * 1.05], [0, z + h * 1.2]], 8)
}

type Top = 'dome' | 'urn' | 'finial'
/**
 * One of the terrace's great carved piers: plinth, panelled shaft, moulded cap
 * and what stands on it. `h` is the height over `floor` without an urn or finial.
 */
function pier(x: number, y: number, z0: number, floor: number, h: number, w = 1.3, top: Top = 'dome', d = w) {
  const rx = w / 2, ry = d / 2, zt = floor + h, dh = top === 'dome' ? 0.62 : 0.3
  box(K.stone, x - rx - 0.1, x + rx + 0.1, y - ry - 0.1, y + ry + 0.1, z0, floor + 0.38, fine ? 0.1 : 0)
  box(K.stone, x - rx, x + rx, y - ry, y + ry, floor + 0.28, zt - dh - 0.18)
  box(K.trim, x - rx - 0.14, x + rx + 0.14, y - ry - 0.14, y + ry + 0.14, zt - dh - 0.2, zt - dh, fine ? 0.06 : 0, fine)
  if (top === 'dome') dome(x, y, zt - dh, Math.min(rx, ry) + 0.04, dh)
  else {
    box(K.trim, x - rx * 0.72, x + rx * 0.72, y - ry * 0.72, y + ry * 0.72, zt - dh, zt, 0.16)
    if (top === 'urn') lathe(K.trim, x, y, [[0.34, zt], [0.17, zt + 0.12], [0.2, zt + 0.24], [0.56, zt + 0.5], [0.66, zt + 0.72], [0.58, zt + 0.84], [0, zt + 0.84]], fine ? 14 : 8)
    else lathe(K.trim, x, y, [[0.36, zt - 0.06], [0.4, zt + 0.2], [0.14, zt + 0.42], [0.12, zt + 0.55], [0.26, zt + 0.68], [0.12, zt + 0.82], [0, zt + 1.08]], fine ? 10 : 6)
  }
  // The carved panel on each face.
  const z1 = floor + 0.62, z2 = zt - dh - 0.42
  if (z2 - z1 < 0.4) return
  for (const [nx, ny] of [[1, 0], [-1, 0], [0, 1], [0, -1]] as P2[]) {
    const r = nx ? rx : ry, half = (nx ? ry : rx) * 0.6
    const P = (u: number, z: number, o: number): V3 => [x + nx * (r + o) - ny * u, y + ny * (r + o) + nx * u, z]
    const n: V3 = [nx, ny, 0]
    if (!fine) { face(K.trim, P(-half, z1, 0.02), P(half, z1, 0.02), P(half, z2, 0.02), P(-half, z2, 0.02), n); continue }
    // A frame, with the carving a raised shield in it.
    const t = 0.09
    for (const [u0, u1, a, b] of [[-half, half, z1, z1 + t], [-half, half, z2 - t, z2], [-half, -half + t, z1 + t, z2 - t], [half - t, half, z1 + t, z2 - t]])
      face(K.trim, P(u0, a, 0.03), P(u1, a, 0.03), P(u1, b, 0.03), P(u0, b, 0.03), n)
    const zc = (z1 + z2) / 2, m = (z2 - z1) * 0.32, hw = half * 0.55
    for (const k of [1, -1]) {
      const A = P(0, zc - m, 0.02), B = P(k * hw, zc + m * 0.3, 0.02), C = P(k * hw * 0.8, zc + m, 0.02), D = P(0, zc + m * 0.75, 0.1)
      face(K.trim, A, B, C, D, n)
    }
  }
}

/** Steps between walls: `n` risers from (y0, z0) up to (y1, z1). */
function flight(xa: number, xb: number, y0: number, z0: number, y1: number, z1: number, n: number) {
  if (!fine) n = Math.round(n * 0.63) // broader steps, that read at phone size
  const d = (y1 - y0) / n, h = (z1 - z0) / n, f = -Math.sign(d)
  for (let k = 0; k < n; k++) {
    const y = y0 + d * k, z = z0 + h * k
    face(K.steps, [xa, y, z], [xb, y, z], [xb, y, z + h], [xa, y, z + h], [0, f, 0])
    face(K.steps, [xa, y, z + h], [xb, y, z + h], [xb, y + d, z + h], [xa, y + d, z + h], [0, 0, 1])
  }
}
const level = (p: Part, x0: number, x1: number, y0: number, y1: number, z: number, up = 1) =>
  face(p, [x0, y0, z], [x1, y0, z], [x1, y1, z], [x0, y1, z], [0, 0, up])

type Arch = { c: number; r: number }
/**
 * An arcaded wall along x at y = `y`, facing `f` (+1 north), from x0 to x1:
 * the front, the back, the jambs and soffits, `t` thick, semicircular arches
 * springing at `zs`; with a raised archivolt round each.
 */
function arcade(y: number, f: number, x0: number, x1: number, z0: number, zt: number, arches: Arch[], zs: number, t: number, archivolt = 0.2) {
  const N = fine ? 14 : 8, yb = y - f * t, ya = y + f * 0.07
  const q = (p: Part, x: number, X: number, za: number, zb: number, Za: number, Zb: number, yy: number, n: number) =>
    face(p, [x, yy, za], [X, yy, zb], [X, yy, Zb], [x, yy, Za], [0, n, 0])
  const both = (x: number, X: number, za: number, zb: number) => { q(K.stone, x, X, za, zb, zt, zt, y, f); if (fine) q(K.hall, x, X, za, zb, zt, zt, yb, -f) }
  let x = x0
  for (const { c, r } of arches) {
    both(x, c - r, z0, z0)
    for (const s of [-1, 1]) face(K.stone, [c + s * r, y, z0], [c + s * r, yb, z0], [c + s * r, yb, zs], [c + s * r, y, zs], [-s, 0, 0])
    for (let i = 0; i < N; i++) {
      const a = Math.PI * (1 - i / N), b = Math.PI * (1 - (i + 1) / N)
      const P = (g: number, R: number): P2 => [c + R * Math.cos(g), zs + R * Math.sin(g)]
      const [p, u] = [P(a, r), P(b, r)], m = (a + b) / 2
      both(p[0], u[0], p[1], u[1])
      face(K.stone, [p[0], y, p[1]], [u[0], y, u[1]], [u[0], yb, u[1]], [p[0], yb, p[1]], [-Math.cos(m), 0, -Math.sin(m)])
      const [P0, P1] = [P(a, r + archivolt), P(b, r + archivolt)]
      face(K.trim, [p[0], ya, p[1]], [u[0], ya, u[1]], [P1[0], ya, P1[1]], [P0[0], ya, P0[1]], [0, f, 0])
      if (fine) {
        face(K.trim, [P0[0], y, P0[1]], [P1[0], y, P1[1]], [P1[0], ya, P1[1]], [P0[0], ya, P0[1]], [Math.cos(m), 0, Math.sin(m)])
        face(K.trim, [p[0], y, p[1]], [u[0], y, u[1]], [u[0], ya, u[1]], [p[0], ya, p[1]], [-Math.cos(m), 0, -Math.sin(m)])
      }
    }
    x = c + r
  }
  both(x, x1, z0, z0)
}

/** Capital and foot blocks on the piers between arches. */
function pierBlocks(xs: number[], y: number, f: number, w: number, t: number, zs: number, z0: number) {
  for (const x of xs) {
    const a = Math.min(y + f * 0.12, y - f * (t + 0.05)), b = Math.max(y + f * 0.12, y - f * (t + 0.05))
    box(K.trim, x - w / 2 - 0.07, x + w / 2 + 0.07, a, b, zs - 0.22, zs + 0.02, 0, true)
    if (fine) box(K.stone, x - w / 2 - 0.1, x + w / 2 + 0.1, a, b, z0, 0.5, 0.08)
  }
}

/** The Minton-tiled ceiling: gilt beams with a tiled coffer in every bay. */
function ceiling(x0: number, x1: number, y0: number, y1: number, z: number, nx: number, ny: number) {
  level(K.hall, x0, x1, y0, y1, z, -1)
  const m = 0.16, dx = (x1 - x0) / nx, dy = (y1 - y0) / ny
  for (let i = 0; i < nx; i++) for (let j = 0; j < ny; j++)
    level(K.tiles, x0 + dx * i + m, x0 + dx * (i + 1) - m, y0 + dy * j + m, y0 + dy * (j + 1) - m, z - 0.03, -1)
}

// ================================================================== the plaza
const PITCH = 2.9, AR = 1.12, SPRING = 2.9, HALL = 5.0, CEIL = 4.95
/** Hall under the drive: three bays wide, joined to the Mall level's half here. */
const HALL_MID = -18

function plaza(lv: Level) {
  const Z = -BASE, below = lv === 'below'
  const inner = AI - 0.6 // the Arcade's half-width, between the stairs' inner walls

  // ---- The Arcade: seven arches, grouped 2-3-2 by two buttresses. ----
  const cs = [0, 1, 2, 3, 4, 5, 6].map((k) => {
    const j = k - 3
    return Math.abs(j) <= 1 ? j * PITCH : Math.sign(j) * (1.5 * PITCH + 0.32 + (Math.abs(j) - 1.5) * 2.92)
  })
  const T = 0.95
  arcade(YF, 1, X0 - inner, X0 + inner, Z, 5.35, cs.map((c) => ({ c: X0 + c, r: AR })), SPRING, T)
  const between = cs.slice(1).map((c, k) => (c + cs[k]) / 2)
  pierBlocks(between.map((c) => X0 + c), YF, 1, 0.62, T, SPRING, Z)
  for (const s of [-1, 1]) {
    // Buttress, carried up through the cornice to a tall domed post.
    const x = sideX(s, 1.5 * PITCH + 0.16)
    if (fine) box(K.stone, x - 0.42, x + 0.42, YF, YF + 0.5, Z, 0.6, 0.08)
    box(K.stone, x - 0.32, x + 0.32, YF, YF + 0.38, Z, 5.4)
    box(K.stone, x - 0.4, x + 0.4, YF - 0.75, YF + 0.42, U, U + 1.5)
    dome(x, YF - 0.17, U + 1.5, 0.56, 0.62)
    lathe(K.trim, x, YF - 0.17, [[0.2, U + 2.05], [0.2, U + 2.2], [0, U + 2.45]], 6)
  }
  // String course, cornice, and the balustrade over them.
  box(K.trim, X0 - inner, X0 + inner, YF - 0.05, YF + 0.12, 4.42, 4.54, 0, true)
  strip(K.trim, [X0 - inner, YF - 0.1], [X0 + inner, YF - 0.1], 1.0, flat(5.35), flat(U), [0, 1], true)
  if (fine) for (const c of cs) lathe2(X0 + c, YF, 4.95, 0.2)
  const yb = YF - 0.17
  const stops = [-inner, -(1.5 * PITCH + 0.56), 1.5 * PITCH - 0.24 - (1.5 * PITCH - 0.24) * 2, 1.5 * PITCH - 0.24, 1.5 * PITCH + 0.56, inner]
  for (const [a, b] of [[stops[0], stops[1]], [stops[2], stops[3]], [stops[4], stops[5]]])
    balustrade([X0 + a, yb], [X0 + b, yb], flat(U), flat(U - 0.05))
  for (const c of [-(1.5 * PITCH + 0.32 + 2.92), -PITCH / 2, PITCH / 2, 1.5 * PITCH + 0.32 + 2.92]) post(X0 + c, yb, U, U, 1.42, 0.5)

  // ---- The deck over it, out to the head of both stairs. ----
  level(K.path, X0 - inner, X0 + inner, YB, YF - 0.3, U + 0.02)
  level(K.path, X0 - AO - 0.6, X0 + AO + 0.6, YD, YB, U + 0.02)
  // Its back edge, run down into the ground under the map's paving.
  face(K.steps, [X0 - AO - 0.6, YD, Z], [X0 + AO + 0.6, YD, Z], [X0 + AO + 0.6, YD, U + 0.02], [X0 - AO - 0.6, YD, U + 0.02], [0, -1, 0])
  for (const s of [-1, 1]) face(K.steps, [sideX(s, AO + 0.6), YD, Z], [sideX(s, AO + 0.6), YB, Z], [sideX(s, AO + 0.6), YB, U + 0.02], [sideX(s, AO + 0.6), YD, U + 0.02], [s, 0, 0])

  // ---- The loggia behind the arches. ----
  const yl = YF - T, yh = YB + 0.15
  if (!below) {
    // On closed ground the map's terrain climbs through the loggia, so a dark
    // backing just inside the arches stands for the depth of the hall.
    const y = YF - 0.6
    face(K.hall, [X0 - inner, y, Z], [X0 + inner, y, Z], [X0 + inner, y, CEIL], [X0 - inner, y, CEIL], [0, 1, 0])
  } else {
    ceiling(X0 - inner, X0 + inner, yh, yl, CEIL, 7, 3)
    for (const s of [-1, 1]) face(K.hall, [sideX(s, inner), yh, 0], [sideX(s, inner), yl, 0], [sideX(s, inner), yl, CEIL], [sideX(s, inner), yh, CEIL], [-s, 0, 0])
    for (const s of [-1, 1]) face(K.hall, [sideX(s, HALL), yh, 0], [sideX(s, inner), yh, 0], [sideX(s, inner), yh, CEIL], [sideX(s, HALL), yh, CEIL], [0, 1, 0])
    // The paving the cut ground takes away, inside and in front of the arches.
    level(K.path, X0 - inner, X0 + inner, yh, OPEN_Y + 0.5, 0.02)
    hall(HALL_MID, yh)
  }

  // ---- The two side stairs. ----
  const YT = -7.0, L0 = -0.4, L1 = 4.6, FOOT = 12.2
  const xi = AI + 0.4, xo = AO - 0.4
  for (const s of [-1, 1]) {
    const xa = Math.min(sideX(s, xi), sideX(s, xo)), xb = Math.max(sideX(s, xi), sideX(s, xo))
    flight(xa, xb, FOOT, 0, L1, LAND, 19)
    level(K.steps, xa, xb, L0, L1, LAND)
    flight(xa, xb, L0, LAND, YT, U, 19)
    level(K.path, xa, xb, YB, YT, U + 0.02)
    face(K.steps, [xa, FOOT, Z], [xb, FOOT, Z], [xb, FOOT, 0], [xa, FOOT, 0], [0, 1, 0])
    for (const a of [AI, AO]) {
      const x = sideX(s, a)
      // Foot pier, then the raking balustrade on its solid wall.
      pier(x, 13.0, Z, 0, 2.6, 1.3)
      const slope = (t: number) => LAND + 0.2 - (LAND + 0.1) * t
      balustrade([x, L1 - 0.35], [x, FOOT + 0.2], slope, flat(Z), 1.1, 0.7)
      // Sunk panel in the wall under it, on the side one sees from the plaza.
      panel([x, L1 + 0.6], [x, L1 + 4.6], 0.7, flat(0.45), (t) => LAND - 0.35 - (LAND * 4 / 7.6) * t - 0.2, (t) => t, K.trim, [1, -1])
      // Newel at the landing.
      pier(x, 3.75, Z, LAND, 2.5, 1.25)
      // The carved ramp sweeping up to the great pier, on its plinth.
      strip(K.stone, [x, 3.2], [x, 0.2], 1.0, flat(Z), flat(LAND + 1.2))
      const N = fine ? 14 : 6, ts = Array.from({ length: N + 1 }, (_, i) => i / N)
      const sweep = (t: number) => LAND + 1.5 + 3.15 * (t < 0.62 ? 0.62 * (1 - Math.cos((t / 0.62) * Math.PI / 2)) : 0.66 + 0.34 * Math.sin(((t - 0.62) / 0.38) * Math.PI / 2))
      strip(K.trim, [x, 3.2], [x, 0.2], 0.78, flat(LAND + 1.2), sweep, ts)
      strip(K.stone, [x, 3.2], [x, 0.2], 1.0, (t) => sweep(t) - 0.02, (t) => sweep(t) + 0.16, ts, true)
      if (fine) for (const k of [1, -1]) volute(x + k * 0.4, 2.72, LAND + 1.55, 0.36, k)
      // The great pier with its urn, and the screen wall beside the upper flight.
      pier(x, -0.45, Z, LAND + 0.35, SCREEN + 0.05 - LAND, 1.5, 'urn', 1.4)
      strip(K.stone, [x, -1.1], [x, YB + 0.1], 1.1, flat(Z), flat(SCREEN - 0.22))
      strip(K.trim, [x, -1.1], [x, YB], 1.36, flat(SCREEN - 0.24), flat(SCREEN), [0, 1], true)
      strip(K.trim, [x, -1.1], [x, YB + 0.08], 1.2, flat(U + 0.05), flat(U + 0.2), [0, 1], true)
      // Its two polished tablets and the roundel between them, on both faces.
      const zl = U + 0.5, zu = SCREEN - 0.5
      for (const [y0, y1] of [[-1.7, -3.2], [-5.4, -6.9]]) panel([x, y0], [x, y1], 1.1, flat(zl), flat(zu), (t) => t, K.steps, [1, -1], 0.03)
      for (const k of [1, -1]) disc(x + k * 0.58, -4.3, (zl + zu) / 2, 0.56, k)
      // Corner post closing the wall at the drive.
      box(K.stone, x - 0.62, x + 0.62, YB, YB + 0.7, Z, SCREEN - 0.22)
    }
    // ---- The bank's balustrade, curving away along the drive. ----
    const bank: P2[] = [[AO + 0.5, -6.6], [27.4, -6.9], [30.8, -7.0], [34.2, -6.6]]
    for (let k = 0; k < bank.length - 1; k++) {
      const a: P2 = [sideX(s, bank[k][0]), bank[k][1]], b: P2 = [sideX(s, bank[k + 1][0]), bank[k + 1][1]]
      balustrade(a, b, flat(U - 0.2), flat(2.4))
      if (k < bank.length - 2) post(b[0], b[1], 2.4, U - 0.2, 1.5, 0.62)
    }
    pier(sideX(s, 34.8), -6.5, 2.4, U - 0.3, 2.45, 1.25)

    // ---- The lower plaza's walls: along the lawn, and the cross screens. ----
    const side = sideX(s, AO)
    const posts = [13.7, 16.4, 19.1, 21.8, 24.5, 26.9]
    for (let k = 0; k < posts.length - 1; k++) {
      balustrade([side, posts[k]], [side, posts[k + 1]], flat(0.1), flat(Z), 1.1, 0.45)
      if (k) post(side, posts[k], Z, 0.1, 1.55, 0.62)
    }
    // Three piers to a cluster, a short screen between them.
    for (const [front, back] of [[[11.6, 13.8], 13.8], [[24.0, 21.7], 21.7]] as [P2, number][]) {
      for (const a of front) pier(sideX(s, a), 27.6, Z, 0, 2.4, 1.25)
      pier(sideX(s, back), 30.0, Z, -0.2, 2.6, 1.25)
      balustrade([sideX(s, front[0]), 27.6], [sideX(s, front[1]), 27.6], flat(0.1), flat(Z), 1.2, 0.5)
      balustrade([sideX(s, back), 28.1], [sideX(s, back), 29.5], flat(0.1), flat(Z), 1.2, 0.5)
    }
    const across = [14.4, 16.5, 19.0, 21.1]
    for (let k = 0; k < 3; k++) {
      balustrade([sideX(s, across[k]), 30.0], [sideX(s, across[k + 1]), 30.0], flat(0), flat(Z), 1.1, 0.45)
      if (k) post(sideX(s, across[k]), 30.0, Z, 0, 1.5, 0.62)
    }
    // The low coped wall on toward the Lake.
    strip(K.stone, [side, 28.2], [side, 41.3], 0.5, flat(Z), flat(0.28))
    strip(K.trim, [side, 28.2], [side, 41.4], 0.68, flat(0.26), flat(0.44), [0, 1], true)
    post(side, 41.2, Z, -0.25, 1.2, 0.8)
  }
}

/** The hall under the drive between y0 and y1: ceiling, walls with their tiled niches, floor. */
function hall(y0: number, y1: number) {
  const n = Math.max(1, Math.round((y1 - y0) / 2.9)), d = (y1 - y0) / n
  ceiling(X0 - HALL, X0 + HALL, y0, y1, CEIL, 3, n)
  level(K.path, X0 - HALL, X0 + HALL, y0, y1, 0.02)
  for (const s of [-1, 1]) {
    const x = sideX(s, HALL)
    face(K.hall, [x, y0, 0], [x, y1, 0], [x, y1, CEIL], [x, y0, CEIL], [-s, 0, 0])
    for (let k = 0; k < n; k++) {
      const c = y0 + d * (k + 0.5), r = 0.95, xf = x - s * 0.04, zs = 2.7, N = 10
      // A round-headed tiled panel in each bay, and the pier between bays.
      face(K.tiles, [xf, c - r, 0.7], [xf, c + r, 0.7], [xf, c + r, zs], [xf, c - r, zs], [-s, 0, 0])
      for (let i = 0; i < N; i++) {
        const a = (Math.PI * i) / N, b = (Math.PI * (i + 1)) / N
        const A: V3 = [xf, c, zs], B: V3 = [xf, c + r * Math.cos(a), zs + r * Math.sin(a)], C: V3 = [xf, c + r * Math.cos(b), zs + r * Math.sin(b)]
        if (s < 0) K.tiles.tri(A, B, C); else K.tiles.tri(A, C, B)
      }
      const xp = x - s * 0.3
      box(K.stone, Math.min(x, xp), Math.max(x, xp), y0 + d * k - 0.25, y0 + d * k + 0.25, 0, CEIL)
    }
  }
}

/** A round medallion on a wall face looking along x (`k` its side). */
function disc(x: number, y: number, z: number, r: number, k: number) {
  const n = fine ? 16 : 10, at = (i: number, R: number, o: number): V3 => [x + k * o, y + R * Math.cos((i * 2 * Math.PI) / n), z + R * Math.sin((i * 2 * Math.PI) / n)]
  for (let i = 0; i < n; i++) {
    const t = (p: Part, a: V3, b: V3, c: V3) => (k > 0 ? p.tri(a, b, c) : p.tri(a, c, b))
    t(K.steps, at(0, 0, 0.03), at(i, r * 0.74, 0.03), at(i + 1, r * 0.74, 0.03))
    face(K.trim, at(i, r * 0.74, 0.05), at(i, r, 0.05), at(i + 1, r, 0.05), at(i + 1, r * 0.74, 0.05), [k, 0, 0])
  }
}

/** The rosette over an arch: a small raised roundel on a wall facing north or south. */
function lathe2(x: number, y: number, z: number, r: number, f = 1) {
  const n = 10, at = (i: number, R: number, o: number): V3 => [x + R * Math.cos((i * 2 * Math.PI) / n), y + f * o, z + R * Math.sin((i * 2 * Math.PI) / n)]
  for (let i = 0; i < n; i++) {
    const a = at(0, 0, 0.12), b = at(i, r, 0.02), c = at(i + 1, r, 0.02)
    if (f > 0) K.trim.tri(a, c, b); else K.trim.tri(a, b, c)
  }
}

/** The volute at the foot of a carved ramp. */
function volute(x: number, y: number, z: number, r: number, k: number) {
  const n = 14
  const at = (i: number, R: number, o: number): V3 => [x + k * o, y + R * Math.cos((i * 2 * Math.PI) / n), z + R * Math.sin((i * 2 * Math.PI) / n)]
  for (let i = 0; i < n; i++) {
    face(K.stone, at(i, r * 0.68, 0.1), at(i, r, 0.1), at(i + 1, r, 0.1), at(i + 1, r * 0.68, 0.1), [k, 0, 0])
    const m = ((i + 0.5) * 2 * Math.PI) / n
    face(K.stone, at(i, r, 0), at(i + 1, r, 0), at(i + 1, r, 0.1), at(i, r, 0.1), [0, Math.cos(m), Math.sin(m)])
    face(K.stone, at(i, r * 0.68, 0), at(i + 1, r * 0.68, 0), at(i + 1, r * 0.68, 0.1), at(i, r * 0.68, 0.1), [0, -Math.cos(m), -Math.sin(m)])
    const a = at(0, 0, 0.12), b = at(i, r * 0.4, 0.02), c = at(i + 1, r * 0.4, 0.02)
    if (k > 0) K.stone.tri(a, b, c); else K.stone.tri(a, c, b)
  }
}

// =============================================================== the Mall level
function mall(lv: Level) {
  const Z = -BASE, below = lv === 'below', TW = 0.8
  // ---- The north face of the well: three arches into the hall. ----
  const cs = [-1, 0, 1].map((k) => ({ c: X0 + k * 2.95, r: 1.14 }))
  arcade(WN, -1, X0 - GW, X0 + GW, Z, 5.35, cs, SPRING, 0.9)
  pierBlocks([X0 - 1.475, X0 + 1.475], WN, -1, 0.62, 0.9, SPRING, Z)
  box(K.trim, X0 - GW, X0 + GW, WN - 0.12, WN + 0.05, 4.42, 4.54, 0, true)
  strip(K.trim, [X0 - GW, WN + 0.1], [X0 + GW, WN + 0.1], 1.0, flat(5.35), flat(U), [0, 1], true)
  if (fine) for (const { c } of cs) lathe2(c, WN, 4.95, 0.2, -1)
  if (below) hall(WN + 0.9, HALL_MID)
  else {
    const y = WN + 0.6
    face(K.hall, [X0 - GW, y, Z], [X0 + GW, y, Z], [X0 + GW, y, 5.35], [X0 - GW, y, 5.35], [0, -1, 0])
  }
  // ---- Floor, two flights and the landing between them. ----
  const F1 = -34.1, L0 = -40.2, L1 = -46.3, xa = X0 - GW, xb = X0 + GW, LZ = 2.72
  // In pieces, so that the map reads its ground at the bottom of the well.
  for (let i = 0; i < 4; i++) for (const [a, b] of [[F1, -32.8], [-32.8, -31.4], [-31.4, WN + 0.9]])
    level(K.path, xa + (i * GW) / 2, xa + ((i + 1) * GW) / 2, a, b, 0.02)
  flight(xa, xb, F1, 0, L0, LZ, 17)
  level(K.steps, xa, xb, L1, L0, LZ)
  flight(xa, xb, L1, LZ, WS, MALL, 17)
  // The head step, run back a little into the Mall's paving.
  box(K.steps, xa, xb, WS - 0.7, WS, Z + 2, MALL)
  for (const s of [-1, 1]) {
    const x = sideX(s, GW + TW / 2), face1 = sideX(s, GW), k = -s
    // The well's side walls, coped at the level of the drive.
    strip(K.stone, [x, WN + 0.6], [x, WS], TW, flat(Z), flat(5.6))
    strip(K.trim, [x, WN + 0.6], [x, WS], TW + 0.24, flat(5.58), flat(U - 0.1), [0, 1], true)
    // Diapered panels in frames, following the stair, and the washroom door.
    const stair = (y: number) => (y > F1 ? 0 : y > L0 ? (LZ * (F1 - y)) / (F1 - L0) : y > L1 ? LZ : LZ + ((MALL - LZ) * (L1 - y)) / (L1 - WS))
    for (const [y0, y1] of [[-31.4, -33.6], [-34.2, -36.4], [-37, -39.4], [-43.9, -46], [-46.6, -49]]) {
      const lo = (y: number) => stair(y) + 0.75, hi = 5.15
      const q = (y: number, z: number, o: number): V3 => [face1 + k * o, y, z]
      face(K.trim, q(y0, lo(y0), 0.02), q(y1, lo(y1), 0.02), q(y1, hi, 0.02), q(y0, hi, 0.02), [k, 0, 0])
      const m = 0.2
      if (hi - lo(y1) > 0.8) face(K.stone, q(y0 - m, lo(y0) + m, 0.04), q(y1 + m, lo(y1) + m, 0.04), q(y1 + m, hi - m, 0.04), q(y0 - m, hi - m, 0.04), [k, 0, 0])
      if (!fine) continue
      // The lattice: diagonal ribs clipped to the panel.
      const A = y0 - m, B = y1 + m, top = hi - m, bot = (y: number) => lo(y) + m
      for (const dir of [1, -1]) for (let c = -6; c <= 6; c += 0.42) {
        // z = zc + dir * (y - B), kept where it lies inside the panel
        const inside: number[] = []
        for (let i = 0; i <= 40; i++) { const y = B + ((A - B) * i) / 40, z = 3 + c + dir * (y - B); if (z >= bot(y) && z <= top) inside.push(y) }
        if (inside.length < 4) continue
        const y2 = inside[0], y3 = inside[inside.length - 1], z = (y: number) => 3 + c + dir * (y - B), w = 0.045
        face(K.trim, q(y2, z(y2) - w, 0.07), q(y3, z(y3) - w, 0.07), q(y3, z(y3) + w, 0.07), q(y2, z(y2) + w, 0.07), [k, 0, 0])
      }
    }
    face(K.hall, [face1 + k * 0.04, -41, LZ], [face1 + k * 0.04, -42.2, LZ], [face1 + k * 0.04, -42.2, LZ + 2.2], [face1 + k * 0.04, -41, LZ + 2.2], [k, 0, 0])
    // Raking plinth along the steps.
    for (const [y0, y1] of [[F1, L0], [L0, L1], [L1, WS]]) strip(K.trim, [face1 + k * 0.08, y0], [face1 + k * 0.08, y1], 0.18, (t) => stair(y0 + (y1 - y0) * t) - 0.1, (t) => stair(y0 + (y1 - y0) * t) + 0.42)
    // Balustrade round the well.
    const ys = [WN + 0.05, -34.2, -37.8, -41.4, -45, -48.6, WS + 0.7]
    for (let i = 0; i < ys.length - 1; i++) {
      balustrade([x, ys[i]], [x, ys[i + 1]], flat(U - 0.1), flat(U - 0.15), 1.08, 0.42)
      if (i) post(x, ys[i], U - 0.1, U - 0.1, 1.5, 0.62)
    }
    pier(x, WN + 0.1, U - 0.6, U - 0.1, 2.25, 1.1, 'finial')
    pier(x, WS + 0.1, Z + 3, MALL, 2.75, 1.3)

    // ---- The stone screen along the drive. ----
    const yd = WN + 0.1
    const bays = [GW + TW / 2 + 0.4, 8.6, 12.4]
    for (let i = 0; i < 2; i++) balustrade([sideX(s, bays[i]), yd], [sideX(s, bays[i + 1]), yd], flat(U - 0.05), flat(U - 1.6))
    post(sideX(s, 8.6), yd, U - 1.6, U - 0.05, 1.5, 0.62)
    // The gate to each side walk: a cluster of piers either side of it.
    for (const [front, mid, back, tall] of [[13.0, 13.2, 13.7, 15.1], [25.6, 25.4, 24.9, 23.5]]) {
      const f0 = U - 0.1, dn = U - 1.6
      pier(sideX(s, front), yd, dn, f0, 2.35, 1.3)
      pier(sideX(s, mid), -33.4, dn, f0, 2.25, 1.1)
      pier(sideX(s, back), -36.5, dn, f0, 2.25, 1.1)
      pier(sideX(s, tall), -37.0, dn, f0, 2.3, 1.2, 'finial')
      balustrade([sideX(s, front), yd], [sideX(s, mid), -33.4], flat(f0), flat(dn))
      balustrade([sideX(s, mid), -33.4], [sideX(s, back), -36.5], flat(f0), flat(dn))
      strip(K.stone, [sideX(s, back), -36.5], [sideX(s, tall), -37.0], 0.7, flat(dn), flat(f0 + 1.7))
      strip(K.trim, [sideX(s, back), -36.5], [sideX(s, tall), -37.0], 0.9, flat(f0 + 1.68), flat(f0 + 1.86), [0, 1], true)
    }
    // And on along the drive from the outer gate pier.
    const run = [26.2, 29.2, 32.2, 35.2]
    for (let i = 0; i < 3; i++) {
      balustrade([sideX(s, run[i]), yd], [sideX(s, run[i + 1]), yd], flat(U - 0.2), flat(U - 1.6))
      if (i < 2) post(sideX(s, run[i + 1]), yd, U - 1.6, U - 0.2, 1.5, 0.62)
    }
    pier(sideX(s, 35.8), yd, U - 1.8, U - 0.25, 2.2, 1.2)
  }
  balustrade([X0 - GW - 0.1, WN + 0.05], [X0 + GW + 0.1, WN + 0.05], flat(U), flat(U - 0.05))
  for (const c of [-1.55, 1.55]) post(X0 + c, WN + 0.05, U, U, 1.42, 0.5)
}

// ==================================================================== output
/** North edge of the opening in front of the Arcade. */
const OPEN_Y = 2.2

/** The hall is lit in the evening: its stone is floodlit and its tiles glow. */
const SPECS: [keyof Kit, MaterialSpec][] = [
  ['stone', { name: 'sandstone', color: 0xc8b185, roughness: 0.9 }],
  ['trim', { name: 'trim', color: 0xdccda6, roughness: 0.88 }],
  ['steps', { name: 'granite', color: 0xb5b1a8, roughness: 0.9 }],
  ['hall', { name: 'hall', color: 0x746148, roughness: 0.95, floodlight: (p) => (p[2] < 5.8 && ((p[1] < 0.2 && p[1] > -8) || (p[1] < -18 && p[1] > -31)) ? 0.75 : 0) }],
  ['tiles', { name: 'neon-tiles', color: 0xc9994a, roughness: 0.6 }],
  ['path', { name: 'path', color: 0xc39a8a, roughness: 0.95 }],
]

async function emit(id: string, title: string, base: number, draw: (lv: Level) => void) {
  for (const lv of ['low', 'detail', 'below'] as Level[]) {
    K = kit(); fine = lv !== 'low'; BASE = base
    draw(lv)
    // Author with the plaza at z = 0, then stand the model on y = 0.
    const parts = SPECS.filter(([k]) => K[k].triangles).map(([k, material]) => {
      for (let i = 1; i < K[k].pos.length; i += 3) K[k].pos[i] += base
      return { part: K[k], material }
    })
    const tris = parts.reduce((n, p) => n + p.part.triangles, 0)
    const glb = writeGlb(title, parts, { license: 'CC0-1.0', frame: 'Y up, -Z north, +X east, metres; origin at the ground anchor', bearing: 16.7 })
    const [maxT, maxB] = lv === 'low' ? [6500, 250_000] : [40_000, 1_500_000]
    if (tris > maxT || glb.length > maxB) throw new Error(`${id} ${lv}: over budget, ${tris} triangles, ${glb.length} bytes`)
    await Bun.write(new URL(`../models/${id}${lv === 'low' ? '' : '.' + lv}.glb`, import.meta.url).pathname, glb)
    console.log(`${id} ${lv}: ${tris} triangles, ${(glb.length / 1024).toFixed(0)} KB`)
  }
}

if (import.meta.main) {
  await emit('nyc-bethesda-terrace', 'Bethesda Terrace', 0.72, plaza)
  await emit('nyc-bethesda-terrace-mall', 'Bethesda Terrace, Mall level', 0.12, mall)
  const r1 = (v: number) => Math.round(v * 100) / 100
  const rect = (x0: number, x1: number, y0: number, y1: number) => [[r1(x0), r1(-y1)], [r1(x1), r1(-y1)], [r1(x1), r1(-y0)], [r1(x0), r1(-y0)]]
  console.log('openings', JSON.stringify([rect(X0 - 10.9, X0 + 10.9, YB + 0.15, OPEN_Y), rect(X0 - GW, X0 + GW, WS, WN + 0.9)]))
}
