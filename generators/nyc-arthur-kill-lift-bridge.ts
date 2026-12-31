/**
 * Arthur Kill Vertical Lift Bridge (Baltimore and Ohio Railroad, 1959), the
 * single-track railway bridge between Elizabeth, New Jersey, and Staten Island
 * beside the Goethals Bridge - procedural, CC0-1.0, no textures. Low and detail.
 * bun generators/nyc-arthur-kill-lift-bridge.ts
 *
 * The whole OSM outline: the lift span and its towers, the girder span to the
 * New Jersey shore and the viaduct behind it as far as its abutment, and the
 * short span to the Staten Island bank. It is a railway, so the track is drawn.
 *
 * What makes it itself: a very long, light blue truss with a curved top hung high
 * up between two slim towers of inverted Vs and plated bands, each with a plated
 * machinery house and a round hood over the sheaves; the glazed control house
 * wrapped round the Staten Island tower; rusty concrete piers on oval fenders.
 *
 * The span is drawn UP, where it stands all day:
 * - 33 CFR 117.702(a): the draw is maintained in the full open position for
 *   navigation at all times, except for the passage of trains
 *   (https://www.law.cornell.edu/cfr/text/33/117.702);
 * - Wikipedia says the same, citing Hudson Meridian (2008)
 *   (https://en.wikipedia.org/wiki/Arthur_Kill_Vertical_Lift_Bridge);
 * - it was up when the lidar was flown (24 March 2025) and in every photo below.
 *
 * Map frame: x across, y along it towards Staten Island, z up, metres; origin on
 * the trusses' centre line midway between the towers. Bearing 112.873, the line
 * of the trusses in the lidar, measured in the map's mercator frame. y = 0 is
 * -1.55 m NAVD88: the map has the Kill at -1.25 and sets a flat-based model 0.3 m into it.
 * The anchor is 0.95 m north of the lidar's: its NAD83 lies that far south of the WGS84
 * maps use, and the track then falls on OSM's.
 *
 * Sources:
 * - Lidar (USGS 3DEP NJ_NE6County_B23, tile J7D6, flown 24 March 2025), heights in
 *   m NAVD88. Measured: the truss's 14 panels, its top chord at every joint, both
 *   chords' depth, planes 8.4 m apart, the track on the raised span (43.1) and
 *   on the approaches (11.0 to 11.4); the towers' columns, bands and storeys; the
 *   machinery houses (roof 64.9), platforms and hoods; the counterweights' tops;
 *   the control house's plan and roof; piers, fenders; the approach girders; the
 *   viaduct's edges every 10 m, its girders' underside and its piers from the
 *   shore to y -301.
 * - OSM: outline way/393402696, piers way/1016689049 and way/1016689050, the fender
 *   way/1000843290, tracks, South Front Street and the Bayway track under the viaduct.
 * - Terrain: Mapterhorn, sampled at every foot on land.
 * - Published (Wikipedia, citing Railway Age, 4 March 1957, and NOAA chart 12333):
 *   towers 215 ft, span 558 ft (170.1 m; the lidar gives 170), clearance 31 ft down
 *   and 135 ft up, one track.
 * - Photos (Wikimedia Commons, https://commons.wikimedia.org/wiki/File:<title>), all
 *   evidence, by Jim.henderson, CC BY-SA 4.0, unless named:
 *   - "Arthur Kill Lift Bridge jeh.jpg" (2020): the whole bridge, colours, piers;
 *   - "Arthur Kill VLB from Goethals jeh.jpg" (2020): control house, stairs, girders;
 *   - "Arthur Kill Vertical Lift Bridge Elizabeth jeh.jpg" (2018): from the shore,
 *     the towers' end faces and the bracing under the span;
 *   - "New Goethals Bridge from airplane.jpg", Siddharth Patil, CC0 (2018): from the
 *     air, the viaduct;
 *   - "Arthur Kill Lift Bridge view of tracks.jpg", Dave Frieder, CC BY 3.0: the track
 *     between the trusses, sway frames.
 * - USGS NAIP (public domain): the viaduct's second track.
 *
 * Estimated: the counterweights' undersides, members' widths. The piers past y -301 (-327.5, -341, -366), where trees hide them from the
 * lidar, stand clear of South Front Street and the Bayway track.
 * Left out: the power cables slung between the towers, the signal cabin on the shore.
 * No photo shows the bridge at night: only the control house's windows light up.
 */
