/**
 * Wake Forest Biotech Place, Innovation Quarter, Winston-Salem, NC:
 * the former Factory 91 of the R. J. Reynolds Tobacco Company, converted to
 * laboratories in 2012. Two joined halves: the five-storey block of 1937 on
 * Fifth Street (91-1, designed by the Libby-Owens Glass Company), walled in
 * glass brick between white concrete bands, and the lower brick addition of
 * 1961-62 (91-2) that runs north to Sixth Street, now round a glass atrium.
 *
 * WHICH PARTS: OSM way/489450074 is the whole building: 91-2 joins the whole
 * north side of 91-1 (National Register text, lidar). The two-storey concrete
 * bridge over Vine Street (way/1110660181) was built with it in 1937 and is
 * drawn to the wall of Factory 90, a separate building. The cream block with
 * the "Wake Forest" sign in photos of Bailey Park is 455 Vine Street, not this.
 *
 * SOURCES
 * - OSM: the outline, for the position. Its bearing is 359.5; the lidar walls
 *   lie at 358.75 (line fits to all eaves), which is used.
 * - USGS lidar, USGS_LPC_NC_Phase4_Forsyth_2017_LAS_2019 (flown 2017), 0.5 m
 *   grid: blocks, bridge, canopies, atrium roof, roof plant, the ground.
 * - NC OneMap latest orthophoto, 28 February 2026
 *   (https://services.nconemap.gov/secure/rest/services/Imagery/Orthoimagery_Latest/ImageServer;
 *   "NC OneMap terms: free and unrestricted use"): roof plant, skylight, canopies.
 * - National Register nomination, Winston-Salem Tobacco Historic District,
 *   2009 (https://files.nc.gov/ncdcr/nr/FY3151.pdf): 26 bays by ten, vertical
 *   metal bands between bays, concrete bands at the floors, a concrete stair
 *   tower at the north end of the east and west sides with one glass-brick
 *   window a floor, the brick addition's canopy and projecting entry on Vine
 *   Street.
 * - Photos, Wikimedia Commons (https://commons.wikimedia.org/wiki/File:...):
 *   "Biotech Place Night Image.jpg", Lesgura (Wake Forest Baptist Health
 *     Photography), CC BY-SA 3.0, 2012: south and east sides, the bridge, the
 *     stair tower, the brick addition, and the glass brick lit from behind.
 *   "Bailey Park, Winston-Salem, NC (49036482557).jpg", Warren LeMay, CC0,
 *     2019: at its left edge the east end of the south side by day.
 * - Look-only: the building's history brochure
 *   (https://prod.wp.cdn.aws.wfu.edu/sites/266/2016/06/WFBP_History_Brochure.pdf).
 *
 * FRAME: heights are lidar metres over 264.93 m, lowered by BASE, the lowest
 * ground, at the south-west corner. The site climbs 7 m to the north, so the
 * lowest storey shows only on the south and west sides.
 *
 * MEASURED: blocks, eaves, bridge, canopies, skylight, roof plant. PUBLISHED:
 * bay counts. FROM THE PHOTOS, scaled to the lidar height: floor bands, the
 * small four-light windows (every second bay by day on the south side, bays
 * two, five and eight on the east), stair-tower windows, the brick addition's
 * first nine windows and garage door, colours.
 * ESTIMATED: the west side of the 1937 block (mirrors the east), the small
 * windows west of the photo's edge, the addition's windows on the west, the
 * north and the north end of the east side (same rhythm), glazing under the
 * canopies, the entrance under the south canopy.
 * DOUBTS: no open photo shows the west and north sides.
 */
import { Part, writeGlb, type V3 } from './mesh'
import { PALETTE, finish, windowVariant } from './palette'
import { strokes, type Pt } from './lettering'

type Mat = 'white' | 'brick' | 'glassBrick' | 'window' | 'roof' | 'glass'

