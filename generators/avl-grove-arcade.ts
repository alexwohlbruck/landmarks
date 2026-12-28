/**
 * Grove Arcade (1926-29, Charles N. Parker), 1 Page Avenue, Asheville, North
 * Carolina — original procedural geometry, CC0-1.0.
 * bun generators/avl-grove-arcade.ts writes models/avl-grove-arcade.glb (low)
 * and .detail.glb (detail) from one builder. Uses `Face`, `band`, `settle`
 * and `save` from avl-city-hall.ts.
 *
 * Map frame: x east, y north, z up, metres. Anchor = centroid of OSM
 * way/202110622, -82.556618 35.595575; bearing -14.2 (its long axis). The
 * lions and ramps are at the north end, on Battle Square. y = 0 is the ground
 * at the south-west corner; the north end stands 5 m higher. Elevation 0.
 *
 * Identity, in order: the long low cream terracotta block with canted
 * corners under a tracery parapet with finials; the set-back upper block in
 * the middle (the base of a tower never built); the north front with its
 * raked wings, round arch and the two ramps to the roof; the winged lions at
 * the ramps' feet; the four round-arched entrances under 'GROVE' panels; the
 * two long skylights over the arcade.
 *
 * Evidence
 * - OSM way/202110622 (52.8 x 121 m) and the two building=roof ways on the
 *   south pavement, way/1305791470 and way/1305791471.
 * - USGS 3DEP lidar NC_Phase5_Buncombe_2017 (2017 flight), 0.5 m, read in
 *   this frame; z in this code = NAVD88 - 675.38, lowered by `settle` to the
 *   map's ground. MEASURED: roof 15.8, parapet 16.7; upper block 42.6 x
 *   31.6 m, roof 23.5, parapet 24.5; plant rooms 26.9, 26.0, 28.7; skylights
 *   16.7; ramps 7.9 to 11.9, their parapets 12.8 at the corners; raked roof
 *   12.5 to 15.8; canopies. The lidar sits 1.6 m south of the OSM outline;
 *   the model follows OSM.
 * - USGS NAIP: skylights, ramps, roof colour.
 * - Photos (Wikimedia Commons), openings scaled from them:
 *   "Grove Arcade, Asheville, NC.jpg" (w_lemay, CC BY-SA 2.0): north front;
 *   "Ramp, Grove Arcade, Asheville, NC.jpg" (w_lemay, CC BY-SA 2.0): ramp, lion;
 *   "Grove Arcade, Asheville, NC (46690365332).jpg", "(46743377721)": south
 *   front; "(46690369342)": west side; "(46690366242)": south-west corner;
 *   "(45827774655)": south-east corner; "(46690371452)": north-west corner;
 *   "(46690368752)": side entrance (all Warren LeMay, CC0);
 *   "Asheville, NC January 2020 - Grove Arcade.jpg" (chucka_nc, CC BY-SA
 *   2.0): the east side and the upper block from above.
 * - Published: 1926-29, Charles N. Parker (National Register).
 * - ESTIMATED: recess depths, mouldings, which shopfronts have awnings.
 * Night: the windows, shopfronts and entrances are lit; the skylights and
 * terracotta stay dark ("Asheville's Grove Arcade, December 2024.jpg", Bill
 * McMannis, CC BY 2.0).
 * - Doubts: the rail gates on the ramps and most reliefs are left out; the
 *   upper block's north face is taken to repeat its south face.
 */
import { Part, type V3 } from './mesh'
import { PALETTE, finish } from './palette'
import { block, cap, inset, lathe, parapetRoof, rect, walls, type XY } from './chi-aon-center'
import { Face, band, save, settle } from './avl-city-hall'
import { Pen, strokes } from './lettering'

const X = 26.4, YS = -60.6, YN = 53.3 // the body's walls
const ROOF = 15.8, TOP = 16.7, STRING = 15.45
const MID = -3.4 // the cross axis: side entrances and upper block
const FRONT = 56.6, OUT = 60.5 // north front, and the ramps' outer wall
/** The map stands y = 0 on the south-west corner (tools/terrain.ts check). */
const SETTLE = -2.1

/** The pavement beside each wall. */
const ground = (x: number, y: number) => {
  const k = (y + 60) / 120
  return (2.4 + 4.7 * k) * (1 - (x + X) / (2 * X)) + (4.3 + 3.1 * k) * ((x + X) / (2 * X))
}

