/**
 * Schweriner Fernsehturm (Hamburger Allee 72, Großer Dreesch / Neu Zippendorf):
 * procedural, CC0-1.0.
 * bun generators/schwerin-fernsehturm.ts
 *
 * Writes the low model and the detail model (from zoom 16). The detail model
 * adds the turret's glazing bars and roof-ring ribs, the railings on the four platforms and the
 * 66 m gallery ring, more dishes and horn antennas, the cable ducts and the small
 * stair windows on the shaft, the crane jib on the roof, and the entrance
 * block's roof copings.
 *
 * The 1960-64 concrete TV tower of the Deutsche Post (architect Günther
 * Kollmann; now Deutsche Funkturm): a white round shaft, a narrow gallery ring
 * at 66 m, three wide antenna platforms and a narrower ring under the head,
 * the round aluminium-clad turret (observation gallery and former café) with
 * two rows of windows under a bulging rim and a raised roof ring, and the
 * stub of the antenna mast on top. The model is the concrete tower and its
 * attached two-storey entrance block only. The 273 m guyed Sendemast
 * Schwerin-Zippendorf beside it (way/217881901, same Wikidata item) is a
 * separate structure and is not part of this model.
 *
 * THE TOP AS IT IS NOW. Deutsche Funkturm lifted the red-and-white GFK
 * (glass-fibre) cylinder off by helicopter on 7 August 2025 and shortened the
 * tower by 9.68 m; the state survey office measured the new tip at
 * 190.952 m NHN, 118.5 m over the 72.4 m ground (LAiV M-V press release,
 * 12.09.2025). Every Commons photo, OSM (height 138.7, mast part 217881905)
 * and the assignment describe the tower before that. No open photo of the cut
 * top exists (Panoramax frames from Sept./Nov. 2025 do not show it), so the
 * stub is estimated: the 2006-07 photos show, above the roof, a white foot
 * (3.6 m) then red 2.3 m, white 2.3 m, red 3.0 m, white 4.6 m, red 4.6 m to
 * the old tip at 128.2 m; taking 9.68 m off leaves the foot and the next three
 * bands, ending at 118.0 m, which matches the measured 118.5 m within the
 * band reading. A flat cap, a short rod and the obstruction light end it at
 * 118.5 m.
 *
 * Map frame: x east, y north, z up, metres; bearing 0 (the tower is round).
 * Origin: the shaft's axis, the centre of the OSM shaft part way/217881904
 * (and the concentric head and mast parts), 11.457827 53.592609. y = 0 is the
 * ground at the foot: flat (the map terrain varies 0.2-0.5 m across the
 * footprint, the bare earth 0.6-1.0 m); elevation 0.
 *
 * Published:
 * - German Wikipedia, "Schweriner Fernsehturm"
 *   (https://de.wikipedia.org/wiki/Schweriner_Fernsehturm; Wikidata Q2257120):
 *   built 1960-64 by slip-forming; observation gallery at 97.5 m, café at
 *   100.8 m, machine rooms at 104.5 m, antenna platforms at 60, 78.5, 82.5,
 *   90 and 93.75 m; the head clad in aluminium; closed to the public since
 *   2017; the GFK top removed in August 2025.
 * - LAiV M-V press release 12.09.2025 "Schweriner Fernsehturm bleibt höchstes
 *   Gebäude" (https://www.laiv-mv.de/static/LAIV/Geoinformation/Dateien/Blickpunkte/2025-09-12_PM_FernsehturmBleibtHoechstesGebaeude.pdf):
 *   tip 190.952 m NHN, ground 72.4 m, relative height 118.5 m; 9.68 m removed.
 * - Nordkurier, "Schweriner Fernsehturm gekürzt" (2025): the GFK cylinder,
 *   red-and-white striped, lifted off in five lifts; 116 m per the operator.
 *
 * Measured, surface model and bare earth, 1 m: © GeoBasis-DE/M-V, DOM1 (WCS
 * https://www.geodaten-mv.de/dienste/dom_wcs) and DGM (WCS
 * https://www.geodaten-mv.de/dienste/dgm_wcs):
 * - the head's raised roof ring at 106.8 m over the ground, the lower inner
 *   roof at 105.4 m; the head about 16 m across (1 m cells, so a little less);
 * - the entrance block: a north-west wing and a north-east block about 9.4 m
 *   high, a lower part between them about 4.6 m high.
 * Orthophoto: © GeoBasis-DE/M-V, 20 cm DOP (WMS
 * https://www.geodaten-mv.de/dienste/adv_dop): the head's white roof ring is
 *   a clean circle, about 16 m across, round a grey inner roof; the wings'
 *   outlines (the north-west wing reaches about 6 m further west than OSM's
 *   part way/217881903; the plan follows the orthophoto). Both the DOM and the
 *   DOP show the head about 2.4 m south of OSM's shaft centre: that is the
 *   aerial camera's lean on a 107 m tower, so the head is built on the axis.
 *
 * Measured off the photos (scaled by the head, 15.7 m across, and the
 * published levels):
 * - the shaft 10.8 m across at the foot (OSM 10.75) and about 10.1 m under the
 *   platforms: a slight taper. Wikipedia's 12.6 m and "Reuleaux triangle"
 *   section are not borne out by the orthophoto (a round head) or the photos
 *   (an evenly shaded round shaft); 12.6 m is the foundation's size. Built
 *   round, noted as a doubt;
 * - the three platforms 15.2 m across with deep sloping undersides, the ring
 *   at 93.75 m 12.7 m across (the platform decks' tops: the lowest two at the
 *   published 78.5 and 82.5 m, the upper one at 88 m, not the published 90:
 *   in the 2006 and 2007 photos, scaled by the head's width, the gaps between
 *   ring and decks run about 5.7, 5.6 and 3.5 m, not 3.75, 7.5 and 4; the
 *   published list probably counts antenna levels, not the decks);
 * - the gallery ring 12.4 m across at 66-67 m (three photos, 2006, 2007 and
 *   2013, scaled between the 78.5 m platform and the 106.8 m roof ring, as the
 *   foot is hidden in every photo; Wikipedia's list has 60 m: built at 66);
 * - the turret: a curved underside from 96.6 m (the head is 0.6-0.65 times as tall as
 *   wide in the photos), the gallery's window row
 *   98.6-101.2 m, the café's 101.55-104.3 m, both leaning out, the bulging rim
 *   to 105.2 m and the sloping roof ring to 106.8 m; about 40 panes round each row;
 * - the mast 1.5 m across (OSM 1.44) on a flared white foot.
 * Estimated: the turret's exact curve (from four photos from below), the
 * platform fascia and underside depths, the horn antennas' and dishes'
 * positions round the tower (only the south and east sides are photographed
 * close; they change often), the entrance block's window layout (generic
 * bays: no evidence photo shows the block close), the inner roof's equipment
 * (left out).
 *
 * Colours (daylight photos 2006-2019, after the 1990s refurbishment): a white
 * painted shaft and platform fascias; dark, shadowed grey-brown metal on the
 * turret's and platforms' undersides and decks (they read as dark bands from
 * the ground); warm bronze reflective glazing on the turret (2006 photo);
 * the entrance block's windows in the same dark metal tone; signal red and
 * white on the mast; sand-beige plaster on the entrance block (OSM
 * building:colour #D6D4BC).
 *
 * Night: the tower has been closed since 2017, so nothing is lit inside: the
 * glazing is `fst-bronze-glass`, not `window`, and does not glow. Only the
 * obstruction light on the tip glows red. No floodlighting: no evidence
 * photo shows any.
 *
 * Doubts:
 * - The stub on top after August 2025 (see above): band layout estimated.
 * - The entrance block: OSM's part and the orthophoto disagree; drawn from
 *   the orthophoto, the surface model and the 2014 aerial photo: plan,
 *   heights and the curved, glazed north front. The balcony, its beams and
 *   railing, the door and the sign seen in a 2019 photo are left out: that
 *   photo is look-only and no evidence photo shows the entrance close
 *   (Commons category and Panoramax checked). The window bays are generic.
 * - The shaft section (round vs. Wikipedia's Reuleaux triangle).
 *
 * Photos (evidence, Wikimedia Commons):
 * - "Schweriner Fernsehturm.JPG", Sebastian Alm, 20 September 2006,
 *   CC BY-SA 3.0, https://commons.wikimedia.org/wiki/File:Schweriner_Fernsehturm.JPG
 * - "Fernsehturm Schwerin.jpg", Niteshift, 17 May 2007, CC BY 2.5,
 *   https://commons.wikimedia.org/wiki/File:Fernsehturm_Schwerin.jpg
 * - "Fernsehturm Schwerin A.jpg", Niteshift, 17 May 2007, CC BY 2.5,
 *   https://commons.wikimedia.org/wiki/File:Fernsehturm_Schwerin_A.jpg
 * - "Fernsehturm Schwerin-2.jpg", Niteshift, 2007, CC BY-SA 3.0,
 *   https://commons.wikimedia.org/wiki/File:Fernsehturm_Schwerin-2.jpg
 * - "Schwerin, Dreesch, Fernsehturm.jpg", Hartmut Leu, 1 May 2014 (aerial),
 *   CC BY-SA 3.0 de, https://commons.wikimedia.org/wiki/File:Schwerin,_Dreesch,_Fernsehturm.jpg
 * - "Gagarinstraße, Schwerin (2025-02-23).jpg", Tmv23, 23 February 2025,
 *   CC BY 4.0, https://commons.wikimedia.org/wiki/File:Gagarinstra%C3%9Fe,_Schwerin_(2025-02-23).jpg
 * - "Landtagsprojekt Mecklenburg-Vorpommern 2013 by-RaBoe-173.jpg", Ralf Roletschek,
 *   June 2013, CC BY-SA 3.0 de,
 *   https://commons.wikimedia.org/wiki/File:Landtagsprojekt_Mecklenburg-Vorpommern_2013_by-RaBoe-173.jpg
 * - "19860301 m xl 040-Fernsehturm Schwerin 1986.jpg", Molgreen, 1986,
 *   CC BY-SA 4.0 (before the refurbishment: shape only).
 * Look-only: "SchwerinerFernsehturm.jpg", magicman0361, 16 July 2019 (the
 * entrance), "Copyrighted free use": not an allowed licence; nothing is
 * shaped from it.
 *
 * OSM (© OpenStreetMap contributors, ODbL): outline way/92663902
 * (man_made=communications_tower, height 138.7 before the 2025 cut), the
 * shaft way/217881904, the head way/217879711, the mast way/217881905 and the
 * entrance block way/217881903.
 */
