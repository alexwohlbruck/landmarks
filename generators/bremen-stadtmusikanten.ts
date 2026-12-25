/**
 * Die Bremer Stadtmusikanten (Gerhard Marcks, 1953), west wall of the Rathaus, Bremen.
 *
 * COPYRIGHT STATUS: Gerhard Marcks died in 1981, so the sculpture is protected
 * by copyright until the end of 2051. It stands permanently in a public place, and
 * the photos used rest on Germany's freedom of panorama (section 59 UrhG). This
 * model is a simplified, bold rendering for a map: plain lofted masses in the
 * right pose and proportions, no modelling of the surface, faces reduced to a few
 * planes. It is not a sculptural replica.
 *
 * Frame: the animals face model WEST (-x). The placement's bearing of 42.4 turns
 * that to compass 312.4, straight out from the Rathaus wall behind the donkey's tail.
 * Origin at the middle of the plinth. Street level is z = G (0.35 m): the map
 * sinks y = 0 to 0.3 m under the lowest ground, so the plinth runs on down to 0.
 *
 * PUBLISHED: height of the bronze about 2 m (OSM node/268618473, height=2).
 * MEASURED
 *  - heading: OSM direction=310, and the normal of the Rathaus wall it stands
 *    against (way/374370981), 312.4. Photos show the plinth square to that wall,
 *    with its back to it, beside the north corner of the west front.
 *  - side outline and lengths: read from the broadside photo in "Bremen-1600" at
 *    2.0 m for the whole bronze; widths from its head-on photo.
 * ESTIMATED: the plinth, 1.40 m high, 0.58 x 1.54 m on top, with a battered front
 *    and sides, from "Statue 02", "Statue 03" and people beside it; its distance from the
 *    wall. The real plinth touches the wall; here its back is held 0.10 m clear of
 *    the OSM outline so that it cannot cut into the Rathaus model. The OSM node
 *    itself lies 1.8 m out from the wall, at the front of the plinth.
 * INVENTED: nothing. LEFT OUT: the plaque's text, eyes, feather and hair texture.
 * COLOURS: the bronze is dark brown to green; two close tones, brown for
 *    the donkey and grey-green for the others, and dull brass where hands polish it
 *    (muzzle, forelegs, front lip of the ground plate).
 * NIGHT: no lighting of its own.
 *
 * PHOTOS (Wikimedia Commons, https://commons.wikimedia.org/wiki/File:<title>)
 *  - Bremen-1600-Bremer Stadtmusikanten dreifach-2008-gje.jpg, Gerd Eichmann, CC BY-SA 4.0
 *  - Bremen Statue Bremer Stadtmusikanten 01.jpg, 02.jpg, 03.jpg, Ad Meskens, CC BY-SA 4.0
 *  - Bremer Stadtmusikanten. Bremen. IMG 6900WI.jpg, Kora27, CC BY-SA 3.0
 *  - Bremen Czterej Muzykanci 1.jpg, 2.jpg, Andrzej Otrebski, CC BY-SA 4.0
 *  - Bremen, Bremer Stadtmusikanten -- 2021 -- 6358.jpg, 6369.jpg, Dietmar Rabich, CC BY-SA 4.0
 *
 * The sculpture kit (skin, limb, plate) is in generators/bremen-roland.ts.
 */
import { Part, type V3 } from './mesh'
import { finish } from './palette'
import { ears, limb, plate, prism, rect, skin, smooth, writeModel, type XY } from './bremen-roland'
import { dropHidden } from './bremen-hidden'

const G = 0.35, PLINTH = 1.4, BASE = G + PLINTH
const X0 = -0.76 // where the bronze plate's front edge (x = 0 in the photo grid) stands

