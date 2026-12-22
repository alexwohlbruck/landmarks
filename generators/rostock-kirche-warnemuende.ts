/**
 * Kirche Warnemünde (Evangelisch-Lutherische Kirche zu Warnemünde),
 * Kirchenplatz, Rostock-Warnemünde: original procedural geometry, CC0-1.0,
 * no textures.  bun generators/rostock-kirche-warnemuende.ts
 *
 * Writes two levels of detail in the same frame:
 * - models/rostock-kirche-warnemuende.glb, the low model;
 * - models/rostock-kirche-warnemuende.detail.glb: the same drawing with
 *   windows, niches, portals and belfry openings cut into the walls (the
 *   low model lays them flat, 6 cm off); the windows' two lights, oculi
 *   and sills, the rose's ten petals, the belfry louvres, the clocks' hands
 *   and hour marks, four stepped niches each side in the tower gables (two
 *   in the low model), the finials, the portal pinnacles, the slits in the
 *   transept gables' blind lancets, the corbels under the eaves and the
 *   lozenges on the friezes.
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
 *      (the transept gable's top: piers with gabled heads, niches with
 *      slits, the dark cross, the shuttered window, the lozenge frieze);
 *    Dreizung, "Kirche Warnemünde 2016.jpg", CC BY 3.0,
 *      https://commons.wikimedia.org/wiki/File:Kirche_Warnem%C3%BCnde_2016.jpg
 *      (from the south-west: tower, nave, south gable; gable top 19.7-19.8
 *      and rose centre 8.9 scaled from the 10.3 m eave);
 *    Lotse, "Kirche Warnemünde, 495-601.jpg", CC BY-SA 3.0,
 *      https://commons.wikimedia.org/wiki/File:Kirche_Warnem%C3%BCnde,_495-601.jpg
 *      (the south side square on: nave bays and windows, the flanking hall's
 *      lean-to falling west, the stepped gable's pier spacing, the rose's
 *      petals over the portal's gablet, the corbels under the eaves, the
 *      buttresses' gabled heads, the two-stage corner buttresses that end
 *      under the eaves);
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
 *    Unukorno, "Kirche Warnemuende 2017.jpg", CC BY 4.0 (the tower close
 *      to: lozenge frieze, stepped niches, the strips framing the belfry,
 *      the buttresses' gabled heads), Frau Grassert,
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
 * under the eaves is drawn as square corbels under a shaded band. The rose's
 * petals have straight-sided heads. No night photo was checked; only the
 * windows glow.
 */
import { Part, type V3, type MaterialSpec } from './mesh'
import { PALETTE, finish } from './palette'
import { cap, rect, walls, type XY } from './chi-aon-center'
import { along, discOn, face, rectOn } from './phl-independence-hall'
import { wallSlab } from './amsterdam-westerkerk'
import { saveLods, slabOn, flatOn, pointedOutline } from './rostock-rathaus'

// ---------------------------------------------------------------- closed kit
// Local versions of the Rostock kit's roof helpers with a real eave (underside parallel to
// the slope, 0.25 below it, and a fascia) instead of a soffit in the roof's
// own plane, which showed from above as a face seen from behind.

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

/** One wall quad from a to b (outward to the right of a→b). */
const wall1 = (p: Part, a: XY, b: XY, z0: number, z1: number) => p.quad([a[0], a[1], z0], [b[0], b[1], z0], [b[0], b[1], z1], [a[0], a[1], z1])

type Layer = { part: Part; material: MaterialSpec }
type Seg = [XY, XY]

// ---------------------------------------------------------------- kit: walls with openings cut into them
// (as in the Heiligen-Geist-Kirche's generator)

/** A recess or opening: a convex outline (s, z) on a wall, `d` deep; `fill` closes its back. */
type Hole = { ring: XY[]; d: number; fill?: Part | null }

/**
 * The low model keeps the same drawing but lays the recesses flat: a panel 6 cm off the wall in place
 * of a hole `d` deep. `back(d)` is where a recess's back lies; what stands in it is placed from there.
 */
let FLAT = false
const back = (d: number) => (FLAT ? 0.06 : -d)

/** Right half of a pointed arch (springing at c+w, zs; apex at c, zs + r). */
function ptArc(c: number, w: number, zs: number, r: number, seg: number): XY[] {
  const R = (w * w + r * r) / (2 * w), xc = c + w - R
  const a1 = Math.acos((c - xc) / R)
  return Array.from({ length: seg + 1 }, (_, k) => [k === seg ? c : xc + R * Math.cos((k / seg) * a1), zs + R * Math.sin((k / seg) * a1)] as XY)
}

/** A pointed opening's outline, counter-clockwise from its lower left corner. */
function ptRing(c: number, w: number, z0: number, zs: number, r: number, seg: number): XY[] {
  const arc = ptArc(c, w, zs, r, seg)
  return [[c - w, z0], [c + w, z0], ...arc, ...arc.slice(0, -1).reverse().map(([a, z]) => [2 * c - a, z] as XY)]
}

/** A round hole's outline. */
const disc = (c: number, z: number, r: number, n: number): XY[] => Array.from({ length: n }, (_, k) => [c + r * Math.cos((k / n) * 2 * Math.PI), z + r * Math.sin((k / n) * 2 * Math.PI)] as XY)

/** The z span of a convex outline at s. */
function span(ring: XY[], s: number): [number, number] {
  let lo = Infinity, hi = -Infinity
  for (let i = 0; i < ring.length; i++) {
    const a = ring[i], b = ring[(i + 1) % ring.length]
    if (Math.min(a[0], b[0]) - 1e-6 > s || Math.max(a[0], b[0]) + 1e-6 < s) continue
    for (const z of Math.abs(b[0] - a[0]) < 1e-6 ? [a[1], b[1]] : [a[1] + ((b[1] - a[1]) * (s - a[0])) / (b[0] - a[0])]) { lo = Math.min(lo, z); hi = Math.max(hi, z) }
  }
  return [lo, hi]
}

