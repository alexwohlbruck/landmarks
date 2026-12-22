/**
 * Signal Iduna Park (Westfalenstadion), Dortmund: original procedural
 * geometry, CC0-1.0, no textures.  bun generators/dortmund-signal-iduna-park.ts
 *
 * Writes two levels of detail in the same frame:
 * - models/dortmund-signal-iduna-park.glb, the low model;
 * - models/dortmund-signal-iduna-park.detail.glb, drawn from zoom 16: adds the
 *   lettering, seat rows, girder struts, stair flights, office mullions,
 *   gallery decks, ribbon posts and the stepped edge of the solar emblem.
 *
 * Reworked in 2026 from the first model (OnlyHudson with Claude): id, anchor,
 * bearing and the eight yellow pylons are kept, the rest is drawn anew against
 * the state survey, which the first model did not have.
 *
 * Map frame: x east, y north, z up, metres, turned to bearing 351.9 (the
 * pitch's long edges, OSM inner way/1248312352). Model +y runs along the pitch
 * to the north stand, -y to the Südtribüne. Anchor = the pitch centre.
 * z = 0 is the pitch, about 97.4 m above sea level and the lowest map terrain
 * under the plan. The ground outside is higher (W and S about 2.3 m, N 6.3 m,
 * E 5 to 8 m), so walls run down to z = 0 and sink into it.
 *
 * MEASURED: Geobasis NRW, DOM (surface, 0.5 m), DGM (terrain) and DOP
 * (orthophoto), https://www.opengeodata.nrw.de/produkte/geobasis/,
 * dl-de/zero-2-0, turned into the model frame. Height = DOM - 97.45.
 * What that changed against the first model:
 *  - Roof slope: the roof FALLS inward, from 42.2 (W, E), 42.4 (N) and 43.1 (S)
 *    at the edge to about 31.4 at the opening. It rose from 36 to 40 before.
 *  - Roof plan: edge x +-94.3, y -120.5..116.5; opening a sharp rectangle,
 *    x +-36.5, y -60..59. Four slabs and four five-facet corner fans, which lie
 *    0.5 to 1.5 m higher.
 *  - Pylons: heads at 69 (DOM 68.9 to 69.1), not 62, and masts on the roof's
 *    edge, not 8 m outside it. Solid masts, not lattice (am2, am4, am6), with an
 *    outrigger 17 m out, a stay to the ground and a tie to the girder's end.
 *  - Girders: one top chord at 45.3 on fans of struts, x +-57 and y 78 / -79,
 *    nodes 14 m apart on the long sides (vonoben), ending short of each other. They were flat trusses crossing at the corners.
 *  - Solar fields: E and W in two strips each, N the whole slab with the white
 *    BVB 09 emblem (traced from the DOP), S none. The first model had one on S.
 *  - The yellow and black dashes round the roof's edge are gone: no source
 *    shows them.
 *
 * OSM: outline way/17235929 (outer of relation/531985); the two small blocks at
 * the east wall, way/1024885273 and way/1024885274, are drawn as they are in
 * `replaces`. Left to the map: W annexes way/591653301 and way/1205867056, and
 * the Rote Erde stand way/652233026.
 *
 * PUBLISHED (https://de.wikipedia.org/wiki/Signal_Iduna_Park): opened on 2 April
 * 1974 as the Westfalenstadion; upper tiers 1995 to 1999; corners closed 2002
 * to 2003, when the bright yellow steel pylons outside the walls took over from
 * the corner supports; photovoltaics on the roof since 2011, on the north stand
 * in the shape of the club's badge; 81,365 places. No height is given there.
 *
 * ESTIMATED, scaled from the photos: fascia 34.7 to 38.5 and the glazed ribbon
 * over it; pier tops 25.6; corner decks 12.7 / 16.9 / 21.1 / 24.9; stair towers 28.2; the yellow
 * Borusseum band 13.6 to 18.6; S slots and portals; N glass bays; the rakes and
 * tiers of the stands; the seat blocks; every member's thickness.
 * ASSUMED: the NW corner's galleries follow the SW corner's.
 * LEFT OUT: sponsor and player banners (dark panels on N), the lettering on the
 * south stand's banner, advertising boards, floodlight fittings, the pitch.
 * The low model carries no lettering.
 *
 * NIGHT, after westnw and nebel: masts and inner ties floodlit, outriggers and
 * stays dark, the raking soffit lit from below, stair slots, NE and N glass and
 * the name lit, galleries and office bands dark. The real sign is white and
 * blue; here it glows warm, as it shares the `window` material (six at most).
 *
 * Photos relied on (Wikimedia Commons, https://commons.wikimedia.org/wiki/File:...):
 *  - am1 to am7: "Signal iduna park stadium dortmund 1.jpg" to "7.jpg", Arne
 *    Müseler / www.arne-mueseler.com, CC BY-SA 3.0 de: all sides from the air.
 *    Renders were laid beside am2, am4, am5 and am6 through cameras fitted to
 *    the eight pylon heads (rms 1 to 3 px of 1280).
 *  - vonoben: "Westfalenstadion von oben.jpg", Hornymanatee (uploader),
 *    CC BY-SA 3.0: the long side, for heights.
 *  - flor2: "Dortmund Blick vom Florianturm auf den Signal Iduna Park 2.jpg",
 *    Zairon, CC BY-SA 4.0.
 *  - unger: "2012-02-26 Dortmund01 (6791756854).jpg", Markus Unger, CC BY 2.0.
 *  - westnw: "Westfalenstadion Signal-Iduna-Park Westtribüne von-NW
 *    März-2013.JPG", Matthias Nonnenmacher, CC BY-SA 4.0: night.
 *  - nebel: "Dortmund Stadion von NE bei Nebel März 2013.JPG", Matthias
 *    Nonnenmacher, CC BY-SA 4.0: night, NE corner.
 *  - nachts: "Sip nachts.JPG", Chin tin tin, CC BY-SA 3.0: night.
 *  - borus: "Borusseum.jpg", Tbachner, CC BY-SA 3.0: NE corner.
 *  - sued, sued3: "Westfalenstadion - Südeingang - panoramio.jpg" and "(3).jpg",
 *    Helfmann, CC BY-SA 3.0: S wall, portals and yellow steps.
 *  - ra1, ra10, ra68: "Signal Iduna Park 2013 by-RaBoe 01.jpg", "10.jpg",
 *    "68.jpg", Ra Boe / Wikipedia, CC BY-SA 3.0 de.
 *  - leer: "Leeres Westfalenstadion.jpg", Tbachner, public domain: the stands.
 *  - dsi1, dsi5: "Dortmund Signal Iduna Park 1.jpg" and "5.jpg", Валерий Дед,
 *    CC BY 3.0.
 * Looked at only (GFDL 1.2; the facade's numbers above were checked against am2,
 * am5, am6 and vonoben, not these): Mbdortmund,
 * "Westfalenstadion-153-Traeger-Westseite-Nord.jpg", "-154-", "-160-", "-167-".
 */
import { Part, type V3 } from './mesh'
import { PALETTE, finish } from './palette'
import { bar, writeLods, type XY } from './milan-san-siro'
import { crs, face, nrm3, vadd, vlerp, vmul, vsub } from './seoul-world-cup-stadium'
import { Pen, strokes, type Pt } from './lettering'

const BEARING = 351.9

// ---------------------------------------------------------------------------
// Measured frame (DOM/DOP, metres; see the header).

const EX = 94.3 // west and east roof edge
const NY = 116.5 // north roof edge
const SY = 120.5 // south roof edge
const PX = 36.5 // roof opening, half width
const PN = 59, PS = -60 // roof opening, north and south lips
const PY = 66 // the pylon lines: where the long roofs end
const CX = 57 // the short roofs' half width, and the corner fans' centres
const CN = 80, CS = -84 // the corner fans' centres along the pitch
const TH = 0.6 // roof thickness

const zEW = (x: number) => 31.2 + 0.191 * (Math.abs(x) - PX)
const zN = (y: number) => 31.6 + 0.191 * (y - PN - 1)
const zS = (y: number) => 31.6 + 0.191 * (PS - y)
/** A corner fan's height. */
const zC = (x: number, y: number) => (y > 0 ? 35.9 + 0.187 * Math.hypot(Math.abs(x) - CX, Math.max(0, y - CN)) : 36.6 + 0.193 * Math.hypot(Math.abs(x) - CX, Math.max(0, CS - y)))
/** Roof height at a plan point: the four slabs fall inward, the corners are fans. */
function roofZ(x: number, y: number): number {
  const ax = Math.abs(x)
  if (ax >= CX && Math.abs(y) > PY) return zC(x, y)
  if (Math.abs(y) <= PY && ax >= PX) return zEW(x)
  return y > 0 ? zN(y) : zS(y)
}

