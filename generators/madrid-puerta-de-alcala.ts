/**
 * Puerta de Alcalá, Plaza de la Independencia, Madrid: original procedural
 * geometry, CC0-1.0.
 * bun generators/madrid-puerta-de-alcala.ts
 *
 * Francesco Sabatini, 1778, for Carlos III; granite.
 * Identity, in order (with the photo that shows it):
 *  1. five openings in a row: three round arches in the middle, the
 *     central one the widest, and a square-headed gate at each end
 *     (sksachin 1086043219, square on; dalbera 4674377394);
 *  2. the deeper central block with its paired columns, and the raised
 *     attic over it: the inscription panel between pilasters, a cornice, the
 *     pediment and the royal arms with its figures on top (sksachin;
 *     roy.luck 6394592285);
 *  3. the free-standing Ionic columns before both faces, carrying a
 *     continuous entablature that breaks forward over them (sksachin;
 *     dalbera);
 *  4. the groups of sculpture standing on the wings' low attic
 *     (losmininos 818663515; dalbera).
 *
 * Frame: built turned to the gate, BEARING 350.39 (the long sides of OSM
 * way/174805987): +y along the gate to the north-north-west, +x across it
 * to the east-north-east (the face towards the Retiro), z up, metres.
 * Origin = the area centroid of way/174805987 (40.4199761, -3.6887251).
 *
 * Evidence
 * - OSM (ODbL): way/174805987 (building=triumphal_arch, 21.946 m, Q1140634)
 *   and its parts. In this frame: the cornice's outline, x -8.0..7.4 over
 *   the centre (y +-8.9) and x -5.1..5.6 over the wings, to y +-24.5; the
 *   openings (parts with min_height) way/323039763 (centre, y +-2.9),
 *   way/323039764 and way/323039771 (side arches, y +-9.6..13.3) and
 *   way/323039769, way/323039772 (end gates, y +-16.4..19.8, 6 m tall), all
 *   through x -3.1..3.9 in the wings; the columns (parts 2.5-12 m on
 *   pedestals to 2.5) way/1588428143, 145 (centre, x -6.3, y -3.9, -6.1),
 *   way/1588428159 (east, x 5.9), way/1588428146, 154, 156, 165 (wings,
 *   x -3.5, y -8.2, -14.9, -21.4, 21.4); the entablature parts to 13-14 m;
 *   the wings' attic way/1588428158 and way/1588428163 (14-15.5 m); the
 *   crown way/1588428140 (18-21.946 m, y +-7.1).
 * - Published: 1769-1778, Sabatini, granite and limestone sculpture
 *   (Q1140634; Wikipedia could not be reached from this session).
 * - Photos (Flickr via Openverse, all EVIDENCE):
 *   - "Puerta de Alcala - Madrid", sksachin, CC BY 2.0,
 *     https://www.flickr.com/photos/76149914@N00/1086043219 : square on;
 *     the elevation is measured from it, scaled to OSM's 5.8 m central arch;
 *   - "Puerta de Alcala (Madrid)", dalbera, CC BY 2.0,
 *     https://www.flickr.com/photos/72746018@N00/4674377394 : three-quarter;
 *     the columns' depth and the end bays;
 *   - "Puerta de Alcala Madrid apoyando juegos olimpicos 2012", losmininos,
 *     CC BY-SA 2.0, https://www.flickr.com/photos/72723202@N00/818663515 ;
 *   - "Puerta de Alcala, Madrid", MrT HK, CC BY 2.0,
 *     https://www.flickr.com/photos/52962176@N08/13798182275 ;
 *   - "Puerta de Alcala, Madrid", roy.luck, CC BY 2.0,
 *     https://www.flickr.com/photos/21550937@N03/6394594651 , /6394593817 ,
 *     /6394592285 : at night, floodlit;
 *   - "Puerta de Alcala - Madrid, Spain", TravelToSpain, CC BY 2.0,
 *     https://www.flickr.com/photos/152705217@N03/35775102922 : the stone's
 *     colour in sun.
 *   No look-only source, no commercial imagery, no 3D tiles, no lidar.
 *
 * Measured from the sksachin photo (13.75 px/m): the central arch springs
 * at 7.6 and crowns at 10.5 (a semicircle, r 2.9); the side arches 4.0 m
 * wide, springing at 7.4; the end gates 3.4 m wide, 5.8 m tall; the
 * capitals at 11.4-12; the entablature 12-13.4 and the cornice to 14; the
 * central attic to 18.2, its cornice to 18.9, the pediment's apex at 20.6,
 * the arms and figures to 21.9 (OSM). The wings' wall is 7 m deep
 * (x -3.1..3.9, from the openings' parts), the centre 11.4 m (x -5.9..5.5).
 * Colours from the daylight photos, pulled to the palette: the granite a
 * warm pale grey, the sculpture a lighter limestone.
 *
 * Left out of the low model (too fine at 200 px): the reliefs, keystones,
 * lion heads, the inscription's letters. The detail model adds the
 * keystones, the impost bands, the relief panels as framed tablets, the
 * columns' bases and Ionic volutes, and rounder shafts.
 *
 * Doubts: OSM maps only the southern half's columns and one on the east
 * face; the rest are mirrored, as the photos show the gate symmetrical. The
 * sculpture groups are posed masses, not portraits of the figures.
 *
 * Night: the whole gate is floodlit (roy.luck): `_FLOODLIGHT` on every
 * stone surface, less on faces looking up.
 */
