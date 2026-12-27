/**
 * Spectrum Center, Charlotte (Charlotte Hornets arena) — procedural,
 * CC0-1.0, no textures.  bun generators/spectrum-center.ts writes
 * models/spectrum-center.glb (low) and .detail.glb (detail) from one builder.
 *
 * Map frame: x across the arena, y along it, z up, metres. Placed at bearing
 * 45°, the Uptown grid: +y points north-east to 5th Street, -y south-west to
 * Trade Street, -x north-west to Brevard Street, +x south-east to Caldwell.
 * The origin is the centroid of the OSM outline (way/773909122); every plan
 * coordinate below is an OSM building:part in this frame.
 *
 * What makes it read as itself, from the photos:
 * - a round drum (a true circle, 69 m in radius, OSM and NAIP) of red brick
 *   with pale stone bands, broad window bands and a dark metal louvre band
 *   under a white roof edge;
 * - the high core roof: a white vault 68 m wide spanning the drum from
 *   Trade Street to 5th Street, 37 m at its ends and 44 m at mid-span, with
 *   dark louvre walls along its sides; the rest of the drum roof is white too;
 * - grey metal panel faces either side of the core's ends, each a sawtooth of
 *   three flat panels stepping about 2.5 m, with a tall glass slot in every
 *   step, and the tall dark tower beside the Caldwell-side one;
 * - the name signs, "Spectrum" and its blue arrow over "CENTER", high on the
 *   panel faces at both ends of the Trade Street front;
 * - on Trade Street, the brick face under the core with its tall green glass
 *   curtain, and the glass entrance box at the Brevard corner under a white
 *   roof slab;
 * - lower brick wings round the drum: 24 m along Brevard and Caldwell, a low
 *   podium on Caldwell and the 15–19 m blocks on 5th Street.
 *
 * Evidence
 * - OSM: outline way/773909122 and its building:parts (core 43 m, drum 35 m,
 *   wings 23 m, blocks 18, 14, 9 and 7 m, the 38 m tower).
 * - Measured, lidar (USGS 3DEP NC Phase 4 Mecklenburg 2016, 1 m) in this
 *   frame, less the 2 m from the lowest returns (a loading pit outside the
 *   outline) to the lowest ground under it: core 37 m at its ends to 44 m at
 *   mid-span and level across its width; drum roof 36–37 m; wings 24 m; 5th
 *   Street blocks 15 and 19 m; podiums 8–10 m; the tower 39 m.
 * - Measured, USGS NAIP: the drum is a circle; every roof is white.
 * - Published: opened 2005, Ellerbe Becket with Odell; about 19,000 seats.
 * - Measured, the same lidar by angle about the drum: each panel's start and
 *   end radius (72.0–73.2 m falling to 69.4–70.9 m) and its 32 m top.
 * - Measured on "Spectrum Center 2018", its camera solved against the lidar
 *   panel edges and the tower (about 3 px, 0.3 m): the Trade Street brick to
 *   31.5 m, its louvred bays, curtain, recessed glazing and stone courses,
 *   the slots' spandrels, the right-hand sign's place and size (8.9 m wide,
 *   Spectrum's baseline 28.8 m up).
 * - Photos (Wikimedia Commons): Matthew D. Britt, "Spectrum Center 2018"
 *   (CC BY 2.0, from Fahrenheit across Trade Street, the key view) and
 *   "Spectrum Center, Charlotte, NC" (CC BY 2.0, the Trade Street entrance
 *   at night, 2016); Mark Clifton, "CityLynx Streetcar 402 at Spectrum
 *   Center" (CC BY-SA 2.0, 2021: the sign's letters were traced from it);
 *   Ken Lund, "Time Warner Cable Arena, Home of the Charlotte Bobcats"
 *   (CC BY-SA 2.0, 2011, the Brevard-side panels and the screen); Kristain
 *   Baty, "CityLynx Gold Line Birney car 93 arriving" (CC BY-SA 2.0, 2016,
 *   the street arcade); Justin Ruckman, "CharlotteBobcatsArenaexterior08"
 *   (CC BY 2.0, the glass entrance box and shop front); HangingCurve,
 *   "TWCArena2012" (CC BY-SA 3.0); Tnbailey09, "TWCArena2015" (CC BY-SA 4.0,
 *   a panel face and its slots by day); John Ashley, "CharlotteBobcats-
 *   Arenasun" (CC BY 2.0) and James Willamor, "Second Ward" (CC BY-SA 3.0),
 *   from Caldwell. Mapillary street images (CC BY-SA 4.0) from 5th Street.
 *
 * Signs. STYLE.md letters famous signs only; the arena's own name signs are
 * lettered here as an exception the user asked for. Both have white letters
 * lit from behind and a blue arrow.
 * - Current: the name and logo are unchanged after the 2024–25 renovation
 *   (look-only: the arena's reopening photo, October 2025). The newest open
 *   photo of the outside signs is from 2021.
 * - The 324 sq ft video screen on the middle Brevard-side panel was still
 *   there in May 2026 (WSOC-TV, K 104.7). It is a blank cabinet: what it
 *   shows changes. In June 2026 the council allowed a 2,200 sq ft one in its
 *   place (rezoning 2026-022); no report or photo shows it up yet.
 * - Left out for want of an open photo: the 50 × 13.5 ft LED sign built over
 *   the Trade Street entrance in 2025 (arena release, 17 October 2025). It
 *   seems to stand where the entrance's own letters were in 2018, so those
 *   are left out too. No source mentions or shows a roof sign.
 *
 * Estimated: the left-hand sign's place on its panel (2016 night photo; size
 * and height as the right-hand one), the screen's place (2011 photo), the
 * slots' lean, the 5th Street brick (as Brevard and Caldwell; no photo shows
 * it), the glass box's roof slab. The lower wings' facades are brick with
 * window bands as photographed on Caldwell; Brevard's is seen only at night.
 * The blue light lines photographed inside the glass box from 2008 to 2018
 * are left out: no photo shows them since the renovation.
 */
import { Part, writeGlb, type V3 } from './mesh'
import { PALETTE, finish } from './palette'
import { Pen, strokes, type Pt } from './lettering'

type XY = [number, number]
let brick = new Part(), panel = new Part(), white = new Part(), louvre = new Part()
let win = new Part(), blue = new Part()

const unit = (v: V3): V3 => { const l = Math.hypot(...v) || 1; return [v[0] / l, v[1] / l, v[2] / l] }
const lerp2 = (a: XY, b: XY, t: number): XY => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]

/** Quad a-b-c-d, counter-clockwise seen from its front, with optional corner normals. */
function quadN(p: Part, a: V3, b: V3, c: V3, d: V3, n?: [V3, V3, V3, V3]) {
  p.tri(a, b, c, undefined, undefined, undefined, n && [n[0], n[1], n[2]])
  p.tri(a, c, d, undefined, undefined, undefined, n && [n[0], n[2], n[3]])
}

