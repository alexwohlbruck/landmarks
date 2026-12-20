/**
 * Molenfeuer Westmole (Westmolenfeuer), the green and white pier-head light
 * at the head of the Warnemünde west pier, at the mouth of the Warnow,
 * Rostock: original procedural geometry, CC0-1.0, no textures.
 *   bun generators/rostock-westmole-leuchtfeuer.ts
 *
 * Writes two levels of detail in the same frame:
 * - models/rostock-westmole-leuchtfeuer.glb, the low model;
 * - models/rostock-westmole-leuchtfeuer.detail.glb: the middle rails, the
 *   lantern's every mullion, the shaft's plate seams, the doors' cut corners,
 *   hinges and locks, the maker's plate, the cabinets at the foot of each
 *   stage, the ladders' rungs and those over the dome, the lamp arms' struts
 *   and the third arm, the vane's swallow tail.
 *
 * `molenfeuer()` builds this light and its red counterpart
 * (rostock-ostmole-leuchtfeuer.ts) from one table of measures each; merge
 * this generator first.
 *
 * Frame: x east, y north, z up, metres; bearing 0 (the tower is round; the
 * door and stair face south, toward the pier's root). Anchor lng 12.087256,
 * lat 54.186812, the centre of OSM way/205192343. z = 0 is the pier head's
 * walkway (the map's terrain draws the mole as ground at about 2 m, so
 * elevation is 0). The pier itself is not modelled.
 *
 * One structure: the steel pier-head light of 1998 (de.wikipedia: the
 * green-white steel tower moved in 1998 onto a new arm of the pier head;
 * light Iso.G.4s, 14 m over sea level, structure 12.5 m): a concrete drum
 * with a landing and a broad concrete stair, a tapering green shaft, a thin
 * green gallery on eight hollowed brackets with a white railing, a white
 * upper shaft, a white gallery with a green railing and floodlight arms, a
 * green lantern base with a ladder on either side, the glazed lantern and a
 * green twelve-plate dome with a vane.
 *
 * Evidence
 *  - OSM (© OpenStreetMap contributors, ODbL): way/205192343 (building=
 *    tower, man_made=lighthouse, "Molenfeuer Westmole", height 14, a circle
 *    3.76 m across), node/9220487639 (the seamark: starboard lateral
 *    beacon, green, light 14 m), steps way/205192331 (10 steps, south).
 *  - Surface model and bare earth, 1 m: © GeoBasis-DE/M-V 2024, DOM1 (WCS
 *    https://www.geodaten-mv.de/dienste/dom_wcs) and DGM (WCS
 *    https://www.geodaten-mv.de/dienste/dgm_wcs): the walkway at 2.1-2.2 m,
 *    the drum and stair cells to 3.3-3.9 (the drum about 1.6 m tall), the
 *    top cell 16.2 m, so the dome 14.0 m over the walkway (the 1 m cells
 *    miss the mast); the tower stands about 1 m west of the OSM circle, as
 *    elsewhere in this batch.
 *  - Orthophoto: © GeoBasis-DE/M-V 2024, 20 cm DOP (WMS
 *    https://www.geodaten-mv.de/dienste/adv_dop), the pier head's plan.
 *  - Published: de.wikipedia.org/wiki/Molenfeuer_Warnemünde: Feuerträger-
 *    höhe 12.5 m (West), Feuerhöhe 14 m, Iso.G.4s, range 6 nm, moved 1998.
 *  - Photos (Wikimedia Commons; licences read from the Commons API,
 *    extmetadata LicenseShortName):
 *    JoachimKohler-HB, "Leuchttürme an der Hafeneinfahrt von Warnemünde
 *      (Rostock).jpg", CC BY-SA 4.0,
 *      https://commons.wikimedia.org/wiki/File:Leuchtt%C3%BCrme_an_der_Hafeneinfahrt_von_Warnem%C3%BCnde_(Rostock).jpg
 *      (from the west, far off and level: every stage is scaled from it,
 *      33.7 px/m from the drum top to the dome top = 12.4 m: drum 0-1.65,
 *      green shaft to 6.2 (radius 1.66 to 1.37), gallery deck 6.64-7.0
 *      (radius 2.4), railing to 8.0, white shaft to 9.85, deck 10.25-10.55
 *      (radius 1.94), railing to 11.5, lantern base to 11.92 (radius 1.2),
 *      glazing to 12.93, dome to 14.1, vane to 15.1);
 *    Lukas Beck, "Warnemünde Molenfeuer West.jpg", CC BY-SA 4.0,
 *      https://commons.wikimedia.org/wiki/File:Warnem%C3%BCnde_Molenfeuer_West.jpg
 *      (from the south: the stair, the door, the lamp arms, the hatch);
 *    Federal Waterways Engineering and Research Institute, "Molenfeuer
 *      Warnemünde (10436823433).jpg", CC BY 2.0,
 *      https://commons.wikimedia.org/wiki/File:Molenfeuer_Warnem%C3%BCnde_(10436823433).jpg
 *    Jonas Rogowski, "Molenfeuer in Warnemünde.jpg", CC BY-SA 3.0,
 *      https://commons.wikimedia.org/wiki/File:Molenfeuer_in_Warnem%C3%BCnde.jpg
 *    Gerd Eichmann, "Warnemuende-52-Molenfeuer-Faehre-2023-gje.jpg", CC BY-SA
 *      4.0, https://commons.wikimedia.org/wiki/File:Warnemuende-52-Molenfeuer-Faehre-2023-gje.jpg
 *    Lotse, "Rostock-Warnemünde, Westmole, 483-589.jpg", CC BY-SA 3.0,
 *      https://commons.wikimedia.org/wiki/File:Rostock-Warnem%C3%BCnde,_Westmole,_483-589.jpg
 *      (from above: the pier head and the tower on it);
 *    Hajotthu, "Molenfeuer West und Ost Warnemünde.JPG", CC BY-SA 3.0,
 *      https://commons.wikimedia.org/wiki/File:Molenfeuer_West_und_Ost_Warnem%C3%BCnde.JPG
 *      (from the south-west, near: the thin decks, the brackets, ladder,
 *      arms, cabinets, the vane);
 *    Ubahnverleih, "Westmole Warnemünde bei Nacht mit Molenfeuer 01.jpg", CC
 *      BY-SA 4.0, https://commons.wikimedia.org/wiki/File:Westmole_Warnem%C3%BCnde_bei_Nacht_mit_Molenfeuer_01.jpg
 *      (night: the lantern bright green, the tower lit).
 *  No commercial imagery. No look-only sources.
 *
 * Colours: the green paint reads #2f9a55 in sunlit photos (pulled a little
 * lighter); the white #f1f1ec; the drum and stair grey concrete. The
 * lantern panes are `neon-westmole-light` so they glow green at night (the
 * light's colour); by day they read mid green-grey, lighter than the real
 * dark glazing, a trade-off so the light glows green at night (checked
 * against Ubahnverleih's night photo). The shafts carry
 * _FLOODLIGHT for the floodlight on the tower (OSM seamark light category).
 *
 * The lamp heads on the arms carry small `lamp-westmole` beads: they light
 * the white shaft at night (Ubahnverleih).
 *
 * Doubts: the OSM circle (3.76 m) sits between the shaft's base (3.3 m in
 * the photos) and the drum (4.8 m, Kohler); the photos are followed. The
 * stair is 2.7 m wide (Beck, corrected for distance) and reaches 5.2 m from
 * the axis (Kohler); the OSM steps line runs 10 m. The north side is not
 * photographed near: the third arm there shows in Kohler, no porthole is
 * drawn (the red light has two on its back). The vane is thicker than it is
 * and its year plate (1985) is left out, 20 cm figures. The DOM under-reads
 * the mast; its height is from the photos.
 */
