/**
 * Dockland, Van-der-Smissen-Straße 9, Altona, Hamburg: the office building
 * by BRT Architekten (Bothe Richter Teherani, design Hadi Teherani),
 * 2005, on the tip of the Edgar-Engelhard-Kai pier at the Fischereihafen.
 * Original procedural geometry, CC0-1.0.
 *
 *   bun generators/hamburg-dockland.ts
 *
 * Writes models/hamburg-dockland.glb (Low) and
 * models/hamburg-dockland.detail.glb (High).
 *
 * Model frame: x along the building's long axis (east-north-east), y
 * across it (north), z up, metres. Catalog bearing 358.74 (the axis runs
 * 1.26 deg north of east, from the OSM outline). Origin = the area
 * centroid of OSM way/19742852, 9.9341407 E, 53.5433447 N.
 *
 * What makes it the Dockland, and how each is drawn
 * 1. A six-storey glass box whose long sides are parallelograms: both ends
 *    lean the same way at about 26 deg from the horizontal. The west end is
 *    the "ship's bow": its sloped glass face cantilevers about 45 m from
 *    where it meets the first-floor slab, and about 37 m past the end of
 *    the pier, to a sharp tip 25 m up over the Elbe.
 * 2. The white frame: a broad white band runs round each long side (top,
 *    first-floor slab and both sloped ends) and stands proud of the glass,
 *    so the parallelogram reads as a framed picture. The tip carries a
 *    white rim across.
 * 3. The east end is a public stair: two straight flights (136 steps)
 *    climb the sloped east face from the quay to the roof, between light
 *    concrete cheeks, with the stepped terraces of the offices in the
 *    middle (a glazed front per storey, flanked by sloped dark panels).
 *    The north flight has a tall green glass screen on its cheek.
 * 4. On the roof, a set-back top storey with sloped ends and a dark
 *    sloped glass skirt along both long sides; its roof is the deck; on
 *    it a trapezoidal plant enclosure. The roof over the bow is a deck.
 * 5. The ground floor is a low recessed base of light concrete under the
 *    white slab, with columns along the south (quay) side.
 *
 * Evidence
 * - OSM way/19742852 (building=commercial, 6 levels, height 25, roof flat,
 *   wikidata Q1233751, the Nordakademie Graduate School is a tenant). Its
 *   outline is the roof plan: 141.4 m along the axis (tip at x = -68.8,
 *   stair foot at x = 72.6), 21.3 m wide. No building:part.
 * - DOP: LGV Hamburg "DOP Zeitreihe belaubt" 2024, 20 cm,
 *   https://geodienste.hamburg.de/wms_dop_zeitreihe_belaubt, Freie und
 *   Hansestadt Hamburg, LGV, dl-de/by-2-0: the roof plan, the pier's west
 *   end (x = -31.8, so the bow overhangs the water by about 37 m), the six
 *   terraces of the east face (8.3 m apart along the axis, the first at
 *   x = 21.9, so the slope starts at x = 21.2 and the stair meets the quay
 *   at x = 72.6: 51.4 m for 25 m, 25.9 deg), the deck, the plant boxes
 *   (x = -1 to 11.6), the white roof patch (x = -23.6 to -9.2) and the
 *   glazed west end of the top storey (x = -33 to -29).
 * - LoD2-DE Hamburg (LGV, dl-de/by-2-0): the API timed out or returned
 *   502 on five tries (25-80 m boxes); no LoD2 height was used.
 * - Published (de.wikipedia "Dockland"): height 25 m, total length 143 m,
 *   width 21 m, six storeys, 136 steps to the roof terrace of nearly
 *   500 m², side face a parallelogram 86 m long and 25 m high; built
 *   2002-05, opened January 2006, BRT Architekten.
 * - Photos (Wikimedia Commons, all EVIDENCE), camera side in brackets:
 *   elbe "Dockland Hamburg Germany ViewfromElbe", NatiSythen, CC BY-SA 3.0
 *     (SSW: whole south side, bow, roof storey, recessed ground floor);
 *   aida "HH Dockland AIDAcara", Hajotthu, CC BY 3.0 (S, from a ship's deck:
 *     side-on, storey bands, the roof storey and plant enclosure);
 *   kohler "Bürogebäude "Dockland" in Hamburg", JoachimKohler-HB,
 *     CC BY-SA 4.0 (SW: the bow's glazed underside);
 *   ao1-ao4 "Hamburg Dockland 1-4", Andrzej Otrębski, CC BY-SA 4.0 (NE: the
 *     north side and stairs; SW: the bow);
 *   stairs "Dockland Hamburg Germany Detailstairs", NatiSythen, CC BY-SA 3.0
 *     (ESE: stairs, terraces, cheeks, green screen, entrance);
 *   front "Dockland Hamburg Frontansicht", New York-air, CC BY-SA 4.0 (E,
 *     up the stairs);
 *   tdn "Dockland, Hamburg, 2021" and "... 2021, close", Thomas Dahlstrøm
 *     Nielsen, CC BY-SA 4.0 (NE: east face);
 *   cc0 "Dockland, Hamburg", Aschroet, CC0 (SW);
 *   hoernigk "Hamburg Dockland 2011-04-24 16.31.44", Alexander Hoernigk,
 *     CC BY 3.0 (WSW);
 *   cdv "Hamburg Dockland", Christian der Vierte, CC BY-SA 4.0 (SE);
 *   nightpd "Dockland by Night", Medvedev, public domain (S, night).
 *   No look-only sources were used.
 *
 * Numbers
 * - Frame top 25.0 m: published and OSM. Measured / estimated from aida
 *   (side-on, scaled to 25 m): ground floor 3.0 m (estimated), white slab
 *   band 3.0-4.7, five office storeys of 3.72 m (4.7-23.3), top band
 *   23.3-25.0; top storey 3.4 m (to 28.4), plant enclosure 2.2 m (to 30.6).
 *   The roof storey and enclosure heights are estimates; with no LoD2 the
 *   published 25 m was taken as the frame top, since the stair's 136 steps
 *   (about 0.18 m each) rise about 24.5 m to it.
 * - Slope 25.9 deg (tan 0.486): measured from the DOP terraces and outline;
 *   the bow is drawn parallel (published "parallelogram"), which puts its
 *   root on the first-floor slab at x = -23.6, 8 m in from the pier end,
 *   as the elbe and aida photos show.
 * - Frame depth 0.7 m, cheek 1.2 m, top storey set back 2.7 m, stair
 *   flights 3.8 m wide, terraces 6.4 m wide, sloped panels 2.4 m: estimated
 *   from the stairs, front and elbe photos.
 * - Elevation 0. The map's terrain smooths the pier into a ramp (0.4 m
 *   at the west end of the ground floor, 3.9 m at x = 35-40), so the
 *   building stands on a ground datum ZG = 3.8 m with a plain plinth down
 *   to y = 0 (see ZG); terrain.ts check prints ok twice. The real pier is
 *   flat, so on the map the plinth shows as a low quay wall at the west.
 *
 * Doubts
 * - No LoD2 height; roof storey and enclosure heights are photo estimates.
 * - The ground floor's height (3.0 m) is a photo estimate (aida, elbe).
 * - The white X-braces seen through the glass (elbe, ao1, Dockland by
 *   Night) are left out: they stand inside the glazing and their bays
 *   cannot be placed reliably from the photos.
 * - The frame bands are not bevelled (the real frame has crisp edges).
 * - The ground floor's openings on the north side are simplified.
 */
