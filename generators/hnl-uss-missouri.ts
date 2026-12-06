/**
 * USS Missouri (BB-63), Battleship Missouri Memorial, Pier Foxtrot 5, Ford
 * Island, Pearl Harbor, Honolulu (Iowa class, launched 1944; museum ship
 * here since 1999; NRHP 71000877) — original procedural geometry, CC0-1.0,
 * no textures.
 * bun generators/hnl-uss-missouri.ts   (writes the low and the detail GLB)
 *
 * Map frame: x, y, z up, metres, built turned to the ship: catalog bearing
 * 51.0, so model +y runs to the bow (north-east, toward the Arizona
 * Memorial) and model +x is the starboard side (south-east, the harbour);
 * Pier F5 is along the port side (-x). Anchor = centroid of the OSM outline
 * way/165627410 (building=ship): -157.9534925, 21.3620380. The outline's
 * long axis runs at 52.0 / 232.0 degrees; the lidar hull lies about 1
 * degree further anticlockwise, so 51.0 is used.
 *
 * What makes it recognisable: the long haze-grey hull with its high, fine
 * bow and sheer falling aft, the teak deck; the three triple 16-inch
 * turrets, two forward (No. 2 superfiring over No. 1) and one aft, guns
 * slightly elevated; the stepped superstructure with the tall forward tower
 * and its main-battery director, the fire-control top and the lattice
 * radar mast over it, the two capped funnels, the after director and the
 * short after mast; the twin 5-inch mounts down both sides of the 01 level;
 * the white Phalanx domes; the white awning over the fantail.
 *
 * Evidence
 * - OSM way/165627410 "USS Missouri", building=ship, ref BB-63, no height:
 *   272.3 m long, 33.3 m beam; its half-breadths are the hull plan here
 *   (made symmetric). No building:part ways on the ship; the other OSM
 *   buildings nearby are on the pier and are not covered.
 * - Published: length 887 ft 3 in (270.4 m), beam 108 ft 2 in (33.0 m);
 *   Wikipedia "USS Missouri (BB-63)" and "Iowa-class battleship".
 * - Lidar: USGS 3DEP USGS_LPC_HI_Oahu_2012_LAS_2015 (2012-13 flight; the
 *   ship was at Pier F5 then; HI_NOAAMauiOahu_2_B20 has no points here), 1 m
 *   grid read in this frame, heights above the water (0.2 m above
 *   ground_min). Measured: deck 15.3 m at the stem, 14.3 at y 140, 12.3 at
 *   125, 10.0 at 100, 9.2 at 85, about 8.5 amidships, 6.6-7.0 aft; hull
 *   from y +151 to -121 (matches OSM); turret roofs No. 1 12.6 m
 *   (centre y 75), No. 2 15.0 m (y 51, right in front of the
 *   superstructure, whose front is at y 41), No. 3 11.7 m (y -50, facing
 *   aft, just aft of the after superstructure at y -36), each about 13 m
 *   wide, guns rising toward the muzzles (elevated about 10 degrees);
 *   bridge front at y 40 to about 21 m; the tower 34 m at x +-4 over y
 *   18-26, the Mk 38 director 41.6 m (y 16-22) with its rangefinder arms
 *   +-7.5 m, the fire-control top 46 m (y 12); mast top 56 m (y 8); the
 *   forward funnel about 30 m (y -12), the after funnel about 25.5 m (y
 *   -22), after director 24.8 m (y -32); the 5-inch mounts about 13.5-14 m
 *   on both sides; a surface at 16 m on the starboard side at y -4 to +4
 *   (the amidships tent); the awning over the fantail 13.6 m on the centre
 *   line falling to 10.5 m at the sides, y -79 to -105.
 * - Estimated from the photos against those heights: tier widths and
 *   heights of the superstructure, the turret shape (rear 13 m, face 10 m,
 *   sloped face), barrel lengths 17.5 m, mount spacing, funnel plans, mast
 *   legs and yard.
 * - Colours: hull and superstructure haze grey (photos about #8a9096),
 *   drawn #9aa1a7; the teak deck weathered tan, drawn #a99073; funnel caps
 *   and boot-topping black, drawn charcoal #4a4f57; awning and Phalanx
 *   domes white.
 *
 * Photos (all evidence):
 *  - USS Missouri Memorial, Pearl Harbor, Honolulu (503633) (19915533274)
 *    and (503634) (20351454689), Robert Linsdell, CC BY 2.0 (starboard bow,
 *    from the harbour)
 *    https://commons.wikimedia.org/wiki/File:USS_Missouri_Memorial,_Pearl_Harbor,_Honolulu_(503633)_(19915533274).jpg
 *    https://commons.wikimedia.org/wiki/File:USS_Missouri_Memorial,_Pearl_Harbor,_Honolulu_(503634)_(20351454689).jpg
 *  - USS Missouri in Pearl Harbor (54015724574), Frank Kovalchek, CC BY 2.0
 *    https://commons.wikimedia.org/wiki/File:USS_Missouri_in_Pearl_Harbor_(54015724574).jpg
 *  - USS Missouri watching over USS Arizona - Pearl Harbor, Justin Brockie,
 *    CC BY 2.0 (from the mast, looking forward over the turrets)
 *    https://commons.wikimedia.org/wiki/File:USS_Missouri_watching_over_USS_Arizona_-_Pearl_Harbor.jpg
 *  - USS Missouri. Pearl Harbor. (52502825041) and (53117345996), Bernard
 *    Spragg, public domain (turrets and tower from the deck)
 *    https://commons.wikimedia.org/wiki/File:USS_Missouri._Pearl_Harbor._(52502825041).jpg
 *    https://commons.wikimedia.org/wiki/File:USS_Missouri._Pearl_Harbor._(53117345996).jpg
 *  - USS Missouri in Pearl Harbor, Oahu Hawaii.JPG, Wigglefoot, CC BY-SA 4.0
 *    (port side from the pier)
 *    https://commons.wikimedia.org/wiki/File:USS_Missouri_in_Pearl_Harbor,_Oahu_Hawaii.JPG
 *  - USS Missouri, Pearl Harbor, Oahu.jpg, Reweaver33, CC BY-SA 4.0 (bow on)
 *    https://commons.wikimedia.org/wiki/File:USS_Missouri,_Pearl_Harbor,_Oahu.jpg
 *  No look-only sources. No commercial imagery.
 *
 * Water and elevation: the ship floats; y = 0 is the waterline and the hull
 * is drawn only above it. The water is not modelled. Mapterhorn here is a
 * smooth ramp from the pier (about 2 m) down to the harbour (0 m) across the
 * footprint, so the map puts y = 0 on its lowest point, the water on the
 * starboard side, and the port side of the hull meets the ramp. elevation 0
 * (nothing under the ship for the map to draw; the waterline is the base).
 *
 * Low model: hull with boot-topping, knuckle and flared clipper bow, teak
 * deck, the white "63" on both bows, anchors; the three turrets with
 * barbettes, guns, gun-port covers and rangefinder hoods; the 01-03
 * levels; the forward tower in six narrowing tiers with three stepped
 * bridge wings and bridge windows, the Mk 37 director on the bridge, the
 * Mk 38 director with its rangefinder arms and the fire-control top at the
 * head; the lattice mast (four legs, bracing, platforms, two yards, radar,
 * topmast); raked funnels with caps; the after structure, director and
 * tripod mast; ten 5-inch twin mounts with barrels; box launchers; four
 * Phalanx mounts; the amidships tent and the fantail awning on posts; the
 * stern crane.
 * Detail model adds: denser mast bracing, the deck lifelines as a rail on
 * posts, wing rails, radar ribs, rounder guns and mounts.
 *
 * Left out: radar and antenna detail, boats, flags
 * and dressing lines (the lidar's ridge along the centre line fore and aft
 * is the dressing lines), the gangways and the pier.
 *
 * Doubts: the amidships tent is placed from Linsdell 503633 and the 16 m
 * lidar surface; its size is estimated. The superstructure's tiers are simplified from photos taken from
 * the bow quarters and the lidar; the 5-inch mount positions are evenly
 * spaced; the fantail awning has been there in every photo since about 2010
 * and in the 2012 lidar but is a removable structure.
 */
