/**
 * Heiligen-Geist-Kirche, Margaretenstraße 8, Kröpeliner-Tor-Vorstadt,
 * Rostock: original procedural geometry, CC0-1.0, no textures.
 * bun generators/rostock-heiligen-geist-kirche.ts
 *
 * Writes two levels of detail in the same frame:
 * - models/rostock-heiligen-geist-kirche.glb, the low model;
 * - models/rostock-heiligen-geist-kirche.detail.glb, drawn from zoom 17:
 *   the great windows' lights one by one, the belfry louvres, the clock's
 *   hands and ring, the gablets round the spire's foot, the porch gablets'
 *   twin lancets and the pinnacles between them, the nave's and chapels'
 *   windows per light, the dentil frieze under the chapels' roofs, the
 *   ribs of the white gable panels, the vane ball on the spire.
 *
 * Map frame: x along the nave (east-south-east), y across it, z up,
 * metres; bearing 14 (the outline's walls run 14 / 104 degrees). Anchor =
 * the OSM outline's centroid, lng 12.116824, lat 54.088584. The tower and
 * its porch face west-north-west onto Margaretenplatz.
 *
 * One building: the Lutheran church of the Holy Spirit, 1905-08 by Johannes
 * Vollmer, neo-Gothic in red brick on a Swedish granite base with glazed
 * brick ornament; a Latin cross with a west tower carrying a tall copper
 * spire between four copper corner spirelets.
 *
 * Identity, in order: the square west tower rising out of a stepped west
 * front, with paired belfry openings in two stages, a clock and a pale
 * frieze under the copper spire; the four green corner spirelets and the
 * tall green needle; the porch of three pointed arches across the front
 * under a row of small gablets with white twin lancets; the steep dark
 * roofs of nave and transept meeting at one ridge height; the big transept
 * and east gables with great pointed windows and white panelled triangles
 * high up, with brick piers at their shoulders; the low polygonal chapels
 * either side of the nave's west end and the low east annexes and apse.
 *
 * Evidence
 *  - OSM (© OpenStreetMap contributors, ODbL): outline way/33811469
 *    (Heiligen-Geist-Kirche, building=church, height 23.6, wikidata
 *    Q1595116) and its building:parts 231866743-751, 759, 762-765, 771-775,
 *    777-780 (the plan of nave, transept, east annexes, apse, chapels,
 *    tower, porch and the spirelets). Their heights (13 m nave, 16-25 m
 *    tower and spire) are far below the surface model and the photos and
 *    are not used.
 *  - Surface model and bare earth, 1 m: © GeoBasis-DE/M-V 2024, DOM1 (WCS
 *    https://www.geodaten-mv.de/dienste/dom_wcs) and DGM (WCS
 *    https://www.geodaten-mv.de/dienste/dgm_wcs), read in this frame; z = 0
 *    is the ground at the porch (DGM 0.6 over the box's lowest cell), the
 *    ground rising 2.2 m to the apse. Nave and transept ridges 26.0 at one
 *    height, the nave's running east to x 13; eaves about 13.8 (slopes near
 *    60 degrees); tower about 8 by 8.4 m (x -18..-10, y -3.9..4.5), its walls' top about
 *    36.5 with the spirelets' cells to 38; spire cells 44 at 2 m and 51 at
 *    1 m off its axis and 57.2 in the cell over the tip: the 1 m cells
 *    catch only part of a needle, so the DOM under-reads it (about 62 m is
 *    a lower bound). The tip is put at the published 70 m (de.wikipedia,
 *    tower 70 m), the kink kept at 44; west front steps 16.5 and
 *    19.0; porch 10.5-12.6 (gablets); east annexes 9-11; chapels 10-13.
 *  - Orthophoto: © GeoBasis-DE/M-V 2024, 20 cm DOP (WMS
 *    https://www.geodaten-mv.de/dienste/adv_dop): the cross plan, the dark
 *    roofs, the green spire and spirelets.
 *  - Photos (licences checked on Commons, extmetadata LicenseShortName):
 *    Rimshot, "Heiligen-Geist-Kirche Rostock Panorama Westseite.png",
 *      "... Suedseite.png", "... Ostseite.png", CC BY-SA 3.0,
 *      https://commons.wikimedia.org/wiki/File:Heiligen-Geist-Kirche_Rostock_Panorama_Westseite.png,
 *      https://commons.wikimedia.org/wiki/File:Heiligen-Geist-Kirche_Rostock_Panorama_Suedseite.png,
 *      https://commons.wikimedia.org/wiki/File:Heiligen-Geist-Kirche_Rostock_Panorama_Ostseite.png
 *      (the west front, porch and tower; the south transept gable; the east
 *      gable and annexes);
 *    Frau Grassert, "Heiligengeistkirche.JPG" and "Heiligengeistkirche2.JPG",
 *      CC BY-SA 3.0,
 *      https://commons.wikimedia.org/wiki/File:Heiligengeistkirche.JPG,
 *      https://commons.wikimedia.org/wiki/File:Heiligengeistkirche2.JPG
 *      (the tower's stages);
 *    Ch. Pagenkopf, "HeiligenGeistKirche.jpg", CC BY-SA 3.0,
 *      https://commons.wikimedia.org/wiki/File:HeiligenGeistKirche.jpg
 *      (from the south-west: tower against the roofs);
 *    Grand-Duc, "Rostock Margaretenplatz - Heiligengeistkirche.jpg", CC BY-SA
 *      3.0 de, https://commons.wikimedia.org/wiki/File:Rostock_Margaretenplatz_-_Heiligengeistkirche.jpg.
 *  - Look-only (Free Art Licence, not on the evidence list): A.Savin,
 *    "Rostock asv2018-05 img57 HolySpiritChurch.jpg", FAL 1.3,
 *    https://commons.wikimedia.org/wiki/File:Rostock_asv2018-05_img57_HolySpiritChurch.jpg.
 *    Looked at for the west front; every stage it shows is also in
 *    Rimshot's west panorama and Grassert's tower photos, which the model
 *    follows, with heights from the surface model.
 *  - Published: 1905-08, architect Johannes Vollmer, cross plan, tower 70 m,
 *    granite foundations, brick with glazed ornament
 *    (de.wikipedia.org/wiki/Heiligen-Geist-Kirche_(Rostock)).
 *
 * Estimated: the north transept gable (taken as the south's mirror; no
 * licensed photo shows it square on), the nave's side windows, the
 * chapels' windows, the east annexes' roofs (photos show them only in
 * part, half hidden by trees), the spire's kink height (from the photos'
 * proportions).
 *
 * Doubts: the photos' vertical scale disagrees with the surface model by
 * up to 20 % on the tower (perspective); heights follow the surface model,
 * the photos give proportions between stages. The spire tip (70 m) is the
 * published figure, above what the DOM's 1 m cells read.
 */
