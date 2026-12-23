/**
 * Universität Hamburg, Hauptgebäude (the Vorlesungsgebäude), Edmund-Siemers-
 * Allee 1, Hamburg-Rotherbaum: the lecture building of 1909-11 by Hermann
 * Distel and August Grubitz, a gift of Edmund Siemers, the university's main
 * building since 1919. Neo-baroque, in a dark grey rough render (Rauputz)
 * with pale sandstone dressings and red tile roofs, round a domed rotunda.
 * Original procedural geometry, CC0-1.0.
 *
 * bun generators/hamburg-uni-hauptgebaeude.ts
 * Writes models/hamburg-uni-hauptgebaeude.glb (Low) and
 * models/hamburg-uni-hauptgebaeude.detail.glb (High).
 *
 * Model frame: x, y, z metres, z up, turned to the catalog bearing 40.9 (the
 * outline's long edges), so +y points north-east, from the front on the
 * Edmund-Siemers-Allee (y = -37.7, the colonnade's bulge) to the rear on the
 * park (y = 35.5), and +x points south-east. Origin = the area centroid of
 * way/136712408: 9.9883885 E, 53.5630248 N. The plan is symmetric about
 * x = 0 (OSM's halves differ by up to 0.4 m; averaged).
 *
 * One building. way/136712408 (building=university, "Universität Hamburg -
 * Hauptgebäude") with its building:parts. The two Flügelbauten (ESA West
 * way/19413060, 1996-98, and ESA Ost way/19413031, 1999-2002, by Folker
 * Schneehage) are separate outlines standing 8.6-9.4 m off the main building
 * (x = +-42 against +-33 here) across open paths, with no bridge or canopy in
 * the 2024 orthophoto; Wikipedia calls them structurally separate. So they
 * are not in this model and not in `replaces` (one building per model); each
 * would be its own model.
 *
 * What makes it the Hauptgebäude, and how each is drawn
 * 1. The dome: a pale verdigris copper dome with ribs, on a tall round drum
 *    with four rows of windows in threes over the link's roof, a balustraded
 *    gallery, a set-back upper drum with round-headed windows in threes,
 *    cornice and attic band. The gallery is not a full circle: the centre
 *    block's roofs rise 3.6 m over the walk and run up to the upper drum,
 *    front and rear, so it is two walks, east and west, whose balustrades die
 *    into the tiles about 3.5 m either side of each ridge (the 2024 DOP shows
 *    the pale ring broken there; all three aerials show the parapet's ends
 *    against the roof). A lead-covered hatch on the rear roof's east slope
 *    leads out to it.
 * 2. The front on the Edmund-Siemers-Allee: the colonnade of paired sandstone
 *    columns along the whole front, swinging out round the entrance pavilion,
 *    with a balustraded terrace on top; the pavilion's curved front of four
 *    pairs of giant Ionic columns and three round-headed windows, statue
 *    niches, a curved cornice, and its round tile roof with a copper lantern.
 * 3. Dark grey render against pale sandstone (cornices, window surrounds,
 *    columns), and red tile hipped roofs with eyebrow dormers.
 * 4. The four corner pavilions with a red tile-hung attic storey (three
 *    windows a face) under hipped roofs.
 * 5. The rear centre block: three axes of lights in pairs and threes with
 *    pale relief panels between the storeys, a cornice, and an attic storey
 *    with a broken pediment round its middle window under the unbroken eave of
 *    the hip; a chimney; the lower side wings, the red tile pent band of the
 *    rear wings.
 * 6. The front steps: four risers along the whole colonnade, broken by a dark
 *    pedestal block under every column pair, with a slightly raised flight and two
 *    handrails before the middle door.
 *
 * Sources
 * - OSM, (c) OpenStreetMap contributors, ODbL: way/136712408 and its parts
 *   238703875 (colonnade, height 5), 238703876 (drum, 16), 238703878 (centre
 *   block, 18, hipped, roof 6), 362901419 (dome, 27, roof 8, copper),
 *   50680279 (flat link, 5), 50680282 and 50680284 (side wings, 8, gabled),
 *   809158886 and 809158887 (front and rear wings, 12, gabled), 809158888 to
 *   809158891 (corner pavilions, 12, hipped). Plan from these; heights
 *   checked against photos (several OSM heights are low, see below).
 * - LGV Hamburg orthophoto 2024 (DOP 20 cm and 6 cm, "DOP Zeitreihe
 *   belaubt"), Freie und Hansestadt Hamburg, LGV, Datenlizenz Deutschland
 *   Namensnennung 2.0 (dl-de/by-2-0),
 *   https://geodienste.hamburg.de/wms_dop_zeitreihe_belaubt: roof plan, the
 *   four light courts, the flat link roofs, the colonnade's S-curve, the
 *   pavilion lantern at (-0.5, -22.2) (put on the axis), dome colour
 *   (#849794-#aebfba, pale verdigris, 2024), roof tile colour.
 * - LoD2-DE Hamburg (LGV, dl-de/by-2-0), numbers only: the building
 *   ("Universität", 4 storeys) stands on 8.8 m and its top is 29.8 m: the
 *   centre block's ridge (the dome is not in it).
 * - DGM1 (LGV, WMS HH_WMS_DGM1, GetFeatureInfo, dl-de/by-2-0): the plaza
 *   10.6-10.8 m, beside the front pavilions 10.0, beside the side wings
 *   9.15, the park at the rear 8.65-8.8.
 * - Map terrain: Mapterhorn z15 via tools/terrain.ts: a hump of up to 6 m
 *   over the building (a surface model), and about 3 m more ground in front
 *   than behind (see Ground).
 * - Published: https://de.wikipedia.org/wiki/Hauptgeb%C3%A4ude_der_Universit%C3%A4t_Hamburg
 *   (Distel & Grubitz, competition 1907/08, built 1909-11, Rauputz facade,
 *   the wings 1996-98 and 1999-2002 by Folker Schneehage, separate).
 * - Photos (Wikimedia Commons), opened and compared:
 *   "Uni Hamburg Edmund-Siemers-Allee 1 Hauptgebäude", Pauli-Pirat, CC BY-SA 4.0 (front, frontal)
 *     https://commons.wikimedia.org/wiki/File:Uni_Hamburg_Edmund-Siemers-Allee_1_Hauptgeb%C3%A4ude.jpg
 *   "Universität Hamburg Hauptgebäude Edmund-Siemers-Allee 1 in Rotherbaum (1)-(3)", Pauli-Pirat, CC BY-SA 4.0 (rear, from the park)
 *     https://commons.wikimedia.org/wiki/File:Universit%C3%A4t_Hamburg_Hauptgeb%C3%A4ude_Edmund-Siemers-Allee_1_in_Rotherbaum_(1).jpg
 *     https://commons.wikimedia.org/wiki/File:Universit%C3%A4t_Hamburg_Hauptgeb%C3%A4ude_Edmund-Siemers-Allee_1_in_Rotherbaum_(2).jpg
 *     https://commons.wikimedia.org/wiki/File:Universit%C3%A4t_Hamburg_Hauptgeb%C3%A4ude_Edmund-Siemers-Allee_1_in_Rotherbaum_(3).jpg
 *   "Universität Hamburg", Jean11, CC BY-SA 3.0 de (aerial from the south-east)
 *     https://commons.wikimedia.org/wiki/File:Universit%C3%A4t_Hamburg.jpg
 *   "2013-06-08 Projekt Heißluftballon DSCF0778" and "DSCF0784", Martina Nolte, CC BY-SA 3.0 de (aerials)
 *     https://commons.wikimedia.org/wiki/File:2013-06-08_Projekt_Hei%C3%9Fluftballon_DSCF0778.jpg
 *     https://commons.wikimedia.org/wiki/File:2013-06-08_Projekt_Hei%C3%9Fluftballon_DSCF0784.jpg
 *   "Vorlesungsgebäude der Uni - panoramio" and "Vorlesungsgebäude(hinten) - panoramio", hh oldman, CC BY 3.0 (front; rear and north-west side)
 *     https://commons.wikimedia.org/wiki/File:Vorlesungsgeb%C3%A4ude_der_Uni_-_panoramio.jpg
 *     https://commons.wikimedia.org/wiki/File:Vorlesungsgeb%C3%A4ude(hinten)_-_panoramio.jpg
 *   "Universität Hamburg MHaverkamp 2023 20230306 145108", MichaelHaverkamp, CC BY-SA 4.0 (front, oblique, lantern)
 *     https://commons.wikimedia.org/wiki/File:Universit%C3%A4t_Hamburg_MHaverkamp_2023_20230306_145108.jpg
 *   "Vorlesungsgebäude am Hamburger Dammtorbahnhof", Minderbinder, CC BY-SA 4.0 (front pavilion)
 *     https://commons.wikimedia.org/wiki/File:Vorlesungsgeb%C3%A4ude_am_Hamburger_Dammtorbahnhof.jpg
 *   "Hamburg uniwersytet glowny gmach", Andrzej Otrębski, CC BY-SA 4.0 (front, oblique)
 *     https://commons.wikimedia.org/wiki/File:Hamburg_uniwersytet_glowny_gmach.jpg
 *   "Universität Hamburg - Edifici principal (36673950790)", Teresa Grau Ros, CC BY-SA 2.0 (rear)
 *     https://commons.wikimedia.org/wiki/File:Universit%C3%A4t_Hamburg_-_Edifici_principal_(36673950790).jpg
 *   "Hamburg - Universität 1201", Phyrexian, CC BY-SA 4.0 (a court and roofs)
 *     https://commons.wikimedia.org/wiki/File:Hamburg_-_Universit%C3%A4t_1201.JPG
 *
 * Measured / published / estimated
 * - Plan: OSM, in this frame: corner pavilions x +-22.7..33.1, y -32.7..-16.3
 *   (front) and x +-22.6..32.8, y 18.1..33.75 (rear); front wing y -30..-19.9,
 *   rear wing y 23.55..33.75, side wings x +-22.7..32.35 (OSM 22.65; closed up to the pavilions); centre block
 *   x +-8.65 from the pavilion's curved front (an arc of radius 10.47 about
 *   (0, -24.03)) to y = 35.5; drum radius 12.9 and dome radius 10.6 about
 *   (0, 0.75) (dome copper 10.2, upper drum 10.6 in the DOP); flat link y -7.1..8.8; the colonnade's outer line from OSM's
 *   curve (bulge to y = -37.7), 2.6 m deep along the wings.
 * - Heights, above the front plaza. Ridge of the centre block 19.0: LoD2 and
 *   DGM1 (29.8 - 10.75). Front: hh oldman's frontal photo is a cylindrical
 *   panorama (the colonnade's and pavilions' OSM positions fit one angular
 *   scale and a camera 25 m off the colonnade to 1 %); read with that camera
 *   it gives the colonnade's entablature 4.1-5.3 (OSM height 5), its
 *   balustrade 5.9, the corner pavilions' ledge 6.9 and attic eave 9.25, the
 *   wings' eave 9.2 and the centre block's eave 12.6-12.8. Drum and dome: a
 *   joint camera fit of the three aerials (balloon DSCF0778 and DSCF0784,
 *   Jean11; OSM plan points, the limbs of the round parts, that eave, the
 *   attic eaves) gives the gallery 15.4-16.7 (OSM 16), the main cornice 18.9,
 *   the dome's foot 20.5, its top 28.0-28.4 (OSM 27) and, as a check, the
 *   ridge at 18.0-18.8. The rear front is scaled from "Vorlesungsgebäude
 *   (hinten)" by the pavilion's width. Side wings (one storey on a basement,
 *   ridge at the attic's eave) from "Hamburg - Universität 1201" and the
 *   aerials. Lantern to 24.6.
 * - Position: OSM's outline and dome lie on the eaves and the dome of the 2024
 *   orthophoto within about 0.3 m, bearing included.
 * - Ground: the site falls 2 m from the plaza on the Edmund-Siemers-Allee to
 *   the park at the rear (DGM1), where a basement storey with small windows
 *   shows. The map's terrain is wrong here: it keeps a hump of the building,
 *   up to 9 m over the real ground, that lies over the front's north-west
 *   half. Over y = 0 the drawn ground stands at 3.8-3.9 m at the north-west
 *   end of the front steps, 3.1 m at the middle, 2.2 m at the south-east end,
 *   4.3 m beside the north-west pavilion and 0-1.5 m behind and south-east.
 *   So the plaza is built LIFT = 4.2 m over y = 0 (it was 3.0, which buried
 *   half the front steps and some basement windows). The four real risers all
 *   show, and the same steps run on down until they meet the drawn ground:
 *   about 2 more at the north-west end, 7 in the middle, 12 in the
 *   south-east. Walls run plain to y = 0. The side wings' small basement
 *   windows are not drawn, on either side. elevation 0.
 * - Bays and openings from the photos: colonnade pairs at x = +-2.8, +-7.2 on
 *   the curve and +-12.0, +-15.6, +-19.2 on the straight runs; the pavilion's
 *   giant pairs at x = +-2.6, +-6.6 and windows at 0, +-4.6; drum 16 bays;
 *   wings five bays a side; side wings eight bays.
 * - Colours from daylight photos, pulled to the palette's lightness: render
 *   #7d7f7c (sampled #8f8e89 sunlit, #4b4c4a shaded), sandstone #e3dccb
 *   (#e1dac9), tile #ad6854 (#a06a58-#b56a57), dome copper #8fa89e (DOP 2024
 *   #849794-#aebfba; the 2013 aerials #95aa9e).
 * - Doubts: heights other than the main ridge are photo-scaled (+-0.6 m); the courts' inner walls and the drum's foot are
 *   seen only from the air; no night photo was found, so the night lighting
 *   (front pavilion and colonnade floodlit, windows lit) is a guess.
 */
