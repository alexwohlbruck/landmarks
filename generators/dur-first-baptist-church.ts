/**
 * First Baptist Church, 414 Cleveland Street, Durham, NC (Reuben H. Hunt, 1927;
 * Education Building 1962; stair tower 1997), a contributing building of the
 * Downtown Durham Historic District: procedural, CC0-1.0, no textures.
 *   bun generators/dur-first-baptist-church.ts
 *
 * Frame: x along the nave, away from Cleveland Street, y to its left, z up,
 * metres, turned 24.63 degrees; the origin is the area centroid of OSM
 * way/34415878. Heights are written above the portico floor and stored 6.3 m
 * higher: the ground falls about 4 m from the street to the back.
 *
 * Identity: a temple front of eight unfluted Ionic columns under a plain stone
 * pediment, FIRST BAPTIST CHURCH cut in the frieze; buff brick; three white
 * doors and five windows behind the columns; tall windows between pilasters
 * down both sides; green tile roofs, hipped over the rear wing.
 *
 * The name is lettered from the photo in its own Roman capitals, thick and thin
 * strokes and serifs, in the detail model only: it is 0.62 m high, under two
 * pixels at 200 px. This goes past STYLE.md, "Famous signs", at the owner's wish.
 *
 * Heights: no lidar covers Durham and no published height was found. All come
 * from two cameras solved together on shared points, the pediment's width held
 * to the aerial. Brick courses in the solved photo come out at 0.069 m, the
 * standard size, so the scale is good to about 3%.
 * - columns 8.65, frieze to 10.0, cornice 10.5, pediment 15.3 (both photos;
 *   0.3 m); street 1.6 below the floor, the court 2.4 to 3.4 below it
 * - rear wing eave 10.2 and deck 13.0, Education Building 11.5 (one photo; 0.6 m)
 * Plan: NC OneMap orthophotos; the OSM outline agrees to about a metre.
 * Estimated: the stair tower (11.6) and its entrance, the porte-cochere and the
 * canopy on the drive, the chimney; the Education Building's seven bays (one is
 * photographed, the Register describes the rest); the last two of six window
 * bays on the side, behind a tree (the Register counts seven bays in all).
 * Doubts: no photo shows the north, east or south sides. The north flank mirrors
 * the south one, as the Register describes both alike; the rest is left plain.
 * Left out: stained-glass patterns, wall lanterns, stair rails, planters and
 * their lamp posts, the plaques.
 *
 * Sources
 * - OSM (ODbL): way/34415878
 * - Street front (camera fit): Warren LeMay, CC0-1.0
 *   https://commons.wikimedia.org/wiki/File:First_Baptist_Church,_Durham,_NC_(49161343276).jpg
 * - From the south-west, with the rear wing (camera fit): Maria Miracoli, CC-BY-SA-4.0
 *   https://commons.wikimedia.org/wiki/File:First_Baptist_Church,_Durham_NC.jpg
 * - Columns and frieze close up: Warren LeMay, CC0-1.0
 *   https://commons.wikimedia.org/wiki/File:First_Baptist_Church,_Durham,_NC_(49160861208).jpg
 * - Downtown Durham Historic District Additional Documentation (National Register, 2012): Cynthia de Miranda, Public record, cited for facts
 *   https://files.nc.gov/ncdcr/nr/DH1692ad.pdf
 * - Open Durham: First Baptist Church (1927): Open Durham, Cited for facts
 *   https://www.opendurham.org/buildings/first-baptist-church-1927
 * - Wikipedia: R. H. Hunt: CC-BY-SA-4.0
 *   https://en.wikipedia.org/wiki/R._H._Hunt
 * - NC OneMap orthophoto, Orthoimagery_Latest: NC OneMap, NC OneMap terms: free and unrestricted use
 *   https://services.nconemap.gov/secure/rest/services/Imagery/Orthoimagery_Latest/ImageServer
 * - NC OneMap orthophoto, Orthoimagery_2016_2019: NC OneMap, NC OneMap terms: free and unrestricted use
 *   https://services.nconemap.gov/secure/rest/services/Imagery/Orthoimagery_2016_2019/ImageServer
 */
