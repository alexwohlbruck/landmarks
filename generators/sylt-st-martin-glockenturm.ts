/**
 * Glockenstapel (free-standing belfry) of St. Martin, Morsum, Sylt: procedural, CC0-1.0.
 * bun generators/sylt-st-martin-glockenturm.ts
 *
 * Four oak posts with braced sides, an eight-sided boarded helm with a lead cap
 * and a swallow-tailed vane, and one bell of 1767, still rung by hand. Last
 * renewed in 1984 (https://de.wikipedia.org/wiki/St._Martin_(Morsum)).
 * It stands in the churchyard about 20 m north-west of the church; OSM does not map it.
 *
 * Map frame: x east, y north, z up, metres, turned by the bearing 9.41, the
 * church's; the photo from the north-west shows its corner within a few
 * degrees of that. Anchor 8.432354 54.867979, the middle of its roof in the
 * surface model.
 *
 * Measured, (c) GeoBasis-DE/LVermGeo SH/CC BY 4.0,
 * https://geodaten.schleswig-holstein.de (0.2 m surface model 2024, aerial):
 * place and height (6.1 m at the smeared tip).
 * From photos, by a camera fitted to the church behind: eaves 3.45, tip 6.4,
 * vane 8.85, rail 2.7, helm 3.6 across, posts 2.3 over all (+-0.15 m).
 * Estimated: the bell's size, the vane's direction.
 *
 * Photos (Wikimedia Commons, https://commons.wikimedia.org/wiki/File:...):
 * - Morsum_St._Martin_(3).jpg, Wikiwal, CC BY-SA 4.0
 * - Glockenturm_Sankt_Martin,_Morsum.jpg, Oliver Hoffmann, CC BY 4.0
 * - Martinskirche_Morsum.jpg, Holger Weinandt, CC BY-SA 3.0 de
 */
import { Part, type V3 } from './mesh'
import { finish } from './palette'
import { box, type Layer, poly, write } from './sylt-st-severin'

const S = 1.02 // half the square of the posts' centres
const P = 0.12 // half a post
const EAVES = 3.45, APEX = 6.4

/** A squared beam between two points, `w` wide across `side` and `h` deep. */
function beam(part: Part, a: V3, b: V3, w: number, h: number, side: V3) {
  const d = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], l = Math.hypot(...d), u = d.map((v) => v / l)
  const n: V3 = [side[1] * u[2] - side[2] * u[1], side[2] * u[0] - side[0] * u[2], side[0] * u[1] - side[1] * u[0]]
  const at = (p: V3, s: number, t: number): V3 => [0, 1, 2].map((k) => p[k] + (side[k] * s * w) / 2 + (n[k] * t * h) / 2) as V3
  const c = [[-1, -1], [1, -1], [1, 1], [-1, 1]]
  c.forEach(([s, t], i) => { const [s2, t2] = c[(i + 1) % 4]; poly(part, [at(a, s, t), at(a, s2, t2), at(b, s2, t2), at(b, s, t)], [0, 1, 2].map((k) => side[k] * (s + s2) + n[k] * (t + t2)) as V3) })
  poly(part, c.map(([s, t]) => at(a, s, t)), u.map((v) => -v) as V3); poly(part, c.map(([s, t]) => at(b, s, t)), u as V3)
}

