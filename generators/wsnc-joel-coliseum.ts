/**
 * Lawrence Joel Veterans Memorial Coliseum ("the Joel"), Wake Forest
 * University, 2825 University Parkway, Winston-Salem (Ellerbe Becket, opened
 * August 1989): procedural, CC0-1.0.
 * bun generators/wsnc-joel-coliseum.ts
 *
 * Map frame: x east, y north, z up, metres, turned to bearing 0.3.
 * Origin: near the centroid of OSM way/31358516 (-80.2576, 36.12783).
 * Heights below count from the service yard at the foot of the north wall, the
 * lowest ground the building touches (289.0 m); the plaza on the other three
 * sides is PLAZA = 7.1 m higher, so the walls there run down into the ground.
 * The map's terrain dips to 288.1 m in the yard and the map stands z = 0
 * 0.3 m under that, so all but the feet is lifted by SHIFT = 1.2 m, which
 * brings the plaza doors level with the plaza. Elevation 0.
 *
 * Measured, USGS 3DEP lidar USGS_LPC_NC_Phase4_Forsyth_2017_LAS_2019 (2017),
 * less 1.0 m (the yard); it agrees with the OSM outline within half a metre:
 *  - a cross of two arms: east-west x -50.5..47.3, y -33.2..32.4; north-south
 *    x -23.5..21.3, y -59.5..59.5; end parapets 26.5; roofs swept up from
 *    25.8 at the ends to 28.8-29.2 over the middle;
 *  - quarter drums in the four corners of the cross, roof 23.0;
 *  - west wing, roof 13.4; south lobby, roof 13.4, its raised centre 15.8;
 *  - the barrel-vaulted glass atrium on the lobby, x -21..17.5, y -73..-63,
 *    top 19.8, front glass upright to 16.9;
 *  - ledges at 13.5 along the east and north ends; the roof vents.
 * Plan: OSM way/31358516 and its building parts.
 *
 * Photo (evidence), scaled against the lidar for everything on the walls:
 *  "LJVM.jpg", HangingCurve, 2019-02-16, CC BY-SA 4.0 (the south front)
 *      https://commons.wikimedia.org/wiki/File:LJVM.jpg
 *   the red-brown brick, the mint panels on the drums with their brick crown
 *   band, pale band and slot of round columns, the blue glass vault, the
 *   T-shaped raised centre with two medallions, the entrance bays and the
 *   chequered piers between them, three small windows over the vault.
 * Aerial: NC OneMap Orthoimagery (latest), "free and unrestricted use":
 *  white membrane roofs, terracotta copings, the vault's grid, the vents.
 * Published: Wikipedia (opening, architect, address).
 *
 * Doubts: only the south front has an open photo. The north drums repeat the
 * south ones; the east, north and west walls are plain (brick arms, stone
 * low walls), without the dock doors, west entrances and awnings the aerial
 * hints at. The ends of the glass vault are drawn glazed. The lobby's centre
 * is tan stone, a shade warmer than its wings in the photo; both are `stone`
 * here to hold six materials. No night photo: entrances and windows glow.
 * Left out: flagpoles, wall lights, lettering, the plaza and its trees.
 */
import { Part, type V3 } from './mesh'
import { PALETTE, finish } from './palette'
import { box, prism, quad, type XY } from './dc-nationals-park'
import { panel, writeLod, type Mat } from './clt-stadium-kit'

const ID = 'wsnc-joel-coliseum'
const PLAZA = 7.1
/** The map puts z = 0 at 287.8 m, 1.2 m below the 289.0 m the heights here count from: everything but the feet goes up by it. */
const SHIFT = 1.2
const X: V3 = [1, 0, 0], Y: V3 = [0, 1, 0], Z: V3 = [0, 0, 1]
const EW = { x0: -50.5, x1: 47.3, y0: -33.2, y1: 32.4 }
const NS = { x0: -23.5, x1: 21.3, y0: -59.5, y1: 59.5 }
const END = 26.5, EAVE = 25.8, DRUM = 23