const area = (pts: XY[]) => pts.reduce((s, p, i) => { const q = pts[(i + 1) % pts.length]; return s + p[0] * q[1] - q[0] * p[1] }, 0) / 2
const ccw = (pts: XY[]) => (area(pts) < 0 ? [...pts].reverse() : pts)

/** Ear-clipping triangulation of a simple counter-clockwise polygon. */
function earcut(pts: XY[]): [number, number, number][] {
  const idx = pts.map((_, i) => i), out: [number, number, number][] = []
  const crossz = (a: XY, b: XY, c: XY) => (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0])
  const inside = (p: XY, a: XY, b: XY, c: XY) => crossz(a, b, p) > 0 && crossz(b, c, p) > 0 && crossz(c, a, p) > 0
  let guard = 0
  while (idx.length > 3 && guard++ < 10000) {
    let cut = false
    for (let k = 0; k < idx.length; k++) {
      const i0 = idx[(k + idx.length - 1) % idx.length], i1 = idx[k], i2 = idx[(k + 1) % idx.length]
      const a = pts[i0], b = pts[i1], c = pts[i2]
      if (crossz(a, b, c) <= 1e-9) continue
      if (idx.some(j => j !== i0 && j !== i1 && j !== i2 && inside(pts[j], a, b, c))) continue
      out.push([i0, i1, i2]); idx.splice(k, 1); cut = true; break
    }
    if (!cut) break
  }
  if (idx.length === 3) out.push([idx[0], idx[1], idx[2]])
  return out
}
function capPoly(p: Part, pts: XY[], z: number) {
  const q = ccw(pts)
  for (const [a, b, c] of earcut(q)) p.tri([q[a][0], q[a][1], z], [q[b][0], q[b][1], z], [q[c][0], q[c][1], z])
}
/** Douglas–Peucker on a closed ring: OSM's half-metre jogs only cost triangles. */
function simplify(pts: XY[], tol: number): XY[] {
  const dp = (a: number, b: number, ring: XY[], keep: boolean[]) => {
    let best = -1, bd = tol
    const [x1, y1] = ring[a], [x2, y2] = ring[b], L = Math.hypot(x2 - x1, y2 - y1) || 1
    for (let i = a + 1; i < b; i++) {
      const d = Math.abs((x2 - x1) * (y1 - ring[i][1]) - (x1 - ring[i][0]) * (y2 - y1)) / L
      if (d > bd) { bd = d; best = i }
    }
    if (best >= 0) { keep[best] = true; dp(a, best, ring, keep); dp(best, b, ring, keep) }
  }
  // Split at the two most distant vertices so the ring is two open chains.
  let i0 = 0, i1 = 0, dmax = -1
  pts.forEach((p, i) => pts.forEach((q, j) => { const d = Math.hypot(p[0] - q[0], p[1] - q[1]); if (d > dmax) { dmax = d; i0 = i; i1 = j } }))
  const [a, b] = [Math.min(i0, i1), Math.max(i0, i1)]
  const ring = [...pts, pts[0]], keep = ring.map((_, i) => i === a || i === b)
  dp(a, b, ring, keep); dp(b, pts.length, ring, keep)
  if (a > 0) dp(0, a, ring, keep)
  keep[0] = true
  return pts.filter((_, i) => keep[i])
}
function inside([x, y]: XY, poly: XY[]) {
  let c = false
  for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
    const [x1, y1] = poly[i], [x2, y2] = poly[j]
    if ((y1 > y) !== (y2 > y) && x < ((x2 - x1) * (y - y1)) / (y2 - y1) + x1) c = !c
  }
  return c
}

// ---------------------------------------------------------------------------
// The drum: a circle, centre and radius fitted to the OSM drum and core parts
// (every vertex within 0.3 m) and the NAIP roof.

const CX = -12, CY = -8, R = 69
const EAVE = 34.5, FASCIA = 36, ROOF = 36.4
const at = (deg: number, r = R): XY => [CX + r * Math.cos((deg * Math.PI) / 180), CY + r * Math.sin((deg * Math.PI) / 180)]

// The core spans x −46…22: on the circle, 240°–300° on Trade Street and
// 60°–120° on 5th Street. Grey panel faces flank it.
const PANELS: [number, number][] = [[202.5, 240], [300, 330], [30, 60], [120, 150]]
const ANG = Array.from({ length: 48 }, (_, k) => k * 7.5)
const isPanelAt = (d: number) => PANELS.some(([a, b]) => d > a && d < b)

// Each panel face is a sawtooth of flat metal panels (lidar): its left edge,
// seen from the street, stands about 2.5 m proud, its right edge meets the
// drum, and a tall glass slot fills the step to the next one.
// Start angle and radius, end angle and radius.
type Panel = { a0: number; r0: number; a1: number; r1: number; shop?: boolean }
const SAW: Panel[] = [
  // Brevard side of Trade Street: the first two stand over the glazed shop front.
  { a0: 206.9, r0: 72.4, a1: 216.5, r1: 69.7, shop: true },
  { a0: 217, r0: 72.5, a1: 228.4, r1: 69.8, shop: true },
  { a0: 229.3, r0: 72.4, a1: 239.3, r1: 69.5 },
  // Caldwell side of Trade Street, up to the dark tower.
  { a0: 296.3, r0: 72.3, a1: 306.3, r1: 69.6 },
  { a0: 306.9, r0: 72.5, a1: 317.3, r1: 69.7 },
  { a0: 317.9, r0: 72.2, a1: 328, r1: 69.6 },
  // 5th Street, both ends.
  { a0: 28.2, r0: 72.3, a1: 36.6, r1: 69.4 },
  { a0: 37.8, r0: 72.4, a1: 47.3, r1: 69.4 },
  { a0: 49.8, r0: 72.4, a1: 60, r1: 69.6 },
  { a0: 117, r0: 72.6, a1: 125.4, r1: 70.1 },
  { a0: 127.2, r0: 72.8, a1: 134.6, r1: 70.9 },
  { a0: 136, r0: 73.2, a1: 150, r1: 70.5 },
]
const SIGN_LEFT = SAW[0], SCREEN = SAW[1], SIGN_RIGHT = SAW[3]
const PANEL_TOP = 32

// ---------------------------------------------------------------------------
// The lower parts, from OSM, with their lidar heights.

