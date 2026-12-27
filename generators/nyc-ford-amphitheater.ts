/**
 * Coney Island Amphitheater, the former Ford Amphitheater at Coney Island
 * Boardwalk (GKV Architects, tensile roof by FTL Design Engineering Studio
 * and Birdair, 2016) — procedural, CC0-1.0, no textures.
 * bun generators/nyc-ford-amphitheater.ts
 *
 * Map frame: x = east, y = north, z up, metres, at bearing 0. Anchor: area
 * centroid of OSM way/518329921 (-73.9882507, 40.5727204).
 *
 * Name and state. The city's notice of January 2026 seeking an operator
 * (City Record 20251224020, NYCEDC) calls it the Coney Island Amphitheater;
 * Ford's name came off the roof sign by August 2023. The roof stands in the
 * state orthophotos of 2022 and 2024. The venue has no sign of its own: the
 * old sponsor's sign stood on the Childs Restaurant building, which is
 * another model (`nyc-childs-coney-island`), as is everything east of that
 * building's west wall. Only what stands west of the wall is drawn here.
 *
 * The form: two pairs of steel trusses, each pair sharing its feet and
 * leaning apart, so that the roof has four high ridges with deep valleys
 * between them, and a low lobe over a fifth, single arch at the west end. The
 * first model had four upright arches side by side and was 5 m too low.
 *
 * Measured
 * - Plan: New York State orthophoto 2024 (orthos.its.ny.gov), 5 cm a pixel;
 *   the ridges, valleys, feet, scalloped edge and the ten light masts. High
 *   parts lie 0.13 m east of their true place per metre of height, found
 *   from the two arches of a pair, which lean alike.
 * - Heights: the camera of "Coney Is Beach td 34", fitted to the Childs
 *   building's front (known) and six masts, within 3 px of 1280; each ridge
 *   and valley where its line in the aerial meets its line in the photo.
 *   Ridges 19.4 m over y = 0, 9.8 and 9.0 m out from the line of their feet;
 *   valleys 17.2; edge 8 to 12; the west lobe 14.1; masts 18.4; the stage
 *   house 17.9.
 * - Photos:
 *   - "Coney Is Beach td (2018-09-03) 34 - Ford Amphitheater.jpg" and "… 25
 *     …", Tdorante10, CC BY-SA 4.0: the roof from the pier
 *   - "CI Amphitheater 2016 March jeh.JPG" and "CI Amphitheater W23 2016
 *     March jeh.JPG", Jim.henderson, CC0: the bare trusses and the stage
 *     house's frame
 *   - "Ford Amphitheater at Coney Island July 2016.jpg", Jessie Essex, CC BY
 *     2.0: the roof from below, the tan seats
 *   - "Coney Island", Roller Coaster Philosophy, CC BY 2.0 (Flickr
 *     53159055944, August 2023): the sign without Ford
 * - Lidar (NY_NewYorkCity, 2014) is from before the roof and is not used.
 *
 * Estimated: the seating's rake and blocks (one photo, from inside), the
 * stage opening's size, the roof's edge at the stage, the trusses' depth
 * (1.5 m), the lamp heads' count. The cables are left out.
 */
import { Part, type V3, cross, sub } from './mesh'
import { finish, FLOODLIGHT } from './palette'
import { prism, type XY } from './nyc-570-lexington'
import { rod, save, wall, rect } from './coney-kit'

type P = Record<'membrane' | 'steel' | 'seats' | 'stage' | 'dark' | 'lamp', Part>
/** A line down the roof from its north edge (t = 0) to its south edge (1). */
type Line = (t: number) => V3

const unit = (v: V3): V3 => { const l = Math.hypot(...v) || 1; return [v[0] / l, v[1] / l, v[2] / l] }
const mix = (a: V3, b: V3, t: number): V3 => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t]

