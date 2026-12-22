/**
 * Steintor, Rostock: original procedural geometry, CC0-1.0, no textures.
 * bun generators/rostock-steintor.ts
 *
 * Writes two levels of detail in the same frame:
 * - models/rostock-steintor.glb, the low model;
 * - models/rostock-steintor.detail.glb, drawn from zoom 17: the portal's
 *   mouldings, raking dentils, keystone, framed spandrels, consoles and
 *   scrolls, the lions with limbs, the charges on the shields, the helmet,
 *   the half-figure in the pediment, the inscription as gilt word bars, the
 *   window crosses, bay strips and hood mouldings, the gables' raised curves
 *   and crown cappings, the coursed corner boulders, hip tiles, snow rails,
 *   wall ties, rainwater pipes, the cap's standing seams, the weather vane.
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
 * pediment dated 1576; a brick attic with three curved Dutch gables over the
 * north wall, cutting off the roof's flared eave there; four segment-headed
 * windows over the portal; the plain field (south) side of buff mottled
 * brick with its passage arch, deep embrasures, the small arms plaque and
 * the eight projecting granite blocks that once held the drawbridge;
 * boulder quoins at the two north corners only.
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
 * photos): soffit 12.15, gutter 12.35 (DOM edge cells 14.0-14.4 include the
 * flared eave and the north attic, 14.05); roof profile and cap from Sastre
 * 01 (150 m away, 57 px per metre) and Rabich 5363: tile roof to 20.0, half
 * 3.6 x 3.2; copper cap on a square plan, lip 20.2, bulge to 22.3, ledge
 * 23.7, low hipped stage, needle with its arrises to the four fronts, tip
 * 39.2, ball 40.0, vane to 41.6. North portal from Rabich 5367 (129 px per
 * metre): 8.3 wide, arch 4.1 wide springing at 2.35, entablature 4.9-6.15,
 * attic to 8.1, dentils 8.2-8.4, pediment 8.8-10.0. Upper windows 9.9-11.5,
 * gable crowns to 15.3 (middle) and 14.7. Granite blocks: four a side,
 * 1.25-6.9 (Sastre 02 and 03, Koenig). West side's openings from Koenig,
 * east side's from Smiley.toerist, both put back into elevation from oblique
 * views (about 0.4 m either way).
 *
 * Estimated: the depth of the embrasures, the thickness of the gables, the
 * east side below 3.5 m (hidden by a tram in the only photo: left plain).
 *
 * Left out: the two bronze griffins (2016) on granite plinths before the
 * portal and the green light stelae marking the lost wall (separate objects,
 * not the gate); the lettering and the date; the putlog holes; the steps and
 * door inside the passage.
 *
 * Doubts: six materials allow one dark tone for copper, lead, granite and
 * the portal's dark grounds (the copper is browner, the boulders redder in
 * reality); the gilt and the shields' reds are real, the shields' blue and
 * the lions' brown shading are not drawn.
 *
 * Night: the gate is floodlit; brick, stucco and the copper cap carry
 * _FLOODLIGHT, the roofs' upward faces less.
 *
 * Exports a small kit (faces, row-profile slabs, arches, lofts) that
 * generators/rostock-kroepeliner-tor.ts uses too.
 */
import { closeBacks, roomFor } from './close-backs'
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

/** The edges of a row profile between `d0` and `d1` in front of a face: sides, steps and top, no front or back. */
export function rim(p: Part, f: Face, rows: Rows, d0: number, d1: number) {
  const q = new Part()
  bandSlab(q, f, rows, d0, d1)
  // bandSlab draws its front first; copy what follows it
  const front = new Part()
  band(front, f, rows, d1)
  p.pos.push(...q.pos.slice(front.pos.length))
  p.nrm.push(...q.nrm.slice(front.nrm.length))
  p.uv.push(...q.uv.slice(front.uv.length))
}

/** A round hole or panel as rows. */
export function discRows(uc: number, zc: number, r: number, n: number): Rows {
  const rows: Rows = []
  for (let i = 0; i <= n; i++) {
    const t = -Math.PI / 2 + (Math.PI * i) / n
    const h = i === 0 || i === n ? 0 : r * Math.cos(t)
    rows.push([uc - h, uc + h, zc + r * Math.sin(t)])
  }
  return rows
}

/** An opening under a segmental arch: jambs to zs, then a flat arc rising by `rise`. */
export function segRows(uc: number, hw: number, z0: number, zs: number, rise: number, seg: number): Rows {
  const R = (hw * hw + rise * rise) / (2 * rise), tm = Math.asin(Math.min(1, hw / R))
  const rows: Rows = [[uc - hw, uc + hw, z0], [uc - hw, uc + hw, zs]]
  for (let i = 1; i <= seg; i++) {
    const t = tm * (1 - i / seg), u = R * Math.sin(t)
    rows.push([uc - u, uc + u, zs + rise - R + R * Math.cos(t)])
  }
  return rows
}

/** An arch outline `w` outside `archRows(uc, hw, z0, zs, k)`, the same distance all along the arch. */
export function archOut(uc: number, hw: number, w: number, z0: number, zs: number, k: number, seg: number): Rows {
  const R = k * 2 * hw, cr = hw - R, Q = R + w
  const tm = Math.acos(Math.max(-1, Math.min(1, -cr / Q)))
  const rows: Rows = [[uc - hw - w, uc + hw + w, z0], [uc - hw - w, uc + hw + w, zs]]
  for (let i = 1; i <= seg; i++) {
    const u = i === seg ? 0 : Math.max(0, cr + Q * Math.cos((tm * i) / seg))
    rows.push([uc - u, uc + u, zs + Q * Math.sin((tm * i) / seg)])
  }
  return rows
}

