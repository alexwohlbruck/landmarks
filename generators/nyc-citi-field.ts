/**
 * Citi Field (2009), Queens: the Mets' ballpark. A brick and cast-stone wall
 * in the manner of Ebbets Field, two storeys of arches swelling round the
 * Jackie Robinson Rotunda behind home plate and flanked by 16 tall piers on
 * each side; behind it the dark green stands under a thin slate canopy on
 * raking steel bents, four lattice light towers, the right-field porch, the
 * bridge over the bullpens and the centre-field scoreboard with its arched
 * crown. Original procedural geometry, CC0-1.0.
 *   bun generators/nyc-citi-field.ts   (writes the low and the detail model)
 *
 * Stadium rule (STYLE.md "Ground"): the stands, roofs, walls, towers and
 * boards only; the field, the bullpens' grass and the plazas are the map's.
 *
 * Frame: BEARING 0, x east, y north, z up, metres. Origin = area centroid of
 * the OSM outline way/604023701 (-73.845831, 40.757062). z = 0 is the street
 * round the ballpark, 3.1 m NAVD88 (lidar ground returns); the field is about
 * 1 m above it.
 *
 * Evidence
 * - OSM: way/604023701 (leisure=stadium) and the buildings in it: 1445223372
 *   (the bowl), 1445222220 (the rotunda block), 1445222222 (the ramps and the
 *   club block on the west), 1445222221 and 604024892 (right-field corner and
 *   porch), 1518492091 (the right-field building), 1553291644 (the rotunda's
 *   canopy), 1518492090 (the row of stalls on the raised plaza), the parts
 *   1060517536 and 1553289790 (Home Run Apple). No heights in OSM.
 * - USGS 3DEP lidar NY_NewYorkCity (flown March 2014), raw points cut into
 *   sections: the stand is one constant section along the canopy's front edge
 *   (canopy 40.3; upper deck 32.6 to 27.3 and 25 to 22; club deck front 15,
 *   13.5 in left field; seats over the suites round home plate 11 to 8.7;
 *   lower bowl 6 down to 1.2); flagpoles, taken as the bents, 11 to 13 m
 *   apart; the outer wall (parapet 29.5, cornice 26, belt 10.2, roof 28.4,
 *   terrace 24.9, rotunda radius 25.7 m); light towers to 57 to 58; the
 *   sign's arch 48 to 56.5 over 36.9 m; porch 13.2 to 19.6; right-field
 *   building 20.4; plaza and bridge deck 9.2; ramps 25 to 22.5; stair towers
 *   33; foul poles 22.9.
 * - NAIP (USDA, public domain): the plan of the field wall, white roofs.
 * - Published (Wikipedia): opened 2009, Populous; brick, limestone, granite
 *   and cast stone recalling Ebbets Field.
 * - Photos (Wikimedia Commons): "Aerial Shot of Citi Field Opening Day April
 *   13th 2009.jpg" (Malrite, CC BY-SA 3.0) and "View of Citi Field From the
 *   Top of the Arthur Ashe Stadium (9610310613) (2).jpg" (slgckgc, CC BY 2.0,
 *   2013): the bay count, 16 piers, 6 closed arches, 10 open, 6 closed, 16
 *   piers; "Citi Field baseball stadium - July 2024.jpg" (LostplanetKD73, CC0),
 *   "Citi Field August 2021.jpg" and 001 to 003 (Kidfly182, CC BY-SA 4.0): the
 *   rotunda, piers, arcade, right-field gate; "Citi Field 2026.jpg" (Kidfly182,
 *   CC BY 4.0, 15 September 2026) and "Citi Field from the south 2025.jpg"
 *   (Jeffme, CC0): light towers, bents, canopy; "Citi Field (Major League
 *   Baseball's New York Mets).jpg" (Oleg Yunakov, CC BY-SA 4.0, 19 June 2026):
 *   the north and west sides, the board's back; "Etihad Park and Citi Field
 *   aerial view.jpg" (Aude, CC BY-SA 4.0, 30 September 2026); "Brandon Nimmo
 *   as portrayed on the Citi Field jumbotron the 2025 Pride Night at the
 *   Mets.jpg" (Superraptor123, CC BY-SA 4.0): the scoreboard rebuilt for 2023,
 *   scaled on the arch the lidar saw to 50 by 29.5 m; "Citi Field on July 7,
 *   2018.jpg" (D. Benjamin Miller, CC0), "2024 NLDS final game (Game 4) - New
 *   York Mets vs. Philadelphia Phillies, 2024-10-09, Citi Field, Queens, New
 *   York.jpg" (Deans Charbal, CC BY-SA 4.0), "New York City FC at Citi
 *   Field.jpg" (SixFourThree, CC BY-SA 4.0, 2024): the bowl and outfield; "Citi
 *   Field Home Run Apple 2012.jpg" (Richiekim, CC BY-SA 3.0); "Citi Field NY
 *   Mets 202.jpg" and "203.jpg" (Zakarie Faibis, CC BY-SA 4.0, 2018): night and
 *   the bridge.
 *
 * Lettering (detail): "citi FIELD" with its arc, white and orange, on the
 * rotunda (July 2024), the two big light towers (October 2025, September 2026),
 * the club block facing north (June 2026) and both faces of the scoreboard's
 * crown (June 2025, June 2026). Letter shapes from the scoreboard, seen
 * head-on. No seats spell anything: plain dark green in 2009, 2018 and 2024.
 *
 * Estimated: row counts (a step is several real rows) and aisles, the inside
 * of the suites, everything behind the open arches, window bars, bracing in
 * the towers, depth of the scoreboard, the bridge's trusses, the right-field
 * building's windows on the street side, the ramps' deck spacing, stalls on
 * the terrace. The apple is shown raised; it is up only for home runs.
 * Left out: the field, dugouts, bullpens, nets, railings, flags, the numbers on
 * the canopy, "Shea Bridge" and gate signs, adverts and sponsors' boards (blank
 * panels and one bare frame stand for them), the four stalls that stand on
 * the ground north of the plaza, trees, people. The wall is blue in truth.
 */
import { Part, cross, sub, writeGlb, type V3 } from './mesh'
import { PALETTE, finish, FLOODLIGHT } from './palette'
import { add, box, dot, earclip, mix, mul, post, quad, tri, unit } from './stadium-kit'

export type XY = [number, number]
export const UP: V3 = [0, 0, 1]
export const v3 = (p: XY, z: number): V3 => [p[0], p[1], z]

// ---------------------------------------------------------------------------
// Helpers (the same as in the San Francisco ballpark; the Philadelphia ballpark imports them from here)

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
  // stations between the bends lie on the straight line between them, so rows and walls that skip them still meet
  ss.forEach((s, k) => {
    if (!o.minor?.[k]) return
    let a = k, b = k
    while (o.minor[a]) a--
    while (o.minor[b]) b++
    V[k] = V[k].map((_, i) => add(mul(V[a][i], (ss[b] - s) / (ss[b] - ss[a])), mul(V[b][i], (s - ss[a]) / (ss[b] - ss[a]))))
  })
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

type Mat = 'brick' | 'stone' | 'steel' | 'green' | 'win' | 'orange' | 'lamp'
type P = Record<Mat, Part>

/** "citi FIELD": letter centre-lines in cap heights, from the scoreboard sign seen head-on (June 2025); [white, orange, red arc]. */
const CITI = 6.2
const citi = (() => {
  const c: XY[] = Array.from({ length: 9 }, (_, i) => { const t = (0.24 + (i / 8) * 1.52) * Math.PI; return [0.44 + 0.35 * Math.cos(t), 0.5 + 0.41 * Math.sin(t)] })
  const arc: XY[] = Array.from({ length: 9 }, (_, i) => { const x = i / 4 - 1; return [1.68 + 0.76 * x, 1.24 + 0.32 * Math.sqrt(1 - 0.82 * x * x) - 0.32 * Math.sqrt(0.18)] })
  return {
    white: [c, [[1.1, 0], [1.1, 1]], [[1.66, 1.3], [1.66, 0.32], [1.75, 0.13], [2.02, 0.1]], [[1.4, 0.88], [2.02, 0.88]], [[2.27, 0], [2.27, 1]]] as XY[][],
    orange: [[[3.42, 0.91], [2.91, 0.91], [2.91, 0]], [[2.91, 0.48], [3.34, 0.48]], [[3.65, 0], [3.65, 1]], [[4.57, 0.91], [4.02, 0.91], [4.02, 0.09], [4.57, 0.09]], [[4.02, 0.5], [4.5, 0.5]], [[4.81, 1], [4.81, 0.09], [5.36, 0.09]],
      [[5.6, 0.09], [5.6, 0.91], [5.78, 0.91], [6, 0.8], [6.11, 0.5], [6, 0.2], [5.78, 0.09], [5.6, 0.09]]] as XY[][],
    arc: [arc],
  }
})()
/** The name sign: `place` maps along the wall, up and out; H the cap height. The low model has the arc and one plate a word. */
function nameSign(p: P, place: (u: number, v: number, w: number) => V3, H: number, depth: number, back: boolean, detail: boolean) {
  const at = (u: number, v: number, w: number) => place((u - CITI / 2) * H, v * H, w)
  if (detail) {
    for (const [m, g, w] of [[p.stone, citi.white, 0.19], [p.orange, citi.orange, 0.175], [p.orange, citi.arc, 0.15]] as [Part, XY[][], number][]) strokes(m, g, { width: w, depth, back, place: at })
    return
  }
  for (const [m, a, b] of [[p.stone, 0.1, 2.35], [p.orange, 2.83, 6.15]] as [Part, number, number][]) {
    const q = (k: number) => [at(a, 0.08, k), at(b, 0.08, k), at(b, 0.95, k), at(a, 0.95, k)], F = q(depth), B = q(0), c = mul(add(F[0], F[2]), 0.5), cb = mul(add(B[0], B[2]), 0.5), o = sub(c, cb)
    quad(m, F[0], F[1], F[2], F[3], o); if (back) quad(m, B[0], B[1], B[2], B[3], mul(o, -1))
    F.forEach((x, i) => { const j = (i + 1) % 4; quad(m, B[i], B[j], F[j], x, sub(mul(add(x, F[j]), 0.5), c)) })
  }
}

// ---------------------------------------------------------------------------
// The stand. CF is the canopy's front edge (lidar), from the left-field end
// anticlockwise to right field; d runs from it in toward the field.

