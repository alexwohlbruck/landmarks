/**
 * Lagebuschturm, Hinter der Mauer 1, Rostock: original procedural geometry,
 * CC0-1.0, no textures.  bun generators/rostock-lagebuschturm.ts
 *
 * Writes two levels of detail in the same frame:
 * - models/rostock-lagebuschturm.glb, the low model;
 * - models/rostock-lagebuschturm.detail.glb: the brick arches over the
 *   windows, the moulded eave course in finer steps, the iron wall anchors,
 *   the ladder between the two hatches, the hoist's pulley, the canopy's
 *   struts, the hip rolls of the roof, the copper cap's collars, the vane's
 *   arrow and crane in full.
 *
 * Frame: x toward compass 86 degrees (along the city wall, roughly east),
 * y toward compass 356 (into the old town), z up, metres; placed with
 * bearing 356. Anchor lng 12.142383, lat 54.086628, the centroid of OSM
 * way/34479639.
 *
 * One building: the wall tower of 1577 on Rostock's south city wall, an
 * octagonal brick shaft about 9.7 m across its corners under a very steep
 * octagonal tented roof of red tiles with a bell-cast foot, crowned by a
 * green copper cap, a ball and a weathervane. The wall meets it at its east
 * and west corners; the old town's ground behind the wall stands 2.6 m
 * higher than the field side in front, so the tower shows 15 m of brick to
 * the field and 12.4 m to the town. A modern timber-and-glass annex on the
 * town side and the wall itself are not part of the model.
 *
 * Identity, in order: the tall octagonal brick shaft; the steep, flared
 * octagonal tile roof, more than half as high as the shaft; the finial with
 * its crane; the small gun-port windows, splayed deep into the wall under
 * segmental arches, in three rows over each field-side face; the moulded
 * eave course; on the town side the hoist, the two hatches with a timber
 * landing and ladder, and the door off the wall walk on its corbels.
 *
 * Evidence
 *  - OSM (© OpenStreetMap contributors, ODbL): way/34479639, building=yes,
 *    man_made=tower, building:material=brick, building:colour #BF904E,
 *    height 18, building:levels 4, roof:shape pyramidal, roof:height 7,
 *    roof:colour #ED5E37. The outline is a 12-sided circle of radius 4.95;
 *    the tower is drawn as the octagon the photos and the orthophoto show,
 *    of the same area (circumradius 4.85 m plus a 0.3 m eave course).
 *  - Surface model and bare earth, 1 m: © GeoBasis-DE/M-V 2024, DOM1 (WCS
 *    https://www.geodaten-mv.de/dienste/dom_wcs) and DGM (WCS
 *    https://www.geodaten-mv.de/dienste/dgm_wcs). Roof apex 24.4 m over the
 *    field-side ground (24.8 over the box's lowest point, ground there 0.4);
 *    the roof's facets fall 2.4 m per metre from the apex (65 degrees),
 *    flattening to about 15.2 m 4.5 m out, at the walls; bare earth 0.4 m
 *    on the field (south) side and 3.0 m on the town side, the step along
 *    the wall line through the tower's middle. The surface model sits about
 *    1 m north and 0.5 m west of OSM, as elsewhere in this batch.
 *  - Orthophoto: © GeoBasis-DE/M-V 2024, 20 cm DOP (WMS
 *    https://www.geodaten-mv.de/dienste/adv_dop): the octagonal roof, its
 *    hips at compass 41 + k x 45 degrees, so corners point along the wall
 *    (86 and 266 degrees).
 *  - Photos (Wikimedia Commons):
 *    Darkone, "Rostock Lagebuschturm 08-06.jpg", CC BY-SA 2.5,
 *      https://commons.wikimedia.org/wiki/File:Rostock_Lagebuschturm_08-06.jpg
 *      (from the field side, south-east: the ESE face square on, SSE to its
 *      left, the plain ENE face over the wall to its right);
 *    Schiwago, "Rostock Lagebuschturm 2011-02-12.jpg", CC BY 2.5,
 *      https://commons.wikimedia.org/wiki/File:Rostock_Lagebuschturm_2011-02-12.jpg
 *      (from the field side, south-west: the WSW face square on, SSW to its
 *      right, WNW over the wall; windows, canopy, hoist, roof and finial);
 *    Dietmar Rabich, "Rostock, Lagebuschturm -- 2024 -- 5368.jpg", CC BY-SA
 *      4.0, https://commons.wikimedia.org/wiki/File:Rostock,_Lagebuschturm_--_2024_--_5368.jpg
 *      (from the west along the wall: WNW and WSW faces, the eave course,
 *      hip rolls, finial, the annex);
 *    Matthias Süßen, "Lagebuschturm-Rostock-2026-09-msu-1-.jpg", CC BY-SA
 *      4.0, https://commons.wikimedia.org/wiki/File:Lagebuschturm-Rostock-2026-09-msu-1-.jpg
 *      (field side, south-west; vane, cap and eave course close up);
 *    Bundesarchiv Bild 183-20674-0066 (Klein, 1953), CC BY-SA 3.0 de,
 *      https://commons.wikimedia.org/wiki/File:Bundesarchiv_Bild_183-20674-0066,_Rostock,_Stadtmauer,_Lagebuschturm.jpg
 *      (the tower and wall from the town side before restoration).
 *  - Photos (Panoramax, contributor "!i!", 2023, CC BY-SA 4.0,
 *    https://api.panoramax.xyz), the only ones of the town side:
 *    ac2a0fb2-8004-4874-aaf9-ccc0b4135254 (from the north-east: ENE and NNE
 *      faces, the door off the wall walk and its corbels),
 *    a67dcf38-ae25-4514-ab74-8797f6744b0a (NNE face, the little square hole),
 *    d9cdd1a2-4cb7-4e1b-9c9b-40a3ce3445d0 (from the west-north-west: NNW
 *      face with hatches, ladder, landing and hoist post, the ground door).
 *  - Published: Lagebuschturm, wall tower of 1577 (de.wikipedia.org/wiki/
 *    Stadtbefestigung_Rostock).
 *
 * Heights, z = 0 the field-side ground (the lowest under the outline):
 *  - measured (surface model): apex 24.4; eaves 15.0; town ground 2.6;
 *  - measured from the photos (Schiwago, 53 px/m; checked against Darkone and
 *    Süßen): windows 4.95-5.85, 8.95-9.9 and 12.35-13.3, 0.8 m wide outside
 *    and two thirds of that inside; square loopholes at 3.75; anchors at 11.05
 *    and 7.75; eave course 0.46 m deep; finial 2.9 m over the roof's point.
 *  - estimated: the bell-cast's two kinks (0.3 and 0.75 m inside the walls,
 *    0.85 and 1.55 m over the eaves), from the photos and the surface
 *    model's profile; the town side's heights (hatches 8.4 and 11.75,
 *    landing 8.3, wall-walk door 7.75-9.75, ground door to 4.85), read off
 *    tilted wide-angle pictures, good to about 0.3 m.
 *
 * Doubts: the annex hides most of the WNW face's ground door, and shrubs
 * the foot of the field-side door under the canopy; both leaves are plain.
 * The ground door runs down to 1.75 m so that it meets the map's ground,
 * which is drawn lower there than the survey. OSM's height (18 m) does not fit the surface model or the photos
 * (15 m of wall on the field side under a 9.4 m roof); the surface model
 * is followed. OSM draws a circle; the tower is octagonal. No night photo
 * was found: the windows glow, nothing is floodlit.
 */
