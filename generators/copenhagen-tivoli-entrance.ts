/**
 * The main entrance of Tivoli Gardens (Tivolis hovedindgang) on Vesterbrogade,
 * Copenhagen, 1890: a round-arched gateway of terracotta and brick under a
 * four-sided dome of coloured tiles, low links with a side gate each, and two
 * hip-roofed pavilions around a forecourt, all outlined in rows of bulbs.
 *
 * One building: gateway, links and pavilions join above ground and share one
 * OSM outline. The hall against the east pavilion (way/698100289), the food
 * hall in the west and the oval ticket pods behind are separate and left out.
 *
 * Frame: origin inside OSM way/28463477 (12.565611, 55.674668), +y to
 * Vesterbrogade, +x to the east pavilion; bearing 327.75.
 *
 * Measured: plan from OSM way/28463477 (ODbL); heights and bays from photos 1
 * and 2 below, whose cameras were solved against that plan. Both look from
 * the street side, so heights are good to about 0.4 m: lower cornice 4.95,
 * upper cornice 9.25, pavilion ridge 12.3, crest of the arch 10.75, platform
 * on the dome 13.5, flagpole 19.3. The plan was made symmetrical about the
 * gateway (OSM and the photos disagree on its axis by up to 1 m).
 * Published: the year 1890 (Wikidata Q64706688 and Commons).
 * Estimated: depth of the dome and piers, the passage walls and their dark
 * doors, the ornament of the vault, the courtyard fronts' exact spacing, the
 * back slopes of the roofs. Plain because no photo shows them: the pavilions'
 * garden fronts and outer sides.
 * Left out: all lettering (the name panel is plain, the sign on the dome is
 * its bare railing), flags, shop signs and posters, the movable iron gates,
 * the advertising columns and planters in the forecourt, season decorations.
 *
 * Ground: nearly level. Walls and pedestals run FOOT further down, and doors
 * and sills are set on the ground the map draws.
 *
 * Bulbs: each row and arch as the dusk photos show it, clear of columns, caps
 * and figures; the shop arches of the street fronts were narrowed to their
 * width in photo 11 for that, and the canopy set at the spring of its arch.
 *
 * Night: photo 13 (dusk) shows bulbs along both cornices, the
 * links, every arch and the ribs of the dome, bright shop windows and a warm
 * glow on the fronts beside them; 14 and 15 agree. The unphotographed sides
 * get only a trace. The roof lights are dark there and stay dark.
 *
 * Photos:
 *   Tivoli Gardens 4 (European Commission, CC BY 4.0)
 *     https://commons.wikimedia.org/wiki/File:Tivoli_Gardens_4.jpg
 *   Tivoli entrance (1) (Jun Kwang Han from Singapore, Singapore, CC BY-SA 2.0)
 *     https://commons.wikimedia.org/wiki/File:Tivoli_entrance_(1).jpg
 *   Tivoli Gardens - entrance (Heather Cowper from Bristol, UK, CC BY 2.0)
 *     https://commons.wikimedia.org/wiki/File:Tivoli_Gardens_-_entrance.jpg
 *   Tivoli Gardens Entrance Copenhagen (Vintage Fan 5678, CC BY-SA 4.0)
 *     https://commons.wikimedia.org/wiki/File:Tivoli_Gardens_Entrance_Copenhagen.jpg
 *   Kopenhagen Mai 2009 PD 197 (Dornum72, CC BY-SA 3.0)
 *     https://commons.wikimedia.org/wiki/File:Kopenhagen_Mai_2009_PD_197.JPG
 *   Kopenhagen Mai 2009 PD 198 (Dornum72, CC BY-SA 3.0)
 *     https://commons.wikimedia.org/wiki/File:Kopenhagen_Mai_2009_PD_198.JPG
 *   Kopenhagen Mai 2009 PD 199 (Dornum72, CC BY-SA 3.0)
 *     https://commons.wikimedia.org/wiki/File:Kopenhagen_Mai_2009_PD_199.JPG
 *   Tivolis Hovedindgang 2007 (Ian R, CC BY-SA 2.0)
 *     https://commons.wikimedia.org/wiki/File:Tivolis_Hovedindgang_2007.jpg
 *   Tivoli Entrance Copenhagen (Derek Williams, CC BY-SA 4.0)
 *     https://commons.wikimedia.org/wiki/File:Tivoli_Entrance_Copenhagen.jpg
 *   Tivoli København ved Hovedinngangen (Sissew, Public domain)
 *     https://commons.wikimedia.org/wiki/File:Tivoli_K%C3%B8benhavn_ved_Hovedinngangen.jpg
 *   Denmark - Copenhaguen, Tivoli Gardens - panoramio (randreu, CC BY 3.0)
 *     https://commons.wikimedia.org/wiki/File:Denmark_-_Copenhaguen,_Tivoli_Gardens_-_panoramio.jpg
 *   I11 444 Tivoli, Haupteingang (Falk2, CC BY-SA 4.0)
 *     https://commons.wikimedia.org/wiki/File:I11_444_Tivoli,_Haupteingang.jpg
 *   Tivoli (37898455591) (Jorge Láscar from Melbourne, Australia, CC BY 2.0)
 *     https://commons.wikimedia.org/wiki/File:Tivoli_(37898455591).jpg
 *   The Tivoli Gardens at night (15315360559) (Håkan Dahlström from Malmö, Sweden, CC BY 2.0)
 *     https://commons.wikimedia.org/wiki/File:The_Tivoli_Gardens_at_night_(15315360559).jpg
 *   Tivoli København 20121130 0564F (8233474507) (Johan Wessman / News Oresund, CC BY 2.0)
 *     https://commons.wikimedia.org/wiki/File:Tivoli_K%C3%B8benhavn_20121130_0564F_(8233474507).jpg
 */
import { Part, type V3 } from './mesh'
import { PALETTE, finish } from './palette'
import { type XY, Wall, arc, arched, face, figure, grow, ngon, prism, rectRing, ship, turned, up, wallsOf } from './copenhagen-rosenborg'

const FOOT = 0.6 // walls and pedestals run on down into the ground
const CX = 1.0 // axis of the gateway
const A = 11.1, B = 22.3 // inner and outer faces of the two pavilions, from the axis
const YF = 8.0, YR = -6.8 // street and garden faces of the pavilions
const MID = 4.95, TOP = 9.25 // tops of the two cornices
const TILES = 20

