/**
 * Propsteikirche St. Johann, Bremen: the Franciscans' brick hall church in the
 * Schnoor. No tower, but a west gable in three tiers of paired blind niches, two
 * corner turrets, a long choir and a tall copper ridge turret. Way 164166394,
 * Q873562. The choir, the little annex on the lane and the low passage with the
 * steel entrance on the south side all touch it and belong to its outline.
 *
 *   bun generators/bremen-st-johann.ts      (after bremen-st-martini.ts, whose kit it imports)
 *
 * Frame: x along the church towards the choir (compass 123.6), y towards the
 * lane (33.6), z up; placed with bearing 33.6 about the outline's centroid.
 *
 * Sources
 * - Plan: OpenStreetMap way 164166394 and its building parts (ODbL facts only).
 * - Heights: LoD2 building model of Bremen, Landesamt GeoInformation Bremen,
 *   CC BY 4.0, https://gdi2.geo.bremen.de/inspire/download/LoD/data/LOD2_CITYGML_HB.zip
 * - Roofs from above: DOP20 orthophoto 2023, Landesamt GeoInformation Bremen,
 *   CC BY 4.0, https://geodienste.bremen.de/wms_dop20_2023
 * - https://de.wikipedia.org/wiki/St._Johann_(Bremen): gable of three storeys with
 *   paired pointed niches, the hexagram roundel (1878), the stone cross.
 * - Photos, https://commons.wikimedia.org/wiki/Category:St._Johann_(Bremen)
 *   Bin im Garten, CC BY-SA 3.0: Probsteikirche St. Johann Bremen stitched 2009.jpg
 *   Karlunun, CC BY-SA 4.0: Bremen St Johann NW Klostertorstr 2802 201409.jpg
 *   Matthias Süßen, CC BY-SA 4.0: St. Johann (Bremen) 2025-10-msu--7853.jpg
 *   Ulamm, CC BY-SA 4.0: 1080518 Westgiebel v SW; 1080526 Westgiebel nah; 1080522
 *   Schiff S v W; 1080527 Schiff O v N; 1080532 Chor v NO; 1080533 gesamt v ONO;
 *   1080546 Chor v SO; 1080557 Schiff S v SW; 1080559 Chor v SW; Bremen St.
 *   Johann 2020-04-08(097 and (099); St-Johann HB Giebeldreieck; St-Johann HB2;
 *   St Johann Schnoor 20151230
 *
 * The gable, counted in "1080526 Westgiebel nah": lowest tier nine fields with two
 * heads each (18), a hatch in the middle one; second tier six fields (12) and a
 * single niche on either side, small lights in the second and fifth field; third
 * tier three fields (6) and two singles, a light in the middle; then the roundel.
 *
 * Measured: outline and buttresses (OSM); eaves, ridges, slopes, turret tip
 * 52.4 m (LoD2); the gable's tiers, west windows, doors, corner turrets (camera
 * fit of 1080526 against outline and LoD2: about +-0.5 m, and some control points
 * missed by more); ridge turret stages (camera fit of the 2025 photo).
 * Height conflict: OSM gives the ridge turret 47 m, LoD2 52.4 m. The 2025 photo,
 * fitted with the focal length in its EXIF (16 mm), gives the vane 50.5 to 51.9,
 * the ball 48.7 to 49.9 and the spire's foot 32.3 to 32.9 (LoD2 33.1), with up to
 * 19 px left over at one ridge end. LoD2 is used.
 * Estimated: relief depths; sills and heads of the side windows (+-0.5 m); the
 * annex front (its gables scaled in 1080533); the niches of the east gable's
 * south half (mirrored from the north); colours, sampled in the photos.
 * Not certain: the choir's south side below 5 m, hidden by the offices; the length
 * and height of the passage behind the entrance (outline and LoD2 only).
 * Simplified: the herringbone grounds are zigzag courses, the tracery is one
 * pattern per window size; the turrets' gilt balls are in sandstone and the
 * weathered steel is in the roof brown (six materials).
 *
 * Seam: the office way 68969348 runs along the choir's south wall and the nave's
 * south-east corner. Our walls stand 0.6 m inside the shared line. The low link
 * at (6.6..8.4, -10..-11.4) joins the passage to the offices; it belongs to the
 * church's outline and also ends 0.6 m short of them.
 * Left out: offices, canopy way 1208331274, trees, railings, bicycles.
 *
 * Ground: z = 0 is the lowest map terrain under the plan (7.22 m NHN).
 * No night photo in an open licence shows floodlights: none are set.
 */
import { Part, type MaterialSpec, type V3 } from './mesh'
import { PALETTE, finish } from './palette'
import { type Cut, type Face, type XY, arch, at, band, bar, blunt, box, disc, east, ext, faceAt, facing, fan, lancet, lathe, north, open, plane, plate, post, rect, relief, rim, ring, round, save, side, slope, south, strip, triangulate, up, west } from './bremen-st-martini'

// ================================================================ levels and plan
// x towards the choir (south-east by east), y towards the Franziskanerstrasse; heights above 7.22 m NHN, the LoD2 model's ground.
const OX = -2.57, OY = -0.09 // the outline's centroid
const B = 0 // z = 0 of the model: the lowest map terrain under the footprint
const XW = -27.05, XE = 4.8, YS = -10.2, YN = 9.55, YR = (YS + YN) / 2 // nave
const ZR = 30.7, K = 1.42, ZW = 16.55, ZS = 15.3 // ridge, slope, wall top, foot of the west gable
const CS = -5.15, CN = 5.4, CR = 24.2, CE = 16.05 // choir: walls, ridge, eaves
const TX = 1.05, TY = YR // ridge turret

type Mats = { brick: Part; stone: Part; white: Part; tile: Part; pat: Part; win: Part }

