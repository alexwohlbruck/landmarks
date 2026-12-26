/**
 * U.S. Bank Stadium (2016, HKS), Minneapolis: procedural, CC0-1.0.
 * bun generators/msp-us-bank-stadium.ts
 *
 * Map frame: x towards compass 44 (north-east), y towards 314 (north-west,
 * along the roof's ridge towards the prow and downtown), z up, metres;
 * bearing 314. The origin is the centroid of OSM way/743461508. Heights
 * in this file are measured from the street on the south-east and
 * north-east sides (254.4 m NAVD88); the plaza at the west end (the
 * Commons side) stands 5 m higher. The map puts a model's y = 0 at 0.3 m
 * under the lowest ground it touches. Under these walls that ground is the
 * street, 254.41 m (tools/terrain.ts check), so y = 0 is 254.1 m and
 * everything is lifted 0.3 m at the end. The rail cut beyond the east
 * corner is deeper but lies outside the walls.
 *
 * Form: a dark, faceted zinc-clad shard under a gable roof. The ridge runs
 * the stadium's length from the prow at the north-west corner, its highest
 * point, falling to the south-east end. North-east of the ridge the roof is
 * opaque and pale grey; south-west of it most of the slope is the
 * translucent ETFE panel that lights the field, framed by grey strips. The
 * west-north-west end is one huge glass wall, its top rising towards the
 * prow, with the five pivoting doors of the Legacy Gate at its foot. Over
 * its north end the prow leans out 40 m past the glass: a dark zinc
 * triangle facing downtown, with sloped glass under it on the north.
 *
 * Measured (USGS 3DEP MN_CentralMissRiver_4_B22, flown 2022, 1 m surface
 * model, ground_min 246.9 m; heights here are above y = 0 = 254.4 m):
 * - the north-east roof slope is one plane, z = 77.8 - 0.297 x + 0.078 y
 *   (1,660 returns, rms 0.1 m), so the north-east eave falls from about
 *   77 m at the north corner to 40 m at the east corner;
 * - the prow's tip 86 m above y = 0, 81 m above the west plaza (OSM
 *   height 83 m);
 * - the ridge falling to about 63.5 m at the south-east wall;
 * - the clean part of the ETFE slope (72 m at x = -29) and the south-west
 *   eave at 45-48 m. The rest of the ETFE returns are noisy (the cushions
 *   scatter the pulses), so the south-west plane is fitted through the
 *   ridge and the eave;
 * - the street 7.5 m above ground_min on the east and south-east, 12.5 m
 *   (+5 m here) on the west plaza.
 * From NAIP (USDA, public domain): the plan of the ETFE panel (it starts at
 *   the glass wall's top and stops about 10 m short of the ridge and the
 *   south-west eave), the pale opaque roof, the prow's tip on the ridge.
 * From OSM way/743461508: the outline (its north-west corner is the prow's
 *   tip, 40 m out past the line of the glass wall).
 * From photos: the colours (dark grey zinc, pale grey roof edge, light
 *   blue-grey reflective glass, white stripes on the zinc); the dark prow
 *   triangle and the sloped glass on its north; the glass wall's door
 *   line about 27 m up; the clerestory band under the north eave (lit at
 *   night); the tall glass slot in the south-east end under the ridge.
 * Estimated: the prow's foot (where the triangle meets the ground, from the
 *   photos), the door line and mullions, the clerestory band's depth, the
 *   stripes' runs, the slot's outline.
 * Left out of the far model: the field (the map's), lettering, the light-rail plaza and its
 *   brick arches west of the glass wall (separate structures), the faceting
 *   of the walls below the eaves (drawn as plain vertical faces with the
 *   stripes), the roof's railings.
 * OSM: way/743461508 (building=stadium, height 83) is the only building
 *   or part inside the outline.
 *
 * Photos (all Wikimedia Commons):
 * - Lectrician2, "U.S. Bank Stadium.jpg", CC BY-SA 4.0, drone from the
 *   west-north-west: https://commons.wikimedia.org/wiki/File:U.S._Bank_Stadium.jpg
 * - Darb02, "US Bank Stadium - West Facade.jpg", CC BY-SA 4.0:
 *   https://commons.wikimedia.org/wiki/File:US_Bank_Stadium_-_West_Facade.jpg
 * - August Schwerdfeger, "U.S. Bank Stadium 2021-09-23.jpg", CC BY 4.0,
 *   from the west: https://commons.wikimedia.org/wiki/File:U.S._Bank_Stadium_2021-09-23.jpg
 * - Michael Barera, "Minneapolis April 2025 18 (U.S. Bank Stadium).jpg",
 *   CC BY-SA 4.0, from the west: https://commons.wikimedia.org/wiki/File:Minneapolis_April_2025_18_(U.S._Bank_Stadium).jpg
 * - Thomson200, "U.S. Bank Stadium from the interstate, August 2018.jpg",
 *   CC0, from the south-east: https://commons.wikimedia.org/wiki/File:U.S._Bank_Stadium_from_the_interstate,_August_2018.jpg
 * - Chad Davis, "US Bank Stadium.jpg", CC BY-SA 2.0, the north side at
 *   night: https://commons.wikimedia.org/wiki/File:US_Bank_Stadium.jpg
 * - Chad Davis, "US Bank Stadium, Minneapolis (50463445462).jpg", CC BY
 *   2.0, from the north-west at night: https://commons.wikimedia.org/wiki/File:US_Bank_Stadium,_Minneapolis_(50463445462).jpg
 * - Tony Webster, "U.S. Bank Stadium, Minneapolis (26060829448).jpg",
 *   CC BY-SA 2.0, the zinc and stripe: https://commons.wikimedia.org/wiki/File:U.S._Bank_Stadium,_Minneapolis_(26060829448).jpg
 * - Pipdipchip, "US Bank Stadium (Southeast) - Sep. 5, 2015.jpg", CC BY-SA
 *   4.0: https://commons.wikimedia.org/wiki/File:US_Bank_Stadium_(Southeast)_-_Sep._5,_2015.jpg
 * Rework (lead review): the lidar was re-read keeping class 18 (high noise,
 *   which this dataset puts on tall structures): the prow's tip is the same,
 *   95 m over ground_min, 83 m over the west plaza (OSM and published 83 m,
 *   272 ft); the glass wall's top falls from 72 m over the plaza at the prow
 *   to 48 m at its south corner, as modelled. The massing and roof planes
 *   were checked against the drone (camera fitted to its GPS, 3 px rms),
 *   west and south-east photos in a perspective render and kept: the ridge
 *   runs from the prow (north-west, the high point) down to the south-east
 *   end. The pale-grey triangle in the old orthographic south-east
 *   comparison was the north-east roof plane, which an orthographic view at
 *   6 degrees shows and the 2018 photo, a long lens from about 140 degrees,
 *   sees almost edge-on (the far, high end shrinks with distance). Changed:
 *   lighter, reflective glass with only its frame and the door transom; a
 *   paler ETFE and a darker opaque roof (still lighter than the zinc: NAIP
 *   and the interstate photo both show it pale grey); a darker charcoal
 *   zinc; the glazed clerestory strip under the fascia round the south and
 *   east (interstate photo); the stripe as one straight-ish line about 11 to
 *   15 m up; the south-east slot as tall glass narrowing to the ridge; a
 *   folded facet at the south corner. Later: the lift went from 6.2 to
 *   0.3 m (the model stood 5.9 m too high), and the stripes and the
 *   clerestory strip stand 0.2 m off the wall so they don't flicker.
 * Doubts: no licensed photo of the south-west side under the ETFE eave;
 *   it is drawn as plain zinc with a stripe. The ETFE plane's pitch rests on
 *   its clean edge and the eave, not on the whole panel. The slot's outline
 *   and the corner facet are estimated from the interstate photo. The north
 *   side rests on a night photo.
 *
 * CLOSE-UP MODEL (msp-us-bank-stadium.detail.glb, `build()` below).
 * Fitted: the wall planes to the same lidar, then the cameras of eight photos solved together with the
 *   building's corners, mostly to a few pixels. The two south-west walls
 *   are one plane. The walls run nearly straight up to 37-56 m; behind
 *   their top edge lies an open snow gutter (floor 31-33 m by the lidar),
 *   then the glazed clerestory under the dark eave.
 * Seen, with the photos that show it:
 * - west: glass wall, frame and the five pivoting doors (Lectrician2, 6 Aug
 *   2021; Schwerdfeger, 23 Sep 2021; Barera, 12 Apr 2025); the video
 *   screen on the prow, drawn switched off, never with its adverts;
 * - north and north-east: the zinc sheet over sloped glass, dark
 *   undersides, louvred panels (Gjerdingen, 24 Mar 2018; Davis, 27 Aug 2019).
 *   The undersides are reddish brown in Gjerdingen's photo and Darb02's of
 *   24 Jul 2016; they share one neutral near-black here with the windows,
 *   doors and screen, which are not brown (six materials at most);
 * - south and south-east: slot, canopy, white stripe, panels, folded corner
 *   (Thomson200, 11 Aug 2018; Webster, 27 Jan 2018);
 * - south-west: the sheet and the glass behind it (Davis, 10 Oct 2020;
 *   Thomson200). This side rests on two oblique views, so its panels and
 *   sign may be several metres out along the wall;
 * - roof: air cushions 3.27 m apart (67 counted down the middle of the panel
 *   on the public-domain NAIP orthophoto of 18 June 2021); ridge rail and masts (Davis 2019, Thomson200).
 * Lettering, the bank's shield with "us", then "bank" and "stadium":
 * - prow, two lines: Darb02, 24 Jul 2016; Schwerdfeger 2021; Barera 2025;
 * - south-east front, two lines: Pipdipchip, 5 Sep 2015; Thomson200 2018;
 * - north-east front, one line: Gjerdingen 2018; Davis 2019;
 * - south-west front, one line: Davis 2020 and Thomson200 2018, both
 *   oblique and partly blurred;
 * - across the north-east roof, one line: NAIP 2021. Greyer there than here.
 *   The letters are plain strokes, not the bank's own typeface.
 * Inside: glass and film are opaque and there is no bowl. By day the outside
 *   photos above show reflections and roof steel, not seats, so no seat
 *   colours or seat lettering are drawn.
 * Estimated: the number and size of the entrance doors on the west and north,
 *   mullion spacing (wider than real), the zinc's seams (far fewer than its
 *   real courses), clerestory posts, rail posts, eave thickness, the foot of
 *   the south fold.
 * Left out: gate names (too small to read), the skyway, the horn sculpture
 *   and the Legacy Ship on the plaza (separate, outside the outline), the
 *   signs' blue-white halo at night, aircraft warning lights.
 * More photos (Wikimedia Commons):
 * - Greg Gjerdingen, "US Bank Stadium (26210663307).jpg", CC BY 2.0:
 *   https://commons.wikimedia.org/wiki/File:US_Bank_Stadium_(26210663307).jpg
 */