/** A flat wall of any row outline with any number of row-shaped holes (which may run past the outline's top or foot). */
export function holedWall(p: Part, f: Face, outline: Rows, holes: Rows[], off = 0) {
  const lo = outline[0][2], hi = outline[outline.length - 1][2]
  const cuts = [...outline, ...holes.flat()].map((r) => r[2]).filter((z) => z >= lo && z <= hi).sort((a, b) => a - b)
  const zs = cuts.filter((z, i) => i === 0 || z - cuts[i - 1] > 1e-6)
  const span = (rows: Rows, m: number, z: number): XY | null => {
    for (let i = 0; i + 1 < rows.length; i++) {
      const [a0, b0, y0] = rows[i], [a1, b1, y1] = rows[i + 1]
      if (y1 - y0 < 1e-6 || m < y0 || m > y1) continue
      const t = Math.max(0, Math.min(1, (z - y0) / (y1 - y0)))
      return [a0 + (a1 - a0) * t, b0 + (b1 - b0) * t]
    }
    return null
  }
  const open: [number, XY, number, XY][] = [] // pieces: foot height, left and right there, head height, left and right
  for (let i = 0; i + 1 < zs.length; i++) {
    const z0 = zs[i], z1 = zs[i + 1], m = (z0 + z1) / 2
    const o0 = span(outline, m, z0)!, o1 = span(outline, m, z1)!
    const cut = holes.map((h) => [span(h, m, z0), span(h, m, z1)] as const).filter((c) => c[0] && c[1]) as [XY, XY][]
    cut.sort((a, b) => a[0][0] + a[1][0] - b[0][0] - b[1][0])
    let l0 = o0[0], l1 = o1[0]
    for (const [c0, c1] of [...cut, [[o0[1], 0], [o1[1], 0]] as [XY, XY]]) {
      if (c0[0] - l0 > 1e-6 || c1[0] - l1 > 1e-6) {
        // grow the piece below when both its edges run straight on
        const slope = (z: number, a: number, b: number) => (b - a) / (z1 - z)
        const k = open.findIndex((q) => Math.abs(q[2] - z0) < 1e-9 && Math.abs(q[3][0] - l0) < 1e-6 && Math.abs(q[3][1] - c0[0]) < 1e-6
          && Math.abs((q[3][0] - q[1][0]) / (q[2] - q[0]) - slope(z0, l0, l1)) < 1e-6 && Math.abs((q[3][1] - q[1][1]) / (q[2] - q[0]) - slope(z0, c0[0], c1[0])) < 1e-6)
        if (k >= 0) { open[k][2] = z1; open[k][3] = [l1, c1[0]] }
        else open.push([z0, [l0, c0[0]], z1, [l1, c1[0]]])
      }
      l0 = c0[1]; l1 = c1[1]
    }
  }
  for (const [z0, a, z1, b] of open) panel(p, f, [[a[0], z0], [a[1], z0], [b[1], z1], [b[0], z1]], off)
}

/** The sides and sill of a niche, from d0 in to d1; `rise` slopes the sill up towards the back. */
export function niche(p: Part, f: Face, hole: Rows, d0: number, d1: number, rise = 0) {
  tunnel(p, f, hole, d0, d1)
  const [a, b, z] = hole[0]
  if (b - a > 1e-6) poly(p, [fp(f, a, z, d0), fp(f, b, z, d0), fp(f, b, z + rise, d1), fp(f, a, z + rise, d1)], nz([f.n[0] * rise, f.n[1] * rise, d0 - d1]))
}

/** A raised rib of constant width round an arch (from its springing, or from `foot` when given), d0 to d1 off a face. */
export function archRib(p: Part, f: Face, uc: number, hw: number, w: number, zs: number, k: number, seg: number, d0: number, d1: number, foot?: number) {
  const skip = foot === undefined ? 1 : 0
  const inn = archRows(uc, hw, foot ?? zs, zs, k, seg).slice(skip), out = archOut(uc, hw, w, foot ?? zs, zs, k, seg).slice(skip)
  for (const s of [0, 1] as const) ribStrip(p, f, inn.map((r) => [r[s], r[2]]), out.map((r) => [r[s], r[2]]), d0, d1)
}

/** A raised ring round a disc. */
export function discRib(p: Part, f: Face, uc: number, zc: number, r: number, w: number, n: number, d0: number, d1: number) {
  const c = (q: number): XY[] => Array.from({ length: n + 1 }, (_, i) => [uc + q * Math.cos((2 * Math.PI * i) / n), zc + q * Math.sin((2 * Math.PI * i) / n)])
  ribStrip(p, f, c(r), c(r + w), d0, d1, true)
}

/** A strip between two polylines of equal length, raised from d0 to d1: front, both edges, open ends capped. */
export function ribStrip(p: Part, f: Face, inn: XY[], out: XY[], d0: number, d1: number, closed = false) {
  const side = (a: XY, b: XY, away: XY) => {
    let n = dirOn(f, b[1] - a[1], -(b[0] - a[0]))
    const m: XY = [(a[0] + b[0]) / 2 - away[0], (a[1] + b[1]) / 2 - away[1]]
    const g = (n[0] * f.U[0] + n[1] * f.U[1]) * m[0] + n[2] * m[1]
    if (g < 0) n = [-n[0], -n[1], -n[2]]
    poly(p, [fp(f, a[0], a[1], d0), fp(f, b[0], b[1], d0), fp(f, b[0], b[1], d1), fp(f, a[0], a[1], d1)], n)
  }
  for (let i = 0; i + 1 < inn.length; i++) {
    panel(p, f, [inn[i], out[i], out[i + 1], inn[i + 1]], d1)
    side(out[i], out[i + 1], inn[i])
    side(inn[i], inn[i + 1], out[i])
  }
  if (closed) return
  const e = inn.length - 1
  side(inn[0], out[0], inn[1])
  if (Math.hypot(inn[e][0] - out[e][0], 0) > 1e-6) side(inn[e], out[e], inn[e - 1])
}

/** A convex outline raised from d0 to d1 off a face: front and edges. */
export function raised(p: Part, f: Face, pts: XY[], d0: number, d1: number) {
  const c: XY = [pts.reduce((t, q) => t + q[0], 0) / pts.length, pts.reduce((t, q) => t + q[1], 0) / pts.length]
  panel(p, f, pts, d1)
  for (let i = 0; i < pts.length; i++) {
    const a = pts[i], b = pts[(i + 1) % pts.length]
    let n = dirOn(f, b[1] - a[1], -(b[0] - a[0]))
    if (((n[0] * f.U[0] + n[1] * f.U[1]) * ((a[0] + b[0]) / 2 - c[0])) + n[2] * ((a[1] + b[1]) / 2 - c[1]) < 0) n = [-n[0], -n[1], -n[2]]
    poly(p, [fp(f, a[0], a[1], d0), fp(f, b[0], b[1], d0), fp(f, b[0], b[1], d1), fp(f, a[0], a[1], d1)], n)
  }
}

/**
 * A string course with a weathered top: soffit at z0, front `d` proud up to z1, sloping back to `di` at zt.
 * m0/m1 mitre an end round the building's corner (the end then runs out as far as the course stands proud).
 */