export function build(D: boolean): Mats {
  const M: Mats = { brick: new Part(), stone: new Part(), white: new Part(), tile: new Part(), pat: new Part(), win: new Part() }
  const { brick, stone, white, tile, pat, win } = M
  const N = D ? 5 : 2
  const fw = west(XW), fs = south(YS), fn = north(YN), fe = east(XE)
  const roof = (y: number) => ZR - K * Math.abs(y - YR)

  /** A tall traceried window between stepped jambs; `foot` closes the lights below that height with panels. */
  function window(f: Face, c: number, hw: number, z0: number, zt: number, lights = 3, rose = 0, foot = 0): Cut[] {
    const zs = zt - hw * 1.6, lw = (2 * hw) / lights, w = D ? hw * 0.34 : 0.2
    if (!D) {
      for (let k = 1; k < lights; k++) strip(stone, f, [c - hw + lw * k, z0 + 0.05], [c - hw + lw * k, zs + 0.1], 0.15, -0.22)
      strip(stone, f, [c - hw * 0.8, zs + hw * 0.15], [c, zs + hw * 0.85], 0.15, -0.22); strip(stone, f, [c, zs + hw * 0.85], [c + hw * 0.8, zs + hw * 0.15], 0.15, -0.22)
      if (foot) plane(stone, f, rect(c - hw, c + hw, z0 + 0.02, foot), -0.2)
      return [{ p: lancet(c, hw, z0, zt, 2), d: -0.3, m: win, side: stone }]
    }
    const g = -0.62, b = g + 0.08
    for (let k = 1; k < lights; k++) strip(stone, f, [c - hw + lw * k, z0 + 0.1], [c - hw + lw * k, zs + 0.05], 0.12, b)
    for (let k = 0; k < lights; k++) { const a = c - hw + lw * k; strip(stone, f, [a + 0.03, zs], [a + lw / 2, zs + lw * 0.8], 0.1, b); strip(stone, f, [a + lw / 2, zs + lw * 0.8], [a + lw - 0.03, zs], 0.1, b) }
    if (rose) { // the west window: a great cross-shaped figure between four circles
      for (const [x, z, r] of [[0, 1.62, 0.36], [-0.42, 1.12, 0.26], [0.42, 1.12, 0.26], [0, 0.72, 0.24], [-0.66, 0.72, 0.17], [0.66, 0.72, 0.17]] as V3[]) plane(stone, f, disc(c + x * hw, zs + z * hw * 0.92, r * hw + 0.07, 10), b + 0.01, [disc(c + x * hw, zs + z * hw * 0.92, r * hw - 0.02, 10)])
      for (const s of [-1, 1]) strip(stone, f, [c, zs + hw * 0.4], [c + s * hw * 0.72, zs + hw * 1.0], 0.1, b)
    } else {
      const cr = hw * 0.36, cz = zs + hw * 1.02
      plane(stone, f, disc(c, cz, cr + 0.09, 10), b + 0.01, [disc(c, cz, cr, 10)])
      for (const a of [0.25, 0.75, 1.25, 1.75]) strip(stone, f, [c + Math.cos(a * Math.PI) * cr * 0.45, cz + Math.sin(a * Math.PI) * cr * 0.45], [c + Math.cos(a * Math.PI) * cr, cz + Math.sin(a * Math.PI) * cr], 0.09, b)
      if (lights > 2) for (const s of [-1, 1]) strip(stone, f, [c + s * lw * 0.35, zs + lw * 0.8], [c + s * hw * 0.78, zs + hw * 0.5], 0.09, b)
    }
    const nb = Math.max(3, Math.round((zs - z0) / 1.05))
    for (let k = 1; k < nb; k++) { const z = z0 + ((zs - z0) * k) / nb; strip(stone, f, [c - hw + 0.03, z], [c + hw - 0.03, z], k === Math.round(nb * 0.38) ? 0.16 : 0.05, b - 0.015) }
    if (foot) { plane(stone, f, rect(c - hw, c + hw, z0 + 0.06, foot), b - 0.03); strip(tile, f, [c, z0 + 0.1], [c, foot], 0.05, b + 0.03 + 0.06); strip(tile, f, [c - hw + 0.02, (z0 + foot) / 2], [c + hw - 0.02, (z0 + foot) / 2], 0.05, b + 0.09) }
    ext(stone, f, [[0, z0 - 0.3], [0.22, z0 - 0.3], [0.22, z0 - 0.16], [0, z0 + 0.04]], c - hw - w - 0.12, c + hw + w + 0.12, [3])
    band(brick, f, open(lancet(c, hw + w, z0 + 0.05, zt + w * 1.45, N)), 0.17, 0, 0.09, true)
    return [{ p: lancet(c, hw + w, z0 + 0.05, zt + w * 1.45, N), d: -0.2, in: [{ p: lancet(c, hw + w / 2, z0 + 0.07, zt + w * 0.72, N), d: -0.4, in: [{ p: lancet(c, hw, z0 + 0.09, zt, N), d: g, m: win, side: stone }] }] }]
  }
  /** A buttress with stone weatherings: [depth, top] from the ground up. */
  function buttress(f: Face, u: number, w: number, steps: XY[], zt: number, back = -0.35, foot = 0, from = B) {
    if (!D) steps = steps.slice(-2)
    const sec: XY[] = [[back, from]], kind: number[] = [9]
    steps.forEach(([d, z]: XY, i: number) => { const z0 = i ? steps[i - 1][1] + (steps[i - 1][0] - d) * 1.3 : from; if (i) kind.push(1); sec.push([d, z0]); kind.push(0); sec.push([d, z]) })
    kind.push(1); sec.push([0, zt]); kind.push(1); sec.push([back, zt]); kind.push(9)
    for (let i = 0; i < sec.length; i++) { const a = sec[i], b = sec[(i + 1) % sec.length]; if (kind[i] === 9) continue; (kind[i] ? stone : brick).quad(at(f, u - w / 2, a[1], a[0]), at(f, u + w / 2, a[1], a[0]), at(f, u + w / 2, b[1], b[0]), at(f, u - w / 2, b[1], b[0])) }
    for (const t of triangulate(sec)) { fan(brick, t.map((q: XY) => at(f, u - w / 2, q[1], q[0]))); fan(brick, [...t].reverse().map((q: XY) => at(f, u + w / 2, q[1], q[0]))) }
    if (D) for (const [d, z] of steps) box(stone, f, u - w / 2 - 0.09, u + w / 2 + 0.09, z - 0.1, z + 0.08, -0.3, d + 0.13)
    if (D && foot) ext(stone, f, [[-0.3, foot - 0.16], [steps[0][0] + 0.13, foot - 0.16], [steps[0][0] + 0.13, foot - 0.04], [steps[0][0] - 0.02, foot + 0.16], [-0.3, foot + 0.16]], u - w / 2 - 0.12, u + w / 2 + 0.12, [4])
  }
  const string = (f: Face, a: number, b: number, z: number, out = 0.16, m = stone) => ext(m, f, [[0, z - 0.16], [out, z - 0.12], [out, z], [0, z + 0.2]], a, b, [3])
  const pipe = (f: Face, u: number, z0: number, z1: number) => { if (D) { box(tile, f, u - 0.08, u + 0.08, z0, z1, 0, 0.2) } }
  const steps = (f: Face, c: number, hw: number, z: number, n: number, d0 = 0) => { for (let k = 0; k < n; k++) box(stone, f, c - hw - k * 0.32, c + hw + k * 0.32, B, z - (z / n) * k * 0.86, -0.05, d0 + 0.5 + k * 0.36) }

  // ================================================================ WEST FRONT
  // the corner masses, each a slanting block with a flat top, from the side wall round to the front
  const NM: XY[] = [[-25.5, YN], [-26.9, 11.4], [-28.8, 10.1], [XW, 7.75]], SM: XY[] = [[XW, -8.0], [-29.3, -9.7], [-27.9, -11.7], [-25.9, YS]]
  for (const [Q, w] of [[NM, 1], [SM, 1]] as [XY[], number][]) {
    for (let i = 0; i < 3; i++) {
      const [f, h] = side(Q[i], Q[i + 1]), cuts: Cut[] = []
      if (i === w) for (const z of [6.4, 10.2]) if (D) cuts.push({ p: rect(-0.09, 0.09, z, z + 0.75), d: -0.3, m: tile })
      relief(brick, f, rect(-h, h, B, 15.75), 0, cuts)
      ext(stone, f, [[0, 15.62], [0.14, 15.62], [0.14, 15.8], [0, 15.92]], -h - (i ? 0.08 : 0), h + (i < 2 ? 0.08 : 0), [3])
      ext(stone, f, [[0, 3.0], [0.18, 3.0], [0.18, 3.14], [0, 3.4]], -h - (i ? 0.1 : 0), h + (i < 2 ? 0.1 : 0), [3])
    }
    // the top runs back under the turret and into the roof
    const z = 15.9, q = Q === NM ? [...Q, [-26.4, 7.75], [-25.4, 9.0]] as XY[] : [...Q, [-25.4, -9.4], [-26.4, -8.0]] as XY[]
    for (const t of triangulate(q)) up(stone, t.map(([x, y]: XY): V3 => [x, y, z]))
  }
  {
    const c0 = -YR, cuts: Cut[] = []
    cuts.push(...window(fw, c0, 1.6, 8.0, 14.3, 4, 1))
    for (const s of [-1, 1]) cuts.push(...window(fw, c0 + s * 6.55, 0.76, 4.95, 14.0, 2))
    // the portal: two brick orders, a sandstone frame, tracery over the lintel
    if (D) {
      cuts.push({ p: blunt(c0, 1.72, 0.9, 6.75, 6), d: -0.25, in: [{ p: blunt(c0, 1.5, 0.92, 6.45, 6), d: -0.5, in: [{ p: blunt(c0, 1.3, 0.94, 6.15, 6), d: -0.62, m: stone, side: stone, in: [{ p: rect(c0 - 0.95, c0 + 0.95, 0.96, 3.5), d: -0.95, m: tile, side: stone }, { p: blunt(c0, 1.02, 3.86, 5.85, 5), d: -0.9, m: win, side: stone }] }] }] })
      band(brick, fw, open(blunt(c0, 1.72, 0.9, 6.75, 6)), 0.18, 0, 0.1, true)
      for (let k = 0; k < 6; k++) { const a = Math.PI / 6 + (k * Math.PI) / 3, r = 0.36; plane(stone, fw, disc(c0 + Math.cos(a) * r, 4.72 + Math.sin(a) * r, 0.24, 7), -0.8 + (k % 2) * 0.012, [disc(c0 + Math.cos(a) * r, 4.72 + Math.sin(a) * r, 0.17, 7)]) }
      for (const s of [-1, 1]) for (const z of [1.7, 2.9]) strip(pat, fw, [c0 + s * 0.12, z], [c0 + s * 0.7, z], 0.07, -0.88)
      strip(brick, fw, [c0, 1.0], [c0, 3.48], 0.05, -0.88)
    } else cuts.push({ p: blunt(c0, 1.5, 0.9, 6.5, 2), d: -0.3, m: stone, in: [{ p: rect(c0 - 0.95, c0 + 0.95, 0.95, 3.5), d: -0.55, m: tile }, { p: blunt(c0, 0.95, 3.8, 5.8, 2), d: -0.5, m: win }] })
    // side doors under flat arches, with a little traceried light
    for (const s of [-1, 1]) {
      const u = c0 + s * 6.55, o = (w: number, z: number) => arch(u, w, 0.9, z - 0.25, z, D ? 3 : 1)
      if (D) {
        cuts.push({ p: o(1.0, 4.05), d: -0.2, in: [{ p: o(0.82, 3.9), d: -0.42, in: [{ p: rect(u - 0.62, u + 0.62, 0.93, 2.75), d: -0.7, m: tile }, { p: rect(u - 0.62, u + 0.62, 2.95, 3.6), d: -0.62, m: win, side: stone }] }] })
        for (const e of [-0.2, 0.2]) strip(stone, fw, [u + e, 2.96], [u + e, 3.58], 0.07, -0.54)
        box(stone, fw, u - 1.42, u - 1.2, 3.35, 4.5, 0, 0.14); box(stone, fw, u + 1.2, u + 1.42, 3.35, 4.5, 0, 0.14)
      } else cuts.push({ p: o(0.85, 3.9), d: -0.35, m: tile })
      steps(fw, u, 1.05, 0.86, D ? 4 : 2)
    }
    steps(fw, c0, 1.7, 0.86, D ? 4 : 2)
    relief(brick, fw, rect(-7.75, 8.0, B, ZS), 0, cuts)
    string(fw, -7.75, 8.0, ZS, 0.18)
    for (const [a, b] of [[-7.4, -5.0 - 2.6], [-5.15, -4.95], [-3.65, -1.65], [2.2, 4.25], [5.5, 5.55]]) if (b - a > 0.4) ext(stone, fw, [[0, 3.0], [0.18, 3.0], [0.18, 3.14], [0, 3.4]], a, b, [3])
    for (const u of [-4.3, 4.92]) buttress(fw, u, 1.2, [[1.15, 9.6], [0.9, 14.7]], 15.9, -0.35, 3.2)
  }
  { // THE GABLE: three tiers of paired blind niches, white heads over herringbone grounds
    const c0 = -YR, hx = (z: number) => (ZR + 0.28 - z) / K, zb = ZS
    const cuts: Cut[] = [], w0 = hx(16.4)
    /** One field: two pointed heads side by side over a common ground. */
    const field = (u: number, hw: number, z0: number, zp: number, z1: number, heads = 2, gr = 0) => {
      const d = D ? -0.3 : -0.24, a = hw / heads, p: XY[] = [[u - hw, z0], [u + hw, z0]], lun: XY[][] = []
      for (let k = heads - 1; k >= 0; k--) {
        const m = u - hw + a * (2 * k + 1), g = heads > 1 ? 0.05 : 0, q = arch(m, a - g, zp - 0.2, zp + 0.06, z1, D ? 4 : 1).slice(2)
        const head = [[m + a - g, zp], ...q.filter(([, z]: XY) => z > zp + 0.02), [m - a + g, zp]] as XY[]
        p.push(...head); lun.push(head)
      }
      cuts.push({ p, d, m: brick })
      for (const l of lun) { plane(white, fw, l, d + 0.06); if (D) band(brick, fw, l, 0.08, 0, 0.07) }
      if (D && lun.length) for (const l of lun) strip(brick, fw, [l[0][0], zp], [l[l.length - 1][0], zp], 0.07, d + 0.12)
      if (!D || gr < 0) return
      // herringbone: broken courses of dark headers
      const n = Math.max(2, Math.round((2 * hw) / 0.25)), dx = (2 * hw - 0.1) / n
      for (let z = z0 + 0.1; z < zp - 0.24; z += 0.23) for (let k = 0; k < n; k++) { const x = u - hw + 0.05 + k * dx; if (gr && Math.abs(x + dx / 2 - u) < 0.62 && z > gr - 0.3 && z < gr + 1.1) continue; strip(tile, fw, [x, z + (k % 2 ? 0.17 : 0)], [x + dx, z + (k % 2 ? 0 : 0.17)], 0.055, d + 0.06) }
    }
    const light = (u: number, hw: number, z0: number, z1: number, d: number) => { band(brick, fw, rect(u - hw, u + hw, z0, z1), 0.1, d, d + 0.12, true, true); plane(win, fw, rect(u - hw, u + hw, z0, z1), d + 0.06) }
    const g = D ? -0.3 : -0.24
    for (let k = -4; k <= 4; k++) field(c0 + k * 1.6 + Math.sign(k) * 0.08, k ? 0.62 : 0.8, 15.95, 18.65, 19.25, 2, k ? 0 : -1)
    for (let k = 0; k < 6; k++) field(c0 + (k - 2.5) * 1.65, 0.66, 20.15, 22.15, 22.7, 2, k === 1 || k === 4 ? 20.3 : 0)
    for (let k = -1; k <= 1; k++) field(c0 + k * 1.6, 0.64, 23.8, 26.12, 26.68, 2, k ? 0 : 23.9)
    for (const s of [-1, 1]) { field(c0 + s * 5.65, 0.32, 20.15, 20.68, 21.3, 1, -1); field(c0 + s * 2.72, 0.32, 23.8, 24.55, 25.2, 1, -1) }
    // the hatch in the middle of the lowest tier and the small lights above
    if (D) { band(brick, fw, open(arch(c0, 0.62, 15.97, 17.2, 17.95, 4)), 0.14, g, g + 0.2, true); band(brick, fw, open(arch(c0, 0.38, 15.97, 17.0, 17.4, 4)), 0.24, g, g + 0.12, true) }
    plane(tile, fw, arch(c0, D ? 0.38 : 0.42, 15.97, 17.0, 17.4, D ? 4 : 1), g + 0.06)
    for (const [u, z] of [[-2.475, 20.3], [2.475, 20.3], [0, 23.95]]) if (D) light(c0 + u, 0.22, z, z + 0.85, g); else plane(win, fw, rect(c0 + u - 0.24, c0 + u + 0.24, z, z + 0.85), g + 0.06)
    // the roundel with its hexagram
    const zc = 28.45, r = 0.72
    cuts.push({ p: disc(c0, zc, r, D ? 18 : 8), d: -0.2, m: white })
    for (const q of [0, Math.PI]) for (let k = 0; k < 3; k++) { const v = (i: number): XY => { const a = Math.PI / 2 + q + (i * 2 * Math.PI) / 3; return [c0 + Math.cos(a) * (r - 0.05), zc + Math.sin(a) * (r - 0.05)] }; strip(brick, fw, v(k), v(k + 1), 0.13, -0.12) }
    if (D) band(brick, fw, disc(c0, zc, r, 18), 0.16, 0, 0.09, true, true)
    // the wall itself
    const top = ZR + 0.28, p: XY[] = [[c0 - w0, zb], [c0 + w0, zb], [c0 + w0, 16.4], [c0, top], [c0 - w0, 16.4]]
    relief(brick, fw, p, 0, cuts); plane(brick, fw, p, -0.55, [], true)
    for (const s of [-1, 1]) { const a: XY = [c0 + s * w0, zb], b: XY = [c0 + s * w0, 16.4], q = [at(fw, a[0], a[1], -0.55), at(fw, b[0], b[1], -0.55), at(fw, b[0], b[1], 0), at(fw, a[0], a[1], 0)]; facing(brick, q, at(fw, s * 50, 16, 0)) }
    bar(stone, fw, [c0 - w0 - 0.08, 16.4 - 0.05], [c0, top + 0.06], 0.2, -0.62, 0.12, true, true); bar(stone, fw, [c0, top + 0.06], [c0 + w0 + 0.08, 16.4 - 0.05], 0.2, -0.62, 0.12, true, true)
    // pattern-brick friezes between the tiers
    for (const z of [19.82, 23.28, 27.12]) {
      const w = hx(z) - 0.45, n = Math.round(w / 0.17)
      if (D) { ext(brick, fw, [[0, z - 0.2], [0.07, z - 0.2], [0.07, z + 0.2], [0, z + 0.26]], c0 - w, c0 + w, [3]); for (let k = -n; k < n; k++) { const x = c0 + (k * w) / n, e = w / n; strip(tile, fw, [x + 0.02, z - 0.13], [x + e / 2, z + 0.12], 0.06, 0.13); strip(tile, fw, [x + e / 2, z + 0.12], [x + e - 0.02, z - 0.13], 0.06, 0.13) } }
      else strip(tile, fw, [c0 - w, z], [c0 + w, z], 0.3, 0.06)
    }
    // the stone cross
    const y = YR, x = XW - 0.25
    if (D) { lathe(stone, x, y, [[0.2, top - 0.2], [0.2, top + 0.35], [0.36, top + 0.55], [0.36, top + 0.7], [0.15, top + 0.95]], 8); for (const [dy, z] of [[0, top + 2.62], [-0.62, top + 2.0], [0.62, top + 2.0]]) post(stone, x, y + dy, 0.13, dy ? 0.09 : 0.19, z - (dy ? 0.19 : 0.09), z + (dy ? 0.19 : 0.09)) } else post(stone, x, y, 0.24, 0.24, top - 0.2, top + 0.8)
    post(stone, x, y, 0.1, 0.12, top + 0.7, top + 2.6); post(stone, x, y, 0.105, 0.62, top + 1.88, top + 2.12)
  }
  for (const [cx, cy, s] of [[-26.95, 9.4, 1], [-27.2, -9.7, -1]]) { // the corner turrets: two tiers of white niches under copper cones
    const R = 1.32, a0 = Math.PI / 8, ap = R * Math.cos(Math.PI / 8), hs = R * Math.sin(Math.PI / 8)
    for (let k = 0; k < 8; k++) {
      const a = (k * Math.PI) / 4, f = faceAt(cx + Math.cos(a) * ap, cy + Math.sin(a) * ap, a), cuts: Cut[] = []
      const inner = Math.cos(a) > 0.3 && Math.sin(a) * s < 0.5 // faces towards the roof
      if (!inner || D) for (const [z0, z1] of [[16.2, 17.6], [18.05, 19.5]]) cuts.push(D ? { p: round(0, 0.33, z0, z1, 4), d: -0.1, in: [{ p: round(0, 0.24, z0 + 0.02, z1 - 0.09, 4), d: -0.26, m: z0 > 18 && (s < 0 ? k === 5 : k === 3) ? win : white }] } : { p: round(0, 0.28, z0, z1, 1), d: -0.14, m: white })
      relief(brick, f, rect(-hs, hs, 15.7, 20.1), 0, cuts)
      if (D) for (const z of [16.12, 17.96]) box(stone, f, -0.4, 0.4, z - 0.05, z + 0.05, 0, 0.09)
    }
    if (D) { lathe(brick, cx, cy, [[R, 19.72], [R + 0.1, 19.8], [R + 0.1, 19.92], [R + 0.2, 20.0], [R + 0.2, 20.12]], 8, a0, false); lathe(stone, cx, cy, [[R + 0.22, 15.7], [R + 0.22, 15.95], [R, 16.04]], 8, a0, false) }
    pat.cap(ring(cx, cy, 1.6, 8, a0, 20.1), false)
    lathe(pat, cx, cy, [[1.6, 20.1], [1.6, 20.2], [0.1, 25.8]], 8, a0, false)
    lathe(stone, cx, cy, D ? [[0.12, 25.7], [0.08, 26.05], [0.26, 26.2], [0.26, 26.46], [0.05, 26.62], [0.03, 26.9]] : [[0.12, 25.7], [0.26, 26.3], [0.02, 26.8]], D ? 8 : 4)
  }

  // ================================================================ NAVE
  const bs = [-19.9, -14.2, -8.4, -2.75], bn = [-20.05, -14.3, -8.6, -2.85]
  {
    const cs: Cut[] = [], cn: Cut[] = []
    for (const x of [-17.05, -11.3, -5.55]) cs.push(...window(fs, x, 1.12, 4.7, 14.25, 3))
    cs.push(...window(fs, 0.75, 1.12, 4.7, 14.25, 3))
    for (const x of [-17.2, -11.45, -5.7]) cn.push(...window(fn, -x, 1.12, 4.8, 14.25, 3))
    cn.push(...window(fn, -0.5, 1.12, 4.8, 14.25, 3))
    // the first bay has no window, only its niche
    for (const [f, u, c] of [[fs, -23.0, cs], [fn, 23.05, cn]] as [Face, number, Cut[]][]) {
      c.push(D ? { p: lancet(u, 1.72, 4.7, 14.7, N), d: -0.14, in: [{ p: lancet(u, 1.5, 4.72, 14.4, N), d: -0.3 }] } : { p: lancet(u, 1.6, 4.7, 14.5, 2), d: -0.22, side: tile })
      ext(stone, f, [[0, 4.4], [0.2, 4.4], [0.2, 4.55], [0, 4.85]], u - 1.9, u + 1.9, [3])
    }
    relief(brick, fs, rect(-25.9, XE, B, ZW), 0, cs); relief(brick, fn, rect(-XE, 25.5, B, ZW), 0, cn)
    for (const x of bs) buttress(fs, x, 1.15, [[1.1, 4.6], [1.0, 10.2], [0.85, 14.6]], 16.0, -0.35, 0, x === -8.4 ? 4.2 : B) // the third stands on the steel entrance, whose door it would block
    for (const x of bn) buttress(fn, -x, 1.15, [[1.05, 4.6], [0.95, 10.2], [0.8, 14.5]], 16.0)
    // the corner towards the choir
    buttress(fs, XE - 0.6, 1.15, [[1.1, 4.6], [1.0, 10.2], [0.85, 14.6]], 16.0); buttress(fn, -XE + 0.87, 1.25, [[1.05, 4.6], [0.95, 10.2], [0.8, 14.5]], 16.0)
    buttress(fe, YS + 0.62, 1.15, [[1.1, 10.2], [0.9, 14.6]], 16.0); buttress(fe, YN - 0.62, 1.15, [[1.1, 10.2], [0.9, 14.6]], 16.0)
    if (D) for (const [f, a, b] of [[fs, -25.4, XE], [fn, -XE, 25.0]] as [Face, number, number][]) { box(brick, f, a, b, 15.55, 15.75, 0, 0.1); box(brick, f, a, b, 15.95, 16.2, 0, 0.18) }
    if (D) for (const [f, xs] of [[fs, bs]] as [Face, number[]][]) for (const u of xs) for (const [z, h] of [[6.3, 0.5], [8.9, 0.6], [12.4, 0.5]]) for (const s of [-1, 1]) if ((Math.round(z * 10 + u) + s) % 3) { // stone among the brick of the buttresses
      const d = z > 10 ? (f === fs ? 0.85 : 0.8) : f === fs ? 1.0 : 0.95
      plate(stone, { ...f, x: f.x + f.nx * d, y: f.y + f.ny * d }, s < 0 ? rect(u - 0.575, u - 0.13, z, z + h) : rect(u + 0.13, u + 0.575, z, z + h), 0, 0.06)
    }
    pipe(fs, -2.0, 4.6, 15.5); pipe(fn, 1.9, 0.6, 15.5); pipe(fn, 13.45, 0.6, 15.5)
  }
  { // the roof, and the gable over the choir
    const h = 10.38, ze = ZR - K * h, a = XW + 0.4, b = XE
    slope(tile, stone, [[a, YR - h, ze], [b, YR - h, ze], [b, YR, ZR], [a, YR, ZR]], 0.2, '')
    slope(tile, stone, [[b, YR + h, ze], [a, YR + h, ze], [a, YR, ZR], [b, YR, ZR]], 0.2, '')
    bar(tile, fe, [YR - h - 0.05, ze - 0.12], [YR, ZR - 0.05], 0.26, -0.1, 0.1, true, true); bar(tile, fe, [YR, ZR - 0.05], [YR + h + 0.05, ze - 0.12], 0.26, -0.1, 0.1, true, true)
    for (const s of [-1, 1]) { const w = s < 0 ? YS : YN, e = YR + s * h; facing(brick, [at(fe, e, ze - 0.2), at(fe, w, ze - 0.2), at(fe, w, roof(w)), at(fe, e, ze)], [XE + 50, e, ze]) }
    if (D) { ext(tile, south(YR - 0.16), [[0, ZR - 0.22], [0, ZR + 0.02], [-0.16, ZR + 0.14], [-0.32, ZR + 0.02], [-0.32, ZR - 0.22]], a, b, [4]); for (const [f, u0, u1] of [[south(YR - h), a, b], [north(YR + h), -b, -a]] as [Face, number, number][]) box(tile, f, u0, u1, ze - 0.12, ze + 0.06, -0.05, 0.16) }
    const cuts: Cut[] = [], zt = (u: number) => ZR - K * (Math.abs(u) + 0.5) - 0.45, foot = (u: number) => Math.max(zt(u) - 4.3, CR - K * Math.max(0, Math.abs(u) - 0.65) + 0.3, 17.3)
    for (const u of D ? [-8.05, -6.5, -4.95, -3.4, -1.9, -0.58, 0.58, 1.9, 3.4, 4.95, 6.5, 8.05] : [-7.6, -5.4, -3.3, -1.2, 1.2, 3.3, 5.4, 7.6]) {
      const hw = Math.abs(u) < 1 && D ? 0.44 : D ? 0.52 : 0.62, z = Math.abs(u) > 7.9 ? 17.2 : foot(u)
      cuts.push({ p: blunt(YR + u, hw, z, zt(u), D ? 4 : 1), d: -0.2, side: tile })
      if (D) { band(brick, fe, open(blunt(YR + u, hw, z, zt(u), 4)), 0.1, 0, 0.07, true); box(stone, fe, YR + u - hw - 0.08, YR + u + hw + 0.08, z - 0.12, z, 0, 0.1) }
    }
    relief(brick, fe, [[YS, 16.35], [YN, 16.35], [YN, roof(YN) - 0.1], [YR, ZR - 0.1], [YS, roof(YS) - 0.1]], 0, cuts)
    relief(brick, fe, rect(CN - 0.3, YN, B, 16.35), 0, window(fe, 7.15, 0.68, 6.2, 13.9, 2)); relief(brick, fe, rect(YS, CS + 0.3, B, 16.35), 0, [])
    plane(brick, fe, rect(CS + 0.3, CN - 0.3, 14, 16.35), 0)
    string(fe, YS + 0.1, YN - 0.1, 16.35, 0.14, brick)
  }
  { // the ridge turret
    const a0 = Math.PI / 6, S = 6
    const R0 = 1.42, R1 = 1.6, z0 = 28.2, zl = 30.8, zt = 33.0
    lathe(pat, TX, TY, [[R0, z0], [R1, zl], [R1, zt]], S, a0, false)
    for (let k = 0; k < S; k++) { const a = (k * Math.PI) / 3 + a0 + Math.PI / 6, f = faceAt(TX + Math.cos(a) * R1 * Math.cos(Math.PI / S), TY + Math.sin(a) * R1 * Math.cos(Math.PI / S), a); for (const s of [-1, 1]) { plane(tile, f, rect(s * 0.36 - 0.24, s * 0.36 + 0.24, zl + 0.12, zt - 0.1), 0.06); if (D) { band(pat, f, rect(s * 0.36 - 0.24, s * 0.36 + 0.24, zl + 0.12, zt - 0.1), 0.06, 0, 0.13, true, true); for (let z = zl + 0.4; z < zt - 0.2; z += 0.3) strip(pat, f, [s * 0.36 - 0.24, z], [s * 0.36 + 0.24, z], 0.05, 0.12) } } }
    pat.cap(ring(TX, TY, 1.95, S, a0, zt), false)
    lathe(pat, TX, TY, [[1.95, zt], [1.95, zt + 0.12], [1.5, zt + 1.6], [0.1, 50.0]], S, a0, false)
    if (D) for (let k = 0; k < S; k++) { const a = a0 + (k * Math.PI) / 3, c = Math.cos(a), s = Math.sin(a), q = (r: number, o: number, z: number): V3 => [TX + c * r - s * o, TY + s * r + c * o, z]; const w = 0.06; for (const [r0, z1, r1, z2] of [[1.5, zt + 1.6, 0.1, 50], [1.95, zt + 0.12, 1.5, zt + 1.6]]) { facing(pat, [q(r0 - 0.02, -w, z1), q(r0 + 0.08, 0, z1), q(r1 + 0.05, 0, z2), q(r1 - 0.02, -w, z2)], q(9, -9, z1)); facing(pat, [q(r0 + 0.08, 0, z1), q(r0 - 0.02, w, z1), q(r1 - 0.02, w, z2), q(r1 + 0.05, 0, z2)], q(9, 9, z1)) } }
    lathe(stone, TX, TY, D ? [[0.14, 49.8], [0.09, 50.05], [0.32, 50.2], [0.32, 50.5], [0.06, 50.7], [0.04, 52.2]] : [[0.14, 49.8], [0.34, 50.3], [0.05, 50.7], [0.04, 52.2]], D ? 8 : 4)
    if (D) { const f = south(TY); const v: XY[] = [[TX - 0.95, 51.25], [TX + 0.55, 51.25], [TX + 0.85, 51.4], [TX + 0.55, 51.55], [TX - 0.95, 51.55]]; plane(stone, f, v, 0.05); plane(stone, f, v, -0.05, [], true); rim(stone, f, v, -0.05, 0.05) }
  }

  // ================================================================ CHOIR
  {
    const P: XY[] = [[XE, CS], [22.2, CS], [25.25, -4.3], [27.2, -1.65], [27.25, 1.7], [25.1, 4.5], [22.2, CN], [XE, CN]], ze = CE
    for (let i = 0; i + 1 < P.length; i++) {
      const [f, h] = side(P[i], P[i + 1]), cuts: Cut[] = [], X = (P[i][0] + P[i + 1][0]) / 2
      const blind = (u: number) => cuts.push(D ? { p: lancet(u, 0.55, 4.9, 13.9, N), d: -0.14, in: [{ p: lancet(u, 0.42, 4.92, 13.7, N), d: -0.32 }] } : { p: lancet(u, 0.5, 4.9, 13.8, 1), d: -0.2, side: tile })
      if (i === 0) { cuts.push(...window(f, 8.4 - X, 1.0, 5.0, 13.9, 3), ...window(f, 15.25 - X, 1.0, 5.0, 13.9, 3)); blind(20.45 - X) }
      else if (i === 6) { cuts.push(...window(f, X - 8.3, 0.95, 6.1, 13.9, 3), ...window(f, X - 14.95, 0.95, 6.1, 13.9, 3)); blind(X - 20.1) }
      else cuts.push(...(i === 5 ? window(f, 0, 0.82, 5.0, 14.0, 2) : window(f, 0, 0.82, 2.55, 14.0, 2, 0, i === 1 ? 5.0 : 5.4)))
      relief(brick, f, rect(-h, h, B, ze + 0.1), 0, cuts)
      if (D) { box(brick, f, -h, h, 15.3, 15.5, 0, 0.12); box(brick, f, -h, h, 15.7, ze - 0.2, 0, 0.2) }
      if (i && i < 5) ext(stone, f, [[0, 1.95], [0.18, 1.95], [0.18, 2.08], [0, 2.3]], -h, h, [3])
    }
    const S: XY[] = [[1.4, 5.2], [1.25, 10.4], [1.0, 14.2]], T: XY[] = [[1.5, 5.2], [1.3, 10.4], [1.0, 14.2]]
    for (const x of [11.75, 18.8]) buttress(south(CS), x, 0.85, T, 15.7)
    for (const x of [11.55, 18.45]) buttress(north(CN), -x, 0.95, S, 15.7)
    for (const [i, a] of [[1, -1.5], [2, -0.84], [3, -0.33], [4, 0.42], [5, 0.98], [6, 1.62]]) buttress(faceAt(P[i][0] - Math.cos(a) * 0.1, P[i][1] - Math.sin(a) * 0.1, a), 0, 0.92, i === 1 ? T.map(([d, z]: XY): XY => [d + 0.1, z]) : S.map(([d, z]: XY): XY => [d + 0.05, z]), 15.7, -0.35, i > 1 && i < 6 ? 2.1 : 0)
    const cx = 21.9, cy = (CS + CN) / 2, e = P.map(([x, y]: XY, i: number): V3 => { const d = Math.hypot(x - cx, y - cy); return i === 0 || i === 7 ? [XE - 0.35, y + Math.sign(y) * 0.42, ze] : [x + ((x - cx) / d) * 0.45, y + ((y - cy) / d) * 0.45, ze] })
    e[1][1] = e[0][1]; e[6][1] = e[7][1]
    const r0: V3 = [XE - 0.35, cy, CR], r1: V3 = [cx, cy, CR], lo = (p: V3): V3 => [p[0], p[1], ze - 0.2]
    up(tile, [e[0], e[1], r1, r0]); up(tile, [e[6], e[7], r0, r1])
    for (let i = 1; i < 6; i++) up(tile, [e[i], e[i + 1], r1])
    for (let i = 0; i < 7; i++) tile.quad(lo(e[i]), lo(e[i + 1]), e[i + 1], e[i])
    tile.cap(e.map(lo), false)
    if (D) {
      const roll = (a: V3, c: V3, o = -0.1) => { const l = Math.hypot(c[0] - a[0], c[1] - a[1]), x = (-(c[1] - a[1]) / l) * 0.13, y = ((c[0] - a[0]) / l) * 0.13, k = (p: V3, s: number, z: number): V3 => [p[0] + x * s, p[1] + y * s, p[2] + z]; up(tile, [k(a, -1, o), k(a, 0, 0.15), k(c, 0, 0.15), k(c, -1, o)]); up(tile, [k(a, 0, 0.15), k(a, 1, o), k(c, 1, o), k(c, 0, 0.15)]) }
      for (let i = 1; i < 7; i++) roll(e[i], r1)
      roll(r0, r1, -0.22); post(tile, cx, cy, 0.17, 0.17, CR - 0.2, CR + 0.2)
      for (let i = 0; i < 7; i++) { const [f, h] = side([e[i][0], e[i][1]], [e[i + 1][0], e[i + 1][1]]); box(tile, f, -h, h, ze - 0.12, ze + 0.06, -0.05, 0.14) }
    }
    post(brick, 9.6, cy - 0.9, 0.42, 0.42, 21.5, 25.2); if (D) post(stone, 9.6, cy - 0.9, 0.5, 0.5, 25.2, 25.32)
  }

  // ================================================================ the annex on the lane, with its three little gables
  {
    const x0 = XE + 0.5, x1 = 18.55, yn = 10.95, z1 = 5.6, f = north(yn), w = (x1 - x0) / 3, cuts: Cut[] = [], sill = 2.0
    for (let i = 0; i < 3; i++) {
      const c = -(x0 + w * (i + 0.5)), p: XY[] = [[c - w / 2 + 0.12, z1], [c + w / 2 - 0.12, z1], [c, 9.1]]
      for (const o of [-1, 0, 1]) cuts.push(D ? { p: round(c + o * 0.95, 0.36, sill, 4.45, 4), d: -0.2, in: [{ p: rect(c + o * 0.95 - 0.27, c + o * 0.95 + 0.27, sill + 0.05, 3.85), d: -0.45, m: win, side: stone }] } : { p: round(c + o * 0.95, 0.38, sill, 4.45, 1), d: -0.22, m: win })
      cuts.push(D ? { p: round(c - 0.9, 0.42, 0.75, 1.3, 4), d: -0.3, m: tile } : { p: rect(c - 1.3, c - 0.5, 0.75, 1.3), d: -0.2, m: tile })
      if (D) { box(stone, f, c - 1.45, c + 1.45, sill - 0.16, sill, 0, 0.14); for (const o of [-0.475, 0.475]) lathe(stone, -(c + o), yn + 0.03, [[0.1, sill], [0.1, 3.9], [0.16, 4.05]], 6) }
      const up3: Cut[] = [-1, 0, 1].map((o: number): Cut => ({ p: round(c + o * 0.72, 0.23, 5.75, o ? 6.75 : 7.6, D ? 4 : 1), d: -0.22, m: tile, side: brick }))
      relief(brick, f, p, 0, up3); plane(brick, f, p, -0.5, [], true)
      for (const s of [-1, 1]) bar(stone, f, s < 0 ? [c - w / 2 + 0.1, z1 + 0.05] : [c, 9.2], s < 0 ? [c, 9.2] : [c + w / 2 - 0.1, z1 + 0.05], 0.22, -0.62, 0.14, true, true)
      if (i === 1) { post(stone, -c, yn - 0.24, 0.09, 0.09, 9.1, 10.0); post(stone, -c, yn - 0.24, 0.32, 0.095, 9.55, 9.72) } else if (D) post(stone, -c, yn - 0.24, 0.16, 0.3, 9.05, 9.4)
    }
    relief(brick, f, rect(-x1, -x0, B, z1), 0, cuts)
    string(f, -x1, -x0, 5.45, 0.12, stone); if (D) string(f, -x1, -x0, 1.6, 0.12, brick)
    const g = east(x1), ec: Cut[] = [7.0, 8.4, 9.8].map((u: number): Cut => ({ p: round(u, 0.52, 2.0, 4.05, D ? 5 : 2), d: -0.16, side: tile }))
    relief(brick, g, rect(CN - 0.1, yn, B, z1), 0, ec); string(g, CN, yn + 0.12, 5.45, 0.12, stone); if (D) string(g, CN, yn, 1.6, 0.1, brick)
    plane(brick, west(x0), rect(-yn, -YN + 0.4, B, z1), 0)
    up(tile, [[XE, CN - 0.1, z1], [x1, CN - 0.1, z1], [x1, YN, z1], [XE, YN, z1]]); up(tile, [[x0, YN, z1], [x1, YN, z1], [x1, yn, z1], [x0, yn, z1]]); plane(brick, fn, rect(-x0, -XE, B, z1), 0)
  }
  { // the low passage on the south side, and the weathered-steel entrance at its end
    const x0 = -9.2, x1 = -5.4, x2 = 6.6, y0 = -12.5, zt = 3.7, ze = 4.35, f = south(y0)
    relief(brick, south(y0 + 0.25), rect(x1 - 0.1, x2, B, zt), 0, []); plane(brick, east(x2), rect(y0 + 0.25, -9.7, B, zt), 0); plane(brick, north(-9.7), rect(-x2, 0.1 - XE, B, zt), 0)
    up(tile, [[x1 - 0.1, y0 + 0.25, zt], [x2, y0 + 0.25, zt], [x2, YS + 0.1, zt], [x1 - 0.1, YS + 0.1, zt]])
    up(tile, [[XE - 0.1, YS + 0.1, zt], [x2, YS + 0.1, zt], [x2, -9.7, zt], [XE - 0.1, -9.7, zt]])
    { // the link to the offices, held back from them on three sides
      const x3 = 8.4, ya = -11.4, yb = -10.0, zk = 3.55
      plane(brick, south(ya), rect(x2 - 0.05, x3, B, zk), 0); plane(brick, north(yb), rect(-x3, 0.05 - x2, B, zk), 0); plane(brick, east(x3), rect(ya, yb, B, zk), 0)
      up(tile, [[x2 - 0.05, ya, zk], [x3, ya, zk], [x3, yb, zk], [x2 - 0.05, yb, zk]])
    }
    const w = west(x0), dc: Cut[] = [{ p: rect(10.65, 12.05, 1.45, 3.75), d: -0.7, m: win, side: tile }]
    relief(tile, w, rect(-YS, -y0, B, ze), 0, dc); relief(tile, f, rect(x0, x1, B, ze), 0, []); plane(tile, east(x1), rect(y0, YS, B, ze), 0)
    up(tile, [[x0, y0, ze], [x1, y0, ze], [x1, YS + 0.1, ze], [x0, YS + 0.1, ze]])
    if (D) { for (const u of [11.35]) strip(tile, w, [u, 1.45], [u, 3.75], 0.09, -0.62); strip(tile, w, [10.65, 3.2], [12.05, 3.2], 0.1, -0.62) }
    steps(w, 11.35, 0.7, 1.4, 2)
  }
  return M
}

const spec = (m: Mats): [Part, MaterialSpec][] => [
  [m.brick, finish('brick', 0x9f6851)],
  [m.stone, finish('bremen-sandstone', 0xa58b6e)],
  [m.white, finish('plaster-white', 0xe6e1d6)],
  [m.tile, finish('roof-tile', 0x6f5b54)],
  [m.pat, finish('verdigris', 0x93b5a3)],
  [m.win, PALETTE.window],
]
if (import.meta.main) {
  const id = 'bremen-st-johann'
  save(`models/${id}.glb`, id, spec(build(false)), [OX, OY, B])
  save(`models/${id}.detail.glb`, id, spec(build(true)), [OX, OY, B])
}