import { Part, writeGlb, type V3 } from './mesh'
import { PALETTE, finish } from './palette'
import { walls, cap, lathe, chamfer, type XY } from './chi-aon-center'

const ID = 'hnl-uss-missouri'
const ANCHOR: [number, number] = [21.362038, -157.9534925]
const BEARING = 51.0

/** Deck half-breadth stations from OSM (y forward, half width). */
const ST: [number, number][] = [
  [151.3, 0.3], [150.5, 1.8], [149, 2.9], [140, 3.9], [130, 4.7], [119, 5.5], [110, 6.5], [103, 7.6], [94, 9.2], [84, 10.7], [74, 12.2],
  [63, 13.8], [54, 14.8], [42, 15.6], [31, 16.0], [10, 16.5], [-8.5, 16.6], [-30, 16.6], [-54, 16.5], [-65, 16.2], [-75, 15.6], [-82, 14.9],
  [-89, 13.8], [-95, 12.6], [-101, 11.1], [-106, 9.7], [-110.6, 8.2], [-114, 6.8], [-116, 5.8], [-118.5, 4.4], [-120, 3.0], [-120.8, 1.6], [-121, 0.2],
]
/** Deck height above the waterline (lidar). */
const DK: [number, number][] = [[151.3, 15.3], [140, 14.3], [125, 12.3], [100, 10.0], [85, 9.2], [60, 8.6], [20, 8.0], [-30, 7.2], [-60, 6.7], [-121, 6.6]]
const interp = (t: [number, number][], y: number) => {
  for (let i = 0; i < t.length - 1; i++) {
    const [y0, v0] = t[i], [y1, v1] = t[i + 1]
    if (y <= y0 && y >= y1) return v0 + ((v1 - v0) * (y - y0)) / (y1 - y0)
  }
  return y > t[0][0] ? t[0][1] : t[t.length - 1][1]
}
const deck = (y: number) => interp(DK, y)
const half = (y: number) => interp(ST, y)