import { Part, writeGlb, type MaterialSpec, type V3 } from './mesh'
import { PALETTE, finish } from './palette'

type P2 = [number, number] // (x, z) in a section

// ===== Dimensions =============================================================
const T = 25 / 51.4 // tan of the slope
const SIN = Math.sin(Math.atan(T))
const H = 25.0 // frame top
const DECK = 24.6 // roof deck inside the parapet
const ZB = 3.0 // underside of the first-floor slab
const ZB2 = 4.7 // top of the slab band, foot of the glass
const ZT2 = 23.3 // top of the glass, foot of the top band
const XTIP = -68.8
const XET = 21.2 // east top corner (start of the stair slope)
const W = 10.6 // half width, outer frame
const WG = 9.9 // half width, glass plane
const WC = 9.4 // inner face of the east cheeks
const WS = 5.6 // stairs: |y| from WS to WC
const WN = 2.7 // terrace notch: |y| < WN; sloped panels WN..WS
/** Outer bow line and east line: x at height z. */
const xBow = (z: number) => XTIP + (H - z) / T
const xEast = (z: number) => XET + (H - z) / T
const BOW_IN = 1.2 / SIN // horizontal inset of the bow glass behind the frame
const CORE_IN = 11.5 // horizontal inset of the hidden core behind the east line
const xCore = (z: number) => xEast(z) - CORE_IN
const STAIR_IN = 0.8 / SIN // stair surface below the cheek plane
const PANEL_IN = 0.3 / SIN // sloped panels below the cheek plane
const FRONT_IN = 1.0 // terrace fronts behind the slope line
const FLOORS = [0, ZB2, ZB2 + 3.72, ZB2 + 7.44, ZB2 + 11.16, ZB2 + 14.88, DECK]
const STOREY = 3.72
/**
 * Ground datum. The map's terrain (Mapterhorn) smooths the pier into a
 * ramp: under the base it reads about 0.4 m at the west end of the ground
 * floor (x = -20) and up to 3.9 m at x = 35-40 on the south edge (terrain.ts grid, 5 m
 * step); ZG = 3.8 keeps every top of the base above it (terrain.ts check).
 * The map stands y = 0 on the lowest of these, so the building is drawn
 * from ZG up and a plain concrete plinth runs down to y = 0, showing as a
 * low quay wall where the terrain dips. All heights below are above ZG.
 */
