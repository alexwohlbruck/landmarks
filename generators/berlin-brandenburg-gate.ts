/**
 * Brandenburger Tor, Pariser Platz, Berlin (Carl Gotthard Langhans,
 * 1788-1791; Quadriga by Johann Gottfried Schadow, 1793): original procedural
 * geometry, CC0-1.0.
 * bun generators/berlin-brandenburg-gate.ts → models/berlin-brandenburg-gate.glb
 *   and models/berlin-brandenburg-gate.detail.glb (the detail model, zoom 17+)
 *
 * Map frame, turned to BEARING 353.8 (the axis of the two column rows in
 * OSM): +y runs along the gate (compass 353.8, "north"), +x out of the city
 * side (compass 83.8, east, to Pariser Platz and Unter den Linden). z up,
 * metres, z = 0 the ground (Pariser Platz is flat). Origin = the centroid of
 * the twelve OSM columns. Berlin LoD2 puts the gate square to 353.8 and
 * centred within 0.1 m of that origin, so anchor and bearing stay.
 *
 * One model, the gate and its two wings: on each side a colonnade hall
 * (Säulenhalle) in line with the gate, touching its end wall, and a
 * gatehouse (Torhaus) running east from the hall to Pariser Platz, under
 * one T-shaped roof with it.
 *
 * What makes it the Brandenburg Gate, and how each is drawn
 * - Twelve Doric columns with bases, six on each face, in two rows: big
 *   tapering 12-sided shafts, a flared echinus and square abacus (photos).
 * - The five passages between the columns: the middle one wider, separated by
 *   solid transverse walls behind the column pairs, the walls paler than the
 *   weathered columns, with their relief panels and roundels on the passage
 *   sides (flush panels).
 * - The deep entablature with the triglyph frieze and cornice running the
 *   whole length, past the end columns.
 * - The attic: the raised central block with Schadow's relief on the city
 *   (east) face, the stepped side parts with green copper on the steps, and
 *   the plain end blocks.
 * - The Quadriga in green copper on the central block, facing east into the
 *   city: four horses abreast stepping out, the two-wheeled chariot, and
 *   Victoria with her wings and the staff carrying the oak wreath, Iron Cross
 *   and eagle. Drawn bolder than life (horses girth 1.4, wreath 1.3 m) to
 *   read at 200 px.
 * - The end walls stand behind the end columns, pale, and above the
 *   colonnade roofs carry a stepped stone gable (a white stepped triangle
 *   edged in stone), apex at 13.0 m.
 * - The colonnade halls: open Doric halls, 5 columns down each long side, 4
 *   across the outer end, plus 2 inner pairs (16 per hall; the low model
 *   draws the 12 outer ones), triglyph entablature, low copper gable with a
 *   pediment on the outer (N/S) end.
 * - The gatehouses: temple fronts to Pariser Platz, a pale ashlar block with
 *   a tall glazed door under a hood and a window over it on the east face, 5
 *   columns down each side and 4 across the east front (12 each), pediment
 *   with roundel, copper gable crossing the hall's roof.
 * - Detail model: every column with base, echinus and abacus; triglyphs
 *   and taenia on the wings; mutules on the gate cornice; the pediment
 *   roundels; the gate walls' two tall lower panels as frames and the relief
 *   frames; the attic relief as raised blocks; the door glazing bars; the
 *   chariot's spoked wheels and the reins; a finer Quadriga.
 *
 * Sources
 * - OSM way/518071791 (building=gate, height 26, wikidata Q82425) and its
 *   parts: the 12 columns (way/206159275..86, 13.5 m), the transverse walls
 *   (way/206159287, 288, 290, 292, 293, 206001643, 13.5 m), the entablature
 *   (way/496376285, 13.5-16; way/206004656, 16-16.8, copper), the attic
 *   (way/1222287190 16.8-20; way/1222287191 and way/496376284 16.8-19.7),
 *   (c) OpenStreetMap contributors, ODbL. The wings: halls way/206159289
 *   and way/518071779 (building=yes), gatehouses way/518071762 and
 *   way/375247938, each ringed by unheighted 10 m column parts, their inner
 *   blocks way/1162406970-971, their roofs way/1222295515-518 (10-12 m,
 *   copper), roof:ridge lines (hall ridge along the axis, gatehouse ridge
 *   east-west, a cross gable between). OSM gives the column positions.
 *   Site relation/7288267 only groups these (type=site, no outline) and is
 *   not listed in replaces.
 * - Berlin LoD2 3D building model (Geoportal Berlin / gdi.berlin.de, tile
 *   LoD2_389_5819, Datenlizenz Deutschland Zero 2.0), read with UTM grid
 *   convergence -1.29 deg corrected: the gate's ground 34.88 m NHN, footprint
 *   11.5 x 32.4 m (x +-5.75, y -16.3..16.1), attic eaves 19.45-19.7, top
 *   20.7. The wings (ground 34.88-34.99, flat): hall eaves 9.4, ridge 10.8
 *   along the axis at x = 0; gatehouse eaves 9.4 (outer) / 10.0 (block),
 *   ridge 10.9-11.0 east-west at the gatehouse's middle; gatehouse block
 *   x 7.5-21.0, 6.5 m wide. LoD2 has no Quadriga.
 * - Wikipedia (de) "Brandenburger Tor": 20.3 m high without the Quadriga,
 *   about 26 m with it, 62.5 m wide with the wings, 11 m deep; columns 13.5 m
 *   high, 1.73 m at the base; middle passage 5.65 m, the others 3.80 m;
 *   horses 12 Fuss (3.77 m); the relief on the city side only; the Quadriga
 *   faces east into the city.
 * - Photos (Wikimedia Commons), opened and compared:
 *   "Brandenburger Tor morgens.jpg", Thomas Wolf (www.foto-tw.de), CC BY-SA 3.0,
 *     https://commons.wikimedia.org/wiki/File:Brandenburger_Tor_morgens.jpg
 *     (east face from Pariser Platz, level: columns, walls with roundels and
 *     panels, attic relief, steps, the Quadriga from the front);
 *   "Berlin Brandenburger Tor BW 1.jpg", Berthold Werner, CC BY-SA 3.0,
 *     https://commons.wikimedia.org/wiki/File:Berlin_Brandenburger_Tor_BW_1.jpg
 *     (west face, frontal: column spacing, entablature and attic widths, the
 *     plain west attic, Victoria from behind);
 *   "Berlin, Brandenburger Tor -- 2019 -- 6335.jpg", Dietmar Rabich, CC BY-SA 4.0,
 *     https://commons.wikimedia.org/wiki/File:Berlin,_Brandenburger_Tor_--_2019_--_6335.jpg
 *     (the Quadriga close up: horse poses, the chariot, Victoria, the staff;
 *     the stepped attic with copper flashing);
 *   "Brandenburg Gate - Brandenburger Tor - Berlin - Germany - 01.jpg", Norbert Nagel, CC BY-SA 3.0,
 *     https://commons.wikimedia.org/wiki/File:Brandenburg_Gate_-_Brandenburger_Tor_-_Berlin_-_Germany_-_01.jpg
 *     (from the south-east: the Quadriga's height over the attic, the walls'
 *     relief panels, roundels and lower panels);
 *   "Berlin, Brandenburger Tor -- 2013 -- 4589.jpg", Dietmar Rabich, CC BY-SA 4.0,
 *     https://commons.wikimedia.org/wiki/File:Berlin,_Brandenburger_Tor_--_2013_--_4589.jpg
 *   "Brandenburger Tor nachts.jpg", Thomas Wolf (www.foto-tw.de), CC BY-SA 3.0,
 *     https://commons.wikimedia.org/wiki/File:Brandenburger_Tor_nachts.jpg
 *     (night: the whole gate floodlit warm, the Quadriga lit from below).
 *   Wings and gate ends (all Wikimedia Commons, opened and compared):
 *   "Brandenburger Tor - Ostansicht - Torhaus - rechts 1.jpg" and "... links 1.jpg",
 *     "... links - Säulen - Platz.jpg", "... rechts - Säulen 1.jpg", Heinzi, CC BY-SA 3.0
 *     (gatehouse fronts: 4 columns, pediment and roundel, door, window, the
 *     side colonnades, the entablature heights);
 *   "Brandenburg Gate - Architektur – west - Säulenhalle - links 1.jpg", "... rechts 1.jpg",
 *     "... rechts - Seite.jpg", Heinzi, CC BY-SA 3.0 (the halls from the west:
 *     5 columns, 17 triglyphs a side, the open interior);
 *   "Berlin-Mitte, the Brandburg gate from south.JPG", Dguendel, CC BY 3.0;
 *   "Brandenburg Gate from Ebertstr N.jpg", Orderinchaos, CC BY-SA 4.0 (the
 *     hall pediment, the stepped gable on the end wall);
 *   "Brandenburger Tor Luftperspektive.jpg", Johannes Reimer, CC BY-SA 4.0;
 *   "View of Brandenburger Tor from the Reichstag roof terrace, Berlin, 2017.jpg",
 *     DimiTalen, CC0; "Berlin Brandenburger Tor seen from Reichstag. 01.jpg",
 *     Ad Meskens, CC BY-SA 4.0 (from above: the copper roofs, the T-shaped
 *     roof, the stepped gable, the end columns proud of the end wall).
 * - Look-only: none.
 *
 * Measured / published / estimated
 * - Published: column height 13.5, base diameter 1.73, passage widths (so the
 *   column and wall centres at y = +-3.725, +-9.325, +-14.925), attic top 20.3.
 * - OSM: the row spacing (x = +-4.2), the end walls reaching 1.5 m past the
 *   end columns, the entablature 13.5-16.8, the attic parts.
 * - Estimated from the photos (scaled by the column height): the wall
 *   thickness 1.8 m, capital 12.3-13.5, architrave/frieze/cornice split
 *   (14.7 / 15.95 / 16.8), the attic course heights (front course 17.3,
 *   steps to 19.4, end blocks and central block 19.7 / 20.3), the relief
 *   panel, the Quadriga's size (horse withers 2.3 m, drawn heavy; Victoria
 *   3.4 m standing in the car; the wreath at 25.75, the eagle to 27.5).
 * - Changed in the 2026 rework, from photos: end walls set back to 15.65
 *   behind the end columns (the old 16.4 hid them), architrave ends 15.95,
 *   cornice ends 16.8; wall relief 6.6-8.5 and roundel at 10.5 (were 5.6-7.6
 *   and 9.4, measured on the east and west photos); the two lower panels
 *   added, the invented dado line dropped; central attic block to 20.65
 *   (LoD2 20.7, photos 20.7); the end-wall pilaster strips removed (the halls
 *   cover that face). Gate depth kept at the cornice +-5.7 (LoD2 +-5.75,
 *   Wikipedia 11 m); OSM's +-6.5 outline is wider than the building.
 * - Wings, from photos scaled by gatehouse front column spacing (3.13 m) and
 *   LoD2: columns 7.55 m to the abacus, base diameter 1.14; architrave to
 *   8.2, frieze to 8.9, cornice to 9.4; ridges 11.1 (LoD2 10.8-11.0,
 *   photos ~11.3); stepped gable apex 13.0, 7 steps; door 1.2 x 3.25 m, window 1.1 x 1.2 m.
 * - Invented: the exact horse poses (one foreleg lifted, the outer horses
 *   turned out a little), the chariot's shape, the eagle's outline.
 *
 * Doubts
 * - The total height: the morning photo scales the eagle to ~28 m, Nagel's
 *   to ~27.2 m, the published figure is ~26 m; the model reaches 27.5.
 * - LoD2 and OSM disagree by 0.3-0.5 m on where the wings end; the model
 *   takes column positions from OSM (mirrored N/S) and heights from LoD2.
 *   Pediment rise: LoD2 says 1.45 m, the gatehouse front photo nearer 2 m;
 *   the model takes 11.1, between the two.
 * - The gatehouse blocks' side walls and the halls' inner faces are drawn
 *   plain; no photo shows their openings clearly.
 * - Left out: metope reliefs, the figures in the reliefs and roundels, the
 *   coffered ceilings and their lamps, fluting.
 */
