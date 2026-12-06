/**
 * King David Kalākaua Building (the former US Post Office, Custom House and
 * Court House), 335 Merchant Street, downtown Honolulu (1918-22, York and
 * Sawyer; extended 1929-31) — original procedural geometry, CC0-1.0, no
 * textures.
 *   bun generators/hnl-king-david-kalakaua-building.ts
 * writes models/hnl-king-david-kalakaua-building.glb and .detail.glb.
 *
 * Frame: x across (+x = bearing 145.5), y along (+y = bearing 55.5, the
 * Merchant Street front); catalog bearing 55.5. Anchor -157.8607393,
 * 21.3060878: the centroid of the OSM outer ring (relation/11256260, way
 * 171281348) moved 3 m east and 2 m south onto the lidar (the courtyard,
 * way 821222148, fits the lidar best there, as the OSM outlines around
 * Bishop Street do).
 *
 * Identity, in order: a cream Spanish Colonial Revival block round two
 * courts under red tile hipped roofs with wide eaves; on Merchant Street
 * the forecourt is closed by a one-storey screen arcade of slender columns
 * and round arches under a plain attic carrying the lettering "UNITED
 * STATES POST OFFICE CUSTOM HOUSE AND COURT HOUSE"; three-storey wings
 * either side end in pavilions on the street; the tall two-storey cross
 * wing behind the forecourt has a ground loggia and big arched windows; a
 * pale pink tower block with a little lantern rises over the west wing,
 * and a second taller block over the east wing; the 1929-31 extension to
 * the north-west is a three-storey wing and a one-storey hall.
 *
 * Evidence
 * - OSM relation/11256260 (multipolygon: outer way/171281348, inner court
 *   way/821222148; 3 levels, height 22; no parts).
 * - Lidar: USGS 3DEP / NOAA HI_NOAAMauiOahu_2_B20 (2020), 1 m grid. Base
 *   NAVD88 1.3 m (z = 0). Measured: the three-storey wings' eaves about 16,
 *   ridges 18-19; the cross wing 20 to its ridge at 23; the two tower
 *   blocks 27-28, the lantern on the west one to 33; the screen arcade
 *   about 9; the court-side wing on the east 14-15; the north-west wing
 *   17-20 and its hall 10 (with rows of roof lights); a low part at 7.
 * - Colours sampled from sunlit photos and pulled to the palette: cream
 *   walls, the pale pink of the tower, red tile.
 *
 * Photos (evidence):
 *  - King Kalakaua Building.jpg, Coolcaesar, CC BY 4.0 (the Merchant
 *    Street front: both pavilions, the screen arcade, the tower)
 *    https://commons.wikimedia.org/wiki/File:King_Kalakaua_Building.jpg
 *  - United States Post Office Custom House and Court House - Honolulu
 *    Hawaii, Tony Webster, CC BY 2.0 (the screen arcade and the court)
 *    https://commons.wikimedia.org/wiki/File:United_States_Post_Office_Custom_House_and_Court_House_-_Honolulu_Hawaii_-_King_David_Kalakaua_Building.jpg
 *  - King Kalakaua Building, Merchant Street, Honolulu, HI, w_lemay, CC
 *    BY-SA 2.0 (Flickr 52230641080: the tower and its lantern; 52230162261:
 *    the east pavilion; 52230676030: the south-east wing)
 *    https://www.flickr.com/photos/59081381@N03/52230641080
 *  - Honolulu-us-post-custom-court.JPG, Joel Bradshaw, public domain
 *    https://commons.wikimedia.org/wiki/File:Honolulu-us-post-custom-court.JPG
 * No commercial imagery.
 *
 * Estimated: storey heights inside the measured eaves; window sizes and
 * spacing; arch counts; the court-side wings' form; the 1929-31 hall's
 * walls; the inner courtyard faces.
 *
 * Low model: every block with its hipped tile roof (or flat roof), the
 * screen arcade and the cross wing's loggia as arched panels, ground-storey
 * arched windows, upper windows two storeys to a panel, the tower lantern.
 * Detail model adds: a window a storey, the arcade columns, eave soffits and
 * fascias, belt courses.
 * Left out: the lettering, the column capitals, lamps, planting.
 */
