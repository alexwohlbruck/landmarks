/**
 * First Presbyterian Church, 40 Church Street, Asheville — original
 * procedural geometry, CC0-1.0, no textures.
 * bun generators/avl-first-presbyterian-church.ts   (writes the low and the detail GLB)
 *
 * Map frame: x, y, z up, metres; catalog bearing 348.6, so the Church Street
 * front faces -x. Anchor = centroid of OSM way/490448531.
 *
 * What makes it recognisable: the square red-brick tower standing forward of
 * the nave, with its tall pointed doorway, traceried round window, corbelled
 * brick arcades and paired belfry windows; the slender green copper spire
 * with four little copper boxes at its feet; the wide gabled Sunday-school
 * front beside it with three round-headed windows under one relieving arch.
 *
 * Evidence
 * - OSM: way/490448531, one outline over the nave, the chapel, the education
 *   buildings and the south hall, which all join above ground.
 * - Lidar: USGS 3DEP NC_Phase5_Buncombe_2017, 0.4 m grid, moved 0.6 m west and
 *   1.4 m north to fit the OSM outline. Heights below are above its ground_min
 *   (661.58 m); y = 0 is BASE, the ground at the foot of the east stair, 9.5 m
 *   below the Church Street lawn (11.2). Measured: every ridge, eave and flat
 *   roof; tower top 31.2; spire to at least 47.4.
 * - Scaled from photos with those heights as the fixed points: openings,
 *   string courses, corbel arcades, the spire's 4.3 m base and its vane.
 * - Colours from the photos, pulled to the palette's lightness.
 *
 * Photos (all evidence)
 *  - First Presbyterian Church, Asheville, NC, Warren LeMay, CC0:
 *    https://commons.wikimedia.org/wiki/File:First_Presbyterian_Church,_Asheville,_NC_(<n>).jpg
 *    n = 31804140127, 31804140217, 31804140267, 31804140347, 31804140417,
 *    31804140537, 45830206055, 45830206205, 45830206355, 45830206455,
 *    45830206555, 46021009214, 46692844462
 *  - First Presbyterian Church Asheville.jpg, Stilfehler, CC BY-SA 4.0
 *    https://commons.wikimedia.org/wiki/File:First_Presbyterian_Church_Asheville.jpg
 *  - Asheville NC 1st Presby PHS1045.jpg, postcard, public domain
 *    https://commons.wikimedia.org/wiki/File:Asheville_NC_1st_Presby_PHS1045.jpg
 *  No aerial (the USGS service was down) and no commercial imagery.
 *
 * Doubts: only the Church Street side is photographed. The transept's round
 * window rests on the postcard; the east side, the flat-roofed blocks and the
 * long south hall are lidar masses, left plain.
 */
import { Part, type V3 } from './mesh'
import { PALETTE, finish } from './palette'
import { archBand, box, disc, face, gabled, head, lancet, lathe, onWall, rect, save, sq, spire, strip, type P2 } from './avl-central-methodist-church'

const ID = 'avl-first-presbyterian-church'
const BASE = 1.8
const W: P2 = [-1, 0], E: P2 = [1, 0], N: P2 = [0, 1], S: P2 = [0, -1]

