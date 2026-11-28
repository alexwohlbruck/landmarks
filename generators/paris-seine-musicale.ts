/**
 * La Seine Musicale (Shigeru Ban and Jean de Gastines, 2014–17), Île Seguin,
 * Boulogne-Billancourt — procedural, CC0-1.0, no textures.
 * bun generators/paris-seine-musicale.ts
 *
 * Frame: bearing 312.4° (the outline's long axis): +y runs north-west down
 * the island to the Pont de Sèvres, +x north-east. Anchor: the area centroid
 * of way/547024399, lng 2.2299923, lat 48.8257955.
 *
 * Covers and replaces: way/547024399 (the outline) and every part inside
 * it: way/547024392 (the auditorium, roof dome), way/1041475775,
 * way/1041475776 and way/1162787545 (the grass roofs of the big hall).
 *
 * Evidence
 * - OSM (measured): the outline, 103 × 329 m — the long body of the big
 *   hall (y −129…45) under its roof garden, the auditorium block (y 18…95)
 *   and the parvis wing narrowing to the island's tip (y 96…199); the dome
 *   part's roof:height 20.
 * - Published (fr.wikipedia, "La Seine musicale"): the 1,150-seat
 *   auditorium in a woven timber egg ("nid ou œuf en bois tressé") with a
 *   photovoltaic sail that moves with the sun; the 7,410 m² garden on the
 *   big hall's roof; an 800 m² screen on the parvis front.
 * - Photos (Wikimedia Commons):
 *   · "La Seine musicale (cropped).jpg" and "La Seine musicale.jpg",
 *     JackyM59, CC BY-SA 4.0 — the egg from the roof garden: a fine white
 *     hexagonal timber-and-steel lattice over clear glass, reading pale
 *     silver-white; the sail of dark blue-grey photovoltaic panels wrapping
 *     one side of it, as tall as the egg and rising to a sharp point.
 *     https://commons.wikimedia.org/wiki/File:La_Seine_musicale_(cropped).jpg
 *     https://commons.wikimedia.org/wiki/File:La_Seine_musicale.jpg
 *   · "Sèvres. Vue vers l'aval de la passerelle de la Seine musicale.jpg",
 *     VVVCFFrance, CC BY-SA 4.0 — from upstream: the long white body with
 *     scattered windows, the egg rising above it at the downstream end.
 *     https://commons.wikimedia.org/wiki/File:S%C3%A8vres._Vue_vers_l%27aval_de_la_passerelle_de_la_Seine_musicale.jpg
 *   · "Vue artistique de la seine musicale.jpg", ChamoisCmoi, CC0 — the
 *     egg from the parvis.
 *     https://commons.wikimedia.org/wiki/File:Vue_artistique_de_la_seine_musicale.jpg
 *   · "La Seine musicale at night.jpg", Gerda Arendt, CC0 — the egg glowing
 *     warm through its lattice, the body's lit window bands.
 *     https://commons.wikimedia.org/wiki/File:La_Seine_musicale_at_night.jpg
 * - Estimated (no published heights found): the ground G(y) above y = 0
 *   (Mapterhorn: the island 12.5 m over the outline's lowest point, which is
 *   a pit in the terrain under the auditorium, and about 4.5 m along the
 *   parvis wing); the body 11 m above the island at the south-east, its garden roof
 *   ramping up to 20 m by the auditorium (the upstream photo); the
 *   auditorium podium 14 m; the parvis wing 6 m; the
 *   egg 55 × 64 m in plan, rising 34 m above the podium (OSM's dome
 *   roof:height 20 above its widest girth; its plan fills the dome part);
 *   the sail as a third round the egg on its south side, 38 m high (its position changes through the day).
 * - Simplified: the fine hexagonal weave is drawn as a few bold white
 *   bands — two families of spirals crossing in diamonds, and three rings —
 *   over light glass (window-2, #c4d4de); the sail as one curved shell; the screen, the
 *   stairs and the garden's trees are left out.
 * - Night: the egg's glass and the body's windows glow (`window`, `window-2`).
 */
import { Part, type V3, sub, cross } from './mesh'
import { PALETTE, finish, windowVariant } from './palette'
import { save } from './dc-white-house'
import { type XY, capPoly } from './nyc-570-lexington'