import { Part, type V3 } from './mesh'
import { PALETTE, finish } from './palette'
import { saveLods, type Layer } from './madrid-torre-moeve'
import { arcPts, face, prismN, quadN, relief, triN, turned, type XY } from './barcelona-arc-de-triomf'

const BEARING = 350.39
// wall planes: the centre block and the wings
const CW = -5.9, CE = 5.5, CY = 7.1
const WW = -3.1, WE = 3.9, WY = 23.9
const ENT0 = 12, ENT1 = 13.4, CORN = 14

type Opening = { y: number; w: number; spring: number; arch: boolean }
const CENTRE: Opening = { y: 0, w: 5.8, spring: 7.6, arch: true }
const SIDE: Opening[] = [-1, 1].map((s) => ({ y: s * 11.4, w: 4.0, spring: 7.4, arch: true }))
const END: Opening[] = [-1, 1].map((s) => ({ y: s * 18.1, w: 3.4, spring: 5.8, arch: false }))

/** The profile of an opening in a face's own (s, z) coordinates, walked left to right over its top. */
function openingTop(o: Opening, s0: number, flip: boolean): XY[] {
  const c = flip ? s0 - o.y : s0 + o.y, r = o.w / 2
  if (!o.arch) return [[c - r, 0], [c - r, o.spring], [c + r, o.spring], [c + r, 0]]
  return [[c - r, 0], [c - r, o.spring], ...arcPts(c, o.spring, r, Math.PI, 0, 10).slice(1, -1), [c + r, o.spring], [c + r, 0]]
}

/** A wall face along y at x = xf, from y0 to y1, to height h, with openings cut up from the ground. */
function wallFace(p: Part, xf: number, y0: number, y1: number, h: number, ops: Opening[], outward: 1 | -1) {
  // wall coordinates: s runs along the face, left to right seen from outside
  const flip = outward < 0 // the west face is seen looking east: s runs with -y... handle both by mapping
  const a: XY = outward > 0 ? [xf, y0] : [xf, y1], b: XY = outward > 0 ? [xf, y1] : [xf, y0]
  // s along a->b; an opening at y sits at s = y - y0 (east) or y1 - y (west)
  const sOf = (y: number) => (outward > 0 ? y - y0 : y1 - y)
  const L = y1 - y0
  const sorted = ops.map((o) => ({ ...o, y: sOf(o.y) })).sort((m, n) => m.y - n.y)
  const ring: XY[] = [[0, 0]]
  for (const o of sorted) ring.push(...openingTop({ ...o, y: o.y }, 0, false))
  ring.push([L, 0], [L, h], [0, h])
  face(p, a, b, ring)
  void flip
}

