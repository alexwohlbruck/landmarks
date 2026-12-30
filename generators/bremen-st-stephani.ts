/**
 * St. Stephani, Bremen: a brick basilica with a transept and a square choir, and
 * two unequal sandstone towers at the west end. Way 163457337, Q1750008. The south
 * aisle was lost in the war and not rebuilt: its arcade stands walled up in the
 * nave's south wall, with a stump of its west wall beside the tower.
 *
 *   bun generators/bremen-st-stephani.ts      (after bremen-st-martini.ts, whose kit it imports)
 *
 * Frame: x along the church towards the choir (compass 87), y north (357), z up;
 * placed with bearing 357 about the outline's centroid.
 *
 * Sources
 * - Plan: OpenStreetMap way 163457337 and its building parts (ODbL facts only).
 * - Heights: LoD2 building model of Bremen, Landesamt GeoInformation Bremen,
 *   CC BY 4.0, https://gdi2.geo.bremen.de/inspire/download/LoD/data/LOD2_CITYGML_HB.zip
 * - Roofs from above: DOP20 orthophoto 2023, Landesamt GeoInformation Bremen,
 *   CC BY 4.0, https://geodienste.bremen.de/wms_dop20_2023
 * - https://de.wikipedia.org/wiki/St._Stephani_(Bremen): south tower 75 m, north
 *   tower 37 m with its ball, nave 24.5 m, church 57 by 36 m, buttresses 1644-46.
 * - Photos, https://commons.wikimedia.org/wiki/Category:St._Stephani_(Bremen)
 *   Dguendel, CC BY 4.0:
 *     Bremen, die Weser, Blick zur Kirche St. Stephani.JPG
 *   Rami Tarawneh, CC BY 2.5:
 *     St Stephani 0004.jpg
 *     St Stephani 0016.jpg
 *   Romwriter, CC BY-SA 3.0:
 *     061202-144842-St Stephani.jpg
 *   Ulamm, CC BY-SA 4.0:
 *     50701 Stehanikirche v d Neustadt.JPG
 *     50710 Stehanikirche v d Neustadt.JPG
 *     50734 Stephani Querhaus v N.jpg
 *     50735 Stephani NO-Winkel.jpg
 *     50740 Stephani Querhaus v N.jpg
 *     50741 Stephani v N.jpg
 *     50744 Stephani Querhaus v S.JPG
 *     60267Stephanikirche.JPG
 *     785Bremen Stephani Südgiebel+Chor.jpg
 *     802Bremen Stephani von S, Querschiff+Chor.jpg
 *     Bremen Stephani v Norden.jpg
 *     Bremen Stephani v Osten.jpg
 *     Bremen Stephani v Süden b.jpg
 *     Bremen Stephani von NO.jpg
 *     Bremen Stephani von SO.jpg
 *     Bremen Stephani Chor von SO.jpg
 *     Bremen Stephani Chorgiebel Fensterbögen.jpg
 *   Wilfried Willker, CC BY-SA 4.0:
 *     Kirche St Stephani 01.jpg
 * Seen but not used for shape or colour (Free Art License): A.Savin, HB 2016-0607
 *   photo08 Stephani-Kirche.jpg
 *
 * Measured: outline and buttresses (OSM, orthophoto); eaves, ridges, tower stages
 * (LoD2); the three gables, windows and portals (photos fitted to the outline and
 * the LoD2 heights by plane homography, about +-0.3 m).
 * Height conflict: LoD2 ends the spire at 69.2 m, OSM says 72, Wikipedia 75. Scaled
 * in the photos the copper ends at 69.6 and the rod at 72.7; that is modelled.
 * Colours, sampled in sunlit photos: the spire is new brown copper in the photos
 * of 2020 and 2021 and green in the older ones; the north tower's roof is green.
 * Estimated: depths of the relief; the north aisle's windows and small buttresses
 * (behind trees); the transept's west wall on the north side; louvres and tracery.
 * Not certain: the tower's paired openings were covered by painted boards in 2020
 * and 2021 and are shown open, as in the older photos. The nave windows are set
 * over the arcade's bays, 3.87 m apart.
 * Simplified: the towers' black soot, the ivy and the ashlar joints are left out,
 * the glass has bars but no leading, the doors take the copper's brown (six
 * materials). Left out: trees, benches, the parish buildings 720345144, 313491155
 * and 313491158, which stand apart.
 *
 * Ground: z = 0 is the lowest map terrain under the plan, 0.25 m below the LoD2
 * ground (10.60 m NHN). No night photo in an open licence shows floodlights.
 */
import { Part, type MaterialSpec, type V3 } from './mesh'
import { PALETTE, finish } from './palette'
import { arch, at, band, bar, blunt, box, cone, disc, east, ext, facing, faceAt, fan, lathe, north, open, plane, plate, post, quadRing, rect, relief, rim, ring, round, save, side, slope, south, strip, up, west, type Cut, type Face, type XY } from './bremen-st-martini'

// ================================================================ levels and plan
// x along the church to the east (compass 87), y to the north, z above the LoD2 ground (10.60 m NHN).
const B = -0.25 // z = 0 of the model: the lowest map terrain under the plan
const OX = 1.40, OY = -0.67 // the outline's centroid
const ZR = 24.7, ZE = 15.75 // ridges, tops of the high walls
const X0 = 5.1, X1 = 18.0, XC = 11.55, YS = -18.3, YN = 16.7 // transept
const XE = 28.75, CS = -7.75, CN = 5.25, YC = -1.25 // choir
const XW = -20.95, NW = 4.4, SW = -8.6, YW = -2.12 // the nave's west end; it leans 2 degrees against the choir
const BAYS = [3.1, -0.8, -4.7, -8.6, -12.5]
const TX = -24.35, TY = -7.6 // spire tower
const NT = { x0: -27.4, x1: -20.1, y0: 1.6, y1: 9.05 } // north tower

type Mats = { brick: Part; stone: Part; tile: Part; pat: Part; cop: Part; win: Part }

