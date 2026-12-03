/**
 * Mão (the Hand), Memorial da América Latina, São Paulo — procedural,
 * CC0-1.0, no textures. bun generators/sao-paulo-memorial-mao.ts
 * Writes models/sao-paulo-memorial-mao.glb (low) and .detail.glb.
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
 * right hand seen palm-on. The hand is built of bevelled concrete pieces
 * about 1 m thick (p6, from behind: square-edged beams); the fingers and
 * thumb lean forward towards the palm side, so the hand reads cupped
 * (p5, p6). It stands on a low sloping concrete plinth (p6, p7).
 *
 * Rework 3 (the detail bar), from p7, p8, p9, p10 and p6:
 *  - the thumb is a broad wedge, about 1.7 m deep where it leaves the palm
 *    (its lower edge rises from the top of the wrist) and 0.55 m at its
 *    squared tip, not the thin stick of the earlier model (p6, p8, p10);
 *  - the map is wider: Brazil's bulge reaches nearly to the palm's right
 *    edge at the top of the wrist, Mexico runs up to the left under the
 *    index finger, Cuba a slit above it (p7, p8); the red pools on the
 *    plinth's top at the foot of the drip (p8, p10);
 *  - the back of the hand is two planes meeting at a vertical crease under
 *    the middle finger (p6), so it is a little thinner at its sides.
 * Detail model: the fingers run on down the back of the palm as raised
 * beams (p6), the plinth's flat top lip (p6), the bronze plaque on the
 * plinth's front slope (p9, p10, p11) and the white plaque on the back of
 * the wrist (p6), the Caribbean islands, finer bevels.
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
 *  p8 A Grande Mão e o Salão de Atos (Memorial da América Latina) (5613971409).jpg — paulisson miura, CC BY 2.0
 *  p9 Mão, Memorial da América Latina 2.jpg — Dennis Fidalgo, CC BY-SA 2.0
 *  p10 Memorial da América Latina (Mão).jpg — Dornicke, public domain
 *  p11 Vista geral da escultura "Mão" by Oscar Niemeyer (…).jpg — SCFF3A, CC BY-SA 4.0
 * Look-only sources: none. Doubts: the forward lean of the fingers and the
 * thickness are estimated from the oblique views; the plinth's size is
 * estimated (about 7 x 5 m, 0.55 m tall); the plaques' sizes are estimated.
 * Still differs: the concrete's pour joints and stains (texture, left out).
 */
import { Part, type V3 } from './mesh'
import { finish } from './palette'
import { ccw, earcut, finishModel, type XY } from './sao-paulo-ipiranga-west-kit'
import { ringOffset } from './berlin-kit'

const ID = 'sao-paulo-memorial-mao'
const Z0 = 0.55 // the plinth's top
const T = 0.5 // palm and wrist half-thickness at the crease

/** Clip a convex (x, z) ring to the side x >= c (keep = 1) or x <= c (keep = -1). */
function clipX(ring: XY[], c: number, keep: 1 | -1): XY[] {
  const out: XY[] = []
  const inside = (p: XY) => keep * (p[0] - c) >= 0
  for (let i = 0; i < ring.length; i++) {
    const a = ring[i], b = ring[(i + 1) % ring.length]
    if (inside(a)) out.push(a)
    if (inside(a) !== inside(b)) {
      const t = (c - a[0]) / (b[0] - a[0])
      out.push([c, a[1] + t * (b[1] - a[1])])
    }
  }
  return out
}

