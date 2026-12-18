/**
 * Hausbaumhaus, Wokrenterstraße 40, Rostock: original procedural geometry,
 * CC0-1.0, no textures.
 * bun generators/rostock-hausbaumhaus.ts
 *
 * Writes two levels of detail in the same frame:
 * - models/rostock-hausbaumhaus.glb, the low model;
 * - models/rostock-hausbaumhaus.detail.glb, drawn from zoom 17: each window
 *   with its frame bars, the rounded profile of the gable's strips, the
 *   saw-tooth tile copings of the steps, the flat arches over the first-floor
 *   windows, the striped rings of the ground-floor arches, the door's leaves
 *   and side lights, the cellar windows, the small niche on the south strip,
 *   the vane on the top step, and the wing's dormer-less windows per light.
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
 * shoulders, the middle tier and a narrow top step like a chimney), with
 * ochre rounded strips rising from the first floor and joining in pointed
 * arches over tall blind niches, the niches holding pairs of small
 * round-headed windows in three rows; the three big pointed arches of the
 * ground floor in striped red and dark glazed brick, holding two large
 * windows and the raised green copper door with its brick steps; the five
 * square first-floor windows over a brick sill band; the steep dark tile
 * roof behind; the plain triangular back gable with blind arches.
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
 * z above the street): gable top 17.2 (photo 17.1, OSM 17.7), top step
 * s 3.19-5.21; middle tier top 14.98 over s 1.60-6.90; shoulders 12.36 over
 * s 0-8.46, and a strip s 8.46-9.07 to 9.98 by No. 41; strips at s
 * 0.29-0.53, 1.68-2.05, 3.24-3.61, 4.89-5.25, 6.57-6.90, 7.93-8.17; window
 * rows 8.62-10.10, 10.75-12.0, 12.85-14.04 and a slit at 14.9-15.6; sill band
 * 5.6-5.85; first-floor windows 5.87-7.30 at s 1.08, 2.68, 4.33, 5.97, 7.55;
 * ground-floor arches to 5.25-5.46, door sill 1.48.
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
import { saveLods, slabOn, bead } from './rostock-rathaus'

type Layer = { part: Part; material: MaterialSpec }

// ---- plan (OSM way/34392373, in metres from the anchor)
const NW: XY = [-16.08, 2.39], SW: XY = [-14.8, -6.59] // the street gable
const SE: XY = [2.71, -5.75], NE: XY = [1.33, 4.3] // the back gable
const L = Math.hypot(SW[0] - NW[0], SW[1] - NW[1]) // 9.07
const C = 4.23 // the gable's middle, s from the north corner
// The wing, east from the back along the yard's north side.
const WA: XY = [2.0, -0.6], WB: XY = [20.71, 0.2], WC: XY = [20.32, 5.54], WD: XY = [1.48, 4.32]

const EAVE = 10.3, RIDGE = 15.6 // main roof, DOM
const W_EAVE = 6.4, W_RIDGE = 11.1, YARD = 1.3 // wing and yard, DOM / DGM

// The gable's tiers: [s0, s1, top].
const TOP: [number, number, number] = [3.19, 5.21, 17.2]
const MID: [number, number, number] = [1.6, 6.9, 14.98]
const SHO: [number, number, number] = [0, 8.46, 12.36]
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

/** A flat pointed-arch panel on wall a→b, from z0 to its springing zs and apex zs + r. */
function pointedPanel(p: Part, a: XY, b: XY, c: number, w: number, z0: number, zs: number, r: number, out: number, seg = 5) {
  const { P, n } = along(a, b)
  const N: V3 = [n[0], n[1], 0]
  if (zs > z0) face(p, [P(c - w, z0, out), P(c + w, z0, out), P(c + w, zs, out), P(c - w, zs, out)], N)
  const arc = ptArc(c, w, zs, r, seg)
  const ring: XY[] = [...arc, ...arc.slice(0, -1).reverse().map(([s, z]) => [2 * c - s, z] as XY)]
  face(p, ring.map(([s, z]) => P(s, z, out)), N)
}

