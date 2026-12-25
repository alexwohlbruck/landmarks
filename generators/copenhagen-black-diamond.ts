/**
 * The Royal Library, Copenhagen: the Black Diamond (Den Sorte Diamant, Schmidt
 * Hammer Lassen, 1999) with everything it joins above ground. Three enclosed
 * bridges cross Christians Brygge to a glass-fronted annexe that stands
 * against Hans J. Holm's brick library of 1906, inside the same OSM outline,
 * so the old library belongs to this model. So does the low sandstone wing
 * ("Fisken") along the quay, which is part of the Diamond's outline.
 *
 * Plan: OSM relation/19856927 and /19856926 (both mapped at roof level).
 * Heights, leans and window positions: cameras of thirteen openly licensed
 * photographs solved together against the OSM plan (Jakub Halun CC BY-SA 4.0,
 * Aram Zucker-Scharff CC BY 2.0, Ole Palnatoke Andersen CC BY-SA 2.0, Marco
 * Zanferrari CC BY-SA 2.0, Bjoertvedt CC BY-SA 3.0, Johan Wessman / News
 * Oresund CC BY 2.0, and others; the catalog lists them). They put the roof
 * 25.7 m above the pavement, the granite's underside at 3.15 m, and the four
 * faces out of plumb by 2.1 to 5.5 m.
 * The two upper bridges pass through the open part of the annexe's screen,
 * above its roof; the photo from the square (Den Sorte Diamant 7, by Thue,
 * public domain) shows something dark and closed behind the glass there but
 * not its form, so the closed landings each bridge enters are estimated.
 * Not photographed, so kept plain or estimated: the middle of the Diamond's
 * north-east face, the land side of the low wing beyond its first bay, the old
 * library's courts and its low addition at the north-east end. The old
 * library's own north-east windows and gable follow a photograph of 1909
 * (Peter Elfelt, CC BY 4.0). The ivy on its porch is left out.
 */
import { Part, type V3 } from './mesh'
import { PALETTE, finish } from './palette'
import { type XY, Wall, arc, arched, face, rectRing, ship, up } from './copenhagen-rosenborg'

/** From the frame the photos were measured in to the anchor. */
const DX = -11.15, DY = 0.35

// ---------------------------------------------------------------- measured
const H = 25.7, ZB = 3.15 // roof, and the underside of the granite body
/** The four sheared faces: the coordinate of each at the roof, and how far it has moved at the underside. */
const X0: XY = [-54.97, 2.1], X1: XY = [26.8, 5.5], YF: XY = [-20.11, 3.63], YB: XY = [19.67, 2.71]
/** Sides of the atrium cleft on the harbour front. */
const XA: XY = [-22.09, 4.61], XB: XY = [0.92, -3.54]
const at = ([a, d]: XY, z: number) => a + (d * (H - z)) / (H - ZB)

/** A leaning face: `pt(u, z, d)` with u the free horizontal coordinate and d out from it. */
type Lean = { pt: (u: number, z: number, d?: number) => V3; out: V3 }
const FRONT: Lean = { pt: (u, z, d = 0) => [u, at(YF, z) - d, z], out: [0, -1, 0] }
const BACK: Lean = { pt: (u, z, d = 0) => [u, at(YB, z) + d, z], out: [0, 1, 0] }
const SW: Lean = { pt: (u, z, d = 0) => [at(X0, z) - d, u, z], out: [-1, 0, 0] }
const NE: Lean = { pt: (u, z, d = 0) => [at(X1, z) + d, u, z], out: [1, 0, 0] }
/** The glass screen of the annexe across the street leans away from it. */
const SCREEN: Lean = { pt: (u, z, d = 0) => [u, 35.2 + z * 0.105 - d, z], out: [0, -1, 0] }
const panel = (p: Part, f: Lean, u0: number, u1: number, z0: number, z1: number, d = 0) =>
  face(p, [f.pt(u0, z0, d), f.pt(u1, z0, d), f.pt(u1, z1, d), f.pt(u0, z1, d)], f.out)

/** Window bands, [from, to] along each face: seven office storeys, each a band under a thin one. */
const ROW = [22.8, 19.25, 15.7, 12.15, 8.65, 5.1], HI = [23.9, 20.4, 16.8, 13.3, 9.85, 6.25]
const BANDS: { f: Lean; main: XY[][]; hi: XY[][] }[] = [
  {
    f: SW,
    main: [[[8.1, 17.7], [-11, 5.5], [-18, -14.6]], [[14.2, 17.7], [0.8, 11.6], [-4, -0.5], [-16.9, -5.3]], [[14.2, 17.7], [0.8, 12.8], [-5.1, -0.5], [-16.8, -7.6]], [[14.1, 17.6], [10.4, 12.8]], [[14.1, 17.6], [10.4, 12.8]], [[11.7, 17.5], [-1.5, 9.2], [-13, -3.9]]],
    hi: [[[8.1, 15.3], [-13.5, -1.8]], [[8.1, 16.5], [-14.5, -4.1]], [[1.9, 12.8], [-5.2, -1.7], [-16.8, -13.4]], [[9.4, 12.8], [-6.6, 3.3]], [[14.1, 20.1], [9.3, 12.8], [-14.5, -0.5]], [[11.7, 20], [-1.5, 6.8], [-9.4, -3.8]]],
  },
  {
    f: FRONT,
    main: [[[-53.2, -48.4], [-45.9, -31.1], [-29.8, -23.7], [2.5, 17.3], [18.4, 25.8]], [[-50.4, -34.8], [-32.1, -23.7]], [[-48.3, -36.1], [-34.7, -22.6], [8.8, 19.8], [22, 26.9]], [], [], [[-46.8, -37], [-34.3, -29.8], [-27.1, -22.5], [0.2, 6.1], [8.6, 18.4], [22, 26.8]]],
    hi: [[[-52, -43.5], [-40.9, -36.1], [-33.4, -23.7], [2.5, 10], [12.4, 25.9]], [[-48.3, -38.5], [-35.9, -23.7]], [[-50.7, -37.8], [-34.8, -24.9], [2.5, 9.9], [17.4, 27]], [[-51.8, -45.8], [-40.7, -22.3], [1.3, 12.3], [15.2, 26.9]], [[-44.4, -37.6], [-32.1, -22.6], [13.7, 26.9]], [[-50.7, -47.1], [-40.5, -22.6], [1.3, 12.3], [18.5, 29.4]]],
  },
  {
    f: NE,
    main: [[[-18, -15]], [[-17.3, -9], [4.6, 9.2], [10.1, 16.8]], [[-17.5, -9], [6.6, 16.8]], [[6.9, 9.4], [12.2, 14], [15, 17.9]], [], []],
    hi: [[], [[-15.7, -9], [3.9, 10.8], [11.8, 18]], [[-18, -9], [4.8, 17.8]], [[14.9, 18.9]], [], []],
  },
]

// The old library: outer walls, courtyards, axis of the garden front.
const LX0 = -53.4, LX1 = 27.6, LY0 = 43.9, LY1 = 100, AX = -12.6, EAVE = 15.7
const COURTS = [[-42.3, 57.1, -20.4, 75.7], [-8.2, 57.1, 13.95, 75.7]]