const ZG = 3.8

// ===== Geometry helpers =======================================================
const sub3 = (a: V3, b: V3): V3 => [a[0] - b[0], a[1] - b[1], a[2] - b[2]]
const cr3 = (a: V3, b: V3): V3 => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]]
const dot3 = (a: V3, b: V3) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2]

/** A quad turned to face `want`. */
function quadN(p: Part, a: V3, b: V3, c: V3, d: V3, want: V3) {
  if (dot3(cr3(sub3(b, a), sub3(c, a)), want) < 0) p.quad(a, d, c, b)
  else p.quad(a, b, c, d)
}
function triN(p: Part, a: V3, b: V3, c: V3, want: V3) {
  if (dot3(cr3(sub3(b, a), sub3(c, a)), want) < 0) p.tri(a, c, b)
  else p.tri(a, b, c)
}

function area2(poly: P2[]) {
  let a = 0
  for (let i = 0; i < poly.length; i++) {
    const [x1, z1] = poly[i], [x2, z2] = poly[(i + 1) % poly.length]
    a += x1 * z2 - x2 * z1
  }
  return a / 2
}

/** Ear-clipping triangulation of a simple polygon (indices). */
function earclip(poly: P2[]): [number, number, number][] {
  const ccw = area2(poly) > 0
  const idx = poly.map((_, i) => i)
  const out: [number, number, number][] = []
  const crossz = (a: P2, b: P2, c: P2) => (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0])
  const inTri = (p: P2, a: P2, b: P2, c: P2) => {
    const d1 = crossz(a, b, p), d2 = crossz(b, c, p), d3 = crossz(c, a, p)
    return ccw ? d1 > 1e-9 && d2 > 1e-9 && d3 > 1e-9 : d1 < -1e-9 && d2 < -1e-9 && d3 < -1e-9
  }
  let guard = 0
  while (idx.length > 3 && guard++ < 10000) {
    let cut = false
    for (let k = 0; k < idx.length; k++) {
      const i0 = idx[(k + idx.length - 1) % idx.length], i1 = idx[k], i2 = idx[(k + 1) % idx.length]
      const c = crossz(poly[i0], poly[i1], poly[i2])
      if (ccw ? c <= 1e-9 : c >= -1e-9) continue
      if (idx.some((j) => j !== i0 && j !== i1 && j !== i2 && inTri(poly[j], poly[i0], poly[i1], poly[i2]))) continue
      out.push([i0, i1, i2])
      idx.splice(k, 1)
      cut = true
      break
    }
    if (!cut) throw new Error('earclip failed')
  }
  out.push([idx[0], idx[1], idx[2]])
  return out
}

type FacePick = (nx: number, nz: number, i: number, zm: number) => Part | null
/**
 * A section in the (x, z) plane extruded across y from y0 to y1. `side`
 * picks the part for each edge's face from its outward normal; `c0`/`c1`
 * are the caps at y0 (facing -y) and y1 (facing +y); null leaves a face out
 * (only where something else hides it).
 */
