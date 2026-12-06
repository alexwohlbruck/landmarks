/**
 * Capitol Modern, the Hawaiʻi State Art Museum, in the No. 1 Capitol
 * District Building, 250 South Hotel Street, Honolulu (1928, Lincoln
 * Rogers, as the Army and Navy YMCA; Spanish Mission Revival) — original
 * procedural geometry, CC0-1.0, no textures.
 * bun generators/hnl-capitol-modern.ts   (writes the low and the detail GLB)
 *
 * Map frame: x east, y north, z up, metres; origin on the ground at the
 * anchor. Built turned to the building's own axes: catalog bearing 54.7
 * (the outline's walls run at 54.7 / 144.7 degrees). Model -y is the
 * south-west front over the lawn towards Hotel Street, +y the courtyard's
 * open end towards Beretania Street, +x Richards Street (south-east).
 * Anchor = area centroid of OSM way/152436931: -157.8582566, 21.3088618.
 *
 * Identity, in order: the five-storey cream stucco block, a U round a
 * courtyard open to the north-east, under low red tile roofs with deep
 * eaves; on the front, the two-storey arcade of seven round arches with
 * balustrades over the triple entrance doors and their ornate pilasters
 * and cartouche, between two round two-storey bays with arched openings
 * above and barred windows below; the top storey's windows set back
 * between piers under the eaves; the rows of plain windows on every wing;
 * the lower annex along the Richards Street side; the small stair tower
 * rising over the roofs at the courtyard's inner corner.
 *
 * Evidence
 * - OSM way/152436931 (Capitol Modern, building=yes, 5 levels, height 24,
 *   roof:shape gabled): the U, 55.7 m across the front, 74 m deep, the
 *   courtyard 19 x 61 m open at its north-east end, and a 4 x 28 m
 *   projection on the Richards Street side. No building:part or other
 *   building lies inside it (OSM API map query).
 * - Lidar: HI_NOAAMauiOahu_2_B20 (NOAA, flown 2020), 0.5 m grid, in the
 *   model frame (about 2.5 m off OSM, which is followed). Above the ground
 *   (6.8 m abs.): eaves 19.1, ridges 20.6-21.0 along the middle of each
 *   wing; the Richards Street annex flat at 9.7; the front arcade and
 *   round bays 9.4, standing about 3 m in front of the outline's front
 *   wall; a small tower to 24.6 at the courtyard's inner south-east corner
 *   (the OSM height); low structures in the courtyard (4.6 and 8.5 m),
 *   outside the outline and not modelled.
 * - USGS NAIP: red tile roofs over all three ranges of the U, ridged
 *   along their middles; the Richards Street annex's flat roof pale.
 * - Front proportions from Wmpearl's frontal photo, scaled by the 55.7 m
 *   front and the lidar heights: arches about 3.4 m apart, the round bays
 *   about 10 m across at x +-17 from the middle, the arcade's upper floor
 *   at 4.6 and its parapet at 10; window rows at 10.8, 13.6 and, set back
 *   between piers, 16.4.
 * - Colours from the photos: cream stucco #ece5d3, white trim #f6f2e8,
 *   red tile #b4553a, the arcade's shaded loggia #6f6c66.
 *
 * Photos (all evidence):
 *  - Wmpearl, "No. 1 Capitol District Building, Honolulu, HI.JPG", CC0
 *    https://commons.wikimedia.org/wiki/File:No._1_Capitol_District_Building,_Honolulu,_HI.JPG
 *  - James W. Rosenthal, HABS HI-529-1 (perspective of the south-west
 *    elevation) and HI-529-2 (main entrance), public domain
 *  - PeterWebb, "The Hawaii State Art Museum", Flickr 2147084396, CC BY 2.0
 *
 * Doubts: no open photo shows the courtyard, the Richards Street side or
 * the rear ends of the wings, so their windows are a regular rhythm; the
 * round bays' size and the arcade's depth are estimated; the roofs are
 * drawn as low hips over each wing, the ridge heights from lidar.
 */
