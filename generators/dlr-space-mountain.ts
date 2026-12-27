/**
 * Space Mountain, Disneyland Park (Anaheim), Tomorrowland — procedural, CC0-1.0.
 * bun generators/dlr-space-mountain.ts
 *
 * Map frame: x east, y north, z up, metres. Origin at the catalog's anchor,
 * -117.9174999, 33.8109694 (the centre of the round base in OSM); z 0 is the
 * lowest ground round the building, 41.7 m NAVD88. The cone's axis stands
 * 0.9 m north-west of the anchor. Bearing 0. The ride is indoors: no track.
 *
 * The 1977 white cone with 36 ribs, a level collar, and over it two dish-
 * shaped rings tilted opposite ways, so that they read as one sweeping
 * spiral; 16 spires; a needle mast; and round its front the building it is
 * entered through: a terrace over the theatre, the concourse roof that rings
 * the cone, and two white wings with broad eaves. The name sign stands on its
 * three pylons at the foot of the way up, and is lettered (this goes beyond
 * STYLE.md's "Famous signs": the sign is the ride's own).
 *
 * Measured, USGS lidar CA_CaliforniaGaps_B23, tile 11SMT415741, flown
 * 10 November 2023, 12.7 points per m2 (public domain):
 *  - the cone's axis, slope 31.9 degrees, foot at r 30.1 m and 8.3 m;
 *  - 36 ribs exactly 10 degrees apart, the first at bearing 7.5, 0.9 m wide
 *    and 1.35 m deep at the foot, 0.55 and 0.8 at the head;
 *  - the collar, r 12.95 m at 21.3 m; the lower ring, r 9.25 m, tilted 8.1
 *    degrees with its high side at bearing 152; the upper, r 6.75 m, tilted
 *    3.8 degrees the other way; the roof inside them, 23.8 m;
 *  - which ribs carry spires: pairs every 50 degrees from 27.5 and 37.5
 *    round to 227.5 and 237.5, three at 317.5 to 337.5, and three on the
 *    lower ring at 117.5, 137.5 and 157.5;
 *  - the eave, hatches, housings, concourse roof, terrace, eaves, wing roofs,
 *    sails and planters. The finished model stands within 0.3 m of the lidar
 *    over 92 % of the cone and 80 % of the rest.
 * From photos, through cameras fitted to those lidar points: the spires' tips
 * (24.0 m on the pairs; 25.2, 25.9 and 26.9; 29.3, 30.1 and 30.9), the mast
 * (needle 35.4 m; blades 34, 32.9 and 31.4), the profile of a spire, the
 * soffits' slope, the sign's proportions and its pylons (15.1 and 13.6 m).
 * Published: 118 ft (36 m) tall by secondary sources, against 35.4 m here.
 * OSM: outline way/372931495 and its parts for the wings' outer walls and the
 * front of the terrace; way/202560181 for the marquee's place.
 *
 * What stands today: Contributor19's photo of 27 April 2026 shows the cone,
 * crown, spires, sails and marquee unchanged and freshly white. The floodlight
 * boxes on the parapet in photos of 2008 and 2010 are not in it, and are left
 * out. Wikipedia: white again since 2005; a third roof in 2013-14; projection
 * mapping on the outside since the refurbishment of September-October 2023.
 *
 * Photos (evidence):
 *  - Contributor19, "Space Mountain, Disneyland.jpg", 2026 (CC BY 4.0,
 *    Commons): the main one, from the hub's side;
 *  - deror_avi, "Disneyland Tomorrowland IMG 3983.jpg", 2010 (CC BY-SA 3.0):
 *    from the terrace; the concourse roof and its slot windows;
 *  - HarshLight (CC BY 2.0): flickr 4526901445 (2010), 17296462051 (2015, the
 *    sign close to), Commons "Hyperspace Mountain (27766072163).jpg" (2016,
 *    the marquee's legs) and "Space Mountain (28099690590).jpg" (2016);
 *  - Lyght, "Disneyland Aug22 025.jpg" (CC BY-SA 3.0);
 *  - Night: Alton, "Space Mountain night.JPG" (public domain); Tyler, flickr
 *    3270907765, 2008 (CC BY-SA 2.0); Jeremy Thompson, "Disneyland
 *    (24273559699).jpg", 2016 (CC BY 2.0), with the theatre's front.
 *  - Jon Sullivan, "Disneyland (1).jpg" (public domain), the bronze years. It
 *    is printed back to front: its signs read backwards.
 *
 * Night: photos show blue, violet and white floodlight on the front of the
 * cone, the crown and the spires, a white mast, and the sign's orange letters
 * and red tubes. The map's floodlight is warm white only, so the blue cannot be
 * shown; `lit` keeps where the light falls and how it fades.
 *
 * Estimated: the mast's third blade; the wings' glass and walls under the
 * eaves (only the bronze-era photo shows them); the way the sign faces and its
 * back being a copy of its front; the terrace's plain blue-grey floor, which
 * has painted stripes in reality; the theatre's screen, left dark, as the
 * theatre has no lasting show. The letters are drawn solid and a tenth larger
 * than the real ones, which are dotted outlines 5 cm thick.
 * Doubts: the roof's north lobe by Star Tours is flat here and slopes about
 * 1 m lower in reality; some plant on the roofs is left out.
 */
import { Part, cross, len, sub, writeGlb, type MaterialSpec, type V3 } from './mesh'
import { finish } from './palette'
import { Pen, strokes } from './lettering'

type XY = [number, number]
const DEG = Math.PI / 180

// ---------------------------------------------------------------------------
// Kit: round buildings with ribs. Exported for other cones of the same family.

export const unit = (a: V3): V3 => { const l = len(a) || 1; return [a[0] / l, a[1] / l, a[2] / l] }
const mix = (a: number, b: number, t: number) => a + (b - a) * t

