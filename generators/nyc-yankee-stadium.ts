/**
 * Yankee Stadium (2009), the Bronx: the pale limestone ring with its arched
 * bays and gate towers, the navy stands in three tiers, the white canopy with
 * its slotted frieze and two rows of floodlights, the zigzag braces behind it,
 * and the curved row of outfield boards. Original procedural geometry, CC0-1.0.
 * bun generators/nyc-yankee-stadium.ts writes the low model and the .detail.glb.
 *
 * Also exports the small helpers that nyc-barclays-center, nyc-louis-armstrong-
 * stadium, nyc-arthur-ashe-stadium and chrysler-building build with; the model
 * itself is only written when this file is run.
 *
 * Stadium rule (STYLE.md "Ground"): the stands, roofs, facades, boards and gate
 * towers only. The field, warning track, Monument Park's lawn and the plazas
 * are the map's, and so is the NY inlaid in the plaza at Gate 4.
 *
 * Signs. STYLE.md letters famous signs only; the stadium's own name signs are
 * lettered here as an exception the user asked for (2026-12-26):
 * - YANKEE STADIUM on the canopy above Gate 4: navy faces, pale returns, 38 m
 *   long with 3.7 m capitals. No open night photo shows it lit, so it is not;
 * - YANKEE STADIUM on the left-centre outfield board: 31 m long, blue at night;
 * - YANKEE STADIUM in gilded letters, 14 m long, on the towers of Gates 4 and 6
 *   (detail), and Gate 4's two eagle medallions, simplified. No open photo
 *   shows the top of Gate 2, so its tower is left plain;
 * - GATE 4, GATE 6 and GATE 2 in navy block letters with a pale rim on the
 *   entrance canopies (detail);
 * - the interlocking NY on the dugout roofs (detail).
 * All three name signs share one serif face, redrawn from outlines traced off
 * the CBP aerial and straightened. Left out: DELTA and all other advertising,
 * the clock's sponsor, the script on the dugout roofs, the 0.7 m NY and
 * TICKETS on the awnings, what the screens show, and the flags (the clubs
 * change order); the screens are blank and share the outfield sign's blue.
 *
 * Frame: BEARING 0, x east, y north, z up, metres. Origin = area centroid of
 * the OSM outline way/24801630 (-73.926453, 40.829601). z = 0 is the field,
 * 4.65 m NAVD88 (lidar). The streets round it are higher: River Avenue (east)
 * 2 m, 164th Street (north) 3 m, 161st Street and Ruppert Place (south and
 * west) 5 m. The model is not a pit: elevation 0.
 *
 * Measured
 * - OSM way/24801630 (leisure=stadium, start_date 2009, Q753529): the
 *   limestone wall and the three gate towers.
 * - USGS 3DEP lidar NY_NewYorkCity (flown 2014), 0.5 and 1 m, sampled on rays
 *   from (5, 0). The lower bowl reaches 4.5; a riser to 9, the second tier to
 *   11; the upper deck from 20-22 to 29-31; the canopy roof at 40, 11 m deep,
 *   from 62 to 327 degrees, with the light racks to 43; the band behind it at
 *   30; the roof ring at 24-27; the wall's top at 27; the gate towers at 32
 *   and 30; bleachers to 10; the block under the screen at 14. The canopy
 *   sign: 186 to 205.6 degrees at radius 113.4, tops 44.5. The boards: a curve
 *   at radius 95 to 101 from 338 to 53.4 degrees, top 27.7; the video board 3
 *   to 21 degrees, top 33.9; the letters on it 24.5 to 42 degrees, top 32.0;
 *   the clock's box 33.6. Four plant rooms on the roof ring, top 36.3-36.6.
 * - USGS NAIP orthophoto: the edge of the seats round the field, the dugouts,
 *   the canopy's bays of about 12.3 m.
 *
 * Corrected in 2026 against these: the frieze was drawn 3 m too high, where
 * the light racks are, in bays of 7.5 m; the boards were eight separate
 * billboards; the bleachers were navy (they are bare pale benches); the lower
 * bowl began up to 10 m behind the real edge of the field.
 *
 * Photos (Wikimedia Commons) and what they give
 * - "CBP Office of Air and Marine New York (5973996212).jpg" (CBP
 *   Photography, public domain): the letters, both name signs, boards, braces.
 * - "New Yankee Stadium.JPG" (BuickCenturyDriver, public domain): Gate 4's
 *   proportions, single-arch bays, louvred band.
 * - "Entrance to Gate 4 of Yankee Stadium.jpg" (Sapphire Williams, CC0),
 *   "Yankee Stadium (27381308061).jpg" (Kanesue, CC BY 2.0): Gate 4.
 * - "Yankee Stadium (27381314061).jpg" (Kanesue, CC BY 2.0), "Yankee Stadium
 *   September 2026 01.jpg", "Yankee Stadium March 2026.jpg" (Kidfly182, CC BY
 *   4.0): Gate 6. "Yankee Stadium March 2026 013.jpg" (Kidfly182, CC BY 4.0):
 *   Gate 2.
 * - "161st St River Av td 49 - Yankee Stadium.jpg", "Macombs Dam Pk td
 *   (2019-01-24) 181 - Yankee Stadium.jpg" (Tdorante10, CC BY-SA 4.0),
 *   "YankeeStadium-BabeRuthPlaza.jpg" (PreacherPoet, CC BY 4.0, September
 *   2026), "Yankee Stadium, New York - panoramio.jpg" (dr-scott, CC BY-SA
 *   3.0): the 161st Street bays, awnings and screens.
 * - "Yankee-stadium-frieze.jpg" (Y2kcrazyjoker4, CC BY 3.0): the frieze's
 *   slots (4, 6, 4), two rows of ten lamps to a bay, the flagpoles.
 * - "Yankee Stadium Twilight Blue.jpg" (Eric Kilby, CC BY-SA 2.0), "A Great
 *   Night at Yankee Stadium.jpg" (Jason Moy, CC BY-SA 4.0), "Judge home
 *   run.jpg" (Adc95, CC BY-SA 4.0): the boards and lights after dark.
 * - "Yankee Stadium Facade (43415585294).jpg" (Ajay Suresh, CC BY 2.0), "2014
 *   Yankee Stadium from Harlem River Drive walkway.jpg" (Beyond My Ken, CC
 *   BY-SA 4.0): from the west.
 * - "NewYorkYankees caplogo.svg" (public domain): the NY.
 * - Published (Wikipedia): opened 2009, Populous; Indiana limestone, granite
 *   and cast stone; the frieze copies the 1923 stadium's in steel.
 *
 * Estimated: levels on the facade, scaled from the photos to the lidar's
 * cornice; the bays along 164th Street, drawn like those on 161st; the rake of
 * the seats hidden under the overhangs; the frieze (to about 0.3 m); the
 * River Avenue wall's openings (a guess). The seat steps are deeper than the
 * real rows.
 *
 * Granite shares the roofs' grey, to leave room for the signs' blue; the lamps
 * are the low model's seventh material, which a light may be. Night:
 * the lamps, the outfield sign and the screens glow. Only the gilded letters
 * are bare metal; the frieze and braces are painted steel.
 */
import { Part, cross, sub, writeGlb, type V3, type MaterialSpec } from './mesh'
import { PALETTE, finish, type Swatch } from './palette'

export type XY = [number, number]

// ---------------------------------------------------------------------------
// Shared helpers

export const add2 = (a: XY, b: XY, s = 1): XY => [a[0] + b[0] * s, a[1] + b[1] * s]
export const sub2 = (a: XY, b: XY): XY => [a[0] - b[0], a[1] - b[1]]
export const nrm2 = (a: XY): XY => { const l = Math.hypot(a[0], a[1]) || 1; return [a[0] / l, a[1] / l] }
export const len2 = (a: XY) => Math.hypot(a[0], a[1])
export const v3 = (p: XY, z: number): V3 => [p[0], p[1], z]

/** Signed area (positive = counter-clockwise). */
export function area(r: XY[]) {
  let s = 0
  for (let i = 0; i < r.length; i++) { const a = r[i], b = r[(i + 1) % r.length]; s += a[0] * b[1] - b[0] * a[1] }
  return s / 2
}
export const ccw = (r: XY[]) => (area(r) >= 0 ? r : [...r].reverse())

/** Ear clipping for a simple polygon (counter-clockwise). Returns index triples. */
export function earcut(r: XY[]): [number, number, number][] {
  const idx = r.map((_, i) => i), out: [number, number, number][] = []
  const cr = (a: XY, b: XY, c: XY) => (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0])
  const inTri = (p: XY, a: XY, b: XY, c: XY) => cr(a, b, p) > 1e-9 && cr(b, c, p) > 1e-9 && cr(c, a, p) > 1e-9
  let guard = 0
  while (idx.length > 3 && guard++ < 10000) {
    let cut = false
    for (let k = 0; k < idx.length; k++) {
      const i0 = idx[(k + idx.length - 1) % idx.length], i1 = idx[k], i2 = idx[(k + 1) % idx.length]
      const a = r[i0], b = r[i1], c = r[i2]
      if (cr(a, b, c) <= 1e-9) continue
      if (idx.some((j) => j !== i0 && j !== i1 && j !== i2 && inTri(r[j], a, b, c))) continue
      out.push([i0, i1, i2]); idx.splice(k, 1); cut = true; break
    }
    if (!cut) { // degenerate leftovers: drop a collinear vertex
      idx.splice(0, 1)
    }
  }
  if (idx.length === 3) out.push([idx[0], idx[1], idx[2]])
  return out
}

