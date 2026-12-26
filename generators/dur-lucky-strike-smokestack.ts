/**
 * Lucky Strike Smokestack, American Tobacco Campus, Durham, NC (way/404419309).
 *
 * The round brick chimney of the American Tobacco Company's power plant
 * (1929-39), with LUCKY / roundel / STRIKE down two opposite sides. The sign is
 * the landmark, so both models letter it in its real letterforms (the owner
 * asked for real signs in this batch, which goes beyond "Famous signs" in
 * STYLE.md). The lettering isn't paint. The National Register nomination DH1872
 * (https://files.nc.gov/ncdcr/nr/DH1872.pdf) says the stack "is ornamented with
 * white, red, and black brick that spell out 'Lucky Strike' and the product
 * logo". So the stepped edges of the big slab-serif letters are real: each is
 * eleven courses of white glazed brick, laid out here run by run from photo 1,
 * not a pixel font. The low model fills the narrow courses for bolder strokes.
 *
 * Height 61.0 m, from two sources that agree:
 *  - published: "two hundred feet", WRAL on the restoration of the top 7 ft,
 *    https://www.wral.com/news/local/story/101131/
 *  - a joint camera fit of four photos (see dur-lucky-strike-tower.ts) gives
 *    62.6 +- 2 m above its own ground, at a scale where the water tower comes
 *    out at its published 150 ft.
 *  The restorer, International Chimney, is quoted with 180 ft (54.9 m), which I
 *  couldn't check on its page and which the fit rules out. OSM's height=33 is wrong.
 * Position: the OSM circle is about 3.8 m south-west of the real base. NC OneMap
 *  aerials of four flight periods, each leaning another way, agree on the base
 *  2.0 m east and 3.2 m north of it (+- 0.7 m), so the model stands there.
 * Radii: measured in photo 1 at eight levels, rim 1.87 m, neck 1.63, E of STRIKE
 *  2.15; 2.70 at the ground is extrapolated from the taper (roofs hide the foot).
 * Signs: both face 27.5 / 207.5 degrees (+- 4), from photos 1 and 2.
 * Night: photos 5 and 6 show the shaft floodlit from its foot, fading upward.
 *
 * Photos:
 *  1 https://commons.wikimedia.org/wiki/File:SKYL066_Overcast_American_Tobacco_Campus_DiscoverDurham.jpg Discover Durham, CC BY 4.0 (north side)
 *  2 https://commons.wikimedia.org/wiki/File:SKYL023_Lucky_Strike_ATC_Skyline_DiscoverDurham.jpg Discover Durham, CC BY 4.0 (south-west side, foot)
 *  3 https://commons.wikimedia.org/wiki/File:American_tobacco_campus_looking_south_from_Burt%E2%80%99s_Bees_in_Durham_North_Carolina.jpg A-a-ron=a2=e=mc2, CC BY-SA 4.0 (north side)
 *  4 https://commons.wikimedia.org/wiki/File:4th_of_July_at_Lucky_Strike.jpg Willthacheerleader18, CC0 (north side, foot)
 *  5 https://www.flickr.com/photos/moonlightbulb/6984212406 moonlightbulb, CC BY 2.0 (night)
 *  6 https://www.flickr.com/photos/kiril106/3110838732 kiril106, CC BY 2.0 (night)
 *
 * Estimated: how far the blocked flue's surround runs down behind the roofs.
 * No close photo shows the south-east and north-west flanks. The grey steel duct
 * beside the stack and the pipework belong to the power plant and are left out.
 *
 * Frame: x to 117.5 degrees, y to 27.5 degrees (placement bearing 27.5), origin at
 * the middle of the base.
 */
import { Part, writeGlb, type V3 } from './mesh'
import { finish, PALETTE } from './palette'
import type { Pt } from './lettering'
import { lathe, beam, wrap, paint, paintRing } from './dur-lucky-strike-tower'

const H = 61
/** Radius by metres below the rim. */
const TAPER: Pt[] = [[2.5, 1.63], [6.8, 1.69], [19, 1.77], [27.8, 1.96], [38.4, 2.15], [48.8, 2.42], [H, 2.7]]
const radius = (z: number) => {
  const d = H - z
  for (let i = 1; i < TAPER.length; i++) if (d <= TAPER[i][0]) { const [a, b] = [TAPER[i - 1], TAPER[i]]; return a[1] + (b[1] - a[1]) * Math.max(0, (d - a[0]) / (b[0] - a[0])) }
  return 2.7
}