import { Part, writeGlb, type V3 } from './mesh'
import { PALETTE, finish } from './palette'
import { cap, walls, type XY } from './chi-aon-center'
import { face, fbox, frame, archPanel, faces, P, N, type F } from './hnl-royal-hawaiian-hotel'

const ID = 'hnl-king-david-kalakaua-building'
const ANCHOR: [number, number] = [21.3060878, -157.8607393]
const BEARING = 55.5

type M = { wall: Part; pink: Part; tile: Part; win: Part; shade: Part; door: Part }
const mats = (): M => ({ wall: new Part(), pink: new Part(), tile: new Part(), win: new Part(), shade: new Part(), door: new Part() })

type Kind = 'wing' | 'cross' | 'court' | 'tower' | 'hall' | 'low'
type Block = { x0: number; x1: number; y0: number; y1: number; eave: number; kind: Kind; hip: boolean; pink?: boolean }
const SLOPE = 0.26, OVER = 1.0

// plan (metres, local frame)
const BLOCKS: Block[] = [
  { x0: -22.5, x1: -6, y0: -45, y1: 45, eave: 16, kind: 'wing', hip: true }, // west wing
  { x0: 24.5, x1: 39, y0: -45, y1: 46, eave: 16, kind: 'wing', hip: true }, // east wing
  { x0: -6, x1: 24.5, y0: -45, y1: -20, eave: 16, kind: 'wing', hip: true }, // south wing
  { x0: -6, x1: 24.5, y0: -3, y1: 19, eave: 20, kind: 'cross', hip: true }, // cross wing
  { x0: 14.5, x1: 24.5, y0: 19, y1: 38, eave: 13.5, kind: 'court', hip: true }, // east court wing
  { x0: -17, x1: -7, y0: 1, y1: 15, eave: 26, kind: 'tower', hip: true, pink: true }, // west tower block
  { x0: 26, x1: 38, y0: 1, y1: 15, eave: 26, kind: 'tower', hip: true }, // east tower block (measured; not seen in a photo, so left cream)
  { x0: -51, x1: -22.5, y0: 1, y1: 15, eave: 17, kind: 'wing', hip: true }, // 1929-31 wing
  { x0: -51, x1: -22.5, y0: 15, y1: 37.3, eave: 10, kind: 'hall', hip: false }, // 1929-31 hall
  { x0: -51, x1: -22.5, y0: -9.5, y1: 1, eave: 7, kind: 'low', hip: false },
]
const ridge = (b: Block) => b.hip ? b.eave + (Math.min(b.x1 - b.x0, b.y1 - b.y0) / 2 + OVER) * SLOPE : b.eave + 0.6
/** Is the plan point inside another block that stands above z? */
const hidden = (self: Block, x: number, y: number, z: number) =>
  BLOCKS.some((b) => b !== self && x > b.x0 && x < b.x1 && y > b.y0 && y < b.y1 && ridge(b) > z)

const quad = (p: Part, f: F, s0: number, s1: number, o: number, z0: number, z1: number) =>
  face(p, [P(f, s0, o, z0), P(f, s1, o, z0), P(f, s1, o, z1), P(f, s0, o, z1)], N(f, 0, 1, 0))