function build(det: boolean) {
  const m = { brick: new Part(), trim: new Part(), roof: new Part(), patina: new Part(), window: new Part(), door: new Part() }
  const A = det ? 6 : 4, B = BASE
  const both = (f: (s: 1 | -1) => void) => { f(1); f(-1) }
  const band = (x0: number, x1: number, y0: number, y1: number, z: number, h: number, o: number, p = m.brick) => box(p, x0 - o, x1 + o, y0 - o, y1 + o, z, z + h, true)
  /** A flat roof with its brick parapet. */
  const flat = (x0: number, x1: number, y0: number, y1: number, z: number) => { box(m.brick, x0, x1, y0, y1, B, z); if (det) band(x0, x1, y0, y1, z - 0.35, 0.36, 0.1); box(m.roof, x0 + 0.3, x1 - 0.3, y0 + 0.3, y1 - 0.3, z - 0.1, z + 0.05) }
  /** A sash window: stone lintel and sill, a white frame and meeting rail. */
  const sash = (c: P2, n: P2, w: number, z0: number, z1: number, u = 0, lintel = true) => {
    onWall(m.trim, c, n, rect(w + 0.2, z0 - 0.05, z1 + 0.05, u), 0.04); onWall(m.window, c, n, rect(w, z0, z1, u), 0.08)
    if (!det) return
    if (lintel) onWall(m.trim, c, n, rect(w + 0.55, z1 + 0.05, z1 + 0.35, u), 0.12, -0.05)
    onWall(m.trim, c, n, rect(w + 0.45, z0 - 0.22, z0 - 0.04, u), 0.16, -0.05); onWall(m.trim, c, n, rect(w, (z0 + z1) / 2 - 0.05, (z0 + z1) / 2 + 0.05, u), 0.1)
  }
  /** A pointed window with Y tracery in a pale frame under a brick hood. */
  const pointed = (c: P2, n: P2, w: number, z0: number, spring: number, rise: number, u = 0) => {
    archBand(m.brick, c, n, w + 0.24, spring, rise + 0.15, 0.26, 0.16, A, 0, u)
    onWall(m.trim, c, n, lancet(w + 0.24, z0 - 0.1, spring, rise + 0.15, A, u), 0.05); onWall(m.window, c, n, lancet(w, z0, spring, rise, A, u), 0.09)
    strip(m.trim, c, n, [[u, z0], [u, spring + 0.1]], det ? 0.12 : 0.16, 0.12)
    both((s) => strip(m.trim, c, n, [[u, spring + 0.05], [u + s * w * 0.2, spring + rise * 0.42], [u + s * w * 0.22, spring + rise * 0.62]], det ? 0.1 : 0.14, 0.12))
    if (det) { onWall(m.trim, c, n, rect(w + 0.5, z0 - 0.28, z0 - 0.08, u), 0.16, -0.05); onWall(m.trim, c, n, rect(w, spring - 0.05, spring + 0.05, u), 0.12) }
  }
  /** A row of small corbelled arches: a projecting band on pointed hoods. */
  const corbels = (c: P2, n: P2, w: number, z0: number, z1: number, k: number, d: number) => {
    onWall(m.brick, c, n, rect(w, z1 - 0.25, z1), d, -0.05)
    const s = w / k
    // the recesses between them, always in shadow, so they read from the street
    for (let i = 0; i < k; i++) onWall(m.door, c, n, lancet(s * 0.46, z0 + 0.25, z1 - 0.75, 0.32, det ? 3 : 1, -w / 2 + (i + 0.5) * s), 0.05)
    if (!det) return
    for (let i = 0; i <= k; i++) onWall(m.brick, c, n, rect(i % k ? 0.2 : 0.12, z0, z1 - 0.2, -w / 2 + i * s + (i ? (i === k ? -0.06 : 0) : 0.06)), d - 0.03, -0.02)
    for (let i = 0; i < k; i++) both((e) => onWall(m.brick, c, n, [[-w / 2 + (i + 0.5) * s, z1 - 0.2], [-w / 2 + (i + 0.5) * s, z1 - 0.4], [-w / 2 + (i + 0.5 + e / 2) * s, z1 - 0.95], [-w / 2 + (i + 0.5 + e / 2) * s, z1 - 0.2]], d - 0.05, -0.02))
  }

  // ---- the nave, its chancel, the north transept
  const NY: P2 = [9.9, 24.2], nc = 17.05
  gabled(m.brick, m.roof, m.trim, { x: [-15.9, 11], y: NY, z0: B, eave: 18.5, ridge: 25, axis: 'x', cope: [true, false] })
  gabled(m.brick, m.roof, m.trim, { x: [10.5, 21.7], y: NY, z0: B, eave: 17.8, ridge: 24, axis: 'x', cope: [false, true] })
  gabled(m.brick, m.roof, m.trim, { x: [-3.7, 10.7], y: [18, 27.8], z0: B, eave: 18.4, ridge: 25.3, axis: 'y', cope: [false, true] })
  flat(10.6, 21.7, 23, 27.8, 19.7)
  const TN: P2 = [3.5, 27.92]
  onWall(m.trim, TN, N, disc(1.15, 20.4), 0.05); onWall(m.window, TN, N, disc(0.95, 20.4), 0.09)
  // the shoulder piers of the front, and the corbels under its raking coping
  const FX = -16.02
  box(m.brick, FX, -15.6, NY[0], NY[1], B, 17.65) // the wall below the coping, on the coping's plane
  both((s) => {
    const y = s > 0 ? NY[1] : NY[0]
    box(m.brick, -16.5, -14.9, y - 0.75, y + 0.75, B, 19.9); band(-16.5, -14.9, y - 0.75, y + 0.75, 19.6, 0.35, 0.12); band(-16.5, -14.9, y - 0.75, y + 0.75, 19.95, 0.18, 0.2, m.trim)
    box(m.brick, -16.9, -14.6, y - 0.95, y + 0.95, B, 14.4); box(m.trim, -16.9, -14.6, y - 0.95, y + 0.95, 14.4, 14.55)
    const u = -s * 4.9 // onWall's u runs to the south on this front
    const slope = (25 - 18.5) / (NY[1] - nc), zc = (a: number) => 25 + 0.45 - a * slope
    onWall(m.brick, [FX, nc], W, [[-s * 3, zc(3) - 0.75], [-s * 6.7, zc(6.7) - 0.75], [-s * 6.7, zc(6.7)], [-s * 3, zc(3)]], 0.22, 0)
    if (det) for (let i = 0; i < 6; i++) { const a = 3.35 + i * 0.62; onWall(m.brick, [FX, nc], W, rect(0.24, zc(a) - 1.45, zc(a) - 0.6, -s * a), 0.18, 0) }
    pointed([FX, nc], W, 1.25, 14.7, 16.2, 1.05, u)
    archBand(m.brick, [FX, nc], W, 1.5, 12.9, 0.75, 0.26, 0.14, det ? 5 : 3, 0, u); onWall(m.brick, [FX, nc], W, rect(0.26, 12.4, 12.9, u - 0.88), 0.14, 0); onWall(m.brick, [FX, nc], W, rect(0.26, 12.4, 12.9, u + 0.88), 0.14, 0)
  })
  for (const x of [-12.6, -8.4]) { // relieving arches along the north wall, over the cloister's roof
    archBand(m.brick, [x, NY[1]], N, 2.6, 16.2, 1.3, 0.3, 0.14, A); onWall(m.window, [x, NY[1]], N, head(2.2, 16.25, 1.1, A), 0.05)
  }

  // ---- the tower: offset corner buttresses, four stages
  const TC: P2 = [-17.95, 16.98], T = 3
  box(m.brick, TC[0] - T + 0.3, TC[0] + T, TC[1] - T + 0.3, TC[1] + T - 0.3, B, 30)
  for (const i of [-1, 1]) for (const j of [-1, 1]) { // corner piers, each stage a little thinner
    const x = TC[0] + i * T, y = TC[1] + j * T, pier = (o: number, w: number, z0: number, z1: number) => box(m.brick, x + i * o, x - i * w, y + j * o, y - j * w, z0, z1)
    pier(0.18, 1.35, B, 17.7); pier(0.05, 1.3, 17.7, 23.1); pier(-0.05, 1.2, 23.1, 29.5)
    if (det) { if (i < 0) box(m.trim, x + i * 0.24, x - i * 1.36, y + j * 0.24, y - j * 1.36, 17.7, 17.86); box(m.brick, x + i * 0.16, x - i * 1.3, y + j * 0.16, y - j * 1.3, 26.3, 26.5) }
    if (i < 0) box(m.trim, x + i * 0.26, x - i * 1.4, y + j * 0.26, y - j * 1.4, 10.4, 12)
  }
  band(TC[0] - T, TC[0] + T, TC[1] - T, TC[1] + T, 22.75, 0.45, 0.16)
  if (det) band(TC[0] - T, TC[0] + T, TC[1] - T, TC[1] + T, 22.35, 0.2, 0.08)
  band(TC[0] - T, TC[0] + T, TC[1] - T, TC[1] + T, 29.5, 0.5, 0.04); band(TC[0] - T, TC[0] + T, TC[1] - T, TC[1] + T, 30, 0.5, 0.13); band(TC[0] - T, TC[0] + T, TC[1] - T, TC[1] + T, 30.5, 0.5, 0.23)
  band(TC[0] - T, TC[0] + T, TC[1] - T, TC[1] + T, 31, 0.22, 0.34, m.roof)
  for (const d of [W, N, S, E]) {
    const o = d === E ? T : T - 0.3, c: P2 = [TC[0] + d[0] * o, TC[1] + d[1] * o]
    // belfry pairs: pale tracery, slate-dark louvres (not glazed, so unlit)
    for (const u of [-0.88, 0.88]) {
      archBand(m.brick, c, d, 1.2, 26, 1, 0.24, 0.17, A, 0, u)
      onWall(m.trim, c, d, lancet(1.2, 23.3, 26, 1, A, u), 0.05)
      both((s) => onWall(m.roof, c, d, lancet(0.4, 23.45, 25.6, 0.35, 2, u + s * 0.26), 0.09)); onWall(m.roof, c, d, disc(0.23, 26.35, det ? 10 : 6, u), 0.09)
      if (det) for (let z = 23.8; z < 25.6; z += 0.42) both((s) => onWall(m.trim, c, d, rect(0.4, z, z + 0.1, u + s * 0.26), 0.12))
    }
    corbels(c, d, 3.6, 27.9, 29.4, 6, 0.24)
    if (d === E) continue // the nave
    corbels(c, d, 3.5, 20.3, 22.3, 5, 0.26)
    if (d === W) continue
    archBand(m.brick, c, d, 1.9, 14.4, 1.5, 0.3, 0.16, A); both((s) => onWall(m.brick, c, d, rect(0.3, 13.6, 14.4, s * 1.1), 0.16, 0))
  }
  // the front of the tower: round window over the great door
  const DC: P2 = [TC[0] - T + 0.3, TC[1]]
  onWall(m.brick, DC, W, disc(1.62, 18.55, det ? 24 : 14), 0.16, 0)
  onWall(m.trim, DC, W, disc(1.36, 18.55, det ? 24 : 14), 0.2); onWall(m.window, DC, W, disc(1.16, 18.55, det ? 24 : 14), 0.23)
  const star = (k: number, r: number): P2 => { const t = Math.PI / 2 + (k * Math.PI) / 3; return [r * Math.cos(t), 18.55 + r * Math.sin(t)] }
  for (let k = 0; k < 6; k++) { // six petals round a middle foil, as two crossed triangles of stone
    strip(m.trim, DC, W, [star(k, 1.18), star(k + 2, 1.18)], det ? 0.12 : 0.16, 0.26)
  }
  onWall(m.trim, DC, W, disc(0.36, 18.55, 8), 0.27); onWall(m.window, DC, W, disc(0.24, 18.55, 8), 0.3)
  onWall(m.brick, DC, W, rect(3.4, 16.85, 17.1), 0.2, 0)
  archBand(m.brick, DC, W, 2.7, 14.3, 2.05, 0.36, 0.26, A)
  onWall(m.trim, DC, W, lancet(2.7, 11.2, 14.3, 2.05, A), 0.05); onWall(m.window, DC, W, lancet(2.4, 14.45, 14.5, 1.75, A), 0.09); onWall(m.door, DC, W, rect(2.4, 11.2, 14.2), 0.09)
  onWall(m.door, DC, W, rect(2.5, 14.15, 14.45), 0.18, 0)
  if (det) {
    onWall(m.trim, DC, W, rect(0.05, 11.3, 14.15), 0.11)
    for (const u of [-0.6, 0, 0.6]) strip(m.door, DC, W, [[u, 14.45], [u, u ? 15.55 : 16.1]], 0.12, 0.13)
  }
  // the spire: a tall eight-sided pyramid with ribs, broad on the four faces
  const oct = (r: number, k: number): P2[] => [[r, -k], [r, k], [k, r], [-k, r], [-r, k], [-r, -k], [-k, -r], [k, -r]].map(([x, y]) => [TC[0] + x, TC[1] + y] as P2)
  spire(m.patina, oct(2.15, 1.05), 31.2, TC, 47.3)
  if (det) for (const [x, y] of [...oct(2.15, 1.05), ...oct(2.15, 0)]) { // the standing seams
    const a: V3 = [x, y, 31.2], top: V3 = [TC[0] + (x - TC[0]) * 0.02, TC[1] + (y - TC[1]) * 0.02, 47], l = Math.hypot(x - TC[0], y - TC[1]), nx = (x - TC[0]) / l, ny = (y - TC[1]) / l
    for (const s of [-1, 1]) face(m.patina, [[a[0] + nx * 0.07, a[1] + ny * 0.07, a[2]], [top[0] + nx * 0.04, top[1] + ny * 0.04, top[2]], [top[0] - ny * 0.04 * s, top[1] + nx * 0.04 * s, top[2]], [a[0] - ny * 0.09 * s, a[1] + nx * 0.09 * s, a[2]]], [nx - ny * s, ny + nx * s, 0.1])
  }
  for (const i of [-1, 1]) for (const j of [-1, 1]) { // the four copper boxes and their little vanes
    const x = TC[0] + i * 2.75, y = TC[1] + j * 2.75
    box(m.patina, x - 0.33, x + 0.33, y - 0.33, y + 0.33, 31.2, 32.1); spire(m.patina, sq([x, y], 0.44), 32.1, [x, y], 32.7)
    box(m.patina, x - 0.05, x + 0.05, y - 0.05, y + 0.05, 32.5, 33.5)
    if (det) { box(m.patina, x - 0.32, x + 0.32, y - 0.04, y + 0.04, 33, 33.1, true); box(m.patina, x - 0.04, x + 0.04, y - 0.32, y + 0.32, 33, 33.1, true) }
  }
  box(m.patina, TC[0] - 0.08, TC[0] + 0.08, TC[1] - 0.08, TC[1] + 0.08, 46.8, 49.3)
  if (det) lathe(m.patina, TC[0], TC[1], [[0, 47.3], [0.2, 47.5], [0, 47.7]], 8)
  for (const [x, y] of [[0.55, 0.07], [0.07, 0.55]]) box(m.patina, TC[0] - x, TC[0] + x, TC[1] - y, TC[1] + y, 48.1, 48.25, true)
  onWall(m.patina, [TC[0], TC[1]], W, [[-0.7, 48.75], [0.3, 48.75], [0.85, 48.95], [0.3, 49.15], [-0.7, 49.15]], 0.06, -0.06); onWall(m.patina, [TC[0], TC[1]], E, [[-0.7, 48.75], [0.3, 48.75], [0.85, 48.95], [0.3, 49.15], [-0.7, 49.15]].map(([u, z]) => [-u, z] as P2), 0.06, -0.06)

  // ---- the chapel to the north, and the cloister joining it to the nave
  const HC: P2 = [-15.52, 35.35]
  gabled(m.brick, m.roof, m.trim, { x: [-15, 9.4], y: [30.7, 40], z0: B, eave: 15.4, ridge: 20.6, axis: 'x', cope: [false, true] })
  // its front: a steep parapet gable between low sloping shoulders
  onWall(m.brick, [-15, 35.35], W, [[-3.2, B], [3.2, B], [3.2, 17.6], [0, 21.5], [-3.2, 17.6]], 0.4, -0.3)
  both((s) => { strip(m.trim, HC, W, [[s * 3.35, 17.55], [0, 21.62]], 0.26, 0.06, -0.62); box(m.brick, -15.55, -14.9, 35.35 + s * 2.9, 35.35 + s * 3.5, B, 17.7); box(m.trim, -15.62, -14.85, 35.35 + s * 2.85, 35.35 + s * 3.55, 17.7, 17.85) })
  const hw = [HC[0] + 0.1, HC[1]] as P2
  archBand(m.brick, hw, W, 1.9, 15.6, 1.55, 0.24, 0.16, A)
  onWall(m.trim, hw, W, lancet(1.9, 13.7, 15.6, 1.55, A), 0.05); onWall(m.window, hw, W, lancet(1.6, 14, 15.6, 1.32, A), 0.09)
  strip(m.trim, hw, W, [[0, 14], [0, 15.6]], 0.14, 0.12); onWall(m.trim, hw, W, rect(1.6, 15.5, 15.65), 0.12)
  both((s) => strip(m.trim, hw, W, [[s * 0.38, 15.6], [s * 0.3, 16.5]], 0.11, 0.12))
  onWall(m.door, hw, W, rect(1.9, 11.3, 13.5), 0.06); if (det) onWall(m.trim, hw, W, rect(0.05, 11.3, 13.5), 0.08)
  gabled(m.brick, m.roof, m.trim, { x: [-14.7, -8.3], y: [24, 31.5], z0: B, eave: 13.4, ridge: 16, axis: 'y' })
  onWall(m.trim, [-14.7, 27.6], W, rect(6.4, 13, 13.4), 0.08, -0.05)
  for (const y of [25.6, 27.6, 29.6]) { onWall(m.trim, [-14.7, y], W, lancet(1, 11.6, 12, 0.75, 3), 0.04); onWall(m.window, [-14.7, y], W, lancet(0.8, 11.7, 12, 0.62, 3), 0.08); if (det) archBand(m.brick, [-14.7, y], W, 1, 12, 0.75, 0.2, 0.12, 4) }

  // ---- the Sunday school: the gabled front and the two hipped entrance links
  gabled(m.brick, m.roof, m.trim, { x: [-20.7, 1.5], y: [-6.8, 6], z0: B, eave: 17.7, ridge: 23.4, axis: 'x', cope: [true, false] })
  const GY = -0.4, G: P2 = [-20.7, GY], GG: P2 = [-20.82, GY]
  onWall(m.brick, G, W, rect(12.9, 15.45, 15.7), 0.2, -0.05)
  box(m.brick, -20.82, -20.4, -6.8, 6, 15.6, 16.85) // the upper storey, on the coping's plane
  for (const u of [-4.7, 4.7]) { sash(GG, W, 1.1, 16.1, 17.9, u); sash(G, W, 1.15, 12.2, 14.4, u) }
  for (const u of [-1.45, 0, 1.45]) {
    if (det) archBand(m.brick, GG, W, 1.18, 17.5, 0.59, 0.2, 0.14, 4, 0, u)
    onWall(m.trim, GG, W, lancet(1.18, 15.95, 17.5, 0.59, det ? 4 : 3, u), 0.05); onWall(m.window, GG, W, lancet(0.96, 16.05, 17.5, 0.48, det ? 4 : 3, u), 0.09)
    if (det) onWall(m.trim, GG, W, rect(1, 17.4, 17.5, u), 0.11)
    sash(G, W, 1.15, 12.2, 14.4, u, false)
  }
  onWall(m.trim, GG, W, rect(4.6, 15.72, 15.92), 0.16, -0.05); onWall(m.trim, G, W, rect(4.6, 14.45, 14.8), 0.14, -0.05)
  archBand(m.brick, GG, W, 4.7, 17.95, 2.35, 0.34, 0.2, A + 1)
  onWall(m.trim, GG, W, rect(0.75, 21, 21.95), 0.05); onWall(m.window, GG, W, rect(0.5, 21.1, 21.8), 0.09)
  for (const u of [-6.15, -2.75, 2.75, 6.15]) { box(m.brick, -21.45, -20.6, GY - u - 0.32, GY - u + 0.32, B, 13.3); spireBox(-21.45, -20.7, GY - u - 0.36, GY - u + 0.36, 13.3, 14.1) }
  /** A buttress's sloping stone cap. */
  function spireBox(x0: number, x1: number, y0: number, y1: number, z0: number, z1: number) {
    face(m.roof, [[x0 - 0.05, y0, z0], [x0 - 0.05, y1, z0], [x1, y1, z1], [x1, y0, z1]], [-(z1 - z0), 0, x1 - x0])
    for (const [y, s] of [[y0, -1], [y1, 1]]) face(m.roof, [[x0 - 0.05, y, z0], [x1, y, z0], [x1, y, z1]], [0, s, 0])
  }
  box(m.brick, -18.9, -17.8, -2.6, -1.5, 18, 23.6); band(-18.9, -17.8, -2.6, -1.5, 23.3, 0.35, 0.1) // chimneys
  box(m.brick, -4.5, -2.3, 8, 10.4, 17, 27); band(-4.5, -2.3, 8, 10.4, 26.5, 0.4, 0.14)
  // links: a pointed door below a pair of leaded lights
  for (const [y0, y1, d] of [[5.4, 11.4, 8.4], [-12.2, -6.4, -9.5]]) {
    gabled(m.brick, m.roof, m.trim, { x: [-18.4, -9.5], y: [y0, y1], z0: B, eave: 17.3, ridge: 19.4, axis: 'x', hip: [2.9, 0], over: 0.6 })
    const c: P2 = [-18.4, d]
    for (const u of [-0.62, 0.62]) sash(c, W, 0.95, 15.6, 16.8, u, false)
    if (det) onWall(m.trim, c, W, rect(2.7, 16.85, 17.1), 0.12, -0.05)
    archBand(m.brick, c, W, 2, 13, 1.45, 0.34, 0.12, A); onWall(m.door, c, W, lancet(2, 11.1, 13, 1.45, A), 0.06)
    if (det) { onWall(m.trim, c, W, rect(0.05, 11.2, 13), 0.08); onWall(m.trim, c, W, rect(2, 12.95, 13.03), 0.08) }
  }

  // ---- flat roofs behind, the corridor and the stair by the car park
  flat(-15.5, 2, 4.5, 11, 18.4); flat(-10, 1.8, -12.1, -5.5, 18.9)
  flat(1.6, 10.6, -9.5, 11, 19.4); flat(10.4, 21.8, 0.6, 11, 19.7); flat(10.4, 21.8, -10, 0.7, 18.4)
  flat(4.6, 30.2, -13.7, -9.4, 18.6); flat(29.8, 34, -16.3, -5.7, 19.4); flat(21.6, 27.5, -9.6, 4.7, 11.4)

  // ---- the long south hall
  gabled(m.brick, m.roof, m.trim, { x: [-14.3, -0.6], y: [-19.5, -11], z0: B, eave: 17.6, ridge: 22.1, axis: 'y' })
  gabled(m.brick, m.roof, m.trim, { x: [-18.9, 0.4], y: [-48.4, -18.4], z0: B, eave: 17.7, ridge: 24.8, axis: 'y', cope: [true, true] })
  gabled(m.brick, m.roof, m.trim, { x: [-12.4, -5.8], y: [-50.8, -48], z0: B, eave: 17.6, ridge: 20.2, axis: 'y', cope: [true, false] })
  return m
}

if (import.meta.main)
  for (const det of [false, true]) {
    const m = build(det)
    await save(ID, 'First Presbyterian Church', det, [
      { part: m.brick, material: finish('presbyterian-brick', 0xb8705a) },
      { part: m.trim, material: finish('sandstone', 0xe2d5c0) },
      { part: m.roof, material: finish('slate', 0x7d8791) },
      { part: m.patina, material: finish('spire-patina', 0x9dc9b8) },
      { part: m.window, material: PALETTE.window },
      { part: m.door, material: finish('door-oak', 0x6f564a) },
    ], BASE, { anchor: [35.5934609, -82.5528022], bearing: 348.6, height: 47.5 })
  }