import { Part, writeGlb, type V3 } from './mesh'
import { PALETTE, finish } from './palette'
import { cap, onWall, walls, type XY } from './chi-aon-center'

const ID = 'hnl-capitol-modern'
const ANCHOR: [number, number] = [21.3088618, -157.8582566]
const BEARING = 54.7

type Mat = { wall: Part; trim: Part; roof: Part; win: Part; shade: Part }

function face(p: Part, pts: V3[], n: V3) {
  let gx = 0, gy = 0, gz = 0
  for (let i = 0; i < pts.length; i++) {
    const a = pts[i], b = pts[(i + 1) % pts.length]
    gx += (a[1] - b[1]) * (a[2] + b[2]); gy += (a[2] - b[2]) * (a[0] + b[0]); gz += (a[0] - b[0]) * (a[1] + b[1])
  }
  const q = gx * n[0] + gy * n[1] + gz * n[2] >= 0 ? pts : [...pts].reverse()
  for (let i = 1; i < q.length - 1; i++) p.tri(q[0], q[i], q[i + 1])
}
const rect = (x0: number, y0: number, x1: number, y1: number): XY[] => [[x0, y0], [x1, y0], [x1, y1], [x0, y1]]

function box(p: Part, x0: number, y0: number, z0: number, x1: number, y1: number, z1: number, skip = 'b') {
  const c = rect(x0, y0, x1, y1)
  for (let i = 0; i < 4; i++) {
    if (skip.includes('senw'[i])) continue
    const a = c[i], b = c[(i + 1) % 4]
    face(p, [[a[0], a[1], z0], [b[0], b[1], z0], [b[0], b[1], z1], [a[0], a[1], z1]], [b[1] - a[1], a[0] - b[0], 0])
  }
  if (!skip.includes('t')) face(p, c.map(([x, y]) => [x, y, z1] as V3), [0, 0, 1])
  if (!skip.includes('b')) face(p, c.map(([x, y]) => [x, y, z0] as V3), [0, 0, -1])
}
function pane(p: Part, a: XY, b: XY, s0: number, s1: number, z0: number, z1: number, out = 0.04) {
  const { P, n } = onWall(a, b)
  face(p, [P(s0, z0, out), P(s1, z0, out), P(s1, z1, out), P(s0, z1, out)], [n[0], n[1], 0])
}
function arch(p: Part, a: XY, b: XY, s: number, wd: number, z0: number, zs: number, out = 0.04, seg = 8) {
  const { P, n } = onWall(a, b)
  const pts: V3[] = [P(s - wd / 2, z0, out), P(s + wd / 2, z0, out)]
  for (let i = 0; i <= seg; i++) { const t = (Math.PI * i) / seg; pts.push(P(s + (wd / 2) * Math.cos(t), zs + (wd / 2) * Math.sin(t), out)) }
  face(p, pts, [n[0], n[1], 0])
}
function roof(m: Mat, x0: number, y0: number, x1: number, y1: number, ze: number, zt: number, ix: number, iy: number, oh = 0.9) {
  const E = rect(x0 - oh, y0 - oh, x1 + oh, y1 + oh)
  const T = rect(x0 + ix, y0 + iy, x1 - ix, y1 - iy)
  const out: XY[] = [[0, -1], [1, 0], [0, 1], [-1, 0]]
  for (let i = 0; i < 4; i++) {
    const j = (i + 1) % 4
    const pts: V3[] = [[E[i][0], E[i][1], ze], [E[j][0], E[j][1], ze], [T[j][0], T[j][1], zt], [T[i][0], T[i][1], zt]]
    const q = pts.filter((v, k) => { const w = pts[(k + 1) % 4]; return Math.hypot(v[0] - w[0], v[1] - w[1], v[2] - w[2]) > 1e-6 })
    face(m.roof, q, [out[i][0], out[i][1], 1])
  }
  if (ix * 2 < x1 - x0 - 1e-6 && iy * 2 < y1 - y0 - 1e-6) cap(m.roof, T, zt)
  cap(m.trim, E, ze - 0.01, false)
  walls(m.trim, E, ze - 0.3, ze)
}