import { Part, type V3, type MaterialSpec } from './mesh'
import { PALETTE, finish } from './palette'
import { cap, rect, walls, type XY } from './chi-aon-center'
import { along, archOn, discOn, face, rectOn } from './phl-independence-hall'
import { wallSlab } from './amsterdam-westerkerk'
import { saveLods, slabOn as slabOn0, bead } from './rostock-rathaus'

// ---------------------------------------------------------------- closed kit
// Local versions of the Rostock kit's slab and roof helpers that close every
// block: slabs get their back face, roofs a real eave (underside parallel to
// the slope, 0.25 below it, and a fascia) instead of a soffit in the roof's
// own plane, which showed from above as a face seen from behind.

/** slabOn with its back face too, so a block standing free of its wall is closed. */
function slabOn(p: Part, a: XY, b: XY, s0: number, s1: number, z0: number, z1: number, d1: number, d0 = 0, top = true, bottom = true) {
  slabOn0(p, a, b, s0, s1, z0, z1, d1, d0, top, bottom)
  const { P, n } = along(a, b)
  face(p, [P(s0, z0, d0), P(s1, z0, d0), P(s1, z1, d0), P(s0, z1, d0)], [-n[0], -n[1], 0])
}

const ROOF_T = 0.25

/** A gabled roof slab with its ridge along x (as the kit's roofX), eaves closed. */
function roofX(roof: Part, wall: Part | null, x0: number, x1: number, y0: number, y1: number, eave: number, ridge: number, o = 0.4, gables: [boolean, boolean] = [true, true]) {
  const ym = (y0 + y1) / 2, k = (ridge - eave) / ((y1 - y0) / 2)
  const ze = eave - o * k, t = ROOF_T, xa = x0 - o * 0.5, xb = x1 + o * 0.5
  face(roof, [[xa, y0 - o, ze], [xb, y0 - o, ze], [xb, ym, ridge], [xa, ym, ridge]], [0, -1, 1 / k])
  face(roof, [[xb, y1 + o, ze], [xa, y1 + o, ze], [xa, ym, ridge], [xb, ym, ridge]], [0, 1, 1 / k])
  for (const [ye, yw] of [[y0 - o, y0], [y1 + o, y1]]) {
    const sg = Math.sign(ye - ym)
    // underside from the eave's edge back to the wall, and the fascia
    face(roof, [[xa, ye, ze - t], [xb, ye, ze - t], [xb, yw, eave - t], [xa, yw, eave - t]], [0, -sg * k, -1])
    face(roof, [[xa, ye, ze - t], [xb, ye, ze - t], [xb, ye, ze], [xa, ye, ze]], [0, sg, 0])
  }
  if (wall) {
    if (gables[0]) face(wall, [[x0, y0, eave], [x0, ym, ridge], [x0, y1, eave]], [-1, 0, 0])
    if (gables[1]) face(wall, [[x1, y0, eave], [x1, y1, eave], [x1, ym, ridge]], [1, 0, 0])
  }
  for (const x of [xa, xb]) {
    const s = x < (x0 + x1) / 2 ? -1 : 1
    face(roof, [[x, y0 - o, ze - t], [x, ym, ridge - t], [x, ym, ridge], [x, y0 - o, ze]], [s, 0, 0])
    face(roof, [[x, ym, ridge - t], [x, y1 + o, ze - t], [x, y1 + o, ze], [x, ym, ridge]], [s, 0, 0])
  }
}

