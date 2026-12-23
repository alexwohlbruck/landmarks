/**
 * Ziviljustizgebäude, Sievekingplatz 1, Hamburg-Neustadt: the civil courts
 * building. The old building of 1897-1903 (Carl Johann Christian Zimmermann)
 * is a neo-baroque / Renaissance-revival block round two courtyards, in
 * salmon brick with sandstone dressings under grey-black slate roofs, with a
 * sandstone central risalit, a tall stepped gable and an open copper lantern
 * on the Sievekingplatz front. The brick Erweiterungsbau of 1928-31 behind
 * it, to the south-west, is a curved range with two clock towers and
 * the half-round Grundbuchhalle in its yard, joined to the old building by
 * two bridge blocks over the passages. Original procedural geometry,
 * CC0-1.0.
 *
 * bun generators/hamburg-ziviljustizgebaeude.ts
 * Writes models/hamburg-ziviljustizgebaeude.glb (Low) and
 * models/hamburg-ziviljustizgebaeude.detail.glb (High).
 *
 * Model frame: x, y, z metres, z up, turned to the catalog bearing 35.6 (the
 * old building's axis), so +y points north-east from the Erweiterungsbau to
 * the Sievekingplatz front (y = 69.4 at the corner pavilions) and +x points
 * south-east, to the Wallanlagen side. Origin = the area centroid of the
 * outer ring of relation/538432: 9.976191 E, 53.555441 N. The heights below
 * are over the street; build() raises the whole model by LIFT, so that y = 0
 * is the lowest ground the map draws.
 *
 * Identity and scope: relation/538432 is a multipolygon, building=public,
 * amenity=courthouse, name "Ziviljustizgebäude", architect Zimmermann,
 * start_date 1898, dsa 12620. Its outer ring takes in both the old building
 * and the Erweiterungsbau; its inner rings are the two courtyards and the
 * yard round the Grundbuchhalle. The two parts meet above ground in the two
 * bridge blocks (photo "Erweiterungsbau.Übergang Altbau"), so by the
 * one-building rule they are one model. No building:part lies inside it.
 * The Strafjustizgebäude and the Hanseatisches Oberlandesgericht on the
 * Sievekingplatz stand apart and are not part of this model.
 *
 * Differs from the batch assignment: the "copper-domed tower" is an open
 * octagonal copper lantern with an ogee cap, ball and vane on a sandstone
 * base behind the central gable (photo Turm.1), not a dome; the walls are
 * salmon brick with sandstone, not plaster; the model also draws the
 * 1928-31 Erweiterungsbau, which the relation includes and which is joined
 * above ground.
 *
 * What makes it the Ziviljustizgebäude, and how each is drawn
 * 1. The Sievekingplatz front: the sandstone central risalit with three
 *    round-headed portals, columns and a balcony (detail), the balustrade
 *    with the two trumpeter statues, the broad steps between two lamp piers,
 *    the stepped Renaissance gable with scrolls, columns, a figure in its
 *    niche, obelisks and pediment, and behind it the green copper lantern with its
 *    ogee cap, ball and vane (to 45 m).
 * 2. The four corner pavilions under steep hipped slate roofs that rise
 *    above the wing roofs; the north-west and south-east ones (point
 *    symmetric, as the photos show) carry tall stepped gables with
 *    obelisks, the north-east and south-west ones have copper eye dormers.
 * 3. Salmon brick with sandstone quoins, string courses, window surrounds
 *    (arched on the ground floor, pedimented on the first floor) and a
 *    deep cornice and balustrade; the long slate mansard-like wing roofs
 *    with their flat tops, iron cresting (detail) and green copper dormers.
 * 4. The sandstone east risalit on the Wallanlagen side with its own
 *    gable, and the south risalit towards the Erweiterungsbau.
 * 5. The Erweiterungsbau: dark clinker brick, a flat-roofed curved range in
 *    strip windows with white stone bands (detail), two square clock towers
 *    with the clock disc and the tall white-framed stair window, the bridge
 *    blocks on posts, and the half-round Grundbuchhalle with its fan
 *    skylight.
 *
 * Sources
 * - OSM, (c) OpenStreetMap contributors, ODbL: relation/538432 (the plan of
 *   both parts, the courtyards, the pavilions' and risalits' projections,
 *   the curved range and the hall). building:levels 4; no heights tagged.
 * - LGV Hamburg orthophoto 2024 (DOP 20 cm, "DOP Zeitreihe belaubt"),
 *   Freie und Hansestadt Hamburg, LGV, Datenlizenz Deutschland Namensnennung
 *   2.0 (dl-de/by-2-0), https://geodienste.hamburg.de/wms_dop_zeitreihe_belaubt:
 *   the roof plan (turned into this frame with the 0.79 deg grid
 *   convergence): the wing roofs' flat tops, the pavilion hips, the lantern's
 *   place on the north front, the link blocks, the hall's skylight.
 * - The LGV LoD2 building service (api.hamburg.de lod2_hamburg) was down for
 *   the whole build (timeouts and HTTP 502), so no height is measured; all
 *   heights below are scaled from photos.
 * - Wikimedia Commons photos, used for shape, proportion and colour:
 *   Ajepbah (CC BY-SA 3.0 de): "Ziviljustizgebäude (Hamburg-Neustadt).1.phb.ajb",
 *   ".2.phb.ajb" (from the east), "Sievekingplatz 1 (Hamburg-Neustadt).
 *   Ziviljustizgebäude.12260.ajb" (the front), ".Turm.1" (the lantern),
 *   ".Fassade Wallanlagen.Giebel.2", ".Dach.Detail.2", and of the
 *   Erweiterungsbau ".Nordwestfassade.1", ".Südwestfassade.1",
 *   ".Übergang Altbau", ".Südostfassade.Uhr.1", "Grundbuchhalle.1";
 *   Fred Romero, "Hamburg - Ziviljustizgebäude" (CC BY 2.0); Andrzej
 *   Otrębski, "Hamburg widok z bunkra 4" (CC BY-SA 4.0, 2026, from the
 *   Feldstraße bunker, the whole west side); Pauli-Pirat, "Auffahrt
 *   Ziviljustizgebäude" (CC BY-SA 4.0, the basement and ramp); Staro1,
 *   "Hh-ziviljustizgebaeude-neubau" (CC BY-SA 3.0); "HANSif1260
 *   Grundbuchhalle Hamburg Modell" (public domain, the hall's plan and roof).
 *
 * Heights (all photo-scaled; LoD2 unavailable)
 * - Front photo, 14.6 px/m at the facade, portal sill 1.3 m over the street:
 *   cornice 19.9-20.9, balustrade 22.3, wing roofs' flat tops 26.9 (north,
 *   south, middle wings) and 28.1 (east and west wings, which are deeper),
 *   pavilion roofs 31.0, central gable 33.3, NW/SE pavilion gables 33.0,
 *   lantern base 32.6, its cornice ~36.3, cap 40.3, ball 41.4, vane 45.
 * - Window rows: rusticated basement 1.0-2.5, ground floor 4.0-7.4 (arched),
 *   first 9.3-12.4 (pedimented), second 14.6-17.4; dormers in the roof.
 * - Erweiterungsbau, Nordwestfassade.1 at 43.5 px/m: the range 19.4, the
 *   clock towers 22.6, the bridge blocks 14.5 (from 3.6, over the
 *   passages); the Grundbuchhalle 15.6 (four storeys in Grundbuchhalle.1).
 *
 * Estimated: the hall's window rows and its missing door (its place in the
 * yard is not certain from Grundbuchhalle.1), the courtyard elevations (plain windows in a regular rhythm), the
 * wing roofs' pitch, the clock-tower details. The hall's glass skylight is
 * drawn in slate, as it reads dark from above.
 *
 * Position. Checked 2026-12-22 against the OSM outline and the 2024
 * orthophoto: the outer walls, the courtyards and the hall lie on the ring of
 * relation/538432 (within about 1 m) and on the building in the photo. The
 * courtyards' four side recesses (about 5 by 7 m) and their small corner
 * stair drums are left out.
 *
 * Ground and LIFT. The city's survey (DGM1) gives nearly level ground: the
 * streets and yards along its walls lie within about 3 m of each
 * other. The map's Mapterhorn terrain is a surface model with a false hump of
 * up to 12 m, highest over the courtyards and the yard. So the street is
 * drawn at LIFT = 6 m above y = 0. Below it the building's own foot runs on
 * down to the drawn ground: the rusticated sandstone basement on the old
 * building, clinker under a stone ledge on the Erweiterungsbau. The front
 * steps are the real ones (photo "Sievekingplatz 1": a flight of about five
 * steps, a landing between two lamp piers, short flights between the
 * columns' pedestals), the outer flight carried on down,
 * narrower, clear of the mapped shrubs beside it. The two curved
 * carriage ramps beside them are not drawn.
 *
 * Night: the windows of both parts glow (PALETTE.window); the slate, brick
 * and stone go dark; the copper lantern keeps its colour as a dark green
 * accent. No floodlighting is modelled.
 */
