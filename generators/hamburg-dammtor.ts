/**
 * Bahnhof Hamburg Dammtor (Ernst Moeller, 1903): original procedural
 * geometry, CC0-1.0.
 *   bun generators/hamburg-dammtor.ts
 * Writes models/hamburg-dammtor.glb and models/hamburg-dammtor.detail.glb.
 *
 * Frame: map frame turned to bearing 53.1 (the outline's long edges run
 * 143.0-143.2 deg): x runs along the tracks to the south-east, y to the
 * north-east (the Theodor-Heuss-Platz front), z up, metres. Origin =
 * 9.989594 E, 53.560850 N, the centroid of OSM way/6376590.
 *
 * What makes it Dammtor, and how each is drawn
 * 1. The long barrel-vaulted train shed in dark brown sheet metal, a flat
 *    elliptical arch over the whole 36 m width, with a raised glazed lantern
 *    along its crown.
 * 2. The glazed end gables: the arch filled with an iron-and-glass screen
 *    above a deep girder, framed by a heavy curved metal hood; below it the
 *    dark track opening, and the masonry under the platform deck.
 * 3. The two sandstone frontispieces (one each side): a giant round-arched
 *    window under a segmental gable with a crest, between two square turrets
 *    with dark bell domes; behind each, a half dome over the arch (the
 *    semicircles on the orthophoto).
 * 4. The long sandstone side fronts: four great glazed bays between piers on
 *    each side of the frontispiece, flanking bays with tall arched windows,
 *    corner pavilions with arched windows and parapets.
 * 5. The white DB sign with its red frame and letters in each front's arch
 *    window, right under the clock and its transom (both fronts, the same).
 * 6. The ground-storey arcade under the platforms (shops, entrances), with
 *    the twin curved entrance canopies at the frontispieces.
 *
 * Ground. Heights in this file count from the street. The map's terrain has a
 * false hump under the north-west end, up to 2.3 m over the lowest ground at
 * the walls and 1.5 m at the north-east doors, so the street is set LIFT =
 * 1.5 m above y = 0 and the walls run down to y = 0. All main doors show;
 * at the north-west end up to 0.8 m of the arcade stays hidden, and on the low
 * south-east end up to 1.5 m of plain base shows.
 *
 * DB sign. Measured on hh oldman's photo against the 12.3 m window: the panel
 * is about 2.1 x 1.65 m; it is drawn 2.6 x 2.05 m (1.25 times) so that it
 * reads on the map. Built with generators/lettering.ts as geometry in both
 * models (dbSign, which hamburg-hauptbahnhof.ts uses too).
 *
 * Tracks. The platforms and tracks lie on the deck about 6 m up, inside the
 * shed. docs/reference.md gives a raised rail deck within the model's reach
 * to the model; here the shed closes over it (the lead asked for a closed
 * shed), so the deck is not drawn: the end gables' open lower part is drawn
 * as a dark panel, and the viaducts beyond the outline stay the map's.
 *
 * Sources
 * - OSM way/6376590 (outline, building=public, round roof) and the parts
 *   way/808775733 (hall, 23 m, roof 7 m, round), way/808775732 (6 m, the
 *   cross block with the frontispieces) and way/808775728 (6-20 m); the indoor
 *   way/408841092 (level 0, same outline) and the stair landings and lifts
 *   inside it (way/399844118, 399844119, 399844120, 408827554, 408827555).
 *   (c) OpenStreetMap contributors, ODbL.
 * - Published: 112 m long, 23.5 m high, opened 7 June 1903, architect Ernst
 *   Moeller, partly clad in sandstone
 *   (https://de.wikipedia.org/wiki/Bahnhof_Hamburg_Dammtor). Its "25 m wide"
 *   is taken as the hall's inner span; the outline and orthophoto give 36 m
 *   over the side walls, which is drawn.
 * - Orthophoto: LGV Hamburg DOP Zeitreihe belaubt 2024, 20 cm
 *   (https://geodienste.hamburg.de/wms_dop_zeitreihe_belaubt), Freie und
 *   Hansestadt Hamburg, LGV, Datenlizenz Deutschland Namensnennung 2.0
 *   (dl-de/by-2-0): plan, roof colour, lantern, half domes, turrets.
 * - LoD2-DE (LGV Hamburg, dl-de/by-2-0): its service timed out (HTTP 502)
 *   on every try during this build, so no LoD2 height is used.
 * - Photos (Wikimedia Commons), opened and compared:
 *   "Bahnhof Hamburg Dammtor IMG 1854 edit.jpg", Christoph Braun, CC0 (front,
 *     nearly square on; most heights scaled from it)
 *     https://commons.wikimedia.org/wiki/File:Bahnhof_Hamburg_Dammtor_IMG_1854_edit.jpg
 *   "Bahnhof Hamburg Dammtor 01.jpg", "02.jpg", Frank Schwichtenberg, CC BY 4.0
 *     https://commons.wikimedia.org/wiki/File:Bahnhof_Hamburg_Dammtor_01.jpg
 *     https://commons.wikimedia.org/wiki/File:Bahnhof_Hamburg_Dammtor_02.jpg
 *   "2013-06-08 Projekt Heißluftballon Bhf HH-Dammtor Nordseite.jpg" and
 *     "... Ostseite.jpg", Martina Nolte, CC BY-SA 3.0 de (from above)
 *     https://commons.wikimedia.org/wiki/File:2013-06-08_Projekt_Hei%C3%9Fluftballon_Bhf_HH-Dammtor_Nordseite.jpg
 *     https://commons.wikimedia.org/wiki/File:2013-06-08_Projekt_Hei%C3%9Fluftballon_Bhf_HH-Dammtor_Ostseite.jpg
 *   "Bahnhof Dammtor (Hamburg-Rotherbaum).Ballon.phb.ajb.jpg", Ajepbah,
 *     CC BY-SA 3.0 de (from above, front)
 *     https://commons.wikimedia.org/wiki/File:Bahnhof_Dammtor_(Hamburg-Rotherbaum).Ballon.phb.ajb.jpg
 *   "Dammtorbahnhof West.jpg", Hammonia, CC BY-SA 3.0 (the other front and
 *     an end gable)
 *     https://commons.wikimedia.org/wiki/File:Dammtorbahnhof_West.jpg
 *   "Hamburg-Bahnhof Dammtor.jpg", CC BY-SA 3.0 (frontispiece close up)
 *     https://commons.wikimedia.org/wiki/File:Hamburg-Bahnhof_Dammtor.jpg
 *   "Dammtor Bahnhof - panoramio.jpg", hh oldman, CC BY 3.0 (frontispiece)
 *     https://commons.wikimedia.org/wiki/File:Dammtor_Bahnhof_-_panoramio.jpg
 *   "Bahnhof Dammtor (1).jpg", Pauli-Pirat, CC BY-SA 4.0 (end gable hood)
 *     https://commons.wikimedia.org/wiki/File:Bahnhof_Dammtor_(1).jpg
 *   "Hamburg dworzec Dammtor 1.jpg", "2.jpg", Andrzej Otrębski, CC BY-SA 4.0
 *     https://commons.wikimedia.org/wiki/File:Hamburg_dworzec_Dammtor_1.jpg
 *   "Bahnhof Dammtor Hamburg 2025-12-28 01.jpg", Leonhard Lenz, CC BY 4.0
 *     (night: lit glazed bays, shops, arch window and clock)
 *     https://commons.wikimedia.org/wiki/File:Bahnhof_Dammtor_Hamburg_2025-12-28_01.jpg
 *   "Bahnhof Hamburg Dammtor unter Wolken ...jpg", Thomas Roessler, CC BY-SA 3.0
 *     https://commons.wikimedia.org/wiki/File:Bahnhof_Hamburg_Dammtor_unter_Wolken_8346086131_Jpg_(165454845).jpg
 *   For the DB sign: hh oldman's and "Hamburg-Bahnhof Dammtor.jpg" above
 *     (north-east front), "Dammtorbahnhof West.jpg" above and, in 2022,
 *     "Dammtor-Bahnhof mit neuem Vorplatz Dag-Hammarskjöld-Platz.jpg",
 *     Pauli-Pirat, CC BY-SA 4.0 (south-west front)
 *     https://commons.wikimedia.org/wiki/File:Dammtor-Bahnhof_mit_neuem_Vorplatz_Dag-Hammarskj%C3%B6ld-Platz.jpg
 * - No look-only sources were used.
 *
 * Measured / published / estimated
 * - From OSM: the outline (112.3 x 36.2 m) and the 32 m wide, 4.1 m deep
 *   frontispiece blocks; eaves 16 m and crown 23 m (OSM part 23 m with a 7 m
 *   roof, "height is only estimated").
 * - From the orthophoto: turret centres 16-18 m apart; frontispieces centred
 *   within 2 m of the middle on both sides (OSM puts them 1-2.5 m to the
 *   south-east; both fronts are drawn on the middle, as the photos show them
 *   symmetric with four bays a side); half domes about 7.5 m in radius;
 *   lantern about 6 m wide, from 5.7 m off the north-west end to 8 m off the
 *   south-east end.
 * - Published: overall height 23.5 m, taken as the lantern's top.
 * - Estimated from Braun's square-on front (10.2 px/m from the 112 m length):
 *   ground storey to 5.6-6.4 m (the platform deck about 6 m), glazed bays
 *   6.9-14.9 m, main cornice 15.7-16.5 m, pavilions 9.6 m wide and 17.6 m
 *   high, flanks 4.9 m wide and 17.2 m, the arch window 12.3 m wide from 7.2
 *   to 19.1 m, turrets 4 m square to 21.3 m with domes to 23.5 m, the gable
 *   22.6 m at its middle and the crest about 24.6 m. Bays 7.7 m on centre.
 *   Shed crown 22.6 m (photo: rise 0.39 of the wall height, against OSM's
 *   7 m). End gable girder 9.6-10.6 m (west.jpg, air photos: the screen reaches low). Canopies, doors and arcades.
 * - Colours sampled from daylight photos and the orthophoto: buff sandstone
 *   about #c9b291 (lightened), roof dark brown #56463e (lightened). The
 *   grey ironwork shares the roof's material and the doors the windows', which
 *   leaves room in the six for the sign's white and red.
 * - Night: the glazed bays, shop arcades, entrances, the arch window, the
 *   clock and the DB sign glow; the sandstone fronts are softly floodlit, the frontispieces
 *   more (Lenz's night photo). The gable screens and lantern stay dark.
 * - Doubts: no LoD2 heights; the end gables' lower part is a closed dark
 *   panel, not the real open track mouth; the fronts' ornament (masks,
 *   reliefs, Hamburg arms) is left out; the frontispieces' exact place along
 *   the side (+-2 m); the DB sign's panel looks unlit in
 *   Lenz's night photo of 2025, though it is built as a light box; it is drawn lit.
 */