import { Part, type V3, type MaterialSpec } from './mesh'
import { tube, ellipsoid, lathe, solid, slab, face, smooth, TAU } from './nyc-columbus-monument'
import { writeModel, box, cbox } from './london-buckingham-palace'
import { place, figure, animal, ell, tri, type Q } from './london-albert-memorial'

export const BEARING = 353.8

/** A flat panel on the plane x = x0 (facing +x if dir > 0), y0..y1, z0..z1. */
function xPanel(p: Part, x0: number, dir: 1 | -1, y0: number, y1: number, z0: number, z1: number, d = 0.06) {
  const x = x0 + dir * d
  face(p, [x, y0, z0], [x, y1, z0], [x, y1, z1], [x, y0, z1], [x - dir, (y0 + y1) / 2, (z0 + z1) / 2])
}
/** A flat panel on the plane y = y0 (facing +y if dir > 0). */
function yPanel(p: Part, y0: number, dir: 1 | -1, x0: number, x1: number, z0: number, z1: number, d = 0.06) {
  const y = y0 + dir * d
  face(p, [x0, y, z0], [x1, y, z0], [x1, y, z1], [x0, y, z1], [(x0 + x1) / 2, y - dir, (z0 + z1) / 2])
}
/** A flat disc on the plane y = y0, facing dir. */
function yDisc(p: Part, y0: number, dir: 1 | -1, cx: number, cz: number, r: number, n = 10, d = 0.06) {
  const y = y0 + dir * d
  const pts = Array.from({ length: n }, (_, i): V3 => [cx + r * Math.cos(i * TAU / n), y, cz + r * Math.sin(i * TAU / n)])
  for (let i = 1; i < n - 1; i++) tri(p, pts[0], pts[i], pts[i + 1], [cx, y - dir, cz])
}
/** A flat disc on the plane x = x0, facing dir. */
function xDisc(p: Part, x0: number, dir: 1 | -1, cy: number, cz: number, r: number, n = 10, d = 0.06) {
  const x = x0 + dir * d
  const pts = Array.from({ length: n }, (_, i): V3 => [x, cy + r * Math.cos(i * TAU / n), cz + r * Math.sin(i * TAU / n)])
  for (let i = 1; i < n - 1; i++) tri(p, pts[0], pts[i], pts[i + 1], [x - dir, cy, cz])
}
/** A horizontal quad over x0..x1, y0..y1 at z, facing up or down. */
function hquad(p: Part, x0: number, y0: number, x1: number, y1: number, z: number, up: boolean) {
  const a = Math.min(x0, x1), b = Math.max(x0, x1), c = Math.min(y0, y1), d = Math.max(y0, y1)
  face(p, [a, c, z], [b, c, z], [b, d, z], [a, d, z], [(a + b) / 2, (c + d) / 2, z + (up ? -1 : 1)])
}
/** A chamfered box's sides only (no top or bottom), bounds in any order. */
function band(p: Part, x0: number, y0: number, x1: number, y1: number, z0: number, z1: number, c = 0.1) {
  const a = Math.min(x0, x1), b = Math.max(x0, x1), e = Math.min(y0, y1), f = Math.max(y0, y1)
  const r = (z: number): V3[] => [
    [a + c, e, z], [b - c, e, z], [b, e + c, z], [b, f - c, z],
    [b - c, f, z], [a + c, f, z], [a, f - c, z], [a, e + c, z],
  ]
  p.loft([r(z0), r(z1)])
}
/** cbox with bounds in any order. */
const cboxS = (p: Part, x0: number, y0: number, x1: number, y1: number, z0: number, z1: number, c: number) =>
  cbox(p, Math.min(x0, x1), Math.min(y0, y1), Math.max(x0, x1), Math.max(y0, y1), z0, z1, c)

