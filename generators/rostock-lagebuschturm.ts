/**
 * Lagebuschturm, Hinter der Mauer 1, Rostock: original procedural geometry,
 * CC0-1.0, no textures.  bun generators/rostock-lagebuschturm.ts
 *
 * Writes two levels of detail in the same frame:
 * - models/rostock-lagebuschturm.glb, the low model;
 * - models/rostock-lagebuschturm.detail.glb: the corbelled brick course
 *   under the eaves tooth by tooth, the brick relieving arches over the
 *   windows and their sills, the hip rolls of the roof, the finial's rod,
 *   cross and weathervane bird, the hoist beam near the top, the door's
 *   leaves and its little timber canopy.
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
 * octagonal tile roof, nearly as tall as the shaft is wide... and more;
 * the finial and weathervane; the small segment-headed windows in brick
 * arches stacked in three or four rows; the corbelled course under the
 * eaves; the low door on the field side.
 *
 * Evidence
 *  - OSM (© OpenStreetMap contributors, ODbL): way/34479639, building=yes,
 *    man_made=tower, building:material=brick, building:colour #BF904E,
 *    height 18, building:levels 4, roof:shape pyramidal, roof:height 7,
 *    roof:colour #ED5E37. The outline is a 12-sided circle of radius 4.95;
 *    the tower is drawn as the octagon the photos and the orthophoto show,
 *    of the same area (circumradius 4.85 m plus a 0.12 m eave course).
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
 *      (from the town side, NNW face square on: windows, eave course, roof;
 *      used to measure the town side, 3.71 m face over 205 px);
 *    Schiwago, "Rostock Lagebuschturm 2011-02-12.jpg", CC BY 2.5,
 *      https://commons.wikimedia.org/wiki/File:Rostock_Lagebuschturm_2011-02-12.jpg
 *      (from the field side, south-east: windows, door, hoist beam, the
 *      bell-cast roof and the finial);
 *    Dietmar Rabich, "Rostock, Lagebuschturm -- 2024 -- 5368.jpg", CC BY-SA
 *      4.0, https://commons.wikimedia.org/wiki/File:Rostock,_Lagebuschturm_--_2024_--_5368.jpg
 *      (from the town side along the wall: roof, hip rolls, finial, the
 *      windows' brick arches, the annex);
 *    Matthias Süßen, "Lagebuschturm-Rostock-2026-09-msu-1-.jpg", CC BY-SA
 *      4.0, https://commons.wikimedia.org/wiki/File:Lagebuschturm-Rostock-2026-09-msu-1-.jpg
 *      (field side);
 *    Bundesarchiv Bild 183-20674-0066 (Klein, 1953), CC BY-SA 3.0 de,
 *      https://commons.wikimedia.org/wiki/File:Bundesarchiv_Bild_183-20674-0066,_Rostock,_Stadtmauer,_Lagebuschturm.jpg
 *      (the tower and wall from the town side before restoration).
 *  - Published: Lagebuschturm, wall tower of 1577 (de.wikipedia.org/wiki/
 *    Stadtbefestigung_Rostock).
 *
 * Heights, z = 0 the field-side ground (the lowest under the outline):
 *  - measured (surface model): apex 24.4; eaves 15.0; town ground 2.6;
 *  - measured from the photos: windows 3.1-3.5 (field side), 4.6-5.4
 *    (field side), 5.8-6.6 (town side), 9.1-9.9 and 12.4-13.2, each about
 *    0.65 m wide under a segmental head; the eave course 0.35 m deep; the
 *    door 1.0 x 2.0 m; the finial 2.2 m over the apex (from Rabich and
 *    Schiwago, scaled to the shaft).
 *  - estimated: the bell-cast's two kinks (0.15 and 0.75 m inside the
 *    walls, 0.55 and 1.55 m over the eaves), from the photos and the
 *    surface model's profile; which faces carry which windows where no
 *    photo shows the face (the east-north-east and west faces).
 *
 * Doubts: OSM's height (18 m) does not fit the surface model or the photos
 * (15 m of wall on the field side under a 9.4 m roof); the surface model
 * is followed. OSM draws a circle; the tower is octagonal. No night photo
 * was found: the windows glow, nothing is floodlit.
 */
import { Part, type V3 } from './mesh'
import { PALETTE, finish } from './palette'
import { walls, type XY } from './chi-aon-center'
import { along, archOn, face, rectOn } from './phl-independence-hall'
import { saveLods, slabOn, bead } from './rostock-rathaus'
import type { MaterialSpec } from './mesh'

