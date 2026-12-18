/**
 * Kirche Warnemünde (Evangelisch-Lutherische Kirche zu Warnemünde),
 * Kirchenplatz, Rostock-Warnemünde: original procedural geometry, CC0-1.0,
 * no textures.  bun generators/rostock-kirche-warnemuende.ts
 *
 * Writes two levels of detail in the same frame:
 * - models/rostock-kirche-warnemuende.glb, the low model;
 * - models/rostock-kirche-warnemuende.detail.glb: the windows' two lights,
 *   oculi and sills, the rose's spokes, the belfry louvres, the clocks'
 *   hands and hour marks, the stepped blind niches in the tower gables,
 *   the finials on the gable apexes, the portal pinnacles, the slits in the
 *   transept gables' blind lancets and their friezes, the cross over the
 *   shuttered window.
 *
 * Frame: x along the nave (east, compass 82.3), y across it, z up, metres;
 * bearing 352.3 (the outline's long walls run 82.3 / 172.3 degrees).
 * Anchor = the area centroid of OSM way/34356531, lng 12.084954, lat
 * 54.176829. The tower stands at the west end (-x) on Kirchenplatz.
 *
 * One building: the neo-Gothic brick cross church of 1866-71 (design
 * Theodor Krüger, site architect Wilhelm Wachenhusen): west tower, nave of
 * three bays, transept with stepped gables and rose windows, polygonal
 * apse, two low sacristies in the east corners, two low halls either side
 * of the tower under lean-to roofs.
 *
 * Identity, in order: the square red-brick tower with a gable on each face
 * and a tall dark helm spire rising from between the gables, green at the
 * top, with ball and cross; the paired belfry lancets, the clocks, the
 * lozenge frieze under the gables; the two stepped transept gables with
 * eight pier pinnacles, blind lancets, the cross panel and the rose window
 * over a gableted portal; the dark metal roofs of nave, transept and apse
 * at one ridge; the tall two-light nave windows between buttresses.
 *
 * Evidence
 *  - OSM (© OpenStreetMap contributors, ODbL): outline way/34356531
 *    (building=church, wikidata Q568131) and its parts 205244723 (tower
 *    and the flanking halls), 205244724 (transept), 205244725 (nave),
 *    205244726 (apse), 205244727/728 (sacristies). The outline's jogs give
 *    the tower's paired corner buttresses (front x -24.3, y +-3.55), the
 *    nave buttresses (x -17.8, -12.2, -6.6), the diagonal transept-corner
 *    buttresses, the portal strips (3.3 m) on the transept gables and the
 *    apse buttresses. OSM's heights (tower 48, transept and nave 20 with
 *    8 m roofs, sacristies 11) were not used except as a cross-check; the
 *    tower part's 10 x 13 m takes in the flanking halls. way/655094774
 *    (a flat part 55 m south) is not this church.
 *  - Surface model and bare earth, 1 m: © GeoBasis-DE/M-V 2024, DOM1 (WCS
 *    https://www.geodaten-mv.de/dienste/dom_wcs) and DGM (WCS
 *    https://www.geodaten-mv.de/dienste/dgm_wcs), read in this frame (the
 *    DOM sits about 1 m north of OSM, as elsewhere in this batch). Ground
 *    flat within 0.4 m. Nave ridge 17.9, transept ridge 18.3-18.5 (drawn
 *    at one ridge, 18.0); eaves 10.3, from the roof slopes run out to the
 *    wall lines; apse eave 10.4; sacristy roofs 5.6 to 8.5 falling
 *    outwards; tower about 7 x 7 m, its corners at about 24.8, the gable
 *    cells about 31, the spire cell 42.4 (a 1 m cell under-reads a needle).
 *  - Orthophoto: © GeoBasis-DE/M-V 2024, 20 cm DOP (WMS
 *    https://www.geodaten-mv.de/dienste/adv_dop): the cross plan, the dark
 *    roofs, the apse.
 *  - Photos (Wikimedia Commons; licences read from the Commons API,
 *    extmetadata LicenseShortName):
 *    CGP Grey, "Kirche Warnemünde (60).jpg", CC BY 2.0,
 *      https://commons.wikimedia.org/wiki/File:Kirche_Warnem%C3%BCnde_(60).jpg
 *      (the tower square on from the west, far off at eye level: every
 *      tower stage is scaled from it, 28 px/m from the 7.1 m tower width:
 *      portal apex 6.5, window 10.9-14.5, clock centre 17.0, string course
 *      19.3, belfry 19.6-23.3, lozenge frieze 23.8-24.5, gable foot 24.8,
 *      gable apex 30.2, spire tip 46.0, ball to 46.8, cross to 49);
 *    CGP Grey, "Warnemünde Kirche (57).jpg", CC BY 2.0,
 *      https://commons.wikimedia.org/wiki/File:Warnem%C3%BCnde_Kirche_(57).jpg
 *      (the transept gable's top: piers, niches, cross, shuttered window);
 *    Dreizung, "Kirche Warnemünde 2016.jpg", CC BY 3.0,
 *      https://commons.wikimedia.org/wiki/File:Kirche_Warnem%C3%BCnde_2016.jpg
 *      (from the south-west: tower, nave, south gable; gable top 19.7-19.8
 *      and rose centre 8.9 scaled from the 10.3 m eave);
 *    Lotse, "Kirche Warnemünde, 495-601.jpg", CC BY-SA 3.0,
 *      https://commons.wikimedia.org/wiki/File:Kirche_Warnem%C3%BCnde,_495-601.jpg
 *      (the south side square on: nave bays and windows, the flanking hall's
 *      lean-to falling west, the stepped gable's pier spacing);
 *    Lukas Beck, "Warnemünde Kirche.jpg", CC BY-SA 4.0,
 *      https://commons.wikimedia.org/wiki/File:Warnem%C3%BCnde_Kirche.jpg
 *      (the south gable, the apse roof, the south-east corner pier);
 *    Jan Rehschuh, "0410 HRO Warnemünde PICT1953.JPG", CC BY-SA 3.0,
 *      https://commons.wikimedia.org/wiki/File:0410_HRO_Warnem%C3%BCnde_PICT1953.JPG
 *      (from the south-east: apse window, sacristy and its door);
 *    Hajotthu, "Kirche Warnemünde–20191003.JPG", CC BY-SA 3.0,
 *      https://commons.wikimedia.org/wiki/File:Kirche_Warnem%C3%BCnde%E2%80%9320191003.JPG
 *      (from the north-west: tower, north side, the nave's west gable);
 *    Timur Y, "Warnemünde, Rostock, Germany - panoramio (71).jpg", CC BY 3.0,
 *      https://commons.wikimedia.org/wiki/File:Warnem%C3%BCnde,_Rostock,_Germany_-_panoramio_(71).jpg
 *      (the north transept gable, like the south one);
 *    Unukorno, "Kirche Warnemuende 2017.jpg", CC BY 4.0, Frau Grassert,
 *      "Kirche Wmde.JPG", CC BY-SA 3.0, Moahim, "WLM - 2020 - Warnemünde -
 *      Kirche Warnemünde.jpg", CC BY-SA 4.0 (the tower from the west; the
 *      church from above over the town).
 *  - Look-only: A.Savin, "Rostock asv2018-05 img59 Warnemuende Church.jpg"
 *    (Free Art Licence, not on the evidence list): not downloaded, not used.
 *  - Published: de.wikipedia.org/wiki/Kirche_Warnemünde: 1866-71, Krüger
 *    and Wachenhusen, cross plan, rose windows in the transept gables. No
 *    published tower height was found; the tip is photo-scaled (46 m, with
 *    the cross 49 m; OSM 48 m).
 *
 * Estimated: the tower's north and east faces (drawn like the west and
 * south, the east face without a clock); the flanking halls' height (8.8
 * rising to 11.0) from Lotse; the apse's east and north-east windows
 * (mirrored from the south-east one); the north transept's details
 * (mirrored, confirmed in outline by Timur Y); the helm's ring (2.75 m
 * radius at 31.2) from cgp60's silhouette; the patina from 41 m.
 *
 * Doubts and left out: the transept-corner chimney pier is drawn at the
 * south-east corner only (the only one photos show). The roof's small vent
 * slits and the planned ridge turret over the crossing (Wikipedia names its
 * rebuilding as upcoming) are not drawn. The pointed-arch corbel frieze
 * under the eaves is a shaded band. No night photo was checked; only the
 * windows glow.
 */