/** The parts of the model, one per material. */
type Parts = { wall: Part; sand: Part; trim: Part; copper: Part; quad: Part; glaze: Part }

// ===== The gate: plan and heights ========================================
const XC = 4.2 // column rows
const YC = [-14.925, -9.325, -3.725, 3.725, 9.325, 14.925] // column/wall centres
const WT = 0.9 // half the wall thickness
const YE = 15.65 // end walls' outer face, set back behind the end columns
const ZK = 13.5 // top of the capitals
const ZA = 14.7, ZF = 15.95, ZR = 16.8 // architrave top, frieze top, cornice top
const XA = 4.95, YA = 15.95 // architrave/frieze faces
const YK = 16.8 // the cornice's ends

// ===== The side buildings: plan and heights (north side; mirrored) =======
const XH = 5.22, XHK = 5.67 // colonnade hall: entablature face, cornice
const HY = [17.7, 21.25, 24.8, 28.35, 31.9] // hall column rows
const HX = [-4.55, -1.52, 1.52, 4.55] // hall column lines
const YH = 32.58, YHK = 33.03 // hall's outer end: entablature face, cornice
const GX = [8.2, 11.725, 15.25, 18.775, 22.3] // gatehouse columns along its sides
const GY0 = 20.85, GY1 = 30.25, GYM = (GY0 + GY1) / 2 // gatehouse side rows, ridge line
const GXE = 22.95, GXK = 23.4 // gatehouse east front: entablature face, cornice
const GYA = 0.66, GYK = 1.1 // gatehouse entablature / cornice beyond the side rows
const CELL = { x0: 7.5, x1: 21.0, y0: 22.3, y1: 28.8 } // the gatehouse's inner block
const ZC2 = 7.55, ZA2 = 8.2, ZF2 = 8.9, ZR2 = 9.4, ZP = 11.1 // column top, architrave, frieze, cornice, ridge

/** A Doric column of the gate: granite plinth, base, tapering shaft, echinus, abacus. */
function gateColumn(p: Part, cx: number, y: number, low: boolean) {
  if (low) {
    // The same profile in fewer rings: plinth, base, shaft, echinus, abacus.
    box(p, cx - 1.0, y - 1.0, cx + 1.0, y + 1.0, 0, 0.35)
    smooth(p, (q) => lathe(q, [[0.97, 0.35], [0.86, 0.62], [0.72, 12.25], [1.0, 12.85]], 12, cx, y, false), 40)
    box(p, cx - 1.02, y - 1.02, cx + 1.02, y + 1.02, 12.85, ZK, false)
    hquad(p, cx - 1.02, y - 1.02, cx + 1.02, y + 1.02, 12.85, false)
    return
  }
  cbox(p, cx - 1.0, y - 1.0, cx + 1.0, y + 1.0, 0, 0.35, 0.12)
  smooth(p, (q) => lathe(q, [[0.98, 0.35], [0.98, 0.52], [0.865, 0.64], [0.72, 12.25]], 16, cx, y, false), 40)
  smooth(p, (q) => lathe(q, [[0.72, 12.25], [0.8, 12.55], [1.0, 12.85]], 16, cx, y, true), 40)
  band(p, cx - 1.02, y - 1.02, cx + 1.02, y + 1.02, 12.85, ZK, 0.08) // abacus, its top under the architrave
  hquad(p, cx - 1.02, y - 1.02, cx + 1.02, y + 1.02, 12.85, false)
}

