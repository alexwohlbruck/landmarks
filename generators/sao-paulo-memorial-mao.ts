/**
 * Mão (the Hand), Memorial da América Latina, São Paulo — procedural,
 * CC0-1.0, no textures. bun generators/sao-paulo-memorial-mao.ts
 *
 * Oscar Niemeyer's concrete sculpture in the Praça Cívica: an open right
 * hand, upright, 7 m tall, with a map of Latin America in low relief on the
 * palm, painted red as blood running down the wrist to the base
 * (pt.wikipedia, "Memorial da América Latina"). Frame: x across the hand, z
 * up, the palm facing -y; placed at bearing 90, so the palm faces west, to
 * the plaza's entrance (p1: palm and map seen from the west). Anchor
 * -46.665329, -23.527313, the OSM artwork node/3273658965.
 *
 * The outline is traced from the frontal photo p7 at 7 m (98 px/m there):
 * a straight wrist 1.6 m wide, a squarish palm, four straight tapering
 * fingers spread like rays and the thumb out to the viewer's left, as a
 * right hand seen palm-on (the old model had the thumb on the wrong side).
 * The hand is built of bevelled concrete pieces about 1 m thick (p6, from
 * behind: square-edged beams, the palm's back folded); the fingers and
 * thumb lean forward towards the palm side, so the hand reads cupped
 * (p5, p6). It stands on a low sloping concrete plinth (p6, p7). The map:
 * Mexico and Central America to Patagonia, with Cuba, traced from p7, and
 * the red drip down the wrist to the plinth.
 *
 * Colours: grey concrete, the map in red. Night: floodlit (p4).
 *
 * Photos (Wikimedia Commons; evidence):
 *  p1 Buergerplatz,NiemeyerS.P..jpg — JanManu, CC BY-SA 3.0
 *  p2 Memorial da América Latina 02.JPG — Dornicke, public domain
 *  p3 Memorial da América Latina, vista geral.jpg — Dornicke, public domain
 *  p4 Area externa do Memorial da America Latina à noite.jpg — Nselmo, CC BY-SA 4.0
 *  p5 Mão Memorial da América Latina.jpg — Apolosales, CC BY-SA 4.0
 *  p6 Webysther 201503211713090841 - Lado traseiro, mão - Memorial da América Latina.jpg — Webysther Nunes, CC BY-SA 4.0
 *  p7 Webysther 20150428125508 - Mão.jpg — Webysther Nunes, CC BY-SA 4.0
 * Look-only sources: none. Doubts: the forward lean of the fingers and the
 * thickness are estimated from the oblique views; the plinth's size is
 * estimated (about 7 x 5 m, 0.55 m tall).
 */
import { Part, type V3 } from './mesh'
import { finish } from './palette'
import { ccw, earcut, finishModel, type XY } from './sao-paulo-ipiranga-west-kit'
import { ringOffset } from './berlin-kit'

const ID = 'sao-paulo-memorial-mao'
const concrete = new Part(), red = new Part()
const Z0 = 0.55 // the plinth's top
const T = 0.5 // palm and wrist half-thickness

/**
 * A bevelled slab over an (x, z) outline (convex, any winding), half-thick
 * t, its mid-plane pushed to y = lean(x, z) so pieces can curl forward.
 */
function bslab(ring0: XY[], t: number | ((x: number, z: number) => number), lean: (x: number, z: number) => number = () => 0, b = 0.12) {
  const ring = ccw(ring0)
  const inset = ringOffset(ring, -b)
  const tt = typeof t === 'number' ? () => t : t
  const P = ([x, z]: XY, d: number, s: number): V3 => [x, lean(x, z) + s * (tt(x, z) - d), z + Z0]
  const front = inset.map((q) => P(q, 0, -1)), fMid = ring.map((q) => P(q, b, -1)), bMid = ring.map((q) => P(q, b, 1)), back = inset.map((q) => P(q, 0, 1))
  const n = ring.length
  for (let i = 0; i < n; i++) {
    const j = (i + 1) % n
    concrete.quad(front[i], fMid[i], fMid[j], front[j])
    concrete.quad(fMid[i], bMid[i], bMid[j], fMid[j])
    concrete.quad(bMid[i], back[i], back[j], bMid[j])
  }
  for (let i = 1; i < n - 1; i++) {
    concrete.tri(front[0], front[i], front[i + 1])
    concrete.tri(back[0], back[i + 1], back[i])
  }
}

// --- The plinth: a low sloping frustum under the wrist.
{
  const B: XY = [3.5, 2.5], U: XY = [1.3, 0.8]
  const bot: V3[] = [[-B[0], -B[1], 0], [B[0], -B[1], 0], [B[0], B[1], 0], [-B[0], B[1], 0]]
  const top: V3[] = [[-U[0], -U[1], Z0], [U[0], -U[1], Z0], [U[0], U[1], Z0], [-U[0], U[1], Z0]]
  concrete.loft([bot, top])
  concrete.cap(top, true)
}