function build(D: boolean) {
  const concrete = new Part(), red = new Part(), plaque = new Part()

  /**
   * A bevelled slab over a convex (x, z) outline: its front face at
   * y = lean - tf, its back at y = lean + tb (both may vary over the
   * outline), so pieces can curl forward and the back can fold.
   */
  function bslab(ring0: XY[], tf: (x: number, z: number) => number, tb: (x: number, z: number) => number, lean: (x: number, z: number) => number = () => 0, b = D ? 0.07 : 0.12) {
    const ring = ccw(ring0)
    const inset = ringOffset(ring, -b)
    const P = ([x, z]: XY, d: number, s: number): V3 => [x, lean(x, z) + s * ((s < 0 ? tf(x, z) : tb(x, z)) - d), z + Z0]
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
  const box = (p: Part, x0: number, x1: number, y0: number, y1: number, z0: number, z1: number) => {
    const bot: V3[] = [[x0, y0, z0], [x1, y0, z0], [x1, y1, z0], [x0, y1, z0]]
    const top: V3[] = bot.map(([x, y]) => [x, y, z1])
    p.loft([bot, top])
    p.cap(top, true)
  }

  // --- The plinth: a low sloping frustum under the wrist; the detail model
  // gives it the flat top lip p6 shows.
  {
    const B: XY = [3.5, 2.5], U: XY = [1.3, 0.8], zt = D ? Z0 - 0.15 : Z0
    const bot: V3[] = [[-B[0], -B[1], 0], [B[0], -B[1], 0], [B[0], B[1], 0], [-B[0], B[1], 0]]
    const top: V3[] = [[-U[0], -U[1], zt], [U[0], -U[1], zt], [U[0], U[1], zt], [-U[0], U[1], zt]]
    concrete.loft([bot, top])
    if (D) box(concrete, -U[0] - 0.08, U[0] + 0.08, -U[1] - 0.08, U[1] + 0.08, zt, Z0)
    else concrete.cap(top, true)
    if (D) {
      // the bronze plaque on the front (-y) slope, left of the drip (p9–p11)
      const f = (x: number, t: number): V3 => [x, -B[1] + (B[1] - U[1]) * t - 0.02, zt * t + 0.01]
      plaque.quad(f(-1.45, 0.25), f(-0.35, 0.25), f(-0.35, 0.75), f(-1.45, 0.75))
    }
  }

  // --- The wrist and palm: front faces coplanar at y = -T, carrying the map;
  // the back two planes meeting at a crease at x = XC (p6).
  const XC = -0.15
  const tf = () => T
  const tb = (x: number) => T - 0.22 * Math.min(1, Math.abs(x - XC) / 1.1)
  const halves = (ring: XY[]) => [clipX(ring, XC, -1), clipX(ring, XC, 1)]
  const WRIST: XY[] = [[-0.78, 0], [0.78, 0], [0.78, 2.7], [-0.78, 2.7]]
  const PALM: XY[] = [[-0.78, 2.32], [0.78, 2.32], [1.09, 4.35], [0.92, 4.86], [0.17, 5.02], [-0.56, 5.02], [-1.25, 4.9], [-1.29, 4.3], [-0.92, 2.52]]
  for (const r of [...halves(WRIST), ...halves(PALM)]) bslab(r, tf, tb)

  // --- Fingers and thumb: tapering beams from the palm, leaning forward
  // (towards -y) to cup the hand. The thumb is a broad wedge (p6, p8, p10).
  type Finger = { a: XY; b: XY; ta: XY; tb: XY; lean: number; t: number }
  const FINGERS: Finger[] = [
    { a: [1.09, 4.35], b: [0.86, 4.74], ta: [2.54, 4.98], tb: [2.44, 5.27], lean: 0.35, t: 0.44 }, // little
    { a: [0.86, 4.74], b: [0.17, 4.96], ta: [1.34, 6.44], tb: [1.05, 6.51], lean: 0.3, t: 0.44 }, // ring
    { a: [0.1, 4.98], b: [-0.56, 4.98], ta: [-0.17, 7.0], tb: [-0.49, 6.95], lean: 0.28, t: 0.44 }, // middle
    { a: [-0.56, 4.98], b: [-1.25, 4.86], ta: [-1.63, 6.61], tb: [-1.91, 6.54], lean: 0.3, t: 0.44 }, // index
    { a: [-0.95, 2.75], b: [-1.27, 4.45], ta: [-3.05, 3.95], tb: [-3.0, 4.5], lean: 0.5, t: 0.4 }, // thumb
  ]
  for (const f of FINGERS) {
    // Push the base 0.5 m back into the palm along the finger, so the pieces overlap.
    const mb: XY = [(f.a[0] + f.b[0]) / 2, (f.a[1] + f.b[1]) / 2], mt: XY = [(f.ta[0] + f.tb[0]) / 2, (f.ta[1] + f.tb[1]) / 2]
    const L = Math.hypot(mt[0] - mb[0], mt[1] - mb[1]), ux = (mt[0] - mb[0]) / L, uz = (mt[1] - mb[1]) / L
    const back = (q: XY): XY => [q[0] - ux * 0.5, q[1] - uz * 0.5]
    const along = (x: number, z: number) => Math.max(0, ((x - mb[0]) * ux + (z - mb[1]) * uz) / L)
    const th = (x: number, z: number) => f.t - 0.12 * along(x, z)
    bslab([back(f.a), f.ta, f.tb, back(f.b)], th, th, (x, z) => -f.lean * along(x, z), D ? 0.06 : 0.1)
    // Detail: the four fingers run on down the back of the palm as raised beams (p6).
    if (D && f !== FINGERS[4]) {
      const w = 0.22, d = 1.3
      const c0: XY = [mb[0] - ux * 0.3, mb[1] - uz * 0.3], c1: XY = [mb[0] - ux * d, mb[1] - uz * d]
      const nx = -uz * w, nz = ux * w
      const rib: XY[] = [[c1[0] - nx, c1[1] - nz], [c1[0] + nx, c1[1] + nz], [c0[0] + nx, c0[1] + nz], [c0[0] - nx, c0[1] - nz]]
      bslab(rib, () => 0, (x) => tb(x) + 0.12, () => 0, 0.05)
    }
  }

  // --- The red map on the palm, the drip down the wrist and the pool on the plinth (p7, p8, p10).
  const MAP: XY[] = [
    [-1.0, 3.92], [-0.55, 3.95], [-0.42, 3.8], [-0.36, 3.56], [-0.25, 3.4], [-0.1, 3.36], [-0.06, 3.2], [0.04, 3.06], [0.14, 2.96],
    [0.34, 2.98], [0.54, 2.86], [0.72, 2.64], [0.74, 2.4], [0.64, 2.16], [0.52, 1.9], [0.45, 1.55], [0.42, 1.0], [0.46, 0.4], [0.52, 0],
    [0.12, 0], [0.15, 0.4], [0.13, 1.0], [0.08, 1.55], [-0.06, 1.95], [-0.15, 2.3], [-0.16, 2.6], [-0.1, 2.82],
    [-0.16, 2.95], [-0.3, 3.12], [-0.5, 3.3], [-0.74, 3.55], [-1.0, 3.8],
  ]
  const islands: XY[][] = [[[-0.3, 3.98], [0.02, 4.02], [0.02, 4.08], [-0.3, 4.06]]] // Cuba
  if (D) islands.push([[0.1, 3.94], [0.24, 3.94], [0.24, 4.0], [0.1, 4.0]], [[0.32, 3.92], [0.4, 3.92], [0.4, 3.97], [0.32, 3.97]])
  for (const shape of [MAP, ...islands]) {
    const ring = ccw(shape), y = -T - 0.03
    for (const [a, b, c] of earcut(ring)) {
      const A: V3 = [ring[a][0], y, ring[a][1] + Z0], B: V3 = [ring[b][0], y, ring[b][1] + Z0], C: V3 = [ring[c][0], y, ring[c][1] + Z0]
      red.tri(A, B, C) // counter-clockwise in (x, z) seen from -y faces -y
    }
  }
  {
    // the pool: on the plinth's top in front of the wrist, spreading to the right
    const z = Z0 + 0.02
    const pool: XY[] = D
      ? [[0.08, -0.5], [0.55, -0.5], [0.85, -0.62], [0.95, -0.8], [0.6, -0.86], [0.2, -0.84], [0.02, -0.7]]
      : [[0.08, -0.5], [0.55, -0.5], [0.9, -0.66], [0.6, -0.78], [0.05, -0.76]]
    const ring = ccw(pool) // counter-clockwise in (x, y) seen from +z faces up
    for (const [a, b, c] of earcut(ring)) red.tri([ring[a][0], ring[a][1], z], [ring[b][0], ring[b][1], z], [ring[c][0], ring[c][1], z])
  }
  if (D) {
    // the white plaque on the back of the wrist (p6), right of the crease seen from behind
    const yb = (x: number) => tb(x) + 0.02
    const x0 = -0.75, x1 = -0.2, z0 = Z0 + 0.95, z1 = Z0 + 1.4
    plaque.quad([x1, yb(x1), z0], [x0, yb(x0), z0], [x0, yb(x0), z1], [x1, yb(x1), z1])
  }

  const lit = (_p: V3, n: V3) => (n[1] < -0.5 ? 0.9 : 0.4)
  const parts = [
    { part: concrete, material: { ...finish('mao-concrete', 0xdcd8cf), floodlight: lit } },
    { part: red, material: { ...finish('mao-red', 0xb4473c), floodlight: lit } },
  ]
  if (D) parts.push({ part: plaque, material: { ...finish('mao-plaque', 0x8a7a5c), floodlight: lit } })
  return parts
}

const extras = { bearing: 90, osm: 'node/3273658965', footprint: [7.0, 5.0], height: 7.55 }
await finishModel(ID, 'Mão', build(false), extras)
await finishModel(ID, 'Mão', build(true), extras, 40000, true)