/** The same with its ridge along y. */
function roofY(roof: Part, wall: Part | null, x0: number, x1: number, y0: number, y1: number, eave: number, ridge: number, o = 0.4, gables: [boolean, boolean] = [true, true]) {
  const xm = (x0 + x1) / 2, k = (ridge - eave) / ((x1 - x0) / 2)
  const ze = eave - o * k, t = ROOF_T, ya = y0 - o * 0.5, yb = y1 + o * 0.5
  face(roof, [[x0 - o, yb, ze], [x0 - o, ya, ze], [xm, ya, ridge], [xm, yb, ridge]], [-1, 0, 1 / k])
  face(roof, [[x1 + o, ya, ze], [x1 + o, yb, ze], [xm, yb, ridge], [xm, ya, ridge]], [1, 0, 1 / k])
  for (const [xe, xw] of [[x0 - o, x0], [x1 + o, x1]]) {
    const sg = Math.sign(xe - xm)
    face(roof, [[xe, ya, ze - t], [xe, yb, ze - t], [xw, yb, eave - t], [xw, ya, eave - t]], [-sg * k, 0, -1])
    face(roof, [[xe, ya, ze - t], [xe, yb, ze - t], [xe, yb, ze], [xe, ya, ze]], [sg, 0, 0])
  }
  if (wall) {
    if (gables[0]) face(wall, [[x0, y0, eave], [x1, y0, eave], [xm, y0, ridge]], [0, -1, 0])
    if (gables[1]) face(wall, [[x1, y1, eave], [x0, y1, eave], [xm, y1, ridge]], [0, 1, 0])
  }
  for (const y of [ya, yb]) {
    const s = y < (y0 + y1) / 2 ? -1 : 1
    face(roof, [[x0 - o, y, ze - t], [xm, y, ridge - t], [xm, y, ridge], [x0 - o, y, ze]], [0, s, 0])
    face(roof, [[xm, y, ridge - t], [x1 + o, y, ze - t], [x1 + o, y, ze], [xm, y, ridge]], [0, s, 0])
  }
}

type Layer = { part: Part; material: MaterialSpec }
type Seg = [XY, XY]

// ---- plan (OSM parts, in this frame)
const NX0 = -18, NX1 = 13, NY0 = -6.9, NY1 = 7.7 // nave
const TX0 = -7.8, TX1 = 8.9, TY0 = -13, TY1 = 12.9 // transept
const EAVE = 13.8, RIDGE = 26.0
const TW0 = -18, TW1 = -10.0, TS0 = -3.9, TS1 = 4.5 // tower
const TCX = (TW0 + TW1) / 2, TCY = (TS0 + TS1) / 2
const T_TOP = 36.5, SP_KINK = 44, SP_TIP = 70
const PX0 = -21.9 // porch front
const NC = (NY0 + NY1) / 2 // nave axis

// ---- helpers

/** Right half of a pointed arch (springing at c+w, zs; apex at c, zs + r). */
function ptArc(c: number, w: number, zs: number, r: number, seg: number): XY[] {
  const R = (w * w + r * r) / (2 * w), xc = c + w - R
  const a1 = Math.acos((c - xc) / R)
  return Array.from({ length: seg + 1 }, (_, k) => [xc + R * Math.cos((k / seg) * a1), zs + R * Math.sin((k / seg) * a1)] as XY)
}

/** A flat pointed panel on wall s, from z0 to springing zs and apex zs + r. */
function pointed(p: Part, s: Seg, c: number, w: number, z0: number, zs: number, r: number, out: number, seg = 5) {
  const { P, n } = along(s[0], s[1])
  const N: V3 = [n[0], n[1], 0]
  if (zs > z0) face(p, [P(c - w, z0, out), P(c + w, z0, out), P(c + w, zs, out), P(c - w, zs, out)], N)
  const arc = ptArc(c, w, zs, r, seg)
  face(p, [...arc, ...arc.slice(0, -1).reverse().map(([a, z]) => [2 * c - a, z] as XY)].map(([a, z]) => P(a, z, out)), N)
}

/** Mullion bars in a pointed window: n lights. */
function bars(p: Part, s: Seg, c: number, w: number, z0: number, zs: number, r: number, n: number, out: number) {
  for (let i = 1; i < n; i++) {
    const a = c - w + (2 * w * i) / n
    // height of the arch at a
    const R = (w * w + r * r) / (2 * w)
    const d = Math.abs(a - c), top = zs + Math.sqrt(Math.max(0, R * R - (d + R - w) ** 2)) - 0.25
    rectOn(p, s[0], s[1], a, 0.09, z0, Math.min(top, zs + r - 0.3), out)
  }
}

/** A box ring's four faces as segments (CCW: S, E, N, W). */
function sides(x0: number, y0: number, x1: number, y1: number): { S: Seg; E: Seg; N: Seg; W: Seg } {
  return { S: [[x0, y0], [x1, y0]], E: [[x1, y0], [x1, y1]], N: [[x1, y1], [x0, y1]], W: [[x0, y1], [x0, y0]] }
}

/** An octagon ring about (cx, cy) of circumradius r. */
const oct = (cx: number, cy: number, r: number, a0 = Math.PI / 8): XY[] => Array.from({ length: 8 }, (_, i) => [cx + r * Math.cos(a0 + (i * Math.PI) / 4), cy + r * Math.sin(a0 + (i * Math.PI) / 4)] as XY)