/** A column of the side buildings, the gate's order at about 0.56 of its size. */
function sideColumn(p: Part, cx: number, cy: number, low: boolean) {
  if (low) {
    // Shaft and a flared capital in one smooth lathe (the abacus left out).
    smooth(p, (q) => lathe(q, [[0.57, 0], [0.47, 6.95], [0.68, ZC2]], 8, cx, cy, false), 50)
    return
  }
  cbox(p, cx - 0.66, cy - 0.66, cx + 0.66, cy + 0.66, 0, 0.22, 0.06)
  smooth(p, (q) => lathe(q, [[0.64, 0.22], [0.64, 0.33], [0.56, 0.42], [0.46, 6.95]], 14, cx, cy, false), 40)
  smooth(p, (q) => lathe(q, [[0.46, 6.95], [0.52, 7.12], [0.62, 7.3]], 14, cx, cy, true), 40)
  cbox(p, cx - 0.64, cy - 0.64, cx + 0.64, cy + 0.64, 7.3, ZC2, 0.05)
}

function buildGate(P: Parts, low: boolean) {
  const { wall, sand, trim, copper } = P

  // ===== Transverse walls (pale), with their panels =========================
  for (let i = 0; i < 6; i++) {
    const y = YC[i]
    const y0 = i === 0 ? -YE : y - WT, y1 = i === 5 ? YE : y + WT
    cbox(wall, -XC + 0.2, y0, XC - 0.2, y1, 0, ZK, 0.15)
    cbox(sand, -XC + 0.1, y0 - 0.08, XC - 0.1, y1 + 0.08, 0, 0.6, 0.1) // base course
    for (const dir of [-1, 1] as const) {
      if ((i === 0 && dir < 0) || (i === 5 && dir > 0)) continue
      const yf = dir > 0 ? y1 : y0
      yPanel(sand, yf, dir, -2.1, 2.1, 6.6, 8.5) // the rectangular relief
      yDisc(sand, yf, dir, 0, 10.5, 0.85, low ? 10 : 14) // the roundel
      // The two tall recessed panels below.
      for (const s of [-1, 1]) {
        const xa = s * 0.25, xb = s * 2.75
        if (low) yPanel(trim, yf, dir, Math.min(xa, xb), Math.max(xa, xb), 1.0, 5.8, 0.04)
        else {
          const lo = Math.min(xa, xb), hi = Math.max(xa, xb), w = 0.16
          yPanel(trim, yf, dir, lo, hi, 1.0, 1.0 + w, 0.04)
          yPanel(trim, yf, dir, lo, hi, 5.8 - w, 5.8, 0.04)
          yPanel(trim, yf, dir, lo, lo + w, 1.0 + w, 5.8 - w, 0.04)
          yPanel(trim, yf, dir, hi - w, hi, 1.0 + w, 5.8 - w, 0.04)
        }
      }
      if (!low) {
        // The relief's frame and the roundel's ring, a step lighter.
        yPanel(trim, yf, dir, -2.25, 2.25, 8.5, 8.62, 0.07)
        yPanel(trim, yf, dir, -2.25, 2.25, 6.48, 6.6, 0.07)
      }
    }
  }

  // ===== The end walls over the colonnades: the colonnade's roof traced on
  // the wall as a stepped stone gable: a white face edged in stone.
  for (const s of [-1, 1] as const) {
    const steps = 7, w0 = 0.35, dw = 0.36, top = 13.0, dz = 0.36, d = 0.3
    const e = 0.22 // the stone edge's width on the face
    for (let k = 0; k < steps; k++) {
      const zt = top - dz * k, wa = k === 0 ? 0 : w0 + dw * (k - 1), wb = w0 + dw * k
      const zb = ZP - (wb / XHK) * (ZP - ZR2) - 0.15 // just under the colonnade roof
      const zn = k < steps - 1 ? zt - dz : zb // the next step's top: where this riser's edge ends
      for (const sx of [-1, 1]) {
        const X = (x: number) => sx * x
        const pane = (p: Part, x0: number, x1: number, z0: number, z1: number) => {
          if (z1 > z0 + 0.01) yPanel(p, s * YE, s, Math.min(X(x0), X(x1)), Math.max(X(x0), X(x1)), z0, z1, d)
        }
        pane(trim, wa, wb - e, zb, zt - e) // the pale face
        pane(trim, wb - e, wb, zb, zn - e)
        pane(sand, wa, wb, zt - e, zt) // the stone edge along the tread
        pane(sand, wb - e, wb, Math.max(zb, zn - e), zt - e) // and down the riser
        hquad(sand, X(wa), s * YE, X(wb), s * (YE + d), zt, true) // tread
        face(sand, [X(wb), s * YE, zb], [X(wb), s * (YE + d), zb], [X(wb), s * (YE + d), zt], [X(wb), s * YE, zt], [X(wb) - sx, s * (YE + d / 2), (zb + zt) / 2])
      }
    }
    if (!low) {
      // The small door in the end wall's architrave course.
      yPanel(trim, s * YE, s, -0.45, 0.45, 13.6, 14.6, 0.04)
      yPanel(trim, s * YA, s, -0.4, 0.4, ZR + 0.35, ZR + 1.55, 0.04) // and the hatch in the attic's end
    }
  }

  // ===== Columns: Doric with bases =========================================
  for (const sx of [-1, 1]) for (const y of YC) gateColumn(sand, sx * XC, y, low)

  // ===== Entablature =======================================================
  cbox(sand, -XA, -YA, XA, YA, ZK, ZA, 0.2)
  sand.quad([-XA, YA, ZK], [XA, YA, ZK], [XA, -YA, ZK], [-XA, -YA, ZK]) // soffit
  cbox(sand, -XA + 0.08, -YA + 0.08, XA - 0.08, YA - 0.08, ZA, ZF, 0.2) // frieze, set back a hair
  // Triglyphs: over each column and two over each interval (three over the middle).
  const tg: number[] = []
  for (let i = 0; i < 6; i++) {
    tg.push(YC[i])
    if (i < 5) {
      const n = i === 2 ? 3 : 2
      for (let k = 1; k <= n; k++) tg.push(YC[i] + (YC[i + 1] - YC[i]) * k / (n + 1))
    }
  }
  tg.push(-YA + 0.45, YA - 0.45)
  for (const sx of [-1, 1] as const) for (const y of tg) {
    xPanel(trim, sx * (XA - 0.08), sx, y - 0.32, y + 0.32, ZA + 0.05, ZF - 0.05, 0.1)
  }
  for (const sy of [-1, 1] as const) for (const x of [-3.3, -1.1, 1.1, 3.3]) yPanel(trim, sy * (YA - 0.08), sy, x - 0.32, x + 0.32, ZA + 0.05, ZF - 0.05, 0.1)
  // Cornice: a moulded bed and the projecting corona, deeper at the ends.
  cbox(trim, -XA - 0.3, -YA - 0.3, XA + 0.3, YA + 0.3, ZF, ZF + 0.35, 0.2)
  cbox(trim, -XA - 0.75, -YK, XA + 0.75, YK, ZF + 0.35, ZR, 0.25)
  trim.quad([-XA - 0.75, YK, ZF + 0.35], [XA + 0.75, YK, ZF + 0.35], [XA + 0.75, -YK, ZF + 0.35], [-XA - 0.75, -YK, ZF + 0.35])
  if (!low) {
    // Mutules under the corona over each triglyph, long sides.
    for (const sx of [-1, 1] as const) for (const y of tg) {
      const x0 = sx * (XA + 0.32), x1 = sx * (XA + 0.68)
      hquad(trim, x0, y - 0.3, x1, y + 0.3, ZF + 0.3, false)
    }
  }

  // ===== Attic =============================================================
  const XT = 4.85, YT = YA - 0.15
  cbox(wall, -XT, -YT, XT, YT, ZR, 17.3, 0.15) // low front course all round
  const nSteps = 5
  for (let k = 0; k < nSteps; k++) {
    const x = XT - 0.32 * (k + 1), z1 = 17.3 + 0.42 * (k + 1)
    for (const sy of [-1, 1]) {
      const ya = sy > 0 ? 5.0 : -12.7, yb = sy > 0 ? 12.7 : -5.0
      box(wall, -x, ya, x, yb, 17.3 + 0.42 * k, z1, false)
      copper.quad([-x, ya, z1], [x, ya, z1], [x, yb, z1], [-x, yb, z1])
    }
  }
  // End blocks, plain, to the attic cornice.
  for (const sy of [-1, 1]) {
    const ya = sy > 0 ? 12.7 : -YT, yb = sy > 0 ? YT : -12.7
    cbox(wall, -XT, ya, XT, yb, 17.3, 19.35, 0.15)
    cbox(trim, -XT - 0.15, ya - (sy < 0 ? 0.15 : 0), XT + 0.15, yb + (sy > 0 ? 0.15 : 0), 19.35, 19.75, 0.12)
  }
  // The raised central block, its cornice, and the relief on the city (east) face.
  const YM = 5.1, ZM = 20.1, ZT = 20.65
  cbox(wall, -XT - 0.15, -YM, XT + 0.15, YM, ZR, ZM, 0.15)
  cbox(trim, -XT - 0.45, -YM - 0.3, XT + 0.45, YM + 0.3, ZM, ZT, 0.2)
  copper.quad([-XT - 0.3, -YM - 0.15, ZT + 0.05], [XT + 0.3, -YM - 0.15, ZT + 0.05], [XT + 0.3, YM + 0.15, ZT + 0.05], [-XT - 0.3, YM + 0.15, ZT + 0.05])
  xPanel(sand, XT + 0.15, 1, -4.4, 4.4, 17.75, 19.75, 0.08)
  xPanel(trim, -XT - 0.15, -1, -4.4, 4.4, 19.55, 19.75, 0.05) // west face: the empty panel's frame
  xPanel(trim, -XT - 0.15, -1, -4.4, 4.4, 17.75, 17.95, 0.05)
  if (!low) {
    xPanel(trim, -XT - 0.15, -1, -4.4, -4.2, 17.95, 19.55, 0.05)
    xPanel(trim, -XT - 0.15, -1, 4.2, 4.4, 17.95, 19.55, 0.05)
    // The relief's figures as a frieze of raised blocks on the panel.
    for (let k = 0; k < 9; k++) {
      const y = -3.9 + k * 0.975
      xPanel(trim, XT + 0.15, 1, y - 0.22, y + 0.22, 18.0, k === 4 ? 19.55 : 19.3, 0.12)
    }
  }
  return ZT
}

