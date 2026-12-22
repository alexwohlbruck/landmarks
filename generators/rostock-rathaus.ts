/**
 * Rathaus (town hall), Neuer Markt, Rostock: original procedural geometry,
 * CC0-1.0, no textures.  bun generators/rostock-rathaus.ts
 *
 * Writes two levels of detail in the same frame:
 * - models/rostock-rathaus.glb, the low model;
 * - models/rostock-rathaus.detail.glb, drawn from zoom 17: window surrounds
 *   and ornament cartouches, capitals, the balcony's balusters, the
 *   turrets' glazed bands, lancets and gilt balls with vanes, the coping's
 *   teeth, the clock's hands and the gable's pilaster strips.
 *
 * Map frame: x east, y north, z up, metres, turned to bearing 354.1 (the
 * market front of the baroque front building and the long walls of OSM
 * way/34479598 run at 174.1 degrees): -x is the market (west) front, +y
 * the north wing. Anchor = area centroid of the OSM outline way/34479598,
 * lng 12.141085, lat 54.088663.
 *
 * One model: the OSM outline way/34479598 is a single building that holds
 * the Gothic town hall (three gabled brick houses with the show wall), the
 * baroque front building of 1727-29 in front of it, the north wing on the
 * market and the white south and east wings; they all meet above ground,
 * so the model draws all of it and replaces the outline and its parts.
 *
 * Identity, in order: the pink and white baroque front building, seven
 * bays of paired windows over an open arcade of seven round arches, white
 * pilasters, the paired columns of the centre bay, and the curved clock
 * gable with its balcony; behind it the dark brick Gothic show wall
 * (Schauwand) with its blind pointed arches, round rosettes and dark glazed
 * frieze, and the seven slender octagonal brick turrets with dark spires
 * and gilt balls; the red tile roofs of the Gothic houses behind; the
 * grey-roofed north wing and the white south wing beside it on the market.
 *
 * Evidence
 *  - OSM (© OpenStreetMap contributors, ODbL): outline way/34479598 and its
 *    parts, read in the turned frame: front building 205662265 (x -21.1 to
 *    -13.5, y -21.0 to 11.3); show wall 205662264 (x -15.2 to -13.5) and
 *    the seven turret parts 205662297 ... 205662319 (x about -14.3, y 10.4,
 *    6.4, 1.8, -3.3, -9.8, -16.0, -20.4); the Gothic houses 205662263,
 *    205662272, 205662276 and their east ends 205662273, 205662279; the
 *    north wing 205607546/47/49/50/51 and its north block 205514423/25/30;
 *    the south and east wings 205662271/75/84/91/93/304/316, 205663056/57,
 *    992284631/32, 992506015/20.
 *  - Surface model and bare earth, 1 m: © GeoBasis-DE/M-V 2024, DOM1 (WCS
 *    https://www.geodaten-mv.de/dienste/dom_wcs) and DGM (WCS
 *    https://www.geodaten-mv.de/dienste/dgm_wcs), read in this frame. The
 *    market is 2.0 m above the lowest ground under the outline (Hinter dem
 *    Rathaus, at the east end), so z = 0 is that point and the market front
 *    stands at z = 2.0 (GW). Heights above the market: front building roof
 *    16.9 at the attic to 18.5 at the show wall, its centre roof behind the
 *    clock gable 21-22; show wall coping 20.2-21.2; turret tops to 22-24
 *    (the centre one highest), blurred by the 1 m cells, peaks about 5 m
 *    apart centred on the front building; Gothic houses eaves 14, ridges
 *    20 (two parallel east-west roofs), the third (south) house eaves 13.5,
 *    ridge 15; north wing eaves 13.5, ridge 20.3; its north block 18.5;
 *    white south wing front parapet 20.5, roof ridge 19.7; east wing 12.5
 *    to 15.5.
 *  - Orthophoto: © GeoBasis-DE/M-V 2024, 20 cm DOP (WMS
 *    https://www.geodaten-mv.de/dienste/adv_dop): roof forms and colours
 *    (grey metal over the front building in three sections and over the
 *    north wing, red tiles over the Gothic houses and the south wing).
 *  - Published: de.wikipedia "Rathaus Rostock": Gothic town hall of the
 *    13th-15th c. from three gabled houses, the show wall with seven
 *    turrets (about 1270-1290 and later), the baroque front building of
 *    1727-29 hiding the lower part of the show wall.
 *  - Photos (Wikimedia Commons and Flickr, all EVIDENCE):
 *    - Dietmar Rabich, "Rostock, Rathaus -- 2024 -- 5457.jpg" and "... --
 *      5447.jpg", CC BY-SA 4.0: the front, straight on; the clock gable,
 *      turrets and show wall close up. Front proportions are scaled from
 *      5457 (the front building's 32.3 m OSM width = 935 px): arcade
 *      entablature 5.6-7.0, first-floor windows 7.3-9.7, cartouches
 *      10.3-11.2, second-floor windows 11.6-13.3, main entablature
 *      13.8-15.6, attic to 16.6, arches 3.1 m wide springing at 3.25, the
 *      gable's shoulders 20.3-20.85 at 4.2 m off centre, its round head
 *      2.2 m in radius to 22.6, clock ring 1.25 m in radius at 20.2,
 *      balcony 15.7-17.2, 5.2 m wide.
 *    - Dietmar Rabich, "Rostock, Rathaus, Eingang -- 2024 -- 5462.jpg", CC
 *      BY-SA 4.0: the arcade's arches and columns.
 *    - Jonas Rogowski, "Rostocker Rathaus.jpg", CC BY-SA 3.0: the front with
 *      the rosettes open to the sky, the north wing and the white south
 *      wing.
 *    - Bahnfrend, "Rathaus (Rostock), 2019 (01).jpg" and "(02).jpg", CC
 *      BY-SA 4.0: from the north-west, the front building's north end and
 *      roof, the north wing.
 *    - Bundesstefan, "Rostocker Rathaus at night.jpg", public domain: the
 *      floodlit front and show wall, lit windows.
 *    - tm-md (Flickr 7772910622, 6161518655, 6161517133), CC BY 2.0: the
 *      front from the north-west and the south-west.
 *    - Hajotthu "Rostock Rathaus 20190930.JPG", Calips "Mecklenburg-
 *      Vorpommern Rostock Rathaus 01.jpg", Nylki "Rathaus Rostock,
 *      2026-02-27.jpeg" (CC0), Matthias Süßen "Rathaus-Rostock-2026-09-msu-
 *      1-0807.jpg", Oriol Sastre "Rathaus Rostock 20190808 01/02.jpg",
 *      Андрей Романенко "Rostock town hall during roadworks on the
 *      square.jpg", all CC BY-SA 3.0/4.0: the front from several angles.
 *    - Hansa Luftbild "Rostock (RW 0229 31732).jpg" (1930s, CC BY-SA 4.0):
 *      the show wall and turrets from behind, the Gothic roofs.
 *    - Bundesarchiv Bild 183-1990-0621-018 (Jürgen Sindermann, CC BY-SA
 *      3.0): the front building and north wing from St Mary's tower.
 *  No commercial imagery. No look-only sources.
 *
 * Estimated or simplified, and doubts:
 *  - The turrets are drawn evenly, 5.05 m apart and symmetric about the
 *    front building's centre, as the photos and the surface model show;
 *    OSM's turret nodes are uneven. Their shafts rise 2.9 m above the
 *    coping, their spires 3.5 m more (the centre one 0.5 m and 0.7 m more),
 *    from the photos against the front building; the 1 m surface model
 *    can't resolve them.
 *  - The Gothic houses' east ends (Hinter dem Rathaus) and the courtyard
 *    sides are not in any photo found: they are drawn as plain brick with
 *    a regular grid of windows. The north wing's and the white wings'
 *    rear sides likewise. The east-end gables are drawn as plain gables
 *    (OSM tags them gambrel).
 *  - The front building's south end is drawn like its north end (photos
 *    show the north end only).
 *  - The bridge over Hinter dem Rathaus (OSM part 205662286) belongs to the
 *    building across the street and is left to the map, as is the small
 *    shed (way/990919069) under the middle house's south eave.
 *  - The north wing's north block (OSM parts 205514423/25/30, glass, last
 *    edited 2020) stands in the 2024 orthophoto, and the mapper who drew
 *    the town hall extension on site on 2026-12-07 (changeset 192974835,
 *    "Rathaus-Anbau") left those parts in place. That edit added the
 *    construction site "Haus C" (way/1590782253, building=construction),
 *    the new double-gabled house of the extension (KOE Rostock, built 2023
 *    to about 2028, on the lot of the house destroyed in the war). Its
 *    outline also takes in the north block's footprint, 19 % of it under
 *    this model, so the model lists it in `replaces` (otherwise its box
 *    would cut through the block). Drop it once Haus C stands and is
 *    mapped apart from the block.
 *  - The front building's roof ends are drawn as plain pink end walls; the
 *    north end is hipped in Bahnfrend's photo.
 *  - Left out: the cartouches' ornament (plain panels; framed in the detail
 *    model), the spandrel ornament over the arches, window glazing bars,
 *    the flagpole, the lettering and griffin over the entrance.
 */