import { Part, type V3, type MaterialSpec, cross, sub, writeGlb } from './mesh'
import { PALETTE, finish } from './palette'
import { Pen, strokes } from './lettering'

// ===== Dimensions =============================================================
const L = 56.15 // half length (x)
const W = 18.1 // half width to the side walls (y)
const ZE = 16.3 // eaves: top of the side walls, where the barrel springs
const RISE = 6.3 // barrel rise: crown 22.6
const LANT = { x0: -50.4, x1: 48.1, hw: 3.0, top: 23.2, cap: 23.5 }
const PAV = 46.55 // pavilions from |x| = PAV to L
const FLK = 15.7 // flanks from |x| = 10.8 to FLK
const BAY = (PAV - FLK) / 4 // 7.71
const RIS = { hw: 10.6, tIn: 6.8, tOut: 10.8, front: 22.2, tFront: 22.6, back: 17.4 }
const ARCH = { hw: 6.15, z0: 7.2, zs: 12.95 } // giant arch window: top 19.1
const GABLE = { edge: 20.5, mid: 22.6 }
const DOME = { r: 7.5, zc: 15.1 }
/** How far the street stands over y = 0 (see "Ground"), and the doors' foot over the street. */
const LIFT = 1.5, SILL = 0.02

// ===== Helpers =================================================================
const dot = (a: V3, b: V3) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2]
const norm = (a: V3): V3 => { const l = Math.hypot(...a) || 1; return [a[0] / l, a[1] / l, a[2] / l] }