import { Part, cross, sub, writeGlb, type V3 } from './mesh'
import { PALETTE, finish, windowVariant } from './palette'
import { Pen, strokes } from './lettering'

type XY = [number, number]
const dot = (a: V3, b: V3) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2]

const zinc = new Part(), roof = new Part(), etfe = new Part(), glassWall = new Part(), band = new Part(), trim = new Part()

/** A planar polygon facing `n`, fanned (convex only). */
function poly(p: Part, P: V3[], n: V3) {
  const f = cross(sub(P[1], P[0]), sub(P[2], P[0]))
  const Q = dot(f, n) >= 0 ? P : [...P].reverse()
  for (let i = 1; i < Q.length - 1; i++) p.tri(Q[0], Q[i], Q[i + 1])
}
/** Clip a convex polygon to the half-space f(p) >= 0. */
function clip(P: V3[], f: (p: V3) => number): V3[] {
  const out: V3[] = []
  for (let i = 0; i < P.length; i++) {
    const a = P[i], b = P[(i + 1) % P.length], fa = f(a), fb = f(b)
    if (fa >= 0) out.push(a)
    if ((fa >= 0) !== (fb >= 0)) { const t = fa / (fa - fb); out.push([a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t]) }
  }
  return out
}
/** Ear-clip a simple 2D polygon; returns index triples, counter-clockwise. */
function earcut(P: XY[]): number[][] {
  const area = P.reduce((s, p, i) => { const q = P[(i + 1) % P.length]; return s + p[0] * q[1] - q[0] * p[1] }, 0)
  const idx = P.map((_, i) => i)
  if (area < 0) idx.reverse()
  const out: number[][] = []
  const crs = (a: XY, b: XY, c: XY) => (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0])
  let guard = 0
  while (idx.length > 3 && guard++ < 5000) {
    let cut = false
    for (let k = 0; k < idx.length; k++) {
      const a = idx[(k + idx.length - 1) % idx.length], b = idx[k], c = idx[(k + 1) % idx.length]
      if (crs(P[a], P[b], P[c]) <= 1e-9) continue
      const inside = idx.some((o) => o !== a && o !== b && o !== c &&
        crs(P[a], P[b], P[o]) >= 0 && crs(P[b], P[c], P[o]) >= 0 && crs(P[c], P[a], P[o]) >= 0)
      if (inside) continue
      out.push([a, b, c]); idx.splice(k, 1); cut = true; break
    }
    if (!cut) break
  }
  if (idx.length === 3) out.push([idx[0], idx[1], idx[2]])
  return out
}
/** A flat-or-sloped surface over a simple ring, heights from z(x, y), facing up. */
function surface(p: Part, ring: XY[], z: (x: number, y: number) => number, lift = 0) {
  for (const [a, b, c] of earcut(ring)) {
    const P = [ring[a], ring[b], ring[c]].map(([x, y]) => [x, y, z(x, y) + lift] as V3)
    poly(p, P, [0, 0, 1])
  }
}
const lerp2 = (a: XY, b: XY, t: number): XY => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]

const nrm = (v: V3): V3 => { const l = Math.hypot(...v) || 1; return [v[0] / l, v[1] / l, v[2] / l] }
/** Outward unit normal (in plan) of the edge a→b of a counter-clockwise ring. */
const outN = (a: XY, b: XY): XY => { const l = Math.hypot(b[0] - a[0], b[1] - a[1]); return [(b[1] - a[1]) / l, (a[0] - b[0]) / l] }

/** A closed square rod centred on the edge a→b: the flashing along the roof's free edges. */
function rod(p: Part, a: V3, b: V3, r: number) {
  const sum = (a: V3, b: V3, k = 1): V3 => [a[0] + b[0] * k, a[1] + b[1] * k, a[2] + b[2] * k]
  const d = nrm(sub(b, a)), u = nrm(cross([0, 0, 1], d)), v = cross(d, u)
  const at = (e: V3) => ([[-1, -1], [1, -1], [1, 1], [-1, 1]] as XY[]).map(([i, j]) => sum(sum(e, u, i * r), v, j * r)), A = at(a), B = at(b)
  A.forEach((q, i) => { const j = (i + 1) % 4, o = sub(sum(q, sub(A[j], q), 0.5), a); poly(p, [q, A[j], B[j]], o); poly(p, [q, B[j], B[i]], o) })
  poly(p, A, [-d[0], -d[1], -d[2]]); poly(p, B, d)
}
/** The same part with no face much over 40 m long: huge triangles leave ragged edges when seen from close by. */
function split(part: Part): Part {
  const small = new Part(), mid = (a: V3, b: V3): V3 => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2]
  const cut = (a: V3, b: V3, c: V3): void => {
    const L = [Math.hypot(...sub(b, a)), Math.hypot(...sub(c, b)), Math.hypot(...sub(a, c))], m = Math.max(...L), area = Math.hypot(...cross(sub(b, a), sub(c, a))) / 2
    if (m < 40 || area < 60) return void small.tri(a, b, c)
    if (m === L[0]) { const h = mid(a, b); cut(a, h, c); cut(h, b, c) }
    else if (m === L[1]) { const h = mid(b, c); cut(b, h, a); cut(h, c, a) }
    else { const h = mid(c, a); cut(c, h, b); cut(h, a, b) }
  }
  const p = part.pos
  for (let k = 0; k < p.length; k += 9) { const [a, b, c] = [0, 3, 6].map((q): V3 => [p[k + q], -p[k + q + 2], p[k + q + 1]]); cut(a, b, c) }
  return small
}

// ------------------------------------------------------------- the plan ---
// The prow, from OSM and the lidar.
const T: XY = [11, 172.5]              // the prow's tip (roof level only)
const C: XY = [38.1, 140.1]            // north edge meets the glass line
const A: XY = [-13.5, 122.4]           // top of the glass wall at the prow
const GW: XY = [-105.8, 89.7]          // the glass wall's south corner
const B: XY = lerp2(A, C, 0.36)        // the prow's foot on the glass line
const E: XY = [14, -134.8]             // the ridge's south-east end

// ------------------------------------------------------------ the roof ---
const zT = 86.5, zE = 63.5
// The north-east plane, as measured (rms 0.1 m), set through the ridge's
// ends; the south-west plane through the ridge and the south-west eave.
const neRaw = (x: number, y: number) => 77.76 - 0.2968 * x + 0.0783 * y
function plane(p: V3, q: V3, r: V3) {
  const n = cross(sub(q, p), sub(r, p))
  return (x: number, y: number) => p[2] - (n[0] * (x - p[0]) + n[1] * (y - p[1])) / n[2]
}
const P_T: V3 = [T[0], T[1], zT], P_E: V3 = [E[0], E[1], zE]
const neZ = plane(P_T, P_E, [103.4, 26.2, neRaw(103.4, 26.2)])
const swZ = plane(P_T, P_E, [-114.5, 18.5, 46])
const roofZ = (x: number, y: number) => Math.min(neZ(x, y), swZ(x, y))

