/**
 * Universität Rostock, Hauptgebäude: original procedural geometry, CC0-1.0,
 * no textures.
 * bun generators/rostock-universitaet.ts
 *
 * Writes two levels of detail in the same frame:
 * - models/rostock-universitaet.glb, the low model;
 * - models/rostock-universitaet.detail.glb, drawn from zoom 17: the
 *   windows' mullions, the risalits' medallions, inscription tablets and
 *   finials, the niche frames, the pilaster strips of the wings, the
 *   terracotta roof vents, the portal's columns and lunette.
 *
 * Map frame: x east, y north, z up, metres. Bearing -6.7 (the long walls
 * run 353.3 degrees). Anchor = the OSM outline's centroid, lng 12.133233,
 * lat 54.088041. The main front faces east onto Universitätsplatz.
 *
 * One building: the university's main building of 1866-70 by Hermann
 * Willebrand, Neo-Renaissance: a long four-storey block under a low slate
 * hipped roof, with a central risalit front and back over the stair hall,
 * and a lower wing to the south-west (OSM part 299823426) that meets it.
 *
 * Identity, in order: the east risalit rising a storey over the cornice,
 * crowned by a big semicircular pediment with the arms between two
 * smaller lunette gables and four little domed lanterns on its terracotta
 * pilasters; the facade's banding: a rusticated terracotta base, a mauve
 * pink ground storey, a terracotta frieze, two cream sgraffito storeys
 * with three-light windows in terracotta frames, a deep terracotta
 * cornice; the sandstone portal with its arched pediment; the statues in
 * niches and on the corner piers; the low grey roof; lanterns at the
 * corners and a lunette gable at the north end.
 *
 * Evidence
 *  - OSM (© OpenStreetMap contributors, ODbL): outline way/34479429
 *    (building=university, height 25.6 m, 4 levels, roof hipped, grey,
 *    neo-renaissance, colour #CB6951, wikidata Q23559651) and its parts
 *    299823419 (the stair hall, 25 m), 299823420 (the wings, 20 m),
 *    299823423 (the hall's glass roof, 26 m), 299823425 (the portal,
 *    7 m), 299823426 (the south-west wing, 18 m).
 *  - Surface model and bare earth, 1 m: © GeoBasis-DE/M-V 2024, DOM1 (WCS
 *    https://www.geodaten-mv.de/dienste/dom_wcs) and DGM (WCS
 *    https://www.geodaten-mv.de/dienste/dgm_wcs). The street before the
 *    east front is the lowest ground (z = 0); the court behind is about
 *    0.9 m higher. Read from the street: eaves 20.5 (east) and 20.3
 *    (west), ridge 24.4 about 9 m in, the hall's flat roof 24.6-25.0, the
 *    risalit's crown 26 (the lanterns' finials are thinner than a cell),
 *    the south-west wing's eaves about 14.5 and ridge 16.8.
 *  - Orthophoto: © GeoBasis-DE/M-V 2024, 20 cm DOP (WMS
 *    https://www.geodaten-mv.de/dienste/adv_dop): plan, the grey roofs,
 *    the hall's glass roof.
 *  - Photos:
 *    Dietmar Rabich, "Rostock, Universität, Hauptgebäude -- 2024 --
 *      5320.jpg", CC BY-SA 4.0,
 *      https://commons.wikimedia.org/wiki/File:Rostock,_Universit%C3%A4t,_Hauptgeb%C3%A4ude_--_2024_--_5320.jpg
 *      (the risalit frontal: every height of the front was scaled from it
 *      at 64 px/m over the risalit's 12.6 m, checked on the DOM's eave);
 *    Dietmar Rabich, "... -- 5310.jpg", "... -- 5315.jpg", "... --
 *      5477.jpg", "... -- 5478.jpg", "... -- 5479.jpg", CC BY-SA 4.0
 *      (the east front from Universitätsplatz; the portal; a corner pier's
 *      statues; the north end's niches; the risalit's crown);
 *    Oriol Sastre, "Hauptgebaeude Universitaet Rostock 20190808 01.jpg" and
 *      "02.jpg", CC BY-SA 4.0,
 *      https://commons.wikimedia.org/wiki/File:Hauptgebaeude_Universitaet_Rostock_20190808_01.jpg
 *      (the north-east corner and north end; the front, sunlit);
 *    Schiwago, "Rostock Universitätshauptgebäude Rückseite 2012-06-23.jpg",
 *      CC BY-SA 3.0,
 *      https://commons.wikimedia.org/wiki/File:Rostock_Universit%C3%A4tshauptgeb%C3%A4ude_R%C3%BCckseite_2012-06-23.jpg
 *      (the west side: cream render, brick frames, the back risalit);
 *    "Uni Rostock- Hauptgebaeude.jpg" (no author given), CC BY-SA 3.0,
 *      https://commons.wikimedia.org/wiki/File:Uni_Rostock-_Hauptgebaeude.jpg
 *      (the front obliquely);
 *    Birne1993, "Hauptgebäude der Universität Rostock.jpg", CC BY-SA 4.0,
 *      https://commons.wikimedia.org/wiki/File:Hauptgeb%C3%A4ude_der_Universit%C3%A4t_Rostock.jpg
 *      (the front and its south end's lanterns obliquely).
 *  - Published: de.wikipedia.org/wiki/Hauptgebäude_der_Universität_Rostock:
 *    built 1866-70 by Hermann Willebrand in the style of the Mecklenburg
 *    Renaissance (Fürstenhof Wismar), terracotta and sgraffito.
 *
 * Measured (front photo, DOM): risalit 12.6 m wide, 1 m proud; pilasters
 *   0.9 m; base 0-3.9, pink storey 3.9-8.6, frieze 8.6-9.7, cream storeys
 *   9.7-17.2, cornice 17.2-20.5; side lunettes to 25.0, the middle
 *   pediment to 26.8, lanterns' finials 26.0 and 27.6.
 * Estimated: the wings' window axes (seven each side, from oblique
 *   photos); the west side's windows (one photo, regularised); the south
 *   end (hidden by its neighbour below 16 m, drawn like the north end);
 *   the south-west wing (no photo: plain cream render with framed
 *   windows, from the orthophoto and DOM only).
 * Left out: the sgraffito ornament, inscriptions and medallions' faces,
 *   the lamp brackets, the flagpoles.
 * Doubts: the north end's skew follows OSM (its wall runs 7 degrees off
 *   square); the colours of the terracotta are pulled to the palette.
 */