type Layer = { part: Part; material: MaterialSpec }

const R = 4.85 // circumradius of the brick shaft
const AP = R * Math.cos(Math.PI / 8) // its apothem, 4.48
const GN = 2.6 // the town-side ground
const EAVE = 15.0, APEX = 24.4
const COURSE = 0.35, COURSE_OUT = 0.12
// The roof's profile: (distance out from the centre to a face, height).
const ROOF: [number, number][] = [[AP + 0.45, EAVE + 0.1], [AP + 0.05, EAVE + 0.4], [AP - 0.3, EAVE + 0.85], [AP - 0.75, EAVE + 1.55]]

/** Octagon corner k (k = 0 points along +x) at apothem a. */
const corner = (k: number, a: number): XY => {
  const r = a / Math.cos(Math.PI / 8), t = (k * Math.PI) / 4
  return [r * Math.cos(t), r * Math.sin(t)]
}
/** Face k runs from corner k to corner k + 1 (counter-clockwise, so `out` is outside). */
const faceOf = (k: number, a = AP): [XY, XY] => [corner(k, a), corner(k + 1, a)]
const FL = 2 * R * Math.sin(Math.PI / 8) // face length, 3.71
// Faces by compass: 0 ENE, 1 NNE, 2 NNW, 3 WNW (town side); 4 WSW, 5 SSW, 6 SSE, 7 ESE (field side).

/** A small window with a segmental head on face k, centred, sill z0, head z1. */
function windowOn(win: Part, brick: Part, dark: Part, k: number, z0: number, z1: number, detail: boolean, c = FL / 2, hw = 0.32) {
  const [a, b] = faceOf(k)
  // the deep reveal, then the glass set back in it
  segOn(dark, a, b, c, hw + 0.1, z0 - 0.08, z1 + 0.06, 0.25, 0.03)
  segOn(win, a, b, c, hw - 0.04, z0, z1 - 0.02, 0.2, 0.05)
  if (detail) {
    // the brick relieving arch over the head, and the sill
    const arc = (hw2: number, rise: number) => {
      const Rr = (hw2 * hw2 + rise * rise) / (2 * rise), zc = z1 + 0.06 - Rr, t0 = Math.asin(hw2 / Rr)
      return Array.from({ length: 7 }, (_, i) => { const t = -t0 + (2 * t0 * i) / 6; return [c + Rr * Math.sin(t), zc + Rr * Math.cos(t)] as XY })
    }
    const inner = arc(hw + 0.1, 0.25), outer = arc(hw + 0.3, 0.33).map(([q, z]) => [q, z + 0.2] as XY)
    const { P, n } = along(a, b)
    for (let i = 0; i < 6; i++) face(brick, [P(...inner[i], 0.06), P(...inner[i + 1], 0.06), P(...outer[i + 1], 0.06), P(...outer[i], 0.06)], [n[0], n[1], 0])
    slabOn(brick, a, b, c - hw - 0.12, c + hw + 0.12, z0 - 0.2, z0 - 0.08, 0.1)
  }
}

/** A flat panel with a segmental (shallow round) head on wall a→b: rise `rise` over the half-width. */
function segOn(p: Part, a: XY, b: XY, c: number, hw: number, z0: number, z1: number, rise: number, out: number, seg = 5) {
  const { P, n } = along(a, b)
  const Rr = (hw * hw + rise * rise) / (2 * rise), zc = z1 - Rr
  const pts: V3[] = [P(c - hw, z0, out), P(c + hw, z0, out)]
  const t0 = Math.asin(hw / Rr)
  for (let i = 0; i <= seg; i++) {
    const t = t0 - (2 * t0 * i) / seg
    pts.push(P(c + Rr * Math.sin(t), zc + Rr * Math.cos(t), out))
  }
  face(p, pts, [n[0], n[1], 0])
}

