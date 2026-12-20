/**
 * Steintor, Rostock: original procedural geometry, CC0-1.0, no textures.
 * bun generators/rostock-steintor.ts
 *
 * Writes two levels of detail in the same frame:
 * - models/rostock-steintor.glb, the low model;
 * - models/rostock-steintor.detail.glb, drawn from zoom 17: the portal's
 *   dentils, keystone, spandrel triangles and finial, the heraldic group
 *   (two lions and three shields as bold masses), the window crosses, the
 *   roundels and window frames of the curved gables, the arch ring of the
 *   field side, the plaque's shields, the copper cap's extra rings, the
 *   spire's ball and weather vane.
 *
 * Map frame: x east, y north, z up, metres. Bearing -1.1 (the outline's
 * long walls run 358.9 / 88.9 degrees). Anchor = the OSM outline's
 * centroid, lng 12.140853, lat 54.086609. The street (Steinstraße) runs
 * north-south through the passage.
 *
 * One building: the city gate of 1574-77 in the Dutch Renaissance manner
 * (Antonius Wahrholt), burnt out in 1942 and rebuilt 1950-56 with a new
 * roof and spire.
 *
 * Identity, in order: the tall flared hipped tile roof, cut off by a
 * broad, low bell of dark weathered copper (slate grey) that carries a slender needle spire with a
 * gilt ball and vane; the pale Renaissance aedicula on the city (north)
 * side round the round-arched passage, with paired pilasters, the grey
 * inscription band ("SIT INTRA TE CONCORDIA ET PUBLICA FELICITAS"), the
 * grey attic with the gilt lions and three shields between scrolls and the
 * pediment dated 1576; three curved Dutch gables on the north eave; four
 * round-arched windows over the portal; the plain field (south) side of
 * buff mottled brick with its passage arch, nine embrasures, the small
 * arms plaque and the projecting granite blocks that once held the
 * drawbridge; granite quoins at the corners.
 *
 * Evidence
 *  - OSM (© OpenStreetMap contributors, ODbL): outline way/34479540
 *    (building=public, historic=city_gate, height 15, roof pyramidal, roof
 *    colour #ED5E37, building colour #BF904E, wikidata Q2341716) and the
 *    identical part way/232910509. 13.5 m east-west by 12.0 m north-south.
 *  - Surface model and bare earth, 1 m: © GeoBasis-DE/M-V 2024, DOM1 (WCS
 *    https://www.geodaten-mv.de/dienste/dom_wcs) and DGM (WCS
 *    https://www.geodaten-mv.de/dienste/dgm_wcs). Ground flat within
 *    0.4 m (the map's Mapterhorn terrain too), so z = 0 everywhere. The
 *    roof's edge cells read 14.0-14.4 m (they hold the flared eave and the
 *    first metre of roof), the roof's top ring 23-26 m, the spire's cell
 *    36 m (a 1 m cell misses a needle's tip). Its footprint sits about
 *    1.5 m north of the OSM outline; the orthophoto's eaves agree with OSM,
 *    so OSM is kept.
 *  - Orthophoto: © GeoBasis-DE/M-V 2024, 20 cm DOP (WMS
 *    https://www.geodaten-mv.de/dienste/adv_dop): plan, hipped roof.
 *  - Photos:
 *    Dietmar Rabich, "Rostock, Steintor -- 2024 -- 5363.jpg", CC BY-SA 4.0,
 *      https://commons.wikimedia.org/wiki/File:Rostock,_Steintor_--_2024_--_5363.jpg
 *      (north side, frontal; the portal, the gables, the windows, the roof
 *      and spire; measured over the 13.5 m width);
 *    Dietmar Rabich, "Rostock, Steintor -- 2024 -- 5367.jpg", CC BY-SA 4.0,
 *      https://commons.wikimedia.org/wiki/File:Rostock,_Steintor_--_2024_--_5367.jpg
 *      (the portal close up);
 *    Felix König, "Steintor Rostock 2011.jpg", CC BY 3.0,
 *      https://commons.wikimedia.org/wiki/File:Steintor_Rostock_2011.jpg
 *      (south and west sides from the south-west: embrasures, granite
 *      blocks, the flared roof, the cap and spire; sunlit brick colour);
 *    Oriol Sastre, "Steintor Rostock 20190808 01.jpg" to "04.jpg",
 *      CC BY-SA 4.0,
 *      https://commons.wikimedia.org/wiki/File:Steintor_Rostock_20190808_01.jpg
 *      (01: the south side from about 150 m, nearly without perspective,
 *      used for every height of the roof, cap and spire; 02, 03: the south
 *      side; 04: the plaque and embrasures close up);
 *    Smiley.toerist, "Steintor Rostock 2003 4.jpg", CC BY-SA 4.0,
 *      https://commons.wikimedia.org/wiki/File:Steintor_Rostock_2003_4.jpg
 *      (south and east sides).
 *  - Published: de.wikipedia.org/wiki/Steintor_(Rostock): built 1574-77,
 *    plain field side with nine embrasures and the drawbridge stones,
 *    rebuilt 1950-56. No published height.
 *
 * Measured (photos, scaled to the OSM width; heights checked against two
 * photos): eave 12.5 (DOM edge cells 14.0-14.4 include the flared eave);
 * tile roof's top 20.0, half 3.5 x 3.1; copper cap to 23.3 with its widest
 * point at 20.6; spire foot 24.6, tip 38.5, ball 39.0, vane to 40.6. North
 * portal 8.5 wide, arch 4.1 wide springing at 2.35, inscription band
 * 5.1-5.8, attic 6.15-7.9, pediment 8.3-10.1. Upper windows 9.9-11.55,
 * curved gables to 15.0 (middle) and 14.8.
 *
 * Estimated: the embrasures of the east and west sides (perspective-heavy
 * photos: three rows, placed symmetrically), the granite blocks' heights,
 * the north gables' depth (they stand on the roof's kick).
 *
 * Left out: the two bronze griffins (2016) on granite plinths before the
 * portal, the snow-guard rails on the roof, the green light stelae marking
 * the lost wall: separate objects, not the gate.
 *
 * Doubts: the gilt heraldry is drawn in the tile colour in the detail
 * model (six materials allow no separate gold); the shields are red in
 * reality, the lions gold.
 *
 * Night: the gate is floodlit; brick, stucco and the copper cap carry
 * _FLOODLIGHT, the roofs' upward faces less.
 *
 * Exports a small kit (faces, row-profile slabs, arches, lofts) that
 * generators/rostock-kroepeliner-tor.ts uses too.
 */
