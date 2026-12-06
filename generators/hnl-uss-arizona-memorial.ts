/**
 * USS Arizona Memorial, Pearl Harbor, Honolulu (Alfred Preis, dedicated 30
 * May 1962; NRHP/NHL 66000994) — original procedural geometry, CC0-1.0, no
 * textures.
 * bun generators/hnl-uss-arizona-memorial.ts   (writes the low and the detail GLB)
 *
 * Map frame: x, y, z up, metres, built turned to the memorial's own axes:
 * catalog bearing 54.5, so model +x runs along the long axis toward the
 * boat landing (bearing 144.5, south-east) and model +y faces north-east
 * (toward the battleship's bow side and the "USS Arizona BB 39" mooring
 * quay). The long edges of the OSM outline way/51804371 run at 144.2-146.1 /
 * 322.6-329.2 degrees. Anchor = centroid of that outline: -157.9499921,
 * 21.3648813. The lidar and NAIP body centre sits about 0.6 m south-east of
 * it along the axis, so the body is drawn centred at x = X0 = 0.6.
 *
 * Identity, in order: the long white box that sags in the middle and rises
 * to both ends; the seven tall see-through openings with chamfered corners
 * in each side wall, over the open assembly area, with seven slots in the
 * roof above them (21 "windows"); the body standing clear of the water on
 * two dark girder caps and, at the boat-landing end, a white leg; the
 * "tree of life" pattern of openings into the shrine room near the
 * north-west end of each side wall; the three small domes on the roof over
 * the entry room; the flagpole on the mainmast stump beside the middle.
 *
 * Evidence
 * - OSM way/51804371 (building=civic, layer 1, no height). Its outline is
 *   10 m wide at the north-west end and 5 m at the south-east, which neither
 *   NAIP nor the lidar shows; the model follows NAIP and the lidar (a
 *   uniform box) and replaces the outline.
 * - Published: 184 ft (56 m) long, two peaks at the ends joined by a sag in
 *   the centre, 21 windows; Wikipedia "USS Arizona Memorial", NPS "USS
 *   Arizona Memorial" (nps.gov/valr). Width 36 ft (11 m), NPS fact sheet;
 *   NAIP and lidar both give 10.5-11.5 m.
 * - Lidar: USGS 3DEP USGS_LPC_HI_Oahu_2012_LAS_2015 (2012-13 flight; the
 *   newer HI_NOAAMauiOahu_2_B20 has no points over the harbour), 0.5 m grid
 *   read in this frame. Water 1.0 m above ground_min. Roof above the water:
 *   9.0 m at both ends, 8.1 at |x| 20, 7.6 at |x| 16, 7.1 at |x| 12, 6.6 in
 *   the middle 12 m (measured). Body from x -27 to +29 about the anchor
 *   (56 m), y +-5.2. The floor seen through the roof slots 2.4 m above the
 *   water. Flagpole top 20.1 m above the water at x 0, y +4 (measured; drawn at
 *   y +6.7, on the stump just off the wall, where the photos put it).
 * - USGS NAIP (0.15 m): the plan, the roof slots and the three small domes
 *   in a line on the axis over the south-east end, the dark girder caps,
 *   the T-shaped floating landing south-east of the memorial.
 * - Estimated from the side-on photos (Aug 2016, Angle Shot), scaled to the
 *   lidar end height: underside 1.3 m above the water; side openings 2.1 m
 *   wide at a 3.0 m pitch, sills 2.3 m and heads 5.5 m above the water,
 *   corners chamfered about 0.4 m; the girder caps from |x| 13.3 to 20.3,
 *   the white leg under the last 2 m of the south-east end; the tree of
 *   life 1.7 x 4.2 m, about 2 m in from the north-west end; domes about
 *   1.6 m across, 14.5-21 m south-east of the centre; the rusty mast stump
 *   about 9 x 2.5 m, 1.4 m high. Roof slots 1.8 x 6.8 m (NAIP, aerial).
 *
 * Photos (all evidence):
 *  - USS Arizona Memorial (aerial view).jpg, DoD photo by PH3(AW/SW) Jayme
 *    Pastoric, public domain (from the south-east, high)
 *    https://commons.wikimedia.org/wiki/File:USS_Arizona_Memorial_(aerial_view).jpg
 *  - USS Arizona Memorial August 2016.jpg, ZematThree, CC BY-SA 4.0 (the
 *    north-east side, square on)
 *    https://commons.wikimedia.org/wiki/File:USS_Arizona_Memorial_August_2016.jpg
 *  - Arizona Memorial Pearl Harbor Angle Shot.JPG, Adamdiemond, CC BY-SA 3.0
 *    https://commons.wikimedia.org/wiki/File:Arizona_Memorial_Pearl_Harbor_Angle_Shot.JPG
 *  - USS Arizona Memorial, Oahu, Hawaii, USA4.jpg, Diego Delso, CC BY-SA 3.0
 *    https://commons.wikimedia.org/wiki/File:USS_Arizona_Memorial,_Oahu,_Hawaii,_USA4.jpg
 *  - USS Arizona Memorial from the boat.JPG, Jskuya, CC BY-SA 3.0 (the
 *    south-east end with the landing)
 *    https://commons.wikimedia.org/wiki/File:USS_Arizona_Memorial_from_the_boat.JPG
 *  - USS ARIZONA Memorial at Night.jpg, Daklub, CC BY-SA 4.0 (the
 *    south-west side lit from inside)
 *    https://commons.wikimedia.org/wiki/File:USS_ARIZONA_Memorial_at_Night.jpg
 *  - USS Chung-Hoon and USS Arizona Memorial 2008-12-07.jpg, Musashi1600,
 *    public domain (far, with the Ford Island control tower)
 *    https://commons.wikimedia.org/wiki/File:USS_Chung-Hoon_and_USS_Arizona_Memorial_2008-12-07.jpg
 *  No look-only sources. No commercial imagery.
 *
 * Water and elevation: the memorial stands in the harbour, and the map's
 * terrain (Mapterhorn z15) reads 0.0 m flat everywhere round it. y = 0 is
 * the water surface: the girder caps, the leg (and in the detail model the
 * landing and the mast stump) stand on it, the body floats 1.3 m over it.
 * The water itself is not modelled. elevation 0: OSM maps nothing under the
 * memorial for the map to draw, and the supports are the model's own.
 *
 * Low model: the hollow body with its real see-through openings (outer and
 * inner walls, reveals, floor and ceiling of the assembly area, partitions),
 * the roof slots, the girder caps and leg, the tree of life as dark panels,
 * the entry doorway, the domes.
 * Detail model adds: the railings across the side openings, the flagpole
 * on the rusty mainmast stump, the gangway and T-shaped floating landing,
 * a finer tree of life and rounder domes.
 *
 * Left out: the wreck (turret No. 3 barbette ring, the hull shadow under the
 * water) and the two mooring quays, which stand apart from the memorial and
 * would each be their own model; the flag; the lettering on the entry end;
 * the marble names wall inside the shrine room (not seen from outside).
 *
 * Doubts: the inner partitions are placed just beyond the end openings
 * (the real entry and shrine rooms are not seen from outside); the tree of
 * life is drawn on both side walls (the night view from the south-west
 * shows it too) but its exact figure is simplified; the landing has been
 * rebuilt more than once (the aerial shows an older rectangular float,
 * NAIP the current T), drawn from NAIP. Night: the assembly area glows warm
 * from inside (its walls, ceiling and floor are the `entrance` material,
 * drawn in shade grey by day) and the outer walls are softly floodlit
 * (Daklub's night view). The landing is drawn in the girder charcoal.
 */
