/**
 * Monument to Prince Volodymyr (Volodymyr the Great), Volodymyrska Hill, Kyiv, 1853: a bronze figure with a tall cross on an eight-sided
 * pedestal of brick clad in cast iron, shaped like a small church, on four granite steps.
 *
 * Frame: origin at the centre of the OSM outline, 30.527047 E 50.456147 N. +y of the code is the front with the relief of the baptism, towards
 * the Dnipro. Bearing 71: the long sides of the OSM outline look to 71, 161, 251 and 341 degrees.
 *
 * LIFT 5.75: the map's ground (Mapterhorn) falls about 6 m under the steps, from rear to front; the real terrace is level. The steps start at
 * LIFT, on a plain light grey base that shows most, about 5 m, towards the river.
 *
 * Sizes. Published (https://uk.wikipedia.org/wiki/Пам'ятник_Володимиру_Великому_(Київ)): statue 4.4 m, pedestal 16 m, together 20.4 m. Measured on
 * the nearly level photo from the rear (2019) with that scale: 4 steps of 0.39 m, octagon 7.6 m over the corners at its foot, main tier to 9.3,
 * gables to 11.5, upper tier to 13.6, drum to 16.0, head 20.4, tip of the cross 21.4. The OSM octagon (way/815972472, ODbL) has a radius
 * of 3.7 m, the model 3.6 to 4.0. Estimated: depth of all reliefs, sizes of the steps (14.4 m below), the slant of the cross.
 *
 * The statue is a distance field meshed with surface nets, in place: long belted tunic with embroidered strip, left boot forward, cloak over both shoulders and
 * drawn over the left arm, bare bearded head turned up and to his right, right hand on the cross, fur-trimmed hat in the left.
 * Simplified: embroidery, face, fingers, the fifteen figures of the relief (posed after the photo), leaf and scroll work.
 *
 * Seen in photos: rear (both corners), his left side, front from both corners, above from the hill. His right side only at a slant; its
 * wide face is copied from the left one. Which corners of the steps carry a low block: seen at the rear left; the front right one from its edge; no block seen at the rear right; the front left is not seen.
 * Left out: flower bed round the steps, lamps, fence and paving of the terrace, a small lamp on the drum's rim.
 *
 * State: in May 2022 the pedestal was boxed in with scaffolding and boards; photos of November 2023 still show it. Kyiv has been
 * uncovering its monuments since 2026 (https://lb.ua/culture/2026/11/03/778206_kiievi_poetapno_znimayut_zahisni.html), but no source names this one. The model shows the lasting state, without boards.
 * Night: pedestal floodlit (2017, 2021), statue dim, two light tubes along every limb of the cross (2023).
 *
 * Photos (Wikimedia Commons; authors, licences and links in the catalog's references): "Загальний огляд пам’ятника ззаду" 2019, "Київ Памятник
 * Володимиру Великому 1, 8, 9" and "... Пам'ятник ... 1" 2016, "Київ, Володимирська гірка, ..." 2016, "... збоку" 2014, "80-391-0196 ..." 2021, "Украина, Киев - Памятник князю Владимиру 01, 02",
 * "... зимової ночі" 2021, "WLM - 2020 - ... увечері" 2017, "... у вечірню пору" 2023, "Knight Wladimir monument" 2018.
 */
import { Part, type MaterialSpec, type V3 } from './mesh'
import { finish } from './palette'
import { block, box, lathe, mould, on, plane, plate, raise, save, wall, type Plane } from './kyiv-saint-sophia-cathedral'

const LIFT = 5.75 // the terrace over y = 0, for the slope in the map's ground (see the header)
const IRON = finish('cast-iron-grey', 0x86868a, 0.7), FOOT = finish('cast-iron-dark', 0x565659, 0.75), STONE = finish('granite-light', 0xb3b2ae), BASE = finish('base-grey', 0xc9c8c4)
const BRONZE = finish('bronze-patina', 0x64766a, 0.6), DARK = finish('bronze-dark', 0x4b544e, 0.65), LIGHT = finish('lamp-cross', 0xffe9a8, 0.6)

type P2 = [number, number]
const rad = Math.PI / 180, clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v)), step = (a: number, b: number, v: number) => { const t = clamp((v - a) / (b - a)); return t * t * (3 - 2 * t) }
const unit = (a: V3): V3 => { const l = Math.hypot(...a) || 1; return [a[0] / l, a[1] / l, a[2] / l] }
/** Heights along a table [z, ...values], straight between its rows. */
const table = (T: number[][], z: number) => { let i = 0; while (i < T.length - 2 && z > T[i + 1][0]) i++; const t = clamp((z - T[i][0]) / (T[i + 1][0] - T[i][0])); return T[i].slice(1).map((v, k) => v + (T[i + 1][k + 1] - v) * t) }

// ---------------------------------------------------------------- the statue, a distance field: feet at z = 0, front to +y, his right to +x
const smin = (a: number, b: number, k: number) => { const h = Math.max(k - Math.abs(a - b), 0) / k; return Math.min(a, b) - (h * h * k) / 4 }
const smax = (a: number, b: number, k: number) => -smin(-a, -b, k)
const ell = (p: V3, c: V3, r: V3) => { const q = [(p[0] - c[0]) / r[0], (p[1] - c[1]) / r[1], (p[2] - c[2]) / r[2]], k0 = Math.hypot(q[0], q[1], q[2]), k1 = Math.hypot(q[0] / r[0], q[1] / r[1], q[2] / r[2]); return k1 < 1e-9 ? -Math.min(...r) : (k0 * (k0 - 1)) / k1 }
const cone = (p: V3, a: V3, b: V3, ra: number, rb: number) => { const d = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], w = [p[0] - a[0], p[1] - a[1], p[2] - a[2]], t = clamp((w[0] * d[0] + w[1] * d[1] + w[2] * d[2]) / (d[0] ** 2 + d[1] ** 2 + d[2] ** 2)); return Math.hypot(w[0] - d[0] * t, w[1] - d[1] * t, w[2] - d[2] * t) - ra - (rb - ra) * t }

