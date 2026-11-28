/**
 * Rogers Arena (GM Place, 1995; Brisbin Brook Beynon), 800 Griffiths Way,
 * Vancouver: procedural, CC0-1.0, no textures.
 *   bun generators/van-rogers-arena.ts
 *
 * The arena: a rounded-rectangle drum of grey metal panels, glazed in bays
 * at the concourse, a dark clerestory band set back over it, and the
 * shallow white dome of the roof; the east entrance block on the parking
 * lots with its tall blue sign tower ("ROGERS ARENA" in red); the north
 * annex on Griffiths Way, under the Georgia viaduct, with its own sign.
 *
 * Map frame: x east', y north', z up, metres, turned to bearing 12 (the
 * body's long axis runs at about 102 degrees). Anchor: the area centroid of
 * the arena's body (OSM way/497813171), lng -123.1087626, lat 49.2778437.
 * The outline way/24705911 runs on west over the site where Aquilini Centre
 * West (way/401708837, a separate 101.5 m tower built since) now stands;
 * that tower is not drawn and not replaced. Elevation 0.
 *
 * Evidence
 *  - OSM (ODbL): way/24705911 (Rogers Arena, Q517318, roof:colour
 *    #cdd1d2), the body way/497813171 (building:part, dome roof, 5 levels).
 *  - City of Vancouver building-footprints-2009 (City 2009 lidar; Contains
 *    information licensed under the Open Government Licence - Vancouver),
 *    bldgid 141534, tops above sea level: the dome 40.7 at its shoulders,
 *    a 28 x 6 m rooftop structure on the crown 44.8 (left out); the north annex 38.4; the east block 28.8 and 28.9,
 *    the blue sign tower 37.9, the south-east wing 32.5; the low south
 *    entrance canopy 18.7. Heights here are those less Y0.
 *  - Mapterhorn terrain: y = 0 is 4.2 m above sea level; the site is
 *    nearly level (up to 2.8 m higher at the east block).
 *  - Photos (Wikimedia Commons, EVIDENCE):
 *    - qs: Quintin Soloviev, "Rogers Arena (Vancouver).jpg", CC BY 4.0
 *      (aerial from the east: the dome, the drum, the east block and the
 *      blue sign tower).
 *      https://commons.wikimedia.org/wiki/File:Rogers_Arena_(Vancouver).jpg
 *    - ab: Another Believer, "Rogers Arena, Vancouver (2012).JPG",
 *      CC BY-SA 3.0 (the north side from the viaduct: the drum's pilasters
 *      and glazing, the clerestory, the dome, the north annex's sign).
 *      https://commons.wikimedia.org/wiki/File:Rogers_Arena,_Vancouver_(2012).JPG
 *    - nw: Northwest, "Rogers Arena, June 2019 (1).jpg", CC BY-SA 4.0 (the
 *      east entrance block, face on).
 *      https://commons.wikimedia.org/wiki/File:Rogers_Arena,_June_2019_(1).jpg
 *  No lidar point cloud or aerials (Canada); no commercial imagery.
 *
 * Estimated, and doubts:
 *  - The body is a superellipse fitted to OSM's part (half-axes 61 x 46.5 m,
 *    exponent 3, within about 1.5 m). The drum's top at 17 m, the
 *    clerestory band to 22 m set back 2.5 m, are scaled from ab and qs
 *    against the lidar's dome (shoulders 36.5, crown 40.6 m).
 *  - The drum's dark steel pilasters are drawn as the grey wall between the
 *    glazed bays; the louvre bands and banners are left out.
 *  - The north annex is drawn 24 m tall, as high as the clerestory in ab;
 *    the lidar's 34 m facet there (2009) may include rooftop plant. The east block follows OSM's outline and the
 *    lidar's facets; their window rows are grouped. The signs are plain red
 *    panels (no lettering), lit at night.
 *  - Night: the concourse glazing and clerestory glow (window), the signs
 *    are neon; the dome is unlit.
 */
