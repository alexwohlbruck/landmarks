/**
 * Kuhtor, Hinter der Mauer 2, Rostock: original procedural geometry,
 * CC0-1.0, no textures.  bun generators/rostock-kuhtor.ts
 *
 * Writes two levels of detail in the same frame:
 * - models/rostock-kuhtor.glb, the low model;
 * - models/rostock-kuhtor.detail.glb: the double sawtooth frieze tooth by
 *   tooth, the blind lancet groups as shallow panels split by thin strips
 *   with two little pointed heads to each light, the header-brick rings of
 *   the town-side recesses and of the small windows, the passage arch's two
 *   orders, the stepped heads of the blind niches by the arch, glazing bars,
 *   gutters, downpipes and the ridge and hip rolls of the roof.
 *
 * Frame: x along the city wall (compass 79.7 degrees, roughly east), y
 * through the gate (compass 349.7, roughly north, into the old town), z up,
 * metres; placed with bearing 349.7. Anchor lng 12.143661, lat 54.086720,
 * the centroid of OSM way/34463150.
 *
 * One building: Rostock's oldest surviving city gate, the gate tower of
 * about 1262-1280 in the south city wall. A square brick tower,
 * 11.2 x 9.15 m, with a pointed passage arch through it on a fieldstone
 * plinth, under a steep hipped tile roof with a short ridge and bell-cast
 * eaves. The city wall meets its west side; a small later house stands
 * between the wall and the tower's north-west side (not in OSM, not drawn).
 *
 * Identity, in order: the tall plain brick block under the big hipped tile
 * roof with its kicked eaves; the pointed passage arch with its brick ring
 * and the grey fieldstone plinth; on the field (south) face the double
 * sawtooth frieze, the three groups (2-3-2) of blind lancets above it, the
 * row of five small windows under the eaves, the two blind niches with
 * pointed heads beside the arch and four slits; on the town (north) face
 * four tall round-headed recesses of paler brick, each with two windows,
 * and four small windows above them; on the east face the tall pointed
 * window and the windows over it.
 *
 * Evidence
 *  - OSM (© OpenStreetMap contributors, ODbL): way/34463150, building=yes,
 *    historic=city_gate, barrier=sally_port, building:material=brick,
 *    height 14, roof:shape hipped, roof:height 4, roof:colour #B87E6C,
 *    wikidata Q1791290. Outline 11.2 x 9.15 m.
 *  - Surface model and bare earth, 1 m: © GeoBasis-DE/M-V 2024, DOM1 (WCS
 *    https://www.geodaten-mv.de/dienste/dom_wcs) and DGM (WCS
 *    https://www.geodaten-mv.de/dienste/dgm_wcs). Ridge 19.8 m over the
 *    box's lowest ground, 18.0 m over the ground at the tower's north-east
 *    corner in the highest cell, whose centre lies about 0.3 m off the
 *    ridge on a 45-degree slope, so 18.3 m; the ridge runs along x, 4 to
 *    5 m long; the slopes fall at 45-47 degrees; the roof's lower edge
 *    reads 12-12.6 m. The surface model sits about 1 m north and 0.6 m
 *    west of the OSM outline; the outline is followed. Ground: the town
 *    side (north) is the lowest, the field side (south) about 0.5 m higher,
 *    the west side (the wall's foot) about 0.7 m higher still.
 *  - Orthophoto: © GeoBasis-DE/M-V 2024, 20 cm DOP (WMS
 *    https://www.geodaten-mv.de/dienste/adv_dop): the hipped tile roof and
 *    its short ridge, the wall meeting the west side, the path through.
 *  - Photos (Wikimedia Commons):
 *    Matthias Süßen, "Kuhtor-Rostock-2026-09-msu-11212-1102.jpg", CC BY-SA
 *      4.0, https://commons.wikimedia.org/wiki/File:Kuhtor-Rostock-2026-09-msu-11212-1102.jpg
 *      (field face, square on: used to measure it, 11.2 m over 715 px);
 *    Matthias Süßen, "...-1098.jpg", "...-112121-1095.jpg" (field face from
 *      further off) and "Kuhtor-Rostock-2026-09-msu-11212-.jpg" (town face),
 *      CC BY-SA 4.0,
 *      https://commons.wikimedia.org/wiki/File:Kuhtor-Rostock-2026-09-msu-11212-1098.jpg,
 *      https://commons.wikimedia.org/wiki/File:Kuhtor-Rostock-2026-09-msu-112121-1095.jpg,
 *      https://commons.wikimedia.org/wiki/File:Kuhtor-Rostock-2026-09-msu-11212-.jpg;
 *    Ch. Pagenkopf, "Kuhtor in rostock.jpg", CC BY-SA 3.0,
 *      https://commons.wikimedia.org/wiki/File:Kuhtor_in_rostock.jpg
 *      (town face, square on: used to measure it);
 *    Darkone, "Rostock Kuhtor.jpg", "Rostock Kuhtor 2.jpg" (from the
 *      south-east, sunlit: the east face and the roof) and
 *      "Rostock Kuhtor d1.jpg" (field face), CC BY-SA 2.5,
 *      https://commons.wikimedia.org/wiki/File:Rostock_Kuhtor.jpg,
 *      https://commons.wikimedia.org/wiki/File:Rostock_Kuhtor_2.jpg,
 *      https://commons.wikimedia.org/wiki/File:Rostock_Kuhtor_d1.jpg;
 *    Dietmar Rabich, "Rostock, Kuhtor -- 2024 -- 5370.jpg", CC BY-SA 4.0,
 *      https://commons.wikimedia.org/wiki/File:Rostock,_Kuhtor_--_2024_--_5370.jpg
 *      (from the north-west: the town face edge on, the west side over the
 *      little house, the roof's west hip).
 *  - Look-only: A.Savin, "Rostock asv2018-05 img46 Kuhtor.jpg" (Free Art
 *    License, tagged look-only by tools/photos.py): field face square on,
 *    looked at only to confirm what the Süßen photo shows.
 *  - Published: Kuhtor, built about 1262, the oldest surviving gate of
 *    Rostock (de.wikipedia.org/wiki/Kuhtor_(Rostock)).
 *
 * Heights, z = 0 the lowest ground under the outline (the north-east corner):
 *  - measured (surface model): ridge 18.3; town ground 0.15, field ground
 *    0.65 (bare earth);
 *  - measured from the photos (scaled to the 11.2 m face): eaves 13.15
 *    (12.6 over the field ground, 12.9 over the town ground); passage 3.8 m
 *    wide, a two-centred pointed arch springing low (1.2) to its apex at
 *    3.6; brick ring 5 m wide, apex 4.35, drawn in the roof's tile red so
 *    it reads as the redder header bricks do; plinth to 1.9; field face: niches by the arch 2.0-5.05, slits
 *    6.2-7.0, frieze 8.6-9.1, lancet groups 9.25-11.25, small windows
 *    11.45-12.0; town face: recesses 5.55-11.05, windows 5.85-7.55 and
 *    8.85-10.05 in them, small windows 11.45-12.35; east face: pointed
 *    window 4.8-7.9, windows 9.2-10.5, 11.3-12.2 and 10.9-11.9.
 *  - estimated: the roof's short kick (hips start at the wall line, 0.2 m
 *    over the eave edge) and the overhang (0.3 m), from the photos; the ridge
 *    length (4.8 m) between the surface model and the field-face photo.
 *    Photos taken close up suggest a taller roof (ridge 19-19.5 m) by
 *    perspective; the surface model is followed.
 *
 * Doubts: the west side is hidden below about 9 m by the little house and
 * the wall; it is drawn plain with one small window high up (Rabich). The
 * blind recessed panel low on the east face and the putlog holes are left
 * out. The passage floor rises 0.5 m from the town side to the field side;
 * the map draws that ground. No night photo was found: the windows glow,
 * nothing is floodlit.
 */