// ---------------------------------------------------------------- the lines
type Truss = { n: XY; s: XY; lean: number; top: number; skew: number }
const TRUSSES: Truss[] = [
  { n: [-7.8, 29.3], s: [10, -30], lean: -9.8, top: 19.4, skew: 1.25 },
  { n: [-7.8, 29.3], s: [10, -30], lean: 9.8, top: 19.4, skew: 1.25 },
  { n: [13.9, 37.3], s: [32, -23], lean: -9, top: 19.6, skew: 1.4 },
  { n: [13.9, 37.3], s: [32, -23], lean: 9, top: 19.6, skew: 1.4 },
]
/** A truss's line from foot to foot, `dz` below the roof. Its top lies north of the middle (`skew`). */
const arch = (q: Truss, u: number, dz = 0): V3 => {
  const t = Math.min(1, Math.max(0, u)) ** q.skew
  const dx = q.s[0] - q.n[0], dy = q.s[1] - q.n[1], l = Math.hypot(dx, dy)
  const h = Math.sqrt(Math.max(0, Math.sin(Math.PI * Math.min(1, Math.max(0, u))))), k = q.lean * h
  return [q.n[0] + dx * t - (dy / l) * k, q.n[1] + dy * t + (dx / l) * k, Math.max(0, q.top * h - dz)]
}
const CUT = 0.065
const ridge = (q: Truss): Line => (t) => arch(q, CUT + (1 - 2 * CUT) * t)
const valley = (n: XY, s: XY, z0: number, z1: number, top: number): Line => (t) =>
  [n[0] + (s[0] - n[0]) * t, n[1] + (s[1] - n[1]) * t, z0 + (z1 - z0) * t + (top - (z0 + z1) / 2) * Math.sin(Math.PI * t) ** 1.1]
/** A smooth line through measured points. */
const through = (pts: V3[]): Line => (t) => {
  const x = t * (pts.length - 1), i = Math.min(pts.length - 2, Math.floor(x)), f = x - i
  const at = (k: number) => pts[Math.min(pts.length - 1, Math.max(0, k))], [a, b, c, d] = [at(i - 1), at(i), at(i + 1), at(i + 2)]
  return [0, 1, 2].map((k) => b[k] + 0.5 * f * (c[k] - a[k] + f * (2 * a[k] - 5 * b[k] + 4 * c[k] - d[k] + f * (3 * (b[k] - c[k]) + d[k] - a[k])))) as V3
}
const RIM = through([[-22.5, 13.3, 8.9], [-32, 4.5, 9.8], [-38.6, -2.6, 11], [-41.2, -8.3, 11.8], [-40.8, -13.8, 11.6], [-37, -20.2, 10.8], [-29.5, -23.9, 9.9], [-22.8, -25, 9.5], [-13.5, -25.9, 9]])
const WEST = through([[-21.3, 14.3, 8.8], [-25.3, 9.1, 12], [-28.6, 2.4, 13.6], [-30.3, -4.4, 14.1], [-28.9, -12.2, 13.8], [-24.6, -18.4, 13], [-18.3, -22.8, 11.6], [-10.2, -26.2, 8.8]])
const STAGE_EDGE = through([[35.6, 31.9, 10], [32.2, 25.4, 14.6], [31.4, 20.5, 16.3], [32.3, 15, 16.8], [34, 9, 16.6], [36.2, 3.6, 15.6], [39.2, -0.8, 13.4], [40.6, -6.4, 9.8]])
const LINES: Line[] = [
  RIM, WEST, valley([-16.9, 18.4], [-5, -25.8], 8.6, 9, 13.4),
  ridge(TRUSSES[0]), valley([-6.5, 25.2], [9, -25.1], 8.5, 7.6, 17.2), ridge(TRUSSES[1]),
  valley([3.1, 29.6], [20.2, -21.7], 9.5, 9.3, 18.3), ridge(TRUSSES[2]),
  valley([15, 31.6], [31.2, -17], 9, 8.4, 17.2), ridge(TRUSSES[3]), STAGE_EDGE,
]
/** Light masts, from the aerial; tops 18.4 m. */
const MASTS: XY[] = [[-36.9, -22.7], [-22.8, -25.9], [-8.3, -28.2], [18.1, -28.7], [40.6, -21.2], [20.7, 38.9], [-5.2, 31.4], [-21.4, 15.4], [-32.9, 5.9], [-42.1, -6.7]]