import { Part, writeGlb, type MaterialSpec, type V3 } from './mesh'
import { PALETTE, finish } from './palette'
import { area, block, cap, panel, walls, type XY } from './chi-aon-center'

export const BEARING = 12
export const ANCHOR = { lng: -123.1087626, lat: 49.2778437 }
const Y0 = 4.2
const h = (asl: number) => asl - Y0
const ccw = (r: XY[]) => (area(r) < 0 ? [...r].reverse() : r)

const A = 61, B = 46.5, N = 3, SEG = 48
const sup = (s: number): XY[] =>
  Array.from({ length: SEG }, (_, i) => {
    const t = (i / SEG) * 2 * Math.PI, c = Math.cos(t), sn = Math.sin(t)
    return [Math.sign(c) * Math.abs(c) ** (2 / N) * A * s, Math.sign(sn) * Math.abs(sn) ** (2 / N) * B * s] as XY
  })

const DRUM = 17.0, CLER = 22.0, DOME_TOP = h(40.7) + 0.3 // the lidar's dome top; its 44.8 m crown facet is a small rooftop structure, left out

// Mapterhorn over 1.73 m ASL, 10 m steps from -100 (columns x, rows z = -y); coarse rows kept every 20 m
const GRID: number[][] = [
  [17.3, 17.7, 9.9, 3.3, 2.5, 2.1, 2.2, 2.4, 2.7, 2.9, 3.0],
  [17.5, 17.8, 4.3, 2.7, 2.3, 3.3, 2.2, 2.4, 2.4, 2.7, 2.8],
  [17.7, 7.7, 2.8, 2.7, 3.0, 3.0, 3.0, 3.0, 2.5, 2.6, 2.7],
  [17.3, 5.2, 3.1, 3.1, 3.1, 3.1, 3.0, 3.2, 3.1, 2.9, 3.0],
  [10.0, 3.5, 3.4, 3.3, 3.2, 3.1, 3.4, 3.5, 3.5, 3.4, 3.5],
  [3.9, 3.9, 3.7, 3.3, 3.3, 3.4, 3.8, 4.1, 4.1, 3.7, 3.8],
  [3.8, 3.5, 3.1, 3.1, 3.1, 3.5, 4.1, 4.7, 4.8, 3.9, 4.0],
  [3.4, 3.3, 3.0, 3.0, 3.3, 3.5, 4.1, 4.9, 4.6, 4.3, 4.1],
  [2.7, 3.1, 2.9, 2.9, 3.5, 3.5, 4.1, 5.3, 4.3, 4.0, 3.5],
  [2.1, 5.5, 3.5, 3.0, 2.9, 3.1, 4.2, 3.9, 3.6, 3.5, 3.3],
  [8.2, 8.0, 6.1, 3.3, 2.9, 3.1, 3.4, 3.3, 3.0, 3.0, 3.0],
]
function ground(x: number, y: number) {
  const fx = Math.max(0, Math.min(9.999, (x + 100) / 20)), fz = Math.max(0, Math.min(9.999, (-y + 100) / 20))
  const i = Math.floor(fz), j = Math.floor(fx), a = fz - i, b = fx - j
  const v = GRID[i][j] * (1 - a) * (1 - b) + GRID[i][j + 1] * (1 - a) * b + GRID[i + 1][j] * a * (1 - b) + GRID[i + 1][j + 1] * a * b
  return Math.max(0, Math.min(3.5, v + 1.73 - Y0))
}

// OSM-derived annexes (turned frame)
const EAST = ccw([[44, -41.5], [70.8, -40.2], [76.8, -39.0], [63.9, 28.2], [57.3, 27.0], [50, 31]])
const SIGN = ccw([[63.0, -21.4], [75.6, -21.4], [75.6, -4.2], [63.0, -4.2]])
const SE = ccw([[44, -41.5], [62, -40.6], [60, -27], [44, -30]])
const NORTH = ccw([[-46, 38], [30, 43.5], [27.0, 47.7], [3.0, 58.4], [-14.5, 57.7], [-18.5, 69.2], [-31.4, 61.0], [-50, 40]])
const SOUTH = ccw([[-35, -50.0], [20, -49.0], [20, -44.5], [-35, -44.5]])