function build(detail: boolean) {
  const granite = new Part(), brick = new Part(), stone = new Part(), pale = new Part(), win = new Part(), glass = new Part()
  const box = (p: Part, x0: number, x1: number, y0: number, y1: number, z0: number, z1: number, under = false) => {
    const r = rectRing(x0, y0, x1, y1)
    p.loft([up(r, z0), up(r, z1)]); p.cap(up(r, z1), true); if (under) p.cap(up(r, z0), false)
  }
  const flat = (p: Part, x0: number, x1: number, y0: number, y1: number, z: number, d = 1) =>
    face(p, [[x0, y0, z], [x1, y0, z], [x1, y1, z], [x0, y1, z]], [0, 0, d])
  /** A square bar between two points, seen from every side. */
  const bar = (p: Part, a: V3, b: V3, r: number, caps = true) => {
    const d = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], l = Math.hypot(...d), t = d.map((v) => v / l)
    const s: V3 = Math.abs(t[2]) > 0.95 ? [1, 0, 0] : [-t[1] / Math.hypot(t[0], t[1]), t[0] / Math.hypot(t[0], t[1]), 0]
    const w: V3 = [t[1] * s[2] - t[2] * s[1], t[2] * s[0] - t[0] * s[2], t[0] * s[1] - t[1] * s[0]]
    const c = [[1, 1], [-1, 1], [-1, -1], [1, -1]]
    const q = (o: V3, k: number): V3 => [0, 1, 2].map((i) => o[i] + r * (c[k][0] * s[i] + c[k][1] * w[i])) as V3
    for (let k = 0; k < 4; k++) {
      const j = (k + 1) % 4, m = [0, 1, 2].map((i) => (c[k][0] + c[j][0]) * s[i] + (c[k][1] + c[j][1]) * w[i]) as V3
      face(p, [q(a, k), q(a, j), q(b, j), q(b, k)], m)
    }
    if (caps) { face(p, [0, 1, 2, 3].map((k) => q(a, k)), d.map((v) => -v) as V3); face(p, [0, 1, 2, 3].map((k) => q(b, k)), d as V3) }
  }

  // ================================================================ the Diamond
  // Granite: two blocks with the cleft between them, one body over the street.
  const REC = 1.0 // how far the atrium glass stands back from the granite
  const blocks: [XY, XY][] = [[X0, XA], [XB, X1]]
  for (const [l, r] of blocks) {
    const q = (z: number): V3[] => [[at(l, z), at(YF, z), z], [at(r, z), at(YF, z), z]]
    face(granite, [...q(ZB), ...q(H).reverse()], [0, -1, 0])
  }
  panel(granite, SW, 0, 0, ZB, H)
  for (const [f, s] of [[SW, -1], [NE, 1]] as [Lean, number][])
    face(granite, [f.pt(at(YF, ZB), ZB), f.pt(at(YB, ZB), ZB), f.pt(at(YB, H), H), f.pt(at(YF, H), H)], [s, 0, 0])
  // The atrium behind the cleft: one closed room. Its two sides start on the leaning edges
  // at the glass and settle into upright walls (OSM's plan) that run to the back wall; floor
  // and ceiling share their corners. After interior photos on Commons: pale concrete strips
  // beside the glass, glazed gallery walls, and a pale wave of parapet on every storey that
  // ends in the back wall. How deep the room is and what closes it at the back is estimated.
  const ZF = ZB + 0.1, ZC = H - 0.5, YR = 17, inner = (z: number) => at(YF, z) + REC
  const LINE_A: XY[] = [[-22.2, -5.5], [-22.2, 7], [-20.85, 11.5], [-18.6, 15.5], [-18.6, YR]]
  const LINE_B: XY[] = [[-3.2, -5.5], [-3.5, 7], [-5.7, 11.5], [-5.9, 15.5], [-6, YR]]
  /** The room's outline on one side at height z, from the glass to the back wall. */
  const outline = (e: XY, line: XY[], z: number): V3[] => [[at(e, z), inner(z), z], ...line.map(([x, y]): V3 => [x, y, z])]
  const sideX = (o: V3[], y: number) => {
    for (let i = 0; i < o.length - 1; i++) if (y <= o[i + 1][1]) return o[i][0] + ((o[i + 1][0] - o[i][0]) * (y - o[i][1])) / (o[i + 1][1] - o[i][1])
    return o[o.length - 1][0]
  }
  const LV = [1, 2, 3, 4, 5].map((k) => ZB + 0.3 + k * 3.55) // gallery floors
  const wave: ((y: number, k: number) => number)[] = []
  for (const [e, s, line] of [[XA, 1, LINE_A], [XB, -1, LINE_B]] as [XY, number, XY[]][]) {
    // Outside the glass the edge is granite; above the ceiling so are the sides of the roof opening.
    face(granite, [[at(e, ZB), at(YF, ZB), ZB], [at(e, H), at(YF, H), H], [at(e, H), inner(H), H], [at(e, ZB), inner(ZB), ZB]], [s, 0, 0])
    const c = [...outline(e, line, ZC).slice(0, 5), [line[4][0], 19.4, ZC] as V3].filter((_, i) => s < 0 || i !== 3) // on the roof's edge, which is straight there
    for (let i = 0; i < c.length - 1; i++) face(granite, [c[i], c[i + 1], [c[i + 1][0], c[i + 1][1], H], i ? [c[i][0], c[i][1], H] : [at(e, H), inner(H), H]], [s, 0, 0])
    const lo = outline(e, line, ZF), hi = outline(e, line, ZC), nz = detail ? 6 : 3
    const pier = (z: number): V3[] => { const o = outline(e, line, z), y = inner(z) + 3; return [o[0], [sideX(o, y), y, z], o[1]] }
    for (let i = 0; i < nz; i++) { // the concrete strip beside the glass, then the wall turning from leaning to upright
      const p = pier(ZF + ((ZC - ZF) * i) / nz), q = pier(ZF + ((ZC - ZF) * (i + 1)) / nz)
      face(pale, [p[0], p[1], q[1], q[0]], [s, 0, 0]); face(win, [p[1], p[2], q[2], q[1]], [s, 0, 0])
    }
    for (let i = 1; i < lo.length - 1; i++) face(win, [lo[i], lo[i + 1], hi[i + 1], hi[i]], [s, 0, 0])

    const T = detail ? Array.from({ length: 15 }, (_, i) => i / 14) : [0, 0.17, 0.4, 0.64, 1], th = 0.2
    const lip = (y: number, k: number) => {
      const z = LV[k], g = inner(z), r = Math.min(1, (y - g) / 6)
      return sideX(outline(e, line, z), y) + s * (r * (2 - r) * (1.6 + 0.9 * Math.sin(y * 0.33 + (k + 1) * 0.9 + (s < 0 ? 1 : 0))) - 0.1) // it grows out of the wall
    }
    wave.push(lip)
    LV.forEach((z, k) => {
      const g = inner(z), o = outline(e, line, z), zu = detail ? z - 0.35 : z, d = detail ? th : 0
      for (let i = 0; i < T.length - 1; i++) {
        const [y0, y1] = [T[i], T[i + 1]].map((t) => g + (YR - g) * t), x0 = lip(y0, k), x1 = lip(y1, k)
        const w0 = sideX(o, y0) - s, w1 = sideX(o, y1) - s // the slab runs on into the wall
        face(pale, [[x0, y0, zu], [x1, y1, zu], [x1, y1, z + 1], [x0, y0, z + 1]], [s, 0, 0])
        face(pale, [[x0 - s * d, y0, z], [x1 - s * d, y1, z], [x1 - s * d, y1, z + 1], [x0 - s * d, y0, z + 1]], [-s, 0, 0])
        if (detail) face(pale, [[x0, y0, z + 1], [x1, y1, z + 1], [x1 - s * d, y1, z + 1], [x0 - s * d, y0, z + 1]], [0, 0, 1])
        face(granite, [[x0, y0, z], [x1, y1, z], [w1, y1, z], [w0, y0, z]], [0, 0, 1])
        face(detail ? pale : granite, [[x0, y0, zu], [x1, y1, zu], [w1, y1, zu], [w0, y0, zu]], [0, 0, -1])
      }
    })
  }
  { // floor and ceiling, row by row between the two sides; the back wall and its galleries
    for (const [z, d] of [[ZF, 1], [ZC, -1]]) {
      const l = outline(XA, LINE_A, z), r = outline(XB, LINE_B, z)
      for (let i = 0; i < l.length - 1; i++) face(granite, [l[i], r[i], r[i + 1], l[i + 1]], [0, 0, d])
    }
    face(win, [[-18.6, YR, ZF], [-6, YR, ZF], [-6, YR, ZC], [-18.6, YR, ZC]], [0, -1, 0])
    for (const z of LV) face(pale, [[-18.6, YR - 0.06, z], [-5.99, YR - 0.06, z], [-5.99, YR - 0.06, z + 1], [-18.6, YR - 0.06, z + 1]], [0, -1, 0])
    // The slanting footbridge between the first galleries.
    const z = LV[0] + 0.06, zb = z - 0.55, ya = 1.2, yb = -3.4, w = 2
    const [a0, a1, b0, b1] = [wave[0](ya, 0) - 0.1, wave[0](ya + w, 0) - 0.1, wave[1](yb, 0) + 0.1, wave[1](yb + w, 0) + 0.1]
    const q = (h: number): V3[] => [[a0, ya, h], [b0, yb, h], [b1, yb + w, h], [a1, ya + w, h]], t = q(z), u = q(zb)
    face(pale, t, [0, 0, 1]); face(granite, u, [0, 0, -1]); face(granite, [u[0], u[1], t[1], t[0]], [0, -1, 0]); face(granite, [u[3], u[2], t[2], t[3]], [0, 1, 0])
    if (detail) {
      for (const x of [-13.9, -12]) { // the travelators up to the bridge over the street
        const p = (k: number, y: number, h: number): V3 => [x + k * 0.55, y, h], y0 = -8, zt = LV[0]
        face(pale, [p(-1, y0, ZF), p(1, y0, ZF), p(1, YR, zt), p(-1, YR, zt)], [0, 0, 1])
        for (const k of [-1, 1]) face(granite, [p(k, y0, ZF), p(k, YR, ZF), p(k, YR, zt)], [k, 0, 0])
      }
      for (const y of [-13, -8, -3, 2, 7, 12]) { // beams under the rooflights
        const o = [outline(XA, LINE_A, ZC), outline(XB, LINE_B, ZC)], b = (h: number, m: number): V3[] => o.map((v, i) => [sideX(v, y) + (i ? 1 : -1), y + m, h])
        const [f, k, F, K] = [b(ZC - 0.6, 0), b(ZC - 0.6, 0.7), b(ZC, 0), b(ZC, 0.7)]
        face(pale, [f[0], f[1], k[1], k[0]], [0, 0, -1]); face(pale, [f[0], f[1], F[1], F[0]], [0, -1, 0]); face(pale, [k[0], k[1], K[1], K[0]], [0, 1, 0])
      }
    }
  }
  // The atrium's glass front, its joints, the sill and the truss behind its top.
  const G: Lean = { pt: (u, z, d = 0) => FRONT.pt(u, z, d - REC), out: FRONT.out }
  const GT = 25.3
  face(glass, [G.pt(at(XA, ZB), ZB), G.pt(at(XB, ZB), ZB), G.pt(at(XB, GT), GT), G.pt(at(XA, GT), GT)], G.out)
  const jw = detail ? 0.05 : 0.09
  const inCleft = (x: number, z: number) => x > at(XA, z) && x < at(XB, z)
  for (let i = 0; i < 9; i++) {
    const x = -21.6 + i * 2.46
    if (!detail && i % 2 === 1) continue
    let z0 = ZB + 0.1
    while (z0 < GT && !inCleft(x - jw, z0) && !inCleft(x + jw, z0)) z0 += 0.05 // down to the granite edge
    if (z0 < GT - 1) panel(granite, G, x - jw, x + jw, z0, GT, 0.06)
  }
  for (let k = 1; k < 13; k++) if (detail || k % 2 === 0) { const z = ZB + 0.45 + k * 1.76; panel(granite, G, at(XA, z), at(XB, z), z - jw, z + jw, 0.05) }
  panel(pale, G, at(XA, 3.2) - 0.1, at(XB, 3.2) + 0.1, 2.9, 3.35, 0.95); flat(pale, at(XA, 3.2), at(XB, 3.2), -16.45, -15.3, 3.35); flat(pale, at(XA, 3.2), at(XB, 3.2), -16.39, -14, 2.9, -1)
  panel(pale, G, at(XA, H), at(XB, H), GT - 0.15, H - 0.2, 0.11); flat(pale, at(XA, H), at(XB, H), at(YF, H) + REC - 0.12, -17.4, H - 0.2)
  const tr = detail ? 0.12 : 0.2, ty = at(YF, 23) + 2.1
  for (const z of [21.6, 24.9]) bar(pale, [-22, ty, z], [1, ty, z], tr, false)
  const tn = detail ? 9 : 5
  for (let i = 0; i < tn; i++) { const x = -21.8 + (i * 22.6) / tn; bar(pale, [x, ty, 21.6], [x + 22.6 / tn / (detail ? 1 : 1), ty, 24.9], tr * 0.8, false); if (detail) bar(pale, [x, ty, 21.6], [x, ty, 24.9], tr * 0.7) }

  // Window bands.
  for (const { f, main, hi } of BANDS) {
    main.forEach((segs, r) => {
      for (const [a, b] of segs) {
        const h = detail ? 0.44 : 0.55
        panel(win, f, a, b, ROW[r] - h, ROW[r] + h, 0.05)
        if (detail) { const n = Math.round((b - a) / 2.4); for (let i = 1; i < n; i++) { const u = a + ((b - a) * i) / n; panel(granite, f, u - 0.05, u + 0.05, ROW[r] - h, ROW[r] + h, 0.08) } }
      }
    })
    hi.forEach((segs, r) => {
      if (!detail && main[r].length > 1) return // the low model keeps the thin bands only where they stand alone
      for (const [a, b] of segs) panel(win, f, a, b, HI[r] - (detail ? 0.19 : 0.28), HI[r] + (detail ? 0.19 : 0.28), 0.05)
    })
  }
  // The opening on to the low wing's roof terrace.
  panel(win, NE, 6, 19.4, 7.7, 10, 0.05)
  if (detail) for (const u of [9.3, 12.7, 16]) panel(granite, NE, u - 0.08, u + 0.08, 7.7, 10, 0.09)

  // Street side: a glass curtain wall in dark frames.
  const bl = (z: number) => at(X0, z) + 0.35, br = (z: number) => at(X1, z) - 0.35
  face(win, [BACK.pt(at(X0, ZB), ZB), BACK.pt(at(X1, ZB), ZB), BACK.pt(at(X1, H), H), BACK.pt(at(X0, H), H)], BACK.out)
  for (const s of [0, 1]) face(s ? granite : pale, (s ? [br(ZB), at(X1, ZB), at(X1, H), br(H)] : [at(X0, ZB), bl(ZB), bl(H), at(X0, H)]).map((x, i) => BACK.pt(x, i < 2 ? ZB : H, 0.05)), BACK.out)
  for (let k = 0; k < 7; k++) {
    const z = ZB + 0.05 + k * 3.6
    panel(granite, BACK, at(X0, z), at(X1, z), z, z + 0.5, 0.1)
    if (detail) for (const o of [1.4, 2.5]) if (z + o < H) panel(granite, BACK, at(X0, z + o), at(X1, z + o), z + o, z + o + 0.12, 0.08)
  }
  const nm = detail ? 27 : 9
  for (let i = 1; i < nm; i++) { const x = -52.9 + (i * 79.5) / nm; panel(granite, BACK, x - jw, x + jw, ZB, H, 0.05) }

  // Underside, ground storey and the granite leg at the harbour corner.
  face(granite, [[at(X0, ZB), at(YF, ZB), ZB], [at(X1, ZB), at(YF, ZB), ZB], [at(X1, ZB), at(YB, ZB), ZB], [at(X0, ZB), at(YB, ZB), ZB]], [0, 0, -1])
  const gx0 = -49.3, gx1 = 29.4, gy0 = -14.2, gy1 = 19.2
  const ground = rectRing(gx0, gy0, gx1, gy1).map((a, i, r) => new Wall(a, r[(i + 1) % 4]))
  const [GF, GE, GB, GW] = ground
  for (const w of [GF, GW]) { w.rect(win, 0, w.L, 0.25, ZB); w.rect(pale, 0, w.L, 0, 0.25); w.rect(pale, 0, w.L, 0.25, 0.4, 0.05) }
  GE.rect(granite, 0, GE.L, 0, ZB); GB.rect(pale, 0, GB.L, 0, ZB)
  GB.rect(win, 0.5, 9, 0.2, 2.9, 0.06); GB.rect(win, 27, 33, 0.2, 2.9, 0.06) // glazed bays in the stone street wall
  for (const w of [GF, GW]) { const n = Math.round(w.L / (detail ? 3.6 : 9)); for (let i = 1; i < n; i++) { const u = (i * w.L) / n; w.rect(granite, u - (detail ? 0.12 : 0.25), u + (detail ? 0.12 : 0.25), 0.25, ZB, 0.08) } }
  // Doors: two in the atrium front, one each side of it (harbour), one to the square.
  const door = (w: Wall, u: number, hw: number) => {
    if (detail) { w.rect(pale, u - hw - 0.12, u + hw + 0.12, 0.1, 2.7, 0.12); w.rect(win, u - hw, u - 0.05, 0.12, 2.55, 0.16); w.rect(win, u + 0.05, u + hw, 0.12, 2.55, 0.16) }
    else { w.rect(pale, u - hw - 0.2, u + hw + 0.2, 0.1, 2.75, 0.13); w.rect(win, u - hw + 0.1, u + hw - 0.1, 0.12, 2.5, 0.18) }
  }
  for (const x of [-30.5, -15.1, -5.6, 11.2, 18.6]) door(GF, GF.ux(x), 1.25)
  for (const y of [-6, 7]) door(GW, GW.uy(y), 1.25)
  for (const [x, s] of [[at(XA, ZB), 1], [at(XB, ZB), -1]] as XY[]) { // the raking posts under the cleft's edges
    const y = -15.3; face(pale, [[x, y, ZB - 0.2], [x + s * 0.75, y, ZB - 0.2], [x + s * 1.1, y, 0], [x + s * 0.35, y, 0]], [0, -1, 0])
  }
  { // leg
    const a = (z: number): V3[] => [[20.6 + (ZB - z) * 0.35, at(YF, z), z], [29.3, at(YF, z), z], [29.3, -13, z], [20.6 + (ZB - z) * 0.35, -13, z]]
    granite.loft([a(0), a(ZB)])
  }

  // Roof: granite edge, sawtooth rooflights over the atrium, light wells, plant.
  const R = H - 0.45, e = 0.5
  const roofs: XY[][] = [[[X0[0], YF[0]], [XA[0], YF[0]], [-22.3, -5.5], [-22.3, 7], [-18.6, 15.5], [-18.6, YB[0]], [X0[0], YB[0]]], [[XB[0], YF[0]], [X1[0], YF[0]], [X1[0], YB[0]], [-6, YB[0]], [-6, 11.7], [-3.4, 7.1], [-3.2, -5.5]]]
  for (const r of roofs) {
    const c: XY = [r.reduce((s, p) => s + p[0], 0) / r.length, r.reduce((s, p) => s + p[1], 0) / r.length]
    const inn = r.map(([x, y]): XY => [x + Math.sign(c[0] - x) * e, y + Math.sign(c[1] - y) * e])
    for (let i = 0; i < r.length; i++) {
      const j = (i + 1) % r.length
      face(granite, [[...r[i], H], [...r[j], H], [...inn[j], H], [...inn[i], H]] as V3[], [0, 0, 1])
      face(granite, [[...inn[i], R], [...inn[j], R], [...inn[j], H], [...inn[i], H]] as V3[], [c[0] - inn[i][0], c[1] - inn[i][1], 0].map((v, k) => (k === 2 ? 0 : v)) as V3)
      face(granite, [[...c, R], [...inn[i], R], [...inn[j], R]] as V3[], [0, 0, 1])
    }
  }
  face(granite, [[-18.6, YB[0], H], [-6, YB[0], H], [-6, YB[0] - 1, H], [-18.6, YB[0] - 1, H]], [0, 0, 1])
  flat(pale, -22.3, 1, -19, YB[0] - 0.9, R - 0.03) // the roof under the rooflights, seen between them and the granite
  const teeth = detail ? 10 : 7, half = (y: number): XY => {
    const l = y < -5.5 ? -22.09 : y < 7 ? -22.2 : y < 15.5 ? -22.2 + ((y - 7) / 8.5) * 3.6 : -18.6
    return [l, y < -5.5 ? 0.92 - ((y + 20.1) / 14.6) * 4.1 : y < 7 ? -3.3 : y < 11.7 ? -3.4 - ((y - 7) / 4.7) * 2.5 : -6]
  }
  for (let i = 0; i < teeth; i++) {
    const y0 = -17.4 + (i * 36) / teeth, y1 = y0 + 36 / teeth, [a, b] = half((y0 + y1) / 2), zt = H + 1.0, zb = H - 0.3
    face(pale, [[a, y0, zb], [b, y0, zb], [b, y1 - 0.5, zt], [a, y1 - 0.5, zt]], [0, -0.5, 1])
    face(win, [[a, y1 - 0.5, zt], [b, y1 - 0.5, zt], [b, y1, zb], [a, y1, zb]], [0, 1, 0.3])
    face(pale, [[a, y0, zb], [a, y1 - 0.5, zt], [a, y1, zb]], [-1, 0, 0]); face(pale, [[b, y0, zb], [b, y1 - 0.5, zt], [b, y1, zb]], [1, 0, 0])
  }
  for (const [x0, y0, x1, y1] of [[-41.7, -10.7, -32.5, 10.8], [6.65, -10.5, 13.1, 10.7]]) {
    box(pale, x0, x1, y0, y1, R, H + 0.15); flat(win, x0 + 0.5, x1 - 0.5, y0 + 0.5, y1 - 0.5, H + 0.2)
    if (detail) for (let k = 1; k < 5; k++) flat(pale, x0 + 0.5, x1 - 0.5, y0 + (k * (y1 - y0)) / 5 - 0.1, y0 + (k * (y1 - y0)) / 5 + 0.1, H + 0.25)
  }
  for (const [x0, x1] of [[-32.4, -19.9], [-5.3, 7.1]]) box(granite, x0, x1, 13, 18.8, R, H + 1.1)

  // ================================================================ the bridges
  const link = (xs: [number, number, number, number], z: [number, number, number, number], yb: number, ys: number, roof: XY, truss: boolean) => {
    // xs: south-west and north-east side at the Diamond, then at the annexe; roof: its top at each end
    const [a0, b0, a1, b1] = xs, P = (s: number, t: number, zz: number): V3 => [s ? b0 + (b1 - b0) * t : a0 + (a1 - a0) * t, yb + (ys - yb) * t, zz]
    const [f0, f1] = z, top = (t: number) => roof[0] + (roof[1] - roof[0]) * t
    for (const s of [0, 1]) {
      const o: V3 = [s ? 1 : -1, 0, 0]
      face(pale, [P(s, 0, f0), P(s, 1, f0), P(s, 1, f1), P(s, 0, f1)], o)
      face(pale, [P(s, 0, top(0) - 0.45), P(s, 1, top(1) - 0.45), P(s, 1, top(1)), P(s, 0, top(0))], o)
      face(glass, [P(s, 0, f1), P(s, 1, f1), P(s, 1, top(1) - 0.45), P(s, 0, top(0) - 0.45)], o)
      const n = detail ? 6 : 3
      for (let i = 0; i < n; i++) {
        const A = P(s, i / n, f1), B = P(s, (i + 1) / n, top((i + 1) / n) - 0.45), q = detail ? 0.08 : 0.12
        const inn = (v: V3, d: number): V3 => [v[0] - o[0] * d, v[1], v[2]]
        if (truss) bar(pale, inn(i % 2 ? A : P(s, i / n, top(i / n) - 0.45), 0.35), inn(i % 2 ? B : P(s, (i + 1) / n, f1), 0.35), q, detail)
        if (i && (detail || !truss)) bar(pale, inn(A, 0.02), inn(P(s, i / n, top(i / n) - 0.45), 0.02), q * 0.8)
      }
    }
    face(pale, [P(0, 0, f0), P(1, 0, f0), P(1, 1, f0), P(0, 1, f0)], [0, 0, -1])
    face(granite, [P(0, 0, f1), P(1, 0, f1), P(1, 1, f1), P(0, 1, f1)], [0, 0, 1])
    face(pale, [P(0, 0, top(0)), P(1, 0, top(0)), P(1, 1, top(1)), P(0, 1, top(1))], [0, 0, 1])
    face(granite, [P(0, 0, top(0) - 0.45), P(1, 0, top(0) - 0.45), P(1, 1, top(1) - 0.45), P(0, 1, top(1) - 0.45)], [0, 0, -1])
  }
  link([-38.4, -34.7, -43.3, -39.8], [16.2, 17.1, 0, 0], 20.1, 38, [20.3, 20.3], true)
  link([7.5, 11.3, 12, 15.7], [18.8, 19.7, 0, 0], 19.8, 38.2, [22.8, 22.8], true)
  link([-22.37, -4, -22.37, -4], [7.1, 8.1, 0, 0], 20.6, 36.7, [16.1, 13.4], false)

  // ================================================================ the annexe in front of the old library
  const core = 15.4, SX0 = -54.8, SX1 = 27.7, TH = 1.1
  for (const x of [SX0, SX1 - TH]) { // leaning granite end walls
    const r = (z: number): V3[] => { const k = (z * 2.7) / 25.6; return [[x, 35.12 + k, z], [x + TH, 35.12 + k, z], [x + TH, 43.5 + k, z], [x, 43.5 + k, z]] }
    granite.loft([r(0), r(25.6)]); granite.cap(r(25.6), true)
  }
  const sx0 = SX0 + TH, sx1 = SX1 - TH
  panel(pale, SCREEN, sx0, sx1, 0, 0.8, 0.1); panel(win, SCREEN, sx0, sx1, 0.8, core)
  panel(glass, SCREEN, sx0, sx1, core, 25.2)
  face(granite, [[sx0, 36.8, core], [sx1, 36.8, core], [sx1, 44.4, core], [sx0, 44.4, core]], [0, 0, 1])
  bar(pale, SCREEN.pt(sx0, 25.35), SCREEN.pt(sx1, 25.35), 0.18)
  const posts = detail ? 20 : 8
  for (let i = 1; i < posts; i++) { const u = sx0 + ((sx1 - sx0) * i) / posts; panel(pale, SCREEN, u - (detail ? 0.08 : 0.14), u + (detail ? 0.08 : 0.14), 0.8, 25.2, 0.06) }
  for (let z = detail ? 2.55 : 4.35; z < 25; z += detail ? 1.8 : 3.6) panel(pale, SCREEN, sx0, sx1, z - 0.07, z + 0.07, 0.05)
  { // the bars seen from behind, above the annexe's roof
    const rear: Lean = { pt: SCREEN.pt, out: [0, 1, 0] }
    for (let i = 1; i < posts; i++) { const u = sx0 + ((sx1 - sx0) * i) / posts, h = detail ? 0.08 : 0.14; panel(pale, rear, u - h, u + h, core, 25.2, 0.06) }
    for (let z = detail ? 2.55 : 4.35; z < 25; z += detail ? 1.8 : 3.6) if (z > core + 0.1) panel(pale, rear, sx0, sx1, z - 0.07, z + 0.07, 0.05)
  }
  { // slit window in the south-west end wall
    const k = (z: number) => (z * 2.7) / 25.6
    face(win, [[SX0 - 0.05, 42.0 + k(1), 1], [SX0 - 0.05, 42.6 + k(1), 1], [SX0 - 0.05, 42.6 + k(14.7), 14.7], [SX0 - 0.05, 42.0 + k(14.7), 14.7]], [-1, 0, 0])
    if (detail) for (const z of [3.4, 6.2, 9, 11.8]) face(granite, [[SX0 - 0.08, 41.95 + k(z), z], [SX0 - 0.08, 42.65 + k(z), z], [SX0 - 0.08, 42.65 + k(z), z + 0.15], [SX0 - 0.08, 41.95 + k(z), z + 0.15]], [-1, 0, 0])
  }
  // The landings of the two upper bridges: a closed room behind the screen, standing on
  // the annexe's roof and running back to the old library, which each bridge enters.
  for (const [x0, x1, zt] of [[-44.1, -39, 21], [11.2, 16.5, 23.1]]) {
    const fr = (z: number) => SCREEN.pt(0, z)[1] + 0.3, back = 46.5 // the back stands in the old library's roof
    const ring = (z: number, o = 0): V3[] => [[x0 - o, fr(z) - o * 0.5, z], [x1 + o, fr(z) - o * 0.5, z], [x1 + o, back, z], [x0 - o, back, z]]
    granite.loft([ring(core - 0.1), ring(zt - 0.4)])
    pale.loft([ring(zt - 0.4, 0.15), ring(zt, 0.15)]); pale.cap(ring(zt, 0.15), true); pale.cap(ring(zt - 0.4, 0.15), false)
    for (const [x, s] of [[x0, -1], [x1, 1]]) { // a window band on each side, at the bridge's own glazing height
      const n = detail ? 3 : 1, a = 38.9, w = (43.6 - a) / n, z0 = zt - 3, z1 = zt - 0.8, X = x + s * 0.06
      for (let i = 0; i < n; i++) { const y = a + i * w; face(win, [[X, y, z0], [X, y + w - (detail ? 0.15 : 0), z0], [X, y + w - (detail ? 0.15 : 0), z1], [X, y, z1]], [s, 0, 0]) }
    }
  }
  // The steel frame that carries the open part of the screen.
  const fn = detail ? 9 : 5
  for (let i = 0; i < fn; i++) {
    const u0 = sx0 + 1.5 + ((sx1 - sx0 - 3) * i) / fn, u1 = u0 + (sx1 - sx0 - 3) / fn, f = (u: number, z: number): V3 => [u, SCREEN.pt(u, z)[1] + 1.3, z], r = detail ? 0.16 : 0.22
    bar(granite, f(u0, core), f(u0, 25), r); bar(granite, f(u0, i % 2 ? 25 : 20.6), f(u1, i % 2 ? 20.6 : 25), r * 0.8)
    if (i === fn - 1) bar(granite, f(u1, core), f(u1, 25), r)
  }
  for (const z of detail ? [18.2, 20.6] : [20.4]) bar(granite, [sx0, SCREEN.pt(0, z)[1] + 1.3, z], [sx1, SCREEN.pt(0, z)[1] + 1.3, z], detail ? 0.16 : 0.22)

  // ================================================================ the old library (Holm, 1906)
  const outer = rectRing(LX0, LY0, LX1, LY1).map((a, i, r) => new Wall(a, r[(i + 1) % 4]))
  const [LS, LE, LN, LW] = outer
  for (const w of outer) {
    w.rect(brick, 0, w.L, 0, EAVE)
    w.rect(stone, 0, w.L, 0, 1.0, 0.12) // plinth
    w === LN ? w.box(stone, 0, w.L, 6.0, 6.3, 0, 0.16) : w.box(stone, 0, w.L, 3.3, 3.65, 0, 0.16)
    w.box(brick, 0, w.L, detail ? 14.55 : 14.4, EAVE, 0, 0.3)
    if (detail) { const n = Math.floor(w.L / 1.5); for (let i = 0; i < n; i++) { const u = ((i + 0.5) * w.L) / n; w.box(brick, u - 0.3, u + 0.3, 14.1, 14.55, 0, 0.26) } }
  }
  for (const [x0, y0, x1, y1] of COURTS) brick.loft([up(rectRing(x0, y0, x1, y1).reverse(), 0), up(rectRing(x0, y0, x1, y1).reverse(), EAVE)])

  // Roofs: hipped ranges round two courts, the garden range deeper and higher.
  const EV = 0.55
  const hip = (x0: number, y0: number, x1: number, y1: number, ridge: number, alongX: boolean, run: [number, number], z = EAVE) => {
    const c = [[x0, y0, z], [x1, y0, z], [x1, y1, z], [x0, y1, z]] as V3[]
    if (alongX) {
      const m = (y0 + y1) / 2, a: V3 = [x0 + run[0], m, ridge], b: V3 = [x1 - run[1], m, ridge]
      face(brick, [c[0], c[1], b, a], [0, -1, 1]); face(brick, [c[2], c[3], a, b], [0, 1, 1]); face(brick, [c[1], c[2], b], [1, 0, 1]); face(brick, [c[3], c[0], a], [-1, 0, 1])
    } else {
      const m = (x0 + x1) / 2, a: V3 = [m, y0 + run[0], ridge], b: V3 = [m, y1 - run[1], ridge]
      face(brick, [c[1], c[2], b, a], [1, 0, 1]); face(brick, [c[3], c[0], a, b], [-1, 0, 1]); face(brick, [c[0], c[1], a], [0, -1, 1]); face(brick, [c[2], c[3], b], [0, 1, 1])
    }
  }
  hip(LX0 - EV, LY0 - 0.1, LX1 + EV, 57.1, 21, true, [6.7, 6.7])
  hip(LX0 - EV, LY0 - 0.1, -42.3, 83, 20.6, false, [5.8, 0.1])
  hip(13.95, LY0 - 0.1, LX1 + EV, 83, 21.4, false, [6.8, 0.1])
  hip(-20.4, 50, -8.2, 84, 21.2, false, [0.1, 0.1])
  hip(LX0 - EV, 75.7, LX1 + EV, LY1 + EV, 25.6, true, [12.3, 12.3])
  for (const [x0, y0, x1, y1] of [[LX0 - EV, LY0 - 0.06, LX1 + EV, LY1 + EV]]) { // gutter and eave soffit
    const g = rectRing(x0, y0, x1, y1), i4 = rectRing(LX0, LY0, LX1, LY1)
    g.forEach((p, i) => {
      const j = (i + 1) % 4, w = new Wall(p, g[j])
      w.rect(granite, 0, w.L, EAVE - 0.3, EAVE + 0.02)
      face(stone, [[...p, EAVE - 0.3], [...g[j], EAVE - 0.3], [...i4[j], EAVE - 0.3], [...i4[i], EAVE - 0.3]] as V3[], [0, 0, -1])
    })
  }
  // Skylight and chimneys on the garden range, dormers.
  const slope = (25.6 - EAVE) / 12.4, gy = (z: number) => LY1 + EV - (z - EAVE) / slope
  const SK: Lean = { pt: (u, z, d = 0) => [u, gy(z) + d * 0.5, z + d], out: [0, 1, 1] }
  panel(pale, SK, AX - 2.9, AX + 2.9, 23.2, 25.55, 0.12); panel(win, SK, AX - 2.6, AX + 2.6, 23.5, 25.4, 0.18)
  for (const s of [-1, 1]) box(brick, AX + s * 10.6 - 0.8, AX + s * 10.6 + 0.8, 86, 87.2, 24.2, 27)
  if (detail) {
    const dormer = (P: (u: number, o: number, z: number) => V3, u: number, sl: number) => {
      // a small triangular dormer: o runs out from the eave line into the roof
      const zf = 16.9, of = (zf - EAVE) / sl, zt = 18, ob = (zt - EAVE) / sl
      const a = P(u - 0.95, of, zf), b = P(u + 0.95, of, zf), t = P(u, of, zt), k = P(u, ob, zt), out = P(0, -1, 0).map((v, i) => v - P(0, 0, 0)[i]) as V3
      face(pale, [a, b, t], out); face(pale, [a, t, k], [0, 0, 1]); face(pale, [b, t, k], [0, 0, 1])
      const m = (p: V3, q: V3, w: number): V3 => [0, 1, 2].map((i) => p[i] + (q[i] - p[i]) * w + out[i] * 0.05) as V3
      const g: V3 = [(a[0] + b[0] + t[0]) / 3, (a[1] + b[1] + t[1]) / 3, (a[2] + b[2] + t[2]) / 3]
      face(win, [m(a, g, 0.35), m(b, g, 0.35), m(t, g, 0.35)], out)
    }
    for (const y of [50, 57.6, 63.5, 69.7, 75.9]) dormer((u, o, z) => [LX0 - EV + o, u, z], y, 4.9 / 5.8)
    for (const y of [84.4, 90.4]) dormer((u, o, z) => [LX0 - EV + o, u, z], y, 9.9 / 12)
    for (const y of [50, 59, 65, 71.5]) dormer((u, o, z) => [LX1 + EV - o, u, z], y, 5.7 / 7.1)
    for (const s of [-1, 1]) for (const d of [15.3, 21.7, 28.1]) dormer((u, o, z) => [u, LY1 + EV - o, z], AX + s * d, slope)
  }

  // Windows. A twin light with a roundel under one arch, over a pair of plain lights.
  const twin = (w: Wall, u: number, lower: boolean) => {
    if (!detail) { w.poly(win, arched(u, 1.7, lower ? 4.1 : 6.8, 11.4, 6), 0.07); w.rect(stone, u - 0.12, u + 0.12, lower ? 4.1 : 6.8, 12.4, 0.12); if (lower) w.rect(stone, u - 1.75, u + 1.75, 6.15, 6.85, 0.11); return }
    // reveal: a dark stone order round the arch
    const o = arched(u, 1.95, 6.7, 11.4, 10), i = arched(u, 1.65, 6.7, 11.4, 10)
    for (let k = 1; k < o.length; k++) { const j = (k + 1) % o.length; if (j === 0) continue; w.poly(stone, [o[k], o[j], i[j], i[k]], 0.1) }
    w.poly(stone, [o[0], i[0], i[i.length - 1], o[o.length - 1]], 0.1)
    w.poly(win, i, 0.06)
    w.rect(pale, u - 0.1, u + 0.1, 6.8, 11.3, 0.12)
    for (const s of [-1, 1]) { // the two sub-arches
      const a = arc(u + s * 0.83, 11.1, 0.83, 0, 180, 6), b = arc(u + s * 0.83, 11.1, 0.67, 0, 180, 6)
      for (let k = 0; k < 6; k++) w.poly(pale, [a[k], a[k + 1], b[k + 1], b[k]], 0.11)
    }
    const c = arc(u, 12.25, 0.62, 0, 360, 10), d = arc(u, 12.25, 0.46, 0, 360, 10)
    for (let k = 0; k < 10; k++) w.poly(pale, [c[k], c[k + 1], d[k + 1], d[k]], 0.12)
    w.box(stone, u - 2.1, u + 2.1, 6.45, 6.75, 0, 0.22)
    if (lower) for (const s of [-1, 1]) w.rect(win, u + s * 0.88 - 0.68, u + s * 0.88 + 0.68, 4.1, 6.1, 0.07)
  }
  const base = (w: Wall, u: number) => { for (const s of detail ? [-1, 1] : [0]) w.rect(win, u + s * 1.05 - (s ? 0.55 : 1.5), u + s * 1.05 + (s ? 0.55 : 1.5), 1.4, 2.65, s ? 0.14 : 0.14) }
  const slim = (w: Wall, u: number) => { w.poly(win, arched(u, 0.35, 5, 6.3, 6), 0.07); w.poly(win, arched(u, 0.35, 7.8, 9.1, 6), 0.07); w.rect(win, u - 0.5, u + 0.5, 10.4, 11.7, 0.07); if (detail) w.poly(win, arc(u, 13, 0.32, 0, 360, 8).slice(0, 8), 0.07) }
  for (const y of [50.7, 59.2, 65.3, 71.5, 77.8, 86.4, 92.7]) { twin(LW, LW.uy(y), true); base(LW, LW.uy(y)) }
  for (const y of [55.1, 82.1]) slim(LW, LW.uy(y))
  for (const y of [50.7, 59.2, 65.3, 71.5]) { twin(LE, LE.uy(y), true); base(LE, LE.uy(y)) } // as built (1909 photo)
  for (const y of [55.1, 77.8, 96.5]) slim(LE, LE.uy(y))
  for (const s of [-1, 1]) for (const d of [15.3, 21.7, 28.1, 34.5]) {
    const u = LN.ux(AX + s * d)
    if (s < 0 && d > 30) { for (const q of [-0.4, 0.4]) { w2(LN, u + q, 10.3, 11.5); w2(LN, u + q, 7.6, 8.9) } continue }
    twin(LN, u, false)
    for (const q of [-1.1, 1.1]) LN.poly(win, arched(u + q, 0.85, 1.2, 3.0, 6), 0.18)
  }
  function w2(w: Wall, u: number, z0: number, z1: number) { w.poly(win, arched(u, 0.27, z0, z1 - 0.27, 6), 0.07) }

  // The cross gables: one to the street, behind the annexe, one at the north-east end.
  const gableEnd = (w: Wall, u: number, hw: number, tip: number, back: number, window: boolean) => {
    const sh = 17.4, o = 0.35
    w.poly(brick, [[u - hw, 14], [u + hw, 14], [u + hw, sh], [u, tip], [u - hw, sh]], o)
    for (const s of [-1, 1]) {
      face(brick, [w.at(u + s * hw, 0, o), w.at(u + s * hw, 0, 0), w.at(u + s * hw, sh, 0), w.at(u + s * hw, sh, o)], [w.t[0] * s, w.t[1] * s, 0])
      face(brick, [w.at(u + s * hw, EAVE, 0), w.at(u + s * hw, EAVE, -4), w.at(u + s * hw, sh, -4), w.at(u + s * hw, sh, 0)], [w.t[0] * s, w.t[1] * s, 0])
      face(brick, [w.at(u + s * hw, sh, -0.4), w.at(u, tip - 0.3, -0.4), w.at(u, tip - 0.3, -back), w.at(u + s * hw, sh, -back)], [w.t[0] * s, w.t[1] * s, 1])
      const e0 = w.at(u + s * (hw + 0.2), sh - 0.1, o + 0.15), e1 = w.at(u, tip + 0.15, o + 0.15), b0 = w.at(u + s * (hw + 0.2), sh - 0.1, -0.45), b1 = w.at(u, tip + 0.15, -0.45)
      face(pale, [e0, e1, b1, b0], [w.t[0] * s, w.t[1] * s, 1.2])
      w.poly(pale, [[u + s * (hw + 0.2), sh - 0.1], [u, tip + 0.15], [u, tip - 0.5], [u + s * (hw + 0.2), sh - 0.75]], o + 0.15)
      face(pale, [w.at(u + s * (hw + 0.2), sh - 0.1, -0.45), w.at(u, tip + 0.15, -0.45), w.at(u, tip - 0.5, -0.45), w.at(u + s * (hw + 0.2), sh - 0.75, -0.45)], [-w.n[0], -w.n[1], 0])
      face(pale, [w.at(u + s * (hw + 0.2), sh - 0.75, o + 0.15), w.at(u + s * hw, sh - 0.65, o), w.at(u + s * hw, sh - 0.65, -0.45), w.at(u + s * (hw + 0.2), sh - 0.75, -0.45)], [0, 0, -1])
    }
    face(brick, [w.at(u - hw, sh, -back), w.at(u + hw, sh, -back), w.at(u, tip - 0.3, -back)], [-w.n[0], -w.n[1], 0]) // the roof's far end
    w.rect(brick, u - hw, u + hw, 0, 14.1, o)
    if (window) {
      w.poly(win, arched(u, 3, 5.4, 11, 10), o + 0.06)
      for (const q of [-1.5, 0, 1.5]) w.rect(pale, u + q - 0.12, u + q + 0.12, 5.4, 11 + Math.sqrt(9 - q * q) * 0.95, o + 0.1)
      w.rect(pale, u - 3, u + 3, 10.9, 11.15, o + 0.1); w.box(pale, u - 3.4, u + 3.4, 5, 5.4, 0, o + 0.2)
    }
  }
  gableEnd(LS, LS.ux(AX), 6.6, 23.4, 12, false)
  gableEnd(LE, LE.uy(87.9), 6.2, 23.2, 9, true)
  box(brick, LX1, 35.2, 75.4, 100, 0, 5) // the low modern addition at the north-east end, no photo
  flat(stone, LX1, 34.7, 75.9, 99.5, 5.05)

  // Garden front: ivy-clad porch, frontispiece of five lights, the two towers.
  const PY = 104.9, FY = 103.5, TY = 104.3, PZ = 6.95
  const porch = new Wall([AX + 10.6, PY], [AX - 10.6, PY])
  const hs = 1.45, spring = 3.8, arches = [-4.05, 0, 4.05].map((d) => porch.L / 2 + d)
  { // the porch wall round its three arches
    let u = 0
    const n = detail ? 8 : 6
    for (const c of arches) {
      porch.rect(brick, u, c - hs, 0, PZ)
      const a = arc(c, spring, hs, 180, 0, n)
      for (let k = 0; k < n; k++) porch.poly(brick, [a[k], a[k + 1], [a[k + 1][0], PZ], [a[k][0], PZ]])
      for (let k = 0; k < n; k++) face(brick, [porch.at(...a[k]), porch.at(...a[k + 1]), porch.at(...a[k + 1], -3), porch.at(...a[k], -3)], [0, 0, -1])
      for (const s of [-1, 1]) face(brick, [porch.at(c + s * hs, 0), porch.at(c + s * hs, spring), porch.at(c + s * hs, spring, -3), porch.at(c + s * hs, 0, -3)], [porch.t[0] * -s, 0, 0])
      u = c + hs
    }
    porch.rect(brick, u, porch.L, 0, PZ)
    for (const s of [0, porch.L]) face(brick, [porch.at(s, 0), porch.at(s, PZ), porch.at(s, PZ, -5), porch.at(s, 0, -5)], [s ? porch.t[0] : -porch.t[0], 0, 0])
    porch.box(stone, 0, porch.L, PZ, PZ + 0.25, -1.6, 0.12)
    for (const c of [porch.L / 2 - 2.025, porch.L / 2 + 2.025]) porch.box(stone, c - 0.62, c + 0.62, 0.3, 3.6, -0.4, 0.06)
    porch.box(pale, arches[0] - 1.45, arches[2] + 1.45, 0, 1, -3, 0.9) // the garden lies higher than the street
    porch.rect(granite, arches[0] - hs, arches[2] + hs, 0, PZ, -3)
    porch.poly(brick, arched(arches[1], 1.15, 1, 3.3, 8), -2.9) // the oak doors
    for (const c of [arches[0], arches[2]]) porch.poly(win, arched(c, 0.65, 1.9, 3.2, 6), -2.9)
    if (detail) for (const s of [-0.55, 0.55]) porch.rect(stone, arches[1] + s - 0.42, arches[1] + s + 0.42, 1.25, 3.1, -2.85)
    for (const s of [2, porch.L - 2]) porch.rect(win, s - 0.15, s + 0.15, 4.2, 5.4, 0.05)
  }
  const fr = new Wall([AX + 5.6, FY], [AX - 5.6, FY]), fc = fr.L / 2
  fr.rect(stone, 0, fr.L, PZ, 15.6)
  face(stone, [[AX - 5.6, FY, 15.6], [AX + 5.6, FY, 15.6], [AX + 5.6, 99, 15.6], [AX - 5.6, 99, 15.6]], [0, 0, 1])
  for (let i = -2; i <= 2; i++) {
    const u = fc + i * 2.12
    fr.poly(win, arched(u, 0.86, 7.7, 11.6, detail ? 8 : 6), 0.06)
    fr.poly(win, arc(u, 13.45, 0.68, 0, 360, detail ? 12 : 8).slice(0, detail ? 12 : 8), 0.06)
    if (detail) { fr.rect(pale, u - 0.05, u + 0.05, 7.7, 12.4, 0.1); for (const z of [8.9, 10.2, 11.5]) fr.rect(pale, u - 0.86, u + 0.86, z - 0.04, z + 0.04, 0.09); fr.poly(pale, arc(u, 13.45, 0.22, 0, 360, 8).slice(0, 8), 0.1) }
    if (detail && i < 2) fr.box(stone, u + 0.94, u + 1.18, 7.6, 14.6, 0, 0.35)
  }
  fr.box(stone, 0, fr.L, 7.2, 7.6, 0, 0.35); fr.box(stone, 0, fr.L, 14.8, 15.55, 0, 0.45)
  fr.poly(stone, [[fc - 4.9, 15.55], [fc + 4.9, 15.55], [fc, 19.5]], 0.2)
  for (const s of [-1, 1]) {
    fr.poly(pale, [[fc + s * 5.1, 15.55], [fc, 19.75], [fc, 19.2], [fc + s * 4.4, 15.55]], 0.4)
    face(brick, [fr.at(fc + s * 5.1, 15.55, 0.4), fr.at(fc, 19.75, 0.4), fr.at(fc, 19.75, -7), fr.at(fc + s * 5.1, 15.55, -7)], [fr.t[0] * s, 0, 1])
  }
  if (detail) { // the arms and supporters in the pediment, as masses
    fr.solid(pale, [[fc - 0.5, 16], [fc + 0.5, 16], [fc + 0.65, 17.2], [fc, 18.1], [fc - 0.65, 17.2]], 0.2, 0.5)
    for (const s of [-1, 1]) fr.solid(pale, [[fc + s * 0.95, 16], [fc + s * 1.9, 16], [fc + s * 1.7, 16.7], [fc + s * 1.1, 17.1]], 0.2, 0.42)
  }
  for (const s of [-1, 1]) {
    const cx = AX + s * 8.2, hw = 2.7, cy = TY - hw, r = (h: number, z: number, d = 0) => up(rectRing(cx - h, cy - h + d, cx + h, cy + h - d), z)
    brick.loft([r(hw, 0), r(hw, 16.1)])
    stone.loft([r(hw + 0.12, 16.1), r(hw + 0.12, 16.5), r(hw - 0.15, 16.7), r(hw - 0.15, 19.4), r(hw + 0.1, 19.7), r(hw + 0.1, 20.2), r(hw - 0.15, 20.2), r(2.3, 21.1), r(1.85, 22.6), r(0.85, 24.9), r(0.8, 25.2)])
    stone.cap(r(hw + 0.12, 16.1), false)
    const cr = detail ? 8 : 4, ring = (h: number, z: number): V3[] => Array.from({ length: cr }, (_, i) => { const t = ((i + 0.5) / cr) * 2 * Math.PI; return [cx + h * Math.cos(t), cy + h * Math.sin(t), z] })
    stone.loft([ring(0.75, 25.1), ring(1.05, 25.9), ring(0.35, 26.2), ring(0.18, 26.7)]); stone.cap(ring(0.18, 26.7), true)
    const faces = [new Wall([cx + hw, TY], [cx - hw, TY]), new Wall([cx - hw, TY], [cx - hw, TY - 2 * hw]), new Wall([cx + hw, TY - 2 * hw], [cx + hw, TY]), new Wall([cx - hw, TY - 2 * hw], [cx + hw, TY - 2 * hw])]
    faces.forEach((w) => {
      if (detail) for (const q of [-1.35, -0.45, 0.45, 1.35]) w.poly(win, arched(hw + q, 0.28, 17.1, 18.2, 6), -0.09)
      else w.rect(win, hw - 1.6, hw + 1.6, 17.1, 18.5, -0.09)
    })
    const w = faces[0]
    w.poly(pale, arc(hw, 14.3, 0.78, 0, 360, 12).slice(0, 12), 0.1)
    if (detail) w.poly(stone, arc(hw, 14.3, 0.5, 0, 360, 12).slice(0, 12), 0.13)
    w.poly(pale, arched(hw, 0.72, 8.1, 9.95, 8), 0.06); w.rect(win, hw - 0.42, hw + 0.42, 8.1, 9.5, 0.1)
    w.box(stone, hw - 0.95, hw + 0.95, 7.0, 8.05, 0, 0.7)
  }

  // ================================================================ the low sandstone wing on the quay
  const FT = 7.7, notch = 0.9
  const north: XY[] = [[27.5, 16.1], [38.7, 15.2], [49.9, 14.4], [78.2, 7.8], [110.1, -3], [119.9, -7.25]]
  const teethF: [number, number, number, number][] = [[29.5, 52.3, -14.6, -13.7], [60.4, 71, -13.05, -12.25], [78.05, 88.5, -11.9, -11.55], [94.7, 118.6, -11.05, -9.85]]
  const mid: [number, number, number, number][] = [[52.3, 60.4, 3.7, 2.4], [71, 78.05, -0.7, -1.9], [88.5, 94.7, -5.4, -6.9]]
  const nY = (x: number) => { for (let i = 0; i < north.length - 1; i++) if (x <= north[i + 1][0]) return north[i][1] + ((north[i + 1][1] - north[i][1]) * (x - north[i][0])) / (north[i + 1][0] - north[i][0]); return -7.25 }
  for (let i = 0; i < north.length - 1; i++) new Wall(north[i + 1], north[i]).rect(pale, 0, new Wall(north[i + 1], north[i]).L, 0, FT)
  { const w = new Wall([118.6, -9.85], [119.9, -7.25]); w.rect(pale, 0, w.L, 0, FT) }
  const lid = (x0: number, x1: number, y0: number, y1: number) => { // roof strip up to the curved north wall
    const xs = [x0, ...north.map((p) => p[0]).filter((x) => x > x0 && x < x1), x1]
    for (let i = 0; i < xs.length - 1; i++) { const l = (x: number) => y0 + ((y1 - y0) * (x - x0)) / (x1 - x0); face(pale, [[xs[i], l(xs[i]), FT], [xs[i + 1], l(xs[i + 1]), FT], [xs[i + 1], nY(xs[i + 1]), FT], [xs[i], nY(xs[i]), FT]], [0, 0, 1]) }
  }
  teethF.forEach(([x0, x1, y0, y1], i) => {
    const s0 = i === 0 ? 0 : notch, s1 = i === 3 ? 0 : notch // the blocks narrow as they rise
    const w = new Wall([x0, y0], [x1, y1])
    w.poly(pale, [[0, 0], [w.L, 0], [w.L - s1, FT], [s0, FT]])
    const back = (k: number) => (k < 0 || k > 2 ? null : mid[k])
    const ml = back(i - 1), mr = back(i)
    if (ml) face(pale, [[x0, y0, 0], [x0, ml[3] + 0.3, 0], [x0 + s0, ml[3] + 0.3, FT], [x0 + s0, y0, FT]], [-1, 0, 0])
    if (mr) face(pale, [[x1, y1, 0], [x1, mr[2] + 0.3, 0], [x1 - s1, mr[2] + 0.3, FT], [x1 - s1, y1, FT]], [1, 0, 0])
    if (i) lid(x0 + s0, x1 - s1, y0, y1)
    else { // the first block has a small open court
      const c = [36.1, 42.2, -10.4, 6.2], xe = x1 - s1
      const front = (x: number) => y0 + ((y1 - y0) * (x - x0)) / (xe - x0)
      for (const [a, b] of [[x0, c[0]], [c[1], xe]]) { const xs = [a, ...north.map((p) => p[0]).filter((x) => x > a && x < b), b]; for (let k = 0; k < xs.length - 1; k++) face(pale, [[xs[k], front(xs[k]), FT], [xs[k + 1], front(xs[k + 1]), FT], [xs[k + 1], nY(xs[k + 1]), FT], [xs[k], nY(xs[k]), FT]], [0, 0, 1]) }
      face(pale, [[c[0], front(c[0]), FT], [c[1], front(c[1]), FT], [c[1], c[2], FT], [c[0], c[2], FT]], [0, 0, 1])
      face(pale, [[c[0], c[3], FT], [c[1], c[3], FT], [c[1], nY(c[1]), FT], [38.7, nY(38.7), FT], [c[0], nY(c[0]), FT]], [0, 0, 1])
      const q = rectRing(c[0], c[2], c[1], c[3]).reverse(); pale.loft([up(q, 0), up(q, FT)])
    }
    // Doorways and slits as the harbour photos show them.
    const o = 0.06
    if (i === 0) {
      w.rect(win, 9.4, 14, 0.1, 2.9, o); w.rect(win, 18.7, 21.6, 0.1, 2.9, o); w.rect(win, 18.9, 19.3, 3.2, 5.8, o)
      for (const [a, b, z] of [[3.6, 5.8, 5.5], [6.3, 9.3, 5.5], [10.8, 13.9, 5.4], [15.8, 18.2, 5.4], [3.6, 6.2, 4.6], [9.4, 12, 4.2], [15.8, 18.2, 4.3]]) if (detail || z > 5) w.rect(win, a, b, z - 0.3, z + (detail ? 0.3 : 0.5), o)
    } else if (i < 3) { w.rect(win, 4.6, 7.8, 0.1, 2.6, o); w.rect(win, 4.7, 5.2, 3.2, 5.7, o) }
    else { w.rect(win, 4.6, 7.6, 0.1, 2.6, o); w.rect(win, 4.7, 5.2, 3.2, 5.7, o); if (detail) for (const u of [12, 14.4]) for (const z of [2.6, 4.2]) w.rect(win, u, u + 0.8, z, z + 0.8, o) }
  })
  mid.forEach(([x0, x1, y0, y1]) => { const w = new Wall([x0, y0], [x1, y1]); w.poly(pale, [[0, 0], [w.L, 0], [w.L + notch, FT], [-notch, FT]]); w.rect(win, 0.6, w.L - 0.6, 0.2, 6.2, 0.06); if (detail) for (let k = 1; k < 4; k++) w.rect(pale, (k * w.L) / 4 - 0.08, (k * w.L) / 4 + 0.08, 0.2, 6.2, 0.1); lid(x0 - notch, x1 + notch, y0, y1) })
  // The street side: one long louvred window and the service door.
  { const w = new Wall(north[1], north[0]); w.rect(win, 1, 8.6, 5, 6.3, 0.06); w.rect(granite, 5.6, 7.8, 0.1, 3.2, 0.06) }
  { const w = new Wall(north[2], north[1]); w.rect(win, 0.6, w.L, 5, 6.3, 0.06) }
  if (detail) { // rail of the roof terrace
    for (let i = 0; i < 3; i++) {
      const a = north[i], b = north[i + 1], n = Math.round(Math.hypot(b[0] - a[0], b[1] - a[1]) / 3)
      bar(pale, [a[0], a[1] - 0.5, FT + 1], [b[0], b[1] - 0.5, FT + 1], 0.05)
      for (let k = 0; k < n; k++) { const x = a[0] + ((b[0] - a[0]) * (k + 0.5)) / n, y = a[1] + ((b[1] - a[1]) * (k + 0.5)) / n - 0.5; bar(pale, [x, y, FT], [x, y, FT + 1], 0.05) }
    }
  }

  for (const p of [granite, brick, stone, pale, win, glass]) for (let i = 0; i < p.pos.length; i += 3) { p.pos[i] += DX; p.pos[i + 2] -= DY }
  ship('The Black Diamond', detail ? 'copenhagen-black-diamond.detail' : 'copenhagen-black-diamond', [
    { part: granite, material: finish('diamond-granite', 0x4a4f57, 0.45) },
    { part: brick, material: finish('library-brick', 0xa66b56) },
    { part: stone, material: finish('library-dark-stone', 0x7b756c) },
    { part: pale, material: finish('library-pale-stone', 0xdcd9d0) },
    { part: win, material: PALETTE.window },
    { part: glass, material: { name: 'glass', color: 0x6f9aa6, roughness: 0.24, opacity: 0.42, doubleSided: true } },
  ], { bearing: 326.87, osm: 'relation/19856927', height: 26.7 }, detail ? 40000 : 6500, detail ? 1_500_000 : 250_000)
}

if (import.meta.main) { build(false); build(true) }
