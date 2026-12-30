/**
 * New Belgium Brewing, Asheville (opened 2016): procedural, CC0-1.0, no textures.
 * bun generators/avl-new-belgium-brewery.ts
 *
 * The brewery on the west bank of the French Broad: the brewhouse under its
 * butterfly roof with a wood soffit, the farm of steel tanks standing on the
 * roof, the brick office block over the river, the sawtooth packaging hall and
 * the grain-handling block. The Liquid Center taproom (way/493768332) is a
 * separate building and is not in this model, nor is the bicycle arch at the
 * gate, 45 m away.
 *
 * Status, December 2026: standing and working. The flood of September 2024
 * filled the ground floor (reports run from 0.5 to 1.8 m); the taproom
 * reopened on 16 December 2024 and brewing restarted in January 2025. The
 * river side is photographed standing whole in September and October 2025.
 *   https://wlos.com/news/local/gallery/new-belgium-brewery-in-asheville-to-reopen-taproom-after-hurricane-helene-flooding
 *   https://www.brewbound.com/news/brewbound-podcast-new-belgium-ceo-shaun-belongie-on-asheville-recovery-efforts-mini-ripper-cans-hard-refreshers-and-oberon-light/
 *
 * Frame: y along the building toward the north-west (bearing 327.32), x toward
 * the river, z up, metres. Coordinates are the lidar's; the lidar sits 1.3 m
 * south-east of OSM along y, so the anchor is moved to put the model on the OSM
 * outline. y = 0 of the model is 602.5 m NAVD88, the lowest map terrain under
 * the plan (the river bank below the offices): the loading yard stands at 1.2,
 * the river side at 2.8 and the front terrace at 8.2. The code below measures
 * from the yard (603.7 m); LIFT raises it, and walls run down to 0.
 *
 * Sources
 * - OSM (© OpenStreetMap contributors): way/377687897, outline.
 * - Lidar (measured; USGS 3DEP NC_Phase5_Buncombe_2017): every roof height
 *   and extent below except the two western tank columns; the tanks' centres,
 *   tops and sizes; the office floors standing out over an open ground floor.
 * - NAIP (USGS, public domain; later than the lidar): two more columns of tanks
 *   on the widened west base OSM maps; solar panels; white roofs.
 * Photos (evidence, Wikimedia Commons):
 * - Timothyjosephwood, "New Belgium Brewing, Asheville, NC 2017.jpg", CC BY-SA 4.0
 *   (front): https://commons.wikimedia.org/wiki/File:New_Belgium_Brewing,_Asheville,_NC_2017.jpg
 * - anoldent, "New Belgium Brewery Gateway, 2019 RiverLink River Fest, Asheville.jpg",
 *   CC BY-SA 2.0 (tanks and grain block):
 *   https://commons.wikimedia.org/wiki/File:New_Belgium_Brewery_Gateway,_2019_RiverLink_River_Fest,_Asheville.jpg
 * - anoldent, "2019 Tour de Fat 10 (48801552828).jpg", CC BY-SA 2.0 (front, soffit):
 *   https://commons.wikimedia.org/wiki/File:2019_Tour_de_Fat_10_(48801552828).jpg
 * - Ecclantonart, "The Ties That Bind Asheville – Site Overview–2025-09-11.png",
 *   CC BY-SA 4.0 (river side):
 *   https://commons.wikimedia.org/wiki/File:The_Ties_That_Bind_Asheville_–_Site_Overview–2025-09-11.png
 * - Ecclantonart, "The Ties That Bind Asheville–Wide-View-2025-10-29.png",
 *   CC BY-SA 4.0 (river side):
 *   https://commons.wikimedia.org/wiki/File:The_Ties_That_Bind_Asheville–Wide-View-2025-10-29.png
 *
 * Estimated from the photos: window sizes, the depth of the front overhang, the
 * brewhouse's glass and doors, the front tanks' heights. The lower ribbon of
 * office windows is seen only in part, behind trees. The western tanks' height
 * is taken as their neighbours'. The loading doors stand where the lidar shows
 * trailers docked. Doubts: no open photo shows the north and west sides, the
 * brewhouse's east wall or the sawtooth roof's upright faces; they are plain,
 * and those upright faces are drawn glazed because that is what such a roof is
 * for. What stands under the office floors is not seen; none is drawn.
 */