// Facade levels.
const F0 = 34.7 // fascia, bottom
const F1 = 38.5 // fascia, top = sill of the glazed ribbon
const Q = 26.5 // springing of the raking soffit
const DECK = 35.2 // the gangway behind the top rows
const G_TOP = 44.8 // girders' top chord, centre line
const HEAD = 69 // pylon heads

type Side = 'E' | 'W' | 'N' | 'S'
/** A side's local frame: u to the viewer's right, d outward from the pitch centre, z up. */
const at = (s: Side, u: number, d: number, z: number): V3 =>
  s === 'E' ? [d, u, z] : s === 'W' ? [-d, -u, z] : s === 'N' ? [-u, d, z] : [u, -d, z]
const dir = (s: Side, u: number, d: number, z: number): V3 => at(s, u, d, z)
const EDGE: Record<Side, number> = { E: EX, W: EX, N: NY, S: SY }

/** A quad in a side's frame, facing (nu, nd, nz). */
const lface = (p: Part, s: Side, pts: V3[], n: V3) => face(p, pts.map(([u, d, z]) => at(s, u, d, z)), dir(s, n[0], n[1], n[2]))

/** A box in a side's frame. `open` names faces to leave out: b(ack), f(ront), t(op), u(nderside), l(eft), r(ight). */
function lbox(p: Part, s: Side, u0: number, u1: number, d0: number, d1: number, z0: number, z1: number, open = 'bu') {
  const q = (n: V3, pts: V3[]) => lface(p, s, pts, n)
  if (!open.includes('f')) q([0, 1, 0], [[u0, d1, z0], [u1, d1, z0], [u1, d1, z1], [u0, d1, z1]])
  if (!open.includes('b')) q([0, -1, 0], [[u0, d0, z0], [u1, d0, z0], [u1, d0, z1], [u0, d0, z1]])
  if (!open.includes('t')) q([0, 0, 1], [[u0, d0, z1], [u1, d0, z1], [u1, d1, z1], [u0, d1, z1]])
  if (!open.includes('u')) q([0, 0, -1], [[u0, d0, z0], [u1, d0, z0], [u1, d1, z0], [u0, d1, z0]])
  if (!open.includes('l')) q([-1, 0, 0], [[u0, d0, z0], [u0, d1, z0], [u0, d1, z1], [u0, d0, z1]])
  if (!open.includes('r')) q([1, 0, 0], [[u1, d0, z0], [u1, d1, z0], [u1, d1, z1], [u1, d0, z1]])
}

/** A smooth-shaded open tube from A to B with few sides: cheap round members. */
function tubeRod(p: Part, A: V3, B: V3, r: number, sides: number) {
  const t = nrm3(vsub(B, A)), s = nrm3(crs(t, Math.abs(t[2]) > 0.9 ? [1, 0, 0] : [0, 0, 1])), u = crs(s, t)
  const n = Array.from({ length: sides }, (_, k) => { const a = ((k + 0.5) / sides) * 2 * Math.PI; return vadd(vmul(s, Math.cos(a)), vmul(u, Math.sin(a))) })
  for (let k = 0; k < sides; k++) {
    const j = (k + 1) % sides, a = vadd(A, vmul(n[k], r)), b = vadd(A, vmul(n[j], r)), c = vadd(B, vmul(n[j], r)), d = vadd(B, vmul(n[k], r))
    p.tri(a, b, c, undefined, undefined, undefined, [n[k], n[j], n[j]])
    p.tri(a, c, d, undefined, undefined, undefined, [n[k], n[j], n[k]])
  }
}

/** A closed slab over a convex plan polygon, its top at z(x, y), `th` thick. */
function slab(p: Part, poly: XY[], z: (x: number, y: number) => number, th: number, skip: number[] = []) {
  const top = poly.map(([x, y]) => [x, y, z(x, y)] as V3), bot = top.map((q) => [q[0], q[1], q[2] - th] as V3)
  face(p, top, [0, 0, 1])
  face(p, bot, [0, 0, -1])
  const c = poly.reduce((a, b) => [a[0] + b[0] / poly.length, a[1] + b[1] / poly.length] as XY, [0, 0] as XY)
  for (let i = 0; i < poly.length; i++) {
    if (skip.includes(i)) continue
    const j = (i + 1) % poly.length
    const e: XY = [poly[j][0] - poly[i][0], poly[j][1] - poly[i][1]]
    let n: V3 = [e[1], -e[0], 0]
    if (n[0] * (poly[i][0] - c[0]) + n[1] * (poly[i][1] - c[1]) < 0) n = [-n[0], -n[1], 0]
    face(p, [bot[i], bot[j], top[j], top[i]], n)
  }
}

// ---------------------------------------------------------------------------
// The outline: four straights and four corners of five facets each.

type OV = { sx: number; sy: number; a: number }
const SEG = 5
/** Outline vertices, counter-clockwise from the south-east corner's south end. */
const OUTLINE: OV[] = []
for (const [sx, sy, rev] of [[1, -1, true], [1, 1, false], [-1, 1, true], [-1, -1, false]] as [number, number, boolean][])
  for (let k = 0; k <= SEG; k++) OUTLINE.push({ sx, sy, a: (rev ? SEG - k : k) / SEG * Math.PI / 2 })
/** An outline vertex pushed `o` outward (negative: inward). */
const oxy = (v: OV, o: number): XY => [
  v.sx * (CX + (EX - CX + o) * Math.cos(v.a)),
  v.sy > 0 ? CN + (NY - CN + o) * Math.sin(v.a) : CS - (CS + SY + o) * Math.sin(v.a),
]
/** Outline segments; the long straights are cut at the pylon lines, where the roof steps. */
type Seg = { a: (o: number) => XY; b: (o: number) => XY; kind: 'EW' | 'N' | 'S' | 'CN' | 'CS'; sx: number }
const SEGS: Seg[] = []
OUTLINE.forEach((v, i) => {
  const w = OUTLINE[(i + 1) % OUTLINE.length]
  const A = (o: number) => oxy(v, o), B = (o: number) => oxy(w, o)
  if (v.sx === w.sx && v.sy !== w.sy) {
    const s = v.sy, cut = (t: number) => (o: number): XY => [v.sx * (EX + o), t]
    SEGS.push({ a: A, b: cut(s * PY), kind: s > 0 ? 'CN' : 'CS', sx: v.sx })
    SEGS.push({ a: cut(s * PY), b: cut(-s * PY), kind: 'EW', sx: v.sx })
    SEGS.push({ a: cut(-s * PY), b: B, kind: s > 0 ? 'CS' : 'CN', sx: v.sx })
  } else if (v.sx !== w.sx) SEGS.push({ a: A, b: B, kind: v.sy > 0 ? 'N' : 'S', sx: 0 })
  else SEGS.push({ a: A, b: B, kind: v.sy > 0 ? 'CN' : 'CS', sx: v.sx })
})
const RIB_TOP = { EW: 42.0, N: 42.1, S: 42.85, CN: 42.6, CS: 43.45 }

// ---------------------------------------------------------------------------
// Lettering: the signs' plain bold capitals, cap height 1.

