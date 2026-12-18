/**
 * Fünf-Giebel-Haus, Rostock: the 1986 GDR housing and shop block on the
 * north side of Universitätsplatz, Universitätsplatz 8 and Kröpeliner
 * Straße 8-10, five tall brick gables in a "neo-Hanseatic" row with a white
 * rendered corner house under a mansard roof at its west end. Original
 * procedural geometry, CC0-1.0, no textures.  bun generators/rostock-fuenf-giebel-haus.ts
 *
 * Writes two levels of detail in the same frame:
 *  - models/rostock-fuenf-giebel-haus.glb, the low model;
 *  - models/rostock-fuenf-giebel-haus.detail.glb, drawn from zoom 17: white
 *    frames round every window, the shop canopies and the courtyard windows
 *    of the corner house.
 *
 * Frame: x east, y north, z up, metres, turned by the bearing; origin at the
 * area centroid of the two OSM outlines; z 0 the lowest ground under the
 * footprint (the square slopes about 0.5 m, highest in the west).
 *
 * One model: OSM draws the row as way/34479561 (the corner house and the
 * three western gables) and way/34479525 (the two eastern gables, No. 8);
 * they share a party wall, so both are drawn here. Left out: the white
 * corner house at the east end (Universitätsplatz 7, way/34479595), a
 * separate building with its own address and design, and the flat-roofed
 * courtyard block behind (way/34479486), which stands apart.
 *
 * Evidence (open only):
 *  - OSM ways 34479561 and 34479525 (outline, front steps), node/1312765083
 *    (name, address, wikidata Q138510164).
 *  - GeoBasis-DE/M-V DOM1 and DGM (© GeoBasis-DE/M-V 2024, attribution
 *    required), read on a 1 m grid in the model frame: ground 1.0 to 1.6 m
 *    over its lowest point; the roofs behind the gables 21.3 m, five N-S ridge plateaus
 *    about 4 m wide centred at x -15, -5, 4.5, 15 and 25; the roofs between
 *    them at 18.8 m; the corner house's flat roof top 18.7 m, its front wall
 *    set back to y -3 above a one-storey shop front.
 *  - GeoBasis-DE/M-V digital orthophoto 2024 (roof layout).
 *  - Photos on Wikimedia Commons: Schiwago, "Rostock Universitaetsplatz
 *    2011-02-12" (CC BY 2.5), the whole south front square on; Darkone,
 *    "Rostock Fünfgiebelhaus 1" (CC BY-SA 2.5) from the south-east; Jörg
 *    Blobelt, "19860909040NR Rostock Universitätsplatz Fünfgiebelhaus" and
 *    "19860909060NR Rostock Kröpeliner Straße 8-10 Fünfgiebelhaus" (CC BY-SA
 *    4.0); Ra Boe, "Rostock 2010 - Fünfgiebelhaus - by-RaBoe 003" (CC BY-SA
 *    3.0 de); Jürgen Sindermann, Bundesarchiv Bild 183-1986-0502-011
 *    (CC BY-SA 3.0 de).
 *
 * Measured (DOM): the roofs behind the gables (ridge plateaus 21.3 m), the
 * roofs between them (18.8 m), the corner house's top, the gable positions.
 * Photo-scaled over the DOM: the gables themselves. A gable is a thin wall
 * the 1 m DOM under-reads, so each outline and tip is scaled from Schiwago's
 * near-frontal south elevation against the OSM front widths: vertical to
 * 18.4 m, a small shoulder, steep straight sides to a pointed tip at 22.4,
 * 23.2, 23.0, 24.3 and 23.2 m (west to east), rising above the roofs behind.
 * The white copings (0.5 m) along the gable edges and the white pilaster
 * strips (0.5 m; one on the first gable, two on the second and fourth) are
 * from the same photo. Estimated from photos: storey heights, window
 * columns, the 3.6 m shop storey and its white band, the corner house's
 * eaves (12 m) and its two rows of round-headed dormers.
 * Doubts: the courtyard side is not seen in any open photo (windows there
 * are guesses); the gables' tops may differ more than the DOM shows.
 */