function build(detail: boolean) {
  Face.lite = !detail
  const stone = new Part(), win = new Part(), green = new Part(), roof = new Part(), glass = new Part(), dark = new Part()
  const SEG = detail ? 14 : 9

  /** A slim upright moulding whose ends don't show: a front and two sides. */
  const rib = (f: Face, t0: number, t1: number, z0: number, z1: number, o: number, base = 0) => {
    f.panel(stone, t0, t1, z0, z1, o)
    stone.quad(f.P(t0, z0, base), f.P(t0, z0, o), f.P(t0, z1, o), f.P(t0, z1, base))
    stone.quad(f.P(t1, z0, o), f.P(t1, z0, base), f.P(t1, z1, base), f.P(t1, z1, o))
  }
  /** A glazed opening: green frame, `n` lights (one in the low model). */
  const glazed = (f: Face, t: number, w: number, z0: number, z1: number, n: number, out = 0) => {
    f.panel(green, t - w / 2, t + w / 2, z0, z1, out + 0.03)
    const e = 0.14, k = detail ? n : 1, p = (w - e) / k
    for (let i = 0; i < k; i++) f.panel(win, t - w / 2 + e + i * p, t - w / 2 + (i + 1) * p, z0 + e, z1 - e, out + 0.06)
  }
  const finial = (x: number, y: number, z: number, s = 1) =>
    lathe(stone, x, y, detail ? [[0.2 * s, z], [0.24 * s, z + 0.28 * s], [0.12 * s, z + 0.4 * s], [0, z + 0.75 * s]] : [[0.27 * s, z], [0, z + 0.8 * s]], detail ? 6 : 4, Math.PI / 4)
  /** The parapet over a bay: `n` tracery panels between posts with finials. */
  const tracery = (f: Face, t0: number, t1: number, z0: number, z1: number, n: number) => {
    const p = (t1 - t0) / n
    f.panel(roof, t0 + 0.05, t1 - 0.05, z0 + 0.12, z1 - 0.18, 0.03) // the shaded ground of the reliefs
    for (let i = 0; i < n; i++) {
      const a = t0 + i * p
      if (i || !detail) { const c = f.P(a, 0, -0.1); if (detail || z1 > 20) finial(c[0], c[1], z1) }
      if (!detail) continue
      if (i) f.box(stone, a - 0.11, a + 0.11, z0, z1, 0, 0.16)
      // the tracery: one bold V of leaning bars to a panel
      const m = a + p / 2, h = z1 - 0.2, l = z0 + 0.15
      for (const q of [-1, 1]) {
        const b = m + q * 0.12, c = m + q * p * 0.32, w = 0.075, o = 0.1
        f.poly(stone, [[b - w, l], [b + w, l], [c + w, h], [c - w, h]], o)
        stone.quad(f.P(b - w, l, 0), f.P(b - w, l, o), f.P(c - w, h, o), f.P(c - w, h, 0))
        stone.quad(f.P(b + w, l, o), f.P(b + w, l, 0), f.P(c + w, h, 0), f.P(c + w, h, o))
      }
    }
  }
  /** Pier between bays: a flat shaft from the pavement through the parapet. */
  const pier = (f: Face, t: number, z0: number, z1 = TOP, w = 0.62) => {
    f.box(stone, t - w / 2, t + w / 2, z0, z1 + 0.08, detail ? -0.15 : 0, 0.26, detail)
    if (detail) { rib(f, t - 0.13, t + 0.13, z0 + 5.5, z1 - 1.3, 0.38, 0.26); f.box(stone, t - 0.22, t + 0.22, 11.9, 12.35, 0.26, 0.5) }
    const c = f.P(t, 0, 0.05); finial(c[0], c[1], z1 + 0.08, detail ? 1.05 : 1.35)
  }
  const awning = (f: Face, t: number, w: number, z: number) => {
    const a = f.P(t - w / 2, z, 0.05), b = f.P(t + w / 2, z, 0.05), c = f.P(t + w / 2, z - 0.95, 1.35), d = f.P(t - w / 2, z - 0.95, 1.35)
    const lo = (p: V3): V3 => [p[0], p[1], p[2] - 0.3]
    dark.quad(d, c, b, a); dark.quad(lo(d), lo(c), c, d)
    if (detail) dark.quad(a, b, lo(c), lo(d)) // the underside
    dark.tri(a, lo(d), d); dark.tri(b, c, lo(c))
  }
  /** One bay: windows over a shopfront. `tall` is the uphill form, two storeys high. */
  const bay = (f: Face, t: number, w: number, lights: number, tall: boolean) => {
    const c = f.P(t, 0), g = ground(c[0], c[1]), n = lights
    const pitch = Math.min(1.72, w / n), ww = Math.min(1.1, pitch - 0.45)
    for (let i = 0; i < n; i++) {
      const u = t + (i - (n - 1) / 2) * pitch
      glazed(f, u, ww, 12.95, 15.05, 1)
      if (detail) f.panel(green, u - ww / 2, u + ww / 2, 13.95, 14.07, 0.08)
    }
    if (detail) {
      for (let i = 0; i <= n; i++) { const u = t + (i - n / 2) * pitch; rib(f, u - 0.1, u + 0.1, 12.75, 15.2, 0.14); f.box(stone, u - 0.17, u + 0.17, 12.4, 12.8, 0, 0.26) }
      f.box(stone, t - (n * pitch) / 2, t + (n * pitch) / 2, 12.7, 12.88, 0, 0.18)
    }
    const g4 = n === 1 ? 2 : 4
    if (tall) {
      glazed(f, t, w, g + 0.5, 11.4, g4)
      if (detail) f.panel(green, t - w / 2, t + w / 2, 9.65, 9.95, 0.09)
      awning(f, t, w, 9.75)
    } else {
      glazed(f, t, w, 9.45, 11.5, g4)
      if (detail) {
        f.panel(green, t - w / 2, t + w / 2, 10.4, 10.52, 0.09)
        f.box(stone, t - w / 2, t + w / 2, 9.2, 9.4, 0, 0.16)
        f.panel(roof, t - w / 2, t + w / 2, 8.35, 9.2, 0.03)
        const k = Math.max(2, Math.round(w / 1.0)) // the ribbed spandrel
        for (let i = 0; i <= k; i++) rib(f, t - w / 2 + (i * w) / k - 0.08, t - w / 2 + (i * w) / k + 0.08, 8.35, 9.2, 0.1)
      }
      glazed(f, t, w, g + 0.45, 8.1, g4)
      if (detail) f.panel(green, t - w / 2, t + w / 2, 6.85, 7.15, 0.09)
      awning(f, t, w, 7.1)
    }
  }
  const GROVE = (f: Face, z: number, cap: number) => { // the name over each entrance: Roman capitals in relief
    const p = new Pen()
    p.moveTo([0.78, 0.8]).cubicTo([0.6, 1.08], [0.02, 1.08], [0.02, 0.5], 5).cubicTo([0.02, -0.08], [0.62, -0.1], [0.8, 0.16], 5).lineTo([0.8, 0.45]).lineTo([0.52, 0.45])
    p.moveTo([1.1, 0]).lineTo([1.1, 1]).lineTo([1.42, 1]).cubicTo([1.8, 1], [1.8, 0.5], [1.42, 0.5], 5).lineTo([1.1, 0.5]); p.moveTo([1.42, 0.5]).lineTo([1.8, 0])
    p.circle([2.5, 0.5], 0.46, 0.5, 12)
    p.moveTo([3.15, 1]).lineTo([3.55, 0]).lineTo([3.95, 1])
    p.moveTo([4.8, 1]).lineTo([4.25, 1]).lineTo([4.25, 0]).lineTo([4.8, 0]); p.moveTo([4.25, 0.52]).lineTo([4.68, 0.52])
    strokes(stone, p.paths, { width: 0.15, depth: 0.12, place: (u: number, v: number, w: number) => f.P((u - 2.42) * cap, z + v * cap, w) })
  }
  /** Wall t0..t1 pierced by one deep round arch: rings, reveal, glazing and doors. */
  const entrance = (f: Face, t0: number, t1: number, g: number, r: number, spring: number, top: number, low = 0) => {
    const D = 1.5, SPLAY = 0.84, pts: XY[] = [[-r, g]]
    for (let i = 0; i <= SEG * 1; i++) pts.push([-r * Math.cos((i / SEG) * Math.PI), spring + r * Math.sin((i / SEG) * Math.PI)])
    pts.push([r, g])
    f.panel(stone, t0, -r, low, top, 0); f.panel(stone, r, t1, low, top, 0); f.panel(stone, -r, r, low, g, 0)
    for (let i = 0; i < pts.length - 1; i++) {
      const [a, za] = pts[i], [b, zb] = pts[i + 1]
      if (b - a > 1e-6) stone.quad(f.P(a, za), f.P(b, zb), f.P(b, top), f.P(a, top))
      // the reveal, splayed in to a smaller opening and drawn in the shaded tone
      const I = ([t, z]: XY): XY => [t * SPLAY, z <= spring ? z : spring + (z - spring) * SPLAY], ia = I(pts[i]), ib = I(pts[i + 1])
      roof.quad(f.P(a, za, 0), f.P(ia[0], ia[1], -D), f.P(ib[0], ib[1], -D), f.P(b, zb, 0))
      // the moulded ring
      const k = (r + 0.42) / r, R = ([t, z]: XY): XY => [t * k, z <= spring ? z : spring + (z - spring) * k]
      const A = R(pts[i]), B = R(pts[i + 1])
      stone.quad(f.P(a, za, 0.16), f.P(b, zb, 0.16), f.P(B[0], B[1], 0.16), f.P(A[0], A[1], 0.16))
      stone.quad(f.P(A[0], A[1], 0.16), f.P(B[0], B[1], 0.16), f.P(B[0], B[1], 0), f.P(A[0], A[1], 0))
      if (detail) stone.quad(f.P(b, zb, 0.16), f.P(a, za, 0.16), f.P(a, za, 0), f.P(b, zb, 0))
    }
    stone.quad(f.P(-r, g, 0), f.P(r, g, 0), f.P(r, g, -D), f.P(-r, g, -D))
    const d = new Face([f.c[0] - f.n[0] * D, f.c[1] - f.n[1] * D], f.n)
    glazing(d, g, r * SPLAY, spring)
  }
  /** The fanlight, the terracotta panel under it and the doors, across an opening of radius r. */
  const glazing = (d: Face, g: number, r: number, spring: number) => {
    const head = (e: number): XY[] => Array.from({ length: SEG + 1 }, (_, i) => [(r - e) * Math.cos((i / SEG) * Math.PI), spring + (r - e) * Math.sin((i / SEG) * Math.PI)] as XY)
    d.poly(green, [[-r, spring], [r, spring], ...head(0)], 0.02)
    d.poly(win, [[-(r - 0.2), spring + 0.15], [r - 0.2, spring + 0.15], ...head(0.2).slice(1, -1).filter(p => p[1] > spring + 0.15)], 0.05)
    d.box(stone, -r, r, spring - 0.95, spring, 0, 0.12) // terracotta panel between door and fanlight
    d.panel(green, -r, r, g, spring - 0.95, 0.02)
    for (const [a, b] of [[-r + 0.2, -r * 0.42], [-r * 0.36, -0.06], [0.06, r * 0.36], [r * 0.42, r - 0.2]] as XY[]) {
      d.panel(win, a, b, g + 0.35, g + 2.35, 0.05)
      if (spring - 1.1 > g + 2.85) d.panel(win, a, b, g + 2.6, spring - 1.1, 0.05) // no room over the uphill (east) doors
    }
    if (detail) for (const t of [-r * 0.36, r * 0.36]) d.panel(green, t - 0.08, t + 0.08, spring, spring + r * 0.88, 0.09)
  }

  // --- the body, canted at the corners ---------------------------------------
  const half: XY[] = [[19.4, YS], [22.6, -59.7], [25.5, -57], [X, -53.8], [X, 47.4], [25.5, 50.5], [22.4, 52.7], [20, YN]]
  const body: XY[] = [...half, ...half.map(([x, y]) => [-x, y] as XY).reverse()]
  const edge = (i: number) => {
    const a = body[i], b = body[(i + 1) % body.length], L = Math.hypot(b[0] - a[0], b[1] - a[1])
    return { L, f: new Face([(a[0] + b[0]) / 2, (a[1] + b[1]) / 2], [(b[1] - a[1]) / L, -(b[0] - a[0]) / L]), a, b }
  }
  parapetRoof(stone, roof, body, TOP, 0.5, TOP - ROOF)
  band(stone, body, STRING - 0.25, STRING, 0.28)
  if (detail) band(stone, body, TOP - 0.15, TOP + 0.02, 0.14)
  const arch = 3.0 // half an entrance bay
  for (let i = 0; i < body.length; i++) {
    const { L, f, a, b } = edge(i), north = i === 7
    if (i === 3 || i === 11 || i === 15) { // east, west and south, each with its entrance
      const at = i === 15 ? 0 : MID, g = ground(i === 15 ? 0 : i === 3 ? X : -X, at)
      const c: XY = i === 15 ? [0, YS] : [f.c[0], at], e = new Face(c, f.n)
      const ta = i === 15 ? -19.4 : i === 3 ? -53.8 - at : at - 47.4, tb = i === 15 ? 19.4 : i === 3 ? 47.4 - at : at + 53.8
      entrance(e, ta, tb, g, 2.5, 9.35, TOP)
      const n = i === 15 ? 3 : 8
      for (const s of [-1, 1]) {
        const end = s < 0 ? -ta : tb, p = (end - arch) / n
        for (let k = 0; k < n; k++) {
          const t = s * (arch + (k + 0.5) * p), y = e.P(t, 0)[1]
          bay(e, t, p - 1.0, 3, i === 3 ? y > -35 : i === 11 ? y > 11 : false)
          pier(e, s * (arch + k * p), 0)
          tracery(e, Math.min(t - p / 2, t + p / 2) + 0.31, Math.max(t - p / 2, t + p / 2) - 0.31, STRING + 0.05, TOP, 3)
        }
        pier(e, s * (end - 0.3), 0)
      }
      // over the arch: one, two and one windows, and the raised name panel
      for (const s of [-1, 1]) glazed(e, s * 2.05, 1.05, 12.95, 15.05, 1)
      glazed(e, 0, 2.2, 12.95, 15.05, 2)
      if (detail) for (const s of [-1, 1]) { e.box(stone, s * 1.4 - 0.14, s * 1.4 + 0.14, 11.9, 12.7, 0, 0.45); e.box(stone, s * 1.4 - 0.1, s * 1.4 + 0.1, 12.7, 15.2, 0, 0.14) }
      e.box(stone, -1.75, 1.75, STRING, 17.15, -0.5, 0.18, true)
      for (const s of [-1, 1]) { const q = e.P(s * 1.65, 0, -0.1); finial(q[0], q[1], 17.15) }
      e.panel(roof, -1.55, 1.55, STRING + 0.2, 16.95, 0.21)
      if (detail) { GROVE(new Face([e.c[0] + e.n[0] * 0.21, e.c[1] + e.n[1] * 0.21], e.n), 15.95, 0.62); tracery(e, -2.7, -1.75, STRING + 0.05, TOP, 1); tracery(e, 1.75, 2.7, STRING + 0.05, TOP, 1) }
      continue
    }
    stone.quad([...a, north ? 11 : 0], [...b, north ? 11 : 0], [...b, TOP], [...a, TOP])
    if (north) {
      for (const s of [-1, 1]) for (const t of [15.2, 17.6]) glazed(f, s * t, 1.5, 14.0, 15.1, 1)
      for (let t = -18; t <= 18.1; t += detail ? 3 : 9) if (Math.abs(t) > 5) { const c = f.P(t, 0, -0.1); finial(c[0], c[1], TOP) }
      continue
    }
    const wide = i === 1 || i === 13, up = a[1] > 40 // the corner's middle facet, and the corners over the ramps
    if (up) { glazed(f, 0, L * 0.5, 13.0, 15.05, 2); tracery(f, -L / 2 + 0.2, L / 2 - 0.2, STRING + 0.05, TOP, 2) }
    else { bay(f, 0, L - (wide ? 1.0 : 1.3), wide ? 2 : 1, false); tracery(f, -L / 2 + 0.2, L / 2 - 0.2, STRING + 0.05, TOP, 2) }
    pier(f, -L / 2 + 0.15, 0, TOP, 0.4)
  }

  // --- the skylights over the arcade, and the stair heads ------------------
  for (const [y0, y1] of [[14.6, 45], [-47.6, -22]]) {
    walls(stone, rect(-2.2, y0, 2.2, y1), ROOF, 16.3)
    const W = 2.2, R = 17.0
    glass.quad([-W, y1, 16.3], [-W, y0, 16.3], [0, y0, R], [0, y1, R])
    glass.quad([W, y0, 16.3], [W, y1, 16.3], [0, y1, R], [0, y0, R])
    glass.tri([-W, y0, 16.3], [W, y0, 16.3], [0, y0, R]); glass.tri([W, y1, 16.3], [-W, y1, 16.3], [0, y1, R])
    if (detail) for (let y = y0 + 1.5; y < y1 - 0.5; y += 1.52) for (const s of [-1, 1]) {
      const e: V3[] = [[s * W, y - 0.07, 16.36], [s * W, y + 0.07, 16.36], [0, y + 0.07, R + 0.06], [0, y - 0.07, R + 0.06]]
      if (s > 0) green.quad(e[0], e[1], e[2], e[3]); else green.quad(e[1], e[0], e[3], e[2])
    }
  }
  for (const [x0, y0, x1, y1, z] of [[-1.3, 48, 2.2, 51.2, 18.6], [-3.4, 12.4, 3.6, 14.4, 19.1], [0.6, -51, 5.8, -48.6, 18.8], [-13, -53, -8, -49.4, 18.4]])
    block(stone, roof, rect(x0, y0, x1, y1), ROOF, z, 0.15)

  // --- the upper block ---------------------------------------------------------
  const U: XY[] = rect(-21.3, -19.2, 21.3, 12.4), UT = 24.4
  walls(stone, U, ROOF, UT)
  parapetRoof(stone, roof, U, UT, 0.5, 0.9)
  band(stone, U, 23.0, 23.2, 0.25)
  for (let i = 0; i < 4; i++) {
    const a = U[i], b = U[(i + 1) % 4], L = Math.hypot(b[0] - a[0], b[1] - a[1])
    const f = new Face([(a[0] + b[0]) / 2, (a[1] + b[1]) / 2], [(b[1] - a[1]) / L, -(b[0] - a[0]) / L])
    const n = i % 2 ? 5 : 7, p = (L - 1.6) / n
    for (let k = 0; k < n; k++) {
      const t = (k - (n - 1) / 2) * p
      for (const s of [-1, 1]) {
        const u = t + s * 1.05, r = 0.72, sp = 20.35
        const arc = (e: number): XY[] => Array.from({ length: (detail ? 8 : 4) + 1 }, (_, j) => { const w = (j / (detail ? 8 : 4)) * Math.PI; return [u + (r + e) * Math.cos(w), sp + (r + e) * Math.sin(w)] as XY })
        if (detail) f.prism(stone, [[u - r - 0.22, sp - 0.2], [u + r + 0.22, sp - 0.2], ...arc(0.22)], 0, 0.14)
        if (detail) f.poly(green, [[u - r, 18.9], [u + r, 18.9], ...arc(0)], 0.17)
        f.poly(win, [[u - r + 0.12, 19.02], [u + r - 0.12, 19.02], ...arc(-0.12)], 0.2)
        glazed(f, u, 1.35, 16.4, 18.1, 1)
        if (detail) for (const q of [-0.6, 0, 0.6]) rib(f, u + q - 0.07, u + q + 0.07, 21.35, 23.0, 0.13)
      }
      if (detail) f.box(stone, t - 0.14, t + 0.14, 18.6, 23.0, 0, 0.18)
      tracery(f, t - p / 2 + 0.5, t + p / 2 - 0.5, 23.25, UT, detail ? 4 : 1)
    }
    // the middle bay stands a little proud and higher
    if (i % 2) { f.box(stone, -p / 2 - 0.4, p / 2 + 0.4, 23.2, 24.95, -0.5, 0.2, true); if (detail) tracery(new Face([f.c[0] + f.n[0] * 0.2, f.c[1] + f.n[1] * 0.2], f.n), -p / 2, p / 2, 23.45, 24.95, 4) }
  }
  block(stone, roof, rect(-9.8, -13, -2.6, 6.6), 23.5, 26.9, 0.2)
  block(stone, roof, rect(-2.6, -11.4, 3.6, -4.6), 23.5, 26.0, 0.2)
  block(stone, roof, rect(8, -13.4, 13.6, -9.6), 23.5, 28.7, 0.2)

  // --- the north front: raked wings, ramps, lions ---------------------------
  const PV = 4.5, RK = 21.4 // half the arched pavilion; where the rake meets the landing
  const rake = (x: number) => 15.95 - ((Math.abs(x) - PV) / (RK - PV)) * 3.15
  const G = 7.9, FOOT = 5.2, LAND = 19.6 // ramp from x = FOOT up to LAND
  const slope = (x: number) => G + 0.05 + ((Math.min(Math.abs(x), LAND) - FOOT) / (LAND - FOOT)) * (11.9 - G - 0.05)
  const nf = new Face([0, FRONT], [0, 1]), w0 = new Face([0, OUT], [0, 1])
  for (const s of [-1, 1]) {
    // t runs right as seen from outside: t = -x on the north face
    const q = (x0: number, z0: number, x1: number, z1: number): XY[] => s > 0 ? [[-x1, G], [-x0, G], [-x0, z0], [-x1, z1]] : [[x0, G], [x1, G], [x1, z1], [x0, z0]]
    nf.poly(stone, q(PV, rake(PV), RK, rake(RK)), 0)
    // coping, string and vertical ribs following the rake
    const strip = (o0: number, o1: number, out: number, back: boolean) => {
      const pts: XY[] = s > 0 ? [[-RK, rake(RK) + o0], [-PV, rake(PV) + o0], [-PV, rake(PV) + o1], [-RK, rake(RK) + o1]] : [[PV, rake(PV) + o0], [RK, rake(RK) + o0], [RK, rake(RK) + o1], [PV, rake(PV) + o1]]
      nf.prism(stone, pts, back ? -0.45 : 0, out, back)
    }
    strip(-0.12, 0.18, 0.22, true); strip(-1.15, -0.95, 0.2, false)
    nf.poly(roof, s > 0 ? [[-RK, rake(RK) - 0.95], [-PV, rake(PV) - 0.95], [-PV, rake(PV) - 0.12], [-RK, rake(RK) - 0.12]] : [[PV, rake(PV) - 0.95], [RK, rake(RK) - 0.95], [RK, rake(RK) - 0.12], [PV, rake(PV) - 0.12]], 0.03)
    if (s < 0) glazed(w0, 15.8, 1.7, 8.5, 10.1, 2)
    if (detail) for (let x = PV + 0.9; x < RK - 0.5; x += 0.9) if (x < 4.9 || x > 7.6) rib(nf, -s * x - 0.05, -s * x + 0.05, Math.max(slope(x) + 0.6, G + 5.4), rake(x) - 1.1, 0.09)
    // the raked roof behind it
    const R: V3[] = [[s * PV, YN, rake(PV) - 0.3], [s * PV, FRONT, rake(PV) - 0.3], [s * RK, FRONT, rake(RK) - 0.3], [s * RK, YN, rake(RK) - 0.3]]
    if (s > 0) roof.quad(R[0], R[3], R[2], R[1]); else roof.quad(R[0], R[1], R[2], R[3])
    const e = new Face([s * RK, (YN + FRONT) / 2], [s, 0])
    e.panel(stone, -(FRONT - YN) / 2, (FRONT - YN) / 2, 11, rake(RK) + 0.1, 0)
    // shop window beside the arch, and the pair above it
    glazed(nf, -s * 6.15, 2.9, 9.0, 11.35, 3)
    for (const x of [5.5, 7.0]) glazed(nf, -s * x, 0.9, 12.2, 14.0, 1)

    // the ramp and its landing round the corner
    const T = 0.55, w = new Face([0, OUT], [0, 1])
    const o: XY[] = [[LAND, OUT], [23.4, OUT], [25.4, 59.2], [X, 56.8], [X, 47.4]].map(([x, y]) => [s * x, y] as XY)
    const topAt = (x: number) => Math.abs(x) >= LAND ? 12.8 : Math.max(9.3, slope(x) + 0.95)
    const xs = [FOOT - 0.4, FOOT + 2.4, LAND]
    for (let k = 0; k < 2; k++) {
      const a = xs[k], b = xs[k + 1], za = topAt(a), zb = topAt(b)
      const poly: XY[] = s > 0 ? [[-b, 0], [-a, 0], [-a, za], [-b, zb]] : [[a, 0], [b, 0], [b, zb], [a, za]]
      w.poly(stone, poly, 0)
      const cp: XY[] = s > 0 ? [[-b, zb - 0.28], [-a, za - 0.28], [-a, za + 0.06], [-b, zb + 0.06]] : [[a, za - 0.28], [b, zb - 0.28], [b, zb + 0.06], [a, za + 0.06]]
      w.prism(stone, cp, -T - 0.05, 0.14, true)
      const iw = new Face([0, OUT - T], [0, -1])
      iw.poly(stone, s > 0 ? [[a, G - 1], [b, G - 1], [b, zb], [a, za]] : [[-b, G - 1], [-a, G - 1], [-a, za], [-b, zb]], 0)
      if (detail) for (let x = a + 0.7; x < b - 0.2; x += 0.95) rib(w, -s * x - 0.05, -s * x + 0.05, G - 0.4, topAt(x) - 0.45, 0.09)
    }
    const S: V3[] = [[s * FOOT, FRONT, G + 0.05], [s * FOOT, OUT - T, G + 0.05], [s * LAND, OUT - T, 11.9], [s * LAND, FRONT, 11.9]]
    if (s > 0) roof.quad(S[0], S[3], S[2], S[1]); else roof.quad(S[0], S[1], S[2], S[3])
    // the landing's shop: outer walls, parapet, floor
    const poly: XY[] = [...o, [s * 25.5, 50.5], [s * 22.4, 52.7], [s * 20, YN], [s * LAND, YN]]
    const ring = s > 0 ? poly.slice().reverse() : poly
    cap(roof, ring, 11.9)
    for (let k = 0; k < o.length - 1; k++) {
      const [a, b] = s > 0 ? [o[k + 1], o[k]] : [o[k], o[k + 1]], L = Math.hypot(b[0] - a[0], b[1] - a[1])
      const f = new Face([(a[0] + b[0]) / 2, (a[1] + b[1]) / 2], [(b[1] - a[1]) / L, -(b[0] - a[0]) / L])
      f.panel(stone, -L / 2, L / 2, 0, 12.8, 0)
      f.box(stone, -L / 2, L / 2, 12.5, 12.88, -T, 0.12, true)
      const back = new Face([f.c[0] - f.n[0] * T, f.c[1] - f.n[1] * T], [-f.n[0], -f.n[1]])
      back.panel(stone, -L / 2 + 0.2, L / 2 - 0.2, 11.9, 12.55, 0)
      if (k < 3) { // one shop window to a facet
        glazed(f, 0, L * 0.68, 8.0, 11.2, 2); awning(f, 0, L * 0.68, 11.0)
      } else for (const t of [-2.4, 2.4]) { glazed(f, t, 3.4, 7.6, 11.2, 3); awning(f, t, 3.4, 10.3) }
    }

    lion(stone, s, s * (FOOT + 0.25), OUT - 0.32, 9.36, detail)
  }
  { // the arched pavilion between the wings
    const f = new Face([0, FRONT + 0.3], [0, 1])
    entrance(f, -PV, PV, G, 2.4, 12.2, 16.3, 0)
    for (const s of [-1, 1]) {
      new Face([s * PV, FRONT - 1.5], [s, 0]).panel(stone, -1.8, 1.8, G, 16.3, 0)
      f.box(stone, s * 4.1 - 0.4, s * 4.1 + 0.4, G, 16.4, 0, 0.22)
      if (detail) f.box(stone, s * 3.1 - 0.12, s * 3.1 + 0.12, 9.6, 14.9, 0, 0.18)
      const c = f.P(s * 4.1, 0, 0), d = f.P(s * 1.85, 0, -0.1)
      finial(c[0], c[1], 16.4); finial(d[0], d[1], 17.0)
      if (detail) { tracery(f, s < 0 ? -3.7 : 1.95, s < 0 ? -1.95 : 3.7, 15.3, 16.3, 2); f.box(stone, s * 1.3 - 0.14, s * 1.3 + 0.14, 14.55, 15.0, 0, 0.4) }
    }
    f.box(stone, -PV, PV, 15.0, 15.2, 0, 0.32)
    f.box(stone, -PV - 0.1, PV + 0.1, 16.1, 16.34, -0.5, 0.15, true)
    f.box(stone, -1.95, 1.95, 15.2, 17.0, -0.5, 0.15, true)
    f.panel(roof, -1.75, 1.75, 15.4, 16.75, 0.18)
    if (detail) GROVE(new Face([0, FRONT + 0.48], [0, 1]), 15.75, 0.66)
    roof.quad([-PV, YN, ROOF], [PV, YN, ROOF], [PV, FRONT, ROOF], [-PV, FRONT, ROOF])
  }

  // --- the two market canopies on the south pavement --------------------------
  for (const [x0, x1, hi, lo] of [[-23.5, -6.9, 7.3, 6.2], [6.1, 22.7, 8.25, 7.3]]) {
    const ya = -61.6, yb = -65.4
    roof.quad([x0, yb, lo], [x1, yb, lo], [x1, ya, hi], [x0, ya, hi])
    dark.quad([x0, ya, hi - 0.12], [x1, ya, hi - 0.12], [x1, yb, lo - 0.12], [x0, yb, lo - 0.12])
    const f = new Face([(x0 + x1) / 2, yb], [0, -1]), h = (x1 - x0) / 2
    f.box(dark, -h, h, lo - 0.85, lo, -0.06, 0.02, true)
    for (const [x, n] of [[x0, -1], [x1, 1]]) {
      const P: V3[] = [[x, ya, hi], [x, ya, hi - 0.12], [x, yb, lo - 0.85], [x, yb, lo]]
      if (n < 0) dark.quad(P[0], P[1], P[2], P[3]); else dark.quad(P[3], P[2], P[1], P[0])
    }
    const n = detail ? 6 : 2
    for (let i = 0; i <= n; i++) { const x = x0 + 0.3 + ((x1 - x0 - 0.6) * i) / n; walls(dark, rect(x - 0.12, yb + 0.2, x + 0.12, yb + 0.44), 0, lo - 0.1) }
    if (detail) for (let x = x0 + 0.8; x < x1; x += 1.1) f.box(roof, x - (x0 + x1) / 2 - 0.05, x - (x0 + x1) / 2 + 0.05, lo - 0.02, lo + 0.06, -0.3, 0.04)
  }
  return { stone, win, green, roof, glass, dark }
}