import { closeBacks, roomFor } from './close-backs'
import { Part, type V3 } from './mesh'
import { PALETTE, finish } from './palette'
import { cap, inset, rect, triangulate, walls, type XY } from './chi-aon-center'
import { along, arcade, discOn, face, ngon, rectOn } from './phl-independence-hall'
import { wallSlab } from './amsterdam-westerkerk'
import { writeGlb, type MaterialSpec } from './mesh'

type Layer = { part: Part; material: MaterialSpec }

// ---------------------------------------------------------------------------
// Kit (also used by rostock-kerkhofhaus.ts)

/** A box with optional top and bottom caps. */
export function box(p: Part, x0: number, y0: number, x1: number, y1: number, z0: number, z1: number, top = true, bottom = false) {
  const r = rect(x0, y0, x1, y1)
  walls(p, r, z0, z1)
  if (top) cap(p, r, z1)
  if (bottom) cap(p, r, z0, false)
}

/**
 * A relief block on wall a→b: s0..s1 along it, z0..z1, standing out d0..d1. Its back (at d0) is
 * closed unless it lies in the wall's face (d0 = 0): a block standing proud of the wall, or one
 * sunk in it that runs past the wall's edge (a coping, a pinnacle), is otherwise open from behind.
 */
export function slabOn(p: Part, a: XY, b: XY, s0: number, s1: number, z0: number, z1: number, d1: number, d0 = 0, top = true, bottom = true, back = d0 !== 0) {
  const { P, n, u } = along(a, b)
  const N: V3 = [n[0], n[1], 0]
  face(p, [P(s0, z0, d1), P(s1, z0, d1), P(s1, z1, d1), P(s0, z1, d1)], N)
  face(p, [P(s0, z0, d0), P(s0, z0, d1), P(s0, z1, d1), P(s0, z1, d0)], [-u[0], -u[1], 0])
  face(p, [P(s1, z0, d1), P(s1, z0, d0), P(s1, z1, d0), P(s1, z1, d1)], [u[0], u[1], 0])
  if (top) face(p, [P(s0, z1, d0), P(s0, z1, d1), P(s1, z1, d1), P(s1, z1, d0)], [0, 0, 1])
  if (bottom) face(p, [P(s0, z0, d0), P(s1, z0, d0), P(s1, z0, d1), P(s0, z0, d1)], [0, 0, -1])
  if (back) face(p, [P(s0, z0, d0), P(s1, z0, d0), P(s1, z1, d0), P(s0, z1, d0)], [-N[0], -N[1], 0])
}

/** A pointed-arch outline (s, z) with half-width w, springline zs and rise r, from z0. */
export function pointedOutline(c: number, w: number, z0: number, zs: number, r: number, seg = 5): XY[] {
  const R = (w * w + r * r) / (2 * w)
  const a1 = Math.atan2(r, R - w) // angle of the apex seen from the right arc's centre
  const right: XY[] = []
  for (let k = 0; k <= seg; k++) {
    const t = (k / seg) * a1
    right.push([c + w - R + R * Math.cos(t), zs + R * Math.sin(t)])
  }
  right[seg] = [c, zs + r]
  const left = right.slice(0, seg).reverse().map(([s, z]) => [2 * c - s, z] as XY)
  return [[c - w, z0], [c + w, z0], ...right, ...left]
}

/** A flat convex (s, z) shape on wall a→b, `out` in front of it. */
export function flatOn(p: Part, a: XY, b: XY, pts: XY[], out = 0.05) {
  const { P, n } = along(a, b)
  const ring = pts.map(([s, z]) => P(s, z, out))
  face(p, ring, [n[0], n[1], 0])
}

/**
 * A gabled roof with its ridge along x, over x0..x1, y0..y1; gable walls in `wall`.
 * The roof is a closed slab `thick` deep: fascias at the eaves and a full underside parallel
 * to each slope (closing the eaves and the verges). With thick = 0 it draws the old eave
 * undersides in the slopes' own planes, which flicker with them seen from above.
 */
export function roofX(roof: Part, wall: Part | null, x0: number, x1: number, y0: number, y1: number, eave: number, ridge: number, o = 0.4, gables: [boolean, boolean] = [true, true], thick = 0.25) {
  const ym = (y0 + y1) / 2, k = (ridge - eave) / ((y1 - y0) / 2)
  const ze = eave - o * k
  face(roof, [[x0 - o * 0.5, y0 - o, ze], [x1 + o * 0.5, y0 - o, ze], [x1 + o * 0.5, ym, ridge], [x0 - o * 0.5, ym, ridge]], [0, -1, 1 / k])
  face(roof, [[x1 + o * 0.5, y1 + o, ze], [x0 - o * 0.5, y1 + o, ze], [x0 - o * 0.5, ym, ridge], [x1 + o * 0.5, ym, ridge]], [0, 1, 1 / k])
  if (thick > 0) {
    const t = thick, xa = x0 - o * 0.5, xb = x1 + o * 0.5
    face(roof, [[xa, y0 - o, ze], [xb, y0 - o, ze], [xb, y0 - o, ze - t], [xa, y0 - o, ze - t]], [0, -1, 0])
    face(roof, [[xa, y1 + o, ze], [xb, y1 + o, ze], [xb, y1 + o, ze - t], [xa, y1 + o, ze - t]], [0, 1, 0])
    face(roof, [[xa, y0 - o, ze - t], [xb, y0 - o, ze - t], [xb, ym, ridge - t], [xa, ym, ridge - t]], [0, 1, -1 / k])
    face(roof, [[xa, y1 + o, ze - t], [xb, y1 + o, ze - t], [xb, ym, ridge - t], [xa, ym, ridge - t]], [0, -1, -1 / k])
    for (const x of [xa, xb]) {
      const s = x < (x0 + x1) / 2 ? -1 : 1
      face(roof, [[x, y0 - o, ze - t], [x, ym, ridge - t], [x, ym, ridge], [x, y0 - o, ze]], [s, 0, 0])
      face(roof, [[x, ym, ridge - t], [x, y1 + o, ze - t], [x, y1 + o, ze], [x, ym, ridge]], [s, 0, 0])
    }
    if (wall) {
      if (gables[0]) face(wall, [[x0, y0, eave], [x0, ym, ridge], [x0, y1, eave]], [-1, 0, 0])
      if (gables[1]) face(wall, [[x1, y0, eave], [x1, y1, eave], [x1, ym, ridge]], [1, 0, 0])
    }
    return
  }
  // undersides of the eaves
  face(roof, [[x0 - o * 0.5, y0 - o, ze], [x0 - o * 0.5, y0, eave], [x1 + o * 0.5, y0, eave], [x1 + o * 0.5, y0 - o, ze]], [0, 0, -1])
  face(roof, [[x0 - o * 0.5, y1 + o, ze], [x1 + o * 0.5, y1 + o, ze], [x1 + o * 0.5, y1, eave], [x0 - o * 0.5, y1, eave]], [0, 0, -1])
  if (wall) {
    if (gables[0]) face(wall, [[x0, y0, eave], [x0, ym, ridge], [x0, y1, eave]], [-1, 0, 0])
    if (gables[1]) face(wall, [[x1, y0, eave], [x1, y1, eave], [x1, ym, ridge]], [1, 0, 0])
  }
  // end edges of the roof slabs
  for (const x of [x0 - o * 0.5, x1 + o * 0.5]) {
    const s = x < (x0 + x1) / 2 ? -1 : 1
    face(roof, [[x, y0 - o, ze - 0.25], [x, ym, ridge - 0.25], [x, ym, ridge], [x, y0 - o, ze]], [s, 0, 0])
    face(roof, [[x, ym, ridge - 0.25], [x, y1 + o, ze - 0.25], [x, y1 + o, ze], [x, ym, ridge]], [s, 0, 0])
  }
}