const CF: XY[] = [
  [-20.5, 88.4], [-79, 65.6], [-90, 55], [-96.2, 43], [-96.2, -22], [-91.5, -40], [-77.5, -75], [-64, -92], [-46.5, -104.8], [-28, -112.2],
  [-10, -113.9], [8.5, -111], [27, -102.2], [44.5, -87.5], [60, -75], [68.5, -62.8], [78.5, -44.3], [85.8, -30],
]
const CUM = CF.reduce<number[]>((c, p, i) => (c.push(i ? c[i - 1] + Math.hypot(p[0] - CF[i - 1][0], p[1] - CF[i - 1][1]) : 0), c), [])
const LEN = CUM[CUM.length - 1]
/** In toward the field: left of the way along CF. */
const SEG = CF.slice(1).map((b, i): XY => { const a = CF[i], l = CUM[i + 1] - CUM[i]; return [-(b[1] - a[1]) / l, (b[0] - a[0]) / l] })
const NRM = CF.map((_, i): XY => {
  const a = SEG[Math.max(0, i - 1)], b = SEG[Math.min(SEG.length - 1, i)], c = 1 + a[0] * b[0] + a[1] * b[1]
  return [(a[0] + b[0]) / c, (a[1] + b[1]) / c]
})
const seg = (s: number) => { let k = 0; while (k < SEG.length - 1 && CUM[k + 1] < s) k++; return k }
function plan(s: number) {
  const k = seg(s), t = (s - CUM[k]) / (CUM[k + 1] - CUM[k]), u = Math.max(0, Math.min(1, t))
  return { p: [mix(CF[k][0], CF[k + 1][0], t), mix(CF[k][1], CF[k + 1][1], t)] as XY, n: [mix(NRM[k][0], NRM[k + 1][0], u), mix(NRM[k][1], NRM[k + 1][1], u)] as XY }
}
const at = (s: number, d: number, z: number): V3 => { const { p, n } = plan(s); return [p[0] + n[0] * d, p[1] + n[1] * d, z] }
const inward = (s: number): V3 => { const n = SEG[seg(s)]; return [n[0], n[1], 0] }
const soft = (s: number, o: V3): V3 => { const k = CUM.findIndex(c => Math.abs(c - s) < 1e-6); return k <= 0 || k >= SEG.length ? o : unit([NRM[k][0], NRM[k][1], 0]) }
const across = (s: number): V3 => unit(cross(UP, inward(s)))
/** The station nearest to a plan point. */
const sOf = (x: number, y: number) => {
  let best = 0, bd = 1e9
  for (let k = 0; k < SEG.length; k++) { const a = CF[k], b = CF[k + 1], l = CUM[k + 1] - CUM[k], t = ((x - a[0]) * (b[0] - a[0]) + (y - a[1]) * (b[1] - a[1])) / l, q = Math.max(0, Math.min(l, t)), h = Math.hypot(a[0] + ((b[0] - a[0]) * q) / l - x, a[1] + ((b[1] - a[1]) * q) / l - y); if (h < bd) { bd = h; best = CUM[k] + q } }
  return best
}
/** Ends of the seats past the canopy: left field's club deck and lower bowl, its upper deck, right field. */
const S0 = -17, S1 = -9, S2 = LEN + 7

/** The wall in front of the lower seats (OSM grandstand outline, NAIP). */
const WALL: XY[] = [[20, 75.6], [-57, 48], [-70, 32], [-51, 2], [-50, -20], [-38, -51], [-34, -58], [-26, -64], [-20, -66], [-12, -67], [-5, -66], [0, -65], [4, -62], [30, -39], [40, -21], [70.5, -2.8]]
function wallAt(s: number) {
  const { p, n } = plan(s)
  let best = 60
  for (let i = 1; i < WALL.length; i++) {
    const a = WALL[i - 1], b = WALL[i], ex = b[0] - a[0], ey = b[1] - a[1], det = n[0] * ey - n[1] * ex
    const t = ((a[0] - p[0]) * ey - (a[1] - p[1]) * ex) / det, u = ((a[0] - p[0]) * n[1] - (a[1] - p[1]) * n[0]) / det
    if (u >= -1e-6 && u <= 1 + 1e-6 && t > 18 && t < best) best = t
  }
  return best
}
/** The seats over the suites round home plate (lidar: x -62 to 21). */
const M0 = sOf(-81, -66), M1 = sOf(27, -102)
/** Bents: at the flagpoles seen in the lidar, 11 to 13 m apart, filled in between. */
const BENTS = [[-29, 92], [-41, 87], [-53, 82.6], [-64.5, 75.9], [-77, 71.2], [-88.6, 66.7], [-95.3, 56], [-102.3, 45.2], [-102, 32.7], [-101.6, 19.4], [-101.4, 6.5], [-100.7, -6.5], [-100.8, -19.5], [-99, -32],
  [-94.8, -44], [-90, -56], [-85.5, -67.5], [-82.6, -78.1], [-75.7, -87.5], [-69.1, -96.3], [-60.2, -102.8], [-51.6, -109.8], [-41.6, -113.1], [-30.9, -118.5], [-19.8, -119.1], [-9, -120], [1.8, -118.1], [12.8, -115.4], [22.8, -111.4], [32.8, -106.8],
  [42.5, -99], [51.5, -91.5], [61, -84], [69, -74], [75.5, -61.8], [82.1, -50.9], [88.5, -39.1]].map(([x, y]) => sOf(x, y))

function stands(p: P, detail: boolean) {
  const { green, steel, stone, win } = p
  const run = (a: number, b: number, pitch: number, sec: Sec, extra: number[] = [], bothCaps = true) => {
    const ev: { s: number, aisle?: boolean, cum?: boolean }[] = [...CUM, ...extra].filter(c => c > a + 0.01 && c < b - 0.01).map(s => ({ s, cum: true }))
    if (detail && pitch) {
      const n = Math.round((b - a) / pitch), fixed = [a, b, ...ev.map(e => e.s)]
      for (let i = 0; i < n; i++) {
        let s = a + ((i + 0.5) * (b - a)) / n
        for (const e of fixed) if (Math.abs(e - s) < 2) s = e + (s < e ? -2 : 2)
        if (fixed.every(e => Math.abs(e - s) > 1.5)) ev.push({ s: s + 0.6, aisle: true })
      }
    }
    ev.sort((x, y) => x.s - y.s)
    const ss = [a], cuts: (number | undefined)[] = [], minor = [false]
    for (const e of ev) { if (e.aisle) cuts[ss.length - 1] = e.s - 1.2; ss.push(e.s); minor.push(!e.cum) }
    ss.push(b); minor.push(false)
    loft(ss, sec, steel, at, inward, { cuts, minor, aisle: stone, bend: soft, caps: [bothCaps, bothCaps] })
  }
  // the lower bowl; round home plate its rows stop at the suites' floor
  const bends = [sOf(-96.2, 33), sOf(-96.2, 2), sOf(-93, -34), sOf(-20, -113), sOf(0, -112.4), sOf(75, -51)]
  const mains = [...new Set([S0, S2, M0, M1, ...bends, ...CUM])].sort((a, b) => a - b).map(s => [s, wallAt(s)])
  const front = (s: number) => { for (let i = 1; i < mains.length; i++) if (s <= mains[i][0] + 1e-9) return mix(mains[i - 1][1], mains[i][1], (s - mains[i - 1][0]) / (mains[i][0] - mains[i - 1][0])); return mains[mains.length - 1][1] }
  const lower = (mid: boolean): Sec => s => {
    const { q, go, rows } = sectionPen(detail), w = front(s), lf = w < 26, z0 = lf ? 3.3 : 1.3
    go(w, 0, steel); go(w, z0 + 0.7, steel)
    if (detail) { go(w - 0.3, z0 + 0.7, steel); go(w - 0.3, z0, steel) } else { go(w, z0 + 0.7, steel); go(w, z0 + 0.7, steel) }
    const d1 = mid ? 26 : 13, z1 = mid ? 4.7 : lf ? 7.6 : 8.2, dm = mix(w, d1, 0.55), zm = mix(z0, z1, mid ? 0.55 : 0.44)
    if (detail) { rows(w - 1.2, z0, dm, zm, 3, green); rows(dm, zm, d1, z1, 2, green) } else { go(w, z0 + 0.7, green, 1); go(dm, zm, green, 1) }
    go(d1, z1, stone)
    if (mid) { go(26, 5.2, stone); go(12.5, 5.2, steel); go(12.5, 0, steel) } else { go(12.5, z1, steel); go(12.5, 0, steel); go(12.5, 0, steel) }
    return q
  }
  const ex = detail ? bends : []
  run(S0, M0, 13, lower(false), ex); run(M0, M1, 13, lower(true), ex); run(M1, S2, 13, lower(false), ex)
  // seats over the suites round home plate, the suites' glass set back under them
  const club: Sec = () => {
    const { q, go, rows } = sectionPen(detail)
    go(18.6, 5, win); go(18.6, 8.2, steel); go(26.6, 8.0, steel); go(26.6, 9.3, steel)
    if (detail) { go(26.3, 9.3, steel); go(26.3, 8.7, steel) } else { go(26.6, 9.3, steel); go(26.6, 9.3, steel) }
    rows(26.3, 8.7, 17.6, 11, 2, green); go(17.6, 11, steel); go(17.6, 13.3, steel); go(13, 13.3, steel); go(13, 5, steel)
    return q
  }
  run(M0, M1, 13, club)
  // the club deck, the suites behind it, and the upper deck in one
  const upper: Sec = s => {
    const { q, go, rows } = sectionPen(detail), k = s < CUM[2] ? -1.4 : s < CUM[3] ? -0.7 : 0
    go(13.2, 0, steel); go(13.2, 13.1 + k, steel); go(18.7, 13.4 + k, steel); go(18.7, 15.7 + k, steel)
    if (detail) { go(18.4, 15.7 + k, steel); go(18.4, 15 + k, steel) } else { go(18.7, 15.7 + k, steel); go(18.7, 15.7 + k, steel) }
    rows(18.4, 15 + k, 11, 18.2 + k, 2, green); go(11, 18.2 + k, win); go(11, 20.7, steel)
    go(16.7, 20.7, steel); go(16.7, 22.6, steel)
    if (detail) { go(16.4, 22.6, steel); go(16.4, 22, steel) } else { go(16.7, 22.6, steel); go(16.7, 22.6, steel) }
    rows(16.4, 22, 12, 25, 3, green); go(12, 25, stone); go(9.5, 25, steel)
    return q
  }
  const whole: Sec = s => {
    const q = upper(s), g = (d: number, z: number, m: Part, tier?: number) => { q.push({ d, z, m, tier }) }
    g(9.5, 27.2, steel)
    if (detail) for (let i = 0; i < 5; i++) { g(mix(9.3, 0.6, i / 5), mix(27.2, 32.6, i / 5), green, 1); g(mix(9.3, 0.6, i / 5), mix(27.2, 32.6, (i + 1) / 5), green, 1) } else g(9.3, 27.2, green, 1)
    g(0.6, 32.6, stone); g(0.6, 33.7, stone); g(0.2, 33.7, stone); g(0.2, 32, stone)
    g(8.6, 26.4, steel); g(8.6, 24.9, stone); g(-7.4, 24.9, steel); g(-7.4, 0, steel)
    return q
  }
  run(0, LEN, 13, whole)
  // past the canopy's ends: the walkway's rows alone, then the club deck alone
  const past = (top: number): Sec => s => {
    const q = upper(s).slice(0, top)
    if (top < 99) { const l = q[q.length - 1]; q[q.length - 1] = { ...l, m: stone, tier: undefined } }
    const z = q[q.length - 1].z
    q.push({ d: -7.4, z, m: steel }, { d: -7.4, z: 0, m: steel })
    return q
  }
  run(S1, 0, 11, past(99)); run(LEN, S2, 0, past(99))
  const n = upper(0).findIndex(q => q.m === win) + 1
  run(S0, S1, 11, past(n))
  // the canopy: slate steel sheet, its front edge up, on a deep edge beam
  const can: Sec = () => !detail ? [{ d: 1.4, z: 39.6, m: steel }, { d: 1.4, z: 40.5, m: steel }, { d: -8, z: 40.5, m: steel }, { d: -8, z: 39.6, m: steel }] : [{ d: 1.4, z: 39.9, m: steel }, { d: 1.4, z: 40.5, m: steel }, { d: -5.5, z: 40.15, m: steel }, { d: -8, z: 40.6, m: steel }, { d: -8, z: 39.6, m: steel }, { d: -5.5, z: 39.6, m: steel }]
  loft(CUM, can, steel, at, inward, { bend: soft })
  // the bents
  const towerAt = (s: number) => TOWERS.some(t => t.on && Math.abs(s - t.on) < t.span / 2 + 2)
  for (const [i, s] of BENTS.entries()) {
    const u = across(s), Q = (e: number, d: number, z: number) => add(at(s, d, z), mul(u, e))
    if (!detail) { if (i % 3 === 0) box(steel, Q(0, -7.55, 32.2), [u, inward(s), UP], [0.35, 0.35, 7.5], '-2+2'); continue }
    box(steel, Q(0, -7.5, 36), [u, inward(s), UP], [0.3, 0.34, 3.7], '+2')
    bar(steel, Q(0, -7.5, 32.6), Q(0, 5.2, 24.5), 0.28, 0.42, '-0+0')
    bar(steel, Q(0, -7.3, 35.9), Q(0, 0.4, 33.2), 0.16, 0.2, '-0+0')
    bar(steel, Q(0, 0.4, 32.4), Q(0, 0.4, 40), 0.12, 0.12, '-0+0')
    bar(steel, Q(0, 0.4, 35.6), Q(0, -5.4, 39.8), 0.12, 0.12, '-0+0')
    if (!towerAt(s)) post(p.stone, ...(at(s, -6.4, 0).slice(0, 2) as XY), 40.2, 44.2, 0.09)
  }
  if (!detail) return
  // the truss along the canopy's back edge, and the braces under the deck
  const ks = BENTS.slice().sort((a, b) => a - b)
  for (let i = 1; i < ks.length; i++) {
    const a = ks[i - 1], b = ks[i], cs = [a, ...CUM.filter(c => c > a + 0.8 && c < b - 0.8), b]
    for (let k = 1; k < cs.length; k++) bar(steel, at(cs[k - 1], -7.5, 35.9), at(cs[k], -7.5, 35.9), 0.16, 0.16, cs.length > 2 ? '' : '-0+0')
    const N = 4
    for (let k = 0; k < N; k++) bar(steel, at(mix(a, b, k / N), -7.5, k % 2 ? 39.7 : 35.9), at(mix(a, b, (k + 1) / N), -7.5, k % 2 ? 35.9 : 39.7), 0.1, 0.1, '-0+0')
    bar(steel, at(a + 0.02, i % 2 ? -4 : 2, 30.35), at(b - 0.02, i % 2 ? 2 : -4, 30.35), 0.1, 0.1, '-0+0')
  }
}