function build(detail: boolean): Layer[] {
  const brick = new Part(), tile = new Part(), dark = new Part(), win = new Part(), copper = new Part(), timber = new Part()

  // ---------------------------------------------------------------- shaft
  const ring = Array.from({ length: 8 }, (_, k) => corner(k, AP))
  walls(brick, ring, 0, EAVE - COURSE)
  // the corbelled course under the eaves
  const ringC = Array.from({ length: 8 }, (_, k) => corner(k, AP + COURSE_OUT))
  walls(brick, ringC, EAVE - COURSE, EAVE)
  for (let k = 0; k < 8; k++) {
    const j = (k + 1) % 8
    face(brick, [[...ring[k], EAVE - COURSE], [...ringC[k], EAVE - COURSE], [...ringC[j], EAVE - COURSE], [...ring[j], EAVE - COURSE]] as V3[], [0, 0, -1])
  }
  if (detail) {
    // corbel teeth under the course
    for (let k = 0; k < 8; k++) {
      const [a, b] = faceOf(k)
      for (let i = 0; i < 6; i++) {
        const s = 0.35 + (i * (FL - 0.7)) / 5
        slabOn(brick, a, b, s - 0.14, s + 0.14, EAVE - COURSE - 0.25, EAVE - COURSE, 0.08)
      }
    }
  }

  // ---------------------------------------------------------------- windows, door
  // rows (sill, head) above the field ground
  const F1: [number, number] = [3.1, 3.5], F2: [number, number] = [4.6, 5.4], T1: [number, number] = [5.8, 6.6]
  const M: [number, number] = [9.1, 9.9], U: [number, number] = [12.4, 13.2]
  const plan: Record<number, [number, number][]> = {
    0: [U], // ENE (estimated)
    1: [T1, M, U], // NNE (Darkone, left)
    2: [T1, M, U], // NNW (Darkone, square on)
    3: [], // WNW, plain over the wall (Darkone, right)
    4: [U], // WSW, over the door
    5: [F2, M, U], // SSW
    6: [F2, M, U], // SSE (Schiwago, left)
    7: [M, U], // ESE (Schiwago, right)
  }
  for (const [k, rows] of Object.entries(plan)) for (const [z0, z1] of rows) windowOn(win, brick, dark, +k, z0, z1, detail)
  // the little square loophole low on the field side, and slits on the town side
  windowOn(win, brick, dark, 6, F1[0], F1[1], detail, FL / 2, 0.16)
  for (const k of [2]) { const [a, b] = faceOf(k); rectOn(dark, a, b, FL / 2, 0.08, GN + 2.0, GN + 2.4, 0.05) }
  // the door at the foot of the west-south-west face, by the wall
  {
    const [a, b] = faceOf(4), c = FL * 0.62
    segOn(dark, a, b, c, 0.62, 0, 2.25, 0.2, 0.03)
    segOn(timber, a, b, c, 0.5, 0, 2.05, 0.15, 0.06)
    if (detail) {
      rectOn(dark, a, b, c, 0.025, 0, 2.0, 0.09)
      // the little lean-to canopy on brackets
      const { P, n } = along(a, b)
      const N: V3 = [n[0], n[1], 0]
      // a closed board: top, underside, front edge and both ends
      const { u } = along(a, b)
      face(timber, [P(c - 0.75, 2.75, 0.02), P(c + 0.75, 2.75, 0.02), P(c + 0.75, 2.45, 0.85), P(c - 0.75, 2.45, 0.85)], [n[0] * 0.35, n[1] * 0.35, 1])
      face(timber, [P(c - 0.75, 2.65, 0.02), P(c + 0.75, 2.65, 0.02), P(c + 0.75, 2.35, 0.85), P(c - 0.75, 2.35, 0.85)], [-n[0] * 0.35, -n[1] * 0.35, -1])
      face(timber, [P(c - 0.75, 2.35, 0.85), P(c + 0.75, 2.35, 0.85), P(c + 0.75, 2.45, 0.85), P(c - 0.75, 2.45, 0.85)], N)
      for (const sg of [-1, 1]) face(timber, [P(c + sg * 0.75, 2.75, 0.02), P(c + sg * 0.75, 2.45, 0.85), P(c + sg * 0.75, 2.35, 0.85), P(c + sg * 0.75, 2.65, 0.02)], [u[0] * sg, u[1] * sg, 0])
      for (const d of [-0.65, 0.65]) slabOn(timber, a, b, c + d - 0.04, c + d + 0.04, 2.0, 2.45, 0.8, 0)
    }
  }
  // the hoist beam near the top of the west-south-west face (Schiwago)
  if (detail) {
    const [a, b] = faceOf(4)
    slabOn(timber, a, b, FL * 0.3 - 0.1, FL * 0.3 + 0.1, EAVE - 1.6, EAVE - 1.4, 1.3, 0)
    // the strut under it: a board 0.12 thick (both faces, sloped underside), not a single face
    const { P, u, n } = along(a, b), sc = FL * 0.3
    const side = (d: number) => [P(sc + d, EAVE - 1.6, 0), P(sc + d, EAVE - 2.6, 0), P(sc + d, EAVE - 1.72, 1.0), P(sc + d, EAVE - 1.6, 1.0)] as V3[]
    const L0 = side(-0.06), L1 = side(0.06)
    face(timber, L0, [-u[0], -u[1], 0])
    face(timber, L1, [u[0], u[1], 0])
    face(timber, [L0[1], L1[1], L1[2], L0[2]], [n[0], n[1], -1])
    face(timber, [L0[2], L1[2], L1[3], L0[3]], [n[0], n[1], 0])
  }

  // ---------------------------------------------------------------- roof
  {
    const rings = ROOF.map(([a, z]) => ({ r: Array.from({ length: 8 }, (_, k) => corner(k, a)), z }))
    const ringE = rings[0].r
    for (let k = 0; k < 8; k++) {
      const j = (k + 1) % 8, mid = (k + 0.5) * Math.PI / 4
      const out: V3 = [Math.cos(mid), Math.sin(mid), 0]
      // soffit and fascia
      face(dark, [[...ringC[k], EAVE], [...ringC[j], EAVE], [...ringE[j], EAVE], [...ringE[k], EAVE]] as V3[], [0, 0, -1])
      face(dark, [[...ringE[k], EAVE], [...ringE[j], EAVE], [...ringE[j], rings[0].z], [...ringE[k], rings[0].z]] as V3[], out)
      for (let i = 0; i + 1 < rings.length; i++) {
        const A = rings[i], B = rings[i + 1]
        face(tile, [[...A.r[k], A.z], [...A.r[j], A.z], [...B.r[j], B.z], [...B.r[k], B.z]] as V3[], [out[0], out[1], 0.8])
      }
      const L = rings[rings.length - 1]
      face(tile, [[...L.r[k], L.z], [...L.r[j], L.z], [0, 0, APEX]], [out[0], out[1], 0.5])
    }
    if (detail) {
      // hip rolls from the eave corners to the apex
      for (let k = 0; k < 8; k++) {
        const pts: V3[] = [...rings.map(({ r, z }) => [...r[k], z] as V3), [0, 0, APEX]]
        for (let i = 0; i + 1 < pts.length; i++) roll(tile, pts[i], pts[i + 1], 0.08)
      }
    }
  }

  // ---------------------------------------------------------------- finial
  {
    // green copper cap
    const n = detail ? 12 : 8, r0 = 0.32
    for (let i = 0; i < n; i++) {
      const t0 = (i / n) * 2 * Math.PI, t1 = ((i + 1) / n) * 2 * Math.PI
      const q = (t: number, r: number, z: number): V3 => [r * Math.cos(t), r * Math.sin(t), z]
      face(copper, [q(t0, r0, APEX - 0.45), q(t1, r0, APEX - 0.45), q(t1, 0.07, APEX + 0.55), q(t0, 0.07, APEX + 0.55)], [Math.cos((t0 + t1) / 2), Math.sin((t0 + t1) / 2), 0.3])
    }
    bead(dark, 0, 0, APEX + 0.75, detail ? 0.2 : 0.24, detail ? 10 : 6)
    if (detail) {
      // rod, cross and the weathervane bird
      const rod = (x0: number, y0: number, z0: number, x1: number, y1: number, z1: number, w: number) => {
        const ring: XY[] = [[-w, -w], [w, -w], [w, w], [-w, w]]
        for (let i = 0; i < 4; i++) {
          const p = ring[i], q = ring[(i + 1) % 4]
          face(dark, [[x0 + p[0], y0 + p[1], z0], [x0 + q[0], y0 + q[1], z0], [x1 + q[0], y1 + q[1], z1], [x1 + p[0], y1 + p[1], z1]], [p[0] + q[0], p[1] + q[1], 0])
        }
      }
      rod(0, 0, APEX + 0.9, 0, 0, APEX + 2.2, 0.035)
      for (const [dx, dy] of [[1, 0], [0, 1]] as XY[]) {
        const L = 0.45
        const A: XY = [-L * dx - 0.02 * dy, -L * dy + 0.02 * dx], B: XY = [L * dx - 0.02 * dy, L * dy + 0.02 * dx]
        slabOn(dark, A, B, 0, 2 * L, APEX + 1.45, APEX + 1.5, 0.04, 0)
        // and its back, so the arm is a closed bar
        const { P: Q, n: m } = along(A, B)
        face(dark, [Q(0, APEX + 1.45, 0), Q(2 * L, APEX + 1.45, 0), Q(2 * L, APEX + 1.5, 0), Q(0, APEX + 1.5, 0)], [-m[0], -m[1], 0])
      }
      // the bird, a flat silhouette in the plane x = 0 (wings up, as in the photos)
      const bird: XY[][] = [
        [[-0.35, 0], [0.35, 0], [0.42, 0.12], [0.1, 0.12], [-0.3, 0.1]], // body and tail
        [[-0.05, 0.1], [0.12, 0.1], [0.02, 0.55], [-0.12, 0.5]], // wing
        [[0.3, 0.1], [0.42, 0.12], [0.48, 0.3], [0.38, 0.32]], // neck and head
      ]
      for (const poly of bird) {
        // fan triangles faced one by one (the outlines are not all convex), on both sides
        for (const x of [0.03, -0.03]) {
          const P3 = poly.map(([s, z]) => [x, s, APEX + 2.0 + z] as V3)
          for (let i = 1; i + 1 < P3.length; i++) face(dark, [P3[0], P3[i], P3[i + 1]], [Math.sign(x), 0, 0])
        }
        // the silhouette's edges
        for (let i = 0; i < poly.length; i++) {
          const [s0, z0] = poly[i], [s1, z1] = poly[(i + 1) % poly.length]
          const cs = poly.reduce((t, q) => t + q[0], 0) / poly.length, cz = poly.reduce((t, q) => t + q[1], 0) / poly.length
          face(dark, [[0.03, s0, APEX + 2 + z0], [0.03, s1, APEX + 2 + z1], [-0.03, s1, APEX + 2 + z1], [-0.03, s0, APEX + 2 + z0]], [0, (s0 + s1) / 2 - cs, (z0 + z1) / 2 - cz])
        }
      }
    } else {
      // a bold spike for the rod and vane
      const w = 0.06
      for (let i = 0; i < 4; i++) {
        const t0 = (i / 4) * 2 * Math.PI + Math.PI / 4, t1 = ((i + 1) / 4) * 2 * Math.PI + Math.PI / 4
        face(dark, [[w * Math.SQRT2 * Math.cos(t0), w * Math.SQRT2 * Math.sin(t0), APEX + 0.9], [w * Math.SQRT2 * Math.cos(t1), w * Math.SQRT2 * Math.sin(t1), APEX + 0.9], [0, 0, APEX + 2.3]], [Math.cos((t0 + t1) / 2), Math.sin((t0 + t1) / 2), 0.05])
      }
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

/** A rounded roll (hip tile) along a→b, on the roof surface. */
function roll(p: Part, a: V3, b: V3, d: number) {
  const ab: V3 = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], L = Math.hypot(...ab)
  const t: V3 = [ab[0] / L, ab[1] / L, ab[2] / L]
  let sx = -t[1], sy = t[0]; const sl = Math.hypot(sx, sy) || 1; sx /= sl; sy /= sl
  const up: V3 = [-t[2] * sy, t[2] * sx, t[0] * sy - t[1] * sx]
  const P = (q: V3, ks: number, ku: number): V3 => [q[0] + sx * ks * d + up[0] * ku * d, q[1] + sy * ks * d + up[1] * ku * d, q[2] + up[2] * ku * d - 0.02]
  const prof: [number, number][] = [[-1, -0.6], [-0.7, 0.9], [0, 1.3], [0.7, 0.9], [1, -0.6]]
  for (let k = 0; k + 1 < prof.length; k++) {
    const [s0, u0] = prof[k], [s1, u1] = prof[k + 1]
    face(p, [P(a, s0, u0), P(a, s1, u1), P(b, s1, u1), P(b, s0, u0)], [sx * (s0 + s1) / 2 + up[0], sy * (s0 + s1) / 2 + up[1], up[2]])
  }
}

await saveLods('rostock-lagebuschturm', 'Lagebuschturm', build(false), build(true), {
  frame: 'x toward compass 86, y toward compass 356, z up; metres; bearing 356; origin on the ground at the anchor',
  anchor: [54.086628, 12.142383],
  bearing: 356,
})
