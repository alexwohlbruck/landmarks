/**
 * Chadbourn Mill and its smokestack, 2520 N. Brevard St, NoDa, Charlotte —
 * procedural, CC0-1.0.
 * bun generators/clt-chadbourn-mill.ts
 *
 * The former Chadbourn hosiery mill, renovated as offices (ekos and others):
 * a long two-storey block framed by pale concrete pilasters with red-brick
 * spandrels and wide dark steel windows, a raised clerestory monitor down
 * its spine behind the south front's raised three bays, a brick stair tower
 * at the south-west corner, and across the car park the brick boiler house
 * with the tall round stack, lettered CHADBOURN down its side in white glazed
 * brick with slab serifs.
 *
 * Lettering: STYLE.md letters famous signs only; the owner asked for the
 * building's own signs here, so the stack is lettered. The tenant sign on the
 * raised bays (ekos, 2024 photos) is left out: Ekos's staff were reported to
 * be moving to West Morehead Street and no open photo shows what is there now.
 *
 * Evidence:
 *  - OSM: way/1059956512 (the mill, building=office), way/1059956513 (the
 *    boiler house), way/1059956514 (the stack, man_made=chimney, "Chadbourn
 *    smokestack", ~3.2 m across).
 *  - Lidar, USGS 3DEP NC Phase 4 Mecklenburg 2016, 1 m (ground_min 206.99 m
 *    NAVD88). Base 2.3 m above ground_min, at the mill's north end; the
 *    ground rises ~2 m to the street side. Heights above base: mill roof
 *    10.7 m, the monitor 12.7 m (9 m wide, full length), boiler house 8.7 m,
 *    the stack 35.7 m. In 2016 the mill ran further east; the model follows
 *    today's OSM outline, which matches the 2024 photos.
 *  - The stack and south front, 2026: cameras fitted jointly to the
 *    "Smokestack" and "parking lot" photos below (1-3 px on most points),
 *    tied to the lidar's stack top. CHADBOURN: first top 30.75 m, last foot
 *    16.65 m, cap height 1.28 m, pitch 1.60 m, facing 177 degrees in the plan
 *    frame (toward the mill; the two photos gave 180 and 173). Stack radius
 *    0.97 m near the top, 1.18 at 17 m, 1.35 at 9.4 m (was 1.55 to 2.0).
 *    South front: two storeys, windows 2.35-4.7 and 7.0-9.35 m, nine bays at
 *    3.62 m, raised bays to 13.3 m, tower 11.55 m, canopy 5.6-5.9 m.
 *    NC OneMap orthophoto, latest (NC OneMap terms: free and unrestricted
 *    use): the tower, the monitor's extent (12 m wide, stopping 3 m short of
 *    the north end) and the canopy.
 *  - Photos (Commons): City Dweller 2, CC BY-SA 4.0: "Chadbourn Mill Late
 *    March 2024" (the long side: pilasters, brick, steel windows),
 *    "Chadbourn Mill Smokestack Late March 2024" (the stack and the boiler
 *    house), "Chadbourne Mill parking lot on Jordan Pl Mid-June 2024" (the
 *    south end: the raised middle bay, the stack beyond). USGS NAIP.
 *
 * Estimated: the long sides' bay pitch (~3.8 m, fourteen bays), the boiler
 * house's openings other than those facing the mill, the stack's foot (taper
 * carried down), the east and north faces (no photo; drawn like the others).
 *
 * Model frame: bearing 317.6 (model +y runs along the mill, 42.4° west of
 * north); metres above the base.
 */
import { Part, type V3 } from './mesh'
import { PALETTE, finish } from './palette'
import { glaze, letter, ship, type Glyph } from './mill-signs'
import {
  type Block, type Built, type Kit, type Row, type XY,
  BRICK, MILL_ROOF, build, centroid, faces, prism, quad, rect, softBox, tri, window,
} from './clt-highland-park-mill-3'

/** Ground above base, only to keep windows out of it: lidar has 0.8-1 m on the car park, up to 2 m along the street. */
const ground = () => 1

/** way/1059956512 in the model frame. */
const MILL: XY[] = rect(-82.5, 3.6, -49.5, 59.4)

/** Dark metal copings, canopy and doors, held at charcoal. */
const DARK = finish('chadbourn-charcoal', 0x4f555c)