import { Part, writeGlb, cross, len, sub, type V3 } from './mesh'
import { finish } from './palette'
import { lathe } from './berlin-fernsehturm'
import { save } from './atl-flatiron-building'

const ID = 'schwerin-fernsehturm'
const NAME = 'Schweriner Fernsehturm'
const HEIGHT = 118.5
const TAU = Math.PI * 2

type XY = [number, number]

// ── Levels (published where noted, else measured off the photos) ──
const SHAFT_R0 = 5.4 // foot (OSM 5.37)
const SHAFT_R1 = 5.05 // under the head
const SHAFT_TOP = 97.4 // inside the turret
const GALLERY = 66 // measured off three photos (66-67 m); Wikipedia lists a platform at 60 m
const DECKS = [78.5, 82.5, 88] // 78.5 and 82.5 published; the top one measured (see header)
const DECK_R = 7.6
const RING = 93.75 // published platform: the narrower ring under the head
const RING_R = 6.35
const ROOF_RING = 106.8 // DOM
const INNER_ROOF = 105.4 // DOM
const TURRET_R = 7.85

/** Shaft radius at height z (a straight taper). */
const shaftR = (z: number) => SHAFT_R0 + ((SHAFT_R1 - SHAFT_R0) * z) / SHAFT_TOP

