/**
 * Asbury United Methodist Church, 806 Clarendon Street at West Markham Avenue,
 * Durham, NC (Harry Barton of Greensboro, 1926), a contributing building of the
 * Trinity Historic District: procedural, CC0-1.0, no textures.
 *   bun generators/dur-asbury-methodist-church.ts
 *
 * Frame: x east, y north, away from Markham Avenue, z up, metres, turned 2.99
 * degrees; the origin is the area centroid of OSM way/75583900. Heights are written
 * above the entrance terrace and stored 3.65 m higher: the ground falls from the
 * street to the back of the lot, as the map's terrain and the photos both show.
 *
 * Identity: a dark red-brown brick front in the Tuscan manner: a stepped gable with
 * a Celtic cross, a corbelled row of little arches climbing under its coping, a rose
 * window in a brick wall studded with headers, three round arches striped in brick
 * and stone on stone columns; a green tile roof over tall round-headed windows; a
 * cross wing with parapet gables, and the flat-roofed school wing behind.
 *
 * Heights: no lidar covers Durham and none is published. All come from six photos
 * whose cameras were solved together (3 to 6 px) on the plan of the aerials, the
 * terrace floor as zero; about 0.15 m on the church, 0.3 m on the school wing. The
 * solved steps are 0.18 m high, which checks the scale.
 * - front: cross 12.35, gable shoulders 9.25, rose 7.65, glass of the arches 4.35
 * - nave eaves 6.1, ridge 10.5, side windows 0.85 to 4.65
 * - cross wing gable 11.05, shoulders 7.45; school wing 6.2 to 7.5
 * Estimated from the aerials: the tiled west end of the school wing (ridge 8.3),
 * the link behind the cross wing (5.2) and the chimney (10.6), 1 m.
 * Plan: the NC OneMap orthophotos of two years; the OSM outline has the right
 * shape but sits 1.2 m too far east at the nave.
 * Doubts: the west canopy's depth is a guess (one shaded photo); trees hide the west gable in every open photo, so it repeats the east
 * one; no photo shows the north side, which is plain. The lawn sign's place is good
 * to about 1 m.
 *
 * Night: the two frosted lanterns by the arches are neon-lantern, since photos show
 * their white glass by day. The windows and glazed doors glow.
 * Lettering goes beyond STYLE.md, "Famous signs", at the owner's wish: the lawn sign,
 * the board on the terrace and the cornerstone carry their real letters, detail
 * model only.
 * Left out: the banner and the changing lines of the notice board, brick joints,
 * basement vents, benches, planting.
 *
 * Sources
 * - OSM (ODbL): way/75583900
 * - Front (camera fit): Warren LeMay, CC0
 *   https://commons.wikimedia.org/wiki/File:Asbury_United_Methodist_Church,_Trinity_Heights,_Durham,_NC_(49129313638).jpg
 * - Rose window and arches from below: Warren LeMay, CC0
 *   https://commons.wikimedia.org/wiki/File:Asbury_United_Methodist_Church,_Trinity_Heights,_Durham,_NC_(49129804571).jpg
 * - East side of the nave (camera fit): Warren LeMay, CC0
 *   https://commons.wikimedia.org/wiki/File:Asbury_United_Methodist_Church,_Trinity_Heights,_Durham,_NC_(49129315068).jpg
 * - East side with the cross wing and the school wing (camera fit): Warren LeMay, CC0
 *   https://commons.wikimedia.org/wiki/File:Asbury_United_Methodist_Church,_Trinity_Heights,_Durham,_NC_(49129315658).jpg
 * - East side across the car park (camera fit): Warren LeMay, CC0
 *   https://commons.wikimedia.org/wiki/File:Asbury_United_Methodist_Church,_Trinity_Heights,_Durham,_NC_(49129309803).jpg
 * - From the south-east (camera fit): Warren LeMay, CC0
 *   https://commons.wikimedia.org/wiki/File:Asbury_United_Methodist_Church,_Trinity_Heights,_Durham,_NC_(49129311993).jpg
 * - From the south-west (camera fit): Ildar Sagdejev, CC BY-SA 4.0
 *   https://commons.wikimedia.org/wiki/File:2008-10-07_Asbury_United_Methodist_Church.jpg
 * - Lawn sign: Willthacheerleader18, CC BY-SA 4.0
 *   https://commons.wikimedia.org/wiki/File:Asbury_United_Methodists_Church,_Durham.jpg
 * - NC OneMap orthophotos, Orthoimagery_Latest and Orthoimagery_2016_2019: NC OneMap terms: free and unrestricted use
 *   https://services.nconemap.gov/secure/rest/services/Imagery/Orthoimagery_Latest/ImageServer
 *   https://services.nconemap.gov/secure/rest/services/Imagery/Orthoimagery_2016_2019/ImageServer
 * - Trinity Historic District nomination (National Register, 1986): public record, cited for facts
 *   https://files.nc.gov/ncdcr/nr/DH0927.pdf
 * - Open Durham: Asbury United Methodist: cited for facts
 *   https://www.opendurham.org/buildings/asbury-united-methodist
 */
import { finish, PALETTE, windowVariant } from './palette'
import type { V3 } from './mesh'
import type { Pt } from './lettering'
import { arc, beam, block, box, disc, emit, gabled, pane, poly, reveal, sheet, Sunk, surround, undersides, Wall, type Open, type P2 } from './dur-duke-memorial-church'
import { ink } from './dur-immaculate-conception'
import { rear, roman, run } from './dur-watts-street-church'

