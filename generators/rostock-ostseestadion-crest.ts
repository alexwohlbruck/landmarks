/**
 * The FC Hansa Rostock crest on the Ostseestadion's main front: a white disc
 * in a blue ring, the red cog with "F.C. HANSA" along its hull, the red mast
 * with its crow's nest and yard, and the blue sail with the white griffin.
 *
 * Traced on a 1000-unit grid (u right, v down) from André Krüger, "Anzeigetafel
 * im Ostseestadion.jpg", CC BY-SA 4.0 (the crest on the scoreboard, squared up
 * for its angle), and checked against the facade sign itself in Christopher
 * Voitus, "Ostseestadion-VIP-Eingang.jpg", CC BY-SA 3.0. The griffin is
 * simplified. The crest is the club's mark; CC0 on the model grants no right
 * to it.
 */
import { Part, type V3 } from './mesh'
import { Pen, strokes, type Pt } from './lettering'

const CU = 509, CV = 483, R = 462 // the ring's centre and outer radius

export type CrestParts = { white: Part; blue: Part; red: Part }

/**
 * Draw the crest on a west-facing wall at `x`, centred at height `z`, with
 * outer radius `r` metres. `lettered` adds the club's name (the detail model).
 */
export function crest({ white, blue, red }: CrestParts, x: number, z: number, r: number, lettered: boolean) {
  const k = r / R
  // a reader west of the wall has south on their right
  const at = ([u, v]: Pt, layer: number): V3 => [x - 0.07 * layer, -(u - CU) * k, z + (CV - v) * k]
  const N: V3 = [-1, 0, 0]
  /** A polygon that its first point can see all of. */
  const poly = (p: Part, pts: Pt[], layer: number) => {
    for (let i = 1; i + 1 < pts.length; i++)
      p.tri(at(pts[0], layer), at(pts[i], layer), at(pts[i + 1], layer), undefined, undefined, undefined, [N, N, N])
  }
  /** A band between two edges with the same number of points. */
  const band = (p: Part, a: Pt[], b: Pt[], layer: number) => {
    for (let i = 0; i + 1 < a.length; i++) {
      poly(p, [a[i], a[i + 1], b[i + 1]], layer)
      poly(p, [a[i], b[i + 1], b[i]], layer)
    }
  }
  const disc = (p: Part, radius: number, layer: number) => {
    const n = lettered ? 40 : 24
    poly(p, Array.from({ length: n }, (_, i) => [CU + radius * Math.cos((i / n) * 2 * Math.PI), CV + radius * Math.sin((i / n) * 2 * Math.PI)] as Pt), layer)
  }
  disc(blue, R, 1)
  disc(white, R - 44, 2)

  // the cog's hull, from the port wing round to the high stern
  band(red,
    [[112, 481], [215, 502], [378, 531], [385, 575], [402, 615], [432, 642], [468, 651], [510, 642], [540, 615], [553, 573], [558, 505], [745, 468], [890, 443]],
    [[125, 517], [215, 552], [224, 642], [258, 720], [325, 784], [400, 818], [485, 830], [570, 821], [648, 794], [712, 730], [742, 645], [750, 567], [878, 542]], 3)
  poly(red, [[803, 772], [655, 800], [715, 745], [748, 680], [764, 588], [803, 576]], 3)

  // mast, crow's nest and yard
  poly(red, [[444, 420], [466, 420], [472, 630], [455, 630]], 3)
  poly(red, [[422, 105], [436, 105], [446, 225], [432, 225]], 3)
  poly(red, [[398, 148], [470, 148], [462, 203], [412, 207]], 4)
  poly(red, [[220, 262], [700, 166], [704, 182], [224, 280]], 3)

  // the sail, its trailing edge hollow
  band(blue,
    [[258, 285], [330, 272], [420, 255], [520, 236], [610, 218]],
    [[316, 486], [380, 432], [450, 404], [560, 407], [632, 422]], 3)
  poly(blue, [[610, 218], [682, 204], [646, 262], [640, 330], [632, 422]], 3)
  poly(blue, [[632, 422], [640, 330], [656, 398], [684, 447]], 3)
  poly(blue, [[316, 486], [262, 432], [246, 360], [258, 285]], 3)

  // the griffin, facing the mast's port side: wing, body, head, legs and tail
  poly(white, [[430, 318], [398, 296], [468, 268], [566, 252], [528, 286], [478, 306]], 4)
  poly(white, [[430, 318], [510, 308], [562, 330], [545, 366], [505, 345], [440, 355], [398, 386], [372, 355], [368, 330]], 4)
  poly(white, [[372, 345], [302, 340], [318, 316], [348, 286], [392, 298], [380, 322]], 4)
  poly(white, [[532, 345], [578, 362], [592, 396], [548, 390], [556, 372]], 4)
  poly(white, [[392, 352], [352, 400], [322, 386], [364, 346]], 4)
  poly(white, [[552, 326], [590, 300], [602, 268], [612, 312], [572, 350]], 4)

  if (!lettered) return
  // "F.C. HANSA" round the foot of the hull, the letters' heads to the middle
  const AU = 480, AV = 540, BASE = 246, CAP = 76, W = 0.66
  const glyph: Record<string, (p: Pen) => Pen> = {
    F: (p) => p.moveTo([0, 0]).lineTo([0, 1]).lineTo([W, 1]).moveTo([0, 0.54]).lineTo([W * 0.8, 0.54]),
    C: (p) => p.moveTo([W, 0.82]).cubicTo([W * 0.7, 1.08], [0, 1.08], [0, 0.5]).cubicTo([0, -0.08], [W * 0.7, -0.08], [W, 0.18]),
    H: (p) => p.moveTo([0, 0]).lineTo([0, 1]).moveTo([W, 0]).lineTo([W, 1]).moveTo([0, 0.5]).lineTo([W, 0.5]),
    A: (p) => p.moveTo([0, 0]).lineTo([W / 2, 1]).lineTo([W, 0]).moveTo([W * 0.18, 0.34]).lineTo([W * 0.82, 0.34]),
    N: (p) => p.moveTo([0, 0]).lineTo([0, 1]).lineTo([W, 0]).lineTo([W, 1]),
    S: (p) => p.moveTo([W, 0.85]).cubicTo([W * 0.55, 1.12], [-W * 0.1, 0.95], [W * 0.08, 0.68]).cubicTo([W * 0.25, 0.46], [W * 1.05, 0.52], [W, 0.24]).cubicTo([W * 0.95, -0.1], [W * 0.3, -0.08], [0, 0.14]),
    '.': (p) => p.moveTo([W / 2 - 0.08, 0.08]).lineTo([W / 2 + 0.08, 0.08]),
  }
  // each letter's angle from straight down, in degrees, as on the crest
  for (const [ch, deg] of [['F', -73], ['.', -59], ['C', -45], ['.', -30], ['H', -15], ['A', 5], ['N', 25], ['S', 45], ['A', 65]] as [string, number][]) {
    const pen = glyph[ch](new Pen())
    strokes(white, pen.paths, {
      width: 0.21,
      depth: 1,
      place: (u, v, w) => {
        const radius = BASE - v * CAP
        const a = (deg * Math.PI) / 180 + ((u - W / 2) * CAP) / (BASE - CAP / 2)
        return at([AU + radius * Math.sin(a), AV + radius * Math.cos(a)], 3 + w)
      },
    })
  }
}