import { Part, type V3, type MaterialSpec } from './mesh'
import { finish } from './palette'
import { saveLods } from './rostock-rathaus'

type Layer = { part: Part; material: MaterialSpec }
type RZ = [number, number]
const D2R = Math.PI / 180

/** One of the two Warnemünde pier-head lights. Azimuths are degrees clockwise from the model's north; the door faces south (180). */
export type Molenfeuer = {
  /** material prefix and paint */
  name: string
  main: number
  /** lantern panes, `neon-*` so they glow in the light's colour at night */
  light: number
  /** round drum with a concrete stair (Westmole) or square plinth with a steel stair (Ostmole) */
  base: 'drum' | 'square'
  /** the walkway at the stair's foot, over z = 0 (Ostmole: the ground falls toward the sea) */
  ground?: number
  /** plinth top, and the top of the base ring on it with its radius */
  plinth: number
  ring: [number, number]
  /** main shaft: foot and top radius; its top is gallery 1's underside */
  shaft: [number, number]
  /** galleries: deck underside, deck top, radius */
  g1: [number, number, number]
  g2: [number, number, number]
  white: number
  /** lantern base radius, glazing foot and top, dome foot, dome top, dome radius */
  lantern: [number, number, number, number, number, number]
  vane: number
  /** floodlight arms: azimuth; the detail model draws all, the low one the first two */
  arms: number[]
  /** portholes at the back of both shafts: z on the main shaft, z on the white one */
  portholes?: [number, number]
  /** anemometer mast (azimuth, radius, top) and camera post (azimuth) on gallery 2 */
  mast?: [number, number, number]
  camera?: number
  /** grey deflector plates over every other pane */
  plates?: boolean
}