const HAND: V3 = [0.75, 0.66, 3.48], HAT: V3 = [-0.47, 0.6, 1.98]
function head(p: V3) { // turned a little to his right and up
  const o: V3 = [0.02, 0.06, 3.98], a = 0.26, e = 0.2, x0 = p[0] - o[0], y0 = p[1] - o[1], z0 = p[2] - o[2]
  const x = x0 * Math.cos(a) - y0 * Math.sin(a), y1 = x0 * Math.sin(a) + y0 * Math.cos(a), y = y1 * Math.cos(e) + z0 * Math.sin(e), z = -y1 * Math.sin(e) + z0 * Math.cos(e), q: V3 = [x, y, z], s: V3 = [Math.abs(x), y, z]
  let d = ell(q, [0, 0.06, 0.06], [0.19, 0.235, 0.27]) // skull and face
  d = smin(d, ell(q, [0, 0.16, -0.08], [0.135, 0.14, 0.17]), 0.05)
  d = smax(d, -ell(s, [0.085, 0.3, 0.07], [0.055, 0.05, 0.04]), 0.03) // eyes under the brow
  d = smin(d, ell(s, [0.07, 0.265, 0.125], [0.075, 0.03, 0.02]), 0.025)
  d = smin(d, cone(q, [0, 0.285, 0.1], [0, 0.345, 0], 0.022, 0.036), 0.025) // nose
  const curl = 0.012 * Math.sin(38 * z + 9 * x) * Math.cos(20 * x + 11 * y)
  d = smin(d, ell(q, [0, 0.22, -0.18], [0.14, 0.13, 0.13]) + curl, 0.035); d = smin(d, ell(q, [0, 0.3, -0.05], [0.085, 0.045, 0.022]), 0.02) // beard, moustache
  let h = ell(q, [0, -0.02, 0.09], [0.235, 0.265, 0.285]); h = smin(h, ell(s, [0.17, -0.02, -0.14], [0.085, 0.15, 0.24]), 0.06); h = smin(h, ell(q, [0, -0.13, -0.13], [0.21, 0.13, 0.25]), 0.06)
  h += 0.014 * Math.sin(16 * z + 10 * Math.atan2(x, -y)) - 0.006
  h = smax(h, -ell(q, [0, 0.32, -0.03], [0.165, 0.24, 0.235]), 0.03) // the face is free of it
  return Math.min(d, h)
}
const CLOAK = [[0, 0.88, 0.74], [0.5, 0.9, 0.76], [1.5, 0.76, 0.64], [2.4, 0.64, 0.53], [3.1, 0.59, 0.46], [3.4, 0.52, 0.39], [3.56, 0.37, 0.3], [3.68, 0.18, 0.18]]
function cloak(p: V3) {
  const [x, y, z] = p, a = Math.atan2(y + 0.05, x), A = 0.018 + 0.075 * step(3.3, 0.3, z), f = 1 + A * (0.55 * Math.sin(9 * a + 0.9 + 0.25 * z) + 0.4 * Math.sin(15 * a + 2 - 0.3 * z) + 0.3 * Math.sin(4 * a + 1))
  const [rx, ry] = table(CLOAK, z), e = Math.hypot(x / (rx * f), (y + 0.05) / (ry * f)); let d = (e - 1) * Math.min(rx, ry)
  const left = step(-0.28, -0.5, x), right = step(0.42, 0.62, x), top = step(3.15, 3.5, z)
  d = smax(d, (y - (-0.16 + 0.36 * left + 0.1 * right + 0.6 * top)) * 0.85, 0.08)
  d = smax(d, 0.03 + 0.52 * step(0.4, 0.68, x) + 0.1 * left - z, 0.05)
  return z > 3.7 ? Math.max(d, z - 3.7) : d
}
function statue(p: V3) {
  const [x, y, z] = p
  // the long tunic, its hem lifted over the left knee, belted
  const t = clamp((2.36 - z) / 2.3), a = Math.atan2(y - 0.1, x), cy = 0.08 + 0.2 * t, rx = 0.37 + 0.17 * t, ry = 0.29 + 0.15 * t, hem = 0.2 + 0.62 * step(0.3, -0.25, x)
  let d = (Math.hypot(x / rx, (y - cy) / ry) - 1) * Math.min(rx, ry) + (0.008 + 0.03 * t) * (Math.sin(8 * a + 1) * 0.6 + Math.sin(13 * a) * 0.4)
  d = smin(d, cone(p, [-0.2, 0.25, 2], [-0.27, 0.5, 1.05], 0.2, 0.2), 0.14) // the knee pushes the cloth forward
  d = smax(smax(d, z - 2.42, 0.05), hem - z, 0.07)
  d = smin(d, Math.max((Math.hypot(x / (rx * 0.92), (y - cy + 0.01) / (ry * 0.91)) - 1) * Math.min(rx, ry) * 0.91, z - 2), 0.03)
  d = smin(d, (ell(p, [0, 0.07, 2.92], [0.45, 0.335, 0.68])), 0.06); d = smin(d, ell(p, [0, 0.02, 3.38], [0.5, 0.29, 0.28]), 0.1)
  const r = Math.hypot(x / 0.385, (y - 0.08) / 0.305); d = smin(d, Math.hypot((r - 1) * 0.33, z - 2.38) - 0.05, 0.015) // belt
  if (z > hem && z < 3.5 && y > 0.1) d -= 0.02 * (1 - step(0.06, 0.085, Math.abs(x - 0.04))) * (Math.abs(x - 0.04) > 0.025 ? 1 : 0.4) + 0.016 * (1 - step(0.06, 0.18, z - hem)) // embroidered strip and hem
  if (y > 0.1) d -= 0.015 * (1 - step(0.13, 0.17, Math.abs(x - 0.03) + Math.max(0, 3.1 - z) * 0.9 + Math.max(0, z - 3.3)))
  // legs and boots
  d = smin(d, cone(p, [-0.27, 0.45, 1.15], [-0.28, 0.5, 0.2], 0.175, 0.135), 0.02); d = smin(d, cone(p, [-0.28, 0.52, 0.1], [-0.33, 0.84, 0.05], 0.125, 0.075), 0.06)
  d = Math.min(d, Math.hypot(Math.hypot(x + 0.27, y - 0.47) - 0.175, z - 0.86) - 0.025)
  d = smin(d, cone(p, [0.2, 0.28, 0.5], [0.22, 0.3, 0.1], 0.16, 0.13), 0.03); d = smin(d, cone(p, [0.22, 0.34, 0.08], [0.28, 0.62, 0.05], 0.11, 0.07), 0.05)
  d = smin(d, cone(p, [0.01, 0.03, 3.4], [0.02, 0.08, 3.85], 0.15, 0.13), 0.06)
  d = Math.min(d, head(p))
  // right arm, lifted to the cross
  const elbow: V3 = [0.74, 0.3, 2.95], folds = 0.012 * Math.sin(34 * (z + 0.6 * y))
  let m = smin(cone(p, [0.44, 0, 3.4], elbow, 0.2, 0.15), cone(p, elbow, [HAND[0] + 0.06, HAND[1] - 0.06, HAND[2] - 0.2], 0.15, 0.095), 0.07) + folds
  m = smin(m, ell(p, [HAND[0] + 0.09, HAND[1] - 0.02, HAND[2]], [0.085, 0.14, 0.16]), 0.05)
  for (let i = 0; i < 4; i++) { const h = HAND[2] + 0.11 - i * 0.055; m = smin(m, Math.min(cone(p, [HAND[0] + 0.1, HAND[1] + 0.05, h], [HAND[0] + 0.04, HAND[1] + 0.13, h + 0.02], 0.042, 0.04), cone(p, [HAND[0] + 0.04, HAND[1] + 0.13, h + 0.02], [HAND[0] - 0.1, HAND[1] + 0.12, h + 0.01], 0.04, 0.034)), 0.02) }
  d = smin(d, m, 0.04)
  // left arm under the cloak, the hand on the fur-trimmed hat
  let l = smin(cone(p, [-0.44, 0, 3.4], [-0.6, 0.02, 2.62], 0.2, 0.15), cone(p, [-0.6, 0.02, 2.62], [-0.5, 0.45, 2.36], 0.14, 0.085), 0.06)
  l = smin(l, ell(p, [-0.48, 0.55, 2.34], [0.085, 0.13, 0.055]), 0.04)
  for (let i = 0; i < 4; i++) { const u = -0.56 + i * 0.05; l = smin(l, cone(p, [u, 0.6, 2.35], [u - 0.01, 0.76, 2.2 - 0.01 * i], 0.03, 0.022), 0.015) }
  d = smin(d, l, 0.04)
  const hr = Math.hypot(x - HAT[0], y - HAT[1]), fur = 0.012 * Math.sin(30 * Math.atan2(y - HAT[1], x - HAT[0])) * Math.cos(40 * z)
  d = Math.min(d, Math.hypot(hr - 0.215, z - HAT[2]) - 0.075 + fur, Math.max(ell(p, HAT, [0.235, 0.235, 0.34]), HAT[2] - 0.05 - z), ell(p, [HAT[0], HAT[1] + 0.02, HAT[2] + 0.37], [0.045, 0.045, 0.05]))
  // the cloak, and its edge drawn from the throat across the breast over the left arm
  let c = cloak(p)
  const edge: V3[] = [[0.12, 0.27, 3.52], [-0.14, 0.36, 3.34], [-0.4, 0.38, 3.03], [-0.6, 0.27, 2.68], [-0.68, 0.16, 2.3], [-0.68, 0.14, 1.2], [-0.72, 0.1, 0.25]]
  for (let i = 0; i < edge.length - 1; i++) { const q = i / 6; c = smin(c, cone(p, edge[i], edge[i + 1], 0.07 + 0.05 * q, 0.07 + 0.05 * (q + 1 / 6)), 0.05); const s = (v: V3): V3 => [v[0] - 0.07, v[1] - 0.08, v[2] + 0.1]; if (i < 4) c = smin(c, cone(p, s(edge[i]), s(edge[i + 1]), 0.07, 0.09), 0.035) }
  c = smin(c, cone(p, [0.62, -0.05, 3.2], [0.84, -0.02, 0.66], 0.1, 0.13), 0.06) // the fold that hangs from the right shoulder
  return smin(d, c, 0.025)
}
/** Meshes a field where it is zero (surface nets), with the field's own normals. */
function skin(part: Part, f: (p: V3) => number, G: number[][], h: number, at: (p: V3) => V3) {
  const n = G.map((g) => g.length), id = (i: number, j: number, k: number) => i + n[0] * (j + n[1] * k), F = new Float32Array(n[0] * n[1] * n[2])
  for (let k = 0; k < n[2]; k++) for (let j = 0; j < n[1]; j++) for (let i = 0; i < n[0]; i++) F[id(i, j, k)] = f([G[0][i], G[1][j], G[2][k]])
  const grad = (p: V3, e: number): V3 => unit([f([p[0] + e, p[1], p[2]]) - f([p[0] - e, p[1], p[2]]), f([p[0], p[1] + e, p[2]]) - f([p[0], p[1] - e, p[2]]), f([p[0], p[1], p[2] + e]) - f([p[0], p[1], p[2] - e])])
  const V = new Map<number, [V3, V3]>()
  const vert = (i: number, j: number, k: number) => {
    const key = id(i, j, k); let v = V.get(key); if (v) return v
    const s = [0, 0, 0]; let m = 0
    for (let a = 0; a < 8; a++) for (const b of [1, 2, 4]) if (!(a & b)) {
      const A = [a & 1, (a >> 1) & 1, a >> 2], B = [(a | b) & 1, ((a | b) >> 1) & 1, (a | b) >> 2], fa = F[id(i + A[0], j + A[1], k + A[2])], fb = F[id(i + B[0], j + B[1], k + B[2])]
      if (fa < 0 === fb < 0) continue
      const t = fa / (fa - fb); m++; for (let c = 0; c < 3; c++) s[c] += A[c] + (B[c] - A[c]) * t
    }
    let p = [i, j, k].map((v, c) => G[c][v] + (G[c][v + 1] - G[c][v]) * (s[c] / m)) as V3
    const g = grad(p, h * 0.3), d = clamp(f(p), -h * 0.35, h * 0.35); p = [p[0] - g[0] * d, p[1] - g[1] * d, p[2] - g[2] * d] // drawn onto the surface
    v = [at(p), grad(p, h * 0.35)]; V.set(key, v); return v
  }
  for (let k = 1; k < n[2] - 1; k++) for (let j = 1; j < n[1] - 1; j++) for (let i = 1; i < n[0] - 1; i++) for (let c = 0; c < 3; c++) {
    const a = F[id(i, j, k)] < 0, b = F[id(i + +(c === 0), j + +(c === 1), k + +(c === 2))] < 0; if (a === b) continue
    const q = ([[0, 0], [1, 0], [1, 1], [0, 1]] as const).map(([u, w]) => c === 0 ? vert(i, j - u, k - w) : c === 1 ? vert(i - w, j, k - u) : vert(i - u, j - w, k))
    const o = a ? q : [...q].reverse(), face = (x: number, y: number, z: number) => {
      const [A, B, C] = [o[x], o[y], o[z]], e = (m: V3, r: V3): V3 => [m[0] - r[0], m[1] - r[1], m[2] - r[2]], u = e(B[0], A[0]), w = e(C[0], A[0]), N = unit([u[1] * w[2] - u[2] * w[1], u[2] * w[0] - u[0] * w[2], u[0] * w[1] - u[1] * w[0]])
      part.tri(A[0], B[0], C[0], undefined, undefined, undefined, [A[1], B[1], C[1]].map((m) => (m[0] * N[0] + m[1] * N[1] + m[2] * N[2] > 0.1 ? m : N)) as V3[])
    }
    face(0, 1, 2); face(0, 2, 3)
  }
}