function prism(sec: P2[], y0: number, y1: number, side: FacePick, c0: Part | null, c1: Part | null) {
  const s = area2(sec) > 0 ? 1 : -1
  for (let i = 0; i < sec.length; i++) {
    const [ax, az] = sec[i], [bx, bz] = sec[(i + 1) % sec.length]
    const dx = bx - ax, dz = bz - az, l = Math.hypot(dx, dz)
    if (l < 1e-6) continue
    const nx = (s * dz) / l, nz = (-s * dx) / l
    const p = side(nx, nz, i, (az + bz) / 2)
    if (!p) continue
    quadN(p, [ax, y0, az], [bx, y0, bz], [bx, y1, bz], [ax, y1, az], [nx, 0, nz])
  }
  const tris = earclip(sec)
  for (const [cap, y, want] of [[c0, y0, -1], [c1, y1, 1]] as [Part | null, number, number][]) {
    if (!cap) continue
    for (const [a, b, c] of tris) {
      triN(cap, [sec[a][0], y, sec[a][1]], [sec[b][0], y, sec[b][1]], [sec[c][0], y, sec[c][1]], [0, want, 0])
    }
  }
}

/** The same prism on both sides: y in [a, b] and [-b, -a] (outer caps given as `outer`). */
function pair(sec: P2[], a: number, b: number, side: FacePick, inner: Part | null, outer: Part | null) {
  prism(sec, a, b, side, inner, outer)
  prism(sec, -b, -a, side, outer, inner)
}

/** Axis-aligned box. */
function box(p: Part, x0: number, x1: number, y0: number, y1: number, z0: number, z1: number, bottom = false) {
  prism([[x0, z0], [x1, z0], [x1, z1], [x0, z1]], y0, y1, (nx, nz) => (nz < -0.5 && !bottom ? null : p), p, p)
}

/** A bar of square section `w` from a to b (rails, posts, mullions). */
function bar(p: Part, a: V3, b: V3, w: number) {
  const d = sub3(b, a), l = Math.hypot(...d)
  const t: V3 = [d[0] / l, d[1] / l, d[2] / l]
  let u = cr3(t, [0, 0, 1])
  if (Math.hypot(...u) < 1e-3) u = cr3(t, [1, 0, 0])
  const ul = Math.hypot(...u)
  u = [(u[0] / ul) * w / 2, (u[1] / ul) * w / 2, (u[2] / ul) * w / 2]
  let v = cr3(t, u)
  const vl = Math.hypot(...v)
  v = [(v[0] / vl) * w / 2, (v[1] / vl) * w / 2, (v[2] / vl) * w / 2]
  const ring = (c: V3) => [
    [c[0] + u[0] + v[0], c[1] + u[1] + v[1], c[2] + u[2] + v[2]],
    [c[0] - u[0] + v[0], c[1] - u[1] + v[1], c[2] - u[2] + v[2]],
    [c[0] - u[0] - v[0], c[1] - u[1] - v[1], c[2] - u[2] - v[2]],
    [c[0] + u[0] - v[0], c[1] + u[1] - v[1], c[2] + u[2] - v[2]],
  ] as V3[]
  const r0 = ring(a), r1 = ring(b)
  for (let i = 0; i < 4; i++) {
    const j = (i + 1) % 4
    const m: V3 = [(r0[i][0] + r0[j][0]) / 2 - a[0], (r0[i][1] + r0[j][1]) / 2 - a[1], (r0[i][2] + r0[j][2]) / 2 - a[2]]
    quadN(p, r0[i], r0[j], r1[j], r1[i], m)
  }
  quadN(p, r0[0], r0[1], r0[2], r0[3], [-t[0], -t[1], -t[2]])
  quadN(p, r1[0], r1[1], r1[2], r1[3], t)
}

// ===== Model ==================================================================
type Parts = { frame: Part; win: Part; deck: Part; steel: Part; conc: Part; glass: Part }

/** Inner edges of the white frame on the long sides. */
const FR_SL = 1.2 / SIN // slant band, horizontal width
const inBow = (z: number) => xBow(z) + FR_SL
const inEast = (z: number) => xEast(z) - FR_SL

function frame(P: Parts) {
  const all: FacePick = () => P.frame
  // Four bands of the parallelogram, each convex, on both long sides, plus
  // the cheek foot below the slab at the east end.
  const top: P2[] = [[xBow(H), H], [xEast(H), H], [xEast(ZT2), ZT2], [xBow(ZT2), ZT2]]
  const bot: P2[] = [[xBow(ZB2), ZB2], [inEast(ZB2), ZB2], [inEast(ZB), ZB], [xBow(ZB), ZB]]
  const bow: P2[] = [[xBow(ZT2), ZT2], [inBow(ZT2), ZT2], [inBow(ZB2), ZB2], [xBow(ZB2), ZB2]]
  for (const s of [top, bot, bow]) pair(s, WG, W, all, P.frame, P.frame)
  // East: the cheeks, deeper (WC..W), from the top band down to the quay.
  const cheek: P2[] = [[xEast(ZT2) - FR_SL, ZT2], [xEast(ZT2), ZT2], [xEast(0), 0], [xEast(0) - FR_SL, 0]]
  pair(cheek, WC, W, (nx, nz) => (nz < -0.5 ? null : P.conc), P.conc, P.frame)
}