import { Part, writeGlb, type V3 } from './mesh'
import { PALETTE, finish, windowVariant } from './palette'
import { lathe } from './chi-aon-center'

const ID = 'hnl-uss-arizona-memorial'
const ANCHOR: [number, number] = [21.3648813, -157.9499921]
const BEARING = 54.5

// ---- dimensions -----------------------------------------------------------
const X0 = 0.6 // body centre along the axis
const HL = 28 // half length (184 ft)
const HW = 5.5 // half width (36 ft)
const T = 0.4 // wall thickness
const HI = HW - T // inner half width
const BOT = 1.3 // underside of the body above the water
const FLOOR = 2.3 // assembly floor
const ROOFT = 0.6 // roof slab
const BEV = 0.3 // bevel on the top long edges
const PITCH = 3.0, OW = 2.1, SILL = 2.3, HEAD = 5.5, CH = 0.42 // side openings
const NOP = 7
const A = PITCH * 3.5 + 1.0 // half length of the open assembly area
const SLOT_X = 1.8, SLOT_Y = 3.4 // roof slots (full x, half y)

/** Roof top above the water at x (lidar profile: 6.55 in the middle, 9.0 at the ends). */
function top(x: number) {
  const u = Math.min(1, Math.max(0, (Math.abs(x - X0) - 3) / (HL - 3)))
  const s = u < 0.2 ? (u * u) / 0.4 : 0.1 + (u - 0.2) * 1.125
  return 6.55 + 2.45 * s
}
const ceil = (x: number) => top(x) - ROOFT
const opX = Array.from({ length: NOP }, (_, i) => X0 + (i - 3) * PITCH)

