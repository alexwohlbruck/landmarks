/**
 * 100 North Main Street, Winston-Salem, NC (Cesar Pelli & Associates, 1995;
 * built as the Wachovia Center, later the Wells Fargo Center). A shaft of
 * white granite whose corners step back three times into an octagon, under a
 * ribbed granite dome shaped after the Moravian arch. The city's tallest
 * building.
 *
 * SOURCES
 * - OSM: outline way/287079410 with parts way/1194670757 to way/1194670762 and
 *   way/1194674846, and the west canopy way/1194674237. Gives the position,
 *   the bearing (351.6) and the annex's plan. Its levels and "height=140" are
 *   not used for shapes.
 * - USGS lidar, USGS_LPC_NC_Phase4_Forsyth_2017_LAS_2019 (flown 2017), 0.5 m
 *   grid: every tier height and setback, the dome's profile on the main and
 *   the diagonal faces, the annex, its sunscreens and the terrace.
 * - NC OneMap latest orthophoto (services.nconemap.gov; "NC OneMap terms: free
 *   and unrestricted use"): the dome's eight panels and open top, the annex's
 *   solid roof and sunscreens, the north and west canopies.
 * - Published: 34 storeys, 460 ft (140 m), dome 59 ft (18 m), Olympia white
 *   granite, Cesar Pelli, 1995
 *   (https://en.wikipedia.org/wiki/100_North_Main_Street). The lidar puts the
 *   dome's rim 140.6 m over the plaza, which agrees.
 * - Photos, all Wikimedia Commons (https://commons.wikimedia.org/wiki/File:...):
 *   "100 North Main Street.JPG", James Willamor, CC BY-SA 3.0: dome close up,
 *     its courses, ribs and the window rhythm.
 *   "100 North Main Street, Winston-Salem, 2025-02-28.jpg", Cbaile19, CC0.
 *   "100 North Main Street (January 2023) 11.jpg", DiscoA340, CC BY-SA 4.0:
 *     whole building and annex from the south-west.
 *   "100 North Main Street from afar.jpg", Candeadly, CC BY 4.0.
 *   "100 North Main Street, Winston-Salem.jpg", JJonahJackalope, CC BY-SA 4.0.
 *   "Wachovia (Wells Fargo) Center, Winston-Salem, NC (49030988411).jpg",
 *     Warren LeMay, CC0.
 *   "Wells Fargo Center Winston.JPG", Alexisrael, CC BY-SA 3.0: corner tiers.
 *   "Wells Fargo Center in Downtown Winston-Salem, NC (30883950274).jpg", Paul
 *     Sableman, CC BY 2.0: the north entrance and the lower storeys.
 *   "Wells Fargo Center (30911266124).jpg", Paul Sableman, CC BY 2.0, and
 *   "100 North Main Street at Night 13.jpg", DiscoA340, CC BY-SA 4.0: night.
 *
 * FRAME: heights below are written as lidar metres over 270.8 m and lowered by
 * BASE, the lowest ground the footprint touches (Liberty Street, at the
 * south-west corner). The entrance plaza is 7.6 m higher.
 *
 * MEASURED: all tier outlines and heights, dome profile, annex heights, storey
 * height (4.0 m, from the tier tops at 91, 111, 119 and 127).
 * FROM PHOTOS: 5 bays in each main face and 3 beside it, window sizes, dome
 * courses and panel counts, the lower storeys, night lighting.
 * ESTIMATED: the annex's post count and glass line, the west street doors
 * (half hidden by trees), and the east terrace. The lidar outline is about
 * 0.7 m larger all round than OSM's; the lidar size is used on OSM's centre.
 */
import { Part, writeGlb, type V3 } from './mesh'
import { PALETTE, finish } from './palette'

type XY = [number, number]
type Mat = 'granite' | 'shade' | 'window' | 'roof' | 'trim' | 'brick'

const ANCHOR = { lng: -80.2439691, lat: 36.095232, bearing: 351.6 }
/** Tower centre in the model's frame, between OSM's centre and the lidar's. */
const C: XY = [-2.75, 20.7]
const BASE = 1.0
const PLAZA = 8.2
/** Half widths: the projecting main bays, the corner blocks. */
const BAY = 22.6, CORNER = 21.9, BAY_HALF = 10.8
/** The main bays above their setback, which carry the dome. */
const UP = 19.9, UP_HALF = 9.6
const R2 = Math.SQRT2