/** The same with its ridge along y (`thick` as for roofX). */
export function roofY(roof: Part, wall: Part | null, x0: number, x1: number, y0: number, y1: number, eave: number, ridge: number, o = 0.4, gables: [boolean, boolean] = [true, true], thick = 0.25) {
  const xm = (x0 + x1) / 2, k = (ridge - eave) / ((x1 - x0) / 2)
  const ze = eave - o * k
  face(roof, [[x0 - o, y1 + o * 0.5, ze], [x0 - o, y0 - o * 0.5, ze], [xm, y0 - o * 0.5, ridge], [xm, y1 + o * 0.5, ridge]], [-1, 0, 1 / k])
  face(roof, [[x1 + o, y0 - o * 0.5, ze], [x1 + o, y1 + o * 0.5, ze], [xm, y1 + o * 0.5, ridge], [xm, y0 - o * 0.5, ridge]], [1, 0, 1 / k])
  if (thick > 0) {
    const t = thick, ya = y0 - o * 0.5, yb = y1 + o * 0.5
    face(roof, [[x0 - o, ya, ze], [x0 - o, yb, ze], [x0 - o, yb, ze - t], [x0 - o, ya, ze - t]], [-1, 0, 0])
    face(roof, [[x1 + o, ya, ze], [x1 + o, yb, ze], [x1 + o, yb, ze - t], [x1 + o, ya, ze - t]], [1, 0, 0])
    face(roof, [[x0 - o, ya, ze - t], [x0 - o, yb, ze - t], [xm, yb, ridge - t], [xm, ya, ridge - t]], [1, 0, -1 / k])
    face(roof, [[x1 + o, ya, ze - t], [x1 + o, yb, ze - t], [xm, yb, ridge - t], [xm, ya, ridge - t]], [-1, 0, -1 / k])
    for (const y of [ya, yb]) {
      const s = y < (y0 + y1) / 2 ? -1 : 1
      face(roof, [[x0 - o, y, ze - t], [xm, y, ridge - t], [xm, y, ridge], [x0 - o, y, ze]], [0, s, 0])
      face(roof, [[xm, y, ridge - t], [x1 + o, y, ze - t], [x1 + o, y, ze], [xm, y, ridge]], [0, s, 0])
    }
    if (wall) {
      if (gables[0]) face(wall, [[x0, y0, eave], [x1, y0, eave], [xm, y0, ridge]], [0, -1, 0])
      if (gables[1]) face(wall, [[x1, y1, eave], [x0, y1, eave], [xm, y1, ridge]], [0, 1, 0])
    }
    return
  }
  face(roof, [[x0 - o, y0 - o * 0.5, ze], [x0, y0 - o * 0.5, eave], [x0, y1 + o * 0.5, eave], [x0 - o, y1 + o * 0.5, ze]], [0, 0, -1])
  face(roof, [[x1 + o, y0 - o * 0.5, ze], [x1 + o, y1 + o * 0.5, ze], [x1, y1 + o * 0.5, eave], [x1, y0 - o * 0.5, eave]], [0, 0, -1])
  if (wall) {
    if (gables[0]) face(wall, [[x0, y0, eave], [x1, y0, eave], [xm, y0, ridge]], [0, -1, 0])
    if (gables[1]) face(wall, [[x1, y1, eave], [x0, y1, eave], [xm, y1, ridge]], [0, 1, 0])
  }
  for (const y of [y0 - o * 0.5, y1 + o * 0.5]) {
    const s = y < (y0 + y1) / 2 ? -1 : 1
    face(roof, [[x0 - o, y, ze - 0.25], [xm, y, ridge - 0.25], [xm, y, ridge], [x0 - o, y, ze]], [0, s, 0])
    face(roof, [[xm, y, ridge - 0.25], [x1 + o, y, ze - 0.25], [x1 + o, y, ze], [xm, y, ridge]], [0, s, 0])
  }
}

/** A flat-roofed block with a parapet `lip` wide: walls in `wall`, the sunk roof in `roof`. */
export function parapetBlock(wall: Part, roof: Part, r: XY[], z: number, lip = 0.4, sink = 0.4) {
  const i = inset(r, lip)
  walls(wall, r, 0, z)
  walls(wall, [...i].reverse(), z - sink, z)
  for (let k = 0; k < r.length; k++) {
    const l = (k + 1) % r.length
    wall.quad([r[k][0], r[k][1], z], [r[l][0], r[l][1], z], [i[l][0], i[l][1], z], [i[k][0], i[k][1], z])
  }
  cap(roof, i, z - sink)
}

/** An octagonal shaft (flat facets) about (cx, cy). */
export function octShaft(p: Part, cx: number, cy: number, r: number, z0: number, z1: number, top = false) {
  const ring = ngon(cx, cy, r, 8)
  walls(p, ring, z0, z1)
  if (top) cap(p, ring, z1)
}

/** An octagonal spire from radius r at z0 to a point at z1. */
export function octSpire(p: Part, cx: number, cy: number, r: number, z0: number, z1: number) {
  const ring = ngon(cx, cy, r, 8)
  for (let i = 0; i < 8; i++) {
    const a = ring[i], b = ring[(i + 1) % 8]
    p.tri([a[0], a[1], z0], [b[0], b[1], z0], [cx, cy, z1])
  }
  cap(p, ring, z0, false)
}

/** A small ball (an octahedron-ish lathe) at (x, y, z). */
export function bead(p: Part, x: number, y: number, z: number, r: number, seg = 6) {
  const rings = 3
  for (let i = 0; i < rings; i++) {
    const t0 = -Math.PI / 2 + (i / rings) * Math.PI, t1 = -Math.PI / 2 + ((i + 1) / rings) * Math.PI
    for (let k = 0; k < seg; k++) {
      const a0 = (k / seg) * 2 * Math.PI, a1 = ((k + 1) / seg) * 2 * Math.PI
      const P = (t: number, a: number): V3 => [x + r * Math.cos(t) * Math.cos(a), y + r * Math.cos(t) * Math.sin(a), z + r * Math.sin(t)]
      if (i > 0) p.tri(P(t0, a0), P(t0, a1), P(t1, a1))
      if (i < rings - 1) p.tri(P(t0, a0), P(t1, a1), P(t1, a0))
    }
  }
}

