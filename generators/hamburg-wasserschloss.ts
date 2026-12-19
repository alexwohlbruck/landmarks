/**
 * Wasserschloss, Speicherstadt, Hamburg (Dienerreihe 4): the house of the
 * Windenwärter (the men who kept the warehouses' hydraulic winches), built
 * 1905-07, probably by Hanssen & Meerwein, on the tip between the
 * Wandrahmsfleet and the Holländischbrookfleet, with the low post-war annex
 * running out to the tip: original procedural geometry, CC0-1.0.
 * bun generators/hamburg-wasserschloss.ts
 * Writes models/hamburg-wasserschloss.glb (Low) and
 * models/hamburg-wasserschloss.detail.glb (High).
 *
 * Model frame: x along the island towards its tip (bearing 61.7, ENE), y to
 * the NNW, z up, metres; catalog bearing 331.7. Origin = the area centroid
 * of the OSM outline way/60578576, 10.0001728 E, 53.5455832 N.
 *
 * What makes it the Wasserschloss, and how each is drawn
 * 1. The near-square main house, three brick storeys in deep red-brown with
 *    dark glazed bands, its top storey and frieze in pale render between
 *    brick piers, round-headed windows in brick arches.
 * 2. The steep dark slate hipped roof with its railed roof deck and three
 *    tall chimneys.
 * 3. The round corner turret on the north face next to the ENE front: brick
 *    shaft, rendered top with the clock, a pale verdigris cone and finial.
 * 4. The verdigris bell-roofed dormers (two on the ENE slope, two on the
 *    WSW slope) and the canted bay of the WSW front rising into a copper
 *    dormer storey under a bell roof.
 * 5. The low brick annex in front (gabled, ridge 7 m) and the flat-roofed
 *    one-storey block at the tip: the postcard view from the
 *    Poggenmühlenbrücke is the house rising behind them out of the water.
 *
 * Sources
 * - OSM, (c) OpenStreetMap contributors, ODbL: the outline way/60578576 and
 *   its parts 800007387 (main house, 16 m, hipped), 800007389 (annex, 6 m,
 *   gabled), 800007388 (tip block, 3 m). The outline shares no node with
 *   any other building: the Wasserschloss stands free on its quay.
 * - LGV Hamburg orthophoto 2024 (DOP 20 cm), Freie und Hansestadt Hamburg,
 *   LGV, Datenlizenz Deutschland Namensnennung 2.0 (dl-de/by-2-0): the roof
 *   plan, the turret's place (on the north face, 1.7 m in from the ENE
 *   corner), the dormers, chimneys and roof deck, the annex's roof.
 *   The LoD2-DE service (api.hamburg.de) timed out on every try while this
 *   was built, so no LoD2 height was used; see the estimates below.
 * - Published (https://de.wikipedia.org/wiki/Wasserschloss_(Hamburg)):
 *   1905-07, four storeys, brick with glazed bands and granite trim, a
 *   small clock turret, round bay windows, the annex post-war, floodlit by
 *   Michael Batz (switched off in November 2022).
 * - Photos (Wikimedia Commons), opened and compared:
 *   "Hamburg, Speicherstadt, Wasserschloss -- 2016 -- 2951", "2971",
 *     "3265-71", "3223-9", "3301", Dietmar Rabich, CC BY-SA 4.0
 *     https://commons.wikimedia.org/wiki/File:Hamburg,_Speicherstadt,_Wasserschloss_--_2016_--_2951.jpg
 *     https://commons.wikimedia.org/wiki/File:Hamburg,_Speicherstadt,_Wasserschloss_--_2016_--_2971.jpg
 *     https://commons.wikimedia.org/wiki/File:Hamburg,_Speicherstadt,_Wasserschloss_--_2016_--_3265-71.jpg
 *     https://commons.wikimedia.org/wiki/File:Hamburg,_Speicherstadt,_Wasserschloss_--_2016_--_3223-9.jpg
 *     https://commons.wikimedia.org/wiki/File:Hamburg,_Speicherstadt,_Wasserschloss_--_2016_--_3301.jpg
 *   "Wasserschloss - Hamburg 01", "02", H. Zell, CC BY-SA 3.0
 *     https://commons.wikimedia.org/wiki/File:Wasserschloss_-_Hamburg_01.jpg
 *   "Wasserschloss (Hamburg)-msu-0691-", Matthias Süßen, CC BY-SA 4.0
 *     https://commons.wikimedia.org/wiki/File:Wasserschloss_(Hamburg)-msu-0691-.jpg
 *
 * Measured / published / estimated
 * - Plan: OSM, checked on the 2024 orthophoto.
 * - Heights, estimated from "2016 -- 2951" (near frontal from the ENE, the
 *   12 m ENE front as scale) and OSM's 16 m: eaves 11.6, roof deck 16.4,
 *   chimneys 16.6, turret cone tip 16.9, annex eaves 5.2 and ridge 7.0, tip
 *   block 3.4. Storey heights and window sizes from the same photo and
 *   "2971" (the SSE and WSW fronts).
 * - Colours sampled from the daylight photos (2951, 2971): deep red-brown
 *   brick, dark glazed bands, pale grey render, dark grey slate, and pale
 *   verdigris on the turret and the dormers (the copper is green here,
 *   unlike the Michel's; Wikipedia's "green copper roof" means these, the
 *   main roof is slate). The 2024 orthophoto shows the same pale green on
 *   the turret, dormers and bay roof today, and dark grey slate on the roof.
 * - The NNW front is in no photo: its windows repeat the SSE front's.
 * - Ground: the map's terrain here is smoothed over the canals and rises
 *   about 3 m towards the tip, though the real quay is level. Everything is
 *   built from the quay, LIFT = 2.4 m above y = 0, and the brick walls run on
 *   down to y = 0: on the low WSW side the house shows up to 2.4 m of bare
 *   brick base, as its quay wall does in the fleet. All windows and the
 *   annex's door clear the drawn ground. Heights below are above the quay.
 * - Night: the house is floodlit in the 2016 photos (Batz); the walls and
 *   turret carry _FLOODLIGHT, windows glow, the roof stays dark. Doubt: the
 *   lighting was switched off in November 2022; whether it is back on is
 *   not known.
 */
