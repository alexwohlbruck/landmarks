/**
 * Teepott, Seepromenade, Warnemünde (Rostock): original procedural geometry,
 * CC0-1.0, no textures.  bun generators/rostock-teepott.ts
 *
 * Writes two levels of detail in the same frame:
 * - models/rostock-teepott.glb, the low model;
 * - models/rostock-teepott.detail.glb: the glazing bay by bay with its two
 *   transoms and the balustrade rail in the upper hall, the ground-floor
 *   shop fronts with their frames and doors, a finer shell with a rounded
 *   edge beam, and the three struts' foot blocks.
 *
 * Frame: x east, y north, z up, metres; bearing 0. Anchor lng 12.085702,
 * lat 54.181673, the centroid of OSM way/34329242 (the roof's plan).
 *
 * One building: the 1968 sea restaurant by Ulrich Müther (shell) with Erich
 * Kaufmann, Hans Fleischhauer and Carl-Heinz Pastor (restaurant). A round,
 * glazed two-storey hall (a third storey is below the promenade on the
 * harbour side) under a thin concrete roof of three hyperbolic-paraboloid
 * shells. The shells meet in three valleys that run from the centre down to
 * three low points, where three inclined concrete bands carry the roof to
 * the ground; between the valleys each shell lifts to a pointed tip, so the
 * roof is a rounded triangle in plan with three upswept corners. The
 * lighthouse 30 m to the south-south-east is its own model
 * (rostock-leuchtturm-warnemuende).
 *
 * Identity, in order: the three upswept shell tips and the deep arch each
 * free edge draws between a tip and a low point; the white inclined struts
 * at the three low points; the glass hall under the shell, its glazing
 * reaching up to the soffit; the dark blue fascia band between the ground
 * floor and the hall; the pale soffit against the grey top and the dark edge
 * beam.
 *
 * The shell's geometry. Each of the three shells is the hypar
 *   z = ZC + A u^2 - B v^2
 * with u along its tip's direction from the centre and v across it, so its
 * rulings run straight and it rises along the tip's axis and falls to either
 * side. Neighbouring shells meet exactly on the lines halfway between the
 * tips, the valleys. ZC, A and B are fitted to the surface model:
 *   centre 8.5 m; along a tip's axis 9.3 at 8 m out, 10.0 at 12 m, 10.9 at
 *   16 m (A = 0.0095 fits all three to 0.2 m); along a valley 7.6 at 6.3 m,
 *   6.2 at 10.8 m, 4.5 at the rim 15.5 m (A/4 - 3B/4 = -0.0166, B = 0.0253).
 * The rim is wherever the plan outline cuts this surface, so the free edges'
 * arches come from the plan alone: 12 m at the tips, 4-4.7 m at the low
 * points.
 *
 * Evidence
 *  - OSM (© OpenStreetMap contributors, ODbL): way/34329242, building=retail,
 *    name Teepott, height 15.12 m, building:levels 3, roof:shape many,
 *    roof:architecture hypar, roof:colour grey, architect Ulrich Müther,
 *    wikidata Q2400135. The outline is the roof's plan (it matches the
 *    orthophoto's shell edge to under a metre). Its tips are at compass 334,
 *    214 and 94 degrees from the centroid, 20.7, 18.9 and 19.3 m out; the
 *    low points at about 34, 274 and 154 degrees, 15-17 m out.
 *  - Surface model and bare earth, 1 m: © GeoBasis-DE/M-V 2024, DOM1 (WCS
 *    https://www.geodaten-mv.de/dienste/dom_wcs) and DGM (WCS
 *    https://www.geodaten-mv.de/dienste/dgm_wcs). The promenade under and
 *    around the building is flat to 0.2 m (5.8 m above sea level); the shell
 *    heights above come from it. East of the building the ground drops 3 m
 *    to the street along the harbour mole, from 2 m outside the outline.
 *  - Orthophoto: © GeoBasis-DE/M-V 2024, 20 cm DOP (WMS
 *    https://www.geodaten-mv.de/dienste/adv_dop): the plan, the three valley
 *    creases from the centre to the low points, the grey top.
 *  - Photos (Wikimedia Commons), all daylight:
 *    Gunnar Klack, "2009-12-28-Teepott-Warnemuende-11.jpg" ... "-17.jpg",
 *      CC BY-SA 4.0, https://commons.wikimedia.org/wiki/File:2009-12-28-Teepott-Warnemuende-12.jpg
 *      (-12: the north-west tip end on, from the beach: the arch of its two
 *      free edges, the glazing in bays with two transoms, the blue band);
 *      https://commons.wikimedia.org/wiki/File:2009-12-28-Teepott-Warnemuende-13.jpg
 *      (-13: the west low point end on, from the beach, the lighthouse
 *      behind: both tips as wings, the strut seen end on as a white wedge,
 *      the grey top with its valley crease; used to scale the tips, 11.6 m
 *      over the ground, from the 33.3 m between them);
 *      https://commons.wikimedia.org/wiki/File:2009-12-28-Teepott-Warnemuende-14.jpg
 *      (-14: from the promenade, south-west: the shop fronts, the blue
 *      band, the south strut running down to the ground);
 *      https://commons.wikimedia.org/wiki/File:2009-12-28-Teepott-Warnemuende-16.jpg
 *      (-16: from the harbour street, east: the lower storey and terrace);
 *    W. Bulach, "00 3644 Warnemünde - Leuchtturm und Teepot.jpg", CC BY-SA
 *      4.0, https://commons.wikimedia.org/wiki/File:00_3644_Warnem%C3%BCnde_-_Leuchtturm_und_Teepot.jpg
 *      (from the beach, north-west);
 *    Dansch79, "Warnemuende Teepott Leuchtturm 2016.jpg", CC BY-SA 4.0,
 *      https://commons.wikimedia.org/wiki/File:Warnemuende_Teepott_Leuchtturm_2016.jpg
 *  - Published: de.wikipedia.org/wiki/Teepott_Warnemünde: 1968; a roof of
 *    three hyperbolic-paraboloid shells about 30 m across, 7 cm thick in the
 *    middle and 10 cm at the edge, about 1200 m2, carried only by three
 *    inclined reinforced-concrete bands; three storeys, the upper two seen
 *    from the promenade and the beach.
 *
 * Base and elevation: elevation 0. The building stands on the flat
 * promenade, but its east tip overhangs the top of a 3 m drop to the
 * harbour street, and the map's terrain (Mapterhorn z15) smooths that drop
 * into the plan, so the map stands the model 1.5 m below the promenade
 * (bun tools/terrain.ts check). The model is built to that: z = 0 is the
 * map's lowest ground under the plan, the promenade is z = G = 1.5, and the
 * hall's glass wall runs down to z = 0, where it sinks into the promenade
 * on the west and stands as the lower storey toward the harbour street on
 * the east, as the real one does (photo -16). The check then prints ok
 * twice.
 *
 * Heights above the promenade (z = G in the generator):
 *  - measured (surface model): the shell, as above; the tips 12 m (OSM's
 *    15.12 m is from the harbour street, 3 m lower);
 *  - measured from the photos (-13 and -14, scaled by the tips): the ground
 *    storey 2.9 m, the blue band 2.9-3.8 m; the glass hall's wall 14.6 m
 *    from the centre (its width against the tips' in -13, allowing for the
 *    tips standing 12 m nearer the camera; it leaves 0.6 m of overhang at
 *    the south low point, as -13 shows, and the tips reaching about 20 % of
 *    the hall's width past it, as -14 and -16 show); the struts: short
 *    white wedges, 1.8 m wide under the rim tapering to 0.45 m, falling at
 *    about 50 degrees to feet 3.6 m outside the rim (the orthophoto shows the
 *    west strut's top running 4.4 m out from the shell's edge);
 *  - checked: OSM's outline matches the orthophoto's shell edge at all three
 *    tips to about 0.5 m (the roof edge sits slightly north-west of it, the
 *    relief displacement of the raised tips), so the outline is kept;
 *  - estimated: the shell drawn 0.3 m thick (really 7-10 cm, thickened so
 *    the edge beam reads); the glazing bays, 36 round the hall (2.4 m, as
 *    counted in -12); the transoms at 5.0 and 7.4 m.
 *
 * Doubts: the lower storey on the harbour side (photo -16) and its terrace
 * stand outside the roof's outline, where the map's terrain already has the
 * promenade edge, and are not modelled; the beach terrace's windbreak fence
 * and parasols are seasonal and left out, as are the signs. The struts' feet
 * are outside the outline (OSM maps no building there). No night photo was
 * checked: the hall's glazing glows, the shell is dark.
 */