import { Part, writeGlb, type MaterialSpec, type V3 } from './mesh'
import { PALETTE, finish } from './palette'

type XY = [number, number]

// ===== Heights ===============================================================
const COL_E0 = 4.2, COL_T = 5.2, COL_B = 6.1 // colonnade entablature, terrace, balustrade top
const W_EAV = 9.2, W_RID = 12.1 // front and rear wings
const S_EAV = 5.8, S_RID = 8.6 // side wings
const P_COR = 6.5, P_ATT = 9.3, P_TOP = 12.3 // corner pavilions
const C_EAV = 12.6, C_RID = 19.0 // centre block
const D_GAL = 15.7, D_UP = 19.0, D_COR = 20.6, D_TOP = 28.4 // drum: gallery floor, main cornice, dome's foot; dome top
const RAIL = D_GAL + 1.05 // gallery balustrade
const LINK = 4.3 // flat link
const FLOOR = 0.6 // colonnade floor
/** The front plaza stands this far over y = 0 (see "Ground"); every height here is from the plaza. */
const LIFT = 4.2
const FOOT = -LIFT // y = 0, where walls, steps and pedestals end
const GROUND = -3 // the rear plinth and basement windows are set out from here
const RISER = 0.16, TREAD = 0.34 // the front steps: four real risers to the plaza, then on down to the drawn ground

// ===== Plan ==================================================================
const CW = 8.65 // centre block half width
const ARC_C: XY = [0, -24.03], ARC_R = 10.47 // pavilion front
const DC: XY = [0, 0.75], DR = 12.9, UR = 10.6, DOME_R = 10.2
const FW = { x: 22.7, y0: -30, y1: -19.9 }, RW = { x: 22.6, y0: 23.55, y1: 33.75 }
const SW = { x0: 22.7, x1: 32.35, y0: -16.3, y1: 18.1 }
const PF = { x0: 22.7, x1: 33.1, y0: -32.7, y1: -16.3 }, PR = { x0: 22.6, x1: 32.8, y0: 18.1, y1: 33.75 }
const C_BACK = 35.5
const AP_F = -27.4, AP_R = 29.7 // the centre block's ridge ends (front cone, rear hip)
const LK = { x: 22.7, y0: -7.1, y1: 8.8 }
// the colonnade's outer line, right half, from OSM's curve (both halves averaged)
const COL_HALF: XY[] = [[0, -37.72], [1.6, -37.62], [3.5, -37.25], [5.15, -36.66], [6.4, -35.95], [7.4, -35.4], [8.85, -34.25], [10.1, -33.2], [11.25, -32.72], [12.1, -32.6], [22.7, -32.6]]
const PAIRS = [-19.2, -15.6, -12.0, -7.2, -2.8, 2.8, 7.2, 12.0, 15.6, 19.2] // the paired columns, by x
const STEPS = 16 // down to the lowest ground drawn in front, at the south-east end
const COL_OUT: XY[] = [...COL_HALF.slice(1).reverse().map(([x, y]): XY => [-x, y]), ...COL_HALF]

