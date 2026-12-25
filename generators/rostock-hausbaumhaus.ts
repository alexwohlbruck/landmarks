/**
 * Hausbaumhaus, Wokrenterstraße 40, Rostock: original procedural geometry,
 * CC0-1.0, no textures.
 * bun generators/rostock-hausbaumhaus.ts
 *
 * Writes two levels of detail in the same frame:
 * - models/rostock-hausbaumhaus.glb, the low model;
 * - models/rostock-hausbaumhaus.detail.glb, drawn from zoom 17: panes and
 *   transoms, the third roll of the ground-floor arches, the scalloped tile
 *   copings, the door's side lights, the iron lintels, the small niche by
 *   No. 41 and the vane on the top step.
 *
 * Map frame: x east, y north, z up, metres, bearing 0. Anchor lng 12.135993,
 * lat 54.090805, the centroid of OSM way/34392373. The street gable faces
 * west onto Wokrenterstraße (its wall runs at 352 degrees); the house runs
 * about 18 m east, and a lower wing of the same outline runs on east from
 * its back along the north side of the yard.
 *
 * One building: the late Gothic brick merchant's house of about 1490, named
 * after the oak "house tree" post inside; restored 1980s and today used by
 * the city (Haus der Architekten / exhibition rooms). With its wing, as OSM
 * maps them in one outline.
 *
 * Identity, in order: the tall stepped street gable in three tiers (the
 * shoulders, the middle tier and a narrow top step like a chimney), with five
 * tall blind niches side by side, each framed by one rounded ochre rod that
 * rises from the sill band and bends into a pointed arch, so that the rods
 * read as double strips between the niches and single ones above the lower
 * arch; pairs of small round-headed windows in three rows in the niches; the
 * three big pointed arches of the ground floor, foot to foot, in moulded
 * rolls of dark glazed brick, holding two large windows and the raised green
 * copper door with its brick steps; the five square first-floor windows over
 * a sill band; the steep dark tile roof behind; the plain triangular back
 * gable with four stepped blind niches.
 *
 * Evidence
 *  - OSM (© OpenStreetMap contributors, ODbL): outline way/34392373
 *    (Hausbaumhaus, building=yes, height 17.7 m, roof gabled, source KVL HRO,
 *    wikidata Q1591000); no building:parts. Neighbours No. 39 (way/34392318)
 *    to the north and No. 41 (way/34392409) to the south share its side
 *    walls.
 *  - Surface model and bare earth, 1 m: © GeoBasis-DE/M-V 2024, DOM1 (WCS
 *    https://www.geodaten-mv.de/dienste/dom_wcs) and DGM (WCS
 *    https://www.geodaten-mv.de/dienste/dgm_wcs). Read above the street at
 *    the gable (z = 0): main roof ridge 15.4-15.6 m (taken 15.6, the 1 m
 *    cells shave a ridge), about 1 m north of the outline's middle line,
 *    the slopes falling about 1.35 m per metre near the ridge and flattening
 *    to about 10.3-10.6 m at the party walls: modelled as 50-degree slopes
 *    to eaves at 10.3; the main house's roof ends at x 0.5..1.5
 *    (OSM puts the back wall at x 1.3..2.7; the model follows OSM); the wing
 *    ridge about 11.1 m along y 2.2, eaves about 6.4 (5.1 over the yard); the yard behind lies
 *    1.3 m above the street (Mapterhorn: 0.6-1.0 m). The top step reads
 *    15.9 m in 1 m cells, blurred: its height is taken from the photo.
 *  - Orthophoto: © GeoBasis-DE/M-V 2024, 20 cm DOP (WMS
 *    https://www.geodaten-mv.de/dienste/adv_dop): ridge east-west, grey-brown
 *    tile roofs on house and wing, the wing's plan.
 *  - Photos (licences checked on Commons, extmetadata LicenseShortName):
 *    Dietmar Rabich, "Rostock, Hausbaumhaus -- 2024 -- 5419.jpg", CC BY-SA
 *      4.0, https://commons.wikimedia.org/wiki/File:Rostock,_Hausbaumhaus_--_2024_--_5419.jpg
 *      (rectified frontal view: every gable and window measurement, at
 *      121.8 px per metre from the 9.07 m OSM front);
 *    Dietmar Rabich, "Rostock, Hausbaumhaus -- 2024 -- 5414.jpg", CC BY-SA
 *      4.0, https://commons.wikimedia.org/wiki/File:Rostock,_Hausbaumhaus_--_2024_--_5414.jpg
 *      (the portal: striped arch ring, door, steps);
 *    Whgler, "Hausbaumhaus Rostock 2026a.jpg", CC BY 4.0,
 *      https://commons.wikimedia.org/wiki/File:Hausbaumhaus_Rostock_2026a.jpg
 *      (from below, south-west: depth of the steps and strips);
 *    Schiwago, "Rostock Hausbaumhaus 2012-05-09.jpg", CC BY-SA 3.0,
 *      https://commons.wikimedia.org/wiki/File:Rostock_Hausbaumhaus_2012-05-09.jpg
 *      (from the south-west with No. 41: the dark tile roof behind the
 *      gable, the gable against its neighbours);
 *    Schiwago, "Rostock Hausbaumhaus hinten 2012-05-09.jpg", CC BY-SA 3.0,
 *      https://commons.wikimedia.org/wiki/File:Rostock_Hausbaumhaus_hinten_2012-05-09.jpg
 *      (the back gable from the yard, and the wing's tiled roof and walls);
 *    Matthias Süßen, "Baumhaus-Rostock-2026-09-msu-11212-0997.jpg", CC BY-SA
 *      4.0, https://commons.wikimedia.org/wiki/File:Baumhaus-Rostock-2026-09-msu-11212-0997.jpg
 *      (the door).
 *  - Published: late Gothic merchant's house, about 1490, the "Hausbaum"
 *    oak post (de.wikipedia.org/wiki/Wokrenterstraße#Hausbaumhaus).
 *
 * Measured from the frontal photo (s along the front from its north corner,
 * z above the street): the gable is symmetric about s 4.23 (the photo's
 * remaining lean of about 0.1 m is taken out), all but the strip s 8.46-9.07
 * to 9.98 by No. 41. Gable top 17.2 (photo 17.1, OSM 17.7), top step 1.01
 * either side of the axis; middle tier top 14.98, 2.65 either side; shoulders
 * 12.36, 4.23 either side; niche frames meeting at 0.82 and 2.41 and ending
 * at 4.02 from the axis, apexes at 16.73, 14.62 and 11.84, the rods 0.23 wide; window rows 8.62-10.2,
 * 10.78-12.15, 12.88-14.12 and a slit at 14.9-15.67; sill band 5.52-5.87;
 * first-floor windows 5.87-7.35; the ground-floor arches do not follow the
 * gable's axis: s 0.44-3.47,
 * 3.47-6.16, 6.16-8.81 to 5.46, 5.46 and 5.27, their rolls 0.42 together;
 * door 4.02-5.64 to 3.7, its sill 1.3. The back gable's niches and windows
 * are read off the yard photo, taken at a slant: good to about 0.3 m.
 *
 * Estimated: the back facade's windows (one photo, partly hidden by a fence
 * and the wing), the wing's windows and its east end (no photo), the side
 * walls (they stand against the neighbours and are drawn plain), the roof's
 * eave line (between the neighbours' fire walls, no photo shows it).
 *
 * Doubts: OSM's back wall is 1-1.5 m further east than the surface model's
 * roof edge. The wing is in the same OSM outline, so it is drawn as a plain
 * plastered two-storey block under a tile roof, as the yard photo shows it.
 */