function build() {
  const grey = new Part(), win = new Part(), roof = new Part(), dome = new Part(), blue = new Part(), neon = new Part()

  // ---- the drum, the clerestory and the dome --------------------------------
  const r0 = sup(1), r1 = sup(1 - 2.5 / 52)
  walls(grey, r0, 0, DRUM)
  grey.loft([r0.map(([x, y]) => [x, y, DRUM] as V3), r1.map(([x, y]) => [x, y, DRUM] as V3)])
  walls(win, r1, DRUM, CLER)
  // the dome: rings from the clerestory's top to the crown, steep at the shoulder
  const s0 = 1 - 2.5 / 52
  const rings = [1, 0.97, 0.92, 0.84, 0.72, 0.55, 0.3].map((k) => {
    const z = CLER + (DOME_TOP - CLER) * Math.sqrt(1 - k ** 4)
    return sup(s0 * k).map(([x, y]) => [x, y, z] as V3)
  })
  // smooth-shaded: each vertex's normal from its ring's tangent and its meridian
  const nr = (k: number, i: number): V3 => {
    const R = rings, m = R[0].length, a = R[k][(i + 1) % m], b = R[k][(i - 1 + m) % m]
    const c = R[Math.min(R.length - 1, k + 1)][i], d = R[Math.max(0, k - 1)][i]
    const t: V3 = [a[0] - b[0], a[1] - b[1], a[2] - b[2]], u: V3 = [c[0] - d[0], c[1] - d[1], c[2] - d[2]]
    const n: V3 = [t[1] * u[2] - t[2] * u[1], t[2] * u[0] - t[0] * u[2], t[0] * u[1] - t[1] * u[0]]
    const l = Math.hypot(...n) || 1
    return [n[0] / l, n[1] / l, n[2] / l]
  }
  for (let k = 0; k < rings.length - 1; k++)
    for (let i = 0; i < rings[k].length; i++) {
      const j = (i + 1) % rings[k].length
      dome.tri(rings[k][i], rings[k][j], rings[k + 1][j], undefined, undefined, undefined, [nr(k, i), nr(k, j), nr(k + 1, j)])
      dome.tri(rings[k][i], rings[k + 1][j], rings[k + 1][i], undefined, undefined, undefined, [nr(k, i), nr(k + 1, j), nr(k + 1, i)])
    }
  dome.cap(rings[rings.length - 1], true)

  // concourse glazing in bays round the drum, the drum wall between them as piers
  for (let i = 0; i < r0.length; i++) {
    const a = r0[i], b = r0[(i + 1) % r0.length], L = Math.hypot(b[0] - a[0], b[1] - a[1])
    const m: XY = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]
    const inEast = m[0] > 42 && m[1] > -42 && m[1] < 30
    const inNorth = m[1] > 36 && m[0] > -46 && m[0] < 30
    const inSouth = m[1] < -43 && m[0] > -35 && m[0] < 20
    if (inEast || inNorth) continue
    const g = ground(m[0] * 1.05, m[1] * 1.05)
    if (!inSouth) panel(win, a, b, 0.9, L - 0.9, g + 1.0, g + 9.0, 0.05)
    panel(win, a, b, 0.9, L - 0.9, 11.2, 14.8, 0.05) // the upper concourse band
  }

  // ---- the east entrance block and its blue sign tower ---------------------------------
  const eTop = h(28.8)
  block(grey, roof, EAST, 0, eTop, 0.4)
  block(grey, roof, SE, 0, h(32.4), 0.4)
  block(blue, roof, SIGN, 0, h(37.9), 0.3)
  const face = (r: XY[], top: number, rowsZ: [number, number][], bay = 5.0, keep?: (n: XY, m: XY) => boolean) => {
    for (let i = 0; i < r.length; i++) {
      const a = r[i], b = r[(i + 1) % r.length], L = Math.hypot(b[0] - a[0], b[1] - a[1])
      if (L < 6) continue
      const u: XY = [(b[0] - a[0]) / L, (b[1] - a[1]) / L], n: XY = [u[1], -u[0]]
      const m: XY = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]
      if (keep && !keep(n, m)) continue
      const g = ground(m[0] + n[0] * 3, m[1] + n[1] * 3)
      const k = Math.max(1, Math.round((L - 2) / bay)), w = (L - 2) / k
      for (let q = 0; q < k; q++) for (const [z0, z1] of rowsZ) if (z1 < top - 0.8) panel(win, a, b, 1 + q * w + w * 0.18, 1 + (q + 1) * w - w * 0.18, Math.max(z0, g + 0.3), z1, 0.05)
    }
  }
  face(EAST, eTop, [[1.0, 5.5], [8.0, 12.5], [15.0, 19.0]], 5.0, (n, m) => n[0] > 0.5 && !(m[1] > -22 && m[1] < -3.5))
  face(SE, h(32.4), [[1.0, 5.5], [8.0, 12.5], [15.0, 19.0]], 5.0, (n) => n[1] < -0.5 || n[0] > 0.5)
  // the sign: a red panel high on the blue tower's east face, and a dark entrance at its foot
  panel(neon, [75.6, -21.4], [75.6, -4.2], 3.0, 14.2, h(37.9) - 6.5, h(37.9) - 2.5, 0.06)
  panel(win, [75.6, -21.4], [75.6, -4.2], 2.0, 15.2, ground(78, -12) + 0.2, ground(78, -12) + 5.5, 0.06)

  // ---- the north annex, its sign on the viaduct side -------------------------------------
  const nTop = 24.0
  block(grey, roof, NORTH, 0, nTop, 0.4)
  face(NORTH, nTop, [[1.0, 8.0], [11.0, 18.0]], 6.0, (n) => n[1] > 0.4 || n[0] < -0.5)
  panel(neon, [3.0, 58.4], [-14.5, 57.7], 3.0, 14.5, nTop - 8.0, nTop - 3.5, 0.06)

  // ---- the south entrance canopy ---------------------------------------------------------
  block(grey, roof, SOUTH, 0, h(18.7) - 3, 0.3)
  face(SOUTH, h(18.7) - 3, [[1.0, 8.5]], 5.0, (n) => n[1] < -0.5)

  return [
    { part: grey, material: finish('rogers-panel', 0xc9ccce) as MaterialSpec },
    { part: win, material: PALETTE.window as MaterialSpec },
    { part: roof, material: PALETTE.roof as MaterialSpec },
    { part: dome, material: finish('rogers-dome', 0xe9ecec) as MaterialSpec },
    { part: blue, material: finish('rogers-blue', 0x4f84d2) as MaterialSpec },
    { part: neon, material: finish('neon-rogers-red', 0xd9473f) as MaterialSpec },
  ]
}

if (import.meta.main) {
  const parts = build().filter((x) => x.part.triangles > 0)
  const tris = parts.reduce((s, x) => s + x.part.triangles, 0)
  const glb = writeGlb('Rogers Arena', parts, { frame: 'Y up, -Z north, +X east; metres; ground anchor', anchor: [ANCHOR.lat, ANCHOR.lng], bearing: BEARING })
  if (tris > 5000 || glb.length > 250_000) throw new Error(`budget: ${tris} triangles / ${glb.length} bytes`)
  const out = new URL('../models/van-rogers-arena.glb', import.meta.url).pathname
  await Bun.write(out, glb)
  console.log(`${out}: ${tris} triangles, ${glb.length} bytes`)
}
