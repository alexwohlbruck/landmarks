/**
 * Kuan Yin Temple, 170 North Vineyard Boulevard, Honolulu (Buddhist temple
 * of the Chinese community, beside Foster Botanical Garden) — original
 * procedural geometry, CC0-1.0, no textures.
 *   bun generators/hnl-kuan-yin-temple.ts
 * writes models/hnl-kuan-yin-temple.glb and .detail.glb.
 *
 * Frame: x across (+x = bearing 143.6), y along (+y = bearing 53.6, from
 * the Vineyard Boulevard front toward the garden); catalog bearing 53.6.
 * Anchor -157.8589587, 21.3164986: the centre of the upper roof as the
 * lidar shows it (OSM way/240877229 fits the lower roof within 1.5 m).
 *
 * Identity, in order: the double-eaved hipped roof in green glazed tile,
 * its corners swept up, the short main ridge with up-turned ends and the
 * flaming pearl on its middle; the yellow frieze and clerestory between
 * the two eaves; the red columns of the verandah under the lower eave,
 * with the green lintel over them and the cream fretwork railing; the
 * glass walls of the hall behind; the cream basement storey with green
 * fretwork vents and the front steps.
 *
 * Evidence
 * - OSM way/240877229 (building=church, place of worship, buddhist; no
 *   height).
 * - Lidar: USGS 3DEP / NOAA HI_NOAAMauiOahu_2_B20 (2020), 0.5 m grid.
 *   Ground NAVD88 4.5 m (z = 0). Measured: the lower roof 23.5 m by 21.5
 *   m, its eave about 4.8; the upper roof 16.5 m by 17 m, its eave 7.3 and
 *   the ridge about 10.8, running across the front; the pearl on the ridge
 *   to about 13; the front court on the Vineyard side.
 * - Colours sampled from sunlit photos, held bold so the roof reads at map
 *   scale: the green tile, the red columns, the yellow frieze, the cream
 *   walls.
 *
 * Photos (evidence):
 *  - Kuan Yin Temple, Honolulu (front).JPG, Wmpearl, CC0 (the verandah,
 *    the two eaves, the frieze, the basement)
 *    https://commons.wikimedia.org/wiki/File:Kuan_Yin_Temple,_Honolulu_(front).JPG
 *  - Roof ornaments, Kuan Yin Temple, Honolulu, Hawaii.JPG, Wmpearl, CC0
 *    (the green glazed tile and the ridge animals)
 *    https://commons.wikimedia.org/wiki/File:Roof_ornaments,_Kuan_Yin_Temple,_Honolulu,_Hawaii.JPG
 *  - Kuan Yin Temple, halemikale, CC BY 2.0 (Flickr 15025255549: the
 *    corner with its swept eaves from the gate)
 *    https://www.flickr.com/photos/9259461@N07/15025255549
 * No commercial imagery.
 *
 * Estimated: the column spacing and the hall's wall line; the storey
 * heights inside the measured eaves; the corner sweep; the ridge
 * ornaments' size; the front steps. The entrance gate on Vineyard
 * Boulevard is left out: no source places it.
 *
 * Low model: the basement, deck and railing, the red columns and green
 * lintel, the hall's glass walls, the clerestory with its yellow frieze,
 * both swept tile roofs, the ridge with its ends and the pearl.
 * Detail model adds: more columns' faces (octagonal), the railing's posts
 * and the red middle panels, the vents, the hip-ridge rolls, the ridge
 * animals.
 * Left out: the painted bracket band, lanterns, planting, the gate.
 */
import { Part, writeGlb, type V3 } from './mesh'
import { PALETTE, finish } from './palette'
import { cap, walls, type XY } from './chi-aon-center'
import { face, fbox, frame, faces, slab, P, N, type F } from './hnl-royal-hawaiian-hotel'

const ID = 'hnl-kuan-yin-temple'
const ANCHOR: [number, number] = [21.3164986, -157.8589587]
const BEARING = 53.6