const BASE = 7
/** The 1937 block in plan, its floor bands (undersides) and its eave. */
const A = { w: -31.9, e: 31.4, s: -57.7, n: -28.1, soffit: 31, top: 31.6 }
const BANDS = [26.75, 22.15, 17.55, 12.95], BAND = 0.55, PLINTH = 9.2
const BAYS = 26, BAY = (A.e - A.w) / BAYS, TOWER = 6, SIDE = 9
/** The 1962 addition. */
const N = { w: -31.5, e: 30.5, s: -28.1, n: 56.6, wall: 21, top: 21.9, roof: 20.9 }
const BRIDGE = { s: -47.4, n: -42.9, h0: 21.9, h1: 30.6, e: 48 }

function build(detail: boolean) {
  const P: Record<Mat, Part> = { white: new Part(), brick: new Part(), glassBrick: new Part(), window: new Part(), roof: new Part(), glass: new Part() }
  const Z = (h: number) => Math.max(0, h - BASE)
  const rect = (x0: number, x1: number, y0: number, y1: number, h: number): V3[] => [[x0, y0, Z(h)], [x1, y0, Z(h)], [x1, y1, Z(h)], [x0, y1, Z(h)]]
  const box = (m: Mat, x0: number, x1: number, y0: number, y1: number, h0: number, h1: number, o: { top?: Mat | null; foot?: boolean } = {}) => {
    P[m].loft([rect(x0, x1, y0, y1, h0), rect(x0, x1, y0, y1, h1)])
    if (o.top !== null) P[o.top ?? m].cap(rect(x0, x1, y0, y1, h1), true)
    if (o.foot) P[m].cap(rect(x0, x1, y0, y1, h0), false)
  }
  const drum = (m: Mat, x: number, y: number, r: number, h0: number, h1: number, k = detail ? 12 : 8) => {
    const ring = (h: number) => Array.from({ length: k }, (_, i): V3 => [x + r * Math.cos(2 * Math.PI * i / k), y + r * Math.sin(2 * Math.PI * i / k), Z(h)])
    P[m].loft([ring(h0), ring(h1)]); P[m].cap(ring(h1), true)
  }

  /** Walls seen from outside: u runs to the reader's right, `out` off the wall. */
  type Face = { len: number; p: (u: number, h: number, out?: number) => V3 }
  const south = (b: typeof A | typeof N): Face => ({ len: b.e - b.w, p: (u, h, o = 0) => [b.w + u, b.s - o, Z(h)] })
  const east = (b: typeof A | typeof N): Face => ({ len: b.n - b.s, p: (u, h, o = 0) => [b.e + o, b.s + u, Z(h)] })
  const north = (b: typeof A | typeof N): Face => ({ len: b.e - b.w, p: (u, h, o = 0) => [b.e - u, b.n + o, Z(h)] })
  const west = (b: typeof A | typeof N): Face => ({ len: b.n - b.s, p: (u, h, o = 0) => [b.w - o, b.n - u, Z(h)] })
  const panel = (m: Mat, f: Face, u0: number, u1: number, h0: number, h1: number, out: number) => P[m].quad(f.p(u0, h0, out), f.p(u1, h0, out), f.p(u1, h1, out), f.p(u0, h1, out))
  const bar = (m: Mat, f: Face, u0: number, u1: number, h0: number, h1: number, out: number) => {
    panel(m, f, u0, u1, h0, h1, out)
    P[m].quad(f.p(u0, h0), f.p(u0, h0, out), f.p(u0, h1, out), f.p(u0, h1)); P[m].quad(f.p(u1, h0, out), f.p(u1, h0), f.p(u1, h1), f.p(u1, h1, out))
    P[m].quad(f.p(u0, h1, out), f.p(u1, h1, out), f.p(u1, h1), f.p(u0, h1)); P[m].quad(f.p(u0, h0), f.p(u1, h0), f.p(u1, h0, out), f.p(u0, h0, out))
  }

  // ---- The 1937 block: a skin of glass brick, with bands, bay dividers and small windows on it.
  P.glassBrick.loft([rect(A.w, A.e, A.s, A.n, BASE), rect(A.w, A.e, A.s, A.n, A.soffit)])
  box('white', A.w - 0.9, A.e + 0.9, A.s - 0.9, A.n + 0.5, A.soffit, A.top, { top: 'roof', foot: true })
  /** The storeys' glass, from its foot to its head. */
  const storeys: [number, number][] = [A.soffit, ...BANDS].map((h, i) => [i < BANDS.length ? BANDS[i] + BAND : PLINTH, h])
  const light = (f: Face, u: number, [h0, h1]: [number, number]) => {
    const h = h0 + (h1 - h0) * 0.38, w = detail ? 0.5 : 0.6, t = detail ? 0.62 : 0.72
    if (detail) bar('white', f, u - w - 0.12, u + w + 0.12, h - t - 0.12, h + t + 0.12, 0.09)
    panel('window', f, u - w, u + w, h - t, h + t, 0.13 - (detail ? 0 : 0.05))
    if (detail) { panel('white', f, u - 0.04, u + 0.04, h - t, h + t, 0.16); panel('white', f, u - w, u + w, h - 0.04, h + 0.04, 0.16) }
  }
  for (const side of ['south', 'east', 'north', 'west'] as const) {
    const f = { south, east, north, west }[side](A), across = side === 'south' || side === 'north'
    // u where the glass starts and ends: the stair towers take the north ends of the flanks.
    const g0 = side === 'west' ? TOWER : 0, g1 = side === 'east' ? f.len - TOWER : f.len
    const bays = across ? BAYS : SIDE, bay = (g1 - g0) / bays
    const foot = side === 'north' ? N.top : side === 'east' ? BANDS[3] : PLINTH
    if (side !== 'north') bar('white', f, 0, f.len, BASE, side === 'east' ? BANDS[3] + BAND : PLINTH, 0.12)
    for (const h of BANDS) if (h > foot + 0.1) bar('white', f, 0, f.len, h, h + BAND, 0.14)
    for (let i = 1; i < bays; i++) if (detail || i % 2 === 0) bar('white', f, g0 + i * bay - (detail ? 0.08 : 0.12), g0 + i * bay + (detail ? 0.08 : 0.12), foot, A.soffit, 0.1)
    storeys.forEach(([h0, h1], k) => {
      if (h0 < foot - 0.1) return
      for (let i = 0; i < bays; i++) {
        // Counted from the east corner on the south side, and from the south corner on the flanks.
        const n = side === 'east' ? i : bays - 1 - i, u = g0 + (i + 0.5) * bay
        if (across ? n % 2 !== 1 : n % 3 !== 1) continue
        if (side === 'north' && i > 14) continue
        if (side === 'east' && k < 2 && A.s + u > BRIDGE.s - 0.8 && A.s + u < BRIDGE.n + 0.8) continue
        if (side === 'south' && k === 4 && u > A.w * -1 - 13 && u < A.w * -1 - 1) continue
        light(f, u, [h0, h1])
      }
    })
    if (across) continue
    // The concrete stair tower, with one glass-brick window a floor and a door at the street.
    const t0 = side === 'east' ? f.len - TOWER : 0, c = t0 + TOWER / 2, street = side === 'east' ? 11 : 9.2
    bar('white', f, t0, t0 + TOWER, BASE, A.soffit, 0.2)
    for (const [h0, h1] of storeys) if (h0 > street + 1.5) panel('glassBrick', f, c - 0.6, c + 0.6, (h0 + h1) / 2 - 1, (h0 + h1) / 2 + 1, 0.25)
    panel('window', f, c - 0.7, c + 0.7, street, street + 2.4, 0.25)
  }

  // ---- The bridge over Vine Street, floors four and five, with its turn into Factory 90.
  box('roof', A.e, BRIDGE.e, BRIDGE.s, BRIDGE.n, BRIDGE.h0, BRIDGE.h1, { foot: true })
  box('roof', 44, BRIDGE.e, BRIDGE.n - 0.1, -41.7, BRIDGE.h0, BRIDGE.h1 - 0.1, { foot: true })
  if (detail) {
    for (let i = 0; i < 7; i++) box('white', 33 + i * 2.3, 33.35 + i * 2.3, BRIDGE.s + 0.1, BRIDGE.n - 0.1, BRIDGE.h0 - 0.45, BRIDGE.h0 + 0.05, { foot: true })
    box('white', A.e, BRIDGE.e + 0.12, BRIDGE.s - 0.12, BRIDGE.n + 0.12, BRIDGE.h1, BRIDGE.h1 + 0.25, { foot: true })
  }

  // ---- The south entrance: a glass canopy on tall masts over glazed doors.
  {
    const f = south(A), u = (x: number) => x - A.w
    bar('white', f, u(-12.2), u(-1.8), BASE, 11.9, 0.2); panel('window', f, u(-11.8), u(-2.2), 7.5, 11.5, 0.25)
    box('glass', -12.4, -1.6, -62.1, A.s, 11.9, 12.15, { foot: true })
    for (const x of [-12.1, -7, -1.9]) box('white', x - 0.18, x + 0.18, -61.6, -61.2, BASE, 14.6)
    if (detail) for (const x of [-10.4, -8.7, -5.3, -3.6]) panel('white', f, u(x) - 0.08, u(x) + 0.08, 7.5, 11.5, 0.3)
  }

  // ---- The 1962 addition: brick, a pale cornice, a sunk roof behind a screen.
  P.brick.loft([rect(N.w, N.e, N.s, N.n, BASE), rect(N.w, N.e, N.s, N.n, N.wall)])
  {
    const r = (d: number, h: number) => rect(N.w - d, N.e + d, N.s, N.n + d, h), i = (h: number): V3[] => rect(N.w + 1.2, N.e - 1.2, N.s, N.n - 1.2, h)
    P.white.loft([r(0, N.wall), r(0.45, N.wall), r(0.45, N.top - 0.15), r(0.3, N.top), i(N.top), i(N.roof)])
    P.roof.cap(i(N.roof), true)
  }
  /** Two rows of windows in white frames, a front's width of them from u0 to u1. */
  const pair = (f: Face, u: number, upper: boolean, lower: boolean) => {
    for (const [on, h0, h1] of [[upper, 16.6, 19.3], [lower, 12.9, 15.4]] as [boolean, number, number][]) {
      if (!on) continue
      bar('white', f, u - 1.15, u + 1.15, h0 - 0.15, h1 + 0.15, 0.08); panel('window', f, u - 0.95, u + 0.95, h0, h1, 0.12)
      if (detail) panel('white', f, u - 0.95, u + 0.95, h1 - 0.8, h1 - 0.7, 0.15)
    }
  }
  {
    const f = east(N), PITCH = 3.9
    for (let i = 0; i < 21; i++) {
      const u = 2.9 + i * PITCH, y = N.s + u
      if (y > 7.6 && y < 18.6) continue
      pair(f, u, true, i > 1 && !(y > -0.8 && y < 18))
    }
    // The garage door beside the stair tower.
    bar('white', f, 1, 8.2, BASE, 16, 0.1); panel('roof', f, 1.5, 7.7, 11.3, 15.6, 0.15)
    // The entry bay, glazed from its canopy up, and the shopfront beside it.
    box('white', N.e - 0.5, 31.8, 9, 17.2, BASE, 24.1, { top: 'roof' })
    const e: Face = { len: 8.2, p: (u, h, o = 0) => [31.8 + o, 9 + u, Z(h)] }
    panel('window', e, 0.7, 7.5, 16, 23.2, 0.06); panel('window', e, 0.7, 7.5, 12, 14.7, 0.06)
    if (detail) { for (const u of [2.4, 4.1, 5.8]) { panel('white', e, u - 0.08, u + 0.08, 16, 23.2, 0.1); panel('white', e, u - 0.08, u + 0.08, 12, 14.7, 0.1) } panel('white', e, 0.7, 7.5, 19.5, 19.8, 0.1) }
    panel('window', f, 28.6, 36.4, 12.3, 14.6, 0.08)
    if (detail) for (let i = 1; i < 4; i++) panel('white', f, 28.6 + i * 1.95 - 0.08, 28.6 + i * 1.95 + 0.08, 12.3, 14.6, 0.12)
    box('white', N.e, 33.2, -0.5, 17.8, 14.9, 15.4, { foot: true })
  }
  {
    const f = west(N), PITCH = 3.9
    for (let i = 0; i < 21; i++) { const u = 3.2 + i * PITCH, y = N.n - u; pair(f, u, true, !(y > 15.5 && y < 39)) }
    const u0 = N.n - 38, u1 = N.n - 17
    panel('window', f, u0, u1, 11.9, 15.2, 0.08)
    if (detail) for (let i = 1; i < 9; i++) panel('white', f, u0 + (u1 - u0) * i / 9 - 0.08, u0 + (u1 - u0) * i / 9 + 0.08, 11.9, 15.2, 0.12)
    box('glass', -34.7, N.w, 16.4, 38.6, 15.65, 15.9, { foot: true })
    if (detail) for (let i = 0; i <= 6; i++) box('white', -34.8, N.w, 16.4 + i * 3.64, 16.6 + i * 3.64, 15.5, 16, { foot: true })
  }
  { const f = north(N); for (let i = 0; i < 15; i++) { const u = 3.7 + i * 3.9, x = N.e - u; if (x < -2.8 || x > 4.2) pair(f, u, true, false) } }
  box('white', -1.8, 3.2, 47.5, 57.2, BASE, 24.1, { top: 'roof' })

  // ---- On the addition's roof: the plant screen, the atrium's skylight, ducts and units.
  const screen = (x0: number, x1: number, y0: number, y1: number) => box('roof', x0, x1, y0, y1, N.roof, 25)
  screen(-29, -28.7, -4.8, 53.6); screen(26.2, 26.5, -20, 53.6); screen(-28.7, 26.2, 53.3, 53.6)
  if (detail) {
    // The railing along the cornice, a rail on posts.
    const rail = (x0: number, x1: number, y0: number, y1: number) => box('white', x0, x1, y0, y1, 22.85, 22.97, { foot: true })
    rail(30.2, 30.32, N.s, N.n - 0.2); rail(N.w + 0.2, N.w + 0.32, N.s, N.n - 0.2); rail(N.w + 0.2, 30.32, N.n - 0.32, N.n - 0.2)
    for (let i = 1; i < 22; i++) for (const x of [30.2, N.w + 0.2]) box('white', x, x + 0.12, N.s + i * 3.85, N.s + i * 3.85 + 0.12, N.top, 22.85, { top: null })
    for (let i = 1; i < 16; i++) box('white', N.w + i * 3.87, N.w + i * 3.87 + 0.12, N.n - 0.32, N.n - 0.2, N.top, 22.85, { top: null })
  }
  {
    // A lopsided glass ridge: a long west slope, a short east one.
    const line: Pt[] = [[-14.8, 24.3], [-4.2, 27.1], [-1.8, 26.5], [0.4, 23.6]], y0 = -13.9, y1 = 32.2, p = ([x, h]: Pt, y: number, up = 0): V3 => [x, y, Z(h + up)]
    box('white', -15.4, 1, y0 - 0.6, y1 + 0.6, N.roof, 22.4)
    for (let i = 1; i < line.length; i++) P.glass.quad(p(line[i - 1], y0), p(line[i], y0), p(line[i], y1), p(line[i - 1], y1))
    const w: Pt = [-14.8, 22.4], e: Pt = [0.4, 22.4]
    P.white.quad(p(w, y1), p(w, y0), p(line[0], y0), p(line[0], y1)); P.white.quad(p(e, y0), p(e, y1), p(line[3], y1), p(line[3], y0))
    const end = [w, e, ...[...line].reverse()]
    P.glass.cap(end.map((q) => p(q, y0)), true); P.glass.cap(end.map((q) => p(q, y1)), false)
    const ribs = detail ? 20 : 5
    for (let k = 0; k <= ribs; k++) {
      const y = y0 + 0.1 + (y1 - y0 - 0.2) * k / ribs, d = detail ? 0.09 : 0.2
      for (let i = 1; i < line.length; i++) P.white.quad(p(line[i - 1], y - d, 0.08), p(line[i], y - d, 0.08), p(line[i], y + d, 0.08), p(line[i - 1], y + d, 0.08))
    }
  }
  /** Ducts lie flat along a path, drawn like a broad stroke. */
  const duct = (path: Pt[], w: number, h: number, from = N.roof) => strokes(P.roof, [path], { width: w, depth: h - from, place: (u, v, d) => [u, v, Z(from + d)] })
  duct([[-25, 3], [-25, 32.6], [-21.6, 36.4], [5.4, 36.4], [9.1, 32.6], [9.1, 10]], 3.7, 26.9)
  duct([[9.1, 10], [9.1, -20.6]], 3.9, 25.4)
  for (const [y, h, d] of [[42, 24.2, 4.4], [35, 24.2, 4.2], [26.3, 25.9, 3.4], [18, 25.9, 3.4], [12.8, 25.9, 3.2], [6.3, 25.9, 3.4], [0.9, 25.9, 3.2], [-7, 25.9, 3.4], [-12.2, 25.9, 3.2]]) {
    if (detail) { box('roof', 12.6, 17.2, y - d / 2, y + d / 2, N.roof, h - 0.9); box('roof', 17.2, 24.4, y - d / 2, y + d / 2, N.roof, h) }
    else box('roof', 12.6, 24.4, y - d / 2, y + d / 2, N.roof, h)
  }
  box('roof', -28.6, -14.8, -27.6, -5, N.roof, 30.8)
  for (const y of [-8.2, -12.6, -17]) drum('roof', -20.2, y, 1.9, 30.8, 32.8)
  if (detail) {
    for (const [x, y] of [[-10, 51], [-14, 47.5], [-11.8, 47.5], [-22.5, 47.5], [6.5, 47.5], [10, 47.5], [15.5, 49.5], [19, 49.5]]) drum('roof', x, y, 0.65, N.roof, 24.9)
    box('roof', -15.6, -9.6, 45.4, 49.6, N.roof, 23.4)
  }

  // ---- On the 1937 roof: air handlers in a row, the duct behind them, the lift tower, exhaust stacks.
  box('roof', -14.6, 14.2, -54.2, -40.6, A.top, 35.4)
  for (const x of [-14.2, -7.8, -3.2, 3.8, 9.2]) box('roof', x, x + 3.6, -53.4, -43.8, 35.4, 36.9)
  box('roof', -16.4, 17, -39.8, -35.2, A.top, 37.3)
  box('roof', -20.8, -17.2, -39.4, -31.4, A.top, 37.8); box('roof', 17.4, 20.6, -38.8, -31.4, A.top, 35.8)
  box('white', -3, 3.2, -35.1, -22.3, N.roof, 35.9)
  box('white', 25.4, A.e, -37, A.n, A.top, 33.9, { top: 'roof' })
  for (const [x, y] of [[-25.6, -46.5], [24.6, -48]]) {
    for (const d of [-2.4, 0, 2.4]) drum('white', x, y + d, 0.75, A.top, 37.5)
    box('roof', x < 0 ? -25 : 21.6, x < 0 ? -22.6 : 25, y + 4, -34, A.top, 34)
  }

  const M: Record<Mat, ReturnType<typeof finish>> = {
    white: finish('white-paint', 0xf1eee6), brick: finish('biotech-brick', 0xa56f5e), glassBrick: windowVariant(2, 0xa7aca4),
    window: PALETTE.window, roof: finish('white-roof', 0xd3d7d7), glass: PALETTE.glass,
  }
  return writeGlb('wsnc-biotech-place', (Object.keys(P) as Mat[]).map((k) => ({ part: P[k], material: M[k] })))
}

await Bun.write(new URL('../models/wsnc-biotech-place.glb', import.meta.url), build(false))
await Bun.write(new URL('../models/wsnc-biotech-place.detail.glb', import.meta.url), build(true))