import { Part, writeGlb, type MaterialSpec, type V3 } from './mesh'
import { PALETTE, finish } from './palette'

export type XY = [number, number]
export type Mat = { part: Part; material: MaterialSpec }

// ---------------------------------------------------------------------------
// Kit

export const nz = (v: V3): V3 => {
  const l = Math.hypot(v[0], v[1], v[2]) || 1
  return [v[0] / l, v[1] / l, v[2] / l]
}
const crs = (a: V3, b: V3): V3 => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]]
const sb = (a: V3, b: V3): V3 => [a[0] - b[0], a[1] - b[1], a[2] - b[2]]

/** A flat convex polygon, fanned from its first point, facing `n`. */
export function poly(p: Part, pts: V3[], n?: V3) {
  const m = n ?? nz(crs(sb(pts[1], pts[0]), sb(pts[2], pts[0])))
  for (let i = 1; i < pts.length - 1; i++) {
    const a = pts[0], b = pts[i], c = pts[i + 1]
    const g = crs(sb(b, a), sb(c, a))
    if (Math.hypot(g[0], g[1], g[2]) < 1e-9) continue
    p.tri(a, b, c, [0, 0], [0, 0], [0, 0], [m, m, m])
  }
}

/** Extrude a convex ring (counter-clockwise from above) between two heights. */
export function prism(p: Part, ring: XY[], z0: number, z1: number, top = true, bottom = false) {
  const k = ring.length
  for (let i = 0; i < k; i++) {
    const a = ring[i], b = ring[(i + 1) % k]
    const n: V3 = nz([b[1] - a[1], a[0] - b[0], 0])
    poly(p, [[a[0], a[1], z0], [b[0], b[1], z0], [b[0], b[1], z1], [a[0], a[1], z1]], n)
  }
  if (top) poly(p, ring.map(([x, y]) => [x, y, z1] as V3), [0, 0, 1])
  if (bottom) poly(p, [...ring].reverse().map(([x, y]) => [x, y, z0] as V3), [0, 0, -1])
}

/** Loft between rings of equal length (counter-clockwise from above), flat faces. */
export function loft(p: Part, rings: V3[][]) {
  const k = rings[0].length
  for (let r = 0; r < rings.length - 1; r++)
    for (let i = 0; i < k; i++) {
      const j = (i + 1) % k
      const a = rings[r][i], b = rings[r][j], c = rings[r + 1][j], d = rings[r + 1][i]
      const top = Math.hypot(c[0] - d[0], c[1] - d[1], c[2] - d[2]) < 1e-6
      const n = top ? nz(crs(sb(b, a), sb(c, a))) : nz(crs(sb(b, a), sb(d, a)))
      if (top) poly(p, [a, b, c], n)
      else if (Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]) < 1e-6) poly(p, [a, c, d], nz(crs(sb(c, a), sb(d, a))))
      else poly(p, [a, b, c, d], n)
    }
}

export const T8 = Math.tan(Math.PI / 8)
export const rect = (x0: number, x1: number, y0: number, y1: number): XY[] => [[x0, y0], [x1, y0], [x1, y1], [x0, y1]]
/** A rectangle about (cx, cy) with chamfered corners, counter-clockwise, 8 points. */
export function chamfered(cx: number, cy: number, hx: number, hy: number, c: number): XY[] {
  return [
    [cx + hx, cy - hy + c], [cx + hx, cy + hy - c], [cx + hx - c, cy + hy], [cx - hx + c, cy + hy],
    [cx - hx, cy + hy - c], [cx - hx, cy - hy + c], [cx - hx + c, cy - hy], [cx + hx - c, cy - hy],
  ]
}
export const octagon = (cx: number, cy: number, a: number) => chamfered(cx, cy, a, a, a * (1 - T8))
export const at = (r: XY[], z: number): V3[] => r.map(([x, y]) => [x, y, z])