import { Part, type V3 } from './mesh'
import { PALETTE, finish } from './palette'
import { saveLods } from './rostock-rathaus'
import type { MaterialSpec } from './mesh'

type Layer = { part: Part; material: MaterialSpec }
type XY = [number, number]

// The roof's plan: OSM way/34329242 in metres from the anchor (x east, y north).
const OUTLINE: XY[] = [
  [19.0, 1.8], [17.2, 5.4], [13.4, 9.6], [8.4, 13.7], [1.8, 17.6], [-4.2, 19.4], [-7.7, 19.2], [-10.3, 17.9],
  [-12.6, 15.5], [-14.6, 11.3], [-16.1, 7.1], [-16.8, 2.0], [-16.8, -3.4], [-15.8, -10.2], [-13.5, -13.2],
  [-10.0, -16.1], [-5.8, -16.7], [-1.7, -16.4], [3.7, -14.8], [6.0, -14.0], [9.5, -12.3], [13.8, -9.5],
  [16.2, -7.1], [18.2, -4.6], [19.2, -1.7],
]
const TIPS = [334, 214, 94] // compass azimuths of the three tips
// G: the promenade over the model's base. The map stands the model on the lowest ground
// under its plan, which here is the foot of the drop to the harbour street east of the
// tip (the terrain check's reading); the hall's wall runs down to it.
const G = 1.5
const ZC = 8.5 + G, A = 0.0095, B = 0.0253
const T = 0.3 // shell thickness as drawn
const FOOT = 3.6 // the struts' feet outside the rim (orthophoto: the west strut's white top runs 4.4 m out)
// the drawn terrain over z = 0 at the north-east, west and south-south-east foot (tools/terrain.ts)
const FEET = [1.1, 2.2, 2.2]
const RH = 14.6 // the glass hall's wall
const BAND0 = G + 2.9, BAND1 = G + 3.8, BAND_OUT = 0.3
const D2R = Math.PI / 180