/** A flat polygon (any simple ring) at height z, facing up or down. */
export function capPoly(p: Part, ring: XY[], z: number, up = true) {
  const r = ccw(ring)
  for (const [a, b, c] of earcut(r)) {
    if (up) p.tri(v3(r[a], z), v3(r[b], z), v3(r[c], z))
    else p.tri(v3(r[a], z), v3(r[c], z), v3(r[b], z))
  }
}

/** Vertical walls round a ring, facing out. */
export function walls(p: Part, ring: XY[], z0: number, z1: number) {
  const r = ccw(ring)
  for (let i = 0; i < r.length; i++) {
    const a = r[i], b = r[(i + 1) % r.length]
    p.quad(v3(a, z0), v3(b, z0), v3(b, z1), v3(a, z1))
  }
}

/** A prism over a ring: walls on `wall`, lid on `top`. */
export function prism(wall: Part, top: Part | null, ring: XY[], z0: number, z1: number) {
  walls(wall, ring, z0, z1)
  if (top) capPoly(top, ring, z1)
}

/** A rectangle ring centred at c, half sizes hw (along u) and hd (across), u a unit vector. */
export function rect(c: XY, u: XY, hw: number, hd: number): XY[] {
  const n: XY = [-u[1], u[0]]
  return [add2(add2(c, u, -hw), n, -hd), add2(add2(c, u, hw), n, -hd), add2(add2(c, u, hw), n, hd), add2(add2(c, u, -hw), n, hd)]
}

/** A flat panel on a wall: plan points a→b, outward normal n, offset `off` proud of the wall. */
export function panel(p: Part, a: XY, b: XY, n: XY, z0: number, z1: number, off = 0.05) {
  const A = add2(a, n, off), B = add2(b, n, off)
  // wind so the face looks along n
  const t = sub2(B, A), facing = t[0] * n[1] - t[1] * n[0] // <0: n is to the right of a→b
  if (facing < 0) p.quad(v3(A, z0), v3(B, z0), v3(B, z1), v3(A, z1))
  else p.quad(v3(B, z0), v3(A, z0), v3(A, z1), v3(B, z1))
}

/** An arched panel (a real semicircle on top) on a wall: plan a→b, normal n, sill z0, springing zs. */
export function arch(p: Part, a: XY, b: XY, n: XY, z0: number, zs: number, off = 0.05, seg = 8) {
  const A = add2(a, n, off), B = add2(b, n, off)
  const t = sub2(B, A), facing = t[0] * n[1] - t[1] * n[0]
  const [L, R] = facing < 0 ? [A, B] : [B, A] // L→R runs left to right seen from outside
  const c: XY = [(L[0] + R[0]) / 2, (L[1] + R[1]) / 2], rad = len2(sub2(R, L)) / 2, u = nrm2(sub2(R, L))
  p.quad(v3(L, z0), v3(R, z0), v3(R, zs), v3(L, zs))
  for (let i = 0; i < seg; i++) {
    const a0 = (Math.PI * i) / seg, a1 = (Math.PI * (i + 1)) / seg
    const P = (an: number): V3 => [c[0] + u[0] * Math.cos(an) * rad, c[1] + u[1] * Math.cos(an) * rad, zs + Math.sin(an) * rad]
    p.tri([c[0], c[1], zs], P(a0), P(a1))
  }
}

/** A square-section beam between two points (four sides, no ends). */
export function beam(p: Part, a: V3, b: V3, w: number, h = w) {
  const d: V3 = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], L = Math.hypot(...d)
  const t: V3 = [d[0] / L, d[1] / L, d[2] / L]
  let s: V3 = Math.abs(t[2]) > 0.9 ? [1, 0, 0] : [0, 0, 1]
  // e1 ⟂ t, e2 = t × e1
  const dot = s[0] * t[0] + s[1] * t[1] + s[2] * t[2]
  s = [s[0] - t[0] * dot, s[1] - t[1] * dot, s[2] - t[2] * dot]
  const sl = Math.hypot(...s), e1: V3 = [s[0] / sl, s[1] / sl, s[2] / sl]
  const e2: V3 = [t[1] * e1[2] - t[2] * e1[1], t[2] * e1[0] - t[0] * e1[2], t[0] * e1[1] - t[1] * e1[0]]
  const corner = (q: V3, i: number): V3 => {
    const [cx, cy] = [[1, 1], [-1, 1], [-1, -1], [1, -1]][i]
    return [q[0] + e1[0] * cx * w / 2 + e2[0] * cy * h / 2, q[1] + e1[1] * cx * w / 2 + e2[1] * cy * h / 2, q[2] + e1[2] * cx * w / 2 + e2[2] * cy * h / 2]
  }
  for (let i = 0; i < 4; i++) {
    const j = (i + 1) % 4
    p.quad(corner(a, i), corner(a, j), corner(b, j), corner(b, i))
  }
}

/** Distance along the ray p + t·d to the nearest crossing of closed ring F. */
export function rayHit(p: XY, d: XY, F: XY[], tmin = 0): number | null {
  let best: number | null = null
  for (let i = 0; i < F.length; i++) {
    const a = F[i], b = F[(i + 1) % F.length], e = sub2(b, a)
    const den = d[0] * e[1] - d[1] * e[0]
    if (Math.abs(den) < 1e-12) continue
    const w = sub2(a, p), t = (w[0] * e[1] - w[1] * e[0]) / den, s = (w[0] * d[1] - w[1] * d[0]) / den
    if (s >= -1e-9 && s <= 1 + 1e-9 && t > tmin && (best === null || t < best)) best = t
  }
  return best
}

/**
 * A ring of cross-sections swept round a centre: `stations[k]` is a profile of
 * (x, y, z) points in the same order at each station; strip i (between
 * points i and i+1) takes `mat(i, k)`. Each quad faces the side to the right
 * of the profile's direction when stations run counter-clockwise.
 */
export function sweep(stations: V3[][], mat: (strip: number, k: number) => Part | null, closed = false) {
  const n = stations.length, m = stations[0].length
  for (let k = 0; k < (closed ? n : n - 1); k++) {
    const A = stations[k], B = stations[(k + 1) % n]
    for (let i = 0; i < m - 1; i++) {
      const p = mat(i, k)
      if (!p) continue
      p.quad(A[i], A[i + 1], B[i + 1], B[i])
    }
  }
}

/**
 * Close the end of a sweep: the cross-section polygon (the profile closed back
 * along its foot), facing `out` (a horizontal unit vector).
 */
export function endCap(p: Part, profile0: V3[], out: XY) {
  const last = profile0[profile0.length - 1]
  const profile = last[2] > 1e-6 ? [...profile0, [last[0], last[1], 0] as V3] : profile0
  // 2D coordinates in the section plane: s along the horizontal (across), z up
  const h: XY = [-out[1], out[0]]
  const o = profile[0]
  const flat: XY[] = profile.map((q) => [(q[0] - o[0]) * h[0] + (q[1] - o[1]) * h[1], q[2]])
  const sgn = area(flat) >= 0 ? 1 : -1
  const ring = sgn > 0 ? flat : [...flat].reverse()
  const P = sgn > 0 ? profile : [...profile].reverse()
  for (const [a, b, c] of earcut(ring)) {
    // ring is CCW in (h, z); the face normal of a CCW triangle there is h × z = -out... check and flip
    const n = [(P[b][1] - P[a][1]) * (P[c][2] - P[a][2]) - (P[b][2] - P[a][2]) * (P[c][1] - P[a][1]), (P[b][2] - P[a][2]) * (P[c][0] - P[a][0]) - (P[b][0] - P[a][0]) * (P[c][2] - P[a][2])]
    if (n[0] * out[0] + n[1] * out[1] >= 0) p.tri(P[a], P[b], P[c])
    else p.tri(P[a], P[c], P[b])
  }
}

/**
 * Place an opening w wide centred at distance s along a run of wall edges
 * (counter-clockwise ring, so the outward normal is to the right). Spanning a
 * corner, it sits on the chord, stood off by the corner's bulge; one that
 * would bulge more than 0.12 m or spans two corners is left out.
 */
export function placeOnRun(run: [XY, XY, number][], s: number, w: number, draw: (a: XY, b: XY, n: XY, off: number) => void) {
  // the points at s - w/2 and s + w/2 along the run, and the corner (if any) between
  const pts: XY[] = [run[0][0], ...run.map((e) => e[1])]
  const cum = [0]
  for (let i = 0; i < run.length; i++) cum.push(cum[i] + len2(sub2(pts[i + 1], pts[i])))
  const pos = (t: number): [XY, number] => {
    for (let i = 0; i < run.length; i++) if (t <= cum[i + 1] || i === run.length - 1) {
      const u = nrm2(sub2(pts[i + 1], pts[i]))
      return [add2(pts[i], u, t - cum[i]), i]
    }
    return [pts[0], 0]
  }
  const [pa, ia] = pos(s - w / 2), [pb, ib] = pos(s + w / 2)
  if (ib - ia > 1) return
  const u = nrm2(sub2(pb, pa)), n: XY = [u[1], -u[0]]
  // a corner between the ends bulges past the chord: stand the panel off by that much
  const sag = ib > ia ? (pts[ib][0] - pa[0]) * n[0] + (pts[ib][1] - pa[1]) * n[1] : 0
  if (sag > 0.12 || sag < -0.12) return
  draw(pa, pb, n, 0.05 + Math.max(0, sag))
}

