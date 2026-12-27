/**
 * Altstädtisches Rathaus, Schwerin (Am Markt 14): the town hall on the east
 * side of the Markt, a row of four older gabled houses behind the
 * Tudor-Gothic front that Georg Adolph Demmler put across them in 1835:
 * two crenellated corner pavilions with great blind arches, a lower
 * crenellated middle of six round-arched bays with a corbel frieze, and the
 * gilded horseman (the town's founder figure) on a raised merlon in the
 * centre. A passage runs through the south pavilion to the Schlachtermarkt,
 * where the four houses show their gables: two modern brick gables with
 * glazed bands, a brick house with a timber-framed gable and a
 * timber-framed house over the passage's pointed brick arch.
 * Original procedural geometry, CC0-1.0.
 *   bun generators/schwerin-rathaus.ts
 * Writes models/schwerin-rathaus.glb (Low) and
 * models/schwerin-rathaus.detail.glb (High).
 *
 * Frame: x along the market front from its north end to its south end,
 * y from the front (y = -8.8) back to the Schlachtermarkt, z up, metres;
 * bearing 106.7 (the front's OSM edges run at 16.4-17.5 deg true, so the
 * front faces local south). Origin = area centroid of OSM way/97839353,
 * 11.4155128 E, 53.6289325 N.
 *
 * What makes it the Rathaus, and how each is drawn
 * 1. The two corner pavilions: corner pilasters, a string course, two
 *    round-arched openings on each floor, the great blind arch over the
 *    upper pair, a plain frieze, a corbel frieze, a deep cornice and
 *    crenellation with narrow deep slots, on all four sides.
 * 2. The middle: six bays of round-arched windows (the fifth below is the
 *    main door up three steps) under blind arcades, upper windows with
 *    arched hoods, the clock between the third and fourth, the corbel
 *    frieze, cornice and crenellation.
 * 3. The gilded horseman on the wider, raised central merlon (one gold
 *    material, used only here and on the clock).
 * 4. The tiled roof behind the middle's parapet and the four gabled
 *    houses behind, ridges running back to their east gables.
 * 5. The passage: two open arches in the south pavilion (fanlights in
 *    their heads), a white-washed passage, and the pointed brick arch on
 *    the east side.
 *
 * Sources
 * - OSM, (c) OpenStreetMap contributors, ODbL: way/97839353 (amenity=
 *   townhall, Q836826) and its building:part ways 210204634 (front range),
 *   210204637, 210204639, 210204644, 210204645 (the four houses),
 *   210204642, 210204646, 210204648 (front strip, pavilions), 210206560,
 *   210206562, 210206563, 210206566 (ground floor, passage piers, passage
 *   strip). Not modelled: way/210206561 (a bridge at 3-7 m from the north
 *   house across the lane to the next block, outside the outline) and the
 *   Auktionshaus Am Markt 13 (way/97839315 with 210204635), a separate
 *   house the front does not take in.
 * - (c) GeoBasis-DE/M-V: DOM1 1 m surface model and DGM1 bare earth (WCS
 *   https://www.geodaten-mv.de/dienste/dom_wcs, .../dgm_wcs) for the
 *   heights; 20 cm orthophoto (WMS https://www.geodaten-mv.de/dienste/adv_dop)
 *   for the plan of the roofs.
 * - Map terrain: Mapterhorn via tools/terrain.ts (see Ground).
 * - Published: https://de.wikipedia.org/wiki/Altstädtisches_Rathaus_Schwerin
 *   (front by G. A. Demmler 1835 in the Tudor style over medieval houses;
 *   the golden horseman).
 * - Photos (Wikimedia Commons), opened and compared:
 *   "Town hall of Schwerin (2)", Krzysztof Golik, CC BY-SA 4.0 (2023, frontal and rectified; every facade height and width)
 *     https://commons.wikimedia.org/wiki/File:Town_hall_of_Schwerin_(2).jpg
 *   "Town hall of Schwerin (1)", Krzysztof Golik, CC BY-SA 4.0 (2023, from the south-west: the passage arches, the pavilion's side)
 *     https://commons.wikimedia.org/wiki/File:Town_hall_of_Schwerin_(1).jpg
 *   "Schwerin, das Rathaus", Dguendel, CC BY 4.0 (2023, south-west)
 *     https://commons.wikimedia.org/wiki/File:Schwerin,_das_Rathaus.jpg
 *   "Town hall (Schwerin)", Thomas Dahlstrøm Nielsen, CC BY 4.0 (2026, frontal at dusk; night look)
 *     https://commons.wikimedia.org/wiki/File:Town_hall_(Schwerin).jpg
 *   "Rathaus von Schwerin", Dr.Xos, CC BY-SA 4.0 (2024, frontal)
 *     https://commons.wikimedia.org/wiki/File:Rathaus_von_Schwerin.jpg
 *   "2012.02.26.145527 Rathaus Markt Schwerin", Hermann Luyken, CC0 (2012, frontal, before the salmon repaint)
 *     https://commons.wikimedia.org/wiki/File:2012.02.26.145527_Rathaus_Markt_Schwerin.jpg
 *   "Schwerin Rathaus Ostseite 2008-06-20 002", Niteshift, CC BY 3.0 (the east gables)
 *     https://commons.wikimedia.org/wiki/File:Schwerin_Rathaus_Ostseite_2008-06-20_002.jpg
 *   "Schwerin Rathaus 2008-06-20 003", Niteshift, CC BY 3.0 (the passage's pointed east arch)
 *     https://commons.wikimedia.org/wiki/File:Schwerin_Rathaus_2008-06-20_003.jpg
 *   "Schwerin Rathaus Reiterfigur 2008-06-20 004", Niteshift, CC BY 3.0 (the horseman and its pedestal)
 *     https://commons.wikimedia.org/wiki/File:Schwerin_Rathaus_Reiterfigur_2008-06-20_004.jpg
 *   "Schwerin Markt Blick vom Dom 2014-05-10 20" and "... 22", Niteshift, CC BY-SA 3.0 (from the Dom tower: the roofs)
 *     https://commons.wikimedia.org/wiki/File:Schwerin_Markt_Blick_vom_Dom_2014-05-10_22.JPG
 *   "Blick über schwerin2016 14", Z thomas, CC BY-SA 4.0 (from the Dom tower: pavilion tops, the four roofs)
 *     https://commons.wikimedia.org/wiki/File:Blick_%C3%BCber_schwerin2016_14.jpg
 *   "Schwerin town hall snow (4362455398)", Harald Hoyer, CC BY-SA 2.0; "Schwerin, Rathaus-2", Gymnasium Melle, CC BY-SA 3.0 (frontal)
 *
 * Measured / published / estimated (model z; y = 0 is the lowest map
 * ground under the plan, about 45.07 m; DOM heights less 1.19)
 * - Plan: OSM. The pavilions (7.7 m wide, 4.4 deep) and the middle's
 *   0.3 m set-back from OSM and the DOM; the four house strips from the
 *   DOM's ridges and valleys (OSM's part edges lie up to 2 m off them).
 * - From the DOM: pavilion crenellation top 13.9, middle crenellation top
 *   11.0, front roof ridge 14.5, the houses' ridges 14.3-14.5 and valleys
 *   9.8, the east walls' line.
 * - From the rectified frontal photo (scale from the OSM front, 34.2 m;
 *   heights above the facade datum FD = 0.8, the street in front of the
 *   north pavilion): pavilion string course 4.1-4.3, openings 1.5 m wide
 *   springing at 2.17 (ground) and 7.4 (upper), the great blind arch to
 *   10.06, pilaster caps 9.9-10.2, corbel frieze 10.8-11.5, cornice to
 *   11.95, crenellation to 13.06 with slots 0.17 wide and 0.65 deep and
 *   merlons at 0.79 m; middle: six bays, upper windows 1.05 m wide from
 *   4.7 to 6.94, ground openings 1.55 m wide, corbel frieze 8.1-8.9,
 *   crenellation 9.1-10.2; the central merlon 1.24 m wide and 0.47 m
 *   higher; the passage arches 1.5 m wide with a 0.8 m pier.
 * - Estimated: the horseman's size (photographed only from below; drawn
 *   about 1.4 m tall, a little larger than it is, so it reads), the
 *   passage's height (3.75, OSM gives 3) and the east arch's springing,
 *   the side faces of the pavilions (one window per floor), the east
 *   gables' window bands and timber framing (one photo, from the
 *   north-east), the north wall of the north house (no photo: brick with
 *   three rows of windows).
 * - Colours from the 2023 photos: salmon render 0xdf9f7f (it was sand
 *   coloured until about 2015), white frames and doors, red tile 0xb3664a,
 *   darker brown brick 0x8c5243 for the east gables, gold for the horseman.
 * - Ground: the map terrain slopes 0.9 m down from the north-west corner
 *   to the south-east. Facade features are built from FD = 0.8 (the street
 *   in front of the middle on the map terrain); walls run plain down to
 *   y = 0. Elevation 0.
 * - Night: windows glow; the night photo shows no floodlighting.
 * - Not drawn: the gilt "RATHAUS" lettering, flagpoles, the rustication
 *   joints of the middle, pinnacles (the photos show none).
 */