/** A hipped roof over a rectangle, eave at z0, with its soffit and fascia. */
function hip(m: M, x0: number, x1: number, y0: number, y1: number, z0: number, det: boolean) {
  const alongY = y1 - y0 >= x1 - x0
  const h = (alongY ? x1 - x0 : y1 - y0) / 2, zr = z0 + h * SLOPE
  const cx = (x0 + x1) / 2, cy = (y0 + y1) / 2
  const A: V3 = [x0, y0, z0], B: V3 = [x1, y0, z0], C: V3 = [x1, y1, z0], D: V3 = [x0, y1, z0]
  if (alongY) {
    const R0: V3 = [cx, y0 + h, zr], R1: V3 = [cx, y1 - h, zr]
    face(m.tile, [A, D, R1, R0], [-1, 0, 1]); face(m.tile, [B, C, R1, R0], [1, 0, 1])
    face(m.tile, [A, B, R0], [0, -1, 1]); face(m.tile, [D, C, R1], [0, 1, 1])
  } else {
    const R0: V3 = [x0 + h, cy, zr], R1: V3 = [x1 - h, cy, zr]
    face(m.tile, [A, B, R1, R0], [0, -1, 1]); face(m.tile, [D, C, R1, R0], [0, 1, 1])
    face(m.tile, [A, D, R0], [-1, 0, 1]); face(m.tile, [B, C, R1], [1, 0, 1])
  }
  const r: XY[] = [[x0, y0], [x1, y0], [x1, y1], [x0, y1]]
  walls(m.tile, r, z0 - 0.3, z0)
  cap(det ? m.wall : m.tile, r, z0 - 0.3, false)
}

function block(m: M, b: Block, det: boolean) {
  const mat = b.pink ? m.pink : m.wall
  const r: XY[] = [[b.x0, b.y0], [b.x1, b.y0], [b.x1, b.y1], [b.x0, b.y1]]
  walls(mat, r, 0, b.eave)
  if (b.hip) hip(m, b.x0 - OVER, b.x1 + OVER, b.y0 - OVER, b.y1 + OVER, b.eave, det)
  else {
    cap(m.wall, r, b.eave - 0.4) // flat roofs: pale, not tile
    walls(mat, r, b.eave, b.eave + 0.6)
    walls(mat, [...r].reverse(), b.eave - 0.4, b.eave + 0.6)
  }
  const F4 = faces(b.x0, b.x1, b.y0, b.y1)
  for (const k of ['S', 'E', 'N', 'W'] as const) {
    const { f, L } = F4[k]
    const at = (s: number, z: number) => { const p = P(f, s, 0.4, z); return hidden(b, p[0], p[1], z) }
    const pitch = b.kind === 'hall' ? 5.0 : 3.8
    const c = Math.max(1, Math.round((L - 2) / pitch)), pt = (L - 2) / c
    for (let j = 0; j < c; j++) {
      const s = 1 + (j + 0.5) * pt
      const win = (z0: number, z1: number, w: number) => { if (!at(s, z1)) quad(m.win, f, s - w / 2, s + w / 2, 0.04, z0, z1) }
      const arch = (p: Part, z0: number, zr: number, w: number) => { if (!at(s, zr + w / 2)) archPanel(p, f, s, w, z0, zr, 0.04, det ? 8 : 5) }
      if (b.kind === 'wing') {
        arch(m.win, 1.0, 3.6, 1.5)
        if (det) { win(6.3, 9.3, 1.3); win(11.0, 14.2, 1.3) } else win(6.3, 14.2, 1.3)
      } else if (b.kind === 'cross') {
        if (k === 'N') arch(Math.abs(s - L / 2) < 5 ? m.door : m.shade, 0, 4.2, 3.0)
        else win(1.2, 4.6, 1.4)
        arch(m.win, 8.5, 13.6, 2.4)
      } else if (b.kind === 'court') {
        arch(m.win, 1.0, 3.4, 1.5)
        win(6.0, 11.5, 1.3)
      } else if (b.kind === 'tower') {
        if (det) { win(18.6, 21.2, 1.1); win(22.4, 25.0, 1.1) } else win(18.6, 25.0, 1.1)
      } else if (b.kind === 'hall') {
        win(2.5, 7.8, 2.6)
      } else {
        win(1.5, 5.0, 1.6)
      }
    }
    // belt course over the ground storey (detail)
    if (det && (b.kind === 'wing' || b.kind === 'cross')) {
      const z = b.kind === 'wing' ? 5.5 : 7.4
      if (!at(L / 2, z)) fbox(mat, f, 0, L, 0, 0.15, z, z + 0.35, 'bk')
    }
  }
}