function body(P: Parts) {
  // Main glass body |y| <= WG, between the bow glass and the hidden core.
  const sec: P2[] = [[xBow(DECK) + BOW_IN, DECK], [xBow(ZB) + BOW_IN, ZB], [xCore(ZB), ZB], [xCore(DECK), DECK]]
  prism(sec, -WG, WG, (nx, nz, i) => [P.win, P.frame, null, P.deck][i], P.win, P.win)
  // White rims across the tip and across the bow's root.
  const tip: P2[] = [[xBow(H), H], [xBow(ZT2), ZT2], [xBow(ZT2) + BOW_IN, ZT2], [xBow(H) + BOW_IN, H]]
  prism(tip, -WG, WG, () => P.frame, null, null)
  const root: P2[] = [[xBow(ZB2), ZB2], [xBow(ZB), ZB], [xBow(ZB) + BOW_IN, ZB], [xBow(ZB2) + BOW_IN, ZB2]]
  prism(root, -WG, WG, () => P.frame, null, null)
}

/** The east face: stairs, sloped panels and the terraces. */
function eastFace(P: Parts, detail: boolean) {
  // Stairs (WS..WG; the cheek covers WC..WG at the top).
  const st = (z: number) => xEast(z) - STAIR_IN
  let stairSec: P2[]
  if (detail) {
    // 46 steps (the real 136 grouped about three to one, so they read at zoom 18).
    const n = 46, rise = DECK / n
    stairSec = [[xCore(0), 0]]
    let x = st(0)
    stairSec.push([x, 0])
    for (let k = 1; k <= n; k++) {
      const z = k * rise
      stairSec.push([x, z])
      x = st(z)
      stairSec.push([x, z])
    }
    stairSec.push([xCore(DECK), DECK])
  } else {
    stairSec = [[xCore(0), 0], [st(0), 0], [st(DECK), DECK], [xCore(DECK), DECK]]
  }
  const stairPick: FacePick = (nx, nz, i, zm) => (nz < -0.5 ? null : nz > 0.99 && zm > DECK - 0.01 ? P.deck : P.steel)
  prism(stairSec, WS, WG, stairPick, null, null)
  prism(stairSec, -WG, -WS, stairPick, null, null)
  // Side caps of the stair block at |y| = WG: concrete under the slab, glass above.
  const capLo: P2[] = [[xCore(0), 0], [st(0), 0], [st(ZB), ZB], [xCore(ZB), ZB]]
  const capHi: P2[] = [[xCore(ZB), ZB], [st(ZB), ZB], [st(DECK), DECK], [xCore(DECK), DECK]]
  for (const [sec, part] of [[capLo, P.conc], [capHi, P.win]] as [P2[], Part][]) {
    const tris = earclip(sec)
    for (const [y, want] of [[WG, 1], [-WG, -1]] as [number, number][])
      for (const [a, b, c] of tris) triN(part, [sec[a][0], y, sec[a][1]], [sec[b][0], y, sec[b][1]], [sec[c][0], y, sec[c][1]], [0, want, 0])
  }

  // Sloped dark panels (WN..WS).
  const pn = (z: number) => xEast(z) - PANEL_IN
  const panelPick: FacePick = (nx, nz) => (nz < -0.5 ? null : nz > 0.99 ? P.deck : nx > 0.99 ? P.conc : P.glass)
  {
    // One sloped panel per storey with a short drop at its foot (the
    // sawtooth the stairs photo shows beside the terraces).
    for (let k = 0; k < FLOORS.length - 1; k++) {
      const z0 = FLOORS[k], z1 = FLOORS[k + 1]
      const tooth: P2[] = [[xCore(z1), z1], [pn(z1), z1], [pn(z0), z0 + 0.7], [pn(z0), z0], [xCore(z0), z0]]
      pair(tooth, WN, WS, panelPick, P.conc, P.conc)
    }
  }

  // Terrace notch (|y| < WN): a stepped section, a glazed front per storey.
  const xf = (k: number) => xEast(FLOORS[k + 1]) - FRONT_IN
  const notch: P2[] = [[xCore(DECK), DECK], [xCore(0), 0]]
  for (let k = 0; k < FLOORS.length - 1; k++) {
    notch.push([xf(k), FLOORS[k]], [xf(k), FLOORS[k + 1]])
  }
  prism(
    notch,
    -WN,
    WN,
    (nx, nz) => (nz < -0.5 ? null : nz > 0.5 ? P.conc : nx > 0.5 ? P.win : null),
    P.conc,
    P.conc,
  )

  if (detail) {
    // Terrace railings (rail on posts) along each tread's edge, and the
    // stairs' handrails.
    for (let k = 1; k < FLOORS.length - 1; k++) {
      const z = FLOORS[k], x = xf(k - 1) - 0.3
      bar(P.steel, [x, -WN + 0.1, z + 1.0], [x, WN - 0.1, z + 1.0], 0.08)
      for (let y = -WN + 0.2; y <= WN - 0.1; y += 1.5) bar(P.steel, [x, y, z], [x, y, z + 1.0], 0.07)
      // door panel in each front: a frame bar pair
      bar(P.frame, [xf(k) + 0.07, -1.2, z], [xf(k) + 0.07, -1.2, FLOORS[k + 1] - 0.3], 0.12)
      bar(P.frame, [xf(k) + 0.07, 1.2, z], [xf(k) + 0.07, 1.2, FLOORS[k + 1] - 0.3], 0.12)
    }
    for (const y of [WS + 0.15, WC - 0.15, -WS - 0.15, -WC + 0.15]) {
      bar(P.steel, [st(0) + 0.3, y, 1.0], [st(DECK) + 0.3, y, DECK + 1.0], 0.08)
    }
    // Entrance doors at the foot of the notch.
    bar(P.frame, [xf(0) + 0.07, -1.6, 0], [xf(0) + 0.07, -1.6, 3.2], 0.14)
    bar(P.frame, [xf(0) + 0.07, 1.6, 0], [xf(0) + 0.07, 1.6, 3.2], 0.14)
    bar(P.frame, [xf(0) + 0.07, -1.6, 3.2], [xf(0) + 0.07, 1.6, 3.2], 0.14)
    // Green glass screen on the north cheek, 1.6 m tall, on posts.
    // The cheek's top is the outer slope plane: at x = xEast(z) - a it is
    // z + a * T high; the screen's foot is sunk 0.1 m into it.
    const gy0 = W - 0.5, gy1 = W - 0.35, a = 0.5
    const foot = (z: number): P2 => [xEast(z) - a, z + a * T - 0.1]
    const f0 = foot(0.2), f1 = foot(DECK)
    const g: P2[] = [f0, f1, [f1[0], f1[1] + 1.7], [f0[0], f0[1] + 1.7]]
    prism(g, gy0, gy1, () => P.glass, P.glass, P.glass)
  }
}