import { Part, type V3 } from './mesh'
import { PALETTE, finish } from './palette'
import { triangulate, type XY } from './chi-aon-center'
import { along, face } from './phl-independence-hall'
import { saveLods, slabOn } from './rostock-rathaus'
import type { MaterialSpec } from './mesh'

type Layer = { part: Part; material: MaterialSpec }

const R = 4.85 // circumradius of the brick shaft
const AP = R * Math.cos(Math.PI / 8) // its apothem, 4.48
const EAVE = 15.0, APEX = 24.4
// The moulded eave course: a roll, then a cove out to the tiles: (proud of the wall, height).
const COVE: [number, number][] = [[0, EAVE - 0.46], [0.1, EAVE - 0.43], [0.1, EAVE - 0.33], [0.13, EAVE - 0.22], [0.2, EAVE - 0.1], [0.3, EAVE]]
const COVE_LOW: [number, number][] = [[0, EAVE - 0.46], [0.1, EAVE - 0.4], [0.3, EAVE]]
// The roof's profile: (distance out from the centre to a face, height).
const ROOF: [number, number][] = [[AP + 0.45, EAVE + 0.1], [AP + 0.05, EAVE + 0.4], [AP - 0.3, EAVE + 0.85], [AP - 0.75, EAVE + 1.55]]