/** A quad that drops its halves when they have no area. */
export function face(p: Part, a: V3, b: V3, c: V3, d: V3, n?: [V3, V3, V3, V3]) {
  const tri = (i: V3, j: V3, k: V3, m?: V3[]) => { if (len(cross(sub(j, i), sub(k, i))) > 1e-4) p.tri(i, j, k, undefined, undefined, undefined, m) }
  tri(a, b, c, n && [n[0], n[1], n[2]])
  tri(a, c, d, n && [n[0], n[2], n[3]])
}

/** Point at compass bearing `b` (degrees), radius `r` and height `z` about a centre. */
export const polar = (c: XY, b: number, r: number, z: number): V3 => [c[0] + r * Math.sin(b * DEG), c[1] + r * Math.cos(b * DEG), z]

/**
 * A surface of revolution whose profile may change with the bearing, so that
 * its rings can stand off-centre or tilted. `profile(b)` gives [r, z] points,
 * always as many, from the ground up and then inward over the top: a wall runs
 * up, a soffit runs outward, a roof runs inward. `parts[k]` takes the band
 * between points k and k + 1 (null leaves it out).
 */
export function revolve(parts: (Part | null)[], c: XY, bearings: number[], profile: (b: number) => XY[], flat = false) {
  const P = bearings.map(profile)
  for (let i = 0; i < bearings.length - 1; i++) {
    const b0 = bearings[i], b1 = bearings[i + 1], p0 = P[i], p1 = P[i + 1]
    for (let k = 0; k < parts.length; k++) {
      const part = parts[k]
      if (!part) continue
      const normal = (p: XY[], b: number): V3 => {
        const dr = p[k + 1][0] - p[k][0], dz = p[k + 1][1] - p[k][1], l = Math.hypot(dr, dz)
        return l < 1e-6 ? [0, 0, 0] : [dz / l * Math.sin(b * DEG), dz / l * Math.cos(b * DEG), -dr / l]
      }
      let n0 = normal(p0, flat ? (b0 + b1) / 2 : b0), n1 = normal(p1, flat ? (b0 + b1) / 2 : b1)
      if (len(n0) < 0.5) n0 = n1
      if (len(n1) < 0.5) n1 = n0
      if (len(n0) < 0.5) continue
      face(part, polar(c, b1, ...p1[k]), polar(c, b0, ...p0[k]), polar(c, b0, ...p0[k + 1]), polar(c, b1, ...p1[k + 1]), [n1, n0, n0, n1])
    }
  }
}

/** Evenly spaced bearings from b0 to b1, both included. */
export const bearings = (b0: number, b1: number, n: number) => Array.from({ length: n + 1 }, (_, i) => mix(b0, b1, i / n))

/**
 * A straight beam lying on a slope along the radius at bearing `b`: from
 * [r, z] at the foot to [r, z] at the head on its top edge, standing `d0`
 * and `d1` deep and `w0` and `w1` wide. No underside and no head: they are
 * inside the building.
 */
export function rib(p: Part, c: XY, b: number, foot: XY, head: XY, d0: number, d1: number, w0: number, w1: number) {
  const at = ([r, z]: XY, side: number): V3 => { const q = polar(c, b, r, z); return [q[0] + side * Math.cos(b * DEG), q[1] - side * Math.sin(b * DEG), z] }
  const a = w0 / 2, e = w1 / 2, f2: XY = [foot[0], foot[1] - d0], h2: XY = [head[0], head[1] - d1]
  face(p, at(foot, -a), at(head, -e), at(head, e), at(foot, a))
  face(p, at(foot, a), at(head, e), at(h2, e), at(f2, a))
  face(p, at(h2, -e), at(head, -e), at(foot, -a), at(f2, -a))
  face(p, at(f2, -a), at(foot, -a), at(foot, a), at(f2, a))
}

/**
 * A spire blade standing in the radial plane at bearing `b`. `levels` run
 * from the foot to the tip: height, inner radius, outer radius and width.
 */
export function blade(p: Part, c: XY, b: number, levels: [number, number, number, number][]) {
  const at = (r: number, z: number, side: number): V3 => { const q = polar(c, b, r, z); return [q[0] + side * Math.cos(b * DEG), q[1] - side * Math.sin(b * DEG), z] }
  for (let i = 0; i < levels.length - 1; i++) {
    const [z0, i0, o0, w0] = levels[i], [z1, i1, o1, w1] = levels[i + 1], h0 = w0 / 2, h1 = w1 / 2
    const A = [at(i0, z0, -h0), at(o0, z0, -h0), at(o0, z0, h0), at(i0, z0, h0)], B = [at(i1, z1, -h1), at(o1, z1, -h1), at(o1, z1, h1), at(i1, z1, h1)]
    for (let k = 0; k < 4; k++) { const j = (k + 1) % 4; face(p, A[j], A[k], B[k], B[j]) }
  }
  const [z, i, o, w] = levels[levels.length - 1]
  if (o - i > 0.05) face(p, at(i, z, w / 2), at(o, z, w / 2), at(o, z, -w / 2), at(i, z, -w / 2))
}

const area2 = (q: XY[]) => q.reduce((s, a, i) => { const b = q[(i + 1) % q.length]; return s + a[0] * b[1] - b[0] * a[1] }, 0)

/** A flat polygon facing up or down, by ear clipping. */
export function sheet(p: Part, poly: XY[], z: number, up = true) {
  const q = area2(poly) < 0 ? [...poly].reverse() : poly, idx = q.map((_, i) => i)
  const cr = (a: XY, b: XY, c: XY) => (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0])
  const put = (a: XY, b: XY, c: XY) => up ? p.tri([...a, z], [...b, z], [...c, z]) : p.tri([...a, z], [...c, z], [...b, z])
  let guard = 0
  while (idx.length > 3) {
    if (guard++ > 2000) throw new Error('sheet: polygon crosses itself')
    const n = idx.length
    const k = idx.findIndex((_, i) => {
      const a = q[idx[(i + n - 1) % n]], b = q[idx[i]], c = q[idx[(i + 1) % n]]
      return cr(a, b, c) > 1e-9 && !idx.some((j) => { const s = q[j]; return s !== a && s !== b && s !== c && cr(a, b, s) >= 0 && cr(b, c, s) >= 0 && cr(c, a, s) >= 0 })
    })
    if (k < 0) throw new Error('sheet: no ear')
    put(q[idx[(k + n - 1) % n]], q[idx[k]], q[idx[(k + 1) % n]]); idx.splice(k, 1)
  }
  put(q[idx[0]], q[idx[1]], q[idx[2]])
}

