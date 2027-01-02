/**
 * Seoul World Cup Stadium (서울월드컵경기장, Sangam-dong, Mapo-gu; architect
 * Ryu Choon-soo, roof engineered by Geiger Engineers, opened 10 November
 * 2001): original procedural geometry, CC0-1.0.
 * bun generators/seoul-world-cup-stadium.ts   (writes the low and the .detail model)
 *
 * This file also exports the small kit (rings, smooth strips, tubes,
 * superellipses) used by other stadium models; its own build runs only under
 * `import.meta.main`.
 *
 * Map frame: x east, y north, z up, metres. Anchor = area centroid of the
 * stadium building, OSM relation/2241251, lng 126.8972922, lat 37.5683503.
 * Bearing 15: model +y runs along the pitch (north-north-east), +x across it.
 * All rings stand about C = (-3.1, -8.7), the middle of the OSM roof outline.
 *
 * Identity, in order: the white membrane roof with a rim that dips at the
 * eight corners and rises over the middle of the sides (the shield kite);
 * sixteen white masts standing up through it with their stays; the membrane
 * falling in deep bays between 44 radial trusses; the polycarbonate crescents
 * along the two long sides of the opening; the flaring, boarded underside of
 * the upper tier (the octagonal tray) on round columns; the raised deck with
 * the great flight of steps on the north.
 *
 * Measured
 *  - Plan, OSM: deck outline way/168102974; roof rim way/26314080, half 109.4
 *    x 128.4 m with cut corners; opening way/168102971, straight along the
 *    long sides (x = 46.2 from C) and curved at the ends (y to 93.7); four
 *    round towers and the 36 x 38 m north steps (the relation's small outers).
 *  - Masts, columns and heights: a two-camera solve of isa and to4 (both from
 *    the west) on five rim corners and 10 to 11 masts. Residuals: masts at most
 *    0.7 px, rim corners up to 3.4 px, about 2 m. Masts at x = 99.6, y = 75 and
 *    21.9; y = 111.5, x = 61.8 and 23.9, on the outer line of columns.
 *    Tips 68.8 m on the long sides, 65.5 m at the ends. Eave 36.6 m at the
 *    corners, 43.9 m over the long sides, 43.2 m over the ends.
 *  - ABSOLUTE HEIGHTS ARE GOOD TO +-2 m. The published 49.4 m ("최고높이",
 *    sisul.or.kr) is taken to be the top of the membrane roof, at the ring
 *    truss, and not the masts, which stand some 20 m higher in every photo.
 *  - Deck about 12 m over the street (isa: storeys under the deck's west edge,
 *    kpop: the north steps).
 *  - Terrain: DOUBT. Mapterhorn has no tiles here at z15 to z13 (a grid there
 *    prints 0.0, which means missing, not flat). At z12, a coarse grid,
 *    the ground reads 3 to 13 m higher round the stadium than at the pitch
 *    (up to 20 m under the stands, where the building itself is in the data).
 *    Photos show the street about a deck's height (12 m) below the deck, and
 *    the lower tier rises 12.6 m from pitch to deck, so street and pitch are
 *    drawn level at y = 0. Where the map draws the z12 ground it covers the
 *    feet of the round ramps and of the north steps.
 *
 * Read off photos by eye (positions to about 1 m, levels to about 0.5 m):
 *  the two tiers, blocks and stair boxes, the glazed boxes, the concourse, the
 *  gallery and its stairs, the north screen, the signs.
 *
 * Signs, each with its photo
 *  - north, outside, on the screen's back wall: "SEOUL WORLD CUP STADIUM" over
 *    the rayed emblem: kpop, 11 August 2023.
 *  - north parapet "동문(E) ← 북문(N) → 서문(W)": kpop, 2023. South parapet: p04,
 *    7 December 2018, partly hidden there. West parapet: marks are visible in
 *    isa but not legible, left off. East: not photographed, left off.
 *  - inside, fascia of the corner boxes: north-east in red (p08), south-east in
 *    navy (p07), both 7 December 2018. By 4 May 2025 (jeonbuk) club and
 *    sponsor panels hung over the south-east one; they are not drawn.
 *  - SEATS: plain warm grey, no lettering and no pattern in pano1, p07, p08,
 *    inside (2015), yan (2016), incheon (February 2023) or jeonbuk (May 2025).
 *    The red and black in inside and yan are cloths. Pictures of August 2026
 *    on Commons are portraits of players and show no seats.
 *
 * Estimated
 *  - the east side's deck front and gallery stairs (as the west); the deck's
 *    walls away from the west front; the ramps round the four towers (one is
 *    partly seen in isa); the feet of the corner ties; depths of the trusses;
 *    the south screen's present size (as the north one; 2015 photo smaller);
 *    the doors along the concourses, which are set in a plain rhythm.
 * Simplified or left out
 *  - seat rows are merged into fewer, higher steps; members are drawn thicker
 *    and fewer than real; the yellow stair boxes of the west are white and the
 *    black ones of the north dark grey (six materials); the glass kiosk on the
 *    deck, dugouts, lamp posts, flags, cloths and adverts are left out; no pitch.
 *  - The low model has the same roof, masts, tray and deck in plain surfaces.
 *  - Night: the membrane glows and the deck's colonnade is lit (kpop, yan).
 *
 * Photos (all EVIDENCE)
 *  - isa: Scarlet Sappho, Flickr, CC BY-SA 2.0. https://www.flickr.com/photos/skinnylawyer/5505348528/
 *  - to4: travel oriented, Flickr, CC BY-SA 2.0. https://www.flickr.com/photos/traveloriented/14887745963/
 *  - pano1: 张元柏, "Seongsan-dong, Mapo-gu, Seoul, South Korea - panoramio.jpg", Commons, CC BY-SA 3.0
 *  - p04, p07, p08: JukoFF, "Seoul World Cup Stadium (2018) 04 / 07 / 08.jpg", Commons, CC BY-SA 4.0
 *  - inside: Dan820526, "서울월드컵경기장.jpg", Commons, CC BY-SA 4.0
 *  - yan: Yanikor, "Seoul-Worldcupstadium.jpg", Commons, CC BY-SA 4.0
 *  - incheon: Yhhhjjj, "인경더비-경기장.jpg", Commons, CC BY-SA 4.0
 *  - jeonbuk: Korece, "Seoul vs. Jeonbuk.jpg", Commons, CC BY-SA 4.0
 *  - kpop: Wvdp, "Seoul World Cup Stadium after K-pop Super Live - 2023-08-11 WSJ 2023.jpg", Commons, CC0
 *  - c01: Exj, "Seoul World Cup Stadium 01.jpg", Commons, CC BY-SA 4.0
 * No lidar and no commercial imagery.
 */

import { Part, writeGlb, type MaterialSpec, type V3 } from './mesh'
import { finish, FLOODLIGHT } from './palette'
import { strokes, type Pt } from './lettering'

// ---------------------------------------------------------------------------
// The kit, shared with this builder's other seoul- sport models.

export const nrm3 = (a: V3): V3 => { const l = Math.hypot(a[0], a[1], a[2]) || 1; return [a[0] / l, a[1] / l, a[2] / l] }
export const crs = (a: V3, b: V3): V3 => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]]
export const dot = (a: V3, b: V3) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2]
export const vsub = (a: V3, b: V3): V3 => [a[0] - b[0], a[1] - b[1], a[2] - b[2]]
export const vadd = (a: V3, b: V3): V3 => [a[0] + b[0], a[1] + b[1], a[2] + b[2]]
export const vmul = (a: V3, s: number): V3 => [a[0] * s, a[1] * s, a[2] * s]
export const vlerp = (a: V3, b: V3, t: number): V3 => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t]

/** Polar radius of a superellipse with half-axes a (x), b (y), exponent e. */
export const se = (phi: number, a: number, b: number, e: number) =>
  Math.pow(Math.pow(Math.abs(Math.cos(phi) / a), e) + Math.pow(Math.abs(Math.sin(phi) / b), e), -1 / e)

/** A flat polygon, wound to face `n`. */
export function face(p: Part, pts: V3[], n: V3) {
  const g = crs(vsub(pts[1], pts[0]), vsub(pts[2], pts[0]))
  const ring = dot(g, n) < 0 ? [...pts].reverse() : pts
  for (let i = 1; i < ring.length - 1; i++) p.tri(ring[0], ring[i], ring[i + 1])
}

/**
 * A smooth-shaded strip between two rings of the same length, its normals
 * turned to agree with `hint` at each vertex. `closed` joins the last
 * vertex back to the first.
 */
export function strip(p: Part, r0: V3[], r1: V3[], hint: (q: V3) => V3, closed = true, flat = false) {
  const n = r0.length
  const nv = (k: number, r: V3[]): V3 => {
    const a = r[closed ? (k - 1 + n) % n : Math.max(0, k - 1)], b = r[closed ? (k + 1) % n : Math.min(n - 1, k + 1)]
    const T = vsub(b, a)
    const U = vsub(r1[k], r0[k])
    let m = nrm3(crs(T, U))
    if (dot(m, hint(r[k])) < 0) m = vmul(m, -1)
    return m
  }
  for (let i = 0; i < (closed ? n : n - 1); i++) {
    const j = (i + 1) % n
    const a = r0[i], b = r0[j], c = r1[j], d = r1[i]
    if (flat) {
      const h = hint(vlerp(vlerp(a, b, 0.5), vlerp(c, d, 0.5), 0.5))
      face(p, [a, b, c], h)
      face(p, [a, c, d], h)
      continue
    }
    const na = nv(i, r0), nb = nv(j, r0), nc = nv(j, r1), nd = nv(i, r1)
    p.tri(a, b, c, undefined, undefined, undefined, [na, nb, nc])
    p.tri(a, c, d, undefined, undefined, undefined, [na, nc, nd])
  }
}

/**
 * A closed strip of vaults: rings sampled valley, crown, valley, ... (even
 * indices are the creases). Each half-bay is lit with its own face normal at
 * the crease and the bay's mean at the crown, so the vaults read while the
 * crowns weld.
 */
export function vaults(p: Part, r0: V3[], r1: V3[], hint: (q: V3) => V3) {
  const n = r0.length
  const fn = (i: number): V3 => {
    const j = (i + 1) % n
    let m = nrm3(crs(vsub(r0[j], r0[i]), vsub(r1[i], r0[i])))
    if (dot(m, hint(r0[i])) < 0) m = vmul(m, -1)
    return m
  }
  for (let i = 0; i < n; i++) {
    const j = (i + 1) % n
    const f = fn(i)
    const crownIdx = i % 2 === 1 ? i : j
    const other = i % 2 === 1 ? fn((i - 1 + n) % n) : fn(j)
    const crown = nrm3(vadd(f, other))
    const ni = i === crownIdx ? crown : f, nj = j === crownIdx ? crown : f
    p.tri(r0[i], r0[j], r1[j], undefined, undefined, undefined, [ni, nj, nj])
    p.tri(r0[i], r1[j], r1[i], undefined, undefined, undefined, [ni, nj, ni])
  }
}