import { Part, writeGlb, type V3 } from './mesh'
import { finish, PALETTE, type Swatch } from './palette'
import { piecewise, rod, stations, strip } from './bridge-kit'
import { beam, countParts } from './nyc-manhattan-bridge'
import { poly, solid } from './nyc-triborough-bridge'

const ID = 'nyc-arthur-kill-lift-bridge'
const D0 = -1.55
const H = (navd: number) => navd - D0

const PANEL = 12.15, TX = 4.2, SPAN = 7 * PANEL
const topAt = (y: number) => H(piecewise([[-SPAN, 55.75], [-5 * PANEL, 59.75], [-3 * PANEL, 62.5], [-PANEL, 63.9], [PANEL, 63.9], [3 * PANEL, 62.5], [5 * PANEL, 59.75], [SPAN, 55.75]])(y))
const BOT = H(41.65), CHORD = H(42.5), TRACK = H(43.1), SWAY = H(50.7)

const X1: V3 = [1, 0, 0], Y1: V3 = [0, 1, 0], Z1: V3 = [0, 0, 1]
type Name = 'steel' | 'shade' | 'stone' | 'timber' | 'trim' | 'window'
type Kit = Record<Name, Part> & { detail: boolean }

/** A member: a strip facing `n` in the low model, a bar in the detail one. */
function bar(k: Kit, a: V3, b: V3, w: number, n: V3, d = w, p = k.steel) {
  if (k.detail) beam(p, a, b, w, d, n)
  else strip(p, a, b, w * 1.25, n)
}
const rect = (x0: number, x1: number, y0: number, y1: number, z: number): V3[] => [[x0, y0, z], [x1, y0, z], [x1, y1, z], [x0, y1, z]]

/** Two rails on dark ties, `c` giving the middle of the track at each station. */
function track(k: Kit, line: V3[], half = 1.4) {
  for (let i = 0; i + 1 < line.length; i++) {
    const [a, b] = [line[i], line[i + 1]], q = (p: V3, x: number, z: number): V3 => [p[0] + x, p[1], p[2] + z]
    poly(k.timber, [q(a, -half, 0.05), q(a, half, 0.05), q(b, half, 0.05), q(b, -half, 0.05)], Z1)
    if (k.detail) for (const x of [-0.76, 0.76]) {
      poly(k.shade, [q(a, x - 0.09, 0.24), q(a, x + 0.09, 0.24), q(b, x + 0.09, 0.24), q(b, x - 0.09, 0.24)], Z1)
      for (const s of [-1, 1]) poly(k.shade, [q(a, x + s * 0.09, 0.05), q(b, x + s * 0.09, 0.05), q(b, x + s * 0.09, 0.24), q(a, x + s * 0.09, 0.24)], [s, 0, 0])
    }
  }
}