const dir = (az: number): XY => [Math.sin(az * D2R), Math.cos(az * D2R)]

/** Distance from the anchor to the outline along compass azimuth az. */
function rayR(az: number): number {
  const [dx, dy] = dir(az)
  let best = Infinity
  for (let i = 0; i < OUTLINE.length; i++) {
    const [ax, ay] = OUTLINE[i], [bx, by] = OUTLINE[(i + 1) % OUTLINE.length]
    const ex = bx - ax, ey = by - ay
    const den = dx * ey - dy * ex
    if (Math.abs(den) < 1e-9) continue
    const t = (ax * ey - ay * ex) / den, s = (ax * dy - ay * dx) / den
    if (t > 0 && s >= 0 && s <= 1) best = Math.min(best, t)
  }
  return best
}
/** The outline's radius, smoothed over a few degrees so the rim has no kinks. */
function R(az: number): number {
  let s = 0, w = 0
  for (let d = -6; d <= 6; d += 1.5) { const k = 1 - Math.abs(d) / 7.5; s += k * rayR(az + d); w += k }
  return s / w
}

/** Which shell a compass azimuth lies on, and the angle from its tip's axis (-60..60). */
function sector(az: number): [number, number] {
  for (let k = 0; k < 3; k++) {
    let d = ((az - TIPS[k]) % 360 + 540) % 360 - 180
    if (Math.abs(d) <= 60 + 1e-9) return [k, d]
  }
  return [0, 0]
}
/** The shell's top at (x, y), on shell k (or the shell over it). */
function shellZ(x: number, y: number, k?: number): number {
  if (k === undefined) k = sector(Math.atan2(x, y) / D2R)[0]
  const [ex, ey] = dir(TIPS[k])
  const u = x * ex + y * ey, v = x * ey - y * ex
  return ZC + A * u * u - B * v * v
}
function shellN(x: number, y: number, k: number): V3 {
  const [ex, ey] = dir(TIPS[k])
  const u = x * ex + y * ey, v = x * ey - y * ex
  // grad z = 2A u e - 2B v f, f = (ey, -ex)
  const gx = 2 * A * u * ex - 2 * B * v * ey, gy = 2 * A * u * ey + 2 * B * v * ex
  const l = Math.hypot(gx, gy, 1)
  return [-gx / l, -gy / l, 1 / l]
}