import { Part, type V3, type MaterialSpec } from './mesh'
import { PALETTE, finish } from './palette'
import { cap, rect, walls, type XY } from './chi-aon-center'
import { along, discOn, face, rectOn } from './phl-independence-hall'
import { wallSlab } from './amsterdam-westerkerk'
import { saveLods, slabOn as slabOn0, flatOn, pointedOutline } from './rostock-rathaus'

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

/** A gabled roof slab with its ridge along x (as the kit's roofX, without gable walls), eaves closed. */
function roofX(roof: Part, _wall: null, x0: number, x1: number, y0: number, y1: number, eave: number, ridge: number, o = 0.4, _g?: [boolean, boolean]) {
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
  for (const x of [xa, xb]) {
    const s = x < (x0 + x1) / 2 ? -1 : 1
    face(roof, [[x, y0 - o, ze - t], [x, ym, ridge - t], [x, ym, ridge], [x, y0 - o, ze]], [s, 0, 0])
    face(roof, [[x, ym, ridge - t], [x, y1 + o, ze - t], [x, y1 + o, ze], [x, ym, ridge]], [s, 0, 0])
  }
}

/** The same with its ridge along y. */
function roofY(roof: Part, _wall: null, x0: number, x1: number, y0: number, y1: number, eave: number, ridge: number, o = 0.4, _g?: [boolean, boolean]) {
  const xm = (x0 + x1) / 2, k = (ridge - eave) / ((x1 - x0) / 2)
  const ze = eave - o * k, t = ROOF_T, ya = y0 - o * 0.5, yb = y1 + o * 0.5
  face(roof, [[x0 - o, yb, ze], [x0 - o, ya, ze], [xm, ya, ridge], [xm, yb, ridge]], [-1, 0, 1 / k])
  face(roof, [[x1 + o, ya, ze], [x1 + o, yb, ze], [xm, yb, ridge], [xm, ya, ridge]], [1, 0, 1 / k])
  for (const [xe, xw] of [[x0 - o, x0], [x1 + o, x1]]) {
    const sg = Math.sign(xe - xm)
    face(roof, [[xe, ya, ze - t], [xe, yb, ze - t], [xw, yb, eave - t], [xw, ya, eave - t]], [-sg * k, 0, -1])
    face(roof, [[xe, ya, ze - t], [xe, yb, ze - t], [xe, yb, ze], [xe, ya, ze]], [sg, 0, 0])
  }
  for (const y of [ya, yb]) {
    const s = y < (y0 + y1) / 2 ? -1 : 1
    face(roof, [[x0 - o, y, ze - t], [xm, y, ridge - t], [xm, y, ridge], [x0 - o, y, ze]], [0, s, 0])
    face(roof, [[xm, y, ridge - t], [x1 + o, y, ze - t], [x1 + o, y, ze], [xm, y, ridge]], [0, s, 0])
  }
}

type Layer = { part: Part; material: MaterialSpec }
type Seg = [XY, XY]

