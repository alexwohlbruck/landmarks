/**
 * Heiligen-Geist-Kirche, Margaretenstraße 8, Kröpeliner-Tor-Vorstadt,
 * Rostock: original procedural geometry, CC0-1.0, no textures.
 * bun generators/rostock-heiligen-geist-kirche.ts
 *
 * Writes two levels of detail in the same frame:
 * - models/rostock-heiligen-geist-kirche.glb, the low model;
 * - models/rostock-heiligen-geist-kirche.detail.glb, drawn from zoom 17:
 *   the same drawing with every window, niche and panel cut into the wall
 *   (the low model lays them flat, 6 cm off it), the great windows' bars
 *   and mullions, the belfry louvres, the clock's hour marks, the slits and
 *   rosettes of the porch gablets, the dentils of the white friezes, the
 *   small roofs' finials and the vane on the spire.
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
 *    tower, porch and the spirelets; chancel 231866743 narrower and shorter
 *    than the nave, x 11.9..16.8, y +-4.9; the two low east wings 745 and
 *    773 at x 8.8..15.0 out to y +-15.5; 775 and 778 the cross-gabled
 *    blocks between wing and chancel). Their heights (13 m nave, 16-25 m
 *    tower and spire) are far below the surface model and the photos and
 *    are not used.
 *  - Surface model and bare earth, 1 m: © GeoBasis-DE/M-V 2024, DOM1 (WCS
 *    https://www.geodaten-mv.de/dienste/dom_wcs) and DGM (WCS
 *    https://www.geodaten-mv.de/dienste/dgm_wcs), read in this frame; z = 0
 *    is the ground at the porch (DGM 0.6 over the box's lowest cell), the
 *    ground rising 2.2 m to the apse. Nave and transept ridges 26.0 at one
 *    height, the nave's running east to x 12, where its stepped gable
 *    stands; the chancel's lower ridge 22.2 on to x 16.8 over eaves at
 *    14.2; the wings' ridges about 11; eaves about 13.8 (slopes near
 *    60 degrees); tower about 8 by 8.4 m (x -18..-10, y -3.9..4.5), its walls' top about
 *    36.5 with the spirelets' cells to 38; spire cells 44 at 2 m and 51 at
 *    1 m off its axis and 57.2 in the cell over the tip: the 1 m cells
 *    catch only part of a needle, so the DOM under-reads it (about 62 m is
 *    a lower bound). The tip is put at the published 70 m (de.wikipedia,
 *    tower 70 m), the kink at 42.3 and the spire there about 6 m across
 *    (Grand-Duc, Grassert); west front steps 16.5 and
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
 *      (the west front, the open porch, the clock and the tower; the south
 *      transept gable; from the east the stepped nave gable over the lower
 *      chancel with its own gable, the apse, the north wing and its cross
 *      gable);
 *    Frau Grassert, "Heiligengeistkirche.JPG" and "Heiligengeistkirche2.JPG",
 *      CC BY-SA 3.0,
 *      https://commons.wikimedia.org/wiki/File:Heiligengeistkirche.JPG,
 *      https://commons.wikimedia.org/wiki/File:Heiligengeistkirche2.JPG
 *      (the tower's stages, the clock's square green field, the chamfered
 *      belfry with white panels, the broad foot of the spire);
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
 * licensed photo shows it square on), the south wing and its cross gable
 * (the north one's, which the east panorama shows, in the plan OSM gives),
 * the nave's north side windows, the transept's west windows, the broad
 * window in its east faces, the spire's kink height (from the photos'
 * proportions), the porch's inside (back wall and doors as far as the west
 * panorama shows them through the arches).
 *
 * Doubts: the photos' vertical scale disagrees with the surface model by
 * up to 20 % on the tower (perspective); heights follow the surface model,
 * the photos give proportions between stages. The spire tip (70 m) is the
 * published figure, above what the DOM's 1 m cells read.
 */
import { Part, type V3, type MaterialSpec } from './mesh'
import { PALETTE, finish } from './palette'
import { cap, rect, walls, type XY } from './chi-aon-center'
import { along, discOn, face, rectOn } from './phl-independence-hall'
import { saveLods, slabOn, bead } from './rostock-rathaus'

type Layer = { part: Part; material: MaterialSpec }
type Seg = [XY, XY]

// ---------------------------------------------------------------- kit: roofs

const ROOF_T = 0.25

/**
 * A gabled roof slab with its ridge along x: eaves `o` past the walls with an underside parallel to
 * the slope and a fascia, the ends `va`/`vb` past x0/x1 (negative: ending inside a gable wall).
 */
function roofX(roof: Part, x0: number, x1: number, y0: number, y1: number, eave: number, ridge: number, o: number, va: number, vb: number) {
  const ym = (y0 + y1) / 2, k = (ridge - eave) / ((y1 - y0) / 2)
  const ze = eave - o * k, t = ROOF_T, xa = x0 - va, xb = x1 + vb
  for (const ye of [y0 - o, y1 + o]) {
    const sg = Math.sign(ye - ym)
    face(roof, [[xa, ye, ze], [xb, ye, ze], [xb, ym, ridge], [xa, ym, ridge]], [0, sg * k, 1])
    face(roof, [[xa, ye, ze - t], [xb, ye, ze - t], [xb, ym, ridge - t], [xa, ym, ridge - t]], [0, -sg * k, -1])
    face(roof, [[xa, ye, ze - t], [xb, ye, ze - t], [xb, ye, ze], [xa, ye, ze]], [0, sg, 0])
    for (const [x, s] of [[xa, -1], [xb, 1]]) face(roof, [[x, ye, ze - t], [x, ym, ridge - t], [x, ym, ridge], [x, ye, ze]], [s, 0, 0])
  }
}

/** The same with its ridge along y. */
function roofY(roof: Part, x0: number, x1: number, y0: number, y1: number, eave: number, ridge: number, o: number, va: number, vb: number) {
  const xm = (x0 + x1) / 2, k = (ridge - eave) / ((x1 - x0) / 2)
  const ze = eave - o * k, t = ROOF_T, ya = y0 - va, yb = y1 + vb
  for (const xe of [x0 - o, x1 + o]) {
    const sg = Math.sign(xe - xm)
    face(roof, [[xe, ya, ze], [xe, yb, ze], [xm, yb, ridge], [xm, ya, ridge]], [sg * k, 0, 1])
    face(roof, [[xe, ya, ze - t], [xe, yb, ze - t], [xm, yb, ridge - t], [xm, ya, ridge - t]], [-sg * k, 0, -1])
    face(roof, [[xe, ya, ze - t], [xe, yb, ze - t], [xe, yb, ze], [xe, ya, ze]], [sg, 0, 0])
    for (const [y, s] of [[ya, -1], [yb, 1]]) face(roof, [[xe, y, ze - t], [xm, y, ridge - t], [xm, y, ridge], [xe, y, ze]], [0, s, 0])
  }
}

// ---------------------------------------------------------------- kit: walls with openings cut into them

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

/** A gable's top line: flat shoulders `sw` wide at zT, then the slopes from zv to the apex. */
const gableLine = (L: number, sw: number, zT: number, zv: number, apex: number): XY[] => [[0, zT], [sw, zT], [sw, zv], [L / 2, apex], [L - sw, zv], [L - sw, zT], [L, zT]]

