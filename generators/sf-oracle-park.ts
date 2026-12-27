/**
 * Oracle Park, San Francisco: the Giants' ballpark on McCovey Cove, with its
 * dark green steel stands, red-brick street fronts and twin clock towers, the
 * cream arcade along the cove, the centre-field scoreboard under its open
 * arch, and the Coca-Cola bottle and four-fingered glove behind the
 * left-field bleachers. Original procedural geometry, CC0-1.0.
 * bun generators/sf-oracle-park.ts
 * writes the map model and its detail model (from zoom 16).
 *
 * Stadium rule (STYLE.md "Ground"): the model is the stands, roofs, towers and
 * the buildings round them. The field, the warning track and the cove are the
 * map's; nothing is drawn inside the field outline.
 *
 * Frame: BEARING 315, so the model's +y points north-west at King Street and
 * +x runs north-east along it towards 2nd Street; -y is McCovey Cove and -x
 * 3rd Street. x, y, z metres. Origin = area centroid of the stadium building's
 * outer ring (relation/7330762, way/24352572). y = 0 is the lowest ground under
 * that ring, 3.5 m NAVD88 (the field and the cove promenade); King Street runs
 * about 1 m higher.
 *
 * Evidence
 * - OSM: relation/7325085 (leisure=stadium, "Oracle Park", no building tag),
 *   relation/7330762 (building=stadium, height 30: outer way/24352572 round the
 *   whole block with the 3rd Street buildings, the field and a service yard as
 *   inner rings) and the building:parts inside it: way/499568642 (upper deck),
 *   499568643 and 499568644 (the two corner towers), 499568645 (3rd Street
 *   wing), 499568646, 499568647, 499568648 (light banks), 499568649
 *   (scoreboard), 499568652 (the Coke bottle), 368215207, 368215208 (3rd
 *   Street buildings), 368214736, 368214737 (centre-field kiosks). OSM's part
 *   heights (60-70 m) are wrong; the lidar sets every height.
 * - USGS 3DEP lidar (CA_SanFrancisco_1_B23, flown 20 April 2023), as a 0.5 m
 *   grid and as raw points cut into sections: the stand's whole section
 *   (canopy 37.5 to 38.2 m, upper deck 34 to 25 and 22.9 to 20.4, suites at
 *   17.6, club seats 13.9 to 9.9, lower bowl 5.1 to 1), its right-field end cut
 *   along the arcade, the steel bents every 13 m, the light banks (51.9 to
 *   56.5 m) on masts that run down behind the stand, King Street's piers every
 *   13.05 m and its window heights, the towers (eaves 31.6, apex 37, pole
 *   44.7), the Willie Mays gate's beams and arch, the 3rd Street buildings and
 *   terraces, the arcade (27 arches, parapet 8.6), the bleachers, the
 *   scoreboard (board 14 to 34.9, arch to 43, lamps to 55.6), the bottle's axis
 *   and girth, the glove (11.4 to 19 m, on a platform at 10.5), foul poles 33
 *   and 27.5 m, the sign over 2nd Street (letters 25 to 28.7 m). An object at 61
 *   to 75 m over left field is in one of three flight lines minutes apart and
 *   in no photo: an aircraft, not modelled.
 * - NAIP (USDA, public domain): the plan, the red fan deck, solar roofs.
 * - Published (Wikipedia): opened 2000, HOK Sport; the right-field wall is
 *   brick, 24 ft (7.3 m), with archways to the cove; the Coca-Cola bottle is
 *   80 ft (24 m) long; the 1927-style four-fingered glove stands to its right.
 * - Photos (Wikimedia Commons): "Aerial photograph of AT&T Park, home of the
 *   San Francisco Giants.jpg" (Grant.gibson, CC BY 2.5: bowl, arcade, open 3rd
 *   Street back); "AT&T Park - panoramio.jpg" (Javier Branas, CC BY 3.0: King
 *   Street from above); "AT&T Park SW side 1.JPG", "AT&T Park western side
 *   5.JPG", "AT&T Park northern side 1.JPG" (BrokenSphere, CC BY-SA 3.0 and 4.0: brick
 *   fronts, steel bents, towers, 2nd Street sign); "Oracle Park - August 2025 -
 *   Sarah Stierch - 01.jpg" and "Oracle Park - August 2025 - Sarah
 *   Stierch.jpg" (Missvain, CC0: the Willie Mays gate and its lettering);
 *   "Willie Mays Gate at AT&T Park (TK).JPG" (Tobias Kleinlercher, CC BY-SA
 *   3.0); "Oracle Park 1 2024-04-23.jpg" (Fastily, CC BY-SA 4.0: from across
 *   the cove); "Oracle Park 2025-07-12 1.jpg" (Yelderberry, CC BY-SA 4.0: the
 *   3rd Street end); "OraclePark2020Renovation.jpg" (centre field, bullpens,
 *   bleachers); "Coca Cola and Glove at Oracle Park.jpg" (2026); the views from
 *   behind home plate "Oracle Park 2021.jpg" (Chris6d, CC BY-SA 4.0) and "Oracle Park 4
 *   2023-11-14.jpg" (Fastily, CC BY-SA 4.0, taken 26 July 2023: scoreboard, dugout roofs);
 *   "Panorama of AT&T Park at night.jpg" (Dllu, CC BY-SA 4.0).
 *
 * Lettering (detail): "ORACLE PARK" on the scoreboard's arch (2021, 2023),
 * the Willie Mays gate (August 2025, with "HOME OF THE SAN FRANCISCO GIANTS"
 * and the round SF badge) and over the 2nd Street front (its size from the
 * lidar, its letterforms from the gate: the only close photo still says AT&T
 * PARK); "SAN FRANCISCO GIANTS" and "WELCOME TO ORACLE PARK" on the dugout
 * roofs (2021, 2023); the bottle's script. No seats spell anything: they are
 * plain dark green.
 *
 * Estimated: row counts (a step is three to four real rows), aisles (real ones
 * every 9.5 m, drawn every 11.5), the suites' recesses and everything under
 * the decks, window bars, the 3rd Street offices' windows, bracing in the
 * light banks and behind the scoreboard, the dugouts' insides, the kiosks and
 * tents of the fan deck, the glove's back.
 * Left out: the field, the batter's-eye net over the pit, statues, railings,
 * glass rails, netting, flags, adverts and sponsors' boards (blank discs and
 * panels stand for them), palms, people. The foul poles are yellow in truth.
 */
import { Part, cross, sub, writeGlb, type V3 } from './mesh'
import { PALETTE, finish, FLOODLIGHT } from './palette'
import { Pen } from './lettering'
import { add, box, dot, earclip, mix, mul, post, quad, tri, unit } from './stadium-kit'

export type XY = [number, number]
export const UP: V3 = [0, 0, 1]
export const v3 = (p: XY, z: number): V3 => [p[0], p[1], z]

// ---------------------------------------------------------------------------
// Helpers (shared with the San Diego ballpark)

/** A straight closed bar between two points; r and r2 are its half sizes. */
export function bar(p: Part, a: V3, b: V3, r = 0.2, r2 = r, skip = '') {
  const d = sub(b, a), L = Math.hypot(...d), u = unit(d), s = Math.abs(u[2]) > 0.98 ? [1, 0, 0] as V3 : unit(cross(UP, u))
  const t = unit(cross(u, s))
  if (Math.max(r, r2) > 0.2) { box(p, mul(add(a, b), 0.5), [u, s, t], [L / 2, r, r2], skip); return }
  // thin members are shaded round, so their four edges share vertices
  const N = [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([x, y]) => ({ o: add(mul(s, x * r), mul(t, y * r2)), n: unit(add(mul(s, x), mul(t, y))) }))
  N.forEach((c, i) => {
    const e = N[(i + 1) % 4], A = add(a, c.o), B = add(b, c.o), C = add(b, e.o), D = add(a, e.o)
    p.tri(A, B, C, undefined, undefined, undefined, [c.n, c.n, e.n]); p.tri(A, C, D, undefined, undefined, undefined, [c.n, e.n, e.n])
  })
  for (const [key, q, m] of [['-0', a, -1], ['+0', b, 1]] as [string, V3, number][]) if (!skip.includes(key)) quad(p, add(q, N[0].o), add(q, N[1].o), add(q, N[2].o), add(q, N[3].o), mul(u, m))
}
/** A bent bar through points, mitred at the bends; `side` is square to the plane it bends in. */
export function chain(p: Part, q: V3[], side: V3, r: number, r2: number) {
  const dir = (i: number) => unit(sub(q[Math.min(q.length - 1, i + 1)], q[Math.max(0, i - 1)]))
  const R = q.map((c, i) => { const n = unit(cross(side, dir(i))); return [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([a, b]) => add(c, add(mul(side, a * r), mul(n, b * r2)))) })
  const thin = Math.max(r, r2) <= 0.2
  for (let i = 1; i < q.length; i++) for (let j = 0; j < 4; j++) {
    const k = (j + 1) % 4, A = R[i - 1], B = R[i], m = sub(mul(add(A[j], A[k]), 0.5), q[i - 1])
    if (!thin) { quad(p, A[j], B[j], B[k], A[k], m); continue }
    const n = (x: V3, c: V3) => unit(sub(x, c)), a = q[i - 1], b = q[i]
    p.tri(A[j], B[j], B[k], undefined, undefined, undefined, [n(A[j], a), n(B[j], b), n(B[k], b)]); p.tri(A[j], B[k], A[k], undefined, undefined, undefined, [n(A[j], a), n(B[k], b), n(A[k], a)])
  }
  for (const [i, s] of [[0, -1], [q.length - 1, 1]]) quad(p, R[i][0], R[i][1], R[i][2], R[i][3], mul(dir(i), s))
}
const ringSign = (g: XY[]) => Math.sign(g.reduce((s, a, i) => { const b = g[(i + 1) % g.length]; return s + a[0] * b[1] - b[0] * a[1] }, 0))
/** Offset a polygon inward by k (mitred corners). */
export function insetRing(g: XY[], k: number): XY[] {
  const sg = ringSign(g)
  const nrm = (a: XY, b: XY): XY => { const l = Math.hypot(b[0] - a[0], b[1] - a[1]); return [(-sg * (b[1] - a[1])) / l, (sg * (b[0] - a[0])) / l] }
  return g.map((b, i) => {
    const n = nrm(g[(i + g.length - 1) % g.length], b), m = nrm(b, g[(i + 1) % g.length]), c = 1 + n[0] * m[0] + n[1] * m[1]
    return [b[0] + ((n[0] + m[0]) * k) / c, b[1] + ((n[1] + m[1]) * k) / c]
  })
}
/** The walls of a plan ring between two heights; edges in `skip` are left to a facade. */
export function ringWalls(part: Part, g: XY[], z0: number, z1: number, inward = false, skip: number[] = []) {
  const sg = ringSign(g) * (inward ? -1 : 1)
  g.forEach((a, i) => { if (skip.includes(i)) return; const b = g[(i + 1) % g.length]; quad(part, v3(a, z0), v3(b, z0), v3(b, z1), v3(a, z1), [sg * (b[1] - a[1]), -sg * (b[0] - a[0]), 0]) })
}
export const lid = (part: Part, g: XY[], z: number, up = true) => { for (const [a, b, c] of earclip(g)) tri(part, v3(g[a], z), v3(g[b], z), v3(g[c], z), up ? UP : [0, 0, -1]) }
/** A building block on a plan: walls, roof, with `par` a parapet round it; `under` closes a raised one. */
export function mass(wall: Part, top: Part, g: XY[], z0: number, z1: number, o: { par?: number, cap?: Part, skip?: number[], under?: boolean } = {}) {
  const par = o.par ?? 0
  ringWalls(wall, g, z0, z1 + par, false, o.skip)
  if (o.under) lid(wall, g, z0, false)
  if (!par) { lid(top, g, z1); return }
  const q = insetRing(g, 0.5)
  ringWalls(wall, q, z1, z1 + par, true); lid(top, q, z1)
  g.forEach((a, i) => { const j = (i + 1) % g.length; quad(o.cap ?? wall, v3(a, z1 + par), v3(g[j], z1 + par), v3(q[j], z1 + par), v3(q[i], z1 + par), UP) })
}

/** An opening in a facade: u along the wall, z up; `rise` arches its head; v upright bars and bars at the heights h. */
export type Op = { u0: number, u1: number, z0: number, z1: number, rise?: number, depth?: number, back: Part, bar?: Part, v?: number, h?: number[], segs?: number, r?: number }
/** A wall from a to b with real openings cut in it, each with its reveals, a back and glazing bars. */
export function facade(wall: Part, a: XY, b: XY, out: XY, z0: number, z1: number, ops: Op[]) {
  const L = Math.hypot(b[0] - a[0], b[1] - a[1]), u: XY = [(b[0] - a[0]) / L, (b[1] - a[1]) / L], O: V3 = [out[0], out[1], 0], U: V3 = [u[0], u[1], 0]
  const F = (t: number, z: number, k = 0): V3 => [a[0] + u[0] * t + out[0] * k, a[1] + u[1] * t + out[1] * k, z]
  const us = [...new Set([0, L, ...ops.flatMap(q => [q.u0, q.u1])])].sort((x, y) => x - y)
  for (let i = 1; i < us.length; i++) {
    const c0 = us[i - 1], c1 = us[i], here = ops.filter(q => q.u0 <= c0 + 1e-6 && q.u1 >= c1 - 1e-6).sort((x, y) => x.z0 - y.z0)
    let z = z0
    for (const q of here) { if (q.z0 > z + 1e-6) quad(wall, F(c0, z), F(c1, z), F(c1, q.z0), F(c0, q.z0), O); z = q.z1 }
    if (z < z1 - 1e-6) quad(wall, F(c0, z), F(c1, z), F(c1, z1), F(c0, z1), O)
  }
  for (const q of ops) {
    const d = -(q.depth ?? 0.6), rise = q.rise ?? 0, sp = q.z1 - rise, m = (q.u0 + q.u1) / 2, w = (q.u1 - q.u0) / 2, n = rise ? q.segs ?? 6 : 1
    const crown: XY[] = rise ? Array.from({ length: n + 1 }, (_, i): XY => { const t = Math.PI * (1 - i / n); return [m + w * Math.cos(t), sp + rise * Math.sin(t)] }) : [[q.u0, q.z1], [q.u1, q.z1]]
    quad(wall, F(q.u0, q.z0), F(q.u0, q.z0, d), F(q.u0, sp, d), F(q.u0, sp), U)
    quad(wall, F(q.u1, q.z0), F(q.u1, q.z0, d), F(q.u1, sp, d), F(q.u1, sp), mul(U, -1))
    quad(wall, F(q.u0, q.z0), F(q.u1, q.z0), F(q.u1, q.z0, d), F(q.u0, q.z0, d), UP)
    quad(q.back, F(q.u0, q.z0, d), F(q.u1, q.z0, d), F(q.u1, sp, d), F(q.u0, sp, d), O)
    for (let i = 0; i < n; i++) {
      const s = crown[i], e = crown[i + 1], dn: V3 = add(mul(U, m - (s[0] + e[0]) / 2), [0, 0, rise ? -Math.max(0.1, (s[1] + e[1]) / 2 - sp) : -1])
      quad(wall, F(...s), F(...e), F(...e, d), F(...s, d), dn)
      if (!rise) continue
      quad(wall, F(...s), F(...e), F(e[0], q.z1), F(s[0], q.z1), O)
      quad(q.back, F(s[0], sp, d), F(e[0], sp, d), F(...e, d), F(...s, d), O)
    }
    const r = q.r ?? 0.07, bp = q.bar ?? wall
    for (let i = 1; i <= (q.v ?? 0); i++) {
      const t = q.u0 + ((q.u1 - q.u0) * i) / ((q.v ?? 0) + 1), x = (t - m) / w, zt = sp + rise * Math.sqrt(Math.max(0, 1 - x * x))
      box(bp, F(t, (q.z0 + zt) / 2, d + 0.12), [U, O, UP], [r, 0.12, (zt - q.z0) / 2], '-1-2+2')
    }
    for (const h of q.h ?? []) box(bp, F(m, h, d + 0.12), [U, O, UP], [w, 0.12, r * 1.3], '-1-0+0')
  }
  return F
}
/** A course or cornice standing out of a wall. */
export function course(p: Part, a: XY, b: XY, out: XY, z0: number, z1: number, proud: number, ends = 0.07, skip = '-1') {
  const L = Math.hypot(b[0] - a[0], b[1] - a[1]), u: V3 = [(b[0] - a[0]) / L, (b[1] - a[1]) / L, 0]
  box(p, [(a[0] + b[0]) / 2 + out[0] * (proud / 2 - 0.1), (a[1] + b[1]) / 2 + out[1] * (proud / 2 - 0.1), (z0 + z1) / 2], [u, [out[0], out[1], 0], UP], [L / 2 + ends, proud / 2 + 0.1, (z1 - z0) / 2], skip)
}