/** A wall along a line, facing right of the way it runs, from z0 to z1. */
export const wall = (p: Part, a: XY, b: XY, z0: number, z1: number, za = z1) => face(p, [...a, z0], [...b, z0], [...b, z1], [...a, za])

/** A box: footprint counter-clockwise from above, no floor. */
export function block(p: Part, f: XY[], z0: number, z1: number, top: Part | null = p) {
  f.forEach((a, i) => wall(p, a, f[(i + 1) % f.length], z0, z1))
  if (top) sheet(top, f, z1)
}

/** A square bar between two points. */
export function bar(p: Part, a: V3, b: V3, w: number, ends = false) {
  const d = unit(sub(b, a)), u = unit(Math.abs(d[2]) > 0.9 ? [1, 0, 0] : [-d[1], d[0], 0]), v = cross(d, u)
  const ring = (c: V3) => [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([i, j]) => c.map((q, k) => q + (u[k] * i + v[k] * j) * w / 2) as V3)
  const r0 = ring(a), r1 = ring(b)
  for (let i = 0; i < 4; i++) { const j = (i + 1) % 4; face(p, r0[i], r0[j], r1[j], r1[i]) }
  if (ends) { face(p, r1[0], r1[1], r1[2], r1[3]); face(p, r0[3], r0[2], r0[1], r0[0]) }
}

// ---------------------------------------------------------------------------
// Measured: heights above 41.7 m NAVD88, the lowest ground round the building.

const C: XY = [-0.44, 0.77]            // the cone's axis, 0.9 m from the catalog anchor
const cone = (r: number) => 26.93 - 0.623 * r
const RIBS = Array.from({ length: 36 }, (_, k) => 7.5 + 10 * k)
const ribDepth = (r: number) => 0.1 + 0.043 * r
const ribWidth = (r: number) => 0.22 + 0.0235 * r

/** Radius, at bearing b about C, of a circle standing off-centre. */
export function off(c: XY, r: number, b: number) {
  const d = Math.sin(b * DEG) * c[0] + Math.cos(b * DEG) * c[1]
  return d + Math.sqrt(d * d - c[0] ** 2 - c[1] ** 2 + r * r)
}
const plane = ([gx, gy, z]: V3) => (b: number, r: number) => gx * r * Math.sin(b * DEG) + gy * r * Math.cos(b * DEG) + z
const collarR = (b: number) => off([-0.3, 0.59], 12.95, b), COLLAR = 21.28
const ring2R = (b: number) => off([-0.24, 0.46], 9.25, b), ring2Z = plane([0.0655, -0.1257, 24.75])
const ring3R = (b: number) => off([-0.58, 0.96], 6.75, b), ring3Z = plane([-0.0307, 0.0581, 25.03])
// The crown's own steep cone, which the two tilted rings cut through.
const DRUM0 = 9.8, drumR = (z: number) => DRUM0 - (z - COLLAR) / 1.2, drumZ = (r: number) => COLLAR + (DRUM0 - r) * 1.2
const LIP = 0.16
/** Where a ring's soffit, falling inward at 1.1 in 1, meets the crown's cone. */
const soffit = (r: number, z: number): XY => { const q = (drumZ(0) - (z - LIP) + 1.1 * r) / 2.3; return [q, drumZ(q)] }

/** The crown above the collar, from the cone's head to the middle of the roof. */
function crown(b: number): XY[] {
  const r2 = ring2R(b), z2 = ring2Z(b, r2), s2 = soffit(r2, z2)
  // the upper ring runs down into the lower one's top on the far side
  let i2 = DRUM0 - 3
  for (let k = 0; k < 12; k++) i2 = drumR(ring2Z(b, i2))
  const r3 = ring3R(b), z3 = ring3Z(b, r3), floor = ring2Z(b, r3)
  if (z3 > floor) i2 = Math.min(i2, r3)
  const top2 = ring2Z(b, i2)
  let ring3: XY[] = [[i2, top2], [i2, top2], [i2, top2]]
  if (z3 > floor) {
    const under = Math.max(z3 - LIP, floor)
    let s3 = soffit(r3, z3)
    if (s3[1] < ring2Z(b, s3[0])) {
      // the soffit meets the lower ring's top before it reaches the cone
      const g = ring2Z(b, 1) - ring2Z(b, 0), q = Math.min(r3, Math.max(i2, (1.1 * r3 - under + ring2Z(b, 0)) / (1.1 - g)))
      s3 = [q, ring2Z(b, q)]
    }
    ring3 = [s3, [r3, under], [r3, z3]]
  }
  const in3 = 5.9, zi = Math.max(ring3Z(b, in3), ring2Z(b, in3))
  return [[11.7, cone(11.7) + 0.16], [collarR(b), COLLAR - LIP], [collarR(b), COLLAR], [DRUM0, COLLAR], s2, [r2, z2 - LIP], [r2, z2], [i2, top2], ...ring3, [in3, zi], [in3, 23.8], [0, 23.8]]
}

/** Spires on the collar and, last three, on the lower tilted ring: bearing and tip. */
const SPIRES: [number, number][] = [27.5, 37.5, 77.5, 87.5, 127.5, 137.5, 177.5, 187.5, 227.5, 237.5].map((b) => [b, 24.0] as [number, number])
SPIRES.push([337.5, 25.2], [327.5, 25.9], [317.5, 26.9])
const HIGH_SPIRES: [number, number][] = [[117.5, 29.3], [137.5, 30.1], [157.5, 30.9]]