function liftSpan(k: Kit) {
  const J = Array.from({ length: 15 }, (_, i) => i - 7), det = k.detail
  for (const s of [-1, 1]) {
    const x = s * TX, w = det ? 0.4 : 0.45
    for (let i = 0; i < 14; i++) {
      const [a, b] = [J[i] * PANEL, J[i + 1] * PANEL], c = (y: number, z0: number, z1: number): V3[] => [[x - w, y, z0], [x + w, y, z0], [x + w, y, z1], [x - w, y, z1]]
      const ends: [boolean, boolean] = [i === 0, i === 13]
      solid(k.steel, c(a, topAt(a) - 0.85, topAt(a)), c(b, topAt(b) - 0.85, topAt(b)), ends)
      solid(k.steel, c(a, BOT, CHORD), c(b, BOT, CHORD), ends)
      // Diagonals fall from the top chord towards mid-span.
      const [t, f] = J[i] < 0 ? [a, b] : [b, a]
      bar(k, [x, t, topAt(t) - 0.5], [x, f, CHORD - 0.4], 0.8, X1, 0.6)
    }
    for (const i of J) bar(k, [x, i * PANEL, CHORD - 0.2], [x, i * PANEL, topAt(i * PANEL) - 0.4], Math.abs(i) === 7 ? 0.85 : 0.62, X1, 0.6)
    if (det) for (const i of J) for (const z of [topAt(i * PANEL) - 0.75, CHORD - 0.15]) // gussets
      poly(k.steel, [[-1.1, -0.8], [1.1, -0.8], [1.1, 0.5], [-1.1, 0.5]].map(([y, h]) => [x + s * 0.42, Math.min(SPAN, Math.max(-SPAN, i * PANEL + y)), z + h] as V3), [s, 0, 0])
  }
  // Struts and sway frames at the joints, crosses between the top chords.
  for (const i of J) {
    const y = i * PANEL, zt = topAt(y) - 0.45
    bar(k, [-TX, y, zt], [TX, y, zt], 0.5, det ? Z1 : Y1)
    if (i % 2 === 0 && !det) continue
    bar(k, [-TX, y, SWAY], [TX, y, SWAY], 0.5, Y1)
    for (const s of [-1, 1]) strip(k.steel, [-s * TX, y, SWAY], [s * TX, y, zt], 0.34, Y1)
  }
  for (let i = 0; i < 14; i++) {
    const [a, b] = [J[i] * PANEL, J[i + 1] * PANEL], n: V3 = [0, topAt(a) - topAt(b), PANEL]
    if (det || i % 2) for (const s of [-1, 1]) strip(k.steel, [-s * TX, a, topAt(a) - 0.4], [s * TX, b, topAt(b) - 0.4], det ? 0.32 : 0.4, n)
    if (det) for (const s of [-1, 1]) strip(k.steel, [-s * TX, a, BOT + 0.15], [s * TX, b, BOT + 0.15], 0.32, Z1)
  }
  // The floor: beams, stringers and the open deck of ties.
  for (const i of J) solid(k.shade, rect(-TX, TX, i * PANEL - 0.25, i * PANEL + 0.25, H(41.5)), rect(-TX, TX, i * PANEL - 0.25, i * PANEL + 0.25, H(42.7)))
  const ys = [-SPAN, SPAN]
  for (const x of [-1.1, 1.1]) solid(k.shade, rect(x - 0.25, x + 0.25, ys[0], ys[1], H(41.9)), rect(x - 0.25, x + 0.25, ys[0], ys[1], H(42.75)))
  solid(k.timber, rect(-2.1, 2.1, ys[0], ys[1], H(42.75)), rect(-2.1, 2.1, ys[0], ys[1], TRACK - 0.05))
  track(k, [[0, -SPAN, TRACK - 0.05], [0, SPAN, TRACK - 0.05]])
  if (det) for (const s of [-1, 1]) {
    for (const z of [0.55, 1.1]) strip(k.shade, [s * 3.4, -SPAN, TRACK + z], [s * 3.4, SPAN, TRACK + z], 0.1, X1)
    for (const y of stations(-SPAN, SPAN, PANEL / 4)) strip(k.shade, [s * 3.4, y, H(42.7)], [s * 3.4, y, TRACK + 1.1], 0.1, X1)
    solid(k.shade, rect(s > 0 ? 2.3 : -3.5, s > 0 ? 3.5 : -2.3, -SPAN, SPAN, H(42.8)), rect(s > 0 ? 2.3 : -3.5, s > 0 ? 3.5 : -2.3, -SPAN, SPAN, H(42.95)))
  }
}