/** Octagon corner k (k = 0 points along +x) at apothem a. */
const corner = (k: number, a: number): XY => {
  const r = a / Math.cos(Math.PI / 8), t = (k * Math.PI) / 4
  return [r * Math.cos(t), r * Math.sin(t)]
}
/** Face k runs from corner k to corner k + 1 (counter-clockwise, so `out` is outside; s grows to the right for who looks at it). */
const faceOf = (k: number, a = AP): Wall => [corner(k, a), corner(k + 1, a)]
const FL = 2 * R * Math.sin(Math.PI / 8) // face length, 3.71
// Faces by compass: 0 ENE, 1 NNE, 2 NNW, 3 WNW (town side); 4 WSW, 5 SSW, 6 SSE, 7 ESE (field side).

type Wall = [XY, XY]

/**
 * A flat region on wall w at `out`, given by outlines (s, z) under the
 * even-odd rule, so holes of any shape can be cut out of it. It is swept in
 * vertical strips between the outlines' corners.
 */
function region(p: Part, w: Wall, rings: XY[][], out = 0, sign = 1) {
  const { P, n } = along(...w)
  const N: V3 = [n[0] * sign, n[1] * sign, 0]
  const segs: [XY, XY][] = []
  for (const r of rings) r.forEach((a, i) => {
    const b = r[(i + 1) % r.length]
    if (Math.abs(a[0] - b[0]) > 1e-6) segs.push(a[0] < b[0] ? [a, b] : [b, a])
  })
  const xs = [...new Set(rings.flat().map((q) => Math.round(q[0] * 1e5) / 1e5))].sort((a, b) => a - b)
  const at = ([a, b]: [XY, XY], s: number) => a[1] + ((s - a[0]) / (b[0] - a[0])) * (b[1] - a[1])
  // strips whose edges run on in the same segments are drawn as one
  let open: { x0: number; lo: [XY, XY]; hi: [XY, XY] }[] = []
  const flush = (q: (typeof open)[number], x1: number) => {
    const pts: V3[] = [P(q.x0, at(q.lo, q.x0), out), P(x1, at(q.lo, x1), out)]
    if (at(q.hi, x1) - at(q.lo, x1) > 1e-5) pts.push(P(x1, at(q.hi, x1), out))
    if (at(q.hi, q.x0) - at(q.lo, q.x0) > 1e-5) pts.push(P(q.x0, at(q.hi, q.x0), out))
    if (pts.length > 2) face(p, at(q.hi, q.x0) - at(q.lo, q.x0) > 1e-5 || pts.length === 3 ? pts : pts, N)
  }
  for (let k = 0; k + 1 < xs.length; k++) {
    const m = (xs[k] + xs[k + 1]) / 2
    const cut = segs.filter(([a, b]) => a[0] < m && b[0] > m).sort((a, b) => at(a, m) - at(b, m))
    const now: typeof open = []
    for (let i = 0; i + 1 < cut.length; i += 2) {
      const prev = open.find((q) => q.lo === cut[i] && q.hi === cut[i + 1])
      now.push(prev ?? { x0: xs[k], lo: cut[i], hi: cut[i + 1] })
    }
    for (const q of open) if (!now.includes(q)) flush(q, xs[k])
    open = now
  }
  for (const q of open) flush(q, xs[xs.length - 1])
}

const rectR = (s0: number, s1: number, z0: number, z1: number): XY[] => [[s0, z0], [s1, z0], [s1, z1], [s0, z1]]

/** The sides between outline `a` at out `oa` and outline `b` (as many corners, counter-clockwise) at `ob`; `inward` for a hole. */
function sides(p: Part, w: Wall, a: XY[], oa: number, b: XY[], ob: number, inward: boolean, skip: (q: XY, r: XY) => boolean = () => false) {
  const { P, u } = along(...w)
  a.forEach((q, i) => {
    const j = (i + 1) % a.length, r = a[j]
    if (Math.hypot(r[0] - q[0], r[1] - q[1]) < 1e-5 || skip(q, r)) return
    const g = inward ? -1 : 1, ds = (r[0] - q[0]) * g, dz = (r[1] - q[1]) * g
    face(p, [P(q[0], q[1], oa), P(r[0], r[1], oa), P(b[j][0], b[j][1], ob), P(b[i][0], b[i][1], ob)], [u[0] * dz, u[1] * dz, -ds])
  })
}

/** A solid panel standing on the wall: front at `o1`, sides back to `o0`. */
function panel(p: Part, w: Wall, r: XY[], o1: number, o0 = 0) {
  region(p, w, [r], o1)
  sides(p, w, r, o0, r, o1, false)
}