/** The white panelled triangle of a gable, as a hole, and what stands in it: brick ribs and glazed cross-bands. */
function whiteGable(P: { brick: Part; white: Part; dark: Part }, s: Seg, c: number, hw: number, z0: number, apex: number, ribs: number, detail: boolean): Hole {
  const d = 0.25, cut = 0.12 // the triangle's lower corners are cut off upright
  const zc = z0 + (apex - z0) * cut * 0.6
  const line = (x: number) => zc + (apex - zc) * (1 - Math.abs(x - c) / hw)
  const { P: Q, n, u } = along(s[0], s[1]), B = back(d), front = FLAT ? 0.18 : 0
  for (let i = 1; i <= ribs; i++) {
    const x = c - hw + (2 * hw * i) / (ribs + 1), r = detail ? 0.14 : 0.17
    const zl = Math.min(line(x - r), apex), zr = Math.min(line(x + r), apex)
    face(P.brick, [Q(x - r, z0, front), Q(x + r, z0, front), Q(x + r, zr, front), ...(Math.abs(x - c) < r ? [Q(c, apex, front)] : []), Q(x - r, zl, front)], [n[0], n[1], 0])
    if (!FLAT) for (const [e, z, g] of [[x - r, zl, -1], [x + r, zr, 1]]) face(P.brick, [Q(e, z0, 0), Q(e, z, 0), Q(e, z, -d), Q(e, z0, -d)], [u[0] * g, u[1] * g, 0])
  }
  for (const f of detail ? [0.36, 0.62] : [0.48]) {
    const z = z0 + (apex - z0) * f, h = 0.24
    const e = hw * (1 - (z + h - zc) / (apex - zc))
    if (FLAT) rectOn(P.dark, s[0], s[1], c, e, z, z + h, 0.12)
    else slabOn(P.dark, s[0], s[1], c - e, c + e, z, z + h, B + 0.1, B, true, true, false)
  }
  return { ring: [[c - hw, z0], [c + hw, z0], [c + hw, zc], [c, apex], [c - hw, zc]], d, fill: P.white }
}

/** A great pointed window as a hole with its lights: glass lancets on the white back, brick mullions between them. */
function greatWindow(P: { brick: Part; white: Part; win: Part; dark: Part }, s: Seg, c: number, w: number, z0: number, zs: number, r: number, n: number, detail: boolean): Hole {
  const d = 0.5, R = (w * w + r * r) / (2 * w), seg = detail ? 7 : 4
  const arch = (x: number) => zs + Math.sqrt(Math.max(0, R * R - (Math.abs(x - c) + R - w) ** 2))
  const lw = (2 * w) / n, g = 0.1, B = back(d)
  const tops: number[] = [], G = detail ? 0.12 : 0.06
  // in the detail model the recess is brick, and only its head over the lights is white
  if (detail) { const { P: Q, n: N } = along(s[0], s[1]); face(P.white, ptRing(c, w, zs - 0.3, zs, r, seg).map(([x, z]) => Q(x, z, B + 0.06)), [N[0], N[1], 0]) }
  for (let i = 0; i < n; i++) {
    const a = c - w + i * lw + g, b = a + lw - 2 * g, m = (a + b) / 2, hw = (b - a) / 2
    const sp = Math.min(arch(a), arch(b)) - 0.25, rise = Math.min(hw * 1.5, arch(m) - 0.1 - sp)
    tops.push(sp)
    const { P: Q, n: N, u } = along(s[0], s[1])
    if (FLAT && n === 5) { // the wings' windows are seen along the wall from close by
      const r = ptRing(m, hw, z0, sp, rise, 2)
      r.forEach((q, k) => { const v = r[(k + 1) % r.length]; face(P.win, [Q(q[0], q[1], B), Q(v[0], v[1], B), Q(v[0], v[1], B + G), Q(q[0], q[1], B + G)], [u[0] * (v[1] - q[1]), u[1] * (v[1] - q[1]), q[0] - v[0]]) })
    } else if (FLAT && (i === 0 || i === n - 1)) jamb(P.win, Q, u, i ? b : a, [[i ? b : a, z0], [i ? b : a, sp]], i ? 1 : -1, B, B + G)
    face(P.win, ptRing(m, hw, z0, sp, rise, detail ? 4 : 2).map(([x, z]) => Q(x, z, B + G)), [N[0], N[1], 0])
    if (detail) for (let z = z0 + 1.5; z < sp - 0.3; z += 1.5) slabOn(P.dark, s[0], s[1], a, b, z, z + 0.08, B + 0.18, B + 0.12, true, true, false)
  }
  for (let i = 1; i < n; i++) {
    const x = c - w + i * lw, z = Math.max(tops[i - 1], tops[i]) + 0.25
    if (FLAT && n === 5) slabOn(P.brick, s[0], s[1], x - g, x + g, z0, z, B + 0.06, B, true, false, false)
    else if (FLAT) rectOn(P.brick, s[0], s[1], x, g, z0, z, B + 0.06) // beside the glass
    else slabOn(P.brick, s[0], s[1], x - g, x + g, z0, z, B + 0.28, B, true, false, false)
  }
  return { ring: ptRing(c, w, z0, zs, r, seg), d, fill: detail ? P.brick : P.white }
}

/** A buttress on the wall stretch a→b, standing out in stages [reach, outer z, inner z], each with a tiled slope. */
function buttress(brick: Part, tile: Part, a: XY, b: XY, stages: [number, number, number][], foot?: [Part, number]) {
  const { P, L, u, n } = along(a, b)
  let z0 = 0
  const I = -0.3
  if (foot) { // its granite foot
    const d = stages[0][0]
    z0 = foot[1]
    face(foot[0], [P(0, 0, d), P(L, 0, d), P(L, z0, d), P(0, z0, d)], [n[0], n[1], 0])
    for (const [s, g] of [[0, -1], [L, 1]]) face(foot[0], [P(s, 0, I), P(s, 0, d), P(s, z0, d), P(s, z0, I)], [u[0] * g, u[1] * g, 0])
  }
  for (const [d, zo, zi] of stages) {
    const zq = zi + ((zi - zo) * 0.3) / d
    face(brick, [P(0, z0, d), P(L, z0, d), P(L, zo, d), P(0, zo, d)], [n[0], n[1], 0])
    for (const [s, g] of [[0, -1], [L, 1]]) face(brick, [P(s, z0, I), P(s, z0, d), P(s, zo, d), P(s, zq, I)], [u[0] * g, u[1] * g, 0])
    face(tile, [P(0, zo, d), P(L, zo, d), P(L, zq, I), P(0, zq, I)], [n[0] * (zi - zo), n[1] * (zi - zo), d])
    z0 = zo - 0.2
  }
}

/** An octagon ring about (cx, cy) of circumradius r. */
const oct = (cx: number, cy: number, r: number, a0 = Math.PI / 8): XY[] => Array.from({ length: 8 }, (_, i) => [cx + r * Math.cos(a0 + (i * Math.PI) / 4), cy + r * Math.sin(a0 + (i * Math.PI) / 4)] as XY)

/** A pyramid over a ring from z0 to a point at z1. */
function spike(p: Part, ring: XY[], cx: number, cy: number, z0: number, z1: number) {
  for (let i = 0; i < ring.length; i++) {
    const a = ring[i], b = ring[(i + 1) % ring.length]
    p.tri([a[0], a[1], z0], [b[0], b[1], z0], [cx, cy, z1])
  }
}

/** The weathered top of a plinth standing out from a wall: a slope from its ring back to the wall's. */
function ledge(p: Part, outer: XY[], wall: XY[], z: number) {
  for (let i = 0; i < outer.length; i++) {
    const j = (i + 1) % outer.length, a = outer[i], b = outer[j]
    face(p, [[...a, z], [...b, z], [...wall[j], z + 0.1], [...wall[i], z + 0.1]], [0, 0, 1])
  }
}