import { Part, type V3 } from './mesh'
import { PALETTE, finish } from './palette'
import { triangulate, type XY } from './chi-aon-center'
import { walls, cap, inset, face, ccw } from './munich-frauenkirche'
import { writeLods, fac, boxF, pane, surround, type Fac, type ArchKind } from './frankfurt-roemer'

const ID = 'rostock-fuenf-giebel-haus'
const BEARING = -4.5
const ZS = 16.6 // main eaves (DOM)
const ZK = 18.4 // where the gables' outlines leave the vertical (photo)
const ZR = 21.3 // the roofs behind the gables (DOM ridge plateaus)
const ZV = 18.8 // the roofs between the gables (DOM)
const FL = [5.0, 7.85, 10.7, 13.55] // window sills of the four full storeys
const WH = 1.6 // window height

/** A gable unit: centre, half-width, top height, top half-width, front and back y, window columns. */
type Gable = { c: number; hw: number; zt: number; yf: number; yb: number; cols: [number, number][]; top: ArchKind; strips: number[] }
const GABLES: Gable[] = [
  { c: -15.0, hw: 3.6, zt: 22.4, yf: -5.5, yb: 8.5, cols: [[-1.7, 0.65], [1.7, 0.65]], top: 'flat', strips: [0] },
  { c: -5.0, hw: 3.6, zt: 23.2, yf: -5.5, yb: 8.5, cols: [[-2.1, 0.5], [0, 0.5], [2.1, 0.5]], top: 'flat', strips: [-1.05, 1.05] },
  { c: 4.5, hw: 3.6, zt: 23.0, yf: -7.6, yb: 7.5, cols: [[-1.6, 0.7], [1.6, 0.7]], top: 'round', strips: [] },
  { c: 15.0, hw: 3.6, zt: 24.3, yf: -8.6, yb: 6.4, cols: [[-1.1, 1.05], [2.3, 0.45]], top: 'flat', strips: [-2.6, 0.9] },
  { c: 25.0, hw: 3.8, zt: 23.2, yf: -8.6, yb: 4.2, cols: [[-1.8, 0.75], [1.8, 0.75]], top: 'round', strips: [] },
]
/** The bays between and beside the gables: x0, x1, front y, back y. */
const BAYS: [number, number, number, number][] = [
  [-19.0, -18.6, -5.5, 8.5], [-11.4, -8.6, -5.5, 8.5], [-1.4, 0.9, -5.5, 8.5],
  [8.1, 11.4, -8.6, 6.4], [18.6, 21.2, -8.6, 6.4], [28.8, 30.1, -8.6, 4.2],
]
/** The roof groups between the gables: x0, x1, front y, back y. */
const ROOFS: [number, number, number, number][] = [
  [-19.0, 0.9, -5.5, 8.5], [0.9, 8.1, -7.6, 7.5], [8.1, 20.2, -8.6, 6.4], [20.2, 30.1, -8.6, 4.2],
]
// The row's outline (OSM, model frame, the small jogs squared off).
const MAIN: XY[] = ccw([
  [-19.0, -5.5], [0.9, -5.5], [0.9, -7.6], [8.1, -7.6], [8.1, -8.6], [30.1, -8.6], [30.1, 4.2],
  [20.2, 4.2], [20.2, 6.4], [10.3, 6.4], [10.3, 7.5], [0.8, 7.5], [0.8, 8.5], [-19.0, 8.5],
])
// The corner house above its shop front, and the one-storey shop front itself.
const CORNER: XY[] = ccw([[-31.1, -2.4], [-30.62, -3.0], [-19.0, -3.0], [-19.0, 8.4], [-31.1, 8.4]])
const SHOP: XY[] = ccw([[-28.7, -5.4], [-19.0, -5.4], [-19.0, -3.0], [-30.62, -3.0]])
const PROUD = 0.35 // the gables stand forward of the bays between them
const ZC = 12.0 // corner house eaves
const ZM = 17.4 // its mansard break
const ZT = 18.7 // its flat top (DOM)

/**
 * The outline of a gable's free top in its own (s, z) terms, s across from its centre: vertical
 * to ZK, a small shoulder, then steep straight sides to a pointed tip at zt (photo-scaled).
 */