const face = (p: Part, pts: V3[], n0: V3) => {
  const l = Math.hypot(...n0) || 1, n: V3 = [n0[0] / l, n0[1] / l, n0[2] / l]
  for (let i = 1; i + 1 < pts.length; i++) p.tri(pts[0], pts[i], pts[i + 1], undefined, undefined, undefined, [n, n, n])
}

/** The three shells: top, soffit and edge beam. */
function shell(top: Part, soffit: Part, edge: Part, na: number, nr: number) {
  for (let k = 0; k < 3; k++) {
    const grid: { p: V3; n: V3 }[][] = []
    for (let i = 0; i <= na; i++) {
      const d = -60 + (120 * i) / na, az = TIPS[k] + d, [dx, dy] = dir(az), rr = R(az)
      const col: { p: V3; n: V3 }[] = []
      for (let j = 0; j <= nr; j++) {
        // rings closer together toward the rim, where the shell curves most
        const t = 1 - (1 - j / nr) ** 1.4, x = dx * rr * t, y = dy * rr * t
        col.push({ p: [x, y, shellZ(x, y, k)], n: shellN(x, y, k) })
      }
      grid.push(col)
    }
    for (let i = 0; i < na; i++) {
      for (let j = 0; j < nr; j++) {
        const a = grid[i][j], b = grid[i + 1][j], c = grid[i + 1][j + 1], d = grid[i][j + 1]
        if (j === 0) top.tri(a.p, c.p, d.p, undefined, undefined, undefined, [a.n, c.n, d.n])
        else {
          top.tri(a.p, b.p, c.p, undefined, undefined, undefined, [a.n, b.n, c.n])
          top.tri(a.p, c.p, d.p, undefined, undefined, undefined, [a.n, c.n, d.n])
        }
        const dn = (q: { p: V3; n: V3 }): V3 => [q.p[0], q.p[1], q.p[2] - T]
        const neg = (q: { p: V3; n: V3 }): V3 => [-q.n[0], -q.n[1], -q.n[2]]
        if (j === 0) soffit.tri(dn(a), dn(c), dn(d), undefined, undefined, undefined, [neg(a), neg(c), neg(d)])
        else {
          soffit.tri(dn(a), dn(b), dn(c), undefined, undefined, undefined, [neg(a), neg(b), neg(c)])
          soffit.tri(dn(a), dn(c), dn(d), undefined, undefined, undefined, [neg(a), neg(c), neg(d)])
        }
      }
      // the edge beam: the rim's face, outward
      const a = grid[i][nr].p, b = grid[i + 1][nr].p
      const ex = b[0] - a[0], ey = b[1] - a[1], l = Math.hypot(ex, ey) || 1
      // outward normal: the outline runs clockwise here (increasing azimuth), so outward is (-ey, ex)
      const n: V3 = [-ey / l, ex / l, 0]
      // (flush with the shell's top and its soffit: standing proud, the far rim showed its back)
      face(edge, [[a[0], a[1], a[2]], [a[0], a[1], a[2] - T], [b[0], b[1], b[2] - T], [b[0], b[1], b[2]]], n)
    }
  }
}