function buildQuadriga(quad: Part, Z0: number, low: boolean) {
  const Qs: Q = low ? { tube: 6, ell: 7, rows: 4, ring: 8, detail: true } : { tube: 7, ell: 9, rows: 4, ring: 10, detail: true }
  const yaw = -Math.PI / 2 // local +y (forward) → model +x (east)
  // Four horses abreast, stepping out: the outer two turned out a little.
  for (const ly of [-2.55, -0.85, 0.85, 2.55]) {
    const outer = Math.abs(ly) > 1.5
    place(quad, [1.2, ly, Z0], yaw - (outer ? Math.sign(ly) * 0.16 : Math.sign(ly) * 0.04), 1,
      (q) => animal(q, Qs, 'horse', 2.3, { rear: 0.08, lift: 0.55, toss: 0.1, girth: 1.65 }), 88)
  }
  // The chariot: a deep car behind the horses, its two wheels, the pole.
  const cx = -1.9
  solid(quad, [ell(cx, 0, Z0 + 0.45, 0.85, 1.1, low ? 8 : 12), ell(cx + 0.15, 0, Z0 + 1.6, 1.0, 1.2, low ? 8 : 12)])
  for (const s of [-1, 1]) {
    const n = low ? 10 : 16, r = 0.95, yw = s * 1.35, zc = Z0 + r + 0.02
    const ring = (dy: number, rr = r) => Array.from({ length: n }, (_, k): V3 => [cx + rr * Math.cos(k * TAU / n), yw + dy, zc + rr * Math.sin(k * TAU / n)])
    if (low) {
      const o0 = ring(-0.14), o1 = ring(0.14)
      for (let k = 0; k < n; k++) face(quad, o0[k], o0[(k + 1) % n], o1[(k + 1) % n], o1[k], [cx, yw, zc])
      for (let k = 1; k < n - 1; k++) { tri(quad, o1[0], o1[k], o1[k + 1], [cx, yw - 1, zc]); tri(quad, o0[0], o0[k], o0[k + 1], [cx, yw + 1, zc]) }
    } else {
      // An open wheel: rim, hub and eight spokes.
      const a0 = ring(-0.1), a1 = ring(0.1), b0 = ring(-0.1, r - 0.16), b1 = ring(0.1, r - 0.16)
      for (let k = 0; k < n; k++) {
        const j = (k + 1) % n, c: V3 = [cx, yw, zc]
        face(quad, a0[k], a0[j], a1[j], a1[k], c)
        face(quad, b0[k], b1[k], b1[j], b0[j], [cx + (b0[k][0] - cx) * 3, yw, zc + (b0[k][2] - zc) * 3])
        face(quad, a1[k], a1[j], b1[j], b1[k], [cx, yw - 1, zc])
        face(quad, a0[k], a0[j], b0[j], b0[k], [cx, yw + 1, zc])
      }
      tube(quad, [[cx, yw - 0.18, zc], [cx, yw + 0.18, zc]], [0.2, 0.2], 8)
      for (let k = 0; k < 8; k++) {
        const a = k * TAU / 8 + 0.2
        tube(quad, [[cx + 0.15 * Math.cos(a), yw, zc + 0.15 * Math.sin(a)], [cx + (r - 0.12) * Math.cos(a), yw, zc + (r - 0.12) * Math.sin(a)]], [0.07, 0.05], 4)
      }
    }
  }
  tube(quad, [[cx + 0.9, 0, Z0 + 0.9], [0.6, 0, Z0 + 1.7]], [0.13, 0.11], 4)
  if (!low) {
    // The reins, from Victoria's left hand to the inner horses' heads.
    for (const ly of [-0.85, 0.85]) tube(quad, [[cx + 0.7, -0.3, Z0 + 3.1], [2.6, ly, Z0 + 2.75]], [0.035, 0.035], 4)
  }
  // Victoria, standing in the car, facing east with the horses, her wings
  // raised behind her, the staff held up in her right hand.
  place(quad, [cx - 0.1, 0, Z0 + 0.9], yaw, 1, (q) => {
    figure(q, Qs, 3.4, {
      girth: 1.35,
      wings: { span: 0.62, lift: 0.95, back: 0.55 },
      arms: [
        [[0.13, 0, 0.8], [0.28, 0.1, 0.88], [0.36, 0.15, 0.95]], // right arm up to the staff
        [[-0.13, 0, 0.8], [-0.2, 0.2, 0.68], [-0.15, 0.4, 0.66]], // left arm forward with the reins
      ],
    })
  }, 88)
  // The staff (her right side: local +x → model -y when facing +x), wreath, cross and eagle.
  const sy = -1.35, sx = cx + 0.4
  tube(quad, [[sx, sy, Z0 + 2.6], [sx, sy, Z0 + 4.35]], [0.11, 0.1], 5)
  {
    // Oak wreath: a bold ring in the plane facing east, the Iron Cross inside.
    const n = low ? 12 : 18, R = 0.6, zc = Z0 + 5.1
    const ring = (r: number, dx: number) => Array.from({ length: n }, (_, k): V3 => [sx + dx, sy + r * Math.cos(k * TAU / n), zc + r * Math.sin(k * TAU / n)])
    const a0 = ring(R + 0.18, -0.12), a1 = ring(R + 0.18, 0.12), b0 = ring(R - 0.18, -0.12), b1 = ring(R - 0.18, 0.12)
    for (let k = 0; k < n; k++) {
      const j = (k + 1) % n, c: V3 = [sx, sy, zc]
      face(quad, a1[k], a1[j], b1[j], b1[k], [sx - 1, sy, zc]) // east face
      face(quad, a0[k], a0[j], b0[j], b0[k], [sx + 1, sy, zc]) // west face
      face(quad, a0[k], a0[j], a1[j], a1[k], c) // outer rim
      face(quad, b0[k], b1[k], b1[j], b0[j], [sx, sy + (b0[k][1] - sy) * 3, zc + (b0[k][2] - zc) * 3]) // inner rim
    }
    box(quad, sx - 0.08, sy - 0.5, sx + 0.08, sy + 0.5, zc - 0.13, zc + 0.13)
    box(quad, sx - 0.08, sy - 0.13, sx + 0.08, sy + 0.13, zc - 0.5, zc + 0.5)
    tube(quad, [[sx, sy, zc + R + 0.15], [sx, sy, zc + R + 0.3]], [0.09, 0.08], 5)
    // The Prussian eagle: body, head, and wings spread up and out.
    const ez = zc + R + 0.3
    ellipsoid(quad, [sx, sy, ez + 0.25], [0.2, 0.2, 0.38], 7, 4)
    ellipsoid(quad, [sx + 0.12, sy, ez + 0.7], [0.14, 0.12, 0.14], 6, 3)
    for (const s of [-1, 1]) slab(quad, [sx, sy + s * 0.12, ez + 0.4], [0, s * Math.cos(0.75), Math.sin(0.75)], [0.15, 0, 0.98],
      [[0, -0.12], [0.75, -0.04], [0.85, 0.2], [0.5, 0.3], [0.05, 0.16]], 0.1)
  }
}