/** A tower: `s` is -1 on the New Jersey side. `a` runs along the bridge, away from the river. */
const CX = 5.15, A0 = 86, A1 = 96
const STOREYS: [number, number][] = [[10.5, 17], [17, 23.4], [26, 32.8], [32.8, 39.1], [41.8, 48.5], [48.5, 54.8]]
const BANDS: [number, number][] = [[23.4, 26], [39.1, 41.8], [54.8, 58]]
function tower(k: Kit, s: number) {
  const det = k.detail, at = (x: number, a: number, z: number): V3 => [x, s * a, H(z)]
  const slab = (p: Part, x0: number, x1: number, a0: number, a1: number, z0: number, z1: number, ends: [boolean, boolean] = [true, true]) =>
    solid(p, [at(x0, a0, z0), at(x1, a0, z0), at(x1, a1, z0), at(x0, a1, z0)], [at(x0, a0, z1), at(x1, a0, z1), at(x1, a1, z1), at(x0, a1, z1)], ends)
  for (const x of [-CX, CX]) for (const a of [A0, A1]) slab(k.steel, x - 0.38, x + 0.38, a - 0.5, a + 0.5, 9.1, 58, [false, false])
  // Each face: plated bands, and inverted Vs between them.
  type Side = { p: (u: number, z: number) => V3; u: number; n: V3 }
  const m = (A0 + A1) / 2
  const faces: Side[] = [
    ...[-CX, CX].map((x) => ({ p: (u: number, z: number) => at(x, m + u, z), u: 5, n: X1 })),
    ...[A0, A1].map((a) => ({ p: (u: number, z: number) => at(u, a, z), u: CX, n: Y1 })),
  ]
  for (const { p, u, n } of faces) {
    for (const [z0, z1] of BANDS) {
      if (det) beam(k.steel, p(-u, (z0 + z1) / 2), p(u, (z0 + z1) / 2), z1 - z0, 0.36, n); else strip(k.steel, p(-u, (z0 + z1) / 2), p(u, (z0 + z1) / 2), z1 - z0, n)
      if (det) for (const v of stations(-u + 1.2, u - 1.2, 1.3)) beam(k.shade, p(v, z0 + 0.2), p(v, z1 - 0.2), 0.12, 0.5, n)
    }
    STOREYS.forEach(([z0, z1], i) => {
      if (n === Y1 && i === 0) { // the track runs through
        for (const e of [-1, 1]) bar(k, p(e * u, 14.6), p(e * 3.7, z1), 0.5, n)
        bar(k, p(-u, z1), p(u, z1), 0.6, n)
        return
      }
      for (const e of [-1, 1]) bar(k, p(e * u, z0 + 0.3), p(e * 0.3, z1 - 0.3), det ? 0.55 : 0.6, n, 0.45)
      if (i % 2 === 0) bar(k, p(-u, z1), p(u, z1), 0.6, n, 0.5)
      if (i === 0) bar(k, p(-u, z0), p(u, z0), 0.7, n, 0.6)
    })
  }
  // The counterweight, down because the span is up, and its ropes.
  slab(k.steel, -3.9, 3.9, 86.9, 92.1, 14.2, 21.4)
  slab(k.stone, -3.6, 3.6, 87.1, 91.9, 21.4, 21.7, [false, true])
  for (const x of det ? [-3.4, -2.6, 2.6, 3.4] : [-3, 3]) rod(k.shade, at(x, 89.5, 21.6), at(x, 89.5, 57.9), det ? 0.16 : 0.24, 3)
  // Platform, machinery house, the round hood on the river side, the box on the roof.
  slab(k.steel, -6, 6, 84.5, 97.3, 57.8, 58.1)
  slab(k.steel, -4.85, 4.85, 86, 96.4, 58.1, 64.6, [false, false])
  slab(k.steel, -5.1, 5.1, 85.7, 96.7, 64.5, 64.86)
  slab(k.steel, -3.7, 3.7, 87.3, 94.7, 64.86, 65.7, [false, true])
  const seg = det ? 8 : 4, prof: [number, number][] = [[86, 55], [84.4, 55], ...Array.from({ length: seg + 1 }, (_, i) => { const t = (i / seg) * (Math.PI / 2); return [86 - 1.6 * Math.cos(t), 59.2 + 2.7 * Math.sin(t)] as [number, number] })]
  const L = prof.map(([a, z]) => at(-4.85, a, z)), R = prof.map(([a, z]) => at(4.85, a, z))
  poly(k.steel, L, [-1, 0, 0]); poly(k.steel, R, X1)
  for (let i = 0; i + 1 < prof.length; i++) poly(k.steel, [L[i], L[i + 1], R[i + 1], R[i]], i === 0 ? [0, 0, -1] : [0, -s * (i === 1 ? 1 : 0.6), i === 1 ? 0 : 0.6])
  for (const e of [-1, 1]) {
    // A row of small windows near the outer end of each side.
    const w = (a: number, z: number): V3 => at(e * 4.9, a, z)
    poly(k.window, [w(92.6, 62.4), w(95.6, 62.4), w(95.6, 63.4), w(92.6, 63.4)], [e, 0, 0])
    if (det) {
      for (const a of [92.5, 93.6, 94.6, 95.7]) beam(k.trim, w(a, 62.3), w(a, 63.5), 0.14, 0.14, X1)
      for (const z of [62.3, 63.5]) beam(k.trim, w(92.4, z), w(95.8, z), 0.14, 0.14, X1)
      for (const h of [58.7, 59.2]) strip(k.shade, at(e * 5.95, 84.6, h), at(e * 5.95, 97.2, h), 0.09, X1)
      for (const a of stations(84.6, 97.2, 1.8)) strip(k.shade, at(e * 5.95, a, 58.1), at(e * 5.95, a, 59.2), 0.09, X1)
    }
  }
  if (det) for (const h of [58.7, 59.2]) strip(k.shade, at(-5.95, 97.2, h), at(5.95, 97.2, h), 0.09, Y1)
  // The pier, with the machinery's raised half towards the river, and its oval fender.
  slab(k.stone, -7.4, 7.4, 83, 97.8, D0, 8.5, [false, false])
  slab(k.stone, -7.6, 7.6, 82.8, 98, 8.5, 9.1, [true, true])
  const half: [number, number][] = [[13, -9.5], [19.4, -8.6], [24.6, -4.6], [27.4, 0], [24.6, 4.6], [19.4, 8.6], [13, 9.5]]
  const oval = (g: number, z: number): V3[] => [...half, ...half.map(([x, a]) => [-x, -a] as [number, number])].map(([x, a]) => at(x + Math.sign(x) * g, 90.7 + a + Math.sign(a) * g, z))
  solid(k.timber, oval(0, D0), oval(0, 1.9), [false, false])
  solid(k.stone, oval(0, 1.9), oval(-0.5, 2.1), [false, true])
  if (det) for (const z of [0, 0.7, 1.4]) solid(k.stone, oval(0.18, z - 0.14), oval(0.18, z + 0.14))
}