/** Points of a stand's section: d is the distance in from its back, z the height; `tier` marks seat rows (-1: follows every station like them, but carries no aisle). */
export type Pn = { d: number, z: number, m: Part, tier?: number }
export type Sec = (s: number) => Pn[]
export type Hole = { k: number, from: number, to: number, floor: number, wall: Part, base: Part }
type LoftOpts = { cuts?: (number | undefined)[], bend?: (s: number, o: V3) => V3, aisle?: Part, minor?: boolean[], holes?: Hole[], caps?: [boolean, boolean] }
/**
 * Loft a closed section along stations (section order: up the field side, back
 * over the top, down the back). `cuts[k]` splits the tier faces of stretch k:
 * the rest of it is an aisle. Faces that carry no seats skip `minor` stations.
 */
export function loft(ss: number[], sec: Sec, cap: Part, place: (s: number, d: number, z: number) => V3, inw: (s: number) => V3, o: LoftOpts = {}) {
  const cuts = o.cuts ?? [], bend = o.bend ?? ((_: number, w: V3) => w)
  const R = ss.map(sec), V = R.map((r, k) => r.map(q => place(ss[k], q.d, q.z))), n = R[0].length
  const strip = (i: number, k: number, k2: number) => {
    const j = (i + 1) % n, w = inw((ss[k] + ss[k2]) / 2), cut = cuts[k]
    const a = R[k][i], b = R[k][j], c = R[k2][i], e = R[k2][j]
    if (a.z === 0 && b.z === 0) return
    const hint = add(mul(w, b.z - a.z + e.z - c.z), [0, 0, -(b.d - a.d + e.d - c.d)])
    if (Math.hypot(...hint) < 1e-6) return
    const A = V[k][i], B = V[k2][i], C = V[k2][j], D = V[k][j]
    const nr = (x: V3, dd: number, dz: number) => unit(add(mul(x, dz), [0, 0, -dd])), na = nr(bend(ss[k], w), b.d - a.d, b.z - a.z), nb = nr(bend(ss[k2], w), e.d - c.d, e.z - c.z)
    const put = (part: Part, q: V3, x: V3, y: V3, z: V3, nw: V3, nx: V3) => {
      const t = (g: V3, h: V3, l: V3, ng: V3, nh: V3, nl: V3) => { if (Math.hypot(...cross(sub(h, g), sub(l, g))) > 1e-6) part.tri(g, h, l, undefined, undefined, undefined, [ng, nh, nl]) }
      if (dot(cross(sub(x, q), sub(y, q)), hint) + dot(cross(sub(y, q), sub(z, q)), hint) > 0) { t(q, x, y, nw, nx, nx); t(q, y, z, nw, nx, nw) } else { t(q, y, x, nw, nx, nx); t(q, z, y, nw, nw, nx) }
    }
    if (cut === undefined || !a.tier || a.tier < 0 || !o.aisle) { put(a.m, A, B, C, D, na, nb); return }
    const f = (cut - ss[k]) / (ss[k2] - ss[k]), m = (x: V3, y: V3) => add(mul(x, 1 - f), mul(y, f)), E = m(A, B), F = m(D, C), nm = unit(m(na, nb))
    put(a.m, A, E, F, D, na, nm); put(o.aisle, E, B, C, F, nm, nb)
  }
  const major = ss.map((_, k) => k).filter(k => !o.minor?.[k])
  for (let i = 0; i < n; i++) {
    if (R[0][i].tier) { for (let k = 0; k < ss.length - 1; k++) if (!o.holes?.some(h => h.k === k && i >= h.from && i < h.to)) strip(i, k, k + 1) } else for (let x = 1; x < major.length; x++) strip(i, major[x - 1], major[x])
  }
  // a way in cut through the rows: its floor, both side walls, the wall at its head
  for (const h of o.holes ?? []) {
    const w = inw((ss[h.k] + ss[h.k + 1]) / 2), G = [h.k, h.k + 1].map(k => ({ p: V[k], r: R[k] })), fl = (k: number, i: number): V3 => place(ss[h.k + k], G[k].r[i].d, h.floor)
    quad(h.base, fl(0, h.from), fl(1, h.from), fl(1, h.to), fl(0, h.to), UP)
    const along = unit(sub(G[1].p[h.from], G[0].p[h.from]))
    for (const k of [0, 1]) for (let i = h.from; i < h.to; i++) if (Math.abs(G[k].r[i].d - G[k].r[i + 1].d) > 1e-6) quad(h.wall, fl(k, i), fl(k, i + 1), G[k].p[i + 1], G[k].p[i], mul(along, k ? -1 : 1))
    quad(h.wall, fl(0, h.to), fl(1, h.to), G[1].p[h.to], G[0].p[h.to], w)
    quad(h.wall, fl(0, h.from), fl(1, h.from), G[1].p[h.from], G[0].p[h.from], mul(w, -1))
  }
  for (const [x, k, l] of [[0, 0, 1], [1, ss.length - 1, ss.length - 2]]) {
    if (o.caps && !o.caps[x]) continue
    const hint = V[k].reduce<V3>((h, q, i) => add(h, sub(q, V[l][i])), [0, 0, 0])
    for (const [a, b, c] of earclip(R[k].map(q => [q.d, q.z] as XY))) tri(cap, V[k][a], V[k][b], V[k][c], hint)
  }
}
/** Points of a section, with rows as steps in the detail and one slope in the low model. */
export function sectionPen(detail: boolean) {
  const q: Pn[] = []
  const go = (d: number, z: number, m: Part, tier?: number) => { q.push({ d, z, m, tier }) }
  /** Rows from the front (d0, z0) back to (d1, z1): riser, tread, riser ... the pen stands at (d0, z0) before and at (d1, z1) after. */
  const rows = (d0: number, z0: number, d1: number, z1: number, n: number, seat: Part, tier = 1) => {
    if (!detail) { go(d0, z0, seat, tier); return }
    for (let i = 0; i < n; i++) { const d = mix(d0, d1, i / n); go(d, mix(z0, z1, i / n), seat, tier); go(d, mix(z0, z1, (i + 1) / n), seat, tier) }
  }
  return { q, go, rows }
}
/** A straight bank of seats from a to b, rising away along `back`; aisles split it in the detail. */
export function bank(a: XY, b: XY, back: XY, sec: Sec, cap: Part, aisle: Part, blocks: number, detail: boolean, slant: (s: number, d: number) => number = s => s, holes: Omit<Hole, 'k'>[] = []) {
  const L = Math.hypot(b[0] - a[0], b[1] - a[1]), l = Math.hypot(...back), o: V3 = [back[0] / l, back[1] / l, 0], u: V3 = [(b[0] - a[0]) / L, (b[1] - a[1]) / L, 0]
  // here d runs back from the front, so sections are written with -d
  const place = (s: number, d: number, z: number): V3 => { const t = slant(s, -d); return [a[0] + u[0] * t + o[0] * -d, a[1] + u[1] * t + o[1] * -d, z] }
  const ss = [0], cuts: (number | undefined)[] = [], minor = [false], H: Hole[] = []
  if (detail) for (let i = 1; i < blocks; i++) {
    const c = (i / blocks) * L
    if (holes.length && i % 2 === 0) { ss.push(c - 1.13); minor.push(true); ss.push(c + 1.13); minor.push(true); holes.forEach(h => H.push({ ...h, k: ss.length - 2 })) } else { cuts[ss.length - 1] = c - 0.6; ss.push(c + 0.6); minor.push(true) }
  }
  ss.push(L); minor.push(false)
  loft(ss, sec, cap, place, () => mul(o, -1), { cuts, aisle, minor, holes: H })
  return { place, o, u, L }
}

/** A plain capital alphabet for signs and roofs, cap height 1. */
export function capital(c: string): { pen: Pen, w: number } {
  const p = new Pen(), T = Math.PI, l = (...q: XY[]) => { p.moveTo(q[0]); q.slice(1).forEach(r => p.lineTo(r)) }
  const g = (w: number) => ({ pen: p, w })
  switch (c) {
    case 'A': l([0, 0], [0.36, 1], [0.72, 0]); l([0.13, 0.33], [0.59, 0.33]); return g(0.72)
    case 'C': p.moveTo([0.66, 0.78]).cubicTo([0.5, 1.08], [0, 1.08], [0, 0.5], 3).cubicTo([0, -0.08], [0.5, -0.08], [0.66, 0.22], 3); return g(0.66)
    case 'E': l([0.52, 1], [0, 1], [0, 0], [0.52, 0]); l([0, 0.52], [0.45, 0.52]); return g(0.52)
    case 'F': l([0.52, 1], [0, 1], [0, 0]); l([0, 0.52], [0.45, 0.52]); return g(0.5)
    case 'G': p.moveTo([0.66, 0.78]).cubicTo([0.5, 1.08], [0, 1.08], [0, 0.5], 3).cubicTo([0, -0.08], [0.5, -0.08], [0.66, 0.2], 3).lineTo([0.66, 0.45]).lineTo([0.38, 0.45]); return g(0.68)
    case 'H': l([0, 0], [0, 1]); l([0.6, 0], [0.6, 1]); l([0, 0.5], [0.6, 0.5]); return g(0.6)
    case 'I': l([0, 0], [0, 1]); return g(0)
    case 'K': l([0, 0], [0, 1]); l([0.56, 1], [0.04, 0.42]); l([0.2, 0.6], [0.6, 0]); return g(0.6)
    case 'L': l([0, 1], [0, 0], [0.48, 0]); return g(0.48)
    case 'M': l([0, 0], [0, 1], [0.38, 0.3], [0.76, 1], [0.76, 0]); return g(0.76)
    case 'N': l([0, 0], [0, 1], [0.6, 0], [0.6, 1]); return g(0.6)
    case 'O': p.circle([0.36, 0.5], 0.36, 0.5, 8); return g(0.72)
    case 'P': p.moveTo([0, 0]).lineTo([0, 1]).lineTo([0.3, 1]).arc([0.3, 0.72], -T, 5).lineTo([0, 0.44]); return g(0.58)
    case 'R': p.moveTo([0, 0]).lineTo([0, 1]).lineTo([0.3, 1]).arc([0.3, 0.74], -T, 5).lineTo([0, 0.48]); l([0.27, 0.48], [0.58, 0]); return g(0.58)
    case 'S': p.moveTo([0.53, 0.85]).cubicTo([0.3, 1.12], [-0.05, 0.95], [0.05, 0.7], 3).cubicTo([0.15, 0.48], [0.58, 0.55], [0.56, 0.25], 3).cubicTo([0.53, -0.08], [0.15, -0.08], [0, 0.15], 3); return g(0.57)
    case 'T': l([0, 1], [0.62, 1]); l([0.31, 1], [0.31, 0]); return g(0.62)
    case 'U': p.moveTo([0, 1]).lineTo([0, 0.3]).cubicTo([0, -0.1], [0.6, -0.1], [0.6, 0.3], 6).lineTo([0.6, 1]); return g(0.6)
    case 'W': l([0, 1], [0.22, 0], [0.46, 0.85], [0.7, 0], [0.92, 1]); return g(0.92)
    case 'Y': l([0, 1], [0.32, 0.48], [0.64, 1]); l([0.32, 0.48], [0.32, 0]); return g(0.64)
    case '.': l([0, 0], [0, 0.12]); return g(0)
    default: return g(0.32)
  }
}
export function text(t: string, gap: number, glyph = capital) {
  const pen = new Pen()
  let u = 0
  for (const c of t) { const g = glyph(c); pen.add(g.pen, u); u += g.w + gap }
  return { pen, w: u - gap }
}
/** Strokes of even width along centre-lines, as lettering.ts draws them, with their sides shaded round so the edges share vertices. */
export function strokes(part: Part, paths: XY[][], o: { width: number, depth: number, back?: boolean, place: (u: number, v: number, w: number) => V3 }) {
  const h = o.width / 2, dir = (a: XY, b: XY): XY => { const l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1; return [(b[0] - a[0]) / l, (b[1] - a[1]) / l] }
  for (const raw of paths) {
    const g = raw.filter((q, i) => i === 0 || Math.hypot(q[0] - raw[i - 1][0], q[1] - raw[i - 1][1]) > 1e-6), last = g[g.length - 1]
    const closed = g.length > 2 && Math.hypot(g[0][0] - last[0], g[0][1] - last[1]) < 1e-6, q = closed ? g.slice(0, -1) : g, n = q.length
    if (n < 2) continue
    const E = q.map((c, i) => {
      const a = closed ? q[(i + n - 1) % n] : q[Math.max(0, i - 1)], b = closed ? q[(i + 1) % n] : q[Math.min(n - 1, i + 1)]
      const d0 = i === 0 && !closed ? dir(c, b) : dir(a, c), d1 = i === n - 1 && !closed ? dir(a, c) : dir(c, b), m = dir([0, 0], [d0[0] + d1[0], d0[1] + d1[1]]), l: XY = [-m[1], m[0]]
      const k = h * Math.min(2, 1 / Math.max(0.5, l[0] * -d0[1] + l[1] * d0[0]))
      const at = (s: number, w: number) => o.place(c[0] + l[0] * k * s, c[1] + l[1] * k * s, w), mid = o.place(c[0], c[1], 0)
      return { L: at(1, o.depth), R: at(-1, o.depth), L0: at(1, 0), R0: at(-1, 0), nl: unit(sub(at(1, 0), mid)), nr: unit(sub(at(-1, 0), mid)) }
    })
    for (let i = 0; i < (closed ? n : n - 1); i++) {
      const a = E[i], b = E[(i + 1) % n], f = sub(a.L, a.L0)
      quad(part, a.R, b.R, b.L, a.L, f)
      if (o.back) quad(part, a.R0, b.R0, b.L0, a.L0, mul(f, -1))
      for (const [p0, p1, q1, q0, m0, m1] of [[a.L0, b.L0, b.L, a.L, a.nl, b.nl], [a.R0, b.R0, b.R, a.R, a.nr, b.nr]]) { part.tri(p0, p1, q1, undefined, undefined, undefined, [m0, m1, m1]); part.tri(p0, q1, q0, undefined, undefined, undefined, [m0, m1, m0]) }
    }
    if (!closed) for (const [e, i] of [[E[0], E[1]], [E[n - 1], E[n - 2]]]) quad(part, e.L0, e.R0, e.R, e.L, sub(e.L0, i.L0))
  }
}
/** Letters centred on `c`, reading along `r`, up along `up`, standing out along `o`. */
export function sign(p: Part, t: { pen: Pen, w: number }, c: V3, r: V3, up: V3, o: V3, height: number, width: number, stroke: number, depth: number, back = false) {
  const k = width / t.w
  strokes(p, t.pen.paths, { width: stroke, depth, back, place: (u, v, w) => add(c, add(mul(r, (u - t.w / 2) * k), add(mul(up, (v - 0.5) * height), mul(o, w)))) })
}
/** A disc standing out of a face: front along o, closed rim. */
export function disc(face: Part, rim: Part, c: V3, r: V3, o: V3, R: number, thick: number, n = 16, back = false) {
  const up = UP, P = (a: number, k: number): V3 => add(c, add(mul(o, k), add(mul(r, R * Math.cos(a)), mul(up, R * Math.sin(a)))))
  for (let i = 0; i < n; i++) {
    const a = (2 * Math.PI * i) / n, b = (2 * Math.PI * (i + 1)) / n
    tri(face, add(c, mul(o, thick)), P(a, thick), P(b, thick), o)
    if (back) tri(rim, c, P(a, 0), P(b, 0), mul(o, -1))
    quad(rim, P(a, 0), P(b, 0), P(b, thick), P(a, thick), sub(P((a + b) / 2, 0), c))
  }
}