type Mat = { white: Part; shade: Part; dark: Part; cap: Part; rust: Part; pole: Part }

/** A planar polygon, wound to face n. */
function face(p: Part, pts: V3[], n: V3) {
  let gx = 0, gy = 0, gz = 0
  for (let i = 0; i < pts.length; i++) {
    const a = pts[i], b = pts[(i + 1) % pts.length]
    gx += (a[1] - b[1]) * (a[2] + b[2]); gy += (a[2] - b[2]) * (a[0] + b[0]); gz += (a[0] - b[0]) * (a[1] + b[1])
  }
  const q = gx * n[0] + gy * n[1] + gz * n[2] >= 0 ? pts : [...pts].reverse()
  for (let i = 1; i < q.length - 1; i++) p.tri(q[0], q[i], q[i + 1])
}
function box(p: Part, x0: number, x1: number, y0: number, y1: number, z0: number, z1: number, skip = '') {
  if (!skip.includes('t')) face(p, [[x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1]], [0, 0, 1])
  if (!skip.includes('b')) face(p, [[x0, y0, z0], [x1, y0, z0], [x1, y1, z0], [x0, y1, z0]], [0, 0, -1])
  face(p, [[x0, y0, z0], [x1, y0, z0], [x1, y0, z1], [x0, y0, z1]], [0, -1, 0])
  face(p, [[x0, y1, z0], [x1, y1, z0], [x1, y1, z1], [x0, y1, z1]], [0, 1, 0])
  face(p, [[x0, y0, z0], [x0, y1, z0], [x0, y1, z1], [x0, y0, z1]], [-1, 0, 0])
  face(p, [[x1, y0, z0], [x1, y1, z0], [x1, y1, z1], [x1, y0, z1]], [1, 0, 0])
}

/** The hole's lower and upper edge at x, or null outside every side opening. */
function hole(x: number): [number, number] | null {
  for (const c of opX) {
    const d = Math.abs(x - c)
    if (d <= OW / 2 + 1e-6) {
      const k = Math.max(0, d - (OW / 2 - CH)) // into the chamfer
      return [SILL + k, HEAD - k]
    }
  }
  return null
}
/** x breakpoints: the ends, the opening edges and chamfers, and a fine step for the curved top. */
function breaks(x0: number, x1: number, step: number) {
  const xs = new Set<number>([x0, x1])
  for (let x = x0; x < x1; x += step) xs.add(+x.toFixed(4))
  for (const c of opX) for (const d of [-OW / 2, -OW / 2 + CH, OW / 2 - CH, OW / 2]) if (c + d > x0 && c + d < x1) xs.add(+(c + d).toFixed(4))
  for (const e of [X0 - A, X0 + A]) xs.add(+e.toFixed(4))
  return [...xs].sort((a, b) => a - b)
}
/** The octagon of one side opening at wall plane y, in order round it. */
function octagon(c: number, y: number): V3[] {
  const a = c - OW / 2, b = c + OW / 2
  return [[a + CH, y, SILL], [b - CH, y, SILL], [b, y, SILL + CH], [b, y, HEAD - CH], [b - CH, y, HEAD], [a + CH, y, HEAD], [a, y, HEAD - CH], [a, y, SILL + CH]]
}

