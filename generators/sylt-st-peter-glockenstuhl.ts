/**
 * Bell frame of St. Peter, Rantum, Sylt: procedural, CC0-1.0.
 * bun generators/sylt-st-peter-glockenstuhl.ts
 *
 * The bell frame standing north-west of the church: two trestles of weathered
 * oak, each a post with three struts, a steep thatched roof with a heather ridge
 * and boarded gables, an open bell, and an openwork vane dated 1984.
 *
 * Frame: bearing 1, origin under the middle of the roof. Heights in the code are
 * above 5.3 m NHN.
 *
 * Sources
 *  - Surface model bDOM20, terrain DGM1, LoD2 building model, aerial:
 *    (c) GeoBasis-DE/LVermGeo SH/CC BY 4.0, https://geodaten.schleswig-holstein.de
 * - OSM maps it as way 534490232 (man_made=campanile), about 2 m east of the surveyed spot.
 * - Photos, all on https://commons.wikimedia.org/wiki/File:...
 *   Hans G. Oberlack, CC BY-SA 4.0: Kirche Rantum 2015 NW.jpg, Kirche Rantum
 *   2018 Glockenstuhl.jpg
 *   St. Peter, Rantum (Sylt).jpg, Till Niermann, CC BY-SA 3.0
 *
 * Measured: place, roof plan and ridge (surface model); eaves, rails, vane and
 *   bell heights (two photos by camera fit, about 0.3 m).
 * Estimated: beam sections, the struts' feet, the bell's diameter.
 * Left out: the vane's date and key, bolts, bell yoke and motor.
 */
import { cross, Part, type V3 } from './mesh'
import { finish } from './palette'
import { box, type Layer, poly, write } from './sylt-st-severin'
import { along, type DZ, HEATHER, smooth, THATCH, thatch } from './sylt-st-peter'

/** Heights are above 5.3 m NHN; y = 0 is this much lower. */
const LIFT = 0.25
const PX = 1.05 // the posts, either side of the middle
const ROOF: DZ[] = [[0, 9.15], [0.25, 9.05], [0.5, 8.68], [0.8, 8.05], [1.15, 7.3], [1.5, 6.55], [1.85, 5.9]]

/** A squared beam from a to b, w wide along `side` and h deep. */
function beam(part: Part, a: V3, b: V3, w: number, h: number, side: V3) {
  const d = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], l = Math.hypot(...d), u = d.map((v) => v / l) as V3
  const m = cross(side, u), k = Math.hypot(...m), n = m.map((v) => v / k) as V3, s = cross(u, n)
  const at = (p: V3, i: number, j: number): V3 => [0, 1, 2].map((q) => p[q] + (s[q] * i * w) / 2 + (n[q] * j * h) / 2) as V3
  const c = [[-1, -1], [1, -1], [1, 1], [-1, 1]]
  c.forEach(([i, j], q) => { const [i2, j2] = c[(q + 1) % 4]; poly(part, [at(a, i, j), at(a, i2, j2), at(b, i2, j2), at(b, i, j)], [0, 1, 2].map((r) => s[r] * (i + i2) + n[r] * (j + j2)) as V3) })
  poly(part, c.map(([i, j]) => at(a, i, j)), u.map((v) => -v) as V3); poly(part, c.map(([i, j]) => at(b, i, j)), u)
}

