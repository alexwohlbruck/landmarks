/**
 * Hamburger Kunsthalle, Glockengießerwall 5, Hamburg-Altstadt: the art
 * museum's two historic buildings, which meet above ground and are one
 * model here:
 * - the Altbau of 1863-69 (Georg Theodor Schirrmacher and Hermann von der
 *   Hude), a neo-Renaissance hall of yellow-red brick with red sandstone and
 *   terracotta dressings, statues in niches and statue groups on its towers;
 * - the Neubau of 1909-19 (Fritz Schumacher, carried out by Albert Erbe), a
 *   grey shell-limestone block behind it with the domed rotunda facing the
 *   Hauptbahnhof, rows of hipped skylight lanterns on its roof, a portico on
 *   the Glockengießerwall and the round Hubertus-Wald-Forum porch.
 * The Galerie der Gegenwart (O. M. Ungers, 1997) stands apart on its own
 * granite plinth to the north-west, joined only underground: it is its own
 * model (hamburg-galerie-der-gegenwart). Original procedural geometry,
 * CC0-1.0.
 *
 * bun generators/hamburg-kunsthalle.ts
 * Writes models/hamburg-kunsthalle.glb (Low) and
 * models/hamburg-kunsthalle.detail.glb (High).
 *
 * Model frame: x, y, z metres, z up, turned to the catalog bearing 43.2 (the
 * Altbau's OSM edges run at 43.2 / 133.2 deg), so +y points north-east along
 * the Altbau's west front and +x south-east, toward the Hauptbahnhof. Origin
 * = the area centroid of the OSM outline way/316353727: 10.003461 E,
 * 53.554986 N. The Neubau's OSM edges run 3.95 deg further round (47.1 deg);
 * it is built in its own sub-frame (u, v) turned by that much (see L).
 *
 * Identity. The assignment's way/142944355 is the museum's tourism=museum
 * area, not a building. The building is relation/4259123 (type=building,
 * dsa Baudenkmal 11845/11846) with outline way/316353727 and the parts
 * 316353725 (Altbau, 1869, brick), 808529078 (its raised centre), 808529075,
 * -076, -077 (the link), 808529072, -071, -070, -069 (Neubau), 808529068 (the
 * Glockengießerwall portico), 808529067 (a block on the railway side) and
 * 316353726 (the rotunda and dome).
 *
 * What makes it the Kunsthalle, and how each is drawn
 * 1. The Altbau's west front (now the entrance from the plateau): a raised
 *    centre with a seven-bay loggia of red sandstone columns and arches, an
 *    attic of seven rosette panels, two towers with statues in niches and
 *    statue groups on top, lower brick wings with aedicule niches, and corner
 *    pavilions crowned by small green copper lanterns.
 * 2. The warm yellow-red brick against red sandstone dressings.
 * 3. The rotunda of the Neubau toward the Hauptbahnhof: a giant Ionic
 *    colonnade, KUNSTHALLE on the frieze, an attic drum and the pale
 *    verdigris dome with an oculus.
 * 4. The Neubau's grey limestone block, its Glockengießerwall portico, and
 *    the rows of brown hipped skylight lanterns on its roof round a pale
 *    glass roof and a green copper hipped roof.
 * 5. The Altbau's glass skylights: pyramids on the wings, long ridges on
 *    the raised centre.
 *
 * Sources
 * - OSM, (c) OpenStreetMap contributors, ODbL: the outline and parts above
 *   (plan, the side recesses of the Altbau, the raised centre, the Neubau's
 *   turn, the portico, the rotunda). The relation is tagged "height
 *   estimated", so its heights (14/20/16/30) were not used as measurements.
 * - LGV Hamburg orthophoto 2024 (DOP 20 cm, "DOP Zeitreihe belaubt"),
 *   Freie und Hansestadt Hamburg, LGV, Datenlizenz Deutschland Namensnennung
 *   2.0 (dl-de/by-2-0), https://geodienste.hamburg.de/wms_dop_zeitreihe_belaubt:
 *   every skylight and lantern on the roofs (turned into this frame with the
 *   grid convergence, 0.81 deg), the pale glass roof and the green hipped roof
 *   of the Neubau, the dome's oculus, the roof colours. The LoD2-DE service
 *   (api.hamburg.de) answered 502 or timed out on every try during this
 *   build, so no LoD2 height was used (a doubt).
 * - Map terrain: Mapterhorn z15 via tools/terrain.ts. Here it is a surface
 *   model with a 12 m hump over the building, not ground (see Ground).
 * - Published (https://de.wikipedia.org/wiki/Hamburger_Kunsthalle and the
 *   plaque at the Neubau's portico): Altbau 1863-68/69 by Schirrmacher and
 *   von der Hude on the former Alsterhöhe bastion, sculpture with artists'
 *   portraits and allegorical groups; southern extension 1914-19 by Albert
 *   Erbe after Fritz Schumacher.
 * - Photos (Wikimedia Commons), opened and compared:
 *   "Hamburger.Kunsthalle", Membeth, CC0 (west front, frontal, overcast)
 *     https://commons.wikimedia.org/wiki/File:Hamburger.Kunsthalle.jpg
 *   "Hamburg Kunsthalle 463-h", Pedelecs, CC BY-SA 3.0 (west front)
 *     https://commons.wikimedia.org/wiki/File:Hamburg_Kunsthalle_463-h.jpg
 *   "Hamburg Kunsthalle 1" and "2", Andrzej Otrębski, CC BY-SA 4.0 (west front, 2025)
 *     https://commons.wikimedia.org/wiki/File:Hamburg_Kunsthalle_1.jpg
 *     https://commons.wikimedia.org/wiki/File:Hamburg_Kunsthalle_2.jpg
 *   "Rückseite der Hamburger Kunsthalle - panoramio", Axel Schnell, CC BY-SA 3.0 (west front)
 *     https://commons.wikimedia.org/wiki/File:R%C3%BCckseite_der_Hamburger_Kunsthalle_-_panoramio.jpg
 *   "Hamburg Kunsthalle 01", Huhu Uet, CC BY 3.0 (south-west front)
 *     https://commons.wikimedia.org/wiki/File:Hamburg_Kunsthalle_01.jpg
 *   "Kunsthalle night", Morn the Gorn, CC BY-SA 3.0 (west corner floodlit)
 *     https://commons.wikimedia.org/wiki/File:Kunsthalle_night.jpg
 *   "Kunsthalle Hamburg - Joy of Museums", Joyofmuseums, CC BY-SA 4.0 (south-west side, Hubertus-Wald-Forum)
 *     https://commons.wikimedia.org/wiki/File:Kunsthalle_Hamburg_-_Joy_of_Museums.jpg
 *   "Hamburg Kunsthalle DS506", AltSylt, CC BY-SA 4.0 (Hubertus-Wald-Forum porch)
 *     https://commons.wikimedia.org/wiki/File:Hamburg_Kunsthalle_DS506.jpg
 *   "Kunsthalle - panoramio (4)", hh oldman, CC BY 3.0 (Neubau portico on the Glockengießerwall)
 *     https://commons.wikimedia.org/wiki/File:Kunsthalle_-_panoramio_(4).jpg
 *   "Kunsthalle - panoramio (3)", hh oldman, CC BY 3.0 (rotunda)
 *     https://commons.wikimedia.org/wiki/File:Kunsthalle_-_panoramio_(3).jpg
 *   "Hamburger Kunsthalle-", Yair-haklai, CC BY-SA 4.0 (rotunda and dome, 2026)
 *     https://commons.wikimedia.org/wiki/File:Hamburger_Kunsthalle-.jpg
 *   "Hamburg.Kunsthalle.Kuppel.wmt", Wmeinhart, CC BY-SA 3.0 (rotunda and the south-east front)
 *     https://commons.wikimedia.org/wiki/File:Hamburg.Kunsthalle.Kuppel.wmt.jpg
 *   "2013-06-08 Projekt Heißluftballon - Highflyer DSCF7733", Martina Nolte, CC BY-SA 3.0 de (the dome and lanterns from above)
 *     https://commons.wikimedia.org/wiki/File:2013-06-08_Projekt_Hei%C3%9Fluftballon_-_Highflyer_DSCF7733.jpg
 *   "Hamburger Kunsthalle Altbau 001", Oursana, CC0 (north corner pavilion)
 *     https://commons.wikimedia.org/wiki/File:Hamburger_Kunsthalle_Altbau_001.jpg
 *   "Kunsthalle-Hamburg-bei-Nacht", Juicebable, CC BY-SA 4.0 (west front at night)
 *     https://commons.wikimedia.org/wiki/File:Kunsthalle-Hamburg-bei-Nacht.jpg
 *
 * Measured / published / estimated
 * - Plan: OSM, symmetrised where the Altbau is symmetric (west front 53.3 m,
 *   centre 30.4 m, side recesses 19.6 m long and 2.5 m deep). The orthophoto
 *   roof edges sit up to 2.3 m inside OSM's west and south-west edges; OSM
 *   was kept (the map hides that footprint), the roof features placed from
 *   the orthophoto.
 * - Altbau heights, estimated from the frontal west photos ("Hamburger.
 *   Kunsthalle", scaled by the front's OSM width 53.3 m; "463-h" agrees to
 *   0.5 m), above the plateau / entrance level: wing cornice 10.6, wing
 *   parapet 11.7, loggia arches to 7.9, frieze 8.6-9.8, centre cornice 15.5,
 *   centre parapet 16.5, towers 16.9, statue groups to 18.6, corner lanterns
 *   to 13.5. The entrance level stands LIFT_A = 2.2 m over the side streets
 *   (the basement storey with small windows in "Joy of Museums" and "Kunsthalle
 *   night"; the steps at the west corners).
 * - Neubau heights, estimated from "Kunsthalle - panoramio (4)" and the
 *   rotunda photos (scaled by the rotunda's OSM diameter 21.8 m): cornice
 *   15.0, parapet 15.6, south-east end pavilions 16.6, portico columns 6.6,
 *   its pediment to 9.4; rotunda colonnade on a 0.9 m stepped podium to
 *   13.4, entablature and cornice to 16.2, attic drum to 20.4, a dark copper
 *   ring to 21.0, the dome's rise 7.2 m (measured off the near-level
 *   "Kuppel.wmt" view as rise / half-width 0.75, foreshortening allowed
 *   for), the oculus to 28.6. OSM says 30 m with a 10 m dome; the photos
 *   show a flatter cap.
 * - Lanterns: plan from the orthophoto (8.4 m squares), height estimated
 *   from the balloon photo and "panoramio (4)": glazing 2.1 m, hip 1.8 m.
 * - Bays: the west front's seven arches, the wings' niches, the south-west
 *   front's three tall windows per wing and the recessed arcade from the
 *   photos. The north-east (railway) side of both buildings is in no
 *   evidence photo: the Altbau's is mirrored from the south-west, the
 *   Neubau's drawn with the same top-floor windows; the block way/808529067
 *   there is plain. Which bays of the Neubau's south-west front have
 *   windows on the lower floors is read from two photos only (a doubt).
 * - Colours from the overcast and daylight photos, pulled to the palette's
 *   lightness: brick #c08a62 (sampled #9c6f4a in rain), red sandstone
 *   #8f5a46, shell limestone #d3cdbe, verdigris #9cc4ad (2026 photo:
 *   pale verdigris, the copper rings at the drum and the dome's foot dark
 *   brown, drawn in the sandstone colour like the lanterns' brown roofs),
 *   roofs and glass roofs #9a9792 (one material: the six-material cap).
 *
 * Ground. The map's terrain here is a surface model: a hump of up to 12 m
 * over the building itself. The real ground: the Glockengießerwall at the
 * Neubau's portico and the rotunda's forecourt, the side walks along the
 * Altbau 1.5 m under its entrance level, and the plateau of the Galerie der
 * Gegenwart at that entrance level before the west front. y = 0 is the side
 * walks' level; the Altbau stands on a 2.2 m basement (LIFT_A; about 1.5 m really, the rest makes its entrance meet the drawn square of hamburg-galerie-der-gegenwart). The terrain
 * check passes for the base but lists the low tops (the plinth bands, the
 * rotunda's steps, the porch roofs) as buried up to 5.3 m under that hump:
 * the terrain is wrong for the site here, so the model keeps the photos'
 * heights.
 *
 * Night: the Altbau is floodlit from below on all its fronts ("Kunsthalle
 * night", "Kunsthalle-Hamburg-bei-Nacht"): brick and sandstone carry
 * _FLOODLIGHT, brightest low. The rotunda's colonnade is lit as well. Windows
 * glow; skylights and lanterns stay dark.
 */