import { Part, type V3 } from './mesh'
import { PALETTE, finish } from './palette'
import {
  type Face, type Mat, type Rows, type XY,
  archRows, at, backBand, ball, band, bandSlab, faceAt, faceBox, fp, loft, octagon, panel, poly, prism, rect, symRows, writeModel,
} from './rostock-steintor'

const XE = 13.0, XW = -5.0, YS = -26.7
const NW: XY = [XW, 35.9], NE: XY = [XE, 33.7]
const EAVE = 20.5, RIDGE = 24.4
const RY0 = -2.0, RY1 = 10.6, RC = (RY0 + RY1) / 2 // the risalits' extent along the block
const RXE = 14.2, RXW = -7.0
const HALL = 24.6

/** A window head as a segmental arch: jambs z0..zs, then an arc rising `rise`. */
function segRows(uc: number, hw: number, z0: number, zs: number, rise: number, seg: number): Rows {
  const rows: Rows = [[uc - hw, uc + hw, z0], [uc - hw, uc + hw, zs]]
  if (rise <= 0.01) return rows
  const R = (hw * hw + rise * rise) / (2 * rise), t0 = Math.asin(hw / R)
  for (let i = 1; i <= seg; i++) {
    const t = t0 * (1 - i / seg)
    rows.push([uc - R * Math.sin(t), uc + R * Math.sin(t), zs + R * Math.cos(t) - R * Math.cos(t0)])
  }
  return rows
}

/** A frame round a row profile: the profile grown by `w`, as a slab behind the window. */
const grow = (rows: Rows, w: number): Rows => rows.map(([a, b, z], i) => [a - w, b + w, i === 0 ? z - w : z + (i === rows.length - 1 ? w : 0)])

