/**
 * Home Moravian Church, Salem Square, Winston-Salem (1800), with the joined
 * church buildings behind it: procedural, CC0-1.0.
 * bun generators/wsnc-home-moravian-church.ts  (writes the low and detail GLBs)
 *
 * Map frame: x east, y north, z up, metres, turned to bearing -8.2, the axis
 * of OSM way/628847100. Origin: that outline's centroid (-80.24104, 36.08813).
 * OSM draws the 1800 church, the link range, the middle block, the passage
 * and the north wing as one outline, and photos, lidar and the orthophoto show
 * them joined above ground, so all of it is one model. Elevation 0.
 *
 * Heights are measured: USGS_LPC_NC_Phase4_Forsyth_2017_LAS_2019 (flown 2017),
 * read in this frame at 0.5 m. Z() takes lidar metres above 250.0 m and
 * subtracts B = 2.1, the lowest ground under the outline (the north wing's
 * north-east corner). The street at the front is about 4 m above that, so the
 * church's lower walls sink into the hill. Church eaves 15.8, ridge 22.75;
 * link deck 19.8; middle block decks 20.5, gable 22.85; north wing 24.1.
 * The lidar roofs and the OSM outline agree to about 0.3 m on the church. The
 * middle block's north wall follows the lidar (y 10.6), not OSM (13.7).
 *
 * Measured from photos against the lidar's eaves and ridge: the front's three
 * round-arched windows, door, hood, string course, balcony, clock, plinth and
 * the cupola's profile. The link cupola's height and plan are lidar, its shape
 * from photo d.
 *
 * Photos (evidence, all https://commons.wikimedia.org/wiki/File:...):
 *  a Home_Moravian_Church,_Old_Salem,_2025-03-01-4.jpg, Cbaile19, CC0: the front
 *  b Home_Moravian_Church,_Old_Salem,_2025-03-01-3.jpg and -2.jpg, Cbaile19, CC0
 *  c Old_Salem_-_Home_Moravian_Church_01.jpg, P. Hughes, CC BY 4.0: from the south-west
 *    Home_Moravian_Church_-_panoramio.jpg, Larry Lamb, CC BY-SA 3.0: the cupola
 *  d Home_Moravian_Church.jpg, Upstateherd, CC BY-SA 4.0: the link and its cupola
 *  e Home_Moravian_Church,_Old_Salem,_Winston-Salem,_NC_(49036318361).jpg and
 *    (49036318551).jpg, Warren LeMay, CC0: the middle block's west gable
 * Plan and roof colours: NC OneMap state orthophotos (terms: free and
 * unrestricted use) and USGS NAIP (public domain).
 * Look-only: none.
 *
 * Estimated: the porch's south windows (photo c shows them only edge-on), the
 * vane's direction, the hands' time. No open photo shows the north wing's
 * walls, the middle block's north and east sides or the lean-to's: they have
 * windows in reality and are left plain here. The church's south wall east of
 * the porch is hidden in every photo and plain too.
 * Left out: glazing bars beyond a few, stair rails, lamps, downpipes, plaques'
 * lettering, the fence. The gilded ball is drawn in warm trim to stay within
 * six materials.
 */
import { Part, type V3 } from './mesh'
import { PALETTE, finish } from './palette'
import { type XY, type Face, rect, flatShape, extrudeShape, archShape, archBand, arc, lathe, disc, onFace, ccw, triangulate, finishGlb } from './sea-tacoma-union-station'
import { box, quadO, triO } from './nash-tennessee-state-capitol'
import { prismX, prismY, roofX, roofY } from './ral-holy-name-of-jesus-cathedral'