import { Part, writeGlb, type MaterialSpec, type V3 } from './mesh'
import { PALETTE, finish } from './palette'

type XY = [number, number]

// ===== Frames ================================================================
/** The Altbau's own symmetric frame: a along x, b along y, centred. */
const AX0 = -46.2, BY0 = 1.65
const A = (a: number, b: number): XY => [AX0 + a, BY0 + b]
/** The Neubau's sub-frame, turned 3.95 deg clockwise from the model frame. */
const NB = (-3.95 * Math.PI) / 180, NC = Math.cos(NB), NS = Math.sin(NB)
const L = (u: number, v: number): XY => [u * NC - v * NS, u * NS + v * NC]
/** The point on the Neubau's line u whose model y is Y. */
const LY = (u: number, Y: number): XY => L(u, (Y - u * NS) / NC)

// ===== Heights ===============================================================
const LIFT_A = 2.2
const AW_COR = 10.6, AW_TOP = 11.7 // Altbau wing cornice and parapet (above LIFT_A)
const AC_COR = 15.5, AC_TOP = 16.5 // the raised centre
const TOW = 16.9 // towers
const LINK_SW = 12.5, LINK_NE = 13.0, LINK_MID = 4.0
const N_COR = 15.0, N_TOP = 15.6, N_END = 16.6 // Neubau
const ROT = { u: 59.69, v: 0.71, r: 10.9 }