// ── Small solids ──
const toward = (deg: number): V3 => [Math.sin((deg * Math.PI) / 180), Math.cos((deg * Math.PI) / 180), 0]
const add = (a: V3, b: V3, s = 1): V3 => [a[0] + b[0] * s, a[1] + b[1] * s, a[2] + b[2] * s]
const at = (deg: number, r: number, z: number): V3 => add([0, 0, z], toward(deg), r)

function basis(d: V3): [V3, V3] {
  const l = len(d) || 1, n: V3 = [d[0] / l, d[1] / l, d[2] / l]
  const c = cross(Math.abs(n[2]) > 0.9 ? [1, 0, 0] : [0, 0, 1], n)
  const cl = len(c), u: V3 = [c[0] / cl, c[1] / cl, c[2] / cl]
  return [u, cross(n, u)]
}
const circle = (c: V3, u: V3, v: V3, r: number, n: number): V3[] =>
  Array.from({ length: n }, (_, i) => add(add(c, u, r * Math.cos((i / n) * TAU)), v, r * Math.sin((i / n) * TAU)))

/** A closed frustum from a (radius ra) to b (radius rb), n sides. */
function frustum(p: Part, a: V3, b: V3, ra: number, rb: number, n = 8) {
  const [u, v] = basis(sub(b, a))
  const A = circle(a, u, v, ra, n), B = circle(b, u, v, rb, n)
  p.loft([A, B])
  p.cap(B, true)
  p.cap(A, false)
}
/** A box standing at bearing `deg`, centred `r` out: `w` across, `t` deep, z0 to z1. */
function box(p: Part, deg: number, r: number, w: number, t: number, z0: number, z1: number) {
  const out = toward(deg), side = toward(deg + 90)
  const ring = (z: number): V3[] => {
    const c = at(deg, r, z)
    const q = ([[-1, -1], [1, -1], [1, 1], [-1, 1]] as const).map(([i, j]) => add(add(c, side, (i * w) / 2), out, (j * t) / 2))
    const turn = (q[1][0] - q[0][0]) * (q[2][1] - q[0][1]) - (q[1][1] - q[0][1]) * (q[2][0] - q[0][0])
    return turn > 0 ? q : q.reverse()
  }
  const lo = ring(z0), hi = ring(z1)
  p.loft([lo, hi])
  p.cap(hi, true)
  p.cap(lo, false)
}
/** A drum dish centred at c facing along d: face, rim and back. */
function dish(face: Part, back: Part, c: V3, d: V3, r: number, depth: number, n = 12) {
  const [u, v] = basis(d)
  const rear = circle(add(c, d, -depth / 2), u, v, r * 0.75, n)
  const front = circle(add(c, d, depth / 2), u, v, r, n)
  back.loft([rear, front])
  for (let i = 1; i < n - 1; i++) {
    face.tri(front[0], front[i], front[i + 1])
    back.tri(rear[0], rear[i + 1], rear[i])
  }
}
/** An obstruction light bead. */
function bead(p: Part, c: V3, s: number) {
  const [x, y, z] = c
  const e: V3[] = [[x + s, y, z], [x, y + s, z], [x - s, y, z], [x, y - s, z]]
  for (let i = 0; i < 4; i++) {
    const j = (i + 1) % 4
    p.tri(e[i], e[j], [x, y, z + s])
    p.tri(e[j], e[i], [x, y, z - s])
  }
}
/** A flat panel on a vertical wall from a to b (plan), z0 to z1, `off` out from it. */
function panel(p: Part, a: XY, b: XY, z0: number, z1: number, off: number) {
  const dx = b[0] - a[0], dy = b[1] - a[1], l = Math.hypot(dx, dy)
  const n: XY = [dy / l, -dx / l] // outward for a counter-clockwise outline
  const A: V3 = [a[0] + n[0] * off, a[1] + n[1] * off, 0], B: V3 = [b[0] + n[0] * off, b[1] + n[1] * off, 0]
  p.quad([A[0], A[1], z0], [B[0], B[1], z0], [B[0], B[1], z1], [A[0], A[1], z1])
}
const lerp2 = (a: XY, b: XY, t: number): XY => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]
const area = (poly: XY[]) => poly.reduce((s, p, i) => s + p[0] * poly[(i + 1) % poly.length][1] - poly[(i + 1) % poly.length][0] * p[1], 0) / 2