/** A thin closed rod. */
function rod(p: Part, x: number, y: number, z0: number, z1: number, r: number) {
  walls(p, rect(x - r, y - r, x + r, y + r), z0, z1)
  cap(p, rect(x - r, y - r, x + r, y + r), z1)
}

// ---------------------------------------------------------------- plan (OSM parts, in this frame)
const NX0 = -18, NX1 = 12, NY0 = -6.9, NY1 = 7.7 // nave, to its stepped east gable
const TX0 = -7.8, TX1 = 8.9, TY0 = -13, TY1 = 12.9 // transept
const EAVE = 13.8, RIDGE = 26.0
const CX1 = 16.8, CY0 = -4.9, CY1 = 4.8, CEAVE = 14.2, CRIDGE = 22.2 // chancel
const TW0 = -18, TW1 = -10.0, TS0 = -3.9, TS1 = 4.5 // tower
const TCX = (TW0 + TW1) / 2, TCY = (TS0 + TS1) / 2
const T_TOP = 36.5, SP_KINK = 42.3, SP_TIP = 70
const PX0 = -21.9 // porch front
const NC = (NY0 + NY1) / 2 // nave axis

// ---- the model

function build(detail: boolean): Layer[] {
  const brick = new Part(), roof = new Part(), cu = new Part(), dark = new Part(), win = new Part(), white = new Part()
  const K = { brick, white, win, dark }
  FLAT = !detail
  const aseg = detail ? 6 : 2
  const flat = (L: number, z: number): XY[] => [[0, z], [L, z]]
  const len = (s: Seg) => along(s[0], s[1]).L
  /** A small traceried rosette: a dark disc 6 cm off whatever lies at `out`. */
  const rosette = (s: Seg, c: number, z: number, r: number, out: number) => discOn(dark, s[0], s[1], c, z, r, out + 0.06, detail ? 10 : 6)

  // ---------------------------------------------------------------- nave and transept
  {
    // nave side walls, two tall pairs of lancets over each chapel
    for (const [s, at] of [
      [[[NX0, NY0], [TX0, NY0]], (x: number) => x - NX0],
      [[[TX0, NY1], [NX0, NY1]], (x: number) => TX0 - x],
    ] as [Seg, (x: number) => number][]) {
      const holes = [-15.6, -13.2].flatMap((x) => [-0.5, 0.5].map((d): Hole => ({ ring: ptRing(at(x) + d, 0.36, 8.4, 11.2, 0.8, detail ? 4 : 2), d: 0.25, fill: win })))
      cutWall(brick, s, 0, 0, flat(len(s), EAVE), holes)
    }
    for (const s of [[[TX1, NY0], [NX1, NY0]], [[NX1, NY1], [TX1, NY1]]] as Seg[]) cutWall(brick, s, 0, 0, flat(len(s), EAVE), [])
    // transept west faces: a pair over each chapel; east faces: one broad pointed window over the wing's roof
    for (const s of [[[TX0, TY1], [TX0, NY1]], [[TX0, NY0], [TX0, TY0]]] as Seg[]) {
      const c = len(s) / 2
      cutWall(brick, s, 0, 0, flat(len(s), EAVE), [-0.5, 0.5].map((d) => ({ ring: ptRing(c + d, 0.38, 9.6, 11.6, 0.8, detail ? 4 : 2), d: 0.25, fill: win })))
    }
    for (const s of [[[TX1, TY0], [TX1, NY0]], [[TX1, NY1], [TX1, TY1]]] as Seg[]) {
      cutWall(brick, s, 0, 0, flat(len(s), EAVE), [greatWindow(K, s, len(s) / 2, 1.3, 9.4, 10.9, 1.5, 2, false)])
    }
    roofX(roof, NX0, NX1, NY0, NY1, EAVE, RIDGE, 0.4, -0.7, -0.3) // starting behind the tower's recesses
    roofY(roof, TX0, TX1, TY0, TY1, EAVE, RIDGE, 0.4, -0.3, -0.3)
    // granite plinth (no top: in the east it lies under the rising ground)
    for (const r of [rect(NX0, NY0, NX1, NY1), rect(TX0, TY0, TX1, TY1)]) {
      const g = r.map(([x, y]) => [x + Math.sign(x - (r[0][0] + r[2][0]) / 2) * 0.12, y + Math.sign(y - (r[0][1] + r[2][1]) / 2) * 0.12] as XY)
      walls(dark, g, 0, 1.4)
    }
  }

  // the transept gables: broad shoulders with a niche, the white panelled triangle, the great six-light window
  for (const g of [[[TX0, TY0], [TX1, TY0]], [[TX1, TY1], [TX0, TY1]]] as Seg[]) {
    const L = len(g), c = L / 2, sw = 1.9, k = (RIDGE - EAVE) / c
    const top = gableLine(L, sw, 17.5, EAVE + sw * k + 0.4, RIDGE + 0.4)
    const w = 2.8, z0 = 5.0
    const holes: Hole[] = [greatWindow(K, g, c, w, z0, 12.0, 3.6, 6, detail), whiteGable(K, g, c, 4.55, 17.6, 24.6, 6, detail)]
    for (const d of [-7.2, 7.2]) {
      holes.push({ ring: ptRing(c + d, 0.42, 13.4, 15.6, 0.75, aseg), d: 0.2, fill: white })
      rosette(g, c + d, 15.5, 0.3, back(0.2))
      if (detail) slabOn(brick, g[0], g[1], c + d - 0.42, c + d + 0.42, 14.8, 14.98, -0.05, -0.2, true, true, false)
    }
    // two low triple windows under the great one
    for (const d of [-1.85, 1.85]) {
      holes.push({ ring: ptRing(c + d, 1.3, 1.7, 3.1, 1.05, aseg), d: 0.35, fill: win })
      for (const e of [-0.45, 0.45]) if (FLAT) rectOn(brick, g[0], g[1], c + d + e, 0.09, 1.7, 3.7, 0.12)
      else slabOn(brick, g[0], g[1], c + d + e - 0.09, c + d + e + 0.09, 1.7, 3.7, -0.1, -0.35, true, false, false)
    }
    cutWall(brick, g, 0, 0, top, holes)
    gableBack(brick, roof, g, top, 0.6, EAVE - 1)
    // the great window's tiled sill
    sill(roof, g, c - w - 0.3, c + w + 0.3, 4.1, z0 + 0.05, 0.35)
  }

  /** A sloping sill from the wall's recess (0.5 deep) out to `d`. */
  function sill(p: Part, s: Seg, s0: number, s1: number, z0: number, z1: number, d: number) {
    const { P, n, u } = along(s[0], s[1])
    face(p, [P(s0, z0 + 0.12, d), P(s1, z0 + 0.12, d), P(s1, z1, 0.02), P(s0, z1, 0.02)], [n[0], n[1], 0.6])
    face(p, [P(s0, z0, d), P(s1, z0, d), P(s1, z0 + 0.12, d), P(s0, z0 + 0.12, d)], [n[0], n[1], 0])
    face(p, [P(s0, z0, 0), P(s1, z0, 0), P(s1, z0, d), P(s0, z0, d)], [0, 0, -1])
    for (const [e, g] of [[s0, -1], [s1, 1]]) face(p, [P(e, z0, 0), P(e, z0, d), P(e, z0 + 0.12, d), P(e, z1, 0.02), P(e, z1, 0)], [u[0] * g, u[1] * g, 0])
  }

  // the nave's east gable: plain, stepped with seven capped piers, standing over the chancel's roof
  {
    const g: Seg = [[NX1, NY0], [NX1, NY1]], L = len(g), c = L / 2, k = (RIDGE - EAVE) / c
    const top: XY[] = [[0, EAVE + 0.4], [c, RIDGE + 0.4], [L, EAVE + 0.4]]
    const slits: Hole[] = [-0.9, 0.9].map((d) => ({ ring: ptRing(c + d, 0.2, 23.3, 24.0, 0.3, 2), d: 0.2, fill: dark }))
    cutWall(brick, g, 0, 0, top, slits)
    gableBack(brick, roof, g, top, 0.5, EAVE - 1)
    const { P } = along(g[0], g[1])
    for (const d of [-6.7, -4.5, -2.25, 0, 2.25, 4.5, 6.7]) {
      const z = RIDGE + 0.4 - Math.abs(d) * k, h = 0.5
      const s0 = c + d - h, s1 = c + d + h, zt = z + 1.9
      slabOn(brick, g[0], g[1], s0, s1, z - (d ? 2.2 : 1.6), zt, 0.2, -0.75, false)
      // its little saddle cap, tiled
      for (const [e, sg] of [[s0 - 0.05, -1], [s1 + 0.05, 1]]) {
        face(roof, [P(e, zt, 0.28), P(c + d, zt + 0.55, 0.28), P(c + d, zt + 0.55, -0.83), P(e, zt, -0.83)], [0, sg, 1])
      }
      face(roof, [P(s0 - 0.05, zt, 0.28), P(s1 + 0.05, zt, 0.28), P(s1 + 0.05, zt, -0.83), P(s0 - 0.05, zt, -0.83)], [0, 0, -1])
      for (const [o, sg] of [[0.28, 1], [-0.83, -1]]) face(brick, [P(s0 - 0.05, zt, o), P(s1 + 0.05, zt, o), P(c + d, zt + 0.55, o)], [sg, 0, 0])
    }
  }

  // ---------------------------------------------------------------- chancel, lower than the nave, with its own gable
  {
    for (const [y, s] of [[CY0, [[NX1 - 0.2, CY0], [CX1, CY0]]], [CY1, [[CX1, CY1], [NX1 - 0.2, CY1]]]] as [number, Seg][]) {
      const m = y < 0 ? 2.9 : len(s) - 2.9
      cutWall(brick, s, 0, 0, flat(len(s), CEAVE), [{ ring: disc(m, 11.4, 0.6, detail ? 12 : 8), d: 0.3, fill: win }])
    }
    roofX(roof, NX1 - 0.1, CX1, CY0, CY1, CEAVE, CRIDGE, 0.35, 0, -0.3)
    const g: Seg = [[CX1, CY0], [CX1, CY1]], L = len(g), c = L / 2, sw = 1.45, k = (CRIDGE - CEAVE) / c
    const top = gableLine(L, sw, 17.6, CEAVE + sw * k + 0.4, CRIDGE + 0.4)
    const holes: Hole[] = [greatWindow(K, g, c, 2.0, 9.4, 12.4, 2.9, 4, detail), whiteGable(K, g, c, 2.0, 17.3, 21.2, 3, detail)]
    for (const d of [-4.1, 4.1]) {
      holes.push({ ring: disc(c + d, 15.6, 0.42, detail ? 12 : 8), d: 0.15, fill: white })
      rosette(g, c + d, 15.6, 0.34, back(0.15))
    }
    cutWall(brick, g, 0, 0, top, holes)
    gableBack(brick, roof, g, top, 0.6, CEAVE - 1)
    sill(roof, g, c - 2.2, c + 2.2, 8.6, 9.45, 0.3)
    for (const [a, b] of [[CY0 + 0.05, CY0 + 1.0], [CY1 - 1.0, CY1 - 0.05]]) buttress(brick, roof, [CX1, a], [CX1, b], [[1.5, 8.8, 10.4], [0.9, 12.2, 13.8]])
  }

  // ---------------------------------------------------------------- the low wings either side of the chancel (the north one from photos, the south one like it)
  for (const sg of [1, -1]) {
    const Y = (n: number, s: number) => (sg > 0 ? n : s)
    const y0 = Y(CY1, CY0), y1 = Y(15.4, -15.6), WX = 15.0, WE = 6.9, WR = 11.4
    const lo = Math.min(y0, y1), hi = Math.max(y0, y1)
    // the gable end
    const g: Seg = sg > 0 ? [[WX, y1], [TX1, y1]] : [[TX1, y1], [WX, y1]]
    const L = len(g), c = L / 2, sw = 0.75, k = (WR - WE) / c
    const top = gableLine(L, sw, 8.7, WE + sw * k + 0.3, WR + 0.3)
    cutWall(brick, g, 0, 0, top, [greatWindow(K, g, c, 1.75, 3.1, 4.6, 1.5, 5, false), whiteGable(K, g, c, 1.75, 7.2, 10.7, detail ? 5 : 3, detail)])
    gableBack(brick, roof, g, top, 0.6, WE - 0.5)
    sill(roof, g, c - 1.9, c + 1.9, 2.75, 3.15, 0.2)
    // long east side: four lancets beside the cross gable; the short west side past the transept
    const yc = Y(9.7, -9.9)
    const e: Seg = sg > 0 ? [[WX, yc], [WX, y1]] : [[WX, y1], [WX, yc]]
    cutWall(brick, e, 0, 0, flat(len(e), WE), [0, 1, 2, 3].map((i) => ({ ring: ptRing(len(e) / 2 + (i - 1.5) * 1.15, 0.36, 3.6, 5.0, 0.5, detail ? 4 : 2), d: 0.22, fill: win })))
    if (detail) for (let i = 0; i < 4; i++) { const s = len(e) / 2 + (i - 1.5) * 1.15; slabOn(dark, e[0], e[1], s - 0.42, s + 0.42, 3.44, 3.62, 0.1) }
    const w: Seg = sg > 0 ? [[TX1, y1], [TX1, TY1 - 0.1]] : [[TX1, TY0 + 0.1], [TX1, y1]]
    cutWall(brick, w, 0, 0, flat(len(w), WE), [])
    roofY(roof, TX1, WX, lo, hi, WE, WR, 0.3, sg > 0 ? 0 : -0.3, sg > 0 ? -0.3 : 0)
    // the cross gable with the side door
    const a: Seg = sg > 0 ? [[CX1, CY1], [CX1, yc]] : [[CX1, yc], [CX1, CY0]]
    const La = len(a), ca = La / 2, at = (n: number) => (sg > 0 ? n : La - n), XE = 5.9, XR = 9.4, xk = (XR - XE) / ca
    const ta: XY[] = sg > 0
      ? [[0, XE + 0.3], [ca, XR + 0.3], [La - 0.7, XE + 0.7 * xk + 0.3], [La - 0.7, 7.8], [La, 7.8]]
      : [[0, 7.8], [0.7, 7.8], [0.7, XE + 0.7 * xk + 0.3], [ca, XR + 0.3], [La, XE + 0.3]]
    cutWall(brick, a, 0, 0, ta, [
      { ring: ptRing(at(1.3), 0.85, 2.5, 4.3, 1.1, aseg), d: 0.4, fill: white },
      { ring: ptRing(at(3.5), 0.95, 3.2, 4.4, 1.15, aseg), d: 0.25, fill: white },
      whiteGable(K, a, ca, 1.15, 6.7, 8.7, 3, false),
    ])
    gableBack(brick, roof, a, ta, 0.4, XE - 1)
    const { P: Q } = along(a[0], a[1])
    face(dark, ptRing(at(1.3), 0.6, 2.5, 3.9, 0.35, 3).map(([s, z]) => Q(s, z, back(0.4) + 0.06)), [1, 0, 0])
    rosette(a, at(1.3), 4.72, 0.25, back(0.4))
    for (const d of [-0.45, 0.45]) face(win, ptRing(at(3.5) + d, 0.27, 3.2, 4.1, 0.35, 2).map(([s, z]) => Q(s, z, back(0.25) + 0.06)), [1, 0, 0])
    const n: Seg = sg > 0 ? [[CX1, yc], [WX - 0.1, yc]] : [[WX - 0.1, yc], [CX1, yc]]
    cutWall(brick, n, 0, 0, flat(len(n), XE), [{ ring: disc(len(n) / 2, 4.3, 0.36, 8), d: 0.2, fill: win }])
    roofX(roof, 12.5, CX1, Math.min(y0, yc), Math.max(y0, yc), XE, XR, 0.25, 0, -0.25)
    // granite foot
    const foot: XY[] = sg > 0
      ? [[CX1, CY1], [CX1, yc], [WX, yc], [WX, y1], [TX1, y1], [TX1, TY1]]
      : [[TX1, TY0], [TX1, y1], [WX, y1], [WX, yc], [CX1, yc], [CX1, CY0]]
    for (let i = 0; i < foot.length - 1; i++) {
      const s: Seg = [foot[i], foot[i + 1]]
      const inner = (q: number) => (q === (sg > 0 ? 2 : 3)) // the one hollow corner
      slabOn(dark, s[0], s[1], i === 0 ? 0 : inner(i) ? 0.1 : -0.1, len(s) + (i === foot.length - 2 ? 0 : inner(i + 1) ? -0.1 : 0.1), 0, 2.4, 0.1, 0, true, false)
    }
  }

  // ---------------------------------------------------------------- west front, stepped round the tower
  {
    const W: Seg = [[NX0, NY1], [NX0, NY0]] // s = NY1 - y
    const sy = (y: number) => NY1 - y
    const a = sy(TS1), b = sy(TS0), L = NY1 - NY0, step = a / 2, o = 0.15
    const top: XY[] = [[0, 16.5], [step, 16.5], [step, 19.0], [L - step, 19.0], [L - step, 16.5], [L, 16.5]]
    const holes: Hole[] = []
    for (const [s0, s1, z] of [[0, step, 16.5], [step, a, 19.0], [b, L - step, 19.0], [L - step, L, 16.5]] as [number, number, number][]) {
      // a tall pointed niche, white, with a rosette over a small brick arch
      const m = (s0 + s1) / 2, z0 = z > 17 ? 11.7 : 13.0
      holes.push({ ring: ptRing(m, 0.4, z0, z - 1.5, 0.75, aseg), d: 0.25, fill: white })
      rosette([[NX0 - o, NY1], [NX0 - o, NY0]], m, z - 1.5, 0.28, back(0.25))
      if (detail) slabOn(brick, [NX0 - o, NY1], [NX0 - o, NY0], m - 0.4, m + 0.4, z - 2.25, z - 2.07, -0.05, -0.25, true, true, false)
    }
    cutWall(brick, W, o, 1.8, top, holes)
    gableBack(brick, roof, [[NX0 - o, NY1], [NX0 - o, NY0]], top, 0.95, EAVE - 2)
    // the slab's 15 cm ends
    for (const [y, g] of [[NY1, 1], [NY0, -1]]) face(brick, [[NX0 - o, y, 0], [NX0, y, 0], [NX0, y, EAVE - 2], [NX0 - o, y, EAVE - 2]], [0, g, 0])
    // the clock: a square copper face in a frame of dark pierced tiles
    const c = sy(TCY), s = W
    slabOn(cu, s[0], s[1], c - 1.55, c + 1.55, 15.1, 18.2, o + 0.1, o, true, true, false)
    for (const [p0, p1, z0, z1] of [[c - 1.55, c + 1.55, 18.32, 18.66], [c - 1.55, c + 1.55, 14.64, 14.98], [c - 2.02, c - 1.67, 15.1, 18.2], [c + 1.67, c + 2.02, 15.1, 18.2]]) slabOn(dark, s[0], s[1], p0, p1, z0, z1, o + 0.07, o, true, true, false)
    discOn(dark, s[0], s[1], c, 16.65, 1.38, o + 0.17, detail ? 24 : 12)
    discOn(cu, s[0], s[1], c, 16.65, 0.92, o + 0.23, detail ? 20 : 10)
    const { P } = along(s[0], s[1])
    const hand = (ang: number, l: number, w: number, out: number) => {
      const sx = Math.sin(ang), cz = Math.cos(ang), q = (r: number, t: number): V3 => P(c + sx * r + cz * t, 16.65 + cz * r - sx * t, out)
      face(white, [q(-0.25, -w), q(-0.25, w), q(l, w * 0.6), q(l, -w * 0.6)], [-1, 0, 0])
    }
    hand(2.62, 0.95, 0.08, o + 0.3); hand(-0.3, 1.3, 0.07, o + 0.3)
    if (detail) for (let k = 0; k < 12; k++) {
      const t = (k * Math.PI) / 6, sx = Math.sin(t), cz = Math.cos(t), q = (r: number, v: number): V3 => P(c + sx * r + cz * v, 16.65 + cz * r - sx * v, o + 0.23)
      face(white, [q(0.99, -0.05), q(0.99, 0.05), q(1.3, 0.05), q(1.3, -0.05)], [-1, 0, 0])
    }
  }

  // ---------------------------------------------------------------- tower
  {
    const ZS = 26.3, q = 1.0 // the set-off; above it the corners are cut
    const lower: Seg[] = [[[TW0, TS1], [TW0, TS0]], [[TW0, TS0], [TW1, TS0]], [[TW1, TS0], [TW1, TS1]], [[TW1, TS1], [TW0, TS1]]]
    /** A pair of tall openings: recess, louvres, sloped copper sill. */
    const louvres = (s: Seg, c: number, w: number, z0: number, z1: number, d: number) => {
      if (detail) for (let z = z0 + 0.35; z < z1; z += 0.42) slabOn(roof, s[0], s[1], c - w, c + w, z, z + 0.14, -d + 0.14, -d, true, true, false)
    }
    lower.forEach((s, i) => {
      const L = len(s), c = L / 2
      const holes: Hole[] = []
      if (i !== 2) for (const d of [-1.3, 1.3]) {
        // a pointed recess: white head with an oculus, a brick arch, the louvred opening under it
        holes.push({ ring: ptRing(c + d, 0.72, 19.9, 23.4, 1.1, aseg), d: 0.4, fill: dark })
        louvres(s, c + d, 0.72, 19.9, 21.8, 0.4)
        if (detail) slabOn(brick, s[0], s[1], c + d - 0.72, c + d + 0.72, 22.0, 22.3, -0.1, -0.4, true, true, false)
        const { P, n } = along(s[0], s[1])
        face(white, ptRing(c + d, 0.72, 22.3, 23.4, 1.1, aseg).map(([x, z]) => P(x, z, back(0.4) + (FLAT ? 0.06 : 0.1))), [n[0], n[1], 0])
        rosette(s, c + d, 23.3, 0.36, back(0.4) + (FLAT ? 0.06 : 0.1))
        slabOn(dark, s[0], s[1], c + d - 0.85, c + d + 0.85, 19.7, 19.92, 0.12)
      }
      cutWall(brick, s, 0, 13, flat(L, ZS), holes)
    })
    cap(brick, rect(TW0, TS0, TW1, TS1), ZS)
    // broad corner buttresses up to the set-off, with tiled slopes
    for (const [x, y, sx, sy] of [[TW0, TS0, 1, 1], [TW1, TS0, -1, 1], [TW1, TS1, -1, -1], [TW0, TS1, 1, -1]]) {
      const box = (o: number, i: number) => rect(Math.min(x - sx * o, x + sx * i), Math.min(y - sy * o, y + sy * i), Math.max(x - sx * o, x + sx * i), Math.max(y - sy * o, y + sy * i))
      const e = 0.28
      walls(brick, box(e, 1.35), 13, ZS - 0.15)
      cap(brick, box(e, 1.35), 13, false)
      cap(roof, box(e + 0.12, 1.45), ZS - 0.15, false)
      walls(roof, box(e + 0.12, 1.45), ZS - 0.15, ZS + 0.05)
      walls(roof, box(e + 0.12, 1.45), ZS + 0.05, ZS + 0.8, rect(Math.min(x + sx * 0.5, x + sx * 1.35), Math.min(y + sy * 0.5, y + sy * 1.35), Math.max(x + sx * 0.5, x + sx * 1.35), Math.max(y + sy * 0.5, y + sy * 1.35)))
    }
    // the belfry stage
    const oc = (o: number): XY[] => {
      const x0 = TW0 - o, x1 = TW1 + o, y0 = TS0 - o, y1 = TS1 + o, k = q + o * 0.586
      return [[x0 + k, y0], [x1 - k, y0], [x1, y0 + k], [x1, y1 - k], [x1 - k, y1], [x0 + k, y1], [x0, y1 - k], [x0, y0 + k]]
    }
    const O = oc(0), T = T_TOP - 0.2
    for (let i = 0; i < 8; i++) {
      const s: Seg = [O[i], O[(i + 1) % 8]], L = len(s), c = L / 2
      if (i % 2) {
        // cut corner: a tall white panel
        cutWall(brick, s, 0, ZS, flat(L, T), [{ ring: [[c - 0.34, 32.2], [c + 0.34, 32.2], [c + 0.34, 35.95], [c - 0.34, 35.95]], d: 0.12, fill: white }])
        continue
      }
      const holes: Hole[] = [-1.3, 1.3].map((d) => ({ ring: ptRing(c + d, 0.8, 27.5, 32.1, 1.35, aseg), d: 0.6, fill: dark }))
      holes.push({ ring: [[c - 2.2, 35.15], [c + 2.2, 35.15], [c + 2.2, 35.95], [c - 2.2, 35.95]], d: 0.12, fill: white })
      for (const e of [0.45, L - 0.45]) holes.push({ ring: [[e - 0.25, 35.15], [e + 0.25, 35.15], [e + 0.25, 35.95], [e - 0.25, 35.95]], d: 0.12, fill: white })
      cutWall(brick, s, 0, ZS, flat(L, T), holes)
      for (const d of [-1.3, 1.3]) {
        louvres(s, c + d, 0.8, 27.6, 32.4, 0.6)
        slope(cu, s, c + d - 0.9, c + d + 0.9, 26.9, 27.55, 0.25)
      }
      // the little pent roof under the white frieze
      slope(roof, s, 0.15, L - 0.15, 34.25, 34.95, 0.45)
    }
    // copper eaves slab
    walls(cu, oc(0.3), T_TOP - 0.35, T_TOP)
    cap(cu, oc(0.3), T_TOP)
    cap(cu, oc(0.3), T_TOP - 0.35, false)
    // corner spirelets: eight-sided copper stems, a flared foot, the needle
    for (const [x, y] of [[TW0, TS0], [TW1, TS0], [TW1, TS1], [TW0, TS1]] as XY[]) {
      const ix = x + Math.sign(TCX - x) * 1.02, iy = y + Math.sign(TCY - y) * 1.02
      walls(cu, oct(ix, iy, 0.98), T_TOP, 38.7)
      cap(cu, oct(ix, iy, 1.1), 38.7, false)
      walls(cu, oct(ix, iy, 1.1), 38.7, 39.6, oct(ix, iy, 0.62))
      spike(cu, oct(ix, iy, 0.62), ix, iy, 39.6, 45.0)
      if (detail) { bead(cu, ix, iy, 45.1, 0.13, 6); rod(dark, ix, iy, 45.1, 45.8, 0.03) }
    }
    // the spire: a broad eight-sided foot, a kink, then the needle
    walls(cu, oct(TCX, TCY, 3.5), T_TOP, SP_KINK, oct(TCX, TCY, 3.08))
    if (detail) { cap(cu, oct(TCX, TCY, 3.2), SP_KINK, false); walls(cu, oct(TCX, TCY, 3.2), SP_KINK, SP_KINK + 0.5, oct(TCX, TCY, 2.9)) }
    const zk = detail ? SP_KINK + 0.5 : SP_KINK
    spike(cu, oct(TCX, TCY, detail ? 2.9 : 3.08), TCX, TCY, zk, SP_TIP)
    if (detail) {
      // ball, rod and weathercock
      bead(cu, TCX, TCY, SP_TIP + 0.2, 0.42, 8)
      rod(dark, TCX, TCY, SP_TIP + 0.5, SP_TIP + 3.2, 0.06)
      const ck: XY[] = [[-0.55, 2.5], [0.1, 2.3], [0.55, 2.75], [0.3, 3.05], [0.05, 2.75], [-0.5, 3.1]]
      for (const [a, b, c2] of [[0, 1, 5], [1, 4, 5], [1, 2, 3], [1, 3, 4]]) for (const g of [-1, 1]) face(dark, [a, b, c2].map((i) => [TCX + ck[i][0], TCY + g * 0.04, SP_TIP + ck[i][1]] as V3), [0, g, 0])
      for (let i = 0; i < 6; i++) { const a = ck[i], b = ck[(i + 1) % 6]; face(dark, [[TCX + a[0], TCY - 0.04, SP_TIP + a[1]], [TCX + b[0], TCY - 0.04, SP_TIP + b[1]], [TCX + b[0], TCY + 0.04, SP_TIP + b[1]], [TCX + a[0], TCY + 0.04, SP_TIP + a[1]]], [b[1] - a[1], 0, a[0] - b[0]]) }
    }
  }
  /** A closed wedge on a wall: sloped top from z1 at the wall down to z0 + 0.1 at `d`. */
  function slope(p: Part, s: Seg, s0: number, s1: number, z0: number, z1: number, d: number) { sill(p, s, s0, s1, z0, z1, d) }

  // ---------------------------------------------------------------- porch: three open arches under three gables
  {
    const PY0 = NY0, PY1 = NY1, F: Seg = [[PX0, PY1], [PX0, PY0]], Lf = PY1 - PY0
    const sy = (y: number) => PY1 - y
    const arches = [5.2, NC, -4.4].map(sy), ZV = 8.0, t = 0.7
    const v = [0, (arches[0] + arches[1]) / 2, (arches[1] + arches[2]) / 2, Lf]
    const top: XY[] = [], holes: Hole[] = []
    arches.forEach((c, i) => {
      const l = v[i], r = v[i + 1], e = 1.02
      // each gable: low slopes up to the middle pair of pinnacles, then a steep gablet between them
      top.push([l, ZV], [c - e, 10.9], [c - e, 11.9], [c, 13.4], [c + e, 11.9], [c + e, 10.9], ...(i === 2 ? [[r, ZV] as XY] : []))
      holes.push({ ring: ptRing(c, 1.78, i === 1 ? 1.7 : 3.3, 5.0, 2.0, detail ? 7 : 4), d: t })
      for (const d of [-0.36, 0.36]) {
        holes.push({ ring: ptRing(c + d, 0.27, 8.7, 10.7, 0.45, detail ? 4 : 2), d: 0.22, fill: white })
        if (detail) { rosette(F, c + d, 10.72, 0.2, -0.22); slabOn(dark, F[0], F[1], c + d - 0.06, c + d + 0.06, 9.4, 10.1, -0.16, -0.22, true, true, false) }
      }
      holes.push({ ring: disc(c, 12.0, 0.32, detail ? 10 : 6), d: 0.15, fill: white })
      rosette(F, c, 12.0, 0.25, back(0.15))
      for (const d of [-1.62, 1.62]) {
        holes.push({ ring: disc(c + d, 8.6, 0.27, detail ? 10 : 6), d: 0.15, fill: white })
        if (detail) rosette(F, c + d, 8.6, 0.21, -0.15)
      }
    })
    cutWall(brick, F, 0, 0, top, holes)
    gableBack(brick, brick, F, top, 0.4, 7.4) // brick copings here, dark tiles on the great gables
    // glazed sills: over the side parapets and under the gables
    for (const i of [0, 2]) slabOn(dark, F[0], F[1], arches[i] - 1.78, arches[i] + 1.78, 3.22, 3.36, 0.08, -t - 0.08)
    for (const c of arches) slope(roof, F, c - 0.82, c + 0.82, 8.25, 8.72, 0.16)
    // pinnacles with dark pyramid caps: a pair at each gablet, one at each end
    const { P: Q } = along(F[0], F[1])
    const pin = (s: number, z0: number, z1: number) => {
      slabOn(brick, F[0], F[1], s - 0.2, s + 0.2, z0, z1, 0.2, -0.2, false)
      const b = Q(s, z1, 0), ring = rect(b[0] - 0.26, b[1] - 0.26, b[0] + 0.26, b[1] + 0.26)
      cap(roof, ring, z1, false)
      spike(roof, ring, b[0], b[1], z1, z1 + 0.95)
    }
    for (const c of arches) for (const d of [-1.13, 1.13]) pin(c + d, ZV - 0.3, 12.2)
    pin(0.31, ZV - 0.3, 9.6); pin(Lf - 0.31, ZV - 0.3, 9.6)
    // side walls with one arch each
    for (const s of [[[PX0, PY0], [NX0 - 0.1, PY0]], [[NX0 - 0.1, PY1], [PX0, PY1]]] as Seg[]) {
      const L = len(s), c = L / 2 + (s[0][0] === PX0 ? 0.25 : -0.25)
      const h: Hole = { ring: ptRing(c, 1.15, 3.3, 5.0, 1.5, aseg), d: 0.55 }
      cutWall(brick, s, 0, 0, flat(L, ZV), [h])
      cutWall(brick, s, -0.55, 1.8, flat(L, 7.5), [h], true)
      slabOn(dark, s[0], s[1], c - 1.15, c + 1.15, 3.22, 3.36, 0.08, -0.63)
    }
    cutWall(brick, F, -t, 1.8, flat(Lf, 7.5), holes.filter((h) => !h.fill), true)
    // inside: floor, pale vault, and the back wall (plastered, but in deep shade: granite
    // grey, as the arches look from the street) with the church door and two side doors
    cap(dark, rect(PX0 + 0.05, PY0 + 0.05, NX0 - 0.1, PY1 - 0.05), 1.8)
    cap(white, rect(PX0 + 0.05, PY0 + 0.05, NX0 - 0.1, PY1 - 0.05), 7.5, false)
    const B: Seg = [[NX0 - 0.15, PY1], [NX0 - 0.15, PY0]]
    for (const i of [0, 2]) {
      const { P } = along(B[0], B[1])
      rectOn(dark, B[0], B[1], arches[i], 1.9, 1.8, 7.2, 0.06)
      face(brick, ptRing(arches[i], 1.15, 1.8, 3.9, 1.0, aseg).map(([a, z]) => P(a, z, 0.12)), [-1, 0, 0])
      face(dark, ptRing(arches[i], 0.85, 1.8, 3.8, 0.8, aseg).map(([a, z]) => P(a, z, 0.18)), [-1, 0, 0])
    }
    {
      const { P } = along(B[0], B[1]), c = arches[1]
      rectOn(dark, B[0], B[1], c, 2.2, 1.8, 7.2, 0.06)
      face(brick, ptRing(c, 1.5, 1.8, 4.9, 1.6, aseg).map(([a, z]) => P(a, z, 0.12)), [-1, 0, 0])
      face(dark, ptRing(c, 1.1, 1.8, 3.6, 0.9, aseg).map(([a, z]) => P(a, z, 0.18)), [-1, 0, 0])
      if (detail) for (const d of [-0.4, 0.4]) face(win, ptRing(c + d, 0.28, 4.75, 5.3, 0.4, 3).map(([a, z]) => P(a, z, 0.18)), [-1, 0, 0])
    }
    // three saddle roofs running back from the gables, meeting in valleys
    for (let i = 0; i < 3; i++) {
      const y0 = PY1 - v[i], y1 = PY1 - v[i + 1], c = PY1 - arches[i], R = 11.2, xa = PX0 + 0.3, xb = NX0
      face(roof, [[xa, y0, ZV], [xb, y0, ZV], [xb, c, R], [xa, c, R]], [0, 1, 1])
      face(roof, [[xa, y1, ZV], [xb, y1, ZV], [xb, c, R], [xa, c, R]], [0, -1, 1])
    }
    for (const y of [PY0, PY1]) { const g = Math.sign(y); slabOn(roof, g < 0 ? [PX0 + 0.35, y] : [NX0 - 0.1, y], g < 0 ? [NX0 - 0.1, y] : [PX0 + 0.35, y], 0, NX0 - PX0 - 0.45, ZV - 0.2, ZV + 0.02, 0.25, -0.1) }
    // granite base, broken by the steps
    const cA = arches[1]
    slabOn(dark, F[0], F[1], -0.12, cA - 1.7, 0, 1.8, 0.12, 0, true, false)
    slabOn(dark, F[0], F[1], cA + 1.7, Lf + 0.12, 0, 1.8, 0.12, 0, true, false)
    for (const s of [[[PX0, PY0], [NX0, PY0]], [[NX0, PY1], [PX0, PY1]]] as Seg[]) slabOn(dark, s[0], s[1], s[0][0] === PX0 ? -0.12 : 0, len(s) + (s[0][0] === PX0 ? 0 : 0.12), 0, 1.8, 0.12, 0, true, false)
    const steps = detail ? 8 : 4
    for (let k = 0; k < steps; k++) slabOn(dark, F[0], F[1], cA - (k ? 1.4 : 1.7), cA + (k ? 1.4 : 1.7), 0, 1.8 - (k * 1.8) / steps, 0.14 + (k * 2.4) / steps, k ? 0.1 : -t, true, false)
    // cheek walls beside the steps
    for (const d of [-1.55, 1.55]) slabOn(dark, F[0], F[1], cA + d - 0.18, cA + d + 0.18, 0, 1.2, 2.2, 0.1, true, false)
    // buttresses between the arches and across the corners
    for (const y of [-1.8, 2.6]) buttress(brick, roof, [PX0, y + 0.5], [PX0, y - 0.5], [[1.25, 4.7, 5.5], [0.6, 6.4, 7.5]], [dark, 1.8])
    for (const g of [1, -1]) {
      const y = g > 0 ? PY1 : PY0, r = 0.4 * Math.SQRT1_2
      const p: XY = [PX0 - r, y - g * r], q: XY = [PX0 + r, y + g * r]
      buttress(brick, roof, g > 0 ? q : p, g > 0 ? p : q, [[1.2, 4.7, 5.6], [0.55, 6.5, 7.4]], [dark, 1.8])
    }
  }

  // ---------------------------------------------------------------- chapels: polygons with steep pyramid roofs
  for (const sg of [-1, 1]) {
    const y0 = sg < 0 ? NY0 : NY1
    const ring: XY[] = sg < 0
      ? [[-10.3, -6.9], [-7.8, -6.9], [-7.9, -13.0], [-10.5, -12.9], [-12.1, -11.2], [-12.1, -9.0]]
      : [[-10.3, 7.7], [-11.8, 9.2], [-12.1, 11.5], [-10.4, 12.9], [-7.8, 12.9], [-7.8, 7.7]]
    const ccw = area(ring) > 0 ? ring : ring.slice().reverse()
    const cx = -9.9, cy = sg < 0 ? -10.1 : 10.4
    const grow = (o: number) => ccw.map(([x, y]) => { const dx = x - cx, dy = y - cy, l = Math.hypot(dx, dy); return [x + (dx / l) * o, y + (dy / l) * o] as XY })
    const foot = grow(0.14)
    walls(dark, foot, 0, 1.4)
    ledge(dark, foot, ccw, 1.4)
    const over = grow(0.4)
    spike(roof, over, cx, cy, 7.3, 12.6)
    cap(roof, over, 7.3, false)
    if (detail) { bead(dark, cx, cy, 12.7, 0.16, 6); rod(dark, cx, cy, 12.7, 13.5, 0.05) }
    for (let i = 0; i < ccw.length; i++) {
      const s: Seg = [ccw[i], ccw[(i + 1) % ccw.length]], L = len(s)
      const mx = (s[0][0] + s[1][0]) / 2, my = (s[0][1] + s[1][1]) / 2
      const free = L > 1.6 && Math.abs(my - y0) > 0.2 && mx < -8.0 // not against nave or transept
      // a round-arched window in a shallow recess on each free face
      const w = 0.36, zs = 4.9
      const arc: XY[] = Array.from({ length: aseg * 2 + 1 }, (_, k) => [L / 2 + w * Math.cos((k / (aseg * 2)) * Math.PI), zs + w * Math.sin((k / (aseg * 2)) * Math.PI)] as XY)
      cutWall(brick, s, 0, 0, flat(L, 7.6), free ? [{ ring: [[L / 2 - w, 2.9], [L / 2 + w, 2.9], ...arc.slice(0, -1), [L / 2 - w, zs]], d: 0.2, fill: win }] : [])
      if (free) slabOn(dark, s[0], s[1], L / 2 - w - 0.08, L / 2 + w + 0.08, 2.72, 2.92, 0.1)
      // the white arched frieze under the eaves
      if (mx < -8.0) {
        if (detail) { const n = Math.max(2, Math.round(L / 0.5)); for (let k = 0; k < n; k++) slabOn(white, s[0], s[1], (L * (k + 0.22)) / n, (L * (k + 0.78)) / n, 6.75, 7.1, 0.07, 0, true, true, false) }
        else slabOn(white, s[0], s[1], 0, L, 6.75, 7.1, 0.07, 0, true, true, false)
      }
    }
  }

  // ---------------------------------------------------------------- the polygonal apse in front of the chancel
  {
    const apse: XY[] = [[16.8, -4.0], [18.9, -4.0], [19.0, -2.7], [20.7, -1.2], [20.6, 1.0], [19.1, 2.6], [19.0, 4.0], [16.8, 4.0]]
    const grow = (o: number) => apse.map(([x, y]) => [x + (x > 17 ? o : 0), y + (Math.abs(y) > 2 ? Math.sign(y) * o : 0)] as XY)
    const foot = grow(0.1)
    walls(dark, foot, 0, 2.6)
    ledge(dark, foot, apse, 2.6)
    const over = grow(0.35)
    spike(roof, over, 18.0, 0, 6.2, 9.4)
    face(roof, [[16.8, -4.35, 6.2], [16.8, 4.35, 6.2], [18.0, 0, 9.4]], [-1, 0, 0.1])
    cap(roof, over, 6.2, false)
    if (detail) { bead(cu, 18.0, 0, 9.5, 0.16, 6); rod(cu, 18.0, 0, 9.5, 10.4, 0.05) }
    for (let i = 0; i < apse.length - 1; i++) {
      const s: Seg = [apse[i], apse[i + 1]], L = len(s)
      cutWall(brick, s, 0, 0, flat(L, 6.4), L > 1.8 && i > 0 && i < apse.length - 2 ? [{ ring: ptRing(L / 2, 0.5, 3.3, 4.7, 0.6, aseg), d: 0.2, fill: win }] : [])
    }
  }

  // ---------------------------------------------------------------- friezes under the eaves
  {
    const segs: Seg[] = [
      [[NX0, NY0], [TX0, NY0]], [[TX1, NY0], [NX1, NY0]], [[NX1, NY1], [TX1, NY1]], [[TX0, NY1], [NX0, NY1]],
      [[TX0, TY1], [TX0, NY1]], [[TX0, NY0], [TX0, TY0]], [[TX1, TY0], [TX1, NY0]], [[TX1, NY1], [TX1, TY1]],
      [[NX1, CY0], [CX1, CY0]], [[CX1, CY1], [NX1, CY1]],
    ]
    for (const s of segs) {
      const L = len(s), z = s[0][0] >= NX1 && s[1][0] >= NX1 && Math.abs(s[0][1]) < 5 ? CEAVE : EAVE
      // a glazed band, over it the white arched frieze, over that the corbel course
      slabOn(dark, s[0], s[1], 0, L, z - 1.42, z - 1.27, 0.08, 0, true, true, false)
      if (detail) {
        const n = Math.round(L / 0.6)
        for (let k = 0; k < n; k++) slabOn(white, s[0], s[1], (L * (k + 0.2)) / n, (L * (k + 0.8)) / n, z - 1.15, z - 0.75, 0.07, 0, true, true, false)
      } else slabOn(white, s[0], s[1], 0, L, z - 1.15, z - 0.75, 0.07, 0, true, true, false)
    }
    if (detail) {
      // glazed string courses round the plinth storey of the transept gables
      for (const s of [[[TX0, TY0], [TX1, TY0]], [[TX1, TY1], [TX0, TY1]]] as Seg[]) for (const [a, b] of [[0, 5.2], [len(s) - 5.2, len(s)]]) slabOn(dark, s[0], s[1], a, b, 7.6, 7.78, 0.07, 0, true, true, false)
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

function area(r: XY[]) { return r.reduce((s, a, i) => { const b = r[(i + 1) % r.length]; return s + a[0] * b[1] - b[0] * a[1] }, 0) / 2 }

await saveLods('rostock-heiligen-geist-kirche', 'Heiligen-Geist-Kirche', build(false), build(true), {
  frame: 'x along the nave (bearing 104), y across it, z up; metres; bearing 14; origin on the ground at the anchor',
  anchor: [54.088584, 12.116824],
  bearing: 14,
})