type Block = { pts: XY[]; h: number; glassEnd?: boolean }
const BLOCKS: Block[] = [
  // Brevard wing (way/773909126); its south end is the glass entrance box.
  { h: 24, glassEnd: true, pts: [[-43.4,65.5],[-44.7,65.0],[-49.5,63.1],[-61.2,56.9],[-67.4,52.7],[-73.6,47.4],[-79.5,41.3],[-84.4,35.4],[-90.4,25.8],[-94.3,18.0],[-97.4,9.4],[-99.7,2.7],[-100.6,-4.8],[-100.7,-10.4],[-100.5,-15.3],[-100.0,-22.5],[-98.8,-30.1],[-97.2,-37.5],[-94.0,-46.9],[-74.5,-36.8],[-76.5,-32.5],[-78.7,-26.6],[-80.1,-20.6],[-80.9,-13.9],[-80.9,-2.5],[-79.6,5.2],[-78.0,12.0],[-75.1,19.9],[-72.4,25.2],[-69.3,30.6],[-66.6,34.4],[-61.5,40.5],[-57.6,44.2],[-46.7,51.6],[-43.7,53.7],[-43.7,58.6],[-42.1,58.7]] },
  // Caldwell wing (way/773909123).
  { h: 24, pts: [[21.8,61.0],[19.5,62.0],[18.5,58.3],[21.9,57.7],[21.8,52.8],[27.1,49.4],[32.9,44.9],[37.7,40.5],[42.7,34.6],[45.7,30.5],[50.5,21.5],[51.3,19.7],[53.2,13.8],[54.9,7.3],[56.0,1.3],[56.6,-3.3],[56.6,-6.7],[56.0,-16.6],[52.2,-28.9],[49.1,-35.6],[55.1,-38.9],[51.9,-44.7],[50.9,-44.1],[49.7,-46.2],[53.1,-48.1],[57.9,-50.5],[61.6,-42.9],[65.0,-31.9],[66.0,-27.5],[67.3,-17.7],[67.2,-8.7],[66.4,-1.6],[64.6,6.0],[62.1,14.6],[59.8,20.5],[57.2,25.8],[52.9,33.0],[47.2,41.0],[41.7,46.7],[38.0,50.2],[31.3,55.1],[27.8,57.3],[25.5,58.8],[24.7,59.2]] },
  // Caldwell podium (way/773909124).
  { h: 8, pts: [[61.6,-42.9],[66.3,-45.2],[89.0,-45.1],[89.0,-43.6],[89.6,-43.6],[89.6,-35.4],[89.7,-28.5],[101.9,-28.0],[101.9,-27.2],[101.6,-27.2],[101.7,-25.9],[102.1,-25.9],[102.3,-16.2],[101.4,-16.2],[101.5,-14.4],[102.3,-14.4],[102.5,-4.1],[101.7,-4.1],[101.7,-2.5],[102.6,-2.5],[102.8,7.9],[101.8,7.9],[101.9,9.9],[102.9,9.9],[103.2,21.7],[102.2,21.7],[102.2,22.3],[101.8,23.1],[102.9,23.7],[99.9,28.9],[97.1,34.4],[96.3,35.5],[95.5,35.0],[94.4,36.1],[95.0,36.7],[62.7,70.5],[62.4,70.1],[60.7,71.9],[60.1,71.3],[38.0,50.2],[41.7,46.7],[47.2,41.0],[52.9,33.0],[57.2,25.8],[59.8,20.5],[62.1,14.6],[64.6,6.0],[66.4,-1.6],[67.2,-8.7],[67.3,-17.7],[66.0,-27.5],[65.0,-31.9]] },
  // 5th Street blocks (way/773909125, way/1352235646).
  { h: 15, pts: [[19.5,62.0],[21.8,61.0],[22.0,88.0],[-13.9,88.1],[-14.7,76.9],[-15.3,69.5],[-12.7,69.3],[-13.3,60.9],[-2.6,60.6],[7.3,59.8],[18.5,58.3]] },
  { h: 19, pts: [[-43.4,65.5],[-39.0,66.8],[-33.3,68.0],[-25.9,69.2],[-18.7,69.7],[-15.3,69.5],[-12.7,69.3],[-13.3,60.9],[-16.9,61.0],[-28.0,60.2],[-38.3,59.2],[-42.1,58.7]] },
  // Trade Street podiums (way/984713008, way/984713013) and the Brevard
  // sliver (way/984713012).
  { h: 9.5, pts: [[-9.0,-73.5],[-9.3,-76.7],[45.5,-76.9],[39.7,-65.5],[42.8,-62.1],[46.3,-58.1],[49.9,-53.1],[53.1,-48.1],[49.7,-46.2],[50.9,-44.1],[46.6,-41.7],[40.9,-54.8],[38.5,-52.7],[37.0,-54.7],[30.2,-64.8],[28.5,-62.3],[26.0,-64.2],[18.0,-71.6],[18.0,-73.4]] },
  { h: 9.5, pts: [[-55.6,-64.0],[-56.9,-66.8],[-61.4,-66.5],[-62.2,-67.9],[-66.2,-74.9],[-64.3,-74.9],[-48.8,-75.4],[-27.2,-76.1],[-46.4,-72.5],[-46.2,-67.8]] },
  { h: 9, pts: [[-97.1,28.6],[-90.4,25.8],[-94.3,18.0],[-97.4,9.4],[-99.7,2.7],[-101.4,-4.0],[-102.4,-9.6],[-102.8,-13.1],[-104.0,-13.0],[-104.1,-11.7],[-104.6,-11.3],[-104.9,-5.9],[-104.2,5.1],[-102.2,13.8],[-99.9,21.0]] },
].map(b => ({ ...b, pts: simplify(b.pts as XY[], 0.9) }))
// The tall dark tower beside the south-east panel face (way/984713007), 39 m.
const TOWER: XY[] = [[46.6,-41.7],[51.9,-44.7],[55.1,-38.9],[48.1,-35.0],[44.9,-40.8]]
const TOWER_H = 39

/** Height of whatever stands at a point outside the drum: the walls start there. */
const heightAt = (p: XY) => {
  let h = 0
  for (const b of BLOCKS) if (inside(p, b.pts)) h = Math.max(h, b.h)
  if (inside(p, TOWER)) h = Math.max(h, TOWER_H)
  return h
}
/** Street level by side: 5th Street and Brevard stand a few metres up (lidar). */
const street = ([x, y]: XY) => (y > 50 ? 4 : x < -85 ? 3 : 1)

// ---------------------------------------------------------------------------
// Walls: a flat face from z0 to z1, with window bands between piers.