// ---------------------------------------------------------------------------
// The outer wall: straight up the west side, round the rotunda, straight up
// the south-east side, in 54 equal bays (counted on the 2009 aerial and the
// 2025 view from the south: 16 piers, 6 closed arches, 10 open arches,
// 6 closed, 16 piers). `off` is the distance out from the parapet's face.

const RC: XY = [-36.3, -137.8], RR = 25.7, WN: XY = [-0.935, -0.3547], EN: XY = [0.6712, -0.7413]
const A0 = Math.atan2(WN[1], WN[0]) + 2 * Math.PI, A1 = Math.atan2(EN[1], EN[0]) + 2 * Math.PI, ARC = RR * (A1 - A0), RUN = 148.4, OUT = 2 * RUN + ARC, BAYS = 54, PITCH = OUT / BAYS
function wall(t: number, off: number): XY {
  if (t < RUN) return [RC[0] + WN[0] * (RR + off) + -WN[1] * -(RUN - t) , RC[1] + WN[1] * (RR + off) + WN[0] * -(RUN - t)]
  if (t > RUN + ARC) { const k = t - RUN - ARC; return [RC[0] + EN[0] * (RR + off) - EN[1] * k, RC[1] + EN[1] * (RR + off) + EN[0] * k] }
  const a = A0 + (t - RUN) / RR; return [RC[0] + Math.cos(a) * (RR + off), RC[1] + Math.sin(a) * (RR + off)]
}
const LEDGE = 1.4, BELT = 9.6, SILL = 10.7, CORN = 26, PAR = 29.5, ROOF = 28.4

/** An arch cut in a bay: jambs in brick, spandrels in `top`, reveals, and in the detail a raised brick ring and a keystone. */
function arch(p: P, F: (u: number, z: number, k?: number) => V3, U: V3, O: V3, L: number, o: { w: number, z0: number, zs: number, z1: number, depth: number, top: Part, segs: number, ring?: number, key?: boolean }) {
  const { brick, stone } = p, m = L / 2, { w, z0, zs, z1, depth } = o, n = o.segs, d = -depth, rk = o.ring ?? 0
  const crown = (r: number): XY[] => Array.from({ length: n + 1 }, (_, i): XY => { const t = Math.PI * (1 - i / n); return [m + r * Math.cos(t), zs + r * Math.sin(t)] })
  const c = crown(w)
  for (const [a, b] of [[0, m - w], [m + w, L]]) quad(brick, F(a, z0), F(b, z0), F(b, zs), F(a, zs), O)
  for (const [a, b] of [[0, m - w], [m + w, L]]) quad(o.top, F(a, zs), F(b, zs), F(b, z1), F(a, z1), O)
  if (depth) { quad(brick, F(m - w, z0), F(m - w, z0, d), F(m - w, zs, d), F(m - w, zs), U); quad(brick, F(m + w, z0), F(m + w, z0, d), F(m + w, zs, d), F(m + w, zs), mul(U, -1))
  quad(stone, F(m - w, z0), F(m + w, z0), F(m + w, z0, d), F(m - w, z0, d), UP) }
  for (let i = 0; i < n; i++) {
    const s = c[i], e = c[i + 1]
    quad(o.top, F(...s), F(...e), F(e[0], z1), F(s[0], z1), O)
    if (depth) quad(brick, F(...s), F(...e), F(...e, d), F(...s, d), add(mul(U, m - (s[0] + e[0]) / 2), [0, 0, zs - (s[1] + e[1]) / 2]))
  }
  if (rk) {
    const g = crown(w + rk), k = 0.16
    for (let i = 0; i < n; i++) { quad(brick, F(...c[i], k), F(...c[i + 1], k), F(...g[i + 1], k), F(...g[i], k), O); quad(brick, F(...g[i]), F(...g[i + 1]), F(...g[i + 1], k), F(...g[i], k), add(mul(U, (g[i][0] + g[i + 1][0]) / 2 - m), [0, 0, (g[i][1] + g[i + 1][1]) / 2 - zs])); quad(brick, F(...c[i]), F(...c[i + 1]), F(...c[i + 1], k), F(...c[i], k), add(mul(U, m - (c[i][0] + c[i + 1][0]) / 2), [0, 0, zs - (c[i][1] + c[i + 1][1]) / 2])) }
    for (const a of [-1, 1]) quad(brick, F(m + a * w, zs), F(m + a * (w + rk), zs), F(m + a * (w + rk), zs, k), F(m + a * w, zs, k), [0, 0, -1])
    if (o.key) box(stone, F(m, zs + w + rk / 2 + 0.1, 0.13), [U, O, UP], [0.32, 0.19, rk / 2 + 0.22], '-1')
  }
  return c
}