// ---------------------------------------------------------------- plan (OSM way/34356531, this frame)
const EAVE = 10.3, RIDGE = 18.0
// tower
const TX0 = -24.3, TX1 = -17.3, TY = 3.55, TCX = (TX0 + TX1) / 2
const T_EAVE = 24.8, T_GABLE = 30.2, T_RING = 31.2, T_PATINA = 41.0, T_TIP = 46.0
// nave, transept, apse
const NX0 = -17.3, NX1 = 15.4, NY = 6.5
const QX0 = -1.6, QX1 = 11.4, QY = 12.0, QC = (QX0 + QX1) / 2
const APSE: XY[] = [[15.4, -6.5], [18.5, -4.5], [20.4, -1.4], [20.4, 1.4], [18.5, 4.5], [15.4, 6.5]]
// flank halls beside the tower
const FX0 = -21.1, FX1 = NX0

/** The four faces of a CCW box as segments. */
function sides(x0: number, y0: number, x1: number, y1: number): { S: Seg; E: Seg; N: Seg; W: Seg } {
  return { S: [[x0, y0], [x1, y0]], E: [[x1, y0], [x1, y1]], N: [[x1, y1], [x0, y1]], W: [[x0, y1], [x0, y0]] }
}

/** A flat pointed (equilateral) panel on a wall: half-width w, sill z0, springing zs. */
function lancet(p: Part, s: Seg, c: number, w: number, z0: number, zs: number, out = 0.06, seg = 5) {
  flatOn(p, s[0], s[1], pointedOutline(c, w, z0, zs, w * Math.sqrt(3), seg), out)
}

/** A prism whose top follows z = f(x, y) (a sloped lean-to); walls in `wall`, top in `top`. */
function slopedPrism(wall: Part, top: Part, r: XY[], z0: number, f: (x: number, y: number) => number, over = 0) {
  for (let i = 0; i < r.length; i++) {
    const a = r[i], b = r[(i + 1) % r.length]
    wall.quad([a[0], a[1], z0], [b[0], b[1], z0], [b[0], b[1], f(b[0], b[1])], [a[0], a[1], f(a[0], a[1])])
  }
  // the roof plane, grown by `over` outwards
  const c = r.reduce((s, q) => [s[0] + q[0] / r.length, s[1] + q[1] / r.length], [0, 0])
  const g = r.map(([x, y]) => { const dx = x - c[0], dy = y - c[1], l = Math.hypot(dx, dy) || 1; return [x + (dx / l) * over, y + (dy / l) * over] as XY })
  const P = (q: XY, dz = 0.02): V3 => [q[0], q[1], f(q[0], q[1]) + dz]
  for (let i = 1; i + 1 < g.length; i++) {
    face(top, [P(g[0]), P(g[i]), P(g[i + 1])], [0, 0, 1])
    face(top, [P(g[0], -0.13), P(g[i], -0.13), P(g[i + 1], -0.13)], [0, 0, -1])
  }
  for (let i = 0; i < g.length; i++) {
    const a = g[i], b = g[(i + 1) % g.length]
    face(top, [P(a, -0.13), P(b, -0.13), P(b), P(a)], [b[1] - a[1], -(b[0] - a[0]), 0])
  }
}

/** A buttress against wall s at s-range s0..s1, d deep, rising to z1 with a sloped top falling 1.0 outwards. */
function buttress(p: Part, s: Seg, s0: number, s1: number, d: number, z1: number, steps = true) {
  const { P, n, u } = along(s[0], s[1])
  const N: V3 = [n[0], n[1], 0]
  const zs = steps ? z1 * 0.45 : -1, d2 = steps ? d * 0.65 : d
  // lower stage
  const lower = steps ? zs : z1 - 1.0
  slabOn(p, s[0], s[1], s0, s1, 0, lower, d, -0.05, false, false)
  if (steps) {
    // set-off: sloped from d to d2
    face(p, [P(s0, zs, d), P(s1, zs, d), P(s1, zs + 0.5, d2), P(s0, zs + 0.5, d2)], [n[0], n[1], 1])
    face(p, [P(s0, zs, -0.05), P(s0, zs, d), P(s0, zs + 0.5, d2), P(s0, zs + 0.5, -0.05)], [-u[0], -u[1], 0])
    face(p, [P(s1, zs, d), P(s1, zs, -0.05), P(s1, zs + 0.5, -0.05), P(s1, zs + 0.5, d2)], [u[0], u[1], 0])
    slabOn(p, s[0], s[1], s0, s1, zs + 0.5, z1 - 1.0, d2, -0.05, false, false)
  }
  // the weathered top
  const top = z1 - 1.0
  face(p, [P(s0, top, d2), P(s1, top, d2), P(s1, z1, -0.05), P(s0, z1, -0.05)], [n[0], n[1], 1])
  face(p, [P(s0, top, -0.05), P(s0, top, d2), P(s0, z1, -0.05)], [-u[0], -u[1], 0])
  face(p, [P(s1, top, d2), P(s1, top, -0.05), P(s1, z1, -0.05)], [u[0], u[1], 0])
  void N
}

/** A small square pinnacle: shaft w wide from z0 to z1, pyramid cap h high. */
function pinnacle(p: Part, x: number, y: number, w: number, z0: number, z1: number, h: number) {
  const r = rect(x - w / 2, y - w / 2, x + w / 2, y + w / 2)
  walls(p, r, z0, z1)
  for (let i = 0; i < 4; i++) { const a = r[i], b = r[(i + 1) % 4]; p.tri([a[0], a[1], z1], [b[0], b[1], z1], [x, y, z1 + h]) }
}

/**
 * The transept's stepped gable on segment s (eave EAVE): the wall slab, eight
 * pier pinnacles stepping up to the middle pair, blind lancets in the panels,
 * the rose window and the portal under it.
 */
