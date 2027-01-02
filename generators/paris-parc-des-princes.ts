/**
 * Parc des Princes, Paris 16e (Roger Taillibert, 1968-72): procedural,
 * CC0-1.0, no textures. bun generators/paris-parc-des-princes.ts
 *
 * Map frame: x across the stadium, y along its long axis (model +y is
 * compass 36.3, towards the Auteuil end; -y is the Boulogne end), z up,
 * metres, BEARING 36.3. Anchor: the area centroid of the OSM outline,
 * relation/152838, lng 2.2530715, lat 48.8414341. z = 0 is the pitch. The
 * street outside stands G = 3.2 m above it: the map's Mapterhorn grid over
 * the site reads the bowl 3.1-3.5 m under the street round it, so
 * `elevation` stays 0 and the map's lowest ground under the footprint is the
 * pitch itself. The pitch and the ground are the map's and are not drawn.
 *
 * What makes it the Parc des Princes, and how each is drawn
 * - The fifty raw-concrete ribs (portiques en porte-à-faux) standing round
 *   the whole oval: thin blades rising from the street, their outer edge
 *   leaning outward as it climbs to a sharp tip, their top edge falling
 *   steeply inward to the roof and running on over it as a pale beam to the
 *   roof's inner edge (gv16, ch1, jb, boul).
 * - The convex concrete shells bulging out between the ribs in the upper
 *   band, rounded over at the top into the roof (jb, gv16, boul).
 * - The open band under the shells, where the raking underside of the
 *   upper tier shows, over a two-storey glazed concourse (boul, gv16).
 * - The grey roof ring covering every seat, with its lights along the inner
 *   edge and a blue board round the opening; two tiers of blue seats with a
 *   red Eiffel Tower laid in the seats of three stands (t5346, t5375).
 *
 * Evidence
 * - OSM (ODbL): relation/152838 (building=stadium, architect Roger
 *   Taillibert, height=48, start_date 1972), outer way/87946639 and inner
 *   way/35470731; the grounds way/53559935 (leisure=stadium, wikidata
 *   Q193431). In this frame the outer way is a superellipse, semi-axes
 *   88.2 x 118.4 m, exponent 2.1, centred on the anchor (0.4 m rms); the
 *   inner way (the roof's opening) is about 50 x 82 m, exponent 3, with a
 *   small notch on the -x side that is not drawn.
 * - Published (fr.wikipedia "Parc des Princes"): an ellipse 251.5 x 191 m
 *   (taken here as the ribs' tips, 7 m out from the OSM wall line at the
 *   top), carried on cantilevered portiques in thirteen different models;
 *   164 m between the Auteuil and Boulogne stands; the first stadium in
 *   Europe with its lighting built into the roof.
 * - Mapterhorn terrain (tools/terrain.ts grid): the pitch 3.1-3.5 m below
 *   the street.
 * - Photos, each as evidence:
 *   gv16 "Parc des Princes @ Paris 16 (32835075813).jpg", Guilhem Vellut,
 *     CC BY 2.0 (three ribs end on: the leaning outer edge, the steep top,
 *     the shells, the open band and its struts)
 *     https://commons.wikimedia.org/wiki/File:Parc_des_Princes_@_Paris_16_(32835075813).jpg
 *   ch1 "Avenue Parc Princes - Paris XVI (FR75) - 2021-08-11 - 1.jpg",
 *     Chabe01, CC BY-SA 4.0 (the long side in perspective: the rib row, the
 *     taller ribs mid-side)
 *     https://commons.wikimedia.org/wiki/File:Avenue_Parc_Princes_-_Paris_XVI_(FR75)_-_2021-08-11_-_1.jpg
 *   jb "Paris Stade Jean-Bouin.jpg", Arne Müseler, CC BY-SA 3.0 de (from
 *     above: the corner of the stadium, the shells' rounded tops, the pale
 *     beams over the grey roof)
 *     https://commons.wikimedia.org/wiki/File:Paris_Stade_Jean-Bouin.jpg
 *   gvb "Parc des Princes @ Ballon de Paris @ Parc André Citroën @ Paris
 *     (28822113445).jpg", Guilhem Vellut, CC BY 2.0 (from far off: the
 *     low, long silhouette above the roofs)
 *     https://commons.wikimedia.org/wiki/File:Parc_des_Princes_@_Ballon_de_Paris_@_Parc_Andr%C3%A9_Citro%C3%ABn_@_Paris_(28822113445).jpg
 *   vd1 "Paris Parc des Princes 1.jpg", Валерий Дед, CC BY 3.0 (the bowl:
 *     the tiers, the seat colours, the roof's edge and lights)
 *     https://commons.wikimedia.org/wiki/File:Paris_Parc_des_Princes_1.jpg
 *   kil "Parc des princes - Ligue 1.jpg", Kilyac, CC BY-SA 4.0 (the bowl at
 *     night, the lit roof edge)
 *     https://commons.wikimedia.org/wiki/File:Parc_des_princes_-_Ligue_1.jpg
 *   boul "La tribune Boulogne du Parc des Princes vue de l'extérieur",
 *     psgmag.net, CC BY 2.0 (the Boulogne end at night: floodlit ribs, the
 *     lit soffit and concourse) https://www.flickr.com/photos/10671903@N00/3019232349
 *   peri "Parc des Princes et Périph'", psgmag.net, CC BY 2.0 (the east
 *     side over the périphérique at night)
 *     https://www.flickr.com/photos/10671903@N00/3255424514
 * - Estimated (from the photos, scaled by the rib pitch of about 14 m): the
 *   rib tips 36 m above the street at the ends and 40 m mid-side; the
 *   shells from 18.5 to 29.5 m; the open band from 8 to 18.5 m; the concourse
 *   two storeys to 8 m; the roof 1.5 m thick, falling 3 m to its inner
 *   edge; the tiers' sections; the ribs 2.6 m thick.
 * - Look-only references: the IGN orthophotos on Commons (Licence Ouverte,
 *   tagged look-only by tools/photos.py) were not used.
 * - Doubts: OSM's height=48 is higher than the photos suggest for any rib
 *   (about 41 m over the pitch here); the thirteen rib models are drawn as
 *   one form scaled in height; the ribs are spaced evenly; the struts in
 *   the open band, the scoreboards, the banners and the entrance kiosks
 *   are left out of the low model.
 *
 * Changed in the low model with the detail (outline, ribs, roof, eave and
 * tiers stay as they were)
 * - Seats. They were red below and blue above, after vd1 (2010). t5346 and
 *   t5375 (9 August 2022, empty bowl) show both tiers blue, a red and white
 *   band along the upper tier's front, and a red Eiffel Tower with white
 *   stepped edges up both tiers of the Paris, Auteuil and Boulogne stands.
 *   The low draws the band and the three towers in plain red.
 * - The roof's edge. A board about 3 m high runs all round the opening:
 *   red in February 2018 (pel18), blue in August 2022 (t5346), May 2026
 *   (fin26, vue26) and October 2026 (bar01, bar10). Drawn blue; no words in
 *   the low.
 *
 * The stands' names. fr.wikipedia lists them clockwise: Auteuil (left of the
 * television cameras), Paris (opposite them), Boulogne (right), Borelli (the
 * cameras' side). FIERS DE NOS COULEURS hangs over VIRAGE AUTEUIL (vis10) and
 * on the north-east end from the air (jb); so Paris is +x and Borelli -x.
 * Which photo shows which stand's seats:
 *   Paris: t5346 (frontal), t5375. Auteuil: t5346 (left), t5375, jb.
 *   Boulogne: t5346 (right), t5375. Borelli: snook
 *   (nearly the whole stand, empty), t5381, t5346: no tower. Red then white
 *   rows along the pitch, grey seats behind them mid-side, wide red and
 *   white bands on the upper tier towards both corners, plain dark blue
 *   between them.
 *
 * The detail model (<id>.detail.glb, from zoom 16)
 * - Seats in rows (22 for about 60 real ones), the towers read off t5375 and
 *   t5346 by their height in the tier; aisles, stair openings, the gangway
 *   half way up each tier, the opening through the Paris stand, the glazed
 *   gallery and the display band (left blank: its text changes), two screens
 *   on the corners (t5375).
 * - The board's words, each where the photos show it. From the pitch,
 *   clockwise: FIERS DE NOS COULEURS over Auteuil (jb, vis10, t5375), PARIS
 *   SAINT-GERMAIN, ICI C'EST PARIS over Paris (t5346), PARIS SAINT-GERMAIN,
 *   PARIS EST MAGIQUE over Boulogne (t5375), PARIS SAINT-GERMAIN, ICI C'EST
 *   PARIS over Borelli (vis02, snook), PARIS SAINT-GERMAIN; between them the
 *   club's crest, reduced to a disc and a tower, in white-red-white stripes.
 *   Letter shapes are drawn by eye; their proportions are off t5346.
 * - Floodlights on a frame under the board, loudspeakers, a deep beam under
 *   the roof at every rib, slats between the beams and a plain ring at the
 *   opening (vis02, vis10, bar01); six flagpoles (t5346).
 * - Outside: the shells' curve, the upper tier's stepped underside with one
 *   raking strut a bay, two pale parapets with glazing between them and
 *   doors below (gv16).
 * - Left out: sponsors' names on the stair openings and pennants, the blue
 *   banners between the ribs (ch1: changing adverts), event dressing, the
 *   pitch surround and dugouts, the forecourt's kiosks, and the
 *   peripherique's tunnel under the stadium (it lies under the map's ground).
 * - Estimated: heights of the gangways, size and number of openings, floodlight
 *   count, the doors. How far
 *   the Borelli bands reach is judged from snook, to about one bay.
 * - Photos added, all on Commons:
 *   t5346, t5375, t5381 "Paris - PSG - IMG 5346 (52315513814).jpg", "... 5375
 *     (52315527565).jpg", "... 5381 (52315078451).jpg", John Martinez Pavliga, CC BY 2.0
 *   vis02, vis10 "Parc des Princes depuis le parcage visiteurs 02.jpg", "10",
 *     4 January 2026; bar01, bar10 "PSG Barca Parc des princes 01.jpg",
 *     "10", 20 October 2026, Zakarie Faibis, CC BY-SA 4.0
 *   fin26 "Finale de la ligue des champions 2025-2026 au parc des
 *     princes.jpg", Terre Intègre, CC0; vue26 "Vue 16e Arrondissement -
 *     Paris XVI (FR75) - 2026-05-30 - 3.jpg", Chabe01, CC BY-SA 4.0
 *   pel18 "Entretien de la pelouse du Parc des Princes.jpg", Like tears in
 *     rain, CC BY-SA 4.0; snook "Snookball au Parc des Princes.jpg",
 *     Abderrrsnkl, CC BY-SA 4.0, May 2022
 *
 * Night: the ribs and the soffit are floodlit (`_FLOODLIGHT`), the shells
 * barely; the concourse and the box ring glow (`window`), and lamps run round
 * the roof's inner edge (`lamp`).
 */