// The queue building round the terrace, about the anchor: roof edges from
// lidar, outer walls from OSM way/372931495.
const DECK = 4.95, ROOF = 12.35, EAVE = 11.4
const round = (b0: number, b1: number, n: number) => bearings(b0, b1, n).map((b): XY => { const q = polar(C, b, 36, 0); return [q[0], q[1]] })
const WEST: XY[] = [...round(354, 321, 5), [-26, 27.6], [-27.6, 32.8], [-28.6, 40.5], [-28.4, 46], [-27.9, 53.5], [-15.7, 78.4], [-3.6, 74.7], [0.4, 78.8], [5.8, 77.4], [7.4, 71.1]]
const WEST_EDGE: XY[] = [[10.4, 68.3], [-6.2, 50.8], [-5.7, 47.5], [-3, 37.6]]
const EAST: XY[] = [[55.1, 56.8], [55.7, 50.9], [64.3, 45.4], [67, 46], [67.5, 47.3], [76.1, 42.1], [57.1, 9.6], [51.1, -0.6], [44.2, -9.4], [32.9, -16.8], ...round(116, 60, 7)]
const EAST_EDGE: XY[] = [[28.6, 26.4], [39.3, 32.3], [39.3, 55.1], [50, 60.3]]

/** Points of a line moved to its right (inward, for an edge run clockwise about the terrace's outside). */
export function inset(line: XY[], d: number): XY[] {
  const n = line.slice(1).map((b, i) => { const a = line[i], l = Math.hypot(b[0] - a[0], b[1] - a[1]); return [(b[1] - a[1]) / l, -(b[0] - a[0]) / l] as XY })
  return line.map((p, i) => {
    const a = n[Math.max(0, i - 1)], b = n[Math.min(n.length - 1, i)], k = d / (1 + a[0] * b[0] + a[1] * b[1])
    return [p[0] + (a[0] + b[0]) * k, p[1] + (a[1] + b[1]) * k]
  })
}

// ---------------------------------------------------------------------------
// The name sign: its letters' centre-lines, traced off the 2015 photo in
// pixels of a three-times enlargement (x right, y down).

const SIGN = (() => {
  const p = new Pen(), L = (...q: XY[]) => { p.moveTo(q[0]); q.slice(1).forEach((s) => p.lineTo(s)) }
  L([550, 99], [418, 99], [393, 120], [393, 166], [506, 166], [528, 182], [528, 212], [506, 232], [370, 232])            // S
  L([590, 257], [590, 100], [700, 100], [724, 118], [724, 150], [700, 170], [636, 170])                                 // P
  L([741, 257], [812, 104], [832, 104], [883, 257])                                                                     // A, no bar
  L([1085, 106], [952, 106], [928, 128], [928, 216], [950, 238], [1085, 238])                                           // C
  L([1280, 107], [1147, 107], [1123, 129], [1123, 218], [1145, 240], [1280, 240]); L([1165, 173], [1285, 173])          // E
  L([114, 463], [162, 304], [222, 436], [302, 304], [321, 463])                                                         // M
  p.circle([450, 372], 75, 75, 14)                                                                                      // O
  L([588, 290], [588, 420], [612, 443], [723, 443], [723, 290])                                                         // U
  L([790, 468], [790, 312], [920, 448], [920, 293])                                                                     // N
  L([957, 318], [1137, 318]); L([1048, 318], [1048, 470])                                                               // T
  L([1128, 472], [1201, 316], [1222, 316], [1280, 472])                                                                 // A
  L([1333, 297], [1333, 475])                                                                                           // I
  L([1402, 476], [1402, 318], [1535, 458], [1535, 299])                                                                 // N
  // level the photo's slight lean, and centre the two lines on the panel
  for (const q of p.paths) for (const s of q) { const y = s[1] - 0.009 * (s[0] - 90); s[0] -= 826; s[1] = 270 - y }
  return p.paths
})()

type Name = 'white' | 'shell' | 'shade' | 'window' | 'deck' | 'letters' | 'red' | 'sail' | 'metal' | 'navy' | 'hedge'