type Mat = { grey: Part; teak: Part; dark: Part; win: Part; white: Part }

function face(p: Part, pts: V3[], n: V3) {
  let gx = 0, gy = 0, gz = 0
  for (let i = 0; i < pts.length; i++) {
    const a = pts[i], b = pts[(i + 1) % pts.length]
    gx += (a[1] - b[1]) * (a[2] + b[2]); gy += (a[2] - b[2]) * (a[0] + b[0]); gz += (a[0] - b[0]) * (a[1] + b[1])
  }
  const q = gx * n[0] + gy * n[1] + gz * n[2] >= 0 ? pts : [...pts].reverse()
  for (let i = 1; i < q.length - 1; i++) p.tri(q[0], q[i], q[i + 1])
}
function box(p: Part, x0: number, x1: number, y0: number, y1: number, z0: number, z1: number, skip = 'b') {
  if (!skip.includes('t')) face(p, [[x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1]], [0, 0, 1])
  if (!skip.includes('b')) face(p, [[x0, y0, z0], [x1, y0, z0], [x1, y1, z0], [x0, y1, z0]], [0, 0, -1])
  face(p, [[x0, y0, z0], [x1, y0, z0], [x1, y0, z1], [x0, y0, z1]], [0, -1, 0])
  face(p, [[x0, y1, z0], [x1, y1, z0], [x1, y1, z1], [x0, y1, z1]], [0, 1, 0])
  face(p, [[x0, y0, z0], [x0, y1, z0], [x0, y1, z1], [x0, y0, z1]], [-1, 0, 0])
  face(p, [[x1, y0, z0], [x1, y1, z0], [x1, y1, z1], [x1, y0, z1]], [1, 0, 0])
}
/** A block with chamfered vertical corners. */
function block(p: Part, x: number, y0: number, y1: number, z0: number, z1: number, ch = 0.8, top: Part = p) {
  const r = chamfer([[-x, y0], [x, y0], [x, y1], [-x, y1]], ch)
  walls(p, r, z0, z1); cap(top, r, z1)
}
/** A tapered tube from a to b (radii r0, r1), capped at b. */
function tube(p: Part, a: V3, b: V3, r0: number, r1: number, seg = 8) {
  const d: V3 = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], L = Math.hypot(...d)
  const w: V3 = [d[0] / L, d[1] / L, d[2] / L]
  let u: V3 = Math.abs(w[2]) < 0.9 ? [w[1], -w[0], 0] : [1, 0, 0]
  const ul = Math.hypot(...u); u = [u[0] / ul, u[1] / ul, u[2] / ul]
  const v: V3 = [w[1] * u[2] - w[2] * u[1], w[2] * u[0] - w[0] * u[2], w[0] * u[1] - w[1] * u[0]]
  const ring = (c: V3, r: number) => Array.from({ length: seg }, (_, i) => {
    const t = (2 * Math.PI * i) / seg, cs = Math.cos(t), sn = Math.sin(t)
    return [c[0] + r * (u[0] * cs + v[0] * sn), c[1] + r * (u[1] * cs + v[1] * sn), c[2] + r * (u[2] * cs + v[2] * sn)] as V3
  })
  const A = ring(a, r0), B = ring(b, r1)
  for (let i = 0; i < seg; i++) {
    const j = (i + 1) % seg
    const nm: V3 = [(A[i][0] + A[j][0]) / 2 - a[0], (A[i][1] + A[j][1]) / 2 - a[1], (A[i][2] + A[j][2]) / 2 - a[2]]
    face(p, [A[i], A[j], B[j], B[i]], nm)
  }
  face(p, B, w)
}