type Rf = (z: number) => number
const dirs = (az: number) => { const c: [number, number] = [Math.sin(az * D2R), Math.cos(az * D2R)]; return { c, t: [c[1], -c[0]] as [number, number] } }

/** A lathe through profile points (r, z), bottom to top on the outside, `n` around; `flat` shades each facet flat. */
function lathe(p: Part, prof: RZ[], n: number, flat = false, cx = 0, cy = 0) {
  for (let i = 0; i + 1 < prof.length; i++) {
    const [r0, z0] = prof[i], [r1, z1] = prof[i + 1]
    const dr = r1 - r0, dz = z1 - z0, l = Math.hypot(dr, dz) || 1
    const nr = dz / l, nz = -dr / l
    for (let k = 0; k < n; k++) {
      const a0 = (k / n) * 2 * Math.PI, a1 = ((k + 1) / n) * 2 * Math.PI, am = (a0 + a1) / 2
      const P = (r: number, z: number, a: number): V3 => [cx + r * Math.cos(a), cy + r * Math.sin(a), z]
      const N = (a: number): V3 => { const b = flat ? am : a; return [nr * Math.cos(b), nr * Math.sin(b), nz] }
      if (r0 > 1e-6) p.tri(P(r0, z0, a0), P(r0, z0, a1), P(r1, z1, a1), undefined, undefined, undefined, [N(a0), N(a1), N(a1)])
      if (r1 > 1e-6) p.tri(P(r0, z0, a0), P(r1, z1, a1), P(r1, z1, a0), undefined, undefined, undefined, [N(a0), N(a1), N(a0)])
    }
  }
}

/** A closed prism: the outline (r, z) at azimuth az, star-shaped from its first point, from s0 to s1 across (s to the right of az, seen from inside). */
function prism(p: Part, az: number, pts: RZ[], s0: number, s1: number) {
  const { c, t } = dirs(az)
  const P = ([r, z]: RZ, s: number): V3 => [c[0] * r + t[0] * s, c[1] * r + t[1] * s, z]
  const f = (a: V3, b: V3, d: V3, n: V3) => p.tri(a, b, d, undefined, undefined, undefined, [n, n, n])
  let area = 0
  pts.forEach(([r, z], i) => { const [r2, z2] = pts[(i + 1) % pts.length]; area += r * z2 - r2 * z })
  const o = area > 0 ? 1 : -1
  for (let i = 1; i + 1 < pts.length; i++) {
    f(P(pts[0], s0), P(pts[i], s0), P(pts[i + 1], s0), [-t[0], -t[1], 0])
    f(P(pts[0], s1), P(pts[i], s1), P(pts[i + 1], s1), [t[0], t[1], 0])
  }
  pts.forEach((a, i) => {
    const b = pts[(i + 1) % pts.length], dr = b[0] - a[0], dz = b[1] - a[1], l = Math.hypot(dr, dz)
    const n: V3 = [(c[0] * dz * o) / l, (c[1] * dz * o) / l, (-dr * o) / l]
    f(P(a, s0), P(b, s0), P(b, s1), n); f(P(a, s0), P(b, s1), P(a, s1), n)
  })
}