const G = -3.65, LOW = G
const UP: V3 = [0, 0, 1]
/** Axis, front of the gabled centre, nave front, nave half width; ridge, eave line; the cross wing. */
const A = -4.47, YF = -30.26, YW = -29.93, NH = 7.5, RN = 10.5, EH = 7.9, EN = 6.12
const TW = -14.5, TE = 5.77, TY = 0.2, TH = 7, RT = 10.55

function build(D: boolean) {
  undersides(D)
  const part = () => new Sunk(G)
  const brick = part(), cream = part(), tile = part(), clear = part(), pale = part(), roof = part(), glow = part()
  const white = D ? part() : cream, dark = D ? part() : brick, iron = D ? part() : clear, red = D ? part() : brick
  const n = D ? 12 : 8

  // ------------------------------------------------------------ the front
  const F = new Wall([A - 4.5, YF], [A + 4.5, YF]), M = 4.5, IN = -0.42
  const arches: Open[] = [-2.32, 0, 2.32].map((x) => ({ u: M + x, hw: 0.95, z0: 0, zs: 3.65, rise: 0.95, n: D ? 14 : 8 }))
  const line: P2[] = [[0, 9.05], [0.95, 9.05], [3.85, 10.7], [5.15, 10.7], [8.05, 9.05], [9, 9.05]], back = -0.45, PR = D ? 0.1 : 0.16
  sheet(brick, F, 0, 9, LOW, line, D ? arches : [])
  sheet(brick, F, 0, 9, 6.0, line, [], back, true)
  for (const [u, s] of [[0, -1], [9, 1]]) {
    poly(brick, [F.at(u, LOW, PR), F.at(u, 9.05, PR), F.at(u, 9.05, back), F.at(u, LOW, back)], F.dir(s, 0))
    block(cream, F, Math.min(u + s * 0.12, u - s), Math.max(u + s * 0.12, u - s), 9.03, 9.24, back - 0.08, 0.2)
    rear(cream, F, Math.min(u + s * 0.12, u - s), Math.max(u + s * 0.12, u - s), 9.03, 9.24, back - 0.08)
    beam(cream, F.at(M + s * 3.55, 9.03, 0.2), F.at(M + s * 0.6, 10.71, 0.2), [0, 1, 0], 0.73, 0.2, false)
    if (D) { block(dark, F, Math.min(u, u - s * 0.95), Math.max(u, u - s * 0.95), 8.86, 9.03, PR, 0.16); beam(dark, F.at(M + s * 3.55, 8.86, 0.16), F.at(M + s * 0.6, 10.54, 0.16), [0, 1, 0], 0.06, 0.17, false) }
  }
  block(brick, F, M - 0.5, M + 0.5, 10.55, 11.12, back, 0.12, 0, false); block(cream, F, M - 0.68, M + 0.68, 10.7, 11.3, back - 0.08, -0.06)
  block(cream, F, M - 0.62, M + 0.62, 11.1, 11.3, back - 0.08, 0.2); block(cream, F, M - 0.34, M + 0.34, 11.3, 11.44, back + 0.05, -0.02)
  rear(cream, F, M - 0.68, M + 0.68, 10.7, 11.3, back - 0.08); rear(cream, F, M - 0.34, M + 0.34, 11.3, 11.44, back + 0.05)
  // the Celtic cross
  { const c = 11.88, o = -0.18, t = 0.07, r = D ? 0.27 : 0.25, q = D ? 0.09 : 0.12, k = D ? 16 : 10, B = new Wall([A + 4.5, YF - o], [A - 4.5, YF - o])
    block(cream, F, M - 0.075, M + 0.075, 11.44, 12.3, o - t, o + t); block(cream, F, M - 0.4, M + 0.4, c - 0.075, c + 0.075, o - t, o + t)
    rear(cream, F, M - 0.075, M + 0.075, 11.44, 12.3, o - t); rear(cream, F, M - 0.4, M + 0.4, c - 0.075, c + 0.075, o - t)
    arc(cream, F, M, c, r, q, o + t * 0.8, k); arc(cream, B, M, c, r, q, t * 0.8, k)
    if (D) for (let i = 0; i < k; i++) for (const [R, s] of [[r + q, 1], [r, -1]]) {
      const P = (j: number, d: number) => F.at(M + R * Math.cos((2 * Math.PI * j) / k), c + R * Math.sin((2 * Math.PI * j) / k), o + d), a = (2 * Math.PI * (i + 0.5)) / k
      poly(cream, [P(i, -t * 0.8), P(i + 1, -t * 0.8), P(i + 1, t * 0.8), P(i, t * 0.8)], F.dir(s * Math.cos(a), s * Math.sin(a)))
    }
  }
  // the rose, twelve petals in a brick ring
  const RZ = 7.62
  disc(pale, F, M, RZ, 0.93, 0.05, D ? 24 : 14)
  arc(dark, F, M, RZ, 0.93, 0.42, 0.1, D ? 24 : 14)
  if (D) {
    arc(brick, F, M, RZ, 1.09, 0.08, 0.12, 24)
    const pt = (r: number, k: number): Pt => [r * Math.cos((Math.PI * k) / 6), r * Math.sin((Math.PI * k) / 6)]
    arc(white, F, M, RZ, 0.16, 0.06, 0.07, 12); arc(white, F, M, RZ, 0.88, 0.05, 0.07, 24)
    ink(white, F, Array.from({ length: 12 }, (_, k) => [pt(0.2, k), pt(0.68, k)]), M, RZ, 1, 0.045, 0.07)
    ink(white, F, Array.from({ length: 12 }, (_, k) => [pt(0.68, k), pt(0.82, k + 0.25), pt(0.86, k + 0.5), pt(0.82, k + 0.75), pt(0.68, k + 1)]), M, RZ, 1, 0.045, 0.072)
  } else ink(cream, F, [0, 1, 2].map((k): Pt[] => { const a = (Math.PI * k) / 3 + Math.PI / 6; return [[-0.9 * Math.cos(a), -0.9 * Math.sin(a)], [0.9 * Math.cos(a), 0.9 * Math.sin(a)]] }), M, RZ, 1, 0.12, 0.08)
  // little arches climbing under the coping, and the headers that stud the wall
  const climb = (d: number) => 10.25 - Math.abs(d) * 0.555
  { // the piers and the corbelled row stand proud of the panel: a strip whose foot is the arches' line
    const c = D ? 8 : 4, sp = 3.45 / (c + 0.5), hw = sp * (D ? 0.34 : 0.32), k = D ? 6 : 4, foot: P2[] = []
    for (let i = -c; i <= c; i++) {
      const d = i * sp, z = climb(d) - hw
      foot.push([M + d - hw, z - 0.34])
      for (let q = 0; q <= k; q++) foot.push([M + d - hw * Math.cos((Math.PI * q) / k), z + hw * Math.sin((Math.PI * q) / k)])
      foot.push([M + d + hw, z - 0.34])
      if (D) pane(dark, F, { u: M + d, hw, z0: z - 0.34, zs: z, rise: hw, n: 6 }, 0.012)
      if (D) block(cream, F, M + d - 0.045, M + d + 0.045, z - 0.16, z - 0.07, 0, 0.03, 0, false)
    }
    const top = (u: number) => { const e = line.findIndex(([x]) => x >= u), [p, q] = [line[Math.max(0, e - 1)], line[e]]; return q[0] === p[0] ? q[1] : p[1] + ((q[1] - p[1]) * (u - p[0])) / (q[0] - p[0]) }
    for (let i = 0; i + 1 < foot.length; i++) {
      const [a, b] = [foot[i], foot[i + 1]], up = Math.abs(a[0] - b[0]) < 1e-6
      if (!up) for (const [u, v] of [line.find(([x]) => x > a[0] + 1e-6 && x < b[0] - 1e-6)].flatMap((m): P2[] => (m ? [[a[0], m[0]], [m[0], b[0]]] : [[a[0], b[0]]]))) {
        const z = (x: number) => a[1] + ((b[1] - a[1]) * (x - a[0])) / (b[0] - a[0])
        poly(brick, [F.at(u, z(u), PR), F.at(v, z(v), PR), F.at(v, top(v), PR), F.at(u, top(u), PR)], F.n)
      }
      const right = up && b[1] > a[1]
      poly(brick, [F.at(...a), F.at(...b), F.at(...b, PR), F.at(...a, PR)], up ? F.dir(right ? 1 : -1, 0) : [0, 0, -1])
    }
    for (const [a, b, s] of [[0, foot[0][0], 1], [foot[foot.length - 1][0], 9, -1]] as [number, number, number][]) {
      const e = s > 0 ? b : a, zf = foot[0][1], g = line.filter(([x]) => x > a && x < b)
      poly(brick, [F.at(a, LOW, PR), F.at(b, LOW, PR), F.at(b, top(b), PR), ...[...g].reverse().map((q) => F.at(...q, PR)), F.at(a, top(a), PR)], F.n)
      poly(brick, [F.at(e, LOW), F.at(e, zf), F.at(e, zf, PR), F.at(e, LOW, PR)], F.dir(s, 0))
    }
    block(brick, F, foot[0][0], foot[foot.length - 1][0], 5.56, 6.0, 0, PR, 0, true)
  }
  if (D) {
    for (let i = -7; i <= 7; i++) for (let j = 0; j < 11; j++) {
      const d = i * 0.46 + (j % 2 ? 0.23 : 0), z = 6.2 + j * 0.31
      if (Math.abs(d) > 3.3 || Math.hypot(d, z - RZ) < 1.45 || z > climb(d) - 0.7) continue
      pane(dark, F, { u: M + d, hw: 0.075, z0: z, zs: z + 0.09 }, 0.02)
    }
    block(dark, F, M - 3.45, M + 3.45, 5.9, 6.03, 0, 0.13); block(dark, F, M - 3.45, M + 3.45, 5.42, 5.57, 0, 0.13)
    for (let k = 0; k < 22; k++) block(cream, F, M - 3.5 + k * 0.327, M - 3.5 + k * 0.327 + 0.19, 5.2, 5.4, 0, 0.09)
    block(cream, F, M - 3.55, M + 3.55, 5.36, 5.42, 0, 0.1, 0, false)
  } else {
    block(cream, F, M - 3.55, M + 3.55, 5.18, 5.42, 0, 0.08)
  }
  // three arches: striped rings on stone columns, glazed doors and fanlights set back
  arches.forEach((o) => {
    const V = D ? 11 : 7
    for (let k = 0; k < V; k += 2) arc(cream, F, o.u, o.zs, 0.95, D ? 0.36 : 0.32, 0.05, D ? 2 : 1, (180 * k) / V, (180 * (k + 1)) / V)
    if (D) {
      for (let k = 1; k < 11; k += 2) arc(red, F, o.u, o.zs, 0.95, 0.36, 0.045, 2, (180 * k) / 11, (180 * (k + 1)) / 11)
      reveal(brick, F, o, 0.045, IN); pane(brick, F, o, IN)
      const g: Open = { u: o.u, hw: 0.76, z0: 2.36, zs: 3.6, rise: 0.76, n: 12 }
      pane(white, F, { ...g, z0: 0, hw: 0.82, rise: 0.82 }, IN + 0.03); pane(pale, F, g, IN + 0.05)
      ink(white, F, [[[0, 2.36], [0, 3.6]], [[-0.76, 3.28], [0.76, 3.28]]], o.u, 0, 1, 0.05, IN + 0.07)
      for (const s of [-1, 1]) arc(white, F, o.u + s * 0.38, 3.55, 0.33, 0.05, IN + 0.07, 8, 0, 180)
      arc(white, F, o.u, 4.06, 0.22, 0.05, IN + 0.075, 12)
      block(cream, F, o.u - 0.82, o.u + 0.82, 2.16, 2.34, IN, IN + 0.12)
      for (const s of [-1, 1]) { pane(clear, F, { u: o.u + s * 0.37, hw: 0.27, z0: 0.22, zs: 2.02 }, IN + 0.05); block(iron, F, o.u + s * 0.07 - 0.015, o.u + s * 0.07 + 0.015, 0.9, 1.25, IN, IN + 0.1) }
    } else {
      pane(pale, F, { ...o, hw: 0.82, z0: 2.3, rise: 0.82 }, 0.04); pane(clear, F, { u: o.u, hw: 0.78, z0: 0.05, zs: 2.1 }, 0.04)
    }
  })
  for (const x of [-3.42, -1.16, 1.16, 3.42]) {
    const c = F.at(M + x, 0, D ? -0.02 : 0.02), k = D ? 10 : 6, r = (z: number, q: number): V3[] => Array.from({ length: k }, (_, i) => [c[0] + q * Math.cos((2 * Math.PI * i) / k), c[1] + q * Math.sin((2 * Math.PI * i) / k), z])
    cream.loft(D ? [r(0, 0.24), r(0.1, 0.24), r(0.16, 0.18), r(3.1, 0.17), r(3.14, 0.21), r(3.46, 0.24)] : [r(0, 0.2), r(3.4, 0.2)])
    block(cream, F, M + x - 0.24, M + x + 0.24, 3.42, 3.7, D ? -0.25 : 0, D ? 0.24 : 0.22)
  }
  /** A frosted lantern under a pointed green cap. */
  for (const s of [-1, 1]) {
    const u = M + s * 4.05, c = F.at(u, 0, D ? 0.4 : 0.33), k = 6, r = (z: number, q: number): V3[] => Array.from({ length: k }, (_, i) => [c[0] + q * Math.cos((Math.PI * i) / 3), c[1] + q * Math.sin((Math.PI * i) / 3), z]), b = D ? 0.15 : 0.2
    glow.loft([r(1.68, b), r(2.14, b)]); glow.cap(r(1.68, b), false)
    tile.loft([r(2.14, b + 0.03), r(2.6, 0.015)]); if (!D) continue
    tile.cap(r(2.14, b + 0.03), false)
    iron.loft([r(1.63, b + 0.02), r(1.7, b + 0.02)]); iron.cap(r(1.63, b + 0.02), false)
    for (const q of r(1.7, b + 0.005)) box(iron, q[0] - 0.012, q[0] + 0.012, q[1] - 0.012, q[1] + 0.012, 1.7, 2.14, false)
    block(iron, F, u - 0.02, u + 0.02, 2.0, 2.05, PR, 0.28)
  }

  // ------------------------------------------------------------ the terrace and its two flights
  { const y0 = -33.54, xl = A - 4.6, xr = A + 4.65, T = new Wall([xl, y0], [xr, y0])
    box(red, xl, xr, y0, YF, LOW, -0.12, false); box(cream, xl - 0.06, xr + 0.06, y0 - 0.06, YF, -0.13, 0.02, true, D)
    for (const [s, x0, k, h] of [[-1, xl, 10, 1.85], [1, xr, 8, 1.42]]) {
      const m = D ? k : Math.ceil(k / 2), st = h / m, tr = (0.31 * (k - 1)) / (m - 1)
      for (let i = 1; i < m; i++) {
        const z = -i * st, a = x0 + s * (i > 1 ? (i - 1) * tr : 0.07), b = x0 + s * i * tr, Y1 = YW
        poly(cream, [[a, y0 + 0.1, z], [b, y0 + 0.1, z], [b, Y1, z], [a, Y1, z]], UP); poly(cream, [[a, y0 + 0.1, z], [a, Y1, z], [a, Y1, z + st], [a, y0 + 0.1, z + st]], [s, 0, 0])
        poly(cream, [[a, y0 + 0.1, z - 0.22], [b, y0 + 0.1, z - 0.22], [b, y0 + 0.1, z], [a, y0 + 0.1, z]], [0, -1, 0]); poly(red, [[a, y0 + 0.1, LOW], [b, y0 + 0.1, LOW], [b, y0 + 0.1, z - 0.22], [a, y0 + 0.1, z - 0.22]], [0, -1, 0])
        if (i === m - 1) poly(cream, [[b, y0 + 0.1, LOW], [b, Y1, LOW], [b, Y1, z], [b, y0 + 0.1, z]], [s, 0, 0])
      }
      if (D) { // iron rail down the flight
        const p0: V3 = [x0, y0 + 0.2, 1.0], p1: V3 = [x0 + s * 0.31 * (k - 1), y0 + 0.2, 1.0 - h + 0.1]
        beam(iron, p0, p1, [0, 1, 0], 0.045, 0.05)
        for (let i = 0; i <= 8; i++) { const t = i / 8, x = p0[0] + (p1[0] - p0[0]) * t, z = p0[2] + (p1[2] - p0[2]) * t; box(iron, x - 0.014, x + 0.014, y0 + 0.21, y0 + 0.238, z - 1.0, z, false) }
      }
    }
    if (D) {
      block(iron, T, 0, T.len, 0.96, 1.01, -0.16, -0.11); rear(iron, T, 0, T.len, 0.96, 1.01, -0.16); block(iron, T, 0, T.len, 0.1, 0.13, -0.15, -0.12)
      for (let i = 0; i <= 30; i++) { const u = (T.len * i) / 30; block(iron, T, u - 0.012, u + 0.012, 0, 0.98, -0.15, -0.125, 0, false); rear(iron, T, u - 0.012, u + 0.012, 0, 0.98, -0.15) }
      const u = -5.4 - xl // the notice board
      block(white, T, u - 0.7, u + 0.7, -1.42, -0.32, 0, 0.1); pane(iron, T, { u, hw: 0.63, z0: -0.56, zs: -0.38 }, 0.105); pane(cream, T, { u, hw: 0.61, z0: -1.34, zs: -0.62 }, 0.105)
      roman(white, T, 'ASBURY METHODIST CHURCH', u, -0.51, 0.065, 0.013, 0.11, false, 0.2)
    }
  }

  // ------------------------------------------------------------ the nave
  const at = (d: number) => RN - (Math.abs(d) * (RN - EN)) / EH - 0.01
  gabled(tile, 'y', A, YW - 0.12, TY, RN, [EH, EN], [EH, EN], D ? 0 : 0.2, 0.45)
  for (const s of [-1, 1]) {
    poly(tile, [[A + s * 4.4, YW - 0.12, at(4.4)], [A + s * EH, YW - 0.12, EN], [A + s * EH, YW - 0.12, EN - (D ? 0.14 : 0.2)], [A + s * 4.4, YW - 0.12, at(4.4) - (D ? 0.14 : 0.2)]], [0, -1, 0])
    if (D) poly(white, [[A + s * (NH - 0.05), YW - 0.12, EN - 0.01], [A + s * EH, YW - 0.12, EN - 0.01], [A + s * EH, TY - TH, EN - 0.01], [A + s * (NH - 0.05), TY - TH, EN - 0.01]], [0, 0, -1])
  }
  for (const s of [-1, 1]) {
    const f = s < 0 ? new Wall([A - NH, YW], [A - 4.5, YW]) : new Wall([A + 4.5, YW], [A + NH, YW]), d0 = s < 0 ? NH : 4.5, d1 = s < 0 ? 4.5 : NH
    sheet(brick, f, 0, 3, LOW, [[0, at(d0)], [3, at(d1)]])
    if (D) for (let k = 0; k < 5; k++) { // five stepped arches over a sunk panel
      const d = 4.75 + k * 0.43, u = s < 0 ? NH - d : d - 4.5
      pane(dark, f, { u, hw: 0.15, z0: at(d) - 1.05, zs: at(d) - 0.68, rise: 0.15, n: 6 }, 0.015)
    }
    block(cream, f, s < 0 ? -0.06 : 0, s < 0 ? 3 : 3.06, -0.62, -0.26, 0, 0.06)
    const w = run(A + s * NH, s, YW, TY - TH), U = (y: number) => (s > 0 ? y - YW : TY - TH - y), ys = [0, 1, 2, 3, 4, 5].map((i) => -27.75 + 3.78 * i)
    const os = ys.map((y): Open => ({ u: U(y), hw: 0.76, z0: 0.9, zs: 3.88, rise: 0.76, n }))
    sheet(brick, w, 0, w.len, LOW, EN + 0.1, D ? os : [])
    block(cream, w, -0.06, w.len, -0.62, -0.26, 0, 0.06)
    for (const o of os) {
      if (D) {
        reveal(brick, w, o, 0, -0.18); pane(white, w, o, -0.18); pane(pale, w, { ...o, hw: 0.7, z0: 0.96, rise: 0.7 }, -0.16)
        ink(white, w, [[[0, 0.96], [0, 3.88]], [[-0.7, 1.62], [0.7, 1.62]], [[-0.7, 3.42], [0.7, 3.42]]], o.u, 0, 1, 0.05, -0.14)
        for (const t of [-1, 1]) arc(white, w, o.u + t * 0.35, 3.8, 0.31, 0.05, -0.14, 8, 0, 180)
        arc(white, w, o.u, 4.33, 0.2, 0.05, -0.135, 12); arc(dark, w, o.u, o.zs, 0.76, 0.34, 0.02, 12, 0, 180)
      } else { pane(pale, w, o, 0.04); ink(cream, w, [[[0, 0.9], [0, 4.6]], [[-0.76, 3.6], [0.76, 3.6]]], o.u, 0, 1, 0.09, 0.06) }
      block(cream, w, o.u - 0.9, o.u + 0.9, 0.74, 0.9, 0, D ? 0.1 : 0.08)
      block(cream, w, o.u - 0.11, o.u + 0.11, 4.68, 5.12, 0, 0.07, 0, false)
      for (const t of [-1, 1]) block(cream, w, o.u + t * 0.94 - 0.18, o.u + t * 0.94 + 0.18, 3.56, 3.86, 0, 0.05, 0, false)
    }
    if (D) {
      for (const y of [-29.6, ...ys.slice(0, 5).map((y) => y + 1.89), -7.1]) block(brick, w, U(y) - 0.3, U(y) + 0.3, -0.26, EN - 0.1, 0, 0.09, 0, false)
      for (let k = 0; k < 24; k++) block(white, w, 0.25 + k * 0.96, 0.37 + k * 0.96, EN - 0.17, EN - 0.02, 0, 0.36)
      block(white, w, 0, w.len, EN - 0.08, EN + 0.06, 0.4, 0.5)
      for (const y of [-25.86, -14.52]) { block(white, w, U(y) - 0.05, U(y) + 0.05, LOW, EN - 0.45, 0.09, 0.19, 0, false); beam(white, w.at(U(y) - 0.05, EN - 0.5, 0.1), w.at(U(y) - 0.05, EN - 0.08, 0.42), [w.d[0], w.d[1], 0], 0.1, 0.1) }
    }
  }
  if (D) { // the cornerstone at the south-east corner
    const e = new Wall([A + NH, YW], [A + NH, YW + 2]), f = new Wall([A + 4.5, YW], [A + NH, YW])
    block(cream, e, 0, 0.5, -0.26, 0.2, 0, 0.07); block(cream, f, 2.35, 3.07, -0.26, 0.2, 0, 0.07)
    roman(iron, f, 'ERECTED', 2.7, 0.04, 0.075, 0.013, 0.075, false); roman(iron, f, 'MCMXXVI', 2.7, -0.12, 0.09, 0.015, 0.075, false)
  }

  // ------------------------------------------------------------ the cross wing
  gabled(tile, 'x', TY, TW + 0.4, TE - 0.4, RT, [TH + 0.25, EN + 0.15], [TH + 0.25, EN + 0.15], 0.2, 0.3)
  /** A tall sash under a blind stone lunette. */
  const lunette = (w: Wall, u: number) => {
    pane(white, w, { u, hw: 0.48, z0: 3.38, zs: 5.2 }, 0.04); pane(clear, w, { u, hw: D ? 0.38 : 0.4, z0: 3.48, zs: 5.1 }, 0.06)
    pane(cream, w, { u, hw: 0.52, z0: 5.2, zs: 5.22, rise: 0.52, n: D ? 10 : 6 }, 0.05)
    block(cream, w, u - 0.78, u + 0.78, 5.08, 5.27, 0, 0.06, 0, false)
    if (!D) return
    poly(dark, [w.at(u - 0.14, 5.48, 0.06), w.at(u, 5.34, 0.06), w.at(u + 0.14, 5.48, 0.06), w.at(u, 5.62, 0.06)], w.n)
    arc(dark, w, u, 5.22, 0.52, 0.26, 0.02, 10, 0, 180); block(cream, w, u - 0.07, u + 0.07, 5.8, 6.12, 0, 0.06, 0, false)
    block(white, w, u - 0.38, u + 0.38, 4.27, 4.33, 0.06, 0.08, 0, false); block(cream, w, u - 0.55, u + 0.55, 3.26, 3.38, 0, 0.1)
  }
  /** A plain sash in a white frame. */
  const sash = (w: Wall, u: number, z0: number, z1: number, hw: number, k = 1) => {
    pane(white, w, { u, hw: hw + 0.08, z0: z0 - 0.06, zs: z1 + 0.08 }, 0.04)
    for (let i = 0; i < k; i++) { const c = (2 * hw) / k; pane(clear, w, { u: u - hw + c * (i + 0.5), hw: c / 2 - 0.05, z0, zs: z1 }, 0.06) }
    if (D) { block(white, w, u - hw, u + hw, (z0 + z1) / 2 - 0.03, (z0 + z1) / 2 + 0.03, 0.06, 0.09, 0, false); block(cream, w, u - hw - 0.14, u + hw + 0.14, z0 - 0.16, z0 - 0.06, 0, 0.1) }
  }
  for (const [s, x] of [[1, TE], [-1, TW]]) {
    const w = run(x, s, TY - TH, TY + TH), top: P2[] = [[0, 7.24], [0.6, 7.24], [TH, 10.85], [2 * TH - 0.6, 7.24], [2 * TH, 7.24]], inward: V3 = [-s, 0, 0]
    sheet(brick, w, 0, 2 * TH, LOW, top); sheet(brick, w, 0, 2 * TH, 5.9, top, [], -0.4, true)
    for (const [u, t] of [[0, 1], [2 * TH, -1]]) {
      beam(cream, w.at(u + t * 0.6, 7.24, 0.08), w.at(TH, 10.85, 0.08), inward, 0.56, 0.2, false)
      block(cream, w, Math.min(u - t * 0.08, u + t * 0.7), Math.max(u - t * 0.08, u + t * 0.7), 7.22, 7.44, -0.48, 0.09); rear(cream, w, Math.min(u - t * 0.08, u + t * 0.7), Math.max(u - t * 0.08, u + t * 0.7), 7.22, 7.44, -0.48)
      poly(brick, [w.at(u, LOW), w.at(u, 7.24), w.at(u, 7.24, -0.4), w.at(u, LOW, -0.4)], w.dir(-t, 0))
    }
    for (const d of [-5.6, -2.8, 0, 2.8, 5.6]) { lunette(w, TH + d); sash(w, TH + d, -0.05, 1.85, 0.4); if (D) for (let k = -2; k <= 2; k++) block(dark, w, TH + d + k * 0.15 - 0.03, TH + d + k * 0.15 + 0.03, 2.2, 3.05, 0, 0.03, 0, false) }
    for (const t of [-1, 1]) pane(white, w, { u: TH + t * 0.35, hw: 0.23, z0: 7.3, zs: 8.35, rise: 0.23, n: 6 }, 0.05)
    block(cream, w, TH - 0.7, TH + 0.7, 7.12, 7.26, 0, 0.09); if (D) { arc(cream, w, TH, 8.25, 0.5, 0.14, 0.06, 10, 0, 180); for (const t of [-1, 1]) block(cream, w, TH + t * 0.72 - 0.13, TH + t * 0.72 + 0.13, 8.1, 8.24, 0, 0.06, 0, false) }
    block(cream, w, 0, 2 * TH, -0.9, -0.55, 0, 0.06)
    if (s > 0) for (const [y, hw] of [[-5.4, 0.5], [-3, 0.45], [0.2, 0.45], [3, 0.45], [5.4, 0.48]]) pane(clear, w, { u: y + TH - TY, hw, z0: y === 5.4 ? -2.75 : -2.4, zs: -1.45 }, 0.04)
    // the street-side return: a window over the ramp's glazed doors to the east, two over a basement entry to the west
    const [a, b] = s > 0 ? [A + NH, TE] : [TW, A - NH], r = new Wall([a, TY - TH], [b, TY - TH]), m = r.len / 2
    sheet(brick, r, 0, r.len, LOW, 6.3); sash(r, m, 3.75, 5.3, 0.42); block(cream, r, 0, r.len, -0.9, -0.55, 0, 0.06)
    if (s < 0) {
      sash(r, m, 0, 1.75, 0.45); pane(clear, r, { u: m, hw: 0.5, z0: -2.6, zs: -0.9 }, 0.05)
      block(roof, r, -0.3, r.len, -0.6, -0.42, 0, 3, 0.05, true); block(cream, r, -0.35, r.len, -0.72, -0.58, 2.95, 3.05, 0, true); rear(cream, r, -0.35, r.len, -0.72, -0.6, 2.95)
      for (const u of [-0.2, 1.2, 2.4]) block(cream, r, u - 0.05, u + 0.05, LOW, -0.6, 2.85, 2.95, 0, false), rear(cream, r, u - 0.05, u + 0.05, LOW, -0.6, 2.85)
      continue
    }
    pane(clear, r, { u: m, hw: 0.8, z0: -0.35, zs: 2.0 }, 0.05)
    block(roof, r, 0, r.len, 2.3, 2.5, 0, 1.5, 0.08, true); if (D) { surround(white, r, { u: m, hw: 0.8, z0: -0.35, zs: 2.0 }, 0.08, 0.08, -0.35, false); block(white, r, m - 0.03, m + 0.03, -0.35, 2, 0.05, 0.09, 0, false); for (const u of [0.1, r.len - 0.1]) block(iron, r, u - 0.04, u + 0.04, LOW, 2.3, 1.38, 1.46, 0, false) }
  }
  sheet(brick, new Wall([TE, TY + TH], [TW, TY + TH]), 0, TE - TW, LOW, 6.3)
  { // the ramp up the east side to that entrance
    const x0 = A + NH, x1 = x0 + 1.7, y0 = -14.6, y1 = TY - TH - 1.5, z0 = -1.78, z1 = -0.4, y2 = TY - TH
    poly(roof, [[x0, y0, z0], [x1, y0, z0], [x1, y1, z1], [x0, y1, z1]], UP); poly(roof, [[x0, y1, z1], [TE, y1, z1], [TE, y2, z1], [x0, y2, z1]], UP)
    poly(brick, [[x1, y0, LOW], [x1, y1, LOW], [x1, y1, z1], [x1, y0, z0]], [1, 0, 0]); poly(brick, [[TE, y1, LOW], [TE, y2, LOW], [TE, y2, z1], [TE, y1, z1]], [1, 0, 0]); poly(brick, [[x1, y1, LOW], [TE, y1, LOW], [TE, y1, z1], [x1, y1, z1]], [0, -1, 0]); poly(brick, [[x0, y0, LOW], [x1, y0, LOW], [x1, y0, z0], [x0, y0, z0]], [0, -1, 0])
    if (D) beam(iron, [x1 - 0.06, y0, z0 + 0.95], [x1 - 0.06, y1, z1 + 0.95], [1, 0, 0], 0.04, 0.05)
    if (D) for (let i = 0; i <= 12; i++) { const t = i / 12, y = y0 + (y1 - y0) * t, z = z0 + (z1 - z0) * t; box(iron, x1 - 0.055, x1 - 0.03, y - 0.012, y + 0.012, z, z + 0.95, false) }
  }
  box(brick, -10.5, -9.35, 5.5, 6.6, 6, 10.4, false); box(cream, -10.58, -9.27, 5.42, 6.68, 10.4, 10.6, true, D)

  // ------------------------------------------------------------ the school wing
  const YS = 5.6, YN = 22.4, XE = 19.4, XW = -14.9, YC = 10.6, XC = 8
  box(brick, -14.2, -6.2, TY + TH - 0.1, YC + 0.1, LOW, 5.0, false); box(roof, -14.3, -6.1, TY + TH - 0.1, YC + 0.1, 5.0, 5.2)
  const deck = (x0: number, x1: number, y0: number, y1: number) => poly(roof, [[x0, y0, 5.95], [x1, y0, 5.95], [x1, y1, 5.95], [x0, y1, 5.95]], UP)
  deck(-7, XE, YC, YN); deck(XC, XE, YS, YC)
  const E = new Wall([XE, YS], [XE, YN]), Sx = new Wall([XC, YS], [XE, YS]), C = new Wall([-7, YC], [XC, YC]), Wr = new Wall([XC, YC], [XC, YS]), N = new Wall([XE, YN], [-7, YN])
  const m = 6.3
  for (const [w, z] of [[E, 6.05], [Sx, 6.45], [C, 6.05], [Wr, 6.05], [N, 6.05]] as [Wall, number][]) {
    sheet(brick, w, 0, w.len, LOW, z)
    const out = w === Sx ? 0.08 : 0.1
    block(w === Sx ? cream : white, w, 0, w.len, z - 0.04, z + 0.12, -0.3, out)
    sheet(brick, w, 0, w.len, 5.9, z, [], -0.28, true); rear(w === Sx ? cream : white, w, 0, w.len, z - 0.04, z + 0.12, -0.3)
  }
  // the little stepped gable over the south front, and the parapet turned round the corner
  { const g: P2[] = [[m - 1.35, 6.85], [m - 0.9, 6.85], [m, 7.4], [m + 0.9, 6.85], [m + 1.35, 6.85]]
    sheet(brick, Sx, m - 1.35, m + 1.35, 6.4, g, [], 0.03); sheet(brick, Sx, m - 1.35, m + 1.35, 6.4, g, [], -0.32, true)
    for (let i = 0; i < 4; i++) beam(cream, Sx.at(...g[i], 0.09), Sx.at(...g[i + 1], 0.09), [0, 1, 0], 0.46, 0.13, i === 0 || i === 3)
    block(cream, Sx, m - 0.1, m + 0.1, 7.25, 7.62, -0.38, 0.12); rear(cream, Sx, m - 0.1, m + 0.1, 7.25, 7.62, -0.38)
    for (const s of [-1, 1]) poly(brick, [Sx.at(m + s * 1.35, 6.4, 0.03), Sx.at(m + s * 1.35, 6.85, 0.03), Sx.at(m + s * 1.35, 6.85, -0.32), Sx.at(m + s * 1.35, 6.4, -0.32)], Sx.dir(s, 0))
    block(brick, E, 0, 2.5, 6.0, 6.6, -0.3, 0.02, 0, false); block(cream, E, -0.08, 2.55, 6.6, 6.75, -0.38, 0.1); rear(brick, E, 0, 2.5, 5.9, 6.6, -0.3); rear(cream, E, -0.08, 2.55, 6.6, 6.75, -0.38) }
  for (const [z0, z1] of [[3.5, 5.05], [0.12, 1.6]]) {
    for (const [u, hw, k] of [[3.3, 0.6, 1], [m, 0.9, 2], [9.3, 0.6, 1]]) sash(Sx, u, z0, z1, hw, k)
    for (const [y, hw, k] of [[9.15, 0.65, 1], [15.7, 1.0, 2]]) sash(E, y - YS, z0, z1, hw, k)
  }
  if (D) block(iron, Sx, 0.2, XE - XC - 0.1, -0.45, -0.2, 0, 0.3)
  // its tiled west end
  gabled(tile, 'y', (XW - 7) / 2, YC + 0.35, YN - 0.35, 8.3, [4.15, 6.05], [3.95, 6.05], 0.2, 0.2)
  sheet(brick, new Wall([XW, YN], [XW, YC]), 0, YN - YC, LOW, 6.05)
  for (const w of [new Wall([XW, YC], [-7, YC]), new Wall([-7, YN], [XW, YN])]) {
    const g: P2[] = [[0, 6.35], [3.95, 8.55], [7.9, 6.35]]
    sheet(brick, w, 0, 7.9, LOW, g); sheet(brick, w, 0, 7.9, 5.9, g, [], -0.35, true)
    for (const [u, s] of [[0, 1], [7.9, -1]]) { beam(cream, w.at(u - s * 0.08, 6.32, 0.07), w.at(3.95, 8.55, 0.07), [-w.n[0], -w.n[1], 0], 0.5, 0.18); poly(brick, [w.at(u, LOW), w.at(u, 6.35), w.at(u, 6.35, -0.35), w.at(u, LOW, -0.35)], w.dir(-s, 0)) }
  }
  if (D) { // the flue behind the cross wing
    const r = (z: number, q: number): V3[] => Array.from({ length: 10 }, (_, i) => [5 + q * Math.cos((Math.PI * i) / 5), 10.1 + q * Math.sin((Math.PI * i) / 5), z])
    white.loft([r(LOW, 0.16), r(7.1, 0.16), r(7.25, 0.36), r(7.6, 0.36)]); white.cap(r(7.6, 0.36), true)
    // the granite lawn sign, its slab hung between two posts; letters traced from the photo
    const d: P2 = [0.17, -0.985], c: P2 = [-19.1, -32.2], w = new Wall([c[0] - d[0] * 0.62, c[1] - d[1] * 0.62], [c[0] + d[0] * 0.62, c[1] + d[1] * 0.62])
    block(cream, w, 0, 1.24, -1.36, -0.66, -0.2, 0); sheet(cream, w, 0, 1.24, -1.36, -0.66, [], -0.2, true)
    for (const [a, b] of [[-0.17, 0.1], [1.14, 1.41]]) { block(cream, w, a, b, LOW, -0.95, -0.24, -0.02, 0, false); sheet(cream, w, a, b, LOW, -0.95, [], -0.24, true) }
    roman(iron, w, 'ASBURY', 0.62, -0.83, 0.1, 0.014, 0.01); roman(iron, w, 'UNITED METHODIST', 0.62, -0.985, 0.1, 0.014, 0.01, true, 0.2); roman(iron, w, 'CHURCH', 0.62, -1.14, 0.1, 0.014, 0.01); roman(iron, w, 'FOUNDED 1893', 0.62, -1.26, 0.058, 0.009, 0.01)
  }
  return { brick, cream, tile, clear, pale, roof, glow, white, dark, iron, red }
}

if (import.meta.main) {
  for (const D of [false, true]) {
    const q = build(D)
    emit('dur-asbury-methodist-church', 'Asbury United Methodist Church', [
      { part: q.brick, material: finish('dark-red-brick', 0x9b6f62) },
      { part: q.cream, material: finish('cream-stone', 0xe9dcc0) },
      { part: q.tile, material: finish('green-tile', 0x86ab96, 0.9) },
      { part: q.clear, material: PALETTE.window },
      { part: q.pale, material: windowVariant(2, 0xafb9b4) },
      { part: q.roof, material: PALETTE.roof },
      { part: q.glow, material: finish('neon-lantern', 0xeee9e4) },
      ...(D ? [
        { part: q.white, material: finish('white-paint', 0xf3f1ea) },
        { part: q.dark, material: finish('shadowed-brick', 0x7c574d) },
        { part: q.iron, material: finish('dark-iron', 0x4c4a49) },
        { part: q.red, material: finish('terrace-brick', 0xad7665) },
      ] : []),
    ], { osm: 'way/75583900', bearing: 2.99, height: 15.95 }, D)
  }
}