function build(detail: boolean): Layer[] {
  const wood = new Part(), reed = new Part(), sod = new Part(), bell = new Part(), iron = new Part()
  const up = (x: number, y: number, z: number): V3 => [x, y, z + LIFT], k = detail ? 3 : 1, roof = smooth(ROOF, k), t = 0.28
  thatch(reed, up, -1.4, 1.4, roof, t, detail ? 3 : 1)
  thatch(sod, up, -1.12, 1.12, smooth([0, 0.5, 1].map((q) => [q * 0.42, along(roof, q * 0.42) + 0.17 - q * q * 0.1] as DZ), k), 0.28, detail ? 2 : 1)
  
  for (const s of [-1, 1]) {
    const x = s * PX
    beam(wood, up(x, 0, -LIFT), up(x, 0, 8.7), 0.22, 0.22, [1, 0, 0]) // the post, up the face of the gable
    beam(wood, up(x + s * 1.75, 0, -LIFT), up(x + s * 0.1, 0, 6.05), 0.2, 0.22, [0, 1, 0]) // the outer strut
    for (const q of [-1, 1]) beam(wood, up(x, q * 2.2, -LIFT), up(x, q * 0.1, 5.95), 0.2, 0.22, [1, 0, 0])
    beam(wood, up(x, -1.42, 2.2), up(x, 1.42, 2.2), 0.13, 0.2, [1, 0, 0])
    // the boarded gable, its foot beam and boards
    const gx = x - s * 0.04, half = (z: number) => { let d = 0; while (d < 1.8 && along(roof, d) - 0.42 > z) d += 0.01; return d }
    const lo = 6.02, n = detail ? 12 : 1
    if (detail) for (let i = 0; i < n; i++) {
      const a = lo + ((8.55 - lo) * i) / n, b = lo + ((8.55 - lo) * (i + 1)) / n, d = half((a + b) / 2) + 0.03, e = 0.07
      for (const [p, q] of [[s * 0.07, 0]]) {
        poly(wood, [up(gx + p, -d, a), up(gx + p, d, a), up(gx, d, b), up(gx, -d, b)], [s, 0, 0.1])
        poly(wood, [up(gx + p, -d, a), up(gx + p, d, a), up(gx + q - s * e, d, a), up(gx + q - s * e, -d, a)], [0, 0, -1])
      }
    } else poly(wood, [[-half(lo), lo], [half(lo), lo], [half(7.3), 7.3], [half(8.6), 8.6], [-half(8.6), 8.6], [-half(7.3), 7.3]].map(([y, z]) => up(gx, y, z)), [s, 0, 0])
    beam(wood, up(gx + s * 0.02, -half(lo) - 0.06, lo), up(gx + s * 0.02, half(lo) + 0.06, lo), 0.2, 0.2, [1, 0, 0])
  }
  for (const y of [-0.17, 0.17]) beam(wood, up(-PX, y, 2.2), up(PX, y, 2.2), 0.1, 0.18, [0, 1, 0])
  beam(wood, up(-PX, 0, 4.6), up(PX, 0, 4.6), 0.14, 0.18, [0, 1, 0])
  // frame and floor under the roof
  for (const q of [-1, 1]) beam(wood, up(-PX, q * 1.36, 6.02), up(PX, q * 1.36, 6.02), 0.16, 0.18, [0, 1, 0])
  poly(wood, [up(-PX, -1.36, 6.05), up(PX, -1.36, 6.05), up(PX, 1.36, 6.05), up(-PX, 1.36, 6.05)], [0, 0, -1])
  // the bell and its clapper
  const n = detail ? 16 : 8, ring = (r: number, z: number): V3[] => Array.from({ length: n }, (_, i) => { const a = (2 * Math.PI * i) / n; return up(r * Math.cos(a), r * Math.sin(a), z) })
  bell.loft([ring(0.47, 5.32), ring(0.43, 5.4), ring(0.33, 5.62), ring(0.28, 5.9), ring(0.2, 6.03)])
  bell.cap(ring(0.47, 5.32), false)
  bell.loft([ring(0.05, 5.1), ring(0.1, 5.17), ring(0.05, 5.26), ring(0.04, 5.34)]); bell.cap(ring(0.05, 5.1), false)
  // stub, rod and the fish-shaped vane of 1984, which turns: drawn along the ridge
  box(wood, -0.09, 0.09, -0.09, 0.09, 9.2 + LIFT, 9.78 + LIFT)
  wood.cap([up(-0.09, -0.09, 9.78), up(0.09, -0.09, 9.78), up(0.09, 0.09, 9.78), up(-0.09, 0.09, 9.78)], true)
  const w = detail ? 0.022 : 0.035
  box(iron, -w, w, -w, w, 9.7 + LIFT, 11.4 + LIFT)
  const plate = (o: DZ[], th = 0.03) => {
    for (const e of [-1, 1]) for (let i = 1; i < o.length - 1; i++) poly(iron, [o[0], o[i], o[i + 1]].map(([x, z]) => up(x, e * th, z)), [0, e, 0])
    o.forEach((a, i) => { const b = o[(i + 1) % o.length]; let c: DZ = [0, 0]; for (const q of o) c = [c[0] + q[0] / o.length, c[1] + q[1] / o.length]; const v: DZ = [b[1] - a[1], a[0] - b[0]], g = v[0] * (a[0] - c[0]) + v[1] * (a[1] - c[1]) < 0 ? -1 : 1; poly(iron, [up(a[0], -th, a[1]), up(b[0], -th, b[1]), up(b[0], th, b[1]), up(a[0], th, a[1])], [v[0] * g, 0, v[1] * g]) })
  }
  const zl = 10.68, zh = 11.08, zm = (zl + zh) / 2
  if (detail) {
    // an open frame: swallow tail, date panel, arrow head
    const st = (a: DZ, b: DZ, q = 0.05) => { const l = Math.hypot(b[0] - a[0], b[1] - a[1]), x = (-(b[1] - a[1]) / l) * q / 2, z = ((b[0] - a[0]) / l) * q / 2; plate([[a[0] - x, a[1] - z], [b[0] - x, b[1] - z], [b[0] + x, b[1] + z], [a[0] + x, a[1] + z]], 0.02) }
    st([0.82, zl], [-0.06, zl]); st([0.82, zh], [-0.06, zh]); st([0.82, zl], [0.55, zm]); st([0.55, zm], [0.82, zh])
    st([0.32, zl], [0.32, zh]); st([-0.12, zl], [-0.12, zh]); st([-0.12, zl], [-0.4, zm]); st([-0.12, zh], [-0.4, zm]); st([0.55, zm], [-0.36, zm])
  } else { plate([[0.8, zl], [0, zl], [0, zm], [0.52, zm]]); plate([[0.8, zh], [0, zh], [0, zm], [0.52, zm]]); plate([[0, zl], [-0.4, zm], [0, zh]]) }
  return [
    { part: wood, material: finish('oak', 0x8d8478) }, { part: reed, material: THATCH }, { part: sod, material: HEATHER },
    { part: bell, material: finish('bronze', 0x626850) }, { part: iron, material: finish('iron', 0x4a5553) },
  ]
}
if (import.meta.main) for (const detail of [false, true]) await write('sylt-st-peter-glockenstuhl', 'Bell frame, St. Peter, Rantum', detail, build(detail), { bearing: 1, elevation: 0, height: 11.55 })