/** A flat panel on the hall's facet between angles az0..az1 at radius r, z0..z1 (z1 may vary). */
function facetPanel(p: Part, r: number, az0: number, az1: number, z0: number, z1a: number, z1b: number) {
  const [ax, ay] = dir(az0), [bx, by] = dir(az1)
  const m = dir((az0 + az1) / 2)
  // the facet is the chord; push the radius so the chord's middle is at r
  const rc = r / Math.cos(((az1 - az0) / 2) * D2R)
  const n: V3 = [m[0], m[1], 0]
  face(p, [[ax * rc, ay * rc, z0], [ax * rc, ay * rc, z1a], [bx * rc, by * rc, z1b], [bx * rc, by * rc, z0]], n)
}

/** A vertical strip (mullion) at azimuth az, centred on the facets' corner, standing out `out`. */
function mullion(p: Part, r: number, az: number, w: number, z0: number, z1: number, out: number, step: number) {
  const rc = r / Math.cos((step / 2) * D2R)
  const [cx, cy] = dir(az), tx = cy, ty = -cx // tangent toward increasing azimuth
  const P = (s: number, d: number, z: number): V3 => [cx * (rc + d) + tx * s, cy * (rc + d) + ty * s, z]
  const zTop = (s: number) => Math.min(z1, shellZ(P(s, 0, 0)[0], P(s, 0, 0)[1]) - T)
  face(p, [P(-w, out, z0), P(-w, out, zTop(-w)), P(w, out, zTop(w)), P(w, out, z0)], [cx, cy, 0])
  face(p, [P(-w, 0, z0), P(-w, 0, zTop(-w)), P(-w, out, zTop(-w)), P(-w, out, z0)], [-tx, -ty, 0])
  face(p, [P(w, out, z0), P(w, out, zTop(w)), P(w, 0, zTop(w)), P(w, 0, z0)], [tx, ty, 0])
}

/** A horizontal ring band round the hall at z0..z1, out from r by `out`, with top and bottom caps. */
function ring(p: Part, r: number, out: number, z0: number, z1: number, n: number, az0: number, clip = false) {
  const step = 360 / n
  for (let i = 0; i < n; i++) {
    const a0 = az0 + i * step, a1 = a0 + step
    const rc = (r + out) / Math.cos((step / 2) * D2R), ri = r / Math.cos((step / 2) * D2R)
    const [ax, ay] = dir(a0), [bx, by] = dir(a1), m = dir(a0 + step / 2)
    let za = z1, zb = z1
    if (clip) { za = Math.min(z1, shellZ(ax * rc, ay * rc) - T - 0.05); zb = Math.min(z1, shellZ(bx * rc, by * rc) - T - 0.05) }
    if (za <= z0 + 0.05 || zb <= z0 + 0.05) continue
    face(p, [[ax * rc, ay * rc, z0], [ax * rc, ay * rc, za], [bx * rc, by * rc, zb], [bx * rc, by * rc, z0]], [m[0], m[1], 0])
    face(p, [[ax * ri, ay * ri, za], [bx * ri, by * ri, zb], [bx * rc, by * rc, zb], [ax * rc, ay * rc, za]], [0, 0, 1])
    face(p, [[ax * ri, ay * ri, z0], [ax * rc, ay * rc, z0], [bx * rc, by * rc, z0], [bx * ri, by * ri, z0]], [0, 0, -1])
  }
}