import { Part, type V3 } from './mesh'
import { writeModel } from './london-buckingham-palace'
import { polyTris } from './berlin-oberbaum-bridge'
import { strokes } from './lettering'

export const ID = 'paris-parc-des-princes'
export const BEARING = 36.3

type XY = [number, number]
const TAU = Math.PI * 2

// Rings (see header): the outer wall line, the roof's opening, the pitch's edge.
type Ring = { a: number; b: number; n: number }
const OUTER: Ring = { a: 88.2, b: 118.4, n: 2.1 }
const INNER: Ring = { a: 50, b: 82, n: 3.0 }
const FRONT: Ring = { a: 42, b: 61, n: 3.0 }
const G = 3.2 // the street above the pitch
const RIBS = 50
const N = RIBS * 2 // samples round the oval: ribs at even indices, mid-bays at odd ones

const ringPt = (r: Ring, t: number): XY => {
  const c = Math.cos(t), s = Math.sin(t), e = 2 / r.n
  return [r.a * Math.sign(c) * Math.abs(c) ** e, r.b * Math.sign(s) * Math.abs(s) ** e]
}
/** The outward normal of the outer ring at t. */
const outerNormal = (t: number): XY => {
  const [x, y] = ringPt(OUTER, t), n = OUTER.n
  const gx = (Math.sign(x) * Math.abs(x / OUTER.a) ** (n - 1)) / OUTER.a
  const gy = (Math.sign(y) * Math.abs(y / OUTER.b) ** (n - 1)) / OUTER.b
  const l = Math.hypot(gx, gy) || 1
  return [gx / l, gy / l]
}

// Sample parameters spaced evenly along the outer ring's length.
const T: number[] = (() => {
  const M = 8000, cum = [0], ts: number[] = []
  let prev = ringPt(OUTER, 0)
  for (let k = 1; k <= M; k++) {
    const p = ringPt(OUTER, (TAU * k) / M)
    cum.push(cum[k - 1] + Math.hypot(p[0] - prev[0], p[1] - prev[1]))
    prev = p
  }
  // Start half a bay off the long axis so the axis falls between two ribs.
  for (let i = 0; i < N; i++) {
    const s = (cum[M] * (i + 1)) / N
    let j = cum.findIndex((v) => v >= s)
    if (j < 1) j = 1
    const f = (s - cum[j - 1]) / (cum[j] - cum[j - 1] || 1)
    ts.push((TAU * (j - 1 + f)) / M)
  }
  return ts
})()

const lerp2 = (p: XY, q: XY, f: number): XY => [p[0] + (q[0] - p[0]) * f, p[1] + (q[1] - p[1]) * f]
/** Roof and exterior points: between the roof's opening (s = 0) and the wall line (s = 1), then o metres out along the wall's normal. */
const P = (i: number, s: number, o: number, z: number): V3 => {
  const t = T[((i % N) + N) % N]
  const q = lerp2(ringPt(INNER, t), ringPt(OUTER, t), s), nn = outerNormal(t)
  return [q[0] + nn[0] * o, q[1] + nn[1] * o, z]
}
/** Stand points: between the pitch's edge (f = 0) and the wall line (f = 1). */
const S = (i: number, f: number, z: number): V3 => {
  const t = T[((i % N) + N) % N]
  const q = lerp2(ringPt(FRONT, t), ringPt(OUTER, t), f)
  return [q[0], q[1], z]
}

const subv = (a: V3, b: V3): V3 => [a[0] - b[0], a[1] - b[1], a[2] - b[2]]
const crs = (a: V3, b: V3): V3 => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]]
const dot = (a: V3, b: V3) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2]
const unit = (a: V3): V3 => { const l = Math.hypot(...a) || 1; return [a[0] / l, a[1] / l, a[2] / l] }

/** A flat triangle facing the side of `hint`, with its true normal. */
function tri(p: Part, a: V3, b: V3, c: V3, hint: V3) {
  let n = unit(crs(subv(b, a), subv(c, a)))
  if (dot(n, hint) < 0) n = [-n[0], -n[1], -n[2]]
  p.tri(a, b, c, undefined, undefined, undefined, [n, n, n])
}
function quad(p: Part, a: V3, b: V3, c: V3, d: V3, hint: V3) {
  tri(p, a, b, c, hint)
  tri(p, a, c, d, hint)
}

/** The horizontal outward direction at sample i, for hints. */
const outAt = (i: number): V3 => { const nn = outerNormal(T[((i % N) + N) % N]); return [nn[0], nn[1], 0] }
const UP: V3 = [0, 0, 1], DOWN: V3 = [0, 0, -1]
const mix = (a: V3, b: V3, k: number): V3 => [a[0] + b[0] * k, a[1] + b[1] * k, a[2] + b[2] * k]

/** A band swept all the way round between two section points given as functions of the sample index. */
function band(p: Part, A: (i: number) => V3, B: (i: number) => V3, hint: (i: number) => V3) {
  // Smooth round the ring, so neighbouring quads share their corners.
  const nrm = (i: number): V3 => {
    const M = (j: number): V3 => { const a = A(j), b = B(j); return [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2] }
    let n = unit(crs(subv(M(i + 2), M(i - 2)), subv(B(i), A(i))))
    if (dot(n, hint(i)) < 0) n = [-n[0], -n[1], -n[2]]
    return n
  }
  // One quad per bay, rib to rib: the ribs cover the corners.
  for (let i = 0; i < N; i += 2) {
    const n0 = nrm(i), n1 = nrm(i + 2)
    smoothQuad(p, [A(i), A(i + 2), B(i + 2), B(i)], [n0, n1, n1, n0])
  }
}
/** A quad with per-corner normals; Part.tri winds it to agree with them. */
function smoothQuad(p: Part, q: V3[], n: V3[]) {
  p.tri(q[0], q[1], q[2], undefined, undefined, undefined, [n[0], n[1], n[2]])
  p.tri(q[0], q[2], q[3], undefined, undefined, undefined, [n[0], n[2], n[3]])
}

type Mats = { concrete: Part; roof: Part; blue: Part; red: Part; win: Part; lamp: Part }

// Heights (above the pitch).
const Z_CONC = G + 8 // the concourse's top, the open band's foot
const Z_SHELL0 = G + 18.5 // the shells' foot
const Z_ROOF_OUT = G + 29.5 // the roof's top at the wall line
const Z_ROOF_IN = G + 26.5 // the roof's top at its inner edge
const ROOF_T = 1.5
const roofTop = (s: number) => Z_ROOF_IN + (Z_ROOF_OUT - Z_ROOF_IN) * s
/** The rib tip's height at sample i: 36 m over the street at the ends, 40 m mid-side. */
const ribTip = (i: number) => {
  const [x] = ringPt(OUTER, T[i])
  return G + 36 + 4 * (x / OUTER.a) ** 2
}