/** The stack: axis, and radius by height. */
const AXIS: XY = [-0.3, 0], RTOP = 0.97, RFOOT = 1.48, ZTOP = 35.7
/** Slab-serif capitals of the glazed brick, cap height 1, for a stroke of 0.16. */
const SLAB: Record<string, Glyph> = {
  C: [0.93, (p, n) => p.moveTo([0.82, 0.68]).quadTo([0.76, 0.92], [0.47, 0.92], n + 1).quadTo([0.09, 0.92], [0.09, 0.5], n + 1).quadTo([0.09, 0.08], [0.47, 0.08], n + 1).quadTo([0.78, 0.08], [0.84, 0.32], n + 1)],
  H: [0.94, (p) => { for (const x of [0.2, 0.74]) { p.moveTo([x, 0]).lineTo([x, 1]); for (const y of [0.075, 0.925]) p.moveTo([x - 0.19, y]).lineTo([x + 0.19, y]) } p.moveTo([0.2, 0.5]).lineTo([0.74, 0.5]) }],
  A: [0.94, (p) => { p.moveTo([0.19, 0.05]).lineTo([0.44, 1]); p.moveTo([0.75, 0.05]).lineTo([0.5, 1]); p.moveTo([0.27, 0.36]).lineTo([0.67, 0.36]); for (const x of [0.18, 0.76]) p.moveTo([x - 0.17, 0.075]).lineTo([x + 0.17, 0.075]) }],
  D: [0.93, (p, n) => { p.moveTo([0.21, 0.08]).lineTo([0.21, 0.92]); p.moveTo([0.01, 0.92]).lineTo([0.45, 0.92]).quadTo([0.85, 0.92], [0.85, 0.5], n + 1).quadTo([0.85, 0.08], [0.45, 0.08], n + 1).lineTo([0.01, 0.08]) }],
  B: [0.93, (p, n) => {
    p.moveTo([0.21, 0.08]).lineTo([0.21, 0.92])
    p.moveTo([0.01, 0.92]).lineTo([0.52, 0.92]).quadTo([0.78, 0.92], [0.78, 0.73], n).quadTo([0.78, 0.53], [0.52, 0.53], n).lineTo([0.21, 0.53])
    p.moveTo([0.52, 0.53]).quadTo([0.86, 0.53], [0.86, 0.3], n).quadTo([0.86, 0.08], [0.52, 0.08], n).lineTo([0.01, 0.08])
  }],
  O: [0.92, (p, n) => p.circle([0.46, 0.5], 0.38, 0.42, 4 * n + 4)],
  U: [0.94, (p, n) => { p.moveTo([0.2, 1]).lineTo([0.2, 0.34]).quadTo([0.2, 0.08], [0.47, 0.08], n + 1).quadTo([0.74, 0.08], [0.74, 0.34], n + 1).lineTo([0.74, 1]); for (const x of [0.2, 0.74]) p.moveTo([x - 0.19, 0.925]).lineTo([x + 0.19, 0.925]) }],
  R: [0.95, (p, n) => {
    p.moveTo([0.21, 0]).lineTo([0.21, 0.92]); p.moveTo([0.01, 0.075]).lineTo([0.41, 0.075])
    p.moveTo([0.01, 0.92]).lineTo([0.52, 0.92]).quadTo([0.8, 0.92], [0.8, 0.72], n).quadTo([0.8, 0.5], [0.52, 0.5], n).lineTo([0.21, 0.5])
    p.moveTo([0.52, 0.5]).lineTo([0.77, 0.075]).lineTo([0.95, 0.075])
  }],
  N: [0.94, (p) => { p.moveTo([0.2, 0]).lineTo([0.2, 1]); p.moveTo([0.74, 0]).lineTo([0.74, 1]); p.moveTo([0.2, 0.95]).lineTo([0.74, 0.05]); p.moveTo([0.01, 0.925]).lineTo([0.2, 0.925]); p.moveTo([0.01, 0.075]).lineTo([0.39, 0.075]); p.moveTo([0.55, 0.925]).lineTo([0.93, 0.925]) }],
}
/** The round shaft, smooth-shaded, flaring in brick courses under its rim. */
function shaft(brick: Part, dark: Part) {
  const seg = 16, rings: [number, number][] = [[RFOOT, -0.6], [RTOP + 0.01, ZTOP - 0.9], [RTOP + 0.14, ZTOP - 0.25], [RTOP + 0.14, ZTOP]]
  const P = (r: number, z: number, i: number): V3 => { const a = (i / seg) * 2 * Math.PI; return [AXIS[0] + r * Math.cos(a), AXIS[1] + r * Math.sin(a), z] }
  const N = (i: number): V3 => [Math.cos((i / seg) * 2 * Math.PI), Math.sin((i / seg) * 2 * Math.PI), 0]
  for (let i = 0; i < seg; i++) {
    for (let k = 0; k < 3; k++) {
      const [ra, za] = rings[k], [rb, zb] = rings[k + 1]
      brick.tri(P(ra, za, i), P(ra, za, i + 1), P(rb, zb, i + 1), undefined, undefined, undefined, [N(i), N(i + 1), N(i + 1)])
      brick.tri(P(ra, za, i), P(rb, zb, i + 1), P(rb, zb, i), undefined, undefined, undefined, [N(i), N(i + 1), N(i)])
    }
    quad(brick, P(RTOP + 0.14, ZTOP, i), P(RTOP + 0.14, ZTOP, i + 1), P(0.7, ZTOP, i + 1), P(0.7, ZTOP, i), [0, 0, 1])
    if (i > 0 && i < seg - 1) tri(dark, P(0.7, ZTOP, 0), P(0.7, ZTOP, i), P(0.7, ZTOP, i + 1), [0, 0, 1])
  }
}
/** CHADBOURN down the stack, a letter to a line, wrapped round the shaft. */
function stackLetters(p: Part, detail: boolean) {
  const H = 1.28, facing = 177 * Math.PI / 180, out = detail ? 0.04 : 0.07
  ;[...'CHADBOURN'].forEach((ch, i) => {
    const z0 = 30.75 - H - 1.6025 * i
    letter(p, SLAB[ch], (u, v, w): V3 => {
      const z = z0 + v * H, r = RFOOT + (RTOP - RFOOT) * z / ZTOP, a = facing + (u - SLAB[ch][0] / 2) * H / r
      return [AXIS[0] + (r + out + w) * Math.cos(a), AXIS[1] + (r + out + w) * Math.sin(a), z]
    }, { width: detail ? 0.18 : 0.2, depth: detail ? 0.03 : 0.02, detail, max: detail ? 0.2 : 0.4 })
  })
}