import { finish, PALETTE } from './palette'
import { lerp, type V3 } from './mesh'
import { Pen, type Pt } from './lettering'
import { bars, beam, block, box, emit, pane, poly, sheet, Sunk, surround, undersides, Wall, type Open, type P2 } from './dur-duke-memorial-church'

/** The height datum (the portico's floor) above the model's base. */
const G = -6.3
const LOW = G
/** The church's axis. */
const A = 12.35

/** Roman capitals on a cap height of 1: advance, strokes (thick, thin) and serifs as [middle, height, half width]. */
const CAPS: Record<string, [number, Pt[][], Pt[][], [number, number, number][]]> = {
  A: [0.86, [[[0.4, 1], [0.76, 0]]], [[[0.4, 1], [0.08, 0]], [[0.2, 0.36], [0.62, 0.36]]], [[0.08, 0, 0.12], [0.76, 0, 0.14]]],
  B: [0.72, [[[0.12, 0], [0.12, 1]], new Pen().moveTo([0.34, 1]).cubicTo([0.62, 1], [0.62, 0.54], [0.34, 0.54], 5).paths[0], new Pen().moveTo([0.36, 0.54]).cubicTo([0.72, 0.54], [0.72, 0], [0.36, 0], 5).paths[0]], [[[0.02, 1], [0.34, 1]], [[0.12, 0.54], [0.36, 0.54]], [[0.02, 0], [0.36, 0]]], []],
  C: [0.94, [new Pen().moveTo([0.82, 0.84]).cubicTo([0.56, 1.1], [0.06, 1.06], [0.06, 0.5], 6).cubicTo([0.06, -0.06], [0.56, -0.1], [0.84, 0.18], 6).paths[0]], [[[0.82, 0.76], [0.82, 1]]], []],
  F: [0.62, [[[0.14, 0], [0.14, 1]]], [[[0.03, 1], [0.56, 1]], [[0.56, 1], [0.56, 0.84]], [[0.14, 0.52], [0.44, 0.52]]], [[0.14, 0, 0.12]]],
  H: [0.9, [[[0.14, 0], [0.14, 1]], [[0.74, 0], [0.74, 1]]], [[[0.14, 0.52], [0.74, 0.52]]], [[0.14, 0, 0.12], [0.14, 1, 0.12], [0.74, 0, 0.12], [0.74, 1, 0.12]]],
  I: [0.36, [[[0.16, 0], [0.16, 1]]], [], [[0.16, 0, 0.12], [0.16, 1, 0.12]]],
  P: [0.66, [[[0.12, 0], [0.12, 1]], new Pen().moveTo([0.34, 1]).cubicTo([0.68, 1], [0.68, 0.46], [0.34, 0.46], 6).paths[0]], [[[0.02, 1], [0.34, 1]], [[0.12, 0.46], [0.34, 0.46]]], [[0.12, 0, 0.12]]],
  R: [0.82, [[[0.12, 0], [0.12, 1]], new Pen().moveTo([0.34, 1]).cubicTo([0.66, 1], [0.66, 0.5], [0.34, 0.5], 6).paths[0], [[0.36, 0.5], [0.74, 0]]], [[[0.02, 1], [0.34, 1]], [[0.12, 0.5], [0.36, 0.5]]], [[0.12, 0, 0.12], [0.76, 0, 0.08]]],
  S: [0.66, [new Pen().moveTo([0.52, 0.86]).cubicTo([0.36, 1.08], [0.04, 1.02], [0.08, 0.74], 5).cubicTo([0.12, 0.5], [0.56, 0.54], [0.56, 0.26], 5).cubicTo([0.56, -0.06], [0.18, -0.08], [0.06, 0.16], 5).paths[0]], [], []],
  T: [0.8, [[[0.38, 0], [0.38, 1]]], [[[0.02, 1], [0.74, 1]], [[0.03, 1], [0.03, 0.85]], [[0.73, 1], [0.73, 0.85]]], [[0.38, 0, 0.13]]],
  U: [0.88, [new Pen().moveTo([0.14, 1]).lineTo([0.14, 0.34]).cubicTo([0.14, -0.12], [0.72, -0.12], [0.72, 0.34], 6).paths[0]], [[[0.72, 0.34], [0.72, 1]]], [[0.14, 1, 0.12], [0.72, 1, 0.12]]],
}