// The outline (OSM, counter-clockwise from the glass wall's south corner
// round to the north edge), each vertex paired with the roof's edge above
// it (`q`), the height of the sloping zinc skirt's foot at the outline
// (`h1`) and the vertical step between the skirt's top and the roof's edge
// (`st`, the clerestory on the north side). All from the lidar profiles
// across each edge.
type V = { o: XY; q: XY; h1: number; st: number }
const Eq = lerp2(T, E, (172.5 + 130.8) / (172.5 + 134.8))
const R: V[] = [
  { o: GW, q: GW, h1: swZ(...GW), st: 0 },
  { o: [-119.8, 19.6], q: [-114.5, 18.5], h1: 26, st: 0 },
  { o: [-102.1, -45.1], q: [-97.2, -44.5], h1: 27, st: 0 },
  { o: [-87.7, -111.3], q: [-83, -109.5], h1: 28, st: 0 },
  { o: [-81.5, -124.3], q: [-78.5, -119.8], h1: 28, st: 0 },
  { o: [-34.3, -136.7], q: [-33.6, -132.7], h1: 24, st: 0 },
  { o: [10.5, -135.4], q: [10.2, -131.4], h1: 30, st: 0 },
  { o: E, q: Eq, h1: 32, st: 0 },
  { o: [41, -130.2], q: [40.3, -126.3], h1: 30, st: 0 },
  { o: [74.3, -123.6], q: [71, -119], h1: 34, st: 0 },
  { o: [111.1, -57.3], q: [104, -57], h1: 33, st: 0 },
  { o: [103.4, 26.2], q: [98.6, 26], h1: 30, st: 0 },
  { o: [103, 94.7], q: [98, 68], h1: 16, st: 9 },
  { o: [90.7, 103.3], q: [84, 84], h1: 18, st: 12 },
  { o: C, q: C, h1: 40, st: 28 },
]
const iE = 7

// north-east of the ridge: opaque
surface(roof, [T, ...R.slice(iE).map((v) => v.q)], neZ)
// south-west of the ridge: the grey frame round the ETFE panel
surface(roof, [T, A, ...R.slice(0, iE + 1).map((v) => v.q)], swZ)
const ETFE: XY[] = [[-11, 118], [-100, 86], [-110, 19], [-93, -44], [-79.5, -106], [-74, -116], [-33, -125], [4, -125]]
surface(etfe, ETFE, swZ, 0.25)

// ----------------------------------------------------------- the walls ---
const skirtTop = (v: V) => roofZ(...v.q) - v.st
for (let i = 0; i < R.length - 1; i++) {
  const a = R[i], b = R[i + 1]
  const n = outN(a.o, b.o)
  // the vertical wall under the outline
  poly(zinc, [[a.o[0], a.o[1], 0], [b.o[0], b.o[1], 0], [b.o[0], b.o[1], b.h1], [a.o[0], a.o[1], a.h1]], [n[0], n[1], 0])
  // the sloping skirt up to the eave (glass in the slot under the ridge's
  // south-east end)
  const slot = i === iE - 1 || i === iE
  const P: V3[] = [[a.o[0], a.o[1], a.h1], [b.o[0], b.o[1], b.h1], [b.q[0], b.q[1], skirtTop(b)], [a.q[0], a.q[1], skirtTop(a)]]
  poly(zinc, [P[0], P[1], P[2]], [n[0], n[1], 0.6])
  poly(zinc, [P[0], P[2], P[3]], [n[0], n[1], 0.6])
  if (slot) {
    // The tall glass slot under the ridge's south-east end (interstate and
    // Pipdipchip photos): about 22 m wide at the concourse, narrowing to
    // 6 m where it meets the ridge. Laid over the wall and the skirt.
    const hw = (z: number) => 11 - ((z - 10) * 8) / 53
    const inSlot = (P: V3[]) => clip(clip(clip(P, (p) => p[2] - 9), (p) => hw(p[2]) - (p[0] - E[0])), (p) => hw(p[2]) + (p[0] - E[0]))
    const wall: V3[] = [[a.o[0], a.o[1], 0], [b.o[0], b.o[1], 0], [b.o[0], b.o[1], b.h1], [a.o[0], a.o[1], a.h1]]
    for (const F of [wall, P]) {
      const fn = nrm(cross(sub(F[1], F[0]), sub(F[2], F[0])))
      const s = fn[0] * n[0] + fn[1] * n[1] >= 0 ? 0.12 : -0.12
      const G = inSlot(F).map((p) => [p[0] + fn[0] * s, p[1] + fn[1] * s, p[2] + fn[2] * s] as V3)
      if (G.length >= 3) poly(glassWall, G, [n[0], n[1], F === P ? 0.6 : 0])
    }
  }
  // the vertical step at the roof's edge, with the clerestory band in it
  if (a.st > 0 || b.st > 0) {
    const m = outN(a.q, b.q)
    const ra = roofZ(...a.q), rb = roofZ(...b.q)
    poly(zinc, [[a.q[0], a.q[1], ra - a.st], [b.q[0], b.q[1], rb - b.st], [b.q[0], b.q[1], rb], [a.q[0], a.q[1], ra]], [m[0], m[1], 0])
    const o = (p: XY): XY => [p[0] + m[0] * 0.08, p[1] + m[1] * 0.08]
    const qa = o(a.q), qb = o(b.q)
    poly(roof, [[qa[0], qa[1], ra - Math.min(2.4, a.st)], [qb[0], qb[1], rb - Math.min(2.4, b.st)], [qb[0], qb[1], rb], [qa[0], qa[1], ra]], [m[0], m[1], 0])
    if (a.st > 6 && b.st > 6)
      poly(band, [[qa[0], qa[1], ra - 7.5], [qb[0], qb[1], rb - 7.5], [qb[0], qb[1], rb - 3.4], [qa[0], qa[1], ra - 3.4]], [m[0], m[1], 0])
  }
}

/** A band on the vertical wall under the outline edge a→b, `off` out from it. */
function onWall(p: Part, a: XY, b: XY, t0: number, t1: number, lo: (t: number) => number, hi: (t: number) => number, off = 0.1) {
  const n = outN(a, b)
  const p0 = lerp2(a, b, t0), p1 = lerp2(a, b, t1)
  const q = (pt: XY, z: number): V3 => [pt[0] + n[0] * off, pt[1] + n[1] * off, z]
  poly(p, [q(p0, lo(t0)), q(p1, lo(t1)), q(p1, hi(t1)), q(p0, hi(t0))], [n[0], n[1], 0])
}
// White stripes across the zinc, long sloping bands (their runs estimated
// from the photos).
// One continuous band, zig-zagging from corner to corner round the
// south-west, south-east and east sides (its heights estimated from the
// photos), so it doesn't break into dashes at phone size.
const SH = [14, 13, 12, 11, 10.5, 11.5, 13, 13, 13, 14.5, 13, 12]
for (let i = 0; i < SH.length - 1; i++) {
  const L = (t: number) => SH[i] + (SH[i + 1] - SH[i]) * t
  onWall(trim, R[i].o, R[i + 1].o, 0, 1, L, (t) => L(t) + 2, 0.2)
}
// The lit concourse glazing at the foot of the north side.
onWall(band, R[12].o, R[13].o, 0.05, 0.95, () => 1.5, () => 9)
onWall(band, R[13].o, R[14].o, 0.03, 0.97, () => 1.5, (t) => 9 + t * 20)
onWall(band, R[11].o, R[12].o, 0.5, 0.97, () => 1.5, (t) => 1.5 + (t - 0.5) * 15)
// The clerestory: a glazed strip under the dark fascia at the top of the
// skirt, all round the south-west, south-east and east sides (the
// interstate photo), and on round the north-east side.
for (let i = 0; i < R.length - 1; i++) {
  const a = R[i], b = R[i + 1], n = outN(a.o, b.o)
  if (i === iE - 1 || i === iE || a.st > 0 || b.st > 0) continue
  const at = (v: V, k: number): V3 => {
    const z0 = v.h1, z1 = skirtTop(v)
    return [v.o[0] + (v.q[0] - v.o[0]) * k + n[0] * 0.2, v.o[1] + (v.q[1] - v.o[1]) * k + n[1] * 0.2, z0 + (z1 - z0) * k + 0.08]
  }
  poly(band, [at(a, 0.6), at(b, 0.6), at(b, 0.78), at(a, 0.78)], [n[0], n[1], 0.6])
}
// The big folded facets at the south corner (the interstate photo's dark
// triangles at the lower left): two triangles from the corner's eave to
// the ground, creased 1.5 m out from the wall so they shade apart.
{
  const i = 4, a = R[i - 1], c = R[i], b = R[i + 1]
  const top: V3 = [c.o[0], c.o[1], c.h1]
  const crease = (p: XY, q: XY, k: number, out: number): V3 => {
    const m = lerp2(p, q, k), n = outN(p, q)
    return [m[0] + n[0] * out, m[1] + n[1] * out, 0]
  }
  const l0: V3 = [lerp2(c.o, a.o, 0.45)[0], lerp2(c.o, a.o, 0.45)[1], 0]
  const r0: V3 = [lerp2(c.o, b.o, 0.6)[0], lerp2(c.o, b.o, 0.6)[1], 0]
  const foot = crease(a.o, c.o, 0.92, 1.5), foot2 = crease(c.o, b.o, 0.08, 1.5)
  const mid: V3 = [(foot[0] + foot2[0]) / 2, (foot[1] + foot2[1]) / 2, 0]
  const nA = outN(a.o, c.o), nB = outN(c.o, b.o)
  poly(zinc, [l0, mid, top], [nA[0], nA[1], 0.15])
  poly(zinc, [mid, r0, top], [nB[0], nB[1], 0.15])
}