function steppedGable(L: Layers, s: Seg, detail: boolean) {
  const { brick, shade, win, cream, metal } = L
  const { P, n } = along(s[0], s[1])
  const len = along(s[0], s[1]).L, c = len / 2
  // piers (offset from centre, top), panels between them (top)
  const piers: [number, number][] = [[1.3, 19.8], [3.0, 17.8], [4.6, 15.8], [6.15, 13.6]]
  const panels: [number, number, number][] = [[0, 1.3, 18.9], [1.3, 3.0, 17.0], [3.0, 4.6, 15.0], [4.6, 6.15, 12.8]]
  // the slab outline: up the right edge, the steps in to the middle, out again
  const right: XY[] = panels.slice().reverse().flatMap(([a, b, z], i) => [[i === 0 ? len : c + b, z], [c + a, z]] as XY[])
  const left: XY[] = panels.slice(1).flatMap(([a, b, z], i, arr) => [[c - a, z], [i === arr.length - 1 ? 0 : c - b, z]] as XY[])
  const ring: XY[] = [[0, EAVE - 0.4], [len, EAVE - 0.4], ...right.slice(0, -1), [c - panels[0][1], panels[0][2]], ...left]
  wallSlab(brick, s[0], s[1], ring, 0.6, -0.55)
  // pier pinnacles, both sides
  for (const [d, top] of piers) for (const sg of [-1, 1]) {
    const sc = c + sg * d
    const w = 0.55
    slabOn(brick, s[0], s[1], sc - w / 2, sc + w / 2, EAVE + 0.3, top - 0.7, 0.25, -0.55)
    // pyramid cap
    const A = P(sc - w / 2, top - 0.7, 0.25), B = P(sc + w / 2, top - 0.7, 0.25), C = P(sc + w / 2, top - 0.7, -0.55), D = P(sc - w / 2, top - 0.7, -0.55)
    const T = P(sc, top, -0.15)
    for (const [a, b] of [[A, B], [B, C], [C, D], [D, A]] as [V3, V3][]) brick.tri(a, b, T)
  }
  // shaded friezes at the panel feet and the gable foot
  slabOn(shade, s[0], s[1], c - 6.3, c + 6.3, EAVE + 0.15, EAVE + 0.65, 0.1, -0.05)
  for (const [a, b, z] of panels) {
    if (a === 0) continue
    for (const sg of [-1, 1]) {
      const s0 = sg < 0 ? c - b + 0.3 : c + a + 0.3, s1 = sg < 0 ? c - a - 0.3 : c + b - 0.3
      const zb = Math.max(z - 4.0, EAVE + 0.9)
      if (detail) slabOn(shade, s[0], s[1], s0, s1, zb - 0.55, zb - 0.15, 0.1, -0.05)
      // the blind lancet in the panel
      const w = Math.min(0.42, (s1 - s0) / 2 - 0.08)
      lancet(shade, s, (s0 + s1) / 2, w, zb, z - 0.55 - w * Math.sqrt(3), 0.07, detail ? 5 : 3)
      if (detail) rectOn(win, s[0], s[1], (s0 + s1) / 2, 0.08, zb + 0.4, z - 1.2, 0.09)
    }
  }
  // the middle panel: a tall blind arch with the cross and a small shuttered window
  lancet(shade, s, c, 0.95, 13.6, 18.9 - 0.4 - 0.95 * Math.sqrt(3), 0.07, detail ? 6 : 4)
  lancet(metal, s, c, 0.4, 13.7, 15.0, 0.1, 3)
  if (detail) {
    rectOn(brick, s[0], s[1], c, 0.09, 15.9, 17.6, 0.1)
    rectOn(brick, s[0], s[1], c, 0.6, 16.9, 17.07, 0.1)
    slabOn(shade, s[0], s[1], c - 1.2, c + 1.2, 12.8, 13.3, 0.1, -0.05)
  }
  // the rose window
  discOn(shade, s[0], s[1], c, 9.1, 1.75, 0.16, detail ? 20 : 14)
  discOn(win, s[0], s[1], c, 9.1, 1.45, 0.19, detail ? 20 : 14)
  if (detail) {
    for (let k = 0; k < 8; k++) {
      const a = (k / 8) * Math.PI
      const ca = Math.cos(a), sa = Math.sin(a)
      // a spoke: two triangles along the diameter
      const p0 = P(c - ca * 1.45, 9.1 - sa * 1.45, 0.22), p1 = P(c + ca * 1.45, 9.1 + sa * 1.45, 0.22)
      const q0 = P(c - ca * 1.45 - sa * 0.07, 9.1 - sa * 1.45 + ca * 0.07, 0.22), q1 = P(c + ca * 1.45 - sa * 0.07, 9.1 + sa * 1.45 + ca * 0.07, 0.22)
      face(cream, [p0, p1, q1, q0], [n[0], n[1], 0])
    }
    discOn(brick, s[0], s[1], c, 9.1, 0.35, 0.25, 10)
  }
  // the portal: a pointed arch in a proud frame under a gablet with pinnacles
  slabOn(brick, s[0], s[1], c - 1.65, c + 1.65, 0, 5.2, 0.5, -0.05)
  {
    const hw = 1.65, z1 = 5.2, z2 = 7.6
    face(brick, [P(c - hw, z1, 0.5), P(c + hw, z1, 0.5), P(c, z2, 0.5)], [n[0], n[1], 0])
    face(brick, [P(c - hw, z1, 0.5), P(c, z2, 0.5), P(c, z2, -0.05), P(c - hw, z1, -0.05)], [n[0] * 0.7, n[1] * 0.7, 0.7])
    face(brick, [P(c + hw, z1, 0.5), P(c + hw, z1, -0.05), P(c, z2, -0.05), P(c, z2, 0.5)], [n[0] * 0.7, n[1] * 0.7, 0.7])
  }
  lancet(shade, s, c, 1.25, 0, 2.95, 0.53, detail ? 6 : 4)
  lancet(cream, s, c, 0.95, 3.0, 3.35, 0.56, detail ? 6 : 4)
  rectOn(metal, s[0], s[1], c, 0.95, 0, 3.0, 0.57)
  if (detail) for (const d of [-1.65, 1.65]) { const q = P(c + d, 0, 0.3); pinnacle(brick, q[0], q[1], 0.4, 5.2, 6.4, 0.9) }
  if (detail) { const q = P(c, 0, 0.3); pinnacle(brick, q[0], q[1], 0.42, 7.2, 8.0, 0.9) }
}