type Band = { lo: number; hi: number; mat: Part }
function wall(A: XY, B: XY, z0: number, z1: number, mat: Part, bands: Band[], bay = 11, nA?: XY, nB?: XY, piers: [boolean, boolean] = [true, true]) {
  const L = Math.hypot(B[0] - A[0], B[1] - A[1])
  if (L < 0.2 || z1 - z0 < 0.2) return
  const sn: V3 = unit([B[1] - A[1], A[0] - B[0], 0])
  const na: V3 = nA ? [nA[0], nA[1], 0] : sn, nb: V3 = nB ? [nB[0], nB[1], 0] : sn
  const P = (t: number, z: number, d = 0): V3 => { const q = lerp2(A, B, t); return [q[0] + sn[0] * d, q[1] + sn[1] * d, z] }
  const nAt = (t: number) => unit([na[0] * (1 - t) + nb[0] * t, na[1] * (1 - t) + nb[1] * t, 0])
  const flat = (p: Part, t0: number, t1: number, a: number, b: number, d = 0) => {
    if (t1 - t0 < 1e-6 || b - a < 1e-6) return
    const n0 = nAt(t0), n1 = nAt(t1)
    quadN(p, P(t0, a, d), P(t1, a, d), P(t1, b, d), P(t0, b, d), [n0, n1, n1, n0])
  }
  flat(mat, 0, 1, z0, z1)
  const use = bands.filter(b => b.lo >= z0 && b.hi <= z1)
  if (!use.length || L < 4) return
  const bays = Math.max(1, Math.round(L / bay)), pier = Math.min(0.9 / L, 0.12 / bays)
  for (let k = 0; k < bays; k++) {
    const t0 = k / bays + (k > 0 || piers[0] ? pier : 0), t1 = (k + 1) / bays - (k < bays - 1 || piers[1] ? pier : 0)
    for (const b of use) flat(b.mat, t0, t1, b.lo, b.hi, 0.04)
  }
}
/** A pale chamfered parapet lip on a wall's top edge. */
function lipEdge(A: XY, B: XY, z: number, out = 0.6) {
  const sn = unit([B[1] - A[1], A[0] - B[0], 0])
  const P = (p: XY, d: number, h: number): V3 => [p[0] + sn[0] * d, p[1] + sn[1] * d, h]
  const nO: V3 = [sn[0], sn[1], 0], nT = unit([sn[0], sn[1], 1.2])
  quadN(white, P(A, 0, z - 1.0), P(B, 0, z - 1.0), P(B, out, z - 0.9), P(A, out, z - 0.9), [unit([sn[0], sn[1], -1]), unit([sn[0], sn[1], -1]), nO, nO])
  quadN(white, P(A, out, z - 0.9), P(B, out, z - 0.9), P(B, out, z - 0.35), P(A, out, z - 0.35), [nO, nO, nO, nO])
  quadN(white, P(A, out, z - 0.35), P(B, out, z - 0.35), P(B, 0, z), P(A, 0, z), [nT, nT, nT, nT])
}

/** Closes the lip round an outside corner between two edges' normals. */
function lipCorner(p: XY, a: V3, b: V3, z: number, out = 0.6) {
  const P = (n: V3, h: number): V3 => [p[0] + n[0] * out, p[1] + n[1] * out, h]
  white.quad(P(a, z - 0.9), P(b, z - 0.9), P(b, z - 0.35), P(a, z - 0.35))
  white.tri(P(a, z - 0.35), P(b, z - 0.35), [p[0], p[1], z])
  white.tri(P(b, z - 0.9), P(a, z - 0.9), [p[0], p[1], z - 1])
}

// ---------------------------------------------------------------------------
// The name sign, "Spectrum" with its blue arrow over "CENTER". Traced in
// metres on the wall from Mark Clifton's 2021 photo, rectified on the panel
// joints: u from the S's left edge, v from Spectrum's baseline.

const SIGN_U = 1.24, SIGN_Z = 28.83, SIGN_W = 9
/** Points on an ellipse from angle a0 to a1, degrees. */
const oval = (cx: number, cy: number, rx: number, ry: number, a0: number, a1: number, n: number): Pt[] =>
  Array.from({ length: n + 1 }, (_, i) => { const t = ((a0 + ((a1 - a0) * i) / n) * Math.PI) / 180; return [cx + rx * Math.cos(t), cy + ry * Math.sin(t)] as Pt })

function spectrum(detail: boolean): Pt[][] {
  const p = new Pen(), n = detail ? 6 : 3, m = detail ? 20 : 12
  p.moveTo([0.94, 1.12]).cubicTo([0.93, 1.37], [0.77, 1.5], [0.54, 1.5], n).cubicTo([0.3, 1.5], [0.15, 1.38], [0.15, 1.18], n)
    .cubicTo([0.15, 0.93], [0.4, 0.88], [0.6, 0.82], n).cubicTo([0.85, 0.75], [0.99, 0.7], [0.99, 0.5], n)
    .cubicTo([0.99, 0.27], [0.82, 0.15], [0.56, 0.15], n).cubicTo([0.3, 0.15], [0.14, 0.3], [0.13, 0.53], n)
  p.moveTo([1.32, -0.4]).lineTo([1.32, 0.7]); p.paths.push(oval(1.715, 0.65, 0.375, 0.495, 0, 360, m))
  p.paths.push([...oval(2.81, 0.65, 0.36, 0.495, -7, 325, m), [3.155, 0.44]])
  p.paths.push([[4.21, 0.87], ...oval(3.875, 0.65, 0.345, 0.495, 40, 320, m), [4.22, 0.43]])
  p.moveTo([4.585, 0.03]).lineTo([4.585, 1.6])
  p.moveTo([5.055, 0.03]).lineTo([5.055, 0.65]).quadTo([5.06, 1.09], [5.4, 1.09], n).lineTo([5.55, 1.09])
  p.moveTo([5.755, 1.25]).lineTo([5.755, 0.5]).cubicTo([5.755, 0.27], [5.89, 0.15], [6.09, 0.15], n).cubicTo([6.29, 0.15], [6.43, 0.27], [6.43, 0.5], n).lineTo([6.43, 1.25])
  p.moveTo([6.79, 0.03]).lineTo([6.79, 0.8]).cubicTo([6.79, 1.02], [6.94, 1.14], [7.13, 1.14], n).cubicTo([7.33, 1.14], [7.465, 1.02], [7.465, 0.8], n).lineTo([7.465, 0.03])
  p.moveTo([7.465, 0.8]).cubicTo([7.465, 1.02], [7.62, 1.14], [7.81, 1.14], n).cubicTo([8.01, 1.14], [8.15, 1.02], [8.15, 0.8], n).lineTo([8.15, 0.03])
  return p.paths
}
function center(detail: boolean): Pt[][] {
  const p = new Pen(), T = -0.57, B = -1.58, M = -1.055
  p.paths.push([[3.2, -0.87], ...oval(2.83, -1.08, 0.44, 0.53, 33, 327, detail ? 18 : 10), [3.21, -1.2]])
  for (const [x, w] of [[3.54, 4.25], [6.525, 7.22]]) {
    p.moveTo([x, -1.68]).lineTo([x, -0.47])
    p.moveTo([x, T]).lineTo([w, T]); p.moveTo([x, M]).lineTo([w - 0.05, M]); p.moveTo([x, B]).lineTo([w, B])
  }
  p.moveTo([4.49, -1.68]).lineTo([4.49, -0.47]); p.moveTo([5.2, -1.68]).lineTo([5.2, -0.47]); p.moveTo([4.5, -0.52]).lineTo([5.19, -1.63])
  p.moveTo([5.4, T]).lineTo([6.3, T]); p.moveTo([5.86, T]).lineTo([5.86, -1.68])
  p.moveTo([7.475, -1.68]).lineTo([7.475, -0.47])
  p.moveTo([7.475, T]).lineTo([7.9, T]).arc([7.9, -0.83], -Math.PI, detail ? 8 : 5).lineTo([7.475, -1.09])
  p.moveTo([7.9, -1.09]).quadTo([8.12, -1.12], [8.15, -1.4], detail ? 4 : 2).lineTo([8.2, -1.68])
  return p.paths
}

