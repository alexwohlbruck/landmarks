/**
 * Darwineum, Zoo Rostock (Barnstorfer Ring 2, in the Barnstorfer Wald):
 * original procedural geometry, CC0-1.0, no textures.
 * bun generators/rostock-darwineum.ts
 *
 * Writes two levels of detail in the same frame:
 * - models/rostock-darwineum.glb, the low model;
 * - models/rostock-darwineum.detail.glb: the Tropenhalle roof's cushion
 *   ribs and its four ridge vents, the entrance glazing's mullions, transom
 *   and door canopy, the rooflights on the drum and the west block, the
 *   ducts on the west block's roof and the two dark info panels beside the entrance.
 *
 * Map frame: x east, y north, z up, metres, bearing 0 (every wall runs
 * east-west or north-south, to 0.1 degrees). Anchor = the centroid of the
 * OSM outline way/177828402, lng 12.0775067, lat 54.0790955. z = 0 is the
 * ground under the building; the site is flat (the bare-earth model varies
 * by 0.3 m round the outline), so elevation 0.
 *
 * One building: the exhibition and animal house opened on 7 September 2012,
 * everything under one roof and meeting above ground: the low west block of
 * the evolution exhibition, the Tropenhalle (the great-ape house) in the
 * middle, the service strip along its north side, and the round east wing
 * (the "Rotunde", foyer and entrance). The round pavilion in the enclosure
 * (way/177828401), the wooden hut (way/177828403) and the carport roof north
 * of the service road (way/1340800112) stand apart and are left out.
 *
 * Identity, in order: the long tan Tropenhalle with its pale glass roof,
 * two shallow slopes meeting in a rounded crown that shows as a hump on the
 * gable ends; the big DARWiNEUM letters on the curved wall of the drum,
 * which is how people know it; the drum itself, a tan cylinder 44 m across
 * in front of the hall's east gable; the entrance in the notch beside it,
 * a glass front under a band of light timber, and the tan wall with the
 * orang-utan mural beside that, under the fan-shaped glass roof of the
 * foyer; the long low west block.
 *
 * Evidence
 *  - OSM (© OpenStreetMap contributors, ODbL): the outline way/177828402
 *    (building, name Darwineum, height 8, wikidata Q18019233), its parts
 *    way/177828400 (Tropenhalle, height 20, roof gabled, roof:height 3,
 *    glass roof), way/599434003 (the east wing, 6 m) and way/599434004 (the
 *    raised part of the west block, 10 m).
 *  - Surface model and bare earth, 1 m: © GeoBasis-DE/M-V 2024, DOM1 (WCS
 *    https://www.geodaten-mv.de/dienste/dom_wcs) and DGM (WCS
 *    https://www.geodaten-mv.de/dienste/dgm_wcs). Over the ground: the
 *    Tropenhalle's eaves 14.1 and its crown 17.5 at y = -3, the slopes
 *    falling 0.17 in 1 from about 6 m either side of the crown (OSM's 20 m
 *    is too high); the drum and east wing 6.4; the entrance's fascia 7.3;
 *    the foyer's glass roof 7.8; the service strip 7.3; its stair block
 *    at the hall's north-west corner 14.1; the west block 4.3 and its
 *    raised part 6.4 (OSM's 10 m is too high); the glass-roofed walks at
 *    the west block's south-west corner 3.0.
 *  - Orthophoto: © GeoBasis-DE/M-V 2024, 20 cm DOP (WMS
 *    https://www.geodaten-mv.de/dienste/adv_dop): the plan, measured from
 *    it: the hall (x -40 to 36.5, y -25.5 to 19.5); the drum, a circle
 *    fitted to nine points of its rim, centre (62.5, -6.7), radius 21.9; the
 *    notch of the entrance and the fan of the foyer's glass roof; the white
 *    glass roof's ribs about every 3 m and four vents along the crown; the
 *    rooflights on the drum and the ducts on the west block's roof.
 *  - Photos (Wikimedia Commons, licences checked with the Commons API):
 *    Zoo Rostock, "Darwineum Außen 16.08.13 Gohlke 02.jpg", 2013, CC BY-SA 3.0,
 *      https://commons.wikimedia.org/wiki/File:Darwineum_Au%C3%9Fen_16.08.13_Gohlke_02.jpg
 *      (from the east: the drum and its letters, traced from it: DARWiN
 *      heavy, EUM light, the i lowercase with a square dot over the caps;
 *      the entrance's glazing and timber band; the mural wall);
 *    Geoprofi Lars, "2017-05-26 Zoo Rostock 11.jpg", CC BY-SA 4.0,
 *      https://commons.wikimedia.org/wiki/File:2017-05-26_Zoo_Rostock_11.jpg
 *      (from the east: the drum, the hall's gable and crown behind it,
 *      the entrance with its door canopy, the info panels, the mural
 *      wall; matched with an eye-level render from (115, 0));
 *    Jed, "Rostock Zoo - 14.JPG", 2013, CC BY-SA 3.0 de,
 *      https://commons.wikimedia.org/wiki/File:Rostock_Zoo_-_14.JPG
 *      (from the east: the hall's east gable, straight slopes meeting in a
 *      rounded crown, its grey coping; the drum's coping);
 *    Kerstin Breitlow, "Rostocker Zoo - Darwineum - geo.hlipp.de -
 *      28403.jpg", CC BY-SA 2.0,
 *      https://commons.wikimedia.org/wiki/File:Rostocker_Zoo_-_Darwineum_-_geo.hlipp.de_-_28403.jpg
 *      (the letters' height on the wall: cap top a cap height under the
 *      wall's top);
 *    Geoprofi Lars, "02 Darwineum.jpg", CC BY-SA 4.0,
 *      https://commons.wikimedia.org/wiki/File:02_Darwineum.jpg
 *      (from the ape enclosure, south-west: the hall's south wall, tan, and
 *      the tall glazed bay at its west end).
 *  - Published: de.wikipedia.org/wiki/Darwineum (opened 7 September 2012;
 *    the Tropenhalle 4,000 m2).
 *
 * Numbers: measured (DOM, DOP) as listed; from the photos: the letters
 * (cap height 1.6 m, the word 9.5 caps long, the cap top 1.6 m under the
 * wall's top), the entrance's glazing to 5.2 m under the timber band (two thirds of
 * the front), the glazed 12.6 m of the foyer's 18.1 m front, the
 * glazed bay on the hall's south wall (8 m wide, 1.5 to 11 m), the copings;
 * estimated: the walls of the glazed walks at the south-west corner, the
 * info panels' outline, the rooftop boxes' heights.
 *
 * Doubts: no licensed photo shows the north and west faces or the west
 * block's south face, so they are plain tan render; the hall's south wall
 * is known only from one photo, at its west end. The letters are two
 * colours on the building (DARWiN maroon, EUM red); one red is drawn, to
 * keep to six materials, and the two weights are kept. No night photo: the
 * letters are not drawn lit. The glass roof is drawn opaque, pale, dark at
 * night. The grass berm in front of the drum is ground and not drawn.
 * Look-only, not used for shape: "Tropenhalle 16.08.13 Gohlke 03.jpg"
 * (licence "Attribution", not an open licence listed in docs/evidence.md;
 * an interior view). The DOM's 1 m cells under-read the copings and the
 * rooflights; those are from photos and the DOP.
 */