function bowl(m: Mats) {
  const inw = (i: number): V3 => { const o = outAt(i); return [-o[0], -o[1], 0] }
  // Stands: the pitch wall, the lower tier, the box ring, the upper tier, the back wall.
  band(m.concrete, (i) => S(i, 0, 0), (i) => S(i, 0, 1.7), inw)
  band(m.blue, (i) => S(i, 0, 1.7), (i) => S(i, 0.33, 12), (i) => mix(UP, inw(i), 0.6))
  band(m.concrete, (i) => S(i, 0.33, 12), (i) => S(i, 0.33, 12.6), inw)
  band(m.win, (i) => S(i, 0.33, 12.6), (i) => S(i, 0.33, 15.0), inw)
  band(m.concrete, (i) => S(i, 0.33, 15.0), (i) => S(i, 0.37, 15.5), (i) => mix(UP, inw(i), 0.5))
  band(m.red, (i) => S(i, 0.37, 15.5), (i) => S(i, 0.42, 16.75), (i) => mix(UP, inw(i), 0.6))
  band(m.blue, (i) => S(i, 0.42, 16.75), (i) => S(i, 0.93, 29.5), (i) => mix(UP, inw(i), 0.6))
  band(m.concrete, (i) => S(i, 0.93, 29.5), (i) => S(i, 0.93, G + 28.1), inw)
  // The roof: top, inner edge, underside.
  const zIn = Z_ROOF_IN, oEdge = -3
  band(m.roof, (i) => P(i, 0, 0, zIn), (i) => P(i, 1, oEdge, Z_ROOF_OUT), () => UP)
  band(m.roof, (i) => P(i, 0, 0, zIn), (i) => P(i, 0, 0, zIn - 1.0), inw)
  band(m.roof, (i) => P(i, 0, 0, zIn - 1.0), (i) => P(i, 1, oEdge, Z_ROOF_OUT - ROOF_T), () => DOWN)
  // Outside: the concourse wall, its top ledge, the upper tier's raking underside.
  band(m.concrete, (i) => P(i, 1, -4, 0), (i) => P(i, 1, -4, Z_CONC), outAt)
  band(m.roof, (i) => P(i, 1, -4, Z_CONC), (i) => P(i, 1, -12, Z_CONC), () => UP)
  band(m.roof, (i) => P(i, 1, -12, Z_CONC), (i) => P(i, 1, -2, Z_SHELL0), (i) => mix(DOWN, outAt(i), 1))
  // Concourse glazing: one panel per bay over both storeys.
  for (let k = 0; k < RIBS; k++) {
    const i0 = 2 * k, i1 = 2 * k + 2
    // Inset from the ribs (1.8 m thick) along the wall.
    const at = (f: number, z: number): V3 => {
      const a = P(i0, 1, -3.94, z), b = P(i1, 1, -3.94, z)
      return [a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f, z]
    }
    for (const [z0, z1] of [[G + 0.6, G + 7.2]]) quad(m.win, at(0.14, z0), at(0.86, z0), at(0.86, z1), at(0.14, z1), outAt(i0 + 1))
  }
}

/**
 * The shells between the ribs: a section rising from the open band's top,
 * bulging out and rounding over into the roof's outer edge; each bay also
 * bulges out in plan between its two ribs.
 */
function shells(m: Mats) {
  // Section: (o out from the wall line, z).
  const sec: XY[] = [[-2, Z_SHELL0], [-0.7, G + 22], [-0.4, G + 26], [-1.4, G + 28.7], [-3, Z_ROOF_OUT]]
  const bulge = [0, 1, 0] // plan bulge across the bay, times 1.6 m at mid-bay
  for (let k = 0; k < RIBS; k++) {
    const iA = 2 * k, iM = 2 * k + 1, iB = 2 * k + 2
    const pt = (u: number, j: number): V3 => {
      const [o, z] = sec[j]
      const lift = j === 0 || j === sec.length - 1 ? 0 : 1.6 * bulge[u]
      const ii = [iA, iM, iB][u]
      return P(ii, 1, o + lift, z)
    }
    const h = outAt(iM)
    // Smooth normals from the grid's central differences.
    const nr = (u: number, j: number): V3 => {
      const du = subv(pt(Math.min(2, u + 1), j), pt(Math.max(0, u - 1), j))
      const dz = subv(pt(u, Math.min(sec.length - 1, j + 1)), pt(u, Math.max(0, j - 1)))
      let n = unit(crs(du, dz))
      if (dot(n, mix(h, UP, 0.3)) < 0) n = [-n[0], -n[1], -n[2]]
      return n
    }
    for (let u = 0; u < 2; u++) for (let j = 0; j < sec.length - 1; j++) {
      smoothQuad(m.concrete, [pt(u, j), pt(u + 1, j), pt(u + 1, j + 1), pt(u, j + 1)], [nr(u, j), nr(u + 1, j), nr(u + 1, j + 1), nr(u, j + 1)])
    }
  }
}

/** The distance along -normal from the outer wall at sample i to the roof's opening. */
function depthToInner(i: number) {
  const t = T[i], [x0, y0] = ringPt(OUTER, t), [nx, ny] = outerNormal(t)
  const inside = (d: number) => {
    const x = x0 - nx * d, y = y0 - ny * d
    return Math.abs(x / INNER.a) ** INNER.n + Math.abs(y / INNER.b) ** INNER.n < 1
  }
  let lo = 0, hi = 80
  for (let k = 0; k < 40; k++) { const md = (lo + hi) / 2; if (inside(md)) hi = md; else lo = md }
  return lo
}

/** The ribs: a blade in the plane of the wall's normal, plus its beam over the roof. */
function ribs(m: Mats) {
  const TH = 2.6
  for (let k = 0; k < RIBS; k++) {
    const i = 2 * k
    const t = T[i], [x0, y0] = ringPt(OUTER, t), [nx, ny] = outerNormal(t)
    const tg: XY = [-ny, nx]
    const tip = ribTip(i), dIn = depthToInner(i)
    const zTopIn = Z_ROOF_IN + 0.7
    // The profile (o, z): outer edge leaning out to the tip, the top falling
    // inward to the roof, the beam over the roof to its inner edge.
    const prof: XY[] = [
      [-4, 0], [2.0, 0], [2.0, G + 5], [3.2, G + 13], [4.6, G + 21], [5.9, G + 28.5], [7.0, tip],
      [-3.0, Z_ROOF_OUT + 1.3], [-dIn * 0.5, roofTop(0.5) + 1.0], [-dIn, zTopIn], [-dIn, Z_ROOF_IN - 0.2],
      [-4, Z_ROOF_OUT - 2],
    ]
    const at = (o: number, z: number, w: number): V3 => [x0 + nx * o + tg[0] * w, y0 + ny * o + tg[1] * w, z]
    const sideL: V3 = [tg[0], tg[1], 0], sideR: V3 = [-tg[0], -tg[1], 0]
    // The beam over the roof is narrower than the blade.
    const halfW = (o: number) => (o < -4.5 ? 0.6 : TH / 2)
    for (const [a, b, c] of polyTris(prof)) {
      for (const sgn of [1, -1]) {
        const A = at(a[0], a[1], sgn * halfW(a[0])), B = at(b[0], b[1], sgn * halfW(b[0])), C = at(c[0], c[1], sgn * halfW(c[0]))
        tri(m.concrete, A, B, C, sgn > 0 ? sideL : sideR)
      }
    }
    // Edges round the profile; ccw is +1 if the profile runs counter-clockwise in (o, z).
    const ccw = prof.reduce((a, r, e) => { const q = prof[(e + 1) % prof.length]; return a + r[0] * q[1] - q[0] * r[1] }, 0) > 0 ? 1 : -1
    for (let e = 0; e < prof.length; e++) {
      const p = prof[e], q = prof[(e + 1) % prof.length]
      const hp = halfW(p[0]), hq = halfW(q[0])
      // Outward from the polygon in (o, z), from its winding (the profile is not convex).
      const eo = ccw * (q[1] - p[1]), ez = -ccw * (q[0] - p[0])
      const hint: V3 = [nx * eo, ny * eo, ez]
      quad(m.concrete, at(p[0], p[1], -hp), at(q[0], q[1], -hq), at(q[0], q[1], hq), at(p[0], p[1], hp), hint)
    }
  }
}

/** The roof lights: one bead per bay under the inner edge. */
function lamps(m: Mats) {
  for (let k = 0; k < RIBS; k++) {
    const c = P(2 * k + 1, 0.02, 0, Z_ROOF_IN - 1.3)
    const r = 0.8
    const v: V3[] = [0, 1, 2].map((j) => [c[0] + r * Math.cos((j * TAU) / 3), c[1] + r * Math.sin((j * TAU) / 3), c[2]] as V3)
    const top: V3 = [c[0], c[1], c[2] + r], bot: V3 = [c[0], c[1], c[2] - r]
    const nn = (q: V3) => unit(subv(q, c))
    for (let j = 0; j < 3; j++) {
      const a = v[j], b = v[(j + 1) % 3]
      m.lamp.tri(a, b, top, undefined, undefined, undefined, [nn(a), nn(b), nn(top)])
      m.lamp.tri(b, a, bot, undefined, undefined, undefined, [nn(b), nn(a), nn(bot)])
    }
  }
}

export function build(): Mats {
  const m: Mats = { concrete: new Part(), roof: new Part(), blue: new Part(), red: new Part(), win: new Part(), lamp: new Part() }
  bowl(m)
  lowTowers(m)
  board(m.blue, m.roof, 2)
  shells(m)
  ribs(m)
  lamps(m)
  weld(m.blue)
  return m
}