/** The control house: two glazed wings either side of the Staten Island tower. */
function controlHouse(k: Kit) {
  for (const [x0, x1, y0, y1] of [[5.6, 9.9, 82.8, 99], [-10.4, -5.6, 85.1, 96.7]]) {
    const b = (g: number, z: number) => rect(x0 - g, x1 + g, y0 - g, y1 + g, H(z))
    solid(k.steel, b(-0.5, 18.9), b(-0.5, 19.9), [true, false])
    solid(k.steel, b(0, 19.9), b(0, 23.9), [true, false])
    solid(k.timber, b(0.45, 23.9), b(0.45, 24.3))
    const out = x0 > 0 ? 1 : -1, X = (out > 0 ? x1 : x0) + out * 0.05
    const rows: { p: (u: number, z: number) => V3; u0: number; u1: number; n: V3 }[] = [
      { p: (u, z) => [X, u, H(z)], u0: y0, u1: y1, n: [out, 0, 0] },
      { p: (u, z) => [u, y0 - 0.05, H(z)], u0: x0, u1: x1, n: [0, -1, 0] },
      { p: (u, z) => [u, y1 + 0.05, H(z)], u0: x0, u1: x1, n: Y1 },
    ]
    for (const { p, u0, u1, n } of rows) {
      poly(k.trim, [p(u0, 21.3), p(u1, 21.3), p(u1, 23.5), p(u0, 23.5)], n)
      const m = Math.max(1, Math.round((u1 - u0) / (k.detail ? 1.35 : 4))), w = (u1 - u0 - 0.3) / m, o = (u: number, z: number): V3 => { const q = p(u, z); return [q[0] + n[0] * 0.05, q[1] + n[1] * 0.05, q[2]] }
      for (let i = 0; i < m; i++) { const a = u0 + 0.3 + i * w, c = a + w - 0.3; poly(k.window, [o(a, 21.6), o(c, 21.6), o(c, 23.2), o(a, 23.2)], n) }
    }
  }
  if (k.detail) for (const [a, b] of [[[8, 86, 9.1], [8, 91.5, 14]], [[8.9, 91.5, 14], [8.9, 86.5, 19]]] as [V3, V3][]) { // the stairs up from the pier
    solid(k.steel, [[a[0] - 0.45, a[1], H(a[2])], [a[0] + 0.45, a[1], H(a[2])], [a[0] + 0.45, a[1], H(a[2] + 0.35)], [a[0] - 0.45, a[1], H(a[2] + 0.35)]], [[b[0] - 0.45, b[1], H(b[2])], [b[0] + 0.45, b[1], H(b[2])], [b[0] + 0.45, b[1], H(b[2] + 0.35)], [b[0] - 0.45, b[1], H(b[2] + 0.35)]])
    for (const e of [-0.45, 0.45]) strip(k.steel, [a[0] + e, a[1], H(a[2] + 1.3)], [b[0] + e, b[1], H(b[2] + 1.3)], 0.1, X1)
  }
  if (k.detail) solid(k.steel, rect(7.5, 9.4, 91.2, 92.6, H(13.9)), rect(7.5, 9.4, 91.2, 92.6, H(14.1)))
}

