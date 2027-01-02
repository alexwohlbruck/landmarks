/**
 * Mendebrunnen, Augustusplatz, Leipzig: fountain of 1883-1886 by Adolf Gnauth, finished by Hugo Licht, with bronzes by Jacob Ungerer.
 * Original procedural geometry, CC0-1.0.
 *
 *   bun generators/leipzig-mendebrunnen.ts   writes models/leipzig-mendebrunnen.glb and .detail.glb
 *
 * SOURCES
 *   OSM way/35462509 (ODbL): the outer pool's outline, position, turn. dl-de/by-2-0 GeoSN DOM1, DGM1, DOP20 (geodaten.sachsen.de): ground, rims.
 *   de.wikipedia.org/wiki/Brunnen_in_Leipzig (section Mendebrunnen): who made it, dates, "almost 18 m" for the obelisk, what the figures are.
 *   Photos (Wikimedia Commons):
 *   p1: "Mendebrunnen Gesamtansicht Leipzig 2011.jpg", Appaloosa, CC BY-SA 3.0: straight front from the north, long lens: every height and width measured in it
 *      https://commons.wikimedia.org/wiki/File:Mendebrunnen_Gesamtansicht_Leipzig_2011.jpg
 *   p2: "Leipzig Mendebrunnen 2010.jpg", Andreas Praefcke, CC BY 3.0: from the south
 *      https://commons.wikimedia.org/wiki/File:Leipzig_Mendebrunnen_2010.jpg
 *   p3: "Leipzig - Augustusplatz - Mendebrunnen 01 ies.jpg", Frank Vincentz, CC BY-SA 3.0: cartouche, scrolls and nereids close up
 *      https://commons.wikimedia.org/wiki/File:Leipzig_-_Augustusplatz_-_Mendebrunnen_01_ies.jpg
 *   p4: "Leipzig - Augustusplatz - Mendebrunnen 02 ies.jpg", Frank Vincentz, CC BY-SA 3.0: from the north, the bowl
 *      https://commons.wikimedia.org/wiki/File:Leipzig_-_Augustusplatz_-_Mendebrunnen_02_ies.jpg
 *   p5: "Leipzig - Augustusplatz - Mendebrunnen 03 ies.jpg", Frank Vincentz, CC BY-SA 3.0: from the south
 *      https://commons.wikimedia.org/wiki/File:Leipzig_-_Augustusplatz_-_Mendebrunnen_03_ies.jpg
 *   p6: "Leipzig - Augustusplatz - Mendebrunnen 04 ies.jpg", Frank Vincentz, CC BY-SA 3.0: nereid, scroll shell and hippocamp from the side
 *      https://commons.wikimedia.org/wiki/File:Leipzig_-_Augustusplatz_-_Mendebrunnen_04_ies.jpg
 *   p7: "Leipzig - Augustusplatz - Mendebrunnen 05 ies.jpg", Frank Vincentz, CC BY-SA 3.0: south face, the two nereids
 *      https://commons.wikimedia.org/wiki/File:Leipzig_-_Augustusplatz_-_Mendebrunnen_05_ies.jpg
 *   p8: "Leipzig - Augustusplatz - Mendebrunnen 06 ies.jpg", Frank Vincentz, CC BY-SA 3.0: the east hippocamp and triton from the south, measured
 *      https://commons.wikimedia.org/wiki/File:Leipzig_-_Augustusplatz_-_Mendebrunnen_06_ies.jpg
 *   p9: "Fontaine Mende - Leipzig (DED5) - 2025-11-24 - 1.jpg", Chabe01, CC BY-SA 4.0: from the north-east
 *      https://commons.wikimedia.org/wiki/File:Fontaine_Mende_-_Leipzig_(DED5)_-_2025-11-24_-_1.jpg
 *   p10: "Fontaine Mende - Leipzig (DED5) - 2025-11-24 - 3.jpg", Chabe01, CC BY-SA 4.0: straight from the east end, no water: both basins, depth of the groups
 *      https://commons.wikimedia.org/wiki/File:Fontaine_Mende_-_Leipzig_(DED5)_-_2025-11-24_-_3.jpg
 *   p11: "Fontaine Mende - Leipzig (DED5) - 2025-11-24 - 5.jpg", Chabe01, CC BY-SA 4.0: the triton
 *      https://commons.wikimedia.org/wiki/File:Fontaine_Mende_-_Leipzig_(DED5)_-_2025-11-24_-_5.jpg
 *   p12: "Fontaine Mende - Leipzig (DED5) - 2025-11-24 - 9.jpg", Chabe01, CC BY-SA 4.0: nereid with the trident, mask, garland, great shell on the end
 *      https://commons.wikimedia.org/wiki/File:Fontaine_Mende_-_Leipzig_(DED5)_-_2025-11-24_-_9.jpg
 *   p13: "Mendebrunnen (Leipzig) (1).jpg", Aagnverglaser, CC BY-SA 4.0: from the south-east corner
 *      https://commons.wikimedia.org/wiki/File:Mendebrunnen_(Leipzig)_(1).jpg
 *   p14: "Stern auf dem Mendebrunnen frontal.jpg", Watchduck (T. Piesk), CC BY-SA 4.0: the gilded star: bright, polished metal
 *      https://commons.wikimedia.org/wiki/File:Stern_auf_dem_Mendebrunnen_frontal.jpg
 *   p15: "Stern auf dem Mendebrunnen seitlich.jpg", Watchduck (T. Piesk), CC BY-SA 4.0: the star from the side
 *      https://commons.wikimedia.org/wiki/File:Stern_auf_dem_Mendebrunnen_seitlich.jpg
 *   p16: "Das Gewandhaus und der Mendebrunnen in Leipzig bei Nacht.jpg", Ichwarsnur, CC BY-SA 4.0: night
 *      https://commons.wikimedia.org/wiki/File:Das_Gewandhaus_und_der_Mendebrunnen_in_Leipzig_bei_Nacht.jpg
 *
 * NUMBERS
 *   Measured: outer pool 19.0 x 14.8 m (OSM); its rim 0.4 m and the granite rim 1.4 m over the ground, cornice at about 8 m (DOM1); granite
 *     basin about 14.7 x 10.6 m. Its plan (round ends of 2.5 m radius, flat walls at 2.7 m, piers at 3.5 m from the axis) is solved from p10
 *     with the pool's OSM corners as the scale and agrees with DOP20 and p1; all other heights and widths from p1 at 107 px a metre, a scale set by that basin; the
 *     hippocamp group from p8 and p10.
 *   Published: "almost 18 m". The model's star ends at 17.1 m over the ground; the scale of p1 is good to about 5 %.
 *   Estimated: depth of every figure (p8, p10, p13), the piers' curve, the rounded profiles.
 *   Taken as equal: the western group is the eastern one turned half round, as p1, p2, p10 and p13 show; small differences between the
 *     sisters (what each child holds) are not followed.
 *   Invented: nothing on purpose. The backs of the nereids and children are assumed.
 *
 * MATERIALS: only the star is bare metal (p14: a gilded, shining star). The bronze is weathered: green below, nearly black above (p1, p9).
 * LEFT OUT: the ribbon bow on the frieze, jets and falling water, the inscriptions (letters 6 cm), the flower bed with its iron rail, scales and net patterns.
 *   The outer pool has no floor: the map draws its water.
 */
import { mkdirSync, writeFileSync } from 'node:fs'
import { closeUp, roomFor } from './close-backs'
import { Part, writeGlb, type MaterialSpec, type V3 } from './mesh'
import { finish } from './palette'

const ID = 'leipzig-mendebrunnen'
type P2 = [number, number]

// ---- vectors
const add = (a: V3, b: V3, k = 1): V3 => [a[0] + b[0] * k, a[1] + b[1] * k, a[2] + b[2] * k]
const minus = (a: V3, b: V3): V3 => [a[0] - b[0], a[1] - b[1], a[2] - b[2]]
const mix = (a: V3, b: V3, t: number): V3 => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t]
const dot = (a: V3, b: V3) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2]
const crs = (a: V3, b: V3): V3 => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]]
const unit = (a: V3): V3 => { const l = Math.hypot(...a) || 1; return [a[0] / l, a[1] / l, a[2] / l] }
/** Half a turn about the middle: the fountain's two halves are the same but for that. */
const turn = (p: V3): V3 => [-p[0], -p[1], p[2]]

