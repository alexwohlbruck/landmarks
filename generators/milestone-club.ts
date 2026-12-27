/**
 * The Milestone Club, Charlotte (punk and underground rock club since 1969,
 * 3400 Tuckaseegee Road, Enderly Park) — procedural, CC0-1.0.
 * bun generators/milestone-club.ts   (writes the low and the detail GLB)
 *
 * Map frame: x east, y north, z up, metres, placed at bearing 28°: the
 * model's +y runs back from Tuckaseegee Road, so the street front is the
 * model's south face and the gravel lot on Karendale Avenue lies off its east
 * face. The anchor is the metre-based centroid of the OSM outline
 * (way/867520324, no height tag; 6.5 m front, 13 m deep), and the walls
 * follow that outline.
 *
 * A small club is its front and its paint: a narrow two-storey brick block
 * painted white under a brown metal coping, dark green shutters on every upper
 * window, a doorway set back in the boarded ground floor, two chimneys in the
 * east wall, the word MILESTONE painted across that wall, and a green board
 * hanging over the sidewalk from the front corner.
 *
 * Lettering is the exception to "no lettering" in STYLE.md that the owner
 * asked for in the sign rework of 2026-12: both of the club's name signs are
 * lettered.
 *
 * Rework (2026-12, signs)
 * - MILESTONE on the east wall is retraced from photo 1, squared up: thin
 *   brush strokes, a serifed I, an oval O (was heavy square block letters).
 *   Now 4.5 m long from 4.3 m behind the corner, caps 0.87 m, foot 3.5 m up.
 * - The hanging board turns round. Photo 3 looks along the street and sees it
 *   square on, so it stands out from the front, over the sidewalk, and faces
 *   along the road (was flat to the street, on the east wall). 0.9 x 1.0 m,
 *   foot at 4.15 m. Its east face is lettered in the detail model: "The
 *   MILESTONE Club 3400" in yellow over a trail of bird tracks. A smaller line
 *   at the lower right cannot be read and is left out.
 * - Windows from photos 1-3: sills at 4.55 m, heads at 6.2 m on both walls (were
 *   up to 0.55 m too high at the front), and 0.1-0.5 m along the walls.
 * - The boarding stops at 3.4 m (was 4.2) and is the walls' white, not cream; the
 *   door stands in a 0.3 m deep recess.
 * - Added: the brown coping, the corbelled course under it and the small front
 *   chimney. The main chimney moves 0.5 m back.
 * - The roof is white (NC OneMap latest orthophoto), not grey.
 *
 * Measured: the outline (OSM); the parapets from the USGS 3DEP lidar (NC Phase
 * 4 Mecklenburg, 2016), above the rear ground: 7.6 m at the front, 7.25 m in the
 * middle, 6.9 m at the back, chimney 7.9 m, roof about 6.5 m, street-front ground
 * 1.1 m. Everything on the walls is scaled down from those parapets in photos
 * 1-3, to about 0.1 m; the front is seen at a sharp angle, so to about 0.2 m
 * along it.
 * Estimated: the coping's thickness, the recess's depth, and the doorway's head,
 * 1.95 m above the sidewalk: photo 3 measures 1.8 m, too low for a door but within
 * its error.
 * Doubts: no photo shows the hanging board's west face, so it is left plain, and
 * none shows the west and rear walls, which are plain too. No open night photo
 * exists. Photo 3 shows a lamp on the board's top rail over the east face, so
 * that face is floodlit; no lamp is aimed at the painted word, so it stays dark.
 * The low green clapboard annex behind the club is outside the OSM outline and
 * is not modelled.
 *
 * The DEM falls 0.9 m from the street front to the rear, so y = 0 is the rear
 * ground and the front sidewalk sits at G above it.
 *
 * Photos (evidence), all Mapillary, by whitecotton, October 2024, CC BY-SA 4.0
 *  1 https://www.mapillary.com/app/?pKey=864821379052648 (east wall)
 *  2 https://www.mapillary.com/app/?pKey=906090680989943 (east wall, farther off)
 *  3 https://www.mapillary.com/app/?pKey=1138812007799594 (front and hanging board)
 * NC OneMap latest orthoimagery (terms: free and unrestricted use).
 * Look-only: the Charlotte Ledger's photo of the east wall ("Inside Charlotte's
 * punk rock time capsule", 2026), seen only to confirm the paint is unchanged.
 */