/** A pointed arch ring t wide on wall a→b, its jambs down to z0, standing out by d. */
function pointedRing(p: Part, a: XY, b: XY, c: number, w: number, z0: number, zs: number, r: number, t: number, d: number, seg = 6) {
  const { P, n } = along(a, b)
  const N: V3 = [n[0], n[1], 0]
  const o = ptArc(c, w, zs, r, seg), i = ptArc(c, w, zs, r, seg, t)
  for (const sg of [1, -1]) {
    const S = (q: XY): number => (sg > 0 ? q[0] : 2 * c - q[0])
    for (let k = 0; k < seg; k++) face(p, [P(S(o[k]), o[k][1], d), P(S(o[k + 1]), o[k + 1][1], d), P(S(i[k + 1]), i[k + 1][1], d), P(S(i[k]), i[k][1], d)], N)
    if (zs > z0) face(p, [P(S(o[0]), z0, d), P(S(i[0]), z0, d), P(S(i[0]), zs, d), P(S(o[0]), zs, d)], N)
  }
}

/** A rounded strip on wall a→b: s0..s1, z0..z1, a half-octagon standing out d. */
function roundStrip(p: Part, a: XY, b: XY, s0: number, s1: number, z0: number, z1: number, d: number) {
  const { P, u, n } = along(a, b)
  const c = (s0 + s1) / 2, h = (s1 - s0) / 2
  const prof: XY[] = [] // (s, out)
  for (let k = 0; k <= 4; k++) { const t = Math.PI - (k / 4) * Math.PI; prof.push([c + h * Math.cos(t), d * Math.sin(t)]) }
  for (let k = 0; k < 4; k++) {
    const [sa, oa] = prof[k], [sb, ob] = prof[k + 1]
    const mn: V3 = [n[0] * ((oa + ob) / 2 / d) + u[0] * (((sa + sb) / 2 - c) / h), n[1] * ((oa + ob) / 2 / d) + u[1] * (((sa + sb) / 2 - c) / h), 0]
    face(p, [P(sa, z0, oa), P(sb, z0, ob), P(sb, z1, ob), P(sa, z1, oa)], mn)
  }
  face(p, prof.map(([s, o]) => P(s, z1, o)), [0, 0, 1])
}