type Layers = { brick: Part; shade: Part; metal: Part; patina: Part; win: Part; cream: Part }

/** A nave-type window: a pointed panel in a shaded reveal; detail adds two lights and an oculus. */
function churchWindow(L: Layers, s: Seg, c: number, w: number, z0: number, zs: number, detail: boolean) {
  lancet(L.shade, s, c, w + 0.22, z0 - 0.25, zs, 0.04, detail ? 6 : 4)
  lancet(L.win, s, c, w, z0, zs, 0.08, detail ? 6 : 4)
  if (detail) {
    const { n } = along(s[0], s[1])
    rectOn(L.brick, s[0], s[1], c, 0.08, z0, zs + 0.2, 0.1)
    const r = w * 0.48, zc = zs + w * Math.sqrt(3) * 0.45
    discOn(L.brick, s[0], s[1], c, zc, r + 0.08, 0.1, 10)
    discOn(L.win, s[0], s[1], c, zc, r - 0.04, 0.12, 10)
    // the lights' heads
    for (const d of [-w / 2, w / 2]) lancet(L.brick, s, c + d, w / 2 - 0.02, zs - 0.4, zs - 0.4, 0.1, 3)
    void n
    // the sill
    slabOn(L.brick, s[0], s[1], c - w - 0.3, c + w + 0.3, z0 - 0.45, z0 - 0.25, 0.18)
  }
}