/** A closed tube of `sides` facets from a to b, radius r0 at a and r1 at b, capped at b. */
export function tube(p: Part, a: V3, b: V3, r0: number, r1: number, sides = 4, capEnd = true, capStart = false, rot = Math.PI / 4, smooth = false) {
  const ax = nrm3(vsub(b, a))
  const ref: V3 = Math.abs(ax[2]) > 0.9 ? [1, 0, 0] : [0, 0, 1]
  const u = nrm3(crs(ax, ref)), v = crs(ax, u)
  const ring = (c: V3, r: number) => Array.from({ length: sides }, (_, k) => {
    const t = rot + (k / sides) * 2 * Math.PI
    return vadd(c, vadd(vmul(u, r * Math.cos(t)), vmul(v, r * Math.sin(t))))
  })
  const A = ring(a, r0), B = ring(b, r1)
  for (let k = 0; k < sides; k++) {
    const j = (k + 1) % sides
    if (smooth) {
      const na = nrm3(vsub(A[k], a)), nb = nrm3(vsub(A[j], a))
      p.tri(A[k], A[j], B[j], undefined, undefined, undefined, [na, nb, nb])
      p.tri(A[k], B[j], B[k], undefined, undefined, undefined, [na, nb, na])
      continue
    }
    const out = vsub(vlerp(A[k], A[j], 0.5), a)
    face(p, [A[k], A[j], B[j], B[k]], out)
  }
  if (capEnd) face(p, B, ax)
  if (capStart) face(p, A, vmul(ax, -1))
}

/** A box-section member swept along a path, smooth along it, faces flat across. */
export function beam(p: Part, path: V3[], w: number, d: number, upHint: V3 = [0, 0, 1]) {
  const secs = path.map((c, i) => {
    const a = path[Math.max(0, i - 1)], b = path[Math.min(path.length - 1, i + 1)]
    const t = nrm3(vsub(b, a))
    let s = nrm3(crs(t, upHint))
    const u = crs(s, t)
    return [vadd(c, vadd(vmul(s, w / 2), vmul(u, d / 2))), vadd(c, vadd(vmul(s, -w / 2), vmul(u, d / 2))), vadd(c, vadd(vmul(s, -w / 2), vmul(u, -d / 2))), vadd(c, vadd(vmul(s, w / 2), vmul(u, -d / 2)))] as V3[]
  })
  for (let k = 0; k < 4; k++) {
    const j = (k + 1) % 4
    const r0 = secs.map((s) => s[k]), r1 = secs.map((s) => s[j])
    const mid = (i: number) => vmul(vadd(secs[i][0], secs[i][2]), 0.5)
    strip(p, r0, r1, (q) => {
      let bi = 0, bd = 1e9
      secs.forEach((s, i) => { const d = Math.hypot(...vsub(s[k], q)); if (d < bd) { bd = d; bi = i } })
      return vsub(vmul(vadd(secs[bi][k], secs[bi][j]), 0.5), mid(bi))
    }, false)
  }
  face(p, secs[secs.length - 1], vsub(path[path.length - 1], path[path.length - 2]))
}

/** An upright prism over a polygon (walls, plus a top fanned from its centroid). */
export function prism(wall: Part, top: Part | null, poly: [number, number][], z0: number, z1: number) {
  const n = poly.length
  let cx = 0, cy = 0
  for (const [x, y] of poly) { cx += x / n; cy += y / n }
  for (let i = 0; i < n; i++) {
    const [x0, y0] = poly[i], [x1, y1] = poly[(i + 1) % n]
    const mx = (x0 + x1) / 2 - cx, my = (y0 + y1) / 2 - cy
    const nx = y1 - y0, ny = x0 - x1
    face(wall, [[x0, y0, z0], [x1, y1, z0], [x1, y1, z1], [x0, y0, z1]], nx * mx + ny * my >= 0 ? [nx, ny, 0] : [-nx, -ny, 0])
    if (top) face(top, [[cx, cy, z1], [x0, y0, z1], [x1, y1, z1]], [0, 0, 1])
  }
}

/** Where the ray from the origin at angle phi leaves a star-shaped polygon. */
export function rayHit(poly: [number, number][], phi: number): number {
  const dx = Math.cos(phi), dy = Math.sin(phi)
  let best = 0
  for (let i = 0; i < poly.length; i++) {
    const [x0, y0] = poly[i], [x1, y1] = poly[(i + 1) % poly.length]
    const ex = x1 - x0, ey = y1 - y0
    const den = dx * ey - dy * ex
    if (Math.abs(den) < 1e-9) continue
    const t = (x0 * ey - y0 * ex) / den, s = (x0 * dy - y0 * dx) / den
    if (t > 0 && s >= -1e-9 && s <= 1 + 1e-9) best = Math.max(best, t)
  }
  return best
}

export const OUT = (q: V3): V3 => [q[0], q[1], 0]
export const UP = (): V3 => [0, 0, 1]
export const DOWN = (): V3 => [0, 0, -1]

// ---------------------------------------------------------------------------
// Seoul World Cup Stadium

type XY = [number, number]
type Slot = { part: Part; material: MaterialSpec }
const BEARING = 15
const CX = -3.1, CY = -8.7 // centre of the OSM roof octagon, also of the bowl
const at = (u: number, v: number, z: number): V3 => [CX + u, CY + v, z]
const mix = (a: number, b: number, t: number) => a + (b - a) * t

/** The OSM building outer way/168102974 (the deck), in this frame, about C. */
const DECK_OSM: XY[] = ([[134.9, 23.7], [128.0, 47.9], [116.3, 71.3], [101.6, 90.7], [85.9, 108.0], [83.0, 110.2], [64.5, 124.1], [39.4, 136.1], [15.4, 140.6], [-4.5, 141.6], [-20.7, 141.4], [-25.8, 140.3], [-52.4, 134.9], [-74.4, 125.2], [-86.7, 115.4], [-90.7, 111.2], [-104.4, 96.7], [-120.4, 70.1], [-131.9, 44.7], [-140.1, 16.7], [-142.2, -6.5], [-139.4, -35.9], [-134.1, -58.6], [-124.6, -79.4], [-110.2, -103.3], [-105.2, -109.0], [-91.8, -124.4], [-84.3, -132.2], [-70.7, -141.7], [-49.9, -152.6], [-42.2, -155.7], [-30.9, -159.5], [-13.4, -162.6], [10.5, -163.0], [12.7, -162.6], [27.8, -160.1], [41.9, -155.7], [49.1, -152.9], [66.6, -142.6], [80.7, -130.8], [86.0, -126.4], [99.8, -110.0], [106.1, -102.5], [120.5, -80.4], [130.2, -56.7], [135.6, -30.2], [137.0, -3.3]] as XY[]).map(([x, y]) => [x - CX, y - CY])
/** The north flight of steps (OSM small outer) and the four round ramps, by centre: radius 11. */
const STEPS_N = { x0: -20.3, x1: 15.9, y0: 140.2, y1: 178.4 }
const DRUMS: XY[] = [[-97.2, 108.2], [94.6, 103.9], [94.8, -123.2], [-97.6, -124.6]]

// Heights above the street (y = 0): solved from isa and to4, see header.
const DECK = 12, MEZZ0 = 16.7, MEZZ1 = 18.3, SOFFIT0 = 21.6, PARA0 = 28.3, PARA1 = 30.9, TOPROW = 29.5

/** An octagon's eight corners, counter-clockwise from the south end of the east side. Side k runs from corner k to k + 1:
 * 0 east, 1 north-east cut, 2 north, 3 north-west cut, 4 west, 5 south-west cut, 6 south, 7 south-east cut. */
type Oct = XY[]
const oct = (A: number, B: number, a: number, b: number): Oct => [[A, -a], [A, a], [b, B], [-b, B], [-A, a], [-A, -a], [-b, -B], [b, -B]]
const COL = oct(99.6, 111.5, 75, 61.8) // the line of masts and columns: solved
/** The column line moved d metres inwards on every side. */
function inset(d: number): Oct {
  const A = 99.6 - d, B = 111.5 - d, ex = 61.8 - 99.6, ey = 111.5 - 75, l = Math.hypot(ex, ey), nx = ey / l, ny = -ex / l
  const c = 99.6 * nx + 75 * ny - d
  return oct(A, B, (c - A * nx) / ny, (c - B * ny) / nx)
}
const lerpOct = (p: Oct, q: Oct, t: number): Oct => p.map((v, k) => [mix(v[0], q[k][0], t), mix(v[1], q[k][1], t)] as XY)
const NRM: XY[] = Array.from({ length: 8 }, (_, k) => { const p = COL[k], q = COL[(k + 1) % 8], l = Math.hypot(q[0] - p[0], q[1] - p[1]); return [(q[1] - p[1]) / l, (p[0] - q[0]) / l] })
const outOf = (k: number): V3 => [NRM[k][0], NRM[k][1], 0]
const inOf = (k: number): V3 => [-NRM[k][0], -NRM[k][1], 0]
const sideLen = (o: Oct, k: number) => { const p = o[k], q = o[(k + 1) % 8]; return Math.hypot(q[0] - p[0], q[1] - p[1]) }
/** A point on side k of an octagon, w metres from the side's middle (to the left seen from inside), pushed `out` metres outwards. */
function on(o: Oct, k: number, w: number, z: number, out = 0): V3 {
  const p = o[k], q = o[(k + 1) % 8], n = NRM[k]
  return at((p[0] + q[0]) / 2 - n[1] * w + n[0] * out, (p[1] + q[1]) / 2 + n[0] * w + n[1] * out, z)
}
/** A band between two octagon rings, eight flat faces. */
function band(p: Part, o0: Oct, z0: number, o1: Oct, z1: number, hint: (k: number) => V3) {
  for (let k = 0; k < 8; k++) { const j = (k + 1) % 8; face(p, [at(...o0[k], z0), at(...o0[j], z0), at(...o1[j], z1), at(...o1[k], z1)], hint(k)) }
}
const up = (): V3 => [0, 0, 1], down = (): V3 => [0, 0, -1]
/** A solid between two parallel quads a and b (corner for corner), all six faces turned outwards. */
function hexa(p: Part, a: V3[], b: V3[]) {
  const c = vmul([...a, ...b].reduce(vadd), 1 / 8)
  const f = (q: V3[]) => face(p, q, vsub(vmul(q.reduce(vadd), 1 / q.length), c))
  f(a); f(b)
  for (let i = 0; i < 4; i++) f([a[i], a[(i + 1) % 4], b[(i + 1) % 4], b[i]])
}
/** A box standing on side k of an octagon: w0..w1 along it, o0..o1 outwards, z0..z1 up. */
function boxOn(p: Part, o: Oct, k: number, w0: number, w1: number, o0: number, o1: number, z0: number, z1: number, seen?: 'in' | 'out') {
  if (seen) { // fixed to a wall: only the front, the top and the two sides
    const f = seen === 'out' ? o1 : o0, b = seen === 'out' ? o0 : o1, q = (w: number, o1: number, z: number) => on(o, k, w, z, o1), l = vsub(on(o, k, 1, 0), on(o, k, 0, 0))
    face(p, [q(w0, f, z0), q(w1, f, z0), q(w1, f, z1), q(w0, f, z1)], seen === 'out' ? outOf(k) : inOf(k))
    face(p, [q(w0, f, z1), q(w1, f, z1), q(w1, b, z1), q(w0, b, z1)], [0, 0, 1])
    face(p, [q(w0, f, z0), q(w0, b, z0), q(w0, b, z1), q(w0, f, z1)], vmul(l, -1)); face(p, [q(w1, f, z0), q(w1, b, z0), q(w1, b, z1), q(w1, f, z1)], l)
    return
  }
  hexa(p, [on(o, k, w0, z0, o0), on(o, k, w1, z0, o0), on(o, k, w1, z0, o1), on(o, k, w0, z0, o1)], [on(o, k, w0, z1, o0), on(o, k, w1, z1, o0), on(o, k, w1, z1, o1), on(o, k, w0, z1, o1)])
}