import { Part, type V3 } from './mesh'
import { PALETTE, finish } from './palette'
import { Pen, strokes, type Pt } from './lettering'
import { saveLods } from './rostock-rathaus'
import { faceBox, panel, poly, prism, rect, type Face, type Mat, type XY } from './rostock-steintor'

// ---------------------------------------------------------------- kit

/** Signed area of a ring (positive = counter-clockwise from above). */
const area = (r: XY[]) => r.reduce((s, [x, y], i) => { const [u, v] = r[(i + 1) % r.length]; return s + x * v - u * y }, 0) / 2

/** Triangulate a simple polygon (any winding) by ear clipping. */
function earcut(ring: XY[]): [XY, XY, XY][] {
  const r = area(ring) < 0 ? [...ring].reverse() : [...ring]
  const out: [XY, XY, XY][] = []
  const cr = (a: XY, b: XY, c: XY) => (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0])
  const inside = (p: XY, a: XY, b: XY, c: XY) => cr(a, b, p) > 1e-9 && cr(b, c, p) > 1e-9 && cr(c, a, p) > 1e-9
  let guard = 0
  while (r.length > 3 && guard++ < 10000) {
    let cut = false
    for (let i = 0; i < r.length; i++) {
      const a = r[(i + r.length - 1) % r.length], b = r[i], c = r[(i + 1) % r.length]
      if (cr(a, b, c) <= 1e-9) continue
      if (r.some((p) => p !== a && p !== b && p !== c && inside(p, a, b, c))) continue
      out.push([a, b, c]); r.splice(i, 1); cut = true; break
    }
    if (!cut) break
  }
  if (r.length === 3) out.push([r[0], r[1], r[2]])
  return out
}
/** A flat cap over any simple polygon at z, facing up (or down). */
function cap(p: Part, ring: XY[], z: number, up = true) {
  for (const [a, b, c] of earcut(ring)) {
    if (up) poly(p, [[a[0], a[1], z], [b[0], b[1], z], [c[0], c[1], z]], [0, 0, 1])
    else poly(p, [[a[0], a[1], z], [c[0], c[1], z], [b[0], b[1], z]], [0, 0, -1])
  }
}
/** Walls round any simple ring, outward, from z0 to z1. */
function walls(p: Part, ring: XY[], z0: number, z1: number) {
  const r = area(ring) < 0 ? [...ring].reverse() : ring
  prism(p, r, z0, z1, false)
}
/** A flat-roofed block: walls in `wall`, roof in `roof`, a coping band `cop` tall at the top in `coping`. */
function block(wall: Part, roof: Part, coping: Part | null, ring: XY[], z0: number, z1: number, cop = 0.3) {
  const r = area(ring) < 0 ? [...ring].reverse() : ring
  if (coping) {
    prism(wall, r, z0, z1 - cop, false)
    prism(coping, outset(r, 0.05), z1 - cop, z1, false)
    cap(roof, outset(r, 0.05), z1) // over the coping's 5 cm too, so its top is closed
  } else {
    prism(wall, r, z0, z1, false)
    cap(roof, r, z1)
  }
}
/** Offset a counter-clockwise ring outward by d (mitred). */
function outset(r: XY[], d: number): XY[] {
  const n = r.length
  return r.map((p, i) => {
    const a = r[(i + n - 1) % n], b = r[(i + 1) % n]
    const e1 = norm([p[0] - a[0], p[1] - a[1]]), e2 = norm([b[0] - p[0], b[1] - p[1]])
    const n1: XY = [e1[1], -e1[0]], n2: XY = [e2[1], -e2[0]]
    const m = norm([n1[0] + n2[0], n1[1] + n2[1]])
    const k = d / Math.max(0.3, m[0] * n1[0] + m[1] * n1[1])
    return [p[0] + m[0] * k, p[1] + m[1] * k] as XY
  })
}
const norm = (v: XY): XY => { const l = Math.hypot(v[0], v[1]) || 1; return [v[0] / l, v[1] / l] }
/** The face of wall a→b of a counter-clockwise ring (outward normal), u from a. */
function faceOf(a: XY, b: XY): { f: Face; L: number } {
  const d = norm([b[0] - a[0], b[1] - a[1]])
  return { f: { o: [a[0], a[1], 0], U: [d[0], d[1], 0], n: [d[1], -d[0], 0] }, L: Math.hypot(b[0] - a[0], b[1] - a[1]) }
}