/** Brick runs of each course from the top, in half bricks (0.102 m) about the sign's axis. */
type Rows = number[][]
const I: Rows = [[-3, 3], [-2, 2], [-1, 1], [-2, 2], [-1, 1], [-2, 2], [-1, 1], [-2, 2], [-1, 1], [-2, 2], [-3, 3]]
const GLYPHS: Record<string, Rows> = {
  I,
  L: [[-7, -1.2], [-6, -2], [-5, -3], [-6, -2], [-5, -3], [-6, -2], [-5, -3], [-6, -2], [-5, -3, 2.7, 4.6], [-6, -2, 1.8, 5.7], [-7, 4.6]],
  U: [[-7.9, -2.5, 2.5, 7.9], [-7, -3.1, 3.1, 7], [-6, -4, 4, 6], [-7, -3.1, 3.1, 7], [-6, -4, 4, 6], [-7, -3.1, 3.1, 7], [-6, -4, 4, 6], [-7, -3.1, 3.1, 7], [-6, -2.1, 2.1, 6], [-5.1, -1.1, 1.1, 5.1], [-4, 4]],
  C: [[-4.6, 4.6], [-5.7, -1.8, 1.8, 5.7], [-6.7, -2.7, 2.7, 6.7], [-7.7, -3.9, 3.7, 5.6], [-7, -4.8], [-7.7, -3.9], [-7, -4.8], [-7.7, -3.9, 3.7, 5.6], [-6.7, -2.7, 2.7, 6.7], [-5.7, -1.8, 1.8, 5.7], [-4.6, 4.6]],
  K: [[-6.8, -0.9, 1, 6.7], [-5.8, -1.8, 1.8, 5.8], [-4.8, -2.8, 1, 4.9], [-5.8, -1.8, 0, 3.9], [-4.8, 2.8], [-5.8, 2], [-4.8, -2.8, -1, 2.9], [-5.8, -1.8, 0, 3.8], [-4.8, -2.8, 0.9, 4.8], [-5.8, -1.8, 1.8, 5.7], [-6.8, -0.9, 0.9, 6.7]],
  Y: [[-7.2, -2.6, 2.6, 7.2], [-6.4, -2.8, 2.8, 6.4], [-5.8, -2.1, 2.1, 5.8], [-5, -1.3, 1.3, 5], [-4.2, -0.4, 0.4, 4.2], [-3.4, 3.4], [-2.7, 2.7], [-1.9, 1.9], [-1, 1], [-2, 2], [-3, 3]],
  S: [[-4.7, 4.7], [-5.7, -1.7, 1.8, 5.7], [-6.7, -2.7, 2.7, 6.7], [-5.7, -1.7], [-4.8, 1], [-3.8, 4], [-1, 5.7], [-5.6, -3.7, 1.9, 6.7], [-6.7, -2.7, 2.7, 6.7], [-5.7, -1.7, 1.8, 5.7], [-4.7, 4.7]],
  T: [[-6.6, 6.6], [-7.6, -3.6, -2, 2, 3.6, 7.6], [-6.8, -4.8, -1, 1, 4.8, 6.8], ...I.slice(3)],
  R: [[-6.8, 4.8], [-5.8, -1.8, 1.9, 5.7], [-4.9, -2.8, 2.7, 6.7], [-5.8, -1.8, 1.8, 5.7], [-4.9, -2.8, 0.9, 4.8], [-5.8, 3.8], [-4.9, -2.8, 0.9, 4.7], [-5.8, -1.8, 1.9, 5.7], [-4.9, -2.8, 2.8, 6.6], [-5.8, -1.8, 3.7, 7.6], [-6.8, -0.9, 2.7, 8.5]],
  E: [[-6.8, 4.8], [-5.8, -1.8, 1.7, 5.6], [-4.8, -2.8, 2.7, 4.9], [-5.8, -1.8], [-4.8, -2.8, -1, 1], [-5.8, 2], [-4.8, -2.8, -1, 1], [-5.8, -1.8], [-4.8, -2.8, 2.7, 4.9], [-5.8, -1.8, 1.7, 5.6], [-6.8, 4.8]],
}
/** Each letter's top, metres below the rim (measured in photo 1: a pitch of 1.9 m). */
const COLUMN: [string, number][] = [...[...'LUCKY'].map((c, i) => [c, 9.87 + i * 1.904] as [string, number]), ...[...'STRIKE'].map((c, i) => [c, 27.0 + i * 1.912] as [string, number])]
const LETTER = 1.53, COURSE = LETTER / 11, HALF = 0.1024