/**
 * A flat-roofed block on a counter-clockwise outline. `walls[i]` is the
 * bottom of the wall on the edge i → i+1, or null where the edge is hidden
 * (inside the shaft or against a taller neighbour).
 */
function block(wall: Part, roof: Part, poly: XY[], z1: number, walls: (number | null)[]) {
  if (area(poly) <= 0) throw new Error('block outline must be counter-clockwise')
  for (let i = 0; i < poly.length; i++) {
    const z0 = walls[i]
    if (z0 === null || z0 === undefined) continue
    const a = poly[i], b = poly[(i + 1) % poly.length]
    wall.quad([a[0], a[1], z0], [b[0], b[1], z0], [b[0], b[1], z1], [a[0], a[1], z1])
  }
  roof.cap(poly.map(([x, y]) => [x, y, z1] as V3), true)
}

// ── The entrance block, from the orthophoto and the surface model ──
// North-west wing (9.4 m), its corner C runs into the shaft.
const W_A: XY = [-13.4, 6.6], W_B: XY = [-6.96, 0.42], W_C: XY = [-4.13, 3.37], W_D: XY = [-10.57, 9.55]
const W_P = lerp2(W_D, W_C, 0.6) // where the entrance front leaves the wing's north-east wall
const W_TOP = 9.4
// North-east block (9.5 m).
const N_1: XY = [-0.55, 4.6], N_2: XY = [3.1, 4.15], N_3: XY = [4.65, 11.9], N_4: XY = [0.65, 12.2]
const N_TOP = 9.5
const N_F = lerp2(N_4, N_1, 0.33) // where the entrance front meets the block's west wall
// The entrance front between them: two storeys, bowed out to the north
// (the orthophoto and the 2014 aerial photo).
const E_TOP = 8.4
const FRONT: XY[] = (() => {
  const pts: XY[] = []
  const k = 6
  for (let i = 0; i <= k; i++) {
    const t = i / k
    const p = lerp2(W_P, N_F, t)
    const bulge = 1.3 * Math.sin(Math.PI * t)
    const dx = N_F[0] - W_P[0], dy = N_F[1] - W_P[1], l = Math.hypot(dx, dy)
    pts.push([p[0] - (dy / l) * bulge, p[1] + (dx / l) * bulge])
  }
  return pts
})()