// ================= sculpture: bodies from soft limbs, meshed and thinned to a budget
type Limb = { lo: V3; hi: V3; d: (x: number, y: number, z: number) => number }
/** A limb from `a` to `b`, thick `ra` and `rb`; `n` and `s` press it flat across n to the share s. */
const C = (a: V3, b: V3, ra: number, rb: number, n?: V3, s = 1): Limb => {
  const v = minus(b, a), vv = dot(v, v) || 1e-9, m = n ? unit(n) : null, r = Math.max(ra, rb) + 0.02
  return {
    lo: [0, 1, 2].map((i) => Math.min(a[i], b[i]) - r) as V3, hi: [0, 1, 2].map((i) => Math.max(a[i], b[i]) + r) as V3,
    d: (x, y, z) => {
      let p0 = x - a[0], p1 = y - a[1], p2 = z - a[2]
      const t = Math.max(0, Math.min(1, (p0 * v[0] + p1 * v[1] + p2 * v[2]) / vv))
      p0 -= v[0] * t; p1 -= v[1] * t; p2 -= v[2] * t
      if (m) { const k = (p0 * m[0] + p1 * m[1] + p2 * m[2]) * (1 / s - 1); p0 += m[0] * k; p1 += m[1] * k; p2 += m[2] * k }
      return (Math.sqrt(p0 * p0 + p1 * p1 + p2 * p2) - ra - (rb - ra) * t) * (m ? Math.max(s, 0.45) : 1)
    },
  }
}
/** An ellipsoid at `c`: half sizes along `f`, across it, and along the up that is left. */
const O = (c: V3, r: V3, f: V3 = [1, 0, 0], up: V3 = [0, 0, 1]): Limb => {
  const F = unit(f), S = unit(crs(up, F)), U = crs(F, S), R = Math.max(...r) + 0.02
  return {
    lo: add(c, [R, R, R], -1), hi: add(c, [R, R, R]),
    d: (x, y, z) => {
      const q: V3 = [x - c[0], y - c[1], z - c[2]], a = dot(q, F) / r[0], b = dot(q, S) / r[1], e = dot(q, U) / r[2]
      const k0 = Math.sqrt(a * a + b * b + e * e), k1 = Math.sqrt((a / r[0]) ** 2 + (b / r[1]) ** 2 + (e / r[2]) ** 2)
      return k1 < 1e-9 ? -Math.min(...r) : (k0 * (k0 - 1)) / k1
    },
  }
}
/** A chain of limbs through points with their radii. */
const chain = (q: [number, number, number, number][], n?: V3, s = 1): Limb[] => q.slice(1).map((b, i) => C([q[i][0], q[i][1], q[i][2]], [b[0], b[1], b[2]], q[i][3], b[3], n, s))

/** The limbs' common skin as triangles on `part` (and turned half round), about `goal` of them, with the skin's own soft normals. */
function sculpt(part: Part, limbs: Limb[], cell: number, goal: number, soft = 0.045) {
  const coarse = goal < 260
  const lo = [0, 1, 2].map((i) => Math.min(...limbs.map((l) => l.lo[i])) - cell * 2), hi = [0, 1, 2].map((i) => Math.max(...limbs.map((l) => l.hi[i])) + cell * 2)
  const n = [0, 1, 2].map((i) => Math.ceil((hi[i] - lo[i]) / cell) + 1), id = (i: number, j: number, k: number) => (k * n[1] + j) * n[0] + i
  const field = (x: number, y: number, z: number) => {
    let d = 1
    for (const l of limbs) {
      if (x < l.lo[0] - soft || y < l.lo[1] - soft || z < l.lo[2] - soft || x > l.hi[0] + soft || y > l.hi[1] + soft || z > l.hi[2] + soft) continue
      const e = l.d(x, y, z), h = Math.max(soft - Math.abs(d - e), 0) / soft
      d = Math.min(d, e) - h * h * soft * 0.25
    }
    return d
  }
  const F = new Float32Array(n[0] * n[1] * n[2]).fill(1)
  // only near a limb is the field worked out
  for (const l of limbs) {
    const a = [0, 1, 2].map((i) => Math.max(0, Math.floor((l.lo[i] - lo[i]) / cell) - 1)), b = [0, 1, 2].map((i) => Math.min(n[i] - 1, Math.ceil((l.hi[i] - lo[i]) / cell) + 1))
    for (let k = a[2]; k <= b[2]; k++) for (let j = a[1]; j <= b[1]; j++) for (let i = a[0]; i <= b[0]; i++) { const q = id(i, j, k); if (F[q] === 1) F[q] = field(lo[0] + i * cell, lo[1] + j * cell, lo[2] + k * cell) }
  }
  const grad = (p: V3, e = cell * 0.6): V3 => unit([field(p[0] + e, p[1], p[2]) - field(p[0] - e, p[1], p[2]), field(p[0], p[1] + e, p[2]) - field(p[0], p[1] - e, p[2]), field(p[0], p[1], p[2] + e) - field(p[0], p[1], p[2] - e)])
  // surface nets: one point in every cell the skin passes through, a quad over every grid edge it crosses
  const V: V3[] = [], at = new Map<number, number>()
  const spot = (i: number, j: number, k: number) => {
    const q = id(i, j, k), had = at.get(q); if (had !== undefined) return had
    const s: V3 = [0, 0, 0]; let m = 0
    for (let ax = 0; ax < 3; ax++) for (let u = 0; u < 2; u++) for (let v = 0; v < 2; v++) {
      const a = [0, 0, 0]; a[(ax + 1) % 3] = u; a[(ax + 2) % 3] = v
      const f0 = F[id(i + a[0], j + a[1], k + a[2])], b = [...a]; b[ax] = 1
      const f1 = F[id(i + b[0], j + b[1], k + b[2])]
      if (f0 < 0 === f1 < 0) continue
      a[ax] = f0 / (f0 - f1); for (let c = 0; c < 3; c++) s[c] += a[c]; m++
    }
    let p: V3 = [lo[0] + (i + s[0] / m) * cell, lo[1] + (j + s[1] / m) * cell, lo[2] + (k + s[2] / m) * cell]
    const g = grad(p), d = field(...p); p = add(p, g, -Math.max(-cell / 2, Math.min(cell / 2, d)))
    at.set(q, V.length); V.push(p); return V.length - 1
  }
  let T: [number, number, number][] = []
  for (let k = 1; k < n[2] - 1; k++) for (let j = 1; j < n[1] - 1; j++) for (let i = 1; i < n[0] - 1; i++) for (let ax = 0; ax < 3; ax++) {
    const c = [i, j, k], e = [i, j, k]; e[ax]++
    const a = F[id(i, j, k)] < 0, b = F[id(e[0], e[1], e[2])] < 0
    if (a === b) continue
    const u = (ax + 1) % 3, v = (ax + 2) % 3, q = [[0, 0], [-1, 0], [-1, -1], [0, -1]].map(([du, dv]) => { const w = [...c]; w[u] += du; w[v] += dv; return spot(w[0], w[1], w[2]) })
    if (!a) q.reverse()
    T.push([q[0], q[1], q[2]], [q[0], q[2], q[3]])
  }
  T = thin(V, T, goal)
  // few triangles: the corners' own mean normals, so that every corner is stored once
  const own = new Map<number, V3>()
  if (coarse) for (const t of T) { const g = crs(minus(V[t[1]], V[t[0]]), minus(V[t[2]], V[t[0]])); for (const v of t) own.set(v, add(own.get(v) ?? [0, 0, 0], g)) }
  const N = new Map<number, V3>(), nn = (i: number) => { let g = N.get(i); if (!g) { g = coarse ? unit(own.get(i)!) : grad(V[i]); N.set(i, g) } return g }
  for (const [a, b, c] of T) {
    const g = crs(minus(V[b], V[a]), minus(V[c], V[a])), l = unit(g)
    if (Math.hypot(...g) < 1e-9) continue
    const m = [a, b, c].map((i) => { const q = nn(i); return dot(q, l) < (coarse ? 0.02 : 0.15) ? l : q })
    part.tri(V[a], V[b], V[c], undefined, undefined, undefined, m)
    part.tri(turn(V[a]), turn(V[b]), turn(V[c]), undefined, undefined, undefined, m.map(turn))
  }
}
/** Collapses edges, the least missed first (quadric error), until `goal` triangles are left. Moves V's points. */
function thin(V: V3[], T: [number, number, number][], goal: number): [number, number, number][] {
  const Q = V.map(() => new Float64Array(10)), of: Set<number>[] = V.map(() => new Set()), alive = T.map(() => true), stamp = V.map(() => 0), dead = V.map(() => false)
  const nrm = (a: V3, b: V3, c: V3) => crs(minus(b, a), minus(c, a))
  T.forEach((t, i) => {
    const g = nrm(V[t[0]], V[t[1]], V[t[2]]), l = Math.hypot(...g); for (const v of t) of[v].add(i)
    if (l < 1e-12) return
    const [a, b, c] = [g[0] / l, g[1] / l, g[2] / l], d = -(a * V[t[0]][0] + b * V[t[0]][1] + c * V[t[0]][2]), w = l / 2
    for (const v of t) [a * a, a * b, a * c, a * d, b * b, b * c, b * d, c * c, c * d, d * d].forEach((x, k) => { Q[v][k] += x * w })
  })
  const cost = (q: Float64Array, p: V3) => q[0] * p[0] * p[0] + 2 * q[1] * p[0] * p[1] + 2 * q[2] * p[0] * p[2] + 2 * q[3] * p[0] + q[4] * p[1] * p[1] + 2 * q[5] * p[1] * p[2] + 2 * q[6] * p[1] + q[7] * p[2] * p[2] + 2 * q[8] * p[2] + q[9]
  type E = { c: number; a: number; b: number; p: V3; sa: number; sb: number }
  const H: E[] = []
  const push = (e: E) => { let i = H.length; H.push(e); while (i) { const p = (i - 1) >> 1; if (H[p].c <= H[i].c) break; [H[p], H[i]] = [H[i], H[p]]; i = p } }
  const pop = (): E => { const r = H[0], l = H.pop()!; if (H.length) { H[0] = l; let i = 0; for (;;) { let m = i; for (const c of [2 * i + 1, 2 * i + 2]) if (c < H.length && H[c].c < H[m].c) m = c; if (m === i) break; [H[m], H[i]] = [H[i], H[m]]; i = m } } return r }
  const edge = (a: number, b: number) => {
    const q = Q[a].map((x, i) => x + Q[b][i]) as Float64Array
    // the best place: solve the 3x3, or else the best of the ends and the middle
    const [A, B, Cc, D, E1, F1, G1, H1, I1] = q, det = A * (E1 * H1 - F1 * F1) - B * (B * H1 - F1 * Cc) + Cc * (B * F1 - E1 * Cc), L = Math.hypot(...minus(V[a], V[b]))
    const all: V3[] = [V[a], V[b], mix(V[a], V[b], 0.5)]
    if (Math.abs(det) > 1e-14) {
      const x = -(D * (E1 * H1 - F1 * F1) - B * (G1 * H1 - F1 * I1) + Cc * (G1 * F1 - E1 * I1)) / det, y = -(A * (G1 * H1 - I1 * F1) - D * (B * H1 - F1 * Cc) + Cc * (B * I1 - G1 * Cc)) / det, z = -(A * (E1 * I1 - F1 * G1) - B * (B * I1 - G1 * Cc) + D * (B * F1 - E1 * Cc)) / det
      const p: V3 = [x, y, z]; if (Math.hypot(...minus(p, all[2])) < L) all.push(p)
    }
    let best = all[0], c = Infinity; for (const p of all) { const e = cost(q, p); if (e < c) { c = e; best = p } }
    push({ c: Math.max(c, 0) + L * L * 1e-7, a, b, p: best, sa: stamp[a], sb: stamp[b] })
  }
  const seen = new Set<string>()
  for (const t of T) for (let k = 0; k < 3; k++) { const a = Math.min(t[k], t[(k + 1) % 3]), b = Math.max(t[k], t[(k + 1) % 3]), s = `${a},${b}`; if (!seen.has(s)) { seen.add(s); edge(a, b) } }
  let left = T.length
  while (left > goal && H.length) {
    const e = pop(); if (dead[e.a] || dead[e.b] || stamp[e.a] !== e.sa || stamp[e.b] !== e.sb) continue
    // the two ends may share only the two corners opposite the edge, and no face may turn over
    const ring = (v: number) => { const s = new Set<number>(); for (const i of of[v]) for (const w of T[i]) if (w !== v) s.add(w); return s }
    const ra = ring(e.a), rb = ring(e.b); let common = 0; for (const v of ra) if (rb.has(v)) common++
    if (common !== 2) continue
    let ok = true
    for (const v of [e.a, e.b]) for (const i of of[v]) {
      const t = T[i]; if (t.includes(e.a) && t.includes(e.b)) continue
      const g0 = nrm(V[t[0]], V[t[1]], V[t[2]]), [x, y, z] = t.map((w) => (w === v ? e.p : V[w])), g1 = nrm(x, y, z)
      if (dot(unit(g0), unit(g1)) < 0.25 || Math.hypot(...g1) < 1e-7) { ok = false; break }
    }
    if (!ok) continue
    V[e.a] = e.p; Q[e.b].forEach((x, i) => { Q[e.a][i] += x }); dead[e.b] = true; stamp[e.a]++
    for (const i of of[e.b]) {
      const t = T[i]
      if (t.includes(e.a)) { alive[i] = false; left--; for (const w of t) if (w !== e.b) of[w].delete(i) } else { T[i] = t.map((w) => (w === e.b ? e.a : w)) as [number, number, number]; of[e.a].add(i) }
    }
    for (const w of ring(e.a)) edge(e.a, w)
  }
  return T.filter((_, i) => alive[i])
}

