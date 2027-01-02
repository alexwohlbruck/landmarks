/**
 * Whale jaw gate of the Sylt Museum, Keitum, Sylt: procedural, CC0-1.0.
 * bun generators/sylt-walkiefer.ts
 *
 * The garden gate of the museum: the two lower jaw bones of a whale set up as a
 * pointed arch, each strapped with two iron bands to a grey-blue painted post.
 *
 * Frame: bearing 100.6 (the path to the museum's door runs along +y, the arch
 * stands across it in x), origin between the bones, 8.373024 54.894916.
 *
 * Sources
 *  - https://commons.wikimedia.org/wiki/File:Sild-Museum_Kejtum_1.jpg, Sildi85,
 *    CC BY-SA 4.0 (28 August 2021), the arch from the street with the museum behind
 *  - Aerial and surface model (c) GeoBasis-DE/LVermGeo SH/CC BY 4.0,
 *    https://geodaten.schleswig-holstein.de: the path, the posts
 *
 * Measured: the outline of bones, posts and bands, from the photo; its camera was
 *   solved from the museum's surveyed windows, which gives the scale (about 5 %),
 *   the place (2 m, then set on the posts in the aerial) and the bearing.
 * Estimated: the depth of bones and posts. The two bones are drawn as mirror images.
 * Doubts: only this one photo shows it well, from the street side.
 * Left out: the hooked stub low on the right bone, the wooden gate leaf, notices, the garden wall, the name stone.
 */
import { Part, type V3, cross, sub } from './mesh'
import { finish } from './palette'
import { box, type Layer, write } from './sylt-st-severin'
import { smooth } from './sylt-st-peter'

const LIFT = 0.3
/** The right bone's middle line from the foot to the tip: x, height, half its width. */
const BONE: [number, number, number][] = [
  [0.87, 0, 0.07], [0.9, 0.42, 0.085], [0.98, 0.74, 0.1], [1.05, 1.05, 0.108], [1.09, 1.35, 0.108], [1.05, 1.66, 0.105], [0.97, 1.96, 0.1],
  [0.86, 2.42, 0.097], [0.76, 2.73, 0.1], [0.63, 3.03, 0.104], [0.48, 3.34, 0.106], [0.28, 3.64, 0.095], [0.07, 3.93, 0.045],
]

function build(detail: boolean): Layer[] {
  const bone = new Part(), post = new Part(), band = new Part()
  const n = detail ? 12 : 8, mid = smooth(BONE.map((p) => [p[1], p[0]]), detail ? 2 : 1), wide = smooth(BONE.map((p) => [p[1], p[2]]), detail ? 2 : 1)
  for (const s of [-1, 1]) {
    const rings = mid.map(([z, x], i): V3[] => {
      const p = mid[Math.max(0, i - 1)], q = mid[Math.min(mid.length - 1, i + 1)], l = Math.hypot(q[0] - p[0], q[1] - p[1]), t = [(q[1] - p[1]) / l, (q[0] - p[0]) / l] // along the bone: x, z
      const w = wide[i][1], y = Math.min(0.085, w * 0.8)
      return Array.from({ length: n }, (_, k) => { const a = (2 * Math.PI * k) / n; return [s * (x + t[1] * w * Math.cos(a)), y * Math.sin(a), Math.max(0, z - t[0] * w * Math.cos(a)) + (i ? LIFT : 0)] })
    })
    const at = (i: number, k: number) => rings[i][(k + n) % n]
    const normal = (i: number, k: number): V3 => {
      const c = cross(sub(at(i, k + 1), at(i, k - 1)), sub(at(Math.min(rings.length - 1, i + 1), k), at(Math.max(0, i - 1), k))), l = Math.hypot(...c) || 1
      return c.map((v) => (v / l) * s) as V3
    }
    const face = (p: V3[], N: V3[]) => (s > 0 ? bone.tri(p[0], p[1], p[2], undefined, undefined, undefined, N as [V3, V3, V3]) : bone.tri(p[0], p[2], p[1], undefined, undefined, undefined, [N[0], N[2], N[1]] as [V3, V3, V3]))
    for (let i = 0; i < rings.length - 1; i++) for (let k = 0; k < n; k++) {
      const [a, b, c, d] = [at(i, k), at(i, k + 1), at(i + 1, k + 1), at(i + 1, k)], [A, B, C, D] = [normal(i, k), normal(i, k + 1), normal(i + 1, k + 1), normal(i + 1, k)]
      face([a, b, c], [A, B, C]); face([a, c, d], [A, C, D])
    }
    bone.cap(s > 0 ? rings[rings.length - 1] : [...rings[rings.length - 1]].reverse(), true)
    // the post behind it, its head falling to the outside, and the two bands round both
    const [a, b] = [0.9, 1.3], y0 = 0.05, y1 = 0.25, top = (x: number) => 1.42 - (x - a) * 0.28
    const front: V3[] = [[a, y0, 0], [b, y0, 0], [b, y0, LIFT + top(b)], [a, y0, LIFT + top(a)]].map(([x, y, z]) => [x * s, y, z] as V3), back = front.map(([x, , z]) => [x, y1, z] as V3)
    const quad = (p: V3[], out: V3) => { const c = cross(sub(p[1], p[0]), sub(p[2], p[0])); post.cap(c[0] * out[0] + c[1] * out[1] + c[2] * out[2] < 0 ? [...p].reverse() : p, true) }
    quad(front, [0, -1, 0]); quad(back, [0, 1, 0])
    for (const [i, j, o] of [[1, 2, [s, 0, 0]], [2, 3, [0, 0, 1]], [3, 0, [-s, 0, 0]]] as [number, number, V3][]) quad([front[i], front[j], back[j], back[i]], o)
    for (const [z, x] of [[0.83, 0.86], [1.21, 0.95]]) box(band, Math.min(s * x, s * 1.36), Math.max(s * x, s * 1.36), -0.115, 0.31, LIFT + z - 0.028, LIFT + z + 0.028, true)
  }
  // the pin that holds the two tips
  box(bone, -0.2, 0.2, -0.025, 0.025, LIFT + 3.7, LIFT + 3.75, true)
  return [{ part: bone, material: finish('weathered-bone', 0xc4beb0) }, { part: post, material: finish('grey-blue-paint', 0x9aa5aa) }, { part: band, material: finish('strap', 0xb5a78e) }]
}
if (import.meta.main) for (const detail of [false, true]) await write('sylt-walkiefer', 'Whale jaw gate, Sylt Museum, Keitum', detail, build(detail), { bearing: 100.6, elevation: 0, height: 4.25 })