/** Write the GLB, check the budget, print the size. */
export async function save(id: string, name: string, parts: { part: Part; material: MaterialSpec }[], extras: Record<string, unknown>, maxTris = 6500) {
  const used = parts.filter((p) => p.part.triangles > 0)
  const tris = used.reduce((s, p) => s + p.part.triangles, 0)
  if (used.length > 6) throw new Error(`${id}: ${used.length} materials`)
  const glb = writeGlb(name, used, { license: 'CC0-1.0', frame: 'Y up, -Z north, +X east, metres; origin at the ground anchor', ...extras })
  if (tris > maxTris) throw new Error(`${id}: ${tris} triangles`)
  if (glb.length > 250000) throw new Error(`${id}: ${glb.length} bytes`)
  const out = new URL(`../models/${id}.glb`, import.meta.url).pathname
  await Bun.write(out, glb)
  console.log(`${out}: ${tris} triangles, ${glb.length} bytes (${(glb.length / 1024).toFixed(1)} KiB)`)
  for (const p of used) console.log(`  ${p.material.name}: ${p.part.triangles}`)
}

// ---------------------------------------------------------------------------
// Lettering: outlines, 100 units to the capital's height, u to the reader's right.

type Loops = XY[][]
const pts = (s: string): XY[] => s.trim().split(/\s+/).map((p) => p.split(',').map(Number) as XY)

// The serif capitals of the stadium's name, redrawn from outlines traced off
// the rooftop letters in CBP's aerial. The same face is on the towers and boards.
const SERIF: Record<string, Loops> = {
  Y: [pts('0,100 0,97 9,93 34,47 34,8 28,3 28,0 55,0 55,3 47,8 47,48 66,93 73,97 73,100 54,100 54,97 60,93 43,55 25,93 30,97 30,100')],
  A: [pts('0,0 21,0 21,3 14,8 20,35 46,35 54,8 49,3 49,0 78,0 78,3 69,8 37,100 31,100 9,8 0,3'), pts('22,40 45,40 32,85')],
  N: [pts('0,0 27,0 27,3 17,8 17,82 56,0 69,0 69,92 78,97 78,100 52,100 52,97 62,92 62,27 25,100 0,100 0,97 11,92 11,8 0,3')],
  K: [pts('0,0 34,0 34,3 25,8 25,45 46,4 46,0 69,0 69,3 61,7 34,53 56,92 66,97 66,100 38,100 38,97 46,92 25,56 25,92 34,97 34,100 0,100 0,97 12,92 12,8 0,3')],
  E: [pts('0,0 56,0 59,15 55,15 48,5 23,5 23,49 41,49 45,44 48,44 48,59 45,59 41,54 23,54 23,95 46,95 51,87 55,87 55,100 0,100 0,97 10,92 10,8 0,3')],
  S: [pts('0,20 0,3 10,-1 26,-2 40,3 50,13 53,27 49,41 39,52 20,67 13,77 13,87 19,95 28,96 38,92 45,84 48,84 47,98 34,101 18,101 6,94 1,81 3,68 12,55 32,39 39,29 38,14 31,5 21,3 11,8 4,20')],
  T: [pts('16,0 47,0 47,3 38,8 38,95 52,95 59,86 63,86 62,100 1,100 0,86 4,86 11,95 25,95 25,8 16,3')],
  D: [pts('0,0 30,0 44,2 58,12 68,29 71,51 67,75 55,92 38,100 0,100 0,97 10,92 10,8 0,3'), pts('23,5 23,95 36,94 48,86 56,70 57,50 54,28 46,11 36,5')],
  I: [pts('0,0 31,0 31,3 22,8 22,92 31,97 31,100 0,100 0,97 9,92 9,8 0,3')],
  U: [pts('8,92 8,25 11,10 20,1 36,-2 52,1 62,11 66,28 66,92 74,97 74,100 52,100 52,97 60,92 60,32 57,16 49,6 38,4 27,9 21,22 21,92 31,97 31,100 0,100 0,97')],
  M: [pts('0,0 24,0 24,3 15,8 15,85 43,3 48,3 74,82 74,8 66,3 66,0 96,0 96,3 87,8 87,92 95,97 95,100 72,100 49,30 25,100 1,100 1,97 9,92 9,8 0,3')],
}
// The left edge of each letter of YANKEE STADIUM, with the real spacing.
const NAME: [string, number][] = [['Y', 0], ['A', 74], ['N', 162], ['K', 248], ['E', 331], ['E', 403], ['S', 547], ['T', 611], ['A', 674], ['D', 768], ['I', 856], ['U', 907], ['M', 995]]
const NAME_W = 1091

// The gates' block letters: the outer edge of the pale rim, from the photos of Gates 2, 4 and 6.
const BLOCK: Record<string, Loops> = {
  G: [pts('66,68 66,78 62,90 52,98 36,100 18,98 6,88 0,72 0,28 5,12 15,3 30,0 66,0 67,52 35,52 35,35 47,35 47,17 32,17 23,21 20,30 20,70 23,79 32,83 42,82 46,76 46,68')],
  A: [pts('0,0 20,0 25,20 57,20 62,0 82,0 55,100 29,100'), pts('29,37 53,37 42,82 40,82')],
  T: [pts('24,0 43,0 43,82 67,82 67,100 0,100 0,82 24,82')],
  E: [pts('0,0 58,0 58,18 20,18 20,43 53,43 53,60 20,60 20,82 56,82 56,100 0,100')],
  2: [pts('0,0 64,0 64,29 45,29 45,17 20,17 20,39 24,43 50,43 64,57 64,87 50,100 14,100 0,86 0,68 20,68 20,80 24,84 40,84 45,80 45,64 40,59 14,59 0,45')],
  4: [pts('36,0 70,0 70,16 61,16 61,31 70,31 70,47 61,47 61,100 36,100 0,47 0,31 42,31 42,16 36,16'), pts('20,47 42,47 42,80')],
  6: [pts('14,0 50,0 64,14 64,48 50,62 20,62 20,80 24,84 40,84 44,80 44,72 64,72 64,86 50,100 14,100 0,86 0,14'), pts('20,20 24,17 40,17 44,21 44,42 40,46 20,46')],
}
const GATE: [string, number][] = [['G', 0], ['A', 78], ['T', 163], ['E', 243]]
const DIGIT = 342, GATE_W = 409

// The interlocking NY, from the published mark (public domain).
const NY: Loops = [pts('33,-49 4,-23 5,-41 8,-50 -8,-50 -6,-46 -4,-39 -5,-14 -23,3 -22,-8 -23,-18 -25,-30 -29,-42 -32,-47 -42,-35 -35,-20 -33,-7 -33,3 -35,11 -44,23 -34,32 -22,16 -8,1 -10,7 -16,20 -28,38 -16,50 -8,27 0,8 10,31 16,50 27,37 23,32 15,19 8,4 4,-9 23,-27 22,-18 22,-2 27,17 35,32 44,24 37,12 32,-3 32,-12 33,-26 36,-35')]

/** Drop outline points that lie within `tol` units of the line through their neighbours. */
function simpler(loop: XY[], tol: number): XY[] {
  const r = [...loop]
  for (;;) {
    let k = -1, best = tol
    r.forEach((p, i) => {
      const a = r[(i + r.length - 1) % r.length], d = sub2(r[(i + 1) % r.length], a), l = len2(d)
      const e = l < 1e-9 ? len2(sub2(p, a)) : Math.abs((p[0] - a[0]) * d[1] - (p[1] - a[1]) * d[0]) / l
      if (e < best) { best = e; k = i }
    })
    if (k < 0 || r.length <= 3) return r
    r.splice(k, 1)
  }
}

/** Move an outline inwards by d along its mitres (a counter gets larger). */
function inset(loop: XY[], d: number, hole: boolean): XY[] {
  const r = hole ? [...ccw(loop)].reverse() : ccw(loop)
  return r.map((p, i) => {
    const u = nrm2(sub2(p, r[(i + r.length - 1) % r.length])), v = nrm2(sub2(r[(i + 1) % r.length], p))
    const n: XY = [-u[1] - v[1], u[0] + v[0]], k = d / Math.max(0.35, (n[0] * -v[1] + n[1] * v[0]))
    return [p[0] + n[0] * k, p[1] + n[1] * k]
  })
}