/** A winged lion, seated upright and facing the entrance: x along its spine. */
function lion(p: Part, side: number, cx: number, cy: number, z: number, detail: boolean) {
  const K = 1.25 // a little over life, to read from the square
  const at = (u: number, v: number, w: number): V3 => [cx - side * u * K, cy + v * K, z + w * K]
  /** An ellipsoid, leaning by `a` in the lion's side plane. */
  const egg = (u: number, v: number, w: number, a: number, ru: number, rv: number, rw: number) => {
    const n = detail ? 10 : 5, m = detail ? 6 : 3, c = Math.cos(a), s = Math.sin(a)
    const V = (i: number, j: number): V3 => {
      const th = (i / n) * 2 * Math.PI, ph = (j / m) * Math.PI - Math.PI / 2
      const x = ru * Math.cos(ph) * Math.cos(th), y = rv * Math.cos(ph) * Math.sin(th), h = rw * Math.sin(ph)
      return at(u + x * c + h * s, v + y, w - x * s + h * c)
    }
    for (let i = 0; i < n; i++) for (let j = 0; j < m; j++) {
      const q = [V(i, j), V(i + 1, j), V(i + 1, j + 1), V(i, j + 1)]
      const T = (a: V3, b: V3, c: V3) => { if (Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]) > 1e-6 && Math.hypot(c[0] - b[0], c[1] - b[1], c[2] - b[2]) > 1e-6 && Math.hypot(a[0] - c[0], a[1] - c[1], a[2] - c[2]) > 1e-6) { if (side < 0) p.tri(a, b, c); else p.tri(a, c, b) } }
      T(q[0], q[1], q[2]); T(q[0], q[2], q[3])
    }
  }
  block(p, p, rect(cx - 0.95, cy - 0.42, cx + 0.95, cy + 0.42), z - 1.4, z + 0.12, 0.08)
  egg(-0.35, 0, 0.42, 0, 0.42, 0.33, 0.36) // haunches
  egg(-0.02, 0, 0.75, 0.45, 0.3, 0.27, 0.62) // the body, sloping up to the chest
  egg(0.24, 0, 1.4, 0.2, 0.3, 0.29, 0.34) // mane and head
  egg(0.5, 0, 1.36, 0, 0.17, 0.14, 0.13) // muzzle
  for (const v of [-0.17, 0.17]) {
    egg(0.3, v, 0.45, 0, 0.1, 0.1, 0.5) // forelegs
    if (detail) { egg(0.38, v, 0.12, 0, 0.17, 0.11, 0.09); egg(-0.05, v * 1.7, 0.15, 0, 0.3, 0.1, 0.1) }
  }
  // the wings: raised from the shoulder, their tips curled back
  const wing: XY[] = [[0.05, 0.75], [-0.35, 0.8], [-0.72, 1.12], [-0.86, 1.5], [-0.72, 1.76], [-0.45, 1.72], [-0.3, 1.45], [-0.02, 1.2]]
  for (const v of [-0.3, 0.3]) {
    const c: XY = [-0.38, 1.2]
    wing.forEach((a, i) => {
      const b = wing[(i + 1) % wing.length]
      for (const e of [-0.07, 0.07]) {
        const A = at(a[0], v + e, a[1]), B = at(b[0], v + e, b[1]), C = at(c[0], v + e * 1.6, c[1])
        if ((e > 0) === (side < 0)) p.tri(A, B, C); else p.tri(A, C, B)
      }
      const Q = [at(a[0], v - 0.07, a[1]), at(b[0], v - 0.07, b[1]), at(b[0], v + 0.07, b[1]), at(a[0], v + 0.07, a[1])]
      if (side < 0) p.quad(Q[0], Q[1], Q[2], Q[3]); else p.quad(Q[3], Q[2], Q[1], Q[0])
    })
  }
}

if (import.meta.main) {
  for (const detail of [false, true]) {
    const k = build(detail)
    const parts = [
      { part: k.stone, material: finish('avl-ga-cream-terracotta', 0xeee2c4) },
      { part: k.win, material: PALETTE.window },
      { part: k.green, material: finish('avl-ga-green-frames', 0x4d6f66) },
      { part: k.roof, material: finish('avl-ga-tan-roof', 0xc4b9a7) },
      { part: k.glass, material: PALETTE.glass },
      { part: k.dark, material: finish('avl-ga-awnings', 0x565c60) },
    ]
    settle(parts, SETTLE)
    await save('avl-grove-arcade', 'Grove Arcade', [35.595575, -82.556618], -14.2, parts, detail)
  }
}