// ---------------------------------------------------------------------------
// The park

type Mat = 'brick' | 'green' | 'stone' | 'win' | 'lamp' | 'red' | 'roof'
type P = Record<Mat, Part>

/** The back edge of the canopy (lidar), from the right-field end up 3rd Street, round home plate, along King Street, to left field. */
const BACK: XY[] = [
  [-85.7, -62], [-89.6, -40], [-94.4, -16], [-97.3, 0], [-99.2, 20], [-97, 38], [-89, 54.5], [-74.4, 69.6], [-60.2, 80.1],
  [-46, 85.7], [-30, 87.1], [20, 87.1], [36, 85], [52, 82], [68, 79.4], [84, 76.5], [97, 74.2], [108.5, 52], [108.5, 30],
]
const CUM = BACK.reduce<number[]>((c, p, i) => (c.push(i ? c[i - 1] + Math.hypot(p[0] - BACK[i - 1][0], p[1] - BACK[i - 1][1]) : 0), c), [])
const LEN = CUM[CUM.length - 1]
const SEG = BACK.slice(1).map((b, i): XY => { const a = BACK[i], l = CUM[i + 1] - CUM[i]; return [(b[1] - a[1]) / l, -(b[0] - a[0]) / l] })
const NRM = BACK.map((_, i): XY => {
  const a = SEG[Math.max(0, i - 1)], b = SEG[Math.min(SEG.length - 1, i)], c = 1 + a[0] * b[0] + a[1] * b[1]
  return [(a[0] + b[0]) / c, (a[1] + b[1]) / c]
})
function plan(s: number) {
  let k = 0
  while (k < SEG.length - 1 && CUM[k + 1] < s) k++
  const t = (s - CUM[k]) / (CUM[k + 1] - CUM[k])
  return { p: [mix(BACK[k][0], BACK[k + 1][0], t), mix(BACK[k][1], BACK[k + 1][1], t)] as XY, n: [mix(NRM[k][0], NRM[k + 1][0], t), mix(NRM[k][1], NRM[k + 1][1], t)] as XY, k }
}
/** The right-field end is cut along the arcade, not square: stations CUT_L (lower bowl) and CUT_U (decks). END is the lower bowl's fan into the left-field corner. */
const CUT_L = -99, CUT_U = -98, COR = 998, END = 999, SLOPE = -0.338
const at = (s: number, d: number, z: number): V3 => {
  if (s === COR) return [79 - (d - 28.5) * 0.544, 48.4 - (d - 28.5) * 0.839, z]
  if (s === END) return [79.6 - (d - 29.5) * 0.37, 29.8, z]
  if (s < -90) {
    const n = SEG[0], u: XY = [-n[1], n[0]], [cx, cy] = s === CUT_L ? [-57, -63.4] : [-61, -66.4], bx = BACK[0][0] + n[0] * d, by = BACK[0][1] + n[1] * d
    const t = -(by - cy - SLOPE * (bx - cx)) / (u[1] - SLOPE * u[0])
    return [bx + u[0] * t, by + u[1] * t, z]
  }
  // round the tight left-field corner the deck keeps its width instead of folding over itself
  if (d > 24 && s > CUM[15] && s < CUM[17]) {
    const u: XY = [-SEG[15][1], SEG[15][0]], q = (NRM[16][0] * u[0] + NRM[16][1] * u[1]) * 0.6, e: XY = [NRM[16][0] - u[0] * q, NRM[16][1] - u[1] * q]
    const [f, g, t] = s < CUM[16] ? [NRM[15], e, (s - CUM[15]) / (CUM[16] - CUM[15])] : [e, NRM[17], (s - CUM[16]) / (CUM[17] - CUM[16])], c = at(s, 24, z)
    return [c[0] + mix(f[0], g[0], t) * (d - 24), c[1] + mix(f[1], g[1], t) * (d - 24), z]
  }
  const { p, n } = plan(s); return [p[0] + n[0] * d, p[1] + n[1] * d, z]
}
const inward = (s: number): V3 => {
  if (s > 400) return s > COR ? [-0.707, -0.707, 0] : [-0.544, -0.839, 0]
  const n = SEG[plan(s).k]; return [n[0], n[1], 0] }
const soft = (s: number, o: V3): V3 => {
  const k = CUM.findIndex(c => Math.abs(c - s) < 1e-6)
  if (k <= 0 || k >= SEG.length || SEG[k][0] * SEG[k - 1][0] + SEG[k][1] * SEG[k - 1][1] < 0.93) return o
  return unit([NRM[k][0], NRM[k][1], 0])
}
/** Upright side to side axis at s. */
const across = (s: number): V3 => unit(cross(UP, inward(s)))

/** The wall in front of the lower seats (lidar). */
const WALL: XY[] = [[-24.6, -76], [-24.6, -58], [-35, -45.5], [-36.5, -35], [-40.2, -17], [-43.4, 4], [-44.3, 12], [-44, 20], [-41.5, 26.5], [-37, 30.5], [-30, 32.7], [-18, 33.6], [4, 33.2], [24, 31.3], [45, 28.8], [57, 27.4], [73, 28.2]]
function wallAt(s: number) {
  if (s === CUT_L) return 58.8
  if (s === COR) return 50.5
  if (s === END) return 49.5
  const { p, n } = plan(s)
  let best = 60
  for (let i = 1; i < WALL.length; i++) {
    const a = WALL[i - 1], b = WALL[i], ex = b[0] - a[0], ey = b[1] - a[1], det = n[0] * ey - n[1] * ex
    const t = ((a[0] - p[0]) * ey - (a[1] - p[1]) * ex) / det, u = ((a[0] - p[0]) * n[1] - (a[1] - p[1]) * n[0]) / det
    if (u >= -1e-6 && u <= 1 + 1e-6 && t > 35 && t < best) best = t
  }
  return best
}
/** Steel bents: pairs of columns 3.5 m apart, every 13 m from right field to left (lidar). */
const BENTS = Array.from({ length: 27 }, (_, i) => 12.6 + 13 * i).map(s => (s > 255 ? s + 6.9 : s)).filter(s => s < LEN - 2.5)
/** Where the light banks stand on the bents: [from, to, first bent, last bent]. */
const BANKS: [number, number][] = [[14.6, 62], [196.8, 231.4], [254.6, 291.4]]

function stands(p: P, detail: boolean) {
  const { green, roof, win, stone } = p
  const NA = 32, stations = (a: number, b: number, extra: number[]) => {
    const ev: { s: number, aisle?: boolean, cum?: boolean }[] = [...extra, ...CUM].filter(c => c > a && c < b).map(s => ({ s, cum: true }))
    if (detail) for (let i = 0; i < NA; i++) {
      let s = ((i + 0.5) * LEN) / NA
      for (const e of [...extra, ...CUM]) if (Math.abs(e - s) < 1.9) s = e + (s < e ? -1.9 : 1.9)
      if (s > a + 1.8 && s < b - 1.8 && !(s > CUM[15] && s < CUM[16])) ev.push({ s: s + 0.6, aisle: true })
    }
    return ev.sort((x, y) => x.s - y.s)
  }
  const build = (first: number, last: number, a: number, b: number, extra: number[], sec: Sec, holeAt: number[] = [], hole?: Omit<Hole, 'k'>, corner = false) => {
    const ss = [first], cuts: (number | undefined)[] = [], minor = [false], holes: Hole[] = [], ev = stations(a, b, extra)
    if (detail && hole) for (const h of holeAt) ev.push({ s: h - 1.1 }, { s: h + 1.1 })
    ev.sort((x, y) => x.s - y.s)
    for (const e of ev) {
      if (e.aisle) cuts[ss.length - 1] = e.s - 1.2
      ss.push(e.s); minor.push(!e.cum)
    }
    if (corner) { if (detail) for (const e of [COR, last]) { const c = ss.length - 1 + (e === last ? 1 : 0), a = c === ss.length - 1 ? ss[c] : COR; cuts[c] = mix(a, e, 0.9) } ss.push(COR); minor.push(false) }
    ss.push(last); minor.push(false)
    if (detail && hole) for (const h of holeAt) holes.push({ ...hole, k: ss.findIndex(s => Math.abs(s - h + 1.1) < 1e-9) })
    loft(ss, sec, green, at, inward, { cuts, minor, holes, aisle: roof, bend: soft })
  }
  // the lower bowl, from the field wall back under the club deck
  const mains = [CUT_L, -3.9, 8, ...CUM.slice(1, 15), COR, END].map(s => [s, wallAt(s)])
  const front = (s: number) => { for (let i = 1; i < mains.length; i++) if (s <= mains[i][0] + 1e-9) return mix(mains[i - 1][1], mains[i][1], (s - mains[i - 1][0]) / (mains[i][0] - mains[i - 1][0])); return mains[mains.length - 1][1] }
  const lower: Sec = s => {
    const { q, go, rows } = sectionPen(detail), w = front(s)
    go(w, 0, green); go(w, 1.35, green)
    if (detail) { go(w - 0.3, 1.35, green); go(w - 0.3, 1.1, green) }
    if (detail) { rows(w - 1.3, 1.1, 37, 3, 3, green); rows(37, 3, 28.5, 5.1, 3, green) } else { go(w, 1.35, green, 1); go(37, 3, green, 1) }
    go(28.5, 5.1, roof); go(detail ? 24 : 27, 5.1, green); go(detail ? 24 : 27, 0, green)
    return q
  }
  build(CUT_L, END, -4, CUM[14] + 0.01, [-3.9, 8], lower, [32, 80.5, 137.5, 186, 224.5, 262.5], { from: 5, to: 10, floor: 1.3, wall: roof, base: roof }, true)
  // the club deck, the suites and the upper deck in one, back to the steel
  const upper: Sec = () => {
    const { q, go, rows } = sectionPen(detail)
    if (!detail) {
      go(27, 0, green); go(27, 8.9, green); go(29, 8.9, green); go(29, 10, green, 1); go(15.6, 13.9, win); go(15.6, 17, green)
      go(17.6, 17.2, win); go(17.6, 20, green); go(24.6, 20, green); go(24.6, 20.6, green, 1); go(19, 22.9, roof); go(16.2, 22.9, green); go(16.2, 25, green, 1); go(1.6, 34, green)
      go(1.2, 33.2, roof); go(14, 24.4, roof); go(14, 22.3, roof); go(0, 22.3, green); go(0, 21.6, green); go(7, 21.6, green); go(7, 0, green)
      return q
    }
    go(24, 0, green); go(24, 8.9, green); go(29, 8.9, green); go(29, 10.4, green); go(28.8, 10.4, green); go(28.8, 9.9, green)
    rows(28.8, 9.9, 15.6, 13.9, 3, green)
    go(15.6, 13.9, win); go(15.6, 17, green); go(19.3, 17, green); go(19.3, 17.6, roof); go(16.6, 17.6, win); go(16.6, 20, green)
    go(24.6, 20, green); go(24.6, 21.1, green); go(24.4, 21.1, green); go(24.4, 20.4, green)
    rows(24.4, 20.4, 19, 22.9, 2, green); go(19, 22.9, roof); go(16.2, 22.9, roof)
    go(16.2, 25, green); rows(16.2, 25, 1.6, 34, 5, green); go(1.6, 34, green)
    go(1.3, 34, green); go(1.3, 33.2, roof); go(14, 24.4, roof); go(14, 22.3, roof); go(0, 22.3, green); go(0, 21.75, green); go(7, 21.75, green); go(7, 0, green)
    return q
  }
  build(CUT_U, LEN, 5, LEN, [], upper)
  // the canopy: green metal, rising to the front
  const rs = [CUT_U, ...CUM.slice(1)], simple = (g: [number, number, Part][]): Sec => () => g.map(([d, z, m]) => ({ d, z, m }))
  loft(rs, simple([[8, 37.7, green], [8, 38.3, green], [0.1, 37.5, green], [0.1, 37, green]]), green, at, inward, { bend: soft })
  // the dark glazed screen behind the top rows (steel green, so that it does not glow at night)
  loft(rs, simple([[1.15, 34, green], [1.15, 37.2, green], [0.85, 37.2, green], [0.85, 34, green]]), green, at, inward, { bend: soft })
  // the bents, the masts of the light banks standing on some of them
  const base = (s: number) => (s < 64 ? 7.4 : s < 250 ? 22.2 : s < 318 ? 13.8 : s < 340 ? 17.4 : 20.6)
  for (const s of BENTS) {
    const sd = across(s), Q = (e: number, d: number, z: number) => add(at(s, d, z), mul(sd, e)), bank = BANKS.some(([a, b]) => s > a && s < b), z0 = base(s), top = bank ? 52 : 37.1
    if (!detail) {
      const c = at(s, 0.6, 0); post(green, c[0], c[1], z0, top, bank ? 1.5 : 0.8, sd, 0.4, bank ? '-2' : z0 > 17 && s > 300 ? '+2' : '-2+2')
      continue
    }
    for (const e of [-1.75, 1.75]) bar(green, Q(e, 0.55, z0), Q(e, 0.55, top), 0.2, 0.2, s > 318 && s < 320 ? '' : '-0')
    const zs = [z0 + (z0 < 10 ? 6.3 : 0.4), z0 < 10 ? 17.7 : 0, 22.6, 26, 33.7, ...(bank ? [38, 42.1, 47, 51.8] : [])].filter((z, i, a) => z >= z0 && (i === 0 || z > a[i - 1] + 1))
    zs.forEach((z, i) => {
      if (z !== 38) bar(green, Q(-1.75, 0.55, z), Q(1.75, 0.55, z), 0.14, 0.16, '-0+0')
      if (!i || z === 38) return
      // a chevron in each panel, as on the photographs
      const y = zs[i - 1]
      if (y === 22.6) return
      bar(green, Q(-1.7, 0.55, y), Q(0, 0.55, z), 0.1, 0.1, '-0+0'); bar(green, Q(1.7, 0.55, y), Q(0, 0.55, z), 0.1, 0.1, '-0+0')
    })
    bar(green, Q(0, 0.8, 33.9), Q(0, 7.6, 37.5), 0.18, 0.2) // the canopy's strut
    bar(roof, Q(0, 9.8, 22.3), Q(0, 5.2, 31), 0.4, 0.4, '-0+0') // the raking beams under the upper deck
  }
  if (!detail) return
  // single columns between the bents, a girder along the top
  const all = [3, ...BENTS, LEN - 0.6]
  for (let i = 1; i < all.length; i++) {
    const a = all[i - 1], b = all[i], m = (a + b) / 2, c = at(m, 0.55, 0)
    if (b - a > 6 && !BANKS.some(([x, y]) => m > x && m < y && m > 250)) bar(green, [c[0], c[1], base(m)], [c[0], c[1], 37.1], 0.18, 0.18, '+0')
  }
  loft(rs, simple([[0.75, 33.5, green], [0.75, 33.95, green], [0.35, 33.95, green], [0.35, 33.5, green]]), green, at, inward)
  // standing seams, grouped, and the flagpoles on the front edge
  const seam = 33
  for (let i = 0; i < seam; i++) {
    const s = 5 + ((i + 0.5) * (LEN - 6)) / seam
    if (CUM.some(c => Math.abs(c - s) < 0.4)) continue
    bar(green, at(s, 0.25, 37.55), at(s, 7.9, 38.32), 0.07, 0.08, '-0')
    if (i % 3 === 1) bar(roof, at(s + 0.6, 7.85, 38.2), at(s + 0.6, 7.85, 40.6), 0.07, 0.07, '-0')
  }
  // floors of the open concourses at the ends of the stand, with their edge beams
  for (const [a, b, zs] of [[CUT_U, CUM[4], [13.7, 17.5]], [250, LEN, [17.5]]] as [number, number, number[]][]) for (const z of zs) {
    const ss = [a, ...CUM.filter(c => c > (a < 0 ? 5 : a) && c < b), b]
    loft(ss, simple([[7.2, z - 0.35, green], [7.2, z, green], [0.2, z, green], [0.2, z - 0.35, green]]), green, at, inward)
    loft(ss, simple([[0.45, z, green], [0.45, z + 1, green], [0.25, z + 1, green], [0.25, z, green]]), green, at, inward)
  }
  // ways in on the cross-walk of the upper deck: brown-backed boxes against the riser
  for (let i = 0; i < NA; i += 2) {
    const s = ((i + 1) * LEN) / NA
    if (s < 6 || s > LEN - 5 || CUM.some(c => Math.abs(c - s) < 1.7)) continue
    const o = inward(s), sd = across(s)
    box(green, at(s, 17, 24.05), [sd, o, UP], [1.5, 0.95, 1.15], '-2-1')
    box(win, at(s, 17.98, 23.85), [sd, o, UP], [0.8, 0.05, 0.9], '-2-1')
  }
  // mullions of the two rows of suites
  for (let i = 0; i < 32; i++) {
    const s = ((i + 0.5) * LEN) / 32, o = inward(s), sd = across(s)
    if (CUM.some(c => Math.abs(c - s) < 0.5)) continue
    box(green, at(s, 15.68, 15.45), [sd, o, UP], [0.16, 0.12, 1.55], '-1-2+2')
  }
  // ribbon boards on the two fascias
  loft([CUT_U, ...CUM.slice(1)], simple([[24.75, 20.15, win], [24.75, 20.95, green], [24.55, 20.95, green], [24.55, 20.15, green]]), green, at, inward)
  // the two ends: framed windows in the green end walls (photos 2021, 2025)
  for (const [s, dir] of [[CUT_U, -1], [LEN, 1]]) {
    const a = at(s, 0, 0), b = at(s, 10, 0), u = unit(sub(b, a)), k = Math.hypot(...sub(b, a)) / 10
    let o = unit(cross(u, UP)); if (dot(o, sub(at(s === LEN ? LEN : 5, 0, 0), at(s === LEN ? LEN - 9 : 20, 0, 0))) < 0) o = mul(o, -1)
    void dir
    for (const [d, z] of [[8.7, 15.7], [12.2, 15.7], [8.7, 19.4], [12.2, 19.4]]) {
      const c = add(add(a, mul(u, d * k)), [0, 0, z])
      box(win, add(c, mul(o, 0.06)), [u, o, UP], [1.45 * k, 0.08, 1.2], '-1')
      for (const [x, y, w, h] of [[-1.5, 0, 0.1, 1.3], [1.5, 0, 0.1, 1.3], [0, 1.25, 1.6, 0.1], [0, -1.25, 1.6, 0.1]]) box(green, add(add(c, mul(u, x * k)), add([0, 0, y], mul(o, 0.1))), [u, o, UP], [w * k, 0.14, h], '-1')
    }
    // the stepped girder that carries the upper deck past the end wall
    bar(green, add(add(a, mul(u, 14.5 * k)), add([0, 0, 21.4], mul(o, 0.15))), add(add(a, mul(u, 24 * k)), add([0, 0, 19.4], mul(o, 0.15))), 0.25, 0.4)
  }
  void stone
}