// ---------------------------------------------------------------- the pedestal
/** The octagon: corners 28 degrees either side of each wide face's middle. Wide faces look along the axes, face 0 to the front (+y). */
const oct = (r: number): P2[] => Array.from({ length: 8 }, (_, i) => { const a = (90 * (i >> 1) + (i & 1 ? 28 : -28) + 90) * rad; return [r * Math.cos(a), r * Math.sin(a)] })
function shift(line: P2[], o: number): P2[] {
  const n = line.length, dir = (a: P2, b: P2): P2 => { const l = Math.hypot(b[0] - a[0], b[1] - a[1]); return [(b[0] - a[0]) / l, (b[1] - a[1]) / l] }
  return line.map((p, i) => { const a = i ? dir(line[i - 1], p) : dir(p, line[1]), b = i < n - 1 ? dir(p, line[i + 1]) : a, k = o / (1 + a[0] * b[0] + a[1] * b[1]); return [p[0] + (a[1] + b[1]) * k, p[1] - (a[0] + b[0]) * k] })
}
/** A moulding along part of a wall line, closed at ends, foot and top. */
function run(p: Part, line: P2[], steps: P2[]) {
  const at = (q: P2, z: number): V3 => [q[0], q[1], z], R = steps.map(([o]) => shift(line, o)), B = shift(line, -0.03), n = line.length, e = steps.length - 1
  for (let k = 0; k < e; k++) {
    const z0 = steps[k][1], z1 = steps[k + 1][1]
    for (let i = 0; i < n - 1; i++) p.quad(at(R[k][i], z0), at(R[k][i + 1], z0), at(R[k + 1][i + 1], z1), at(R[k + 1][i], z1))
    if (z1 - z0 < 1e-4) continue
    p.quad(at(B[0], z0), at(R[k][0], z0), at(R[k + 1][0], z1), at(B[0], z1)); p.quad(at(R[k][n - 1], z0), at(B[n - 1], z0), at(B[n - 1], z1), at(R[k + 1][n - 1], z1))
  }
  for (const k of [0, e]) for (let i = 0; i < n - 1; i++) { const z = steps[k][1], q = [at(R[k][i], z), at(R[k][i + 1], z), at(B[i + 1], z), at(B[i], z)] as const; k ? p.quad(...q) : p.quad(q[3], q[2], q[1], q[0]) }
}
function band(p: Part, P: Plane, path: P2[], w: number, d: number, d0 = 0) {
  const a = shift(path, w / 2), b = shift(path, -w / 2), e = path.length - 1, side = (q: P2, r: P2) => p.quad(on(P, ...q, d0), on(P, ...r, d0), on(P, ...r, d), on(P, ...q, d))
  for (let i = 0; i < e; i++) { p.quad(on(P, ...a[i], d), on(P, ...a[i + 1], d), on(P, ...b[i + 1], d), on(P, ...b[i], d)); side(a[i], a[i + 1]); side(b[i + 1], b[i]) }
  side(b[0], a[0]); side(a[e], b[e])
}
/** A smooth triangle, counter-clockwise from outside; a corner whose normal leans too far from the face takes the face's own. */
function face(p: Part, a: [V3, V3], b: [V3, V3], c: [V3, V3]) {
  const e = (m: V3, r: V3): V3 => [m[0] - r[0], m[1] - r[1], m[2] - r[2]], u = e(b[0], a[0]), w = e(c[0], a[0]), N = unit([u[1] * w[2] - u[2] * w[1], u[2] * w[0] - u[0] * w[2], u[0] * w[1] - u[1] * w[0]])
  p.tri(a[0], b[0], c[0], undefined, undefined, undefined, [a[1], b[1], c[1]].map((m) => (m[0] * N[0] + m[1] * N[1] + m[2] * N[2] > 0.3 ? m : N)) as V3[])
}
/** Raised work on a flat ground: a height over [u, z], with soft normals; its rim must come down to nothing. */
function relief(p: Part, P: Plane, u0: number, u1: number, z0: number, z1: number, nu: number, nz: number, H: (u: number, z: number) => number, d = 0, keep?: (u: number, z: number) => boolean) {
  const h = (u: number, z: number) => Math.max(0, H(u, z)), U = (i: number) => u0 + ((u1 - u0) * i) / nu, Z = (j: number) => z0 + ((z1 - z0) * j) / nz, e = 0.012
  const at = (i: number, j: number): [V3, V3] => { const u = U(i), z = Z(j), a = (h(u - e, z) - h(u + e, z)) / (2 * e), b = (h(u, z - e) - h(u, z + e)) / (2 * e); return [on(P, u, z, d + h(u, z)), unit([P.n[0] + P.u[0] * a, P.n[1] + P.u[1] * a, b])] }
  for (let j = 0; j < nz; j++) for (let i = 0; i < nu; i++) {
    if (keep && !keep((U(i) + U(i + 1)) / 2, (Z(j) + Z(j + 1)) / 2)) continue
    const [a, b, c, q] = [at(i, j), at(i + 1, j), at(i + 1, j + 1), at(i, j + 1)]
    face(p, a, b, c); face(p, a, c, q)
  }
}
/** The part of a smooth triangle that stands at least a little proud: `s` at each corner is its height. */
function clipped(p: Part, v: [V3, V3, number][]) {
  const out: [V3, V3][] = [], L = 0.002
  v.forEach((a, i) => { const b = v[(i + 1) % 3]; if (a[2] > L) out.push([a[0], a[1]]); if (a[2] > L !== b[2] > L) { const t = (L - a[2]) / (b[2] - a[2]), m = (x: V3, y: V3): V3 => [x[0] + (y[0] - x[0]) * t, x[1] + (y[1] - x[1]) * t, x[2] + (y[2] - x[2]) * t]; out.push([m(a[0], b[0]), unit(m(a[1], b[1]))]) } })
  for (let i = 1; i < out.length - 1; i++) p.tri(out[0][0], out[i][0], out[i + 1][0], undefined, undefined, undefined, [out[0][1], out[i][1], out[i + 1][1]])
}
const dome2 = (x: number, y: number, rx: number, ry: number, h: number) => { const q = 1 - (x / rx) ** 2 - (y / ry) ** 2; return q > 0 ? h * Math.sqrt(q) : -h * Math.sqrt(Math.min(1, -q)) }
const limb = (x: number, y: number, a: P2, b: P2, r: number, h: number) => { const d = [b[0] - a[0], b[1] - a[1]], t = clamp(((x - a[0]) * d[0] + (y - a[1]) * d[1]) / (d[0] ** 2 + d[1] ** 2)), q = 1 - (Math.hypot(x - a[0] - d[0] * t, y - a[1] - d[1] * t) / r) ** 2; return q > 0 ? h * Math.sqrt(q) : -h * Math.sqrt(Math.min(1, -q)) }
/** The baptism of Rus: each figure's head [u, v], lean of the body, height and reach of it, and arms. Traced in place from the photo of 2016. */
const CROWD: { at: P2; foot: P2; w: number; d: number; arms?: P2[][] }[] = [
  { at: [0.46, 0.8], foot: [0.47, 0.5], w: 0.085, d: 0.13, arms: [[[0.41, 0.72], [0.33, 0.7], [0.34, 0.79]], [[0.52, 0.72], [0.6, 0.7], [0.6, 0.77]]] },
  { at: [0.2, 0.755], foot: [0.19, 0.5], w: 0.075, d: 0.09 }, { at: [0.73, 0.7], foot: [0.76, 0.5], w: 0.06, d: 0.08 }, { at: [0.63, 0.655], foot: [0.68, 0.3], w: 0.08, d: 0.14, arms: [[[0.62, 0.59], [0.57, 0.6]]] },
  { at: [0.07, 0.62], foot: [0.08, 0.4], w: 0.06, d: 0.08 }, { at: [0.18, 0.59], foot: [0.2, 0.36], w: 0.085, d: 0.12, arms: [[[0.14, 0.5], [0.08, 0.5]], [[0.24, 0.5], [0.3, 0.49]]] },
  { at: [0.46, 0.49], foot: [0.34, 0.31], w: 0.1, d: 0.16, arms: [[[0.43, 0.42], [0.48, 0.37]]] }, { at: [0.83, 0.57], foot: [0.86, 0.34], w: 0.07, d: 0.1 }, { at: [0.91, 0.46], foot: [0.92, 0.28], w: 0.065, d: 0.11 },
  { at: [0.11, 0.33], foot: [0.12, 0.05], w: 0.08, d: 0.17, arms: [[[0.15, 0.24], [0.24, 0.19]]] }, { at: [0.22, 0.31], foot: [0.22, 0.05], w: 0.07, d: 0.14 }, { at: [0.34, 0.27], foot: [0.33, 0.05], w: 0.085, d: 0.17, arms: [[[0.3, 0.19], [0.24, 0.16]]] },
  { at: [0.56, 0.36], foot: [0.57, 0.05], w: 0.105, d: 0.19, arms: [[[0.5, 0.26], [0.46, 0.19]]] }, { at: [0.74, 0.18], foot: [0.72, 0.05], w: 0.05, d: 0.14 }, { at: [0.82, 0.27], foot: [0.88, 0.06], w: 0.11, d: 0.18, arms: [[[0.8, 0.2], [0.76, 0.14]]] },
]
const crowd = (w: number, h: number) => (u: number, v: number) => {
  let m = v < 0.07 * h ? 0.07 : 0
  for (const f of CROWD) {
    const [hx, hy] = [f.at[0] * w, f.at[1] * h], [fx, fy] = [f.foot[0] * w, f.foot[1] * h], t = clamp((hy - 0.14 - v) / Math.max(0.1, hy - 0.14 - fy)), cx = hx + (fx - hx) * t
    if (v > fy - 0.05 && v < hy) { const r = f.w * w * (0.85 + 0.3 * t) * (v > hy - 0.2 ? Math.sqrt(clamp((hy - v) / 0.2)) : 1); m = Math.max(m, dome2(u - cx, 0, r, 1, f.d) + (Math.abs(u - cx) < r ? 0.007 * Math.sin((u - cx) * 60 + v * 6) * clamp(1.6 - Math.abs(u - cx) / r * 1.6) : 0)) }
    m = Math.max(m, dome2(u - hx, v - hy, 0.098, 0.125, f.d + 0.09)); for (const a of f.arms ?? []) for (let i = 0; i < a.length - 1; i++) m = Math.max(m, limb(u, v, [a[i][0] * w, a[i][1] * h], [a[i + 1][0] * w, a[i + 1][1] * h], 0.055, f.d + 0.08))
  }
  return Math.max(0, m * clamp(Math.min(u, w - u) / 0.04) * clamp(Math.min(v, h - v) / 0.04))
}
/** Letters of the inscription as strokes, in a cell 0.62 wide and 1 high. */
const GLYPH: Record<string, P2[][]> = {
  С: [[[0.6, 0.85], [0.4, 1], [0.15, 0.95], [0, 0.7], [0, 0.3], [0.15, 0.05], [0.4, 0], [0.6, 0.15]]], О: [[[0.3, 0], [0.6, 0.25], [0.6, 0.75], [0.3, 1], [0, 0.75], [0, 0.25], [0.3, 0.001]]], Р: [[[0, 0], [0, 1], [0.45, 1], [0.6, 0.75], [0.45, 0.5], [0, 0.5]]],
  У: [[[0, 1], [0.3, 0.45]], [[0.6, 1], [0.1, 0]]], Ж: [[[0.3, 0], [0.3, 1]], [[0, 0], [0.6, 1]], [[0, 1], [0.6, 0]]], Е: [[[0.6, 1], [0, 1], [0, 0], [0.6, 0]], [[0, 0.5], [0.45, 0.5]]], Н: [[[0, 0], [0, 1]], [[0.6, 0], [0.6, 1]], [[0, 0.5], [0.6, 0.5]]],
  Ъ: [[[0, 1], [0.2, 1], [0.2, 0], [0.6, 0], [0.6, 0.5], [0.2, 0.5]]], В: [[[0, 0], [0, 1], [0.45, 1], [0.5, 0.55], [0, 0.5]], [[0.45, 0.5], [0.6, 0.25], [0.45, 0], [0, 0]]], Г: [[[0, 0], [0, 1], [0.55, 1]]], Д: [[[0, 0], [0.15, 0.15], [0.25, 1], [0.5, 1], [0.5, 0.15], [0, 0.15]], [[0.5, 0.15], [0.62, 0]]],
  1: [[[0.1, 0.8], [0.3, 1], [0.3, 0]]], 8: [[[0.3, 0.52], [0.05, 0.75], [0.3, 1], [0.55, 0.75], [0.3, 0.52], [0, 0.25], [0.3, 0], [0.6, 0.25], [0.31, 0.52]]], 5: [[[0.55, 1], [0.05, 1], [0.05, 0.55], [0.45, 0.6], [0.6, 0.3], [0.4, 0], [0, 0.08]]], 3: [[[0, 0.95], [0.45, 1], [0.5, 0.6], [0.2, 0.52], [0.6, 0.3], [0.4, 0], [0, 0.08]]],
}