import { Part, type V3 } from './mesh'
import { PALETTE, finish } from './palette'
import { triangulate, type XY } from './chi-aon-center'
import { along, archOn, face, rectOn } from './phl-independence-hall'
import { wallSlab, pointedOn } from './amsterdam-westerkerk'
import { saveLods, slabOn, flatOn } from './rostock-rathaus'
import type { MaterialSpec } from './mesh'

type Layer = { part: Part; material: MaterialSpec }

// Footprint (the OSM outline in this frame) and heights.
const X0 = -5.6, X1 = 5.6, Y0 = -4.575, Y1 = 4.575
const CH = 0.2 // corner chamfer
const GN = 0.15, GS = 0.65 // town and field ground
const PL = 1.9 // top of the fieldstone plinth
const EAVE = 13.15, RIDGE = 18.3, RIDGE_HL = 2.4
const OVER = 0.3, KICK_IN = 0, FASCIA = 0.15, KICK_UP = 0.2
// The passage.
const XC = -0.3, PHW = 1.9, SPR = 1.2, PRISE = 2.4
const RING_HW = 2.5, RING_RISE = 3.15

// Wall frames, counter-clockwise, so `out` is outside.
const S: [XY, XY] = [[X0, Y0], [X1, Y0]] // field face, s = x - X0
const E: [XY, XY] = [[X1, Y0], [X1, Y1]] // s = y - Y0
const N: [XY, XY] = [[X1, Y1], [X0, Y1]] // town face, s = X1 - x
const W: [XY, XY] = [[X0, Y1], [X0, Y0]] // s = Y1 - y
const sS = (x: number) => x - X0, sN = (x: number) => X1 - x, sE = (y: number) => y - Y0, sW = (y: number) => Y1 - y

