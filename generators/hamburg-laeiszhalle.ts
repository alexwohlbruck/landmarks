/**
 * Laeiszhalle (Musikhalle Hamburg), Johannes-Brahms-Platz, Hamburg-Neustadt:
 * the concert hall of 1904-08 by Martin Haller and Emil Meerwein, a
 * neo-baroque block of deep red-brown brick with light sandstone dressings,
 * grey slate mansard roofs trimmed with verdigris copper, and copper lanterns.
 * One building as OSM maps it (way/257675372): the front pavilion and its two
 * quarter-round bays on the Johannes-Brahms-Platz, the great hall behind
 * them with a segmental-gabled pavilion at each corner, and the Kleine Halle
 * block to the north-east with its domed bay on the Gorch-Fock-Wall and its
 * segmental-gabled entrance pavilion on the Dammtorwall. Original procedural
 * geometry, CC0-1.0.
 *
 * bun generators/hamburg-laeiszhalle.ts
 * Writes models/hamburg-laeiszhalle.glb (Low) and
 * models/hamburg-laeiszhalle.detail.glb (High).
 *
 * Model frame: x, y, z metres, z up, turned to the catalog bearing 43.9 (the
 * length-weighted direction of the OSM outline's edges), so +y points
 * north-east along the building's axis, from the front on the
 * Johannes-Brahms-Platz (y = -48.6) to the Kleine Halle's end (y = 46.6), and
 * +x points south-east, to the Dammtorwall side; -x is the Gorch-Fock-Wall
 * side. Origin = the area centroid of way/257675372: 9.981095 E, 53.556080 N.
 *
 * Identity: way/257675372 is building=yes, name "Laeiszhalle Musikhalle
 * Hamburg", architect Haller; Meerwein, start_date 1904, dsa Baudenkmal 29179,
 * wikidata Q881121. It has no building:part inside it. The building=roof
 * way/1357562103 in front of the main doors is the glass entrance canopy,
 * which the model draws, so it is in `replaces` too.
 *
 * What makes it the Laeiszhalle, and how each is drawn
 * 1. The front pavilion on the Johannes-Brahms-Platz: three tall
 *    round-headed windows with cartouche oculi, a sandstone entablature and
 *    attic balustrade, the bell-shaped cartouche gable with two volutes and
 *    the copper putti and lyre, and its tall slate pavilion roof (a mansard with copper eye
 *    dormers under a steep pyramid with one eye dormer) crowned by a square
 *    copper lantern with a railing and a flagpole.
 * 2. The two quarter-round bays either side of it, lower, with a balcony on
 *    iron brackets, round-headed windows and a balustrade, and the iron and
 *    glass canopy over the three main doors, hung on scrolled brackets.
 * 3. Deep red-brown brick against light sandstone, grey slate, and the green
 *    copper of the curbs, ridges, dormers and lanterns.
 * 4. The great hall's long mansard roof with its row of copper-framed
 *    dormers, the iron cresting round its flat top, the copper lanterns on
 *    the top's four corners and the big glass skylight; on the corner
 *    pavilions bell gables in a stone moulding under copper, each before a
 *    small mansard of its own with a finial; small copper turrets on the
 *    bays' outer corners.
 * 5. The Kleine Halle block: mansard roofs with dormers, the domed bay with
 *    its bell-shaped slate roof and copper lantern on the Gorch-Fock-Wall,
 *    flanked by two tall chimneys, and the segmental-gabled entrance pavilion
 *    with three doors under an iron canopy on the Dammtorwall.
 *
 * Sources
 * - OSM, (c) OpenStreetMap contributors, ODbL: the outline way/257675372 (the
 *   plan, the front pavilion's chamfers, the quarter-round bays, the corner
 *   pavilions' projections, the domed bay, the entrance pavilion on the
 *   Dammtorwall) and the canopy way/1357562103. No heights are tagged.
 * - LGV Hamburg orthophoto 2024 (DOP 20 cm, "DOP Zeitreihe belaubt"),
 *   Freie und Hansestadt Hamburg, LGV, Datenlizenz Deutschland Namensnennung
 *   2.0 (dl-de/by-2-0), https://geodienste.hamburg.de/wms_dop_zeitreihe_belaubt:
 *   the roof plan (turned into this frame with the 0.79 deg grid convergence):
 *   the hall's mansard ring and flat top (x +-11, y -25..4.7), the skylight
 *   (x -7..6.5, y -20.5..-0.7), the copper lanterns on the top's corners, the
 *   front pavilion's roof and lantern, the turrets on the bays' corners, the
 *   Kleine Halle's hipped rear roof and flatter front roof, the domed bay
 *   (centre -19.4, 31.9, radius 4).
 * - The LoD2-DE service (api.hamburg.de) timed out on every try during this
 *   build (2026-12-18), so no LoD2 height was used (a doubt; see below).
 * - Map terrain: Mapterhorn z15 via tools/terrain.ts. Here it is a surface
 *   model with a hump of up to 10 m over the building, not ground; the photos
 *   show a level site (see Ground).
 * - Published (https://de.wikipedia.org/wiki/Laeiszhalle): built 1904-08 by
 *   Martin Haller and Emil Meerwein, a gift of Carl Heinrich Laeisz and
 *   Sophie Christine Laeisz; neo-baroque; the great hall and the small hall.
 * - Photos (Wikimedia Commons), opened and compared:
 *   "Laeisz-Halle (Hamburg-Neustadt).1.29179.ajb" and ".2.", Ajepbah, CC BY-SA 3.0 de (front, frontal, 2014)
 *     https://commons.wikimedia.org/wiki/File:Laeisz-Halle_(Hamburg-Neustadt).1.29179.ajb.jpg
 *     https://commons.wikimedia.org/wiki/File:Laeisz-Halle_(Hamburg-Neustadt).2.29179.ajb.jpg
 *   "Laeiszhalle.Hamburg.vom.Johannes-Brahms-Platz", Membeth, CC0 (front, 2018)
 *     https://commons.wikimedia.org/wiki/File:Laeiszhalle.Hamburg.vom.Johannes-Brahms-Platz.jpg
 *   "Hamburg - Laeiszhalle", Fred Romero, CC BY 2.0 (front and the south-east bay)
 *     https://commons.wikimedia.org/wiki/File:Hamburg_-_Laeiszhalle.jpg
 *   "Hamburg Laeiszhalle 2010", Andreas Praefcke, CC BY 3.0 (front pavilion)
 *     https://commons.wikimedia.org/wiki/File:Hamburg_Laeiszhalle_2010.jpg
 *   "Laeisz-Halle (Hamburg-Neustadt).3.29179.ajb", Ajepbah, CC BY-SA 3.0 de (the Dammtorwall side, frontal)
 *     https://commons.wikimedia.org/wiki/File:Laeisz-Halle_(Hamburg-Neustadt).3.29179.ajb.jpg
 *   "Hh-musikhalle", Staro1, CC BY-SA 3.0 (the Dammtorwall side)
 *     https://commons.wikimedia.org/wiki/File:Hh-musikhalle.jpg
 *   "Laeiszhalle Hamburg -- Außenansicht bei Tage", Misburg3014, CC BY-SA 3.0 (the Gorch-Fock-Wall side from the west)
 *     https://commons.wikimedia.org/wiki/File:Laeiszhalle_Hamburg_--_Au%C3%9Fenansicht_bei_Tage.JPG
 *   "Laeiszhalle Ansicht Gorch-Fock-Wall" and (2) to (7), Pauli-Pirat, CC BY-SA 4.0 (the Gorch-Fock-Wall side, 2016);
 *   "Eingangsdetail Laeiszhalle", Pauli-Pirat, CC BY-SA 4.0 (the front canopy's wall brackets)
 *     https://commons.wikimedia.org/wiki/File:Laeiszhalle_Ansicht_Gorch-Fock-Wall.jpg
 *     https://commons.wikimedia.org/wiki/File:Laeiszhalle_Ansicht_Gorch-Fock-Wall_(3).JPG
 *     https://commons.wikimedia.org/wiki/File:Laeiszhalle_Ansicht_Gorch-Fock-Wall_(5).jpg
 *     https://commons.wikimedia.org/wiki/File:Laeiszhalle_Ansicht_Gorch-Fock-Wall_(6).jpg
 *   "Hamburg Laeiszhalle DS598n", AltSylt, CC BY-SA 4.0 (the entrance pavilion on the Dammtorwall)
 *     https://commons.wikimedia.org/wiki/File:Hamburg_Laeiszhalle_DS598n.jpg
 *   "Laeisz-Halle (Hamburg-Neustadt).Detail.29179.ajb", Ajepbah, CC BY-SA 3.0 de (the copper putti and lyre)
 *     https://commons.wikimedia.org/wiki/File:Laeisz-Halle_(Hamburg-Neustadt).Detail.29179.ajb.jpg
 *   "20230317 Laeiszhalle", Flocci Nivis, CC BY 4.0 (front, telephoto, for heights)
 *     https://commons.wikimedia.org/wiki/File:20230317_Laeiszhalle.jpg
 *   "Laeiszhalle Hamburg -- Außenansicht bei Nacht", Misburg3014, CC BY-SA 3.0 (front at night)
 *     https://commons.wikimedia.org/wiki/File:Laeiszhalle_Hamburg_--_Au%C3%9Fenansicht_bei_Nacht.JPG
 *
 * Measured / published / estimated
 * - Plan: OSM, symmetrised about x = 0 where the building is symmetric (front
 *   pavilion half width 8.35 and front 6.2, bays on circles of radius 8.6
 *   about x = +-8.8, y = -34.55). The corner pavilions keep OSM's own
 *   projections (-23.0 and 23.9 at the front, -22.8 at the rear); OSM draws
 *   the rear one on the Dammtorwall side flush, drawn here 0.35 m proud.
 * - Heights, estimated from the frontal photos, all above the plaza and the
 *   pavements (the site is level): scaled by the OSM widths of the front
 *   pavilion (16.7 m, ".1.ajb") and of the long side between the pavilions
 *   (27.3 m, ".3.ajb"), with the distance of recessed roofs allowed for, and
 *   fitted by perspective renders against the photos:
 *   hall long sides (".3.ajb"): plinth band 2.0, ground windows 2.5-4.7,
 *   string course 4.9-5.25, upper windows 5.6-9.0, cornice 10.9, balustrade
 *   12.1; hall mansard curb 15.8, flat top 20.0, then cresting and the
 *   corner lanterns; corner pavilions: cornice 13.8, bell gables to 16.5,
 *   the small mansards' curb 17.1, apex 18.5; front pavilion (telephoto "20230317 Laeiszhalle"): balconies 5.75,
 *   entablature 12.8-14.0, attic 15.6, cartouche and putti to about 18,
 *   mansard curb 18.9, pyramid to the lantern at 23.8, lantern 25.0, railing
 *   25.9, flagpole 32; bay turrets from 10.9; Kleine Halle cornice 11.0,
 *   mansard curb 14.6-14.8,
 *   rear ridge 18.0, domed bay's lantern to 18.8, chimneys 19.5; entrance
 *   pavilion cornice 11.0, gable to 14.1; canopies at 4.2-4.5.
 *   No LoD2 height was available (service down): re-measure when it is up.
 * - Ornament is simplified: the lettering in the front cartouche, the
 *   cartouches over the windows, the garland panels and the reliefs on the
 *   domed bay are plain blocks or left out; the domed bay's gable over the
 *   big window is not drawn.
 * - Bays and openings from the photos: the front's three windows and doors,
 *   the bays' three windows a floor, the long sides' seven bays with
 *   balconies on the middle three, the pavilions' door with oculi and two
 *   tall windows, the Kleine Halle's three floors of windows.
 * - Not in any photo: the north-east end (y = 46.6) and the roof of the
 *   Kleine Halle's middle (plan from the orthophoto only). The end is drawn
 *   with the same window rows as its sides, plain (a doubt).
 * - Colours from daylight photos, pulled to the palette's lightness: brick
 *   #8f574c (sampled #ac7561 sunlit, #724136 shaded), sandstone #e6dccb,
 *   slate #8d9194 (sampled #7e807f-#959a9a), copper verdigris #7fae9d
 *   (sampled #87b8b6 on the turrets; the curbs and lanterns read the same
 *   green in the 2014-2018 photos), doors and cresting in the slate.
 *
 * Position. Checked 2026-12-22 against the OSM outline and the 2024
 * orthophoto: the model's outline lies on way/257675372 (within about 1 m;
 * the rear pavilion on the Dammtorwall is the largest step), and both lie on
 * the building in the photo.
 *
 * Ground and LIFT. The city's survey (DGM1) shows a nearly level site: the
 * streets round the building vary by 2.7 m, the plaza by less than 1 m. The
 * map's Mapterhorn terrain is a surface model with a false hump of up to
 * 12 m here, highest on the Dammtorwall side behind the hall, lowest at the
 * plaza's east corner. So the street is drawn at LIFT = 6.7 m above y = 0, and
 * everything belongs to that level. Below it, where the drawn ground lies
 * lower, the building's own foot is carried on down: the pale stone course
 * at the street line, under it the banded brick of the real ground floor,
 * and stone steps with cheeks from the doors to the drawn ground (not on
 * the Dammtorwall, where the hump stands at the doors). In
 * reality the doors are level with the pavement; those steps answer the
 * map's ground, not a photo (the real steps on the plaza and on the
 * Dammtorwall side are lower and stand a little way off).
 * On the site's terrain the three doors on the Dammtorwall and the rear door
 * beside them still lose up to 1 m of their 3.7 m, and four basement windows
 * there are cut by the hump.
 *
 * Night: the front (pavilion and bays) is floodlit in "Außenansicht bei
 * Nacht": brick and sandstone on the front carry _FLOODLIGHT, brightest low;
 * windows glow; the skylight and canopies stay dark.
 */