export function build(D: boolean): Mats {
  const M: Mats = { brick: new Part(), stone: new Part(), tile: new Part(), pat: new Part(), cop: new Part(), win: new Part() }
  const { brick, stone, tile, pat, cop, win } = M
  const n = D ? 6 : 2

  // ================================================================ helpers
  const norm = (a: XY, b: XY): XY => { const l = Math.hypot(b[0] - a[0], b[1] - a[1]); return [(b[1] - a[1]) / l, -(b[0] - a[0]) / l] }
  /** A counter-clockwise outline (or open line) moved out by d, mitred. */
  function out(p: XY[], d: number, closed: boolean): XY[] {
    return p.map((q: XY, i: number): XY => {
      const a = closed ? p[(i + p.length - 1) % p.length] : p[Math.max(0, i - 1)], b = closed ? p[(i + 1) % p.length] : p[Math.min(p.length - 1, i + 1)]
      const u = a === q ? norm(q, b) : norm(a, q), v = b === q ? u : norm(q, b), k = 1 + u[0] * v[0] + u[1] * v[1]
      return [q[0] + ((u[0] + v[0]) / k) * d, q[1] + ((u[1] + v[1]) / k) * d]
    })
  }
  /** A profile [out, z] from bottom to top pulled along a line of walls. */
  function mold(m: Part, p: XY[], prof: XY[], closed = true) {
    const L = prof.map(([d, z]: XY) => out(p, d, closed).map(([x, y]: XY): V3 => [x, y, z]))
    for (let k = 0; k + 1 < L.length; k++) for (let i = 0; i < (closed ? p.length : p.length - 1); i++) { const j = (i + 1) % p.length; fan(m, [L[k][i], L[k][j], L[k + 1][j], L[k + 1][i]]) }
    if (!closed) for (const [e, s] of [[0, 1], [p.length - 1, -1]] as [number, number][]) { const w = p[e], q: V3[] = [...L.map((r: V3[]) => r[e]), [w[0], w[1], prof[0][1]]]; fan(m, s > 0 ? q : q.reverse()) }
  }
  const string = (p: XY[], z: number, o = 0.16, closed = true, m = stone) => mold(m, p, D ? [[-0.04, z - 0.2], [o, z - 0.14], [o, z + 0.02], [-0.1, z + 0.22]] : [[-0.04, z - 0.22], [o + 0.04, z - 0.04], [-0.1, z + 0.22]], closed)
  const bx = (x0: number, x1: number, y0: number, y1: number): XY[] => [[x0, y0], [x1, y0], [x1, y1], [x0, y1]]
  /** Stacked prisms with weathered set-offs: outlines of equal length, from the ground up; `end` is what the last one slopes into. */
  function pile(m: Part, w: Part, lv: { p: XY[]; z0: number; z1: number }[], end: XY[] | null, zt: number, lip = D) {
    const sk = (a: XY[], za: number, b: XY[], zb: number, part: Part) => a.forEach((_: XY, i: number) => { const j = (i + 1) % a.length; if (Math.hypot(a[i][0] - a[j][0], a[i][1] - a[j][1]) > 1e-6 || Math.hypot(b[i][0] - b[j][0], b[i][1] - b[j][1]) > 1e-6) fan(part, [[...a[i], za], [...a[j], za], [...b[j], zb], [...b[i], zb]]) })
    lv.forEach((l: { p: XY[]; z0: number; z1: number }, i: number) => {
      sk(l.p, l.z0, l.p, l.z1, m)
      const nx = i + 1 < lv.length ? lv[i + 1] : null
      const [q, z] = nx ? [nx.p, nx.z0] : [end ?? l.p, zt]
      if (nx || end) sk(l.p, l.z1, q, z, w)
      if (lip) mold(w, l.p, [[-0.04, l.z1 - 0.16], [0.1, l.z1 - 0.12], [0.1, l.z1 + 0.03], [-0.06, l.z1 + 0.14]])
    })
    if (!end) { const l = lv[lv.length - 1]; m.cap(l.p.map(([x, y]: XY): V3 => [x, y, l.z1]), true) }
  }
  /** A tall window: outer splay, glass, thin joints between the panes. */
  function tall(f: Face, c: number, hw: number, z0: number, zt: number, rw = 0.28, rev = brick, pt = 1.25, panes = 4): Cut[] {
    const sh = (h: number, a: number, b: number) => arch(c, h, a, b - h * pt, b, n)
    if (!D) return [{ p: sh(hw + rw * 0.4, z0, zt + rw * 0.4), d: -0.35, m: win, side: rev }]
    for (let k = 1; k < panes; k++) { const z = z0 + ((zt - hw * 0.5 - z0) * k) / panes; strip(stone, f, [c - hw + 0.02, z], [c + hw - 0.02, z], 0.07, -0.49) }
    ext(stone, f, [[0, z0 - 0.26], [0.16, z0 - 0.26], [0.16, z0 - 0.14], [0, z0 + 0.03]], c - hw - rw - 0.15, c + hw + rw + 0.15, [3])
    return [{ p: sh(hw + rw, z0 + 0.04, zt + rw * 1.1), d: -0.2, m: rev, side: rev, in: [{ p: sh(hw, z0 + 0.1, zt), d: -0.55, m: win, side: rev }] }]
  }
  /** A blind niche with a plastered ground. */
  const blind = (p: XY[], m = stone, d = -0.22, rev = brick): Cut => ({ p, d: D ? d : Math.max(d, -0.2), m, side: rev })
  /** Two round-headed lights with a column between under one arch. */
  function twin(f: Face, c: number, hw: number, z0: number, zt: number, g = win): Cut[] {
    const s = hw * 0.47, h = hw * 0.36, zi = zt - hw * 0.55
    if (!D) return [{ p: round(c - s, h, z0, zi, 1), d: -0.25, m: g }, { p: round(c + s, h, z0, zi, 1), d: -0.25, m: g }]
    box(stone, f, c - 0.07, c + 0.07, z0 + 0.03, zi - h, -0.4, -0.12); box(stone, f, c - 0.15, c + 0.15, zi - h - 0.05, zi - h + 0.12, -0.2, 0.04)
    return [{ p: round(c, hw, z0, zt, 5), d: -0.2, in: [-1, 1].map((e: number): Cut => ({ p: round(c + e * s, h, z0 + 0.04, zi, 4), d: -0.5, m: g })) }]
  }
  /** A row of little hanging arches: recesses under a cornice. */
  const frieze = (u0: number, u1: number, z: number, k: number, h = 0.5): Cut[] => { if (!D) return []; const w = (u1 - u0) / k; return Array.from({ length: k }, (_: unknown, i: number): Cut => ({ p: round(u0 + w * (i + 0.5), w * 0.36, z - h, z, 3), d: -0.12 })) }
  /** A buttress standing against a wall: [depth, top] from the ground up, weathered top against the wall at zt. */
  function butt(f: Face, u: number, w: number, steps: XY[], zt: number, front: Part, weather = 0.9) {
    if (!D && steps.length > 2) steps = [steps[0], steps[steps.length - 1]]
    const sec: XY[] = [[-0.1, B]], kind: number[] = [9]
    steps.forEach(([d, z]: XY, i: number) => { const z0 = i ? steps[i - 1][1] + (steps[i - 1][0] - d) * weather : B; if (i) kind.push(1); sec.push([d, z0]); kind.push(0); sec.push([d, z]) })
    kind.push(1); sec.push([0, zt]); kind.push(9); sec.push([-0.1, zt]); kind.push(9)
    const faces = (skip: (k: number) => boolean, m: Part) => ext(m, f, sec, u - w / 2, u + w / 2, sec.map((_: XY, i: number) => i).filter((i: number) => skip(kind[i])), 'lr')
    faces((k: number) => k !== 0, front); faces((k: number) => k !== 1, stone); ext(front, f, sec, u - w / 2, u + w / 2, sec.map((_: XY, i: number) => i))
    if (D) for (const [d, z] of steps) box(stone, f, u - w / 2 - 0.08, u + w / 2 + 0.08, z - 0.1, z + 0.06, -0.05, d + 0.1)
  }
  /** Copings on the two rakes of a gable standing over its roof. */
  function rakes(f: Face, c: number, hw: number, ze: number, za: number, m: Part) {
    for (const s of [-1, 1]) bar(tile, f, s < 0 ? [c - hw, ze] : [c, za], s < 0 ? [c, za] : [c + hw, ze], 0.42, -0.55, 0.13, true, true)
    for (const s of [-1, 1]) box(m, f, c + s * (hw - 0.22) - 0.42, c + s * (hw - 0.22) + 0.42, ze - 0.62, ze + 0.06, -0.62, 0.2), plane(m, f, rect(c + s * (hw - 0.22) - 0.42, c + s * (hw - 0.22) + 0.42, ze - 0.62, ze + 0.06), -0.62, [], true)
  }
  const pipe = (f: Face, u: number, z0: number, z1: number) => { if (D) box(cop, f, u - 0.08, u + 0.08, z0, z1, 0, 0.27) }

  // ================================================================ NAVE
  const nS: XY[] = [[XW, SW], [X0, CS + 0.2]], nN: XY[] = [[X0, CN], [XW, NW]]
  {
    const [f, h] = side(nS[0], nS[1]), U = (x: number) => ((x - (nS[0][0] + nS[1][0]) / 2) * 1), cuts: Cut[] = []
    for (const x of BAYS) {
      const u = U(x)
      cuts.push(...tall(f, u, 0.52, 8.6, 13.4, 0.3, brick, 1.25, 4))
      cuts.push(blind(blunt(u, 1.32, 1.05, 5.65, D ? 6 : 3), stone, -0.24))
      if (D) band(brick, f, open(blunt(u, 1.32, 1.05, 5.65, 6)), 0.24, 0, 0.09)
    }
    relief(brick, f, rect(-h, h, B, ZE), 0, cuts)
    for (const x of [5.05, 1.15, -2.75, -6.65, -10.55, -14.45].slice(D ? 0 : 1)) if (x < 5) { const u = U(x); box(brick, f, u - 0.3, u + 0.3, B, 3.7, 0, 0.32); if (D) box(stone, f, u - 0.45, u + 0.45, 3.7, 4.05, 0, 0.42) } // stubs of the lost aisle's piers
    if (D) { ext(stone, f, [[0, 7.95], [0.12, 7.95], [0.12, 8.08], [0, 8.25]], -h + 1, h, [3]); box(brick, f, -h + 1, h, 15.0, 15.2, 0, 0.12); for (let x = -h + 1.2; x < h - 0.3; x += 0.44) box(brick, f, x, x + 0.2, 14.78, 15.0, 0, 0.1, 't') }
    pipe(f, h - 0.35, B, 15.3)
    // the little porch in the old aisle
    const y1 = -10.15, x0 = -8.75, x1 = -5.95, g = south(y1)
    relief(brick, g, rect(x0, x1, B, 3.5), 0, [{ p: rect(-7.9, -6.9, 0.85, 2.9), d: -0.25, m: cop, side: stone }])
    plane(brick, west(x0), [[-SW - 0.7, B], [-y1, B], [-y1, 3.5], [-SW - 0.7, 4.55]], 0); plane(brick, east(x1), [[y1, B], [-7.9, B], [-7.9, 4.55], [y1, 3.5]], 0)
    slope(tile, stone, [[x0 - 0.2, y1 - 0.25, 3.45], [x1 + 0.2, y1 - 0.25, 3.45], [x1 + 0.2, -7.95, 4.65], [x0 - 0.2, -7.95, 4.65]], 0.14)
    bar(tile, west(x0), [7.95, 4.57], [-y1 + 0.25, 3.37], 0.2, 0, 0.24, true, true); bar(tile, east(x1), [y1 - 0.25, 3.37], [-7.95, 4.57], 0.2, 0, 0.24, true, true)
  }
  {
    const [f, h] = side(nN[0], nN[1]), U = (x: number) => (nN[0][0] + nN[1][0]) / 2 - x
    relief(brick, f, rect(-h, h, 7.6, ZE), 0, BAYS.flatMap((x: number) => tall(f, U(x), 0.52, 9.5, 13.4, 0.3, brick, 1.25, 3)))
    if (D) box(brick, f, -h, h, 15.0, 15.2, 0, 0.12)
    pipe(f, -h + 0.35, 9.2, 15.3)
  }
  { // north aisle
    const a: XY = [X0, 11.15], b: XY = [-17.6, 10.1], [f, h] = side(a, b), U = (x: number) => (a[0] + b[0]) / 2 - x, ze = 6.3
    const cuts: Cut[] = []
    for (const x of [2.95, -0.75, -4.85, -8.5, -12.6, -16.25]) {
      const u = U(x)
      if (D) { cuts.push({ p: round(u, 0.68, 2.95, 5.0, 6), d: -0.22, in: [{ p: round(u, 0.36, 3.0, 4.65, 6), d: -0.5, m: win }] }); ext(stone, f, [[0, 2.62], [0.2, 2.62], [0.2, 2.76], [0, 2.97]], u - 0.85, u + 0.85, [3]); strip(stone, f, [u, 3.02], [u, 4.6], 0.05, -0.44); for (const z of [3.5, 4.0]) strip(stone, f, [u - 0.34, z], [u + 0.34, z], 0.05, -0.43) } else cuts.push({ p: round(u, 0.55, 2.9, 4.85, 2), d: -0.3, m: win })
    }
    relief(brick, f, rect(-h, h, B, ze), 0, cuts)
    mold(stone, [a, b], [[0.2, B], [0.2, 1.6], [0.12, 1.75], [0, 1.9]], false)
    if (D) { ext(stone, f, [[0, 5.75], [0.1, 5.75], [0.22, 5.95], [0.22, 6.1], [0, 6.1]], -h, h, [4]); for (let u = -h + 0.1; u < h - 0.2; u += 0.3) box(brick, f, u, u + 0.15, 5.5, 5.75, 0, 0.09, 't') }
    for (const x of [1.1, -6.65, -14.45]) { const u = U(x); butt(f, u, 0.95, [[1.15, 1.6], [0.95, 3.95], [0.5, 5.35]], 5.85, brick, 1.1) } // slim ones
    for (const x of [-2.8, -10.55]) { const u = U(x); butt(f, u, 1.4, [[1.35, 1.6], [1.15, 3.95], [0.7, 5.75]], 5.95, brick, 1.1) } // broad ones
    // the thicker old bay round the north tower's foot
    const q: XY[] = [[-17.6, 9.8], [-17.6, 11.3], [-21.75, 11.2], [-21.75, 8.85]]
    for (let i = 0; i < 3; i++) { const [g, k] = side(q[i], q[i + 1]), zz = (y: number) => 6.89 - (y - 9) * 0.4189; relief(stone, g, [[-k, B], [k, B], [k, zz(q[i + 1][1])], [-k, zz(q[i][1])]], 0, i === 1 ? [{ p: round(0.1, D ? 0.42 : 0.55, 2.95, 4.7, D ? 5 : 2), d: -0.3, m: win }] : []) }
    mold(stone, q, [[0.2, B], [0.2, 1.6], [0, 1.85]], false)
    const E1 = (x: number): V3 => { const t = (x - b[0]) / (a[0] - b[0]); return [x, b[1] + (a[1] - b[1]) * t + 0.35, 6.2] }
    const T = (x: number): V3 => [x, NW + ((CN - NW) * (x - XW)) / (X0 - XW) - 0.02, 8.85]
    slope(tile, stone, [E1(X0 + 0.02), E1(-17.7), T(-17.7), T(X0 + 0.02)], 0.18, '')
    slope(tile, stone, [[-17.55, 11.65, 5.78], [-21.8, 11.65, 5.78], [-21.8, 8.85, 6.953], [-17.55, 8.85, 6.953]], 0.18)
    plane(tile, east(-17.56), [[8.85, 6.6], [10.45, 5.93], [10.45, 6.283], [8.85, 6.953]], 0) // the step between the two roofs
    up(tile, [[-17.3, 8.95, 6.87], [NT.x1 - 0.1, 8.95, 6.91], T(NT.x1 - 0.1), T(-17.3)])
    pipe(f, h - 0.3, B, 6.0)
  }

  // ================================================================ TRANSEPT
  const lancets = (f: Face, c: number, o: number, z0: number, z1: number, z2: number, hw: number, hc: number, rev: Part, rw = 0.24): Cut[] => [...tall(f, c - o, hw, z0, z1, rw, rev, 1.2, 4), ...tall(f, c, hc, z0, z2, rw, rev, 1.2, 5), ...tall(f, c + o, hw, z0, z1, rw, rev, 1.2, 4)]
  const gz = 15.92, ga = 25.05 // foot and tip of the gable walls
  const gab = (c: number, hw: number, zb: number): XY[] => [[c - hw, zb], [c + hw, zb], [c + hw, gz], [c, ga], [c - hw, gz]]
  const HT = (X1 - X0) / 2
  { // south front
    const f = south(YS), cuts: Cut[] = [...lancets(f, XC, 2.45, 7.55, 14.75, 16.4, 0.6, 0.76, brick)]
    ;[0, 1, 2, 3].forEach((k: number) => { for (const s of k ? [-1, 1] : [1]) { const u = XC + s * k * 0.93, zt = [23.5, 22.2, 20.9, 19.6][k]; if (D) { cuts.push({ p: round(u, 0.3, 18.2, zt, 4), d: -0.12, in: [{ p: rect(u - 0.18, u + 0.18, 18.25, zt - 0.32), d: -0.26, m: stone, side: brick }] }) } else cuts.push(blind(rect(u - 0.26, u + 0.26, 18.2, zt), stone)) } })
    for (const s of [-1, 1]) { const u = XC + s * 4.65; cuts.push(D ? { p: round(u, 0.32, 16.55, 17.75, 4), d: -0.12, in: [{ p: rect(u - 0.19, u + 0.19, 16.6, 17.4), d: -0.26, m: stone, side: brick }] } : blind(rect(u - 0.26, u + 0.26, 16.55, 17.6), stone)) }
    // portal under a carved tympanum, two small barred windows
    cuts.push({ p: round(XC, D ? 1.45 : 1.3, 0.45, D ? 4.45 : 4.3, D ? 8 : 4), d: -0.15, m: brick, in: [{ p: round(XC, 1.2, 0.47, 4.15, D ? 8 : 4), d: -0.3, m: stone, side: stone, in: [{ p: rect(XC - 0.85, XC + 0.85, 0.5, 2.75), d: -0.6, m: cop, side: stone }] }] })
    if (D) { strip(stone, f, [XC, 0.55], [XC, 2.7], 0.07, -0.53); for (const e of [-1, 1]) { plate(stone, f, round(XC + e * 0.42, 0.24, 0.8, 2.4, 4), -0.6, -0.5) }; plate(stone, f, disc(XC, 3.62, 0.17, 8), -0.3, -0.16); plate(stone, f, [[XC - 0.32, 2.98], [XC + 0.2, 2.98], [XC + 0.32, 3.2], [XC + 0.12, 3.48], [XC - 0.18, 3.46], [XC - 0.05, 3.2]], -0.3, -0.17); for (const e of [-1, 1]) plate(stone, f, [[XC + e * 0.55 - 0.16, 3.0], [XC + e * 0.55 + 0.16, 3.0], [XC + e * 0.5 + 0.1, 3.45], [XC + e * 0.5 - 0.1, 3.45]], -0.3, -0.2) }
    for (const s of [-1, 1]) { const u = XC + s * 3.5; cuts.push({ p: rect(u - 0.36, u + 0.36, 1.4, 2.85), d: -0.3, m: win, side: stone }); band(stone, f, rect(u - 0.36, u + 0.36, 1.4, 2.85), 0.22, 0, 0.07, false, true); if (D) for (const [a, b] of [[[u - 0.33, 1.45], [u + 0.33, 2.8]], [[u + 0.33, 1.45], [u - 0.33, 2.8]]] as [XY, XY][]) strip(stone, f, a, b, 0.05, -0.24) }
    relief(brick, f, gab(XC, HT, B), 0, cuts)
    ext(stone, f, [[0, 7.0], [0.2, 7.0], [0.2, 7.14], [0, 7.4]], X0 + 0.5, X1 - 0.5, [3])
    ext(brick, f, [[0, 17.85], [0.14, 17.92], [0.14, 18.05], [0, 18.18]], XC - 3.5, XC + 3.5, [3])
    for (const s of [-1, 1]) ext(brick, f, [[0, 16.2], [0.14, 16.27], [0.14, 16.4], [0, 16.53]], XC + s * 4.75 - 0.95, XC + s * 4.75 + 0.95, [3])
    box(stone, f, XC - 1.7, XC + 1.7, B, 0.45, 0, 1.0); if (D) { box(stone, f, XC - 2.0, XC + 2.0, B, 0.37, 0, 1.4) }
    rakes(f, XC, HT + 0.4, 15.4, ga, tile)
    // corner buttresses, set square to the diagonal
    for (const s of [-1, 1]) {
      const cx = s > 0 ? X1 : X0, dq = (w: number, d: number): XY[] => { const ux = s * Math.SQRT1_2, uy = -Math.SQRT1_2, vx = -uy, vy = ux, q = (a: number, b: number): XY => [cx + ux * a + vx * b, YS + uy * a + vy * b]; return [q(-0.9, -w), q(d, -w), q(d, w), q(-0.9, w)] }
      pile(brick, stone, [{ p: dq(0.92, 1.0), z0: B, z1: 3.1 }, { p: dq(0.8, 0.82), z0: 3.4, z1: 7.4 }, { p: dq(0.72, 0.62), z0: 7.7, z1: 11.9 }].slice(D ? 0 : 1).map((l: { p: XY[]; z0: number; z1: number }, i: number) => (i ? l : { ...l, z0: B })), dq(0.62, -0.78), 13.6)
    }
  }
  { // north front
    const f = north(YN), c = -XC, cuts: Cut[] = [...lancets(f, c, 2.1, 8.55, 15.75, 16.75, 0.55, 0.58, brick)]
    for (const o of [-1.85, 0, 1.85]) { cuts.push(D ? { p: disc(c + o, 20.3, 0.86, 16), d: -0.12, in: [{ p: disc(c + o, 20.3, 0.64, 16), d: -0.26, m: stone, side: brick }] } : blind(disc(c + o, 20.3, 0.72, 8))); if (D) band(brick, f, disc(c + o, 20.3, 0.86, 16), 0.1, 0, 0.07, true, true) }
    for (const o of [-0.88, 0, 0.88]) cuts.push(blind(rect(c + o - 0.24, c + o + 0.24, 21.75, 22.75)))
    cuts.push(blind(disc(c, 23.55, 0.28, D ? 10 : 6)))
    const pz = 0.95
    if (D) {
      for (const [z0, z1, w] of [[17.45, 18.25, 4.1], [18.45, 19.2, 3.5]]) for (let i = 0, k = Math.floor((2 * w) / 0.34); i < k; i++) { const u = c - w + i * 0.34 + 0.04, zm = (z0 + z1) / 2; bar(brick, f, [u, zm], [u + 0.24, z1], 0.1, 0, 0.06, true); bar(brick, f, [u, zm], [u + 0.24, z0], 0.1, 0, 0.06, true) } // herringbone
      cuts.push({ p: round(c, 1.68, pz, 6.05, 8), d: -0.15, in: [{ p: round(c, 1.46, pz + 0.01, 5.8, 8), d: -0.3, in: [{ p: round(c, 1.24, pz + 0.02, 5.55, 8), d: -0.45, in: [{ p: round(c, 1.05, pz + 0.03, 5.35, 8), d: -0.6, m: stone, side: stone, in: [{ p: rect(c - 0.85, c + 0.85, pz + 0.04, 3.95), d: -0.75, m: cop, side: stone }] }] }] }] })
      strip(stone, f, [c, pz + 0.1], [c, 3.9], 0.05, -0.69); box(stone, f, c - 1.05, c + 1.05, 3.95, 4.15, -0.6, -0.5)
      box(cop, f, c - 3.7, c - 2.6, 1.95, 3.0, 0, 0.1); box(stone, f, c + 2.5, c + 3.7, 2.05, 2.75, 0, 0.14)
    } else cuts.push({ p: round(c, 1.5, pz, 5.9, 4), d: -0.22, in: [{ p: round(c, 1.05, pz + 0.02, 5.3, 4), d: -0.45, m: stone, side: stone, in: [{ p: rect(c - 0.8, c + 0.8, pz + 0.04, 3.95), d: -0.6, m: cop, side: stone }] }] })
    box(stone, f, c - 1.75, c + 1.75, B, pz - 0.02, 0, 0.3) // threshold
    relief(brick, f, gab(c, HT, B), 0, cuts)
    for (const s of [-1, 1]) box(stone, f, s < 0 ? c - 5.1 : c + 1.75, s < 0 ? c - 1.75 : c + 5.1, B, 1.5, 0, 0.14)
    ext(stone, f, [[0, 8.0], [0.2, 8.0], [0.2, 8.14], [0, 8.4]], c - 5.2, c + 5.2, [3])
    if (D) ext(stone, f, [[0, 17.05], [0.1, 17.05], [0.1, 17.15], [0, 17.25]], c - 4.6, c + 4.6, [3])
    rakes(f, c, HT + 0.4, 15.4, ga, tile)
    for (const s of [-1, 1]) {
      const cx = s > 0 ? X1 : X0, q = (o: number, i: number): XY[] => { const r: XY[] = [[cx - s * i, YN - i], [cx + s * o, YN - i], [cx + s * o, YN + o], [cx - s * i, YN + o]]; return s > 0 ? r : r.reverse() }
      pile(stone, stone, [{ p: q(1.02, 1.62), z0: B, z1: 1.5 }, { p: q(0.86, 1.5), z0: 1.7, z1: 7.3 }, { p: q(0.55, 1.25), z0: 7.9, z1: 11.7 }], q(-0.06, 0.9), 13.4)
    }
  }
  // its side walls
  {
    const w = west(X0), e = east(X1)
    relief(brick, w, rect(-CS - 0.2, -YS, B, ZE), 0, [blind(blunt(10.75, 1.7, 0.85, 6.65, D ? 7 : 3), stone, -0.24)])
    if (D) band(brick, w, open(blunt(10.75, 1.7, 0.85, 6.65, 7)), 0.26, 0, 0.09)
    plane(brick, w, rect(-YN, -CN, B, ZE), 0)
    const pan = (y: number, hw: number, z0: number, z1: number): Cut => ({ p: arch(y, hw, z0, z1 - hw * 1.05, z1, D ? 6 : 2), d: D ? -0.16 : -0.2, side: brick, m: brick })
    relief(brick, e, rect(YS, CS, B, ZE), 0, [pan(-14.9, 0.85, 7.0, 14.0), pan(-9.95, 0.72, 8.2, 13.9)])
    relief(brick, e, rect(CN, YN, B, ZE), 0, [pan(8.1, 0.72, 8.2, 13.9), pan(12.4, 0.85, 7.0, 14.0)])
    if (D) { for (const [f, a, b] of [[w, -CS + 0.1, -YS - 0.6], [w, -YN + 1.4, -CN - 0.1], [e, YS + 0.6, CS - 0.1], [e, CN + 0.1, YN - 1.4]] as [Face, number, number][]) box(brick, f, a, b, 15.0, 15.2, 0, 0.12); pipe(e, CS - 0.4, B, 15.3); pipe(e, CN + 0.4, B, 15.3) }
    mold(stone, [[X1, CN], [X1, YN - 1.6]], [[0.16, B], [0.16, 1.3], [0, 1.5]], false)
  }

  // ================================================================ CHOIR
  {
    const f = east(XE), c = YC, hw = (CN - CS) / 2, zb = 16.13
    const tw = (u: number, z0: number, z1: number, h = 0.42): Cut => D ? { p: round(u, h, z0, z1, 5), d: -0.12, in: [-1, 1].map((e: number): Cut => ({ p: round(u + e * 0.155, 0.13, z0 + 0.05, z1 - 0.2, 3), d: -0.26, m: stone, side: brick })) } : blind(round(u, h, z0, z1, 1))
    const pl = (u: number, z0: number, z1: number, h = 0.36): Cut => D ? { p: round(u, h, z0, z1, 5), d: -0.14, in: [{ p: round(u, h - 0.1, z0 + 0.04, z1 - 0.12, 5), d: -0.28, m: stone, side: brick }] } : blind(round(u, h, z0, z1, 1))
    const up2: Cut[] = [pl(c - 1.12, 21.05, 22.45), pl(c, 21.05, 22.85, 0.42), pl(c + 1.12, 21.05, 22.45), ...[-2.24, -1.12, 0, 1.12, 2.24].map((o: number) => pl(c + o, 17.95, Math.abs(o) > 2 ? 20.05 : 19.75, 0.38)), tw(c - 3.4, 18.05, 19.2), tw(c + 3.4, 18.05, 19.2), ...[-4.55, -3.35, 3.35, 4.55].map((o: number) => tw(c + o, 16.35, Math.abs(o) > 4 ? 17.45 : 17.6))]
    // the ashlar reaches to the springing of the middle lancet, brick above
    const low: Cut[] = [...lancets(f, c, 2.32, 7.75, 14.95, 15.6, 0.54, 0.62, stone, 0.36), ...[-3.2, 0, 3.2].flatMap((o: number): Cut[] => { const u = c + o; if (D) { ext(stone, f, [[0, 2.5], [0.14, 2.5], [0.14, 2.62], [0, 2.8]], u - 0.8, u + 0.8, [3]); strip(stone, f, [u - 0.46, 4.0], [u + 0.46, 4.0], 0.06, -0.38) }; return [{ p: round(u, D ? 0.62 : 0.55, 2.8, D ? 5.7 : 5.6, D ? 6 : 2), d: D ? -0.18 : -0.3, m: D ? stone : win, side: stone, in: D ? [{ p: round(u, 0.48, 2.84, 5.55, 6), d: -0.45, m: win, side: stone }] : [] }] })]
    relief(stone, f, [[c - hw, B], [c + hw, B], [c + hw, gz], [c + hw - (zb - gz) * hw / (ga - gz), zb], [c - hw + (zb - gz) * hw / (ga - gz), zb], [c - hw, gz]], 0, low)
    { const k = (z: number) => hw * (1 - (z - gz) / (ga - gz)); relief(brick, f, [[c - k(zb), zb], [c + k(zb), zb], [c, ga]], 0, up2) }
    if (D) { band(stone, f, open(arch(c, 0.98, 14.0, 14.82, 16.0, 6)).slice(1, -1), 0.24, 0, 0.09); for (const [u, z] of [[-5.6, 13], [-5.7, 9.5], [5.6, 13], [5.7, 9.5], [-3.9, 14.9], [3.9, 14.9]]) box(cop, f, c + u - 0.04, c + u + 0.04, z, z + 0.85, 0, 0.08) }
    for (const [z, w] of [[20.85, 2.0], [17.75, 3.9], [16.15, 5.1]]) if (D || z > 17) { if (z > 16.5) ext(brick, f, [[0, z - 0.14], [0.13, z - 0.08], [0.13, z + 0.04], [0, z + 0.14]], c - w, c + w, [3]) }
    rakes(f, c, hw + 0.4, 15.4, ga, stone)
    mold(stone, [[X1, CS], [XE, CS], [XE, CN], [X1, CN]], [[0.18, B], [0.18, 1.0], [0, 1.25]], false)
    // side walls: ashlar to the south, brick over an ashlar foot to the north
    const s = south(CS), nn = north(CN)
    relief(stone, s, rect(X1, XE, B, ZE), 0, [...tall(s, 20.1, 0.55, 8.6, 14.0, 0.4, stone, 1.15, 3), ...tall(s, 24.3, 0.62, 8.6, 14.1, 0.4, stone, 1.15, 3)])
    relief(brick, nn, rect(-XE + 0.8, -X1, 3.4, ZE), 0, [...tall(nn, -20.1, 0.55, 8.6, 14.0, 0.3, brick, 1.2, 3), ...tall(nn, -24.3, 0.6, 8.6, 14.1, 0.3, brick, 1.2, 3)])
    relief(stone, nn, [[-XE, B], [-X1, B], [-X1, 3.4], [-XE + 0.8, 3.4], [-XE + 0.8, ZE], [-XE, ZE]], 0, [])
    butt(s, 27.95, 1.0, [[1.35, 6.6], [1.0, 12.0]], 13.7, brick, 0.8); butt(nn, -27.6, 1.2, [[1.55, 1.5], [1.4, 6.9], [1.05, 11.2]], 12.7, stone, 0.8)
    if (D) for (const [q, a, b] of [[s, X1 + 0.1, XE], [nn, -XE, -X1 - 0.1]] as [Face, number, number][]) box(q === s ? stone : brick, q, a, b, 15.0, 15.2, 0, 0.12)
    pipe(s, 26.6, B, 15.3)
  }
  { // sacristy in the corner of choir and transept
    const x1 = 27.45, ys = -14.55, yr = -12.0, zr = 6.9, yn = CS, za = (y: number) => zr - (yr - y > 0 ? (yr - y) * 1.0 : (y - yr) * 0.96), f = east(x1), s = south(ys)
    const cuts: Cut[] = []
    const cas = (u0: number, u1: number, k: number, z0: number, z1: number, g: Face) => { band(stone, g, rect(u0, u1, z0, z1), 0.12, 0, 0.07, false, true); for (let i = 1; i < k; i++) strip(stone, g, [u0 + ((u1 - u0) * i) / k, z0], [u0 + ((u1 - u0) * i) / k, z1], D ? 0.1 : 0.16, -0.06); if (D) { for (let i = 0; i < k; i++) { const m = u0 + ((u1 - u0) * (i + 0.5)) / k; strip(stone, g, [m, z0], [m, z1], 0.045, -0.07) }; for (let j = 1; j < 4; j++) strip(stone, g, [u0, z0 + ((z1 - z0) * j) / 4], [u1, z0 + ((z1 - z0) * j) / 4], 0.045, -0.08) } return { p: rect(u0, u1, z0, z1), d: -0.14, m: win, side: stone } as Cut }
    cuts.push(cas(-13.3, -10.1, 3, 1.05, 2.8, f))
    if (D) { cuts.push({ p: rect(-12.2, -11.8, 4.5, 5.2), d: -0.16, m: win, side: stone }); band(stone, f, rect(-12.2, -11.8, 4.5, 5.2), 0.1, 0, 0.07, false, true) }
    relief(brick, f, [[ys, B], [yn, B], [yn, za(yn)], [yr, zr], [ys, za(ys)]], 0, cuts)
    const sc: Cut[] = [cas(23.9, 25.9, 2, 1.2, 2.7, s), { p: rect(21.9, 22.8, 0.35, 2.55), d: -0.2, m: cop, side: stone }]
    band(stone, s, open(rect(21.9, 22.8, 0.35, 2.55)), 0.12, 0, 0.07)
    if (D) { sc.push(cas(20.0, 21.1, 2, 1.7, 2.6, s), cas(18.6, 19.2, 1, 1.7, 2.6, s)); box(stone, s, 21.6, 23.1, B, 0.33, 0, 0.9) }
    relief(brick, s, rect(X1, x1, B, za(ys)), 0, sc)
    slope(tile, stone, [[X1, ys - 0.3, za(ys) - 0.3], [x1 + 0.2, ys - 0.3, za(ys) - 0.3], [x1 + 0.2, yr, zr + 0.06], [X1, yr, zr + 0.06]], 0.14, 'b')
    slope(tile, stone, [[x1 + 0.2, yn, za(yn) + 0.02], [X1, yn, za(yn) + 0.02], [X1, yr, zr + 0.06], [x1 + 0.2, yr, zr + 0.06]], 0.14, 'a')
    bar(tile, f, [ys - 0.3, za(ys) - 0.36], [yr, zr], 0.24, -0.04, 0.26, true, true); bar(tile, f, [yr, zr], [yn, za(yn) - 0.04], 0.24, -0.04, 0.26, true, true) // verges
    post(brick, X1 + 0.55, -10.2, 0.35, 0.45, 4.5, 7.6); if (D) post(stone, X1 + 0.55, -10.2, 0.43, 0.53, 7.6, 7.76)
  }

  // ================================================================ the high roofs, meeting over the crossing
  {
    const o = 0.42, z = 15.45, K: V3 = [XC, YC, ZR], c = (x: number, y: number): V3 => [x, y, z]
    const sw = c(X0 - o, CS + 0.2 - o), nw = c(X0 - o, CN + o), se = c(X1 + o, CS - o), ne = c(X1 + o, CN + o)
    const RW: V3 = [XW - 0.05, YW, ZR], RS: V3 = [XC, YS + 0.3, ZR], RN: V3 = [XC, YN - 0.3, ZR], RE: V3 = [XE - 0.3, YC, ZR]
    const S = (a: V3, b: V3, r: V3, q: V3) => slope(tile, stone, [a, b, r, q], 0.2, '')
    S(c(XW - 0.05, SW - o), sw, K, RW); S(nw, c(XW - 0.05, NW + o), RW, K)
    S(sw, c(X0 - o, YS + 0.3), RS, K); S(c(X1 + o, YS + 0.3), se, K, RS)
    S(ne, c(X1 + o, YN - 0.3), RN, K); S(c(X0 - o, YN - 0.3), nw, K, RN)
    S(se, c(XE - 0.3, CS - o), RE, K); S(c(XE - 0.3, CN + o), ne, K, RE)
    if (D) for (const [a, b] of [[RW, K], [RS, K], [RN, K], [RE, K]] as [V3, V3][]) { const l = Math.hypot(b[0] - a[0], b[1] - a[1]), x = (-(b[1] - a[1]) / l) * 0.17, y = ((b[0] - a[0]) / l) * 0.17, k = (p: V3, s: number, h: number): V3 => [p[0] + x * s, p[1] + y * s, p[2] + h]; for (const s of [-1, 1]) up(tile, [k(a, s, -0.12), k(a, 0, 0.16), k(b, 0, 0.16), k(b, s, -0.12)]) }
    // the nave's west gable, over the roof between the towers
    const w = west(XW), zz = (y: number) => ZR - Math.abs(y - YW) * 1.335
    plane(brick, w, [[-YW - 1.85, zz(YW - 1.85)], [-YW + 1.85, zz(YW - 1.85)], [-YW, ZR]], 0)
    plane(brick, east(XW + 0.01), rect(-3.8, 1.65, 17, 22.42), 0) // the back of the wall between the towers
    for (const s of [-1, 1]) { const e: XY = [-YW + s * 1.75, zz(YW - 1.75)], t: XY = [-YW, ZR + 0.02]; bar(stone, w, s < 0 ? e : t, s < 0 ? t : e, 0.34, -0.3, 0.14, true, true) }
  }

  // ================================================================ NORTH TOWER and the wall between the towers
  {
    const { x0, x1, y0, y1 } = NT, P = bx(x0, x1, y0, y1), Z = [B, 15.1, 18.5, 22.4, 27.55]
    const F: [Face, number, number, string][] = [[west(x0), -y1, -y0, 'w'], [north(y1), -x1, -x0, 'n'], [east(x1), y0, y1, 'e'], [south(y0), x0, x1, 's']]
    for (const [f, a, b, k] of F) for (let i = 0; i < 4; i++) {
      if (k === 'e' && i === 0) { plane(stone, f, rect(a, b, 4, Z[1]), 0); continue }
      if (k === 's' && i < 3) { continue }
      const c = (a + b) / 2, e = 0.7, inn: Cut[] = [], zt = Z[i + 1] - 0.35
      if (k !== 's') {
        if (i === 0 && (D || k === 'w')) inn.push(...[[9.9, 11.3], [2.9, 4.5]].map(([p, q]: number[]): Cut => ({ p: round(c + 0.1, 0.32, p, q, n), d: D ? -0.5 : -0.35, m: win })))
        if (i === 1) inn.push(...twin(f, c, D ? 0.85 : 1.0, 15.75, 17.45))
        if (i === 2) inn.push({ p: round(c, D ? 0.42 : 0.5, 19.0, 21.3, n), d: D ? -0.5 : -0.35, m: win })
        if (i === 3) for (const s of [-1, 1]) inn.push(...twin(f, c + s * 1.3, D ? 0.92 : 1.05, 23.0, 25.85))
      }
      if (!D) { relief(stone, f, rect(a, b, Z[i], Z[i + 1]), 0, inn); continue }
      const top = i === 0 || i === 3 ? zt - 0.55 : zt
      const cuts: Cut[] = [{ p: rect(a + e, b - e, Z[i] + (i ? 0.32 : 1.3), top), d: -0.14, in: inn }]
      relief(stone, f, rect(a, b, Z[i], Z[i + 1]), 0, [...cuts, ...(i === 0 || i === 3 ? frieze(a + e, b - e, zt - 0.02, 11, 0.42) : [])])
    }
    for (const z of [Z[1], Z[2], Z[3]]) string(P, z, 0.15)
    mold(stone, [[x1, y1], [x0, y1], [x0, y0]], [[0.2, B], [0.2, 1.0], [0, 1.25]], false)
    if (D) mold(stone, [[x1, y1], [x0, y1], [x0, y0]], [[0, 6.05], [0.12, 6.1], [0.12, 6.2], [0, 6.35]], false)
    mold(stone, P, [[0, 27.3], [0.22, 27.45], [0.22, 27.62]])
    const c: XY = [(x0 + x1) / 2, (y0 + y1) / 2], e = out(P, 0.34, true).map(([x, y]: XY): V3 => [x, y, 27.62])
    pat.cap(e, false); pat.loft([e, e.map(([x, y]: V3): V3 => [x, y, 27.8])])
    cone(pat, e.map(([x, y]: V3): V3 => [x, y, 27.8]), [c[0], c[1], 35.9])
    if (D) e.forEach((p: V3, i: number) => { const q = e[(i + 1) % 4]; for (const [s, r] of [[p, 0], ...[1, 2, 3, 4, 5].map((k: number): [V3, number] => [[p[0] + ((q[0] - p[0]) * k) / 6, p[1] + ((q[1] - p[1]) * k) / 6, 0], k])] as [V3, number][]) { // standing seams and hips
      const lim = r ? 1 - Math.abs(r / 6 - 0.5) * 2 : 1, w = r ? 0.05 : 0.09, dx = (q[0] - p[0]) / 8, dy = (q[1] - p[1]) / 8, l = Math.hypot(dx, dy), nx = r ? dy / l : (s[0] - c[0]) / 5.4, ny = r ? -dx / l : (s[1] - c[1]) / 5.4, tx = (r ? dx / l : -ny) * w, ty = (r ? dy / l : nx) * w
      const g: V3 = r ? [s[0] + -nx * 3.85 * lim, s[1] - ny * 3.85 * lim, 27.8 + 8.1 * lim * 0.86]  : [c[0] + (s[0] - c[0]) * 0.05, c[1] + (s[1] - c[1]) * 0.05, 35.495], b: V3 = [s[0], s[1], 27.8], h = 0.09
      const inn = r ? 0 : 0.12, L = (v: V3, m: number): V3 => [v[0] + tx * m - nx * inn, v[1] + ty * m - ny * inn, v[2]], U = (v: V3): V3 => [v[0] + nx * h, v[1] + ny * h, v[2] + h * 0.5]
      facing(pat, [L(b, -1), U(b), U(g), L(g, -1)], [b[0] + nx * 9 - tx * 90, b[1] + ny * 9 - ty * 90, 40]); facing(pat, [U(b), L(b, 1), L(g, 1), U(g)], [b[0] + nx * 9 + tx * 90, b[1] + ny * 9 + ty * 90, 40]); if (!r) facing(pat, [L(g, -1), U(g), L(g, 1)], [c[0], c[1], 999])
    } })
    lathe(pat, c[0], c[1], [[0.16, 35.5], [0.09, 36.0], [0.09, 36.5]], D ? 8 : 4)
    lathe(stone, c[0], c[1], D ? [[0, 36.45], [0.24, 36.55], [0.34, 36.79], [0.24, 37.03], [0, 37.13]] : [[0, 36.4], [0.4, 36.8], [0, 37.2]], D ? 10 : 6)
    plane(stone, south(y0), rect(x0, x0 + 0.3, B, Z[3]), 0) // the return beside the link
    plane(stone, south(y0), rect(XW - 0.1, x1, 17, Z[3]), 0) // and over the nave roof
    // between the towers
    const f = west(x0 + 0.12), a = -y0, b = 3.85, m = 0.75, cuts: Cut[] = []
    cuts.push(...(D ? [-1.6, -0.8, 0, 0.8, 1.6] : [-1.2, 0, 1.2]).map((o: number): Cut => ({ p: rect(m + o - (D ? 0.24 : 0.36), m + o + (D ? 0.24 : 0.36), 19.3, 21.6), d: D ? -0.45 : -0.3, m: win })), ...twin(f, m, D ? 0.8 : 1.0, 15.75, 17.35))
    if (D) { const r = 1.4, zc = 11.0; cuts.push({ p: disc(m, zc, r, 18), d: -0.2, in: [{ p: disc(m, zc, 0.24, 8), d: -0.5, m: win }, ...[0, 1, 2, 3, 4, 5, 6, 7].map((i: number): Cut => { const t = (i * Math.PI) / 4; return { p: disc(m + 0.8 * Math.cos(t), zc + 0.8 * Math.sin(t), 0.25, 8), d: -0.5, m: win } })] }); band(stone, f, disc(m, zc, r, 18), 0.16, 0, 0.1, true, true) } else { cuts.push({ p: disc(m, 11.0, 1.35, 10), d: -0.3, m: win }); strip(stone, f, [m - 1.3, 11], [m + 1.3, 11], 0.24, -0.22); strip(stone, f, [m, 9.7], [m, 12.3], 0.24, -0.22) }
    if (D) cuts.push(...[-0.75, 0, 0.75].map((o: number): Cut => ({ p: round(m + o, 0.28, 5.1, o ? 6.7 : 7.0, 5), d: -0.35, m: win })))
    const rw = D ? [[1.65, -0.18], [1.45, -0.36], [1.25, -0.54]] : [[1.55, -0.25]]
    const port = (i: number): Cut => i < rw.length ? { p: round(m, rw[i][0], 0.2 + i * 0.01, 3.3 + rw[i][0] * 0.95, D ? 7 : 4), d: rw[i][1], in: [port(i + 1)] } : { p: round(m, 1.02, 0.25, 4.15, D ? 7 : 4), d: -0.8, m: cop, side: stone }
    cuts.push(port(0))
    relief(stone, f, rect(a, b, B, 22.4), 0, cuts)
    if (D) { strip(stone, f, [m, 0.3], [m, 4.0], 0.07, -0.73); ext(stone, f, [[0, 8.2], [0.12, 8.25], [0.12, 8.35], [0, 8.5]], a, b, [3]) }
    for (const z of [Z[1], Z[2]]) ext(stone, f, [[0, z - 0.2], [0.24, z - 0.14], [0.24, z + 0.02], [0, z + 0.22]], a, b, [3])
    // its flat roof behind the pierced parapet
    up(stone, [[x0 + 0.5, -3.75, 22.42], [XW + 0.02, -3.75, 22.42], [XW + 0.02, y0, 22.42], [x0 + 0.5, y0, 22.42]])
    ext(stone, f, [[-0.45, 22.4], [0.2, 22.4], [0.2, 22.55], [0, 22.68], [-0.45, 22.68]], a, b, [4]); plane(stone, f, rect(a, b, 22.4, 22.68), -0.45, [], true)
    ext(stone, f, [[-0.4, 23.55], [0.1, 23.55], [0.1, 23.72], [-0.4, 23.72]], a, b)
    if (D) { const k = 6, w = (b - a) / k; for (let i = 0; i <= k; i++) box(stone, f, a + i * w - 0.07, a + i * w + 0.07, 22.68, 23.55, -0.28, -0.02, 'tb'), plane(stone, f, rect(a + i * w - 0.07, a + i * w + 0.07, 22.68, 23.55), -0.28, [], true); for (let i = 0; i < k; i++) { const u = a + i * w; bar(stone, f, [u + 0.07, 22.7], [u + w - 0.07, 23.53], 0.12, -0.24, -0.06, true, true); bar(stone, f, [u + 0.07, 23.53], [u + w - 0.07, 22.7], 0.12, -0.23, -0.07, true, true) } } else { plane(stone, f, rect(a, b, 22.68, 23.55), -0.05); plane(stone, f, rect(a, b, 22.68, 23.55), -0.35, [], true) }
  }

  // ================================================================ SPIRE TOWER
  {
    const Z = [B, 5.1, 10.1, 14.6, 19.0, 25.1], H = [4.12, 4.06, 3.99, 3.93, 3.86]
    const sq = (h: number): XY[] => bx(TX - h, TX + h, TY - h, TY + h)
    const faces = (h: number): [Face, number, string][] => [[south(TY - h), TX, 's'], [west(TX - h), -TY, 'w'], [north(TY + h), -TX, 'n'], [east(TX + h), TY, 'e']]
    for (let i = 0; i < 5; i++) {
      for (const [f, c, k] of faces(H[i])) {
        const cuts: Cut[] = [], sl = (u: number, hw: number, z0: number, z1: number) => cuts.push({ p: round(u, hw, z0, z1, n), d: D ? -0.45 : -0.3, m: win })
        if (k === 's' && i === 3) sl(c + 0.9, 0.34, 16.1, 18.3)
        if (k === 's' && i === 1) sl(c + 0.9, 0.34, 7.6, 9.4)
        if (k === 'w' && i === 4) sl(c - 0.3, 0.3, 22.1, 23.5)
        relief(i === 0 && k === 's' ? brick : stone, f, rect(c - H[i], c + H[i], Z[i], Z[i + 1]), 0, cuts)
      }
      if (i < 4) string(sq(H[i]), Z[i + 1], 0.14)
    }
    // the dark weathered band, then the upper stages
    mold(stone, sq(3.86), [[0, 24.95], [0.18, 25.05], [0.18, 25.3], [0.05, 25.5], [0.02, 26.6], [0.12, 26.7], [0.12, 26.85], [-0.42, 27.15]])
    const U = [{ h: 3.45, z0: 27.1, z1: 31.3 }, { h: 3.06, z0: 31.3, z1: 36.7 }, { h: 2.95, z0: 36.7, z1: 45.25 }]
    U.forEach((q: { h: number; z0: number; z1: number }, i: number) => {
      for (const [f, c] of faces(q.h)) {
        const cuts: Cut[] = []
        if (i === 0) { // paired louvred openings under a blind arcade
          for (const s of [-1, 1]) cuts.push(D ? { p: round(c + s * 0.8, 0.55, 27.6, 30.0, 6), d: -0.15, in: [{ p: round(c + s * 0.8, 0.36, 27.65, 29.8, 6), d: -0.45, m: cop }] } : { p: round(c + s * 0.85, 0.5, 27.6, 30.0, 2), d: -0.3, m: cop })
          if (D) { cuts.push(...[-2, -1, 0, 1, 2].map((k: number): Cut => ({ p: round(c + k * 0.95, 0.3, 30.2, 30.95, 4), d: -0.14 }))); for (const s of [-1, 1]) cuts.push({ p: round(c + s * 2.15, 0.36, 27.65, 29.8, 5), d: -0.14 }) }
          if (D) for (const s of [-1, 1]) for (let z = 27.9; z < 29.4; z += 0.3) strip(stone, f, [c + s * 0.8 - 0.33, z], [c + s * 0.8 + 0.33, z], 0.09, -0.38)
        }
        if (i === 1) { // the dial between four rosettes
          const zc = 34.25, r = 1.6, k = D ? 24 : 8
          if (D) { plate(stone, f, disc(c, zc, r, k), 0, 0.1); band(stone, f, disc(c, zc, r, k), 0.16, 0, 0.2, true, true); plate(cop, f, disc(c, zc, 0.72, 16), 0.1, 0.16); plate(stone, f, disc(c, zc, 0.2, 8), 0.16, 0.24)
            for (let j = 0; j < 12; j++) { const a = (j * Math.PI) / 6; strip(cop, f, [c + Math.cos(a) * r * 0.6, zc + Math.sin(a) * r * 0.6], [c + Math.cos(a) * r * 0.9, zc + Math.sin(a) * r * 0.9], j % 3 ? 0.13 : 0.22, 0.17) }
            for (const [a, l] of [[1.1, 0.86], [0.25, 0.56]]) for (const [g, h] of [[-0.3, 0.42], [0.42, l]]) strip(g < 0 ? stone : cop, f, [c + Math.cos(a) * r * g, zc + Math.sin(a) * r * g], [c + Math.cos(a) * r * h, zc + Math.sin(a) * r * h], 0.12, a > 1 ? 0.3 : 0.25)
            for (const sx of [-1, 1]) for (const sz of [-1, 1]) band(stone, f, disc(c + sx * 1.62, zc + sz * 1.62, 0.2, 8), 0.14, 0, 0.12, true, true)
          } else { plate(stone, f, disc(c, zc, r + 0.12, k), 0, 0.12); plane(cop, f, disc(c, zc, r * 0.56, 8), 0.2) }
        }
        if (i === 2) { // belfry window: louvres below, tracery above
          const g = (h: number, z0: number, zt: number) => arch(c, h, z0, zt - h * 1.7, zt, D ? 7 : 3), zs = 42.1
          if (D) {
            cuts.push({ p: g(1.42, 37.85, 45.0), d: -0.16, in: [{ p: g(1.2, 37.9, 44.65), d: -0.32, in: [{ p: g(1.0, 37.95, 44.3), d: -0.75, m: cop }] }] })
            for (let z = 38.2; z < zs - 0.1; z += 0.42) ext(cop, f, [[-0.75, z + 0.2], [-0.5, z], [-0.5, z + 0.07], [-0.75, z + 0.29]], c - 0.98, c + 0.98, [3], 'lr')
            for (const o of [-0.33, 0.33]) box(stone, f, c + o - 0.07, c + o + 0.07, 37.95, zs + 0.2, -0.7, -0.4, 'b')
            for (const o of [-0.67, 0, 0.67]) { strip(stone, f, [c + o - 0.3, zs], [c + o, zs + 0.55], 0.12, -0.42); strip(stone, f, [c + o, zs + 0.55], [c + o + 0.3, zs], 0.12, -0.42) }
            for (const [o, z] of [[-0.42, 43.0], [0.42, 43.0], [0, 43.62]]) plane(stone, f, disc(c + o, z, 0.36, 10), -0.4, [disc(c + o, z, 0.23, 10)])
          } else { cuts.push({ p: g(1.12, 37.9, 44.6), d: -0.35, m: cop }); for (const o of [-0.38, 0.38]) strip(stone, f, [c + o, 38], [c + o, zs + 0.5], 0.18, -0.27); strip(stone, f, [c - 0.95, zs], [c + 0.95, zs], 0.2, -0.26); plane(stone, f, disc(c, 43.1, 0.5, 6), -0.26, [disc(c, 43.1, 0.27, 6)]) }
          if (D) for (const s of [-1, 1]) for (let z = 37.1, j = 0; z < 44.8; z += 0.62, j++) { const l = j % 2 ? 0.55 : 0.8; plate(stone, f, s < 0 ? rect(c - q.h, c - q.h + l, z, z + 0.62) : rect(c + q.h - l, c + q.h, z, z + 0.62), 0, 0.07) }
        }
        relief(stone, f, rect(c - q.h, c + q.h, q.z0, q.z1), 0, cuts)
      }
      if (i < 2) mold(stone, sq(q.h), [[0, q.z1 - 0.3], [0.24, q.z1 - 0.18], [0.24, q.z1 + 0.02], [i ? -0.11 : -0.39, q.z1 + 0.24]])
    })
    // parapet
    mold(stone, sq(2.95), D ? [[0, 44.95], [0.2, 45.12], [0.2, 45.28], [0.06, 45.4], [0.06, 46.3], [0.16, 46.35], [0.16, 46.5], [-0.3, 46.5], [-0.3, 45.6]] : [[0, 44.95], [0.2, 45.12], [0.06, 45.4], [0.12, 46.5], [-0.3, 46.5], [-0.3, 45.6]])
    stone.cap(sq(2.7).map(([x, y]: XY): V3 => [x, y, 45.6]), true)
    if (D) for (const [f, c] of faces(3.01)) for (let i = 0; i < 9; i++) plate(stone, f, rect(c - 2.32 + i * 0.52, c - 2.08 + i * 0.52, 45.42, 46.28), 0, 0.09)
    for (const [sx, sy] of [[1, 1], [-1, 1], [-1, -1], [1, -1]]) { // corner posts and the beasts leaning out from them
      const x = TX + sx * 2.78, y = TY + sy * 2.78, a = Math.atan2(sy, sx)
      post(stone, x, y, 0.36, 0.36, 44.2, 46.95, 0, 'tb'); if (D) post(stone, x, y, 0.44, 0.44, 46.85, 47.02)
      const p = (r: number, z: number, w: number): V3[] => { const c = Math.cos(a), s = Math.sin(a); return [[x + c * r + s * w, y + s * r - c * w, z], [x + c * r - s * w, y + s * r + c * w, z]] }
      const sec: [number, number][] = D ? [[-0.3, 47.0], [0.25, 47.0], [0.85, 47.55], [1.25, 47.75], [1.3, 47.98], [0.9, 48.1], [0.45, 47.95], [-0.1, 47.75]] : [[-0.3, 46.9], [0.25, 46.9], [1.28, 47.8], [0.9, 48.1], [-0.1, 47.75]]
      const L = sec.map(([r, z]: [number, number]) => p(r, z, D && r > 1.2 ? 0.1 : 0.2))
      L.forEach((q: V3[], i: number) => { const s = L[(i + 1) % L.length]; fan(stone, [q[0], q[1], s[1], s[0]]) }); fan(stone, L.map((q: V3[]) => q[0])); fan(stone, L.map((q: V3[]) => q[1]).reverse())
      if (D) for (const w of [-1, 1]) fan(stone, w > 0 ? [p(0.75, 48.0, 0.18)[0], p(0.95, 48.0, 0.18)[0], p(0.8, 48.4, 0.22)[0]] : [p(0.95, 48.0, 0.18)[1], p(0.75, 48.0, 0.18)[1], p(0.8, 48.4, 0.22)[1]])
    }
    // spire: an octagonal drum, the flared foot, the slender needle
    const k8 = 1 / Math.cos(Math.PI / 8), P8 = (q: XY[]): XY[] => q.map(([r, z]: XY): XY => [r * k8, z])
    lathe(cop, TX, TY, P8([[2.38, 45.6], [2.38, 48.75]]), 8, Math.PI / 8, false)
    lathe(cop, TX, TY, P8([[2.38, 48.7], ...(D ? [[2.62, 48.78]] as XY[] : []), [2.62, 48.95], [2.04, 49.8], [1.1, 60], [0.6, 65.2], [0.14, 69.6]]), 8, Math.PI / 8, true)
    if (D) for (let i = 0; i < 8; i++) { // rolls on the hips, little hatches on the faces
      const a = Math.PI / 8 + (i * Math.PI) / 4, c = Math.cos(a), s = Math.sin(a), pr: XY[] = P8([[2.62, 48.95], [2.04, 49.8], [1.1, 60], [0.6, 65.2], [0.14, 69.6]])
      for (let j = 0; j + 1 < pr.length; j++) { const w = 0.07, v = (q: XY, o: number, t: number): V3 => [TX + c * (q[0] + o) - s * t, TY + s * (q[0] + o) + c * t, q[1]]; fan(cop, [v(pr[j], -0.04, -w), v(pr[j], 0.09, 0), v(pr[j + 1], 0.09, 0), v(pr[j + 1], -0.04, -w)]); fan(cop, [v(pr[j], 0.09, 0), v(pr[j], -0.04, w), v(pr[j + 1], -0.04, w), v(pr[j + 1], 0.09, 0)]) }
      if (i % 2 === 0) { const b = (i * Math.PI) / 4; for (const [z, r] of [[50.7, 2.02], [58.6, 1.27], [63.4, 0.8]]) post(cop, TX + Math.cos(b) * (r - 0.05), TY + Math.sin(b) * (r - 0.05), 0.12, 0.18, z, z + 0.5, b) }
    }
    lathe(pat, TX, TY, D ? [[0.15, 69.4], [0.13, 70.0], [0.24, 70.1], [0.1, 70.25], [0.08, 71.0]] : [[0.2, 69.4], [0.1, 70.9]], D ? 8 : 4)
    if (D) for (let i = 0; i < 8; i++) { const a = (i * Math.PI) / 4, c = Math.cos(a), s = Math.sin(a), v = (r: number, z: number, t: number): V3 => [TX + c * r - s * t, TY + s * r + c * t, z]; for (const q of [[v(0.1, 70.1, -0.05), v(0.1, 70.1, 0.05), v(0.34, 70.3, 0.06), v(0.46, 70.75, 0), v(0.34, 70.3, -0.06)]]) { fan(stone, q); fan(stone, [...q].reverse()) } }
    lathe(stone, TX, TY, D ? [[0, 70.9], [0.2, 71.0], [0.29, 71.2], [0.2, 71.4], [0, 71.5]] : [[0, 70.3], [0.45, 70.9], [0, 71.5]], D ? 10 : 5)
    post(pat, TX, TY, 0.05, 0.05, 71.4, 72.8)

    // the buttresses of 1644: a pier round the south-west corner, one beside the link
    const x0 = TX - 3.95, y0 = TY - 3.95, sw = (dw: number, ds: number): XY[] => [[-25.75, y0 + 0.5], [x0 + 0.5, y0 + 0.5], [x0 + 0.5, -9.15], [x0 - dw, -9.15], [x0 - dw, -11.55], [-28.25, y0 - ds], [-25.75, y0 - ds]]
    const nb = (d: number): XY[] => bx(x0 - d, x0 + 0.5, -5.3, -3.25)
    const lv = (q: (i: number) => XY[], zs: number[], w: number[]) => zs.map((z: number, i: number) => ({ p: q(i), z0: i ? zs[i - 1] + w[i - 1] : B, z1: z }))
    const dw = [1.8, 1.66, 1.48, 1.28, 0.95], ds = [1.35, 1.25, 1.14, 1.0, 0.75]
    const lo = [0, 2, 4]
    pile(stone, stone, D ? lv((i: number) => sw(dw[i], ds[i]), [5.1, 10.1, 14.6, 19.0, 23.4], [0.25, 0.3, 0.35, 0.45]) : lv((i: number) => sw(dw[lo[i]], ds[lo[i]]), [5.1, 14.6, 23.4], [0.5, 0.7]), [...sw(-0.15, -0.15).slice(0, 4), [x0 + 0.15, -11.35], [-28.1, y0 + 0.15], [-25.75, y0 + 0.15]], 24.9)
    pile(stone, stone, lv((i: number) => nb([1.8, 1.62, 1.42][i]), [5.1, 10.1, 15.4], [0.25, 0.3]), nb(0.35), 19.0, D)
    pile(stone, stone, [{ p: nb(0.35), z0: 19.0, z1: 23.6 }], bx(x0 + 0.5, x0 + 0.5, -5.3, -3.25), 24.4, false)
    // what is left of the south aisle's west wall
    pile(brick, stone, [{ p: bx(-21.6, -19.85, -15.75, -11), z0: B, z1: 4.0 }, { p: bx(-21.5, -19.95, -15.6, -11), z0: 4.2, z1: 13.3 }], bx(-20.72, -20.72, -15.0, -11), 14.3)
    if (D) { post(brick, -20.2, -15.35, 0.25, 0.25, 13.3, 14.5); cone(stone, quadRing(-20.2, -15.35, 0.32, 0.32, 14.5), [-20.2, -15.35, 15.2]); stone.cap(quadRing(-20.2, -15.35, 0.32, 0.32, 14.5), false) }
  }
  return M
}

const spec = (m: Mats): [Part, MaterialSpec][] => [
  [m.brick, finish('brick', 0xa66c56)],
  [m.stone, finish('bremen-sandstone', 0xa89880)],
  [m.tile, finish('red-tile', 0xab664f)],
  [m.pat, finish('verdigris', 0x96c3ae)],
  [m.cop, finish('brown-copper', 0x7c544c)],
  [m.win, PALETTE.window],
]
if (import.meta.main) {
  const id = 'bremen-st-stephani'
  save(`models/${id}.glb`, id, spec(build(false)), [OX, OY, B])
  save(`models/${id}.detail.glb`, id, spec(build(true)), [OX, OY, B])
}