// ---------------------------------------------- the glass wall and prow ---
const nG = outN(A, GW)
const nGlass: V3 = [nG[0], nG[1], 0]                // west-north-west
// GW -> A: the full-height glass, from the ground to the roof
poly(glassWall, [[A[0], A[1], 0], [GW[0], GW[1], 0], [GW[0], GW[1], swZ(...GW)], [A[0], A[1], swZ(...A)]], nGlass)
// A -> B: the glass under the prow triangle's slanting edge
poly(glassWall, [[B[0], B[1], 0], [A[0], A[1], 0], [A[0], A[1], swZ(...A)]], nGlass)
// B -> C: the vertical glass under the sloped glass
const zC = neZ(...C)
poly(glassWall, [[C[0], C[1], 0], [B[0], B[1], 0], [C[0], C[1], zC]], nGlass)
// The prow: the dark triangle facing downtown, and the sloped glass on its
// north side.
const P_A: V3 = [A[0], A[1], swZ(...A)], P_B: V3 = [B[0], B[1], 0], P_C: V3 = [C[0], C[1], zC]
poly(zinc, [P_T, P_A, P_B], [-1, 0.5, -0.2])
poly(glassWall, [P_T, P_B, P_C], [0.3, 1, -0.4])
// the dark blade along the prow's north edge, over the sloped glass
{
  const fn = nrm(cross(sub(P_B, P_T), sub(P_C, P_T)))
  const s = fn[1] > 0 ? 1 : -1
  const off = (p: V3): V3 => [p[0] + s * fn[0] * 0.1, p[1] + s * fn[1] * 0.1, p[2] + s * fn[2] * 0.1]
  const along = (p: V3, q: V3, k: number): V3 => [p[0] + (q[0] - p[0]) * k, p[1] + (q[1] - p[1]) * k, p[2] + (q[2] - p[2]) * k]
  poly(zinc, [off(P_T), off(along(P_T, P_B, 0.2)), off(along(P_C, P_B, 0.14)), off(P_C)], [s * fn[0], s * fn[1], s * fn[2]])
}
// The Legacy Gate's doors: a pale line about 27 m above the plaza across
// the southern three quarters of the glass wall, the door posts under it,
// mullions above, and the frame along the top.
{
  const u = (t: number) => lerp2(GW, A, t)
  const ox = nG[0] * 0.12, oy = nG[1] * 0.12
  const bar = (t0: number, t1: number, z0: (p: XY) => number, z1: (p: XY) => number) => {
    const p = u(t0), q = u(t1)
    poly(trim, [[p[0] + ox, p[1] + oy, z0(p)], [q[0] + ox, q[1] + oy, z0(q)], [q[0] + ox, q[1] + oy, z1(q)], [p[0] + ox, p[1] + oy, z1(p)]], nGlass)
  }
  // Few lines, as the photos read from a distance: the frame along the top
  // and the two ends, and the transom over the five doors.
  const doorTop = 32
  const at = (z: number) => () => z
  bar(0.1, 0.84, at(doorTop - 1.4), at(doorTop))
  bar(0, 0.012, at(5), (p) => swZ(...p))
  bar(0.988, 1, at(5), (p) => swZ(...p))
  bar(0, 1, (p) => swZ(...p) - 1.6, (p) => swZ(...p))
}

// The flashing along the roof's free edges, so no slit opens between the
// roof and the walls, the glass or the fascia under it.
{
  const e = (p: XY): V3 => [p[0], p[1], roofZ(...p)]
  rod(zinc, P_T, P_C, 0.13); rod(zinc, P_T, P_A, 0.11); rod(trim, P_A, e(GW), 0.16)
  for (let i = 11; i < R.length - 1; i++) rod(roof, e(R[i].q), e(R[i + 1].q), 0.11)
}

// ---------------------------------------------------------------- output ---
const parts = [
  { part: zinc, material: finish('usbs-zinc', 0x4f545b) },
  { part: roof, material: finish('usbs-roof', 0x99a1a8) },
  { part: etfe, material: { ...PALETTE.glass, color: 0xd5e2ea } },
  { part: glassWall, material: windowVariant(2, 0xaec6d8) },
  { part: band, material: PALETTE.window },
  { part: trim, material: PALETTE.trim },
]
// Heights above were measured from the street (254.4 m). The map puts y = 0
// 0.3 m under the lowest ground the model touches, which is that street
// (254.41 m, tools/terrain.ts check), so y = 0 is 254.1 m. The west plaza's
// ground, 5 m higher, covers the foot of the walls there.
const LIFT = 0.3
for (const { part } of parts) for (let k = 1; k < part.pos.length; k += 3) if (part.pos[k] > 1e-6) part.pos[k] += LIFT
for (const p of parts) p.part = split(p.part)
const triangles = parts.reduce((s, { part }) => s + part.triangles, 0)
if (triangles > 6500) throw new Error(`Triangle budget exceeded: ${triangles}`)
const glb = writeGlb('U.S. Bank Stadium', parts, {
  license: 'CC0-1.0', frame: 'Y up, -Z north, +X east, metres; origin at ground anchor',
  bearing: 314, elevation: 0, height: zT + LIFT,
})