/** A pyramid/spire over a ring from z0 to a point at z1. */
function spike(p: Part, ring: XY[], cx: number, cy: number, z0: number, z1: number) {
  for (let i = 0; i < ring.length; i++) {
    const a = ring[i], b = ring[(i + 1) % ring.length]
    p.tri([a[0], a[1], z0], [b[0], b[1], z0], [cx, cy, z1])
  }
}

/** A frustum between two rings of the same count. */
function frustum(p: Part, r0: XY[], z0: number, r1: XY[], z1: number) {
  walls(p, r0, z0, z1, r1)
}

/** A gable wall slab (triangle on a rectangle) on wall a→b, with corner piers standing above the eave. */
function gableWall(brick: Part, s: Seg, eave: number, ridge: number, t = 0.5, piers = true, mid = false) {
  const { L } = along(s[0], s[1])
  wallSlab(brick, s[0], s[1], [[0, 0], [L, 0], [L, eave + 0.3], [L / 2, ridge + 0.4], [0, eave + 0.3]], t, -t)
  if (piers) for (const [a, b] of [[0, 1.1], [L - 1.1, L]]) slabOn(brick, s[0], s[1], a, b, eave - 1, eave + 2.6, 0.35, -0.6)
  // stepped pinnacle piers up the verges, as on the east gable
  if (mid) for (const f of [0.27, 0.73]) {
    const c = L * f, z = eave + (ridge - eave) * (1 - Math.abs(c - L / 2) / (L / 2))
    slabOn(brick, s[0], s[1], c - 0.5, c + 0.5, z - 1.5, z + 2.4, 0.3, -0.6)
  }
}

/** A gable's white panelled triangle with brick ribs between the panels. */
function whiteTriangle(white: Part, brick: Part, s: Seg, eave: number, ridge: number, z0: number, n: number, detail: boolean) {
  const { L } = along(s[0], s[1])
  const c = L / 2, hw0 = ((ridge - z0) / (ridge - eave)) * (L / 2) - 1.0
  const top = ridge - 1.2
  const hwAt = (z: number) => ((top - z) / (top - z0)) * hw0
  // panels: n strips, each clipped to the triangle
  const w = (2 * hw0) / n
  for (let i = 0; i < n; i++) {
    const a = c - hw0 + i * w + 0.18, b = c - hw0 + (i + 1) * w - 0.18
    const m = (a + b) / 2, d = Math.abs(m - c)
    const zt = top - (d / hw0) * (top - z0) - 0.2
    if (zt < z0 + 0.8) continue
    const { P, n: nn } = along(s[0], s[1])
    const za = top - (Math.abs(a - c) / hw0) * (top - z0), zb = top - (Math.abs(b - c) / hw0) * (top - z0)
    face(white, [P(a, z0, 0.18), P(b, z0, 0.18), P(b, Math.min(za, zb, zt + 0.4) > zt ? zt : Math.min(zb, za), 0.18), P(a, Math.min(za, zb) > zt ? zt : Math.min(za, zb), 0.18)], [nn[0], nn[1], 0])
    if (detail) {
      // a brick cross-rib at mid height and a dark window slit
      rectOn(brick, s[0], s[1], m, (b - a) / 2, z0 + (zt - z0) * 0.5, z0 + (zt - z0) * 0.5 + 0.22, 0.2)
    }
  }
  void hwAt
}

// ---- the model