/** A bank of lights: an open box truss with rows of lamps to the field, on the masts (lidar: 51.9 to 56.5 m). */
function lights(p: P, detail: boolean) {
  for (const [s0, s1] of BANKS) {
    const a = at(s0, 0.55, 0), b = at(s1, 0.55, 0), u = unit(sub(b, a)), L = Math.hypot(...sub(b, a)), f: V3 = unit(cross(u, UP)), Q = (t: number, w: number, z: number) => add(add(a, mul(u, t)), add(mul(f, w), [0, 0, z]))
    const mid = [p.green, p.win] as const, zc = 54.2
    for (const t of [0.3, L - 0.3]) { const c = Q(t, 0, 0); post(mid[0], c[0], c[1], s0 < 64 ? 7.4 : s0 < 250 ? 22.2 : 13.8, 56.5, detail ? 0.26 : 0.5, u, detail ? 0.26 : 0.4, '-2') }
    if (!detail) { box(p.green, Q(L / 2, 1.4, zc), [u, f, UP], [L / 2, 1.3, 2.3]); box(p.lamp, Q(L / 2, 2.75, zc), [u, f, UP], [L / 2 - 0.5, 0.1, 1.9], '-1'); continue }
    for (const z of [51.9, 54.2, 56.45]) for (const w of [0.1, 2.7]) bar(p.green, Q(0, w, z), Q(L, w, z), 0.13, 0.16)
    const n = Math.round(L / 5)
    for (let i = 0; i <= n; i++) {
      const t = (L * i) / n
      for (const z of [51.9, 56.45]) bar(p.green, Q(t, 0.1, z), Q(t, 2.7, z), 0.1, 0.1, i && i < n ? '-0+0' : '')
      if (i === n) continue
      const e = (L * (i + 1)) / n
      bar(p.green, Q(i % 2 ? t : e, 0.1, 51.9), Q(i % 2 ? e : t, 0.1, 56.45), 0.08, 0.08, '-0+0')
      for (let r = 0; r < 3; r++) box(p.lamp, Q(mix(t, e, 0.5), 3.02, 52.75 + r * 1.45), [u, f, UP], [(e - t) * 0.44, 0.22, 0.5], '-1'), box(p.green, Q(mix(t, e, 0.5), 2.95, 52.75 + r * 1.45), [u, f, UP], [(e - t) * 0.44, 0.15, 0.5], '-0+0+1-2+2')
    }
    for (let r = 1; r < 3; r++) bar(p.green, Q(0, 2.72, 52.02 + r * 1.45), Q(L, 2.72, 52.02 + r * 1.45), 0.12, 0.08)
  }
}

/** Letters of the park's own signs: condensed, with slab serifs (photos 2020, 2021, 2025). Cap height 1. */
function slab(c: string): { pen: Pen, w: number } {
  const p = new Pen(), T = Math.PI, l = (...q: XY[]) => { p.moveTo(q[0]); q.slice(1).forEach(r => p.lineTo(r)) }
  const foot = (x: number, r = 0.14) => l([x - r, 0.05], [x + r, 0.05]), head = (x: number, r = 0.14) => l([x - r, 0.95], [x + r, 0.95])
  switch (c) {
    case 'O': p.moveTo([0.09, 0.3]).lineTo([0.09, 0.7]).cubicTo([0.09, 1.04], [0.53, 1.04], [0.53, 0.7], 5).lineTo([0.53, 0.3]).cubicTo([0.53, -0.04], [0.09, -0.04], [0.09, 0.3], 5); return { pen: p, w: 0.62 }
    case 'R': l([0.15, 0.05], [0.15, 0.95]); foot(0.15); p.moveTo([0, 0.95]).lineTo([0.36, 0.95]).arc([0.36, 0.73], -T, 5).lineTo([0.15, 0.51]); l([0.36, 0.51], [0.55, 0.05], [0.68, 0.05]); return { pen: p, w: 0.68 }
    case 'A': l([0.12, 0.05], [0.35, 0.95], [0.58, 0.05]); foot(0.12, 0.12); foot(0.58, 0.12); l([0.2, 0.33], [0.5, 0.33]); return { pen: p, w: 0.7 }
    case 'C': p.moveTo([0.53, 0.68]).cubicTo([0.53, 1.04], [0.09, 1.04], [0.09, 0.7], 5).lineTo([0.09, 0.3]).cubicTo([0.09, -0.04], [0.53, -0.04], [0.53, 0.32], 5); return { pen: p, w: 0.62 }
    case 'L': l([0.15, 0.95], [0.15, 0.05]); head(0.15); l([0, 0.05], [0.55, 0.05], [0.55, 0.28]); return { pen: p, w: 0.6 }
    case 'E': l([0.15, 0.95], [0.15, 0.05]); l([0, 0.05], [0.55, 0.05], [0.55, 0.26]); l([0, 0.95], [0.55, 0.95], [0.55, 0.74]); l([0.15, 0.52], [0.42, 0.52]); return { pen: p, w: 0.6 }
    case 'P': l([0.15, 0.05], [0.15, 0.95]); foot(0.15); p.moveTo([0, 0.95]).lineTo([0.36, 0.95]).arc([0.36, 0.7], -T, 5).lineTo([0.15, 0.45]); return { pen: p, w: 0.62 }
    case 'K': l([0.15, 0.05], [0.15, 0.95]); foot(0.15); head(0.15); l([0.55, 0.95], [0.17, 0.42]); l([0.28, 0.58], [0.58, 0.05]); head(0.55, 0.11); foot(0.58, 0.12); return { pen: p, w: 0.72 }
    default: return { pen: p, w: 0.3 }
  }
}

/** The scoreboard's own frame: s along it from the cove end, o toward home plate, z up. */
const SB: XY = [64, -103.3], SU: V3 = [0.6506, 0.7594, 0], SO: V3 = [-0.7594, 0.6506, 0]
const S = (s: number, o: number, z: number): V3 => [SB[0] + SU[0] * s + SO[0] * o, SB[1] + SU[1] * s + SO[1] * o, z]
const S2 = (s: number, o: number): XY => [S(s, o, 0)[0], S(s, o, 0)[1]]
function scoreboard(p: P, detail: boolean) {
  const { green, win, stone, red, roof } = p, ax: [V3, V3, V3] = [SU, SO, UP], D = 7.4
  for (const s of [1, 56]) {
    const m = s + 3.75
    if (!detail) {
      for (const e of [0, 7.4]) for (const o of [-2.3, 1.7]) bar(green, S(s + e, o, D), S(s + e, o, 55.5), 0.35, 0.35, '-0')
      box(green, S(m, 0.4, 50.4), ax, [4, 1.3, 5.2]); box(p.lamp, S(m, 1.78, 50.4), ax, [3.6, 0.1, 4.8], '-1')
      for (const [z, h] of [[35.5, 3.9], [26, 3.9], [15.4, 4.8]]) box(roof, S(m, 1.6, z), ax, [3.5, 0.5, h])
      bar(green, S(m, -2.3, 30), S(m, -8, D), 0.6, 0.5, '+0')
      continue
    }
    for (const e of [0, 7.4]) for (const o of [-2.3, 1.7]) bar(green, S(s + e, o, D), S(s + e, o, 55.5), 0.26, 0.26, '-0')
    const zs = [D + 5, 23, 28, 37, 45.2, 48.1, 50.9, 53.6, 55.4]
    zs.forEach((z, i) => {
      for (const o of [-2.3, 1.7]) bar(green, S(s, o, z), S(s + 7.4, o, z), 0.12, 0.15, '-0+0')
      for (const e of [0, 7.4]) bar(green, S(s + e, -2.3, z), S(s + e, 1.7, z), 0.12, 0.15, '-0+0')
      if (i > 4) return
      const y = i ? zs[i - 1] : D, f = i % 2 ? 1 : 0
      for (const e of [0, 7.4]) bar(green, S(s + e, f ? -2.3 : 1.7, y), S(s + e, f ? 1.7 : -2.3, z), 0.09, 0.09, '-0+0')
      bar(green, S(s + f * 7.4, -2.3, y), S(s + (1 - f) * 7.4, -2.3, z), 0.09, 0.09, '-0+0')
    })
    bar(green, S(s, 1.7, 39.8), S(s + 7.4, 1.7, 45), 0.14, 0.14, '-0+0'); bar(green, S(s + 7.4, 1.7, 39.8), S(s, 1.7, 45), 0.1, 0.1, '-0+0')
    for (let r = 0; r < 6; r++) for (let i = 0; i < 2; i++) box(p.lamp, S(s + 0.4 + (i + 0.5) * 3.3, 2.05, 45.88 + r * 1.68), ax, [1.5, 0.28, 0.6], '-1'), box(green, S(s + 0.4 + (i + 0.5) * 3.3, 1.92, 45.88 + r * 1.68), ax, [1.5, 0.15, 0.6], '-0+0+1-2+2')
    // the boards on the towers, left blank
    for (const [z, h] of [[35.5, 3.9], [26, 3.9], [15.4, 4.8]]) { box(green, S(m, 1.75, z), ax, [3.55, 0.3, h]); box(roof, S(m, 2.08, z), ax, [3.25, 0.09, h - 0.3], '-1') }
    // raking legs behind, and the platform beside the lamps
    for (const e of [0.4, 7]) { bar(green, S(s + e, -2.3, 30), S(s + e, -8, D), 0.24, 0.24, '+0'); bar(green, S(s + e, -2.3, 16), S(s + e, -6, 16), 0.13, 0.13); bar(green, S(s + e, -2.3, D), S(s + e, -6, 16), 0.1, 0.1, '-0') }
    box(green, S(m, -2, 48), ax, [4.6, 1.4, 0.12])
  }
  // the board: one screen since 2019, with a header band
  const B0 = 9, B1 = 55.4, bm = (B0 + B1) / 2, hw = (B1 - B0) / 2
  box(green, S(bm, 1.1, 24.6), ax, [hw, 0.7, 10.4])
  const panes: [number, number, number, number][] = detail ? [[B0 + 0.4, B1 - 0.4, 14.6, 31.2], [B0 + 0.4, B0 + 13.4, 31.6, 34.7], [B0 + 13.8, B1 - 13.8, 31.6, 34.7], [B1 - 13.4, B1 - 0.4, 31.6, 34.7]] : [[B0 + 0.5, B1 - 0.5, 14.7, 34.5]]
  for (const [a, b, z0, z1] of panes) box(win, S((a + b) / 2, 1.9, (z0 + z1) / 2), ax, [(b - a) / 2, 0.12, (z1 - z0) / 2], '-1')
  // the green wall under it, the batter's eye
  box(green, S(31.8, 3.9, 6.2), ax, [11.9, 0.9, 6.2], '-2'); box(green, S(31.8, 1.4, 10.8), ax, [22.8, 0.5, 3.5], '-2')
  if (detail) for (const s of [22.4, 41]) for (const z of [9, 11.2]) box(win, S(s, 4.84, z), ax, [1.4, 0.06, 0.45], '-1')
  // the open arch over the board: clock, flagpoles, the name
  const arc = (x: number): number => 43 - 3.5 * ((x - bm) / 15.8) ** 2, n = detail ? 12 : 6
  for (const o of detail ? [-0.6, 0.6] : [0]) chain(green, Array.from({ length: n + 1 }, (_, i) => { const x = bm - 15.8 + (31.6 * i) / n; return S(x, o, arc(x)) }), SO, detail ? 0.14 : 0.4, detail ? 0.2 : 0.5)
  for (let i = 0; i <= (detail ? 8 : 2); i++) {
    const x = bm - 15.8 + (31.6 * i) / (detail ? 8 : 2)
    if (!detail) { if (i !== 1) bar(green, S(x, 0.8, 34.8), S(x, 0, arc(x)), 0.35, 0.35, '-0+0'); continue }
    const tall = i === 4 ? 50.7 : i === 3 || i === 5 ? 49.8 : i === 2 || i === 6 ? 49 : i === 1 || i === 7 ? 45.4 : 44
    if (i !== 4) bar(green, S(x, 0.8, 34.7), S(x, 0, arc(x)), 0.16, 0.16, '-0')
    bar(green, S(x, -0.6, arc(x)), S(x, 0.6, arc(x)), 0.1, 0.1, '-0+0')
    bar(roof, S(x, -0.7, arc(x) - 0.2), S(x, -0.7, tall), 0.08, 0.08, '-0')
    if (i === 8 || i === 3 || i === 4) continue
    const y = x + 31.6 / 8
    bar(green, S(i < 4 ? x : y, 0.8, 34.7), S(i < 4 ? y : x, 0, arc(i < 4 ? y : x) - 0.2), 0.11, 0.11, '-0+0')
  }
  box(green, S(bm, 0.2, 36.6), ax, [detail ? 0.4 : 0.8, 0.4, 2])
  disc(green, green, S(bm, 0.2, 39.4), SU, SO, 2.95, 0.7, detail ? 20 : 12, true)
  disc(stone, stone, S(bm, 0.9, 39.4), SU, SO, 2.55, 0.14, detail ? 20 : 12)
  if (detail) {
    for (let h = 0; h < 12; h += 3) { const a = (h * Math.PI) / 6, r = add(mul(SU, Math.sin(a)), [0, 0, Math.cos(a)]); box(green, add(S(bm, 1.07, 39.4), mul(r, 2.1)), [r, unit(cross(r, SO)), SO], [h % 3 ? 0.18 : 0.3, 0.07, 0.07], '-2') }
    for (const [a, l] of [[-1.05, 1.3], [1.05, 1.9]]) { const r = add(mul(SU, -Math.sin(a)), [0, 0, Math.cos(a)]); box(green, add(S(bm, 1.1, 39.4), mul(r, l / 2 - 0.2)), [r, unit(cross(r, SO)), SO], [l / 2 + 0.2, 0.1, 0.1], '-2') }
    // two blank sponsor boards
    for (const x of [20.6, 43.9]) disc(roof, green, S(x, 0.3, 37.9), SU, SO, 2.6, 0.35, 12, true)
    // the name on the arch; the reader looks along -SO with SU to the left
    const t = text('ORACLE PARK', 0.14, slab), k = 19.2 / t.w
    strokes(red, t.pen.paths, { width: 0.17, depth: 0.45, back: true, place: (u, v, w) => { const x = bm + (t.w / 2 - u) * k; return S(x, 0.75 + w, arc(x) - 0.15 + v * 2.95) } })
    for (const i of [-9, -6, -3, 0, 3, 6, 9]) bar(green, S(bm + i, 0.55, arc(bm + i)), S(bm + i, 0.55, arc(bm + i) + 2.4), 0.09, 0.09, '-0')
    // catwalks and braces behind
    for (const z of [12.6, 23, 28, 32.5]) box(green, S(bm, -1.4, z), ax, [hw, 1.6, 0.14])
    for (let i = 0; i < 6; i++) { const a = B0 + (i * (B1 - B0)) / 6, b = a + (B1 - B0) / 6; bar(green, S(a, -2.7, i % 2 ? 23 : 12.7), S(b, -2.7, i % 2 ? 12.7 : 23), 0.17, 0.17, '-0+0'); if (i) bar(green, S(a, -2.7, D), S(a, -2.7, 34.8), 0.2, 0.2, '-0') }
  } else for (const x of [20, 31.8, 44]) bar(green, S(x, -2, D), S(x, 0.8, 26), 0.5, 0.4, '-0+0')
}