import { Part, writeGlb, type MaterialSpec, type V3 } from './mesh'
import { PALETTE, finish } from './palette'

type XY = [number, number]

// ===== Plan (model frame, OSM) =============================================
const XW = -14.17, XE = -2.8 // the main house's WSW and ENE fronts
const YS = (x: number) => -6.66 + (x - XW) * (-0.32 / 11.37) // the SSE front
const YN = (x: number) => 7.66 + (x - XW) * (-2.68 / 11.38) // the NNW front
const HOUSE: XY[] = [[XW, YS(XW)], [XE, YS(XE)], [XE, YN(XE)], [XW, YN(XW)]]
const ANNEX: XY[] = [[XE, YS(XE)], [11.9, -7.41], [11.96, -4.57], [12.11, 1.49], [XE, YN(XE)]]
const TIP: XY[] = [[11.9, -7.55], [19.2, -7.6], [19.24, -4.72], [11.96, -4.57]]

/** The quay above y = 0, the lowest drawn ground (see Ground in the header). */
const LIFT = 2.4

const EAVE = 11.6, DECK = 16.4, SLOPE = 1.15
const TX = -3.9, TY = YN(-3.9) + 0.1, TR = 1.4 // the turret

function build(detail: boolean) {
  const brick = new Part(), render = new Part(), slate = new Part(), copper = new Part(), win = new Part(), roof = new Part()
  const seg = detail ? 16 : 12

  /** A planar polygon, its winding chosen to face `out`. */
  function poly(part: Part, q: V3[], out: V3) {
    let n: V3 = [0, 0, 0]
    q.forEach((a, i) => {
      const b = q[(i + 1) % q.length]
      n = [n[0] + (a[1] - b[1]) * (a[2] + b[2]), n[1] + (a[2] - b[2]) * (a[0] + b[0]), n[2] + (a[0] - b[0]) * (a[1] + b[1])]
    })
    const pts = n[0] * out[0] + n[1] * out[1] + n[2] * out[2] < 0 ? [...q].reverse() : q
    for (let i = 1; i < pts.length - 1; i++) {
      const [a, b, c] = [pts[0], pts[i], pts[i + 1]]
      const cr = [(b[1] - a[1]) * (c[2] - a[2]) - (b[2] - a[2]) * (c[1] - a[1]), (b[2] - a[2]) * (c[0] - a[0]) - (b[0] - a[0]) * (c[2] - a[2]), (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0])]
      if (Math.hypot(cr[0], cr[1], cr[2]) > 1e-7) part.tri(a, b, c)
    }
  }
  /** A vertical prism over a convex counter-clockwise ring. */
  function prism(part: Part, ring: XY[], h0: number, h1: number, top: Part | null = part, bottom = false) {
    ring.forEach((a, i) => {
      const b = ring[(i + 1) % ring.length]
      poly(part, [[a[0], a[1], h0], [b[0], b[1], h0], [b[0], b[1], h1], [a[0], a[1], h1]], [b[1] - a[1], a[0] - b[0], 0])
    })
    if (top) poly(top, ring.map(([x, y]): V3 => [x, y, h1]), [0, 0, 1])
    if (bottom) poly(part, ring.map(([x, y]): V3 => [x, y, h0]), [0, 0, -1])
  }
  const rect = (x0: number, x1: number, y0: number, y1: number): XY[] => [[x0, y0], [x1, y0], [x1, y1], [x0, y1]]
  const ngon = (cx: number, cy: number, r: number, n: number, ph = 0): XY[] =>
    Array.from({ length: n }, (_, i) => [cx + r * Math.cos(ph + 2 * Math.PI * i / n), cy + r * Math.sin(ph + 2 * Math.PI * i / n)] as XY)
  /** A solid of revolution about a vertical axis: [radius, height] from the bottom up. */
  function turned(part: Part, cx: number, cy: number, prof: [number, number][], n = seg) {
    part.loft(prof.map(([r, h]) => ngon(cx, cy, Math.max(r, 0.005), n).map(([x, y]): V3 => [x, y, h])))
    const top = prof[prof.length - 1]
    if (top[0] > 0.01) poly(part, ngon(cx, cy, top[0], n).map(([x, y]): V3 => [x, y, top[1]]), [0, 0, 1])
  }

  /** A wall's frame: s along it, left to right seen from outside; d out of it. */
  function face(a: XY, b: XY) {
    const L = Math.hypot(b[0] - a[0], b[1] - a[1]), t: XY = [(b[0] - a[0]) / L, (b[1] - a[1]) / L], o: XY = [t[1], -t[0]]
    const P = (s: number, h: number, d = 0): V3 => [a[0] + t[0] * s + o[0] * d, a[1] + t[1] * s + o[1] * d, h]
    const N: V3 = [o[0], o[1], 0]
    const quad = (part: Part, s: number, w: number, h0: number, h1: number, d = 0.06) =>
      poly(part, [P(s - w / 2, h0, d), P(s + w / 2, h0, d), P(s + w / 2, h1, d), P(s - w / 2, h1, d)], N)
    /** A round-headed shape: jambs from h0 to the springing, then a semicircle. */
    const arch = (s: number, w: number, h0: number, spring: number, d: number, n = detail ? 8 : 5): V3[] => {
      const pts: V3[] = [P(s - w / 2, h0, d), P(s + w / 2, h0, d)]
      for (let i = 0; i <= n; i++) pts.push(P(s + (w / 2) * Math.cos(Math.PI * i / n), spring + (w / 2) * Math.sin(Math.PI * i / n), d))
      return pts
    }
    const arched = (part: Part, s: number, w: number, h0: number, spring: number, d = 0.08) => poly(part, arch(s, w, h0, spring, d), N)
    /** A block standing out of the wall. */
    const block = (part: Part, s: number, w: number, h0: number, h1: number, d: number, top: Part | null = part, back = false) => {
      const [p, q] = [s - w / 2, s + w / 2]
      poly(part, [P(p, h0, d), P(q, h0, d), P(q, h1, d), P(p, h1, d)], N)
      if (back) poly(part, [P(p, h0, 0), P(q, h0, 0), P(q, h1, 0), P(p, h1, 0)], [-N[0], -N[1], 0])
      poly(part, [P(p, h0, 0), P(p, h0, d), P(p, h1, d), P(p, h1, 0)], [-t[0], -t[1], 0])
      poly(part, [P(q, h0, 0), P(q, h0, d), P(q, h1, d), P(q, h1, 0)], [t[0], t[1], 0])
      if (top) poly(top, [P(p, h1, 0), P(q, h1, 0), P(q, h1, d), P(p, h1, d)], [0, 0, 1])
    }
    /**
     * A window of the house: the glazing, a brick arch band round its head
     * and a sill; in the detail model a mullion and transom.
     */
    const window = (s: number, w: number, h0: number, spring: number, onRender: boolean) => {
      if (onRender || detail) {
        const n = detail ? 8 : 5, R = 0.22, oo = arch(s, w + 2 * R, h0, spring, 0.18, n), ii = arch(s, w, h0, spring, 0.18, n)
        for (let k = 2; k < oo.length - 1; k++) poly(brick, [oo[k], oo[k + 1], ii[k + 1], ii[k]], N)
        if (onRender) for (const sg of [-1, 1]) quad(brick, s + sg * (w / 2 + R / 2), R, h0, spring, 0.18)
      }
      arched(win, s, w, h0, spring, 0.18)
      if (detail) {
        block(render, s, w + 0.3, h0 - 0.18, h0, 0.2)
        quad(render, s, 0.1, h0, spring, 0.24)
        quad(render, s, w, spring - 0.05, spring + 0.05, 0.24)
      }
    }
    return { L, t, o, P, N, quad, arch, arched, block, window }
  }

  // ===== The main house ======================================================
  prism(brick, HOUSE, 0, EAVE, null)
  const fS = face(HOUSE[0], HOUSE[1]), fE = face(HOUSE[1], HOUSE[2]), fN = face(HOUSE[2], HOUSE[3]), fW = face(HOUSE[3], HOUSE[0])
  /** The storeys' windows: ground, first and second floor. */
  const FL: [number, number][] = [[1.0, 2.6], [4.4, 6.2], [8.2, 9.9]]
  const W = 1.25
  /** The facade of one front: brick piers, rendered top storey and frieze, the windows of each bay. */
  function front(f: ReturnType<typeof face>, bays: number[], floors: number[], skipRender: [number, number][] = [], r0 = 6.95) {
    // The frieze under the eaves.
    f.quad(render, f.L / 2, f.L, 10.55, EAVE - 0.2, 0.12)
    f.block(render, f.L / 2, f.L + 0.3, EAVE - 0.2, EAVE, 0.18)
    for (const s of bays) {
      if (skipRender.some(([a, b]) => s > a && s < b)) continue
      // Render panels: the spandrel over the first floor and the top storey.
      f.quad(render, s, W + 0.9, r0, 10.55, 0.12)
      for (const k of floors) f.window(s, W, FL[k][0], FL[k][1], FL[k][0] > r0)
    }
    if (detail) {
      // The dark glazed bands of the brickwork, every few courses.
      for (let h = 0.6; h < 10.4; h += 0.95) f.quad(slate, f.L / 2, f.L - 0.02, h, h + 0.2, 0.06)
      // A granite plinth.
      f.block(render, f.L / 2, f.L + 0.1, 0.02, 0.6, 0.12)
      poly(render, [f.P(-0.05, 0.02, 0), f.P(f.L + 0.05, 0.02, 0), f.P(f.L + 0.05, 0.02, 0.12), f.P(-0.05, 0.02, 0.12)], [0, 0, -1])
    }
  }
  // SSE front: three bays (photo 2971); s runs west to east.
  front(fS, [3.4, 6.1, 8.6], [0, 1, 2], [], 3.9)
  // ENE front over the annex: five second-floor windows, the first floor behind the annex's roof.
  front(fE, [1.6, 3.4, 5.2, 7.0, 8.8].map((s) => s + 0.1), [2])
  // NNW front: no photo, the SSE front's three bays repeated (s runs east to west; keep clear of the turret).
  front(fN, [4.4, 7.2, 9.8], [0, 1, 2])
  // WSW front: two windows each side of the bay (s runs north to south, the bay at y 0.3).
  const sBay = fW.L - (0.3 - YS(XW))
  front(fW, [sBay - 4.9, sBay - 3.2, sBay + 3.3, sBay + 5.0].filter((s) => s > 0.8 && s < fW.L - 0.8), [0, 1, 2])

  // ===== The WSW bay, rising into a copper dormer storey under a bell roof ====
  {
    const cy = 0.3, D = 1.0, wf = 2.2, ws = 3.6
    const CCW: XY[] = [[XW - D, cy + wf / 2], [XW - D, cy - wf / 2], [XW, cy - ws / 2], [XW, cy + ws / 2]]
    prism(brick, CCW, 0, EAVE, null)
    const front = face(CCW[0], CCW[1]), sideS = face(CCW[1], CCW[2]), sideN = face(CCW[3], CCW[0])
    // All brick (photo 2971), its windows in brick arches.
    for (const k of [0, 1, 2]) front.window(front.L / 2, 1.1, FL[k][0], FL[k][1], false)
    for (const sd of [sideS, sideN]) for (const k of [1, 2]) sd.window(sd.L / 2, 0.6, FL[k][0] + 0.2, FL[k][1], false)
    if (detail) for (const sd of [front, sideS, sideN]) for (let h = 0.6; h < EAVE - 0.4; h += 0.95) sd.quad(slate, sd.L / 2, sd.L - 0.02, h, h + 0.2, 0.06)
    // The copper dormer storey over the bay, its window, and the bell roof.
    const top = 13.4
    prism(copper, CCW.map(([x, y]): XY => [x + 0.15 * Math.sign(x - XW + 0.5), y]), EAVE, top, null)
    const df = face(CCW[0], CCW[1])
    df.arched(win, df.L / 2, 1.0, EAVE + 0.4, top - 0.9, 0.22)
    bell(XW - 0.5, cy, 0.75, 1.55, top, 1.7, true)
  }

  /**
   * An ogee "bell" roof over a box: a flared skirt, a waisted neck and a
   * finial, as on the turret dormers; sx, sy are the half widths.
   */
  function bell(cx: number, cy: number, sx: number, sy: number, h: number, H: number, spike: boolean) {
    const prof: [number, number, number][] = detail
      ? [[1.12, 0, 0], [1.0, 0.18, 0], [0.82, 0.45, 0], [0.55, 0.7, 0], [0.32, 0.86, 0], [0.18, 0.95, 0], [0.04, 1, 0]]
      : [[1.1, 0, 0], [0.85, 0.42, 0], [0.45, 0.78, 0], [0.05, 1, 0]]
    const rings = prof.map(([k, f]) => rect(cx - sx * k, cx + sx * k, cy - sy * k, cy + sy * k).map(([x, y]): V3 => [x, y, h + H * f]))
    copper.loft(rings)
    poly(copper, rect(cx - sx * 1.1, cx + sx * 1.1, cy - sy * 1.1, cy + sy * 1.1).map(([x, y]): V3 => [x, y, h]), [0, 0, -1])
    if (spike) turned(copper, cx, cy, [[0.09, h + H - 0.05], [0.09, h + H + 0.3], [0.16, h + H + 0.4], [0.02, h + H + 1.0]], 6)
  }

  // ===== The roof ===========================================================
  /** A hipped roof over a convex ring, each plane clipped by its neighbours, with a flat deck at `deck`. */
  function hipRoof(part: Part, ring: XY[], eave: number, slope: number, deck: number, deckPart: Part) {
    const n = ring.length
    const lines = ring.map((a, i) => {
      const b = ring[(i + 1) % n], l = Math.hypot(b[0] - a[0], b[1] - a[1]), nn: XY = [-(b[1] - a[1]) / l, (b[0] - a[0]) / l]
      return (p: XY) => (p[0] - a[0]) * nn[0] + (p[1] - a[1]) * nn[1]
    })
    const clip = (pts: XY[], f: (p: XY) => number) => {
      const res: XY[] = []
      for (let i = 0; i < pts.length; i++) {
        const p = pts[i], q = pts[(i + 1) % pts.length], fp = f(p), fq = f(q)
        if (fp <= 1e-9) res.push(p)
        if ((fp < -1e-9 && fq > 1e-9) || (fp > 1e-9 && fq < -1e-9)) { const k = fp / (fp - fq); res.push([p[0] + (q[0] - p[0]) * k, p[1] + (q[1] - p[1]) * k]) }
      }
      return res
    }
    const dTop = (deck - eave) / slope
    lines.forEach((L, i) => {
      let region: XY[] = [...ring]
      lines.forEach((M, j) => { if (j !== i) region = clip(region, (p) => L(p) - M(p)) })
      region = clip(region, (p) => L(p) - dTop)
      if (region.length >= 3) poly(part, region.map((p): V3 => [p[0], p[1], eave + L(p) * slope]), [0, 0, 1])
    })
    let top: XY[] = [...ring]
    lines.forEach((L) => { top = clip(top, (p) => dTop - L(p)) })
    if (top.length >= 3) poly(deckPart, top.map((p): V3 => [p[0], p[1], deck]), [0, 0, 1])
    return top
  }
  const O = 0.35
  const RING: XY[] = [[XW - O, YS(XW) - O], [XE + O, YS(XE) - O], [XE + O, YN(XE) + O], [XW - O, YN(XW) + O]]
  const deckRing = hipRoof(slate, RING, EAVE - O * SLOPE + 0.0, SLOPE, DECK, slate)
  // The eaves' soffit, so the overhang does not show through from below.
  poly(slate, RING.map(([x, y]): V3 => [x, y, EAVE - O * SLOPE]), [0, 0, -1])
  // The railing round the roof deck: a solid band in the low model, rails on posts in the detail.
  {
    const cx = deckRing.reduce((k, p) => k + p[0], 0) / deckRing.length, cy = deckRing.reduce((k, p) => k + p[1], 0) / deckRing.length
    const inner = deckRing.map(([x, y]): XY => [cx + (x - cx) * 0.85, cy + (y - cy) * 0.85])
    if (detail) {
      inner.forEach((a, i) => {
        const b = inner[(i + 1) % inner.length], f = face(a, b)
        f.block(slate, f.L / 2, f.L, DECK + 0.76, DECK + 0.86, 0.05, slate, true)
        for (let k = 0; k <= Math.round(f.L / 0.5); k++) f.block(slate, (f.L * k) / Math.round(f.L / 0.5), 0.05, DECK, DECK + 0.8, 0.05, null, true)
      })
    } else {
      inner.forEach((a, i) => { const b = inner[(i + 1) % inner.length], f = face(a, b); f.block(slate, f.L / 2, f.L, DECK, DECK + 0.6, 0.12, slate, true) })
    }
  }
  // Chimneys (DOP): north and south on the WSW half, one on the annex.
  for (const [x, y] of [[-8.6, 3.4], [-8.6, -3.0]] as XY[]) {
    prism(brick, rect(x - 0.5, x + 0.5, y - 0.65, y + 0.65), 12, 16.8, null)
    prism(render, rect(x - 0.6, x + 0.6, y - 0.75, y + 0.75), 16.8, 17.2)
    if (detail) prism(render, rect(x - 0.6, x + 0.6, y - 0.75, y + 0.75), 15.4, 15.6, null)
  }

  // Dormers: a box with a window under a bell roof (DOP: ENE slope y -0.3, -3.8; WSW slope y 3.85, -3.7).
  function dormer(x: number, y: number, dir: 1 | -1, w: number) {
    const d = 1.4, h0 = EAVE + 0.25, h1 = h0 + 1.3
    const xf = x, xb = x - dir * d
    const ring: XY[] = dir > 0 ? rect(xb, xf, y - w / 2, y + w / 2) : rect(xf, xb, y - w / 2, y + w / 2)
    prism(copper, ring, EAVE, h1, null)
    const f = dir > 0 ? face([xf, y - w / 2], [xf, y + w / 2]) : face([xf, y + w / 2], [xf, y - w / 2])
    if (w > 1.6) { for (const sg of [-1, 1]) f.quad(win, w / 2 + sg * w / 4, w / 2 - 0.35, h0 + 0.1, h1 - 0.25) } else f.quad(win, w / 2, w - 0.5, h0 + 0.1, h1 - 0.25)
    if (detail) f.quad(render, w / 2, w, h0 - 0.15, h0 + 0.1, 0.07)
    bell((xf + xb) / 2, y, d / 2 + 0.05, w / 2 + 0.05, h1, 1.1, true)
  }
  dormer(XE + 0.06, -0.3, 1, 2.0)
  dormer(XE + 0.06, -3.8, 1, 1.4)
  dormer(XW - 0.06, 3.85, -1, 1.3)
  dormer(XW - 0.06, -3.7, -1, 1.3)

  // ===== The corner turret ====================================================
  {
    // A corbel, the round brick shaft, the rendered top with the clock, the cone.
    turned(brick, TX, TY, [[0.2, 3.6], [TR, 4.6], [TR, 10.4]])
    turned(render, TX, TY, [[TR, 10.4], [TR, 12.9], [TR + 0.12, 12.9], [TR + 0.12, 13.1]])
    turned(copper, TX, TY, [[TR + 0.3, 13.1], [TR * 0.75, 14.0], [0.03, 16.9]])
    poly(copper, ngon(TX, TY, TR + 0.3, seg).map(([x, y]): V3 => [x, y, 13.1]), [0, 0, -1])
    turned(copper, TX, TY, [[0.07, 16.85], [0.07, 17.2], [0.14, 17.3], [0.02, 17.8]], 6)
    // Clock dials facing ENE and NNW, and slit windows down the shaft (ENE side).
    const dial = (ang: number, h: number, r: number, part: Part, d: number) => {
      const c: XY = [Math.cos(ang), Math.sin(ang)], R = TR + d
      const f = face([TX + R * c[0] + c[1], TY + R * c[1] - c[0]], [TX + R * c[0] - c[1], TY + R * c[1] + c[0]])
      poly(part, Array.from({ length: seg }, (_, i) => f.P(1 + r * Math.cos(2 * Math.PI * i / seg), h + r * Math.sin(2 * Math.PI * i / seg), 0)), f.N)
      return f
    }
    dial(0, 12.0, 0.5, slate, 0.06)
    dial(Math.PI / 2, 12.0, 0.32, win, 0.06)
    if (detail) { dial(0, 12.0, 0.42, render, 0.12); dial(0, 12.0, 0.08, slate, 0.18) }
    for (const ang of [0.35, 1.2]) for (const [h0, h1] of [[5.0, 6.4], [8.4, 9.8], [11.2, 11.6]] as [number, number][]) {
      const c: XY = [Math.cos(ang), Math.sin(ang)], R = TR + 0.04
      const f = face([TX + R * c[0] + c[1] * 0.25, TY + R * c[1] - c[0] * 0.25], [TX + R * c[0] - c[1] * 0.25, TY + R * c[1] + c[0] * 0.25])
      if (h1 - h0 > 1) f.arched(win, 0.25, 0.42, h0, h1 - 0.21, 0.02)
    }
    if (detail) for (let h = 5.0; h < 10.3; h += 0.95) turned(slate, TX, TY, [[TR + 0.06, h], [TR + 0.06, h + 0.2]])
  }

  // ===== The annex and the tip block =========================================
  {
    const AE = 5.2, AR = 7.0
    prism(brick, ANNEX, 0, AE, null)
    const yR0 = (YS(XE) + YN(XE)) / 2, yR1 = (-7.41 + 1.49) / 2
    const o = 0.3
    const sw: V3 = [XE, YS(XE) - o, AE - 0.15], se: V3 = [12.25, -7.41 - o, AE - 0.15]
    const nw: V3 = [XE, YN(XE) + o, AE - 0.15], ne: V3 = [12.25, 1.49 + o, AE - 0.15]
    const rw: V3 = [XE, yR0, AR], re: V3 = [12.25, yR1, AR]
    poly(roof, [sw, se, re], [0, -1, 1]); poly(roof, [sw, re, rw], [0, -1, 1])
    poly(roof, [nw, rw, re], [0, 1, 1]); poly(roof, [nw, re, ne], [0, 1, 1])
    // The roof as a 15 cm slab: sloped undersides and a fascia round the eaves and the ENE verge,
    // so the overhang is closed where it runs past the gable.
    const dn = (p: V3): V3 => [p[0], p[1], p[2] - 0.15]
    poly(roof, [sw, se, re].map(dn), [0, 1, -1]); poly(roof, [sw, re, rw].map(dn), [0, 1, -1])
    poly(roof, [nw, rw, re].map(dn), [0, -1, -1]); poly(roof, [nw, re, ne].map(dn), [0, -1, -1])
    poly(roof, [sw, se, dn(se), dn(sw)], [0, -1, 0]); poly(roof, [nw, ne, dn(ne), dn(nw)], [0, 1, 0])
    poly(roof, [se, re, dn(re), dn(se)], [1, 0, 0]); poly(roof, [re, ne, dn(ne), dn(re)], [1, 0, 0])
    // The ENE gable wall.
    const g = face([11.96, -7.41], [12.11, 1.49])
    poly(brick, [g.P(0, AE), g.P(g.L, AE), g.P(yR1 + 7.41, AR)], g.N)
    // Its windows: two pairs over the ground floor, two in the gable, the wide shuttered door.
    for (const s of [2.2, 3.3, 5.6, 6.7]) g.quad(win, s, 0.85, 3.0, 4.0)
    for (const s of [3.6, 5.3]) if (detail) { g.quad(win, s, 0.8, 5.0, AE - 0.1); g.quad(win, s, 0.8, AE + 0.15, 5.9) } else g.quad(win, s, 0.8, 5.0, 5.9)
    g.quad(win, 7.6, 1.6, 0.02, 2.5)
    if (detail) { g.quad(roof, 7.6 - 1.25, 0.8, 0.05, 2.5, 0.07); g.quad(roof, (8.45 + g.L - 0.03) / 2, g.L - 0.03 - 8.45, 0.05, 2.5, 0.07); g.block(render, g.L / 2, g.L, AE - 0.1, AE + 0.15, 0.1) }
    // The long walls: a row of small windows on each.
    const as = face([XE, YS(XE)], [11.9, -7.41]), an = face([12.11, 1.49], [XE, YN(XE)])
    for (const f of [as, an]) for (let s = 1.5; s < f.L - 1; s += 1.6) { f.quad(win, s, 0.7, 3.1, 4.2); if (detail || f === as) f.quad(win, s, 0.7, 1.0, 2.2) }
    // The flat-roofed block at the tip, with a brick parapet.
    prism(brick, TIP, 0, 3.4, roof)
    TIP.forEach((a, i) => { const b = TIP[(i + 1) % TIP.length], f = face(a, b); f.block(render, f.L / 2, f.L + 0.12, 3.4, 3.6, 0.06) })
    const tf = face(TIP[1], TIP[2])
    tf.quad(win, 1.4, 1.0, 0.9, 2.3)
    const ts = face(TIP[0], TIP[1])
    for (const s of [1.5, 3.5, 5.5]) ts.quad(win, s, 0.9, 1.0, 2.3)
    // The annex chimney (DOP), slim and tall.
    prism(brick, rect(4.0, 4.6, -1.1, -0.5), 5.5, 8.4, render)
  }

  // Stand everything on the quay: every point above the ground goes up by
  // LIFT, so only the walls run down to y = 0.
  for (const part of [brick, render, slate, copper, win, roof]) for (let i = 1; i < part.pos.length; i += 3) if (part.pos[i] > 1e-4) part.pos[i] += LIFT
  return { brick, render, slate, copper, win, roof }
}