function groundFloor(P: Parts, detail: boolean) {
  const x0 = xBow(ZB) + BOW_IN + 1.2, x1 = xCore(0)
  // North face nearly flush, south recessed behind columns.
  const yS = -8.0, yN = WG - 0.1
  box(P.conc, x0, x1, yS, yN, 0, ZB)
  // Dark openings on the south face (garage and lobby), 0.06 proud.
  const op: [number, number][] = [[-19, -8], [-1, 11], [19, 31], [40, 50]]
  for (const [a, b] of op) quadN(P.steel, [a, yS - 0.06, 0], [b, yS - 0.06, 0], [b, yS - 0.06, 2.6], [a, yS - 0.06, 2.6], [0, -1, 0])
  // Columns on the south edge.
  for (let x = x0 + 2; x < x1 - 1; x += detail ? 7.4 : 14.8) box(P.conc, x - 0.3, x + 0.3, -WG + 0.05, -WG + 0.65, 0, ZB)
}

/** The set-back top storey, its skirts, the plant enclosure. */
function roof(P: Parts, detail: boolean) {
  const xa = -31.0, xb = 19.4, hT = 28.4, yP = 7.2, zs = 26.0
  // Storey with 45-degree ends.
  const sec: P2[] = [[xa, DECK], [xb, DECK], [xb - (hT - DECK), hT], [xa + (hT - DECK), hT]].reverse() as P2[]
  // Walls along the sides: dark glass skirt below zs, window band above.
  prism(sec, -yP, yP, (nx, nz) => (nz > 0.5 ? P.deck : nz < -0.5 ? null : P.frame), P.frame, P.frame)
  // Window band under the white fascia (aida), and the taller glazing of
  // the east part where the skirt stops.
  for (const s of [1, -1]) {
    const y = s * (yP + 0.07)
    quadN(P.win, [xa + 3.1, y, 26.15], [xb - 3.1, y, 26.15], [xb - 3.1, y, 27.3], [xa + 3.1, y, 27.3], [0, s, 0])
    quadN(P.win, [2.1, y, DECK + 0.15], [xb - 3.1, y, DECK + 0.15], [xb - 3.1, y, 26.1], [2.1, y, 26.1], [0, s, 0])
  }
  // Sloped skirts from the frame line up to the storey, not over the
  // glazed east notch (x > 2).
  const xs0 = xa + 1.6, xs1 = 2.0
  for (const s of [1, -1]) {
    const a: V3 = [xs0, s * WG, DECK], b: V3 = [xs1, s * WG, DECK], c: V3 = [xs1, s * (yP + 0.06), zs], d: V3 = [xs0, s * (yP + 0.06), zs]
    quadN(P.steel, a, b, c, d, [0, s, 1])
    // end triangles
    triN(P.steel, a, d, [xs0, s * (yP + 0.06), DECK], [-1, 0, 0])
    triN(P.steel, b, c, [xs1, s * (yP + 0.06), DECK], [1, 0, 0])
  }
  // Plant enclosure: trapezoid hat (DOP x -1..11.6).
  const hat: P2[] = [[-1, hT], [11.6, hT], [10.0, hT + 2.2], [0.6, hT + 2.2]].reverse() as P2[]
  prism(hat, -5.0, 5.0, (nx, nz) => (nz < -0.5 ? null : nz > 0.5 ? P.frame : P.steel), P.steel, P.steel)
  // White roof patch (DOP) on the top deck.
  box(P.conc, -23.6, -9.2, -6.0, 6.0, hT, hT + 0.15)
  if (detail) {
    // Railings round the top deck and the bow deck: rail on posts.
    const rails: [V3, V3][] = [
      [[xa + (hT - DECK) + 0.3, -yP + 0.3, hT], [xb - (hT - DECK) - 0.3, -yP + 0.3, hT]],
      [[xa + (hT - DECK) + 0.3, yP - 0.3, hT], [xb - (hT - DECK) - 0.3, yP - 0.3, hT]],
    ]
    for (const [a, b] of rails) {
      bar(P.steel, [a[0], a[1], a[2] + 1.1], [b[0], b[1], b[2] + 1.1], 0.08)
      const n = Math.ceil((b[0] - a[0]) / 2.4)
      for (let i = 0; i <= n; i++) {
        const x = a[0] + ((b[0] - a[0]) * i) / n
        bar(P.steel, [x, a[1], a[2]], [x, a[1], a[2] + 1.1], 0.07)
      }
    }
    // Rooftop plant boxes and benches on the bow deck (DOP).
    for (const [x, y] of [[-58, 3], [-50, 3], [-43, 3.5]] as [number, number][]) box(P.conc, x - 1.2, x + 1.2, y - 1.0, y + 1.0, DECK, DECK + 0.9)
    // Fan units on the enclosure (two boxes, DOP).
    box(P.steel, 1.0, 9.5, -3.6, -1.0, hT + 2.2, hT + 2.7)
    box(P.steel, 1.0, 9.5, 1.0, 3.6, hT + 2.2, hT + 2.7)
  }
}

