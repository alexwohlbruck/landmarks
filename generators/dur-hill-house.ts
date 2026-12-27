/**
 * John Sprunt Hill House, 900 South Duke Street, Durham, NC (Kendall and Taylor of
 * Boston, 1911-12), Spanish Colonial Revival, on the National Register since 1978:
 * procedural, CC0-1.0, no textures.
 *   bun generators/dur-hill-house.ts
 *
 * Frame: x toward Duke Street (east), y north, z up, metres, turned 2.75 degrees; the
 * origin is the area centroid of OSM way/297615449, whose address and L-shaped
 * outline match the nomination and the architects' plan. Heights are above the
 * ground at the foot of the south porch, the lowest on the map's terrain, and
 * stored 0.6 m higher (see Lifted).
 *
 * Identity: a white stuccoed house under a big red tile roof with four-foot eaves
 * on dark rafters; curvilinear Spanish gables rising from the wall, the front one
 * over an ornate little window; a three-arched porch whose middle bay stands on
 * paired columns under a scrolled parapet with cast cartouches; matching side
 * porches, the south one with a timber gable over the drive; pierced balustrades
 * round raised terraces on a cream basement; tall end chimneys; dark blinds.
 *
 * Plan: the architects' first-floor plan of 1911, photographed on show in the house,
 * scaled to NC OneMap orthophotos of 2017 and 2025; walls about 0.3 m.
 * Heights: no lidar covers Durham and none is published. They come from three
 * photos solved together on that plan, with each camera's height taken from the
 * terrain, about 0.25 m: eaves 8.05, ridge and deck 12.4, front gable 12.6, end
 * chimneys 13.7, porch parapet 5.8, window heads 4.25 and 7.8. The eave's shadow in the
 * two aerials gives 8.1 to 8.4 above the ground north of the house.
 * Estimated: floors 1.4 and terraces 0.95 from the steps; the two rear chimneys' height;
 * dormer heights (their plan is from the aerials); the bowed dining room's flat roof at
 * 9.2, from where it cuts the tile slope in the aerials.
 * Doubts: no open photo shows the north or west side, and trees hide the middle of
 * the south one. There the masses, chimneys and dormers come from the aerials, the
 * ground-floor openings from the 1911 plan simplified, and the upper windows repeat
 * the seen ones. The kitchen court lies about 0.6 m lower than the map's terrain shows,
 * so its basement doors are left out.
 *
 * Night: the windows; the lamps in the porch arches (detail) show in photos. No bare
 * metal: the copper gutters and pipes are dark and weathered. No large sheet of glass.
 * Left out: tile courses, the plaque, handrails, a small white hood at the kitchen's
 * west door seen only from above, planting, the garden pavilion (another building).
 *
 * Sources
 * - OSM (ODbL): way/297615449
 * - East front (camera fit): Warren LeMay, CC0
 *   https://www.flickr.com/photos/warrenlemay/49160972338/
 * - South side (camera fit): Warren LeMay, CC0
 *   https://www.flickr.com/photos/warrenlemay/49160975558/
 * - South side with the kitchen wing (camera fit): Warren LeMay, CC0
 *   https://www.flickr.com/photos/warrenlemay/49160976283/
 * - From the south-east: Warren LeMay, CC0
 *   https://www.flickr.com/photos/warrenlemay/49160973448/
 *   https://www.flickr.com/photos/warrenlemay/49160974533/
 * - Front porch close up: ironypoisoning, CC BY-SA 2.0
 *   https://www.flickr.com/photos/ironypoisoning/17769696850/
 * - The architects' plan and elevations of 1911, on show: ironypoisoning, CC BY-SA 2.0
 *   https://www.flickr.com/photos/ironypoisoning/17957654725/
 * - NC OneMap orthophotos, 2016-2019, 2020-2023 and 2024-2027: NC OneMap terms: free and unrestricted use
 *   https://services.nconemap.gov/secure/rest/services/Imagery/Orthoimagery_Latest/ImageServer
 * - National Register nomination: public record, cited for facts
 *   https://files.nc.gov/ncdcr/nr/DH0004.pdf
 * - North Carolina Architects & Builders, Kendall and Taylor: cited for facts
 *   https://ncarchitects.lib.ncsu.edu/people/P000504
 */
import { finish, PALETTE } from './palette'
import { Part, type V3 } from './mesh'
import { beam, block, box, emit, pane, poly, reveal, sheet, undersides, Wall, type Open, type P2 } from './dur-duke-memorial-church'

/** Main block walls, the axis of the front, eaves and ridge. */
const X0 = -0.8, X1 = 10.7, Y0 = -13.75, Y1 = 11.55, C = -1.1
const OV = 1.22, EZ = 8.05, RZ = 12.4, S = 0.6243, XR = (X0 + X1) / 2
/** Rear wing: south, west and north walls, and the west end of the projecting north part. */
const WS = -3.9, WW = -13.25, WN = 11, WB = -6.85
/** Floors: porches, terraces; the top of the cream basement; the heads of the ground-floor windows. */
const FL = 1.4, TR = 0.95, BA = 1.3, H1 = 4.25, H2 = 7.8
const UP: V3 = [0, 0, 1], DOWN: V3 = [0, 0, -1]

/** Heights of exactly 0 are the base. The map sets a model 0.3 m into its terrain, which also rises to the north: everything above the base stands this much higher, on longer walls, so that the terraces stay clear. */
export class Lifted extends Part {
  constructor(private lift: number) { super() }
  override tri(a: V3, b: V3, c: V3) {
    const s = (q: V3): V3 => [q[0], q[1], Math.abs(q[2]) < 0.001 ? 0 : Math.max(0, q[2] + this.lift)]
    super.tri(s(a), s(b), s(c))
  }
}