const white = new Part(), grass = new Part(), win = new Part(), egg = new Part(), solar = new Part()
const unit = (v: V3): V3 => { const l = Math.hypot(v[0], v[1], v[2]) || 1; return [v[0] / l, v[1] / l, v[2] / l] }
const add = (a: V3, b: V3, k = 1): V3 => [a[0] + b[0] * k, a[1] + b[1] * k, a[2] + b[2] * k]
function bar(p: Part, a: V3, b: V3, w: number) {
  const d = unit(sub(b, a)), ref: V3 = Math.abs(d[2]) > 0.9 ? [1, 0, 0] : [0, 0, 1]
  const s = unit(cross(d, ref)), u = unit(cross(s, d)), h = w / 2
  const off = [[-h, -h], [h, -h], [h, h], [-h, h]]
  const A = off.map(([i, j]) => add(add(a, s, i), u, j)), B = off.map(([i, j]) => add(add(b, s, i), u, j))
  for (let k = 0; k < 4; k++) { const l = (k + 1) % 4; p.quad(A[k], A[l], B[l], B[k]) }
}

/**
 * The ground above y = 0 along the island (Mapterhorn, from terrain.ts:
 * the island 12.5 m over the outline's lowest point under the big hall and
 * the auditorium, falling to about 4.5 m along the parvis wing to the tip).
 */
const G = (y: number) => (y <= 40 ? 12.5 : y >= 110 ? 4.5 : 12.5 - (8 * (y - 40)) / 70)
const ISL = 12.5

// The outline (OSM, this frame), counter-clockwise, split into its three
// parts across the island: the big hall's body, the auditorium block and
// the parvis wing.
const BODY: XY[] = [[-57.5, -129.1], [-44.0, -127.2], [-24.3, -124.6], [-26.6, -99.5], [17.4, -94.9], [29.7, -93.7], [33.8, -129.2], [45.1, -127.5], [28.8, 45.2], [-25.4, 39.4], [-36.5, -6.6], [-39.2, -17.3], [-51.3, -80.8]].reverse() as XY[]
const AUD: XY[] = [[28.8, 45.2], [25.1, 82.9], [23.8, 96.1], [-9.0, 98.0], [-14.1, 81.1], [-18.3, 64.9], [-25.4, 39.4]]
const WING: XY[] = [[23.8, 96.1], [34.2, 165.4], [34.7, 168.9], [36.4, 180.6], [37.7, 189.9], [38.2, 193.4], [31.4, 196.6], [25.5, 199.4], [20.2, 183.5], [-2.1, 121.3], [-9.0, 98.0]]
const area = (r: XY[]) => r.reduce((s, p, i) => { const q = r[(i + 1) % r.length]; return s + p[0] * q[1] - q[0] * p[1] }, 0) / 2
const ccw = (r: XY[]) => (area(r) > 0 ? r : [...r].reverse())

/** Walls round a ring from 0 to top(x, y), white, with a roof cap at constant or sloped height. */
function mass(ring: XY[], top: (p: XY) => number, roof: Part) {
  const r = ccw(ring)
  for (let i = 0; i < r.length; i++) {
    const a = r[i], b = r[(i + 1) % r.length]
    white.quad([a[0], a[1], 0], [b[0], b[1], 0], [b[0], b[1], top(b)], [a[0], a[1], top(a)])
  }
  // a sloped roof: triangulate flat, then lift each vertex
  const before = roof.pos.length
  capPoly(roof, r, 0)
  for (let k = before; k < roof.pos.length; k += 3) {
    const x = roof.pos[k], y = -roof.pos[k + 2]
    roof.pos[k + 1] = top([x, y])
  }
  // normals of the lifted roof: recompute per triangle
  for (let k = before; k < roof.pos.length; k += 9) {
    const P = (j: number): V3 => [roof.pos[k + j], roof.pos[k + j + 1], roof.pos[k + j + 2]]
    const n = unit(cross(sub(P(3), P(0)), sub(P(6), P(0))))
    for (let j = 0; j < 9; j += 3) { roof.nrm[k + j] = n[0]; roof.nrm[k + j + 1] = n[1]; roof.nrm[k + j + 2] = n[2] }
  }
}