/** Triangles of an outline with at most one counter, which a slit joins to it. */
function cut(loops: Loops): { ring: XY[]; tris: [number, number, number][] } {
  let ring = ccw(loops[0])
  if (loops[1]) {
    const h = [...ccw(loops[1])].reverse(), sets = [ring, h]
    const cr = (a: XY, b: XY, c: XY) => (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0])
    const clear = (a: XY, b: XY) => sets.every((s) => s.every((p, i) => {
      const q = s[(i + 1) % s.length]
      return !(cr(a, b, p) * cr(a, b, q) < -1e-9 && cr(p, q, a) * cr(p, q, b) < -1e-9)
    }))
    let at: XY = [0, 0], d = Infinity
    ring.forEach((p, i) => h.forEach((q, j) => { const l = len2(sub2(p, q)); if (l < d && clear(p, q)) { d = l; at = [i, j] } }))
    ring = [...ring.slice(0, at[0] + 1), ...h.slice(at[1]), ...h.slice(0, at[1] + 1), ...ring.slice(at[0])]
  }
  return { ring, tris: earcut(ring) }
}

type Place = (u: number, v: number, w: number) => V3
/** One glyph: its face at w1, and with `side` its edges back to w0 and with `back` its back. */
function glyph(face: Part, loops: Loops, at: Place, w1: number, side?: Part, w0 = 0, back = false) {
  const { ring, tris } = cut(loops)
  const f = (p: Part, a: V3, b: V3, c: V3, want: V3) => {
    const n = cross(sub(b, a), sub(c, a))
    if (n[0] * want[0] + n[1] * want[1] + n[2] * want[2] >= 0) p.tri(a, b, c); else p.tri(a, c, b)
  }
  const out = sub(at(ring[0][0], ring[0][1], 1), at(ring[0][0], ring[0][1], 0)), inn: V3 = [-out[0], -out[1], -out[2]]
  for (const [a, b, c] of tris) {
    const P = (i: number, w: number) => at(ring[i][0], ring[i][1], w)
    f(face, P(a, w1), P(b, w1), P(c, w1), out)
    if (side && back) f(side, P(a, w0), P(b, w0), P(c, w0), inn)
  }
  if (!side) return
  loops.forEach((l, h) => {
    const r = h ? [...ccw(l)].reverse() : ccw(l)
    r.forEach((p, i) => {
      const q = r[(i + 1) % r.length], m: XY = [q[1] - p[1], p[0] - q[0]] // outward of a counter-clockwise ring
      const want = sub(at(p[0] + m[0], p[1] + m[1], 0), at(p[0], p[1], 0))
      const A = at(p[0], p[1], w0), B = at(q[0], q[1], w0), D = at(q[0], q[1], w1), E = at(p[0], p[1], w1)
      f(side, A, B, D, want); f(side, A, D, E, want)
    })
  })
}

// ---------------------------------------------------------------------------
// Yankee Stadium