/** The outfield: the arcade on the cove, the decks, the bleachers. */
const COVE_W: XY = [-98.3, -57.7], COVE_E: XY = [75.6, -116.6], CU: XY = [0.9471, -0.321], CO: XY = [-0.321, -0.9471]
const ARCH = 27
function outfield(p: P, detail: boolean) {
  const { brick, green, stone, win, roof, red } = p, D = 7.4
  // the deck behind right and centre field and along the 2nd Street side
  const RF: XY[] = [[-58, -63.2], [-24.6, -74.4], [7.7, -84.6], [36, -91]]
  const deck: XY[] = [COVE_W, COVE_E, [81.5, -111], [76.2, -106.5], [89.3, -92.6], [94.6, -96.6], [100, -98], [110.5, -97], [117.8, -92.8], [119.5, -90], [119.5, 28.8], [72.5, 28.8], [75.2, 25.8], [100, 25.8], [100, -47.5], S2(60.5, 3.2), S2(0.6, 3.2), ...[...RF].reverse(), [-80.2, -55.6]]
  mass(brick, roof, deck, 0, D, { skip: detail ? [0, 9, 17, 18] : [0, 17, 18] })
  // openings between the piers on the 2nd Street side (lidar)
  if (detail) facade(brick, [119.5, -90], [119.5, 28.8], [1, 0], 0, D, [6, 17, 32, 45, 58, 71, 84, 97].map((u): Op => ({ u0: u - 2, u1: u + 2, z0: 0.7, z1: 4.8, depth: 0.7, back: green })))
  const L = Math.hypot(COVE_E[0] - COVE_W[0], COVE_E[1] - COVE_W[1]), pitch = (L - 4.6) / ARCH
  facade(stone, COVE_W, COVE_E, CO, 0, 8.55, Array.from({ length: ARCH }, (_, i): Op => ({ u0: 2.3 + i * pitch + 0.75, u1: 2.3 + (i + 1) * pitch - 0.75, z0: 0.65, z1: 6.4, rise: 1.35, depth: detail ? 1 : 0.7, back: i < 8 && i > 1 ? win : green, bar: green, segs: detail ? 6 : 2, v: detail ? 1 : 0, h: [] })))
  course(roof, COVE_W, COVE_E, CO, 7.2, 7.5, 0.12)
  // the parapet's back and top
  const back = (q: XY, k: number): XY => [q[0] - CO[0] * k, q[1] - CO[1] * k]
  quad(stone, v3(back(COVE_W, 0.6), D), v3(back(COVE_E, 0.6), D), v3(back(COVE_E, 0.6), 8.55), v3(back(COVE_W, 0.6), 8.55), [-CO[0], -CO[1], 0])
  quad(stone, v3(COVE_W, 8.55), v3(COVE_E, 8.55), v3(back(COVE_E, 0.6), 8.55), v3(back(COVE_W, 0.6), 8.55), UP)
  for (const [q, s] of [[COVE_W, -1], [COVE_E, 1]] as [XY, number][]) quad(stone, v3(q, D), v3(back(q, 0.6), D), v3(back(q, 0.6), 8.55), v3(q, 8.55), [CU[0] * s, CU[1] * s, 0])
  if (detail) for (let i = 0; i <= ARCH; i += 2) { const t = 2.3 + i * pitch, c: V3 = [COVE_W[0] + CU[0] * t + CO[0] * 0.35, COVE_W[1] + CU[1] * t + CO[1] * 0.35, 5.6]; box(green, c, [[CU[0], CU[1], 0], [CO[0], CO[1], 0], UP], [0.22, 0.4, 0.3], '-1') }
  // the ramp down to the promenade at the ballpark's corner
  const R: XY[] = [[76.2, -106.5], [81.5, -111], [94.6, -96.6], [89.3, -92.6]]
  for (const [i, j, h] of [[0, 3, 1], [1, 2, -1]]) tri(stone, v3(R[i], 0), v3(R[j], 0), v3(R[i], D), mul([0.7, 0.714, 0], h * -1).map((_, x) => [-0.742 * h, 0.67 * h, 0][x]) as V3)
  quad(roof, v3(R[0], D), v3(R[1], D), v3(R[2], 0), v3(R[3], 0), UP)

  // right field: the brick wall with its archways, the seats behind it on the arcade's deck
  const wallN = (a: XY, b: XY): XY => { const l = Math.hypot(b[0] - a[0], b[1] - a[1]); return [-(b[1] - a[1]) / l * (b[0] > a[0] ? 1 : -1), (b[0] - a[0]) / l * (b[0] > a[0] ? 1 : -1)] }
  for (const [k, us] of [[1, [5, 9.4, 13.8, 18.2, 22.6, 28.4]], [2, [4, 13.5, 18, 22.5]]] as [number, number[]][]) {
    const a = RF[k], b = RF[k + 1], n = wallN(a, b), l = Math.hypot(b[0] - a[0], b[1] - a[1])
    facade(brick, a, b, n, 0, 8.3, us.map((u): Op => ({ u0: u - 1.7, u1: u + 1.7, z0: 0.6, z1: 5.4, rise: 1.4, depth: 0.8, back: green, bar: green, segs: detail ? 6 : 2, v: 0, h: [] })))
    course(stone, a, b, n, 8.25, 8.5, 0.2, 0.07, '')
    for (const [q, m] of [[a, -1], [b, 1]] as [XY, number][]) quad(brick, v3(q, D), v3([q[0] - n[0] * 0.35, q[1] - n[1] * 0.35], D), v3([q[0] - n[0] * 0.35, q[1] - n[1] * 0.35], 8.3), v3(q, 8.3), [(b[0] - a[0]) * m, (b[1] - a[1]) * m, 0])
    const bk = (q: XY, m: number): XY => [q[0] - n[0] * m, q[1] - n[1] * m]
    quad(brick, v3(bk(a, 0.35), D), v3(bk(b, 0.35), D), v3(bk(b, 0.35), 8.3), v3(bk(a, 0.35), 8.3), [-n[0], -n[1], 0]); quad(stone, v3(a, 8.3), v3(b, 8.3), v3(bk(b, 0.35), 8.3), v3(bk(a, 0.35), 8.3), UP)
    const rows = detail ? 2 : 1
    for (let r = 0; r < rows; r++) {
      const m0 = 1.2 + r * 1.7, h = detail ? 0.3 + 0.4 * r : 0.6, w = detail ? 0.85 : 1.7
      for (let c = 0; c < (detail ? 2 : 1); c++) { const cc = detail ? 2 : 1, t = ((c + 0.5) / cc) * l; box(green, [mix(a[0], b[0], t / l) - n[0] * (m0 + w), mix(a[1], b[1], t / l) - n[1] * (m0 + w), D + h], [[(b[0] - a[0]) / l, (b[1] - a[1]) / l, 0], [n[0], n[1], 0], UP], [l / cc / 2 - (detail ? 0.7 : 0.4), w, h], '-2') }
    }
  }
  if (detail) {
    // four brick piers with flagpoles on the port walk, a shelter, the cable car (lidar)
    for (const [x, y] of [[-19.6, -82], [-13.5, -84], [-1.1, -88.2], [5.2, -90.4]] as XY[]) { post(brick, x, y, D, 10.8, 0.8, [CU[0], CU[1], 0], 0.8); post(stone, x, y, 10.8, 11.2, 0.95, [CU[0], CU[1], 0], 0.95, ''); post(roof, x, y, 11.2, 17, 0.09, [1, 0, 0], 0.09) }
    for (const x of [-44.6, -39, -33]) { const y = -77.2 + (x + 39) * -0.34; post(green, x, y, D, 11, 0.12) }
    box(green, [-38.7, -77.4, 11.1], [[CU[0], CU[1], 0], [-CO[0], -CO[1], 0], UP], [8.2, 1.3, 0.2])
    const cc: V3 = [58, -105.3, 0], cx: V3 = [0.93, -0.367, 0], cy: V3 = [0.367, 0.93, 0]
    box(brick, [cc[0], cc[1], 8.3], [cx, cy, UP], [4.3, 1.15, 0.8], '-2'); box(win, [cc[0], cc[1], 9.55], [cx, cy, UP], [2.4, 1, 0.5], '-2+2'); box(stone, [cc[0], cc[1], 10.2], [cx, cy, UP], [4.4, 1.25, 0.16])
    for (const a of [-4.1, -2.6, 2.6, 4.1]) for (const b of [-1.05, 1.05]) post(stone, cc[0] + cx[0] * a + cy[0] * b, cc[1] + cx[1] * a + cy[1] * b, 9.1, 10.1, 0.08, cx, 0.08, '')
    // flags on the arcade's far end
    for (const [x, y, z] of [[44.5, -100.6, 26], [41, -103, 21], [49, -99, 21]]) post(roof, x, y, D, z, 0.11)
  }
  // foul poles: right field to 33 m, left field to 27.5 m (lidar), with their mesh wings
  for (const [x, y, z, h] of [[-23.9, -73.9, 33, 8.4], [74.2, 26.6, 27.5, 1.2]]) {
    const w = unit([-23 - x, 19 - y, 0])
    post(stone, x, y, 0, z, detail ? 0.2 : 0.35, w)
    if (detail) { box(stone, [x + w[0] * 0.75, y + w[1] * 0.75, (z + h + 4) / 2], [w, unit(cross(UP, w)), UP], [0.42, 0.05, (z - h - 4) / 2]) }
  }

  // centre field in the scoreboard's frame: the fence, the bullpens' walls, two raised bleachers, the covered pit
  const wall = (a: XY, b: XY, z: number, r = 0.18) => { const u = unit([b[0] - a[0], b[1] - a[1], 0]); box(green, [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2, z / 2], [u, unit(cross(UP, u)), UP], [Math.hypot(b[0] - a[0], b[1] - a[1]) / 2, r, z / 2], '-2') }
  wall(S2(-9.6, 30.5), S2(56.6, 30.5), 2.45)
  for (const s of [20.4, 26.4]) wall(S2(s, 30.3), S2(s, 25.4), 2.45)
  const block = (a: number, b: number, cut: (s: number, d: number) => number, n: number) => bank(S2(a, 24.5), S2(b, 24.5), [-SO[0], -SO[1]], () => {
    const { q, go, rows } = sectionPen(detail)
    // written with d negative: bank() measures back from the front
    go(0, 0, green); go(0, 3.7, green)
    if (detail) { go(-0.15, 3.7, green); go(-0.15, 2.8, roof) } else go(-0.15, 2.9, roof)
    go(-2.2, 2.85, green)
    rows(-2.2, 2.85, -20.4, 7.2, 6, green)
    go(-20.4, 7.2, roof); go(-21.4, 7.2, green); go(-21.4, 0, green)
    return q
  }, green, roof, n, detail, cut)
  block(-7.6, 20, (s, d) => (s === 0 ? 0.376 * d : s), 3)
  block(43.7, 54, (s, d) => (s > 10.2 ? s + d * 0.315 : s), 2)
  // the pit between them under its dark cover
  mass(green, green, [S2(20.4, 25), S2(43.3, 25), S2(43.3, 13), S2(20.4, 13)], 0, 2.75)
  // left field: the bleachers from their 2.6 m wall to the deck
  bank([76.5, 21], [76.5, -46.5], [1, 0], () => {
    const { q, go, rows } = sectionPen(detail)
    go(0, 0, green); go(0, 2.9, green)
    if (detail) { go(-0.3, 2.9, green); go(-0.3, 2.5, green) } else go(-0.3, 2.6, green, 1)
    rows(-1.3, 2.5, -22, 7.3, 7, green)
    go(-22, 7.4, roof); go(-23.6, 7.4, green); go(-23.6, 0, green)
    return q
  }, green, roof, 8, detail, undefined, [{ from: 5, to: 9, floor: 0.5, wall: roof, base: roof }])
  // the fan deck: red paving, the small diamond's fence, stalls, the umbrella terrace
  mass(red, red, [[103.6, 26.6], [118.7, 26.6], [118.7, -45.6], [103.6, -45.6]], D, D + 0.1)
  if (detail) ringWalls(green, [[104.9, 13], [118.6, 13], [118.6, -1.6], [104.9, -1.6]], D, 8.6)
  if (detail) { ringWalls(green, [[105.1, 12.8], [118.4, 12.8], [118.4, -1.4], [105.1, -1.4]], D, 8.6, true); const g: XY[] = [[104.9, 13], [118.6, 13], [118.6, -1.6], [104.9, -1.6]], q = insetRing(g, 0.2); g.forEach((a, i) => quad(green, v3(a, 8.6), v3(g[(i + 1) % 4], 8.6), v3(q[(i + 1) % 4], 8.6), v3(q[i], 8.6), UP)); lid(green, [[107, 11], [117, 11], [117, 0.5]], D + 0.2); ringWalls(green, [[107, 11], [117, 11], [117, 0.5]], D, D + 0.2) }
  mass(green, green, [[111.4, -46.4], [119.2, -46.4], [119.2, -61.6], [111.4, -56.6]], D, 11.2)
  mass(green, green, [[114, -72], [119.2, -72], [119.2, -84.8], [114, -84.8]], D, 10.4)
  if (detail) for (const [x, y, h, z] of [[105.5, -79.3, 3.4, 10.3], [114.6, -65.6, 3.2, 10.2], [113.7, 24, 3, 11]] as [number, number, number, number][]) { // tents
    for (const a of [-1, 1]) for (const b of [-1, 1]) post(green, x + a * h * 0.85, y + b * h * 0.85, D, z, 0.09, UP[0] ? UP : [1, 0, 0], 0.09)
    const g: XY[] = [[x - h, y - h], [x + h, y - h], [x + h, y + h], [x - h, y + h]]
    g.forEach((a, i) => { const b = g[(i + 1) % 4]; tri(red, v3(a, z), v3(b, z), [x, y, z + 1.4], [(a[0] + b[0]) / 2 - x, (a[1] + b[1]) / 2 - y, 3]) }); lid(red, g, z, false)
  }
  {
    // the curved pergola on the corner of the terrace, and its small corner tower
    const n = detail ? 8 : 3, arcP = (r: number, i: number): XY => { const a = Math.PI * (1.245 + (0.33 * i) / n); return [103.8 + r * Math.cos(a), -69 + r * Math.sin(a)] }
    const g: XY[] = [...Array.from({ length: n + 1 }, (_, i) => arcP(29, i)), ...Array.from({ length: n + 1 }, (_, i) => arcP(24.2, n - i))]
    mass(green, green, g, 10, 10.4, { under: true })
    for (let i = 0; i <= n; i += detail ? 2 : 3) for (const r of [28.2, 24.6]) { const q = arcP(i > 2 || r < 28 ? r : 27.2, Math.min(n - 0.15, Math.max(0.15, i))); post(stone, q[0], q[1], D, 10, detail ? 0.22 : 0.35, [1, 0, 0], detail ? 0.22 : 0.35, '-2+2') }
    const T: XY[] = [[111.6, -95.6], [115.6, -95.6], [115.6, -91.6], [111.6, -91.6]]
    mass(brick, roof, T, 0, 11.4); T.forEach((a, i) => { const b = T[(i + 1) % 4], e = (q: XY): V3 => [113.6 + (q[0] - 113.6) * 1.15, -93.6 + (q[1] + 93.6) * 1.15, 11.45]; tri(green, e(a), e(b), [113.6, -93.6, 13.6], [(a[0] + b[0]) / 2 - 113.6, (a[1] + b[1]) / 2 + 93.6, 2]); tri(green, e(a), e(b), [113.6, -93.6, 11.45], [0, 0, -1]) })
  }
  // concession stands on the port walk
  mass(brick, roof, [[37, -95.4], [51, -99.8], [50, -103.4], [36.2, -99.2]], D, 9.8)
  mass(green, green, [[65.4, -109.4], [71.9, -111.6], [71.2, -114.3], [64.7, -112.1]], D, 10.2)
}