export function course(p: Part, f: Face, u0: number, u1: number, z0: number, z1: number, zt: number, d: number, m0 = false, m1 = false, di = 0) {
  const L = (o: number) => (m0 ? u0 - o : u0), R = (o: number) => (m1 ? u1 + o : u1)
  const base = Math.min(0, di)
  poly(p, [fp(f, L(base), z0, base), fp(f, R(base), z0, base), fp(f, R(d), z0, d), fp(f, L(d), z0, d)], [0, 0, -1])
  poly(p, [fp(f, L(d), z0, d), fp(f, R(d), z0, d), fp(f, R(d), z1, d), fp(f, L(d), z1, d)], f.n)
  poly(p, [fp(f, L(d), z1, d), fp(f, R(d), z1, d), fp(f, R(di), zt, di), fp(f, L(di), zt, di)], nz([f.n[0] * (zt - z1), f.n[1] * (zt - z1), d - di]))
  for (const [on, u, s] of [[!m0, u0, -1], [!m1, u1, 1]] as [boolean, number, number][])
    if (on) poly(p, [fp(f, u, z0, base), fp(f, u, z0, d), fp(f, u, z1, d), fp(f, u, zt, di)], dirOn(f, s, 0))
}

/** A box on a face closed on all six sides. */
export function closedBox(p: Part, f: Face, u0: number, u1: number, z0: number, z1: number, d1: number, d0: number) {
  faceBox(p, f, u0, u1, z0, z1, d1, d0)
  backBand(p, f, [[u0, u1, z0], [u0, u1, z1]], d0)
}