// ---- turrets ---------------------------------------------------------------
function turret(m: Mat, yc: number, z0: number, z1: number, dir: number, det: boolean) {
  const P = (u: number, v: number, z: number): V3 => [v, yc + u * dir, z]
  const deckZ = deck(yc)
  // barbette
  lathe(m.grey, 0, yc, [[6.0, deckZ - 0.2], [6.0, z0]], det ? 20 : 14)
  const bot: [number, number][] = [[-9.5, -6.5], [6, -5.0], [6, 5.0], [-9.5, 6.5]]
  const tp: [number, number][] = [[-9.2, -6.2], [4.6, -4.6], [4.6, 4.6], [-9.2, 6.2]]
  for (let i = 0; i < 4; i++) {
    const j = (i + 1) % 4
    const a = P(bot[i][0], bot[i][1], z0), b = P(bot[j][0], bot[j][1], z0), c = P(tp[j][0], tp[j][1], z1), d = P(tp[i][0], tp[i][1], z1)
    const mu = (bot[i][0] + bot[j][0]) / 2 + 2, mv = (bot[i][1] + bot[j][1]) / 2
    face(m.grey, [a, b, c, d], [mv, mu * dir * 0.2 + (i === 1 ? dir : i === 3 ? -dir : 0), 0.15])
  }
  face(m.grey, tp.map(([u, v]) => P(u, v, z1)), [0, 0, 1])
  face(m.grey, bot.map(([u, v]) => P(u, v, z0)), [0, 0, -1])
  // guns, elevated 10 degrees
  const el = (10 * Math.PI) / 180, L = 17.5, zp = z0 + 1.7
  for (const v of [-2.6, 0, 2.6]) {
    const a = P(5.2, v, zp), b = P(5.2 + L * Math.cos(el), v, zp + L * Math.sin(el))
    tube(m.grey, a, b, 0.62, 0.42, det ? 10 : 6)
    tube(m.dark, P(4.4, v, zp), P(6.6, v, zp + 0.39), 0.95, 0.8, det ? 10 : 6) // the black gun-port bloomer
  }
  {
    // rangefinder hoods at the rear sides
    for (const s of [-1, 1]) {
      const a = P(-7.5, s * 6.1, z1 - 1.2), b = P(-7.5, s * 7.4, z1 - 1.2)
      tube(m.grey, a, b, 0.6, 0.6, det ? 8 : 5)
    }
  }
}

let hullX = (y: number, z: number) => half(y)
/** Seven-segment white numerals "63" on both bows, standing just off the hull. */
function hullNumber(p: Part) {
  const segs: Record<string, [number, number, number, number][]> = {
    // u0, v0, u1, v1 in a 2.4 x 4.2 cell
    a: [[0, 4.35, 2.9, 5.0]], b: [[2.25, 2.5, 2.9, 5.0]], c: [[2.25, 0, 2.9, 2.5]], d: [[0, 0, 2.9, 0.65]],
    e: [[0, 0, 0.65, 2.5]], f: [[0, 2.5, 0.65, 5.0]], g: [[0, 2.18, 2.9, 2.82]],
  }
  const digits = ['afgedc', 'abgcd']
  for (const s of [-1, 1]) {
    // reading left to right: on the starboard side (+x) the bow is to the right
    const dirU = s > 0 ? 1 : -1
    const yStart = s > 0 ? 132.0 : 139.7
    digits.forEach((dg, i) => {
      for (const ch of dg) for (const [u0, v0, u1, v1] of segs[ch]) {
        const ya = yStart + dirU * (i * 3.9 + u0), yb = yStart + dirU * (i * 3.9 + u1)
        const z0 = 7.4 + v0, z1 = 7.4 + v1
        const X = (y: number, z: number) => s * (hullX(y, z) + 0.3)
        face(p, [[X(ya, z0), ya, z0], [X(yb, z0), yb, z0], [X(yb, z1), yb, z1], [X(ya, z1), ya, z1]], [s, 0, 0])
      }
    })
  }
}