// ---- The big hall's body: white walls, the roof garden sloping down from
// the south-east end toward the auditorium.
const bodyTop = (p: XY) => ISL + 11 + (9 * (p[1] + 129)) / 174 // the garden ramps up toward the auditorium
mass(BODY, bodyTop, grass)
// ---- The auditorium podium and the parvis wing (paved roofs, white).
mass(AUD, () => ISL + 14, white)
mass(WING, (p) => G(p[1]) + 6, white)

// ---- Windows on the long white flanks: scattered horizontal panels of
// different lengths in two bands (the photo from upstream), set just proud
// of the walls.
function flankWindows(ring: XY[], top: (p: XY) => number, seed: number) {
  const r = ccw(ring)
  for (let i = 0; i < r.length; i++) {
    const a = r[i], b = r[(i + 1) % r.length]
    const L = Math.hypot(b[0] - a[0], b[1] - a[1]); if (L < 25) continue
    const ux = (b[0] - a[0]) / L, uy = (b[1] - a[1]) / L, n: XY = [uy, -ux]
    const P = (s: number, z: number): V3 => [a[0] + ux * s + n[0] * 0.06, a[1] + uy * s + n[1] * 0.06, z]
    let s = 4, k = 0
    while (s < L - 8) {
      const len = 5 + ((Math.sin((k + seed) * 12.9898) * 43758.5) % 1 + 1) % 1 * 10
      const e = Math.min(L - 4, s + len)
      const t = Math.min(top(a), top(b))
      const g = Math.max(G(a[1]), G(b[1]))
      for (const [z0, z1] of [[g + 3.0, g + 5.2], [t - 6.5, t - 4.0]]) if (z1 > z0 + 1 && (k + (z0 > g + 6 ? 1 : 0)) % 3 !== 2) win.quad(P(s, z0), P(e, z0), P(e, z1), P(s, z1))
      s = e + 4 + (k % 3) * 3; k++
    }
  }
}
flankWindows(BODY, bodyTop, 1)
flankWindows(WING, (p) => G(p[1]) + 6, 5)
// The glazed foyer under the egg on the parvis side.
{
  const a: XY = [23.8, 96.1], b: XY = [-9.0, 98.0], z0 = G(97) + 0.5, z1 = G(97) + 5.5
  win.quad([a[0], a[1] + 0.06, z0], [b[0], b[1] + 0.06, z0], [b[0], b[1] + 0.06, z1], [a[0], a[1] + 0.06, z1])
}

// ---- The egg: a surface of revolution, stretched along the island, glass
// under a woven white lattice.
const EC: XY = [2, 57], EB = ISL + 12, SY = 1.15, K = 1.2
const PROF: [number, number][] = ([[18, 0], [21.5, 4], [23, 9], [22.5, 14], [20, 19], [15.5, 23.5], [9, 26.5], [0, 28]] as [number, number][]).map(([r, z]) => [r * K, z * K] as [number, number])
const NS = 16
const eggPt = (r: number, a: number, z: number): V3 => [EC[0] + r * Math.cos(a), EC[1] + r * Math.sin(a) * SY, EB + z]
for (let k = 0; k < NS; k++) {
  const a0 = (2 * Math.PI * k) / NS, a1 = (2 * Math.PI * (k + 1)) / NS
  for (let i = 0; i < PROF.length - 1; i++) {
    const [r0, z0] = PROF[i], [r1, z1] = PROF[i + 1]
    const nn = (a: number, j: number): V3 => {
      const p = PROF[Math.max(0, j - 1)], q = PROF[Math.min(PROF.length - 1, j + 1)]
      return unit([(q[1] - p[1]) * Math.cos(a), ((q[1] - p[1]) * Math.sin(a)) / SY, -(q[0] - p[0])])
    }
    const A = eggPt(r0, a0, z0), B = eggPt(r0, a1, z0), C = eggPt(r1, a1, z1), D = eggPt(r1, a0, z1)
    if (r1 < 1e-6) egg.tri(A, B, C, undefined, undefined, undefined, [nn(a0, i), nn(a1, i), nn(a0, i + 1)])
    else {
      egg.tri(A, B, C, undefined, undefined, undefined, [nn(a0, i), nn(a1, i), nn(a1, i + 1)])
      egg.tri(A, C, D, undefined, undefined, undefined, [nn(a0, i), nn(a1, i + 1), nn(a0, i + 1)])
    }
  }
}
// The lattice: bold white bands, 10 spirals each way crossing in diamonds,
// and three rings, 0.3 m proud of the glass.
{
  const rAt = (t: number) => { // t 0…1 up the profile, by height
    const z = t * 26 * K
    for (let i = 0; i < PROF.length - 1; i++) if (z <= PROF[i + 1][1]) { const f = (z - PROF[i][1]) / (PROF[i + 1][1] - PROF[i][1]); return [PROF[i][0] + (PROF[i + 1][0] - PROF[i][0]) * f, z] }
    return [0, 28 * K]
  }
  const NSP = 10, STEPS = 9
  for (const dir of [1, -1]) for (let k = 0; k < NSP; k++) {
    let prev: V3 | null = null
    for (let j = 0; j <= STEPS; j++) {
      const t = j / STEPS, [r, z] = rAt(t * 0.96), a = (2 * Math.PI * k) / NSP + dir * t * Math.PI * 0.6
      const p = eggPt(r + 0.3, a, z)
      if (prev) bar(white, prev, p, 1.3)
      prev = p
    }
  }
  // rings at the podium and at two heights
  for (const t of [0.015, 0.33, 0.62]) {
    const [r, z] = rAt(t)
    for (let k = 0; k < NS; k++) bar(white, eggPt(r + 0.3, (2 * Math.PI * k) / NS, z), eggPt(r + 0.3, (2 * Math.PI * (k + 1)) / NS, z), 1.0)
  }
}