/** A wall's own axes: u to the reader's right from its left end, w out of it. */
function axes(A: XY, B: XY) {
  const L = Math.hypot(B[0] - A[0], B[1] - A[1]), e: XY = [(B[0] - A[0]) / L, (B[1] - A[1]) / L], n: XY = [e[1], -e[0]]
  return { L, n, P: (u: number, z: number, w = 0): V3 => [A[0] + e[0] * u + n[0] * w, A[1] + e[1] * u + n[1] * w, z] }
}
const panelAxes = (p: Panel) => axes(at(p.a0, p.r0), at(p.a1, p.r1))
const SIGNS = [SIGN_LEFT, SIGN_RIGHT].map(panelAxes)
const FACE = 0.38 // how far the letters' faces stand off the wall

function nameSign(ax: ReturnType<typeof axes>, detail: boolean) {
  const place = (w0: number) => (u: number, v: number, w: number) => ax.P(SIGN_U + u, SIGN_Z + v, w0 + w)
  const S = spectrum(detail), C = center(detail)
  const bold = detail ? 0 : 0.05
  strokes(white, S, { width: 0.3 + bold, depth: 0.23, place: place(FACE - 0.23), flat: !detail })
  // The crossbars of the t and the e, each its own weight.
  strokes(white, [[[4.62, 1.085], [4.91, 1.085]]], { width: 0.33, depth: 0.22, place: place(FACE - 0.23), flat: !detail })
  strokes(white, [[[2.55, 0.68], [3.14, 0.68]]], { width: 0.21, depth: 0.22, place: place(FACE - 0.23), flat: !detail })
  strokes(white, C, { width: 0.2 + bold, depth: 0.23, place: place(FACE - 0.23), flat: !detail })
  if (detail) {
    // The cyan light behind the letters, which stands round them as a thin edge.
    strokes(blue, S, { width: 0.42, depth: 0.05, place: place(0.03) })
    strokes(blue, C, { width: 0.31, depth: 0.05, place: place(0.03) })
  }
  const q = place(0), tri: Pt[] = [[8.39, 0.02], [8.99, 0.53], [8.39, 1.04]]
  const F = tri.map(([u, v]) => q(u, v, FACE)), K = tri.map(([u, v]) => q(u, v, 0.03))
  blue.tri(F[0], F[1], F[2])
  if (detail) for (let i = 0; i < 3; i++) { const j = (i + 1) % 3; blue.quad(K[i], K[j], F[j], F[i]) }
}
/** Night: the letters' faces, dimmer than the cyan light round them. */
const signLight = (detail: boolean) => (p: V3, n: V3) => {
  for (const { P, n: out, L } of SIGNS) {
    const o = P(0, 0), d: XY = [p[0] - o[0], p[1] - o[1]], w = d[0] * out[0] + d[1] * out[1], u = d[1] * out[0] - d[0] * out[1]
    if (w < 0.02 || w > FACE + 0.02 || u < SIGN_U - 0.1 || u > Math.min(L, SIGN_U + SIGN_W) || p[2] < SIGN_Z - 1.8 || p[2] > SIGN_Z + 1.8) continue
    return !detail || w < 0.1 || n[0] * out[0] + n[1] * out[1] < 0.5 ? 1 : 0.6
  }
  return 0
}

/** One metal panel, the glass slot at its left edge, and what it stands on. */
function sawPanel(s: Panel, detail: boolean) {
  const A = at(s.a0, s.r0), B = at(s.a1, s.r1), ax = axes(A, B), { L, P } = ax
  const base = Math.min(...[0, 0.5, 1].map(t => { const m = lerp2(A, B, t); return heightAt([m[0] + ax.n[0], m[1] + ax.n[1]]) }))
  const z0 = s.shop ? 8.8 : base, top = PANEL_TOP, head = top - 1.4, foot = 1.7, lean = (z: number) => 0.35 + ((foot - 0.35) * (head - z)) / (head - z0)
  if (top - z0 < 4) return
  panel.quad(P(foot, z0), P(L, z0), P(L, head), P(0.35, head))
  panel.quad(P(0.35, head), P(L, head), P(L, top), P(0.35, top))
  // The slot: a leaf across the step and a wedge that widens downwards.
  const inner = at(s.a0, 68.8), leaf = axes(inner, A)
  win.quad(leaf.P(0, z0), leaf.P(leaf.L, z0), leaf.P(leaf.L, head), leaf.P(0, head))
  win.quad(P(0, z0), P(foot, z0), P(0.35, head), P(0, head))
  white.quad(leaf.P(0, head), leaf.P(leaf.L, head), leaf.P(leaf.L, top), leaf.P(0, top))
  white.quad(P(0, head), P(0.35, head), P(0.35, top), P(0, top))
  for (const [a, b] of [[13.3, 14.7], [17.7, 18.9], [21.9, 23.3], [26.2, 27.6]]) {
    if (a < z0) continue
    panel.quad(leaf.P(0, a, 0.05), leaf.P(leaf.L, a, 0.05), leaf.P(leaf.L, b, 0.05), leaf.P(0, b, 0.05))
    panel.quad(P(0, a, 0.05), P(lean(a), a, 0.05), P(lean(b), b, 0.05), P(0, b, 0.05))
  }
  if (detail) {
    const bar = (a: V3, b: V3, c: V3, d: V3) => white.quad(a, b, c, d)
    bar(P(0, z0, 0.07), P(0.14, z0, 0.07), P(0.14, head, 0.07), P(0, head, 0.07))
    const h = leaf.L / 2
    bar(leaf.P(h - 0.06, z0, 0.07), leaf.P(h + 0.06, z0, 0.07), leaf.P(h + 0.06, head, 0.07), leaf.P(h - 0.06, head, 0.07))
  }
  // Its far edge back to the drum, its underside and its top.
  const back = at(s.a1, 68.8)
  panel.quad([B[0], B[1], z0], [back[0], back[1], z0], [back[0], back[1], top], [B[0], B[1], top])
  white.quad([A[0], A[1], top], [B[0], B[1], top], [back[0], back[1], top], [inner[0], inner[1], top])
  if (!s.shop) return
  panel.quad([inner[0], inner[1], z0], [back[0], back[1], z0], [B[0], B[1], z0], [A[0], A[1], z0])
  // The glazed shop front under the panels, set back half a metre.
  const f = axes(at(s.a0 - 0.6, s.r0 - 0.5), at(s.a1 + 0.5, s.r1 - 0.5)), bar = (u0: number, u1: number, a: number, b: number) => white.quad(f.P(u0, a, 0.05), f.P(u1, a, 0.05), f.P(u1, b, 0.05), f.P(u0, b, 0.05))
  win.quad(f.P(0, 0), f.P(f.L, 0), f.P(f.L, z0), f.P(0, z0))
  const side = axes(at(s.a0 - 0.6, 68.8), at(s.a0 - 0.6, s.r0 - 0.5))
  win.quad(side.P(0, 0), side.P(side.L, 0), side.P(side.L, z0), side.P(0, z0))
  const k = detail ? 7 : 3, w = detail ? 0.08 : 0.14
  for (let i = 0; i <= k; i++) { const u = w + ((f.L - 2 * w) * i) / k; bar(u - w, u + w, 0, z0) }
  for (const z of detail ? [4.2, 7.1] : [4.2]) bar(0, f.L, z - w, z + w)
}