// ------------------------------------------------------------- the membrane
function membrane(g: P, det: boolean) {
  const n = det ? 28 : 16, m = det ? 3 : 1
  for (let k = 0; k < LINES.length - 1; k++) {
    const grid = Array.from({ length: n + 1 }, (_, i) => Array.from({ length: m + 1 }, (_, j) => {
      const p = mix(LINES[k](i / n), LINES[k + 1](i / n), j / m)
      return [p[0], p[1], p[2] - 0.45 * Math.sin((Math.PI * j) / m)] as V3 // the cloth hangs a little between its lines
    }))
    const nrm = grid.map((r, i) => r.map((_, j): V3 => {
      const a = grid[Math.max(0, i - 1)][j], b = grid[Math.min(n, i + 1)][j], c = r[Math.max(0, j - 1)], d = r[Math.min(m, j + 1)]
      return unit(cross(sub(b, a), sub(d, c)))
    }))
    for (let i = 0; i < n; i++) for (let j = 0; j < m; j++) {
      const c: [number, number][] = [[i, j], [i + 1, j], [i + 1, j + 1], [i, j + 1]]
      const q = c.map(([a, b]) => grid[a][b]), e = c.map(([a, b]) => nrm[a][b])
      const lo = q.map(([x, y, z]) => [x, y, z - 0.12] as V3), f = e.map((v) => [-v[0], -v[1], -v[2]] as V3), z = [0, 0]
      for (const [a, b, d] of [[0, 1, 2], [0, 2, 3]]) {
        g.membrane.tri(q[a], q[b], q[d], z, z, z, [e[a], e[b], e[d]])
        g.membrane.tri(lo[a], lo[d], lo[b], z, z, z, [f[a], f[d], f[b]])
      }
    }
  }
  // The rolled hem along the free edges, seen from both sides.
  const hem = (a: V3, b: V3) => {
    const d = (p: V3): V3 => [p[0], p[1], p[2] - 0.45]
    g.membrane.quad(d(a), d(b), b, a)
    g.membrane.quad(d(b), d(a), a, b)
  }
  const ends = (t: number) => LINES.map((l) => l(t))
  for (const t of [0, 1]) { const e = ends(t); for (let i = 0; i < e.length - 1; i++) hem(e[i], e[i + 1]) }
  const r = det ? 24 : 12
  for (let i = 0; i < r; i++) {
    const a = RIM(i / r), b = RIM((i + 1) / r)
    if (det) rod(g.steel, [a[0], a[1], a[2] - 0.2], [b[0], b[1], b[2] - 0.2], 0.35)
    else hem(a, b)
  }
}

// ------------------------------------------------------------- the trusses
function trusses(g: P, det: boolean) {
  const n = det ? 30 : 16
  for (const q of TRUSSES) {
    const inward = q.lean > 0 ? -1 : 1 // the cloth falls away steeply on the outer side, so the truss hangs toward its pair
    const across = unit([-(q.s[1] - q.n[1]), q.s[0] - q.n[0], 0])
    // The bright sleeve over each ridge.
    const cap = (t: number, s: number): V3 => { const p = ridge(q)(t); return [p[0] + across[0] * s, p[1] + across[1] * s, p[2] + 0.1] }
    for (let i = 0; i < n; i++) for (const s of [-1, 1]) {
      const a = cap(i / n, 0), b = cap((i + 1) / n, 0), c = cap((i + 1) / n, s * 0.7), d = cap(i / n, s * 0.7)
      c[2] -= 0.16; d[2] -= 0.16
      if (s > 0) g.steel.quad(a, b, c, d)
      else g.steel.quad(d, c, b, a)
    }
    if (!det) {
      // A solid bar, a little deeper than wide, from foot to foot.
      const w = 0.45, k = 20
      const sec = Array.from({ length: k + 1 }, (_, i) => {
        const t = i / k, u = arch(q, t, 0.25), a = arch(q, t, 1.5), e = arch(q, Math.min(1, t + 0.01)), s = arch(q, Math.max(0, t - 0.01)), f = unit(sub(e, s))
        const o = t < 0.08 || t > 0.92 ? unit([f[0], f[1], 0]) : [0, 0, 0] as V3, z = t < 0.5 ? 1.1 : -1.1
        const low: V3 = [u[0] + o[0] * z, u[1] + o[1] * z, Math.max(0, a[2])]
        const at = (p: V3, m: number): V3 => [p[0] + across[0] * m, p[1] + across[1] * m, p[2]]
        const m = inward * 0.45
        return [at(u, w + m), at(u, -w + m), at(low, -w + m), at(low, w + m)]
      })
      for (let i = 0; i < k; i++) for (let j = 0; j < 4; j++) { const h = (j + 1) % 4; g.steel.quad(sec[i][j], sec[i][h], sec[i + 1][h], sec[i + 1][j]) }
      continue
    }
    // Three chords, one under the roof and two below it, and their lacing.
    const pts = Array.from({ length: n + 1 }, (_, i) => {
      const t = 0.5 - 0.5 * Math.cos((Math.PI * i) / n), p = arch(q, t, 0.2)
      const f = unit(sub(arch(q, Math.min(1, t + 0.004)), arch(q, Math.max(0, t - 0.004))))
      let up = cross(across, f); if (up[2] < 0 || (Math.abs(up[2]) < 0.05 && (t < 0.5 ? up[1] < 0 : up[1] > 0))) up = [-up[0], -up[1], -up[2]]
      const taper = Math.min(1, 0.35 + 9 * Math.min(t, 1 - t)), d = 1.5 * taper, w = 0.65 * taper
      const at = (a: number, b: number): V3 => [p[0] - up[0] * a + across[0] * b, p[1] - up[1] * a + across[1] * b, Math.max(0, p[2] - up[2] * a)]
      const m = inward * 0.75 * Math.min(1, Math.max(0, (Math.min(t, 1 - t) - 0.1) * 6)) // not near the feet, where both sides are steep
      return [at(0.1, m * 0.3), at(d, w + m), at(d, -w + m)]
    })
    for (let i = 0; i < n; i++) for (let j = 0; j < 3; j++) {
      rod(g.steel, pts[i][j], pts[i + 1][j], 0.24)
      const h = (j + 1) % 3
      if (i > 0) rod(g.steel, pts[i][j], pts[i + (i % 2 ? 1 : -1)][h], 0.11)
      if (i % 2 === 0 && j === 1 && i > 0) rod(g.steel, pts[i][1], pts[i][2], 0.11)
    }
  }
  // The single arch under the west lobe and the struts that carry its ends.
  const k = det ? 22 : 12
  for (let i = 0; i < k; i++) {
    const a = WEST(i / k), b = WEST((i + 1) / k)
    rod(g.steel, [a[0], a[1], a[2] - 0.3], [b[0], b[1], b[2] - 0.3], 0.45)
  }
  for (const [e, f] of [[WEST(0), [[-23.4, 16.2], [-19.6, 12.2]]], [WEST(1), [[-8.4, -29.4], [-11.6, -23.6]]]] as [V3, XY[]][])
    for (const [x, y] of f) rod(g.steel, [x, y, 0.2], [e[0], e[1], e[2]], 0.4)
  for (const t of [0.4, 0.62]) { const p = RIM(t); rod(g.steel, [p[0] * 0.98, p[1] * 0.98, 0], [p[0] * 0.98, p[1] * 0.98, p[2] - 0.2], 0.35) }
}

