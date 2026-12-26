/**
 * Goler Memorial A.M.E. Zion Church, 630 North Patterson Avenue,
 * Winston-Salem (1918-19, rebuilt after a fire in 1941 and enlarged in 1946):
 * procedural, CC0-1.0. A dark red brick Gothic Revival church, its gabled
 * front set between a tall belfry tower and a shorter one. National Register,
 * 1998. Not Goler Metropolitan, a separate church on East Fourth Street.
 * bun generators/wsnc-goler-memorial-church.ts  (writes low and detail GLBs)
 *
 * OSM way/489450080, which stands clear of its neighbours. Bearing 0: the
 * front faces east, x east, y north. Drawn in lidar metres from -80.24157,
 * 36.10266 and shifted to the outline's centroid (-80.2415488, 36.1026559).
 * Elevation 0.
 *
 * Heights and plan (measured): USGS_LPC_NC_Phase4_Forsyth_2017_LAS_2019
 * (2017) at 0.5 m, in metres above 276.81 m; Z() takes off 2.45. The
 * pavement at the front is 3.2, but the map's terrain dips 0.75 m lower inside
 * the outline and stands the model on that dip, so the walls run down to it.
 * Nave eaves 12.3, ridge 18.7, front gable 20.6, belfry 25.2,
 * south tower 17.3, annex eaves 11.0 and ridge 15.1.
 *
 * The front's openings (measured to about 0.4 m): a camera fitted to eight
 * corners of the one open photo that shows this church,
 *  https://commons.wikimedia.org/wiki/File:Groler_Memorial_African_Methodist_Episcopal_Zion_Church.jpg
 *  Susan Sharpless Smith, CC BY-SA 4.0, 2016 (the sign in it names the church)
 * The other sides (published): Langdon E. Oppermann, National Register
 * nomination, 1997, https://files.nc.gov/ncdcr/nr/FY0829.pdf . It gives each
 * wall's windows by number and kind, the belfry's louvres, the hipped annex,
 * its chimney and the ramp, but no dimensions.
 * Roof plan and colours: NC OneMap state orthophoto (terms: free and
 * unrestricted use).
 * Look-only: none.
 *
 * Estimated: the sizes and exact places of the windows on the north, south and
 * west sides, and the belfry's north and west faces, taken as its east face.
 * Left out: the basement door and windows, handrails, lightning rods, the
 * lettering of the sign and the pictures in the stained glass.
 */
import { Part } from './mesh'
import { PALETTE, finish } from './palette'
import { type XY, type Face, flatShape, extrudeShape, arc, capRing } from './sea-tacoma-union-station'
import { box } from './nash-tennessee-state-capitol'
import { prismX } from './ral-holy-name-of-jesus-cathedral'
import { bar, sash, solid, writePair } from './wsnc-home-moravian-church'
import { pointed, lancet, hipRoof } from './wsnc-centenary-church'

const Z = (l: number) => l - 2.45 // the pavement at the front is lidar 3.2
const DX = -1.91, DY = 0.46
const W = -4.1, E = 17.1, S = -9.3, N = 8.1, YR = -0.6 // the nave and its ridge
const T = { x0: 11.8, x1: 17.4, y0: 2.7, y1: 8.4, top: 25.2 } // belfry
const L = { x0: 13.9, x1: 17.4, y0: -9.5, y1: -5.7, top: 17.3 } // south tower