// ===== Geometry helpers ======================================================
const crossP = (o: XY, a: XY, b: XY) => (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0])
const area = (r: XY[]) => r.reduce((s, p, i) => { const q = r[(i + 1) % r.length]; return s + p[0] * q[1] - q[0] * p[1] }, 0) / 2
const orient = (r: XY[], ccw: boolean) => ((area(r) > 0) === ccw ? r : [...r].reverse())
/** Ear clipping of a simple ring. */
function triangulate(outer: XY[]): XY[][] {
  const ring = orient(outer, true).slice()
  const idx = ring.map((_, i) => i), tris: XY[][] = []
  const inTri = (p: XY, a: XY, b: XY, c: XY) => crossP(a, b, p) > 1e-9 && crossP(b, c, p) > 1e-9 && crossP(c, a, p) > 1e-9
  let guard = 0
  while (idx.length > 3 && guard++ < 20000) {
    let cut = false
    for (let k = 0; k < idx.length; k++) {
      const a = ring[idx[(k + idx.length - 1) % idx.length]], b = ring[idx[k]], c = ring[idx[(k + 1) % idx.length]]
      if (crossP(a, b, c) <= 1e-9) continue
      let empty = true
      for (const m of idx) {
        const p = ring[m]
        if (p === a || p === b || p === c) continue
        if (inTri(p, a, b, c)) { empty = false; break }
      }
      if (!empty) continue
      tris.push([a, b, c]); idx.splice(k, 1); cut = true; break
    }
    if (!cut) break
  }
  if (idx.length === 3) tris.push(idx.map((i) => ring[i]))
  return tris
}
/** Each edge i of a ccw ring moved out by o[i] (negative = in), mitred. */
function offsetE(ring: XY[], o: number[]): XY[] {
  const n = ring.length
  const offs = ring.map((a, i) => {
    const b = ring[(i + 1) % n], l = Math.hypot(b[0] - a[0], b[1] - a[1]), nn: XY = [(b[1] - a[1]) / l, -(b[0] - a[0]) / l]
    return [[a[0] + nn[0] * o[i], a[1] + nn[1] * o[i]], [b[0] + nn[0] * o[i], b[1] + nn[1] * o[i]]] as [XY, XY]
  })
  return offs.map((e, i) => {
    const f = offs[(i + n - 1) % n]
    const [p1, p2] = f, [p3, p4] = e
    const d = (p1[0] - p2[0]) * (p3[1] - p4[1]) - (p1[1] - p2[1]) * (p3[0] - p4[0])
    if (Math.abs(d) < 1e-9) return p3
    const tt = ((p1[0] - p3[0]) * (p3[1] - p4[1]) - (p1[1] - p3[1]) * (p3[0] - p4[0])) / d
    return [p1[0] + tt * (p2[0] - p1[0]), p1[1] + tt * (p2[1] - p1[1])] as XY
  })
}
const offset = (ring: XY[], o: number) => offsetE(ring, ring.map(() => o))
/** A convex polygon, wound to face `out`; degenerate triangles dropped. */
function poly(part: Part, q: V3[], out: V3) {
  let n: V3 = [0, 0, 0]
  q.forEach((a, i) => {
    const b = q[(i + 1) % q.length]
    n = [n[0] + (a[1] - b[1]) * (a[2] + b[2]), n[1] + (a[2] - b[2]) * (a[0] + b[0]), n[2] + (a[0] - b[0]) * (a[1] + b[1])]
  })
  const pts = n[0] * out[0] + n[1] * out[1] + n[2] * out[2] < 0 ? [...q].reverse() : q
  for (let i = 1; i < pts.length - 1; i++) {
    const [a, b, c] = [pts[0], pts[i], pts[i + 1]]
    const cr = [(b[1] - a[1]) * (c[2] - a[2]) - (b[2] - a[2]) * (c[1] - a[1]), (b[2] - a[2]) * (c[0] - a[0]) - (b[0] - a[0]) * (c[2] - a[2]), (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0])]
    if (Math.hypot(cr[0], cr[1], cr[2]) > 1e-6) part.tri(a, b, c)
  }
}
/** A flat cap over a simple ring. */
function cap(part: Part, ring: XY[], z: number, up = true) {
  for (const t of triangulate(ring)) poly(part, t.map(([x, y]): V3 => [x, y, z]), [0, 0, up ? 1 : -1])
}
/** Walls along a ring (ccw) from z0 to z1, facing out. */
function walls(part: Part, ring: XY[], z0: number, z1: number, skip: (i: number) => boolean = () => false) {
  ring.forEach((a, i) => {
    if (skip(i)) return
    const b = ring[(i + 1) % ring.length]
    poly(part, [[a[0], a[1], z0], [b[0], b[1], z0], [b[0], b[1], z1], [a[0], a[1], z1]], [b[1] - a[1], a[0] - b[0], 0])
  })
}
/** A closed prism over a ring. */
function prism(part: Part, ring0: XY[], z0: number, z1: number, o: { top?: Part | null; bottom?: Part | null; skip?: (i: number) => boolean } = {}) {
  const ring = orient(ring0, true)
  walls(part, ring, z0, z1, o.skip)
  const top = o.top === undefined ? part : o.top
  if (top) cap(top, ring, z1, true)
  if (o.bottom) cap(o.bottom, ring, z0, false)
}
/** A band round a ring, from offset o0 to o1 out of it, z0 to z1. */
function band(part: Part, ring0: XY[], o0: number, o1: number, z0: number, z1: number, skip: (i: number) => boolean = () => false, bottom = true) {
  const ring = orient(ring0, true), A = offset(ring, o0), B = offset(ring, o1), n = ring.length
  for (let i = 0; i < n; i++) {
    if (skip(i)) continue
    const j = (i + 1) % n, a = ring[i], b = ring[j], out: V3 = [b[1] - a[1], a[0] - b[0], 0]
    poly(part, [[B[i][0], B[i][1], z0], [B[j][0], B[j][1], z0], [B[j][0], B[j][1], z1], [B[i][0], B[i][1], z1]], out)
    poly(part, [[A[i][0], A[i][1], z1], [A[j][0], A[j][1], z1], [B[j][0], B[j][1], z1], [B[i][0], B[i][1], z1]], [0, 0, 1])
    if (bottom) poly(part, [[A[i][0], A[i][1], z0], [A[j][0], A[j][1], z0], [B[j][0], B[j][1], z0], [B[i][0], B[i][1], z0]], [0, 0, -1])
  }
}
/** A band along an open polyline (out = right of travel): front at o1, back at o0, top, bottom, end caps. */
function strip(part: Part, pts: XY[], o0: number, o1: number, z0: number, z1: number, opts: { top?: Part | null; bottom?: boolean; back?: boolean; ends?: boolean } = {}) {
  const n = pts.length
  const nrm = (i: number): XY => { const a = pts[i], b = pts[i + 1], l = Math.hypot(b[0] - a[0], b[1] - a[1]); return [(b[1] - a[1]) / l, -(b[0] - a[0]) / l] }
  const off = (o: number) => pts.map((p, i): XY => {
    if (i === 0) { const m = nrm(0); return [p[0] + m[0] * o, p[1] + m[1] * o] }
    if (i === n - 1) { const m = nrm(n - 2); return [p[0] + m[0] * o, p[1] + m[1] * o] }
    const m0 = nrm(i - 1), m1 = nrm(i), mx = m0[0] + m1[0], my = m0[1] + m1[1], k = (1 + m0[0] * m1[0] + m0[1] * m1[1]) || 1
    return [p[0] + (mx / k) * o, p[1] + (my / k) * o]
  })
  const A = off(o0), B = off(o1)
  for (let i = 0; i < n - 1; i++) {
    const m = nrm(i), out: V3 = [m[0], m[1], 0]
    poly(part, [[B[i][0], B[i][1], z0], [B[i + 1][0], B[i + 1][1], z0], [B[i + 1][0], B[i + 1][1], z1], [B[i][0], B[i][1], z1]], out)
    if (opts.back) poly(part, [[A[i][0], A[i][1], z0], [A[i + 1][0], A[i + 1][1], z0], [A[i + 1][0], A[i + 1][1], z1], [A[i][0], A[i][1], z1]], [-m[0], -m[1], 0])
    const tp = opts.top === undefined ? part : opts.top
    if (tp) poly(tp, [[A[i][0], A[i][1], z1], [A[i + 1][0], A[i + 1][1], z1], [B[i + 1][0], B[i + 1][1], z1], [B[i][0], B[i][1], z1]], [0, 0, 1])
    if (opts.bottom !== false) poly(part, [[A[i][0], A[i][1], z0], [A[i + 1][0], A[i + 1][1], z0], [B[i + 1][0], B[i + 1][1], z0], [B[i][0], B[i][1], z0]], [0, 0, -1])
  }
  if (opts.ends !== false) for (const [i, j] of [[0, 1], [n - 1, n - 2]]) {
    const d: V3 = [pts[i][0] - pts[j][0], pts[i][1] - pts[j][1], 0]
    poly(part, [[A[i][0], A[i][1], z0], [B[i][0], B[i][1], z0], [B[i][0], B[i][1], z1], [A[i][0], A[i][1], z1]], d)
  }
}
const rect = (x0: number, x1: number, y0: number, y1: number): XY[] => [[x0, y0], [x1, y0], [x1, y1], [x0, y1]]
/**
 * A pitched roof over a ccw ring: each edge with hip[i] = true slopes in at
 * `slope` (rise per metre) until the ring has shrunk by `inset`; edges with
 * hip[i] = false stay vertical (gables, in `gable`). A positive `flat` caps
 * the top ring. `clampX` keeps the top ring within +-(halfW - inset).
 */
function pitched(roof: Part, gable: Part | null, ring: XY[], hip: boolean[], z0: number, inset: number, slope: number, o: { flat?: Part | null; clampX?: number; eave?: number } = {}) {
  const n = ring.length
  const base = o.eave ? offsetE(ring, hip.map((h) => (h ? o.eave! : 0))) : ring
  let top = offsetE(ring, hip.map((h) => (h ? -inset : 0)))
  if (o.clampX !== undefined) { const m = Math.max(0, o.clampX - inset); top = top.map(([x, y]): XY => [Math.max(-m, Math.min(m, x)), y]) }
  const z1 = z0 + inset * slope, zb = z0 - (o.eave ?? 0) * slope
  for (let i = 0; i < n; i++) {
    const j = (i + 1) % n, a = base[i], b = base[j], A = top[i], B = top[j]
    const q: V3[] = [[a[0], a[1], hip[i] ? zb : z0], [b[0], b[1], hip[i] ? zb : z0], [B[0], B[1], z1], [A[0], A[1], z1]]
    const e = ring[i], f = ring[j], out: V3 = [f[1] - e[1], e[0] - f[0], 0]
    if (hip[i]) {
      // two triangles, each wound to face up and out, so a warped quad never shows its back
      const l = Math.hypot(out[0], out[1]), up: V3 = [out[0] / l, out[1] / l, 1 / slope]
      poly(roof, [q[0], q[1], q[2]], up)
      poly(roof, [q[0], q[2], q[3]], up)
    }
    else if (gable) {
      // a gable: the triangle/trapezoid between the base edge and the top ring
      const g: V3[] = [[ring[i][0], ring[i][1], z0], [ring[j][0], ring[j][1], z0], [B[0], B[1], z1], [A[0], A[1], z1]]
      poly(gable, g, out)
    }
  }
  if (o.eave) {
    // the eave's underside, so the overhang is closed
    for (let i = 0; i < n; i++) {
      if (!hip[i]) continue
      const j = (i + 1) % n
      poly(roof, [[ring[i][0], ring[i][1], z0], [ring[j][0], ring[j][1], z0], [base[j][0], base[j][1], zb], [base[i][0], base[i][1], zb]], [0, 0, -1])
    }
  }
  if (o.flat) cap(o.flat, top, z1, true)
}
/** A vertical cylinder (or frustum) of n sides; optional caps. */
function cyl(part: Part, c: XY, r0: number, r1: number, z0: number, z1: number, n: number, topCap: Part | null = part, ph = 0, bottom: Part | null = null) {
  const ring = (r: number, z: number): V3[] => Array.from({ length: n }, (_, i) => [c[0] + r * Math.cos(ph + (2 * Math.PI * i) / n), c[1] + r * Math.sin(ph + (2 * Math.PI * i) / n), z])
  part.loft([ring(r0, z0), ring(r1, z1)])
  if (topCap && r1 > 1e-6) poly(topCap, ring(r1, z1), [0, 0, 1])
  if (bottom && r0 > 1e-6) poly(bottom, ring(r0, z0), [0, 0, -1])
}
/** A solid of revolution from a profile [[r, z], ...] bottom to top. */
function revolve(part: Part, c: XY, prof: [number, number][], n: number, ph = 0, bottom = true, cap = true) {
  const rings = prof.map(([r, z]) => Array.from({ length: n }, (_, i): V3 => [c[0] + Math.max(r, 1e-4) * Math.cos(ph + (2 * Math.PI * i) / n), c[1] + Math.max(r, 1e-4) * Math.sin(ph + (2 * Math.PI * i) / n), z]))
  for (let k = 0; k < rings.length - 1; k++) for (let i = 0; i < n; i++) {
    const j = (i + 1) % n, a = rings[k][i], b = rings[k][j], A = rings[k + 1][i], B = rings[k + 1][j]
    const th = ph + (2 * Math.PI * (i + 0.5)) / n, dz = prof[k + 1][1] - prof[k][1], dr = prof[k + 1][0] - prof[k][0]
    poly(part, [a, b, B, A], [Math.cos(th) * dz, Math.sin(th) * dz, -dr])
  }
  const top = prof[prof.length - 1]
  if (cap && top[0] > 1e-3) poly(part, rings[rings.length - 1], [0, 0, 1])
  if (bottom && prof[0][0] > 1e-3) poly(part, rings[0], [0, 0, -1])
}