// ===== Geometry helpers ======================================================
const crossP = (o: XY, a: XY, b: XY) => (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0])
const area = (r: XY[]) => r.reduce((s, p, i) => { const q = r[(i + 1) % r.length]; return s + p[0] * q[1] - q[0] * p[1] }, 0) / 2
const orient = (r: XY[], ccw: boolean) => ((area(r) > 0) === ccw ? r : [...r].reverse())
function segX(a: XY, b: XY, c: XY, d: XY) {
  const d1 = crossP(c, d, a), d2 = crossP(c, d, b), d3 = crossP(a, b, c), d4 = crossP(a, b, d)
  return d1 * d2 < 0 && d3 * d4 < 0
}
/** Ear clipping, holes joined by bridge edges (outer counter-clockwise, holes clockwise). */
function triangulate(outer: XY[], holes: XY[][] = []): XY[][] {
  let ring = orient(outer, true).slice()
  const all = [ring, ...holes]
  for (const h0 of holes) {
    const h = orient(h0, false)
    let best: [number, number, number] | null = null
    for (let i = 0; i < h.length; i++) for (let j = 0; j < ring.length; j++) {
      const a = h[i], b = ring[j]
      const d = Math.hypot(a[0] - b[0], a[1] - b[1])
      if (best && d >= best[2]) continue
      let ok = true
      for (const r of all.concat([h])) for (let k = 0; k < r.length && ok; k++) {
        const c = r[k], e = r[(k + 1) % r.length]
        if (c === a || e === a || c === b || e === b) continue
        if (segX(a, b, c, e)) ok = false
      }
      if (ok) best = [i, j, d]
    }
    if (!best) throw new Error('no bridge')
    const [i, j] = best
    const hr = [...h.slice(i), ...h.slice(0, i), h[i]]
    ring = [...ring.slice(0, j + 1), ...hr, ring[j], ...ring.slice(j + 1)]
  }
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
        if ((p[0] === a[0] && p[1] === a[1]) || (p[0] === b[0] && p[1] === b[1]) || (p[0] === c[0] && p[1] === c[1])) continue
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
/** A flat cap over any simple ring with holes. */
function cap(part: Part, outer: XY[], holes: XY[][], z: number, up = true) {
  for (const t of triangulate(outer, holes)) poly(part, t.map(([x, y]): V3 => [x, y, z]), [0, 0, up ? 1 : -1])
}
/** Walls along a ring (counter-clockwise) from z0 to z1, facing out. */
function walls(part: Part, ring: XY[], z0: number, z1: number, skip: (i: number) => boolean = () => false) {
  ring.forEach((a, i) => {
    if (skip(i)) return
    const b = ring[(i + 1) % ring.length]
    poly(part, [[a[0], a[1], z0], [b[0], b[1], z0], [b[0], b[1], z1], [a[0], a[1], z1]], [b[1] - a[1], a[0] - b[0], 0])
  })
}
/** A closed prism over a ring (any winding): walls, top and, optionally, bottom. */
function prism(part: Part, ring0: XY[], z0: number, z1: number, top: Part | null = part, bottom = false) {
  const ring = orient(ring0, true)
  walls(part, ring, z0, z1)
  if (top) cap(top, ring, [], z1, true)
  if (bottom) cap(part, ring, [], z0, false)
}
/** A band round a ring: from offset o0 to o1 (out of the wall), z0 to z1; front, top and underside. */
function band(part: Part, ring: XY[], o0: number, o1: number, z0: number, z1: number, opts: { top?: Part | null; bottom?: boolean } = {}) {
  const Ao = offset(ring, o0), Bo = offset(ring, o1), n = ring.length
  for (let i = 0; i < n; i++) {
    const j = (i + 1) % n, a = ring[i], b = ring[j]
    const out: V3 = [b[1] - a[1], a[0] - b[0], 0]
    poly(part, [[Bo[i][0], Bo[i][1], z0], [Bo[j][0], Bo[j][1], z0], [Bo[j][0], Bo[j][1], z1], [Bo[i][0], Bo[i][1], z1]], out)
    const tp = opts.top === undefined ? part : opts.top
    if (tp) poly(tp, [[Ao[i][0], Ao[i][1], z1], [Ao[j][0], Ao[j][1], z1], [Bo[j][0], Bo[j][1], z1], [Bo[i][0], Bo[i][1], z1]], [0, 0, 1])
    if (opts.bottom !== false) poly(part, [[Ao[i][0], Ao[i][1], z0], [Ao[j][0], Ao[j][1], z0], [Bo[j][0], Bo[j][1], z0], [Bo[i][0], Bo[i][1], z0]], [0, 0, -1])
  }
}
/** A rectangle as a ring, from a frame function. */
const rectIn = (F: (p: number, q: number) => XY, p0: number, p1: number, q0: number, q1: number): XY[] => [F(p0, q0), F(p1, q0), F(p1, q1), F(p0, q1)]
const M = (x: number, y: number): XY => [x, y]
/** A hipped roof over a rectangle (ring of 4, counter-clockwise), the ridge along its longer sides. */
function hip(part: Part, r: XY[], z0: number, rise: number) {
  const [p0, p1, p2, p3] = orient(r, true)
  const l01 = Math.hypot(p1[0] - p0[0], p1[1] - p0[1]), l12 = Math.hypot(p2[0] - p1[0], p2[1] - p1[1])
  const c: XY = [(p0[0] + p2[0]) / 2, (p0[1] + p2[1]) / 2]
  // half the excess of the long side over the short one, along the long side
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
/** A gabled roof over a rectangle, the ridge along p0->p1 (the first edge). Gable ends in `end`. */
function gable(part: Part, end: Part, r: XY[], z0: number, rise: number) {
  const [p0, p1, p2, p3] = r
  const m0: XY = [(p0[0] + p3[0]) / 2, (p0[1] + p3[1]) / 2], m1: XY = [(p1[0] + p2[0]) / 2, (p1[1] + p2[1]) / 2]
  const R0: V3 = [m0[0], m0[1], z0 + rise], R1: V3 = [m1[0], m1[1], z0 + rise]
  const Z = (p: XY): V3 => [p[0], p[1], z0]
  const c: XY = [(p0[0] + p2[0]) / 2, (p0[1] + p2[1]) / 2]
  const side = (a: XY, b: XY) => { const m: XY = [(a[0] + b[0]) / 2 - c[0], (a[1] + b[1]) / 2 - c[1]]; return [m[0], m[1], Math.hypot(m[0], m[1])] as V3 }
  poly(part, [Z(p0), Z(p1), R1, R0], side(p0, p1))
  poly(part, [Z(p2), Z(p3), R0, R1], side(p2, p3))
  poly(end, [Z(p1), Z(p2), R1], [m1[0] - c[0], m1[1] - c[1], 0])
  poly(end, [Z(p3), Z(p0), R0], [m0[0] - c[0], m0[1] - c[1], 0])
}
/** A vertical cylinder (or cone frustum) of n sides; optional top and bottom caps. */
function cyl(part: Part, c: XY, r0: number, r1: number, z0: number, z1: number, n: number, topCap: Part | null = part, ph = 0, bottom = false) {
  const ring = (r: number, z: number): V3[] => Array.from({ length: n }, (_, i) => [c[0] + r * Math.cos(ph + (2 * Math.PI * i) / n), c[1] + r * Math.sin(ph + (2 * Math.PI * i) / n), z])
  part.loft([ring(r0, z0), ring(r1, z1)])
  if (topCap && r1 > 1e-6) poly(topCap, ring(r1, z1), [0, 0, 1])
  if (bottom && r0 > 1e-6) poly(part, ring(r0, z0), [0, 0, -1])
}
/** A flat ring (annulus) between radii r0 < r1, facing up or down. */
function annulus(part: Part, c: XY, r0: number, r1: number, z: number, n: number, up = true, ph = 0) {
  for (let i = 0; i < n; i++) {
    const t0 = ph + (2 * Math.PI * i) / n, t1 = ph + (2 * Math.PI * (i + 1)) / n
    const P = (r: number, t: number): V3 => [c[0] + r * Math.cos(t), c[1] + r * Math.sin(t), z]
    poly(part, [P(r0, t0), P(r1, t0), P(r1, t1), P(r0, t1)], [0, 0, up ? 1 : -1])
  }
}
/** A ring moulding round a drum of radius rIn: its outer face, top and underside. */
function ringBand(part: Part, c: XY, rIn: number, rOut: number, z0: number, z1: number, n: number, top = true) {
  cyl(part, c, rOut, rOut, z0, z1, n, null)
  if (top) annulus(part, c, rIn, rOut, z1, n, true)
  annulus(part, c, rIn, rOut, z0, n, false)
}

// ===== Faces =================================================================
/** A wall face from a to b (counter-clockwise ring order); s runs along it, d out of it. */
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
  const arched = (part: Part, s: number, w: number, h0: number, spring: number, d = 0.06, n?: number) => poly(part, arch(s, w, h0, spring, d, n), N)
  /** An archivolt round a round head, R wide, d proud, with its outer edge. */
  const archBand = (part: Part, s: number, w: number, spring: number, R: number, d: number, n = ARC) => {
    const o2 = arch(s, w + 2 * R, spring, spring, d, n).slice(2), i2 = arch(s, w, spring, spring, d, n).slice(2)
    for (let k = 0; k < o2.length - 1; k++) poly(part, [o2[k], o2[k + 1], i2[k + 1], i2[k]], N)
    for (let k = 0; k < o2.length - 1; k++) {
      const q0 = o2[k], q1 = o2[k + 1]
      const back0: V3 = [q0[0] - N[0] * d, q0[1] - N[1] * d, q0[2]], back1: V3 = [q1[0] - N[0] * d, q1[1] - N[1] * d, q1[2]]
      const c0 = P(s, spring, 0)
      const mid: V3 = [(q0[0] + q1[0]) / 2 - c0[0], (q0[1] + q1[1]) / 2 - c0[1], (q0[2] + q1[2]) / 2 - spring]
      poly(part, [back0, back1, q1, q0], mid)
    }
  }
  /** A box proud of the face: front, ends, top and underside. */
  const block = (part: Part, s: number, w: number, h0: number, h1: number, d: number, top: Part | null = part, bottom = true, d0 = 0) => {
    const [p, q] = [s - w / 2, s + w / 2]
    poly(part, [P(p, h0, d), P(q, h0, d), P(q, h1, d), P(p, h1, d)], N)
    poly(part, [P(p, h0, d0), P(p, h0, d), P(p, h1, d), P(p, h1, d0)], [-t[0], -t[1], 0])
    poly(part, [P(q, h0, d0), P(q, h0, d), P(q, h1, d), P(q, h1, d0)], [t[0], t[1], 0])
    if (top) poly(top, [P(p, h1, d0), P(q, h1, d0), P(q, h1, d), P(p, h1, d)], [0, 0, 1])
    if (bottom) poly(part, [P(p, h0, d0), P(q, h0, d0), P(q, h0, d), P(p, h0, d)], [0, 0, -1])
  }
  /** A triangular pediment proud of the face, on a base at h0. */
  const pediment = (part: Part, s: number, w: number, h0: number, rise: number, d: number) => {
    const tri: V3[] = [P(s - w / 2, h0, d), P(s + w / 2, h0, d), P(s, h0 + rise, d)]
    poly(part, tri, N)
    const T: V3[] = [P(s - w / 2, h0, 0), P(s, h0 + rise, 0), P(s + w / 2, h0, 0)]
    poly(part, [T[0], T[1], tri[2], tri[0]], [-t[0] * rise, -t[1] * rise, w / 2])
    poly(part, [T[1], T[2], tri[1], tri[2]], [t[0] * rise, t[1] * rise, w / 2])
  }
  return { a, b, L: Lf, t, o, P, N, quad, arch, arched, archBand, block, pediment }
}
type Face = ReturnType<typeof face>

// ===== The model =============================================================
function build(detail: boolean) {
  const brick = new Part(), sand = new Part(), stone = new Part(), win = new Part(), cu = new Part(), roof = new Part()
  const ARC = detail ? 8 : 5
  const F = (a: XY, b: XY) => face(a, b, ARC)
  const CYL = detail ? 12 : 8

  /** A statue: plinth, body and head, standing out of a face at s, from h. */
  function statue(f: Face, part: Part, s: number, h: number, Hh: number, d: number) {
    if (detail) {
      f.block(part, s, 0.62, h, h + 0.25, d + 0.3, part, false, d - 0.05)
      f.block(part, s, 0.5, h + 0.25, h + Hh * 0.82, d + 0.25, part, false, d - 0.05)
      f.block(part, s, 0.26, h + Hh * 0.82, h + Hh, d + 0.2, part, false, d - 0.05)
    } else f.block(part, s, 0.55, h, h + Hh, d + 0.25, part, false, d - 0.05)
  }
  /** A round-headed niche with a statue: a sandstone frame, the niche drawn as a brick arch proud of it. */
  function niche(f: Face, s: number, h0: number, h1: number, w: number, d: number) {
    const spring = h1 - w / 2
    f.block(sand, s, w + 0.5, h0 - 0.25, h1 + 0.25, d + 0.06, sand, true, d)
    f.arched(brick, s, w, h0, spring, d + 0.12)
    statue(f, stone, s, h0 + 0.1, Math.min(2.3, h1 - h0 - 0.5), d + 0.12)
    if (detail) f.archBand(sand, s, w, spring, 0.14, d + 0.2)
  }
  /** A statue group on a tower top: a pedestal and two figures. `dir` points out of the front. */
  function group(c: XY, z: number, dir: XY) {
    const n: XY = [dir[1], -dir[0]]
    const at = (p: number, q: number): XY => [c[0] + dir[0] * p + n[0] * q, c[1] + dir[1] * p + n[1] * q]
    prism(sand, [at(-0.9, -0.95), at(0.9, -0.95), at(0.9, 0.95), at(-0.9, 0.95)], z, z + 0.45)
    if (detail) {
      prism(sand, [at(-0.6, -0.75), at(0.35, -0.75), at(0.35, -0.05), at(-0.6, -0.05)], z + 0.45, z + 1.85)
      prism(sand, [at(-0.5, 0.05), at(0.45, 0.05), at(0.45, 0.75), at(-0.5, 0.75)], z + 0.45, z + 1.6)
      prism(sand, [at(-0.3, -0.58), at(0.05, -0.58), at(0.05, -0.23), at(-0.3, -0.23)], z + 1.85, z + 2.2)
      prism(sand, [at(-0.2, 0.23), at(0.15, 0.23), at(0.15, 0.58), at(-0.2, 0.58)], z + 1.6, z + 1.95)
    } else prism(sand, [at(-0.55, -0.7), at(0.4, -0.7), at(0.4, 0.7), at(-0.55, 0.7)], z + 0.45, z + 2.0)
  }
  /** A copper lantern on a corner pavilion. */
  function lantern(c: XY, z: number) {
    cyl(cu, c, 0.6, 0.6, z, z + 0.9, CYL, null)
    cyl(cu, c, 0.85, 0.12, z + 0.9, z + 1.6, CYL, cu, 0, true)
  }

  // ---------------------------------------------------------------------------
  // ALTBAU, in its symmetric frame (a, b); counter-clockwise ring, the side
  // fronts recessed 2.5 m over |a| < 9.8.
  const H = (h: number) => LIFT_A + h
  const AR: XY[] = [
    A(-23.5, 26.65), A(-23.5, -26.65), A(-9.8, -26.65), A(-9.8, -24.15), A(9.8, -24.15), A(9.8, -26.65),
    A(23.5, -26.65), A(23.5, 26.65), A(9.8, 26.65), A(9.8, 24.15), A(-9.8, 24.15), A(-9.8, 26.65),
  ]
  const CB = 15.2 // the raised centre's half width
  const RZ = H(AW_TOP) - 0.7, CZ = H(AC_TOP) - 0.8 // roof levels inside the parapets
  walls(brick, AR, 0, H(AW_TOP))
  const wingN: XY[] = [A(-23.5, CB), A(23.5, CB), A(23.5, 26.65), A(9.8, 26.65), A(9.8, 24.15), A(-9.8, 24.15), A(-9.8, 26.65), A(-23.5, 26.65)]
  const wingS: XY[] = [A(-23.5, -26.65), A(-9.8, -26.65), A(-9.8, -24.15), A(9.8, -24.15), A(9.8, -26.65), A(23.5, -26.65), A(23.5, -CB), A(-23.5, -CB)]
  for (const w of [wingN, wingS]) {
    const inner = offset(w, -0.35)
    cap(roof, inner, [], RZ)
    walls(brick, [...inner].reverse(), RZ, H(AW_TOP))
    cap(sand, w, [orient(inner, false)], H(AW_TOP))
  }
  // The raised centre.
  const CR: XY[] = [A(-23.5, CB), A(-23.5, -CB), A(23.5, -CB), A(23.5, CB)]
  walls(brick, CR, H(AW_TOP), H(AC_TOP))
  {
    const inner = offset(CR, -0.4)
    cap(roof, inner, [], CZ)
    walls(brick, [...inner].reverse(), CZ, H(AC_TOP))
    cap(sand, CR, [orient(inner, false)], H(AC_TOP))
  }
  // Basement band.
  band(sand, AR, 0, 0.12, H(-0.35), H(0.45))
  if (detail) {
    AR.forEach((p, i) => {
      const q = AR[(i + 1) % AR.length], f = F(p, q)
      if (f.L < 6 || Math.abs(p[0] - (AX0 + 23.5)) < 0.01 && Math.abs(q[0] - (AX0 + 23.5)) < 0.01) return
      const n = Math.floor(f.L / 3.4)
      for (let k = 0; k < n; k++) {
        const s = (f.L * (k + 0.5)) / n
        if (s < 3.4 || s > f.L - 3.4) continue
        f.quad(win, s, 0.9, 0.3, 0.95, 0.18)
      }
    })
  }

  // Corner pavilions: one prism per corner, 3.0 m in from each front and 0.3 m
  // proud of both; niches and relief panels on both outer faces; a copper lantern.
  for (const sa of [-1, 1]) for (const sb of [-1, 1]) {
    const a0 = sa * 23.5, b0 = sb * 26.65
    const ring = orient([A(a0 + sa * 0.3, b0 + sb * 0.3), A(a0 - sa * 3.0, b0 + sb * 0.3), A(a0 - sa * 3.0, b0 - sb * 3.0), A(a0 + sa * 0.3, b0 - sb * 3.0)], true)
    prism(brick, ring, H(0.45), H(AW_TOP + 0.2), sand)
    band(sand, ring, 0, 0.25, H(AW_COR - 0.45), H(AW_COR), { top: sand })
    const cc = A(a0 - sa * 1.35, b0 - sb * 1.35)
    lantern(cc, H(AW_TOP + 0.2))
    // its outer faces (the south-east ones stand behind the link)
    for (let i = 0; i < 4; i++) {
      const f = F(ring[i], ring[(i + 1) % 4])
      const out = f.o[0] * sa > 0.9 || f.o[1] * sb > 0.9
      if (!out || f.o[0] > 0.9) continue
      niche(f, f.L / 2, H(6.9), H(9.7), 1.0, 0)
      f.block(sand, f.L / 2, 1.6, H(0.9), H(6.2), 0.06)
      if (detail) {
        f.block(sand, f.L / 2, 1.1, H(1.4), H(2.4), 0.12)
        f.block(sand, f.L / 2, 1.1, H(4.6), H(5.6), 0.12)
      }
    }
  }

  // --- The west front (a = -23.5), s from its north end.
  {
    const f = F(A(-23.5, 26.65), A(-23.5, -26.65)), C = f.L / 2
    const sym = (d: number, fn: (s: number) => void) => { fn(C - d); fn(C + d) }
    // Wings: aedicule niche with a statue, inscription panel, frieze, cornice.
    sym(19.5, (s) => {
      niche(f, s, H(1.6), H(5.6), 1.1, 0.0)
      f.block(sand, s, 2.3, H(0.9), H(1.35), 0.2)
      f.block(sand, s, 2.6, H(5.85), H(6.0), 0.2)
      f.pediment(sand, s, 2.6, H(6.0), 0.7, 0.2)
      f.block(sand, s, 2.8, H(8.0), H(8.6), 0.1)
      f.block(sand, s, 8.4, H(7.0), H(7.35), 0.1)
    })
    f.block(sand, C, f.L - 6.6, H(AW_COR - 0.45), H(AW_COR), 0.4)
    // Towers flanking the loggia: full-depth piers, niches, reliefs, statue groups.
    sym(13.825, (s) => {
      const ring = orient([f.P(s - 1.375, 0, -1.6), f.P(s + 1.375, 0, -1.6), f.P(s + 1.375, 0, 0.35), f.P(s - 1.375, 0, 0.35)].map((p): XY => [p[0], p[1]]), true)
      prism(brick, ring, H(0.45), H(TOW), sand)
      niche(f, s, H(6.9), H(9.6), 1.0, 0.35)
      niche(f, s, H(11.4), H(14.2), 1.0, 0.35)
      f.block(sand, s, 1.7, H(0.9), H(6.2), 0.41)
      f.block(sand, s, 2.95, H(AC_COR - 0.5), H(AC_COR), 0.6)
      const c = f.P(s, 0, -0.62)
      group([c[0], c[1]], H(TOW), [f.o[0], f.o[1]])
    })
    // The loggia: seven arches on sandstone columns; doors and fanlights behind.
    const pitch = 24.9 / 7
    f.block(sand, C, 24.9, H(0.45), H(8.6), 0.06, null, false)
    for (let k = 0; k < 7; k++) {
      const s = C - 12.45 + pitch * (k + 0.5)
      f.arched(win, s, pitch - 0.6, H(0.45), H(6.4), 0.12)
      if (detail) {
        f.archBand(sand, s, pitch - 0.6, H(6.4), 0.18, 0.2)
        f.block(sand, s, pitch - 0.6, H(4.6), H(4.8), 0.18)
        f.block(sand, s, 0.9, H(7.95), H(8.5), 0.2)
      }
    }
    for (let k = 0; k <= 7; k++) {
      const s = C - 12.45 + pitch * k
      f.block(sand, s, 0.62, H(0.45), H(5.9), 0.42)
      f.block(sand, s, 0.86, H(5.9), H(6.45), 0.5)
      if (detail) f.block(sand, s, 0.8, H(0.45), H(0.85), 0.5)
    }
    // Frieze with the name, the attic and its rosette panels.
    f.block(sand, C, 24.9, H(8.6), H(9.85), 0.12)
    f.block(sand, C, 24.9, H(AC_COR - 0.5), H(AC_COR), 0.4)
    for (let k = 0; k < 7; k++) {
      const s = C - 12.45 + pitch * (k + 0.5)
      if (detail) {
        f.block(sand, s, pitch - 0.7, H(11.4), H(11.6), 0.08)
        f.block(sand, s, pitch - 0.7, H(14.3), H(14.5), 0.08)
        f.block(sand, s - (pitch - 0.7) / 2 + 0.1, 0.2, H(11.6), H(14.3), 0.08)
        f.block(sand, s + (pitch - 0.7) / 2 - 0.1, 0.2, H(11.6), H(14.3), 0.08)
        f.block(sand, s, 0.9, H(12.5), H(13.4), 0.16)
      } else f.block(sand, s, 0.9, H(12.5), H(13.4), 0.12)
    }
    if (detail) {
      for (let k = 0; k <= 8; k++) f.block(sand, C - 12.0 + (24.0 * k) / 8, 0.42, H(AC_TOP), H(AC_TOP + 0.45), 0.0, sand, false, -0.42)
      for (const sg of [-1, 1]) for (let k = 0; k < 5; k++) f.block(sand, C + sg * (16.3 + k * 1.55), 0.34, H(AW_TOP), H(AW_TOP + 0.35), 0.0, sand, false, -0.34)
    }
  }

  // --- The side fronts. The south-west one from the photos; the north-east
  // (railway) one, which no photo shows, mirrored from it.
  for (const sb of [-1, 1]) {
    // a face along the side front at |b| = bb from a0 to a1 (in the ring's direction)
    const side = (a0: number, a1: number, bb: number) => (sb < 0 ? F(A(a0, -bb), A(a1, -bb)) : F(A(-a0, bb), A(-a1, bb)))
    for (const [a0, a1] of [[-23.5, -9.8], [9.8, 23.5]]) {
      const f = side(a0, a1, 26.65)
      // s of the building corner and of the tower at the recess
      const cornerAtStart = Math.abs(Math.abs(a0) - 23.5) < 0.01
      const st = cornerAtStart ? f.L - 1.3 : 1.3
      const ring = orient([f.P(st - 1.3, 0, -0.4), f.P(st + 1.3, 0, -0.4), f.P(st + 1.3, 0, 0.3), f.P(st - 1.3, 0, 0.3)].map((p): XY => [p[0], p[1]]), true)
      prism(brick, ring, H(0.45), H(AW_TOP + 0.4), sand)
      niche(f, st, H(6.9), H(9.7), 1.0, 0.3)
      f.block(sand, st, 1.5, H(0.9), H(6.2), 0.36)
      const w0 = cornerAtStart ? 3.0 : 2.6, w1 = cornerAtStart ? f.L - 2.6 : f.L - 3.0
      for (let k = 0; k < 3; k++) {
        const s = w0 + ((w1 - w0) * (k + 0.5)) / 3
        f.block(sand, s, 2.3, H(0.95), H(6.75), 0.06, null, false)
        f.quad(win, s, 1.7, H(1.2), H(6.5), 0.12)
        if (detail) {
          f.block(sand, s, 2.7, H(6.75), H(7.05), 0.22)
          f.block(sand, s, 0.14, H(1.2), H(6.5), 0.18)
          f.block(sand, s, 1.7, H(4.6), H(4.74), 0.18)
          f.block(sand, s, 2.4, H(0.8), H(1.0), 0.2)
        }
      }
      f.block(sand, (w0 + w1) / 2, w1 - w0, H(7.4), H(7.7), 0.1)
      f.block(sand, (w0 + w1) / 2, 2.6, H(8.0), H(8.6), 0.1)
      f.block(sand, (w0 + w1) / 2, w1 - w0 + 0.02, H(AW_COR - 0.45), H(AW_COR), 0.4)
      if (detail) for (let k = 0; k < 3; k++) f.block(sand, w0 + 0.6 + ((w1 - w0 - 1.2) * (k + 0.5)) / 3, 0.34, H(AW_TOP), H(AW_TOP + 0.35), 0.0, sand, false, -0.34)
    }
    // The recess: an arcade of three arched windows on sandstone columns.
    {
      const f = side(-9.8, 9.8, 24.15), pitch = f.L / 3
      f.block(sand, f.L / 2, f.L - 0.02, H(0.45), H(8.4), 0.06, null, false)
      for (let k = 0; k < 3; k++) {
        const s = pitch * (k + 0.5)
        f.arched(win, s, pitch - 2.2, H(1.2), H(5.4), 0.12)
        if (detail) {
          f.archBand(sand, s, pitch - 2.2, H(5.4), 0.2, 0.2)
          f.block(sand, s, 0.16, H(1.2), H(5.4), 0.18)
          f.block(sand, s, pitch - 2.2, H(4.4), H(4.56), 0.18)
        }
      }
      for (let k = 0; k <= 3; k++) {
        const s = Math.min(f.L - 0.7, Math.max(0.7, pitch * k))
        f.block(sand, s, 1.4, H(0.45), H(5.1), 0.3)
        f.block(sand, s, 1.7, H(5.1), H(5.5), 0.38)
      }
      f.block(sand, f.L / 2, f.L - 0.02, H(8.4), H(9.6), 0.12)
      f.block(sand, f.L / 2, f.L - 0.02, H(AW_COR - 0.45), H(AW_COR), 0.4)
    }
    // The raised centre's side walls over the wing roofs: the attic cornice.
    {
      const f = sb < 0 ? F(A(-23.5, -CB), A(23.5, -CB)) : F(A(23.5, CB), A(-23.5, CB))
      f.block(sand, f.L / 2, f.L - 6.0, H(AC_COR - 0.45), H(AC_COR), 0.35)
    }
  }

  // --- The south-east front over the link: the centre's towers and groups.
  {
    const f = F(A(23.5, -26.65), A(23.5, 26.65)), C = f.L / 2
    for (const sg of [-1, 1]) {
      const s = C + sg * 13.825
      const ring = orient([f.P(s - 1.375, 0, -1.6), f.P(s + 1.375, 0, -1.6), f.P(s + 1.375, 0, 0.35), f.P(s - 1.375, 0, 0.35)].map((p): XY => [p[0], p[1]]), true)
      prism(brick, ring, H(AW_TOP - 2.0), H(TOW), sand, true)
      f.block(sand, s, 2.95, H(AC_COR - 0.5), H(AC_COR), 0.6)
      const c = f.P(s, 0, -0.62)
      group([c[0], c[1]], H(TOW), [f.o[0], f.o[1]])
    }
    f.block(sand, C, 2 * CB - 6.0, H(AC_COR - 0.45), H(AC_COR), 0.35)
    for (let k = 0; k < 7; k++) f.block(sand, C - 12.45 + (24.9 * (k + 0.5)) / 7, 0.9, H(12.5), H(13.4), 0.12)
  }

  // --- Altbau skylights (orthophoto): pyramids on the wings, ridges on the centre.
  {
    const pyr = (x0: number, x1: number, y0: number, y1: number, z: number, rise: number) => {
      const r = rectIn(M, x0, x1, y0, y1)
      prism(roof, r, z, z + 0.35, null)
      hip(roof, r, z + 0.35, rise)
    }
    for (const [x0, x1] of [[-64.8, -57.3], [-33.0, -25.6]]) {
      pyr(x0, x1, 18.9, 26.3, RZ, 1.4)
      pyr(x0, x1, -21.0, -14.0, RZ, 1.4)
    }
    for (const [x0, x1] of [[-54.3, -50.0], [-48.3, -44.0], [-42.3, -38.0]]) pyr(x0, x1, -21.0, -16.6, RZ, 1.0)
    const ridge = (x0: number, x1: number, y0: number, y1: number, z: number, rise: number) => {
      prism(roof, rectIn(M, x0, x1, y0, y1), z, z + 0.4, null)
      gable(roof, roof, [M(x0, y0), M(x0, y1), M(x1, y1), M(x1, y0)], z + 0.4, rise)
    }
    ridge(-63.7, -57.0, -9.8, 14.4, CZ, 1.6)
    ridge(-32.4, -25.7, -9.8, 14.4, CZ, 1.6)
    pyr(-53.3, -38.0, -1.6, 6.3, CZ, 1.6)
    pyr(-52.8, -38.0, -10.0, -5.6, CZ, 1.0)
    if (detail) {
      pyr(-49.0, -41.4, 10.4, 14.4, CZ, 0.9)
      pyr(-54.0, -51.0, 10.4, 14.4, CZ, 0.8)
      pyr(-37.6, -34.6, 11.0, 14.4, CZ, 0.8)
    }
  }

  // ---------------------------------------------------------------------------
  // THE LINK between the Altbau and the Neubau (limestone), and the
  // Hubertus-Wald-Forum porch on its south-west front. Its east ends run
  // into the Neubau.
  {
    const ue = -6.3
    const sw: XY[] = [M(-22.7, -22.45), LY(ue, -22.45), LY(ue, -13.2), M(-22.7, -13.2)]
    const mid: XY[] = [M(-22.7, -13.2), LY(ue, -13.2), LY(ue, 16.4), M(-22.7, 16.4)]
    const ne: XY[] = [M(-22.7, 16.4), LY(ue, 16.4), LY(ue, 27.0), M(-22.7, 27.0)]
    for (const [r, h] of [[sw, LINK_SW], [mid, LINK_MID], [ne, LINK_NE]] as [XY[], number][]) {
      walls(stone, r, 0, h, (i) => i === 3)
      cap(roof, r, [], h)
    }
    { const f = F(sw[0], sw[1]); f.block(stone, f.L / 2, f.L, LINK_SW - 0.7, LINK_SW, 0.3) }
    { const f = F(ne[2], ne[3]); f.block(stone, f.L / 2, f.L, LINK_NE - 0.7, LINK_NE, 0.3) }
    // the gabled glass skylight on the north-east block
    prism(roof, rectIn(M, -20.9, -7.2, 18.2, 25.6), LINK_NE, LINK_NE + 0.4, null)
    gable(roof, roof, [M(-20.9, 18.2), M(-7.2, 18.2), M(-7.2, 25.6), M(-20.9, 25.6)], LINK_NE + 0.4, 1.5)
    // top-floor windows on both fronts
    const fS = F(sw[0], sw[1])
    for (let k = 0; k < 3; k++) fS.quad(win, 2.6 + k * 4.0 + (k > 0 ? 3.0 : 0), 1.6, 8.8, 10.8)
    const fN = F(ne[2], ne[3])
    for (let k = 0; k < 4; k++) fN.quad(win, 2.5 + k * 4.0, 1.6, 9.2, 11.2)
    for (let k = 0; k < 4; k++) fN.quad(win, 2.5 + k * 4.0, 1.4, 1.6, 3.4)
    // the porch: a half-round on four columns, its entablature and flat roof
    const c: XY = [-15.8, -22.45], R = 2.9
    const n = detail ? 10 : 6
    const ring: XY[] = Array.from({ length: n + 1 }, (_, i) => { const t = Math.PI + (Math.PI * i) / n; return [c[0] + R * Math.cos(t), c[1] + R * Math.sin(t)] })
    for (let i = 0; i < n; i++) {
      const p = ring[i], q = ring[i + 1]
      poly(stone, [[p[0], p[1], 5.4], [q[0], q[1], 5.4], [q[0], q[1], 6.6], [p[0], p[1], 6.6]], [(p[0] + q[0]) / 2 - c[0], (p[1] + q[1]) / 2 - c[1], 0])
      poly(stone, [[c[0], c[1], 6.6], [p[0], p[1], 6.6], [q[0], q[1], 6.6]], [0, 0, 1])
      poly(stone, [[c[0], c[1], 5.4], [p[0], p[1], 5.4], [q[0], q[1], 5.4]], [0, 0, -1])
    }
    for (const t of [0.12, 0.38, 0.62, 0.88]) {
      const a = Math.PI + Math.PI * t, p: XY = [c[0] + (R - 0.35) * Math.cos(a), c[1] + (R - 0.35) * Math.sin(a)]
      cyl(stone, p, 0.3, 0.3, 0, 5.4, CYL, null)
    }
    fS.quad(win, c[0] + 22.7, 3.2, 0.3, 3.4, 0.08)
  }

  // ---------------------------------------------------------------------------
  // THE NEUBAU, in its sub-frame (u, v).
  const U0 = -7.0, U1 = 64.43, V0 = -26.37, V1 = 27.8, VC = (V0 + V1) / 2, PU = 51.6
  const NR = rectIn(L, U0, U1, V0, V1)
  const court = rectIn(L, 5.97, 29.1, -8.05, 9.25)
  const rc = L(ROT.u, ROT.v)
  walls(stone, NR, 0, N_TOP)
  cap(roof, NR, [orient(court, false)], N_TOP)
  // the inner court: walls facing in, its floor at 9.0, the pale gabled glass roof
  walls(stone, orient(court, false), 9.0, N_TOP)
  cap(roof, court, [], 9.0)
  prism(stone, rectIn(L, 7.3, 27.1, -5.5, 7.0), 9.0, 12.6, null)
  gable(roof, stone, [L(7.3, -5.5), L(27.1, -5.5), L(27.1, 7.0), L(7.3, 7.0)], 12.6, 3.6)
  // the green copper hipped roof before the rotunda
  {
    const g = rectIn(L, 29.6, 43.6, VC - 7.6, VC + 7.6)
    prism(roof, g, N_TOP, N_TOP + 0.5, null)
    hip(cu, g, N_TOP + 0.5, 3.0)
  }
  // cornice and plinth bands round the block
  band(stone, NR, 0, 0.45, N_COR - 0.6, N_COR)
  band(stone, NR, 0, 0.12, 0.0, 0.7, { bottom: false })
  // the south-east end pavilions, raised a metre
  for (const [v0, v1] of [[V0, -9.6], [11.0, V1]] as [number, number][]) {
    const r = rectIn(L, PU, U1, v0, v1)
    walls(stone, r, N_TOP, N_END)
    cap(roof, r, [], N_END)
  }
  // Windows. The south-west front (Glockengießerwall): the top floor along it,
  // the lower floors from u = 10; the north-east front mirrored with
  // top-floor windows only.
  const fSW = F(L(U0, V0), L(U1, V0)), fNE = F(L(U1, V1), L(U0, V1))
  const nb = 13, bay = (PU - U0) / nb
  for (let k = 0; k < nb; k++) {
    const u = U0 + bay * (k + 0.5), s = u - U0
    fSW.quad(win, s, 2.2, 10.0, 12.7)
    fNE.quad(win, fNE.L - s, 2.2, 10.0, 12.7)
    if (detail) {
      fSW.block(stone, s, 2.7, 9.95, 10.2, 0.16)
      fNE.block(stone, fNE.L - s, 2.7, 9.95, 10.2, 0.16)
    }
    if (u > 10) {
      fSW.quad(win, s, 2.1, 5.6, 8.6)
      fSW.quad(win, s, 1.8, 1.4, 3.6)
      fSW.block(stone, s, detail ? 2.4 : 2.2, 8.75, 9.05, detail ? 0.22 : 0.18)
      if (detail) fSW.block(stone, s, 2.1, 5.8, 6.0, 0.16)
    }
  }
  // the end pavilions' fronts: top windows; tall windows on the railway side
  for (const f of [fSW, fNE]) {
    const s0 = f === fSW ? PU - U0 : 0
    const len = U1 - PU
    for (let k = 0; k < 3; k++) f.quad(win, s0 + (len * (k + 0.5)) / 3, 2.0, 10.6, 12.9)
    if (f === fNE) for (let k = 0; k < 3; k++) f.quad(win, s0 + (len * (k + 0.5)) / 3, 1.6, 6.0, 8.6)
  }
  // the south-east fronts either side of the rotunda: a row of ground-floor windows
  for (const f of [F(L(U1, V0), L(U1, -9.6)), F(L(U1, 11.0), L(U1, V1))]) {
    for (let k = 0; k < 4; k++) f.quad(win, (f.L * (k + 0.5)) / 4, 1.5, 1.6, 3.4)
  }
  // the north-west wall over the link's low middle: top-floor windows
  {
    const f = F(L(U0, V1), L(U0, V0))
    for (let k = 0; k < 4; k++) f.quad(win, 14.0 + k * 6.5, 2.0, 10.2, 12.6)
  }
  // The Glockengießerwall portico: four columns (the outer two square), entablature, pediment.
  {
    const pu0 = 53.3, pu1 = 62.2, pv = V0 - 5.0
    prism(stone, rectIn(L, pu0, pu1, pv, V0), 6.6, 7.7, null, true)
    gable(roof, stone, [L(pu0, V0), L(pu0, pv), L(pu1, pv), L(pu1, V0)], 7.7, 1.7)
    for (const k of [0, 1, 2, 3]) {
      const u = pu0 + 0.6 + ((pu1 - pu0 - 1.2) * k) / 3
      if (k === 0 || k === 3) prism(stone, rectIn(L, u - 0.45, u + 0.45, pv + 0.1, pv + 1.0), 0, 6.6, null)
      else cyl(stone, L(u, pv + 0.55), 0.44, 0.4, 0, 6.6, CYL, null)
    }
    fSW.quad(win, (pu0 + pu1) / 2 - U0, 2.2, 0.6, 4.2, 0.08)
    if (detail) {
      for (let k = 0; k < 3; k++) prism(stone, rectIn(L, pu0 - 0.4 * (k + 1), pu1 + 0.4 * (k + 1), pv - 0.4 * (k + 1), V0), 0, 0.5 - 0.16 * k)
      // the tympanum's frame: a raking cornice proud of the pediment
      const fP = F(L(pu0, pv), L(pu1, pv))
      fP.block(stone, fP.L / 2, fP.L, 7.45, 7.7, 0.12)
    }
  }
  // The block on the railway side (way/808529067): plain.
  {
    const r = rectIn(L, 52.6, 63.0, V1, V1 + 4.1)
    walls(stone, r, 0, 11.0, (i) => i === 0)
    cap(roof, r, [], 11.0)
    const f = F(L(63.0, V1 + 4.1), L(52.6, V1 + 4.1))
    f.quad(win, f.L / 2, 2.0, 0.4, 3.6, 0.06)
    for (let k = 0; k < 3; k++) f.quad(win, (f.L * (k + 0.5)) / 3, 1.5, 6.0, 8.6)
  }
  // Lanterns on the roof (orthophoto): glazed sides, brown hipped roofs.
  {
    const centres: [number, number][] = []
    for (const v of [VC + 13.8, VC - 13.8]) for (const u of [11.0, 23.0, 35.0, 47.0]) centres.push([u, v])
    for (const v of [VC + 19.0, VC - 19.0]) centres.push([57.6, v])
    for (const v of [21.0, 7.5, -6.0, -19.5]) centres.push([-0.8, v])
    for (const [u, v] of centres) {
      const hw = 4.2
      const z0 = u > PU ? N_END : N_TOP
      const r = rectIn(L, u - hw, u + hw, v - hw, v + hw)
      prism(sand, r, z0, z0 + 2.1, null)
      hip(sand, r, z0 + 2.1, 1.2)
      for (let k = 0; k < 4; k++) {
        const f = F(r[k], r[(k + 1) % 4])
        f.quad(roof, f.L / 2, f.L - 0.6, z0 + 0.35, z0 + 1.7, 0.06)
        if (detail) for (let m = 1; m < 8; m++) f.block(sand, (f.L * m) / 8, 0.14, z0 + 0.35, z0 + 1.7, 0.12)
      }
      if (detail) {
        band(sand, r, 0, 0.2, z0 + 1.8, z0 + 2.1, { top: null })
      }
    }
  }

  // The rotunda: podium, wall, giant Ionic columns, entablature, drum, dome.
  {
    const n = detail ? 40 : 24
    if (detail) {
      cyl(stone, rc, 12.0, 12.0, 0, 0.3, n)
      cyl(stone, rc, 11.7, 11.7, 0.3, 0.6, n)
      cyl(stone, rc, 11.4, 11.4, 0.6, 0.9, n)
    } else cyl(stone, rc, 11.6, 11.6, 0, 0.9, n)
    cyl(stone, rc, 10.2, 10.2, 0.9, 16.2, n, null)
    ringBand(stone, rc, 10.2, 10.85, 13.4, 15.5, n, false)
    ringBand(stone, rc, 10.85, 11.3, 15.5, 16.2, n, false)
    // the dark copper flashing over the cornice, the drum, the copper ring, the dome
    cyl(sand, rc, 11.3, 9.9, 16.2, 16.8, n, null)
    cyl(stone, rc, 9.9, 9.9, 16.8, 20.4, n, null)
    if (detail) ringBand(stone, rc, 9.9, 10.1, 19.9, 20.4, n, false)
    cyl(sand, rc, detail ? 10.1 : 9.9, 9.7, 20.4, 21.0, n, null)
    {
      const R = 9.7, rise = 7.2, Rs = (R * R + rise * rise) / (2 * rise), zc = 21.0 + rise - Rs
      const steps = detail ? 8 : 5, oc = 1.7
      const rings: V3[][] = []
      for (let k = 0; k <= steps; k++) {
        const r = R - ((R - oc) * k) / steps
        const z = zc + Math.sqrt(Rs * Rs - r * r)
        rings.push(Array.from({ length: n }, (_, i) => [rc[0] + r * Math.cos((2 * Math.PI * i) / n), rc[1] + r * Math.sin((2 * Math.PI * i) / n), z] as V3))
      }
      cu.loft(rings)
      const ztop = rings[steps][0][2]
      cyl(cu, rc, oc, oc, ztop, ztop + 0.35, n, null)
      cyl(roof, rc, oc, 0.3, ztop + 0.35, ztop + 0.9, detail ? 16 : 10)
    }
    // columns round the exposed front, every 22.5 deg within 67.5 deg of +u
    for (const deg of [-67.5, -45, -22.5, 0, 22.5, 45, 67.5]) {
      const t = NB + (deg * Math.PI) / 180, cp: XY = [rc[0] + 10.55 * Math.cos(t), rc[1] + 10.55 * Math.sin(t)]
      cyl(stone, cp, 0.55, 0.5, 0.9, 12.7, CYL, null)
      cyl(stone, cp, 0.78, 0.78, 12.7, 13.4, 4, null, t + Math.PI / 4, true)
      if (detail) cyl(stone, cp, 0.72, 0.72, 0.9, 1.4, 4, stone, t + Math.PI / 4)
    }
    // tall French windows between the columns, a blind arched tympanum over each
    for (const deg of [-56.25, -33.75, -11.25, 11.25, 33.75, 56.25]) {
      const t = NB + (deg * Math.PI) / 180, nrm: XY = [Math.cos(t), Math.sin(t)], tg: XY = [-Math.sin(t), Math.cos(t)]
      const Q = (s: number, h: number, d: number): V3 => [rc[0] + nrm[0] * (10.27 + d) + tg[0] * s, rc[1] + nrm[1] * (10.27 + d) + tg[1] * s, h]
      const arc: V3[] = [Q(-1.05, 1.1, 0), Q(1.05, 1.1, 0)]
      for (let i = 0; i <= ARC; i++) arc.push(Q(1.05 * Math.cos((Math.PI * i) / ARC), 7.4 + 1.05 * Math.sin((Math.PI * i) / ARC), 0))
      poly(win, arc, [nrm[0], nrm[1], 0])
      if (detail) {
        // the frames' transom and the mullion, in stone
        poly(stone, [Q(-1.05, 6.0, 0.06), Q(1.05, 6.0, 0.06), Q(1.05, 6.2, 0.06), Q(-1.05, 6.2, 0.06)], [nrm[0], nrm[1], 0])
        poly(stone, [Q(-0.07, 1.1, 0.06), Q(0.07, 1.1, 0.06), Q(0.07, 8.4, 0.06), Q(-0.07, 8.4, 0.06)], [nrm[0], nrm[1], 0])
      }
    }
  }

  return { brick, sand, stone, win, cu, roof }
}

// ===== Materials ==============================================================
/** Floodlights at the foot of the Altbau's fronts and the rotunda: vertical faces, brightest low. */
const lowLight = (p: V3, n: V3) => (n[2] > 0.6 ? 0.05 : Math.max(0.35, 1 - 0.035 * p[2]))
const isAltbau = (p: V3) => p[0] < -22.0
const rotC = L(ROT.u, ROT.v)
const nearRot = (p: V3) => Math.hypot(p[0] - rotC[0], p[1] - rotC[1]) < 12.5
if (import.meta.main) {
  for (const detail of [false, true]) {
    const m = build(detail)
    const parts = [
      { part: m.brick, material: { ...finish('kh-brick', 0xc08a62), floodlight: (p: V3, n: V3) => (isAltbau(p) ? lowLight(p, n) : 0) } as MaterialSpec },
      { part: m.sand, material: { ...finish('kh-sandstone', 0x8f5a46), floodlight: (p: V3, n: V3) => (isAltbau(p) ? lowLight(p, n) : 0) } as MaterialSpec },
      { part: m.stone, material: { ...finish('kh-limestone', 0xd3cdbe), floodlight: (p: V3, n: V3) => (nearRot(p) && p[2] < 16.5 ? lowLight(p, n) : isAltbau(p) ? 0.6 : 0) } as MaterialSpec },
      { part: m.win, material: { ...PALETTE.window } },
      { part: m.cu, material: { ...finish('kh-verdigris', 0x9cc4ad) } },
      { part: m.roof, material: { ...finish('kh-roof', 0x9a9792) } },
    ]
    const name = detail ? 'hamburg-kunsthalle.detail' : 'hamburg-kunsthalle'
    const glb = writeGlb('hamburg-kunsthalle', parts)
    await Bun.write(new URL(`../models/${name}.glb`, import.meta.url), glb)
    console.log(`${name} ${parts.reduce((k, p) => k + p.part.triangles, 0)} triangles, ${(glb.length / 1024).toFixed(0)} KB`)
  }
}