/** A wall face: a point on it at the ground, its outward normal; u runs to the right seen from outside. */
export type Face = { o: V3; U: V3; n: V3 }
export const faceAt = (cx: number, cy: number, nx: number, ny: number): Face => ({ o: [cx, cy, 0], U: [-ny, nx, 0], n: [nx, ny, 0] })
export const fp = (f: Face, u: number, z: number, off = 0): V3 => [f.o[0] + f.U[0] * u + f.n[0] * off, f.o[1] + f.U[1] * u + f.n[1] * off, z]
const dirOn = (f: Face, du: number, dz: number, dn = 0): V3 => nz([f.U[0] * du + f.n[0] * dn, f.U[1] * du + f.n[1] * dn, dz])

/** A convex flat panel on a face, `off` in front of it. */
export function panel(p: Part, f: Face, pts: XY[], off: number) {
  poly(p, pts.map(([u, z]) => fp(f, u, z, off)), f.n)
}

/** A row profile: [uLeft, uRight, z] from bottom to top; any shape whose every level is one interval. */
export type Rows = [number, number, number][]

/** The front of a row profile, flat on a face. */
export function band(p: Part, f: Face, rows: Rows, off: number) {
  for (let i = 0; i + 1 < rows.length; i++) {
    const [a0, b0, z0] = rows[i], [a1, b1, z1] = rows[i + 1]
    poly(p, [fp(f, a0, z0, off), fp(f, b0, z0, off), fp(f, b1, z1, off), fp(f, a1, z1, off)], f.n)
  }
}

/** A row profile extruded from `d0` to `d1` in front of a face: front, sides, top (and bottom). */
export function bandSlab(p: Part, f: Face, rows: Rows, d0: number, d1: number, bottom = false) {
  band(p, f, rows, d1)
  for (let i = 0; i + 1 < rows.length; i++) {
    const [a0, b0, z0] = rows[i], [a1, b1, z1] = rows[i + 1]
    // right edge: outward (dz, -du); left edge: (-dz, du) with du along the edge
    if (Math.hypot(b1 - b0, z1 - z0) > 1e-6) {
      const n = dirOn(f, z1 - z0, -(b1 - b0))
      poly(p, [fp(f, b0, z0, d1), fp(f, b0, z0, d0), fp(f, b1, z1, d0), fp(f, b1, z1, d1)], n)
    }
    if (Math.hypot(a1 - a0, z1 - z0) > 1e-6) {
      const n = dirOn(f, -(z1 - z0), a1 - a0)
      poly(p, [fp(f, a0, z0, d0), fp(f, a0, z0, d1), fp(f, a1, z1, d1), fp(f, a1, z1, d0)], n)
    }
  }
  const [ta, tb, tz] = rows[rows.length - 1]
  if (tb - ta > 1e-6) poly(p, [fp(f, ta, tz, d1), fp(f, tb, tz, d1), fp(f, tb, tz, d0), fp(f, ta, tz, d0)], [0, 0, 1])
  if (bottom) {
    const [ba, bb, bz] = rows[0]
    poly(p, [fp(f, ba, bz, d0), fp(f, bb, bz, d0), fp(f, bb, bz, d1), fp(f, ba, bz, d1)], [0, 0, -1])
  }
}

/** The back of a row profile at `d` in front of a face, looking into the wall. */
export function backBand(p: Part, f: Face, rows: Rows, d: number) {
  const g: Face = { o: [f.o[0] + f.n[0] * d, f.o[1] + f.n[1] * d, 0], U: [-f.U[0], -f.U[1], 0], n: [-f.n[0], -f.n[1], 0] }
  band(p, g, rows.map(([a, b, z]) => [-b, -a, z] as [number, number, number]), 0)
}

/** A box standing proud of a face, u0..u1, z0..z1, from d0 to d1. */
export function faceBox(p: Part, f: Face, u0: number, u1: number, z0: number, z1: number, d1: number, d0 = -0.05, bottom = true) {
  bandSlab(p, f, [[u0, u1, z0], [u0, u1, z1]], d0, d1, bottom)
}

/**
 * An arch as rows: jambs from z0, springing at zs, k = 0.5 round, k = 1
 * equilateral pointed. Centred on uc with half-width hw.
 */
export function archRows(uc: number, hw: number, z0: number, zs: number, k = 0.5, seg = 8): Rows {
  const rows: Rows = [[uc - hw, uc + hw, z0], [uc - hw, uc + hw, zs]]
  const R = k * 2 * hw
  const cr = hw - R // centre of the right half's arc, relative to uc
  const tmax = Math.acos(Math.max(-1, Math.min(1, -cr / R)))
  for (let i = 1; i <= seg; i++) {
    const t = (tmax * i) / seg
    const u = Math.max(0, cr + R * Math.cos(t))
    rows.push([uc - u, uc + u, zs + R * Math.sin(t)])
  }
  return rows
}

/** Rows of a straight-sided (stepped or sloped) outline from points [halfWidth, z]. */
export const symRows = (uc: number, pts: XY[]): Rows => pts.map(([h, z]) => [uc - h, uc + h, z])