// ------------------------------------------------------------ the seats' Eiffel Towers
/** The stands' middles as samples round the oval: Paris +x, Auteuil +y, Borelli -x, Boulogne -y. */
const PARIS = 99, AUTEUIL = 24, BORELLI = 49, BOULOGNE = 74
type Tab = [number, number][]
const tab = (q: Tab, v: number) => {
  if (v <= q[0][0]) return q[0][1]
  for (let k = 1; k < q.length; k++) if (v <= q[k][0]) return q[k - 1][1] + ((q[k][1] - q[k - 1][1]) * (v - q[k - 1][0])) / (q[k][0] - q[k - 1][0])
  return q[q.length - 1][1]
}
/**
 * The tower laid in red seats, read off t5375 row by row: half widths in bays
 * (rib to rib) against the height in the tier, 0 at its front, 1 at its back.
 * `LEG` is the arch between the legs; above it the tower is solid.
 */
const LOW_OUT: Tab = [[0, 1.86], [0.5, 1.06], [0.63, 0.92], [1, 0.6]]
const LOW_LEG: Tab = [[0, 0.72], [0.38, 0.2], [0.44, 0]]
const UP_OUT: Tab = [[0, 0.54], [0.38, 0.34], [0.42, 0.24], [1, 0.1]]
/** Stand points at a fractional sample, on the chord between multiples of `step` samples. */
const SF = (i: number, f: number, z: number, step = 2): V3 => {
  const a = Math.floor(i / step + 1e-9) * step, t = (i - a) / step
  const p = S(a, f, z)
  if (t < 1e-6) return p
  const q = S(a + step, f, z)
  return [p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t, z]
}
/** The low model's towers: plain red shapes just proud of the two tiers. */
function lowTowers(m: Mats) {
  const V: [number, number, boolean][] = [[0, 0.38, false], [0.38, 1, false], [0, 0.4, true], [0.42, 1, true]]
  for (const c of [PARIS, AUTEUIL, BOULOGNE]) for (const [v0, v1, up] of V) for (const s of [-1, 1]) {
    const on = (u: number, v: number): V3 => {
      const [f0, z0, f1, z1] = up ? [0.37, 15.5, 0.93, 29.5] : [0, 1.7, 0.33, 12]
      return SF(c + 2 * s * u, f0 + (f1 - f0) * v, z0 + (z1 - z0) * v + 0.22, 2)
    }
    const O = up ? UP_OUT : LOW_OUT, L = (v: number) => (up || v > 0.379 ? 0 : tab(LOW_LEG, v))
    // cut at the ribs, where the seats' planes meet
    const a = [L(v0), L(v1 - 1e-3)], b = [tab(O, v0), tab(O, v1)], cuts = [0, 1]
    const first = c % 2 ? 0.5 : 1
    for (let r = first; r < 2; r++) cuts.push(r)
    // slices across, each between two ribs
    const edges = [0, ...Array.from({ length: 3 }, (_, k) => first + k)]
    for (let k = 0; k + 1 < edges.length; k++) {
      const poly: XY[] = clipU([[a[0], v0], [b[0], v0], [b[1], v1], [a[1], v1]], edges[k], edges[k + 1])
      for (let j = 1; j + 1 < poly.length; j++) tri(m.red, on(...poly[0]), on(...poly[j]), on(...poly[j + 1]), UP)
    }
  }
}
/** A convex polygon cut to u0..u1 in its first coordinate. */
function clipU(q: XY[], u0: number, u1: number): XY[] {
  for (const [lim, sg] of [[u0, 1], [u1, -1]]) {
    const out: XY[] = []
    q.forEach((p, i) => {
      const r = q[(i + 1) % q.length], a = (p[0] - lim) * sg, b = (r[0] - lim) * sg
      if (a >= -1e-9) out.push(p)
      if ((a > 1e-9 && b < -1e-9) || (a < -1e-9 && b > 1e-9)) out.push([lim, p[1] + ((r[1] - p[1]) * a) / (a - b)])
    })
    q = out
  }
  return q.length > 2 ? q : []
}

// ------------------------------------------------------------ the board round the roof's edge
const BOARD: XY = [28.0, 31.2] // foot and top
/** The board's plan: the roof's opening at the samples, chord to chord, drawn 0.35 m in. */
const boardLine = (() => {
  const p = Array.from({ length: N }, (_, j): XY => { const [x, y] = ringPt(INNER, T[j]), l = Math.hypot(x, y); return [x - (0.35 * x) / l, y - (0.35 * y) / l] })
  const at = [0]
  for (let j = 0; j < N; j++) at.push(at[j] + Math.hypot(p[(j + 1) % N][0] - p[j][0], p[(j + 1) % N][1] - p[j][1]))
  return { p, at, len: at[N] }
})()
/** A point `a` metres along the board (from sample 0, counter-clockwise), w metres into the bowl. */
function onBoard(a: number, w: number, z: number): V3 {
  const { p, at, len } = boardLine
  a = ((a % len) + len) % len
  let j = 0
  while (at[j + 1] < a) j++
  const q = p[j], r = p[(j + 1) % N], l = at[j + 1] - at[j], t = (a - at[j]) / l, ex = (r[0] - q[0]) / l, ey = (r[1] - q[1]) / l
  return [q[0] + ex * t * l - ey * w, q[1] + ey * t * l + ex * w, z]
}
const jn = (j: number) => ((j % N) + N) % N
/** The board itself: face, top, back and foot. */
function board(blue: Part, back: Part, step = 1) {
  const inw = (j: number): V3 => { const o = outAt(j); return [-o[0], -o[1], 0] }
  const c = (j: number, w: number, z: number): V3 => { const [x, y] = boardLine.p[jn(j)], l = Math.hypot(x, y); return [x + (w * x) / l, y + (w * y) / l, z] }
  const top = step === 1 ? 0.5 : 0 // the low model's board is a wedge
  for (let j = 0; j < N; j += step) {
    quad(blue, c(j, 0, BOARD[0]), c(j + step, 0, BOARD[0]), c(j + step, 0, BOARD[1]), c(j, 0, BOARD[1]), inw(j))
    if (step === 1) quad(blue, c(j, 0, BOARD[1]), c(j + step, 0, BOARD[1]), c(j + step, top, BOARD[1]), c(j, top, BOARD[1]), UP)
    quad(back, c(j, 0.5, Z_ROOF_IN - 0.2), c(j + step, 0.5, Z_ROOF_IN - 0.2), c(j + step, top, BOARD[1]), c(j, top, BOARD[1]), outAt(j))
    quad(back, c(j, 0, BOARD[0]), c(j + step, 0, BOARD[0]), c(j + step, 0.5, Z_ROOF_IN - 0.9), c(j, 0.5, Z_ROOF_IN - 0.9), mix(DOWN, outAt(j), 0.5))
  }
}

/** The board's wide sans capitals as centre lines, cap height 1. */
function glyph(c: string): { paths: XY[][]; w: number } {
  const arc = (cx: number, cy: number, rx: number, ry: number, a0: number, a1: number, n: number): XY[] =>
    Array.from({ length: n + 1 }, (_, k) => { const a = ((a0 + ((a1 - a0) * k) / n) * Math.PI) / 180; return [cx + rx * Math.cos(a), cy + ry * Math.sin(a)] })
  switch (c) {
    case 'I': return { w: 0.16, paths: [[[0.08, 0], [0.08, 1]]] }
    case 'C': return { w: 0.78, paths: [arc(0.5, 0.5, 0.42, 0.42, 48, 312, 9)] }
    case 'O': return { w: 0.98, paths: [arc(0.49, 0.5, 0.42, 0.42, 0, 360, 12)] }
    case 'Q': return { w: 0.98, paths: [arc(0.49, 0.5, 0.42, 0.42, 0, 360, 12), [[0.6, 0.3], [0.92, -0.06]]] }
    case 'G': return { w: 0.92, paths: [[...arc(0.5, 0.5, 0.42, 0.42, 48, 345, 10), [0.9, 0.46], [0.56, 0.46]]] }
    case 'S': return { w: 0.62, paths: [[[0.56, 0.84], ...arc(0.32, 0.7, 0.22, 0.22, 70, 250, 5), [0.4, 0.46], ...arc(0.32, 0.29, 0.23, 0.21, 60, -110, 5), [0.05, 0.17]]] }
    case 'E': return { w: 0.6, paths: [[[0.56, 0.92], [0.08, 0.92], [0.08, 0.08], [0.56, 0.08]], [[0.08, 0.5], [0.5, 0.5]]] }
    case 'F': return { w: 0.58, paths: [[[0.56, 0.92], [0.08, 0.92], [0.08, 0]], [[0.08, 0.48], [0.5, 0.48]]] }
    case 'L': return { w: 0.56, paths: [[[0.08, 1], [0.08, 0.08], [0.54, 0.08]]] }
    case 'T': return { w: 0.7, paths: [[[0, 0.92], [0.7, 0.92]], [[0.35, 0.92], [0.35, 0]]] }
    case 'P': return { w: 0.68, paths: [[[0.08, 0], [0.08, 0.92], [0.36, 0.92], ...arc(0.36, 0.65, 0.25, 0.27, 60, -90, 5), [0.08, 0.38]]] }
    case 'R': return { w: 0.72, paths: [[[0.08, 0], [0.08, 0.92], [0.36, 0.92], ...arc(0.36, 0.67, 0.25, 0.25, 60, -90, 5), [0.08, 0.42]], [[0.36, 0.42], [0.66, 0]]] }
    case 'D': return { w: 0.84, paths: [[[0.08, 0.08], [0.08, 0.92], [0.36, 0.92], ...arc(0.36, 0.5, 0.42, 0.42, 65, -65, 5), [0.36, 0.08], [0.08, 0.08]]] }
    case 'U': return { w: 0.78, paths: [[[0.08, 1], [0.08, 0.38], ...arc(0.39, 0.39, 0.31, 0.31, 200, 340, 5), [0.7, 0.38], [0.7, 1]]] }
    case 'A': return { w: 0.92, paths: [[[0.06, 0], [0.46, 0.96], [0.86, 0]], [[0.2, 0.28], [0.72, 0.28]]] }
    case 'M': return { w: 1.04, paths: [[[0.08, 0], [0.16, 0.92], [0.52, 0.2], [0.88, 0.92], [0.96, 0]]] }
    case 'N': return { w: 0.84, paths: [[[0.08, 0], [0.08, 0.9], [0.76, 0.1], [0.76, 1]]] }
    case '-': return { w: 0.4, paths: [[[0.02, 0.42], [0.38, 0.42]]] }
    case "'": return { w: 0.14, paths: [[[0.1, 1], [0.04, 0.72]]] }
  }
  return { w: 0.34, paths: [] }
}