function build(detail: boolean): Layer[] {
  const brick = new Part(), roof = new Part(), cu = new Part(), dark = new Part(), win = new Part(), white = new Part()

  // ---------------------------------------------------------------- nave and transept
  walls(brick, rect(NX0, NY0, NX1, NY1), 0, EAVE)
  walls(brick, rect(TX0, TY0, TX1, TY1), 0, EAVE)
  roofX(roof, brick, NX0, NX1, NY0, NY1, EAVE, RIDGE, 0.4, [true, false])
  roofY(roof, null, TX0, TX1, TY0, TY1, EAVE, RIDGE, 0.4, [false, false])
  // granite plinth
  for (const r of [rect(NX0, NY0, NX1, NY1), rect(TX0, TY0, TX1, TY1)]) {
    const g = r.map(([x, y]) => [x + Math.sign(x - (r[0][0] + r[2][0]) / 2) * 0.12, y + Math.sign(y - (r[0][1] + r[2][1]) / 2) * 0.12] as XY)
    walls(dark, g, 0, 1.4)
  }

  // the transept gables (south, north) and the east gable
  const TS = sides(TX0, TY0, TX1, TY1), NS = sides(NX0, NY0, NX1, NY1)
  for (const g of [TS.S, TS.N]) {
    gableWall(brick, g, EAVE, RIDGE)
    const { L } = along(g[0], g[1]), c = L / 2
    whiteTriangle(white, brick, g, EAVE, RIDGE, 18.2, 5, detail)
    // the great window, six lights, on a tiled sill
    const w = 2.8, zs = 12.0, r = 3.6, z0 = 4.6
    pointed(brick, g, c, w + 0.35, z0 - 0.3, zs, r + 0.35, 0.08, detail ? 8 : 5)
    pointed(win, g, c, w, z0, zs, r, 0.12, detail ? 8 : 5)
    bars(white, g, c, w, z0, zs, r, 6, 0.15)
    if (detail) for (const z of [7.4, 10.0]) rectOn(white, g[0], g[1], c, w, z, z + 0.12, 0.14)
    slabOn(roof, g[0], g[1], c - w - 0.3, c + w + 0.3, z0 - 1.0, z0 - 0.3, 0.45)
    // two low triple windows under it, round oculi high on the shoulders
    for (const d of [-4.2, 4.2]) {
      archOn(win, g[0], g[1], c + d, 1.25, 1.7, 3.2, 0.06, detail ? 8 : 5)
      if (detail) for (const e of [-0.42, 0.42]) rectOn(brick, g[0], g[1], c + d + e, 0.08, 1.7, 4.1, 0.11)
    }
    for (const d of [-6.4, 6.4]) discOn(white, g[0], g[1], c + d, 15.8, 0.42, 0.08, 10)
  }
  {
    const g = NS.E
    gableWall(brick, g, EAVE, RIDGE, 0.5, true, true)
    const { L } = along(g[0], g[1]), c = L / 2
    whiteTriangle(white, brick, g, EAVE, RIDGE, 18.2, 4, detail)
    const w = 2.2, zs = 11.6, r = 3.0, z0 = 8.2
    pointed(brick, g, c, w + 0.3, z0 - 0.3, zs, r + 0.3, 0.08, 5)
    pointed(win, g, c, w, z0, zs, r, 0.12, detail ? 8 : 5)
    bars(white, g, c, w, z0, zs, r, 4, 0.15)
  }

  // nave side walls west of the transept: tall lancet pairs over the chapels
  for (const s of [NS.S, NS.N]) {
    const { L } = along(s[0], s[1])
    for (const x of [-15.6, -13.2]) {
      const sa = s === NS.S ? x - NX0 : L - (x - NX0)
      for (const d of [-0.45, 0.45]) pointed(win, s, sa + d, 0.35, 8.0, 11.2, 0.8, 0.06, 3)
    }
  }
  // transept west and east faces: paired windows over the chapels / annexes
  for (const s of [sides(TX0, TY0, TX1, TY1).W, sides(TX0, TY0, TX1, TY1).E]) {
    const { L } = along(s[0], s[1])
    for (const sa of [2.4, L - 2.4]) for (const d of [-0.5, 0.5]) pointed(win, s, sa + d, 0.38, 8.6, 11.4, 0.9, 0.06, 3)
  }

  // ---------------------------------------------------------------- west front, stepped round the tower
  {
    const W = NS.W // from (NX0, NY1) to (NX0, NY0); s = NY1 - y
    const sy = (y: number) => NY1 - y
    const a = sy(TS1), b = sy(TS0), L = NY1 - NY0
    const step = (a - 0) / 2
    const outline: XY[] = [[0, 0], [L, 0], [L, 16.5], [L - step, 16.5], [L - step, 19.0], [step, 19.0], [step, 16.5], [0, 16.5]]
    wallSlab(brick, W[0], W[1], outline, 0.5, -0.35)
    void b
    for (const [s0, s1, z] of [[0, step, 16.5], [step, a, 19.0], [b, L - step, 19.0], [L - step, L, 16.5]] as [number, number, number][]) {
      slabOn(roof, W[0], W[1], s0 - 0.05, s1 + 0.05, z, z + 0.18, 0.2, -0.45)
      // a tall white blind lancet with an oculus over it on each step
      const m = (s0 + s1) / 2
      archOn(white, W[0], W[1], m, 0.32, Math.max(z - 6.0, 11.9), z - 1.9, 0.27, 6) // clear of the porch roof and the roof's end
      discOn(white, W[0], W[1], m, z - 1.2, 0.28, 0.27, 8)
    }
  }

  // ---------------------------------------------------------------- tower
  {
    const T = sides(TW0, TS0, TW1, TS1)
    walls(brick, rect(TW0, TS0, TW1, TS1), 0, T_TOP)
    // set-off ledges
    for (const z of [22.9, 26.4]) {
      const o = 0.18
      walls(roof, rect(TW0 - o, TS0 - o, TW1 + o, TS1 + o), z, z + 0.22)
      cap(roof, rect(TW0 - o, TS0 - o, TW1 + o, TS1 + o), z + 0.22)
    }
    // the pale frieze under the eaves, the copper cornice
    walls(white, rect(TW0 - 0.04, TS0 - 0.04, TW1 + 0.04, TS1 + 0.04), 34.6, 35.6)
    walls(cu, rect(TW0 - 0.3, TS0 - 0.3, TW1 + 0.3, TS1 + 0.3), T_TOP - 0.35, T_TOP)
    cap(cu, rect(TW0 - 0.3, TS0 - 0.3, TW1 + 0.3, TS1 + 0.3), T_TOP)
    const L = TW1 - TW0
    for (const s of [T.S, T.E, T.N, T.W]) {
      const c = L / 2
      // upper belfry: a pair of tall pointed openings
      for (const d of [-1.25, 1.25]) {
        pointed(brick, s, c + d, 0.85, 27.4, 32.2, 1.5, 0.05, 4)
        pointed(dark, s, c + d, 0.62, 27.8, 32.2, 1.25, 0.08, 4)
        if (detail) for (let z = 28.2; z < 32.6; z += 0.45) rectOn(roof, s[0], s[1], c + d, 0.6, z, z + 0.12, 0.1)
      }
      // lower stage: a pair with oculi over them
      if (s !== T.E) for (const d of [-1.25, 1.25]) {
        pointed(dark, s, c + d, 0.5, 19.8, 21.8, 0.9, 0.06, 4)
        discOn(white, s[0], s[1], c + d, 23.6, 0.36, 0.06, 10)
        if (detail) discOn(dark, s[0], s[1], c + d, 23.6, 0.2, 0.08, 8)
      }
    }
    // the clock on the west face
    {
      const s = T.W, c = L / 2
      rectOn(dark, s[0], s[1], c, 1.75, 15.3, 18.8, 0.05)
      discOn(cu, s[0], s[1], c, 17.05, 1.45, 0.08, detail ? 20 : 14)
      if (detail) {
        rectOn(dark, s[0], s[1], c, 0.07, 17.0, 18.1, 0.1)
        rectOn(dark, s[0], s[1], c + 0.35, 0.35, 16.98, 17.1, 0.1)
      }
    }
    // corner spirelets: square stems then octagonal copper needles
    for (const [x, y] of [[TW0, TS0], [TW1, TS0], [TW1, TS1], [TW0, TS1]] as XY[]) {
      const ix = x + Math.sign(TCX - x) * 0.55, iy = y + Math.sign(TCY - y) * 0.55
      walls(cu, rect(ix - 0.75, iy - 0.75, ix + 0.75, iy + 0.75), 34.4, 38.0)
      const r0 = oct(ix, iy, 0.78)
      cap(cu, rect(ix - 0.75, iy - 0.75, ix + 0.75, iy + 0.75), 38.0)
      spike(cu, r0, ix, iy, 38.0, 44.2)
      if (detail) bead(cu, ix, iy, 44.3, 0.12, 6)
    }
    // the spire: an octagon from the tower top, steeper to the kink, then the needle
    const rb = oct(TCX, TCY, 3.3), rk = oct(TCX, TCY, 2.0)
    frustum(cu, rb, T_TOP, rk, SP_KINK)
    spike(cu, rk, TCX, TCY, SP_KINK, SP_TIP)
    if (detail) {
      bead(cu, TCX, TCY, SP_TIP + 0.25, 0.3, 8)
      // small gablets at the foot of the spire on the four main faces
      for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
        const cx = TCX + dx * 3.15, cy = TCY + dy * 3.15, tx = -dy, ty = dx // proud of the spire's foot
        const A: V3 = [cx - tx * 0.9, cy - ty * 0.9, 36.6], B: V3 = [cx + tx * 0.9, cy + ty * 0.9, 36.6], Cc: V3 = [cx, cy, 39.2]
        face(cu, [A, B, Cc], [dx, dy, 0.2])
        // a gablet with thickness: its back and its two sloped edges
        const bk = (p: V3): V3 => [p[0] - dx * 0.3, p[1] - dy * 0.3, p[2]]
        face(cu, [bk(A), bk(B), bk(Cc)], [-dx, -dy, 0])
        face(cu, [A, Cc, bk(Cc), bk(A)], [-tx, -ty, 0.7])
        face(cu, [B, Cc, bk(Cc), bk(B)], [tx, ty, 0.7])
        face(dark, [[cx - tx * 0.4 + dx * 0.06, cy - ty * 0.4 + dy * 0.06, 36.8], [cx + tx * 0.4 + dx * 0.06, cy + ty * 0.4 + dy * 0.06, 36.8], [cx + dx * 0.06, cy + dy * 0.06, 38.2]], [dx, dy, 0])
      }
    }
  }

  // ---------------------------------------------------------------- porch
  {
    const PY0 = NY0, PY1 = NY1
    const P = sides(PX0, PY0, NX0, PY1)
    walls(brick, rect(PX0, PY0, NX0 + 0.3, PY1), 0, 7.8)
    walls(dark, rect(PX0 - 0.12, PY0 - 0.12, NX0 + 0.3, PY1 + 0.12), 0, 1.8)
    // lean-to roof from the gablets' foot back to the front wall
    face(roof, [[PX0, PY0, 8.6], [PX0, PY1, 8.6], [NX0, PY1, 11.6], [NX0, PY0, 11.6]], [-1, 0, 1.3])
    cap(brick, rect(PX0, PY0, NX0, PY1), 7.8)
    face(brick, [[PX0, PY0, 7.8], [NX0, PY0, 7.8], [NX0, PY0, 11.6], [PX0, PY0, 8.6]], [0, -1, 0])
    face(brick, [[NX0, PY1, 7.8], [PX0, PY1, 7.8], [PX0, PY1, 8.6], [NX0, PY1, 11.6]], [0, 1, 0])
    const F = P.W, Lf = PY1 - PY0
    const sy = (y: number) => PY1 - y
    const arches = [-4.4, NC, 5.2].map(sy)
    for (const c of arches) {
      pointed(dark, F, c, 1.75, 1.8, 5.3, 1.9, 0.06, detail ? 7 : 4)
      if (detail) pointed(roof, F, c, 2.0, 1.8, 5.3, 2.15, 0.03, 7)
      // a gablet over the arch with twin white lancets
      wallSlab(brick, F[0], F[1], [[c - 1.9, 7.6], [c + 1.9, 7.6], [c, 12.5]], 0.4, -0.1)
      for (const d of [-0.32, 0.32]) archOn(white, F[0], F[1], c + d, 0.2, 8.4, 10.0, 0.34, 5)
      if (detail) discOn(white, F[0], F[1], c, 11.0, 0.22, 0.34, 8)
    }
    // pinnacles between and beside the gablets
    for (const s of [0.4, (arches[0] + arches[1]) / 2, (arches[1] + arches[2]) / 2, Lf - 0.4]) {
      slabOn(brick, F[0], F[1], s - 0.3, s + 0.3, 6.5, 11.4, 0.45, -0.1)
      const { P: Q } = along(F[0], F[1])
      const base = Q(s, 11.4, 0.2)
      const ring: XY[] = [[base[0] - 0.3, base[1] - 0.3], [base[0] + 0.3, base[1] - 0.3], [base[0] + 0.3, base[1] + 0.3], [base[0] - 0.3, base[1] + 0.3]]
      spike(brick, ring, base[0], base[1], 11.4, 13.2)
    }
    // the side arches of the porch
    for (const s of [P.S, P.N]) pointed(dark, s, (NX0 - PX0) / 2, 1.1, 1.8, 4.8, 1.3, 0.06, 4)
    // steps at the middle arch
    {
      const c = arches[1]
      for (let k = 0; k < 4; k++) slabOn(dark, F[0], F[1], c - 1.6 - k * 0.15, c + 1.6 + k * 0.15, 0, 1.8 - k * 0.45, 0.4 + k * 0.4, -0.1)
    }
    // the small buttress blocks in front
    for (const y of [-7.4, -1.85, 2.55, 7.9]) {
      walls(brick, rect(-22.9, y - 0.4, PX0, y + 0.4), 0, 4.5)
      face(roof, [[-22.9, y - 0.4, 4.5], [-22.9, y + 0.4, 4.5], [PX0, y + 0.4, 5.3], [PX0, y - 0.4, 5.3]], [-1, 0, 1])
      for (const e of [-0.4, 0.4]) face(brick, [[-22.9, y + e, 4.5], [PX0, y + e, 4.5], [PX0, y + e, 5.3]], [0, Math.sign(e), 0])
    }
  }

  // ---------------------------------------------------------------- chapels: polygons with steep pyramid roofs
  for (const sg of [-1, 1]) {
    const y0 = sg < 0 ? NY0 : NY1
    const ring: XY[] = sg < 0
      ? [[-10.3, -6.9], [-7.8, -6.9], [-7.9, -13.0], [-10.5, -12.9], [-12.1, -11.2], [-12.1, -9.0]]
      : [[-10.3, 7.7], [-11.8, 9.2], [-12.1, 11.5], [-10.4, 12.9], [-7.8, 12.9], [-7.8, 7.7]]
    const r = sg < 0 ? ring.slice().reverse() : ring.slice().reverse()
    const ccw = area(r) > 0 ? r : r.slice().reverse()
    walls(brick, ccw, 0, 7.6)
    const cx0 = -9.9, cy0 = sg < 0 ? -10.1 : 10.4
    walls(dark, ccw.map(([x, y]) => { const dx = x - cx0, dy = y - cy0, l = Math.hypot(dx, dy); return [x + (dx / l) * 0.14, y + (dy / l) * 0.14] as XY }), 0, 1.3)
    const cx = -9.9, cy = sg < 0 ? -10.1 : 10.4
    const over = ccw.map(([x, y]) => { const dx = x - cx, dy = y - cy, l = Math.hypot(dx, dy); return [x + (dx / l) * 0.4, y + (dy / l) * 0.4] as XY })
    spike(roof, over, cx, cy, 7.3, 13.0)
    cap(roof, over, 7.3, false)
    if (detail) walls(white, ccw.map(([x, y]) => { const dx = x - cx, dy = y - cy, l = Math.hypot(dx, dy); return [x + (dx / l) * 0.06, y + (dy / l) * 0.06] as XY }), 6.9, 7.3)
    // a tall window on each free face
    for (let i = 0; i < ccw.length; i++) {
      const a = ccw[i], b = ccw[(i + 1) % ccw.length]
      const { L, n } = along(a, b)
      const mx = (a[0] + b[0]) / 2, my = (a[1] + b[1]) / 2
      if (L < 1.6) continue
      if (Math.abs(my - y0) < 0.2 || mx > -8.0) continue // against nave or transept
      void n
      pointed(win, [a, b], L / 2, 0.38, 2.6, 5.2, 0.7, 0.06, 3)
    }
  }

  // ---------------------------------------------------------------- east annexes and apse
  {
    // the low band behind the chancel: walls 7.5, a roof with its ridge across
    walls(brick, rect(TX1, -9.8, 16.8, 9.6), 0, 7.5)
    walls(dark, rect(TX1, -9.9, 16.9, 9.7), 0, 2.4)
    roofY(roof, brick, TX1, 16.8, -9.8, 9.6, 7.5, 11.2, 0.35)
    // its gables' lancet bands (south and north)
    for (const s of [sides(TX1, -9.8, 16.8, 9.6).S, sides(TX1, -9.8, 16.8, 9.6).N]) {
      for (const sa of [1.6, 2.9, 4.2, 5.5, 6.8]) archOn(win, s[0], s[1], sa, 0.38, 3.4, 5.0, 0.06, 5)
      const { L } = along(s[0], s[1])
      for (const d of [-0.35, 0.35]) archOn(white, s[0], s[1], L / 2 + d, 0.22, 7.9, 9.3, 0.06, 5)
    }
    // the polygonal apse in front of the east gable
    const apse: XY[] = [[16.8, -4.9], [18.9, -4.8], [19.0, -2.7], [20.7, -1.2], [20.6, 1.0], [19.1, 2.6], [19.0, 4.8], [16.8, 4.8]]
    walls(brick, apse, 0, 6.4)
    walls(dark, apse.map(([x, y]) => [x + (x > 17 ? 0.1 : 0), y + (Math.abs(y) > 4 ? Math.sign(y) * 0.1 : 0)] as XY), 0, 2.6)
    const over = apse.map(([x, y]) => [x + (x > 17 ? 0.35 : 0), y + Math.sign(y) * 0.35] as XY)
    spike(roof, over, 16.8, 0, 6.2, 10.6)
    cap(roof, over, 6.2, false)
    for (let i = 1; i < apse.length - 1; i++) {
      const a = apse[i], b = apse[i + 1]
      const { L } = along(a, b)
      if (L > 1.8) archOn(win, a, b, L / 2, 0.55, 3.2, 4.8, 0.06, 5)
    }
    // the corner blocks east of the transept ends
    for (const [y0, y1] of [[-15.5, TY0], [TY1, 15.3]]) {
      walls(brick, rect(TX1 - 0.1, y0, 15.0, y1), 0, 6.0)
      roofX(roof, brick, TX1 - 0.1, 15.0, y0, y1, 6.0, 8.2, 0.3, [true, true])
    }
  }

  // ---------------------------------------------------------------- tower corner strips, eave friezes
  {
    const T = sides(TW0, TS0, TW1, TS1)
    for (const s of [T.S, T.E, T.N, T.W]) {
      const { L } = along(s[0], s[1])
      for (const [a, b] of [[0, 0.7], [L - 0.7, L]]) slabOn(brick, s[0], s[1], a, b, 19.0, 34.5, 0.22)
    }
  }
  if (detail) {
    // the white saw-tooth frieze under the eaves of nave and transept, glazed bands round the plinth
    const segs: Seg[] = [
      [[NX0, NY0], [TX0, NY0]], [[TX1, NY0], [NX1, NY0]], [[NX1, NY1], [TX1, NY1]], [[TX0, NY1], [NX0, NY1]],
      [[TX0, TY1], [TX0, NY1]], [[TX0, NY0], [TX0, TY0]], [[TX1, TY0], [TX1, NY0]], [[TX1, NY1], [TX1, TY1]],
    ]
    for (const sg of segs) {
      const { L } = along(sg[0], sg[1])
      slabOn(dark, sg[0], sg[1], 0, L, EAVE - 1.3, EAVE - 1.15, 0.12)
      for (let a = 0.3; a < L - 0.4; a += 0.62) slabOn(white, sg[0], sg[1], a, a + 0.32, EAVE - 1.0, EAVE - 0.55, 0.1)
    }
    for (const r of [rect(NX0, NY0, NX1, NY1), rect(TX0, TY0, TX1, TY1)]) {
      for (let i = 0; i < 4; i++) {
        const a = r[i], b = r[(i + 1) % 4]
        const { L } = along(a, b)
        slabOn(roof, a, b, 0, L, 1.4, 1.62, 0.2)
        slabOn(roof, a, b, 0, L, 4.0, 4.15, 0.08)
      }
    }
    // the belfry openings' middle colonnettes and the porch arches' columns
    const T = sides(TW0, TS0, TW1, TS1)
    for (const s of [T.S, T.E, T.N, T.W]) {
      const { L } = along(s[0], s[1])
      rectOn(brick, s[0], s[1], L / 2, 0.22, 27.4, 33.4, 0.1)
    }
  }

  return [
    { part: brick, material: finish('hgk-brick', 0xa0564a) },
    { part: roof, material: finish('hgk-roof', 0x5e6468) },
    { part: cu, material: finish('hgk-copper', 0x86b19e) },
    { part: dark, material: finish('hgk-granite', 0x5a5b5c) },
    { part: white, material: PALETTE.trim },
    { part: win, material: PALETTE.window },
  ]
}

const area = (r: XY[]) => r.reduce((s, a, i) => { const b = r[(i + 1) % r.length]; return s + a[0] * b[1] - b[0] * a[1] }, 0) / 2

await saveLods('rostock-heiligen-geist-kirche', 'Heiligen-Geist-Kirche', build(false), build(true), {
  frame: 'x along the nave (bearing 104), y across it, z up; metres; bearing 14; origin on the ground at the anchor',
  anchor: [54.088584, 12.116824],
  bearing: 14,
})
