/**
 * The Union Square stage, San Francisco: the performance stage on the north
 * side of the plaza, on the axis of the Dewey Monument: procedural,
 * CC0-1.0, no textures.
 * bun generators/sf-union-square-stage.ts
 *
 * Writes models/sf-union-square-stage.glb (low) and
 * models/sf-union-square-stage.detail.glb (detail: the roof as open slats
 * with sky between them, the radiating ribs under them, the lamps on the
 * columns and the downlights, the back wall's panel joints).
 *
 * Map frame: x east, y north, z up, metres, turned to BEARING 351.5 (the
 * Union Square street grid; model +y is compass 351.5, so the stage faces
 * model south, over the plaza, with Post Street behind it). Anchor: the
 * area centroid of way/616479965, lng -122.4075569, lat 37.7881268.
 * z = 0 is the plaza paving at the stage's south (front) edge, the lowest
 * ground under the outline (lidar 2.7 above the crop minimum; 3.0 at the
 * back).
 *
 * What makes it this stage, and how each is drawn
 * - A flat, thin roof the shape of a shallow bow tie in plan: about 14 m
 *   across, 8 m deep at its two wings, 6.5 m in the middle, its front
 *   (south) edge curving in towards the centre (OSM outline). A light
 *   steel fascia round an open louvre of light-grey steel slats running
 *   across, parallel to the front edge, with sky between them (ground
 *   photo). The low model closes the louvre into a light-grey roof with
 *   the slat lines drawn on it.
 * - Under it, tapered steel ribs that fan out from the back towards the
 *   front edge, carrying the slats (Dllu's photo shows the lit ribs
 *   radiating, ground photo the slats and the ribs' tapered undersides).
 * - Four slim round steel columns, two under each wing, with lamps at two
 *   thirds of their height (Dllu's night photo).
 * - The dark grey back box in the middle of the back edge, stage-high up
 *   to the roof (the backdrop and store; the OSM outline's notch).
 * - A low stage deck (0.3 m) under the roof; the steps and handrails in
 *   front, and the plaza's terraces, are not modelled.
 *
 * Evidence
 * - OSM (ODbL): way/616479965, amenity=theatre, theatre:type=amphi,
 *   building=roof, layer 1: the outline, 14.0 x 8.1 m, 77 m2.
 * - Lidar: USGS 3DEP USGS_LPC_CA_NoCAL_Wildfires_B5b_2018 (2018 flight),
 *   0.5 m grid: roof 8.0-8.3 above the crop minimum, flat (5.3-5.6 above
 *   z = 0, 5.5 used); ground under and around it 2.7 at the front, 2.8-3.0
 *   under the roof and behind it. The lidar roof sits about 1 m east of
 *   OSM here; the plan follows OSM.
 * - Photos (Wikimedia Commons, evidence):
 *   "Union Square, San Francisco December 2016.jpg", Dllu, CC BY-SA 4.0:
 *     from Macy's at night: the roof's slats and radiating ribs, the
 *     four columns and their lamps, the dark back box, the steps' handrails
 *     https://commons.wikimedia.org/wiki/File:Union_Square,_San_Francisco_December_2016.jpg
 *   "Union Square, San Francisco December 2016 ground level.jpg", Dllu,
 *     CC BY-SA 4.0: from the plaza: the open louvre of light steel slats,
 *     the tapered ribs, the columns, the
 *     back box's grey panels
 *     https://commons.wikimedia.org/wiki/File:Union_Square,_San_Francisco_December_2016_ground_level.jpg
 * - Measured: plan (OSM), roof height and ground levels (lidar).
 * - Estimated from the photos: roof 0.18 m thick plus a 0.25 m fascia;
 *   ribs 0.6 m deep at the back tapering to 0.15 at the front; columns
 *   0.36 m across at x = -5.3, -3.7, 3.6, 5.2, 0.6 m in front of the
 *   roof's middle line; lamps at 3.6 m; back box 3.5 x 1.5 m.
 * - Invented/simplified: the number of ribs (9 detail, 5 low); the column
 *   positions front-to-back (only seen from above); the deck's height.
 * - Look-only references: none.
 * - Doubts: the columns' depth position and whether there are more of them
 *   behind the back box; the slats' number and spacing (0.55 m in the
 *   detail model) are estimated, and they are drawn flat, not tilted.
 *
 * Night: the column lamps and the downlights glow (`window`); the map's
 * plaza lamps do the rest.
 */