import { Pen, strokes, type Pt } from './lettering'
import { Part, writeGlb, type V3 } from './mesh'
import { PALETTE, finish } from './palette'
import { facing as tri, flat as quad, oval, rect, shape, type Face } from './venue-kit'

type XY = Pt
const UP: V3 = [0, 0, 1]
type Parts = Record<'white' | 'green' | 'coping' | 'win' | 'paint' | 'yellow', Part>

// The OSM outline in the model frame, anticlockwise from the front's east
// corner: 0 the east wall, 1 the rear, 2 the west wall, 3 the street front.
const P: XY[] = [[3.22, -6.48], [3.33, 6.48], [-3.18, 6.53], [-3.37, -6.48]]
const G = 1.1                       // street-front ground above the rear ground (lidar)
const ROOF = 6.5, T = 0.35, B = 0.12 // roof, parapet thickness, coping chamfer
const TOP_F = 7.6, TOP_M = 7.25, TOP_R = 6.9
const SILL = 4.55, HEAD = 6.2

const edge = (i: number) => {
  const a = P[i], b = P[(i + 1) % 4], L = Math.hypot(b[0] - a[0], b[1] - a[1])
  const d: XY = [(b[0] - a[0]) / L, (b[1] - a[1]) / L]
  return { a, L, d, n: [d[1], -d[0], 0] as V3 }
}
const L = [0, 1, 2, 3].map((i) => edge(i).L)
/** Edge i's wall as a face: u along it from its start, v up from y = 0, w out. */
const onEdge = (i: number): Face => {
  const { a, d, n } = edge(i)
  return (u, v, w) => [a[0] + d[0] * u + n[0] * w, a[1] + d[1] * u + n[1] * w, v]
}

/**
 * Edge i's wall from `base` up, in runs of [start, end, parapet top]: the outer
 * face, the coping (its chamfer and top) and the parapet's back above the roof.
 */
function wall({ white, coping }: Parts, i: number, runs: [number, number, number][], base = 0) {
  const f = onEdge(i), n = edge(i).n, back: V3 = [-n[0], -n[1], 0]
  runs.forEach(([s0, s1, z], k) => {
    // Mitre the parapet's back at the corners (they are square to within 1°).
    const m0 = k === 0 ? T : 0, m1 = k === runs.length - 1 ? T : 0, c0 = m0 * B / T, c1 = m1 * B / T
    shape(white, f, rect(s0, s1, base, z - B), 0)
    quad(coping, f(s0, z - B, 0), f(s1, z - B, 0), f(s1 - c1, z, -B), f(s0 + c0, z, -B), [n[0], n[1], 1])
    quad(coping, f(s0 + c0, z, -B), f(s1 - c1, z, -B), f(s1 - m1, z, -T), f(s0 + m0, z, -T), UP)
    quad(white, f(s0 + m0, ROOF, -T), f(s1 - m1, ROOF, -T), f(s1 - m1, z, -T), f(s0 + m0, z, -T), back)
    // The end left standing over a lower neighbour.
    for (const [s, low, dir] of [[s0, runs[k - 1]?.[2], -1], [s1, runs[k + 1]?.[2], 1]] as const) {
      if (low === undefined || low >= z) continue
      const d = edge(i).d, out: V3 = [d[0] * dir, d[1] * dir, 0]
      quad(white, f(s, low - B, 0), f(s, low - B, -T), f(s, z, -T), f(s, z - B, 0), out)
      tri(white, f(s, z - B, 0), f(s, z, -T), f(s, z, -B), out)
    }
  })
}

/** An upper window between its green shutters, centred `s` along edge i. */
function shuttered({ green, win }: Parts, i: number, s: number, detail: boolean) {
  const f = onEdge(i), w = 0.45, sh = 0.42
  shape(win, f, rect(s - w, s + w, SILL, HEAD), 0.03)
  for (const u of [s - w - sh, s + w]) shape(green, f, rect(u, u + sh, SILL, HEAD), 0.06, detail ? 0 : undefined)
}