/** The roundel's condensed sans as centre-lines, metres about its centre before BOARD (unrolled photo 1). */
const V1 = 0.66, V0 = 0.15, W1 = -0.1, W0 = -0.62
const WORDS: Pt[][] = [
  [[-0.98, V1], [-0.98, V0], [-0.72, V0]],
  [[-0.6, V1], [-0.6, 0.2], [-0.52, V0], [-0.43, V0], [-0.35, 0.2], [-0.35, V1]],
  [[0.07, 0.55], [0.0, V1], [-0.1, V1], [-0.17, 0.58], [-0.17, 0.2], [-0.1, V0], [0.0, V0], [0.07, 0.24]],
  [[0.27, V1], [0.27, V0]], [[0.55, V1], [0.33, 0.4], [0.57, V0]],
  [[0.69, V1], [0.85, 0.38], [1.0, V1]], [[0.85, 0.38], [0.85, V0]],
  [[-0.76, -0.2], [-0.83, W1], [-0.95, W1], [-1.02, -0.17], [-0.99, -0.29], [-0.79, -0.43], [-0.76, -0.55], [-0.83, W0], [-0.95, W0], [-1.02, -0.52]],
  [[-0.66, W1], [-0.34, W1]], [[-0.5, W1], [-0.5, W0]],
  [[-0.2, W0], [-0.2, W1], [0.03, W1], [0.1, -0.14], [0.1, -0.27], [0.03, -0.36], [-0.2, -0.36]], [[-0.02, -0.36], [0.1, W0]],
  [[0.26, W1], [0.26, W0]],
  [[0.45, W1], [0.45, W0]], [[0.72, W1], [0.51, -0.34], [0.74, W0]],
  [[1.08, W1], [0.86, W1], [0.86, W0], [1.08, W0]], [[0.86, -0.34], [1.02, -0.34]],
]
/** A flat mitred stroke along a centre-line, as quads. */
function stroke(path: Pt[], w: number): Pt[][] {
  const dir = (a: Pt, b: Pt): Pt => { const l = Math.hypot(b[0] - a[0], b[1] - a[1]); return [(b[0] - a[0]) / l, (b[1] - a[1]) / l] }
  const side = path.map((p, i): [Pt, Pt] => {
    const d0 = dir(path[Math.max(0, i - 1)], path[Math.max(1, i)]), d1 = dir(path[Math.min(path.length - 2, i)], path[Math.min(path.length - 1, i + 1)])
    const s: Pt = [d0[0] + d1[0], d0[1] + d1[1]], l = Math.hypot(...s), n: Pt = [-s[1] / l, s[0] / l], k = (w / 2) / Math.max(0.6, n[0] * -d0[1] + n[1] * d0[0])
    // Open ends run half a stroke on, so that corners and feet are square.
    const e = (i === 0 ? -1 : i === path.length - 1 ? 1 : 0) * 0.02, q: Pt = [p[0] + d1[0] * e, p[1] + d1[1] * e]
    return [[q[0] + n[0] * k, q[1] + n[1] * k], [q[0] - n[0] * k, q[1] - n[1] * k]]
  })
  return side.slice(1).map((b, i) => [side[i][1], b[1], b[0], side[i][0]])
}

const BOARD = 1.107