/**
 * What the board says, clockwise as read from the pitch, and the crest between
 * white-red-white stripes between the words. Each stretch stands where the
 * photos show it (see header).
 */
function boardWords(white: Part, red: Part, blue: Part) {
  const { at, len } = boardLine
  const mid = (c: number) => at[jn(c)]
  const Z = (BOARD[0] + BOARD[1]) / 2
  const WIDE = 1.18 // the board's letters are wide: ICI C'EST PARIS is about 12 caps long (t5346)
  const write = (text: string, a0: number, cap: number) => {
    const g = [...text].map(glyph), W = g.reduce((s, q) => s + q.w * WIDE + 0.2, -0.2)
    let u = -W / 2
    for (const q of g) {
      const u0 = u
      if (q.paths.length) {
        const raw = new Part(), p = raw.pos, at = onBoard(a0 - (u0 + (q.w * WIDE) / 2) * cap, 1, 0), o = subv(at, onBoard(a0 - (u0 + (q.w * WIDE) / 2) * cap, 0, 0))
        strokes(raw, q.paths, { lines: [0.085, 0.915], width: 0.17, depth: 0.08, place: (x, y, w) => onBoard(a0 - (u0 + x * WIDE) * cap, w, Z + (y - 0.5) * cap) })
        const v = (e: number): V3 => [p[3 * e], -p[3 * e + 2], p[3 * e + 1]]
        for (let e = 0; e < p.length / 3; e += 3) {
          const [a, b, c] = [v(e), v(e + 1), v(e + 2)]
          if (dot(unit(crs(subv(b, a), subv(c, a))), o) > 0.7) tri(white, a, b, c, o)
        }
      }
      u += q.w * WIDE + 0.2
    }
  }
  const bar = (p: Part, a0: number, a1: number, z0: number, z1: number, w: number) => {
    // cut where the board's chords meet
    const cuts = [a0, a1]
    for (let j = -N; j < 2 * N; j++) { const a = at[jn(j)] + Math.floor(j / N) * len; if (a > a0 + 0.05 && a < a1 - 0.05) cuts.push(a) }
    cuts.sort((x, y) => x - y)
    const o = (a: number): V3 => subv(onBoard(a, 1, 0), onBoard(a, 0, 0))
    for (let k = 0; k + 1 < cuts.length; k++) {
      const [s, t] = [cuts[k] + 1e-4, cuts[k + 1] - 1e-4]
      quad(p, onBoard(s, w, z0), onBoard(t, w, z0), onBoard(t, w, z1), onBoard(s, w, z1), o((s + t) / 2))
    }
  }
  const crest = (a0: number) => {
    for (const s of [-1, 1]) {
      const [p, q] = s < 0 ? [a0 - 9.4, a0 - 1.7] : [a0 + 1.7, a0 + 9.4]
      bar(white, p, q, Z - 0.6, Z + 0.6, 0.08)
      bar(red, p, q, Z - 0.2, Z + 0.2, 0.16)
    }
    const disc = (p: Part, r: number, w: number, n: number) => {
      const c = onBoard(a0, 0, 0), o = subv(onBoard(a0, 1, 0), c), t = subv(onBoard(a0 + 0.01, 0, 0), c).map((v) => v * 100) as V3
      const v = (k: number, ww: number): V3 => { const a = (TAU * k) / n; return [c[0] + t[0] * r * Math.cos(a) + o[0] * ww, c[1] + t[1] * r * Math.cos(a) + o[1] * ww, Z + r * Math.sin(a)] }
      for (let k = 0; k < n; k++) {
        if (k > 0 && k < n - 1) tri(p, v(0, w), v(k, w), v(k + 1, w), o)
        const a = (TAU * (k + 0.5)) / n
        quad(p, v(k, 0), v(k + 1, 0), v(k + 1, w), v(k, w), [t[0] * Math.cos(a), t[1] * Math.cos(a), Math.sin(a)])
      }
      return (x: number, y: number, ww: number): V3 => [c[0] - t[0] * x + o[0] * ww, c[1] - t[1] * x + o[1] * ww, Z + y]
    }
    disc(white, 1.5, 0.22, 16)
    const pl = disc(blue, 1.32, 0.3, 16), o = subv(pl(0, 0, 1), pl(0, 0, 0))
    // the red tower on it: legs, waist, spire
    for (const s of [-1, 1]) {
      quad(red, pl(s * 0.72, -0.8, 0.38), pl(s * 0.36, -0.8, 0.38), pl(0, -0.42, 0.38), pl(s * 0.38, -0.25, 0.38), o)
      quad(red, pl(0, -0.42, 0.38), pl(s * 0.38, -0.25, 0.38), pl(s * 0.13, 0.3, 0.38), pl(0, 0.3, 0.38), o)
    }
    tri(red, pl(-0.13, 0.3, 0.38), pl(0.13, 0.3, 0.38), pl(0, 1.02, 0.38), o)
  }
  // along a quarter: half the middle word, crest, PARIS SAINT-GERMAIN, crest, half the end's word
  for (const [c, dirn] of [[PARIS, 1], [PARIS, -1], [BORELLI, 1], [BORELLI, -1]]) {
    const Q = len / 4, a = mid(c)
    crest(a + dirn * Q * 0.25)
    write('PARIS SAINT-GERMAIN', a + dirn * Q * 0.49, 1.6)
    crest(a + dirn * Q * 0.735)
  }
  write("ICI C'EST PARIS", mid(PARIS), 2.1)
  write("ICI C'EST PARIS", mid(BORELLI), 2.1)
  write('FIERS DE NOS COULEURS', mid(AUTEUIL), 1.75)
  write('PARIS EST MAGIQUE', mid(BOULOGNE), 1.75)
}

// ------------------------------------------------------------ the detail model
/** A closed box from two rings of four corners. */
function hexa(p: Part, a: V3[], b: V3[]) {
  const c = [0, 1, 2].map((k) => [...a, ...b].reduce((s, q) => s + q[k], 0) / 8) as V3
  const f = (q: V3[]) => quad(p, q[0], q[1], q[2], q[3], subv([0, 1, 2].map((k) => q.reduce((s, r) => s + r[k], 0) / 4) as V3, c))
  f(a); f(b)
  for (let i = 0; i < 4; i++) { const j = (i + 1) % 4; f([a[i], a[j], b[j], b[i]]) }
}
/** Corners that share a position share a normal where their faces nearly line up; everything else stays crisp. */
function weld(p: Part, deg = 30) {
  const cos = Math.cos((deg * Math.PI) / 180), groups = new Map<string, number[]>(), n = p.pos.length / 3
  for (let i = 0; i < n; i++) {
    const k = [0, 1, 2].map((q) => Math.round(p.pos[3 * i + q] * 100)).join()
    const g = groups.get(k)
    if (g) g.push(i)
    else groups.set(k, [i])
  }
  const out = p.nrm.slice()
  for (const g of groups.values()) for (const i of g) {
    const a: V3 = [p.nrm[3 * i], p.nrm[3 * i + 1], p.nrm[3 * i + 2]], s: V3 = [0, 0, 0]
    for (const j of g) {
      const b: V3 = [p.nrm[3 * j], p.nrm[3 * j + 1], p.nrm[3 * j + 2]]
      if (dot(a, b) >= cos) for (let q = 0; q < 3; q++) s[q] += b[q]
    }
    unit(s).forEach((v, q) => { out[3 * i + q] = Math.round(v * 1e4) / 1e4 })
  }
  p.nrm = out
  p.uv = p.uv.map(() => 0)
}

/** Outside points in bay k, w (0-1) from its first rib to its second along the chord, o metres out from the wall line. */
const PB = (k: number, w: number, o: number, z: number): V3 => {
  const a = P(2 * k, 1, o, z), b = P(2 * k + 2, 1, o, z)
  return [a[0] + (b[0] - a[0]) * w, a[1] + (b[1] - a[1]) * w, z]
}
/** Roof points in bay k: r = 0 at the opening, 1 at the outer edge; `top` or underside, dz up. */
const RB = (k: number, w: number, r: number, top: boolean, dz = 0): V3 => {
  const e = (i: number): V3 => {
    const a = P(i, 0, 0, top ? Z_ROOF_IN : Z_ROOF_IN - 1), b = P(i, 1, -3, top ? Z_ROOF_OUT : Z_ROOF_OUT - ROOF_T)
    return [a[0] + (b[0] - a[0]) * r, a[1] + (b[1] - a[1]) * r, a[2] + (b[2] - a[2]) * r + dz]
  }
  const a = e(2 * k), b = e(2 * k + 2)
  return [a[0] + (b[0] - a[0]) * w, a[1] + (b[1] - a[1]) * w, a[2]]
}