// ---- heights above the ground ----
const EAVE = 19.3, RIDGE = 20.8
const ARC = 10.0 // the arcade's and round bays' parapet
const LOG = 4.6 // the arcade's upper (loggia) floor
const ANNEX = 9.7
const TOWER = 24.5
const ROWS: [number, number][] = [[1.6, 3.6], [5.4, 7.4], [10.8, 12.4], [13.6, 15.2]]
const ATTIC: [number, number] = [16.4, 18.3]

// ---- plan: the OSM ring in the model frame, the Richards Street projection taken out ----
const RING: XY[] = [
  [-25.38, 38.59], [-25.45, -33.72], [30.31, -33.39], [30.32, -22.05], [23.13, -22.1], [23.15, 4.2], [23.58, 32.38],
  [23.58, 39.96], [10.9, 39.89], [10.84, -21.96], [-8.21, -22.07], [-8.16, 38.69],
]
const ANX = rect(23.36, 4.2, 27.48, 32.4) // the lower annex on the Richards Street side
const FY = -33.6 // the front wall
const FC = (-25.45 + 30.31) / 2 // the middle of the front
const AH = 12.0, AD = 3.0 // the arcade's half-width and depth
const BX = 17.0, BR = 5.0 // the round bays: offset from the middle, radius

function body(m: Mat, det: boolean) {
  walls(m.wall, RING, 0, EAVE)
  // the top storey's piers and set-back windows; the cornice under them
  for (let i = 0; i < RING.length; i++) {
    const a = RING[i], b = RING[(i + 1) % RING.length]
    const L = Math.hypot(b[0] - a[0], b[1] - a[1])
    if (L < 4) continue
    const k = Math.max(1, Math.round((L - 2) / 3.6)), sp = (L - 2) / k
    const front = Math.abs(a[1] - FY) < 0.5 && Math.abs(b[1] - FY) < 0.5
    for (let q = 0; q < k; q++) {
      const s = 1 + sp * (q + 0.5)
      const sx = a[0] + onWall(a, b).u[0] * s
      const hidden = front && Math.abs(sx - FC) < BX + BR + 0.3
      for (const [z0, z1] of ROWS) {
        if (hidden && z1 < ARC + 0.5) continue
        pane(m.win, a, b, s - 0.65, s + 0.65, z0, z1)
        if (det) pane(m.trim, a, b, s - 0.8, s + 0.8, z0 - 0.2, z0, 0.08)
      }
      pane(m.shade, a, b, s - 1.2, s + 1.2, ATTIC[0], ATTIC[1])
      if (det) pane(m.win, a, b, s - 0.65, s + 0.65, ATTIC[0] + 0.2, ATTIC[1] - 0.2, 0.1)
    }
    const { P, n } = onWall(a, b)
    face(m.trim, [P(0, ATTIC[0] - 0.5, 0.2), P(L, ATTIC[0] - 0.5, 0.2), P(L, ATTIC[0] - 0.15, 0.2), P(0, ATTIC[0] - 0.15, 0.2)], [n[0], n[1], 0])
    if (det) face(m.trim, [P(0, ATTIC[0] - 0.5, 0), P(L, ATTIC[0] - 0.5, 0), P(L, ATTIC[0] - 0.5, 0.2), P(0, ATTIC[0] - 0.5, 0.2)], [0, 0, -1])
  }
  // the low red tile roofs: the front range and the two wings
  roof(m, -25.45, FY, 30.31, -22.05, EAVE, RIDGE, 5.8, 5.8)
  roof(m, -25.4, -28, -8.2, 38.65, EAVE, RIDGE + 0.2, 8.6, 8.6)
  roof(m, 10.85, -28, 23.5, 39.95, EAVE, RIDGE, 6.3, 6.3)
  // the stair tower at the courtyard's inner corner
  const tx = 12.6, ty = -20.2
  box(m.wall, tx - 2, ty - 2, EAVE, tx + 2, ty + 2, TOWER - 0.8, 'b')
  roof(m, tx - 2, ty - 2, tx + 2, ty + 2, TOWER - 0.8, TOWER, 2, 2, 0.4)
  // the lower annex on the Richards Street side
  walls(m.wall, ANX, 0, ANNEX)
  cap(m.trim, ANX, ANNEX)
  for (const [a, b] of [[ANX[1], ANX[2]]] as [XY, XY][]) {
    const L = onWall(a, b).L, k = Math.round(L / 3.5)
    for (let q = 0; q < k; q++) { const s = (L * (q + 0.5)) / k; pane(m.win, a, b, s - 0.6, s + 0.6, 1.6, 3.6); pane(m.win, a, b, s - 0.6, s + 0.6, 5.4, 7.4) }
  }
}