/** A closed box at azimuth az: r0..r1 outward, s0..s1 across, z0..z1. */
const slab = (p: Part, az: number, r0: number, r1: number, s0: number, s1: number, z0: number, z1: number) =>
  prism(p, az, [[r0, z0], [r1, z0], [r1, z1], [r0, z1]], s0, s1)

/** A plate on a shaft, following its taper: `out` proud of it, closed back into it. */
const plate = (p: Part, az: number, rf: Rf, out: number, s0: number, s1: number, z0: number, z1: number) =>
  prism(p, az, [[rf(z0) - 0.12, z0], [rf(z0) + out, z0], [rf(z1) + out, z1], [rf(z1) - 0.12, z1]], s0, s1)

/** A straight bar between two (r, z) points, `h` deep below the line, s0..s1 across. */
const bar = (p: Part, az: number, a: RZ, b: RZ, h: number, s0: number, s1: number) =>
  prism(p, az, [a, b, [b[0], b[1] - h], [a[0], a[1] - h]], s0, s1)

/** A round plate on a shaft (a porthole), closed, `n`-sided. */
function disc(p: Part, az: number, r0: number, r1: number, z: number, rad: number, n: number) {
  const { c, t } = dirs(az)
  const P = (r: number, k: number): V3 => { const a = (k / n) * 2 * Math.PI, s = rad * Math.cos(a); return [c[0] * r + t[0] * s, c[1] * r + t[1] * s, z + rad * Math.sin(a)] }
  for (let k = 0; k < n; k++) {
    const a = ((k + 0.5) / n) * 2 * Math.PI, m: V3 = [t[0] * Math.cos(a), t[1] * Math.cos(a), Math.sin(a)], o: V3 = [c[0], c[1], 0]
    p.tri(P(r0, k), P(r0, k + 1), P(r1, k + 1), undefined, undefined, undefined, [m, m, m])
    p.tri(P(r0, k), P(r1, k + 1), P(r1, k), undefined, undefined, undefined, [m, m, m])
    if (k > 0 && k + 1 < n) p.tri(P(r1, 0), P(r1, k), P(r1, k + 1), undefined, undefined, undefined, [o, o, o])
  }
}

/** A flat pane facing azimuth az at distance r, outline (s, z). */
function pane(p: Part, az: number, r: number, hw: number, z0: number, z1: number) {
  const { c, t } = dirs(az), P = (s: number, z: number): V3 => [c[0] * r + t[0] * s, c[1] * r + t[1] * s, z], n: V3 = [c[0], c[1], 0]
  p.tri(P(-hw, z0), P(hw, z0), P(hw, z1), undefined, undefined, undefined, [n, n, n])
  p.tri(P(-hw, z0), P(hw, z1), P(-hw, z1), undefined, undefined, undefined, [n, n, n])
}

/** A gallery railing: rails as square rings, 8 posts every 45 degrees. */
function railing(p: Part, r: number, z0: number, h: number, rails: number[], seg: number, w: number) {
  for (const zr of rails) lathe(p, [[r - w, z0 + zr - w], [r + w, z0 + zr - w], [r + w, z0 + zr + w], [r - w, z0 + zr + w], [r - w, z0 + zr - w]], seg)
  for (let i = 0; i < 8; i++) slab(p, i * 45, r - w * 0.8, r + w * 0.8, -w * 0.8, w * 0.8, z0 - 0.05, z0 + h)
}