// ---------------------------------------------------------------------------
// The roof as a surface over 44 radial trusses (9 bays on a long side, 7 on an end, 3 on a cut).

const RIM = { A: 109.4, B: 128.4, a: 84.6, b: 67.6 } // OSM way/26314080
const OPEN = { x: 46.2, y: 75, end: 93.7 } // OSM way/168102971: straight long sides, curved ends
const RIM_V = 36.6, RIM_LONG = 43.9, RIM_END = 43.2, RIM_CUT = 38.6 // the eave's top edge at the corners and over the middles
type Truss = { side: number; mast: boolean; r: XY; m: XY; i: XY; zr: number; zi: number; bulge: number; glass: number }
const TRUSSES: Truss[] = (() => {
  const R = (OPEN.x ** 2 + (OPEN.end - OPEN.y) ** 2) / (2 * (OPEN.end - OPEN.y)), half = Math.asin(OPEN.x / R)
  const long = [-75, -57.3, -39.6, -21.9, -7.3, 7.3, 21.9, 39.6, 57.3], end = [61.8, 42.8, 23.9, 8, -8, -23.9, -42.8]
  const out: Truss[] = []
  const add = (side: number, u: number, mast: boolean, r: XY, m: XY, i: XY) => {
    const peak = side % 4 === 0 ? RIM_LONG : side % 4 === 2 ? RIM_END : RIM_CUT
    const zr = RIM_V + (peak - RIM_V) * (1 - u * u), long = side % 4 === 0
    out.push({ side, mast, r, m, i, zr, zi: long ? 46 + 2.4 * (1 - (i[1] / OPEN.y) ** 2) : 46, bulge: 1.5 + 3.6 * (RIM_LONG - zr) / (RIM_LONG - RIM_V), glass: long ? 26 * (1 - (i[1] / OPEN.y) ** 2) : 0 })
  }
  const arc = (k: number, s: number): XY => { const f = half * (1 - (2 * k) / 13); return [R * Math.sin(f), s * (OPEN.end - R + R * Math.cos(f))] }
  for (const s of [1, -1]) { // the east half and the north, then the same turned by 180 degrees
    const turn = ([x, y]: XY): XY => [s * x, s * y], o = s > 0 ? 0 : 4
    for (const y of long) add(o, y / 75, [75, 21.9].includes(Math.abs(y)), turn([RIM.A, (y * RIM.a) / 75]), turn([99.6, y]), turn([OPEN.x, y]))
    for (let k = 0; k < 3; k++) add(o + 1, k * 2 / 3 - 1, k === 0, turn([mix(RIM.A, RIM.b, k / 3), mix(RIM.a, RIM.B, k / 3)]), turn([mix(99.6, 61.8, k / 3), mix(75, 111.5, k / 3)]), turn(arc(k, 1)))
    end.forEach((x, k) => add(o + 2, x / 61.8, [61.8, 23.9].includes(Math.abs(x)), turn([(x * RIM.b) / 61.8, RIM.B]), turn([x, 111.5]), turn(arc(k + 3, 1))))
    for (let k = 0; k < 3; k++) add(o + 3, k * 2 / 3 - 1, k === 0, turn([mix(-RIM.b, -RIM.A, k / 3), mix(RIM.B, RIM.a, k / 3)]), turn([mix(-61.8, -99.6, k / 3), mix(111.5, 75, k / 3)]), turn(arc(k + 10, 1)))
  }
  return out
})()
const NT = TRUSSES.length
const inner = (t: Truss) => Math.hypot(t.m[0] - t.i[0], t.m[1] - t.i[1])
const len = (t: Truss) => inner(t) + Math.hypot(t.r[0] - t.m[0], t.r[1] - t.m[1])
const tOfMast = (t: Truss) => inner(t) / len(t)
/** The ridge over truss j, m metres in from the eave's edge being t = 1 - m / length. */
function ridge(j: number, t: number, drop = 0): V3 {
  const q = TRUSSES[(j + NT) % NT]
  const tm = tOfMast(q), [a, b, s] = t < tm ? [q.i, q.m, t / tm] : [q.m, q.r, (t - tm) / (1 - tm)] // bent in plan at the mast line
  return at(mix(a[0], b[0], s), mix(a[1], b[1], s), mix(q.zi, q.zr, t) + q.bulge * 4 * t * (1 - t) - drop)
}
const EAVE = 4 // width of the grey metal eave
const tEave = (j: number) => 1 - EAVE / len(TRUSSES[(j + NT) % NT])
const tIn = (j: number) => { const q = TRUSSES[(j + NT) % NT]; return Math.max(0.02, q.glass / len(q)) }
/** The membrane at truss j (half = false) or in the fold between j and j + 1, s = 0 at the glazing, 1 at the eave. */
function skin(j: number, half: boolean, s: number, sag: number, drop = 0): V3 {
  const p = ridge(j, mix(tIn(j), tEave(j), s), drop)
  if (!half) return p
  const q = ridge(j + 1, mix(tIn(j + 1), tEave(j + 1), s), drop), v = vmul(vadd(p, q), 0.5)
  return [v[0], v[1], v[2] - sag * Math.min(1, (1 - s) / 0.3) * (0.55 + 0.45 * Math.min(1, s / 0.2))]
}