// ============================================================ close up ===
// Every wall below is one of the building's real planes. They were fitted to
// the lidar and to photos whose cameras were solved together (see the
// header), and meet at shared points, so the shell is closed.
function build() {
  const zn = new Part(), rf = new Part(), film = new Part(), gl = new Part(), dark = new Part(), white = new Part()
  const add = (a: V3, b: V3, k = 1): V3 => [a[0] + b[0] * k, a[1] + b[1] * k, a[2] + b[2] * k]
  const mix = (a: V3, b: V3, t: number): V3 => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t]
  const atZ = (a: V3, b: V3, z: number): V3 => mix(a, b, (z - a[2]) / (b[2] - a[2]))
  const BASE = -LIFT
  /** The point where the edge from `a` through `b` reaches the lowest ground. */
  const foot = (a: V3, b: V3) => atZ(a, b, BASE)
  const MID: V3 = [0, 0, 20]
  /** Normal of a plane through three points, on the side away from `from`. */
  const normal = (a: V3, b: V3, c: V3, from: V3 = MID): V3 => { const n = nrm(cross(sub(b, a), sub(c, a))); return dot(n, sub(a, from)) >= 0 ? n : [-n[0], -n[1], -n[2]] }

  // ------------------------------------------------------- the points ---
  const Tp: V3 = [T[0], T[1], roofZ(...T)], Ap: V3 = [-13.3, 122.3, swZ(-13.3, 122.3)], Gp: V3 = [-105.9, 89.7, swZ(-105.9, 89.7)]
  // the prow's foot lies in the plane of the glass wall
  const Bf: V3 = [2.2, Gp[1] + ((Ap[1] - Gp[1]) * (2.2 - Gp[0])) / (Ap[0] - Gp[0]), BASE], Gf: V3 = [-103.4, Gp[1] + ((Ap[1] - Gp[1]) * (-103.4 - Gp[0])) / (Ap[0] - Gp[0]), BASE]
  const P: V3 = atZ(Tp, Bf, 65.4), U: V3 = atZ(Tp, Bf, 77.3)
  /** Slide `p` level onto the plane through a, b, c. */
  const onto = (p: V3, a: V3, b: V3, c: V3): V3 => { const n = normal(a, b, c), k = dot(sub(p, a), n) / (n[0] ** 2 + n[1] ** 2); return [p[0] - n[0] * k, p[1] - n[1] * k, p[2]] }
  const eastX = (y: number, z: number) => 107.6 - 0.0905 * (y - 26) - 0.1 * z
  const east = (y: number, z: number): V3 => [eastX(y, z), y, z]
  const southY = (x: number, z: number) => -137.7 - 0.146 * (x + 34.3) + 0.148 * z
  const south = (x: number, z: number): V3 => [x, southY(x, z), z]
  const Q: V3 = east(74, 45.6)
  // the foot of the edge between the north sheet and the east front
  const Qf = ((): V3 => {
    const n = normal(P, Q, [103, 94, 0]), y = (dot(n, P) - n[2] * BASE - n[0] * (107.6 + 0.0905 * 26 - 0.1 * BASE)) / (n[1] - n[0] * 0.0905)
    return east(y, BASE)
  })()
  const NEt = east(26, 42.5), EC = east(-58.5, 36.9), EA = east(-56, 32), Ef = ((): V3 => {
    // where the opening's upper edge runs into that corner
    let y = 86, z = 2
    for (let i = 0; i < 20; i++) { z = 32 - (y + 56) * (29 / 138); y = mix(Q, Qf, (Q[2] - z) / (Q[2] - BASE))[1] }
    return east(y, z)
  })()
  const SR: V3 = [13.3, -132.2, 58], SE4: V3 = [74.4, -124.4, 43.7], SRf = foot(SR, [25.4, -136.2, 0])
  const SE4f = onto([73.3, -129.6, BASE], SR, SRf, SE4), CrN = onto([103.5, -77, BASE], SE4, SE4f, EC), BrN = foot(EA, [97, -31, 2])
  const SL = south(6.5, 56), SLf = foot(SL, south(-12.3, 0))
  // the whole south-west front is one plane, from the west corner to the south one
  const swA: V3 = [-112.5, -1, 36.5], swB: V3 = [-82.5, -125.2, 36.5], swC: V3 = [-120.6, 18.5, 0]
  const swOn = (y: number, z: number): V3 => { const n = normal(swA, swB, swC); return [swA[0] - (n[1] * (y - swA[1]) + n[2] * (z - swA[2])) / n[0], y, z] }
  const SC = swB, SA = swOn(-119, 32.5), FL = swOn(-76, BASE), CR: V3 = [-92.5, -132.5, BASE], FR = foot(SC, south(-43, 0))
  const S5 = mix(SC, SL, 39 / 90.5)
  const K2t = swOn(-45, 37.3), K1t = swOn(-0.6, 37.5), K1f = swOn(19.8, BASE), SF = mix(K1t, K1f, 39.5 / 43.7)
  const W3 = mix(K2t, SC, 0.8)

  // ------------------------------------------------------------- walls ---
  /** A planar outline, facing away from the middle (or along `n`). */
  const wall = (p: Part, R: V3[], n?: V3) => {
    const f = n ?? normal(R[0], R[1], R[2]), ax = nrm(sub(R[1], R[0])), ay = cross(f, ax)
    const F = R.map((r) => [dot(sub(r, R[0]), ax), dot(sub(r, R[0]), ay)] as XY)
    for (const [a, b, c] of earcut(F)) poly(p, [R[a], R[b], R[c]], f)
    return f
  }
  const nW = wall(zn, [Tp, Ap, Bf])
  const nG2 = wall(gl, [Gf, Bf, Ap, Gp])
  wall(gl, [Gp, Gf, K1f])
  const nS1 = wall(zn, [Gp, SF, K1t]); wall(zn, [Gp, K1f, SF])
  const nS3 = wall(zn, [SC, K2t, K1t, SF, SA])
  const nSlit = wall(gl, [SA, SF, K1f, FL]); wall(zn, [SC, SA, FL])
  const nFl = wall(zn, [SC, FL, CR]), nFold = wall(zn, [SC, CR, FR])
  const nS = wall(zn, [SC, FR, SLf, SL])
  const nS4 = wall(zn, [SR, SRf, SE4f, SE4])
  const nE1 = wall(zn, [SE4, SE4f, CrN, EC])
  wall(zn, [EC, CrN, BrN]); wall(dark, [EC, EA, BrN], [-0.5, -0.8, -0.4])
  const nEg = wall(gl, [EA, BrN, Qf]); wall(gl, [EA, Qf, Ef])
  const nE = wall(zn, [Q, NEt, EC, EA, Ef])
  const nN = wall(zn, [P, Q, Ef]); wall(zn, [P, Ef, Qf])

  // ------------------------------------- the snow gutter and the eaves ---
  // Behind the walls' top edge runs an open gutter, then the glazed
  // clerestory, and over it the roof's dark fascia.
  type St = { w: V3; f: number; i: XY; q: XY; g?: XY }
  const Eq = lerp2(T, [14, -134.8], 303.6 / 307.3)
  const ring: St[] = [
    { w: Q, f: Q[2], i: [94.5, 67.5], q: [99.4, 64.2] },
    { w: mix(Q, NEt, 0.24), f: 39, i: [97.6, 60], q: [99.6, 62] },
    { w: NEt, f: 34, i: [97.8, 26], q: [100, 26] },
    { w: EC, f: 33, i: [98.6, -60.7], q: [100.6, -62], g: [109.2, -59.2] },
    { w: SE4, f: 37.5, i: [75.8, -108.4], q: [77.4, -110.2] },
    { w: SR, f: 58, i: [13.3, -129.74], q: [15.3, -130.9] },
    { w: SL, f: 56, i: [6.5, -129.78], q: [6.5, -130.9] },
    { w: S5, f: 40.7, i: [-45, -124.6], q: [-45, -126.6] },
    { w: SC, f: 32, i: [-76.8, -118], q: [-78.8, -119.8] },
    { w: W3, f: 32.5, i: [-81, -108.8], q: [-83, -109.4] },
    { w: K2t, f: 36, i: [-95.2, -44], q: [-97.2, -44.4] },
    { w: K1t, f: 36.6, i: [-105.8, 0.5], q: [-108, 0] },
    { w: Gp, f: Gp[2], i: [Gp[0], Gp[1]], q: [Gp[0], Gp[1]] },
  ]
  const ez = (s: St) => roofZ(...s.q)
  const thick = (s: St) => (s === ring[ring.length - 1] ? 0 : s === ring[0] ? 3.6 : 2.6)
  const I0 = (s: St): V3 => [s.i[0], s.i[1], s.f], I1 = (s: St): V3 => [s.i[0], s.i[1], Math.max(s.f, ez(s) - thick(s) * 1.35)]
  const F0 = (s: St): V3 => [s.q[0], s.q[1], ez(s) - thick(s)], F1 = (s: St): V3 => [s.q[0], s.q[1], ez(s)]
  /** Two triangles; vanishing ones are dropped. `n` only says which side shows. */
  const quad = (p: Part, a: V3, b: V3, c: V3, d: V3, n: V3) => {
    for (const t of [[a, b, c], [a, c, d]] as V3[][]) if (Math.hypot(...cross(sub(t[1], t[0]), sub(t[2], t[0]))) > 1e-4) poly(p, t, n)
  }
  const UP: V3 = [0, 0, 1], DOWN: V3 = [0, 0, -1]
  for (let k = 1; k < ring.length; k++) {
    const a = ring[k - 1], b = ring[k], o = outN([a.w[0], a.w[1]], [b.w[0], b.w[1]]), out: V3 = [-o[0], -o[1], 0], inn: V3 = [o[0], o[1], 0]
    if (k !== 6) { // the slot has no wall in front of it
      const ga = a.g ?? a.w, gb = b.g ?? b.w, fa: V3 = [ga[0], ga[1], a.f], fb: V3 = [gb[0], gb[1], b.f]
      quad(zn, a.w, b.w, fb, fa, inn)
      quad(rf, fa, fb, I0(b), I0(a), UP)
      quad(gl, I0(a), I0(b), I1(b), I1(a), out)
      // posts of the clerestory
      const L = Math.hypot(b.i[0] - a.i[0], b.i[1] - a.i[1]), m = Math.floor(L / 4)
      for (let j = 1; j < m; j++) {
        const t = j / m, e = 0.14 / L, g = (t: number, up: boolean) => add(mix(up ? I1(a) : I0(a), up ? I1(b) : I0(b), t), out, 0.1)
        if (g(t, true)[2] - g(t, false)[2] > 0.8) quad(white, g(t - e, false), g(t + e, false), g(t + e, true), g(t - e, true), out)
      }
      // the white coping on the wall's edge
      const c = (v: V3, u: number, z: number): V3 => [v[0] + out[0] * u, v[1] + out[1] * u, v[2] + z]
      if (k > 1 && k < 12) { quad(rf, c(a.w, 0.12, -0.5), c(b.w, 0.12, -0.5), c(b.w, 0.12, 0.12), c(a.w, 0.12, 0.12), out); quad(rf, c(a.w, 0.12, 0.12), c(b.w, 0.12, 0.12), c(b.w, -0.6, 0.12), c(a.w, -0.6, 0.12), UP); quad(rf, c(a.w, -0.6, 0.12), c(b.w, -0.6, 0.12), c(b.w, -0.6, -0.4), c(a.w, -0.6, -0.4), inn); quad(rf, c(a.w, 0.12, -0.5), c(b.w, 0.12, -0.5), c(b.w, -0.6, -0.4), c(a.w, -0.6, -0.4), DOWN)
        const along = nrm(sub(b.w, a.w))
        for (const [e, d] of [[a.w, -1], [b.w, 1]] as const) poly(rf, [c(e, 0.12, -0.5), c(e, 0.12, 0.12), c(e, -0.6, 0.12), c(e, -0.6, -0.4)], [along[0] * d, along[1] * d, along[2] * d])
      }
    }
    quad(zn, F0(a), F0(b), I1(b), I1(a), DOWN)
    quad(zn, F0(a), F0(b), F1(b), F1(a), out)
  }
  // ---------------------------------------------------- the north side ---
  // One sloped sheet of glass from the prow's edge back to the corner; the
  // zinc sheet stands in front of it.
  const r0 = ring[0], Q2 = I0(r0), G2 = I1(r0)
  // its two long edges are not in one plane, so it is ruled between them, with the posts on the sheet itself
  {
    const m = Math.round(Math.hypot(...sub(Q2, P)) / 3), lo = (k: number) => mix(P, Q2, k / m), hi = (k: number) => mix(U, G2, k / m)
    for (let k = 0; k < m; k++) quad(gl, lo(k), lo(k + 1), hi(k + 1), hi(k), normal(lo(k), lo(k + 1), hi(k)))
    for (let k = 1; k < m; k++) {
      const a = lo(k), b = hi(k), L = Math.hypot(...sub(b, a)), n = normal(a, lo(k + 1), b), s = nrm(cross(n, sub(b, a))), at = (t: number, w: number) => add(add(mix(a, b, t), s, w), n, 0.13)
      if (L > 1) quad(white, at(0.12 / L, -0.08), at(0.12 / L, 0.08), at(1 - 0.12 / L, 0.08), at(1 - 0.12 / L, -0.08), n)
    }
  }
  quad(rf, P, Q, Q2, P, UP)
  {
    // the lower glass, from the prow's edge back to the sheet's foot
    const nLow = wall(gl, [P, Bf, Qf])
    grid(gl, white, [P, Bf, Qf], nLow, 2.8, 5.5, 0.16)
    returnEdge([P, Bf, Qf], nLow, P, Qf, 2.2, 3)
    // the entrances at its foot
    const on = (x: number, z: number): V3 => [x, P[1] - (nLow[0] * (x - P[0]) + nLow[2] * (z - P[2])) / nLow[1], z]
    for (const x0 of [22, 38, 54]) {
      bar(white, on(x0, 8.3), on(x0 + 9, 8.3), 0.9, 0.8, nLow)
      for (let k = 0; k < 4; k++) plate(dark, [on(x0 + 0.2 + k * 2.25, BASE + 0.2), on(x0 + 2.05 + k * 2.25, BASE + 0.2), on(x0 + 2.05 + k * 2.25, 7.7), on(x0 + 0.2 + k * 2.25, 7.7)], nLow, 0.26)
    }
  }
  poly(dark, [Tp, U, G2], DOWN); poly(dark, [Tp, G2, F0(r0)], DOWN)
  poly(zn, [Tp, F0(r0), F1(r0)], [0.7, 0.6, 0])

  // --------------------------------------------------------- the slot ---
  const slotY = (z: number) => -130.9 + 0.02 * z
  {
    const a: V3 = [SLf[0], slotY(BASE), BASE], b: V3 = [SRf[0], slotY(BASE), BASE]
    const [r, l] = [ring[5], ring[6]]
    const R = [a, b, I0(r), I1(r), I1(l), I0(l)]
    wall(gl, R, [0, -1, 0])
    poly(dark, [SL, SLf, a], [1, 0, 0]); poly(dark, [SL, a, I0(l)], [1, 0, 0])
    poly(dark, [SR, SRf, b], [-1, 0, 0]); poly(dark, [SR, b, I0(r)], [-1, 0, 0])
    grid(gl, white, R, [0, -1, 0], 2.6, 4.2, 0.18)
    // the white canopy across it, on the line of the stripe
    const y = (z: number) => slotY(z) + 0.05, x0 = atZ(SL, SLf, 17)[0], x1 = atZ(SR, SRf, 17)[0]
    const lo = 16.2, hi = 17.6, yo = -136
    quad(white, [x0, yo, lo], [x1, yo, lo], [x1, yo, hi], [x0, yo, hi], [0, -1, 0])
    quad(white, [x0, yo, hi], [x1, yo, hi], [x1, y(hi), hi], [x0, y(hi), hi], UP)
    quad(white, [x0, yo, lo], [x1, yo, lo], [x1, y(lo), lo], [x0, y(lo), lo], DOWN)
    quad(white, [x0, yo, lo], [x0, y(lo), lo], [x0, y(hi), hi], [x0, yo, hi], [-1, 0, 0])
    quad(white, [x1, yo, lo], [x1, y(lo), lo], [x1, y(hi), hi], [x1, yo, hi], [1, 0, 0])
  }

  // --------------------------------------------- lines laid on a plane ---
  /** A flat strip from a to b on a plane, `wd` wide, `off` proud. */
  function strip(p: Part, a: V3, b: V3, n: V3, wd: number, off: number) {
    const d = nrm(sub(b, a)), s = cross(n, d), o = (v: V3, k: number): V3 => add(add(v, s, k * wd / 2), n, off)
    const R = [o(a, -1), o(b, -1), o(b, 1), o(a, 1)]
    if (wd > 0.3) plate(p, R.map((r) => add(r, n, -off)), n, off)
    else poly(p, R, n)
  }
  /** The dark underside along a sheet's lower edge a→b, over the pane R below it. */
  function returnEdge(R: V3[], n: V3, a: V3, b: V3, wd: number, stop = 0) {
    const d = nrm(sub(b, a)); let s = cross(n, d); const c = R.reduce((t, r) => add(t, r, 1 / R.length), [0, 0, 0] as V3)
    if (dot(sub(c, a), s) < 0) s = [-s[0], -s[1], -s[2]]
    const L = Math.hypot(...sub(b, a)) - 0.02 - stop, o = (t: number, w: number) => add(add(a, d, t), s, w)
    plate(dark, [o(wd * 1.5, 0), o(L, 0), o(L - wd, wd), o(wd * 3, wd)], n, 0.35)
  }
  /** The edge a→b moved `k` into its own wall (whose other corner is `c`), so nothing laid there overhangs. */
  function inset(a: V3, b: V3, c: V3, k: number): [V3, V3] {
    const d = nrm(sub(b, a)), t = sub(c, a), v = nrm(add(t, d, -dot(t, d)))
    return [add(a, v, k), add(b, v, k)]
  }
  /** A closed plate, `h` thick, standing on a plane. */
  function plate(p: Part, R: V3[], n: V3, h: number) {
    const top = R.map((r) => add(r, n, h)), c = R.reduce((t, r) => add(t, r, 1 / R.length), [0, 0, 0] as V3)
    poly(p, top, n)
    R.forEach((r, i) => { const j = (i + 1) % R.length; poly(p, [r, R[j], top[j], top[i]], sub(mix(r, R[j], 0.5), c)) })
  }
  /** Uprights and rails over a convex pane, cut to its outline. */
  function grid(_: Part, p: Part, R: V3[], n: V3, du: number, dv: number, wd: number, off = 0.13) {
    const u = nrm(cross(UP, n)), v = cross(n, u), O = R[0]
    for (const [d, e, step, lift] of [[u, v, du, 0], [v, u, dv, 0.07]] as [V3, V3, number, number][]) {
      if (!step) continue
      const k = R.map((r) => dot(sub(r, O), d)), lo = Math.min(...k), hi = Math.max(...k)
      for (let s = Math.ceil((lo + 0.4) / step) * step; s < hi - 0.4; s += step) {
        const hit: number[] = []
        R.forEach((r, i) => { const q = R[(i + 1) % R.length], a = k[i] - s, b = k[(i + 1) % R.length] - s; if ((a >= 0) !== (b >= 0)) hit.push(dot(sub(mix(r, q, a / (a - b)), O), e)) })
        if (hit.length < 2) continue
        const h0 = Math.min(...hit) + 0.12, h1 = Math.max(...hit) - 0.12
        if (h1 - h0 < 0.8) continue
        const at = (h: number) => add(add(O, d, s), e, h)
        strip(p, at(h0), at(h1), n, wd, off + lift)
      }
    }
  }
  // the zinc's long seams (their spacing is not to scale: the real courses are finer)
  const seam = (R: V3[], n: V3) => grid(zn, dark, R, n, 0, 3.4, 0.1, 0.07)
  seam([Gp, K1f, K1t], nS1); seam([SC, K2t, K1t, SF, SA], nS3); seam([SC, FL, CR], nFl); seam([SC, CR, FR], nFold)
  seam([SC, FR, SLf, SL], nS); seam([SR, SRf, SE4f, SE4], nS4); seam([SE4, SE4f, CrN, EC], nE1)
  seam([NEt, EC, EA, Ef, Q], nE); seam([P, Q, Qf], nN); seam([Tp, Ap, Bf], nW)
  grid(gl, white, [Gp, Gf, K1f], normal(Gp, Gf, K1f), 3.2, 6.4, 0.16)
  grid(gl, white, [SA, SF, K1f, FL], nSlit, 3.2, 6.4, 0.16)
  returnEdge([Gp, Gf, K1f], normal(Gp, Gf, K1f), Gp, K1f, 1.4, 6); returnEdge([SA, SF, FL], nSlit, SA, SF, 1.4, 24)
  returnEdge([EA, BrN, Qf], nEg, EA, BrN, 1.4, 1.2)
  strip(white, ...inset(add(P, sub(Q, P), 0.02), Q, Qf, 0.27), nN, 0.5, 0.2)
  grid(gl, white, [EA, BrN, Qf], nEg, 3.2, 5.2, 0.16)

  // the white stripe that runs round the south, east and north-east
  const stripe = (a: V3, b: V3, n: V3) => strip(white, a, b, n, 1.3, 0.2)
  stripe(atZ(SC, FR, 18.4), atZ(SL, SLf, 22.6), nS)
  stripe(atZ(SC, CR, 16.2), atZ(SC, FR, 18.4), nFold); stripe(atZ(SC, FL, 14.8), atZ(SC, CR, 16.2), nFl)
  stripe(atZ(SA, FL, 14.8), swOn(-26, 6.5), nSlit)
  stripe(atZ(SR, SRf, 17.4), atZ(SE4, SE4f, 25), nS4)
  stripe(atZ(SE4, SE4f, 25), atZ(EC, CrN, 19.6), nE1)
  stripe(atZ(EC, CrN, 19.6), atZ(EC, BrN, 17.6), normal(EC, CrN, BrN))
  stripe(atZ(EA, BrN, 17.4), atZ(EA, Qf, 6), nEg)

  // dark louvred panels in the zinc, [upper left, lower right] as seen
  const panel = (on: (h: number, z: number) => V3, n: V3, L: number[][]) => {
    for (const [h0, z0, h1, z1] of L) plate(dark, [on(h0, z1), on(h1, z1), on(h1, z0), on(h0, z0)], n, 0.16)
  }
  panel(south, nS, [[-74.6, 31.2, -67.1, 26.5], [-44.8, 30, -43.2, 26.9], [-32.5, 30, -28.1, 26.4], [-20.5, 30.1, -15.8, 26.4]])
  const onS4 = (x: number, z: number): V3 => { const n = normal(SR, SRf, SE4f); return [x, SR[1] - (n[0] * (x - SR[0]) + n[2] * (z - SR[2])) / n[1], z] }
  panel(onS4, nS4, [[42.5, 29.7, 47.2, 26.4], [52.6, 29.8, 57.1, 26.3]])
  panel(east, nE, [[42.3, 28.4, 48.5, 24.4], [54.2, 28.2, 60, 24.2], [73, 28.5, 75.5, 24.6], [73, 19.7, 78, 16], [79.5, 19.8, 84.5, 16], [66, 14.8, 73, 11.4], [75.5, 14.9, 82, 11.4]])
  const onN = (x: number, z: number): V3 => [x, P[1] - (nN[0] * (x - P[0]) + nN[2] * (z - P[2])) / nN[1], z]
  const onS1 = (y: number, z: number): V3 => [Gp[0] - (nS1[1] * (y - Gp[1]) + nS1[2] * (z - Gp[2])) / nS1[0], y, z]
  panel(onS1, nS1, [[39.3, 30, 35.7, 26.7], [27, 30, 23.7, 26.7], [20.5, 30, 17, 26.7], [19.5, 15.5, 14, 11]])
  panel(swOn, nS3, [[5, 15.4, -2.5, 10.2], [-9.6, 15.4, -14, 10.2], [-8, 28.6, -11, 25.4], [-14.5, 28.6, -18, 25.4], [-25, 28.6, -29, 25.4]])
  panel(onN, nN, [[90.7, 27.7, 88, 24.8], [86.2, 27.9, 83.6, 25], [93.4, 19.5, 90, 16.4]])

  // ------------------------------------------------- the west glass wall ---
  grid(gl, white, [Gf, Bf, Ap, Gp], nG2, 2.1, 3.3, 0.12)
  const onG = (x: number, z: number, off = 0): V3 => add([x, Gp[1] + ((Ap[1] - Gp[1]) * (x - Gp[0])) / (Ap[0] - Gp[0]), z], nG2, off)
  /** A bar standing out of the glass. */
  function bar(p: Part, a: V3, b: V3, wd: number, out: number, n: V3) {
    const d = nrm(sub(b, a)), s = cross(n, d), c = (v: V3, k: number, o: number): V3 => add(add(v, s, (k * wd) / 2), n, o)
    poly(p, [c(a, -1, out), c(b, -1, out), c(b, 1, out), c(a, 1, out)], n)
    for (const k of [-1, 1]) poly(p, [c(a, k, 0), c(b, k, 0), c(b, k, out), c(a, k, out)], [s[0] * k, s[1] * k, s[2] * k])
    for (const [e, k] of [[a, -1], [b, 1]] as const) poly(p, [c(e, -1, 0), c(e, 1, 0), c(e, 1, out), c(e, -1, out)], [d[0] * k, d[1] * k, d[2] * k])
  }
  const railZ = (x: number) => 34 + ((x + 11.2) * 5.7) / 79.3
  bar(white, onG(-11.2, 34), onG(-90.5, 28.3), 0.7, 0.45, nG2)
  for (const x of [-11.2, -26.7, -42.5, -58.5, -74.6, -90.5]) bar(white, onG(x, BASE), onG(x, railZ(x) - 0.2), 0.6, 0.4, nG2)
  bar(white, ...inset(Gp, mix(Gp, Ap, 0.997), Bf, 0.57), 1.1, 0.5, nG2)
  bar(white, ...inset(atZ(Gp, Gf, BASE + 0.4), atZ(Gp, Gf, Gp[2] - 1.2), Bf, 0.82), 1.6, 0.6, nG2)
  // the entrance doors at its foot, in seven groups
  for (const [a, b] of [[-3, -9.4], [-15.2, -24], [-30.7, -39.5], [-46, -55], [-62, -71], [-77, -86], [-93, -99]]) {
    bar(white, onG(a, 8.9), onG(b, 8.9), 1.1, 0.8, nG2)
    const m = Math.round((a - b) / 2.2), w = (a - b) / m
    for (let k = 0; k < m; k++) plate(dark, [onG(a - k * w - 0.2, BASE), onG(a - (k + 1) * w + 0.2, BASE), onG(a - (k + 1) * w + 0.2, 8.2), onG(a - k * w - 0.2, 8.2)], nG2, 0.26)
  }

  // ---------------------------------------------------------- the prow ---
  // the screen on it, drawn switched off in its deep frame
  const onW = (x: number, z: number, off = 0): V3 => add([x, Tp[1] - (nW[0] * (x - Tp[0]) + nW[2] * (z - Tp[2])) / nW[1], z], nW, off)
  {
    const R = [onW(3.9, 50.3), onW(2.5, 36.9), onW(-3.8, 36.9), onW(-6.6, 50.4)], c = R.reduce((s, r) => add(s, r, 0.25), [0, 0, 0] as V3)
    const big = R.map((r) => add(c, sub(r, c), 1.07)), top = big.map((r) => add(r, nW, 1.3))
    poly(zn, top, nW)
    big.forEach((r, i) => { const j = (i + 1) % 4; poly(zn, [r, big[j], top[j], top[i]], nrm(sub(mix(r, big[j], 0.5), c))) })
    poly(dark, R.map((r) => add(r, nW, 1.4)), nW)
    bar(zn, onW(3.05, 36), onW(2.3, 28.1), 0.5, 1, nW)
  }

  // ---------------------------------------------------------- the roof ---
  const NEr = ring.slice(0, 6).map((s) => s.q), SWr = ring.slice(6).map((s) => s.q)
  surface(rf, [T, Eq, ring[5].q, ...NEr.slice(0, 5).reverse()], neZ)
  surface(rf, [T, [Ap[0], Ap[1]], ...[...SWr].reverse(), Eq], swZ)
  poly(zn, [[...ring[6].q, ez(ring[6])], [...Eq, roofZ(...Eq)], [...ring[5].q, ez(ring[5])]], [0, -1, 0])
  {
    // the film: air cushions, across the slope, 3.27 m apart
    const E0: XY[] = [[-11, 112.5], [-101, 82.5], [-104.5, 0], [-93.5, -44], [-79.5, -108], [-73.5, -117.5], [-45, -123.4], [9, -124.5]]
    const SL2 = 0.345, key = (p: XY) => p[1] - SL2 * p[0]
    const ks = E0.map(key), top = Math.max(...ks), low = Math.min(...ks), pitch = 3.27
    const ends = (k: number): [XY, XY] | null => {
      const h: XY[] = []
      E0.forEach((p, i) => { const q = E0[(i + 1) % E0.length], a = ks[i] - k, b = ks[(i + 1) % E0.length] - k; if ((a >= 0) !== (b >= 0)) h.push(lerp2(p, q, a / (a - b))) })
      return h.length < 2 ? null : h[0][0] < h[1][0] ? [h[0], h[1]] : [h[1], h[0]]
    }
    const n = Math.floor((top - low - 1.2) / pitch), k0 = top - 0.6
    const v3 = (p: XY, h: number): V3 => [p[0], p[1], swZ(...p) + h]
    for (let c = 0; c < n; c++) {
      const rows = [[0, 0.14], [0.2, 0.7], [0.5, 0.95], [0.8, 0.7], [1, 0.14]].map(([t, h]) => [ends(k0 - (c + t) * pitch), h] as const)
      if (rows.some(([e]) => !e)) continue
      for (let i = 1; i < rows.length; i++) {
        const [a, ha] = rows[i - 1], [b, hb] = rows[i]
        quad(film, v3(a![0], ha), v3(b![0], hb), v3(b![1], hb), v3(a![1], ha), UP)
        for (const s of [0, 1]) quad(film, v3(a![s], -0.02), v3(b![s], -0.02), v3(b![s], hb), v3(a![s], ha), [a![s][0] + b![s][0] + 100, a![s][1] + b![s][1] + 20, 0])
      }
      if (c === 0) quad(film, v3(rows[0][0]![0], -0.02), v3(rows[0][0]![1], -0.02), v3(rows[0][0]![1], 0.14), v3(rows[0][0]![0], 0.14), [0, 1, 0])
      if (c === n - 1) quad(film, v3(rows[4][0]![0], -0.02), v3(rows[4][0]![1], -0.02), v3(rows[4][0]![1], 0.14), v3(rows[4][0]![0], 0.14), [0, -1, 0])
    }
  }
  {
    // the ridge's walkway rail and its masts
    const at = (t: number, up: number): V3 => { const p = lerp2(T, Eq, t); return [p[0] + 1.6, p[1], roofZ(p[0] + 1.6, p[1]) + up] }
    const box = (a: V3, r: number, h: number, p = rf) => { const f = (z: number, k: number): V3[] => [[a[0] - k, a[1] - k, z], [a[0] + k, a[1] - k, z], [a[0] + k, a[1] + k, z], [a[0] - k, a[1] + k, z]]; p.loft([f(a[2] - 0.2, r), f(a[2] + h, r)]); p.cap(f(a[2] + h, r), true) }
    for (let i = 1; i < 36; i++) box(at(0.05 + (i * 0.93) / 36, 0), 0.09, 1.5, zn)
    const a = at(0.075, 1.4), b = at(0.955, 1.4)
    for (const [dx, dz, e, f] of [[0.1, 0, 0, 0.18], [-0.1, 0, 0, 0.18]] as const) poly(zn, [add(a, [dx, 0, dz]), add(b, [dx, 0, dz]), add(b, [dx + e, 0, f]), add(a, [dx + e, 0, f])], [Math.sign(dx), 0, 0])
    poly(zn, [add(a, [-0.1, 0, 0.18]), add(a, [0.1, 0, 0.18]), add(b, [0.1, 0, 0.18]), add(b, [-0.1, 0, 0.18])], UP)
    poly(zn, [add(a, [-0.1, 0, 0]), add(a, [0.1, 0, 0]), add(b, [0.1, 0, 0]), add(b, [-0.1, 0, 0])], DOWN)
    for (const t of [0.03, 0.39, 0.75]) box(at(t, 0), 0.16, 6, zn)
  }

  // the flashing along the roof's long free edges: closed square rods, centred on the edge
  rod(zn, Tp, F1(r0), 0.13); rod(zn, Tp, Ap, 0.11); rod(white, Ap, Gp, 0.16)

  // --------------------------------------------------------- the signs ---
  /** One lower-case letter as centre-lines; x-height 1, `h` half the stroke. Returns its width. */
  const letter = (p: Pen, c: string, x: number, h: number, w: number): number => {
    const a = h, b = w - h, t = 1 - h, m = w / 2, A = 1.36
    const bowl = () => p.circle([x + m, 0.5], m - h, 0.5 - h, 12)
    if (c === 'b') { p.moveTo([x + a, 0]).lineTo([x + a, A]); bowl() }
    if (c === 'd') { p.moveTo([x + b, 0]).lineTo([x + b, A]); bowl() }
    if (c === 'a') { p.moveTo([x + a, 0.72]).quadTo([x + a + 0.03, t], [x + m, t], 4).quadTo([x + b, t], [x + b, 0.68], 4).lineTo([x + b, 0]); p.circle([x + m - 0.03, 0.31], m - h, 0.31 - h, 12) }
    if (c === 'n' || c === 'm') {
      p.moveTo([x + a, 0]).lineTo([x + a, 1])
      const k = c === 'm' ? 2 : 1, s = (b - a) / k
      for (let i = 0; i < k; i++) { const l = x + a + i * s; p.moveTo([l, 0.55]).quadTo([l, t], [l + s * 0.55, t], 4).quadTo([l + s, t], [l + s, 0.6], 4).lineTo([l + s, 0]) }
    }
    if (c === 'u') { p.moveTo([x + a, 1]).lineTo([x + a, 0.4]).quadTo([x + a, h], [x + m - 0.04, h], 4).quadTo([x + b, h], [x + b, 0.45], 4); p.moveTo([x + b, 0]).lineTo([x + b, 1]) }
    if (c === 'k') { p.moveTo([x + a, 0]).lineTo([x + a, A]); p.moveTo([x + b - 0.03, 1]).lineTo([x + a, 0.42]); p.moveTo([x + a + 0.2, 0.55]).lineTo([x + b, 0]) }
    if (c === 'i') { p.moveTo([x + a, 0]).lineTo([x + a, 1]); p.moveTo([x + a, 1.16]).lineTo([x + a, A]) }
    if (c === 't') { p.moveTo([x + m, 1.28]).lineTo([x + m, 0.3]).quadTo([x + m, h], [x + w, h], 4); p.moveTo([x, t]).lineTo([x + w, t]) }
    if (c === 's') p.moveTo([x + b, 0.7]).quadTo([x + b - 0.02, t], [x + m, t], 4).quadTo([x + a, t], [x + a, 0.74], 4).quadTo([x + a, 0.57], [x + m, 0.5], 4).quadTo([x + b, 0.43], [x + b, 0.27], 4).quadTo([x + b, h], [x + m, h], 4).quadTo([x + a, h], [x + a, 0.31], 4)
    return w
  }
  const word = (s: string, W: Record<string, number>, h: number, gap: number) => {
    const p = new Pen(); let x = 0
    for (const c of s) x += letter(p, c, x, h, W[c]) + gap
    return { p, w: x - gap }
  }
  const us = word('us', { u: 0.94, s: 0.92 }, 0.125, 0.14), bank = word('bank', { b: 1.02, a: 0.98, n: 0.98, k: 1.04 }, 0.15, 0.13), stad = word('stadium', { s: 0.84, t: 0.5, a: 0.86, d: 0.92, i: 0.15, u: 0.86, m: 1.36 }, 0.075, 0.2)
  const SHIELD: XY[] = [[0, -0.27], [1.3, -0.62], [2.6, -0.27], [2.6, 1.36], [0, 1.36]]
  /** The bank's shield and the name after it, in one line or with "stadium" below. */
  const sign = (place: (u: number, v: number, w: number) => V3, one: boolean, ink: Part, paper: Part, d: number) => {
    const n = nrm(sub(place(0, 0, 1), place(0, 0, 0)))
    poly(ink, SHIELD.map(([u, v]) => place(u, v, d)), n)
    SHIELD.forEach((p, i) => { const q = SHIELD[(i + 1) % 5], o = sub(place((p[0] + q[0]) / 2, (p[1] + q[1]) / 2, 0), place(1.3, 0.4, 0)); poly(ink, [place(p[0], p[1], 0), place(q[0], q[1], 0), place(q[0], q[1], d), place(p[0], p[1], d)], o) })
    const put = (w: { p: Pen }, u0: number, v0: number, wd: number, part: Part, base: number, dep: number) => { const t = new Part(); strokes(t, w.p.paths, { width: wd, depth: dep, place: (u, v, k) => place(u0 + u, v0 + v, base + k) })
      // tight bends can fold a stroke's front over; turn those pieces back
      for (let k = 0; k < t.pos.length; k += 9) {
        const [a, b, c] = [0, 3, 6].map((q): V3 => [t.pos[k + q], -t.pos[k + q + 2], t.pos[k + q + 1]]), m = nrm(cross(sub(b, a), sub(c, a)))
        if (dot(m, n) < -0.9) part.tri(a, c, b)
        else part.tri(a, b, c)
      }
    }
    put(us, 0.3, 0, 0.25, paper, d - 0.02, 0.14)
    put(bank, 2.75, 0, 0.3, ink, 0, d)
    if (one) put(stad, 2.75 + bank.w + 0.16, 0, 0.15, ink, 0, d)
    else put(stad, 2.35, -1.72, 0.15, ink, 0, d)
  }
  /** Letters on a plane: `a` the first baseline point, `b` a point further along it. */
  const onPlane = (a: V3, b: V3, n: V3, s: number) => { const u = nrm(sub(b, a)), v = cross(n, u); return (x: number, y: number, w: number) => add(add(add(a, u, x * s), v, y * s), n, w + 0.02) }
  const full = 2.75 + bank.w + 0.16 + stad.w
  { // the prow (two lines)
    const a = onW(5.4, 71.9), b = onW(-5.6, 70.2), L = Math.hypot(...sub(b, a))
    sign(onPlane(a, b, nW, L / (2.75 + bank.w)), false, white, zn, 0.5)
  }
  { // the south-east front (two lines)
    const a = south(-27.4, 43.2), b = south(-12.8, 43.2)
    sign(onPlane(a, b, nS, Math.hypot(...sub(b, a)) / (2.75 + bank.w)), false, white, zn, 0.5)
  }
  { // the north-east front, one line
    const a = east(31, 35.9), b = east(67, 36.1)
    sign(onPlane(a, b, nE, Math.hypot(...sub(b, a)) / full), true, white, zn, 0.5)
  }
  { // the south-west front, one line, close to the west corner
    const a = swOn(-4, 31), b = swOn(-37.5, 31)
    sign(onPlane(a, b, nS3, Math.hypot(...sub(b, a)) / full), true, white, zn, 0.5)
  }
  { // across the roof, grey on grey, 143 m long
    const a: V3 = [38, -75, 0], s = 143 / full
    sign((u, v, w) => { const x = a[0] - v * s, y = a[1] + u * s; return [x, y, neZ(x, y) + w + 0.02] }, true, zn, rf, 0.16)
  }

  const out = [
    { part: zn, material: finish('usbs-zinc', 0x4f545b) },
    { part: rf, material: finish('usbs-roof', 0x99a1a8) },
    { part: film, material: { ...PALETTE.glass, color: 0xd5e2ea } },
    { part: gl, material: windowVariant(2, 0xaec6d8) },
    { part: dark, material: finish('usbs-dark', 0x2b2d30) },
    { part: white, material: PALETTE.trim },
  ]
  for (const o of out) o.part = split(o.part)
  for (const { part } of out) for (let k = 1; k < part.pos.length; k += 3) part.pos[k] += LIFT
  return out
}

if (import.meta.main) {
  await Bun.write(new URL('../models/msp-us-bank-stadium.glb', import.meta.url), glb)
  console.log(`msp-us-bank-stadium.glb: ${triangles} triangles, ${glb.length} bytes`)
  const close = build(), tris = close.reduce((s, { part }) => s + part.triangles, 0)
  const fine = writeGlb('U.S. Bank Stadium', close, {
    license: 'CC0-1.0', frame: 'Y up, -Z north, +X east, metres; origin at ground anchor',
    bearing: 314, elevation: 0, height: zT + LIFT,
  })
  if (tris > 40000 || fine.length > 1.45e6) throw new Error(`Over the close-up budget: ${tris} triangles, ${fine.length} bytes`)
  await Bun.write(new URL('../models/msp-us-bank-stadium.detail.glb', import.meta.url), fine)
  console.log(`msp-us-bank-stadium.detail.glb: ${tris} triangles, ${fine.length} bytes (${close.map((p) => `${p.material.name} ${p.part.triangles}`).join(', ')})`)
}