function outer(p: P, detail: boolean) {
  const { brick, stone, steel, win } = p, segs = detail ? 8 : 4
  for (let i = 0; i < BAYS; i++) {
    const a = wall(i * PITCH, LEDGE), b = wall((i + 1) * PITCH, LEDGE), L = Math.hypot(b[0] - a[0], b[1] - a[1]), U: V3 = [(b[0] - a[0]) / L, (b[1] - a[1]) / L, 0], O: V3 = [U[1], -U[0], 0], m = L / 2
    const F = (t: number, z: number, k = 0): V3 => [a[0] + U[0] * t + O[0] * k, a[1] + U[1] * t + O[1] * k, z], ax: [V3, V3, V3] = [U, O, UP]
    const B = (part: Part, u: number, z: number, k: number, h: [number, number, number], skip = '-1') => box(part, F(u, z, k), ax, h, skip)
    const j = i < 27 ? i : BAYS - 1 - i, kind = j < 16 ? 'pier' : j < 22 ? 'closed' : 'open'
    if (kind === 'pier') {
      const full = j < 2 || j > 13, x0 = 0.75, w = m - x0, top = 23.4
      // upper: a deep bay between piers, louvres or glass over a dark band over an open deck over a brick breast
      for (const [s, e] of [[0, x0], [L - x0, L]]) quad(stone, F(s, SILL), F(e, SILL), F(e, CORN), F(s, CORN), O)
      quad(stone, F(x0, top), F(L - x0, top), F(L - x0, CORN), F(x0, CORN), O)
      const d = -0.9, z0 = full ? SILL : 15
      if (!full) quad(brick, F(x0, SILL), F(L - x0, SILL), F(L - x0, z0), F(x0, z0), O)
      quad(stone, F(x0, z0), F(x0, z0, d), F(x0, top, d), F(x0, top), U); quad(stone, F(L - x0, z0), F(L - x0, z0, d), F(L - x0, top, d), F(L - x0, top), mul(U, -1))
      quad(stone, F(x0, z0), F(L - x0, z0), F(L - x0, z0, d), F(x0, z0, d), UP); quad(steel, F(x0, top), F(L - x0, top), F(L - x0, top, d), F(x0, top, d), [0, 0, -1])
      const glass = full || j === 6 || j === 7
      const zm = !detail && !glass ? top : 19.8
      quad(full ? win : steel, F(x0, z0, d), F(L - x0, z0, d), F(L - x0, zm, d), F(x0, zm, d), O); if (zm < top) quad(glass && !full ? win : steel, F(x0, 19.8, d), F(L - x0, 19.8, d), F(L - x0, top, d), F(x0, top, d), O)
      if (detail) {
        B(steel, m, 20.35, -0.7, [w, 0.35, 0.55], '-1-0+0')
        for (const t of glass ? [-1 / 3, 1 / 3] : [0]) B(steel, m + t * w, 22.2, -0.8, [0.07, 0.14, 1.2], '-1-2+2')
        if (full) { for (const t of [-0.5, 0, 0.5]) B(steel, m + t * w, 15.2, -0.8, [0.07, 0.12, 4.55], '-1-2+2'); for (const z of [12.6, 15, 17.4]) B(steel, m, z, -0.8, [w, 0.12, 0.09], '-1-0+0') }
      }
      if (!detail) { /* the piers are the wall between the bays */ } else if (j > 0) B(stone, i < 27 ? 0 : L, (SILL + 25.4) / 2, 0, [0.42, 0.33, (25.4 - SILL) / 2], '-1-2+2')
      else B(stone, i < 27 ? 0.34 : L - 0.34, (SILL + 25.4) / 2, 0, [0.42, 0.33, (25.4 - SILL) / 2], '-2+2')
      // ground floor: cream panels, or dark glass, between red piers
      const y0 = 0.85, gd = detail ? -0.45 : 0
      for (const [s, e] of [[0, y0], [L - y0, L]]) quad(brick, F(s, 0), F(e, 0), F(e, BELT), F(s, BELT), O)
      if (detail) quad(brick, F(y0, 8.4), F(L - y0, 8.4), F(L - y0, BELT), F(y0, BELT), O)
      if (detail) quad(brick, F(y0, 0), F(y0, 0, gd), F(y0, 8.4, gd), F(y0, 8.4), U); if (detail) quad(brick, F(L - y0, 0), F(L - y0, 0, gd), F(L - y0, 8.4, gd), F(L - y0, 8.4), mul(U, -1)); if (detail) quad(brick, F(y0, 8.4), F(L - y0, 8.4), F(L - y0, 8.4, gd), F(y0, 8.4, gd), [0, 0, -1])
      quad(full ? win : stone, F(y0, 0, gd), F(L - y0, 0, gd), F(L - y0, detail ? 8.4 : BELT, gd), F(y0, detail ? 8.4 : BELT, gd), O)
      if (detail) {
        if (full) { for (const t of [-0.45, 0, 0.45]) B(steel, m + t * w, 4.2, -0.36, [0.07, 0.1, 4.2], '-1-2+2'); for (const z of [2.8, 5.6]) B(steel, m, z, -0.36, [m - y0, 0.1, 0.09], '-1-0+0') }
        B(stone, j ? (i < 27 ? 0 : L) : i < 27 ? 0.47 : L - 0.47, BELT - 0.5, 0.05, [0.55, 0.25, 0.5], '+2')
      }
    } else {
      const open = kind === 'open', zs = 21.35, w = 2.55, c = arch(p, F, U, O, L, { w, z0: SILL, zs, z1: CORN, depth: 1.3, top: stone, segs, ring: detail ? 0.66 : 0, key: true }), d = -1.3
      const back = (part: Part, z0: number, z1: number, k: number) => quad(part, F(m - w, z0, k), F(m + w, z0, k), F(m + w, z1, k), F(m - w, z1, k), O)
      const glass = open ? 20.2 : 18.6
      // the head: glass at the rotunda, louvres beside it
      const head = open ? win : steel
      back(head, open ? glass : 20, zs, d); for (let q = 0; q < segs; q++) quad(head, F(c[q][0], zs, d), F(c[q + 1][0], zs, d), F(...c[q + 1], d), F(...c[q], d), O)
      if (open) {
        const dd = detail ? -3.6 : d
        if (detail) back(steel, 18.6, glass, d)
        back(steel, SILL, detail ? 18.6 : glass, dd)
        if (detail) { quad(steel, F(m - w, 18.6, d), F(m + w, 18.6, d), F(m + w, 18.6, dd), F(m - w, 18.6, dd), [0, 0, -1]); quad(stone, F(m - w, SILL, d), F(m + w, SILL, d), F(m + w, SILL, dd), F(m - w, SILL, dd), UP); for (const s of [-1, 1]) quad(brick, F(m + s * w, SILL, d), F(m + s * w, SILL, dd), F(m + s * w, 18.6, dd), F(m + s * w, 18.6, d), mul(U, -s)) }
      } else { back(win, SILL, 18.6, d); back(steel, 18.6, 20, d) }
      if (detail) {
        B(steel, m, open ? 19.4 : 19.3, -1.15, [w, 0.25, open ? 0.8 : 0.7], '-1-0+0')
        const hb = open ? [[-0.85, 2.4], [0.85, 2.4]] : [[0, 2.5]]
        for (const [x, h] of hb) B(steel, m + x, (glass + zs + h) / 2, -1.2, [0.06, 0.12, (zs + h - glass) / 2], '-1-2+2')
        for (const z of open ? [21.35, 22.5] : [20.9, 22.1]) { const hw = z > zs ? Math.sqrt(w * w - (z - zs) ** 2) : w; B(steel, m, z, -1.2, [hw, 0.12, 0.07], '-1-0+0') }
        if (!open) { for (const x of [-0.85, 0.85]) B(steel, m + x, 14.65, -1.2, [0.06, 0.12, 3.95], '-1-2+2'); for (const z of [13.3, 15.9]) B(steel, m, z, -1.2, [w, 0.12, 0.08], '-1-0+0') }
      }
      // the arcade below
      const g = arch(p, F, U, O, L, { w: 2.15, z0: 0, zs: 6.1, z1: BELT, depth: detail ? 0.8 : 0, top: brick, segs: detail ? 6 : 3, ring: detail ? 0.5 : 0 }), k = detail ? -0.8 : 0, W = 2.15
      quad(steel, F(m - W, 0, k), F(m + W, 0, k), F(m + W, 6.1, k), F(m - W, 6.1, k), O)
      for (let q = 0; q < g.length - 1; q++) quad(win, F(g[q][0], 6.1, k), F(g[q + 1][0], 6.1, k), F(...g[q + 1], k), F(...g[q], k), O)
      if (detail) {
        B(steel, m, 6, -0.62, [W, 0.18, 0.28], '-1-0+0')
        for (const t of [0.25, 0.5, 0.75].map(x => x * Math.PI)) bar(steel, F(m, 6.1, -0.72), F(m + W * Math.cos(t), 6.1 + W * Math.sin(t), -0.72), 0.06, 0.08, '-0+0')
        B(steel, m, 2.9, -0.7, [0.09, 0.1, 2.9], '-1-2+2')
        B(stone, 0, BELT - 0.55, 0.05, [0.55, 0.28, 0.55], '+2')
        if (j === 16 && i > 27) B(stone, L, BELT - 0.55, 0.05, [0.55, 0.28, 0.55], '+2')
        for (const x of [0.48, L - 0.48]) B(stone, x, 0.45, 0, [0.52, 0.12, 0.45], '-1-2')
      }
    }
  }
  // belt, cornice and parapet run through
  const ts = [0, ...Array.from({ length: BAYS - 1 }, (_, i) => (i + 1) * PITCH).filter(t => t > RUN - PITCH && t < RUN + ARC + PITCH), OUT]
  const band = (part: Part, a: number, b: number, z0: number, z1: number, sides: { out?: boolean, in?: Part, top?: Part, bot?: Part }) => {
    for (let i = 1; i < ts.length; i++) {
      const A = wall(ts[i - 1], a), B = wall(ts[i], a), C = wall(ts[i], b), D = wall(ts[i - 1], b), o: V3 = [A[0] - D[0], A[1] - D[1], 0]
      if (sides.out !== false) quad(part, v3(A, z0), v3(B, z0), v3(B, z1), v3(A, z1), o)
      if (sides.in) quad(sides.in, v3(D, z0), v3(C, z0), v3(C, z1), v3(D, z1), mul(o, -1))
      if (sides.top) quad(sides.top, v3(A, z1), v3(B, z1), v3(C, z1), v3(D, z1), UP)
      if (sides.bot) quad(sides.bot, v3(A, z0), v3(B, z0), v3(C, z0), v3(D, z0), [0, 0, -1])
    }
    for (const t of [0, OUT]) { const A = wall(t, a), D = wall(t, b), n = sub(v3(wall(t, 0), 0), v3(wall(t ? t - 1 : 1, 0), 0)); quad(part, v3(A, z0), v3(D, z0), v3(D, z1), v3(A, z1), n) }
  }
  band(stone, LEDGE + 0.35, LEDGE, BELT, SILL, { top: stone, bot: stone })
  band(stone, LEDGE + 0.35, -0.02, 25.4, CORN, { top: stone, bot: stone })
  band(brick, 0, -0.45, CORN - 0.05, PAR, { top: stone, in: brick })
  // the white roof behind, its inner face over the terrace
  const back = (t: number) => (t > 0 && t < OUT ? 10.8 : 10.8)
  for (let i = 1; i < ts.length; i++) {
    const A = wall(ts[i - 1], -0.4), B = wall(ts[i], -0.4), C = wall(ts[i], -back(ts[i])), D = wall(ts[i - 1], -back(ts[i - 1])), o: V3 = [D[0] - A[0], D[1] - A[1], 0]
    quad(stone, v3(A, ROOF), v3(B, ROOF), v3(C, ROOF), v3(D, ROOF), UP); quad(brick, v3(D, 0), v3(C, 0), v3(C, ROOF), v3(D, ROOF), o)
    if (detail && ts[i] < RUN + ARC + PITCH + 1 && ts[i - 1] > RUN - PITCH - 1) quad(stone, v3(D, ROOF), v3(C, ROOF), v3(C, ROOF), v3(D, ROOF), o)
  }
  for (const t of [0, OUT]) { const A = wall(t, LEDGE), D = wall(t, -10.8), n = sub(v3(wall(t, 0), 0), v3(wall(t ? t - 1 : 1, 0), 0)); quad(brick, v3(A, 0), v3(D, 0), v3(D, 25.4), v3(A, 25.4), n); quad(brick, v3(wall(t, -0.05), 25.4), v3(D, 25.4), v3(D, CORN), v3(wall(t, -0.05), CORN), n); quad(brick, v3(wall(t, 0), CORN), v3(D, CORN), v3(D, ROOF), v3(wall(t, 0), ROOF), n) }
  // the terrace behind home plate, its kiosks against the stand
  const inner = [40, ...ts.filter(t => t > 60 && t < OUT - 60), OUT - 30].map(t => wall(t, -10.5))
  lid(stone, [...inner, [12, -108], [-10, -110], [-45, -102], [-66, -88]], 24.9)
  const ks = !detail ? [] : BENTS.filter(s => s > sOf(-60, -103) - 1 && s < sOf(12, -115) + 1)
  for (let i = 1; i < ks.length; i++) {
    const a = ks[i - 1] + 1.3, b = ks[i] - 1.3, g = [[a, 2], [b, 2], [b, -11.5], [a, -11.5]].map(([s, d]) => at(s, d, 0).slice(0, 2) as XY)
    ringWalls(brick, g, 24.8, 28); lid(stone, g, 28)
    if (detail) { const M = (s: number, z: number, d: number) => at(s, d, z), s0 = mix(a, b, 0.2), s1 = mix(a, b, 0.8), u = unit(sub(M(s1, 0, -11.5), M(s0, 0, -11.5))), o = unit(cross(u, UP)), c = mul(add(M(s0, 26.6, -11.5), M(s1, 26.6, -11.5)), 0.5), h = Math.hypot(...sub(M(s1, 0, -11.5), M(s0, 0, -11.5))) / 2, oo = dot(o, inward((a + b) / 2)) > 0 ? mul(o, -1) : o; box(win, add(c, mul(oo, 0.02)), [u, oo, UP], [h, 0.1, 0.7], '-1'); box(steel, add(c, add(mul(oo, 0.6), [0, 0, 0.95])), [u, oo, UP], [h + 0.2, 0.62, 0.08]) }
  }
  // "citi FIELD" on the rotunda's parapet, following its curve
  const tc = 27.2 * PITCH
  nameSign(p, (u, v, w) => v3(wall(tc + u, detail ? 0.05 + w : 0.3 + w), 26.45 + v), 2.35, 0.4, true, detail)
  const fp = wall(27 * PITCH, -3); if (detail) post(stone, fp[0], fp[1], ROOF, 38.5, 0.12)
  // the steel and glass canopy over the rotunda doors
  const c0 = 22.6 * PITCH, c1 = 31.4 * PITCH, cs = [c0, ...Array.from({ length: 8 }, (_, i) => (23 + i) * PITCH), 31 * PITCH, c1]
  for (let i = 1; i < cs.length; i++) {
    const G = [wall(cs[i - 1], LEDGE + 0.1), wall(cs[i - 1], LEDGE + 3.6), wall(cs[i], LEDGE + 3.6), wall(cs[i], LEDGE + 0.1)], o = sub(v3(G[1], 0), v3(G[0], 0))
    quad(steel, v3(G[0], 5.75), v3(G[1], 5.55), v3(G[2], 5.55), v3(G[3], 5.75), UP); quad(steel, v3(G[0], 5.3), v3(G[1], 5.2), v3(G[2], 5.2), v3(G[3], 5.3), [0, 0, -1]); quad(steel, v3(G[1], 5.2), v3(G[2], 5.2), v3(G[2], 5.55), v3(G[1], 5.55), o); quad(steel, v3(G[0], 5.3), v3(G[3], 5.3), v3(G[3], 5.75), v3(G[0], 5.75), mul(o, -1))
    if (i === 1 || i === cs.length - 1) { const [x, y] = i === 1 ? [G[0], G[1]] : [G[3], G[2]]; quad(steel, v3(x, 5.3), v3(y, 5.2), v3(y, 5.55), v3(x, 5.75), sub(v3(x, 0), v3(i === 1 ? G[3] : G[0], 0))) }
    if (detail && i > 1) bar(steel, v3(G[0], 7.6), v3(G[1], 5.5), 0.07, 0.07, '-0')
    if (detail && i > 1) bar(steel, v3(G[0], 5.72), v3(wall(cs[i - 1], LEDGE + 3.75), 5.5), 0.12, 0.2, '-0')
  }
}

// ---------------------------------------------------------------------------
// Light towers: frames of lattice legs under arched heads.