/** The same, shaded round: per-vertex normals from the profile. */
function revolveSmooth(part: Part, c: XY, prof: [number, number][], n: number, ph = 0) {
  const N = prof.map((_, k) => { const a = prof[Math.max(0, k - 1)], b = prof[Math.min(prof.length - 1, k + 1)], l = Math.hypot(b[1] - a[1], a[0] - b[0]); return [(b[1] - a[1]) / l, (a[0] - b[0]) / l] })
  const P = (k: number, i: number): V3 => { const t = ph + (2 * Math.PI * i) / n; return [c[0] + prof[k][0] * Math.cos(t), c[1] + prof[k][0] * Math.sin(t), prof[k][1]] }
  const M = (k: number, i: number): V3 => { const t = ph + (2 * Math.PI * i) / n; return [N[k][0] * Math.cos(t), N[k][0] * Math.sin(t), N[k][1]] }
  for (let k = 0; k < prof.length - 1; k++) for (let i = 0; i < n; i++) {
    part.tri(P(k, i), P(k, i + 1), P(k + 1, i + 1), undefined, undefined, undefined, [M(k, i), M(k, i + 1), M(k + 1, i + 1)])
    part.tri(P(k, i), P(k + 1, i + 1), P(k + 1, i), undefined, undefined, undefined, [M(k, i), M(k + 1, i + 1), M(k + 1, i)])
  }
}

// ===== Faces =================================================================
/** A wall face from a to b (ccw ring order); s runs along it, d out of it. */
function face(a: XY, b: XY, ARC: number) {
  const Lf = Math.hypot(b[0] - a[0], b[1] - a[1]), t: XY = [(b[0] - a[0]) / Lf, (b[1] - a[1]) / Lf], o: XY = [t[1], -t[0]]
  const P = (s: number, h: number, d = 0): V3 => [a[0] + t[0] * s + o[0] * d, a[1] + t[1] * s + o[1] * d, h]
  const N: V3 = [o[0], o[1], 0]
  const quad = (part: Part, s: number, w: number, h0: number, h1: number, d = 0.06) =>
    poly(part, [P(s - w / 2, h0, d), P(s + w / 2, h0, d), P(s + w / 2, h1, d), P(s - w / 2, h1, d)], N)
  const arch = (s: number, w: number, h0: number, spring: number, d: number, n = ARC): V3[] => {
    const pts: V3[] = [P(s - w / 2, h0, d), P(s + w / 2, h0, d)]
    for (let i = 0; i <= n; i++) pts.push(P(s + (w / 2) * Math.cos((Math.PI * i) / n), spring + (w / 2) * Math.sin((Math.PI * i) / n), d))
    return pts
  }
  const arched = (part: Part, s: number, w: number, h0: number, spring: number, d = 0.06) => poly(part, arch(s, w, h0, spring, d), N)
  /** A box proud of the face from d0 to d. */
  const block = (part: Part, s: number, w: number, h0: number, h1: number, d: number, top: Part | null = part, bottom = true, d0 = 0, back = false) => {
    const [p, q] = [s - w / 2, s + w / 2]
    poly(part, [P(p, h0, d), P(q, h0, d), P(q, h1, d), P(p, h1, d)], N)
    if (back) poly(part, [P(p, h0, d0), P(q, h0, d0), P(q, h1, d0), P(p, h1, d0)], [-N[0], -N[1], 0])
    poly(part, [P(p, h0, d0), P(p, h0, d), P(p, h1, d), P(p, h1, d0)], [-t[0], -t[1], 0])
    poly(part, [P(q, h0, d0), P(q, h0, d), P(q, h1, d), P(q, h1, d0)], [t[0], t[1], 0])
    if (top) poly(top, [P(p, h1, d0), P(q, h1, d0), P(q, h1, d), P(p, h1, d)], [0, 0, 1])
    if (bottom) poly(part, [P(p, h0, d0), P(q, h0, d0), P(q, h0, d), P(p, h0, d)], [0, 0, -1])
  }
  return { a, b, L: Lf, t, o, P, N, quad, arch, arched, block }
}
type Face = ReturnType<typeof face>

/** Points of an arc about c, radius r, from angle a0 to a1 (radians, ccw), n segments. */
const arcPts = (c: XY, r: number, a0: number, a1: number, n: number): XY[] =>
  Array.from({ length: n + 1 }, (_, i) => { const a = a0 + ((a1 - a0) * i) / n; return [c[0] + r * Math.cos(a), c[1] + r * Math.sin(a)] as XY })
/** The point of a polyline (monotonic in x) at x, and its outward (right-of-travel) normal. */
function onLine(pts: XY[], x: number): { p: XY; n: XY; t: XY } {
  for (let i = 0; i < pts.length - 1; i++) {
    const a = pts[i], b = pts[i + 1]
    if (x >= a[0] - 1e-9 && x <= b[0] + 1e-9) {
      const u = (x - a[0]) / (b[0] - a[0]), l = Math.hypot(b[0] - a[0], b[1] - a[1]), t: XY = [(b[0] - a[0]) / l, (b[1] - a[1]) / l]
      return { p: [a[0] + u * (b[0] - a[0]), a[1] + u * (b[1] - a[1])], n: [t[1], -t[0]], t }
    }
  }
  throw new Error(`x ${x} off the line`)
}