/**
 * One side's colonnade hall and gatehouse, s = +1 north, -1 south. Plan
 * coordinates are written for the north side and mirrored by Y().
 */
function buildWing(P: Parts, s: 1 | -1, low: boolean) {
  const { wall, sand, trim, copper, glaze } = P
  const Y = (y: number) => s * y

  // ===== Columns ===========================================================
  // The hall: five down each long side, four across the outer end, and the
  // inner pairs (detail model only) on the second and fourth rows.
  HY.forEach((y, r) => HX.forEach((x, c) => {
    const outer = c === 0 || c === 3 || r === 4
    const inner = (r === 1 || r === 3) && !outer
    if (outer || (inner && !low)) sideColumn(sand, x, Y(y), low)
  }))
  // The gatehouse: five down each side, two more between them on the east front.
  for (const x of GX) for (const y of [GY0, GY1]) sideColumn(sand, x, Y(y), low)
  for (const y of [GY0 + (GY1 - GY0) / 3, GY0 + 2 * (GY1 - GY0) / 3]) sideColumn(sand, GX[4], Y(y), low)

  // ===== Entablatures: the hall's along the gate's axis, the gatehouse's
  // running east from it, at the same heights.
  const hy0 = YE - 0.02
  const gy0 = GY0 - GYA, gy1 = GY1 + GYA, gk0 = GY0 - GYK, gk1 = GY1 + GYK
  band(sand, -XH, Y(hy0), XH, Y(YH), ZC2, ZF2, 0.1)
  band(sand, XH - 0.5, Y(gy0), GXE, Y(gy1), ZC2, ZF2, 0.1)
  band(trim, -XHK, Y(hy0), XHK, Y(YHK), ZF2, ZR2, 0.15)
  band(trim, XH - 0.5, Y(gk0), GXK, Y(gk1), ZF2, ZR2, 0.15)
  // Ceilings over the halls, and the cornices' soffits.
  hquad(trim, -XH, Y(hy0), XH, Y(YH), ZC2, false)
  hquad(trim, XH, Y(gy0), GXE, Y(gy1), ZC2, false)
  hquad(trim, -XHK, Y(hy0), -XH, Y(YHK), ZF2, false) // hall, west
  hquad(trim, XH, Y(hy0), XHK, Y(YHK), ZF2, false) // hall, east
  hquad(trim, -XH, Y(YH), XH, Y(YHK), ZF2, false) // hall, outer end
  hquad(trim, XHK, Y(gk0), GXK, Y(gy0), ZF2, false) // gatehouse, gate side
  hquad(trim, XHK, Y(gy1), GXK, Y(gk1), ZF2, false) // gatehouse, outer side
  hquad(trim, GXE, Y(gy0), GXK, Y(gy1), ZF2, false) // gatehouse, east front
  // The hall's end against the gate, closed under its roof.
  tri(wall, [-XHK, Y(hy0), ZR2], [XHK, Y(hy0), ZR2], [0, Y(hy0), ZP], [0, Y(hy0 + 1), ZP - 0.5])
  if (!low) {
    // Triglyphs: over each column and three in each bay of the long sides,
    // two in each bay of the gatehouse front.
    const tgl = (from: number, to: number, n: number) => Array.from({ length: n + 1 }, (_, k) => from + (to - from) * k / n)
    const hallY = [HY[0] - 2.0, ...HY.slice(0, -1).flatMap((y, k) => tgl(y, HY[k + 1], 4).slice(0, -1)), HY[4]]
    for (const y of hallY) {
      xPanel(trim, -XH, -1, Y(y) - 0.22, Y(y) + 0.22, ZA2 + 0.04, ZF2 - 0.04, 0.06)
      if (y < gy0 - 0.25 || y > gy1 + 0.25) xPanel(trim, XH, 1, Y(y) - 0.22, Y(y) + 0.22, ZA2 + 0.04, ZF2 - 0.04, 0.06)
    }
    for (const x of tgl(HX[0], HX[3], 9)) yPanel(trim, Y(YH), s, x - 0.22, x + 0.22, ZA2 + 0.04, ZF2 - 0.04, 0.06)
    const sideX = [...GX.slice(0, -1).flatMap((x, k) => tgl(x, GX[k + 1], 4).slice(0, -1)), GX[4]]
    for (const x of sideX) {
      yPanel(trim, Y(gy0), -s as 1 | -1, x - 0.22, x + 0.22, ZA2 + 0.04, ZF2 - 0.04, 0.06)
      yPanel(trim, Y(gy1), s, x - 0.22, x + 0.22, ZA2 + 0.04, ZF2 - 0.04, 0.06)
    }
    for (const y of tgl(GY0, GY1, 9)) xPanel(trim, GXE, 1, Y(y) - 0.22, Y(y) + 0.22, ZA2 + 0.04, ZF2 - 0.04, 0.06)
    // The architrave's top fillet (taenia), a pale line all round.
    xPanel(trim, -XH, -1, Math.min(Y(hy0), Y(YH)), Math.max(Y(hy0), Y(YH)), ZA2 - 0.1, ZA2, 0.06)
    yPanel(trim, Y(YH), s, -XH, XH, ZA2 - 0.1, ZA2, 0.06)
    xPanel(trim, GXE, 1, Math.min(Y(gy0), Y(gy1)), Math.max(Y(gy0), Y(gy1)), ZA2 - 0.1, ZA2, 0.06)
    yPanel(trim, Y(gy1), s, XH, GXE, ZA2 - 0.1, ZA2, 0.06)
    yPanel(trim, Y(gy0), -s as 1 | -1, XH, GXE, ZA2 - 0.1, ZA2, 0.06)
  }

  // ===== Roofs: low copper gables, the hall's along the axis with a
  // pediment on its outer end, the gatehouse's crossing it to a pediment on
  // the east front. Both ridges at the same height, so they meet in valleys.
  const hp: V3[] = [[-XHK - 0.05, Y(hy0), ZR2], [0, Y(hy0), ZP], [0, Y(YHK + 0.05), ZP], [-XHK - 0.05, Y(YHK + 0.05), ZR2]]
  for (const sx of [-1, 1]) {
    const q = hp.map(([x, y, z]): V3 => [sx * x, y, z])
    face(copper, q[0], q[1], q[2], q[3], [0, Y(25), 0])
  }
  for (const sy of [gk0 - 0.05, gk1 + 0.05]) {
    face(copper, [0, Y(GYM), ZP], [GXK + 0.05, Y(GYM), ZP], [GXK + 0.05, Y(sy), ZR2], [0, Y(sy), ZR2], [10, Y(GYM), 0])
  }
  // Pediments: tympanum set back to the entablature face, raking cornices.
  const pitchH = (ZP - ZR2) / XHK, pitchG = (ZP - ZR2) / ((gk1 - gk0) / 2)
  {
    const lo = ZP - 0.42, xm = (lo - ZR2) / pitchH // raking cornice's lower edge meets the cornice top
    tri(sand, [-xm, Y(YH), ZR2], [xm, Y(YH), ZR2], [0, Y(YH), lo], [0, Y(YH - 1), ZR2 + 0.3])
    hquad(trim, -xm, Y(YH), xm, Y(YHK), ZR2, true)
    for (const sx of [-1, 1]) {
      face(trim, [sx * XHK, Y(YHK), ZR2], [sx * xm, Y(YHK), ZR2], [0, Y(YHK), lo], [0, Y(YHK), ZP], [0, Y(YHK - 1), ZR2 + 0.5])
      face(trim, [sx * xm, Y(YH), ZR2], [sx * xm, Y(YHK), ZR2], [0, Y(YHK), lo], [0, Y(YH), lo], [0, Y(YH + 0.2), ZP + 2])
    }
    if (!low) xDiscY(sand, Y(YH), s, 0, ZR2 + 0.48, 0.38)
  }
  {
    const half = (gk1 - gk0) / 2, lo = ZP - 0.42, ym = (lo - ZR2) / pitchG
    tri(sand, [GXE, Y(GYM - ym), ZR2], [GXE, Y(GYM + ym), ZR2], [GXE, Y(GYM), lo], [GXE - 1, Y(GYM), ZR2 + 0.3])
    hquad(trim, GXE, Y(GYM - ym), GXK, Y(GYM + ym), ZR2, true)
    for (const sy of [-1, 1]) {
      face(trim, [GXK, Y(GYM + sy * half), ZR2], [GXK, Y(GYM + sy * ym), ZR2], [GXK, Y(GYM), lo], [GXK, Y(GYM), ZP], [GXK - 1, Y(GYM), ZR2 + 0.5])
      face(trim, [GXE, Y(GYM + sy * ym), ZR2], [GXK, Y(GYM + sy * ym), ZR2], [GXK, Y(GYM), lo], [GXE, Y(GYM), lo], [GXE + 0.2, Y(GYM), ZP + 2])
    }
    if (!low) xDisc(sand, GXE, 1, Y(GYM), ZR2 + 0.48, 0.38, 12)
  }

  // ===== The gatehouse's inner block: pale ashlar, a tall glazed door with a
  // stone surround and hood on the east front, a window over it.
  band(wall, CELL.x0, Y(CELL.y0), CELL.x1, Y(CELL.y1), 0, ZC2, 0.05)
  const yc = Y(GYM), xe = CELL.x1
  xPanel(trim, xe, 1, yc - 0.85, yc + 0.85, 0, 3.95, 0.04) // surround
  xPanel(glaze, xe, 1, yc - 0.6, yc + 0.6, 0.2, 3.45, 0.08) // glazed door
  cboxS(trim, xe, yc - 1.0, xe + 0.28, yc + 1.0, 3.95, 4.2, 0.04) // hood
  xPanel(glaze, xe, 1, yc - 0.55, yc + 0.55, 5.05, 6.25, 0.04) // window
  if (!low) {
    // Glazing bars: a mullion and transoms on the door, a cross on the window.
    xPanel(trim, xe, 1, yc - 0.05, yc + 0.05, 0.2, 3.45, 0.1)
    for (const z of [1.25, 2.3]) xPanel(trim, xe, 1, yc - 0.6, yc + 0.6, z - 0.05, z + 0.05, 0.1)
    xPanel(trim, xe, 1, yc - 0.05, yc + 0.05, 5.05, 6.25, 0.06)
    xPanel(trim, xe, 1, yc - 0.55, yc + 0.55, 5.6, 5.7, 0.06)
    // A plinth course round the block.
    band(trim, CELL.x0 - 0.06, Y(CELL.y0 - 0.06), CELL.x1 + 0.06, Y(CELL.y1 + 0.06), 0, 0.35, 0.05)
  }
}