/** A chimney in the east wall, from s0 to s1 along it. */
function chimney({ white }: Parts, s0: number, s1: number, depth: number) {
  const e = onEdge(0), f: Face = (u, v, w) => e(u, v, w - depth), top = 7.9
  shape(white, f, rect(s0, s1, ROOF, top), depth + 0.08, 0, true)
}

// ---------------------------------------------------------------------------
// MILESTONE on the east wall, traced on photo 1 squared up: u and v in the
// tracing's own units, set on the wall by `WORD`.
const word = (n: number) => new Pen()
  .moveTo([25, 45]).lineTo([46, 262]).lineTo([97, 72]).lineTo([138, 262]).lineTo([159, 55])                  // M
  .moveTo([180, 257]).lineTo([314, 256]).moveTo([255, 256]).lineTo([258, 32]).moveTo([185, 31]).lineTo([322, 33]) // I
  .moveTo([355, 268]).lineTo([369, 39]).lineTo([494, 38])                                                    // L
  .moveTo([622, 264]).lineTo([514, 265]).lineTo([530, 35]).lineTo([648, 34]).moveTo([522, 148]).lineTo([600, 150]) // E
  .moveTo([798, 262]).lineTo([722, 262]).cubicTo([668, 250], [668, 200], [722, 175], n).cubicTo([800, 145], [835, 95], [768, 47], n).lineTo([682, 45]) // S
  .moveTo([836, 270]).lineTo([967, 273]).moveTo([904, 271]).lineTo([909, 42])                                // T
  .circle([1065, 160], 62, 116, 4 * n)                                                                       // O
  .moveTo([1176, 38]).lineTo([1164, 280]).lineTo([1288, 46]).lineTo([1280, 280])                             // N
  .moveTo([1438, 282]).lineTo([1324, 283]).lineTo([1341, 46]).lineTo([1454, 50]).moveTo([1333, 172]).lineTo([1416, 174]) // E
  .paths
/** The tracing on the wall: 4.5 m long, caps 0.87 m, foot 3.5 m above y = 0. */
const WORD: Face = (u, v, w) => onEdge(0)(4.22 + u * 0.00314, 3.5 + (v - 35) * 0.0035, w)

// ---------------------------------------------------------------------------
// The hanging board, in millimetres on its east face: u from its street edge
// to the wall, v up from its foot. It tapers a little to the foot.
const BOARD: Face = (u, v, w) => {
  const k = 0.87 + 0.13 * v / 1000
  return [3.12 + w, -6.6 - (900 - u) * k / 1000, 4.15 + v / 1000]
}
const boardText = (n: number) => new Pen()
  .moveTo([310, 846]).lineTo([392, 850]).moveTo([352, 848]).lineTo([353, 752])                               // The
  .moveTo([415, 852]).lineTo([415, 752]).moveTo([415, 785]).cubicTo([425, 822], [450, 815], [450, 785], n).lineTo([450, 752])
  .moveTo([490, 797]).lineTo([545, 799]).cubicTo([545, 845], [487, 842], [486, 795], n).cubicTo([487, 745], [530, 745], [557, 762], n)
  .moveTo([115, 440]).lineTo([64, 515]).lineTo([142, 490]).lineTo([122, 566]).lineTo([184, 480])             // MILESTONE, arched
  .moveTo([163, 580]).lineTo([218, 495])
  .moveTo([204, 622]).lineTo([254, 512]).lineTo([300, 540])
  .moveTo([320, 668]).lineTo([272, 645]).lineTo([314, 546]).lineTo([358, 570]).moveTo([293, 596]).lineTo([333, 614])
  .moveTo([414, 676]).cubicTo([385, 708], [345, 680], [364, 648], n).cubicTo([380, 625], [428, 628], [416, 594], n).cubicTo([405, 568], [372, 572], [357, 592], n)
  .moveTo([424, 690]).lineTo([502, 690]).moveTo([462, 690]).lineTo([466, 580])
  .circle([557, 620], 37, 52, 4 * n)
  .moveTo([618, 555]).lineTo([638, 650]).lineTo([661, 535]).lineTo([690, 640])
  .moveTo([772, 602]).lineTo([716, 620]).lineTo([700, 509]).lineTo([744, 499]).moveTo([708, 566]).lineTo([752, 555])
  .moveTo([388, 500]).cubicTo([345, 535], [313, 495], [315, 458], n).cubicTo([318, 408], [365, 402], [390, 428], n) // Club
  .moveTo([420, 518]).lineTo([421, 414])
  .moveTo([449, 482]).lineTo([450, 440]).cubicTo([452, 408], [482, 408], [492, 440], n).moveTo([492, 482]).lineTo([493, 414])
  .moveTo([528, 522]).lineTo([529, 414]).circle([556, 447], 27, 32, 3 * n)
  .paths