import { Part, type MaterialSpec, type V3 } from './mesh'
import { PALETTE, finish } from './palette'
import { makeKit, writeModel, face, rect, orient, poly, type XY, type Face } from './schwerin-staatstheater'

// ===== Triangulation ========================================================
// The kit's ear clipper tests a new bridge only against the original rings, so
// with many holes two bridges can cross. This one tests against the ring as
// it grows, joins holes from the right (largest x first) and fails loudly.
const crossP = (o: XY, a: XY, b: XY) => (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0])
function segX(a: XY, b: XY, c: XY, d: XY) {
  const d1 = crossP(c, d, a), d2 = crossP(c, d, b), d3 = crossP(a, b, c), d4 = crossP(a, b, d)
  return d1 * d2 < -1e-12 && d3 * d4 < -1e-12
}
const onSeg = (p: XY, a: XY, b: XY) => {
  const l = Math.hypot(b[0] - a[0], b[1] - a[1])
  if (l < 1e-12 || Math.abs(crossP(a, b, p)) / l > 1e-7) return false
  const t = ((p[0] - a[0]) * (b[0] - a[0]) + (p[1] - a[1]) * (b[1] - a[1])) / (l * l)
  return t > 1e-9 && t < 1 - 1e-9
}
function triangulate(outer: XY[], holes: XY[][] = []): XY[][] {
  let ring = orient(outer, true).slice()
  const hs = holes.map((h) => orient(h, false)).sort((a, b) => Math.max(...b.map((p) => p[0])) - Math.max(...a.map((p) => p[0])))
  hs.forEach((h, hi) => {
    const others = hs.slice(hi + 1)
    let best: [number, number, number] | null = null
    for (let i = 0; i < h.length; i++) for (let j = 0; j < ring.length; j++) {
      const a = h[i], b = ring[j], d = Math.hypot(a[0] - b[0], a[1] - b[1])
      if (best && d >= best[2]) continue
      let ok = true
      for (const r of [ring, h, ...others]) for (let k = 0; k < r.length && ok; k++) {
        const c = r[k], e = r[(k + 1) % r.length]
        if (c === a || e === a || c === b || e === b) continue
        if ((c[0] === b[0] && c[1] === b[1]) || (e[0] === b[0] && e[1] === b[1])) continue
        if (segX(a, b, c, e)) ok = false
      }
      {
        // the bridge must leave b into the polygon's interior wedge (matters where b is a bridge's duplicate)
        const pv = ring[(j + ring.length - 1) % ring.length], nx = ring[(j + 1) % ring.length]
        const l1 = crossP(pv, b, a) > 1e-12, l2 = crossP(b, nx, a) > 1e-12
        if (crossP(pv, b, nx) > 0 ? !(l1 && l2) : !(l1 || l2)) ok = false
      }
      if (ok) for (const r of [ring, h, ...others]) for (const q of r) if (ok && q !== a && q !== b && !(q[0] === b[0] && q[1] === b[1]) && onSeg(q, a, b)) ok = false
      if (ok) best = [i, j, d]
    }
    if (!best) throw new Error('no bridge')
    const [i, j] = best
    const hr = [...h.slice(i), ...h.slice(0, i), h[i]]
    ring = [...ring.slice(0, j + 1), ...hr, ring[j], ...ring.slice(j + 1)]
  })
  const idx = ring.map((_, i) => i), tris: XY[][] = []
  const inTri = (p: XY, a: XY, b: XY, c: XY) => crossP(a, b, p) > 1e-9 && crossP(b, c, p) > 1e-9 && crossP(c, a, p) > 1e-9
  while (idx.length > 3) {
    let cut = false
    for (let k = 0; k < idx.length; k++) {
      const a = ring[idx[(k + idx.length - 1) % idx.length]], b = ring[idx[k]], c = ring[idx[(k + 1) % idx.length]]
      if (crossP(a, b, c) <= 1e-9) continue
      let empty = true
      for (const m of idx) {
        const p = ring[m]
        if ((p[0] === a[0] && p[1] === a[1]) || (p[0] === b[0] && p[1] === b[1]) || (p[0] === c[0] && p[1] === c[1])) continue
        if (inTri(p, a, b, c) || onSeg(p, c, a)) { empty = false; break }
      }
      if (!empty) continue
      tris.push([a, b, c]); idx.splice(k, 1); cut = true; break
    }
    if (!cut) {
      // drop a degenerate (collinear) vertex, or give up loudly
      const k = idx.findIndex((_, k2) => Math.abs(crossP(ring[idx[(k2 + idx.length - 1) % idx.length]], ring[idx[k2]], ring[idx[(k2 + 1) % idx.length]])) <= 1e-9)
      if (k < 0) throw new Error(`triangulate: stuck with ${JSON.stringify(idx.map((i) => ring[i].map((v) => +v.toFixed(3))))}`)
      idx.splice(k, 1)
    }
  }
  if (idx.length === 3 && crossP(ring[idx[0]], ring[idx[1]], ring[idx[2]]) > 1e-9) tris.push(idx.map((i) => ring[i]))
  return tris
}