function build(fine: boolean) {
  const brick = new Part(), white = new Part(), red = new Part(), gold = new Part(), black = new Part(), cap = new Part()
  const SEG = fine ? 48 : 32
  // Shaft, flared head, and the capped mouth.
  lathe(brick, [...[...TAPER].reverse().map(([d, r]): Pt => [r, H - d]), [1.68, H - 1.8], [1.82, H - 0.9], [1.87, H - 0.5], [1.87, H - 0.1]], SEG, [0, 0], true)
  lathe(cap, [[1.87, H - 0.1], [1.79, H], [0, H]], SEG)
  // Steel bands: the two proud ones in both models, the rest in the detail one.
  const band = (p: Part, d: number, h: number, out: number) => { const z = H - d; lathe(p, [[radius(z - h / 2) - 0.01, z - h / 2], [radius(z) + out, z - h / 2], [radius(z) + out, z + h / 2], [radius(z + h / 2) - 0.01, z + h / 2]], SEG) }
  for (const d of [5.3, 11.7]) band(brick, d, fine ? 0.22 : 0.3, 0.09)
  if (fine) {
    for (const d of [2.6, 6.7, 8.1, 9.7]) band(brick, d, 0.12, 0.05)
    for (const d of [38.4, 40.5, 42.2, 43.9, 45.5, 47.1, 48.8]) band(brick, d, 0.12, 0.04)
    for (const a of [0.4, 2.5, 4.6]) beam(cap, [1.6 * Math.cos(a), 1.6 * Math.sin(a), H - 0.1], [1.6 * Math.cos(a), 1.6 * Math.sin(a), H + 1.1], 0.07, 0.07, [1, 0, 0], true)
  }

  for (const face of [-Math.PI / 2, Math.PI / 2]) {
    // The big letters, cut upright every 0.3 m so that wide runs follow the curve.
    for (const [ch, top] of COLUMN) {
      const zc = H - top - LETTER / 2, at = wrap([0, 0], radius, zc, face, fine ? 0.04 : 0.06)
      const rows = GLYPHS[ch].map((row) => {
        const runs: Pt[] = []
        for (let i = 0; i < row.length; i += 2) {
          const [a, b] = [row[i], row[i + 1]], m = (a + b) / 2, w = fine ? b - a : Math.max(4, b - a)
          runs.push([m - w / 2, m + w / 2])
        }
        return runs
      })
      for (let k = 0; k < rows.length; k++) for (const [a, b] of rows[k]) {
        const same = (j: number) => rows[j]?.some(([c, d]) => Math.abs(c - a) < 0.15 && Math.abs(d - b) < 0.15)
        if (!fine && k && same(k - 1)) continue
        let e = k + 1
        if (!fine) while (e < rows.length && same(e)) e++
        const v1 = LETTER / 2 - k * COURSE, v0 = LETTER / 2 - e * COURSE, n = Math.ceil(((b - a) * HALF) / (fine ? 0.4 : 0.5))
        for (let i = 0; i < n; i++) {
          const u0 = (a + ((b - a) * i) / n) * HALF, u1 = (a + ((b - a) * (i + 1)) / n) * HALF
          paint(white, [[u0, v0], [u1, v0], [u1, v1], [u0, v1]], at)
        }
      }
    }
    const zl = H - 23.0, S = fine ? 48 : 32, at = wrap([0, 0], radius, zl, face, fine ? 0.04 : 0.06), over = wrap([0, 0], radius, zl, face, fine ? 0.08 : 0.11)
    paintRing(red, 0, 1.35, S, at)
    paintRing(gold, 1.35, 1.68, S, at)
    paintRing(black, 1.68, 1.96, S, at)
    for (const w of WORDS) for (const q of stroke(w, 0.125)) paint(white, q.map(([u, v]) => [u * BOARD, v * BOARD] as Pt), over)
  }

  // The blocked flue on the south-western foot: a brick surround standing proud of a flat panel.
  const box = (x0: number, x1: number, z0: number, z1: number, f: number) => {
    const r = (z: number): V3[] => [[x0, f, z], [x1, f, z], [x1, -1, z], [x0, -1, z]]
    brick.loft([r(z0), r(z1)])
    brick.cap(r(z1), true)
    if (z0) brick.cap(r(z0), false)
  }
  const back = -2.52, front = -2.72
  box(-1.65, -1.2, 0, 18.4, front)
  box(1.2, 1.65, 0, 18.4, front)
  box(-1.2, 1.2, 17.7, 18.4, front)
  box(-1.2, 1.2, 0, 10, front)
  box(-1.2, 1.2, 10, 17.7, back)
  if (fine) beam(white, [-1.3, front, 17.72], [1.3, front, 17.72], 0.2, 0.16, [0, 0, 1], true)

  // Floodlit from its foot: brightest over the roofs, fading to the rim.
  const flood = (p: V3) => p[2] < 12 ? 0.25 + p[2] * 0.05 : 0.9 - 0.45 * ((p[2] - 12) / (H - 12))
  return [
    { part: brick, material: { ...finish('stack-brick', 0xb5664b), floodlight: flood } },
    { part: white, material: { ...finish('glazed-white', 0xf6f2ea), floodlight: flood } },
    { part: red, material: { ...finish('glazed-red', 0x84392f), floodlight: flood } },
    { part: gold, material: { ...finish('glazed-yellow', 0xe5cc82), floodlight: flood } },
    { part: black, material: { ...finish('glazed-black', 0x4a4f57), floodlight: flood } },
    { part: cap, material: { ...PALETTE.roof, floodlight: flood } },
  ]
}

if (import.meta.main) {
  for (const fine of [false, true]) {
    const parts = build(fine), triangles = parts.reduce((s, { part }) => s + part.triangles, 0)
    if (triangles > (fine ? 40000 : 6500)) throw new Error(`Triangle budget exceeded: ${triangles}`)
    const glb = writeGlb('Lucky Strike Smokestack', parts, { license: 'CC0-1.0', frame: 'Y up, -Z north, +X east, metres, origin at ground', height: H, bearing: 27.5 })
    const file = `dur-lucky-strike-smokestack${fine ? '.detail' : ''}.glb`
    await Bun.write(new URL(`../models/${file}`, import.meta.url), glb)
    console.log(`${file}: ${triangles} triangles, ${glb.length} bytes`)
  }
}