/** Check the budgets and write models/<id>.glb and, if given, models/<id>.detail.glb. */
export async function saveLods(id: string, name: string, low: Layer[], detail: Layer[] | null, extras: Record<string, unknown>, lowMax = 5000) {
  const out: [string, Layer[], number, number][] = [[`${id}.glb`, low, lowMax, 250 * 1024]]
  if (detail) out.push([`${id}.detail.glb`, detail, 40000, 1536 * 1024])
  for (const [file, layers, maxT, maxB] of out) {
    const used = layers.filter((l) => l.part.triangles > 0)
    let tris = used.reduce((s, l) => s + l.part.triangles, 0)
    tris += closeBacks(used, roomFor(tris, maxT, writeGlb(name, used, { license: 'CC0-1.0', ...extras }).length, maxB))
    if (tris > maxT) throw new Error(`${file}: ${tris} triangles, over ${maxT}`)
    if (used.length > 6) throw new Error(`${file}: ${used.length} materials`)
    const glb = writeGlb(name, used, { license: 'CC0-1.0', ...extras })
    if (glb.length > maxB) throw new Error(`${file}: ${glb.length} bytes, over ${maxB}`)
    await Bun.write(new URL(`../models/${file}`, import.meta.url), glb)
    console.log(`${file}: ${tris} triangles, ${glb.length} bytes (${used.map((l) => `${l.material.name} ${l.part.triangles}`).join(', ')})`)
  }
}

// ---------------------------------------------------------------------------
// Rathaus

const GW = 2.0 // the market, above the lowest ground under the outline (Hinter dem Rathaus)

// The front building.
const X0 = -21.1, XB = -15.2, Y0 = -21.0, Y1 = 11.3, YC = -4.85
const ARC = -17.4 // back wall of the arcade
// Bay centres (offsets from YC) and pilasters.
const BAYS = [13.4, 9.35, 5.23, 0, -5.23, -9.35, -13.4]
const PIL = [11.4, 7.31, -7.31, -11.4]
const COLS = [3.15, 2.29, -2.29, -3.15]
// The show wall and turrets.
const SX0 = -15.2, SX1 = -13.5, SXC = (SX0 + SX1) / 2
const TURRETS = [-3, -2, -1, 0, 1, 2, 3].map((k) => YC + k * 5.05)