function build(D: boolean) {
  undersides(D)
  const part = () => new Lifted(0.6)
  const stucco = part(), tile = part(), glass = part(), dark = part(), stone = part(), cream = part()
  const flat = D ? part() : stucco, granite = D ? part() : stone, white = D ? part() : stucco, green = D ? part() : stone, wood = D ? part() : dark, lamp = part()
  const n = D ? 12 : 8
  const north = (y: number, x0: number, x1: number) => new Wall([x1, y], [x0, y])
  const south = (y: number, x0: number, x1: number) => new Wall([x0, y], [x1, y])
  const east = (x: number, y0: number, y1: number) => new Wall([x, y0], [x, y1])
  const west = (x: number, y0: number, y1: number) => new Wall([x, y1], [x, y0])

  /** A sash window with louvred blinds; `s` is the width of each blind, 0 for none. */
  const sash = (w: Wall, u: number, z0: number, z1: number, hw = 0.5, s = 0.45) => {
    if (!D) {
      if (s) pane(dark, w, { u, hw: hw + s, z0, zs: z1 }, 0.03)
      pane(glass, w, { u, hw, z0, zs: z1 }, s ? 0.06 : 0.04)
      return
    }
    if (s) for (const k of [-1, 1]) block(dark, w, u + k * (hw + s / 2 + 0.05) - s / 2, u + k * (hw + s / 2 + 0.05) + s / 2, z0, z1, 0, 0.07, 0, false)
    pane(white, w, { u, hw: hw + 0.05, z0, zs: z1 + 0.05 }, 0.02)
    const m = (z0 + z1) / 2
    pane(glass, w, { u, hw: hw - 0.05, z0: z0 + 0.06, zs: m - 0.04 }, 0.04)
    pane(glass, w, { u, hw: hw - 0.05, z0: m + 0.04, zs: z1 - 0.05 }, 0.04)
    block(stone, w, u - hw - 0.12, u + hw + 0.12, z0 - 0.14, z0, 0, 0.1, 0, false)
  }
  /** A stucco wall on its cream basement. */
  const wall = (w: Wall, top: number) => {
    sheet(cream, w, 0, w.len, 0, BA)
    sheet(stucco, w, 0, w.len, BA, top)
    if (D) block(cream, w, 0, w.len, BA - 0.14, BA + 0.04, 0, 0.08, 0.05, false)
  }
  const basement = (w: Wall, us: number[]) => { if (D) for (const u of us) pane(glass, w, { u, hw: 0.45, z0: 0.55, zs: 1.02 }, 0.03) }
  /** A cartouche: a shield with a small crown. */
  const shield = (w: Wall, u: number, z: number, h: number, o = 0.06) => {
    const q = h / 2, pts: P2[] = D
      ? [[0, -1], [0.3, -0.62], [0.52, -0.1], [0.5, 0.3], [0.2, 0.5], [0.14, 0.75], [0, 1], [-0.14, 0.75], [-0.2, 0.5], [-0.5, 0.3], [-0.52, -0.1], [-0.3, -0.62]]
      : [[0, -1], [0.55, 0], [0.4, 0.45], [0, 1], [-0.4, 0.45], [-0.55, 0]]
    const c = w.at(u, z, D ? o + 0.07 : o)
    pts.forEach((a, i) => { const b = pts[(i + 1) % pts.length]; poly(stone, [w.at(u + a[0] * q, z + a[1] * q, o), w.at(u + b[0] * q, z + b[1] * q, o), c], w.n) })
  }
  /** A pent of red tile with dark rafter ends, from the wall line `a` out to the eave line `b`. */
  const pent = (a: P2[], b: P2[], zt: number, ze: number) => {
    for (let i = 0; i < a.length - 1; i++) {
      const [p, q, r, s] = [a[i], a[i + 1], b[i + 1], b[i]], out: V3 = [(r[0] + s[0] - p[0] - q[0]) / 2, (r[1] + s[1] - p[1] - q[1]) / 2, 0]
      poly(tile, [[...p, zt], [...q, zt], [...r, ze], [...s, ze]], [out[0], out[1], 1])
      poly(D ? wood : tile, [[...s, ze], [...r, ze], [...r, ze - 0.14], [...s, ze - 0.14]], out)
      poly(wood, [[...s, ze - 0.14], [...r, ze - 0.14], [...q, ze + 0.1], [...p, ze + 0.1]], DOWN)
    }
    for (const [i, j] of [[0, 1], [a.length - 1, a.length - 2]]) { // the two ends
      const h: V3 = [a[i][0] - a[j][0], a[i][1] - a[j][1], 0]
      poly(wood, [[...a[i], zt], [...a[i], ze + 0.1], [...b[i], ze - 0.14], [...b[i], ze]], h)
    }
  }
  /** Rafter ends under an eave along `w`, which stands on the eave line. */
  const tails = (w: Wall, z: number, len: number, step = 1.65) => {
    if (!D) return
    const k = Math.round(w.len / step), r = len * S
    for (let i = 0; i <= k; i++) {
      const u = 0.2 + ((w.len - 0.4) * i) / k, a = w.at(u - 0.06, z - 0.32, -0.12), b = w.at(u + 0.06, z - 0.32, -0.12), c = w.at(u + 0.06, z - 0.32 + r * 0.55, -len), d = w.at(u - 0.06, z - 0.32 + r * 0.55, -len), up = (p: V3): V3 => [p[0], p[1], p[2] + 0.2]
      poly(wood, [a, b, c, d], DOWN); poly(wood, [a, b, up(b), up(a)], w.n)
      poly(wood, [a, d, up(d), up(a)], w.dir(-1, 0)); poly(wood, [b, c, up(c), up(b)], w.dir(1, 0))
    }
  }

  // ------------------------------------------------------------ walls
  const top = EZ + 0.55
  const E = east(X1, Y0, Y1), Sw = south(Y0, X0, X1), N = north(Y1, WB, X1), W = west(X0, Y0, WS)
  const wS = south(WS, WW, X0), wW = west(WW, WS, WN), wN = north(WN, WW, WB)
  for (const w of [E, Sw, N, W, wS, wW, wN]) wall(w, top)
  wall(west(WB, WN, Y1), top)
  const uE = (y: number) => y - Y0
  for (const k of [-1, 1]) {
    sash(E, uE(C + k * 9.85), 2.15, H1, 0.55, 0.55)
    sash(E, uE(C + k * 9.85), 5.95, H2, 0.55, 0.55)
    sash(E, uE(C + k * 5.2), 5.95, H2, 0.52, 0.45)
    if (D) sash(E, uE(C + k * 5.2), 2.15, H1, 0.52, 0.5)
  }
  if (D) for (const k of [-1, 0, 1]) sash(E, uE(C + k * 0.95), 6.1, H2, 0.42, 0); else sash(E, uE(C), 5.95, H2, 1.4, 0)
  for (const x of [5.4, 9.2]) for (const [z0, z1] of [[2.15, H1], [6.1, H2]]) { sash(Sw, x - X0, z0, z1, 0.45, 0.42); sash(N, X1 - x, z0, z1, 0.45, 0.42) }
  // sun room and the rooms over it
  for (const y of [-12, -9.4, -6.8]) { sash(W, WS - y, 2, H1, 0.8, 0); sash(W, WS - y, 6.1, H2, 0.45, y === -9.4 ? 0 : 0.42) }
  for (const x of [-11.6, -8.6]) for (const [z0, z1] of [[2.15, H1], [6.1, H2]]) sash(wS, x - WW, z0, z1, 0.45, 0.42)
  for (const x of [-11.4, -8.8]) for (const [z0, z1] of [[2.15, H1], [6.1, H2]]) sash(wN, WB - x, z0, z1, 0.45, 0.42)
  for (const x of [-4.4, -2.4]) { sash(N, X1 - x, 6.1, H2, 0.45, 0.42); if (x < -4) sash(N, X1 - x, 2.15, H1, 0.8, 0) }
  for (const y of [-1.4, 3.6, 8.4]) sash(wW, WN - y, 6.25, H2, 0.45, 0.42)
  basement(wS, [1.7, 4.7]); basement(wN, [2, 4.6]); basement(W, [2, 5, 8])

  // ------------------------------------------------------------ the great roof: one pitch all round a flat deck
  const e0 = X0 - OV, e1 = X1 + OV, s0 = Y0 - OV, n1 = Y1 + OV, ws = WS - OV, ww = WW - OV, wn = WN + OV, wb = WB - OV, r = XR - e0
  const z = EZ, R = RZ, ds = ws + r, dn = wn - r, dn1 = n1 - r, dw = ww + r
  const slope = (pts: V3[], hx: number, hy: number) => poly(tile, pts, [hx, hy, 1])
  slope([[e1, s0, z], [e1, n1, z], [XR, dn1, R], [XR, s0 + r, R]], 1, 0)
  slope([[e0, s0, z], [e1, s0, z], [XR, s0 + r, R]], 0, -1)
  slope([[e0, s0, z], [e0, ws, z], [XR, ds, R], [XR, s0 + r, R]], -1, 0)
  slope([[ww, ws, z], [e0, ws, z], [XR, ds, R], [dw, ds, R]], 0, -1)
  slope([[ww, ws, z], [ww, wn, z], [dw, dn, R], [dw, ds, R]], -1, 0)
  slope([[ww, wn, z], [wb, wn, z], [wb + r, dn, R], [dw, dn, R]], 0, 1)
  slope([[wb, wn, z], [wb, n1, z], [wb + r, dn1, R], [wb + r, dn, R]], -1, 0)
  slope([[wb, n1, z], [e1, n1, z], [XR, dn1, R], [wb + r, dn1, R]], 0, 1)
  poly(flat, [[dw, ds, R], [XR, ds, R], [XR, dn, R], [dw, dn, R]], UP)
  poly(flat, [[wb + r, dn, R], [XR, dn, R], [XR, dn1, R], [wb + r, dn1, R]], UP)
  // gutter and dark timber soffit
  const ring: P2[] = [[e0, s0], [e1, s0], [e1, n1], [wb, n1], [wb, wn], [ww, wn], [ww, ws], [e0, ws]]
  const inner: P2[] = [[X0, Y0], [X1, Y0], [X1, Y1], [WB, Y1], [WB, WN], [WW, WN], [WW, WS], [X0, WS]]
  ring.forEach((a, i) => {
    const j = (i + 1) % ring.length, b = ring[j], w = new Wall(a, b)
    poly(wood, [w.at(0, z), w.at(w.len, z), w.at(w.len, z - 0.18), w.at(0, z - 0.18)], w.n)
    poly(wood, [[...a, z - 0.18], [...b, z - 0.18], [...inner[j], z + 0.45], [...inner[i], z + 0.45]], DOWN)
    if (w.len > 3) tails(w, z, OV)
  })

  /** A curvilinear Spanish gable rising from the wall, with a tiled roof behind it. */
  const frontispiece = (w: Wall, u: number, hw: number, base: number, crest: number, win: boolean) => {
    const k = hw / 4.05, rr = 1.3 * Math.min(1, k * 1.25), zc = crest - rr, h = zc - base, half: P2[] = [[1, 0], [0.88, 0.08], [0.8, 0.32], [0.72, 0.56], [0.58, 0.66], [0.47, 0.8], [0.41, 0.98]]
    const m = D ? 7 : 4, arch: P2[] = Array.from({ length: m + 1 }, (_, i) => [rr * Math.cos((Math.PI * i) / m), zc + rr * Math.sin((Math.PI * i) / m)])
    const right: P2[] = half.map(([a, b]) => [a * hw, base + b * h]), line: P2[] = [...right.map(([a, b]): P2 => [-a, b]), ...arch.slice().reverse(), ...right.slice().reverse()].map(([a, b]) => [u + a, b])
    line.splice(right.length, 1, [u - rr, zc]); const l2 = line.filter((p, i) => !i || Math.abs(p[0] - line[i - 1][0]) > 1e-3)
    const zr = EZ + OV * S, back = 0.4
    sheet(stucco, w, u - hw, u + hw, zr - 0.1, l2)
    sheet(stucco, w, u - hw, u + hw, zr - 0.1, l2, [], -back, true)
    const edge = D ? white : stucco, o = D ? 0.08 : 0
    for (let i = 0; i < l2.length - 1; i++) {
      const [a, b] = [l2[i], l2[i + 1]], up = w.dir(-(b[1] - a[1]), Math.abs(b[0] - a[0]) + 0.001)
      poly(edge, [w.at(...a, o), w.at(...b, o), w.at(...b, -back), w.at(...a, -back)], up)
      if (D) poly(edge, [w.at(...a, o), w.at(...b, o), w.at(u + (b[0] - u) * 0.96, b[1] - 0.16, o), w.at(u + (a[0] - u) * 0.96, a[1] - 0.16, o)], w.n)
    }
    for (const s of [-1, 1]) poly(stucco, [w.at(u + s * hw, zr - 0.1, 0), w.at(u + s * hw, base, 0), w.at(u + s * hw, base, -back), w.at(u + s * hw, zr - 0.1, -back)], w.dir(s, 0))
    // tiled saddle running back into the main slope
    const ridge = zr + hw * S
    for (const s of [-1, 1]) poly(tile, [w.at(u, ridge, 0), w.at(u, ridge, -hw), w.at(u + s * hw, zr, 0)], w.dir(s, 1))
    if (!win) return
    const f = Math.max(k, 0.82), g: Open = { u, hw: 0.6 * f, z0: zr + 0.95 * f, zs: zr + 1.75 * f, rise: 0.28 * f, n: D ? 6 : 4 }
    pane(stone, w, { ...g, hw: g.hw + 0.16, z0: g.z0 - 0.16, zs: g.zs + 0.14 }, 0.04)
    pane(glass, w, g, 0.07)
    const t = g.zs + 0.32 * f, crown: P2[] = [[-1.05, 0], [1.05, 0], [1, 0.42], [0.62, 0.42], [0.34, 0.68], [0.2, 0.72], [0.12, 1.15], [0, 1.3], [-0.12, 1.15], [-0.2, 0.72], [-0.34, 0.68], [-0.62, 0.42], [-1, 0.42]]
    const c = w.at(u, t + 0.3 * f, 0.18)
    crown.forEach((a, i) => { const b = crown[(i + 1) % crown.length]; poly(stone, [w.at(u + a[0] * f, t + a[1] * f, 0.1), w.at(u + b[0] * f, t + b[1] * f, 0.1), c], w.n) })
    if (D) { block(dark, w, u - 0.03, u + 0.03, g.z0, g.zs + 0.25 * f, 0.07, 0.1, 0, false); block(stone, w, u - g.hw - 0.25, u + g.hw + 0.25, g.z0 - 0.3, g.z0 - 0.14, 0, 0.14) }
  }
  frontispiece(E, uE(C), 4.05, 9.8, 12.62, true)
  frontispiece(Sw, 5.25 - X0, 2.65, 9.95, 12.2, true)
  frontispiece(N, X1 - 1.9, 3.8, 9.8, 12.5, false)

  /** A small gabled tile dormer whose front stands on the wall line `w` at u. */
  const dormer = (w: Wall, u: number, hw: number, zb: number, zr: number, back: number) => {
    const ze = zr - hw * S, o = 0.3, h = hw + 0.25, zo = zr - h * S
    sheet(stucco, w, u - hw, u + hw, zb, [[u - hw, ze - 0.05], [u, zr - 0.05], [u + hw, ze - 0.05]])
    for (const s of [-1, 1]) {
      poly(stucco, [w.at(u + s * hw, zb), w.at(u + s * hw, ze), w.at(u + s * hw, ze, -back)], w.dir(s, 0))
      poly(tile, [w.at(u, zr, o), w.at(u, zr, -back), w.at(u + s * h, zo, -back), w.at(u + s * h, zo, o)], w.dir(s, 1))
      poly(wood, [w.at(u, zr, o), w.at(u + s * h, zo, o), w.at(u + s * h, zo - 0.14, o), w.at(u, zr - 0.14, o)], w.n)
      if (D) poly(wood, [w.at(u, zr - 0.14, o), w.at(u + s * h, zo - 0.14, o), w.at(u + s * h, zo - 0.14, 0), w.at(u, zr - 0.14, 0)], DOWN)
    }
    pane(glass, w, { u, hw: hw * 0.45, z0: zb + 0.35, zs: ze - 0.05 }, 0.05)
  }
  dormer(south(-2.95, WW, X0), -8 - WW, 1.5, 9.5, 11.5, 3.4)
  dormer(south(-2.95, WW, X0), -3.4 - WW, 1.5, 9.5, 11.5, 3.4)
  dormer(west(0.3, Y0, WS), WS + 7.1, 1.5, 9.4, 11.45, 3.3)
  dormer(north(10.3, WW, WB), WB + 7.5, 1.5, 9.2, 11.25, 3.4)
  if (D) {
    dormer(west(-12.7, WS, WN), WN - 4.1, 2.1, 9.1, 11.85, 4.6)
    box(green, -12.6, -10.2, 4.6, 6.4, 9.2, 11.3) // copper-roofed box beside the west dormer
  }

  // ------------------------------------------------------------ chimneys
  for (const [x0, x1, y0, y1] of [[6.55, 7.9, Y0 - 0.02, Y0 + 0.9], [6.2, 7.6, Y1 - 0.9, Y1 + 0.02], [-5.2, -4.2, 6.9, 8.3], [-1.45, -0.5, -1.3, 0.1]]) {
    const T = 13.72
    box(stucco, x0, x1, y0, y1, 8.8, T - (D ? 0.95 : 0), !D)
    if (!D) continue
    box(white, x0 - 0.05, x1 + 0.05, y0 - 0.05, y1 + 0.05, T - 0.95, T - 0.12, true, true)
    box(white, x0 - 0.09, x1 + 0.09, y0 - 0.09, y1 + 0.09, T - 0.12, T, true, true)
  }

  // ------------------------------------------------------------ the bowed dining room and the room over it
  {
    const m = D ? 10 : 6, R0 = 2.73, cx = -3.75, cy = -7.1 + R0, a0 = Math.asin(2.6 / R0), zt = 9.2
    const pts: P2[] = [[-6.7, WS], [-6.7, -5.2], ...Array.from({ length: m + 1 }, (_, i): P2 => { const a = -a0 + (2 * a0 * i) / m; return [cx + R0 * Math.sin(a), cy - R0 * Math.cos(a)] }), [X0, -5.2]]
    for (let i = 0; i < pts.length - 1; i++) { const w = new Wall(pts[i], pts[i + 1]); sheet(cream, w, 0, w.len, 0, BA); sheet(stucco, w, 0, w.len, BA, zt) }
    const ringTop: V3[] = [...pts, [X0, -3.1] as P2, [-6.7, -3.1] as P2].map((q) => [q[0], q[1], zt])
    poly(flat, ringTop, UP)
    poly(stucco, [[-6.7, WS, 8.6], [-6.7, -3.1, 8.6], [-6.7, -3.1, zt], [-6.7, WS, zt]], [-1, 0, 0])
    poly(stucco, [[X0, -5.2, 8.1], [X0, -3.1, 8.6], [X0, -3.1, zt], [X0, -5.2, zt]], [1, 0, 0])
    for (const k of D ? [-1, 0, 1] : [-1, 0, 1]) {
      const a = k * 0.72, q = 0.52, w = new Wall([cx + R0 * Math.sin(a) - q * Math.cos(a), cy - R0 * Math.cos(a) - q * Math.sin(a)], [cx + R0 * Math.sin(a) + q * Math.cos(a), cy - R0 * Math.cos(a) + q * Math.sin(a)])
      for (const [z0, z1] of [[2.15, H1], [6.1, H2]]) sash(w, w.len / 2, z0, z1, 0.45, 0)
    }
  }

  // ------------------------------------------------------------ the one-storey kitchen wing
  const K = { x0: -19.75, x1: WW, y0: -1.9, y1: 9.65, t: 5.95, d: 5.6 }
  {
    const ks = [south(K.y0, K.x0, K.x1), west(K.x0, K.y0, K.y1), north(K.y1, K.x0, K.x1)]
    for (const w of ks) {
      wall(w, K.t)
      sheet(stucco, w, 0, w.len, K.d, K.t, [], -0.35, true)
      poly(D ? white : stucco, [w.at(0, K.t), w.at(w.len, K.t), w.at(w.len, K.t, -0.35), w.at(0, K.t, -0.35)], UP)
    }
    poly(flat, [[K.x0, K.y0, K.d], [K.x1, K.y0, K.d], [K.x1, K.y1, K.d], [K.x0, K.y1, K.d]], UP)
    pent([[K.x1, K.y0], [K.x0, K.y0], [K.x0, K.y1], [K.x1, K.y1]], [[K.x1, K.y0 - 0.95], [K.x0 - 0.95, K.y0 - 0.95], [K.x0 - 0.95, K.y1 + 0.95], [K.x1, K.y1 + 0.95]], 5.1, 4.6)
    for (const u of [1.45, 3.4, 5.35]) sash(ks[0], u, 2.55, H1 - 0.05, 0.42, 0.4)
    for (const u of [2, 9.5]) sash(ks[1], u, 2.55, H1 - 0.05, 0.42, 0.4)
    for (const u of [1.6, 4.6]) sash(ks[2], u, 2.55, H1 - 0.05, 0.42, 0.4)
    basement(ks[0], [1.45, 3.4]); basement(ks[1], [2, 5.8])
    if (D) pane(wood, ks[1], { u: 5.8, hw: 0.55, z0: BA + 0.1, zs: 3.6 }, 0.04)
  }

  // ------------------------------------------------------------ porches
  const TH = 0.45
  /** A thick porch wall with arches through it; `side` closes its two ends. */
  const arcade = (w: Wall, u0: number, u1: number, z0: number, zt: number | P2[], holes: Open[], ceil: number) => {
    sheet(stucco, w, u0, u1, z0, zt, holes)
    sheet(stucco, w, u0, u1, z0, ceil, holes, -TH, true)
    for (const h of holes) reveal(stucco, w, h, 0, -TH, false)
  }
  /** Parapet back, coping, and scrolled stops at its ends. */
  const parapet = (w: Wall, u0: number, u1: number, deck: number, zt: number, stops: number[] = []) => {
    sheet(stucco, w, u0, u1, deck, zt, [], -0.3, true)
    const c = D ? white : stucco
    if (D) block(c, w, u0, u1, zt - 0.02, zt + 0.1, -0.36, 0.06, 0, false)
    else poly(c, [w.at(u0, zt), w.at(u1, zt), w.at(u1, zt, -0.3), w.at(u0, zt, -0.3)], UP)
    for (const u of stops) { block(c, w, u - 0.42, u + 0.42, zt - 0.3, zt + 0.24, -0.36, 0.07, 0, D); if (D) poly(c, [w.at(u - 0.42, zt - 0.3, -0.36), w.at(u + 0.42, zt - 0.3, -0.36), w.at(u + 0.42, zt + 0.24, -0.36), w.at(u - 0.42, zt + 0.24, -0.36)], [-w.n[0], -w.n[1], 0]) }
  }
  /** A pierced concrete balustrade with its chain of round holes, between piers. */
  const balustrade = (w: Wall, u0: number, u1: number, z0: number, zt: number, o0 = -0.24, piers: number[] = []) => {
    block(stone, w, u0, u1, z0, zt, o0, 0, 0, false)
    sheet(stone, w, u0, u1, z0, zt, [], o0, true)
    if (!D) return
    block(stone, w, u0, u1, zt - 0.12, zt + 0.03, o0 - 0.05, 0.05, 0, false)
    for (const u of piers) block(stone, w, u - 0.32, u + 0.32, z0, zt + 0.06, o0 - 0.05, 0.07, 0, false)
    const stops = [u0, ...piers.flatMap((u) => [u - 0.32, u + 0.32]), u1].sort((a, b) => a - b)
    for (let i = 0; i < stops.length; i += 2) {
      const L = stops[i + 1] - stops[i], k = Math.floor((L - 0.1) / 0.5)
      for (let j = 0; j < k; j++) { const u = stops[i] + L / 2 + (j - (k - 1) / 2) * 0.5, zc = (z0 + zt) / 2 - 0.02, q = 0.18
        poly(dark, Array.from({ length: 6 }, (_, a): V3 => w.at(u + q * Math.cos((Math.PI * a) / 3), zc + q * 1.15 * Math.sin((Math.PI * a) / 3), 0.012)), w.n) }
    }
  }
  const PX = 15.7, PH = 7.95, BX = 16.5, BH = 3.1, PT = 5.78, DK = 5.3, CE = 4.75
  { // front porch
    const ya = C - PH, yb = C + PH, F = east(PX, ya, yb), G = east(BX, C - BH, C + BH)
    const side: Open = { u: 0, hw: 1.35, z0: FL, zs: 2.72, rise: 1.35, n }
    for (const [a, b] of [[0, PH - BH], [PH + BH, 2 * PH]]) sheet(cream, F, a, b, 0, FL)
    arcade(F, 0, PH - BH, FL, PT, [{ ...side, u: PH - 5.2 }], CE)
    arcade(F, PH + BH, 2 * PH, FL, PT, [{ ...side, u: PH + 5.2 }], CE)
    for (const [w, u] of [[south(ya, X1, PX), 2.55], [north(yb, X1, PX), PX - X1 - 2.55]] as [Wall, number][]) {
      arcade(w, 0, w.len, FL, PT, [{ ...side, u }], CE); sheet(cream, w, 0, w.len, 0, FL)
      parapet(w, 0, w.len, DK, PT)
      balustrade(w, u - 1.35, u + 1.35, FL, FL + 0.82, -0.3)
    }
    for (const s of [-1, 1]) {
      balustrade(F, PH + s * 5.2 - 1.35, PH + s * 5.2 + 1.35, FL, FL + 0.82, -0.3)
      parapet(F, s < 0 ? 0 : PH + BH, s < 0 ? PH - BH : 2 * PH, DK, PT, [s < 0 ? 0.42 : 2 * PH - 0.42])
      if (D) shield(F, PH + s * 7.25, 3.95, 0.95)
      // ends of the front wall behind the paired columns
      const e = PH + s * BH
      poly(stucco, [F.at(e, FL), F.at(e, CE), F.at(e, CE, -TH), F.at(e, FL, -TH)], F.dir(-s, 0))
    }
    // centre bay on paired columns
    const u0 = 0, u1 = 2 * BH, crest: P2[] = (D
      ? [[-1, 6.2], [-0.76, 6.2], [-0.68, 6.02], [-0.52, 6.02], [-0.34, 6.2], [-0.2, 6.32], [-0.15, 6.55], [0, 6.66], [0.15, 6.55], [0.2, 6.32], [0.34, 6.2], [0.52, 6.02], [0.68, 6.02], [0.76, 6.2], [1, 6.2]]
      : [[-1, 6.2], [-0.72, 6.05], [-0.5, 6.05], [-0.18, 6.35], [0, 6.66], [0.18, 6.35], [0.5, 6.05], [0.72, 6.05], [1, 6.2]]).map(([a, b]) => [BH + a * BH, b - 0.2])
    const holes: Open[] = [{ u: BH, hw: 1.42, z0: 3, zs: 3, rise: 1.42, n }]
    if (D) for (const s of [-1, 1]) holes.push({ u: BH + s * 2.22, hw: 0.22, z0: 3, zs: 3.1, rise: 0.4, n: 6 })
    arcade(G, u0, u1, 3, crest, holes, CE)
    sheet(stucco, G, u0, u1, DK, crest, [], -0.4, true)
    for (let i = 0; i < crest.length - 1; i++) poly(D ? white : stucco, [G.at(...crest[i], D ? 0.05 : 0), G.at(...crest[i + 1], D ? 0.05 : 0), G.at(...crest[i + 1], -0.4), G.at(...crest[i], -0.4)], G.dir(crest[i][1] - crest[i + 1][1], crest[i + 1][0] - crest[i][0]))
    for (const s of [-1, 1]) {
      const y = C + s * BH
      poly(stucco, [[PX - 0.3, y, 3], [BX, y, 3], [BX, y, 6.0], [PX - 0.3, y, 6.0]], [0, s, 0])
      poly(stucco, [[PX - TH, y, 3], [BX, y, 3], [BX, y, CE], [PX - TH, y, CE]], [0, -s, 0])
      poly(D ? white : stucco, [[PX - 0.3, y, 6.0], [BX, y, 6.0], [BX, y - s * 0.3, 6.0], [PX - 0.3, y - s * 0.3, 6.0]], UP)
      poly(stucco, [[PX - 0.3, y - s * 0.3, DK], [BX, y - s * 0.3, DK], [BX, y - s * 0.3, 6.0], [PX - 0.3, y - s * 0.3, 6.0]], [0, -s, 0])
      poly(stucco, [G.at(BH + s * BH, 3), G.at(BH + s * (D ? 2.44 : 1.42), 3), G.at(BH + s * (D ? 2.44 : 1.42), 3, -TH), G.at(BH + s * BH, 3, -TH)], DOWN)
      for (const c of [1.72, 2.76]) {
        const yy = C + s * c, xx = BX - 0.3, k = D ? 12 : 6, ring = (zz: number, q: number): V3[] => Array.from({ length: k }, (_, i) => [xx + q * Math.cos((2 * Math.PI * i) / k), yy + q * Math.sin((2 * Math.PI * i) / k), zz])
        stucco.loft([ring(FL + 0.2, 0.31), ring(2.72, 0.27)])
        box(stone, xx - 0.38, xx + 0.38, yy - 0.38, yy + 0.38, 2.72, 3, true, true)
        box(stone, xx - 0.38, xx + 0.38, yy - 0.38, yy + 0.38, FL, FL + 0.2)
      }
      shield(G, BH + s * 2.25, 4.75, D ? 1.2 : 1.3)
    }
    shield(G, BH, 5.82, D ? 1.35 : 1.5, 0.1)
    poly(flat, [[X1, ya, DK], [PX, ya, DK], [PX, yb, DK], [X1, yb, DK]], UP)
    poly(flat, [[PX, C - BH, DK], [BX, C - BH, DK], [BX, C + BH, DK], [PX, C + BH, DK]], UP)
    if (D) { poly(white, [[X1, ya, CE], [PX, ya, CE], [PX, yb, CE], [X1, yb, CE]], DOWN); poly(white, [[PX, C - BH, CE], [BX, C - BH, CE], [BX, C + BH, CE], [PX, C + BH, CE]], DOWN) }
    for (const s of [-1, 1]) { const y = C + s * PH, q = C + s * BH, o = 1.05
      pent([[X1, y], [PX, y], [PX, q]], [[X1, y + s * o], [PX + o, y + s * o], [PX + o, q]], 4.9, 4.33)
      if (D) tails(s < 0 ? east(PX + o, y - o, q) : east(PX + o, q, y + o), 4.33, o, 1.2) }
    sheet(stone, E, uE(ya) + 0.02, uE(yb) - 0.02, FL, CE, [], 0.012) // shaded wall behind the arches
    // floor, its cream edge, and the glazed door
    box(cream, X1, BX + 0.1, C - BH - 0.1, C + BH + 0.1, 0, FL - 0.02, false)
    poly(tile, [[X1, ya, FL], [PX, ya, FL], [PX, yb, FL], [X1, yb, FL]], UP)
    poly(tile, [[PX, C - BH - 0.1, FL], [BX + 0.1, C - BH - 0.1, FL], [BX + 0.1, C + BH + 0.1, FL], [PX, C + BH + 0.1, FL]], UP)
    pane(wood, E, { u: uE(C), hw: 1.5, z0: FL, zs: 4.3 }, 0.04)
    pane(glass, E, { u: uE(C), hw: D ? 0.5 : 1.0, z0: FL + (D ? 0.35 : 0.2), zs: D ? 3.45 : 4.1 }, 0.07)
    if (D) { for (const s of [-1, 1]) pane(glass, E, { u: uE(C) + s * 1.0, hw: 0.26, z0: FL + 0.9, zs: 3.45 }, 0.07); pane(glass, E, { u: uE(C), hw: 1.26, z0: 3.62, zs: 4.12 }, 0.07) }
  }
  { // lower terrace and the granite steps
    const x1 = 19.5, h = 7.9, a = C - h, b = C + h
    for (const w of [south(a, PX, x1), north(b, PX, x1), east(x1, a, C - 5.5), east(x1, C + 5.5, b)]) {
      sheet(cream, w, 0, w.len, 0, TR)
      block(stone, w, 0, w.len, TR, TR + 0.62, -0.5, 0.04, 0, false); sheet(stone, w, 0, w.len, TR, TR + 0.62, [], -0.5, true)
    }
    poly(tile, [[PX, a, TR], [x1, a, TR], [x1, b, TR], [PX, b, TR]], UP)
    for (const s of [-1, 1]) { const w = s < 0 ? north(C - 5.5, x1 - 0.5, x1) : south(C + 5.5, x1 - 0.5, x1); sheet(stone, w, 0, 0.5, TR, TR + 0.62) }
    const flight = (x: number, k: number, hw: number, z0: number, rise: number, run: number) => { for (let i = 0; i < k; i++) box(granite, x - 0.2, x + run * (k - i), C - hw, C + hw, i ? z0 + rise * i : 0, z0 + rise * (i + 1)) }
    if (D) { flight(x1, 4, 5.5, 0.35, 0.15, 0.36); flight(BX + 0.1, 2, 2.6, TR, 0.15, 0.36) } else { flight(x1, 2, 5.5, 0.35, 0.3, 0.7); flight(BX + 0.1, 1, 2.6, TR, 0.22, 0.6) }
  }
  { // side porches: the south one carries the porte-cochere gable over the drive
    const px0 = -0.6, px1 = 4.4, sp = 5.12, dk = 4.75, ce = 4.35
    for (const s of [-1, 1]) {
      const yo = s < 0 ? -18.8 : 16.6, yi = s < 0 ? Y0 : Y1, lo = Math.min(yo, yi), hi = Math.max(yo, yi)
      const hole: Open = { u: 0, hw: 1.35, z0: FL, zs: 2.45, rise: 1.35, n }
      for (const w of [east(px1, lo, hi), west(px0, lo, hi)]) {
        const u = w.n[0] > 0 ? (s < 0 ? 2.75 : w.len - 2.75) : s < 0 ? w.len - 2.75 : 2.75
        arcade(w, 0, w.len, BA, sp, [{ ...hole, u }], ce); sheet(cream, w, 0, w.len, 0, BA)
        parapet(w, 0, w.len, dk, sp, [s * w.n[0] < 0 ? 0.42 : w.len - 0.42])
        if (w.n[0] < 0) balustrade(w, u - 1.35, u + 1.35, FL, FL + 0.8, -0.3)
      }
      const w = s < 0 ? south(yo, px0, px1) : north(yo, px0, px1)
      arcade(w, 0, 5, BA, sp, [{ ...hole, u: 2.5, z0: BA }], ce); parapet(w, 0, 5, dk, sp)
      for (const [a, b] of [[0, 1.15], [3.85, 5]]) { sheet(cream, w, a, b, 0, BA) }
      for (const [u, d] of [[1.15, 1], [3.85, -1]]) poly(cream, [w.at(u, 0), w.at(u, BA), w.at(u, BA, -1.6), w.at(u, 0, -1.6)], w.dir(d, 0))
      poly(flat, [[px0, lo, dk], [px1, lo, dk], [px1, hi, dk], [px0, hi, dk]], UP)
      if (D) poly(white, [[px0, lo, ce], [px1, lo, ce], [px1, hi, ce], [px0, hi, ce]], DOWN)
      const fy0 = s < 0 ? yo + 1.6 : lo, fy1 = s < 0 ? hi : yo - 1.6
      poly(tile, [[px0, fy0, FL], [px1, fy0, FL], [px1, fy1, FL], [px0, fy1, FL]], UP)
      for (const [a, b] of [[px0, px0 + 1.15], [px1 - 1.15, px1]]) poly(tile, [[a, Math.min(yo, yo - s * 1.6), FL], [b, Math.min(yo, yo - s * 1.6), FL], [b, Math.max(yo, yo - s * 1.6), FL], [a, Math.max(yo, yo - s * 1.6), FL]], UP)
      const k = s < 0 ? (D ? 7 : 3) : D ? 3 : 2, b0 = s < 0 ? -0.3 : 0.8, h = (FL - b0) / k // the ground is higher at the north porch
      for (let i = 0; i < k; i++) block(granite, w, 1.15, 3.85, i ? b0 + h * i : -0.6, b0 + h * (i + 1), -1.62, 0.2 - (1.8 / k) * i, 0, false)
      pane(wood, s < 0 ? Sw : N, { u: s < 0 ? 1.9 - X0 : X1 - 1.9, hw: 1.15, z0: FL, zs: 4.1 }, 0.04)
      pane(glass, s < 0 ? Sw : N, { u: s < 0 ? 1.9 - X0 : X1 - 1.9, hw: 0.9, z0: FL + 0.2, zs: 3.9 }, 0.07)
      const o = 0.95
      if (s > 0) pent([[px1, yi], [px1, yo], [px0, yo], [px0, yi]], [[px1 + o, yi], [px1 + o, yo + o], [px0 - o, yo + o], [px0 - o, yi]], 4.45, 3.95)
      else {
        pent([[px1, yi], [px1, yo]], [[px1 + o, yi], [px1 + o, yo]], 4.45, 3.95); pent([[px0, yo], [px0, yi]], [[px0 - o, yo], [px0 - o, yi]], 4.45, 3.95)
        // timber gable: tiled slopes on brackets, open below
        const gx = 1.9, gw = 3.45, zr = 5.75, ze = 4.1, y0 = yo - 1.75, y1 = yo - 0.001
        for (const q of [-1, 1]) {
          const e = gx + q * gw
          poly(tile, [[gx, y0, zr], [gx, y1, zr], [e, y1, ze], [e, y0, ze]], [q, 0, 1.5])
          poly(wood, [[gx, y0, zr - 0.16], [gx, y1, zr - 0.16], [e, y1, ze - 0.16], [e, y0, ze - 0.16]], [-q, 0, -1.5])
          poly(wood, [[gx, y0, zr], [e, y0, ze], [e, y0, ze - 0.16], [gx, y0, zr - 0.16]], [0, -1, 0])
          poly(wood, [[e, y0, ze], [e, y1, ze], [e, y1, ze - 0.16], [e, y0, ze - 0.16]], [q, 0, 0])
          const bx = gx + q * 1.95
          beam(wood, [bx - 0.12, yo, 3.2], [bx - 0.12, y0 + 0.2, 4.75], [1, 0, 0], 0.24, 0.26)
          if (D) { beam(wood, [bx - 0.12, yo, 4.75], [bx - 0.12, y0, 4.75], [1, 0, 0], 0.24, 0.22); block(stone, w, bx - px0 - 0.2, bx - px0 + 0.2, 2.95, 3.2, 0, 0.3) }
        }
        sheet(stucco, w, 0, 5, sp, [[0, sp], [1.4, sp], [2.5, 5.6], [3.6, sp], [5, sp]])
        poly(stucco, [w.at(1.4, sp, -0.02), w.at(3.6, sp, -0.02), w.at(2.5, 5.6, -0.02)], [0, 1, 0])
        beam(wood, [gx - 1.95, y0 + 0.15, 4.75], [gx + 1.95, y0 + 0.15, 4.75], [0, 1, 0], 0.2, 0.2)
      }
    }
  }
  // ------------------------------------------------------------ side terraces and their balustrades
  for (const s of [-1, 1]) {
    const yo = s < 0 ? -18 : 15.8, yi = s < 0 ? Y0 : Y1, yp = C + s * PH, xi = 4.4, xo = 15
    const face = s < 0 ? south(yo, xi, xo) : north(yo, xi, xo), end = s < 0 ? east(xo, yo, yp) : east(xo, yp, yo)
    for (const w of [face, end]) { sheet(cream, w, 0, w.len, 0, TR); balustrade(w, 0, w.len, TR, TR + 0.9, -0.26, w === face ? [0.32, 3.7, 7.1, w.len - 0.32] : s < 0 ? [0.32, w.len - 0.32] : [0.32, w.len - 0.32]) }
    if (D && s < 0) pane(dark, face, { u: 5.3, hw: 0.8, z0: 0.3, zs: 0.8 }, 0.02)
    const q = (x0: number, x1: number, a: number, b: number) => poly(tile, [[x0, Math.min(a, b), TR], [x1, Math.min(a, b), TR], [x1, Math.max(a, b), TR], [x0, Math.max(a, b), TR]], UP)
    q(xi, xo, yo, yi); q(X1, xo, yi, yp)
  }
  if (D) { // copper downpipes with their big ornamental ties
    for (const [w, u] of [[E, 0.75], [E, E.len - 0.75], [Sw, Sw.len - 0.12], [wS, 0.3]] as [Wall, number][]) {
      block(dark, w, u - 0.05, u + 0.05, w === wS ? 6 : 0.2, 7.2, 0.05, 0.15, 0, false)
      beam(dark, w.at(u - 0.05, 7.2, 0.05), w.at(u - 0.05, z - 0.2, OV - 0.1), w.dir(1, 0), 0.1, 0.1, false)
      for (const h of [4.3, 6.9]) if (w !== wS || h > 6) block(dark, w, u - 0.24, u + 0.24, h, h + 0.13, 0, 0.17, 0, false)
    }
    // hanging lanterns in the three arches of the front porch
    for (const y of [C - 5.2, C, C + 5.2]) box(lamp, 13.2, 13.5, y - 0.15, y + 0.15, 4.35, 4.7, true, true)
  }
  return { stucco, tile, glass, dark, stone, cream, flat, granite, white, green, wood, lamp }
}

if (import.meta.main) {
  for (const D of [false, true]) {
    const q = build(D)
    emit('dur-hill-house', 'John Sprunt Hill House', [
      { part: q.stucco, material: finish('white-stucco', 0xf1ede4) },
      { part: q.tile, material: finish('red-tile', 0xc0664e, 0.9) },
      { part: q.glass, material: PALETTE.window },
      { part: q.dark, material: finish('dark-blinds', 0x4a5358) },
      { part: q.stone, material: finish('cast-stone', 0xb3aa98) },
      { part: q.cream, material: finish('cream-basement', 0xe8d9b0) },
      ...(D ? [
        { part: q.flat, material: finish('flat-roof', 0xd4d2cb) },
        { part: q.granite, material: finish('grey-granite', 0xcfcfcb) },
        { part: q.white, material: finish('grey-trim', 0xdcdad3) },
        { part: q.green, material: PALETTE.copper },
        { part: q.wood, material: finish('dark-timber', 0x5d4c42) },
        { part: q.lamp, material: finish('neon-lantern', 0xe8d9b4) },
      ] : []),
    ], { osm: 'way/297615449', bearing: 2.75, height: 14.32 }, D)
  }
}