// --------------------------------------------------------------- the masts
function masts(g: P, det: boolean) {
  for (const [x, y] of MASTS) {
    const f = unit([4 - x, 2 - y, 0]), s: V3 = [-f[1], f[0], 0]
    const at = (a: number, o: number, z: number): V3 => [x + s[0] * a + f[0] * o, y + s[1] * a + f[1] * o, z]
    rod(g.steel, [x, y, 0], [x, y, 18.4], det ? 0.34 : 0.45)
    for (const z of [16.9, 18.1]) {
      if (!det) { if (z > 18) { rod(g.steel, at(-0.9, 0.35, 17.5), at(0.9, 0.35, 17.5), 1.2); g.lamp.lens(at(-0.85, 0.95, 17.5), at(0.85, 0.95, 17.5), 1.1, f, 0.05) } continue }
      rod(g.steel, at(-1, 0.2, z), at(1, 0.2, z), 0.14)
      for (const a of [-0.85, 0, 0.85]) {
        rod(g.steel, at(a, 0.2, z), at(a, 0.75, z - 0.2), 0.42)
        g.lamp.lens(at(a - 0.24, 0.75, z - 0.2), at(a + 0.24, 0.75, z - 0.2), 0.48, [f[0], f[1], -0.36], 0.05)
      }
    }
  }
}