// ===== Plan ==================================================================
const XN = -14.3, XS = 19.9 // the front's north and south ends
const XP1 = -6.6, XP2 = 12.2 // the pavilions' inner sides
const YF = -8.8, YM = -8.5 // pavilion front, middle front
const YP = -4.4 // the pavilions' back, the front roof's ridge line
const YH = -4.4 // where the houses start (against the pavilions' backs)
const HOUSES = [
  { x0: XN, x1: -4.5, yb: 10.25 },
  { x0: -4.5, x1: 5.0, yb: 10.25 },
  { x0: 5.0, x1: 12.5, yb: 9.2 },
  { x0: 12.5, x1: XS, yb: 8.0 },
]
const PASS = { x0: 14.17, x1: 17.93, pier0: 15.67, pier1: 16.43, z: 3.75 } // the passage
const FD = 0.8 // facade datum (street in front)
const BRIDGE = { x0: -18.7, y0: 1.5, y1: 4.55, z: 3.0 } // the bridge over the lane north of the north house
// Heights (z)
const PAV = { str0: 4.9, str1: 5.1, cap0: 10.7, cap1: 11.0, cor0: 11.6, cor1: 12.3, cn1: 12.75, slot: 13.2, top: 13.86, roof: 12.9 }
const MID = { sill: 5.3, cor0: 8.9, cor1: 9.7, cn1: 9.9, slot: 10.35, top: 11.0 }
const RIDGE_F = 14.5, RIDGE_H = 14.3, EAVE_H = 9.8
const PAV_OPEN = [-1.13, 1.13] // opening offsets from a pavilion's centre