// ---------------------------------------------------------------- the plan (DOP, DOM)

// The Tropenhalle
const HX0 = -40, HX1 = 36.5, HY0 = -25.5, HY1 = 19.5, HYC = -3
const EAVE = 14.1, CROWN = 17.5, PAR = 0.3
/** The roof's height at y: straight slopes 0.17 in 1, a round crown 6 m either side of y = -3 (DOM, photo). */
function roofZ(y: number) {
  const d = Math.abs(y - HYC), half = (HY1 - HY0) / 2, a = 6, k = (CROWN - 0.3 - EAVE) / (half - a) // slope to the crown's shoulder
  if (d >= a) return EAVE + (half - d) * k
  // a circular-ish crown from the shoulder (k slope) to level at the top
  const zs = EAVE + (half - a) * k
  const t = d / a
  return zs + (CROWN - zs) * (1 - t * t) + 0 * k
}
const ROOF_YS = [HY0, -19.5, -13.5, -9, -7, -5, -3, -1, 1, 3, 7.5, 13.5, HY1]

// The drum (fitted circle) and the east wing
const DC: XY = [62.5, -6.7], DR = 21.9, DRUM = 6.4
const A0 = (-147 * Math.PI) / 180, A1 = (23 * Math.PI) / 180
const drumPt = (a: number, r = DR): XY => [DC[0] + r * Math.cos(a), DC[1] + r * Math.sin(a)]
function drumArc(step: number): XY[] {
  const n = Math.ceil((A1 - A0) / step), pts: XY[] = []
  for (let i = 0; i <= n; i++) pts.push(drumPt(A0 + ((A1 - A0) * i) / n))
  return pts
}
const NOTCH: XY = [79.3, 0.6], DOOR_N: XY = [69.8, 9.2]
const FAN: XY[] = [DOOR_N, [77.7, 25.5], [61, 25.5], [62.5, 19], [65.5, 13.5]]