type Tower = { a: XY, b: XY, bays: number, z0: number, top: number, face: XY, span: number, on?: number }
const TOWERS: Tower[] = ([
  { a: [-103.2, -31.2], b: [-89.2, -68], bays: 3, z0: 25.9, top: 57.2, face: [0.935, 0.355] },
  { a: [40.8, -101.6], b: [69.6, -76], bays: 3, z0: 25.9, top: 57.2, face: [-0.67, 0.74] },
  { a: [-54, 81.8], b: [-29.8, 91.2], bays: 2, z0: 40.3, top: 57.4, face: [0.363, -0.932] },
  { a: [75.9, 80.1], b: [87, 57], bays: 2, z0: 20.4, top: 57.4, face: [-0.9, -0.43] },
] as Omit<Tower, 'span'>[]).map((t, i) => ({ ...t, span: Math.hypot(t.b[0] - t.a[0], t.b[1] - t.a[1]), on: i < 3 ? sOf((t.a[0] + t.b[0]) / 2, (t.a[1] + t.b[1]) / 2) : undefined }))

/** An upright lattice leg: four posts and a zigzag on each face. */
function leg(steel: Part, c: XY, U: V3, N: V3, z0: number, z1: number, r: number, detail: boolean) {
  if (!detail) { box(steel, [c[0], c[1], (z0 + z1) / 2], [U, N, UP], [r * 0.8, r * 0.8, (z1 - z0) / 2], '-2+2'); return }
  const Q = (a: number, b: number, z: number): V3 => add([c[0], c[1], z], add(mul(U, a * r), mul(N, b * r)))
  for (const [a, b] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) bar(steel, Q(a, b, z0), Q(a, b, z1), 0.17, 0.17, '-0')
  const n = Math.round((z1 - z0) / 4.4)
  for (let i = 0; i < n; i++) {
    const s = i % 2 ? 1 : -1, y0 = mix(z0, z1, i / n), y1 = mix(z0, z1, (i + 1) / n)
    for (const k of [-1, 1]) { bar(steel, Q(-s, k, y0), Q(s, k, y1), 0.085, 0.085, '-0+0'); bar(steel, Q(k, -s, y0), Q(k, s, y1), 0.085, 0.085, '-0+0') }
  }
}
function lights(p: P, detail: boolean) {
  const { steel, lamp } = p
  for (const t of TOWERS) {
    const U: V3 = [(t.b[0] - t.a[0]) / t.span, (t.b[1] - t.a[1]) / t.span, 0], N: V3 = [t.face[0], t.face[1], 0], r = 1.05, zs = 51.2, w = (t.span - 2 * r) / t.bays
    const X = (u: number, k: number, z: number): V3 => [t.a[0] + U[0] * u + N[0] * k, t.a[1] + U[1] * u + N[1] * k, z], lx = (i: number) => r + i * w
    for (let i = 0; i <= t.bays; i++) leg(steel, X(lx(i), 0, 0).slice(0, 2) as XY, U, N, t.z0, t.top - (detail ? 0 : 1), r, detail)
    if (!detail) { box(steel, X(t.span / 2, 0, 55.2), [U, N, UP], [t.span / 2, 1.05, 2]); lamp.lens(X(0.5, 1.05, 55.2), X(t.span - 0.5, 1.05, 55.2), 3.1, N); continue }
    for (const z of [t.top]) for (const k of [-r, r]) bar(steel, X(0, k, z), X(t.span, k, z), 0.17, 0.17)
    for (let i = 0; i < t.bays; i++) {
      const a = lx(i) + r, b = lx(i + 1) - r, arcZ = (x: number) => 53.4 - 1.9 * ((x - (a + b) / 2) / ((b - a) / 2)) ** 2, M = 6
      for (const k of [-r, r]) {
        chain(steel, Array.from({ length: M + 1 }, (_, q) => { const x = mix(a, b, q / M); return X(x, k, arcZ(x)) }), N, 0.12, 0.17)
        for (let q = 0; q < M; q++) { const x = mix(a, b, q / M), y = mix(a, b, (q + 1) / M); bar(steel, X(x, k, q % 2 ? t.top : arcZ(x)), X(y, k, q % 2 ? arcZ(y) : t.top), 0.09, 0.09, '-0+0') }
      }
      // the lamps in bent rows on the field side
      for (const [z, h] of [[53.7, 0.42], [55.2, 0.42]]) for (let q = 0; q < 3; q++) {
        const x0 = mix(a, b, (q + 0.1) / 3), x1 = mix(a, b, (q + 0.9) / 3), xm = (x0 + x1) / 2, dz = arcZ(xm) - 52.6
        box(steel, X(xm, r + 0.55, z + dz), [U, unit(add(N, [0, 0, -0.35])), unit(add(UP, mul(N, 0.35)))], [(x1 - x0) / 2, 0.3, h], '+1'); const f = unit(add(N, [0, 0, -0.35])), v = unit(add(UP, mul(N, 0.35))), c = add(X(xm, r + 0.55, z + dz), mul(f, 0.3)), e = (x: number, y: number) => add(c, add(mul(U, x * (x1 - x0) / 2), mul(v, y * h)))
        quad(lamp, e(-1, -1), e(1, -1), e(1, 1), e(-1, 1), f)
      }
      if (t.top - t.z0 > 25 && t.on) for (const s of [-1, 1]) bar(steel, X(s > 0 ? a : b, 0, 41), X(s > 0 ? b : a, 0, 51.3), 0.05, 0.05, '-0+0')
    }
    // struts tie the head to the lamps
    for (let i = 0; i <= t.bays; i++) bar(steel, X(lx(i), r, 55), X(lx(i), r + 0.6, 55), 0.12, 0.12)
  }
  // "citi FIELD" on the two big towers, over the brick wall
  for (const [t, from] of [[TOWERS[0], 0.32], [TOWERS[1], 0.0]] as [Tower, number][]) {
    const o: V3 = [-t.face[0], -t.face[1], 0], r = unit(cross(UP, o)), U: V3 = [(t.b[0] - t.a[0]) / t.span, (t.b[1] - t.a[1]) / t.span, 0], H = 4.2, half = (CITI * H) / 2, mid = from * t.span + half + 0.3
    const c = add([t.a[0], t.a[1], 0], add(mul(U, mid), mul(o, 1.25)))
    nameSign(p, (u, v, w) => add(c, add(mul(r, u), add(mul(o, w), [0, 0, 30.6 + v]))), H, 0.5, true, detail)
    for (const z of [31.4, 34]) box(steel, add(add(c, mul(o, -0.12)), [0, 0, z]), [r, o, UP], [half + 0.6, 0.12, 0.12])
  }
}

// ---------------------------------------------------------------------------
// The scoreboard over centre field (rebuilt 2023) and the outfield.

const SB: XY = [0, 92], SU: V3 = [0.9703, -0.242, 0], SF: V3 = [-0.242, -0.9703, 0]
function scoreboard(p: P, detail: boolean) {
  const { steel, win } = p, X = (a: number, k: number, z: number): V3 => [SB[0] + SU[0] * a + SF[0] * k, SB[1] + SU[1] * a + SF[1] * k, z]
  const a0 = 3.7, a1 = 53.7, z0 = 18.3, z1 = 47.8, ax: [V3, V3, V3] = [SU, SF, UP]
  // one screen toward the field, a blank one behind, a black frame between
  box(steel, X((a0 + a1) / 2, 1, (z0 + z1) / 2), ax, [(a1 - a0) / 2, 2.6, (z1 - z0) / 2])
  const face = (k: number, s: number, m: number) => {
    const A = a0 + m, B = a1 - m, C = z0 + m, D = z1 - m, k1 = k + s * 0.12, o = mul(SF, s)
    quad(win, X(A, k1, C), X(B, k1, C), X(B, k1, D), X(A, k1, D), o)
    if (detail) for (const [q, r2] of [[[A, C], [B, C]], [[B, C], [B, D]], [[B, D], [A, D]], [[A, D], [A, C]]]) quad(steel, X(q[0], k, q[1]), X(r2[0], k, r2[1]), X(r2[0], k1, r2[1]), X(q[0], k1, q[1]), [0, 0, 0].map((_, i) => X((q[0] + r2[0]) / 2, 0, (q[1] + r2[1]) / 2)[i] - X((A + B) / 2, 0, (C + D) / 2)[i]) as V3)
  }
  face(3.6, 1, 0.5); face(-1.6, -1, 0.5)
  if (detail) {
    // the back: five panels apart, with a lattice stair tower at the west end
    for (const a of [a0 + 16.2, a0 + 33.8]) box(steel, X(a, -1.75, (z0 + z1) / 2), ax, [0.25, 0.12, (z1 - z0) / 2 - 0.5], '+1')
    for (const a of [a0 + 8.1, a1 - 8.1]) box(steel, X(a, -1.75, 33), ax, [7.8, 0.12, 0.25], '+1')
    for (let i = 0; i < 8; i++) { const z = mix(z0, z1, i / 8), y = mix(z0, z1, (i + 1) / 8); bar(steel, X(a0 - 1.6, i % 2 ? 2.6 : -0.6, z), X(a0 - 1.6, i % 2 ? -0.6 : 2.6, y), 0.09, 0.09, '-0+0'); box(steel, X(a0 - 0.9, 1, z + 0.1), ax, [0.9, 1.7, 0.08], '+0') }
    for (const k of [-0.6, 2.6]) bar(steel, X(a0 - 1.6, k, z0 - 2), X(a0 - 1.6, k, z1), 0.15, 0.15)
  }
  // the legs down to the plaza and the batter's-eye block
  for (const a of detail ? [6, 17.5, 28.6, 40, 51.4] : [6, 40, 51.4]) for (const k of detail ? [-1, 3] : [1]) box(steel, X(a, k, 9.4), ax, [detail ? 0.45 : 1.2, detail ? 0.45 : 1.2, 9.4], '-2+2')
  if (detail) for (const [a, b] of [[40, 51.4], [6, 17.5]]) for (const s of [0, 1]) bar(steel, X(s ? a : b, -1, 9.2), X(s ? b : a, -1, 18.3), 0.16, 0.16, '-0+0')
  if (detail) { box(steel, X(43, 3.4, 17.2), ax, [9.5, 0.4, 0.95]); quad(win, X(33.8, 3.9, 16.5), X(52.2, 3.9, 16.5), X(52.2, 3.9, 17.9), X(33.8, 3.9, 17.9), SF) }
  // the crown: an arched truss, wall-backed, with the name on both sides
  const c0 = 10.1, c1 = 47, cm = (c0 + c1) / 2, top = (a: number) => 56.6 - 4 * ((a - cm) / 15.5) ** 2, bot = (a: number) => 50 - 2 * ((a - cm) / 15.5) ** 2, i0 = c0 + 3, i1 = c1 - 3, M = detail ? 10 : 4
  for (let i = 0; i < M; i++) {
    const a = mix(i0, i1, i / M), b = mix(i0, i1, (i + 1) / M), q = [X(a, 0, bot(a)), X(b, 0, bot(b)), X(b, 0, top(b)), X(a, 0, top(a))], k = mul(SF, 0.25)
    quad(steel, add(q[0], k), add(q[1], k), add(q[2], k), add(q[3], k), SF); quad(steel, sub(q[0], k), sub(q[1], k), sub(q[2], k), sub(q[3], k), mul(SF, -1))
    quad(steel, add(q[3], k), add(q[2], k), sub(q[2], k), sub(q[3], k), UP); quad(steel, add(q[0], k), add(q[1], k), sub(q[1], k), sub(q[0], k), [0, 0, -1])
  }
  for (const [a, s] of [[i0, -1], [i1, 1]]) quad(steel, X(a, 0.25, bot(a)), X(a, 0.25, top(a)), X(a, -0.25, top(a)), X(a, -0.25, bot(a)), mul(SU, s))
  for (const a of [c0 + 1.2, c1 - 1.2]) if (detail) leg(steel, X(a, 0.4, 0).slice(0, 2) as XY, SU, SF, z1 - 0.3, 54, 1.2, true); else box(steel, X(a, 0.4, 50.8), ax, [1, 1, 3.2], '-2')
  if (detail) {
    for (const k of [-1.7, 2.2]) {
      chain(steel, Array.from({ length: M + 1 }, (_, i) => { const a = mix(i0 - 1.6, i1 + 1.6, i / M); return X(a, k, top(a)) }), SF, 0.14, 0.17)
      chain(steel, Array.from({ length: M + 1 }, (_, i) => { const a = mix(i0, i1, i / M); return X(a, k, bot(a)) }), SF, 0.12, 0.15)
    }
    for (let i = 0; i <= M; i++) { const a = mix(i0, i1, i / M); for (const z of [top(a), bot(a)]) bar(steel, X(a, -1.7, z), X(a, 2.2, z), 0.1, 0.1, '-0+0'); bar(steel, X(a, 0, z1 - 0.1), X(a, 0, bot(a) + 0.1), 0.12, 0.12, '-0+0') }
  }
  for (const s of [1, -1]) { const o = mul(SF, s), r = unit(cross(UP, o)), c = X(cm + 0.7 * s, s > 0 ? 2.4 : -1.9, 0); nameSign(p, (u, v, w) => add(c, add(mul(r, u), add(mul(o, w), [0, 0, 49.9 + v]))), 4.45, 0.5, true, detail) }
  // the screen beside the right-field tower, on its own legs
  const t = TOWERS[3], U: V3 = [(t.b[0] - t.a[0]) / t.span, (t.b[1] - t.a[1]) / t.span, 0], N: V3 = [t.face[0], t.face[1], 0], Y = (a: number, k: number, z: number): V3 => [t.a[0] + U[0] * a + N[0] * k, t.a[1] + U[1] * a + N[1] * k, z], bx: [V3, V3, V3] = [U, N, UP]
  box(steel, Y(33.2, 1.2, 38.9), bx, [12, 0.9, 10.4]); box(win, Y(33.2, 2.13, 38.9), bx, [11.4, 0.07, 9.9], '-1')
  for (const a of detail ? [28.5, 36, 44.4] : [30, 43]) for (const k of detail ? [-1.6, 1.2] : [0.6]) box(steel, Y(a, k, 24.5), bx, [detail ? 0.25 : 0.6, detail ? 0.25 : 0.6, 5], '-2')
  if (detail) for (const a of [28.5, 36, 44.4]) { bar(steel, Y(a, -1.6, 29.4), Y(a, 0.4, 48), 0.15, 0.15); bar(steel, Y(a, -1.6, 20.6), Y(a, 1.2, 28.6), 0.12, 0.12, '-0+0') }
}