function roof(P: Parts, detail: boolean) {
  const { white, seats, steel, glass } = P
  const S = detail ? [0, 0.14, 0.34, 0.56, 0.78, 0.93, 1] : [0, 0.4, 0.8, 1]
  const sag = detail ? 3.5 : 3.0, TH = 0.4
  const last = detail ? 0.93 : 0.8 // where the louvred soffit of the eave meets the membrane from below
  const cols: { j: number; half: boolean }[] = []
  for (let j = 0; j < NT; j++) cols.push({ j, half: false }, { j, half: true })
  const NC = cols.length
  const top = cols.map((c) => S.map((s) => skin(c.j, c.half, s, sag)))
  const SU = [...S.filter((s) => s < last), last]
  const und = cols.map((c) => SU.map((s) => skin(c.j, c.half, s, sag, TH)))
  // the eave's section: the membrane's edge, the rounded nose, the lip
  const rimAt = (c: { j: number; half: boolean }, m: number, drop: number): V3 => {
    const f = (j: number) => ridge(j, 1 - m / len(TRUSSES[(j + NT) % NT]), drop)
    return c.half ? vmul(vadd(f(c.j), f(c.j + 1)), 0.5) : f(c.j)
  }
  const nose = cols.map((c) => rimAt(c, 0.7, 0.45)), lip = cols.map((c) => rimAt(c, 0, 2)), lipIn = cols.map((c) => rimAt(c, 0.9, 2.2))
  for (let i = 0; i < NC; i++) {
    const n = (i + 1) % NC
    fold(white, top[i], top[n], 1)
    fold(white, und[i], und[n], -1)
    face4(white, und[i][0], und[n][0], top[n][0], top[i][0], [CX - top[i][0][0], CY - top[i][0][1], 0])
  }
  const about = (q: V3): V3 => [q[0] - CX, q[1] - CY, 0], edge = top.map((c) => c[S.length - 1]), meet = und.map((c) => c[SU.length - 1])
  strip(seats, edge, nose, UP); strip(seats, nose, lip, about)
  if (detail) strip(steel, lip, lipIn, DOWN)
  strip(seats, detail ? lipIn : lip, meet, DOWN)
  // The polycarbonate: a crescent along each long side, between the ring truss and the membrane.
  for (let j = 0; j < NT; j++) {
    const a = TRUSSES[j], b = TRUSSES[(j + 1) % NT]
    if (a.glass < 1 && b.glass < 1) continue
    const p0 = ridge(j, 0, 0.1), p1 = ridge(j, tIn(j), 0.1), q0 = ridge(j + 1, 0, 0.1), q1 = ridge(j + 1, tIn(j + 1), 0.1)
    face4(glass, p0, q0, q1, p1, [0, 0, 1])
    if (!detail) continue
    // glazing bars under it: cross bars about every 5 m and one lengthways
    const n = Math.max(1, Math.round(Math.max(a.glass, b.glass) / 6.5))
    for (let k = 1; k <= n; k++) bar(steel, vlerp(p0, p1, k / n), vlerp(q0, q1, k / n), 0.17, 0.3, true)
    bar(steel, vlerp(p0, q0, 0.5), vlerp(p1, q1, 0.5), 0.14, 0.3, true)
  }
  // The radial trusses: a pair of bottom chords with webs up to the ridge; one bold rib each in the low model.
  for (let j = 0; j < NT; j++) {
    const q = TRUSSES[j], L = len(q), t1 = 1 - 1.6 / L
    if (!detail) { if (q.mast || j % 2 === 0) { const T = [0, 0.4, t1 * 0.99]; for (let k = 0; k < 2; k++) tri3(steel, ridge(j, T[k], 1.3), ridge(j, T[k + 1], k ? 2.1 : 1.3), 0.8, true) } continue }
    const d: XY = [(q.r[0] - q.i[0]) / L, (q.r[1] - q.i[1]) / L], N = Math.max(6, 2 * Math.round(L / 15))
    const hang = (t: number) => 2.7 - 1.5 * Math.max(0, (t - 0.6) / 0.4) ** 1.3
    const node = (k: number, sd: number): V3 => { const t = (t1 * k) / N, p = ridge(j, t, hang(t)); return [p[0] - d[1] * sd * 0.75, p[1] + d[0] * sd * 0.75, p[2]] }
    const ST = N / 2
    for (const sd of [-1, 1]) for (let k = 0; k < ST; k++) tri3(steel, node(k * 2, sd), node(k * 2 + 2, sd), 0.33, true)
    for (let k = 0; k < N; k++) { // webs zigzag between the bottom chords and the ridge
      const t = (t1 * (k + (k % 2 ? 0 : 1))) / N, m = ridge(j, t, TH - 0.05), sd = k % 4 < 2 ? 1 : -1
      const b = node(k % 2 ? k + 1 : k, sd), b2 = node(k % 2 ? k + 1 : k, -sd)
      tri3(steel, b, m, 0.21, true)
      if (k % 4 === 3) tri3(steel, b2, m, 0.21, true)
    }
  }
  // The ring truss round the opening.
  const ringPts: V3[] = [], ringOut: V3[] = []
  for (let j = 0; j < NT; j++) {
    const a = ridge(j, 0), b = ridge(j + 1, 0), n = detail ? Math.max(1, Math.round(Math.hypot(...vsub(b, a)) / 10.5)) : 1
    const oa = ridge(j, 2.4 / len(TRUSSES[j])), ob = ridge(j + 1, 2.4 / len(TRUSSES[(j + 1) % NT]))
    for (let k = 0; k < n; k++) { ringPts.push(vlerp(a, b, k / n)); ringOut.push(vlerp(oa, ob, k / n)) }
  }
  const M = ringPts.length, dz = (p: V3, z: number): V3 => [p[0], p[1], p[2] + z]
  for (let k = 0; k < M; k++) {
    const n = (k + 1) % M, a = ringPts[k], b = ringPts[n], c = ringOut[k], d = ringOut[n]
    if (!detail) { hexa(steel, [dz(a, 0.5), dz(a, -2.4), dz(c, -2.4), dz(c, 0.3)], [dz(b, 0.5), dz(b, -2.4), dz(d, -2.4), dz(d, 0.3)]); continue }
    bar(steel, dz(a, 0.55), dz(b, 0.55), 0.34, 0.5, true); bar(steel, dz(a, -2.7), dz(b, -2.7), 0.26, 0.4, true); bar(steel, dz(c, -2.7), dz(d, -2.7), 0.24, 0.36, true)
    const o = k % 2 ? [dz(a, 0.5), dz(b, -2.6)] : [dz(a, -2.6), dz(b, 0.5)]
    tri3(steel, o[0], o[1], 0.15, true); tri3(steel, dz(a, -2.6), dz(a, 0.5), 0.15, true)
    tri3(steel, k % 2 ? dz(a, -2.7) : dz(c, -2.7), k % 2 ? dz(d, -2.7) : dz(b, -2.7), 0.14, true)
    tri3(steel, dz(c, -2.7), dz(a, 0.45), 0.14, true)
  }
  // Floodlight racks along the outer edge of the glazing.
  if (detail) for (let j = 0; j < NT; j++) {
    const q = TRUSSES[j], nx = TRUSSES[(j + 1) % NT]
    if (q.glass < 6 || nx.glass < 6) continue
    const a = ridge(j, tIn(j), 2), b = ridge(j + 1, tIn(j + 1), 2), n: V3 = nrm3([CX - a[0], 0, -1.1])
    const p = vlerp(a, b, 0.22), r = vlerp(a, b, 0.78), u = nrm3(crs(n, vsub(b, a)))
    const sec = (c: V3, h: number, f: number): V3[] => [vadd(vadd(c, vmul(u, h)), vmul(n, f)), vadd(vadd(c, vmul(u, -h)), vmul(n, f))]
    hexa(steel, [...sec(p, 0.55, 0), ...sec(p, 0.55, 0.4).reverse()], [...sec(r, 0.55, 0), ...sec(r, 0.55, 0.4).reverse()])
    for (let k = 0; k < 4; k++) { const e = vlerp(p, r, (k + 0.14) / 4), g = vlerp(p, r, (k + 0.86) / 4); face(P.lamp, [...sec(e, 0.38, 0.48), ...sec(g, 0.38, 0.48).reverse()], n) }
    tri3(steel, vlerp(p, a, 1), p, 0.16, true); tri3(steel, b, r, 0.16, true)
    for (const [c, jj] of [[a, j], [b, j + 1]] as [V3, number][]) tri3(steel, c, ridge(jj, tIn(jj), 0.3), 0.16, true)
  }
  // The sixteen masts: columns up from the deck, through the roof, with their stays.
  TRUSSES.forEach((q, j) => {
    if (!q.mast) return
    const end = q.side % 4 === 2 || q.side % 4 === 3, tip = end ? 65.5 : 68.8 // the ends' masts measure lower
    const [x, y] = q.m
    const B = at(x, y, detail ? DECK - 0.2 : DECK - 0.2), H = at(x, y, tip - 5), T = at(x, y, tip)
    const n = detail ? 8 : 5, r = detail ? 1.05 : 1.5
    tube(white, B, H, r, r * 0.68, n, false, false, 0, true)
    tube(white, H, T, r * 0.68, 0.12, n, true, false, 0, true)
    const head = at(x, y, tip - 3.6)
    if (detail) {
      tube(steel, at(x, y, tip - 4), at(x, y, tip - 3.2), 1.05, 0.95, 6, true, true, 0, true)
      const m = ridge(j, tOfMast(q)); tube(steel, [m[0], m[1], m[2] - 1.0], [m[0], m[1], m[2] + 0.5], 1.6, 1.4, 8, true, true, 0, true)
      for (const [jj, t] of [[j - 1, tEave(j - 1)], [j + 1, tEave(j + 1)], [j - 1, 0.5], [j + 1, 0.5], [j, 0.24], [j, tEave(j)]] as [number, number][]) tri3(seats, head, ridge(jj, t, 0.22), 0.13, true, false)
    } else for (const [jj, t] of [[j - 1, tEave(j - 1)], [j + 1, tEave(j + 1)], [j, 0.3]] as [number, number][]) tri3(seats, head, ridge(jj, t, 0.3), 0.24, true, false)
  })
  // The tie at each corner of the eave, down to the deck beside the corner column.
  if (detail) for (let k = 0; k < 8; k++) {
    const j = TRUSSES.findIndex((q) => q.side === k && Math.abs(q.zr - RIM_V) < 0.01), q = TRUSSES[j], c = q.r, s = inset(-4)[(k) % 8]
    tri3(white, at(c[0] * 0.995, c[1] * 0.995, q.zr - 2.2), at(s[0], s[1], DECK - 0.1), 0.3)
  }
}

/** A quad that need not be flat, split along a - c. */
function face4(p: Part, a: V3, b: V3, c: V3, d: V3, hint: V3) {
  if (Math.hypot(...vsub(a, b)) > 1e-3) face(p, [a, b, c], hint)
  if (Math.hypot(...vsub(c, d)) > 1e-3) face(p, [a, c, d], hint)
}
/** One slope of a fold, from line a to line b: smooth along the truss, sharp at the ridge and the valley. */
function fold(p: Part, a: V3[], b: V3[], up: number) {
  const n = a.length - 1
  const f = a.slice(1).map((_, k) => { const m = nrm3(crs(vsub(b[k], a[k + 1]), vsub(b[k + 1], a[k]))); return m[2] * up < 0 ? vmul(m, -1) : m })
  const N = a.map((_, k) => nrm3(vadd(f[Math.max(0, k - 1)], f[Math.min(n - 1, k)])))
  for (let k = 0; k < n; k++) {
    p.tri(a[k], b[k], b[k + 1], undefined, undefined, undefined, [N[k], N[k], N[k + 1]])
    p.tri(a[k], b[k + 1], a[k + 1], undefined, undefined, undefined, [N[k], N[k + 1], N[k + 1]])
  }
}
/** Members: a square bar, and a three-sided one for the many thin webs and stays. */
function bar(p: Part, a: V3, b: V3, w: number, h: number, caps = false) {
  const d = nrm3(vsub(b, a)), s = nrm3(crs(d, [0, 0, 1])), u = crs(s, d)
  const sec = (c: V3): V3[] => [[w, h], [-w, h], [-w, -h], [w, -h]].map(([x, z]) => vadd(vadd(c, vmul(s, x)), vmul(u, z)))
  const A = sec(a), B = sec(b), tilt = caps ? 0.3 : 0, nn = (q: V3, c: V3) => nrm3(vadd(nrm3(vsub(q, c)), vmul(d, c === a ? -tilt : tilt)))
  for (let i = 0; i < 4; i++) { // shaded round, so that its corners are shared
    const j = (i + 1) % 4, na = nn(A[i], a), nb = nn(A[j], a)
    p.tri(A[i], A[j], B[j], undefined, undefined, undefined, [na, nb, nb]); p.tri(A[i], B[j], B[i], undefined, undefined, undefined, [na, nb, na])
  }
  if (caps) { lid(p, A, A.map((q) => nn(q, a)), vmul(d, -1)); lid(p, B, B.map((q) => nn(q, b)), d) }
}
function tri3(p: Part, a: V3, b: V3, r: number, end = false, start = end) {
  const from = p.pos.length, d = nrm3(vsub(b, a))
  tube(p, a, b, r, r, 3, false, false, Math.PI / 6, true)
  if (!end && !start) return
  const ends: [V3[], V3[]][] = [[[], []], [[], []]] // the corners just drawn, at a and at b; their normals lean outward a little
  for (let i = from; i < p.pos.length; i += 3) {
    const q: V3 = [p.pos[i], -p.pos[i + 2], p.pos[i + 1]], k = dot(vsub(q, a), d) < dot(vsub(b, q), d) ? 0 : 1, e = ends[k]
    if (!(k ? end : start)) continue
    const m = nrm3(vadd([p.nrm[i], -p.nrm[i + 2], p.nrm[i + 1]], vmul(d, k ? 0.3 : -0.3)))
    p.nrm[i] = m[0]; p.nrm[i + 1] = m[2]; p.nrm[i + 2] = -m[1]
    if (e[0].some((o) => Math.hypot(...vsub(o, q)) < 1e-4)) continue
    e[0].push(q); e[1].push(m)
  }
  if (start) lid(p, ...ends[0], vmul(d, -1))
  if (end) lid(p, ...ends[1], d)
}
/** Closes a member's end on the corners its sides already have (their normals too, so it adds no vertices). */
function lid(p: Part, c: V3[], n: V3[], out: V3) {
  for (let k = 1; k + 1 < c.length; k++) {
    const t = dot(crs(vsub(c[k], c[0]), vsub(c[k + 1], c[0])), out) > 0 ? [0, k, k + 1] : [0, k + 1, k]
    p.tri(c[t[0]], c[t[1]], c[t[2]], undefined, undefined, undefined, [n[t[0]], n[t[1]], n[t[2]]])
  }
}