// ===== The model =============================================================
function build(detail: boolean) {
  const rend = new Part(), sand = new Part(), tile = new Part(), cu = new Part(), win = new Part(), grey = new Part()
  const ARC = detail ? 8 : 5
  const F = (a: XY, b: XY) => face(a, b, ARC)
  const NC = detail ? 10 : 6 // column sides
  const ND = detail ? 48 : 24 // drum sides

  // ---- reusable pieces ------------------------------------------------------
  /** A window with a sandstone surround: flat or round-headed. */
  function window(f: Face, s: number, w: number, z0: number, z1: number, round = false, sur = 0.22, d0 = 0) {
    const spring = round ? z1 - w / 2 : z1
    if (round) {
      if (detail || sur > 0) f.arched(sand, s, w + 2 * sur, z0 - sur, spring, d0 + 0.06)
      f.arched(win, s, w, z0, spring, d0 + 0.12)
    } else {
      if (sur > 0) f.quad(sand, s, w + 2 * sur, z0 - sur, z1 + sur, d0 + 0.06)
      f.quad(win, s, w, z0, z1, sur > 0 ? d0 + 0.12 : d0 + 0.06)
    }
    if (detail && sur > 0) {
      f.block(sand, s, w + 2 * sur + 0.12, z0 - sur - 0.16, z0 - sur + 0.02, d0 + 0.22, sand, true, d0) // sill
      if (w > 1.0 && z1 - z0 > 1.6) f.quad(sand, s, 0.12, z0, spring - (round ? 0.1 : 0.05), d0 + 0.18) // mullion
      if (z1 - z0 > 2.2) f.quad(sand, s, w, spring - 0.7 - 0.06, spring - 0.7 + 0.06, d0 + 0.18) // transom
    }
  }
  /** A row of windows in bays along a face; in the low model, pairs share one surround. */
  function bays(f: Face, s0: number, s1: number, nb: number, w: number, z0: number, z1: number, round = false, court = false) {
    const step = (s1 - s0) / nb
    for (let k = 0; k < nb; k++) window(f, s0 + step * (k + 0.5), w, z0, z1, round, court && !detail ? 0 : 0.22)
  }
  /** A sandstone cornice band along a face. */
  const cornice = (f: Face, z0: number, z1: number, d: number, s0 = 0, s1 = f.L) => f.block(sand, (s0 + s1) / 2, s1 - s0, z0, z1, d, sand, true, 0)
  /** A balustrade along a face, s0 to s1, front d proud, depth w. */
  function balustrade(f: Face, s0: number, s1: number, z0: number, z1: number, d: number, w: number) {
    const s = (s0 + s1) / 2, L = s1 - s0
    if (!detail) { f.block(sand, s, L, z0, z1, d, sand, false, d - w, true); return }
    f.block(sand, s, L, z0, z0 + 0.2, d, sand, false, d - w, true)
    f.block(sand, s, L, z1 - 0.18, z1, d + 0.04, sand, true, d - w - 0.04, true)
    const n = Math.max(2, Math.round(L / 0.45))
    for (let i = 0; i < n; i++) f.block(sand, s0 + (L * (i + 0.5)) / n, 0.16, z0 + 0.2, z1 - 0.18, d - w / 2 + 0.08, null, false, d - w / 2 - 0.08, true)
  }
  /** A paired-column or single column, base and capital in the detail model. */
  function column(c: XY, r: number, z0: number, z1: number) {
    if (detail) {
      cyl(sand, c, r * 1.25, r * 1.25, z0, z0 + 0.3, 4, sand, Math.PI / 4)
      cyl(sand, c, r, r * 0.88, z0 + 0.3, z1 - 0.35, NC, null)
      cyl(sand, c, r * 1.3, r * 1.3, z1 - 0.35, z1, 4, sand, Math.PI / 4, sand)
    } else revolveSmooth(sand, c, [[r, z0], [r * 0.9, z1]], NC) // shaded round: six sides, a third of the vertices
  }
  /**
   * An eyebrow dormer (Fledermausgaube) on a roof slope: face f along the
   * eave, at s, width w of the lifted tiles: a bell-shaped brow over a
   * half-round light on a pale sill, its folds running out up the slope.
   */
  function dormer(f: Face, s: number, w: number, zEave: number, slope: number, back: number) {
    const z0 = zEave + back * slope, h = 1.05, d = -back, P = f.P, n = detail ? 10 : 4
    const apexRun = h / slope + 2.2
    const apex = P(s, z0 + apexRun * slope + 0.02, d - apexRun)
    const brow = Array.from({ length: n + 1 }, (_, i): V3 => {
      const u = -1 + (2 * i) / n
      return P(s + (u * w) / 2, z0 + h * (0.5 + 0.5 * Math.cos(Math.PI * u)) + 0.02, d)
    })
    for (let i = 0; i < n; i++) poly(tile, [brow[i], brow[i + 1], apex], [f.N[0] * 0.3, f.N[1] * 0.3, 1])
    poly(sand, brow, f.N)
    const r = w * 0.2, m = detail ? 8 : 4
    poly(win, Array.from({ length: m + 1 }, (_, i): V3 => P(s + r * Math.cos((Math.PI * i) / m), z0 + 0.1 + 0.72 * Math.sin((Math.PI * i) / m), d + 0.06)), f.N)
    if (detail) f.block(sand, s, w + 0.3, z0 - 0.12, z0 + 0.08, d + 0.16, sand, false, d - 0.25)
  }

  // ===========================================================================
  // CORNER PAVILIONS: render storeys, sandstone cornice, tile-hung attic, hipped roof.
  const pavilion = (P: { x0: number; x1: number; y0: number; y1: number }, front: boolean) => {
    for (const sg of [-1, 1]) {
      const xa = sg > 0 ? P.x0 : -P.x1, xb = sg > 0 ? P.x1 : -P.x0
      const R = rect(xa, xb, P.y0, P.y1)
      // inner face (towards the court) is hidden by the wing: skip it where the wing meets
      prism(rend, R, FOOT, P_COR, { top: null })
      const att0 = offset(R, -0.25), att1 = offset(R, -0.75)
      // tile-hung attic storey, battered
      for (let i = 0; i < 4; i++) {
        const j = (i + 1) % 4, a = att0[i], b = att0[j], A = att1[i], B = att1[j], e = R[i], f = R[j]
        const out: V3 = [f[1] - e[1], e[0] - f[0], 0.15]
        poly(tile, [[a[0], a[1], P_COR + 0.4], [b[0], b[1], P_COR + 0.4], [B[0], B[1], P_ATT], [A[0], A[1], P_ATT]], out)
      }
      band(sand, R, -0.3, 0.35, P_COR - 0.55, P_COR + 0.4) // cornice, its top running in under the attic walls
      if (!front) band(sand, R, -0.02, 0.12, GROUND + 1.0, GROUND + 1.6) // plinth over the park's ground at the rear
      // hipped roof with eaves
      const roofR = offset(R, -0.75)
      const halfW = Math.min(P.x1 - P.x0, P.y1 - P.y0) / 2 - 0.75
      pitched(tile, null, roofR, [true, true, true, true], P_ATT, halfW, (P_TOP - P_ATT) / halfW, { eave: 0.45 })
      // windows: two storeys below the cornice, three in the attic on each face
      for (let i = 0; i < 4; i++) {
        const f = F(R[i], R[(i + 1) % 4])
        // skip faces buried in wings: the inner faces of the pavilion
        const mx = (R[i][0] + R[(i + 1) % 4][0]) / 2, my = (R[i][1] + R[(i + 1) % 4][1]) / 2
        const innerX = Math.abs(mx) < (P.x0 + P.x1) / 2 && Math.abs(R[i][0] - R[(i + 1) % 4][0]) < 0.01
        const innerY = (front ? my > (P.y0 + P.y1) / 2 : my < (P.y0 + P.y1) / 2) && Math.abs(R[i][1] - R[(i + 1) % 4][1]) < 0.01
        const nb = f.L > 12 ? 4 : 3
        const attF = F(att0[i], att0[(i + 1) % 4])
        // attic windows on every face that shows above the wings
        for (let k = 0; k < (f.L > 12 ? 4 : 3); k++) {
          const s = (attF.L * (k + 0.5)) / (f.L > 12 ? 4 : 3)
          // not where a wing's roof runs into the pavilion
          const wy = attF.P(s, 0)[1]
          if (innerY && k === 1) continue
          if (innerX && wy > (front ? FW.y0 : RW.y0) - 0.8 && wy < (front ? FW.y1 : RW.y1) + 0.8) continue
          // the attic leans back: windows stand as small boxes
          attF.block(rend, s, 1.7, P_COR + 1.2, P_COR + 2.45, 0.1, tile, true, -0.6)
          attF.quad(win, s, 1.4, P_COR + 1.32, P_COR + 2.33, 0.16)
        }
        if (innerX || innerY) {
          // the inner long face shows to the court above the side wing only on the court side; keep windows on the upper storey
          if (innerX) { if (front) bays(f, f.L - 3.6, f.L - 0.4, 1, 1.35, 2.6, 4.8, false, true); else bays(f, 0.4, 5, 2, 1.2, 2.6, 4.8, false, true) }
          continue
        }
        if (!front && my > (P.y0 + P.y1) / 2 + 1) bays(f, 0.6, f.L - 0.6, nb, 1.1, GROUND + 1.6, GROUND + 2.6)
        else bays(f, 0.6, f.L - 0.6, nb, 1.1, 0.35, 1.15)
        bays(f, 0.6, f.L - 0.6, nb, 1.4, 2.4, 4.7)
        if (detail) {
          cornice(f, 5.35, 5.6, 0.14) // architrave under the main cornice
          // corner quoins as pilaster strips
          for (const s of [0.35, f.L - 0.35]) f.block(sand, s, 0.7, front ? FOOT : GROUND + 1.6, P_COR - 0.55, 0.12, null, false, 0)
        }
      }
    }
  }
  pavilion(PF, true)
  pavilion(PR, false)

  // ===========================================================================
  // FRONT AND REAR WINGS (between the pavilions and the centre block).
  const wing = (x: number, y0: number, y1: number, rear: boolean) => {
    const R = rect(-x, x, y0, y1)
    walls(rend, R, FOOT, W_EAV, (i) => i === 1 || i === 3) // ends are inside the pavilions
    const half = (y1 - y0) / 2
    // the ends show over the pavilions' ledge, where the attic leans back: close them, and the roof's underside there
    for (const sg of [-1, 1]) {
      const X = sg * x, X1 = sg * (x + 3.6)
      poly(rend, [[X, y0, P_COR], [X, y1, P_COR], [X, y1, W_EAV], [X, y0, W_EAV]], [sg, 0, 0])
      poly(tile, [[X, y0, W_EAV], [X1, y0, W_EAV], [X1, y1, W_EAV], [X, y1, W_EAV]], [0, 0, -1])
    }
    // two halves, their inner gables buried in the centre block
    for (const roofR of [rect(-x - 3.6, -CW + 1.0, y0, y1), rect(CW - 1.0, x + 3.6, y0, y1)])
      pitched(tile, rend, roofR, [true, false, true, false], W_EAV, half, (W_RID - W_EAV) / half, { eave: 0.45 })
    // sandstone cornice along both long faces
    for (const [a, b] of [[R[0], R[1]], [R[2], R[3]]] as [XY, XY][]) {
      const f = F(a, b)
      cornice(f, W_EAV - 0.75, W_EAV - 0.28, 0.35) // just under the eave's drip
      const outerFace = rear ? a[1] > 0 && b[1] > 0 && a[0] > b[0] : a[0] < b[0]
      // windows: five bays each side of the centre block
      for (const [s0, s1] of [[0.5, x - CW - 0.5], [x + CW + 0.5, 2 * x - 0.5]]) {
        if (rear) {
          if (outerFace) bays(f, s0, s1, 5, 1.2, GROUND + 1.6, GROUND + 2.6)
          bays(f, s0, s1, 5, 1.5, 1.2, 4.3)
          bays(f, s0, s1, 5, 1.5, 6.0, 7.9)
        } else if (outerFace) {
          // the front: arched ground-floor windows behind the colonnade, square windows above the terrace
          bays(f, s0, s1, 4, 1.4, FLOOR + 1.0, 3.7, true)
          bays(f, s0, s1, 4, 2.1, 6.2, 8.0)
        } else {
          bays(f, s0, s1, 5, 1.4, 1.4, 3.7, false, true)
          bays(f, s0, s1, 5, 1.4, 5.6, 7.9, false, true)
        }
      }
      if (rear && outerFace) {
        // the red tile pent band between the storeys
        f.block(tile, f.L / 2, f.L, 5.05, 5.5, 0.55, tile, true, 0)
      }
      if (detail) cornice(f, GROUND + 1.0, GROUND + 1.6, 0.1)
    }
    // eyebrow dormers on the outer slope
    const fo = rear ? F([x, y1], [-x, y1]) : F([-x, y0], [x, y0])
    for (const s of [x - CW - 7.0, x - CW - 2.5, x + CW + 2.5, x + CW + 7.0]) dormer(fo, s, 3.2, W_EAV, (W_RID - W_EAV) / half, 1.2)
  }
  wing(FW.x, FW.y0, FW.y1, false)
  wing(RW.x, RW.y0, RW.y1, true)

  // ===========================================================================
  // SIDE WINGS: lower, two storeys, gabled.
  for (const sg of [-1, 1]) {
    const R = orient(rect(sg > 0 ? SW.x0 : -SW.x1, sg > 0 ? SW.x1 : -SW.x0, SW.y0, SW.y1), true)
    walls(rend, R, FOOT, S_EAV, (i) => i === 0 || i === 2)
    const half = (SW.x1 - SW.x0) / 2
    pitched(tile, rend, rect(R[0][0], R[1][0], SW.y0 - 2.5, SW.y1 + 2.5), [false, true, false, true], S_EAV, half, (S_RID - S_EAV) / half, { eave: 0.4 })
    for (const i of [1, 3]) {
      const f = F(R[i], R[(i + 1) % 4])
      cornice(f, S_EAV - 0.68, S_EAV - 0.25, 0.3)
      const outer = (i === 1) === (sg > 0)
      if (outer) { bays(f, 0.6, f.L - 0.6, 8, 1.35, 2.3, 4.7) }
      else {
        // to the courts either side of the flat link
        bays(f, 0.5, 8.6, 3, 1.3, 2.4, 4.7, false, true); bays(f, f.L - 8.6, f.L - 0.5, 3, 1.3, 2.4, 4.7, false, true)
      }
      if (detail) cornice(f, GROUND + 1.0, GROUND + 1.6, 0.1)
    }
  }

  // ===========================================================================
  // FLAT LINK across the middle (5 m), roof in grey.
  prism(rend, rect(-LK.x, LK.x, LK.y0, LK.y1), FOOT, LINK, { top: grey, skip: (i) => i === 1 || i === 3 })
  for (const [a, b] of [[[-LK.x, LK.y0], [LK.x, LK.y0]], [[LK.x, LK.y1], [-LK.x, LK.y1]]] as [XY, XY][]) {
    const f = F(a, b)
    f.block(sand, f.L / 2, f.L, LINK - 0.35, LINK + 0.15, 0.2, sand, true, 0, true)
    bays(f, 0.5, LK.x - 13.5, 3, 1.4, 0.9, 3.3, false, true)
    bays(f, LK.x + 13.5, f.L - 0.5, 3, 1.4, 0.9, 3.3, false, true)
  }

  // ===========================================================================
  // CENTRE BLOCK: front part with the curved pavilion front, rear part with the hip.
  const aStart = -Math.PI / 2 - Math.asin(CW / ARC_R), aEnd = -Math.PI / 2 + Math.asin(CW / ARC_R)
  const nArc = detail ? 16 : 8
  const front = arcPts(ARC_C, ARC_R, aStart, aEnd, nArc) // left to right along the front
  const frontRing: XY[] = [...front, [CW, DC[1]], [-CW, DC[1]]]
  walls(rend, frontRing, FOOT, C_EAV, (i) => i === nArc + 1) // the back edge lies inside the drum
  const rearRing: XY[] = rect(-CW, CW, DC[1], C_BACK)
  walls(rend, rearRing, FOOT, C_EAV, (i) => i === 0)
  // One roof over both parts: the ridge runs from the front cone's apex to the
  // rear hip's, through the drum; the round front is a smooth cone sheet.
  {
    const e = 0.5, m = (C_RID - C_EAV) / CW, zb = C_EAV - e * m, X = CW + e, RR = ARC_R + e, yb = C_BACK + e
    const half = Math.asin(X / RR), eaveArc = arcPts(ARC_C, RR, -Math.PI / 2 - half, -Math.PI / 2 + half, nArc)
    const yf = eaveArc[0][1], apF: V3 = [0, AP_F, C_RID], apR: V3 = [0, AP_R, C_RID]
    for (const sg of [-1, 1]) poly(tile, [[sg * X, yf, zb], [sg * X, yb, zb], apR, apF], [sg * m, 0, 1])
    poly(tile, [[X, yb, zb], [-X, yb, zb], apR], [0, 1, 1])
    const nrm = (a: number): V3 => {
      // the cone's normal along the rule at angle a, from its eave tangent and the rule itself
      const q: V3 = [ARC_C[0] + RR * Math.cos(a), ARC_C[1] + RR * Math.sin(a), zb], t: V3 = [-Math.sin(a), Math.cos(a), 0]
      const u: V3 = [apF[0] - q[0], apF[1] - q[1], apF[2] - q[2]]
      const c: V3 = [t[1] * u[2] - t[2] * u[1], t[2] * u[0] - t[0] * u[2], t[0] * u[1] - t[1] * u[0]], l = Math.hypot(...c) * (c[2] < 0 ? -1 : 1)
      return [c[0] / l, c[1] / l, c[2] / l]
    }
    for (let i = 0; i < nArc; i++) {
      const a0 = -Math.PI / 2 - half + (2 * half * i) / nArc, a1 = a0 + (2 * half) / nArc
      tile.tri([...eaveArc[i], zb], [...eaveArc[i + 1], zb], apF, undefined, undefined, undefined, [nrm(a0), nrm(a1), nrm((a0 + a1) / 2)])
      const [w0, w1] = [front[i], front[i + 1]]
      poly(tile, [[w0[0], w0[1], C_EAV], [w1[0], w1[1], C_EAV], [...eaveArc[i + 1], zb], [...eaveArc[i], zb]], [0, 0, -1])
    }
    // the eaves' undersides
    for (const sg of [-1, 1]) poly(tile, [[sg * CW, front[0][1], C_EAV], [sg * CW, C_BACK, C_EAV], [sg * X, yb, zb], [sg * X, yf, zb]], [0, 0, -1])
    poly(tile, [[CW, C_BACK, C_EAV], [-CW, C_BACK, C_EAV], [-X, yb, zb], [X, yb, zb]], [0, 0, -1])
  }
  // cornice round both
  strip(sand, [[-CW, DC[1] - 8.9], [-CW, -29.9]].map((p) => p as XY), -0.02, 0.4, C_EAV - 0.9, C_EAV - 0.39)
  strip(sand, [[CW, -29.9], [CW, DC[1] - 8.9]].map((p) => p as XY), -0.02, 0.4, C_EAV - 0.9, C_EAV - 0.39)
  strip(sand, front, -0.02, 0.9, C_EAV - 1.1, C_EAV) // the pavilion's deep curved entablature
  strip(sand, [[CW, DC[1] + 8.9], [CW, C_BACK], [-CW, C_BACK], [-CW, DC[1] + 8.9]], -0.02, 0.4, C_EAV - 0.9, C_EAV - 0.39)
  // the pavilion front: giant paired columns, three round-headed windows, niches
  const onArc = (x: number, d: number): { p: XY; n: XY; t: XY } => {
    const a = Math.asin(x / ARC_R), n: XY = [Math.sin(a), -Math.cos(a)]
    return { p: [ARC_C[0] + (ARC_R + d) * n[0], ARC_C[1] + (ARC_R + d) * n[1]], n, t: [-n[1], n[0]] }
  }
  for (const x of [-6.6, -2.6, 2.6, 6.6]) {
    const { p, t } = onArc(x, 0.45)
    for (const k of [-0.55, 0.55]) column([p[0] + t[0] * k, p[1] + t[1] * k], detail ? 0.42 : 0.45, COL_T, C_EAV - 1.1)
  }
  const arcFace = (x: number) => { const { p, t } = onArc(x, 0); return F([p[0] - t[0] * 1.5, p[1] - t[1] * 1.5], [p[0] + t[0] * 1.5, p[1] + t[1] * 1.5]) }
  for (const x of [-4.6, 0, 4.6]) {
    const f = arcFace(x)
    window(f, f.L / 2, 1.8, 6.6, 9.5, true, 0.25)
    window(f, f.L / 2, 1.5, 10.3, 11.1, false, 0.18) // the small lights under the entablature
    // the ground-floor doors behind the colonnade
    const s = f.L / 2
    f.arched(sand, s, 2.5, FLOOR, 2.85, 0.18)
    f.arched(rend, s, 2.0, FLOOR, 2.85, 0.24)
    f.arched(win, s, 1.7, 2.75, 2.85, 0.3) // the fanlight
    if (detail) { f.quad(sand, s, 0.07, FLOOR + 0.05, 2.75, 0.3); f.quad(sand, s, 1.9, 2.62, 2.75, 0.3) } // the leaves' seam and transom
  }
  for (const x of [-8.1, 8.1]) {
    // statue niches on the pavilion's flanks
    const f = arcFace(x * 0.985)
    f.arched(grey, f.L / 2, 1.1, 6.7, 8.4, 0.08)
    f.block(sand, f.L / 2, 0.55, 6.9, 8.5, 0.5, sand, true, 0.08) // the figure as a mass
  }
  // centre block's side windows (to the courts) and rear face
  for (const sg of [-1, 1]) {
    const yA = -19.4, yB = DC[1] - 12.4
    const f = sg > 0 ? F([CW, yA], [CW, yB]) : F([-CW, yB], [-CW, yA])
    bays(f, 0.3, f.L - 0.3, 3, 1.3, 4.6, 8.6, false, true); bays(f, 0.3, f.L - 0.3, 3, 1.3, 9.7, 11.6, false, true)
    const yC = DC[1] + 12.4, yD = 23.0
    const g = sg > 0 ? F([CW, yC], [CW, yD]) : F([-CW, yD], [-CW, yC])
    bays(g, 0.3, g.L - 0.3, 4, 1.3, 5.4, 7.8, false, true); bays(g, 0.3, g.L - 0.3, 4, 1.3, 9.7, 11.6, false, true)
    // eyebrow dormers on the side slopes
    const fs = sg > 0 ? F([CW, -27], [CW, DC[1] - 13]) : F([-CW, DC[1] - 13], [-CW, -27])
    for (const s of [3.0, 7.5, 12]) dormer(fs, s, 3.4, C_EAV, (C_RID - C_EAV) / CW, 1.4)
    const fr = sg > 0 ? F([CW, DC[1] + 13], [CW, 33]) : F([-CW, 33], [-CW, DC[1] + 13])
    for (const s of [4.5, 10.5, 16.5]) dormer(fr, s, 3.4, C_EAV, (C_RID - C_EAV) / CW, 1.4)
  }
  {
    // The rear face (Grau Ros and Pauli-Pirat, from the park): three axes, the
    // outer lights in pairs, the middle ones in threes; relief panels between
    // the two main storeys, a baluster panel under the lower one; a cornice, and
    // over it an attic storey with a broken pediment round its middle window,
    // under the unbroken eave of the hip.
    const f = F([CW, C_BACK], [-CW, C_BACK]), sm = f.L / 2
    const lights = (s: number, n: number, w: number, z0: number, z1: number) => {
      if (!detail) { f.quad(win, s, n * w + (n - 1) * 0.16, z0, z1); return }
      for (let k = 0; k < n; k++) f.quad(win, s + (k - (n - 1) / 2) * (w + 0.16), w, z0, z1)
    }
    for (const [d, n, w] of [[-5.2, 2, 0.85], [0, 3, 0.72], [5.2, 2, 0.85]] as [number, number, number][]) {
      const s = sm + d, W = n * w + (n - 1) * 0.16
      lights(s, n, w, GROUND + 1.7, GROUND + 2.9)
      lights(s, n, w, 2.1, 4.1)
      lights(s, n, w, 6.05, 7.95)
      lights(s, 2, d ? 0.85 : 0.7, 10.05, 11.6)
      f.quad(sand, s, W + 0.1, 4.3, 5.85, 0.08)
      if (detail) {
        f.block(sand, s, W + 0.24, 5.85, 6.0, 0.18) // sills
        f.block(sand, s, W + 0.24, 1.95, 2.07, 0.18)
        const nb = Math.round(W / 0.3)
        for (let k = 0; k < nb; k++) f.block(sand, s - W / 2 + (W * (k + 0.5)) / nb, 0.15, 1.25, 1.95, 0.12, null, false)
      }
    }
    const round = [[CW, RW.y1], [CW, C_BACK], [-CW, C_BACK], [-CW, RW.y1]] as XY[]
    strip(sand, round, 0, 0.16, 8.1, 8.65) // the frieze over the windows
    strip(sand, round, 0, 0.45, 9.4, 9.85) // the cornice under the attic storey
    if (detail) strip(sand, round, 0, 0.16, 0.85, 1.25, { ends: false }) // the band over the basement
    for (const sg of [-1, 1]) {
      // a raking half of the broken pediment
      const q = (d: number): V3[] => [f.P(sm + sg * 3.75, 9.85, d), f.P(sm + sg * 3.05, 9.85, d), f.P(sm + sg * 1.05, 11.4, d), f.P(sm + sg * 1.05, 11.85, d), f.P(sm + sg * 1.25, 11.85, d)]
      const A = q(0), B = q(0.3), c = [0, 1, 2].map((i) => A.reduce((v, p) => v + p[i], 0) / 5)
      poly(sand, B, f.N)
      for (let i = 0; i < 5; i++) {
        const k = (i + 1) % 5, m = [0, 1, 2].map((v) => (A[i][v] + A[k][v]) / 2 - c[v]) as V3
        poly(sand, [A[i], A[k], B[k], B[i]], m)
      }
    }
    // the chimney astride the ridge, and the lead-covered hatch on the rear roof's
    // east slope through which the gallery is reached (DOP 2024, aerials)
    prism(rend, rect(-0.95, 0.95, 22.5, 24.1), C_RID - 1.2, C_RID + 1.6, { top: null })
    prism(sand, rect(-1.1, 1.1, 22.35, 24.25), C_RID + 1.6, C_RID + 1.95, { bottom: sand })
    const hx0 = 1.5, hx1 = 3.3, hy0 = DC[1] + 10, hy1 = 12.9, h0 = C_RID - 0.6, h1 = C_RID - 1.45
    poly(grey, [[hx0, hy0, h0], [hx1, hy0, h1], [hx1, hy1, h1], [hx0, hy1, h0]], [0, 0, 1])
    poly(rend, [[hx0, hy1, h0 - 1.6], [hx1, hy1, h1 - 1.6], [hx1, hy1, h1], [hx0, hy1, h0]], [0, 1, 0])
    poly(rend, [[hx0, hy0, h0 - 1.6], [hx0, hy1, h0 - 1.6], [hx0, hy1, h0], [hx0, hy0, h0]], [-1, 0, 0]) // half a metre of it stands over the tiles
    poly(rend, [[hx1, hy0, h1 - 1.6], [hx1, hy1, h1 - 1.6], [hx1, hy1, h1], [hx1, hy0, h1]], [1, 0, 0])
  }

  // ===========================================================================
  // THE DRUM AND DOME.
  {
    const ph = Math.PI / ND
    cyl(rend, DC, DR, DR, FOOT, D_GAL, ND, sand, ph)
    // The gallery's balustrade, in two arcs. The centre block's roofs rise 3.6 m
    // over the walk and run up to the upper drum, front and rear, so the walk
    // really ends against the tiles on either side of each ridge (DOP 2024, all
    // three aerials). Each arc stops where the slope has reached the rail, so its
    // end dies into the roof and nothing hangs over it.
    const m = (C_RID - C_EAV) / CW, xEnd = (C_RID - RAIL) / m + 0.12, aEnd = Math.acos(xEnd / (DR + 0.05))
    const nb = detail ? 22 : 11, R1 = DR + 0.05, R0 = DR - 0.3
    const pt = (r: number, a: number): XY => [DC[0] + r * Math.cos(a), DC[1] + r * Math.sin(a)]
    for (const side of [0, Math.PI]) for (let i = 0; i < nb; i++) {
      const a0 = side - aEnd + (2 * aEnd * i) / nb, a1 = a0 + (2 * aEnd) / nb, p0 = pt(R1, a0), p1 = pt(R1, a1)
      if (detail) {
        const f = F(p0, p1)
        balustrade(f, 0, f.L, D_GAL, RAIL, 0, 0.35)
        if (i % 2 === 0 && i) f.block(sand, 0, 0.5, D_GAL, RAIL + 0.1, 0.1, sand, false, -0.45, true) // the piers between the openings
        continue
      }
      // a plain ring: outer face, inner face, top
      const q0 = pt(R0, a0), q1 = pt(R0, a1), am = (a0 + a1) / 2, z0 = D_GAL, z1 = RAIL
      poly(sand, [[...p0, z0], [...p1, z0], [...p1, z1], [...p0, z1]], [Math.cos(am), Math.sin(am), 0])
      poly(sand, [[...q0, z0], [...q1, z0], [...q1, z1], [...q0, z1]], [-Math.cos(am), -Math.sin(am), 0])
      poly(sand, [[...q0, z1], [...q1, z1], [...p1, z1], [...p0, z1]], [0, 0, 1])
      if (i === 0) poly(sand, [[...p0, z0], [...q0, z0], [...q0, z1], [...p0, z1]], [Math.sin(a0), -Math.cos(a0), 0])
      if (i === nb - 1) poly(sand, [[...p1, z0], [...q1, z0], [...q1, z1], [...p1, z1]], [-Math.sin(a1), Math.cos(a1), 0])
    }
    revolve(sand, DC, [[DR + 0.12, D_GAL - 0.6], [DR + 0.35, D_GAL - 0.35], [DR + 0.35, D_GAL - 0.05]], ND, ph, true) // gallery slab edge
    cyl(rend, DC, UR, UR, D_GAL - 0.05, D_UP, ND, null, ph)
    // main cornice, attic band, the dome's gutter
    revolve(sand, DC, detail
      ? [[UR + 0.15, D_UP - 0.2], [UR + 0.55, D_UP + 0.05], [UR + 0.55, D_UP + 0.3], [UR + 0.12, D_UP + 0.36], [UR + 0.12, D_COR - 0.3], [UR + 0.32, D_COR - 0.2], [UR + 0.32, D_COR], [DOME_R - 0.1, D_COR + 0.02]]
      : [[UR + 0.5, D_UP - 0.1], [UR + 0.5, D_UP + 0.3], [UR + 0.2, D_UP + 0.35], [UR + 0.2, D_COR], [DOME_R - 0.1, D_COR + 0.02]], ND, ph, true, false) // its top is under the dome
    // the dome: a half ellipsoid with a small flat cap
    const nr = detail ? 12 : 7, nd = detail ? 64 : ND, pd = Math.PI / nd, prof: [number, number][] = []
    for (let k = 0; k <= nr; k++) {
      const a = (Math.PI / 2) * (k / nr) * 0.93
      prof.push([DOME_R * Math.cos(a), D_COR + (D_TOP - 0.45 - D_COR) * Math.sin(a) / Math.sin((Math.PI / 2) * 0.93)])
    }
    prof.push([1.05, D_TOP - 0.45], [1.05, D_TOP], [0, D_TOP + 0.01])
    revolveSmooth(cu, DC, prof.slice(0, nr + 1), nd, pd)
    revolve(cu, DC, prof.slice(nr), detail ? nd : nd / 2, pd, false) // as many sides as the shell below it, or a slit opens between them
    if (detail) {
      // ribs on the dome, 0.06 m proud
      const nRib = 32
      for (let i = 0; i < nRib; i++) {
        const th = pd + (2 * Math.PI * i) / nRib
        const secs: V3[][] = []
        for (let k = 0; k < prof.length - 3; k++) {
          const [r, z] = prof[k], [r2, z2] = prof[k + 1]
          const nr2 = Math.hypot(z2 - z, r - r2) || 1
          const nx = (z2 - z) / nr2, nz = (r - r2) / nr2 // outward normal of the profile
          const off = 0.08, w = 0.09
          const c: XY = [DC[0] + (r + nx * off * 0.5) * Math.cos(th), DC[1] + (r + nx * off * 0.5) * Math.sin(th)]
          const tx = -Math.sin(th), ty = Math.cos(th)
          const zz = z + nz * off * 0.5
          secs.push([[c[0] - tx * w, c[1] - ty * w, zz], [c[0] + tx * w, c[1] + ty * w, zz], [c[0] + tx * w + Math.cos(th) * nx * off, c[1] + ty * w + Math.sin(th) * nx * off, zz + nz * off], [c[0] - tx * w + Math.cos(th) * nx * off, c[1] - ty * w + Math.sin(th) * nx * off, zz + nz * off]])
        }
        cu.sweep(secs)
      }
    }
    // drum windows: 16 bays of three, over the flat link, beside the centre block
    const NB = 16
    const rows: [number, number][] = [[4.9, 6.5], [7.6, 9.2], [10.4, 12.0], [13.0, 14.6]]
    const tangent = (r: number, th: number, w: number) => {
      const c = pt(r, th), tx = -Math.sin(th) * (w / 2), ty = Math.cos(th) * (w / 2)
      return F([c[0] - tx, c[1] - ty], [c[0] + tx, c[1] + ty])
    }
    for (let i = 0; i < NB; i++) {
      const th = (2 * Math.PI * (i + 0.5)) / NB, ax = Math.abs(DR * Math.cos(th))
      if (ax > CW + 1.0) {
        // each light on its own tangent, so the flat panels hug the round wall
        if (detail) for (const k of [-1, 0, 1]) {
          const f = tangent(DR, th + (k * 1.22) / DR, 1.4)
          for (const [z0, z1] of rows) { f.block(sand, f.L / 2, 1.22, z0 - 0.16, z1 + 0.16, 0.08, sand, true, -0.04); f.block(win, f.L / 2, 0.94, z0, z1, 0.14, win, true, 0.08) }
        }
        else {
          const f = tangent(DR, th, 3)
          for (const [z0, z1] of [[4.9, 9.2], [10.4, 14.6]]) { f.block(sand, f.L / 2, 3.2, z0 - 0.2, z1 + 0.2, 0.06, sand, true, -0.12); f.quad(win, f.L / 2, 2.7, z0, z1, 0.12) }
        }
        if (detail) {
          // the plain pilaster strip between two bays, where the link's roof is below it
          const q = tangent(DR, th + Math.PI / NB, 1), ok = Math.abs(DR * Math.cos(th + Math.PI / NB)) > CW + 0.8
          if (ok) q.block(rend, q.L / 2, 0.7, LINK, D_GAL - 0.6, 0.12, null, false, -0.1)
        }
      } else if (detail && ax > 3.4) {
        // of the bays behind the centre block's corners only the outermost lights show
        const sg = Math.sign(Math.cos(th)), up = Math.sign(Math.sin(th)), a = up * (Math.PI / 2 - sg * 0.8)
        const f = tangent(DR, a, 1.2)
        for (const [z0, z1] of rows.slice(0, 3)) { f.block(sand, f.L / 2, 0.86, z0 - 0.16, z1 + 0.16, 0.08, sand, true, -0.04); f.block(win, f.L / 2, 0.62, z0, z1, 0.14, win, true, 0.08) }
      }
      // the upper drum: round-headed lights in threes under one arch; the two bays
      // either side of each ridge are behind the roof
      const ux = Math.abs(UR * Math.cos(th))
      if (ux < 3) continue
      if (detail) {
        for (const k of [-1, 0, 1]) {
          const g = tangent(UR, th + (k * 0.82) / UR, 1), top = D_GAL + (k ? 2.15 : 2.45)
          g.arched(win, g.L / 2, 0.66, D_GAL + 0.75, top, 0.1)
        }
      } else { const g = tangent(UR, th, 2.8); g.arched(win, g.L / 2, 2.3, D_GAL + 0.85, D_GAL + 1.75, 0.12) }
    }
  }

  // ===========================================================================
  // THE PAVILION LANTERN on the front ridge.
  // A square belfry with an opening a side astride the ridge, a flared copper
  // roof, a neck and an onion with its vane (aerials, Haverkamp).
  {
    const c: XY = [0, -22.2], z = C_RID, hw = 0.85
    prism(cu, rect(-hw, hw, c[1] - hw, c[1] + hw), z - 1.4, z + 1.75, { top: null })
    const R = rect(-hw, hw, c[1] - hw, c[1] + hw)
    for (let i = 0; i < 4; i++) { const f = F(R[i], R[(i + 1) % 4]); f.arched(win, f.L / 2, 0.8, z + 0.35, z + 1.05, 0.06) }
    const sq: [number, number][] = [[1.6, z + 1.75], [1.6, z + 1.95], [0.95, z + 2.35], [0.6, z + 3.0]]
    revolve(cu, c, sq, 4, Math.PI / 4)
    revolve(cu, c, [[0.45, z + 3.0], [0.75, z + 3.35], [0.8, z + 3.75], [0.5, z + 4.25], [0.14, z + 4.55], [0.1, z + 5.6], [0.02, z + 5.62]], detail ? 10 : 6, 0, false)
    if (detail) prism(cu, rect(0.08, 0.75, c[1] - 0.05, c[1] + 0.05), z + 5.1, z + 5.5, { bottom: cu }) // the vane
  }

  // ===========================================================================
  // THE COLONNADE along the front, its terrace and balustrade.
  {
    const COL = detail ? COL_OUT : COL_OUT.filter((_, i) => i % 2 === 0) // every second point of the curve is enough in the low model
    const inner: XY[] = [[FW.x, FW.y0], [CW, FW.y0], ...[...front].reverse(), [-CW, FW.y0], [-FW.x, FW.y0]]
    // ring: outer line left to right, then the inner line right to left
    const ring: XY[] = [...COL, ...inner]
    const outerN = COL.length
    const skipInner = (i: number) => i >= outerN - 1 // the inner edges lie on walls; the two ends too
    const R = orient(ring, true)
    const flip = R !== ring
    const sk = (i: number) => { const k = flip ? ring.length - 2 - i : i; return skipInner(((k % ring.length) + ring.length) % ring.length) }
    // floor (with steps out front), entablature slab, terrace top
    prism(sand, ring, COL_E0, COL_T, { top: grey, bottom: sand, skip: sk })
    prism(grey, ring, FOOT, FLOOR, { top: grey, skip: sk })
    // The steps: every column pair stands on a dark pedestal block that breaks
    // the upper ones; between the middle pairs a slightly raised flight with two handrails.
    const j = detail ? 1 : 2 // the low model draws every second step
    for (let k = 1; k <= STEPS / j; k++)
      strip(grey, COL, (k - 1) * j * TREAD, k * j * TREAD, FOOT, FLOOR - k * j * RISER, { top: grey, bottom: false })
    const mid: XY[] = [-1.72, -1, 0, 1, 1.72].map((x) => onLine(COL, x).p)
    for (let k = 1; k <= STEPS / j; k++)
      strip(grey, mid, (k - 1) * j * TREAD, k * j * TREAD + 0.06, FOOT, FLOOR - k * j * RISER + 0.06, { top: grey, bottom: false })
    for (const x of PAIRS) {
      const { p, n, t } = onLine(COL, x), f = F([p[0] - t[0], p[1] - t[1]], [p[0] + t[0], p[1] + t[1]])
      f.block(rend, 1, 2.0, FOOT, FLOOR + 0.05, 0.8, rend, false, -1.05, true)
      if (detail && Math.abs(x) < 3) {
        // the handrail, from the landing down the flight
        const s = -Math.sign(x), e = 3.6, w = 0.04, at = (d: number, h: number, k: number): V3 => {
          const o = 1.13 * s + k
          return [p[0] + t[0] * o + n[0] * d, p[1] + t[1] * o + n[1] * d, h]
        }
        const slope = RISER / TREAD, zr = FLOOR + 0.95
        const run = (d0: number, h0: number, d1: number, h1: number) => rend.sweep([[d0, h0], [d1, h1]].map(([d, h]) => [at(d, h - w, -w), at(d, h - w, w), at(d, h + w, w), at(d, h + w, -w)]))
        run(-0.4, zr, 0, zr); run(0, zr, e, zr - e * slope)
        for (const d of [-0.36, 1.2, 2.4, e - 0.04]) {
          const top = zr - Math.max(0, d) * slope, c = at(d, 0, 0)
          cyl(rend, [c[0], c[1]], 0.045, 0.045, top - 1.25, top, 4, rend, Math.PI / 4)
        }
      }
    }
    // balustrade on the outer edge
    if (detail) {
      strip(sand, COL, -0.4, 0.02, COL_T, COL_T + 0.22, { bottom: false, back: true })
      strip(sand, COL, -0.44, 0.06, COL_B - 0.18, COL_B, { back: true })
      const step = 0.45
      for (let x = -FW.x + 0.3; x <= FW.x - 0.3 + 1e-6; x += step) {
        const { p, n } = onLine(COL, Math.max(-FW.x + 0.01, Math.min(FW.x - 0.01, x)))
        const c: XY = [p[0] - n[0] * 0.19, p[1] - n[1] * 0.19]
        cyl(sand, c, 0.08, 0.08, COL_T + 0.22, COL_B - 0.18, 4, null, Math.PI / 4)
      }
      strip(sand, COL, 0, 0.2, COL_E0 + 0.55, COL_T, { ends: false }) // cornice lip
    } else strip(sand, COL, -0.4, 0.02, COL_T, COL_B, { back: true })
    // paired columns
    for (const x of PAIRS) {
      const { p, n, t } = onLine(COL, x)
      const c: XY = [p[0] - n[0] * 0.55, p[1] - n[1] * 0.55]
      for (const k of [-0.5, 0.5]) column([c[0] + t[0] * k, c[1] + t[1] * k], 0.34, FLOOR + 0.05, COL_E0)
    }
    // half columns against the pavilions at the ends
    for (const x of [-FW.x + 0.45, FW.x - 0.45]) {
      const { p, n } = onLine(COL, x)
      column([p[0] - n[0] * 0.55, p[1] - n[1] * 0.55], 0.34, FLOOR, COL_E0)
    }
  }
  return { rend, sand, tile, cu, win, grey }
}