if (import.meta.main) {
  await build(true)
  await build(false)
}

async function build(low: boolean) {
  const white = new Part() // shaft, platform fascias, mast white bands
  const alu = new Part() // turret cladding, decks, undersides, roofs, antennas
  const glass = new Part() // windows
  const red = new Part() // mast red bands
  const plaster = new Part() // entrance block
  const lamp = new Part() // obstruction light

  const ROUND = low ? 28 : 48
  const SMOOTH = 30

  // ── The shaft, in lengths between the rings ──
  // Each length runs a little into the ring above and below, inside it.
  const cuts: [number, number][] = [
    [0, GALLERY - 0.4],
    [GALLERY - 0.1, DECKS[0] - 1.4],
    [DECKS[0] - 0.1, DECKS[1] - 1.4],
    [DECKS[1] - 0.1, DECKS[2] - 1.4],
    [DECKS[2] - 0.1, RING - 1.0],
    [RING - 0.1, SHAFT_TOP],
  ]
  for (const [z0, z1] of cuts) lathe([[shaftR(z0), z0], [shaftR(z1), z1]], () => white, ROUND, SMOOTH)
  lathe([[0, 0], [shaftR(0), 0]], () => white, ROUND, 10) // closed underneath

  // ── The gallery ring at 66 m: thin, white edge, grey underside ──
  {
    const r = shaftR(GALLERY) - 0.05
    lathe([[r, GALLERY - 0.55], [6.2, GALLERY - 0.3]], () => alu, ROUND, 10)
    lathe([[6.2, GALLERY - 0.3], [6.2, GALLERY], [r, GALLERY]], () => white, ROUND, 10)
  }

  // ── The three wide antenna platforms ──
  for (const d of DECKS) {
    const r = shaftR(d) - 0.05
    lathe([[r, d - 1.65], [DECK_R - 0.3, d - 0.8]], () => alu, ROUND, 10)
    lathe([[DECK_R - 0.3, d - 0.8], [DECK_R, d - 0.75], [DECK_R, d - 0.08], [DECK_R - 0.08, d]], () => white, ROUND, SMOOTH)
    lathe([[DECK_R - 0.08, d], [r, d]], () => alu, ROUND, 10)
  }
  // ── The narrower ring under the head ──
  {
    const r = shaftR(RING) - 0.05
    lathe([[r, RING - 1.2], [RING_R - 0.2, RING - 0.6]], () => alu, ROUND, 10)
    lathe([[RING_R - 0.2, RING - 0.6], [RING_R, RING - 0.55], [RING_R, RING], [r, RING]], () => white, ROUND, SMOOTH)
  }

  // ── The turret: curved underside, two window rows, bulging rim, roof ring ──
  {
    const r = shaftR(SHAFT_TOP) - 0.1
    const prof: [number, number][] = [
      [r, 96.6], [5.9, 96.8], [6.6, 97.4], [7.0, 98.1], [7.15, 98.6], // 0-3 underside (grey)
      [7.45, 101.2], // 4 gallery windows, leaning out
      [7.5, 101.55], // 5 spandrel
      [7.8, 104.3], // 6 café windows, leaning out
      [7.88, 104.7], [7.85, 105.2], [7.5, 105.9], [6.6, 106.6], [5.9, ROOF_RING], // 7-11 bulging rim, sloping roof ring
      [5.9, INNER_ROOF], [1.1, INNER_ROOF], // 12-13 inner face and inner roof (runs under the mast foot)
    ]
    // Underside and inner roof in the grey metal; the light cladding, rim and roof ring (white in the orthophoto) in white.
    lathe(prof, (b: number) => (b === 4 || b === 6 ? glass : b < 4 || b >= 12 ? alu : white), ROUND, SMOOTH)
  }

  // ── The mast stub (after August 2025): white foot, red, white, red, cap ──
  {
    const MK = low ? 12 : 16
    lathe([[1.4, INNER_ROOF], [1.3, 107.2], [0.8, 108.3], [0.76, 110.4]], () => white, MK, 40)
    const bands: [Part, number][] = [[red, 112.7], [white, 115.0], [red, 118.0]]
    let z0 = 110.4
    for (const [p, z1] of bands) {
      lathe([[0.76, z0], [0.76, z1]], () => p, MK, 40)
      z0 = z1
    }
    lathe([[0.76, 118.0], [0.82, 118.05], [0.82, 118.2], [0, 118.2]], () => alu, MK, 40)
    frustum(alu, [0, 0, 118.15], [0, 0, HEIGHT - 0.4], 0.08, 0.06, 6)
    bead(lamp, [0, 0, HEIGHT - (low ? 0.32 : 0.25)], low ? 0.32 : 0.25)
    if (!low) for (const deg of [0, 120, 240]) bead(lamp, at(deg, 0.8, 115.0 + 0.12), 0.16)
  }

  // ── On the inner roof: the equipment house on the east side (surface model:
  // about 2.5 m over the inner roof) and, in the detail model, the crane jib
  // that reaches out over the rim to the east-south-east (orthophoto; the 1986
  // photo shows it too) ──
  box(alu, 95, 3.3, 2.6, 2.4, INNER_ROOF - 0.05, 108.0)
  if (!low) {
    frustum(alu, [0, 0, 107.6], add(at(102, 8.3, 0), [0, 0, 107.9]), 0.2, 0.16, 4)
    frustum(alu, at(102, 6.2, INNER_ROOF - 0.05), at(102, 6.2, 107.75), 0.12, 0.12, 4)
  }

  // ── Horn antennas on the platforms and dishes (both models: they break
  // the platforms' outline in every photo) ──
  const horn = (deg: number, deckZ: number, size = 1) => {
    const z = deckZ + 1.5 * size
    const a = at(deg, DECK_R - 2.6 * size, z), b = at(deg, DECK_R - 0.1, z + 0.25 * size)
    frustum(alu, a, b, 0.35 * size, 1.15 * size, low ? 8 : 12)
    frustum(alu, at(deg, DECK_R - 2.2 * size, deckZ), at(deg, DECK_R - 2.2 * size, z - 0.2), 0.18, 0.18, 4)
  }
  // A dish on a post standing on the platform at `floor`.
  const disc = (deg: number, floor: number, z: number, rad: number, out = DECK_R - 0.5, aim = deg) => {
    dish(white, alu, at(deg, out, z), toward(aim), rad, rad * 0.55, low ? 10 : 12)
    box(alu, deg, out - rad * 0.2, 0.16, 0.16, floor, z)
  }
  horn(180, DECKS[2])
  horn(175, DECKS[1])
  horn(20, DECKS[2])
  horn(95, DECKS[1], 0.85)
  disc(255, DECKS[2], DECKS[2] + 1.6, 0.95)
  disc(285, DECKS[2], DECKS[2] + 1.3, 0.8, DECK_R - 0.5, 300)
  disc(250, DECKS[1], DECKS[1] + 1.4, 0.85)
  disc(105, RING, RING + 1.0, 0.7, RING_R - 0.4, 120)
  disc(200, DECKS[0], DECKS[0] + 1.3, 0.75)

  // ── The entrance block ──
  {
    // North-west wing: A B C P D (counter-clockwise).
    const W = [W_A, W_B, W_C, W_P, W_D]
    block(plaster, alu, W, W_TOP, [0, 0, E_TOP, 0, 0])
    // Entrance front: C, N1, F, then the curved front back to P. C→N1 runs in
    // the shaft, N1→F and P→C against the taller blocks.
    const E: XY[] = [W_C, N_1, ...[...FRONT].reverse()]
    const ew: (number | null)[] = [null, null, ...FRONT.slice(1).map(() => 0 as number | null), null]
    block(plaster, alu, E, E_TOP, ew)
    // North-east block: N1 N2 N3 N4, west wall split at F.
    block(plaster, alu, [N_1, N_2, N_3, N_4, N_F], N_TOP, [null, 0, 0, 0, E_TOP])
    const OFF = 0.06
    const entGlass = alu // closed building: dark panels, no glow
    // Windows: two storeys, broad panels with piers between.
    const wins = (a: XY, b: XY, rows: [number, number][], n: number, fill = 0.7) => {
      for (const [z0, z1] of rows) {
        for (let i = 0; i < n; i++) {
          const t0 = (i + (1 - fill) / 2) / n, t1 = (i + (1 + fill) / 2) / n
          panel(entGlass, lerp2(a, b, t0), lerp2(a, b, t1), z0, z1, OFF)
        }
      }
    }
    const TWO: [number, number][] = [[0.9, 3.6], [4.9, 8.2]]
    wins(W_A, W_B, TWO, 3) // south-west face
    wins(W_D, W_A, TWO, 2) // north-west end
    wins(W_P, W_D, TWO, 1, 0.75) // north-east face, beside the entrance front
    wins(N_2, N_3, TWO, 3) // east face
    wins(N_3, N_4, TWO, 2) // north end
    wins(N_4, N_F, TWO, 1, 0.75)
    // Entrance front: generic glazed bays on both storeys (the aerial photo
    // shows it glazed). FRONT runs P → F; the outline runs F → P, so each
    // panel goes FRONT[j+1] → FRONT[j].
    for (let j = 0; j < FRONT.length - 1; j++) {
      const a = FRONT[j + 1], b = FRONT[j]
      panel(entGlass, lerp2(a, b, 0.08), lerp2(a, b, 0.92), 4.5, 7.6, OFF)
      panel(entGlass, lerp2(a, b, 0.08), lerp2(a, b, 0.92), 0.6, 3.2, OFF)
    }
    if (!low) {
      // Coping round the tall roofs.
      for (const [poly, z, mask] of [
        [[W_A, W_B, W_C, W_P, W_D], W_TOP, [1, 1, 1, 1, 1]],
        [[N_1, N_2, N_3, N_4, N_F], N_TOP, [0, 1, 1, 1, 1]],
      ] as [XY[], number, number[]][]) {
        for (let i = 0; i < poly.length; i++) {
          if (!mask[i]) continue
          const a = poly[i], b = poly[(i + 1) % poly.length]
          const mx = (a[0] + b[0]) / 2, my = (a[1] + b[1]) / 2
          const dx = b[0] - a[0], dy = b[1] - a[1], l = Math.hypot(dx, dy)
          const n: XY = [dy / l, -dx / l]
          const c: XY = [mx + n[0] * 0.02, my + n[1] * 0.02]
          const deg = (Math.atan2(n[0], n[1]) * 180) / Math.PI
          // A box centred on the wall line, `l` long, along the edge.
          const side = toward(deg + 90), out = toward(deg)
          const lo: V3[] = [], hi: V3[] = []
          for (const [i2, j2] of [[-1, -1], [1, -1], [1, 1], [-1, 1]] as const) {
            const x = c[0] + side[0] * (i2 * (l / 2 + 0.12)) + out[0] * (j2 * 0.12)
            const y = c[1] + side[1] * (i2 * (l / 2 + 0.12)) + out[1] * (j2 * 0.12)
            lo.push([x, y, z - 0.35]); hi.push([x, y, z + 0.12])
          }
          const turn = (lo[1][0] - lo[0][0]) * (lo[2][1] - lo[0][1]) - (lo[1][1] - lo[0][1]) * (lo[2][0] - lo[0][0])
          if (turn < 0) { lo.reverse(); hi.reverse() }
          alu.loft([lo, hi])
          alu.cap(hi, true)
          alu.cap(lo, false)
        }
      }
    }
  }

  // ── Detail only ──
  if (!low) {
    // Turret glazing bars: 40 round each row, standing a little proud.
    const NB = 40
    for (let i = 0; i < NB; i++) {
      const deg = (i * 360) / NB + 4.5
      frustum(alu, at(deg, 7.2, 98.6), at(deg, 7.5, 101.2), 0.09, 0.09, 4)
      frustum(alu, at(deg, 7.55, 101.55), at(deg, 7.85, 104.3), 0.09, 0.09, 4)
    }
    // Standing-seam ribs on the sloping roof ring (2006 and 1986 photos).
    const rib: [number, number][] = [[7.9, 105.22], [7.55, 105.94], [6.63, 106.66], [5.95, 106.86]]
    for (let i = 0; i < NB; i++) {
      const deg = (i * 360) / NB
      for (let k = 0; k < rib.length - 1; k++) {
        frustum(alu, at(deg, rib[k][0], rib[k][1]), at(deg, rib[k + 1][0], rib[k + 1][1]), 0.07, 0.07, 4)
      }
    }
    // A transom in each row.
    lathe([[7.25, 99.85], [7.4, 99.85], [7.4, 100.0], [7.25, 100.0]], () => alu, ROUND, 10)
    lathe([[7.6, 102.9], [7.74, 102.9], [7.74, 103.05], [7.6, 103.05]], () => alu, ROUND, 10)

    // Railings on the platforms, the head ring and the 66 m gallery ring: posts and a top rail.
    const railing = (z: number, r: number, n: number) => {
      for (let i = 0; i < n; i++) {
        const deg = (i * 360) / n
        box(alu, deg, r, 0.07, 0.07, z, z + 1.1)
      }
      lathe([[r + 0.05, z + 1.04], [r + 0.05, z + 1.12], [r - 0.05, z + 1.12], [r - 0.05, z + 1.04], [r + 0.05, z + 1.04]], () => alu, ROUND, 10)
    }
    for (const d of DECKS) railing(d, DECK_R - 0.2, 40)
    railing(RING, RING_R - 0.2, 32)
    railing(GALLERY, 6.05, 32)

    // More antennas.
    horn(300, DECKS[0], 0.8)
    horn(60, DECKS[0], 0.8)
    disc(150, DECKS[1], DECKS[1] + 1.2, 0.6)
    disc(330, DECKS[2], DECKS[2] + 1.2, 0.6)
    disc(20, DECKS[0], DECKS[0] + 1.1, 0.55)
    disc(230, RING, RING + 1.0, 0.55, RING_R - 0.4)

    // Cable ducts up the shaft between the gallery and the first platform,
    // and between the platforms (south, south-west and south-east).
    for (const deg of [165, 195, 215, 140]) {
      for (const [z0, z1] of [[GALLERY, DECKS[0] - 1.65], [DECKS[0], DECKS[1] - 1.65], [DECKS[1], DECKS[2] - 1.65]] as [number, number][]) {
        box(alu, deg, shaftR(z0) + 0.12, 0.35, 0.3, z0 + 0.05, z1 - 0.05)
      }
    }
    // Small stair windows on the south face, one every 6.9 m.
    for (let z = 6; z < GALLERY - 2; z += 6.9) {
      const r = shaftR(z) + 0.07
      const c = at(180, r, 0), s = toward(90)
      const a: XY = [c[0] - s[0] * 0.35, c[1] - s[1] * 0.35], b: XY = [c[0] + s[0] * 0.35, c[1] + s[1] * 0.35]
      glass.quad([a[0], a[1], z], [b[0], b[1], z], [b[0], b[1], z + 0.7], [a[0], a[1], z + 0.7])
    }
    for (const z of [69.5, 73.5, 86.0]) {
      const r = shaftR(z) + 0.07
      const c = at(180, r, 0), s = toward(90)
      const a: XY = [c[0] - s[0] * 0.35, c[1] - s[1] * 0.35], b: XY = [c[0] + s[0] * 0.35, c[1] + s[1] * 0.35]
      glass.quad([a[0], a[1], z], [b[0], b[1], z], [b[0], b[1], z + 0.7], [a[0], a[1], z + 0.7])
    }
  }

  const used = [
    { part: white, material: finish('fst-white', 0xedebe5) },
    { part: alu, material: finish('fst-dark-metal', 0x6e6861) },
    { part: glass, material: finish('fst-bronze-glass', 0xa98a5a, 0.35) },
    { part: red, material: finish('fst-signal-red', 0xc9473a) },
    { part: plaster, material: finish('fst-plaster', 0xdccfa9) },
    { part: lamp, material: finish('neon-obstruction-red', 0xe5382c) },
  ].filter((p) => p.part.triangles > 0)
  const extras = { bearing: 0, elevation: 0, height: HEIGHT }
  if (low) return save(ID, NAME, used, extras, 5000)
  const triangles = used.reduce((n, p) => n + p.part.triangles, 0)
  const glb = writeGlb(NAME, used, { license: 'CC0-1.0', frame: 'Y up, -Z north, +X east; metres; origin at the ground anchor', ...extras })
  if (triangles > 40000 || glb.length > 1_500_000) throw new Error(`detail over budget: ${triangles} triangles, ${glb.length} bytes`)
  const out = new URL(`../models/${ID}.detail.glb`, import.meta.url).pathname
  await Bun.write(out, glb)
  console.log(used.map((p) => `${p.material.name}: ${p.part.triangles}`).join(', '))
  console.log(`${out}: ${triangles} triangles, ${glb.length} bytes`)
}