// ---------------------------------------------------------------------------
// The bowl, the tray and the deck.

type Parts = { white: Part; seats: Part; steel: Part; glass: Part; red: Part; blue: Part; lamp: Part }
const FRONT = oct(44, 64, 56, 36), LOWBACK = oct(69, 85, 62.5, 45.8)
const LOW = (u: number) => lerpOct(FRONT, LOWBACK, u)
const D_IN = 12 // the inner wall of the open concourses, inside the columns
const FASC = inset(24), SUITE = inset(21.5), UPFRONT = inset(22.5)
const AISLE = 1.3

/** The colour of the stair boxes on each side (red south, blue east; black north; white and grey west: no yellow to spare). */
const boxColour = (P: Parts, k: number, half: number): Part =>
  k === 0 ? P.blue : k === 6 ? P.red : k === 1 ? (half < 0 ? P.blue : P.steel) : k === 7 ? (half < 0 ? P.red : P.blue) : k === 5 ? (half > 0 ? P.red : P.white) : k === 4 ? P.white : P.steel

/** A flat panel fixed to a wall, w0..w1 by z0..z1, `off` metres clear of it. */
const panel = (p: Part, o: Oct, k: number, w0: number, w1: number, off: number, z0: number, z1: number, to: 'in' | 'out') =>
  face(p, [on(o, k, w0, z0, off), on(o, k, w1, z0, off), on(o, k, w1, z1, off), on(o, k, w0, z1, off)], to === 'in' ? inOf(k) : outOf(k))

/** A tier of stepped rows, seat blocks between straight aisles, stair boxes in some blocks. */
function tier(P: Parts, ringAt: (u: number) => Oct, u0: number, u1: number, z0: number, z1: number, rows: number, blocks: (k: number) => number, voms: { row: number; n: number; w: number; h: number } | null, skip?: (k: number) => boolean) {
  const { white, seats, steel } = P
  const zr = (r: number) => z0 + ((z1 - z0) * r) / rows, o = (r: number) => ringAt(mix(u0, u1, r / rows))
  for (let r = 0; r < rows; r++) {
    band(white, o(r), zr(r + 1), o(r + 1), zr(r + 1), up)
    band(white, o(r), zr(r), o(r), zr(r + 1), inOf)
  }
  for (let k = 0; k < 8; k++) {
    if (skip?.(k)) continue
    const nb = blocks(k), wide = sideLen(o(rows), k), step = wide / nb
    for (let b = 0; b < nb; b++) {
      const w0 = -wide / 2 + b * step + AISLE / 2, w1 = w0 + step - AISLE, mid = (w0 + w1) / 2
      const vom = voms && b % 2 === (nb % 2 ? 1 : k % 4 === 2 ? 0 : 1) && Math.abs(mid) + voms.w / 2 + 0.3 < sideLen(o(voms.row), k) / 2
      const spans = (r: number): [number, number][] => vom && voms && r >= voms.row && r < voms.row + voms.n ? [[w0, mid - voms.w / 2 - 0.1], [mid + voms.w / 2 + 0.1, w1]] : [[w0, w1]]
      for (let r = 0; r < rows; r++) {
        const a = o(r), c = o(r + 1), z = zr(r + 1), f = lerpOct(a, c, 0.14), lim = sideLen(f, k) / 2 - AISLE * 0.7
        for (const [p, q] of spans(r)) {
          const l = Math.max(p, -lim), h = Math.min(q, lim)
          if (h - l < 1) continue
          const F0 = on(f, k, l, z), F1 = on(f, k, h, z), G0 = on(c, k, l, z), G1 = on(c, k, h, z), T = ((z1 - z0) / rows) * 0.8, last = r === rows - 1, H = last ? T * 0.6 : T // no riser stands behind the last row: it slopes down to the walk
          const t = (v: V3): V3 => [v[0], v[1], v[2] + H], g = last ? (v: V3): V3 => v : t
          face(seats, [F0, F1, t(F1), t(F0)], inOf(k))
          face(seats, [t(F0), t(F1), g(G1), g(G0)], [0, 0, 1])
          const along = vsub(F1, F0)
          face(seats, last ? [F0, G0, t(F0)] : [F0, G0, t(G0), t(F0)], vmul(along, -1)); face(seats, last ? [F1, G1, t(F1)] : [F1, G1, t(G1), t(F1)], along)
        }
      }
      if (vom && voms) {
        const f = o(voms.row), g = o(voms.row + voms.n), zb = zr(voms.row) - 0.05, zt = zr(voms.row) + voms.h, m0 = mid - voms.w / 2, m1 = mid + voms.w / 2, D = Math.hypot(...vsub(on(g, k, 0, 0), on(f, k, 0, 0))) + 0.1
        const col = boxColour(P, k, mid)
        boxOn(col === white ? white : col, f, k, m0, m1, -0.08, D, zb, zt, 'in')
        boxOn(white, f, k, m0 - 0.12, m1 + 0.12, -0.26, D, zt - 0.02, zt + 0.22, 'in') // its lid
        face(steel, [on(f, k, m0 + 0.4, zb + 0.1, -0.18), on(f, k, m1 - 0.4, zb + 0.1, -0.18), on(f, k, m1 - 0.4, zt - 0.35, -0.18), on(f, k, m0 + 0.4, zt - 0.35, -0.18)], inOf(k))
      }
    }
  }
}