function build(det: boolean): Mat {
  const m: Mat = { grey: new Part(), teak: new Part(), dark: new Part(), win: new Part(), white: new Part() }
  const G = m.grey

  // ---- hull: stations, boot-topping, sides, deck. Each station has a
  // waterline point, a knuckle point and the deck edge: forward the hull
  // flares out from a fine waterline to the wide deck, and the stem rakes
  // forward as it rises (a clipper bow).
  const ys = ST.map((s) => s[0])
  const wlY = (y: number) => (y > 122 ? y - (y - 122) * 0.33 : y < -95 ? -95 + (y + 95) * 0.85 : y)
  const wlW = (y: number) => half(y) * (y > 50 ? Math.max(0.12, 1 - (0.5 * (y - 50)) / 101) : 1)
  const knZ = (y: number) => deck(y) * 0.55
  const knW = (y: number) => wlW(y) + (half(y) - wlW(y)) * 0.6
  const knY = (y: number) => wlY(y) + (y - wlY(y)) * 0.6
  hullX = (y: number, z: number) => {
    const k = knZ(y)
    return z <= k ? wlW(y) + ((knW(y) - wlW(y)) * z) / k : knW(y) + ((half(y) - knW(y)) * (z - k)) / (deck(y) - k)
  }
  const BT = 0.6
  for (let i = 0; i < ys.length - 1; i++) {
    const ya = ys[i], yb = ys[i + 1]
    for (const s of [-1, 1]) {
      const W = (y: number): V3 => [s * wlW(y), wlY(y), 0]
      const K = (y: number): V3 => [s * knW(y), knY(y), knZ(y)]
      const D = (y: number): V3 => [s * half(y), y, deck(y)]
      const lerp3 = (p: V3, q: V3, t: number): V3 => [p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t, p[2] + (q[2] - p[2]) * t]
      const A1 = lerp3(W(ya), K(ya), BT / knZ(ya)), B1 = lerp3(W(yb), K(yb), BT / knZ(yb))
      const nm: V3 = [s, (ya + yb) / 2 > 100 ? 0.3 : (ya + yb) / 2 < -100 ? -0.3 : 0, 0]
      face(m.dark, [W(ya), W(yb), B1, A1], nm)
      face(G, [A1, B1, K(yb), K(ya)], [nm[0], nm[1], -0.1])
      face(G, [K(ya), K(yb), D(yb), D(ya)], [nm[0], nm[1], 0.15])
    }
    face(m.teak, [[-half(ya), ya, deck(ya)], [half(ya), ya, deck(ya)], [half(yb), yb, deck(yb)], [-half(yb), yb, deck(yb)]], [0, 0, 1])
  }
  // the stem: close the narrow bow between the two sides
  {
    const y = ys[0]
    face(G, [[-wlW(y), wlY(y), 0], [wlW(y), wlY(y), 0], [half(y), y, deck(y)], [-half(y), y, deck(y)]], [0, 1, 0.3])
  }
  // a deck-edge strake (bulwark) over the bow
  for (let i = 0; i < ys.length - 1 && ys[i + 1] >= 100; i++) {
    const ya = ys[i], yb = ys[i + 1]
    for (const s of [-1, 1]) face(G, [[s * half(ya), ya, deck(ya)], [s * half(yb), yb, deck(yb)], [s * half(yb), yb, deck(yb) + 0.9], [s * half(ya), ya, deck(ya) + 0.9]], [s, 0, 0])
  }
  // the white hull number 63 on both bows
  hullNumber(m.white)
  // anchors in the hawse pipes, forward of the number
  for (const s of [-1, 1]) {
    const y = 145.5, z0 = 9.6, z1 = 12.0, X = (z: number) => s * (hullX(y, z) + 0.25)
    face(m.dark, [[X(z0), y - 1.0, z0], [X(z0), y + 1.0, z0], [X(z1), y + 0.8, z1], [X(z1), y - 0.8, z1]], [s, 0, 0])
  }
  if (det) {
    // lifelines along the deck edge: a rail on posts
    for (let i = 0; i < ys.length - 1; i++) {
      const ya = ys[i], yb = ys[i + 1]
      for (const s of [-1, 1]) {
        const xa = s * (half(ya) - 0.15), xb = s * (half(yb) - 0.15)
        const za = deck(ya) + 1.0, zb = deck(yb) + 1.0
        face(m.grey, [[xa, ya, za], [xb, yb, zb], [xb, yb, zb + 0.08], [xa, ya, za + 0.08]], [s, 0, 0])
        face(m.grey, [[xa, ya, za], [xb, yb, zb], [xb, yb, zb + 0.08], [xa, ya, za + 0.08]], [-s, 0, 0])
        const n = Math.max(1, Math.round(Math.abs(ya - yb) / 3))
        for (let k = 0; k < n; k++) {
          const t = k / n, y = ya + (yb - ya) * t, x = xa + (xb - xa) * t, z = deck(y)
          box(m.grey, x - 0.04, x + 0.04, y - 0.04, y + 0.04, z, z + 1.0, 'tb')
        }
      }
    }
  }

  // ---- turrets (lidar: No. 1 roof 12.6 m centred y 75; No. 2 roof 15.0 m
  // centred y 51, right in front of the superstructure; No. 3 roof 11.7 m
  // centred y -50, facing aft, just aft of the after superstructure)
  turret(m, 75, 9.2, 12.6, 1, det)
  turret(m, 51, 11.6, 15.0, 1, det)
  turret(m, -50, 8.2, 11.7, -1, det)

  // ---- superstructure: 01 to 03 levels
  block(G, 12.5, -36, 41, deck(0) - 0.5, 11.0, 1.5) // 01 level
  block(G, 8.5, -33, 40, 11.0, 14.5, 1.2) // 02
  block(G, 7.0, -30, 40, 14.5, 17.5, 1.0) // 03
  // ---- the forward tower, narrowing tier by tier (lidar: bridge front at
  // y 40 to about 21 m; 34 m at x +-4 over y 18-26; 41.6 m at the main
  // director, its rangefinder arms +-7.5 m at y 16; 46 m at the top, y 12)
  const tiers: [number, number, number, number, number, number][] = [
    // half width, y0, y1, z0, z1, chamfer
    [6.2, 14, 40, 17.5, 20.8, 1.2], // conning tower and navigation bridge
    [5.2, 13, 37, 20.8, 24.0, 1.0], // flag bridge
    [4.4, 13, 34, 24.0, 27.4, 0.9], // pilot house level
    [3.8, 12, 27, 27.4, 31.0, 0.8],
    [3.2, 12, 25, 31.0, 34.6, 0.7],
    [2.5, 11.5, 22, 34.6, 38.2, 0.6],
  ]
  for (const [w, y0, y1, z0, z1, c] of tiers) block(G, w, y0, y1, z0, z1, c)
  // stepped bridge wings, open platforms on thin brackets
  for (const [w, y0, y1, z] of [[9.6, 32, 38, 20.8], [8.0, 28, 34, 24.0], [6.6, 25, 31, 27.4]] as number[][]) {
    box(G, -w, w, y0, y1, z - 0.35, z, 'b')
    if (det) for (const s of [-1, 1]) box(G, s * w - 0.06, s * w + 0.06, y0, y1, z, z + 1.0, 'tb') // wing rails
  }
  // bridge windows: a band on each of the three bridge levels
  for (const [w, yf, ya, z0] of [[6.2, 40, 18, 19.0], [5.2, 37, 16, 22.2], [4.4, 34, 15, 25.6]] as number[][]) {
    const o = 0.05, z1 = z0 + 1.1
    face(m.win, [[-w + 1.2, yf + o, z0], [w - 1.2, yf + o, z0], [w - 1.2, yf + o, z1], [-w + 1.2, yf + o, z1]], [0, 1, 0])
    for (const s of [-1, 1]) face(m.win, [[s * (w + o), ya, z0], [s * (w + o), yf - 1.2, z0], [s * (w + o), yf - 1.2, z1], [s * (w + o), ya, z1]], [s, 0, 0])
  }
  // Mk 37 secondary director on top of the bridge levels
  lathe(G, 0, 30.2, [[1.7, 27.4], [1.7, 29.0]], det ? 12 : 8)
  block(G, 2.2, 28.0, 32.6, 29.0, 31.6, 0.6)
  box(G, -4.2, 4.2, 29.8, 30.6, 30.2, 31.0) // rangefinder
  // Mk 38 main-battery director at the head of the tower
  lathe(G, 0, 18.5, [[1.8, 38.2], [1.8, 39.0]], det ? 12 : 8)
  block(G, 2.3, 15.8, 21.8, 39.0, 41.6, 0.6)
  box(G, -7.5, 7.5, 16.2, 17.2, 40.3, 41.3) // its rangefinder arms
  // the fire-control top behind it
  block(G, 2.2, 9.8, 15.6, 38.2, 44.6, 0.6)
  box(G, -2.9, 2.9, 9.4, 16.0, 43.0, 43.4) // platform
  block(G, 1.7, 10.8, 14.6, 44.6, 46.2, 0.5) // the Mk 40 director on top
  // funnels with black caps (lidar: forward about 30 m at y -12, after
  // about 25.5 m at y -22; both well below the tower)
  for (const [y0, y1, zt] of [[-14, -2, 29.4], [-25.5, -17.5, 24.6]] as [number, number, number][]) {
    const r = chamfer([[-3.4, y0], [3.4, y0], [3.4, y1], [-3.4, y1]], 1.7)
    const rt = chamfer([[-3.0, y0 - 0.8], [3.0, y0 - 0.8], [3.0, y1 - 1.6], [-3.0, y1 - 1.6]], 1.5) // raked aft
    walls(G, r, 17.5, zt, rt)
    walls(m.dark, rt, zt, zt + 1.2)
    cap(m.dark, rt, zt + 1.2)
  }
  // after structure and director
  block(G, 5.0, -35, -26, 17.5, 21.0, 0.8)
  lathe(G, 0, -31, [[1.6, 21.0], [1.6, 22.4]], det ? 12 : 8)
  block(G, 2.2, -33.4, -28.6, 22.4, 24.8, 0.6)
  box(G, -4.6, 4.6, -31.4, -30.6, 23.4, 24.2)
  // 5-inch twin mounts down both sides: a mount with a sloped face, a flat
  // roof and two barrels
  for (const y of [34, 22, 10, -2, -14]) for (const s of [-1, 1]) {
    const x = s * 10.3, z0 = 11.0, z1 = 13.8
    const base: XY[] = chamfer([[x - 2.1, y - 3.0], [x + 2.1, y - 3.0], [x + 2.1, y + 2.0], [x - 2.1, y + 2.0]], 0.7)
    const roof: XY[] = chamfer([[x - 1.8, y - 2.8], [x + 1.8, y - 2.8], [x + 1.8, y + 0.6], [x - 1.8, y + 0.6]], 0.6)
    walls(G, base, z0, z1, roof); cap(G, roof, z1)
    for (const dx of [-0.7, 0.7]) tube(G, [x + dx, y + 1.6, 12.4], [x + dx, y + 7.2, 12.9], 0.17, 0.14, det ? 6 : 4)
  }
  // Phalanx mounts: two by the tower, two aft
  for (const [x, y, z] of [[-7.0, 16, 21.6], [7.0, 16, 21.6], [-5.6, -27, 22.4], [5.6, -27, 22.4]] as V3[]) {
    box(G, x - 1.0, x + 1.0, y - 1.0, y + 1.0, z - 1.6, z, 'b')
    lathe(m.white, x, y, [[0.85, z], [0.85, z + 1.0], [0.6, z + 1.7], [0, z + 2.0]], det ? 10 : 6)
  }

  // ---- the lattice mast over the tower to 56 m
  const MB = 34.6, MT = 52, MP = 56
  block(G, 3.0, 3, 11.5, 17.5, MB, 0.6) // the tower trunk the mast stands on
  {
    const legsB: V3[] = [[-3.0, 2.6, MB], [3.0, 2.6, MB], [3.0, 10.6, MB], [-3.0, 10.6, MB]]
    const legsT: V3[] = [[-0.6, 6.2, MT], [0.6, 6.2, MT], [0.6, 7.6, MT], [-0.6, 7.6, MT]]
    for (let i = 0; i < 4; i++) tube(G, legsB[i], legsT[i], det ? 0.28 : 0.4, det ? 0.16 : 0.25, det ? 6 : 4)
    const at = (i: number, t: number): V3 => [legsB[i][0] + (legsT[i][0] - legsB[i][0]) * t, legsB[i][1] + (legsT[i][1] - legsB[i][1]) * t, MB + (MT - MB) * t]
    const nk = det ? 5 : 3
    for (let k = 0; k < nk; k++) for (let i = 0; i < 4; i++) {
      const j = (i + 1) % 4
      tube(G, at(i, k / nk), at(j, (k + 1) / nk), det ? 0.1 : 0.16, det ? 0.1 : 0.16, 4)
      if (det) tube(G, at(j, k / nk), at(i, (k + 1) / nk), 0.08, 0.08, 4)
    }
    // platforms on the mast
    for (const t of [0.35, 0.68]) {
      const c = at(0, t), d = at(2, t)
      box(G, c[0] - 0.8, d[0] + 0.8, c[1] - 0.8, d[1] + 0.8, c[2] - 0.15, c[2] + 0.15)
    }
  }
  lathe(G, 0, 6.9, [[0.3, MT], [0.12, MP]], 6) // topmast
  box(G, -7.5, 7.5, 6.2, 7.2, 47.0, 47.4) // the main yard
  box(G, -4.5, 4.5, 6.4, 7.0, 50.6, 50.9) // the upper yard
  box(G, -3.0, 3.0, 4.4, 5.2, 48.2, 50.6) // air-search radar
  if (det) for (let k = 0; k < 6; k++) box(G, -3.0 + k * 1.2 - 0.05, -3.0 + k * 1.2 + 0.05, 4.3, 5.3, 48.2, 50.6, 'b')
  // the after mast
  for (const [x, y] of [[-1.4, -25], [1.4, -25], [0, -22.0]]) tube(G, [x, y, 24.6], [0, -23.8, 32.5], det ? 0.15 : 0.22, 0.1, 4)
  lathe(G, 0, -23.8, [[0.1, 32.5], [0.06, 35]], 4)
  box(G, -3.4, 3.4, -24.2, -23.4, 30.4, 30.7)
  // armoured box launchers by the after funnel
  for (const s of [-1, 1]) for (const y of [-11, -16]) box(G, s * 5.6 - 1.3, s * 5.6 + 1.3, y - 2.2, y + 2.2, 17.5, 19.4)

  // ---- the white tent amidships on the starboard side (Linsdell 503633;
  // the 2012 lidar shows a surface at 16 m here)
  {
    const x0 = 12.5, x1 = 16.3, y0 = -8, y1 = 6, ze = 14.6, zr = 16.2, xr = (x0 + x1) / 2
    for (const [xa, xb] of [[x0, xr], [xr, x1]]) {
      const za = xa === x0 ? ze : zr, zb = xb === x1 ? ze : zr
      const nm: V3 = [-(zb - za), 0, xb - xa]
      face(m.white, [[xa, y0, za], [xb, y0, zb], [xb, y1, zb], [xa, y1, za]], nm)
      face(m.white, [[xa, y0, za - 0.05], [xb, y0, zb - 0.05], [xb, y1, zb - 0.05], [xa, y1, za - 0.05]], [-nm[0], 0, -nm[2]])
    }
    // walled down to the deck, its inner edge against the 01 level, so it
    // stands on the ship instead of hanging in the air
    for (const [y, ny] of [[y0, -1], [y1, 1]] as [number, number][]) face(m.white, [[x0, y, deck(y)], [x1, y, deck(y)], [x1, y, ze], [xr, y, zr], [x0, y, ze]], [0, ny, 0])
    face(m.white, [[x1, y0, deck(y0)], [x1, y1, deck(y1)], [x1, y1, ze], [x1, y0, ze]], [1, 0, 0])
  }

  // ---- the white awning over the fantail: a shallow barrel vault on posts
  {
    const y0 = -105, y1 = -79, X = 13.5, zr = 13.6, ze = 10.5, n = det ? 10 : 6
    const prof: [number, number][] = Array.from({ length: n + 1 }, (_, i) => {
      const t = -1 + (2 * i) / n
      return [X * t, ze + (zr - ze) * (1 - t * t)]
    })
    for (let i = 0; i < n; i++) {
      const [xa, za] = prof[i], [xb, zb] = prof[i + 1]
      const nm: V3 = [-(zb - za), 0, xb - xa]
      face(m.white, [[xa, y0, za], [xb, y0, zb], [xb, y1, zb], [xa, y1, za]], nm)
      face(m.white, [[xa, y0, za - 0.05], [xb, y0, zb - 0.05], [xb, y1, zb - 0.05], [xa, y1, za - 0.05]], [-nm[0], 0, -nm[2]])
    }
    for (const s of [-1, 1]) for (let k = 0; k <= 4; k++) {
      const y = y0 + ((y1 - y0) * k) / 4
      box(m.white, s * X - 0.08, s * X + 0.08, y - 0.08, y + 0.08, deck(y), ze, 'tb')
    }
    // the stern crane
    {
      lathe(G, 0, -111, [[0.6, deck(-111)], [0.5, 11.5]], 8)
      tube(G, [0, -111, 11.0], [0, -119, 13.4], 0.25, 0.15, 6)
    }
  }
  return m
}

