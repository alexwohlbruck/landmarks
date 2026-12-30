/**
 * First Presbyterian Church, 305 East Main Street at Roxboro Street, Durham,
 * NC (Milburn, Heister and Company, 1916; Parish House 1922; Weekday School
 * 1964), a contributing building of the Downtown Durham Historic District:
 * procedural, CC0-1.0, no textures.
 *   bun generators/dur-first-presbyterian-church.ts
 *
 * Frame: x along Main Street, y away from it, z up, metres, turned 35.23
 * degrees; the origin is the area centroid of OSM way/34415865. Heights are
 * written above a datum 0.2 m under the pavement in front of the church and
 * stored 0.3 m higher. Main Street is the low side: the ground rises about 2 m
 * to the back of the lot, where the walls run down into it.
 *
 * Identity: brown-red brick banded with cream stone; two square towers either
 * side of a stepped stone gable; a great window deep under one Tudor arch, two
 * buttresses standing in the opening; a low stone porch of three Tudor arches
 * with a panelled parapet; a long slate roof over buttressed bays. The gabled
 * Parish House stands beside it, the orange-brick school behind.
 *
 * Heights: no lidar covers Durham and no published height was found. All come
 * from cameras solved together on shared points, the plan held to the aerial.
 * Brick courses measured in the solved photos come out at 0.070 to 0.074 m
 * (standard 0.0677 to 0.070), so the scale is good to about 5%.
 * - towers 19.5, gable 22.2, great arch 16.4, porch floor 1.85, porch parapet
 *   6.55 and 7.45 (three photos, 0.5 m or better between themselves)
 * - nave eave 12.8 and ridge 20.3, chancel eave 16.8 (one side photo tied to
 *   the others; about 0.7 m)
 * - school 10.15, west link 6.95 (the same side photo)
 * - Parish House: gable 15.35, shoulders 11.75, from its own two photos; set
 *   1.0 m up from their datum to agree with the church photo that shows it
 * - link to the Parish House 6.2 and the block behind it 10.6: one weaker fit
 *   (8 px), about 1 m
 * Plan: the NC OneMap orthophotos, which agree with one another. The OSM outline
 * draws the courts behind the church differently and puts the nave about 1 m east.
 * Estimated: the other flat blocks at the back (8.2 to 8.6 m).
 * Doubts: no photo shows the back or the east side, so those walls are plain. The
 * school's street front is hidden too; its seven tall arched bays follow the
 * National Register description, their number is a guess.
 * Left out: ornament on the arches, shields, the plaque and its small text, iron
 * railings, quoins of the brick panels, the lead cames of the windows.
 *
 * Sources
 * - OSM (ODbL): way/34415865
 * - Street front (camera fit): Warren LeMay, CC0-1.0
 *   https://commons.wikimedia.org/wiki/File:First_Presbyterian_Church,_Durham,_NC_(49161601847).jpg
 * - From the south-west (camera fit): Warren LeMay, CC0-1.0
 *   https://commons.wikimedia.org/wiki/File:First_Presbyterian_Church,_Durham,_NC_(49161599362).jpg
 * - From the south-east (camera fit): Warren LeMay, CC0-1.0
 *   https://commons.wikimedia.org/wiki/File:First_Presbyterian_Church,_Durham,_NC_(49160885283).jpg
 * - West side, link and school from Roxboro Street (camera fit): Warren LeMay, CC0-1.0
 *   https://commons.wikimedia.org/wiki/File:First_Presbyterian_Church,_Durham,_NC_(49161608422).jpg
 * - Parish House front (camera fit): Warren LeMay, CC0-1.0
 *   https://commons.wikimedia.org/wiki/File:First_Presbyterian_Church,_Durham,_NC_(49160888123).jpg
 * - Parish House from the south-west (camera fit): Warren LeMay, CC0-1.0
 *   https://commons.wikimedia.org/wiki/File:First_Presbyterian_Church,_Durham,_NC_(49161606722).jpg
 * - Parish House and link (camera fit): Warren LeMay, CC0-1.0
 *   https://commons.wikimedia.org/wiki/File:First_Presbyterian_Church,_Durham,_NC_(49160888428).jpg
 * - Downtown Durham Historic District Additional Documentation (National Register, 2012): Cynthia de Miranda, Public record, cited for facts
 *   https://files.nc.gov/ncdcr/nr/DH1692ad.pdf
 * - Open Durham: First Presbyterian Church (1916): Open Durham, Cited for facts
 *   https://www.opendurham.org/buildings/first-presbyterian-church-1916
 * - NC Architects & Builders: Michael Heister: NC State University Libraries, Cited for facts
 *   https://ncarchitects.lib.ncsu.edu/people/P000451
 * - NC OneMap orthophoto, Orthoimagery_Latest: NC OneMap, NC OneMap terms: free and unrestricted use
 *   https://services.nconemap.gov/secure/rest/services/Imagery/Orthoimagery_Latest/ImageServer
 * - NC OneMap orthophoto, Orthoimagery_2016_2019: NC OneMap, NC OneMap terms: free and unrestricted use
 *   https://services.nconemap.gov/secure/rest/services/Imagery/Orthoimagery_2016_2019/ImageServer
 */
import { finish, PALETTE } from './palette'
import type { V3 } from './mesh'
import { bars, beam, block, box, emit, gabled, pane, poly, reveal, sheet, sides, Sunk, surround, undersides, Wall, type Open, type P2 } from './dur-duke-memorial-church'

/** The height datum above the model's base. */
const G = -0.3
/** The lowest level any wall runs down to. */
const LOW = G
/** The church's axis, and its front wall. */
const A = -5.2, YF = -31.5
/** The parish house's middle, front wall, and its photos' datum above the church's. */
const C = 19.4, YP = -19.2, U = 1