// The letters: cap height 1.6 m, cap top a cap height under the wall top (photos)
const CAP = 1.6, BASE = DRUM - 2 * CAP, WORD_AT = (-8 * Math.PI) / 180

// ---------------------------------------------------------------- the letters
// Centre-lines in cap units, traced from Gohlke 02: DARWiN heavy, EUM light.
const BOLD = 0.24, THIN = 0.13
type Glyph = { w: number; bold: boolean; draw: (p: Pen, h: number) => void }
const GLYPHS: Record<string, Glyph> = {
  D: { w: 0.96, bold: true, draw: (p, h) => { p.moveTo([h, h]).lineTo([h, 1 - h]).lineTo([0.48, 1 - h]).cubicTo([0.82, 1 - h], [0.96 - h, 0.8], [0.96 - h, 0.5], 4).cubicTo([0.96 - h, 0.2], [0.82, h], [0.48, h], 4).lineTo([h, h]) } },
  A: { w: 1.15, bold: true, draw: (p, h) => { p.moveTo([h * 0.7, 0]).lineTo([0.575, 1 - h * 0.6]).lineTo([1.15 - h * 0.7, 0]); p.moveTo([0.3, 0.3]).lineTo([0.85, 0.3]) } },
  R: { w: 1.0, bold: true, draw: (p, h) => { p.moveTo([h, 0]).lineTo([h, 1 - h]).lineTo([0.6, 1 - h]).arc([0.6, 0.73], -Math.PI, 6).lineTo([h, 0.46]); p.moveTo([0.52, 0.46]).lineTo([1.0 - h, 0]) } },
  W: { w: 1.6, bold: true, draw: (p, h) => { p.moveTo([h * 0.7, 1]).lineTo([0.42, h * 0.6]).lineTo([0.8, 1 - h * 0.4]).lineTo([1.18, h * 0.6]).lineTo([1.6 - h * 0.7, 1]) } },
  i: { w: 0.32, bold: true, draw: (p) => { p.moveTo([0.16, 0]).lineTo([0.16, 0.8]); p.moveTo([0.16, 0.98]).lineTo([0.16, 1.34]) } },
  N: { w: 1.08, bold: true, draw: (p, h) => { p.moveTo([h, 0]).lineTo([h, 1 - h * 0.5]).lineTo([1.08 - h, h * 0.5]).lineTo([1.08 - h, 1]) } },
  E: { w: 0.65, bold: false, draw: (p, h) => { p.moveTo([0.65, 1 - h]).lineTo([h, 1 - h]).lineTo([h, h]).lineTo([0.65, h]); p.moveTo([h, 0.52]).lineTo([0.58, 0.52]) } },
  U: { w: 0.73, bold: false, draw: (p, h) => { p.moveTo([h, 1]).lineTo([h, 0.34]).arc([0.365, 0.34], Math.PI, 8).lineTo([0.73 - h, 1]) } },
  M: { w: 0.96, bold: false, draw: (p, h) => { p.moveTo([h, 0]).lineTo([h, 1 - h * 0.5]).lineTo([0.48, 0.2]).lineTo([0.96 - h, 1 - h * 0.5]).lineTo([0.96 - h, 0]) } },
}
const GAP = 0.13