/** Dome radius on the main faces, by lidar height. */
const DOME: XY[] = [[131, 19.9], [133, 19.4], [135, 18.8], [137, 18.0], [139.3, 16.6], [141, 15.5], [142.5, 14.4], [144.4, 12.7], [145.6, 10.8], [147, 8.6], [148, 6.7], [148.8, 4.8], [149.4, 3.2]]
const at = (t: XY[], x: number) => {
  let i = 1
  while (i < t.length - 1 && t[i][0] < x) i++
  const [a, b] = [t[i - 1], t[i]], f = Math.min(1, Math.max(0, (x - a[0]) / (b[0] - a[0])))
  return a[1] + (b[1] - a[1]) * f
}
/** Half width of a main dome face at radius r: a regular octagon at the top, the bay's width at the base. */
const domeHalf = (r: number) => r * (0.414 + 0.0685 * (r / UP) ** 2)
/** How far the diagonal faces sit behind the main ones, so those stand proud as fins. */
const RECESS: XY[] = [[122, 2.2], [131, 2.2], [135, 1.6], [139.3, 1.4], [144.4, 1.0], [146.5, 0.5], [149.4, 0]]

function build(detail: boolean) {
  const P: Record<Mat, Part> = { granite: new Part(), shade: new Part(), window: new Part(), roof: new Part(), trim: new Part(), brick: new Part() }
  const Z = (h: number) => Math.max(0, h - BASE)

  /** A convex counter-clockwise ring moved inwards by d. */
  const inset = (ring: XY[], d: number): XY[] => ring.map((p, i) => {
    const a = ring[(i + ring.length - 1) % ring.length], b = ring[(i + 1) % ring.length]
    const u = [p[0] - a[0], p[1] - a[1]], v = [b[0] - p[0], b[1] - p[1]]
    const lu = Math.hypot(u[0], u[1]), lv = Math.hypot(v[0], v[1])
    const n1 = [-u[1] / lu, u[0] / lu], n2 = [-v[1] / lv, v[0] / lv]
    const k = d / (1 + n1[0] * n2[0] + n1[1] * n2[1])
    return [p[0] + (n1[0] + n2[0]) * k, p[1] + (n1[1] + n2[1]) * k] as XY
  })
  const lift = (ring: XY[], h: number): V3[] => ring.map(([x, y]) => [x, y, Z(h)])
  /** A tier: walls, a bevelled parapet and a sunk roof. `foot` closes an overhanging underside. */
  const tier = (m: Mat, ring: XY[], h0: number, h1: number, o: { rim?: number; sink?: number; roof?: Mat; foot?: boolean } = {}) => {
    const { rim = 0.6, sink = 0.9, roof = 'roof', foot = false } = o
    const lip = inset(ring, 0.2), inner = inset(ring, rim)
    P[m].loft([lift(ring, h0), lift(ring, h1 - 0.25), lift(lip, h1), lift(inner, h1), lift(inner, h1 - sink)])
    P[roof].cap(lift(inner, h1 - sink), true)
    if (foot) P[m].cap(lift(ring, h0), false)
  }
  const box = (m: Mat, x0: number, x1: number, y0: number, y1: number, h0: number, h1: number, foot = false) => {
    const r: XY[] = [[x0, y0], [x1, y0], [x1, y1], [x0, y1]]
    P[m].loft([lift(r, h0), lift(r, h1)])
    P[m].cap(lift(r, h1), true)
    if (foot) P[m].cap(lift(r, h0), false)
  }
  const around = (pts: XY[]): XY[] => pts.map(([x, y]) => [C[0] + x, C[1] + y])
  /** A square of half width s with its corners cut back by `leg`. */
  const cut = (s: number, leg: number): XY[] => {
    const e = s - leg
    return around([[-e, -s], [e, -s], [s, -e], [s, e], [e, s], [-e, s], [-s, e], [-s, -e]])
  }

  /**
   * A tower face seen from outside: u runs to the right from its centre, d is
   * its distance from the tower's centre. Side 0 is south, then east, north
   * and west; the halves are the corner faces between.
   */
  const face = (side: number, d: number) => {
    const t = side * Math.PI / 2, c = Math.cos(t), s = Math.sin(t)
    const p = (u: number, h: number, out = 0): V3 => [C[0] + u * c + (d + out) * s, C[1] + u * s - (d + out) * c, Z(h)]
    return {
      p,
      panel: (m: Mat, u0: number, u1: number, h0: number, h1: number, out = 0.05) => P[m].quad(p(u0, h0, out), p(u1, h0, out), p(u1, h1, out), p(u0, h1, out)),
      /** A raised bar with its sides. */
      bar: (m: Mat, u0: number, u1: number, h0: number, h1: number, out: number) => {
        P[m].quad(p(u0, h0, out), p(u1, h0, out), p(u1, h1, out), p(u0, h1, out))
        P[m].quad(p(u0, h0), p(u0, h0, out), p(u0, h1, out), p(u0, h1))
        P[m].quad(p(u1, h0, out), p(u1, h0), p(u1, h1), p(u1, h1, out))
        P[m].quad(p(u0, h1, out), p(u1, h1, out), p(u1, h1), p(u0, h1))
        P[m].quad(p(u0, h0), p(u1, h0), p(u1, h0, out), p(u0, h0, out))
      },
    }
  }
  type Face = ReturnType<typeof face>
  /** Windows of the storeys whose floors are h0, h0 + 4 ... up to h1. */
  const storeys = (f: Face, cols: XY[], h0: number, h1: number) => {
    if (!detail) {
      // Two storeys to a panel, on one grid for the whole tower.
      for (let b = h0; b < h1;) {
        const e = Math.min(h1, 23 + (Math.floor((b - 23) / 8) + 1) * 8)
        for (const [a, c] of cols) { const t = c - a > 2 ? 0.25 : 0; f.panel('window', a + t, c - t, b + 0.1, Math.max(e - 1.9, b + 1.8)) }
        b = e
      }
      return
    }
    for (const [a, c] of cols) {
      for (let b = h0; b < h1; b += 4) {
        f.panel('window', a, c, b - 0.25, b + 1.8)
        f.panel('roof', a, c, b + 2.55, b + 3.25)
      }
      if (c - a > 1.7) f.bar('trim', (a + c) / 2 - 0.09, (a + c) / 2 + 0.09, h0 - 0.25, h1 - 0.75, 0.16)
    }
  }
  const cols = (centres: number[], w: number): XY[] => centres.map((c) => [c - w / 2, c + w / 2])
  const mirror = (c: XY[]): XY[] => [...c, ...c.map(([a, b]) => [-b, -a] as XY)]
  const BAYS = cols([-7.6, -3.8, 0, 3.8, 7.6], 2.75)

  // ---- The shaft: a square whose corners step back at 44, 91, 111 and 127 m.
  tier('granite', cut(CORNER, 0.35), BASE, 44)
  tier('granite', cut(CORNER, 2.4), 42, 91.3)
  tier('granite', cut(CORNER, 6.2), 89, 110.9)
  tier('granite', cut(18.9, 5.5), 109, 126.7, { sink: 3.7 })
  for (const [hx, hy] of [[BAY_HALF, BAY], [BAY, BAY_HALF]]) tier('granite', around([[-hx, -hy], [hx, -hy], [hx, hy], [-hx, hy]]), BASE, 119.3)
  for (const [hx, hy] of [[UP_HALF, UP], [UP, UP_HALF]]) {
    const r = around([[-hx, -hy], [hx, -hy], [hx, hy], [-hx, hy]])
    P.granite.loft([lift(r, 118), lift(r, 131)])
  }

  for (let side = 0; side < 4; side++) {
    const bay = face(side, BAY), wall = face(side, CORNER), oct = face(side, 18.9), up = face(side, UP)
    storeys(bay, BAYS, 23, 119)
    storeys(wall, mirror(cols([12.7, 16.3, 19.9], 2.5)), 23, 43)
    storeys(wall, mirror([[11.45, 13.95], [15.05, 17.55], [18.2, 19.1]]), 43, 91)
    storeys(wall, mirror([[11.45, 13.95]]), 91, 111)
    storeys(oct, mirror([[11.1, 12.8]]), 111, 121)
    // The storey behind the dome's foot, and four rows of louvres over it.
    for (const [a, c] of BAYS) {
      up.panel('window', a, c, 119.4, 121)
      for (const h of detail ? [122, 123.55, 125.1, 126.65] : [122.3, 125.1]) up.panel('roof', a, c, h, h + (detail ? 0.75 : 1.5))
      if (detail) up.bar('trim', (a + c) / 2 - 0.09, (a + c) / 2 + 0.09, 119.4, 127.6, 0.16)
      if (detail) up.panel('shade', a, c, 128.5, 129.2), up.panel('shade', a, c, 129.7, 130.4)
    }
    const q = side + 0.5
    storeys(face(q, (2 * CORNER - 2.4) / R2), [[-1.05, 1.05]], 43, 91)
    storeys(face(q, (2 * CORNER - 6.2) / R2), cols([-2.7, 0, 2.7], 1.9), 91, 111)
    const shoulder = face(q, 32.3 / R2)
    storeys(shoulder, cols([-2.35, 0, 2.35], 1.6), 111, 121)
    for (const [a, c] of cols([-2.35, 0, 2.35], 1.6)) for (const h of [123.2, 124.9]) shoulder.panel('shade', a, c, h, h + 1)

    // ---- The lower storeys: big square windows over and under a string course.
    // The south side stands behind the annex.
    const south = side === 0
    const low = [...BAYS.map((c) => [bay, c] as [Face, XY]), ...mirror(cols([12.7, 16.3, 19.9], 2.5)).map((c) => [wall, c] as [Face, XY])]
    for (const [f, [a, c]] of low) {
      const a1 = a + 0.25, c1 = c - 0.25
      f.panel('window', a1, c1, 19.6, 21.8)
      if (south) continue
      f.panel('window', a1, c1, 14, 16.3)
      if (detail) for (const h of [12.8, 11.7, 10.6]) f.panel('roof', a1, c1, h, h + 0.55)
      // West: glazed openings down to Liberty Street, 6 m below the plaza.
      if (side === 3) f.panel('window', a1, c1, f === bay ? 3.2 : 4.6, 8.6)
      else if (side === 1) f.panel('window', a1, c1, PLAZA + 0.1, 11.6)
      else if (f === wall) f.panel('window', a1, c1, PLAZA + 0.4, 11.6)
    }
    bay.bar('granite', -BAY_HALF - 0.1, BAY_HALF + 0.1, 17.7, 18.2, 0.3)
    for (const s of [-1, 1]) wall.bar('granite', s > 0 ? BAY_HALF : -CORNER - 0.3, s > 0 ? CORNER + 0.3 : -BAY_HALF, 17.7, 18.2, 0.3)
  }

  // ---- North entrance on the plaza: glass doors under a long shallow arch of a canopy.
  {
    const f = face(2, BAY), n = detail ? 12 : 6, half = 10.4, depth = 3.6
    f.panel('window', -8.8, 8.8, PLAZA, 11.9)
    if (detail) for (const u of [-8.8, -5.9, -2.95, 0, 2.95, 5.9, 8.8]) f.bar('trim', u - 0.12, u + 0.12, PLAZA, 11.9, 0.2)
    const top = (i: number) => 12.1 + 1.1 * (1 - ((i / n) * 2 - 1) ** 2)
    for (let i = 0; i < n; i++) {
      const u0 = -half + (2 * half * i) / n, u1 = -half + (2 * half * (i + 1)) / n, a = top(i), b = top(i + 1)
      P.roof.quad(f.p(u0, a, depth), f.p(u1, b, depth), f.p(u1, b), f.p(u0, a))
      P.roof.quad(f.p(u0, a - 0.35), f.p(u1, b - 0.35), f.p(u1, b - 0.35, depth), f.p(u0, a - 0.35, depth))
      P.trim.quad(f.p(u0, a - 0.35, depth), f.p(u1, b - 0.35, depth), f.p(u1, b, depth), f.p(u0, a, depth))
    }
    P.trim.quad(f.p(-half, top(0) - 0.35), f.p(-half, top(0) - 0.35, depth), f.p(-half, top(0), depth), f.p(-half, top(0)))
    P.trim.quad(f.p(half, top(n) - 0.35, depth), f.p(half, top(n) - 0.35), f.p(half, top(n)), f.p(half, top(n), depth))
  }
  // West canopy over the street doors.
  {
    const f = face(3, BAY)
    f.bar('trim', -5.8, 5.8, 9, 9.4, 1.9)
  }

  // ---- The dome: four main faces carried up from the bays, four diagonals set
  // back between them, so that the main ones end in curved fins.
  {
    const smooth = !detail
    const slope = (h: number): [number, number] => {
      const dr = at(DOME, Math.min(149.4, h + 0.8)) - at(DOME, Math.max(131, h - 0.8)), dh = Math.min(149.4, h + 0.8) - Math.max(131, h - 0.8)
      const l = Math.hypot(dr, dh)
      return [dh / l, -dr / l]
    }
    const breaks = [131, 139.3, 144.4, 149.4], steps = detail ? [7, 5, 5] : [3, 2, 3]
    const levels = breaks.slice(1).map((b, i) => Array.from({ length: steps[i] + 1 }, (_, k) => breaks[i] + ((b - breaks[i]) * k) / steps[i]))
    /** One course of a face, `half` wide at each end, with sunk-looking panels between ribs. */
    const course = (side: number, h0: number, h1: number, r0: number, r1: number, w0: number, w1: number, ribs: number, ledge: number) => {
      const lo = face(side, r0), hi = face(side, r1 + ledge)
      const [nh, nv] = slope(h0), [mh, mv] = slope(h1), t = side * Math.PI / 2
      const n0: V3 = [Math.sin(t) * nh, -Math.cos(t) * nh, nv], n1: V3 = [Math.sin(t) * mh, -Math.cos(t) * mh, mv]
      const quad = (m: Mat, a: V3, b: V3, c: V3, d: V3) => {
        if (!smooth) return P[m].quad(a, b, c, d)
        P[m].tri(a, b, c, [0, 0], [0, 0], [0, 0], [n0, n0, n1])
        P[m].tri(a, c, d, [0, 0], [0, 0], [0, 0], [n0, n1, n1])
      }
      quad('granite', lo.p(-w0, h0), lo.p(w0, h0), hi.p(w1, h1), hi.p(-w1, h1))
      if (ledge > 0) {
        const back = face(side, r1)
        P.granite.quad(hi.p(-w1, h1), hi.p(w1, h1), back.p(w1, h1), back.p(-w1, h1))
      }
      const f0 = detail ? 0.2 : 0.07, f1 = detail ? 0.94 : 0.93
      const point = (k: number, f: number): V3 => {
        const a = lo.p(k * w0, h0, 0.05), b = hi.p(k * w1, h1, 0.05)
        return [a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f, a[2] + (b[2] - a[2]) * f]
      }
      for (let i = 0; i < ribs; i++) {
        const k0 = -0.92 + (1.84 * (i + 0.14)) / ribs, k1 = -0.92 + (1.84 * (i + 0.86)) / ribs
        quad('shade', point(k0, f0), point(k1, f0), point(k1, f1), point(k0, f1))
      }
    }
    const proud = (band: number, h: number) => [0.7 * Math.min(1, (h - 131) / 6), 0.05, -0.5 * (1 - (h - 144.4) / 5)][band]
    levels.forEach((hs, band) => {
      // Each band of the main faces stands a little proud of the next.
      const R = (h: number) => at(DOME, h) + proud(band, h)
      for (let k = 0; k < hs.length - 1; k++) {
        const h0 = hs[k], h1 = hs[k + 1], r0 = R(h0), r1 = R(h1), w0 = domeHalf(at(DOME, h0)), w1 = domeHalf(at(DOME, h1))
        const ledge = detail && h1 < 149 ? 0.14 : 0
        const last = k === hs.length - 2 && band < 2
        const s0 = at(DOME, h0) - at(RECESS, h0), s1 = at(DOME, h1) - at(RECESS, h1)
        for (let side = 0; side < 4; side++) {
          course(side, h0, h1, r0, r1, w0, w1, band < 2 ? 5 : detail ? 3 : 0, last ? 0 : ledge)
          // The diagonal between this face and the next.
          course(side + 0.5, h0, h1, (s0 + w0) / R2, (s1 + w1) / R2, (s0 - w0) / R2, (s1 - w1) / R2, band < 2 ? 4 : detail ? 2 : 0, last ? 0 : ledge)
          const f0 = face(side, r0), f1 = face(side, r1), g0 = face(side, s0 - 0.3), g1 = face(side, s1 - 0.3)
          if (r0 - s0 > 0.02) {
            P.granite.quad(f0.p(w0, h0), g0.p(w0, h0), g1.p(w1, h1), f1.p(w1, h1))
            P.granite.quad(g0.p(-w0, h0), f0.p(-w0, h0), f1.p(-w1, h1), g1.p(-w1, h1))
          }
          if (last) {
            const to = face(side, at(DOME, h1) + proud(band + 1, h1))
            P.granite.quad(f1.p(-w1, h1), f1.p(w1, h1), to.p(w1, h1), to.p(-w1, h1))
          }
        }
      }
    })
    // The diagonals run down behind the shoulder's parapet, and the bays' lip closes onto the dome.
    for (let side = 0; side < 4; side++) {
      const s0 = UP - at(RECESS, 122), s1 = UP - at(RECESS, 131), w = domeHalf(UP), f = face(side + 0.5, 0)
      const e0 = (s0 + w) / R2, e1 = (s1 + w) / R2, h0 = (s0 - w) / R2, h1 = (s1 - w) / R2
      P.granite.quad(f.p(-h0, 122.5, e0), f.p(h0, 122.5, e0), f.p(h1, 131, e1), f.p(-h1, 131, e1))
      // Its lowest courses, seen over the shoulder's parapet.
      for (const [b0, b1] of detail ? [[127, 127.9], [128.3, 129.2], [129.6, 130.5]] : [[127, 128.6], [129, 130.6]]) for (let i = 0; i < 4; i++) {
        const u = (k: number) => h1 * (-0.92 + (1.84 * k) / 4)
        P.shade.quad(f.p(u(i + 0.14), b0, e1 + 0.05), f.p(u(i + 0.86), b0, e1 + 0.05), f.p(u(i + 0.86), b1, e1 + 0.05), f.p(u(i + 0.14), b1, e1 + 0.05))
      }
    }
    // The open top: a sunk well with plant in it.
    const top = at(DOME, 149.4), w = domeHalf(top)
    const ring = around([[-w, -top], [w, -top], [top, -w], [top, w], [w, top], [-w, top], [-top, w], [-top, -w]])
    const eye = inset(ring, 0.35)
    P.granite.loft([lift(ring, 149.4), lift(eye, 149.4), lift(eye, 146.4)])
    P.roof.cap(lift(eye, 146.4), true)
    if (detail) box('trim', C[0] - 1.1, C[0] + 1, C[1] - 0.9, C[1] + 0.8, 146.4, 148.2)
  }

  // ---- The annex: three glazed floors on a terrace, wrapped in white sunscreens.
  const NY = C[1] - CORNER + 0.3
  type Bow = { w: number; e: number; y: number; sag: number }
  /** Down the west side, round the bowed south front and up the east side. */
  const bow = ({ w, e, y, sag }: Bow, per = detail ? 10 : 6): XY[] => [
    [w, NY], ...Array.from({ length: per + 1 }, (_, i) => { const t = i / per; return [w + (e - w) * t, y - sag * 4 * t * (1 - t)] as XY }), [e, NY],
  ]
  const mix = (a: Bow, b: Bow, t: number): Bow => ({ w: a.w + (b.w - a.w) * t, e: a.e + (b.e - a.e) * t, y: a.y + (b.y - a.y) * t, sag: a.sag + (b.sag - a.sag) * t })
  const SOLID: Bow = { w: -15.7, e: 10.8, y: -23.6, sag: 2.3 }, DECK: Bow = { w: -21.7, e: 17, y: -29.2, sag: 3 }
  const SCREEN: Bow = { w: -22.3, e: 17.7, y: -29.9, sag: 3.1 }, LOWER: Bow = { w: -25.3, e: 21, y: -33.2, sag: 3.4 }
  {
    // The terrace on its granite wall. Liberty Street's side holds the garage.
    const T = { w: -24.9, e: 28.9, s: -41.1 }
    const deck: XY[] = [[T.w, T.s], [T.e, T.s], [T.e, NY], [T.w, NY]]
    P.granite.loft([lift(deck, BASE), lift(deck, PLAZA)])
    P.brick.cap(lift(deck, PLAZA), true)
    box('granite', T.w, T.e, T.s, T.s + 0.5, PLAZA, 9.3)
    box('granite', T.e - 0.5, T.e, T.s + 0.5, -4, PLAZA, 9.3)
    box('brick', T.w - 0.15, T.w + 0.3, -37.5, -9, BASE, 9.3)
    P.roof.quad([T.w - 0.2, -24, Z(1.6)], [T.w - 0.2, -34.5, Z(1.6)], [T.w - 0.2, -34.5, Z(6.4)], [T.w - 0.2, -24, Z(6.4)])

    // Floors: glass, a white deck between, glass, a white roof edge.
    const wall = (m: Mat, b: Bow, h0: number, h1: number) => {
      const r = bow(b)
      for (let i = 0; i < r.length - 1; i++) P[m].quad([...r[i], Z(h0)], [...r[i + 1], Z(h0)], [...r[i + 1], Z(h1)], [...r[i], Z(h1)])
    }
    const plate = (m: Mat, b: Bow, h: number, up: boolean) => P[m].cap(bow(b).map(([x, y]) => [x, y, Z(h)]), up)
    const inner = mix(SOLID, DECK, 0.55)
    wall('window', inner, PLAZA, 12.4)
    plate('trim', DECK, 12.4, false)
    wall('trim', DECK, 12.4, 14.3)
    plate('trim', DECK, 14.3, true)
    wall('window', SOLID, 14.3, 18.2)
    wall('trim', SOLID, 18.2, 19.4)
    plate('roof', SOLID, 19.4, true)
    // The plant room on the roof, in its own screen.
    box('trim', -8.2, 3.4, -11.6, -7.6, 19.3, 21.7)
    P.roof.cap([[-7.7, -11.1, Z(21.75)], [2.9, -11.1, Z(21.75)], [2.9, -8.1, Z(21.75)], [-7.7, -8.1, Z(21.75)]], true)

    /** A slat of a sunscreen: a flat bar following the bow. */
    const slat = (a: Bow, b: Bow, h0: number, h1: number) => {
      const o = bow(b), i = bow(a)
      for (let k = 0; k < o.length - 1; k++) {
        P.trim.quad([...o[k], Z(h1)], [...o[k + 1], Z(h1)], [...i[k + 1], Z(h1)], [...i[k], Z(h1)])
        P.trim.quad([...i[k], Z(h0)], [...i[k + 1], Z(h0)], [...o[k + 1], Z(h0)], [...o[k], Z(h0)])
        P.trim.quad([...o[k], Z(h0)], [...o[k + 1], Z(h0)], [...o[k + 1], Z(h1)], [...o[k], Z(h1)])
        P.trim.quad([...i[k + 1], Z(h0)], [...i[k], Z(h0)], [...i[k], Z(h1)], [...i[k + 1], Z(h1)])
      }
    }
    const screen = (from: Bow, to: Bow, h: number, n: number, cover: number) => {
      for (let k = 0; k < n; k++) slat(mix(from, to, (k + 1 - cover) / n), mix(from, to, (k + 1) / n), h - 0.25, h)
    }
    screen(SOLID, SCREEN, 19.1, detail ? 7 : 3, detail ? 0.42 : 0.5)
    screen(DECK, LOWER, 13.4, detail ? 5 : 2, detail ? 0.45 : 0.55)

    // Posts, with an outrigger from each to the building.
    const sq = (x: number, y: number, h0: number, h1: number, r = detail ? 0.2 : 0.3) => box('trim', x - r, x + r, y - r, y + r, h0, h1)
    const along = (b: Bow): XY[] => {
      const n = detail ? 5 : 3, m = detail ? 10 : 6, r: XY[] = []
      for (let i = 0; i < n; i++) r.push([b.w, NY - 2 + ((b.y - NY + 2) * i) / n], [b.e, NY - 2 + ((b.y - NY + 2) * i) / n])
      for (let i = 0; i <= m; i++) { const t = i / m; r.push([b.w + (b.e - b.w) * t, b.y - b.sag * 4 * t * (1 - t)]) }
      return r
    }
    const beam = (a: XY, b: XY, h0: number, h1: number, r = 0.13) => {
      const l = Math.hypot(b[0] - a[0], b[1] - a[1]), nx = (-(b[1] - a[1]) / l) * r, ny = ((b[0] - a[0]) / l) * r
      const ring: XY[] = [[a[0] - nx, a[1] - ny], [b[0] - nx, b[1] - ny], [b[0] + nx, b[1] + ny], [a[0] + nx, a[1] + ny]]
      P.trim.loft([lift(ring, h0), lift(ring, h1)])
      P.trim.cap(lift(ring, h1), true)
      P.trim.cap(lift(ring, h0), false)
    }
    const upper = along(mix(SOLID, SCREEN, 0.93)), walls = along(SOLID)
    upper.forEach(([x, y], i) => {
      sq(x, y, 14.2, 18.9)
      if (detail) beam(walls[i], along(SCREEN)[i], 18.45, 18.85)
    })
    const outer = along(mix(DECK, LOWER, 0.8)), decks = along(DECK)
    outer.forEach(([x, y], i) => {
      sq(Math.max(T.w + 0.3, x), y, PLAZA, 13.2)
      if (detail) beam(decks[i], along(LOWER)[i], 12.75, 13.15)
    })
    if (detail) {
      // Mullions on both floors of glass, and the terrace rail.
      for (const [x, y] of along(mix(SOLID, DECK, 0.56))) sq(x, y, PLAZA, 12.4, 0.12)
      for (const [x, y] of along(SOLID)) sq(x, y, 14.3, 18.2, 0.14)
    }
  }

  // A floor at the foot of the walls with a point every couple of metres. The
  // map takes the lowest vertex in each 2 m of plan for the model's feet;
  // without these it would take window sills and doors up the slope for them.
  {
    const W = C[0] - BAY - 0.1, E = C[0] + BAY + 0.1, T = C[1] + BAY + 0.1
    const corners: XY[] = [[W, -41.1], [28.9, -41.1], [28.9, NY], [E, NY], [E, T], [W, T]]
    const ring = corners.flatMap((p, i): XY[] => {
      const q = corners[(i + 1) % corners.length], n = Math.max(1, Math.round(Math.hypot(q[0] - p[0], q[1] - p[1]) / 1.9))
      return Array.from({ length: n }, (_, k) => [p[0] + ((q[0] - p[0]) * k) / n, p[1] + ((q[1] - p[1]) * k) / n])
    })
    ring.forEach((p, i) => { const q = ring[(i + 1) % ring.length]; P.roof.tri([0, -5, 0], [q[0], q[1], 0], [p[0], p[1], 0]) })
  }

  /**
   * Floodlights stand on the setbacks: they wash the shoulders and the dome's
   * foot, fading towards its top, and run a streak up each corner below.
   */
  const lit = (p: V3, n: V3) => {
    const h = p[2] + BASE, flat = Math.hypot(n[0], n[1])
    if (flat < 0.25) return h > 122 && h < 148 ? 0.15 : 0
    const nx = Math.abs(n[0]) / flat, ny = Math.abs(n[1]) / flat, diagonal = Math.min(nx, ny) > 0.5
    const x = Math.abs(p[0] - C[0]), y = Math.abs(p[1] - C[1])
    if (h > 127) return Math.min(1, Math.max(0.05, 1 - ((h - 134) / 14) * 0.95)) * (diagonal ? 1 : 0.9)
    if (h > 118.5) return Math.max(x, y) < 20.2 ? 0.95 : 0
    if (diagonal && h >= 108.9) return 1
    if (diagonal && h >= 88.9) return 0.8
    if (diagonal && h >= 41.9) return 0.75
    if (h >= 108.9 && Math.max(x, y) < 19.2) return 0.7
    return 0
  }
  // White granite: #d8d4cd in cloud, #f2efe9 in sun, #c9c4bd in shade.
  const swatch: Record<Mat, { name: string; color: number; roughness?: number }> = {
    granite: finish('white-granite', 0xeae6de),
    shade: finish('granite-panel', 0xd2cec6),
    window: PALETTE.window,
    roof: PALETTE.roof,
    trim: finish('white-steel', 0xf8f5ef),
    brick: finish('brown-granite', 0xb39c8c),
  }
  return (Object.keys(P) as Mat[]).map((m) => ({
    part: P[m], material: { ...swatch[m], ...(m === 'granite' || m === 'shade' ? { floodlight: lit } : {}) },
  }))
}

for (const detail of [false, true]) {
  const parts = build(detail)
  if (process.env.STATS) for (const { part, material } of parts) console.log(material.name, part.triangles)
  const triangles = parts.reduce((n, { part }) => n + part.triangles, 0)
  const glb = writeGlb('100 North Main Street', parts, {
    license: 'CC0-1.0', bearing: ANCHOR.bearing, elevation: 0, anchor: [ANCHOR.lat, ANCHOR.lng], height: 148.4,
    frame: 'Y up, -Z north, +X east, metres; origin at the ground anchor',
  })
  const [maxTriangles, maxBytes] = detail ? [40000, 1.5e6] : [6500, 250_000]
  const out = new URL(`../models/wsnc-100-north-main${detail ? '.detail' : ''}.glb`, import.meta.url).pathname
  await Bun.write(out, glb)
  console.log(`${out}: ${triangles} triangles, ${(glb.length / 1024).toFixed(0)} KiB`)
  if (triangles > maxTriangles || glb.length > maxBytes) throw new Error(`over budget: ${triangles} triangles, ${glb.length} bytes`)
}