/** A rectangle of wall u0..u1, z0..z1 with an arch-shaped hole (rows centred, inside it). */
export function wallWithHole(p: Part, f: Face, u0: number, u1: number, z0: number, z1: number, hole: Rows, off = 0) {
  const [ha, hb] = [hole[0][0], hole[0][1]]
  panel(p, f, [[u0, z0], [ha, z0], [ha, z1], [u0, z1]], off)
  panel(p, f, [[hb, z0], [u1, z0], [u1, z1], [hb, z1]], off)
  for (let i = 0; i + 1 < hole.length; i++) {
    const [a0, b0, y0] = hole[i], [a1, b1, y1] = hole[i + 1]
    if (Math.abs(b1 - b0) > 1e-6) panel(p, f, [[b1, y1], [b0, y0], [b0, z1], [b1, z1]].reverse() as XY[], off)
    if (Math.abs(a1 - a0) > 1e-6) panel(p, f, [[a0, y0], [a1, y1], [a1, z1], [a0, z1]].reverse() as XY[], off)
  }
  // the strip over the apex
  const [ta, tb, tz] = hole[hole.length - 1]
  if (tb - ta > 1e-6) panel(p, f, [[ta, tz], [tb, tz], [tb, z1], [ta, z1]], off)
}

/** The intrados of an arch-shaped hole, from d0 to d1 off the face (d1 < d0 runs into the wall). */
export function tunnel(p: Part, f: Face, hole: Rows, d0: number, d1: number) {
  for (let i = 0; i + 1 < hole.length; i++) {
    const [a0, b0, z0] = hole[i], [a1, b1, z1] = hole[i + 1]
    const uc = (a0 + b0) / 2
    // right side: normal into the passage (-dz, du); left mirrored
    if (Math.hypot(b1 - b0, z1 - z0) > 1e-6) {
      const n = dirOn(f, -(z1 - z0), b1 - b0)
      poly(p, [fp(f, b0, z0, d0), fp(f, b1, z1, d0), fp(f, b1, z1, d1), fp(f, b0, z0, d1)], n)
    }
    if (Math.hypot(a1 - a0, z1 - z0) > 1e-6) {
      // left side: normal into the passage (dz, -du), so the vault's left half faces down
      const n = dirOn(f, z1 - z0, -(a1 - a0))
      poly(p, [fp(f, a0, z0, d0), fp(f, a1, z1, d0), fp(f, a1, z1, d1), fp(f, a0, z0, d1)], n)
    }
    void uc
  }
  const [ta, tb, tz] = hole[hole.length - 1]
  if (tb - ta > 1e-6) poly(p, [fp(f, ta, tz, d0), fp(f, tb, tz, d0), fp(f, tb, tz, d1), fp(f, ta, tz, d1)], [0, 0, -1])
}

/** A ring between two concentric arch outlines (an arch's voussoir band), flat at `off`, from the springing up. */
export function archRing(p: Part, f: Face, uc: number, hwIn: number, hwOut: number, z0: number, zs: number, k: number, seg: number, off: number) {
  const o = archRows(uc, hwOut, z0, zs, k, seg), i = archRows(uc, hwIn, z0, zs, k, seg)
  for (let r = 0; r + 1 < o.length; r++) {
    for (const side of [0, 1] as const) {
      const a = [o[r][side], o[r][2]] as XY, b = [o[r + 1][side], o[r + 1][2]] as XY
      const c = [i[r + 1][side], i[r + 1][2]] as XY, d = [i[r][side], i[r][2]] as XY
      if (r === 0) continue // the jambs are drawn by the caller when wanted
      panel(p, f, side ? [d, a, b, c] : [a, d, c, b], off)
    }
  }
}

/** A small faceted ball. */
export function ball(p: Part, x: number, y: number, z: number, r: number, n: number) {
  const rings: V3[][] = []
  const m = Math.max(3, Math.round(n / 2))
  for (let i = 1; i < m; i++) {
    const t = -Math.PI / 2 + (Math.PI * i) / m
    const rr = r * Math.cos(t), zz = z + r * Math.sin(t)
    rings.push(Array.from({ length: n }, (_, k) => [x + rr * Math.cos((2 * Math.PI * k) / n), y + rr * Math.sin((2 * Math.PI * k) / n), zz] as V3))
  }
  loft(p, rings)
  const bot: V3 = [x, y, z - r], top: V3 = [x, y, z + r]
  for (let k = 0; k < n; k++) {
    const j = (k + 1) % n
    poly(p, [rings[0][j], rings[0][k], bot])
    poly(p, [rings[rings.length - 1][k], rings[rings.length - 1][j], top])
  }
}

/** Check budgets and write a GLB to models/. */
export async function writeModel(name: string, file: string, parts: Mat[], maxTris: number, maxBytes: number, source: string) {
  const used = parts.filter(({ part }) => part.triangles)
  const tris = used.reduce((t, { part }) => t + part.triangles, 0)
  if (used.length > 6) throw new Error(`${file}: ${used.length} materials`)
  if (tris > maxTris) throw new Error(`${file}: ${tris} triangles, over ${maxTris}`)
  const glb = writeGlb(name, used, { license: 'CC0-1.0', source, frame: 'Y up, -Z north, +X east, metres; origin at ground anchor' })
  if (glb.length > maxBytes) throw new Error(`${file}: ${glb.length} bytes, over ${maxBytes}`)
  await Bun.write(new URL(`../models/${file}`, import.meta.url).pathname, glb)
  console.log(`models/${file}: ${tris} triangles, ${glb.length} bytes (${used.map((l) => `${l.material.name} ${l.part.triangles}`).join(', ')})`)
}