import { Part, type V3, type MaterialSpec } from './mesh'
import { writeModel } from './london-buckingham-palace'
import { welded } from './berlin-kit'
import { mat } from './berlin-konzerthaus'
import { capPoly, wallsPoly, offsetPoly, type XY } from './dc-national-cathedral'

export const ID = 'sf-union-square-stage'
export const BEARING = 351.5

// Plan (OSM, model frame), from the south-west corner round by the north.
const PLAN: XY[] = [
  [-6.88, -4.16], [-5.39, 2.78], [-1.88, 3.4], [-1.81, 3.83], [1.68, 3.9], [1.74, 3.3],
  [5.31, 2.94], [7.01, -3.91], [4.52, -3.12], [2.29, -2.75], [0.0, -2.6], [-2.35, -2.82], [-4.62, -3.27],
]
const ZT = 5.5 // roof top (lidar)
const ZB = 5.32 // underside of the slats, top of the ribs
const ZD = 0.3 // stage deck
// The back box (the outline's notch).
const BX0 = -1.85, BX1 = 1.72, BY0 = 2.3, BY1 = 3.85
// Columns (photos), lamps at LZ.
const COLS: XY[] = [[-5.3, -0.6], [-3.7, -0.4], [3.6, -0.4], [5.2, -0.6]]
const LZ = 3.6

const rect = (x0: number, y0: number, x1: number, y1: number, z: number): V3[] => [[x0, y0, z], [x1, y0, z], [x1, y1, z], [x0, y1, z]]
function box(p: Part, x0: number, y0: number, z0: number, x1: number, y1: number, z1: number) {
  p.loft([rect(x0, y0, x1, y1, z0), rect(x0, y0, x1, y1, z1)])
  p.cap(rect(x0, y0, x1, y1, z1), true)
}
function cyl(p: Part, cx: number, cy: number, r: number, z0: number, z1: number, n = 10, top = true, bottom = false) {
  const ring = (z: number): V3[] => Array.from({ length: n }, (_, i) => [cx + r * Math.cos((2 * Math.PI * i) / n), cy + r * Math.sin((2 * Math.PI * i) / n), z] as V3)
  p.loft([ring(z0), ring(z1)])
  if (top) p.cap(ring(z1), true)
  if (bottom) p.cap(ring(z0), false)
}
/** A tapered beam under the roof from a (deep d0) to b (deep d1), width w. */
function rib(p: Part, a: XY, b: XY, d0: number, d1: number, w: number) {
  const dx = b[0] - a[0], dy = b[1] - a[1], l = Math.hypot(dx, dy)
  const nx = (-dy / l) * (w / 2), ny = (dx / l) * (w / 2)
  const A0: V3 = [a[0] - nx, a[1] - ny, ZB], A1: V3 = [a[0] + nx, a[1] + ny, ZB]
  const B0: V3 = [b[0] - nx, b[1] - ny, ZB], B1: V3 = [b[0] + nx, b[1] + ny, ZB]
  const a0: V3 = [A0[0], A0[1], ZB - d0], a1: V3 = [A1[0], A1[1], ZB - d0]
  const b0: V3 = [B0[0], B0[1], ZB - d1], b1: V3 = [B1[0], B1[1], ZB - d1]
  // Two sides, the underside and the tip; both windings on the sides so the
  // direction of a..b doesn't matter.
  for (const [q, r, s, t] of [[A0, B0, b0, a0], [B1, A1, a1, b1]] as V3[][]) { p.quad(q, r, s, t); p.quad(t, s, r, q) }
  p.quad(a0, b0, b1, a1); p.quad(a1, b1, b0, a0)
  p.quad(B0, B1, b1, b0); p.quad(b0, b1, B1, B0)
}
/** Point on the front edge (south) at parameter t in 0..1, west to east. */
function frontAt(t: number): XY {
  const edge: XY[] = [PLAN[0], PLAN[12], PLAN[11], PLAN[10], PLAN[9], PLAN[8], PLAN[7]]
  const seg: number[] = []
  let tot = 0
  for (let i = 0; i < edge.length - 1; i++) { const l = Math.hypot(edge[i + 1][0] - edge[i][0], edge[i + 1][1] - edge[i][1]); seg.push(l); tot += l }
  let s = t * tot
  for (let i = 0; i < seg.length; i++) {
    if (s <= seg[i] || i === seg.length - 1) { const u = Math.min(1, s / seg[i]); return [edge[i][0] + (edge[i + 1][0] - edge[i][0]) * u, edge[i][1] + (edge[i + 1][1] - edge[i][1]) * u] }
    s -= seg[i]
  }
  return edge[edge.length - 1]
}
/** Point on the back edge at parameter t, west to east (the notch skipped). */
function backAt(t: number): XY {
  const a = PLAN[1], b = PLAN[6]
  const x = a[0] + (b[0] - a[0]) * t
  // The back edge runs NW -> notch -> NE; take it as straight, inset 0.3.
  const y = x < -1.88 ? a[1] + ((3.4 - a[1]) * (x - a[0])) / (-1.88 - a[0]) : x > 1.74 ? 3.3 + ((b[1] - 3.3) * (x - 1.74)) / (b[0] - 1.74) : 3.3
  return [x, y - 0.3]
}