/** A body: shoulders, breast, belly, hips, neck and a head with hair and a face; arms from shoulder over elbow to hand. `H` is the standing height. */
type Pose = { H: number; hips: V3; breast: V3; head: V3; face: V3; arms: [V3, V3, V3][]; woman?: boolean; child?: boolean; strong?: number }
function body(o: Pose): Limb[] {
  const h = o.H, up = unit(minus(o.breast, o.hips)), front = unit(add(o.face, up, -dot(o.face, up))), side = crs(up, front), neck = add(o.breast, up, h * 0.085)
  const big = o.child ? 1.5 : 1, look = unit(o.face), hd = unit(minus(o.head, neck)), belly = add(mix(o.hips, o.breast, 0.45), front, h * 0.008)
  const L: Limb[] = [
    O(o.breast, [h * 0.075, h * (o.woman ? 0.088 : 0.108), h * 0.115], front, up), C(add(o.breast, up, h * 0.02), belly, h * 0.074, h * 0.066, front, 0.85), C(belly, o.hips, h * 0.066, h * (o.woman ? 0.092 : 0.082), front, 0.88),
    C(neck, add(o.head, hd, -h * 0.03), h * 0.036, h * 0.033),
    O(o.head, [h * 0.05 * big, h * 0.043 * big, h * 0.06 * big], look, hd), // skull
    O(add(add(o.head, look, h * 0.016 * big), hd, -h * 0.026 * big), [h * 0.034 * big, h * 0.031 * big, h * 0.034 * big], look, hd), // jaw
    C(add(add(o.head, look, h * 0.046 * big), hd, h * 0.008 * big), add(add(o.head, look, h * 0.056 * big), hd, -h * 0.012 * big), h * 0.008 * big, h * 0.011 * big), // nose
    O(add(add(o.head, look, -h * 0.016 * big), hd, h * 0.018 * big), [h * 0.053 * big, h * 0.053 * big, h * 0.053 * big], look, hd), // hair
  ]
  for (const [s, e, w] of o.arms) {
    const u = unit(minus(w, e)), h = o.H * (o.strong ?? 1)
    L.push(O(s, [h * 0.042, h * 0.042, h * 0.044]), C(s, add(o.breast, up, h * 0.05), h * 0.036, h * 0.05), C(s, mix(s, e, 0.45), h * 0.034, h * 0.037), C(mix(s, e, 0.45), e, h * 0.037, h * 0.026), C(e, mix(e, w, 0.3), h * 0.026, h * 0.03), C(mix(e, w, 0.3), w, h * 0.03, h * 0.018), O(add(w, u, h * 0.026), [h * 0.038, h * 0.024, h * 0.017], u))
  }
  if (o.woman) for (const s of [1, -1]) L.push(O(add(add(add(o.breast, side, s * h * 0.042), front, h * 0.056), up, -h * 0.004), [h * 0.034, h * 0.033, h * 0.033], front, up))
  else if (!o.child) for (const s of [1, -1]) L.push(O(add(add(add(o.breast, side, s * h * 0.045), front, h * 0.045), up, h * 0.022), [h * 0.032, h * 0.05, h * 0.034], front, up))
  return L
}

/** A wing or fin of pleated feathers between a leading and a trailing edge, both given from the tip to the root; two skins that meet at the rims. */
function plume(part: Part, lead: V3[], trail: V3[], feathers: number, thick: number, both = true) {
  const n = feathers * 2, at = (l: V3[], t: number) => { const x = Math.min(l.length - 1.0001, t * (l.length - 1)), i = Math.floor(x); return mix(l[i], l[i + 1], x - i) }
  const nor = unit(crs(minus(at(lead, 1), at(lead, 0)), minus(at(trail, 0.6), at(lead, 0.6))))
  const col = (i: number, s: number): V3[] => {
    const t = i / n, a = at(lead, t), b = at(trail, t), r = i % 2, end = i === 0 || i === n
    const tip = mix(a, b, r ? 1.04 : 0.92), m = mix(a, tip, 0.45), k = end ? 0 : 1
    return [a, add(m, nor, k * (s * thick + (r ? thick * 0.5 : -thick * 0.5))), add(tip, nor, r ? thick * 0.4 : -thick * 0.4)]
  }
  const put = (a: V3, b: V3, c: V3) => { if (Math.hypot(...crs(minus(b, a), minus(c, a))) < 1e-7) return; part.tri(a, b, c); if (both) part.tri(turn(a), turn(b), turn(c)) }
  for (const s of [1, -1]) for (let i = 0; i < n; i++) {
    const a = col(i, s), b = col(i + 1, s)
    for (let k = 0; k < 2; k++) for (const [x, y, z] of [[a[k], a[k + 1], b[k + 1]], [a[k], b[k + 1], b[k]]]) s > 0 === dot(crs(minus(y, x), minus(z, x)), nor) > 0 ? put(x, y, z) : put(x, z, y)
  }
}