function build(det: boolean): Mat {
  const m: Mat = { white: new Part(), shade: new Part(), dark: new Part(), cap: new Part(), rust: new Part(), pole: new Part() }
  const W = m.white, S = m.shade
  const xs = breaks(X0 - HL, X0 + HL, 1.5)

  for (let i = 0; i < xs.length - 1; i++) {
    const xl = xs[i], xr = xs[i + 1], xm = (xl + xr) / 2
    const tl = top(xl), tr = top(xr)
    const inside = xm > X0 - A && xm < X0 + A
    const h = hole(xm)
    const hl = hole(xl), hr = hole(xr)
    for (const sg of [-1, 1]) {
      const yo = sg * HW, yi = sg * HI
      const n: V3 = [0, sg, 0]
      // outer wall, with the openings cut from it
      if (h && hl && hr) {
        face(W, [[xl, yo, BOT], [xr, yo, BOT], [xr, yo, hr[0]], [xl, yo, hl[0]]], n)
        face(W, [[xl, yo, hl[1]], [xr, yo, hr[1]], [xr, yo, tr - BEV], [xl, yo, tl - BEV]], n)
      } else face(W, [[xl, yo, BOT], [xr, yo, BOT], [xr, yo, tr - BEV], [xl, yo, tl - BEV]], n)
      // the bevel up to the roof
      face(W, [[xl, yo, tl - BEV], [xr, yo, tr - BEV], [xr, sg * (HW - BEV), tr], [xl, sg * (HW - BEV), tl]], [0, sg, 1])
      // inner wall of the assembly area
      if (inside) {
        const ni: V3 = [0, -sg, 0]
        if (h && hl && hr) {
          face(S, [[xl, yi, FLOOR], [xr, yi, FLOOR], [xr, yi, hr[0]], [xl, yi, hl[0]]], ni)
          face(S, [[xl, yi, hl[1]], [xr, yi, hr[1]], [xr, yi, ceil(xr)], [xl, yi, ceil(xl)]], ni)
        } else face(S, [[xl, yi, FLOOR], [xr, yi, FLOOR], [xr, yi, ceil(xr)], [xl, yi, ceil(xl)]], ni)
      }
    }
    // underside
    face(W, [[xl, -HW, BOT], [xr, -HW, BOT], [xr, HW, BOT], [xl, HW, BOT]], [0, 0, -1])
    // roof top, with the slots over the assembly area
    const slot = inside && opX.some((c) => Math.abs(xm - c) < SLOT_X / 2)
    const R = HW - BEV
    const roofStrip = (y0: number, y1: number, z0: number, z1: number, up: boolean, p = W) =>
      face(p, [[xl, y0, z0], [xr, y0, z1], [xr, y1, z1], [xl, y1, z0]], [0, 0, up ? 1 : -1])
    if (slot) {
      roofStrip(-R, -SLOT_Y, tl, tr, true); roofStrip(SLOT_Y, R, tl, tr, true)
    } else roofStrip(-R, R, tl, tr, true)
    if (inside) {
      // ceiling and floor of the open assembly area
      if (slot) { roofStrip(-HI, -SLOT_Y, ceil(xl), ceil(xr), false, S); roofStrip(SLOT_Y, HI, ceil(xl), ceil(xr), false, S) }
      else roofStrip(-HI, HI, ceil(xl), ceil(xr), false, S)
      face(S, [[xl, -HI, FLOOR], [xr, -HI, FLOOR], [xr, HI, FLOOR], [xl, HI, FLOOR]], [0, 0, 1])
    }
  }
  // the end walls
  for (const sx of [-1, 1]) {
    const x = X0 + sx * HL, t = top(x)
    face(W, [[x, -HW, BOT], [x, HW, BOT], [x, HW, t - BEV], [x, HW - BEV, t], [x, -HW + BEV, t], [x, -HW, t - BEV]], [sx, 0, 0])
    // partitions closing the assembly area (entry room and shrine room beyond)
    const xp = X0 + sx * A, c = ceil(xp)
    face(S, [[xp, -HI, FLOOR], [xp, HI, FLOOR], [xp, HI, c], [xp, -HI, c]], [-sx, 0, 0])
  }
  // reveals of the side openings
  for (const c of opX) for (const sg of [-1, 1]) {
    const o = octagon(c, sg * HW), i = octagon(c, sg * HI)
    for (let k = 0; k < 8; k++) {
      const l = (k + 1) % 8
      const mx = (o[k][0] + o[l][0]) / 2, mz = (o[k][2] + o[l][2]) / 2
      face(W, [o[k], o[l], i[l], i[k]], [c - mx, 0, (SILL + HEAD) / 2 - mz])
    }
  }
  // reveals of the roof slots
  for (const c of opX) {
    const x0 = c - SLOT_X / 2, x1 = c + SLOT_X / 2
    for (const [xa, nx] of [[x0, 1], [x1, -1]] as [number, number][])
      face(W, [[xa, -SLOT_Y, ceil(xa)], [xa, SLOT_Y, ceil(xa)], [xa, SLOT_Y, top(xa)], [xa, -SLOT_Y, top(xa)]], [nx, 0, 0])
    for (const sg of [-1, 1])
      face(W, [[x0, sg * SLOT_Y, ceil(x0)], [x1, sg * SLOT_Y, ceil(x1)], [x1, sg * SLOT_Y, top(x1)], [x0, sg * SLOT_Y, top(x0)]], [0, -sg, 0])
  }

  // ---- supports: the two dark girder caps and the white leg at the landing end
  for (const sx of [-1, 1]) {
    const a = X0 + sx * 13.3, b = X0 + sx * 20.3
    box(m.cap, Math.min(a, b), Math.max(a, b), -HW + 0.4, HW - 0.4, 0, BOT, 't')
  }
  {
    const xe = X0 + HL
    const bot: V3[] = [[xe - 1.4, -4.6, 0], [xe - 0.1, -4.6, 0], [xe - 0.1, 4.6, 0], [xe - 1.4, 4.6, 0]]
    const tp: V3[] = [[xe - 2.2, -5.2, BOT], [xe, -5.2, BOT], [xe, 5.2, BOT], [xe - 2.2, 5.2, BOT]]
    for (let k = 0; k < 4; k++) {
      const l = (k + 1) % 4
      const mxy = [(bot[k][0] + bot[l][0]) / 2 - (xe - 1), (bot[k][1] + bot[l][1]) / 2]
      face(W, [bot[k], bot[l], tp[l], tp[k]], [mxy[0], mxy[1], 0])
    }
    face(W, bot, [0, 0, -1])
  }

  // ---- the tree of life near the north-west end, on both side walls (dark, lit from the shrine room)
  const xt = X0 - HL + 2.2
  const tree: [number, number, number, number][] = det
    ? [
        [-0.13, 0.13, 2.5, 6.6], // stem
        [-0.85, -0.25, 5.7, 6.3], [0.25, 0.85, 5.3, 5.9], [-0.85, -0.25, 4.6, 5.2], [0.25, 0.85, 4.2, 4.8],
        [-0.85, -0.25, 3.5, 4.1], [0.25, 0.85, 3.1, 3.7], [-0.6, -0.25, 2.6, 3.0], [0.25, 0.6, 6.15, 6.6],
      ]
    : [[-0.16, 0.16, 2.5, 6.6], [-0.85, -0.3, 5.4, 6.3], [0.3, 0.85, 4.6, 5.5], [-0.85, -0.3, 3.8, 4.7], [0.3, 0.85, 3.0, 3.9]]
  for (const sg of [-1, 1]) for (const [a, b, z0, z1] of tree) {
    const y = sg * (HW + 0.03)
    face(m.dark, [[xt + a, y, z0], [xt + b, y, z0], [xt + b, y, z1], [xt + a, y, z1]], [0, sg, 0])
  }
  // the entry doorway in the south-east end wall
  {
    const x = X0 + HL + 0.03
    face(m.dark, [[x, -1.5, FLOOR], [x, 1.5, FLOOR], [x, 1.5, 5.2], [x, -1.5, 5.2]], [1, 0, 0])
  }
  // the three domes over the entry room
  for (const dx of [14.5, 17.7, 21]) {
    const x = X0 + dx, z = top(x) - 0.05, r = 0.8
    const prof: [number, number][] = det
      ? [[r, z], [r * 0.92, z + r * 0.38], [r * 0.71, z + r * 0.71], [r * 0.38, z + r * 0.92], [0, z + r]]
      : [[r, z], [r * 0.7, z + r * 0.7], [0, z + r]]
    lathe(W, x, 0, prof, det ? 14 : 8)
  }

  if (det) {
    // railings across the side openings, a rail on posts
    for (const c of opX) for (const sg of [-1, 1]) {
      const y0 = sg * (HI + 0.05), y1 = sg * (HI + 0.15)
      box(m.pole, c - OW / 2, c + OW / 2, Math.min(y0, y1), Math.max(y0, y1), FLOOR + 0.98, FLOOR + 1.08)
      for (const d of [-0.6, 0, 0.6]) box(m.pole, c + d - 0.04, c + d + 0.04, Math.min(y0, y1), Math.max(y0, y1), FLOOR, FLOOR + 0.98, 'tb')
    }
    // the rusty mainmast stump and the flagpole on it, off the north-east side
    box(m.rust, X0 - 4.5, X0 + 4.5, HW + 0.6, HW + 3.1, 0, 1.4, 'b')
    lathe(m.pole, X0, HW + 1.2, [[0.22, 1.4], [0.18, 3], [0.1, 20.1], [0.16, 20.1], [0.16, 20.35], [0, 20.4]], 8)
    // the gangway and the T-shaped floating landing (NAIP)
    const xe = X0 + HL
    face(m.cap, [[xe, -1.3, FLOOR], [xe + 6.5, -1.3, 0.9], [xe + 6.5, 1.3, 0.9], [xe, 1.3, FLOOR]], [0.2, 0, 1])
    for (const sg of [-1, 1])
      face(m.cap, [[xe, sg * 1.3, FLOOR - 0.35], [xe + 6.5, sg * 1.3, 0.55], [xe + 6.5, sg * 1.3, 0.9], [xe, sg * 1.3, FLOOR]], [0, sg, 0])
    face(m.cap, [[xe, -1.3, FLOOR - 0.35], [xe + 6.5, -1.3, 0.55], [xe + 6.5, 1.3, 0.55], [xe, 1.3, FLOOR - 0.35]], [0, 0, -1])
    box(m.cap, xe + 6.5, xe + 11.5, -15, 15, 0, 0.9, 'b')
  }
  return m
}