function monument(fine: boolean) {
  const I = new Part(), K = fine ? new Part() : I, S = new Part(), B = new Part(), Z = new Part(), D = new Part(), N = new Part()
  const at3 = (q: P2, z: number): V3 => [q[0], q[1], z]
  // ---- bare base and four steps, the blocks at two of their corners
  const tops = [0.39, 0.78, 1.17, 1.56], half = [7.2, 6.5, 5.8, 5.05]
  box(B, -7.2, 7.2, -7.2, 7.2, -LIFT, 0, 'z+')
  tops.forEach((z, i) => box(S, -half[i], half[i], -half[i], half[i], i ? tops[i - 1] : 0, z, 'z-'))
  for (const s of [1, -1]) { const x = s > 0 ? 6.35 : -7.75, y = s > 0 ? 6.35 : -7.75; box(S, x, x + 1.4, y, y + 1.4, 0, 0.52, 'z-'); box(B, x, x + 1.4, y, y + 1.4, -LIFT, 0, 'z+') }

  const R0 = 3.55, body = oct(R0), side = (L: P2[], i: number) => plane(at3(L[i], 0), at3(L[(i + 1) % 8], 0)), width = (L: P2[], i: number) => Math.hypot(L[(i + 1) % 8][0] - L[i][0], L[(i + 1) % 8][1] - L[i][1])
  const off = (L: P2[], o: number): P2[] => L.map((_, i) => shift([L[(i + 7) % 8], L[i], L[(i + 1) % 8]], o)[1])
  const corner = (L: P2[], i: number, w: number): P2[] => { const c = L[i], to = (q: P2): P2 => { const l = Math.hypot(q[0] - c[0], q[1] - c[1]); return [c[0] + ((q[0] - c[0]) * w) / l, c[1] + ((q[1] - c[1]) * w) / l] }; return [to(L[(i + 7) % 8]), c, to(L[(i + 1) % 8])] }
  const rect = (P: Plane, u: number, w: number, z0: number, z1: number, d = 0.03) => band(I, P, [[u - w / 2, z0], [u - w / 2, z1], [u + w / 2, z1], [u + w / 2, z0], [u - w / 2, z0 + 0.001]].reverse() as P2[], 0.06, d)

  // ---- foot, lower tier, upper tier of the dado, main tier. Even faces are wide: 0 front, 2 his left, 4 back, 6 his right
  const low = off(body, 0.2), mid = off(body, 0.08)
  mould(K, body, [[0.32, 1.56], [0.32, 2.2]])
  for (let i = 0; i < 8; i++) {
    const wide = i % 2 === 0, a = width(low, i), b = width(mid, i), c = width(body, i), Pl = side(low, i), Pm = side(mid, i), P = side(body, i)
    const sunk = (u: number, w: number, z0: number, z1: number, depth = 0.09, fill: Part = I) => ({ u, w, sill: z0, top: z1, head: 'flat' as const, fill, depth })
    if (!fine) { for (const [Q, w, z0, z1] of [[Pl, a, 2.2, 3.82], [Pm, b, 3.82, 5.06], [P, c, 5.06, 9.35]] as const) wall(I, Q, 0, w, z0, z1, [], false) } else {
      wall(I, Pl, 0, a, 2.2, 3.82, (wide ? [[-0.98, 0.56], [0, 0.78], [0.98, 0.56]] : [[0, 1.04]]).map(([u, w]) => sunk(a / 2 + u, w, 2.5, 3.5, 0.1)), true)
      wall(I, Pm, 0, b, 3.82, 5.06, [sunk(b / 2, wide ? 2.36 : 1.02, 4.3, 4.8, 0.07)], true)
      wall(I, P, 0, c, 5.06, 8.9, [sunk(c / 2, wide ? 2.2 : 0.98, 5.42, 8.58, i ? 0.07 : 0.2, i ? I : D)], true); wall(I, P, 0, c, 8.9, 9.35, [], true)
      rect(P, c / 2, (wide ? 2.2 : 0.98) + 0.16, 5.34, 8.66)
    }
    const cx = c / 2
    if (!i) { // the baptism of Rus
      if (fine) relief(D, P, cx - 1.1, cx + 1.1, 5.42, 8.58, 42, 60, (u, z) => 1.1 * crowd(2.2, 3.16)(u - cx + 1.1, z - 5.42), -0.14, (u, z) => z < 8.2); else plate(D, P, [[cx - 1.1, 5.42], [cx + 1.1, 5.42], [cx + 1.1, 8.58], [cx - 1.1, 8.58]], 0, 0.07)
      if (fine) { /* the ground of the picture stands just behind the lowest relief */ }
    } else if (fine) { // scrollwork in the corners of the sunk field
      const w = wide ? 1.04 : 0.43, leg = wide ? 0.62 : 0.3
      for (const s of [-1, 1]) for (const t of [-1, 1]) {
        const g = (x: number, y: number): P2 => [cx + s * (w - x), 7 + t * (1.5 - y)], dd = -0.02, curl = (x: number, y: number, r: number, a0: number, k: number): P2[] => Array.from({ length: 4 }, (_, j) => { const a = a0 + k * j * 1.5, q = r * (1 - j * 0.13); return g(x + q * Math.cos(a), y + q * Math.sin(a)) })
        band(DK(), P, [g(0.05, leg * 1.5), g(0.05, 0.05), g(leg, 0.05)], 0.05, dd, -0.07); band(DK(), P, curl(0.19, 0.19, 0.11, 2.4, 1), 0.045, dd, -0.07); band(DK(), P, curl(0.14, leg * 1.25, 0.08, 3.6, -1), 0.04, dd, -0.07); band(DK(), P, curl(leg * 0.95, 0.15, 0.08, 4.4, 1), 0.04, dd, -0.07)
        if (wide) { band(DK(), P, curl(0.13, 1.16, 0.07, 3.6, -1), 0.04, dd, -0.07) }
      }
      if (i === 4) for (const [text, z, h] of [['СООРУЖЕНЪ', 7.55, 0.2], ['ВЪ', 7.15, 0.13], ['1853 ГОДУ', 6.7, 0.17]] as const) { const adv = h * 0.86; [...text].forEach((ch, k) => { for (const path of GLYPH[ch] ?? []) band(DK(), P, path.map(([x, y]) => [cx + (k - text.length / 2) * adv + x * h * 0.95 + 0.02, z + y * h] as P2), h * 0.15, -0.035, -0.07) }) }
    }
  }
  function DK() { return K }
  if (fine) {
    mould(I, body, [[0.32, 2.2], [0.32, 2.24], [0.2, 2.34]])
    mould(I, body, [[0.2, 3.62], [0.26, 3.66], [0.26, 3.74], [0.34, 3.8], [0.34, 3.88], [0.08, 3.98]]); mould(I, body, [[0.08, 4.06], [0.12, 4.1], [0.08, 4.16]])
    mould(I, body, [[0.08, 4.96], [0.15, 5.02], [0.15, 5.08], [0, 5.18]]); mould(I, body, [[0, 8.84], [0.06, 8.88], [0.06, 8.94], [0.02, 8.95], [0.02, 9.24], [0.12, 9.3], [0.12, 9.36], [-0.2, 9.37]])
    for (let i = 0; i < 8; i++) {
      run(K, corner(body, i, 0.42), [[0.42, 1.56], [0.42, 2.22], [0.3, 2.23]])
      run(I, corner(body, i, 0.38), [[0.42, 2.22], [0.31, 2.36], [0.31, 3.62], [0.38, 3.7], [0.44, 3.8], [0.44, 3.89], [0.2, 4.0], [0.24, 4.1], [0.17, 4.2], [0.17, 4.94], [0.24, 5.02], [0.24, 5.09], [0.1, 5.2]])
      run(I, corner(body, i, 0.3), [[0.11, 5.15], [0.11, 8.78], [0.17, 8.82], [0.17, 8.87], [0.12, 8.89], [0.2, 9.22], [0.26, 9.25], [0.26, 9.38]])
      // leaves of the capital and the ornament of the frieze
      const P = side(body, i), c = width(body, i), n = Math.round((c - 0.7) / 0.17)
      for (let k = 0; k < n; k++) { const u = 0.35 + ((k + 0.5) * (c - 0.7)) / n, z = 9.095, r = 0.066; const q = [[u + r, z], [u, z + 0.11], [u - r, z], [u, z - 0.11]] as P2[]; q.forEach((a, j) => K.tri(on(P, ...a, 0.022), on(P, ...q[(j + 1) % 4], 0.022), on(P, u, z, 0.08))) }
      const cap = corner(body, i, 0.3)
      for (const [a, b] of [[cap[0], cap[1]], [cap[1], cap[2]]]) { const Q = plane(at3(a, 0), at3(b, 0)); for (const u of [0.1, 0.22]) plate(K, Q, [[u - 0.045, 8.93], [u + 0.045, 8.93], [u + 0.035, 9.13], [u, 9.2], [u - 0.035, 9.13]], 0.13, 0.215) }
    }
    for (let i = 0; i < 8; i++) { const P = side(body, i), c = width(body, i), n = Math.round((c - 0.8) / 0.2); for (let k = 0; k < n; k++) { const u = 0.4 + ((k + 0.5) * (c - 0.8)) / n; block(I, P, u - 0.05, u + 0.05, 3.68, 3.79, 0.25, 0.325) } }
  } else { mould(I, body, [[0.33, 2.17], [0.18, 2.26]]); mould(I, body, [[0.09, 5.03], [-0.02, 5.12]]); mould(I, body, [[0.1, 3.7], [0.4, 3.82], [0.05, 4]]); mould(I, body, [[0, 8.9], [0.22, 9.25], [0.22, 9.37], [-0.2, 9.38]]); for (let i = 0; i < 8; i++) run(I, corner(body, i, 0.3), [[0.38, 2.2], [0.32, 3.7], [0.16, 4], [0.1, 5.1], [0.1, 9]]) }

  // ---- the keel-arched gables, each a vault that runs back into the upper tier
  for (let i = 0; i < 8; i++) {
    const wide = i % 2 === 0, P = side(body, i), c = width(body, i), cx = c / 2, a = cx + 0.07, zs = 9.36, k = wide ? 1.27 : 1.5, r = wide ? 1.27 : 0.66, D0 = 0.13
    const H: P2[] = [[1, 0], ...[14, 28, 42, 54].map((g) => [Math.cos(g * rad), Math.sin(g * rad)] as P2), [0.36, 0.97 + (k - 1.27) * 0.3], [0.15, 1.09 + (k - 1.27) * 0.55], [0, k]]
    const keel = (fine ? H : [H[0], H[2], H[4], H[7]]).map(([x, y]) => [a * x, a * y] as P2), m = keel.length, inner = keel.map((_, j) => { const g = (j / (m - 1)) * 90 * rad; return [r * Math.cos(g), r * Math.sin(g) + 0.02] as P2 })
    const full = (q: P2[]) => [...q.map(([x, z]) => [cx + x, zs + z] as P2), ...q.slice(0, -1).reverse().map(([x, z]) => [cx - x, zs + z] as P2)], O = full(keel), J = full(inner), back = -2.3
    for (let j = 0; j < O.length - 1; j++) {
      I.quad(on(P, ...O[j], D0), on(P, ...O[j + 1], D0), on(P, ...J[j + 1], D0), on(P, ...J[j], D0))
      I.quad(on(P, ...O[j], back), on(P, ...O[j + 1], back), on(P, ...O[j + 1], D0), on(P, ...O[j], D0))
      if (fine) I.quad(on(P, ...J[j], D0), on(P, ...J[j + 1], D0), on(P, ...J[j + 1], -0.16), on(P, ...J[j], -0.16))
      I.tri(on(P, cx, zs, fine ? -0.16 : D0), on(P, ...J[j], fine ? -0.16 : D0), on(P, ...J[j + 1], fine ? -0.16 : D0))
    }
    if (!fine) { const R = wide ? 0.5 : 0.34, z = zs + (wide ? 0.62 : 0.36); plate(D, P, Array.from({ length: 8 }, (_, j) => [cx + R * Math.cos((j * Math.PI) / 4), z + R * Math.sin((j * Math.PI) / 4)] as P2), D0, D0 + 0.06) }
    if (fine) { // raised edge of the arch, the star or the wheel in it, leaves beside the star
      band(I, P, O.map(([x, z]) => [cx + (x - cx) * 0.955, zs + (z - zs) * 0.965] as P2).reverse(), 0.1, D0 + 0.05, D0 - 0.01); I.quad(on(P, J[J.length - 1][0], zs, -0.16), on(P, J[0][0], zs, -0.16), on(P, J[0][0], zs, D0), on(P, J[J.length - 1][0], zs, D0))
      const R = wide ? 0.46 : 0.32, z = zs + (wide ? 0.62 : 0.36), ring = Array.from({ length: 17 }, (_, j) => [cx + R * Math.cos((j * Math.PI) / 8), z + R * Math.sin((j * Math.PI) / 8)] as P2)
      plate(D, P, ring.slice(0, 16), -0.17, -0.12); band(I, P, ring, 0.07, -0.05, -0.17)
      const star = (n: number, r0: number, r1: number, d: number) => { const p = Array.from({ length: 2 * n }, (_, j) => { const g = Math.PI / 2 + (j * Math.PI) / n, q = j % 2 ? r1 : r0; return [cx + q * Math.cos(g), z + q * Math.sin(g)] as P2 }); p.forEach((q, j) => D.tri(on(P, ...q, -0.115), on(P, ...p[(j + 1) % (2 * n)], -0.115), on(P, cx, z, d))) }
      if (wide) { star(8, 0.38, 0.17, -0.04); for (const s of [-1, 1]) {
        const leaf = [[0.62, 0.1], [1.12, 0.1], [1.02, 0.42], [0.8, 0.76], [0.58, 0.95], [0.66, 0.6]].map(([x, y]) => [cx + s * x, zs + y] as P2)
        plate(D, P, leaf, -0.17, -0.12); for (const [x, y, q] of [[0.74, 0.26, 0.1], [0.94, 0.25, 0.09], [0.8, 0.5, 0.09], [0.68, 0.74, 0.06]]) { const o = Array.from({ length: 6 }, (_, j) => [cx + s * x + q * Math.cos(j * 1.047), zs + y + q * Math.sin(j * 1.047)] as P2); o.forEach((g, j) => D.tri(on(P, ...g, -0.115), on(P, ...o[(j + 1) % 6], -0.115), on(P, cx + s * x, zs + y, -0.05))) }
      } } else star(6, 0.27, 0.07, -0.05)
    }
  }

  // ---- upper tier, its cornice and low roof
  const up = oct(2.28)
  mould(I, up, [[0.1, 9.3], [0.1, 12.02], [fine ? 0.14 : 0.02, fine ? 12.06 : 12.12], [0, 12.16]])
  for (let i = 0; i < 8; i++) {
    const P = side(up, i), c = width(up, i), cx = c / 2, wide = i % 2 === 0
    wall(I, P, 0, c, 12.1, 13.3, [], fine); if (!fine) continue
    run(I, corner(up, i, 0.3), [[0.17, 11.2], [0.17, 12.03], [0.07, 12.14], [0.07, 13.24]])
    if (!wide) { rect(P, cx, 0.56, 12.34, 13.04); band(I, P, [[cx + 0.15, 12.44], [cx + 0.19, 12.5], [cx + 0.19, 12.86], [cx + 0.13, 12.94], [cx - 0.13, 12.94], [cx - 0.19, 12.86], [cx - 0.19, 12.5], [cx - 0.15, 12.44], [cx + 0.15, 12.441]], 0.03, 0.03) }
    else {
      const shield: P2[] = i ? [[0.42, 12.34], [0.42, 12.9], [0.2, 12.93], [0, 13.06]] : [[0.06, 12.24], [0.3, 12.3], [0.42, 12.4], [0.42, 13.06], [0, 13.08]]
      const L = [...shield.map(([x, z]) => [cx + x, z] as P2), ...shield.slice(0, -1).reverse().map(([x, z]) => [cx - x, z] as P2)]; band(I, P, [...L, [L[0][0], L[0][1] + 0.001]], 0.06, 0.1)
      if (!i) { // the arms of Kyiv: the archangel with sword and shield
        plate(D, P, L.map(([x, z]) => [cx + (x - cx) * 0.93, 12.66 + (z - 12.66) * 0.93] as P2), 0, 0.05)
        relief(D, P, cx - 0.36, cx + 0.36, 12.28, 13.04, 18, 20, (u, z) => { const x = u - cx, s = Math.abs(x); return Math.max(limb(x, z, [0, 12.75], [0, 12.56], 0.085, 0.07), dome2(x, z - 12.93, 0.05, 0.06, 0.08), limb(s, z, [0.05, 12.52], [0.07, 12.34], 0.04, 0.05), limb(s, z, [0.1, 12.82], [0.26, 12.9], 0.06, 0.045), limb(s, z, [0.22, 12.86], [0.25, 12.6], 0.06, 0.04), limb(x, z, [0.08, 12.78], [0.17, 12.66], 0.03, 0.07), limb(x, z, [-0.08, 12.78], [-0.16, 12.68], 0.03, 0.07)) }, 0.051)
      }
    }
    const e = off(up, 0.12), Q = side(e, i), w = width(e, i), n = Math.round(w / 0.2); for (let k = 0; k < n; k++) { const u = ((k + 0.5) * w) / n; block(I, Q, u - 0.04, u + 0.04, 13.35, 13.44, 0, 0.07) }
  }
  mould(I, up, fine ? [[0.02, 13.16], [0.1, 13.24], [0.12, 13.3], [0.12, 13.45], [0.24, 13.47], [0.3, 13.56], [0.3, 13.62], [-1, 13.78]] : [[0, 13.2], [0.28, 13.5], [0.28, 13.62], [-1, 13.78]])

  // ---- the round drum: shields and weapons to the four sides, trophies between them, garlands slung from one to the next
  const n = fine ? 40 : 12
  lathe(I, [0, 0], fine ? [[1.16, 13.6], [1.16, 13.92], [1.1, 13.98], [1.06, 14.06], [1, 14.12], [1, 15.36], [1.06, 15.42], [1.1, 15.5], [1.2, 15.56], [1.21, 15.72], [1.19, 15.78], [1.05, 15.8], [1.05, 15.98]] : [[1.16, 13.6], [1, 14.05], [1, 15.4], [1.2, 15.56], [1.2, 15.76], [1.05, 15.8], [1.05, 15.98]], n, false)
  I.cap(Array.from({ length: n }, (_, i) => [1.05 * Math.cos((i * 2 * Math.PI) / n + 0), 1.05 * Math.sin((i * 2 * Math.PI) / n + 0), 15.98]), true)
  const wrap = (g: number): Plane => { const c = Math.cos(g), s = Math.sin(g); return { o: [c, s, 0], u: [-s, c, 0], n: [c, s, 0] } }
  { // the whole frieze as one relief bent round the drum
    const q = Math.PI / 4, h = (g: number, z: number) => { // g: angle from the nearest trophy, |g| <= q
      const s = Math.abs(g), x = g, t = s / q
      const sag = 14.32 + 0.52 * t * 0 + 0.5 * (1 - t) ** 2 // lowest under the shield
      let m = dome2(z - sag, 0, 0.11 + 0.035 * t, 1, 0.1 + 0.03 * t) * (1 + 0.22 * Math.sin(70 * g) * Math.cos(55 * z))
      m = Math.max(m, limb(x, z, [0.05, 15.18], [0.06, 14.2], 0.035, 0.1), limb(x, z, [-0.05, 15.18], [-0.06, 14.2], 0.035, 0.1), dome2(x, z - 15.04, 0.1, 0.2, 0.13)) // the ox skull and the quivers
      const r = q - s, sh = Math.hypot(r, z - 14.98); m = Math.max(m, Math.min(0.05, (0.25 - sh) * 1.5), 0.085 - Math.abs(sh - 0.2) * 1.7, limb(g > 0 ? r : -r, z, [-0.24, 14.78], [0.24, 15.2], 0.045, 0.11)) // shield with a weapon across it
      m = Math.max(m, limb(s, z + 0.035 * Math.sin(0), [0.36 + 0.045 * Math.sin(z * 22), 15.25], [0.36 + 0.045 * Math.sin(z * 22), 14.78], 0.032, 0.05), limb(s, z, [0.1, 15.22], [0.36, 15.27], 0.035, 0.05)) // ribbons
      return m * clamp((15.35 - z) / 0.03) * clamp((z - 14.13) / 0.03)
    }
    if (fine) {
      const U = 120, V = 17, z = (j: number) => 14.13 + (1.22 * j) / V, H = (a: number, y: number) => { const c = a - q - Math.round((a - q) / (2 * q)) * 2 * q; return h(c, y) }, e = 0.012
      const at = (i: number, j: number): [V3, V3, number] => { const a = (i * 2 * Math.PI) / U, y = z(j), P = wrap(a), d = H(a, y), x = (H(a - e, y) - H(a + e, y)) / (2 * e), b = (H(a, y - e) - H(a, y + e)) / (2 * e); return [on(P, 0, y, Math.max(d, 0) + 0.004), unit([P.n[0] + P.u[0] * x, P.n[1] + P.u[1] * x, b]), d] }
      for (let j = 0; j < V; j++) for (let i = 0; i < U; i++) {
        const [a, b, c, d] = [at(i, j), at(i + 1, j), at(i + 1, j + 1), at(i, j + 1)]; clipped(D, [a, b, c]); clipped(D, [a, c, d])
      }
      for (let i = 0; i < 48; i++) { const P = wrap((i * Math.PI) / 24); block(I, P, -0.04, 0.04, 15.43, 15.53, 0.03, 0.14) } // the egg moulding
    } else for (let i = 0; i < 4; i++) for (const s of [-1, 1]) { const g = i * 2 * q + q, a = wrap(g), b = wrap(g + s * q), f = (P: Plane, z: number, d: number) => on(P, 0, z, d), lo = wrap(g + s * q * 0.5); const A = [f(a, 14.75, 0.08), f(lo, 14.38, 0.1), f(b, 14.25, 0.08)], C = [f(a, 14.95, 0.08), f(lo, 14.6, 0.1), f(b, 14.48, 0.08)]; for (let k = 0; k < 2; k++) s > 0 ? D.quad(A[k], A[k + 1], C[k + 1], C[k]) : D.quad(A[k + 1], A[k], C[k], C[k + 1]) }
  }

  // ---- the prince and his cross
  const F = 15.96, c = fine ? 0.0632 : 0.13
  const axis = (a: number, b: number, h: (v: number) => number) => { const g = [a]; while (g[g.length - 1] < b) g.push(g[g.length - 1] + h(g[g.length - 1])); return g }
  skin(Z, statue, [axis(-1.15, 1.15, () => c), axis(-1.1, 1.2, () => c), axis(-0.12, 4.6, (z) => c * (z > 3.2 ? 0.85 : z > 1.8 && z < 2.5 ? 1 : 1.35))], c, (p) => [p[0], p[1], p[2] + F])
  const g = -15 * rad, ux: V3 = [Math.cos(g), -Math.sin(g), 0].map((v) => v) as V3, ny: V3 = [Math.sin(g), Math.cos(g), 0], lean = 0.035, foot: V3 = [0.63, 0.74, F]
  const cr = (u: number, v: number, w: number): V3 => [foot[0] + ux[0] * u + ny[0] * v + lean * w, foot[1] + ux[1] * u + ny[1] * v, foot[2] + w]
  const bar = (u0: number, u1: number, v: number, w0: number, w1: number) => { const q = (w: number): V3[] => [cr(u0, -v, w), cr(u1, -v, w), cr(u1, v, w), cr(u0, v, w)], a = q(w0), b = q(w1); I.loft([a, b]); I.cap(b, true); I.cap(a, false) }
  bar(-0.095, 0.095, 0.08, -0.05, 5.42); bar(-0.76, -0.09, 0.07, 4.44, 4.63); bar(0.09, 0.76, 0.07, 4.44, 4.63)
  // two light tubes along the front of every limb
  const tube = (u0: number, u1: number, w0: number, w1: number, v: number) => { const q = [cr(u0, v, w0), cr(u1, v, w0), cr(u1, v, w1), cr(u0, v, w1)] as [V3, V3, V3, V3], m = cr(0, v + 1, 0); const o: V3 = [m[0] - cr(0, v, 0)[0], m[1] - cr(0, v, 0)[1], 0]; N.tri(q[0], q[1], q[2], undefined, undefined, undefined, [o, o, o]); N.tri(q[0], q[2], q[3], undefined, undefined, undefined, [o, o, o]) }
  if (fine) { for (const s of [-1, 1]) { tube(s * 0.055 - 0.013, s * 0.055 + 0.013, 0.1, 5.36, 0.13); for (const t of [-1, 1]) tube(t > 0 ? 0.11 : -0.74, t > 0 ? 0.74 : -0.11, 4.535 + s * 0.055 - 0.013, 4.535 + s * 0.055 + 0.013, 0.122) } } else { tube(-0.05, 0.05, 0.1, 5.36, 0.135); tube(-0.74, -0.1, 4.49, 4.58, 0.125); tube(0.1, 0.74, 4.49, 4.58, 0.125) }

  raise([...new Set([I, K, S, B, Z, D, N])], LIFT)
  const wash = (k: number) => (_p: V3, m: V3) => (m[2] < -0.5 ? k * 0.5 : k * (1 - 0.5 * Math.max(0, m[2])))
  const list: { part: Part; material: MaterialSpec }[] = [
    { part: I, material: { ...IRON, floodlight: (p, m) => wash(0.85)(p, m) * (p[2] > LIFT + F ? 0.2 : 1) } }, { part: S, material: { ...STONE, floodlight: wash(0.4) } }, { part: B, material: BASE },
    { part: Z, material: { ...BRONZE, floodlight: wash(0.3) } }, { part: D, material: { ...DARK, floodlight: wash(0.6) } }, { part: N, material: LIGHT },
  ]
  if (fine) list.push({ part: K, material: { ...FOOT, floodlight: wash(0.75) } })
  if (process.env.COUNT) console.log(Object.entries({ I, K, S, B, Z, D, N }).map(([k, p]) => `${k} ${p.triangles}`).join(', '))
  return list
}

if (import.meta.main) for (const fine of [false, true]) save('kyiv-volodymyr-monument', 'Monument to Prince Volodymyr, Kyiv', monument(fine), fine)