/** The video screen on the middle panel: its cabinet, blank. */
function screen(ax: ReturnType<typeof axes>) {
  const [u0, u1, z0, z1, D] = [3, 10.3, 21.4, 25.5, 0.9], P = ax.P
  const box = (p: Part, a: number, b: number, d: number) => {
    p.quad(P(u0, a, d), P(u1, a, d), P(u1, b, d), P(u0, b, d))
    p.quad(P(u0, a), P(u0, a, d), P(u0, b, d), P(u0, b)); p.quad(P(u1, a, d), P(u1, a), P(u1, b), P(u1, b, d))
    p.quad(P(u0, b, d), P(u1, b, d), P(u1, b), P(u0, b)); p.quad(P(u0, a), P(u1, a), P(u1, a, d), P(u0, a, d))
  }
  box(louvre, z0, z1, D)
  box(panel, z0 - 1.1, z0, D - 0.12)
}

/** A strip on the drum's wall between two angles, following its facets. */
function onDrum(p: Part, a0: number, a1: number, z0: number, z1: number, out = 0.05) {
  const facet = (d: number): XY => {
    const k = Math.floor(d / 7.5 + 1e-9) * 7.5, A = at(k), B = at(k + 7.5), t = Math.tan(((d - k - 3.75) * Math.PI) / 180) / Math.tan((3.75 * Math.PI) / 180)
    return lerp2(A, B, (t + 1) / 2)
  }
  const cuts = [a0, ...ANG.filter(d => d > a0 + 1e-6 && d < a1 - 1e-6), a1]
  for (let i = 0; i < cuts.length - 1; i++) {
    const A = facet(cuts[i]), e = facet(cuts[i + 1] - 1e-6), f = axes(A, e)
    p.quad(f.P(0, z0, out), f.P(f.L, z0, out), f.P(f.L, z1, out), f.P(0, z1, out))
  }
}