const GLYPH: Record<string, { w: number; draw: (p: Pen) => void }> = {
  S: { w: 0.72, draw: (p) => { p.moveTo([0.7, 0.78]).lineTo([0.56, 0.91]).lineTo([0.18, 0.91]).lineTo([0.05, 0.76]).lineTo([0.16, 0.55]).lineTo([0.56, 0.45]).lineTo([0.67, 0.25]).lineTo([0.54, 0.09]).lineTo([0.14, 0.09]).lineTo([0, 0.23]) } },
  I: { w: 0.1, draw: (p) => { p.moveTo([0.05, 0]).lineTo([0.05, 1]) } },
  G: { w: 0.8, draw: (p) => { p.moveTo([0.74, 0.76]).lineTo([0.56, 0.91]).lineTo([0.24, 0.91]).lineTo([0.05, 0.7]).lineTo([0.05, 0.3]).lineTo([0.24, 0.09]).lineTo([0.58, 0.09]).lineTo([0.74, 0.24]).lineTo([0.74, 0.46]).lineTo([0.44, 0.46]) } },
  N: { w: 0.75, draw: (p) => { p.moveTo([0.07, 0]).lineTo([0.07, 1]).moveTo([0.1, 0.92]).lineTo([0.65, 0.08]).moveTo([0.68, 0]).lineTo([0.68, 1]) } },
  A: { w: 0.8, draw: (p) => { p.moveTo([0.03, 0]).lineTo([0.4, 0.97]).lineTo([0.77, 0]).moveTo([0.2, 0.3]).lineTo([0.6, 0.3]) } },
  L: { w: 0.6, draw: (p) => { p.moveTo([0.07, 1]).lineTo([0.07, 0.09]).lineTo([0.6, 0.09]) } },
  D: { w: 0.75, draw: (p) => { p.moveTo([0.07, 0.09]).lineTo([0.42, 0.09]).lineTo([0.68, 0.32]).lineTo([0.68, 0.68]).lineTo([0.42, 0.91]).lineTo([0.07, 0.91]).lineTo([0.07, 0.09]) } },
  U: { w: 0.75, draw: (p) => { p.moveTo([0.07, 1]).lineTo([0.07, 0.28]).lineTo([0.22, 0.09]).lineTo([0.53, 0.09]).lineTo([0.68, 0.28]).lineTo([0.68, 1]) } },
  P: { w: 0.7, draw: (p) => { p.moveTo([0.07, 0]).lineTo([0.07, 0.91]).lineTo([0.48, 0.91]).lineTo([0.64, 0.77]).lineTo([0.64, 0.57]).lineTo([0.48, 0.43]).lineTo([0.09, 0.43]) } },
  R: { w: 0.75, draw: (p) => { p.moveTo([0.07, 0]).lineTo([0.07, 0.91]).lineTo([0.5, 0.91]).lineTo([0.65, 0.78]).lineTo([0.65, 0.6]).lineTo([0.5, 0.46]).lineTo([0.09, 0.46]).moveTo([0.42, 0.46]).lineTo([0.7, 0]) } },
  K: { w: 0.75, draw: (p) => { p.moveTo([0.07, 0]).lineTo([0.07, 1]).moveTo([0.7, 1]).lineTo([0.12, 0.42]).moveTo([0.3, 0.6]).lineTo([0.72, 0]) } },
  B: { w: 0.72, draw: (p) => { p.moveTo([0.07, 0.09]).lineTo([0.07, 0.91]).lineTo([0.48, 0.91]).lineTo([0.6, 0.73]).lineTo([0.48, 0.52]).lineTo([0.09, 0.52]).moveTo([0.48, 0.52]).lineTo([0.65, 0.31]).lineTo([0.52, 0.09]).lineTo([0.07, 0.09]) } },
  O: { w: 0.82, draw: (p) => { p.moveTo([0.41, 0.09]).lineTo([0.66, 0.2]).lineTo([0.76, 0.5]).lineTo([0.66, 0.8]).lineTo([0.41, 0.91]).lineTo([0.16, 0.8]).lineTo([0.06, 0.5]).lineTo([0.16, 0.2]).lineTo([0.41, 0.09]) } },
  E: { w: 0.62, draw: (p) => { p.moveTo([0.62, 0.91]).lineTo([0.07, 0.91]).lineTo([0.07, 0.09]).lineTo([0.62, 0.09]).moveTo([0.09, 0.5]).lineTo([0.56, 0.5]) } },
  M: { w: 0.92, draw: (p) => { p.moveTo([0.07, 0]).lineTo([0.07, 1]).moveTo([0.1, 0.94]).lineTo([0.46, 0.3]).lineTo([0.82, 0.94]).moveTo([0.85, 1]).lineTo([0.85, 0]) } },
  // the sponsor's round mark: a ring with two bars in it
  '@': { w: 1.3, draw: (p) => { p.circle([0.65, 0.5], 0.62, 0.62, 12); p.moveTo([0.48, 0.2]).lineTo([0.58, 0.74]).moveTo([0.74, 0.2]).lineTo([0.84, 0.74]).lineTo([0.44, 0.74]) } },
}
/** Lay a line out, centred on u = 0, letters `h` high; returns the paths in letter units and the half width. */
function layout(text: string, gap = 0.24, space = 0.55) {
  const pen = new Pen()
  let u = 0
  for (const ch of text) {
    if (ch === ' ') { u += space; continue }
    const g = GLYPH[ch], q = new Pen()
    g.draw(q)
    pen.add(q, u)
    u += g.w + gap
  }
  const half = (u - gap) / 2
  return { paths: pen.paths.map((p: Pt[]) => p.map(([a, b]: Pt) => [a - half, b] as Pt)), half }
}

// ---------------------------------------------------------------------------
// The north roof's BVB 09 emblem, left white between the solar panels
// (traced from the orthophoto, true metres).

const inPoly = (poly: XY[], x: number, y: number) => {
  let c = false
  for (let i = 0, j = poly.length - 1; i < poly.length; j = i++)
    if (poly[i][1] > y !== poly[j][1] > y && x < ((poly[j][0] - poly[i][0]) * (y - poly[i][1])) / (poly[j][1] - poly[i][1]) + poly[i][0]) c = !c
  return c
}
const RING: XY[][] = [
  [[-16.5, 115], [-21, 111], [-26, 106.5], [-29.5, 101.5], [-31.8, 96.5], [-33.3, 91], [-33.6, 86.5]],
  [[16.5, 115], [21.3, 110.5], [26, 105.5], [29.7, 100], [31.6, 94], [33, 86.5]],
  [[-31.6, 76.2], [-28.7, 71], [-25.2, 66], [-21.3, 60.6]],
  [[31.4, 76.2], [28.2, 71], [24.4, 66], [20.7, 60.6]],
]
const ringQuads: XY[][] = RING.flatMap((l) => l.slice(0, -1).map((p, i) => {
  const q = l[i + 1], L = Math.hypot(q[0] - p[0], q[1] - p[1]), nx = -(q[1] - p[1]) / L * 1.1, ny = (q[0] - p[0]) / L * 1.1
  return [[p[0] + nx, p[1] + ny], [p[0] - nx, p[1] - ny], [q[0] - nx, q[1] - ny], [q[0] + nx, q[1] + ny]] as XY[]
}))
const R4 = (x0: number, x1: number, y0: number, y1: number): XY[] => [[x0, y0], [x1, y0], [x1, y1], [x0, y1]]
/** The letters as convex pieces. */
const LETTERS: XY[][] = [
  // V
  [[-11.9, 113], [-6.9, 113], [-1.6, 96.5], [-5.6, 91]], [[6.3, 113], [11.2, 113], [4.9, 91], [1.2, 96.5]],
  [[-6.6, 96.5], [6, 96.5], [3, 86.5], [-4.4, 86.5]],
  // the two Bs
  ...[-25.1, 9.9].flatMap((x) => [
    R4(x, x + 5.1, 86.5, 98.6), R4(x + 5.1, x + 9.6, 95, 98.6), R4(x + 5.1, x + 9.6, 86.5, 87.5),
    [[x + 9.6, 86.5], [x + 14.6, 86.5], [x + 14.6, 95.4], [x + 12, 98.6], [x + 9.6, 98.6]] as XY[],
  ]),
  // 0 and 9
  R4(-9.5, -6.9, 61.7, 75), R4(-4.6, -2.1, 61.7, 75), R4(-6.9, -4.6, 73.5, 75), R4(-6.9, -4.6, 61.7, 63.3),
  R4(1.5, 4, 66.4, 75), R4(6.3, 8.8, 61.7, 75), R4(4, 6.3, 73.5, 75), R4(4, 6.3, 66.4, 69), R4(1.5, 6.3, 61.7, 64),
]
const SOLAR_N: [number, number, number, number][] = [
  [-46.8, 46.2, 111.3, 114.6], [-46.8, 46.2, 97.1, 110.5], [-46.8, 46.2, 86.6, 96],
  [-46.8, 46.2, 67.3, 75.9], [-34.6, 34, 60.9, 67.3],
  // the few panels under the girder that draw the Bs' feet and the ring
  [-25, -20.1, 79.6, 86.6], [-20.1, -15.8, 83.4, 86.6], [-15.8, -10.6, 79.6, 86.6],
  [10, 14.9, 79.6, 86.6], [14.9, 19.6, 83.4, 86.6], [19.6, 24.5, 79.6, 86.6],
]

