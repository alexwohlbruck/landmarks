/**
 * Bahnhof Westerland (Sylt): procedural, CC0-1.0.
 * bun generators/sylt-bahnhof-westerland.ts
 *
 * The brick terminus of the island line: a long two-storey hall block under a
 * tall tiled mansard roof with half-hips, two low hipped wings towards the
 * town, nine tall hall windows over the entrance canopy, a green copper clock
 * tower on the front slope, a brick gable towards the tracks, a flat-roofed
 * ground floor around it all, and the steel and glass canopy with the
 * restaurant's glass front on the platform side.
 *
 * Map frame: x along the front (south-west), y towards the tracks (south-east),
 * z up, metres; the town front faces -y. Bearing 136.3, anchor 8.309908
 * 54.907310 on the building's axis. Heights below are above the forecourt,
 * NHN 3.85 m, which is y = LIFT.
 *
 * Measured, (c) GeoBasis-DE/LVermGeo SH/CC BY 4.0,
 * https://geodaten.schleswig-holstein.de: 0.2 m surface model of 2024, 1 m bare
 * earth, aerial photo, LoD2 roof forms. Ridge 15.1, half-hip eaves 11.05, main
 * eaves 7.6, wing ridges 9.4 and eaves 4.2, flat roofs 3.65, rear gable, whole
 * roof plan. OSM's outline is 1.5 to 2.5 m off the survey in places (front of
 * the wings and entrance); the survey was followed.
 * From photos, by fitting a camera to the measured corners (+-0.15 m): all
 * front openings, dormers, clock, chimney, canopy, rear upper windows, gable
 * windows. The rear ground floor and glass front +-0.4 m.
 * Estimated: how far the glass front runs north-east and its door, the number
 * and spacing of the canopy trusses, boxes on the flat roofs (from the aerial).
 *
 * Photos (Wikimedia Commons, https://commons.wikimedia.org/wiki/File:...):
 * - Bahnhof_Westerland.jpg, Helmlechner, CC0: front, measured
 * - Bahnhof_Westerland_(Sylt).jpg, Wilhelm II. Hohenzollern, CC BY-SA 4.0: front from the left
 * - Bahnhof_Westerland_(Sylt)_1903021241.jpg (front) and _1903021238.jpg (tracks), Clic, CC BY-SA 4.0
 * - Westerland_(Sylt)_Railway_station_3318652.jpg, hpgruesen, CC0: tracks side, measured
 * - Westerland_-_Bahnhof_(25087617625).jpg, Ingolf from Berlin, CC BY-SA 2.0: front
 * - 20150322_xl_3517-... and 3523-Sylt-Westerland-Bahnhof_mit_Skulptur_Reisende_im_Wind_von_Bildhauer_Martin_Wolke.JPG,
 *   Molgreen, CC BY-SA 4.0: front with the south-west flat wing
 * - Reisende_im_Wind_Martin_Wolke_Westerland_01.jpg, Unukorno, CC BY 4.0: north-east end, gate
 *
 * Doubts: no photo shows the two end walls of the flat ground floor or the
 * wings' outer sides; they stay plain. No station name is on the building in
 * any photo; the DB sign on the canopy is. The clock and copper parts are not
 * known to be floodlit. Six materials: slate chimney, flat roofs, clock hands
 * and canopy steel share the roof tiles' dark grey-brown, the dark green doors
 * and the canopy's greenish glass share the copper green.
 */
import { Part, type V3 } from './mesh'
import { finish, PALETTE } from './palette'
import { archBand, box, flat, gable, poly, relief, rect, stroke, wall, write, type Face, type Layer, type Opening, type UZ } from './sylt-st-severin'

/**
 * The drawn terrain dips 0.9 m at the north-east end and the map stands the
 * model on that dip, so the forecourt lies this far above y = 0. The gate at
 * that end reaches down to the dip.
 */
const LIFT = 1.15
const YC = -2
/** The main roof's front and rear slopes: height at a distance d from the ridge line. */
const slope = (d: number) => 15.15 - 1.35 * d
const reach = (z: number) => (15.15 - z) / 1.35