import { Part, writeGlb, type MaterialSpec, type V3 } from './mesh'
import { PALETTE, finish } from './palette'

type XY = [number, number]

// ===== Heights (over the street; build() raises everything by LIFT) ===========
const LIFT = 6.7 // the street over y = 0 (see Ground)
const FOOT = -LIFT // y = 0, the foot of every wall
const H_COR = 10.9, H_BAL = 12.1 // hall and bays: cornice, balustrade
const P_ENT = 12.8, P_COR = 14.0, P_ATT = 15.6 // front pavilion
const C_COR = 13.8, C_RISE = 2.0 // corner pavilions
const N_COR = 11.0 // Kleine Halle
const M_CURB = 15.8, M_TOP = 20.0 // hall mansard
const MTX = 11, MTY0 = -25, MTY1 = 4.7 // hall mansard's flat top

/** Where steps end, below the street: 0.6 m under the ground the map draws there (g, m over y = 0 before the steps were added). */
const DROP = 1.25 // the steps' toes lower y = 0 by this much
const stepEnd = (g: number) => Math.min(-0.6, g + DROP - LIFT - 0.6)

// ===== Plan ==================================================================
const HX0 = -22.15, HX1 = 22.15, HY0 = -32.4, HY1 = 13.0 // the hall
const PW = 8.35, PF = 6.2, PY0 = -48.6, PYC = -46.45, PY1 = -32.4 // front pavilion
const BC: XY = [8.8, -34.55], BR = 8.6, BSTEP = 19.5 // bays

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
/** Each edge of a ring moved out by o (out = right of the direction of travel) and mitred. */
function offset(ring: XY[], o: number): XY[] {
  const n = ring.length
  const offs = ring.map((a, i) => {
    const b = ring[(i + 1) % n], l = Math.hypot(b[0] - a[0], b[1] - a[1]), nn: XY = [(b[1] - a[1]) / l, -(b[0] - a[0]) / l]
    return [[a[0] + nn[0] * o, a[1] + nn[1] * o], [b[0] + nn[0] * o, b[1] + nn[1] * o]] as [XY, XY]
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
/** A convex polygon, wound to face `out`. */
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
    if (Math.hypot(cr[0], cr[1], cr[2]) > 1e-7) part.tri(a, b, c)
  }
}
/** A flat cap over a simple ring. */
function cap(part: Part, ring: XY[], z: number, up = true) {
  for (const t of triangulate(ring)) poly(part, t.map(([x, y]): V3 => [x, y, z]), [0, 0, up ? 1 : -1])
}
/** Walls along a ring (counter-clockwise) from z0 to z1, facing out. */
function walls(part: Part, ring: XY[], z0: number, z1: number, skip: (i: number) => boolean = () => false) {
  ring.forEach((a, i) => {
    if (skip(i)) return
    const b = ring[(i + 1) % ring.length]
    poly(part, [[a[0], a[1], z0], [b[0], b[1], z0], [b[0], b[1], z1], [a[0], a[1], z1]], [b[1] - a[1], a[0] - b[0], 0])
  })
}
/** A closed prism over a ring (any winding). */
function prism(part: Part, ring0: XY[], z0: number, z1: number, top: Part | null = part, bottom = false) {
  const ring = orient(ring0, true)
  walls(part, ring, z0, z1)
  if (top) cap(top, ring, z1, true)
  if (bottom) cap(part, ring, z0, false)
}
/** A band round a ring: from offset o0 to o1 (out of the wall), z0 to z1. */
function band(part: Part, ring: XY[], o0: number, o1: number, z0: number, z1: number, opts: { top?: Part | null; bottom?: boolean; skip?: (i: number) => boolean } = {}) {
  const Ao = offset(ring, o0), Bo = offset(ring, o1), n = ring.length
  for (let i = 0; i < n; i++) {
    if (opts.skip?.(i)) continue
    const j = (i + 1) % n, a = ring[i], b = ring[j]
    const out: V3 = [b[1] - a[1], a[0] - b[0], 0]
    poly(part, [[Bo[i][0], Bo[i][1], z0], [Bo[j][0], Bo[j][1], z0], [Bo[j][0], Bo[j][1], z1], [Bo[i][0], Bo[i][1], z1]], out)
    const tp = opts.top === undefined ? part : opts.top
    if (tp) poly(tp, [[Ao[i][0], Ao[i][1], z1], [Ao[j][0], Ao[j][1], z1], [Bo[j][0], Bo[j][1], z1], [Bo[i][0], Bo[i][1], z1]], [0, 0, 1])
    if (opts.bottom !== false) poly(part, [[Ao[i][0], Ao[i][1], z0], [Ao[j][0], Ao[j][1], z0], [Bo[j][0], Bo[j][1], z0], [Bo[i][0], Bo[i][1], z0]], [0, 0, -1])
  }
}
/** A band along an open polyline (ring order, out = right): front at o1, top and bottom from o0, end caps. */
function strip(part: Part, pts: XY[], o0: number, o1: number, z0: number, z1: number, opts: { top?: Part | null; bottom?: boolean; back?: boolean } = {}) {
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
  for (const [i, j] of [[0, 1], [n - 1, n - 2]]) {
    const d: V3 = [pts[i][0] - pts[j][0], pts[i][1] - pts[j][1], 0]
    poly(part, [[A[i][0], A[i][1], z0], [B[i][0], B[i][1], z0], [B[i][0], B[i][1], z1], [A[i][0], A[i][1], z1]], d)
  }
}
const rect = (x0: number, x1: number, y0: number, y1: number): XY[] => [[x0, y0], [x1, y0], [x1, y1], [x0, y1]]
const ring3 = (r: XY[], z: number): V3[] => r.map(([x, y]): V3 => [x, y, z])
/** A hipped roof over a rectangle (ccw ring of 4), the ridge along the longer sides. */
function hip(part: Part, r: XY[], z0: number, rise: number) {
  const [p0, p1, p2, p3] = orient(r, true)
  const l01 = Math.hypot(p1[0] - p0[0], p1[1] - p0[1]), l12 = Math.hypot(p2[0] - p1[0], p2[1] - p1[1])
  const c: XY = [(p0[0] + p2[0]) / 2, (p0[1] + p2[1]) / 2]
  const longAx: XY = l01 >= l12 ? [(p1[0] - p0[0]) / l01, (p1[1] - p0[1]) / l01] : [(p2[0] - p1[0]) / l12, (p2[1] - p1[1]) / l12]
  const half = Math.abs(l01 - l12) / 2
  const r0: V3 = [c[0] - longAx[0] * half, c[1] - longAx[1] * half, z0 + rise], r1: V3 = [c[0] + longAx[0] * half, c[1] + longAx[1] * half, z0 + rise]
  const P = [p0, p1, p2, p3].map(([x, y]): V3 => [x, y, z0])
  const near = (q: V3) => (Math.hypot(q[0] - r0[0], q[1] - r0[1]) < Math.hypot(q[0] - r1[0], q[1] - r1[1]) ? r0 : r1)
  for (let i = 0; i < 4; i++) {
    const a = P[i], b = P[(i + 1) % 4], ra = near(a), rb = near(b)
    const mid: V3 = [(a[0] + b[0]) / 2 - c[0], (a[1] + b[1]) / 2 - c[1], 0.01]
    const out: V3 = [mid[0], mid[1], Math.hypot(mid[0], mid[1])]
    if (ra === rb) poly(part, [a, b, ra], out)
    else poly(part, [a, b, rb, ra], out)
  }
}
/** A vertical cylinder (or frustum) of n sides; optional caps. */
function cyl(part: Part, c: XY, r0: number, r1: number, z0: number, z1: number, n: number, topCap: Part | null = part, ph = 0, bottom = false) {
  const ring = (r: number, z: number): V3[] => Array.from({ length: n }, (_, i) => [c[0] + r * Math.cos(ph + (2 * Math.PI * i) / n), c[1] + r * Math.sin(ph + (2 * Math.PI * i) / n), z])
  part.loft([ring(r0, z0), ring(r1, z1)])
  if (topCap && r1 > 1e-6) poly(topCap, ring(r1, z1), [0, 0, 1])
  if (bottom && r0 > 1e-6) poly(part, ring(r0, z0), [0, 0, -1])
}
/** A solid of revolution from a profile [[r, z], ...] bottom to top, closed at both ends. */
function revolve(part: Part, c: XY, prof: [number, number][], n: number, ph = 0, bottom = true) {
  const rings = prof.map(([r, z]) => Array.from({ length: n }, (_, i): V3 => [c[0] + Math.max(r, 1e-4) * Math.cos(ph + (2 * Math.PI * i) / n), c[1] + Math.max(r, 1e-4) * Math.sin(ph + (2 * Math.PI * i) / n), z]))
  part.loft(rings)
  const top = prof[prof.length - 1]
  if (top[0] > 1e-3) poly(part, rings[rings.length - 1], [0, 0, 1])
  if (bottom && prof[0][0] > 1e-3) poly(part, rings[0], [0, 0, -1])
}

// ===== Faces =================================================================
/** A wall face from a to b (counter-clockwise ring order); s runs along it, d out of it. */
function face(a: XY, b: XY, ARC: number) {
  const Lf = Math.hypot(b[0] - a[0], b[1] - a[1]), t: XY = [(b[0] - a[0]) / Lf, (b[1] - a[1]) / Lf], o: XY = [t[1], -t[0]]
  const P = (s: number, h: number, d = 0): V3 => [a[0] + t[0] * s + o[0] * d, a[1] + t[1] * s + o[1] * d, h]
  const N: V3 = [o[0], o[1], 0]
  const quad = (part: Part, s: number, w: number, h0: number, h1: number, d = 0.06) =>
    poly(part, [P(s - w / 2, h0, d), P(s + w / 2, h0, d), P(s + w / 2, h1, d), P(s - w / 2, h1, d)], N)
  /** A round-headed (k = 1) or segmental (k < 1: rise / half width) outline. */
  const arch = (s: number, w: number, h0: number, spring: number, d: number, k = 1, n = ARC): V3[] => {
    const pts: V3[] = [P(s - w / 2, h0, d), P(s + w / 2, h0, d)]
    if (k < 0.999 && n < 6) pts.push(P(s + w / 2, spring + (k * w) / 2, d), P(s - w / 2, spring + (k * w) / 2, d)) // the Low model draws a flat head
    else if (k >= 0.999) for (let i = 0; i <= n; i++) pts.push(P(s + (w / 2) * Math.cos((Math.PI * i) / n), spring + (w / 2) * Math.sin((Math.PI * i) / n), d))
    else {
      const hw = w / 2, rise = k * hw, R = (hw * hw + rise * rise) / (2 * rise), zc = spring + rise - R, a0 = Math.asin(hw / R)
      const m = 4
      for (let i = 0; i <= m; i++) { const th = -a0 + (2 * a0 * i) / m; pts.push(P(s + R * Math.sin(-th), zc + R * Math.cos(th), d)) }
    }
    return pts
  }
  const arched = (part: Part, s: number, w: number, h0: number, spring: number, d = 0.06, k = 1) => poly(part, arch(s, w, h0, spring, d, k), N)
  /** A box proud of the face: front, ends, top and underside. */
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

// ===== The model =============================================================
function build(detail: boolean) {
  const brick = new Part(), sand = new Part(), slate = new Part(), cu = new Part(), win = new Part(), glass = new Part()
  const ARC = detail ? 8 : 5
  const F = (a: XY, b: XY) => face(a, b, ARC)
  const CYL = detail ? 12 : 5

  // ---- reusable pieces ------------------------------------------------------
  /** A window with a sandstone surround: flat, round (k=1) or segmental head. */
  function window(f: Face, s: number, w: number, z0: number, z1: number, k = 0, sur = 0.3, d0 = 0) {
    const spring = k > 0 ? z1 - (k >= 0.999 ? w / 2 : (k * w) / 2) : z1
    if (k > 0) {
      f.arched(sand, s, w + 2 * sur, z0 - sur, spring, d0 + 0.06, k)
      f.arched(win, s, w, z0, spring, d0 + 0.12, k)
    } else {
      f.quad(sand, s, w + 2 * sur, z0 - sur, z1 + sur, d0 + 0.06)
      f.quad(win, s, w, z0, z1, d0 + 0.12)
    }
    if (detail) {
      // sill and keystone, and a transom bar on tall windows
      f.block(sand, s, w + 2 * sur + 0.1, z0 - sur - 0.18, z0 - sur + 0.04, d0 + 0.22, sand, true, d0)
      f.block(sand, s, 0.5, z1 - 0.05, z1 + sur + 0.15, d0 + 0.22, sand, true, d0 + 0.06)
      if (z1 - z0 > 2.6 && w > 1.2) f.quad(sand, s, w, spring - 0.75, spring - 0.6, d0 + 0.18)
    }
  }
  /** A door: slate leaves, a window fanlight, a sandstone surround. */
  function door(f: Face, s: number, w: number, z1: number, k = 1, d0 = 0) {
    const spring = z1 - (k >= 0.999 ? w / 2 : (k * w) / 2)
    f.arched(sand, s, w + 0.6, 0, spring, d0 + 0.26, k)
    f.quad(slate, s, w, 0, spring - 0.15, d0 + 0.32)
    f.arched(win, s, w, spring - 0.05, spring, d0 + 0.32, k)
    if (detail) f.block(sand, s, 0.55, z1 - 0.1, z1 + 0.45, d0 + 0.42, sand, true, d0 + 0.26)
  }
  /** An oculus: a round window in a sandstone ring. */
  function oculus(f: Face, s: number, z: number, r: number, d0 = 0, ry = r) {
    const n = detail ? 12 : 6
    const ring = (rr: number, ry2: number, d: number) => Array.from({ length: n }, (_, i) => f.P(s + rr * Math.cos((2 * Math.PI * i) / n), z + ry2 * Math.sin((2 * Math.PI * i) / n), d))
    poly(sand, ring(r + 0.28, ry + 0.28, d0 + 0.06), f.N)
    poly(win, ring(r, ry, d0 + 0.12), f.N)
  }
  /** A balustrade along a face from s0 to s1, z0 to z1, its front d proud of the face line, depth w. */
  function balustrade(f: Face, s0: number, s1: number, z0: number, z1: number, d: number, w: number) {
    const s = (s0 + s1) / 2, L = s1 - s0
    if (!detail) { f.block(sand, s, L, z0, z1, d, sand, false, d - w, true); return }
    f.block(sand, s, L, z0, z0 + 0.22, d, sand, false, d - w, true) // plinth
    f.block(sand, s, L, z1 - 0.2, z1, d + 0.04, sand, true, d - w - 0.04, true) // coping
    const n = Math.max(2, Math.round(L / 0.5))
    for (let i = 0; i < n; i++) f.block(sand, s0 + (L * (i + 0.5)) / n, 0.17, z0 + 0.22, z1 - 0.2, d - w / 2 + 0.09, null, false, d - w / 2 - 0.09, true)
    // dies every ~3 m
    const m = Math.max(1, Math.round(L / 3))
    for (let i = 0; i <= m; i++) f.block(sand, Math.min(s1 - 0.25, Math.max(s0 + 0.25, s0 + (L * i) / m)), 0.5, z0 + 0.22, z1 - 0.2, d - 0.02, null, false, d - w + 0.02, true)
  }
  /** An iron railing (cresting, balcony): low: a solid band; detail: rails on posts. */
  function railing(f: Face, s0: number, s1: number, z0: number, z1: number, d: number, part = slate) {
    const s = (s0 + s1) / 2, L = s1 - s0, tt = 0.1
    if (!detail) { f.block(part, s, L, z0, z1, d + tt / 2, part, false, d - tt / 2, true); return }
    f.block(part, s, L, z1 - 0.1, z1, d + 0.06, part, true, d - 0.06, true)
    f.block(part, s, L, z0, z0 + 0.1, d + 0.06, part, true, d - 0.06, true)
    f.block(part, s, L, (z0 + z1) / 2 - 0.05, (z0 + z1) / 2 + 0.05, d + 0.04, part, true, d - 0.04, true)
    const n = Math.max(2, Math.round(L / 0.55))
    for (let i = 0; i <= n; i++) f.block(part, s0 + 0.04 + ((L - 0.08) * i) / n, 0.08, z0 + 0.1, z1 - 0.1, d + 0.04, null, false, d - 0.04, true)
  }
  /** A copper turret: a drum (with openings in the detail model), a bell cap and a finial. */
  function turret(c: XY, zBase: number, z0: number, r: number, hd: number, hc: number) {
    const n = CYL
    cyl(cu, c, r * 1.15, r * 1.15, zBase, z0 + 0.35, n, cu, 0.13, detail)
    cyl(cu, c, r, r, z0 + 0.35, z0 + 0.35 + hd, n, null)
    const zc = z0 + 0.35 + hd
    const prof: [number, number][] = detail
      ? [[r * 1.18, zc], [r * 1.18, zc + 0.2], [r * 0.95, zc + hc * 0.35], [r * 0.55, zc + hc * 0.7], [r * 0.25, zc + hc * 0.85], [r * 0.3, zc + hc], [0.06, zc + hc + 0.9]]
      : [[r * 1.18, zc], [r * 0.75, zc + hc * 0.55], [0.06, zc + hc + 0.9]]
    revolve(cu, c, prof, n)
    if (detail) for (let i = 0; i < 4; i++) {
      const th = (Math.PI / 2) * i + Math.PI / 4
      const rw = (r * Math.cos(Math.PI / n) + 0.06) / Math.cos(0.2) // on its facet, inside the facet's edges
      const p0: V3 = [c[0] + rw * Math.cos(th - 0.2), c[1] + rw * Math.sin(th - 0.2), z0 + 0.6]
      const p1: V3 = [c[0] + rw * Math.cos(th + 0.2), c[1] + rw * Math.sin(th + 0.2), z0 + 0.6]
      poly(win, [p0, p1, [p1[0], p1[1], zc - 0.25], [p0[0], p0[1], zc - 0.25]], [Math.cos(th), Math.sin(th), 0])
    }
  }
  /** A dormer standing on a roof slope: front face at d (out of the eave line f), roof in copper. */
  function dormer(f: Face, s: number, w: number, d: number, z0: number, z1: number, depth: number, eye = false) {
    const P = f.P
    if (eye) {
      // an oeil-de-boeuf: a round copper frame on a short box
      const n = detail ? 10 : 6, r = w / 2, zc = z0 + r
      const front = Array.from({ length: n }, (_, i) => P(s + r * Math.cos((2 * Math.PI * i) / n), zc + r * Math.sin((2 * Math.PI * i) / n), d))
      const back = front.map((q): V3 => [q[0] - f.o[0] * depth, q[1] - f.o[1] * depth, q[2]])
      poly(cu, front, f.N)
      const cc = P(s, zc, d)
      for (let i = 0; i < n; i++) {
        const a = front[i], b = front[(i + 1) % n], A = back[i], B = back[(i + 1) % n]
        poly(cu, [a, b, B, A], [(a[0] + b[0]) / 2 - cc[0], (a[1] + b[1]) / 2 - cc[1], (a[2] + b[2]) / 2 - cc[2]])
      }
      if (detail) poly(win, Array.from({ length: n }, (_, i) => P(s + r * 0.6 * Math.cos((2 * Math.PI * i) / n), zc + r * 0.6 * Math.sin((2 * Math.PI * i) / n), d + 0.06)), f.N)
      return
    }
    // its front bottom edge stands on the slope, so it needs no underside
    f.block(cu, s, w, z0, z1, d, null, false, d - depth)
    // a little hipped copper roof
    const q = [P(s - w / 2, z1, d), P(s + w / 2, z1, d), P(s + w / 2, z1, d - depth), P(s - w / 2, z1, d - depth)]
    const ridge0 = P(s, z1 + 0.5, d - 0.4), ridge1 = P(s, z1 + 0.5, d - depth)
    poly(cu, [q[0], q[1], ridge0], [f.o[0], f.o[1], 1])
    poly(cu, [q[1], q[2], ridge1, ridge0], [f.t[0], f.t[1], 0.6])
    poly(cu, [q[3], q[0], ridge0, ridge1], [-f.t[0], -f.t[1], 0.6])
    f.quad(win, s, w - 0.36, z0 + 0.2, z1 - 0.2, d + 0.06)
  }
  /**
   * The foot of a wall: the pale stone course at the street line, and under it
   * the brick carried on down to y = 0, in the building's own banded courses.
   */
  function foot(ring: XY[], skip: (i: number) => boolean = () => false) {
    band(brick, ring, 0, detail ? 0.1 : 0.2, FOOT, -0.06, { top: null, bottom: false, skip })
    band(sand, ring, 0, 0.2, -0.06, 0.5, { skip, bottom: detail })
    if (detail) for (let z = -1.2; z > FOOT; z -= 1.25) band(brick, ring, 0.1, 0.19, z, z + 1.0, { skip })
  }
  /** The same along an open line (ring order). */
  function footLine(pts: XY[]) {
    strip(brick, pts, 0, detail ? 0.1 : 0.2, FOOT, -0.06, { top: null, bottom: false })
    strip(sand, pts, 0, 0.2, -0.06, 0.5, { bottom: detail })
    if (detail) for (let z = -1.2; z > FOOT; z -= 1.25) strip(brick, pts, 0.1, 0.19, z, z + 1.0)
  }
  /**
   * Stone steps before a door on face f at s: a landing at the street line, dL
   * deep, and a flight between two cheeks down to zEnd (just under the drawn ground).
   */
  function stoop(f: Face, s: number, w: number, dL: number, zEnd: number, tread = 0.27, piers = false) {
    const n = Math.max(3, Math.round(-zEnd / (detail ? 0.2 : 1.1))), r = -zEnd / n, t = (tread * -zEnd) / 0.2 / (n - 1), run = t * (n - 1)
    const e0 = w / 2, e1 = w / 2 + 0.4, P = f.P
    poly(sand, [P(s - e0, 0.02, 0), P(s + e0, 0.02, 0), P(s + e0, 0.02, dL), P(s - e0, 0.02, dL)], [0, 0, 1])
    for (let k = 0; k < n; k++) {
      const z = 0.02 - r * k, d = dL + t * k, zb = k === n - 1 ? FOOT : z - r
      poly(sand, [P(s - e0, zb, d), P(s + e0, zb, d), P(s + e0, z, d), P(s - e0, z, d)], f.N)
      if (k < n - 1) poly(sand, [P(s - e0, z - r, d), P(s + e0, z - r, d), P(s + e0, z - r, d + t), P(s - e0, z - r, d + t)], [0, 0, 1])
    }
    const D = dL + run + 0.15, zD = 0.3 + zEnd + r
    for (const e of [-1, 1]) {
      const a = s + e * e0, b = s + e * e1
      for (const [q, sg] of [[a, -e], [b, e]] as [number, number][]) poly(sand, [P(q, FOOT, 0), P(q, FOOT, D), P(q, zD, D), P(q, 0.3, dL), P(q, 0.3, 0)], [f.t[0] * sg, f.t[1] * sg, 0])
      poly(sand, [P(a, 0.3, 0), P(b, 0.3, 0), P(b, 0.3, dL), P(a, 0.3, dL)], [0, 0, 1])
      poly(sand, [P(a, 0.3, dL), P(b, 0.3, dL), P(b, zD, D), P(a, zD, D)], [f.N[0] * 0.5, f.N[1] * 0.5, 1])
      poly(sand, [P(a, FOOT, D), P(b, FOOT, D), P(b, zD, D), P(a, zD, D)], f.N)
      // a pier at the foot of the cheek. It also carries the model's lowest contact over two cells of the
      // map's ground grid, so the Low and the detail model are set on the same ground.
      if (piers) f.block(sand, s + e * (e0 + 0.5), 1.12, FOOT, zD + 0.95, D + 0.07, sand, false, D - 1.05, true)
    }
  }
  /** A square bar between two points (closed ends). */
  function limb(part: Part, p0: V3, p1: V3, r0: number, r1: number, n = 6) {
    const a: V3 = [p1[0] - p0[0], p1[1] - p0[1], p1[2] - p0[2]], l = Math.hypot(...a), u: V3 = [a[0] / l, a[1] / l, a[2] / l]
    const h: V3 = Math.abs(u[2]) > 0.9 ? [1, 0, 0] : [0, 0, 1]
    const cr = (p: V3, q: V3): V3 => [p[1] * q[2] - p[2] * q[1], p[2] * q[0] - p[0] * q[2], p[0] * q[1] - p[1] * q[0]]
    const v0 = cr(u, h), vl = Math.hypot(...v0), v: V3 = [v0[0] / vl, v0[1] / vl, v0[2] / vl], w = cr(u, v)
    const ring = (c: V3, r: number): V3[] => Array.from({ length: n }, (_, i) => { const t = (2 * Math.PI * (i + 0.5)) / n, x = r * Math.cos(t), y = r * Math.sin(t); return [c[0] + v[0] * x + w[0] * y, c[1] + v[1] * x + w[1] * y, c[2] + v[2] * x + w[2] * y] })
    const A = ring(p0, r0), B = ring(p1, r1)
    for (let i = 0; i < n; i++) {
      const j = (i + 1) % n, m: V3 = [A[i][0] + A[j][0] - 2 * p0[0], A[i][1] + A[j][1] - 2 * p0[1], A[i][2] + A[j][2] - 2 * p0[2]]
      poly(part, [A[i], A[j], B[j], B[i]], m)
    }
    poly(part, A, [-u[0], -u[1], -u[2]]); poly(part, B, u)
  }
  /** Half a bell gable's outline, crown to foot: a round head that sweeps out in a hollow curve to the cornice. */
  function bellOutline(crown: number, rh: number, shoulder: number, half: number): XY[] {
    const n = detail ? 7 : 2, m = detail ? 6 : 1, out: XY[] = []
    for (let i = 0; i <= n; i++) { const th = (Math.PI / 2) * (i / n); out.push([rh * Math.sin(th), shoulder + (crown - shoulder) * Math.cos(th)]) }
    for (let i = 1; i <= m; i++) { const th = (Math.PI / 2) * (i / m); out.push([half - (half - rh) * Math.cos(th), shoulder - (shoulder - 0.1) * Math.sin(th)]) }
    return out
  }
  /**
   * A curved gable on face f about s, its foot at z0: a wall in `fill` at dF
   * inside a sandstone moulding along the outline, a copper capping on the
   * moulding, and the body behind it running `depth` back.
   */
  function curvedGable(f: Face, s: number, z0: number, right: XY[], mould: number, dF: number, depth: number, fill: Part, body: Part) {
    const O: XY[] = [...right.slice(1).reverse().map(([x, z]): XY => [-x, z]), ...right], n = O.length
    const nrm = O.map((_, i): XY => { const p = O[Math.max(0, i - 1)], q = O[Math.min(n - 1, i + 1)], l = Math.hypot(q[0] - p[0], q[1] - p[1]) || 1; return [-(q[1] - p[1]) / l, (q[0] - p[0]) / l] })
    const at = (i: number, k: number, d: number, floor = 0): V3 => f.P(s + O[i][0] + nrm[i][0] * k, z0 + Math.max(floor, O[i][1] + nrm[i][1] * k), d)
    const dM = detail ? dF + 0.24 : dF, dC = detail ? dM + 0.08 : dM, dB = dF - 0.75 // the Low model's moulding is flush
    for (let i = 0; i < n - 1; i++) {
      const j = i + 1, up: V3 = [f.t[0] * (nrm[i][0] + nrm[j][0]), f.t[1] * (nrm[i][0] + nrm[j][0]), nrm[i][1] + nrm[j][1]], dn: V3 = [-up[0], -up[1], -up[2]]
      const Ii = at(i, -mould, dF), Ij = at(j, -mould, dF)
      poly(fill, [f.P(s + O[i][0] - nrm[i][0] * mould, z0, dF), f.P(s + O[j][0] - nrm[j][0] * mould, z0, dF), Ij, Ii], f.N)
      poly(sand, [at(i, -mould, dM), at(j, -mould, dM), at(j, 0, dM), at(i, 0, dM)], f.N)
      if (detail) poly(sand, [Ii, Ij, at(j, -mould, dM), at(i, -mould, dM)], dn)
      // the copper capping
      poly(cu, [at(i, 0, dC), at(j, 0, dC), at(j, 0.12, dC), at(i, 0.12, dC)], f.N)
      if (detail) poly(cu, [at(i, 0, dM), at(j, 0, dM), at(j, 0, dC), at(i, 0, dC)], dn)
      poly(cu, [at(i, 0.12, dC), at(j, 0.12, dC), at(j, 0.12, dB), at(i, 0.12, dB)], up)
      poly(cu, [at(i, 0, dB), at(j, 0, dB), at(j, 0.12, dB), at(i, 0.12, dB)], [-f.N[0], -f.N[1], 0])
      // the body behind
      if (depth > 0.75 + 1e-6) poly(body, [at(i, 0, dB), at(j, 0, dB), at(j, 0, dF - depth), at(i, 0, dF - depth)], up)
      poly(body, [f.P(s + O[i][0], z0, dF - depth), f.P(s + O[j][0], z0, dF - depth), at(j, 0, dF - depth), at(i, 0, dF - depth)], [-f.N[0], -f.N[1], 0])
    }
    for (const [i, e] of [[0, -1], [n - 1, 1]] as [number, number][]) {
      const sd: V3 = [f.t[0] * e, f.t[1] * e, 0], xi = s + O[i][0] - nrm[i][0] * mould, xo = s + O[i][0]
      poly(sand, [f.P(xi, z0, dM), f.P(xo, z0, dM), at(i, 0, dM), at(i, -mould, dM)], f.N) // the moulding's foot
      if (detail) poly(sand, [f.P(xi, z0, dF), f.P(xo, z0, dF), f.P(xo, z0, dM), f.P(xi, z0, dM)], [0, 0, -1])
      poly(sand, [f.P(s + O[i][0], z0, dF - depth), f.P(s + O[i][0], z0, dM), at(i, 0, dM), at(i, 0, dF - depth)], sd)
      poly(cu, [at(i, 0, dB), at(i, 0, dC), at(i, 0.12, dC), at(i, 0.12, dB)], sd)
    }
  }
  /** A pilaster: brick shaft with a sandstone foot and head. */
  function pilaster(f: Face, s: number, w: number, z0: number, z1: number, d: number, base = 0.7, head = 0.6) {
    f.block(brick, s, w, z0, z1, d, null, false, 0)
    if (!detail) return
    f.block(sand, s, w + 0.16, z0, z0 + base, d + 0.1, sand, true, 0)
    f.block(sand, s, w + 0.16, z1 - head, z1, d + 0.1, sand, true, 0)
  }

  // ===========================================================================
  // THE HALL: walls, long sides, mansard roof.
  const H = rect(HX0, HX1, HY0, HY1)
  walls(brick, H, FOOT, H_COR, (i) => i === 0) // the front face stands behind the pavilion and bays
  cap(slate, H, H_COR)
  // plinth and cornice along the long sides
  for (const sgn of [-1, 1]) {
    const x = sgn > 0 ? HX1 : HX0
    const f = sgn > 0 ? F([x, -23.6], [x, 3.7]) : F([x, 3.7], [x, -23.7])
    footLine([f.a, f.b])
    f.block(sand, f.L / 2, f.L, 1.9, 2.15, 0.12, sand, true, 0)
    f.block(sand, f.L / 2, f.L, 9.75, H_COR - 0.35, 0.24, null, detail, 0) // the deep frieze
    f.block(sand, f.L / 2, f.L, H_COR - 0.35, H_COR, 0.42, sand, true, 0)
    balustrade(f, 0.1, f.L - 0.1, H_COR, H_BAL, 0.3, 0.45)
    // seven bays: ground windows, tall first-floor windows (balconies on the middle three)
    for (let k = 0; k < 7; k++) {
      const s = (f.L * (k + 0.5)) / 7
      window(f, s, 1.5, 2.5, 4.7, 0.35, 0.25)
      window(f, s, 1.6, 5.6, 9.0, k >= 2 && k <= 4 ? 1 : 0.35, 0.28)
      if (detail && k >= 2 && k <= 4) {
        f.block(sand, s, 2.4, 5.3, 5.5, 0.7, sand, true, 0.0)
        railing(f, s - 1.15, s + 1.15, 5.5, 6.4, 0.66)
      }
      if (detail && (k < 2 || k > 4)) f.block(sand, s, 2.0, 4.95, 5.35, 0.16, sand, true, 0) // the apron under the outer windows
      if (detail && k > 0) { // brick pilasters: a pedestal, the stone foot, the shaft, the stone head under the frieze
        const ps = (f.L * k) / 7
        f.block(brick, ps, 1.0, 2.15, 4.1, 0.2, null, true, 0)
        pilaster(f, ps, 0.8, 4.1, 9.75, 0.14, 0.55, 0.45)
      }
    }
  }
  // the mansard
  {
    const R0 = ring3(rect(HX0 + 0.9, HX1 - 0.9, HY0 + 0.9, HY1 - 0.9), H_COR)
    const R1 = ring3(rect(HX0 + 2.4, HX1 - 2.4, HY0 + 2.4, HY1 - 2.4), M_CURB)
    const R2 = ring3(rect(-MTX, MTX, MTY0, MTY1), M_TOP)
    slate.loft([R0, R1]); slate.loft([R1, R2]); cap(slate, rect(-MTX, MTX, MTY0, MTY1), M_TOP)
    band(cu, rect(HX0 + 2.4, HX1 - 2.4, HY0 + 2.4, HY1 - 2.4), -0.17, 0.12, M_CURB - 0.25, M_CURB + 0.08)
    band(cu, rect(-MTX, MTX, MTY0, MTY1), -0.05, 0.1, M_TOP - 0.2, M_TOP + 0.05, { bottom: false })
    walls(cu, orient(rect(-MTX + 0.05, MTX - 0.05, MTY0 + 0.05, MTY1 - 0.05), false), M_TOP, M_TOP + 0.05) // its edge towards the flat top
    // the cresting round the flat top, and the copper lanterns at its corners
    const top = rect(-MTX + 0.3, MTX - 0.3, MTY0 + 0.3, MTY1 - 0.3)
    top.forEach((a, i) => { const b = top[(i + 1) % 4], f = F(a, b); railing(f, 1.0, f.L - 1.0, M_TOP + 0.05, M_TOP + 0.95, 0) })
    for (const [x, y] of [[-MTX, MTY0], [MTX, MTY0], [MTX, MTY1], [-MTX, MTY1]] as XY[]) turret([x, y], M_TOP - 0.8, M_TOP, 0.95, 1.9, 2.4)
    // the glass skylight: a low hipped roof; in the detail model five gabled bays
    const sk = rect(-7.0, 6.6, -20.5, -0.8)
    prism(slate, sk, M_TOP, M_TOP + 0.35, null)
    if (!detail) hip(glass, sk, M_TOP + 0.35, 1.0)
    else {
      cap(slate, sk, M_TOP + 0.35)
      for (let k = 0; k < 5; k++) {
        const y0 = -20.5 + (19.7 * k) / 5 + 0.15, y1 = -20.5 + (19.7 * (k + 1)) / 5 - 0.15
        const r = rect(-6.85, 6.45, y0, y1)
        hip(glass, r, M_TOP + 0.36, 1.1)
      }
    }
    // dormers on the long sides' lower slopes: d measured from the wall line
    for (const sgn of [-1, 1]) {
      const x = sgn > 0 ? HX1 : HX0
      const f = sgn > 0 ? F([x, HY0], [x, HY1]) : F([x, HY1], [x, HY0])
      const sl = (d: number) => H_COR + ((-d - 0.9) / 1.5) * (M_CURB - H_COR) // slope height at d (d < 0)
      for (let k = 0; k < 7; k++) {
        const yc = -23.7 + (27.4 * (k + 0.5)) / 7
        const s = sgn > 0 ? yc - HY0 : HY1 - yc
        dormer(f, s, 1.2, -1.15, sl(-1.15), sl(-1.15) + 2.2, 1.6)
      }
    }
    // a chimney stack at the back of the top
    prism(brick, rect(-1.2, 1.2, 8.0, 10.0), 14.0, 19.6, sand)
  }

  // ===========================================================================
  // THE CORNER PAVILIONS of the hall, with segmental gables.
  // end: how far below the street its steps run on, to just under the drawn ground (0: the hump stands at the door)
  const pavs: { x: number; y0: number; y1: number; sgn: number; end: number }[] = [
    { x: -23.0, y0: -32.4, y1: -23.7, sgn: -1, end: stepEnd(3.0) },
    { x: -22.8, y0: 3.7, y1: 12.9, sgn: -1, end: stepEnd(3.6) },
    { x: 23.9, y0: -32.4, y1: -23.6, sgn: 1, end: stepEnd(1.9) },
    { x: 22.5, y0: 3.7, y1: 13.0, sgn: 1, end: 0 },
  ]
  for (const p of pavs) {
    const xin = p.x - p.sgn * 6.8
    const r = p.sgn > 0 ? rect(xin, p.x, p.y0, p.y1) : rect(p.x, xin, p.y0, p.y1)
    walls(brick, r, FOOT, C_COR)
    const f = p.sgn > 0 ? F([p.x, p.y0], [p.x, p.y1]) : F([p.x, p.y1], [p.x, p.y0])
    const W = f.L, C = W / 2
    foot(orient(r, true), (i) => { const q = orient(r, true), a = q[i], b = q[(i + 1) % 4]; return Math.abs((a[0] + b[0]) / 2 - xin) < 0.01 })
    // the door between its two oval windows, the two windows over it, the panel between them
    door(f, C, 2.1, 3.7, 0.5)
    if (p.end < 0) stoop(f, C, 3.0, 0.9, p.end)
    oculus(f, C - 2.6, 2.3, 0.4, 0, 0.5); oculus(f, C + 2.6, 2.3, 0.4, 0, 0.5)
    f.block(sand, C, W, 4.4, 4.75, 0.24, sand, true, 0)
    window(f, C, 1.7, 5.3, 7.9, 0.35, 0.3)
    window(f, C, 1.8, 9.3, 12.4, 0.15, 0.3)
    f.block(sand, C, W, C_COR - 0.45, C_COR, 0.42, sand, true, 0)
    if (detail) {
      f.block(sand, C, W, 4.75, 5.1, 0.14, sand, true, 0)
      f.block(sand, C, 2.3, 8.35, 8.85, 0.12, sand, true, 0)
      f.block(sand, C, 1.5, 8.45, 8.75, 0.2, sand, true, 0.12) // the garland panel
      f.block(sand, C, 1.3, 12.6, 13.15, 0.3, sand, true, 0) // the cartouche on the upper window's head
      f.block(sand, C, 0.7, 13.15, 13.4, 0.3, sand, true, 0)
      // paired brick pilasters either side on a common pedestal, brick bands at the corners
      for (const e of [-1, 1]) {
        f.block(brick, C + e * 2.55, 2.3, 5.1, 6.35, 0.2, null, true, 0)
        for (const x of [1.95, 3.15]) pilaster(f, C + e * x, 0.85, 6.35, C_COR - 0.45, 0.16, 0.6, 1.1)
        for (let z = 5.3; z < C_COR - 0.8; z += 0.8) f.block(brick, C + e * (W / 2 - 0.3), 0.6, z, z + 0.55, 0.1, brick, true, 0)
      }
    }
    // the front face of the two front pavilions: plain banded brick (no window in the photos)
    if (p.y0 < 0) {
      const fy = F([Math.min(p.x, xin), p.y0], [Math.max(p.x, xin), p.y0])
      fy.block(sand, fy.L / 2, fy.L, C_COR - 0.45, C_COR, 0.42, sand, true, 0)
      fy.block(sand, fy.L / 2, fy.L, 4.4, 4.75, 0.24, sand, true, 0)
    } else {
      const fy = F([Math.max(p.x, xin), p.y1], [Math.min(p.x, xin), p.y1])
      fy.block(sand, fy.L / 2, fy.L, C_COR - 0.45, C_COR, 0.42, sand, true, 0)
    }
    // the bell gable, and behind it the pavilion's own small mansard with copper curb and finial
    curvedGable(f, C, C_COR, bellOutline(2.7, 2.05, 0.95, W / 2 - 0.35), 0.45, 0.05, 1.7, brick, slate)
    oculus(f, C, C_COR + 1.35, 0.55, 0.05, 0.38)
    {
      const inset = (o: number) => rect(Math.min(p.x, xin) + o, Math.max(p.x, xin) - o, p.y0 + o, p.y1 - o)
      slate.loft([ring3(r, C_COR), ring3(inset(0.45), C_COR + 0.9), ring3(inset(1.45), C_COR + 3.3)])
      band(cu, inset(1.45), -0.15, 0.14, C_COR + 3.1, C_COR + 3.36)
      hip(slate, inset(1.45), C_COR + 3.3, 1.35)
      const c: XY = [(p.x + xin) / 2, (p.y0 + p.y1) / 2]
      if (detail) revolve(cu, c, [[0.24, C_COR + 4.4], [0.1, C_COR + 4.8], [0.22, C_COR + 5.1], [0.08, C_COR + 5.35], [0.15, C_COR + 5.55], [0.03, C_COR + 5.9]], 8, 0, false)
    }
  }

  // ===========================================================================
  // THE FRONT PAVILION.
  const PR: XY[] = [[-PF, PY0], [PF, PY0], [PW, PYC], [PW, PY1], [-PW, PY1], [-PW, PYC]]
  walls(brick, PR, FOOT, P_COR)
  foot(PR, (i) => i === 3)
  cap(slate, PR, P_COR)
  band(sand, PR, 0, 0.3, P_ENT, P_COR)
  band(sand, PR, -0.1, 0.55, 5.4, 5.75, { skip: (i) => i === 3 })
  // the attic: a balustrade on the front and chamfers, a parapet on the sides
  const fFront = F(PR[0], PR[1])
  /** The front's blind balustrade: brick shows between the balusters. */
  const blind = (f: Face, a: number, b: number) => {
    balustrade(f, a, b, P_COR, P_ATT, 0.15, 0.5)
    if (detail) f.block(brick, (a + b) / 2, b - a - 0.2, P_COR + 0.1, P_ATT - 0.1, -0.1, null, false, -0.26, true)
  }
  {
    for (let i = 0; i < 6; i++) {
      if (i === 3) continue
      const f = F(PR[i], PR[(i + 1) % 6])
      if (i === 2 || i === 4) { // sides: plain parapet over the hall roof line
        balustrade(f, 0.1, f.L - 0.1, P_COR, P_ATT, 0.15, 0.5)
      } else if (i === 0) { // broken by the cartouche gable
        for (const [a, b] of [[0.05, f.L / 2 - 2.1], [f.L / 2 + 2.1, f.L - 0.05]]) blind(f, a, b)
      } else blind(f, 0.05, f.L - 0.05)
    }
    // the front: three windows, cartouche oculi, three doors, giant pilasters
    const f = fFront, C = f.L / 2
    for (const dx of [-4.1, 0, 4.1]) {
      window(f, C + dx, 2.0, 6.4, 10.0, 1, 0.32)
      oculus(f, C + dx, 11.4, 0.45, 0, 0.32)
      if (detail) {
        railing(f, C + dx - 1.2, C + dx + 1.2, 5.75, 6.55, 0.5)
      }
      door(f, C + dx, 2.0, 3.7)
    }
    for (const dx of [-5.6, -2.05, 2.05, 5.6]) pilaster(f, C + dx, 1.05, 5.75, P_ENT, detail ? 0.28 : 0.22, 0.95, 0.75)
    if (detail) {
      // the ground floor in banded brick between the doors, triglyphs over the pilasters
      for (const dx of [-5.55, -2.05, 2.05, 5.55]) for (let z = 0.65; z < 3.7; z += 0.72) f.block(brick, C + dx, Math.abs(dx) > 3 ? 1.25 : 1.4, z, z + 0.52, 0.09, brick, true, 0)
      for (const dx of [-5.6, -2.05, 2.05, 5.6]) f.block(sand, C + dx, 0.95, P_ENT, P_COR - 0.2, 0.4, sand, true, 0.3)
      for (const dx of [-4.1, 0, 4.1]) { // the cartouches that frame the oval windows
        f.block(sand, C + dx, 1.9, 10.75, 11.0, 0.24, sand, true, 0)
        f.block(sand, C + dx, 1.5, 11.95, 12.25, 0.24, sand, true, 0)
        f.block(sand, C + dx, 0.7, 12.25, 12.5, 0.24, sand, true, 0)
      }
    }
    // the steps down to the plaza, the whole width of the three doors
    stoop(f, C, 11.6, 1.9, stepEnd(0.5), 0.25, true)
    // the bell gable with the inscribed cartouche (photo "Detail"), breaking through the balustrade
    curvedGable(f, C, P_COR, bellOutline(2.25, 1.95, 1.35, 3.4), 0.48, 0.3, 0.9, sand, sand)
    const zc = P_COR + 0.95, zt = P_COR + 2.25
    {
      const n = detail ? 16 : 8, dd = 0.36
      const el = (rx: number, rz: number, d: number) => Array.from({ length: n }, (_, i): V3 => f.P(C + rx * Math.cos((2 * Math.PI * i) / n), zc + rz * Math.sin((2 * Math.PI * i) / n), d))
      if (detail) {
        // the scrolled frame: a raised oval ring round the dished field
        const a0 = el(1.5, 0.92, 0.3), a1 = el(1.4, 0.84, 0.52), a2 = el(1.08, 0.58, 0.52), a3 = el(1.0, 0.52, dd)
        const mid = f.P(C, zc, 0)
        for (let i = 0; i < n; i++) {
          const j = (i + 1) % n, r: V3 = [a0[i][0] + a0[j][0] - 2 * mid[0], a0[i][1] + a0[j][1] - 2 * mid[1], a0[i][2] + a0[j][2] - 2 * mid[2]]
          const o = f.N, ou: V3 = [r[0] + o[0], r[1] + o[1], r[2]], inn: V3 = [-r[0], -r[1], -r[2]]
          poly(sand, [a0[i], a0[j], a1[j], a1[i]], ou); poly(sand, [a1[i], a1[j], a2[j], a2[i]], f.N); poly(sand, [a2[i], a2[j], a3[j], a3[i]], inn)
        }
        poly(sand, a3, f.N)
        // the shell hanging over the entablature, the keystone between two volutes
        for (const [w, z0, z1] of [[0.95, -0.35, 0.1], [0.7, -0.7, -0.35], [0.4, -0.95, -0.7]]) f.block(sand, C, w, P_COR + z0, P_COR + z1, 0.52, sand, true, 0.3)
        f.block(sand, C, 0.42, P_COR + 1.5, zt + 0.3, 0.72, sand, true, 0.3)
        for (const e of [-1, 1]) {
          const q = (d: number, r: number) => Array.from({ length: 12 }, (_, i): V3 => f.P(C + e * 0.5 + r * Math.cos((Math.PI * i) / 6), P_COR + 1.78 + r * Math.sin((Math.PI * i) / 6), d))
          const a = q(0.3, 0.32), b = q(0.66, 0.32), c0 = f.P(C + e * 0.5, P_COR + 1.78, 0)
          for (let i = 0; i < 12; i++) { const j = (i + 1) % 12; poly(sand, [a[i], a[j], b[j], b[i]], [a[i][0] + a[j][0] - 2 * f.P(C + e * 0.5, 0, 0.3)[0], a[i][1] + a[j][1] - 2 * f.P(C + e * 0.5, 0, 0.3)[1], a[i][2] + a[j][2] - 2 * c0[2]]) }
          poly(sand, b, f.N)
          poly(sand, q(0.72, 0.13), f.N)
        }
      } else poly(sand, el(1.2, 0.75, dd), f.N)
    }
    // the plinth on the gable's crown, the two seated putti and the lyre between them
    f.block(sand, C, 2.5, zt - 0.5, zt + 0.35, 0.2, sand, false, -0.55, true)
    if (detail) {
      const z = zt + 0.35, Q = (x: number, h: number, d: number): V3 => f.P(C + x, z + h, d)
      const ball = (x: number, h: number, d: number, r: number, k = 1) => { const c = Q(x, h, d); revolve(cu, [c[0], c[1]], [[r * 0.5, c[2] - r * 0.87 * k], [r * 0.95, c[2] - r * 0.3 * k], [r * 0.95, c[2] + r * 0.3 * k], [r * 0.5, c[2] + r * 0.87 * k]], 8) }
      for (const e of [-1, 1]) {
        ball(e * 0.92, 0.5, -0.2, 0.34, 1.45) // the body
        ball(e * 0.9, 1.2, -0.14, 0.25) // the head
        limb(cu, Q(e * 0.84, 0.2, -0.15), Q(e * 0.7, 0.24, 0.32), 0.18, 0.15) // the inner leg, over the edge
        limb(cu, Q(e * 0.7, 0.28, 0.28), Q(e * 0.66, -0.32, 0.36), 0.15, 0.09)
        limb(cu, Q(e * 1.02, 0.2, -0.15), Q(e * 1.24, 0.18, 0.26), 0.18, 0.15) // the outer leg
        limb(cu, Q(e * 1.24, 0.22, 0.22), Q(e * 1.38, -0.44, 0.32), 0.15, 0.09)
        limb(cu, Q(e * 0.76, 0.8, -0.16), Q(e * 0.36, 0.95, -0.05), 0.12, 0.08) // the arm to the lyre
        limb(cu, Q(e * 1.12, 0.8, -0.16), Q(e * 1.34, 0.46, 0.08), 0.12, 0.09) // the arm with the twig
        limb(cu, Q(e * 1.34, 0.46, 0.08), Q(e * 1.62, 0.6, 0.14), 0.04, 0.12, 4)
        limb(cu, Q(e * 1.02, 0.75, -0.36), Q(e * 1.4, 1.05, -0.5), 0.18, 0.05, 4) // the wing
      }
      // the lyre: a foot, the shell-shaped body, two bowed arms, the yoke
      f.block(cu, C, 0.7, z - 0.02, z + 0.25, 0.05, cu, false, -0.35, true)
      ball(0, 0.5, -0.12, 0.33, 0.85)
      for (const e of [-1, 1]) {
        const a: [number, number][] = [[0.3, 0.55], [0.34, 0.85], [0.2, 1.2], [0.24, 1.5], [0.38, 1.68]]
        for (let i = 0; i < a.length - 1; i++) limb(cu, Q(e * a[i][0], a[i][1], -0.12), Q(e * a[i + 1][0], a[i + 1][1], -0.12), 0.055, 0.05, 5)
      }
      limb(cu, Q(-0.24, 1.42, -0.12), Q(0.24, 1.42, -0.12), 0.045, 0.045, 5)
      for (const x of [-0.09, 0, 0.09]) limb(cu, Q(x, 0.7, -0.12), Q(x, 1.55, -0.12), 0.018, 0.018, 3)
    } else {
      f.block(cu, C, 2.2, zt + 0.35, zt + 1.35, 0.0, cu, false, -0.45, true)
      f.block(cu, C, 0.6, zt + 1.35, zt + 2.0, -0.05, cu, false, -0.3, true)
    }
    // the side doors beside the bays (photo "Ansicht Gorch-Fock-Wall")
    for (const i of [2, 4]) {
      const g = F(PR[i], PR[(i + 1) % 6]), s = i === 2 ? 1.75 : g.L - 1.75
      door(g, s, 1.5, 3.4, 0.4)
      if (detail) stoop(g, s, 2.1, 0.9, stepEnd(i === 2 ? 0.6 : 1.9), 0.25)
    }
    // the chamfered corners: banded brick
    if (detail) for (const i of [1, 5]) {
      const g = F(PR[i], PR[(i + 1) % 6])
      for (let z = 0.65; z < 11.9; z += 0.72) if (z < 4.7 || z > 5.8) g.block(brick, g.L / 2, g.L - 0.1, z, z + 0.52, 0.09, brick, true, 0)
    }
    // the sides over the bays' roofs
    for (const i of [2, 4]) {
      const g = F(PR[i], PR[(i + 1) % 6])
      window(g, g.L * 0.28, 1.4, 6.0, 9.4, 1, 0.25)
    }
  }
  // the pavilion roof: mansard with copper eye dormers, pyramid, lantern
  {
    const C0: XY = [0, (PY0 + PY1) / 2]
    const R0 = offset(PR, -0.7), R1 = offset(PR, -1.7)
    const sc = (r: XY[], k: number) => r.map(([x, y]): XY => [C0[0] + (x - C0[0]) * k, C0[1] + (y - C0[1]) * k])
    const R2 = sc(R1, 2.05 / (PW - 1.7))
    const Z0 = P_COR, Z1 = 18.9, Z2 = 23.8
    slate.loft([ring3(R0, Z0), ring3(R1, Z1)])
    slate.loft([ring3(R1, Z1), ring3(R2, Z2)])
    cap(cu, R2, Z2) // the deck under the lantern
    band(cu, R1, -0.22, 0.14, Z1 - 0.3, Z1 + 0.14)
    // copper ridges on the pyramid's hips
    if (detail) for (let i = 0; i < 6; i++) {
      const a = R1[i], b = R2[i]
      // a low copper roll over the hip, its edges on the two roof slopes
      const nx = a[0] - C0[0], ny = a[1] - C0[1], l = Math.hypot(nx, ny)
      const top = (p: XY, z: number): V3 => [p[0] + (nx / l) * 0.05, p[1] + (ny / l) * 0.05, z + 0.08]
      for (const j of [(i + 1) % 6, (i + 5) % 6]) {
        const k = Math.hypot(R1[j][0] - a[0], R1[j][1] - a[1]), k2 = Math.hypot(R2[j][0] - b[0], R2[j][1] - b[1])
        const ea: V3 = [a[0] + ((R1[j][0] - a[0]) / k) * 0.16, a[1] + ((R1[j][1] - a[1]) / k) * 0.16, Z1], eb: V3 = [b[0] + ((R2[j][0] - b[0]) / k2) * 0.16, b[1] + ((R2[j][1] - b[1]) / k2) * 0.16, Z2]
        poly(cu, [ea, top(a, Z1), top(b, Z2), eb], [nx, ny, l * 0.8])
      }
    }
    // lantern: copper base, glazed sides, railing, flagpole
    const LH = 2.05
    const lr = rect(-LH, LH, C0[1] - LH, C0[1] + LH)
    prism(cu, lr, Z2, Z2 + 1.2, cu, true)
    for (let i = 0; i < 4; i++) {
      const f = F(lr[i], lr[(i + 1) % 4])
      f.quad(win, f.L / 2, f.L - 0.9, Z2 + 0.25, Z2 + 1.0, 0.06)
      railing(f, 0.08, f.L - 0.08, Z2 + 1.2, Z2 + 2.1, -0.1)
    }
    cyl(slate, C0, 0.12, 0.08, Z2 + 1.2, 32.0, 6, slate)
    // eye dormers on the mansard: two on the front, one on each chamfer and side
    const fr = F(PR[0], PR[1])
    for (const dx of [-3.6, 3.6]) dormer(fr, fr.L / 2 + dx, 1.3, -0.85, 16.0, 0, 0.9, true)
    for (const i of [2, 4]) { const g = F(PR[i], PR[(i + 1) % 6]); dormer(g, g.L * 0.4, 1.2, -0.85, 16.0, 0, 0.9, true) }
    // the upper pyramid's eye dormer, front
    {
      const k = (20.2 - Z1) / (Z2 - Z1), yy = R1[0][1] + (R2[0][1] - R1[0][1]) * k
      const g = F([-1, yy - 0.25], [1, yy - 0.25])
      dormer(g, 1.0, 1.1, 0, 20.2, 0, 1.2, true)
    }
  }
  // the entrance canopy (way/1357562103): glass on an iron frame
  {
    const cr = rect(-6.15, 6.15, -52.5, PY0)
    prism(glass, cr, 4.25, 4.5, glass, true)
    const f = F([-6.15, -52.5], [6.15, -52.5])
    f.block(slate, f.L / 2, f.L + 0.12, 3.95, 4.3, 0.08, slate, true, -0.08, true)
    // it hangs on scrolled iron brackets on the wall; it has no posts (photo "Eingangsdetail")
    for (const dx of [-5.6, -2.75, -1.35, 1.35, 2.75, 5.6]) {
      const P = (d: number, z: number) => fFront.P(PF + dx, z, d)
      if (detail) {
        const rod = (a: V3, b: V3, r = 0.045) => limb(slate, a, b, r, r, 4)
        rod(P(0.1, 4.14), P(3.85, 4.14)); rod(P(0.13, 4.15), P(0.13, 2.05))
        const c: [number, number][] = [[3.8, 3.98], [2.3, 3.66], [1.2, 3.2], [0.55, 2.65], [0.16, 2.0]]
        for (let i = 0; i < 4; i++) rod(P(...c[i]), P(...c[i + 1]))
        for (const [d, z, r] of [[0.72, 3.62, 0.42], [1.65, 3.82, 0.27]]) for (let k = 0; k < 6; k++) rod(P(d + r * Math.cos((k * Math.PI) / 3), z + r * Math.sin((k * Math.PI) / 3)), P(d + r * Math.cos(((k + 1) * Math.PI) / 3), z + r * Math.sin(((k + 1) * Math.PI) / 3)), 0.03)
      } else for (const e of [-1, 1]) poly(slate, [P(0, 4.25), P(0, 2.4), P(3.6, 4.25)], [e, 0, 0])
    }
  }

  // ===========================================================================
  // THE QUARTER-ROUND BAYS either side of the front pavilion.
  for (const sg of [-1, 1]) {
    const n = 7
    const arc: XY[] = []
    for (let i = 0; i <= n; i++) { const th = -Math.PI / 2 + (Math.PI / 2) * (i / n); arc.push([sg * (BC[0] + BR * Math.cos(th)), BC[1] + BR * Math.sin(th)]) }
    const ring: XY[] = [[sg * PW, BC[1] - BR], ...arc, [sg * (BC[0] + BR), -33.7], [sg * BSTEP, -33.7], [sg * BSTEP, HY0], [sg * PW, HY0]]
    const R = orient(ring, true)
    walls(brick, R, FOOT, H_COR, (i) => {
      const a = R[i], b = R[(i + 1) % R.length]
      return (Math.abs(a[0] - sg * PW) < 0.01 && Math.abs(b[0] - sg * PW) < 0.01) || (Math.abs(a[1] - HY0) < 0.01 && Math.abs(b[1] - HY0) < 0.01)
    })
    cap(slate, R, H_COR)
    // the arc's faces: plinth, balcony, windows, cornice, balustrade
    const faces: Face[] = []
    for (let i = 0; i < arc.length - 1; i++) faces.push(sg > 0 ? F(arc[i], arc[i + 1]) : F(arc[i + 1], arc[i]))
    const step = sg > 0 ? F([sg * (BC[0] + BR), -33.7], [sg * BSTEP, -33.7]) : F([sg * BSTEP, -33.7], [sg * (BC[0] + BR), -33.7])
    const line: XY[] = [...arc, [sg * (BC[0] + BR), -33.7], [sg * BSTEP, -33.7], [sg * BSTEP, HY0]]
    const L = sg > 0 ? line : [...line].reverse()
    const A = sg > 0 ? arc : [...arc].reverse()
    footLine(L)
    if (detail) strip(sand, A, 0, 0.14, 1.75, 1.95)
    strip(sand, L, 0, 0.4, H_COR - 0.6, H_COR, { top: sand })
    strip(sand, A, 0, 0.9, 5.2, 5.5, { top: sand })
    if (!detail) {
      strip(sand, L, -0.15, 0.3, H_COR, H_BAL, { top: sand, bottom: false, back: true })
    } else for (const f of [...faces, step]) {
      balustrade(f, 0, f.L, H_COR, H_BAL, 0.3, 0.45)
      if (f !== step) railing(f, 0.0, f.L, 5.5, 6.4, 0.82)
    }
    // windows on three of the arc's faces, upper and ground floor
    for (const i of [1, 3, 5]) {
      const f = faces[i]
      window(f, f.L / 2, 1.5, 6.1, 9.1, 1, 0.2)
      window(f, f.L / 2, 1.4, 2.0, 4.1, 0.3, 0.2)
      if (detail) { f.block(sand, f.L / 2, 1.5, 9.4, 9.8, 0.2, sand, true, 0); f.block(sand, f.L / 2, 0.8, 9.8, 10.15, 0.2, sand, true, 0) }
    }
    // a turret on the bay's outer corner
    turret([sg * 18.3, -32.85], H_COR, H_BAL, 0.52, 1.4, 1.9)
  }

  // ===========================================================================
  // THE KLEINE HALLE block to the north-east.
  const NR: XY[] = [[-16.7, 13.0], [17.8, 13.0], [17.8, 46.6], [9.3, 46.6], [9.3, 45.0], [-10.7, 45.0], [-10.7, 46.6], [-18.1, 46.6], [-18.1, 17.6], [-16.7, 17.6]]
  walls(brick, NR, FOOT, N_COR, (i) => i === 0)
  foot(NR, (i) => i === 0)
  poly(brick, [[NR[0][0], NR[0][1], H_COR], [NR[1][0], NR[1][1], H_COR], [NR[1][0], NR[1][1], N_COR], [NR[0][0], NR[0][1], N_COR]], [0, -1, 0])
  cap(slate, NR, N_COR)
  band(sand, NR, 0, 0.35, N_COR - 0.5, N_COR, { skip: (i) => i === 0 })
  band(sand, NR, -0.1, 0.12, 1.9, 2.15, { skip: (i) => i === 0 })
  // windows: three floors on each face, spread at about 3.6 m
  for (let i = 1; i < NR.length; i++) {
    const a = NR[i], b = NR[(i + 1) % NR.length], f = F(a, b)
    if (f.L < 3) continue
    const isNW = Math.abs(a[0] + 18.1) < 0.01 && Math.abs(b[0] + 18.1) < 0.01
    const isSE = Math.abs(a[0] - 17.8) < 0.01
    const n = Math.max(1, Math.floor(f.L / 3.6))
    for (let k = 0; k < n; k++) {
      const s = (f.L * (k + 0.5)) / n
      const y = a[1] + (b[1] - a[1]) * (s / f.L)
      if (isNW && y > 26.6 && y < 37.2) continue // the domed bay
      if (isSE && y > 26.6 && y < 37.8) continue // the entrance pavilion
      if (detail) window(f, s, 1.05, 0.8, 1.6, 0.3, 0.16)
      window(f, s, 1.35, 2.5, 5.2, 0.3, 0.25)
      window(f, s, 1.2, 7.0, 9.3, 0.3, 0.24)
    }
  }
  // roofs: the hipped rear roof, the flatter front roof
  {
    const r0 = rect(-17.7, 17.4, 29.0, 44.6), r1 = rect(-16.2, 15.9, 30.5, 43.1)
    slate.loft([ring3(r0, N_COR), ring3(r1, 14.8)])
    hip(slate, r1, 14.8, 3.2)
    band(cu, r1, -0.17, 0.12, 14.55, 14.88) // its top runs in to the slope
    const f0 = rect(-17.7, 17.4, 17.9, 30.0), f1 = rect(-16.3, 16.0, 19.3, 28.6)
    slate.loft([ring3(f0, N_COR), ring3(f1, 14.6)])
    cap(slate, f1, 14.6)
    band(cu, f1, -0.05, 0.1, 14.4, 14.66, { bottom: false })
    walls(cu, orient(offset(f1, -0.05), false), 14.6, 14.66) // its edge towards the flat top
    prism(glass, rect(-6.0, 9.0, 20.0, 22.4), 14.6, 15.1, glass)
    // dormers: on the NW and SE slopes of both roofs, and on the NE end
    const slopeD = (depth: number) => N_COR + ((-depth - 0.4) / 1.45) * 3.7
    const fNW = F([-18.1, 46.6], [-18.1, 13.0]), fSE = F([17.8, 13.0], [17.8, 46.6])
    const dz0 = slopeD(-0.75), dz1 = slopeD(-0.75) + 1.6
    for (const y of [20.0, 23.8, 40.0, 42.8]) dormer(fNW, 46.6 - y, 1.1, -0.75, dz0, dz1, 1.4)
    for (const y of [20.6, 24.4, 40.4, 42.9]) dormer(fSE, y - 13.0, 1.1, -0.75, dz0, dz1, 1.4)
    const fNE = F([9.3, 45.0], [-10.7, 45.0])
    for (const s of [3.0, 7.0, 10.0, 13.0, 17.0]) dormer(fNE, s, 1.1, -0.75, dz0, dz1, 1.4)
    // chimneys
    for (const [x, y, z] of [[-15.6, 26.0, 19.5], [-15.6, 37.8, 19.5], [15.0, 38.8, 18.6]] as [number, number, number][]) {
      prism(brick, rect(x - 0.5, x + 0.5, y - 0.5, y + 0.5), 13.0, z, null)
      prism(sand, rect(x - 0.62, x + 0.62, y - 0.62, y + 0.62), z, z + 0.3, sand, true)
    }
  }
  // The domed bay on the Gorch-Fock-Wall side.
  {
    const c: XY = [-19.4, 31.9], r = 4.0
    const angs = detail ? [90, 100, 110, 120, 130, 140, 150, 210, 220, 230, 240, 250, 260, 270] : [90, 120, 150, 210, 240, 270]
    const arc: XY[] = angs.map((a): XY => [c[0] + r * Math.cos((a * Math.PI) / 180), c[1] + r * Math.sin((a * Math.PI) / 180)])
    const n = arc.length - 1
    const ring: XY[] = [[-18.45, 35.9], ...arc, [-18.45, 27.9]]
    walls(brick, ring, FOOT, N_COR, (i) => i === ring.length - 1)
    footLine(arc)
    cap(slate, ring, N_COR)
    const faces: Face[] = []
    for (let i = 0; i < n; i++) faces.push(F(arc[i], arc[i + 1]))
    for (const f of faces) {
      f.block(sand, f.L / 2, f.L, N_COR - 0.55, N_COR, 0.4, sand, true, 0)
    }
    const mid = faces.reduce((a, b) => (b.L > a.L ? b : a))
    // the arched door with its hood, the big arched window and its balcony, in a sandstone frame
    const M = mid.L / 2
    mid.block(sand, M, 3.4, 0.5, 10.0, 0.08, null, false, 0)
    door(mid, M, 1.7, 3.6, 1, 0.08)
    stoop(mid, M, 2.4, 1.0, stepEnd(2.3))
    window(mid, M, 1.7, 6.2, 9.4, 1, 0.3, 0.08)
    mid.block(slate, M, 3.0, 4.0, 4.2, 1.2, slate, true, 0.08)
    mid.block(sand, M, 2.6, 5.3, 5.65, 0.8, sand, true, 0.08)
    railing(mid, M - 1.3, M + 1.3, 5.65, 6.5, 0.75)
    for (const f of [faces[1], faces[n - 2]]) { window(f, f.L / 2, 1.0, 2.5, 5.0, 0.3, 0.2); window(f, f.L / 2, 0.9, 7.0, 9.2, 0.3, 0.2) }
    // the bell roof: slate with copper ribs, a copper lantern
    const prof: [number, number][] = [[r + 0.3, N_COR], [r + 0.25, N_COR + 0.4], [r - 0.1, 12.6], [r - 0.7, 14.2], [r - 1.6, 15.5], [r - 2.6, 16.2], [0.95, 16.4]]
    revolve(slate, c, prof, detail ? 20 : 8, 0, true)
    revolve(cu, c, [[1.1, 16.4], [1.0, 17.3], [1.2, 17.45], [0.7, 18.0], [0.12, 18.8]], CYL, 0, true)
    // copper ribs on the bell roof's front half
    if (detail) for (let k = 1; k < 8; k++) {
      const th = Math.PI / 2 + (Math.PI * k) / 8
      const u: XY = [Math.cos(th), Math.sin(th)], v: XY = [-u[1] * 0.12, u[0] * 0.12]
      for (let j = 0; j < prof.length - 1; j++) {
        const [ra, za] = prof[j], [rb, zb] = prof[j + 1]
        const A: XY = [c[0] + u[0] * (ra + 0.07), c[1] + u[1] * (ra + 0.07)], B: XY = [c[0] + u[0] * (rb + 0.07), c[1] + u[1] * (rb + 0.07)]
        poly(cu, [[A[0] - v[0], A[1] - v[1], za], [A[0] + v[0], A[1] + v[1], za], [B[0] + v[0], B[1] + v[1], zb], [B[0] - v[0], B[1] - v[1], zb]], [u[0] * (zb - za), u[1] * (zb - za), ra - rb])
      }
    }
  }
  // The entrance pavilion on the Dammtorwall (DS598n): segmental gable, three doors, canopy.
  {
    const x0 = 17.8, x1 = 21.2, y0 = 27.1, y1 = 37.3
    const r = rect(14.0, x1, y0, y1)
    walls(brick, r, FOOT, N_COR, (i) => i === 3)
    foot(orient(r, true), (i) => i === 3)
    const f = F([x1, y0], [x1, y1]), W = f.L
    f.block(sand, W / 2, W, 4.45, 4.75, 0.2, sand, true, 0)
    f.block(sand, W / 2, W, N_COR - 1.0, N_COR, 0.42, sand, true, 0)
    for (const ds of [-4.55, -1.6, 1.6, 4.55]) pilaster(f, W / 2 + ds, 1.0, 4.75, N_COR - 1.0, 0.16, 0.5, 0.35)
    for (const ds of [-3.2, 0, 3.2]) {
      door(f, W / 2 + ds, 1.7, 3.7, 0.25)
      window(f, W / 2 + ds, 1.5, 5.4, 8.5, 0.35, 0.25)
      oculus(f, W / 2 + ds, 9.35, 0.5, 0, 0.3)
    }
    { // the broad segmental gable: a deep stone moulding under copper, a barrel roof behind, a finial
      const hw = W / 2, h = 3.0, Rr = (hw * hw + h * h) / (2 * h), a0 = Math.asin(hw / Rr), n = detail ? 9 : 3
      curvedGable(f, hw, N_COR, Array.from({ length: n + 1 }, (_, i): XY => [Rr * Math.sin((a0 * i) / n), h - Rr + Rr * Math.cos((a0 * i) / n)]), 0.6, 0.02, 5.6, brick, slate)
      const q = f.P(hw, 0, -0.1)
      if (detail) revolve(cu, [q[0], q[1]], [[0.2, N_COR + h], [0.08, N_COR + h + 0.3], [0.2, N_COR + h + 0.55], [0.04, N_COR + h + 1.1]], 8, 0, false)
    }
    f.quad(sand, W / 2, 2.4, N_COR + 0.35, N_COR + 1.9, 0.1)
    f.quad(win, W / 2, 1.6, N_COR + 0.5, N_COR + 1.7, 0.16)
    // the iron canopy along the front
    prism(glass, rect(x1 + 0.1, x1 + 3.0, y0 - 0.6, y1 + 0.6), 4.2, 4.42, glass, true)
    const g = F([x1 + 3.0, y0 - 0.6], [x1 + 3.0, y1 + 0.6])
    g.block(slate, g.L / 2, g.L + 0.12, 3.9, 4.25, 0.08, slate, true, -0.08, true)
    for (const s of detail ? [0.2, 4.0, 7.6, 11.2] : [0.2, 11.2]) cyl(slate, g.P(s, 0, -0.15).slice(0, 2) as XY, 0.09, 0.09, FOOT, 3.9, 6, null)
  }

  // up to the street datum (Part keeps glTF's axes: y is up)
  for (const p of [brick, sand, slate, cu, win, glass]) for (let i = 1; i < p.pos.length; i += 3) p.pos[i] += LIFT
  return { brick, sand, slate, cu, win, glass }
}

// ===== Materials ==============================================================
/** Floodlights before the front: the pavilion's and bays' front faces, brightest low. */
const frontLight = (p: V3, n: V3) => (p[1] > -31 || n[2] > 0.6 || n[1] > 0.2 ? 0 : Math.max(0.3, 1 - 0.04 * Math.max(0, p[2] - LIFT)))
if (import.meta.main) {
  for (const detail of [false, true]) {
    const m = build(detail)
    const parts = [
      { part: m.brick, material: { ...finish('laeisz-brick', 0x8f574c), floodlight: frontLight } as MaterialSpec },
      { part: m.sand, material: { ...finish('laeisz-sandstone', 0xe6dccb), floodlight: frontLight } as MaterialSpec },
      { part: m.slate, material: { ...finish('laeisz-slate', 0x8d9194) } },
      { part: m.cu, material: { ...finish('laeisz-verdigris', 0x7fae9d) } },
      { part: m.win, material: { ...PALETTE.window } },
      { part: m.glass, material: { ...PALETTE.glass } },
    ]
    const name = detail ? 'hamburg-laeiszhalle.detail' : 'hamburg-laeiszhalle'
    const glb = writeGlb('hamburg-laeiszhalle', parts)
    await Bun.write(new URL(`../models/${name}.glb`, import.meta.url), glb)
    console.log(`${name} ${parts.reduce((k, p) => k + p.part.triangles, 0)} triangles, ${(glb.length / 1024).toFixed(0)} KB`)
  }
}