// ---- write ----------------------------------------------------------------
/** Night: the assembly area glows from inside; the outer walls are softly floodlit. */
const flood = (p: V3, n: V3) => {
  const inner = Math.abs(p[1]) < HW - 0.05 && Math.abs(p[0] - X0) < A + 0.05 && p[2] < ceil(p[0]) + 0.05 && p[2] > FLOOR - 0.05
  if (inner) return 1
  return n[2] > 0.8 ? 0.15 : 0.4
}
function save(det: boolean) {
  const m = build(det)
  const parts = [
    { part: m.white, material: { ...finish('memorial-white', 0xf1f1ec), floodlight: flood } },
    { part: m.shade, material: { ...PALETTE.entrance, color: 0xa5aaae } },
    { part: m.dark, material: windowVariant(2, 0x5d6670) },
    { part: m.cap, material: finish('girder-charcoal', 0x4f555d) },
    { part: m.rust, material: finish('rust', 0x74503f) },
    { part: m.pole, material: PALETTE.trim },
  ].filter((x) => x.part.triangles > 0)
  const triangles = parts.reduce((s, x) => s + x.part.triangles, 0)
  console.log(parts.map((x) => `${x.material.name}:${x.part.triangles}`).join(' '))
  const glb = writeGlb('USS Arizona Memorial', parts, {
    license: 'CC0-1.0', frame: 'Y up, -Z north, +X east; metres; ground anchor', anchor: ANCHOR, bearing: BEARING, height: det ? 20.4 : 9.0,
  })
  const [maxT, maxB] = det ? [40000, 1_500_000] : [5000, 250_000]
  if (triangles > maxT || glb.length > maxB) throw new Error(`${ID}${det ? ' detail' : ''}: budget exceeded: ${triangles} triangles / ${glb.length} bytes`)
  const out = new URL(`../models/${ID}${det ? '.detail' : ''}.glb`, import.meta.url).pathname
  Bun.write(out, glb)
  console.log(`${out}: ${triangles} triangles, ${glb.length} bytes`)
}
if (import.meta.main) { save(false); save(true) }