function build(detail: boolean): Layer[] {
  const pink = new Part(), trim = new Part(), brick = new Part(), tile = new Part(), roof = new Part(), win = new Part()

  // Wall frames (CCW edges, so `out` points outside).
  const front: [XY, XY] = [[X0, Y1], [X0, Y0]] // west, s = Y1 - y
  const north: [XY, XY] = [[XB, Y1], [X0, Y1]] // s = XB - x
  const south: [XY, XY] = [[X0, Y0], [XB, Y0]] // s = x - X0
  const sF = (y: number) => Y1 - y

  // ------------------------------------------------------------ arcade
  const ARCH_HW = 1.55, ARCH_ZS = GW + 3.25, ZA = GW + 5.6
  {
    const open = BAYS.map((o) => ({ c: YC + o, hw: o === 0 ? 1.6 : ARCH_HW, zs: ARCH_ZS }))
    arcade(pink, (u, w, z) => [X0 + w, u, z], Y0, Y1, 0.8, 0, ZA, open, 8, false)
    // the ends: one arch each
    const endOpen = [{ c: (X0 + 0.8 + ARC) / 2, hw: 1.2, zs: ARCH_ZS }]
    arcade(pink, (u, w, z) => [u, Y1 - w, z], X0, XB, 0.8, 0, ZA, endOpen, 8, false)
    arcade(pink, (u, w, z) => [u, Y0 + w, z], X0, XB, 0.8, 0, ZA, endOpen, 8, false)
    // the north end wall's east end, past the show wall
    face(pink, [[XB, Y1 - 0.8, 0], [XB, Y1, 0], [XB, Y1, ZA], [XB, Y1 - 0.8, ZA]], [1, 0, 0])
    // inside: the Gothic brick wall at the back and the vault, seen dim
    face(brick, [[ARC, Y0, 0], [ARC, Y1, 0], [ARC, Y1, ZA], [ARC, Y0, ZA]], [-1, 0, 0])
    face(pink, [[X0 + 0.8, Y0, ZA - 0.05], [ARC, Y0, ZA - 0.05], [ARC, Y1, ZA - 0.05], [X0 + 0.8, Y1, ZA - 0.05]], [0, 0, -1])
    if (detail) {
      // doors and windows in the back wall, behind the arches
      for (const o of BAYS) rectOn(win, [ARC, Y1], [ARC, Y0], Y1 - (YC + o), o === 0 ? 0.9 : 0.6, GW + (o === 0 ? 0 : 1.0), GW + (o === 0 ? 2.6 : 3.2), 0.07)
    } else {
      rectOn(win, [ARC, Y1], [ARC, Y0], sF(YC), 0.9, GW, GW + 2.6, 0.07)
    }
    // white plinth and pier bands on the front
    for (const o of PIL) slabOn(trim, ...front, sF(YC + o) - 0.32, sF(YC + o) + 0.32, 0, ZA, 0.12)
    slabOn(trim, ...front, 0, 0.85, 0, ZA, 0.12)
    slabOn(trim, ...front, Y1 - Y0 - 0.85, Y1 - Y0, 0, ZA, 0.12)
    // the arches' white archivolts
    for (const o of BAYS) {
      const c = sF(YC + o), hw = o === 0 ? 1.6 : ARCH_HW
      const pts: XY[] = []
      for (let k = 0; k <= 8; k++) { const t = (k / 8) * Math.PI; pts.push([c + Math.cos(t) * (hw + 0.3), ARCH_ZS + Math.sin(t) * (hw + 0.3)]) }
      const inner: XY[] = []
      for (let k = 0; k <= 8; k++) { const t = (k / 8) * Math.PI; inner.push([c + Math.cos(t) * hw, ARCH_ZS + Math.sin(t) * hw]) }
      const { P, n, u } = along(...front)
      // their inner edge, back to the wall
      for (let k = 0; k < 8; k++) { const t = ((k + 0.5) / 8) * Math.PI; face(trim, [P(inner[k][0], inner[k][1], 0), P(inner[k + 1][0], inner[k + 1][1], 0), P(inner[k + 1][0], inner[k + 1][1], 0.06), P(inner[k][0], inner[k][1], 0.06)], [-u[0] * Math.cos(t), -u[1] * Math.cos(t), -Math.sin(t)]) }
      for (let k = 0; k < 8; k++) face(trim, [P(inner[k][0], inner[k][1], 0.06), P(pts[k][0], pts[k][1], 0.06), P(pts[k + 1][0], pts[k + 1][1], 0.06), P(inner[k + 1][0], inner[k + 1][1], 0.06)], [n[0], n[1], 0])
    }
    // arcade entablature, front and ends
    slabOn(trim, ...front, -0.3, Y1 - Y0 + 0.3, ZA, GW + 6.6, 0.3)
    slabOn(trim, ...north, 0, XB - X0, ZA, GW + 7.0, 0.3, 0, true, true)
    slabOn(trim, ...south, 0, XB - X0, ZA, GW + 7.0, 0.3, 0, true, true)
  }

  // ------------------------------------------------------------ upper storeys
  const ZE = GW + 14.1, ZC = GW + 15.6, ZT = GW + 16.6
  walls(pink, rect(X0, Y0, XB, Y1), ZA, ZT)
  // the attic's inner face and top, so the roof sits behind a parapet
  {
    const lip = 0.5
    face(pink, [[X0 + lip, Y1 - lip, ZT - 0.7], [X0 + lip, Y0 + lip, ZT - 0.7], [X0 + lip, Y0 + lip, ZT], [X0 + lip, Y1 - lip, ZT]], [1, 0, 0])
    face(trim, [[X0, Y0, ZT], [X0 + lip, Y0 + lip, ZT], [X0 + lip, Y1 - lip, ZT], [X0, Y1, ZT]], [0, 0, 1])
    face(trim, [[X0, Y1, ZT], [X0 + lip, Y1 - lip, ZT], [XB, Y1 - lip, ZT], [XB, Y1, ZT]], [0, 0, 1])
    face(trim, [[X0, Y0, ZT], [XB, Y0, ZT], [XB, Y0 + lip, ZT], [X0 + lip, Y0 + lip, ZT]], [0, 0, 1])
    face(pink, [[X0 + lip, Y1 - lip, ZT - 0.7], [X0 + lip, Y1 - lip, ZT], [XB, Y1 - lip, ZT], [XB, Y1 - lip, ZT - 0.7]], [0, -1, 0])
    face(pink, [[X0 + lip, Y0 + lip, ZT - 0.7], [XB, Y0 + lip, ZT - 0.7], [XB, Y0 + lip, ZT], [X0 + lip, Y0 + lip, ZT]], [0, 1, 0])
  }
  // main entablature and cornice, front and ends
  slabOn(trim, ...front, -0.3, Y1 - Y0 + 0.3, ZE, ZC - 0.4, 0.3)
  slabOn(trim, ...front, -0.6, Y1 - Y0 + 0.6, ZC - 0.4, ZC, 0.6)
  for (const e of [north, south]) {
    slabOn(trim, ...e, 0, XB - X0 + 0.3, ZE, ZC - 0.4, 0.3)
    slabOn(trim, ...e, 0, XB - X0 + 0.6, ZC - 0.4, ZC, 0.6)
  }
  // pilasters on the upper storeys
  for (const o of PIL) slabOn(trim, ...front, sF(YC + o) - 0.32, sF(YC + o) + 0.32, GW + 7.0, ZE, 0.22, 0, false, false)
  slabOn(trim, ...front, 0, 0.85, GW + 7.0, ZE, 0.22, 0, false, false)
  slabOn(trim, ...front, Y1 - Y0 - 0.85, Y1 - Y0, GW + 7.0, ZE, 0.22, 0, false, false)
  for (const e of [north, south]) {
    slabOn(trim, ...e, 0, 0.7, GW + 7.0, ZE, 0.22, 0, false, false)
    slabOn(trim, ...e, XB - X0 - 0.7, XB - X0, GW + 7.0, ZE, 0.22, 0, false, false)
  }
  // attic pilaster blocks
  for (const o of [...PIL, 15.6, -15.6, 3.6, -3.6]) slabOn(trim, ...front, sF(YC + o) - 0.32, sF(YC + o) + 0.32, ZC, ZT, 0.12, 0, true, false)
  // windows: two per bay on both storeys, white surrounds
  const winAt = (a: XY, b: XY, c: number, z0: number, z1: number) => {
    rectOn(trim, a, b, c, 0.5, z0 - 0.1, z1 + 0.1, 0.06)
    rectOn(win, a, b, c, 0.42, z0, z1, 0.12)
  }
  for (const o of BAYS) for (const d of [-0.72, 0.72]) for (const [z0, z1] of [[GW + 7.3, GW + 9.7], [GW + 11.6, GW + 13.3]]) winAt(...front, sF(YC + o) + d, z0, z1)
  for (const e of [north, south]) for (const c of [1.9, 4.2]) for (const [z0, z1] of [[GW + 7.3, GW + 9.7], [GW + 11.6, GW + 13.3]]) winAt(...e, c, z0, z1)
  // cartouches between the storeys and in the attic: white ornament on the pink field
  for (const o of BAYS) {
    const c = sF(YC + o)
    for (const [z0, z1, hw] of [[GW + 10.35, GW + 11.15, 1.0], [ZC + 0.25, ZT - 0.25, 0.95]]) {
      if (o === 0 && z0 > ZC) continue
      if (detail) {
        // a central shield and two scrolls
        rectOn(trim, ...front, c, 0.32, z0, z1, 0.07)
        for (const sg of [-1, 1]) {
          rectOn(trim, ...front, c + sg * 0.68, 0.28, z0 + 0.15, z1 - 0.15, 0.07)
          discOn(trim, ...front, c + sg * (hw - 0.05), (z0 + z1) / 2, 0.17, 0.07, 8)
        }
      } else rectOn(trim, ...front, c, hw, z0, z1, 0.07)
    }
  }
  for (const e of [north, south]) {
    rectOn(trim, ...e, 3.05, 1.6, GW + 10.3, GW + 11.2, 0.07)
    rectOn(trim, ...e, 3.05, 1.5, ZC + 0.2, ZT - 0.2, 0.07)
  }

  // ------------------------------------------------------------ the centre bay
  // Paired columns, a storey on the arcade and two storeys above, with the
  // entablature breaking forward over them; the balcony on top.
  {
    const XCOL = X0 - 0.6, seg = detail ? 12 : 8
    for (const o of COLS) {
      const y = YC + o
      const col = (z0: number, z1: number, r: number) => {
        const ring = ngon(XCOL, y, r, seg, 0)
        walls(trim, ring, z0, z1)
        if (detail) {
          // base and capital
          walls(trim, ngon(XCOL, y, r + 0.12, seg, 0), z0, z0 + 0.3); cap(trim, ngon(XCOL, y, r + 0.12, seg, 0), z0 + 0.3)
          walls(trim, ngon(XCOL, y, r + 0.14, seg, 0), z1 - 0.4, z1); cap(trim, ngon(XCOL, y, r + 0.14, seg, 0), z1 - 0.4, false)
        }
      }
      col(0, ZA, 0.34)
      col(GW + 7.0, ZE, 0.32)
    }
    // entablature blocks over the pairs and the balcony slab between
    for (const sgn of [1, -1]) {
      const y0 = YC + sgn * 2.0, y1 = YC + sgn * 3.55
      box(trim, X0 - 1.05, Math.min(y0, y1), X0, Math.max(y0, y1), ZA, GW + 7.0, true, true)
      box(trim, X0 - 1.05, Math.min(y0, y1), X0, Math.max(y0, y1), ZE, ZC - 0.4, false, true)
    }
    box(trim, X0 - 1.3, YC - 3.8, X0, YC + 3.8, ZC - 0.4, ZC, true, true)
    box(trim, X0 - 1.05, YC - 2.0, X0, YC + 2.0, ZE, ZC - 0.4, false, true)
    // balcony balustrade
    const BX0 = X0 - 1.2, BX1 = X0 - 0.2, by0 = YC - 2.6, by1 = YC + 2.6, bz0 = ZC, bz1 = ZC + 1.15
    if (detail) {
      box(trim, BX0, by0, BX0 + 0.35, by1, bz1 - 0.18, bz1, true, true)
      box(trim, BX0, by0, BX0 + 0.35, by1, bz0, bz0 + 0.15, true, false)
      for (let k = 0; k <= 16; k++) {
        const y = by0 + 0.15 + (k / 16) * (by1 - by0 - 0.3)
        const isPost = k % 4 === 0
        const h = isPost ? 0.16 : 0.07
        box(trim, BX0 + 0.17 - h, y - h, BX0 + 0.17 + h, y + h, bz0 + 0.15, bz1 - 0.18, false, false)
      }
      for (const y of [by0, by1]) box(trim, BX0, Math.min(y, y + (y === by0 ? 0.3 : -0.3)), BX1, Math.max(y, y + (y === by0 ? 0.3 : -0.3)), bz0, bz1, true, false)
      // the doors behind the balcony
      for (const d of [-0.95, 0.95]) rectOn(win, ...front, sF(YC) + d, 0.4, ZT + 0.1, ZT + 1.1, 0.06)
    } else {
      box(trim, BX0, by0, BX0 + 0.35, by1, bz0, bz1, true, false)
    }
  }

  // ------------------------------------------------------------ the clock gable
  {
    const W0 = 6.55, WS = 4.0, ZS0 = GW + 20.3, ZS1 = GW + 20.85, R = 2.2, ZR = GW + 20.4
    const c = sF(YC)
    // the sweeps: concave quarter curves, flat at the attic, upright at the shoulder
    const sweep = (sg: number) => Array.from({ length: 7 }, (_, k) => {
      const t = (k / 6) * Math.PI / 2
      return [c + sg * (W0 - (W0 - WS) * Math.sin(t)), ZT + (ZS0 - 0.4 - ZT) * (1 - Math.cos(t))] as XY
    })
    // the round head, a semicircle on the shoulders
    const head = Array.from({ length: 11 }, (_, k) => [c - R * Math.cos((k / 10) * Math.PI), ZR + R * Math.sin((k / 10) * Math.PI)] as XY)
    const ring: XY[] = [
      ...sweep(-1),
      [c - WS, ZS0], [c - R, ZS0],
      ...head,
      [c + R, ZS0], [c + WS, ZS0],
      ...sweep(1).reverse(),
    ]
    wallSlab(pink, ...front, ring, 0.8, -0.8)
    // white rim: the outline pushed out 0.25 (not along the base), set behind
    const area = ring.reduce((a, p, i) => { const q = ring[(i + 1) % ring.length]; return a + p[0] * q[1] - q[0] * p[1] }, 0)
    const sgn = area > 0 ? 1 : -1 // outward normal of edge (ds, dz) is sgn * (dz, -ds)
    const rim = ring.map((p, i) => {
      if (p[1] <= ZT + 1e-6) return [p[0], ZT - 0.1] as XY // below the pink slab's foot
      const r0 = ring[(i - 1 + ring.length) % ring.length], q = ring[(i + 1) % ring.length]
      const n1: XY = [sgn * (p[1] - r0[1]), -sgn * (p[0] - r0[0])], n2: XY = [sgn * (q[1] - p[1]), -sgn * (q[0] - p[0])]
      const l1 = Math.hypot(...n1) || 1, l2 = Math.hypot(...n2) || 1
      const nx = n1[0] / l1 + n2[0] / l2, nz = n1[1] / l1 + n2[1] / l2, l = Math.hypot(nx, nz) || 1
      return [p[0] + (nx / l) * 0.25, p[1] + (nz / l) * 0.25] as XY
    })
    wallSlab(trim, ...front, rim, 0.6, -0.7)
    // the ledges at the shoulders
    for (const sg of [-1, 1]) {
      const s0 = c + sg * (WS + 0.3), s1 = c + sg * (R - 0.05)
      slabOn(trim, ...front, Math.min(s0, s1), Math.max(s0, s1), ZS0 - 0.1, ZS1, 0.25, -0.9)
    }
    // the clock
    discOn(pink, ...front, c, GW + 20.2, 1.45, 0.06, detail ? 20 : 14)
    discOn(trim, ...front, c, GW + 20.2, 1.22, 0.13, detail ? 20 : 14)
    if (detail) {
      discOn(win, ...front, c, GW + 20.2, 0.08, 0.26, 6)
      const { P, n } = along(...front)
      const hand = (ang: number, L: number, w: number) => {
        const dx = Math.sin(ang), dz = Math.cos(ang)
        face(roof, [P(c - dz * w, GW + 20.2 + dx * w, 0.2), P(c + dz * w, GW + 20.2 - dx * w, 0.2), P(c + dx * L + dz * w, GW + 20.2 + dz * L - dx * w, 0.2), P(c + dx * L - dz * w, GW + 20.2 + dz * L + dx * w, 0.2)], [n[0], n[1], 0])
      }
      hand(-Math.PI / 2 + 0.05, 0.75, 0.06)
      hand(0.6, 1.0, 0.04)
      for (const sg of [-1, 1]) rectOn(trim, ...front, c + sg * 2.95, 0.1, ZT + 0.3, ZS0 - 0.5, 0.07)
      rectOn(trim, ...front, c, 1.85, ZS0 - 2.25, ZS0 - 2.1, 0.07)
    }
    // white pilaster strips either side of the clock
    for (const sg of [-1, 1]) for (const d of [2.45, 3.45]) rectOn(trim, ...front, c + sg * d, 0.14, ZT + 0.3, ZS0 - 0.4, 0.07)
    // the raised centre roof behind the gable
    roofX(roof, pink, X0 + 0.8, SX0, YC - 4.3, YC + 4.3, ZT + 1.0, GW + 21.6, 0.2, [false, false], 0.25)
    walls(pink, rect(X0 + 0.8, YC - 4.3, SX0, YC + 4.3), ZT - 0.5, ZT + 1.0)
  }

  // ------------------------------------------------------------ front building roof
  {
    const zf = ZT - 0.3, zb = GW + 17.5, xf = X0 + 0.5
    const run = SX0 - xf
    // north half: hipped at the north end (Bahnfrend 2019 (02))
    {
      const y0 = YC + 4.3, y1 = Y1 - 0.5
      face(roof, [[xf, y0, zf], [xf, y1, zf], [SX0, y1 - run, zb], [SX0, y0, zb]], [-(zb - zf), 0, run])
      face(roof, [[xf, y1, zf], [SX0, y1, zf], [SX0, y1 - run, zb]], [0, zb - zf, run])
    }
    // south half: a plain end wall
    {
      const y0 = Y0 + 0.5, y1 = YC - 4.3
      face(roof, [[xf, y0, zf], [xf, y1, zf], [SX0, y1, zb], [SX0, y0, zb]], [-(zb - zf), 0, run])
      face(pink, [[xf, y0, zf], [SX0, y0, zb], [SX0, y0, zf]], [0, -1, 0])
    }
  }

  // ------------------------------------------------------------ the show wall
  const ZW = GW + 21.0 // coping top
  const SY0 = Y0, SY1 = 11.1
  {
    box(brick, SX0, SY0, SX1, SY1, 0, ZW - 0.35, false, false)
    cap(brick, rect(SX0, SY0, SX1, SY1), ZW - 0.35)
    // dark glazed frieze and the coping, a little proud
    box(roof, SX0 - 0.1, SY0 - 0.07, SX1 + 0.1, SY1 + 0.07, GW + 20.1, GW + 20.65, false, true)
    box(roof, SX0 - 0.18, SY0 - 0.14, SX1 + 0.18, SY1 + 0.14, GW + 20.65, ZW, true, true)
    if (detail) {
      // the coping's teeth
      // (moved aside where a side would lie almost in a turret's face)
      const inTurret = (y: number) => TURRETS.some((t) => [-0.15, 0.15].some((e) => Math.abs(Math.abs(y + e - t) - 0.785) < 0.06))
      for (let y0 = SY0 + 0.3; y0 < SY1 - 0.2; y0 += 0.6) {
        let y = y0
        while (inTurret(y)) y += 0.05
        box(roof, SX0 - 0.1, y - 0.15, SX1 + 0.1, y + 0.15, ZW, ZW + 0.3, true, false)
      }
      // a row of small dark lozenges in the frieze
      for (let y = SY0 + 0.4; y < SY1 - 0.3; y += 0.8) for (const [a, b] of [[[SX0, SY1], [SX0, SY0]], [[SX1, SY0], [SX1, SY1]]] as [XY, XY][]) {
        const sg = a[1] > b[1] ? 1 : -1
        const s = sg > 0 ? SY1 - y : y - SY0
        flatOn(brick, a, b, [[s, GW + 20.0], [s + 0.25, GW + 20.25], [s, GW + 20.5], [s - 0.25, GW + 20.25]], 0.17)
      }
    }
    // blind pointed arches with round rosettes, two between each pair of turrets,
    // on the front and the back
    for (const [a, b] of [[[SX0, SY1], [SX0, SY0]]] as [XY, XY][]) {
      const sOf = (y: number) => SY1 - y
      for (let k = 0; k < 6; k++) for (const f of [0.25, 0.75]) {
        const y = TURRETS[k] + f * 5.05, c = sOf(y)
        const w = 1.12, zs = GW + 18.15, r = 1.55
        if (Math.abs(y - YC) < 2.6) continue // behind the clock gable
        flatOn(roof, a, b, pointedOutline(c, w, GW + 16.2, zs, r, detail ? 6 : 4), 0.06)
        flatOn(brick, a, b, pointedOutline(c, w - 0.2, GW + 16.2, zs, r - 0.22, detail ? 6 : 4), 0.12)
        discOn(win, a, b, c, GW + 18.25, 0.55, 0.18, detail ? 12 : 8)
        if (detail) {
          discOn(brick, a, b, c, GW + 18.25, 0.14, 0.24, 6)
          for (let q = 0; q < 6; q++) {
            const t = (q / 6) * Math.PI * 2
            const { P, n } = along(a, b)
            const z = GW + 18.25
            face(brick, [P(c + Math.cos(t) * 0.12 - Math.sin(t) * 0.04, z + Math.sin(t) * 0.12 + Math.cos(t) * 0.04, 0.24), P(c + Math.cos(t) * 0.12 + Math.sin(t) * 0.04, z + Math.sin(t) * 0.12 - Math.cos(t) * 0.04, 0.24), P(c + Math.cos(t) * 0.5 + Math.sin(t) * 0.04, z + Math.sin(t) * 0.5 - Math.cos(t) * 0.04, 0.24), P(c + Math.cos(t) * 0.5 - Math.sin(t) * 0.04, z + Math.sin(t) * 0.5 + Math.cos(t) * 0.04, 0.24)], [n[0], n[1], 0])
          }
        }
      }
    }
    // the turrets
    TURRETS.forEach((y, k) => {
      const centre = k === 3
      const r = 0.85, z1 = GW + (centre ? 24.4 : 23.9), tip = GW + (centre ? 28.6 : 27.4)
      octShaft(brick, SXC, y, r, GW + 15.5, z1 - 0.45)
      // corbelled ring under the spire, dark glazed
      walls(roof, ngon(SXC, y, r + 0.1, 8), z1 - 0.45, z1)
      cap(roof, ngon(SXC, y, r + 0.1, 8), z1 - 0.45, false)
      octSpire(roof, SXC, y, r + 0.1, z1, tip)
      if (detail) {
        // glazed bands and small lancets near the top
        for (const zb of [GW + 21.4, GW + 22.0]) walls(roof, ngon(SXC, y, r + 0.08, 8), zb, zb + 0.18)
        const ring = ngon(SXC, y, r, 8)
        for (let i = 0; i < 8; i++) {
          const pa = ring[i], pb = ring[(i + 1) % 8]
          const L = Math.hypot(pb[0] - pa[0], pb[1] - pa[1])
          flatOn(win, pa, pb, pointedOutline(L / 2, 0.14, z1 - 1.35, z1 - 0.85, 0.2, 2), 0.07)
        }
        bead(trim, SXC, y, tip + 0.15, 0.2, 6)
        box(roof, SXC - 0.03, y - 0.03, SXC + 0.03, y + 0.03, tip, tip + 0.9, true, false)
        face(trim, [[SXC, y + 0.03, tip + 0.55], [SXC, y + 0.45, tip + 0.55], [SXC, y + 0.45, tip + 0.85], [SXC, y + 0.03, tip + 0.85]], [-1, 0, 0])
        face(trim, [[SXC, y + 0.03, tip + 0.55], [SXC, y + 0.03, tip + 0.85], [SXC, y + 0.45, tip + 0.85], [SXC, y + 0.45, tip + 0.55]], [1, 0, 0])
      } else {
        bead(trim, SXC, y, tip + 0.15, 0.22, 4)
      }
    })
  }

  // ------------------------------------------------------------ the Gothic houses
  {
    // H1 (north) and H2 (middle): eaves z 16, ridges z 22; H3 (south) lower.
    const houses: [number, number, number, number, number][] = [
      [-0.4, 10.9, 25.6, 16.0, 22.0],
      [-12.4, -0.4, 28.0, 16.0, 21.6],
      [-21.0, -12.4, 8.5, 15.5, 17.4],
    ]
    for (const [y0, y1, x1, eave, ridge] of houses) {
      walls(brick, rect(SX1, y0, x1, y1), 0, eave)
      roofX(tile, brick, SX1, x1, y0, y1, eave, ridge, 0.4, [false, true], 0.25)
    }
    // windows: east gables and the exposed long sides, two rows (estimated)
    const rows: [number, number][] = [[4.2, 6.6], [9.0, 11.6]]
    for (const [y0, y1, x1] of houses.slice(0, 2)) {
      const e: [XY, XY] = [[x1, y0], [x1, y1]]
      for (const c of [2.2, 4.6, 6.9, 9.2].filter((c) => c < y1 - y0 - 1.2)) for (const [z0, z1] of rows) rectOn(win, ...e, c + (y1 - y0 - 9.8 > 0 ? 0.6 : 0), 0.55, z0, z1, 0.07)
      rectOn(win, ...e, (y1 - y0) / 2, 0.45, 13.5, 15.2, 0.07)
    }
    // H1's north side east of the north wing, H2's south side on the courtyard
    for (let x = 4.5; x < 24; x += 3.4) {
      for (const [z0, z1] of rows) {
        rectOn(win, [25.6, 10.9], [SX1, 10.9], 25.6 - x, 0.6, z0, z1, 0.07)
        if (x > 9.5) rectOn(win, [SX1, -12.4], [28.0, -12.4], x - SX1, 0.6, z0, z1, 0.07)
      }
    }
  }

  // ------------------------------------------------------------ the north wing
  {
    const NX0 = -13.6, NX1 = 2.0, NY0 = 10.9, NY1 = 55.4
    walls(trim, rect(NX0, NY0, NX1, NY1), 0, GW + 13.5)
    roofY(roof, trim, NX0, NX1, NY0, NY1, GW + 13.5, GW + 20.3, 0.3, [true, true], 0.25)
    // the passage through to the courtyard, at the south end
    face(win, [[NX0 - 0.07, 11.4, GW], [NX0 - 0.07, 11.4, GW + 3.2], [NX0 - 0.07, 14.9, GW + 3.2], [NX0 - 0.07, 14.9, GW]], [-1, 0, 0])
    const fr: [XY, XY] = [[NX0, NY1], [NX0, NY0]], bk: [XY, XY] = [[NX1, NY0], [NX1, NY1]]
    // ground floor shop glazing, three floors of windows in pairs (Bahnfrend, Rogowski)
    for (let k = 0; k < 9; k++) {
      const s = 2.6 + k * 4.75
      if (s > NY1 - NY0 - 2) break
      rectOn(win, ...fr, s + 2.0, 1.7, GW + 0.3, GW + 3.4, 0.07)
      for (const [z0, z1] of [[GW + 4.6, GW + 7.4], [GW + 8.4, GW + 11.2]]) for (const d of [1.1, 2.9]) {
        rectOn(win, ...fr, s + d, 0.7, z0, z1, 0.07)
        rectOn(win, ...bk, NY1 - NY0 - (s + d), 0.7, z0 - 0.5, z1 - 0.5, 0.07)
      }
      rectOn(win, ...bk, NY1 - NY0 - (s + 2.0), 1.6, 1.5, 3.4, 0.07)
    }
    // white band at the eaves
    slabOn(trim, ...fr, -0.27, NY1 - NY0, GW + 12.9, GW + 13.5, 0.2)
    // the north block (standing in the 2024 orthophoto; OSM's construction site "Haus C" overlaps it)
    parapetBlock(trim, roof, rect(-10.6, 55.4, 0.3, 62.1), GW + 18.5, 0.4)
    box(trim, -12.2, 57.6, -10.6, 60.4, 0, GW + 3.0)
    for (const [a, b] of [[[0.3, 62.1], [-10.6, 62.1]], [[-10.6, 62.1], [-10.6, 55.4]], [[0.3, 55.4], [0.3, 62.1]]] as [XY, XY][]) {
      const L = Math.hypot(b[0] - a[0], b[1] - a[1])
      for (let s = 1.6; s < L - 1; s += 2.6) for (const z of [GW + 1.0, GW + 5.0, GW + 9.0, GW + 13.0]) rectOn(win, a, b, s, 0.6, z, z + 2.2, 0.07)
    }
  }

  // ------------------------------------------------------------ the white south and east wings
  {
    // SA: on the market, front parapet raised in the middle (night photo, Rogowski)
    walls(trim, rect(-14.2, -33.0, -4.5, -21.0), 0, GW + 15.5)
    roofX(tile, trim, -14.2, -4.5, -33.0, -21.0, GW + 15.5, GW + 19.0, 0.3, [false, true], 0.25)
    const sa: [XY, XY] = [[-14.2, -21.0], [-14.2, -33.0]]
    wallSlab(trim, ...sa, [[0, GW + 15.5], [12, GW + 15.5], [12, GW + 17.8], [9.4, GW + 17.8], [9.4, GW + 20.5], [2.6, GW + 20.5], [2.6, GW + 17.8], [0, GW + 17.8]], 0.5, -0.5)
    for (const c of [3.4, 6.0, 8.6]) {
      for (const z of [GW + 4.4, GW + 8.2, GW + 12.0]) rectOn(win, ...sa, c, 0.6, z, z + 2.0, 0.07)
      rectOn(win, ...sa, c, 0.5, GW + 0.9, GW + 2.9, 0.07)
    }
    rectOn(win, ...sa, 6.0, 0.4, GW + 16.0, GW + 17.2, 0.07)
    rectOn(trim, ...sa, 10.6, 1.0, GW, GW + 3.4, 0.1)
    rectOn(roof, ...sa, 10.6, 0.7, GW, GW + 2.8, 0.17)
    // SB: south of it, gabled east-west, its gable on the market
    walls(trim, rect(-14.2, -41.5, 1.5, -33.0), 0, GW + 14.0)
    roofX(tile, trim, -14.2, 1.5, -41.5, -33.0, GW + 14.0, GW + 19.7, 0.3, [true, true], 0.25)
    const sb: [XY, XY] = [[-14.2, -33.0], [-14.2, -41.5]]
    for (const c of [1.6, 4.25, 6.9]) for (const z of [GW + 1.0, GW + 4.6, GW + 8.2, GW + 11.6]) rectOn(win, ...sb, c, 0.55, z, z + 2.0, 0.07)
    rectOn(win, ...sb, 4.25, 0.5, GW + 15.0, GW + 16.6, 0.07)
    // SC: the east wing on the south street
    {
      // following the outline's slanting south side; ridge east-west (surface model)
      const q: XY[] = [[1.3, -41.5], [24.9, -44.0], [25.3, -31.8], [1.5, -31.8]]
      const ze = GW + 12.5, zr = GW + 15.5
      walls(trim, q, 0, ze)
      const r0: V3 = [1.4, -37.0, zr], r1: V3 = [25.1, -38.0, zr]
      face(tile, [[q[0][0], q[0][1], ze], [q[1][0], q[1][1], ze], r1, r0], [0, -1, 1.5])
      face(tile, [[q[2][0], q[2][1], ze], [q[3][0], q[3][1], ze], r0, r1], [0, 1, 1.5])
      face(trim, [[q[1][0], q[1][1], ze], [q[2][0], q[2][1], ze], r1], [1, 0, 0])
      face(trim, [[q[3][0], q[3][1], ze], [q[0][0], q[0][1], ze], r0], [-1, 0, 0])
    }
    box(trim, 25.3, -34.4, 30.6, -31.7, 0, GW + 10.0)
    for (const [a, b] of [[[1.3, -41.5], [24.9, -44.0]], [[25.3, -31.8], [8.5, -31.8]]] as [XY, XY][]) {
      const L = Math.hypot(b[0] - a[0], b[1] - a[1])
      for (let s = 1.8; s < L - 1; s += 3.0) for (const z of [GW + 1.0, GW + 4.8, GW + 8.6]) rectOn(win, a, b, s, 0.6, z, z + 2.0, 0.07)
    }
    // the courtyard blocks
    box(trim, -4.5, -27.6, 10.4, -21.0, 0, GW + 12.8)
    box(trim, -4.9, -34.5, 8.5, -27.6, 0, GW + 6.0)
    for (const [a, b] of [[[10.4, -27.6], [10.4, -21.0]], [[-4.5, -27.6], [10.4, -27.6]]] as [XY, XY][]) {
      const L = Math.hypot(b[0] - a[0], b[1] - a[1])
      for (let s = 1.5; s < L - 1; s += 2.8) for (const z of [GW + 7.0, GW + 10.4]) rectOn(win, a, b, s, 0.55, z, z + 1.8, 0.07)
    }
  }

  const flood = (p: V3, n: V3) => (p[0] < -12.8 && p[1] > -21.5 && p[1] < 11.8 ? (n[2] > 0.7 ? 0.35 : 0.9) : 0)
  return [
    { part: pink, material: { ...finish('rathaus-pink', 0xe38a78), floodlight: flood } },
    { part: trim, material: { ...finish('rathaus-white', 0xf3eee6), floodlight: flood } },
    { part: brick, material: { ...finish('rathaus-brick', 0x9a5646), floodlight: flood } },
    { part: tile, material: finish('rathaus-tile', 0xc06a4e) },
    { part: roof, material: { ...finish('rathaus-slate', 0x7b6e68), floodlight: flood } },
    { part: win, material: { ...PALETTE.window } },
  ]
}

if (import.meta.main) {
  await saveLods('rostock-rathaus', 'Rathaus', build(false), build(true), {
    frame: 'Y up, -Z north, +X east; metres; ground anchor',
    anchor: [54.088663, 12.141085],
    bearing: 354.1,
  }, 6500)
}