function build(detail: boolean): Layer[] {
  const brick = new Part(), tile = new Part(), white = new Part(), glass = new Part(), green = new Part(), red = new Part()
  const L = (p: V3): V3 => [p[0], p[1], p[2] + LIFT]
  const up = (P: Face): Face => (u, z, d = 0) => P(u, z + LIFT, d)
  const inset = (P: Face, d: number): Face => (u, z, q = 0) => P(u, z, d + q)
  const B = (part: Part, x0: number, x1: number, y0: number, y1: number, z0: number, z1: number, foot = false) => box(part, x0, x1, y0, y1, z0 + LIFT, z1 + LIFT, foot)
  const face = (part: Part, pts: V3[], out: V3) => poly(part, pts.map(L), out)
  /** A wall down to y = 0 with openings given above the forecourt. */
  const W = (P: Face, us: number[], top: (u: number) => number, openings: Opening[] = []) =>
    wall(P, us, (u) => top(u) + LIFT, [{ part: brick, to: () => 1e6 }], openings.map((o) => ({ ...o, z0: o.z0 + LIFT, z1: o.z1 + LIFT, back: o.back && { ...o.back, z0: (o.back.z0 ?? o.z0) + LIFT, z1: o.back.z1 + LIFT } })))

  // ---- openings: a white frame splayed back to the glass, then its bars
  const F = 0.1
  const win = (u: number, w: number, z0: number, z1: number): Opening => ({ u, w, z0, z1, head: 'flat', fill: glass, depth: 0.14, back: { w: w - 2 * F, z0: z0 + F, z1: z1 - F }, reveal: white })
  const door = (u: number, w: number, z1: number): Opening => ({ u, w, z0: 0, z1, head: 'flat', fill: green, depth: 0.32, back: { w: w - 2 * F, z0: 0, z1: z1 - F }, reveal: white })
  /** Mullions, one transom at `at` of the height, and in the detail thin bars. */
  const bars = (P: Face, o: Opening, lights = 2, at = 0.62, rows = 4) => {
    const G = inset(up(P), o.depth), a = o.u - o.w / 2 + F - 0.03, b = o.u + o.w / 2 - F + 0.03, z0 = o.z0 + F - 0.03, z1 = o.z1 - F + 0.03
    for (let i = 1; i < lights; i++) { const u = a + ((b - a) * i) / lights; relief(white, G, rect(u - 0.055, u + 0.055, z0, z1), 0.08) }
    const t = z0 + (z1 - z0) * at
    if (at && (detail || lights > 2)) relief(white, G, rect(a, b, t - 0.05, t + 0.05), 0.075)
    if (detail) for (let i = 1; i < rows; i++) { const z = z0 + ((z1 - z0) * i) / rows; if (!at || Math.abs(z - t) > 0.2) relief(white, G, rect(a, b, z - 0.022, z + 0.022), 0.065) }
  }
  /** A door leaf with its stack of white-framed panes. */
  const leaf = (P: Face, u: number, w: number, z0: number, z1: number, d: number, n = 5) => {
    const G = inset(up(P), d), h = (z1 - z0) / n
    relief(white, G, rect(u - w / 2, u + w / 2, z0, z1), 0.07)
    if (detail) for (let i = 0; i < n; i++) relief(glass, inset(G, -0.07), rect(u - w / 2 + 0.07, u + w / 2 - 0.07, z0 + h * i + 0.07, z0 + h * (i + 1) - 0.07), 0.06)
    else relief(glass, inset(G, -0.07), rect(u - w / 2 + 0.1, u + w / 2 - 0.1, z0 + 0.12, z1 - 0.12), 0.06)
  }

  // ---- ground floor: flat-roofed blocks around the hall
  const TOP = 3.62, X0 = -24.65, X1 = 24.75, REAR = 10.35, NEF = -7.8, SWF = -12.3
  const south = flat(0, SWF, 1, 0), nor = flat(0, NEF, 1, 0), rear = flat(0, REAR, -1, 0), end1 = flat(X1, 0, 0, 1), end0 = flat(X0, 0, 0, -1)
  const big = { ...win(22, 3.6, 0.95, 3) }
  W(south, [19.2, X1], () => TOP, [big]); bars(south, big, 4, 0.6)
  const gate: Opening = { ...door(-22.35, 2.3, 2.95), z0: -0.1, depth: 0.2, back: { w: 2.1, z0: -0.1, z1: 2.85 } }
  W(nor, [X0, -19.2], () => TOP, [gate])
  for (const s of [-1, 1]) for (const [a, b] of detail ? [[0.1, 0.95], [1.05, 1.5], [1.6, 2.05], [2.2, 2.75]] : [[0.1, 2.05], [2.2, 2.75]]) {
    const G = inset(up(nor), 0.2), u = -22.35 + s * 0.52
    relief(white, G, rect(u - 0.44, u + 0.44, a, b), 0.07); relief(green, inset(G, -0.07), rect(u - 0.37, u + 0.37, a + 0.07, b - 0.07), 0.06)
  }
  relief(white, inset(up(nor), 0.2), rect(-22.41, -22.29, -0.1, 2.85), 0.09)
  W(end1, [SWF, REAR], () => TOP); W(end0, [-REAR, -NEF], () => TOP)
  // rear: shop windows, a shop door and two double doors to the hall
  const shop = [13, 9.75, 7.8].map((x) => win(-x, 1.4, 1.05, 3.1))
  const rd: [number, number][] = [[5.65, 1.15], [2.3, 2.05], [-0.45, 1.9]], rdo = rd.map(([x, w]) => door(-x, w, 3.05))
  W(rear, [-X1, -X0], () => TOP, [...shop, ...rdo])
  for (const o of shop) bars(rear, o)
  rd.forEach(([x, w]) => {
    const G = inset(up(rear), 0.32), a = -x - w / 2 + 0.17, b = -x + w / 2 - 0.17
    relief(white, G, rect(a, b, 2.4, 2.88), 0.07); relief(glass, inset(G, -0.07), rect(a + 0.07, b - 0.07, 2.47, 2.81), 0.06)
    if (w > 1.5) for (const s of [-1, 1]) leaf(rear, -x + s * w * 0.225, w * 0.32, 0.35, 2.2, 0.32); else leaf(rear, -x, 0.6, 0.35, 2.2, 0.32)
  })
  // flat roofs, their edge a little proud of the brick
  const E = 0.12
  B(tile, X0 - E, X1 + E, NEF - E, REAR + E, TOP - 0.05, TOP + 0.15, true)
  B(tile, 19.3, X1 + E, SWF - E, NEF - E, TOP - 0.05, TOP + 0.15, true)
  B(tile, 20.4, 23.4, -1, 4.2, TOP, 4.55); B(tile, -23.9, -21.4, -7, 2.4, TOP, 4.65); B(white, -19.8, -12.2, 5, 7.2, TOP, 4.7)

  // ---- hall block
  const HX = 19.7, HF = -8.35, HR = 4.35, SOF = 7.45
  const front = flat(0, HF, 1, 0), back = flat(0, HR, -1, 0)
  const hall = [-7.78, -5.98, -4.2, -1.78, 0, 1.8, 4.22, 6, 7.78], fw = [...hall.map((x) => win(x, 1.42, 4.6, 6.6)), ...[-10.17, 10.17].map((x) => win(x, 0.44, 5.65, 6.3))]
  W(front, [-HX, HX], () => SOF, fw)
  fw.forEach((o, i) => i < 9 && bars(front, o, 2, 0, 7))
  const uf = up(front)
  for (const x of [-2.99, 3.01, -8.95, 8.95]) relief(brick, uf, rect(x - 0.27, x + 0.27, 3.7, 7.1), 0.14)
  relief(brick, uf, rect(-9.22, 9.22, 6.95, 7.2), 0.14)
  if (detail) for (const x of [-6.88, -5.09, -0.89, 0.9, 5.11, 6.89]) relief(brick, uf, rect(x - 0.1, x + 0.1, 4.6, 6.98), 0.1)
  // copper aprons under the window groups
  for (const [a, b] of [[-8.7, -3.26], [-2.72, 2.74], [3.28, 8.7]]) {
    face(green, [[a, HF - 0.05, 4.56], [b, HF - 0.05, 4.56], [b + 0.2, HF - 0.75, 4.2], [a - 0.2, HF - 0.75, 4.2]], [0, -0.4, 1])
    face(green, [[a - 0.2, HF - 0.75, 4.2], [b + 0.2, HF - 0.75, 4.2], [b + 0.2, HF - 0.75, 3.7], [a - 0.2, HF - 0.75, 3.7]], [0, -1, 0])
    for (const [x, t, s] of [[a, a - 0.2, -1], [b, b + 0.2, 1]]) face(green, [[x, HF + 0.02, 4.56], [t, HF - 0.75, 4.2], [t, HF - 0.75, 3.7], [x, HF + 0.02, 3.7]], [s, 0, 0])
  }
  const rw = [8.2, 6.3, 4.4, 1.85, 0, -1.85, -4.4, -6.3, -8.2].map((x) => win(-x, 1.42, 4.65, 6.65)), rx = [13.35, 17.4, -17].map((x) => win(-x, 1.4, 5.15, 6.8)), rdoor = win(13.1, 1.4, 4.2, 6.85)
  W(back, [-HX, HX], () => SOF, [...rw, ...rx, rdoor])
  for (const o of rw) bars(back, o, 2, 0, 7)
  for (const o of [...rx, rdoor]) bars(back, o)
  for (const s of [-1, 1]) W(flat(s * HX, YC, 0, s), [-6.35, 6.35], () => SOF)

  // ---- mansard roof: skirt, steep ends, half-hips
  const ring = ([z, hx, d]: number[]): V3[] => [[-hx, YC - d, z], [hx, YC - d, z], [hx, YC + d, z], [-hx, YC + d, z]].map((p) => L(p as V3))
  const rings = [[SOF, 20.4, 6.65], [7.62, 20.4, 6.65], [8.15, 20.08, 5.6], [8.95, 19.88, reach(8.95)], [11.05, 19.75, reach(11.05)]]
  tile.loft(rings.map(ring))
  { const o = ring(rings[0]), i = ring([SOF, HX - 0.05, 6.3]); for (let k = 0; k < 4; k++) { const m = (k + 1) % 4; poly(tile, [o[k], o[m], i[m], i[k]], [0, 0, -1]) } }
  const EX = 20.4, KX = 19.15, RX = 16.3, zk = 11.85, dk = reach(zk), de = reach(11.05)
  for (const s of [-1, 1]) {
    face(tile, [[-EX, YC + s * de, 11.05], [EX, YC + s * de, 11.05], [KX, YC + s * dk, zk], [RX, YC, 15.15], [-RX, YC, 15.15], [-KX, YC + s * dk, zk]], [0, s, 1])
    face(tile, [[s * EX, YC - de, 11.05], [s * EX, YC + de, 11.05], [s * KX, YC + dk, zk], [s * KX, YC - dk, zk]], [s, 0, 1])
    face(tile, [[s * KX, YC - dk, zk], [s * KX, YC + dk, zk], [s * RX, YC, 15.15]], [s, 0, 1])
    face(tile, [[s * EX, YC - de, 11.05], [s * EX, YC + de, 11.05], [s * EX, YC + de, 10.9], [s * EX, YC - de, 10.9]], [s, 0, 0])
    face(tile, [[s * EX, YC - de, 10.9], [s * EX, YC + de, 10.9], [s * 19.7, YC + de, 10.9], [s * 19.7, YC - de, 10.9]], [0, 0, -1])
    for (const t of [-1, 1]) face(tile, [[s * EX, YC + t * de, 11.05], [s * EX, YC + t * de, 10.9], [s * 19.7, YC + t * de, 10.9], [s * 19.7, YC + t * de, 11.05]], [0, t, 0])
  }
  /** A cap over a ridge or hip: a low three-sided bar. */
  const cap = (a: V3, b: V3, side: V3, w = 0.16, h = 0.1) => {
    const l = Math.hypot(...side), k = side.map((v) => (v / l) * w) as V3, P = (p: V3, m: number, z: number): V3 => [p[0] + k[0] * m, p[1] + k[1] * m, p[2] + z]
    for (const s of [-1, 1]) { face(tile, [P(a, 0, h), P(b, 0, h), P(b, s, -0.05), P(a, s, -0.05)], [k[0] * s * 9, k[1] * s * 9, 1]) }
    const d: V3 = [b[0] - a[0], b[1] - a[1], b[2] - a[2]]
    face(tile, [P(a, 0, h), P(a, 1, -0.05), P(a, -1, -0.05)], d.map((v) => -v) as V3); face(tile, [P(b, 0, h), P(b, 1, -0.05), P(b, -1, -0.05)], d)
  }
  if (detail) {
    cap([-RX, YC, 15.15], [RX, YC, 15.15], [0, 1, 0])
    for (const s of [-1, 1]) for (const t of [-1, 1]) cap([s * RX, YC, 15.15], [s * KX, YC + t * dk, zk], [t * dk, -s * (KX - RX), 0])
    // rows of pantiles on the long slopes
    for (let x = -19.2; x <= 19.21; x += 0.6) for (const s of [-1, 1]) {
      const d0 = Math.max(0.12, Math.abs(x) > RX ? ((Math.abs(x) - RX) / (KX - RX)) * dk + 0.05 : 0), pts = [[d0, slope(d0)], [reach(8.95), 8.95], [5.6, 8.15], [6.65, 7.62]]
      for (let i = 0; i < 3; i++) {
        const [d, z] = pts[i], [e, y] = pts[i + 1], p = (q: number, h: number, o: number): V3 => [x + o, YC + s * q, h], hi = 0.06
        if (d >= e) continue
        for (const o of [-0.13, 0.13]) face(tile, [p(d, z + hi, 0), p(e, y + hi, 0), p(e, y - 0.02, o), p(d, z - 0.02, o)], [o * 9, s, 1])
        if (i === 2) face(tile, [p(e, y + hi, 0), p(e, y - 0.02, 0.13), p(e, y - 0.02, -0.13)], [0, s, 0])
      }
    }
  }
  // chimney of slate
  B(tile, 9.1, 10.45, -2.9, -1.15, 12.5, 15.6); B(tile, 9, 10.55, -3, -1.05, 15.6, 15.85, true)

  // ---- hipped wings towards the town
  for (const s of [-1, 1]) {
    const C = s * 14.75, WF = -14.4, HW = 4.65, wf = flat(C, WF, 1, 0)
    const ws = [-2.77, -0.93, 0.93, 2.77].map((u) => win(u, 1.3, 1.05, 3.05))
    W(wf, [-HW, HW], () => 4.1, ws); for (const o of ws) bars(wf, o)
    const w = up(wf)
    relief(brick, w, rect(-HW, HW, 0.86, 1), 0.08); relief(brick, w, rect(-HW, HW, 3.45, 3.95), 0.08)
    for (const u of [-3.95, 3.95]) relief(brick, w, rect(u - 0.45, u + 0.45, 1, 3.45), 0.08)
    if (detail) for (const u of [-1.85, 0, 1.85]) relief(brick, w, rect(u - 0.13, u + 0.13, 1, 3.45), 0.08)
    // the side towards the entrance has a door (left) or a window (right); the outer side is not photographed
    const inX = C - s * HW, inn = flat(inX, 0, 0, -s), outer = flat(C + s * HW, 0, 0, s), o = s > 0 ? win(13.35, 1.1, 1.05, 3.05) : door(-13.1, 1, 2.75)
    const U = (a: number, b: number) => (s > 0 ? [-b, -a] : [a, b])
    W(inn, U(WF, -8), () => 4.1, [o]); if (s > 0) bars(inn, o); else leaf(inn, o.u, 0.6, 0.35, 2.4, 0.32)
    W(outer, s > 0 ? [WF, -7.6] : [7.6, -WF], () => 4.1)
    // roof
    const AY = -9.95, AZ = 9.4, lev = [[4.08, 5.45, -8.3], [4.24, 5.45, -8.3], [4.9, 4.4, -8.3], [5.55, 3.6, -8.3], [AZ, 0, -6.15]]
    const R = (k: number): V3[] => { const [z, h, y] = lev[k]; return [[C - h, y, z], [C - h, AY - h, z], [C + h, AY - h, z], [C + h, y, z]] }
    for (let k = 0; k < 4; k++) {
      const a = R(k), b = R(k + 1), v = k ? 1 : 0
      for (const [i, n] of [[0, [-1, 0, v]], [1, [0, -1, v]], [2, [1, 0, v]]] as [number, V3][]) face(tile, k < 3 ? [a[i], a[i + 1], b[i + 1], b[i]] : i === 1 ? [a[1], a[2], b[1]] : i === 0 ? [a[0], a[1], b[1], b[0]] : [a[2], a[3], b[3], b[2]], n)
    }
    { const a = R(0), z = 4.08; face(tile, [a[1], a[2], [C + HW - 0.05, WF + 0.05, z], [C - HW + 0.05, WF + 0.05, z]], [0, 0, -1]); face(tile, [a[0], a[1], [C - HW + 0.05, WF + 0.05, z], [C - HW + 0.05, -8.3, z]], [0, 0, -1]); face(tile, [a[2], a[3], [C + HW - 0.05, -8.3, z], [C + HW - 0.05, WF + 0.05, z]], [0, 0, -1]) }
    { const b = [0, 1, 2, 3].map((k) => R(k)[s > 0 ? 3 : 0]); face(tile, [...b, [C + s * 3.6, -8.3, 4.08]], [0, 1, 0]) }
    if (detail) {
      for (const t of [-1, 1]) { cap([C, AY, AZ], [C + t * 3.6, AY - 3.6, 5.55], [t, 1, 0]); cap([C + t * 3.6, AY - 3.6, 5.55], [C + t * 5.45, AY - 5.45, 4.24], [t, 1, 0]) }
      cap([C, AY, AZ], [C, -6.3, AZ], [1, 0, 0])
    }
    dormer(C, -13.8, -1, 1.4, 5.15, 6.2, 6.75, -11.9, green, 2)
  }
  // two flues in the left wing's valley
  for (const [x, y, z, r] of [[-11.7, -11.1, 7.9, 0.28], [-10.9, -10.8, 6.55, 0.24]]) {
    const n = detail ? 12 : 8, c = (q: number, h: number): V3[] => Array.from({ length: n }, (_, i) => L([x + q * Math.cos((2 * Math.PI * i) / n), y + q * Math.sin((2 * Math.PI * i) / n), h]))
    white.loft([c(r, 4.8), c(r, z - 0.3)]); white.loft([c(r * 1.4, z - 0.3), c(r * 1.4, z)]); white.cap(c(r * 1.4, z), true); white.cap(c(r * 1.4, z - 0.3), false)
  }

  // ---- dormers
  /** A gabled dormer; its front at yf faces dir, its body runs back to yb. */
  function dormer(x: number, yf: number, dir: number, w: number, z0: number, zh: number, zp: number, yb: number, clad: Part, lights: number) {
    const P = flat(x, yf, -dir, 0), h = w / 2, l = Math.abs(yb - yf), p = up(P)
    const pane = lights === 2 && w > 1.3 ? [-0.3, 0.3].map((u) => ({ u, w: 0.56 })) : [{ u: 0, w: w - 0.3 }]
    relief(clad, p, [[-h, z0 - 0.3], [h, z0 - 0.3], [h, zh], [0, zp - 0.08], [-h, zh]], 0.0, l)
    for (const q of pane) {
      relief(white, p, rect(q.u - q.w / 2, q.u + q.w / 2, z0 + 0.08, zh - 0.06), 0.07)
      const n = q.w > 0.8 ? 2 : 1, a = q.u - q.w / 2 + 0.08, b = q.u + q.w / 2 - 0.08, k = (b - a + 0.08) / n
      for (let i = 0; i < n; i++) for (let j = 0; j < (detail ? 3 : 1); j++) { const H = (zh - z0 - 0.3 + 0.05) / (detail ? 3 : 1); relief(glass, inset(p, -0.07), rect(a + k * i, a + k * (i + 1) - 0.08, z0 + 0.16 + H * j, z0 + 0.16 + H * (j + 1) - 0.05), 0.06) }
    }
    gable(clad, { axis: 'y', at: x, from: Math.min(yf + dir * 0.16, yb), to: Math.max(yf + dir * 0.16, yb), ridge: zp + LIFT + 0.04, half: h + 0.16, eaves: zh + LIFT - 0.02, t: 0.09 })
  }
  for (const x of [-8.42, -4.65, 4.57, 7.9]) dormer(x, -6.82, -1, 1.25, 8.9, 10.2, 10.6, -4.9, tile, 2)
  for (const x of [-11.75, -8.65, -5.5, 5.5, 8.65, 11.75]) dormer(x, 2.8, 1, 1.2, 8.85, 10.2, 10.65, 0.9, green, 2)
  // skylights: a raised frame round a pane, on the front slope (dir -1) or the rear one
  const light = (x: number, d: number, w: number, l: number, dir: number, pane: Part) => {
    const k = Math.hypot(1, 1.35), G: Face = (u, v, q = 0) => L([x + u * -dir, YC + dir * (d - v / k - (q * 1.35) / k), slope(d) + (v * 1.35) / k - q / k])
    relief(green, G, rect(-w / 2, w / 2, -l / 2, l / 2), 0.1, 0.1); relief(pane, inset(G, -0.1), rect(-w / 2 + 0.1, w / 2 - 0.1, -l / 2 + 0.1, l / 2 - 0.1), 0.06)
  }
  light(-11.3, 3.75, 1.3, 1.1, -1, glass); light(12.65, 4.15, 0.85, 1, -1, glass)
  if (detail) for (const x of [13.2, 8.6, 4.75, -6, -10.5, -15]) light(x, 2, 0.6, 0.5, 1, white)

  // ---- clock tower of green copper on the front slope
  {
    const yf = -7.3, yb = -3.8, K = up(flat(0, yf, 1, 0)), body: UZ[] = [[8.2, 1.3], [8.75, 1.12], [9.5, 0.94], [10.4, 0.84], [11.7, 0.81]]
    for (let i = 0; i < body.length - 1; i++) {
      const [z, a] = body[i], [y, b] = body[i + 1], f = i ? 0 : 0.18, g = 0
      face(green, [[-a, yf - f, z], [a, yf - f, z], [b, yf - g, y], [-b, yf - g, y]], [0, -1, 0])
      for (const s of [-1, 1]) face(green, [[s * a, yf - f, z], [s * a, yb, z], [s * b, yb, y], [s * b, yf - g, y]], [s, 0, 0])
    }
    B(green, -1.4, 1.4, -7.7, -7.2, 8.16, 8.36, true) // flashing at its foot
    // swept gable roof
    const g: UZ[] = [[1.06, 11.62], [0.74, 11.88], [0.44, 12.32], [0.2, 12.78], [0, 13.1]], yo = yf - 0.22
    for (const s of [-1, 1]) {
      for (let i = 0; i < 4; i++) face(tile, [[s * g[i][0], yo, g[i][1]], [s * g[i][0], yb, g[i][1]], [s * g[i + 1][0], yb, g[i + 1][1]], [s * g[i + 1][0], yo, g[i + 1][1]]], [s, 0, 0.8])
      face(tile, [[s * 1.06, yo, 11.62], [s * 1.06, yb, 11.62], [s * 1.06, yb, 11.5], [s * 1.06, yo, 11.5]], [s, 0, 0])
      // front: convex pieces of the swept outline
      for (let i = 0; i < 4; i++) face(tile, [[0, yo, g[i][1]], [s * g[i][0], yo, g[i][1]], [s * g[i + 1][0], yo, g[i + 1][1]], ...(i < 3 ? [[0, yo, g[i + 1][1]] as V3] : [])], [0, -1, 0])
    }
    face(tile, [[-1.06, yo, 11.62], [1.06, yo, 11.62], [1.06, yo, 11.5], [-1.06, yo, 11.5]], [0, -1, 0])
    face(tile, [[-1.06, yo, 11.5], [1.06, yo, 11.5], [1.06, yb, 11.5], [-1.06, yb, 11.5]], [0, 0, -1])
    relief(white, inset(K, -0.22), [[-0.46, 11.8], [0.46, 11.8], [0.24, 12.25], [0, 12.6], [-0.24, 12.25]], 0.07)
    // the clock itself
    const n = detail ? 28 : 16, disc = (r: number): UZ[] => Array.from({ length: n }, (_, i) => [r * Math.cos((2 * Math.PI * i) / n), 10.85 + r * Math.sin((2 * Math.PI * i) / n)])
    relief(tile, K, disc(0.7), 0.05); relief(white, K, disc(0.64), 0.12)
    const D = inset(K, -0.12), hand = (deg: number, l: number, w: number) => { const a = (deg * Math.PI) / 180; stroke(tile, D, [-0.1 * Math.sin(a), 10.85 - 0.1 * Math.cos(a)], [l * Math.sin(a), 10.85 + l * Math.cos(a)], w, 0.07) }
    hand(305, 0.34, 0.09); hand(48, 0.5, 0.07)
    if (detail) for (let i = 0; i < 12; i++) { const a = (i * Math.PI) / 6; stroke(tile, D, [0.48 * Math.sin(a), 10.85 + 0.48 * Math.cos(a)], [0.58 * Math.sin(a), 10.85 + 0.58 * Math.cos(a)], 0.06, 0.065) }
  }

  // ---- brick gable towards the tracks
  {
    const GY = 3.65, G = flat(0, GY, -1, 0), H = 3.85, zs = 10.9
    const gw = [-2.12, -0.71, 0.71, 2.12].map((u) => win(u, 1.02, 9.15, 10.35))
    // only the part above the roof shows, so it starts inside the hall
    W(G, [-H, 0, H], (u) => zs - 0.1 + (H - Math.abs(u)) * 1.09, gw); for (const o of gw) bars(G, o, 2, 0, 3)
    for (const s of [-1, 1]) face(brick, [[s * H, GY, 7.9], [s * H, 1, 7.9], [s * H, 1, zs], [s * H, GY, zs]], [s, 0, 0])
    relief(white, up(G), [[-0.52, 11.95], [0.52, 11.95], [0, 12.75]], 0.07); relief(glass, inset(up(G), -0.07), [[-0.32, 12.05], [0.32, 12.05], [0, 12.54]], 0.06)
    relief(brick, up(G), rect(-2.75, 2.75, 10.45, 10.62), 0.08); relief(brick, up(G), rect(-2.75, 2.75, 8.92, 9.05), 0.08)
    gable(tile, { axis: 'y', at: 0, from: YC + 0.1, to: GY + 0.14, ridge: 15.2 + LIFT, half: 4.05, eaves: 10.82 + LIFT, t: 0.16 })
  }

  // ---- entrance block between the wings, its slab and the canopy
  {
    const FY = -12, PY = -12.5, f = flat(0, FY, 1, 0), pf = flat(0, PY, 1, 0), a = -3.45, b = 3.6
    const l = [-8, -6.2, -4.45].map((x) => win(x, 1.36, 1.05, 3.05)), r = [4.45, 6.2].map((x) => win(x, 1.36, 1.05, 3.05)), sd = door(8.05, 1.1, 3)
    W(f, [-10.2, a], () => 3.5, l); W(f, [b, 10.2], () => 3.5, [...r, sd]); for (const o of [...l, ...r]) bars(f, o)
    const G = inset(up(f), 0.32); relief(white, G, rect(7.66, 8.44, 2.3, 2.82), 0.07); relief(glass, inset(G, -0.07), rect(7.73, 8.37, 2.37, 2.75), 0.06); leaf(f, 8.05, 0.6, 0.35, 2.15, 0.32)
    const dx = [-1.76, 0, 1.74], ds = dx.map((x) => door(x, 1.16, 2.62))
    W(pf, [a, b], () => 3.5, ds); for (const x of dx) leaf(pf, x, 0.68, 0.32, 2.42, 0.32)
    for (const [x, s] of [[a, -1], [b, 1]]) face(brick, [[x, PY, -LIFT], [x, FY + 0.05, -LIFT], [x, FY + 0.05, 3.5], [x, PY, 3.5]], [s, 0, 0])
    if (detail) { for (const x of [-2.65, -0.88, 0.87, 2.62]) relief(brick, up(pf), rect(x - 0.18, x + 0.18, 0, 2.9), 0.1); relief(brick, up(pf), rect(a, b, 2.9, 3.1), 0.12) }
    // slab: a dark edge under a copper gutter
    B(tile, -9.9, 9.9, -13.25, -8.3, 3.42, 3.6, true); B(green, -9.9, 9.9, -13.35, -8.3, 3.6, 3.74, true)
    B(tile, -4.6, 4.6, -15.8, -13.25, 3.42, 3.6, true); B(green, -4.7, 4.7, -15.9, -13.35, 3.6, 3.74, true)
    B(tile, -9.7, 9.7, -13.1, -8.3, 3.7, 3.82); B(tile, -4.5, 4.5, -15.7, -13.1, 3.7, 3.82)
    if (detail) for (const x of [-2.2, 0, 2.2]) B(white, x - 0.45, x + 0.45, -14.6, -14.2, 3.28, 3.44, true)
    // the DB sign
    const S = (u0: number, u1: number, z0: number, z1: number, c: number): UZ[] => [[u0 + c, z0], [u1 - c, z0], [u1, z0 + c], [u1, z1 - c], [u1 - c, z1], [u0 + c, z1], [u0, z1 - c], [u0, z0 + c]]
    B(white, -0.18, 0.58, -15.6, -15.35, 3.74, 4.4)
    const Q = up(flat(0, -15.6, 1, 0))
    relief(red, Q, S(-0.3, 0.7, 3.8, 4.5, 0.1), 0.07); relief(white, inset(Q, -0.07), S(-0.23, 0.63, 3.87, 4.43, 0.06), 0.06)
    const q = inset(Q, -0.13), n = detail ? 7 : 4, w = 0.075
    relief(red, q, rect(-0.13, -0.05, 3.95, 4.35), 0.065); archBand(red, q, -0.05, 4.15, 0.2 - w, 0.2, 0.065, n, -90, 90)
    relief(red, q, rect(0.24, 0.32, 3.95, 4.35), 0.065); for (const z of [4.06, 4.24]) archBand(red, q, 0.36, z, 0.11 - w * 0.85, 0.11, 0.065, n, -90, 90)
    for (const z of [3.95, 4.12, 4.286]) relief(red, q, rect(0.31, 0.37, z, z + 0.064), 0.065)
  }

  // ---- platform side: glass canopy on steel trusses, and the restaurant's glass front
  {
    const y0 = REAR + 0.1, y1 = 17.25, a = -24.6, b = 24.4, z = (y: number) => 3.98 + ((y - y0) * 0.55) / (y1 - y0), t = 0.08
    for (const [h, n] of [[0, 1], [-t, -1]]) face(green, [[a, y0, z(y0) + h], [b, y0, z(y0) + h], [b, y1, z(y1) + h], [a, y1, z(y1) + h]], [0, 0, n])
    for (const [x, s] of [[a, -1], [b, 1]]) face(green, [[x, y0, z(y0)], [x, y1, z(y1)], [x, y1, z(y1) - t], [x, y0, z(y0) - t]], [s, 0, 0])
    // upstand of the flat roof under the canopy's inner edge
    B(tile, X0, X1, y0 - 0.25, y0 + 0.12, TOP + 0.1, 4.06)
    B(white, a - 0.05, b + 0.05, y1 - 0.05, y1 + 0.17, z(y1) - 0.17, z(y1) + 0.07, true)
    /** A steel tube, square in the low model's budget. */
    const tube = (part: Part, p: V3, q: V3, r: number) => {
      const d: V3 = [q[0] - p[0], q[1] - p[1], q[2] - p[2]], along = Math.abs(d[0]) > 0.5, m = detail && r > 0.07 ? 8 : 4
      const l = Math.hypot(...d), e = d.map((v) => v / l) as V3, k: V3 = along ? [0, 1, 0] : [1, 0, 0], w: V3 = [e[1] * k[2] - e[2] * k[1], e[2] * k[0] - e[0] * k[2], e[0] * k[1] - e[1] * k[0]]
      const at = (c: V3, i: number): V3 => { const g = ((i + 0.5) * 2 * Math.PI) / m; return [0, 1, 2].map((j) => c[j] + r * (k[j] * Math.cos(g) + w[j] * Math.sin(g))) as V3 }
      const mid: V3 = [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2, (p[2] + q[2]) / 2]
      for (let i = 0; i < m; i++) { const f = [at(p, i), at(p, i + 1), at(q, i + 1), at(q, i)], c = f.reduce<number[]>((s, v) => s.map((o, j) => o + v[j] / 4), [0, 0, 0]); face(part, f, [c[0] - mid[0], c[1] - mid[1], c[2] - mid[2]]) }
      const R = Array.from({ length: m }, (_, i) => i); face(part, R.map((i) => at(p, i)), e.map((v) => -v) as V3); face(part, R.map((i) => at(q, i)), e)
    }
    tube(white, [a, 16.6, 3.72], [b, 16.6, 3.72], 0.12)
    if (detail) { for (const y of [11.6, 13.2, 14.8, 16.4]) tube(tile, [a + 0.2, y, z(y) - t - 0.12], [b - 0.2, y, z(y) - t - 0.12], 0.1) }
    // glazing bars, and struts from the glass front
    for (let x = a + 1.2; x < b; x += detail ? 1.2 : 2.4) face(white, [[x - 0.05, y0, z(y0) + 0.07], [x + 0.05, y0, z(y0) + 0.07], [x + 0.05, y1 - 0.06, z(y1) + 0.065], [x - 0.05, y1 - 0.06, z(y1) + 0.065]], [0, 0, 1])
    for (const x of [-6.1, -10.8, -15.5]) tube(tile, [x, 13.6, 2.9], [x, 16.4, z(16.4) - t - 0.02], 0.09)
    for (const x of [21.6, 14.2, 6.66, 0.88, -22.6]) {
      tube(tile, [x, 11, 2.85], [x, 17, 3.66], 0.1)
      for (const y of [10.75, 11.45]) tube(tile, [x, y, -LIFT], [x, y, z(y) - t - 0.02], 0.09)
      if (!detail) continue
      tube(tile, [x, 11, 3.72], [x, 16.9, z(16.9) - t - 0.3], 0.06)
      for (let i = 0; i < 5; i++) { const y = 11.5 + i, lo = (v: number) => 2.85 + (v - 11) * 0.135, hi = (v: number) => z(v) - t - 0.24; tube(tile, [x, y, lo(y)], [x, y + 0.5, hi(y + 0.5)], 0.035); tube(tile, [x, y + 0.5, hi(y + 0.5)], [x, y + 1, lo(y + 1)], 0.035) }
      for (let i = 0; i < 3; i++) tube(tile, [x, i % 2 ? 11.45 : 10.75, 0.5 + i * 0.9], [x, i % 2 ? 10.75 : 11.45, 1.4 + i * 0.9], 0.035)
    }
    // glass front
    const gy = 13.6, plan: [number, number][] = [[-1.5, REAR], [-4.6, gy], [-17, gy], [-20.1, REAR]]
    for (let i = 0; i < 3; i++) {
      const [p, q] = [plan[i], plan[i + 1]], l = Math.hypot(q[0] - p[0], q[1] - p[1]), T: [number, number] = [(q[0] - p[0]) / l, (q[1] - p[1]) / l], G0 = flat(p[0], p[1], T[0], T[1]), G = up(G0)
      const top = (u: number) => z(p[1] + T[1] * u) - t - 0.03
      poly(glass, [G(0, -LIFT), G(l, -LIFT), G(l, top(l)), G(0, top(0))], [T[1], -T[0], 0])
      const n = Math.round(l / (detail ? 1.55 : 3.1)), tp = (u: number) => top(u) - 0.02
      for (let k = 0; k <= n; k++) { const u = Math.min(l - 0.07, Math.max(0.07, (l * k) / n)); relief(tile, G, rect(u - 0.07, u + 0.07, -LIFT, tp(u) - 0.02), 0.08) }
      for (const h of detail ? [0.12, 1.15, 2.2, 3.3] : [2.2]) relief(tile, G, rect(0, l, h - 0.06, h + 0.06), 0.065)
      if (i === 1) { relief(white, G, rect(1.6, 3.1, 2.15, 3.25), 0.14); relief(tile, G, rect(1.65, 3.05, 2.02, 2.1), 0.1) }
    }
  }

  return [
    { part: brick, material: finish('brick', 0x865a4f) },
    { part: tile, material: finish('roof-tile', 0x645e5c) },
    { part: white, material: finish('white-paint', 0xf3f1ea) },
    { part: glass, material: PALETTE.window },
    { part: green, material: finish('copper-green', 0x88b09f) },
    { part: red, material: finish('neon-db-red', 0xd2453f) },
  ]
}

if (import.meta.main) for (const detail of [false, true])
  await write('sylt-bahnhof-westerland', 'Bahnhof Westerland (Sylt)', detail, build(detail), { landmark: 'Bahnhof Westerland (Sylt)' })