function arcade(m: Mat, det: boolean) {
  const x0 = FC - AH, x1 = FC + AH, y0 = FY - AD
  box(m.wall, x0, y0, 0, x1, FY, ARC, 'bnt')
  box(m.trim, x0 - 0.15, y0 - 0.15, ARC - 0.5, x1 + 0.15, FY, ARC, 'bn') // the parapet's coping band
  const fa: XY = [x0, y0], fb: XY = [x1, y0]
  // seven arches over the loggia, with their balustrade
  for (let i = 0; i < 7; i++) {
    const s = ((i + 0.5) * 2 * AH) / 7
    arch(m.shade, fa, fb, s, 2.6, LOG, LOG + 2.6, 0.04, det ? 10 : 6)
    if (det) arch(m.win, fa, fb, s, 1.8, LOG + 1.0, LOG + 2.6, 0.1, 8)
  }
  pane(m.trim, fa, fb, 0.4, 2 * AH - 0.4, LOG, LOG + 1.05, 0.12)
  // the triple entrance with its pilasters and the cartouche over it
  for (const d of [-2.6, 0, 2.6]) pane(m.shade, fa, fb, AH + d - 0.85, AH + d + 0.85, 0.3, 3.2)
  for (const d of [-3.9, -1.3, 1.3, 3.9]) {
    const c = FC + d
    if (det) box(m.trim, c - 0.35, y0 - 0.3, 0.3, c + 0.35, y0, LOG - 0.2)
    else pane(m.trim, fa, fb, AH + d - 0.35, AH + d + 0.35, 0.3, LOG - 0.2, 0.08)
  }
  pane(m.trim, fa, fb, AH - 1.0, AH + 1.0, ARC - 0.5, ARC + 1.3, 0.1) // the cartouche
  if (det) for (let i = 1; i < 7; i++) pane(m.trim, fa, fb, (i * 2 * AH) / 7 - 0.2, (i * 2 * AH) / 7 + 0.2, LOG + 1.05, LOG + 1.9, 0.14) // urns on the balustrade
  // the windows either side of the entrance
  for (const d of [-8.4, -6.0, 6.0, 8.4]) pane(m.win, fa, fb, AH + d - 0.6, AH + d + 0.6, 1.0, 3.0)
  // the steps
  // the entrance terrace and its step (the map's terrain rises a little towards the lawn)
  box(m.trim, FC - 6, y0 - 1.4, 0, FC + 6, y0, 0.65, 'bn')
  box(m.trim, FC - 6, y0 - 2.4, 0, FC + 6, y0 - 1.4, 0.4, 'bn')
  // the round bays
  const seg = det ? 16 : 8
  for (const sx of [-1, 1]) {
    const cx = FC + sx * BX, cy = FY - 1.0
    const ring: XY[] = [[cx + BR, FY]]
    for (let i = 0; i <= seg; i++) { const t = (Math.PI * i) / seg; ring.push([cx + BR * Math.cos(t), cy - BR * Math.sin(t)]) }
    ring.push([cx - BR, FY])
    const R = ring.reverse() // counter-clockwise
    walls(m.wall, R, 0, ARC)
    cap(m.trim, R, ARC)
    // three great arched openings above and barred windows below, on flat
    // panels standing just off the curve
    for (const deg of [32, 90, 148]) {
      const t = (deg * Math.PI) / 180, r = BR + 0.08
      const c: XY = [cx + r * Math.cos(t), cy - r * Math.sin(t)], u: XY = [Math.sin(t), Math.cos(t)]
      const a: XY = [c[0] - u[0] * 1.5, c[1] - u[1] * 1.5], b: XY = [c[0] + u[0] * 1.5, c[1] + u[1] * 1.5]
      arch(m.shade, a, b, 1.5, 2.5, LOG, LOG + 2.5, 0, det ? 10 : 6)
      pane(m.win, a, b, 0.9, 2.1, 1.2, 3.2, 0)
      if (det) pane(m.trim, a, b, 0.3, 2.7, LOG, LOG + 1.0, 0.07)
    }
    for (let i = 0; i < R.length - 1; i++) {
      const a = R[i], b = R[i + 1]
      const L = Math.hypot(b[0] - a[0], b[1] - a[1])
      if (L < 0.8 || (Math.abs(a[1] - FY) < 0.01 && Math.abs(b[1] - FY) < 0.01)) continue
      if (det) {
        const { P, n } = onWall(a, b)
        face(m.trim, [P(0, LOG, 0.1), P(L, LOG, 0.1), P(L, LOG + 1.0, 0.1), P(0, LOG + 1.0, 0.1)], [n[0], n[1], 0])
        face(m.trim, [P(0, ARC - 0.5, 0.15), P(L, ARC - 0.5, 0.15), P(L, ARC, 0.15), P(0, ARC, 0.15)], [n[0], n[1], 0])
      }
    }
  }
}