export function buildDetail(): Mats {
  const m: Mats = { concrete: new Part(), roof: new Part(), blue: new Part(), red: new Part(), win: new Part(), lamp: new Part() }
  const inw = (i: number): V3 => { const o = outAt(Math.round(i)); return [-o[0], -o[1], 0] }
  const inUp = (i: number): V3 => mix(inw(i), UP, 0.01)

  // ---------------------------------------------------------------- seats
  type Pt = [number, number] // f, z
  const near = (i: number, c: number) => { let d = (((i - c) % N) + N) % N; if (d > N / 2) d -= N; return d / 2 } // bays from a stand's middle
  const TUNNEL = 0.2 // half the width of the opening through the Paris stand, in bays
  /** The colour at sample i, row k of a band, v up the tier. */
  const colour = (i: number, up: boolean, v: number, k: number, first: boolean): Part => {
    for (const c of [PARIS, AUTEUIL, BOULOGNE]) {
      const u = Math.abs(near(i, c)), out = tab(up ? UP_OUT : LOW_OUT, v), leg = up ? 0 : tab(LOW_LEG, v)
      if (u < out && u > leg) return u > out - WH || (leg > 0 && u < leg + WH) ? m.concrete : m.red
      if (up && u < (c === PARIS ? 1.6 : 1)) return m.blue
    }
    const w = Math.abs(near(i, BORELLI))
    if (up && first) {
      if (w > 4 && w < 9.5) return k < 2 ? m.red : m.concrete
      if (w >= 9.5) return k === 0 ? m.red : k === 1 ? m.concrete : m.blue
    }
    if (up && k === 0 && w > 4 && w < 9.5) return m.concrete
    if (!up && first && w < 9.5 && w > 0.8) return k < 2 ? m.red : k === 2 ? m.concrete : w < 2.5 ? m.roof : m.blue
    return m.blue
  }
  const WH = 0.065
  const rows = (a: Pt, b: Pt, n: number, up: boolean, v0: number, v1: number, first: boolean) => {
    for (let k = 0; k < n; k++) {
      const v = v0 + ((v1 - v0) * (k + 0.5)) / n, f0 = a[0] + ((b[0] - a[0]) * k) / n, f1 = a[0] + ((b[0] - a[0]) * (k + 1)) / n
      const z0 = a[1] + ((b[1] - a[1]) * k) / n, z1 = a[1] + ((b[1] - a[1]) * (k + 1)) / n
      const cuts = [-1, ...Array.from({ length: RIBS }, (_, k) => 2 * k), 99] // from sample -1 (the Paris stand's middle) round to 99
      const out = tab(up ? UP_OUT : LOW_OUT, v), leg = up ? 0 : tab(LOW_LEG, v)
      for (const c of [-1, AUTEUIL, BOULOGNE, 99]) for (const s of [-1, 1])
        for (const u of [out, out - WH, ...(leg > 0 ? [leg, leg + WH] : []), ...(!up && first && (c === -1 || c === 99) ? [TUNNEL] : [])]) {
          const i = c + 2 * s * u
          if (i > -1 && i < 99) cuts.push(i)
        }
      for (const s of [-1, 1]) for (const u of up ? [4, 9.5] : [0.8, 2.5, 9.5]) cuts.push(BORELLI + 2 * s * u)
      for (const s of [-1, 1]) if (up) cuts.push(-1 + 3.2, 99 - 3.2, AUTEUIL + 2 * s, BOULOGNE + 2 * s)
      cuts.sort((x, y) => x - y)
      for (let q = 0; q + 1 < cuts.length; q++) {
        const i = cuts[q], j = cuts[q + 1], h = (i + j) / 2
        if (j - i < 1e-4) continue
        if (!up && first && Math.abs(near(h, PARIS)) < TUNNEL) continue
        const p = colour(h, up, v, k, first)
        quad(p, SF(i, f0, z0), SF(j, f0, z0), SF(j, f0, z1), SF(i, f0, z1), inUp(h))
        quad(p, SF(i, f0, z1), SF(j, f0, z1), SF(j, f1, z1), SF(i, f1, z1), UP)
      }
    }
  }
  /** One strip of the bowl's section, all the way round. */
  const ring = (p: Part, a: Pt, b: Pt, hint: V3 | null, skip = 0) => {
    // round the opening in the Paris stand the strip starts at its jamb
    const at = [-1 + 2 * skip, ...Array.from({ length: RIBS }, (_, k) => 2 * k), 99 - 2 * skip]
    for (let k = 0; k + 1 < at.length; k++) quad(p, SF(at[k], ...a), SF(at[k + 1], ...a), SF(at[k + 1], ...b), SF(at[k], ...b), hint ?? inUp((at[k] + at[k + 1]) / 2))
  }
  const A0: Pt = [0, 1.7], A1: Pt = [0.19, 7.3], B0: Pt = [0.205, 8], B1: Pt = [0.33, 12]
  const C0: Pt = [0.37, 15.5], C1: Pt = [0.56, 20], D0: Pt = [0.575, 21], D1: Pt = [0.93, 29.5]
  ring(m.blue, [0, 0], A0, null, TUNNEL)
  rows(A0, A1, 6, false, 0, 0.55, true)
  ring(m.concrete, A1, [B0[0], A1[1]], UP)
  ring(m.concrete, [B0[0], A1[1]], B0, null)
  rows(B0, B1, 4, false, 0.58, 1, false)
  // the gallery between the tiers: glass at its back, the display band over it
  ring(m.concrete, B1, [0.4, 12], UP)
  ring(m.win, [0.4, 12], [0.4, 14.3], null)
  ring(m.concrete, [0.4, 14.3], [0.35, 14.3], DOWN)
  ring(m.win, [0.35, 14.3], [0.35, 15.6], null)
  ring(m.concrete, [0.35, 15.6], [C0[0], 15.6], UP)
  rows([C0[0], 15.6], C1, 4, true, 0, 0.38, true)
  ring(m.concrete, C1, [D0[0], C1[1]], UP)
  ring(m.concrete, [D0[0], C1[1]], D0, null)
  rows(D0, D1, 8, true, 0.42, 1, false)
  ring(m.concrete, D1, [0.93, 31.5], null)
  // the opening through the Paris stand: side walls under the rows, a dark end
  {
    const i0 = -1 - 2 * TUNNEL, i1 = -1 + 2 * TUNNEL
    for (const [i, s] of [[i0, 1], [i1, -1]]) {
      const t = subv(SF(i1, 0, 0), SF(i0, 0, 0)).map((v) => v * s) as V3
      quad(m.concrete, SF(i, 0, 0), SF(i, A1[0], 0), SF(i, A1[0], A1[1]), SF(i, 0, A0[1]), t)
      // the parapet hiding the rows' ends, a solid coping
      const o = unit(t), c = (f: number, z: number, w: number): V3 => mix(SF(i, f, z), o, w)
      hexa(m.concrete, [c(-0.004, 0, 0), c(-0.004, 0, 0.3), c(-0.004, 3.6, 0.3), c(-0.004, 3.6, 0)], [c(A1[0], 0, 0), c(A1[0], 0, 0.3), c(A1[0], A1[1] + 0.9, 0.3), c(A1[0], A1[1] + 0.9, 0)])
    }
    quad(m.win, SF(i0, A1[0], 0), SF(i1, A1[0], 0), SF(i1, A1[0], A1[1]), SF(i0, A1[0], A1[1]), inw(-1))
  }
  // Stairs at every rib, in each of the four bands; openings to the stairs behind.
  const along = (i: number, f: number) => { const a = SF(i - 0.5, f, 0), b = SF(i + 0.5, f, 0); return Math.hypot(b[0] - a[0], b[1] - a[1]) } // metres per sample
  const stair = (i: number, a: Pt, b: Pt, n: number) => {
    const df = (b[0] - a[0]) / n, dz = (b[1] - a[1]) / n, L: Pt[] = [[a[0] - 0.003, a[1]], [a[0] - 0.003, a[1] + dz + 0.1], [b[0] - df - 0.003, b[1] + 0.1], [b[0], b[1] + 0.04]]
    const g = (k: number, s: number, d = 0) => SF(i + (s * 0.4) / along(i, L[k][0]), L[k][0], L[k][1] - d)
    for (let k = 0; k < 3; k++) {
      quad(m.roof, g(k, -1), g(k, 1), g(k + 1, 1), g(k + 1, -1), k ? mix(inw(i), UP, 2) : inw(i))
      const t = subv(g(k, 1), g(k, -1))
      if (k === 1) for (const s of [-1, 1]) quad(m.blue, g(k, s), g(k + 1, s), g(k + 1, s, dz + 0.12), g(k, s, dz + 0.12), t.map((v) => v * s) as V3)
      if (k === 2) for (const s of [-1, 1]) quad(m.blue, g(k, s), g(k + 1, s), g(k + 1, s, dz), g(k, s, dz + 0.12), t.map((v) => v * s) as V3)
    }
  }
  const mouth = (i: number, f0: number, f1: number, z: number, h: number, half: number) => {
    const c = (s: number, f: number, zz: number, e = 0) => SF(i + (s * (half - e)) / along(i, f), f, zz)
    const lo4 = [c(-1, f0, z - 0.5), c(1, f0, z - 0.5), c(1, f1, z - 0.5), c(-1, f1, z - 0.5)], hi4 = [c(-1, f0, z + h), c(1, f0, z + h), c(1, f1, z + h), c(-1, f1, z + h)]
    hexa(m.roof, lo4, hi4)
    const n = inw(i), d = (s: number, zz: number): V3 => { const t = 0.5 + (s * (half - 0.45)) / (2 * half); return [lo4[0][0] + (lo4[1][0] - lo4[0][0]) * t + n[0] * 0.09, lo4[0][1] + (lo4[1][1] - lo4[0][1]) * t + n[1] * 0.09, zz] }
    quad(m.win, d(-1, z), d(1, z), d(1, z + h - 0.7), d(-1, z + h - 0.7), n)
  }
  for (let k = 0; k < RIBS; k++) {
    const i = 2 * k
    stair(i, A0, A1, 6); stair(i, B0, B1, 4); stair(i, [C0[0], 15.6], C1, 4); stair(i, D0, D1, 8)
    const b = i + 1
    if (b !== PARIS && k % 2 === 0) mouth(b, 0.198, 0.235, 7.3, 2.3, 1.5)
    if (k % 2) mouth(b, 0.4, 0.465, 16.8, 2.2, 1.5)
    else mouth(b, 0.568, 0.61, 20, 2.3, 1.5)
  }
  // Two screens at opposite corners, on the front of the upper tier.
  for (const c of [12, 62]) {
    const a = SF(c - 0.75, 0.33, 0), b = SF(c + 0.75, 0.33, 0), n = inw(c), q = (p: V3, w: number, z: number): V3 => [p[0] + n[0] * w, p[1] + n[1] * w, z]
    const bx = (z: number) => [q(a, -1.2, z), q(b, -1.2, z), q(b, 0.4, z), q(a, 0.4, z)]
    hexa(m.win, bx(12.2), bx(17))
  }

  // ----------------------------------------------------------------- roof
  const RING = 0.24 // the plain concrete ring at the opening, as a share of the roof's depth
  for (let k = 0; k < RIBS; k++) {
    const o = outAt(2 * k + 1), n: V3 = [-o[0], -o[1], 0]
    const R = (w: number, r: number, top: boolean, dz = 0) => RB(k, w, r, top, dz)
    for (const [r0, r1] of [[0, 0.5], [0.5, 1]]) quad(m.roof, R(0, r0, true), R(1, r0, true), R(1, r1, true), R(0, r1, true), UP)
    quad(m.roof, R(0, 0, true), R(1, 0, true), R(1, 0, false), R(0, 0, false), n)
    quad(m.concrete, R(0, 0, false), R(1, 0, false), R(1, RING, false), R(0, RING, false), DOWN)
    quad(m.roof, R(0, RING, false), R(1, RING, false), R(1, 1, false), R(0, 1, false), DOWN)
    // concrete kerbs round each grey field
    for (const [r0, r1] of [[0.02, 0.06], [0.955, 0.995]]) {
      quad(m.concrete, R(0, r0, true, 0.3), R(1, r0, true, 0.3), R(1, r1, true, 0.3), R(0, r1, true, 0.3), UP)
      quad(m.concrete, R(0, r0, true), R(1, r0, true), R(1, r0, true, 0.3), R(0, r0, true, 0.3), n)
      quad(m.concrete, R(0, r1, true), R(1, r1, true), R(1, r1, true, 0.3), R(0, r1, true, 0.3), o)
    }
    // the slats under it
    const M = 8
    for (let j = 0; j < M; j++) {
      const r0 = RING + 0.03 + ((0.97 - RING - 0.03) * j) / M, r1 = r0 + ((0.97 - RING - 0.03) * 0.5) / M
      quad(m.concrete, R(0.07, r0, false, -0.42), R(0.93, r0, false, -0.42), R(0.93, r1, false, -0.42), R(0.07, r1, false, -0.42), DOWN)
    }
    // loudspeakers under the concrete ring, every other bay
    if (k % 2) {
      const c = R(0.5, 0.1, false), t: V3 = [-o[1], o[0], 0], q = (x: number, y: number, z: number): V3 => [c[0] + t[0] * x + n[0] * y, c[1] + t[1] * x + n[1] * y, c[2] + z]
      const bx = (h: number, y: number, z: number) => [q(-h, y - 0.45, z), q(h, y - 0.45, z), q(h, y + 0.45, z), q(-h, y + 0.45, z)]
      hexa(m.roof, bx(0.5, 0, 0.1), bx(0.5, -0.4, -2.4))
    }
  }
  // floodlights on a frame under the board
  for (let j = 0; j < N; j++) {
    const { at } = boardLine, a = at[j], b = at[j + 1]
    const c = (s: number, w: number, z: number) => onBoard(s, w, z)
    hexa(m.roof, [c(a + 0.01, -1.1, 27.75), c(b - 0.01, -1.1, 27.75), c(b - 0.01, -0.3, 27.75), c(a + 0.01, -0.3, 27.75)], [c(a + 0.01, -1.1, 28.05), c(b - 0.01, -1.1, 28.05), c(b - 0.01, -0.3, 28.05), c(a + 0.01, -0.3, 28.05)])
    const l = b - a
    for (let q = 0; q < 2; q++) {
      const s = a + (l * (q + 0.5)) / 2, w = 0.55
      hexa(m.lamp, [c(s - w, -0.95, 27.8), c(s + w, -0.95, 27.8), c(s + w, -0.45, 27.8), c(s - w, -0.45, 27.8)], [c(s - w, -0.7, 27.1), c(s + w, -0.7, 27.1), c(s + w, -0.2, 27.3), c(s - w, -0.2, 27.3)])
    }
  }
  board(m.blue, m.roof)
  boardWords(m.concrete, m.red, m.blue)
  // the six flagpoles over the Paris stand
  for (const i of [94, 96, 98, 0, 2, 4]) {
    const c = P(i, 0.06, 0, Z_ROOF_IN + 0.5), h = 0.11
    const sq = (r: number, z: number): V3[] => [[c[0] - r, c[1] - r, z], [c[0] + r, c[1] - r, z], [c[0] + r, c[1] + r, z], [c[0] - r, c[1] + r, z]]
    hexa(m.concrete, sq(h, c[2]), sq(h * 0.6, c[2] + 12))
  }

  // -------------------------------------------------------------- outside
  const sec: XY[] = (() => {
    const q: XY[] = [[-2, Z_SHELL0], [-0.7, G + 22], [-0.4, G + 26], [-1.4, G + 28.7], [-3, Z_ROOF_OUT]], out: XY[] = [q[0]]
    for (let j = 0; j < 4; j++) for (const t of [0.5, 1]) {
      const a = q[Math.max(0, j - 1)], b = q[j], c = q[j + 1], d = q[Math.min(4, j + 2)]
      out.push([0, 1].map((e) => 0.5 * (2 * b[e] + (c[e] - a[e]) * t + (2 * a[e] - 5 * b[e] + 4 * c[e] - d[e]) * t * t + (3 * b[e] - a[e] - 3 * c[e] + d[e]) * t ** 3)) as XY)
    }
    return out
  })()
  for (let k = 0; k < RIBS; k++) {
    const h = outAt(2 * k + 1), L = Math.hypot(...subv(PB(k, 1, 0, 0), PB(k, 0, 0, 0)))
    // the shell between two ribs
    const U = 4, sag = Math.hypot(...subv(P(2 * k + 1, 1, 0, 0), PB(k, 0.5, 0, 0)))
    const pt = (u: number, j: number): V3 => {
      const e = j / (sec.length - 1), lift = (1.6 + sag) * Math.sin((Math.PI * u) / U) ** 0.8 * Math.min(1, Math.sin(Math.PI * Math.min(1, Math.max(0, e))) * 1.3)
      return PB(k, u / U, sec[j][0] + (u % U ? lift : 0), sec[j][1])
    }
    for (let u = 0; u < U; u++) for (let j = 0; j + 1 < sec.length; j++) quad(m.concrete, pt(u, j), pt(u + 1, j), pt(u + 1, j + 1), pt(u, j + 1), mix(h, UP, 0.5))
    // the stepped underside of the upper tier, and the raking beam carrying it
    const ST = 7
    for (let j = 0; j < ST; j++) {
      const o0 = -12 + (10 * j) / ST, o1 = -12 + (10 * (j + 1)) / ST, z0 = Z_CONC + ((Z_SHELL0 - Z_CONC) * j) / ST, z1 = Z_CONC + ((Z_SHELL0 - Z_CONC) * (j + 1)) / ST
      quad(m.roof, PB(k, 0, o0, z0), PB(k, 1, o0, z0), PB(k, 1, o0, z1), PB(k, 0, o0, z1), h)
      quad(m.roof, PB(k, 0, o0, z1), PB(k, 1, o0, z1), PB(k, 1, o1, z1), PB(k, 0, o1, z1), DOWN)
    }
    const bw = 0.45 / L
    for (const w of [0.5]) hexa(m.concrete, [PB(k, w - bw, -9.6, Z_CONC - 0.1), PB(k, w + bw, -9.6, Z_CONC - 0.1), PB(k, w + bw, -11.4, Z_CONC + 1.6), PB(k, w - bw, -11.4, Z_CONC + 1.6)], [PB(k, w - bw, -2.4, Z_SHELL0 - 1.9), PB(k, w + bw, -2.4, Z_SHELL0 - 1.9), PB(k, w + bw, -2.4, Z_SHELL0 + 0.5), PB(k, w - bw, -2.4, Z_SHELL0 + 0.5)])
    // the concourse: a base with doors, two pale parapets, glass between and above. The map's ground
    // stands 1 to 2 m over G all round, so the doors run up to G + 4.2 to keep a door's height clear of it.
    quad(m.concrete, PB(k, 0, -4, 0), PB(k, 1, -4, 0), PB(k, 1, -4, Z_CONC), PB(k, 0, -4, Z_CONC), h)
    quad(m.roof, PB(k, 0, -4, Z_CONC), PB(k, 1, -4, Z_CONC), PB(k, 1, -12, Z_CONC), PB(k, 0, -12, Z_CONC), UP)
    const e = 1.7 / L, slab = (p: Part, w0: number, w1: number, o0: number, o1: number, z0: number, z1: number) => hexa(p, [PB(k, w0, o0, z0), PB(k, w1, o0, z0), PB(k, w1, o1, z0), PB(k, w0, o1, z0)], [PB(k, w0, o0, z1), PB(k, w1, o0, z1), PB(k, w1, o1, z1), PB(k, w0, o1, z1)])
    const glass = (w0: number, w1: number, z0: number, z1: number) => quad(m.win, PB(k, w0, -3.92, z0), PB(k, w1, -3.92, z0), PB(k, w1, -3.92, z1), PB(k, w0, -3.92, z1), h)
    slab(m.concrete, e * 0.6, 1 - e * 0.6, -4.05, -3.3, G + 4.2, G + 5.2)
    slab(m.concrete, e * 0.6, 1 - e * 0.6, -4.05, -3.4, G + 6.7, G + 8.35)
    glass(e, 1 - e, G + 5.2, G + 6.7)
    for (let q = 0; q < 3; q++) glass(e + ((1 - 2 * e) * (q + 0.12)) / 3, e + ((1 - 2 * e) * (q + 0.88)) / 3, G, G + 3.9)
    for (let q = 1; q < 6; q++) {
      const c = e + ((1 - 2 * e) * q) / 6, a = c - 0.09 / L, b = c + 0.09 / L, z0 = G + 5.2, z1 = G + 6.7
      quad(m.concrete, PB(k, a, -3.84, z0), PB(k, b, -3.84, z0), PB(k, b, -3.84, z1), PB(k, a, -3.84, z1), h)
    }
  }
  // The ribs: blade and beam in one plate, and the deep beam under the roof.
  for (let k = 0; k < RIBS; k++) {
    const i = 2 * k, t = T[i], [x0, y0] = ringPt(OUTER, t), [nx, ny] = outerNormal(t), tg: XY = [-ny, nx]
    const tip = ribTip(i), dIn = depthToInner(i)
    const edge: XY[] = [[2, G + 2], [2, G + 5], [3.2, G + 13], [4.6, G + 21], [5.9, G + 28.5], [7, tip]], fine: XY[] = [[2, 0]]
    for (let j = 1; j + 1 < edge.length; j++) for (const u of [0, 0.5]) {
      const a = edge[j - 1], b = edge[j], c = edge[j + 1], d = edge[Math.min(edge.length - 1, j + 2)]
      fine.push([0, 1].map((e) => 0.5 * (2 * b[e] + (c[e] - a[e]) * u + (2 * a[e] - 5 * b[e] + 4 * c[e] - d[e]) * u * u + (3 * b[e] - a[e] - 3 * c[e] + d[e]) * u ** 3)) as XY)
    }
    const prof: XY[] = [[-4, 0], ...fine, [7, tip], [-3, Z_ROOF_OUT + 1.3], [-4.6, roofTop(1 - 4.6 / dIn) + 1.3], [-dIn * 0.5, roofTop(0.5) + 1], [-dIn, Z_ROOF_IN + 0.7], [-dIn, Z_ROOF_IN - 0.2], [-4.6, Z_ROOF_OUT - 0.9], [-4, Z_ROOF_OUT - 2]]
    const at = (o: number, z: number, w: number): V3 => [x0 + nx * o + tg[0] * w, y0 + ny * o + tg[1] * w, z]
    const half = (o: number) => (o < -4.5 ? 0.6 : o > 4 ? 1.3 - 0.5 * Math.min(1, (o - 4) / 3) : 1.3)
    for (const [a, b, c] of polyTris(prof)) for (const s of [1, -1]) tri(m.concrete, at(a[0], a[1], s * half(a[0])), at(b[0], b[1], s * half(b[0])), at(c[0], c[1], s * half(c[0])), [tg[0] * s, tg[1] * s, 0])
    const ccw = prof.reduce((a, r, e) => { const q = prof[(e + 1) % prof.length]; return a + r[0] * q[1] - q[0] * r[1] }, 0) > 0 ? 1 : -1
    prof.forEach((p, e) => {
      const q = prof[(e + 1) % prof.length], hp = half(p[0]), hq = half(q[0])
      const eo = ccw * (q[1] - p[1]), ez = -ccw * (q[0] - p[0])
      quad(m.concrete, at(p[0], p[1], -hp), at(q[0], q[1], -hq), at(q[0], q[1], hq), at(p[0], p[1], hp), [nx * eo, ny * eo, ez])
    })
    const zs = (d: number) => Z_ROOF_IN - 1 + (Z_ROOF_OUT - ROOF_T - Z_ROOF_IN + 1) * Math.min(1, Math.max(0, 1 - (d - 3) / (dIn - 3)))
    const d0 = 3.4, d1 = dIn * (1 - RING) + 0.3, q = (d: number, dz: number, s: number) => at(-d, zs(d) + dz, s * 0.65)
    hexa(m.concrete, [q(d0, 0.3, -1), q(d0, 0.3, 1), q(d0, -1.9, 1), q(d0, -1.9, -1)], [q(d1, 0.3, -1), q(d1, 0.3, 1), q(d1, -0.9, 1), q(d1, -0.9, -1)])
  }
  for (const p of [m.concrete, m.roof, m.blue, m.red, m.win]) weld(p)
  return m
}