/** The Coca-Cola bottle: 24.4 m of open steel ribs lying at 24 degrees, its red label, on legs (lidar axis). */
function bottle(p: P, detail: boolean) {
  const { green, red, stone } = p
  const B: V3 = [107.9, -10.9, 11], T: V3 = [115.1, -31.6, 21], w = unit(sub(T, B)), Lb = Math.hypot(...sub(T, B)), e1 = unit(cross(UP, w)), e2 = cross(w, e1)
  // radius by the distance along, from the lidar and the photo
  const prof: XY[] = [[0, 2.7], [1, 3], [3.6, 2.95], [7, 2.55], [9.6, 3], [11.6, 3.45], [16, 3.55], [18, 2.85], [20.2, 1.95], [22.6, 1.4], [23.4, 1.55], [Lb, 1.45]]
  const Q = (s: number, r: number, a: number): V3 => add(add(B, mul(w, s)), add(mul(e1, r * Math.cos(a)), mul(e2, r * Math.sin(a))))
  const skin = (part: Part, g: XY[], n: number, inside = false) => {
    for (let k = 1; k < g.length; k++) for (let i = 0; i < n; i++) {
      const a = (2 * Math.PI * i) / n, b = (2 * Math.PI * (i + 1)) / n, m = sub(Q(0, 1, (a + b) / 2), B)
      const nr = (x: number, k2: number): V3 => { const d = g[Math.min(g.length - 1, k2 + 1)], c = g[Math.max(0, k2 - 1)], l = Math.hypot(d[0] - c[0], d[1] - c[1]) || 1; return mul(add(mul(sub(Q(0, 1, x), B), (d[0] - c[0]) / l), mul(w, -(d[1] - c[1]) / l)), inside ? -1 : 1) }
      const A = Q(g[k - 1][0], g[k - 1][1], a), Bb = Q(g[k - 1][0], g[k - 1][1], b), C = Q(g[k][0], g[k][1], b), D = Q(g[k][0], g[k][1], a)
      void m
      part.tri(A, Bb, C, undefined, undefined, undefined, [nr(a, k - 1), nr(b, k - 1), nr(b, k)]); part.tri(A, C, D, undefined, undefined, undefined, [nr(a, k - 1), nr(b, k), nr(a, k)])
    }
  }
  if (!detail) {
    skin(green, prof.filter((_, i) => i !== 1 && i !== 4 && i !== 9), 9)
    for (const [s, o] of [[0, -1], [Lb, 1]]) { const r = s ? 1.45 : 2.7; for (let i = 1; i < 8; i++) tri(green, Q(s, r, 0), Q(s, r, (i * Math.PI) / 4.5), Q(s, r, ((i + 1) * Math.PI) / 4.5), mul(w, o)) }
    skin(red, [[11.2, 3.4], [11.3, 3.62], [16.3, 3.72], [16.4, 3.5]], 9)
  } else {
    const at2 = (s: number) => { for (let i = 1; i < prof.length; i++) if (s <= prof[i][0]) return mix(prof[i - 1][1], prof[i][1], (s - prof[i - 1][0]) / (prof[i][0] - prof[i - 1][0])); return 1.45 }
    // stringers and hoops; the label hides the middle of them
    for (let i = 0; i < 10; i++) {
      const a = (Math.PI * i) / 5 + 0.13, sd = add(mul(e1, -Math.sin(a)), mul(e2, Math.cos(a)))
      chain(green, prof.filter(q => q[0] < 11).concat([[11.4, 3.4]]).map(([s, r]) => Q(s, r - 0.1, a)), sd, 0.09, 0.14)
      chain(green, ([[16.2, 3.45], ...prof.filter(q => q[0] > 16.5)] as XY[]).map(([s, r]) => Q(s, r - 0.1, a)), sd, 0.08, 0.12)
    }
    const hoop = (s: number, r: number, t: number, n = 12) => {
      const g: XY[] = [[s - t, r], [s + t, r], [s + t, r - 0.3], [s - t, r - 0.3], [s - t, r]]
      const N = (k: number, a: number): V3 => unit(add(mul(w, g[k][0] - s), mul(sub(Q(0, 1, a), B), g[k][1] > r - 0.1 ? 0.12 : -0.12)))
      for (let k = 1; k < 5; k++) for (let i = 0; i < n; i++) { const a = (2 * Math.PI * i) / n, b = (2 * Math.PI * (i + 1)) / n, A = Q(...g[k - 1], a), C = Q(...g[k], b); green.tri(A, Q(...g[k - 1], b), C, undefined, undefined, undefined, [N(k - 1, a), N(k - 1, b), N(k, b)]); green.tri(A, C, Q(...g[k], a), undefined, undefined, undefined, [N(k - 1, a), N(k, b), N(k, a)]) }
    }
    for (const s of [0.1, 2.8, 5.6, 8.4, 18, 20.2, 22.2]) hoop(s, at2(s) + 0.1, s < 1 ? 0.16 : 0.11)
    hoop(Lb - 0.2, 1.75, 0.3)
    const lab: XY[] = [[11.2, 3.5], [11.2, 3.66], [12.6, 3.8], [15, 3.8], [16.4, 3.66], [16.4, 3.5]]
    skin(red, lab, 20); skin(red, [[11.2, 3.5], [12.6, 3.62], [15, 3.62], [16.4, 3.5]], 20, true)
    for (const [s, o] of [[11.2, -1], [16.4, 1]]) for (let i = 0; i < 20; i++) { const a = (Math.PI * i) / 10, b = (Math.PI * (i + 1)) / 10; quad(red, Q(s, 3.5, a), Q(s, 3.5, b), Q(s, 3.66, b), Q(s, 3.66, a), mul(w, o)) }
    // the script round the label, traced from the April 2026 photograph; it reads round the bottle, its top to the neck
    const pen = new Pen()
    // C o c a - C o l a
    pen.moveTo([0.95, 1.2]).cubicTo([0.8, 1.75], [0.1, 1.5], [0.05, 0.7], 6).cubicTo([0.02, 0.05], [0.7, 0], [0.95, 0.35], 6)
    pen.circle([1.35, 0.45], 0.22, 0.3, 9); pen.moveTo([2.15, 0.65]).cubicTo([1.8, 0.95], [1.65, 0.3], [1.85, 0.18], 5).lineTo([2.15, 0.3])
    pen.circle([2.5, 0.43], 0.2, 0.28, 9); pen.moveTo([2.75, 0.72]).lineTo([2.74, 0.2]).lineTo([2.95, 0.25]); pen.moveTo([3.05, 0.6]).lineTo([3.35, 0.6])
    pen.moveTo([4.5, 1.2]).cubicTo([4.35, 1.75], [3.65, 1.5], [3.6, 0.7], 6).cubicTo([3.57, 0.05], [4.25, 0], [4.5, 0.35], 6)
    pen.circle([4.9, 0.45], 0.22, 0.3, 9); pen.moveTo([5.3, 0.3]).cubicTo([5.65, 1.9], [5.75, 1.3], [5.45, 0.5], 6).lineTo([5.6, 0.15]).lineTo([5.8, 0.3])
    pen.circle([6.1, 0.43], 0.2, 0.28, 9); pen.moveTo([6.35, 0.72]).lineTo([6.34, 0.2]).lineTo([6.55, 0.25])
    // home plate's side of the bottle: the angle whose normal looks there
    const home = unit([-128, 45, 8]), a0 = Math.atan2(dot(home, e2), dot(home, e1)), k = 1.75
    const dirA = dot(sub(Q(0, 1, a0 + 0.1), Q(0, 1, a0)), [0, 0, 1]) > 0 ? 1 : -1 // turning this way climbs
    strokes(stone, pen.paths, { width: 0.2, depth: 0.09, place: (u, v, h) => { const s = 12.05 + v * k * 1.35, a = a0 - dirA * ((u - 3.3) * k) / 3.8; return Q(s, 3.79 + h, a) } })
  }
  // its cradle: legs from the deck
  for (const [s, r] of [[2.2, 2.6], [8.8, 2.6], [15.5, 3.3]]) {
    const c = add(B, mul(w, s))
    for (const e of detail ? [-1, 1] : [0]) bar(green, add(c, add(mul(e1, e * 1.4), [0, 0, detail ? -r * 0.72 : -1.5])), [c[0] + e1[0] * e * 2, c[1] + e1[1] * e * 2, 7.4], detail ? 0.2 : 0.7, detail ? 0.2 : 0.7, '+0')
  }
}

/** The four-fingered glove, 7.6 m of leather on its platform; a runs across it to the reader's left, b toward home plate. */
function glove(p: P, detail: boolean) {
  const { brick, green, roof } = p, C: XY = [112.2, -36.9], a: V3 = [0.42, 0.907, 0], b: V3 = [-0.907, 0.42, 0]
  const G = (x: number, y: number, z: number): V3 => [C[0] + a[0] * x + b[0] * y, C[1] + a[1] * x + b[1] * y, z]
  mass(green, roof, [[105.2, -28.5], [118, -30], [118, -45], [108, -45]], 7.45, 10.4)
  // a rounded limb between two points, squashed across the glove's depth
  const limb = (P0: V3, P1: V3, r0: number, r1: number, sq: number) => {
    const w = unit(sub(P1, P0)), len = Math.hypot(...sub(P1, P0)), e1 = unit(sub(a, mul(w, dot(a, w)))), e2 = cross(w, e1), n = detail ? 10 : 6
    const pr: XY[] = detail ? [[0, 0], [r0 * 0.6, 0.12 * r0], [r0 * 0.95, 0.5 * r0], [r0, len * 0.4], [(r0 + r1) / 2, len * 0.7], [r1, len - r1 * 0.55], [r1 * 0.78, len - r1 * 0.18], [r1 * 0.4, len], [0, len + 0.05]] : [[0, 0], [r0, 0.5 * r0], [r1, len - r1 * 0.5], [0, len]]
    const X = (r: number, h: number, t: number): V3 => add(add(P0, mul(w, h)), add(mul(e1, r * Math.cos(t)), mul(e2, r * sq * Math.sin(t))))
    const N = (k: number, t: number): V3 => { const c = pr[Math.max(0, k - 1)], d = pr[Math.min(pr.length - 1, k + 1)], l = Math.hypot(d[0] - c[0], d[1] - c[1]) || 1; return unit(add(add(mul(e1, ((d[1] - c[1]) / l) * Math.cos(t)), mul(e2, ((d[1] - c[1]) / l) * Math.sin(t) / sq)), mul(w, -(d[0] - c[0]) / l))) }
    for (let k = 1; k < pr.length; k++) for (let i = 0; i < n; i++) {
      const t = (2 * Math.PI * i) / n, v = (2 * Math.PI * (i + 1)) / n
      if (pr[k - 1][0] > 0) brick.tri(X(...pr[k - 1], t), X(...pr[k - 1], v), X(...pr[k], v), undefined, undefined, undefined, [N(k - 1, t), N(k - 1, v), N(k, v)])
      if (pr[k][0] > 0) brick.tri(X(...pr[k - 1], t), X(...pr[k], v), X(...pr[k], t), undefined, undefined, undefined, [N(k - 1, t), N(k, v), N(k, t)])
    }
  }
  limb(G(-0.4, 0, 11.2), G(-0.4, -0.3, 16.6), 3.1, 3.2, 0.62) // palm and heel
  limb(G(-2.6, 0.6, 12), G(-2.7, 0.3, 17.2), 1.4, 1.3, 1.1)
  limb(G(-2.7, 0, 13.6), G(-2.9, -0.5, 17.8), 1.15, 1.05, 0.95) // the four fingers
  limb(G(-0.9, -0.2, 13.8), G(-0.9, -0.8, 18.5), 1, 0.85, 1)
  limb(G(0.9, -0.2, 13.8), G(1.1, -0.8, 19), 1, 0.9, 1)
  limb(G(2.4, 0, 13), G(5, 1, 16.6), 1.2, 0.8, 0.9)
  limb(G(1.8, 0.5, 12.2), G(5.7, 1.6, 15.2), 1.5, 1.05, 1) // the thumb
  if (!detail) return
  // the web between thumb and first finger, and the lacing over the fingers
  for (let i = 0; i < 4; i++) bar(brick, G(1.9 + i * 0.75, -0.3 + i * 0.2, 18.3 - i * 0.62), G(2.2 + i * 0.8, 0.1 + i * 0.2, 15 - i * 0.1), 0.3, 0.16)
  chain(brick, [G(1.4, -0.4, 18.8), G(2.6, 0, 18.4), G(4, 0.5, 17.5), G(5.2, 1, 16.7)], b, 0.18, 0.2)
  chain(brick, [G(-3.2, 0.45, 17), G(-1.9, 0.35, 17.2), G(-0.9, 0.15, 17.6), G(0.1, 0.2, 17.6), G(1.1, 0.15, 17.9)], b, 0.12, 0.16)
}