/** A convex polygon wound to face `out`. */
function poly(p: Part, pts: V3[], out: V3) {
  for (let i = 1; i < pts.length - 1; i++) {
    let b = pts[i], c = pts[i + 1]
    const a = pts[0], n = cross(sub(b, a), sub(c, a))
    if (Math.hypot(...n) < 1e-9) continue
    if (dot(n, out) < 0) [b, c] = [c, b]
    p.tri(a, b, c)
  }
}
/** A quad wound away from `centre`. */
function quadAway(p: Part, a: V3, b: V3, c: V3, d: V3, centre: V3) {
  const m: V3 = [(a[0] + b[0] + c[0] + d[0]) / 4, (a[1] + b[1] + c[1] + d[1]) / 4, (a[2] + b[2] + c[2] + d[2]) / 4]
  poly(p, [a, b, c, d], sub(m, centre))
}

type Faces = { xn?: boolean; xp?: boolean; yn?: boolean; yp?: boolean; top?: boolean; bot?: boolean }
/** An axis box; faces default on except the bottom. */
function box(p: Part, x0: number, x1: number, y0: number, y1: number, z0: number, z1: number, f: Faces = {}) {
  const F = { xn: true, xp: true, yn: true, yp: true, top: true, bot: false, ...f }
  if (F.xn) poly(p, [[x0, y0, z0], [x0, y1, z0], [x0, y1, z1], [x0, y0, z1]], [-1, 0, 0])
  if (F.xp) poly(p, [[x1, y0, z0], [x1, y1, z0], [x1, y1, z1], [x1, y0, z1]], [1, 0, 0])
  if (F.yn) poly(p, [[x0, y0, z0], [x1, y0, z0], [x1, y0, z1], [x0, y0, z1]], [0, -1, 0])
  if (F.yp) poly(p, [[x0, y1, z0], [x1, y1, z0], [x1, y1, z1], [x0, y1, z1]], [0, 1, 0])
  if (F.top) poly(p, [[x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1]], [0, 0, 1])
  if (F.bot) poly(p, [[x0, y0, z0], [x1, y0, z0], [x1, y1, z0], [x0, y1, z0]], [0, 0, -1])
}
/**
 * A box on a side: `s` the side (+1 north-east, -1 south-west), from wall
 * distance d0 to d1. `back: false` drops the face toward the building.
 */
function sbox(p: Part, s: number, x0: number, x1: number, d0: number, d1: number, z0: number, z1: number, f: Faces & { back?: boolean } = {}) {
  const back = f.back ?? true
  const ya = s > 0 ? d0 : -d1, yb = s > 0 ? d1 : -d0
  box(p, Math.min(x0, x1), Math.max(x0, x1), ya, yb, z0, z1, { ...f, yn: s > 0 ? back : true, yp: s > 0 ? true : back })
}

/** Outline of a round-headed opening in (u, z): rectangle and a semicircle. */
function archOutline(u0: number, u1: number, z0: number, zs: number, n = 10): [number, number][] {
  const c = (u0 + u1) / 2, r = (u1 - u0) / 2
  const pts: [number, number][] = [[u0, z0], [u1, z0]]
  for (let i = 0; i <= n; i++) { const t = (Math.PI * i) / n; pts.push([c + r * Math.cos(t), zs + r * Math.sin(t)]) }
  return pts
}
/** A flat shape on a side wall: s = side, d = distance of its plane from the axis. */
function onSide(p: Part, s: number, d: number, pts: [number, number][]) {
  poly(p, pts.map(([u, z]) => [u, s * d, z] as V3), [0, s, 0])
}
/** A flat shape on an end face: e = end (+1 south-east), d = distance of its plane. */
function onEnd(p: Part, e: number, d: number, pts: [number, number][]) {
  poly(p, pts.map(([u, z]) => [e * d, u, z] as V3), [e, 0, 0])
}
/** A closed band swept along a path of sections (4 points each), with end caps. */
function tube(p: Part, secs: V3[][], caps = true) {
  const cen = secs.map((s) => [0, 1, 2].map((k) => (s[0][k] + s[1][k] + s[2][k] + s[3][k]) / 4) as V3)
  for (let k = 0; k < secs.length - 1; k++) {
    const c: V3 = [0, 1, 2].map((i) => (cen[k][i] + cen[k + 1][i]) / 2) as V3
    for (let i = 0; i < 4; i++) {
      const j = (i + 1) % 4
      quadAway(p, secs[k][i], secs[k][j], secs[k + 1][j], secs[k + 1][i], c)
    }
  }
  if (caps) {
    const a = secs[0], b = secs[secs.length - 1]
    poly(p, a, sub(cen[0], cen[1]))
    poly(p, b, sub(cen[cen.length - 1], cen[cen.length - 2]))
  }
}