// ============================================================ shared helpers
/** A shape (s, z) on a face as a closed solid from d0 to d1. */
export function solid(p: Part, f: Face, poly: XY[], d0: number, d1: number) {
  extrudeShape(p, f, poly, d0, d1)
  const q = ccw(poly)
  for (const [a, b, c] of triangulate(q)) triO(p, onFace(f, ...q[a], d0), onFace(f, ...q[b], d0), onFace(f, ...q[c], d0), [-f.n[0], -f.n[1], 0])
}
export const bar = (s0: number, z0: number, s1: number, z1: number): XY[] => [[s0, z0], [s1, z0], [s1, z1], [s0, z1]]
/** A sash window: white frame, glass, a sill, and a few bold bars in the detail model. */
export function sash(trim: Part, win: Part, f: Face, s: number, w: number, z0: number, z1: number, detail: boolean, arched = false, sill = true) {
  const h = w / 2, segs = detail ? 12 : 8, fr = 0.14
  const shape = (e: number): XY[] => arched ? archShape(s, w + 2 * e, z0 - e, z1 - h, segs) : bar(s - h - e, z0 - e, s + h + e, z1 + e)
  if (detail) extrudeShape(trim, f, shape(fr), 0, 0.035)
  else flatShape(trim, f, shape(fr), 0.035)
  flatShape(win, f, shape(0), 0.057)
  if (!detail) return
  if (sill) extrudeShape(trim, f, bar(s - h - 0.25, z0 - 0.3, s + h + 0.25, z0 - 0.1), 0, 0.16)
  const zt = arched ? z1 - h : z1, zm = (z0 + zt) / 2
  for (const z of arched ? [zm, zt] : [zm]) flatShape(trim, f, bar(s - h, z - 0.05, s + h, z + 0.05), 0.08)
  for (const k of [-1, 1]) flatShape(trim, f, bar(s + k * w / 6 - 0.035, z0, s + k * w / 6 + 0.035, zt), 0.08)
}
/** The Salem hood: an open half-barrel canopy over a door, white inside, dark on top. */
function hood(trim: Part, top: Part, f: Face, s: number, zs: number, r: number, proj: number, detail: boolean) {
  const n = detail ? 14 : 8
  solid(trim, f, archBand(s, zs, r - 0.2, r, zs - 0.15, n), 0, proj)
  extrudeShape(top, f, archBand(s, zs, r, r + 0.07, zs - 0.05, n), 0, proj - 0.18)
}
/** White double doors under a round fanlight. */
function door(trim: Part, win: Part, dark: Part, f: Face, s: number, w: number, z0: number, zs: number, detail: boolean) {
  extrudeShape(trim, f, archShape(s, w + 0.3, z0, zs, detail ? 12 : 8), 0, 0.035)
  flatShape(win, f, [[s - w / 2, zs], ...arc(s, zs, w / 2, 0, 180, detail ? 12 : 8)], 0.057)
  if (!detail) return
  flatShape(dark, f, bar(s - 0.03, z0 + 0.05, s + 0.03, zs - 0.1), 0.055)
  for (const a of [45, 90, 135]) {
    const c = Math.cos(a * Math.PI / 180), n = Math.sin(a * Math.PI / 180), R = w / 2 - 0.02, t = 0.03
    flatShape(trim, f, [[s + n * t, zs - c * t], [s + R * c + n * t, zs + R * n - c * t], [s + R * c - n * t, zs + R * n + c * t], [s - n * t, zs + c * t]], 0.08)
  }
}
const octo = (cx: number, cy: number, half: number, z: number): V3[] =>
  arc(cx, cy, half / Math.cos(Math.PI / 8), 22.5, 337.5, 7).map(([x, y]) => [x, y, z])
function octoLoft(p: Part, cx: number, cy: number, prof: [number, number][], capTop = false, capBottom = false) {
  const rings = prof.map(([h, z]) => octo(cx, cy, h, z))
  p.loft(rings)
  if (capTop) p.cap(rings[rings.length - 1], true)
  if (capBottom) p.cap(rings[0], false)
}
/** An open octagonal lantern: eight walls with real arched openings over a balustrade. */
function lantern(p: Part, cx: number, cy: number, half: number, z0: number, zr: number, zs: number, z1: number, w: number, detail: boolean) {
  const a = half * Math.tan(Math.PI / 8), h = w / 2, th = 0.18
  for (let k = 0; k < 8; k++) {
    const t = k * Math.PI / 4, n: XY = [Math.cos(t), Math.sin(t)]
    const f: Face = { o: [cx + n[0] * half, cy + n[1] * half, 0], n }
    for (const sg of [-1, 1]) solid(p, f, bar(Math.min(sg * a, sg * h), z0, Math.max(sg * a, sg * h), zs), -th, 0)
    solid(p, f, [[-a, zs], [-h, zs], ...arc(0, zs, h, 180, 0, detail ? 8 : 6).slice(1, -1), [h, zs], [a, zs], [a, z1], [-a, z1]], -th, 0)
    if (detail) {
      solid(p, f, bar(-h, zr - 0.12, h, zr), -0.13, -0.03)
      solid(p, f, bar(-h, z0, h, z0 + 0.12), -0.13, -0.03)
      for (let i = 0; i < 4; i++) { const s = -h + (i + 0.5) * w / 4; solid(p, f, bar(s - 0.045, z0 + 0.12, s + 0.045, zr - 0.12), -0.12, -0.04) }
    } else solid(p, f, bar(-h, z0, h, zr), -0.13, -0.03)
  }
}
/** Four sloping planes between two rectangles, with the eave's underside closed. */
function hip(p: Part, b: [number, number, number, number], zb: number, t: [number, number, number, number], zt: number) {
  const B = rect(...b), T = rect(...t), c: XY = [(b[0] + b[2]) / 2, (b[1] + b[3]) / 2]
  for (let i = 0; i < 4; i++) {
    const j = (i + 1) % 4, m: XY = [(B[i][0] + B[j][0]) / 2 - c[0], (B[i][1] + B[j][1]) / 2 - c[1]]
    quadO(p, [...B[i], zb], [...B[j], zb], [...T[j], zt], [...T[i], zt], [i % 2 ? Math.sign(m[0]) : 0, i % 2 ? 0 : Math.sign(m[1]), 1])
  }
  p.cap(T.map(([x, y]) => [x, y, zt] as V3), true)
  p.cap(B.map(([x, y]) => [x, y, zb] as V3), false)
}

