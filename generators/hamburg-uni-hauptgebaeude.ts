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
 *    of five storeys with a balustraded gallery, a set-back upper drum with
 *    round-headed windows in threes, cornice and attic.
 * 2. The front on the Edmund-Siemers-Allee: the colonnade of paired sandstone
 *    columns along the whole front, swinging out round the entrance pavilion,
 *    with a balustraded terrace on top; the pavilion's curved front of four
 *    pairs of giant Ionic columns and three round-headed windows, statue
 *    niches, a curved cornice, and its tile roof with a copper lantern.
 * 3. Dark grey render against pale sandstone (cornices, window surrounds,
 *    columns), and red tile hipped roofs with eyebrow dormers.
 * 4. The four corner pavilions with a red tile-hung attic storey (three
 *    windows a face) under hipped roofs.
 * 5. The rear centre block with its wall dormer and pediment and a chimney,
 *    the lower side wings, the red tile pent band of the rear wings.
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
 * - The LoD2-DE service (api.hamburg.de) timed out on every try during this
 *   build (2026-12-18), as for the batch's other builders, so no LoD2 height
 *   is used (a doubt).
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
 *   rear wing y 23.55..33.75, side wings x +-22.65..32.35; centre block
 *   x +-8.65 from the pavilion's curved front (an arc of radius 10.47 about
 *   (0, -24.03)) to y = 35.5; drum radius 12.9 and dome radius 10.6 about
 *   (0, 0.75); flat link y -7.1..8.8; the colonnade's outer line from OSM's
 *   curve (bulge to y = -37.7), 2.6 m deep along the wings.
 * - Heights, estimated (LoD2 unavailable) from the frontal photos scaled by
 *   OSM widths (pavilion 17.3 m in the Pauli-Pirat front photo, rear block
 *   17.3 m in "(1)"), with the camera's eye height and the horizon allowed
 *   for, then fitted by perspective renders (persp.ts) against the front
 *   and rear photos and the aerials; all above the front plaza:
 *   colonnade columns 0.6-5.5, entablature 5.5-6.4, balustrade to 7.5;
 *   front and rear wings eaves 11.2, ridge 15.2; side wings eaves 9.0, ridge
 *   12.5; corner pavilions cornice 9.8, tile attic to 13.4, roof to 16.8;
 *   centre block eaves 14.5 (the pavilion's entablature 13.4-14.5), ridge
 *   21.8 (OSM 18); the pavilion lantern to about 26; drum gallery 19.5 (OSM
 *   16), upper drum to 23.0, cornice 23.6, dome top 30.2 (OSM 27; in the rear
 *   photos the dome's top stands level with the rear block's apex).
 * - Ground: the site falls from the plaza on the Edmund-Siemers-Allee to the
 *   park at the rear. The rear photos show a basement storey with small
 *   windows above the lawn that the front lacks, and Mapterhorn reads the
 *   ground outside the front about 3 m above the rear. So y = 0 is the park
 *   at the rear and every height above is raised by BASE = 3.0 m (the plaza),
 *   with the walls running down to y = 0 (buried at the front). The
 *   terrain check (bearing 40.9) leaves the front steps' top step up to
 *   0.45 m and the rear plinth up to 0.6 m under the drawn ground; the
 *   terrain is a surface model with trees here, and the rear photos show
 *   only about 1.5 m of basement, so BASE was not raised further.
 *   elevation 0.
 * - Bays and openings from the photos: colonnade pairs at x = +-2.8, +-7.2 on
 *   the curve and +-12.0, +-15.6, +-19.2 on the straight runs; the pavilion's
 *   giant pairs at x = +-2.6, +-6.6 and windows at 0, +-4.6; drum 16 bays;
 *   wings five bays a side; side wings eight bays.
 * - Colours from daylight photos, pulled to the palette's lightness: render
 *   #7d7f7c (sampled #8f8e89 sunlit, #4b4c4a shaded), sandstone #e3dccb
 *   (#e1dac9), tile #ad6854 (#a06a58-#b56a57), dome copper #8fa89e (DOP 2024
 *   #849794-#aebfba; the 2013 aerials #95aa9e).
 * - Doubts: no LoD2 heights; the courts' inner walls and the drum's foot are
 *   seen only from the air; no night photo was found, so the night lighting
 *   (front pavilion and colonnade floodlit, windows lit) is a guess.
 */
import { Part, writeGlb, type MaterialSpec, type V3 } from './mesh'
import { PALETTE, finish } from './palette'

type XY = [number, number]

// ===== Heights ===============================================================
const COL_E0 = 5.5, COL_T = 6.4, COL_B = 7.5 // colonnade entablature, terrace, balustrade top
const W_EAV = 11.2, W_RID = 15.2 // front and rear wings
const S_EAV = 9.0, S_RID = 12.5 // side wings
const P_COR = 9.8, P_ATT = 13.4, P_TOP = 16.8 // corner pavilions
const C_EAV = 14.5, C_RID = 21.8 // centre block
const D_GAL = 19.5, D_UP = 23.0, D_COR = 23.6, D_TOP = 30.2 // drum and dome
const LINK = 5.0 // flat link
const FLOOR = 0.6 // colonnade floor
/** The front plaza stands this far above the park at the rear; heights above are from the plaza. */
const BASE = 3.0
const GROUND = -BASE // the rear ground, in plaza heights

// ===== Plan ==================================================================
const CW = 8.65 // centre block half width
const ARC_C: XY = [0, -24.03], ARC_R = 10.47 // pavilion front
const DC: XY = [0, 0.75], DR = 12.9, UR = 11.0, DOME_R = 10.6
const FW = { x: 22.7, y0: -30, y1: -19.9 }, RW = { x: 22.6, y0: 23.55, y1: 33.75 }
const SW = { x0: 22.65, x1: 32.35, y0: -16.3, y1: 18.1 }
const PF = { x0: 22.7, x1: 33.1, y0: -32.7, y1: -16.3 }, PR = { x0: 22.6, x1: 32.8, y0: 18.1, y1: 33.75 }
const C_BACK = 35.5
const LK = { x: 22.65, y0: -7.1, y1: 8.8 }
// the colonnade's outer line, right half, from OSM's curve (both halves averaged)
const COL_HALF: XY[] = [[0, -37.72], [1.6, -37.62], [3.5, -37.25], [5.15, -36.66], [6.4, -35.95], [7.4, -35.4], [8.85, -34.25], [10.1, -33.2], [11.25, -32.72], [12.1, -32.6], [22.7, -32.6]]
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
function revolve(part: Part, c: XY, prof: [number, number][], n: number, ph = 0, bottom = true) {
  const rings = prof.map(([r, z]) => Array.from({ length: n }, (_, i): V3 => [c[0] + Math.max(r, 1e-4) * Math.cos(ph + (2 * Math.PI * i) / n), c[1] + Math.max(r, 1e-4) * Math.sin(ph + (2 * Math.PI * i) / n), z]))
  for (let k = 0; k < rings.length - 1; k++) for (let i = 0; i < n; i++) {
    const j = (i + 1) % n, a = rings[k][i], b = rings[k][j], A = rings[k + 1][i], B = rings[k + 1][j]
    const th = ph + (2 * Math.PI * (i + 0.5)) / n, dz = prof[k + 1][1] - prof[k][1], dr = prof[k + 1][0] - prof[k][0]
    poly(part, [a, b, B, A], [Math.cos(th) * dz, Math.sin(th) * dz, -dr])
  }
  const top = prof[prof.length - 1]
  if (top[0] > 1e-3) poly(part, rings[rings.length - 1], [0, 0, 1])
  if (bottom && prof[0][0] > 1e-3) poly(part, rings[0], [0, 0, -1])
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
    } else cyl(sand, c, r, r * 0.9, z0, z1, NC, null)
  }
  /** An eyebrow dormer on a roof slope: face f along the eave, at s, width w. */
  function dormer(f: Face, s: number, w: number, zEave: number, slope: number, back: number) {
    // a low gabled hood whose front stands `back` metres in from the eave
    const z0 = zEave + back * slope, h = 1.15, d = -back
    const P = f.P
    const fl = P(s - w / 2, z0, d), fr = P(s + w / 2, z0, d), fa = P(s, z0 + h, d)
    const run = (h + 0.35) / slope + 0.3
    const bl = P(s - w / 2, z0 + run * slope, d - run), br = P(s + w / 2, z0 + run * slope, d - run), ba = P(s, z0 + h + 0.1, d - run)
    poly(rend, [fl, fr, fa], f.N)
    poly(tile, [fl, fa, ba, bl], [-f.t[0], -f.t[1], 1])
    poly(tile, [fa, fr, br, ba], [f.t[0], f.t[1], 1])
    poly(win, [P(s - w * 0.28, z0 + 0.15, d + 0.06), P(s + w * 0.28, z0 + 0.15, d + 0.06), P(s, z0 + 0.15 + h * 0.6, d + 0.06)], f.N)
  }

  // ===========================================================================
  // CORNER PAVILIONS: render storeys, sandstone cornice, tile-hung attic, hipped roof.
  const pavilion = (P: { x0: number; x1: number; y0: number; y1: number }, front: boolean) => {
    for (const sg of [-1, 1]) {
      const xa = sg > 0 ? P.x0 : -P.x1, xb = sg > 0 ? P.x1 : -P.x0
      const R = rect(xa, xb, P.y0, P.y1)
      // inner face (towards the court) is hidden by the wing: skip it where the wing meets
      prism(rend, R, 0, P_COR, { top: null })
      const att0 = offset(R, -0.25), att1 = offset(R, -0.75)
      // tile-hung attic storey, battered
      for (let i = 0; i < 4; i++) {
        const j = (i + 1) % 4, a = att0[i], b = att0[j], A = att1[i], B = att1[j], e = R[i], f = R[j]
        const out: V3 = [f[1] - e[1], e[0] - f[0], 0.15]
        poly(tile, [[a[0], a[1], P_COR + 0.4], [b[0], b[1], P_COR + 0.4], [B[0], B[1], P_ATT], [A[0], A[1], P_ATT]], out)
      }
      cap(rend, att0, P_COR + 0.4) // the ledge behind the cornice
      band(sand, R, -0.02, 0.35, P_COR - 0.55, P_COR + 0.4) // cornice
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
          // the attic leans back: windows stand as small boxes
          attF.block(rend, s, 1.15, P_COR + 1.0, P_COR + 2.4, 0.35, tile, false, -0.4)
          attF.quad(win, s, 0.85, P_COR + 1.15, P_COR + 2.25, 0.41)
        }
        if (innerX || innerY) {
          // the inner long face shows to the court above the side wing only on the court side; keep windows on the upper storey
          if (innerX) bays(f, 1.0, f.L - 1.0, nb, 1.35, 5.2, 8.4, false, true)
          continue
        }
        if (!front && my > (P.y0 + P.y1) / 2 + 1) bays(f, 0.6, f.L - 0.6, nb, 1.1, GROUND + 1.6, GROUND + 2.6)
        bays(f, 0.6, f.L - 0.6, nb, 1.35, 1.6, 4.4)
        bays(f, 0.6, f.L - 0.6, nb, 1.35, 5.4, 8.4)
        if (detail) {
          cornice(f, 4.8, 5.05, 0.14)
          // corner quoins as pilaster strips
          for (const s of [0.35, f.L - 0.35]) f.block(sand, s, 0.7, 0.9, P_COR - 0.55, 0.12, null, false, 0)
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
    walls(rend, R, 0, W_EAV, (i) => i === 1 || i === 3) // ends are inside the pavilions
    const half = (y1 - y0) / 2
    // two halves, their inner gables buried in the centre block
    for (const roofR of [rect(-x - 3.6, -CW + 1.0, y0, y1), rect(CW - 1.0, x + 3.6, y0, y1)])
      pitched(tile, rend, roofR, [true, false, true, false], W_EAV, half, (W_RID - W_EAV) / half, { eave: 0.45 })
    // sandstone cornice along both long faces
    for (const [a, b] of [[R[0], R[1]], [R[2], R[3]]] as [XY, XY][]) {
      const f = F(a, b)
      cornice(f, W_EAV - 0.5, W_EAV, 0.35)
      const outerFace = rear ? a[1] > 0 && b[1] > 0 && a[0] > b[0] : a[0] < b[0]
      // windows: five bays each side of the centre block
      for (const [s0, s1] of [[0.5, x - CW - 0.5], [x + CW + 0.5, 2 * x - 0.5]]) {
        if (rear) {
          if (outerFace) bays(f, s0, s1, 5, 1.2, GROUND + 1.6, GROUND + 2.6)
          bays(f, s0, s1, 5, 1.5, 1.8, 5.4)
          bays(f, s0, s1, 5, 1.5, 7.6, 10.1)
        } else if (outerFace) {
          // the front: arched ground-floor windows behind the colonnade, square windows above the terrace
          bays(f, s0, s1, 4, 1.5, FLOOR + 0.9, 4.2, true)
          bays(f, s0, s1, 4, 1.7, 7.5, 10.0)
        } else {
          bays(f, s0, s1, 5, 1.4, 1.6, 4.4, false, true)
          bays(f, s0, s1, 5, 1.4, 6.2, 9.2, false, true)
        }
      }
      if (rear && outerFace) {
        // the red tile pent band between the storeys
        f.block(tile, f.L / 2, f.L, 6.45, 6.95, 0.55, tile, true, 0)
      }
      if (detail) cornice(f, GROUND + 1.0, GROUND + 1.6, 0.1)
    }
    // eyebrow dormers on the outer slope
    const fo = rear ? F([x, y1], [-x, y1]) : F([-x, y0], [x, y0])
    for (const s of [x - CW - 7.0, x - CW - 2.5, x + CW + 2.5, x + CW + 7.0]) dormer(fo, s, 2.0, W_EAV, (W_RID - W_EAV) / half, 1.2)
  }
  wing(FW.x, FW.y0, FW.y1, false)
  wing(RW.x, RW.y0, RW.y1, true)

  // ===========================================================================
  // SIDE WINGS: lower, two storeys, gabled.
  for (const sg of [-1, 1]) {
    const R = orient(rect(sg > 0 ? SW.x0 : -SW.x1, sg > 0 ? SW.x1 : -SW.x0, SW.y0, SW.y1), true)
    walls(rend, R, 0, S_EAV, (i) => i === 0 || i === 2)
    const half = (SW.x1 - SW.x0) / 2
    pitched(tile, rend, rect(R[0][0], R[1][0], SW.y0 - 2.5, SW.y1 + 2.5), [false, true, false, true], S_EAV, half, (S_RID - S_EAV) / half, { eave: 0.4 })
    for (const i of [1, 3]) {
      const f = F(R[i], R[(i + 1) % 4])
      cornice(f, S_EAV - 0.45, S_EAV, 0.3)
      const outer = (i === 1) === (sg > 0)
      if (outer) { bays(f, 0.6, f.L - 0.6, 8, 1.35, 1.5, 3.9); bays(f, 0.6, f.L - 0.6, 8, 1.35, 4.9, 7.8) }
      else {
        // the court side shows above the flat link only beside it
        bays(f, 0.6, 8.5, 2, 1.3, 1.5, 3.9, false, true); bays(f, f.L - 8.5, f.L - 0.6, 2, 1.3, 1.5, 3.9, false, true)
        bays(f, 0.6, f.L - 0.6, 8, 1.3, 5.6, 7.8, false, true)
      }
      if (detail) cornice(f, GROUND + 1.0, GROUND + 1.6, 0.1)
    }
  }

  // ===========================================================================
  // FLAT LINK across the middle (5 m), roof in grey.
  prism(rend, rect(-LK.x, LK.x, LK.y0, LK.y1), 0, LINK, { top: grey, skip: (i) => i === 1 || i === 3 })
  for (const [a, b] of [[[-LK.x, LK.y0], [LK.x, LK.y0]], [[LK.x, LK.y1], [-LK.x, LK.y1]]] as [XY, XY][]) {
    const f = F(a, b)
    cornice(f, LINK - 0.35, LINK + 0.15, 0.2)
    bays(f, 0.5, LK.x - 13.5, 3, 1.4, 1.2, 3.8, false, true)
    bays(f, LK.x + 13.5, f.L - 0.5, 3, 1.4, 1.2, 3.8, false, true)
  }

  // ===========================================================================
  // CENTRE BLOCK: front part with the curved pavilion front, rear part with the hip.
  const aStart = -Math.PI / 2 - Math.asin(CW / ARC_R), aEnd = -Math.PI / 2 + Math.asin(CW / ARC_R)
  const nArc = detail ? 16 : 8
  const front = arcPts(ARC_C, ARC_R, aStart, aEnd, nArc) // left to right along the front
  const frontRing: XY[] = [...front, [CW, DC[1]], [-CW, DC[1]]]
  walls(rend, frontRing, 0, C_EAV, (i) => i === nArc + 1) // the back edge lies inside the drum
  const frontHip = frontRing.map((_, i) => i !== nArc + 1)
  pitched(tile, rend, frontRing, frontHip, C_EAV, CW, (C_RID - C_EAV) / CW, { clampX: CW, eave: 0.5 })
  const rearRing: XY[] = rect(-CW, CW, DC[1], C_BACK)
  walls(rend, rearRing, 0, C_EAV, (i) => i === 0)
  pitched(tile, rend, rearRing, [false, true, true, true], C_EAV, CW, (C_RID - C_EAV) / CW, { eave: 0.5 })
  // cornice round both
  strip(sand, [[-CW, DC[1] - 11.5], [-CW, -29.9]].map((p) => p as XY), -0.02, 0.4, C_EAV - 0.6, C_EAV, { ends: false })
  strip(sand, [[CW, -29.9], [CW, DC[1] - 11.5]].map((p) => p as XY), -0.02, 0.4, C_EAV - 0.6, C_EAV, { ends: false })
  strip(sand, front, -0.02, 0.9, C_EAV - 1.1, C_EAV, { ends: false }) // the pavilion's deep curved entablature
  strip(sand, [[CW, DC[1] + 11.5], [CW, C_BACK], [-CW, C_BACK], [-CW, DC[1] + 11.5]], -0.02, 0.4, C_EAV - 0.6, C_EAV, { ends: false })
  // the pavilion front: giant paired columns, three round-headed windows, niches
  const onArc = (x: number, d: number): { p: XY; n: XY; t: XY } => {
    const a = Math.asin(x / ARC_R), n: XY = [Math.sin(a), -Math.cos(a)]
    return { p: [ARC_C[0] + (ARC_R + d) * n[0], ARC_C[1] + (ARC_R + d) * n[1]], n, t: [-n[1], n[0]] }
  }
  for (const x of [-6.6, -2.6, 2.6, 6.6]) {
    const { p, t } = onArc(x, 0.55)
    for (const k of [-0.55, 0.55]) column([p[0] + t[0] * k, p[1] + t[1] * k], detail ? 0.42 : 0.45, COL_B - 0.2, C_EAV - 1.1)
  }
  const arcFace = (x: number) => { const { p, t } = onArc(x, 0); return F([p[0] - t[0] * 1.5, p[1] - t[1] * 1.5], [p[0] + t[0] * 1.5, p[1] + t[1] * 1.5]) }
  for (const x of [-4.6, 0, 4.6]) {
    const f = arcFace(x)
    window(f, f.L / 2, 1.8, 8.5, 12.3, true, 0.25, 0.12)
    // the ground-floor doors behind the colonnade
    const s = f.L / 2
    f.arched(sand, s, 2.6, FLOOR, FLOOR + 3.1, 0.18)
    f.arched(grey, s, 2.0, FLOOR, FLOOR + 3.1, 0.24)
  }
  for (const x of [-8.1, 8.1]) {
    // statue niches on the pavilion's flanks
    const f = arcFace(x * 0.985)
    f.arched(grey, f.L / 2, 0.9, 8.9, 10.9, 0.08)
    f.block(sand, f.L / 2, 0.55, 9.2, 10.9, 0.5, sand, true, 0.08) // the figure as a mass
  }
  // centre block's side windows (to the courts) and rear face
  for (const sg of [-1, 1]) {
    const yA = -19.4, yB = DC[1] - 12.4
    const f = sg > 0 ? F([CW, yA], [CW, yB]) : F([-CW, yB], [-CW, yA])
    bays(f, 0.5, f.L - 0.5, 2, 1.4, 6.0, 9.0, false, true); bays(f, 0.5, f.L - 0.5, 2, 1.4, 10.2, 12.9, false, true)
    const yC = DC[1] + 12.4, yD = 23.0
    const g = sg > 0 ? F([CW, yC], [CW, yD]) : F([-CW, yD], [-CW, yC])
    bays(g, 0.5, g.L - 0.5, 2, 1.4, 6.0, 9.0, false, true); bays(g, 0.5, g.L - 0.5, 2, 1.4, 10.2, 12.9, false, true)
    // eyebrow dormers on the side slopes
    const fs = sg > 0 ? F([CW, -27], [CW, DC[1] - 13]) : F([-CW, DC[1] - 13], [-CW, -27])
    for (const s of [3.0, 7.5, 12]) dormer(fs, s, 1.8, C_EAV, (C_RID - C_EAV) / CW, 1.4)
    const fr = sg > 0 ? F([CW, DC[1] + 13], [CW, 33]) : F([-CW, 33], [-CW, DC[1] + 13])
    for (const s of [4.5, 10.5, 16.5]) dormer(fr, s, 1.8, C_EAV, (C_RID - C_EAV) / CW, 1.4)
  }
  {
    const f = F([CW, C_BACK], [-CW, C_BACK])
    for (const [z0, z1] of [[GROUND + 1.6, GROUND + 2.6], [1.6, 4.6], [6.0, 9.0], [10.2, 12.9]] as [number, number][]) {
      for (const s of [2.0, 5.2, f.L - 5.2, f.L - 2.0]) window(f, s, 1.3, z0, z1)
    }
    // the wall dormer with its pediment over the middle
    const zw = C_EAV + 2.6
    f.block(rend, f.L / 2, 7.0, C_EAV - 0.6, zw, 0.08, null, false, -3.2)
    window(f, f.L / 2 - 1.5, 1.1, C_EAV + 0.3, zw - 0.5, false, 0.18, 0.08)
    window(f, f.L / 2 + 1.5, 1.1, C_EAV + 0.3, zw - 0.5, false, 0.18, 0.08)
    window(f, f.L / 2, 1.4, 7.0, 12.2, false, 0.3)
    // pediment: a triangle and its roof back into the hip
    const P = f.P, s0 = f.L / 2 - 3.6, s1 = f.L / 2 + 3.6, sm = f.L / 2, zp = zw + 1.9
    poly(sand, [P(s0, zw, 0.3), P(s1, zw, 0.3), P(sm, zp, 0.3)], f.N)
    poly(sand, [P(s0, zw - 0.35, 0.3), P(s1, zw - 0.35, 0.3), P(s1, zw, 0.3), P(s0, zw, 0.3)], f.N)
    poly(sand, [P(s0, zw - 0.35, -3.2), P(s1, zw - 0.35, -3.2), P(s1, zw - 0.35, 0.3), P(s0, zw - 0.35, 0.3)], [0, 0, -1])
    poly(tile, [P(s0, zw, 0.3), P(sm, zp, 0.3), P(sm, zp, -5.0), P(s0, zw, -5.0)], [-f.t[0], -f.t[1], 1])
    poly(tile, [P(sm, zp, 0.3), P(s1, zw, 0.3), P(s1, zw, -5.0), P(sm, zp, -5.0)], [f.t[0], f.t[1], 1])
    for (const s of [s0, s1]) f.block(rend, s, 0.01, zw - 0.35, zw, 0.3, null, false, -3.2) // closes the ends
    // chimney
    const c = P(f.L / 2 + 5.5, 0, -7.5)
    prism(rend, rect(c[0] - 0.5, c[0] + 0.5, c[1] - 0.8, c[1] + 0.8), C_RID - 3.0, C_RID + 0.6, { top: sand })
  }

  // ===========================================================================
  // THE DRUM AND DOME.
  {
    const ph = Math.PI / ND
    cyl(rend, DC, DR, DR, 0, D_GAL, ND, sand, ph)
    // gallery balustrade, upper drum, cornice, attic
    const nb = detail ? 48 : 24
    for (let i = 0; i < nb; i++) {
      const a0 = (2 * Math.PI * i) / nb, a1 = (2 * Math.PI * (i + 1)) / nb
      const p0: XY = [DC[0] + (DR + 0.05) * Math.cos(a0), DC[1] + (DR + 0.05) * Math.sin(a0)], p1: XY = [DC[0] + (DR + 0.05) * Math.cos(a1), DC[1] + (DR + 0.05) * Math.sin(a1)]
      const f = F(p0, p1)
      if (detail) balustrade(f, 0, f.L, D_GAL, D_GAL + 1.05, 0, 0.35)
      else {
        // a plain ring: outer face, inner face, top
        const q0: XY = [DC[0] + (DR - 0.3) * Math.cos(a0), DC[1] + (DR - 0.3) * Math.sin(a0)], q1: XY = [DC[0] + (DR - 0.3) * Math.cos(a1), DC[1] + (DR - 0.3) * Math.sin(a1)]
        const am = (a0 + a1) / 2, z0 = D_GAL, z1 = D_GAL + 1.05
        poly(sand, [[p0[0], p0[1], z0], [p1[0], p1[1], z0], [p1[0], p1[1], z1], [p0[0], p0[1], z1]], [Math.cos(am), Math.sin(am), 0])
        poly(sand, [[q0[0], q0[1], z0], [q1[0], q1[1], z0], [q1[0], q1[1], z1], [q0[0], q0[1], z1]], [-Math.cos(am), -Math.sin(am), 0])
        poly(sand, [[q0[0], q0[1], z1], [q1[0], q1[1], z1], [p1[0], p1[1], z1], [p0[0], p0[1], z1]], [0, 0, 1])
      }
    }
    revolve(sand, DC, [[DR + 0.35, D_GAL - 0.6], [DR + 0.35, D_GAL - 0.05]], ND, ph, true) // gallery slab edge
    cyl(rend, DC, UR, UR, D_GAL - 0.05, D_UP, ND, null, ph)
    revolve(sand, DC, [[UR + 0.45, D_UP], [UR + 0.45, D_COR], [DOME_R + 0.15, D_COR]], ND, ph, true)
    // the dome: a flattened hemisphere with a small top ring
    const nr = detail ? 10 : 6, prof: [number, number][] = []
    for (let k = 0; k <= nr; k++) {
      const a = (Math.PI / 2) * (k / nr) * 0.93
      prof.push([DOME_R * Math.cos(a), D_COR + (D_TOP - 0.4 - D_COR) * Math.sin(a) / Math.sin((Math.PI / 2) * 0.93)])
    }
    prof.push([0.9, D_TOP - 0.4], [0.9, D_TOP], [0, D_TOP + 0.01])
    revolve(cu, DC, prof, ND, ph, false)
    if (detail) {
      // ribs on the dome, 0.06 m proud
      const nRib = 32
      for (let i = 0; i < nRib; i++) {
        const th = (2 * Math.PI * i) / nRib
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
    // drum windows: 16 bays; lower rows only where the drum shows over the link, beside the centre block
    const NB = 16
    for (let i = 0; i < NB; i++) {
      const th = (2 * Math.PI * (i + 0.5)) / NB
      const c: XY = [DC[0] + DR * Math.cos(th), DC[1] + DR * Math.sin(th)]
      const tx = -Math.sin(th), ty = Math.cos(th)
      const f = F([c[0] - tx * 1.2, c[1] - ty * 1.2], [c[0] + tx * 1.2, c[1] + ty * 1.2])
      const ax = Math.abs(c[0])
      if (ax > CW + 1.0) {
        if (detail) for (const [z0, z1] of [[5.8, 8.0], [8.9, 11.1], [12.0, 14.2], [15.1, 17.3]] as [number, number][]) {
          for (const k of [-0.6, 0.6]) f.quad(win, f.L / 2 + k, 0.95, z0, z1, 0.3)
          f.quad(sand, f.L / 2, 2.4, z0 - 0.22, z1 + 0.22, 0.24)
        }
        else {
          f.quad(sand, f.L / 2, 2.4, 5.6, 11.3, 0.24); f.quad(win, f.L / 2, 1.9, 5.8, 11.1, 0.3)
          f.quad(sand, f.L / 2, 2.4, 11.8, 17.5, 0.24); f.quad(win, f.L / 2, 1.9, 12.0, 17.3, 0.3)
        }
      } else if (ax > 3.4) {
        if (detail) for (const k of [-0.6, 0.6]) f.quad(win, f.L / 2 + k, 0.95, 17.0, 18.8, 0.3)
        else f.quad(win, f.L / 2, 1.9, 17.0, 18.8, 0.3)
      }
      // the upper drum: round-headed windows in threes
      const cu2: XY = [DC[0] + UR * Math.cos(th), DC[1] + UR * Math.sin(th)]
      const g = F([cu2[0] - tx * 1.4, cu2[1] - ty * 1.4], [cu2[0] + tx * 1.4, cu2[1] + ty * 1.4])
      if (detail) for (const k of [-0.75, 0, 0.75]) g.arched(win, g.L / 2 + k, 0.55, 20.6, 22.3, 0.28)
      else g.arched(win, g.L / 2, 2.1, 20.6, 22.0, 0.28)
    }
  }

  // ===========================================================================
  // THE PAVILION LANTERN on the front ridge.
  {
    const c: XY = [0, -22.2], zr = C_RID - 0.3
    const n = detail ? 8 : 6
    cyl(cu, c, 1.25, 1.25, zr - 1.2, zr + 1.5, n, cu, Math.PI / n)
    if (detail) for (let i = 0; i < n; i++) {
      const th = (2 * Math.PI * (i + 0.5)) / n
      const p0: XY = [c[0] + 1.3 * Math.cos(th - 0.25), c[1] + 1.3 * Math.sin(th - 0.25)], p1: XY = [c[0] + 1.3 * Math.cos(th + 0.25), c[1] + 1.3 * Math.sin(th + 0.25)]
      poly(win, [[p0[0], p0[1], zr + 0.2], [p1[0], p1[1], zr + 0.2], [p1[0], p1[1], zr + 1.2], [p0[0], p0[1], zr + 1.2]], [Math.cos(th), Math.sin(th), 0])
    }
    revolve(cu, c, [[1.45, zr + 1.5], [1.45, zr + 1.7], [1.0, zr + 2.4], [0.45, zr + 2.9], [0.25, zr + 3.3], [0.35, zr + 3.6], [0.1, zr + 4.5], [0.02, zr + 4.6]], n, Math.PI / n)
  }

  // ===========================================================================
  // THE COLONNADE along the front, its terrace and balustrade.
  {
    const inner: XY[] = [[FW.x, FW.y0], [CW, FW.y0], ...[...front].reverse(), [-CW, FW.y0], [-FW.x, FW.y0]]
    // ring: outer line left to right, then the inner line right to left
    const ring: XY[] = [...COL_OUT, ...inner]
    const outerN = COL_OUT.length
    const skipInner = (i: number) => i >= outerN - 1 // the inner edges lie on walls; the two ends too
    const R = orient(ring, true)
    const flip = R !== ring
    const sk = (i: number) => { const k = flip ? ring.length - 2 - i : i; return skipInner(((k % ring.length) + ring.length) % ring.length) }
    // floor (with steps out front), entablature slab, terrace top
    prism(sand, ring, COL_E0, COL_T, { top: grey, bottom: sand, skip: sk })
    prism(grey, ring, 0, FLOOR, { top: grey, skip: sk })
    strip(grey, COL_OUT, 0, 0.8, 0, FLOOR * 0.5, { top: grey, bottom: false })
    strip(grey, COL_OUT, 0.8, 1.6, 0, FLOOR * 0.17, { top: grey, bottom: false, ends: false })
    // balustrade on the outer edge
    if (detail) {
      strip(sand, COL_OUT, -0.4, 0.02, COL_T, COL_T + 0.22, { bottom: false, back: true })
      strip(sand, COL_OUT, -0.44, 0.06, COL_B - 0.18, COL_B, { back: true })
      const step = 0.45
      for (let x = -FW.x + 0.3; x <= FW.x - 0.3 + 1e-6; x += step) {
        const { p, n } = onLine(COL_OUT, Math.max(-FW.x + 0.01, Math.min(FW.x - 0.01, x)))
        const c: XY = [p[0] - n[0] * 0.19, p[1] - n[1] * 0.19]
        cyl(sand, c, 0.08, 0.08, COL_T + 0.22, COL_B - 0.18, 4, null, Math.PI / 4)
      }
      strip(sand, COL_OUT, 0, 0.2, COL_E0 + 0.55, COL_T, { ends: false }) // cornice lip
    } else strip(sand, COL_OUT, -0.4, 0.02, COL_T, COL_B, { back: true })
    // paired columns
    for (const x of [-19.2, -15.6, -12.0, -7.2, -2.8, 2.8, 7.2, 12.0, 15.6, 19.2]) {
      const { p, n, t } = onLine(COL_OUT, x)
      const c: XY = [p[0] - n[0] * 0.55, p[1] - n[1] * 0.55]
      for (const k of [-0.5, 0.5]) column([c[0] + t[0] * k, c[1] + t[1] * k], 0.34, FLOOR, COL_E0)
    }
    // half columns against the pavilions at the ends
    for (const x of [-FW.x + 0.45, FW.x - 0.45]) {
      const { p, n } = onLine(COL_OUT, x)
      column([p[0] - n[0] * 0.55, p[1] - n[1] * 0.55], 0.34, FLOOR, COL_E0)
    }
  }
  return { rend, sand, tile, cu, win, grey }
}

// Night: the front (pavilion and colonnade) floodlit, brightest low; nothing else.
const frontLight = (p: V3, n: V3) => {
  if (p[1] > -18 || n[2] > 0.7) return 0
  const s = Math.max(0, Math.min(1, (-18 - p[1]) / 10))
  return s * Math.max(0.3, 1 - p[2] / 24)
}

if (import.meta.main) {
  for (const detail of [false, true]) {
    const m = build(detail)
    // stand the building on the park at the rear: everything rises by BASE except what touches z = 0, which runs down to it
    for (const part of Object.values(m)) for (let i = 1; i < part.pos.length; i += 3) if (Math.abs(part.pos[i]) > 1e-6) part.pos[i] += BASE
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