function outfield(p: P, detail: boolean) {
  const { steel, green, stone, win, orange, brick } = p
  // the batter's eye: a black block with two rows of windows over a dark well, the apple in front
  const eye: XY[] = [[0.6, 77.5], [28.2, 74], [28.6, 86.5], [0.6, 93]]
  mass(steel, steel, eye, 0, 15.6)
  { const a = eye[0], b = eye[1], L = Math.hypot(b[0] - a[0], b[1] - a[1]), U: V3 = [(b[0] - a[0]) / L, (b[1] - a[1]) / L, 0], O: V3 = [U[1], -U[0], 0], X = (u: number, k: number, z: number) => add([a[0], a[1], z], add(mul(U, u), mul(O, k)))
    for (const [u, z, w, h] of detail ? [[4, 13.4, 2.6, 0.7], [11, 13.4, 3.2, 0.7], [18.5, 13.4, 3.2, 0.7], [25, 13.4, 1.8, 0.7], [4, 9, 2.6, 0.9]] : [[14, 13.4, 12, 0.7]]) { if (detail) box(steel, X(u, 0, z), [U, O, UP], [w + 0.2, 0.16, h + 0.2], '-1'); quad(win, X(u - w, 0.27, z - h), X(u + w, 0.27, z - h), X(u + w, 0.27, z + h), X(u - w, 0.27, z + h), O); if (!detail) box(steel, X(u, 0, z), [U, O, UP], [w + 0.2, 0.12, h + 0.2], '-1') }
    if (detail) { box(steel, X(17.5, 0.05, 8.2), [U, O, UP], [7.4, 0.16, 3], '-1'); box(steel, X(L / 2, 0.1, 11.4), [U, O, UP], [L / 2, 0.2, 0.2], '-1') }
  }
  const well: XY[] = [[5.2, 71], [21.4, 66.8], [27.6, 74.2], [0.8, 77.8]]
  { const v = well.map((q, i) => v3(q, i < 2 ? 2.4 : 6.6)), c: V3 = [13.7, 72.4, 0]; quad(steel, v[0], v[1], v[2], v[3], UP); lid(steel, well, 0, false); v.forEach((a, i) => { const b = v[(i + 1) % 4], m = mul(add(a, b), 0.5); quad(steel, [a[0], a[1], 0], [b[0], b[1], 0], b, a, [m[0] - c[0], m[1] - c[1], 0]) }) }
  // the Home Run Apple, up, over its round black housing
  { const c: XY = [13, 72.4], n = detail ? 12 : 6, R = (r: number, i: number): XY => { const t = (2 * Math.PI * (i % n)) / n; return [c[0] + r * Math.cos(t), c[1] + r * Math.sin(t)] }
    const drum = Array.from({ length: n }, (_, i) => R(3.1, i)); ringWalls(steel, drum, 0, 5.2); lid(steel, drum, 5.2)
    const prof: XY[] = detail ? [[1.7, 5.2], [2.05, 6.4], [2.4, 8], [2.32, 9], [1.7, 9.55], [0.7, 9.6], [0.02, 9.2]] : [[1.7, 5.2], [2.4, 8], [1.8, 9.5], [0.02, 9.4]]
    for (let k = 1; k < prof.length; k++) for (let i = 0; i < n; i++) {
      const A = v3(R(prof[k - 1][0], i), prof[k - 1][1]), B = v3(R(prof[k - 1][0], i + 1), prof[k - 1][1]), C = v3(R(prof[k][0], i + 1), prof[k][1]), D = v3(R(prof[k][0], i), prof[k][1]), g = (q: V3) => unit(sub(q, [c[0], c[1], 7.3])), N = [A, B, C, D].map(g)
      if (k < prof.length - 1) { orange.tri(A, B, C, undefined, undefined, undefined, [N[0], N[1], N[2]]); orange.tri(A, C, D, undefined, undefined, undefined, [N[0], N[2], N[3]]) } else tri(orange, A, B, v3(c, prof[k][1]), UP)
    }
    if (detail) { disc(stone, stone, [c[0] - 0.45, c[1] - 2.05, 7.5], [0.976, -0.216, 0], [-0.216, -0.976, 0], 1.05, 0.28, 12); bar(brick, [c[0], c[1], 9], [c[0] + 0.15, c[1], 10.4], 0.12); box(green, [c[0] + 0.75, c[1] - 0.1, 10.1], [unit([1, 0, 0.35]), [0, 1, 0], unit([-0.35, 0, 1])], [0.65, 0.3, 0.07]) }
  }
  // the outfield wall, blue-black with its orange line
  const line: XY[] = [[70.5, -2.8], [66.4, 8.6], [58, 31], [40, 59], [34, 63], [21.4, 66.8], [5.2, 71]]
  for (let i = 1; i < line.length; i++) {
    const a = line[i - 1], b = line[i], L = Math.hypot(b[0] - a[0], b[1] - a[1]), U: V3 = [(b[0] - a[0]) / L, (b[1] - a[1]) / L, 0], O: V3 = [-U[1], U[0], 0], c: V3 = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2, 0]
    box(steel, add(c, add(mul(O, -0.2), [0, 0, 1.74])), [U, O, UP], [L / 2 + 0.05, 0.25, 1.74], '-2')
    box(orange, add(c, add(mul(O, -0.2), [0, 0, 3.58])), [U, O, UP], [L / 2 + 0.05, 0.33, 0.11])
  }
  for (const [x, y] of [[-69.4, 33.4], [70, -2]]) post(orange, x, y, 0.8, 22.9, detail ? 0.16 : 0.22)
  // centre-field bleachers
  const seats = (a: XY, b: XY, back: XY, z0: number, z1: number, depth: number, n: number, blocks: number, base: number, under?: number, deck = 0) => {
    const L = Math.hypot(b[0] - a[0], b[1] - a[1]), l = Math.hypot(...back), o: V3 = [back[0] / l, back[1] / l, 0], u: V3 = [(b[0] - a[0]) / L, (b[1] - a[1]) / L, 0], place = (s: number, d: number, z: number): V3 => [a[0] + u[0] * s - o[0] * d, a[1] + u[1] * s - o[1] * d, z]
    const sec: Sec = () => { const { q, go, rows } = sectionPen(detail); go(0, base, steel); go(0, z0 + 0.8, steel); if (detail) { go(-0.3, z0 + 0.8, steel); go(-0.3, z0, steel) } rows(detail ? -1.2 : 0, detail ? z0 : z0 + 0.8, -depth, z1, n, green); go(-depth, z1, stone); go(-depth - deck, z1, steel); if (under) { go(-depth - deck, 0, steel); go(-under, 0, steel); go(-under, base, steel) } else go(-depth - deck, 0, steel); return q }
    const ss = [0], cuts: (number | undefined)[] = [], minor = [false]
    if (detail) for (let i = 1; i < blocks; i++) { const c = (i / blocks) * L; cuts[ss.length - 1] = c - 0.6; ss.push(c + 0.6); minor.push(true) }
    ss.push(L); minor.push(false)
    loft(ss, sec, steel, place, () => mul(o, -1), { cuts, aisle: stone, minor })
  }
  seats([28.4, 66.4], [44, 60.4], [0.36, 0.933], 3.6, 8.9, 14, 6, 3, 0)
  // right field: the lower seats under the porch, the porch itself, the corner between it and the bowl
  seats([71.4, -3], [59.2, 30], [0.938, 0.347], 3.7, 8.6, 9, 4, 4, 0)
  seats([77.2, -18.2], [58.4, 30.6], [0.933, 0.359], 13.2, 19.6, 16.6, 7, 5, 11.4, 8.6, 7.9)
  { const e = at(S2, front2(S2), 2), f = at(S2, 13, 8.2), g: V3 = [84, 2.4, 9], h: V3 = [71.4, -3, 3.7]; tri(green, e, h, f, UP); tri(green, h, g, f, UP); quad(steel, [e[0], e[1], 0], [h[0], h[1], 0], h, e, [-0.5, 0.85, 0]); quad(steel, [e[0], e[1], 0], [f[0], f[1], 0], f, e, sub(at(S2 - 1, 20, 0), at(S2, 20, 0))); quad(steel, [f[0], f[1], 0], [g[0], g[1], 0], g, f, [0.8, -0.6, 0]) }
  // the bullpen deck behind the wall, the plaza bridge (Shea Bridge) over it with its two arched trusses
  const deck: XY[] = [[49.8, 66], [53.6, 78.4], [66.6, 72.6], [63.4, 71], [73.6, 44.6], [79, 44.6], [80.4, 39.4], [60, 33.6]]
  ringWalls(steel, deck, 7.6, 9.2); lid(stone, deck, 9.2); lid(steel, deck, 7.6, false)
  for (const [x, y] of [[53, 60], [57, 50], [61, 38], [66, 60], [70, 50]]) post(steel, x, y, 0, 7.7, 0.45, [1, 0, 0], 0.45, '-2+2')
  const U = unit([10.2, -26.4, 0]), O = unit(cross(U, UP))
  for (const [bx, by] of [[52.8, 63.2], [62.2, 68]]) {
    const L = bx < 60 ? 25 : 24, N = detail ? 8 : 4, X = (a: number, z: number): V3 => [bx + U[0] * a, by + U[1] * a, z], h = (i: number) => 9.7 + 4.3 * Math.sin((Math.PI * i) / N)
    chain(steel, Array.from({ length: N + 1 }, (_, i) => X((i / N) * L, h(i))), O, 0.28, 0.3)
    if (!detail) continue
    bar(steel, X(0, 9.75), X(L, 9.75), 0.24, 0.24)
    for (let i = 1; i < N; i++) { bar(steel, X((i / N) * L, 9.8), X((i / N) * L, h(i)), 0.12, 0.12, '-0+0'); if (i < N - 1) bar(steel, X((i / N) * L, i % 2 ? h(i) : 9.8), X(((i + 1) / N) * L, i % 2 ? 9.8 : h(i + 1)), 0.1, 0.1, '-0+0') }
  }
}
const front2 = (s: number) => wallAt(s)

