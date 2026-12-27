/**
 * Altes Palais, Schwerin (Schloßstraße / Alter Garten): the timber-framed
 * town palace of 1799, a long low L of two plastered storeys under high
 * red tile hipped roofs, with three gabled three-storey risalits (one on
 * Schloßstraße, two on the Alter Garten), pedimented dormers, an arched
 * carriage passage at the north end and the entrance with its landing in
 * the Schloßstraße risalit. The courtyard faces show the bare frame: dark
 * timbers with red brick infill. Original procedural geometry, CC0-1.0.
 *   bun generators/schwerin-altes-palais.ts
 * Writes models/schwerin-altes-palais.glb (Low) and
 * models/schwerin-altes-palais.detail.glb (High).
 *
 * Builds with the facade kit of generators/schwerin-staatstheater.ts.
 *
 * Frame: x along the Alter Garten front (bearing 56.8), y back from it,
 * z up, metres; placed at bearing 326.8. Origin = area centroid of OSM
 * way/96820491, 11.4161321 E, 53.6264919 N. The Schloßstraße wing runs at
 * 81 deg to the front wing (its street face at bearing 318.4), so it is
 * authored in its own skewed coordinates: s' along the street face from
 * the south corner C, delta inward from it.
 *
 * What makes it the Altes Palais, and how each is drawn
 * 1. The long low L of two storeys under a high red tile roof, hipped at
 *    the south corner and the east end, ending in a party wall at the north
 *    (the neighbour Schloßstraße 1-3 is taller and stands against it).
 * 2. Three gabled risalits a storey higher than the eaves, each with a
 *    shallow pediment and an oculus: three bays on Schloßstraße (with the
 *    door), three and two bays on the Alter Garten.
 * 3. Pedimented dormers: two north and one south of the Schloßstraße
 *    risalit, one in each stretch of the Alter Garten front, one on the
 *    courtyard.
 * 4. Pale cream render over the timber frame, with grey-blue window frames,
 *    the storey rail and the eaves cornice; the framing shows as faint
 *    relief (posts, rails, braces) in the High model.
 * 5. The carriage passage at the north end of Schloßstraße (a flat
 *    segmental arch), open right through to the courtyard, its north side
 *    timber-framed brick over a rendered foot; and the door with its fanlight, hood and stone landing.
 * 6. The courtyard: dark timber frame with red brick infill (Low: posts and
 *    rails; High: braces and window rails too).
 *
 * Sources
 * - OSM, (c) OpenStreetMap contributors, ODbL: way/96820491 (outline,
 *   building=government, historic=castle, height 11.5) and its
 *   building:part ways 210005689 (front wing), 210039637 (street wing),
 *   210039636 (the bay over the passage, min_height 3), 210005692,
 *   210005694, 210005696 (the three risalits). OSM's height (11.5) is
 *   below the measured ridge and was not used. OSM puts the risalit parts
 *   2.5-5 m off where the surface model and the photos show the gables;
 *   the measured positions were used.
 * - (c) GeoBasis-DE/M-V: DOM1 1 m surface model and DGM1 bare earth (WCS
 *   https://www.geodaten-mv.de/dienste/dom_wcs and .../dgm_wcs) for the
 *   heights; 20 cm orthophoto (WMS https://www.geodaten-mv.de/dienste/adv_dop)
 *   for the plan, the roof colour and the gable positions.
 * - OSM ways 112565694 and 112565695 (highway=path, tunnel=building_passage,
 *   bicycle and foot designated): the public way through the passage. It goes
 *   on under the courtyard building way/598950969, which stays on the map.
 *   OSM draws it 4-5 m too far south; the arch is where the photos show it.
 * - Map terrain: Mapterhorn via tools/terrain.ts (see Ground).
 * - Published: https://de.wikipedia.org/wiki/Altes_Palais_(Schwerin)
 *   (built 1799 as a timber-framed town palace).
 * - Photos (Wikimedia Commons), opened and compared:
 *   "Altes Palais (Schwerin)", Андрей Романенко, CC BY-SA 4.0 (2026, Schloßstraße front, frontal: bays, dormers, passage)
 *     https://commons.wikimedia.org/wiki/File:Altes_Palais_(Schwerin).jpg
 *   "20220207 3533 00 Altes Palais", Matthias Bethke, CC BY-SA 4.0 (Schloßstraße front, frontal: storey heights, framing)
 *     https://commons.wikimedia.org/wiki/File:20220207_3533_00_Altes_Palais.jpg
 *   "Altes Palais (3)", "Altes Palais 2", Hinnerk11, CC BY-SA 4.0 (2020, Alter Garten front from the east: risalits, dormers)
 *     https://commons.wikimedia.org/wiki/File:Altes_Palais_(3).jpg
 *     https://commons.wikimedia.org/wiki/File:Altes_Palais_2.jpg
 *   "Schwerin Altes Palais 2009-10-20 011", Niteshift, CC BY 3.0 (from the castle, above: the Alter Garten front, 13 bays, roofs)
 *     https://commons.wikimedia.org/wiki/File:Schwerin_Altes_Palais_2009-10-20_011.jpg
 *   "Altes Palais", Rosentod, CC BY-SA 3.0 (2009, south-east: east hip, risalit widths)
 *     https://commons.wikimedia.org/wiki/File:Altes_Palais.jpg
 *   "Schwerin am 25.2.2018 71", Christian Alexander Tietgen, CC BY 4.0 (south-west corner)
 *     https://commons.wikimedia.org/wiki/File:Schwerin_am_25.2.2018_71.jpg
 *   "Schloßstraße1-3 Schwerin", Silesia711, CC BY-SA 4.0 (down Schloßstraße: the north neighbour)
 *     https://commons.wikimedia.org/wiki/File:Schlo%C3%9Fstra%C3%9Fe1-3_Schwerin.jpg
 *   "Schwerin, Altes Palais-9446", Gymnasium Melle - Foto Gruppe, CC BY-SA 3.0 (2013, the courtyard: timber and brick)
 *     https://commons.wikimedia.org/wiki/File:Schwerin,_Altes_Palais-9446.jpg
 * - Look-only: none.
 *
 * Measured / published / estimated (heights below are above 40.75 m a.s.l.,
 * the lowest map terrain under the plan, at the east end of the front; the
 * model's z = 0 is 0.3 m lower, where the map puts it, so every height
 * is lifted by SINK = 0.3 at the end and the walls still run down to 0)
 * - Plan: OSM outline, straightened (front wing 30.1 x 9.2 m, street wing
 *   28.2 m long and 11.65 m deep, 9.65 m at the passage bay).
 * - From the DOM: wall-line eaves 9.5 (tile edge 9.0), ridges 14.3 (DOM
 *   14.1-14.2), front-wing ridge over the middle, street-wing ridge 4.8 m
 *   from the street with a flatter courtyard slope, risalit gables at
 *   x 2.0 and 13.95 on the front and 10.9 m from the corner on Schloßstraße,
 *   dormer bumps at x -4.8 and 8.4.
 * - From the frontal photos (scaled to the DOM eaves): ground-floor
 *   windows 2.15-4.45, storey rail 4.75-5.0, upper windows 5.9-8.15,
 *   cornice 8.45-8.8, risalit top-floor windows 9.65-10.95, pediment
 *   base 11.65, apex 14.0; bays (13 on the front, 11 on Schloßstraße);
 *   passage 3.0 m wide, flat arch 4.1-4.65; door 1.7 m with fanlight.
 * - Estimated: dormer size (1.7 m, apex 12.4), the courtyard bays (from
 *   one photo of the courtyard), the risalit projection (0.15 m).
 * - Invented / plain: the east end wall (no photo shows it: plain render,
 *   no windows), the party walls at the north end and against the
 *   courtyard building way/598950969, the passage's south side and vault,
 *   the shape of its courtyard mouth (drawn like the street arch).
 * - Colours from the photos: cream render 0xeadcc4, grey-blue window
 *   frames, door and plinth 0x8d9ba7, red tiles 0xb5704f (pulled to the
 *   batch's tile), courtyard brick 0xa96f5a and timber 0x5c4b40.
 * - Ground: the map terrain falls from 1.6 at the north end of
 *   Schloßstraße to 0.0 at the east end of the front (the DGM agrees
 *   within 0.1). The floor, the landing and the plinth top are at 1.36
 *   (the street at the door is 1.13); the passage starts at
 *   the street there (1.6); the grey plinth stops where Schloßstraße
 *   rises over it (15 m from the corner); walls run plain down to the
 *   model's z = 0. Elevation 0.
 * - Night: the windows glow; nothing is floodlit in the evidence.
 */