import { Part, type V3, type MaterialSpec } from './mesh'
import { PALETTE, finish } from './palette'
import { type XY } from './chi-aon-center'
import { along, archOn, face, rectOn } from './phl-independence-hall'
import { wallSlab } from './amsterdam-westerkerk'
import { saveLods, slabOn } from './rostock-rathaus'

type Layer = { part: Part; material: MaterialSpec }

// ---- plan (OSM way/34392373, in metres from the anchor)
const NW: XY = [-16.08, 2.39], SW: XY = [-14.8, -6.59] // the street gable
const SE: XY = [2.71, -5.75], NE: XY = [1.33, 4.3] // the back gable
const L = Math.hypot(SW[0] - NW[0], SW[1] - NW[1]) // 9.07
const C = 4.23 // the gable's axis, s from the north corner: steps, niches, windows and slit are all symmetric about it
// The wing, east from the back along the yard's north side.
const WA: XY = [2.0, -0.6], WB: XY = [20.71, 0.2], WC: XY = [20.32, 5.54], WD: XY = [1.48, 4.32]

const EAVE = 10.3, RIDGE = 15.6 // main roof, DOM
const IN = 0.1 // walls end this far under the roof's face, inside its thickness: ending in the face they flicker through it
const W_EAVE = 6.4, W_RIDGE = 11.1, YARD = 1.3 // wing and yard, DOM / DGM

// The gable's tiers: [s0, s1, top].
const TOP: [number, number, number] = [C - 1.01, C + 1.01, 17.2]
const MID: [number, number, number] = [C - 2.65, C + 2.65, 14.98]
const SHO: [number, number, number] = [0, 2 * C, 12.36]
const STRIP_S = 9.98 // the strip by No. 41