function build(detail: boolean) {
  const green = new Part(), rubbed = new Part(), brown = new Part(), gold = new Part(), stone = new Part()
  const N = detail ? 14 : 10, L = detail ? 8 : 6, S = detail ? 3 : 1
  const at = (r: number[]): number[] => [r[0] + X0, r[1], r[2] + BASE, ...r.slice(3)]
  /** An animal's trunk: rows of x, top, bottom, half-width; upright egg-shaped rings. */
  const trunk = (to: Part, rows: number[][], pick?: (x: number) => Part) => {
    const R = smooth(rows, S)
    const rings = R.map(([x, t, b, w]: number[]): V3[] => Array.from({ length: N }, (_: unknown, i: number): V3 => {
      const a = (2 * Math.PI * (i + 0.5)) / N, h = (t - b) / 2, s = Math.sin(a), c = Math.cos(a)
      return [x + X0, w * c * (1 - 0.12 * s), (t + b) / 2 + h * s + BASE]
    }))
    skin(to, rings, pick ? (k: number) => pick(R[Math.min(k, R.length - 1)][0]) : undefined)
  }
  const tube = (to: Part, rows: number[][], n = L, side: V3 = [0, 1, 0], pick?: (t: number) => Part) => limb(to, rows.map(at), n, side, S > 1 ? 2 : 1, true, pick)
  const slab = (to: Part, poly: XY[], y: number, half: number) =>
    plate(to, poly, -half, half, (u: number, v: number, d: number): V3 => [u + X0, y - d, v + BASE])

  // --- plinth: stone block with battered front and sides; its back stands plain
  {
    const b0 = -0.81, b1 = 0.73, w = 0.29, H = BASE
    const k = (z: number) => (H - z) / PLINTH
    const ring = (z: number, g = 0): V3[] => rect(b0 - 0.46 * k(z) + g, b1 - g, -w - 0.15 * k(z) + g, w + 0.15 * k(z) - g, z)
    if (detail) { // four courses with an open joint between them
      const zs = [0, G + 0.35, G + 0.7, G + 1.05, H]
      for (let i = 0; i < 4; i++) {
        const lo = zs[i], hi = zs[i + 1], j = 0.012
        prism(stone, [ring(lo + (i ? j : 0), i ? j : 0), ring(lo + (i ? 2 * j : 0.001)), ring(hi - j), ring(hi, j)], i === 3, i === 0)
        if (i < 3) prism(stone, [ring(hi - 0.03, j), ring(hi + 0.03, j)], false, false)
      }
    } else prism(stone, [ring(0), ring(H - 0.03), ring(H, 0.03)])
    if (detail) { // the plaque low on the front
      const p = (y: number, z: number, d: number): V3 => { const [q] = ring(z); return [q[0] - d, y, z] }
      const a = [[-0.12, G + 0.12], [0.12, G + 0.12], [0.12, G + 0.27], [-0.12, G + 0.27]], F = a.map(([y, z]: number[]) => p(y, z, 0.06)), B = a.map(([y, z]: number[]) => p(y, z, -0.03))
      brown.quad(F[3], F[2], F[1], F[0])
      for (let i = 0; i < 4; i++) { const j = (i + 1) % 4; brown.quad(B[i], F[i], F[j], B[j]) }
    }
  }
  // --- the bronze ground plate, rising in a lip at the front
  {
    const top: XY[] = [[1.225, 0.075], [0.9, 0.072], [0.6, 0.07], [0.3, 0.07], [0.14, 0.075], [0.07, 0.1], [0.03, 0.1]]
    const poly: XY[] = [[0, -0.02], [1.24, -0.02], ...top, [0.0225, 0.07]]
    const w = (z: number) => 0.205 - 0.25 * Math.max(0, z)
    const p = (q: XY, d: number): V3 => [q[0] + X0, -d * w(q[1]), q[1] + BASE]
    for (const t of ears(poly)) { brown.tri(p(t[0], 1), p(t[1], 1), p(t[2], 1)); brown.tri(p(t[0], -1), p(t[2], -1), p(t[1], -1)) }
    poly.forEach((a: XY, i: number) => { // the lip's top and front edge are rubbed bright
      const b = poly[(i + 1) % poly.length], lip = a[0] <= 0.07 && b[0] <= 0.07 && a[1] >= 0.07 && b[1] >= 0.07
      ;(lip ? gold : brown).quad(p(a, -1), p(b, -1), p(b, 1), p(a, 1))
    })
  }

  // --- donkey: one bronze throughout, brass muzzle and forelegs
  trunk(brown, [[-0.05, 0.92, 0.72, 0.055], [0.03, 0.915, 0.7, 0.062], [0.1, 0.9, 0.69, 0.07], [0.18, 0.875, 0.655, 0.088], [0.25, 0.86, 0.56, 0.115], [0.33, 0.845, 0.495, 0.135], [0.45, 0.817, 0.472, 0.15], [0.6, 0.812, 0.452, 0.155], [0.75, 0.83, 0.475, 0.15], [0.88, 0.866, 0.54, 0.135], [0.97, 0.848, 0.585, 0.112], [1.03, 0.78, 0.64, 0.07]])
  tube(brown, [[-0.05, 0, 0.845, 0.082, 0.085], [-0.095, 0, 0.785, 0.092, 0.1], [-0.15, 0, 0.72, 0.075, 0.08], [-0.185, 0, 0.682, 0.052, 0.058]], N - 2)
  tube(gold, [[-0.18, 0, 0.69, 0.052, 0.054], [-0.222, 0, 0.663, 0.05, 0.04], [-0.238, 0, 0.652, 0.042, 0.03]], L)
  tube(gold, [[-0.15, 0, 0.645, 0.04, 0.024], [-0.195, 0, 0.61, 0.037, 0.018], [-0.215, 0, 0.6, 0.03, 0.014]], L)
  for (const s of [-1, 1]) {
    // ears: long leaves, spread in a V, hollow side forward
    tube(brown, [[-0.055, s * 0.045, 0.9, 0.026, 0.022], [-0.11, s * 0.08, 0.965, 0.052, 0.016], [-0.165, s * 0.115, 1.03, 0.046, 0.014], [-0.205, s * 0.135, 1.075, 0.018, 0.01]], L, [0, 1, 0.3 * s])
    const f = s > 0 ? 0.0 : 0.025 // the far foreleg stands a little behind
    tube(gold, [[0.285 + f, s * 0.085, 0.56, 0.046, 0.055], [0.268 + f, s * 0.09, 0.45, 0.034, 0.038], [0.25 + f, s * 0.092, 0.325, 0.029, 0.031], [0.233 + f, s * 0.096, 0.22, 0.021, 0.022], [0.212 + f, s * 0.1, 0.15, 0.027, 0.028], [0.172 + f, s * 0.103, 0.085, 0.032, 0.032]], L, [0, 1, 0], (t: number) => (t < 0.23 ? brown : t < 0.41 ? rubbed : gold)) // polish fades in from elbow to knee
    const h = s > 0 ? 0.0 : -0.04
    tube(brown, [[0.93, s * 0.07, 0.63, 0.062, 0.095], [0.98 + h * 0.5, s * 0.085, 0.49, 0.046, 0.062], [1.07 + h, s * 0.088, 0.35, 0.03, 0.036], [1.085 + h, s * 0.09, 0.24, 0.022, 0.025], [1.108 + h, s * 0.092, 0.16, 0.028, 0.03], [1.092 + h, s * 0.095, 0.09, 0.031, 0.033]], L, [0, 1, 0], (t: number) => (t < 0.41 ? brown : rubbed))
    if (detail) { // brow over the eye, nostril
      tube(brown, [[-0.135, s * 0.055, 0.83, 0.014, 0.014], [-0.125, s * 0.088, 0.805, 0.014, 0.014], [-0.09, s * 0.098, 0.8, 0.012, 0.012]], 6, [0, 0, 1])
      tube(brown, [[-0.14, s * 0.082, 0.775, 0.016, 0.016], [-0.12, s * 0.094, 0.77, 0.018, 0.014]], 6, [0, 0, 1])
      tube(gold, [[-0.225, s * 0.026, 0.69, 0.016, 0.014], [-0.25, s * 0.03, 0.672, 0.013, 0.012]], 6)
    }
  }
  slab(brown, [[-0.075, 0.9], [-0.07, 0.985], [0.05, 0.968], [0.17, 0.938], [0.285, 0.9], [0.32, 0.845], [0.1, 0.87]], 0, 0.014)
  tube(brown, [[1.02, 0, 0.8, 0.02, 0.022], [1.052, 0, 0.7, 0.017, 0.017], [1.055, 0, 0.54, 0.016, 0.018], [1.075, 0, 0.46, 0.02, 0.024], [1.115, 0, 0.415, 0.012, 0.012]], L)

  // --- dog: lean, neck low, muzzle open, tail curled up
  trunk(green, [[0.16, 1.296, 1.17, 0.04], [0.244, 1.268, 1.137, 0.046], [0.306, 1.245, 1.075, 0.062], [0.369, 1.222, 1.007, 0.078], [0.4625, 1.2, 0.998, 0.082], [0.577, 1.203, 1.028, 0.075], [0.67, 1.208, 1.083, 0.058], [0.754, 1.218, 1.072, 0.066], [0.827, 1.175, 1.09, 0.045]])
  tube(green, [[0.17, 0, 1.24, 0.052, 0.05], [0.12, 0, 1.205, 0.052, 0.048], [0.08, 0, 1.172, 0.032, 0.028], [0.038, 0, 1.146, 0.021, 0.018]], N - 4)
  tube(green, [[0.125, 0, 1.165, 0.028, 0.02], [0.085, 0, 1.12, 0.018, 0.012]], L)
  tube(brown, [[0.82, 0, 1.185, 0.02, 0.022], [0.885, 0, 1.172, 0.017, 0.018], [0.935, 0, 1.205, 0.016, 0.016], [0.942, 0, 1.25, 0.013, 0.013], [0.915, 0, 1.293, 0.007, 0.007]], L)
  for (const s of [-1, 1]) {
    tube(green, [[0.145, s * 0.035, 1.27, 0.022, 0.016], [0.112, s * 0.052, 1.31, 0.041, 0.011], [0.082, s * 0.064, 1.35, 0.016, 0.008]], L, [0, 1, 0.3 * s])
    tube(brown, [[0.355, s * 0.05, 1.07, 0.03, 0.04], [0.33, s * 0.054, 0.95, 0.018, 0.021], [0.3, s * 0.056, 0.865, 0.016, 0.018], [0.25, s * 0.057, 0.83, 0.017, 0.015]], L, [0, 1, 0], (t: number) => (t < 0.3 ? green : brown))
    const h = s > 0 ? 0.0 : -0.065
    tube(brown, [[0.775 + h * 0.5, s * 0.035, 1.105, 0.036, 0.055], [0.85 + h, s * 0.046, 1.005, 0.024, 0.032], [0.905 + h, s * 0.05, 0.955, 0.018, 0.02], [0.91 + h, s * 0.052, 0.89, 0.014, 0.015], [0.89 + h, s * 0.052, 0.858, 0.017, 0.018]], L, [0, 1, 0], (t: number) => (t < 0.3 ? green : brown))
  }

  // --- cat: arched back, tail in a hook
  trunk(green, [[0.33, 1.52, 1.44, 0.034], [0.39, 1.485, 1.367, 0.045], [0.442, 1.497, 1.346, 0.05], [0.504, 1.538, 1.377, 0.054], [0.598, 1.535, 1.372, 0.058], [0.68, 1.488, 1.33, 0.054], [0.728, 1.42, 1.305, 0.042]])
  tube(green, [[0.33, 0, 1.485, 0.044, 0.042], [0.295, 0, 1.49, 0.045, 0.043], [0.268, 0, 1.472, 0.024, 0.022]], N - 4)
  tube(green, [[0.68, 0, 1.485, 0.018, 0.02], [0.74, 0, 1.522, 0.02, 0.021], [0.79, 0, 1.5, 0.021, 0.022], [0.792, 0, 1.41, 0.02, 0.022], [0.768, 0, 1.33, 0.013, 0.014]], L)
  for (const s of [-1, 1]) {
    prism(green, [[[0.302, s * 0.032 - 0.014, 1.51], [0.33, s * 0.032 - 0.014, 1.51], [0.33, s * 0.032 + 0.014, 1.51], [0.302, s * 0.032 + 0.014, 1.51]], [[0.312, s * 0.036 - 0.003, 1.55], [0.318, s * 0.036 - 0.003, 1.55], [0.318, s * 0.036 + 0.003, 1.55], [0.312, s * 0.036 + 0.003, 1.55]]].map((q: number[][]) => q.map((p: number[]) => at(p) as V3)))
    const f = s > 0 ? 0 : 0.045
    tube(green, [[0.405 + f, s * 0.03, 1.39, 0.021, 0.028], [0.393 + f, s * 0.033, 1.29, 0.014, 0.015], [0.366 + f * 1.3, s * 0.034, s > 0 ? 1.232 : 1.215, 0.013, 0.012]], L)
    tube(green, [[0.72, s * 0.024, 1.35, 0.026, 0.036], [0.738, s * 0.028, 1.275, 0.015, 0.017], [0.722, s * 0.029, 1.225, 0.015, 0.018]], L)
  }

  // --- rooster: neck stretched to crow, comb, half-open wings, falling plumes
  tube(green, [[0.63, 0, 1.775, 0.04, 0.04], [0.575, 0, 1.748, 0.062, 0.068], [0.51, 0, 1.745, 0.07, 0.082], [0.445, 0, 1.79, 0.06, 0.068], [0.395, 0, 1.85, 0.04, 0.045], [0.345, 0, 1.912, 0.026, 0.028], [0.29, 0, 1.935, 0.024, 0.026], [0.262, 0, 1.93, 0.016, 0.018]], N - 4)
  tube(green, [[0.275, 0, 1.934, 0.012, 0.012], [0.232, 0, 1.915, 0.005, 0.005]], 6)
  slab(green, [[0.272, 1.945], [0.225, 1.95], [0.222, 1.97], [0.24, 1.972], [0.25, 1.995], [0.27, 1.99], [0.288, 2.0], [0.31, 1.99], [0.345, 1.982], [0.33, 1.94]], 0, 0.011)
  slab(green, [[0.262, 1.925], [0.252, 1.88], [0.268, 1.862], [0.284, 1.878], [0.288, 1.92]], 0, 0.011)
  for (const s of [-1, 1]) {
    // wing: a leaf standing off the flank
    tube(green, [[0.445, s * 0.055, 1.835, 0.03, 0.022], [0.462, s * 0.085, 1.795, 0.05, 0.02], [0.485, s * 0.1, 1.735, 0.046, 0.016], [0.505, s * 0.105, 1.685, 0.03, 0.011]], L, [0.35, s, 0])
    tube(green, [[0.505, s * 0.03, 1.71, 0.034, 0.042], [0.512, s * 0.032, 1.645, 0.017, 0.02], [0.512, s * 0.032, 1.6, 0.011, 0.012]], L)
    tube(brown, [[0.512, s * 0.032, 1.62, 0.01, 0.011], [0.508, s * 0.032, 1.53, 0.01, 0.011]], 6)
    if (detail) for (const [dx, dy] of [[-0.055, 0.012], [-0.04, -0.014], [0.03, 0]]) tube(brown, [[0.51, s * 0.032, 1.545, 0.009, 0.009], [0.51 + dx, s * (0.032 + dy), 1.526, 0.007, 0.007]], 5)
    // plumes, two staggered rows
    tube(green, [[0.6, s * 0.014, 1.8, 0.018, 0.03], [0.67, s * 0.026, 1.858, 0.013, 0.021], [0.75, s * 0.03, 1.83, 0.012, 0.02], [0.785, s * 0.03, 1.75, 0.011, 0.018], [0.785, s * 0.03, 1.685, 0.007, 0.01]], L)
    tube(green, [[0.6, s * 0.024, 1.785, 0.018, 0.03], [0.67, s * 0.044, 1.81, 0.012, 0.02], [0.73, s * 0.05, 1.77, 0.012, 0.02], [0.74, s * 0.05, 1.71, 0.011, 0.018], [0.735, s * 0.05, 1.66, 0.007, 0.01]], L)
    if (detail) tube(green, [[0.6, s * 0.03, 1.77, 0.016, 0.028], [0.65, s * 0.056, 1.785, 0.012, 0.018], [0.695, s * 0.064, 1.75, 0.012, 0.018], [0.7, s * 0.064, 1.665, 0.007, 0.01]], L)
  }
  return { green, rubbed, brown, gold, stone }
}

if (import.meta.main) {
  for (const detail of [false, true]) {
    const m = build(detail)
    writeModel(`models/bremen-stadtmusikanten${detail ? '.detail' : ''}.glb`, 'bremen-stadtmusikanten', dropHidden([
      { part: m.stone, material: finish('plinth-sandstone', 0xb7ab99) },
      { part: m.brown, material: finish('bronze', 0x625747) },
      { part: m.rubbed, material: finish('bronze-rubbed', 0x776545) },
      { part: m.green, material: finish('bronze-patina', 0x5d665b) },
      { part: m.gold, material: finish('bronze-polished', 0xb08d4e) },
    ]))
  }
}