function build(fine: boolean) {
  const P = Object.fromEntries((['white', 'shell', 'shade', 'window', 'deck', 'letters', 'red', 'sail', 'metal', 'navy', 'hedge'] as Name[]).map((k) => [k, new Part()])) as Record<Name, Part>
  if (!fine) { P.sail = P.shade; P.metal = P.white; P.navy = P.shade; P.red = P.letters; P.hedge = P.deck }
  const { white, shell, shade, window: glass, deck } = P

  // --- the cone, one flat panel between each two ribs -----------------------
  const panels = Array.from({ length: 37 }, (_, k) => 7.5 + 10 * k)
  revolve([shell, shade, white, white, white, shell], C, panels, () => [[32.7, 0], [32.7, 7.3], [33.2, 7.3], [33.2, 8.32], [30.1, 8.32], [30.1, cone(30.1)], [11.7, cone(11.7)]], true)
  // set the eave's top just under the ribs' feet
  for (const b of RIBS) {
    const top = (r: number): XY => [r, cone(r) + ribDepth(r)]
    rib(white, C, b, top(29.9), top(11.75), ribDepth(29.9) + 0.1, ribDepth(11.75), ribWidth(29.9), ribWidth(11.75))
  }

  // --- the collar and the two tilted rings ----------------------------------
  revolve([shade, white, white, white, shell, white, white, white, shell, white, white, white, shell, shell], C, bearings(0, 360, fine ? 108 : 40),
    (b) => [[11.7, cone(11.7) - 0.05], ...crown(b)])
  for (const b of RIBS) {
    // the crown's fins, from the collar up under the lower ring, and on to the upper one where it stands clear
    const c = crown(b), s2 = c[4], w = 0.24, d = 0.4
    rib(white, C, b, [DRUM0 + 0.05, COLLAR + d], [s2[0] + 0.05, s2[1] + d], d, d, w, w)
    if (fine && c[8][1] - c[7][1] > 0.35) rib(white, C, b, [c[7][0] + 0.05, c[7][1] + 0.3], [c[8][0] + 0.05, c[8][1] + 0.3], 0.3, 0.3, w, w)
  }
  for (const [b, tip] of SPIRES) {
    const R = collarR(b), step = tip - 1.55, crest = (r: number) => cone(r) + ribDepth(r)
    blade(white, C, b, [
      [crest(15.6), 12.2, 15.6, 0.58], [18.9, 12.2, 14.7, 0.56], ...(fine ? [[19.8, 12.2, 14.05, 0.52] as [number, number, number, number]] : []), [COLLAR, R - 0.75, R + 0.55, 0.45],
      [step, R - 0.35, R + 0.42, 0.34], ...(fine ? [[step + 0.12, R - 0.02, R + 0.4, 0.33] as [number, number, number, number]] : []), [tip, R + 0.22, R + 0.32, 0.1],
    ])
  }
  for (const [b, tip] of HIGH_SPIRES) {
    const R = ring2R(b), z = ring2Z(b, R), step = tip - 1.6
    blade(white, C, b, [
      [COLLAR, R - 0.3, 10, 0.5], [z, R - 0.95, R + 0.3, 0.45],
      [step, R - 0.75, R - 0.05, 0.36], ...(fine ? [[step + 0.12, R - 0.45, R - 0.07, 0.35] as [number, number, number, number]] : []), [tip, R - 0.32, R - 0.2, 0.1],
    ])
  }
  // --- the mast: three bent blades round a needle, tied by two rings --------
  {
    const m: V3 = [C[0] + 2.5, C[1] - 4.9, 0], at = (b: number, r: number, z: number): V3 => polar([m[0], m[1]], b, r, z)
    for (const [b, tip, foot] of [[80, 34, 25.2], [260, 32.9, 23.75], [350, 31.4, 23.75]] as const) {
      const lv: [number, number, number, number][] = [[foot, 1.0 + (25.2 - foot) * 0.27, 1.35 + (25.2 - foot) * 0.27, 0.26], [27.9, 0.28, 0.62, 0.24], [29.4, 0.26, 0.56, 0.22], [tip, 0.3, 0.36, 0.08]]
      blade(white, [m[0], m[1]], b, lv)
    }
    bar(white, at(0, 0, 23.8), at(0, 0, 35.4), fine ? 0.16 : 0.22, true)
    for (const z of [27.95, 29.35]) { const q = [80, 200, 320].map((b): XY => { const s = at(b - 40, 0.42, z); return [s[0], s[1]] }).reverse(); sheet(white, q, z + 0.08); sheet(white, q, z - 0.08, false); q.forEach((a, i) => wall(white, a, q[(i + 1) % 3], z - 0.08, z + 0.08)) }
  }

  // --- round the foot: the plant decks, two hatches with stairs, two housings
  revolve([null, white], C, bearings(60, 118, fine ? 12 : 6), () => [[33.2, 7.3], [36.1, 8.32], [33.1, 8.32]])
  const radial = (b: number, r0: number, r1: number, w: number): XY[] => {
    const u: XY = [Math.sin(b * DEG), Math.cos(b * DEG)], v: XY = [u[1], -u[0]], q = (r: number, s: number): XY => [C[0] + u[0] * r + v[0] * s, C[1] + u[1] * r + v[1] * s]
    return [q(r0, w / 2), q(r1, w / 2), q(r1, -w / 2), q(r0, -w / 2)]
  }
  for (const b of [62.5, 322.5]) block(white, radial(b, 25.4, 35.4, 3.8), 8.3, 11.05, shell)
  for (const b of [343, 82]) block(white, radial(b, 30.9, 35.7, 4.7), 8.3, 10.5, shell)

  // --- the concourse that rings the cone's front ----------------------------
  const B0 = 349, B1 = 417, N = fine ? 20 : 10
  const hood: XY[] = [[36.9, DECK], [36.9, 7.35], [39.3, 7.35], [39.3, 7.75], [38.1, 8.3], [37, 8.4], [35, 9.38], [35, 8.3]]
  revolve([white, shade, white, white, white, white, white], C, bearings(B0, B1, N), () => hood)
  for (const [b, s] of [[B0, 1], [B1, -1]]) {
    const at = (k: number) => polar(C, b, ...hood[k]), fan = (i: number, j: number, k: number) => s > 0 ? face(white, at(i), at(j), at(k), at(k)) : face(white, at(k), at(j), at(i), at(i))
    fan(0, 7, 1); fan(1, 5, 2); fan(2, 5, 3); fan(3, 5, 4); fan(1, 7, 5); fan(5, 7, 6)
  }
  revolve([white], C, bearings(B0, B1, N), () => [[35, 8.32], [33.1, 8.32]])
  for (const [a, b] of [[317, B0], [B1, 420]]) revolve([white], C, bearings(a, b, fine ? 6 : 3), () => [[36.1, 8.32], [33.1, 8.32]])
  // its slot windows, either side of a blank middle
  for (const [a, b] of [[351, 371], [385, 406]]) revolve([glass], C, bearings(a, b, fine ? 8 : 4), () => [[36.94, 6.45], [36.94, 7.2]])
  if (fine) {
    for (let k = 0; k <= 12; k++) { const b = mix(B0 + 1, B1 - 1, k / 12); bar(P.metal, polar(C, b, 35.05, 9.3), polar(C, b, 35.05, 9.85), 0.08) }
    for (let k = 0; k < 24; k++) bar(P.metal, polar(C, mix(B0 + 1, B1 - 1, k / 24), 35.05, 9.85), polar(C, mix(B0 + 1, B1 - 1, (k + 1) / 24), 35.05, 9.85), 0.08)
  }

  // --- the terrace and the theatre under it ---------------------------------
  const front: XY[] = [[10.8, 67.9], [13.6, 72.4], [18.3, 71.2], [24.3, 69.6], [31.3, 67.4], [36, 64.4], [41.4, 61.5], [40.6, 56]]
  const arc = bearings(53, -4, fine ? 12 : 7).map((b): XY => { const q = polar(C, b, 36.95, 0); return [q[0], q[1]] })
  const E1 = inset(EAST_EDGE, 3.4), W1 = inset(WEST_EDGE, 3.4)
  const ground: XY[] = [...front, E1[2], E1[1], E1[0], ...arc, W1[3], W1[2], W1[1], W1[0]]
  sheet(deck, ground, DECK)
  const brink = [W1[0], ...front, E1[2]]
  brink.forEach((a, i) => { if (!i) return; const p = brink[i - 1]; wall(shell, a, p, 0, DECK); wall(white, a, p, DECK, DECK + 0.55) ; wall(white, p, a, DECK, DECK + 0.55) })
  // the raised block of the theatre's stage house, with its planters' rim
  const stage: XY[] = [[7.6, 49.6], [3, 40.6], [12, 38.2], [21, 34.2], [24.4, 32], [28.6, 40.9]]
  block(white, stage, DECK, 6.25, shell)
  if (fine) stage.forEach((a, i) => { const b = stage[(i + 1) % stage.length]; if (i === 1 || i === 2 || i === 3) return; const l = Math.hypot(b[0] - a[0], b[1] - a[1]), n: XY = [-(b[1] - a[1]) / l * 0.4, (b[0] - a[0]) / l * 0.4], A: XY = [a[0] + n[0], a[1] + n[1]], B: XY = [b[0] + n[0], b[1] + n[1]]; block(white, [a, b, B, A], 6.25, 7) })
  // planting beds round the block's two front corners
  for (const L of [[[3.2, 41.2], [6.7, 48.9], [14, 45.8], [14.8, 47.6], [4.6, 52]], [[26.4, 32.4], [29.6, 40.3], [22, 43.6], [22.7, 45.6], [31.2, 42.3]]] as XY[][]) {
    const q = area2(L) < 0 ? [...L].reverse() : L
    block(white, q, DECK, 5.75, null); sheet(P.hedge, q, 5.75)
  }
  // the theatre's front: a dark hexagonal screen in a leaning frame
  {
    const mid: XY = [27.6, 68.75], t: XY = [-0.954, 0.3], n: XY = [0.3, 0.954]
    const q = (s: number, z: number, o: number): V3 => [mid[0] + t[0] * s + n[0] * o, mid[1] + t[1] * s + n[1] * o, z]
    const hex: XY[] = [[-2.6, 1.7], [2.6, 1.7], [3.5, 3.2], [2.5, 5.5], [-2.5, 5.5], [-3.5, 3.2]], z = (s: number) => 0.35 + 0.1 * s
    hex.forEach(([a, h], i) => { const [b, g] = hex[(i + 1) % 6]; face(white, q(a, h, -0.6), q(b, g, -0.6), q(b * 1.0, g, z(g)), q(a * 1.0, h, z(h))) })
    const s = hex.map(([a, h]) => q(a, h, z(h) + 0.01)); face(shade, s[0], s[1], s[2], s[5]); face(shade, s[5], s[2], s[3], s[4])
  }

  // --- the two wings, under broad eaves with a dark soffit and a glass storey
  for (const [outer, edge, ridge] of [
    [WEST, WEST_EDGE, [[-18.6, 60.6], [-13.4, 55.6], [-1, 69.2], [-6.2, 74]]],
    [EAST, EAST_EDGE, [[48.1, 20], [54.8, 20], [54.8, 48.8], [48.1, 48.8]]],
  ] as [XY[], XY[], XY[]][]) {
    const west = outer === WEST, e = edge, i4 = inset(e, 4), i6 = inset(e, 5.6), i3 = inset(e, 3.4)
    // which way round: both edges run with the terrace on their left hand
    const roof = [...outer, ...i6]
    sheet(shell, roof, ROOF)
    for (let k = 0; k < e.length - 1; k++) {
      const up = (a: XY, za: number, b: XY, zb: number, c: XY, zc: number, d: XY, zd: number, p: Part) => face(p, [...a, za], [...b, zb], [...c, zc], [...d, zd])
      up(e[k + 1], EAVE - 0.35, e[k], EAVE - 0.35, e[k], EAVE, e[k + 1], EAVE, white)
      up(e[k + 1], EAVE, e[k], EAVE, i4[k], EAVE, i4[k + 1], EAVE, white)
      up(i4[k + 1], EAVE, i4[k], EAVE, i6[k], ROOF, i6[k + 1], ROOF, white)
      up(e[k], EAVE - 0.35, e[k + 1], EAVE - 0.35, i3[k + 1], EAVE - 0.8, i3[k], EAVE - 0.8, shade)
      const under = !west && k === e.length - 2
      wall(white, i3[k + 1], i3[k], under ? 0 : DECK, EAVE - 0.8)
      if (under) continue
      const g = inset(e, 3.34), n = fine ? Math.max(1, Math.round(Math.hypot(g[k + 1][0] - g[k][0], g[k + 1][1] - g[k][1]) / 2.6)) : 1
      for (let j = 0; j < n; j++) {
        const at = (f: number): XY => [mix(g[k + 1][0], g[k][0], f), mix(g[k + 1][1], g[k][1], f)], m = fine ? 0.05 : 0.04
        wall(glass, at((j + m) / n), at((j + 1 - m) / n), DECK + 0.5, 9.9)
      }
    }
    // the eave's ends, and the outer walls down to the ground
    const ends = (k: number, s: number) => { const q: V3[] = [[...e[k], EAVE - 0.35], [...e[k], EAVE], [...i4[k], EAVE], [...i6[k], ROOF], [...i3[k], EAVE - 0.8]]; for (let j = 1; j < 4; j++) if (s > 0) face(white, q[0], q[j], q[j + 1], q[0]); else face(white, q[0], q[j + 1], q[j], q[0]) }
    ends(0, -1); ends(e.length - 1, 1)
    outer.forEach((a, k) => { const b = outer[k + 1]; if (b) wall(shell, b, a, 0, fine ? ROOF + 0.35 : ROOF); if (b && fine) wall(shell, a, b, ROOF, ROOF + 0.35) })
    wall(shell, i3[0], i6[0], 0, ROOF, EAVE - 0.8); wall(shell, i6[i6.length - 1], i3[i3.length - 1], 0, EAVE - 0.8, ROOF)
    wall(shell, i6[0], outer[outer.length - 1], 0, ROOF)
    wall(shell, outer[0], i6[i6.length - 1], 0, ROOF)
    // the skylight's low ridge
    const [a, b, c, d] = ridge, m0: V3 = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2, ROOF + (west ? 1.4 : 0.8)], m1: V3 = [(c[0] + d[0]) / 2, (c[1] + d[1]) / 2, ROOF + (west ? 1.4 : 0.8)]
    face(white, [...b, ROOF], [...c, ROOF], m1, m0); face(white, [...d, ROOF], [...a, ROOF], m0, m1)
    face(white, [...a, ROOF], [...b, ROOF], m0, m0); face(white, [...c, ROOF], [...d, ROOF], m1, m1)
  }

  // --- the fabric sails along the terrace's two sides, on posts -------------
  for (const [a, b, d, z0, z1, n] of [[[-5.2, 51.2], [9.6, 66.8], 2.5, 8.45, 7.6, 5], [[38.6, 33.6], [38.6, 54.2], -4.2, 8.5, 7.6, 5]] as [XY, XY, number, number, number, number][]) {
    const l = Math.hypot(b[0] - a[0], b[1] - a[1]), o: XY = [(b[1] - a[1]) / l * d, -(b[0] - a[0]) / l * d], s = Math.sign(d)
    const q = (f: number, k: number, z: number): V3 => [mix(a[0], b[0], f) + o[0] * k, mix(a[1], b[1], f) + o[1] * k, z]
    const T = [q(0, 0, z0), q(1, 0, z0), q(1, 1, z1), q(0, 1, z1)]
    const U = T.map((v): V3 => [v[0], v[1], v[2] - 0.1])
    if (s > 0) { face(P.sail, T[3], T[2], T[1], T[0]); face(P.sail, U[0], U[1], U[2], U[3]) } else { face(P.sail, T[0], T[1], T[2], T[3]); face(P.sail, U[3], U[2], U[1], U[0]) }
    for (let i = 0; i < 4; i++) { const j = (i + 1) % 4; if (s > 0) face(P.sail, U[j], U[i], T[i], T[j]); else face(P.sail, U[i], U[j], T[j], T[i]) }
    for (let k = 0; k <= n; k += fine ? 1 : n) bar(P.navy, q(k / n, 1, DECK), q(k / n, 1, z1 + (fine ? 0.7 : 0)), fine ? 0.22 : 0.3, fine)
  }
  // two more over the front corners, where stairs come up
  for (const f of [[[14.9, 66.2], [17.9, 65.1], [19.4, 68.5], [15.3, 69.6]], [[32.4, 58.9], [35.4, 57.6], [38.4, 60.7], [34, 63.2]]] as XY[][]) {
    sheet(P.sail, f, 7.85); sheet(P.sail, f, 7.7, false); f.forEach((a, i) => wall(P.sail, a, f[(i + 1) % 4], 7.7, 7.85))
    for (const v of fine ? f : [f[0], f[2]]) bar(P.navy, [...v, DECK], [...v, 8.3], fine ? 0.22 : 0.3, fine)
  }
  if (fine) {
    // the handrail along the terrace's front
    for (let i = 0; i < front.length - 1; i++) {
      const a = front[i], b = front[i + 1]
      for (const z of [DECK + 0.85, DECK + 1.2]) bar(P.metal, [...a, z], [...b, z], 0.08)
      for (const f of [0, 0.5]) bar(P.metal, [mix(a[0], b[0], f), mix(a[1], b[1], f), DECK + 0.5], [mix(a[0], b[0], f), mix(a[1], b[1], f), DECK + 1.2], 0.08)
    }
  }

  // --- the marquee ----------------------------------------------------------
  marquee(P, fine)
  return P
}