// ---------------------------------------------------------------------------
// The Steintor

const HX = 6.75, HY = 5.98 // half-sizes of the walls (east-west, north-south)
const EAVE = 12.5
const AW = 2.06, ASP = 2.35 // passage half-width and springing
const TOPX = 3.5, TOPY = 3.1, ZTOP = 20.0 // the tile roof's top ring
const SPIRE0 = 25.8, SPIRE_A = 1.4, TIP = 39.0

export function build(detail: boolean): Mat[] {
  const brick = new Part(), tile = new Part(), copper = new Part(), stucco = new Part(), grey = new Part(), win = new Part()
  const seg = detail ? 10 : 6
  const N = faceAt(0, HY, 0, 1), S = faceAt(0, -HY, 0, -1), E = faceAt(HX, 0, 1, 0), W = faceAt(-HX, 0, -1, 0)

  // --- the body: four walls, the passage --------------------------------------
  const hole = archRows(0, AW, 0, ASP, 0.5, seg)
  wallWithHole(brick, N, -HX, HX, 0, EAVE, hole)
  wallWithHole(brick, S, -HX, HX, 0, EAVE, hole)
  panel(brick, E, [[-HY, 0], [HY, 0], [HY, EAVE], [-HY, EAVE]], 0)
  panel(brick, W, [[-HY, 0], [HY, 0], [HY, EAVE], [-HY, EAVE]], 0)
  tunnel(stucco, S, hole, 0, -2 * HY) // whitewashed vault, through to the north face
  tunnel(stucco, N, hole, 0.36, 0) // through the portal's pier

  // granite quoins at the corners and the field side's arch jambs
  // (closed slabs that wrap the corner, so no open edge shows)
  for (const f of [N, S]) for (const s of [-1, 1]) faceBox(grey, f, s < 0 ? -HX - 0.06 : HX - 1.1, s < 0 ? -HX + 1.1 : HX + 0.06, 0, 2.4, 0.06, -0.05, false)
  for (const f of [E, W]) for (const s of [-1, 1]) faceBox(grey, f, s < 0 ? -HY - 0.06 : HY - 1.0, s < 0 ? -HY + 1.0 : HY + 0.06, 0, 2.8, 0.06, -0.05, false)
  for (const s of [-1, 1]) faceBox(grey, S, s < 0 ? -AW - 0.7 : AW, s < 0 ? -AW : AW + 0.7, 0, 2.2, 0.06, 0, false)

  // --- the roof: flared eave, steep hipped tile roof, cut off at its top ring --
  const ring = (hx: number, hy: number, z: number): V3[] => at(rect(-hx, hx, -hy, hy), z)
  const roofRings = detail
    ? [ring(HX + 0.35, HY + 0.35, EAVE - 0.15), ring(HX + 0.05, HY + 0.05, EAVE + 0.15), ring(HX - 0.12, HY - 0.12, EAVE + 0.45), ring(TOPX, TOPY, ZTOP)]
    : [ring(HX + 0.35, HY + 0.35, EAVE - 0.15), ring(HX - 0.12, HY - 0.12, EAVE + 0.45), ring(TOPX, TOPY, ZTOP)]
  loft(tile, roofRings)
  // eave soffit and fascia
  loft(copper, [ring(HX + 0.35, HY + 0.35, EAVE - 0.35), ring(HX + 0.35, HY + 0.35, EAVE - 0.15)])
  const so = ring(HX + 0.35, HY + 0.35, EAVE - 0.35), wi = ring(HX, HY, EAVE - 0.35)
  for (let i = 0; i < 4; i++) poly(brick, [so[(i + 1) % 4], so[i], wi[i], wi[(i + 1) % 4]], [0, 0, -1])

  // --- the copper cap: a bell over the roof's top, a broach to the spire ---------
  {
    const capRing = (s: number, z: number): V3[] => at(chamfered(0, 0, TOPX * s + 0.12, TOPY * s + 0.12, 0.25 * s), z)
    const prof: [number, number][] = [[1.0, ZTOP - 0.25], [1.06, ZTOP + 0.2], [1.08, ZTOP + 0.8], [1.05, ZTOP + 1.5], [0.97, ZTOP + 2.1], [0.84, ZTOP + 2.6], [0.68, ZTOP + 2.95], [0.55, ZTOP + 3.1]]
    const rings = prof.map(([s, z]) => capRing(s, z))
    // the broach: from the cap's shoulder to the octagonal spire's foot
    rings.push(at(octagon(0, 0, SPIRE_A), SPIRE0))
    loft(copper, rings)
    // the step under the cap
    prism(copper, chamfered(0, 0, TOPX + 0.15, TOPY + 0.15, 0.25), ZTOP - 0.45, ZTOP - 0.25, true, true)
    // the needle
    const spire: V3[][] = [at(octagon(0, 0, SPIRE_A), SPIRE0)]
    if (detail) spire.push(at(octagon(0, 0, SPIRE_A * 0.62), SPIRE0 + 5.5))
    spire.push(at(octagon(0, 0, 0.12), TIP - 0.4))
    loft(copper, spire)
    poly(copper, at(octagon(0, 0, 0.12), TIP - 0.4), [0, 0, 1])
    prism(copper, octagon(0, 0, 0.05), TIP - 0.4, TIP + 2.0, true)
    ball(stucco, 0, 0, TIP + 0.5, detail ? 0.32 : 0.38, detail ? 10 : 6)
    if (detail) {
      // the weather vane: a banner with a star, broadside to the east
      const vane = faceAt(0, 0, 0, -1), vr: Rows = [[0, 0.75, TIP + 1.0], [0, 0.75, TIP + 1.6]]
      bandSlab(stucco, vane, vr, -0.02, 0.02, true)
      backBand(stucco, vane, vr, -0.02)
      ball(stucco, 0, 0, TIP + 2.0, 0.12, 6)
    }
  }

  // --- the north (city) side ---------------------------------------------------
  // three curved Dutch gables standing on the roof's kick
  const gable = (uc: number, W0: number, rc: number, zc: number, z0: number): Rows => {
    const rows: Rows = [[uc - W0, uc + W0, z0], [uc - W0, uc + W0, z0 + 0.35]]
    const n = detail ? 7 : 4
    for (let i = 1; i <= n; i++) {
      const t = i / n
      const h = rc + 0.12 + (W0 - rc - 0.12) * (1 + Math.cos(Math.PI * t)) / 2
      rows.push([uc - h, uc + h, z0 + 0.35 + (zc - z0 - 0.35) * t])
    }
    // a cornice ledge, then the semicircular crown
    rows.push([uc - rc, uc + rc, zc])
    const m = detail ? 7 : 4
    for (let i = 1; i <= m; i++) {
      const t = (Math.PI / 2) * (i / m)
      const h = rc * Math.cos(t)
      rows.push([uc - h, uc + h, zc + rc * Math.sin(t)])
    }
    return rows
  }
  const gz0 = EAVE + 0.4
  // the brick attic the gables rise from, standing in front of the eave: it starts over the copper
  // fascia, and in the detail model ends inside the light cornice
  bandSlab(brick, N, [[-6.45, 6.45, EAVE - 0.15], [-6.45, 6.45, gz0 + (detail ? -0.04 : 0.02)]], -1.3, 0.38, true)
  if (detail) faceBox(stucco, N, -6.5, 6.5, gz0 - 0.08, gz0 + 0.04, 0.46, -1.3)
  const gables: [number, number, number, number][] = [[0, 2.1, 1.12, 13.85], [-4.7, 1.55, 0.62, 14.15], [4.7, 1.55, 0.62, 14.15]]
  for (const [uc, w0, rc, zc] of gables) {
    bandSlab(brick, N, gable(uc, w0, rc, zc, gz0), -1.3, 0.38)
    // coping of the crown in light stone
    if (detail) bandSlab(stucco, N, [[uc - rc - 0.1, uc + rc + 0.1, zc - 0.12], [uc - rc - 0.1, uc + rc + 0.1, zc + 0.06]], -1.2, 0.5, true)
    // two little windows
    const d = uc === 0 ? 0.55 : 0.42, hw = uc === 0 ? 0.22 : 0.17
    for (const s of [-1, 1]) band(win, N, archRows(uc + s * d, hw, 13.1, 13.55, 0.5, 4), 0.44)
    if (detail) {
      // a blind roundel in each crown, the arch frames round the windows
      const ring = archRows(uc, rc * 0.55, zc + 0.05, zc + 0.05, 0.5, 8)
      band(grey, N, ring, 0.44)
      for (const s of [-1, 1]) archRing(stucco, N, uc + s * d, hw, hw + 0.1, 13.1, 13.55, 0.5, 4, 0.44)
    }
  }

  // four round-arched windows over the portal, two small ones beside the attic
  for (const u of [-4.5, -1.5, 1.5, 4.5]) {
    band(win, N, archRows(u, 0.5, 9.9, 11.05, 0.5, detail ? 8 : 5), 0.06)
    if (detail) {
      faceBox(brick, N, u - 0.06, u + 0.06, 9.9, 11.5, 0.12, 0.0)
      faceBox(brick, N, u - 0.5, u + 0.5, 10.75, 10.85, 0.12, 0.0)
      archRing(brick, N, u, 0.5, 0.75, 9.9, 11.05, 0.5, 8, 0.06)
      faceBox(stucco, N, u - 0.62, u + 0.62, 9.78, 9.9, 0.14, 0.0)
    }
  }
  for (const u of [-4.9, 4.9]) {
    band(win, N, archRows(u, 0.32, 6.6, 7.25, 0.5, 5), 0.06)
    if (detail) faceBox(brick, N, u - 0.65, u + 0.65, 6.3, 6.4, 0.12, 0.0)
  }

  // the Renaissance portal
  {
    const f = N
    // the pier block round the arch
    wallWithHole(stucco, f, -4.2, 4.2, 0, 4.75, hole, 0.35)
    for (const s of [-1, 1]) {
      const a = s < 0 ? -4.2 : 4.2
      poly(stucco, [fp(f, a, 0, 0), fp(f, a, 0, 0.35), fp(f, a, 4.75, 0.35), fp(f, a, 4.75, 0)], dirOn(f, s, 0))
    }
    // grey recesses between the paired pilasters, the pilasters
    for (const s of [-1, 1]) {
      const m = (u0: number, u1: number) => (s < 0 ? [-u1, -u0] : [u0, u1]) as [number, number]
      const [g0, g1] = m(2.3, 4.2)
      panel(grey, f, [[g0, 0.6], [g1, 0.6], [g1, 4.6], [g0, 4.6]], 0.41)
      for (const [p0, p1] of [m(2.45, 3.2), m(3.32, 4.1)]) {
        faceBox(stucco, f, p0, p1, 0, 4.6, 0.6, 0.3)
        faceBox(grey, f, p0 - 0.05, p1 + 0.05, 0, 0.55, 0.66, 0.3, false)
        faceBox(stucco, f, p0 - 0.08, p1 + 0.08, 4.45, 4.75, 0.68, 0.3)
      }
    }
    // the inscription band and its cornices
    faceBox(stucco, f, -4.3, 4.3, 4.75, 5.08, 0.62, 0.0)
    faceBox(grey, f, -2.4, 2.4, 5.08, 5.86, 0.5, 0.0, false)
    for (const s of [-1, 1]) faceBox(stucco, f, s < 0 ? -4.3 : 2.4, s < 0 ? -2.4 : 4.3, 5.08, 5.86, 0.66, 0.0, false)
    faceBox(stucco, f, -4.45, 4.45, 5.86, 6.15, 0.82, 0.0)
    // the attic: grey panel with the arms between pilaster strips and scrolls
    faceBox(grey, f, -2.65, 2.65, 6.15, 7.9, 0.32, 0.0, false)
    for (const s of [-1, 1]) {
      faceBox(stucco, f, s < 0 ? -3.1 : 2.65, s < 0 ? -2.65 : 3.1, 6.15, 7.95, 0.5, 0.0, false)
      // the scroll: a concave sweep from the cornice's end up to the strip
      const n = detail ? 6 : 3
      const rows: Rows = []
      for (let i = 0; i <= n; i++) {
        const t = i / n
        const uo = 4.15 - (4.15 - 3.1) * (1 - Math.cos((Math.PI / 2) * t))
        rows.push(s < 0 ? [-uo, -3.1, 6.15 + 1.25 * Math.sin((Math.PI / 2) * t)] : [3.1, uo, 6.15 + 1.25 * Math.sin((Math.PI / 2) * t)])
      }
      bandSlab(stucco, f, rows, 0.0, 0.3)
      if (detail) ball(stucco, ...fpXYZ(f, s * 3.95, 6.45, 0.3), 0.22, 8)
    }
    // the upper cornice, the pediment
    faceBox(stucco, f, -3.3, 3.3, 7.9, 8.3, 0.7, 0.0)
    bandSlab(grey, f, symRows(0, [[3.05, 8.3], [0, 9.95]]), 0.0, 0.32)
    // raking cornices
    for (const s of [-1, 1]) {
      const A = fp(f, s * 3.35, 8.25, 0), B = fp(f, 0, 10.12, 0)
      void A; void B
      const pts: XY[] = s < 0 ? [[-3.35, 8.25], [-3.05, 8.25], [0, 9.95], [0, 10.2]] : [[3.05, 8.25], [3.35, 8.25], [0, 10.2], [0, 9.95]]
      // as a thin slab: front, top, underside (from the pediment's face out)
      poly(stucco, pts.map(([u, z]) => fp(f, u, z, 0.55)), f.n)
      const top = s < 0 ? [pts[0], pts[3]] : [pts[2], pts[1]]
      poly(stucco, [fp(f, top[0][0], top[0][1], 0.55), fp(f, top[1][0], top[1][1], 0.55), fp(f, top[1][0], top[1][1], 0), fp(f, top[0][0], top[0][1], 0)], dirOn(f, s * 1.95, 3.35))
      const bot = s < 0 ? [pts[1], pts[2]] : [pts[0], pts[3]]
      poly(stucco, [fp(f, bot[0][0], bot[0][1], 0.32), fp(f, bot[1][0], bot[1][1], 0.32), fp(f, bot[1][0], bot[1][1], 0.55), fp(f, bot[0][0], bot[0][1], 0.55)], dirOn(f, -s * 1.7, -3.05))
    }
    ball(stucco, ...fpXYZ(f, 0, 10.42, 0.3), 0.22, detail ? 8 : 5)

    if (detail) {
      // keystone, spandrel triangles, dentils under both cornices
      faceBox(stucco, f, -0.22, 0.22, 4.1, 4.75, 0.5, 0.3)
      backBand(stucco, f, [[-0.22, 0.22, 4.1], [-0.22, 0.22, 4.75]], 0.3) // its foot hangs below the arch's crown
      for (const s of [-1, 1]) panel(grey, f, s < 0 ? [[-2.1, 4.62], [-0.9, 4.62], [-2.1, 3.9]] : [[0.9, 4.62], [2.1, 4.62], [2.1, 3.9]], 0.41)
      for (let u = -2.6; u <= 2.61; u += 0.4) faceBox(grey, f, u - 0.09, u + 0.09, 7.72, 7.9, 0.45, 0.3, true)
      for (let u = -2.85; u <= 2.86; u += 0.45) faceBox(grey, f, u - 0.08, u + 0.08, 8.3, 8.45, 0.42, 0.3, true)
      // the heraldry: three shields, the middle one crested, two lions rampant
      for (const [u, w, z0, z1] of [[-1.45, 0.42, 6.35, 7.25], [0, 0.48, 6.3, 7.3], [1.45, 0.42, 6.35, 7.25]] as [number, number, number, number][]) {
        bandSlab(tile, f, [[u - w * 0.25, u + w * 0.25, z0], [u - w, u + w, z0 + 0.35], [u - w, u + w, z1]], 0.3, 0.46, false)
      }
      bandSlab(tile, f, symRows(0, [[0.55, 7.3], [0.7, 7.55], [0.35, 7.85]]), 0.3, 0.49, false)
      for (const s of [-1, 1]) {
        const u = s * 2.05
        bandSlab(tile, f, symRows(u, [[0.16, 6.2], [0.32, 6.45], [0.28, 6.95], [0.22, 7.35]]), 0.3, 0.48, true) // body
        bandSlab(tile, f, symRows(u - s * 0.05, [[0.24, 7.3], [0.28, 7.55], [0.18, 7.8]]), 0.3, 0.52, true) // maned head
        faceBox(tile, f, s < 0 ? u : u - 0.55, s < 0 ? u + 0.55 : u, 6.9, 7.05, 0.5, 0.3) // forepaw on the shield
      }
      // the inscription as a lighter strip of lettering
      faceBox(stucco, f, -1.95, 1.95, 5.55, 5.66, 0.56, 0.5)
      faceBox(stucco, f, -1.75, 1.75, 5.25, 5.36, 0.56, 0.5)
    }
  }

  // --- the field (south) side: embrasures, plaque, drawbridge stones ---------
  {
    const f = S
    const slot = (fc: Face, u: number, z0: number, hw = 0.4, h = 1.0) => {
      band(win, fc, archRows(u, hw, z0, z0 + h - hw, 0.5, detail ? 6 : 4), 0.06)
      if (detail) archRing(brick, fc, u, hw, hw + 0.22, z0, z0 + h - hw, 0.5, 6, 0.05)
    }
    for (const u of [-4.2, -1.45, 1.45, 4.2]) slot(f, u, 10.0)
    for (const u of [-4.3, -1.45, 1.45, 4.3]) slot(f, u, 6.6)
    slot(f, 0, 8.85, 0.25, 0.65)
    for (const u of [-4.5, 4.5]) slot(f, u, 2.7)
    // the arms plaque
    faceBox(stucco, f, -0.85, 0.85, 9.95, 10.8, 0.1, 0.0)
    panel(grey, f, [[-0.72, 10.05], [0.72, 10.05], [0.72, 10.7], [-0.72, 10.7]], 0.16)
    if (detail) for (const u of [-0.3, 0.3]) bandSlab(tile, f, [[u - 0.06, u + 0.06, 10.12], [u - 0.2, u + 0.2, 10.3], [u - 0.2, u + 0.2, 10.62]], 0.1, 0.22)
    // the projecting granite blocks
    for (const s of [-1, 1]) for (const z of [1.4, 3.1, 4.8, 6.5, 8.2]) faceBox(grey, f, s * 2.75 - 0.3, s * 2.75 + 0.3, z, z + 0.55, 0.42)
    // the arch's brick ring
    if (detail) archRing(brick, f, 0, AW, AW + 0.45, 0, ASP, 0.5, 10, 0.07)
    else archRing(brick, f, 0, AW, AW + 0.45, 0, ASP, 0.5, 6, 0.07)
    tunnel(brick, f, hole.slice(1), 0.07, 0) // the ring's inner edge, down to the wall

    // east and west sides: three rows of embrasures (estimated)
    for (const fc of [E, W]) {
      for (const u of [-3.4, 0, 3.4]) slot(fc, u, 10.0)
      for (const u of [-4.2, -1.4, 1.4, 4.2]) slot(fc, u, 6.7)
      for (const u of [-3.0, 3.0]) slot(fc, u, 3.3, 0.3, 0.8)
    }
  }

  // --- materials ----------------------------------------------------------------
  const flood = (k: number) => (p: V3, n: V3) => (n[2] > 0.7 ? 0.3 * k : k * (p[2] < 26 ? 1 : 0.6))
  return [
    { part: brick, material: { ...finish('steintor-brick', 0xc49a72), floodlight: flood(0.9) } },
    { part: tile, material: { ...finish('steintor-tile', 0xbd7058), floodlight: flood(0.45) } },
    { part: copper, material: { ...finish('steintor-copper', 0x62686c, 0.6), floodlight: flood(0.6) } },
    { part: stucco, material: { ...finish('steintor-stucco', 0xe8dfcf), floodlight: flood(1) } },
    { part: grey, material: { ...finish('steintor-grey', 0x878a8c), floodlight: flood(0.8) } },
    { part: win, material: PALETTE.window },
  ]
}

function fpXYZ(f: Face, u: number, z: number, off: number): [number, number, number] {
  const p = fp(f, u, z, off)
  return [p[0], p[1], p[2]]
}

if (import.meta.main) {
  await writeModel('Steintor, Rostock', 'rostock-steintor.glb', build(false), 5000, 250_000, 'generators/rostock-steintor.ts')
  await writeModel('Steintor, Rostock', 'rostock-steintor.detail.glb', build(true), 40_000, 1_500_000, 'generators/rostock-steintor.ts')
}