export function buildChadbourn(detail = false): Built {
  const brick = new Part(), stone = new Part(), win = new Part(), trim = new Part(), roof = new Part(), dark = new Part()
  const kit: Kit = { win, trim: dark, roof, ground }
  const TOP = 10.7, long = (55.8 - 0.8) / 14
  // Two storeys of steel windows; the short fronts' nine bays are set out below.
  const rows: Row[] = [{ z0: 2.35, z1: 4.7, w: 2.6 }, { z0: 7.0, z1: 9.35, w: 2.6 }]
  const TOWER = rect(-86.4, 3.6, -82.5, 11.3)
  const blocks: Block[] = [
    { poly: MILL, top: TOP, wall: brick, rows, pitch: long, blank: (o) => Math.abs(o[1]) > 0.5 },
    { poly: TOWER, top: 11.55, wall: brick },
    // The boiler house: one tall storey, big windows; the mill's side is set out below.
    { poly: rect(-18.4, -6.0, -4.2, 9.5), top: 8.7, wall: brick, rows: [{ z0: 4.9, z1: 7.1, w: 2.8 }], pitch: 4.6, blank: (o) => o[0] < -0.5 || o[1] < -0.5 },
  ]
  build(blocks, kit)
  for (const [y, z0, z1, w, p] of [[5.2, 4.9, 7.1, 3.3, win], [-2.5, 4.9, 7.1, 3.2, win], [-3.6, 1.2, 4.0, 4.0, dark]] as [number, number, number, number, Part][])
    window(p, [-18.4, y], [0, -1], [-1, 0], { z0, z1, w })

  // Pale concrete pilasters at every bay line of the mill, full height,
  // standing 25 cm proud, their tops under the coping.
  for (const f of faces(MILL)) {
    const short = Math.abs(f.o[1]) > 0.5, count = short ? 9 : 14, pitch = short ? 3.62 : long, start = (f.L - count * pitch) / 2
    const at = (s: number): XY => [f.c[0] + f.u[0] * s, f.c[1] + f.u[1] * s]
    for (let k = 0; k <= count; k++) {
      const c = at(-f.L / 2 + start + k * pitch), w = 1.0
      const a: XY = [c[0] - f.u[0] * w / 2, c[1] - f.u[1] * w / 2], b: XY = [c[0] + f.u[0] * w / 2, c[1] + f.u[1] * w / 2]
      prism(stone, [a, b, [b[0] + f.o[0] * 0.25, b[1] + f.o[1] * 0.25], [a[0] + f.o[0] * 0.25, a[1] + f.o[1] * 0.25]], -0.6, TOP - 0.05)
      if (!short || k === count) continue
      const m = at(-f.L / 2 + start + (k + 0.5) * pitch), door = f.o[1] < 0 && k < 1
      window(win, m, f.u, f.o, { ...rows[1] })
      window(win, m, f.u, f.o, { ...rows[0], z0: door ? 1.4 : rows[0].z0 })
    }
    // On the south front the bands over both storeys are concrete, brick only between.
    if (f.o[1] < 0) for (const [z0, z1] of [[4.8, 5.9], [9.45, 10.65]]) window(stone, at(0), f.u, f.o, { z0, z1, w: f.L - 0.2 }, undefined, 0.03)
  }
  // The metal copings' faces.
  for (const [R, z] of [[MILL, TOP], [TOWER, 11.55], [rect(-18.4, -6.0, -4.2, 9.5), 8.7]] as [XY[], number][])
    for (const f of faces(R)) {
      // Out over the mill's pilasters, close to the plain walls; closed on top.
      const d = R === MILL ? 0.27 : 0.08, w = f.L / 2 + d
      const P = (t: number, o: number): V3 => [f.c[0] + f.u[0] * t + f.o[0] * o, f.c[1] + f.u[1] * t + f.o[1] * o, z]
      window(dark, f.c, f.u, f.o, { z0: z - 0.28, z1: z, w: 2 * w }, undefined, d)
      quad(dark, P(-w, d), P(w, d), P(f.L / 2, 0), P(-f.L / 2, 0), [0, 0, 1])
    }
  // The raised three bays in the middle of the south front, coped in dark metal.
  prism(stone, rect(-72.0, 3.32, -60.0, 3.95), TOP - 0.1, 13.15, null)
  prism(dark, rect(-72.12, 3.2, -59.88, 4.05), 13.05, 13.3)
  // The stair tower's front: concrete piers either side of its two windows.
  {
    const S = (x0: number, x1: number, z0: number, z1: number, p: Part, y: number) => quad(p, [x0, y, z0], [x1, y, z0], [x1, y, z1], [x0, y, z1], [0, -1, 0])
    S(-86.38, -82.52, -0.6, 11.15, stone, 3.55)
    for (const [z0, z1] of [[9.8, 10.7], [5.95, 6.8]]) S(-85.75, -83.25, z0, z1, brick, 3.52)
    for (const [z0, z1] of [[2.35, 4.7], [7.0, 9.35]]) S(-85.75, -83.25, z0, z1, win, 3.52)
  }
  // The entrance canopy, hung from the front over the first two bays.
  softBox(dark, rect(-82.3, 1.7, -74.9, 3.6), 5.6, 5.9, 0.08)
  quad(dark, [-82.3, 1.7, 5.6], [-74.9, 1.7, 5.6], [-74.9, 3.6, 5.6], [-82.3, 3.6, 5.6], [0, 0, -1])
  // The clerestory monitor down the spine, a band of steel windows each side.
  {
    const M = rect(-72.0, 3.95, -60.0, 56.4)
    softBox(dark, M, TOP - 0.6, 13.0, 0.2, roof)
    for (const f of faces(M)) {
      if (f.o[1] < -0.5) continue
      const n = Math.floor(f.L / 4.2)
      for (let k = 0; k < n; k++) {
        const s = -f.L / 2 + (k + 0.5) * (f.L / n), c: XY = [f.c[0] + f.u[0] * s, f.c[1] + f.u[1] * s]
        window(win, c, f.u, f.o, { z0: 11.1, z1: 12.4, w: Math.min(3.4, f.L / n - 0.6) })
      }
    }
  }
  // The stack (lidar top 35.7 m), its head corbelled out in brick.
  shaft(brick, dark)
  stackLetters(trim, detail)
  if (detail) glaze(win, dark, 1.3, 1.2, 0.09)

  return {
    id: 'clt-chadbourn-mill', name: 'Chadbourn Mill', anchor: centroid(MILL), height: ZTOP,
    parts: [
      { part: brick, material: BRICK },
      { part: stone, material: PALETTE.stone },
      { part: roof, material: MILL_ROOF },
      { part: win, material: PALETTE.window },
      { part: trim, material: PALETTE.trim },
      { part: dark, material: DARK },
    ],
  }
}

if (import.meta.main) {
  await ship(buildChadbourn(), false, 5000)
  await ship(buildChadbourn(true), true, 9000)
}