/** The name sign on its three pylons, at the foot of the way up. */
function marquee(P: Record<Name, Part>, fine: boolean) {
  const M: XY = [39.3, 71.6], F = 15 // the sign faces bearing 15, down the walk from the park's hub
  const u: XY = [-Math.cos(F * DEG), Math.sin(F * DEG)], n: XY = [Math.sin(F * DEG), Math.cos(F * DEG)] // reader's right, outward
  const q = (s: number, z: number, o: number): V3 => [M[0] + u[0] * s + n[0] * o, M[1] + u[1] * s + n[1] * o, z]
  const ring = (s: number, o: number, z: number, w: number, d: number) => [q(s + w / 2, z, o - d / 2), q(s + w / 2, z, o + d / 2), q(s - w / 2, z, o + d / 2), q(s - w / 2, z, o - d / 2)].reverse()
  // foot, knee, slanted head: place along the sign and behind it, tip
  for (const [s, o, fs, fo, tip] of [[-0.29, 0.12, -1.35, 0.5, 13.6], [0.29, 0.12, 1.35, 0.5, 15.1], [0, -0.4, 0, -1.35, 12.4]]) {
    const R = [ring(fs, fo, 1.2, 0.5, 0.45), ring(s, o, 4.8, 0.36, 0.42), ring(s, o, tip - 0.7, 0.3, 0.36)], T = ring(s, o, tip - 0.7, 0.3, 0.36).map((v, i): V3 => [v[0], v[1], v[2] + ((s < 0 ? i > 1 : i < 2) ? 0.7 : 0)])
    for (const [A, B] of [[R[0], R[1]], [R[1], R[2]], [R[2], T]]) for (let i = 0; i < 4; i++) { const j = (i + 1) % 4; face(P.white, A[i], A[j], B[j], B[i]) }
    face(P.white, T[0], T[1], T[2], T[3])
  }
  const drum = (r: number, z0: number, z1: number, p: Part, k: number) => { const f = Array.from({ length: k }, (_, i): XY => { const v = polar(M, -360 * i / k, r, 0); return [v[0], v[1]] }); block(p, f, z0, z1) }
  drum(1.75, 0, 1.2, P.shade, fine ? 20 : 10)
  // the sign's case: a wide hexagon, deeper at its waist, the panel sunk in it
  const Z = 6.18, D = 0.62
  const out: XY[] = [[-1.42, Z - 0.42], [0, Z - 0.72], [1.42, Z - 0.42], [1.68, Z + 0.45], [0, Z + 0.72], [-1.68, Z + 0.45]]
  const inn: XY[] = [[-1.2, Z - 0.33], [0, Z - 0.5], [1.2, Z - 0.33], [1.34, Z + 0.32], [0, Z + 0.5], [-1.34, Z + 0.32]]
  for (const g of [1, -1]) {
    const at = ([s, z]: XY, o: number) => q(s * g, z, o * g)
    for (let i = 0; i < 6; i++) { const j = (i + 1) % 6; face(P.white, at(out[i], D), at(out[j], D), at(inn[j], D - 0.12), at(inn[i], D - 0.12)) }
    const w = inn.map((v) => at(v, D - 0.12)); face(P.shade, w[0], w[1], w[4], w[5]); face(P.shade, w[1], w[2], w[3], w[4])
    // the real letters are drawn in dotted outline
    const k = 0.00132
    strokes(P.letters, SIGN, { width: 46, depth: fine ? 0.05 : 0.02, flat: !fine, place: (a, b, h) => q(a * k * g, Z + b * k, (D - 0.12 + h) * g) })
    // the red tubes along the case's top and foot
    for (const [a, b] of [[4, 3], [5, 4], [0, 1], [1, 2]]) {
      const lift = a >= 3 ? 0.05 : -0.05, A = out[a], B = out[b]
      if (fine) bar(P.red, at([A[0] * 0.92, A[1] + lift + (B[1] - A[1]) * (A[0] ? 0.08 : 0)], D - 0.02), at([B[0] * 0.92, B[1] + lift + (A[1] - B[1]) * (B[0] ? 0.08 : 0)], D - 0.02), 0.1)
    }
  }
  for (let i = 0; i < 6; i++) { const [a, b] = [out[i], out[(i + 1) % 6]]; face(P.white, q(a[0], a[1], -D), q(b[0], b[1], -D), q(b[0], b[1], D), q(a[0], a[1], D)) }
}