/** An opening's outline with a segmental (shallow arched) head. */
function segR(c: number, hw: number, z0: number, z1: number, rise: number, seg: number): XY[] {
  const R = (hw * hw + rise * rise) / (2 * rise), t0 = Math.asin(hw / R)
  const arc = Array.from({ length: seg + 1 }, (_, i) => { const t = t0 - (2 * t0 * i) / seg; return [c + R * Math.sin(t), z1 - R + R * Math.cos(t)] as XY })
  return [[c - hw, z0], [c + hw, z0], ...arc]
}

/** Something cut into the shaft: its outline, and what fills it. */
type Cut = { ring: XY[]; make: () => void }

function build(detail: boolean): Layer[] {
  const brick = new Part(), tile = new Part(), dark = new Part(), win = new Part(), copper = new Part(), timber = new Part()
  const sg = detail ? 6 : 3

  // ---------------------------------------------------------------- openings
  /** A gun-port window: a splayed brick reveal under a segmental arch, the small casement deep in it. */
  const port = (w: Wall, c: number, z0: number, z1: number, hw = 0.4): Cut => {
    const ring = segR(c, hw, z0, z1, hw * 0.32, sg), k = 0.68, d = 0.45, at = (r: XY[], f: number, dz: number) => r.map(([s, z]) => [c + (s - c) * f, z0 + dz + (z - z0) * f * 1.06] as XY)
    const inner = at(ring, k, 0.03), glass = at(ring, k * 0.78, 0.1)
    return { ring, make: () => {
      sides(brick, w, ring, 0, inner, -d, true)
      region(dark, w, [inner], -d)
      region(win, w, [glass], -d + 0.06)
      if (detail) arch(w, c, hw, z1, hw * 0.32)
    } }
  }
  /** The flat arch of upright bricks over an opening, 6 cm proud. */
  const arch = (w: Wall, c: number, hw: number, z1: number, rise: number) => {
    const lo = segR(c, hw + 0.02, 0, z1 + 0.02, rise, 6).slice(2), hi = segR(c, hw + 0.12, 0, z1 + 0.2, rise + 0.03, 6).slice(2)
    panel(tile, w, [...[...lo].reverse(), ...hi], 0.06)
  }
  /** A door or hatch: brick reveal, boarded leaf. */
  const door = (w: Wall, c: number, hw: number, z0: number, z1: number, rise: number, d = 0.4): Cut => {
    const ring = segR(c, hw, z0, z1, rise, sg)
    return { ring, make: () => {
      sides(brick, w, ring, 0, ring, -d, true)
      region(dark, w, [ring], -d)
      const g = 0.07, lz = z1 - rise - 0.05
      for (const [a, b] of detail ? [[c - hw + g, c - 0.02], [c + 0.02, c + hw - g]] : [[c - hw + g, c + hw - g]]) panel(timber, w, rectR(a, b, z0 + 0.01, lz), -d + 0.08, -d)
      if (detail) arch(w, c, hw, z1, rise)
    } }
  }
  const hole = (w: Wall, c: number, z: number, h: number): Cut => {
    const ring = rectR(c - h, c + h, z - h, z + h)
    return { ring, make: () => { sides(brick, w, ring, 0, ring, -0.3, true); region(dark, w, [ring], -0.3) } }
  }

  // ---------------------------------------------------------------- shaft
  const cove = detail ? COVE : COVE_LOW, top = cove[0][1], M0 = FL / 2
  const F: [number, number] = [4.95, 5.85], M: [number, number] = [8.95, 9.9], U: [number, number] = [12.35, 13.3]
  for (let k = 0; k < 8; k++) {
    const w = faceOf(k)
    const p = (r: [number, number], c = M0) => port(w, c, ...r)
    // bands from the ground up, each with its cuts
    const bands: [number, Cut[]][] = k === 0 ? [[7.4, []], [10.4, [door(w, 0.85, 0.42, 7.75, 9.75, 0.14)]], [top, []]] // the door off the wall walk
      : k === 1 ? [[4.6, []], [6.4, [hole(w, 2.85, 5.4, 0.17)]], [top, []]]
      : k === 2 ? [[8.3, []], [10.6, [door(w, 2.0, 0.45, 8.42, 9.95, 0.16, 0.5)]], [11.6, []], [top, [door(w, 1.75, 0.45, 11.75, 13.65, 0.16)]]]
      : k === 3 ? [[5.4, [door(w, 1.75, 0.5, 1.75, 4.85, 0.14)]], [11.6, []], [top, [p(U)]]]
      : [[7, [p(F), ...(k === 4 || k === 7 ? [hole(w, k === 4 ? M0 : 1.5, 3.75, 0.15)] : []), ...(k === 4 ? [door(w, 0.95, 0.42, 0, 2.0, 0.12)] : [])]], [10.9, [p(M)]], [top, [p(U)]]]
    let z = 0
    for (const [z1, cuts] of bands) {
      // a door standing on the band's foot is notched out of it
      const feet = cuts.filter((c) => Math.abs(c.ring[0][1] - z) < 1e-6)
      const foot: XY[] = [[0, z], ...feet.flatMap((c) => [c.ring[0], ...c.ring.slice(2).reverse(), c.ring[1]]), [FL, z], [FL, z1], [0, z1]]
      region(brick, w, [foot, ...cuts.filter((c) => !feet.includes(c)).map((c) => c.ring)])
      for (const c of cuts) c.make()
      z = z1
    }
  }
  // the moulded course under the eaves
  for (let i = 0; i + 1 < cove.length; i++) {
    for (let k = 0; k < 8; k++) {
      const [a, za] = cove[i], [b, zb] = cove[i + 1], t = ((k + 0.5) * Math.PI) / 4
      face(brick, [[...corner(k, AP + a), za], [...corner(k + 1, AP + a), za], [...corner(k + 1, AP + b), zb], [...corner(k, AP + b), zb]], [Math.cos(t), Math.sin(t), i === 0 ? -3 : -0.5])
    }
  }

  // ---------------------------------------------------------------- ironwork and timber
  if (detail) {
    // the wall anchors: iron bars with their ends bent aside
    const anchor = (k: number, s: number, z: number) => {
      const w = faceOf(k), r: XY[] = [[s - 0.035, z - 0.2], [s + 0.02, z - 0.34], [s + 0.09, z - 0.31], [s + 0.035, z - 0.17], [s + 0.035, z + 0.2], [s - 0.02, z + 0.34], [s - 0.09, z + 0.31], [s - 0.035, z + 0.17]]
      panel(dark, w, r, 0.07)
    }
    for (const k of [1, 3, 5, 7]) for (const s of [1.1, 2.65]) anchor(k, s, 11.05)
    for (const k of [5, 6]) anchor(k, M0, 7.75)
  }
  {
    const w = faceOf(2), { P, u, n } = along(...w)
    const NV: V3 = [n[0], n[1], 0]
    /** A square timber between two points in a plane across the wall: centre s, (out, z) to (out, z). */
    const beam = (s: number, o0: number, z0: number, o1: number, z1: number, h: number, hw = 0.07, p = timber) => {
      const L = Math.hypot(o1 - o0, z1 - z0), a = (-(z1 - z0) / L) * h, b = ((o1 - o0) / L) * h // across the bar
      const q: [number, number][] = [[o0 + a, z0 + b], [o0 - a, z0 - b], [o1 - a, z1 - b], [o1 + a, z1 + b]]
      for (const g of [-1, 1]) face(p, q.map(([o, z]) => P(s + g * hw, z, o)), [u[0] * g, u[1] * g, 0])
      q.forEach(([o, z], i) => {
        const [o2, z2] = q[(i + 1) % 4], mo = (o + o2) / 2 - (o0 + o1) / 2, mz = (z + z2) / 2 - (z0 + z1) / 2
        face(p, [P(s - hw, z, o), P(s + hw, z, o), P(s + hw, z2, o2), P(s - hw, z2, o2)], [NV[0] * mo, NV[1] * mo, mz])
      })
    }
    // the hoist beside the upper hatch: post, arm, strut and pulley
    const sh = 2.62
    slabOn(timber, ...w, sh - 0.09, sh + 0.09, 11.7, 14.5, 0.16, 0)
    beam(sh, 0.1, 14.2, 1.75, 14.2, 0.08)
    beam(sh, 0.12, 12.85, 1.2, 14.16, 0.06, 0.06)
    if (detail) {
      const m = 10, c: [number, number] = [1.6, 13.86], at = (i: number, g: number): V3 => { const t = (i / m) * 2 * Math.PI; return P(sh + g * 0.04, c[1] + 0.18 * Math.sin(t), c[0] + 0.18 * Math.cos(t)) }
      for (const g of [-1, 1]) face(dark, Array.from({ length: m }, (_, i) => at(i, g)), [u[0] * g, u[1] * g, 0])
      for (let i = 0; i < m; i++) { const t = ((i + 0.5) / m) * 2 * Math.PI; face(dark, [at(i, -1), at(i + 1, -1), at(i + 1, 1), at(i, 1)], [n[0] * Math.cos(t), n[1] * Math.cos(t), Math.sin(t)]) }
      beam(sh, 1.6, 14.2, 1.6, 14.0, 0.03, 0.07, dark)
    }
    // the landing before the lower hatch, on three brackets
    slabOn(timber, ...w, 0.95, 2.8, 8.22, 8.34, 1.05, 0)
    for (const s of detail ? [1.1, 1.875, 2.65] : [1.1, 2.65]) {
      slabOn(timber, ...w, s - 0.07, s + 0.07, 6.95, 8.22, 0.14, 0)
      beam(s, 0.1, 7.35, 0.9, 8.18, 0.05, 0.055)
    }
    // the ladder from it up to the upper hatch
    if (detail) {
      for (const s of [1.12, 1.52]) beam(s, 0.5, 8.34, 0.12, 12.3, 0.035, 0.03)
      for (let i = 1; i < 13; i++) { const z = 8.34 + i * 0.3, o = 0.5 - (0.38 * (z - 8.34)) / 3.96; slabOn(timber, ...w, 1.15, 1.49, z - 0.025, z + 0.025, o + 0.025, o - 0.025) }
    }
  }
  {
    // the little lean-to canopy over the field-side door, on two struts
    const w = faceOf(4), { P, n, u } = along(...w), a = 0.3, b = 1.75
    const q: [number, number][] = [[0, 2.62], [0, 2.52], [0.95, 2.26], [0.95, 2.36]] // (out, z)
    for (const [s, g] of [[a, -1], [b, 1]]) face(timber, q.map(([o, z]) => P(s, z, o)), [u[0] * g, u[1] * g, 0])
    for (const [i, nn] of [[1, [-n[0] * 0.3, -n[1] * 0.3, -1]], [2, [n[0], n[1], 0]], [3, [n[0] * 0.3, n[1] * 0.3, 1]]] as [number, V3][]) {
      const [o0, z0] = q[i], [o1, z1] = q[(i + 1) % 4]
      face(timber, [P(a, z0, o0), P(b, z0, o0), P(b, z1, o1), P(a, z1, o1)], nn)
    }
    if (detail) for (const s of [a + 0.12, b - 0.12]) {
      slabOn(timber, ...w, s - 0.05, s + 0.05, 1.55, 2.5, 0.1, 0)
      const h = 0.05, bar: [number, number][] = [[0.06, 1.62], [0.06, 1.76], [0.8, 2.36], [0.8, 2.24]]
      for (const g of [-1, 1]) face(timber, bar.map(([o, z]) => P(s + g * h, z, o)), [u[0] * g, u[1] * g, 0])
      face(timber, [P(s - h, 1.76, 0.06), P(s + h, 1.76, 0.06), P(s + h, 2.36, 0.8), P(s - h, 2.36, 0.8)], [-n[0], -n[1], 1])
      face(timber, [P(s - h, 1.62, 0.06), P(s + h, 1.62, 0.06), P(s + h, 2.24, 0.8), P(s - h, 2.24, 0.8)], [n[0], n[1], -1])
      face(timber, [P(s - h, 2.24, 0.8), P(s + h, 2.24, 0.8), P(s + h, 2.36, 0.8), P(s - h, 2.36, 0.8)], [n[0], n[1], 0])
    }
  }
  {
    // the brickwork corbelled out in steps under the door off the wall walk
    const w = faceOf(0), m = detail ? 6 : 3, z1 = 7.72, z0 = 6.2, h = (z1 - z0) / m
    for (let i = 0; i < m; i++) slabOn(brick, ...w, 0.02, 1.35, z0 + i * h, z0 + (i + 1) * h, (0.95 * (i + 1)) / m, 0, i === m - 1)
  }

  // ---------------------------------------------------------------- roof
  {
    const rings = ROOF.map(([a, z]) => ({ r: Array.from({ length: 8 }, (_, k) => corner(k, a)), z }))
    const ringE = rings[0].r, ringC = Array.from({ length: 8 }, (_, k) => corner(k, AP + 0.3))
    for (let k = 0; k < 8; k++) {
      const j = (k + 1) % 8, mid = ((k + 0.5) * Math.PI) / 4
      const out: V3 = [Math.cos(mid), Math.sin(mid), 0]
      // soffit, and the tiles' lower edge
      face(dark, [[...ringC[k], EAVE], [...ringC[j], EAVE], [...ringE[j], EAVE], [...ringE[k], EAVE]] as V3[], [0, 0, -1])
      face(tile, [[...ringE[k], EAVE], [...ringE[j], EAVE], [...ringE[j], rings[0].z], [...ringE[k], rings[0].z]] as V3[], out)
      for (let i = 0; i + 1 < rings.length; i++) {
        const A = rings[i], B = rings[i + 1]
        face(tile, [[...A.r[k], A.z], [...A.r[j], A.z], [...B.r[j], B.z], [...B.r[k], B.z]] as V3[], [out[0], out[1], 0.8])
      }
      const L = rings[rings.length - 1]
      face(tile, [[...L.r[k], L.z], [...L.r[j], L.z], [0, 0, APEX]], [out[0], out[1], 0.5])
    }
    if (detail) {
      // hip rolls from the eave corners up to the small cone that closes them at the top
      for (let k = 0; k < 8; k++) {
        const L = rings[rings.length - 1], f = (APEX - 0.5 - L.z) / (APEX - L.z)
        const pts: V3[] = [...rings.map(({ r, z }) => [...r[k], z] as V3), [L.r[k][0] * (1 - f), L.r[k][1] * (1 - f), APEX - 0.5]]
        for (let i = 0; i + 1 < pts.length; i++) roll(tile, pts[i], pts[i + 1], 0.11, i === 0, i + 2 === pts.length ? 0.05 : 0.11)
      }
      lathe(tile, [[0.3, APEX - 0.75], [0.37, APEX - 0.7], [0.2, APEX - 0.3]], 12)
    }
  }

  // ---------------------------------------------------------------- finial
  {
    const n = detail ? 12 : 8
    // the copper cap with its collars, the flattened ball
    if (detail) lathe(copper, [[0.18, APEX - 0.46], [0.24, APEX - 0.42], [0.24, APEX - 0.3], [0.17, APEX - 0.26], [0.085, APEX + 0.36], [0.12, APEX + 0.4], [0.12, APEX + 0.46], [0.06, APEX + 0.52], [0, APEX + 0.52]], n)
    else lathe(copper, [[0.24, APEX - 0.5], [0.08, APEX + 0.5], [0, APEX + 0.5]], n)
    lathe(dark, [[0, APEX + 0.48], [0.1, APEX + 0.5], [0.23, APEX + 0.64], [0.1, APEX + 0.8], [0, APEX + 0.86]], n)
    lathe(dark, [[0.045, APEX + 0.8], [0.045, APEX + 1.95], [0, APEX + 1.97]], 6)
    // the vane: an arrow, and over it a crane in flight, its head to the north-west
    const a = (136 * Math.PI) / 180, dir: XY = [Math.cos(a), Math.sin(a)]
    const flat = (pts: XY[], t: number) => {
      const w: Wall = [[0, 0], dir], A: XY[] = pts.map(([s, z]) => [s, APEX + z])
      const { P, u, n: m } = along(...w)
      const area = A.reduce((s, q, i) => { const r = A[(i + 1) % A.length]; return s + q[0] * r[1] - r[0] * q[1] }, 0)
      const ring = area < 0 ? [...A].reverse() : A
      for (const g of [-1, 1]) for (const tri of triangulate(ring)) face(dark, tri.map((i) => P(ring[i][0], ring[i][1], g * t)), [m[0] * g, m[1] * g, 0])
      ring.forEach((q, i) => { const r = ring[(i + 1) % ring.length], ds = r[0] - q[0], dz = r[1] - q[1]; face(dark, [P(...q, -t), P(...r, -t), P(...r, t), P(...q, t)], [u[0] * dz, u[1] * dz, -ds]) })
    }
    if (detail) {
      flat([[-0.36, 1.36], [0.34, 1.36], [0.34, 1.32], [0.52, 1.385], [0.34, 1.45], [0.34, 1.41], [-0.36, 1.41], [-0.36, 1.46], [-0.54, 1.46], [-0.49, 1.385], [-0.54, 1.31], [-0.36, 1.31]], 0.03)
      flat([[0.57, 1.9], [0.48, 1.95], [0.16, 1.98], [0, 1.9], [-0.18, 1.92], [-0.36, 2.0], [-0.7, 2.04], [-0.7, 2.09], [-0.34, 2.08], [0.1, 2.07], [0.46, 2.02]], 0.035)
      flat([[0.05, 2.06], [-0.23, 2.06], [-0.26, 2.3], [-0.31, 2.72], [-0.16, 2.88], [-0.02, 2.45]], 0.03)
      flat([[0.2, 2.06], [0.03, 2.06], [0.02, 2.3], [0.1, 2.46], [0.27, 2.5], [0.24, 2.25]], 0.045)
    } else {
      flat([[0.6, 1.88], [0, 1.86], [-0.7, 2.0], [-0.7, 2.1], [-0.28, 2.1], [-0.3, 2.75], [-0.14, 2.85], [0, 2.4], [0.2, 2.5], [0.2, 2.1], [0.6, 2.02]], 0.05)
      flat([[-0.5, 1.33], [0.5, 1.33], [0.5, 1.43], [-0.5, 1.43]], 0.04)
    }
  }

  return [
    { part: brick, material: finish('lagebusch-brick', 0xbf9276) },
    { part: tile, material: finish('lagebusch-tile', 0xc26a4b) },
    { part: dark, material: finish('lagebusch-shadow', 0x5e4a40) },
    { part: win, material: PALETTE.window },
    { part: copper, material: PALETTE.patina },
    { part: timber, material: finish('lagebusch-timber', 0x6f5646) },
  ]
}