/** The brick blocks round the stands, the two clock towers and the gates. */
function buildings(p: P, detail: boolean) {
  const { brick, green, stone, win, red, roof } = p
  const N: XY = [0, 1], W: XY = [-1, 0], E: XY = [1, 0]
  const Kn = 87.5, H = 23.4, h2 = 15
  // King Street, tall as far as x 33.5, then one storey less; openings in pairs between broad piers every 13.05 m (lidar)
  const tall: XY[] = [[-117, 52.8], [-100.4, 56], [-99.6, 64.6], [-95.6, 66], [-92, 70], [-90.6, 75], [-81.5, 75], [-81.5, Kn], [33.5, Kn], [33.5, 83.6], [20, 86], [-30, 86], [-46, 84.6], [-60, 79], [-74, 68.4], [-88, 53.8], [-95.4, 38.3], [-98.1, 20], [-96.5, 9.2], [-101.5, 9.8], [-104.2, 30], [-107.6, 47.6], [-111.5, 47.6]]
  mass(brick, roof, tall, 0, 22.2, { par: H - 22.2, cap: stone, skip: [7] })
  // the stand's back shows over the lower strip, so its roof runs in to the steel
  mass(brick, roof, [[33.5, Kn], [94.4, Kn], [94.4, 80], [96, 66], [84, 68], [68, 71], [52, 74], [36, 77], [33.5, 78]], 0, 13.8, { par: h2 - 13.8, cap: stone, skip: [0] })
  const pairs = (x0: number, first: number, last: number, z1: number, z2?: number) => {
    const ops: Op[] = []
    for (let k = first; k <= last; k++) for (const m of detail ? [-1.95, 1.95] : [0]) {
      const c = 7.13 + 13.05 * k + m - x0, hw = detail ? 1.4 : 3
      const g = { u0: c - hw, u1: c + hw, back: win, bar: green, v: detail ? 1 : 0, depth: 0.7 }
      ops.push({ ...g, z0: 1.75, z1: 12.6, h: detail ? [6.9] : [] })
      if (z2) ops.push({ ...g, z0: 16.1, z1, h: detail ? [17.7, 19.1] : [] })
    }
    return ops
  }
  facade(brick, [-81.5, Kn], [33.5, Kn], N, 0, H, pairs(-81.5, -6, 1, 21.5, 1).filter(q => q.u0 > 0.4))
  facade(brick, [33.5, Kn], [94.4, Kn], N, 0, h2, pairs(33.5, 2, 6, 12.6).filter(q => q.u0 > 0.4 && q.u1 < 60.5))
  course(stone, [-81.5, Kn], [94.4, Kn], N, 14.3, 15.05, 0.3); course(stone, [-81.5, Kn], [33.5, Kn], N, 22.7, 23.45, 0.35)
  if (detail) for (let k = -6; k <= 7; k++) {
    // the broad piers stand forward on a stone foot
    const x = 0.6 + 13.05 * k, t = x < 33 ? 22.4 : 14.2
    box(brick, [x, Kn + 0.1, 7.8], [[1, 0, 0], [0, 1, 0], UP], [2, 0.2, 6.4], '-1-2'); box(stone, [x, Kn + 0.12, 1], [[1, 0, 0], [0, 1, 0], UP], [2.35, 0.3, 1], '-1-2')
    if (t > 20) { box(brick, [x, Kn + 0.1, 18.7], [[1, 0, 0], [0, 1, 0], UP], [2, 0.2, 3.2], '-1-2'); box(stone, [x, Kn + 0.12, 22.05], [[1, 0, 0], [0, 1, 0], UP], [1.6, 0.24, 0.16], '-1') }
  }
  // the corner behind the gate, from the clock tower round to the gate's pier
  if (detail) { const g: XY[] = [[-99.6, 64.6], [-95.6, 66], [-92, 70], [-90.6, 75]]; for (let i = 1; i < 4; i++) { const a = g[i - 1], b = g[i], l = Math.hypot(b[0] - a[0], b[1] - a[1]), o: XY = [-(b[1] - a[1]) / l, (b[0] - a[0]) / l]; course(stone, a, b, o, 14.3, 15.05, 0.3); const m: V3 = [(a[0] + b[0]) / 2 + o[0] * 0.05, (a[1] + b[1]) / 2 + o[1] * 0.05, 0], ax: [V3, V3, V3] = [[(b[0] - a[0]) / l, (b[1] - a[1]) / l, 0], [o[0], o[1], 0], UP]; for (const [z, h] of [[8, 4.4], [18.6, 2.6]]) { box(win, [m[0], m[1], z], ax, [1.3, 0.1, h], '-1'); for (const e of [-1.35, 0, 1.35]) box(green, [m[0] + ax[0][0] * e, m[1] + ax[0][1] * e, z], ax, [0.09, 0.18, h + 0.1], '-1'); for (let q = -h; q <= h + 0.01; q += h) box(green, [m[0], m[1], z + q], ax, [1.4, 0.17, 0.09], '-1') } } }
  // the two towers, their clocks, the pyramid roofs (lidar: eaves 31.6, apex 37, pole 44.7)
  for (const [cx, cy] of [[-87.5, 80.5], [107, 80.5]] as XY[]) {
    const h = 6.05, sq = (r: number): XY[] => [[cx - r, cy - r], [cx + r, cy - r], [cx + r, cy + r], [cx - r, cy + r]]
    ringWalls(brick, sq(h), 0, 30.4)
    const lv: XY[] = [[h, 30], [h + 0.25, 30.1], [h + 0.35, 31], [h + 0.75, 31.6], [h - 0.1, 31.6]]
    for (let k = 1; k < lv.length; k++) { const A = sq(lv[k - 1][0]), B = sq(lv[k][0]); for (let i = 0; i < 4; i++) { const j = (i + 1) % 4, m: V3 = [(A[i][0] + A[j][0]) / 2 - cx, (A[i][1] + A[j][1]) / 2 - cy, 0]; quad(stone, v3(A[i], lv[k - 1][1]), v3(A[j], lv[k - 1][1]), v3(B[j], lv[k][1]), v3(B[i], lv[k][1]), k === 4 ? UP : k === 3 ? add(m, [0, 0, -3]) : k === 1 ? add(mul(m, 0.2), [0, 0, -3]) : m) } }
    const r0 = sq(h - 0.1), ap: V3 = [cx, cy, 37.2]
    r0.forEach((a, i) => { const b = r0[(i + 1) % 4], n: V3 = [(a[0] + b[0]) / 2 - cx, (a[1] + b[1]) / 2 - cy, 5]; tri(green, v3(a, 31.6), v3(b, 31.6), ap, n); if (detail) { bar(green, v3(a, 31.6), ap, 0.12, 0.12, '-0+0'); for (const t of [0.2, 0.4, 0.6, 0.8]) { const q: V3 = [mix(a[0], b[0], t), mix(a[1], b[1], t), 31.55], k = 1 - Math.abs(t - 0.5) * 2, m: V3 = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2, 31.55], e = add(mul(q, 1), mul(sub(ap, m), k)); bar(green, q, e, 0.06, 0.1, '-0+0') } } })
    post(green, cx, cy, 36.4, 38.4, detail ? 0.45 : 0.5); post(roof, cx, cy, 38.4, 44.7, detail ? 0.08 : 0.2)
    for (const [nx, ny] of [E, W, N, [0, -1]] as XY[]) {
      const o: V3 = [nx, ny, 0], r: V3 = [-ny, nx, 0], c = (k: number, z: number, t = 0): V3 => [cx + nx * (h + k) + r[0] * t, cy + ny * (h + k) + r[1] * t, z]
      if (ny < 0 && cx < 0) continue
      disc(stone, stone, c(-0.05, 25.8), r, o, 1.95, 0.3, detail ? 16 : 8)
      if (!detail) continue
            disc(roof, roof, c(0.2, 25.8), r, o, 1.62, 0.13, 16)
      for (const [a, l] of [[1.05, 0.75], [-1.05, 1.15]]) { const q = add(mul(r, Math.sin(a)), [0, 0, Math.cos(a)]); box(green, add(c(0.4, 25.8), mul(q, l / 2 - 0.1)), [q, unit(cross(q, o)), o], [l / 2 + 0.1, 0.06, 0.08], '-2') }
      course(stone, [cx + nx * h - r[0] * 5, cy + ny * h - r[1] * 5], [cx + nx * h + r[0] * 5, cy + ny * h + r[1] * 5], [nx, ny], 29.1, 29.45, 0.15)
      if (ny < 0 || (cx < 0 && nx > 0) || (cx > 0 && nx < 0)) continue
      for (const [z, hh] of [[10.5, 5.2]]) { box(win, c(0.03, z), [r, o, UP], [1.1, 0.08, hh], '-1'); for (const e of [-1.18, 0, 1.18]) box(stone, c(0.06, z, e), [r, o, UP], [e ? 0.16 : 0.07, 0.18, hh + 0.12], '-1'); for (const q of [-hh, 1.6, hh]) box(stone, c(0.06, z + q), [r, o, UP], [1.3, 0.17, 0.16], '-1') }
    }
  }
  // the Willie Mays gate: two brick piers, a glazed steel screen with an arched truss, the park's name, glass canopies
  {
    const a: XY = [-122.7, 60.7], b: XY = [-101.1, 64.4], l = Math.hypot(b[0] - a[0], b[1] - a[1]), u: V3 = [(b[0] - a[0]) / l, (b[1] - a[1]) / l, 0], o: V3 = [-u[1], u[0], 0], G = (t: number, k: number, z: number): V3 => [a[0] + u[0] * t + o[0] * k, a[1] + u[1] * t + o[1] * k, z], ax: [V3, V3, V3] = [u, o, UP]
    for (const t of [-1.1, l + 1.1]) { box(brick, G(t, 0, 11.5), ax, [1.1, 1.1, 11.5], '-2'); box(stone, G(t, 0, 23.2), ax, [1.25, 1.25, 0.25]); if (detail) { box(stone, G(t, 0, 14.7), ax, [1.2, 1.2, 0.35]); box(stone, G(t, 0, 1), ax, [1.2, 1.2, 1], '-2') } }
    // the wall behind the open court: the concourse doors
    box(green, G(l / 2, -8, 7), ax, [l / 2 - 0.6, 0.35, 7], '-2'); box(stone, G(l / 2, -8, 18), ax, [l / 2 - 0.6, 0.35, 4])
    for (const z of [8.8, 11.9, 13.9, 15.7, 22.9]) box(green, G(l / 2, 0, z), ax, [l / 2, z === 11.9 ? 0.5 : 0.3, z === 13.9 || z === 22.9 ? 0.2 : 0.3], '-0+0')
    const n = detail ? 10 : 4, top = (t: number) => 19.2 - 1.8 * (2 * t / l - 1) ** 2
    chain(green, Array.from({ length: n + 1 }, (_, i) => G((l * i) / n, 0, top((l * i) / n))), o, 0.25, 0.25)
    for (const t of [l / 2 - 5.3, l / 2 + 5.3]) { box(brick, G(t, 0, 4.9), ax, [0.8, 0.8, 4.9], '-2'); if (detail) box(stone, G(t, 0, 1), ax, [0.92, 0.92, 1], '-2') }
    if (!detail) { box(red, G(l / 2, 0.2, 21.2), ax, [l / 2 - 3, 0.2, 0.8]); box(green, G(l / 2, 2.6, 9.5), ax, [l / 2, 2.4, 0.2]) } else {
      for (let i = 0; i < n; i++) { const t0 = (l * i) / n, t1 = (l * (i + 1)) / n; bar(green, G(t0, 0, i % 2 ? 15.8 : top(t0)), G(t1, 0, i % 2 ? top(t1) : 15.8), 0.12, 0.12, '-0+0') }
      bar(green, G(0, -0.25, 20.5), G(l, -0.25, 20.5), 0.1, 0.1, '-0+0')
      const t = text('ORACLE PARK', 0.15, slab), k = 18.4 / t.w
      strokes(red, t.pen.paths, { width: 0.18, depth: 0.3, back: true, place: (x, v, w) => { const s = l / 2 + (t.w / 2 - x) * k; return G(s, 0.4 + w, top(s) + 0.45 + v * 2.3) } })
      for (let i = 1; i < 8; i++) { const s = (l * i) / 8; bar(green, G(s, 0.2, top(s)), G(s, 0.2, 22.8), 0.07, 0.1, '-0+0') }
      box(green, G(l / 2, 0.3, 12.8), ax, [l / 2, 0.12, 0.75], '-0+0'); sign(red, text('HOME OF THE SAN FRANCISCO GIANTS', 0.24), G(l / 2, 0.41, 12.8), mul(u, -1), UP, o, 0.85, 18.5, 0.13, 0.12)
      // the round Giants badge on the truss: ring and the interlocked SF, squared up from the photograph
      disc(green, green, G(l / 2, 0.3, 17.4), mul(u, -1), o, 1.45, 0.3, 20, true)
      strokes(red, new Pen().circle([0, 0], 1.3, 1.3, 20).paths, { width: 0.12, depth: 0.1, place: (x, v, w) => G(l / 2 - x, 0.59 + w, 17.4 + v) })
      const s = new Pen(); s.moveTo([0.3, 0.45]).lineTo([0.12, 0.68]).lineTo([-0.3, 0.68]).lineTo([-0.45, 0.5]).lineTo([-0.45, 0.2]).lineTo([0.2, -0.05]).lineTo([0.2, -0.45]).lineTo([0.02, -0.66]).lineTo([-0.35, -0.66]).lineTo([-0.52, -0.42])
      s.moveTo([-0.12, -0.8]).lineTo([-0.12, 0.42]).lineTo([0.55, 0.42]); s.moveTo([-0.12, 0]).lineTo([0.42, 0])
      strokes(red, s.paths, { width: 0.17, depth: 0.12, place: (x, v, w) => G(l / 2 - x * 1.15, 0.59 + w, 17.4 + v * 1.15) })
      // canopies tipping up over the three gateways
      for (const [c, w] of [[3, 3], [l / 2, 4.2], [l - 3, 3]]) {
        const A = G(c - w, 0.4, 8.6), B = G(c + w, 0.4, 8.6), C2 = G(c + w, 5.4, 10.4), D2 = G(c - w, 5.4, 10.4), up2: V3 = [0, 0, 0.16]
        quad(win, add(A, up2), add(B, up2), add(C2, up2), add(D2, up2), UP); quad(win, A, B, C2, D2, [0, 0, -1])
        for (const [x, y, m] of [[A, B, mul(o, -1)], [B, C2, u], [C2, D2, o], [D2, A, mul(u, -1)]] as [V3, V3, V3][]) quad(green, x, y, add(y, up2), add(x, up2), m)
        for (let i = 0; i <= 3; i++) { const t2 = mix(c - w + 0.15, c + w - 0.15, i / 3); bar(green, G(t2, 0.1, 8.6), G(t2, 5.5, 10.52), 0.09, 0.2, '-0'); if (i % 3 === 0) bar(green, G(t2, 0.3, 7), G(t2, 3.4, 9.55), 0.08, 0.08, '-0+0') }
      }
      for (const [c, w] of [[3, 2.6], [l / 2, 4.2], [l - 3, 2.6]]) { for (let i = 0; i <= 5; i++) bar(green, G(mix(c - w, c + w, i / 5), -0.35, 0.3), G(mix(c - w, c + w, i / 5), -0.35, 4.6), 0.07, 0.07, '-0+0'); bar(green, G(c - w, -0.35, 4.6), G(c + w, -0.35, 4.6), 0.1, 0.12, '-0+0') }
      box(green, G(l / 2, 0.5, 5.9), ax, [3.1, 0.14, 0.62]); sign(stone, text('WILLIE MAYS GATE', 0.2), G(l / 2, 0.63, 5.9), mul(u, -1), UP, o, 0.62, 5.2, 0.13, 0.08)
    }
  }
  // along 3rd Street: the offices (15 m), the wing with its sloping solar roof, the kitchens and terraces to the south
  const o3: XY = [-0.126, 0.992]
  const off: XY[] = [[-152.6, 5.6], [-117.4, 10.8], [-124.2, 59.6], [-152.6, 55.8]]
  mass(brick, roof, off, 0, 14.4, { par: 0.7, cap: stone, skip: [3, 2] })
  const bays = (l: number, n: number, z: [number, number][], hw: number, v: number): Op[] => Array.from({ length: n }, (_, i) => ((i + 0.5) / n) * l).flatMap(c => z.map(([z0, z1]): Op => ({ u0: c - hw, u1: c + hw, z0, z1, depth: 0.6, back: win, bar: green, v: detail ? v : 0, h: detail ? [mix(z0, z1, 0.6)] : [] })))
  facade(brick, [-152.6, 55.8], [-152.6, 5.6], W, 0, 15.1, bays(50.2, detail ? 7 : 5, [[1.4, 6], [7.8, 12.6]], detail ? 2.5 : 3.6, 2))
  facade(brick, [-124.2, 59.6], [-152.6, 55.8], o3, 0, 15.1, bays(28.65, detail ? 5 : 3, [[1.4, 5.6], [7.8, 12.4]], detail ? 1.9 : 3, 1))
  course(stone, [-152.6, 55.8], [-152.6, 5.6], W, 13.65, 14.35, 0.3, 0.07, ''); course(stone, [-124.2, 59.6], [-152.6, 55.8], o3, 13.65, 14.35, 0.3, 0.07, ''); course(stone, [-152.6, 55.8], [-152.6, 5.6], W, 6.5, 6.9, 0.18, 0)
  for (const [x, y, w, d, z] of detail ? [[-131, 15, 7, 6, 16.8], [-133, 35, 7, 2.4, 16.4], [-131.5, 44, 7, 4, 16.6], [-127.5, 27, 4.5, 4, 16.4], [-132, 40, 5, 1.5, 16.2]] : [[-131, 15, 7, 6, 16.8], [-130, 38, 8, 9, 16.4]]) box(roof, [x, y, (14.4 + z) / 2], [[1, 0, 0], [0, 1, 0], UP], [w / 2, d / 2, (z - 14.4) / 2], '-2')
  if (detail) for (let i = 0; i < 6; i++) box(win, [-146.5, 11 + i * 7.6, 14.75], [[1, 0, 0], [0, 1, 0], UP], [4, 3.3, 0.12])
  {
    const g: XY[] = [[-117.2, 8.2], [-107, 9.4], [-112.2, 47.6], [-122.4, 47.6]], z = [23.8, 28.1, 28.1, 23.8]
    g.forEach((q, i) => { const j = (i + 1) % 4, m: XY = [(q[0] + g[j][0]) / 2 + 114.8, (q[1] + g[j][1]) / 2 - 28]; quad(i === 1 ? win : brick, v3(q, i === 1 ? 20.6 : 0), v3(g[j], i === 1 ? 20.6 : 0), v3(g[j], z[j]), v3(q, z[i]), [m[0], m[1], 0]) })
    if (true) quad(brick, v3(g[1], 0), v3(g[2], 0), v3(g[2], 20.6), v3(g[1], 20.6), E.concat(0) as V3)
    const e: XY[] = [[-117.8, 7.7], [-106.4, 9], [-111.8, 48.2], [-123, 48.2]], ze = [23.75, 28.4, 28.4, 23.75]
    quad(roof, v3(e[0], ze[0]), v3(e[1], ze[1]), v3(e[2], ze[2]), v3(e[3], ze[3]), UP); quad(roof, v3(e[0], ze[0] - 0.3), v3(e[1], ze[1] - 0.3), v3(e[2], ze[2] - 0.3), v3(e[3], ze[3] - 0.3), [0, 0, -1])
    e.forEach((q, i) => { const j = (i + 1) % 4; quad(roof, v3(q, ze[i] - 0.3), v3(e[j], ze[j] - 0.3), v3(e[j], ze[j]), v3(q, ze[i]), [(q[0] + e[j][0]) / 2 + 114.8, (q[1] + e[j][1]) / 2 - 28, 0]) })
    if (detail) for (let i = 0; i < 9; i++) for (let j = 0; j < 1; j++) { // solar panels in blocks
      const y0 = 0.03 + i * 0.106, f = (x: number, t: number): V3 => { const a = mix(e[0][0], e[3][0], t), b = mix(e[1][0], e[2][0], t); return [mix(a, b, x), mix(mix(e[0][1], e[3][1], t), mix(e[1][1], e[2][1], t), x), mix(23.75, 28.4, x) - 0.02] }
      const q = [f(0.05, y0), f(0.95, y0), f(0.95, y0 + 0.093), f(0.05, y0 + 0.093)], n: V3 = [-0.38, 0, 0.92]
      quad(win, ...(q.map(x => add(x, mul(n, 0.12))) as [V3, V3, V3, V3]), n); q.forEach((x, k) => { const y = q[(k + 1) % 4], c = mul(add(q[0], q[2]), 0.5); quad(win, x, y, add(y, mul(n, 0.12)), add(x, mul(n, 0.12)), sub(mul(add(x, y), 0.5), c)) })
    }
    mass(brick, roof, [[-107, 9.4], [-101.5, 9.8], [-104.2, 30], [-107.6, 47.6], [-112.2, 47.6]], 0, 20.7)
    mass(brick, roof, [[-124.8, 60.4], [-124.6, 47.6], [-111.5, 47.6], [-117, 52.8], [-119.4, 52.4], [-121, 60.9]], 0, 23.2)
  }
  mass(brick, roof, [[-119.6, 7.9], [-97, 9.6], [-93.4, -6], [-117.4, -9.6]], 0, 13.5)
  // the terrace over the cove end, its kitchens and shelters
  mass(brick, roof, [[-117.4, -9.6], [-93.4, -6], [-86.5, -5], [-78.5, -46], [-80.2, -55.6], [-98.3, -57.7], [-98.8, -53.4], [-115.6, -47.6], [-118.6, -25]], 0, 7.4)
  mass(stone, roof, [[-104, -22], [-92.6, -20.4], [-91.2, -31.6], [-102.6, -33.2]], 7.35, 11)
  mass(brick, roof, [[-113, -9.6], [-104.4, -9.6], [-103.6, -18.4], [-112, -19]], 7.35, 10.6)
  mass(brick, roof, [[-118, -28], [-112.6, -28], [-112.6, -36.6], [-117.2, -36.6]], 7.35, 12)
  mass(green, green, [[-106.6, -47.4], [-100, -47.4], [-98.8, -52.6], [-106, -50.4]], 7.35, 10.4)
  if (detail) {
    const a: XY = [-115.6, -47.6], b: XY = [-98.8, -53.4], l = Math.hypot(b[0] - a[0], b[1] - a[1]), o: XY = [(b[1] - a[1]) / l, -(b[0] - a[0]) / l], u: V3 = [(b[0] - a[0]) / l, (b[1] - a[1]) / l, 0]
    course(stone, a, b, o, 0, 8.4, 0.35, 0.07, '-2')
    for (const t of [3.6, 9.4, 14.6]) { const c: V3 = [a[0] + u[0] * t + o[0] * 0.3, a[1] + u[1] * t + o[1] * 0.3, 3]; box(win, c, [u, [o[0], o[1], 0], UP], [1.9, 0.12, 2.1], '-1'); for (const e of [-1.95, -0.65, 0.65, 1.95]) box(green, [c[0] + u[0] * e, c[1] + u[1] * e, 3], [u, [o[0], o[1], 0], UP], [0.09, 0.2, 2.2], '-1'); for (const z of [0.85, 3.8, 5.2]) box(green, [c[0], c[1], z], [u, [o[0], o[1], 0], UP], [2, 0.2, 0.1], '-1') }
  }
  // the open stair at the end of the stand: landings round a dark core
  {
    const c: V3 = [-94, -47, 0], u: V3 = [0.985, -0.17, 0], v: V3 = [0.17, 0.985, 0], ax: [V3, V3, V3] = [u, v, UP]
    box(green, [c[0], c[1], 13], ax, detail ? [2.6, 3.4, 8] : [4, 5, 8], '-2')
    if (!detail) box(stone, [c[0], c[1], 21.4], ax, [4.6, 5.8, 0.5])
    else for (let i = 0; i < 5; i++) {
      const z = 10.2 + i * 2.8
      box(stone, [c[0], c[1], z], ax, [4.6, 5.8, 0.16]); for (const s of [-1, 1]) { box(stone, [c[0] + u[0] * 4.5 * s, c[1] + u[1] * 4.5 * s, z + 0.65], ax, [0.12, 5.8, 0.5]); box(stone, [c[0] + v[0] * 5.7 * s, c[1] + v[1] * 5.7 * s, z + 0.65], ax, [4.38, 0.12, 0.5]) }
      for (const s of [-1, 1]) bar(stone, add(c, add(mul(u, s * 3.5), add(mul(v, -3.8 * s), [0, 0, i ? z - 2.8 : 7.5]))), add(c, add(mul(u, s * 3.5), add(mul(v, 3.8 * s), [0, 0, z - 0.1]))), 0.75, 0.16)
    }
  }
  // 2nd Street: the wing, its stair tower, the low walls beside the corner tower
  const wing: XY[] = [[106, 33.8], [119.6, 33.8], [119.6, 70], [101.8, 70], [107, 53]]
  mass(brick, roof, wing, 0, 20.7, { par: 1.9, cap: stone, skip: [1] })
  mass(brick, roof, [[119.6, 70], [119.6, 77], [96, 77], [97.5, 73], [100.6, 70]], 0, 22.3, { par: 1.2, cap: stone, skip: [0] })
  mass(brick, roof, [[112.9, 28.7], [119.7, 28.7], [119.7, 33.9], [112.9, 33.9]], 0, 28.7, { par: 0.5, cap: stone })
  const two = (c: number): Op[] => (detail ? [-1.85, 1.85] : [0]).flatMap(m => ([[1.2, 12.2], [15.8, 20.4]] as XY[]).map(([z0, z1]): Op => ({ u0: c + m - (detail ? 1.4 : 3), u1: c + m + (detail ? 1.4 : 3), z0, z1, depth: 0.8, back: green, bar: roof, r: 0.18, h: detail ? (z0 < 9 ? [3, 6, 10] : [18.2]) : [], v: 0 })))
  facade(brick, [119.6, 33.8], [119.6, 70], E, 0, 22.6, [4.2, 17.2, 29.8].flatMap(two))
  facade(brick, [119.6, 70], [119.6, 77], E, 0, 23.5, ([[1.2, 12.2], [15.8, 20.4]] as XY[]).map(([z0, z1]) => ({ u0: 2.6, u1: 5.6, z0, z1, depth: 0.8, back: win, bar: green, v: detail ? 1 : 0, h: detail ? [mix(z0, z1, 0.5)] : [] })))
  if (detail) course(stone, [119.6, 33.8], [119.6, 77], E, 14.3, 15.05, 0.3); course(stone, [119.6, 33.8], [119.6, 77], E, 21.7, 22.65, 0.35)
  for (const [a, b] of [[[94.4, 82.7], [101.2, 82.7]], [[112.8, 82.7], [119.8, 82.7]], [[119.4, 82.6], [119.4, 77]]] as [XY, XY][]) { const u = unit([b[0] - a[0], b[1] - a[1], 0]), c: V3 = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2, 0], l = Math.hypot(b[0] - a[0], b[1] - a[1]) / 2, ax: [V3, V3, V3] = [u, unit(cross(UP, u)), UP]; box(brick, [c[0], c[1], 7.2], ax, [l, 0.35, 7.2], '-2'); box(stone, [c[0], c[1], 14.7], ax, [l + 0.08, 0.5, 0.35]) }
  // the park's name over the wing (lidar: letters 25 to 28.7 m)
  if (!detail) { box(red, [119.5, 54.2, 26.8], [[0, 1, 0], [1, 0, 0], UP], [13.6, 0.3, 1.2]); box(green, [118.9, 54.2, 24.8], [[0, 1, 0], [1, 0, 0], UP], [15.4, 0.2, 2.1]) } else {
    const o: V3 = [1, 0, 0], r: V3 = [0, 1, 0]
    for (const z of [23.4, 24.9, 26.7]) bar(green, [118.9, 38.8, z], [118.9, 69.8, z], 0.16, 0.16)
    for (let i = 0; i <= 8; i++) { const y = 38.9 + (i * 30.8) / 8; bar(green, [118.9, y, 20.7], [118.9, y, 26.9], 0.14, 0.14, '-0'); bar(green, [118.9, y, 25.6], [115.6, y, 20.7], 0.12, 0.12, '-0+0') }
    sign(red, text('ORACLE PARK', 0.16, slab), [119.1, 54.2, 26.95], r, UP, o, 3.6, 27.6, 0.18, 0.4, true)
  }
  void h2
}