// ---------------------------------------------------------------------------
// Night. Floodlights on the concourse's roof wash the front of the cone, from
// about bearing 300 round to 100; more behind each ring light the crown, and
// the mast's foot is the brightest spot. The back is dark.

const clamp = (t: number) => Math.max(0, Math.min(1, t))
function lit(p: V3, n: V3) {
  const x = p[0] - C[0], y = p[1] - C[1], r = Math.hypot(x, y), z = p[2]
  if (r > 31.5 || z < 7.5) return 0
  if (z > 23.7 && Math.hypot(x - 2.5, y + 4.9) < 2) return clamp(1 - (z - 28.5) / 9)
  const b = Math.atan2(x, y) / DEG - 20, away = Math.abs(((b + 540) % 360) - 180), front = clamp((105 - away) / 45)
  const up = z < COLLAR - 1.7 ? mix(0.95, 0.4, clamp((z - 8) / 11)) : n[2] > 0.95 ? 0.15 : z < COLLAR + 0.05 ? 0.75 : 0.9 - clamp((z - 24.2) / 8) * 0.6
  return front * up
}

export const COLOURS: Record<Name, MaterialSpec> = {
  white: { ...finish('space-white', 0xf5f4ee), floodlight: lit },
  shell: { ...finish('space-shell', 0xe6e5df), floodlight: lit },
  shade: finish('space-shade', 0x4a5260),
  window: finish('window', 0x64798a, 0.5),
  deck: finish('space-deck', 0x8b9db1),
  letters: finish('neon-space-orange', 0xe8763a),
  red: finish('neon-space-red', 0xd8362f),
  sail: finish('space-sail', 0x6d7d8c),
  metal: finish('space-rail', 0xb9bfc4),
  navy: finish('space-navy', 0x4a4f57),
  hedge: finish('foliage-hedge', 0x6f8f5a),
}

if (import.meta.main) {
  for (const fine of [false, true]) {
    const P = build(fine), seen = new Set<Part>()
    const parts = (Object.keys(COLOURS) as Name[]).filter((k) => P[k].triangles && !seen.has(P[k]) && seen.add(P[k])).map((k) => ({ part: P[k], material: COLOURS[k] }))
    const triangles = parts.reduce((s, { part }) => s + part.triangles, 0), cap = fine ? 40000 : 5000
    if (triangles > cap) throw new Error(`Triangle budget exceeded: ${triangles}`)
    const glb = writeGlb('Space Mountain (Disneyland)', parts, {
      license: 'CC0-1.0', frame: 'Y up, -Z north, +X east, metres; origin at ground anchor', bearing: 0, elevation: 0, height: 35.4,
    })
    if (glb.length > (fine ? 1_500_000 : 250_000)) throw new Error(`File budget exceeded: ${glb.length}`)
    const out = new URL(`../models/dlr-space-mountain${fine ? '.detail' : ''}.glb`, import.meta.url).pathname
    await Bun.write(out, glb)
    console.log(`${out}: ${triangles} triangles, ${glb.length} bytes; ${parts.map((p) => `${p.material.name} ${p.part.triangles}`).join(', ')}`)
  }
}