type M = { tile: Part; red: Part; cream: Part; yellow: Part; win: Part; door: Part }
const mats = (): M => ({ tile: new Part(), red: new Part(), cream: new Part(), yellow: new Part(), win: new Part(), door: new Part() })

const rect = (hx: number, hy: number): XY[] => [[-hx, -hy], [hx, -hy], [hx, hy], [-hx, hy]]
const quad = (p: Part, f: F, s0: number, s1: number, o: number, z0: number, z1: number) =>
  face(p, [P(f, s0, o, z0), P(f, s1, o, z0), P(f, s1, o, z1), P(f, s0, o, z1)], N(f, 0, 1, 0))
function box(p: Part, x0: number, x1: number, y0: number, y1: number, z0: number, z1: number, top = true) {
  const r: XY[] = [[x0, y0], [x1, y0], [x1, y1], [x0, y1]]
  walls(p, r, z0, z1)
  if (top) cap(p, r, z1)
}
function prism(p: Part, cx: number, cy: number, r: number, z0: number, z1: number, n: number) {
  const ring: XY[] = Array.from({ length: n }, (_, i) => [cx + r * Math.cos((2 * Math.PI * (i + 0.5)) / n), cy + r * Math.sin((2 * Math.PI * (i + 0.5)) / n)] as XY)
  walls(p, ring, z0, z1)
}

// plan (lidar)
const COL = { hx: 10.6, hy: 9.6 } // the verandah column line
const HALL = { hx: 7.0, hy: 7.3 } // the hall and clerestory walls
const BASE = { hx: 10.2, hy: 9.2 }
const FLOOR = 1.9, LINTEL = 4.35, LOW_TOP = 5.95, CLER = 7.1

type Ring = { hx: number; hy: number; z: number; lift: number; out: number }
// points round a ring: per edge, fractions and how much of the corner lift
const FR = [0, 0.12, 0.3, 0.5, 0.7, 0.88], LF = [1, 0.38, 0.1, 0, 0.1, 0.38]
function ringPts(r: Ring): V3[] {
  const C: XY[] = [[-r.hx, -r.hy], [r.hx, -r.hy], [r.hx, r.hy], [-r.hx, r.hy]]
  const pts: V3[] = []
  for (let e = 0; e < 4; e++) {
    const a = C[e], b = C[(e + 1) % 4]
    FR.forEach((t, i) => {
      let x = a[0] + (b[0] - a[0]) * t, y = a[1] + (b[1] - a[1]) * t
      if (i === 0) { x += Math.sign(x) * r.out; y += Math.sign(y) * r.out }
      pts.push([x, y, r.z + r.lift * LF[i]])
    })
  }
  return pts
}
/** A swept hipped roof through rings, outermost first; returns the eave ring. */
function sweptRoof(p: Part, rings: Ring[]) {
  const R = rings.map(ringPts)
  for (let k = 0; k < R.length - 1; k++) {
    const A = R[k], B = R[k + 1], n = A.length
    for (let i = 0; i < n; i++) {
      const j = (i + 1) % n
      const mx = (A[i][0] + A[j][0]) / 2, my = (A[i][1] + A[j][1]) / 2
      face(p, [A[i], A[j], B[j], B[i]], [mx, my, 8])
    }
  }
  // the eave's edge, a thick tile lip
  const E = R[0], n = E.length
  for (let i = 0; i < n; i++) {
    const j = (i + 1) % n
    const mx = (E[i][0] + E[j][0]) / 2, my = (E[i][1] + E[j][1]) / 2
    face(p, [E[i], E[j], [E[j][0], E[j][1], E[j][2] - 0.3], [E[i][0], E[i][1], E[i][2] - 0.3]], [mx, my, 0])
  }
  return E
}
/** A flat soffit between the eave ring (dropped 0.3) and an inner rectangle, facing down. */
function soffit(p: Part, E: V3[], hx: number, hy: number, z: number) {
  const n = E.length, per = n / 4
  const C: XY[] = [[-hx, -hy], [hx, -hy], [hx, hy], [-hx, hy]]
  for (let e = 0; e < 4; e++) {
    const a = C[e], b = C[(e + 1) % 4]
    for (let i = 0; i < per; i++) {
      const k = e * per + i, k2 = (k + 1) % n
      const t0 = FR[i], t1 = i + 1 < per ? FR[i + 1] : 1
      const I0: V3 = [a[0] + (b[0] - a[0]) * t0, a[1] + (b[1] - a[1]) * t0, z]
      const I1: V3 = [a[0] + (b[0] - a[0]) * t1, a[1] + (b[1] - a[1]) * t1, z]
      face(p, [[E[k][0], E[k][1], E[k][2] - 0.3], [E[k2][0], E[k2][1], E[k2][2] - 0.3], I1, I0], [0, 0, -1])
    }
  }
}