function build(hi: boolean) {
  const steel = new Part(), wall = new Part(), deck = new Part(), lit = new Part()

  // ===== Roof ================================================================
  const R: XY[] = [...PLAN].reverse() // counter-clockwise, as offsetPoly returns its rings
  if (hi) {
    // Open louvre: slats across the ribs, parallel to the front edge.
    const K = 10
    const at = (u: number, f: number): XY => { const b = backAt(u), a = frontAt(u); return [b[0] + (a[0] - b[0]) * f, b[1] + (a[1] - b[1]) * f] }
    for (let s = 0.03; s < 0.97; s += 0.55 / 7.0) {
      const w = 0.3 / 7.0
      for (let k = 0; k < K; k++) {
        const p0 = at(k / K, s), p1 = at((k + 1) / K, s), q0 = at(k / K, s + w), q1 = at((k + 1) / K, s + w)
        for (const z of [ZT, ZB]) {
          steel.quad([p0[0], p0[1], z], [p1[0], p1[1], z], [q1[0], q1[1], z], [q0[0], q0[1], z])
          steel.quad([q0[0], q0[1], z], [q1[0], q1[1], z], [p1[0], p1[1], z], [p0[0], p0[1], z])
        }
        for (const [a, b] of [[p0, p1], [q0, q1]]) {
          steel.quad([a[0], a[1], ZB], [b[0], b[1], ZB], [b[0], b[1], ZT], [a[0], a[1], ZT])
          steel.quad([a[0], a[1], ZT], [b[0], b[1], ZT], [b[0], b[1], ZB], [a[0], a[1], ZB])
        }
      }
    }
  } else {
    // Closed light roof with the slat lines drawn on it.
    capPoly(steel, R, ZT, true)
    capPoly(steel, R, ZB, false)
    const K = 10
    const at = (u: number, f: number): XY => { const b = backAt(u), a = frontAt(u); return [b[0] + (a[0] - b[0]) * f, b[1] + (a[1] - b[1]) * f] }
    for (let s = 0.12; s < 0.95; s += 0.12) {
      for (let k = 0; k < K; k++) {
        const p0 = at(k / K, s), p1 = at((k + 1) / K, s), q0 = at(k / K, s + 0.015), q1 = at((k + 1) / K, s + 0.015)
        wall.quad([p0[0], p0[1], ZT + 0.01], [p1[0], p1[1], ZT + 0.01], [q1[0], q1[1], ZT + 0.01], [q0[0], q0[1], ZT + 0.01])
        wall.quad([q0[0], q0[1], ZT + 0.01], [q1[0], q1[1], ZT + 0.01], [p1[0], p1[1], ZT + 0.01], [p0[0], p0[1], ZT + 0.01])
      }
    }
  }
  // Fascia: the roof's edge in steel, a little deeper than the panels, and a
  // 0.12 m steel band round the top.
  wallsPoly(steel, R, ZB - 0.07, ZT + 0.03)
  const rim = offsetPoly(R, -0.12)
  for (let i = 0; i < R.length; i++) {
    const j = (i + 1) % R.length
    steel.quad([R[i][0], R[i][1], ZT + 0.03], [R[j][0], R[j][1], ZT + 0.03], [rim[j][0], rim[j][1], ZT + 0.03], [rim[i][0], rim[i][1], ZT + 0.03])
  }

  // ===== Ribs fanning from the back to the front =============================
  const n = hi ? 9 : 5
  for (let k = 0; k < n; k++) {
    const t = k / (n - 1)
    const a = backAt(0.04 + 0.92 * t), b = frontAt(0.03 + 0.94 * t)
    // Pull the tip in a little from the fascia.
    const l = Math.hypot(b[0] - a[0], b[1] - a[1])
    const bb: XY = [b[0] - ((b[0] - a[0]) / l) * 0.2, b[1] - ((b[1] - a[1]) / l) * 0.2]
    rib(steel, a, bb, 0.6, 0.15, hi ? 0.2 : 0.28)
  }
  // The back beam the ribs spring from.
  {
    const a = backAt(0), b = backAt(1)
    rib(steel, a, [-1.9, a[1] + ((b[1] - a[1]) * (-1.9 - a[0])) / (b[0] - a[0])], 0.6, 0.6, 0.3)
    rib(steel, [1.75, a[1] + ((b[1] - a[1]) * (1.75 - a[0])) / (b[0] - a[0])], b, 0.6, 0.6, 0.3)
  }

  // ===== Columns, with their lamps ==========================================
  for (const [x, y] of COLS) {
    cyl(steel, x, y, 0.18, ZD, ZB - 0.5, hi ? 12 : 8, true)
    box(steel, x - 0.3, y - 0.3, ZB - 0.55, x + 0.3, y + 0.3, ZB) // the head under the roof
    cyl(lit, x, y, 0.26, LZ, LZ + 0.35, hi ? 12 : 8, true, true)
    if (hi) cyl(steel, x, y, 0.3, ZD, ZD + 0.12, 12, true) // base plate
  }

  // ===== Back box ============================================================
  box(wall, BX0, BY0, ZD, BX1, BY1, ZB)
  if (hi) {
    // Panel joints on its front face.
    for (let x = BX0 + 0.9; x < BX1 - 0.2; x += 0.9) wall.quad([x - 0.02, BY0 - 0.012, ZD + 0.1], [x + 0.02, BY0 - 0.012, ZD + 0.1], [x + 0.02, BY0 - 0.012, ZB - 0.1], [x - 0.02, BY0 - 0.012, ZB - 0.1])
    steel.quad([BX0, BY0 - 0.015, 2.6], [BX1, BY0 - 0.015, 2.6], [BX1, BY0 - 0.015, 2.66], [BX0, BY0 - 0.015, 2.66])
    // Downlights under the roof between the ribs.
    for (const [x, y] of [[-4.5, 0.6], [-2.2, 0.0], [0, -1.0], [2.2, 0.0], [4.5, 0.6], [-1, 1.4], [1, 1.4]] as XY[]) {
      lit.cap(Array.from({ length: 8 }, (_, i) => [x + 0.15 * Math.cos((-2 * Math.PI * i) / 8), y + 0.15 * Math.sin((-2 * Math.PI * i) / 8), ZB - 0.01] as V3), true)
    }
  }

  // ===== Deck ================================================================
  const dk = offsetPoly([...PLAN].reverse(), -0.25)
  capPoly(deck, dk, ZD, true)
  wallsPoly(deck, dk, 0, ZD)

  return [
    { part: welded(steel), material: mat('stage-steel', 0xc9cccd, 0.5) },
    { part: welded(wall), material: mat('stage-wall', 0x62686b) },
    { part: welded(deck), material: mat('path', 0xcfc9bd) },
    { part: welded(lit), material: mat('window', 0xf4f1ea, 0.6) },
  ] as Array<{ part: Part; material: MaterialSpec }>
}

if (import.meta.main) {
  const extras = { landmark: 'Union Square stage', bearing: BEARING, osm: ['way/616479965'] }
  writeModel('Union Square stage', ID, build(false), extras, 3000)
  writeModel('Union Square stage', ID, build(true), extras, 20000, `${ID}.detail`)
}