/** The barrel's section: y and z at parameter t (0 = south-west eave... pi = north-east). */
const barrel = (t: number, off = 0): [number, number] => {
  const y = -W * Math.cos(t), z = ZE + RISE * Math.sin(t)
  const n = norm([0, -Math.cos(t) / W, Math.sin(t) / RISE])
  return [y + n[1] * off, z + n[2] * off]
}
const barrelNormal = (t: number): V3 => norm([0, -Math.cos(t) / W, Math.sin(t) / RISE])
/** Height of the barrel over y. */
const roofZ = (y: number) => ZE + RISE * Math.sqrt(Math.max(0, 1 - (y / W) ** 2))

/**
 * The DB logo: a white panel with the red rounded frame and the red letters,
 * which stand 7 cm off it. `place(u, v, w)` maps the sign to the model: u to
 * the reader's right and v up from the panel's centre, w out of the wall, in
 * metres. `frame` is the red frame's width, `panel` the white panel's size,
 * `d0` the wall it reaches back to and `d1` its face. Proportions from hh
 * oldman's close photo of the Dammtor sign. `fine` adds round corners and
 * the letters' edges; without it the red is flat and cut in few pieces.
 * Also used by hamburg-hauptbahnhof.ts.
 */
export function dbSign(white: Part, red: Part, place: (u: number, v: number, w: number) => V3,
  o: { frame: number; panel: [number, number]; d0: number; d1: number; fine: boolean; edges?: boolean }) {
  const [w, h] = [o.panel[0] / 2, o.panel[1] / 2], O = place(0, 0, 0)
  const dir = (u: number, v: number, d: number) => sub(place(u, v, d), O)
  poly(white, [place(-w, -h, o.d1), place(w, -h, o.d1), place(w, h, o.d1), place(-w, h, o.d1)], dir(0, 0, 1))
  for (const [a, b, out] of [[[-w, -h], [w, -h], [0, -1]], [[w, -h], [w, h], [1, 0]], [[w, h], [-w, h], [0, 1]], [[-w, h], [-w, -h], [-1, 0]]] as [number, number][][])
    if (o.d1 > o.d0) poly(white, [place(a[0], a[1], o.d0), place(b[0], b[1], o.d0), place(b[0], b[1], o.d1), place(a[0], a[1], o.d1)], dir(out[0], out[1], 0))
  const pen = new Pen(), n = o.fine ? 4 : 2, c = o.fine ? 3 : 1
  // the frame's centre line: 1 wide and 0.66 high over all, corners rounded
  const W2 = 0.46, H2 = 0.29, R = 0.085
  pen.moveTo([-W2 + R, -H2])
  for (const [x, y, q] of [[1, -1, -Math.PI / 2], [1, 1, 0], [-1, 1, Math.PI / 2], [-1, -1, Math.PI]]) {
    const cx = x * (W2 - R), cy = y * (H2 - R)
    pen.lineTo([cx + R * Math.cos(q), cy + R * Math.sin(q)]).arc([cx, cy], Math.PI / 2, c)
  }
  const letters = new Pen()
  letters.moveTo([0, 0]).lineTo([0.09, 0]).quadTo([0.22, 0], [0.22, 0.14], n).quadTo([0.22, 0.28], [0.09, 0.28], n).lineTo([0, 0.28]).lineTo([0, 0])
  letters.moveTo([0.37, 0]).lineTo([0.49, 0]).quadTo([0.59, 0], [0.59, 0.075], n).quadTo([0.59, 0.15], [0.49, 0.15], n).lineTo([0.37, 0.15]).lineTo([0.37, 0])
  letters.moveTo([0.37, 0.15]).lineTo([0.48, 0.15]).quadTo([0.57, 0.15], [0.57, 0.215], n).quadTo([0.57, 0.28], [0.48, 0.28], n).lineTo([0.37, 0.28]).lineTo([0.37, 0.15])
  // the letters' stems are heavier than their bowls
  for (const x of [0.02, 0.39]) letters.moveTo([x, -0.037]).lineTo([x, 0.317])
  letters.translate(-0.295, -0.14)
  const all = new Part(), at = (u: number, v: number, d: number) => place(u * o.frame, v * o.frame, o.d1 + d)
  strokes(all, pen.paths, { width: 0.08, depth: 0.07, place: at })
  strokes(all, letters.paths, { width: 0.075, depth: 0.07, place: at })
  flatTo(red, all, o.edges ? null : norm(dir(0, 0, 1)))
}
/** Copy a part's triangles; with `front`, only those that face that way. */
export function flatTo(to: Part, from: Part, front: V3 | null) {
  for (let i = 0; i < from.pos.length; i += 9) {
    if (front && from.nrm[i] * front[0] - from.nrm[i + 2] * front[1] + from.nrm[i + 1] * front[2] < 0.9) continue
    for (let k = i; k < i + 9; k++) { to.pos.push(from.pos[k]); to.nrm.push(from.nrm[k]) }
    for (let k = i / 9 * 6; k < i / 9 * 6 + 6; k++) to.uv.push(from.uv[k])
  }
}