function build(detail: boolean) {
  const terra = new Part(), brick = new Part(), slate = new Part(), tile = new Part(), win = new Part(), lamp = new Part()
  const N = (n: number, m: number) => (detail ? n : m)

  // ---------------------------------------------------------------- shared pieces
  const streetWall = (x0: number, x1: number, y: number) => new Wall([Math.max(x0, x1), y], [Math.min(x0, x1), y])
  const gardenWall = (x0: number, x1: number, y: number) => new Wall([Math.min(x0, x1), y], [Math.max(x0, x1), y])
  /** One bulb: a small bead on a wall, always the same size. */
  const BULB = N(0.075, 0.1)
  function bulb(w: Wall, u: number, z: number, d: number, turn = 0) {
    const r = BULB * Math.SQRT2, tip = w.at(u, z, d + 0.11), q = [225, 315, 405, 495].map((g) => { const a = ((g + turn) * Math.PI) / 180; return [u + r * Math.cos(a), z + r * Math.sin(a)] as XY })
    for (let j = 0; j < 4; j++) { const p0 = q[j], p1 = q[(j + 1) % 4], mu = (p0[0] + p1[0]) / 2 - u, mz = (p0[1] + p1[1]) / 2 - z; face(lamp, [w.at(...p0, d), w.at(...p1, d), tip], [w.t[0] * mu * 9 + w.n[0], w.t[1] * mu * 9 + w.n[1], mz * 9]) }
  }
  /** A row of bulbs along a path on a wall, evenly spaced over its whole length; wider apart in the low model. */
  function bulbs(w: Wall, pts: XY[], d: number, step = 0.5, low = 2.4) {
    const len = pts.slice(1).map((b, k) => Math.hypot(b[0] - pts[k][0], b[1] - pts[k][1])), L = len.reduce((a, b) => a + b, 0)
    const n = Math.max(1, Math.round(L / (detail ? step : low)))
    for (let i = 0; i < n; i++) {
      let t = ((i + 0.5) / n) * L, k = 0
      while (k < len.length - 1 && t > len[k]) t -= len[k++]
      const [a, b] = [pts[k], pts[k + 1]]; bulb(w, a[0] + ((b[0] - a[0]) * t) / len[k], a[1] + ((b[1] - a[1]) * t) / len[k], d)
    }
  }
  /** Bulbs round an arch from angle a0 to a1, one at each end and even between. */
  function halo(w: Wall, u: number, z: number, r: number, d: number, step: number, a0 = 0, a1 = 180) {
    const n = Math.max(2, Math.round((r * (a1 - a0) * Math.PI) / 180 / step))
    arc(u, z, r, a0, a1, n).forEach(([x, y], i) => bulb(w, x, y, d, a0 + ((a1 - a0) * i) / n))
  }
  /** The back of a piece that stands free of the wall, `d` behind its line. */
  const rear = (p: Part, w: Wall, pts: XY[], d: number) => face(p, pts.map(([u, z]) => w.at(u, z, -d)), [-w.n[0], -w.n[1], 0])
  const strip = (p: Part, w: Wall, u0: number, u1: number, z0: number, z1: number, d: number) => detail ? w.box(p, u0, u1, z0, z1, 0, d) : w.rect(p, u0, u1, z0, z1, 0.05)
  /** A round-headed ring on a wall. */
  function ring(p: Part, w: Wall, u: number, z: number, r0: number, r1: number, d: number, n = N(10, 6)) {
    const o = arc(u, z, r1, 0, 180, n), q = arc(u, z, r0, 0, 180, n)
    for (let i = 0; i < n; i++) w.poly(p, [o[i], o[i + 1], q[i + 1], q[i]], d)
  }
  /** A round-headed window or shop front with its dark frame and bulbs. */
  function light(w: Wall, u: number, hw: number, z0: number, crown: number, shop: boolean, { d = 0, trim = 0.24, a0 = 0, a1 = 180 } = {}) {
    const sp = crown - hw
    if (!detail) { ring(terra, w, u, sp, hw, hw + trim, d + 0.05, 5); w.poly(win, arched(u, hw, z0, sp, 5), d + 0.1); if (shop) halo(w, u, sp, hw + 0.13, d + 0.1, 0.62, a0, a1); return }
    ring(terra, w, u, sp, hw, hw + trim, d + 0.08)
    w.poly(slate, arched(u, hw, z0, sp, 10), d + 0.03); w.poly(win, arched(u, hw - 0.1, z0 + 0.1, sp, 10), d + 0.06)
    w.rect(slate, u - hw, u + hw, sp - 0.07, sp + 0.07, d + 0.09)
    if (shop) { if (hw > 0.9) for (const s of [-0.38, 0.38]) w.rect(slate, u + s * hw - 0.04, u + s * hw + 0.04, z0, sp, d + 0.09); w.rect(slate, u - hw, u + hw, z0, Math.max(z0 + 0.28, 0.52), d + (hw > 0.9 ? 0.15 : 0.09)) }
    halo(w, u, sp, hw + (shop ? 0.12 : 0.1), d + 0.08, shop ? 0.3 : 0.26, a0, a1)
  }
  /** A dark round-headed side door in the passages. */
  const gate = (w: Wall, u: number) => { ring(terra, w, u, 2.25, 0.75, 0.97, 0.07); w.poly(slate, arched(u, 0.75, 0, 2.25, N(10, 5)), 0.05) }
  /** A terracotta pilaster with base and capital. */
  function pilaster(w: Wall, u: number, hw: number, z0: number, z1: number) {
    if (!detail) { w.rect(terra, u - hw, u + hw, z0, z1, 0.06); return }
    w.box(terra, u - hw, u + hw, z0, z1, 0, 0.12)
    w.box(terra, u - hw - 0.05, u + hw + 0.05, z1 - 0.34, z1, 0, 0.2); w.rect(terra, u - hw * 0.5, u + hw * 0.5, z0 + 0.35, z1 - 0.55, 0.16)
  }
  /** A free fluted column on a square pedestal, under a block of the entablature. */
  function column(x: number, y: number, low = false) {
    const s = rectRing(x - 0.32, y - 0.32, x + 0.32, y + 0.32)
    terra.loft([up(s, 0), up(s, 0.95)]); terra.cap(up(s, 0.95), true)
    if (!detail || low) { turned(terra, x, y, [[0.95, 0.22], [3.98, 0.24]], N(6, 5)); return }
    turned(terra, x, y, [[0.95, 0.3], [1.12, 0.3], [1.2, 0.24], [2.0, 0.245], [3.5, 0.205], [3.56, 0.22], [3.92, 0.34], [4.0, 0.34]], 10, true)
  }
  /** A cornice round a closed outline: terracotta below, dark drip edge and cover. */
  function cornice(r: XY[], z: number, o = 0.45) {
    if (detail) terra.loft([up(r, z - 0.42), up(grow(r, 0.12), z - 0.34), up(grow(r, 0.12), z - 0.26), up(grow(r, o - 0.08), z - 0.12)])
    else terra.loft([up(r, z - 0.4), up(grow(r, o - 0.08), z - 0.12)])
    slate.loft([up(grow(r, o), z - 0.12), up(grow(r, o), z)]); slate.cap(up(grow(r, o), z - 0.12), false)
    slate.cap(up(grow(r, o), z), true)
  }

  // ---------------------------------------------------------------- the two pavilions
  /**
   * One front of a pavilion, five bays wide: paired pilasters at the ends, a
   * window, paired columns, the big middle arch, and the same again.
   */
  function front(w: Wall, street: boolean, half: boolean) {
    const c = w.L / 2, k = w.L / (B - A), P = (v: number) => c + v * k
    // Ground floor.
    // The plinth runs between the taller corner blocks of the detail model.
    const linked = (s: number) => half && w.at(P(s * 3.6), 0)[1] < 0, block = (s: number) => (detail && !linked(s) ? (street ? 1.12 : 1.55) : 0)
    strip(terra, w, block(-1), w.L - block(1), 0, 0.5, 0.14); strip(terra, w, 0, w.L, 4.02, 4.55, 0.1)
    for (const s of [-1, 1]) {
      const skip = linked(s) // the link stands against this end
      const e = s < 0 ? 0 : w.L
      // The street front is the shorter: its end pilasters are slimmer, so that the shop arch and its bulbs stand clear.
      const [v0, v1, ph, hw] = street ? [0.22, 0.93, 0.17, 0.54] : [0.27, 1.28, 0.25, 0.68], ve = v1 + ph + 0.02
      for (const v of [v0, v1]) if (!skip) pilaster(w, e - s * v, ph, 0.5, 4.02)
      if (detail && !skip) { const m = e - (s * (v0 + v1)) / 2, g = (v1 - v0) / 2 - ph - 0.06; strip(terra, w, m - g, m + g, 2.5, 3.6, 0.07); w.box(terra, Math.min(e, e - s * ve), Math.max(e, e - s * ve), 0, 0.95, 0, 0.2) }
      if (!skip) light(w, P(s * (street ? 3.68 : 3.6)), hw, 0.5, 3.25, true)
      // Paired columns under a projecting piece of the cornice.
      const u0 = P(s * 2.25)
      if (!skip) {
        for (const v of [-0.42, 0.42]) { const q = w.at(u0 + v, 0, 0.45); column(q[0], q[1]) }
        w.box(terra, u0 - 0.82, u0 + 0.82, 4.0, MID - 0.12, 0, 0.75); w.box(slate, u0 - 0.98, u0 + 0.98, MID - 0.12, MID, 0, 0.98)
        w.box(terra, u0 - 0.8, u0 + 0.8, MID, 5.8, 0, 0.5)
        if (detail) { w.rect(brick, u0 - 0.25, u0 + 0.25, 5.1, 5.6, 0.53); w.rect(terra, u0 - 0.16, u0 + 0.16, 5.18, 5.52, 0.56) }
        bulbs(w, [[u0 - 0.98, MID - 0.06], [u0 + 0.98, MID - 0.06]], 0.99)
      }
    }
    const dc = N(0.03, 0.05); w.rect(terra, c - 1.45, c + 1.45, 0.5, 4.02, dc)
    if (street || !half) light(w, c, 1.12, 0.3, 3.55, true, { d: dc }); else light(w, c, 1.0, 0.1, 3.4, true, w.n[0] < 0 ? { d: dc, a0: 14, a1: 166 } : { d: dc }) // the ticket hall's canopy stands under this arch
    if (detail) { for (const s of [-1, 1]) w.poly(brick, arc(c + s * 1.17, 3.72, 0.17, 0, 360, 8).slice(0, 8), 0.07); for (const v of [-0.9, -0.3, 0.3, 0.9]) w.box(terra, c + v - 0.1, c + v + 0.1, 4.2, MID - 0.2, 0, 0.5) }
    // Balcony rail between the pedestals.
    if (detail) { const u0 = P(-2.25) + 0.8, u1 = P(2.25) - 0.8; w.box(slate, u0, u1, 5.72, 5.8, 0.38, 0.46); for (let i = 0; i <= 14; i++) { const u = u0 + ((u1 - u0) * i) / 14; w.rect(slate, u - 0.025, u + 0.025, MID, 5.72, 0.42) } }
    // Upper floor.
    strip(terra, w, 0, w.L, 5.66, 5.84, 0.16); strip(terra, w, 0, w.L, 8.3, 8.84, 0.1)
    for (const v of [-5.32, -4.42, -2.72, -1.86, 1.86, 2.72, 4.42, 5.32]) pilaster(w, Math.abs(v) > 4 ? (v < 0 ? v + 5.6 : w.L + v - 5.6) : P(v), 0.18, 5.84, 8.3)
    if (detail) for (const v of [-4.87, -2.29, 2.29, 4.87]) { const u = Math.abs(v) > 4 ? (v < 0 ? v + 5.6 : w.L + v - 5.6) : P(v); w.poly(terra, arc(u, 7.3, 0.25, 0, 360, 10).slice(0, 10), 0.07); w.poly(brick, arc(u, 7.3, 0.12, 0, 360, 6).slice(0, 6), 0.1) }
    for (const s of [-1, 1]) light(w, P(s * 3.57), 0.47, 5.84, 7.8, false)
    w.rect(terra, c - 1.68, c + 1.68, 7.0, 8.3, N(0.04, 0.05))
    // Three lights side by side: their rows of bulbs meet over the colonnettes in one shared bulb.
    for (const i of [-1, 0, 1]) light(w, c + i * 1.04, 0.42, 5.84, 7.6, false, { d: N(0.04, 0.05), trim: 0.1, a0: i === 1 ? 0 : 34, a1: i === -1 ? 180 : 146 })
    if (detail) for (const v of [-0.52, 0.52]) bulb(w, c + v, 7.28, 0.12)
    if (detail) for (const v of [-1.55, -0.52, 0.52, 1.55]) { const q = w.at(c + v, 0, 0.16); turned(terra, q[0], q[1], [[5.84, 0.11], [6.95, 0.09], [7.12, 0.14]], 6) }
    if (detail) for (const v of [-1.1, -0.55, 0, 0.55, 1.1]) w.poly(terra, [[c + v - 0.2, 8.05], [c + v, 7.9], [c + v + 0.2, 8.05], [c + v, 8.22]], 0.09)
    // Bulbs along both cornices.
    bulbs(w, [[-0.4, TOP - 0.06], [w.L + 0.4, TOP - 0.06]], 0.46)
    // The lower one steps out round the blocks over the columns and ends at the link.
    const cut = half ? w.uy(-0.7) : NaN, lo = half && w.t[1] > 0 ? cut : -0.4, hi = half && w.t[1] < 0 ? cut : w.L + 0.4, a = P(-2.25), b = P(2.25)
    for (const [p, q] of [[-0.4, a - 1.02], [a + 1.02, b - 1.02], [b + 1.02, w.L + 0.4]]) { const m = Math.max(p, lo), n = Math.min(q, hi); if (n - m > 0.3) bulbs(w, [[m, MID - 0.06], [n, MID - 0.06]], 0.46) }
  }
  /** One of the birds with raised wings on the corners of the street front. */
  function bird(x: number, y: number) {
    const z = TOP, w = streetWall(x - 0.7, x + 0.7, y)
    prism(terra, rectRing(x - 0.55, y - 0.4, x + 0.55, y + 0.4), z, z + 0.25)
    if (!detail) { const q: XY[] = [[0.15, z + 0.25], [1.25, z + 0.25], [1.2, z + 0.95], [0.2, z + 0.95]]; w.solid(terra, q, -0.2, 0.1); rear(terra, w, q, 0.2); return }
    turned(terra, x, y + 0.05, [[z + 0.25, 0.26], [z + 0.6, 0.24], [z + 0.9, 0.09], [z + 1.12, 0.1], [z + 1.2, 0.02]], 7)
    for (const s of [-1, 1]) { const q: XY[] = [[0.7 + s * 0.1, z + 0.3], [0.7 + s * 0.45, z + 0.3], [0.7 + s * 0.68, z + 0.55], [0.7 + s * 0.6, z + 0.95], [0.7 + s * 0.35, z + 1.05], [0.7 + s * 0.12, z + 0.7]]; w.solid(terra, q, -0.12, 0.08); rear(terra, w, q, 0.12) }
  }
  for (const s of [-1, 1]) {
    const x0 = CX + Math.min(s * A, s * B), x1 = CX + Math.max(s * A, s * B), r = rectRing(x0, YR, x1, YF), cx = (x0 + x1) / 2
    brick.loft([up(r, 0), up(r, TOP - 0.4)])
    cornice(r, MID); cornice(r, TOP)
    front(streetWall(x0, x1, YF), true, false)
    front(s > 0 ? new Wall([x0, YF], [x0, YR]) : new Wall([x1, YR], [x1, YF]), false, true)
    // Garden side and outer side: bands only, no photo shows more.
    for (const w of [gardenWall(x0, x1, YR), s > 0 ? new Wall([x1, YR], [x1, YF]) : new Wall([x0, YF], [x0, YR])]) { w.rect(terra, 0, w.L, 0, 0.5, 0.05); w.rect(terra, 0, w.L, 5.66, 5.84, 0.05); w.rect(terra, 0, w.L, 8.3, 8.84, 0.05); w.rect(terra, 0, w.L, 4.02, 4.55, 0.05) }
    // Hipped slate roof with roof lights to the street.
    const o = grow(r, 0.1), za = 12.3, yb = s > 0 ? YR + 0.6 : YR + 5.5 // the east ridge runs through to the building behind
    slate.loft([up(o, TOP), up(rectRing(cx - 0.04, yb, cx + 0.04, YF - 5.5), za)]); slate.cap(up(rectRing(cx - 0.04, yb, cx + 0.04, YF - 5.5), za), true)
    if (detail) {
      const run = 5.6, Q = (x: number, t: number, l: number): V3 => [x, YF + 0.1 - run * t, TOP + (za - TOP) * t + l]
      for (const v of s > 0 ? [-0.1, 1.1] : [-1.15, 0, 1.15]) { const x = cx - v; slate.loft([[Q(x + 0.45, 0.52, 0), Q(x - 0.45, 0.52, 0), Q(x - 0.45, 0.76, 0), Q(x + 0.45, 0.76, 0)], [Q(x + 0.45, 0.52, 0.2), Q(x - 0.45, 0.52, 0.2), Q(x - 0.45, 0.76, 0.2), Q(x + 0.45, 0.76, 0.2)]]); face(terra, [Q(x - 0.45, 0.52, 0.2), Q(x + 0.45, 0.52, 0.2), Q(x + 0.45, 0.76, 0.2), Q(x - 0.45, 0.76, 0.2)], [0, 1, 2]); face(slate, [Q(x - 0.38, 0.54, 0.25), Q(x + 0.38, 0.54, 0.25), Q(x + 0.38, 0.74, 0.25), Q(x - 0.38, 0.74, 0.25)], [0, 1, 2]) }
    }
    // Attic with a round crest over the street front.
    const w = streetWall(cx - 2.85, cx + 2.85, YF - 0.05), u = w.L / 2
    w.box(brick, 0, w.L, TOP, 9.98, -0.6, 0); w.rect(terra, 0, w.L, TOP, TOP + 0.18, 0.05); w.box(terra, -0.08, w.L + 0.08, 9.98, 10.12, -0.68, 0.12)
    rear(brick, w, [[0, TOP], [w.L, TOP], [w.L, 9.98], [0, 9.98]], 0.6); rear(terra, w, [[-0.08, 9.98], [w.L + 0.08, 9.98], [w.L + 0.08, 10.12], [-0.08, 10.12]], 0.68); rear(terra, w, arc(u, 9.85, 0.92, 0, 180, N(12, 6)), 0.68)
    for (const v of [0.45, w.L - 0.45]) w.rect(terra, v === 0.45 ? 0.2 : w.L - 1.05, v === 0.45 ? 1.05 : w.L - 0.2, TOP + 0.3, 9.9, N(0.03, 0.05))
    w.solid(terra, arc(u, 9.85, 0.92, 0, 180, N(12, 6)), -0.68, 0.14)
    w.poly(brick, arc(u, 9.85, 0.74, 0, 180, N(12, 6)), 0.19); w.poly(terra, arc(u, 9.95, 0.42, 0, 360, N(14, 7)).slice(0, -1), 0.24)
    if (detail) { const q = w.at(u, 0, 0); turned(terra, q[0], q[1], [[10.72, 0.22], [10.95, 0.16], [11.15, 0.02]], 6) }
    for (const x of [x0 + 0.5, x1 - 0.5]) bird(x, YF - 0.3)
    if (s > 0 && detail) {
      // The round canopy with bulbs over the side door of the ticket hall.
      const x = x0 - 0.1, y = 1.0, R = 1.25, m = 9, P = (i: number, rr: number, z: number): V3 => { const a = Math.PI / 2 + (Math.PI * i) / m; return [x + rr * Math.cos(a), y + rr * Math.sin(a), z] }
      for (let i = 0; i < m; i++) {
        const n: V3 = [Math.cos(Math.PI / 2 + (Math.PI * (i + 0.5)) / m), Math.sin(Math.PI / 2 + (Math.PI * (i + 0.5)) / m), 0]
        face(slate, [P(i, R, 2.0), P(i + 1, R, 2.0), P(i + 1, R, 2.3), P(i, R, 2.3)], n); face(slate, [P(i, R, 2.3), P(i + 1, R, 2.3), [x, y, 2.42]], [0, 0, 1]); face(slate, [P(i, R, 2.0), P(i + 1, R, 2.0), [x, y, 2.0]], [0, 0, -1])
        const a = P(i, R, 2.15), b = P(i + 1, R, 2.15); bulbs(new Wall([a[0], a[1]], [b[0], b[1]]).n[0] * n[0] + new Wall([a[0], a[1]], [b[0], b[1]]).n[1] * n[1] > 0 ? new Wall([a[0], a[1]], [b[0], b[1]]) : new Wall([b[0], b[1]], [a[0], a[1]]), [[0, 2.15], [Math.hypot(b[0] - a[0], b[1] - a[1]), 2.15]], 0.01, 0.2)
      }
    }
  }

  // ---------------------------------------------------------------- the links with the side gates
  const LF = -1.5, LR = -5.0, G = 4.35
  for (const s of [-1, 1]) {
    const xi = CX + s * (G + 0.1), xo = CX + s * A, xp = CX + s * 7.6, lo = Math.min(xi, xo), hi = Math.max(xi, xo)
    // The closed end beside the pavilion.
    const box = rectRing(Math.min(xp, xo), LR, Math.max(xp, xo), LF); brick.loft([up(box, 0), up(box, 4.02)])
    const sw = s > 0 ? new Wall([xp, LF], [xp, LR]) : new Wall([xp, LR], [xp, LF])
    gate(sw, sw.L / 2)
    face(terra, [[lo, LF, 4.02], [hi, LF, 4.02], [hi, LR, 4.02], [lo, LR, 4.02]], [0, 0, -1])
    for (const w of [streetWall(xi, xo, LF), gardenWall(xi, xo, LR)]) {
      const X = (h: number) => w.ux(CX + s * h), span = (h0: number, h1: number): [number, number] => [Math.min(X(h0), X(h1)), Math.max(X(h0), X(h1))]
      const [e0, e1] = [0, w.L]
      w.rect(terra, e0, e1, 4.02, 4.6, 0)
      const inner = s > 0 === (w.t[0] > 0) ? 0.4 : 0, outer = s > 0 === (w.t[0] > 0) ? 0 : 0.4
      if (detail) { const pr: XY[] = [[4.55, 0], [4.62, 0.12], [4.7, 0.12], [4.83, 0.37]]; for (let i = 0; i < 3; i++) face(terra, [w.at(e0, pr[i][0], pr[i][1]), w.at(e1, pr[i][0], pr[i][1]), w.at(e1, pr[i + 1][0], pr[i + 1][1]), w.at(e0, pr[i + 1][0], pr[i + 1][1])], [w.n[0], w.n[1], -0.5]) } else face(terra, [w.at(e0, 4.6, 0), w.at(e1, 4.6, 0), w.at(e1, 4.83, 0.37), w.at(e0, 4.83, 0.37)], [w.n[0], w.n[1], -1])
      w.box(slate, e0, e1, 4.83, MID, 0, 0.45); void inner; void outer
      // Brick parapet with stone blocks and dark coping.
      w.box(brick, e0, e1, MID, 5.75, -0.35, 0.08); face(brick, [w.at(e0, 5, -0.35), w.at(e1, 5, -0.35), w.at(e1, 5.75, -0.35), w.at(e0, 5.75, -0.35)], [-w.n[0], -w.n[1], 0])
      w.box(slate, e0, e1, 5.75, 5.87, -0.45, 0.2); rear(slate, w, [[e0, 5.75], [e1, 5.75], [e1, 5.87], [e0, 5.87]], 0.45)
      for (const h of [7.85, 8.6, 10.75]) { const u = X(h); if (detail) w.box(terra, u - 0.25, u + 0.25, MID, 5.75, 0, 0.14); else w.rect(terra, u - 0.25, u + 0.25, MID, 5.75, 0.12) }
      bulbs(w, [[e0 + 0.3, 5.81], [e1 - 0.3, 5.81]], 0.21); { const [a, b] = span(5.0, 10.5); bulbs(w, [[a, 4.89], [b, 4.89]], 0.46) }
      // Pilasters, and the niche with its shell.
      for (const h of [7.85, 8.6, 10.75]) pilaster(w, X(h), 0.25, 0.5, 4.02)
      const [p0, p1] = span(7.6, A); strip(terra, w, p0, p1, 0, 0.5, 0.14)
      const u = X(9.675), R = 0.6, sp = 2.75 // with its bulbs it just fills the space between the pilasters
      w.poly(terra, arc(u, sp, R, 0, 180, N(10, 5)), 0.05)
      if (detail) { ring(terra, w, u, sp, R, R + 0.14, 0.12); for (let i = 1; i < 8; i++) { const a = (Math.PI * i) / 8, t = 0.035; w.poly(brick, [[u + 0.14 * Math.cos(a) - t * Math.sin(a) * 0.4, sp + 0.14 * Math.sin(a) + t * Math.cos(a) * 0.4], [u + 0.14 * Math.cos(a) + t * Math.sin(a) * 0.4, sp + 0.14 * Math.sin(a) - t * Math.cos(a) * 0.4], [u + 0.56 * Math.cos(a) + t * Math.sin(a), sp + 0.56 * Math.sin(a) - t * Math.cos(a)], [u + 0.56 * Math.cos(a) - t * Math.sin(a), sp + 0.56 * Math.sin(a) + t * Math.cos(a)]], 0.08) }; halo(w, u, sp, R + 0.09, 0.13, 0.22); w.rect(terra, u - 0.77, u + 0.77, 2.55, 2.75, 0.1) }
      w.rect(slate, u - 0.6, u + 0.6, 0.65, 2.5, 0.06)
    }
    face(slate, [[lo, LF, 5.1], [hi, LF, 5.1], [hi, LR, 5.1], [lo, LR, 5.1]], [0, 0, 1])
    // Bare flagpole over each side gate.
    turned(slate, CX + s * 7.7, (LF + LR) / 2 + 0.9, [[5.1, 0.07], [10.7, 0.045], [10.72, 0.09], [10.86, 0.01]], N(6, 3))
  }

  // ---------------------------------------------------------------- the gateway
  {
    const F = -1.1, R = -6.3, RA = 2.84, SP = 5.6, Yc = (F + R) / 2, X = (h: number) => CX + h
    const topAt = (x: number) => { const a = Math.abs(x); return a > 3.05 ? 8.85 : a > 2.0 ? 8.85 + (3.05 - a) * 0.8 : 10.2 + 0.4 * (1 - (a / 2) ** 2) }
    // Four piers with their columns, and the walls set back between them.
    for (const s of [-1, 1]) {
      for (const [y0, y1, out] of [[F - 1.5, F, 1], [R, R + 1.5, -1]]) {
        const r = rectRing(Math.min(X(s * 3.05), X(s * G)), y0, Math.max(X(s * 3.05), X(s * G)), y1)
        for (const w of wallsOf(r)) if (w.n[0] * s < 0.5) w.rect(brick, 0, w.L, 0, 4.02) // the outer side is the flank wall below
        if (detail) terra.loft([up(grow(r, 0.1), 0), up(grow(r, 0.1), 0.95), up(grow(r, 0.02), 1.0)])
        const e = grow(rectRing(Math.min(X(s * 2.75), X(s * (G + 0.1))), Math.min(y0, out > 0 ? y0 : y0 - 0.62), Math.max(X(s * 2.75), X(s * (G + 0.1))), Math.max(y1, out > 0 ? y1 + 0.62 : y1)), 0.02)
        terra.loft([up(e, 4.0), up(e, 4.55)]); terra.cap(up(e, 4.0), false); cornice(e, MID, 0.4)
        for (const w of wallsOf(e)) { if (w.n[1] * out > 0.5 || w.n[0] * s < -0.5) { bulbs(w, [[-0.3, MID - 0.06], [w.L + 0.3, MID - 0.06]], 0.41); if (detail && w.n[1] * out > 0.5) { w.rect(brick, 0.25, w.L - 0.25, 4.16, 4.42, 0.03); w.rect(terra, 0.35, w.L - 0.35, 4.22, 4.36, 0.06) } } }
        for (const h of [3.05, 4.1]) column(X(s * h), out > 0 ? y1 + 0.32 : y0 - 0.32)
        column(X(s * 2.98), out > 0 ? y0 + 0.35 : y1 - 0.35, true)
        if (detail) { const w = out > 0 ? streetWall(X(s * 3.05), X(s * G), F) : gardenWall(X(s * 3.05), X(s * G), R); w.rect(terra, w.L / 2 - 0.22, w.L / 2 + 0.22, 1.9, 3.7, 0.05) }
        // Pedestal with a group of music-making figures.
        const ped = rectRing(Math.min(X(s * 3.0), X(s * 4.3)), out > 0 ? F - 0.1 : R - 0.62, Math.max(X(s * 3.0), X(s * 4.3)), out > 0 ? F + 0.62 : R + 0.1)
        terra.loft([up(ped, MID), up(ped, 5.75)]); slate.loft([up(grow(ped, 0.1), 5.75), up(grow(ped, 0.1), 5.87)]); slate.cap(up(grow(ped, 0.1), 5.87), true)
        const yy = out > 0 ? F + 0.3 : R - 0.3
        figure(brick, X(s * 3.72), yy, 5.87, 1.75, detail); for (const h of [3.32, 4.1]) figure(brick, X(s * h), yy + out * 0.1, 5.87, 1.0, detail)
        if (detail) { const w = out > 0 ? streetWall(X(s * 3), X(s * 4.3), F + 0.62) : gardenWall(X(s * 3), X(s * 4.3), R - 0.62); w.rect(brick, 0.4, 0.9, 5.1, 5.62, 0.03); const f = out > 0 ? streetWall(X(s * 3), X(s * 4.5), yy) : gardenWall(X(s * 3), X(s * 4.5), yy); const a = f.ux(X(s * 3.72)), g = s > 0 === f.t[0] > 0 ? 1 : -1; f.solid(brick, [[a, 7.2], [a - g * 0.6, 7.62], [a - g * 0.62, 7.72], [a, 7.32]], 0.05, 0.13) }
      }
      const xw = X(s * 3.45), w = s > 0 ? new Wall([xw, F - 1.5], [xw, R + 1.5]) : new Wall([xw, R + 1.5], [xw, F - 1.5])
      w.rect(brick, 0, w.L, 0, 4.6); w.rect(terra, 0, w.L, 4.0, 4.6, N(0.03, 0.05)); w.rect(slate, w.L / 2 - 0.85, w.L / 2 + 0.85, 0, 2.5, 0.05); w.poly(terra, arc(w.L / 2, 2.6, 0.85, 0, 180, N(10, 5)), 0.05)
      face(terra, [[xw, F - 1.5, 4.6], [xw, R + 1.5, 4.6], [X(s * RA), R + 1.5, 4.6], [X(s * RA), F - 1.5, 4.6]], [0, 0, -1])
      face(terra, [[X(s * RA), F, 4.6], [X(s * RA), R, 4.6], [X(s * RA), R, SP], [X(s * RA), F, SP]], [-s, 0, 0])
      // Outer flanks: lower wall towards the side gate, brick field above the links.
      const o = s > 0 ? new Wall([X(G), R], [X(G), F]) : new Wall([X(-G), F], [X(-G), R])
      o.rect(brick, 0, o.L, 0, 8.85); gate(o, o.L / 2)
      for (const u of [0.25, 1.35, o.L - 1.35, o.L - 0.25]) pilaster(o, u, 0.2, 5.87, 8.5); strip(terra, o, 0, o.L, 8.5, 8.85, 0.1)
      if (detail) for (const u of [0.8, o.L - 0.8]) o.poly(terra, arc(u, 7.4, 0.24, 0, 360, 10).slice(0, 10), 0.06)
      // Cornice and attic block over each pair of piers, with the iron fire baskets.
      const pr = rectRing(Math.min(X(s * 3.1), X(s * G)), R, Math.max(X(s * 3.1), X(s * G)), F)
      cornice(pr, TOP, 0.42); bulbs(o, [[-0.4, TOP - 0.06], [o.L + 0.4, TOP - 0.06]], 0.43)
      for (const [y0, y1, d] of [[F - 1.35, F, 1], [R, R + 1.35, -1]]) {
        const a = rectRing(Math.min(X(s * 3.1), X(s * G)), y0, Math.max(X(s * 3.1), X(s * G)), y1), x = X(s * 3.75), y = (y0 + y1) / 2
        terra.loft([up(a, TOP), up(a, 9.5), up(grow(a, -0.3), 9.75)]); terra.cap(up(grow(a, -0.3), 9.75), true)
        const fw = d > 0 ? streetWall(X(s * 3.1), X(s * G), F) : gardenWall(X(s * 3.1), X(s * G), R); bulbs(fw, [[-0.35, TOP - 0.06], [fw.L + 0.35, TOP - 0.06]], 0.43)
        if (detail) { turned(slate, x, y, [[9.75, 0.34], [9.9, 0.3], [9.95, 0.12]], 8); for (const [i, j] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) { const q = (k: number, z: number) => up(ngon(x + i * k, y + j * k, 0.028, 4), z); slate.loft([q(0.2, 9.85), q(0.14, 10.4), q(0.2, 11.0)]) } turned(slate, x, y, [[10.35, 0.17], [10.4, 0.17]], 8); turned(slate, x, y, [[10.95, 0.12], [11.05, 0.34], [11.2, 0.4], [11.24, 0.4], [11.25, 0.001]], 10) }
        else turned(slate, x, y, [[9.75, 0.2], [10.9, 0.16], [11.05, 0.4], [11.24, 0.4], [11.25, 0.001]], 4)
      }
    }
    // The arched faces to the street and to the garden, both alike.
    const n = N(20, 10), xs = [...new Set([-G, -3.05, -2, -1, 0, 1, 2, 3.05, G, ...arc(0, 0, RA, 180, 0, n).map((p) => Math.round(p[0] * 1e4) / 1e4)])].sort((a, b) => a - b)
    const low = (x: number) => Math.abs(x) < RA - 1e-3 ? SP + Math.sqrt(RA * RA - x * x) : Math.abs(x) < RA + 1e-3 ? SP : MID
    for (const w of [streetWall(X(-G), X(G), F), gardenWall(X(-G), X(G), R)]) {
      const U = (x: number) => w.ux(X(x)), c = U(0)
      for (let i = 0; i < xs.length - 1; i++) {
        const [a, b] = [xs[i], xs[i + 1]]; if (b - a < 1e-5) continue
        const m = (a + b) / 2, outside = Math.abs(m) > RA, la = outside ? MID : low(a), lb = outside ? MID : low(b), e = 1e-3 * Math.sign(m), ta = topAt(Math.abs(a) > Math.abs(b) ? a - e : a + e), tb = topAt(Math.abs(b) > Math.abs(a) ? b - e : b + e)
        const step = 8.85 + 1.05 * 0.8 // the crest steps up here; split so that no seam opens
        if (Math.abs(m) < 2) { w.poly(terra, [[U(a), la], [U(b), lb], [U(b), step], [U(a), step]]); w.poly(terra, [[U(a), step], [U(b), step], [U(b), tb], [U(a), ta]]) } else w.poly(terra, [[U(a), la], [U(b), lb], [U(b), tb], [U(a), ta]])
        if (Math.abs(m) < 3.05) {
          face(terra, [w.at(U(a), 8.8, -0.55), w.at(U(b), 8.8, -0.55), w.at(U(b), tb, -0.55), w.at(U(a), ta, -0.55)], [-w.n[0], -w.n[1], 0])
          // Coping of the crest, with bulbs under its lip.
          const T = (x: number, z: number, d: number): V3 => w.at(U(x), z, d), nz: V3 = [0, 0, 1]
          face(slate, [T(a, ta + 0.12, 0.24), T(b, tb + 0.12, 0.24), T(b, tb + 0.12, -0.62), T(a, ta + 0.12, -0.62)], nz); face(slate, [T(a, ta, 0.24), T(b, tb, 0.24), T(b, tb, -0.62), T(a, ta, -0.62)], [0, 0, -1])
          w.poly(slate, [[U(a), ta], [U(b), tb], [U(b), tb + 0.12], [U(a), ta + 0.12]], 0.24); face(slate, [T(a, ta, -0.62), T(b, tb, -0.62), T(b, tb + 0.12, -0.62), T(a, ta + 0.12, -0.62)], [-w.n[0], -w.n[1], 0])
        }
      }
      for (const s of [-1, 1]) { const x = X(s * 2); face(terra, [[x, w.a[1], 9.6], [x, w.a[1] - w.n[1] * 0.55, 9.6], [x, w.a[1] - w.n[1] * 0.55, 10.32], [x, w.a[1], 10.32]], [s, 0, 0]) }
      // Bulbs along the crest: the round middle either side of the lyre, and the two shoulders down to the cornices.
      const run = [0.5, 0.86, 1.22, 1.58, 1.94]
      for (const h of [run, run.map((x) => -x), [-2.6, -2.1], [2.1, 2.6]]) bulbs(w, h.map((x) => [U(x), topAt(x) + 0.06] as XY), 0.25, 0.3, 0.75)
      // Archivolt, panels and pilasters.
      const J = n, o = arc(c, SP, RA + 0.5, 0, 180, J), q = arc(c, SP, RA, 0, 180, J)
      for (let i = 0; i < J; i++) { w.poly(terra, [o[i], o[i + 1], q[i + 1], q[i]], 0.14); if (detail) { face(terra, [w.at(...o[i], 0), w.at(...o[i + 1], 0), w.at(...o[i + 1], 0.14), w.at(...o[i], 0.14)], [w.t[0] * (o[i][0] - c), w.t[1] * (o[i][0] - c), o[i][1] - SP]); face(terra, [w.at(...q[i], 0), w.at(...q[i + 1], 0), w.at(...q[i + 1], 0.14), w.at(...q[i], 0.14)], [-w.t[0] * (q[i][0] - c), -w.t[1] * (q[i][0] - c), SP - q[i][1]]) } }
      if (detail) { ring(brick, w, c, SP, RA + 0.2, RA + 0.27, 0.17, 20); halo(w, c, SP, RA + 0.41, 0.14, 0.34, 24, 156); halo(w, c, SP, RA + 0.09, 0.14, 0.34, 8, 172) } else halo(w, c, SP, RA + 0.3, 0.15, 0.75, 24, 156) // from above the pedestals and their figures
      for (const s of [-1, 1]) {
        const a = U(s * 3.72); w.rect(brick, a - 0.24, a + 0.24, 5.87, 8.4, N(0.04, 0.06)); if (detail) { pilaster(w, U(s * 3.3) , 0.14, 5.87, 8.5); pilaster(w, U(s * 4.13), 0.17, 5.87, 8.5) } strip(terra, w, Math.min(U(s * 3.1), U(s * G)), Math.max(U(s * 3.1), U(s * G)), 8.5, 8.85, 0.12)
        if (detail) { const p = arc(c, SP, RA + 0.68, s > 0 ? 36 : 113, s > 0 ? 67 : 144, 5), r = arc(c, SP, RA + 1.05, s > 0 ? 40 : 113, s > 0 ? 67 : 140, 5); for (let i = 0; i < 5; i++) w.poly(brick, [p[i], p[i + 1], r[i + 1], r[i]], 0.03); const p2 = arc(c, SP, RA + 0.76, s > 0 ? 38 : 115, s > 0 ? 65 : 142, 5), r2 = arc(c, SP, RA + 0.97, s > 0 ? 41 : 115, s > 0 ? 65 : 139, 5); for (let i = 0; i < 5; i++) w.poly(terra, [p2[i], p2[i + 1], r2[i + 1], r2[i]], 0.06) }
        // The masks at the ends of the crest.
        const m = w.at(U(s * 1.85), 0, -0.1); turned(terra, m[0], m[1], [[10.35, 0.22], [10.6, 0.26], [10.85, 0.18], [10.95, 0.02]], N(8, 4))
      }
      // The plain name panel, and the lyre.
      if (detail) { const f = (g: number, z0: number, z1: number, d: number, p: Part) => w.poly(p, [[c - g, z0], [c + g, z0], [c + g, z1], [c, z1 + 0.12], [c - g, z1]], d); f(1.5, 9.12, 9.95, 0.03, brick); f(1.42, 9.2, 9.88, 0.06, terra) }
      const L = (p: XY[]) => w.solid(terra, p.map(([a, b]) => [c + a, 10.45 + b] as XY), 0.05, 0.29)
      if (detail) { L([[-0.42, 0], [0.42, 0], [0.3, 0.2], [-0.3, 0.2]]); for (const s of [-1, 1]) L([[s * 0.1, 0.2], [s * 0.26, 0.2], [s * 0.36, 0.5], [s * 0.24, 0.98], [s * 0.14, 0.98], [s * 0.22, 0.5]].map((v) => v as XY)); L([[-0.24, 0.84], [0.24, 0.84], [0.24, 0.94], [-0.24, 0.94]]); for (const v of [-0.08, 0.02]) w.rect(terra, c + v, c + v + 0.05, 10.6, 11.35, 0.12) } else L([[-0.35, 0], [0.35, 0], [0.25, 0.95], [-0.25, 0.95]])
    }
    // The vault, painted with a dark pattern of lines.
    const V = n, va = arc(0, SP, RA, 180, 0, V)
    for (let i = 0; i < V; i++) {
      const [a, b] = [va[i], va[i + 1]], nrm: V3 = [-(a[0] + b[0]), 0, 2 * SP - a[1] - b[1]]
      face(terra, [[X(a[0]), F, a[1]], [X(b[0]), F, b[1]], [X(b[0]), R, b[1]], [X(a[0]), R, a[1]]], nrm)
      if (detail) {
        const k = (RA - 0.03) / RA, P = (v: XY, y: number): V3 => [X(v[0] * k), y, SP + (v[1] - SP) * k], mid = (t: number): XY => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]
        for (const y of [F - 0.75, R + 0.75]) face(brick, [P(a, y - 0.05), P(b, y - 0.05), P(b, y + 0.05), P(a, y + 0.05)], nrm)
        if (i % 2 === 0) for (const y of [F - 1.35, Yc, R + 1.35]) face(brick, [P(mid(0.15), y - 0.4), P(mid(0.95), y - 0.4), P(mid(0.95), y + 0.4), P(mid(0.15), y + 0.4)], nrm), face(terra, [P(mid(0.28), y - 0.28), P(mid(0.82), y - 0.28), P(mid(0.82), y + 0.28), P(mid(0.28), y + 0.28)].map(([x, yy, z]) => [x - (x - CX) * 0.01, yy, z - (z - SP) * 0.01] as V3), nrm)
      }
    }
    // Roof deck behind the crests, and the four-sided dome of glazed tiles.
    face(slate, [[X(-3.2), R, 8.8], [X(3.2), R, 8.8], [X(3.2), F, 8.8], [X(-3.2), F, 8.8]], [0, 0, 1])
    const b0 = rectRing(X(-3.65), Yc - 2.05, X(3.65), Yc + 2.05); slate.loft([up(b0, 8.8), up(b0, 9.55)]); slate.cap(up(b0, 9.55), true)
    const K = detail ? TILES : 5, m = (66 * Math.PI) / 180, cm = Math.cos(m)
    const at = (k: number): [number, number, number] => { const t = (m * k) / K, f = (Math.cos(t) - cm) / (1 - cm); return [1.3 + 2.25 * f, 0.95 + 1.0 * f, 9.55 + 3.45 * (Math.sin(t) / Math.sin(m))] }
    const cells = 20, hue = [tile, terra, tile, brick]
    for (let k = 0; k < K; k++) {
      const [ax, ay, az] = at(k), [bx, by, bz] = at(k + 1), r0 = rectRing(X(-ax), Yc - ay, X(ax), Yc + ay), r1 = rectRing(X(-bx), Yc - by, X(bx), Yc + by)
      if (!detail) { tile.loft([up(r0, az), up(r1, bz)]); continue }
      for (let j = 0; j < 4; j++) {
        const q = (r: XY[], z: number, t: number): V3 => { const p = r[j], s = r[(j + 1) % 4]; return [p[0] + (s[0] - p[0]) * t, p[1] + (s[1] - p[1]) * t, z] }, nn: V3 = [[0, -1, 0.6], [1, 0, 0.6], [0, 1, 0.6], [-1, 0, 0.6]][j] as V3, c = j % 2 ? 11 : cells
        for (let i = 0; i < c; i++) face(hue[(i + k) % 4], [q(r0, az, i / c), q(r0, az, (i + 1) / c), q(r1, bz, (i + 1) / c), q(r1, bz, i / c)], nn)
      }
      // Metal ribs with bulbs on the four edges.
      for (let j = 0; j < 4; j++) { const sx = j === 1 || j === 2 ? 1 : -1, sy = j > 1 ? 1 : -1, g = 0.1, P = (x: number, y: number, z: number): V3 => [X(sx * x), Yc + sy * y, z]; face(slate, [P(ax + 0.05, ay - g, az), P(bx + 0.05, by - g, bz), P(bx + 0.05, by + 0.05, bz), P(ax + 0.05, ay + 0.05, az)], [sx, 0, 0.6]); face(slate, [P(ax - g, ay + 0.05, az), P(bx - g, by + 0.05, bz), P(bx + 0.05, by + 0.05, bz), P(ax + 0.05, ay + 0.05, az)], [0, sy, 0.6])
        const mz = (az + bz) / 2, mx = (ax + bx) / 2 + 0.09, my = (ay + by) / 2 + 0.09, e = 0.08, tp = P(mx + e, my + e, mz + e); for (const [p, r] of [[P(mx, my - e, mz), P(mx, my, mz + e)], [P(mx, my, mz + e), P(mx - e, my, mz)], [P(mx, my - e, mz), P(mx, my, mz - e)], [P(mx, my, mz - e), P(mx - e, my, mz)]]) face(lamp, [p, r, tp], [sx, sy, 0.3]) }
    }
    // Platform with its railing and flagpole.
    const pf = (hx: number, hy: number, z: number) => up(rectRing(X(-hx), Yc - hy, X(hx), Yc + hy), z)
    slate.loft([pf(1.38, 1.03, 12.9), pf(1.38, 1.03, 13.2), pf(1.72, 1.35, 13.4), pf(1.72, 1.35, 13.52)]); slate.cap(pf(1.72, 1.35, 13.52), true)
    for (const w of wallsOf(rectRing(X(-1.72), Yc - 1.35, X(1.72), Yc + 1.35))) bulbs(w, [[0, 13.46], [w.L, 13.46]], 0.01, 0.4)
    if (detail) for (const w of wallsOf(rectRing(X(-1.4), Yc - 1.05, X(1.4), Yc + 1.05))) {
      for (const z of [13.65, 14.2]) { w.box(slate, 0, w.L, z, z + 0.06, -0.06, 0); rear(slate, w, [[0, z], [w.L, z], [w.L, z + 0.06], [0, z + 0.06]], 0.06) } const c = Math.round(w.L / 0.35)
      for (let i = 0; i <= c; i++) for (const d of [0, 1]) { const u = Math.min(w.L - 0.02, Math.max(0.02, (w.L * i) / c)); face(slate, [w.at(u - 0.02, 13.52, -0.03), w.at(u + 0.02, 13.52, -0.03), w.at(u + 0.02, 14.2, -0.03), w.at(u - 0.02, 14.2, -0.03)], [w.n[0] * (d ? 1 : -1), w.n[1] * (d ? 1 : -1), 0]) }
    }
    turned(slate, CX, Yc, [[13.5, 0.09], [19.1, 0.05], [19.12, 0.11], [19.3, 0.01]], N(6, 4))
  }

  for (const p of [terra, brick, slate, tile, win, lamp]) for (let i = 1; i < p.pos.length; i += 3) if (p.pos[i] > 1e-6) p.pos[i] += FOOT
  // The fronts glow warm from their own bulbs, most of all under the cornices.
  const wash = (p: V3, n: V3) => n[2] > 0.75 ? 0 : Math.abs(p[0] - CX) > B - 0.1 && p[1] < YF - 0.5 || (p[1] < YR + 0.1 && Math.abs(p[0] - CX) > A - 0.5) ? 0.12 : p[2] > 1 ? 0.42 : 0.25
  ship('Tivoli Gardens main entrance', detail ? 'copenhagen-tivoli-entrance.detail' : 'copenhagen-tivoli-entrance', [
    { part: terra, material: { ...finish('tivoli-terracotta', 0xc08a63), floodlight: wash } },
    { part: brick, material: { ...finish('tivoli-brick', 0x9c5f50), floodlight: wash } },
    { part: slate, material: finish('tivoli-slate', 0x5f656a) },
    { part: tile, material: finish('tivoli-dome-tiles', 0x8a8058) },
    { part: win, material: PALETTE.window },
    { part: lamp, material: { ...finish('lamp', 0xf3e3bd) } },
  ], { bearing: 327.75, osm: 'way/28463477', height: 19.3 + FOOT }, detail ? 40000 : 5000, detail ? 1_500_000 : 250_000)
}

if (import.meta.main) { build(false); build(true) }