function gableTop(g: Gable): XY[] {
  const { hw, zt } = g
  return [[-hw, ZK], [hw, ZK], [hw - 0.6, ZK + 0.4], [0.6, zt - 0.55], [0, zt], [-0.6, zt - 0.55], [-(hw - 0.6), ZK + 0.4]]
}

/** Half-width of a gable's outline at height z. */
function widthAt(g: Gable, z: number): number {
  if (z <= ZK) return g.hw
  if (z <= ZK + 0.4) return g.hw - 1.5 * (z - ZK)
  if (z <= g.zt - 0.55) return g.hw - 0.6 - (g.hw - 1.2) * (z - ZK - 0.4) / (g.zt - 0.55 - ZK - 0.4)
  return 0.6 * (g.zt - z) / 0.55
}

/** The roof behind a gable (DOM heights), kept inside the gable's outline so the gable masks it from the front. */
function roofProfile(g: Gable): XY[] {
  const w = widthAt(g, ZR) - 0.2, a = g.hw - 0.25
  return [[-a, ZS], [a, ZS], [a, ZK], [a - 0.6, ZK + 0.4], [w, ZR], [-w, ZR], [-(a - 0.6), ZK + 0.4], [-a, ZK]]
}

/**
 * A flat (s, z) outline mapped into 3D, split into triangles by ear clipping: a fan from the
 * first corner folds over itself where the outline is concave (the gables' shoulders).
 */
function flat(p: Part, o: XY[], at: (s: number, z: number) => V3, n: V3) {
  const ar = o.reduce((sum, q, i) => { const r = o[(i + 1) % o.length]; return sum + q[0] * r[1] - r[0] * q[1] }, 0)
  const ring = ar < 0 ? [...o].reverse() : o
  for (const [i, j, k] of triangulate(ring)) face(p, [at(...ring[i]), at(...ring[j]), at(...ring[k])], n)
}

/** A flat slab in the plane y0..y1 with the outline (s, z) about x = c: both faces and the edges. */
function slab(p: Part, c: number, o: XY[], y0: number, y1: number, skipBottom = true) {
  flat(p, o, (s, z) => [c + s, y0, z], [0, -1, 0])
  flat(p, o, (s, z) => [c + s, y1, z], [0, 1, 0])
  for (let i = 0; i < o.length; i++) {
    const a = o[i], b = o[(i + 1) % o.length]
    if (skipBottom && a[1] === b[1] && a[1] === o[0][1] && i === 0) continue
    const nx = b[1] - a[1], nz = a[0] - b[0], l = Math.hypot(nx, nz) || 1
    face(p, [[c + a[0], y0, a[1]], [c + b[0], y0, b[1]], [c + b[0], y1, b[1]], [c + a[0], y1, a[1]]], [nx / l, 0, nz / l])
  }
}

/** The roof behind a gable as a prism from the gable's back to the courtyard wall: brick end, tile flanks and top. */
function gablePrism(brick: Part, tile: Part, g: Gable) {
  const o = roofProfile(g)
  const at = (s: number, z: number, y: number): V3 => [g.c + s, y, z]
  const yf = g.yf - PROUD + 0.45
  flat(brick, o, (s, z) => at(s, z, g.yb), [0, 1, 0])
  for (let i = 1; i < o.length; i++) {
    const a = o[i], b = o[(i + 1) % o.length]
    const nx = b[1] - a[1], nz = a[0] - b[0]
    const l = Math.hypot(nx, nz)
    const m = Math.abs(nz / l) < 0.2 ? brick : tile // the short vertical cheeks are wall
    face(m, [at(a[0], a[1], yf), at(b[0], b[1], yf), at(b[0], b[1], g.yb), at(a[0], a[1], g.yb)], [nx / l, 0, nz / l])
  }
}

/** A roof group between the gables: steep tile slopes from the eaves at front and back to a flat top. */
function valleyRoof(tile: Part, dark: Part, x0: number, x1: number, yf: number, yb: number) {
  const d = 1.6
  const prof: [number, number][] = [[yf, ZS], [yf + d, ZV], [yb - d, ZV], [yb, ZS]]
  face(tile, [[x0, prof[0][0], ZS], [x1, prof[0][0], ZS], [x1, prof[1][0], ZV], [x0, prof[1][0], ZV]], [0, -(ZV - ZS), d])
  face(tile, [[x1, prof[3][0], ZS], [x0, prof[3][0], ZS], [x0, prof[2][0], ZV], [x1, prof[2][0], ZV]], [0, ZV - ZS, d])
  face(dark, [[x0, prof[1][0], ZV], [x1, prof[1][0], ZV], [x1, prof[2][0], ZV], [x0, prof[2][0], ZV]], [0, 0, 1])
  for (const [x, nx] of [[x0, -1], [x1, 1]] as const) face(tile, prof.map(([y, z]) => [x, y, z] as V3), [nx, 0, 0])
}