function bowl(P: Parts, detail: boolean) {
  const { white, seats, steel, glass, red, blue } = P
  // Lower tier: pitch wall, front block, cross aisle, main block, walkway.
  const Z = { wall: 2.6, a: 5.4, b: 6.3, top: 12.6 }, u = { a: 0.27, b: 0.35 }
  band(white, FRONT, 0, FRONT, Z.wall, inOf)
  const backU = (d: number) => inset(d)
  if (detail) {
    tier(P, LOW, 0, u.a, Z.wall, Z.a, 3, (k) => (k % 2 ? 2 : k % 4 ? 8 : 12), null, (k) => k % 2 === 1)
    band(white, LOW(u.a), Z.a, LOW(u.b), Z.a, up)
    band(white, LOW(u.b), Z.a, LOW(u.b), Z.b, inOf)
    tier(P, LOW, u.b, 1, Z.b, Z.top, 6, (k) => (k % 2 ? 3 : k % 4 ? 8 : 12), { row: 0, n: 2, w: 3.4, h: 2.3 })
    for (let k = 1; k < 8; k += 2) { // the vehicle tunnels at the four corners
      const w = 4, zt = 5.9
      boxOn(k === 7 ? blue : white, FRONT, k, -w - 0.5, w + 0.5, -0.35, 9.5, 0, zt)
      face(steel, [on(FRONT, k, -w, 0.02, -0.45), on(FRONT, k, w, 0.02, -0.45), on(FRONT, k, w, zt - 0.7, -0.45), on(FRONT, k, -w, zt - 0.7, -0.45)], inOf(k))
    }
    // dugouts are the club's movable ones: left out
  } else {
    band(seats, FRONT, Z.wall, LOW(u.a), Z.a, () => up())
    band(white, LOW(u.a), Z.a, LOW(u.b), Z.a, up)
    band(white, LOW(u.b), Z.a, LOW(u.b), Z.b, inOf)
    band(seats, LOW(u.b), Z.b, LOWBACK, Z.top, () => up())
  }
  // The walkway behind the lower tier and the dark back of the concourse under the boxes.
  const BACK = backU(18.6)
  band(white, LOWBACK, Z.top, BACK, Z.top, up)
  band(steel, BACK, Z.top, BACK, 15.8, inOf)
  band(white, BACK, 15.8, FASC, 15.8, down)
  band(white, FASC, 15.8, FASC, 17.4, inOf)
  band(white, FASC, 17.4, SUITE, 17.4, up)
  band(steel, SUITE, 17.4, SUITE, 19.6, inOf) // dark rooms behind the glass
  band(white, SUITE, 19.6, UPFRONT, 19.6, down)
  band(white, UPFRONT, 19.6, UPFRONT, 21.3, inOf)
  const UP0 = inset(22), u2 = (t: number) => inset(mix(21.6, -1, t))
  band(white, UPFRONT, 21.3, UP0, 21.3, up)
  band(white, UP0, 21.3, UP0, 20.4, outOf)
  band(white, UP0, 20.4, u2(0), 20.4, up)
  if (detail) {
    for (let k = 0; k < 8; k++) {
      const cut = k % 2 === 1, g = cut ? inset(23.7) : inset(21.75), L = sideLen(g, k), n = Math.round(L / (cut ? 4.6 : 8.2)), gap = cut ? 0.09 : 0.35
      for (let i = 0; i < n; i++) { // the glazing of the boxes, one pane a bay
        const a = -L / 2 + 0.5 + ((L - 1) * i) / n, b = a + (L - 1) / n
        face(glass, [on(g, k, a + gap, 17.42), on(g, k, b - gap, 17.42), on(g, k, b - gap, 19.55), on(g, k, a + gap, 19.55)], inOf(k))
      }
      for (let i = 0; i <= n; i++) { const a = -L / 2 + 0.5 + ((L - 1) * i) / n; boxOn(white, g, k, a - (cut ? 0.06 : 0.3), a + (cut ? 0.06 : 0.3), -0.08, 0.12, 17.38, 19.62, 'in') }
      // columns and doors along the walkway below
      const c = inset(19.6), Lc = sideLen(c, k), m = Math.round(Lc / 11)
      for (let i = 0; i < m; i++) {
        const w = -Lc / 2 + (Lc * (i + 0.5)) / m
        { const b = on(c, k, w, Z.top - 0.03); tube(white, b, [b[0], b[1], 15.83], 0.5, 0.5, 5, false, false, 0, true) }
        const door = i % 3 === 1 ? boxColour(P, k, w) : white
        panel(door === steel ? white : door, BACK, k, w + 1.2, w + (i % 3 === 1 ? 4 : 8), -0.12, Z.top, 15.1, 'in')
      }
    }
    tier(P, u2, 0, 1, 20.4, TOPROW, 7, (k) => (k % 2 ? 5 : k % 4 ? 12 : 14), { row: 1, n: 2, w: 3.6, h: 2.5 })
  } else band(seats, u2(0), 20.4, u2(1), TOPROW, () => up())
  // The walk behind the top row, the parapet, and the sloping soffit: the tray.
  const PI = inset(-3.9), PO = inset(-4.4)
  band(white, u2(1), TOPROW, PI, TOPROW, up)
  band(white, PI, TOPROW, PI, PARA1, inOf)
  band(white, PI, PARA1, PO, PARA1, up)
  band(white, PO, PARA0, PO, PARA1, outOf)
  const IN = inset(D_IN), soff = (t: number) => inset(mix(-4.4, D_IN, t))
  const NB = detail ? 9 : 1
  for (let i = 0; i < NB; i++) { // lapped louvre boards in the detail model
    const a = i / NB, b = (i + 1) / NB, za = mix(PARA0, SOFFIT0, a), zb = mix(PARA0, SOFFIT0, b), lap = i + 1 < NB ? 0.16 : 0
    band(seats, soff(a), za, soff(b), zb + lap, down)
    if (lap) band(seats, soff(b), zb + lap, soff(b), zb, outOf)
  }
  // The open concourses: back walls, the gallery slab, columns.
  const GAL = inset(0.75)
  band(steel, IN, DECK, IN, MEZZ0, outOf)
  band(steel, IN, MEZZ1, IN, SOFFIT0, outOf)
  band(white, IN, MEZZ0, GAL, MEZZ0, down)
  band(seats, IN, MEZZ1, GAL, MEZZ1, up)
  band(white, GAL, MEZZ0, GAL, MEZZ1, outOf)
  const colsLong = [57.2, 40.2, 4.45, -4.45, -40.2, -57.2], colsEnd = [42.7, 4.7, -4.7, -42.7], colsCut = [13.7, 4.7, -4.7, -13.7]
  for (let k = 0; k < 8; k++) {
    const ws = k % 2 ? colsCut : k % 4 ? colsEnd : colsLong
    for (const w of ws) { const b = on(COL, k, w, DECK - 0.1), z = PARA0 - ((PARA0 - SOFFIT0) * 4.4) / 16.4 + 0.35; tube(white, b, [b[0], b[1], z], detail ? 0.72 : 1, detail ? 0.72 : 1, detail ? 7 : 4, false, false, 0, true) }
    if (!detail) continue
    // white walls and doors between, on both levels; the gates' boxes at the gallery
    const L = sideLen(IN, k), n = Math.round(L / 8.6)
    for (let i = 0; i < n; i++) {
      const a = -L / 2 + (L * i) / n, s = L / n
      panel(white, IN, k, a + 0.8, a + s * 0.62, 0.14, DECK, DECK + 3.3, 'out')
      if (i % 2) boxOn(k === 6 || k === 5 ? red : white, IN, k, a + s * 0.5, a + s * 0.86, -0.1, 0.9, MEZZ1 - 0.02, MEZZ1 + 2.5, 'out')
      else panel(white, IN, k, a + 0.6, a + s * 0.94, 0.14, MEZZ1, MEZZ1 + 1.9, 'out')
    }
    // short posts under the gallery, midway between the columns
    const all = [...ws, ...(k % 2 ? [] : k % 4 ? [61.8, 23.9, -23.9, -61.8] : [75, 21.9, -21.9, -75])].sort((p, q) => p - q)
    for (let i = 0; i + 1 < all.length; i++) if (all[i + 1] - all[i] > 10) { const b = on(COL, k, (all[i] + all[i + 1]) / 2, DECK - 0.1, -1.6); tube(white, b, [b[0], b[1], MEZZ0 + 0.05], 0.45, 0.45, 6, false, false, 0, true) }
    rail(steel, inset(1), k, MEZZ1); rail(steel, inset(-4.15), k, PARA1)
    // flights of steps up to the gallery (seen on the west, south and north; the east like the west)
    for (const w of k % 2 ? [] : k % 4 ? [43, -43] : [-53.6, -17.8, 12.2, 48.5]) {
      const dir = k % 4 === 2 ? Math.sign(w) || 1 : 1, L0 = w, zl = 15.6
      const p = (dw: number, z: number, out: number) => on(COL, k, L0 + dir * dw, z, out)
      hexa(white, [p(-3.8, zl - 0.45, -0.9), p(3.8, zl - 0.45, -0.9), p(3.8, zl - 0.45, 4.6), p(-3.8, zl - 0.45, 4.6)], [p(-3.8, zl, -0.9), p(3.8, zl, -0.9), p(3.8, zl, 4.6), p(-3.8, zl, 4.6)])
      const flight = (w0: number, z0: number, w1: number, z1: number, o0: number, o1: number) => hexa(seats, [p(w0, z0 - 0.6, o0), p(w1, z1 - 0.6, o0), p(w1, z1 - 0.6, o1), p(w0, z0 - 0.6, o1)], [p(w0, z0, o0), p(w1, z1, o0), p(w1, z1, o1), p(w0, z0, o1)])
      flight(3.7, zl - 0.03, 8.8, MEZZ1 - 0.05, -0.7, 2.2); flight(-3.7, zl - 0.03, -10, DECK + 0.1, 1.2, 4.4)
      for (const o of [2.35, -0.55]) if (o > 0) hexa(white, [p(3.7, zl - 0.5, o - 0.15), p(8.8, MEZZ1 - 0.6, o - 0.15), p(8.8, MEZZ1 - 0.6, o + 0.05), p(3.7, zl - 0.5, o + 0.05)], [p(3.7, zl + 1, o - 0.15), p(8.8, MEZZ1 + 1, o - 0.15), p(8.8, MEZZ1 + 1, o + 0.05), p(3.7, zl + 1, o + 0.05)])
      hexa(white, [p(-3.8, zl - 0.02, 4.4), p(3.8, zl - 0.02, 4.4), p(3.8, zl - 0.02, 4.6), p(-3.8, zl - 0.02, 4.6)], [p(-3.8, zl + 1, 4.4), p(3.8, zl + 1, 4.4), p(3.8, zl + 1, 4.6), p(-3.8, zl + 1, 4.6)])
      const wide = 3.2 // the ticket box (or store) that carries the landing
      hexa(steel, [p(-wide, DECK - 0.05, 0.6), p(wide, DECK - 0.05, 0.6), p(wide, DECK - 0.05, 3.9), p(-wide, DECK - 0.05, 3.9)], [p(-wide, zl - 0.4, 0.6), p(wide, zl - 0.4, 0.6), p(wide, zl - 0.4, 3.9), p(-wide, zl - 0.4, 3.9)])
      if (k === 6) for (let i = 0; i < 4; i++) { const a = -2.9 + i * 1.6; face(red, [p(a, DECK + 0.1, 3.98), p(a + 0.8, DECK + 0.1, 3.98), p(a + 0.8, DECK + 3, 3.98), p(a, DECK + 3, 3.98)], outOf(k)) }
    }
  }
}
/** A handrail on posts along side k. */
function rail(p: Part, o: Oct, k: number, z: number) {
  const L = sideLen(o, k) - 0.4, n = Math.round(L / 8)
  bar(p, on(o, k, -L / 2, z + 1.05), on(o, k, L / 2, z + 1.05), 0.07, 0.07)
  for (let i = 0; i <= n; i++) { const b = on(o, k, -L / 2 + (L * i) / n, z - 0.05); tri3(p, b, [b[0], b[1], z + 1.05], 0.08) }
}