import { Part, type V3 } from './mesh'
import { PALETTE, finish } from './palette'
import { makeKit, writeModel, face, poly, type XY, type Face, type Kit } from './schwerin-staatstheater'

// ---- plan ---------------------------------------------------------------
const C: XY = [-9.48, -10.77] // the outer (south-west) corner
const D: XY = [-0.1495, 0.9888] // along the Schloßstraße face, north
const NIN: XY = [0.9888, 0.1495] // into the street wing from its face
const wp = (s: number, dl: number): XY => [C[0] + s * D[0] + dl * NIN[0], C[1] + s * D[1] + dl * NIN[1]]
const LW = 28.22 // Schloßstraße face length
const YS = -10.77, YB = -1.56, XE = 20.6 // front wall, front wing back, east end
const DW = 11.65, DN = 9.65 // street wing depth; at the passage bay
const SJ = 23.74 // s' of the jog in the courtyard face
const NE: XY = wp(LW, DN), NW: XY = wp(LW, 0)
const Q: XY = [C[0] + ((YB - C[1] - DW * NIN[1]) / D[1]) * D[0] + DW * NIN[0], YB]
const A2: XY = wp(SJ, DW), B1: XY = wp(SJ, DN)

// ---- heights ------------------------------------------------------------
const EW = 9.5 // roof planes at the wall line
const ZB = 8.8 // roof slab underside
const RIDGE = 14.3
const OV = 0.45 // eaves overhang
const FLOOR = 1.36
const SINK = 0.3 // the map puts z = 0 this far under the lowest ground
const GF: [number, number] = [2.15, 4.45], UF: [number, number] = [5.9, 8.15], TF: [number, number] = [9.65, 10.95]
const BAND: [number, number] = [4.75, 5.0], COR: [number, number] = [8.45, 8.8]
const PED0 = 11.65, APEX = 14.0
const kS = (RIDGE - EW) / ((YB - YS) / 2) // front wing pitch
const kW = (RIDGE - EW) / 4.8, kB = (RIDGE - EW) / (DW - 4.8) // street wing, street and courtyard slopes

// ---- openings -----------------------------------------------------------
const FRONT_BAYS = [-7.1, -4.8, -2.5, -0.05, 2.0, 4.05, 6.2, 8.35, 10.5, 12.9, 15.0, 17.35, 19.35]
const R1 = { x0: -1.3, x1: 5.3, c: 2.0, top: [-0.05, 2.0, 4.05] }
const R2 = { x0: 11.45, x1: 16.3, c: 13.95, top: [12.9, 15.0] }
const RW = { s0: 7.3, s1: 14.5, c: 10.9 } // in s' (from the south corner)
const WEST_UP = [2.2, 4.3, 6.3, 8.6, 10.9, 13.2, 15.9, 18.5, 21.1, 23.8, 26.5]
const WEST_GF = [2.2, 4.3, 6.3, 8.6, 13.2, 16.0, 18.6, 21.3]
const ARCH = { s0: 24.4, s1: 27.4, spring: 4.1, top: 4.65, street: 1.6 }
const DOOR = { c: 10.9, w: 1.7, top: 4.05, fan: 4.6 }
const BACK_BAYS = [2.6, 4.8, 7.0, 9.2, 11.4, 13.6, 15.8, 18.0] // courtyard face of the front wing (x)
const BACKW_BAYS = [3.0, 5.4, 7.8, 10.2, 12.6, 15.0, 17.4, 19.8, 22.2] // courtyard face of the street wing (s')