/** A tapering box from a to b (centre lines), widths w0 -> w1 across, depth d below the top line. */
function strut(p: Part, a: V3, b: V3, w0: number, w1: number, d: number) {
  const ex = b[0] - a[0], ey = b[1] - a[1], l = Math.hypot(ex, ey)
  const sx = -ey / l, sy = ex / l // across
  const C = (q: V3, w: number, s: number, dz: number): V3 => [q[0] + sx * w * s, q[1] + sy * w * s, q[2] + dz]
  const top = [C(a, w0, -1, 0), C(a, w0, 1, 0), C(b, w1, 1, 0), C(b, w1, -1, 0)]
  const bot = [C(a, w0, -1, -d), C(a, w0, 1, -d), C(b, w1, 1, -d), C(b, w1, -1, -d)]
  const slope = (b[2] - a[2]) / l
  face(p, [top[0], top[3], top[2], top[1]], [(-slope * ex) / l, (-slope * ey) / l, 1])
  face(p, [bot[0], bot[1], bot[2], bot[3]], [(slope * ex) / l, (slope * ey) / l, -1])
  face(p, [top[0], bot[0], bot[3], top[3]], [-sx, -sy, 0])
  face(p, [top[1], top[2], bot[2], bot[1]], [sx, sy, 0])
  face(p, [top[2], top[3], bot[3], bot[2]], [ex / l, ey / l, 0])
  face(p, [top[0], top[1], bot[1], bot[0]], [-ex / l, -ey / l, 0]) // the near end, closed too
}