function build(detail: boolean) {
  const brick = new Part(), roof = new Part(), stone = new Part(), trim = new Part(), win = new Part(), louvre = new Part()
  const n = detail ? 8 : 4
  const east = (x: number): Face => ({ o: [x, 0, 0], n: [1, 0] }) // s = y
  const west = (x: number): Face => ({ o: [x, 0, 0], n: [-1, 0] }) // s = -y
  const north = (y: number): Face => ({ o: [0, y, 0], n: [0, 1] }) // s = -x
  const south = (y: number): Face => ({ o: [0, y, 0], n: [0, -1] }) // s = x

  /** A band round a pointed arch, from its springing up. */
  const hood = (p: Part, f: Face, s: number, a: number, zs: number, rise: number, t: number, d: number) =>
    extrudeShape(p, f, [...pointed(s, a + t, zs, rise + t, n), ...pointed(s, a, zs, rise, n).reverse()], 0, d)
  /** A pointed stained-glass sash in a white frame. */
  const gothic = (f: Face, s: number, a: number, z0: number, zs: number, rise: number) => {
    const fr = 0.1
    if (detail) extrudeShape(trim, f, lancet(s, a + fr, z0 - fr, zs, rise + fr, n), 0, 0.035); else flatShape(trim, f, lancet(s, a + fr, z0 - fr, zs, rise + fr, n), 0.035)
    flatShape(win, f, lancet(s, a, z0, zs, rise, n), 0.057)
    if (!detail) return
    flatShape(trim, f, bar(s - a, (z0 + zs) / 2 - 0.04, s + a, (z0 + zs) / 2 + 0.04), 0.075)
    extrudeShape(brick, f, bar(s - a - 0.2, z0 - 0.28, s + a + 0.2, z0 - 0.1), 0, 0.1)
  }
  /** A pilaster buttress in stages, each with a sloped cast-stone cap. */
  const buttress = (f: Face, s: number, w: number, stages: [number, number][]) => {
    let z0 = 0
    for (const [z, d] of stages) {
      extrudeShape(brick, f, bar(s - w / 2, z0, s + w / 2, Z(z)), 0, d)
      const o = f.o, t = f.n
      // the cap: a wedge, back to the wall over 0.55 m
      const P = (u: number, v: number, q: number): [number, number, number] => [o[0] - t[1] * u + t[0] * q, o[1] + t[0] * u + t[1] * q, v]
      const a = s - w / 2 - 0.02, b = s + w / 2 + 0.02, lo = Z(z), hi = lo + 0.6, e = d + 0.03
      stone.quad(P(a, lo, e), P(b, lo, e), P(b, hi, 0), P(a, hi, 0))
      stone.tri(P(b, lo, e), P(b, lo, 0), P(b, hi, 0)); stone.tri(P(a, lo, 0), P(a, lo, e), P(a, hi, 0))
      z0 = lo
    }
  }
  /** Panelled leaves under a pointed fanlight, in a cast-stone surround. */
  const portal = (f: Face, s: number, a: number, z0: number, zs: number, rise: number, leaves: number) => {
    extrudeShape(stone, f, [[s + a + 0.12, zs - 0.35], [s + a + 0.5, zs - 0.35], ...pointed(s, a + 0.5, zs, rise + 0.5, n), [s - a - 0.5, zs - 0.35], [s - a - 0.12, zs - 0.35], ...pointed(s, a + 0.12, zs, rise + 0.12, n).reverse()], 0, 0.12)
    flatShape(trim, f, lancet(s, a + 0.12, z0, zs, rise + 0.12, n), 0.04)
    flatShape(win, f, pointed(s, a - 0.04, zs, rise - 0.06, n), 0.06)
    if (!detail) return
    extrudeShape(trim, f, bar(s - a, zs - 0.07, s + a, zs + 0.04), 0.04, 0.1)
    const w = 2 * a / leaves
    for (let i = 0; i < leaves; i++) for (const k of [-1, 1]) for (const [u, v] of [[0.06, 0.3], [0.36, 0.62], [0.68, 0.94]]) {
      const c = s - a + w * (i + 0.5) + k * w * 0.23, h = zs - z0
      extrudeShape(trim, f, bar(c - w * 0.17, z0 + u * h, c + w * 0.17, z0 + v * h), 0.04, 0.065)
    }
    if (leaves > 1) flatShape(louvre, f, bar(s - 0.015, z0, s + 0.015, zs - 0.07), 0.05)
  }

  // ============================================================ the nave
  const g = 0.79, under = (y: number) => 18.6 - g * Math.abs(y - YR)
  prismX(brick, W, E, [[S, 0], [N, 0], [N, Z(under(N)) - 0.05], [YR, Z(18.55)], [S, Z(under(S)) - 0.05]])
  prismX(roof, W + 0.6, E - 0.6, [[S - 0.15, Z(under(S)) - 0.02], [YR, Z(18.78)], [N + 0.15, Z(under(N)) - 0.02], [N + 0.15, Z(under(N)) - 0.2], [YR, Z(18.5)], [S - 0.15, Z(under(S)) - 0.2]])
  // the parapeted gables, coped in tile
  for (const [x0, x1, top] of [[E - 0.65, E, 20.55], [W, W + 0.65, 19.8]]) {
    const at = (y: number) => top - 0.815 * Math.abs(y - YR)
    prismX(brick, x0, x1, [[S, Z(10)], [N, Z(10)], [N, Z(at(N))], [YR, Z(top)], [S, Z(at(S))]])
    prismX(louvre, x0 - 0.07, x1 + 0.07, [[S - 0.05, Z(at(S))], [YR, Z(top)], [N + 0.05, Z(at(N))], [N + 0.05, Z(at(N)) + 0.1], [YR, Z(top) + 0.12], [S - 0.05, Z(at(S)) + 0.1]])
  }
  if (detail) for (const [f, a, b] of [[north(N), -T.x0, -W], [south(S), W, L.x0]] as [Face, number, number][]) extrudeShape(trim, f, bar(a, Z(11.75), b, Z(11.92)), 0, 0.2) // gutters

  // ============================================================ the great window
  {
    const f = east(E), s = -1.0, a = 2.2, z0 = Z(6.2), zs = Z(9.7), rise = 3.9, m = detail ? 12 : 7
    extrudeShape(brick, f, [[s + a + 0.12, z0], [s + a + 0.42, z0], ...pointed(s, a + 0.42, zs, rise + 0.5, m), [s - a - 0.42, z0], [s - a - 0.12, z0], ...pointed(s, a + 0.12, zs, rise + 0.14, m).reverse()], 0, 0.1)
    flatShape(trim, f, lancet(s, a + 0.13, z0 - 0.12, zs, rise + 0.15, m), 0.04)
    flatShape(win, f, lancet(s, a, z0, zs, rise, m), 0.06)
    const w = 2 * a / 3, t = 0.075, d = 0.085
    // where the arch stands over s + u
    const R = (a * a + rise * rise) / (2 * a), top = (u: number) => zs + Math.sqrt(Math.max(0, R * R - (Math.abs(u) + R - a) ** 2)) - 0.03
    for (const u of [-w / 2, w / 2]) flatShape(trim, f, bar(s + u - t, z0, s + u + t, top(Math.abs(u) + t)), d)
    flatShape(trim, f, bar(s - a, zs - 0.42, s + a, zs - 0.28), d)
    // three lancet heads, and a light rising from the point of each
    for (const u of [-w, 0, w]) {
      const o = pointed(s + u, w / 2, zs, 1.25, n), i = pointed(s + u, w / 2 - 0.12, zs, 1.09, n)
      // the outer heads stop under the great arch
      const cap = ([x, z]: XY): XY => [x, Math.min(z, top(x - s))]
      for (let k = 0; k + 1 < o.length; k++) {
        const q = [i[k], o[k], o[k + 1], i[k + 1]].map(cap)
        const area = Math.abs((q[2][0] - q[0][0]) * (q[3][1] - q[1][1]) - (q[3][0] - q[1][0]) * (q[2][1] - q[0][1]))
        if (area > 0.004) flatShape(trim, f, q, d)
      }
      if (Math.abs(u) < 0.01) flatShape(trim, f, bar(s - 0.05, zs + 1.2, s + 0.05, top(0.05)), d)
      else flatShape(trim, f, bar(s + u - 0.05, zs + 1.2, s + u + 0.05, top(Math.abs(u) + 0.05)), d)
    }
    if (detail) for (const u of [-w, 0, w]) for (const z of [z0 + 0.75, z0 + 1.75, z0 + 2.5]) flatShape(trim, f, bar(s + u - w / 2 + t, z - 0.025, s + u + w / 2 - t, z + 0.025), 0.08)
    extrudeShape(stone, f, bar(s - a - 0.2, z0 - 0.28, s + a + 0.2, z0 - 0.12), 0, 0.12)
    // the lancet ventilator in the gable
    flatShape(trim, f, lancet(-0.75, 0.33, Z(17.4), Z(18.95), 0.62, n), 0.04); flatShape(louvre, f, lancet(-0.75, 0.24, Z(17.5), Z(18.95), 0.5, n), 0.06)
    hood(stone, f, -0.75, 0.33, Z(18.95), 0.62, 0.22, 0.1); extrudeShape(stone, f, bar(-1.2, Z(17.2), -0.3, Z(17.38)), 0, 0.12)
    // the signboard
    solid(trim, f, bar(-2.9, Z(4.95), -0.6, Z(6.0)), 0.15, 0.35)
    if (detail) { solid(louvre, f, bar(-2.98, Z(4.88), -0.52, Z(6.07)), 0.05, 0.2); extrudeShape(louvre, f, bar(-1.85, Z(4.5), -1.65, Z(4.88)), 0, 0.2) }
  }

  // ============================================================ towers
  /** A flat-roofed tower with corbelled bands under a parapet. */
  const tower = (t: typeof T, bands: number[], cope: Part) => {
    const r = 0.35
    box(brick, t.x0, t.y0, t.x1, t.y1, 0, Z(t.top - 0.5), roof)
    for (const [a, b, c, d] of [[t.x0, t.y0, t.x1, t.y0 + r], [t.x0, t.y1 - r, t.x1, t.y1], [t.x0, t.y0 + r, t.x0 + r, t.y1 - r], [t.x1 - r, t.y0 + r, t.x1, t.y1 - r]]) {
      box(brick, a, b, c, d, Z(t.top - 0.55), Z(t.top)); box(cope, a - 0.05, b - 0.05, c + 0.05, d + 0.05, Z(t.top), Z(t.top) + 0.08)
    }
    for (const z of bands) for (let i = 0; i < (detail ? 3 : 1); i++) {
      const e = detail ? 0.05 + 0.05 * i : 0.12, z0 = Z(z) + (detail ? 0.13 * i : 0)
      box(brick, t.x0 - e, t.y0 - e, t.x1 + e, t.y1 + e, z0, z0 + (detail ? 0.13 : 0.35))
    }
  }
  tower(T, [23.75], louvre); tower(L, [13.75, 15.95], brick)
  // belfry louvres, three to a face, on one brick sill
  const bx = (T.x0 + T.x1) / 2, by = (T.y0 + T.y1) / 2
  for (const [f, c] of [[east(T.x1), by], [west(T.x0), -by], [north(T.y1), -bx], [south(T.y0), bx]] as [Face, number][]) {
    for (const o of [-1.35, 0, 1.35]) {
      flatShape(trim, f, lancet(c + o, 0.43, Z(18.15), Z(22.2), 0.92, n), 0.04)
      flatShape(louvre, f, lancet(c + o, 0.33, Z(18.25), Z(22.2), 0.78, n), 0.06)
      if (detail) {
        for (let z = 18.5; z < 22.2; z += 0.36) extrudeShape(trim, f, bar(c + o - 0.33, Z(z), c + o + 0.33, Z(z) + 0.11), 0.06, 0.1)
        hood(brick, f, c + o, 0.43, Z(22.2), 0.92, 0.12, 0.08)
      }
      extrudeShape(stone, f, [[c + o - 0.1, Z(23.1)], [c + o + 0.1, Z(23.1)], [c + o + 0.17, Z(23.5)], [c + o - 0.17, Z(23.5)]], 0, 0.12)
    }
    for (let i = 0; i < (detail ? 2 : 1); i++) extrudeShape(brick, f, bar(c - 2.3, Z(17.75 + 0.18 * i), c + 2.3, Z(17.93 + 0.18 * i)), 0, 0.08 + 0.07 * i)
  }
  // the belfry's front: door, twin lancets, slit
  portal(east(T.x1), 5.3, 0.88, Z(5.2), Z(7.1), 1.5, 2)
  for (const o of [-0.4, 0.4]) gothic(east(T.x1), 5.35 + o, 0.29, Z(10.3), Z(11.6), 0.5)
  if (detail) for (const o of [-0.4, 0.4]) hood(brick, east(T.x1), 5.35 + o, 0.39, Z(11.6), 0.6, 0.1, 0.08)
  extrudeShape(trim, east(T.x1), bar(5.2, Z(14.0), 5.6, Z(15.45)), 0, 0.04); flatShape(win, east(T.x1), bar(5.28, Z(14.1), 5.52, Z(15.35)), 0.06)
  // its north door, bricked up
  hood(brick, north(T.y1), -bx, 1.0, Z(7.1), 1.6, 0.2, 0.1)
  if (detail) for (const k of [-1, 1]) extrudeShape(brick, north(T.y1), bar(-bx + k * 1.1 - 0.1, Z(5.2), -bx + k * 1.1 + 0.1, Z(7.1)), 0, 0.1)
  // buttresses: pilasters at the corners, a diagonal one on the street corner
  const tall: [number, number][] = [[9.7, 0.5], [16.6, 0.28]]
  buttress(east(T.x1), 3.05, 0.7, tall); buttress(north(T.y1), -T.x0 - 0.35, 0.7, tall)
  extrudeShape(brick, east(T.x1), bar(2.7, Z(16.6), 3.4, Z(20.4)), 0, 0.12)
  {
    const f: Face = { o: [T.x1 - 0.25, T.y1 - 0.25, 0], n: [Math.SQRT1_2, Math.SQRT1_2] }
    buttress(f, 0, 0.85, [[9.7, 1.0], [15.9, 0.72]]); extrudeShape(brick, f, bar(-0.42, Z(15.9), 0.42, Z(20.4)), 0, 0.5)
    const q = f.o, r = 0.42 * Math.SQRT1_2, e = 0.5 * Math.SQRT1_2
    capRing(brick, [[q[0] + r, q[1] - r], [q[0] + r + e, q[1] - r + e], [q[0] - r + e, q[1] + r + e], [q[0] - r, q[1] + r]], Z(20.4))
  }
  // the south tower
  portal(east(L.x1), -7.6, 0.55, Z(5.25), Z(7.4), 0.85, 1)
  extrudeShape(trim, east(L.x1), bar(-8.32, Z(10.5), -6.88, Z(11.8)), 0, 0.05)
  for (const k of [-1, 1]) { flatShape(win, east(L.x1), bar(-7.6 + k * 0.34 - 0.27, Z(10.6), -7.6 + k * 0.34 + 0.27, Z(11.7)), 0.07); if (detail) flatShape(trim, east(L.x1), bar(-7.6 + k * 0.34 - 0.27, Z(11.12), -7.6 + k * 0.34 + 0.27, Z(11.18)), 0.09) }
  const round = (f: Face, s: number, r: number, m: number) => arc(s, Z(15.1), r, 0, 360 - 360 / m, m - 1)
  flatShape(trim, east(L.x1), round(east(L.x1), -7.6, 0.46, detail ? 20 : 12), 0.04); flatShape(win, east(L.x1), round(east(L.x1), -7.6, 0.36, detail ? 20 : 12), 0.06)
  const short: [number, number][] = [[9.7, 0.55], [12.4, 0.3]]
  for (const s of [-9.15, -6.05]) buttress(east(L.x1), s, 0.65, short)
  for (const s of [14.25, 17.05]) buttress(south(L.y0), s, 0.65, short)
  if (detail) for (const [f, a, b] of [[east(L.x1), L.y0, L.y1], [south(L.y0), L.x0, L.x1]] as [Face, number, number][]) for (const s of [a, b - 0.55]) {
    extrudeShape(brick, f, bar(s, Z(13), s + 0.55, Z(13.8)), 0, 0.16); extrudeShape(brick, f, bar(s, Z(14.14), s + 0.55, Z(16)), 0, 0.16)
  }

  // ============================================================ water table, steps, ramp
  extrudeShape(stone, east(E), bar(L.y1, Z(4.95), T.y0, Z(5.2)), 0, 0.1)
  extrudeShape(stone, north(N), bar(-T.x0, Z(4.95), -W, Z(5.2)), 0, 0.1)
  extrudeShape(stone, north(T.y1), bar(-T.x1, Z(4.95), -T.x0, Z(5.2)), 0, 0.1)
  for (const [a, b] of [[3.4, 4.15], [6.45, T.y1]]) extrudeShape(stone, east(T.x1), bar(a, Z(4.95), b, Z(5.2)), 0, 0.1)
  const flight = (c: number, w: number, z1: number, z0: number, steps: number, f: Face) => {
    const m = detail ? steps : Math.ceil(steps / 2), run = 0.32 * steps
    for (let i = 0; i < m; i++) solid(stone, f, bar(c - w / 2, 0, c + w / 2, Z(z0 + (z1 - z0) * (i + 1) / m)), 0, 0.55 + run * (m - 1 - i) / m)
  }
  flight(5.3, 2.6, 5.2, 3.2, 6, east(T.x1)); flight(-7.6, 2.4, 5.25, 3.4, 7, east(L.x1)); flight(-bx, 2.4, 5.2, 3.4, 6, north(T.y1))
  // the ramp to the south tower's side door
  prismXZ(stone, -11, L.y0, [[1.5, 0], [16.6, 0], [16.6, Z(5.2)], [14.6, Z(5.2)], [1.5, Z(4.15)]])
  extrudeShape(trim, south(L.y0), bar(15.15, Z(5.2), 16.15, Z(7.3)), 0, 0.05)

  // ============================================================ the nave's sides: three tall lancets in a frame, a smaller one either side
  for (const [f, c, k] of [[north(N), -(W + T.x0) / 2, 1], [south(S), (W + L.x0) / 2, 1]] as [Face, number, number][]) {
    if (detail) extrudeShape(brick, f, frame(c - 2.35, Z(5.75), c + 2.35, Z(11.45), 0.22), 0, 0.1)
    for (const o of [-1.4, 0, 1.4]) gothic(f, c + o * k, 0.55, Z(6.2), Z(9.9), 1.0)
    for (const o of [-4.8, 4.8]) gothic(f, c + o * k, 0.45, Z(7.3), Z(9.4), 0.75)
  }
  buttress(north(N), -W - 0.35, 0.7, [[9.4, 0.4]]); buttress(south(S), W + 0.35, 0.7, [[9.4, 0.4]])

  // ============================================================ the annex of 1946
  {
    const x0 = -14.5, y0 = -7.5, y1 = 7
    box(brick, x0, y0, W, y1, 0, Z(10.9), null)
    hipRoof(roof, [x0 - 0.25, y0 - 0.25, W + 0.02, y1 + 0.25], Z(10.9), [-8, YR + 0.35, W + 0.02, YR + 0.35], Z(15.15))
    for (const [f, a, b] of [[north(y1), -W, -x0], [south(y0), x0, W], [west(x0), -y1, -y0]] as [Face, number, number][]) if (detail) extrudeShape(trim, f, bar(a, Z(10.72), b, Z(10.9)), 0, 0.2)
    const w = (f: Face, s: number, z0: number, h = 1.65, u = 0.85) => sash(trim, win, f, s, u, Z(z0), Z(z0 + h), detail)
    const pair = (f: Face, s: number, z0: number) => { w(f, s - 0.5, z0, 1.65, 0.78); w(f, s + 0.5, z0, 1.65, 0.78) }
    // north: six above, pairs below; south: three and a small one
    for (let i = 0; i < 6; i++) w(north(y1), 5.1 + i * 1.68, 8.75)
    for (const s of [5.9, 9.3, 12.7]) pair(north(y1), s, 5.7)
    for (const s of [-13, -10.1, -7.2]) { w(south(y0), s, 8.75); pair(south(y0), s, 5.7) }
    for (const z of [6.2, 9.25]) w(south(y0), -5.2, z, 1.1, 0.6)
    // west: six bays, the chimney between the second and third from the north
    const ys = [5.75, 3.55, 0.6, -1.7, -4.0, -6.2]
    ys.forEach((y, i) => { w(west(x0), -y, i === 5 ? 6.2 : 5.7, i === 5 ? 1.1 : 1.65, i === 5 ? 0.6 : 0.85); w(west(x0), -y, i ? 8.75 : 9.25, i ? 1.65 : 1.1, i ? 0.85 : 0.6) })
    box(brick, x0 - 0.02, 1.45, x0 + 0.75, 2.6, Z(10.5), Z(15.2)); box(stone, x0 - 0.08, 1.38, x0 + 0.82, 2.67, Z(15.2), Z(15.35))
  }

  const parts = [
    { part: brick, material: finish('goler-brick', 0xac6f59) },
    { part: roof, material: finish('weathered-shingle', 0x9a9186) },
    { part: stone, material: finish('cast-stone', 0xc9bca5) },
    { part: trim, material: PALETTE.trim },
    { part: win, material: { ...PALETTE.window, color: 0x8795a2 } }, // leaded glass behind clear storm panes reads pale,
    { part: louvre, material: finish('louvre-shade', 0x6d5f5a) },
  ]
  for (const { part } of parts) for (let i = 0; i < part.pos.length; i += 3) { part.pos[i] += DX; part.pos[i + 2] -= DY }
  return parts
}

/** A rectangular picture frame's outline, `t` wide, as one cut polygon. */
function frame(a: number, z0: number, b: number, z1: number, t: number): XY[] {
  // open at the sill, so it stays a simple polygon
  return [[a - t, z0], [a, z0], [a, z1], [b, z1], [b, z0], [b + t, z0], [b + t, z1 + t], [a - t, z1 + t]]
}
/** A solid with an (x, z) section between two values of y. */
function prismXZ(p: Part, y0: number, y1: number, sec: XY[]) { solid(p, { o: [0, y1, 0], n: [0, -1] }, sec, 0, y1 - y0) }

if (import.meta.main) await writePair('wsnc-goler-memorial-church', 'Goler Memorial A.M.E. Zion Church', build, { bearing: 0, height: Z(25.3), replaces: ['way/489450080'] })