function build(detail: boolean) {
  brick = new Part(); panel = new Part(); white = new Part(); louvre = new Part(); win = new Part(); blue = new Part()

  // ---------------------------------------------------------------------------
  // Drum walls.

  const LOUVRE_LO = 31.5
  for (let i = 0; i < ANG.length; i++) {
    const a = ANG[i], bb = a + 7.5, A = at(a), B = at(bb), mid = a + 3.75
    const outPt = at(mid, R + 2.5)
    const z0 = heightAt(outPt)
    const nA: XY = [Math.cos((a * Math.PI) / 180), Math.sin((a * Math.PI) / 180)], nB: XY = [Math.cos((bb * Math.PI) / 180), Math.sin((bb * Math.PI) / 180)]
    // The louvre band runs right round under the roof edge.
    wall(A, B, LOUVRE_LO, EAVE, louvre, [], 11, nA, nB)
    if (isPanelAt(mid)) { wall(A, B, z0, LOUVRE_LO, panel, [], 11, nA, nB); continue }
    if (mid > 240 && mid < 300) { wall(A, B, z0, LOUVRE_LO, brick, [], 11, nA, nB); continue }
    const g = street(outPt)
    const bands: Band[] = [
      { lo: g + 1.5, hi: g + 7, mat: win },   // storefronts
      { lo: 11.5, hi: 17.5, mat: win },       // the recessed concourse glazing
      { lo: 23.5, hi: 27, mat: win },         // upper concourse windows
    ]
    // Window bands run on as ribbons across the curve, with a broad pier
    // every third segment (about 27 m), as photographed.
    const k = Math.round(a / 7.5), kb = k + 1
    wall(A, B, z0, LOUVRE_LO, brick, bands, detail ? 3 : 99, nA, nB, [k % 3 === 0 || isPanelAt(a - 3.75), kb % 3 === 0])
  }
  for (const s of SAW) sawPanel(s, detail)
  for (const ax of SIGNS) nameSign(ax, detail)
  screen(panelAxes(SCREEN))

  // The brick front on Trade Street, measured on the 2018 photo: a louvred bay
  // at each end, the green glass curtain right of the middle, the recessed
  // concourse glazing under the brick, and pale stone courses.
  onDrum(louvre, 241.5, 254.6, 24.6, 28.2)
  onDrum(louvre, 283.7, 295.2, 24.4, 28.6)
  onDrum(win, 273.9, 282.5, 17.8, 29.1)
  onDrum(win, 257.6, 281.9, 12.6, 17.6)
  for (const [a0, a1, z] of [[241, 273.4, 19.6], [283, 296, 19.6], [241, 273.4, 22.6], [283, 296, 22.6], [255.2, 273.4, 28], [241, 296, 30.9]]) onDrum(white, a0, a1, z - 0.18, z + 0.18, 0.06)
  // The street arcade runs on across the drum between the two podiums, and
  // roofs close the slivers between the drum and the parts round it.
  for (let k = 0, n = detail ? 4 : 2, a = 257.4, w = 15.2 / n; k < n; k++) onDrum(win, a + w * k + 0.5, a + w * (k + 1) - 0.5, 2.5, 7.5)
  onDrum(white, 256.6, 273.2, 8.6, 9.5, 0.06)
  for (const [a0, a1, r, z] of [[240, 300, 72, 9.4], [60, 97.5, 71, 14.8], [97.5, 120, 76, 14.8]]) for (let d = a0; d < a1; d += 7.5) {
    const o = (q: XY): XY => [q[0], Math.max(q[1], -76.5)], A = at(d, 68.5), B = o(at(d, r)), C = o(at(d + 7.5, r)), D = at(d + 7.5, 68.5)
    if (B[1] - A[1] > -0.3 && z < 10 && C[1] - D[1] > -0.3) continue
    panel.quad([A[0], A[1], z], [B[0], B[1], z], [C[0], C[1], z], [D[0], D[1], z])
  }
  if (detail) {
    for (const d of [275.6, 277.3, 279.1, 280.8]) onDrum(white, d - 0.05, d + 0.05, 17.8, 29.1, 0.08)
    for (const z of [20.6, 23.4, 26.3]) onDrum(white, 273.9, 282.5, z - 0.07, z + 0.07, 0.08)
    for (let d = 259.6; d < 281.5; d += 2) onDrum(white, d - 0.05, d + 0.05, 12.6, 17.6, 0.08)
    onDrum(white, 257.6, 281.9, 15.1, 15.25, 0.08)
  }

  // White roof edge: a fascia standing 1 m out from the drum, bevelled.
  {
    const ring = ANG.map(d => ({ p: at(d), n: [Math.cos((d * Math.PI) / 180), Math.sin((d * Math.PI) / 180)] as XY }))
    const m = ring.length
    for (let i = 0; i < m; i++) {
      const A = ring[i], B = ring[(i + 1) % m]
      const o = 1.0
      const P = (r: typeof A, d: number, z: number): V3 => [r.p[0] + r.n[0] * d, r.p[1] + r.n[1] * d, z]
      const nA: V3 = [A.n[0], A.n[1], 0], nB: V3 = [B.n[0], B.n[1], 0]
      const dn = (r: typeof A) => unit([r.n[0], r.n[1], -1]), up = (r: typeof A) => unit([r.n[0], r.n[1], 1.2])
      quadN(white, P(A, 0, EAVE), P(B, 0, EAVE), P(B, o, EAVE + 0.3), P(A, o, EAVE + 0.3), [dn(A), dn(B), nB, nA])
      quadN(white, P(A, o, EAVE + 0.3), P(B, o, EAVE + 0.3), P(B, o, FASCIA - 0.3), P(A, o, FASCIA - 0.3), [nA, nB, nB, nA])
      quadN(white, P(A, o, FASCIA - 0.3), P(B, o, FASCIA - 0.3), P(B, 0, ROOF), P(A, 0, ROOF), [up(A), up(B), up(B), up(A)])
    }
  }

  // ---------------------------------------------------------------------------
  // Roofs. The drum's two outer segments are white at 36.4 m; the core vault
  // rises from 37 m at its ends to 44 m at mid-span, level across its width.

  const XL = -46, XR = 22
  const halfY = (x: number) => Math.sqrt(Math.max(0, R * R - (x - CX) * (x - CX)))
  {
    // West segment: the arc from 120° to 240° closed by the core's edge.
    const west: XY[] = ANG.filter(d => d >= 120 && d <= 240).map(d => at(d))
    capPoly(white, [[XL, CY + halfY(XL)], ...west, [XL, CY - halfY(XL)]], ROOF)
    const east: XY[] = [...ANG.filter(d => d >= 300), ...ANG.filter(d => d <= 60)].map(d => at(d))
    capPoly(white, [[XR, CY - halfY(XR)], ...east, [XR, CY + halfY(XR)]], ROOF)
  }
  const VAULT_END = 37, VAULT_TOP = 44
  const vz = (y: number) => { const t = (y - CY) / R; return VAULT_END + (VAULT_TOP - VAULT_END) * (1 - t * t) }
  const vn = (y: number): V3 => unit([0, (2 * (VAULT_TOP - VAULT_END) * (y - CY)) / (R * R), 1])
  {
    const COLS = 6, ROWS = 14
    const xs = Array.from({ length: COLS + 1 }, (_, k) => XL + ((XR - XL) * k) / COLS)
    const yAt = (c: number, r: number) => { const h = halfY(xs[c]); return CY - h + (2 * h * r) / ROWS }
    for (let c = 0; c < COLS; c++) for (let r = 0; r < ROWS; r++) {
      const P = (cc: number, rr: number): V3 => { const y = yAt(cc, rr); return [xs[cc], y, vz(y)] }
      const a = P(c, r), b = P(c + 1, r), cc = P(c + 1, r + 1), d = P(c, r + 1)
      quadN(white, a, b, cc, d, [vn(a[1]), vn(b[1]), vn(cc[1]), vn(d[1])])
    }
    // The vault's long sides: dark louvres from the drum roof up to a white
    // fascia that follows the arch.
    for (const [x, dir] of [[XL, -1], [XR, 1]] as [number, number][]) {
      const h = halfY(x)
      for (let r = 0; r < ROWS; r++) {
        let y0 = CY - h + (2 * h * r) / ROWS, y1 = CY - h + (2 * h * (r + 1)) / ROWS
        if (dir < 0) [y0, y1] = [y1, y0]
        const z0 = vz(y0), z1 = vz(y1), F = 1.0, o = 0.5 * dir
        quadN(louvre, [x, y0, ROOF], [x, y1, ROOF], [x, y1, z1 - F], [x, y0, z0 - F])
        const nO: V3 = [dir, 0, 0], nT = unit([dir, 0, 1.2]), nD = unit([dir, 0, -1])
        quadN(white, [x, y0, z0 - F], [x, y1, z1 - F], [x + o, y1, z1 - F + 0.25], [x + o, y0, z0 - F + 0.25], [nD, nD, nO, nO])
        quadN(white, [x + o, y0, z0 - F + 0.25], [x + o, y1, z1 - F + 0.25], [x + o, y1, z1 - 0.3], [x + o, y0, z0 - 0.3], [nO, nO, nO, nO])
        quadN(white, [x + o, y0, z0 - 0.3], [x + o, y1, z1 - 0.3], [x, y1, z1], [x, y0, z0], [nT, nT, nT, nT])
      }
    }
    // The vault's ends, on the drum, from the roof edge up to the vault eave.
    for (const [lo, hi] of [[240, 300], [60, 120]]) {
      const ds = ANG.filter(d => d >= lo && d <= hi)
      for (let i = 0; i < ds.length - 1; i++) {
        const A = at(ds[i]), B = at(ds[i + 1])
        const zA = vz(A[1]), zB = vz(B[1])
        const n0: V3 = [Math.cos((ds[i] * Math.PI) / 180), Math.sin((ds[i] * Math.PI) / 180), 0]
        const n1: V3 = [Math.cos((ds[i + 1] * Math.PI) / 180), Math.sin((ds[i + 1] * Math.PI) / 180), 0]
        quadN(louvre, [A[0], A[1], ROOF], [B[0], B[1], ROOF], [B[0], B[1], zB], [A[0], A[1], zA], [n0, n1, n1, n0])
      }
    }
  }

  // ---------------------------------------------------------------------------
  // Lower parts: brick walls with storefront and upper window bands, a pale
  // parapet lip, white roofs. The Brevard wing's south end is the glass
  // entrance box under an overhanging white roof slab.

  const outsideDrum = (p: XY) => Math.hypot(p[0] - CX, p[1] - CY) > R + 0.8
  for (const blk of BLOCKS) {
    const pts = ccw(blk.pts), m = pts.length, lips = new Map<number, V3>()
    for (let i = 0; i < m; i++) {
      const A = pts[i], B = pts[(i + 1) % m]
      const M = lerp2(A, B, 0.5)
      if (!outsideDrum(A) && !outsideDrum(B)) continue
      const sn = unit([B[1] - A[1], A[0] - B[0], 0])
      const outside: XY = [M[0] + sn[0] * 1.2, M[1] + sn[1] * 1.2]
      const z0 = heightAt(outside)
      if (z0 >= blk.h - 0.5) continue
      const g = street(M)
      if (blk.glassEnd && M[1] < -20) {
        // Glass entrance: full-height light glazing between thin frames.
        const lo = Math.max(z0, g) + 0.3
        wall(A, B, z0, blk.h, white, [{ lo, hi: 12.4, mat: win }, { lo: 13.4, hi: blk.h - 1.6, mat: win }].filter(b => b.hi - b.lo > 1), 11)
        if (detail) {
          const f = axes(A, B), n = Math.round(f.L / 1.6), up = (u0: number, u1: number, a: number, b: number) => white.quad(f.P(u0, a, 0.07), f.P(u1, a, 0.07), f.P(u1, b, 0.07), f.P(u0, b, 0.07))
          for (let k = 1; k < n; k++) up((f.L * k) / n - 0.05, (f.L * k) / n + 0.05, lo, blk.h - 1.6)
          for (const z of [16.2, 19.4]) up(0, f.L, z - 0.05, z + 0.05)
        }
        continue
      }
      const bands: Band[] = [{ lo: g + 1.5, hi: g + 6.5, mat: win }]
      if (blk.h - g > 16) bands.push({ lo: blk.h - 8, hi: blk.h - 3, mat: win })
      wall(A, B, z0, blk.h - 1, brick, bands, detail ? 5.5 : 11)
      lipEdge(A, B, blk.h)
      lips.set(i, sn)
    }
    for (const [i, a] of lips) {
      const b = lips.get((i + 1) % m)
      if (b && a[0] * b[1] - a[1] * b[0] > 0.3) lipCorner(pts[(i + 1) % m], a, b, blk.h)
    }
    // The wings' flat roofs are the panel grey, so the white arena roof
    // stands out from them as it does from the street.
    capPoly(panel, blk.pts, blk.h)
  }
  // The entrance box's roof slab: a white plate 1.6 m thick reaching 4 m out
  // over the glass on its Trade Street and Brevard sides.
  {
    const SL = 1.6, H = BLOCKS[0].h, O = 4
    // The south end of the wing: its outer arc, its Trade Street face, and
    // back along the drum. Outer points move 4 m out from the drum's centre,
    // the Trade Street corner 4 m south-east along that face's normal.
    const outer: XY[] = [[-100.2, -20], [-98.8, -30.1], [-97.2, -37.5], [-94.0, -46.9]]
    const radial = (p: XY): XY => { const d = Math.hypot(p[0] - CX, p[1] - CY); return [p[0] + ((p[0] - CX) / d) * O, p[1] + ((p[1] - CY) / d) * O] }
    const sf = unit([-36.8 + 46.9, -(-74.5 + 94.0), 0]) // Trade Street face normal
    const s0: XY = [-74.5, -36.8]
    const slab: XY[] = [...outer.map(radial), [s0[0] + sf[0] * O, s0[1] + sf[1] * O], [-77.6, -29.5], [-79.5, -22]]
    const base: XY[] = [...outer, s0, [-77.6, -29.5], [-79.5, -22]]
    capPoly(white, slab, H + 0.3)
    const r = ccw(slab), q = area(slab) < 0 ? [...base].reverse() : base, n = r.length
    for (let i = 0; i < n; i++) {
      const A = r[i], B = r[(i + 1) % n]
      if (!outsideDrum(lerp2(A, B, 0.5)) || Math.hypot(A[0] - q[i][0], A[1] - q[i][1]) + Math.hypot(B[0] - q[(i + 1) % n][0], B[1] - q[(i + 1) % n][1]) < 0.1) continue
      const sn = unit([B[1] - A[1], A[0] - B[0], 0])
      quadN(white, [A[0], A[1], H + 0.3 - SL], [B[0], B[1], H + 0.3 - SL], [B[0], B[1], H + 0.3], [A[0], A[1], H + 0.3], [sn, sn, sn, sn])
      // Soffit, facing down, between the glass line and the slab edge.
      const a2 = q[i], b2 = q[(i + 1) % n]
      quadN(white, [a2[0], a2[1], H + 0.3 - SL], [A[0], A[1], H + 0.3 - SL], [B[0], B[1], H + 0.3 - SL], [b2[0], b2[1], H + 0.3 - SL])
    }
  }

  // The tall tower: plain dark louvres on every face, as photographed.
  {
    const pts = ccw(TOWER), m = pts.length
    for (let i = 0; i < m; i++) {
      const A = pts[i], B = pts[(i + 1) % m]
      const M = lerp2(A, B, 0.5)
      const sn = unit([B[1] - A[1], A[0] - B[0], 0])
      const z0 = heightAt([M[0] + sn[0] * 1.2, M[1] + sn[1] * 1.2])
      wall(A, B, z0, TOWER_H - 0.8, louvre, [])
      lipEdge(A, B, TOWER_H, 0.4)
    }
    capPoly(white, TOWER, TOWER_H)
  }

  // ---------------------------------------------------------------------------
  // Materials (six). The red brick is the arena's identity, its hue kept and
  // pulled up to the palette's lightness; the panel faces are mid-grey metal,
  // as are the wings' flat roofs (white in NAIP, greyed so the arena's white
  // roof and roof edges read as its own mass); the louvre band is the dark
  // metal photographed under the roof edge, at the style's charcoal floor. All
  // the glazing is one grey-green, lit at night, which leaves the sixth
  // material for the blue of the sign's arrow, drawn towards the cyan of the
  // light behind the letters, which shares it. The letters share the roof's
  // white and are floodlit at night.
  return [
    { part: brick, material: finish('spectrum-brick', 0xbd7d69) },
    { part: panel, material: finish('spectrum-panel', 0x8f959d) },
    { part: white, material: { ...finish('spectrum-roof', 0xeceeee), floodlight: signLight(detail) } },
    { part: louvre, material: finish('spectrum-louvre', 0x5a6068) },
    { part: win, material: { ...PALETTE.window, color: 0x7b9aa1 } },
    { part: blue, material: finish('neon-spectrum-blue', 0x3a9bd4) },
  ]
}

// Both levels are built and checked before either file is written.
const levels = ([['spectrum-center.glb', false, 6500, 256000], ['spectrum-center.detail.glb', true, 40000, 1500000]] as const).map(([file, detail, maxTri, maxBytes]) => {
  const parts = build(detail), triangles = parts.reduce((s, { part }) => s + part.triangles, 0)
  if (triangles > maxTri) throw new Error(`Triangle budget exceeded: ${triangles}`)
  const glb = writeGlb('Spectrum Center', parts, {
    license: 'CC0-1.0', frame: 'Y up, -Z north, +X east, metres; origin at the ground anchor',
    bearing: 45, osm: 'way/773909122', footprint: [208, 165], height: 44,
  })
  if (glb.length > maxBytes) throw new Error(`File budget exceeded: ${glb.length}`)
  return { file, glb, note: `${triangles} triangles, ${glb.length} bytes; ${parts.map(p => `${p.material.name} ${p.part.triangles}`).join(', ')}` }
})
for (const { file, glb, note } of levels) {
  await Bun.write(new URL(`../models/${file}`, import.meta.url).pathname, glb)
  console.log(`${file}: ${note}`)
}