const boardLines = (n: number) => new Pen()
  .moveTo([352, 334]).quadTo([395, 340], [368, 310], n).quadTo([400, 280], [350, 274], n)                    // 3400
  .moveTo([432, 272]).lineTo([430, 338]).lineTo([400, 295]).lineTo([442, 295])
  .circle([468, 306], 15, 31, 3 * n).circle([513, 306], 15, 31, 3 * n)
  .moveTo([95, 85]).lineTo([130, 135]).lineTo([215, 195]).lineTo([290, 315]).cubicTo([350, 405], [500, 405], [550, 340], n).lineTo([625, 165]).lineTo([700, 90]) // the tracks' trail
  .moveTo([278, 140]).lineTo([312, 270]).lineTo([345, 352])
  .paths

function hangingBoard({ green, yellow, coping }: Parts, detail: boolean) {
  const foot: Pt[] = detail ? [[0, 0], [370, 20], [435, 90], [500, 20], [900, 0]] : [[0, 0], [900, 0]]
  shape(green, BOARD, [...foot, [900, 870], [0, 870]], 0.03, -0.03, true)
  shape(green, BOARD, rect(-15, 915, 870, 1000), 0.05, -0.05, true)
  // The arm it hangs from, run back to the wall.
  shape(coping, BOARD, rect(-100, 1025, detail ? 1040 : 1000, 1085), 0.025, -0.025, true)
  if (!detail) return
  for (const u of [80, 780]) shape(coping, BOARD, rect(u, u + 35, 1000, 1040), 0.02, -0.02, true)
  shape(coping, BOARD, oval(460, 985, 120, 55, 6), 0.14, 0.05, true)      // the lamp over the east face
  strokes(yellow, boardText(4), { width: 24, depth: 0.045, flat: true, place: BOARD })
  strokes(yellow, boardLines(3), { width: 13, depth: 0.045, flat: true, place: BOARD })
  for (const [u, v] of [[92, 60], [256, 110], [706, 72]]) {
    shape(yellow, BOARD, [[u - 32, v + 22], [u - 26, v - 28], [u, v - 8], [u + 26, v - 28], [u + 32, v + 22], [u, v + 32]], 0.045)
  }
}