/** A body turned round the tower's axis from (radius, height) pairs, listed from the foot up. */
function lathe(p: Part, prof: XY[], n: number) {
  for (let i = 0; i + 1 < prof.length; i++) for (let k = 0; k < n; k++) {
    const [r0, z0] = prof[i], [r1, z1] = prof[i + 1], t0 = (k / n) * 2 * Math.PI, t1 = ((k + 1) / n) * 2 * Math.PI, t = (t0 + t1) / 2
    const q = (r: number, a: number, z: number): V3 => [r * Math.cos(a), r * Math.sin(a), z]
    const N: V3 = [Math.cos(t) * (z1 - z0), Math.sin(t) * (z1 - z0), r0 - r1]
    if (r0 < 1e-6) face(p, [q(0, 0, z0), q(r1, t1, z1), q(r1, t0, z1)], N)
    else if (r1 < 1e-6) face(p, [q(r0, t0, z0), q(r0, t1, z0), q(0, 0, z1)], N)
    else face(p, [q(r0, t0, z0), q(r0, t1, z0), q(r1, t1, z1), q(r1, t0, z1)], N)
  }
}

/** A rounded roll (hip tile) along a→b, up the roof; its foot closed if it starts at the eaves. */
function roll(p: Part, a: V3, b: V3, d: number, foot: boolean, d2 = d) {
  const ab: V3 = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], L = Math.hypot(...ab)
  const t: V3 = [ab[0] / L, ab[1] / L, ab[2] / L]
  let sx = -t[1], sy = t[0]; const sl = Math.hypot(sx, sy) || 1; sx /= sl; sy /= sl
  const up: V3 = [-t[2] * sy, t[2] * sx, t[0] * sy - t[1] * sx], g = up[2] < 0 ? -1 : 1
  const P = (q: V3, ks: number, ku: number): V3 => { const e = q === b ? d2 : d; return [q[0] + sx * ks * e + up[0] * ku * e * g, q[1] + sy * ks * e + up[1] * ku * e * g, q[2] + up[2] * ku * e * g - 0.02] }
  const prof: [number, number][] = [[-1.1, -0.7], [-0.7, 0.9], [0, 1.3], [0.7, 0.9], [1.1, -0.7]]
  for (let k = 0; k + 1 < prof.length; k++) {
    const [s0, u0] = prof[k], [s1, u1] = prof[k + 1]
    face(p, [P(a, s0, u0), P(a, s1, u1), P(b, s1, u1), P(b, s0, u0)], [sx * (s0 + s1) / 2 + up[0] * g, sy * (s0 + s1) / 2 + up[1] * g, up[2] * g])
  }
  if (foot) face(p, prof.map(([s, q]) => P(a, s, q)), [-t[0], -t[1], -t[2]])
}

await saveLods('rostock-lagebuschturm', 'Lagebuschturm', build(false), build(true), {
  frame: 'x toward compass 86, y toward compass 356, z up; metres; bearing 356; origin on the ground at the anchor',
  anchor: [54.086628, 12.142383],
  bearing: 356,
})