/** The raised deck: OSM outline, two bands and glazing on the long sides over open parking, plain walls elsewhere. */
function deck(P: Parts, detail: boolean) {
  const { white, seats, steel, glass } = P
  const IN = inset(D_IN)
  const angs = [...DECK_OSM, ...IN].map(([x, y]) => Math.atan2(y, x)).sort((a, b) => a - b).filter((a, i, l) => i === 0 || a - l[i - 1] > 1e-4)
  const N = angs.length, R = angs.map((f) => rayHit(DECK_OSM, f)), RI = angs.map((f) => rayHit(IN, f))
  const pt = (i: number, off: number, z: number): V3 => { const j = (i + N) % N, r = R[j] - off; return at(r * Math.cos(angs[j]), r * Math.sin(angs[j]), z) }
  const pin = (i: number, z: number): V3 => { const j = (i + N) % N; return at(RI[j] * Math.cos(angs[j]), RI[j] * Math.sin(angs[j]), z) }
  const seg = (i: number, p: Part, o0: number, z0: number, o1: number, z1: number, sg: 1 | -1 | 0, zUp = 1) => {
    const a = pt(i, o0, z0), b = pt(i + 1, o0, z0), c = pt(i + 1, o1, z1), d = pt(i, o1, z1)
    if (!sg) return face4(p, a, b, c, d, [0, 0, zUp])
    const n = (j: number): V3 => { const P0 = pt(j - 1, 0, 0), P1 = pt(j + 1, 0, 0); return nrm3([(P1[1] - P0[1]) * sg, (P0[0] - P1[0]) * sg, 0]) }
    const n0 = n(i), n1 = n(i + 1) // the oval is shaded smooth
    p.tri(a, b, c, undefined, undefined, undefined, [n0, n1, n1]); p.tri(a, c, d, undefined, undefined, undefined, [n0, n1, n0])
  }
  const cap = (i: number, sec: XY[], p: Part, dir: number) => { // closes a section at ray i
    const t: V3 = [-Math.sin(angs[(i + N) % N]) * dir, Math.cos(angs[(i + N) % N]) * dir, 0]
    face(p, sec.map(([o, z]) => pt(i, o, z)), t)
  }
  const mid = (i: number) => { const a = pt(i, 0, 0), b = pt(i + 1, 0, 0); return [(a[0] + b[0]) / 2 - CX, (a[1] + b[1]) / 2 - CY] }
  const kind = (i: number) => { const [x, y] = mid(i); return Math.abs(x) > 100 && y > -90 && y < 62 } // the storeyed long sides
  const gap = (i: number) => { const [x, y] = mid(i); return y > 0 && x > STEPS_N.x0 - CX - 0.5 && x < STEPS_N.x1 - CX + 0.5 }
  for (let i = 0; i < N; i++) {
    { const a = pin(i, DECK), b = pin(i + 1, DECK), c = pt(i + 1, 0.5, DECK), d = pt(i, 0.5, DECK); face4(seats, a, b, c, d, [0, 0, 1]) }
    const top = gap(i) ? DECK : 13.4
    seg(i, white, 0, 9.8, 0, top, 1); seg(i, gap(i) ? seats : white, 0, top, 0.5, top, 0)
    if (!gap(i)) seg(i, white, 0.5, DECK, 0.5, top, -1)
    if (gap(i) !== gap(i - 1)) cap(i, [[0, DECK], [0.5, DECK], [0.5, 13.4], [0, 13.4]], white, gap(i) ? 1 : -1)
    if (kind(i)) {
      seg(i, white, 0, 9.8, 1.1, 9.8, 0, -1); seg(i, steel, 1.1, 7.3, 1.1, 9.8, 1); seg(i, white, 0, 7.3, 1.1, 7.3, 0)
      seg(i, white, 0, 5.2, 0, 7.3, 1); seg(i, white, 0, 5.2, 7, 5.2, 0, -1); seg(i, steel, 7, 0, 7, 5.2, 1)
      if (detail) {
        const a = pt(i, 0.55, 7.35), b = pt(i + 1, 0.55, 7.35), n = Math.max(1, Math.round(Math.hypot(...vsub(b, a)) / 8))
        for (let k = 0; k < n; k++) {
          const c = vlerp(a, b, (k + 0.02) / n), d = vlerp(a, b, (k + 0.98) / n), z = (v: V3, h: number): V3 => [v[0], v[1], h]
          face(glass, [c, d, z(d, 9.76), z(c, 9.76)], [c[0] - CX, c[1] - CY, 0])
          const g = vlerp(pt(i, 1.1, 0), pt(i + 1, 1.1, 0), k / n); tube(white, z(g, 0), z(g, 5.3), 0.42, 0.42, 6, false, false, 0, true)
          const h = vlerp(pt(i, 0.6, 7.2), pt(i + 1, 0.6, 7.2), k / n); bar(white, h, z(h, 9.85), 0.13, 0.2)
        }
      }
    } else { seg(i, white, 0, 9.8, 1.6, 9.8, 0, -1); seg(i, seats, 1.6, 0, 1.6, 9.8, 1) }
    if (kind(i) !== kind(i - 1)) { // the pier where the storeyed front ends
      const f = angs[i], t: XY = [-Math.sin(f) * 0.6, Math.cos(f) * 0.6], q = (o: number, s: number, z: number): V3 => { const p = pt(i, o, z); return [p[0] + t[0] * s, p[1] + t[1] * s, z] }
      hexa(white, [q(-0.12, -1, 0), q(-0.12, 1, 0), q(7.3, 1, 0), q(7.3, -1, 0)], [q(-0.12, -1, 9.9), q(-0.12, 1, 9.9), q(7.3, 1, 9.9), q(7.3, -1, 9.9)])
    }
  }
  // The great north steps, three flights between white cheeks.
  const { x0, x1, y0, y1 } = STEPS_N, n = detail ? 24 : 8, land = detail ? 2.6 : 0
  const run = (y1 - y0 - 2 * land) / n; let y = y0
  face(seats, [[x0, y0 - 2.5, DECK], [x1, y0 - 2.5, DECK], [x1, y0, DECK], [x0, y0, DECK]], [0, 0, 1]) // laps under the curved edge of the deck
  for (let s = 0; s < n; s++) {
    const z = DECK * (1 - s / n), zn = DECK * (1 - (s + 1) / n), ye = y + run + (land && (s === n / 3 - 1 || s === (2 * n) / 3 - 1) ? land : 0)
    face(seats, [[x0, y, z], [x1, y, z], [x1, ye, z], [x0, ye, z]], [0, 0, 1])
    face(seats, [[x0, ye, zn], [x1, ye, zn], [x1, ye, z], [x0, ye, z]], [0, 1, 0])
    y = ye
  }
  for (const [x, w] of detail ? [[x0, 0.45], [x1, 0.45]] : [[x0, 0.7], [x1, 0.7]]) hexa(white, [[x - w, y0 - 2, 0], [x + w, y0 - 2, 0], [x + w, y1 + 0.8, 0], [x - w, y1 + 0.8, 0]], [[x - w, y0 - 2, DECK + 1.7], [x + w, y0 - 2, DECK + 1.7], [x + w, y1 + 0.8, 1.5], [x - w, y1 + 0.8, 1.5]])
  if (detail) for (const x of [x0 + 7.5, (x0 + x1) / 2, x1 - 7.5]) { // handrails
    bar(white, [x, y0 + 1, DECK + 1.7], [x, y1 - 0.6, 1.2], 0.09, 0.09, true)
    for (let k = 0; k <= 6; k++) { const yy = mix(y0 + 1.2, y1 - 1, k / 6), z = mix(DECK + 1.65, 1.35, k / 6); tri3(white, [x, yy, Math.max(0, z - 2.6)], [x, yy, z], 0.12) }
  }
  // The four round ramps at the corners: a drum level with the deck and a ramp winding down round it.
  for (const [cx, cy] of DRUMS) {
    const f0 = Math.atan2(cy - CY, cx - CX), s = Math.sign(cx - CX) * Math.sign(cy - CY), n = detail ? 24 : 12, r0 = 6.6, r1 = 11
    const q = (r: number, k: number, z: number): V3 => { const f = f0 + s * (Math.PI * 0.62 - (k / n) * 2 * Math.PI * 0.86); return [cx + r * Math.cos(f), cy + r * Math.sin(f), z] }
    const zk = (k: number) => DECK * (1 - k / n) + 0.02, O: V3 = [cx, cy, 0]
    const ring = Array.from({ length: n }, (_, k) => (k / n) * 2 * Math.PI), rr = (f: number, z: number): V3 => [cx + r0 * Math.cos(f), cy + r0 * Math.sin(f), z]
    for (let k = 0; k < n; k++) {
      const a = ring[k], b = ring[(k + 1) % n]
      face(white, [rr(a, 0), rr(b, 0), rr(b, DECK + 1), rr(a, DECK + 1)], vsub(rr(a, 0), O))
      face(seats, [[cx, cy, DECK + 1], rr(a, DECK + 1), rr(b, DECK + 1)], [0, 0, 1])
      const za = zk(k), zb = zk(k + 1), t = 0.4, h = 1.1
      face4(seats, q(r0 * 0.9, k, za), q(r0 * 0.9, k + 1, zb), q(r1 - t, k + 1, zb), q(r1 - t, k, za), [0, 0, 1])
      face4(white, q(r1, k, 0), q(r1, k + 1, 0), q(r1, k + 1, zb + h), q(r1, k, za + h), vsub(q(r1, k, 0), O))
      face4(white, q(r1 - t, k, za + h), q(r1 - t, k + 1, zb + h), q(r1, k + 1, zb + h), q(r1, k, za + h), [0, 0, 1])
      face4(white, q(r1 - t, k, za), q(r1 - t, k + 1, zb), q(r1 - t, k + 1, zb + h), q(r1 - t, k, za + h), vsub(O, q(r1, k, 0)))
    }
    const u0 = vsub(q(r1, 0, 0), q(r1, 1, 0)), u1 = vmul(vsub(q(r1, n, 0), q(r1, n - 1, 0)), 1)
    face(white, [q(r0 * 0.9, 0, 0), q(r1, 0, 0), q(r1, 0, DECK + 0.02), q(r0 * 0.9, 0, DECK + 0.02)], u0)
    face(white, [q(r1 - 0.4, 0, DECK), q(r1, 0, DECK), q(r1, 0, DECK + 1.12), q(r1 - 0.4, 0, DECK + 1.12)], u0)
    face(white, [q(r1 - 0.4, n, 0), q(r1, n, 0), q(r1, n, 1.12), q(r1 - 0.4, n, 1.12)], u1)
  }
}

// ---------------------------------------------------------------------------
// Screens and signs.

const curve = (cx: number, cy: number, rx: number, ry: number, a0: number, a1: number, n: number): Pt[] =>
  Array.from({ length: n + 1 }, (_, k) => { const a = ((a0 + ((a1 - a0) * k) / n) * Math.PI) / 180; return [cx + rx * Math.cos(a), cy + ry * Math.sin(a)] })
/** Capitals and Hangul syllables as centre lines, 1 high: advance width and strokes, after the plain grotesque of the signs. */
const SIGN_GLYPH: Record<string, [number, Pt[][]]> = {
  A: [0.66, [[[0, 0], [0.33, 1], [0.66, 0]], [[0.12, 0.32], [0.54, 0.32]]]],
  B: [0.54, [[[0, 0], [0, 1], [0.28, 1], ...curve(0.28, 0.76, 0.22, 0.24, 60, -90, 3), [0, 0.52]], [[0.28, 0.52], ...curve(0.29, 0.26, 0.25, 0.26, 60, -90, 3), [0, 0]]]],
  C: [0.6, [curve(0.33, 0.5, 0.33, 0.5, 50, 310, 6)]],
  D: [0.6, [[[0, 0], [0, 1], [0.22, 1], ...curve(0.22, 0.5, 0.38, 0.5, 70, -70, 4), [0.22, 0], [0, 0]]]],
  E: [0.46, [[[0.46, 1], [0, 1], [0, 0], [0.46, 0]], [[0, 0.51], [0.4, 0.51]]]],
  F: [0.44, [[[0.44, 1], [0, 1], [0, 0]], [[0, 0.5], [0.38, 0.5]]]],
  I: [0.02, [[[0.01, 0], [0.01, 1]]]],
  L: [0.42, [[[0, 1], [0, 0], [0.42, 0]]]],
  M: [0.76, [[[0, 0], [0, 1], [0.38, 0.25], [0.76, 1], [0.76, 0]]]],
  N: [0.62, [[[0, 0], [0, 1], [0.62, 0], [0.62, 1]]]],
  O: [0.68, [curve(0.34, 0.5, 0.34, 0.5, 0, 360, 8)]],
  P: [0.52, [[[0, 0], [0, 1], [0.28, 1], ...curve(0.28, 0.73, 0.24, 0.27, 60, -90, 3), [0, 0.46]]]],
  R: [0.56, [[[0, 0], [0, 1], [0.28, 1], ...curve(0.28, 0.74, 0.24, 0.26, 60, -90, 3), [0, 0.48]], [[0.28, 0.48], [0.56, 0]]]],
  S: [0.52, [[...curve(0.26, 0.75, 0.24, 0.25, 35, 270, 4), ...curve(0.26, 0.25, 0.26, 0.25, 80, -145, 4)]]],
  T: [0.56, [[[0, 1], [0.56, 1]], [[0.28, 1], [0.28, 0]]]],
  U: [0.6, [[[0, 1], [0, 0.3], ...curve(0.3, 0.3, 0.3, 0.3, 180, 360, 4), [0.6, 1]]]],
  W: [0.96, [[[0, 1], [0.24, 0], [0.48, 0.9], [0.72, 0], [0.96, 1]]]],
  '(': [0.16, [curve(0.42, 0.5, 0.42, 0.66, 130, 230, 4)]],
  ')': [0.16, [curve(-0.26, 0.5, 0.42, 0.66, 50, -50, 4)]],
  ' ': [0.18, []],
  북: [1, [[[0.18, 1], [0.18, 0.6], [0.82, 0.6], [0.82, 1]], [[0.18, 0.8], [0.82, 0.8]], [[0, 0.44], [1, 0.44]], [[0.5, 0.44], [0.5, 0.28]], [[0.16, 0.26], [0.82, 0.26], [0.82, -0.04]]]],
  문: [1, [[[0.2, 1], [0.8, 1], [0.8, 0.62], [0.2, 0.62], [0.2, 1]], [[0, 0.44], [1, 0.44]], [[0.55, 0.44], [0.55, 0.22]], [[0.2, 0.28], [0.2, 0], [0.86, 0]]]],
  동: [1, [[[0.82, 1], [0.2, 1], [0.2, 0.66], [0.82, 0.66]], [[0.5, 0.66], [0.5, 0.46]], [[0, 0.46], [1, 0.46]], curve(0.5, 0.15, 0.3, 0.17, 0, 360, 8)]],
  서: [0.9, [[[0.32, 1], [0.28, 0.62], [0, 0.1]], [[0.29, 0.62], [0.6, 0.12]], [[0.56, 0.6], [0.88, 0.6]], [[0.88, 1], [0.88, -0.04]]]],
  남: [1, [[[0.08, 1], [0.08, 0.56], [0.6, 0.56]], [[0.76, 1], [0.76, 0.42]], [[0.76, 0.72], [1, 0.72]], [[0.2, 0.3], [0.8, 0.3], [0.8, 0], [0.2, 0], [0.2, 0.3]]]],
  '←': [1.1, [[[1.1, 0.45], [0.05, 0.45]], [[0.42, 0.85], [0, 0.45], [0.42, 0.05]]]],
  '→': [1.1, [[[0, 0.45], [1.05, 0.45]], [[0.68, 0.85], [1.1, 0.45], [0.68, 0.05]]]],
}
type Plane = (u: number, v: number, w: number) => V3
/** A sign's plane on side k of an octagon: u to the reader's right, v up, w out of the face. */
const facing = (o: Oct, k: number, w0: number, z0: number, out: number, reader: 'inside' | 'outside'): Plane =>
  (u, v, w) => reader === 'inside' ? on(o, k, w0 - u, z0 + v, out - w) : on(o, k, w0 + u, z0 + v, out + w)