function body(m: M, det: boolean) {
  // basement storey and vents
  walls(m.cream, rect(BASE.hx, BASE.hy), 0, FLOOR - 0.2)
  const B4 = faces(-BASE.hx, BASE.hx, -BASE.hy, BASE.hy)
  for (const k of ['S', 'E', 'N', 'W'] as const) {
    const { f, L } = B4[k]
    const n = Math.round(L / 4.2), pt = L / n
    for (let j = 0; j < n; j++) {
      const c = (j + 0.5) * pt
      if (k === 'S' && Math.abs(c - L / 2) < 2.6) continue
      quad(m.tile, f, c - pt / 2 + 0.5, c + pt / 2 - 0.5, 0.04, 0.55, 1.45)
    }
  }
  // the deck
  const dk = rect(COL.hx + 0.35, COL.hy + 0.35)
  walls(m.cream, dk, FLOOR - 0.25, FLOOR)
  cap(m.cream, dk, FLOOR)
  cap(m.cream, dk, FLOOR - 0.25, false)
  // front steps (Vineyard side, -y)
  for (let i = 0; i < 6; i++) box(m.cream, -2.2, 2.2, -COL.hy - 0.35 - 2.4 + i * 0.4, -COL.hy - 0.3, 0, (FLOOR / 6) * (i + 1))
  // columns, lintel, railing
  const C4 = faces(-COL.hx, COL.hx, -COL.hy, COL.hy)
  for (const k of ['S', 'E', 'N', 'W'] as const) {
    const { f, L } = C4[k]
    const bays = k === 'S' || k === 'N' ? 6 : 5, pt = L / bays
    for (let j = 0; j < bays; j++) {
      const s0 = j * pt, c = s0 + pt / 2
      if (det) {
        const p = P(f, s0, -0.25, 0)
        prism(m.red, p[0], p[1], 0.25, FLOOR, LINTEL, 8)
      } else fbox(m.red, f, s0 - 0.22, s0 + 0.22, -0.45, 0, FLOOR, LINTEL, 'b')
      // the railing (open at the steps)
      if (k === 'S' && Math.abs(c - L / 2) < 1) continue
      fbox(m.cream, f, s0 + 0.25, s0 + pt - 0.25, -0.3, -0.2, FLOOR, FLOOR + 1.0, 'b')
      if (det && k === 'S' && Math.abs(c - L / 2) < 2 * pt) quad(m.red, f, s0 + 0.35, s0 + pt - 0.35, -0.33, FLOOR + 0.15, FLOOR + 0.85)
    }
    fbox(m.tile, f, -0.2, L + 0.2, -0.55, 0.05, LINTEL, LINTEL + 0.5, '') // the green lintel
  }
  // the hall's walls: glass between red posts, cream corners
  walls(m.cream, rect(HALL.hx, HALL.hy), FLOOR, LOW_TOP)
  const H4 = faces(-HALL.hx, HALL.hx, -HALL.hy, HALL.hy)
  for (const k of ['S', 'E', 'N', 'W'] as const) {
    const { f, L } = H4[k]
    const bays = 4, pt = L / bays
    for (let j = 0; j < bays; j++) {
      const c = (j + 0.5) * pt
      quad(m.win, f, c - pt / 2 + 0.25, c + pt / 2 - 0.25, 0.05, FLOOR + 0.15, LINTEL)
      if (k === 'S' && (j === 1 || j === 2)) quad(m.door, f, c - 0.9, c + 0.9, 0.08, FLOOR + 0.15, FLOOR + 2.3) // the front doors
      fbox(m.red, f, j * pt - 0.2, j * pt + 0.2, 0, 0.2, FLOOR, LOW_TOP, 'bk')
    }
    // the clerestory: a strip of windows under the yellow frieze, red posts
    quad(m.win, f, 0.4, L - 0.4, 0.05, LOW_TOP + 0.1, LOW_TOP + 0.5)
    fbox(m.yellow, f, -0.04, L + 0.04, 0, 0.06, LOW_TOP + 0.55, CLER - 0.05, 'bk') // ends hidden in the corner posts
    for (let j = 0; j <= 4; j++) fbox(m.red, f, j * pt - 0.18, j * pt + 0.18, 0, 0.1, LOW_TOP, CLER, 'bk')
  }
  walls(m.cream, rect(HALL.hx, HALL.hy), LOW_TOP, CLER)
}