/** The passage through an opening: its two sides and its soffit, from x0 to x1. */
function passage(p: Part, o: Opening, x0: number, x1: number) {
  const r = o.w / 2
  quadN(p, [x0, o.y - r, 0], [x1, o.y - r, 0], [x1, o.y - r, o.spring], [x0, o.y - r, o.spring], [0, 1, 0])
  quadN(p, [x1, o.y + r, 0], [x0, o.y + r, 0], [x0, o.y + r, o.spring], [x1, o.y + r, o.spring], [0, -1, 0])
  if (!o.arch) { quadN(p, [x0, o.y - r, o.spring], [x1, o.y - r, o.spring], [x1, o.y + r, o.spring], [x0, o.y + r, o.spring], [0, 0, -1]); return }
  const pts = arcPts(o.y, o.spring, r, 0, Math.PI, 10)
  for (let k = 0; k < pts.length - 1; k++) {
    const [y0, z0] = pts[k], [y1, z1] = pts[k + 1]
    const ym = (y0 + y1) / 2 - o.y, zm = (z0 + z1) / 2 - o.spring, l = Math.hypot(ym, zm)
    quadN(p, [x0, y0, z0], [x1, y0, z0], [x1, y1, z1], [x0, y1, z1], [0, -ym / l, -zm / l])
  }
}

/** A column on a pedestal at (x, y): pedestal, shaft, capital; rounder and with base and volutes in the detail model. */
function column(stone: Part, x: number, y: number, detail: boolean) {
  prismN(stone, [[x - 0.7, y - 0.7], [x + 0.7, y - 0.7], [x + 0.7, y + 0.7], [x - 0.7, y + 0.7]], 0, 2.5, stone)
  const seg = detail ? 12 : 8
  if (detail) turned(stone, x, y, [[0.62, 2.5], [0.62, 2.75], [0.5, 2.85]], seg)
  turned(stone, x, y, [[0.47, detail ? 2.85 : 2.5], [0.47, 7], [0.42, 11.4]], seg)
  prismN(stone, [[x - 0.6, y - 0.6], [x + 0.6, y - 0.6], [x + 0.6, y + 0.6], [x - 0.6, y + 0.6]], 11.4, 12, stone)
  if (detail) for (const s of [-1, 1]) {
    // the Ionic volutes, as two rolls on the capital's faces
    turned(stone, x, y + s * 0.55, [[0, 11.45], [0.28, 11.5], [0.28, 11.95], [0, 12]], 8)
  }
}

/** A posed sculpture group: a pedestal and two figures as bold masses. */
function group(sc: Part, x: number, y: number, z: number, along: 1 | -1) {
  prismN(sc, [[x - 0.9, y - 1.1], [x + 0.9, y - 1.1], [x + 0.9, y + 1.1], [x - 0.9, y + 1.1]], z, z + 0.7, sc)
  for (const s of [-1, 1]) {
    const yy = y + s * 0.45 * along
    prismN(sc, [[x - 0.4, yy - 0.35], [x + 0.4, yy - 0.35], [x + 0.4, yy + 0.35], [x - 0.4, yy + 0.35]], z + 0.7, z + 2.0 + (s > 0 ? 0.3 : 0), sc)
    turned(sc, x, yy, [[0, z + 2.0 + (s > 0 ? 0.3 : 0)], [0.3, z + 2.15 + (s > 0 ? 0.3 : 0)], [0.25, z + 2.55 + (s > 0 ? 0.3 : 0)], [0, z + 2.6 + (s > 0 ? 0.3 : 0)]], 6)
  }
}