/** A roundel on the plane y = y0 facing dir (the hall's pediment). */
function xDiscY(p: Part, y0: number, dir: 1 | -1, cx: number, cz: number, r: number) {
  yDisc(p, y0, dir, cx, cz, r, 12, 0.05)
}

function build(low: boolean): Parts {
  const P: Parts = { wall: new Part(), sand: new Part(), trim: new Part(), copper: new Part(), quad: new Part(), glaze: new Part() }
  const ZT = buildGate(P, low)
  buildQuadriga(P.quad, ZT, low)
  for (const s of [1, -1] as const) buildWing(P, s, low)
  return P
}

if (import.meta.main) {
  // Night: the gate and its wings are floodlit warm from all round, brightest
  // on the faces, the attic and Quadriga lit from below; the tops of the
  // steps and roofs barely. The gatehouse windows glow.
  const lit = (p: V3, n: V3) => (n[2] > 0.9 ? 0.25 : Math.min(1, 0.65 + p[2] / 40))
  const mat = (name: string, color: number, roughness = 0.85): MaterialSpec => ({ name, color, roughness })
  const write = (low: boolean) => {
    const { wall, sand, trim, copper, quad, glaze } = build(low)
    writeModel('Brandenburg Gate', 'berlin-brandenburg-gate', [
      { part: wall, material: { ...mat('brandenburg-wall', 0xeee3cb), floodlight: lit } },
      { part: sand, material: { ...mat('brandenburg-sandstone', 0xd8ccb2), floodlight: lit } },
      { part: trim, material: { ...mat('trim', 0xf3e9d6), floodlight: lit } },
      { part: copper, material: { ...mat('copper', 0x80a28d), floodlight: () => 0.15 } },
      { part: quad, material: { ...mat('quadriga-copper', 0x5f9a85, 0.6), floodlight: (p, n) => (n[2] < -0.2 ? 0.9 : 0.7) } },
      { part: glaze, material: mat('window', 0x64798a, 0.35) },
    ], { bearing: BEARING, osm: 'way/518071791', height: 27.8 }, low ? 6500 : 40000, low ? 'berlin-brandenburg-gate' : 'berlin-brandenburg-gate.detail')
  }
  write(true)
  write(false)
}