type Plane = { a: number; b: number; c: number } // z = a x + b y + c
const pz = (p: Plane, q: XY) => p.a * q[0] + p.b * q[1] + p.c
/** A plane at height z0 through the line through q0, rising at slope k towards dir. */
const rising = (q0: XY, dir: XY, z0: number, k: number): Plane => ({ a: k * dir[0], b: k * dir[1], c: z0 - k * (q0[0] * dir[0] + q0[1] * dir[1]) })

export function buildAltesPalais(detail: boolean) {
  const K: Kit = makeKit(detail)
  const wall = new Part(), roof = new Part(), win = new Part(), grey = new Part(), brick = new Part(), timber = new Part()
  const { fbox, fpoly, pane, disc } = K
  let last = 0
  const mark = (label: string) => {
    const n = [wall, roof, win, grey, brick, timber].reduce((s: number, p: Part) => s + p.triangles, 0)
    if (process.env.PROFILE) console.log(`${detail ? 'D' : 'L'} ${label}: ${n - last}`)
    last = n
  }

  // ---- roof solids: min of planes over a convex footprint ---------------
  const hAt = (planes: Plane[], q: XY) => Math.min(...planes.map((p: Plane) => pz(p, q)))
  function clip(ring: XY[], f: (q: XY) => number): XY[] {
    const out: XY[] = []
    ring.forEach((a: XY, i: number) => {
      const b = ring[(i + 1) % ring.length], fa = f(a), fb = f(b)
      if (fa >= 0) out.push(a)
      if ((fa >= 0) !== (fb >= 0)) { const t = fa / (fa - fb); out.push([a[0] + t * (b[0] - a[0]), a[1] + t * (b[1] - a[1])]) }
    })
    return out
  }
  const area = (r: XY[]) => r.reduce((s: number, p: XY, i: number) => { const q = r[(i + 1) % r.length]; return s + p[0] * q[1] - q[0] * p[1] }, 0) / 2
  /** A roof slab: top = min of the planes over `foot` (convex, counter-clockwise), flat underside at zb; `open` edges get no side. */
  function roofSolid(part: Part, foot: XY[], planes: Plane[], zb: number, open: number[] = []) {
    planes.forEach((P: Plane, i: number) => {
      let r = foot
      planes.forEach((Q2: Plane, j: number) => { if (j !== i) r = clip(r, (q: XY) => pz(Q2, q) - pz(P, q) + 1e-9) })
      if (r.length >= 3 && Math.abs(area(r)) > 1e-4) poly(part, r.map((q: XY): V3 => [q[0], q[1], pz(P, q)]), [-P.a, -P.b, 1])
    })
    foot.forEach((a: XY, k: number) => {
      if (open.includes(k)) return
      const b = foot[(k + 1) % foot.length]
      const ts = [0, 1]
      for (let i = 0; i < planes.length; i++) for (let j = i + 1; j < planes.length; j++) {
        const fa = pz(planes[i], a) - pz(planes[j], a), fb = pz(planes[i], b) - pz(planes[j], b)
        if ((fa > 0) !== (fb > 0) && Math.abs(fa - fb) > 1e-12) ts.push(fa / (fa - fb))
      }
      const at = (t: number): XY => [a[0] + t * (b[0] - a[0]), a[1] + t * (b[1] - a[1])]
      const top = [...new Set(ts.map((t: number) => Math.round(t * 1e6) / 1e6))].sort((p: number, q: number) => p - q).map((t: number) => at(t))
      const pts: V3[] = [[a[0], a[1], zb], [b[0], b[1], zb], ...top.reverse().map((q: XY): V3 => [q[0], q[1], hAt(planes, q)])]
      poly(part, pts, [b[1] - a[1], a[0] - b[0], 0])
    })
    poly(part, foot.map((q: XY): V3 => [q[0], q[1], zb]), [0, 0, -1])
  }
  /** Face-frame point to plan. */
  const fp = (F: Face, s: number, d: number): XY => [F.a[0] + F.t[0] * s + F.o[0] * d, F.a[1] + F.t[1] * s + F.o[1] * d]
  /** A rectangle in a face's (s, d) frame, counter-clockwise in plan. */
  const fRect = (F: Face, s0: number, s1: number, d0: number, d1: number): XY[] => {
    const r = [fp(F, s0, d0), fp(F, s1, d0), fp(F, s1, d1), fp(F, s0, d1)]
    return area(r) > 0 ? r : r.reverse()
  }
  /** A gable over a face-frame rectangle: ridge across the face at s = sc, apex `apex`, rakes `zEdge` at s = sc +- half. */
  const gablePlanes = (F: Face, sc: number, half: number, apex: number, zEdge: number): Plane[] => {
    const k = (apex - zEdge) / half, c0 = fp(F, sc, 0)
    return [rising(c0, [-F.t[0], -F.t[1]], apex, -k), rising(c0, [F.t[0], F.t[1]], apex, -k)]
  }

  // ---- faces --------------------------------------------------------------
  const FS = face(C, [XE, YS]) // the Alter Garten front, s = x - C.x
  const FW = face(NW, C) // Schloßstraße, s = LW - s'
  const FE = face([XE, YS], [XE, YB])
  const FBS = face([XE, YB], Q) // courtyard face of the front wing
  const FBW = face(Q, A2) // courtyard face of the street wing, s = s' - s'(Q)
  const FJ = face(A2, B1), FBN = face(B1, NE), FN = face(NE, NW)
  const sQ = (Q[1] - C[1] - DW * NIN[1]) / D[1]
  const sx = (x: number) => x - C[0] // front x -> FS s
  const sw = (s1: number) => LW - s1 // s' -> FW s

  // ---- walls ----------------------------------------------------------------
  const ZW = ZB + 0.15
  const quadWall = (part: Part, F: Face, z1: number, s0 = 0, s1 = F.L) => fpoly(part, F, [[s0, 0], [s1, 0], [s1, z1], [s0, z1]], 0)
  quadWall(wall, FS, ZW)
  quadWall(wall, FE, ZW)
  // Schloßstraße: the passage is cut out of the wall
  {
    const n = detail ? 8 : 5, a0 = sw(ARCH.s1), a1 = sw(ARCH.s0)
    const pts: XY[] = [[0, 0], [a0, 0], [a0, ARCH.spring]]
    for (const q of segArc(a0, a1, ARCH.spring, ARCH.top, n).slice(1, -1)) pts.push(q)
    pts.push([a1, ARCH.spring], [a1, 0], [FW.L, 0], [FW.L, ZW], [0, ZW])
    fpoly(wall, FW, pts, 0)
  }
  quadWall(brick, FBS, ZW)
  quadWall(brick, FBW, ZW)
  quadWall(brick, FJ, ZB)
  const zBackN = EW + kB * (DW - DN) // the courtyard slope over the passage bay's back wall
  // the back of the passage bay: the passage runs right through it into the courtyard
  {
    const c1 = FBN.L - (LW - ARCH.s1), c0 = c1 - (ARCH.s1 - ARCH.s0), n = detail ? 8 : 5
    fpoly(brick, FBN, [[0, 0], [c0, 0], ...segArc(c0, c1, ARCH.spring, ARCH.top, n), [c1, 0], [FBN.L, 0], [FBN.L, zBackN], [0, zBackN]], 0)
  }
  // the north party wall up to the roof line (the roof stops 6 cm short of it)
  fpoly(wall, FN, [[0, 0], [FN.L, 0], [FN.L, EW], [FN.L - 4.8, RIDGE], [0, zBackN]], 0)
  // caps over the 6 cm between these walls and the roof that stops short of them
  for (const [p, q] of [[[FN.L, EW], [FN.L - 4.8, RIDGE]], [[FN.L - 4.8, RIDGE], [0, zBackN]]] as [XY, XY][]) {
    const up: V3 = [-(q[1] - p[1]) * FN.t[0], -(q[1] - p[1]) * FN.t[1], q[0] - p[0]]
    poly(wall, [FN.P(p[0], p[1], 0), FN.P(q[0], q[1], 0), FN.P(q[0], q[1], -0.06), FN.P(p[0], p[1], -0.06)], up[2] < 0 ? [-up[0], -up[1], -up[2]] : up)
  }
  poly(brick, [FBN.P(0, zBackN, 0), FBN.P(FBN.L, zBackN, 0), FBN.P(FBN.L, zBackN, -0.06), FBN.P(0, zBackN, -0.06)], [0, 0, 1])
  mark('walls')

  // ---- roofs ------------------------------------------------------------------
  const PS = rising([0, YS], [0, 1], EW, kS), PN = rising([0, YB], [0, -1], EW, kS), PE = rising([XE, 0], [-1, 0], EW, kS)
  const PWf = rising(C, NIN, EW, kW), PWb = rising(wp(0, DW), [-NIN[0], -NIN[1]], EW, kB)
  const ySE = YS - OV, yBE = YB + OV, xEE = XE + OV
  const onWestEave = (y: number): XY => { const s1 = (y - C[1] + OV * NIN[1]) / D[1]; return wp(s1, -OV) }
  const atS = (s1: number, x: number): XY => wp(s1, (x - C[0] - s1 * D[0]) / NIN[0])
  const SWP = [PS, PN, PE, PWf]
  const IN = 0.08 // plain stretches reach this far into the risalit blocks
  roofSolid(roof, [onWestEave(ySE), [R1.x0 + IN, ySE], atS(RW.s0 + IN, R1.x0 + IN), wp(RW.s0 + IN, -OV)], SWP, ZB)
  roofSolid(roof, [[R1.x0, YS + 0.1], [R1.x1, YS + 0.1], [R1.x1, yBE], [R1.x0, yBE]], SWP, ZB, [0, 1, 3])
  roofSolid(roof, [[R1.x1 - IN, ySE], [R2.x0 + IN, ySE], [R2.x0 + IN, yBE], [R1.x1 - IN, yBE]], SWP, ZB)
  roofSolid(roof, [[R2.x0, YS + 0.1], [R2.x1, YS + 0.1], [R2.x1, yBE], [R2.x0, yBE]], SWP, ZB, [0, 1, 3])
  roofSolid(roof, [[R2.x1 - IN, ySE], [xEE, ySE], [xEE, yBE], [R2.x1 - IN, yBE]], SWP, ZB)
  const WWP = [PWf, PWb, PS]
  const yr = YS + (YB - YS) / 2 // the front wing's ridge line: the street wing's roof starts there
  const sAtY = (y: number, dl: number) => (y - C[1] - dl * NIN[1]) / D[1]
  const dBE = DW + OV
  roofSolid(roof, [wp(sAtY(yr, -OV), -OV), wp(sAtY(yr, dBE), dBE), wp(RW.s0 + IN, dBE), wp(RW.s0 + IN, -OV)], WWP, ZB)
  roofSolid(roof, [wp(RW.s0, 0.1), wp(RW.s0, dBE), wp(RW.s1, dBE), wp(RW.s1, 0.1)], WWP, ZB, [0, 2, 3])
  roofSolid(roof, [wp(RW.s1 - IN, -OV), wp(RW.s1 - IN, dBE), wp(SJ, dBE), wp(SJ, -OV)], WWP, ZB)
  roofSolid(roof, [wp(SJ, -OV), wp(SJ, DN - 0.06), wp(LW - 0.06, DN - 0.06), wp(LW - 0.06, -OV)], WWP, ZB)
  mark('roofs')

  // ---- bands: plinth, storey rail, cornice --------------------------------
  const bands = (F: Face, s0: number, s1: number, d0: number, cuts: [number, number][] = []) => {
    const segs: [number, number][] = []
    let x = s0
    for (const [a, b] of [...cuts].sort((p: [number, number], q: [number, number]) => p[0] - q[0])) { if (a > x) segs.push([x, a]); x = Math.max(x, b) }
    if (s1 > x) segs.push([x, s1])
    for (const [a, b] of segs) fbox(wall, F, a, b, 0, FLOOR, d0, d0 + 0.07, 'kb')
    fbox(wall, F, s0, s1, BAND[0], BAND[1], d0, d0 + 0.08, 'k')
    fbox(wall, F, s0, s1, COR[0], COR[1], d0, d0 + 0.25, 'kt')
  }
  bands(FS, 0, FS.L, 0)
  bands(FE, 0, FE.L, 0)
  bands(FW, 0, FW.L, 0, [[0, sw(15.0)]]) // no plinth where the street has risen over it

  // ---- windows --------------------------------------------------------------
  /** A window: grey frame and slate glass (High: frame ring, sash cross, sill). */
  function window(F: Face, s: number, w: number, z0: number, z1: number, d0 = 0) {
    if (!detail) {
      pane(grey, F, s, w + 0.22, z0 - 0.11, z1 + 0.11, d0 + 0.06)
      pane(win, F, s, w, z0, z1, d0 + 0.12)
      return
    }
    pane(win, F, s, w, z0, z1, d0 + 0.06)
    const f = 0.12
    fbox(grey, F, s - w / 2 - f, s + w / 2 + f, z1, z1 + f, d0, d0 + 0.14, 'k')
    fbox(grey, F, s - w / 2 - f, s + w / 2 + f, z0 - f, z0, d0, d0 + 0.14, 'k')
    fbox(grey, F, s - w / 2 - f, s - w / 2, z0, z1, d0, d0 + 0.14, 'k')
    fbox(grey, F, s + w / 2, s + w / 2 + f, z0, z1, d0, d0 + 0.14, 'k')
    fbox(grey, F, s - 0.05, s + 0.05, z0, z1, d0 + 0.06, d0 + 0.13, 'k')
    const zt = z0 + (z1 - z0) * 0.68
    fbox(grey, F, s - w / 2, s + w / 2, zt - 0.05, zt + 0.05, d0 + 0.06, d0 + 0.13, 'k')
    fbox(wall, F, s - w / 2 - 0.2, s + w / 2 + 0.2, z0 - f - 0.1, z0 - f, d0, d0 + 0.2, 'k')
  }
  const WIN = 1.12

  // front
  for (const x of FRONT_BAYS) {
    const inR = (x > R1.x0 && x < R1.x1) || (x > R2.x0 && x < R2.x1)
    const d0 = inR ? 0.15 : 0
    window(FS, sx(x), WIN, GF[0], GF[1], d0)
    window(FS, sx(x), WIN, UF[0], UF[1], d0)
  }
  // Schloßstraße
  for (const s1 of WEST_UP) window(FW, sw(s1), WIN, UF[0], UF[1], s1 > RW.s0 && s1 < RW.s1 ? 0.15 : 0)
  for (const s1 of WEST_GF) window(FW, sw(s1), WIN, GF[0], GF[1], s1 > RW.s0 && s1 < RW.s1 ? 0.15 : 0)
  mark('windows')

  // ---- risalits -------------------------------------------------------------
  function risalit(F: Face, s0: number, s1: number, tops: number[]) {
    const sc = (s0 + s1) / 2, half = (s1 - s0) / 2, P = 0.15
    fbox(wall, F, s0, s1, 0, PED0, -3.0, P, 'tkb')
    // bands across its front
    fbox(wall, F, s0, s1, 0, FLOOR, P, P + 0.07, 'kb')
    fbox(wall, F, s0, s1, BAND[0], BAND[1], P, P + 0.08, 'k')
    fbox(wall, F, s0, s1, COR[0], COR[1], P, P + 0.25, 'k')
    for (const s of tops) window(F, s, WIN, TF[0], TF[1], P)
    // pediment: cornice, tympanum, rakes, oculus
    fbox(wall, F, s0 - 0.3, s1 + 0.3, PED0 - 0.35, PED0, P - 0.08, P + 0.3, 'k')
    for (const [a, b] of [[s0 - 0.3, s0], [s1, s1 + 0.3]] as [number, number][]) fbox(wall, F, a, b, PED0 - 0.35, PED0, -2.2, P - 0.08, 'kt')
    const edge = 11.85, k = (APEX - edge) / (half + 0.3)
    const rake = (s: number) => APEX - k * Math.abs(s - sc)
    fpoly(wall, F, [[s0, PED0], [s1, PED0], [s1, rake(s1)], [sc, APEX], [s0, rake(s0)]], P)
    roofSolid(roof, fRect(F, s0 - 0.3, s1 + 0.3, -4.7, P - 0.08), gablePlanes(F, sc, half + 0.3, APEX, edge), PED0)
    for (const g of [-1, 1]) slab(wall, F, [sc + g * (half + 0.3), rake(sc + g * (half + 0.3)) + 0.08], [sc, APEX + 0.08], 0.34, P - 0.1, P + 0.3)
    disc(grey, F, sc, 12.65, 0.42, P + 0.05, detail ? 16 : 10)
    disc(win, F, sc, 12.65, 0.3, P + 0.11, detail ? 16 : 10)
  }
  risalit(FS, sx(R1.x0), sx(R1.x1), R1.top.map(sx))
  risalit(FS, sx(R2.x0), sx(R2.x1), R2.top.map(sx))
  risalit(FW, sw(RW.s1), sw(RW.s0), [8.6, 10.9, 13.2].map(sw))
  mark('risalits')

  // ---- dormers ----------------------------------------------------------------
  /** A pedimented dormer on the roof slope behind face F at s, its front dF (< 0) behind the wall line. */
  function dormer(F: Face, s: number, k: number, dF = -0.9) {
    const hw = 0.95, eave = 11.7, apex = 12.6, zlow = EW + k * -dF - 0.35
    const dB = Math.min(-(apex + 0.3 - EW) / k, dF - 2.0) // where the main roof has passed the dormer's apex
    const dP = dF + 0.08 // the dormer's front face; its roof stops at dF
    fbox(wall, F, s - hw, s + hw, zlow, eave, dB, dP, 'kbt')
    window(F, s, 1.05, 10.5, 11.38, dP)
    const edge = 11.85
    roofSolid(roof, fRect(F, s - hw - 0.15, s + hw + 0.15, dB, dF), gablePlanes(F, s, hw + 0.15, apex, edge), eave)
    const rk = (q: number) => apex - ((apex - edge) / (hw + 0.15)) * Math.abs(q - s)
    fpoly(wall, F, [[s - hw, eave], [s + hw, eave], [s + hw, rk(s + hw)], [s, apex], [s - hw, rk(s - hw)]], dP)
    fbox(wall, F, s - hw - 0.1, s + hw + 0.1, eave - 0.14, eave, dF, dP + 0.16, 'k')
    for (const g of [-1, 1]) slab(wall, F, [s + g * (hw + 0.15), rk(s + g * (hw + 0.15)) + 0.07], [s, apex + 0.07], 0.2, dF - 0.02, dP + 0.14)
  }
  dormer(FS, sx(-4.8), kS)
  dormer(FS, sx(8.4), kS)
  for (const s1 of [4.3, 18.5, 23.8]) dormer(FW, sw(s1), kW)
  dormer(FBW, 10.2 - sQ, kB)
  mark('dormers')

  // ---- the door and its landing --------------------------------------------------
  {
    const s = sw(DOOR.c), P = 0.15, hw = DOOR.w / 2
    pane(grey, FW, s, DOOR.w + 0.3, FLOOR, DOOR.fan + 0.12, P + 0.05)
    pane(grey, FW, s, DOOR.w, FLOOR, DOOR.top, P + 0.11)
    pane(win, FW, s, DOOR.w, DOOR.top + 0.08, DOOR.fan, P + 0.11)
    fbox(wall, FW, s - hw - 0.35, s + hw + 0.35, DOOR.fan + 0.15, DOOR.fan + 0.4, P, P + 0.4, 'k')
    // the landing across the risalit and the step down to the street (1.13)
    const r0 = sw(RW.s1), r1 = sw(RW.s0)
    // (one block: a lower step would sit under the map's false hump in front of the door)
    fbox(grey, FW, r0 + 0.2, r1 - 0.2, 0, FLOOR + 0.04, P, P + 1.0, 'kb')
    fbox(grey, FW, s - 1.3, s + 1.3, 0, FLOOR, P + 1.0, P + 1.3, 'kb')
    if (detail) {
      for (const [a, b] of [[r0 + 0.25, s - 1.35], [s + 1.35, r1 - 0.25]] as [number, number][]) {
        K.railing(grey, fp(FW, a, P + 0.95), fp(FW, b, P + 0.95), FLOOR, 0.95, 0.9)
      }
      // door leaves: two panels each, a centre stile
      fbox(grey, FW, s - 0.05, s + 0.05, FLOOR, DOOR.top, P + 0.11, P + 0.17, 'k')
      for (const g of [-1, 1]) for (const [z0, z1] of [[FLOOR + 0.3, 2.6], [2.85, DOOR.top - 0.25]] as [number, number][])
        fbox(grey, FW, s + g * 0.43 - 0.26, s + g * 0.43 + 0.26, z0, z1, P + 0.11, P + 0.16, 'k')
      // hood consoles
      for (const g of [-1, 1]) fbox(wall, FW, s + g * (hw + 0.2) - 0.1, s + g * (hw + 0.2) + 0.1, DOOR.fan - 0.3, DOOR.fan + 0.15, P, P + 0.3, 'k')
    }
  }
  mark('door')

  // ---- the passage ---------------------------------------------------------
  {
    const a0 = sw(ARCH.s1), a1 = sw(ARCH.s0), dB = -DN, n = detail ? 8 : 5
    const arc = segArc(a0, a1, ARCH.spring, ARCH.top, n)
    // jambs, facing into the passage
    poly(wall, [FW.P(a0, 0, 0), FW.P(a0, 0, dB), FW.P(a0, ARCH.spring, dB), FW.P(a0, ARCH.spring, 0)], [FW.t[0], FW.t[1], 0])
    poly(wall, [FW.P(a1, 0, 0), FW.P(a1, ARCH.spring, 0), FW.P(a1, ARCH.spring, dB), FW.P(a1, 0, dB)], [-FW.t[0], -FW.t[1], 0])
    // the vault
    for (let i = 0; i < arc.length - 1; i++) {
      const [p, q] = [arc[i], arc[i + 1]]
      const m: XY = [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2], cz = segCentre(a0, a1, ARCH.spring, ARCH.top)
      const nn: V3 = [-(m[0] - (a0 + a1) / 2) * FW.t[0], -(m[0] - (a0 + a1) / 2) * FW.t[1], -(m[1] - cz)]
      poly(wall, [FW.P(p[0], p[1], 0), FW.P(q[0], q[1], 0), FW.P(q[0], q[1], dB), FW.P(p[0], p[1], dB)], nn)
    }
    // its north side as the photos show it: brick panels in dark timber over a rendered foot
    const Fi = face(fp(FW, a0, 0), fp(FW, a0, dB)), foot = ARCH.street + 1.25, L = Fi.L
    fbox(brick, Fi, 0.4, L - 0.4, foot, ARCH.spring - 0.18, 0, 0.07, 'kb')
    fbox(timber, Fi, 0.35, L - 0.35, foot - 0.02, foot + 0.18, 0, 0.14, 'k')
    for (let k = 0; k <= 5; k++) { const p = 0.45 + (k * (L - 0.9)) / 5; fbox(timber, Fi, p - 0.1, p + 0.1, foot + 0.18, ARCH.spring - 0.12, 0, 0.14, 'kb') }
    if (detail) {
      // a plain surround on the street face (the photos show no keystone)
      const arcO = segArc(a0 - 0.25, a1 + 0.25, ARCH.spring, ARCH.top + 0.25, n)
      for (let i = 0; i < n; i++) {
        const [p, q, pi, qi] = [arcO[i], arcO[i + 1], arc[i], arc[i + 1]]
        poly(wall, [FW.P(pi[0], pi[1], 0.06), FW.P(qi[0], qi[1], 0.06), FW.P(q[0], q[1], 0.06), FW.P(p[0], p[1], 0.06)], FW.N)
        poly(wall, [FW.P(p[0], p[1], 0), FW.P(p[0], p[1], 0.06), FW.P(q[0], q[1], 0.06), FW.P(q[0], q[1], 0)], [0, 0, 1])
      }
      for (const [s0, s1] of [[a0 - 0.25, a0], [a1, a1 + 0.25]] as [number, number][]) fbox(wall, FW, s0, s1, FLOOR, ARCH.spring, 0, 0.06, 'k')
    }
  }
  mark('passage')

  // ---- the courtyard: timber frame over brick -----------------------------------
  function frame(F: Face, s0: number, s1: number, bays: number[], top = COR[1]) {
    const T = 0.06
    fbox(timber, F, s0, s1, FLOOR - 0.25, FLOOR, 0, T, 'kb')
    fbox(timber, F, s0, s1, BAND[0], BAND[1], 0, T, 'k')
    fbox(timber, F, s0, s1, COR[0], top, 0, T + 0.04, 'kt')
    const posts = [s0 + 0.12, s1 - 0.12]
    for (let i = 0; i < bays.length - 1; i++) posts.push((bays[i] + bays[i + 1]) / 2)
    for (const p of posts) {
      fbox(timber, F, p - 0.12, p + 0.12, FLOOR, BAND[0], 0, T, 'kbt')
      fbox(timber, F, p - 0.12, p + 0.12, BAND[1], COR[0], 0, T, 'kbt')
    }
    for (const s of bays) {
      window(F, s, 1.05, GF[0], GF[1])
      window(F, s, 1.05, UF[0], UF[1])
    }
    if (detail) {
      for (const s of bays) for (const [z0, z1] of [[GF[0] - 0.4, GF[0] - 0.24], [GF[1] + 0.13, GF[1] + 0.29], [UF[0] - 0.4, UF[0] - 0.24], [UF[1] + 0.13, UF[1] + 0.29]] as [number, number][])
        fbox(timber, F, s - 0.75, s + 0.75, z0, z1, 0, T, 'k')
      // braces in the end panels
      for (const [p, g] of [[s0 + 0.24, 1], [s1 - 0.24, -1]] as [number, number][]) {
        for (const [z0, z1] of [[FLOOR, BAND[0]], [BAND[1], COR[0]]] as [number, number][]) brace(timber, F, p, p + g * 0.9, z0, z1, T)
      }
    }
  }
  frame(FBS, 0, FBS.L, BACK_BAYS.map((x: number) => XE - x).sort((a: number, b: number) => a - b))
  frame(FBW, 0, FBW.L, BACKW_BAYS.map((s1: number) => s1 - sQ).filter((s: number) => s > 0.8 && s < FBW.L - 0.8))
  mark('courtyard')

  // ---- High: the street fronts' framing as faint relief, downpipes ------------------
  if (detail) {
    const relief = (F: Face, s0: number, s1: number, bays: number[], d0 = 0) => {
      const R = 0.035
      const posts = [s0 + 0.1, s1 - 0.1]
      for (let i = 0; i < bays.length - 1; i++) posts.push((bays[i] + bays[i + 1]) / 2)
      for (const p of posts) {
        fbox(wall, F, p - 0.1, p + 0.1, FLOOR, BAND[0], d0, d0 + R, 'kbt')
        fbox(wall, F, p - 0.1, p + 0.1, BAND[1], COR[0], d0, d0 + R, 'kbt')
      }
      for (const z of [GF[0] - 0.32, GF[1] + 0.12, UF[0] - 0.32, UF[1] + 0.12]) fbox(wall, F, s0, s1, z, z + 0.16, d0, d0 + R, 'k')
      for (const [p, g] of [[s0 + 0.2, 1], [s1 - 0.2, -1]] as [number, number][])
        for (const [z0, z1] of [[GF[1] + 0.28, BAND[0]], [UF[1] + 0.28, COR[0]], [FLOOR, GF[0] - 0.32], [BAND[1], UF[0] - 0.32]] as [number, number][])
          if (z1 - z0 > 0.3) brace(wall, F, p, p + g * 0.6, z0, z1, R, d0)
    }
    const fr = FRONT_BAYS.map(sx)
    relief(FS, 0, sx(R1.x0), fr.filter((s: number) => s < sx(R1.x0)))
    relief(FS, sx(R1.x1), sx(R2.x0), fr.filter((s: number) => s > sx(R1.x1) && s < sx(R2.x0)))
    relief(FS, sx(R2.x1), FS.L, fr.filter((s: number) => s > sx(R2.x1)))
    relief(FS, sx(R1.x0), sx(R1.x1), R1.top.map(sx), 0.15)
    relief(FS, sx(R2.x0), sx(R2.x1), R2.top.map(sx), 0.15)
    const ws = WEST_UP.map(sw).sort((a: number, b: number) => a - b)
    relief(FW, sw(RW.s0), FW.L, ws.filter((s: number) => s > sw(RW.s0)))
    relief(FW, sw(RW.s1), sw(RW.s0), ws.filter((s: number) => s > sw(RW.s1) && s < sw(RW.s0)), 0.15)
    // the north stretch: only above the passage's storey on the arch bays
    {
      const R = 0.035, nb = ws.filter((s: number) => s < sw(RW.s1))
      for (let i = 0; i < nb.length - 1; i++) fbox(wall, FW, (nb[i] + nb[i + 1]) / 2 - 0.1, (nb[i] + nb[i + 1]) / 2 + 0.1, BAND[1], COR[0], 0, R, 'kbt')
      for (const z of [UF[0] - 0.32, UF[1] + 0.12]) fbox(wall, FW, 0, sw(RW.s1), z, z + 0.16, 0, R, 'k')
    }
    // downpipes at the risalits and the ends
    const pipe = (F: Face, s: number, d0 = 0) => K.cyl(grey, ...fp(F, s, d0 + 0.14), 0.07, 0.07, 0.0, COR[0], 6)
    for (const x of [R1.x0 - 0.15, R1.x1 + 0.15, R2.x0 - 0.15, R2.x1 + 0.15, XE - 0.2]) pipe(FS, sx(x))
    for (const s1 of [RW.s0 - 0.15, RW.s1 + 0.15, LW - 0.15]) pipe(FW, sw(s1))
  }
  // ---- High: ridge and hip tiles, gutters ------------------------------------------
  if (detail) {
    const zE = EW - OV * kS, zEw = EW - OV * kW
    const J: XY = wp(sAtY(yr, 4.8), 4.8), xr = XE - (RIDGE - EW) / kS
    const cap = (a: V3, b: V3) => K.limb(roof, [a[0], a[1], a[2] + 0.06], [b[0], b[1], b[2] + 0.06], 0.13, 0.13, 4)
    cap([J[0], J[1], RIDGE], [xr, yr, RIDGE])
    cap([J[0], J[1], RIDGE], [...wp(LW - 0.06, 4.8), RIDGE] as V3)
    cap([xr, yr, RIDGE], [xEE, ySE, zE])
    cap([xr, yr, RIDGE], [xEE, yBE, zE])
    const oc = onWestEave(ySE)
    cap([J[0], J[1], RIDGE], [oc[0], oc[1], zE])
    const gut = (a: XY, b: XY, z: number) => K.limb(grey, [a[0], a[1], z - 0.12], [b[0], b[1], z - 0.12], 0.1, 0.1, 6)
    gut(oc, [R1.x0, ySE], zE); gut([R1.x1, ySE], [R2.x0, ySE], zE); gut([R2.x1, ySE], [xEE, ySE], zE)
    gut([xEE, ySE], [xEE, yBE], zE)
    const qb = wp(sAtY(yBE, dBE), dBE)
    gut([xEE, yBE], qb, zE)
    gut(qb, wp(SJ, dBE), EW - OV * kB)
    gut(oc, wp(RW.s0, -OV), zEw); gut(wp(RW.s1, -OV), wp(LW - 0.06, -OV), zEw)
  }
  mark('relief')

  // the map sets z = 0 0.3 m under the lowest ground: lift everything but the wall feet
  for (const p of [wall, roof, win, grey, brick, timber]) for (let i = 1; i < p.pos.length; i += 3) if (p.pos[i] > 1e-6) p.pos[i] += SINK
  return { wall, roof, win, grey, brick, timber }

  // ---- helpers that need the parts ------------------------------------------------
  /** A slab along a line in a face's (s, h) plane: top edge p0-p1, `thick` below it, from d0 to d1. */
  function slab(part: Part, F: Face, p0: XY, p1: XY, thick: number, d0: number, d1: number) {
    const q = [p0, p1, [p1[0], p1[1] - thick], [p0[0], p0[1] - thick]] as XY[]
    const P = (p: XY, d: number) => F.P(p[0], p[1], d)
    const L = Math.hypot(p1[0] - p0[0], p1[1] - p0[1]), u: XY = [(p1[0] - p0[0]) / L, (p1[1] - p0[1]) / L]
    const up: V3 = [-u[1] * F.t[0], -u[1] * F.t[1], u[0]]
    const sgn = p1[0] > p0[0] ? 1 : -1
    poly(part, q.map((p: XY) => P(p, d1)), F.N)
    poly(part, q.map((p: XY) => P(p, d0)), [-F.N[0], -F.N[1], 0])
    poly(part, [P(q[0], d0), P(q[1], d0), P(q[1], d1), P(q[0], d1)], [up[0] * sgn, up[1] * sgn, up[2] * sgn])
    poly(part, [P(q[3], d0), P(q[2], d0), P(q[2], d1), P(q[3], d1)], [-up[0] * sgn, -up[1] * sgn, -up[2] * sgn])
    poly(part, [P(q[0], d0), P(q[3], d0), P(q[3], d1), P(q[0], d1)], [-u[0] * F.t[0], -u[0] * F.t[1], -u[1]])
  }
  /** A diagonal brace strip from (s0, z0) to (s1, z1), 0.18 wide, R proud of d0. */
  function brace(part: Part, F: Face, s0: number, s1: number, z0: number, z1: number, R: number, d0 = 0) {
    const g = s1 > s0 ? 1 : -1, w = 0.2
    fpoly(part, F, [[s0, z0], [s0 + g * w, z0], [s1, z1], [s1 - g * w, z1]], d0 + R)
  }
}