// --- The wrist and palm (front faces coplanar at y = -T, carrying the map).
bslab([[-0.78, 0], [0.78, 0], [0.78, 2.7], [-0.78, 2.7]], T)
const PALM: XY[] = [[-0.78, 2.32], [0.78, 2.32], [1.09, 4.35], [0.92, 4.86], [0.17, 5.02], [-0.56, 5.02], [-1.25, 4.9], [-1.29, 3.87], [-1.25, 3.34], [-0.92, 2.52]]
bslab(PALM, T)

// --- Fingers and thumb: tapering beams from the palm, leaning forward (towards -y) to cup the hand.
type Finger = { a: XY; b: XY; ta: XY; tb: XY; lean: number }
const FINGERS: Finger[] = [
  { a: [1.09, 4.35], b: [0.86, 4.74], ta: [2.54, 4.98], tb: [2.44, 5.27], lean: 0.35 }, // little
  { a: [0.86, 4.74], b: [0.17, 4.96], ta: [1.34, 6.44], tb: [1.05, 6.51], lean: 0.3 }, // ring
  { a: [0.1, 4.98], b: [-0.56, 4.98], ta: [-0.17, 7.0], tb: [-0.49, 6.95], lean: 0.28 }, // middle
  { a: [-0.56, 4.98], b: [-1.25, 4.86], ta: [-1.63, 6.61], tb: [-1.91, 6.54], lean: 0.3 }, // index
  { a: [-1.25, 3.34], b: [-1.29, 3.87], ta: [-2.92, 3.82], tb: [-3.0, 4.17], lean: 0.5 }, // thumb
]
for (const f of FINGERS) {
  // Push the base 0.5 m back into the palm along the finger, so the pieces overlap.
  const mb: XY = [(f.a[0] + f.b[0]) / 2, (f.a[1] + f.b[1]) / 2], mt: XY = [(f.ta[0] + f.tb[0]) / 2, (f.ta[1] + f.tb[1]) / 2]
  const L = Math.hypot(mt[0] - mb[0], mt[1] - mb[1]), ux = (mt[0] - mb[0]) / L, uz = (mt[1] - mb[1]) / L
  const back = (q: XY): XY => [q[0] - ux * 0.5, q[1] - uz * 0.5]
  const along = (x: number, z: number) => Math.max(0, ((x - mb[0]) * ux + (z - mb[1]) * uz) / L)
  bslab([back(f.a), f.ta, f.tb, back(f.b)], (x, z) => 0.44 - 0.12 * along(x, z), (x, z) => -f.lean * along(x, z), 0.1)
}

// --- The red map on the palm and the drip down the wrist to the plinth.
const MAP: XY[] = [
  [-0.95, 3.64], [-0.76, 3.54], [-0.51, 3.42], [-0.31, 3.24], [-0.17, 3.03], [-0.1, 2.71], [-0.05, 2.37],
  [0.03, 1.91], [0.11, 1.3], [0.17, 0.69], [0.13, 0.02], [0.46, 0.02], [0.44, 0.69], [0.34, 1.3], [0.23, 1.91], [0.17, 2.32],
  [0.31, 2.54], [0.42, 2.81], [0.46, 3.03], [0.25, 3.19], [-0.03, 3.32], [-0.2, 3.44], [-0.34, 3.56], [-0.51, 3.68], [-0.95, 3.72],
]
const CUBA: XY[] = [[-0.34, 3.6], [-0.06, 3.6], [-0.08, 3.68], [-0.32, 3.68]]
for (const shape of [MAP, CUBA]) {
  const ring = ccw(shape), y = -T - 0.03
  for (const [a, b, c] of earcut(ring)) {
    const A: V3 = [ring[a][0], y, ring[a][1] + Z0], B: V3 = [ring[b][0], y, ring[b][1] + Z0], C: V3 = [ring[c][0], y, ring[c][1] + Z0]
    red.tri(A, B, C) // counter-clockwise in (x, z) seen from -y faces -y
  }
}

const lit = (_p: V3, n: V3) => (n[1] < -0.5 ? 0.9 : 0.4)
await finishModel(ID, 'Mão', [
  { part: concrete, material: { ...finish('mao-concrete', 0xdcd8cf), floodlight: lit } },
  { part: red, material: { ...finish('mao-red', 0xb4473c), floodlight: lit } },
], { bearing: 90, osm: 'node/3273658965', footprint: [7.0, 5.0], height: 7.55 })