// ================= stone
/** Rings of the same plan at successive heights, closed on top. */
function stack(part: Part, plan: (r: number) => P2[], prof: [number, number][], top = true) {
  const rings = prof.map(([r, z]) => plan(r).map(([x, y]): V3 => [x, y, z]))
  part.loft(rings)
  // closed from the middle: the plinths' plan is not convex
  if (top) { const e = rings[rings.length - 1], m: V3 = [0, 0, e[0][2]]; e.forEach((q, i) => part.tri(m, q, e[(i + 1) % e.length])) }
}
const sq = (r: number): P2[] => [[-r, -r], [r, -r], [r, r], [-r, r]]
/** The plinths' plan: a square whose corners step forward as blocks set across the diagonal. */
const blocky = (r: number): P2[] => {
  const o: P2[] = []
  for (let k = 0; k < 4; k++) for (const [x, y] of [[0.62, -0.83], [0.76, -1], [1, -0.76], [0.83, -0.62]]) { const a = (k * Math.PI) / 2, c = Math.round(Math.cos(a)), s = Math.round(Math.sin(a)); o.push([(x * c - y * s) * r, (x * s + y * c) * r]) }
  return o
}
/** The ring moved out by d, corners mitred (counter-clockwise ring). */
function grow(r: P2[], d: number): P2[] {
  const n = r.length
  return r.map((q, i) => {
    const a = r[(i + n - 1) % n], c = r[(i + 1) % n], u = [q[0] - a[0], q[1] - a[1]], v = [c[0] - q[0], c[1] - q[1]], lu = Math.hypot(...u), lv = Math.hypot(...v)
    const n1 = [u[1] / lu, -u[0] / lu], n2 = [v[1] / lv, -v[0] / lv], k = 1 + n1[0] * n2[0] + n1[1] * n2[1]
    return [q[0] + ((n1[0] + n2[0]) / k) * d, q[1] + ((n1[1] + n2[1]) / k) * d]
  })
}
/** Curved stone: corners take the mean normal of the faces that meet there within about 32 degrees; the rest stays sharp. Moves `from` into `to`. */
function rounded(from: Part, to: Part) {
  const n = from.pos.length / 9, F: V3[] = [], at = new Map<string, number[]>(), key = (i: number) => `${from.pos[i].toFixed(4)},${from.pos[i + 1].toFixed(4)},${from.pos[i + 2].toFixed(4)}`
  for (let t = 0; t < n; t++) { F.push([from.nrm[t * 9], from.nrm[t * 9 + 1], from.nrm[t * 9 + 2]]); for (let k = 0; k < 3; k++) { const q = key(t * 9 + k * 3), l = at.get(q); l ? l.push(t) : at.set(q, [t]) } }
  for (let t = 0; t < n; t++) for (let k = 0; k < 3; k++) {
    const i = t * 9 + k * 3; let s: V3 = [0, 0, 0]
    const seen: V3[] = []
    for (const o of at.get(key(i))!) if (dot(F[o], F[t]) > 0.85 && !seen.some((q) => dot(q, F[o]) > 0.9995)) { seen.push(F[o]); s = add(s, F[o]) }
    s = unit(s); to.pos.push(from.pos[i], from.pos[i + 1], from.pos[i + 2]); to.nrm.push(...s.map((x) => Math.round(x * 1e3) / 1e3)); to.uv.push(0, 0)
  }
}
const both = (half: P2[]): P2[] => [...half, ...half.map(([x, y]): P2 => [-x, -y])]
const arc = (cx: number, cy: number, rx: number, ry: number, a0: number, a1: number, n: number): P2[] => Array.from({ length: n + 1 }, (_, i) => { const a = ((a0 + ((a1 - a0) * i) / n) * Math.PI) / 180; return [cx + rx * Math.cos(a), cy + ry * Math.sin(a)] })

// the granite basin's outline, from the front lobe's right end counter-clockwise half round (east half and north lobe)
const basin = (n: number): P2[] => both([[2.98, -3.5], [3.62, -3.5], [3.62, -3.15], [3.9, -3.15], [3.9, -2.72], [5.5, -2.72], [5.5, -2.35], ...arc(4.85, 0, 2.45, 2.45, -70, 70, n), [5.5, 2.35], [5.5, 2.72], [3.9, 2.72], [3.9, 3.15], [3.62, 3.15], [3.62, 3.5], [2.98, 3.5], ...arc(0, 1.9, 3.35, 3.35, 30, 150, n)])
// the outer pool: OSM way/35462509 turned into this frame and made even
const pool = (n: number): P2[] => both([[3.35, -5.5], [5.5, -5.5], [5.5, -4.55], ...arc(5.0, 0, 4.5, 4.7, -68, 68, n), [5.5, 4.55], [5.5, 5.5], [3.35, 5.5], ...arc(0, 4.3, 3.35, 3.1, 30, 150, n)])