/** Mullions and floor lines on the side glass and under the bow. */
function facadeLines(P: Parts, detail: boolean) {
  const off = 0.07, w = detail ? 0.22 : 0.4
  const yL = WG + off
  // glass area on the side: x between inBow(z) and inEast(z), z ZB2..ZT2
  const floorZ = [1, 2, 3, 4].map((k) => ZB2 + k * STOREY)
  for (const s of [1, -1]) {
    for (const z of floorZ) {
      const a = inBow(z) + 0.1, b = inEast(z) - 0.1
      box(P.frame, a, b, s > 0 ? WG : -yL, s > 0 ? yL : -WG, z - w / 2, z + w / 2, true)
    }
    // vertical mullions
    const step = detail ? 2.8 : 11.2
    for (let x = detail ? -61.6 : -56; x < 66; x += step) {
      const zlo = Math.max(ZB2, H - (x - FR_SL - XTIP) * T - 0) // above the bow's inner line
      const zl = Math.max(ZB2, 0), zh = ZT2
      // inside the parallelogram: inBow(z) < x - 0.1 and inEast(z) > x + 0.1
      let z0 = zl, z1 = zh
      // inBow(z) = xBow(z)+FR_SL < x  =>  z > H - (x - FR_SL - XTIP) * T
      z0 = Math.max(z0, H - (x - 0.2 - FR_SL - XTIP) * T)
      // inEast(z) > x  =>  z < H - (x + 0.2 + FR_SL - XET) * T
      z1 = Math.min(z1, H - (x + 0.2 + FR_SL - XET) * T)
      void zlo
      if (z1 - z0 < 1) continue
      const hw = detail ? 0.09 : 0.18
      box(P.frame, x - hw, x + hw, s > 0 ? WG : -yL, s > 0 ? yL : -WG, z0, z1, true)
    }
  }
  // Under the bow: transverse floor lines and longitudinal mullions, set
  // `off` in front of the sloped glass.
  const nrm: V3 = [-SIN, 0, -Math.cos(Math.atan(T))]
  const at = (z: number, y: number, d = off): V3 => [xBow(z) + BOW_IN + nrm[0] * d, y, z + nrm[2] * d]
  const bw = detail ? 0.22 : 0.4
  for (const z of floorZ) {
    const a = at(z, -WG + 0.05), b = at(z, WG - 0.05)
    // a thin slab lying on the sloped plane: quad facing nrm
    const t: V3 = [Math.cos(Math.atan(T)) * bw / 2, 0, -SIN * bw / 2] // along slope (down-hill = +x, -z)
    const p1: V3 = [a[0] - t[0], a[1], a[2] - t[2]], p2: V3 = [b[0] - t[0], b[1], b[2] - t[2]]
    const p3: V3 = [b[0] + t[0], b[1], b[2] + t[2]], p4: V3 = [a[0] + t[0], a[1], a[2] + t[2]]
    quadN(P.frame, p1, p2, p3, p4, nrm)
  }
  const ys = detail ? [-7.0, -4.2, -1.4, 1.4, 4.2, 7.0] : [-3.3, 3.3]
  for (const y of ys) {
    const hw = detail ? 0.09 : 0.18
    const a = at(ZT2, y), b = at(ZB2 + 0.3, y)
    quadN(P.frame, [a[0], y - hw, a[2]], [a[0], y + hw, a[2]], [b[0], y + hw, b[2]], [b[0], y - hw, b[2]], nrm)
  }
}