// ---------------------------------------------------------------------------
// The buildings round the outfield and up the west side.

/** A wall in storeys: for each edge of a ring, [z, material] from the ground up. */
const storeys = (g: XY[], q: [number, Part][], skip: number[] = []) => { let z = 0; for (const [z1, m] of q) { ringWalls(m, g, z, z1, false, skip); z = z1 } }
/** A parapet along part of a ring. */
function parapet(part: Part, cap: Part, g: XY[], from: number, to: number, z0: number, z1: number) {
  const q = insetRing(g, 0.45), n = g.length
  for (let i = from; i < to; i++) {
    const a = g[i % n], b = g[(i + 1) % n], c = q[(i + 1) % n], d = q[i % n], o: V3 = [a[0] - d[0], a[1] - d[1], 0], e: V3 = [b[1] - a[1], a[0] - b[0], 0], k = dot(o, e) > 0 ? 1 : -1
    quad(part, v3(a, z0), v3(b, z0), v3(b, z1), v3(a, z1), mul(e, k)); quad(part, v3(d, z0), v3(c, z0), v3(c, z1), v3(d, z1), mul(e, -k)); quad(cap, v3(a, z1), v3(b, z1), v3(c, z1), v3(d, z1), UP)
    if (i === from && to - from < n) quad(part, v3(a, z0), v3(d, z0), v3(d, z1), v3(a, z1), sub(v3(a, 0), v3(b, 0)))
    if (i === to - 1 && to - from < n) quad(part, v3(b, z0), v3(c, z0), v3(c, z1), v3(b, z1), sub(v3(b, 0), v3(a, 0)))
  }
}
/** Steel posts, beams and panels standing on one edge of a building. */
function frame(p: P, a: XY, b: XY, n: number, z0: number, z1: number, detail: boolean, o: { glass?: [number, number], beams?: number[], brace?: boolean, open?: [number, number] }) {
  const L = Math.hypot(b[0] - a[0], b[1] - a[1]), U: V3 = [(b[0] - a[0]) / L, (b[1] - a[1]) / L, 0], O: V3 = [U[1], -U[0], 0], X = (u: number, k: number, z: number): V3 => [a[0] + U[0] * u + O[0] * k, a[1] + U[1] * u + O[1] * k, z], ax: [V3, V3, V3] = [U, O, UP]
  if (o.glass) { const [y0, y1] = o.glass; quad(p.win, X(0.4, 0.1, y0), X(L - 0.4, 0.1, y0), X(L - 0.4, 0.1, y1), X(0.4, 0.1, y1), O); for (const [z, s] of [[y0, -1], [y1, 1]]) quad(p.win, X(0.4, 0, z), X(L - 0.4, 0, z), X(L - 0.4, 0.1, z), X(0.4, 0.1, z), [0, 0, s]) }
  if (!detail) return X
  for (let i = 0; i <= n; i++) box(p.steel, X(Math.min(L - 0.25, Math.max(0.25, (i * L) / n)), 0.15, (z0 + z1) / 2), ax, [0.25, 0.25, (z1 - z0) / 2], '-1')
  for (const z of o.beams ?? []) box(p.steel, X(L / 2, 0.14, z), ax, [L / 2, 0.22, 0.28], '-1')
  if (o.brace) for (let i = 0; i < n; i++) bar(p.steel, X(((i + (i % 2)) * L) / n, 0.25, o.glass![0]), X(((i + 1 - (i % 2)) * L) / n, 0.25, o.glass![1]), 0.14, 0.14, '-0+0')
  return X
}