import { join } from 'node:path'
import { Part, writeGlb, type MaterialSpec, type V3 } from './mesh'
import { finish, PALETTE } from './palette'
import { face, rod, stations } from './bridge-kit'

const PANEL: MaterialSpec = finish('new-belgium-panel', 0xdfe0dc)
const BRICK: MaterialSpec = finish('new-belgium-brick', 0xb47f66)
const STEEL: MaterialSpec = finish('new-belgium-tank', 0xbcc6cb, 0.45)
const FRAME: MaterialSpec = finish('new-belgium-frame', 0x596067)

type P2 = [number, number]
const Z = 0.3 // lidar heights are read above 604.0 m, the yard is 603.7
const LIFT = 1.2 // the yard over the lowest ground, see the header

export function build(detail: boolean) {
  const panel = new Part(), brick = new Part(), steel = new Part(), frame = new Part(), roof = new Part(), win = new Part()

  /** A box; `r` softens its top edges, `under` draws its underside, `top` its lid's material. */
  const box = (p: Part, x0: number, x1: number, y0: number, y1: number, z0: number, z1: number, { r = 0, under = false, top = p }: { r?: number; under?: boolean; top?: Part } = {}) => {
    const ring = (k: number, z: number): V3[] => [[x0 + k, y0 + k, z], [x1 - k, y0 + k, z], [x1 - k, y1 - k, z], [x0 + k, y1 - k, z]]
    p.loft(r ? [ring(0, z0), ring(0, z1 - r), ring(r, z1)] : [ring(0, z0), ring(0, z1)])
    top.cap(ring(r, z1), true)
    if (under) p.cap(ring(0, z0), false)
  }
  /** A flat-roofed block: a parapet round a roof set 0.5 m down. */
  const block = (x0: number, x1: number, y0: number, y1: number, z1: number, z0 = 0) => {
    const w = 0.4, d = 0.5, r = (k: number, z: number): V3[] => [[x0 + k, y0 + k, z], [x1 - k, y0 + k, z], [x1 - k, y1 - k, z], [x0 + k, y1 - k, z]]
    panel.loft([r(0, z0), r(0, z1 - 0.12), r(0.12, z1), r(w, z1), r(w, z1 - d)])
    panel.cap(r(w, z1 - d), true)
  }
  const tri = (p: Part, a: V3, b: V3, c: V3, n: V3) => p.tri(a, b, c, undefined, undefined, undefined, [n, n, n])
  /** A convex profile (y, z) carried from x0 to x1; `mats` gives each edge's part, null to leave it open. */
  const alongX = (prof: P2[], x0: number, x1: number, mats: (Part | null)[], west: Part | null, east: Part | null) => {
    prof.forEach(([y, z], i) => {
      const [v, w] = prof[(i + 1) % prof.length], m = mats[i]
      if (m) face(m, [x0, y, z], [x0, v, w], [x1, v, w], [x1, y, z], [0, w - z, -(v - y)])
    })
    for (let i = 1; i + 1 < prof.length; i++) for (const [x, p, s] of [[x0, west, -1], [x1, east, 1]] as [number, Part | null, number][])
      if (p) tri(p, [x, ...prof[0]], [x, ...prof[i]], [x, ...prof[i + 1]], [s, 0, 0])
  }
  /** Panels on walls: `s` is the way the wall faces. */
  const onX = (p: Part, x: number, s: number, y0: number, y1: number, z0: number, z1: number, o = 0.05) =>
    face(p, [x + s * o, y0, z0], [x + s * o, y1, z0], [x + s * o, y1, z1], [x + s * o, y0, z1], [s, 0, 0])
  const onY = (p: Part, y: number, s: number, x0: number, x1: number, z0: number, z1: number, o = 0.05) =>
    face(p, [x0, y + s * o, z0], [x1, y + s * o, z0], [x1, y + s * o, z1], [x0, y + s * o, z1], [0, s, 0])
  /** A round tank with a low conical head, smooth-shaded. */
  const tank = (x: number, y: number, r: number, z0: number, z1: number, head = 0.7) => {
    const n = detail ? 16 : 10
    const at = (i: number, k: number, z: number): V3 => [x + k * Math.cos((2 * Math.PI * i) / n), y + k * Math.sin((2 * Math.PI * i) / n), z]
    const nor = (i: number): V3 => [Math.cos((2 * Math.PI * i) / n), Math.sin((2 * Math.PI * i) / n), 0]
    for (let i = 0; i < n; i++) {
      const [a, b] = [nor(i), nor(i + 1)], j = i + 1
      steel.tri(at(i, r, z0), at(j, r, z0), at(j, r, z1 - head), undefined, undefined, undefined, [a, b, b])
      steel.tri(at(i, r, z0), at(j, r, z1 - head), at(i, r, z1 - head), undefined, undefined, undefined, [a, b, a])
      steel.tri(at(i, r, z1 - head), at(j, r, z1 - head), [x, y, z1])
    }
  }
  const railing = (pts: V3[], h = 1.05) => {
    for (const k of [h, h * 0.5]) for (let i = 1; i < pts.length; i++) rod(frame, [pts[i - 1][0], pts[i - 1][1], pts[i - 1][2] + k], [pts[i][0], pts[i][1], pts[i][2] + k], 0.05)
    for (let i = 1; i < pts.length; i++) for (const y of stations(0, 1, 2.6 / Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]))) {
      const q = pts[i - 1].map((v, k) => v + (pts[i][k] - v) * y) as V3
      rod(frame, q, [q[0], q[1], q[2] + h], 0.05)
    }
  }

  // --- the low hall between the ends, its west base and the south range ----------
  block(-20, 28.3, -49, 34.6, 9.3 + Z)
  block(-37.5, -20, -56.3, -16.8, 8.5 + Z)
  block(-32.4, 9, -79.2, -49, 9.7 + Z)
  block(-41, -32.4, -79.2, -67, 9.1 + Z)
  block(-31.5, -20, 78, 94, 7.4 + Z)
  box(roof, -27, -19, -59.5, -53, 9 + Z, 13.6 + Z, { r: 0.3 })
  box(panel, 20.5, 26.2, -47.5, -38.5, 8.6 + Z, 10.8 + Z, { r: 0.2 })

  // --- the packaging hall under five sawteeth, glazed to the north ----------------
  const teeth = [34.6, 46.5, 58.4, 70.4, 82.3, 94.2], low = 9.2 + Z, high = 11.7 + Z
  box(panel, -20, 28.8, 34.6, 94.2, 0, low)
  for (let i = 0; i < 5; i++) {
    const [a, c] = [teeth[i], teeth[i + 1]], b = c - 1.1
    for (const [x0, x1] of (i === 2 ? [[-18.2, -0.8], [12, 28.8]] : [[-18.2, 28.8]]) as P2[]) {
      alongX([[a + 0.3, low], [b, low], [b, high], [a + 0.3, low + 0.15]], x0, x1, [null, panel, panel, panel], panel, panel)
      // clerestory lights in bays, and the solar panels on the slope
      const n = Math.max(1, Math.round((x1 - x0) / (detail ? 3.9 : 9))), w = (x1 - x0) / n
      for (let k = 0; k < n; k++) onY(win, b, 1, x0 + k * w + 0.35, x0 + (k + 1) * w - 0.35, low + 0.55, high - 0.4)
      const s = (high - low - 0.15) / (b - a - 0.3), z = (y: number) => low + 0.15 + (y - a - 0.3) * s + 0.08
      const m = detail && x1 - x0 > 30 ? 2 : 1, q = (x1 - x0) / m
      for (let k = 0; k < m; k++) {
        const [u, v, p, r] = [x0 + k * q + 0.8, x0 + (k + 1) * q - 0.8, a + 1.4, b - 1.3]
        face(roof, [u, p, z(p)], [v, p, z(p)], [v, r, z(r)], [u, r, z(r)], [0, -s, 1])
      }
    }
  }
  box(roof, 1.5, 9.5, 65, 69.5, low, low + 1.2, { r: 0.2 })
  // loading doors, where trailers stand in the lidar
  for (const y of [11.5, 16.2, 21, 25.7, 41, 45, 49, 53, 57, 61, 65, 69, 73]) {
    onX(frame, -20, -1, y - 1.3, y + 1.3, 1.3, 4.4)
    if (detail) box(frame, -21.2, -20, y - 1.7, y + 1.7, 4.4, 4.75, { under: true })
  }
  if (detail) for (const [x0, x1, y0, y1] of [[-14, 4, 18, 30], [-13, 1, 7, 16], [-6, 8, -11, 1], [13, 21, 16, 27], [13, 21, 1, 13], [13, 21, -12, -2]])
    face(roof, [x0, y0, 8.95 + Z], [x1, y0, 8.95 + Z], [x1, y1, 8.95 + Z], [x0, y1, 8.95 + Z], [0, 0, 1])

  // --- the tanks -------------------------------------------------------------------
  const cols = [-32.8, -28.3, -23, -17.8, -12.8, -7.6, -2.6, 2.4], rows = [-27.7, -32.7, -37.7, -42.8, -47.9]
  const topOf = (i: number, j: number) => (j === 0 && i > 1 ? 23.4 : i === 7 ? 16.6 : 21.4) + Z
  cols.forEach((x, i) => rows.forEach((y, j) => tank(x, y, i < 2 ? 2.1 : 2.4, 7 + Z, topOf(i, j))))
  for (const [x, y, r, z] of [[-3.5, -83.5, 1.5, 17], [0.9, -83.2, 2.25, 18.4], [4.9, -83.3, 1.45, 14.6]]) tank(x, y, r, 5.5, z + Z, r > 2 ? 1 : 0.6)
  tank(4.9, -83.3, 0.8, 14, 17 + Z, 0.3) // the narrow neck of the east one
  for (const [y, z] of [[-51.8, 15.2], [-58.5, 16.2]]) tank(-52, y, 2.4, 0, z + Z, 1.1)
  const walk = (x0: number, x1: number, y0: number, y1: number, z: number) => {
    box(frame, x0, x1, y0, y1, z - 0.12, z, { under: true })
    if (detail) { const l = x1 - x0 > y1 - y0; for (const s of [0, 1]) railing(l ? [[x0, s ? y1 : y0, z], [x1, s ? y1 : y0, z]] : [[s ? x1 : x0, y0, z], [s ? x1 : x0, y1, z]]) }
  }
  if (detail) {
    cols.slice(0, 7).forEach((x) => walk(x - 0.55, x + 0.55, -49.5, -30.5, 21.5 + Z))
    walk(1.85, 2.95, -49.5, -30.5, 16.7 + Z)
    box(frame, -24.5, 8.4, -28.25, -27.15, 23.38 + Z, 23.5 + Z, { under: true })
    railing([[-24.5, -28.25, 23.5 + Z], [7.6, -28.25, 23.5 + Z]]); railing([[-24.5, -27.15, 23.5 + Z], [8.4, -27.15, 23.5 + Z], [8.4, -36, 23.5 + Z], [5.8, -36, 23.5 + Z]])
  }
  { // the stair tower beside them
    const [x0, x1, y0, y1] = [5.8, 8.4, -36, -29]
    for (const x of [x0, x1]) for (const y of [y0, y1]) box(frame, x - 0.13, x + 0.13, y - 0.13, y + 0.13, 8.8, 23.4 + Z)
    const lv = [12.4, 16.1, 19.8, 23.5]
    lv.forEach((z, i) => {
      box(frame, x0, i === 3 ? 7.7 : x1, i % 2 ? y0 : y1 - 1.6, i % 2 ? y0 + 1.6 : y1, z - 0.12 + Z, z + Z, { under: true })
      if (!detail) return
      const a: V3 = [x0 + 0.6, i % 2 ? y1 - 1.6 : y0 + 1.6, (i ? lv[i - 1] : 8.8) + Z], b: V3 = [x0 + 0.6, i % 2 ? y0 + 1.6 : y1 - 1.6, z + Z]
      for (const d of [0, 1.1]) rod(frame, [a[0] + d, a[1], a[2]], [b[0] + d, b[1], b[2]], 0.14, 4)
      railing([a, b])
    })
    box(frame, 7.7, x1, y0, -28.25, 23.38 + Z, 23.5 + Z, { under: true }) // past the open stairwell to the tanks
  }

  // --- the grain-handling block: grey metal, a pale translucent band to the south ---
  {
    const [x0, x1, y0, y1] = [-59.5, -41, -79.6, -66.3], a = 20.2 + Z, b = 18.4 + Z
    face(roof, [x0, y0, 0], [x1, y0, 0], [x1, y0, b], [x0, y0, a], [0, -1, 0]); face(roof, [x0, y1, 0], [x1, y1, 0], [x1, y1, b], [x0, y1, a], [0, 1, 0])
    face(roof, [x0, y0, 0], [x0, y1, 0], [x0, y1, a], [x0, y0, a], [-1, 0, 0]); face(roof, [x1, y0, 0], [x1, y1, 0], [x1, y1, b], [x1, y0, b], [1, 0, 0])
    const o = 0.25, t = 0.3
    const lid = (z: number): V3[] => [[x0 - o, y0 - o, a + z], [x1 + o, y0 - o, b + z], [x1 + o, y1 + o, b + z], [x0 - o, y1 + o, a + z]]
    panel.loft([lid(-0.02), lid(t)]); panel.cap(lid(t), true); panel.cap(lid(-0.02), false)
    const s = (b - a) / (x1 - x0), z = (x: number) => a + (x - x0) * s - 0.35
    const [u, v] = [x0 + 0.6, x1 - 1]
    face(panel, [u, y0 - 0.05, 14.2 + Z], [v, y0 - 0.05, 14.2 + Z], [v, y0 - 0.05, z(v)], [u, y0 - 0.05, z(u)], [0, -1, 0])
    if (detail) {
      for (const x of stations(u, v, 3).slice(1, -1)) onY(roof, y0, -1, x - 0.05, x + 0.05, 14.2 + Z, z(x), 0.08)
      onX(frame, x1, 1, -75, -73.8, 15.8, 17)
    }
  }

  // --- the brick offices, two floors standing out toward the river ------------------
  {
    const [y0, y1] = [-31.8, 14.3], W = 28.1, E = 40, F = 33.4, U = 5.8 + Z
    box(panel, W, F, y0, y1, 0, U)
    const roofZ: P2[] = [[W, 15.1 + Z], [F, 15.1 + Z], [E, 16.9 + Z]]
    for (const [y, s] of [[y0, -1], [y1, 1]]) {
      const n: V3 = [0, s, 0], q = (p: P2): V3 => [p[0], y, p[1]]
      face(brick, [W, y, U], [F, y, U], q(roofZ[1]), q(roofZ[0]), n); face(brick, [F, y, U], [E, y, U], q(roofZ[2]), q(roofZ[1]), n)
    }
    face(panel, [W, y0, U], [W, y1, U], [W, y1, roofZ[0][1]], [W, y0, roofZ[0][1]], [-1, 0, 0])
    face(brick, [E, y0, U], [E, y1, U], [E, y1, roofZ[2][1]], [E, y0, roofZ[2][1]], [1, 0, 0])
    face(panel, [F, y0, U], [E, y0, U], [E, y1, U], [F, y1, U], [0, 0, -1])
    face(panel, [W, y0, roofZ[0][1]], [F, y0, roofZ[1][1]], [F, y1, roofZ[1][1]], [W, y1, roofZ[0][1]], [0, 0, 1])
    face(panel, [F, y0, roofZ[1][1]], [E, y0, roofZ[2][1]], [E, y1, roofZ[2][1]], [F, y1, roofZ[1][1]], [-0.2, 0, 1])
    box(panel, E - 0.25, E + 0.12, y0 - 0.1, y1 + 0.1, 16.75 + Z, 17.15 + Z, { under: true }) // coping
    const ribbon = (a: number, b: number, z0: number, z1: number) => {
      const n = Math.max(1, Math.round((b - a) / (detail ? 2.85 : 5.7))), w = (b - a) / n, g = detail ? 0.09 : 0.2
      for (let k = 0; k < n; k++) onX(win, E, 1, a + k * w + g, a + (k + 1) * w - g, z0 + Z, z1 + Z, 0.06)
      if (detail) onX(panel, E, 1, a, b, z0 - 0.12 + Z, z1 + 0.12 + Z, 0.03)
    }
    ribbon(-21, 9, 12.1, 14.3); ribbon(9, 13.2, 12.1, 14.3); ribbon(-30.5, -27.8, 11.3, 14.3)
    ribbon(-21, 9, 7.9, 9.9); ribbon(9, 13.2, 7.2, 9.9); ribbon(-30.5, -27.8, 7.3, 9.9)

    // the white stair wings whose roofs slope down from both ends
    const S: P2[] = [[-47.3, 0], [y0, 0], [y0, 15.1 + Z], [-36.8, 15.1 + Z], [-45.6, 10.8 + Z], [-47.3, 10.8 + Z]]
    const N: P2[] = [[y1, 0], [35.6, 0], [35.6, 10.8 + Z], [30, 10.8 + Z], [18.6, 15.1 + Z], [y1, 15.1 + Z]]
    alongX(S, 26.3, 33.6, [null, null, panel, panel, panel, panel], panel, panel)
    face(panel, [26.3, y0, 9], [W, y0, 9], [W, y0, 15.1 + Z], [26.3, y0, 15.1 + Z], [0, 1, 0]) // the wing is wider than the offices
    alongX(N, W, 33.1, [null, panel, panel, panel, panel, null], panel, panel)
    // its windows step down with the stair
    for (let i = 0; i < 6; i++) {
      const y = -34 - i * 2.05, t = 13 - Math.max(0, i - 1) * 0.85
      for (const d of [0, 4.1]) onX(win, 33.6, 1, y - 0.45, y + 0.45, t - 1.75 - d + Z, t - d + Z)
    }
  }

  // --- the brewhouse -----------------------------------------------------------------
  {
    const [x0, x1, y0, y1] = [9, 40.6, -76.3, -49], V = -64.8, R0 = -80.8, R1 = -48.3
    const rise = 2.8 / 16
    const topZ = (y: number) => 13.1 + Z + Math.abs(y - V) * rise, T = 0.55
    const under = (y: number) => topZ(y) - T
    // walls: rust-brown boards below, a pale band under the roof
    const mid = 10.6 + Z
    box(brick, x0, x1, y0, y1, 0, mid)
    for (const [y, s] of [[y0, -1], [y1, 1]]) face(panel, [x0, y, mid], [x1, y, mid], [x1, y, under(y)], [x0, y, under(y)], [0, s, 0])
    for (const [x, s] of [[x0, -1], [x1, 1]]) for (const [a, b] of [[y0, V], [V, y1]])
      face(panel, [x, a, mid], [x, b, mid], [x, b, under(b)], [x, a, under(a)], [s, 0, 0])
    // the butterfly roof, its wood soffit and pale edge
    const [a, b] = [7.4, 41.9]
    for (const [p, q, m] of [[R0, V, roof], [V, R1, panel]] as [number, number, Part][]) {
      face(m, [a, p, topZ(p)], [b, p, topZ(p)], [b, q, topZ(q)], [a, q, topZ(q)], [0, 0, 1])
      face(brick, [a, p, under(p)], [b, p, under(p)], [b, q, under(q)], [a, q, under(q)], [0, 0, -1])
      for (const [x, s] of [[a, -1], [b, 1]]) face(panel, [x, p, under(p)], [x, q, under(q)], [x, q, topZ(q)], [x, p, topZ(p)], [s, 0, 0])
    }
    for (const [y, s] of [[R0, -1], [R1, 1]]) face(panel, [a, y, under(y)], [b, y, under(y)], [b, y, topZ(y)], [a, y, topZ(y)], [0, s, 0])
    { // solar panels on the north slope
      const n = detail ? 2 : 1, w = 32 / n
      for (let k = 0; k < n; k++) { const [u, v, p, q] = [8.8 + k * w, 8.8 + (k + 1) * w - (n > 1 ? 0.8 : 0), -61.5, -50]; face(roof, [u, p, topZ(p) + 0.08], [v, p, topZ(p) + 0.08], [v, q, topZ(q) + 0.08], [u, q, topZ(q) + 0.08], [0, -rise, 1]) }
    }
    // steel posts along the front, with raking braces to the roof
    const posts = [9.6, 17.2, 24.8, 32.4, 40]
    posts.forEach((x) => {
      const y = -79.6, foot = x < 18 ? 6.2 : 1
      box(frame, x - 0.2, x + 0.2, y - 0.2, y + 0.2, foot, under(y) + 0.02)
      if (detail) { rod(frame, [x, y, 12.6], [x, y0 - 0.1, 14.2], 0.13, 4); rod(frame, [x, y0 - 0.1, under(y0) - 0.2], [x, R0 + 0.4, under(R0) - 0.2], 0.17, 4) }
    })
    if (detail) {
      box(frame, posts[0], posts[4], -79.75, -79.45, 12.45, 12.75, { under: true })
      for (const x of stations(a + 0.6, b - 0.6, 2.5)) { // rafters
        const w = 0.12, d = 0.32, [p, q] = [R0 + 0.3, y0]
        for (const s of [-1, 1]) face(brick, [x + s * w, p, under(p) - d], [x + s * w, q, under(q) - d], [x + s * w, q, under(q)], [x + s * w, p, under(p)], [s, 0, 0])
        face(brick, [x - w, p, under(p) - d], [x + w, p, under(p) - d], [x + w, q, under(q) - d], [x - w, q, under(q) - d], [0, 0, -1])
        face(brick, [x - w, p, under(p) - d], [x + w, p, under(p) - d], [x + w, p, under(p)], [x - w, p, under(p)], [0, -1, 0])
      }
    }
    // the great window, two storeys with a pale floor line between
    const n = detail ? 8 : 3, w = 17.4 / n, g = detail ? 0.07 : 0.16
    onY(frame, y0, -1, 21.9, 39.5, 1.7, mid - 0.1, 0.03)
    for (let k = 0; k < n; k++) for (const [p, q] of detail ? [[1.85, 5.6], [6.4, 8.5], [8.62, mid - 0.25]] : [[1.85, 5.6], [6.4, mid - 0.25]])
      onY(win, y0, -1, 22 + k * w + g, 22 + (k + 1) * w - g, p, q, 0.06)
    onY(panel, y0, -1, 21.9, 39.5, 5.65, 6.35, 0.08)
    // the entrance: a white glazed porch on the terrace, and the deck beside it
    box(panel, 11.4, 15.4, y0 - 1.7, y0 + 0.1, 6.6, 9.9, { r: 0.1 })
    for (const [p, q] of detail ? [[11.7, 12.65], [12.75, 13.7], [13.8, 15.1]] : [[11.7, 15.1]]) onY(win, y0 - 1.7, -1, p, q, 7.1, 9.4)
    if (detail) onX(win, 11.4, -1, y0 - 1.4, y0 - 0.3, 7.1, 9.4)
    box(frame, 17, 21.9, -80.2, y0, 6.6, 6.95, { under: true })
    if (detail) railing([[17.2, -80.1, 6.95], [21.8, -80.1, 6.95], [21.8, y0, 6.95]])
  }

  // everything stands LIFT higher; what starts at the yard starts at the base
  for (const p of [panel, brick, steel, frame, roof, win]) for (let i = 1; i < p.pos.length; i += 3) if (p.pos[i] > 1e-6) p.pos[i] += LIFT

  return [
    { part: panel, material: PANEL }, { part: brick, material: BRICK }, { part: steel, material: STEEL },
    { part: frame, material: FRAME }, { part: roof, material: PALETTE.roof }, { part: win, material: PALETTE.window },
  ]
}

if (import.meta.main) for (const detail of [false, true]) {
  const glb = writeGlb('avl-new-belgium-brewery', build(detail), { license: 'CC0-1.0', source: 'generators/avl-new-belgium-brewery.ts' })
  await Bun.write(join(import.meta.dir, `../models/avl-new-belgium-brewery${detail ? '.detail' : ''}.glb`), glb)
}