// ---- The solar sail: a curved shell round the egg's south side (compass
// about 180°, here toward −x −y), standing off the egg and rising to a
// point, dark blue-grey photovoltaic panels on a white frame.
{
  const mid = Math.atan2(-0.674 / SY, -0.738), span = Math.PI * 0.7, R0 = 31.5, NU = 8, NV = 5, H = 40
  const S = (u: number, v: number): V3 => {
    const a = mid + (u - 0.5) * span
    const tip = Math.max(0, 1 - Math.abs(u - 0.75) * 1.6) // the top edge rises to a point off-centre
    const z = v * H * (0.5 + 0.5 * tip)
    const r = R0 + 3 * Math.sin(Math.PI * v) - 12 * v * v // curving in over the egg at the top
    return [EC[0] + r * Math.cos(a), EC[1] + r * Math.sin(a) * SY, EB + z - 2]
  }
  const G = Array.from({ length: NU + 1 }, (_, i) => Array.from({ length: NV + 1 }, (_, j) => S(i / NU, j / NV)))
  for (let i = 0; i < NU; i++) for (let j = 0; j < NV; j++) {
    // both faces: the sail is a thin shell seen from both sides
    solar.quad(G[i][j], G[i + 1][j], G[i + 1][j + 1], G[i][j + 1])
    solar.quad(G[i][j + 1], G[i + 1][j + 1], G[i + 1][j], G[i][j])
  }
  for (let i = 0; i < NU; i++) { bar(white, G[i][NV], G[i + 1][NV], 0.6); bar(white, G[i][0], G[i + 1][0], 0.6) }
  for (let j = 0; j < NV; j++) { bar(white, G[0][j], G[0][j + 1], 0.6); bar(white, G[NU][j], G[NU][j + 1], 0.6) }
  // the arm the sail runs on, round the egg's foot
  for (let i = 0; i < NU; i++) bar(white, S(i / NU, 0), S((i + 1) / NU, 0), 1.2)
}

console.log({ white: white.triangles, grass: grass.triangles, win: win.triangles, egg: egg.triangles, solar: solar.triangles })
if (import.meta.main) await save('paris-seine-musicale', 'La Seine Musicale', [
  { part: white, material: finish('lsm-white', 0xeeede8) },
  { part: grass, material: finish('lsm-garden', 0xa9b58f) },
  { part: win, material: PALETTE.window },
  { part: egg, material: windowVariant(2, 0xc4d4de) },
  { part: solar, material: finish('lsm-solar', 0x56657a, 0.4) },
], { bearing: 312.4, osm: 'way/547024399', footprint: [102.6, 328.6], height: ISL + 12 + 38 })