export function buildRathaus(detail: boolean) {
  const K = makeKit(detail)
  const { fbox, box, archBand, fpoly, lathe, cyl, lump, limb, disc } = K
  const wall = new Part(), white = new Part(), roof = new Part(), brick = new Part(), win = new Part(), gold = new Part()
  const ARC = detail ? 8 : 4
  const REC = detail ? 0.22 : 0.18 // window recess

  // ----- helpers -------------------------------------------------------------
  /** A face polygon with holes, in the face's (s, h) plane at depth d. */
  function holed(part: Part, F: Face, outer: XY[], holes: XY[][], d = 0) {
    for (const t of triangulate(outer, holes)) poly(part, t.map(([s, h]) => F.P(s, h, d)), F.N)
  }
  /** Reveals round an opening (CCW in s,h), from depth d0 to d1, facing into it; edges along h = skipH left out. */
  function reveal(part: Part, F: Face, hole: XY[], d0: number, d1: number, skipH?: number) {
    const r = orient(hole, true)
    for (let i = 0; i < r.length; i++) {
      const p = r[i], q = r[(i + 1) % r.length]
      if (skipH !== undefined && Math.abs(p[1] - skipH) < 1e-6 && Math.abs(q[1] - skipH) < 1e-6) continue
      const ds = q[0] - p[0], dh = q[1] - p[1]
      if (Math.hypot(ds, dh) < 1e-6) continue
      poly(part, [F.P(p[0], p[1], d0), F.P(q[0], q[1], d0), F.P(q[0], q[1], d1), F.P(p[0], p[1], d1)], [F.t[0] * -dh, F.t[1] * -dh, ds])
    }
  }
  /** A round-headed opening outline: jambs from h0 to hs, a semicircle over them. */
  function archShape(s: number, w: number, h0: number, hs: number, n = ARC): XY[] {
    const pts: XY[] = [[s - w / 2, h0], [s + w / 2, h0]]
    for (let i = 0; i <= n; i++) pts.push([s + (w / 2) * Math.cos((Math.PI * i) / n), hs + (w / 2) * Math.sin((Math.PI * i) / n)])
    return pts
  }
  /** A two-centred pointed arch outline: jambs from h0 to hs, apex at ha. */
  function pointedShape(s: number, w: number, h0: number, hs: number, ha: number, n = ARC): XY[] {
    const a = w / 2, rise = ha - hs, c = (rise * rise - a * a) / (2 * a), r = a + c, th = Math.atan2(rise, c)
    const pts: XY[] = [[s - a, h0], [s + a, h0]]
    for (let i = 0; i <= n; i++) pts.push([s - c + r * Math.cos((th * i) / n), hs + r * Math.sin((th * i) / n)])
    for (let i = n - 1; i >= 0; i--) pts.push([s + c - r * Math.cos((th * i) / n), hs + r * Math.sin((th * i) / n)])
    return pts
  }
  /** Part of an outline at or below h (a polygon clipped by a horizontal line). */
  function clipBelow(pts: XY[], h: number, keepBelow = true): XY[] {
    const out: XY[] = []
    const inside = (p: XY) => (keepBelow ? p[1] <= h + 1e-9 : p[1] >= h - 1e-9)
    for (let i = 0; i < pts.length; i++) {
      const p = pts[i], q = pts[(i + 1) % pts.length]
      if (inside(p)) out.push(p)
      if (inside(p) !== inside(q)) { const t = (h - p[1]) / (q[1] - p[1]); out.push([p[0] + (q[0] - p[0]) * t, h]) }
    }
    return out
  }
  type Open = { shape: XY[]; kind: 'win' | 'door' | 'none'; spring?: number; s?: number; w?: number; bars?: 'cross' | 'fan' | 'tall' | 'band' }
  /**
   * A wall face over outline `outer` with recessed openings: the face with
   * holes, reveals, and at the back a window panel, or a white door leaf
   * with a glazed fanlight over its springing. Detail adds white bars.
   */
  function facade(part: Part, F: Face, outer: XY[], opens: Open[], depth = REC) {
    holed(part, F, outer, opens.map((o) => o.shape))
    for (const o of opens) {
      reveal(part, F, o.shape, -depth, 0)
      if (o.kind === 'win') fpoly(win, F, o.shape, -depth)
      if (o.kind === 'door') {
        const sp = o.spring as number
        fpoly(white, F, clipBelow(o.shape, sp), -depth)
        fpoly(win, F, clipBelow(o.shape, sp, false), -depth)
      }
      if (detail && o.kind !== 'none' && o.s !== undefined) bars(F, o, -depth)
    }
  }
  /** White glazing bars on an opening (detail): a mullion and transom, fanlight spokes. */
  function bars(F: Face, o: Open, d: number) {
    const s = o.s as number, w = o.w as number, sp = o.spring ?? 0
    const lo = Math.min(...o.shape.map((p) => p[1])), hi = Math.max(...o.shape.map((p) => p[1]))
    const b = 0.09, dd = d + 0.04
    const bar = (s0: number, s1: number, h0: number, h1: number) => fbox(white, F, s0, s1, h0, h1, d, dd, 'k')
    if (o.bars === 'band') {
      for (let h = lo + 2.2; h < hi - 0.6; h += 2.2) bar(s - w / 2, s + w / 2, h - 0.1, h + 0.1)
      bar(s - b / 2, s + b / 2, lo, Math.min(hi, sp || hi))
      return
    }
    if (o.kind === 'win') {
      if (sp) bar(s - w / 2, s + w / 2, sp - b / 2, sp + b / 2) // transom at the springing
      bar(s - b / 2, s + b / 2, lo, sp || hi) // mullion
      if (o.bars === 'tall' && sp) bar(s - w / 2, s + w / 2, lo + (sp - lo) * 0.55 - b / 2, lo + (sp - lo) * 0.55 + b / 2)
      if (o.bars === 'cross' && !sp) bar(s - w / 2, s + w / 2, (lo + hi) / 2 - b / 2, (lo + hi) / 2 + b / 2)
    }
    if (sp && (o.bars === 'fan' || o.kind === 'door' || o.bars === 'tall')) {
      // fanlight spokes from the springing centre
      const r = w / 2
      for (const a of [Math.PI / 4, Math.PI / 2, (3 * Math.PI) / 4]) {
        const c = Math.cos(a), sn = Math.sin(a), n: XY = [-sn, c]
        const p0: XY = [s + 0.12 * c, sp + 0.12 * sn], p1: XY = [s + (r - 0.02) * c, sp + (r - 0.02) * sn]
        const q = (p: XY, k: number): V3 => F.P(p[0] + n[0] * k * b * 0.5, p[1] + n[1] * k * b * 0.5, dd)
        poly(white, [q(p0, -1), q(p1, -1), q(p1, 1), q(p0, 1)], F.N)
      }
      if (o.kind === 'door') {
        // the door's diamond lattice as a few bold bars, and its frame
        bar(s - b / 2, s + b / 2, lo, sp)
        bar(s - w / 2, s + w / 2, sp - 0.12, sp)
      }
    }
  }
  /** A merlon row along a face from s0 to s1: a base band to `slot`, merlons to `top`, t thick (into the face). */
  function crenel(F: Face, s0: number, s1: number, z0: number, slot: number, top: number, t: number, pitch = 0.79, gap = 0.17, merge: number[] = []) {
    fbox(wall, F, s0, s1, z0, slot, -t, 0, 'b')
    const n = Math.max(1, Math.round((s1 - s0 + gap) / pitch)), p = (s1 - s0 + gap) / n
    let i = 0
    while (i < n) {
      let a = s0 + i * p, b = a + p - gap
      if (merge.includes(i)) { b += p; i++ }
      fbox(wall, F, a, b, slot, top, -t, 0, 'b')
      if (detail && b - a < 1.0) {
        // the recessed panel: a raised frame round each merlon's face
        const f = 0.09, h0 = slot + 0.1, h1 = top - 0.1
        fbox(wall, F, a + 0.06, b - 0.06, h0, h0 + f, 0, 0.05, 'k')
        fbox(wall, F, a + 0.06, b - 0.06, h1 - f, h1, 0, 0.05, 'k')
        fbox(wall, F, a + 0.06, a + 0.06 + f, h0 + f, h1 - f, 0, 0.05, 'ktb')
        fbox(wall, F, b - 0.06 - f, b - 0.06, h0 + f, h1 - f, 0, 0.05, 'ktb')
      }
      i++
    }
  }
  /** Corbel frieze and cornice along a face: consoles (detail) or a band (low), then the cornice slab, extended x0/x1 past the ends. */
  function corbelCornice(F: Face, s0: number, s1: number, c0: number, c1: number, cn1: number, out: number, x0: number, x1: number, skip = '') {
    const bo = out * 0.55
    if (detail) {
      fbox(wall, F, s0 - Math.min(x0, 0.06), s1 + Math.min(x1, 0.06), c0, c1, 0, 0.06, 'kb' + skip)
      fbox(wall, F, s0 - Math.min(x0, 0.1), s1 + Math.min(x1, 0.1), c0 - 0.12, c0, 0, 0.1, 'k' + skip) // the frieze's bottom fillet
      const n = Math.max(1, Math.round((s1 - s0) / 0.47))
      for (let i = 0; i < n; i++) {
        const c = s0 + ((i + 0.5) * (s1 - s0)) / n
        fbox(wall, F, c - 0.16, c + 0.16, c0 + 0.08, c1, 0.06, out - 0.1, 'kt')
        fbox(wall, F, c - 0.16, c + 0.16, c0 + 0.08, c0 + 0.22, out - 0.1, out - 0.02, 'kt') // the console's foot
      }
    } else {
      fbox(wall, F, s0 - Math.min(x0, bo), s1 + Math.min(x1, bo), c0, c1, 0, bo, 'kt' + skip)
    }
    fbox(wall, F, s0 - x0, s1 + x1, c1, cn1, 0, out, 'k' + skip)
  }
  /** A gable roof slab over x0..x1 (ridge along y), y0..y1; eaves at zE on x0/x1, extended by e0/e1 down the slope; t thick. */
  function gableY(part: Part, x0: number, x1: number, y0: number, y1: number, zE: number, zR: number, e0: number, e1: number, t = 0.25, endPart: Part = part) {
    const xc = (x0 + x1) / 2, k = (zR - zE) / (xc - x0)
    const xa = x0 - e0, za = zE - e0 * k, xb = x1 + e1, zb = zE - e1 * k
    poly(part, [[xa, y0, za], [xc, y0, zR], [xc, y1, zR], [xa, y1, za]], [-k, 0, 1])
    poly(part, [[xc, y0, zR], [xb, y0, zb], [xb, y1, zb], [xc, y1, zR]], [k, 0, 1])
    poly(part, [[xa, y0, za - t], [xc, y0, zR - t], [xc, y1, zR - t], [xa, y1, za - t]], [k, 0, -1])
    poly(part, [[xc, y0, zR - t], [xb, y0, zb - t], [xb, y1, zb - t], [xc, y1, zR - t]], [-k, 0, -1])
    poly(part, [[xa, y0, za - t], [xa, y1, za - t], [xa, y1, za], [xa, y0, za]], [-1, 0, 0])
    poly(part, [[xb, y0, zb - t], [xb, y1, zb - t], [xb, y1, zb], [xb, y0, zb]], [1, 0, 0])
    const chev: [number, number][] = [[xa, za - t], [xc, zR - t], [xb, zb - t], [xb, zb], [xc, zR], [xa, za]]
    fpoly(endPart, face([xb, y1], [xa, y1]), chev.map(([x, z]): XY => [xb - x, z]), 0)
    fpoly(endPart, face([xa, y0], [xb, y0]), chev.map(([x, z]): XY => [x - xa, z]), 0)
  }
  /** The same with the ridge along x. Front eave at y0 (zE0), back eave at y1 (zE1); ridge at yr. */
  function gableX(part: Part, x0: number, x1: number, y0: number, yr: number, y1: number, zE0: number, zR: number, zE1: number, t = 0.25, endPart: Part = part, zb?: number) {
    const k0 = (zR - zE0) / (yr - y0), k1 = (zR - zE1) / (y1 - yr)
    if (zb !== undefined) {
      // the gable walls under the ends, down to zb (where the pavilions' sides take over)
      const ya = Math.max(y0, yr - (zR - t - zb) / k0), yb = Math.min(y1, yr + (zR - t - zb) / k1)
      const za = zR - t - k0 * (yr - ya), zb2 = zR - t - k1 * (yb - yr)
      const tri: [number, number][] = [[ya, zb], [yb, zb], [yb, zb2], [yr, zR - t], [ya, za]]
      fpoly(endPart, face([x0, y1], [x0, y0]), tri.map(([y, z]): XY => [y1 - y, z]), 0)
      fpoly(endPart, face([x1, y0], [x1, y1]), tri.map(([y, z]): XY => [y - y0, z]), 0)
    }
    poly(part, [[x0, y0, zE0], [x1, y0, zE0], [x1, yr, zR], [x0, yr, zR]], [0, -k0, 1])
    poly(part, [[x0, yr, zR], [x1, yr, zR], [x1, y1, zE1], [x0, y1, zE1]], [0, k1, 1])
    poly(part, [[x0, y0, zE0 - t], [x1, y0, zE0 - t], [x1, yr, zR - t], [x0, yr, zR - t]], [0, k0, -1])
    poly(part, [[x0, yr, zR - t], [x1, yr, zR - t], [x1, y1, zE1 - t], [x0, y1, zE1 - t]], [0, -k1, -1])
    poly(part, [[x0, y0, zE0 - t], [x1, y0, zE0 - t], [x1, y0, zE0], [x0, y0, zE0]], [0, -1, 0])
    poly(part, [[x0, y1, zE1 - t], [x1, y1, zE1 - t], [x1, y1, zE1], [x0, y1, zE1]], [0, 1, 0])
    const ring: [number, number][] = [[y0, zE0 - t], [yr, zR - t], [y1, zE1 - t], [y1, zE1], [yr, zR], [y0, zE0]]
    fpoly(endPart, face([x0, y1], [x0, y0]), ring.map(([y, z]): XY => [y1 - y, z]), 0)
    fpoly(endPart, face([x1, y0], [x1, y1]), ring.map(([y, z]): XY => [y - y0, z]), 0)
  }

  /** A rectangle [0,W]x[0,H] (CCW) with round-headed notches from the bottom, springing at hs. */
  function notchedRect(W: number, H: number, notches: [number, number][], hs: number): XY[] {
    const ns = [...notches].sort((a, b) => a[0] - b[0]), pts: XY[] = []
    if (!(ns.length && ns[0][0] < 1e-6)) pts.push([0, 0])
    for (const [s0, s1] of ns) {
      const r = (s1 - s0) / 2, m = (s0 + s1) / 2
      if (s0 > 1e-6) pts.push([s0, 0])
      pts.push([s0, hs])
      for (let i = 1; i < ARC; i++) { const a = Math.PI - (Math.PI * i) / ARC; pts.push([m + r * Math.cos(a), hs + r * Math.sin(a)]) }
      pts.push([s1, hs])
      if (s1 < W - 1e-6) pts.push([s1, 0])
    }
    if (!(ns.length && ns[ns.length - 1][1] > W - 1e-6)) pts.push([W, 0])
    pts.push([W, H], [0, H])
    return pts
  }

  // ----- the pavilions --------------------------------------------------------
  /** One pavilion: x from xa (north) to xb (south). `passage` cuts the passage through it (the south one). */
  function pavilion(xa: number, xb: number, passage: boolean) {
    const W = xb - xa, c = W / 2, D = YP - YF
    const front = face([xa, YF], [xb, YF])
    const north = face([xa, YP], [xa, YF]) // facing -x, s = 0 at the back
    const south = face([xb, YF], [xb, YP]) // facing +x, s = 0 at the front
    const back = face([xb, YP], [xa, YP]) // facing +y
    const pil = 1.3, pp = 0.25, hs = FD + 2.17
    // --- front face: two openings on each floor
    const opens: Open[] = PAV_OPEN.map((o): Open => ({ shape: archShape(c + o, 1.5, 5.6, 8.2), kind: 'win', spring: 8.2, s: c + o, w: 1.5, bars: 'tall' }))
    if (!passage) {
      // the north pavilion: a door (north) and a window
      opens.push({ shape: archShape(c + PAV_OPEN[0], 1.5, FD + 0.5, hs), kind: 'door', spring: hs, s: c + PAV_OPEN[0], w: 1.5 })
      opens.push({ shape: archShape(c + PAV_OPEN[1], 1.5, FD + 0.7, hs), kind: 'win', spring: hs, s: c + PAV_OPEN[1], w: 1.5, bars: 'tall' })
      facade(wall, front, [[0, 0], [W, 0], [W, PAV.cn1], [0, PAV.cn1]], opens)
    } else {
      // the south pavilion: the two passage arches reach the ground
      const sA = PASS.x0 - xa, sB = PASS.pier0 - xa, sC = PASS.pier1 - xa, sD = PASS.x1 - xa
      holed(wall, front, notchedRect(W, PAV.cn1, [[sA, sB], [sC, sD]], hs), opens.map((o) => o.shape))
      for (const o of opens) {
        reveal(wall, front, o.shape, -REC, 0)
        fpoly(win, front, o.shape, -REC)
        if (detail) bars(front, o, -REC)
      }
      // the arches' reveals through the 0.9 m front wall, and their fanlights (seen from both sides)
      for (const [s0, s1] of [[sA, sB], [sC, sD]]) {
        const shp = archShape((s0 + s1) / 2, s1 - s0, 0, hs)
        reveal(wall, front, shp, -0.9, 0, 0)
        fbox(white, front, s0, s1, hs - 0.12, hs, -0.42, -0.24, 'lr') // the fanlight's transom
        const lun = clipBelow(shp, hs, false)
        fpoly(win, front, lun, -0.3)
        fpoly(win, face([xa + s1, YF + 0.36], [xa + s0, YF + 0.36]), lun.map(([s, h]): XY => [s1 - s, h]), 0)
        if (detail) bars(front, { shape: shp, kind: 'none', spring: hs, s: (s0 + s1) / 2, w: s1 - s0, bars: 'fan' }, -0.3)
      }
    }
    // --- side faces: the north pavilion's outer side has a window a floor (estimated); the rest are plain
    const full: XY[] = [[0, 0], [D, 0], [D, PAV.cn1], [0, PAV.cn1]]
    if (!passage) {
      facade(wall, north, full, [
        { shape: archShape(D / 2, 1.3, 5.6, 8.2), kind: 'win', spring: 8.2, s: D / 2, w: 1.3, bars: 'tall' },
        { shape: archShape(D / 2, 1.3, FD + 0.9, hs), kind: 'win', spring: hs, s: D / 2, w: 1.3, bars: 'tall' },
      ])
      fpoly(wall, south, full, 0)
    } else {
      fpoly(wall, north, full, 0)
      fpoly(wall, south, full, 0)
    }
    if (passage) {
      const sA = xb - PASS.x1, sD = xb - PASS.x0 // in the back face's s (from xb)
      fpoly(wall, back, [[0, 0], [sA, 0], [sA, PASS.z], [sD, PASS.z], [sD, 0], [W, 0], [W, PAV.cn1], [0, PAV.cn1]], 0)
    } else fpoly(wall, back, [[0, 0], [W, 0], [W, PAV.cn1], [0, PAV.cn1]], 0)

    // --- relief on the front: corner pilasters, string course, blind arches, caps
    const pA = passage ? 0 : -pp, pB = passage ? W : W // the north pavilion's north corner pilaster wraps the corner
    for (const [s0, s1] of [[pA, pil], [W - pil, pB]]) {
      if (s1 - s0 > 0.1 && !(passage && s0 < 0.01 && false)) {
        fbox(wall, front, s0, s1, 0, PAV.str0, 0, pp, 'kb')
        fbox(wall, front, s0, s1, PAV.str1, PAV.cap0, 0, pp, 'kb')
      }
    }
    const e0 = passage ? 0 : 0.38, e1 = passage ? 0 : 0.34 // the north pavilion's courses wrap round its north corner
    fbox(wall, front, -e0, W, PAV.str0, PAV.str1, 0, 0.38, 'k')
    fbox(wall, front, pil, W - pil, PAV.str0 - 0.35, PAV.str0, 0, 0.05, 'kt')
    for (const o of PAV_OPEN) archBand(wall, front, c + o, 1.68, hs, 0.28, 0.08, ARC)
    // the impost band at the springing, broken by the passage arches
    const imp: [number, number][] = passage ? [[pil, PASS.x0 - xa], [PASS.pier0 - xa, PASS.pier1 - xa], [PASS.x1 - xa, W - pil]] : [[pil, W - pil]]
    for (const [a, b] of imp) if (b - a > 0.05) fbox(wall, front, a, b, FD + 2.05, hs, 0, 0.06, 'k' + (passage ? '' : 'lr'))
    archBand(wall, front, c, 4.4, 8.35, 0.33, 0.25, detail ? 12 : 6) // the great blind arch, 0.25 deep
    for (const s of [pil, W - pil - 0.55]) fbox(wall, front, s, s + 0.55, PAV.str1, 8.35, 0, 0.25, 'kb') // the arch's piers
    if (detail) {
      for (const o of PAV_OPEN) fbox(wall, front, c + o - 0.85, c + o + 0.85, 5.46, 5.6, 0, 0.12, 'k') // sills
      fbox(wall, front, c - 0.3, c + 0.3, PAV.str1, 8.2, 0, 0.08, 'kb') // the pier between the upper windows
    }
    fbox(wall, front, -e1, W, PAV.cap0, PAV.cap1, 0, 0.34, 'k')
    if (!passage) {
      // the north side: corner pilaster, string course and caps returning from the front
      fbox(wall, north, D - pil, D, 0, PAV.str0, 0, pp, 'kb')
      fbox(wall, north, D - pil, D, PAV.str1, PAV.cap0, 0, pp, 'kb')
      fbox(wall, north, 0, D, PAV.str0, PAV.str1, 0, 0.38, 'k')
      fbox(wall, north, 0, D, PAV.cap0, PAV.cap1, 0, 0.34, 'k')
    }
    // --- frieze, corbels, cornice and crenellation, all round
    corbelCornice(front, 0, W, PAV.cor0, PAV.cor1, PAV.cn1, 0.55, 0.55, 0.55)
    corbelCornice(back, 0, W, PAV.cor0, PAV.cor1, PAV.cn1, 0.55, 0.55, 0.55)
    corbelCornice(north, 0, D, PAV.cor0, PAV.cor1, PAV.cn1, 0.55, 0, 0)
    corbelCornice(south, 0, D, PAV.cor0, PAV.cor1, PAV.cn1, 0.55, 0, 0)
    const t = 0.45
    crenel(front, 0, W, PAV.cn1, PAV.slot, PAV.top, t, 0.79)
    crenel(back, 0, W, PAV.cn1, PAV.slot, PAV.top, t, 0.79)
    crenel(north, t, D - t, PAV.cn1, PAV.slot, PAV.top, t, 0.79)
    crenel(south, t, D - t, PAV.cn1, PAV.slot, PAV.top, t, 0.79)
    K.cap(white, rect(xa + t, xb - t, YF + t, YP - t), [], PAV.roof) // the flat lead roof
  }
  pavilion(XN, XP1, false)
  pavilion(XP2, XS, true)

  // ----- the middle -----------------------------------------------------------
  {
    const L = XP2 - XP1, F = face([XP1, YM], [XP2, YM]), pitch = L / 6, hs = FD + 2.17
    const opens: Open[] = []
    for (let k = 0; k < 6; k++) {
      const s = pitch * (k + 0.5)
      opens.push({ shape: archShape(s, 1.05, 5.5, 7.215), kind: 'win', spring: 7.215, s, w: 1.05, bars: 'fan' })
      if (k === 4) opens.push({ shape: archShape(s, 1.55, FD + 0.5, hs), kind: 'door', spring: hs, s, w: 1.55 })
      else opens.push({ shape: archShape(s, 1.55, FD + 0.7, hs), kind: 'win', spring: hs, s, w: 1.55, bars: 'tall' })
    }
    facade(wall, F, [[0, 0], [L, 0], [L, MID.cn1], [0, MID.cn1]], opens)
    for (let k = 0; k < 6; k++) {
      const s = pitch * (k + 0.5)
      archBand(wall, F, s, 1.95, hs, 0.3, 0.08, ARC) // the blind arcade
      archBand(wall, F, s, 1.35, 7.215, 0.18, 0.08, ARC) // the window hoods
      for (const g of [-1, 1]) fbox(wall, F, s + g * 0.86 - 0.17, s + g * 0.86 + 0.17, 7.05, 7.215, 0, 0.12, 'k')
      if (k === 4) for (let i = 0; i < 3; i++) fbox(wall, F, s - 1.2 + i * 0.15, s + 1.2 - i * 0.15, 0, FD - 0.1 + (i + 1) * 0.2, 0, 0.95 - i * 0.3, 'kb') // three steps
    }
    fbox(wall, F, 0, L, FD + 2.05, hs, 0, 0.06, 'klr')
    fbox(wall, F, 0, L, MID.sill, MID.sill + 0.16, 0, 0.12, 'klr')
    // the clock: a blue face in a gilt ring
    const cs = L / 2
    disc(win, F, cs, 7.55, 0.33, 0.1, detail ? 16 : 10)
    K.discRing(gold, F, cs, 7.55, 0.33, 0.42, 0.12, detail ? 16 : 10)
    // corbels, cornice, crenellation with the central pedestal
    corbelCornice(F, 0, L, MID.cor0, MID.cor1, MID.cn1, 0.45, 0, 0, 'lr')
    const mt = 0.5, gap = 0.16, n = Math.round((L + gap) / 0.79), p = (L + gap) / n
    crenel(F, 0, L, MID.cn1, MID.slot, MID.top, mt, 0.79, gap, [n / 2 - 1])
    const pw = 2 * p - gap
    fbox(wall, F, cs - pw / 2, cs + pw / 2, MID.top, MID.top + 0.47, -mt, 0, 'b')
    if (detail) fbox(wall, F, cs - pw / 2 + 0.12, cs + pw / 2 - 0.12, MID.top - 0.35, MID.top + 0.3, 0, 0.05, 'kb')
    fbox(roof, F, cs - pw / 2 - 0.08, cs + pw / 2 + 0.08, MID.top + 0.47, MID.top + 0.6, -mt - 0.08, 0.08) // the dark cap
    horseman([XP1 + cs, YM + mt / 2], MID.top + 0.6)
    // the tiled roof behind the parapet, its ends shown as rendered gables over the pavilions
    // the front range's back wall up to its ridge, closing it off from the valleys over the houses
    // (over the full width: it also closes the 7 cm between the roof's gables and the pavilions)
    fpoly(wall, face([XP2, YP], [XP1, YP]), [[0, 0], [L, 0], [L, RIDGE_F - 0.25], [0, RIDGE_F - 0.25]], 0)
    for (const [x0, x1] of [[XP1, XP1 + 0.07], [XP2 - 0.07, XP2]] as XY[]) {
      const y0 = YM + mt - 0.05, z0 = MID.cn1 + 0.1, z1 = RIDGE_F - 0.25
      poly(wall, [[x0, y0, z0], [x1, y0, z0], [x1, YP, z1], [x0, YP, z1]], [0, -(z1 - z0), YP - y0])
    }
    gableX(roof, XP1 + 0.07, XP2 - 0.07, YM + mt - 0.05, YP, -0.2, MID.cn1 + 0.35, RIDGE_F, 9.5, 0.25, wall, PAV.cn1 - 0.1)
  }

  // ----- the horseman ---------------------------------------------------------
  /** The gilded rider on a rearing horse, in profile to the market, rearing north (-x), standing at (x, y, z). */
  function horseman(at: XY, z: number) {
    const [x, y] = at
    // P(side, back, up): back is +x, side is +y
    const P = (dx: number, dy: number, dz: number): V3 => [x + dy, y + dx, z + dz]
    const seg = detail ? 7 : 5
    // the horse: body rising toward the front, hind legs on the pedestal, forelegs raised
    limb(gold, P(0, 0.32, 0.55), P(0, -0.22, 0.95), 0.2, 0.19, seg)
    lump(gold, x + 0.32, y, z + 0.55, 0.22, 0.19, 0.2, seg)
    limb(gold, P(0, -0.22, 0.95), P(0, -0.42, 1.25), 0.13, 0.09, seg) // neck
    limb(gold, P(0, -0.42, 1.25), P(0, -0.62, 1.15), 0.08, 0.06, seg) // head
    for (const g of [-1, 1]) {
      limb(gold, P(g * 0.1, 0.36, 0.5), P(g * 0.11, 0.28, 0.0), 0.06, 0.045, 4) // hind legs
      limb(gold, P(g * 0.09, -0.22, 0.86), P(g * 0.1, -0.5, 0.8), 0.05, 0.04, 4) // forelegs, raised
      limb(gold, P(g * 0.1, -0.5, 0.8), P(g * 0.1, -0.56, 0.58), 0.04, 0.035, 4)
    }
    limb(gold, P(0, 0.48, 0.6), P(0, 0.62, 0.22), 0.05, 0.025, 4) // tail
    // the rider
    limb(gold, P(0, 0.05, 0.95), P(0, -0.02, 1.4), 0.13, 0.11, seg)
    lump(gold, x - 0.03, y, z + 1.5, 0.09, 0.09, 0.11, seg)
    for (const g of [-1, 1]) limb(gold, P(g * 0.15, 0.04, 1.0), P(g * 0.17, -0.1, 0.66), 0.05, 0.04, 4)
    // the lance with its banner, held upright on the far side
    limb(gold, P(0.24, -0.05, 0.45), P(0.24, -0.05, 2.0), 0.03, 0.03, 4)
    limb(gold, P(0.1, 0.0, 1.28), P(0.24, -0.05, 1.32), 0.04, 0.04, 4)
    fbox(gold, face([x - 0.05, y + 0.24], [x + 0.45, y + 0.24]), 0, 0.42, z + 1.55, z + 1.92, -0.025, 0.025)
  }

  // ----- the houses behind -----------------------------------------------------
  const t = 0.25
  const gableOutline = (W: number): XY[] => [[0, 0], [W, 0], [W, EAVE_H - t], [W / 2, RIDGE_H - t], [0, EAVE_H - t]]
  HOUSES.forEach((h, i) => {
    const W = h.x1 - h.x0
    const e0 = i === 0 ? 0.35 : 0.15, e1 = i === 3 ? 0.0 : 0.15
    gableY(roof, h.x0, h.x1, YH - 0.06, h.yb + 0.3, EAVE_H, RIDGE_H, e0, e1, t)
    const F = face([h.x1, h.yb], [h.x0, h.yb]) // the east gable, s = x1 - x
    const opens: Open[] = []
    const g = (s: number, w: number, h0: number, h1: number, bars: Open['bars'] = 'cross'): Open => ({ shape: rect(s - w / 2, s + w / 2, h0, h1), kind: 'win', s, w, bars })
    if (i === 0) {
      // modern brick gable: a wide glazed band to the eaves, a narrow one up into the gable (s = 0 is its south end)
      opens.push(g(W * 0.76, 2.6, 1.2, EAVE_H - 1.0, 'band'), g(W * 0.42, 1.4, 1.2, 12.0, 'band'))
      opens.push(g(W * 0.14, 1.2, 1.3, 3.1), g(W * 0.14, 1.2, 4.3, 6.1), g(W * 0.14, 1.2, 7.1, 8.6))
    } else if (i === 1) {
      // modern brick gable with a tall narrow glazed strip in the middle
      opens.push(g(W / 2, 1.6, 1.2, 12.6, 'band'))
      for (const s of [W * 0.2, W * 0.8]) for (const [a, b] of [[1.3, 3.1], [4.3, 6.1], [7.1, 8.6]]) opens.push(g(s, 1.3, a, b))
    } else if (i === 2) {
      // brick house: two windows a floor, the timber-framed gable above
      for (const s of [W * 0.3, W * 0.7]) for (const [a, b] of [[1.4, 3.0], [4.1, 5.7], [6.8, 8.4]]) opens.push(g(s, 1.1, a, b))
      for (const s of [W * 0.36, W * 0.64]) opens.push(g(s, 0.9, 10.3, 11.5))
    } else {
      // the timber-framed house over the passage: windows on the upper floors and in the gable
      for (const s of [W * 0.22, W * 0.5, W * 0.78]) for (const [a, b] of [[4.75, 5.95], [7.2, 8.5]]) opens.push(g(s, 0.95, a, b))
      for (const s of [W / 2 - 0.5, W / 2 + 0.5]) opens.push(g(s, 0.7, 10.4, 11.4))
    }
    if (i === 3) {
      // the passage's pointed east arch, cut from the bottom of the outline
      const sA = h.x1 - PASS.x1, sD = h.x1 - PASS.x0, w = sD - sA, ARCH_S = 1.5
      const ps = pointedShape(sA + w / 2, w, 0, ARCH_S, PASS.z)
      const outer: XY[] = [[0, 0], [sA, 0], ...ps.slice(2).reverse(), [sD, 0], [W, 0], [W, EAVE_H - t], [W / 2, RIDGE_H - t], [0, EAVE_H - t]]
      holed(brick, F, outer, opens.map((o) => o.shape))
      for (const o of opens) {
        reveal(brick, F, o.shape, -REC, 0)
        fpoly(win, F, o.shape, -REC)
        if (detail) bars(F, o, -REC)
      }
      reveal(white, F, ps, -0.9, 0, 0)
      // the passage's end wall round the arch (facing -y), the two spandrels up to the ceiling
      const Fi = face([PASS.x0, h.yb - 0.9], [PASS.x1, h.yb - 0.9])
      const sp2 = pointedShape(w / 2, w, 0, ARCH_S, PASS.z)
      const R = sp2.slice(2, 3 + ARC), Lf = sp2.slice(2 + ARC) // right springing..apex, apex..left springing
      fpoly(brick, Fi, [...[...Lf].reverse(), [0, PASS.z]], 0)
      fpoly(brick, Fi, [[w, PASS.z], ...[...R].reverse()], 0)
      if (detail) {
        // the "Deutsches Band" over the arch: a row of brick teeth between two courses
        const z0 = PASS.z + 0.3
        for (let s = sA - 0.4; s <= sD + 0.4 - 0.3 + 1e-6; s += 0.3) poly(brick, [F.P(s, z0, 0.12), F.P(s + 0.3, z0, 0.12), F.P(s + 0.15, z0 + 0.22, 0.12)], F.N)
        fbox(brick, F, sA - 0.4, sD + 0.4, z0 - 0.08, z0, 0, 0.12, 'k')
        fbox(brick, F, sA - 0.4, sD + 0.4, z0 + 0.22, z0 + 0.3, 0, 0.12, 'k')
        timber(F, W, [4.55, 6.95, 9.3], [0.4, W * 0.36, W * 0.64, W - 0.4], 4.55)
      }
    } else {
      facade(brick, F, gableOutline(W), opens)
      if (detail && i === 2) timber(F, W, [EAVE_H - 0.4], [W * 0.5], EAVE_H - 0.4)
      if (detail && i <= 1) {
        // the modern gables' zinc verges, a band under each slope's edge
        for (const e of [0, W]) poly(white, [F.P(e, EAVE_H - t - 0.22, 0.06), F.P(W / 2, RIDGE_H - t - 0.22, 0.06), F.P(W / 2, RIDGE_H - t, 0.06), F.P(e, EAVE_H - t, 0.06)], F.N)
      }
    }
    // the exposed side wall where the next house's gable is set further back
    const nb = HOUSES[i + 1]
    if (nb && nb.yb < h.yb) fpoly(brick, face([h.x1, nb.yb], [h.x1, h.yb]), [[0, 0], [h.yb - nb.yb, 0], [h.yb - nb.yb, EAVE_H - t], [0, EAVE_H - t]], 0)
    // the west end of each house, behind the pavilions and under the front roof
    const Fw = face([h.x0, YH], [h.x1, YH])
    if (i === 3) fpoly(wall, Fw, [[PASS.x1 - h.x0, 0], [W, 0], [W, EAVE_H - t], [W / 2, RIDGE_H - t], [0, EAVE_H - t], [0, 0], [PASS.x0 - h.x0, 0], [PASS.x0 - h.x0, PASS.z], [PASS.x1 - h.x0, PASS.z]], 0)
    else fpoly(wall, Fw, gableOutline(W), 0)
  })
  // the north house's north wall (no photo: brick, three rows of windows)
  {
    const h = HOUSES[0], F = face([XN, h.yb], [XN, YH]), L = h.yb - YH
    const opens: Open[] = []
    for (let j = 0; j < 5; j++) {
      const s = (L * (j + 0.5)) / 5
      for (const [a, b] of [[1.4, 3.0], [4.2, 5.8], [7.0, 8.6]]) {
        if (j === 2 && a === 4.2) continue // where the bridge comes in
        opens.push({ shape: rect(s - 0.6, s + 0.6, a, b), kind: 'win', s, w: 1.2, bars: 'cross' })
      }
    }
    facade(brick, F, [[0, 0], [L, 0], [L, EAVE_H - t], [0, EAVE_H - t]], opens)
  }
  // the bridge across the lane to the next block (OSM way/210206561, 3-7 m; no photo: brick, two windows a side)
  {
    const x0 = BRIDGE.x0, x1 = XN, y0 = BRIDGE.y0, y1 = BRIDGE.y1, L = x1 - x0, D = y1 - y0, zE = 6.25
    box(brick, x0, x1, y0, y1, BRIDGE.z, BRIDGE.z + 0.3, 'ew') // the floor slab
    for (const [F, flip] of [[face([x0, y0], [x1, y0]), false], [face([x1, y1], [x0, y1]), true]] as [Face, boolean][]) {
      void flip
      const opens: Open[] = [L * 0.3, L * 0.7].map((c): Open => ({ shape: rect(c - 0.45, c + 0.45, 4.1, 5.5), kind: 'win', s: c, w: 0.9, bars: 'cross' }))
      facade(brick, F, [[0, BRIDGE.z + 0.3], [L, BRIDGE.z + 0.3], [L, zE], [0, zE]], opens)
    }
    gableX(roof, x0 - 0.2, x1, y0 - 0.25, (y0 + y1) / 2, y1 + 0.25, zE - 0.12, 7.0, zE - 0.12, 0.2)
    fpoly(brick, face([x0, y1], [x0, y0]), [[0, BRIDGE.z], [D, BRIDGE.z], [D, zE], [D / 2, 6.85], [0, zE]], 0) // against the next block
  }
  // the south house's south wall, against the Auktionshaus
  fpoly(brick, face([XS, YH], [XS, HOUSES[3].yb]), [[0, 0], [HOUSES[3].yb - YH, 0], [HOUSES[3].yb - YH, EAVE_H - t], [0, EAVE_H - t]], 0)

  // ----- the passage ------------------------------------------------------------
  {
    const y0 = YF + 0.9, y1 = HOUSES[3].yb - 0.9, L = y1 - y0, wd = PASS.x1 - PASS.x0
    const box4: XY[] = [[0, 0], [L, 0], [L, PASS.z], [0, PASS.z]]
    // drawn in the brick shade so the arches read as the dark openings they are (the real passage is whitewashed)
    fpoly(brick, face([PASS.x0, y0], [PASS.x0, y1]), box4, 0) // facing +x
    fpoly(brick, face([PASS.x1, y1], [PASS.x1, y0]), box4, 0) // facing -x
    poly(brick, [[PASS.x0, y0, PASS.z], [PASS.x1, y0, PASS.z], [PASS.x1, y1, PASS.z], [PASS.x0, y1, PASS.z]], [0, 0, -1])
    // the front wall's inner face round the two arches (facing +y, s = x1 - x)
    fpoly(brick, face([PASS.x1, y0], [PASS.x0, y0]), notchedRect(wd, PASS.z, [[PASS.x1 - PASS.pier0, wd], [0, PASS.x1 - PASS.pier1]], FD + 2.17), 0)
  }

  return { wall, white, roof, brick, win, gold }

  /** Timber framing on a gable face (detail): rails at heights hs, posts at ss from h0 up, braces beside the end posts. */
  function timber(F: Face, W: number, hs: number[], ss: number[], h0: number) {
    const b = 0.16, d1 = 0.08
    const top = (s: number) => EAVE_H - t + ((RIDGE_H - EAVE_H) * (W / 2 - Math.abs(s - W / 2))) / (W / 2)
    for (const h of hs) {
      const half = h <= EAVE_H - t ? W / 2 : (W / 2) * (1 - (h - (EAVE_H - t)) / (RIDGE_H - EAVE_H))
      if (half > 0.3) fbox(roof, F, W / 2 - half + 0.06, W / 2 + half - 0.06, h - b / 2, h + b / 2, 0, d1, 'k')
    }
    for (const s of ss) if (top(s) - 0.15 > h0 + 0.3) fbox(roof, F, s - b / 2, s + b / 2, h0, top(s) - 0.15, 0, d1, 'k')
    // braces in the end bays of the lowest storey band
    const bh0 = h0, bh1 = hs[1] ?? h0 + 2.4
    for (const [sa, sb] of [[ss[0], ss[1]], [ss[ss.length - 1], ss[ss.length - 2]]]) {
      if (sa === undefined || sb === undefined) continue
      const a: XY = [sa, bh0 + 0.1], c2: XY = [sa + (sb - sa) * 0.45, bh1 - 0.1]
      const dx = c2[0] - a[0], dy = c2[1] - a[1], l = Math.hypot(dx, dy), nx = (-dy / l) * b * 0.5, ny = (dx / l) * b * 0.5
      poly(roof, [F.P(a[0] - nx, a[1] - ny, d1), F.P(c2[0] - nx, c2[1] - ny, d1), F.P(c2[0] + nx, c2[1] + ny, d1), F.P(a[0] + nx, a[1] + ny, d1)], F.N)
    }
  }
}

if (import.meta.main) {
  const RENDER = finish('render-salmon', 0xdf9f7f)
  const WHITE = finish('white-frames', 0xefebe3)
  const TILE = finish('tile-red', 0xb3664a)
  const BRICK = finish('brick', 0x8c5243)
  const GOLD = finish('gold', 0xd8ae4a)
  for (const detail of [false, true]) {
    const m = buildRathaus(detail)
    writeModel(`models/schwerin-rathaus${detail ? '.detail' : ''}.glb`, 'schwerin-rathaus', [
      { part: m.wall, material: RENDER },
      { part: m.white, material: WHITE },
      { part: m.roof, material: TILE },
      { part: m.brick, material: BRICK },
      { part: m.win, material: PALETTE.window },
      { part: m.gold, material: GOLD },
    ])
  }
}