// ============================================================ dimensions
const B = 2.1 // lidar metres (above 250.0) of the model's y = 0
const Z = (l: number) => l - B
const YC = -32.4, HW = 7.9, XW = -28.9, XE = 0.5 // the 1800 church
const EAVE = Z(15.8), RIDGE = Z(22.75)

function build(detail: boolean) {
  const brick = new Part(), tile = new Part(), slate = new Part(), trim = new Part(), win = new Part(), green = new Part()
  const W = (x: number, y: number): Face => ({ o: [x, y, 0], n: [-1, 0] }) // s runs south
  const E = (x: number, y: number): Face => ({ o: [x, y, 0], n: [1, 0] }) // s runs north
  const S = (x: number, y: number): Face => ({ o: [x, y, 0], n: [0, -1] }) // s runs east
  const N = (x: number, y: number): Face => ({ o: [x, y, 0], n: [0, 1] }) // s runs west
  const arched = (f: Face, s: number, w: number, z0: number, z1: number) => sash(trim, win, f, s, w, Z(z0), Z(z1), detail, true)
  const flat = (f: Face, s: number, w: number, z0: number, z1: number) => sash(trim, win, f, s, w, Z(z0), Z(z1), detail)
  const oculus = (f: Face, s: number, z: number, r: number) => {
    flatShape(trim, f, arc(s, Z(z), r + 0.14, 0, 360, 16).slice(0, -1), 0.035)
    flatShape(win, f, arc(s, Z(z), r, 0, 360, 16).slice(0, -1), 0.057)
  }
  /** A gabled dormer whose white face looks along `sx` (±1). */
  const dormer = (x: number, y: number, sx: number, z0: number, z1: number, w: number, back: number) => {
    const h = w / 2, zr = z1 + h * 0.85
    const x1 = x - sx * back
    prismX(trim, Math.min(x, x1), Math.max(x, x1), [[y - h, Z(z0)], [y + h, Z(z0)], [y + h, Z(z1)], [y, Z(zr) - 0.05], [y - h, Z(z1)]])
    roofX(slate, Math.min(x + sx * 0.15, x1), Math.max(x + sx * 0.15, x1), y, h, Z(z1) + 0.08, Z(zr) + 0.08, 0.15, 0.12)
    const f = sx < 0 ? W(x, y) : E(x, y)
    flatShape(win, f, archShape(0, w * 0.5, Z(z0) + 0.35, Z(z1) - 0.1, detail ? 8 : 5), 0.05)
  }

  // ============================================================ the 1800 church
  prismX(brick, XW, XE, [[YC - HW, 0], [YC + HW, 0], [YC + HW, EAVE - 0.2], [YC, RIDGE - 0.2], [YC - HW, EAVE - 0.2]])
  roofX(tile, XW - 0.3, XE + 0.2, YC, HW, EAVE, RIDGE, 0.55, 0.22)
  // the white coved eaves
  for (const sg of [-1, 1]) {
    const y = YC + sg * HW
    prismX(trim, XW - 0.15, XE, [[y, Z(14.45)], [y + sg * 0.1, Z(14.45)], [y + sg * 0.18, Z(14.85)], [y + sg * 0.48, Z(15.15)], [y + sg * 0.48, Z(15.25)], [y, Z(15.55)]])
  }
  // limewashed plinth
  box(trim, XW - 0.1, YC - HW - 0.1, -14.8, YC + HW + 0.1, 0, Z(7.05))

  const front = W(XW, YC)
  // white rake boards
  {
    const k = (RIDGE - EAVE) / HW, u = 0.24, d = 0.42
    const at = (s: number, o: number): XY => [s, RIDGE - Math.abs(s) * k - o]
    for (const sg of [-1, 1]) extrudeShape(trim, front, [at(0, u), at(sg * (HW + 0.45), u), at(sg * (HW + 0.45), u + d), at(0, u + d)], 0, 0.2)
  }
  // the string course and its little shadow
  if (detail) extrudeShape(brick, front, bar(-HW, Z(15.3), HW, Z(15.45)), 0, 0.09)
  for (const s of [-4.05, 4.05]) arched(front, s, 1.6, 9.7, 13.35)
  arched(front, 0, 1.55, 11.65, 13.35)
  door(trim, win, slate, front, 0, 1.6, Z(7.35), Z(9.55), detail)
  hood(trim, slate, front, 0, Z(9.95), 1.6, 1.35, detail)
  // stone steps
  for (let i = 0, n = detail ? 5 : 3; i < n; i++) {
    const t = (i + 1) / n
    box(trim, XW - 0.6 - (1 - t) * 1.7 - 0.35, YC - 1.5, XW, YC + 1.5, 0, Z(5.9 + 1.42 * t))
  }
  // the plaque
  if (detail) extrudeShape(slate, front, archShape(4.0, 0.75, Z(7.75), Z(8.5), 8), 0, 0.06)

  // the musicians' balcony on its coved white bracket
  {
    const h = 3.7, d = 1.3, z0 = Z(15.6), zf = Z(15.88), zt = Z(17.1)
    prismY(trim, YC - h + 0.35, YC + h - 0.35, [[XW, z0], [XW - d + 0.12, z0], [XW - d + 0.3, z0 - 0.25], [XW - 0.35, Z(14.95)], [XW, Z(14.9)]])
    box(trim, XW - d - 0.08, YC - h - 0.05, XW, YC + h + 0.05, z0, zf)
    const post = (x: number, y: number) => box(trim, x - 0.17, y - 0.17, x + 0.17, y + 0.17, zf, zt + 0.06)
    const X = XW - d + 0.12
    for (let i = 0; i <= 5; i++) post(X, YC - h + 0.12 + i * (2 * h - 0.24) / 5)
    box(trim, X - 0.12, YC - h, X + 0.12, YC + h, zt - 0.18, zt)
    box(trim, X - 0.1, YC - h, X + 0.1, YC + h, zf, zf + 0.18)
    const per = detail ? 5 : 3, bw = detail ? 0.075 : 0.13
    for (let i = 0; i < 5; i++) for (let j = 0; j < per; j++) {
      const y = YC - h + 0.12 + (i + (j + 1) / (per + 1)) * (2 * h - 0.24) / 5
      box(trim, X - 0.05, y - bw, X + 0.05, y + bw, zf + 0.18, zt - 0.18)
    }
    for (const sg of [-1, 1]) {
      const y = YC + sg * (h - 0.12)
      box(trim, X, y - 0.12, XW, y + 0.12, zt - 0.18, zt)
      box(trim, X, y - 0.1, XW, y + 0.1, zf, zf + 0.18)
      for (const t of [0.35, 0.65]) box(trim, X + t * (XW - X) - bw, y - 0.05, X + t * (XW - X) + bw, y + 0.05, zf + 0.18, zt - 0.18)
    }
    arched(front, 0, 1.05, 16.0, 18.0)
    if (detail) for (const s of [-2.9, 2.9]) arched(front, s, 0.7, 16.2, 17.3)
  }

  // the clock: a dark face, pale numerals and hands
  {
    const zc = Z(20.4), R = 1.18
    extrudeShape(slate, front, arc(0, zc, R, 0, 360, detail ? 28 : 16).slice(0, -1), 0, 0.1)
    for (let k = 0; k < 12; k++) {
      if (!detail && k % 3) continue
      const a = k * Math.PI / 6, c = Math.cos(a), s = Math.sin(a), r0 = 0.8, r1 = 1.04, t = detail ? 0.045 : 0.08
      flatShape(trim, front, [[c * r0 + s * t, zc + s * r0 - c * t], [c * r1 + s * t, zc + s * r1 - c * t], [c * r1 - s * t, zc + s * r1 + c * t], [c * r0 - s * t, zc + s * r0 + c * t]], 0.13)
    }
    for (const [a, L, t] of [[20, 0.6, 0.07], [-52, 0.9, 0.05]]) {
      const c = Math.cos(a * Math.PI / 180), s = Math.sin(a * Math.PI / 180)
      flatShape(trim, front, [[s * t, zc - c * t], [c * L + s * t, zc + s * L - c * t], [c * L - s * t, zc + s * L + c * t], [-s * t, zc + c * t]], 0.14)
    }
  }

  // side windows, west of the porch, and the north door
  const south = S(0, YC - HW), north = N(0, YC + HW)
  for (const x of [-20.7, -16.9]) arched(south, x, 1.6, 9.7, 13.35)
  door(trim, win, slate, north, 23.9, 1.8, Z(7.05), Z(9.1), detail)
  hood(trim, slate, north, 23.9, Z(9.5), 1.7, 1.35, detail)
  box(trim, -25.6, YC + HW, -22.2, YC + HW + 1.3, 0, Z(7.05))
  // chimney at the east gable
  box(brick, -1.2, YC - 0.55, -0.1, YC + 0.55, Z(21.5), Z(24.4))
  box(brick, -1.3, YC - 0.65, 0, YC + 0.65, Z(24.15), Z(24.4))

  // the cupola
  {
    const cx = -25.75, cy = YC
    octoLoft(trim, cx, cy, [[1.7, Z(19.8)], [1.7, Z(24.0)], [1.88, Z(24.05)], [1.88, Z(24.2)], [1.6, Z(24.24)]], true)
    lantern(trim, cx, cy, 1.6, Z(24.2), Z(25.15), Z(26.0), Z(26.6), 0.86, detail)
    octoLoft(trim, cx, cy, [[1.55, Z(26.5)], [1.72, Z(26.52)], [2.05, Z(26.9)], [2.14, Z(27.05)]], false, true)
    const dome: [number, number][] = detail
      ? [[2.14, 27.05], [1.8, 27.4], [1.52, 27.9], [1.37, 28.5], [1.3, 29.2], [1.15, 29.85], [0.85, 30.45], [0.52, 30.95], [0.27, 31.45], [0.09, 32.2]]
      : [[2.14, 27.05], [1.55, 27.8], [1.3, 29.2], [0.9, 30.4], [0.3, 31.4], [0.09, 32.2]]
    octoLoft(green, cx, cy, dome.map(([h, z]) => [h, Z(z)]), true)
    const r = 0.46, n = detail ? 6 : 4
    lathe(trim, cx, cy, arc(0, 0, 1, -90, 90, n).map(([c, s]) => [Math.max(c, 0) * r, Z(32.6) + s * r * 1.12]), detail ? 14 : 10)
    // the vane
    const rod = detail ? 0.05 : 0.08
    box(slate, cx - rod, cy - rod, cx + rod, cy + rod, Z(33), Z(35.5))
    solid(slate, S(cx, cy), [[-0.75, Z(34.25)], [-0.25, Z(34.32)], [0.75, Z(34.15)], [0.5, Z(34.4)], [0.75, Z(34.65)], [-0.25, Z(34.48)]], -0.04, 0.04)
    // louvres on the north and south faces; the bell
    for (const f of [S(cx, cy - 1.7), N(cx, cy + 1.7)]) {
      extrudeShape(slate, f, bar(-0.5, Z(21.75), 0.5, Z(23.7)), 0, 0.05)
      if (detail) for (let i = 0; i < 5; i++) flatShape(trim, f, bar(-0.5, Z(21.98 + i * 0.36), 0.5, Z(22.08 + i * 0.36)), 0.07)
    }
    if (detail) { lathe(slate, cx, cy, [[0.42, Z(25.2)], [0.3, Z(25.45)], [0.22, Z(25.9)], [0, Z(26.05)]], 10); disc(slate, cx, cy, 0.42, Z(25.2), 10, false); box(slate, cx - 0.05, cy - 0.05, cx + 0.05, cy + 0.05, Z(26), Z(26.5)) }
  }

  // ============================================================ the south porch and the low link behind it
  {
    const xc = -12, h = 2.6, y0 = -44.3, y1 = YC - HW
    prismY(brick, y0, y1, [[xc - h, 0], [xc + h, 0], [xc + h, Z(10.8)], [xc, Z(12.95)], [xc - h, Z(10.8)]])
    roofY(tile, y0 - 0.3, y1, xc, h, Z(11.0), Z(13.2), 0.35, 0.18)
    const f = S(xc, y0)
    const k = 2.2 / 2.6
    for (const sg of [-1, 1]) extrudeShape(trim, f, [[0, Z(13.0)], [sg * 2.85, Z(13.0 - 2.85 * k)], [sg * 2.85, Z(12.7 - 2.85 * k)], [0, Z(12.7)]], 0, 0.15)
    for (const s of [-1.15, 1.15]) arched(f, s, 0.95, 7.9, 10.0)
    if (detail) { oculus(f, 0, 11.9, 0.22); for (const s of [-0.85, 0.85]) flat(f, s, 0.32, 10.75, 11.25) }
    door(trim, win, slate, W(xc - h, -42.3), 0, 1.7, Z(7.0), Z(9.1), detail)
    hood(trim, slate, W(xc - h, -42.3), 0, Z(9.35), 1.55, 1.2, detail)
    box(trim, xc - h - 1.2, -43.7, xc - h, -40.9, 0, Z(6.95))
    box(brick, xc + h, -43.6, 2.4, y1, 0, Z(10.1), slate)
  }

  // ============================================================ the lean-to at the east end, green metal roof
  {
    const x0 = XE, x1 = 6, y0 = -40.2, y1 = -24.5, zb = Z(13.35), zt = Z(15.8)
    box(brick, x0, y0, x1, y1, 0, zb, null)
    const a: V3 = [x0, y0 - 0.3, zb], b: V3 = [x1 + 0.3, y0 - 0.3, zb], c: V3 = [x1 + 0.3, y1 + 0.3, zb], d: V3 = [x0, y1 + 0.3, zb]
    const t0: V3 = [x0, y0 + 3.2, zt], t1: V3 = [x0, y1 - 3.2, zt]
    quadO(green, b, c, t1, t0, [1, 0, 1]); triO(green, a, b, t0, [0, -1, 1]); triO(green, d, c, t1, [0, 1, 1])
    quadO(green, a, b, c, d, [0, 0, -1])
  }

  // ============================================================ the link range with its own cupola
  {
    const x0 = -20, x1 = -5, y0 = YC + HW, y1 = -13.9
    box(brick, x0, y0, x1, y1, 0, Z(15.5), null)
    prismY(slate, -29.5, -10.6, [[x0 - 0.35, Z(15.35)], [-15.3, Z(19.8)], [-9.4, Z(19.8)], [x1 + 0.35, Z(15.35)]])
    box(trim, -15.1, -29.4, -9.6, -10.9, Z(19.7), Z(19.9))
    for (const f of [W(x0, (y0 + y1) / 2), E(x1, (y0 + y1) / 2)]) extrudeShape(trim, f, bar(-5.2, Z(14.75), 5.2, Z(15.35)), 0, 0.22)
    for (const y of [-14.9, -18.1, -21.3]) dormer(-19.1, y, -1, 16.1, 17.7, 1.15, 2.7)
    for (const y of [-16.4, -21.5]) dormer(-5.9, y, 1, 16.1, 17.7, 1.15, 2.7)
    const f = W(x0, 0)
    for (const y of [-15.9, -18.8, -21.7]) arched(f, -y, 1.3, 12.0, 14.3)
    door(trim, win, slate, f, 15.9, 1.6, Z(8.0), Z(10.0), detail)
    hood(trim, slate, f, 15.9, Z(10.2), 1.35, 1.1, detail)
    box(trim, x0 - 1.1, -17.4, x0, -14.4, 0, Z(7.95))
    // the low parts round the little court
    box(brick, x1, -18.5, 0.9, -13.9, 0, Z(15.8), trim)
    box(brick, 0.9, -18.5, 2.6, -13.9, 0, Z(11.2), slate)
    box(brick, -1.4, YC + HW, 2.6, -18.5, 0, Z(10.8), green)

    const cx = -11.7, cy = -19.6
    octoLoft(trim, cx, cy, [[1.92, Z(19.6)], [1.92, Z(22.0)]], true)
    lantern(trim, cx, cy, 1.92, Z(22.0), Z(23.0), Z(26.3), Z(27.2), 1.05, detail)
    octoLoft(trim, cx, cy, [[1.88, Z(27.1)], [1.98, Z(27.12)], [2.2, Z(27.4)], [2.24, Z(27.6)]], false, true)
    octoLoft(green, cx, cy, ([[2.24, 27.6], [1.95, 28.15], [1.45, 28.85], [0.8, 29.4], [0.25, 29.75], [0.12, 30.4], [0.04, 31.3]] as [number, number][]).map(([h, z]) => [h, Z(z)]), true)
    if (detail) for (let k = 0; k < 8; k += 2) {
      const n: XY = [Math.round(Math.cos(k * Math.PI / 4)), Math.round(Math.sin(k * Math.PI / 4))]
      extrudeShape(slate, { o: [cx + n[0] * 1.92, cy + n[1] * 1.92, 0], n }, arc(0, Z(21), 0.3, 0, 360, 12).slice(0, -1), 0, 0.05)
    }
  }

  // ============================================================ the middle block: a hipped, flat-decked mass with a gable through it
  {
    const x0 = -22.2, x1 = 2.7, y0 = -14, y1 = 10.6, yg = -2, hg = 6.4
    box(brick, x0, y0, x1, y1, 0, Z(15.7), null)
    hip(slate, [x0 - 0.35, y0 - 0.35, x1 + 0.35, y1 + 0.35], Z(15.7), [-17.7, -10.3, -1.4, 6.4], Z(20.5))
    box(trim, -17.5, 0.6, -1.6, 6.2, Z(20.4), Z(20.6)); box(trim, -17.5, -10.1, -1.6, -4.6, Z(20.4), Z(20.6))
    prismX(brick, x0 - 0.8, x1 + 0.2, [[yg - hg, 0], [yg + hg, 0], [yg + hg, Z(16.1)], [yg, Z(22.6)], [yg - hg, Z(16.1)]])
    roofX(slate, x0 - 1.05, x1 + 0.45, yg, hg, Z(16.3), Z(22.85), 0.3, 0.2)
    // white coved cornice under the wings' eaves
    for (const y of [(y0 + yg - hg) / 2, (y1 + yg + hg) / 2]) for (const f of [W(x0, y), E(x1, y)]) {
      const h = Math.abs(y - (y < yg ? y0 : y1))
      extrudeShape(trim, f, bar(-h, Z(14.9), h, Z(15.65)), 0, 0.2)
    }
    extrudeShape(trim, N((x0 + x1) / 2, y1), bar((x0 - x1) / 2, Z(14.9), (x1 - x0) / 2, Z(15.65)), 0, 0.2)
    extrudeShape(trim, S((x0 - 20) / 2, y0), bar(-1.1, Z(14.9), 1.1, Z(15.65)), 0, 0.2)
    {
      const f = W(x0 - 0.8, yg)
      oculus(f, 0, 20.6, 0.48)
      arched(f, 0, 1.05, 16.9, 19.0)
      for (const s of [-2.6, 2.6]) flat(f, s, 0.45, 17.3, 18.3)
      arched(f, 0, 1.25, 12.45, 14.5)
      for (const s of [-3.5, 3.5]) {
        arched(f, s, 1.35, 9.2, 14.6)
        flatShape(trim, f, bar(s - 0.68, Z(11.3), s + 0.68, Z(12.2)), 0.08)
      }
      door(trim, win, slate, f, 0, 1.6, Z(8.4), Z(10.4), detail)
      hood(trim, slate, f, 0, Z(10.6), 1.55, 1.3, detail)
    }
    for (const y of [-11.2, 7.5]) arched(W(x0, y), 0, 1.45, 9.5, 14.3)
    arched(S(-21.1, y0), 0, 1.0, 9.8, 13.6)
  }

  // ============================================================ the stair and the passage to the north wing
  prismY(brick, 10.6, 13.3, [[-6.5, 0], [1.5, 0], [1.5, Z(16.1)], [-6.5, Z(11.0)]])
  prismY(slate, 10.6, 13.5, [[-6.7, Z(10.95)], [1.5, Z(16.15)], [1.5, Z(16.35)], [-6.7, Z(11.15)]])
  prismY(brick, 9.5, 17.6, [[1.5, 0], [5.2, 0], [5.2, Z(15.9)], [3.35, Z(17)], [1.5, Z(15.9)]])
  roofY(slate, 9.5, 17.6, 3.35, 1.85, Z(16.05), Z(17.2), 0.25, 0.15)
  box(brick, 2.7, 5.2, 5.2, 9.5, 0, Z(8.4), slate)

  // ============================================================ the north wing (no photo shows its walls, so they are plain; the dormers are in the lidar and orthophoto)
  {
    const xc = 10.8, h = 9.4, y0 = 17.4, y1 = 40.3
    prismY(brick, y0, y1, [[xc - h, 0], [xc + h, 0], [xc + h, Z(16.4)], [xc, Z(23.9)], [xc - h, Z(16.4)]])
    roofY(slate, y0 - 0.25, y1 + 0.25, xc, h, Z(16.6), Z(24.1), 0.3, 0.2)
    for (const y of [20.7, 24.3, 27.9, 31.6, 35.4]) dormer(2.9, y, -1, 17.5, 19.2, 1.5, 3.2)
    for (const y of [24.3, 32, 36]) dormer(18.7, y, 1, 17.5, 19.2, 1.5, 3.2)
    box(brick, 19.2, 19.4, 21.6, 22.6, 0, Z(26.2)) // the big stack
    const flatRoof = (x: number, y: number, X: number, Y: number, z: number, par: number, open: string) => {
      box(brick, x, y, X, Y, 0, Z(z), slate)
      const t = 0.35
      if (open.includes('n')) box(trim, x, Y - t, X, Y, Z(z), Z(z + par))
      if (open.includes('s')) box(trim, x, y, X, y + t, Z(z), Z(z + par))
      if (open.includes('e')) box(trim, X - t, y, X, Y, Z(z), Z(z + par))
      if (open.includes('w')) box(trim, x, y, x + t, Y, Z(z), Z(z + par))
    }
    flatRoof(20.2, 24.3, 34.3, y1, 16.4, 0.8, 'ne')
    flatRoof(24.6, 18.4, 34.3, 24.3, 16.6, 0.6, 'swe')
    flatRoof(34.3, 24.9, 38.8, y1, 13, 0.8, 'nse')
    box(brick, 20, 26.9, 31, 29.9, Z(16), Z(19.4), slate); box(brick, 28, 22, 31, 26.9, Z(16), Z(19.4), slate); box(brick, 31, 22, 33.9, 26, Z(16), Z(18.9), slate)
  }

  return [
    { part: brick, material: finish('moravian-brick', 0xb0846b) },
    { part: tile, material: finish('moravian-tile', 0xb35d49) },
    { part: slate, material: finish('moravian-slate', 0x79828a) },
    { part: trim, material: PALETTE.trim },
    { part: win, material: PALETTE.window },
    { part: green, material: finish('verdigris', 0xa0cbb9) },
  ]
}