// ===== Build ===================================================================
function build(detail: boolean) {
  const stone = new Part(), roof = new Part(), win = new Part(), glass = new Part(), white = new Part(), red = new Part()
  const iron = roof, ent = win // near the same colour, and the same light: one material each
  const SEG = detail ? 32 : 18
  const ts = Array.from({ length: SEG + 1 }, (_, i) => (Math.PI * i) / SEG)

  // ---- 1. Shed: side walls, barrel roof, end faces -------------------------
  for (const s of [-1, 1]) poly(stone, [[-L, s * W, 0], [L, s * W, 0], [L, s * W, ZE], [-L, s * W, ZE]], [0, s, 0])
  for (let i = 0; i < SEG; i++) {
    const [y0, z0] = barrel(ts[i]), [y1, z1] = barrel(ts[i + 1])
    const n0 = barrelNormal(ts[i]), n1 = barrelNormal(ts[i + 1])
    const a: V3 = [-L, y0, z0], b: V3 = [L, y0, z0], c: V3 = [L, y1, z1], d: V3 = [-L, y1, z1]
    roof.tri(a, b, c, [0, 0], [0, 0], [0, 0], [n0, n0, n1])
    roof.tri(a, c, d, [0, 0], [0, 0], [0, 0], [n0, n1, n1])
  }
  const ZG0 = 9.6, ZG1 = 10.6, ZDECK = 6.0
  const arcPts = (zmin: number): [number, number][] => ts.map((t) => barrel(t)).filter(([, z]) => z >= zmin)
  for (const e of [-1, 1]) {
    onEnd(stone, e, L, [[-W, 0], [W, 0], [W, ZDECK], [-W, ZDECK]])
    onEnd(iron, e, L, [[-W, ZDECK], [W, ZDECK], [W, ZG0], [-W, ZG0]])
    onEnd(glass, e, L, [[-W, ZG0], [W, ZG0], ...arcPts(ZG0 + 0.01).reverse()])
    // girder under the screen
    box(iron, e > 0 ? L : -L - 0.3, e > 0 ? L + 0.3 : -L, -W + 0.2, W - 0.2, ZG0, ZG1)
    // the heavy curved hood round the arch
    const secs: V3[][] = []
    const HS = detail ? 32 : 18
    for (let i = 0; i <= HS; i++) {
      const t = (Math.PI * i) / HS
      const [yo, zo] = barrel(t, 0.35), [yi, zi] = barrel(t, -0.45)
      const xa = e * (L - 0.5), xb = e * (L + 0.7)
      secs.push([[xa, yi, zi], [xb, yi, zi], [xb, yo, zo], [xa, yo, zo]])
    }
    tube(iron, secs)
    // screen bars: bold in the low model, the real lattice rhythm in the detail
    const step = detail ? 2.25 : 4.5
    for (let y = -W + step; y < W - 0.5; y += step) {
      const top = roofZ(Math.abs(y) + 0.2) - 0.15
      box(iron, e > 0 ? L : -L - 0.1, e > 0 ? L + 0.1 : -L, y - (detail ? 0.1 : 0.16), y + (detail ? 0.1 : 0.16), ZG1, top, { top: false })
    }
    if (detail) for (const z of [13.0, 15.6, 18.0, 20.2]) {
      const yw = W * Math.sqrt(Math.max(0, 1 - ((z + 0.4 - ZE) / RISE) ** 2)) - 0.3
      if (yw > 1) box(iron, e > 0 ? L + 0.1 : -L - 0.16, e > 0 ? L + 0.16 : -L - 0.1, -yw, yw, z - 0.1, z + 0.1)
    }
  }

  // ---- lantern along the crown -------------------------------------------
  {
    const { x0, x1, hw, top, cap } = LANT
    const zb = roofZ(hw) - 0.3
    box(glass, x0, x1, -hw, hw, zb, top, { top: false })
    box(roof, x0 - 0.3, x1 + 0.3, -hw - 0.3, hw + 0.3, top, cap, { bot: true })
    if (detail) for (let x = x0 + 4; x < x1 - 1; x += 4)
      for (const s of [-1, 1]) sbox(iron, s, x - 0.12, x + 0.12, hw, hw + 0.1, zb + 0.2, top)
  }

  // ---- 2. Long sides --------------------------------------------------------
  for (const s of [-1, 1]) for (const sx of [-1, 1]) {
    const X = (u: number) => sx * u // mirror along the length
    const xr = (a: number, b: number): [number, number] => [Math.min(X(a), X(b)), Math.max(X(a), X(b))]
    // corner pavilion
    {
      const [a, b] = xr(PAV, L + 0.1)
      sbox(stone, s, a, b, 16.6, W + 0.5, 0, 17.6, { back: false })
      // parapet cornice
      sbox(stone, s, ...xr(PAV - 0.3, L + 0.45), 16.3, W + 0.85, 15.8, 16.4, {})
      const wc = sx * (PAV + L) / 2
      onSide(win, s, W + 0.56, archOutline(wc - 1.2, wc + 1.2, 6.9, 13.0))
      onSide(ent, s, W + 0.56, archOutline(wc - 1.5, wc + 1.5, SILL, 3.1))
      if (detail) {
        // arched surround and a sill
        archBand(stone, s, W + 0.5, wc, 1.2, 1.7, 13.0, 6.9, 0.2)
        sbox(stone, s, wc - 1.6, wc + 1.6, W + 0.5, W + 0.75, 6.6, 6.9)
        sbox(stone, s, ...xr(PAV - 0.2, L + 0.3), W + 0.5, W + 0.7, 5.6, 6.3)
      }
    }
    // the four glazed bays
    {
      const [a, b] = xr(FLK, PAV)
      sbox(stone, s, a, b, W, W + 0.6, 15.7, 16.5, { back: false })
      sbox(stone, s, a, b, W, W + 0.35, 5.6, 6.4, { back: false })
      for (let k = 0; k < 4; k++) {
        const c = sx * (FLK + BAY * (k + 0.5))
        onSide(win, s, W + 0.06, [[c - 3.15, 6.9], [c + 3.15, 6.9], [c + 3.15, 14.9], [c - 3.15, 14.9]])
        onSide(win, s, W + 0.06, archOutline(c - 2.3, c + 2.3, SILL, 3.1))
        if (k > 0) {
          const bx = sx * (FLK + BAY * k)
          sbox(stone, s, bx - 0.5, bx + 0.5, W, W + 0.3, 6.4, 15.7, { back: false })
          if (detail) sbox(stone, s, bx - 0.45, bx + 0.45, W, W + 0.2, 0, 5.6, { back: false })
        }
        if (detail) {
          // glazing bars: two mullions and a transom, the lattice's big lines
          for (const f of [-1, 1]) sbox(iron, s, c + f * 1.05 - 0.09, c + f * 1.05 + 0.09, W + 0.06, W + 0.16, 6.9, 14.9)
          sbox(iron, s, c - 3.15, c + 3.15, W + 0.06, W + 0.16, 11.6, 11.78)
          sbox(stone, s, c - 3.35, c + 3.35, W, W + 0.25, 6.6, 6.9, { back: false })
          archBand(stone, s, W, c, 2.3, 2.7, 3.1, 0, 0.18)
        }
      }
    }
    // flank with its tall arched window
    {
      const [a, b] = xr(RIS.tOut, FLK)
      sbox(stone, s, a, b, 17.0, RIS.front, 0, 17.2, { back: false })
      sbox(stone, s, ...xr(RIS.tOut, FLK + 0.3), RIS.front - 0.4, RIS.front + 0.3, 16.4, 17.0)
      const wc = sx * (RIS.tOut + FLK) / 2
      onSide(win, s, RIS.front + 0.06, archOutline(wc - 1.1, wc + 1.1, 6.9, 12.9))
      onSide(win, s, RIS.front + 0.06, archOutline(wc - 0.8, wc + 0.8, 1.6, 3.6))
      if (detail) {
        archBand(stone, s, RIS.front, wc, 1.1, 1.55, 12.9, 6.9, 0.2)
        sbox(stone, s, a, b, RIS.front, RIS.front + 0.25, 5.6, 6.3)
      }
    }
    // turret
    {
      const [a, b] = xr(RIS.tIn, RIS.tOut)
      const tc = sx * (RIS.tIn + RIS.tOut) / 2
      sbox(stone, s, a, b, 16.8, RIS.tFront, 0, 21.0, { back: false })
      sbox(stone, s, a - 0.25, b + 0.25, 16.55, RIS.tFront + 0.25, 21.0, 21.55, {})
      dome(roof, [tc, s * (16.8 + RIS.tFront) / 2], 21.55, detail)
      if (detail) {
        sbox(stone, s, a - 0.15, b + 0.15, 16.65, RIS.tFront + 0.15, 15.6, 16.2, {})
        sbox(stone, s, a - 0.15, b + 0.15, 16.65, RIS.tFront + 0.15, 5.6, 6.3, {})
        onSide(win, s, RIS.tFront + 0.06, archOutline(tc - 0.6, tc + 0.6, 17.0, 19.6, 6))
      }
    }
  }

  // ---- 3. Frontispieces -----------------------------------------------------
  for (const s of [-1, 1]) {
    // core with its segmental gable
    const gR = (RIS.tIn ** 2 + (GABLE.mid - GABLE.edge) ** 2) / (2 * (GABLE.mid - GABLE.edge))
    const gz = (x: number) => (Math.abs(x) >= RIS.tIn ? GABLE.edge : GABLE.mid - gR + Math.sqrt(gR * gR - x * x))
    const GS = detail ? 16 : 10
    const xs = [-RIS.hw, ...Array.from({ length: GS + 1 }, (_, i) => -RIS.tIn + (2 * RIS.tIn * i) / GS), RIS.hw]
    const outline: [number, number][] = [[RIS.hw, 0], [-RIS.hw, 0], ...xs.map((x) => [x, gz(x)] as [number, number])]
    onSide(stone, s, RIS.front, outline)
    poly(stone, outline.map(([u, z]) => [u, s * RIS.back, z] as V3), [0, -s, 0])
    for (let i = 0; i < xs.length - 1; i++) {
      const a = xs[i], b = xs[i + 1]
      poly(stone, [[a, s * RIS.back, gz(a)], [b, s * RIS.back, gz(b)], [b, s * RIS.front, gz(b)], [a, s * RIS.front, gz(a)]],
        norm([-(gz(b) - gz(a)), 0, b - a]))
    }
    // gable coping following the arc
    {
      const secs: V3[][] = []
      for (let i = 1; i < xs.length - 2; i++) {
        const x = xs[i], z = gz(x)
        secs.push([[x, s * (RIS.front - 0.6), z - 0.35], [x, s * (RIS.front + 0.3), z - 0.35], [x, s * (RIS.front + 0.3), z + 0.3], [x, s * (RIS.front - 0.6), z + 0.3]])
      }
      tube(stone, secs)
    }
    // crest
    sbox(stone, s, -1.2, 1.2, RIS.front - 1.0, RIS.front + 0.35, GABLE.mid - 0.4, 24.2, {})
    sbox(stone, s, -1.45, 1.45, RIS.front - 1.2, RIS.front + 0.55, 24.2, 24.6, {})
    // giant arch window
    const A = archOutline(-ARCH.hw, ARCH.hw, ARCH.z0, ARCH.zs, detail ? 16 : 12)
    onSide(win, s, RIS.front + 0.06, A)
    archBand(stone, s, RIS.front, 0, ARCH.hw, ARCH.hw + 0.75, ARCH.zs, ARCH.zs, 0.3)
    if (detail) {
      for (const u of [-4.1, -2.05, 0, 2.05, 4.1]) {
        const top = ARCH.zs + Math.sqrt(ARCH.hw ** 2 - u * u) - 0.1
        sbox(iron, s, u - 0.09, u + 0.09, RIS.front + 0.06, RIS.front + 0.16, ARCH.z0, top, { top: false })
      }
      for (const z of [ARCH.zs, 10.0]) sbox(iron, s, -ARCH.hw, ARCH.hw, RIS.front + 0.06, RIS.front + 0.16, z - 0.12, z + 0.12)
      sbox(stone, s, -RIS.tIn, RIS.tIn, RIS.front, RIS.front + 0.3, 6.5, 7.2)
    }
    // the station clock on its dark square above the transom, and the DB logo under it
    {
      const CZ = 14.25, r = 0.8, n = detail ? 20 : 8, d = RIS.front
      sbox(iron, s, -1.05, 1.05, d + 0.06, d + 0.3, CZ - 1.05, CZ + 1.05, { back: false, bot: true })
      onSide(white, s, d + 0.37, Array.from({ length: n }, (_, i) => [r * Math.cos((i + 0.5) * 2 * Math.PI / n), CZ + r * Math.sin((i + 0.5) * 2 * Math.PI / n)]))
      if (detail) {
        onSide(iron, s, d + 0.44, [[-0.05, CZ], [0.05, CZ], [0.05, CZ + 0.65], [-0.05, CZ + 0.65]])
        onSide(iron, s, d + 0.44, [[0, CZ - 0.05], [s * -0.45, CZ - 0.05], [s * -0.45, CZ + 0.05], [0, CZ + 0.05]])
      }
      // the reader's right is -x on the north-east front, +x on the south-west one
      dbSign(white, red, (u, v, w) => [-s * u, s * (d + w), 11.73 + v], { frame: 2.2, panel: [2.6, 2.05], d0: 0.06, d1: 0.36, fine: detail, edges: detail })
    }
    // half dome behind the arch
    {
      const n = detail ? 14 : 9, m = detail ? 7 : 5, c: V3 = [0, s * (W - 0.2), DOME.zc]
      const P = (th: number, ps: number): V3 => [c[0] + DOME.r * Math.sin(ps) * Math.cos(th), c[1] - s * DOME.r * Math.cos(ps), c[2] + DOME.r * Math.sin(ps) * Math.sin(th)]
      for (let i = 0; i < n; i++) for (let j = 0; j < m; j++) {
        const t0 = (Math.PI * i) / n, t1 = (Math.PI * (i + 1)) / n, p0 = (Math.PI / 2) * j / m, p1 = (Math.PI / 2) * (j + 1) / m
        if (j === 0) poly(roof, [P(t0, p1), P(t1, p1), P(t0, 0)], sub(P((t0 + t1) / 2, p1 / 2), c))
        else quadAway(roof, P(t0, p0), P(t1, p0), P(t1, p1), P(t0, p1), c)
      }
    }
    // entrances and the twin canopies
    for (const f of [-1, 1]) {
      const x0 = f * 0.9, x1 = f * 6.3
      onSide(ent, s, RIS.front + 0.06, [[Math.min(x0, x1), SILL], [Math.max(x0, x1), SILL], [Math.max(x0, x1), 4.0], [Math.min(x0, x1), 4.0]])
      canopy(glass, iron, s, f * 3.6, 4.2, detail)
      if (detail) {
        for (const u of [1.8, 2.7, 3.6, 4.5, 5.4]) sbox(iron, s, f * u - 0.06, f * u + 0.06, RIS.front + 0.06, RIS.front + 0.14, SILL, 4.0)
        sbox(iron, s, Math.min(x0, x1), Math.max(x0, x1), RIS.front + 0.06, RIS.front + 0.14, 2.6, 2.75)
      }
    }
    if (detail) {
      // string course and the pier under the canopies
      sbox(stone, s, -0.6, 0.6, RIS.front, RIS.front + 0.3, 0, 5.6)
      sbox(stone, s, -RIS.hw, RIS.hw, RIS.front, RIS.front + 0.25, 5.6, 6.3)
    }
  }

    // Everything above the ground stands LIFT higher; what starts at the ground is drawn out to it.
  for (const p of [stone, roof, win, glass, white, red])
    for (let k = 1; k < p.pos.length; k += 3) if (p.pos[k] > 1e-6) p.pos[k] += LIFT
  return { stone, roof, win, glass, white, red }

  // ---- local builders ------------------------------------------------------
  /** A semicircular stone band round an opening, proud by `t`. */
  function archBand(p: Part, s: number, d: number, cx: number, r0: number, r1: number, zs: number, zfoot: number, t: number) {
    const n = detail ? 12 : 8
    const secs: V3[][] = []
    for (let i = 0; i <= n; i++) {
      const a = (Math.PI * i) / n, cs = Math.cos(a), sn = Math.sin(a)
      secs.push([[cx + r0 * cs, s * d, zs + r0 * sn], [cx + r1 * cs, s * d, zs + r1 * sn], [cx + r1 * cs, s * (d + t), zs + r1 * sn], [cx + r0 * cs, s * (d + t), zs + r0 * sn]])
    }
    tube(p, secs)
    if (zfoot < zs - 0.05) for (const f of [-1, 1]) {
      const a = cx + f * r0, b = cx + f * r1
      sbox(p, s, Math.min(a, b), Math.max(a, b), d, d + t, zfoot, zs, { top: false })
    }
  }
  /** A bell dome on a turret, centre (x, y), from z. */
  function dome(p: Part, c: [number, number], z: number, detail: boolean) {
    const prof: [number, number][] = [[2.0, 0], [2.08, 0.5], [1.95, 1.1], [1.55, 1.75], [0.95, 2.2], [0.35, 2.45], [0.3, 2.8], [0.12, 3.4], [0, 3.55]]
    const n = detail ? 16 : 10, base: V3 = [c[0], c[1], z - 1]
    for (let i = 0; i < n; i++) {
      const a0 = (2 * Math.PI * i) / n, a1 = (2 * Math.PI * (i + 1)) / n
      for (let k = 0; k < prof.length - 1; k++) {
        const [r0, h0] = prof[k], [r1, h1] = prof[k + 1]
        const P = (r: number, h: number, a: number): V3 => [c[0] + r * Math.cos(a), c[1] + r * Math.sin(a), z + h]
        if (r1 === 0) poly(p, [P(r0, h0, a0), P(r0, h0, a1), P(0, h1, 0)], sub(P(r0, (h0 + h1) / 2, (a0 + a1) / 2), base))
        else quadAway(p, P(r0, h0, a0), P(r0, h0, a1), P(r1, h1, a1), P(r1, h1, a0), base)
      }
    }
  }
  /** One curved glass entrance canopy: arched across its width, 3.4 m deep. */
  function canopy(top: Part, frame: Part, s: number, cx: number, z: number, detail: boolean) {
    const hw = 3.0, rise = 0.8, th = 0.22, n = detail ? 12 : 8, d0 = RIS.front, d1 = RIS.front + 3.4
    const R = (hw * hw + rise * rise) / (2 * rise)
    const pt = (u: number, off: number): [number, number] => [cx + u, z + rise - R + Math.sqrt(R * R - u * u) + off]
    const us = Array.from({ length: n + 1 }, (_, i) => -hw + (2 * hw * i) / n)
    const Y = (d: number) => s * d
    for (let i = 0; i < n; i++) {
      const [xa, za] = pt(us[i], 0), [xb, zb] = pt(us[i + 1], 0)
      const [xc, zc] = pt(us[i], -th), [xd, zd] = pt(us[i + 1], -th)
      poly(top, [[xa, Y(d0), za], [xb, Y(d0), zb], [xb, Y(d1), zb], [xa, Y(d1), za]], [-(zb - za), 0, xb - xa])
      poly(frame, [[xc, Y(d0), zc], [xd, Y(d0), zd], [xd, Y(d1), zd], [xc, Y(d1), zc]], [zd - zc, 0, -(xd - xc)])
      poly(frame, [[xa, Y(d1), za], [xb, Y(d1), zb], [xd, Y(d1), zd], [xc, Y(d1), zc]], [0, s, 0])
    }
    for (const u of [-hw, hw]) {
      const [xa, za] = pt(u, 0), [xc, zc] = pt(u, -th)
      poly(frame, [[xa, Y(d0), za], [xa, Y(d1), za], [xc, Y(d1), zc], [xc, Y(d0), zc]], [Math.sign(u), 0, 0])
    }
    if (detail) for (const u of [-hw + 0.1, 0, hw - 0.1]) {
      const [x, zt] = pt(u, -th)
      sbox(frame, s, x - 0.09, x + 0.09, d0, d1 - 0.1, zt - 0.25, zt, { yn: true, yp: true })
    }
    // brackets down to the wall
    for (const u of [-hw + 0.3, hw - 0.3]) {
      const [x, zt] = pt(u, -th)
      sbox(frame, s, x - 0.12, x + 0.12, d0, d0 + 0.9, zt - 1.4, zt, { bot: true })
    }
  }
}