/** A flat segmental arch from (s0, spring) to (s1, spring) through (mid, top): points left to right. */
function segArc(s0: number, s1: number, spring: number, top: number, n: number): XY[] {
  const c = segCentre(s0, s1, spring, top), r = top - c, m = (s0 + s1) / 2
  const a0 = Math.atan2(spring - c, s0 - m), a1 = Math.atan2(spring - c, s1 - m)
  return Array.from({ length: n + 1 }, (_: unknown, i: number): XY => {
    const a = a0 + ((a1 - a0) * i) / n
    return [m + r * Math.cos(a), c + r * Math.sin(a)]
  })
}
function segCentre(s0: number, s1: number, spring: number, top: number) {
  const h = top - spring, w = (s1 - s0) / 2
  return top - (w * w + h * h) / (2 * h)
}

if (import.meta.main) {
  const WALL = finish('render-cream', 0xeadcc4)
  const TILE = finish('tile-red', 0xb5704f)
  const GREY = finish('paint-grey-blue', 0x8d9ba7)
  const BRICK = finish('brick-red', 0xa96f5a)
  const TIMBER = finish('timber-dark', 0x5c4b40)
  for (const detail of [false, true]) {
    const m = buildAltesPalais(detail)
    writeModel(`models/schwerin-altes-palais${detail ? '.detail' : ''}.glb`, 'schwerin-altes-palais', [
      { part: m.wall, material: WALL },
      { part: m.roof, material: TILE },
      { part: m.win, material: PALETTE.window },
      { part: m.grey, material: GREY },
      { part: m.brick, material: BRICK },
      { part: m.timber, material: TIMBER },
    ])
  }
}