function build(detail: boolean): Layer[] {
  const brick = new Part(), shade = new Part(), metal = new Part(), patina = new Part(), win = new Part(), cream = new Part()
  const L: Layers = { brick, shade, metal, patina, win, cream }

  // ------------------------------------------------------------ nave and transept bodies
  walls(brick, rect(NX0, -NY, NX1, NY), 0, EAVE)
  walls(brick, rect(QX0, -QY, QX1, QY), 0, EAVE)
  roofX(metal, null, NX0 + 0.4, NX1, -NY, NY, EAVE, RIDGE, 0.4, [false, false])
  roofY(metal, null, QX0, QX1, -QY + 0.45, QY - 0.45, EAVE, RIDGE, 0.4, [false, false])
  // granite plinth (in the metal's dark grey) and the eave friezes (shaded)
  for (const r of [rect(NX0, -NY, NX1, NY), rect(QX0, -QY, QX1, QY)]) {
    const g = r.map(([x, y]) => [x + Math.sign(x - (r[0][0] + r[2][0]) / 2) * 0.1, y + Math.sign(y - (r[0][1] + r[2][1]) / 2) * 0.1] as XY)
    walls(metal, g, 0, 0.6)
    cap(metal, g, 0.6)
    const f = r.map(([x, y]) => [x + Math.sign(x - (r[0][0] + r[2][0]) / 2) * 0.12, y + Math.sign(y - (r[0][1] + r[2][1]) / 2) * 0.12] as XY)
    walls(shade, f, EAVE - 0.75, EAVE - 0.1)
    cap(shade, f, EAVE - 0.1)
  }
  const NS = sides(NX0, -NY, NX1, NY), QS = sides(QX0, -QY, QX1, QY)

  // nave west gable (behind the tower; its shoulders show either side)
  {
    const s = NS.W, { L: len } = along(s[0], s[1])
    wallSlab(brick, s[0], s[1], [[0, EAVE - 0.4], [len, EAVE - 0.4], [len, EAVE + 0.5], [len / 2, RIDGE + 0.6], [0, EAVE + 0.5]], 0.6, -0.55)
  }

  // nave windows: three bays a side between buttresses at x -17.8, -12.2, -6.6
  for (const s of [NS.S, NS.N]) {
    const { L: len } = along(s[0], s[1])
    const S = (x: number) => (s === NS.S ? x - NX0 : len - (x - NX0))
    for (const x of [-14.9, -9.4, -4.1]) churchWindow(L, s, S(x), 0.95, 3.6, 7.1, detail)
    for (const x of [-12.2, -6.6]) buttress(brick, s, S(x) - 0.4, S(x) + 0.4, 1.0, 9.4)
    // the corner pier at the west gable, rising over the eave
    const sc = S(-17.8)
    slabOn(brick, s[0], s[1], sc - 0.5, sc + 0.5, 0, EAVE + 1.6, 1.0, -0.05)
    const q = along(s[0], s[1]).P(sc, 0, 0.5)
    pinnacle(brick, q[0], q[1], 0.9, EAVE + 1.6, EAVE + 2.4, 1.0)
    // the east bay: nave wall between transept and apse is behind the sacristies
  }

  // transept gables (south and north) and the transept's west-face windows
  steppedGable(L, QS.S, detail)
  steppedGable(L, QS.N, detail)
  for (const s of [QS.W]) {
    const { L: len } = along(s[0], s[1])
    for (const y of [9.25, -9.25]) churchWindow(L, s, QY - y, 0.95, 3.6, 7.1, detail)
    void len
  }
  // diagonal buttresses at the transept's corners, and the chimney pier at the south-east corner
  for (const [x, y] of [[QX0, -QY], [QX1, -QY], [QX1, QY], [QX0, QY]] as XY[]) {
    const sx = Math.sign(x - QC), sy = Math.sign(y)
    // a diagonal square, 1 m across, centred 0.45 m out on the diagonal
    const cx = x + sx * 0.45, cy = y + sy * 0.45, h = 0.55
    const dia: XY[] = [[cx, cy - h], [cx + h, cy], [cx, cy + h], [cx - h, cy]]
    walls(brick, dia, 0, 12.8)
    for (let i = 0; i < 4; i++) { const a = dia[i], b = dia[(i + 1) % 4]; brick.tri([a[0], a[1], 12.8], [b[0], b[1], 12.8], [cx, cy, 14.0]) }
  }
  {
    // the tall pier at the south-east corner (Beck, Jan Rehschuh): a chimney with a gabled cap
    const x0 = QX1 - 0.2, y0 = -QY + 0.2
    walls(brick, rect(x0, y0, x0 + 1.1, y0 + 1.1), EAVE - 1, 17.3)
    for (const [a, b, c2] of [[[x0, y0], [x0 + 1.1, y0], [x0 + 0.55, y0 + 0.55]], [[x0 + 1.1, y0], [x0 + 1.1, y0 + 1.1], [x0 + 0.55, y0 + 0.55]], [[x0 + 1.1, y0 + 1.1], [x0, y0 + 1.1], [x0 + 0.55, y0 + 0.55]], [[x0, y0 + 1.1], [x0, y0], [x0 + 0.55, y0 + 0.55]]] as [XY, XY, XY][]) brick.tri([a[0], a[1], 17.3], [b[0], b[1], 17.3], [c2[0], c2[1], 18.2])
  }

  // ------------------------------------------------------------ apse
  {
    walls(brick, APSE, 0, EAVE)
    const pa = APSE.map(([x, y]) => [x + (x > 15.5 ? 0.1 : 0), y + Math.sign(y) * 0.1] as XY)
    walls(metal, pa, 0, 0.6)
    cap(metal, pa, 0.6)
    const fa = APSE.map(([x, y]) => [x + (x > 15.5 ? 0.12 : 0), y + Math.sign(y) * 0.12] as XY)
    walls(shade, fa, EAVE - 0.75, EAVE - 0.1)
    cap(shade, fa, EAVE - 0.1)
    // the roof: a half-pyramid to the nave ridge, overhanging 0.4
    const apex: V3 = [15.4, 0, RIDGE]
    const ov = APSE.map(([x, y]) => { const dx = x - 15.4, dy = y, l = Math.hypot(dx, dy); return [x + (dx / l) * 0.4, y + (dy / l) * 0.4] as XY })
    const ze = EAVE - 0.4 * ((RIDGE - EAVE) / 5.0)
    for (let i = 0; i + 1 < ov.length; i++) {
      const a = ov[i], b = ov[i + 1]
      face(metal, [[a[0], a[1], ze], [b[0], b[1], ze], apex], [((a[0] + b[0]) / 2 - 15.4), (a[1] + b[1]) / 2, 2])
      const t = ROOF_T, m: V3 = [(a[0] + b[0]) / 2 - 15.4, (a[1] + b[1]) / 2, 0]
      face(metal, [[a[0], a[1], ze - t], [b[0], b[1], ze - t], [APSE[i + 1][0], APSE[i + 1][1], EAVE - t], [APSE[i][0], APSE[i][1], EAVE - t]], [0, 0, -1])
      face(metal, [[a[0], a[1], ze - t], [b[0], b[1], ze - t], [b[0], b[1], ze], [a[0], a[1], ze]], m)
    }
    // windows in the three eastern faces, buttresses at the angles
    for (let i = 1; i < 4; i++) {
      const s: Seg = [APSE[i], APSE[i + 1]], { L: len } = along(s[0], s[1])
      churchWindow(L, s, len / 2, 0.8, 3.4, 7.3, detail)
    }
    for (let i = 1; i < 5; i++) {
      const p0 = APSE[i], pa = APSE[i - 1], pb = APSE[i + 1]
      // outward bisector
      const na = along(pa, p0).n, nb = along(p0, pb).n
      const bx = na[0] + nb[0], by = na[1] + nb[1], bl = Math.hypot(bx, by)
      const ux = bx / bl, uy = by / bl
      const s: Seg = [[p0[0] - uy * 0.4, p0[1] + ux * 0.4], [p0[0] + uy * 0.4, p0[1] - ux * 0.4]]
      // a buttress straight out along the bisector: a slab on a virtual wall through the corner
      const sg: Seg = [[p0[0] + uy * 0.4, p0[1] - ux * 0.4], [p0[0] - uy * 0.4, p0[1] + ux * 0.4]]
      buttress(brick, sg, 0, 0.8, 1.0, 9.2)
      void s
    }
  }

  // ------------------------------------------------------------ sacristies in the east corners
  for (const sy of [-1, 1]) {
    const y0 = sy * NY, y1 = sy * 10.2
    const r: XY[] = sy < 0 ? rect(QX1, y1, NX1, y0) : rect(QX1, y0, NX1, y1)
    const f = (_x: number, y: number) => 8.5 - ((Math.abs(y) - NY) * 2.9) / (10.2 - NY)
    slopedPrism(brick, metal, r, 0, f, 0.3)
    // east wall: a door and a small window
    const s: Seg = sy < 0 ? [[NX1, y1], [NX1, y0]] : [[NX1, y0], [NX1, y1]]
    const { L: len } = along(s[0], s[1])
    lancet(metal, s, len / 2, 0.55, 0, 1.6, 0.06, 3)
    if (detail) slabOn(shade, s[0], s[1], 0, len, 5.0, 5.5, 0.1, -0.05)
  }

  // ------------------------------------------------------------ flank halls beside the tower
  for (const sy of [-1, 1]) {
    const yi = sy * TY, yo = sy * NY
    const ring: XY[] = [[FX0, yi], [FX1, yi], [FX1, yo], [-19.8, yo], [FX0, sy * 5.1]]
    const r = sy > 0 ? ring : ring.map(([x, y]) => [x, y] as XY).reverse()
    const f = (x: number) => 8.8 + ((x - FX0) * (11.0 - 8.8)) / (FX1 - FX0)
    slopedPrism(brick, metal, r, 0, (x) => f(x), 0.3)
    // a window in the west face, a door in the chamfer? (photos: a lancet on the long face)
    const s: Seg = sy < 0 ? [[-19.8, yo], [FX1, yo]] : [[FX1, yo], [-19.8, yo]]
    const { L: len } = along(s[0], s[1])
    lancet(win, s, len / 2 + (sy < 0 ? 0.2 : -0.2), 0.45, 3.2, 6.0, 0.06, 3)
  }

  // ------------------------------------------------------------ the tower
  const TS = sides(TX0, -TY, TX1, TY)
  walls(brick, rect(TX0, -TY, TX1, TY), 0, T_EAVE)
  walls(metal, rect(TX0 - 0.1, -TY - 0.1, TX1, TY + 0.1), 0, 0.6)
  cap(metal, rect(TX0 - 0.1, -TY - 0.1, TX1, TY + 0.1), 0.6)
  // corner buttresses: at each west corner one facing west and one facing out sideways
  for (const sy of [-1, 1]) {
    const W = TS.W, { L: wl } = along(W[0], W[1])
    const sw = sy > 0 ? 0.05 : wl - 1.05
    buttress(brick, W, sw, sw + 1.0, 1.0, 17.6)
    const side = sy > 0 ? TS.N : TS.S, { L: sl } = along(side[0], side[1])
    const ss = sy > 0 ? sl - 1.0 : 0.0
    buttress(brick, side, ss, ss + 0.95, 1.0, 17.6)
  }
  // string courses and the lozenge frieze under the gables
  const band = (z0: number, z1: number, d: number, p: Part) => walls(p, rect(TX0 - d, -TY - d, TX1 + d, TY + d), z0, z1)
  band(19.1, 19.4, 0.12, brick)
  band(23.75, 24.55, 0.1, shade)
  cap(shade, rect(TX0 - 0.1, -TY - 0.1, TX1 + 0.1, TY + 0.1), 24.55)
  cap(brick, rect(TX0 - 0.12, -TY - 0.12, TX1 + 0.12, TY + 0.12), 19.4)
  // faces: W (portal), S, N, E (above the nave roof)
  for (const [key, s] of Object.entries(TS) as [string, Seg][]) {
    const { L: len } = along(s[0], s[1]), c = len / 2
    // gable wall on the face
    wallSlab(brick, s[0], s[1], [[0, T_EAVE - 0.3], [len, T_EAVE - 0.3], [len, T_EAVE], [c, T_GABLE + 0.15], [0, T_EAVE]], 0.45, -0.4)
    // the gable's lancet and its stepped blind niches
    lancet(metal, s, c, 0.32, 25.4, 27.1, 0.08, 3)
    for (const d of [-1.45, 1.45]) lancet(shade, s, c + d, 0.28, 24.9 + 0.2, 26.4 - Math.abs(d) * 0.2, 0.08, 3)
    if (detail) {
      for (const d of [-2.5, -0.75, 0.75, 2.5]) {
        const zt = T_GABLE - (Math.abs(d) / c) * (T_GABLE - T_EAVE) - 1.0
        if (zt > 25.3) lancet(shade, s, c + d, 0.18, 24.9, zt - 0.3, 0.08, 3)
      }
    }
    // belfry: two lancets with louvres
    for (const d of [-0.95, 0.95]) {
      lancet(shade, s, c + d, 0.68, 19.45, 22.25, 0.05, detail ? 5 : 3)
      lancet(metal, s, c + d, 0.5, 19.7, 22.4, 0.08, detail ? 5 : 3)
      if (detail) for (let z = 20.0; z < 22.4; z += 0.45) rectOn(shade, s[0], s[1], c + d, 0.5, z, z + 0.1, 0.1)
    }
    if (key === 'E') continue
    // clock
    discOn(brick, s[0], s[1], c, 17.0, 1.3, 0.05, detail ? 20 : 14)
    discOn(cream, s[0], s[1], c, 17.0, 1.05, 0.09, detail ? 20 : 14)
    if (detail) {
      const { P, n } = along(s[0], s[1])
      const N: V3 = [n[0], n[1], 0]
      face(metal, [P(c - 0.05, 17.0, 0.12), P(c + 0.05, 17.0, 0.12), P(c + 0.05, 17.8, 0.12), P(c - 0.05, 17.8, 0.12)], N)
      face(metal, [P(c, 16.95, 0.12), P(c + 0.55, 16.7, 0.12), P(c + 0.58, 16.78, 0.12), P(c, 17.05, 0.12)], N)
      for (let k = 0; k < 12; k++) { const a = (k / 12) * 2 * Math.PI; discOn(metal, s[0], s[1], c + Math.cos(a) * 0.88, 17.0 + Math.sin(a) * 0.88, 0.06, 0.11, 4) }
    }
    // the tall window under the clock
    churchWindow(L, s, c, 0.7, 10.9, 13.3, detail)
    if (key === 'W') {
      // the west portal: recessed pointed arch, pale tympanum, dark doors, a gablet over it
      lancet(shade, s, c, 1.5, 0, 4.0, 0.06, detail ? 6 : 4)
      lancet(cream, s, c, 1.05, 4.0, 4.2, 0.1, detail ? 6 : 4)
      rectOn(metal, s[0], s[1], c, 1.05, 0, 4.0, 0.11)
      const { P, n } = along(s[0], s[1])
      wallSlab(brick, s[0], s[1], [[c - 1.5, 4.4], [c + 1.5, 4.4], [c + 1.5, 6.4], [c, 8.9], [c - 1.5, 6.4]], 0.25, -0.05)
      void P; void n
      if (detail) for (const d of [-1.8, 1.8]) slabOn(brick, s[0], s[1], c + d - 0.18, c + d + 0.18, 0, 8.0, 0.3)
    }
  }
  // the helm: four gables, the corners' rhombus faces up to an octagonal ring, then the spire
  {
    const cx = TCX, a = 2.75, k = Math.SQRT1_2
    const G: V3[] = [[TX1, 0, T_GABLE], [cx, TY, T_GABLE], [TX0, 0, T_GABLE], [cx, -TY, T_GABLE]].map(([x, y, z]) => [x === TX1 ? TX1 + 0.05 : x === TX0 ? TX0 - 0.05 : x, y === TY ? TY + 0.05 : y === -TY ? -TY - 0.05 : y, z] as V3) // E, N, W, S
    const C: V3[] = [[TX1 + 0.3, TY + 0.3, T_EAVE - 0.25], [TX0 - 0.3, TY + 0.3, T_EAVE - 0.25], [TX0 - 0.3, -TY - 0.3, T_EAVE - 0.25], [TX1 + 0.3, -TY - 0.3, T_EAVE - 0.25]] // NE, NW, SW, SE
    const ring: V3[] = Array.from({ length: 8 }, (_, i) => { const t = (i / 8) * 2 * Math.PI; return [cx + a * Math.cos(t), a * Math.sin(t), T_RING] as V3 }) // 0 = E, 1 = NE, ...
    for (let q = 0; q < 4; q++) {
      const g0 = G[q], g1 = G[(q + 1) % 4], corner = C[q]
      const r0 = ring[2 * q], rd = ring[2 * q + 1], r1 = ring[(2 * q + 2) % 8]
      const out: V3 = [corner[0] - cx, corner[1], 2]
      face(metal, [corner, g1, rd], out)
      face(metal, [corner, rd, g0], out)
      // the corner hangs out over the gables: its underside and edges
      const dn = (p: V3): V3 => [p[0], p[1], p[2] - 0.12]
      const under: V3 = [-out[0], -out[1], -2]
      face(metal, [dn(corner), dn(g1), dn(rd)], under)
      face(metal, [dn(corner), dn(rd), dn(g0)], under)
      for (const g of [g0, g1]) face(metal, [corner, g, dn(g), dn(corner)], [corner[0] + g[0] - 2 * cx, corner[1] + g[1], 0])
      face(metal, [g0, rd, r0], [r0[0] - cx + rd[0] - cx, r0[1] + rd[1], 2])
      face(metal, [g1, r1, rd], [r1[0] - cx + rd[0] - cx, r1[1] + rd[1], 2])
    }
    // spire: brown to T_PATINA, then patina; ball and cross
    const t = (T_PATINA - T_RING) / (T_TIP - T_RING)
    const mid = ring.map(([x, y]) => [cx + (x - cx) * (1 - t), y * (1 - t), T_PATINA] as V3)
    const seg = (p: Part, r0: V3[], r1: V3[] | V3) => {
      for (let i = 0; i < 8; i++) {
        const j = (i + 1) % 8, nrm: V3 = [Math.cos(((i + 0.5) / 8) * 2 * Math.PI), Math.sin(((i + 0.5) / 8) * 2 * Math.PI), 0.25]
        if (Array.isArray(r1[0])) face(p, [r0[i], r0[j], (r1 as V3[])[j], (r1 as V3[])[i]], nrm)
        else face(p, [r0[i], r0[j], r1 as V3], nrm)
      }
    }
    seg(metal, ring, mid)
    seg(patina, mid, [cx, 0, T_TIP])
    // ball (cream: gilt) and cross
    const B = (z: number, r: number, n = 8) => Array.from({ length: n }, (_, i) => [cx + r * Math.cos((i / n) * 2 * Math.PI), r * Math.sin((i / n) * 2 * Math.PI)] as XY)
    const prof: [number, number][] = [[0.12, T_TIP - 0.1], [0.3, T_TIP + 0.15], [0.38, T_TIP + 0.4], [0.3, T_TIP + 0.65], [0.0, T_TIP + 0.8]]
    for (let i = 0; i + 1 < prof.length; i++) walls(cream, B(prof[i][1], prof[i][0]), prof[i][1], prof[i + 1][1], B(prof[i + 1][1], Math.max(prof[i + 1][0], 0.001)))
    walls(cream, B(0, 0.08, 4), T_TIP + 0.7, T_TIP + 3.0)
    cap(cream, B(0, 0.08, 4), T_TIP + 3.0)
    const arm = detail ? 0.55 : 0.6
    walls(cream, rect(cx - 0.07, -arm, cx + 0.07, arm), T_TIP + 2.0, T_TIP + 2.18)
    cap(cream, rect(cx - 0.07, -arm, cx + 0.07, arm), T_TIP + 2.18)
    if (detail) {
      // finials on the four gable apexes
      for (const g of G) pinnacle(brick, g[0], g[1], 0.35, g[2] - 0.2, g[2] + 0.4, 0.9)
    }
  }

  return [
    { part: brick, material: finish('warnemuende-kirche-brick', 0xa65b46) },
    { part: shade, material: finish('warnemuende-kirche-brick-shade', 0x7f4336) },
    { part: metal, material: finish('warnemuende-kirche-metal', 0x655e52) },
    { part: patina, material: finish('warnemuende-kirche-patina', 0x7fa894) },
    { part: win, material: PALETTE.window },
    { part: cream, material: finish('warnemuende-kirche-cream', 0xe9dfc6) },
  ]
}

await saveLods('rostock-kirche-warnemuende', 'Kirche Warnemünde', build(false), build(true), {
  frame: 'x east, y north, z up; metres; bearing 352.3; origin on the ground at the anchor',
  anchor: [54.176829, 12.084954],
  bearing: 352.3,
}, 6500)