export function molenfeuer(m: Molenfeuer, detail: boolean): Layer[] {
  const main = new Part(), white = new Part(), concrete = new Part(), glass = new Part(), dark = new Part(), lamp = new Part()
  const N = detail ? 32 : 20
  const PL = m.plinth, [RT, RR] = m.ring, [R0, R1] = m.shaft, [G1, G1T, GR1] = m.g1, [G2, G2T, GR2] = m.g2, RW = m.white
  const [RL, LG0, LG1, DF, DOME, RD] = m.lantern
  const rMain: Rf = (z) => R0 + ((z - RT) / (G1 - RT)) * (R1 - R0), rWhite: Rf = () => RW, rLan: Rf = () => RL

  // ------------------------------------------------------------ plinth and stair (south)
  const hw = m.base === 'drum' ? 1.35 : 0.55
  let rail: RZ[], posts: [number, number, number][]
  if (m.base === 'drum') {
    lathe(concrete, [[2.39, 0], [2.39, PL], [0, PL]], N)
    // landing and stair in one concrete block, ten risers
    const top = PL - 0.08, rise = top / 10, y0 = 2.54, tread = 0.3
    slab(concrete, 180, 0, y0, -hw, hw, 0, top)
    for (let i = 1; i < 10; i++) slab(concrete, 180, y0 + (i - 1) * tread, y0 + i * tread, -hw, hw, 0, top - i * rise)
    rail = [[1.45, top + 1.0], [2.6, top + 1.0], [5.0, rise + 1.0]]
    posts = [[1.5, top - 0.05, top + 0.98], [2.55, top - 0.4, top + 0.98], [3.75, 0.4, (top + rise) / 2 + 0.98], [4.95, 0.05, rise + 1.0]]
  } else {
    { const a = 1.97; slab(concrete, 0, -a, a, -a, a, 0, PL) }
    // seven steel treads between two stringers, clear of the plinth
    const top = RT - 0.07, g = m.ground ?? 0, rise = (top - g) / 7, y0 = 2.3, tread = 0.33
    slab(concrete, 180, RR - 0.1, y0, -hw, hw, top - 0.08, top)
    for (let i = 1; i < 7; i++) slab(concrete, 180, y0 + (i - 1) * tread, y0 + i * tread + 0.02, -hw, hw, top - i * rise - 0.06, top - i * rise)
    for (const s of [-1, 1]) bar(concrete, 180, [y0 - 0.25, top + 0.02], [y0 + 6 * tread + 0.05, g + rise * 0.95], 0.2, s > 0 ? hw - 0.02 : -hw - 0.07, s > 0 ? hw + 0.07 : -hw + 0.02)
    rail = [[1.82, top + 1.02], [y0 + 0.1, top + 1.02], [y0 + 6 * tread, g + rise + 0.95]]
    posts = [[1.87, PL - 0.05, top + 1.0], [y0 + 0.05, top - 0.2, top + 1.0], [y0 + 6 * tread - 0.05, 0, g + rise + 0.95]]
  }
  for (const s of [-1, 1]) {
    const c = s * (hw + (m.base === 'drum' ? -0.1 : 0.025)), w = detail ? 0.03 : 0.045
    for (const dz of detail ? [0, -0.48] : [0]) for (let i = 0; i + 1 < rail.length; i++)
      bar(concrete, 180, [rail[i][0], rail[i][1] + dz], [rail[i + 1][0], rail[i + 1][1] + dz], 2 * w, c - w, c + w)
    for (const [y, z0, z1] of posts) slab(concrete, 180, y - w, y + w, c - w, c + w, z0, z1 - 0.02)
  }
  // the ring the steel tower stands on
  lathe(concrete, [[RR, PL - 0.05], [RR, RT], [R0 - 0.1, RT]], N)

  // ------------------------------------------------------------ shafts and galleries
  // eight brackets under each deck, hollowed to a quarter curve
  const bracket = (p: Part, az: number, r: Rf, out: number, zd: number, h: number) => {
    const rt = r(zd), zl = zd - h, k = detail ? 5 : 2, curve: RZ[] = []
    for (let i = 0; i <= k; i++) { const a = (i / k) * (Math.PI / 2); curve.push([out - (out - rt - 0.08) * Math.sin(a), zl + 0.12 + (h - 0.2) * Math.cos(a)]) }
    prism(p, az, [[rt - 0.15, zd + 0.03], [out, zd + 0.03], ...curve, [r(zl) + 0.08, zl], [r(zl) - 0.15, zl]], detail ? -0.035 : -0.06, detail ? 0.035 : 0.06)
  }
  lathe(main, [[R0, RT - 0.03], [R1, G1]], N)
  lathe(main, [[R1 - 0.1, G1], [GR1, G1], [GR1, G1T], [RW - 0.1, G1T]], N)
  for (let i = 0; i < 8; i++) bracket(main, i * 45, rMain, GR1 - 0.06, G1, 0.75)
  lathe(white, [[RW, G1T - 0.03], [RW, G2]], N)
  lathe(white, [[RW - 0.1, G2], [GR2, G2], [GR2, G2T], [RL - 0.1, G2T]], N)
  for (let i = 0; i < 8; i++) bracket(white, i * 45, rWhite, GR2 - 0.06, G2, 0.42)
  railing(white, GR1 - 0.07, G1T, 1.05, detail ? [1.03, 0.52] : [1.03], N, detail ? 0.035 : 0.055)
  railing(main, GR2 - 0.07, G2T, 1.05, detail ? [1.03, 0.52] : [1.03], N, detail ? 0.035 : 0.055)
  if (detail) for (const t of [0.36, 0.62]) { // plate seams
    const z = RT + t * (G1 - RT), r = rMain(z)
    lathe(main, [[r - 0.05, z], [r + 0.03, z], [r + 0.03, z + 0.05], [r - 0.05, z + 0.05]], N)
  }

  // the three doors over one another (south), their hinges and locks, the plate
  const doors: [Part, Rf, number, number, number][] = [[main, rMain, RT + 0.2, 1.95, 0.45], [white, rWhite, G1T + 0.12, 1.85, 0.42], [main, rLan, G2T + 0.12, Math.min(1.7, LG0 - G2T - 0.24), 0.36]]
  for (const [p, r, z, h, w] of doors) {
    // the corners cut, as the real doors' are round
    const { c, t } = dirs(180), k = 0.1, out: RZ[] = [[-w + k, 0], [w - k, 0], [w, k], [w, h - k], [w - k, h], [-w + k, h], [-w, h - k], [-w, k]]
    if (!detail) { plate(p, 180, r, 0.09, -w, w, z, z + h); continue }
    const P = (s: number, dz: number, o: number): V3 => { const q = r(z + dz) + o; return [c[0] * q + t[0] * s, c[1] * q + t[1] * s, z + dz] }, n: V3 = [c[0], c[1], 0]
    for (let i = 0; i < 8; i++) {
      const a = out[i], b = out[(i + 1) % 8], l = Math.hypot(b[0] - a[0], b[1] - a[1]), q = (b[1] - a[1]) / l, e: V3 = [t[0] * q, t[1] * q, -(b[0] - a[0]) / l]
      p.tri(P(a[0], a[1], -0.12), P(b[0], b[1], -0.12), P(b[0], b[1], 0.09), undefined, undefined, undefined, [e, e, e])
      p.tri(P(a[0], a[1], -0.12), P(b[0], b[1], 0.09), P(a[0], a[1], 0.09), undefined, undefined, undefined, [e, e, e])
      if (i > 0 && i < 7) p.tri(P(out[0][0], out[0][1], 0.09), P(a[0], a[1], 0.09), P(b[0], b[1], 0.09), undefined, undefined, undefined, [n, n, n])
    }
    for (const f of [0.2, 0.5, 0.8]) plate(p, 180, r, 0.17, -w + 0.08, -w + 0.28, z + h * f - 0.025, z + h * f + 0.025)
    for (const f of [0.15, 0.85]) plate(p, 180, r, 0.12, w - 0.02, w + 0.08, z + h * f - 0.05, z + h * f + 0.05)
  }
  if (detail) {
    plate(concrete, 180, rMain, 0.08, -0.25, 0.25, RT + 2.28, RT + 2.6)
    // cabinets at the foot of each stage, a third of the way round
    for (const az of [0, 116, 244]) {
      plate(main, az, rMain, 0.12, -0.22, 0.22, RT + 0.35, RT + 0.75)
      plate(white, az, rWhite, 0.12, -0.22, 0.22, G1T + 0.2, G1T + 0.55)
      plate(main, az, rLan, 0.12, -0.2, 0.2, G2T + 0.15, G2T + 0.5)
    }
  }
  if (m.portholes) for (const [p, r, z] of [[main, rMain, m.portholes[0]], [white, rWhite, m.portholes[1]]] as [Part, Rf, number][]) {
    const n = detail ? 16 : 8
    if (detail) disc(p, 0, r(z) - 0.12, r(z) + 0.07, z, 0.27, n)
    disc(dark, 0, r(z) - 0.12, r(z) + (detail ? 0.14 : 0.08), z, detail ? 0.2 : 0.25, n)
  }

  // floodlight arms on the upper railing
  const armR = GR2 + 0.95
  for (const az of detail ? m.arms : m.arms.slice(0, 2)) {
    const w = detail ? 0.035 : 0.055, z = G2T + 0.72
    bar(main, az, [GR2 - 0.12, z], [armR, z], 2 * w, -w, w)
    if (detail) bar(main, az, [GR2 - 0.08, G2T + 0.3], [armR - 0.15, z - 0.03], 0.06, -0.03, 0.03)
    slab(dark, az, armR - 0.1, armR + 0.16, -0.13, 0.13, z - 0.22, z + 0.04)
    slab(lamp, az, armR - 0.05, armR + 0.1, -0.09, 0.09, z - 0.29, z - 0.15)
  }

  // ------------------------------------------------------------ lantern and dome
  lathe(main, [[RL, G2T - 0.03], [RL, LG0], [RL - 0.25, LG0]], N)
  const rp = RL * Math.cos(Math.PI / 12) - 0.02, hp = rp * Math.tan(Math.PI / 12)
  for (let i = 0; i < 12; i++) pane(glass, (i + 0.5) * 30, rp, hp, LG0, LG1)
  for (let i = 0; i < 12; i++) if (detail || i % 2 === 0) slab(main, i * 30, RL - 0.1, RL + (detail ? 0.02 : 0.03), detail ? -0.045 : -0.06, detail ? 0.045 : 0.06, LG0 - 0.03, LG1 + 0.05)
  // the eave ring and the dome in twelve plates
  lathe(main, [[RL - 0.15, LG1], [RD, LG1], [RD, DF]], 12, true)
  const nd = detail ? 8 : 5
  lathe(main, Array.from({ length: nd }, (_, i) => { const t = (i / (nd - 1)) * (Math.PI / 2); return [i === nd - 1 ? 0 : RD * Math.cos(t), DF + (DOME - DF) * Math.sin(t)] as RZ }), 12, true)
  if (m.plates && detail) for (let i = 0; i < 12; i += 2)
    prism(concrete, (i + 0.5) * 30, [[RD * 0.95, LG1 - 0.06], [RD * 0.97 + 0.13, LG1 - 0.06], [RD * 0.97 + 0.05, DF + 0.06], [RD * 0.9, DF + 0.06]], -0.25, 0.25)

  // a ladder on each side, its rungs going on over the dome
  for (const az of [90, 270]) {
    const r = RD + 0.2, w = detail ? 0.03 : 0.05
    for (const s of [-0.2, 0.2]) slab(main, az, r - w, r + w, s - w, s + w, G2T - 0.03, DF)
    for (const z of [LG0 - 0.15, LG1 + 0.02]) slab(main, az, RL - 0.1, r + w, -0.2 - w, 0.2 + w, z, z + 0.08)
    if (!detail) continue
    for (let z = G2T + 0.3; z < DF - 0.1; z += 0.3) slab(main, az, r - 0.02, r + 0.02, -0.2, 0.2, z, z + 0.04)
    for (let i = 1; i < 6; i++) {
      const t = (i / 6.5) * (Math.PI / 2), rr = RD * Math.cos(t), z = DF + (DOME - DF) * Math.sin(t), k = 0.15
      for (const s of [-0.18, 0.18]) slab(main, az, rr - 0.12, rr + k, s - 0.02, s + 0.02, z, z + 0.04)
      slab(main, az, rr + k - 0.04, rr + k, -0.2, 0.2, z, z + 0.04)
    }
  }

  // the vane: mast, arrow and the tail plate with the year
  lathe(dark, [[0.035, DOME - 0.06], [0.035, DOME + m.vane], [0, DOME + m.vane + 0.03]], 6)
  {
    const z = DOME + m.vane * 0.6
    slab(dark, 90, -0.85, 0.3, -0.02, 0.02, z - 0.025, z + 0.025)
    prism(dark, 90, [[-0.8, z - 0.08], [-0.98, z], [-0.8, z + 0.08]], -0.03, 0.03)
    if (detail) for (const s of [-1, 1]) prism(dark, 90, [[0.15, z], [0.22, z + s * 0.13], [0.85, z + s * 0.13], [0.74, z]], -0.03, 0.03) // swallow tail
    else slab(dark, 90, 0.15, 0.82, -0.04, 0.04, z - 0.14, z + 0.14)
  }
  if (m.mast) {
    const [az, r, zt] = m.mast, { c } = dirs(az), w = detail ? 0.035 : 0.05
    lathe(concrete, [[w, G2T - 0.03], [w, zt], [0, zt + 0.02]], 6, false, c[0] * r, c[1] * r)
    slab(concrete, az, RD - 0.1, r + 0.02, -0.03, 0.03, LG1 + 0.03, LG1 + 0.1)
    if (detail) {
      slab(concrete, az, r - 0.28, r + 0.2, -0.02, 0.02, zt - 0.12, zt - 0.08)
      slab(concrete, az, r + 0.17, r + 0.2, -0.015, 0.015, zt - 0.12, zt + 0.55)
      slab(dark, az, r - 0.32, r - 0.2, -0.06, 0.06, zt - 0.14, zt + 0.02)
    }
  }
  if (m.camera !== undefined && detail) {
    const r = GR2 - 0.2
    slab(concrete, m.camera, r - 0.04, r + 0.04, -0.04, 0.04, G2T - 0.03, G2T + 1.3)
    slab(white, m.camera, r - 0.12, r + 0.16, -0.25, 0.2, G2T + 1.28, G2T + 1.5)
  }

  // floodlit at night from the arms (Ubahnverleih's and Radomianin's night photos): the white stage
  // bright, the painted shaft below only washed; the lantern glows in the light's colour
  const flood = (_: V3, n: V3) => (n[2] > 0.7 ? 0.3 : 0.9)
  const wash = (p: V3, n: V3) => (n[2] > 0.7 ? 0.2 : p[2] > G1T ? 0.6 : 0.35)
  return [
    { part: main, material: { ...finish(`${m.name}-paint`, m.main), floodlight: wash } },
    { part: white, material: { ...finish(`${m.name}-white`, 0xf1f1ec), floodlight: flood } },
    { part: concrete, material: finish(`${m.name}-concrete`, 0xb9b6ae) },
    { part: glass, material: finish(`neon-${m.name}-light`, m.light, 0.35) },
    { part: dark, material: finish(`${m.name}-dark`, 0x4a4f57) },
    { part: lamp, material: finish(`lamp-${m.name}`, 0x6a6f76) },
  ]
}

// heights over the pier head's walkway (see the header)
const WEST: Molenfeuer = {
  name: 'westmole', main: 0x2f9a55, light: 0x4f957d,
  base: 'drum', plinth: 1.65, ring: [1.78, 1.82], shaft: [1.66, 1.37],
  g1: [6.86, 7.0, 2.4], g2: [10.41, 10.55, 1.94], white: 1.37,
  lantern: [1.2, 11.92, 12.93, 13.1, 14.1, 1.28], vane: 1.0, arms: [90, 270, 0],
}

if (import.meta.main) await saveLods('rostock-westmole-leuchtfeuer', 'Molenfeuer Westmole', molenfeuer(WEST, false), molenfeuer(WEST, true), {
  frame: 'x east, y north, z up; metres; bearing 0; origin on the pier head at the anchor',
  anchor: [54.186812, 12.087256],
  bearing: 0,
})