function build(D: boolean) {
  undersides(D)
  const part = () => new Sunk(G)
  const brick = part(), stone = part(), tile = part(), glass = part(), white = part(), letter = part(), flat = part()
  const up: V3 = [0, 0, 1], down: V3 = [0, 0, -1]
  const rect = (p: typeof brick, x0: number, x1: number, y0: number, y1: number, z: number, h: V3 = up) => poly(p, [[x0, y0, z], [x1, y0, z], [x1, y1, z], [x0, y1, z]], h)
  /** A flat bar in a wall between two points. */
  const bar = (p: typeof brick, w: Wall, a: Pt, b: Pt, t: number, o: number) => {
    const dx = b[0] - a[0], dz = b[1] - a[1], l = Math.hypot(dx, dz) || 1, nx = (-dz / l) * (t / 2), nz = (dx / l) * (t / 2)
    poly(p, [w.at(a[0] + nx, a[1] + nz, o), w.at(b[0] + nx, b[1] + nz, o), w.at(b[0] - nx, b[1] - nz, o), w.at(a[0] - nx, a[1] - nz, o)], w.n)
  }
  const sash = (w: Wall, u: number, hw: number, z0: number, z1: number, t = 0.16) => {
    const o = { u, hw, z0, zs: z1 }
    pane(glass, w, o, 0.05); surround(white, w, o, t, 0.1, z0, D)
    if (D) block(white, w, u - hw - t - 0.1, u + hw + t + 0.1, z0 - 0.2, z0, 0, 0.18), bars(white, w, o, [0], [(z0 + z1) / 2], 0.09, 0.08)
  }

  // ------------------------------------------------------------ the portico: eight Ionic columns under a stone pediment
  const XC = -34.16, XW = -31.4, HE = 11.5, XF = XC - 0.5, F = new Wall([XF, A + HE], [XF, A - HE]), TOP = 8.65
  const sg = D ? 12 : 8
  for (let i = 0; i < 8; i++) {
    const y = A - 11.05 + (22.1 * i) / 7
    const ring = (r: number, z: number): V3[] => Array.from({ length: sg }, (_, k) => [XC + r * Math.cos((2 * Math.PI * k) / sg), y + r * Math.sin((2 * Math.PI * k) / sg), z])
    const sq = (hx: number, hy: number, z0: number, z1: number) => box(stone, XC - hx, XC + hx, y - hy, y + hy, z0, z1, true, z0 > 1)
    if (!D) { stone.loft([ring(0.52, 0), ring(0.44, 8.05)]); sq(0.55, 0.72, 8.0, TOP); continue }
    sq(0.66, 0.66, 0, 0.12)
    stone.loft([[0.65, 0.12], [0.67, 0.22], [0.56, 0.32], [0.51, 0.42], [0.51, 2.6], [0.43, 7.95], [0.48, 8.02], [0.48, 8.45]].map(([r, z]) => ring(r, z)))
    sq(0.54, 0.6, 8.42, TOP)
    for (const s of [-1, 1]) { // the volutes, their scrolls facing the street
      const v = 0.29, k = 10, P = (j: number, x: number): V3 => { const a = (2 * Math.PI * j) / k; return [XC + x, y + s * 0.5 + v * Math.cos(a), 8.22 + v * Math.sin(a)] }
      for (const x of [-0.56, 0.56]) poly(stone, Array.from({ length: k }, (_, j) => P(j, x)), [x, 0, 0])
      for (let j = 0; j < k; j++) { const a = (2 * Math.PI * (j + 0.5)) / k; poly(stone, [P(j, -0.56), P(j + 1, -0.56), P(j + 1, 0.56), P(j, 0.56)], [0, Math.cos(a), Math.sin(a)]) }
    }
  }
  // The entablature runs right round the church: architrave and frieze, a dentil course, then the cornice.
  const XR = -2.3, XK = -35.27, WK = 12.03
  const flank = (s: number, d: number, x0 = XF, x1 = XR) => (s < 0 ? new Wall([x0, A - d], [x1, A - d]) : new Wall([x1, A + d], [x0, A + d]))
  sheet(stone, F, 0, 2 * HE, TOP, 10.05)
  for (const s of [-1, 1]) { const w = flank(s, HE); sheet(stone, w, 0, w.len, TOP, 10.05) }
  rect(stone, XF, XW, A - HE, A + HE, TOP, down)
  block(stone, F, -0.04, 2 * HE + 0.04, 8.95, 9.05, 0, 0.08)
  const ring = (d: number, z: number): V3[] => [[XF - d, A - HE - d, z], [XR, A - HE - d, z], [XR, A + HE + d, z], [XF - d, A + HE + d, z]]
  stone.loft([ring(0, 9.95), ring(0.2, 10.0), ring(0.24, 10.14), ring(0.48, 10.18), ring(0.53, 10.5)])
  if (D) {
    const teeth = (w: Wall, a: number, b: number) => { const k = Math.round((b - a) / 0.42); for (let i = 0; i < k; i++) { const u = lerp(a, b, (i + 0.5) / k); block(stone, w, u - 0.11, u + 0.11, 10.0, 10.16, 0.2, 0.36, 0, false) } }
    teeth(F, 0, 2 * HE); for (const s of [-1, 1]) { const w = flank(s, HE); teeth(w, 0, w.len) }
  }
  // pediment: the field, the raking cornices, the ledge below them
  const K = new Wall([XK, A + WK], [XK, A - WK]), APEX = 15.3, EV = 10.5
  poly(stone, [[XF, A + HE, 10.45], [XF, A - HE, 10.45], [XF, A, 14.85]], F.n)
  poly(stone, [[XK, A + WK, EV], [XK, A - WK, EV], [XF, A - WK, EV], [XF, A + WK, EV]], up)
  for (const [u0, u1] of [[0, WK], [WK, 2 * WK]]) {
    const z = (u: number) => APEX - (Math.abs(u - WK) / WK) * (APEX - EV)
    beam(stone, K.at(u0, z(u0) - 0.5, 0), K.at(u1, z(u1) - 0.5, 0), [1, 0, 0], 0.72, 0.58)
    if (D) for (let i = 1; i < 27; i++) { const u = lerp(u0, u1, i / 27), v = z(u) - 0.75; if (v > 10.85) block(stone, F, u - WK + HE - 0.11, u - WK + HE + 0.11, v, v + 0.22, 0, 0.16, 0, false) }
  }
  // the name cut in the frieze, set out word by word from the photo
  if (D) for (const [word, a, b] of [['FIRST', 6.72, 9.42], ['BAPTIST', 10.25, 14.16], ['CHURCH', 14.98, 19.28]] as const) {
    const gap = 0.12, total = [...word].reduce((t, c) => t + CAPS[c][0] + gap, -gap), h = 0.62, z = 9.11, sx = (b - a) / total
    let x = a - (13 - HE)
    for (const c of word) {
      const [adv, thick, thin, ser] = CAPS[c]
      const put = (paths: Pt[][], t: number) => { for (const q of paths) for (let i = 0; i + 1 < q.length; i++) bar(letter, F, [x + q[i][0] * sx, z + q[i][1] * h], [x + q[i + 1][0] * sx, z + q[i + 1][1] * h], t, 0.03) }
      put(thick, 0.095); put(thin, 0.055)
      for (const [m, v, r] of ser) bar(letter, F, [x + (m - r) * sx, z + v * h], [x + (m + r) * sx, z + v * h], 0.05, 0.034)
      x += (adv + gap) * sx
    }
  }
  // ------------------------------------------------------------ the wall behind the columns: three doors, five windows
  const W0 = 11.4, f = new Wall([XW, A + W0], [XW, A - W0]), c = W0
  sheet(brick, f, 0, 2 * c, LOW, 9.9)
  for (const s of [-1, 1]) for (const u of D ? [11.0, 8.3] : [11.0]) { block(brick, f, c + s * u - 0.38, c + s * u + 0.38, 0, 7.7, 0, 0.16, 0, false); block(stone, f, c + s * u - 0.42, c + s * u + 0.42, 7.7, 8.4, 0, 0.24) }
  for (const k of [-2, -1, 0, 1, 2]) {
    const o = { u: c + k * 2.98, hw: 0.5, z0: 5.55, zs: 7.9 }
    pane(glass, f, o); surround(stone, f, o, 0.24, 0.1, o.z0, D)
    if (D) block(stone, f, o.u - 0.95, o.u + 0.95, 5.3, 5.55, 0, 0.22), bars(white, f, o, [], [6.7], 0.09, 0.09)
  }
  for (const k of [-1, 0, 1]) {
    const u = c + k * 2.98, o = { u, hw: 0.88, z0: 0, zs: 2.9 }
    pane(white, f, o, 0.06); pane(glass, f, { u, hw: 0.88, z0: 2.95, zs: 3.4 }, 0.07)
    surround(stone, f, { ...o, zs: 3.4 }, 0.26, 0.14, 0, D)
    block(stone, f, u - 1.4, u + 1.4, 3.65, 4.0, 0, 0.42)
    if (!k) { poly(stone, [f.at(u - 1.4, 4.0, 0.42), f.at(u + 1.4, 4.0, 0.42), f.at(u, 4.62, 0.42)], f.n); for (const s of [-1, 1]) poly(stone, [f.at(u + s * 1.4, 4.0, 0.42), f.at(u, 4.62, 0.42), f.at(u, 4.62, 0), f.at(u + s * 1.4, 4.0, 0)], [0, -s * 0.5, 1]) }
    if (D) { bars(white, f, { u, hw: 0.88, z0: 2.95, zs: 3.4 }, [-0.44, 0, 0.44], [], 0.06, 0.09); bar(letter, f, [u, 0.05], [u, 2.85], 0.04, 0.07); for (const x of [-0.6, -0.22, 0.22, 0.6]) pane(glass, f, { u: u + x, hw: 0.1, z0: 1.5, zs: 1.75 }, 0.08) }
  }
  // platform, steps and the brick blocks beside them
  box(brick, -35.05, XW, A - 12, A + 12, LOW, -0.3, false); box(stone, -35.15, XW, A - 12.1, A + 12.1, -0.32, 0)
  const ST = new Wall([-35.05, A + 9.4], [-35.05, A - 9.4]), n = D ? 9 : 4
  for (let i = 0; i < n; i++) block(stone, ST, 0, 18.8, LOW, -((i + 1) * 1.6) / (n + 1), 0, 0.35 + (i * 2.7) / (n - 1), 0, false)
  for (const s of [-1, 1]) { box(brick, -37.7, -35.0, A + s * 10.75 - 1.35, A + s * 10.75 + 1.35, LOW, -0.35, false); box(stone, -37.8, -35.0, A + s * 10.75 - 1.45, A + s * 10.75 + 1.45, -0.37, -0.03) }

  // ------------------------------------------------------------ the flanks: seven bays between pilasters
  const bays = [-25.65, -21.75, -17.85, -13.95, -10.05, -6.15]
  for (const s of [-1, 1]) {
    const w = flank(s, W0, XW), at = (x: number) => (s < 0 ? x - XW : XR - x)
    sheet(brick, w, 0, w.len, LOW, 9.9)
    block(stone, w, 0, w.len, -0.35, -0.05, 0, 0.12)
    for (const x of bays) {
      const o: Open = { u: at(x), hw: 1.13, z0: 0.65, zs: 7.75 }
      pane(glass, w, o); surround(white, w, o, 0.12, 0.09, o.z0, false)
      bars(white, w, o, D ? [-0.42, 0.42] : [], D ? [1.65, 2.7, 3.7, 4.75, 5.75, 6.8] : [3.0, 5.4], D ? 0.09 : 0.16)
      block(stone, w, o.u - 1.3, o.u + 1.3, 0.4, 0.65, 0, 0.2)
      if (D) sash(w, o.u, 0.75, -3.0, -1.3, 0.1)
    }
    for (const x of [-31.05, -27.7, -23.7, -19.8, -15.9, -12.0, -8.1, -4.2]) {
      const u = at(x), h = 0.3
      block(brick, w, u - h, u + h, 0.2, 8.0, 0, 0.26, 0, false); block(stone, w, u - h - 0.08, u + h + 0.08, 7.95, TOP, 0, 0.34); block(stone, w, u - h - 0.08, u + h + 0.08, -0.05, 0.3, 0, 0.36, 0.08)
    }
    // the narrow stair bay, and its door at pavement level
    for (const [z0, z1] of [[5.9, 7.9], [2.7, 5.2]]) { const o = { u: at(-29.4), hw: 0.36, z0, zs: z1 }; pane(glass, w, o); surround(stone, w, o, 0.16, 0.09, z0, D) }
    const u = at(-29.0)
    block(stone, w, u - 1.1, u + 1.1, LOW, 1.35, 0, 0.5, 0, false); block(stone, w, u - 1.35, u + 1.35, 1.3, 1.75, 0, 0.75)
    pane(white, w, { u, hw: 0.62, z0: -2.2, zs: 0.7 }, 0.53)
  }
  // the green roof, running back into the hipped rear wing
  const RZ = APEX, XE = 5.3
  for (const s of [-1, 1]) {
    const e = A + s * WK, w = flank(s, WK, XF + 0.1)
    poly(tile, [[XF + 0.1, A, RZ], [XE, A, RZ], [XE, e, EV], [XF + 0.1, e, EV]], [0, s, 2])
    poly(stone, [w.at(0, EV), w.at(w.len, EV), w.at(w.len, EV - 0.3), w.at(0, EV - 0.3)], w.n)
  }

  poly(brick, [[XE, A - WK, EV], [XE, A + WK, EV], [XE, A, RZ]], [1, 0, 0])

  // ------------------------------------------------------------ the rear: two hipped blocks either side of a court
  const hipped = (x0: number, x1: number, y0: number, y1: number, dx0: number, dx1: number, dy0: number, dy1: number) => {
    box(brick, x0, x1, y0, y1, LOW, 9.6, false)
    box(white, x0 - 0.12, x1 + 0.12, y0 - 0.12, y1 + 0.12, 9.5, 10.1, false, D)
    box(white, x0 - 0.45, x1 + 0.45, y0 - 0.45, y1 + 0.45, 10.0, 10.25, false, true)
    const r = (a: number, b: number, d: number, e: number, z: number): V3[] => [[a, d, z], [b, d, z], [b, e, z], [a, e, z]]
    tile.loft([r(x0 - 0.45, x1 + 0.45, y0 - 0.45, y1 + 0.45, 10.25), r(dx0, dx1, dy0, dy1, 13.0)])
    box(flat, dx0, dx1, dy0, dy1, 12.98, 13.12)
  }
  hipped(XR, 22.2, 10.4, 26.7, 4.2, 18.2, 14.3, 21.8)
  hipped(XR, 22.2, -9.9, 5.6, 4.2, 18.2, -6.6, 0.7)
  box(brick, 4, 7.6, 5.0, 11.0, LOW, 12.3, false); box(white, 5.2, 7.7, 4.0, 12.5, 12.25, 12.6); box(flat, 5.3, 7.6, 4.1, 12.4, 12.55, 12.62)
  box(brick, 7.8, 9.2, 6.8, 8.2, LOW, 15.2, false); box(stone, 7.7, 9.3, 6.7, 8.3, 15.15, 15.45, true, true)
  const wc = new Wall([XR, 0.9], [XR, -9.9])
  for (const [z0, z1] of [[6.95, 9.05], [3.4, 5.4], [-0.35, 1.75], [-3.2, -1.65]]) for (const y of [-1.05, -4.4, -7.8]) if (z0 > -3 || y > -2) sash(wc, 0.9 - y, y < -4 && y > -5 ? 0.95 : 0.55, z0, z1)
  { // the court door in its stone frame
    const o = { u: 5.6, hw: 1.2, z0: -3.4, zs: -1.4 }
    pane(glass, wc, o, 0.2); surround(stone, wc, o, 0.4, 0.3, -3.6, true); block(stone, wc, 3.8, 7.4, -1.0, -0.65, 0, 0.5)
  }

  // the Education Building, 1962: flat roof, windows in tall stone strips
  const parapet = (x0: number, x1: number, y0: number, y1: number, z: number, band = true) => {
    box(brick, x0, x1, y0, y1, LOW, z - 0.25, false)
    if (band) box(stone, x0 - 0.06, x1 + 0.06, y0 - 0.06, y1 + 0.06, z - 1.75, z - 1.25, D, D)
    box(stone, x0 - 0.1, x1 + 0.1, y0 - 0.1, y1 + 0.1, z - 0.25, z, false, D); box(flat, x0 - 0.1, x1 + 0.1, y0 - 0.1, y1 + 0.1, z - 0.03, z + 0.01)
  }
  parapet(-3.4, 23.0, -35.4, -10.2, 11.5)
  const e = new Wall([-3.4, -10.2], [-3.4, -35.4]), bw = 25.2 / 7
  for (let i = 0; i < 7; i++) {
    const u = bw * (i + 0.5)
    sheet(stone, e, u - 0.85, u + 0.85, -3.2, 8.9, [], 0.05)
    for (const [z0, z1] of [[5.55, 7.85], [1.8, 4.1], [-2.2, 0.1]]) { const o = { u, hw: 0.6, z0, zs: z1 }; pane(glass, e, o, 0.1); if (D) surround(white, e, o, 0.07, 0.13, z0, false), bars(white, e, o, [0], [(z0 + z1) / 2], 0.08, 0.13) }
    for (const v of [bw * i + 0.38, bw * (i + 1) - 0.38]) if (D) block(brick, e, v - 0.35, v + 0.35, LOW, 9.4, 0, 0.18, 0, false), block(stone, e, v - 0.39, v + 0.39, 9.3, 9.72, 0, 0.24)
  }
  // porte-cochère at the south end, an open canopy on posts; and the small one on the drive
  box(stone, -6.4, 5.2, -43.6, -35.4, -0.2, 0.55, true, true)
  for (const x of [-5.9, 4.7]) for (const y of [-43.1, -39.6]) box(brick, x - 0.35, x + 0.35, y - 0.35, y + 0.35, LOW, -0.2, false)
  box(stone, 23.0, 25.2, -32.2, -18.6, -1.8, -1.45, true, true)
  for (const y of [-31.9, -25.4, -18.9]) box(stone, 24.8, 25.1, y - 0.15, y + 0.15, LOW, -1.8, false)
  // the 1997 stair tower on the north side, and its entrance
  parapet(-1.2, 8.3, 26.7, 32.6, 11.6, false)
  parapet(-0.1, 5.4, 32.6, 37.4, -0.9, false)
  return { brick, stone, tile, glass, white, letter, flat }
}

if (import.meta.main) {
  for (const D of [false, true]) {
    const p = build(D)
    emit('dur-first-baptist-church', 'First Baptist Church', [
      { part: p.brick, material: finish('buff-brick', 0xdcc697) },
      { part: p.stone, material: finish('warm-limestone', 0xe9d8ba) },
      { part: p.tile, material: finish('green-tile', 0x7f9c86) },
      { part: p.glass, material: PALETTE.window },
      { part: p.white, material: finish('white-paint', 0xf4f1ea) },
      { part: p.flat, material: finish('pale-roof', 0xb9bdbf) },
      ...(D ? [{ part: p.letter, material: finish('carved-shadow', 0x958467) }] : []),
    ], { osm: 'way/34415878', bearing: 24.63, height: 21.8 }, D)
  }
}