/** A line of text centred at (u0, v0), h high, strokes `weight` of the height; `slant` leans it like italics. */
function letters(p: Part, plane: Plane, text: string, u0: number, v0: number, h: number, weight: number, w: number, depth = 0.12, slant = 0, space = 0.16) {
  const gap = space + weight, W = [...text].reduce((a, c) => a + SIGN_GLYPH[c][0] + gap, -gap)
  let u = u0 - (W * h) / 2
  const tmp = new Part(), f = vsub(plane(0, 0, 1), plane(0, 0, 0))
  for (const c of text) {
    const [gw, paths] = SIGN_GLYPH[c]
    if (paths.length) strokes(tmp, paths.map((q) => q.map(([x, y]): Pt => [u + (x + slant * (y - 0.5)) * h, v0 + (y - 0.5) * h])), { figure: c === '←' || c === '→', width: weight * h, depth, place: (a, b, d) => plane(a, b, w + d) })
    u += (gw + gap) * h
  }
  // only the letters' faces: their 10 cm edges are never seen
  for (let i = 0; i < tmp.pos.length; i += 9) {
    if (tmp.nrm[i] * f[0] - tmp.nrm[i + 2] * f[1] < 0.9) continue
    const v = [0, 3, 6].map((o): V3 => [tmp.pos[i + o], -tmp.pos[i + o + 2], tmp.pos[i + o + 1]])
    p.tri(v[0], v[1], v[2])
  }
}

function screens(P: Parts, detail: boolean) {
  const { white, seats, steel } = P
  for (const k of [2, 6]) {
    boxOn(seats, COL, k, -14.9, 14.9, -1.3, 2.2, 28.6, 40.2) // the wall behind the screen
    boxOn(steel, COL, k, -13.5, 13.5, -2.1, -1.2, 31.4, 41.6)
    if (!detail) continue
    boxOn(white, COL, k, -13.5, 13.5, -2.0, -1.2, 28.4, 31.3) // its white sill
    for (const [a, b, c, d] of [[-13.9, 13.9, 41.5, 41.95], [-13.9, 13.9, 31.2, 31.6], [-13.9, -13.4, 31.2, 41.95], [13.4, 13.9, 31.2, 41.95]]) boxOn(white, COL, k, a, b, -2.3, -1.05, c, d)
    boxOn(steel, COL, k, -2.6, 2.6, -2.5, -1.9, 28.9, 29.3) // the camera balcony under it
    if (k === 2) for (const w of [-12, -11, -9.6, -7.8, -6.6, -5.5, -4.4, -1.1, 0.1, 1.4, 3.4, 5.4, 6.8, 7.9, 9, 11.3, 12.4]) boxOn(seats, COL, k, w - 0.3, w + 0.3, 2.1, 2.7, 39.0, 39.6)
  }
}

function signs(P: Parts) {
  const { white, steel, red, blue } = P
  // North wall, outside (kpop, August 2023): the stadium's emblem, a ring of rays cut by the name.
  const N = facing(COL, 2, 0, 34.6, 2.2, 'outside')
  letters(white, N, 'SEOUL WORLD CUP STADIUM', 0, 0, 1.15, 0.17, 0.1, 0.14, 0.2)
  // outer and inner outline of the ring's two parts, in metres about the name's middle (44 px = 1 m in the photo)
  const parts: [XY[], XY[]][] = [
    [[[-4.3, 0.75], [-3.3, 1.9], [-2.35, 2.8], [-0.9, 2.85], [0.9, 2.85], [2.95, 2.85], [4.2, 1.6], [4.35, 0.75]], [[-2.9, 0.8], [-2.55, 1.35], [-1.9, 1.85], [-0.9, 2.25], [0.7, 2.25], [1.8, 1.85], [2.45, 1.35], [2.7, 0.8]]],
    [[[-4.4, -1.1], [-2.6, -1.6], [-0.9, -2.1], [0.4, -2.5], [1.4, -2.7], [3.7, -2.35], [3.95, -1.5], [4.2, -0.65]], [[-4.1, -0.8], [-2.4, -0.8], [-1.2, -0.8], [-0.2, -0.75], [0.7, -0.72], [1.9, -0.7], [2.8, -0.68], [3.6, -0.62]]],
  ]
  const along = (l: XY[], t: number): XY => { const s = Math.min(l.length - 1.0001, t * (l.length - 1)), i = Math.floor(s); return [mix(l[i][0], l[i + 1][0], s - i), mix(l[i][1], l[i + 1][1], s - i)] }
  parts.forEach(([o, i], q) => {
    const v = (a: XY, w: number) => N(a[0], a[1], w), n = outOf(2), rays = q ? 17 : 21
    for (let k = 0; k + 1 < o.length; k++) {
      face4(blue, v(o[k], 0.08), v(o[k + 1], 0.08), v(i[k + 1], 0.08), v(i[k], 0.08), n)
    }
    for (let k = 0; k < rays; k++) {
      const a = (k + 0.18) / rays, b = (k + 0.82) / rays, f = (l: XY[], m: XY[], t: number, s: number): XY => { const p = along(l, t), r = along(m, t); return [mix(p[0], r[0], s), mix(p[1], r[1], s)] }
      face(white, [v(f(o, i, a, 0.07), 0.16), v(f(o, i, b, 0.07), 0.16), v(f(o, i, b, 0.95), 0.16), v(f(o, i, a, 0.95), 0.16)], n)
    }
  })
  // The gates' names on the parapet: north read off kpop (2023), south off p04 (2018); west marks are not legible, so not drawn.
  for (const [k, l, m, r] of [[2, '동 문(E)', '북 문 (N)', '서 문(W)'], [6, '서 문(W)', '남 문 (S)', '동 문(E)']] as [number, string, string, string][]) {
    const G = facing(inset(-4.4), k, 0, 29.55, 0, 'outside')
    letters(steel, G, m, 0, 0, 1.6, 0.15, 0.08, 0.1, 0, 0.3)
    letters(steel, G, '←', -10, -0.1, 1.05, 0.2, 0.08, 0.1); letters(steel, G, '→', 9.7, -0.1, 1.05, 0.2, 0.08, 0.1)
    letters(steel, G, l, -14.9, -0.1, 1.05, 0.14, 0.08, 0.1); letters(steel, G, r, 14.2, -0.1, 1.05, 0.14, 0.08, 0.1)
  }
  // Fascia of the north-east corner boxes, red capitals (p08, December 2018).
  letters(red, facing(FASC, 1, 0, 16.6, 0, 'inside'), 'SEOUL WORLD CUP STADIUM', 0, 0, 1.05, 0.17, 0.08, 0.1)
  // The same in navy at the south-east corner (p07, December 2018; club and sponsor panels hung over it in May 2025).
  letters(blue, facing(FASC, 7, 1.8, 16.6, 0, 'inside'), 'SEOUL WORLD CUP STADIUM', 0, 0, 1.05, 0.17, 0.08, 0.1)
}

function build(detail: boolean): Slot[] {
  const P: Parts = { white: new Part(), seats: new Part(), steel: new Part(), glass: new Part(), red: new Part(), blue: new Part(), lamp: new Part() }
  roof(P, detail); bowl(P, detail); deck(P, detail); screens(P, detail)
  if (detail) signs(P)
  // The roof glows like a paper lantern, brightest from below; the tray and the concourse are lit from the deck (kpop, yan).
  const glow = (p: V3, n: V3) => p[2] > 33 ? (n[2] < -0.3 ? 0.95 : 0.65) : Math.hypot(p[0] - CX, p[1] - CY) > 80 && p[2] > DECK - 1 ? 0.45 : 0.1
  return ([
    { part: P.white, material: { ...finish('swc-membrane', 0xefede6), floodlight: glow } },
    { part: P.seats, material: finish('swc-seats', 0xb0aeaa) },
    { part: P.steel, material: finish('swc-steel', 0x6e7073) },
    { part: P.glass, material: { name: 'glass', color: 0x9fc4da, roughness: 0.24, opacity: 0.4, doubleSided: true } },
    { part: P.red, material: finish('swc-red', 0xb8433f) },
    { part: P.blue, material: finish('swc-blue', 0x3f69a6) },
    { part: P.lamp, material: FLOODLIGHT },
  ] as Slot[]).filter((s) => s.part.triangles)
}

if (import.meta.main) for (const detail of [false, true]) {
  const parts = build(detail), n = parts.reduce((s, { part }) => s + part.triangles, 0)
  console.log(parts.map((p) => `${p.material.name} ${p.part.triangles}`).join(', '))
  const glb = writeGlb('Seoul World Cup Stadium', parts, { frame: 'Y up, -Z north, +X east; metres; ground anchor', anchor: [37.5683503, 126.8972922], bearing: BEARING })
  console.log(`${detail ? 'detail' : 'low'}: ${n} triangles, ${glb.length} bytes`)
  if (!process.env.LOOSE && n > (detail ? 40_000 : 6500) || !process.env.LOOSE && glb.length > (detail ? 1_500_000 : 250_000)) throw new Error('budget exceeded')
  await Bun.write(new URL(`../models/seoul-world-cup-stadium${detail ? '.detail' : ''}.glb`, import.meta.url).pathname, glb)
}