// ===== Materials ============================================================
const lit = (share: number) => (p: V3, n: V3) => (n[2] > 0.6 ? 0.1 : p[2] > 13.5 + LIFT ? 0 : share)
if (import.meta.main) {
  for (const detail of [false, true]) {
    const m = build(detail)
    const parts = [
      { part: m.brick, material: { ...finish('wasserschloss-brick', 0x7f4a3e), floodlight: lit(0.85) } as MaterialSpec },
      { part: m.render, material: { ...finish('wasserschloss-render', 0xdcd6cb), floodlight: lit(1) } as MaterialSpec },
      { part: m.slate, material: { ...finish('wasserschloss-slate', 0x55555c) } },
      { part: m.copper, material: { ...finish('wasserschloss-verdigris', 0x8fbaa2, 0.6) } },
      { part: m.win, material: { ...PALETTE.window } },
      { part: m.roof, material: { ...finish('wasserschloss-annex-roof', 0x9e958b) } },
    ]
    const name = detail ? 'hamburg-wasserschloss.detail' : 'hamburg-wasserschloss'
    const glb = writeGlb('hamburg-wasserschloss', parts)
    await Bun.write(new URL(`../models/${name}.glb`, import.meta.url), glb)
    console.log(`${name} ${parts.reduce((k, p) => k + p.part.triangles, 0)} triangles, ${(glb.length / 1024).toFixed(0)} KB`)
  }
}
