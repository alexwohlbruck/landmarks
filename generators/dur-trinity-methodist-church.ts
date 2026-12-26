/**
 * Trinity United Methodist Church, 215 North Church Street, Durham, NC (Ralph
 * Adams Cram, 1924; steeple 1985): procedural, CC0-1.0, no textures.
 *   bun generators/dur-trinity-methodist-church.ts
 *
 * Frame: x across the nave, y towards the chancel, z up, metres, turned 34.7
 * degrees; the origin is the area centroid of OSM relation/3423713. The OSM
 * outline is simplified and up to 5 m off, so the plan follows the NC OneMap
 * orthophotos, whose years agree with one another. Heights below are written
 * above 125.39 m (Mapterhorn) and stored less G = 0.3, where the map stands the
 * model's base (run terrain.ts with --zoom 13: z15 has no tiles here).
 *
 * Identity: a square stone entry tower with a recessed great window, an arcade
 * band and louvred belfry; on it the grey metal steeple of 1985 with two rings
 * of gabled lucarnes and four needle spikes at the corners; gabled entry bays;
 * a long slate nave with paired lancets; a three-lancet chancel gable beside a
 * tall chimney; a pointed-arch breezeway to the brick education building with
 * its half-timbered oriel gable and dormers.
 *
 * Heights, all from camera fits (no lidar covers Durham; no published height was
 * found). Eight photos were solved together:
 * - steeple tip 53.2 and cross 56.5 (six photos, error about 1.3 m)
 * - corner spikes 37 (0.9), tower parapet 28.4 (0.7), belfry ledge 20.8 (0.6)
 * - entry gables 15.6 and 15.2, transept gable 14.8, nave eave 9.3 (0.4)
 * - chancel gable 21.9 and chimney 22.5 (one photo, about 1)
 * - education building: eaves 9 to 9.3, gables 13 to 14 (one photo each, 0.5)
 * Doubts: the garth side of the nave and the inner faces of the brick ranges
 * are hidden in every photo; their windows repeat the visible sides and their
 * roofs come from the aerials. The west face of the west range is unphotographed.
 * Left out: handrails, downpipes, siren, the free-standing sign and fence.
 *
 * Sources
 * - OSM (ODbL): relation/3423713
 * - Tower and south side (camera fit): Warren LeMay, CC0-1.0
 *   https://commons.wikimedia.org/wiki/File:Trinity_United_Methodist_Church,_Durham,_NC_(49160872413).jpg
 * - West front (camera fit): Warren LeMay, CC0-1.0
 *   https://commons.wikimedia.org/wiki/File:Trinity_United_Methodist_Church,_Durham,_NC_(49160873853).jpg
 * - Steeple from Church Street (camera fit): Warren LeMay, CC0-1.0
 *   https://commons.wikimedia.org/wiki/File:Trinity_United_Methodist_Church,_Durham,_NC_(49161354346).jpg
 * - Steeple from down Church Street (camera fit): Warren LeMay, CC0-1.0
 *   https://commons.wikimedia.org/wiki/File:Church_Street,_Durham,_NC_(49161594067).jpg
 * - Front and entry bays (camera fit): Warren LeMay, CC0-1.0
 *   https://commons.wikimedia.org/wiki/File:Trinity_United_Methodist_Church,_Durham,_NC_(49161590382).jpg
 * - From the north-east lawn (camera fit): Warren LeMay, CC0-1.0
 *   https://commons.wikimedia.org/wiki/File:Trinity_United_Methodist_Church,_Durham,_NC_(49161586952).jpg
 * - South transept and nave (camera fit): Warren LeMay, CC0-1.0
 *   https://commons.wikimedia.org/wiki/File:Trinity_United_Methodist_Church,_Durham,_NC_(49160870143).jpg
 * - Chancel end and education building (camera fit): Warren LeMay, CC0-1.0
 *   https://commons.wikimedia.org/wiki/File:Trinity_United_Methodist_Church,_Durham,_NC_(49160866903).jpg
 * - Breezeway and education building (camera fit): Warren LeMay, CC0-1.0
 *   https://commons.wikimedia.org/wiki/File:Trinity_United_Methodist_Church,_Durham,_NC_(49161592162).jpg
 * - Downtown Durham Historic District Additional Documentation (National Register, 2012): Cynthia de Miranda, Public record, cited for facts
 *   https://files.nc.gov/ncdcr/nr/DH1692ad.pdf
 * - Wikipedia: Trinity United Methodist Church (Durham, North Carolina): CC-BY-SA-4.0
 *   https://en.wikipedia.org/wiki/Trinity_United_Methodist_Church_(Durham,_North_Carolina)
 * - NC OneMap orthophoto, Orthoimagery_Latest: NC OneMap, NC OneMap terms: free and unrestricted use
 *   https://services.nconemap.gov/secure/rest/services/Imagery/Orthoimagery_Latest/ImageServer
 * - NC OneMap orthophoto, Orthoimagery_2016_2019: NC OneMap, NC OneMap terms: free and unrestricted use
 *   https://services.nconemap.gov/secure/rest/services/Imagery/Orthoimagery_2016_2019/ImageServer
 */