// Night: the front (pavilion and colonnade) floodlit, brightest low; nothing else.
const frontLight = (p: V3, n: V3) => {
  if (p[1] > -18 || n[2] > 0.7) return 0
  const s = Math.max(0, Math.min(1, (-18 - p[1]) / 10))
  return s * Math.max(0.3, 1 - (p[2] - LIFT + 3) / 24)
}

if (import.meta.main) {
  for (const detail of [false, true]) {
    const m = build(detail)
    for (const part of Object.values(m)) for (let i = 1; i < part.pos.length; i += 3) part.pos[i] += LIFT
    const parts: Array<{ part: Part; material: MaterialSpec }> = [
      { part: m.rend, material: { ...finish('uhh-render', 0x7d7f7c), floodlight: frontLight } as MaterialSpec },
      { part: m.sand, material: { ...finish('uhh-sandstone', 0xe3dccb), floodlight: frontLight } as MaterialSpec },
      { part: m.tile, material: PALETTE.terracotta },
      { part: m.cu, material: finish('uhh-copper', 0x8fa89e) },
      { part: m.win, material: PALETTE.window },
      { part: m.grey, material: PALETTE.roof },
    ]
    const name = detail ? 'hamburg-uni-hauptgebaeude.detail' : 'hamburg-uni-hauptgebaeude'
    const glb = writeGlb('hamburg-uni-hauptgebaeude', parts)
    await Bun.write(new URL(`../models/${name}.glb`, import.meta.url), glb)
    console.log(name, parts.reduce((s, p) => s + p.part.triangles, 0), 'triangles', glb.length, 'bytes')
  }
}