export function build(detail: boolean): Mat[] {
  const terra = new Part(), cream = new Part(), pink = new Part(), roof = new Part(), win = new Part(), glass = new Part()
  const seg = detail ? 8 : 4
  const sseg = detail ? 4 : 3 // segmental heads

  // ---- massing ------------------------------------------------------------------
  const body: XY[] = [[XW, YS], [XE, YS], NE, NW]
  prism(cream, body, 0, EAVE, false)
  prism(cream, rect(RXW, RXE, RY0, RY1), 0, 23.3, false)
  loft(roof, [at(rect(RXW, RXE, RY0, RY1), 23.3), at(rect(RXW + 1.6, RXE - 1.6, RY0 + 0.6, RY1 - 0.6), HALL)])
  poly(roof, at(rect(RXW + 1.6, RXE - 1.6, RY0 + 0.6, RY1 - 0.6), HALL), [0, 0, 1])
  // the hall's glass roof
  loft(glass, [at(rect(2.0, 12.3, 0.8, 6.5), HALL), at([[2.0, 3.65], [12.3, 3.65], [12.3, 3.65], [2.0, 3.65]], HALL + 1.2)])

  // the low hipped roof, its soffit
  {
    const ov = 0.6
    const ring: V3[] = [[XW - ov, YS - ov, EAVE], [XE + ov, YS - ov, EAVE], [NE[0] + ov, NE[1] + ov, EAVE], [NW[0] - ov, NW[1] + ov, EAVE]]
    const xm = (XW + XE) / 2, half = (XE - XW) / 2
    loft(roof, [ring, [[xm, YS + half, RIDGE], [xm, YS + half, RIDGE], [xm, (NE[1] + NW[1]) / 2 - half, RIDGE], [xm, (NE[1] + NW[1]) / 2 - half, RIDGE]]])
    const w = at(body, EAVE)
    for (let i = 0; i < 4; i++) poly(terra, [ring[(i + 1) % 4], ring[i], w[i], w[(i + 1) % 4]], [0, 0, -1])
  }

  // the south-west wing: a lower hipped block meeting the main one
  {
    const a: XY = [-28.0, -24.9], b: XY = [-4.9, -22.0], c: XY = [-5.1, -10.6], d: XY = [-29.5, -13.7]
    prism(cream, [a, b, c, d], 0, 14.5, false)
    const L = Math.hypot(b[0] - a[0], b[1] - a[1]), ex = [(b[0] - a[0]) / L, (b[1] - a[1]) / L]
    const W = 11.3, h = W / 2
    const mid = (p: XY, q: XY): XY => [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2]
    const m0 = mid(a, d), m1 = mid(b, c)
    const r0: XY = [m0[0] + ex[0] * h, m0[1] + ex[1] * h], r1: XY = [m1[0] - ex[0] * 1.0, m1[1] - ex[1] * 1.0]
    const ov = 0.4
    const grow4 = (p: XY): V3 => {
      const cx = (a[0] + c[0]) / 2, cy = (a[1] + c[1]) / 2, dx = p[0] - cx, dy = p[1] - cy, l = Math.hypot(dx, dy)
      return [p[0] + (dx / l) * ov, p[1] + (dy / l) * ov, 14.5]
    }
    loft(roof, [[grow4(a), grow4(b), grow4(c), grow4(d)], [[r0[0], r0[1], 16.8], [r1[0], r1[1], 16.8], [r1[0], r1[1], 16.8], [r0[0], r0[1], 16.8]]])
    const eave = [a, b, c, d]
    for (let i = 0; i < 4; i++) { const p = eave[i], q = eave[(i + 1) % 4]; poly(terra, [grow4(q), grow4(p), [p[0], p[1], 14.5], [q[0], q[1], 14.5]], [0, 0, -1]) }
    // its windows: two rows of framed windows on the south and north sides
    const sF: Face = { o: [a[0], a[1], 0], U: [ex[0], ex[1], 0], n: [ex[1], -ex[0], 0] }
    const Ln = Math.hypot(d[0] - c[0], d[1] - c[1]), nx = [(d[0] - c[0]) / Ln, (d[1] - c[1]) / Ln] // not quite parallel to the south side
    const nF: Face = { o: [c[0], c[1], 0], U: [nx[0], nx[1], 0], n: [nx[1], -nx[0], 0] }
    for (const [f, len] of [[sF, L], [nF, Ln]] as [Face, number][]) {
      const n = Math.floor((len - 2) / 3.4)
      for (let i = 0; i < n; i++) {
        const u = 1 + (len - 2) * (i + 0.5) / n
        for (const [z0, zs] of [[2.5, 4.7], [6.5, 9.0], [10.6, 12.8]]) {
          band(terra, f, grow(segRows(u, 0.75, z0, zs, 0.3, 3), 0.22), 0.06)
          band(win, f, segRows(u, 0.75, z0, zs, 0.3, 3), 0.12)
        }
      }
      faceBox(terra, f, 0, len, 13.8, 14.5, 0.25, 0)
    }
  }

  // ---- facade kit ------------------------------------------------------------------
  /** The horizontal banding of a face from u0 to u1. */
  const banding = (f: Face, u0: number, u1: number, front: boolean) => {
    if (front) {
      faceBox(terra, f, u0, u1, 0, 3.9, 0.06, 0, false) // rusticated base
      // the pink storey, ending behind the corner pilasters (but running up to the risalit)
      faceBox(pink, f, u0 === RY1 ? u0 : u0 + 0.1, u1 === RY0 ? u1 : u1 - 0.1, 3.9, 8.6, 0.06, 0, false)
      faceBox(terra, f, u0, u1, 8.6, 9.7, 0.12, 0, false) // frieze
    } else {
      faceBox(terra, f, u0, u1, 0, 1.6, 0.06, 0, false)
      faceBox(terra, f, u0, u1, 8.7, 9.2, 0.1, 0, false)
    }
    faceBox(terra, f, u0, u1, 18.2, 19.6, 0.1, 0, false) // frieze under the cornice
    faceBox(terra, f, u0 - 0.15, u1 + 0.15, 19.6, EAVE, 0.45, 0) // the cornice
    if (detail) {
      faceBox(terra, f, u0, u1, 13.6, 13.85, 0.06, 0, false) // behind the niches (0.12) it crosses
      if (front) faceBox(terra, f, u0, u1, 3.75, 4.0, 0.12, 0, false)
      // brackets under the cornice
      for (let u = u0 + 0.4; u < u1 - 0.2; u += 0.9) faceBox(terra, f, u - 0.12, u + 0.12, 19.25, 19.6, 0.35, 0.1)
    }
  }
  /** One window axis of the wings. */
  const axis = (f: Face, u: number, front: boolean, hw = 0.95) => {
    const rows: Rows[] = front
      ? [segRows(u, 0.7, 1.2, 2.9, 0, 1), segRows(u, hw, 4.6, 7.5, 0, 1), segRows(u, hw, 10.0, 12.7, 0.35, sseg), segRows(u, hw, 14.0, 16.7, 0.35, sseg)]
      : [segRows(u, 0.7, 2.2, 3.8, 0.2, 3), segRows(u, hw * 0.85, 5.2, 7.6, 0.35, sseg), segRows(u, hw * 0.85, 10.3, 12.7, 0.35, sseg), segRows(u, hw * 0.85, 14.3, 16.5, 0.35, sseg)]
    rows.forEach((r, i) => {
      const d = front && i < 2 ? 0.06 : 0 // the base and the pink storey stand proud of the wall
      if (i > 0) band(terra, f, grow(r, 0.24), d + 0.06)
      band(win, f, r, i > 0 ? d + 0.12 : d + 0.06)
      if (detail && i > 0) {
        const [a, b, z0] = r[0], zt = r[1][2]
        for (const k of [1, 2]) faceBox(terra, f, a + ((b - a) * k) / 3 - 0.06, a + ((b - a) * k) / 3 + 0.06, z0, zt, d + 0.18, d + 0.06)
        faceBox(terra, f, a - 0.3, b + 0.3, z0 - 0.38, z0 - 0.2, 0.2, 0) // sill
      }
    })
  }
  const pilaster = (f: Face, u: number, z1 = EAVE - 0.9, w = 0.45) => faceBox(terra, f, u - w, u + w, 0, z1, 0.22, 0, false)
  /** A niche with a statue in it, in the cream zone. */
  const niche = (f: Face, u: number, off = 0) => {
    band(terra, f, grow(archRows(u, 0.7, 11.2, 14.1, 0.5, seg), 0.22), off + 0.06)
    band(pink, f, archRows(u, 0.7, 11.2, 14.1, 0.5, seg), off + 0.12)
    faceBox(cream, f, u - 0.95, u + 0.95, 10.75, 11.2, off + 0.45, off) // console
    statue(f, u, 11.2, off + 0.1, 1.85)
  }
  const statue = (f: Face, u: number, z0: number, off: number, h: number) => {
    bandSlab(cream, f, symRows(u, [[0.3, z0], [0.33, z0 + h * 0.45], [0.27, z0 + h * 0.75], [0.2, z0 + h * 0.82]]), off, off + 0.45)
    const c = fp(f, u, z0 + h * 0.9, off + 0.22)
    ball(cream, c[0], c[1], c[2], h * 0.1, detail ? 8 : 5)
  }
  /** A small domed lantern with a finial. */
  const lantern = (cx: number, cy: number, z0: number, z1: number, r = 0.42) => {
    const g = (rr: number): XY[] => detail ? octagon(cx, cy, rr) : Array.from({ length: 6 }, (_, k) => [cx + rr * Math.cos((Math.PI * k) / 3), cy + rr * Math.sin((Math.PI * k) / 3)] as XY)
    prism(terra, g(r), z0, z1, false, true)
    poly(terra, at(g(r + 0.06), z1).reverse(), [0, 0, -1]) // under the dome's rim
    loft(terra, [at(g(r + 0.06), z1), at(g(r * 0.75), z1 + r * 0.6), at(g(0.04), z1 + r * 1.2)])
    loft(roof, [at(g(0.07), z1 + r * 1.1), at(g(0.01), z1 + r * 1.1 + 0.8)])
    if (detail) ball(roof, cx, cy, z1 + r * 1.1 + 0.35, 0.13, 5)
    if (detail) {
      for (let k = 0; k < 8; k += 2) {
        const a = (Math.PI / 4) * k + Math.PI / 8
        const f: Face = { o: [cx, cy, 0], U: [-Math.sin(a), Math.cos(a), 0], n: [Math.cos(a), Math.sin(a), 0] }
        band(win, f, archRows(0, r * 0.3, z0 + 0.25, z1 - 0.35 - r * 0.3, 0.5, 4), r * 0.93)
      }
    }
  }

  // ---- the east front ----------------------------------------------------------------
  const E = faceAt(XE, 0, 1, 0)
  for (const [u0, u1] of [[YS, RY0], [RY1, NE[1]]]) {
    banding(E, u0, u1, true)
    const n = 7, s = (u1 - u0 - 1.0) / n
    for (let i = 0; i < n; i++) axis(E, u0 + (u0 < 0 ? 1.0 : 0) + (i + 0.5) * s, true)
  }
  for (const u of [YS + 0.45, NE[1] - 0.45]) pilaster(E, u)
  // statues on the corner piers
  for (const u of [YS + 0.45, NE[1] - 0.45]) {
    faceBox(cream, E, u - 0.55, u + 0.55, 9.4, 10.1, 0.75, 0)
    statue(E, u, 10.1, 0.25, 1.8)
  }
  if (detail) for (const [u0, u1] of [[YS, RY0], [RY1, NE[1]]]) {
    const n = 7, s = (u1 - u0 - 1.0) / n
    for (let i = 1; i < n; i++) faceBox(terra, E, u0 + (u0 < 0 ? 1.0 : 0) + i * s - 0.12, u0 + (u0 < 0 ? 1.0 : 0) + i * s + 0.12, 9.7, 17.2, 0.06, 0)
  }

  // the east risalit
  const risalit = (f: Face, front: boolean) => {
    const c = RC * (f.U[1] > 0 ? 1 : -1) // u of the risalit's middle on this face
    banding(f, c - 6.3, c + 6.3, front)
    const pil = [-5.85, -2.1, 2.1, 5.85]
    for (const p of pil) faceBox(terra, f, c + p - 0.45, c + p + 0.45, 0, p * p > 9 ? 23.6 : 24.6, 0.3, 0, false)
    // above the risalit's walls the pilasters go on as piers as deep as the attic
    for (const p of pil) {
      const r: Rows = [[c + p - 0.45, c + p + 0.45, 23.3], [c + p - 0.45, c + p + 0.45, p * p > 9 ? 23.6 : 24.6]]
      bandSlab(terra, f, r, -1.0, 0.0)
      backBand(terra, f, r, -1.0)
    }
    // the attic: side bays with lunette gables, the middle under its pediment
    for (const s of [-1, 1]) {
      const uc = c + s * 3.975
      bandSlab(cream, f, archRows(uc, 1.425, 20.5, 23.3, 0.5, seg), -1.0, 0.0)
      backBand(terra, f, grow(archRows(uc, 1.425, 20.5, 23.3, 0.5, seg), 0.25), -1.0)
      bandSlab(terra, f, grow(archRows(uc, 1.425, 23.3, 23.3, 0.5, seg).slice(1), 0.25), -1.0, 0.12)
      for (const k of [-1, 1]) band(win, f, archRows(uc + k * 0.5, 0.36, 20.0, 21.6, 0.5, seg), 0.07)
      if (detail) {
        const m = fp(f, uc, 23.9, 0.14), ring: V3[] = []
        for (let k = 0; k < 10; k++) ring.push(fp(f, uc + 0.45 * Math.cos((2 * Math.PI * k) / 10), 23.9 + 0.45 * Math.sin((2 * Math.PI * k) / 10), 0.15))
        poly(terra, ring, f.n)
        void m
      }
      lantern(...(fp(f, c + s * 5.85, 0, 0.0).slice(0, 2) as XY), 23.6, 24.9, 0.4)
      lantern(...(fp(f, c + s * 2.1, 0, 0.0).slice(0, 2) as XY), 24.6, 26.3, 0.42)
    }
    bandSlab(cream, f, [[c - 1.65, c + 1.65, 20.5], [c - 1.65, c + 1.65, 24.6]], -1.0, 0.0)
    backBand(cream, f, [[c - 1.65, c + 1.65, 20.5], [c - 1.65, c + 1.65, 24.3]], -1.0) // its back stands above the roof (the cap above closes its own)
    faceBox(terra, f, c - 2.1, c + 2.1, 24.3, 24.8, 0.25, -1.0)
    backBand(terra, f, [[c - 2.1, c + 2.1, 24.3], [c - 2.1, c + 2.1, 24.8]], -1.0)
    bandSlab(terra, f, archRows(c, 1.95, 24.8, 24.8, 0.5, seg).slice(1), -1.0, 0.1)
    backBand(terra, f, archRows(c, 1.95, 24.8, 24.8, 0.5, seg).slice(1), -1.0)
    for (let k = -1; k <= 1; k++) band(win, f, archRows(c + k * 0.95, 0.38, 20.4, 22.4, 0.5, seg), 0.07)
    prism(roof, octagon(...(fp(f, c, 0, -0.4).slice(0, 2) as XY), 0.05), 26.6, 27.7)
    ball(roof, ...(fp(f, c, 27.2, -0.4) as [number, number, number]), 0.16, 5)
    if (detail) {
      for (const s of [-1, 1]) {
        prism(roof, octagon(...(fp(f, c + s * 3.975, 0, -0.4).slice(0, 2) as XY), 0.04), 24.7, 25.6)
        ball(roof, ...(fp(f, c + s * 3.975, 25.3, -0.4) as [number, number, number]), 0.12, 5)
      }
      faceBox(cream, f, c - 1.4, c + 1.4, 18.0, 19.4, 0.16, 0) // the dedication tablet
      for (const s of [-1, 1]) faceBox(cream, f, c + s * 3.975 - 0.9, c + s * 3.975 + 0.9, 18.4, 18.9, 0.16, 0)
    }
    // middle bay: the tall window; side bays: niches and medallions
    if (front) {
      band(terra, f, grow(archRows(c, 1.05, 11.2, 15.4, 0.5, seg), 0.22), 0.06)
      band(win, f, archRows(c, 1.05, 11.2, 15.4, 0.5, seg), 0.12)
      if (detail) for (const k of [-1, 1]) faceBox(cream, f, c + k * 0.35 - 0.07, c + k * 0.35 + 0.07, 11.2, 15.6, 0.18, 0.1)
      for (const s of [-1, 1]) {
        niche(f, c + s * 3.975)
        const ring: V3[] = []
        for (let k = 0; k < 10; k++) ring.push(fp(f, c + s * 3.975 + 0.45 * Math.cos((2 * Math.PI * k) / 10), 15.9 + 0.45 * Math.sin((2 * Math.PI * k) / 10), 0.06))
        poly(terra, ring, f.n)
        // the pink storey's arched windows
        band(cream, f, grow(archRows(c + s * 3.975, 0.75, 4.3, 6.8, 0.5, seg), 0.22), 0.12)
        band(win, f, archRows(c + s * 3.975, 0.75, 4.3, 6.8, 0.5, seg), 0.18)
        band(win, f, segRows(c + s * 3.975, 0.75, 1.2, 2.9, 0, 1), 0.12)
        // statues on the outer pilasters
        faceBox(cream, f, c + s * 5.85 - 0.5, c + s * 5.85 + 0.5, 9.4, 10.1, 0.75, 0.3)
        statue(f, c + s * 5.85, 10.1, 0.35, 1.75)
      }
      // the sandstone portal
      {
        const pf = faceAt(RXE + 1.5, 0, 1, 0)
        const u0 = 2.3, u1 = 7.3, uc = (u0 + u1) / 2
        prism(pink, rect(RXE, RXE + 1.5, u0, u1), 0, 8.6, true)
        bandSlab(pink, pf, segRows(uc, 2.9, 8.6, 9.0, 1.9, seg), -1.5, 0.1, true)
        band(terra, pf, archRows(uc, 1.7, 0.3, 4.6, 0.5, seg), 0.06)
        band(win, pf, archRows(uc, 1.3, 0.3, 4.6, 0.5, seg), 0.12)
        band(win, pf, [[uc - 1.6, uc + 1.6, 7.0], [uc - 1.6, uc + 1.6, 8.0]], 0.06)
        faceBox(cream, pf, uc - 2.0, uc + 2.0, 8.0, 8.6, 0.12, 0)
        for (const k of [-1, 1]) prism(cream, octagon(RXE + 1.75, uc + k * 2.1, 0.3), 0, 8.4)
        if (detail) {
          for (const k of [-1, 1]) {
            faceBox(cream, pf, uc + k * 2.1 - 0.46, uc + k * 2.1 + 0.46, 8.4, 8.75, 0.5, -1.4)
          }
          for (let k = -1; k <= 1; k++) faceBox(pink, pf, uc + k * 0.85 - 0.08, uc + k * 0.85 + 0.08, 6.9, 8.0, 0.12, 0.02)
          const ring: V3[] = []
          for (let k = 0; k < 10; k++) ring.push(fp(pf, uc + 0.55 * Math.cos((2 * Math.PI * k) / 10), 9.6 + 0.55 * Math.sin((2 * Math.PI * k) / 10), 0.17))
          poly(cream, ring, pf.n)
        }
      }
    } else {
      // the back: three tall blank sgraffito panels over the stair hall, one window per bay below
      for (const k of [-1, 0, 1]) {
        const u = c + k * 3.975, hw = k === 0 ? 1.3 : 1.2
        band(terra, f, [[u - hw - 0.2, u + hw + 0.2, 9.8], [u - hw - 0.2, u + hw + 0.2, 17.6]], 0.06)
        band(cream, f, [[u - hw, u + hw, 10.0], [u - hw, u + hw, 17.4]], 0.12)
        const ring: V3[] = []
        for (let q = 0; q < 8; q++) ring.push(fp(f, u + 0.42 * Math.cos((Math.PI * q) / 4 + Math.PI / 8), 16.2 + 0.42 * Math.sin((Math.PI * q) / 4 + Math.PI / 8), 0.18))
        poly(terra, ring, f.n)
        band(terra, f, grow(segRows(u, 0.65, 4.8, 7.2, 0.3, sseg), 0.18), 0.06)
        band(win, f, segRows(u, 0.65, 4.8, 7.2, 0.3, sseg), 0.12)
        if (detail) faceBox(terra, f, u - hw, u + hw, 9.0, 9.6, 0.1, 0)
      }
    }
  }
  risalit(faceAt(RXE, 0, 1, 0), true)
  risalit(faceAt(RXW, 0, -1, 0), false)

  // ---- the west side --------------------------------------------------------------
  const Wf = faceAt(XW, 0, -1, 0)
  for (const [u0, u1] of [[-NW[1], -RY1], [-RY0, -YS]]) {
    banding(Wf, u0, u1, false)
    const n = 7, s = (u1 - u0) / n
    for (let i = 0; i < n; i++) {
      const u = u0 + (i + 0.5) * s
      if (u > 10 && u < 22.5) continue
      axis(Wf, u, false)
    }
  }
  // where the south-west wing meets it, only its upper windows
  {
    const n = 7, s = (-YS - -RY0) / n
    for (let i = 0; i < n; i++) {
      const u = -RY0 + (i + 0.5) * s
      if (u > 10 && u < 22.5) for (const z0 of [14.3]) band(win, Wf, segRows(u, 0.8, z0 + 1.0, z0 + 2.2, 0.3, 3), 0.08)
    }
  }

  // ---- the two ends ------------------------------------------------------------------
  const endFace = (a: XY, b: XY): Face => {
    const dx = b[0] - a[0], dy = b[1] - a[1], l = Math.hypot(dx, dy)
    return { o: [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2, 0], U: [dx / l, dy / l, 0], n: [dy / l, -dx / l, 0] }
  }
  const Nf = endFace(NE, NW), Sf = endFace([XW, YS], [XE, YS])
  for (const [f, full] of [[Nf, true], [Sf, false]] as [Face, boolean][]) {
    const half = full ? Math.hypot(NE[0] - NW[0], NE[1] - NW[1]) / 2 : (XE - XW) / 2
    banding(f, -half, half, true)
    for (const u of [-half + 0.45, half - 0.45]) pilaster(f, u)
    const axes = [-6.6, -3.3, 0, 3.3, 6.6]
    axes.forEach((u, i) => {
      if (!full && i !== 2) {
        // the south end: hidden below 16 m by the neighbour, only the top shows
        band(win, f, segRows(u, 0.8, 16.6 - 1.0, 16.6, 0, 1), 0.08)
        return
      }
      if (!full) return
      if (i % 2 === 1) {
        niche(f, u)
        band(win, f, segRows(u, 0.95, 4.6, 7.5, 0, 1), 0.12)
        band(win, f, segRows(u, 0.7, 1.2, 2.9, 0, 1), 0.12)
      } else axis(f, u, true)
    })
    // the end's attic: a lunette gable between two lanterns, lanterns at the corners
    bandSlab(cream, f, archRows(0, 2.0, EAVE - 0.4, 21.3, 0.5, seg), -0.8, 0.0)
    backBand(terra, f, grow(archRows(0, 2.0, EAVE - 0.4, 21.3, 0.5, seg), 0.25), -0.8)
    bandSlab(terra, f, grow(archRows(0, 2.0, 21.3, 21.3, 0.5, seg).slice(1), 0.25), -0.8, 0.12)
    for (const k of [-1, 1]) band(win, f, archRows(k * 0.55, 0.36, 20.9, 22.1, 0.5, seg), 0.06)
    for (const s of [-1, 1]) {
      const p = fp(f, s * 2.4, 0, -0.3)
      lantern(p[0], p[1], 19.8, 22.6, 0.38)
      const q = fp(f, s * (half - 0.45), 0, -0.3)
      lantern(q[0], q[1], 20.6, 22.4, 0.4)
    }
  }

  // small terracotta vents along the eaves
  if (detail) {
    for (const y of [-22, -16, -10, 14, 20, 26, 31]) {
      prism(terra, rect(XE - 1.6, XE - 1.0, y - 0.3, y + 0.3), EAVE, EAVE + 1.0)
      poly(terra, at(rect(XE - 1.65, XE - 0.95, y - 0.35, y + 0.35), EAVE + 1.0).reverse(), [0, 0, -1])
      loft(terra, [at(rect(XE - 1.65, XE - 0.95, y - 0.35, y + 0.35), EAVE + 1.0), at(rect(XE - 1.3, XE - 1.3, y, y), EAVE + 1.5)])
    }
  }

  return [
    { part: terra, material: finish('universitaet-terracotta', 0xbf6b4d) },
    { part: cream, material: finish('universitaet-cream', 0xebe3d2) },
    { part: pink, material: finish('universitaet-pink', 0xc4a29b) },
    { part: roof, material: finish('universitaet-slate', 0x8e959c) },
    { part: win, material: PALETTE.window },
    { part: glass, material: PALETTE.glass },
  ]
}

if (import.meta.main) {
  await writeModel('Universität Rostock, Hauptgebäude', 'rostock-universitaet.glb', build(false), 9000, 400_000, 'generators/rostock-universitaet.ts')
  await writeModel('Universität Rostock, Hauptgebäude', 'rostock-universitaet.detail.glb', build(true), 40_000, 1_500_000, 'generators/rostock-universitaet.ts')
}