function buildings(p: P, detail: boolean) {
  const { brick, stone, steel, win } = p
  // left field's back, facing the bay: brick base, open steel storeys, a brick band on top
  const n0: XY = [-85.6, 75.6], n1: XY = [-14.6, 103], lf: XY[] = [n1, n0, [-83, 69], [-12, 96.4]]
  { const top = 22.6, L = Math.hypot(n1[0] - n0[0], n1[1] - n0[1]), U: V3 = [(n1[0] - n0[0]) / L, (n1[1] - n0[1]) / L, 0], O: V3 = [-U[1], U[0], 0], X = (u: number, k: number, z: number): V3 => [n0[0] + U[0] * u + O[0] * k, n0[1] + U[1] * u + O[1] * k, z], N = detail ? 10 : 5
    ringWalls(brick, lf, 0, ROOF, false, [0]); parapet(brick, stone, lf, 0, 2, ROOF, 29.5); lid(stone, lf, ROOF)
    const F = (a: number, b: number, z: number, y: number, m: Part, k = 0) => quad(m, X(a, k, z), X(b, k, z), X(b, k, y), X(a, k, y), O)
    F(0, L, 0, 10.2, brick); F(0, L, 16.6, top, steel); F(0, L, top, ROOF, brick)
    F(0, L, 10.2, 16.6, steel, -2.4); quad(stone, X(0, 0, 10.2), X(L, 0, 10.2), X(L, -2.4, 10.2), X(0, -2.4, 10.2), UP); quad(steel, X(0, 0, 16.6), X(L, 0, 16.6), X(L, -2.4, 16.6), X(0, -2.4, 16.6), [0, 0, -1])
    for (const [u, s] of [[0.08, 1], [L - 0.08, -1]]) quad(steel, X(u, 0, 10.2), X(u, -2.4, 10.2), X(u, -2.4, 16.6), X(u, 0, 16.6), mul(U, s))
    for (let i = 0; i <= N; i++) box(steel, X(Math.min(L - 0.22, Math.max(0.22, (i * L) / N)), 0, (10.2 + top) / 2), [U, O, UP], [0.3, 0.3, (top - 10.2) / 2])
    if (detail) { box(steel, X(L / 2, 0, top), [U, O, UP], [L / 2 + 0.16, 0.36, 0.3]); box(stone, X(L / 2, 0, 10.3), [U, O, UP], [L / 2 + 0.16, 0.2, 0.22]); box(steel, X(L / 2, 0, 16.7), [U, O, UP], [L / 2 + 0.16, 0.33, 0.3])
      for (let i = 0; i < N; i++) { const a = ((i + 0.5) * L) / N; if (i % 3 !== 1) box(stone, X(a + 1.8, -1.6, 13.4), [U, O, UP], [1.1, 0.8, 3.2], '-1-2+2'); for (const z of [18.2, 19.8, 21.2]) box(steel, X(a, 0, z), [U, O, UP], [L / N / 2 - 0.3, 0.13, 0.12], '-1-0+0') }
      // the blank board under the canopy above
      const c = X(43.5, -4.2, 35); box(steel, c, [U, O, UP], [13.6, 0.5, 3.9]); }
  }
  { const g: XY[] = [[-15, 102.8], [-10.4, 104.6], [-2.2, 98.6], [-6.5, 80], [-22, 86]]; storeys(g, [[10.2, brick], [19.4, steel]]); lid(stone, g, 19.4) }
  mass(brick, stone, [[-16, 102.4], [-10.6, 104.4], [-8, 97.6], [-14, 95.4]], 19, 24.8, { par: 0.6 })
  // the block with the name sign, its steel front over a brick base
  const w1: XY[] = [[-119, 54.6], [-108.6, 19.6], [-101, 19.6], [-101, 46], [-86.4, 67.2]]
  storeys(w1, [[10.2, brick], [22.6, steel], [ROOF, brick]]); lid(stone, w1, ROOF); parapet(brick, stone, w1, 4, 6, ROOF, 29.5)
  frame(p, w1[4], w1[0], 5, 10.2, 22.6, detail, { glass: [17, 21.8], beams: [16.4, 22.5], brace: true }); 
  { const a = w1[4], b = w1[0], L = Math.hypot(b[0] - a[0], b[1] - a[1]), U: V3 = [(b[0] - a[0]) / L, (b[1] - a[1]) / L, 0], O: V3 = [U[1], -U[0], 0], c = add([a[0], a[1], 0], mul(U, 1.9 + (CITI * 4.05) / 2)); nameSign(p, (u, v, w) => add(c, add(mul(U, u), add(mul(O, 0.05 + w), [0, 0, 23.4 + v]))), 4.05, 0.4, true, detail) }
  // the ramps down the west side: two sloping decks in a steel frame
  const slope = (g: XY[], zs: number[], wallM: Part) => { g.forEach((a, i) => { const j = (i + 1) % g.length, b = g[j]; quad(wallM, v3(a, 0), v3(b, 0), v3(b, zs[j]), v3(a, zs[i]), [a[1] < 1e9 ? b[1] - a[1] : 0, a[0] - b[0], 0]) }); for (const [a, b, c] of earclip(g)) tri(stone, v3(g[a], zs[a]), v3(g[b], zs[b]), v3(g[c], zs[c]), UP) }
  const ccw = (g: XY[]) => (g.reduce((s, a, i) => { const b = g[(i + 1) % g.length]; return s + a[0] * b[1] - b[0] * a[1] }, 0) > 0 ? g : [...g].reverse())
  const r1 = ccw([[-132.8, 60.9], [-116.6, 12.6], [-102.4, 12.6], [-102.4, 18.6], [-112.4, 22], [-127.6, 62.9]]), zr = (q: XY) => mix(25, 22.6, Math.max(0, Math.min(1, (q[1] - 20) / 38))), zi = (q: XY) => mix(19.6, 22.2, Math.max(0, Math.min(1, (q[1] - 20) / 38)))
  slope(r1, r1.map(zr), steel)
  const r2 = ccw([[-127.7, 62.8], [-112.5, 21.9], [-107, 19.9], [-118.6, 55], [-123.4, 64.4]]); slope(r2, r2.map(zi), steel)
  for (const [a, b, n] of [[[-132.8, 60.9], [-116.6, 12.6], 7], [[-123.4, 64.4], [-132.8, 60.9], 2]] as [XY, XY, number][]) {
    const L = Math.hypot(b[0] - a[0], b[1] - a[1]), U: V3 = [(b[0] - a[0]) / L, (b[1] - a[1]) / L, 0], O: V3 = [U[1], -U[0], 0], X = (u: number, k: number, z: number): V3 => [a[0] + U[0] * u + O[0] * k, a[1] + U[1] * u + O[1] * k, z], s = dot(O, [-1, 0.2, 0]) > 0 ? 1 : -1, zt = (u: number) => zr([a[0] + U[0] * u, a[1] + U[1] * u])
    // brick and stone ground floor, two dark open storeys between sloping deck edges
    quad(brick, X(-0.1, s * 0.35, 0), X(L + 0.1, s * 0.35, 0), X(L + 0.1, s * 0.35, 9.6), X(-0.1, s * 0.35, 9.6), mul(O, s)); quad(stone, X(-0.1, s * 0.35, 9.6), X(L + 0.1, s * 0.35, 9.6), X(L + 0.1, -s * 0.8, 9.6), X(-0.1, -s * 0.8, 9.6), UP)
    for (const u of [-0.1, L + 0.1]) quad(brick, X(u, -s * 0.8, 0), X(u, s * 0.35, 0), X(u, s * 0.35, 9.6), X(u, -s * 0.8, 9.6), mul(U, u > 0 ? 1 : -1))
    if (!detail) continue
    box(stone, X(L / 2, s * 0.4, 9.2), [U, O, UP], [L / 2 + 0.2, 0.2, 0.55])
    for (let i = 0; i <= n; i++) { const u = Math.min(L - 0.32, Math.max(0.32, (i * L) / n)); box(steel, X(u, s * 0.2, (9.6 + zt(u)) / 2), [U, O, UP], [0.28, 0.28, (zt(u) + 0.9 - 9.6) / 2]) }
    for (const dz of [0.55, -5.2, -10]) { const A = X(0.1, 0, zt(0) + dz), B = X(L - 0.1, 0, zt(L) + dz); bar(dz > 0 ? steel : stone, A, B, 0.16, 0.32) }
    for (let i = 0; i < n; i++) { const u = ((i + 0.5) * L) / n; box(steel, X(u, s * 0.3, 4.3), [U, O, UP], [L / n / 2 - 0.8, 0.12, 3.1], s > 0 ? '-1' : '+1'); quad(win, X(u - L / n / 2 + 1, s * 0.5, 1.6), X(u + L / n / 2 - 1, s * 0.5, 1.6), X(u + L / n / 2 - 1, s * 0.5, 7), X(u - L / n / 2 + 1, s * 0.5, 7), mul(O, s)) }
  }
  // the stair tower and the gate beside the west wall
  const w0 = wall(0, 0), tower: XY[] = [[-113.6, 10.6], [-110.4, 1], [-103, 1], [-103, 13.2], [-106, 13.2]]
  mass(brick, stone, tower, 0, 33.2, { par: 1.1 })
  mass(brick, stone, [[-114.6, -8.2], [-101, -8.2], [-101, 2], [-110.6, 2], [-108.6, -5.4]], 0, 28.2)
  mass(brick, stone, [[-117.6, -8.6], [-109, -8.6], [-111.6, 3.6], [-118.9, 0.6]], 0, 9.2, { par: 0.7 })
  { const g = ccw([[-119, 0.4], [-111.6, 3.4], [-116.6, 16.2], [-122.6, 24.6], [-126, 22.8]]); slope(g, g.map(q => mix(9.4, 1.4, Math.max(0, Math.min(1, (q[1] - 1) / 21)))), brick) }
  void w0
  // where the south-east wall ends: the roof on to the stand, a brick stair tower, a low gate wing
  mass(brick, stone, [[90.2, -57.2], [94, -45.4], [88, -38], [80, -45], [84, -52]], 0, 28.2)
  mass(brick, stone, [[88.4, -39.6], [94.6, -45.6], [100.8, -39.2], [94.8, -32.4]], 0, 33, { par: 1.1 })
  mass(brick, stone, [[92.4, -56.8], [102, -45], [98, -36], [90, -44]], 0, 9.6, { par: 0.7 })
  // the walk round the right-field corner on its posts, the roofs inside and outside it
  const outA: XY[] = [[120, 0.8], [111.6, -21.4], [94.4, -27.6]], inA: XY[] = [[113.6, 1.6], [107, -16.8], [90.6, -22.6]], walk = [...outA, ...[...inA].reverse()]
  ringWalls(steel, walk, 16.4, 20.9); lid(stone, walk, 20.2); lid(steel, walk, 16.4, false); { const q = insetRing(walk, 0.3); ringWalls(steel, q, 20.2, 20.9, true); walk.forEach((a, i) => { const j = (i + 1) % walk.length; quad(steel, v3(a, 20.9), v3(walk[j], 20.9), v3(q[j], 20.9), v3(q[i], 20.9), UP) }) }
  for (const [x, y] of [[109.4, -18.8], [114.6, -9.4], [99, -25.2], [111, -7]]) post(steel, x, y, 8, 16.5, 0.45)
  if (detail) for (const [a, b] of [[outA[0], outA[1]], [outA[1], outA[2]]]) for (let i = 1; i < 6; i++) { const q: XY = [mix(a[0], b[0], i / 6), mix(a[1], b[1], i / 6)], L = Math.hypot(b[0] - a[0], b[1] - a[1]), U: V3 = [(b[0] - a[0]) / L, (b[1] - a[1]) / L, 0]; box(steel, v3(q, 18.6), [U, [-U[1], U[0], 0], UP], [0.12, 0.16, 2.3]) }
  mass(brick, stone, [[80, -21], [98, -29], [114, -24.4], [126.5, -21.4], [122.6, 1], [112, 3], [98, -9]], 0, 9.7)
  mass(brick, stone, [[118.4, 5.6], [124.6, 4.4], [132.2, -17], [121.6, -20.6]], 0, 13, { par: 0.8 })
  // the long right-field building: brick piers and stone bands, dark windows, set-back roofs
  const rf: XY[] = [[79, 120], [52.6, 110], [80.6, 38.2], [98.8, -9.6], [111, -3.4], [113, 3.4], [123.3, 5.4]]
  mass(brick, stone, rf, 0, 20); parapet(stone, stone, rf, 6, 9, 20, 20.9); 
  const wins = (a: XY, b: XY, n: number, z0: number, detailOnly: boolean) => {
    const L = Math.hypot(b[0] - a[0], b[1] - a[1]), U: V3 = [(b[0] - a[0]) / L, (b[1] - a[1]) / L, 0], O: V3 = [U[1], -U[0], 0], X = (u: number, k: number, z: number): V3 => [a[0] + U[0] * u + O[0] * k, a[1] + U[1] * u + O[1] * k, z], ax: [V3, V3, V3] = [U, O, UP]
    if (!detail) { if (!detailOnly) for (const [y0, y1] of [[12.4, 17.4], [3, 7.6]]) if (y0 > z0) { box(win, X(L / 2, 0, (y0 + y1) / 2), ax, [L / 2 - 1.5, 0.12, (y1 - y0) / 2], '-1') } return }
    box(stone, X(L / 2, 0, 18.7), ax, [L / 2 + 0.06, 0.3, 0.5]); box(stone, X(L / 2, 0, 10.4), ax, [L / 2 + 0.06, 0.34, 0.55])
    for (let i = 0; i < n; i++) {
      const u = ((i + 0.5) * L) / n, h = L / n / 2
      box(stone, X(((i + 0.02) * L) / n + 0.5, 0, (z0 + 18.2) / 2), ax, [0.5, 0.29, (18.2 - z0) / 2], i || z0 < 1 ? '-2+2' : '+2')
      for (const [y0, y1] of [[11.6, 17.4], [2.2, 8.2]]) if (y0 > z0 - 1 || z0 < 1) { box(steel, X(u + 0.25, 0, (y0 + y1) / 2), ax, [h - 1.2, 0.14, (y1 - y0) / 2], '-1'); for (const s of [-0.5, 0.5]) { const c = u + 0.25 + s * (h - 1.2), w = (h - 1.2) / 2 - 0.12; quad(win, X(c - w, 0.2, y0 + 0.25), X(c + w, 0.2, y0 + 0.25), X(c + w, 0.2, y1 - 0.25), X(c - w, 0.2, y1 - 0.25), O) } }
    }
  }
  wins([123.3, 5.4], [79, 120], 12, 0, false); wins([79, 120], [52.6, 110], 3, 9.2, true); wins([52.6, 110], [68.2, 70], 5, 9.2, false)
  mass(steel, stone, [[93, 37.4], [104.4, 6.8], [111.4, 9.4], [99.6, 40]], 19.8, 27.2)
  mass(steel, stone, [[96, 45], [99.4, 38], [110.6, 9], [115.8, 11], [102.6, 47.4]], 19.8, 23.8)
  for (const [x, y] of [[80.5, 88], [88.5, 67], [94, 53]] as XY[]) box(stone, [x, y, 21.6], [unit([0.36, -0.93, 0]), unit([0.93, 0.36, 0]), UP], [4.6, 2.3, 1.7], '-2')
  { // the bare frame of the sign over the penthouse; the sponsor's script is left out
    const a: V3 = [100.6, 32, 0], U = unit([9.2, -24, 0]), O = unit(cross(U, UP)), X = (u: number, k: number, z: number) => add(a, add(mul(U, u), add(mul(O, k), [0, 0, z])))
    if (!detail) box(steel, X(12.3, 0, 32.35), [U, O, UP], [12.2, 0.3, 5.35], '-2'); else {
      for (const z of [28.6, 33.4, 37.6]) bar(steel, X(0, 0, z), X(24.6, 0, z), 0.16, 0.16)
      for (let i = 0; i <= 5; i++) { bar(steel, X(i * 4.9, 0, 27.1), X(i * 4.9, 0, 37.7), 0.15, 0.15, '-0'); bar(steel, X(i * 4.9, 3, 27.1), X(i * 4.9, 0, 36.8), 0.11, 0.11, '-0+0'); if (i < 5) bar(steel, X((i + (i % 2)) * 4.9, 0, 28.6), X((i + 1 - (i % 2)) * 4.9, 0, 37.6), 0.09, 0.09, '-0+0') }
    }
  }
  // the raised plaza behind centre field on its brick walls, the row of stalls at its edge
  const pl = ccw([[-9.6, 98.6], [1.2, 104.6], [-0.4, 111.4], [32.4, 123.2], [27.6, 137], [66.8, 151], [78.4, 121], [54, 111], [67.6, 73], [53.4, 78.6], [26, 80], [-3, 84]])
  mass(brick, stone, pl, 0, 9.2); { const i = pl.findIndex(q => q[0] === 78.4), j = pl.findIndex(q => q[0] === -9.6), n = pl.length; parapet(brick, stone, pl, i, i + ((j - i + n) % n), 9.2, 10.3) }
  mass(brick, stone, [[-3.2, 121.2], [0, 111.8], [32, 123.6], [28.8, 133]], 0, 12.7)
}

export function build(detail: boolean) {
  const p: P = { brick: new Part(), stone: new Part(), steel: new Part(), green: new Part(), win: new Part(), orange: new Part(), lamp: new Part() }
  const took: string[] = []
  let was = 0
  const step = (name: string, f: () => void) => { f(); const n = Object.values(p).reduce((s, q) => s + q.triangles, 0); took.push(`${name} ${n - was}`); was = n }
  step('stands', () => stands(p, detail)); step('outer', () => outer(p, detail)); step('lights', () => lights(p, detail)); step('scoreboard', () => scoreboard(p, detail)); step('outfield', () => outfield(p, detail)); step('buildings', () => buildings(p, detail))
  if (import.meta.main) console.log(took.join(', '))
  return [
    { part: p.brick, material: finish('citi-brick', 0xba866e) },
    { part: p.stone, material: PALETTE.stone },
    { part: p.steel, material: finish('citi-steel', 0x4a4f57) },
    { part: p.green, material: finish('mets-green', 0x455a50) },
    { part: p.win, material: PALETTE.window },
    { part: p.orange, material: finish('neon-mets-orange', 0xd9653b) },
    { part: p.lamp, material: FLOODLIGHT },
  ]
}

const REPLACES = ['way/604023701', 'way/1445223372', 'way/1445222220', 'way/1445222221', 'way/1445222222', 'way/604024892', 'way/1518492091', 'way/1553291644', 'way/1060517536', 'way/1553289790', 'way/1518492090']
if (import.meta.main) {
  for (const detail of [false, true]) {
    const parts = build(detail), triangles = parts.reduce((s, { part }) => s + part.triangles, 0)
    const glb = writeGlb('Citi Field', parts, {
      license: 'CC0-1.0', bearing: 0, elevation: 0, anchor: [40.757062, -73.845831], height: 59,
      frame: 'Y up, -Z north, +X east, metres; origin at the ground anchor', replaces: REPLACES,
    })
    const out = new URL(`../models/nyc-citi-field${detail ? '.detail' : ''}.glb`, import.meta.url).pathname
    await Bun.write(out, glb)
    console.log(`${out}: ${triangles} triangles, ${glb.length} bytes`)
    if (triangles > (detail ? 40000 : 6500) || glb.length > (detail ? 1_532_864 : 256_000)) console.log('BUDGET EXCEEDED')
  }
}