function build(detail: boolean) {
  const brick = new Part(), tile = new Part(), plaster = new Part(), glass = new Part(), dark = new Part()
  const win = (F: Fac, c: number, hw: number, z0: number, z1: number, kind: ArchKind = 'flat') => {
    const zs = kind === 'round' ? z1 - hw : z1
    pane(glass, F, c, hw, z0, zs, kind, 0.04, kind === 'round' ? (detail ? 8 : 5) : 2)
    if (detail && kind === 'flat') {
      // a flat head has no band in surround() (a zero-height pair of faces): draw the jambs and sill alone
      for (const s0 of [c - hw - 0.13, c + hw]) boxF(plaster, F, s0, s0 + 0.13, z0, zs - 0.03, 0, 0.07) // stopping under a canopy's top
      boxF(plaster, F, c - hw - 0.21, c + hw + 0.21, z0 - 0.05, z0, 0, 0.13)
    } else if (detail) surround(plaster, F, c, hw, z0, zs, kind, 0.13, 0.07, 8, 0.05)
  }

  // ---- The gabled row -------------------------------------------------------
  walls(brick, MAIN, 0, ZS)
  cap(dark, MAIN, ZS)
  for (const [x0, x1, yf, yb] of ROOFS) valleyRoof(tile, dark, x0, x1, yf, yb)
  for (const g of GABLES) gablePrism(brick, tile, g)

  // The white band over the shop storey, across the whole front, bevelled at its top.
  const fronts: [number, number, number][] = [[-19.0, 0.9, -5.5], [0.9, 8.1, -7.6], [8.1, 30.1, -8.6]]
  for (const [x0, x1, y] of fronts) {
    const F = fac([x0, y], [x1, y])
    boxF(plaster, F, 0, F.L, 3.6, 4.05, 0, 0.18)
    boxF(plaster, F, 0, F.L, 4.05, 4.2, 0, 0.08, false)
  }

  // Gable fronts: the shop window, four storeys of windows, a row in the shoulders and one in the top.
  for (const g of GABLES) {
    const F0 = fac([g.c - g.hw, g.yf], [g.c + g.hw, g.yf])
    const F = fac([g.c - g.hw, g.yf - PROUD], [g.c + g.hw, g.yf - PROUD])
    const B = fac([g.c + g.hw, g.yb], [g.c - g.hw, g.yb])
    win(F0, g.hw, g.hw - 0.55, 0.35, 3.3)
    boxF(brick, F, 0, F.L, 4.2, ZK, -0.45, 0, false)
    // its back, where it stands free above the eaves
    face(brick, [F.P(0, ZS, -0.45), F.P(F.L, ZS, -0.45), F.P(F.L, ZK, -0.45), F.P(0, ZK, -0.45)], [0, 1, 0])
    slab(brick, g.c, gableTop(g), g.yf - PROUD, g.yf - PROUD + 0.45)
    for (const z of FL) for (const [s, hw] of g.cols) { win(F, g.hw + s, hw, z, z + WH); win(B, g.hw - s, hw, z, z + WH) }
    // Above the eaves: the columns that still fit, then one window high in the gable.
    const z5 = ZS + 0.4
    for (const [s, hw] of g.cols) if (Math.abs(s) + hw < widthAt(g, z5 + WH) - 0.75) win(F, g.hw + s, hw, z5, z5 + WH)
    const z6 = z5 + WH + 0.9, z7 = g.zt - 1.9
    win(F, g.hw, Math.min(0.65, widthAt(g, z7) - 0.85), z6, z7, g.top)

    // White copings, 0.5 m wide, along the gable's sloping edges and tip: closed blocks standing
    // 0.05 m clear of the brick outline on its outer edge and 0.03 m behind its back face.
    const o = gableTop(g)
    for (let i = 1; i < o.length; i++) {
      const a = o[i], b = o[(i + 1) % o.length]
      const l = Math.hypot(b[0] - a[0], b[1] - a[1]), ns = -(b[1] - a[1]) / l, nz = (b[0] - a[0]) / l // inward
      const e = 0.05, w = 0.5 // proud of the outline, width inside it
      const ring: XY[] = [[a[0] - ns * e, a[1] - nz * e], [b[0] - ns * e, b[1] - nz * e], [b[0] + ns * w, b[1] + nz * w], [a[0] + ns * w, a[1] + nz * w]]
      const y = g.yf - PROUD
      slab(plaster, g.c, ring, y - 0.1, y + 0.48, false)
    }
    // White pilaster strips up the gable, ending under the coping.
    for (const s of g.strips) {
      const top = ZK + 0.3 + Math.max(0, (g.hw - 0.6 - (Math.abs(s) + 0.75)) / (g.hw - 1.2)) * (g.zt - 0.55 - ZK - 0.4)
      boxF(plaster, F, g.hw + s - 0.25, g.hw + s + 0.25, 4.2, Math.min(top, g.zt - 1.0), 0, 0.12, false)
    }
  }

  // The narrow bays between the gables: one window per storey.
  for (const [x0, x1, yf, yb] of BAYS) {
    const w = x1 - x0
    if (w < 1.5) continue
    const F = fac([x0, yf], [x1, yf])
    // at the back the row steps in at x = 20.2, so that bay's back wall ends there
    const xb = yb === 6.4 && x1 > 20.2 ? 20.2 : x1, wb = xb - x0, B = fac([xb, yb], [x0, yb])
    win(F, w / 2, w / 2 - 0.4, 0.35, 3.3)
    for (const z of FL) { win(F, w / 2, Math.min(0.6, w / 2 - 0.5), z, z + WH); win(B, wb / 2, Math.min(0.6, wb / 2 - 0.5), z, z + WH) }
  }

  // Shop canopies over three of the shops (detail).
  if (detail) {
    for (const [x0, x1, y] of [[-12.4, -7.6, -5.5], [10.0, 13.6, -8.6], [19.2, 23.2, -8.6]] as [number, number, number][]) {
      const F = fac([x0, y], [x1, y])
      boxF(dark, F, 0, F.L, 3.05, 3.3, 0, 1.1)
    }
  }

  // ---- The white corner house ------------------------------------------------
  walls(plaster, SHOP, 0, 3.35)
  walls(plaster, SHOP, 3.35, 3.6, inset(SHOP, 0.25))
  cap(dark, inset(SHOP, 0.25), 3.6)
  walls(plaster, CORNER, 0, ZC)
  // The mansard's rings, drawn square with a small chamfer at the south-west corner: insetting the
  // short chamfer edge of CORNER by 1.6 or 3.0 m would turn it inside out.
  const mRing = (d: number, k: number): XY[] => [[-31.1 + d, -3.0 + d + k], [-31.1 + d + k, -3.0 + d], [-19.0 - d, -3.0 + d], [-19.0 - d, 8.4 - d], [-31.1 + d, 8.4 - d]]
  const m1 = mRing(1.6, 0.15), m2 = mRing(3.0, 0.08)
  walls(tile, CORNER, ZC, ZM, m1)
  walls(tile, m1, ZM, ZT, m2)
  cap(dark, m2, ZT)
  // A thin white cornice at the eaves.
  const cor = inset(CORNER, -0.25)
  walls(plaster, cor, ZC - 0.45, ZC)
  cap(plaster, cor, ZC - 0.45, false)
  for (let i = 0; i < cor.length; i++) { // its top, the ring between the cornice's edge and the mansard's foot
    const j = (i + 1) % cor.length
    face(plaster, [[cor[i][0], cor[i][1], ZC], [cor[j][0], cor[j][1], ZC], [CORNER[j][0], CORNER[j][1], ZC], [CORNER[i][0], CORNER[i][1], ZC]], [0, 0, 1])
  }

  const Fs = fac([-30.62, -3.0], [-19.0, -3.0]) // south
  const Fw = fac([-31.1, 8.4], [-31.1, -2.4]) // west, on Kröpeliner Straße
  const Fn = fac([-19.0, 8.4], [-31.1, 8.4]) // north, courtyard
  const Fp = fac([-28.7, -5.4], [-19.0, -5.4]) // the shop front
  for (const s of [1.6, 4.0, 6.4, 8.8]) win(Fp, s, 0.95, 0.35, 3.05)
  for (const s of [1.6, 4.0, 6.4, 8.8]) win(Fw, s, 0.95, 0.35, 3.05)
  boxF(plaster, Fw, 0.2, Fw.L, 3.35, 3.65, 0, 0.15)
  const rows = [4.6, 7.3, 10.0]
  for (const z of rows) {
    for (const s of [1.6, 4.1, 6.6, 9.1, 10.8]) win(Fs, s, 0.6, z, z + 1.45)
    for (const s of [1.4, 3.8, 6.2, 8.6]) win(Fw, s, 0.6, z, z + 1.45)
    if (detail) for (const s of [2.0, 5.0, 8.0, 10.5]) win(Fn, s, 0.55, z, z + 1.45)
  }
  // Round-headed dormers in the mansard: a row of five over the square, three above, and on the west side.
  // A dormer's window sits on its front face, o1 out from the wall line (negative: inside).
  const dormerAt = (F: Fac, s: number, hw: number, z0: number, z1: number, o1: number) => {
    boxF(plaster, F, s - hw - 0.2, s + hw + 0.2, z0, z1, o1 - 1.6, o1)
    boxF(tile, F, s - hw - 0.3, s + hw + 0.3, z1, z1 + 0.25, o1 - 1.7, o1 + 0.12, false)
    // their backs, seen where a dormer runs out past the mansard's end
    face(plaster, [F.P(s - hw - 0.2, z0, o1 - 1.6), F.P(s + hw + 0.2, z0, o1 - 1.6), F.P(s + hw + 0.2, z1, o1 - 1.6), F.P(s - hw - 0.2, z1, o1 - 1.6)], F.V(0, 0, -1))
    face(tile, [F.P(s - hw - 0.3, z1, o1 - 1.7), F.P(s + hw + 0.3, z1, o1 - 1.7), F.P(s + hw + 0.3, z1 + 0.25, o1 - 1.7), F.P(s - hw - 0.3, z1 + 0.25, o1 - 1.7)], F.V(0, 0, -1))
    const zs = z1 - 0.2 - hw
    pane(glass, F, s, hw, z0 + 0.25, zs, 'round', o1 + 0.04, detail ? 8 : 5)
    if (detail) {
      // the surround stands 0.07 proud of the dormer's own front, not of the wall line
      const Fo = fac([F.a[0] + F.n[0] * o1, F.a[1] + F.n[1] * o1], [F.b[0] + F.n[0] * o1, F.b[1] + F.n[1] * o1])
      surround(plaster, Fo, s, hw, z0 + 0.25, zs, 'round', 0.1, 0.07, 8)
    }
  }
  for (const s of [1.6, 4.1, 6.6, 9.1, 11.0]) dormerAt(Fs, s, 0.5, 12.5, 14.6, -0.3)
  for (const s of [2.9, 6.6, 10.0]) dormerAt(Fs, s, 0.4, 15.2, 16.7, -1.15)
  for (const s of [1.4, 3.8, 6.2, 8.6]) dormerAt(Fw, s, 0.5, 12.5, 14.6, -0.3)
  for (const s of [2.6, 7.0]) dormerAt(Fw, s, 0.4, 15.2, 16.7, -1.15)

  return [
    { part: brick, material: finish('fuenfgiebel-brick', 0xac745c) },
    { part: tile, material: finish('fuenfgiebel-tile', 0xb8664a) },
    { part: plaster, material: finish('fuenfgiebel-white', 0xe8e2d8) },
    { part: glass, material: { ...PALETTE.window } },
    { part: dark, material: finish('fuenfgiebel-roof', 0x6c6662) },
  ]
}

if (import.meta.main) await writeLods(ID, 'Fünf-Giebel-Haus', [54.088567, 12.133952], BEARING, build(false), build(true), 5000)