import { Part, writeGlb, type MaterialSpec, type V3 } from './mesh'
import { PALETTE, finish } from './palette'

type XY = [number, number]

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
    if (k >= 0.999) for (let i = 0; i <= n; i++) pts.push(P(s + (w / 2) * Math.cos((Math.PI * i) / n), spring + (w / 2) * Math.sin((Math.PI * i) / n), d))
    else {
      const hw = w / 2, rise = k * hw, R = (hw * hw + rise * rise) / (2 * rise), zc = spring + rise - R, a0 = Math.asin(hw / R)
      const m = Math.max(2, Math.ceil(n / 2))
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

// ===== Heights (m above the street; build() raises everything by LIFT) ==========
const LIFT = 6 // the street over y = 0 (see Ground)
const FOOT = -LIFT // y = 0, the foot of every wall
// Old building (1897-1903), photo-scaled (see header).
const H_PL = 3.6 // top of the rusticated sandstone basement
const LANDING = 0.7 // before the portals, whose sills are at 1.3
const H_FR = 19.9, H_EAVE = 20.9 // cornice: underside of the frieze, top of the cornice
const H_BAL = 22.3 // balustrades on the gabled pavilions and the risalits
const K_ROOF = 1.2 // the wings' slate roofs: pitch (rise per metre in from the eaves)
const R_IN = 5.0, R_IN_EW = 6.0 // run to the flat top: north, south and middle wings; east and west wings
const H_TOP = H_EAVE + K_ROOF * R_IN, H_TOP_EW = H_EAVE + K_ROOF * R_IN_EW
const H_PAV = 31.0 // corner pavilions' hipped roofs
const H_RIS = 30.3 // the central risalit's roof under the lantern
const ROWS_OLD = { base: [1.0, 2.5], ground: [4.0, 7.4], first: [9.3, 12.4], second: [14.6, 17.4] }
// Extension (1928-31), photo-scaled
const H_EXT = 19.4, H_TOW = 22.6, H_HALL = 15.6, H_LINK = 14.5
const ROWS_EXT: [number, number][] = [[3.0, 5.3], [6.8, 9.1], [10.6, 12.9], [14.4, 16.6]]

// ===== Plan ===================================================================
// The old building's outline (right half, clockwise from the front's centre;
// mirrored about x = 0). Symmetrised from relation/538432.
const OLD_HALF: XY[] = [[0, 67.0], [10.7, 67.0], [10.7, 65.9], [38.2, 65.9], [38.2, 69.4], [58.8, 69.4], [58.8, 55.5], [58.1, 55.5],
  [58.1, 30.8], [60.05, 30.8], [60.05, 16.9], [58.1, 16.9], [58.1, -8.3], [58.6, -8.3], [58.6, -21.6], [38.6, -21.6], [38.6, -18.0],
  [12.6, -18.0], [12.6, -20.35], [0, -20.35]]
const mirrorHalf = (half: XY[]): XY[] => [...half, ...half.slice(1, -1).reverse().map(([x, y]): XY => [-x, y])]
const OLD = orient(mirrorHalf(OLD_HALF), true)
const COURT = rect(10.0, 39.8, -5.2, 53.3) // the east courtyard; the west one mirrored
// The extension: outer arc and inner arc about one centre, wings, towers.
const ARC_C: XY = [0, -7.6], R_OUT = 71.3, R_INN = 53.2
const EXT_WX = 49.6 // wings' outer faces
const TOWER = rect(41.3, 49.9, -65.5, -55.4) // the east clock tower; west mirrored
const LINK = rect(38.6, 42.6, -30.4, -21.6) // the east link over its passage; west mirrored
const HALL_C: XY = [0, -54.5], HALL_R = 14.4

function extRing(nArc: number): XY[] {
  const t1 = Math.asin(44.5 / R_OUT), t2 = Math.asin(32.2 / R_INN)
  const out: XY[] = []
  for (let i = 0; i <= nArc; i++) { const t = -t1 + (2 * t1 * i) / nArc; out.push([ARC_C[0] + R_OUT * Math.sin(t), ARC_C[1] - R_OUT * Math.cos(t)]) }
  out.push([EXT_WX, -63.3], [EXT_WX, -32.4], [47.6, -30.4], [33.7, -30.6], [32.2, -32.1])
  const m = Math.max(4, Math.round(nArc * 0.75))
  for (let i = 0; i <= m; i++) { const t = t2 - (2 * t2 * i) / m; out.push([ARC_C[0] + R_INN * Math.sin(t), ARC_C[1] - R_INN * Math.cos(t)]) }
  out.push([-32.2, -32.1], [-33.7, -30.6], [-47.6, -30.4], [-EXT_WX, -32.4], [-EXT_WX, -63.3])
  return out
}

/** A wing roof: slopes from the eave rectangle at z0 up to a flat top set in by d at z1. */
function frustum(part: Part, x0: number, x1: number, y0: number, y1: number, z0: number, z1: number, d: number) {
  const B: V3[] = [[x0, y0, z0], [x1, y0, z0], [x1, y1, z0], [x0, y1, z0]]
  const T: V3[] = [[x0 + d, y0 + d, z1], [x1 - d, y0 + d, z1], [x1 - d, y1 - d, z1], [x0 + d, y1 - d, z1]]
  const outs: V3[] = [[0, -1, 1], [1, 0, 1], [0, 1, 1], [-1, 0, 1]]
  for (let i = 0; i < 4; i++) poly(part, [B[i], B[(i + 1) % 4], T[(i + 1) % 4], T[i]], outs[i])
  poly(part, T, [0, 0, 1])
}
/** A gabled roof over a rectangle, ridge along x, closed gable ends. */
function gableRoofX(roof: Part, ends: Part, x0: number, x1: number, y0: number, y1: number, z0: number, z1: number) {
  const ym = (y0 + y1) / 2
  poly(roof, [[x0, y0, z0], [x1, y0, z0], [x1, ym, z1], [x0, ym, z1]], [0, -1, 1])
  poly(roof, [[x1, y1, z0], [x0, y1, z0], [x0, ym, z1], [x1, ym, z1]], [0, 1, 1])
  poly(ends, [[x1, y0, z0], [x1, y1, z0], [x1, ym, z1]], [1, 0, 0])
  poly(ends, [[x0, y1, z0], [x0, y0, z0], [x0, ym, z1]], [-1, 0, 0])
}
const evenly = (L: number, n: number, m = 0) => Array.from({ length: n }, (_, i) => m + ((L - 2 * m) * (i + 0.5)) / n)

/** Mirror a half model about x = 0 into dst (reversing the winding). */
function mirrorInto(src: Part, dst: Part) {
  const p = src.pos, n = src.nrm, u = src.uv
  for (let t = 0; t < p.length; t += 9) {
    for (const k of [0, 2, 1]) {
      dst.pos.push(-p[t + 3 * k], p[t + 3 * k + 1], p[t + 3 * k + 2])
      dst.nrm.push(-n[t + 3 * k], n[t + 3 * k + 1], n[t + 3 * k + 2])
      const q = (t / 3 + k) * 2
      dst.uv.push(u[q], u[q + 1])
    }
  }
}
function append(src: Part, dst: Part) { dst.pos.push(...src.pos); dst.nrm.push(...src.nrm); dst.uv.push(...src.uv) }

type Mats = { brick: Part; ext: Part; sand: Part; slate: Part; cu: Part; win: Part }
const newMats = (): Mats => ({ brick: new Part(), ext: new Part(), sand: new Part(), slate: new Part(), cu: new Part(), win: new Part() })

function build(detail: boolean): Mats {
  const full = newMats(), half = newMats()
  const ARC = detail ? 8 : 3
  const F = (a: XY, b: XY) => face(a, b, ARC)
  const CYL = detail ? 16 : 8

  // ---- pieces ----------------------------------------------------------------
  /** One old-building window: flat or round-headed, with a sandstone surround in the detail model. */
  function oldWin(m: Mats, f: Face, s: number, w: number, z0: number, z1: number, arched = false, ped = false, d0 = 0, plain = false) {
    const spring = arched ? z1 - w / 2 : z1
    if (detail && plain) {
      f.quad(m.sand, s, w + 0.4, z0 - 0.2, z1 + 0.2, d0 + 0.06)
      f.quad(m.win, s, w, z0, z1, d0 + 0.12)
    } else if (detail) {
      if (arched) f.arched(m.sand, s, w + 0.5, z0 - 0.25, spring, d0 + 0.06)
      else f.quad(m.sand, s, w + 0.5, z0 - 0.25, z1 + 0.25, d0 + 0.06)
      if (arched) f.arched(m.win, s, w, z0, spring, d0 + 0.12)
      else f.quad(m.win, s, w, z0, z1, d0 + 0.12)
      f.block(m.sand, s, w + 0.7, z0 - 0.45, z0 - 0.25, d0 + 0.2, m.sand, true, d0) // sill
      if (ped) {
        // a pediment: a triangular hood over the window
        const z = z1 + 0.3, hw = w / 2 + 0.45, dd = d0 + 0.24
        f.block(m.sand, s, 2 * hw, z1 + 0.25, z, dd, m.sand, true, d0)
        poly(m.sand, [f.P(s - hw, z, dd), f.P(s + hw, z, dd), f.P(s, z + 0.55, dd)], f.N)
        poly(m.sand, [f.P(s + hw, z, dd), f.P(s + hw, z, d0), f.P(s, z + 0.55, d0), f.P(s, z + 0.55, dd)], [f.N[0] * 0.3 + f.t[0], f.N[1] * 0.3 + f.t[1], 1])
        poly(m.sand, [f.P(s - hw, z, d0), f.P(s - hw, z, dd), f.P(s, z + 0.55, dd), f.P(s, z + 0.55, d0)], [f.N[0] * 0.3 - f.t[0], f.N[1] * 0.3 - f.t[1], 1])
      } else if (!arched) f.block(m.sand, s, w + 0.7, z1 + 0.25, z1 + 0.45, d0 + 0.2, m.sand, true, d0) // lintel cornice
    } else {
      if (arched) f.arched(m.win, s, w, z0, spring, d0 + 0.06)
      else f.quad(m.win, s, w, z0, z1, d0 + 0.06)
    }
  }
  /** A bay of the old building: basement (detail), arched ground floor, pedimented first floor, second floor. */
  function oldBay(m: Mats, f: Face, s: number, d0 = 0, court = false) {
    const R = ROWS_OLD
    if (detail && !court) oldWin(m, f, s, 1.1, R.base[0], R.base[1], false, false, d0 + 0.2, true)
    oldWin(m, f, s, 1.5, court ? 4.3 : R.ground[0], court ? 7.0 : R.ground[1], !court, false, d0, court)
    oldWin(m, f, s, 1.5, R.first[0], R.first[1], false, !court, d0, court)
    oldWin(m, f, s, 1.5, R.second[0], R.second[1], false, false, d0, court)
  }
  /**
   * Rusticated sandstone strips at a face's two ends; the first one only from zA up, where a lower building
   * stands against it. The strips of two faces meet at the corner that they share: this face's start (-1) or end (1).
   */
  function quoins(m: Mats, f: Face, shared: -1 | 1, zA = H_PL, w = 1.3, z0 = H_PL, z1 = H_FR) {
    for (const e of [-1, 1] as const) {
      const s = e < 0 ? w / 2 : f.L - w / 2, g = e === shared ? 0.06 : 0
      if (detail) f.block(m.sand, s, w, e < 0 ? zA : z0, z1, 0.06, null, false, 0)
      else f.quad(m.sand, s + (e * g) / 2, w + g, z0, z1, 0.06)
    }
    if (detail) for (let z = z0 + 0.9; z < z1 - 0.3; z += 1.8) {
      if (z - 0.35 >= zA) f.block(m.sand, w / 2 + 0.08, w + 0.16, z - 0.35, z + 0.35, 0.16, m.sand, true, 0)
      f.block(m.sand, f.L - w / 2 - 0.08, w + 0.16, z - 0.35, z + 0.35, 0.16, m.sand, true, 0)
    }
  }
  /** A balustrade along a face (front d, depth w): low a solid parapet, detail rails on balusters. */
  function balustrade(m: Mats, f: Face, s0: number, s1: number, z0: number, z1: number, d: number, w: number) {
    const s = (s0 + s1) / 2, L = s1 - s0
    if (!detail) { f.block(m.sand, s, L, z0, z1, d, m.sand, false, d - w, true); return }
    f.block(m.sand, s, L, z0, z0 + 0.25, d, m.sand, false, d - w, true)
    f.block(m.sand, s, L, z1 - 0.22, z1, d + 0.04, m.sand, true, d - w - 0.04, true)
    const n = Math.max(2, Math.round(L / 0.6))
    for (let i = 0; i < n; i++) f.block(m.sand, s0 + (L * (i + 0.5)) / n, 0.24, z0 + 0.25, z1 - 0.22, d - w / 2 + 0.09, null, false, d - w / 2 - 0.09, true)
    const k = Math.max(1, Math.round(L / 3.2))
    for (let i = 0; i <= k; i++) f.block(m.sand, Math.min(s1 - 0.3, Math.max(s0 + 0.3, s0 + (L * i) / k)), 0.6, z0 + 0.25, z1 - 0.22, d - 0.02, null, false, d - w + 0.02, true)
  }
  /**
   * A sandstone Renaissance gable standing in face f's plane at s: a lower
   * stage (columns in the detail model) with an arched window between two
   * scrolls, a narrower upper stage with a round window, and a pediment,
   * pointed or (seg) round. w1 is the width over the scrolls.
   */
  function gable(m: Mats, f: Face, s: number, z0: number, w1: number, z1: number, w2: number, z2: number, zp: number, depth = 1.2, seg = false, niche = false) {
    const d = 0.35, d0 = d - depth, wb = w1 * 0.8
    f.block(m.sand, s, wb, z0, z1, d, m.sand, false, d0, true)
    f.block(m.sand, s, w2, z1, z2, d + 0.1, m.sand, true, d0 + 0.1, true)
    /** A scroll: a concave wedge from the wall at s0 (height h) out to s1, on z. */
    const scroll = (s0: number, s1: number, z: number, h: number, dF: number, dB: number) => {
      const n = detail ? 4 : 1, e = Math.sign(s1 - s0)
      const hgt = (u: number) => z + 0.3 + (h - 0.3) * (1 - Math.sqrt(1 - (1 - u) * (1 - u)))
      for (let k = 0; k < n; k++) {
        const ua = k / n, ub = (k + 1) / n, sa = s0 + (s1 - s0) * ua, sb = s0 + (s1 - s0) * ub, ha = hgt(ua), hb = hgt(ub)
        poly(m.sand, [f.P(sa, z, dF), f.P(sb, z, dF), f.P(sb, hb, dF), f.P(sa, ha, dF)], f.N)
        poly(m.sand, [f.P(sa, z, dB), f.P(sb, z, dB), f.P(sb, hb, dB), f.P(sa, ha, dB)], [-f.N[0], -f.N[1], 0])
        poly(m.sand, [f.P(sa, ha, dF), f.P(sb, hb, dF), f.P(sb, hb, dB), f.P(sa, ha, dB)], [f.t[0] * e, f.t[1] * e, 1])
      }
      poly(m.sand, [f.P(s1, z, dF), f.P(s1, z + 0.3, dF), f.P(s1, z + 0.3, dB), f.P(s1, z, dB)], [f.t[0] * e, f.t[1] * e, 0])
    }
    const zs = z0 + 1.4 // the scrolls stand on the balustrade's height
    for (const e of [-1, 1]) {
      f.block(m.sand, s + e * (wb + w1) / 4, (w1 - wb) / 2, z0, zs, d - 0.1, m.sand, false, d - 0.7, true)
      scroll(s + e * wb / 2, s + (e * w1) / 2, zs, (z1 - zs) * 0.75, d - 0.15, d - 0.65)
      if (detail) scroll(s + e * w2 / 2, s + e * (wb / 2 - 0.5), z1, (z2 - z1) * 0.6, d - 0.05, d - 0.55)
    }
    // pediment
    const hw = w2 / 2 + 0.25, dp = d + 0.32, k = seg ? (detail ? 8 : 4) : 2
    const pt = (i: number, dd: number): V3 => {
      if (!seg) return f.P(s + hw * (i - 1), i === 1 ? zp : z2, dd)
      const th = Math.PI * (1 - i / k)
      return f.P(s + hw * Math.cos(th), z2 + (zp - z2) * Math.sin(th), dd)
    }
    const idx = Array.from({ length: k + 1 }, (_, i) => i)
    poly(m.sand, idx.map((i) => pt(i, dp)), f.N)
    poly(m.sand, idx.map((i) => pt(i, d0)), [-f.N[0], -f.N[1], 0])
    for (let i = 0; i < k; i++) {
      const x = Math.sign(i + 0.5 - k / 2)
      poly(m.sand, [pt(i, dp), pt(i + 1, dp), pt(i + 1, d0), pt(i, d0)], [f.t[0] * x * 0.5, f.t[1] * x * 0.5, 1])
    }
    poly(m.sand, [f.P(s - hw, z2, d0), f.P(s + hw, z2, d0), f.P(s + hw, z2, dp), f.P(s - hw, z2, dp)], [0, 0, -1])
    // the arched window (or the front gable's niche) of the lower stage, the round one of the upper
    const ww = w2 * 0.3, hs = (z1 - z0) * 0.62
    f.arched(m.sand, s, ww + 0.6, zs - 0.1, z0 + hs, d + 0.06)
    f.arched(niche ? m.slate : m.win, s, ww, zs + 0.1, z0 + hs, d + 0.12)
    {
      const n = detail ? 12 : 6, zc = (z1 + z2) / 2 + 0.1, r = Math.min(0.62, (z2 - z1) * 0.22)
      const ring = (rr: number, dd: number) => Array.from({ length: n }, (_, i) => f.P(s + rr * 1.25 * Math.cos((2 * Math.PI * i) / n), zc + rr * Math.sin((2 * Math.PI * i) / n), dd))
      if (niche) f.block(m.sand, s, w2 * 0.42, z1 + 0.5, z2 - 0.5, d + 0.24, m.sand, true, d + 0.1) // the arms
      else { if (detail) poly(m.sand, ring(r + 0.25, d + 0.16), f.N); poly(m.win, ring(r, d + 0.22), f.N) }
    }
    const spike = (ss: number, z: number, h: number, dd: number) => {
      const c0 = f.P(ss, z, dd), c: XY = [c0[0], c0[1]]
      if (detail) prismAt(m.sand, c, 0.3, z, z + h * 0.25)
      cyl(m.sand, c, 0.26, 0.05, z + (detail ? h * 0.25 : 0), z + h, 4, detail ? m.sand : null, Math.PI / 4)
    }
    // obelisks: beside the scrolls on the balustrade, on the lower cornice's ends, on the pediment
    for (const e of [-1, 1]) {
      const so = s + e * (w1 / 2 + 0.4)
      if (detail) f.block(m.sand, so, 0.8, z0, zs + 0.15, d + 0.02, m.sand, false, d - 0.78, true)
      spike(so, zs + 0.15, 2.2, d - 0.38)
      if (detail) spike(s + e * (wb / 2 - 0.25), z1, 1.3, d - 0.3)
    }
    if (detail) {
      spike(s, zp - 0.1, 1.3, d - 0.1)
      if (niche) { // the figure in the niche
        const q = f.P(s, 0, d + 0.3), c: XY = [q[0], q[1]]
        f.block(m.sand, s, ww, zs - 0.1, zs + 0.1, d + 0.55, m.sand, true, d)
        cyl(m.cu, c, 0.24, 0.2, zs + 0.1, zs + 1.4, 8, m.cu)
        cyl(m.cu, c, 0.12, 0.1, zs + 1.4, zs + 1.75, 8, m.cu)
      }
      // paired columns on pedestals under the lower stage's cornice, pilasters above
      f.block(m.sand, s, wb + 0.4, z1 - 0.6, z1, d + 0.5, m.sand, true, d0, true)
      f.block(m.sand, s, w2 + 0.3, z2 - 0.3, z2, d + 0.3, m.sand, true, d0 + 0.1, true)
      for (const e of [-1, 1]) {
        const a = wb / 2 - 0.3, b = Math.max(ww / 2 + 0.65, wb / 2 - 1.5)
        f.block(m.sand, s + (e * (a + b)) / 2, a - b + 0.6, z0, zs - 0.05, d + 0.46, m.sand, true, d)
        for (const x of [a, b]) cyl(m.sand, f.P(s + e * x, 0, d + 0.2).slice(0, 2) as XY, 0.19, 0.17, zs - 0.05, z1 - 0.6, 6, null)
        f.block(m.sand, s + e * (w2 / 2 - 0.3), 0.4, z1, z2 - 0.3, d + 0.22, null, false, d + 0.1)
      }
    }
  }
  /** The Erweiterungsbau's foot below the street: clinker one step proud, a sandstone ledge at the street line. */
  function footing(m: Mats, ring: XY[]) {
    if (!detail) return
    band(m.ext, ring, 0, 0.16, FOOT, -0.16, { top: null, bottom: false })
    band(m.sand, ring, 0, 0.24, -0.16, 0.06)
  }
  /** A small square prism centred at c. */
  function prismAt(part: Part, c: XY, hw: number, z0: number, z1: number, bottom = false) {
    prism(part, rect(c[0] - hw, c[0] + hw, c[1] - hw, c[1] + hw), z0, z1, part, bottom)
  }
  /** A copper dormer standing on a slope whose eave is face f (slope k per metre in from the eave). */
  function dormer(m: Mats, f: Face, s: number, zE: number, k: number, eye = false) {
    const e = 1.0, w = eye ? 1.0 : 1.3, h = eye ? 1.1 : 1.6, depth = 2.0
    const z0 = zE + e * k - 0.15, z1 = z0 + h, d = -e, d0 = -e - depth
    f.block(m.cu, s, w, z0, z1, d, null, false, d0)
    const P = f.P
    const q = [P(s - w / 2, z1, d), P(s + w / 2, z1, d), P(s + w / 2, z1, d0), P(s - w / 2, z1, d0)]
    const r0 = P(s, z1 + 0.55, d - 0.35), r1 = P(s, z1 + 0.55, d0)
    poly(m.cu, [q[0], q[1], r0], [f.o[0], f.o[1], 1])
    poly(m.cu, [q[1], q[2], r1, r0], [f.t[0], f.t[1], 0.8])
    poly(m.cu, [q[3], q[0], r0, r1], [-f.t[0], -f.t[1], 0.8])
    if (eye) {
      const n = detail ? 10 : 6, r = 0.32, zc = z0 + h / 2
      poly(m.win, Array.from({ length: n }, (_, i) => P(s + r * Math.cos((2 * Math.PI * i) / n), zc + r * Math.sin((2 * Math.PI * i) / n), d + 0.06)), f.N)
    } else f.quad(m.win, s, w - 0.4, z0 + 0.3, z1 - 0.2, d + 0.06)
  }

  /**
   * The way up to the three portals: short flights between the columns'
   * pedestals, the landing, and the broad front flight between two cheeks,
   * carried on down to the drawn ground. d is measured out of the front.
   */
  function frontSteps(m: Mats, f: Face, c: number) {
    const W = 16.4, dL = 3.3 // the landing's width and front edge
    const flight = (s: number, w: number, d0: number, zTop: number, zEnd: number, n: number, tread: number) => {
      const r = (zTop - zEnd) / n // n risers; treads at zTop - r, ...
      for (let k = 0; k < n; k++) {
        const z = zTop - r * k, d = d0 + tread * k
        poly(m.sand, [f.P(s - w / 2, z - r, d), f.P(s + w / 2, z - r, d), f.P(s + w / 2, z, d), f.P(s - w / 2, z, d)], f.N)
        if (k < n - 1) poly(m.sand, [f.P(s - w / 2, z - r, d), f.P(s + w / 2, z - r, d), f.P(s + w / 2, z - r, d + tread), f.P(s - w / 2, z - r, d + tread)], [0, 0, 1])
      }
    }
    // the landing
    f.block(m.sand, c, W, FOOT, LANDING, dL, m.sand, false, 0)
    // up to the doors' sills
    for (const ds of [-4.3, 0, 4.3]) {
      const n = detail ? 4 : 2, t = 1.0 / n
      for (let k = 0; k < n; k++) f.block(m.sand, c + ds, 3.15, LANDING, LANDING + ((1.3 - LANDING) * (k + 1)) / n, 0.7 + t * (n - k), m.sand, false, 0.7)
    }
    // the front flight and its cheeks
    // the real steps, over the whole width, down to the street
    const n = detail ? 31 : 8, run = 8.13, wide = detail ? 3 : 1, rise = (LANDING - FOOT) / n, tread = run / (n - 1)
    for (let k = 0; k < wide; k++) f.block(m.sand, c, W, FOOT, LANDING - rise * (k + 1), dL + tread * (k + 1), m.sand, false, dL + tread * k)
    // carried on down, narrower: shrubs are mapped 5 to 14 m either side of the way
    const w2 = 7.6, d2 = dL + tread * wide, z2 = LANDING - rise * wide // the last riser stands in the ground
    flight(c, w2 - 1.0, d2, z2, FOOT, n - wide, tread)
    const top = (d: number) => LANDING + 0.3 - ((LANDING - FOOT) * (1 - 1 / n) * Math.max(0, d - dL)) / run // along the steps' noses
    for (const e of [-1, 1]) {
      const a = c + e * (w2 / 2 - 0.5), b = c + e * (w2 / 2), D = dL + run + 0.1, zD = Math.max(FOOT, top(D))
      for (const [q, sg] of [[a, -e], [b, e]] as [number, number][]) poly(m.sand, [f.P(q, FOOT, d2), f.P(q, FOOT, D), f.P(q, zD, D), f.P(q, top(d2), d2)], [f.t[0] * sg, f.t[1] * sg, 0])
      poly(m.sand, [f.P(a, top(d2), d2), f.P(b, top(d2), d2), f.P(b, z2, d2), f.P(a, z2, d2)], [-f.N[0], -f.N[1], 0])
      poly(m.sand, [f.P(a, top(d2), d2), f.P(b, top(d2), d2), f.P(b, zD, D), f.P(a, zD, D)], [f.N[0] * 0.5, f.N[1] * 0.5, 1])
      if (zD > FOOT) poly(m.sand, [f.P(a, FOOT, D), f.P(b, FOOT, D), f.P(b, zD, D), f.P(a, zD, D)], f.N)
      // the lamp piers at the landing's front corners
      const p = c + e * (W / 2 + 0.35)
      f.block(m.sand, p, 1.7, FOOT, LANDING + 0.5, dL + 0.2, m.sand, false, 0, true)
      f.block(m.sand, p, 1.15, LANDING + 0.5, LANDING + 2.0, dL - 0.1, m.sand, false, dL - 1.25, true)
      if (detail) {
        const q = f.P(p, 0, dL - 0.68), cc: XY = [q[0], q[1]]
        cyl(m.sand, cc, 0.36, 0.26, LANDING + 2.0, LANDING + 4.6, 4, null, Math.PI / 4)
        f.block(m.sand, p, 0.75, LANDING + 4.6, LANDING + 4.85, dL - 0.3, m.sand, true, dL - 1.05, true)
        revolve(m.sand, cc, [[0.12, LANDING + 4.85], [0.28, LANDING + 5.1], [0.12, LANDING + 5.4]], 8, 0, false)
        f.block(m.cu, p, 1.9, LANDING + 3.3, LANDING + 3.4, dL - 0.63, m.cu, true, dL - 0.73, true) // the lamp arms
        for (const x of [-0.85, 0.85]) {
          const l = f.P(p + x, 0, dL - 0.68), lc: XY = [l[0], l[1]]
          revolve(m.win, lc, [[0.1, LANDING + 3.4], [0.2, LANDING + 3.85]], 6, 0, false)
          cyl(m.cu, lc, 0.24, 0.05, LANDING + 3.85, LANDING + 4.1, 6, null, 0, true)
        }
      }
    }
  }

  // ===== The old building: walls, plinth, cornice =================================
  walls(full.brick, OLD, 0, H_EAVE)
  // the rusticated basement: its own courses carried on down, on a footing one step proud below the street line
  band(full.sand, OLD, 0, 0.15, 0, H_PL, { bottom: false })
  band(full.sand, OLD, 0, 0.36, FOOT, 0.12, { bottom: false })
  if (detail) {
    band(full.sand, OLD, 0.15, 0.3, H_PL - 0.3, H_PL)
    for (const z of [0.45, 1.35, 2.25]) band(full.sand, OLD, 0.15, 0.24, z, z + 0.7)
    for (let z = -0.85; z > FOOT; z -= 1.15) band(full.sand, OLD, 0.36, 0.45, z, z + 0.95)
  }
  band(full.sand, OLD, 0, 0.55, H_FR, H_EAVE)
  if (detail) {
    band(full.sand, OLD, 0, 0.12, 8.45, 8.85) // string course over the ground floor
    band(full.sand, OLD, 0, 0.1, 13.75, 14.0) // and over the first floor
    band(full.sand, OLD, 0, 0.25, H_FR - 0.9, H_FR) // the frieze
  }
  for (const sx of [1, -1]) {
    const cr = sx > 0 ? COURT : COURT.map(([x, y]): XY => [-x, y])
    const ring = orient(cr, false) // walls face into the courtyard
    walls(full.brick, ring, FOOT, H_EAVE)
    if (detail) band(full.sand, ring, 0, 0.35, H_FR + 0.2, H_EAVE)
  }

  // ---- the roofs -------------------------------------------------------------
  frustum(full.slate, -49, 49, 53.3, 65.9, H_EAVE, H_TOP, R_IN) // north wing
  frustum(full.slate, -49, 49, -18.0, -5.2, H_EAVE, H_TOP, R_IN) // south wing
  frustum(full.slate, -10, 10, -12, 60, H_EAVE, H_TOP, R_IN) // the middle wing between the courtyards
  frustum(half.slate, 39.8, 58.1, -12, 60, H_EAVE, H_TOP_EW, R_IN_EW) // east wing
  // the corner pavilions' tall hipped roofs
  for (const r of [rect(38.2, 58.8, 55.5, 69.4), rect(38.6, 58.6, -21.6, -8.3)]) hip(half.slate, r, H_EAVE, H_PAV - H_EAVE)
  // the side risalits' cross roofs (gable to the street, buried in the wing roof behind)
  gableRoofX(half.slate, half.sand, 51.0, 60.05, 16.9, 30.8, H_EAVE, H_TOP_EW - 0.1)
  // the central risalit's roof under the lantern
  hip(full.slate, rect(-10.7, 10.7, 53.0, 67.0), H_EAVE, H_RIS - H_EAVE)
  // the south wing's attic: a long glazed dormer facing the extension
  {
    const f = F([-36, -18.0], [36, -18.0]), d = -1.0, d0 = -3.6, z0 = H_EAVE + 1.0 * K_ROOF - 0.1, z1 = z0 + 2.2
    f.block(full.slate, f.L / 2, f.L, z0, z1, d, full.slate, false, d0)
    for (const s of evenly(f.L, 26)) f.quad(full.win, s, 1.7, z0 + 0.35, z1 - 0.3, d + 0.06)
  }
  // dormers: north wing's front slope, east wing's outer slope, the pavilions
  {
    const fN = F([49, 65.9], [-49, 65.9])
    for (const x of [16, 24.5, 33]) dormer(half, fN, 49 - x, H_EAVE, K_ROOF)
    const fE = F([58.1, -12], [58.1, 60])
    for (const y of [52.5, 44, 35.5, 14, 5, -3.5]) dormer(half, fE, y + 12, H_EAVE, K_ROOF)
  }
  {
    // eye dormers on the two plain pavilions (north-east and south-west, point-symmetric);
    // the north-west and south-east pavilions carry the gables instead
    const kNE = (H_PAV - H_EAVE) / 6.95, kSW = (H_PAV - H_EAVE) / 6.65
    const pN = F([58.8, 69.4], [38.2, 69.4]), pE = F([58.8, 55.5], [58.8, 69.4])
    for (const s of [6.6, 10.3, 14.0]) dormer(full, pN, s, H_EAVE, kNE, true)
    for (const s of [3.6, 10.3]) dormer(full, pE, s, H_EAVE, kNE, true)
    const wW = F([-58.6, -8.3], [-58.6, -21.6]), wS = F([-58.6, -21.6], [-38.6, -21.6])
    for (const s of [3.4, 9.9]) dormer(full, wW, s, H_EAVE, kSW, true)
    for (const s of [6.0, 10.0, 14.0]) dormer(full, wS, s, H_EAVE, kSW, true)
  }
  // iron cresting round the flat tops (detail): a slate rail on posts
  if (detail) {
    const crest = (part: Part, x0: number, x1: number, y0: number, y1: number, H = H_TOP) => {
      const r = rect(x0, x1, y0, y1)
      const inner = orient(rect(x0 + 0.05, x1 - 0.05, y0 + 0.05, y1 - 0.05), false)
      for (const z of [H + 0.05, H + 0.75]) { band(part, orient(r, true), -0.05, 0.0, z, z + 0.1); walls(part, inner, z, z + 0.1) }
      r.forEach((a, i) => {
        const b = r[(i + 1) % 4], L = Math.hypot(b[0] - a[0], b[1] - a[1]), n = Math.round(L / 3.6)
        for (let k = 0; k < n; k++) { const t = k / n; prismAt(part, [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t], 0.05, H, H + 0.75) }
      })
    }
    crest(full.slate, -49 + R_IN + 0.2, 49 - R_IN - 0.2, 53.3 + R_IN + 0.2, 65.9 - R_IN - 0.2)
    crest(full.slate, -49 + R_IN + 0.2, 49 - R_IN - 0.2, -18 + R_IN + 0.2, -5.2 - R_IN - 0.2)
    crest(half.slate, 39.8 + R_IN_EW + 0.2, 58.1 - R_IN_EW - 0.2, -5.8, 53.8, H_TOP_EW)
  }

  // ---- facades (east half, mirrored) ---------------------------------------------
  {
    const m = half
    const fN = F([38.2, 65.9], [10.7, 65.9])
    for (const s of evenly(fN.L, 8)) oldBay(m, fN, s)
    const pN = F([58.8, 69.4], [38.2, 69.4])
    quoins(m, pN, -1)
    for (const ds of [-3.8, 0, 3.8]) oldBay(m, pN, pN.L / 2 + ds)
    const pE = F([58.8, 55.5], [58.8, 69.4])
    quoins(m, pE, 1)
    for (const ds of [-3.6, 0, 3.6]) oldBay(m, pE, pE.L / 2 + ds)
    for (const [a, b] of [[[58.1, 30.8], [58.1, 55.5]], [[58.1, -8.3], [58.1, 16.9]]] as [XY, XY][]) {
      const f = F(a, b)
      for (const s of evenly(f.L, 7)) oldBay(m, f, s)
    }
    // the side risalit: sandstone, three bays, gable
    const rE = F([60.05, 16.9], [60.05, 30.8])
    rE.quad(m.sand, rE.L / 2, rE.L, H_PL, H_FR, 0.06)
    for (const ds of [-4.2, 0, 4.2]) oldBay(m, rE, rE.L / 2 + ds, 0.06)
    balustrade(m, rE, 0.3, rE.L - 0.3, H_EAVE, H_BAL, 0.45, 0.55)
    gable(m, rE, rE.L / 2, H_EAVE, 8.2, 26.4, 3.8, 29.4, 30.5, 1.4)
    // the south-east pavilion: gable to the Wallanlagen (east)
    const sE = F([58.6, -21.6], [58.6, -8.3])
    quoins(m, sE, -1)
    for (const ds of [-3.6, 0, 3.6]) oldBay(m, sE, sE.L / 2 + ds)
    const sS = F([38.6, -21.6], [58.6, -21.6])
    quoins(m, sS, 1, H_LINK) // the link stands against its west end
    for (const s of [8.0, 12.0, 16.0]) oldBay(m, sS, s)
    const fS = F([12.6, -18.0], [38.6, -18.0])
    for (const s of evenly(fS.L, 7)) oldBay(m, fS, s)
    // courtyard walls (east courtyard; seen from inside, out = into the yard)
    const C = orient(COURT, false)
    C.forEach((a, i) => {
      const b = C[(i + 1) % 4], f = F(a, b)
      for (const s of evenly(f.L, Math.round(f.L / 3.6), 1.2)) oldBay(m, f, s, 0, true)
    })
  }
  // the gabled pavilions (north-west and south-east, point-symmetric) and their balustrades
  // (north-west: north and west faces, from Ajepbah's front view and Otrębski's 2026 view from the west;
  // south-east: east face (the Wallanlagen gable photo) and, by the same point symmetry, the south face)
  for (const [a, b] of [[[-38.2, 69.4], [-58.8, 69.4]], [[-58.8, 69.4], [-58.8, 55.5]], [[58.6, -21.6], [58.6, -8.3]], [[38.6, -21.6], [58.6, -21.6]]] as [XY, XY][]) {
    const f = F(a, b)
    balustrade(full, f, 0.4, f.L - 0.4, H_EAVE, H_BAL, 0.45, 0.55)
    gable(full, f, f.L / 2, H_EAVE, 9.8, 27.3, 4.8, 30.9, 32.6, 1.6, true)
  }

  // ---- the central risalit on Sievekingplatz -------------------------------------------
  {
    const m = full
    const f = F([10.7, 67.0], [-10.7, 67.0]), c = f.L / 2
    // the sandstone front: side parts flush, the middle five metres proud
    f.quad(m.sand, c, f.L, H_PL, H_FR, 0.06)
    f.block(m.sand, c, 13.4, FOOT, 21.0, 0.7, m.sand, false, 0)
    for (const ds of [-8.6, 8.6]) oldBay(m, f, c + ds, 0.06)
    for (const ds of [-4.3, 0, 4.3]) {
      // the three portals, raised up the ramp, and the windows above
      const w = 2.4, z0 = 1.3, z1 = 6.0, sp = z1 - w / 2
      f.arched(m.sand, c + ds, w + 0.7, z0, sp, 0.76)
      f.quad(m.slate, c + ds, w, z0, sp - 0.1, 0.82)
      f.arched(m.win, c + ds, w, sp - 0.05, sp, 0.82)
      oldWin(m, f, c + ds, 1.6, ROWS_OLD.first[0], ROWS_OLD.first[1], false, true, 0.7)
      oldWin(m, f, c + ds, 1.6, ROWS_OLD.second[0], ROWS_OLD.second[1], false, false, 0.7)
    }
    if (detail) {
      // the order: columns between the bays, the balcony over the portals
      for (const ds of [-6.45, -2.15, 2.15, 6.45]) {
        cyl(m.sand, f.P(c + ds, 0, 1.05).slice(0, 2) as XY, 0.32, 0.3, 8.5, 18.9, 10, m.sand)
        // the portal's banded columns on their pedestals
        const q = f.P(c + ds, 0, 1.22).slice(0, 2) as XY
        f.block(m.sand, c + ds, 1.15, LANDING, 2.05, 1.85, m.sand, false, 0.7)
        cyl(m.sand, q, 0.4, 0.4, 2.05, 7.5, 10, null)
        for (let z = 2.55; z < 7; z += 1.2) cyl(m.sand, q, 0.48, 0.48, z, z + 0.8, 8, m.sand, 0, true)
        f.block(m.sand, c + ds, 1.15, 7.4, 7.9, 1.85, m.sand, true, 0.7)
      }
      f.block(m.sand, c, 14.0, 7.9, 8.5, 1.9, m.sand, true, 0.7)
      balustrade(m, f, c - 6.9, c + 6.9, 8.5, 9.4, 1.8, 0.5)
      f.block(m.sand, c, 13.8, 18.9, 21.0, 1.2, m.sand, true, 0.7) // entablature
    }
    frontSteps(m, f, c)
    balustrade(m, f, c - 6.6, c + 6.6, 21.0, H_BAL + 0.1, 1.0, 0.8)
    gable(m, f, c, 21.0, 10.6, 27.7, 5.0, 32.1, 33.4, 2.4, false, true)
    // the copper lantern on its slate base, behind the gable
    const L: XY = [0, 60.0]
    prism(m.slate, rect(-2.6, 2.6, 57.4, 62.6), 27.0, 32.6, m.slate)
    if (detail) band(m.cu, orient(rect(-2.6, 2.6, 57.4, 62.6), true), 0, 0.15, 32.3, 32.6)
    cyl(m.cu, L, 2.15, 2.15, 32.6, 33.1, CYL, m.cu, Math.PI / 8)
    if (detail) {
      // eight columns and open arches
      cyl(m.cu, L, 1.2, 1.2, 33.1, 36.3, CYL, null)
      for (let i = 0; i < 8; i++) {
        const t = (Math.PI / 4) * i + Math.PI / 8
        cyl(m.cu, [L[0] + 1.62 * Math.cos(t), L[1] + 1.62 * Math.sin(t)], 0.2, 0.18, 33.1, 36.3, 8, null)
      }
      cyl(m.slate, L, 1.18, 1.18, 33.1, 36.2, 8, null) // the dark inside
      cyl(m.cu, L, 1.95, 1.95, 36.0, 36.6, CYL, m.cu, Math.PI / 8, true)
    } else {
      cyl(m.cu, L, 1.75, 1.75, 33.1, 36.3, 8, null, Math.PI / 8)
      for (let i = 0; i < 8; i++) {
        const t = (Math.PI / 4) * i + Math.PI / 4
        const nn: V3 = [Math.cos(t), Math.sin(t), 0], tt: XY = [-Math.sin(t), Math.cos(t)], r = 1.75 * Math.cos(Math.PI / 8) + 0.06
        const cc: XY = [L[0] + r * nn[0], L[1] + r * nn[1]]
        poly(m.slate, [[cc[0] - tt[0] * 0.45, cc[1] - tt[1] * 0.45, 33.5], [cc[0] + tt[0] * 0.45, cc[1] + tt[1] * 0.45, 33.5], [cc[0] + tt[0] * 0.45, cc[1] + tt[1] * 0.45, 35.6], [cc[0] - tt[0] * 0.45, cc[1] - tt[1] * 0.45, 35.6]], nn)
      }
      cyl(m.cu, L, 2.0, 2.0, 36.3, 36.8, 8, m.cu, Math.PI / 8, true)
    }
    // the ogee cap, ball and vane rod
    revolve(m.cu, L, [[1.8, 36.6], [1.85, 37.3], [1.55, 38.3], [0.9, 39.2], [0.35, 39.9], [0.2, 40.3]], CYL, Math.PI / 8, false)
    revolve(m.cu, L, [[0.12, 40.2], [0.4, 40.45], [0.48, 40.8], [0.4, 41.15], [0.12, 41.4]], CYL, 0, false)
    cyl(m.cu, L, detail ? 0.09 : 0.14, detail ? 0.07 : 0.1, 41.4, 45.0, 6, m.cu)
    if (detail) prism(m.slate, [[L[0] - 0.05, L[1] - 0.2], [L[0] + 0.05, L[1] - 0.2], [L[0] + 0.05, L[1] + 1.1], [L[0] - 0.05, L[1] + 1.1]], 43.2, 43.8, m.slate, true)
  }
  // the south front's risalit (to the extension's yard)
  {
    const f = F([-12.6, -20.35], [12.6, -20.35])
    f.quad(full.sand, f.L / 2, f.L, H_PL, H_FR, 0.06)
    for (const ds of [-9.2, -4.6, 0, 4.6, 9.2]) oldBay(full, f, f.L / 2 + ds, 0.06)
    cap(full.slate, rect(-12.6, 12.6, -20.35, -18.0), H_EAVE)
  }

  // ===== The extension (1928-31) ===================================================
  {
    const m = full
    const ring = orient(extRing(detail ? 22 : 11), true)
    walls(m.ext, ring, FOOT, H_EXT)
    // below the street line the same clinker, one step proud under a stone ledge
    footing(m, ring)
    cap(m.slate, ring, H_EXT)
    if (detail) band(m.sand, ring, 0, 0.2, H_EXT - 0.3, H_EXT) // the coping (10 cm behind the towers' faces)
    ring.forEach((a, i) => {
      const b = ring[(i + 1) % ring.length], f = F(a, b)
      const mx = (a[0] + b[0]) / 2, my = (a[1] + b[1]) / 2
      if (f.L < 2.4) return
      if (Math.abs(mx) > 40.5 && my < -54.5) return // inside a tower
      const inner = Math.hypot(mx - ARC_C[0], my - ARC_C[1]) < (R_OUT + R_INN) / 2 && my < -45 && Math.abs(mx) < 33
      const nb = Math.max(1, Math.round(f.L / 3.0))
      // on the short corner faces the frames are seen from behind past the corner, so there they get sides
      const pane = (part: Part, s: number, w: number, z0: number, z1: number, d: number) =>
        detail && f.L < 3.5 ? f.block(part, s, w, z0, z1, d, part, true, d - 0.06) : f.quad(part, s, w, z0, z1, d)
      for (const s of evenly(f.L, nb)) {
        const p = f.P(s, 0)
        if (Math.abs(Math.abs(p[0]) - 40.6) < 2.8 && p[1] > -31) continue // the links
        if (Math.abs(p[0]) > TOWER[0][0] - 1.2 && p[1] < TOWER[2][1] + 1.2) continue // behind a tower
        for (const [z0, z1] of ROWS_EXT) {
          if (inner && Math.abs(p[0]) < HALL_R + 1.0 && z0 < H_HALL + 0.3) continue // behind the hall
          if (detail) pane(m.sand, s, 2.3, z0 - 0.15, z1 + 0.15, 0.06)
          pane(m.win, s, 2.0, z0, z1, 0.12)
        }
        if (detail && !(inner && Math.abs(p[0]) < HALL_R + 1.0)) {
          pane(m.sand, s, 1.9, 0.9, 2.4, 0.06); pane(m.win, s, 1.7, 1.0, 2.3, 0.12) // basement
          pane(m.sand, s, 0.8, 17.6, 18.5, 0.06); pane(m.win, s, 0.6, 17.7, 18.4, 0.12) // attic
        }
      }
    })
    // the white stone bands, a pair a storey
    if (detail) for (const z of [2.6, 6.4, 10.2, 14.0, 17.2]) band(m.sand, ring, 0, 0.18, z - 0.12, z + 0.06, {
      skip: (i) => {
        const a = ring[i], b = ring[(i + 1) % ring.length], mx = (a[0] + b[0]) / 2, my = (a[1] + b[1]) / 2
        return my < -45 && Math.abs(mx) < HALL_R + 1.0 && Math.hypot(mx - ARC_C[0], my - ARC_C[1]) < (R_OUT + R_INN) / 2 && z < H_HALL
      },
    })
  }
  // the clock towers (east, mirrored), the links and their passages
  {
    const m = half
    prism(m.ext, TOWER, FOOT, H_TOW, m.slate)
    footing(m, orient(TOWER, true))
    if (detail) band(m.sand, orient(TOWER, true), 0, 0.35, H_TOW - 0.35, H_TOW)
    const fo = F([49.9, -65.5], [49.9, -55.4]) // outer face (Wallanlagen / Holstenwall)
    for (const [z0, z1] of [[3.5, 4.8], [7.4, 8.6], [11.0, 12.4], [14.9, 16.2]]) for (const ds of [-0.6, 0.6]) fo.quad(m.win, fo.L * 0.42 + ds, 0.75, z0, z1, 0.06)
    // the clock and the small top windows
    const nC = detail ? 16 : 8, zc = 20.6, cs = fo.L * 0.3
    poly(m.sand, Array.from({ length: nC }, (_, i) => fo.P(cs + 0.95 * Math.cos((2 * Math.PI * i) / nC), zc + 0.95 * Math.sin((2 * Math.PI * i) / nC), 0.08)), fo.N)
    if (detail) {
      fo.block(m.slate, cs, 0.12, zc - 0.1, zc + 0.7, 0.16, m.slate, true, 0.1)
      fo.block(m.slate, cs + 0.25, 0.5, zc - 0.06, zc + 0.06, 0.16, m.slate, true, 0.1)
      for (const ds of [1.6, 2.6, 3.6]) fo.quad(m.win, cs + ds + 0.4, 0.6, 21.2, 21.7, 0.06)
      fo.quad(m.sand, fo.L * 0.42, 1.2, 1.9, 3.0, 0.06) // the city arms
    }
    const fs = F([41.3, -65.5], [49.9, -65.5]) // the stair window on the curved front
    // the stair window: a tall white-framed grid on the curved front (low: one frame, a pane a storey)
    fs.quad(m.sand, 2.6, 4.2, 1.0, 18.6, 0.06)
    for (let z = 1.3; z < 18; z += 3.5) {
      if (detail) for (const ds of [-1.0, 0, 1.0]) fs.quad(m.win, 2.6 + ds, 0.8, z, z + 1.45, 0.12), fs.quad(m.win, 2.6 + ds, 0.8, z + 1.65, z + 3.1, 0.12)
      else fs.quad(m.win, 2.6, 3.4, z, z + 3.1, 0.12)
    }
    // link: three storeys over a passage on square posts
    walls(m.ext, LINK, 3.6, H_LINK, (i) => i === 2) // its north end stands against the old building
    cap(m.slate, LINK, H_LINK)
    cap(m.ext, LINK, 3.6, false)
    for (const x of [38.9, 42.3]) for (const y of [-24.6, -27.4]) prism(m.sand, rect(x - 0.3, x + 0.3, y - 0.3, y + 0.3), FOOT, 3.6, null)
    for (const [a, b] of [[[38.6, -21.6], [38.6, -30.4]], [[42.6, -30.4], [42.6, -21.6]]] as [XY, XY][]) {
      const f = F(a, b)
      for (const [z0, z1] of [[5.0, 6.8], [8.4, 10.2], [11.6, 13.4]]) for (const ds of [-2.8, 0, 2.8]) {
        if (detail) f.quad(m.sand, f.L / 2 + ds, 2.6, z0 - 0.12, z1 + 0.12, 0.06)
        f.quad(m.win, f.L / 2 + ds, 2.3, z0, z1, 0.12)
      }
      if (detail) f.block(m.slate, f.L / 2, f.L, H_LINK, H_LINK + 0.9, 0.05, m.slate, true, -0.05, true) // roof railing
    }
  }
  // the Grundbuchhalle: a half-round block of three storeys in the yard
  {
    const m = full, n = detail ? 16 : 10
    const ring: XY[] = []
    for (let i = 0; i <= n; i++) { const t = (Math.PI * i) / n; ring.push([HALL_C[0] + HALL_R * Math.cos(t), HALL_C[1] + HALL_R * Math.sin(t)]) }
    ring.push([-HALL_R, -61.6], [HALL_R, -61.6])
    const r = orient(ring, true)
    walls(m.ext, r, FOOT, H_HALL)
    footing(m, r)
    cap(m.slate, r, H_HALL)
    if (detail) band(m.sand, r, 0, 0.3, H_HALL - 0.35, H_HALL)
    // the fan-shaped skylight at its south end (glass, drawn in the roof's slate so it stays dark)
    const k = detail ? 8 : 4, sky: XY = [0, -57.2]
    for (let i = 0; i < k; i++) {
      const t0 = (Math.PI * i) / k, t1 = (Math.PI * (i + 1)) / k, R = 6.0
      poly(m.slate, [[sky[0], sky[1], H_HALL + 1.2], [sky[0] + R * Math.cos(t0), sky[1] + R * Math.sin(t0), H_HALL + 0.15], [sky[0] + R * Math.cos(t1), sky[1] + R * Math.sin(t1), H_HALL + 0.15]], [Math.cos((t0 + t1) / 2), Math.sin((t0 + t1) / 2), 4])
    }
    poly(m.slate, [[sky[0] - 6, sky[1], H_HALL + 0.15], [sky[0] + 6, sky[1], H_HALL + 0.15], [sky[0], sky[1], H_HALL + 1.2]], [0, -1, 0])
    for (let i = 0; i < n; i++) {
      const f = F(ring[i], ring[i + 1])
      for (const [z0, z1] of [[3.4, 6.1], [7.8, 10.6], [11.5, 14.3]]) {
        if (detail) f.quad(m.sand, f.L / 2, 2.2, z0 - 0.15, z1 + 0.15, 0.06)
        f.quad(m.win, f.L / 2, 1.9, z0, z1, 0.12)
      }
    }
    if (detail) for (const z of [2.9, 7.2, 11.1]) band(m.sand, r, 0, 0.18, z - 0.12, z + 0.06, { skip: (i) => r[i][1] < -60 || r[(i + 1) % r.length][1] < -60 })
  }

  // ===== Statues (detail): the trumpeters and the four jurists, verdigris bronze =====
  if (detail) {
    const figure = (c: XY, z: number, h: number, face: number, arm = 0) => {
      const fx = Math.cos(face), fy = Math.sin(face)
      prismAt(full.sand, c, 0.45, z, z + 0.4, true) // it stands out past the rail
      cyl(full.cu, c, 0.28, 0.22, z + 0.4, z + 0.4 + h * 0.5, 8, null) // legs and robe
      cyl(full.cu, c, 0.24, 0.26, z + 0.4 + h * 0.5, z + 0.4 + h * 0.82, 8, full.cu, 0, true) // torso
      revolve(full.cu, c, [[0.08, z + 0.4 + h * 0.82], [0.15, z + 0.4 + h * 0.86], [0.15, z + 0.4 + h * 0.95], [0.05, z + 0.4 + h]], 8) // head
      if (arm) {
        const s: V3 = [c[0] - fy * 0.28, c[1] + fx * 0.28, z + 0.4 + h * 0.78]
        const e: V3 = [s[0] - fy * 0.1 + fx * 0.2, s[1] + fx * 0.1 + fy * 0.2, s[2] + h * 0.3]
        prism(full.cu, [[e[0] - 0.06, e[1] - 0.06], [e[0] + 0.06, e[1] - 0.06], [e[0] + 0.06, e[1] + 0.06], [e[0] - 0.06, e[1] + 0.06]], s[2], e[2], full.cu)
      }
    }
    for (const x of [-6.2, 6.2]) figure([x, 67.6], H_BAL + 0.1, 2.2, Math.PI / 2, 1)
    for (const x of [-6.45, -2.15, 2.15, 6.45]) figure([x, 68.6], 9.4, 1.9, Math.PI / 2)
  }

  // ---- mirror the east half and merge -----------------------------------------------
  const out = newMats()
  for (const k of Object.keys(out) as (keyof Mats)[]) { append(full[k], out[k]); append(half[k], out[k]); mirrorInto(half[k], out[k]); const p = out[k].pos; for (let i = 1; i < p.length; i += 3) p[i] += LIFT }
  return out
}

// ===== Materials ===================================================================
if (import.meta.main) {
  for (const detail of [false, true]) {
    const m = build(detail)
    const parts = [
      { part: m.brick, material: { ...finish('zjg-brick', 0xc99a80) } as MaterialSpec },
      { part: m.ext, material: { ...finish('zjg-clinker', 0x8e6258) } as MaterialSpec },
      { part: m.sand, material: { ...finish('zjg-sandstone', 0xe2d6c4) } as MaterialSpec },
      { part: m.slate, material: { ...finish('zjg-slate', 0x84868b) } as MaterialSpec },
      { part: m.cu, material: { ...finish('zjg-verdigris', 0x7fb09f) } as MaterialSpec },
      { part: m.win, material: { ...PALETTE.window } },
    ]
    const name = detail ? 'hamburg-ziviljustizgebaeude.detail' : 'hamburg-ziviljustizgebaeude'
    const glb = writeGlb('hamburg-ziviljustizgebaeude', parts)
    await Bun.write(new URL(`../models/${name}.glb`, import.meta.url), glb)
    console.log(`${name} ${parts.reduce((k, p) => k + p.part.triangles, 0)} triangles, ${(glb.length / 1024).toFixed(0)} KB`)
  }
}
