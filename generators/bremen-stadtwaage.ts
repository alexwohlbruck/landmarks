/**
 * Stadtwaage, Bremen: the weigh house of 1587, a brick house with sandstone bands,
 * a stepped and scrolled street gable and a plain gable at the back. Way 163732574,
 * Q2328376. It stands free on all sides.
 *
 *   bun generators/bremen-stadtwaage.ts      (after bremen-st-martini.ts, whose kit it imports)
 *
 * Frame: x to the right and y to the back for someone facing the street gable
 * (compass 37), z up; placed with bearing 37 about the outline's centroid.
 *
 * Sources
 * - Plan: OpenStreetMap way 163732574 (ODbL facts only).
 * - Heights and walls: LoD2 building model of Bremen, Landesamt GeoInformation
 *   Bremen, CC BY 4.0, https://gdi2.geo.bremen.de/inspire/download/LoD/data/LOD2_CITYGML_HB.zip
 * - Dormers and chimney from above: DOP20 orthophoto 2023, Landesamt GeoInformation
 *   Bremen, CC BY 4.0, https://geodienste.bremen.de/wms_dop20_2023
 * - Photos, https://commons.wikimedia.org/wiki/Category:Kulturhaus_Stadtwaage_in_Bremen
 *   Xocolatl, Public domain:
 *     BremenStadtwaage.jpg
 *     BremenStadtwaageDetails.jpg
 *   Anastasiya Lvova, CC BY-SA 4.0:
 *     Kulturhaus Stadtwaage in Bremen 01.jpg
 *     Kulturhaus Stadtwaage in Bremen 02.jpg
 *   Dguendel, CC BY 4.0:
 *     Bremen, die Stadtwaage.JPG
 *   Jürgen Howaldt, CC BY-SA 2.0 de:
 *     BremenStadtwaage 01.jpg
 *     BremenStadtwaage 02.jpg
 *   Jürgen Howaldt, CC BY-SA 3.0 de:
 *     BremenStadtwaage Bremer Staatswappen (1615).jpg
 *   Monika Hoerath, CC BY-SA 4.0:
 *     Bremen, Stadtwaage.JPG
 *   Rami Tarawneh, CC BY 2.5:
 *     Kulturhaus Stadtwaage Bremen 01.JPG
 *     Kulturhaus Stadtwaage Bremen 02.JPG
 *     Kulturhaus Stadtwaage Bremen 03.JPG
 *     Kulturhaus Stadtwaage Bremen 07.JPG
 *     Kulturhaus Stadtwaage Bremen 08.JPG
 *     Kulturhaus Stadtwaage Bremen 12.JPG
 *     Kulturhaus Stadtwaage Bremen 18.JPG
 *     Kulturhaus Stadtwaage Bremen 19.JPG
 *     Kulturhaus Stadtwaage Bremen 20.JPG
 *     Kulturhaus Stadtwaage Bremen 22.JPG
 *     Kulturhaus Stadtwaage Bremen 24.JPG
 *     Kulturhaus Stadtwaage Bremen 25.JPG
 *     Kulturhaus Stadtwaage Bremen 28.JPG
 *     Kulturhaus Stadtwaage Bremen 34.JPG
 *
 * Counted on the street gable, bottom to top: two portals; frieze ANNO 1587; four
 * double windows; frieze of angels' heads and rosettes with the gilt scales; four
 * double windows and a niche; then the steps: single, double, double, single;
 * two doubles between two round openings; two singles; one round opening; the
 * crown. Five obelisks up each side and one on top.
 *
 * Measured: outline (OSM, with the LoD2 walls moved 0.83 m onto it); eaves 12.2 m
 * and ridge 22.6 m (LoD2, agreeing with the slope of the back gable in the photos);
 * the front's widths and heights (a frontal and an oblique photo, both cameras
 * solved together with the LoD2 ridge; about +-0.2 m at the main floors, +-0.6 m at
 * the top); the sides and the back (photos).
 * Heights in doubt: the gable's tip comes out at 26 m; LoD2 leaves the gable out.
 * LoD2's lower eaves on the east side are contradicted by the photos.
 * Estimated: depths of the relief; the east side's window spacing, half behind
 * trees; obelisk heights (about 1.5 m with the bowl).
 * Simplified: carved panels, coats of arms and the figures of the back window's
 * frieze are plain shapes; one stone colour for bands and black-weathered
 * cornices; the wrought-iron sign is reduced to bracket, ring and plate. Left out:
 * skylight, solar panels and rails on the chimney, snow guards, lamps, bollards.
 *
 * Ground: z = 0 is the lowest map terrain under the plan, 0.08 m below the LoD2
 * ground (7.01 m NHN); the drawn ground rises about 0.6 m to the street, so the
 * portals run down to z = 0 and the back door's sill sits at 0.82 m.
 */
import { Part, type MaterialSpec, type V3 } from './mesh'
import { PALETTE, finish } from './palette'
import { arch, at, band, bar, box, cone, disc, ext, facing, lathe, open, plane, plate, post, quadRing, rect, relief, rim, round, save, side, strip, up, type Cut, type Face, type XY } from './bremen-st-martini'

// ================================================================ levels and plan
// x to the right and y to the back for someone facing the street gable (compass 37), z above the LoD2 ground (7.01 m NHN).
const B = -0.08 // z = 0 of the model: the lowest map terrain under the plan
const OX = -0.9, OY = -0.34 // the outline's centroid
const YF = -10.9, FL: XY = [-6.9, YF], FR: XY = [5.9, YF], BL: XY = [-9.1, 9.4], BR: XY = [7.4, 9.0]
const JO: XY = [6.1, -9.3], JI: XY = [5.1, -9.3] // the thicker corner pier at the right of the front
const ZE = 12.2, ZR = 22.6, XF = -1.2, XB = -0.85 // eaves, ridge, the ridge's ends
const TH = 0.55 // thickness of the gable wall

/** The street gable above the main floors: wall half width, top of the cornice it stands on, underside of its own frieze, top of its own cornice. */
const TIER = [
  { w: 5.24, z0: 12.82, zf: 14.6, z1: 14.92 },
  { w: 3.9, z0: 14.92, zf: 16.64, z1: 16.94 },
  { w: 2.66, z0: 16.94, zf: 18.66, z1: 18.96 },
  { w: 1.42, z0: 18.96, zf: 20.62, z1: 20.9 },
]
const OB = [[6.14, 14.2], [4.9, 16.2], [3.65, 18.2], [2.43, 20.15], [1.27, 21.95]] // obelisks: distance from the axis, tip

/** The steps were read from one steep photo with its focal length taken as given; solved together with a second photo and the LoD2 roof they stand higher. */
const LIFT = [[11.4, 11.4], [12.82, 13.0], [14.92, 15.43], [16.94, 17.78], [18.96, 20.24], [20.9, 22.66], [23.3, 26.0]]
const lift = (z: number): number => { for (let i = 1; i < LIFT.length; i++) { const [a, p] = LIFT[i - 1], [b, q] = LIFT[i]; if (z <= b || i === LIFT.length - 1) return z <= a ? z : p + ((z - a) * (q - p)) / (b - a) } return z }

type Mats = { brick: Part; stone: Part; tile: Part; dark: Part; gold: Part; win: Part }