const interp = (t: [number, number][], q: number) => {
  let i = 1
  while (i < t.length - 1 && q > t[i][0]) i++
  const [a, b] = [t[i - 1], t[i]], k = Math.min(1, Math.max(0, (q - a[0]) / (b[0] - a[0])))
  return a[1] + (b[1] - a[1]) * k
}
/** Roof height along the crossing, by distance from its east-west axis. */
const crossing = (y: number) => interp([[0, 29.2], [14, 29], [32.8, 28.6]], Math.abs(y))
const nsRoof = (y: number) => (Math.abs(y) <= 32.8 ? crossing(y) : interp([[32.8, 28.6], [39, 27.8], [49, 26.6], [57.6, EAVE]], Math.abs(y)))
/** How far up an east-west arm's sweep is: 1 at the crossing, 0 at the end. */
const sweep = (d: number) => interp([[0, 1], [8, 0.8], [14, 0.47], [25.5, 0]], d)

function build(detail: boolean) {
  const brick = new Part(), stone = new Part(), mint = new Part(), white = new Part(), glass = new Part(), win = new Part()
  const block = (p: Part, x0: number, x1: number, y0: number, y1: number, z0: number, z1: number, top: Part | null = p, bottom = false) => {
    prism([[x0, y0], [x1, y0], [x1, y1], [x0, y1]], z0, z1, p, top)
    if (bottom) quad(p, [[x0, y0, z0], [x1, y0, z0], [x1, y1, z0], [x0, y1, z0]], [0, 0, -1])
  }

  // ---------------------------------------------------- roofs of the cross
  const C = 0.7 // coping width
  const ys = [NS.y0 + 2, -49, -39, EW.y0, -14, 0, 14, EW.y1, 39, 49, NS.y1 - 2]
  for (let i = 0; i < ys.length - 1; i++) {
    const a = ys[i], b = ys[i + 1], za = nsRoof(a), zb = nsRoof(b)
    quad(white, [[NS.x0, a, za], [NS.x1, a, za], [NS.x1, b, zb], [NS.x0, b, zb]], Z)
    if (Math.abs((a + b) / 2) < 33) {
      // The east-west arms sweep down from the same line.
      for (const s of [-1, 1]) {
        const xi = s < 0 ? NS.x0 : NS.x1, xo = s < 0 ? EW.x0 + 2 : EW.x1 - 2, L = Math.abs(xo - xi), ds = [0, 8, 14, L]
        for (let k = 0; k < 3; k++) {
          const P = (d: number, y: number): V3 => [xi + s * d, y, EAVE + (crossing(y) - EAVE) * sweep((d * 25.5) / L)]
          quad(white, [P(ds[k], a), P(ds[k + 1], a), P(ds[k + 1], b), P(ds[k], b)], Z)
        }
      }
    }
  }
  // Side walls of the arms, with a coping that follows the roof.
  const side = (line: [number, number, number][], n: V3) => {
    for (let i = 0; i < line.length - 1; i++) {
      const [ax, ay, az] = line[i], [bx, by, bz] = line[i + 1], h = 0.35
      quad(brick, [[ax, ay, 0], [bx, by, 0], [bx, by, bz + h], [ax, ay, az + h]], n)
      const o = (x: number, y: number, z: number): V3 => [x - n[0] * C, y - n[1] * C, z]
      quad(brick, [[ax, ay, az + h], [bx, by, bz + h], o(bx, by, bz + h), o(ax, ay, az + h)], Z)
      quad(brick, [o(ax, ay, az - 0.1), o(bx, by, bz - 0.1), o(bx, by, bz + h), o(ax, ay, az + h)], [-n[0], -n[1], 0])
    }
  }
  for (const s of [-1, 1]) {
    const y1 = s < 0 ? EW.y0 : EW.y1, yy = [Math.abs(y1), 39, 49, 57.5]
    for (const [x, nx] of [[NS.x0, -1], [NS.x1, 1]]) side(yy.map((y) => [x, s * y, nsRoof(y)]), [nx, 0, 0])
    for (const w of [-1, 1]) {
      const xi = w < 0 ? NS.x0 : NS.x1, xo = w < 0 ? EW.x0 + 2 : EW.x1 - 2, L = Math.abs(xo - xi)
      side([0, 8, 14, L].map((d) => [xi + w * d, y1, EAVE + (crossing(y1) - EAVE) * sweep((d * 25.5) / L)]), [0, s, 0])
    }
  }
  // End slabs, a little wider than the arms.
  block(brick, NS.x0 - 1.3, NS.x1 + 0.8, NS.y0, NS.y0 + 2.9, 0, END)
  block(brick, NS.x0 - 0.6, NS.x1 + 0.9, NS.y1 - 2.9, NS.y1, 0, END)
  block(brick, EW.x0, EW.x0 + 2.6, EW.y0 - 0.5, EW.y1 + 0.9, 0, END)
  block(brick, EW.x1 - 2.9, EW.x1, EW.y0 - 0.9, EW.y1 + 0.3, 0, END)
  if (detail) {
    // Pale lines under the copings of the four end walls.
    panel(white, [NS.x0 - 1.3, NS.y0], [NS.x1 + 0.8, NS.y0], 0, 46.9, END - 0.5, END - 0.3)
    panel(white, [NS.x1 + 0.9, NS.y1], [NS.x0 - 0.6, NS.y1], 0, 46.3, END - 0.5, END - 0.3)
  }

  // ------------------------------------------------------------- the drums
  const drums: { cx: number; cy: number; pts: XY[] }[] = [
    { cx: NS.x0, cy: EW.y0, pts: [[-46.5, -33.2], [-44.9, -34.8], [-42.7, -38.3], [-39.2, -42.8], [-35, -47.4], [-30.2, -51], [-26.2, -53.2], [-23.5, -54.5]] },
    { cx: NS.x1, cy: EW.y0, pts: [[21.3, -55.3], [23.7, -54], [29.4, -50.2], [33.9, -46.3], [36.8, -43.1], [39.9, -39.3], [42.2, -35.8], [43.6, -33.2]] },
    { cx: NS.x1, cy: EW.y1, pts: [[43, 32.4], [40.6, 37.1], [38.3, 40.7], [35.9, 43.8], [32.9, 46.9], [29.7, 49.6], [26.4, 51.8], [21.3, 54.6]] },
    { cx: NS.x0, cy: EW.y1, pts: [[-23.5, 54.2], [-27.2, 52.4], [-32, 49.3], [-35.7, 45.9], [-39.3, 42], [-43.2, 36.4], [-45, 32.4]] },
  ]
  const mid: XY = [-1.1, -0.4]
  for (const d of drums) {
    // The same arc set back by `t`.
    const inset = (t: number): XY[] => d.pts.map(([x, y]) => { const L = Math.hypot(x - mid[0], y - mid[1]); return [x - ((x - mid[0]) / L) * t, y - ((y - mid[1]) / L) * t] })
    const ring = (p: Part, line: XY[], z0: number, z1: number) => {
      for (let i = 0; i < line.length - 1; i++) {
        const [a, b] = [line[i], line[i + 1]]
        quad(p, [[a[0], a[1], z0], [b[0], b[1], z0], [b[0], b[1], z1], [a[0], a[1], z1]], [(a[0] + b[0]) / 2 - mid[0], (a[1] + b[1]) / 2 - mid[1], 0])
      }
    }
    const flat = (p: Part, A: XY[], B: XY[], z: number, up: 1 | -1) => {
      for (let i = 0; i < A.length - 1; i++) quad(p, [[A[i][0], A[i][1], z], [A[i + 1][0], A[i + 1][1], z], [B[i + 1][0], B[i + 1][1], z], [B[i][0], B[i][1], z]], [0, 0, up])
    }
    const face = inset(0), back = inset(1.6), proud = inset(-0.25)
    const S0 = 11.2, S1 = 13.3, S2 = 14.7, S3 = 20.9
    ring(stone, face, 0, S0); flat(stone, face, back, S0, 1)
    ring(mint, back, S0, S1); flat(stone, face, back, S1, -1)
    ring(stone, proud, S1, S2); flat(stone, proud, face, S2, 1); flat(stone, proud, face, S1, -1)
    ring(mint, face, S2, S3)
    ring(brick, face, S3, DRUM + 0.3)
    const lip = inset(0.7)
    flat(brick, face, lip, DRUM + 0.3, 1)
    for (let i = 0; i < lip.length - 1; i++) white.tri([d.cx, d.cy, DRUM], [lip[i][0], lip[i][1], DRUM], [lip[i + 1][0], lip[i + 1][1], DRUM])
    // Round columns standing in the slot, and doorways in the wall below.
    const at = (t: number, off: number): { p: XY; u: XY } => {
      const line = inset(off), L = line.slice(1).map((q, i) => Math.hypot(q[0] - line[i][0], q[1] - line[i][1])), T = L.reduce((a, b) => a + b, 0)
      let r = t * T, i = 0
      while (i < L.length - 1 && r > L[i]) r -= L[i++]
      const u: XY = [(line[i + 1][0] - line[i][0]) / L[i], (line[i + 1][1] - line[i][1]) / L[i]]
      return { p: [line[i][0] + u[0] * r, line[i][1] + u[1] * r], u }
    }
    const n = detail ? 7 : 5
    for (let k = 0; k < n; k++) {
      const { p } = at((k + 0.5) / n, 0.65), seg = detail ? 10 : 6, r = 0.5
      const circ = (z: number): V3[] => Array.from({ length: seg }, (_, i) => [p[0] + r * Math.cos((2 * Math.PI * i) / seg), p[1] + r * Math.sin((2 * Math.PI * i) / seg), z])
      stone.loft([circ(S0), circ(S1)])
    }
    if (d.cy < 0) for (const t of [0.22, 0.5, 0.78]) {
      const { p, u } = at(t, -0.12), h = 1.9
      quad(win, [[p[0] - u[0] * h, p[1] - u[1] * h, PLAZA], [p[0] + u[0] * h, p[1] + u[1] * h, PLAZA], [p[0] + u[0] * h, p[1] + u[1] * h, PLAZA + 2.9], [p[0] - u[0] * h, p[1] - u[1] * h, PLAZA + 2.9]], [p[0] - mid[0], p[1] - mid[1], 0])
    }
  }

  // --------------------------------------------------- low wings and ledges
  const low = (x0: number, x1: number, y0: number, y1: number, z: number) => {
    block(stone, x0, x1, y0, y1, 0, z - 0.4, null)
    block(brick, x0, x1, y0, y1, z - 0.4, z + 0.25, null)
    // The roof lies inside a coping.
    const c = 0.5
    for (const [a, b, e, f] of [[x0, x1, y0, y0 + c], [x0, x1, y1 - c, y1], [x0, x0 + c, y0 + c, y1 - c], [x1 - c, x1, y0 + c, y1 - c]]) quad(brick, [[a, e, z + 0.25], [b, e, z + 0.25], [b, f, z + 0.25], [a, f, z + 0.25]], Z)
    quad(brick, [[x0 + c, y0 + c, z], [x1 - c, y0 + c, z], [x1 - c, y0 + c, z + 0.25], [x0 + c, y0 + c, z + 0.25]], Y)
    quad(brick, [[x0 + c, y1 - c, z], [x1 - c, y1 - c, z], [x1 - c, y1 - c, z + 0.25], [x0 + c, y1 - c, z + 0.25]], [0, -1, 0])
    quad(brick, [[x0 + c, y0 + c, z], [x0 + c, y1 - c, z], [x0 + c, y1 - c, z + 0.25], [x0 + c, y0 + c, z + 0.25]], X)
    quad(brick, [[x1 - c, y0 + c, z], [x1 - c, y1 - c, z], [x1 - c, y1 - c, z + 0.25], [x1 - c, y0 + c, z + 0.25]], [-1, 0, 0])
    quad(white, [[x0 + c, y0 + c, z], [x1 - c, y0 + c, z], [x1 - c, y1 - c, z], [x0 + c, y1 - c, z]], Z)
  }
  low(-84, EW.x0, -31.8, 32.6, 13.4)
  block(stone, EW.x1, 49.3, -31.5, 32.3, 0, 13.5)
  // Split along its length, so that the map's grounding samples the yard below it.
  prism([[-23.3, NS.y1], [20.6, NS.y1], ...Array.from({ length: 9 }, (_, i): XY => [20.6 - (43.9 * i) / 8, 61.8])], 0, 13.5, stone, stone)

  // ------------------------------------------------------ the south lobby
  const LX0 = -23.2, LX1 = 20, LY = -85.4, M = (LX0 + LX1) / 2
  low(LX0, LX1, LY, NS.y0, 13.4)
  const A: XY = [LX0, LY], B: XY = [LX1, LY], HALF = (LX1 - LX0) / 2
  // The raised centre: a wide head on a narrower stem, both a little proud.
  block(stone, M - 8.8, M + 8.8, LY - 0.35, LY + 1.2, 13.1, 15.6, null, true)
  block(brick, M - 8.95, M + 8.95, LY - 0.5, LY + 1.3, 15.6, 15.9, brick, true)
  block(stone, M - 5.45, M + 5.45, LY - 0.35, LY + 0.2, 10.7, 13.1, null, true)
  if (detail) for (const s of [-1, 1]) {
    const c: V3 = [M + s * 7.2, LY - 0.42, 14.4], n = 16, r = 0.62
    for (let i = 0; i < n; i++) {
      const P = (k: number, q: number): V3 => [c[0] + q * Math.cos((2 * Math.PI * k) / n), c[1], c[2] + q * Math.sin((2 * Math.PI * k) / n)]
      quad(brick, [P(i, r - 0.14), P(i + 1, r - 0.14), P(i + 1, r), P(i, r)], [0, -1, 0])
    }
  }
  // Entrance bays: wide, narrow, a broad middle, narrow, wide.
  const bays = [[-18.3, -13], [-9.9, -7.9], [-4.8, 4.8], [7.9, 9.9], [13, 18.3]]
  for (const [a, b] of bays) {
    panel(win, A, B, HALF + a, HALF + b, PLAZA, 10.7, 0.06)
    if (detail) {
      const k = Math.max(1, Math.round((b - a) / 2.6))
      for (let i = 1; i < k; i++) { const c = HALF + a + ((b - a) * i) / k; panel(stone, A, B, c - 0.12, c + 0.12, PLAZA, 10.7, 0.1) }
      if (b - a > 3) panel(stone, A, B, HALF + a, HALF + b, 9.5, 9.7, 0.1)
    }
  }
  // Chequered piers: pale and red-brown blocks beside the openings.
  const piers = [[-13, -9.9], [-7.9, -4.8], [4.8, 7.9], [9.9, 13]]
  for (const [a, b] of piers) {
    if (!detail) { panel(white, A, B, HALF + a + 0.1, HALF + b - 0.1, 9.9, 10.4, 0.06); panel(brick, A, B, HALF + a + 0.1, HALF + b - 0.1, 9.2, 9.7, 0.06); continue }
    const w = (b - a) / 5
    for (let r = 0; r < 4; r++) for (let i = 0; i < 5; i++) {
      if (r % 2 ? i % 2 === 0 : i % 2 === 1) continue
      panel(r % 2 ? brick : white, A, B, HALF + a + i * w, HALF + a + (i + 1) * w, 10.6 - (r + 1) * 0.48, 10.6 - r * 0.48 - 0.04, 0.06)
    }
  }

  // ------------------------------------------------------- the glass vault
  const GX0 = -21.2, GX1 = 17.6, G0 = 13.4
  const arc: [number, number][] = [[-73.2, G0], [-73.2, 16.4], [-72.4, 18], [-70.9, 19.1], [-69.2, 19.7], [-67.4, 19.85], [-65.6, 19.4], [-64.1, 18.3], [-63.2, 16.6], [-63.2, G0]]
  const cY = -68.2
  for (let i = 0; i < arc.length - 1; i++) {
    const [a, b] = [arc[i], arc[i + 1]]
    quad(glass, [[GX0, a[0], a[1]], [GX1, a[0], a[1]], [GX1, b[0], b[1]], [GX0, b[0], b[1]]], [0, (a[0] + b[0]) / 2 - cY, (a[1] + b[1]) / 2 - 14])
  }
  for (const [x, s] of [[GX0, -1], [GX1, 1]]) for (let i = 0; i < arc.length - 1; i++) quad(glass, [[x, cY, G0], [x, arc[i][0], arc[i][1]], [x, arc[i + 1][0], arc[i + 1][1]], [x, arc[i + 1][0], arc[i + 1][1]]], [s, 0, 0])
  // Its white ribs and purlins, lying on the glass.
  const rib = (x: number, w: number) => {
    for (let i = 0; i < 8; i++) {
      const [a, b] = [arc[i], arc[i + 1]], L = Math.hypot(b[0] - a[0], b[1] - a[1]), n: V3 = [0, -(b[1] - a[1]) / L, (b[0] - a[0]) / L], o = 0.08
      quad(white, [[x - w, a[0] + n[1] * o, a[1] + n[2] * o], [x + w, a[0] + n[1] * o, a[1] + n[2] * o], [x + w, b[0] + n[1] * o, b[1] + n[2] * o], [x - w, b[0] + n[1] * o, b[1] + n[2] * o]], n)
    }
  }
  const ribs = detail ? 26 : 9
  for (let i = 0; i <= ribs; i++) rib(GX0 + 0.12 + ((GX1 - GX0 - 0.24) * i) / ribs, detail ? 0.07 : 0.13)
  const line = (y: number, z: number, h: number) => quad(white, [[GX0, y - 0.1, z - h], [GX1, y - 0.1, z - h], [GX1, y - 0.1, z + h], [GX0, y - 0.1, z + h]], [0, -1, 0])
  line(-73.2, 16.3, 0.14)
  if (detail) line(-73.2, 14.9, 0.07)

  // Three small square windows in the brick over the vault.
  const w0: XY = [NS.x0 - 1.3, NS.y0], w1: XY = [NS.x1 + 0.8, NS.y0]
  for (const u of [-9.2, -1, 7.2]) panel(win, w0, w1, u - w0[0] - 0.55, u - w0[0] + 0.55, 22.5, 23.6)

  // ----------------------------------------------------------- roof vents
  for (const x of [-7.2, -1.9]) for (const y of [-4.2, 4]) box(white, [x, y, 29.9], [X, Y, Z], [1.8, 1.7, 0.8])
  if (detail) {
    for (const s of [-1, 1]) for (const x of [-27, 18.3]) box(white, [x, s > 0 ? 29.5 : -29.5, 28.9], [X, Y, Z], [1.4, 1.4, 0.75])
    for (const s of [-1, 1]) for (const x of [-22, 14.2]) box(white, [x, s * 34.2, 28.8], [X, Y, Z], [1.4, 1.4, 0.75])
    for (const [x, y, w, h] of [[-74.5, 18.3, 2.4, 1.3], [-66.5, 16.2, 1.4, 1], [-75.5, 13, 1.2, 0.8], [-70.3, 2.3, 2.8, 1.3], [-74.8, -4.5, 2.5, 1.2], [-64.5, -12, 1.5, 1.1], [-75.5, -20, 1.4, 0.9], [-80.5, -25.5, 1.5, 0.9], [-59.5, 18.2, 1.4, 0.9], [-54.5, 1, 1.4, 0.9]]) box(white, [x, y, 13.4 + h / 2], [X, Y, Z], [w / 2 + 0.3, w / 2 + 0.3, h / 2])
  }

  const mats: Mat[] = [
    { part: brick, material: finish('joel-brick', 0xa9685c) },
    { part: stone, material: PALETTE.stone },
    { part: mint, material: finish('joel-mint', 0xa8c8b5) },
    { part: white, material: PALETTE.trim },
    { part: glass, material: { name: 'glass', color: 0x72a5c5, roughness: 0.24 } },
    { part: win, material: PALETTE.window },
  ]
  return mats
}

if (import.meta.main) for (const detail of [false, true]) await writeLod(ID, 'Lawrence Joel Veterans Memorial Coliseum', build(detail), { source: 'generators/wsnc-joel-coliseum.ts' }, detail, SHIFT)