// the lower eave: from its edge (lidar 4.8) up to the hall wall
const LOW: Ring[] = [
  { hx: 11.8, hy: 10.8, z: 4.85, lift: 0.75, out: 0.35 },
  { hx: 9.4, hy: 8.9, z: 5.3, lift: 0.18, out: 0 },
  { hx: HALL.hx, hy: HALL.hy, z: LOW_TOP, lift: 0, out: 0 },
]
// the upper roof: eave 7.3, a short ridge across the front at 10.8
const UP: Ring[] = [
  { hx: 8.2, hy: 8.5, z: 7.25, lift: 0.85, out: 0.4 },
  { hx: 6.1, hy: 5.0, z: 8.15, lift: 0.22, out: 0 },
  { hx: 3.0, hy: 0.15, z: 10.75, lift: 0, out: 0 },
]

function roofs(m: M, det: boolean) {
  const lo = sweptRoof(m.tile, LOW)
  soffit(m.cream, lo, COL.hx + 0.3, COL.hy + 0.3, LINTEL + 0.5)
  // verandah ceiling, green beams
  const ceil = (hx0: number, hy0: number, hx1: number, hy1: number, z: number) => {
    const A = rect(hx0, hy0), B = rect(hx1, hy1)
    for (let i = 0; i < 4; i++) { const j = (i + 1) % 4; face(m.tile, [[A[i][0], A[i][1], z], [A[j][0], A[j][1], z], [B[j][0], B[j][1], z], [B[i][0], B[i][1], z]], [0, 0, -1]) }
  }
  ceil(COL.hx + 0.3, COL.hy + 0.3, HALL.hx, HALL.hy, LINTEL + 0.5)

  const up = sweptRoof(m.tile, UP)
  soffit(m.cream, up, HALL.hx, HALL.hy, CLER)
  // the main ridge, its swept-up ends and the pearl
  box(m.tile, -3.2, 3.2, -0.3, 0.3, 10.6, 11.2)
  for (const sx of [-1, 1]) {
    const f = frame([0, -0.28], [1, 0])
    const prof: XY[] = sx > 0 ? [[2.4, 11.2], [3.4, 11.2], [3.75, 12.15], [3.3, 12.0]] : [[-3.4, 11.2], [-2.4, 11.2], [-3.3, 12.0], [-3.75, 12.15]]
    slab(m.tile, f, prof, -0.56, 0)
  }
  box(m.yellow, -0.35, 0.35, -0.2, 0.2, 11.2, 11.7)
  {
    // the flaming pearl: a red bead on a yellow stem
    const c: V3 = [0, 0, 12.3], r = 0.55
    const V: V3[] = [[c[0] + r, c[1], c[2]], [c[0], c[1] + r, c[2]], [c[0] - r, c[1], c[2]], [c[0], c[1] - r, c[2]]]
    const T: V3 = [0, 0, c[2] + 0.75], B: V3 = [0, 0, 11.7]
    for (let i = 0; i < 4; i++) { const a = V[i], b = V[(i + 1) % 4]; face(m.red, [a, b, T], [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2, 0.6]); face(m.yellow, [a, B, b], [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2, -0.6]) }
  }
  if (det) {
    // hip-ridge rolls along both roofs' corners, and the little animals at their feet
    for (const rings of [LOW, UP]) {
      const R = rings.map(ringPts)
      for (let e = 0; e < 4; e++) {
        const path = R.map((r) => r[e * FR.length])
        for (let k = 0; k < path.length - 1; k++) {
          const a = path[k], b = path[k + 1]
          const d = Math.hypot(b[0] - a[0], b[1] - a[1]), nx = (-(b[1] - a[1]) / d) * 0.18, ny = ((b[0] - a[0]) / d) * 0.18
          const A: V3 = [a[0], a[1], a[2] + 0.2], B: V3 = [b[0], b[1], b[2] + 0.2]
          face(m.tile, [[A[0] + nx, A[1] + ny, A[2]], [A[0] - nx, A[1] - ny, A[2]], [B[0] - nx, B[1] - ny, B[2]], [B[0] + nx, B[1] + ny, B[2]]], [0, 0, 1])
          for (const sg of [1, -1]) face(m.tile, [[A[0] + sg * nx, A[1] + sg * ny, A[2] - 0.3], [A[0] + sg * nx, A[1] + sg * ny, A[2]], [B[0] + sg * nx, B[1] + sg * ny, B[2]], [B[0] + sg * nx, B[1] + sg * ny, B[2] - 0.3]], [sg * nx, sg * ny, 0])
        }
        const a = path[0], b = path[1]
        for (let q = 1; q <= 3; q++) {
          const t = q * 0.13, x = a[0] + (b[0] - a[0]) * t, y = a[1] + (b[1] - a[1]) * t, z = a[2] + (b[2] - a[2]) * t + 0.2
          box(m.tile, x - 0.12, x + 0.12, y - 0.12, y + 0.12, z, z + 0.45)
        }
      }
    }
  }
}