/** The upright edge of a flat panel at s, so nobody sees behind it along the wall. */
function jamb(p: Part, P: (s: number, z: number, o: number) => V3, u: XY, s: number, ring: XY[], g: number, o0: number, o1: number) {
  const z = ring.filter((q) => Math.abs(q[0] - s) < 1e-3).map((q) => q[1]), a = Math.min(...z), b = Math.max(...z)
  if (b - a > 0.05) face(p, [P(s, a, o0), P(s, b, o0), P(s, b, o1), P(s, a, o1)], [u[0] * g, u[1] * g, 0])
}

/**
 * The wall on a→b from z0 up to a top line (points (s, z), s ascending, steps allowed), standing
 * `out` from the line, with the holes cut out of it, their reveals in `p` and their backs filled.
 */
function cutWall(p: Part, [a, b]: Seg, out: number, z0: number, top: XY[], all: Hole[], inward = false) {
  const { P, n, u } = along(a, b)
  const N: V3 = inward ? [-n[0], -n[1], 0] : [n[0], n[1], 0]
  const holes = FLAT ? all.filter((h) => !h.fill) : all
  if (FLAT) for (const h of all) if (h.fill) {
    face(h.fill, h.ring.map(([s, z]) => P(s, z, out + 0.06)), N)
    const ss = h.ring.map((q) => q[0])
    for (const [s, g] of [[Math.min(...ss), -1], [Math.max(...ss), 1]]) jamb(h.fill, P, u, s, h.ring, g, out, out + 0.06)
  }
  const cuts = [...new Set([...top, ...holes.flatMap((h) => h.ring)].map((q) => Math.round(q[0] * 1e5) / 1e5))].sort((x, y) => x - y)
  const e = 1e-4
  for (let i = 0; i < cuts.length - 1; i++) {
    const s0 = cuts[i], s1 = cuts[i + 1]
    if (s1 - s0 < 2e-3) continue
    // the top line over this strip
    let t0 = NaN, t1 = NaN
    for (let k = 0; k < top.length - 1; k++) {
      const [x0, y0] = top[k], [x1, y1] = top[k + 1]
      if (x1 - x0 < 1e-6 || x0 > s0 + e || x1 < s1 - e) continue
      t0 = y0 + ((y1 - y0) * (s0 - x0)) / (x1 - x0); t1 = y0 + ((y1 - y0) * (s1 - x0)) / (x1 - x0)
    }
    const on = holes.filter((h) => Math.min(...h.ring.map((q) => q[0])) < s0 + e && Math.max(...h.ring.map((q) => q[0])) > s1 - e)
      .map((h) => { const l = span(h.ring, s0 + e), r = span(h.ring, s1 - e); return [l[0], r[0], l[1], r[1]] })
      .sort((x, y) => x[0] + x[1] - y[0] - y[1])
    let l = z0, r = z0
    for (const [lo0, lo1, hi0, hi1] of [...on, [t0, t1, 0, 0]]) {
      if (lo0 - l > 1e-3 || lo1 - r > 1e-3) face(p, [P(s0, l, out), P(s1, r, out), P(s1, lo1, out), P(s0, lo0, out)].filter((q, k, all) => { const w = all[(k + 1) % 4]; return Math.hypot(q[0] - w[0], q[1] - w[1], q[2] - w[2]) > 1e-3 }), N)
      l = hi0; r = hi1
    }
  }
  if (inward) return
  for (const h of holes) {
    const c: XY = [h.ring.reduce((t, q) => t + q[0], 0) / h.ring.length, h.ring.reduce((t, q) => t + q[1], 0) / h.ring.length]
    for (let i = 0; i < h.ring.length; i++) {
      const q = h.ring[i], w = h.ring[(i + 1) % h.ring.length]
      let nx = w[1] - q[1], nz = q[0] - w[0]
      if (nx * (c[0] - q[0]) + nz * (c[1] - q[1]) < 0) { nx = -nx; nz = -nz }
      face(p, [P(q[0], q[1], out), P(w[0], w[1], out), P(w[0], w[1], out - h.d), P(q[0], q[1], out - h.d)], [u[0] * nx, u[1] * nx, nz])
    }
    if (h.fill) face(h.fill, h.ring.map(([s, z]) => P(s, z, out - h.d)), N)
  }
}