if (import.meta.main) {
  // Floodlit outside, from below (boul, peri): the ribs and the soffit of
  // the open band; the shells stay dim, faces looking up barely lit.
  const ringR = (p: V3) => Math.abs(p[0] / OUTER.a) ** OUTER.n + Math.abs(p[1] / OUTER.b) ** OUTER.n
  const radial = (p: V3, n: V3) => {
    const l = Math.hypot(p[0] / OUTER.a ** 2, p[1] / OUTER.b ** 2) || 1
    return (n[0] * p[0]) / OUTER.a ** 2 / l + (n[1] * p[1]) / OUTER.b ** 2 / l
  }
  const flood = (p: V3, n: V3) => {
    if (ringR(p) < 0.8) return 0
    if (n[2] > 0.7) return 0.12
    if (p[2] > Z_SHELL0 - 0.5 && p[2] < Z_ROOF_OUT + 0.5 && radial(p, n) > 0.75) return 0.2 // the shells
    return p[2] < G ? 0.3 : 0.85
  }
  const soffit = (p: V3, n: V3) => (ringR(p) > 0.8 && p[2] < Z_SHELL0 + 0.5 && n[2] < 0.2 ? 0.8 : 0)
  // The edge board and its words are lit after dark, and the concrete ring over them.
  const lit = (p: V3, n: V3) => {
    const r = Math.abs(p[0] / INNER.a) ** INNER.n + Math.abs(p[1] / INNER.b) ** INNER.n
    return r < 1.03 && p[2] > BOARD[0] - 0.1 && p[2] < BOARD[1] + 0.1 && Math.abs(n[2]) < 0.5 ? 0.6 : 0
  }
  const write = (m: Mats, max: number, file: string) => writeModel('Parc des Princes', ID, [
    { part: m.concrete, material: { name: 'concrete', color: 0xe0d8c8, roughness: 0.85, floodlight: (p: V3, n: V3) => Math.max(flood(p, n), lit(p, n)) } },
    { part: m.roof, material: { name: 'roof', color: 0x9da6ad, roughness: 0.85, floodlight: soffit } },
    { part: m.blue, material: { name: 'seats-blue', color: 0x5a6f9c, roughness: 0.85, floodlight: (p: V3, n: V3) => 0.7 * lit(p, n) } },
    { part: m.red, material: { name: 'seats-red', color: 0xb5766a, roughness: 0.85 } },
    { part: m.win, material: { name: 'window', color: 0x64798a, roughness: 0.35 } },
    { part: m.lamp, material: { name: 'lamp', color: 0xcfd2d4, roughness: 0.85 } },
  ], { bearing: BEARING, osm: 'relation/152838', height: Math.max(...T.map((_, i) => ribTip(i))) }, max, file)
  write(build(), 6500, ID)
  write(buildDetail(), 40000, `${ID}.detail`)
}