function build(detail: boolean): Layer[] {
  const top = new Part(), soffit = new Part(), edge = new Part(), blue = new Part(), win = new Part(), door = new Part()

  // ------------------------------------------------------------ the shell
  shell(top, soffit, edge, detail ? 40 : 26, detail ? 18 : 10)

  // ------------------------------------------------------------ the struts
  for (let k = 0; k < 3; k++) {
    const az = TIPS[k] + 60, [dx, dy] = dir(az), rs = R(az)
    const P = (r: number, z: number): V3 => [dx * r, dy * r, z]
    const zr = shellZ(dx * rs, dy * rs, k) - T
    // the band runs on under the valley a little way, then down to its foot 6 m out
    // a short wedge: from the glass out under the valley to the low point, then
    // steeply (about 50 degrees) down to its foot 3.6 m outside the rim (DOP)
    const r0 = RH + 0.15, z0 = shellZ(dx * r0, dy * r0, k) - T
    strut(soffit, P(r0, z0 + 0.1), P(rs, zr + 0.05), 1.8, 1.8, 0.75)
    // it ends on the ground the map draws there, which lies higher at two feet than at the
    // third, following the same line; the block's top shows, the rest is let into the ground
    const drop = zr + 0.05 - (G + 0.75), gz = FEET[k], foot = (FOOT * (drop + G - gz + 0.45)) / drop
    strut(soffit, P(rs, zr + 0.05), P(rs + foot, gz + 0.3), 1.8, 0.45, 0.75)
    if (detail) {
      // the foot block
      const [fx, fy] = [dx * (rs + foot), dy * (rs + foot)]
      strut(edge, [fx - dx * 0.6, fy - dy * 0.6, gz + 0.14], [fx + dx * 0.6, fy + dy * 0.6, gz + 0.14], 0.55, 0.55, 0.6)
    }
  }

  // ------------------------------------------------------------ the hall
  const N = 36, step = 360 / N, az0 = TIPS[0]
  const underAt = (az: number, r: number) => { const [x, y] = dir(az); return shellZ(x * r, y * r) - T + 0.04 }
  for (let i = 0; i < N; i++) {
    const a0 = az0 + i * step, a1 = a0 + step
    const rc = RH / Math.cos((step / 2) * D2R)
    // ground storey and upper hall: glass up to the soffit
    facetPanel(win, RH, a0, a1, 0, BAND0, BAND0)
    facetPanel(win, RH, a0, a1, BAND1, underAt(a0, rc), underAt(a1, rc))
  }
  // the blue fascia band
  ring(blue, RH, BAND_OUT, BAND0, BAND1, N, az0)
  // frames: mullions at every facet corner (every other one in the low model), a plinth, transoms
  for (let i = 0; i < N; i++) {
    if (!detail && i % 2) continue
    const az = az0 + i * step
    mullion(edge, RH, az, detail ? 0.09 : 0.14, G, BAND0, 0.08, step)
    mullion(edge, RH, az, detail ? 0.09 : 0.14, BAND1, 30, 0.08, step)
  }
  ring(edge, RH, 0.08, G, G + 0.6, N, az0)
  if (detail) {
    // the upper hall's transoms and the balustrade rail behind the lowest panes
    for (const z of [G + 5.0, G + 7.4]) ring(edge, RH, 0.07, z - 0.08, z + 0.08, N, az0, true)
    ring(edge, RH, 0.07, G + 4.65, G + 4.75, N, az0, true)
    // ground floor: a transom over the shop fronts, and the doors
    ring(edge, RH, 0.07, G + 2.3, G + 2.42, N, az0)
    for (let i = 0; i < N; i++) {
      const a = az0 + (i + 0.5) * step
      mullion(edge, RH, a, 0.05, G + 0.6, BAND0, 0.06, step)
    }
    // doors: the main entrance on the promenade (south-west, photo -14), and two side doors
    const D0 = G + 0.5 // the terrain the map draws stands 0.5-0.6 m over G at the doors
    for (const az of [228, 186, 300]) {
      const rc = RH + 0.2 // clear of the plinth ring and the mullions (they fought at 0.1)
      const [cx, cy] = dir(az), tx = cy, ty = -cx
      const P = (s: number, z: number): V3 => [cx * rc + tx * s, cy * rc + ty * s, z]
      face(door, [P(-1.0, D0), P(-1.0, D0 + 2.25), P(1.0, D0 + 2.25), P(1.0, D0)].reverse(), [cx, cy, 0])
      face(edge, [P(-0.03, D0), P(-0.03, D0 + 2.25), P(0.03, D0 + 2.25), P(0.03, D0)].map(([x, y, z]) => [x + cx * 0.06, y + cy * 0.06, z] as V3).reverse(), [cx, cy, 0])
    }
  } else {
    for (const z of [G + 5.0, G + 7.4]) ring(edge, RH, 0.07, z - 0.1, z + 0.1, N, az0, true)
  }

  const layers: Layer[] = [
    { part: top, material: finish('teepott-shell', 0xb3b8ba) },
    { part: soffit, material: finish('teepott-soffit', 0xeeebe4) },
    { part: edge, material: finish('teepott-frame', 0x6c7378) },
    { part: blue, material: finish('teepott-blue', 0x485c8e) },
    { part: win, material: PALETTE.window },
  ]
  if (detail) layers.push({ part: door, material: finish('entrance', 0x7e8c98, 0.35) })
  return layers
}

for (const az of TIPS) console.log(`tip ${az}: R ${R(az).toFixed(1)} z ${shellZ(dir(az)[0] * R(az), dir(az)[1] * R(az)).toFixed(2)}; valley ${az + 60}: R ${R(az + 60).toFixed(1)} z ${shellZ(dir(az + 60)[0] * R(az + 60), dir(az + 60)[1] * R(az + 60)).toFixed(2)}`)

await saveLods('rostock-teepott', 'Teepott', build(false), build(true), {
  frame: 'x east, y north, z up; metres; bearing 0; origin on the promenade at the anchor',
  anchor: [54.181673, 12.085702],
  bearing: 0,
})