// ---- helpers

/** Right half of a pointed arch (springing at c+w, zs; apex at c, zs+r), concentric inset by t. */
function ptArc(c: number, w: number, zs: number, r: number, seg: number, t = 0): XY[] {
  const R = (w * w + r * r) / (2 * w), xc = c + w - R, Ri = R - t
  const a1 = Math.acos((c - xc) / Ri)
  const out: XY[] = []
  for (let k = 0; k <= seg; k++) {
    const a = (k / seg) * a1
    out.push([xc + Ri * Math.cos(a), zs + Ri * Math.sin(a)])
  }
  return out
}

/**
 * A moulded rod along a path of (s, z) points on wall a→b: w wide, standing out d, its edges
 * chamfered, mitred at every bend. The gable's strips and the arches they bend into are one rod.
 */
function rod(p: Part, a: XY, b: XY, path: XY[], w: number, d: number) {
  const { P, u, n } = along(a, b)
  const side = path.map((_, i): XY => { // the mitre across the path at each point
    const dir = (j: number): XY => { const q = path[j], r = path[j + 1], l = Math.hypot(r[0] - q[0], r[1] - q[1]); return [(r[0] - q[0]) / l, (r[1] - q[1]) / l] }
    const p0 = dir(Math.max(0, i - 1)), p1 = dir(Math.min(path.length - 2, i))
    const m: XY = [p0[1] + p1[1], -(p0[0] + p1[0])], l = Math.hypot(m[0], m[1])
    const k = 1 / Math.max(0.5, (m[0] * p0[1] - m[1] * p0[0]) / l)
    return [(m[0] / l) * k, (m[1] / l) * k]
  })
  const prof: XY[] = [[-w / 2, 0], [-w / 4, d], [w / 4, d], [w / 2, 0]]
  const at = (i: number, k: number): V3 => P(path[i][0] + side[i][0] * prof[k][0], path[i][1] + side[i][1] * prof[k][0], prof[k][1])
  for (let i = 0; i + 1 < path.length; i++) for (let k = 0; k < 3; k++) {
    const t = (k - 1) * 1.2, v: V3 = [n[0] + u[0] * side[i][0] * t, n[1] + u[1] * side[i][0] * t, side[i][1] * t]
    face(p, [at(i, k), at(i + 1, k), at(i + 1, k + 1), at(i, k + 1)], v)
  }
  // closed at both ends
  for (const [i, j] of [[0, 1], [path.length - 1, path.length - 2]]) {
    const ds = path[i][0] - path[j][0], dz = path[i][1] - path[j][1]
    face(p, [at(i, 0), at(i, 1), at(i, 2), at(i, 3)], [u[0] * ds, u[1] * ds, dz])
  }
}

/** The centre line of a pointed frame: up one leg from z0, over the arch, down the other. s0..s1 and apex are its outer edges. */
function framePath(s0: number, s1: number, z0: number, zs: number, apex: number, w: number, seg: number): XY[] {
  const c = (s0 + s1) / 2, arc = ptArc(c, (s1 - s0) / 2, zs, apex - zs, seg, w / 2)
  return [[s0 + w / 2, z0], ...arc.map(([s, z]): XY => [2 * c - s, z]), ...arc.slice(0, -1).reverse(), [s1 - w / 2, z0]]
}

/** A round-headed light: the dark reveal and frame, and the glass in it, a step apart. */
function light1(frame: Part, win: Part, a: XY, b: XY, s: number, hw: number, z0: number, z1: number, detail: boolean) {
  const n = detail ? 8 : 5
  archOn(frame, a, b, s, hw, z0, z1 - hw, 0.06, n)
  const g = hw - 0.06
  if (detail) { // a transom: two panes with the frame between them
    const zm = z0 + (z1 - z0) * 0.5
    rectOn(win, a, b, s, g, z0 + 0.06, zm - 0.02, 0.12)
    archOn(win, a, b, s, g, zm + 0.02, z1 - hw, 0.12, n)
  } else archOn(win, a, b, s, g, z0 + 0.06, z1 - hw, 0.12, n)
}

// ---- the model