/** Dugouts: a low roof behind each bench, its name read from the seats (photos 2021, 2023). */
function dugouts(p: P, detail: boolean) {
  for (const [a, b, t] of [[[-20, 38], [-2.6, 38], 'SAN FRANCISCO GIANTS'], [[-48.6, 4.6], [-45.6, -12.2], 'WELCOME TO ORACLE PARK']] as [XY, XY, string][]) {
    const u = unit([b[0] - a[0], b[1] - a[1], 0]), h = Math.hypot(b[0] - a[0], b[1] - a[1]) / 2, o: V3 = unit(cross(UP, u)), k = dot(o, [(a[0] + b[0]) / 2 + 15, (a[1] + b[1]) / 2, 0]) > 0 ? 1 : -1, f = mul(o, -k) // toward the field
    const c: V3 = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2, 0], X = (x: number, y: number, z: number) => add(c, add(mul(u, x), add(mul(f, y), [0, 0, z])))
    box(p.green, X(0, 0.8, 0.9), [u, f, UP], [h, 2.4, 0.9], '-2')
    box(p.green, X(0, 0.4, 1.9), [u, f, UP], [h + 0.25, 1.9, 0.12])
    if (!detail) continue
    box(p.win, X(0, 3.25, 1.05), [u, f, UP], [h - 0.5, 0.08, 0.5], '-1')
    const w = text(t, 0.26), r = unit(cross(mul(f, 1), UP)), wide = Math.min(2 * h - 1, w.w * 1.9)
    // letters upright to someone up in the seats, looking to the field
    sign(p.stone, w, X(0, 0.4, 2.01), r, f, UP, 1.7, wide, 0.17, 0.09)
  }
}

export function build(detail: boolean) {
  const p: P = { brick: new Part(), green: new Part(), stone: new Part(), win: new Part(), lamp: new Part(), red: new Part(), roof: new Part() }
  const took: string[] = []
  let was = 0
  const step = (name: string, f: () => void) => { f(); const n = Object.values(p).reduce((s, q) => s + q.triangles, 0); took.push(`${name} ${n - was}`); was = n }
  step('stands', () => stands(p, detail)); step('lights', () => lights(p, detail)); step('scoreboard', () => scoreboard(p, detail)); step('outfield', () => outfield(p, detail))
  step('bottle', () => bottle(p, detail)); step('glove', () => glove(p, detail)); step('buildings', () => buildings(p, detail)); step('dugouts', () => dugouts(p, detail))
  if (import.meta.main) console.log(took.join(', '))
  if (!detail) p.stone.take(p.roof) // the low model's six materials: stone and roofs share a tone between them
  return [
    { part: p.brick, material: finish('oracle-brick', 0xa9614d) },
    { part: p.green, material: finish('giants-green', 0x4d6a61) },
    { part: p.stone, material: detail ? PALETTE.stone : finish('oracle-stone-and-roof', 0xc2c3bd) },
    { part: p.win, material: PALETTE.window },
    { part: p.lamp, material: FLOODLIGHT },
    { part: p.red, material: finish('coke-red', 0xc24a3f) },
    { part: p.roof, material: PALETTE.roof },
  ]
}

const REPLACES = ['relation/7330762', 'relation/7325085', 'way/499568642', 'way/499568643', 'way/499568644', 'way/499568645', 'way/499568646', 'way/499568647',
  'way/499568648', 'way/499568649', 'way/499568652', 'way/368215207', 'way/368215208', 'way/368214736', 'way/368214737']
if (import.meta.main) {
  for (const detail of [false, true]) {
    const parts = build(detail), triangles = parts.reduce((s, { part }) => s + part.triangles, 0)
    const glb = writeGlb('Oracle Park', parts, {
      license: 'CC0-1.0', bearing: 315, elevation: 0, anchor: [37.77843769, -122.38951278], height: 56.6,
      frame: 'Y up, -Z north, +X east, metres; origin at the ground anchor', replaces: REPLACES,
    })
    const out = new URL(`../models/sf-oracle-park${detail ? '.detail' : ''}.glb`, import.meta.url).pathname
    await Bun.write(out, glb)
    console.log(`${out}: ${triangles} triangles, ${glb.length} bytes`)
    if (triangles > (detail ? 40000 : 6500) || glb.length > (detail ? 1_536_000 : 256_000)) throw new Error('Budget exceeded')
  }
}