function build(detail: boolean): Layer[] {
  const wood = new Part(), roof = new Part(), bell = new Part(), lead = new Part()
  for (const x of [-S, S]) for (const y of [-S, S]) box(wood, x - P, x + P, y - P, y + P, 0, EAVES + 0.05)
  // the four sides: sill, rail, plate and braces
  for (let k = 0; k < 4; k++) {
    const c = [1, 0, -1, 0][k], s = [0, 1, 0, -1][k]
    const at = (u: number, z: number, d = 0): V3 => [c * u - s * (-S - d), s * u + c * (-S - d), z], out: V3 = [s, -c, 0], t = 0.13
    beam(wood, at(-S, 0.6), at(S, 0.6), t, 0.38, out)
    beam(wood, at(-S, 2.62), at(S, 2.62), t, 0.19, out)
    beam(wood, at(-S, 3.38), at(S, 3.38), t, 0.17, out)
    const w = detail ? 0.14 : 0.16
    for (const m of [-1, 1]) {
      beam(wood, at(m * 0.92, 1.72), at(m * 0.1, 2.56), 0.1, w, out)
      beam(wood, at(m * 0.92, 1.62), at(m * 0.22, 0.72), 0.1, w, out)
      if (detail) beam(wood, at(m * 0.88, 1.25), at(m * 0.88, 2.0), 0.09, 0.1, out)
    }
    // the strut that carries the roof's outer corners
    beam(wood, at(0, 2.66), at(0, EAVES + 0.02, 0.38), 0.12, 0.15, [c, s, 0])
  }
  if (detail) {
    // floor under the bell and the beam it hangs from
    box(wood, -0.95, 0.95, -0.95, 0.95, 2.5, 2.56, true)
    beam(wood, [-S, 0, 3.42], [S, 0, 3.42], 0.14, 0.16, [0, 1, 0])
  }
  // The bell of 1767
  const n = detail ? 14 : 8, ring = (r: number, z: number): V3[] => Array.from({ length: n }, (_, i) => { const a = (2 * Math.PI * i) / n; return [r * Math.cos(a), r * Math.sin(a), z] })
  bell.loft([ring(0.38, 2.72), ring(0.32, 2.82), ring(0.24, 3.0), ring(0.2, 3.22), ring(0.1, 3.32)])
  bell.cap(ring(0.38, 2.72), false); bell.cap(ring(0.1, 3.32), true)
  // Eight-sided helm, flared at the eaves; the corners stand over the posts and the middles of the sides
  const oct = (r: number, z: number): V3[] => Array.from({ length: 8 }, (_, i) => { const a = (Math.PI / 4) * i; return [r * Math.cos(a), r * Math.sin(a), z] })
  const R = (t: number) => 0.1 + 1.42 * (1 - t) + 0.28 * Math.pow(Math.max(0, 1 - t / 0.3), 1.6) // radius at height t, 0 eaves to 1 top
  const top = APEX - 0.15, z = (t: number) => EAVES + (top - EAVES) * t
  if (detail) {
    // boards: each course laps over the one below
    const N = 16
    for (let i = 0; i < N; i++) {
      const a = i / N, b = (i + 1) / N, lap = 0.045
      roof.loft([oct(R(a) + lap, z(a) - 0.03), oct(R(a) + lap, z(a)), oct(R(b), z(b))])
      const lo = oct(R(a) + lap, z(a) - 0.03), up = oct(Math.max(0.05, R(a) - 0.06), z(a) - 0.03)
      for (let j = 0; j < 8; j++) { const m = (j + 1) % 8; roof.quad(lo[m], lo[j], up[j], up[m]) }
    }
    roof.cap(oct(R(0), EAVES - 0.03), false)
  } else {
    const t = [0, 0.12, 0.3, 1]
    roof.loft([oct(R(0), EAVES - 0.07), ...t.map((q) => oct(R(q), z(q)))])
    roof.cap(oct(R(0), EAVES - 0.07), false)
  }
  // Lead cap, rod and the swallow-tailed vane
  lead.loft([oct(0.17, top - 0.07), oct(0.17, top - 0.03), oct(0.035, APEX + 0.05)])
  lead.cap(oct(0.17, top - 0.07), false)
  const w = detail ? 0.028 : 0.04
  box(lead, -w, w, -w, w, APEX, 8.85)
  const v = (x: number, h: number, y: number): V3 => [x, y, h]
  const flag: [number, number][] = [[0, 8.45], [-0.6, 8.45], [-0.45, 8.6], [-0.6, 8.75], [0, 8.75]]
  for (const y of [-0.025, 0.025]) for (const tri of [[0, 1, 2], [0, 2, 4], [2, 3, 4]]) poly(lead, tri.map((i) => v(...flag[i], y)), [0, y, 0])
  flag.forEach((a, i) => { const b = flag[(i + 1) % 5], q = [v(...a, -0.025), v(...b, -0.025), v(...b, 0.025), v(...a, 0.025)]; poly(lead, q, [-(b[1] - a[1]), 0, b[0] - a[0]]) })
  return [
    { part: wood, material: finish('oak', 0x776557) }, { part: roof, material: finish('oak-boards', 0x8f715e) },
    { part: bell, material: finish('bronze', 0x6b7468) }, { part: lead, material: finish('lead', 0x98a09f) },
  ]
}
if (import.meta.main) for (const detail of [false, true]) await write('sylt-st-martin-glockenturm', 'Glockenstapel, St. Martin, Morsum', detail, build(detail), { bearing: 9.41, elevation: 0, height: 8.85 })