function build(detail: boolean) {
  const concrete = new Part(), roof = new Part(), steel = new Part(), yellow = new Part(), dark = new Part(), win = new Part()
  const SIDES: Side[] = ['E', 'N', 'W', 'S']

  // --- The roof: four slabs falling to the pitch, four corner fans.
  for (const s of [-1, 1]) slab(roof, [[s * PX, -PY], [s * EX, -PY], [s * EX, PY], [s * PX, PY]], (x) => zEW(x), TH)
  for (const s of [-1, 1]) {
    const z = s > 0 ? (_: number, y: number) => zN(y) : (_: number, y: number) => zS(y)
    const lip = s > 0 ? PN : PS, edge = s > 0 ? NY : -SY
    slab(roof, [[-PX, lip], [PX, lip], [PX, s * PY], [-PX, s * PY]], z, TH)
    slab(roof, [[-CX, s * PY], [CX, s * PY], [CX, edge], [-CX, edge]], z, TH)
    // curtains closing the steps between the slabs
    for (const t of [-1, 1]) {
      const c = s > 0 ? CN : -CS
      slab(dark, [[t * (PX + 0.1), s * (PY - 0.1)], [t * (CX - 0.15), s * (PY - 0.1)], [t * (CX - 0.15), s * (PY + 0.5)], [t * (PX + 0.1), s * (PY + 0.5)]], (x) => Math.max(zEW(x) - 0.15, zN(PY) + 0.1), 3.6)
      slab(roof, [[t * CX, s * PY], [t * (CX + 0.6), s * PY], [t * (CX + 0.6), s * c], [t * CX, s * c]], () => (s > 0 ? 35.8 : 36.5), 4.4)
    }
  }
  const angles = Array.from({ length: SEG + 1 }, (_, k) => (k / SEG) * (Math.PI / 2))
  for (const sx of [-1, 1]) for (const sy of [-1, 1]) {
    const cy = sy > 0 ? CN : CS
    slab(roof, [[sx * CX, sy * PY], [sx * EX, sy * PY], [sx * EX, cy], [sx * CX, cy]], zC, TH, [2])
    for (let k = 0; k < SEG; k++) slab(roof, [[sx * CX, cy], oxy({ sx, sy, a: angles[k] }, 0), oxy({ sx, sy, a: angles[k + 1] }, 0)], zC, TH, [0, 2])
    // the fans' two dark joints
    for (const r of [8.5, 21]) {
      const w = detail ? 0.28 : 0.45
      const P = (a: number, q: number): XY => { const e = oxy({ sx, sy, a }, 0), k = q / (EX - CX); return [sx * CX + (e[0] - sx * CX) * k, cy + (e[1] - cy) * k] }
      const line = (a: XY, b: XY, c: XY, d: XY) => face(dark, [a, b, c, d].map(([x, y]) => [x, y, roofZ(x, y) + 0.12] as V3), [0, 0, 1])
      line([sx * (CX + r - w), sy * (PY + 1)], [sx * (CX + r + w), sy * (PY + 1)], P(0, r + w), P(0, r - w))
      for (let k = 0; k < SEG; k++) line(P(angles[k], r - w), P(angles[k], r + w), P(angles[k + 1], r + w), P(angles[k + 1], r - w))
    }
    // the raised pale gutter beams on the pylon lines
    const beam = (a: XY, b: XY, lo: (p: XY) => number, hi: (p: XY) => number, wv: XY) => {
      const q: XY[] = [a, b, [b[0] + wv[0], b[1] + wv[1]], [a[0] + wv[0], a[1] + wv[1]]]
      const z = q.map((_, i) => (i === 0 || i === 3 ? a : b))
      const T = q.map((p, i) => [p[0], p[1], hi(z[i])] as V3), B = q.map((p, i) => [p[0], p[1], lo(z[i])] as V3)
      const m = vlerp(T[0], T[2], 0.5)
      face(roof, T, [0, 0, 1])
      face(roof, B, [0, 0, -1])
      for (let i = 0; i < 4; i++) { const j = (i + 1) % 4, c = vlerp(T[i], T[j], 0.5); face(roof, [B[i], B[j], T[j], T[i]], [c[0] - m[0], c[1] - m[1], 0]) }
    }
    beam([sx * CX, sy * (PY - 0.3)], [sx * (EX - 0.2), sy * (PY - 0.3)], ([x]) => zEW(x) - 0.5, ([x]) => roofZ(x, sy * (PY + 0.1)) + 0.45, [0, sy * 1.1])
    beam([sx * (CX - 0.4), cy], [sx * (CX - 0.4), sy > 0 ? NY - 0.2 : -SY + 0.2], ([, y]) => roofZ(0, y) - 0.5, ([, y]) => roofZ(sx * (CX + 0.1), y) + 0.4, [sx * 1.0, 0])
  }
  // expansion joints along the slabs
  const joint = (x0: number, x1: number, y0: number, y1: number) =>
    face(dark, [[x0, y0], [x1, y0], [x1, y1], [x0, y1]].map(([x, y]) => [x, y, roofZ(x, y) + 0.12] as V3), [0, 0, 1])
  const jw = detail ? 0.2 : 0.35
  for (const s of [-1, 1]) joint(s * 75 - jw, s * 75 + jw, -65.4, 65.4)
  joint(-56, 56, -97.6 - jw, -97.6 + jw)

  // --- Solar panels: the long roofs' two fields each and the north's.
  const panel = (x0: number, x1: number, y0: number, y1: number, lift = 0.1) =>
    face(dark, [[x0, y0], [x1, y0], [x1, y1], [x0, y1]].map(([x, y]) => [x, y, (y > PY - 7 && Math.abs(x) <= CX && (Math.abs(x) < PX || y > PY) ? zN(y) : roofZ(x, y)) + lift] as V3), [0, 0, 1])
  for (const s of [-1, 1]) for (let r = 0; r < 10; r++) {
    const y0 = -47.4 + r * 10.62, y1 = y0 + 9.6
    const cols: XY[] = detail
      ? [[37.8, 40.6], [41.6, 44.4], [46.2, 49.4], [62, 68], [68.6, 74.5], [75.5, 81], [81.6, 87]]
      : [[37.9, 43], [44.2, 49.3], [62, 74.3], [75.7, 87]]
    for (const [a, b] of cols) panel(Math.min(s * a, s * b), Math.max(s * a, s * b), y0, y1)
  }
  if (detail) {
    // panel by panel: 1.1 x 0.8 m cells, merged into runs, the emblem left out
    const white = (x: number, y: number) => ringQuads.some((q) => inPoly(q, x, y)) || LETTERS.some((q) => inPoly(q, x, y))
    for (const [x0, x1, y0, y1] of SOLAR_N) {
      const nx = Math.round((x1 - x0) / 1.1), ny = Math.max(2, Math.round((y1 - y0) / 0.78)), w = (x1 - x0) / nx, h = (y1 - y0) / ny
      const on = Array.from({ length: ny }, (_, j) => Array.from({ length: nx }, (_, i) => !white(x0 + (i + 0.5) * w, y0 + (j + 0.5) * h)))
      for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) {
        if (!on[j][i]) continue
        let a = i
        while (a + 1 < nx && on[j][a + 1]) a++
        let b = j
        while (b + 1 < ny && on[b + 1].slice(i, a + 1).every((v) => v)) b++
        for (let q = j; q <= b; q++) for (let k = i; k <= a; k++) on[q][k] = false
        panel(x0 + i * w, x0 + (a + 1) * w, y0 + j * h, y0 + (b + 1) * h)
      }
    }
  } else {
    for (const [x0, x1, y0, y1] of SOLAR_N) panel(x0, x1, y0, y1, 0.06)
    for (const q of [...ringQuads, ...LETTERS]) face(roof, q.map(([x, y]) => [x, y, zN(y) + 0.12] as V3), [0, 0, 1])
  }

  // --- The yellow lip under the opening's edge.
  {
    const lip = (x0: number, x1: number, y0: number, y1: number, z0: number, z1: number) =>
      slab(yellow, [[x0, y0], [x1, y0], [x1, y1], [x0, y1]], () => z1, z1 - z0)
    for (const s of [-1, 1]) lip(Math.min(s * (PX + 0.2), s * (PX + 0.7)), Math.max(s * (PX + 0.2), s * (PX + 0.7)), PS + 0.8, PN - 0.8, 29.2, 30.35)
    lip(-PX, PX, PN + 0.2, PN + 0.7, 29.4, 30.6)
    lip(-PX, PX, PS - 0.7, PS - 0.2, 27.9, 30.75) // the banner "Gelbe Wand - Südtribüne Dortmund" (lettering left out)
  }

  // --- The four girders: one top chord on fans of raking struts.
  {
    const strut = (A: V3, B: V3, r: number) => (detail ? bar(steel, A, B, r * 1.6, r * 1.6, [0.3, 0.2, 1], false) : tubeRod(steel, A, B, r * 1.2, 3))
    const girder = (A: XY, B: XY, nodes: number[]) => {
      const L = Math.hypot(B[0] - A[0], B[1] - A[1]), t: XY = [(B[0] - A[0]) / L, (B[1] - A[1]) / L], m: XY = [-t[1], t[0]]
      bar(steel, [A[0], A[1], G_TOP], [B[0], B[1], G_TOP], detail ? 0.95 : 1.15, detail ? 0.95 : 1.15, [0, 0, 1], true)
      const n = nodes.length - 1
      for (let k = 0; k <= n; k++) {
        const P: XY = [A[0] + t[0] * nodes[k], A[1] + t[1] * nodes[k]]
        const foot = (a: number, b: number): V3 => {
          const x = P[0] + t[0] * a + m[0] * b, y = P[1] + t[1] * a + m[1] * b
          return [x, y, roofZ(x, y) - 0.3]
        }
        for (const b of [-2.8, 2.8]) {
          for (const a of [-4.75, 4.75]) if ((detail || a * b > 0) && !(k === 0 && a < 0) && !(k === n && a > 0)) strut([P[0], P[1], G_TOP], foot(a, b), detail ? 0.34 : 0.36)
          if (k === 0 || k === n) strut([P[0], P[1], G_TOP], foot(k === 0 ? 0.3 : -0.3, b), detail ? 0.32 : 0.36)
        }
      }
    }
    for (const s of [-1, 1]) girder([s * CX, -PY], [s * CX, PY], [0, 10, 24, 38, 52, 66, 80, 94, 108, 122, 132])
    const short = Array.from({ length: 11 }, (_, k) => k * 11.24)
    for (const y of [78, -79]) girder([-CX + 0.8, y], [CX - 0.8, y], short)
  }

  // --- The eight pylons: a box mast on the roof's edge; a tie to the
  // girder's end and a beam from there down to the roof; an outrigger with
  // its stay from the head down to a foot at the wall.
  {
    type Py = { s: Side; u: number; d: number; tip: number; land: number; q: number }
    const P: Py[] = []
    for (const s of SIDES) for (const t of [-1, 1]) {
      const ew = s === 'E' || s === 'W'
      P.push({ s, u: t * (ew ? 66.9 : 56.6), d: EDGE[s] + (ew ? 0.6 : 0.9), tip: ew ? CX : s === 'N' ? 78 : 79, land: ew ? 78 : s === 'N' ? 100.8 : 104.8, q: t })
    }
    for (const { s, u, d, tip, land, q } of P) {
      const A = (d1: number, z: number, u1 = u): V3 => at(s, u1, d1, z)
      const rz = (d1: number) => { const v = A(d1, 0); return roofZ(v[0] * 1.004, v[1] * 1.004) }
      const upV = dir(s, 0, 1, 0)
      const w = 2.7
      // concrete pier, mast, chamfered head
      lbox(concrete, s, u - 1.1, u + 1.1, EDGE[s] - 6.2, d + 0.9, 0, 35, 'bu')
      bar(yellow, A(d, 34), A(d, HEAD - 2.4), w, 2.4, upV, true)
      {
        const r = (z: number, a: number, b: number): V3[] => [[-a, -b], [a, -b], [a, b], [-a, b]].map(([x, y]) => at(s, u + x, d + y, z))
        const lo = r(HEAD - 2.4, w / 2, 1.2), hi = r(HEAD, 0.75, 0.75)
        face(yellow, hi, [0, 0, 1])
        for (let k = 0; k < 4; k++) { const j = (k + 1) % 4, c = vlerp(lo[k], lo[j], 0.5), o = A(d, 0); face(yellow, [lo[k], lo[j], hi[j], hi[k]], [c[0] - o[0], c[1] - o[1], 0.6]) }
      }
      const rod = (a: V3, b: V3, r: number) => tubeRod(yellow, a, b, detail ? r : r * 1.15, detail ? 8 : 4)
      const TIP = 45.4, head = HEAD - 1.7
      const node = d + 17, NZ = 38.2
      rod(A(d - 0.8, head), A(tip + 0.2, TIP), 0.55) // tie to the girder's end
      bar(yellow, A(tip - 0.4, TIP + 0.1), A(land, rz(land) - 0.3), 1.15, 1.3, [0, 0, 1], true) // beam down to the roof
      const m = 0.62
      rod(A(d - 0.8, head - 1.6), A(tip + (land - tip) * m, TIP + (rz(land) - TIP) * m), 0.36) // second tie
      bar(yellow, A(d + 0.6, NZ), A(node + 0.6, NZ), 1.15, 1.3, [0, 0, 1], true) // outrigger
      rod(A(d + 0.8, head - 0.8), A(node, NZ), 0.55)
      rod(A(node, NZ), A(d + 3, 3), 0.55)
      lbox(yellow, s, u - 0.85, u + 0.85, d + 2.1, d + 3.9, 0, s === 'E' ? 9.6 : s === 'N' ? 7.4 : 3.6, 'u')
      const bu = u - q * 16.8
      bar(yellow, A(node - 0.3, NZ), A(EDGE[s] - 0.2, F1 - 0.1, bu), 0.62, 0.62, [0, 0, 1], false) // plan brace
      if (detail) {
        rod(A(d, 53, u - q * 1.2), A(EDGE[s] - 0.2, F1 - 0.1, bu), 0.24)
        for (const k of [0.33, 0.62]) { const dd = tip + (land - tip) * k, zz = TIP + (rz(land) - TIP) * k; bar(yellow, A(dd, rz(dd) - 0.2), A(dd, zz), 0.34, 0.34, upV, false) }
      }
    }
  }

  // --- Fascia, glazed ribbon, raking soffit, the wall behind the galleries
  // and, inside, the gangway wall behind the top rows. All the way round.
  const P3 = (q: XY, z: number): V3 => [q[0], q[1], z]
  for (const g of SEGS) {
    const a0 = g.a(0), b0 = g.b(0), o: V3 = [b0[1] - a0[1], a0[0] - b0[0], 0], inn: V3 = [-o[0], -o[1], 0]
    const strip = (p: Part, oa: number, za: number, ob: number, zb: number, n: V3) => face(p, [P3(g.a(oa), za), P3(g.b(oa), za), P3(g.b(ob), zb), P3(g.a(ob), zb)], n)
    const L = Math.hypot(b0[0] - a0[0], b0[1] - a0[1]), top = RIB_TOP[g.kind]
    const tilt: V3 = [o[0] / L, o[1] / L, -0.6]
    strip(roof, 0, F0, 0, F1, o)
    strip(roof, 0, F1, -0.35, F1, [0, 0, 1])
    strip(dark, -0.35, F1, -0.35, top, o)
    strip(steel, 0, F0, -0.9, F0, [0, 0, -1])
    strip(steel, -0.9, F0, -5.8, Q, tilt)
    strip(dark, -5.8, 0, -5.8, Q, o)
    // inside
    strip(steel, -6.85, 0, -6.85, DECK, inn)
    strip(steel, -6.85, DECK, -1.2, DECK, [0, 0, 1])
    strip(steel, -1.2, DECK, -1.2, top - 0.1, inn)
    // the ribbon's pale posts
    const bays = Math.max(1, Math.round(L / 11)), fine = detail ? 3 : 1, N = bays * fine
    for (let k = 0; k < N; k++) {
      const big = k % fine === 0, w = big ? 0.32 : 0.12, dep = big ? -0.05 : -0.2, t = k / N
      const c = (oo: number, e: number): XY => { const A = g.a(oo), B = g.b(oo), T = t + e / L; return [A[0] + (B[0] - A[0]) * T, A[1] + (B[1] - A[1]) * T] }
      const e0 = big && k === 0 ? 0 : -w, z1 = top - 0.05
      if (!detail) { face(roof, [P3(c(-0.25, e0), F1), P3(c(-0.25, w), F1), P3(c(-0.25, w), z1), P3(c(-0.25, e0), z1)], o); continue }
      const mp = big ? roof : steel
      face(mp, [P3(c(dep, e0), F1), P3(c(dep, w), F1), P3(c(dep, w), z1), P3(c(dep, e0), z1)], o)
      const along: V3 = [b0[0] - a0[0], b0[1] - a0[1], 0]
      face(mp, [P3(c(dep, w), F1), P3(c(-0.35, w), F1), P3(c(-0.35, w), z1), P3(c(dep, w), z1)], along)
      face(mp, [P3(c(dep, e0), F1), P3(c(-0.35, e0), F1), P3(c(-0.35, e0), z1), P3(c(dep, e0), z1)], [-along[0], -along[1], 0])
    }
  }

  // --- West and east: pale piers in pairs round open stairs, glazed office
  // bands between them, steel rakers under the overhang.
  const stair = (s: Side, u0: number, u1: number, d: number, z0: number, z1: number) => {
    // an open stair behind its grille: a lit slot with zigzag flights
    lface(win, s, [[u0, d, z0], [u1, d, z0], [u1, d, z1], [u0, d, z1]], [0, 1, 0])
    if (!detail) return
    const n = Math.max(3, Math.round((z1 - z0) / 4.4)), h = (z1 - z0) / n
    for (let k = 0; k < n; k++) {
      const z = z0 + k * h, f = k % 2
      lbox(steel, s, u0, u1, d - 0.2, d + 0.12, z - (k ? 0.14 : 0), z + 0.14, 'bl r')
      bar(steel, at(s, f ? u1 - 0.4 : u0 + 0.4, d + 0.1, z + 0.2), at(s, f ? u0 + 0.4 : u1 - 0.4, d + 0.1, z + h - 0.2), 0.2, 0.34, [0, 0, 1], true)
    }
    lbox(steel, s, (u0 + u1) / 2 - 0.09, (u0 + u1) / 2 + 0.09, d - 0.2, d + 0.18, z0, z1, 'btu')
  }
  for (const s of ['E', 'W'] as Side[]) {
    const D = EX, T = 25.6
    for (const m of [-1, 1]) {
      const M = (a: number, b: number): [number, number] => (m > 0 ? [a, b] : [-b, -a])
      for (const [a, b] of [[6.6, 10.4], [17, 21], [45, 52], [58, 61.6]]) { const [u0, u1] = M(a, b); lbox(concrete, s, u0, u1, D - 6, D - 2.8, 0, T) }
      for (const [a, b] of [[10.4, 17], [52, 58]]) {
        const [u0, u1] = M(a, b)
        stair(s, u0, u1, D - 4, !detail ? 0 : s === 'E' ? 8.6 : 4.4, 24)
        if (detail) lbox(concrete, s, u0, u1, D - 6, D - 3.9, 0, s === 'E' ? 8.6 : 4.4, 'bulr')
        lbox(concrete, s, u0, u1, D - 6, D - (detail ? 3.6 : 3.96), 24, T, detail ? 'blr' : 'bulr')
      }
      const [u0, u1] = M(21, 45)
      offices(s, u0, u1)
    }
    offices(s, -6.6, 6.6)
    function offices(sd: Side, u0: number, u1: number) {
      for (const [z0, z1] of [[24.4, T], [20.2, 21.2], [15.9, 16.9], [10.6, 12]]) lbox(concrete, sd, u0, u1, D - 6, D - 3, z0, z1, 'blr')
      for (const [z0, z1] of [[21.2, 24.4], [16.9, 20.2]]) lbox(dark, sd, u0, u1, D - 6, D - 4, z0, z1, 'btulr')
      if (detail) {
        for (let k = 1, n = Math.round((u1 - u0) / 4); k < n; k++) {
          const u = u0 + ((u1 - u0) * k) / n
          lbox(concrete, sd, u - 0.14, u + 0.14, D - 4.2, D - 3.8, 16.9, 24.4, 'btu')
          if (k % 3 === 0) lbox(concrete, sd, u - 0.4, u + 0.4, D - 4.5, D - 3.5, 0, 15.9, 'btu')
        }
        for (const z of [21.2, 16.9]) { lbox(steel, sd, u0, u1, D - 3.15, D - 3.02, z + 0.95, z + 1.1, '') ; for (let k = 0, n = Math.round((u1 - u0) / 3); k <= n; k++) { const u = u0 + 0.1 + ((u1 - u0 - 0.2) * k) / n; lbox(steel, sd, u - 0.06, u + 0.06, D - 3.14, D - 3.04, z, z + 0.95, 'tu') } }
      }
    }
    // rakers
    for (const u of [-63, -49, -35, -21, -7, 7, 21, 35, 49, 63]) {
      const a = at(s, u, D - 5.6, Q - 1.2), b = at(s, u, D - 0.7, F0 + 0.1)
      if (detail) bar(dark, a, b, 0.7, 0.9, dir(s, 0, 0, 1), false)
      else tubeRod(steel, a, b, 0.75, 4)
    }
    if (detail) for (let k = 0; k < 9; k++) for (const q of [-1, 1]) bar(dark, at(s, -56 + 14 * k + q * 6.8, D - 4.4, 28.1), at(s, -56 + 14 * k + q * 0.3, D - 1.1, F0 - 0.5), 0.35, 0.35, dir(s, 0, 1, 0), false)
  }

  // --- North: two great glass bays over an undercroft, dark banners at the
  // ends, the pale lift block in the middle, a concrete beam over all.
  {
    const s: Side = 'N', D = 118, B = NY - 6
    lbox(concrete, s, -55.4, 55.4, B, D + 0.25, 30, 32.3, 'b')
    lbox(concrete, s, -8, 8, B, D, 0, 30, 'btu')
    if (detail) for (const u of [-4, 0, 4]) lbox(steel, s, u - 0.12, u + 0.12, D - 0.1, D + 0.1, 11, 30, 'btu')
    lbox(dark, s, -7, -1.6, D - 0.2, D + 0.2, 13, 18, 'b') // the video screen
    for (const m of [-1, 1]) {
      const M = (a: number, b: number): [number, number] => (m > 0 ? [a, b] : [-b, -a])
      const [e0, e1] = M(34.5, 55.4)
      lbox(concrete, s, e0, e1, B, D, 0, 30, 'btu')
      const [n0, n1] = M(36, 51.5)
      lbox(dark, s, n0, n1, D - 0.2, D + 0.3, 11.5, 29.8, 'b') // printed banner
      const [g0, g1] = M(8, 34.5)
      lbox(win, s, g0, g1, B, D - 1, 11.5, 30, 'btu lr'.replace(' ', ''))
      lbox(concrete, s, g0, g1, B, D - 0.5, 10.7, 11.5, 'blr')
      const nb = detail ? 6 : 3, nf = detail ? 5 : 3
      for (let k = 1; k < nb; k++) { const u = g0 + ((g1 - g0) * k) / nb; lbox(steel, s, u - 0.16, u + 0.16, D - 1.2, D - 0.75, 11.5, 30, 'btu') }
      for (let k = 1; k < nf; k++) { const z = 11.5 + (18.5 * k) / nf; lbox(steel, s, g0, g1, D - 1.2, D - 0.85, z - 0.2, z + 0.2, 'blr') }
      // splayed columns in the undercroft
      for (const u of [14.5, 27.5]) for (const q of detail ? [-1, 1] : [0]) bar(concrete, at(s, m * u, D - 1.6, 0.08), at(s, m * u + q * 1.5, D - 1.6, 11), 0.9, 0.9, dir(s, 0, 1, 0), false)
    }
  }

  // --- South: a concrete wall with four stair slots and three open portals,
  // yellow steps running up into the terrace.
  {
    const s: Side = 'S', D = SY - 0.25, B = SY - 6, H = F0 + 0.2
    const slots = [-40, -13.4, 13.4, 40], ports = [-26.7, 0, 26.7], sw = 2.4, pw = 4.1
    const cuts = [...slots.map((u) => [u - sw, u + sw]), ...ports.map((u) => [u - pw, u + pw])].sort((a, b) => a[0] - b[0])
    let u = -55.4
    for (const [a, b] of [...cuts, [55.4, 55.4]]) { lbox(concrete, s, u, a, B, D, 0, H, 'btu'); u = b }
    for (const c of slots) {
      lbox(concrete, s, c - sw, c + sw, B, D, 31.5, H, 'btlr')
      lbox(concrete, s, c - sw, c + sw, B, D, 0, 4, 'bulr')
      stair(s, c - sw, c + sw, D - 0.6, 4, 31.5)
    }
    for (const c of ports) {
      lbox(concrete, s, c - pw, c + pw, B, D, 31.5, H, 'btlr')
      lbox(concrete, s, c - pw, c + pw, B, D - 0.5, 20, 31.5, 'btlr')
      for (const z of [21, 24.7, 28.4]) lbox(dark, s, c - pw, c + pw, D - 1, D - 0.38, z, z + 2.3, 'blr')
      // the steps, a yellow ramp (stepped in the detail model)
      const n = detail ? 7 : 1
      if (n === 1) {
        lface(yellow, s, [[c - pw, D - 0.4, 2.4], [c + pw, D - 0.4, 2.4], [c + pw, B, 7.5], [c - pw, B, 7.5]], [0, 1, 1])
        lface(concrete, s, [[c - pw, D - 0.4, 0], [c + pw, D - 0.4, 0], [c + pw, D - 0.4, 2.4], [c - pw, D - 0.4, 2.4]], [0, 1, 0])
      } else for (let k = 0; k < n; k++) {
        const d1 = D - 0.4 - k * 0.78, z = 2.9 + k * 0.66
        lbox(yellow, s, c - pw, c + pw, d1 - 0.78, d1, k ? z - 0.66 : 0, z, 'bulr')
      }
    }
  }

  // --- The stair towers beside the corners, and the corners themselves:
  // open concrete decks on columns, glazed at the north-east (Borusseum).
  for (const s of SIDES) {
    const ew = s === 'E' || s === 'W'
    const D = ew ? 95.3 : s === 'N' ? 118 : 121.2
    const lo = s === 'E' ? 9 : s === 'N' ? 7.5 : 4
    for (const m of [-1, 1]) {
      // which end of the pitch this end of the facade looks to (E: u = y, W: u = -y)
      const south = s === 'S' || (s === 'E' && m < 0) || (s === 'W' && m > 0)
      const a = ew ? 68 : 57.7, b = ew ? (south ? 84.5 : 80.5) : 70
      const [u0, u1] = m > 0 ? [a, b] : [-b, -a], c = (u0 + u1) / 2
      lbox(concrete, s, u0, u1, D - (ew ? 7.4 : s === 'N' ? 11 : 9.9), D, 0, 28.2) // open at the back, inside the outer wall
      stair(s, c - 2.8, c + 2.8, D + 0.1, lo, 26.2)
      if (detail) lface(dark, s, [[u0 + 0.7, D - 6, 28.3], [u1 - 0.7, D - 6, 28.3], [u1 - 0.7, D - 0.7, 28.3], [u0 + 0.7, D - 0.7, 28.3]], [0, 0, 1])
      if (detail) for (const e of [-3, 3]) lbox(concrete, s, c + e - 0.2, c + e + 0.2, D - 0.1, D + 0.42, lo - 0.2, 26.4, 'b')
    }
  }
  const VOID = -5.8
  for (const sx of [-1, 1]) for (const sy of [-1, 1]) {
    const ne = sx > 0 && sy > 0
    const V = (k: number): OV => ({ sx, sy, a: angles[k] })
    const radial = (k: number): V3 => { const a = angles[k] + Math.PI / 4 / SEG; return [sx * Math.cos(a), sy * Math.sin(a), 0] }
    const cyl = (p: Part, k: number, o: number, z0: number, z1: number) => face(p, [P3(oxy(V(k), o), z0), P3(oxy(V(k + 1), o), z0), P3(oxy(V(k + 1), o), z1), P3(oxy(V(k), o), z1)], radial(k))
    const flat = (p: Part, k: number, o0: number, o1: number, z: number, up: number) => face(p, [P3(oxy(V(k), o0), z), P3(oxy(V(k + 1), o0), z), P3(oxy(V(k + 1), o1), z), P3(oxy(V(k), o1), z)], [0, 0, up])
    for (let k = 0; k < SEG; k++) {
      if (ne) {
        flat(concrete, k, VOID, -1.6, 9.6, -1)
        cyl(concrete, k, -1.6, 9.6, 10.6)
        flat(concrete, k, -1.6, -2, 10.6, 1)
        cyl(win, k, -2, 10.6, 33)
        for (const z of detail ? [12.2, 21, 24, 27, 30] : [23.4, 28.2]) { cyl(steel, k, -1.8, z - 0.2, z + 0.2); flat(steel, k, -1.8, -2, z + 0.2, 1); flat(steel, k, -1.8, -2, z - 0.2, -1) }
        cyl(yellow, k, -1.75, 13.6, 18.6); flat(yellow, k, -1.75, -2, 18.6, 1); flat(yellow, k, -1.75, -2, 13.6, -1)
        continue
      }
      for (const z of detail ? [24.9, 21.1, 16.9, 12.7] : [24.9, 21.1, 12.7]) {
        cyl(concrete, k, -1.4, z - 1.2, z)
        flat(dark, k, VOID, -1.85, detail ? z - 0.35 : z, 1)
        flat(concrete, k, -1.85, -1.4, z, 1)
        const e = oxy(V(k), -1.85), g = oxy(V(k + 1), -1.85), n = radial(k)
        if (detail) face(concrete, [P3(e, z - 0.35), P3(g, z - 0.35), P3(g, z), P3(e, z)], [-n[0], -n[1], 0])
        flat(concrete, k, VOID, -1.4, z - 1.2, -1)
      }
      cyl(dark, k, -2.6, detail ? 16.55 : 12.7, 19.9)
    }
    if (ne) for (const [k, n] of [[0, [0, -1, 0]], [SEG, [-1, 0, 0]]] as [number, V3][]) { // the glazed drum's cheeks
      const i = oxy(V(k), VOID - 0.1), g = oxy(V(k), -2)
      face(win, [P3(i, 9.6), P3(g, 9.6), P3(g, 33), P3(i, 33)], n)
    }
    for (let k = 1; k < SEG; k++) {
      if (ne && !detail && k % 2) continue
      const o = ne ? -2.7 : -2.1, [x, y] = oxy(V(k), o), t: V3 = [sx * Math.cos(angles[k]), sy * Math.sin(angles[k]), 0]
      if (ne) { bar(concrete, [x, y, 0], [x, y, 9.7], 0.9, 0.9, t, false) } else bar(concrete, [x, y, 0], [x, y, 33.2], 0.9, 0.9, t, false)
      // raking brackets under the overhang
      if (ne) continue
      const A = oxy(V(k), VOID + 0.2), C = oxy(V(k), -1)
      if (detail) bar(concrete, [A[0], A[1], Q + 0.6], [C[0], C[1], F0 + 0.1], 0.7, 1.3, [0, 0, 1], false)
      else tubeRod(concrete, [A[0], A[1], Q + 0.6], [C[0], C[1], F0 + 0.1], 0.8, 4)
    }
    if (ne && detail) {
      // BORUSSEUM round the glass, read from outside
      const { paths, half } = layout('BORUSSEUM', 0.32), h = 2.6
      strokes(dark, paths.map((p: Pt[]) => p.flatMap((q: Pt, i: number) => (i ? [[(p[i - 1][0] + q[0]) / 2, (p[i - 1][1] + q[1]) / 2] as Pt, q] : [q]))), {
        width: 0.2, depth: 0.22, place: (u, v, w) => {
          // the reader's right is clockwise seen from above, i.e. toward the north
          const f = 43 + ((u / half) * half * h) / 35 * (180 / Math.PI), a = (f * Math.PI) / 180
          const kk = Math.min(SEG - 1, Math.max(0, Math.floor(a / (Math.PI / 2 / SEG)))), t = a / (Math.PI / 2 / SEG) - kk
          const P = oxy(V(kk), -1.72), R = oxy(V(kk + 1), -1.72), n = radial(kk)
          return [P[0] + (R[0] - P[0]) * t + n[0] * w, P[1] + (R[1] - P[1]) * t + n[1] * w, 14.8 + v * h]
        },
      })
    }
  }

  // --- The stands. Each is a closed wedge from the ground to the gangway.
  type Row = [number, number] // distance from the pitch centre, height
  /** One rake cut into blocks along u; colour by block. Stepped in the detail model. */
  const rake = (s: Side, a: Row, b: Row, blocks: [number, number, Part][], steps: number, ends = true) => {
    const n = detail ? steps : 1
    const p = (k: number): Row => [a[0] + ((b[0] - a[0]) * k) / n, a[1] + ((b[1] - a[1]) * k) / n]
    for (const [u0, u1, part] of blocks) {
      if (n === 1) { lface(part, s, [[u0, a[0], a[1]], [u1, a[0], a[1]], [u1, b[0], b[1]], [u0, b[0], b[1]]], [0, -1, 1.5]); continue }
      for (let k = 0; k < n; k++) {
        const [d0, z0] = p(k), [d1, z1] = p(k + 1)
        lface(part, s, [[u0, d0, z0], [u1, d0, z0], [u1, d1, z0], [u0, d1, z0]], [0, 0, 1])
        lface(part, s, [[u0, d1, z0], [u1, d1, z0], [u1, d1, z1], [u0, d1, z1]], [0, -1, 0])
      }
    }
    if (!ends) return
    const top = b[1] === DECK // the top rake's ends run on to the gangway wall
    const U0 = blocks[0][0], U1 = blocks[blocks.length - 1][1]
    if (top) lface(steel, s, [[U0, b[0], DECK], [U1, b[0], DECK], [U1, b[0] + 0.25, DECK], [U0, b[0] + 0.25, DECK]], [0, 0, 1])
    for (const [u, q] of [[U0, -1], [U1, 1]] as [number, number][]) {
      if (n === 1) lface(steel, s, top ? [[u, a[0], 0], [u, b[0] + 0.3, 0], [u, b[0] + 0.3, b[1]], [u, b[0], b[1]], [u, a[0], a[1]]] : [[u, a[0], 0], [u, b[0], 0], [u, b[0], b[1]], [u, a[0], a[1]]], [q, 0, 0])
      else for (let k = 0; k < n; k++) { const [d0, z0] = p(k), [d1] = p(k + 1); lface(steel, s, [[u, d0, 0], [u, d1, 0], [u, d1, z0], [u, d0, z0]], [q, 0, 0]) }
      if (n > 1 && top) lface(steel, s, [[u, b[0], 0], [u, b[0] + 0.3, 0], [u, b[0] + 0.3, b[1]], [u, b[0], b[1]]], [q, 0, 0])
    }
  }
  const wall = (part: Part, s: Side, u0: number, u1: number, d: number, z0: number, z1: number) => lface(part, s, [[u0, d, z0], [u1, d, z0], [u1, d, z1], [u0, d, z1]], [0, -1, 0])
  /** Cut -U..U into blocks: the given spans yellow, the rest `base`. */
  const cutUp = (U: number, spans: XY[], base: Part): [number, number, Part][] => {
    const out: [number, number, Part][] = []
    let u = -U
    for (const [a, b] of [...spans].sort((p, q) => p[0] - q[0])) { if (a > u) out.push([u, a, base]); out.push([a, b, yellow]); u = b }
    if (u < U) out.push([u, U, base])
    return out
  }
  const ledge = (s: Side, U: number, d0: number, d1: number, z: number, part: Part = steel) => {
    lface(part, s, [[-U, d0, z], [U, d0, z], [U, d1, z], [-U, d1, z]], [0, 0, 1])
    for (const q of [-1, 1]) lface(steel, s, [[q * U, d0, 0], [q * U, d1, 0], [q * U, d1, z], [q * U, d0, z]], [q, 0, 0])
  }
  /** A yellow-framed mouth (vomitory) on a rake at height z, and its dark opening. */
  const mouth = (s: Side, u: number, d: number, z: number) => {
    if (!detail) return
    lbox(yellow, s, u - 1.8, u + 1.8, d - 1.6, d + 2.4, z - 2.8, z + 2.5, 'u')
    lface(dark, s, [[u - 1.2, d - 1.7, z - 0.4], [u + 1.2, d - 1.7, z - 0.4], [u + 1.2, d - 1.7, z + 1.9], [u - 1.2, d - 1.7, z + 1.9]], [0, -1, 0])
  }
  const rail = (s: Side, U: number, d: number, z: number, h = 0.9) => lbox(yellow, s, -U + 0.06, U - 0.06, d - 0.12, d + 0.12, z, z + h, 'u')
  {
    // west (five blocks, three only in the lower half) and east (full bands)
    const U = 58, D0 = 38.5, D1 = 61, D2 = 62, D3 = EX - 7.1
    const west: { full: XY[]; low: XY[] } = { full: [[-45.5, -35], [36, 48.5]], low: [[-24.5, -14], [-3.5, 6.7], [17, 27.6]] }
    const east: XY[] = [[-51, -41], [-28, -18], [-5, 5], [18, 28], [41, 51]]
    for (const s of ['E', 'W'] as Side[]) {
      const lo = s === 'W' ? [...west.full, ...west.low] : east, hi = s === 'W' ? west.full : east
      wall(dark, s, -U, U, D0, 0, 1.9)
      ledge(s, U, D0, D0 + 1.2, 1.9)
      rake(s, [D0 + 1.2, 1.9], [51, 7.9], cutUp(U, lo, dark), 6)
      rake(s, [51, 7.9], [D1, 13.6], cutUp(U, hi, dark), 5)
      wall(dark, s, -U, U, D1, 13.6, 15)
      ledge(s, U, D1, D2, 15)
      rake(s, [D2, 15], [D3, DECK], cutUp(U, hi, dark), 12)
      rail(s, U, D0 - 0.1, 1.7, 0.7)
      for (const u of [-41, 41]) mouth(s, u, 55, 10.6)
      mouth(s, 0, 53, 9.4)
      mouth(s, 0, 42.5, 4)
      for (const u of [-13, 13]) mouth(s, u, 57.6, 12.2)
    }
  }
  {
    // north: a dark lower tier, a shadowed gap, a grey upper tier
    const s: Side = 'N', U = 43, D3 = NY - 7.1
    wall(dark, s, -U, U, 61.5, 0, 3)
    ledge(s, U, 61.5, 62.8, 3)
    rake(s, [62.8, 3], [82, 13.6], cutUp(U, [[-33, -31.4], [-11, -9.4], [9.4, 11], [31.4, 33]], dark), 9)
    wall(dark, s, -U, U, 82, 13.6, 18)
    ledge(s, U, 80.4, 83.2, 18)
    lbox(steel, s, -U, U, 80.3, 83, 16.9, 18.9, detail ? '' : 'f')
    rake(s, [83.2, 18], [D3, DECK], cutUp(U, [], steel), 11)
    rail(s, U, 80.2, 17.6, 0.7)
    for (const u of [-36, -12, 12, 36]) mouth(s, u, 98, 27.5)
  }
  {
    // south: the Südtribüne, one steep terrace from the pitch to the roof
    const s: Side = 'S', U = 43, D3 = SY - 7.1
    wall(dark, s, -U, U, 62, 0, 2.9)
    ledge(s, U, 62, 63, 2.9)
    rake(s, [63, 2.9], [88, 16.4], cutUp(U, [], dark), 13)
    rake(s, [88, 16.4], [D3, DECK], cutUp(U, [], dark), 13)
    rail(s, U, 65.6, 4, 1.1)
    for (const u of [-33, -11, 11, 33]) { mouth(s, u, 72, 7.9); mouth(s, u * 0.75, 90, 18.2) }
    if (!detail) for (const u of [-33, -11, 11, 33]) lbox(yellow, s, u - 1.8, u + 1.8, 70.4, 75, 6, 9.6, 'fu')
  }
  // the corner stair blocks between the stands
  for (const sx of [-1, 1]) for (const sy of [-1, 1]) {
    // its back follows the facets, tucked between the gangway wall and the outer one
    const n1 = oxy({ sx, sy, a: Math.PI / 2 }, -6.3)[1], y0 = sy > 0 ? 75 : -76
    const arc = angles.map((a: number) => oxy({ sx, sy, a }, -6.3))
    const poly: XY[] = [[sx * 42, y0], [sx * 62, sy * 57], [arc[0][0], sy * 57], ...arc, [sx * 42, n1]]
    face(steel, poly.map(([x, y]) => [x, y, 30] as V3), [0, 0, 1])
    for (const [a, b, n] of [[poly[0], poly[1], [-sx, -sy, 0]], [poly[1], poly[2], [0, -sy, 0]], [poly[poly.length - 1], poly[0], [-sx, 0, 0]]] as [XY, XY, V3][])
      face(steel, [[a[0], a[1], 0], [b[0], b[1], 0], [b[0], b[1], 30], [a[0], a[1], 30]], n)
  }

  // --- Two low wash-houses at the east wall (OSM way/1024885273, way/1024885274).
  for (const [u0, u1, z] of [[51.3, 57.3, 9.5], [-59, -54.2, 9.4]]) { lbox(concrete, 'E', u0, u1, 96.4, 101.6, 0, z - 0.3, detail ? 'ut' : 'u'); if (detail) lbox(steel, 'E', u0 - 0.3, u1 + 0.3, 96.1, 101.9, z - 0.3, z, '') }

  // --- SIGNAL IDUNA PARK, on three sides.
  if (detail) {
    const { paths, half } = layout('SIGNAL IDUNA @ PARK')
    const sign = (s: Side, len: number, d: number, z: number, cu: number, depth: number, back: boolean, lean = 0) => {
      const h = len / (2 * half)
      strokes(win, paths, { width: 0.17, depth, back, place: (u, v, w) => at(s, cu + u * h, d + w - lean * v, z + v * h) })
      return h
    }
    const hw = sign('W', 56, EX - 1.5, 43.6, 0, 0.45, true)
    for (const z of [43.35, 43.6 + hw * 0.55]) lbox(steel, 'W', -28.5, 28.5, EX - 1.85, EX - 1.6, z - 0.12, z + 0.12, '')
    for (let k = 0; k <= 8; k++) { const u = -28 + 7 * k; bar(steel, at('W', u, EX - 1.72, 41.9), at('W', u, EX - 1.72, 43.6 + hw * 0.6), 0.22, 0.22, dir('W', 0, 1, 0), true); bar(steel, at('W', u, EX - 6, 41), at('W', u, EX - 1.8, 45), 0.2, 0.2, dir('W', 0, 0, 1), false) }
    sign('E', 43, EX - 0.05, 34.5, 0, 0.35, false)
    sign('N', 40, 118.2, 29.3, 2.8, 0.4, true)
  }

  // Night (westnw, nachts, nebel): masts and inner ties lit from the roof's
  // edge, outriggers and stays dark; the raking soffit lit from below.
  const mastLit = (p: V3) => (p[2] < 39 || Math.abs(p[0]) > EX + 3 || p[1] > NY + 3 || p[1] < -SY - 3 ? 0 : Math.abs(p[0]) > EX - 3 || p[1] > NY - 3 || p[1] < -SY + 3 ? 0.95 : 0.6)
  const soffitLit = (p: V3, n: V3) => (n[2] < -0.3 && n[2] > -0.95 && p[2] > 24 && p[2] < 35 && (Math.abs(p[0]) > EX - 6.2 || p[1] > CN || p[1] < CS) ? 1 : 0)
  return [
    { part: concrete, material: finish('sid-concrete', 0xd3cec2) },
    { part: roof, material: finish('sid-roof', 0xe3e6e7) },
    { part: steel, material: { ...finish('sid-steel', 0x8d949b), floodlight: soffitLit } },
    { part: yellow, material: { ...finish('sid-yellow', 0xf5d21f), floodlight: mastLit } },
    { part: dark, material: finish('sid-dark', 0x4b5560) },
    { part: win, material: { ...PALETTE.window, color: 0x586572 } },
  ]
}

if (import.meta.main)
  await writeLods('Signal Iduna Park', { bearing: BEARING, elevation: 0, height: 69 }, [
    { file: 'dortmund-signal-iduna-park.glb', parts: build(false), maxTris: 6500, maxBytes: 250_000 },
    { file: 'dortmund-signal-iduna-park.detail.glb', parts: build(true), maxTris: 40_000, maxBytes: 1_500_000 },
  ])