function build(detail: boolean): Layer[] {
  const brick = new Part(), light = new Part(), dark = new Part(), roof = new Part(), win = new Part(), door = new Part()
  const F: [XY, XY] = [NW, SW] // street gable, outward west, s from the north corner
  const B: [XY, XY] = [SE, NE] // back gable, outward east, s from the south corner
  const LB = Math.hypot(NE[0] - SE[0], NE[1] - SE[1])
  const fr = along(NW, SW)

  // ---------------------------------------------------------------- the roof
  // Ridge from the street gable's middle to the back gable's. The party walls are not parallel to
  // that ridge, so a roof with level eaves would fold along a diagonal on each side. Each slope is
  // one plane through the ridge instead, its pitch set so the eave averages EAVE; the eave then
  // falls about 0.3 m either way along the wall, hidden between the neighbours.
  const RF = fr.P(C, RIDGE, -0.5), RB = along(SE, NE).P(LB / 2 + 0.4, RIDGE, 0)
  const rd = Math.hypot(RB[0] - RF[0], RB[1] - RF[1])
  const off = (q: XY | V3) => Math.abs((q[0] - RF[0]) * (RB[1] - RF[1]) - (q[1] - RF[1]) * (RB[0] - RF[0])) / rd
  const pitch = (a: XY, b: XY) => (RIDGE - EAVE) / ((off(a) + off(b)) / 2)
  const kS = pitch(SW, SE), kN = pitch(NW, NE)
  const zS = (q: XY | V3) => RIDGE - kS * off(q), zN = (q: XY | V3) => RIDGE - kN * off(q)

  // ---------------------------------------------------------------- body
  {
    // against No. 41; over the gable's low strip it starts behind the gable, where the brick under the roof closes it
    const l = Math.hypot(SE[0] - SW[0], SE[1] - SW[1]), q: XY = [SW[0] + ((SE[0] - SW[0]) * 0.54) / l, SW[1] + ((SE[1] - SW[1]) * 0.54) / l]
    face(brick, [[SW[0], SW[1], 0], [q[0], q[1], 0], [q[0], q[1], STRIP_S], [SW[0], SW[1], STRIP_S]], [0, -1, 0])
    face(brick, [[q[0], q[1], 0], [SE[0], SE[1], 0], [SE[0], SE[1], zS(SE) - IN], [q[0], q[1], zS(q) - IN]], [0, -1, 0])
  }
  face(brick, [[NE[0], NE[1], 0], [NW[0], NW[1], 0], [NW[0], NW[1], zN(NW) - IN], [NE[0], NE[1], zN(NE) - IN]], [0, 1, 0]) // against No. 39

  {
    const o = 0.08, T = 0.2 // party walls: barely any eave; the roof's thickness
    const sF = fr.P(L, 0, -0.5), sB: V3 = [SE[0], SE[1] - o, 0]
    const nF = fr.P(0, 0, -0.5), nB: V3 = [NE[0], NE[1] + o, 0]
    sF[1] -= o; nF[1] += o
    for (const q of [sF, sB]) q[2] = zS(q)
    for (const q of [nF, nB]) q[2] = zN(q)
    const dn = (q: V3): V3 => [q[0], q[1], q[2] - T]
    const wS: V3[] = [[SW[0], SW[1], zS(SW) - T], [SE[0], SE[1], zS(SE) - T]]
    const wN: V3[] = [[NW[0], NW[1], zN(NW) - T], [NE[0], NE[1], zN(NE) - T]]
    face(roof, [sF, sB, RB, RF], [0, -1, 0.75])
    face(roof, [nB, nF, RF, RB], [0, 1, 0.75])
    // fascias and soffits: the overhang has a real thickness, its underside under the slope
    face(roof, [sF, sB, dn(sB), dn(sF)], [0, -1, 0])
    face(roof, [nB, nF, dn(nF), dn(nB)], [0, 1, 0])
    face(roof, [dn(sF), dn(sB), wS[1], wS[0]], [0, 0.6, -0.8])
    face(roof, [dn(nB), dn(nF), wN[0], wN[1]], [0, -0.6, -0.8])
    // the front end of the roof's thickness, behind the street gable (it shows past the low strip by No. 41)
    face(roof, [sF, RF, dn(RF), dn(sF)], [-1, 0, 0])
    face(roof, [RF, nF, dn(nF), dn(RF)], [-1, 0, 0])
    // behind the low strip by No. 41 the gable stops under the roof: close that gap in brick
    const gq = (s0: number, z: number) => fr.P(s0, z, -0.54)
    face(brick, [gq(SHO[1], STRIP_S), gq(L, STRIP_S), gq(L, zS(gq(L, 0)) - IN), gq(SHO[1], zS(gq(SHO[1], 0)) - IN)], [fr.n[0], fr.n[1], 0])
  }

  // ---------------------------------------------------------------- the street gable
  const outline: XY[] = [
    [0, 0], [L, 0], [L, STRIP_S], [SHO[1], STRIP_S], [SHO[1], SHO[2]], [MID[1], SHO[2]], [MID[1], MID[2]],
    [TOP[1], MID[2]], [TOP[1], TOP[2]], [TOP[0], TOP[2]], [TOP[0], MID[2]], [MID[0], MID[2]], [MID[0], SHO[2]], [0, SHO[2]],
  ]
  wallSlab(brick, NW, SW, outline, 0.55, -0.55)

  // the tile copings on the step tops: a low row of hollow tiles, its upper edge gently scalloped
  const cope = (s0: number, s1: number, z: number) => {
    const o: XY[] = [[s0, z], [s1, z], [s1, z + 0.1]]
    const n = detail ? Math.round((s1 - s0) / 0.24) : 0
    for (let k = n - 1; k >= 0; k--) { const h = (s1 - s0) / n; o.push([s0 + (k + 0.75) * h, z + 0.18], [s0 + (k + 0.3) * h, z + 0.18], [s0 + k * h, z + 0.1]) }
    if (!n) o.push([s0, z + 0.14])
    wallSlab(dark, NW, SW, o, 0.74, -0.62)
  }
  cope(SHO[0] - 0.05, MID[0], SHO[2]); cope(MID[1], SHO[1] + 0.05, SHO[2])
  cope(MID[0] - 0.05, TOP[0], MID[2]); cope(TOP[1], MID[1] + 0.05, MID[2])
  cope(TOP[0] - 0.05, TOP[1] + 0.05, TOP[2])
  cope(SHO[1], L + 0.05, STRIP_S)

  // The five tall blind niches, each framed by one ochre rod that rises from the sill band and bends
  // into a pointed arch. Neighbours stand side by side, so between niches the rods read as a double
  // strip up to the lower arch, and above it only the taller niche's rod goes on.
  const RW = 0.23
  const niches: [number, number, number][] = [[C - 4.02, C - 2.41, 11.84], [C - 2.41, C - 0.82, 14.62], [C - 0.82, C + 0.82, 16.73], [C + 0.82, C + 2.41, 14.62], [C + 2.41, C + 4.02, 11.84]]
  for (const [s0, s1, apex] of niches) rod(light, NW, SW, framePath(s0, s1, 5.87, apex - 1.3, apex, RW, detail ? 7 : 4), RW, 0.16)

  // gable windows: round-headed lights in pairs, three rows, and a slit
  const pairs = [[C - 1.94, C - 1.28], [C - 0.32, C + 0.32], [C + 1.28, C + 1.94]]
  const rows: { z0: number; z1: number; s: number[] }[] = [
    { z0: 8.62, z1: 10.2, s: [C - 2.87, ...pairs.flat(), C + 2.87] },
    { z0: 10.78, z1: 12.15, s: pairs.flat() },
    { z0: 12.88, z1: 14.12, s: pairs[1] },
  ]
  for (const r of rows) for (const s of r.s) light1(roof, win, NW, SW, s, 0.22, r.z0, r.z1, detail)
  archOn(roof, NW, SW, C, 0.17, 14.9, 15.5, 0.06, detail ? 8 : 5)
  if (detail) {
    archOn(win, NW, SW, C, 0.1, 14.96, 15.5, 0.12, 8)
    // the small arched niche by No. 41, and the vane on the top step
    archOn(dark, NW, SW, 8.68, 0.17, 6.65, 7.45, 0.06, 8)
    slabOn(roof, NW, SW, C - 0.03, C + 0.03, TOP[2] + 0.1, TOP[2] + 0.95, -0.22, -0.28)
    slabOn(roof, NW, SW, C + 0.03, C + 0.29, TOP[2] + 0.3, TOP[2] + 0.52, -0.23, -0.27)
  }

  // ---------------------------------------------------------------- first floor
  slabOn(light, NW, SW, C - 4.05, C + 4.05, 5.52, 5.79, 0.13, 0, false)
  slabOn(roof, NW, SW, C - 4.07, C + 4.07, 5.79, 5.87, 0.22) // its slate top, the windows' sill
  for (const [s0, s1] of [[C - 3.69, C - 2.77], [C - 2.13, C - 1.15], [C - 0.49, C + 0.49], [C + 1.15, C + 2.13], [C + 2.77, C + 3.69]]) {
    if (detail) slabOn(roof, NW, SW, s0, s1, 5.87, 7.35, 0.07, 0, true, false); else rectOn(roof, NW, SW, (s0 + s1) / 2, (s1 - s0) / 2, 5.87, 7.35, 0.07)
    const m = (s0 + s1) / 2
    for (const [a, b] of [[s0 + 0.08, m - 0.05], [m + 0.05, s1 - 0.08]]) {
      if (detail) for (const [z0, z1] of [[5.96, 6.58], [6.68, 7.27]]) rectOn(win, NW, SW, (a + b) / 2, (b - a) / 2, z0, z1, 0.13)
      else rectOn(win, NW, SW, (a + b) / 2, (b - a) / 2, 5.96, 7.27, 0.13)
    }
  }

  // ---------------------------------------------------------------- ground floor
  // three big pointed arches, standing foot to foot, of moulded rolls in dark glazed brick
  const arches: [number, number, number][] = [[0.44, 3.47, 5.46], [3.47, 6.16, 5.46], [6.16, 8.81, 5.27]]
  const rolls = detail ? 3 : 2, rw = 0.42 / rolls
  for (const [s0, s1, apex] of arches) for (let k = 0; k < rolls; k++) {
    const t = k * rw
    rod(dark, NW, SW, framePath(s0 + t, s1 - t, 0, 3.6, apex - t * 1.1, rw, detail ? 9 : 5), rw, 0.14 - 0.02 * k)
  }
  // the two big windows
  for (const [s0, s1, z0, z1, nx] of [[1.13, 2.91, 1.72, 3.94, 4], [6.63, 8.19, 1.8, 3.62, 4]]) {
    slabOn(roof, NW, SW, s0, s1, z0, z1, 0.07, 0, true, true)
    if (detail) slabOn(roof, NW, SW, s0 - 0.14, s1 + 0.14, z1, z1 + 0.07, 0.12, 0) // the iron lintel
    const nz = detail ? 3 : 1, mx = detail ? nx : 2, e = 0.1, m = detail ? 0.06 : 0.1
    const w = (s1 - s0 - 2 * e - (mx - 1) * m) / mx, h = (z1 - z0 - 2 * e - (nz - 1) * m) / nz
    for (let i = 0; i < mx; i++) for (let j = 0; j < nz; j++) rectOn(win, NW, SW, s0 + e + i * (w + m) + w / 2, w / 2, z0 + e + j * (h + m), z0 + e + j * (h + m) + h, 0.13)
  }
  // the green copper door: a broad leaf with rounded shoulders in a dark frame, under a low brick hood
  {
    const leaf = (g: number, z0: number): XY[] => [[4.02 + g, z0], [5.64 - g, z0], [5.64 - g, 3.42], [5.42 - g * 0.6, 3.7 - g], [4.24 + g * 0.6, 3.7 - g], [4.02 + g, 3.42]]
    wallSlab(roof, NW, SW, leaf(0, 1.3), 0.07)
    const D = leaf(0.1, 1.32), N: V3 = [fr.n[0], fr.n[1], 0]
    face(door, D.map(([s, z]) => fr.P(s, z, 0.13)), N)
    rod(dark, NW, SW, [[3.94, 3.5], [4.16, 3.8], [4.83, 3.88], [5.5, 3.8], [5.72, 3.5]], 0.16, 0.14)
    if (detail) {
      slabOn(roof, NW, SW, 4.81, 4.85, 1.34, 3.56, 0.17, 0.1, true, false, false)
      for (const s of [4.36, 5.3]) rectOn(win, NW, SW, s, 0.1, 1.95, 3.35, 0.19)
    }
    // the brick steps, and the low bench wall beside them
    const steps: [number, number, number, number][] = [[3.47, 6.6, 0.62, 1.2], [3.98, 5.68, 0.86, 0.75], [3.98, 5.68, 1.08, 0.5], [3.98, 5.68, 1.3, 0.28]]
    let zb = 0
    for (const [s0, s1, z, d] of steps) { slabOn(dark, NW, SW, s0, s1, zb, z, d, 0, true, false); zb = z }
    slabOn(dark, NW, SW, 2.26, 3.42, 0, 0.85, 0.95, 0, true, false)
  }
  // cellar openings: a low light on the left, a small one and the cellar stair's arch on the right
  archOn(roof, NW, SW, 1.5, 0.36, 0.6, 0.72, 0.06, detail ? 8 : 5)
  archOn(roof, NW, SW, 6.75, 0.24, 0.3, 0.6, 0.06, detail ? 8 : 5)
  archOn(roof, NW, SW, 7.95, 0.36, 0, 0.75, 0.06, detail ? 8 : 5)
  if (detail) archOn(win, NW, SW, 1.5, 0.26, 0.68, 0.72, 0.12, 8)

  // ---------------------------------------------------------------- back gable
  {
    const lb = LB, m = lb / 2 + 0.4, top = RIDGE + 0.3
    const outlineB: XY[] = [[0, 0], [lb, 0], [lb, EAVE + 0.3], [m, top], [0, EAVE + 0.3]]
    wallSlab(brick, SE, NE, outlineB, 0.4, -0.4)
    // four pointed blind niches stepped under the verge, in brick rods as on the street side, and
    // their lights (read off the yard photo; the northern ones stand behind the wing's roof)
    const frames: [number, number, number, number][] = [[0.75, 2.55, 11.2, 6.2], [2.65, 4.45, 12.75, 5.75], [4.55, 6.35, 14.6, 5.75], [6.45, 8.2, 12.0, 8.6]]
    for (const [s0, s1, apex, z0] of frames) rod(light, SE, NE, framePath(s0, s1, z0, apex - 1.4, apex, 0.2, detail ? 7 : 4), 0.2, 0.12)
    const wRows: [number, number, number[]][] = [
      [6.4, 7.5, [1.25, 1.95]], [5.95, 7.05, [3.2, 3.9]],
      [8.2, 9.6, [1.65]], [8.0, 9.5, [3.2, 3.9, 5.1, 5.8]],
      [10.5, 12.0, [3.55]], [10.1, 11.5, [5.1, 5.8]], [10.1, 11.3, [7.3]],
      [12.2, 13.7, [5.45]],
    ]
    for (const [z0, z1, ss] of wRows) for (const s of ss) light1(roof, win, SE, NE, s, 0.24, z0, z1, detail)
    // the yard floor: two broad windows, each under a low segmental brick arch
    for (const [s0, s1] of [[0.4, 1.75], [2.2, 4.7]]) {
      const z0 = YARD + 0.5, z1 = YARD + 2.6, n = detail ? Math.round((s1 - s0) / 0.6) : Math.round((s1 - s0) / 1.2)
      slabOn(roof, SE, NE, s0, s1, z0, z1, 0.07)
      const w = (s1 - s0 - 0.2 - (n - 1) * 0.08) / n
      for (let i = 0; i < n; i++) rectOn(win, SE, NE, s0 + 0.1 + i * (w + 0.08) + w / 2, w / 2, z0 + 0.1, z1 - 0.1, 0.13)
      const c = (s0 + s1) / 2, h = (s1 - s0) / 2 + 0.15
      rod(light, SE, NE, Array.from({ length: 7 }, (_, k): XY => [c - h + (k / 3) * h, z1 + 0.18 + 0.42 * (1 - (k / 3 - 1) ** 2)]), 0.2, 0.12)
    }
  }

  // ---------------------------------------------------------------- the wing
  {
    // The wing's walls are not parallel (nor parallel to x), so its ridge runs on their mean
    // direction through y 2.2 (DOM) at mid-length, and each slope is one plane through it: level
    // eaves on such walls would fold each slope along a diagonal. The eave stays within about
    // 0.2 m of W_EAVE along each wall.
    const sideS: [XY, XY] = [WA, WB], sideN: [XY, XY] = [WC, WD]
    const dS = [WB[0] - WA[0], WB[1] - WA[1]], dN = [WC[0] - WD[0], WC[1] - WD[1]]
    const lS = Math.hypot(dS[0], dS[1]), lN = Math.hypot(dN[0], dN[1])
    const rdir: XY = [dS[0] / lS + dN[0] / lN, dS[1] / lS + dN[1] / lN]
    const rl = Math.hypot(rdir[0], rdir[1]), ru: XY = [rdir[0] / rl, rdir[1] / rl]
    const xm = (WA[0] + WB[0] + WC[0] + WD[0]) / 4, R0: XY = [xm, 2.2]
    const ry = (x: number) => R0[1] + ((x - R0[0]) * ru[1]) / ru[0] // the ridge's y at x
    const roff = (q: XY | V3) => Math.abs((q[0] - R0[0]) * ru[1] - (q[1] - R0[1]) * ru[0]) // plan distance from the ridge
    const kS = (W_RIDGE - W_EAVE) / ((roff(WA) + roff(WB)) / 2), kN = (W_RIDGE - W_EAVE) / ((roff(WC) + roff(WD)) / 2)
    const zS = (q: XY | V3) => W_RIDGE - kS * roff(q), zN = (q: XY | V3) => W_RIDGE - kN * roff(q)
    const xg = (y: number) => SE[0] + ((y - SE[1]) / (NE[1] - SE[1])) * (NE[0] - SE[0]) // the back gable's wall line
    const yE = ry((WB[0] + WC[0]) / 2)
    // the long walls run on west to the back gable's face, leaving no slit at the joint
    const into = (a: XY, b: XY): XY => { const x = xg(b[1]), t = (x - a[0]) / (b[0] - a[0]); return [x, a[1] + t * (b[1] - a[1])] }
    const WA2 = into(WB, WA), WD2 = into(WC, WD)
    face(light, [[WA2[0], WA2[1], 0], [WB[0], WB[1], 0], [WB[0], WB[1], zS(WB) - IN], [WA2[0], WA2[1], zS(WA2) - IN]], [0.04, -1, 0])
    face(light, [[WC[0], WC[1], 0], [WD2[0], WD2[1], 0], [WD2[0], WD2[1], zN(WD2) - IN], [WC[0], WC[1], zN(WC) - IN]], [-0.06, 1, 0])
    face(light, [[WB[0], WB[1], 0], [WC[0], WC[1], 0], [WC[0], WC[1], zN(WC) - IN], [WB[0] + ((yE - WB[1]) / (WC[1] - WB[1])) * (WC[0] - WB[0]), yE, W_RIDGE - IN], [WB[0], WB[1], zS(WB) - IN]], [1, 0.07, 0])
    // roof: a slab T thick, its west end inside the back gable's slab (0.4 behind the wall line)
    const o = 0.35, T = 0.2
    const xE = (WB[0] + WC[0]) / 2 + 0.25
    const yS = (x: number) => WA[1] + ((x - WA[0]) / (WB[0] - WA[0])) * (WB[1] - WA[1])
    const yN = (x: number) => WD[1] + ((x - WD[0]) / (WC[0] - WD[0])) * (WC[1] - WD[1])
    const xWs = xg(yS(2) - o) - 0.2, xWr = xg(ry(2)) - 0.2, xWn = xg(yN(1.5) + o) - 0.2
    const at = (x: number, y: number, z: (q: V3) => number): V3 => { const q: V3 = [x, y, 0]; q[2] = z(q); return q }
    const s0 = at(xWs, yS(xWs) - o, zS), s1 = at(xE, yS(xE) - o, zS)
    const n0 = at(xWn, yN(xWn) + o, zN), n1 = at(xE, yN(xE) + o, zN)
    const r0: V3 = [xWr, ry(xWr), W_RIDGE], r1: V3 = [xE, ry(xE), W_RIDGE]
    const dn = (q: V3): V3 => [q[0], q[1], q[2] - T]
    face(roof, [s0, s1, r1, r0], [0, -1, 1])
    face(roof, [n1, n0, r0, r1], [0, 1, 1])
    // fascias, the undersides (closing the eaves and the east verge) and the east end
    face(roof, [s0, s1, dn(s1), dn(s0)], [0, -1, 0])
    face(roof, [n1, n0, dn(n0), dn(n1)], [0, 1, 0])
    face(roof, [dn(s0), dn(s1), dn(r1), dn(r0)], [0, 0.6, -0.8])
    face(roof, [dn(n1), dn(n0), dn(r0), dn(r1)], [0, -0.6, -0.8])
    face(roof, [r0, n0, dn(n0), dn(r0)], [-1, 0, 0]) // the north eave's west end stands out past the house's corner
    face(roof, [s1, r1, dn(r1), dn(s1)], [1, 0, 0])
    face(roof, [r1, n1, dn(n1), dn(r1)], [1, 0, 0])
    // two storeys of windows on both long sides (estimated), plinth in brick
    for (const side of [sideS, sideN]) {
      const { L: lw, P } = along(side[0], side[1])
      const zR = side === sideS ? zS : zN
      slabOn(brick, side[0], side[1], 0, lw, 0, YARD + 0.5, 0.07)
      for (let s = 2.4; s < lw - 1.2; s += 3.1) {
        for (const [z0, z1] of [[YARD + 0.8, YARD + 2.3], [YARD + 2.9, YARD + 4.4]]) {
          if (detail) {
            for (const d of [-0.33, 0.33]) rectOn(win, side[0], side[1], s + d, 0.29, z0, z1, 0.07)
            if (z1 < W_EAVE - 1) rectOn(brick, side[0], side[1], s, 0.85, z1 + 0.05, z1 + 0.3, 0.07)
          } else rectOn(win, side[0], side[1], s, 0.62, z0, z1, 0.07)
        }
        {
          // brick piers between the bays, as the yard photo shows
          // up into the roof's thickness: the eave is not level, so each pier takes its own height
          const top = Math.min(zR(P(s + 1.15, 0, 0.12)), zR(P(s + 1.85, 0, 0.12))) - IN
          slabOn(brick, side[0], side[1], s + 1.15, s + 1.85, YARD + 0.5, top, 0.12)
        }
      }
    }
  }

  return [
    { part: brick, material: finish('hausbaum-brick', 0xae7058) },
    { part: light, material: finish('hausbaum-ochre', 0xc6a080) },
    { part: dark, material: finish('hausbaum-glaze', 0x7a5247, 0.6) },
    { part: roof, material: finish('hausbaum-roof', 0x615853) },
    { part: door, material: finish('hausbaum-door', 0x3f8068, 0.6) },
    { part: win, material: PALETTE.window },
  ]
}

await saveLods('rostock-hausbaumhaus', 'Hausbaumhaus', build(false), build(true), {
  frame: 'x east, y north, z up; metres; bearing 0; origin on the ground at the anchor',
  anchor: [54.090805, 12.135993],
  bearing: 0,
})