function build(fine: boolean) {
  const R = new Part(), K = new Part(), Z = new Part(), D = new Part(), A = new Part(), W = new Part(), Rc = new Part(), Kc = new Part() // the last two: curved stone
  const nLobe = fine ? 10 : 4, nPool = fine ? 9 : 4
  // ---- the outer pool's rim: a low roll of pale stone on a step
  {
    const o = pool(nPool), prof: [number, number][] = fine ? [[0.16, 0], [0.16, 0.1], [0.02, 0.1], [0, 0.24], [0.07, 0.31], [0.03, 0.42], [-0.12, 0.44], [-0.38, 0.42], [-0.42, 0]] : [[0.08, 0], [0.06, 0.38], [-0.4, 0.43], [-0.42, 0]]
    Kc.loft(prof.map(([d, z]) => grow(o, d).map(([x, y]): V3 => [x, y, z])))
  }
  // ---- the granite basin on its plinth
  {
    const o = basin(nLobe), ring = (d: number, z: number) => grow(o, d).map(([x, y]): V3 => [x, y, z])
    const k0 = fine ? 0.1 : 0.07; Kc.loft([ring(k0, 0), ring(k0, 0.14)]); if (fine) { const a = ring(0.1, 0.14), b = ring(0.02, 0.14); a.forEach((p, i) => { const j = (i + 1) % a.length; K.quad(p, a[j], b[j], b[i]) }) }
    const prof: [number, number][] = fine ? [[0.06, 0.14], [0.06, 0.36], [0.02, 0.42], [0.08, 0.47], [0.1, 0.54], [0.06, 0.6], [0, 0.63], [0, 1.2], [0.05, 1.23], [0.1, 1.29], [0.1, 1.35], [0.04, 1.4], [-0.2, 1.4], [-0.26, 1.34], [-0.26, 1.05]] : [[0.07, 0.14], [0.03, 0.6], [0.08, 1.38], [-0.24, 1.4], [-0.26, 1.05]]
    Rc.loft(prof.map(([d, z]) => ring(d, z)))
    // the water in it, as a calm floor
    const f = grow(o, -0.24), c: V3 = [0, 0, 1.16]
    f.forEach((p, i) => { const q = f[(i + 1) % f.length]; W.tri(c, [p[0], p[1], 1.16], [q[0], q[1], 1.16]) })
  }
  // ---- the pedestal
  stack(R, sq, fine ? [[1.06, 0.9], [1.06, 1.5], [0.96, 1.56], [0.96, 2.86], [1.1, 2.94], [1.1, 3.06], [1.0, 3.12], [1.0, 3.2], [0.96, 3.27], [0.82, 5.02], [0.88, 5.08], [0.88, 5.14], [0.84, 5.18], [0.84, 5.42]] : [[0.98, 0.9], [0.96, 2.86], [1.08, 2.94], [0.96, 3.25], [0.82, 5.02], [0.84, 5.42]], false)
  stack(R, blocky, fine ? [[1.0, 5.32], [1.16, 5.4], [1.2, 5.56], [1.38, 5.62], [1.48, 5.76], [1.48, 5.84], [1.38, 5.9]] : [[1.0, 5.32], [1.2, 5.52], [1.46, 5.7], [1.4, 5.9]])
  stack(R, sq, fine ? [[0.96, 5.88], [0.94, 6.12], [0.82, 6.18], [0.82, 6.28], [0.72, 6.36], [0.66, 6.42], [0.64, 7.78], [0.7, 7.83], [0.7, 7.9], [0.84, 8.02], [0.87, 8.12], [0.87, 8.2], [0.74, 8.24]] : [[0.95, 5.88], [0.94, 6.12], [0.66, 6.42], [0.64, 7.8], [0.86, 8.05], [0.86, 8.2], [0.74, 8.24]])
  stack(R, sq, fine ? [[0.66, 8.2], [0.66, 8.44], [0.56, 8.52], [0.51, 8.64], [0.455, 9.62], [0.43, 9.64], [0.3, 15.22], [0.075, 15.9]] : [[0.66, 8.2], [0.66, 8.44], [0.51, 8.62], [0.44, 9.64], [0.3, 15.22], [0.075, 15.9]])
  // the diagonal piers that carry the nereids
  for (let k = 0; k < 4; k++) {
    const a = Math.PI / 4 + (k * Math.PI) / 2, F: V3 = [Math.cos(a), Math.sin(a), 0], S: V3 = [-F[1], F[0], 0], at = (d: number, s: number, z: number): V3 => [F[0] * d + S[0] * s, F[1] * d + S[1] * s, z]
    // [reach, half width, height]; the front is cut to three sides like the capital's
    const prof: [number, number, number][] = fine ? [[2.1, 0.44, 0.9], [2.1, 0.44, 1.72], [2.02, 0.4, 1.78], [1.86, 0.4, 1.84], [1.84, 0.4, 2.0], [1.9, 0.41, 2.2], [2.04, 0.43, 2.42], [2.16, 0.46, 2.62], [2.18, 0.47, 2.72], [2.3, 0.54, 2.78], [2.34, 0.56, 2.86], [2.34, 0.56, 2.92]] : [[2.1, 0.44, 0.9], [2.1, 0.44, 1.74], [1.86, 0.4, 1.9], [2.15, 0.46, 2.68], [2.34, 0.56, 2.92]]
    const rings = prof.map(([d, w, z]) => [at(0.9, -w, z), at(d - 0.16, -w, z), at(d, -w + 0.2, z), at(d, w - 0.2, z), at(d - 0.16, w, z), at(0.9, w, z)])
    R.loft(rings); R.cap(rings[rings.length - 1], true)
    // the nereid's green base
    const b = (z: number, q: number) => [at(1.0, -0.42 * q, z), at(2.1 * q, -0.42 * q, z), at(2.1 * q, 0.42 * q, z), at(1.0, 0.42 * q, z)]
    Z.loft([b(2.9, 1), b(3.02, 0.98)]); Z.cap(b(3.02, 0.98), true)
  }
  // ---- on each front: a granite bowl on its foot, a cartouche, the garland, a dark oval above
  const onFace = (side: number) => { const a = (side * Math.PI) / 2, F: V3 = [Math.round(Math.cos(a)), Math.round(Math.sin(a)), 0], S: V3 = [-F[1], F[0], 0]; return (s: number, d: number, z: number): V3 => [F[0] * d + S[0] * s, F[1] * d + S[1] * s, z] }
  const die = (z: number) => 0.96 - ((z - 3.27) / 1.75) * 0.14
  /** A shield: outline points (s, z) about the middle, stepped forward from the wall, with a sunk oval in it. */
  const shield = (at: (s: number, d: number, z: number) => V3, wall: (z: number) => number, cz: number, w: number, h: number, t: number, back = false) => {
    // the right half of the outline from the foot to the crest, in shares of the half width and height: a scroll at the hip and the shoulder
    const half: P2[] = fine ? [[0, -1], [0.34, -0.93], [0.62, -0.76], [0.84, -0.6], [0.86, -0.44], [0.97, -0.14], [1, 0.2], [0.96, 0.46], [0.74, 0.56], [0.52, 0.72], [0.34, 0.95], [0, 1.03]] : [[0, -1], [0.8, -0.62], [1, 0.1], [0.9, 0.5], [0.4, 0.9]]
    const all: P2[] = fine ? [...half, ...half.slice(1, -1).reverse().map(([x, z]): P2 => [-x, z])] : [...half, ...half.slice(1).reverse().map(([x, z]): P2 => [-x, z])], n = all.length
    const out = all.map(([x, z]): P2 => [x * w, cz + z * h]), hole = all.map(([x, z]): P2 => { const l = Math.hypot(x, z); return [(x / l) * w * 0.62, cz + (z / l) * h * 0.64] })
    const lay = (r: P2[], k: number, d: number) => r.map(([s, z]) => at(s * k, wall(z) + d, cz + (z - cz) * k))
    const rings = fine ? [lay(out, 1, back ? -t : -0.03), lay(out, 1, t * 0.6), lay(out, 0.95, t), lay(out, 0.84, t * 0.85), lay(hole, 1.16, t * 1.05), lay(hole, 1.04, t), lay(hole, 1, t * 0.45)] : [lay(out, 1, back ? -t : -0.03), lay(out, 0.94, t), lay(hole, 1, t * 0.4)]
    const up = dot(crs(minus(rings[0][1], rings[0][0]), minus(rings[1][0], rings[0][0])), minus(rings[0][0], at(0, wall(cz), cz))) > 0
    const go = up ? rings : rings.map((r) => [...r].reverse())
    K2.loft(go); const e = go[go.length - 1]; for (let i = 1; i < e.length - 1; i++) K2.tri(e[0], e[i], e[i + 1])
    if (back) { const b = go[0]; for (let i = 1; i < b.length - 1; i++) K2.tri(b[0], b[i + 1], b[i]) }
    // the scrolls' round ends
    if (fine) for (const [x, z, q] of [[0.87, 0.44, 0.15], [-0.87, 0.44, 0.15], [0.76, -0.6, 0.11], [-0.76, -0.6, 0.11], [0.17, 0.92, 0.14], [-0.17, 0.92, 0.14], [0, -0.93, 0.12]]) {
      const ring = (f: number, d: number) => Array.from({ length: 7 }, (_, i) => { const a = (i / 7) * 2 * Math.PI; return at(x * w + Math.cos(a) * q * w * f, wall(cz + z * h) + d, cz + z * h + Math.sin(a) * q * w * f) })
      const rr = [ring(1, t * 0.2), ring(1, t * 1.15), ring(0.7, t * 1.45)].map((v) => (up ? v : v.reverse()))
      K2.loft(rr); for (let i = 1; i < 6; i++) K2.tri(rr[2][0], rr[2][i], rr[2][i + 1])
    }
  }
  const K2 = Rc
  for (const side of [1, 3]) {
    const at = onFace(side)
    shield(at, die, 4.2, 0.58, 0.78, 0.12)
    // the bowl: a round dish half sunk in the wall
    const n = fine ? 24 : 7, dish = (r: number, z: number) => Array.from({ length: n }, (_, i): V3 => { const a = (i / n) * 2 * Math.PI, c = at(0, 1.42, 0); return [c[0] + r * Math.cos(a), c[1] + r * Math.sin(a), z] })
    const rs = (fine ? [[0.42, 0.9], [0.4, 1.3], [0.5, 1.38], [0.7, 1.52], [0.86, 1.68], [0.93, 1.76], [0.95, 1.84], [0.9, 1.89], [0.8, 1.88], [0.72, 1.8]] : [[0.42, 0.9], [0.42, 1.3], [0.88, 1.7], [0.94, 1.88], [0.8, 1.88], [0.72, 1.8]]).map(([r, z]) => dish(r, z))
    Rc.loft(rs); W.cap(rs[rs.length - 1], true)
  }
  for (const side of [0, 1, 2, 3]) {
    // the dark ovals of the upper die, sunk in a raised frame
    const at = onFace(side), n = fine ? 20 : 6, el = (w: number, h: number, d: number) => Array.from({ length: n }, (_, i) => { const a = (i / n) * 2 * Math.PI, c = Math.cos(a), s = Math.sin(a); return at(Math.sign(c) * Math.abs(c) ** 0.7 * w, d, 7.14 + Math.sign(s) * Math.abs(s) ** 0.85 * h) })
    const a = el(0.4, 0.25, 0.62), b = el(0.38, 0.23, 0.765), c = el(0.32, 0.18, 0.765), d = el(0.32, 0.18, 0.72)
    if (fine) { R.loft([a, b, c, d]); D.cap(d, true) } else { const e = el(0.35, 0.2, 0.73); D.loft([el(0.35, 0.2, 0.62), e]); D.cap(e, true) }
    if (fine) for (const [z, w, s] of [[7.56, 0.12, -0.2], [7.56, 0.12, 0.2], [6.72, 0.24, 0]] as [number, number, number][]) { const q = [at(s - w, 0.655, z - 0.02), at(s + w, 0.655, z - 0.02), at(s + w, 0.655, z + 0.02), at(s - w, 0.655, z + 0.02)], p = q.map((v, i) => add(v, at(0, 1, 0), i < 4 ? 0.035 : 0)); R.cap(p, true); for (let i = 0; i < 4; i++) { const j = (i + 1) % 4; R.quad(p[j], p[i], add(q[i], at(0, 1, 0), -0.04), add(q[j], at(0, 1, 0), -0.04)) } }
  }

  // ================= bronze, one half of it; sculpt() adds the other
  const cell = (c: number) => (fine ? c : c * 1.9)
  const P = (x: number, z: number, y: number): V3 => [x, y, z]
  // ---- the winged hippocamp of the east basin, rearing outwards
  {
    const m = -0.3
    const L: Limb[] = [
      O(P(5.2, 2.62, m), [0.5, 0.42, 0.5], [0.7, 0, 0.6]), C(P(5.2, 2.6, m), P(5.02, 2.12, m), 0.45, 0.48), C(P(5.02, 2.12, m), P(4.62, 1.72, m), 0.48, 0.44), O(P(4.62, 1.72, m), [0.5, 0.46, 0.42]), // breast, barrel, croup
      C(P(5.12, 2.8, m), P(4.92, 3.05, m), 0.36, 0.28), C(P(4.92, 3.05, m), P(4.68, 3.32, m), 0.27, 0.19, [0, 1, 0], 0.8), // neck
      C(P(4.63, 3.36, m), P(4.74, 3.5, m), 0.17, 0.15), C(P(4.74, 3.5, m), P(4.98, 3.72, m), 0.135, 0.085), O(P(4.76, 3.42, m), [0.17, 0.11, 0.13], [0.7, 0, 0.7]), C(P(4.76, 3.38, m), P(5.02, 3.6, m), 0.1, 0.055), O(P(5.0, 3.73, m), [0.09, 0.075, 0.08]), // head, jaw, muzzle
      ...[-0.09, 0.09].flatMap((s) => [C(P(4.58, 3.45, m + s), P(4.47, 3.62, m + s * 1.7), 0.05, 0.022), O(P(4.78, 3.6, m + s * 1.25), [0.04, 0.03, 0.03])]), // ears, eyes
      // the mane, in tufts down the neck
      ...[0, 1, 2, 3, 4, 5].flatMap((i) => { const t = i / 5, c = mix(P(4.5, 3.42, m), P(4.66, 2.86, m), t); return [C(c, add(c, [-0.13, i % 2 ? 0.07 : -0.07, -0.1]), 0.085, 0.035)] }),
      // tail: the haunch runs out in coils, two fins stand up
      ...chain([[4.6, m, 1.68, 0.4], [4.2, m - 0.12, 1.72, 0.31], [3.92, m - 0.18, 1.66, 0.27], [3.62, m - 0.1, 1.62, 0.22], [3.46, m + 0.1, 1.76, 0.18], [3.55, m + 0.22, 1.98, 0.15], [3.78, m + 0.16, 2.06, 0.13], [3.8, m, 2.2, 0.11], [3.58, m - 0.08, 2.24, 0.09], [3.47, m - 0.1, 2.36, 0.07]]),
      ...chain([[4.35, m - 0.3, 1.66, 0.26], [4.1, m - 0.52, 1.6, 0.22], [3.86, m - 0.6, 1.5, 0.17], [4.0, m - 0.66, 1.42, 0.12]]),
      // forelegs with webbed hooves
      ...chain([[5.42, m - 0.26, 2.55, 0.25], [5.62, m - 0.38, 2.68, 0.17], [5.92, m - 0.44, 2.84, 0.115], [6.05, m - 0.44, 2.86, 0.105], [6.34, m - 0.46, 2.82, 0.075], [6.46, m - 0.46, 2.76, 0.085]]),
      ...chain([[5.46, m + 0.22, 2.42, 0.24], [5.72, m + 0.34, 2.46, 0.16], [6.05, m + 0.42, 2.53, 0.11], [6.17, m + 0.42, 2.5, 0.1], [6.42, m + 0.42, 2.31, 0.072], [6.52, m + 0.42, 2.24, 0.08]]),
      // folds of skin where the wings and legs spring
      C(P(4.95, 2.6, m - 0.36), P(4.8, 2.3, m - 0.42), 0.13, 0.07), C(P(4.95, 2.6, m + 0.36), P(4.8, 2.3, m + 0.42), 0.13, 0.07),
      ...(fine ? [C(P(5.0, 2.95, m - 0.2), P(5.45, 2.75, m - 0.22), 0.07, 0.09), C(P(5.0, 2.95, m + 0.2), P(5.45, 2.7, m + 0.22), 0.07, 0.09), C(P(4.4, 1.95, m - 0.36), P(4.9, 1.45, m - 0.42), 0.16, 0.13), C(P(4.4, 1.95, m + 0.36), P(4.9, 1.45, m + 0.4), 0.16, 0.13)] : []),
    ]
    sculpt(Z, L, cell(0.045), fine ? 2450 : 150, 0.07)
    // webbed hooves, tail fins, wings
    const f = fine ? 3 : 1
    plume(Z, [P(6.42, 2.86, m - 0.46), P(6.66, 2.8, m - 0.6)], [P(6.4, 2.68, m - 0.46), P(6.66, 2.66, m - 0.3)], f, 0.035)
    plume(Z, [P(6.5, 2.34, m + 0.42), P(6.76, 2.2, m + 0.28)], [P(6.46, 2.16, m + 0.42), P(6.72, 2.02, m + 0.56)], f, 0.035)
    plume(Z, [P(3.16, 2.52, m - 0.16), P(3.52, 2.36, m - 0.1)], [P(3.2, 2.24, m - 0.02), P(3.5, 2.28, m - 0.1)], f, 0.035)
    plume(Z, [P(3.62, 2.5, m + 0.2), P(3.84, 2.12, m + 0.12)], [P(4.12, 2.46, m + 0.14), P(3.92, 2.14, m + 0.1)], f, 0.035)
    const lead = [[3.2, 3.36, 1], [3.66, 3.28, 0.92], [4.1, 3.08, 0.78], [4.46, 2.84, 0.6], [4.92, 2.68, 0.4]], trail = [[3.18, 3.26, 1], [3.5, 2.98, 1], [3.7, 2.7, 0.94], [3.95, 2.42, 0.84], [4.2, 2.2, 0.72], [4.5, 2.06, 0.62], [4.9, 2.1, 0.46]]
    for (const s of [-1, 1]) {
      const y = (k: number, z: number) => m + s * (0.02 + k * (s < 0 ? 0.72 : 0.6)) + s * (3 - z) * 0.05
      plume(Z, lead.map(([x, z, k]) => P(x, z, y(k, z))), trail.map(([x, z, k]) => P(x, z, y(k, z) + s * 0.06)), fine ? 11 : 3, 0.05)
      if (fine) plume(Z, lead.slice(1).map(([x, z, k]) => P(x + 0.04, z - 0.03, y(k, z) + s * 0.03)), trail.slice(2).map(([x, z, k]) => { const q = lead[Math.min(4, 1)], t = 0.45; return P(x + (q[0] + 0.7 - x) * t * 0.7, z + 0.42, y(k, z) + s * 0.1) }), 8, 0.045)
    }
  }
  // ---- the triton at its bridle, blowing a shell
  {
    const L = [
      ...body({ H: 2.4, strong: 1.22, hips: [5.72, 0.52, 2.05], breast: [5.76, 0.66, 2.68], head: [5.8, 0.84, 3.1], face: [0.45, 0.9, 0.05], arms: [[[5.72, 0.42, 2.82], [5.55, 0.12, 3.05], [5.28, -0.16, 3.3]], [[5.82, 0.94, 2.78], [5.95, 1.32, 2.78], [5.98, 1.28, 3.08]]] }),
      ...chain([[5.76, 0.42, 2.0, 0.2], [6.0, 0.2, 1.72, 0.175], [6.16, 0.02, 1.44, 0.12], [6.36, -0.1, 1.34, 0.07]]), ...chain([[5.72, 0.62, 2.0, 0.2], [5.76, 0.74, 1.66, 0.175], [5.7, 0.78, 1.36, 0.12], [5.92, 0.92, 1.3, 0.07]]),
      ...chain([[5.7, 0.5, 1.9, 0.14], [5.45, 0.5, 1.62, 0.17], [5.2, 0.42, 1.42, 0.17], [5.02, 0.6, 1.3, 0.14], [5.14, 0.86, 1.32, 0.12], [5.34, 0.94, 1.46, 0.09], [5.3, 0.86, 1.64, 0.06]]), // tail
      C([5.55, 0.42, 2.12], [5.92, 0.7, 2.1], 0.12, 0.12, [0, 0, 1], 0.5), C([5.9, 0.4, 2.1], [6.02, 0.5, 1.7], 0.12, 0.07), // loincloth
      ...[0, 1, 2, 3, 4].map((i) => { const a = (i / 5) * 6.3; return O([5.74 + 0.08 * Math.cos(a), 0.78 + 0.08 * Math.sin(a), 3.17 + 0.03 * (i % 2)], [0.065, 0.065, 0.06]) }), // curls
      C([5.94, 0.98, 3.09], [6.0, 1.2, 3.12], 0.025, 0.045), C([6.0, 1.2, 3.12], [6.06, 1.5, 3.2], 0.05, 0.13), // the shell
      ...(fine ? [C([5.28, -0.16, 3.3], [5.1, -0.28, 3.46], 0.028, 0.025), C([5.28, -0.18, 3.28], [5.3, -0.1, 2.9], 0.035, 0.03)] : []), // reins
    ]
    sculpt(Z, L, cell(0.034), fine ? 1800 : 112)
  }
  // ---- the nereids: one leans out with a branch and a shell, one lifts a fish and holds a trident
  const legs = (hip: V3, knees: [V3, V3], ends: [V3[], V3[]]): Limb[] => knees.flatMap((k, i) => {
    const e = ends[i], l: Limb[] = [C(hip, k, 0.19, 0.15)]; let p = k, r = 0.15
    for (const q of e) { const s = r * 0.82; l.push(C(p, q, r, s)); p = q; r = s }
    return l
  })
  {
    const hips: V3 = [1.4, 1.4, 3.52]
    const L = [
      ...body({ H: 2.45, woman: true, hips, breast: [1.62, 1.6, 4.06], head: [1.79, 1.72, 4.52], face: [0.85, 0.5, -0.25], arms: [[[1.76, 1.5, 4.2], [2.08, 1.62, 3.98], [2.38, 1.78, 3.8]], [[1.5, 1.74, 4.2], [1.26, 1.96, 4.1], [1.0, 2.0, 4.24]]] }),
      ...legs(hips, [[1.72, 1.36, 3.24], [1.46, 1.7, 3.22]], [[[1.5, 1.14, 3.12], [1.24, 1.0, 3.14], [1.05, 1.08, 3.3], [1.12, 1.12, 3.48]], [[1.24, 1.66, 3.08], [1.02, 1.5, 3.14], [0.94, 1.42, 3.34], [1.06, 1.46, 3.5]]]),
      // the cloth: round the hips, and blown back in a loop
      C([1.56, 1.24, 3.5], [1.26, 1.6, 3.5], 0.17, 0.16, [0, 0, 1], 0.7), C([1.62, 1.6, 3.42], [1.6, 1.62, 3.16], 0.1, 0.06), ...chain([[1.42, 1.6, 4.1, 0.05], [1.16, 1.62, 4.12, 0.1], [0.98, 1.74, 3.96, 0.13], [0.94, 1.8, 3.72, 0.11], [1.16, 1.7, 3.62, 0.08]], [0.5, 0.86, 0], 0.55),
      ...[-1, 0, 1, 2].map((i): Limb => C([1.76 + 0.05 * i, 1.68 - 0.06 * i, 4.62], [1.76 + 0.12 * i, 1.68 - 0.14 * i, 4.76], 0.035, 0.018)), O([1.66, 1.62, 4.55], [0.08, 0.08, 0.075]), // leaves in the hair, a knot
      ...(fine ? [...chain([[2.4, 1.8, 3.8, 0.028], [2.62, 1.86, 3.86, 0.024], [2.78, 1.9, 4.0, 0.02]]), C([2.62, 1.86, 3.86], [2.8, 1.84, 3.78], 0.022, 0.018), C([0.98, 2.0, 4.26], [0.94, 2.02, 4.42], 0.05, 0.03)] : []),
      O([1.72, 1.62, 3.08], [0.3, 0.22, 0.08], [1, 1, 0]), O([1.2, 1.32, 3.1], [0.3, 0.34, 0.1]),
    ]
    sculpt(Z, L, cell(0.034), fine ? 1900 : 136)
  }
  {
    const hips: V3 = [-1.42, 1.4, 3.54]
    const L = [
      ...body({ H: 2.45, woman: true, hips, breast: [-1.55, 1.6, 4.12], head: [-1.63, 1.72, 4.58], face: [-0.75, 0.62, 0.12], arms: [[[-1.72, 1.56, 4.27], [-2.0, 1.72, 4.56], [-2.3, 1.86, 4.84]], [[-1.4, 1.74, 4.22], [-1.12, 1.92, 4.0], [-1.22, 2.02, 3.78]]] }),
      ...legs(hips, [[-1.74, 1.4, 3.24], [-1.46, 1.74, 3.24]], [[[-1.6, 1.16, 3.1], [-1.3, 1.02, 3.12], [-1.08, 1.06, 3.28], [-1.14, 1.12, 3.46]], [[-1.28, 1.68, 3.08], [-1.02, 1.54, 3.12], [-0.92, 1.42, 3.3], [-1.02, 1.46, 3.48]]]),
      C([-1.58, 1.24, 3.5], [-1.28, 1.62, 3.5], 0.17, 0.16, [0, 0, 1], 0.7), C([-1.64, 1.62, 3.44], [-1.62, 1.64, 3.16], 0.1, 0.06), ...chain([[-1.44, 1.52, 4.1, 0.05], [-1.2, 1.46, 4.08, 0.11], [-1.02, 1.5, 3.86, 0.13], [-0.96, 1.6, 3.62, 0.1]], [0.5, -0.86, 0], 0.55),
      ...[-1, 0, 1, 2].map((i): Limb => C([-1.6 - 0.05 * i, 1.68 - 0.06 * i, 4.68], [-1.6 - 0.12 * i, 1.68 - 0.14 * i, 4.82], 0.035, 0.018)), O([-1.52, 1.62, 4.62], [0.08, 0.08, 0.075]),
      C([-2.32, 1.86, 4.98], [-2.4, 1.92, 4.66], 0.05, 0.035), C([-2.32, 1.86, 4.98], [-2.36, 1.9, 5.1], 0.05, 0.025), // the fish
      C([-1.24, 2.04, 3.02], [-1.18, 2.02, 4.42], 0.03, 0.028), ...(fine ? [C([-1.28, 2.02, 4.44], [-1.08, 2.02, 4.44], 0.026, 0.026), ...[-0.1, 0, 0.1].map((s): Limb => C([-1.18 + s, 2.02, 4.44], [-1.17 + s * 1.2, 2.02, 4.74], 0.026, 0.018))] : [C([-1.18, 2.02, 4.42], [-1.17, 2.02, 4.72], 0.07, 0.03)]),
      O([-1.74, 1.62, 3.08], [0.3, 0.22, 0.08], [-1, 1, 0]), O([-1.22, 1.34, 3.1], [0.3, 0.34, 0.1]),
    ]
    sculpt(Z, L, cell(0.034), fine ? 1900 : 136)
  }
  // ---- the winged children on their fishes
  for (const s of [1, -1]) {
    const X = (x: number, y: number, z: number): V3 => [s * x, y, z], h = 1.5
    const L = [
      ...body({ H: h, child: true, hips: X(0.98, 0.98, 6.72), breast: X(1.0, 1.04, 7.12), head: X(1.08, 1.12, 7.42), face: s > 0 ? [0.8, 0.5, -0.1] : [-0.7, 0.75, -0.05], arms: s > 0 ? [[X(1.1, 0.96, 7.2), X(1.28, 1.0, 7.26), X(1.38, 1.12, 7.44)], [X(0.92, 1.16, 7.2), X(1.08, 1.34, 7.22), X(1.3, 1.24, 7.2)]] : [[X(1.1, 0.96, 7.2), X(1.3, 1.02, 7.08), X(1.42, 1.18, 7.12)], [X(0.92, 1.16, 7.2), X(1.02, 1.36, 7.06), X(1.3, 1.34, 7.04)]] }),
      ...chain([[s * 0.98, 0.94, 6.68, 0.1], [s * 1.04, 1.02, 6.42, 0.085], [s * 0.96, 0.96, 6.2, 0.055], [s * 1.06, 1.02, 6.1, 0.045]]), ...chain([[s * 0.96, 1.04, 6.68, 0.1], [s * 0.96, 1.2, 6.44, 0.085], [s * 0.88, 1.18, 6.18, 0.055], [s * 0.98, 1.28, 6.12, 0.045]]),
      s > 0 ? C(X(1.4, 1.14, 7.52), X(1.34, 1.3, 7.14), 0.055, 0.085) : C(X(1.42, 1.24, 7.24), X(1.4, 1.3, 6.86), 0.05, 0.075), // the shell or the wreath it pours from
      C(X(0.92, 0.9, 6.78), X(1.1, 1.14, 6.76), 0.07, 0.06, [0, 0, 1], 0.6), // cloth
      ...chain([[s * 1.24, 1.24, 6.04, 0.12], [s * 1.08, 1.08, 6.02, 0.15], [s * 0.92, 0.98, 6.04, 0.12], [s * 0.86, 0.84, 6.18, 0.08], [s * 0.92, 0.8, 6.36, 0.05]]), // the fish
    ]
    sculpt(D, L, cell(0.024), fine ? 860 : 66, 0.03)
    for (const w of [1, -1]) { // small wings behind the shoulders
      const a = X(0.92 + 0.05 * w, 0.92 - 0.05 * w, 7.2), o: V3 = w > 0 ? [s * 0.3, -0.42, 0] : [-s * 0.42, 0.3, 0]
      plume(D, [add(a, [o[0], o[1], 0.36]), add(a, [o[0] * 0.5, o[1] * 0.5, 0.2]), a], [add(a, [o[0] * 0.98, o[1] * 0.98, 0.2]), add(a, [o[0] * 0.7, o[1] * 0.7, -0.08]), add(a, [0, 0, -0.16])], fine ? 5 : 1, 0.03)
    }
    // ---- the scrolls and shells under the cornice corners
    const G = [
      ...chain([[s * 0.98, 0.98, 5.4, 0.13], [s * 1.12, 1.12, 5.28, 0.13], [s * 1.08, 1.08, 5.08, 0.19], [s * 0.96, 0.96, 4.86, 0.2], [s * 0.94, 0.94, 4.6, 0.13], [s * 0.94, 0.94, 4.36, 0.04]]),
      C(X(1.0, 0.8, 5.12), X(0.98, 0.62, 5.2), 0.08, 0.03), C(X(0.8, 1.0, 5.12), X(0.62, 0.98, 5.2), 0.08, 0.03),
      O(X(1.2, 1.2, 4.72), [0.36, 0.34, 0.11], X(1, 1, -0.12)), O(X(1.4, 1.4, 4.77), [0.16, 0.36, 0.06], X(1, 1, 0.5)),
      ...(fine ? [-2, -1, 0, 1, 2].map((i): Limb => C(X(1.0, 1.0, 4.68), X(1.42 - 0.12 * i, 1.42 + 0.12 * i, 4.66), 0.06, 0.05)) : []),
    ]
    sculpt(D, G, cell(0.034), fine ? 400 : 34)
    // the solid corner of the basin they stand on
    for (const t of [false, true]) { const c = ([[2.6, 2.5], [3.88, 2.5], [3.88, 3.13], [3.6, 3.13], [3.6, 3.48], [2.6, 3.48]] as P2[]).map(([a, b]): V3 => [s * a, b, 0]); if (s < 0) c.reverse(); const g = (z: number) => c.map((p) => { const q: V3 = [p[0], p[1], z]; return t ? turn(q) : q }); R.loft([g(1.1), g(1.43)]); R.cap(g(1.43), true) }
    // ---- dolphins either side of each corner cartouche
    for (const w of fine ? [1, -1] : [1]) {
      const c: V3 = [s * (3.28 - 0.47 * w), w > 0 ? 3.2 : 2.86, 0]
      const q = (a: number, b: number, z: number, r: number): [number, number, number, number] => [c[0] - s * w * a, c[1] + b, z, r]
      sculpt(Z, [...chain([q(-0.06, 0.24, 1.5, 0.12), q(0, 0.06, 1.6, 0.2), q(0.02, -0.12, 1.72, 0.19), q(0, -0.24, 1.94, 0.13), q(0.08, -0.26, 2.14, 0.085), q(0.2, -0.24, 2.28, 0.05)]), C([c[0], c[1] + 0.2, 1.42], [c[0], c[1] + 0.32, 1.44], 0.09, 0.05), ...(fine ? [C([c[0] - 0.12, c[1] + 0.26, 1.53], [c[0] + 0.12, c[1] + 0.26, 1.53], 0.045, 0.045), O([c[0] - 0.15, c[1] + 0.12, 1.7], [0.05, 0.05, 0.05]), O([c[0] + 0.15, c[1] + 0.12, 1.7], [0.05, 0.05, 0.05])] : []), C([c[0] - s * w * 0.02, c[1] - 0.1, 1.86], [c[0], c[1] - 0.02, 2.02], 0.07, 0.03)], cell(0.034), fine ? 290 : 36)
      plume(Z, [[c[0] - s * w * 0.42, c[1] - 0.22, 2.5], [c[0] - s * w * 0.2, c[1] - 0.24, 2.28]], [[c[0] - s * w * 0.44, c[1] - 0.18, 2.2], [c[0] - s * w * 0.22, c[1] - 0.24, 2.22]], fine ? 2 : 1, 0.03)
    }
    // the corner cartouche itself, turned a little to the outside
    const F = unit([s * 0.4, 1, 0]), S: V3 = [-F[1], F[0], 0], mid: V3 = [s * 3.28, 3.22, 0]
    for (const t of [false, true]) shield((a, d, z) => { const p: V3 = [mid[0] + F[0] * d + S[0] * a, mid[1] + F[1] * d + S[1] * a, z]; return t ? turn(p) : p }, (z) => 0.02 + ((z - 1.4) / 1.1) * -0.06 + (z > 2.3 ? (z - 2.3) * 0.5 : 0), 1.96, 0.36, 0.55, 0.13, true)
  }
  // ---- masks: a winged dragon's head over each bowl, a sea god's on the ends over a great shell
  {
    const zD = 3.02, d = 1.02
    const L = [O([0, d + 0.1, zD + 0.02], [0.2, 0.17, 0.2], [0, 1, 0]), C([0, d + 0.2, zD], [0, d + 0.36, zD - 0.06], 0.12, 0.09), C([0, d + 0.06, zD + 0.1], [0, d + 0.04, zD + 0.42], 0.13, 0.03), C([-0.08, d + 0.06, zD + 0.1], [-0.2, d + 0.04, zD + 0.34], 0.08, 0.025), C([0.08, d + 0.06, zD + 0.1], [0.2, d + 0.04, zD + 0.34], 0.08, 0.025), C([0, d + 0.12, zD - 0.1], [0, d + 0.08, zD - 0.36], 0.12, 0.05)]
    sculpt(D, L, cell(0.03), fine ? 340 : 40)
    for (const s of [1, -1]) plume(D, [[s * 0.76, d + 0.1, zD + 0.24], [s * 0.42, d + 0.14, zD + 0.3], [s * 0.1, d + 0.1, zD + 0.12]], [[s * 0.74, d + 0.08, zD + 0.18], [s * 0.42, d + 0.1, zD - 0.02], [s * 0.1, d + 0.08, zD - 0.12]], fine ? 5 : 1, 0.035)
    const x = 0.9, zG = 4.42
    const M = [O([x, 0, zG], [0.13, 0.19, 0.26]), C([x + 0.1, 0, zG + 0.06], [x + 0.17, 0, zG - 0.04], 0.03, 0.04), C([x + 0.04, 0, zG - 0.2], [x - 0.02, 0, zG - 0.52], 0.13, 0.05), ...[1, -1].flatMap((s) => [C([x, s * 0.14, zG + 0.12], [x - 0.02, s * 0.28, zG - 0.12], 0.09, 0.07), C([x, s * 0.08, zG + 0.22], [x + 0.02, s * 0.2, zG + 0.42], 0.06, 0.025), C([x + 0.02, s * 0.1, zG - 0.22], [x - 0.02, s * 0.2, zG - 0.44], 0.07, 0.035)]), C([x, 0, zG + 0.2], [x, 0, zG + 0.42], 0.1, 0.05)]
    sculpt(D, M, cell(0.03), fine ? 320 : 44)
    const B = [O([1.5, 0, 2.86], [0.62, 0.74, 0.12], [1, 0, 0.16]), O([1.25, 0, 2.7], [0.42, 0.5, 0.2]), C([2.02, -0.42, 2.98], [2.02, 0.42, 2.98], 0.07, 0.07), C([1.86, 0.5, 2.96], [1.2, 0.7, 2.96], 0.08, 0.07), C([1.86, -0.5, 2.96], [1.2, -0.7, 2.96], 0.08, 0.07), C([1.02, -0.4, 3.0], [1.02, 0.4, 3.0], 0.12, 0.12)]
    sculpt(Z, B, cell(0.045), fine ? 340 : 40)
    // the garland of flowers from scroll to scroll in a shallow curve; the cartouche's crest stands in front of its middle
    for (const side of [0, 1]) {
      const at = onFace(side), y = (z: number) => die(z) + 0.03, hang = (x: number) => 4.93 + 0.17 * (x / 0.78) ** 2, g = (x: number, d = 0, e = 0) => at(x, y(hang(x)) + d, hang(x) + e)
      const N = 8, thick = (x: number) => 0.055 + 0.045 * Math.max(0, 1 - ((Math.abs(x) - 0.42) / 0.3) ** 2), G: Limb[] = []
      for (let i = 0; i < N; i++) { const a = -0.8 + (1.6 * i) / N, b = a + 1.6 / N; G.push(C(g(a), g(b), thick(a), thick(b))) }
      for (const [x, e] of [[-0.6, 0.05], [-0.48, -0.06], [-0.4, 0.05], [-0.28, -0.04], [0.28, -0.04], [0.4, 0.05], [0.48, -0.06], [0.6, 0.05]]) G.push(O(g(x, 0.07, e), [0.075, 0.075, 0.075]))
      if (fine) sculpt(D, G, 0.028, 300, 0.02)
      else for (const t of [false, true]) { const q = [-0.8, 0, 0.8].map((x) => [g(x, 0.05, 0.08), g(x, 0.05, -0.1)].map((v) => (t ? turn(v) : v))); for (let i = 0; i < 2; i++) for (const [a, b, c] of [[q[i][0], q[i][1], q[i + 1][1]], [q[i][0], q[i + 1][1], q[i + 1][0]]]) { const m = crs(minus(b, a), minus(c, a)), o = minus(at(0, 1, 0), at(0, 0, 0)); (t ? -1 : 1) * dot(m, o) > 0 ? D.tri(a, b, c) : D.tri(a, c, b) } }
    }
  }
  // ---- the finial: bronze leaves, a ball, a rod; the gilded star of 26 rays
  {
    const n = fine ? 12 : 6, ring = (r: number, z: number) => Array.from({ length: n }, (_, i): V3 => [r * Math.cos((i / n) * 2 * Math.PI), r * Math.sin((i / n) * 2 * Math.PI), z])
    for (let k = 0; k < 4; k++) { // a leaf down every edge of the point
      const a = Math.PI / 4 + (k * Math.PI) / 2, F: V3 = [Math.cos(a), Math.sin(a), 0], S: V3 = [-F[1], F[0], 0], p = (d: number, s: number, z: number): V3 => [F[0] * d + S[0] * s, F[1] * d + S[1] * s, z]
      const r = [[0.27, 0.05, 15.6], [0.22, 0.09, 15.74], [0.15, 0.08, 15.92], [0.07, 0.04, 16.12]].map(([d, w, z]) => [p(d - 0.05, -w, z), p(d + 0.02, 0, z), p(d - 0.05, w, z), p(Math.max(0, d - 0.12), 0, z)])
      D.loft(r); D.cap(r[0], false)
    }
    D.loft((fine ? [[0.1, 15.9], [0.06, 16.1], [0.05, 16.16], [0.1, 16.18], [0.115, 16.24], [0.13, 16.3], [0.1, 16.37], [0.05, 16.4], [0.04, 16.46], [0.03, 16.5], [0.028, 16.68], [0.045, 16.7], [0.045, 16.74], [0.02, 16.76]] : [[0.1, 15.9], [0.05, 16.16], [0.12, 16.26], [0.04, 16.42], [0.028, 16.76]]).map(([r, z]) => ring(r, z)))
    const c: V3 = [0, 0, 16.92], dirs: V3[] = []
    for (let x = -1; x <= 1; x++) for (let y = -1; y <= 1; y++) for (let z = -1; z <= 1; z++) if (x || y || z) if (fine || Math.abs(x) + Math.abs(y) + Math.abs(z) !== 3) dirs.push([x, y, z])
    for (const d of dirs) {
      const long = Math.abs(d[0]) + Math.abs(d[1]) + Math.abs(d[2]), v = unit(d), down = v[2] < -0.9, R0 = 0.066, L = down ? 0.17 : long === 3 ? 0.13 : 0.215, w = long === 3 ? 0.036 : 0.05, m = fine ? 4 : 3
      const s = unit(crs(Math.abs(v[2]) > 0.9 ? [1, 0, 0] : [0, 0, 1], v)), t = crs(v, s), b = ((fine ? [[1, 1], [-1, 1], [-1, -1], [1, -1]] : [[1.4, -0.8], [0, 1.6], [-1.4, -0.8]]) as P2[]).map(([i, j]) => add(add(add(c, v, R0), s, i * w * 0.72), t, j * w * 0.72)), tip = add(c, v, L)
      for (let i = 0; i < m; i++) A.tri(b[i], b[(i + 1) % m], tip)
    }
  }

  rounded(Rc, R); rounded(Kc, K)

  // ---- night: the fountain is lit from its basins, strongest below
  const lit = (p: V3, n: V3) => { const h = p[2] < 1.42 ? 0.7 : p[2] < 9 ? 1 : 1 - (p[2] - 9) * 0.06; return Math.max(0, h * (n[2] > 0.9 ? 0.45 : 1)) }
  const mat = (name: string, color: number, rough: number, metal = 0): MaterialSpec => ({ ...finish(name, color, rough, metal), floodlight: lit })
  return [
    { part: R, material: mat('mende-granite', 0xad8274, 0.6) }, { part: K, material: finish('mende-kerbstone', 0xa39a80) as MaterialSpec },
    { part: Z, material: mat('mende-verdigris', 0x2d4c3f, 0.7) }, { part: D, material: mat('mende-dark-bronze', 0x27312c, 0.65) },
    { part: A, material: mat('gold-leaf', 0xe8bf5a, 0.25, 1) }, { part: W, material: finish('mende-pool', 0x62706a, 0.5) as MaterialSpec },
  ]
}

if (import.meta.main) {
  mkdirSync('models', { recursive: true })
  for (const [detail, maxTris, maxBytes] of [[false, 6200, 239e3], [true, 39800, 1.42e6]] as [boolean, number, number][]) {
    const parts = build(detail), tris = () => parts.reduce((s, p) => s + p.part.triangles, 0)
    const before = tris(), added = process.env.DRAFT ? 0 : closeUp(parts, roomFor(before, maxTris, writeGlb(ID, parts).length, maxBytes))
    const glb = writeGlb(ID, parts, { license: 'CC0-1.0' })
    writeFileSync(`models/${ID}${detail ? '.detail' : ''}.glb`, glb)
    console.log(detail ? 'detail' : 'low', tris(), 'triangles,', added, 'closing,', glb.length, 'bytes', parts.map((p) => `${p.material.name} ${p.part.triangles}`).join(', '))
  }
}