/** The body behind a gable wall's free top: its thickness `t`, its back from zb up, and tile coping on the slopes. */
function gableBack(brick: Part, roof: Part, [a, b]: Seg, top: XY[], t: number, zb: number, copeFlat: Part = brick) {
  const { P, n, u } = along(a, b)
  const B: V3 = [-n[0], -n[1], 0]
  const q0 = top[0], q1 = top[top.length - 1]
  if (q0[1] > zb) face(brick, [P(q0[0], zb, 0), P(q0[0], q0[1], 0), P(q0[0], q0[1], -t), P(q0[0], zb, -t)], [-u[0], -u[1], 0])
  if (q1[1] > zb) face(brick, [P(q1[0], zb, 0), P(q1[0], q1[1], 0), P(q1[0], q1[1], -t), P(q1[0], zb, -t)], [u[0], u[1], 0])
  const isStep = (i: number) => i >= 0 && i < top.length - 1 && top[i + 1][0] - top[i][0] < 1e-6
  for (let i = 0; i < top.length - 1; i++) {
    let [s0, y0] = top[i], [s1, y1] = top[i + 1]
    const step = s1 - s0 < 1e-6
    const up: V3 = step ? [u[0] * (y0 - y1), u[1] * (y0 - y1), 0] : [u[0] * (y0 - y1), u[1] * (y0 - y1), s1 - s0]
    face(brick, [P(s0, y0, 0), P(s1, y1, 0), P(s1, y1, -t), P(s0, y0, -t)], up)
    if (step) continue
    if (Math.max(y0, y1) > zb) face(brick, [P(s0, zb, -t), P(s1, zb, -t), P(s1, y1, -t), P(s0, y0, -t)], B)
    if (Math.abs(y1 - y0) < 0.05) { slabOn(copeFlat, a, b, s0 - 0.08, s1 + 0.08, y0 - 0.02, y0 + 0.2, 0.1, -t - 0.1); continue }
    // coping: a strip 0.16 thick on the slope, its lower end run into the step beside it
    const sl = (y1 - y0) / (s1 - s0)
    if (isStep(i - 1) && sl > 0) { s0 -= 0.1; y0 -= 0.1 * sl }
    if (isStep(i + 1) && sl < 0) { s1 += 0.1; y1 += 0.1 * sl }
    const h = 0.16 * Math.hypot(1, (y1 - y0) / (s1 - s0)), f = 0.12, k = -t - 0.1
    face(roof, [P(s0, y0 + h, f), P(s1, y1 + h, f), P(s1, y1 + h, k), P(s0, y0 + h, k)], up)
    face(roof, [P(s0, y0, f), P(s1, y1, f), P(s1, y1, k), P(s0, y0, k)], [-up[0], -up[1], -up[2]])
    face(roof, [P(s0, y0, f), P(s1, y1, f), P(s1, y1 + h, f), P(s0, y0 + h, f)], [n[0], n[1], 0])
    face(roof, [P(s0, y0, k), P(s1, y1, k), P(s1, y1 + h, k), P(s0, y0 + h, k)], B)
    for (const [s, y, g] of [[s0, y0, -1], [s1, y1, 1]]) face(roof, [P(s, y, f), P(s, y + h, f), P(s, y + h, k), P(s, y, k)], [u[0] * g, u[1] * g, 0])
  }
}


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

/**
 * Height of the helm's lower plane over a tower face, `s` from its middle: the plane through the corner
 * (out by `oc`), the gable's apex (out by `og`) and the ring's diagonal point, 6 cm under its skin.
 */
function helmAt(h: number, oc: number, og: number, s: number) {
  const A = [h + oc, oc, T_EAVE - 0.25], B = [0, og, T_GABLE], q = 2.75 * Math.SQRT1_2, C = [q, q - h, T_RING]
  const e = [B[0] - A[0], B[1] - A[1], B[2] - A[2]], f = [C[0] - A[0], C[1] - A[1], C[2] - A[2]]
  const n = [e[1] * f[2] - e[2] * f[1], e[2] * f[0] - e[0] * f[2], e[0] * f[1] - e[1] * f[0]]
  return A[2] - (n[0] * (s - A[0]) + n[1] * (0 - A[1])) / n[2] - 0.06
}

/** The four faces of a CCW box as segments. */
function sides(x0: number, y0: number, x1: number, y1: number): { S: Seg; E: Seg; N: Seg; W: Seg } {
  return { S: [[x0, y0], [x1, y0]], E: [[x1, y0], [x1, y1]], N: [[x1, y1], [x0, y1]], W: [[x0, y1], [x0, y0]] }
}

/** A flat pointed (equilateral) panel on a wall: half-width w, sill z0, springing zs. */
function lancet(p: Part, s: Seg, c: number, w: number, z0: number, zs: number, out = 0.06, seg = 5) {
  flatOn(p, s[0], s[1], pointedOutline(c, w, z0, zs, w * Math.sqrt(3), seg), out)
}