/**
 * A two-centred pointed-arch outline (s, z): half-width w, springing at zs,
 * apex `r` above it, from z0: [left foot, right foot, right arc up to the
 * apex, left arc down].
 */
function pointedOutline(c: number, w: number, z0: number, zs: number, r: number, seg = 5): XY[] {
  const R = (w * w + r * r) / (2 * w), cx = c + w - R // the right arc's centre
  const a1 = Math.atan2(r, c - cx)
  const right: XY[] = []
  for (let k = 0; k <= seg; k++) {
    const t = (k / seg) * a1
    right.push([cx + R * Math.cos(t), zs + R * Math.sin(t)])
  }
  right[seg] = [c, zs + r]
  const left = right.slice(0, seg).reverse().map(([s, z]) => [2 * c - s, z] as XY)
  return [[c - w, z0], [c + w, z0], ...right, ...left]
}

/** A flat polygon (s, z) on wall a→b, `out` in front, concave allowed. */
function wallFace(p: Part, a: XY, b: XY, outline: XY[], out = 0) {
  const { P, n } = along(a, b)
  const ar = outline.reduce((s, q, i) => { const r = outline[(i + 1) % outline.length]; return s + q[0] * r[1] - r[0] * q[1] }, 0)
  const ring = ar < 0 ? [...outline].reverse() : outline
  for (const [i, j, k] of triangulate(ring)) face(p, [ring[i], ring[j], ring[k]].map(([s, z]) => P(s, z, out)), [n[0], n[1], 0])
}

/** The passage opening (s, z) on a face, from z0 up, as an outline running left jamb → over → right jamb. */
function passage(c: number, hw: number, z0: number, zs: number, rise: number, seg: number): XY[] {
  const o = pointedOutline(c, hw, z0, zs, rise, seg)
  // o = [left foot, right foot, right arc up to apex, left arc down]; return left foot, left jamb up, over, right jamb down, right foot
  const arc = o.slice(2) // right springing → apex → left springing
  if (zs <= z0 + 1e-6) return [...arc].reverse()
  return [[c - hw, z0], ...[...arc].reverse(), [c + hw, z0]]
}

/** The part of an outline (left foot → over → right foot) above z = zc, ends cut at zc. */
function above(pts: XY[], zc: number): XY[] {
  const i = pts.findIndex(([, z]) => z > zc), j = pts.length - 1 - [...pts].reverse().findIndex(([, z]) => z > zc)
  const cut = (p: XY, q: XY): XY => [p[0] + ((zc - p[1]) / (q[1] - p[1])) * (q[0] - p[0]), zc]
  return [i > 0 ? cut(pts[i - 1], pts[i]) : pts[0], ...pts.slice(i, j + 1), j < pts.length - 1 ? cut(pts[j + 1], pts[j]) : pts[pts.length - 1]]
}