import type { V3 } from './mesh'
import { finish, PALETTE } from './palette'
import { arc, bars, block, box, disc, emit, gabled, gableEnd, pane, poly, reveal, sheet, sides, Sunk, surround, undersides, Wall, type Open, type P2 } from './dur-duke-memorial-church'

const G = 0.3 // where the map stands the model's base, above the height datum
const X = 10.65 // the axis of tower and nave
const TY = -11.2 // the tower's centre

function build(D: boolean) {
  undersides(D)
  const stone = new Sunk(G), trim = new Sunk(G), slate = new Sunk(G), brick = new Sunk(G), glass = new Sunk(G), wood = new Sunk(G)
  const n = D ? 8 : 6
  const lancet = (w: Wall, u: number, hw: number, z0: number, top: number, t = 0.2) => {
    const rise = Math.min(hw * 1.7, (top - z0) * 0.4), o: Open = { u, hw, z0, zs: top - rise, rise, n }
    pane(glass, w, o)
    if (t && D) surround(trim, w, o, t, 0.09, z0, false)
  }
  const sash = (w: Wall, u: number, hw: number, z0: number, z1: number, arch = 0.18) => {
    const o: Open = { u, hw, z0, zs: z1 - arch, rise: arch, n: 4 }
    pane(glass, w, o)
    if (D) { bars(trim, w, o, [0], [(z0 + z1) / 2], 0.08); block(trim, w, u - hw - 0.1, u + hw + 0.1, z0 - 0.18, z0, 0, 0.1) }
  }

  // ------------------------------------------------------------ the tower
  const sq = (h: number) => sides(X - h, X + h, TY - h, TY + h)
  const ring = (h: number, z: number) => sq(h).map((w) => w.at(0, z))
  box(stone, X - 3.85, X + 3.85, TY - 3.85, TY + 3.85, 0, 20.9, false)
  // clasping corner piers, stepping in under weathered ledges
  for (const sx of [-1, 1]) for (const sy of [-1, 1]) {
    const q = (h: number, z: number): V3[] => {
      const a = [X + sx * (h - 1.6), X + sx * h].sort((p, r) => p - r), b = [TY + sy * (h - 1.6), TY + sy * h].sort((p, r) => p - r)
      return [[a[0], b[0], z], [a[1], b[0], z], [a[1], b[1], z], [a[0], b[1], z]]
    }
    stone.loft([q(4.35, 0), q(4.35, 3.2), q(4.2, 3.45), q(4.2, 10.1), q(4.1, 10.5), q(4.1, 15.8), q(4.0, 16.3), q(4.0, 20.75)])
  }
  trim.loft([ring(4.12, 20.7), ring(4.12, 20.85), ring(3.76, 21.15)])
  trim.cap(ring(4.12, 20.7), false)
  box(stone, X - 3.74, X + 3.74, TY - 3.74, TY + 3.74, 20.9, 27.3)
  const core = sq(3.85), m = 3.85
  // blind arcade of five arches, every other one glazed; the nave roof hides the north side
  for (const i of [0, 1, 3]) {
    const w = core[i]
    block(trim, w, m - 2.25, m + 2.25, 15.3, 15.6, 0, 0.2, 0.12)
    for (let k = -2; k <= 2; k++) {
      const o: Open = { u: m + k * 0.86, hw: 0.23, z0: 15.7, zs: 17.0, rise: 0.4, n: D ? 6 : 4 }
      if (k % 2 === 0) pane(glass, w, o, 0.1)
      surround(trim, w, o, 0.18, 0.2, 16.9, D)
      if (k < 2) block(trim, w, o.u + 0.37, o.u + 0.49, 15.7, 16.95, 0, 0.18)
    }
  }
  // belfry: three louvred openings to a side
  sq(3.74).forEach((w) => {
    const c = 3.74
    for (const x of [-1.5, 0, 1.5]) {
      const o: Open = { u: c + x, hw: 0.44, z0: 21.35, zs: 24.1, rise: 1.0, n }
      pane(wood, w, o)
      surround(trim, w, o, 0.27, 0.14, 21.35, D)
      if (D) for (let k = 0; k < 8; k++) block(slate, w, o.u - 0.42, o.u + 0.42, 21.5 + k * 0.36, 21.66 + k * 0.36, 0.04, 0.12, 0.08, false)
      if (D) surround(trim, w, { ...o, hw: 0.71, rise: 1.3 }, 0.13, 0.22, 24.0, true)
    }
    block(slate, w, c - 2.3, c + 2.3, 20.95, 21.4, 0, 0.36, 0.4)
    for (const u of [0, 2 * c - 1.15]) block(stone, w, u, u + 1.15, 21, 25.9, 0, 0.12, 0.3, false)
    // battlements
    for (const [a, b] of [[1.75, 2.55], [3.3, 4.18], [4.93, 5.73]]) {
      const p = w.at(a, 0, 0.1), q = w.at(b, 0, -0.35)
      box(trim, Math.min(p[0], q[0]), Math.max(p[0], q[0]), Math.min(p[1], q[1]), Math.max(p[1], q[1]), 27.2, 28.25)
      if (D) disc(stone, w, (a + b) / 2, 27.75, 0.24, 0.14, 8)
    }
    block(trim, w, 0, 2 * c, 26.95, 27.32, 0, 0.1)
  })
  for (const sx of [-1, 1]) for (const sy of [-1, 1]) {
    const c = (r: number, z: number, d = 2.98): V3[] => [[X + sx * d - r, TY + sy * d - r, z], [X + sx * d + r, TY + sy * d - r, z], [X + sx * d + r, TY + sy * d + r, z], [X + sx * d - r, TY + sy * d + r, z]]
    trim.loft([c(0.66, 27.2, 3.2), c(0.66, 28.45, 3.2)]); trim.cap(c(0.66, 28.45, 3.2), true)
    // the corner spikes
    slate.loft([c(0.5, 28.4), c(0.5, 29.75), c(0.36, 29.95), c(0.05, 36.1), c(0.03, 37)])
  }

  // ------------------------------------------------------------ the 1985 steeple
  const oct = (w: number, z: number): V3[] => Array.from({ length: 8 }, (_, k) => {
    const a = ((22.5 + 45 * k) * Math.PI) / 180, r = w / 2 / Math.cos(Math.PI / 8)
    return [X + r * Math.cos(a), TY + r * Math.sin(a), z]
  })
  const wide = (z: number) => { const T: P2[] = [[27.3, 5.4], [33.3, 4.62], [37.8, 3.8], [45.3, 2.44], [53, 0.4]]; for (let i = 0; i < 4; i++) if (z <= T[i + 1][0]) return T[i][1] + ((T[i + 1][1] - T[i][1]) * (z - T[i][0])) / (T[i + 1][0] - T[i][0]); return 0.4 }
  slate.loft([27.3, 33.3, 37.8, 45.3, 53].map((z) => oct(wide(z), z)))
  slate.cap(oct(0.4, 53), true)
  slate.loft([[0.32, 52.2], [0.5, 52.4], [0.14, 53.3], [0.1, 56.4]].map(([w, z]) => oct(w, z)))
  box(slate, X - 0.45, X + 0.45, TY - 0.06, TY + 0.06, 55.55, 55.72, true, true)
  for (const w of sq(0.0001).map((_, i) => i)) {
    const N: P2 = ([[0, -1], [1, 0], [0, 1], [-1, 0]] as P2[])[w]
    for (const [z0, z1, hw, rise] of [[32.2, 35.3, 0.62, 1.6], [40.9, 43.2, 0.44, 1.2]]) {
      const o = wide(z0) / 2 + 0.12, d: P2 = [-N[1], N[0]], c: P2 = [X + N[0] * o, TY + N[1] * o]
      const f = new Wall([c[0] - d[0] * hw, c[1] - d[1] * hw], [c[0] + d[0] * hw, c[1] + d[1] * hw]), k = -1.6
      sheet(slate, f, 0, 2 * hw, z0, [[0, z1], [hw, z1 + rise], [2 * hw, z1]])
      for (const [u, s] of [[0, -1], [2 * hw, 1]] as P2[]) {
        poly(slate, [f.at(u, z0, 0), f.at(u, z1, 0), f.at(u, z1, k), f.at(u, z0, k)], f.dir(s, 0))
        const e = u + s * 0.14
        poly(slate, [f.at(e, z1 - 0.18, 0.12), f.at(hw, z1 + rise + 0.12, 0.12), f.at(hw, z1 + rise + 0.12, k), f.at(e, z1 - 0.18, k)], f.dir(s, 0.6))
        poly(slate, [f.at(e, z1 - 0.18, 0.12), f.at(hw, z1 + rise + 0.12, 0.12), f.at(hw, z1 + rise - 0.2, 0.12), f.at(u, z1 - 0.3, 0.12)], f.n)
        poly(slate, [f.at(e, z1 - 0.18, 0.12), f.at(hw, z1 + rise - 0.2, 0.12), f.at(hw, z1 + rise - 0.2, 0), f.at(e, z1 - 0.18, 0)], f.dir(s, -0.6))
      }
      poly(slate, [f.at(0, z0, 0), f.at(2 * hw, z0, 0), f.at(2 * hw, z0, k), f.at(0, z0, k)], [0, 0, -1])
      const lit = hw > 0.5
      for (const x of lit ? [-0.27, 0.27] : [0]) pane(trim, f, { u: hw + x, hw: lit ? 0.2 : 0.26, z0: z0 + 0.2, zs: z1 - 0.3, rise: 0.45, n: D ? 6 : 4 })
    }
  }

  // ------------------------------------------------------------ the west front, at the foot of the tower
  const f = core[0]
  const great: Open = { u: m, hw: 2.3, z0: 7.75, zs: 12.6, rise: 2.5, n: D ? 14 : 8 }
  pane(trim, f, great, 0.05)
  surround(trim, f, great, 0.26, 0.2, 7.75, D)
  for (const x of [-1.42, 0, 1.42]) { // three lancets under a roundel
    const o: Open = { u: m + x, hw: 0.52, z0: 8.4, zs: 11.55, rise: x ? 0.85 : 1.0, n }
    pane(glass, f, o, 0.1)
    if (D) surround(trim, f, o, 0.12, 0.17, 8.4, true)
  }
  disc(glass, f, m, 13.7, 0.58, 0.1, D ? 16 : 10)
  if (D) arc(trim, f, m, 13.7, 0.58, 0.14, 0.17, 16)
  block(trim, f, m - 2.3, m + 2.3, 7.2, 7.75, 0, 0.36, 0.3)
  const door: Open = { u: m, hw: 1.08, z0: 2.24, zs: 4.8, rise: 1.45, n: D ? 12 : 8 }
  block(trim, f, m - 1.95, m + 1.95, 0, 7.0, 0, 0.12, 0, false)
  block(trim, f, m - 2.05, m + 2.05, 6.85, 7.2, 0, 0.5)
  pane(trim, f, door, 0.14)
  pane(wood, f, { ...door, zs: 4.78, rise: 0 }, 0.17)
  surround(trim, f, door, 0.45, 0.42, 2.24)
  if (D) {
    surround(trim, f, { ...door, hw: 1.53, rise: 1.9 }, 0.14, 0.52, 4.7)
    for (let k = -4; k <= 4; k++) block(trim, f, m + k * 0.45 - 0.09, m + k * 0.45 + 0.09, 6.55, 6.85, 0.1, 0.36)
    for (const x of [-0.5, 0.5]) pane(glass, f, { u: m + x, hw: 0.16, z0: 3.5, zs: 4.1 }, 0.19)
    for (const x of [-1.78, 1.78]) { block(wood, f, m + x - 0.13, m + x + 0.13, 4.1, 4.75, 0.12, 0.42); block(trim, f, m + x - 0.1, m + x + 0.1, 5.2, 6.4, 0.1, 0.2) }
  }
  const N = D ? 8 : 4
  for (let i = 0; i < N; i++) { // rounded steps
    const r = 2.05 + (i * 2.4) / N, z = 2.24 - (i * 0.8) / N, a: V3[] = Array.from({ length: D ? 11 : 7 }, (_, k) => { const t = Math.PI + (Math.PI * k) / (D ? 10 : 6); return [X + r * 1.15 * Math.cos(t), TY - 3.95 + r * Math.sin(t), z] })
    trim.loft([a.map((q): V3 => [q[0], q[1], 0]), a])
    trim.cap(a, true)
  }

  // ------------------------------------------------------------ gabled entry bays either side
  for (const s of [-1, 1]) {
    const x0 = X + s * 3.9, x1 = X + s * 9.35, y0 = -13.0, y1 = -7.0, L = 5.45
    const g = s > 0 ? new Wall([x1, y0], [x1, y1]) : new Wall([x1, y1], [x1, y0]), front = s > 0 ? new Wall([x0, y0], [x1, y0]) : new Wall([x1, y0], [x0, y0]), rear = s > 0 ? new Wall([x1, y1], [x0, y1]) : new Wall([x0, y1], [x1, y1])
    sheet(stone, front, 0, L, 0, 11.6)
    sheet(stone, rear, 0, L, 0, 11.6)
    block(trim, front, 0, L, 10.3, 10.55, 0, 0.08)
    gabled(slate, 'x', -10, Math.min(x0, x1 - s * 0.4), Math.max(x0, x1 - s * 0.4), 15.1, [3.25, 11.35], [3.25, 11.35])
    lancet(front, s > 0 ? 1.6 : L - 1.6, 0.34, 7.75, 9.85)
    gableEnd(stone, trim, g, 0, 6, 0, 11.95, 15.4, 0.55, [], 0.32)
    for (const x of [-0.72, 0, 0.72]) lancet(g, 3 + x, 0.22, 11.0, x ? 12.9 : 13.4, 0.12)
    block(trim, g, 0, 6, 10.2, 10.5, 0, 0.12, 0.1)
    lancet(g, 3, 0.48, 6.5, 9.5)
    for (const u of [0, 5.05]) { block(stone, g, u, u + 0.95, 0, 6.2, 0, 0.75, 0.5, false); block(stone, g, u, u + 0.95, 6, 9.6, 0, 0.42, 0.7, false) }
    if (s > 0) { // the south door
      const d: Open = { u: 3, hw: 0.85, z0: 1.8, zs: 4.0, rise: 1.5, n }
      pane(trim, g, d, 0.06); pane(wood, g, { ...d, rise: 0 }, 0.09); surround(trim, g, d, 0.32, 0.2, 1.8)
      for (let i = 0; i < 2; i++) block(trim, g, 1.8, 4.2, 0, 1.8 - i * 0.2, 0, 0.9 + i * 0.45, 0, false)
    }
  }

  // ------------------------------------------------------------ nave and chancel
  const R = 20.0, H = 8.85, EV = 9.0, half = 4.95, hs = R - (half * (R - EV)) / H
  // the nave's west gable, seen either side of the tower above the entry bays
  sheet(stone, new Wall([X - 8.55, -7.95], [X + 8.55, -7.95]), 0, 17.1, 8, [[0, R - (8.55 * (R - EV)) / H], [8.55, R], [17.1, R - (8.55 * (R - EV)) / H]])
  for (const s of [-1, 1]) {
    const x = (d: number) => X + s * d
    poly(slate, [[X, -8, R], [X, 27.9, R], [x(half), 27.9, hs], [x(half), 24.9, hs], [x(H), 27, EV], [x(H), -7.6, EV], [x(H), -8, EV]], [s, 0, 1])
    poly(slate, [[x(half), 24.9, hs], [x(H), 27, EV], [x(half), 27, EV]], [0, 1, 0.5])
    for (const z of [EV - 0.25]) {
      poly(slate, [[x(H), -7, EV], [x(H), 27, EV], [x(H), 27, z], [x(H), -7, z]], [s, 0, 0])
      poly(slate, [[x(H), -7, z], [x(H), 27, z], [x(H - 0.6), 27, z], [x(H - 0.6), -7, z]], [0, 0, -1])
      poly(slate, [[x(half), 27, EV], [x(H), 27, EV], [x(H), 27, z], [x(half), 27, z]], [0, 1, 0])
    }
    const w = s > 0 ? new Wall([x(8.55), -7.2], [x(8.55), 26.7]) : new Wall([x(8.55), 26.7], [x(8.55), -7.2]), at = (y: number) => (s > 0 ? y + 7.2 : 26.7 - y)
    sheet(stone, w, 0, 33.9, 0, 9.0)
    block(stone, w, 0, 33.9, 0, 2.7, 0, 0.14, 0.1, false)
    // paired lancets between weathered buttresses; the courtyard side is taken to match
    const end = s > 0 ? 12.5 : 7
    for (const y of [-3.4, 0.75, 4.9, 9.1]) if (y < end) {
      const u = at(y)
      block(stone, w, u - 0.45, u + 0.45, 0, 6.0, 0, 1.15, 0.35, false)
      block(stone, w, u - 0.45, u + 0.45, 5.6, 9.0, 0, 0.85, 1.0, false)
    }
    for (const y of [-5.4, -1.3, 2.85, 7.0, 11.0]) if (y < end) for (const k of [-0.52, 0.52]) lancet(w, at(y) + k, 0.36, 4.5, 8.35, 0.13)
    const side = s > 0 ? new Wall([x(8.55), 26.7], [x(half), 26.7]) : new Wall([x(half), 26.7], [x(8.55), 26.7])
    sheet(stone, side, 0, 3.6, 0, 9)
    const up = s > 0 ? new Wall([x(half), 24.5], [x(half), 28.2]) : new Wall([x(half), 28.2], [x(half), 24.5])
    sheet(stone, up, 0, 3.7, 0, hs)
    if (s > 0) { // vestry window and door under its small hood
      sash(side, 1.5, 0.45, 6.6, 8.25, 0)
      pane(wood, side, { u: 2.75, hw: 0.55, z0: 2.4, zs: 4.7 })
      block(slate, side, 2.0, 3.5, 5.1, 5.6, 0, 1.2, 0.4)
      block(trim, side, 1.9, 3.6, 0, 2.4, 0, 1.6, 0, false)
      const o: Open = { u: at(23.9), hw: 0.62, z0: 3, zs: 5.0, rise: 0.95, n }
      pane(trim, w, o); pane(glass, w, { u: o.u, hw: 0.35, z0: 3.2, zs: 5.0 }, 0.1)
    } else sash(side, 2.0, 0.5, 3.6, 5.3, 0)
  }
  { // the chancel's end wall
    const g = new Wall([X + half, 28.2], [X - half, 28.2]), c = half
    gableEnd(stone, trim, g, 0, 2 * c, 0, hs + 0.35, 21.5, 0.55, [], 0.3)
    for (const x of [-1.75, 0, 1.75]) lancet(g, c + x, 0.58, 9.45, x ? 15.2 : 16.2, 0.2)
    disc(glass, g, c, 18.2, 0.75, 0.05, D ? 16 : 10)
    arc(trim, g, c, 18.2, 0.75, 0.2, 0.1, D ? 16 : 10)
    for (const x of [-3.2, 0, 3.1]) sash(g, c + x, x ? 0.38 : 0.55, 3.6, 5.6, 0)
    if (D) block(trim, g, c - 2.6, c + 2.6, 9.0, 9.3, 0, 0.12, 0.08)
    box(stone, X - 6.2, X - 3.75, 26.5, 28.5, 0, 22.2)
    box(trim, X - 6.35, X - 3.6, 26.35, 28.65, 22.2, 22.5, true, true)
  }
  { // south transept: twin two-light windows with a buttress between
    const g = new Wall([23.3, 12.95], [23.3, 21.75]), W = 8.8, c = W / 2
    gabled(slate, 'x', 17.35, 14, 22.9, 14.45, [4.75, 9.15], [4.75, 9.15])
    gableEnd(stone, trim, g, 0, W, 0, 9.75, 14.6, 0.55, [], 0.32)
    for (const [y, a, b] of [[12.95, 19.1, 23.3], [21.75, 23.3, 19.1]]) sheet(stone, new Wall([a, y], [b, y]), 0, 4.2, 0, 9.3)
    block(stone, g, 0, W, 0, 2.7, 0, 0.14, 0.1, false)
    for (const x of [-1.98, 1.98]) {
      const o: Open = { u: c + x, hw: 1.15, z0: 4.05, zs: 7.1, rise: 1.95, n: D ? 12 : 8 }
      pane(trim, g, o, 0.05)
      surround(trim, g, o, 0.2, 0.18, 6.9, D)
      for (const k of [-0.56, 0.56]) pane(glass, g, { u: c + x + k, hw: 0.43, z0: 4.2, zs: 7.0, rise: 0.75, n }, 0.1)
    }
    block(stone, g, c - 0.42, c + 0.42, 0, 8.6, 0, 0.95, 0.5, false)
    block(stone, g, c - 0.42, c + 0.42, 8.0, 10.9, 0, 0.55, 0.8, false)
    for (const u of [0, W - 0.9]) { block(stone, g, u, u + 0.9, 0, 7.2, 0, 0.8, 0.5, false); block(stone, g, u, u + 0.9, 6.7, 9.0, 0, 0.45, 0.7, false) }
  }

  // ------------------------------------------------------------ the breezeway: three pointed arches under a slate roof
  {
    const x0 = -6.6, x1 = 1.3, L = x1 - x0, T = 0.4
    const holes = [1.4, 4.0, 6.6].map((u): Open => ({ u, hw: 0.97, z0: 1.55, zs: 2.85, rise: 1.4, n: D ? 10 : 6 }))
    for (const w of [new Wall([x0, -12.3], [x1, -12.3]), new Wall([x1, -7.4], [x0, -7.4])]) {
      const hs2 = w.d[0] > 0 ? holes : holes.map((h) => ({ ...h, u: L - h.u }))
      sheet(brick, w, 0, L, 0, 5.1, hs2)
      sheet(brick, w, 0, L, 1.55, 5.1, hs2, -T, true)
      for (const h of hs2) { reveal(brick, w, h, 0, -T); surround(trim, w, h, 0.18, 0.08, h.z0, false) }
      if (D) for (const u of [2.7, 5.3]) disc(trim, w, u, 4.35, 0.2, 0.05, 8)
    }
    poly(trim, [[x0, -12.3, 1.55], [x1, -12.3, 1.55], [x1, -7.4, 1.55], [x0, -7.4, 1.55]], [0, 0, 1])
    poly(trim, [[x0, -12.3, 5.0], [x1, -12.3, 5.0], [x1, -7.4, 5.0], [x0, -7.4, 5.0]], [0, 0, -1])
    gabled(slate, 'x', -9.85, x0, x1, 6.7, [2.8, 5.05], [2.8, 5.05], 0.2, 0.4)
  }

  // ------------------------------------------------------------ the education building round the garth
  const A = 9.3 // its eaves
  {
    // west range
    const x0 = -24.3, x1 = -12.2, rx = -18.3
    box(brick, x0, x1, -20, 9.9, 0, A, false)
    gabled(slate, 'y', rx, -19, 9.9, 14.1, [6.3, A], [6.3, A])
    sheet(brick, new Wall([x1, 9.9], [x0, 9.9]), 0, 12.1, 5, [[0, A], [6.0, 14.0], [12.1, A]])
    const gn = new Wall([x1, 9.9], [x0, 9.9])
    for (const u of [8.95, 10.95]) { sash(gn, u, 0.5, 6.9, 8.6); sash(gn, u, 0.5, 3.6, 5.3) }
    sash(gn, 7.0, 0.35, 11.1, 12.5)
    const W = new Wall([x0, 9.9], [x0, -20]), E = new Wall([x1, -7.2], [x1, 9.9]), ds = [7.6, 4.2, 0.7, -2.8, -6.25, -9.9, -13.5]
    ds.forEach((y, i) => {
      // a gabled dormer on each slope; the windows below follow their rhythm
      for (const s of i < 5 ? [-1, 1] : [-1]) {
        const o = 4.35, xf = rx + s * o, zb = 14.1 - (o * 4.8) / 6.3, d = s > 0 ? new Wall([xf, y - 0.7], [xf, y + 0.7]) : new Wall([xf, y + 0.7], [xf, y - 0.7])
        sheet(slate, d, 0, 1.4, zb - 0.1, [[0, zb + 1.45], [0.7, zb + 2.05], [1.4, zb + 1.45]])
        pane(glass, d, { u: 0.7, hw: 0.42, z0: zb + 0.2, zs: zb + 1.4 })
        if (D) bars(trim, d, { u: 0.7, hw: 0.42, z0: zb + 0.2, zs: zb + 1.4 }, [0], [zb + 0.8], 0.07)
        const back = -3
        for (const [u, q] of [[0, -1], [1.4, 1]] as P2[]) {
          poly(slate, [d.at(u, zb - 0.1), d.at(u, zb + 1.45), d.at(u, zb + 1.45, back)], d.dir(q, 0))
          poly(slate, [d.at(u + q * 0.12, zb + 1.38, 0.12), d.at(0.7, zb + 2.12, 0.12), d.at(0.7, zb + 2.12, back), d.at(u + q * 0.12, zb + 1.38, back)], d.dir(q * 0.5, 1))
        }
      }
      for (const [a, b] of [[3.4, 5.2], [6.4, 8.4]]) { sash(W, 9.9 - y, 0.55, a, b); if (i < 5) sash(E, y + 7.2, 0.55, a, b) }
    })
    // the flat between the ranges, and the slope east of it
    poly(trim, [[rx, -18.9, 13.95], [-14.7, -18.9, 13.95], [-14.7, -9.8, 13.95], [rx, -9.8, 13.95]], [0, 0, 1])
    poly(slate, [[-14.7, -18.9, 13.95], [-14.7, -9.8, 13.95], [-9.7, -9.8, 9.2], [-9.7, -18.9, 9.2]], [1, 0, 1])
    poly(slate, [[rx, -18.9, 13.95], [-14.7, -18.9, 13.95], [-9.7, -18.9, 9.2], [rx, -18.9, 9.2]], [0, -1, 0])
    box(brick, -13, -10.2, -19, -9.8, 0, A, false)
    // south range, gabled to the street
    box(brick, -24.4, -9.5, -23.2, -14.7, 0, 9.0, false)
    gabled(slate, 'x', -18.95, -24.2, -9.7, 12.9, [4.5, 8.85], [4.5, 8.85])
    for (const g of [new Wall([-9.5, -23.2], [-9.5, -14.7]), new Wall([-24.4, -14.7], [-24.4, -23.2])]) {
      gableEnd(brick, trim, g, 0, 8.5, 0, 9.0, 12.95, 0.4, [], 0.22)
      for (const u of [2.1, 6.1]) for (const [a, b] of [[3.3, 5.2], [6.4, 8.4]]) sash(g, u, 0.55, a, b)
      sash(g, 4.25, 0.35, 10.2, 11.6)
      if (D) block(trim, g, 0, 8.5, 5.55, 5.85, 0, 0.07)
    }
    const S = new Wall([-24.4, -23.2], [-9.5, -23.2])
    for (const x of [-22.6, -19.6, -17.6, -14.55, -11.5]) for (const [a, b] of [[3.3, 5.2], [6.4, 8.4]]) sash(S, x + 24.4, 0.55, a, b)
    // the half-timbered gable over the breezeway
    const T = new Wall([-6.7, -13.1], [-6.7, -6.7])
    box(brick, -15, -6.7, -13.1, -6.7, 0, 10.8, false)
    gabled(slate, 'x', -9.9, rx, -5.9, 14.0, [3.5, 10.6], [3.5, 10.6])
    sheet(wood, new Wall([-6.2, -13.1], [-6.2, -6.7]), 0, 6.4, 10.75, [[0, 10.9], [3.2, 13.8], [6.4, 10.9]])
    poly(wood, [[-6.7, -13.1, 10.75], [-6.2, -13.1, 10.75], [-6.2, -6.7, 10.75], [-6.7, -6.7, 10.75]], [0, 0, -1])
    const tw = new Wall([-6.2, -13.1], [-6.2, -6.7])
    if (D) for (const x of [-1.6, -0.55, 0.55, 1.6]) { const z = 13.8 - (Math.abs(x) + 0.35) * 0.9; poly(trim, [tw.at(3.2 + x - 0.35, 11.05, 0.05), tw.at(3.2 + x + 0.35, 11.05, 0.05), tw.at(3.2 + x + 0.35, z - 0.45 - (x > 0 ? 0.25 : -0.25), 0.05), tw.at(3.2 + x - 0.35, z - 0.45 - (x > 0 ? -0.25 : 0.25), 0.05)], tw.n) }
    block(wood, T, 2.05, 4.35, 8.2, 10.8, 0, 0.62)
    const ow = new Wall([-6.08, -13.1], [-6.08, -6.7])
    for (const x of [-0.52, 0.52]) { pane(glass, ow, { u: 3.2 + x, hw: 0.45, z0: 8.55, zs: 10.4 }); if (D) bars(trim, ow, { u: 3.2 + x, hw: 0.45, z0: 8.55, zs: 10.4 }, [0], [9.5], 0.06) }
    if (D) for (const u of [2.2, 3.1, 4.0]) block(wood, T, u, u + 0.22, 7.6, 8.2, 0, 0.45)
    if (D) sash(new Wall([-15, -13.1], [-6.7, -13.1]), 6.4, 0.5, 6.4, 8.4)
    // north bay of the west range
    box(brick, -20.4, -13.2, 9.9, 13.6, 0, 9.6, false)
    slate.loft([[-20.7, -12.9, 9, 14, 9.5], [-17.4, -16.2, 9, 10.2, 12.2]].map(([a, b, c, d, z]): V3[] => [[a, c, z], [b, c, z], [b, d, z], [a, d, z]]))
    slate.cap([[-17.4, 9, 12.2], [-16.2, 9, 12.2], [-16.2, 10.2, 12.2], [-17.4, 10.2, 12.2]], true)
  }
  { // the parlour range closing the garth on the north, under crossed hips
    const z0 = 10.4, z1 = 13.4
    box(brick, -13, 2.2, 10.4, 20.3, 0, z0, false)
    box(brick, -9.6, -0.6, 6.9, 10.6, 0, z0, false)
    const e = 0.4
    poly(slate, [[-13 - e, 20.3 + e, z0], [5.4, 20.3 + e, z0], [5.4, 15.6, z1], [-8.6, 15.6, z1]], [0, 1, 1])
    poly(slate, [[-13 - e, 10.4 - e, z0], [5.4, 10.4 - e, z0], [5.4, 15.6, z1], [-8.6, 15.6, z1]], [0, -1, 1])
    poly(slate, [[-13 - e, 10.4 - e, z0], [-13 - e, 20.3 + e, z0], [-8.6, 15.6, z1]], [-1, 0, 1])
    const a = -9.6 - e, b = -0.6 + e, c = (a + b) / 2
    poly(slate, [[a, 6.9 - e, z0], [b, 6.9 - e, z0], [c, 11.0, z1]], [0, -1, 1])
    poly(slate, [[a, 6.9 - e, z0], [c, 11.0, z1], [c, 15.6, z1], [a, 15.6, z0]], [-1, 0, 1])
    poly(slate, [[b, 6.9 - e, z0], [c, 11.0, z1], [c, 15.6, z1], [b, 15.6, z0]], [1, 0, 1])
    for (const w of [new Wall([3, 20.3 + e], [-13 - e, 20.3 + e]), new Wall([-13 - e, 20.3 + e], [-13 - e, 10.4 - e]), new Wall([a, 6.9 - e], [b, 6.9 - e])]) block(slate, w, 0, w.len, z0 - 0.25, z0, -e, 0, 0, true)
    const nw = new Wall([2.2, 20.3], [-13, 20.3])
    for (const x of [-5.3, -7.5, -9.7, -11.7]) for (const [p, q] of [[4.0, 6.0], [7.5, 9.7]]) sash(nw, 2.2 - x, 0.55, p, q)
    const sw = new Wall([-9.6, 6.9], [-0.6, 6.9])
    for (const u of [2, 4.5, 7]) for (const [p, q] of [[4.0, 6.0], [7.5, 9.7]]) sash(sw, u, 0.55, p, q)
    // the stone corner by the chancel, with its arched window
    box(stone, -3.4, 2.3, 20, 21.9, 0, 8.9, false)
    poly(slate, [[-3.7, 22.2, 8.8], [2.6, 22.2, 8.8], [2.6, 20.2, 10.4], [-3.2, 20.2, 10.4]], [0, 1, 1])
    poly(slate, [[-3.7, 22.2, 8.8], [-3.2, 20.2, 10.4], [-3.7, 20.2, 8.8]], [-1, 0, 0.5])
    lancet(new Wall([2.3, 21.9], [-3.4, 21.9]), 4.3, 0.55, 5.2, 8.4)
  }
  return { stone, trim, slate, brick, glass, wood }
}

if (import.meta.main) {
  for (const D of [false, true]) {
    const p = build(D)
    emit('dur-trinity-methodist-church', 'Trinity United Methodist Church, Durham', [
      { part: p.stone, material: finish('tan-ashlar', 0xcbc0ab) },
      { part: p.trim, material: finish('limestone', 0xddd5c4) },
      { part: p.slate, material: finish('slate-and-lead', 0x8d99a5) },
      { part: p.brick, material: finish('tawny-brick', 0xc29c72) },
      { part: p.glass, material: PALETTE.window },
      { part: p.wood, material: finish('dark-timber', 0x645548) },
    ], { osm: 'relation/3423713', bearing: 34.7, height: 56.1 }, D)
  }
}