function build(det: boolean): M {
  const m = mats()
  body(m, det)
  roofs(m, det)
  return m
}

function write(m: M, det: boolean) {
  const parts = [
    { part: m.tile, material: finish('kuan-yin-green-tile', 0x2f9670) },
    { part: m.red, material: finish('kuan-yin-red', 0xc22a3e) },
    { part: m.cream, material: finish('kuan-yin-cream', 0xeee4c6) },
    { part: m.yellow, material: finish('kuan-yin-yellow', 0xeac22c) },
    { part: m.win, material: PALETTE.window },
    { part: m.door, material: PALETTE.entrance },
  ].filter((x) => x.part.triangles > 0)
  const triangles = parts.reduce((s, x) => s + x.part.triangles, 0)
  const glb = writeGlb('Kuan Yin Temple', parts, { license: 'CC0-1.0', frame: 'Y up, -Z north, +X east; metres; ground anchor', anchor: ANCHOR, bearing: BEARING, height: 13 })
  const [maxT, maxB] = det ? [40000, 1_500_000] : [5000, 250_000]
  console.log(parts.map((x) => `${x.material.name}:${x.part.triangles}`).join(' '))
  if (triangles > maxT || glb.length > maxB) throw new Error(`${ID}${det ? ' detail' : ''}: budget exceeded: ${triangles} triangles / ${glb.length} bytes`)
  const out = new URL(`../models/${ID}${det ? '.detail' : ''}.glb`, import.meta.url).pathname
  Bun.write(out, glb)
  console.log(`${out}: ${triangles} triangles, ${glb.length} bytes`)
}
if (import.meta.main) for (const det of [false, true]) write(build(det), det)