function build(detail: boolean): Parts {
  const P: Parts = { frame: new Part(), win: new Part(), deck: new Part(), steel: new Part(), conc: new Part(), glass: new Part() }
  frame(P)
  body(P)
  eastFace(P, detail)
  groundFloor(P, detail)
  roof(P, detail)
  facadeLines(P, detail)
  // Stand the building on its ground datum and run a plain plinth down to
  // y = 0 (see ZG).
  for (const part of Object.values(P)) for (let i = 1; i < part.pos.length; i += 3) part.pos[i] += ZG
  box(P.conc, xBow(ZB) + BOW_IN + 1.2, xEast(0), -W, W, 0, ZG)
  return P
}

if (import.meta.main) {
  for (const detail of [false, true]) {
    const P = build(detail)
    const parts: Array<{ part: Part; material: MaterialSpec }> = [
      { part: P.frame, material: finish('dockland-frame', 0xe9eae7) },
      { part: P.win, material: { ...PALETTE.window, color: 0x9fb4c2 } },
      { part: P.deck, material: { ...PALETTE.roof, color: 0xa39b91 } },
      {
        part: P.steel,
        material: {
          ...finish('dockland-steel', 0x52565b),
          // Night: the stair flights are lit by lights in the step risers
          // (Frontansicht, Dockland by Night); nothing else in steel is lit.
          floodlight: ([x, y, zz]: number[], [, , nz]: number[]) => {
            const z = zz - ZG
            return x > xCore(z) && Math.abs(y) > WS - 0.1 && Math.abs(y) < WC + 0.1 && nz > -0.5 && z > -0.01 && z <= DECK + 0.01 ? 0.8 : 0
          },
        },
      },
      { part: P.conc, material: finish('dockland-concrete', 0xc9c7c1) },
      { part: P.glass, material: { ...PALETTE.glass, color: 0x7d8b8e } },
    ].filter((p) => p.part.triangles > 0)
    const name = detail ? 'hamburg-dockland.detail' : 'hamburg-dockland'
    const glb = writeGlb('hamburg-dockland', parts)
    await Bun.write(new URL(`../models/${name}.glb`, import.meta.url), glb)
    console.log(`${name} ${parts.reduce((k, p) => k + p.part.triangles, 0)} triangles, ${(glb.length / 1024).toFixed(0)} KB`)
  }
}