/** The screen arcade on Merchant Street and the west court loggia. */
function arcades(m: M, det: boolean) {
  const X0 = -6, X1 = 24.5, Y0 = 38, Y1 = 42, H = 8.8, SPRING = 4.5, W = 2.6
  const r: XY[] = [[X0, Y0], [X1, Y0], [X1, Y1], [X0, Y1]]
  walls(m.wall, r, 0, H)
  cap(m.wall, r, H)
  const n = 10, pitch = (X1 - X0) / n
  const front = frame([X1, Y1], [-1, 0]), back = frame([X0, Y0], [1, 0])
  for (let k = 0; k < n; k++) {
    for (const f of [front, back]) {
      const s = (k + 0.5) * pitch
      archPanel(m.shade, f, s, W, 0, SPRING, 0.04, det ? 10 : 6)
      if (det && k > 0) fbox(m.wall, f, k * pitch - 0.22, k * pitch + 0.22, 0.04, 0.35, 0, SPRING, 'bk')
    }
  }
  if (det) for (const f of [front, back]) fbox(m.wall, f, -0.2, X1 - X0 + 0.2, 0, 0.2, H - 0.3, H, 'bk')
  // the west court loggia
  const lr: XY[] = [[-6, 19], [-1.5, 19], [-1.5, 38], [-6, 38]]
  walls(m.wall, lr, 0, 8.6)
  cap(m.tile, lr, 8.6)
  const lf = frame([-1.5, 19], [0, 1])
  for (let k = 0; k < 6; k++) archPanel(m.shade, lf, 1.6 + k * 3.15, 2.4, 0, 3.6, 0.04, det ? 10 : 6)
}

/** The west tower's lantern (lidar 33 m with its vane). */
function lantern(m: M) {
  const cx = -11.5, cy = 8, a = 0.9, z0 = 26.5, z1 = 30.6
  const r: XY[] = [[cx - a, cy - a], [cx + a, cy - a], [cx + a, cy + a], [cx - a, cy + a]]
  walls(m.pink, r, z0, z1)
  const T: V3 = [cx, cy, 32.0]
  for (let i = 0; i < 4; i++) {
    const p = r[i], q = r[(i + 1) % 4]
    face(m.tile, [[p[0] + (p[0] - cx) * 0.2, p[1] + (p[1] - cy) * 0.2, z1], [q[0] + (q[0] - cx) * 0.2, q[1] + (q[1] - cy) * 0.2, z1], T], [(p[0] + q[0]) / 2 - cx, (p[1] + q[1]) / 2 - cy, 0.5])
  }
}

function build(det: boolean): M {
  const m = mats()
  for (const b of BLOCKS) block(m, b, det)
  arcades(m, det)
  lantern(m)
  return m
}

function write(m: M, det: boolean) {
  const parts = [
    { part: m.wall, material: finish('kdk-cream', 0xe3e1c6) },
    { part: m.pink, material: finish('kdk-tower-pink', 0xe2cdbe) },
    { part: m.tile, material: finish('kdk-tile', 0x9e5a40) },
    { part: m.win, material: PALETTE.window },
    { part: m.shade, material: finish('kdk-arcade-shade', 0x5a5446) },
    { part: m.door, material: PALETTE.entrance },
  ].filter((x) => x.part.triangles > 0)
  const triangles = parts.reduce((s, x) => s + x.part.triangles, 0)
  const glb = writeGlb('King David Kalākaua Building', parts, { license: 'CC0-1.0', frame: 'Y up, -Z north, +X east; metres; ground anchor', anchor: ANCHOR, bearing: BEARING, height: 32 })
  const [maxT, maxB] = det ? [40000, 1_500_000] : [6500, 250_000]
  console.log(parts.map((x) => `${x.material.name}:${x.part.triangles}`).join(' '))
  if (triangles > maxT || glb.length > maxB) throw new Error(`${ID}${det ? ' detail' : ''}: budget exceeded: ${triangles} triangles / ${glb.length} bytes`)
  const out = new URL(`../models/${ID}${det ? '.detail' : ''}.glb`, import.meta.url).pathname
  Bun.write(out, glb)
  console.log(`${out}: ${triangles} triangles, ${glb.length} bytes`)
}
if (import.meta.main) for (const det of [false, true]) write(build(det), det)