function build(detail: boolean): Layer[] {
  const stone = new Part(), roof = new Part(), sc = new Part()

  // --- the centre block, its arch cut through it
  for (const [xf, out] of [[CW, -1], [CE, 1]] as [number, 1 | -1][]) wallFace(stone, xf, -CY, CY, ENT0, [CENTRE], out)
  passage(stone, CENTRE, CW, CE)
  for (const s of [-1, 1]) quadN(stone, [s > 0 ? CE : CW, s * CY, 0], [s > 0 ? CW : CE, s * CY, 0], [s > 0 ? CW : CE, s * CY, ENT0], [s > 0 ? CE : CW, s * CY, ENT0], [0, s, 0])

  // --- the wings, with a side arch and an end gate each
  for (const s of [-1, 1]) {
    const y0 = s > 0 ? CY : -WY, y1 = s > 0 ? WY : -CY
    const ops = [SIDE[s > 0 ? 1 : 0], END[s > 0 ? 1 : 0]]
    wallFace(stone, WW, y0, y1, ENT0, ops, -1)
    wallFace(stone, WE, y0, y1, ENT0, ops, 1)
    for (const o of ops) passage(stone, o, WW, WE)
    const ye = s * WY
    quadN(stone, [s > 0 ? WE : WW, ye, 0], [s > 0 ? WW : WE, ye, 0], [s > 0 ? WW : WE, ye, ENT0], [s > 0 ? WE : WW, ye, ENT0], [0, s, 0])
  }

  // --- columns, both faces, mirrored
  const cols: [number, number][] = []
  for (const s of [-1, 1]) {
    for (const y of [3.9, 6.1]) cols.push([-6.35, s * y], [5.95, s * y])
    for (const y of [8.2, 14.9, 21.4]) cols.push([-3.55, s * y], [4.35, s * y])
  }
  for (const [x, y] of cols) column(stone, x, y, detail)

  // --- entablature, breaking forward over the columns, and the cornice
  prismN(stone, [[-7.0, -CY - 0.2], [6.6, -CY - 0.2], [6.6, CY + 0.2], [-7.0, CY + 0.2]], ENT0, ENT1, null)
  for (const s of [-1, 1]) {
    const r: XY[] = s > 0 ? [[-4.2, CY], [5.0, CY], [5.0, WY + 0.3], [-4.2, WY + 0.3]] : [[-4.2, -WY - 0.3], [5.0, -WY - 0.3], [5.0, -CY], [-4.2, -CY]]
    prismN(stone, r, ENT0, ENT1, null)
    prismN(stone, s > 0 ? [[-5.1, CY], [5.6, CY], [5.6, 24.5], [-5.1, 24.5]] : [[-5.1, -24.5], [5.6, -24.5], [5.6, -CY], [-5.1, -CY]], ENT1, CORN, roof, stone)
  }
  prismN(stone, [[-8.0, -8.9], [7.4, -8.9], [7.4, 8.9], [-8.0, 8.9]], ENT1, CORN, roof, stone)

  // --- the wings' low attic, with the sculpture groups on it
  for (const s of [-1, 1]) {
    prismN(stone, s > 0 ? [[-2.5, CY], [3.1, CY], [3.1, 22.0], [-2.5, 22.0]] : [[-2.5, -22.0], [3.1, -22.0], [3.1, -CY], [-2.5, -CY]], CORN, 15.5, roof)
    for (const y of [11.4, 18.1]) group(sc, 0.3, s * y, 15.5, s as 1 | -1)
  }

  // --- the central attic: block with pilasters and the inscription panel,
  // its cornice, the pediment and the arms with figures
  const AX0 = -4.9, AX1 = 4.5, AY = 6.6
  prismN(stone, [[AX0, -AY], [AX1, -AY], [AX1, AY], [AX0, AY]], CORN, 18.2, null)
  for (const [xf, out] of [[AX0, -1], [AX1, 1]] as [number, number][]) {
    const a: XY = out > 0 ? [xf, -AY] : [xf, AY], b: XY = out > 0 ? [xf, AY] : [xf, -AY]
    // four pilasters
    for (const sy of [0.4, 2.6, 2 * AY - 3.6, 2 * AY - 1.4]) relief(stone, a, b, [[sy, CORN], [sy + 1.0, CORN], [sy + 1.0, 18.2], [sy, 18.2]], 0, 0.3)
    // the inscription panel, a lighter tablet
    relief(sc, a, b, [[AY - 2.3, 15.6], [AY + 2.3, 15.6], [AY + 2.3, 17.4], [AY - 2.3, 17.4]], 0, 0.12)
  }
  prismN(stone, [[AX0 - 0.5, -AY - 0.5], [AX1 + 0.5, -AY - 0.5], [AX1 + 0.5, AY + 0.5], [AX0 - 0.5, AY + 0.5]], 18.2, 18.9, roof, stone)
  // the pediment: a gable across the attic, its ridge running x, faces to +-x
  {
    const PY = AY + 0.2, apex = 20.6, z0 = 18.9
    for (const [xf, out] of [[AX0 - 0.2, -1], [AX1 + 0.2, 1]] as [number, number][]) {
      const tri: V3[] = [[xf, -PY, z0], [xf, PY, z0], [xf, 0, apex]]
      if (out > 0) triN(stone, tri[0], tri[1], tri[2], [1, 0, 0])
      else triN(stone, tri[1], tri[0], tri[2], [-1, 0, 0])
    }
    const l = Math.hypot(PY, apex - z0)
    quadN(roof, [AX0 - 0.2, -PY, z0], [AX1 + 0.2, -PY, z0], [AX1 + 0.2, 0, apex], [AX0 - 0.2, 0, apex], [0, -(apex - z0) / l, PY / l])
    quadN(roof, [AX1 + 0.2, PY, z0], [AX0 - 0.2, PY, z0], [AX0 - 0.2, 0, apex], [AX1 + 0.2, 0, apex], [0, (apex - z0) / l, PY / l])
  }
  // the royal arms on the apex, flanked by two figures
  prismN(sc, [[-1.0, -1.1], [0.6, -1.1], [0.6, 1.1], [-1.0, 1.1]], 20.2, 21.9, sc)
  for (const s of [-1, 1]) group(sc, -0.2, s * 2.7, 19.4, s as 1 | -1)

  // --- the detail model's finer stone: keystones, impost bands, relief tablets
  if (detail) {
    for (const [xf, out] of [[CW, -1], [CE, 1], [WW, -1], [WE, 1]] as [number, number][]) {
      const centre = Math.abs(xf) > 5
      const ops = centre ? [CENTRE] : [...SIDE, ...END]
      for (const o of ops) {
        const r = o.w / 2, zk = o.arch ? o.spring + r : o.spring
        const P = (y: number, z: number, d: number): V3 => [xf + out * d, y, z]
        // keystone
        const y = o.y, kz = zk - 0.2
        const pts: V3[] = [P(y - 0.35, kz, 0.2), P(y + 0.35, kz, 0.2), P(y + 0.5, kz + 1.0, 0.2), P(y - 0.5, kz + 1.0, 0.2)]
        if (out > 0) quadN(stone, pts[0], pts[1], pts[2], pts[3], [1, 0, 0]); else quadN(stone, pts[1], pts[0], pts[3], pts[2], [-1, 0, 0])
        // the impost band at the springing, either side
        if (o.arch) for (const sy of [-1, 1]) {
          const ya = o.y + sy * r, yb = o.y + sy * (r + 0.6)
          const q: V3[] = [P(Math.min(ya, yb), o.spring - 0.3, 0.12), P(Math.max(ya, yb), o.spring - 0.3, 0.12), P(Math.max(ya, yb), o.spring, 0.12), P(Math.min(ya, yb), o.spring, 0.12)]
          if (out > 0) quadN(stone, q[0], q[1], q[2], q[3], [1, 0, 0]); else quadN(stone, q[1], q[0], q[3], q[2], [-1, 0, 0])
        }
      }
      // relief tablets over the end gates and between the wing columns
      if (!centre) for (const s of [-1, 1]) {
        for (const yc of [18.1, 11.4]) {
          const yy = s * yc, zz0 = yc > 15 ? 7.0 : 10.0, zz1 = yc > 15 ? 9.4 : 11.2
          const q: V3[] = [[xf + out * 0.15, yy - 1.3, zz0], [xf + out * 0.15, yy + 1.3, zz0], [xf + out * 0.15, yy + 1.3, zz1], [xf + out * 0.15, yy - 1.3, zz1]]
          if (out > 0) quadN(sc, q[0], q[1], q[2], q[3], [1, 0, 0]); else quadN(sc, q[1], q[0], q[3], q[2], [-1, 0, 0])
        }
      }
    }
  }

  const lit = (_p: V3, n: V3) => (n[2] > 0.7 ? 0.35 : 1)
  return [
    { part: stone, material: { ...finish('alcala-granite', 0xdcd5c8), floodlight: lit } },
    { part: roof, material: { ...PALETTE.roof, floodlight: lit } },
    { part: sc, material: { ...finish('alcala-limestone', 0xeee8dc), floodlight: lit } },
  ]
}

if (import.meta.main) {
  await saveLods('madrid-puerta-de-alcala', 'Puerta de Alcalá', { anchor: [40.4199761, -3.6887251], bearing: BEARING, height: 21.946 }, build(false), build(true))
}