if (import.meta.main) {
  const id = 'wsnc-home-moravian-church'
  const x = { bearing: -8.2, height: Z(35.5), replaces: ['way/628847100'] }
  await writePair(id, 'Home Moravian Church', build, x)
}
/** Write a model's low and detail GLBs, each held to its budget. */
export async function writePair(id: string, name: string, make: (detail: boolean) => { part: Part; material: any }[], extras: Record<string, unknown>) {
  const { writeGlb } = await import('./mesh')
  const low = finishGlb(name, make(false), extras, 6500)
  const parts = make(true).filter((p) => p.part.triangles)
  const tris = parts.reduce((n, p) => n + p.part.triangles, 0)
  const hi = writeGlb(name, parts, { license: 'CC0-1.0', elevation: 0, frame: 'Y up, -Z north, +X east, metres; origin at the anchor on the ground', ...extras })
  if (tris > 40000 || hi.length > 1536 * 1024 || parts.length > 6) throw new Error(`Detail budget exceeded: ${tris}, ${hi.length}`)
  const dir = new URL('../models/', import.meta.url).pathname
  await Bun.write(`${dir}${id}.glb`, low.glb)
  await Bun.write(`${dir}${id}.detail.glb`, hi)
  console.log(`${id}: low ${low.triangles} tris ${low.glb.length} B; detail ${tris} tris ${hi.length} B`)
}