/** A prism whose top follows z = f(x, y) (a sloped lean-to); walls in `wall`, top in `top`. */
function slopedPrism(wall: Part, top: Part, r: XY[], z0: number, f: (x: number, y: number) => number, over = 0, free: (q: XY) => XY = (q) => q) {
  for (let i = 0; i < r.length; i++) {
    const a = r[i], b = r[(i + 1) % r.length]
    wall.quad([a[0], a[1], z0], [b[0], b[1], z0], [b[0], b[1], f(b[0], b[1])], [a[0], a[1], f(a[0], a[1])])
  }
  // the roof plane, grown by `over` outwards
  const c = r.reduce((s, q) => [s[0] + q[0] / r.length, s[1] + q[1] / r.length], [0, 0])
  const g = r.map(([x, y]) => { const dx = x - c[0], dy = y - c[1], l = Math.hypot(dx, dy) || 1; return free([x + (dx / l) * over, y + (dy / l) * over]) })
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

/**
 * A buttress on wall s at s0..s1, d deep in its lower stage and 0.65 d above the set-off, its top at z1
 * at the wall: a little gabled head, or a plain slope. `I` is how far it runs into the wall.
 */
function buttress(L: Layers, s: Seg, s0: number, s1: number, d: number, z1: number, gabled = true, I = -0.05) {
  const { P, n, u } = along(s[0], s[1]), p = L.brick
  const zs = z1 * 0.45, d2 = d * 0.65, top = z1 - (gabled ? (s1 - s0) * 0.75 : 1.0)
  slabOn(p, s[0], s[1], s0, s1, 0, zs, d, I, false, false)
  // set-off: sloped from d to d2
  face(L.shade, [P(s0, zs, d), P(s1, zs, d), P(s1, zs + 0.5, d2), P(s0, zs + 0.5, d2)], [n[0], n[1], 1])
  for (const [e, g] of [[s0, -1], [s1, 1]]) face(p, [P(e, zs, I), P(e, zs, d), P(e, zs + 0.5, d2), P(e, zs + 0.5, I)], [u[0] * g, u[1] * g, 0])
  slabOn(p, s[0], s[1], s0, s1, zs + 0.5, top, d2, I, false, false)
  if (gabled) { saddle(L, s, s0, s1, top, z1, d2, I); return }
  face(L.shade, [P(s0, top, d2), P(s1, top, d2), P(s1, z1, I), P(s0, z1, I)], [n[0], n[1], 1])
  for (const [e, g] of [[s0, -1], [s1, 1]]) face(p, [P(e, top, I), P(e, top, d2), P(e, z1, I)], [u[0] * g, u[1] * g, 0])
}

/** A little saddle roof over s0..s1, its ridge running out from the wall: brick gables, darker tiles. */
function saddle(L: Layers, s: Seg, s0: number, s1: number, z: number, zr: number, o1: number, o0: number) {
  const { P, n, u } = along(s[0], s[1]), m = (s0 + s1) / 2
  for (const [o, g] of [[o1, 1], [o0, -1]]) face(L.brick, [P(s0, z, o), P(s1, z, o), P(m, zr, o)], [n[0] * g, n[1] * g, 0])
  for (const [e, g] of [[s0, -1], [s1, 1]]) face(L.shade, [P(e, z, o1), P(e, z, o0), P(m, zr, o0), P(m, zr, o1)], [u[0] * g, u[1] * g, 0.6])
}

/** A frieze on a wall: a darker band; the detail model hangs its corbels under it, or sets pale lozenges on it. */
function frieze(L: Layers, s: Seg, a: number, b: number, z0: number, z1: number, kind: 'corbels' | 'lozenges', detail: boolean) {
  slabOn(L.shade, s[0], s[1], a, b, z0, z1, 0.12, -0.05)
  if (!detail) return
  const { P, n } = along(s[0], s[1]), k = Math.max(1, Math.round((b - a) / 0.46)), w = (b - a) / k
  for (let i = 0; i < k; i++) {
    const m = a + (i + 0.5) * w
    if (kind === 'corbels') slabOn(L.shade, s[0], s[1], m - w * 0.27, m + w * 0.27, z0 - 0.28, z0, 0.12, 0, false)
    else { const zm = (z0 + z1) / 2, r = (z1 - z0) / 2 - 0.07; face(L.brick, [P(m - w * 0.36, zm, 0.18), P(m, zm - r, 0.18), P(m + w * 0.36, zm, 0.18), P(m, zm + r, 0.18)], [n[0], n[1], 0]) }
  }
}

/** A proud gabled portal bay: a deep pointed arch with a pale tympanum over dark doors, darker tiles on its gablet. */
function portal(L: Layers, s: Seg, c: number, hw: number, z1: number, z2: number, o: number, arch: [number, number, number], door: [number, number, number], detail: boolean) {
  const { P, n, u } = along(s[0], s[1]), N: V3 = [n[0], n[1], 0], seg = detail ? 6 : 3, d = o - 0.16
  cutWall(L.brick, s, o, 0, [[c - hw, z1], [c, z2], [c + hw, z1]], [{ ring: ptRing(c, arch[0], 0, arch[1], arch[2], seg), d, fill: L.shade }])
  for (const g of [-1, 1]) {
    const e = c + g * hw
    face(L.brick, [P(e, 0, -0.05), P(e, 0, o), P(e, z1, o), P(e, z1, -0.05)], [u[0] * g, u[1] * g, 0])
    // tiles on the gablet, with a moulded edge down its front
    const f = o + 0.08, k = 0.2
    const up: V3 = [u[0] * g * (z2 - z1), u[1] * g * (z2 - z1), hw], dn: V3 = [-up[0], -up[1], -up[2]]
    face(L.shade, [P(e, z1, f), P(c, z2, f), P(c, z2, -0.05), P(e, z1, -0.05)], up)
    face(L.shade, [P(e, z1, f), P(c, z2, f), P(c, z2 - k * 1.4, f), P(e, z1 - k * 1.4, f)], N)
    face(L.shade, [P(e, z1 - k * 1.4, f), P(c, z2 - k * 1.4, f), P(c, z2 - k * 1.4, o), P(e, z1 - k * 1.4, o)], dn)
    face(L.shade, [P(e, z1 - k * 1.4, o), P(e, z1 - k * 1.4, f), P(e, z1, f), P(e, z1, o)], [u[0] * g, u[1] * g, 0])
  }
  const B = o + back(d) + 0.06
  face(L.cream, ptRing(c, door[0], door[1], door[1] + 0.15, door[2], seg).map(([x, z]) => P(x, z, B)), N)
  rectOn(L.metal, s[0], s[1], c, door[0], 0, door[1], B)
}

/** A small square pinnacle: shaft w wide from z0 to z1, pyramid cap h high; its foot closed where it overhangs. */
function pinnacle(p: Part, x: number, y: number, w: number, z0: number, z1: number, h: number, foot = false) {
  const r = rect(x - w / 2, y - w / 2, x + w / 2, y + w / 2)
  walls(p, r, z0, z1)
  if (foot) cap(p, r, z0, false)
  for (let i = 0; i < 4; i++) { const a = r[i], b = r[(i + 1) % 4]; p.tri([a[0], a[1], z1], [b[0], b[1], z1], [x, y, z1 + h]) }
}

/**
 * The transept's stepped gable wall on segment s, from the ground up: eight piers stepping up to the
 * middle pair, blind lancets in the panels, the rose window and the portal under it.
 */
function steppedGable(L: Layers, s: Seg, detail: boolean) {
  const { brick, shade, win, metal } = L
  const { P, n, L: len } = along(s[0], s[1]), N: V3 = [n[0], n[1], 0], c = len / 2, seg = detail ? 5 : 2
  // piers (offset from centre, top), panels between them (top)
  const piers: [number, number][] = [[1.3, 19.8], [3.0, 17.8], [4.6, 15.8], [6.15, 13.6]]
  const panels: [number, number, number][] = [[0, 1.3, 18.9], [1.3, 3.0, 17.0], [3.0, 4.6, 15.0], [4.6, 6.5, 12.8]]
  const half = panels.slice().reverse().flatMap(([a, b, z]) => [[c - b, z], [c - a, z]] as XY[]).slice(0, -1) // the left steps
  const top: XY[] = [...half, ...half.slice().reverse().map(([x, z]) => [2 * c - x, z] as XY)]
  const d = 0.22, B = back(d), holes: Hole[] = []
  for (const [a, b, z] of panels) {
    if (a === 0) continue
    for (const g of [-1, 1]) {
      const m = c + g * (a + Math.min(b, 6.15)) / 2, w = 0.42, zb = Math.max(z - 4.0, EAVE + 0.95), zs = z - 0.6 - w * 1.6
      holes.push({ ring: ptRing(m, w, zb, zs, w * 1.6, seg), d, fill: shade })
      if (detail && z > 13) rectOn(metal, s[0], s[1], m, 0.08, zb + 0.35, zs + 0.1, B + 0.06)
    }
  }
  // the middle panel: a tall blind arch with a dark cross over a shuttered opening
  holes.push({ ring: ptRing(c, 0.92, 13.6, 16.9, 1.5, detail ? 6 : 3), d, fill: shade })
  face(metal, ptRing(c, 0.4, 13.75, 15.0, 0.22, 3).map(([x, z]) => P(x, z, B + 0.06)), N)
  rectOn(metal, s[0], s[1], c, 0.07, 15.6, 17.75, B + 0.06)
  for (const g of [-1, 1]) rectOn(metal, s[0], s[1], c + g * 0.34, 0.27, 16.83, 16.97, B + 0.06)
  // the rose window
  const R = 1.6, zr = 9.1
  holes.push({ ring: disc(c, zr, R, detail ? 20 : 10), d: 0.4, fill: win })
  cutWall(brick, s, 0, 0, top, holes)
  gableBack(brick, brick, s, top, 0.6, EAVE - 0.6)
  {
    const q = detail ? 20 : 10, at = (r: number, k: number, o: number, m = q): V3 => P(c + r * Math.cos((k / m) * 2 * Math.PI), zr + r * Math.sin((k / m) * 2 * Math.PI), o)
    const o = FLAT ? 0.12 : 0.06 // its moulded ring
    for (let k = 0; k < q; k++) face(shade, [at(R - (FLAT ? 0.06 : 0), k, o), at(R + 0.24, k, o), at(R + 0.24, k + 1, o), at(R - (FLAT ? 0.06 : 0), k + 1, o)], N)
    // tracery: ten petals round a hub, their heads at the rim
    const T = back(0.4) + (FLAT ? 0.06 : 0.12), strip = (a: XY, b: XY, w: number) => {
      const l = Math.hypot(b[0] - a[0], b[1] - a[1]), x = (-(b[1] - a[1]) / l) * w, z = ((b[0] - a[0]) / l) * w
      face(shade, [P(a[0] + x, a[1] + z, T), P(a[0] - x, a[1] - z, T), P(b[0] - x, b[1] - z, T), P(b[0] + x, b[1] + z, T)], N)
    }
    const pt = (r: number, k: number): XY => [c + r * Math.cos((k / 10) * 2 * Math.PI), zr + r * Math.sin((k / 10) * 2 * Math.PI)]
    if (detail) for (let k = 0; k < 10; k++) {
      strip(pt(0.3, k), pt(1.12, k), 0.05)
      strip(pt(1.12, k), pt(1.5, k + 0.25), 0.05); strip(pt(1.5, k + 0.25), pt(1.5, k + 0.75), 0.05); strip(pt(1.5, k + 0.75), pt(1.12, k + 1), 0.05)
    } else for (let k = 0; k < 5; k++) strip(pt(R - 0.06, k), pt(R - 0.06, k + 5), 0.06)
    if (detail) discOn(shade, s[0], s[1], c, zr, 0.34, T + 0.06, 10)
  }
  // piers with little gabled heads
  for (const [e, zt] of piers) for (const g of [-1, 1]) {
    const m = c + g * e, w = 0.275
    slabOn(brick, s[0], s[1], m - w, m + w, EAVE + 0.2, zt - 0.6, 0.25, -0.6, false)
    saddle(L, s, m - w, m + w, zt - 0.6, zt, 0.25, -0.6)
  }
  // friezes under the panels, stepping up to the middle
  for (const g of [-1, 1]) {
    const at = (a: number, b: number): [number, number] => (g < 0 ? [c - b, c - a] : [c + a, c + b])
    frieze(L, s, ...at(3.3, 5.85), 10.65, 11.05, 'lozenges', detail)
    frieze(L, s, ...at(1.6, 2.7), 12.45, 12.85, 'lozenges', detail)
  }
  frieze(L, s, c - 1.0, c + 1.0, 12.95, 13.4, 'lozenges', detail)
  // the portal under its gablet, with pinnacles
  portal(L, s, c, 1.65, 4.3, 6.0, 0.5, [1.2, 2.6, 1.9], [0.92, 2.75, 1.35], detail)
  if (detail) {
    for (const e of [-1.65, 1.65]) { const q = P(c + e, 0, 0.3); pinnacle(brick, q[0], q[1], 0.4, 4.0, 5.2, 0.8, true) }
    const q = P(c, 0, 0.28); pinnacle(brick, q[0], q[1], 0.42, 5.7, 6.5, 0.75)
  }
}

type Layers = { brick: Part; shade: Part; metal: Part; patina: Part; win: Part; cream: Part }

/**
 * A tall two-light window as a hole: in the detail model brick tracery stands in the recess, with two
 * pointed lights under an oculus; the low model lays a glass panel in a darker frame.
 */
function churchWindow(L: Layers, s: Seg, c: number, w: number, z0: number, zs: number, detail: boolean): Hole {
  const { P, n } = along(s[0], s[1]), N: V3 = [n[0], n[1], 0], d = 0.4, r = w * 1.6, B = back(d) + 0.06
  const glass = (ring: XY[]) => face(L.win, ring.map(([x, z]) => P(x, z, B)), N)
  if (detail) {
    for (const g of [-1, 1]) glass(ptRing(c + (g * w) / 2, w / 2 - 0.09, z0 + 0.1, zs - 0.15, w * 0.62, 4))
    glass(disc(c, zs + r * 0.5, w * 0.36, 10))
    slabOn(L.shade, s[0], s[1], c - w - 0.2, c + w + 0.2, z0 - 0.24, z0 + 0.06, 0.16, -0.37)
  } else {
    glass(ptRing(c, w - 0.14, z0 + 0.14, zs, r - 0.2, 3))
    rectOn(L.shade, s[0], s[1], c, 0.07, z0, zs + r * 0.2, B + 0.06)
  }
  return { ring: ptRing(c, w, z0, zs, r, detail ? 6 : 3), d, fill: L.shade }
}

function build(detail: boolean): Layer[] {
  const brick = new Part(), shade = new Part(), metal = new Part(), patina = new Part(), win = new Part(), cream = new Part()
  const L: Layers = { brick, shade, metal, patina, win, cream }
  FLAT = !detail
  const flat = (s: Seg, z: number): XY[] => [[0, z], [along(s[0], s[1]).L, z]]

  // ------------------------------------------------------------ nave and transept bodies
  // (the east wall 6 cm in, clear of the roof's end in the same plane)
  for (const x of [NX0, NX1 - 0.06]) wall1(brick, [x, x === NX0 ? NY : -NY], [x, x === NX0 ? -NY : NY], 0, EAVE)
  wall1(brick, [QX1, -QY], [QX1, QY], 0, EAVE)
  // (its east end stops flush at the apse, whose slopes run on from it without a step; roofX adds 0.2)
  roofX(metal, null, NX0 + 0.4, NX1 - 0.2, -NY, NY, EAVE, RIDGE, 0.4, [false, false])
  roofY(metal, null, QX0, QX1, -QY + 0.65, QY - 0.65, EAVE, RIDGE, 0.4, [false, false])
  // granite plinth (in the metal's dark grey) and the corbelled friezes under the eaves
  for (const r of [rect(NX0, -NY, NX1, NY), rect(QX0, -QY, QX1, QY)]) {
    const g = r.map(([x, y]) => [x + Math.sign(x - (r[0][0] + r[2][0]) / 2) * 0.1, y + Math.sign(y - (r[0][1] + r[2][1]) / 2) * 0.1] as XY)
    walls(metal, g, 0, 0.6)
    cap(metal, g, 0.6)
  }
  for (const s of [
    [[NX0 + 0.08, -NY], [QX0, -NY]], [[QX1, -NY], [NX1 + 0.06, -NY]], [[NX1 + 0.06, NY], [QX1, NY]], [[QX0, NY], [NX0 + 0.08, NY]],
    [[QX0, QY + 0.12], [QX0, NY]], [[QX0, -NY], [QX0, -QY - 0.12]], [[QX1, -QY - 0.12], [QX1, -NY]], [[QX1, NY], [QX1, QY + 0.12]],
  ] as Seg[]) frieze(L, s, 0, along(s[0], s[1]).L, EAVE - 0.7, EAVE - 0.25, 'corbels', detail) // its top stays under the roof plane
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
    cutWall(brick, s, 0, 0, flat(s, EAVE), [-14.9, -9.4, -4.1].map((x) => churchWindow(L, s, S(x), 1.0, 3.5, 7.1, detail)))
    for (const x of [-12.2, -6.6]) buttress(L, s, S(x) - 0.4, S(x) + 0.4, 1.0, 9.1)
    // the corner pier at the west gable, its gabled head level with the eave (Lotse)
    const sc = S(-17.8)
    slabOn(brick, s[0], s[1], sc - 0.5, sc + 0.5, 0, EAVE - 0.3, 1.0, -0.12, false)
    saddle(L, s, sc - 0.5, sc + 0.5, EAVE - 0.3, EAVE + 0.55, 1.0, -0.12)
    // the east bay: nave wall between transept and apse is behind the sacristies
  }

  // transept gables (south and north) and the transept's west-face windows
  steppedGable(L, QS.S, detail)
  steppedGable(L, QS.N, detail)
  cutWall(brick, QS.W, 0, 0, flat(QS.W, EAVE), [9.25, -9.25].map((y) => churchWindow(L, QS.W, QY - y, 1.0, 3.5, 7.1, detail)))
  // diagonal buttresses at the transept's corners, in two stages with sloped tops under the eaves
  for (const [x, y] of [[QX0, -QY], [QX1, -QY], [QX1, QY], [QX0, QY]] as XY[]) {
    const nx = Math.sign(x - QC) * Math.SQRT1_2, ny = Math.sign(y) * Math.SQRT1_2, h = 0.55
    buttress(L, [[x + ny * h, y - nx * h], [x - ny * h, y + nx * h]], 0, 2 * h, 1.25, 9.9, false, -0.8)
  }
  {
    // the tall pier at the south-east corner (Beck, Jan Rehschuh): a chimney with a gabled cap,
    // rising through the eave behind the gable
    const x0 = QX1 - 1.2, y0 = -QY + 0.9
    walls(brick, rect(x0, y0, x0 + 1.1, y0 + 1.1), EAVE - 1, 17.3)
    for (const [a, b, c2] of [[[x0, y0], [x0 + 1.1, y0], [x0 + 0.55, y0 + 0.55]], [[x0 + 1.1, y0], [x0 + 1.1, y0 + 1.1], [x0 + 0.55, y0 + 0.55]], [[x0 + 1.1, y0 + 1.1], [x0, y0 + 1.1], [x0 + 0.55, y0 + 0.55]], [[x0, y0 + 1.1], [x0, y0], [x0 + 0.55, y0 + 0.55]]] as [XY, XY, XY][]) brick.tri([a[0], a[1], 17.3], [b[0], b[1], 17.3], [c2[0], c2[1], 18.2])
  }

  // ------------------------------------------------------------ apse
  {
    // (the ring's closing side lies inside the nave)
    const open = (p: Part, r: XY[], z0: number, z1: number) => { for (let i = 0; i + 1 < r.length; i++) wall1(p, r[i], r[i + 1], z0, z1) }
    for (let i = 0; i + 1 < APSE.length; i++) { // the top stays under the roof plane; windows in the three eastern faces
      const s: Seg = [APSE[i], APSE[i + 1]], len = along(s[0], s[1]).L
      cutWall(brick, s, 0, 0, flat(s, EAVE - 0.2), i > 0 && i < 4 ? [churchWindow(L, s, len / 2, 0.8, 3.4, 7.3, detail)] : [])
      if (detail) for (let k = 0.4; k < len - 0.2; k += 0.46) slabOn(shade, s[0], s[1], k - 0.12, k + 0.12, EAVE - 1.03, EAVE - 0.75, 0.12, 0, false)
    }
    const pa = APSE.map(([x, y]) => [x + (x > 15.5 ? 0.1 : 0), y + Math.sign(y) * 0.1] as XY)
    open(metal, pa, 0, 0.6)
    cap(metal, pa, 0.6)
    const fa = APSE.map(([x, y]) => [x + (x > 15.5 ? 0.12 : 0), y + Math.sign(y) * 0.12] as XY)
    open(shade, fa, EAVE - 0.75, EAVE - 0.45)
    cap(shade, fa, EAVE - 0.45)
    // the roof: a half-pyramid to the nave ridge, overhanging 0.4
    const apex: V3 = [15.4, 0, RIDGE]
    const ov = APSE.map(([x, y]) => { const dx = x - 15.4, dy = y, l = Math.hypot(dx, dy); return [x + (dx / l) * 0.4, y + (dy / l) * 0.4] as XY })
    const ze = EAVE - 0.4 * ((RIDGE - EAVE) / NY) // the nave eave's height
    for (let i = 0; i + 1 < ov.length; i++) {
      const a = ov[i], b = ov[i + 1]
      face(metal, [[a[0], a[1], ze], [b[0], b[1], ze], apex], [((a[0] + b[0]) / 2 - 15.4), (a[1] + b[1]) / 2, 2])
      const t = ROOF_T, m: V3 = [(a[0] + b[0]) / 2 - 15.4, (a[1] + b[1]) / 2, 0]
      face(metal, [[a[0], a[1], ze - t], [b[0], b[1], ze - t], [APSE[i + 1][0], APSE[i + 1][1], EAVE - t], [APSE[i][0], APSE[i][1], EAVE - t]], [0, 0, -1])
      face(metal, [[a[0], a[1], ze - t], [b[0], b[1], ze - t], [b[0], b[1], ze], [a[0], a[1], ze]], m)
    }
    // buttresses at the angles
    for (let i = 1; i < 5; i++) {
      const p0 = APSE[i], pa = APSE[i - 1], pb = APSE[i + 1]
      // outward bisector
      const na = along(pa, p0).n, nb = along(p0, pb).n
      const bx = na[0] + nb[0], by = na[1] + nb[1], bl = Math.hypot(bx, by)
      const ux = bx / bl, uy = by / bl
      // a buttress straight out along the bisector: a slab on a virtual wall through the corner
      const sg: Seg = [[p0[0] + uy * 0.4, p0[1] - ux * 0.4], [p0[0] - uy * 0.4, p0[1] + ux * 0.4]]
      buttress(L, sg, 0, 0.8, 1.0, 9.0, true, -0.3)
    }
  }

  // ------------------------------------------------------------ sacristies in the east corners
  for (const sy of [-1, 1]) {
    const y0 = sy * NY, y1 = sy * 10.2
    const r: XY[] = sy < 0 ? rect(QX1, y1, NX1, y0) : rect(QX1, y0, NX1, y1)
    const f = (_x: number, y: number) => 8.5 - ((Math.abs(y) - NY) * 2.9) / (10.2 - NY)
    slopedPrism(brick, metal, r, 0, f, 0.3, ([x, y]) => [Math.max(x, QX1 - 0.1), sy * Math.max(Math.abs(y), NY - 0.1)])
    // east wall: a door and a small window
    const s: Seg = sy < 0 ? [[NX1, y1], [NX1, y0]] : [[NX1, y0], [NX1, y1]]
    const { L: len } = along(s[0], s[1])
    lancet(metal, s, len / 2, 0.55, 0, 1.6, 0.06, 3)
    if (detail) slabOn(shade, s[0], s[1], -0.07, len + 0.07, 5.0, 5.5, 0.1, -0.05)
  }

  // ------------------------------------------------------------ flank halls beside the tower
  for (const sy of [-1, 1]) {
    const yi = sy * TY, yo = sy * NY
    const ring: XY[] = [[FX0, yi], [FX1, yi], [FX1, yo], [-19.8, yo], [FX0, sy * 5.1]]
    const r = sy > 0 ? ring : ring.map(([x, y]) => [x, y] as XY).reverse()
    const f = (x: number) => 8.8 + ((x - FX0) * (11.0 - 8.8)) / (FX1 - FX0)
    // (the eave runs in behind the corner pier, so it does not cut through the pier's head)
    slopedPrism(brick, metal, r, 0, (x) => f(x), 0.3, ([x, y]) => [Math.min(x, FX1 + 0.1), sy * Math.min(Math.max(Math.abs(y), TY - 0.1), x > -18 ? NY - 0.08 : 99)])
    // a window in the west face, a door in the chamfer? (photos: a lancet on the long face)
    const s: Seg = sy < 0 ? [[-19.8, yo], [FX1, yo]] : [[FX1, yo], [-19.8, yo]]
    const { L: len } = along(s[0], s[1])
    lancet(win, s, len / 2 + (sy < 0 ? 0.2 : -0.2), 0.45, 3.2, 6.0, 0.06, 3)
  }

  // ------------------------------------------------------------ the tower
  const TS = sides(TX0, -TY, TX1, TY)
  walls(metal, rect(TX0 - 0.1, -TY - 0.1, TX1 - 0.1, TY + 0.1), 0, 0.6)
  cap(metal, rect(TX0 - 0.1, -TY - 0.1, TX1 - 0.1, TY + 0.1), 0.6)
  // corner buttresses: at each west corner one facing west and one facing out sideways
  for (const sy of [-1, 1]) {
    const W = TS.W, { L: wl } = along(W[0], W[1])
    const sw = sy > 0 ? 0.05 : wl - 1.05
    buttress(L, W, sw, sw + 1.0, 1.0, 17.6)
    const side = sy > 0 ? TS.N : TS.S, { L: sl } = along(side[0], side[1])
    const ss = sy > 0 ? sl - 1.0 : 0.0
    buttress(L, side, ss, ss + 0.95, 1.0, 17.6)
  }
  // string courses and the lozenge frieze under the gables
  const band = (z0: number, z1: number, d: number, p: Part) => walls(p, rect(TX0 - d, -TY - d, TX1 + d, TY + d), z0, z1)
  band(19.1, 19.4, 0.12, brick)
  band(23.75, 24.55, 0.12, shade)
  const ledge = rect(TX0 - 0.12, -TY - 0.12, TX1 + 0.12, TY + 0.12)
  cap(shade, ledge, 24.55)
  cap(shade, ledge, 23.75, false)
  cap(brick, ledge, 19.4)
  cap(brick, ledge, 19.1, false)
  if (detail) for (const s of Object.values(TS)) {
    // the lozenge frieze, and the strips framing the belfry stage
    const { P, n, L: len } = along(s[0], s[1]), k = 15, w = len / k
    for (let i = 0; i < k; i++) { const m = (i + 0.5) * w; face(brick, [P(m - w * 0.36, 24.15, 0.18), P(m, 23.85, 0.18), P(m + w * 0.36, 24.15, 0.18), P(m, 24.45, 0.18)], [n[0], n[1], 0]) }
    for (const a of [0, len - 0.6]) slabOn(brick, s[0], s[1], a, a + 0.6, 19.4, 23.75, 0.1, -0.05, false, false)
  }
  // faces: W (portal), S, N, E (above the nave roof)
  for (const [key, s] of Object.entries(TS) as [string, Seg][]) {
    const { L: len } = along(s[0], s[1]), c = len / 2
    const seg = detail ? 5 : 2
    // the gable's slopes: where the helm's planes meet the wall
    const hx = key === 'E' || key === 'W' ? TY : (TX1 - TX0) / 2
    const zc = helmAt(hx, 0.3, 0.05, hx), zg = helmAt(hx, 0.3, 0.05, 0)
    const line = (d: number) => zg + ((zc - zg) * Math.abs(d)) / hx
    const holes: Hole[] = []
    // the gable's lancet and its stepped blind niches
    holes.push({ ring: ptRing(c, 0.32, 25.4, 26.9, 0.5, seg), d: 0.2, fill: metal })
    for (const d of detail ? [0.78, 1.36, 1.94, 2.52] : [0.95, 1.8]) for (const g of [-1, 1]) {
      const w = detail ? 0.16 : 0.24, zt = line(d + w) - 0.6, zb = Math.max(24.95, zt - 1.35)
      holes.push({ ring: ptRing(c + g * d, w, zb, zt - 0.25, 0.25, detail ? 3 : 2), d: 0.15, fill: shade })
    }
    // belfry: two lancets with louvres
    for (const d of [-0.95, 0.95]) {
      holes.push({ ring: ptRing(c + d, 0.62, 19.7, 22.0, 1.05, seg), d: 0.4, fill: metal })
      if (detail) for (let z = 19.95; z < 22.3; z += 0.4) slabOn(shade, s[0], s[1], c + d - 0.62, c + d + 0.62, z, z + 0.1, -0.22, -0.4, true, true, false)
    }
    // the tall window under the clock
    if (key !== 'E') holes.push(churchWindow(L, s, c, 0.75, 10.9, 13.2, detail))
    cutWall(brick, s, 0, 0, [[0, zc], [c, zg], [len, zc]], holes)
    if (key === 'E') continue
    // clock
    discOn(brick, s[0], s[1], c, 17.0, 1.3, 0.06, detail ? 20 : 14)
    discOn(cream, s[0], s[1], c, 17.0, 1.05, 0.12, detail ? 20 : 14)
    if (detail) {
      const { P, n } = along(s[0], s[1])
      const N: V3 = [n[0], n[1], 0]
      face(metal, [P(c - 0.05, 17.0, 0.18), P(c + 0.05, 17.0, 0.18), P(c + 0.05, 17.8, 0.18), P(c - 0.05, 17.8, 0.18)], N)
      face(metal, [P(c, 16.95, 0.18), P(c + 0.55, 16.7, 0.18), P(c + 0.58, 16.78, 0.18), P(c, 17.05, 0.18)], N)
      for (let k = 0; k < 12; k++) { const a = (k / 12) * 2 * Math.PI; discOn(metal, s[0], s[1], c + Math.cos(a) * 0.88, 17.0 + Math.sin(a) * 0.88, 0.06, 0.18, 4) }
    }
    if (key === 'W') {
      // the west portal: a deep pointed arch, pale tympanum, dark doors, in a proud bay under a gablet
      portal(L, s, c, 1.75, 6.2, 8.4, 0.3, [1.4, 3.8, 2.2], [1.05, 3.4, 1.7], detail)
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
      for (const g of G) { const r = rect(g[0] - 0.06, g[1] - 0.06, g[0] + 0.06, g[1] + 0.06); walls(metal, r, g[2] - 0.3, g[2] + 1.1); cap(metal, r, g[2] + 1.1); cap(metal, r, g[2] - 0.3, false) }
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