function build(detail: boolean) {
  const stone = new Part(), navy = new Part(), roof = new Part(), win = new Part(), blue = new Part(), lights = new Part(), gold = new Part()
  const trim = new Part() // the white steel: frieze, louvres, braces

  const C: XY = [5, 0] // the centre the radii were measured from
  const D2R = Math.PI / 180

  // The limestone wall: OSM way/24801630 without the gate-tower bumps, CCW.
  const WALL: XY[] = ccw([
    [130.0, 27.8], [59.4, -129.9], [42.2, -131.5], [-2.5, -126.6], [-15.2, -122.8], [-27.0, -118.1], [-80.1, -91.8],
    [-97.9, -82.1], [-104.6, -76.9], [-108.8, -73.3], [-113.2, -68.5], [-116.9, -64.0], [-120.3, -58.8], [-124.4, -51.5],
    [-126.6, -46.6], [-130.9, -21.3], [-130.6, -13.9], [-129.3, -6.1], [-127.0, 2.1], [-123.2, 11.1], [-115.7, 23.0],
    [-61.6, 94.9], [-51.4, 108.4], [-44.9, 115.8], [-39.6, 121.3], [-35.7, 124.8], [-16.2, 133.8], [-3.3, 138.7],
    [-1.1, 137.8], [104.7, 92.3], [95.8, 72.6], [120.8, 61.5], [118.7, 57.0], [116.3, 51.6], [123.3, 31.0],
  ])
  // The edge of the seats round the field, from the NAIP orthophoto.
  const FIELD: XY[] = [
    [57, 55], [36, 66.5], [22.5, 72], [13, 72], [5.5, 70], [1, 64.5], [-5.5, 52], [-13, 43], [-27, 35], [-36, 26], [-50.5, 8],
    [-56, -2], [-56, -11.5], [-50.5, -21.5], [-41, -28.6], [-18, -42], [-7, -46], [14.5, -49.5], [36.5, -62], [43, -60.5], [52, -50],
    [67, -24], [72, 0], [76, 26],
  ]
  // Radii from the lidar every 5 degrees (angle anticlockwise from east, about C):
  // r8 = the riser to the second tier, r20 = the upper deck's front,
  // r38 = the canopy's front, rcb = its back, rc = the back of the band behind.
  // Smoothed by hand where seats under the overhangs confused the sampling.
  const T: Record<number, [number, number, number, number, number]> = {
    65: [88, 93, 103, 114, 122], 70: [85, 93, 102, 114, 121], 75: [85, 93, 103, 114, 121], 80: [84, 92, 103, 114, 121],
    85: [84, 92, 102, 113, 120], 90: [83, 91, 101, 112, 119], 95: [81, 89, 99, 110, 118], 100: [78, 87, 96, 108, 117],
    105: [76, 84, 95, 107, 115], 110: [72, 81, 93, 104, 113], 115: [71, 79, 89, 101, 110], 120: [69, 77, 88, 99, 108],
    125: [69, 76, 87, 98, 107], 130: [68, 76, 86, 97, 106], 135: [69, 76, 86, 97, 106], 140: [69, 76, 86, 97, 106],
    145: [68, 76, 87, 97, 106], 150: [69, 76, 87, 98, 106], 155: [69, 77, 88, 99, 108], 160: [71, 79, 90, 101, 111],
    165: [73, 82, 93, 104, 114], 170: [77, 85, 96, 107, 118], 175: [79, 88, 99, 110, 121], 180: [83, 91, 102, 113, 124],
    185: [85, 93, 103, 114, 125], 190: [86, 94, 104.5, 115.5, 126], 195: [87, 95, 105, 116, 126], 200: [87, 94, 105, 116, 125],
    205: [86, 94, 104, 115, 123], 210: [84, 91, 102, 113, 121], 215: [82, 90, 101, 112, 120], 220: [78, 87, 98, 109, 117],
    225: [75, 83, 95, 106, 113], 230: [73, 81, 91, 103, 111], 235: [72, 79, 90, 101, 109], 240: [70, 77, 89, 99, 107],
    245: [69, 77, 88, 98, 107], 250: [70, 78, 88, 99, 107], 255: [70, 78, 89, 99, 107], 260: [71, 78, 88, 99, 107],
    265: [71, 78, 88, 99, 107], 270: [72, 80, 90, 101, 109], 275: [73, 81, 92, 103, 111], 280: [75, 83, 94, 105, 113],
    285: [77, 85, 95, 106, 115], 290: [78, 86, 96, 107, 116], 295: [78, 86, 96, 107, 116], 300: [77, 85, 96, 106, 115],
    305: [76, 83, 94, 105, 114], 310: [73, 82, 93, 103, 112], 315: [72, 79, 90, 102, 111], 320: [70, 78, 89, 99, 107],
    325: [69, 78, 88, 98, 105], 330: [69, 78, 88, 98, 104],
  }
  const radii = (deg: number) => {
    const d = Math.min(330, Math.max(65, deg)), k0 = Math.floor(d / 5) * 5, k1 = Math.min(330, k0 + 5), u = (d - k0) / 5
    return T[k0].map((v, i) => v + (T[k1][i] - v) * u) as [number, number, number, number, number]
  }
  const dir = (deg: number): XY => [Math.cos(deg * D2R), Math.sin(deg * D2R)]
  const at = (deg: number, r: number): XY => add2(C, dir(deg), r)
  const wallR = (deg: number) => rayHit(C, dir(deg), WALL)!

  const up = (c: XY): V3 => [c[0], c[1], 0]
  /** A four-sided face turned towards `want`. */
  const face = (p: Part, a: V3, b: V3, c: V3, d: V3, want: V3) => {
    const n = cross(sub(c, a), sub(d, b))
    if (n[0] * want[0] + n[1] * want[1] + n[2] * want[2] >= 0) p.quad(a, b, c, d); else p.quad(d, c, b, a)
  }
  /** A block from z0 to z1 without its underside; `lid` false leaves the top open too. */
  const block = (p: Part, ring: XY[], z0: number, z1: number, lid: Part | null = p) => prism(p, lid, ccw(ring), z0, z1)

  // Facade top: 27 round the grandstand; 14 along River Avenue and the
  // north-east corner beyond the end of the stands.
  const FACADE_HI = 27, FACADE_LO = 14
  const G0 = 62, G1 = 327 // the canopy's ends (degrees)
  const facadeZ = (deg: number) => {
    const d = ((deg % 360) + 360) % 360
    return d >= G0 && d <= 293 ? FACADE_HI : FACADE_LO
  }

  // The canopy's bays, 12.3 m along its front, which the frieze, the light
  // racks, the flagpoles, the braces and the aisles all follow.
  const BAYS = 36, bayAt: number[] = []
  {
    const cum = [0], step = 0.25
    for (let d = G0; d < G1; d += step) cum.push(cum[cum.length - 1] + len2(sub2(at(d + step, radii(d + step)[2]), at(d, radii(d)[2]))))
    const total = cum[cum.length - 1]
    for (let k = 0, i = 0; k <= BAYS; k++) {
      while (i < cum.length - 2 && cum[i + 1] < (total * k) / BAYS) i++
      bayAt.push(G0 + step * (i + ((total * k) / BAYS - cum[i]) / (cum[i + 1] - cum[i])))
    }
  }

  // ----- Grandstand: one profile swept from left field round to right field.
  const gAngles = [...bayAt, 93, 125, 169, 227, 293].sort((a, b) => a - b)
  type Pt = [number, number] // (radius, z)
  const steps = (a: Pt, b: Pt, n: number): Pt[] => {
    const out: Pt[] = []
    for (let i = 0; i < n; i++) {
      const r0 = a[0] + ((b[0] - a[0]) * i) / n, r1 = a[0] + ((b[0] - a[0]) * (i + 1)) / n, z = a[1] + ((b[1] - a[1]) * (i + 1)) / n
      out.push([r0, z], [r1, z])
    }
    return out
  }
  const seats = (a: Pt, b: Pt, n: number): Pt[] => (detail ? steps(a, b, n) : [b])
  const front = (deg: number) => rayHit(C, dir(deg), FIELD)!
  const gProfile = (deg: number): Pt[] => {
    const [r8, r20, r38, rcb, rc] = radii(deg)
    const ro = wallR(deg) - 0.4, zr = facadeZ(deg) - 1, lb = Math.min(front(deg), r8 - 9), back = Math.min(rc, ro - 2)
    return [
      [lb, 0], [lb, 1.3], // field wall
      ...seats([lb, 1.3], [r8 - 1, 4.5], 8), // lower bowl
      [r8 - 1, 9], // riser
      ...seats([r8 - 1, 9], [r20 - 1, 11.5], 4), // second tier
      [r20 - 1, 20], // under the upper deck
      [r20, 21.8], // fascia
      ...seats([r20, 21.8], [r38 + 1.5, 31], 8), // upper deck
      [r38 + 1.5, 38.4], // open back under the canopy
      [r38, 38.4], [r38, 40], // canopy soffit and front
      [rcb, 40], // canopy roof
      [rcb, 30], // the braced band
      [back, 30], // its roof
      [back, zr], // drop to the roof ring
      [ro, zr], // roof ring to the wall
    ]
  }
  const seat = (n: number) => Array<Part>(detail ? 2 * n : 1).fill(navy)
  const gMats = [navy, ...seat(8), roof, ...seat(4), roof, roof, ...seat(8), roof, roof, trim, trim, roof, roof, roof, roof]
  const gStations = gAngles.map((d) => gProfile(d).map(([r, z]) => v3(at(d, r), z)))
  sweep(gStations, (i) => gMats[i])
  endCap(roof, gStations[0], nrm2([Math.sin(G0 * D2R), -Math.cos(G0 * D2R)]))
  endCap(roof, gStations[gStations.length - 1], nrm2([-Math.sin(G1 * D2R), Math.cos(G1 * D2R)]))

  const tang = (d: number): XY => [-Math.sin(d * D2R), Math.cos(d * D2R)]
  if (detail) for (const d of bayAt.slice(1, -1)) { // aisles, one to a bay
    const [r8, r20, r38] = radii(d), t = tang(d), lb = Math.min(front(d), r8 - 9)
    const rise = (a: Pt, b: Pt, n: number) => {
      // from nose to nose of the steps, clear of them
      const q = (r: number, z: number, s: number) => v3(add2(at(d, r), t, s * 0.6), z + 0.08), z0 = a[1] + (b[1] - a[1]) / n, r1 = b[0] - (b[0] - a[0]) / n
      face(roof, q(a[0], z0, -1), q(r1, b[1], -1), q(r1, b[1], 1), q(a[0], z0, 1), [0, 0, 1])
    }
    rise([lb, 1.3], [r8 - 1, 4.5], 8); rise([r8 - 1, 9], [r20 - 1, 11.5], 4); rise([r20, 21.8], [r38 + 1.5, 31], 8)
  }

  // ----- The canopy's back: a white louvred band, a post at every bay and the
  // braces that spread from the post's foot to the middle of the bays beside it.
  {
    const P = (deg: number, z: number, off = 0.3): V3 => v3(at(deg, radii(deg)[3] + off), z)
    const ribbon = (p: V3, q: V3, w: number, deg: number) => { // flat, in the band's vertical plane
      const t = tang(deg), along = (q[0] - p[0]) * t[0] + (q[1] - p[1]) * t[1], dz = q[2] - p[2], l = Math.hypot(along, dz)
      const ox = ((-dz / l) * w) / 2, oz = ((along / l) * w) / 2
      const o = (v: V3, s: number): V3 => [v[0] + t[0] * ox * s, v[1] + t[1] * ox * s, v[2] + oz * s]
      face(trim, o(p, -1), o(p, 1), o(q, 1), o(q, -1), up(dir(deg)))
    }
    for (let k = 0; k <= BAYS; k++) {
      const d = bayAt[k]
      if (k < BAYS) {
        const e = bayAt[k + 1], m = (d + e) / 2
        // the band follows the sweep's own bends
        const cuts = [d, ...gAngles.filter((a) => a > d && a < e), e]
        for (let i = 0; i + 1 < cuts.length; i++) for (const [z0, z1] of detail ? [[36.5, 36.9], [40, 40.4]] : [[36.5, 40.4]])
          face(trim, P(cuts[i], z0), P(cuts[i + 1], z0), P(cuts[i + 1], z1), P(cuts[i], z1), up(dir(m)))
        if (detail) {
          const n = 13, on = (u: number, z: number): V3 => { const a = P(d, z), b = P(e, z); return [a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u, z] }
          if (cuts.length === 2) for (let i = 0; i < n; i++) face(trim, on((i + 0.2) / n, 36.9), on((i + 0.8) / n, 36.9), on((i + 0.8) / n, 40), on((i + 0.2) / n, 40), up(dir(m)))
          else for (let i = 0; i + 1 < cuts.length; i++) face(trim, P(cuts[i], 36.9), P(cuts[i + 1], 36.9), P(cuts[i + 1], 40), P(cuts[i], 40), up(dir(m)))
        }
        ribbon(P(d, 36.6), P(m, 30.2), detail ? 0.7 : 0.9, (d + m) / 2)
        ribbon(P(m, 30.2), P(e, 36.6), detail ? 0.7 : 0.9, (m + e) / 2)
      }
      if (detail) walls(trim, rect(at(d, radii(d)[3] + 0.45), tang(d), 0.4, 0.4), 36.2, 40.8)
    }
  }

  // ----- The frieze along the canopy's front: in every bay a shallow arch
  // between posts, with slots in groups of 4, 6 and 4; over it two rows of
  // ten floodlights to a bay, and a flagpole on every post.
  {
    const fr = (d: number) => radii(d)[2] - 0.15
    const TOP = 40.1, SPRING = 35.1, CROWN = 36.4, FOOT = 34.6
    const soffit = (t: number) => SPRING + (CROWN - SPRING) * (1 - (2 * t - 1) ** 2)
    for (let k = 0; k <= BAYS; k++) {
      const d = bayAt[k], p0 = at(d, fr(d)), inn: XY = [-dir(d)[0], -dir(d)[1]]
      if (detail) {
        block(trim, rect(add2(p0, inn, 0.1), tang(d), 0.42, 0.25), FOOT, 43.2)
        const pole = rect(add2(p0, inn, 0.1), tang(d), 0.13, 0.13)
        walls(trim, pole, 43.2, 48.3)
      } else {
        const o = add2(p0, inn, 0.2), t = tang(d)
        face(trim, v3(add2(o, t, -0.55), FOOT), v3(add2(o, t, 0.55), FOOT), v3(add2(o, t, 0.55), 43.2), v3(add2(o, t, -0.55), 43.2), up(inn))
      }
      if (k === BAYS) break
      const e = bayAt[k + 1], p1 = at(e, fr(e)), m = (d + e) / 2, back: V3 = up([-dir(m)[0], -dir(m)[1]])
      const L = len2(sub2(p1, p0)), q = (t: number, off = 0): XY => add2([p0[0] + (p1[0] - p0[0]) * t, p0[1] + (p1[1] - p0[1]) * t], dir(m), -off)
      const seg = detail ? 8 : 4
      for (let i = 0; i < seg; i++) {
        const a = i / seg, b = (i + 1) / seg
        face(trim, v3(q(a), soffit(a)), v3(q(b), soffit(b)), v3(q(b), detail ? soffit(b) + 0.6 : TOP), v3(q(a), detail ? soffit(a) + 0.6 : TOP), back)
      }
      if (detail) {
        face(trim, v3(q(0), 39.2), v3(q(1), 39.2), v3(q(1), TOP), v3(q(0), TOP), back)
        const slot = 0.42, bar = 0.3, wide = (L - 0.84 - 14 * slot - 13 * bar) / 4 + bar / 2
        let x = 0.42
        const solid = (w: number) => {
          const a = x / L, b = (x + w) / L
          face(trim, v3(q(a), soffit(a) + 0.5), v3(q(b), soffit(b) + 0.5), v3(q(b), 39.2), v3(q(a), 39.2), back)
          x += w
        }
        for (const n of [4, 6, 4]) { solid(wide); for (let i = 0; i < n; i++) { x += slot; if (i < n - 1) solid(bar) } }
        solid(L - 0.42 - x)
        // the rack: rails above and below two rows of lamps, each a square lens in front of a dark reflector
        for (const z of [40.35, 41.65, 43]) face(trim, v3(q(0, 0.1), z - 0.09), v3(q(1, 0.1), z - 0.09), v3(q(1, 0.1), z + 0.09), v3(q(0, 0.1), z + 0.09), back)
        const t = nrm2(sub2(p1, p0)), n: XY = [-dir(m)[0], -dir(m)[1]]
        for (const z of [41.05, 42.35]) for (let i = 0; i < 10; i++) {
          const c = q((0.85 + ((L - 1.7) * (i + 0.5)) / 10) / L, 0.25), h = 0.36
          const o = (s: number, v: number): V3 => v3(add2(add2(c, t, s * h), n, v * -0.2), z + v * h) // the head leans over the field
          const [a, b, f, g] = [o(-1, -1), o(1, -1), o(1, 1), o(-1, 1)], apex = v3(add2(c, n, -0.6), z + 0.35)
          const look: V3 = [n[0], n[1], -0.5]
          face(lights, a, b, f, g, look)
          for (const [r, s] of [[a, b], [b, f], [f, g], [g, a]]) {
            const w = cross(sub(s, r), sub(apex, r)), mid2 = sub([(r[0] + s[0]) / 2, (r[1] + s[1]) / 2, (r[2] + s[2]) / 2], v3(c, z))
            if (w[0] * mid2[0] + w[1] * mid2[1] + w[2] * mid2[2] >= 0) roof.tri(r, s, apex); else roof.tri(s, r, apex)
          }
        }
      } else {
        const g = 0.9 / L
        face(lights, v3(q(g, 0.35), 40.5), v3(q(1 - g, 0.35), 40.5), v3(q(1 - g, 0.15), 42.9), v3(q(g, 0.15), 42.9), back)
        face(roof, v3(q(g, 0.25), 40), v3(q(1 - g, 0.25), 40), v3(q(1 - g, 0.05), 42.9), v3(q(g, 0.05), 42.9), up(dir(m)))
      }
    }
  }

  // ----- Plant rooms on the roof ring, from the lidar; the two over 161st
  // Street carry a video screen each, left blank.
  for (const [a, b, r0, r1, z] of [[68, 71.5, 114.8, 121.3, 36.4], [187.3, 190.7, 116.2, 122.3, 36.3], [230, 238, 103.4, 109.3, 36.6], [244.5, 252.5, 100, 106.3, 36.6]]) {
    const m = (a + b) / 2, u = tang(m), hw = ((b - a) / 2) * D2R * r1
    const r = rect(at(m, (r0 + r1) / 2), u, hw, (r1 - r0) / 2)
    block(roof, r, 26, z)
    if (a > 200) panel(blue, add2(at(m, r1), u, -4.7), add2(at(m, r1), u, 4.7), dir(m), 32.6, 35.4, 0.06)
  }

  // ----- Outfield: bleachers from the fence up to the row of boards.
  const OF0 = G1, OF1 = G0 + 360
  const oAngles: number[] = [403] // the NE wall corner (vertex at 43°)
  for (let d = OF0; d <= OF1; d += 5) oAngles.push(d)
  oAngles.sort((a, b) => a - b)
  const curve = (tbl: [number, number][]) => (deg: number) => {
    const d = deg < 180 ? deg + 360 : deg
    let i = 1
    while (i < tbl.length - 1 && d > tbl[i][0]) i++
    const [a, ra] = tbl[i - 1], [b, rb] = tbl[i]
    return ra + (rb - ra) * Math.min(1, Math.max(0, (d - a) / (b - a)))
  }
  // the fence from the lidar, smoothed: 66 in right field to 74 in centre, 72 in left
  const fence = curve([[327, 66], [345, 67], [360, 72], [380, 75], [400, 74], [422, 72]])
  // the boards' face, from the lidar
  const board = curve([[337, 95], [346, 96.5], [355, 98.5], [363, 100], [381, 100.6], [397, 100.8], [406, 99], [413.5, 97]])
  const RB = 98
  const oProfile = (deg: number): Pt[] => {
    const rf = fence(deg), ro = wallR(deg) - 0.4
    return [[rf, 0], [rf, 2.2], ...seats([rf, 2.2], [RB - 0.5, 10.5], 9), [RB - 0.5, 13], [ro, 13]]
  }
  const oMats = [navy, ...Array<Part>(detail ? 18 : 1).fill(roof), roof, roof]
  sweep(oAngles.map((d) => oProfile(d).map(([r, z]) => v3(at(d, r), z))), (i) => oMats[i])

  // The outfield boards: one curved row 9 m tall on legs, the video board
  // standing over it in the middle, and the stadium's name on its left half.
  {
    const wing = (d0: number, d1: number, n: number) => {
      const ds = Array.from({ length: n + 1 }, (_, i) => d0 + ((d1 - d0) * i) / n), T = 1.6
      const st = ds.map((d) => { const r = board(d); return [[r, 18.4], [r, 27.7], [r + T, 27.7], [r + T, 18.4], [r, 18.4]].map(([q, z]) => v3(at(d, q), z)) })
      sweep(st, (i) => [navy, roof, roof, roof][i])
      for (const [s, sg] of [[st[0], -1], [st[n], 1]] as [V3[], number][]) face(navy, s[0], s[1], s[2], s[3], up([tang(ds[0])[0] * sg, tang(ds[0])[1] * sg]))
    }
    wing(338, 362.8, detail ? 8 : 4); wing(381.2, 413.4, detail ? 10 : 5)
    for (const d of [341, 349, 357, 387, 394, 401, 409]) walls(roof, rect(at(d, board(d) + 0.8), tang(d), 0.45, 0.45), 11, 18.4)
    // lit screens either side of the video board; the other panels are advertising, left plain
    const lit = (d0: number, d1: number, z0: number, z1: number, n: number) => {
      for (let i = 0; i < n; i++) {
        const a = d0 + ((d1 - d0) * i) / n, b = d0 + ((d1 - d0) * (i + 1)) / n
        face(blue, v3(at(a, board(a) - 0.12), z0), v3(at(b, board(b) - 0.12), z0), v3(at(b, board(b) - 0.12), z1), v3(at(a, board(a) - 0.12), z1), up([-dir(a)[0], -dir(a)[1]]))
      }
    }
    lit(351.5, 362.4, 21.5, 27.3, 2); lit(381.6, 391.5, 21.5, 27.3, 2)
    const SB = 372, c = at(SB, 101.6), u = tang(SB), n: XY = [-dir(SB)[0], -dir(SB)[1]]
    const slab = ccw(rect(c, u, 15.6, 1.2))
    prism(navy, roof, slab, 13.5, 33.9); capPoly(navy, slab, 13.5, false)
    const f = add2(c, n, 1.2)
    panel(blue, add2(f, u, 14.9), add2(f, u, -14.9), n, 15.4, 33.2, 0.06)
    if (detail) {
      for (const [d, s] of [[338, -1], [413.4, 1]]) { // the braced towers at the row's ends, wider at the foot
        const t = tang(d), r = board(d) + 1.6, foot = ccw(rect(add2(at(d, r), t, s * 3), t, 2.8, 2.4)), head = ccw(rect(add2(at(d, r), t, s * 1.7), t, 1.5, 1.4))
        roof.loft([foot.map((p) => v3(p, 13)), head.map((p) => v3(p, 28.5))]); capPoly(roof, head, 28.5)
      }
      block(trim, rect(at(409, board(409) + 0.8), tang(409), 2.2, 0.5), 27.7, 33.6) // the clock's box
    }
    // YANKEE STADIUM on the board, lit blue: 31 m long, read from the seats
    const W = 17.5, H = 0.034
    for (let i = 0; i < 4; i++) { // the beam under it
      const a = 384.4 + (18.1 * i) / 4, b = 384.4 + (18.1 * (i + 1)) / 4
      for (const [o, s] of [[0.1, -1], [0.7, 1]]) face(trim, v3(at(a, board(a) + o), 27.7), v3(at(b, board(b) + o), 27.7), v3(at(b, board(b) + o), 28.5), v3(at(a, board(a) + o), 28.5), up([dir(a)[0] * s, dir(a)[1] * s]))
      face(trim, v3(at(a, board(a) + 0.1), 28.5), v3(at(a, board(a) + 0.7), 28.5), v3(at(b, board(b) + 0.7), 28.5), v3(at(b, board(b) + 0.1), 28.5), [0, 0, 1])
    }
    const spell: Place = (x, v, w) => { const d = 402.2 - (x / NAME_W) * W; return v3(at(d, board(d) + 0.6 - w), 28.5 + v * H) }
    for (const [l, x] of NAME) glyph(blue, SERIF[l].map((g) => (detail ? g : simpler(g, 5)).map(([a, b]) => [a + x, b] as XY)), spell, 0.45, detail ? trim : undefined, 0, true)
  }
  // The block under the scoreboard (the batter's eye and the bar), roofed at 14.
  {
    const ds = [364, 369, 374, 379, 383]
    const st = ds.map((d) => [v3(at(d, fence(d) + 4), 0), v3(at(d, fence(d) + 4), 14), v3(at(d, RB), 14)])
    sweep(st, (i) => [navy, roof][i])
    endCap(navy, [...st[0], v3(at(ds[0], RB), 0)], nrm2([Math.sin(ds[0] * D2R), -Math.cos(ds[0] * D2R)]))
    endCap(navy, [...st[st.length - 1], v3(at(ds[ds.length - 1], RB), 0)], nrm2([-Math.sin(ds[ds.length - 1] * D2R), Math.cos(ds[ds.length - 1] * D2R)]))
  }

  // ----- YANKEE STADIUM on the canopy over Gate 4: navy faces, pale returns.
  {
    const spell: Place = (x, v, w) => v3(at(186.1 + (x / NAME_W) * 19.4, 113.4 + w), 40.8 + v * 0.037)
    for (const [l, x] of NAME) glyph(navy, SERIF[l].map((g) => (detail ? g : simpler(g, 5)).map(([a, b]) => [a + x, b] as XY)), spell, 0.3, detail ? trim : undefined, -0.3, true)
    for (let i = 0; i < 6; i++) { // the beam they stand on
      const a = 185.6 + (20.4 * i) / 6, b = 185.6 + (20.4 * (i + 1)) / 6
      for (const [r, s] of [[114, 1], [112.8, -1]]) face(trim, v3(at(a, r), 40), v3(at(b, r), 40), v3(at(b, r), 40.8), v3(at(a, r), 40.8), up([dir(a)[0] * s, dir(a)[1] * s]))
      face(trim, v3(at(a, 112.8), 40.8), v3(at(a, 114), 40.8), v3(at(b, 114), 40.8), v3(at(b, 112.8), 40.8), [0, 0, 1])
    }
  }

  // ----- Dugout roofs with the NY at the end by home plate.
  if (detail) for (const [a, b] of [[[-51.8, 9.1], [-37.3, 27.1]], [[-41.9, -30.1], [-18.9, -43.5]]] as [XY, XY][]) {
    const u = nrm2(sub2(b, a)), mid: XY = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]
    const s = u[0] * (0 - mid[1]) - u[1] * (0 - mid[0]) > 0 ? 1 : -1, v: XY = [-u[1] * s, u[0] * s] // v towards the field
    block(navy, rect(mid, u, len2(sub2(b, a)) / 2, 1.8), 0, 2.6)
    const right: XY = [v[1], -v[0]], c = add2(a, u, 2.4)
    glyph(trim, NY, (x, y, w) => v3(add2(add2(c, right, x * 0.028), v, y * 0.028), 2.6 + w), 0.06)
  }

  // ----- Gate towers: west (Gate 4), south (Gate 6) and north (Gate 2).
  const towers: { a: XY; b: XY; H: number; z: number; gate: string; name: boolean; seals: boolean }[] = [
    { a: [-137.4, -23.1], b: [-131.2, -47.7], H: 32, z: 5, gate: '4', name: true, seals: true },
    { a: [9.5, -133.3], b: [30.8, -135.4], H: 30, z: 5, gate: '6', name: true, seals: false },
    { a: [-17.6, 137.6], b: [-37.4, 129.4], H: 30, z: 3, gate: '2', name: false, seals: false },
  ]

  // ----- The limestone wall: bays of three arches (single
  // ones beside Gate 4), attic windows, piers and cornice.
  {
    const ang = (p: XY) => (Math.atan2(p[1] - C[1], p[0] - C[0]) / D2R + 360) % 360
    const edges: [XY, XY, number][] = []
    for (let i = 0; i < WALL.length; i++) {
      const a = WALL[i], b = WALL[(i + 1) % WALL.length]
      const da = ang(a), db = ang(b)
      if (Math.abs(da - db) < 180 && Math.min(da, db) < G0 && Math.max(da, db) > G0) {
        const sp = at(G0, wallR(G0))
        edges.push([a, sp, facadeZ(da)], [sp, b, facadeZ(db)])
      } else edges.push([a, b, facadeZ(ang([(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]))])
    }
    for (const [p, q, H] of edges) {
      const u = nrm2(sub2(q, p)), n: XY = [u[1], -u[0]] // outward for a CCW ring
      stone.quad(v3(p, 0), v3(q, 0), v3(q, H - 1.2), v3(p, H - 1.2))
      const P = add2(p, n, 0.5), Q = add2(q, n, 0.5)
      stone.quad(v3(P, H - 1.2), v3(Q, H - 1.2), v3(Q, H), v3(P, H))
      stone.quad(v3(p, H - 1.2), v3(q, H - 1.2), v3(Q, H - 1.2), v3(P, H - 1.2))
      stone.quad(v3(P, H), v3(Q, H), v3(q, H), v3(p, H))
    }
    const runs: [XY, XY, number][][] = []
    for (const e of edges) {
      const last = runs[runs.length - 1]
      if (last && last[last.length - 1][2] === e[2]) last.push(e)
      else runs.push([e])
    }
    if (runs.length > 1 && runs[0][0][2] === runs[runs.length - 1][0][2]) runs[0].unshift(...runs.pop()!)
    for (const run of runs) {
      const cum = [0]
      for (const [p, q] of run) cum.push(cum[cum.length - 1] + len2(sub2(q, p)))
      const total = cum[run.length]
      if (run[0][2] !== FACADE_HI) {
        const BAY = 11, nb = Math.floor((total - 4) / BAY), s0 = (total - nb * BAY) / 2
        for (let k = 0; k < nb; k++) placeOnRun(run, s0 + (k + 0.5) * BAY, 3.2, (a, b, n, off) => arch(win, a, b, n, 4.5, 9.8, off, detail ? 8 : 5))
        continue
      }
      /** How far along the run the wall comes closest to p. */
      const where = (p: XY) => {
        let best = 0, d = Infinity
        run.forEach(([a, b], i) => {
          const u = nrm2(sub2(b, a)), t = Math.min(cum[i + 1] - cum[i], Math.max(0, (p[0] - a[0]) * u[0] + (p[1] - a[1]) * u[1])), l = len2(sub2(add2(a, u, t), p))
          if (l < d) { d = l; best = cum[i] + t }
        })
        return best
      }
      const spans = towers.map((t) => ({ gate: t.gate, s: [where(t.a), where(t.b)].sort((x, y) => x - y) })).sort((x, y) => x.s[0] - y.s[0])
      const SINGLE = 6.8, TRIPLE = 12.6
      let from = 0, prev = ''
      for (const { gate, s } of [...spans, { gate: '', s: [total, total] }]) {
        const L = s[0] - from, singles = prev === '4' || gate === '4' ? 5 : 0, n = Math.max(0, Math.round((L - singles * SINGLE) / TRIPLE))
        const pitch = (L - singles * SINGLE) / Math.max(1, n)
        const bays: [number, number][] = [...Array<[number, number]>(n).fill([3, pitch])]
        const near: [number, number][] = Array<[number, number]>(singles).fill([1, SINGLE])
        let x = from
        const list = prev === '4' ? [...near, ...bays] : [...bays, ...near]
        list.forEach(([arches, w], i) => { if (n || arches === 1) { bay(run, x + w / 2, w, arches, i > 0); x += w } })
        from = s[1]; prev = gate
      }
    }
    /** One bay centred at s: arches, attic windows, and in the detail model its piers, doors and mouldings. */
    function bay(run: [XY, XY, number][], s: number, w: number, arches: number, pier: boolean) {
      const os = arches === 3 ? [-2.9, 0, 2.9] : [0]
      for (const o of os) placeOnRun(run, s + o, 1.95, (a, b, n, off) => arch(win, a, b, n, 11.3, 20.2, off, detail ? 8 : 4))
      if (!detail) {
        placeOnRun(run, s, arches === 3 ? 7.4 : 2.6, (a, b, n, off) => panel(win, a, b, n, 22.8, 24.3, off))
        return
      }
      for (const o of arches === 3 ? [-2.9, -0.97, 0.97, 2.9] : [-0.75, 0.75]) placeOnRun(run, s + o, 1.05, (a, b, n, off) => panel(win, a, b, n, 22.8, 24.3, off))
      /** A moulding or pier standing `out` proud of the wall. */
      const bar = (part: Part, x: number, wide: number, z0: number, z1: number, out: number, ends = true) => placeOnRun(run, x, wide, (a, b, n) => {
        const A = add2(a, n, out), B = add2(b, n, out), N = up(n)
        face(part, v3(A, z0), v3(B, z0), v3(B, z1), v3(A, z1), N)
        if (z1 < 25.7) face(part, v3(a, z1), v3(b, z1), v3(B, z1), v3(A, z1), [0, 0, 1])
        if (z0 > 6.6) face(part, v3(a, z0), v3(b, z0), v3(B, z0), v3(A, z0), [0, 0, -1])
        if (ends) for (const [p, q, k] of [[a, A, 1], [b, B, -1]] as [XY, XY, number][]) { const t = sub2(a, b); face(part, v3(p, z0), v3(q, z0), v3(q, z1), v3(p, z1), [t[0] * k, t[1] * k, 0]) }
      })
      const clear = arches === 3 ? 9.6 : 4.4
      if (pier) { const pw = arches === 3 ? 2.5 : 1.7; bar(stone, s - w / 2, pw, 9, 25.8, 0.45); bar(roof, s - w / 2, pw + 0.1, 0, 9, 0.5) }
      bar(stone, s, clear, 21.9, 22.2, 0.2, false)
      bar(stone, s, clear, 9.3, 9.8, 0.25)
      for (const o of os) {
        bar(stone, s + o, 2.4, 10.9, 11.3, 0.25)
        placeOnRun(run, s + o, 1.8, (a, b, n, off) => {
          const ground = n[1] > 0.3 ? 3 : 5
          panel(win, a, b, n, ground, ground + 3, off)
          if (n[1] < 0 && arches === 3) { // the navy awnings along 161st Street
            const A = add2(a, n, 1.4), B = add2(b, n, 1.4)
            face(navy, v3(a, 8.8), v3(b, 8.8), v3(B, 8.1), v3(A, 8.1), [n[0], n[1], 1])
            face(navy, v3(A, 7.7), v3(B, 7.7), v3(B, 8.1), v3(A, 8.1), up(n))
          }
        })
      }
    }
  }

  for (const { a, b, H, z, gate, name, seals } of towers) {
    const u = nrm2(sub2(b, a)), n: XY = [u[1], -u[0]] // a to b runs left to right seen from outside
    const L = len2(sub2(b, a)), depth = 12, c = L / 2, k = (H - z) / 27
    const h = (m: number) => z + m * k // metres up Gate 4's front, scaled to this tower
    const on = (x: number): XY => add2(a, u, c + x)
    const ring: XY[] = [a, b, add2(b, n, -depth), add2(a, n, -depth)]
    const cap: XY[] = [add2(add2(a, n, 1.2), u, -1.2), add2(add2(b, n, 1.2), u, 1.2), add2(add2(b, n, -depth), u, 1.2), add2(add2(a, n, -depth), u, -1.2)]
    prism(stone, roof, ccw(cap), H - 1.6, H)
    capPoly(stone, cap, H - 1.6, false)
    const HALF = Math.min(7.2, c - 3), IN = detail ? -0.8 : 0, lintel = h(20.9)
    const wall = (p: Part, x0: number, x1: number, z0: number, z1: number, off: number) => {
      const A = add2(on(x0), n, off), B = add2(on(x1), n, off)
      face(p, v3(A, z0), v3(B, z0), v3(B, z1), v3(A, z1), up(n))
    }
    for (const [p, q] of [[ring[1], ring[2]], [ring[2], ring[3]], [ring[3], ring[0]]]) {
      const o = up([q[1] - p[1], p[0] - q[0]]) // counter-clockwise ring: outward is to the right
      face(roof, v3(p, 0), v3(q, 0), v3(q, h(5)), v3(p, h(5)), o); face(stone, v3(p, h(5)), v3(q, h(5)), v3(q, H - 1.6), v3(p, H - 1.6), o)
    }
    if (detail) { // the centre set back between two broad piers, under a stepped lintel
      for (const s of [-1, 1]) {
        const x0 = Math.min(s * HALF, s * c), x1 = Math.max(s * HALF, s * c)
        wall(roof, x0, x1, 0, h(5), 0); wall(stone, x0, x1, h(5), lintel, 0)
        const p = on(s * HALF), q = add2(p, n, IN)
        face(stone, v3(p, 0), v3(q, 0), v3(q, lintel), v3(p, lintel), up([-u[0] * s, -u[1] * s]))
      }
      wall(stone, -c, c, lintel, H - 1.6, 0)
      wall(stone, -HALF, HALF, 0, h(19.5), IN)
      for (let i = 0; i < 3; i++) {
        const z0 = h(19.5) + ((lintel - h(19.5)) * i) / 3, z1 = h(19.5) + ((lintel - h(19.5)) * (i + 1)) / 3, o0 = i ? IN + 0.2 * i : IN, o1 = IN + 0.2 * (i + 1)
        wall(stone, -HALF, HALF, z0, z1, o1)
        const A = on(-HALF), B = on(HALF)
        face(stone, v3(add2(A, n, o0), z0), v3(add2(B, n, o0), z0), v3(add2(B, n, o1), z0), v3(add2(A, n, o1), z0), [0, 0, -1])
      }
      face(stone, v3(add2(on(-HALF), n, -0.2), lintel), v3(add2(on(HALF), n, -0.2), lintel), v3(on(HALF), lintel), v3(on(-HALF), lintel), [0, 0, -1])
    } else {
      wall(roof, -c, c, 0, h(5), 0); wall(stone, -c, c, h(5), H - 1.6, 0)
    }
    const face0 = (x: number) => add2(on(x), n, IN)
    for (const x of [-3.9, 0, 3.9]) {
      arch(win, face0(x - 1.05), face0(x + 1.05), n, h(6), h(17.3), 0.05, detail ? 10 : 5)
      if (detail) panel(win, face0(x - 1.4), face0(x + 1.4), n, z, h(2.9), 0.05)
    }
    if (!detail) panel(win, on(-5), on(5), n, z, h(2.9))
    // the entrance canopy, and GATE and its number standing on it
    const slab = ccw([add2(on(-5.8), n, IN), add2(on(5.8), n, IN), add2(on(5.8), n, 2.8), add2(on(-5.8), n, 2.8)])
    prism(roof, roof, slab, h(3.2), h(3.7)); capPoly(roof, slab, h(3.2), false)
    if (detail) {
      const S = 0.0168
      const spell: Place = (x, v, w) => v3(add2(on((x - GATE_W / 2) * S), n, 1.7 + w), h(3.7) + 0.12 + v * S)
      for (const [l, x] of [...GATE, [gate, DIGIT]] as [string, number][]) {
        const g = BLOCK[l], shift = (r: XY[]) => r.map(([p, q]) => [p + x, q] as XY)
        glyph(trim, g.map(shift), spell, 0.25, trim, -0.25, true)
        glyph(navy, g.map((r, i) => shift(inset(r, 3.6, i > 0))), spell, 0.29)
      }
      if (name) {
        const G = 14.2 / NAME_W
        for (const [l, x] of NAME) glyph(gold, SERIF[l].map((r) => r.map(([p, q]) => [p + x, q] as XY)), (x2, v, w) => v3(add2(on((x2 - NAME_W / 2) * G), n, w), h(22.6) + v * 0.0138), 0.06)
      }
      if (seals) for (const s of [-1, 1]) { // the eagle medallions: a disc, a rim and a spread bird
        const disc = (r: number, m = 20): XY[] => Array.from({ length: m }, (_, i) => [r * Math.cos((2 * Math.PI * i) / m), r * Math.sin((2 * Math.PI * i) / m)])
        const at2: Place = (x, v, w) => v3(add2(on(s * 9.9 + x), n, w), h(23.2) + v)
        glyph(roof, [disc(1.15)], at2, 0.12, roof)
        glyph(stone, [disc(1.15), disc(0.98)], at2, 0.2)
        glyph(stone, [pts('-0.85,0.35 -0.5,0.42 -0.2,0.22 -0.1,0.5 0.12,0.5 0.2,0.22 0.5,0.42 0.85,0.35 0.62,0 0.25,-0.15 0.3,-0.6 0,-0.45 -0.3,-0.6 -0.25,-0.15 -0.62,0')], at2, 0.2)
      }
    }
  }

  return [
    { part: stone, material: { ...finish('yankee-limestone', 0xe9dcc6), doubleSided: true } },
    { part: trim, material: { ...finish('yankee-white-steel', 0xf4f5f4), doubleSided: true } },
    { part: navy, material: finish('yankees-navy', 0x4a5874) },
    { part: roof, material: PALETTE.roof },
    { part: win, material: PALETTE.window },
    { part: gold, material: finish('gold-leaf', 0xe3b04b, 0.35, 1) },
    { part: blue, material: finish('neon-yankees-blue', 0x2f3f8f) },
    { part: lights, material: finish('neon-floodlight', 0xe6e8e4, 0.6) },
  ]
}

if (import.meta.main) {
  for (const detail of [false, true]) {
    const parts = build(detail).filter((p) => p.part.triangles > 0)
    const glb = writeGlb('Yankee Stadium', parts, {
      license: 'CC0-1.0', frame: 'Y up, -Z north, +X east, metres; origin at the ground anchor',
      bearing: 0, elevation: 0, anchor: [40.829601, -73.926453], height: detail ? 48.3 : 44.5,
      replaces: ['relation/2435389', 'way/24801630'],
    })
    const tris = parts.reduce((s, p) => s + p.part.triangles, 0)
    if (tris > (detail ? 40000 : 6500) || glb.length > (detail ? 1.5e6 : 250000)) throw new Error(`over budget: ${tris} triangles, ${glb.length} bytes`)
    await Bun.write(new URL(`../models/nyc-yankee-stadium${detail ? '.detail' : ''}.glb`, import.meta.url).pathname, glb)
    console.log(detail ? 'detail' : 'low', tris, 'triangles', glb.length, 'bytes', parts.map((p) => `${p.material.name} ${p.part.triangles}`).join(', '))
  }
}