function build(detail: boolean) {
  const parts: Parts = { white: new Part(), green: new Part(), coping: new Part(), win: new Part(), paint: new Part(), yellow: new Part() }
  const { white, green } = parts
  // The street front stands on the recess's head and on the two piers beside it.
  const R0 = 2.05, R1 = 4.8, RZ = 3.05, RD = 0.3
  wall(parts, 0, [[0, 2.8, TOP_F], [2.8, 8.6, TOP_M], [8.6, L[0], TOP_R]])
  wall(parts, 1, [[0, L[1], TOP_R]])
  wall(parts, 2, [[0, L[2] - 8.6, TOP_R], [L[2] - 8.6, L[2] - 2.8, TOP_M], [L[2] - 2.8, L[2], TOP_F]])
  wall(parts, 3, [[0, L[3], TOP_F]], RZ)
  const inner: V3[] = [[2.87, -6.13, ROOF], [2.98, 6.13, ROOF], [-2.83, 6.18, ROOF], [-3.02, -6.13, ROOF]]
  quad(white, inner[0], inner[1], inner[2], inner[3], UP)

  // The recessed doorway: its piers, back, sides and head, then the green door.
  const f = onEdge(3), { d } = edge(3)
  shape(white, f, rect(0, R0, 0, RZ), 0)
  shape(white, f, rect(R1, L[3], 0, RZ), 0)
  shape(white, f, rect(R0, R1, 0, RZ), -RD)
  for (const [s, dir] of [[R0, 1], [R1, -1]]) quad(white, f(s, 0, 0), f(s, 0, -RD), f(s, RZ, -RD), f(s, RZ, 0), [d[0] * dir, d[1] * dir, 0])
  quad(white, f(R0, RZ, 0), f(R1, RZ, 0), f(R1, RZ, -RD), f(R0, RZ, -RD), [0, 0, -1])
  shape(green, f, rect(3.72, 4.68, G, RZ - 0.03), -RD + 0.03)

  // The corbelled course under the parapet, and the boarding's head trim.
  const band = (s0: number, s1: number, z0: number, z1: number, out: number) => {
    shape(white, f, rect(s0, s1, z0, z1), out)
    quad(white, f(s0, z1, 0), f(s1, z1, 0), f(s1, z1, out), f(s0, z1, out), UP)
    quad(white, f(s0, z0, 0), f(s1, z0, 0), f(s1, z0, out), f(s0, z0, out), [0, 0, -1])
    for (const [s, dir] of [[s0, -1], [s1, 1]]) quad(white, f(s, z0, 0), f(s, z1, 0), f(s, z1, out), f(s, z0, out), [d[0] * dir, d[1] * dir, 0])
  }
  band(1.09, 5.62, 7, 7.2, 0.1)
  if (detail) {
    band(0.75, 6.01, 3.33, 3.41, 0.06)
    // The boarding's battens, stopping at the recess.
    for (let s = 0.77; s < 6; s += 0.35) {
      const z0 = s > R0 - 0.06 && s < R1 ? RZ : G + 0.2
      shape(white, f, rect(s, s + 0.06, z0, 3.33), 0.04)
      for (const [u, dir] of [[s, -1], [s + 0.06, 1]]) quad(white, f(u, z0, 0), f(u, z0, 0.04), f(u, 3.33, 0.04), f(u, 3.33, 0), [d[0] * dir, d[1] * dir, 0])
    }
  }

  for (const s of [1.84, 4.74]) shuttered(parts, 3, s, detail)
  for (const s of [1.5, 4.72, 8.27, 10.87]) shuttered(parts, 0, s, detail)
  chimney(parts, 6.75, 7.7, 0.75)
  chimney(parts, 2.92, 3.3, 0.4)
  strokes(parts.paint, word(detail ? 5 : 3), { width: detail ? 21 : 30, depth: 0.03, flat: true, place: WORD })
  hangingBoard(parts, detail)

  // Only the hanging board's east face has a lamp on it.
  const lamp = (p: V3, m: V3) => (p[1] < -6.55 && p[2] > 4.1 && m[0] > 0.5 ? 1 : 0)
  return [
    { part: white, material: finish('milestone-white', 0xf4f1ea) },
    { part: green, material: { ...finish('milestone-green', 0x4f8a64), floodlight: lamp } },
    { part: parts.win, material: PALETTE.window },
    { part: parts.coping, material: finish('milestone-coping', 0x75655f) },
    { part: parts.paint, material: finish('milestone-lettering', 0x4d5a58) },
    { part: parts.yellow, material: { ...finish('milestone-yellow', 0xf0dc6a), floodlight: lamp } },
  ].filter(({ part }) => part.triangles > 0)
}

for (const [suffix, detail, limit] of [['', false, 1500], ['.detail', true, 5000]] as const) {
  const parts = build(detail)
  const triangles = parts.reduce((s, { part }) => s + part.triangles, 0)
  if (triangles > limit) throw new Error(`Triangle budget exceeded: ${triangles}`)
  const glb = writeGlb('The Milestone Club', parts, {
    license: 'CC0-1.0', frame: 'Y up, -Z north, +X east, metres; origin at the ground anchor',
    bearing: 28, osm: 'way/867520324', height: 7.9,
  })
  const out = new URL(`../models/milestone-club${suffix}.glb`, import.meta.url).pathname
  await Bun.write(out, glb)
  console.log(`${out}: ${triangles} triangles, ${glb.length} bytes; ${parts.map(({ part, material }) => `${material.name} ${part.triangles}`).join(', ')}`)
}