/** The viaduct's edges and track height: y, left, right, m NAVD88 (lidar; past -300 smoothed through the trees). */
const VIADUCT = [[-384.3, 6.4, 17.4, 11], [-370, 6.4, 16.4, 11.04], [-350, 6, 14.5, 11.09], [-330, 5.4, 13, 11.12], [-310, 4.7, 11.4, 11.13], [-290, 4.3, 9.5, 11.16], [-270, 2.6, 8, 11.2], [-250, 1.1, 6.4, 11.22], [-230, -0.3, 5.1, 11.25], [-210, -1.5, 4, 11.29], [-190, -2.2, 3.2, 11.32], [-170, -2.7, 2.8, 11.34], [-146, -2.8, 2.8, 11.35]]
/** Its piers and the ground under each (Mapterhorn). */
const PIERS = [[-366, 2.8], [-341, 2.5], [-327.5, 2.3], [-301, 2.1], [-295.6, 2.25], [-275, 2.55], [-254.5, 2.7], [-233.5, 2.75], [-212.6, 2.6], [-192, 2.6], [-171, 2.4]]
const edge = (i: number) => piecewise(VIADUCT.map((r) => [r[0], r[i]] as [number, number]))
const [LEFT, RIGHT, RAIL] = [edge(1), edge(2), edge(3)]