// ===== Materials and output ====================================================
/** Soft floodlight on the sandstone fronts, stronger on the frontispieces. */
const flood = (q: V3, n: V3) => {
  const p: V3 = [q[0], q[1], q[2] - LIFT]
  if (n[2] > 0.7) return 0.05
  if (Math.abs(p[0]) <= 16 && Math.abs(p[1]) > 17) return p[2] < 25 ? 0.4 : 0
  return p[2] < 18 ? 0.15 : 0
}
if (import.meta.main) {
  for (const detail of [false, true]) {
    const m = build(detail)
    const parts: { part: Part; material: MaterialSpec }[] = [
      { part: m.stone, material: { ...finish('dammtor-sandstone', 0xd6c3a2), floodlight: flood } },
      { part: m.roof, material: { ...finish('dammtor-roof', 0x5f5752) } },
      { part: m.win, material: { ...PALETTE.window } },
      { part: m.glass, material: { ...PALETTE.glass, color: 0x8ea6b6 } },
      { part: m.white, material: finish('neon-white', 0xf6f4ee) },
      { part: m.red, material: finish('neon-db-red', 0xd9232e) },
    ]
    const name = detail ? 'hamburg-dammtor.detail' : 'hamburg-dammtor'
    const tris = parts.reduce((k, p) => k + p.part.triangles, 0)
    const glb = writeGlb('hamburg-dammtor', parts, { license: 'CC0-1.0', frame: 'Y up, -Z north, +X east, metres; origin at the ground anchor' })
    if (tris > (detail ? 40000 : 6500) || glb.length > (detail ? 1536 : 250) * 1024) throw new Error(`${name}: over budget (${tris} triangles, ${glb.length} bytes)`)
    await Bun.write(new URL(`../models/${name}.glb`, import.meta.url), glb)
    console.log(`${name}: ${tris} triangles, ${(glb.length / 1024).toFixed(0)} KB; ` + parts.map((p) => `${p.material.name} ${p.part.triangles}`).join(', '))
  }
}