// ---- write ----------------------------------------------------------------
const flood = (p: V3, n: V3) => (n[2] > 0.8 ? 0.2 : p[2] > 9 ? 0.6 : 0.35)
function save(det: boolean) {
  const m = build(det)
  const parts = [
    { part: m.grey, material: { ...finish('haze-grey', 0x9aa1a7), floodlight: flood } },
    { part: m.teak, material: finish('teak', 0xa99073) },
    { part: m.dark, material: finish('boot-black', 0x4a4f57) },
    { part: m.win, material: PALETTE.window },
    { part: m.white, material: { ...finish('awning-white', 0xefede6), floodlight: () => 0.5 } },
  ].filter((x) => x.part.triangles > 0)
  const triangles = parts.reduce((s, x) => s + x.part.triangles, 0)
  console.log(parts.map((x) => `${x.material.name}:${x.part.triangles}`).join(' '))
  const glb = writeGlb('USS Missouri', parts, {
    license: 'CC0-1.0', frame: 'Y up, -Z north, +X east; metres; ground anchor', anchor: ANCHOR, bearing: BEARING, height: MAXH,
  })
  const [maxT, maxB] = det ? [40000, 1_500_000] : [6500, 250_000]
  if (triangles > maxT || glb.length > maxB) throw new Error(`${ID}${det ? ' detail' : ''}: budget exceeded: ${triangles} triangles / ${glb.length} bytes`)
  const out = new URL(`../models/${ID}${det ? '.detail' : ''}.glb`, import.meta.url).pathname
  Bun.write(out, glb)
  console.log(`${out}: ${triangles} triangles, ${glb.length} bytes`)
}
const MAXH = 56
if (import.meta.main) { save(false); save(true) }