export function build(D: boolean): Mats {
  const M: Mats = { brick: new Part(), stone: new Part(), tile: new Part(), dark: new Part(), gold: new Part(), win: new Part() }
  const { brick, stone, tile, dark, gold, win } = M
  const half = (c: number, z: number, r: number, k: number): XY[] => Array.from({ length: k + 1 }, (_: unknown, i: number): XY => { const a = (Math.PI * i) / k; return [c + r * Math.cos(a), z + r * Math.sin(a)] })

  // ================================================================ parts every wall uses
  /** A scallop shell over a window light, with its brick arch and keystone. */
  function shell(f: Face, c: number, z: number, r: number) {
    if (!D) { plane(stone, f, half(c, z, r + 0.02, 4), 0.06); return }
    plate(stone, f, half(c, z, r, 8), 0, 0.06, (a: XY, b: XY) => a[1] === z && b[1] === z)
    for (let i = 0; i < 5; i++) { const a = (Math.PI * (i + 0.5)) / 5; bar(stone, f, [c + Math.cos(a) * r * 0.2, z + Math.sin(a) * r * 0.2], [c + Math.cos(a) * r * 0.88, z + Math.sin(a) * r * 0.88], 0.07, 0.05, 0.12, true) }
    band(brick, f, half(c, z, r + 0.02, 8), 0.11, 0, 0.1, false)
  }
  /** A stone-framed window of k lights; returns the recess. */
  function win1(f: Face, u0: number, u1: number, z0: number, z1: number, k: number, shells: boolean, rows = 3): Cut {
    const e = 0.13, m = 0.13, w = (u1 - u0 - 2 * e - (k - 1) * m) / k, inn: Cut[] = []
    if (!D) { // one opening in a flat frame, the mullions as strips
      const o = rect(u0 + e, u1 - e, z0 + 0.05, z1 - 0.13)
      plane(stone, f, rect(u0, u1, z0 - 0.05, z1), 0.06, [o])
      for (let i = 0; i < k; i++) { const a = u0 + e + i * (w + m); if (i) strip(stone, f, [a - m / 2, z0 + 0.05], [a - m / 2, z1 - 0.13], m, -0.08); if (shells) shell(f, a + w / 2, z1 + 0.03, Math.min(0.4, (w + m) / 2 - 0.02)) }
      return { p: o, d: -0.2, m: win, side: stone }
    }
    for (let i = 0; i < k; i++) {
      const a = u0 + e + i * (w + m), b = a + w
      inn.push({ p: rect(a, b, z0 + 0.05, z1 - 0.13), d: -0.24, m: win, side: stone })
      if (D) { for (let j = 1; j < 3; j++) strip(stone, f, [a + (w * j) / 3, z0 + 0.06], [a + (w * j) / 3, z1 - 0.14], 0.035, -0.17); for (let j = 1; j < rows; j++) strip(stone, f, [a, z0 + 0.05 + ((z1 - z0 - 0.18) * j) / rows], [b, z0 + 0.05 + ((z1 - z0 - 0.18) * j) / rows], 0.035, -0.17) }
      if (shells) shell(f, (a + b) / 2, z1 + 0.07, Math.min(0.4, (w + m) / 2 - 0.02))
    }
    box(stone, f, u0 - 0.06, u1 + 0.06, z1 - 0.04, z1 + 0.07, 0, 0.12)
    return { p: rect(u0, u1, z0, z1), d: -0.06, m: stone, side: stone, in: inn }
  }
  /** Fluted frieze and cornice round the first floor. */
  const cornice = (f: Face, u0: number, u1: number, ends = '') => {
    ext(stone, f, D ? [[0, 5.6], [0.1, 5.6], [0.1, 5.68], [0.05, 5.7], [0.05, 5.92], [0.3, 6.02], [0.3, 6.14], [0, 6.26]] : [[0, 5.6], [0.07, 5.6], [0.07, 5.92], [0.3, 6.02], [0.3, 6.14], [0, 6.26]], u0, u1, [D ? 7 : 5], ends)
  }
  const flutes = (f: Face, u0: number, u1: number) => { if (!D) return; const k = Math.round((u1 - u0) / 0.24), w = (u1 - u0) / k; for (let i = 0; i < k; i++) box(stone, f, u0 + w * (i + 0.2), u0 + w * (i + 0.75), 5.7, 5.93, 0.04, 0.12, 'bt') }
  const plinth = (f: Face, u0: number, u1: number, ends = '') => ext(stone, f, [[0, B], [0.16, B], [0.16, 1.02], [0.1, 1.12], [0, 1.2]], u0, u1, [4], ends)
  /** A strip of ashlar laid in the brickwork. */
  const stripe = (f: Face, u0: number, u1: number, z: number, h: number) => { if (D) box(stone, f, u0, u1, z - h / 2, z + h / 2, 0, 0.06); else strip(stone, f, [u0, z], [u1, z], h, 0.06) }
  /** A gilt angel's head between its wings. */
  const angel = (f: Face, u: number, z: number, w: number, d: number) => { for (const e of [-1, 1]) { const p: XY[] = [[u + e * 0.05, z - 0.1], [u + e * w * 0.8, z - 0.05], [u + e * w, z + 0.15], [u + e * w * 0.55, z + 0.1], [u + e * 0.05, z + 0.03]]; plate(gold, f, e > 0 ? p : p.reverse(), d, d + 0.07) } plate(gold, f, disc(u, z + 0.05, 0.095, 8), d, d + 0.14) }
  /** An S-shaped wall anchor. */
  const anchor = (f: Face, u: number, z0: number, z1: number, s = 1) => { if (!D) return; const h = z1 - z0; for (const [a, b] of [[[0.2, 1], [0.05, 0.88]], [[0.05, 0.88], [-0.05, 0.12]], [[-0.05, 0.12], [-0.2, 0]]] as [XY, XY][]) bar(dark, f, s > 0 ? [u - a[0], z0 + a[1] * h] : [u + b[0], z0 + b[1] * h], s > 0 ? [u - b[0], z0 + b[1] * h] : [u + a[0], z0 + a[1] * h], 0.06, 0, 0.08, true) }
  /** A block of pierced ashlar. */
  const block = (f: Face, u: number, z: number, w = 0.62, h = 0.32) => { box(stone, f, u - w / 2, u + w / 2, z - h / 2, z + h / 2, 0, 0.08); if (D) for (let i = 0; i < 3; i++) for (let j = 0; j < 2; j++) plane(brick, f, disc(u + (i - 1) * w * 0.29, z + (j - 0.5) * h * 0.46, 0.055, 4, 0), 0.14) }
  /** A round-arched entrance in a ring of carved stones, coloured in turn. */
  function portal(f: Face, c: number, ground: number): Cut {
    const r = 1.22, w = 0.44, zt = 3.8, zs = zt - r, k = D ? 9 : 5, path = open(round(c, r, ground, zt, k))
    band(stone, f, path, w, 0, 0.12, true)
    if (D) {
      const mid = r + w / 2, put = (u: number, z: number, i: number, a: number) => {
        const rot = (x: number, y: number): XY => [u + x * Math.cos(a) - y * Math.sin(a), z + x * Math.sin(a) + y * Math.cos(a)]
        if (i % 2) { for (const [x, y] of [[-0.1, -0.09], [0.1, -0.09], [0.1, 0.09], [-0.1, 0.09]]) plane(brick, f, disc(...rot(x, y), 0.055, 4, 0), 0.18) } else { plane(brick, f, [rot(-0.18, -0.17), rot(0.18, -0.17), rot(0.18, 0.17), rot(-0.18, 0.17)], 0.18); plane(gold, f, [rot(-0.1, 0), rot(0, -0.11), rot(0.1, 0), rot(0, 0.11)], 0.24) }
      }
      for (let i = 0; i < 11; i++) if (i !== 5) { const a = (Math.PI * (i + 0.5)) / 11; put(c + mid * Math.cos(a), zs + mid * Math.sin(a), i, a) }
      for (const s of [-1, 1]) for (const [z, i] of [[2.25, 0], [1.72, 1], [1.2, 0]]) put(c + s * mid, z, i, 0)
      for (const s of [-1, 1]) { box(stone, f, c + s * mid - w / 2 - 0.05, c + s * mid + w / 2 + 0.03, 2.48, 2.64, 0, 0.18); box(stone, f, c + s * mid - w / 2 - 0.05, c + s * mid + w / 2 + 0.03, 1.46, 1.98, 0, 0.17) }
      plate(gold, f, [[c - 0.16, 3.98], [c, 3.78], [c + 0.16, 3.98], [c + 0.16, 4.27], [c - 0.16, 4.27]], 0.12, 0.24); plane(brick, f, rect(c - 0.09, c + 0.09, 3.98, 4.2), 0.3)
      band(brick, f, half(c, zs, r + w + 0.02, 12), 0.3, 0, 0.06, false)
      for (let i = -4; i <= 4; i++) { const u = c + i * 0.25, h = Math.sqrt(Math.max(0, r * r - (i * 0.25) ** 2)); bar(dark, f, [u, ground], [u, zs + h], 0.045, -0.62, -0.55) }
      for (const z of [1.0, 2.6]) bar(dark, f, [c - r, z], [c + r, z], 0.08, -0.64, -0.52)
    } else { for (const i of [-1, 0, 1]) strip(dark, f, [c + i * 0.6, ground], [c + i * 0.6, zs + (i ? 1.0 : 1.18)], 0.07, -0.5) }
    return { p: round(c, r, ground, zt, k), d: D ? -0.95 : -0.6, m: win, side: stone }
  }

  // ================================================================ STREET FRONT
  const [F, HF] = side(FL, FR), from = Object.values(M).map((p: Part) => p.pos.length)
  {
    const f = F, cuts: Cut[] = []
    // ---- ground floor and the two main floors
    for (const s of [-1, 1]) {
      cuts.push(portal(f, s * 2.5, B))
      for (const [a, b] of [[3.23, 5.03], [0.61, 2.39]]) { const q: [number, number] = s > 0 ? [a, b] : [-b, -a]; cuts.push(win1(f, q[0], q[1], 6.28, 8.56, 2, true, 9)) }
      for (const [a, b] of [[3.17, 4.95], [0.59, 2.35]]) { const q: [number, number] = s > 0 ? [a, b] : [-b, -a]; cuts.push(win1(f, q[0], q[1], 10.16, 11.4, 2, true, 5)) }
      for (const z of [1.62, 2.42, 3.25, 4.1, 5.0, 6.75, 7.62, 8.5]) if (D || z < 5 ) block(f, s * 5.92, z)
      block(f, s * 5.92, 10.42)
      if (D) { anchor(f, s * 1.0, 4.42, 5.35, s); anchor(f, s * 4.85, 4.3, 5.2, -s); anchor(f, s * 5.35, 8.35, 9.15, s); anchor(f, s * 2.8, 8.4, 9.2, s); anchor(f, s * 2.78, 11.35, 12.15, s); anchor(f, s * 0.6, 11.45, 12.2, 1); anchor(f, s * 5.3, 11.2, 12.1, s) }
      // ashlar laid through the brick
      for (const z of [8.93, 8.2, 7.47, 6.77]) for (const [a, b] of z > 8.8 ? [[5.15, 5.5], [2.55, 3.1]] : [[5.1, 5.55], [2.45, 3.17]]) stripe(f, s > 0 ? a : -b, s > 0 ? b : -a, z, 0.17)
      for (const z of [11.77, 11.2, 10.66]) for (const [a, b] of z > 11.5 ? [[4.95, 5.55], [2.45, 3.1]] : [[5.02, 5.55], [2.42, 3.1]]) stripe(f, s > 0 ? a : -b, s > 0 ? b : -a, z, 0.13)
      if (D) { stripe(f, s > 0 ? 0.36 : -0.55, s > 0 ? 0.55 : -0.36, 11.2, 0.13); stripe(f, s > 0 ? 0.36 : -0.55, s > 0 ? 0.55 : -0.36, 10.66, 0.13) }
      if (D) stripe(f, s > 0 ? 4.4 : -5.55, s > 0 ? 5.55 : -4.4, 1.35, 0.4)
    }
    for (const z of [8.2, 7.47, 6.77]) stripe(f, -0.53, 0.53, z, 0.17)
    // ---- niche over the scales
    cuts.push({ p: round(0, 0.21, 10.2, 11.32, D ? 5 : 2), d: -0.22, m: stone, side: stone })
    if (D) { band(stone, f, open(round(0, 0.21, 10.2, 11.32, 5)), 0.12, 0, 0.07); band(stone, f, open(arch(0, 0.23, 11.58, 11.8, 11.94, 3)), 0.11, 0, 0.08, true); plane(stone, f, arch(0, 0.23, 11.58, 11.8, 11.94, 3), 0.06); box(stone, f, -0.34, 0.34, 11.48, 11.58, 0, 0.1) } else strip(stone, f, [0, 11.5], [0, 12.06], 0.6, 0.06)
    // ---- silhouette: wall, scrolls, steps, crown
    const scroll = (w: number, z: number, h: number, o: number): XY[] => [[w + o, z], [w + o, z + 0.24], [w + o * 0.82, z + 0.42], [w + o * 0.5, z + 0.52], [w + o * 0.36, z + h * 0.62], [w + o * 0.3, z + h * 0.93], [w + o * 0.1, z + h], [w, z + h * 0.93]]
    const SC = [[5.24, 12.82, 1.42, 0.62], [3.9, 14.92, 1.34, 0.6], [2.66, 16.94, 1.3, 0.6], [1.42, 18.96, 1.26, 0.6], [0.3, 20.9, 0.9, 0.52]]
    const R: XY[] = [[HF, 12.82]]
    SC.forEach(([w, z, h, o]: number[], i: number) => { R.push(...scroll(w, z, h, o)); R.push([w, i < 4 ? TIER[i].z1 : 21.85]) })
    const up2 = R.filter((p: XY, i: number) => i === 0 || Math.hypot(p[0] - R[i - 1][0], p[1] - R[i - 1][1]) > 1e-6), top = [...up2, ...[...up2].reverse().map(([u, z]: XY): XY => [-u, z])]
    // ---- windows in the gable
    const dbl = (a: number, b: number, z0: number, z1: number, k: number, r: number) => { for (const s of [-1, 1]) cuts.push(win1(f, s > 0 ? a : -b, s > 0 ? b : -a, z0, z1, k, true, r)) }
    dbl(0.55, 2.27, 13.0, 14.02, 2, 5); dbl(3.04, 4.02, 13.0, 14.02, 1, 5)
    dbl(0.56, 2.22, 15.08, 16.1, 2, 4); dbl(0.56, 1.52, 17.1, 18.16, 1, 4)
    const eye = (u: number, z: number) => { cuts.push({ p: disc(u, z, 0.17, D ? 10 : 6), d: -0.3, m: dark, side: stone }); if (D) { band(stone, f, disc(u, z, 0.17, 10), 0.15, 0, 0.1, true, true); for (let i = 0; i < 4; i++) plane(gold, f, disc(u + 0.25 * Math.cos(i * 1.57 + 0.8), z + 0.25 * Math.sin(i * 1.57 + 0.8), 0.035, 4), 0.16) } else plane(stone, f, disc(u, z, 0.32, 8), 0.06, [disc(u, z, 0.17, 6)]) }
    eye(-2.72, 15.62); eye(2.72, 15.62); eye(0, 19.6)
    relief(brick, f, [[-HF, B], [HF, B], ...top], 0, cuts)
    rim(brick, f, [[HF, 10.55], ...top, [-HF, 10.55]], -TH, 0, false, (a: XY, b: XY) => a[1] === 10.55 && b[1] === 10.55)
    plane(stone, f, [[-HF, 10.55], [HF, 10.55], ...top], -TH, [], true)
    // ---- cornices and what stands on them
    cornice(f, -HF - 0.16, HF + 0.16)
    if (D) { flutes(f, -HF + 0.65, -1.42); flutes(f, 1.42, HF - 0.65); plate(brick, f, rect(-1.36, 1.36, 5.66, 5.94), 0.05, 0.16)
      const L: [XY, XY][] = []; const A = (u: number, ...s: number[][]) => s.forEach(([a, b, c, d]: number[]) => L.push([[u + a * 0.14, 5.7 + b * 0.2], [u + c * 0.14, 5.7 + d * 0.2]]))
      A(-1.05, [0, 0, 0.5, 1], [0.5, 1, 1, 0], [0.2, 0.4, 0.8, 0.4]); for (const u of [-0.83, -0.61]) A(u, [0, 0, 0, 1], [0, 1, 1, 0], [1, 0, 1, 1]); A(-0.39, [0, 0, 1, 0], [1, 0, 1, 1], [1, 1, 0, 1], [0, 1, 0, 0])
      A(0.3, [0.5, 0, 0.5, 1]); A(0.5, [0, 0, 1, 0], [1, 0, 1, 0.55], [1, 0.55, 0, 0.55], [0, 0.55, 0, 1], [0, 1, 1, 1]); A(0.72, [0, 0, 1, 0], [1, 0, 1, 1], [1, 1, 0, 1], [0, 1, 0, 0], [0, 0.5, 1, 0.5]); A(0.94, [0.4, 0, 1, 1], [1, 1, 0, 1])
      for (const [a, b] of L) strip(gold, f, a, b, 0.032, 0.22)
      for (const s of [-1, 1]) angel(f, s * (HF - 0.34), 5.8, 0.3, 0.05) }
    // frieze of rosettes and angels' heads between the main floors
    ext(stone, f, [[0, 9.36], [0.12, 9.36], [0.12, 9.45], [0, 9.5]], -HF - 0.05, HF + 0.05, [3])
    ext(stone, f, D ? [[0, 9.84], [0.16, 9.9], [0.34, 9.98], [0.34, 10.08], [0, 10.16]] : [[0, 9.84], [0.34, 9.96], [0.34, 10.08], [0, 10.16]], -HF - 0.2, HF + 0.2, [D ? 4 : 3])
    if (D) {
      for (const u of [0, 2.03, 4.0, 5.95]) for (const s of u ? [-1, 1] : [1]) angel(f, s * u, 9.67, 0.3, 0)
      for (const u of [1.0, 3.0, 4.98]) for (const s of [-1, 1]) { plate(stone, f, disc(s * u, 9.67, 0.18, 10), 0, 0.08); plate(gold, f, disc(s * u, 9.67, 0.06, 6), 0.08, 0.14) }
      for (const u of [0.5, 1.52, 2.52, 3.5, 4.48, 5.46]) for (const s of [-1, 1]) for (const e of [-1, 0, 1]) box(stone, f, s * u + e * 0.09 - 0.032, s * u + e * 0.09 + 0.032, 9.5, 9.86, 0, 0.09, 'bt')
    } else for (const u of [0, 1.0, 2.03, 3.0, 4.0, 4.98]) for (const s of u ? [-1, 1] : [1]) plane(u % 2 < 0.1 ? gold : stone, f, disc(s * u, 9.67, 0.17, 5), 0.06)
    // the gilt scales
    box(stone, f, -0.15, 0.15, 8.62, 8.86, 0, 0.32); bar(gold, f, [0, 8.86], [0, 9.42], 0.07, 0.2, 0.28, true, true); bar(gold, f, [-0.46, 9.4], [0.46, 9.4], 0.05, 0.36, 0.42, true, true); box(gold, f, -0.04, 0.04, 9.34, 9.44, 0, 0.42)
    for (const s of [-1, 1]) { const c = at(f, s * 0.43, 0, 0.42), n = D ? 10 : 5, L = (r: number, z: number): V3[] => Array.from({ length: n }, (_: unknown, i: number): V3 => [c[0] + r * Math.cos((2 * Math.PI * i) / n), c[1] + r * Math.sin((2 * Math.PI * i) / n), z]); gold.loft([L(0.08, 8.78), L(0.2, 8.86), L(0.24, 9.0)]); gold.cap(L(0.08, 8.78), false); gold.cap(L(0.24, 9.0), true); if (D) for (const e of [-1, 1]) bar(gold, f, [s * 0.43 + e * 0.2, 9.0], [s * 0.43, 9.4], 0.025, 0.4, 0.43, true, true) }
    /** Cornice on a gable step, its frieze and the paired pilasters under it. */
    const step = (w: number, zf: number, z1: number) => { ext(stone, f, D ? [[-TH, z1 - 0.13], [0.1, z1 - 0.13], [0.14, z1 - 0.09], [0.27, z1 - 0.06], [0.27, z1], [-TH, z1 + 0.05]] : [[-TH, z1 - 0.13], [0.12, z1 - 0.13], [0.27, z1 - 0.05], [0.27, z1], [-TH, z1 + 0.05]], -w - 0.16, w + 0.16); ext(stone, f, D ? [[0, zf], [0.1, zf], [0.1, zf + 0.06], [0, zf + 0.06]] : [[0, zf], [0.06, zf], [0.06, z1 - 0.15], [0, z1 - 0.15]], -w, w, D ? [3] : [2, 3], D ? '' : 'lr') }
    const pil = (u: number, hw: number, z0: number, z1: number) => {
      box(stone, f, u - hw, u + hw, z0, z1, 0, 0.16, 'bt')
      if (D) { const n2 = Math.max(3, Math.round((z1 - z0) / 0.45)), h = (z1 - z0) / n2; for (let i = 0; i < n2; i++) if (i % 2) box(stone, f, u - hw - 0.03, u + hw + 0.03, z0 + i * h, z0 + (i + 0.8) * h, 0.1, 0.23); else for (const e of [-1, 1]) box(stone, f, u + e * hw * 0.55 - hw * 0.22, u + e * hw * 0.55 + hw * 0.22, z0 + i * h, z0 + (i + 0.95) * h, 0.16, 0.22, 'bt'); plane(brick, f, [[u - hw * 0.6, z1 - 0.2], [u, z1 - 0.29], [u + hw * 0.6, z1 - 0.2], [u, z1 - 0.1]], 0.3) }
    }
    const pair = (w: number, z0: number, z1: number) => { for (const s of [-1, 1]) if (D) { pil(s * (w - 0.15), 0.12, z0, z1); pil(s * (w - 0.55), 0.12, z0, z1) } else { pil(s * (w - 0.15), 0.13, z0, z1); pil(s * (w - 0.55), 0.13, z0, z1) } }
    step(HF, 12.4, 12.82)
    pair(HF, 10.98, 12.42)
    for (const s of [-1, 1]) { ext(stone, f, [[0, 10.6], [0.1, 10.6], [0.26, 10.88], [0.26, 10.98], [0, 10.98]], s > 0 ? HF - 0.8 : -HF - 0.04, s > 0 ? HF + 0.04 : -HF + 0.8, [4]) }
    TIER.forEach((t: { w: number; z0: number; zf: number; z1: number }) => { step(t.w, t.zf, t.z1); pair(t.w, t.z0, t.z1 - 0.13) })
    pil(0, D ? 0.17 : 0.26, 20.9, 21.72)
    ext(stone, f, [[-TH, 21.76], [0.1, 21.76], [0.25, 21.88], [0.25, 21.96], [-TH, 22.02]], -0.4, 0.4)
    // frieze blocks under every step, darker lozenges between
    if (D) for (const [w, z, k] of [[HF - 0.9, 12.56, 8], [4.35, 14.72, 7], [3.05, 16.76, 5], [1.8, 18.76, 3]]) for (let i = 0; i < k; i++) { const u = -w + (2 * w * (i + 0.5)) / k; if (i === (k - 1) / 2) plate(gold, f, disc(u, z, 0.08, 6), 0, 0.12); else box(stone, f, u - 0.3 * (w / k > 0.5 ? 1 : 0.7), u + 0.3 * (w / k > 0.5 ? 1 : 0.7), z - 0.055, z + 0.055, 0, 0.09) }
    // stripes in the gable
    for (const s of [-1, 1]) {
      const st = (a: number, b: number, z: number) => stripe(f, s > 0 ? a : -b, s > 0 ? b : -a, z, 0.11)
      for (const z of [13.33, 13.72, 14.2]) { st(4.1, 4.5, z); st(2.36, 2.95, z) }
      for (const z of [15.35, 15.9, 16.38]) st(2.32, z > 16 ? 3.15 : z > 15.5 ? 3.15 : 2.38, z)
      for (const z of [17.34, 17.86, 18.45]) st(1.6, 1.9, z)
      if (D) { anchor(f, s * 4.3, 13.4, 14.3, s); anchor(f, s * 2.66, 13.4, 14.3, s); anchor(f, s * 2.95, 15.95, 16.55, s); anchor(f, s * 0.2, 15.55, 16.4, 1); anchor(f, s * 1.75, 17.75, 18.45, s); anchor(f, s * 0.36, 19.85, 20.35, s) }
    }
    for (const z of [13.33, 13.72]) stripe(f, -0.46, 0.46, z, 0.11); for (const z of [15.35, 15.9, 17.34, 17.86]) stripe(f, -0.48, 0.48, z, 0.11); stripe(f, -0.65, 0.65, 20.1, 0.11); if (D) for (const s of [-1, 1]) stripe(f, s > 0 ? 0.36 : -0.65, s > 0 ? 0.65 : -0.36, 19.5, 0.11)
    if (D) { anchor(f, 0, 13.4, 14.3, 1); anchor(f, 0, 17.7, 18.5, 1); angel(f, 0, 18.8, 0.34, 0) }
    // scroll copings and obelisks
    SC.forEach(([w, z, h, o]: number[]) => {
      const p = scroll(w, z, h, o)
      for (const s of [-1, 1]) {
        const q = (s > 0 ? p : [...p].reverse().map(([u, v]: XY): XY => [-u, v]))
        for (let i = 0; i + 1 < q.length; i++) if (D) bar(stone, f, q[i], q[i + 1], 0.12, -TH - 0.03, 0.13, true, true)
        if (!D) for (const [i, j] of [[1, 4], [4, 6]]) { const a = p[i], b = p[j]; bar(stone, f, s > 0 ? a : [-b[0], b[1]], s > 0 ? b : [-a[0], a[1]], 0.16, -TH - 0.03, 0.1, true, true) }
        if (D) { plate(stone, f, disc(s * (w + o * 0.72), z + 0.22, 0.2, 10), 0, 0.18); plate(gold, f, disc(s * (w + o * 0.72), z + 0.22, 0.05, 6), 0.18, 0.24); plate(stone, f, disc(s * (w + o * 0.22), z + h * 0.93, 0.11, 8), 0, 0.18) }
      }
    })
    const obel = (u: number, z: number, zt: number, b: number) => { // block, flaring bowl, slender spike
      const c = at(f, u, 0, 0.02), q = (h: number, y: number) => quadRing(c[0], c[1], h, h, y), w = D ? b * 1.3 : b * 1.6
      stone.loft([q(b * 1.3, z), q(w, z + 0.09), q(b * 2.1, z + 0.24), q(b * 1.9, z + 0.3)]); stone.cap(q(b * 1.9, z + 0.3), true); cone(stone, q(b * 0.95, z + 0.3), [c[0], c[1], zt])
      if (D) lathe(gold, c[0], c[1], [[0, zt - 0.1], [0.045, zt - 0.05], [0, zt]], 6)
    }
    ;[12.86, 14.96, 16.98, 19.0, 20.94].forEach((z: number, i: number) => { for (const s of [-1, 1]) obel(s * OB[i][0], z, OB[i][1], 0.13 - i * 0.004) })
    obel(0, 22.02, 23.3, 0.13)
    // foot
    for (const [a, b] of [[-HF - 0.0, -4.2], [-0.8, 0.8], [4.2, HF + 0.0]]) plinth(f, a, b)
    // the wrought-iron sign
    if (D) { const s = side([-0.5, YF], [-0.5, YF - 2.4])[0], g: Face = s; for (const k of [0, 1]) { const h: Face = k ? { x: g.x, y: g.y, nx: -g.nx, ny: -g.ny } : g, e = k ? -1 : 1; for (const [a, b, w] of [[[-1.15, 3.95], [-1.15, 5.45], 0.09], [[-1.15, 5.2], [0.75, 5.2], 0.07], [[-1.15, 4.1], [-0.2, 5.2], 0.05], [[0.5, 5.0], [0.5, 5.2], 0.05]] as [XY, XY, number][]) bar(dark, h, e > 0 ? a : [-b[0], b[1]], e > 0 ? b : [-a[0], a[1]], w, 0, 0.04, true); band(dark, h, disc(e * 0.5, 4.5, 0.46, 14), 0.06, 0, 0.035, true, true); plate(gold, h, disc(e * 0.5, 4.5, 0.17, 6), 0, 0.03); bar(dark, h, e > 0 ? [0.04, 4.5] : [-0.96, 4.5], e > 0 ? [0.96, 4.5] : [-0.04, 4.5], 0.04, 0, 0.025); bar(gold, h, [e * -0.65, 4.55], [e * -0.65, 5.05], 0.2, 0, 0.035, true) } }
  }

  // the measured steps to their true heights
  Object.values(M).forEach((p: Part, n: number) => {
    for (let i = from[n]; i < p.pos.length; i += 9) {
      const q = p.pos; for (const k of [1, 4, 7]) q[i + k] = lift(q[i + k])
      const a = [q[i + 3] - q[i], q[i + 4] - q[i + 1], q[i + 5] - q[i + 2]], b = [q[i + 6] - q[i], q[i + 7] - q[i + 1], q[i + 8] - q[i + 2]], c = [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]], l = Math.hypot(...c) || 1
      for (let k = 0; k < 9; k++) p.nrm[i + k] = c[k % 3] / l
    }
  })

  // ================================================================ SIDES
  type Side = { a: XY; b: XY; cols: number[]; four: number; arch: number; sg: number } // cols: distances from the back corner
  const sides: Side[] = [{ a: BL, b: FL, cols: [3.95, 8.05, 12.15], four: 16.95, arch: 15.75, sg: 1 }, { a: JI, b: BR, cols: [4.0, 8.0, 11.9], four: 16.25, arch: 15.2, sg: -1 }]
  for (const S of sides) {
    const [f, h] = side(S.a, S.b), U = (t: number) => (S.sg > 0 ? -h + t : h - t), cuts: Cut[] = [portal(f, U(S.arch), B)]
    for (const t of S.cols) cuts.push(win1(f, U(t) - 1.2, U(t) + 1.2, 2.4, 4.45, 3, true, 7))
    for (const t of [...S.cols, S.four]) { const w = t === S.four && S.sg < 0 ? 1.05 : 1.2; cuts.push(win1(f, U(t) - w, U(t) + w, 6.28, 8.5, 3, true, 8), win1(f, U(t) - w, U(t) + w, 9.86, 11.18, 3, false, 5)); if (D) for (const [z0, z1] of [[8.2, 9.0], [3.9, 4.8]]) if (t < S.four || z0 > 5) anchor(f, U(t + (t === S.four ? -1.7 : 2)), z0, z1, S.sg) }
    relief(brick, f, rect(-h, h, B, ZE), 0, cuts)
    cornice(f, -h, h, 'lr'); flutes(f, -h + 0.05, h - 0.05)
    stripe(f, -h, S.sg > 0 ? h - 0.95 : h, 9.42, 0.2)
    const g0 = U(S.arch) - 1.72, g1 = U(S.arch) + 1.72
    plinth(f, -h, g0); plinth(f, g1, h)
    if (D) { ext(brick, f, [[0, 11.55], [0.1, 11.58], [0.1, 11.74], [0.18, 11.77], [0.18, 12.05], [0, 12.05]], -h, S.sg > 0 ? h - 0.45 : h, [4, 5]); for (const t of [S.sg > 0 ? h - 0.92 : -h + 0.3, U(0.16)]) bar(dark, f, [t, 1.2], [t, 11.8], 0.11, 0.24, 0.36, true, true) }
    if (S.sg > 0) { for (const z of [6.75, 7.62, 8.5, 10.42]) block(f, h - 0.4, z); if (D) { ext(stone, f, [[0, 9.84], [0.16, 9.9], [0.34, 9.98], [0.34, 10.08], [0, 10.16]], h - 0.8, h + 0.2, [4]); ext(stone, f, [[0, 9.36], [0.12, 9.36], [0.12, 9.45], [0, 9.5]], h - 0.8, h + 0.05, [3]); angel(f, h - 0.4, 9.67, 0.24, 0); ext(stone, f, [[0, 10.6], [0.1, 10.6], [0.26, 10.88], [0.26, 10.98], [0, 10.98]], h - 0.6, h + 0.04, [4]); box(stone, f, h - 0.5, h, 10.98, 12.53, 0, 0.12, 't') } else ext(stone, f, [[0, 9.84], [0.34, 9.96], [0.34, 10.08], [0, 10.16]], h - 0.8, h + 0.2, [3]) }
  }
  { // the thick corner pier of the front, all in big stones
    const top = 10.8
    for (const [a, b] of [[FR, JO], [JO, JI]] as [XY, XY][]) {
      const [f, h] = side(a, b); plane(brick, f, rect(-h, h, B, top), 0); plinth(f, -h, h); cornice(f, -h, h)
      for (let z = 1.45, i = 0; z < 10; z += 0.86, i++) if (Math.abs(z - 5.75) > 0.6) { const u0 = i % 2 ? -h : -h + 0.0, u1 = i % 2 ? h : -h + h * 1.15; if (D) box(stone, f, u0, u1, z, z + 0.5, 0, 0.07); else strip(stone, f, [u0, z + 0.25], [u1, z + 0.25], 0.5, 0.06) }
      ext(stone, f, [[0, 9.84], [0.3, 9.96], [0.3, 10.08], [0, 10.16]], -h, h, [3])
    }
  }

  // ================================================================ BACK GABLE
  {
    const [f, h] = side(BR, BL), n = D ? 7 : 3, W = { a: -4.46, b: 4.02, z0: B, z1: 11.95 }
    const w = (c: number, hw: number, z0: number, z1: number): Cut => { if (D) { strip(stone, f, [c, z0], [c, z1], 0.035, -0.2); for (let j = 1; j < 5; j++) strip(stone, f, [c - hw, z0 + ((z1 - z0) * j) / 5], [c + hw, z0 + ((z1 - z0) * j) / 5], 0.035, -0.2) }; return { p: rect(c - hw, c + hw, z0, z1), d: -0.28, m: win } }
    const cuts: Cut[] = [{ p: rect(W.a, W.b, W.z0, W.z1), d: -0.02, open: true }]
    for (const [k, zt] of [[1.68, 19.6], [3.38, 17.5], [5.1, 15.45], [6.72, 13.15]]) for (const s of [-1, 1]) { const c = s * k, inn: Cut[] = []; if (k < 4) inn.push(w(c, 0.32, 12.85, 14.55)); if (k < 2) inn.push(w(c, 0.32, 16.0, 17.7)); cuts.push({ p: round(c, 0.52, k < 4 ? 12.3 : 9.55, zt, n), d: D ? -0.1 : -0.08, in: inn }) }
    cuts.push(w(0, 0.32, 12.85, 14.55), w(0, 0.32, 16.0, 17.7), w(0, 0.25, 19.0, 20.2), { p: round(0, 0.26, 20.85, 21.9, D ? 4 : 2), d: -0.2, m: dark })
    if (D) for (let z = 21.0; z < 21.7; z += 0.12) strip(stone, f, [-0.25, z], [0.25, z], 0.04, -0.14)
    // small door under the arms of 1615
    const dc = -6.3
    cuts.push({ p: rect(dc - 0.62, dc + 0.62, 0.74, 3.02), d: -0.35, m: dark, side: stone })
    band(stone, f, open(rect(dc - 0.62, dc + 0.62, 0.74, 3.02)), 0.2, 0, 0.17, true); box(stone, f, dc - 0.95, dc + 0.95, 3.17, 3.34, 0, 0.27); box(stone, f, dc - 1.0, dc + 1.0, B, 0.74, 0, 0.6)
    if (D) { 
      plate(stone, f, [[dc - 0.62, 3.3], [dc + 0.62, 3.3], [dc + 0.52, 3.55], [dc + 0.6, 4.05], [dc + 0.3, 4.2], [dc, 4.42], [dc - 0.3, 4.2], [dc - 0.6, 4.05], [dc - 0.52, 3.55]], 0, 0.16); plate(brick, f, [[dc - 0.2, 3.72], [dc, 3.52], [dc + 0.2, 3.72], [dc + 0.2, 4.08], [dc - 0.2, 4.08]], 0.16, 0.22); bar(gold, f, [dc - 0.1, 3.72], [dc + 0.1, 4.0], 0.05, 0.22, 0.28, true); for (const s of [-1, 1]) plate(stone, f, disc(dc + s * 0.42, 3.92, 0.14, 7), 0.16, 0.26)
      for (let i = 1; i < 4; i++) strip(stone, f, [dc - 0.6, 0.74 + i * 0.57], [dc + 0.6, 0.74 + i * 0.57], 0.03, -0.28) } else plane(stone, f, [[dc - 0.55, 3.3], [dc + 0.55, 3.3], [dc + 0.55, 4.1], [dc, 4.4], [dc - 0.55, 4.1]], 0.1)
    relief(brick, f, [[-h, B], [h, B], [h, ZE], [0, ZR], [-h, ZE]], 0, cuts)
    // relief tablet
    box(stone, f, 5.0, 6.95, 1.62, 2.55, 0, 0.12); box(stone, f, 4.85, 7.1, 2.55, 2.72, 0, 0.26); if (D) { band(stone, f, rect(5.12, 6.83, 1.72, 2.45), 0.08, 0.12, 0.18, true, true); for (const [u, s] of [[5.45, 0.2], [5.95, 0.24], [6.45, 0.2]]) plate(stone, f, [[u - s, 1.85], [u + s, 1.85], [u + s * 0.8, 2.15], [u + s * 0.3, 2.32], [u - s * 0.3, 2.32], [u - s * 0.8, 2.15]], 0.12, 0.2) }
    // the tall stone window of five lights with a carved band
    const T = { u0: -3.65, u1: 3.2, m: 0.4 }, gw = (T.u1 - T.u0 - 4 * T.m) / 5, lights: Cut[] = []
    for (let i = 0; i < 5; i++) {
      const a = T.u0 + i * (gw + T.m), b = a + gw, c = (a + b) / 2
      lights.push({ p: rect(a, b, 1.6, 4.68), d: -0.3, m: win }, { p: rect(a, b, 6.4, 11.25), d: -0.3, m: win })
      if (D) {
        lights.push({ p: rect(a, b, 4.82, 6.28), d: 0.05, in: [] })
        for (const [z0, z1, k] of [[1.6, 4.68, 8], [6.4, 11.25, 12]]) { for (const e of [1, 2, 3]) strip(dark, f, [a + (gw * e) / 4, z0], [a + (gw * e) / 4, z1], 0.035, -0.22); for (let j = 1; j < k; j++) strip(dark, f, [a, z0 + ((z1 - z0) * j) / k], [b, z0 + ((z1 - z0) * j) / k], j % 4 ? 0.035 : 0.06, -0.22) }
        for (const [o, s, t] of [[-0.24, 0.2, 1.05], [0.24, 0.21, i % 2 ? 0.85 : 1.1]]) { const u = c + o; plate(stone, f, [[u - s, 4.86], [u + s, 4.86], [u + s * 0.7, 4.86 + t * 0.5], [u + s * 0.95, 4.86 + t * 0.85], [u + s * 0.35, 4.86 + t], [u - s * 0.35, 4.86 + t], [u - s * 0.95, 4.86 + t * 0.85], [u - s * 0.7, 4.86 + t * 0.5]], 0.05, 0.16); plate(stone, f, disc(u, 4.98 + t, 0.11, 7), 0.05, 0.19) }
      } else { strip(dark, f, [c, 1.6], [c, 11.25], 0.06, -0.2); for (const o of [-0.22, 0.22]) plane(stone, f, [[c + o - 0.17, 4.86], [c + o + 0.17, 4.86], [c + o + 0.1, 6.05], [c + o - 0.1, 6.05]], 0.22) }
    }
    relief(stone, f, rect(W.a, W.b, W.z0, W.z1), 0.16, lights)
    rim(stone, f, rect(W.a, W.b, W.z0, W.z1), -0.02, 0.16)
    ext(stone, f, [[0, 11.78], [0.3, 11.78], [0.42, 11.95], [0.42, 12.08], [0, 12.16]], W.a - 0.1, W.b + 0.1, [4]); ext(stone, f, [[0.16, B], [0.24, B], [0.24, 1.35], [0.16, 1.48]], W.a - 0.0, W.b + 0.0, [3])
    for (const [a, b] of [[-h, W.a], [W.b, h]]) { cornice(f, a, b, 'lr'); flutes(f, a + 0.05, b - 0.05); stripe(f, a, b, 9.42, 0.2) }
    plinth(f, -h, dc - 1.0, 'lr'); plinth(f, dc + 1.0, W.a, 'lr'); plinth(f, W.b, h, 'lr')
    for (const s of [-1, 1]) { box(stone, f, s > 0 ? h - 0.55 : -h, s > 0 ? h : -h + 0.55, 11.5, 11.9, 0, 0.12); bar(tile, f, s > 0 ? [0, ZR + 0.14] : [-h - 0.2, ZE - 0.1], s > 0 ? [h + 0.2, ZE - 0.1] : [0, ZR + 0.14], 0.2, -0.3, 0.12, true, true) }
  }
  // corners where the mouldings of two walls meet
  for (const [p, q] of [[BL, 0.3], [BR, 0.3], [FL, 0.3]] as [XY, number][]) { post(stone, p[0], p[1], q - 0.02, q - 0.02, 6.02, 6.13, 0, 'tb'); post(stone, p[0], p[1], 0.15, 0.15, B, 1.03, 0, 't'); if (D) post(stone, p[0], p[1], 0.09, 0.09, 5.62, 5.95, 0, 'b') }

  // ================================================================ ROOF
  const L = (a: number, b: number, t: number) => a + (b - a) * t
  const yT = (y: number) => (y - YF) / (9.2 - YF) // 0 at the street, 1 at the back
  const xw = (y: number) => L(-6.9, -9.1, (y - YF) / 20.3), xe = (y: number) => L(4.9, 7.4, (y - YF) / 19.9), xr = (y: number) => L(XF, XB, yT(y))
  {
    const o = 0.4, dor = [[-9.1, -7.15], [-4.0, -1.85], [0.35, 2.35], [4.55, 6.5]], ys = [-10.4, ...(D ? dor.flat() : [-6, -1.8, 2.4, 6.4]), 9.15]
    for (const s of [-1, 1]) {
      const wall = s < 0 ? xw : xe, X = (y: number, z: number) => wall(y) + ((xr(y) - wall(y)) * (z - ZE)) / (ZR - ZE), low = ZE - 0.25
      const E = (y: number): V3 => [X(y, low) + s * o * 0.35, y, low - o * 0.35 * 1.35], K = (y: number): V3 => [xr(y), y, ZR + 0.12]
      for (let i = 0; i + 1 < ys.length; i++) up(tile, [E(ys[i]), E(ys[i + 1]), K(ys[i + 1]), K(ys[i])])
      const e0 = E(-10.4), e1 = E(9.15), dn = (p: V3, i: number, z: number): V3 => [p[0] - s * i, p[1], p[2] - z]
      facing(dark, [e0, e1, dn(e1, 0, 0.16), dn(e0, 0, 0.16)], [s * 99, 0, 5]); facing(dark, [dn(e0, 0, 0.16), dn(e1, 0, 0.16), dn(e1, 0.5, 0.16), dn(e0, 0.5, 0.16)], [0, 0, -999])
      for (const y of [-10.4, 9.15]) facing(tile, [E(y), dn(E(y), 0, 0.16), dn(E(y), 0.5, 0.16), [X(y, ZE + 0.5), y, ZE + 0.5]], [0, y * 99, 5])
      // two rows of dormers, four each
      for (const [y0, y1] of dor) for (const [zb, zt, sl] of [[12.85, 14.35, 0.55], [15.75, 17.25, 0.6]]) {
        const ym = (y0 + y1) / 2, k = (ZR + 0.12 - ZE) / Math.abs(xr(ym) - wall(ym)), xf = (y: number) => wall(y) - s * (zb - ZE - 0.12) / k, dd = (zt - zb) / (k - sl), xb = (y: number) => xf(y) - s * dd, zk = zt + dd * sl // the front follows the skewed eaves
        const [f, hw] = side(s < 0 ? [xf(y1), y1] : [xf(y0), y0], s < 0 ? [xf(y0), y0] : [xf(y1), y1]), lo = zb - 0.35
        if (!D) { relief(dark, f, rect(-hw, hw, lo, zt), 0, [{ p: rect(-hw + 0.14, hw - 0.14, zb + 0.18, zt - 0.14), d: -0.1, m: win, side: stone }]); strip(stone, f, [0, zb + 0.18], [0, zt - 0.14], 0.12, -0.04) } else relief(dark, f, rect(-hw, hw, lo, zt), 0, [{ p: rect(-hw + 0.14, hw - 0.14, zb + 0.18, zt - 0.14), d: -0.1, m: win, side: stone }])
        if (D) { for (const e of [-1, 0, 1]) strip(stone, f, [(e * hw) / 2, zb + 0.18], [(e * hw) / 2, zt - 0.14], e ? 0.05 : 0.1, -0.04); for (const e of [1, 2]) strip(stone, f, [-hw + 0.14, zb + 0.18 + ((zt - zb - 0.32) * e) / 3], [hw - 0.14, zb + 0.18 + ((zt - zb - 0.32) * e) / 3], 0.04, -0.04); band(stone, f, rect(-hw + 0.14, hw - 0.14, zb + 0.18, zt - 0.14), 0.07, 0, 0.05, false, true) }
        for (const [y, d] of [[y0, -1], [y1, 1]]) facing(dark, [[xf(y), y, lo], [xb(y), y, zk - 0.35], [xb(y), y, zk], [xf(y), y, zt]], [xf(y), y + d * 99, zt])
        const p = 0.22, a: V3 = [xf(y0) + s * p, y0 - 0.14, zt - p * sl + 0.07], b: V3 = [xf(y1) + s * p, y1 + 0.14, zt - p * sl + 0.07], c: V3 = [xb(y1) - s * 0.4, y1 + 0.14, zk + 0.07 + 0.4 * sl], e: V3 = [xb(y0) - s * 0.4, y0 - 0.14, zk + 0.07 + 0.4 * sl], u = (q: V3): V3 => [q[0], q[1], q[2] - 0.13]
        up(tile, [a, b, c, e]); facing(dark, [a, b, u(b), u(a)], [s * 999, 0, zt]); facing(dark, [a, e, u(e), u(a)], [xf(ym), -999, zt]); facing(dark, [b, c, u(c), u(b)], [xf(ym), 999, zt]); facing(dark, [u(a), u(b), u(c), u(e)], [xf(ym), 0, -999])
      }
    }
    if (D) for (const s of [-1, 1]) up(tile, [[xr(-10.4) + s * 0.2, -10.4, ZR - 0.06], [xr(9.15) + s * 0.2, 9.15, ZR - 0.06], [xr(9.15), 9.15, ZR + 0.27], [xr(-10.4), -10.4, ZR + 0.27]])
    { // stone cap over the corner pier, the side wall set back above it
      const y0 = -10.75, y1 = -9.16, lo: V3[] = [[6.06, y0, 10.72], [6.26, y1, 10.72], [4.9, y1, 10.72], [4.9, y0, 10.72]], hi: V3[] = [[6.06, y0, 10.86], [6.26, y1, 10.86], [4.9, y1, 11.16], [4.9, y0, 11.16]]
      up(stone, hi); facing(stone, lo, [5.5, -10, -99]); facing(stone, [lo[0], lo[1], hi[1], hi[0]], [99, -10, 10.8]); facing(stone, [lo[1], lo[2], hi[2], hi[1]], [5.5, 99, 10.8]); facing(stone, [lo[0], lo[3], hi[3], hi[0]], [5.5, -99, 10.8])
      const [g, l] = side([4.955, -10.45], JI); plane(brick, g, rect(-l, l, 10.7, ZE), 0)
    }
    // chimney astride the ridge
    post(brick, -1.15, -4.4, 0.7, 0.95, 20.6, 23.7, 0, D ? '' : 't'); if (D) { post(brick, -1.15, -4.4, 0.76, 1.01, 23.6, 23.8); post(dark, -1.15, -4.4, 0.5, 0.7, 23.8, 24.0, 0, 't') }
  }
  { // brick pillar at the back corner, once a pump
    const x = -9.42, y = 8.35
    post(brick, x, y, 0.45, 0.45, B, 2.95, 0, ''); post(stone, x, y, 0.56, 0.56, 2.95, 3.12); post(stone, x, y, 0.5, 0.5, B, 0.4, 0, 't')
    for (const z of [0.95, 1.6, 2.25]) post(stone, x, y, 0.51, 0.51, z, z + 0.24)
    for (const [a, b] of [[[x - 0.5, y + 0.5], [x - 0.5, y - 0.5]], [[x - 0.5, y - 0.5], [x + 0.5, y - 0.5]], [[x + 0.5, y + 0.5], [x - 0.5, y + 0.5]]] as [XY, XY][]) { const [f] = side(a, b); plate(stone, f, half(0, 3.12, 0.42, D ? 8 : 4), -0.12, 0.02, (p: XY, q: XY) => p[1] === 3.12 && q[1] === 3.12); plane(stone, f, half(0, 3.12, 0.42, D ? 8 : 4), -0.12, [], true); if (D) for (let i = 0; i < 5; i++) { const t = (Math.PI * (i + 0.5)) / 5; bar(stone, f, [Math.cos(t) * 0.1, 3.14 + Math.sin(t) * 0.1], [Math.cos(t) * 0.4, 3.14 + Math.sin(t) * 0.4], 0.08, 0.02, 0.08, true) } }
  }
  return M
}

const spec = (m: Mats): [Part, MaterialSpec][] => [
  [m.brick, finish('brick', 0x9e614c)],
  [m.stone, finish('bremen-sandstone', 0xaca087)],
  [m.tile, finish('red-tile', 0xae5f48)],
  [m.dark, finish('dark-metal', 0x545a5e)],
  [m.gold, finish('gilding', 0xc9a24e)],
  [m.win, PALETTE.window],
]
if (import.meta.main) {
  const id = 'bremen-stadtwaage'
  save(`models/${id}.glb`, id, spec(build(false)), [OX, OY, B])
  save(`models/${id}.detail.glb`, id, spec(build(true)), [OX, OY, B])
}