// -------------------------------------------------- the seats and the stage
const EYE: XY = [37, 11]
/** How far the seats reach from the stage in a direction: 5 m inside the roof's edge. */
function reach(a: number) {
  const d: XY = [Math.cos(a), Math.sin(a)]
  const ring = [...Array.from({ length: 25 }, (_, i) => RIM(i / 24)), ...LINES.slice(1, 9).map((l) => l(1)), ...LINES.slice(1, 9).map((l) => l(0)).reverse()]
  let best = 12
  for (let i = 0; i < ring.length; i++) {
    const p = ring[i], q = ring[(i + 1) % ring.length], ex = q[0] - p[0], ey = q[1] - p[1], D = d[0] * ey - d[1] * ex
    if (Math.abs(D) < 1e-9) continue
    const r = ((p[0] - EYE[0]) * ey - (p[1] - EYE[1]) * ex) / D, u = ((p[0] - EYE[0]) * d[1] - (p[1] - EYE[1]) * d[0]) / D
    if (r > 0 && u >= 0 && u <= 1) best = Math.max(best, r - 5)
  }
  return best
}
const floor = (r: number) => 1.05 + 0.03 * Math.max(0, r - 32)
function seating(g: P, det: boolean) {
  const A0 = 143, A1 = 240, blocks = 6, gap = 1.1
  for (let b = 0; b < blocks; b++) for (const [r0, cut] of [[14, 33], [35, 99]]) {
    const a0 = ((A0 + ((A1 - A0) * b) / blocks) * Math.PI) / 180, a1 = ((A0 + ((A1 - A0) * (b + 1)) / blocks) * Math.PI) / 180
    const far = Math.min(cut, reach(a0), reach(a1), reach((a0 + a1) / 2))
    if (far - r0 < 3) continue
    const at = (a: number, side: number, r: number, z: number): V3 => [EYE[0] + r * Math.cos(a) - side * gap * 0.5 * Math.sin(a), EYE[1] + r * Math.sin(a) + side * gap * 0.5 * Math.cos(a), z]
    const rows = det ? Math.round((far - r0) / 1.7) : 1
    for (let k = 0; k < rows; k++) {
      const p = r0 + ((far - r0) * k) / rows, q = r0 + ((far - r0) * (k + 1)) / rows - (det ? 0.75 : 0), z0 = floor(p) + (det ? 0.35 : 0.2), z1 = det ? z0 : floor(q) + 0.2
      const c = [at(a0, 1, p, z0), at(a1, -1, p, z0), at(a1, -1, q, z1), at(a0, 1, q, z1)], dn = (v: V3): V3 => [v[0], v[1], 0]
      const lift = c.map((v, i) => (det && i > 1 ? [v[0], v[1], v[2] + 0.4] as V3 : v))
      g.seats.quad(lift[3], lift[2], lift[1], lift[0])
      for (let i = 0; i < 4; i++) { const h = (i + 1) % 4; g.seats.quad(dn(lift[h]), dn(lift[i]), lift[i], lift[h]) }
    }
  }
}
/** The stage house, up to the Childs building's west wall and not beyond it. */
const HOUSE: XY[] = [[38.0, 27.4], [33, 25], [31.9, 20], [32.8, 15], [34.5, 9], [36.8, 3.5], [39.8, -0.3], [42.0, -0.3]]
function stage(g: P, det: boolean) {
  prism({ wall: g.stage, win: null, roof: g.steel, ring: HOUSE, z0: 0, z1: 17.6, facade: null, bevel: 0 })
  prism({ wall: g.steel, win: null, roof: g.steel, ring: HOUSE, z0: 17.6, z1: 17.9, facade: null, bevel: 0 })
  // The opening, dark, on the three middle faces; the stage in front of it.
  for (const [i, s0, s1] of [[2, 0.2, 1], [3, 0, 1], [4, 0, 0.8]]) {
    const w = wall(HOUSE[i], HOUSE[i + 1])
    rect(g.dark, w.at, s0 * w.L, s1 * w.L, 1.7, 12.5, 0.05)
    if (det) rect(g.stage, w.at, s0 * w.L, s1 * w.L, 10.9, 12.6, 0.1)
  }
  const ring: XY[] = [[31.9, 19], [28.6, 17.8], [30.6, 8.6], [35.2, 4.6], [36.3, 4.6], [34.4, 9], [32.7, 15]]
  prism({ wall: g.dark, win: null, roof: g.stage, ring, z0: 0, z1: 1.7, facade: null, bevel: 0 })
}

async function build(det: boolean) {
  const g: P = { membrane: new Part(), steel: new Part(), seats: new Part(), stage: new Part(), dark: new Part(), lamp: new Part() }
  membrane(g, det)
  trusses(g, det)
  masts(g, det)
  seating(g, det)
  stage(g, det)
  await save('Coney Island Amphitheater', 'nyc-ford-amphitheater', det, [
    { part: g.membrane, material: finish('amph-membrane', 0xeeeae0) },
    { part: g.steel, material: finish('amph-steel', 0xf7f8f8, 0.6) },
    { part: g.seats, material: finish('amph-seats', 0xc9ae84) },
    { part: g.stage, material: finish('amph-stage', 0xc4c8ca) },
    { part: g.dark, material: finish('amph-stage-opening', 0x4a4f57) },
    { part: g.lamp, material: FLOODLIGHT },
  ], { bearing: 0, osm: 'way/518329921', height: 19.7 })
}
await build(false)
await build(true)