function build(det: boolean): Mat {
  const m: Mat = { wall: new Part(), trim: new Part(), roof: new Part(), win: new Part(), shade: new Part() }
  body(m, det)
  arcade(m, det)
  return m
}

// floodlit on the front lawn side at night
const flood = (p: V3, n: V3) => (n[2] > 0.8 ? 0.05 : p[1] < -30 ? 0.8 : 0.25)
function save(det: boolean) {
  const m = build(det)
  const parts = [
    { part: m.wall, material: { ...finish('capitol-modern-stucco', 0xece5d3), floodlight: flood } },
    { part: m.trim, material: { ...finish('capitol-modern-trim', 0xf6f2e8), floodlight: flood } },
    { part: m.roof, material: finish('capitol-modern-tile', 0xb4553a) },
    { part: m.win, material: PALETTE.window },
    { part: m.shade, material: finish('capitol-modern-loggia', 0x6f6c66) },
  ].filter((x) => x.part.triangles > 0)
  const triangles = parts.reduce((s, x) => s + x.part.triangles, 0)
  console.log(parts.map((x) => `${x.material.name}:${x.part.triangles}`).join(' '))
  const glb = writeGlb('Capitol Modern', parts, {
    license: 'CC0-1.0', frame: 'Y up, -Z north, +X east; metres; ground anchor', anchor: ANCHOR, bearing: BEARING, height: TOWER,
  })
  const [maxT, maxB] = det ? [40000, 1_500_000] : [5000, 250_000]
  if (triangles > maxT || glb.length > maxB) throw new Error(`${ID}${det ? ' detail' : ''}: budget exceeded: ${triangles} triangles / ${glb.length} bytes`)
  const out = new URL(`../models/${ID}${det ? '.detail' : ''}.glb`, import.meta.url).pathname
  Bun.write(out, glb)
  console.log(`${out}: ${triangles} triangles, ${glb.length} bytes`)
}
if (import.meta.main) { save(false); save(true) }