/** Check budgets and write a GLB to models/. */
export async function writeModel(name: string, file: string, parts: Mat[], maxTris: number, maxBytes: number, source: string) {
  const used = parts.filter(({ part }) => part.triangles)
  let tris = used.reduce((t, { part }) => t + part.triangles, 0)
  tris += closeBacks(used, roomFor(tris, maxTris, writeGlb(name, used).length, maxBytes))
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
const WALL = 12.15 // top of the walls, under the soffit
const AW = 2.06, ASP = 2.35 // passage half-width and springing
const TIP = 39.2
/** The tile roof's profile: how far each ring stands outside the walls (x, y), and its height. */
const ROOF: [number, number, number][] = [[0.35, 0.35, 12.35], [-0.2, -0.18, 12.95], [-0.86, -0.79, 14.05], [-3.15, -2.88, 20.05]]
const ATTIC = 14.05 // the north side's brick attic ends at the gutter, at the roof's third ring

/** Pixels of Rabich's frontal portal photo (5367), to metres on the north face. */
const px = (q: number[][], flip = false): XY[] => q.map(([x, y]) => [((x - 647) / 129) * (flip ? -1 : 1), (1580 - y) / 129])

export function build(detail: boolean): Mat[] {
  const brick = new Part(), tile = new Part(), slate = new Part(), stucco = new Part(), gold = new Part(), win = new Part()
  const D = detail
  const seg = D ? 10 : 6, arc = D ? 4 : 2
  const N = faceAt(0, HY, 0, 1), S = faceAt(0, -HY, 0, -1), E = faceAt(HX, 0, 1, 0), W = faceAt(-HX, 0, -1, 0)
  const box = (u0: number, u1: number, z0: number, z1: number): Rows => [[u0, u1, z0], [u0, u1, z1]]

  // --- the body: four walls with their openings cut in, the passage ------------------
  const hole = archRows(0, AW, 0, ASP, 0.5, seg)
  type Cut = { f: Face; hole: Rows; depth: number; frame?: boolean }
  const cuts: Cut[] = []
  /** A segment-headed opening of height h over z0. */
  const opening = (f: Face, u: number, z0: number, hw: number, h: number, depth: number, frame = false) =>
    cuts.push({ f, hole: segRows(u, hw, z0, z0 + h - hw * 0.28, hw * 0.28, arc), depth, frame })
  for (const u of [-4.5, -1.5, 1.5, 4.5]) opening(N, u, 9.92, 0.5, 1.55, 0.2, true)
  for (const u of [-4.9, 4.9]) opening(N, u, 6.6, 0.3, 0.95, 0.2, true)
  // field side: deep embrasures in three rows and the peephole
  for (const u of [-4.2, -1.4, 1.4, 4.2]) opening(S, u, 9.85, 0.38, 0.95, 0.45)
  for (const u of [-4.25, -1.4, 1.4, 4.25]) opening(S, u, 6.4, 0.38, 0.95, 0.45)
  for (const u of [-4.3, 4.3]) opening(S, u, 2.6, 0.4, 0.95, 0.45)
  opening(S, 0, 8.6, 0.25, 0.6, 0.35)
  // west side (Koenig), seen from outside: u runs south
  for (const [u, z, hw, h] of [[1.8, 9.9, 0.36, 1.05], [-2.1, 9.9, 0.36, 1.05], [-5.0, 9.3, 0.2, 0.55], [0.35, 6.4, 0.36, 1.0], [-2.05, 6.4, 0.3, 1.0], [-5.0, 6.5, 0.36, 1.5], [-5.35, 4.5, 0.15, 0.8], [-4.8, 4.5, 0.15, 0.8]])
    opening(W, u, z, hw, h, 0.35)
  // east side (Smiley.toerist), u runs north
  for (const [u, z, hw, h] of [[-3.05, 9.8, 0.34, 1.0], [1.4, 9.8, 0.34, 1.0], [4.2, 9.25, 0.2, 0.55], [-0.55, 6.4, 0.34, 1.0], [2.75, 4.8, 0.34, 2.3], [4.55, 6.0, 0.4, 1.6], [4.25, 3.7, 0.15, 0.75], [4.85, 3.7, 0.15, 0.75]])
    opening(E, u, z, hw, h, 0.35)
  for (const f of [N, S, E, W]) {
    const h = f === N || f === S ? HX : HY, holes = cuts.filter((c) => c.f === f).map((c) => c.hole)
    if (f === N || f === S) holes.push(hole)
    const over = (a: number, b: number) => holes.filter((r) => r[0][2] < b && r[r.length - 1][2] > a)
    for (const [a, b] of [[0, 5.7], [5.7, 8.35], [8.35, WALL]]) holedWall(brick, f, box(-h, h, a, b), over(a, b))
  }
  for (const c of cuts) {
    niche(brick, c.f, c.hole, 0, -c.depth)
    band(win, c.f, c.hole, -c.depth)
    const [a, b, z] = c.hole[0], top = c.hole[c.hole.length - 1][2], m = (a + b) / 2
    if (c.frame && D) {
      // red-brown casements: a cross, the frame round it
      const d0 = -c.depth, d1 = d0 + 0.1
      faceBox(tile, c.f, m - 0.04, m + 0.04, z, top - 0.01, d1, d0)
      faceBox(tile, c.f, a, b, z + (top - z) * 0.52, z + (top - z) * 0.52 + 0.08, d1, d0)
      faceBox(tile, c.f, a, b, z, z + 0.08, d1, d0)
      for (const u of [a, b - 0.07]) faceBox(tile, c.f, u, u + 0.07, z, c.hole[1][2], d1, d0)
    }
  }
  tunnel(stucco, S, hole, 0, -2 * HY) // whitewashed vault, through to the north face
  tunnel(stucco, N, hole, 0.36, 0) // through the portal's pier

  // boulders at the north corners, wrapping round them; the field side's corners are plain brick
  const courses: [number, number, number, number][] = D
    ? [[0, 0.75, 1.5, 0.1], [0.75, 1.45, 1.35, 0.06], [1.45, 2.2, 1.6, 0.1], [2.2, 2.95, 1.3, 0.06]]
    : [[0, 2.95, 1.45, 0.08]]
  for (const [z0, z1, w, d] of courses) {
    for (const s of [-1, 1]) {
      const v = s > 0 ? w + 0.3 : w
      faceBox(slate, N, s < 0 ? -HX - d : HX - v, s < 0 ? -HX + v : HX + d, z0, z1, d, -0.05, z0 > 0)
    }
    faceBox(slate, E, HY - w + 0.2, HY + d, z0, z1, d, -0.05, z0 > 0)
    faceBox(slate, W, -HY - d, -HY + w - 0.2, z0, z1, d, -0.05, z0 > 0)
  }
  // granite at the foot of the field side's arch
  for (const s of [-1, 1]) {
    faceBox(slate, S, s < 0 ? -AW - 0.95 : AW, s < 0 ? -AW : AW + 0.95, 0, D ? 0.65 : 1.2, 0.1, 0, false)
    if (D) faceBox(slate, S, s < 0 ? -AW - 0.7 : AW, s < 0 ? -AW : AW + 0.7, 0.65, 1.2, 0.07, 0)
  }
  // corbelled brick courses under the eaves, wall ties, rainwater pipes
  for (const f of [S, E, W]) {
    const h = f === S ? HX : HY
    course(brick, f, -h, h, 11.72, 11.82, 11.82, 0.08, f !== E, f !== W)
    if (D) course(brick, f, -h, h, 11.97, 12.15, 12.15, 0.16, f !== E, f !== W)
  }
  if (D) {
    for (const [f, u] of [[N, -6.15], [N, 6.05], [S, -6.05], [S, 6.05], [W, 4.6], [E, -5.0]] as [Face, number][]) faceBox(slate, f, u - 0.05, u + 0.05, 4.95, 5.8, 0.08, 0)
    for (const [f, u] of [[E, 5.65], [W, -5.65]] as [Face, number][]) faceBox(slate, f, u - 0.07, u + 0.07, 0.15, WALL - 0.1, 0.24, 0)
  }

  // --- the roof: flared eaves, steep hipped tile roof, open on the north below the attic's gutter --
  const ring = ([x, y, z]: [number, number, number]): V3[] => at(rect(-HX - x, HX + x, -HY - y, HY + y), z)
  const prof = D ? [ROOF[0], ROOF[1], [-0.55, -0.5, 13.45] as [number, number, number], ROOF[2], ROOF[3]] : ROOF
  for (let i = 0; i + 1 < prof.length; i++) {
    const a = ring(prof[i]), b = ring(prof[i + 1])
    for (let k = 0; k < 4; k++) {
      const j = (k + 1) % 4
      if (k !== 2 || prof[i][2] >= ATTIC) { poly(tile, [a[k], a[j], b[j], b[k]]); continue }
      // north side: leadwork only beside the gables
      const c0 = i === 0 ? 6.2 : 5.35, c1 = i === 0 ? 5.9 : 5.35
      for (const s of [-1, 1]) poly(slate, [[s * a[k][0], a[k][1], a[k][2]], [s * c0, a[k][1], a[k][2]], [s * c1, b[k][1], b[k][2]], [s * b[k][0], b[k][1], b[k][2]]], nz([0, b[k][2] - a[k][2], a[k][1] - b[k][1]]))
    }
  }
  // fascia and soffit; on the north only the two corners
  {
    const X = HX + 0.35, Y = HY + 0.35, z0 = WALL, z1 = ROOF[0][2]
    for (const [f, h] of [[S, X], [E, Y], [W, Y]] as [Face, number][]) panel(slate, f, [[-h, z0], [h, z0], [h, z1], [-h, z1]], 0.35)
    const so = at(rect(-X, X, -Y, Y), z0), wi = at(rect(-HX, HX, -HY, HY), z0)
    for (const k of [0, 1, 3]) poly(brick, [so[(k + 1) % 4], so[k], wi[k], wi[(k + 1) % 4]], [0, 0, -1])
    for (const s of [-1, 1]) {
      panel(slate, N, s < 0 ? [[-X, z0], [-6.2, z0], [-6.2, z1], [-X, z1]] : [[6.2, z0], [X, z0], [X, z1], [6.2, z1]], 0.35)
      poly(brick, [[s * X, Y, z0], [s * 6.2, Y, z0], [s * 6.2, HY, z0], [s * HX, HY, z0]], [0, 0, -1])
      const [, y1, z2] = ROOF[1]
      poly(slate, [[s * 6.2, Y, z0], [s * 6.2, Y, z1], [s * 5.9, HY + y1, z2], [s * 6.2, HY + y1, z0]], [-s, 0, 0])
    }
  }
  if (D) {
    // ridge tiles down the four hips, snow rails above the eaves
    for (const sx of [-1, 1]) for (const sy of [-1, 1]) {
      const roll = prof.map(([x, y, z]) => {
        const X = sx * (HX + x), Y = sy * (HY + y)
        return at(rect(Math.min(X - sx * 0.14, X + sx * 0.05), Math.max(X - sx * 0.14, X + sx * 0.05), Math.min(Y - sy * 0.14, Y + sy * 0.05), Math.max(Y - sy * 0.14, Y + sy * 0.05)), z + 0.03)
      })
      loft(tile, roll)
      poly(tile, [...roll[0]].reverse(), [0, 0, -1])
    }
    const rail = (f: Face, u0: number, u1: number, z: number, d: number) => {
      closedBox(slate, f, u0, u1, z + 0.3, z + 0.36, d + 0.06, d)
      closedBox(slate, f, u0, u1, z + 0.12, z + 0.17, d + 0.06, d)
      const n = Math.max(1, Math.round((u1 - u0) / 1.5))
      for (let i = 0; i <= n; i++) {
        const u = u0 + 0.04 + ((u1 - u0 - 0.08) * i) / n
        closedBox(slate, f, u - 0.04, u + 0.04, z - 0.15, z + 0.4, d + 0.08, d - 0.02)
      }
    }
    for (const [f, h] of [[S, HX], [E, HY], [W, HY]] as [Face, number][]) rail(f, -h, h, 12.62, 0.1)
    for (const s of [-1, 1]) rail(N, s < 0 ? -3.95 : 1.25, s < 0 ? -1.25 : 3.95, 14.28, -0.86)
  }

  // --- the copper cap: a bell on a square plan, a low hipped stage, the needle ---------------
  {
    const R = (x: number, z: number): V3[] => at(rect(-x, x, -x + 0.42, x - 0.42), z)
    // the timber fascia between tiles and copper
    prism(tile, rect(-3.5, 3.5, -3.08, 3.08), 19.8, 20.2, false)
    prism(slate, rect(-3.74, 3.74, -3.32, 3.32), 20.2, 20.28, false, true)
    const bell: [number, number][] = D
      ? [[3.74, 20.28], [3.54, 20.65], [3.47, 21.1], [3.53, 21.9], [3.46, 22.3], [3.3, 22.6], [3.02, 22.85], [2.77, 23.1], [2.6, 23.4], [2.54, 23.7]]
      : [[3.74, 20.28], [3.5, 20.8], [3.53, 21.9], [3.3, 22.55], [2.77, 23.1], [2.54, 23.7]]
    loft(slate, bell.map(([x, z]) => R(x, z)))
    prism(slate, rect(-2.68, 2.68, -2.26, 2.26), 23.7, 23.82, false, true)
    loft(slate, [R(2.68, 23.82), R(0.6, 25.85)])
    if (D) {
      // standing seams down the bell
      for (const [f, o] of [[N, 0.42], [S, 0.42], [E, 0], [W, 0]] as [Face, number][]) {
        const g = faceAt(0, 0, f.n[0], f.n[1]), half = o ? 3.47 : 3.05
        for (let i = -3; i <= 3; i++) {
          const t = i / 4 // seams lean in with the corners, as on the roof
          for (let k = 0; k + 1 < bell.length; k++) {
            const [x0, z0] = bell[k], [x1, z1] = bell[k + 1], w = 0.04
            const u0 = t * (half + x0 - 3.47), u1 = t * (half + x1 - 3.47), d0 = x0 - o, d1 = x1 - o
            const A = (u: number, z: number, d: number) => fp(g, u, z, d)
            poly(slate, [A(u0 - w, z0, d0 + 0.06), A(u0 + w, z0, d0 + 0.06), A(u1 + w, z1, d1 + 0.06), A(u1 - w, z1, d1 + 0.06)])
            poly(slate, [A(u0 + w, z0, d0 - 0.02), A(u1 + w, z1, d1 - 0.02), A(u1 + w, z1, d1 + 0.06), A(u0 + w, z0, d0 + 0.06)], g.U)
            poly(slate, [A(u0 - w, z0, d0 - 0.02), A(u1 - w, z1, d1 - 0.02), A(u1 - w, z1, d1 + 0.06), A(u0 - w, z0, d0 + 0.06)], [-g.U[0], -g.U[1], 0])
          }
        }
      }
    }
    // the needle: eight sides, its arrises facing the four fronts
    const star = (r: number, z: number): V3[] => Array.from({ length: 8 }, (_, k) => [r * Math.cos((k * Math.PI) / 4), r * Math.sin((k * Math.PI) / 4), z] as V3)
    const spire: [number, number][] = D ? [[1.9, 23.9], [1.7, 25], [1.37, 28.3], [0.76, 32.9], [0.36, 35.7], [0.16, 37.4], [0.07, TIP]] : [[1.9, 23.9], [1.37, 28.3], [0.36, 35.7], [0.07, TIP]]
    loft(slate, spire.map(([r, z]) => star(r, z)))
    poly(slate, star(0.07, TIP), [0, 0, 1])
    prism(gold, octagon(0, 0, 0.05), TIP - 0.1, TIP + 2.4, true, true)
    ball(gold, 0, 0, TIP + 0.8, D ? 0.36 : 0.4, D ? 12 : 6)
    if (D) {
      // the gilt vane: a banner with a star
      const v = faceAt(0, 0, 0, -1), z = TIP + 1.5
      const plate = (pts: XY[]) => {
        raised(gold, v, pts, -0.03, 0.03)
        raised(gold, faceAt(0, 0, 0, 1), pts.map(([a, b]) => [-a, b]), -0.03, 0.03)
      }
      plate([[-0.35, z], [0.35, z + 0.05], [0.35, z + 0.45], [-0.35, z + 0.4]])
      plate([[0.33, z + 0.05], [0.62, z + 0.0], [0.5, z + 0.25], [0.62, z + 0.5], [0.33, z + 0.45]])
      ball(gold, 0, 0, TIP + 2.4, 0.11, 6)
    }
  }

  // --- the north (city) side ---------------------------------------------------
  {
    const f = N, B = -1.3
    // moulded courses over the windows, the gutter line
    course(brick, f, -HX, HX, 11.86, 11.96, 12.0, 0.1)
    course(brick, f, -6.2, 6.2, 12.1, 12.3, 12.42, 0.18, false, false, 0.1)
    // the brick attic between the gables
    rim(brick, f, box(-5.35, 5.35, WALL, ATTIC - 0.06), B, 0)
    const lights: Rows[] = [] // the gables' little windows, cut through the attic's front as well
    for (const s of [-1, 1]) closedBox(slate, f, s < 0 ? -3.9 : 1.25, s < 0 ? -1.25 : 3.9, 13.95, 14.12, 0.16, -0.5)
    // three curved gables with crowned tops, drawn off Rabich 5363
    type G = { u: number; side: [number, number][]; crown: number; ledge: number; zc: number; wu: number; whw: number; wz: number; wh: number }
    const mid: G = { u: 0, side: [[2.14, WALL], [2.14, 12.6], [2.05, 12.85], [1.93, 13.1], [1.66, 13.33], [1.39, 13.6], [1.27, 13.83], [1.22, 14.12]], crown: 1.06, ledge: 1.36, zc: 14.22, wu: 0.56, whw: 0.25, wz: 12.83, wh: 0.7 }
    const out = (u: number): G => ({ u, side: [[1.48, WALL], [1.48, 12.62], [1.34, 12.96], [1.07, 13.24], [0.86, 13.42], [0.8, 13.6], [0.8, 13.97]], crown: 0.64, ledge: 0.92, zc: 14.07, wu: 0.405, whw: 0.17, wz: 12.8, wh: 0.5 })
    for (const g of [mid, out(-4.72), out(4.72)]) {
      const side = D ? g.side : g.side.filter((_, i) => i !== 2 && i !== 4)
      const n = D ? 8 : 4
      const rows: Rows = side.map(([h, z]) => [g.u - h, g.u + h, z])
      rows.push([g.u - g.crown, g.u + g.crown, side[side.length - 1][1]])
      for (let i = 0; i <= n; i++) {
        const t = ((Math.PI / 2) * i) / n, h = i === n ? 0 : g.crown * Math.cos(t)
        rows.push([g.u - h, g.u + h, g.zc + g.crown * Math.sin(t)])
      }
      const holes = [-1, 1].map((s) => segRows(g.u + s * g.wu, g.whw, g.wz, g.wz + g.wh - 0.08, 0.08, arc))
      lights.push(...holes)
      holedWall(brick, f, rows, holes, 0.1)
      rim(brick, f, rows, B, 0.1)
      for (const h of holes) {
        niche(brick, f, h, 0.1, -0.08)
        band(win, f, h, -0.08)
        if (D) {
          const [a, b, z] = h[0]
          for (const u of [a, b - 0.075]) faceBox(tile, f, u, u + 0.075, z, h[1][2], 0.0, -0.08)
          faceBox(tile, f, a, b, z, z + 0.075, 0.0, -0.08)
        }
      }
      // the ledge under the crown
      closedBox(slate, f, g.u - g.ledge, g.u + g.ledge, g.zc - 0.1, g.zc, 0.22, B)
      if (D) {
        // metal capping of the crown, its ring of headers, the raised edge of the curve
        archRib(slate, f, g.u, g.crown, 0.07, g.zc, 0.5, n, B, 0.2)
        archRib(brick, f, g.u, g.crown - 0.24, 0.24, g.zc, 0.5, n, 0.1, 0.16)
        for (const s of [-1, 1]) {
          const o = side.slice(1).map(([h, z]): XY => [g.u + s * h, z])
          ribStrip(brick, f, side.slice(1).map(([h, z]): XY => [g.u + s * (h - 0.12), z - 0.03]), o, 0.1, 0.17)
        }
      }
    }
    holedWall(brick, f, box(-5.35, 5.35, WALL, ATTIC - 0.06), lights.sort((a, b) => a[0][0] - b[0][0]))
    if (D) {
      // the hanging brick arcs on the attic between the gables, little leaden vents on the roof
      for (const s of [-1, 1]) {
        for (const c of [2.2, 3.26]) {
          const a = (r: number): XY[] => Array.from({ length: 7 }, (_, i) => {
            const t = Math.PI * (1.17 + (0.66 * i) / 6)
            return [s * c + r * Math.cos(t), 13.62 + r * Math.sin(t)]
          })
          ribStrip(brick, f, a(0.5), a(0.6), 0, 0.07)
        }
        closedBox(slate, f, s * 4.45 - 0.08, s * 4.45 + 0.08, 14.6, 15.2, -0.95, -1.15)
      }
    }
    // the windows' sills, the strips framing each window bay
    for (const u of [-4.5, -1.5, 1.5, 4.5]) {
      faceBox(brick, f, u - 0.85, u + 0.85, 9.8, 9.92, 0.12, 0)
      if (D) {
        for (const s of [-1, 1]) faceBox(brick, f, u + s * 0.82 - 0.06, u + s * 0.82 + 0.06, 9.92, 11.86, 0.07, 0)
        const r = segRows(u, 0.5, 9.92, 11.33, 0.14, 4).slice(1), q = segRows(u, 0.62, 9.92, 11.4, 0.28, 4).slice(1)
        for (const k of [0, 1] as const) ribStrip(brick, f, r.map((v): XY => [v[k], v[2]]), q.map((v): XY => [v[k], v[2]]), 0, 0.06)
      }
    }
    for (const u of [-4.9, 4.9]) {
      faceBox(brick, f, u - 0.68, u + 0.68, 6.45, 6.57, 0.12, 0)
      faceBox(brick, f, u - 0.7, u + 0.7, 7.98, 8.1, 0.12, 0)
      if (D) for (const s of [-1, 1]) faceBox(brick, f, u + s * 0.55 - 0.06, u + s * 0.55 + 0.06, 6.57, 7.98, 0.07, 0)
    }
  }

  // --- the Renaissance portal -----------------------------------------------------------
  {
    const f = N
    const both = (u0: number, u1: number) => [[-u1, -u0], [u0, u1]] as XY[]
    // the pier block round the arch
    wallWithHole(stucco, f, -4.15, 4.15, 0, 4.92, hole, 0.35)
    for (const s of [-1, 1]) poly(stucco, [fp(f, s * 4.15, 0, 0), fp(f, s * 4.15, 0, 0.35), fp(f, s * 4.15, 4.92, 0.35), fp(f, s * 4.15, 4.92, 0)], dirOn(f, s, 0))
    for (const [a, b] of both(2.46, 4.13)) {
      panel(slate, f, [[a, 0.6], [b, 0.6], [b, 4.9], [a, 4.9]], 0.41) // the dark ground between the pilasters
      faceBox(slate, f, a - 0.09, b + 0.09, 0, 0.8, 0.76, 0.3, false) // granite plinth
    }
    for (const [a, b] of [...both(2.5, 3.2), ...both(3.39, 4.09)]) {
      faceBox(stucco, f, a, b, 0.8, 4.92, 0.6, 0.3)
      faceBox(stucco, f, a - 0.05, b + 0.05, 4.68, 4.92, 0.68, 0.3)
      if (D) {
        faceBox(stucco, f, a - 0.05, b + 0.05, 0.8, 0.92, 0.7, 0.3)
        faceBox(stucco, f, a - 0.025, b + 0.025, 0.92, 1.04, 0.65, 0.3)
        faceBox(stucco, f, a - 0.025, b + 0.025, 4.42, 4.5, 0.65, 0.3)
        faceBox(stucco, f, a - 0.08, b + 0.08, 4.83, 4.92, 0.74, 0.3)
      }
    }
    // the entablature, breaking forward over the pilasters
    faceBox(stucco, f, -2.42, 2.42, 4.92, 5.15, 0.52, 0)
    faceBox(slate, f, -2.42, 2.42, 5.15, 5.72, 0.42, 0, false)
    faceBox(stucco, f, -2.42, 2.42, 5.72, 5.93, 0.56, 0)
    faceBox(stucco, f, -2.42, 2.42, 5.93, 6.14, 0.72, 0)
    for (const [a, b] of both(2.42, 4.15)) {
      faceBox(stucco, f, a, b, 4.92, 5.15, 0.72, 0)
      faceBox(stucco, f, a, b, 5.15, 5.72, D ? 0.6 : 0.66, 0, false)
      if (D) for (const z of [5.18, 5.37, 5.56]) faceBox(stucco, f, a, b, z, z + 0.14, 0.68, 0.55)
      faceBox(stucco, f, a - 0.04, b + 0.04, 5.72, 5.93, 0.78, 0)
      faceBox(stucco, f, a - 0.14, b + 0.14, 5.93, 6.14, 0.92, 0)
    }
    if (D) {
      faceBox(stucco, f, -0.13, 0.13, 4.36, 4.92, 0.54, 0.3)
      backBand(stucco, f, box(-0.13, 0.13, 4.36, 4.92), 0.3)
      archRib(stucco, f, 0, AW, 0.3, ASP, 0.5, 12, 0.35, 0.41)
      // framed dark spandrels
      for (const s of [-1, 1]) {
        const t: XY[] = [[s * 1.42, 4.56], [s * 2.1, 4.56], [s * 2.1, 3.98]], o: XY[] = [[s * 1.2, 4.64], [s * 2.18, 4.64], [s * 2.18, 3.8]]
        panel(slate, f, t, 0.41)
        ribStrip(stucco, f, [...t, t[0]], [...o, o[0]], 0.35, 0.47, true)
      }
    }
    // the attic with the arms
    faceBox(slate, f, -2.69, 2.69, 6.14, 8.1, 0.3, 0, false)
    for (const [a, b] of both(2.69, 3.05)) {
      faceBox(stucco, f, a, b, 6.14, 8.1, 0.5, 0, false)
      if (D) {
        faceBox(stucco, f, a - 0.04, b + 0.04, 6.14, 6.26, 0.56, 0)
        bandSlab(stucco, f, [[a - 0.02, b + 0.02, 7.3], [a - 0.04, b + 0.04, 7.5], [a - 0.04, b + 0.04, 8.1]], 0.4, 0.66, true)
      }
    }
    // the side scrolls
    for (const s of [-1, 1]) {
      const m = s > 0
      if (D) {
        ribStrip(stucco, f, px([[150, 786], [186, 784], [222, 758], [232, 712], [244, 684], [256, 640]], m), px([[118, 772], [158, 764], [188, 735], [203, 692], [222, 662], [230, 622]], m), 0, 0.32)
        for (const [x, y, r] of [[134, 768, 0.15], [229, 735, 0.19], [240, 612, 0.11]]) {
          const [[u, z]] = px([[x, y]], m)
          raised(stucco, f, Array.from({ length: 12 }, (_, k): XY => [u + r * Math.cos((k * Math.PI) / 6), z + r * Math.sin((k * Math.PI) / 6)]), 0, 0.4)
        }
      } else {
        const rows: Rows = [0, 1, 2, 3].map((i) => {
          const t = ((Math.PI / 2) * i) / 3, uo = 4.1 - 1.05 * (1 - Math.cos(t)), z = 6.14 + 1.25 * Math.sin(t)
          return s < 0 ? [-uo, -3.05, z] : [3.05, uo, z]
        })
        bandSlab(stucco, f, rows, 0, 0.32)
      }
    }
    // upper entablature with its dentils, the pediment
    faceBox(stucco, f, -3.08, 3.08, 8.1, 8.2, 0.54, 0)
    faceBox(slate, f, -3.02, 3.02, 8.2, 8.42, 0.4, 0, false)
    const teeth = D ? 15 : 9
    for (let i = 0; i < teeth; i++) {
      const u = -2.84 + (5.68 * i) / (teeth - 1)
      faceBox(stucco, f, u - (D ? 0.09 : 0.14), u + (D ? 0.09 : 0.14), 8.2, 8.42, 0.56, 0.4)
    }
    faceBox(stucco, f, -3.1, 3.1, 8.42, 8.6, 0.66, 0)
    faceBox(stucco, f, -3.22, 3.22, 8.6, 8.8, 0.84, 0)
    const K = (9.98 - 8.8) / 3.22 // the pediment's slope
    bandSlab(slate, f, symRows(0, [[2.95, 8.8], [0, 8.8 + 2.95 * K]]), 0, 0.32)
    for (const s of [-1, 1]) {
      const pts: XY[] = [[s * 2.68, 8.8], [s * 3.22, 8.8], [0, 9.98], [0, 9.78]]
      panel(stucco, f, pts, 0.7)
      poly(stucco, [fp(f, pts[1][0], pts[1][1], 0.7), fp(f, 0, 9.98, 0.7), fp(f, 0, 9.98, 0), fp(f, pts[1][0], pts[1][1], 0)], dirOn(f, s * K, 1))
      poly(stucco, [fp(f, pts[0][0], pts[0][1], 0.3), fp(f, 0, 9.78, 0.3), fp(f, 0, 9.78, 0.7), fp(f, pts[0][0], pts[0][1], 0.7)], dirOn(f, -s * K, -1))
      if (D) for (let i = 0; i < 7; i++) {
        const u = s * (0.3 + i * 0.32), y = (v: number) => 9.8 - Math.abs(v) * K
        raised(stucco, f, [[u - 0.07, y(u - 0.07) - 0.16], [u + 0.07, y(u + 0.07) - 0.16], [u + 0.07, y(u + 0.07)], [u - 0.07, y(u - 0.07)]], 0.3, 0.52)
      }
    }
    if (D) faceBox(stucco, f, -0.12, 0.12, 9.9, 10.08, 0.5, 0.1)
    ball(stucco, ...fpXYZ(f, 0, 10.2, 0.3), 0.17, D ? 10 : 5)

    // the arms: gilt lions, three shields, helmet and mantling between
    const G = 0.3
    for (const m of [false, true]) {
      if (D) {
        for (const q of [
          [[432, 565], [470, 558], [488, 600], [478, 648], [436, 652], [427, 600]], // maned head
          [[434, 640], [484, 640], [510, 700], [482, 732], [436, 722]], // body
          [[432, 700], [472, 712], [452, 752], [424, 748]], [[426, 742], [452, 750], [424, 786], [397, 786]], // hind legs
          [[462, 702], [496, 714], [482, 754], [455, 750]], [[455, 746], [482, 750], [508, 786], [478, 786]],
          [[478, 650], [540, 655], [546, 674], [484, 682]], [[478, 676], [506, 698], [500, 716], [470, 702]], // forepaws on the shield
        ]) raised(gold, f, px(q, m), G, G + 0.28)
      } else raised(gold, f, px([[432, 565], [480, 565], [510, 700], [490, 786], [400, 786], [430, 690]], m), G, G + 0.2)
    }
    const shield = (p: Part, x0: number, x1: number) => raised(p, f, px([[x0, 668], [x1, 668], [x1, 748], [(x0 + x1) / 2, 787], [x0, 748]]), G, G + 0.14)
    shield(tile, 597, 692)
    shield(stucco, 520, 582)
    shield(stucco, 714, 778)
    raised(gold, f, px([[563, 612], [600, 590], [694, 590], [731, 612], [716, 654], [647, 666], [578, 654]]), G, G + 0.18)
    if (D) {
      const g1 = G + 0.14, g2 = G + 0.22
      raised(slate, f, px([[618, 694], [674, 694], [668, 735], [647, 762], [626, 735]]), g1, g2) // the bull's head
      raised(gold, f, px([[624, 676], [670, 676], [666, 692], [628, 692]]), g1, g2 + 0.04) // its crown
      raised(gold, f, px([[530, 682], [568, 676], [574, 712], [552, 750], [532, 728]]), g1, g2) // griffin of the left shield
      raised(gold, f, px([[722, 676], [770, 676], [770, 704], [722, 704]]), g1, g2) // and of the right one
      raised(tile, f, px([[720, 732], [772, 732], [770, 746], [746, 770], [722, 746]]), g1, g2)
      raised(slate, f, px([[630, 600], [664, 600], [664, 630], [647, 646], [630, 630]]), G + 0.18, G + 0.28) // helmet
      for (const m of [false, true]) {
        raised(slate, f, px([[618, 545], [632, 548], [640, 594], [626, 594]], m), G, G + 0.14) // horns
        raised(tile, f, px([[580, 558], [616, 548], [622, 594], [592, 594]], m), G, G + 0.1) // pennants
      }
      // the half-figure with its star shield in the pediment
      raised(slate, f, px([[592, 440], [606, 408], [640, 396], [668, 440]]), 0.32, 0.46)
      raised(tile, f, px([[626, 368], [650, 368], [650, 394], [638, 402], [626, 394]]), 0.32, 0.5)
      raised(gold, f, Array.from({ length: 8 }, (_, k): XY => [0.06 + 0.2 * Math.cos((k * Math.PI) / 4), 9.07 + 0.2 * Math.sin((k * Math.PI) / 4)]), 0.32, 0.54)
      // SIT INTRA TE CONCORDIA / ET PUBLICA FELICITAS: each word one gilt bar
      const line = (words: number[], x0: number, x1: number, z0: number) => {
        const n = words.reduce((t, w) => t + w, 0) + words.length - 1, c = (x1 - x0) / n
        let u = x0
        for (const w of words) { faceBox(gold, f, u, u + w * c, z0, z0 + 0.15, 0.48, 0.4); u += (w + 1) * c }
      }
      line([3, 5, 2, 9], -1.62, 1.65, 5.48)
      line([2, 7, 9], -1.47, 1.46, 5.24)
    } else faceBox(gold, f, -1.55, 1.55, 5.3, 5.58, 0.5, 0.4)
  }

  // --- the field (south) side: plaque, drawbridge stones, arch ring ---------
  {
    const f = S
    for (const [a, b, z0, z1] of [[-0.85, 0.85, 9.95, 10.05], [-0.85, 0.85, 10.7, 10.8], [-0.85, -0.75, 10.05, 10.7], [0.75, 0.85, 10.05, 10.7]]) faceBox(stucco, f, a, b, z0, z1, 0.16, 0)
    panel(slate, f, [[-0.76, 10.04], [0.76, 10.04], [0.76, 10.71], [-0.76, 10.71]], 0.07)
    for (const s of [-1, 1]) {
      const q = (u: number, z: number): XY => [s * u, z]
      raised(gold, f, [q(0.45, 10.08), q(0.7, 10.08), q(0.66, 10.45), q(0.6, 10.66), q(0.46, 10.6)], 0.07, 0.2)
      raised(s < 0 ? tile : gold, f, [q(0.06, 10.24), q(0.22, 10.12), q(0.38, 10.24), q(0.38, 10.6), q(0.06, 10.6)], 0.07, 0.18)
    }
    if (D) {
      raised(slate, f, [[-0.3, 10.3], [-0.22, 10.2], [-0.14, 10.3], [-0.14, 10.48], [-0.3, 10.48]], 0.18, 0.26)
      raised(tile, f, [[0.12, 10.26], [0.22, 10.18], [0.32, 10.26], [0.32, 10.36], [0.12, 10.36]], 0.18, 0.26)
    }
    // the projecting granite blocks, four to a side, weathered at the top
    for (const s of [-1, 1]) for (const z of [1.25, 2.95, 4.8, 6.35])
      course(slate, f, s * 2.72 - 0.26, s * 2.72 + 0.26, z, z + 0.4, z + 0.52, 0.45)
    archRib(brick, f, 0, AW, 0.5, ASP, 0.5, seg, 0, 0.06)
  }

  // --- materials ----------------------------------------------------------------
  const flood = (k: number) => (p: V3, n: V3) => (n[2] > 0.7 ? 0.3 * k : k * (p[2] < 26 ? 1 : 0.6))
  return [
    { part: brick, material: { ...finish('steintor-brick', 0xc49a72), floodlight: flood(0.9) } },
    { part: tile, material: { ...finish('steintor-tile', 0xbd7058), floodlight: flood(0.45) } },
    { part: slate, material: { ...finish('steintor-slate', 0x73716f, 0.7), floodlight: flood(0.65) } },
    { part: stucco, material: { ...finish('steintor-stucco', 0xe8dfcf), floodlight: flood(1) } },
    { part: gold, material: { ...finish('steintor-gilt', 0xc79f4e, 0.6), floodlight: flood(0.9) } },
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