function build(D: boolean) {
  undersides(D)
  const part = () => new Sunk(G)
  const brick = part(), stone = part(), slate = part(), glass = part(), door = part(), orange = part(), lamp = part(), flat = D ? part() : slate
  const n = D ? 10 : 6
  const up: V3 = [0, 0, 1]
  /** A prism over a plan polygon, given anticlockwise. */
  const prism = (p: typeof brick, q: P2[], z0: number, z1: number, top: typeof brick | null = p) => {
    q.forEach((a, i) => { const w = new Wall(a, q[(i + 1) % q.length]); sheet(p, w, 0, w.len, z0, z1) })
    if (top) poly(top, q.map(([x, y]): V3 => [x, y, z1]), up)
  }
  /** A flat-roofed block behind a coping. */
  const flatBlock = (p: typeof brick, x0: number, x1: number, y0: number, y1: number, z1: number, cope = stone) => {
    box(p, x0, x1, y0, y1, LOW, z1 - 0.3, false)
    box(cope, x0 - 0.12, x1 + 0.12, y0 - 0.12, y1 + 0.12, z1 - 0.3, z1, false, D)
    const t = 0.35, r = (d: number, z: number): V3[] => [[x0 + d, y0 + d, z], [x1 - d, y0 + d, z], [x1 - d, y1 - d, z], [x0 + d, y1 - d, z]]
    if (D) { // the coping's top, its inner face and the sunk roof
      const o = r(-0.12, z1), i = r(t, z1), b = r(t, z1 - 0.45)
      o.forEach((v, k) => { const l = (k + 1) % 4; poly(cope, [v, o[l], i[l], i[k]], up); poly(cope, [i[k], i[l], b[l], b[k]], [(x0 + x1) / 2 - (i[k][0] + i[l][0]) / 2, (y0 + y1) / 2 - (i[k][1] + i[l][1]) / 2, 0]) })
      poly(flat, b, up)
    } else poly(flat, r(-0.12, z1), up)
  }
  const long = (x: number, s: number, y0: number, y1: number) => (s > 0 ? new Wall([x, y0], [x, y1]) : new Wall([x, y1], [x, y0]))
  /** A stone-framed sash window: hw, sill, head. */
  const sash = (w: Wall, u: number, hw: number, z0: number, z1: number, lights = 2) => {
    const o = { u, hw, z0, zs: z1 }
    pane(glass, w, o, 0.06)
    surround(stone, w, { ...o, z0: z0 - 0.02 }, 0.28, 0.1, z0 - 0.02, D)
    if (!D) return
    block(stone, w, u - hw - 0.32, u + hw + 0.32, z0 - 0.24, z0, 0, 0.16)
    bars(stone, w, o, Array.from({ length: lights - 1 }, (_, i) => -hw + (2 * hw * (i + 1)) / lights), [(z0 + z1) / 2], 0.09, 0.08)
  }
  /** Sloping stones along a stepped gable line, `back` deep. */
  const coping = (w: Wall, line: P2[], back: number, h = 0.3) => {
    for (let i = 0; i + 1 < line.length; i++) {
      const [a, b] = [line[i], line[i + 1]]
      if (b[0] - a[0] < 0.1) continue
      beam(stone, w.at(a[0], a[1] - 0.05, 0.14), w.at(b[0], b[1] - 0.05, 0.14), [-w.n[0], -w.n[1], 0], back + 0.28, h)
    }
  }
  const mirror = (l: P2[]): P2[] => [...l, ...l.map(([u, z]): P2 => [-u, z]).reverse()]

  // ------------------------------------------------------------ nave and chancel under one slate roof
  const NV = 9.0, CH = 4.1, YN = -3.6, YC = 3.4, EAVE = 12.77, RIDGE = 20.3
  gabled(slate, 'y', A, YF + 0.6, YN + 0.3, RIDGE, [NV + 0.5, EAVE], [NV + 0.5, EAVE])
  gabled(slate, 'y', A, YN + 0.3, YC + 0.3, RIDGE, [CH + 0.35, 16.79], [CH + 0.35, 16.79])
  const rear = new Wall([A + NV, YN], [A - NV, YN]), end = new Wall([A + CH, YC], [A - CH, YC])
  sheet(brick, rear, 0, 2 * NV, LOW, [[0, 12.7], [NV, 20.0], [2 * NV, 12.7]])
  sheet(brick, end, 0, 2 * CH, LOW, [[0, 16.7], [CH, 20.0], [2 * CH, 16.7]])
  const bays = [-6.3, -10, -13.65, -17.25, -20.9, -24.5, -28.3], piers = [-4.4, -8.15, -11.85, -15.45, -19.1, -22.7, -26.4]
  for (const s of [-1, 1]) {
    const c = long(A + s * CH, s, YN, YC); sheet(brick, c, 0, c.len, LOW, 16.75); block(stone, c, s > 0 ? 0 : -0.3, c.len + (s > 0 ? 0.3 : 0), 16.42, 16.77, 0, 0.38)
    const w = long(A + s * NV, s, YF + 1.6, YN), at = (y: number) => (s > 0 ? y - (YF + 1.6) : YN - y)
    sheet(brick, w, 0, w.len, LOW, 12.5)
    block(stone, w, -0.6, w.len + 0.3, 12.38, 12.75, 0, 0.53) // the white cornice under the eave
    bays.forEach((y, i) => {
      const o: Open = { u: at(y), hw: 1.02, z0: i === 6 ? 7.9 : i ? 5.35 : 7.25, zs: 10.45, rise: 0.72, n }
      pane(glass, w, o)
      surround(stone, w, { ...o }, 0.42, 0.13, 10.35, D)
      surround(stone, w, o, D ? 0.13 : 0, 0.1, o.z0, false)
      bars(stone, w, o, [0], [9.15], D ? 0.15 : 0.2, 0.1)
      if (D) {
        bars(stone, w, { ...o, z0: 9.15 }, [-0.51, 0.51], [], 0.1, 0.1)
        bars(stone, w, o, [], i % 6 ? [6.5] : [], 0.1, 0.1)
        block(stone, w, o.u - 0.18, o.u + 0.18, 11.45, 11.75, 0, 0.18)
        if (i > 2 && i < 6) pane(glass, w, { u: o.u, hw: 0.3, z0: 3.1, zs: 4.6 }), surround(stone, w, { u: o.u, hw: 0.3, z0: 3.1, zs: 4.6 }, 0.17, 0.09, 3.1, false)
      }
    })
    if (D) for (const [a, b] of [...piers.slice(0, -1).map((y, i): P2 => [y, piers[i + 1]])]) block(stone, w, Math.min(at(a), at(b)), Math.max(at(a), at(b)), 5.05, 5.3, 0, 0.09)
    for (const y of piers) { // stepped buttresses
      const u = at(y)
      block(brick, w, u - 0.44, u + 0.44, LOW, 10.3, 0, 0.95, 0, false)
      block(stone, w, u - 0.5, u + 0.5, 10.25, 10.75, 0, 1.0, 0.4)
      block(brick, w, u - 0.44, u + 0.44, 10.6, 11.9, 0, 0.36, 0, false)
      block(stone, w, u - 0.48, u + 0.48, 11.85, 12.42, 0, 0.42, 0.15)
    }
  }
  box(brick, A - 0.1, A + 1.4, 1.6, 3.1, 19.0, 21.4, false); box(stone, A - 0.2, A + 1.5, 1.5, 3.2, 21.35, 21.7, true, true)

  // ------------------------------------------------------------ the street front: u from 0 to 20, the axis at 10
  const F = new Wall([A - 10, YF], [A + 10, YF]), M = 10
  const line = mirror([[-5.7, 18.5], [-4.35, 18.5], [-2.72, 19.85], [-2.7, 20.55], [-1.85, 20.55], [-0.94, 21.4], [-0.92, 22.0]]).map(([u, z]): P2 => [M + u, z])
  const great: Open = { u: M, hw: 4.6, z0: 12.9, zs: 13.85, rise: 2.5, n: D ? 16 : 10 }
  sheet(stone, F, M - 5.7, M + 5.7, 12.9, line, [great])
  for (const s of [-1, 1]) sheet(brick, F, s < 0 ? M - 5.7 : M + 4.6, s < 0 ? M - 4.6 : M + 5.7, 6, 12.9)
  sheet(stone, F, M - 5.7, M + 5.7, 12.0, line, [], -0.7, true)
  coping(F, line, 0.7)
  for (const s of [-1, 1]) for (const [u, z0, z1] of [[2.71, 19.8, 20.85], [0.93, 21.3, 22.3]]) box(stone, A + s * u - 0.13, A + s * u + 0.13, YF - 0.14, YF + 0.84, z0, z1)
  // the deep arch, the wall at its back, and the great window
  const IN = -1.25
  reveal(stone, F, great, 0, IN, false)
  for (const s of [-1, 1]) { // brick jambs under the arch, stepping in once
    const u = M + s * 4.6, v = M + s * 4.45
    poly(brick, [F.at(u, 6.6, 0), F.at(u, 12.95, 0), F.at(u, 12.95, IN), F.at(u, 6.6, IN)], [-s, 0, 0])
    block(brick, F, Math.min(v, v - s * 0.12), Math.max(v, v - s * 0.12) + 0.02, 6.6, 12.9, IN, -0.5, 0, false)
  }
  sheet(stone, F, M - 4.6, M + 4.6, 6.6, 16.4, [], IN)
  poly(stone, [F.at(M - 4.6, 6.6, IN), F.at(M + 4.6, 6.6, IN), F.at(M + 4.6, 6.6), F.at(M - 4.6, 6.6)], up) // the recess's floor, down to the porch roof
  sheet(stone, F, M - 4.6, M + 4.6, 5.7, 6.6)
  surround(stone, F, great, 0.3, 0.2, 13.6, D)
  const mid: Open = { u: M, hw: 1.95, z0: 7.3, zs: 14.2, rise: 0.95, n }
  pane(glass, F, mid, IN + 0.05)
  bars(stone, F, mid, [-0.65, 0.65], [9.7, 12.2], D ? 0.16 : 0.24, IN + 0.1)
  if (D) { bars(stone, F, { ...mid, z0: 12.2 }, [-1.3, 0, 1.3], [11.4, 13.4], 0.12, IN + 0.1); surround(stone, F, mid, 0.14, IN + 0.14, 7.3, false) }
  for (const s of [-1, 1]) {
    const o: Open = { u: M + s * 3.75, hw: 0.55, z0: 7.3, zs: 13.3, rise: 0.4, n }
    pane(glass, F, o, IN + 0.05)
    if (D) bars(stone, F, o, [], [9.2, 10.9, 12.0], 0.12, IN + 0.1), bars(stone, F, { ...o, z0: 12.0 }, [0], [], 0.1, IN + 0.1)
    // buttress in the arch, then the thin shaft it carries up the gable
    const b = M + s * 2.4
    block(brick, F, b - 0.45, b + 0.45, 6.6, 12.5, IN, 0.42, 0, false); block(stone, F, b - 0.5, b + 0.5, 12.4, 13.1, IN, 0.48, 0.35)
    block(stone, F, b - 0.16, b + 0.16, 12.9, 21.0, -0.3, 0.26)
    block(stone, F, M + s * 4.62 - 0.17, M + s * 4.62 + 0.17, 12.9, 18.9, 0, 0.3)
    if (D) block(stone, F, b - 0.48, b + 0.48, 10.2, 10.75, IN, 0.47)
  }
  // brick showing between the gable's stones
  const panel = (u0: number, u1: number, z0: number, z1: number) => pane(brick, F, { u: M + (u0 + u1) / 2, hw: (u1 - u0) / 2, z0, zs: z1 }, 0.04)
  panel(-1.95, 1.95, 17.05, 17.8)
  for (const s of [-1, 1]) for (const [a, b, z0, z1] of [[2.75, 4.25, 17.05, 17.8], [2.75, 4.25, 15.95, 16.65], [2.75, 3.4, 18.15, 19.2], [0.95, 1.9, 18.2, 19.95]] as const) panel(s > 0 ? a : -b, s > 0 ? b : -a, z0, z1)
  // the carved niche under the gable's crest
  for (const u of [-0.62, -0.22, 0.22, 0.62]) if (D || Math.abs(u) > 0.5) block(stone, F, M + u - 0.09, M + u + 0.09, 18.0, 21.6, 0, 0.24)
  block(stone, F, M - 0.8, M + 0.8, 17.85, 18.1, 0, 0.32)
  block(stone, F, M - 0.8, M + 0.8, 21.5, 21.85, 0, 0.28)

  // the two towers, each in three stages
  for (const s of [-1, 1]) {
    const cx = A + s * 7.33, y0 = -31.76
    const stage = (p: typeof brick, h: number, z0: number, z1: number, o = 0, cap = false, base = false) => box(p, cx - h - o, cx + h + o, y0 - o, y0 + 1.92 + o, z0, z1, cap, base)
    stage(brick, 1.98, LOW, 13.0)
    stone.loft([[1.98, 0.08, 13.0], [1.98, 0.08, 13.15], [1.9, 0, 13.5]].map(([h, o, z]): V3[] => [[cx - h - o, y0 - o, z], [cx + h + o, y0 - o, z], [cx + h + o, y0 + 1.92 + o, z], [cx - h - o, y0 + 1.92 + o, z]]))
    stage(brick, 1.88, 13.5, 15.9)
    stage(stone, 1.88, 14.5, 14.82, 0.05, true, D)
    stage(stone, 1.88, 15.85, 16.1, 0.12, true, true)
    stage(stone, 1.72, 16.1, 19.2)
    stage(stone, 1.72, 18.4, 18.6, 0.14, true, true)
    stage(stone, 1.72, 19.05, 19.25, 0.14, true, true)
    stage(stone, 1.66, 19.2, 19.5, 0, true)
    const ws = sides(cx - 1.72, cx + 1.72, y0, y0 + 1.92)
    for (const [i, w] of sides(cx - 1.88, cx + 1.88, y0, y0 + 1.92).entries()) if (i === 0) pane(stone, w, { u: 1.88, hw: 0.55, z0: 13.5, zs: 15.9 }, 0.06)
    ws.forEach((w, i) => {
      const L = w.len, wide = i % 2 === 0
      const cols: P2[] = wide ? [[0.6, 1.24], [L - 1.24, L - 0.6]] : [[0.5, L - 0.5]]
      for (const [a, b] of cols) { pane(brick, w, { u: (a + b) / 2, hw: (b - a) / 2, z0: 16.25, zs: 18.3 }, 0.05); if (D) pane(brick, w, { u: (a + b) / 2, hw: (b - a) / 2, z0: 18.68, zs: 19.0 }, 0.05) }
      if (wide) for (const u of [-0.3, 0.3]) { // the pair of shafts up the middle
        block(stone, w, L / 2 + u - 0.09, L / 2 + u + 0.09, i ? 16.1 : 13.2, 19.05, 0, i ? 0.16 : 0.24)
      }
      if (D) for (const u of [0.32, L - 0.32]) block(stone, w, u - 0.09, u + 0.09, 16.1, 18.75, 0, 0.16)
    })
    // the broad buttress on the front, with its one slit window
    const f = new Wall([cx - 1.2, y0], [cx + 1.2, y0])
    block(brick, f, 0, 2.4, LOW, 12.65, 0, 0.36, 0, false)
    block(stone, f, -0.08, 2.48, 12.6, 12.95, 0, 0.46, 0.15)
    block(stone, f, -0.02, 2.42, 10.3, 10.8, 0, 0.4)
    stage(stone, 1.98, 10.3, 10.8, 0.05, D, D)
    const o = { u: 1.2, hw: 0.26, z0: 8.15, zs: 10.0 }
    pane(glass, f, o, 0.4); surround(stone, f, o, D ? 0.22 : 0.3, 0.44, o.z0, D)
    if (D) block(stone, f, 0.65, 1.75, 7.92, 8.15, 0.3, 0.5)
    // the stair pavilion beside it: three canted sides under a stone coping
    const k = s, q: P2[] = [[9.1, -25.6], [10.5, -25.6], [12.0, -27.2], [12.0, -31.7], [9.1, -31.7]].map(([u, y]): P2 => [A + k * u, y])
    const ring = k > 0 ? [...q].reverse() : q, grow = (d: number) => ring.map(([x, y]): P2 => [x + k * (Math.abs(x - A) > 9.2 ? d : 0), y + (y > -28 ? d : -d)])
    prism(brick, ring, LOW, 7.45, null)
    prism(stone, grow(0.1), 7.4, 7.9, flat)
    if (D) {
      prism(stone, grow(0.04), 5.7, 6.1, null); prism(stone, grow(0.08), LOW, 1.9)
      const w = long(A + k * 12, k, -31.7, -27.2)
      for (const u of [1.2, 3.3]) sash(w, u, 0.42, 3.1, 4.8, 1)
      const nw = k > 0 ? new Wall([A + 12, -27.2], [A + 10.5, -25.6]) : new Wall([A - 10.5, -25.6], [A - 12, -27.2])
      sash(nw, nw.len / 2, 0.3, 3.1, 4.8, 1)
    }
  }

  // ------------------------------------------------------------ the stone porch: three Tudor arches under a panelled parapet
  const Y0 = -33.4, W = 10.6, P = new Wall([A - W, Y0], [A + W, Y0]), FL = 1.85
  const arches: Open[] = [[-4.35, 1.22, 4.3, 0.75], [0, 1.6, 4.85, 0.85], [4.35, 1.22, 4.3, 0.75]].map(([x, hw, zs, rise]) => ({ u: W + x, hw, z0: FL, zs, rise, n: D ? 12 : 8 }))
  sheet(stone, P, 0, 2 * W, LOW, 6.55, arches)
  sheet(stone, P, W - 2.3, W + 2.3, 6.5, 7.45)
  for (const s of [-1, 1]) {
    const w = long(A + s * W, s, Y0, YF); sheet(stone, w, 0, w.len, LOW, 6.55)
    const c = long(A + s * 2.3, s, Y0, Y0 + 0.4); sheet(stone, c, 0, 0.4, 6.5, 7.45)
  }
  poly(stone, [P.at(W - 2.3, 7.45), P.at(W + 2.3, 7.45), P.at(W + 2.3, 7.45, -0.4), P.at(W - 2.3, 7.45, -0.4)], up)
  if (D) sheet(stone, P, W - 2.3, W + 2.3, 5.9, 7.45, [], -0.4, true)
  // the parapet's top and back, and the sunk roof
  if (D) {
    poly(stone, [P.at(0, 6.55), P.at(2 * W, 6.55), P.at(2 * W, 6.55, -0.4), P.at(0, 6.55, -0.4)], up)
    sheet(stone, P, 0, 2 * W, 5.85, 6.55, [], -0.4, true)
    poly(flat, [P.at(0, 5.9, -0.4), P.at(2 * W, 5.9, -0.4), P.at(2 * W, 5.9, YF * -1 + Y0), P.at(0, 5.9, YF * -1 + Y0)].map(([x, , z], i): V3 => [x, i < 2 ? Y0 + 0.4 : YF + 0.2, z]), up)
  } else poly(stone, [[A - W, Y0, 6.55], [A + W, Y0, 6.55], [A + W, YF, 6.55], [A - W, YF, 6.55]], up)
  block(stone, P, 0, W - 2.3, 5.45, 5.65, 0, 0.12); block(stone, P, W + 2.3, 2 * W, 5.45, 5.65, 0, 0.12); block(stone, P, W - 2.3, W + 2.3, 6.2, 6.4, 0, 0.12)
  block(stone, P, W - 0.62, W + 0.62, 7.3, 7.85, -0.4, 0.08)
  for (const a of arches) {
    reveal(stone, P, a, 0, -1.55, false)
    surround(stone, P, a, 0.26, 0.12, a.zs - 0.1, D)
    pane(door, P, { ...a, zs: a.zs, rise: a.rise }, -1.5)
    if (D) { bars(stone, P, a, [], [4.1], 0.12, -1.45); for (const x of [-0.5, 0.5]) pane(glass, P, { u: a.u + x * a.hw, hw: 0.14, z0: 2.7, zs: 3.8 }, -1.46) }
    poly(stone, [P.at(a.u - a.hw, FL, 0), P.at(a.u + a.hw, FL, 0), P.at(a.u + a.hw, FL, -1.55), P.at(a.u - a.hw, FL, -1.55)], up)
  }
  for (const s of [-1, 1]) for (const [x, z] of [[2.3, 8.05], [6.15, 7.1], [8.75, 7.1]]) { // buttresses with gabled heads
    const u = W + s * x
    block(stone, P, u - 0.42, u + 0.42, LOW, 5.65, 0, 0.5, 0.3, false)
    const h = z - 0.32, q = [-0.36, 0.36]
    block(stone, P, u + q[0], u + q[1], 5.4, h, -0.4, 0.22, 0, false)
    for (const o of [0.26, -0.44]) poly(stone, [P.at(u - 0.44, h, o), P.at(u + 0.44, h, o), P.at(u, z, o)], o > 0 ? P.n : [0, 1, 0])
    for (const t of [-1, 1]) poly(stone, [P.at(u + t * 0.44, h, 0.26), P.at(u, z, 0.26), P.at(u, z, -0.44), P.at(u + t * 0.44, h, -0.44)], [t, 0, 0.7])
    if (D && x === 6.15) { // the little lancet triplets and the pale painted side doors in the end bays
      const m = W + s * 7.45, o = { u: m, hw: 0.45, z0: 4.1, zs: 4.95 }
      pane(glass, P, o); bars(stone, P, o, [-0.15, 0.15], [], 0.07); surround(stone, P, o, 0.1, 0.08, 4.1, false)
      const d: Open = { u: m, hw: 0.45, z0: 0.6, zs: 2.45, rise: 0.4, n: 6 }
      pane(stone, P, d, 0.06); surround(stone, P, d, 0.12, 0.12, 0.6, true)
    }
  }
  if (D) { // the parapet's sunk panels, as the ribs between them
    for (const s of [-1, 1]) for (const [a, b, z0, z1, k] of [[2.75, 5.75, 5.65, 6.35, 5], [6.55, 8.35, 5.65, 6.35, 3], [0.62, 1.9, 6.4, 7.3, 2]] as const) for (let i = 0; i <= k; i++) { const u = W + s * (a + ((b - a) * i) / k); block(stone, P, u - 0.06, u + 0.06, z0, z1, 0, 0.1, 0, false) }
    block(stone, P, W - 8.4, W - 2.65, 6.35, 6.6, 0, 0.12); block(stone, P, W + 2.65, W + 8.4, 6.35, 6.6, 0, 0.12); block(stone, P, W - 1.95, W + 1.95, 7.28, 7.5, 0, 0.1)
  }
  const N = D ? 8 : 4
  for (let i = 0; i < N; i++) block(stone, P, W - 5.9 + 0.0, W + 5.9, LOW, FL - (i * 1.65) / N, 0, 0.6 + (i * 1.75) / (N - 1), 0, false)
  for (const s of [-1, 1]) block(stone, P, W + s * 6.25 - 0.42, W + s * 6.25 + 0.42, LOW, 1.65, 0, 1.5, 0, false)

  if (D) for (const s of [-1, 1]) { // the globe lamps on the step blocks; the post carries on through the globe
    const x = A + s * 6.25, y = Y0 - 1.0, oct = (r: number, z: number): V3[] => Array.from({ length: 8 }, (_, i) => [x + r * Math.cos((i * Math.PI) / 4), y + r * Math.sin((i * Math.PI) / 4), z])
    door.loft([[0.2, 1.65], [0.2, 1.95], [0.08, 2.1], [0.08, 4.1], [0.16, 4.2], [0.05, 4.3], [0.05, 4.78]].map(([r, z]) => oct(r, z))); door.cap(oct(0.05, 4.78), true)
    lamp.loft([[0.12, 4.2], [0.27, 4.32], [0.3, 4.5], [0.25, 4.67], [0.05, 4.78]].map(([r, z]) => oct(r, z)))
  }

  // ------------------------------------------------------------ west link and its lobby, towards Roxboro Street
  flatBlock(brick, -23.6, A - NV, -8.3, -3.5, 6.95)
  const S = new Wall([-23.6, -8.3], [A - NV, -8.3]), V = new Wall([-23.6, -3.5], [-23.6, -8.3])
  for (const [w, us] of [[S, [1.9, 4.6, 7.4]], [V, [1.3, 3.4]]] as [Wall, number[]][]) for (const u of us) {
    const o: Open = { u, hw: 0.62, z0: w === V && u < 2 ? 1.9 : 2.5, zs: 4.75, rise: 0.5, n }
    pane(w === V && u < 2 && D ? door : glass, w, o); surround(stone, w, o, 0.26, 0.12, o.z0, D)
    if (D) bars(stone, w, o, w === V && u < 2 ? [] : [0], [w === V && u < 2 ? 4.4 : 3.5], 0.09, 0.09)
  }
  if (D) { block(stone, S, 0, S.len, 5.65, 5.95, 0, 0.08); for (const u of [0.35, 3.25, 6.0]) block(brick, S, u - 0.32, u + 0.32, LOW, 6.6, 0, 0.35), block(stone, S, u - 0.36, u + 0.36, 6.55, 7.35, -0.1, 0.42, 0.25) }
  // the white-arched breezeway to the school
  box(stone, -20.2, -16.4, -3.5, 2.9, LOW, 5.6, false); box(flat, -20.2, -16.4, -3.5, 2.9, 5.55, 5.62)
  const B = new Wall([-20.2, 2.9], [-20.2, -3.5])
  for (const u of [1.65, 4.75]) pane(glass, B, { u, hw: 1.15, z0: 0.6, zs: 3.7, rise: 1.15, n })

  // ------------------------------------------------------------ the Weekday School, 1964: orange brick in curved bays
  const sx0 = -25.7, sx1 = -8.9, sy0 = 2.9, sy1 = 36.4, T = 10.15
  box(orange, sx0, sx1, sy0, sy1, LOW, T - 0.35, false)
  box(stone, sx0 - 0.45, sx1 + 0.45, sy0 - 0.45, sy1 + 0.45, T - 0.35, T, false, true); box(flat, sx0 - 0.45, sx1 + 0.45, sy0 - 0.45, sy1 + 0.45, T - 0.02, T)
  const street = new Wall([sx0, sy1], [sx0, sy0]), k = 7, bw = street.len / k
  for (let i = 0; i < k; i++) {
    const o: Open = { u: bw * (i + 0.5), hw: bw * 0.27, z0: 1.8, zs: T - 0.6 - bw * 0.28, rise: bw * 0.27, n }
    pane(glass, street, o); surround(stone, street, o, 0.2, 0.14, o.z0, D)
    if (D) bars(stone, street, o, [0], [4.2, 5.6], 0.14, 0.1)
  }
  { const w = new Wall([sx0, sy0], [sx1, sy0]); block(stone, w, 0.35, 0.95, LOW, T - 0.4, 0, 0.1, 0, false) } // the tall white slot by the corner
  if (D) for (const [x, y, w, d] of [[-15.9, 9.6, 1.6, 2.4], [-13.4, 9.7, 1.5, 2.2], [-11, 9.6, 1.4, 2.3], [-15.8, 5.2, 1.6, 2.2], [-11, 5.0, 1.5, 2.2]]) box(flat, x - w / 2, x + w / 2, y - d / 2, y + d / 2, T, T + 1.5) // roof plant

  // flat-roofed rooms between the school and the parish house
  flatBlock(brick, sx1, 5.1, YC, 15.8, 8.2)
  flatBlock(brick, 3.4, 10.8, -1.7, 10.7, 10.6)
  flatBlock(brick, 10.8, 17.2, 0.3, 12.9, 8.2)
  flatBlock(brick, 17.2, 28.0, 0.3, 14.4, 8.6)
  flatBlock(brick, A + NV, 11.7, -8.3, -1.7, 6.2)
  const L = new Wall([A + NV, -8.3], [11.7, -8.3])
  for (const [u, hw, d] of [[3.95, 0.95, 1], [6.6, 0.5, 0], [1.3, 0.5, 0]]) {
    const o: Open = { u, hw, z0: d ? 1.95 : 2.55, zs: 4.25, rise: 0.55, n }
    pane(glass, L, o); surround(stone, L, o, 0.28, 0.13, o.z0, D)
    if (D) bars(stone, L, o, [0], [4.15], 0.1, 0.09)
  }
  if (D) block(stone, L, 0, L.len, 5.2, 5.5, 0, 0.08)

  // ------------------------------------------------------------ the Parish House
  const H = new Wall([C - 7.75, YP], [C + 7.75, YP]), m = 7.75, R = 14.75, E = 10.1
  const gl = mirror([[-7.75, 11.75], [-6.55, 11.75], [-4.08, 13.05], [-4.06, 13.6], [-3.6, 13.6], [-1.0, 14.75], [-0.98, 15.35]]).map(([u, z]): P2 => [m + u, z])
  sheet(brick, H, 0, 2 * m, LOW, gl)
  sheet(brick, H, 0, 2 * m, 9.5, gl, [], -0.6, true)
  for (const u of [0, 2 * m]) poly(brick, [H.at(u, 9.5), H.at(u, 11.75), H.at(u, 11.75, -0.6), H.at(u, 9.5, -0.6)], [u ? 1 : -1, 0, 0])
  coping(H, gl, 0.6, 0.28)
  for (const s of [-1, 1]) for (const [u, z0, z1] of [[4.07, 13.0, 13.9], [0.99, 14.7, 15.65]]) box(stone, C + s * u - 0.12, C + s * u + 0.12, YP - 0.14, YP + 0.74, z0, z1)
  // main roof, hipped at the back onto the cross wing, whose ridge runs east and west
  const xw = C - 7.6, xe = C + 7.6, yA = -8, yW = -4.4, yB = 0.3, hx = 4.4, zW = 12.2
  const rp = (q: V3[], h: V3) => poly(slate, q, h)
  rp([[C, yA, R], [C + hx, yW, zW], [C + hx, yB + 0.2, 8.6], [C - hx, yB + 0.2, 8.6], [C - hx, yW, zW]], [0, 1, 1])
  for (const s of [-1, 1]) {
    const x = C + s * 8.05, hip = C + s * hx, X = s > 0 ? 29.8 : 11.7
    const e = 9.4, ye = -8.9
    rp([[C, YP + 0.5, R], [C, yA, R], [hip, yW, zW], [x, ye + 0.3, E], [x, YP + 0.5, E]], [s, 0, 1])
    rp([[hip, yW, zW], [X, yW, zW], [X, ye, e], [x, ye, e], [x, ye + 0.3, E]], [0, -1, 1])
    rp([[hip, yW, zW], [X, yW, zW], [X, yB + 0.2, 8.6], [hip, yB + 0.2, 8.6]], [0, 1, 1])
    // side walls, each with its chimney
    const w = long(C + s * 7.7, s, YP, ye), at = (y: number) => (s > 0 ? y - YP : ye - y)
    sheet(brick, w, 0, w.len, LOW, E - 0.1)
    block(slate, w, 0.02, w.len, E - 0.25, E, 0, 0.36)
    for (const y of [-17.6, -11.6]) { sash(w, at(y), 0.55, 7.2, 9.4, 2); sash(w, at(y), 0.55, 3.1, 5.5, 2) }
    const cy = -14.6
    box(brick, C + s * 7.7 - 0.45, C + s * 7.7 + 0.45, cy - 0.75, cy + 0.75, LOW, 13.3, false)
    box(stone, C + s * 7.7 - 0.53, C + s * 7.7 + 0.53, cy - 0.83, cy + 0.83, 13.25, 13.55, true, true)
    // the wing's end wall with its stepped gable
    const Z = long(X, s, ye + 0.4, yB), pk = s > 0 ? yW - ye - 0.4 : yB - yW, g: P2[] = [[0, 9.9], [0.9, 9.9], [pk - 0.5, 12.6], [pk - 0.48, 13.0], [pk + 0.48, 13.0], [pk + 0.5, 12.6], [Z.len - 0.9, 9.9], [Z.len, 9.9]]
    sheet(brick, Z, 0, Z.len, LOW, g); sheet(brick, Z, 0, Z.len, 8.0, g, [], -0.5, true); coping(Z, g, 0.5, 0.26)
    const front = new Wall([Math.min(X, C + s * 7.7), ye + 0.4], [Math.max(X, C + s * 7.7), ye + 0.4])
    if (front.len > 0.3) sheet(brick, front, 0, front.len, LOW, 9.6)
    const back = new Wall([Math.max(X, C), yB], [Math.min(X, C), yB]); sheet(brick, back, 0, back.len, LOW, 8.7)
    // the front's own windows and buttresses
    for (const [z0, z1] of [[7.15, 9.45], [3.1, 5.45]]) sash(H, m + s * 5.72, 0.6, z0, z1, 3)
    const b = m + s * 3.75
    block(brick, H, b - 0.25, b + 0.25, LOW, 9.7, 0, 0.5, 0, false); block(stone, H, b - 0.27, b + 0.27, 9.65, 10.35, 0, 0.54, 0.35)
    block(brick, H, b - 0.25, b + 0.25, 10.1, 11.55, 0, 0.25, 0, false); block(stone, H, b - 0.29, b + 0.29, 11.5, 11.85, 0, 0.32, 0.15)
    if (D) block(stone, H, m + s * 1.99 - 0.13, m + s * 1.99 + 0.13, 11.2, 12.3, 0, 0.06)
    pane(glass, H, { u: m + s * 1.75, hw: 0.45, z0: 7.0, zs: 9.0 }, 0.14)
  }
  const lou: Open = { u: m, hw: 0.32, z0: 10.2, zs: 12.2, rise: 0.33, n }
  surround(stone, H, lou, 0.24, 0.12, 10.2, D); pane(stone, H, lou, 0.05)
  if (D) for (let i = 0; i < 6; i++) block(stone, H, m - 0.3, m + 0.3, 10.3 + i * 0.32, 10.42 + i * 0.32, 0.04, 0.12, 0, false)
  // the stone panel over the porch, stepped up in the middle
  sheet(stone, H, m - 2.6, m + 2.6, 6.2, [[m - 2.6, 9.55], [m - 1.6, 9.55], [m - 1.58, 9.95], [m + 1.58, 9.95], [m + 1.6, 9.55], [m + 2.6, 9.55]], [], 0.1)
  // the porch: a canted bay with three arches, a panelled balcony on top
  const px: P2[] = [[C - 3.9, YP], [C - 2.1, YP - 2.45], [C + 2.1, YP - 2.45], [C + 3.9, YP]], fl = 2.2, top = 7.95, low = 7.65
  for (let i = 0; i < 3; i++) {
    const w = new Wall(px[i], px[i + 1]), o: Open = { u: w.len / 2, hw: i === 1 ? 1.15 : 0.72, z0: i === 1 ? fl : 3.2, zs: i === 1 ? 4.95 : 4.7, rise: i === 1 ? 0.75 : 0.45, n }
    sheet(brick, w, 0, w.len, LOW, 6.6, [o]); surround(stone, w, o, 0.3, 0.1, o.z0, D); reveal(stone, w, o, 0, -0.5)
    sheet(stone, w, 0, w.len, 6.6, i === 1 ? top : low, [], 0.04); sheet(stone, w, 0, w.len, 6.9, i === 1 ? top : low, [], -0.3, true)
    poly(stone, [w.at(0, i === 1 ? top : low, 0.04), w.at(w.len, i === 1 ? top : low, 0.04), w.at(w.len, i === 1 ? top : low, -0.3), w.at(0, i === 1 ? top : low, -0.3)], up)
    block(stone, w, 0, w.len, 6.55, 6.8, 0, 0.14)
    if (D) for (let j = 1; j < (i === 1 ? 6 : 4); j++) { const u = (w.len * j) / (i === 1 ? 6 : 4); block(stone, w, u - 0.07, u + 0.07, 6.9, (i === 1 ? top : low) - 0.15, 0.04, 0.12, 0, false) }
    if (i === 1) block(stone, w, w.len / 2 - 0.36, w.len / 2 + 0.36, 6.8, 8.35, -0.3, 0.14)
  }
  poly(stone, px.map(([x, y]): V3 => [x, y, 6.9]), up)
  if (D) poly(stone, px.map(([x, y]): V3 => [x, y, 6.2]), [0, 0, -1])
  poly(stone, px.map(([x, y]): V3 => [x, y, fl]), up)
  for (const s of [-1, 1]) { // corner posts of the balcony
    const x = C + s * 2.15, y = YP - 2.5
    box(brick, x - 0.36, x + 0.36, y - 0.36, y + 0.36, LOW, 6.4, false); box(stone, x - 0.4, x + 0.4, y - 0.4, y + 0.4, 6.35, 6.7)
    box(stone, x - 0.27, x + 0.27, y - 0.27, y + 0.27, 6.7, 8.25, false)
    const q: V3[] = [[x - 0.33, y - 0.33, 8.22], [x + 0.33, y - 0.33, 8.22], [x + 0.33, y + 0.33, 8.22], [x - 0.33, y + 0.33, 8.22]]
    q.forEach((a, i) => { const b = q[(i + 1) % 4]; poly(stone, [a, b, [x, y, 8.65]], [(a[0] + b[0]) / 2 - x, (a[1] + b[1]) / 2 - y, 0.4]) }); poly(stone, q, [0, 0, -1])
  }
  pane(door, H, { u: m, hw: 1.5, z0: fl, zs: 4.6 }, 0.08); pane(stone, H, { u: m, hw: 0.7, z0: fl, zs: 5.3 }, 0.14) // two narrow doors beside a carved stone tablet
  const Q = new Wall([C - 4.4, YP - 2.45], [C + 4.4, YP - 2.45]), ns = D ? 6 : 3
  for (let i = 0; i < ns; i++) { const w = 1.85 + (1.65 * i) / (ns - 1); block(stone, Q, 4.4 - w, 4.4 + w, LOW, fl - (i * 1.6) / ns, 0, 0.5 + (i * 1.7) / (ns - 1), 0, false) }
  for (const s of [-1, 1]) { // the brick cheeks beside the steps, under sloping stones
    const a: P2 = [C + s * 2.4, YP - 2.7], b: P2 = [C + s * 3.9, YP - 4.7], w = s > 0 ? new Wall(a, b) : new Wall(b, a), z = s > 0 ? [2.9, 1.5] : [1.5, 2.9]
    for (const o of [0.2, -0.2]) sheet(brick, w, 0, w.len, LOW, [[0, z[0]], [w.len, z[1]]], [], o, o < 0)
    beam(stone, w.at(0, z[0], 0.26), w.at(w.len, z[1], 0.26), [-w.n[0], -w.n[1], 0], 0.52, 0.2)
    box(brick, b[0] - 0.35, b[0] + 0.35, b[1] - 0.35, b[1] + 0.35, LOW, 1.5, false); box(stone, b[0] - 0.4, b[0] + 0.4, b[1] - 0.4, b[1] + 0.4, 1.45, 1.75)
  }
  return { brick, stone, slate, glass, door, orange, lamp, flat }
}

if (import.meta.main) {
  for (const D of [false, true]) {
    const p = build(D)
    emit('dur-first-presbyterian-church', 'First Presbyterian Church', [
      { part: p.brick, material: finish('red-brown-brick', 0xaa7862) },
      { part: p.stone, material: finish('cream-limestone', 0xeadfc8) },
      { part: p.slate, material: finish('blue-grey-slate', 0x858d99) },
      { part: p.glass, material: PALETTE.window },
      { part: p.door, material: finish('dark-oak', 0x6b574a) },
      { part: p.orange, material: finish('orange-brick', 0xcd8d66) },
      ...(D ? [{ part: p.flat, material: PALETTE.roof }, { part: p.lamp, material: finish('neon-lantern', 0xf3e6c4) }] : []),
    ], { osm: 'way/34415865', bearing: 35.23, height: 22.6 }, D)
  }
}