function approaches(k: Kit) {
  const det = k.detail, ys = VIADUCT.map((r) => r[0])
  for (let i = 0; i + 1 < ys.length; i++) {
    const c = (y: number, g: number, z0: number, z1: number): V3[] => [[LEFT(y) + g, y, H(z0)], [RIGHT(y) - g, y, H(z0)], [RIGHT(y) - g, y, H(z1)], [LEFT(y) + g, y, H(z1)]]
    const [a, b] = [ys[i], ys[i + 1]], ends: [boolean, boolean] = [i === 0, i === ys.length - 2]
    solid(k.steel, c(a, 0.5, 9.3, RAIL(a) - 0.35), c(b, 0.5, 9.3, RAIL(b) - 0.35), ends, [2])
    solid(k.shade, c(a, 0, RAIL(a) - 0.35, RAIL(a)), c(b, 0, RAIL(b) - 0.35, RAIL(b)), ends)
  }
  if (det) for (const f of [LEFT, RIGHT]) {
    const e = f === LEFT ? -1 : 1
    for (let i = 0; i + 1 < ys.length; i++) for (const h of [0.6, 1.1]) strip(k.shade, [f(ys[i]) - e * 0.1, ys[i], H(RAIL(ys[i]) + h)], [f(ys[i + 1]) - e * 0.1, ys[i + 1], H(RAIL(ys[i + 1]) + h)], 0.1, X1)
    for (const y of stations(-384, -147, 3.2)) strip(k.shade, [f(y) - e * 0.1, y, H(RAIL(y))], [f(y) - e * 0.1, y, H(RAIL(y) + 1.1)], 0.1, X1)
    for (const y of stations(-383, -148, 2.6)) { const x = f(y) - e * 0.42; poly(k.shade, [[x, y - 0.08, H(9.35)], [x, y + 0.08, H(9.35)], [x, y + 0.08, H(10.7)], [x, y - 0.08, H(10.7)]], [e, 0, 0]) }
  }
  const south = (y: number) => LEFT(y) + 2.8
  track(k, [...ys.filter((y) => y < -146).map((y) => [south(y), y, H(RAIL(y))] as V3), [0, -146, H(11.35)], [0, -98, H(11.4)]])
  // The disused second track, from where the deck is wide enough.
  track(k, [-384.3, -370, -350, -330].map((y) => [RIGHT(y) - 2.7, y, H(RAIL(y))] as V3))
  for (const [y, g] of PIERS) {
    const m = (LEFT(y) + RIGHT(y)) / 2, h = (RIGHT(y) - LEFT(y)) / 2 - 0.3
    solid(k.stone, rect(m - h - 0.2, m + h + 0.2, y - 1.1, y + 1.1, H(g)), rect(m - h, m + h, y - 0.85, y + 0.85, H(9.3)), [false, true])
    if (det) solid(k.stone, rect(m - h - 0.25, m + h + 0.25, y - 1.1, y + 1.1, H(8.7)), rect(m - h - 0.25, m + h + 0.25, y - 1.1, y + 1.1, H(9.3)))
  }
  // The abutment at the outline's end, into the bank.
  solid(k.stone, rect(5.6, 18.2, -385, -382.6, H(2.8)), rect(5.6, 18.2, -385, -382.6, H(9.3)), [false, true])
  // The pier on the New Jersey shore: two shafts joined over an arched opening.
  const seg = det ? 10 : 6, spring = H(5.2), R = 1.7, arc = Array.from({ length: seg + 1 }, (_, i) => { const t = Math.PI * (1 - i / seg); return [R * Math.cos(t), spring + R * Math.sin(t)] })
  for (const e of [-1, 1]) solid(k.stone, rect(e > 0 ? R : -3.9, e > 0 ? 3.9 : -R, -152.4, -144.8, H(2.3)), rect(e > 0 ? R : -3.9, e > 0 ? 3.9 : -R, -152.4, -144.8, H(9.35)), [false, true])
  for (let i = 0; i < seg; i++) {
    const [[xa, za], [xb, zb]] = [arc[i], arc[i + 1]]
    for (const [y, n] of [[-152.4, -1], [-144.8, 1]]) poly(k.stone, [[xa, y, za], [xb, y, zb], [xb, y, H(9.35)], [xa, y, H(9.35)]], [0, n, 0])
    poly(k.stone, [[xa, -152.4, za], [xa, -144.8, za], [xb, -144.8, zb], [xb, -152.4, zb]], [-(xa + xb) / 2, 0, spring - (za + zb) / 2 - 0.01])
  }
  poly(k.stone, rect(-R, R, -152.4, -144.8, H(9.35)), Z1)
  solid(k.stone, rect(-4.2, 4.2, -152.8, -144.4, H(-1)), rect(-4.2, 4.2, -152.8, -144.4, H(2.3)), [false, true])
  // The through girders over the water, the track low between them.
  for (const e of [-1, 1]) {
    const x0 = e > 0 ? 2.65 : -3.05, x1 = x0 + 0.4
    solid(k.steel, rect(x0, x1, -147, -96.6, H(10.3)), rect(x0, x1, -147, -96.6, H(14.1)))
    if (det) {
      solid(k.steel, rect(x0 - 0.2, x1 + 0.2, -147, -96.6, H(14.1)), rect(x0 - 0.2, x1 + 0.2, -147, -96.6, H(14.25)))
      for (const y of stations(-146.5, -97, 1.9)) beam(k.shade, [e * 3.15, y, H(10.4)], [e * 3.15, y, H(14)], 0.12, 0.25, X1)
    }
  }
  solid(k.shade, rect(-2.65, 2.65, -147, -84, H(10.3)), rect(-2.65, 2.65, -147, -84, H(11.35)))
  // To Staten Island: a shallow deck-girder span to an abutment in the bank.
  solid(k.steel, rect(-2, 2, 97.4, 117.4, H(9.5)), rect(-2, 2, 97.4, 117.4, H(11.05)))
  solid(k.shade, rect(-2.7, 2.7, 84, 117.4, H(11.05)), rect(-2.7, 2.7, 84, 117.4, H(11.35)))
  track(k, [[0, 84, H(11.35)], [0, 117.4, H(11.35)]])
  track(k, [[0, -98, H(11.35)], [0, -84, H(11.35)]])
  solid(k.stone, rect(-3.4, 3.4, 114.6, 117.4, H(5.4)), rect(-3.4, 3.4, 114.6, 117.4, H(9.5)), [false, true])
  if (det) for (const e of [-1, 1]) {
    for (const h of [0.6, 1.1]) strip(k.shade, [e * 2.6, 97.8, H(11.35 + h)], [e * 2.6, 117.3, H(11.35 + h)], 0.1, X1)
    for (const y of stations(97.8, 117.3, 2.4)) strip(k.shade, [e * 2.6, y, H(11.35)], [e * 2.6, y, H(12.45)], 0.1, X1)
  }
}