/** A ring band (horseshoe) between two pointed outlines, from z0. */
function ringBand(outer: XY[], inner: XY[]): XY[] {
  return [...outer, ...[...inner].reverse()]
}

function build(detail: boolean): Layer[] {
  const brick = new Part(), ochre = new Part(), tile = new Part(), stone = new Part(), dark = new Part(), win = new Part()
  const seg = detail ? 10 : 8

  // ---------------------------------------------------------------- body
  // The field and town faces carry the passage; the plinth below PL, brick above.
  for (const [w, c] of [[S, sS(XC)], [N, sN(XC)]] as [[XY, XY], number][]) {
    const L = X1 - X0
    const hole = passage(c, PHW, 0, SPR, PRISE, seg)
    // split the opening's outline where it crosses the plinth's top
    const i = hole.findIndex(([, z]) => z > PL), j = hole.length - 1 - [...hole].reverse().findIndex(([, z]) => z > PL)
    const cut = (p: XY, q: XY): XY => [p[0] + ((PL - p[1]) / (q[1] - p[1])) * (q[0] - p[0]), PL]
    const xl = cut(hole[i - 1], hole[i]), xr = cut(hole[j + 1], hole[j])
    // plinth: two blocks either side of the opening
    wallFace(stone, ...w, [[CH, 0], ...hole.slice(0, i), xl, [CH, PL]], 0.06)
    wallFace(stone, ...w, [xr, ...hole.slice(j + 1), [L - CH, 0], [L - CH, PL]], 0.06)
    // brick above the plinth, notched by the arch
    // (in vertical strips over the arch: ear clipping trips on this outline)
    const arc = [xl, ...hole.slice(i, j + 1), xr]
    wallFace(brick, ...w, [[CH, PL], xl, [xl[0], EAVE], [CH, EAVE]])
    wallFace(brick, ...w, [xr, [L - CH, PL], [L - CH, EAVE], [xr[0], EAVE]])
    for (let k = 0; k + 1 < arc.length; k++) wallFace(brick, ...w, [arc[k], arc[k + 1], [arc[k + 1][0], EAVE], [arc[k][0], EAVE]])
  }
  for (const w of [E, W]) {
    const L = Y1 - Y0
    wallFace(stone, ...w, [[CH, 0], [L - CH, 0], [L - CH, PL], [CH, PL]], 0.06)
    wallFace(brick, ...w, [[CH, PL], [L - CH, PL], [L - CH, EAVE], [CH, EAVE]])
  }
  // chamfered corners, and the plinth's ledge
  const corners: [XY, XY, XY][] = [ // corner, previous-edge direction, next-edge direction
    [[X1, Y0], [1, 0], [0, 1]], [[X1, Y1], [0, 1], [-1, 0]], [[X0, Y1], [-1, 0], [0, -1]], [[X0, Y0], [0, -1], [1, 0]],
  ]
  for (const [c, u, v] of corners) {
    const a: XY = [c[0] - u[0] * CH, c[1] - u[1] * CH], b: XY = [c[0] + v[0] * CH, c[1] + v[1] * CH]
    const nrm: V3 = [(u[0] - v[0]) / Math.SQRT2, (u[1] - v[1]) / Math.SQRT2, 0]
    const a6: XY = [a[0] + u[1] * 0.06, a[1] - u[0] * 0.06], b6: XY = [b[0] + v[1] * 0.06, b[1] - v[0] * 0.06]
    face(stone, [[...a6, 0], [...b6, 0], [...b6, PL], [...a6, PL]] as V3[], nrm)
    face(stone, [[...a, PL], [...a6, PL], [...b6, PL], [...b, PL]] as V3[], [0, 0, 1])
    face(brick, [[...a, PL], [...b, PL], [...b, EAVE], [...a, EAVE]] as V3[], nrm)
  }
  // plinth ledges (the strip between the plinth face and the wall), skipping the passage
  const ledge = (w: [XY, XY], s0: number, s1: number) => {
    const { P } = along(...w)
    face(stone, [P(s0, PL, 0), P(s0, PL, 0.06), P(s1, PL, 0.06), P(s1, PL, 0)], [0, 0, 1])
  }
  for (const [w, c] of [[S, sS(XC)], [N, sN(XC)]] as [[XY, XY], number][]) { ledge(w, CH, c - PHW + 0.12); ledge(w, c + PHW - 0.12, X1 - X0 - CH) }
  for (const w of [E, W]) ledge(w, CH, Y1 - Y0 - CH)

  // ---------------------------------------------------------------- passage
  {
    const prof = passage(XC, PHW, 0, SPR, PRISE, seg) // in (x, z)
    for (let i = 0; i + 1 < prof.length; i++) {
      const [x0, z0] = prof[i], [x1, z1] = prof[i + 1]
      const nrm: V3 = [-(z1 - z0), 0, x1 - x0].map((t) => -t) as V3 // inward: profile runs clockwise (left up, over, right down)
      face(dark, [[x0, Y0, z0], [x1, Y0, z1], [x1, Y1, z1], [x0, Y1, z0]], nrm)
      // the plinth stands 6 cm proud of the faces: carry the passage's sides
      // out through it, so its edge at the opening is closed
      if (Math.min(z0, z1) < PL) {
        const t = (PL - z0) / (z1 - z0)
        const [xa, za, xb, zb] = z0 <= PL && z1 <= PL ? [x0, z0, x1, z1] : z0 <= PL ? [x0, z0, x0 + t * (x1 - x0), PL] : [x0 + t * (x1 - x0), PL, x1, z1]
        face(dark, [[xa, Y0 - 0.06, za], [xb, Y0 - 0.06, zb], [xb, Y0, zb], [xa, Y0, za]], nrm)
        face(dark, [[xa, Y1, za], [xb, Y1, zb], [xb, Y1 + 0.06, zb], [xa, Y1 + 0.06, za]], nrm)
      }
    }
  }
  // the brick rings round the arch on both faces
  for (const [w, c, d] of [[S, sS(XC), 0.2], [N, sN(XC), 0.2]] as [[XY, XY], number, number][]) {
    const outer = above(passage(c, RING_HW, 0, SPR, RING_RISE, seg), PL)
    const inner = above(passage(c, PHW, 0, SPR, PRISE, seg), PL)
    wallSlab(tile, ...w, ringBand(outer, inner), d, 0)
    if (detail) {
      // the inner order, stepped back
      const mid = above(passage(c, (RING_HW + PHW) / 2, 0, SPR, (RING_RISE + PRISE) / 2, seg), PL)
      wallSlab(brick, ...w, ringBand(mid, inner), 0.08, d)
    }
  }

  // ---------------------------------------------------------------- field face (south)
  {
    // blind niches with pointed (gabled) heads beside the arch
    for (const x of [-3.35, 3.2]) {
      const c = sS(x), hw = 0.6
      const z0 = 4.15, z1 = 5.05
      if (detail) {
        // the heads are corbelled out in steps
        const steps = 4, pts: XY[] = [[c - hw, PL], [c + hw, PL]]
        for (let k = 0; k < steps; k++) {
          const hh = hw * (1 - k / steps), zz = z0 + ((z1 - z0) * (k + 1)) / steps
          pts.push([c + hh, zz - (z1 - z0) / steps], [c + hh, zz])
        }
        const right = pts.slice(2), left = [...right].reverse().map(([q, z]) => [2 * c - q, z] as XY)
        wallFace(dark, ...S, [[c - hw, PL], [c + hw, PL], ...right, [c, z1], ...left], 0.06)
      } else flatOn(dark, ...S, [[c - hw, PL], [c + hw, PL], [c + hw, z0], [c, z1], [c - hw, z0]], 0.06)
    }
    // slits
    for (const x of [-3.6, -2.6, 2.6, 3.6]) rectOn(dark, ...S, sS(x), detail ? 0.09 : 0.12, 6.2, 7.0, 0.06)
    // the double sawtooth frieze under a brick ledge
    if (detail) {
      const n = 44, Lx = X1 - X0 - 2 * CH
      for (const [z0, z1] of [[8.6, 8.8], [8.8, 9.0]] as [number, number][]) {
        for (let k = 0; k < n; k++) {
          const s0 = CH + (k / n) * Lx, s1 = CH + ((k + 1) / n) * Lx, sm = (s0 + s1) / 2
          // a tooth: a triangular prism standing out of the wall
          const { P, n: nn, u } = along(...S)
          const d = 0.1
          face(brick, [P(s0, z0, 0), P(s1, z0, 0), P(sm, z0, d)], [0, 0, -1])
          face(brick, [P(s0, z1, 0), P(sm, z1, d), P(s1, z1, 0)], [0, 0, 1])
          face(brick, [P(s0, z0, 0), P(sm, z0, d), P(sm, z1, d), P(s0, z1, 0)], [nn[0] - u[0], nn[1] - u[1], 0])
          face(brick, [P(sm, z0, d), P(s1, z0, 0), P(s1, z1, 0), P(sm, z1, d)], [nn[0] + u[0], nn[1] + u[1], 0])
        }
      }
    } else rectOn(dark, ...S, sS(0), 5.4, 8.6, 9.0, 0.06)
    slabOn(brick, ...S, CH, X1 - X0 - CH, 9.0, 9.12, 0.12)
    // three groups of blind lancets, 2-3-2
    const groups: [number, number][] = [[-3.4, 2], [0, 3], [3.4, 2]]
    const pitch = 1.0, lhw = 0.26, z0 = 9.25, zs = 10.75, rise = 0.5
    for (const [gc, n] of groups) {
      const cs = Array.from({ length: n }, (_, k) => gc + (k - (n - 1) / 2) * pitch)
      if (detail) {
        // one shallow panel per group, split by thin strips, two small pointed heads per light
        const ghw = ((n - 1) * pitch) / 2 + lhw + 0.06
        rectOn(dark, ...S, sS(gc), ghw, z0, zs, 0.06)
        for (const c of cs) {
          for (const d of [-lhw / 2 - 0.01, lhw / 2 + 0.01]) flatOn(dark, ...S, pointedOutline(sS(c + d), lhw / 2 + 0.03, zs - 0.01, zs, rise * 0.8, 4), 0.06)
        }
        for (let k = 0; k + 1 < n; k++) slabOn(brick, ...S, sS((cs[k] + cs[k + 1]) / 2) - 0.07, sS((cs[k] + cs[k + 1]) / 2) + 0.07, z0, zs + 0.35, 0.12)
      } else {
        for (const c of cs) flatOn(dark, ...S, pointedOutline(sS(c), lhw, z0, zs, rise, 4), 0.06)
      }
    }
    // the five small windows under the eaves
    for (const x of [-3.75, -2.4, 0, 2.4, 3.75]) {
      rectOn(win, ...S, sS(x), 0.22, 11.45, 12.0, 0.06)
      if (detail) slabOn(brick, ...S, sS(x) - 0.32, sS(x) + 0.32, 12.0, 12.14, 0.06)
    }
  }

  // ---------------------------------------------------------------- town face (north)
  for (const x of [-2.7, -0.9, 0.9, 2.7]) {
    const c = sN(x)
    archOn(ochre, ...N, c, 0.55, 5.55, 10.5, 0.06, detail ? 10 : 8)
    if (detail) {
      // the header-brick ring round the recess's head, and its jambs
      const outer: XY[] = [], inner: XY[] = []
      for (let k = 0; k <= 10; k++) {
        const t = (k / 10) * Math.PI
        outer.push([c + 0.72 * Math.cos(t), 10.5 + 0.72 * Math.sin(t)])
        inner.push([c + 0.55 * Math.cos(t), 10.5 + 0.55 * Math.sin(t)])
      }
      wallSlab(brick, ...N, [...outer, ...[...inner].reverse()], 0.05, 0)
      for (const sg of [-1, 1]) slabOn(brick, ...N, c + sg * 0.635 - 0.085, c + sg * 0.635 + 0.085, 5.55, 10.5, 0.05)
      slabOn(brick, ...N, c - 0.62, c + 0.62, 5.45, 5.6, 0.12) // sill of the recess
    }
    for (const [z0, zs] of [[5.85, 7.27], [8.85, 9.77]] as [number, number][]) {
      archOn(win, ...N, c, 0.28, z0, zs, 0.12, 6)
      if (detail) {
        rectOn(dark, ...N, c, 0.03, z0, zs + 0.2, 0.18)
        rectOn(dark, ...N, c, 0.28, (z0 + zs) / 2 + 0.1, (z0 + zs) / 2 + 0.16, 0.18)
      }
    }
    rectOn(win, ...N, c, 0.25, 11.45, 12.35, 0.06)
    if (detail) slabOn(brick, ...N, c - 0.36, c + 0.36, 12.35, 12.5, 0.06)
  }

  // ---------------------------------------------------------------- east face
  {
    const c = sE(1.9)
    if (detail) wallSlab(brick, ...E, ringBand(passage(c, 0.58, 4.8, 7.25, 0.85, 5), passage(c, 0.42, 4.8, 7.25, 0.7, 5)), 0.09, 0)
    pointedOn(win, ...E, c, 0.42, 4.8, 7.25, 0.06, 5)
    if (detail) { rectOn(dark, ...E, c, 0.035, 4.8, 7.8, 0.12); rectOn(dark, ...E, c, 0.42, 6.05, 6.12, 0.12) }
    rectOn(win, ...E, c, 0.33, 9.2, 10.5, 0.06)
    rectOn(win, ...E, sE(0.5), 0.28, 11.3, 12.2, 0.06)
    rectOn(win, ...E, sE(2.5), 0.28, 10.9, 11.9, 0.06)
    if (detail) for (const [cc, hw, z] of [[c, 0.33, 10.5], [sE(0.5), 0.28, 12.2], [sE(2.5), 0.28, 11.9]] as [number, number, number][]) slabOn(brick, ...E, cc - hw - 0.1, cc + hw + 0.1, z, z + 0.14, 0.06)
    // slits by the south corner, as on the field face
    for (const y of [-3.6]) rectOn(dark, ...E, sE(y), detail ? 0.09 : 0.12, 6.2, 7.0, 0.06)
  }

  // ---------------------------------------------------------------- west face
  rectOn(win, ...W, sW(2.6), 0.22, 11.6, 12.2, 0.06)
  for (const y of [-2.4, -3.4]) rectOn(dark, ...W, sW(y), detail ? 0.09 : 0.12, 6.2, 7.0, 0.06)

  // ---------------------------------------------------------------- roof
  {
    const ring = (d: number): XY[] => [[X0 - d, Y0 - d], [X1 + d, Y0 - d], [X1 + d, Y1 + d], [X0 - d, Y1 + d]]
    const edge = ring(OVER), kick = ring(-KICK_IN), wall = ring(0)
    const ze = EAVE + FASCIA, zk = ze + KICK_UP
    const ridge: XY[] = [[-RIDGE_HL, 0], [RIDGE_HL, 0], [RIDGE_HL, 0], [-RIDGE_HL, 0]]
    const v = (q: XY, z: number): V3 => [q[0], q[1], z]
    for (let i = 0; i < 4; i++) {
      const j = (i + 1) % 4
      const on: V3 = [[0, -1, 0], [1, 0, 0], [0, 1, 0], [-1, 0, 0]][i] as V3
      // soffit, fascia, kicked lower slope, upper slope
      face(dark, [v(wall[i], EAVE), v(wall[j], EAVE), v(edge[j], EAVE), v(edge[i], EAVE)], [0, 0, -1])
      face(dark, [v(edge[i], EAVE), v(edge[j], EAVE), v(edge[j], ze), v(edge[i], ze)], on)
      face(tile, [v(edge[i], ze), v(edge[j], ze), v(kick[j], zk), v(kick[i], zk)], [on[0], on[1], 1])
      const top = ridge[i][0] === ridge[j][0] && ridge[i][1] === ridge[j][1]
        ? [v(kick[i], zk), v(kick[j], zk), v(ridge[i], RIDGE)]
        : [v(kick[i], zk), v(kick[j], zk), v(ridge[j], RIDGE), v(ridge[i], RIDGE)]
      face(tile, top, [on[0], on[1], 1])
    }
    if (detail) {
      // ridge and hip rolls
      const roll = (a: V3, b: V3) => {
        const d = 0.09
        const ab: V3 = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], L = Math.hypot(...ab)
        const t: V3 = [ab[0] / L, ab[1] / L, ab[2] / L]
        // a side vector, horizontal and across the roll
        let sx = -t[1], sy = t[0]; const sl = Math.hypot(sx, sy) || 1; sx /= sl; sy /= sl
        const up: V3 = [t[1] * 0 - t[2] * sy, t[2] * sx - t[0] * 0, t[0] * sy - t[1] * sx]
        const P = (p: V3, ks: number, ku: number): V3 => [p[0] + sx * ks * d + up[0] * ku * d, p[1] + sy * ks * d + up[1] * ku * d, p[2] + up[2] * ku * d - 0.02]
        const prof: [number, number][] = [[-1, -0.6], [-0.7, 0.9], [0, 1.3], [0.7, 0.9], [1, -0.6]]
        for (let k = 0; k + 1 < prof.length; k++) {
          const [s0, u0] = prof[k], [s1, u1] = prof[k + 1]
          const nn: V3 = [sx * (s0 + s1) / 2 + up[0], sy * (s0 + s1) / 2 + up[1], up[2]]
          face(tile, [P(a, s0, u0), P(a, s1, u1), P(b, s1, u1), P(b, s0, u0)], nn)
        }
        // both ends closed
        for (const [q, g] of [[a, -1], [b, 1]] as [V3, number][]) face(tile, prof.map(([s, u]) => P(q, s, u)), [t[0] * g, t[1] * g, t[2] * g])
      }
      roll([-RIDGE_HL, 0, RIDGE], [RIDGE_HL, 0, RIDGE])
      for (const [k, r] of [[kick[0], ridge[0]], [kick[1], ridge[1]], [kick[2], ridge[2]], [kick[3], ridge[3]]] as [XY, XY][]) roll(v(k, zk), v(r, RIDGE))
      // gutters along the long sides and downpipes at the corners (as in the photos)
      slabOn(dark, [X0 - OVER, Y0 - OVER], [X1 + OVER, Y0 - OVER], 0, X1 - X0 + 2 * OVER, EAVE - 0.05, EAVE + 0.12, 0.16, 0, true, true, true)
      slabOn(dark, [X1 + OVER, Y1 + OVER], [X0 - OVER, Y1 + OVER], 0, X1 - X0 + 2 * OVER, EAVE - 0.05, EAVE + 0.12, 0.16, 0, true, true, true)
      slabOn(dark, [X1 - 0.41, Y0], [X1 - 0.29, Y0], 0, 0.12, 0.3, EAVE, 0.12, 0)
      slabOn(dark, [X0, Y1 - 0.29], [X0, Y1 - 0.41], 0, 0.12, 0.3, EAVE, 0.12, 0)
    }
  }

  return [
    { part: brick, material: finish('kuhtor-brick', 0xab6b52) },
    { part: ochre, material: finish('kuhtor-ochre-brick', 0xb27e62) },
    { part: tile, material: finish('kuhtor-tile', 0xbd6448) },
    { part: stone, material: finish('kuhtor-fieldstone', 0x948b7e) },
    { part: dark, material: finish('kuhtor-shadow', 0x6e4537) },
    { part: win, material: PALETTE.window },
  ]
}

await saveLods('rostock-kuhtor', 'Kuhtor', build(false), build(true), {
  frame: 'x east-ish (compass 79.7), y north-ish (compass 349.7), z up; metres; bearing 349.7; origin on the ground at the anchor',
  anchor: [54.08672, 12.143661],
  bearing: 349.7,
})