function letters(red: Part, depth: number) {
  const word = 'DARWiNEUM'
  const len = [...word].reduce((s, ch) => s + GLYPHS[ch].w, 0) + GAP * (word.length - 1)
  const r0 = DR + 0.02
  let u = 0
  for (const ch of word) {
    const g = GLYPHS[ch], stroke = ch === 'i' ? 0.3 : g.bold ? BOLD : THIN, pen = new Pen()
    g.draw(pen, stroke / 2)
    const u0 = u
    // u runs to the reader's right: counter-clockwise round the drum, seen from outside
    const place = (lu: number, v: number, w: number): V3 => {
      const a = WORD_AT + ((u0 + lu - len / 2) * CAP) / r0, r = r0 + w * CAP
      return [DC[0] + r * Math.cos(a), DC[1] + r * Math.sin(a), BASE + v * CAP]
    }
    strokes(red, pen.paths as Pt[][], { width: stroke, depth: depth / CAP, place })
    u += g.w + GAP
  }
}

// ---------------------------------------------------------------- build

export function build(detail: boolean): Mat[] {
  const render = new Part(), wood = new Part(), roof = new Part(), win = new Part(), glass = new Part(), red = new Part()

  // ------------------------------------------------ the west block (exhibition)
  const W: XY[] = [[-77, -21], [-40, -21], [-40, 28.5], [-83.5, 28.5], [-83.5, -5.4], [-77, -5.4]]
  block(render, roof, roof, W, 0, 4.3)
  const WR = rect(-72, -42, -1, 21)
  block(render, roof, roof, WR, 4.3, 6.4)
  // the glass-roofed walks at the south-west corner (DOP: white glass, DOM 3.0)
  for (const r of [rect(-83.5, -77, -21, -5.4), rect(-83.5, -67, -25.5, -21)]) {
    walls(win, r, 0, 2.6)
    prism(roof, r, 2.6, 3.0, false)
    cap(glass, r, 3.0)
  }

  // ------------------------------------------------ the Tropenhalle
  // long walls to the eaves plus a parapet; gable ends following the roof's section plus the parapet
  for (const [x, s] of [[HX0, -1], [HX1, 1]] as [number, number][]) {
    for (let i = 0; i + 1 < ROOF_YS.length; i++) {
      const y0 = ROOF_YS[i], y1 = ROOF_YS[i + 1]
      const z0 = roofZ(y0) + PAR, z1 = roofZ(y1) + PAR
      const top = s > 0 ? [[x, y0, 0], [x, y1, 0], [x, y1, z1 - 0.3], [x, y0, z0 - 0.3]] : [[x, y1, 0], [x, y0, 0], [x, y0, z0 - 0.3], [x, y1, z1 - 0.3]]
      poly(render, top as V3[], [s, 0, 0])
      // the grey coping on the gable, a little proud
      const xo = x + s * 0.06
      const c = s > 0 ? [[xo, y0, z0 - 0.3], [xo, y1, z1 - 0.3], [xo, y1, z1], [xo, y0, z0]] : [[xo, y1, z1 - 0.3], [xo, y0, z0 - 0.3], [xo, y0, z0], [xo, y1, z1]]
      poly(roof, c as V3[], [s, 0, 0])
      // the coping's top
      poly(roof, (s > 0 ? [[x - 0.35, y0, z0], [xo, y0, z0], [xo, y1, z1], [x - 0.35, y1, z1]] : [[xo, y0, z0], [x + 0.35, y0, z0], [x + 0.35, y1, z1], [xo, y1, z1]]) as V3[])
      // the parapet's inner face over the roof
      const xi = x - s * 0.35
      poly(render, (s > 0 ? [[xi, y1, z1 - PAR - 0.2], [xi, y0, z0 - PAR - 0.2], [xi, y0, z0], [xi, y1, z1]] : [[xi, y0, z0 - PAR - 0.2], [xi, y1, z1 - PAR - 0.2], [xi, y1, z1], [xi, y0, z0]]) as V3[], [-s, 0, 0])
    }
  }
  for (const [y, s] of [[HY0, -1], [HY1, 1]] as [number, number][]) {
    const z = EAVE + PAR, f = s < 0 ? faceOf([HX0, y], [HX1, y]) : faceOf([HX1, y], [HX0, y])
    panel(render, f.f, rect(0, f.L, 0, z - 0.3), 0)
    faceBox(roof, f.f, -0.06, f.L + 0.06, z - 0.3, z, 0.06, -0.35, false)
    // the parapet's inner face
    const yi = y - s * 0.35
    poly(render, (s < 0 ? [[HX1, yi, EAVE - 0.2], [HX0, yi, EAVE - 0.2], [HX0, yi, z], [HX1, yi, z]] : [[HX0, yi, EAVE - 0.2], [HX1, yi, EAVE - 0.2], [HX1, yi, z], [HX0, yi, z]]) as V3[], [0, -s, 0])
  }
  // the glass roof between the parapets
  {
    const xa = HX0 + 0.35, xb = HX1 - 0.35
    for (let i = 0; i + 1 < ROOF_YS.length; i++) {
      const y0 = Math.max(ROOF_YS[i], HY0 + 0.35), y1 = Math.min(ROOF_YS[i + 1], HY1 - 0.35)
      const z0 = roofZ(y0) - 0.05, z1 = roofZ(y1) - 0.05
      poly(glass, [[xa, y0, z0], [xb, y0, z0], [xb, y1, z1], [xa, y1, z1]])
    }
    // the crown's grey ridge cap, along the hall
    poly(roof, [[xa, HYC - 0.5, CROWN - 0.02], [xb, HYC - 0.5, CROWN - 0.02], [xb, HYC + 0.5, CROWN - 0.02], [xa, HYC + 0.5, CROWN - 0.02]], [0, 0, 1])
    if (detail) {
      // the cushions' ribs, every 3 m along the hall (DOP)
      const n = Math.round((xb - xa) / 3.0)
      for (let k = 1; k < n; k++) {
        const x = xa + ((xb - xa) * k) / n
        for (let i = 0; i + 1 < ROOF_YS.length; i++) {
          const y0 = Math.max(ROOF_YS[i], HY0 + 0.35), y1 = Math.min(ROOF_YS[i + 1], HY1 - 0.35)
          const z0 = roofZ(y0) + 0.06, z1 = roofZ(y1) + 0.06
          poly(roof, [[x - 0.12, y0, z0], [x + 0.12, y0, z0], [x + 0.12, y1, z1], [x - 0.12, y1, z1]])
        }
      }
      // the four vents along the crown's north side, opened (DOP)
      for (const x of [-14.5, -7.5, 5.5, 12.5]) {
        const y0 = 0.5, y1 = 3.5, z0 = roofZ(y1), z1 = roofZ(y0)
        poly(roof, [[x - 1.2, y1, z0 - 0.01], [x + 1.2, y1, z0 - 0.01], [x + 1.2, y0, z1 + 0.84], [x - 1.2, y0, z1 + 0.84]]) // the flap's underside, 6 cm under its top
        poly(roof, [[x - 1.2, y0, z1 + 0.9], [x + 1.2, y0, z1 + 0.9], [x + 1.2, y1, z0 + 0.05], [x - 1.2, y1, z0 + 0.05]])
        for (const s of [-1, 1]) {
          poly(roof, s < 0 ? [[x - 1.2, y1, z0], [x - 1.2, y0, z1], [x - 1.2, y0, z1 + 0.9]] : [[x + 1.2, y0, z1], [x + 1.2, y1, z0], [x + 1.2, y0, z1 + 0.9]], [s, 0, 0])
          // the cheek's inner face, seen into the opened vent, 4 cm in
          const xi = x + s * 1.16
          poly(roof, s < 0 ? [[xi, y0, z1], [xi, y1, z0], [xi, y0, z1 + 0.9]] : [[xi, y1, z0], [xi, y0, z1], [xi, y0, z1 + 0.9]], [-s, 0, 0])
        }
      }
    }
  }
  // the glazed bay at the west end of the south wall (02 Darwineum)
  {
    const f = faceOf([HX0, HY0], [HX1, HY0]).f
    panel(win, f, rect(1.5, 9.5, 1.5, 11.0), 0.05)
    faceBox(render, f, 1.2, 9.8, 4.6, 5.0, 0.14, 0, true) // 4 cm proud of the mullions
    if (detail) for (const u of [3.5, 5.5, 7.5]) faceBox(roof, f, u - 0.07, u + 0.07, 1.5, 11.0, 0.1, 0, false)
  }
  // the stair block at the hall's north-west corner, and the service strip along the north side
  block(render, roof, roof, rect(-40, -22, HY1, 22.5), 7.3, EAVE + PAR)
  block(render, roof, roof, rect(HX0, HX1, HY1, 27.5), 0, 7.3)

  // ------------------------------------------------ the east wing: drum, entrance, foyer
  const arc = drumArc(detail ? (3 * Math.PI) / 180 : (5 * Math.PI) / 180)
  const EW: XY[] = [[HX1, -19], ...arc, NOTCH, DOOR_N, [65.5, 13.5], [62.5, 19], [61, 25.5], [HX1, 25.5]]
  block(render, roof, roof, EW, 0, DRUM)
  // the foyer under its fan of glass: the entrance front facing the approach, glazed under a timber
  // band for 12.6 m, then the tan wall with the orang-utan mural (photos; plan from the DOP)
  {
    const FT = 7.8, GZ = 5.2
    walls(render, FAN, 0, FT - 0.3)
    const fo = outset(area(FAN) < 0 ? [...FAN].reverse() : FAN, 0.05)
    prism(roof, fo, FT - 0.3, FT, false)
    cap(glass, fo, FT) // over the coping's 5 cm too, so its top is closed
    const f = faceOf(FAN[0], FAN[1]), G1 = 12.6
    panel(win, f.f, rect(0.3, G1 - 0.3, 0.2, GZ), 0.04)
    faceBox(wood, f.f, -0.05, G1, GZ, FT - 0.3, 0.14, 0, true)
    if (detail) {
      const n = 8
      for (let k = 0; k <= n; k++) { const u = 0.3 + ((G1 - 0.6) * k) / n; faceBox(roof, f.f, u - 0.06, u + 0.06, 0.2, GZ, 0.1, 0, false) }
      faceBox(roof, f.f, 0.3, G1 - 0.3, 2.75, 2.87, 0.1, 0, false)
      // the flat canopy over the doors (Zoo Rostock 11)
      faceBox(roof, f.f, 3.6, 8.0, 2.9, 3.1, 1.8, 0, true)
      // the two dark info panels on the wall beside the entrance (photos)
      const g = faceOf(NOTCH, DOOR_N)
      for (const [u0, u1, h] of [[2.0, 4.4, 3.6], [6.0, 8.0, 3.0]]) panel(roof, g.f, [[u0, 0.6], [u1, 0.6], [u1, 0.6 + h * 0.8], [(u0 + u1) / 2 + 0.4, 0.6 + h], [u0, 0.6 + h * 0.85]], 0.05)
    }
  }
  // the letters
  letters(red, detail ? 0.08 : 0.1)

  // ------------------------------------------------ rooftop fittings (detail)
  if (detail) {
    const box = (x: number, y: number, a: number, b: number, z: number, h: number) => { prism(roof, rect(x - a, x + a, y - b, y + b), z, z + h, true) }
    for (const x of [55.9, 64.4]) for (const y of [-5.5, -9.6, -13.6]) box(x, y, 0.8, 0.8, DRUM, 0.6)
    for (const [x, y] of [[53.5, 12.4], [58.3, 13.3]]) box(x, y, 0.8, 0.8, DRUM, 0.6)
    for (const [x, y] of [[-66, 15], [-58, 15], [-50, 15], [-66, 7], [-58, 7], [-50, 7]]) box(x, y, 0.7, 0.7, 6.4, 0.5)
    for (const [x, y] of [[-75, 5], [-62, -10], [-50, -12], [-70, -15]]) box(x, y, 0.7, 0.7, 4.3, 0.5)
    // ducts on the west block's roof (DOP)
    box(-76.5, 18, 0.5, 6.5, 4.3, 0.9)
    box(-59, 24.5, 15, 0.5, 4.3, 0.9)
    box(-44.5, 22.5, 0.5, 4.0, 4.3, 0.9)
  }

  return [
    { part: render, material: finish('darwineum-render', 0xe6d4ae) },
    { part: wood, material: finish('darwineum-timber', 0xb59878) },
    { part: roof, material: PALETTE.roof },
    { part: win, material: PALETTE.window },
    { part: glass, material: finish('glass', 0xd4dee4, 0.24) },
    { part: red, material: finish('darwineum-letters', 0x8e2a30) },
  ]
}

if (import.meta.main) {
  await saveLods('rostock-darwineum', 'Darwineum', build(false), build(true), {
    frame: 'Y up, -Z north, +X east; metres; ground anchor',
    anchor: [54.0790955, 12.0775067],
    bearing: 0,
  }, 6500)
}