if (import.meta.main) for (const detail of [false, true]) {
  const names: Name[] = ['steel', 'shade', 'stone', 'timber', 'trim', 'window']
  const k = { ...Object.fromEntries(names.map((n) => [n, new Part()])), detail } as Kit
  liftSpan(k)
  for (const s of [-1, 1]) tower(k, s)
  controlHouse(k)
  approaches(k)
  const swatch: Record<Name, Swatch> = {
    steel: finish('arthur-kill-blue', 0x8299c2), shade: finish('steel-shade', 0x5d6d8b), stone: finish('concrete', 0xcdbfa8),
    timber: finish('timber', 0x7b7168), trim: PALETTE.trim, window: PALETTE.window,
  }
  const parts = names.map((n) => ({ part: k[n], material: { ...swatch[n], ...(n === 'steel' || n === 'shade' ? { doubleSided: true } : {}) } }))
  const triangles = countParts(parts), [most, bytes] = detail ? [40000, 1_500_000] : [6500, 250_000]
  const glb = writeGlb('Arthur Kill Vertical Lift Bridge', parts, {
    license: 'CC0-1.0', frame: 'Y up, -Z north, +X east, metres; origin midway between the lift towers, at the level of the Kill', bearing: 112.873, elevation: 0,
  })
  const file = `${ID}${detail ? '.detail' : ''}.glb`
  console.log(`${file}: ${triangles} triangles, ${glb.length} bytes`, parts.map((p) => `${p.material.name} ${p.part.triangles}`).join(', '))
  if (triangles > most || glb.length > bytes) throw new Error(`${file} is over budget`)
  await Bun.write(new URL(`../models/${file}`, import.meta.url), glb)
}