const pt = (w: [XY, XY], s: number, z: number, out: number): [number, number, number] => {
  const q = along(w[0], w[1]).P(s, z, out)
  return [q[0], q[1], q[2]]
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
  face(brick, [[SW[0], SW[1], 0], [SE[0], SE[1], 0], [SE[0], SE[1], zS(SE)], [SW[0], SW[1], zS(SW)]], [0, -1, 0]) // against No. 41
  face(brick, [[NE[0], NE[1], 0], [NW[0], NW[1], 0], [NW[0], NW[1], zN(NW)], [NE[0], NE[1], zN(NE)]], [0, 1, 0]) // against No. 39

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
    face(brick, [gq(SHO[1], STRIP_S), gq(L, STRIP_S), gq(L, zS(gq(L, 0))), gq(SHO[1], zS(gq(SHO[1], 0)))], [fr.n[0], fr.n[1], 0])
  }

  // ---------------------------------------------------------------- the street gable
  const outline: XY[] = [
    [0, 0], [L, 0], [L, STRIP_S], [SHO[1], STRIP_S], [SHO[1], SHO[2]], [MID[1], SHO[2]], [MID[1], MID[2]],
    [TOP[1], MID[2]], [TOP[1], TOP[2]], [TOP[0], TOP[2]], [TOP[0], MID[2]], [MID[0], MID[2]], [MID[0], SHO[2]], [0, SHO[2]],
  ]
  wallSlab(brick, NW, SW, outline, 0.55, -0.55)

  // tile copings on the step tops
  const copings: [number, number, number][] = [[SHO[0], MID[0], SHO[2]], [MID[1], SHO[1], SHO[2]], [MID[0], TOP[0], MID[2]], [TOP[1], MID[1], MID[2]], [TOP[0], TOP[1], TOP[2]]]
  for (const [s0, s1, z] of copings) {
    // sitting on the step (no bottom face), its back 0.05 inside the slab's back and closed
    slabOn(light, NW, SW, s0 - 0.04, s1 + 0.04, z, z + 0.14, 0.1, -0.5, true, false)
    if (detail) {
      const n = Math.max(2, Math.round((s1 - s0) / 0.32))
      for (let k = 0; k < n; k++) {
        const a = s0 + ((k + 0.2) / n) * (s1 - s0), b = s0 + ((k + 0.8) / n) * (s1 - s0)
        slabOn(light, NW, SW, a, b, z + 0.14, z + 0.3, 0.06, -0.48, true, false)
      }
    }
  }
  slabOn(light, NW, SW, SHO[1] - 0.02, L + 0.06, STRIP_S, STRIP_S + 0.14, 0.1, -0.5, true, false)

  // the strips: rising from the sill band, ending under the tier they frame
  const strips: [number, number, number][] = [
    [0.29, 0.53, SHO[2] - 0.55], [7.93, 8.17, SHO[2] - 0.55],
    [1.68, 2.05, MID[2] - 0.45], [6.57, 6.9, MID[2] - 0.45],
    [3.24, 3.61, TOP[2] - 0.5], [4.89, 5.25, TOP[2] - 0.5],
  ]
  for (const [s0, s1, z1] of strips) {
    roundStrip(light, NW, SW, s0, s1, 5.85, z1, 0.16)
  }

  // the niches' pointed arch heads, springing from the strips
  const niches: { c: number; w: number; apex: number }[] = [
    { c: 1.105, w: 0.82, apex: 11.78 }, { c: 7.35, w: 0.82, apex: 11.78 },
    { c: 2.645, w: 0.96, apex: 14.57 }, { c: 5.735, w: 0.98, apex: 14.57 },
    { c: 4.25, w: 0.82, apex: 16.63 },
  ]
  for (const n of niches) {
    const rise = n.w * 1.45
    pointedRing(light, NW, SW, n.c, n.w, n.apex - rise, n.apex - rise, rise, 0.22, 0.12, detail ? 7 : 4)
  }

  // gable windows: round-headed lights in pairs, three rows, and a slit
  const pairs = [[2.36, 3.0], [3.96, 4.63], [5.6, 6.24]]
  const rows: { z0: number; z1: number; s: number[] }[] = [
    { z0: 8.62, z1: 10.1, s: [1.41, ...pairs.flat(), 7.24] },
    { z0: 10.75, z1: 12.0, s: pairs.flat() },
    { z0: 12.85, z1: 14.04, s: pairs[1] },
  ]
  for (const r of rows) {
    for (const s of r.s) {
      const hw = 0.23
      archOn(win, NW, SW, s, hw, r.z0, r.z1 - hw, 0.05, detail ? 6 : 4)
      if (detail) {
        // a pale brick ring over each head, and the frame's bars
        archOn(light, NW, SW, s, hw + 0.1, r.z1 - hw, r.z1 - hw, 0.02, 6)
        rectOn(dark, NW, SW, s, 0.025, r.z0, r.z1 - 0.05, 0.08)
        rectOn(dark, NW, SW, s, hw, r.z0 + (r.z1 - r.z0) * 0.55, r.z0 + (r.z1 - r.z0) * 0.55 + 0.05, 0.08)
      }
    }
  }
  archOn(win, NW, SW, 4.27, 0.17, 14.9, 15.43, 0.04, detail ? 6 : 4)
  if (detail) {
    // small arched niche on the strip by No. 41
    archOn(dark, NW, SW, 8.76, 0.16, 7.15, 7.6, 0.03, 6)
    // the vane on the top step
    slabOn(dark, NW, SW, 4.2, 4.28, TOP[2] + 0.3, TOP[2] + 1.5, 0.04, -0.04)
    slabOn(dark, NW, SW, 4.28, 4.75, TOP[2] + 1.0, TOP[2] + 1.35, 0.03, -0.03)
  }

  // ---------------------------------------------------------------- first floor
  slabOn(light, NW, SW, 0.2, 8.3, 5.6, 5.85, 0.16) // sill band
  for (const s of [1.08, 2.68, 4.33, 5.97, 7.55]) {
    const hw = 0.47
    if (detail) {
      rectOn(dark, NW, SW, s, hw + 0.04, 5.87, 7.32, 0.03)
      for (const [a, b] of [[-hw, -0.03], [0.03, hw]]) for (const [z0, z1] of [[5.92, 6.55], [6.62, 7.26]]) rectOn(win, NW, SW, s + (a + b) / 2, (b - a) / 2, z0, z1, 0.06)
      // flat brick arch over the window
      slabOn(light, NW, SW, s - hw - 0.1, s + hw + 0.1, 7.45, 7.68, 0.05)
    } else rectOn(win, NW, SW, s, hw, 5.87, 7.3, 0.06)
  }

  // ---------------------------------------------------------------- ground floor
  const arches = [{ c: 1.91, w: 1.5, apex: 5.42 }, { c: 4.82, w: 1.38, apex: 5.46 }, { c: 7.49, w: 1.33, apex: 5.25 }]
  for (const a of arches) {
    const zs = 3.6
    pointedRing(dark, NW, SW, a.c, a.w, 0.15, zs, a.apex - zs, 0.34, 0.08, detail ? 8 : 5)
    if (detail) {
      // the ring's red and dark stripes: a red middle course
      pointedRing(brick, NW, SW, a.c, a.w - 0.12, 0.15, zs, a.apex - zs - 0.12, 0.1, 0.1, 8)
    }
  }
  // the two big windows
  for (const [s0, s1, z0, z1] of [[1.15, 2.91, 1.72, 3.9], [6.61, 8.17, 1.8, 3.57]]) {
    rectOn(dark, NW, SW, (s0 + s1) / 2, (s1 - s0) / 2 + 0.06, z0 - 0.06, z1 + 0.06, 0.03)
    if (detail) {
      const nx = s1 - s0 > 1.7 ? 4 : 3, nz = 3
      for (let i = 0; i < nx; i++) for (let j = 0; j < nz; j++) {
        const a = s0 + ((s1 - s0) * i) / nx + 0.04, b = s0 + ((s1 - s0) * (i + 1)) / nx - 0.04
        const c = z0 + ((z1 - z0) * j) / nz + 0.04, d = z0 + ((z1 - z0) * (j + 1)) / nz - 0.04
        rectOn(win, NW, SW, (a + b) / 2, (b - a) / 2, c, d, 0.06)
      }
    } else rectOn(win, NW, SW, (s0 + s1) / 2, (s1 - s0) / 2 - 0.05, z0, z1, 0.06)
  }
  // the door, raised over its steps, under a dark segmental hood
  {
    const c = 4.8, hw = 0.82, z0 = 1.48, zs = 3.5
    rectOn(dark, NW, SW, c, hw + 0.08, z0, zs + 0.22, 0.03)
    archOn(dark, NW, SW, c, hw + 0.3, zs + 0.18, zs + 0.18, 0.035, 8)
    rectOn(door, NW, SW, c, hw, z0, zs, 0.06)
    archOn(door, NW, SW, c, hw, zs, zs, 0.06, 8)
    if (detail) {
      rectOn(dark, NW, SW, c, 0.02, z0, zs + 0.15, 0.09)
      for (const sg of [-1, 1]) rectOn(win, NW, SW, c + sg * 0.6, 0.12, z0 + 0.95, zs + 0.05, 0.09)
    }
    // the brick steps
    const steps: [number, number, number, number][] = [[2.26, 6.69, 0.5, 1.4], [3.55, 6.1, 0.85, 1.05], [3.75, 5.9, 1.18, 0.72], [3.85, 5.8, 1.48, 0.38]]
    let zb = 0
    for (const [s0, s1, z, d] of steps) { slabOn(dark, NW, SW, s0, s1, zb, z, d, -0.1); zb = z }
  }
  if (detail) {
    // cellar windows: a low segmental light on the left, two small arches on the right
    archOn(dark, NW, SW, 1.48, 0.42, 0.25, 0.25, 0.04, 8)
    archOn(win, NW, SW, 1.48, 0.32, 0.28, 0.28, 0.07, 8)
    archOn(dark, NW, SW, 6.85, 0.28, 0.0, 0.35, 0.04, 6)
  }

  // ---------------------------------------------------------------- back gable
  {
    const lb = LB, m = lb / 2 + 0.4, top = RIDGE + 0.3
    const outlineB: XY[] = [[0, 0], [lb, 0], [lb, EAVE + 0.3], [m, top], [0, EAVE + 0.3]]
    wallSlab(brick, SE, NE, outlineB, 0.4, -0.4)
    // verge copings
    // three tall pointed blind niches with pale rings (estimated from the yard photo)
    for (const [c, w, apex] of [[m - 2.6, 1.0, 12.2], [m, 1.05, 14.6], [m + 2.6, 1.0, 12.2]] as [number, number, number][]) {
      pointedRing(light, SE, NE, c, w, apex - 1.5, apex - 1.5, 1.5, 0.2, 0.06, detail ? 6 : 4)
    }
    // round-headed windows in rows; low rows only south of the wing's roof
    const wRows: [number, number, number[]][] = [
      [4.4, 5.6, [0.7, 1.4, 2.6, 3.3, 4.3]],
      [6.3, 7.6, [0.9, 2.3, 3.0, 4.2]],
      [8.3, 9.6, [m - 2.95, m - 2.25, m - 0.35, m + 0.35]],
      [10.2, 11.5, [m - 2.6, m - 0.35, m + 0.35]],
      [12.2, 13.5, [m]],
    ]
    for (const [z0, z1, ss] of wRows) for (const s of ss) {
      archOn(win, SE, NE, s, 0.24, z0 + YARD * 0, z1 - 0.24, 0.05, detail ? 6 : 4)
    }
    // the yard floor: two broad windows under a segmental arch
    for (const [s0, s1] of [[0.5, 1.7], [2.2, 4.6]]) {
      rectOn(dark, SE, NE, (s0 + s1) / 2, (s1 - s0) / 2 + 0.06, YARD + 0.5, YARD + 2.6, 0.03)
      if (detail) {
        const n = Math.round((s1 - s0) / 0.6)
        for (let i = 0; i < n; i++) {
          const a = s0 + ((s1 - s0) * i) / n + 0.04, b = s0 + ((s1 - s0) * (i + 1)) / n - 0.04
          rectOn(win, SE, NE, (a + b) / 2, (b - a) / 2, YARD + 0.56, YARD + 2.54, 0.06)
        }
      } else rectOn(win, SE, NE, (s0 + s1) / 2, (s1 - s0) / 2 - 0.05, YARD + 0.56, YARD + 2.54, 0.06)
    }
    archOn(light, SE, NE, 2.6, 2.4, YARD + 2.8, YARD + 2.8, 0.02, detail ? 10 : 6)
    void pt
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
    face(light, [[WA2[0], WA2[1], 0], [WB[0], WB[1], 0], [WB[0], WB[1], zS(WB)], [WA2[0], WA2[1], zS(WA2)]], [0.04, -1, 0])
    face(light, [[WC[0], WC[1], 0], [WD2[0], WD2[1], 0], [WD2[0], WD2[1], zN(WD2)], [WC[0], WC[1], zN(WC)]], [-0.06, 1, 0])
    face(light, [[WB[0], WB[1], 0], [WC[0], WC[1], 0], [WC[0], WC[1], zN(WC)], [WB[0] + ((yE - WB[1]) / (WC[1] - WB[1])) * (WC[0] - WB[0]), yE, W_RIDGE], [WB[0], WB[1], zS(WB)]], [1, 0.07, 0])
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
    face(roof, [s1, r1, dn(r1), dn(s1)], [1, 0, 0])
    face(roof, [r1, n1, dn(n1), dn(r1)], [1, 0, 0])
    // two storeys of windows on both long sides (estimated), plinth in brick
    for (const side of [sideS, sideN]) {
      const { L: lw } = along(side[0], side[1])
      slabOn(brick, side[0], side[1], 0, lw, 0, YARD + 0.5, 0.04)
      for (let s = 2.4; s < lw - 1.2; s += 3.1) {
        for (const [z0, z1] of [[YARD + 0.8, YARD + 2.3], [YARD + 2.9, YARD + 4.4]]) {
          if (detail) {
            for (const d of [-0.33, 0.33]) rectOn(win, side[0], side[1], s + d, 0.29, z0, z1, 0.04)
            rectOn(brick, side[0], side[1], s, 0.85, z1 + 0.05, z1 + 0.3, 0.03)
          } else rectOn(win, side[0], side[1], s, 0.62, z0, z1, 0.04)
        }
        {
          // brick piers between the bays, as the yard photo shows
          slabOn(brick, side[0], side[1], s + 1.15, s + 1.85, YARD + 0.5, W_EAVE, 0.06)
        }
      }
    }
  }

  void bead
  return [
    { part: brick, material: finish('hausbaum-brick', 0xa36850) },
    { part: light, material: finish('hausbaum-ochre', 0xbe9a78) },
    { part: dark, material: finish('hausbaum-glaze', 0x6a4840, 0.6) },
    { part: roof, material: finish('hausbaum-roof', 0x6f645d) },
    { part: door, material: finish('hausbaum-door', 0x3f8068, 0.6) },
    { part: win, material: PALETTE.window },
  ]
}

await saveLods('rostock-hausbaumhaus', 'Hausbaumhaus', build(false), build(true), {
  frame: 'x east, y north, z up; metres; bearing 0; origin on the ground at the anchor',
  anchor: [54.090805, 12.135993],
  bearing: 0,
})
