/**
 * Sächsische Staatskanzlei, Dresden: the joint ministry building of 1900-1904
 * on the Neustadt river bank (Edmund Waldow, carried out by Heinrich
 * Tscharmann), today the State Chancellery and a ministry.
 *
 * Frame: x along the river front (right when seen from the river is +x), y
 * away from the river, z up, turned by bearing 338.66; zero is 113.86 m a.s.l.,
 * the lowest map terrain under the footprint. Built from the OSM outline and
 * courts (relation 78454), LoD2 roof planes, the DOM1 surface model and photos.
 *
 * Measured: plan, courts, the projections of all fronts (OSM, LoD2), eaves,
 * roof breaks and ridges (LoD2, DOM1, within about half a metre). The four
 * corner pavilions differ, and the north-west one stands 7 m further north.
 * Scaled from photos: storeys, axes, windows, gables, portals, turrets, tower.
 * Published: only the dates and authors; no height was found. The cross on the
 * crown at 64.3 m is worked out from the river photo and DOM1 (its cells reach
 * 62.7 m), so it may be off by about a metre.
 * Estimated: the court fronts below the roofs and the vaulted gables over the
 * stair halls, seen only from the air. Simplified: the sculpture, the two
 * inscription tablets on the north side (lines instead of words), the court
 * walls that are painted white (stone colour here), the patchwork of black and
 * cleaned stones (one middle tone). Left out: the fountain before the apse,
 * downpipes, flagpoles, lightning rods. The one night photo found shows the
 * fronts under floodlight and the windows dark, so the glass stays dark.
 */
import { Part, type V3 } from './mesh'
import { PALETTE, finish } from './palette'
import { archShape, face, offsetLine, poly, rectShape, writeModel, type Face, type Open, type XY } from './dresden-semperoper'
import { softKit } from './dresden-kunstakademie'

/** Main levels of the street fronts, metres over the lowest ground. */
const Z = { step: 4.0, band: 9.15, cor: 22.35, eav: 23.35, att: 26.0, ccor: 24.35, ctop: 25.3 }
type Win = [number, number] // sill, head
const BASE: Win = [1.75, 3.15], GR: Win = [5.4, 8.1], I: Win = [10.9, 14.0], II: Win = [16.4, 19.4]
const axes = (c: number, n: number, u: number): number[] => Array.from({ length: n }, (_: unknown, i: number) => c + (i - (n - 1) / 2) * u)

export function buildStaatskanzlei(detail: boolean, log = false) {
  /** S sandstone, D blackened stone, dark metal and doors, R tiles, C patina, W glass, G gold */
  const S = new Part(), D = new Part(), R = new Part(), C = new Part(), W = new Part(), G = new Part()
  const all = [S, D, R, C, W, G]
  let last = 0
  const mark = (n: string) => { const t = all.reduce((s: number, p: Part) => s + p.triangles, 0); if (log) console.log(`  ${n}: ${t - last}`); last = t }
  const { K, cap, run, rectW, lathe, lump, limb, sq, segm, fl, fbox, P2, roofQ, loftR, strip } = softKit(detail, { D, R, W })
  const quad = (part: Part, F: Face, s0: number, s1: number, h0: number, h1: number, d: number) => poly(part, [F.P(s0, h0, d), F.P(s1, h0, d), F.P(s1, h1, d), F.P(s0, h1, d)], F.N)
  /** Cornice profile; `lid` closes its top inwards. */
  const cp = (z0: number, z1: number, d: number, lid = 0): XY[] => [...(detail ? [[-0.03, z0], [d * 0.3, z0 + (z1 - z0) * 0.3], [d * 0.45, z0 + (z1 - z0) * 0.55], [d, z0 + (z1 - z0) * 0.72], [d, z1]] : [[-0.03, z0], [d, z0 + (z1 - z0) * 0.7], [d, z1]]) as XY[], ...(lid ? [[-lid, z1 + 0.02]] as XY[] : [])]
  const bp = (z0: number, z1: number, d: number): XY[] => (detail ? [[-0.03, z0], [d, z0 + 0.06], [d, z1 - 0.06], [-0.03, z1]] : [[-0.03, z0], [d, z0 + (z1 - z0) * 0.6], [-0.03, z1]])

  /** A curved coping between the lines lo and up (both right to left), without the hidden joints between its pieces. */
  const coping = (part: Part, F: Face, lo: XY[], up: XY[], d0: number, d1: number, back = true) => {
    for (let i = 0; i < lo.length - 1; i++) {
      const [a, b, c, e] = [lo[i], up[i], up[i + 1], lo[i + 1]], q = (p: XY, d: number): V3 => F.P(p[0], p[1], d), nm = (p: XY, o: XY, g: number): V3 => { const l = Math.hypot(p[0] - o[0], p[1] - o[1]) || 1, x = (-(p[1] - o[1]) / l) * g, z = ((p[0] - o[0]) / l) * g; return [F.t[0] * x, F.t[1] * x, z] }
      poly(part, [q(a, d1), q(b, d1), q(c, d1), q(e, d1)], F.N); if (back) poly(part, [q(a, d0), q(b, d0), q(c, d0), q(e, d0)], [-F.N[0], -F.N[1], 0])
      poly(part, [q(b, d1), q(c, d1), q(c, d0), q(b, d0)], nm(b, c, 1)); poly(part, [q(a, d1), q(e, d1), q(e, d0), q(a, d0)], nm(a, e, -1))
    }
    for (const [i, g] of [[0, 1], [lo.length - 1, -1]]) { const l = lo[i], u = up[i], q = (p: XY, d: number): V3 => F.P(p[0], p[1], d); poly(part, [q(l, d0), q(l, d1), q(u, d1), q(u, d0)], [F.t[0] * g, F.t[1] * g, 0]) }
  }

  // ================= street fronts =================
  const seg3 = (c: number, w: number, z0: number, z1: number, e: number): XY[] => [[c - w / 2, z0], [c + w / 2, z0], [c + w / 2, z1 - e], [c + w * 0.2, z1], [c - w * 0.2, z1], [c - w / 2, z1 - e]]
  /** A cross of pale bars in a window whose glass lies `dep` behind the wall. */
  const cross = (F: Face, c: number, w: number, z0: number, z1: number, nx: number, zs: number[], dep: number) => {
    if (!detail) return
    for (let i = 1; i < nx; i++) { const s = c - w / 2 + (w * i) / nx; quad(S, F, s - 0.06, s + 0.06, z0, z1, 0.07 - dep) }
    for (const h of zs) quad(S, F, c - w / 2, c + w / 2, h - 0.06, h + 0.06, 0.13 - dep)
  }
  const tall = (F: Face, c: number, w: number, [z0, z1]: Win, d = 0): Open => { cross(F, c, w, z0, z1, 2, [z0 + (z1 - z0) * 0.66], 0.35 - d); return sq(c, w, z0, z1, 0.35) }
  const low = (F: Face, c: number, w: number, [z0, z1]: Win, dep = 0.38): Open => { cross(F, c, w, z0, z1 - 0.12, 2, z1 - z0 > 2 ? [z0 + (z1 - z0) * 0.62] : [], dep); return detail ? { shape: seg3(c, w, z0, z1, 0.3), depth: dep, back: W } : sq(c, w, z0, z1 - 0.1, dep) }
  const sill = (F: Face, c: number, w: number, z: number, d = 0) => { if (detail) fbox(S, F, c - w / 2 - 0.32, c + w / 2 + 0.32, z - 0.28, z, d, d + 0.24, 'k') }
  const key = (F: Face, c: number, z: number, h = 0.75) => { if (detail) K.extrude(S, F, [[c - 0.17, z], [c + 0.17, z], [c + 0.3, z + h], [c - 0.3, z + h]], 0, 0.24, { back: false }) }
  /** Ashlar courses between z0 and z1, each drawn as the shadow line of its joint, broken round openings [centre, half width, sill, head]. */
  const courses = (F: Face, s0: number, s1: number, z0: number, z1: number, n: number, holes: number[][]) => {
    if (!detail) return
    const h = (z1 - z0) / n
    for (let k = 1; k < n; k++) {
      const a = z0 + k * h + 0.05, b = z0 + (k + 1) * h - 0.05; let s = s0
      for (const [c, w] of [...holes.filter(([, , p, q]: number[]) => b > p - 0.02 && a < q + 0.02), [s1 + 9, 9]]) { const e = Math.min(s1, c - w); if (e - s > 0.15) poly(S, [F.P(s, a, 0), F.P(e, a, 0), F.P(e, a + 0.07, 0.05), F.P(s, a + 0.07, 0.05)], [F.o[0], F.o[1], -1.2]); s = c + w }
    }
  }
  /** A pediment over a window; left out of the low model, where a wedge catches light on one slope only. */
  const ped = (F: Face, c: number, w: number, z: number, h: number, d: number) => {
    if (detail) K.hood(S, F, c, w, z, h, d)
  }
  type Fac = { top?: number; w?: number; hood?: number[]; pav?: number; rows?: Win[]; noBase?: number[]; base?: boolean; d0?: number }
  /** One front of three storeys over a basement: openings at `cs`, pediments on the axes `hood`, a framed middle axis `pav`. */
  const fac = (a: XY, b: XY, cs: number[], o: Fac = {}): Face => {
    const F = face(a, b), w = o.w ?? 1.6, op: Open[] = []
    for (const [i, c] of cs.entries()) {
      if (detail && !(o.noBase ?? []).includes(i)) op.push(low(F, c, 1.25, BASE, 0.3))
      op.push(low(F, c, w, GR), tall(F, c, w, I), tall(F, c, w, II))
      sill(F, c, w, I[0]); sill(F, c, w, II[0]); key(F, c, GR[1] + 0.03);
      if ((o.hood ?? []).includes(i)) { ped(F, c, 3.0, 14.6, 0.75, 0.5); if (detail) { K.hood(S, F, c, 2.5, 19.9, 0.4, 0.3, 'seg'); for (const g of [-1, 1]) fbox(S, F, c + g * 1.2 - 0.15, c + g * 1.2 + 0.15, 13.9, 14.6, 0, 0.36, 'kt') } }
      if (o.pav === i) {
        ped(F, c, 4.2, 20.05, 0.95, 0.62); if (detail) K.fbox(S, F, c - 1.95, c + 1.95, 14.95, 15.25, 0, 0.5, 'k')
        if (detail) for (const g of [-1, 1]) { fbox(S, F, c + g * 1.5 - 0.22, c + g * 1.5 + 0.22, 15.95, 20.05, 0, 0.17, 'kb'); fbox(S, F, c + g * 1.5 - 0.22, c + g * 1.5 + 0.22, 10.45, 14.95, 0, 0.17, 'kb'); fbox(S, F, c + g * 1.5 - 0.19, c + g * 1.5 + 0.19, 19.3, 20.05, 0.1, 0.45, 'kt') }
      }
    }
    rectW(S, F, 0, F.L, 0, o.top ?? Z.eav, op)
    const bh = detail ? cs.filter((_: number, i: number) => !(o.noBase ?? []).includes(i)).map((c: number) => [c, 0.92, BASE[0], BASE[1]]) : []
    courses(F, 0.05, F.L - 0.05, 1.45, Z.step - 0.05, 3, bh); courses(F, 0.05, F.L - 0.05, Z.step + 0.3, Z.band - 0.02, 6, cs.map((c: number) => [c, w / 2 + 0.22, GR[0], GR[1] - 0.1]))
    return F
  }
  /** Plinth, string courses and architrave along a front line. */
  const strings = (ln: XY[], closed = false) => {
    run(S, ln, detail ? bp(Z.band, Z.band + 0.45, 0.34) : [[0.02, Z.band - 0.1], [0.3, Z.band + 0.4]], { closed })
    if (detail) { run(S, ln, [[0.2, 0], [0.2, 1.3], [-0.03, 1.42]], { closed }); run(S, ln, [[-0.03, Z.step], [0.2, Z.step + 0.1], [-0.03, Z.step + 0.28]], { closed }); run(S, ln, [[-0.03, 21.0], [0.16, 21.2], [-0.03, 21.35]], { closed }) }
  }

  // ----- the four corner pavilions: x0..x1, y0..y1, the end front standing `pr` forward between p0 and p1
  const flat = (r: { x0: number; x1: number; y0: number; y1: number }): XY[] => [[r.x0, r.y0], [r.x1, r.y0], [r.x1, r.y1], [r.x0, r.y1]]
  const bow = (F: Face, c: number, d: number) => { // the gabled middle window of the attic, its copper cap and crown
    const n = detail ? 8 : 4, arc = (r: number, z: number, h: number): XY[] => Array.from({ length: n + 1 }, (_: unknown, i: number): XY => { const u = 1 - (2 * i) / n; return [c + r * u, z + h * (1 - Math.abs(u) ** 2.2)] })
    const out: XY[] = [[c - 2.7, 23.3], [c + 2.7, 23.3], ...arc(2.7, 26.35, 1.7)]
    K.extrude(S, F, out, d - 1.4, d + 0.36, { back: detail }); const a = arc(2.95, 26.35, 1.72), b = arc(2.95, 26.62, 1.85)
    coping(C, F, a, b, d - 1.4, d + 0.62, detail)
    K.fpoly(W, F, archShape(c, 1.7, 23.95, 25.45, detail ? 6 : 4), d + 0.43)
    if (detail) { quad(S, F, c - 0.06, c + 0.06, 23.95, 26.2, d + 0.5); quad(S, F, c - 0.85, c + 0.85, 25.2, 25.32, d + 0.56); for (const g of [-1, 1]) { fbox(S, F, c + g * 1.9 - 0.25, c + g * 1.9 + 0.25, 23.4, 26.3, d + 0.3, d + 0.56, 'kb'); lathe(D, ...P2(F, c + g * 2.3, d - 0.2), [[0.12, 26.6], [0.3, 27.0], [0.3, 27.3], [0, 27.7]], 6) } }
    lathe(D, ...P2(F, c, d - 0.2), detail ? [[0.6, 28.0], [0.55, 28.5], [0.4, 28.6], [0.62, 29.0], [0.35, 29.35], [0.12, 29.5], [0, 29.9]] : [[0.65, 28.0], [0.65, 29.1], [0, 29.8]], detail ? 7 : 4)
  }
  const pavilion = (r: { x0: number; x1: number; y0: number; y1: number }, end: { y: number; p0: number; p1: number; c: number }, side: { w: number[] | null; e: number[] | null }, ridge: [number, number], copper: string) => {
    const r0 = r, south = end.y < r.y0; if (!detail) { r = south ? { ...r, y0: end.y } : { ...r, y1: end.y }; end = { ...end, p0: r.x0, p1: r.x1 } } // the shallow break in the end front is left out of the low model
    const ring: XY[] = !detail ? flat(r) : south ? [[r.x0, r.y0], [end.p0, r.y0], [end.p0, end.y], [end.p1, end.y], [end.p1, r.y0], [r.x1, r.y0], [r.x1, r.y1], [r.x0, r.y1]] : [[r.x0, r.y0], [r.x1, r.y0], [r.x1, r.y1], [end.p1, r.y1], [end.p1, end.y], [end.p0, end.y], [end.p0, r.y1], [r.x0, r.y1]]
    const att = offsetLine(ring, -0.3, true)
    ring.forEach((a: XY, i: number) => {
      const b = ring[(i + 1) % ring.length], F0 = face(a, b), isEnd = F0.L > 14 && Math.abs(a[1] - end.y) < 0.01, isE = F0.L > 14 && F0.N[0] > 0.9, isW = F0.L > 14 && F0.N[0] < -0.9
      const ys = isE ? side.e : isW ? side.w : null
      const cs = isEnd ? axes(south ? end.c - end.p0 : end.p1 - end.c, 3, 4.06) : ys ? ys.map((y: number) => (isE ? y - r.y0 : r.y1 - y)).sort((p: number, q: number) => p - q) : []
      fac(a, b, cs, { pav: cs.length ? 1 : undefined })
      // attic
      const A = att[i], B = att[(i + 1) % att.length], H = face(A, B), sh = (F0.L - H.L) / 2, ac = cs.map((c: number) => c - sh)
      const op = ac.filter((_: number, k: number) => !(isEnd && k === 1)).map((c: number): Open => { cross(H, c, 1.6, 23.95, 25.3, 2, [24.75], 0.3); return detail ? { shape: seg3(c, 1.6, 23.95, 25.4, 0.35), depth: 0.3, back: W } : sq(c, 1.6, 23.95, 25.3, 0.3) })
      rectW(S, H, 0, H.L, Z.eav - 0.3, 26.3, op)
      if (detail) for (const c of ac) if (!(isEnd && c === ac[1])) { K.hood(S, H, c, 2.7, 25.55, 0.42, 0.24, 'seg') }
      if (isEnd) bow(H, ac[1], 0)
      if (detail && cs.length) for (const s of [0.5, (ac[0] + ac[1]) / 2 - (isEnd ? 0.75 : 0), (ac[1] + ac[2]) / 2 + (isEnd ? 0.75 : 0), H.L - 0.5]) { lump(C, ...H.P(s, 26.55, 0.06), 0.42, 0.3, 0.36, Math.atan2(H.t[1], H.t[0]), 5); lathe(C, ...P2(H, s, 0), [[0.05, 26.8], [0.16, 27.0], [0, 27.25]], 4) }
    })
    strings(ring, true)
    run(S, ring, cp(Z.cor, Z.eav, 0.85), { closed: true }); run(C, ring, [[0.85, Z.eav], [-0.35, Z.eav + 0.2]], { closed: true })
    run(C, att, detail ? [[-0.03, 25.95], [0.3, 26.1], [0.3, 26.45], [-1.0, 26.6]] : [[-0.03, 25.95], [0.3, 26.3], [-1.0, 26.6]], { closed: true })
    // roof in two pitches with a shadow line at the break
    r = south ? { ...r0, y0: end.y } : { ...r0, y1: end.y }; const q = { x0: r.x0 + 1.0, x1: r.x1 - 1.0, y0: r.y0 + 1.0, y1: r.y1 - 1.0 }, i = 1.95, m = loftR(R, q, 26.35, 31.5, { w: i, e: i, s: i, n: i })
    const e = detail ? 0.25 : 0, u = { x0: m[0][0] - e, x1: m[1][0] + e, y0: m[0][1] - e, y1: m[2][1] + e }, zb = detail ? 31.65 : 31.5, cy = (r.y0 + r.y1) / 2
    if (detail) run(R, flat(u), [[-0.3, 31.4], [0, 31.45], [0, 31.65]], { closed: true })
    loftR(R, u, zb, 35.9, { w: ridge[0] - u.x0, e: u.x1 - ridge[1], s: cy - u.y0, n: u.y1 - cy })
    for (const sd of copper) { // copper dormers
      const x = sd === 'w' ? r.x0 : r.x1, F = sd === 'w' ? face([x, r.y1], [x, r.y0]) : face([x, r.y0], [x, r.y1]), c = F.L / 2, d = -1.75
      K.extrude(C, F, [[c - 1.5, 27.6], [c + 1.5, 27.6], [c + 0.95, 28.2], [c + 0.9, 29.1], [c + 0.5, 29.65], [c - 0.5, 29.65], [c - 0.9, 29.1], [c - 0.95, 28.2]], d - 1.2, d, { back: false }); K.fpoly(W, F, archShape(c, 1.0, 28.2, 28.75, 4), d + 0.07)
    }
  }
  const SE = { x0: 57.8, x1: 77.8, y0: -24.5, y1: -9.45 }, SW = { x0: -77.6, x1: -57.85, y0: -24.9, y1: -10.1 }, NE = { x0: 57.25, x1: 77.4, y0: 19.28, y1: 34.3 }, NW = { x0: -77.77, x1: -57.82, y0: 26.74, y1: 41.65 }
  pavilion(SE, { y: -25.1, p0: 60.2, p1: 75.2, c: 68.0 }, { w: null, e: [-21.1, -17.0, -12.9] }, [65.9, 69.7], '')
  pavilion(SW, { y: -25.65, p0: -75.2, p1: -60.3, c: -68.0 }, { w: [-21.6, -17.5, -13.4], e: null }, [-69.6, -65.8], 'w')
  pavilion(NE, { y: 35.0, p0: 60.0, p1: 74.7, c: 67.3 }, { w: [22.7, 26.8, 30.9], e: [22.7, 26.8, 30.9] }, [65.4, 69.2], 'w')
  pavilion(NW, { y: 42.45, p0: -75.1, p1: -60.5, c: -67.8 }, { w: [30.2, 34.2, 38.3], e: [30.2, 34.2, 38.3] }, [-69.7, -65.9], 'we')
  mark('pavilions')

  // ----- river wings
  const TW = 18.25, YS = -23.0, wx = axes(37.83, 10, 4.05)
  for (const g of [-1, 1]) {
    const a: XY = g < 0 ? [-57.85, YS] : [TW, YS], b: XY = g < 0 ? [-TW, YS] : [57.8, YS]
    const F = fac(a, b, (g < 0 ? wx.map((x: number) => -x).reverse() : wx).map((x: number) => x - a[0]), { hood: [2, 7] })
    strings([a, b]); run(S, [a, b], cp(Z.cor, Z.eav, 0.6), { ends: false })
    for (const x of [27.7, 47.95]) { // stone dormers on the cornice
      const c = g * x - a[0], n = detail ? 6 : 4, top: XY[] = Array.from({ length: n + 1 }, (_: unknown, i: number): XY => [c + 1.05 * Math.cos((Math.PI * i) / n), 25.0 + 0.7 * Math.sin((Math.PI * i) / n)])
      K.extrude(S, F, [[c - 1.05, 23.2], [c + 1.05, 23.2], ...top], -2.6, 0.25, { back: detail }); K.extrude(S, F, detail ? [[c - 2.0, 23.2], [c + 2.0, 23.2], [c + 1.8, 23.9], [c + 1.05, 24.5], [c - 1.05, 24.5], [c - 1.8, 23.9]] : [[c - 2.0, 23.2], [c + 2.0, 23.2], [c + 1.05, 24.5], [c - 1.05, 24.5]], -0.8, 0.12, { back: detail })
      coping(C, F, top, top.map(([s, z]: XY): XY => [c + (s - c) * 1.13, z + 0.16]), -2.6, 0.45, detail)
      K.fpoly(W, F, archShape(c, 1.0, 23.85, 24.7, 4), 0.32); if (detail) { quad(S, F, c - 0.05, c + 0.05, 23.85, 25.15, 0.39); lathe(D, ...P2(F, c, -0.1), [[0.2, 25.8], [0.32, 26.1], [0.12, 26.4], [0, 26.6]], 6); for (const s of [-1.75, 1.75]) lathe(D, ...P2(F, c + s, -0.25), [[0.14, 23.85], [0.28, 24.2], [0, 24.6]], 6) }
    }
  }
  mark('river wings')

  // ----- end wings
  const EX = 77.1, WX = -77.3
  { fac([EX, -9.45], [EX, 19.28], axes(4.9 + 9.45, 7, 4.05), { hood: [3], noBase: [2, 3, 4] })
    strings([[EX, -9.45], [EX, 19.28]]); run(S, [[EX, -9.45], [EX, 19.28]], cp(Z.cor, Z.eav, 0.6), { ends: false }) }
  fac([WX, 26.74], [WX, 16.3], [1.74, 5.19, 8.64]); fac([WX, 0.33], [WX, -10.1], [1.73, 5.23, 8.73])
  for (const l of [[[WX, 26.74], [WX, 16.3]], [[WX, 0.33], [WX, -10.1]]] as XY[][]) { strings(l); run(S, l, cp(Z.cor, Z.eav, 0.6), { ends: false }) }

  /** Gilt capitals, each a few strokes on a unit cell. */
  const L: Record<string, number[][]> = { A: [[0, 0, 0.32, 1], [0.32, 1, 0.64, 0], [0.12, 0.35, 0.52, 0.35]], K: [[0, 0, 0, 1], [0, 0.4, 0.55, 1], [0.2, 0.55, 0.6, 0]], O: [[0.2, 0, 0, 0.3], [0, 0.3, 0, 0.7], [0, 0.7, 0.2, 1], [0.2, 1, 0.45, 1], [0.45, 1, 0.65, 0.7], [0.65, 0.7, 0.65, 0.3], [0.65, 0.3, 0.45, 0], [0.45, 0, 0.2, 0]], E: [[0, 0, 0, 1], [0, 0, 0.5, 0], [0, 0.5, 0.42, 0.5], [0, 1, 0.5, 1]], N: [[0, 0, 0, 1], [0, 1, 0.6, 0], [0.6, 0, 0.6, 1]], I: [[0, 0, 0, 1]], G: [[0.62, 0.8, 0.42, 1], [0.42, 1, 0.2, 1], [0.2, 1, 0, 0.7], [0, 0.7, 0, 0.3], [0, 0.3, 0.2, 0], [0.2, 0, 0.62, 0.05], [0.62, 0.05, 0.62, 0.45], [0.62, 0.45, 0.4, 0.45]], L: [[0, 0, 0, 1], [0, 0, 0.5, 0]], C: [[0.6, 0.85, 0.42, 1], [0.42, 1, 0.2, 1], [0.2, 1, 0, 0.7], [0, 0.7, 0, 0.3], [0, 0.3, 0.2, 0], [0.2, 0, 0.42, 0], [0.42, 0, 0.6, 0.15]], H: [[0, 0, 0, 1], [0.6, 0, 0.6, 1], [0, 0.5, 0.6, 0.5]], S: [[0, 0.1, 0.2, 0], [0.2, 0, 0.45, 0.15], [0.45, 0.15, 0.45, 0.38], [0.45, 0.38, 0.05, 0.62], [0.05, 0.62, 0.05, 0.85], [0.05, 0.85, 0.25, 1], [0.25, 1, 0.48, 0.9]], M: [[0, 0, 0.08, 1], [0.08, 1, 0.4, 0.1], [0.4, 0.1, 0.72, 1], [0.72, 1, 0.8, 0]], T: [[0, 1, 0.6, 1], [0.3, 0, 0.3, 1]], R: [[0, 0, 0, 1], [0, 1, 0.45, 0.95], [0.45, 0.95, 0.45, 0.55], [0.45, 0.55, 0, 0.5], [0.2, 0.5, 0.58, 0]], U: [[0, 1, 0, 0.25], [0, 0.25, 0.2, 0], [0.2, 0, 0.4, 0], [0.4, 0, 0.6, 0.25], [0.6, 0.25, 0.6, 1]], D: [[0, 0, 0, 1], [0, 1, 0.35, 0.95], [0.35, 0.95, 0.6, 0.65], [0.6, 0.65, 0.6, 0.35], [0.6, 0.35, 0.35, 0.05], [0.35, 0.05, 0, 0]] }
  const word = (F: Face, c: number, t: string, z: number, h: number, W0: number, b = 0.045, d = 0.08) => { const adv = (ch: string) => (ch === ' ' ? 0.45 : Math.max(...L[ch].flatMap(([a, , b2]: number[]) => [a, b2])) + 0.24), tot = [...t].reduce((s: number, ch: string) => s + adv(ch), -0.24), k = W0 / tot; let x = c - W0 / 2; for (const ch of t) { if (ch !== ' ') for (const [x0, y0, x1, y1] of L[ch]) { const p: XY = [x + x0 * k, z + y0 * h], q: XY = [x + x1 * k, z + y1 * h], l = Math.hypot(q[0] - p[0], q[1] - p[1]), nx = (-(q[1] - p[1]) / l) * b, ny = ((q[0] - p[0]) / l) * b; K.fpoly(G, F, [[p[0] - nx, p[1] - ny], [q[0] - nx, q[1] - ny], [q[0] + nx, q[1] + ny], [p[0] + nx, p[1] + ny]], d) } x += adv(ch) * k } }

  // ================= the great arch, shared by the river and west centres =================
  const circ = (c: number, z: number, r: number, s: number) => z + Math.sqrt(Math.max(0, r * r - (s - c) ** 2))
  const light = (c: number, zc: number, r: number, s0: number, s1: number, z0: number): XY[] => { const n = detail ? 5 : 3; return [[s0, z0], [s1, z0], ...Array.from({ length: n + 1 }, (_: unknown, i: number): XY => { const s = s1 + ((s0 - s1) * i) / n; return [s, circ(c, zc, r, s)] })] }
  /** The arched window of two storeys: glass between stone mullions over a pedimented triple window. The niche itself is cut by the caller. */
  const grand = (F: Face, c: number, crown: boolean) => {
    const r = 2.95, zc = 17.85, d = detail ? -0.8 : 0, e = 0.06, m = 1.3
    for (const [s0, s1] of [[-r + 0.12, -m - 0.25], [-m + 0.05, m - 0.05], [m + 0.25, r - 0.12]]) {
      K.fpoly(W, F, light(c, zc, r - 0.1, c + s0, c + s1, 16.35), d + e)
      if (detail) { const n = s1 - s0 > 2 ? 4 : 2; for (let i = 1; i < n; i++) { const s = c + s0 + ((s1 - s0) * i) / n; quad(S, F, s - 0.05, s + 0.05, 16.35, circ(c, zc, r - 0.12, s), d + e + 0.07) } for (const z of [17.3, 18.3, 19.3]) { const h = Math.sqrt(Math.max(0, (r - 0.12) ** 2 - Math.max(0, z - zc) ** 2)), a = Math.max(c + s0, c - h), b = Math.min(c + s1, c + h); if (b - a > 0.2) quad(S, F, a, b, z - 0.05, z + 0.05, d + e + 0.13) } }
    }
    for (const [s0, s1, h] of [[-2.7, -1.6, 14.2], [-1.15, 1.15, 14.4], [1.6, 2.7, 14.2]]) { quad(W, F, c + s0, c + s1, 11.15, h, d + e); if (detail) { quad(S, F, c + (s0 + s1) / 2 - 0.05, c + (s0 + s1) / 2 + 0.05, 11.15, h, d + e + 0.07); quad(S, F, c + s0, c + s1, 12.9, 13.02, d + e + 0.13) } }
    const p0 = detail ? d : 0, p1 = p0 + 0.65
    K.extrude(S, F, [[c - 2.2, 15.0], [c + 2.2, 15.0], [c + 2.2, 15.25], [c, 16.45], [c - 2.2, 15.25]], p0, p1, { back: false })
    if (detail) {
      for (const g of [-1, 1]) { fbox(S, F, c + g * 1.37 - 0.2, c + g * 1.37 + 0.2, 11.0, 15.0, d, d + 0.3, 'kb'); fbox(S, F, c + g * (m + 0.1) - 0.15, c + g * (m + 0.1) + 0.15, 16.3, circ(c, zc, r, c + m), d, d + 0.35, 'kb') }
      fbox(S, F, c - r + 0.02, c + r - 0.02, 14.6, 16.3, d, d + 0.22, 'k'); if (crown) lump(S, ...F.P(c, 15.2, p1), 0.6, 0.2, 0.75, Math.atan2(F.t[1], F.t[0]), 8, 4)
    } else for (const g of [-1, 1]) quad(S, F, c + g * 1.42 - 0.18, c + g * 1.42 + 0.18, 16.35, 20.2, 0.13)
    if (crown && detail) lathe(D, ...P2(F, c, p1 - 0.35), [[0.5, 16.2], [0.5, 16.7], [0.3, 16.8], [0.52, 17.2], [0.3, 17.55], [0, 17.8]], 7)
  }
  /** Moulded band round an arch: front, outer rim and soffit lip. */
  const band = (F: Face, c: number, zc: number, r: number, w: number, d: number, part: Part = S, n = detail ? 10 : 4) => {
    const q = (e: number, k: number, o: number): V3 => F.P(c + e * Math.cos((Math.PI * k) / n), zc + e * Math.sin((Math.PI * k) / n), o), ks = Array.from({ length: n + 1 }, (_: unknown, k: number) => k), out = ks.map((k: number): V3 => { const g = (Math.PI * k) / n; return [F.t[0] * Math.cos(g), F.t[1] * Math.cos(g), Math.sin(g)] }), N = ks.map((): V3 => F.N), inn = out.map(([x, y, z]: V3): V3 => [-x, -y, -z])
    strip(part, ks.map((k: number) => q(r, k, d)), ks.map((k: number) => q(r + w, k, d)), N, N)
    if (detail) { strip(part, ks.map((k: number) => q(r + w, k, d)), ks.map((k: number) => q(r + w, k, -0.02)), out, out); strip(part, ks.map((k: number) => q(r, k, -0.02)), ks.map((k: number) => q(r, k, d)), inn, inn); for (const g of [-1, 1]) poly(part, [F.P(c + g * r, zc, 0), F.P(c + g * (r + w), zc, 0), F.P(c + g * (r + w), zc, d), F.P(c + g * r, zc, d)], [0, 0, -1]) }
  }
  const niche = (c: number): Open => ({ shape: archShape(c, 5.9, 11.0, 17.85, 10), depth: 0.8, back: S })
  /** A portal: a stone block with a splayed arch, dark door and grilled fanlight, lion heads and a bowed hood, `d` proud of F, its steps before it. `g` = street level. */
  const portal = (F: Face, c: number, d: number, g: number, o: { blk?: boolean } = {}) => {
    const sill0 = g + 0.6, wd = 4.1, H = (e: number): Face => ({ ...F, P: (s: number, h: number, q = 0): V3 => F.P(s, h, q + e) } as Face), E = H(d), top = 9.7, dep = detail ? Math.min(1.3, d - 0.1) : 0
    K.wall(S, E, [[c - wd, 0], [c + wd, 0], [c + wd, top], [c - wd, top]], detail ? [{ shape: archShape(c, 4.7, sill0, 6.75, 10), depth: dep, back: S, cut: true }] : [])
    if (o.blk !== false) K.fbox(S, F, c - wd, c + wd, 0, top, -0.05, d, 'fkbt')
    const b = H(d - dep), ar = detail ? 8 : 4
    K.fpoly(D, b, archShape(c, 2.9, sill0, 4.35, ar), 0.07); K.fpoly(D, b, light(c, 6.75, 1.85, c - 1.85, c + 1.85, 6.55), 0.07)
    if (detail) {
      for (const s of [-1.15, -0.7, -0.23, 0.23, 0.7, 1.15]) quad(S, b, c + s - 0.035, c + s + 0.035, 6.6, circ(c, 6.75, 1.8, c + s), 0.14)
      band(b, c, 4.35, 1.45, 0.3, 0.16); lump(S, ...b.P(c, 6.35, 0.15), 0.42, 0.22, 0.6, Math.atan2(F.t[1], F.t[0]), 7, 4); quad(S, b, c - 0.03, c + 0.03, sill0, 4.35, 0.14); quad(S, b, c - 1.45, c + 1.45, 4.25, 4.35, 0.14)
      band(E, c, 6.75, 2.35, 0.55, 0.12); K.extrude(S, E, [[c - 0.35, 8.9], [c + 0.35, 8.9], [c + 0.6, 10.9], [c - 0.6, 10.9]], 0, 0.5, { back: false })
      for (const q of [-1, 1]) { fbox(S, E, c + q * 3.5 - 0.45, c + q * 3.5 + 0.45, 0, 9.6, 0, 0.3, 'kb'); lump(S, ...E.P(c + q * 3.5, 8.45, 0.35), 0.42, 0.32, 0.52, Math.atan2(F.t[1], F.t[0]), 7, 4); fbox(S, E, c + q * 3.5 - 0.6, c + q * 3.5 + 0.6, 9.3, 9.65, 0, 0.55, 'k') }
    } else { band(E, c, 6.75, 2.0, 0.55, 0.1) }
    // the hood
    const n = detail ? 12 : 6, hz = (u: number) => 9.65 + 1.75 * (Math.abs(u) > 0.86 ? 0 : Math.cos((u / 0.86) * Math.PI * 0.5) ** 0.85), us = Array.from({ length: n + 1 }, (_: unknown, i: number) => (detail ? 1 - (2 * i) / n : [1, 0.78, 0.4, 0, -0.4, -0.78, -1][i])), lo = us.map((u: number): XY => [c + u * 4.75, hz(u)]), up = us.map((u: number): XY => [c + u * 4.85, hz(u) + 0.42])
    K.fpoly(S, F, [[c - 4.1, 9.6], [c + 4.1, 9.6], ...lo.filter(([s]: XY) => Math.abs(s - c) < 4.2)], d)
    coping(S, F, lo, up, -0.05, d + 0.75, false); for (let i = 0; i < n; i++) { const A = up[i], B = up[i + 1]; poly(C, [F.P(A[0], A[1] + 0.05, -0.02), F.P(A[0], A[1] + 0.05, d + 0.8), F.P(B[0], B[1] + 0.05, d + 0.8), F.P(B[0], B[1] + 0.05, -0.02)], [0, 0, 1]); if (detail) poly(C, [F.P(A[0], A[1] - 0.06, d + 0.81), F.P(A[0], A[1] + 0.05, d + 0.8), F.P(B[0], B[1] + 0.05, d + 0.8), F.P(B[0], B[1] - 0.06, d + 0.81)], F.N); if (detail) poly(C, [F.P(A[0], A[1] - 0.06, d + 0.74), F.P(A[0], A[1] - 0.06, d + 0.81), F.P(B[0], B[1] - 0.06, d + 0.81), F.P(B[0], B[1] - 0.06, d + 0.74)], [0, 0, -1]) }
    if (detail) for (const [A, g] of [[up[0], 1], [up[n], -1]] as Array<[XY, number]>) poly(C, [F.P(A[0] + g * 0.01, A[1] - 0.06, -0.02), F.P(A[0] + g * 0.01, A[1] - 0.06, d + 0.81), F.P(A[0], A[1] + 0.05, d + 0.8), F.P(A[0], A[1] + 0.05, -0.02)], [g * F.t[0], g * F.t[1], 0])
    // steps
    const st = detail ? 4 : 2
    for (let k = 0; k < st; k++) { const e = (k * 1.5) / st, z = sill0 - (k * 0.6) / st, x = 4.5 + e, y = d + 1.0 + e, m = 0.9; const l: XY[] = (detail ? [[-x, -0.05], [-x, y - m], [-x + m * 0.35, y - m * 0.35], [-x + m, y], [x - m, y], [x - m * 0.35, y - m * 0.35], [x, y - m], [x, -0.05]] : [[-x, -0.05], [-x + 0.5, y], [x - 0.5, y], [x, -0.05]]).map(([s, q]: number[]): XY => P2(F, c + s, q)); K.prism(S, l, 0, z) }
  }

  // ================= river centre =================
  const YC = -27.26, YP = -28.06, HP = 7.87, HC = 12.65
  { // turret bays with one axis each
    for (const g of [-1, 1]) { const a: XY = g < 0 ? [-TW, -25.35] : [HC, -25.35], b: XY = g < 0 ? [-HC, -25.35] : [TW, -25.35]; fac(a, b, [2.55 + (g < 0 ? 0.5 : 0)], { top: Z.ctop, hood: [0] })
      rectW(S, face(g < 0 ? [-TW, YS] : [TW, -25.35], g < 0 ? [-TW, -25.35] : [TW, YS]), 0, 2.35, 0, Z.ctop); rectW(S, face(g < 0 ? [-HC, -25.35] : [HC, YC], g < 0 ? [-HC, YC] : [HC, -25.35]), 0, 1.91, 0, Z.ctop) }
    // outer bays
    for (const g of [-1, 1]) { const a: XY = g < 0 ? [-HC, YC] : [HP, YC], b: XY = g < 0 ? [-HP, YC] : [HC, YC], c = g < 0 ? HC - 9.0 : 9.0 - HP, F = fac(a, b, [c], { top: Z.ctop }); rectW(S, face(g < 0 ? [-HP, YC] : [HP, YP], g < 0 ? [-HP, YP] : [HP, YC]), 0, 0.8, 0, Z.ctop)
      K.fbox(S, F, c - 1.65, c + 1.65, 19.95, 20.3, 0, 0.5, 'k'); if (detail) { fbox(W, F, c - 0.55, c + 0.55, 21.45, 21.95, 0, 0.07, 'k'); for (const s of [-1, 1]) lump(S, ...F.P(c + s * 1.0, 21.1, 0.1), 0.4, 0.22, 0.7, 0, 6, 4); lump(S, ...F.P(c, 20.85, 0.08), 0.8, 0.2, 0.32, 0, 6) } }
    // the middle field
    const F = face([-HP, YP], [HP, YP]), c = HP, ds = [c - 5.65, c + 5.65]
    rectW(S, F, 0, F.L, 0, Z.ctop, [...(detail ? [niche(c)] : []), ...ds.flatMap((s: number) => detail ? [sq(s, 0.62, 11.3, 13.2, 0.3), sq(s, 0.62, 5.9, 7.5, 0.3)] : [])])
    grand(F, c, true); band(F, c, 17.85, 2.95, 0.65, 0.16)
    if (detail) for (const g of [-1, 1]) fbox(S, F, c + g * 3.28 - 0.32, c + g * 3.28 + 0.32, 11.0, 17.85, 0, 0.16, 'kbt')
    for (const s of ds) { fbox(S, F, s - 0.4, s + 0.4, 14.6, 21.7, 0, 0.12, 'k'); if (detail) { for (let k = 0; k < 6; k++) lump(S, ...F.P(s, 15.2 + k * 1.16, 0.12), 0.26, 0.12, 0.52, 0, 5); fbox(S, F, s - 0.5, s + 0.5, 13.35, 13.6, 0, 0.2, 'k'); fbox(S, F, s - 1.7, s + 1.7, 9.6, 9.8, 0, 0.42, 'k'); fbox(S, F, s - 1.7, s + 1.7, 10.65, 10.9, 0, 0.45, 'k'); for (let k = -3; k < 4; k++) fbox(S, F, s + k * 0.5 - 0.13, s + k * 0.5 + 0.13, 9.8, 10.65, 0, 0.35, 'ktb') } }
    if (detail) { // the head on the keystone and the garland round the arch
      lump(S, ...F.P(c, 21.2, 0.3), 0.42, 0.36, 0.62, 0, 8, 5); K.extrude(S, F, [[c - 0.3, 20.5], [c + 0.3, 20.5], [c + 0.62, 21.9], [c - 0.62, 21.9]], 0, 0.3, { back: false }); lump(S, ...F.P(c, 21.85, 0.3), 0.55, 0.3, 0.25, 0, 7)
      for (let k = 0; k < 13; k++) { const g = Math.PI * (0.12 + 0.76 * (k / 12)); if (k !== 6) lump(S, ...F.P(c + 3.45 * Math.cos(g), 17.85 + 3.45 * Math.sin(g), 0.16), 0.24, 0.13, 0.2, 0, 5) }
      courses(F, 0.05, c - 4.15, 1.45, 3.95, 3, []); courses(F, c + 4.15, F.L - 0.05, 1.45, 3.95, 3, []); courses(F, 0.05, c - 4.15, 4.3, 9.13, 6, [[ds[0], 0.5, 5.9, 7.5]]); courses(F, c + 4.15, F.L - 0.05, 4.3, 9.13, 6, [[ds[1], 0.5, 5.9, 7.5]])
    }
    // KOENIGLICHES MINISTERIUM DES INNERN, gilt capitals in two lines
    if (detail) {
      word(F, c, 'KOENIGLICHES', 23.35, 0.5, 4.1); word(F, c, 'MINISTERIUM DES INNERN', 22.65, 0.5, 6.9)
    } else for (const [z, w] of [[23.35, 2.05], [22.65, 3.45]]) quad(G, F, c - w, c + w, z + 0.08, z + 0.42, 0.08)
    portal(F, c, 0.8, 0.62)
    const ln: XY[] = [[-TW, YS], [-TW, -25.35], [-HC, -25.35], [-HC, YC], [-HP, YC], [-HP, YP], [HP, YP], [HP, YC], [HC, YC], [HC, -25.35], [TW, -25.35], [TW, YS]]
    for (const h of detail ? [ln.slice(0, 7).slice(0, 6).concat([[-4.1, YP]]), [[4.1, YP] as XY, ...ln.slice(6)]] : [ln]) strings(h)
    run(S, ln, cp(Z.ccor, Z.ctop, 0.6, 0.05)); run(C, ln, [[0.6, Z.ctop], [-0.4, Z.ctop + 0.18]], {}); if (detail) run(S, ln, bp(22.1, 22.35, 0.18))
    for (const g of [-1, 1]) cap(D, g < 0 ? [[-TW, -25.3], [-HC + 0.4, -25.3], [-HC + 0.4, -17], [-TW, -17]] : [[HC - 0.4, -25.3], [TW, -25.3], [TW, -17], [HC - 0.4, -17]], Z.ctop - 0.08)
    for (const g of [-1, 1]) rectW(S, g < 0 ? face([-TW, -17], [-TW, YS]) : face([TW, YS], [TW, -17]), 0, 6, 20, Z.ctop + 0.05) // over the wing roofs
    // the swept gable
    for (const g of [-1, 1]) rectW(S, face(g > 0 ? [12.55, -26.9] : [-12.55, -16], g > 0 ? [12.55, -16] : [-12.55, -26.9]), 0, 10.9, 25.0, 27.42) // flanks under the middle roof
    const E = face([-HC, -27.95], [HC, -27.95]), n = detail ? 20 : 8
    const f = (x: number) => { const T: XY[] = [[0, 1], [2, 0.965], [4, 0.85], [5.6, 0.68], [7.1, 0.467], [8.2, 0.31], [9.2, 0.2], [10.4, 0.1], [11.7, 0.03], [12.65, 0]], a = Math.abs(x); for (let i = 1; i < T.length; i++) if (a <= T[i][0] + 1e-6) return T[i - 1][1] + ((T[i][1] - T[i - 1][1]) * (a - T[i - 1][0])) / (T[i][0] - T[i - 1][0]); return 0 }
    const xs = Array.from({ length: n + 1 }, (_: unknown, i: number) => 12.65 * (1 - (2 * i) / n)), cu = (dz: number): XY[] => xs.map((x: number): XY => [x + HC, 25.3 + 4.55 * f(x) + dz])
    const body: XY[] = [[0, 25.2], [2 * HC, 25.2], ...cu(0.05)]; K.fpoly(S, E, body, 0); K.fpoly(S, E, body, -1.2, -1)
    const lo = cu(0), up = cu(0.65)
    coping(S, E, lo, up, -1.2, 0.65); for (let i = 0; i < n; i++) { const A = up[i], B = up[i + 1]; { const o = detail ? 0.72 : 0.65; poly(C, [E.P(A[0], A[1] + 0.05, -1.22), E.P(A[0], A[1] + 0.05, o), E.P(B[0], B[1] + 0.05, o), E.P(B[0], B[1] + 0.05, -1.22)], [0, 0, 1]); if (detail) poly(C, [E.P(A[0], A[1] - 0.06, 0.6), E.P(A[0], A[1] - 0.06, 0.73), E.P(B[0], B[1] - 0.06, 0.73), E.P(B[0], B[1] - 0.06, 0.6)], [0, 0, -1]) }; if (!detail) poly(C, [E.P(A[0], A[1], 0.65), E.P(A[0], A[1] + 0.05, 0.65), E.P(B[0], B[1] + 0.05, 0.65), E.P(B[0], B[1], 0.65)], E.N); else poly(C, [E.P(A[0], A[1] - 0.06, 0.73), E.P(A[0], A[1] + 0.05, 0.72), E.P(B[0], B[1] + 0.05, 0.72), E.P(B[0], B[1] - 0.06, 0.73)], E.N) }
    poly(S, [E.P(0, 25.2, 0), E.P(2 * HC, 25.2, 0), E.P(2 * HC, 25.2, -1.2), E.P(0, 25.2, -1.2)], [0, 0, -1])
    const el = (rx: number, rz: number, m: number): XY[] => Array.from({ length: m }, (_: unknown, i: number): XY => [HC + rx * Math.cos((2 * Math.PI * i) / m), 27.0 + rz * Math.sin((2 * Math.PI * i) / m)]), m = detail ? 16 : 10
    if (detail) { // the relief: two figures and a garland round the oval window
      K.fpoly(S, E, [[HC - 3.5, 25.5], [HC + 3.5, 25.5], [HC + 3.5, 28.9], [HC - 3.5, 28.9]], 0.1, 1, [el(2.3, 1.45, m)]); K.extrude(S, E, el(2.3, 1.45, m), 0, 0.28, { back: false })
      for (const g of [-1, 1]) { limb(S, E.P(HC + g * 2.95, 25.7, 0.2), E.P(HC + g * 2.7, 27.3, 0.28), 0.32, 0.3, 6); lump(S, ...E.P(HC + g * 2.7, 27.6, 0.25), 0.42, 0.28, 0.55, 0, 7, 4); lump(S, ...E.P(HC + g * 2.55, 28.4, 0.28), 0.22, 0.22, 0.28, 0, 6); limb(S, E.P(HC + g * 2.6, 27.9, 0.35), E.P(HC + g * 1.7, 28.45, 0.3), 0.14, 0.1, 5); limb(S, E.P(HC + g * 2.7, 26.4, 0.25), E.P(HC + g * 2.1, 25.7, 0.35), 0.24, 0.16, 5) }
      for (let k = -3; k < 4; k++) lump(S, ...E.P(HC + k * 0.45, 28.72 - Math.abs(k) * 0.05, 0.16), 0.3, 0.2, 0.24, 0, 5)
      K.fpoly(W, E, el(1.95, 1.1, m), 0.35); K.extrude(S, E, el(0.7, 0.4, 10), 0.3, 0.44, { back: false }); K.fpoly(W, E, el(0.52, 0.27, 10), 0.51)
      for (let k = 0; k < 10; k++) { const g = (k * Math.PI) / 5, a = 0.055, px = -Math.sin(g) * a, pz = Math.cos(g) * a; K.fpoly(S, E, [[0.68, 0.38, -1], [1.95, 1.1, -1], [1.95, 1.1, 1], [0.68, 0.38, 1]].map(([x, z, q]: number[]): XY => [HC + x * Math.cos(g) + px * q, 27 + z * Math.sin(g) + pz * q]), 0.42) }
    } else { K.fpoly(S, E, el(2.5, 1.6, m), 0.12); K.fpoly(W, E, el(1.95, 1.1, m), 0.2) }
    // dark blocks with copper baskets behind it, the crest, and the attic to the turrets
    const A = face([-HC, -26.75], [HC, -26.75])
    const arc: XY[] = Array.from({ length: 9 }, (_: unknown, i: number): XY => { const x = 5.2 * (1 - i / 4); return [HC + x, 29.3 + 1.75 * (1 - (x / 5.2) ** 2)] }); K.extrude(D, A, [[HC - 5.2, 26], [HC + 5.2, 26], ...arc], -0.7, 0.1)
    for (const g of [-1, 1]) {
      K.fbox(D, A, HC + g * 5.85 - 1.8, HC + g * 5.85 + 1.8, 25, 30.55, -0.9, 0.25, 'b')
      for (const e of [-1, 1]) { const p = P2(A, HC + g * 5.85 + e * 1.1, -0.35); lathe(C, p[0], p[1], detail ? [[0.4, 30.5], [0.7, 30.85], [0.62, 31.0], [0.78, 31.25], [0.7, 31.6], [0.35, 31.8], [0, 31.82]] : [[0.5, 30.5], [0.75, 31.2], [0, 31.8]], detail ? 9 : 5) }
      if (detail) lump(C, ...A.P(HC + g * 5.85, 30.75, -0.2), 0.6, 0.2, 0.25, 0, 6)
      const s0 = g < 0 ? 0 : HC + 7.6, s1 = g < 0 ? HC - 7.6 : 2 * HC; K.fbox(S, A, s0, s1, 25, 28.5, -0.6, 0, 'b'); K.fbox(S, A, s0, s1, 28.2, 28.65, -0.65, 0.3, '')
    }
  }
  mark('river centre')

  // ----- the turrets
  /** Square rings [half width, z] about c, flat sided. */
  const tier = (part: Part, c: XY, pr: XY[], top = true) => { const k = (h: number, z: number): V3[] => [[c[0] - h, c[1] - h, z], [c[0] + h, c[1] - h, z], [c[0] + h, c[1] + h, z], [c[0] - h, c[1] + h, z]], N: V3[] = [[0, -1, 0], [1, 0, 0], [0, 1, 0], [-1, 0, 0]]
    for (let i = 0; i < pr.length - 1; i++) { const [h0, z0] = pr[i], [h1, z1] = pr[i + 1], a = k(h0, z0), b = k(h1, z1); for (let j = 0; j < 4; j++) { const e = (j + 1) % 4, u = Math.hypot(h1 - h0, z1 - z0) || 1; poly(part, h1 < 1e-6 ? [a[j], a[e], b[j]] : [a[j], a[e], b[e], b[j]], [N[j][0] * (z1 - z0) / u, N[j][1] * (z1 - z0) / u, (h0 - h1) / u]) } }
    const [h, z] = pr[pr.length - 1]; if (top && h > 1e-6) poly(part, k(h, z), [0, 0, 1]) }
  for (const g of [-1, 1]) {
    const c: XY = [g * 14.35, -20.7]
    tier(S, c, detail ? [[3.05, 25.2], [3.05, 28.1], [3.25, 28.3], [3.25, 28.5], [2.9, 28.5]] : [[3.05, 25.2], [3.05, 28.5]], false)
    tier(D, c, detail ? [[3.05, 28.45], [2.75, 29.3], [2.58, 30.4], [2.55, 32.0], [2.7, 32.15], [3.05, 32.7], [3.05, 33.0], [2.55, 33.1], [2.35, 33.6], [2.05, 34.6], [1.65, 35.7], [1.6, 35.75], [1.2, 36.6], [0.85, 37.4], [0.6, 37.5]] : [[3.05, 28.45], [2.55, 30.4], [2.55, 32.0], [3.05, 32.7], [2.5, 33.1], [1.65, 35.7], [0.8, 37.5]])
    lathe(D, c[0], c[1], detail ? [[0.6, 37.45], [0.42, 37.9], [0.32, 38.0], [0.5, 38.4], [0.45, 38.8], [0.2, 39.1], [0.08, 39.2], [0.08, 40.0]] : [[0.6, 37.45], [0.45, 38.8], [0, 39.8]], detail ? 8 : 4); if (detail) K.box(D, c[0] - 0.3, c[0] + 0.3, c[1] - 0.06, c[1] + 0.06, 39.55, 39.68)
    for (let k = 0; k < 4; k++) { const v = [[-1, -1], [1, -1], [1, 1], [-1, 1]], p = v[k], q = v[(k + 1) % 4], F = face([c[0] + p[0] * 3.05, c[1] + p[1] * 3.05], [c[0] + q[0] * 3.05, c[1] + q[1] * 3.05]); if (F.o[0] * g < -0.5) continue
      K.fpoly(W, F, archShape(3.05, 1.15, 25.9, 26.75, 4), 0.07); if (detail) { K.hood(S, F, 3.05, 2.2, 27.5, 0.3, 0.2, 'seg'); quad(S, F, 3.0, 3.1, 25.9, 27.2, 0.14); K.fbox(D, F, 2.55, 3.55, 30.2, 31.2, -1, -0.38, 'kb'); K.fpoly(W, F, archShape(3.05, 0.55, 30.3, 30.75, 4), -0.31) } }
  }
  mark('turrets')

  // ================= west centre =================
  { const x = -81.57, F = face([x, 16.3], [x, 0.33]), c = F.L / 2, tz = (s: number) => 23.1 + (5.0 * (1 - Math.abs(s - c) / c))
    for (const [a, b] of [[[WX, 16.3], [x, 16.3]], [[x, 0.33], [WX, 0.33]]] as XY[][]) { const H = face(a, b), op: Open[] = [tall(H, 2.1, 1.0, II)]; rectW(S, H, 0, H.L, 0, 23.78, op); courses(H, 0.05, H.L - 0.05, 1.45, 3.95, 3, []); courses(H, 0.05, H.L - 0.05, 4.3, 9.13, 6, []) }
    K.wall(S, F, [[0, 0], [F.L, 0], [F.L, tz(F.L)], [c, tz(c)], [0, tz(0)]], detail ? [niche(c)] : [])
    grand(F, c, false); band(F, c, 17.85, 2.95, 0.65, 0.2)
    const ln: XY[] = [[WX, 16.3], [x, 16.3], [x, 0.33], [WX, 0.33]]; strings(ln)
    if (detail) { for (const g of [-1, 1]) fbox(S, F, c + g * 3.28 - 0.32, c + g * 3.28 + 0.32, 11.0, 17.85, 0, 0.2, 'kbt'); courses(F, 0.05, c - 4.15, 1.45, 3.95, 3, []); courses(F, c + 4.15, F.L - 0.05, 1.45, 3.95, 3, []); courses(F, 0.05, c - 4.15, 4.3, 9.13, 6, []); courses(F, c + 4.15, F.L - 0.05, 4.3, 9.13, 6, []); key(F, c, 20.7, 1.5) }
    for (const s of [c - 5.9, c + 5.9]) { fbox(S, F, s - 0.4, s + 0.4, 12.6, 20.3, 0, 0.12, 'k'); if (detail) for (let k = 0; k < 6; k++) lump(S, ...F.P(s, 13.2 + k * 1.28, 0.12), 0.26, 0.12, 0.56, Math.PI / 2, 5) }
    // broken entablature at the corners, raking cornice
    for (const [l] of [[[[WX, 16.3], [x, 16.3], [x, 16.3 - 3.7]], 0], [[[x, 0.33 + 3.7], [x, 0.33], [WX, 0.33]], 1]] as Array<[XY[], number]>) run(S, l, cp(22.0, 23.1, 0.65, 0.05))
    for (const g of [-1, 1]) { const p = (s: number, dz: number): XY => [c + g * s, 23.1 + 5.0 * (1 - s / c) + dz], q: XY[] = [p(c + 0.7, -0.05), p(0, -0.15), p(0, 0.75), p(c + 0.7, 0.8)]; K.extrude(S, F, q, -0.6, 0.7) }
    const el = (rx: number, rz: number, m: number): XY[] => Array.from({ length: m }, (_: unknown, i: number): XY => [c + rx * Math.cos((2 * Math.PI * i) / m), 24.6 + rz * Math.sin((2 * Math.PI * i) / m)])
    if (detail) { K.extrude(S, F, el(1.85, 1.45, 14), 0, 0.22, { back: false }); K.fpoly(W, F, el(1.45, 1.05, 14), 0.29); for (let k = 0; k < 7; k++) { const g = (Math.PI * k) / 6; K.fpoly(S, F, [[0, 0, -1], [1.45, 1.05, -1], [1.45, 1.05, 1], [0, 0, 1]].map(([u, v, o]: number[]): XY => [c + u * Math.cos(g) - Math.sin(g) * 0.05 * o, 24.0 + v * 1.4 * Math.sin(g) + Math.cos(g) * 0.05 * o]).map(([s, z]: XY): XY => [s, Math.min(z, 24.6 + 1.05 * Math.sqrt(Math.max(0, 1 - ((s - c) / 1.45) ** 2)))]), 0.36) } } else { K.fpoly(S, F, el(1.8, 1.4, 10), 0.12); K.fpoly(W, F, el(1.4, 1.0, 10), 0.2) }
    portal(F, c, 1.05, 0.85)
    const y0 = 0.33 - 0.7, y1 = 16.3 + 0.7, ym = 8.315, X = -68.5 // its roof
    roofQ(R, [[x - 0.6, y1, 23.4], [x - 0.6, ym, 28.7], [X, ym, 28.7], [-76.5, y1, 23.4]]); roofQ(R, [[x - 0.6, y0, 23.4], [-76.5, y0, 23.4], [X, ym, 28.7], [x - 0.6, ym, 28.7]])
  }
  // ================= east centre: porch and bowed gable =================
  { const F = face([EX, 4.9 - 6.4], [EX, 4.9 + 6.4]), c = 6.4, n = detail ? 5 : 2, qa = (g: number): XY[] => Array.from({ length: n + 1 }, (_: unknown, i: number): XY => { const a = (Math.PI / 2) * (i / n); return [c + g * (4.15 + 2.2 * (1 - Math.sin(a))), 2.35 - 2.35 * Math.cos(a)] })
    const l = qa(-1), r = qa(1).reverse(), ln: XY[] = [...l, ...r].map(([s, d]: XY) => P2(F, s, d))
    for (let i = 0; i < ln.length - 1; i++) if (i !== n) { const H = face(ln[i], ln[i + 1]); rectW(S, H, 0, H.L, 0, 10.6) }
    if (detail) for (const h of [ln.slice(0, n + 1), ln.slice(n + 1)]) { run(S, h, bp(Z.step, Z.step + 0.28, 0.12)); run(S, h, [[0.12, 0], [0.12, 1.3], [-0.03, 1.4]]); for (let z = 1.6; z < 9; z += 0.92) if (Math.abs(z - 4) > 0.4) run(S, h, [[-0.02, z], [0.08, z + 0.08], [0.08, z + 0.74], [-0.02, z + 0.82]], { ends: false }) }
    { const H = face(P2(F, c - 4.15, 2.35), P2(F, c + 4.15, 2.35)); rectW(S, H, 0, H.L, 9.4, 10.6) }
    if (detail) run(S, ln, cp(9.2, 9.8, 0.4)); run(S, ln, detail ? [[0.05, 9.8], [0.05, 10.5], [0.25, 10.6], [0.25, 10.95], [-0.4, 11.0], [-0.4, 10.2]] : [[-0.02, 9.8], [0.25, 10.6], [0.25, 11.0], [-0.4, 11.0], [-0.4, 10.2]]); run(C, ln, [[0.3, 10.95], [0.28, 11.05], [-0.45, 11.05]])
    cap(D, ln, 10.45)
    portal(F, c, 3.1, 0.45)
    const c2 = c, m = detail ? 8 : 4, arc = (r2: number, z: number, h: number): XY[] => Array.from({ length: m + 1 }, (_: unknown, i: number): XY => { const u = 1 - (2 * i) / m; return [c2 + r2 * u, z + h * (1 - Math.abs(u) ** 2.2)] })
    K.extrude(D, F, [[c2 - 2.9, 23.3], [c2 + 2.9, 23.3], ...arc(2.9, 25.6, 1.4)], -1.6, 0.35); const a = arc(3.3, 25.5, 1.55), b = arc(3.3, 25.85, 1.65)
    coping(C, F, a, b, -1.6, 0.75)
    for (const g of [-1, 1]) K.extrude(D, F, ([[2.8, 23.3], [4.9, 23.3], [4.7, 23.9], [3.6, 24.3], [3.1, 25.2], [2.8, 25.4]] as XY[]).map(([s, z]: XY): XY => [c2 + g * s, z]), -1.2, 0.25)
    const el = (rx: number, rz: number): XY[] => Array.from({ length: 12 }, (_: unknown, i: number): XY => [c2 + rx * Math.cos((Math.PI * i) / 6), 24.6 + rz * Math.sin((Math.PI * i) / 6)])
    if (detail) K.extrude(S, F, el(1.55, 1.2), 0.3, 0.5, { back: false }); K.fpoly(W, F, el(1.3, 0.98), detail ? 0.57 : 0.42); if (detail) for (let k = -2; k < 3; k++) quad(S, F, c2 + k * 0.45 - 0.04, c2 + k * 0.45 + 0.04, 24.6 - Math.sqrt(1 - (k * 0.45 / 1.3) ** 2) * 0.95, 24.6 + Math.sqrt(1 - (k * 0.45 / 1.3) ** 2) * 0.95, 0.64)
    const p = P2(F, c2, -0.4); lathe(D, p[0], p[1], detail ? [[1.6, 26.6], [1.2, 27.6], [0.75, 27.8], [0.7, 28.2], [0.9, 28.6], [0.5, 29.0], [0.15, 29.15], [0, 29.7]] : [[1.5, 26.6], [0.8, 27.8], [0.8, 28.6], [0, 29.6]], detail ? 9 : 5, { bottom: detail })
    roofQ(R, [[75.6, 1.6, 25.3], [75.6, 4.9, 27.0], [70.5, 4.9, 27.0], [72.5, 1.6, 25.3]]); roofQ(R, [[75.6, 8.2, 25.3], [72.5, 8.2, 25.3], [70.5, 4.9, 27.0], [75.6, 4.9, 27.0]]); poly(R, [[72.5, 1.6, 25.3], [72.5, 8.2, 25.3], [70.5, 4.9, 27.0]], [-1, 0, 0])
  }
  mark('end centres')

  // ================= street side to the north =================
  const nx = axes(35.65, 9, 4.0)
  for (const g of [-1, 1]) {
    const y = 14.1, a: XY = g > 0 ? [53.6, y] : [-17.85, y], b: XY = g > 0 ? [17.7, y] : [-54.05, y], F = fac(a, b, (g > 0 ? nx.map((v: number) => 53.6 - v).reverse() : nx.map((v: number) => v - 17.85)), { top: 21.6, noBase: g > 0 ? [4] : [] }), cs = (g > 0 ? nx.map((v: number) => 53.6 - v).reverse() : nx.map((v: number) => v - 17.85))
    strings([a, b]); run(S, [a, b], cp(20.95, 21.65, 0.45, 0.2), { ends: false })
    rectW(S, F, 0, F.L, 21.3, 24.6, cs.flatMap((c: number) => (detail ? [-1.0, 0, 1.0] : [0]).map((s: number) => { if (detail) cross(F, c + s, 0.62, 22.1, 23.9, 1, [23.2], 0.25); return sq(c + s, detail ? 0.62 : 2.5, 22.1, 23.9, 0.25) })))
    run(S, [a, b], cp(24.3, 24.85, 0.35), { ends: false }); run(C, [a, b], [[0.36, 24.6], [0.5, 24.65], [0.5, 24.95], [0, 25.0]], { ends: detail })
    if (g > 0) { const c = cs[4]; K.fpoly(D, F, archShape(c, 2.4, 0.5, 2.6, detail ? 8 : 4), detail ? 0.27 : 0.07); if (detail) band(F, c, 2.6, 1.2, 0.4, 0.34) }
    // the stair block in the corner with its glass pyramid
    const X0 = g > 0 ? 53.5 : -58.7, X1 = g > 0 ? 58.05 : -54.05, yb = g > 0 ? 15.96 : 15.55, FN = face([X1, yb], [X0, yb])
    rectW(S, FN, 0, FN.L, 0, 24.9, [fl(sq(FN.L / 2, 1.5, I[0], I[1])), fl(sq(FN.L / 2, 1.5, II[0], II[1])), fl(sq(FN.L / 2, 1.5, GR[0], GR[1]))])
    rectW(S, g > 0 ? face([X0, yb], [X0, 14]) : face([X1, 14], [X1, yb]), 0, g > 0 ? 1.96 : 1.55, 0, 24.9)
    { const xx = g > 0 ? 58.04 : -58.68, y1 = g > 0 ? 19.3 : 26.74, L: XY[] = g > 0 ? [[xx, y1], [xx, yb]] : [[xx, yb], [xx, y1]], H = face(L[0], L[1]), cs2 = g > 0 ? [] : [2.6, 6.8]; if (cs2.length) { fac(L[0], L[1], cs2); strings(L) } else rectW(S, H, 0, H.L, 0, Z.eav); run(S, L, cp(Z.cor, Z.eav, 0.6, 0.2), { ends: false }) }
    const q = g > 0 ? { x0: 53.2, x1: 67.7, y0: 1.7, y1: 16.2 } : { x0: -67.7, x1: -53.65, y0: 1.3, y1: 15.8 }
    if (g < 0) { poly(S, [[-54.1, 1.58, 24.16], [-53.66, 1.58, 24.16], [-53.66, 15.57, 24.16], [-54.1, 15.57, 24.16]], [0, 0, -1]); poly(S, [[-54.1, 1.58, 24.2], [-53.66, 1.58, 24.2], [-53.66, 2.1, 24.2], [-54.1, 2.1, 24.2]], [0, 0, 1]); const B = face([-53.65, 1.58], [-53.65, 15.57]); rectW(S, B, 0, B.L, 24.16, 24.93) } // end of the eaves over the street wing
    run(S, [[q.x1 - 0.02, q.y1 - 0.25], [q.x0 + 0.3, q.y1 - 0.25], [q.x0 + 0.3, q.y0 + 0.3], [q.x1 - 0.02, q.y0 + 0.3]], [[-0.03, 24.2], [0.47, 24.6], [0.47, 24.95], [-0.04, 24.96]])
    { const H = g > 0 ? face([58.64, q.y0 + 0.3], [q.x1, q.y0 + 0.3]) : face([q.x0, q.y0 + 0.3], [-58.67, q.y0 + 0.3]); rectW(S, H, 0, H.L, 22.5, 24.9); const E = g > 0 ? face([58.64, 2.06], [58.64, q.y0 + 0.3]) : face([-58.67, q.y0 + 0.3], [-58.67, 2.06]); rectW(S, E, 0, E.L, 23.5, 24.95); const T = g > 0 ? face([q.x1, yb], [X1 - 0.02, yb]) : face([X0 + 0.02, yb], [q.x0, yb]); rectW(S, T, 0, T.L, 22.5, 24.9) } // over the roof of the end wing
    const mm = loftR(R, { x0: q.x0 - 0.05, x1: q.x1, y0: q.y0 - 0.05, y1: q.y1 + 0.1 }, 24.9, 28.35, { w: 2.8, e: 2.8, s: 2.8, n: 2.8 }), u = { x0: mm[0][0] - 0.15, x1: mm[1][0] + 0.15, y0: mm[0][1] - 0.15, y1: mm[2][1] + 0.15 }, cx = (u.x0 + u.x1) / 2, cy = (u.y0 + u.y1) / 2
    run(D, flat(u), [[-0.2, 28.2], [0.05, 28.3], [0.05, 28.6], [-0.1, 28.65]], { closed: true }); loftR(W, u, 28.6, 32.5, { w: cx - u.x0, e: u.x1 - cx, s: cy - u.y0, n: u.y1 - cy })
    if (detail) for (let k = 0; k < 4; k++) { const cn = flat(u), A = cn[k], B = cn[(k + 1) % 4], top: V3 = [cx, cy, 32.56]; for (let j = 0; j < 4; j++) { const t = j / 4, p: V3 = [A[0] + (B[0] - A[0]) * t, A[1] + (B[1] - A[1]) * t, 28.66], e = j ? Math.min(t, 1 - t) * 2 : 1, h: V3 = [0, 1, 2].map((v: number) => p[v] + ((j ? [(A[0] + B[0]) / 2 * 0 + p[0] + (cx - (A[0] + B[0]) / 2), p[1] + (cy - (A[1] + B[1]) / 2), 32.56][v] : top[v]) - p[v]) * e) as V3; K.limb(S, p, h, 0.07, 0.07, 3) } }
  }
  mark('north wings')
  { // the middle: a bowed hall between two gabled bays
    const yb = 21.5, c0: XY = [0.05, 17.35], R0 = 8.85, a0 = Math.asin(7.85 / R0), w0 = 0.206, turn = [a0, 0.72 + w0, 0.72 - w0, ...(detail ? [0.36] : []), w0, -w0, ...(detail ? [-0.36] : []), w0 - 0.72, -w0 - 0.72, -a0]
    for (const g of [-1, 1]) {
      const a: XY = g > 0 ? [13.25, yb] : [-7.6, yb], b: XY = g > 0 ? [7.7, yb] : [-13.35, yb], F0 = face(a, b), c = F0.L / 2 + (g > 0 ? 0.1 : -0.1), F = fac(a, b, [c], { top: 23.4, hood: [0] })
      const w1 = g > 0 ? face([13.25, 15.7], [13.25, yb]) : face([-13.35, yb], [-13.35, 15.7]); rectW(S, w1, 0, w1.L, 0, 23.4, [])
      const c1: XY = [g * 17.75, 15.75], e1: XY = [g * 13.25, 15.75], H = g > 0 ? face(c1, e1) : face(e1, c1); rectW(S, H, 0, 4.5, 0, 25.2, detail ? [tall(H, 2.25, 1.1, I), tall(H, 2.25, 1.1, II), low(H, 2.25, 1.1, GR), sq(2.25, 1.1, 22.2, 23.9, 0.3)] : [sq(2.25, 1.1, ...I), sq(2.25, 1.1, ...II), sq(2.25, 1.1, ...GR)])
      const s1 = g > 0 ? face([17.75, 3], [17.75, 15.75]) : face([-17.75, 15.75], [-17.75, 3]); rectW(S, s1, 0, 12.75, 0, 25.2)
      cap(S, g > 0 ? [[12.7, 15.7], [13.25, 15.7], [13.25, 20.3], [12.7, 20.3]] : [[-13.35, 15.7], [-12.7, 15.7], [-12.7, 20.3], [-13.35, 20.3]], 23.4)
      // the gable: panel with its inscription, bowed pediment with a gilt monogram, crown
      K.fbox(S, F, 0.15, F.L - 0.15, 23.2, 27.4, -1.4, 0.15, 'b'); if (detail) { fbox(S, F, 0.2, 1.05, 23.6, 27.3, 0.12, 0.35, 'k'); fbox(S, F, F.L - 1.05, F.L - 0.2, 23.6, 27.3, 0.12, 0.35, 'k'); for (let k = 0; k < 5; k++) quad(G, F, F.L / 2 - [1.1, 1.0, 1.3, 1.35, 0.95][k], F.L / 2 + [1.1, 1.0, 1.3, 1.35, 0.95][k], 26.3 - k * 0.42, 26.5 - k * 0.42, 0.22) }
      const m = detail ? 8 : 4, arc = (dz: number, r: number): XY[] => Array.from({ length: m + 1 }, (_: unknown, i: number): XY => { const u = 1 - (2 * i) / m; return [F.L / 2 + r * u, 27.35 + dz + 1.75 * (1 - Math.abs(u) ** 1.5)] }), lo = arc(0, F.L / 2 + 0.3), up = arc(0.4, F.L / 2 + 0.35)
      K.extrude(S, F, [[-0.3, 27.2], [F.L + 0.3, 27.2], ...lo], -1.4, 0.2); coping(S, F, lo, up, -1.4, 0.65)
      lathe(D, ...P2(F, F.L / 2, -0.4), detail ? [[1.15, 28.8], [1.1, 29.4], [0.8, 29.6], [1.2, 30.2], [0.75, 30.7], [0.2, 30.9], [0, 31.4]] : [[1.0, 28.9], [0.9, 30.2], [0, 31.1]], detail ? 8 : 5)
      if (detail) { for (const s of [0.1, F.L - 0.1]) lathe(D, ...P2(F, s, -0.4), [[0.2, 27.6], [0.45, 28.0], [0.35, 28.4], [0, 28.75]], 6); word(F, F.L / 2, g > 0 ? 'AR' : 'GR', 27.55, 1.0, 1.7, 0.09, 0.28) }
      K.prism(S, [[g * 12.9, 15], [g * 17.7, 15], [g * 17.7, 15.7], [g * 12.9, 15.7]], 20, 25.7, { top: null })
      const r = g > 0 ? { x0: 12.5, x1: 17.95, y0: 2.9, y1: 16.0 } : { x0: -17.95, x1: -12.5, y0: 2.9, y1: 16.0 }
      run(S, g > 0 ? [[17.75, 3], [17.75, 15.75], [12.9, 15.75]] : [[-12.9, 15.75], [-17.75, 15.75], [-17.75, 3]], cp(24.5, 25.2, 0.52), { ends: false }); const mm = loftR(R, { x0: r.x0 - (g < 0 ? 0.34 : 0), x1: r.x1 + (g > 0 ? 0.34 : 0), y0: r.y0, y1: r.y1 + 0.3 }, 25.15, 28.6, { w: g < 0 ? 2.4 : -0.9, e: g > 0 ? 2.4 : -0.9, s: 2.4, n: 2.4 }); loftR(R, { x0: mm[0][0], x1: mm[1][0], y0: mm[0][1], y1: mm[2][1] }, 28.6, 31.3, { w: g < 0 ? 3.3 : -2.2, e: g > 0 ? 3.3 : -2.2, s: 4.3, n: 4.3 })
      if (g > 0) K.box(D, 15.6, 16.7, 8.2, 9.3, 29, 32.2)
    }
    const at = (a: number, r = R0): XY => [c0[0] + r * Math.sin(a), c0[1] + r * Math.cos(a)]
    const ln: XY[] = turn.map((a: number) => at(a)) // east to west, the three window bays flat
    for (let i = 0; i < ln.length - 1; i++) { const F = face(ln[i], ln[i + 1]); if (turn[i] - turn[i + 1] < 0.4) rectW(S, F, 0, F.L, 0, 23.4) }
    for (const g of [-0.72, 0, 0.72]) {
      const F = face(at(g + w0), at(g - w0)), w = F.L, c = w / 2
      if (detail) { cross(F, c, 2.8, 13.4, 18.4, 4, [14.6, 15.8, 17.0, 18.2], 0.3); for (const s of [-0.7, 0.7]) cross(F, c + s, 1.05, 10.95, 12.4, 2, [], 0.3) ; cross(F, c, 1.6, 5.4, 8.0, 2, [7.1], 0.3) }
      const op: Open[] = [{ shape: archShape(c, 2.8, 13.4, 18.4, detail ? 8 : 4), depth: 0.3, back: W }, ...[-0.72, 0.72].map((s: number): Open => segm(c + s, 1.05, 10.95, 12.6, 0.35, 0.3)), segm(c, 1.6, 5.4, 8.1, 0.35, 0.3), ...(detail ? [segm(c, 1.4, 1.75, 3.2, 0.3, 0.3)] : [])]
      rectW(S, F, 0, w, 0, 23.4, op)
      if (detail) { band(F, c, 18.4, 1.4, 0.4, 0.14); for (const s of [-1, 1]) fbox(S, F, c + s * 1.6 - 0.2, c + s * 1.6 + 0.2, 10.4, 18.4, 0, 0.14, 'k'); K.extrude(S, F, [[c - 0.3, 19.6], [c + 0.3, 19.6], [c + 0.5, 20.9], [c - 0.5, 20.9]], 0, 0.3, { back: false }); sill(F, c, 1.6, 5.4); key(F, c, 8.15, 0.9); courses(F, 0.03, w - 0.03, 4.3, 9.13, 6, [[c, 1.15, 5.4, 8.0]]); courses(F, 0.03, w - 0.03, 1.45, 3.95, 3, [[c, 1.0, 1.75, 3.15]]) }
    }
    for (const g of [-0.36, 0.36, -0.98, 0.98]) { const m = at(g), t: XY = [-Math.cos(g), Math.sin(g)], h = Math.abs(g) > 0.5 ? 0.6 : 0.8, F = face([m[0] - t[0] * h, m[1] - t[1] * h], [m[0] + t[0] * h, m[1] + t[1] * h]); fbox(S, F, 0, 2 * h, 10.2, 21.6, -0.2, 0.32, 'k'); if (detail) { fbox(S, F, -0.1, 2 * h + 0.1, 20.7, 21.1, -0.2, 0.42, 'k'); fbox(S, F, 0.1, 2 * h - 0.1, 23.6, 24.5, -0.3, 0.12, 'kb') } }
    const full: XY[] = [[13.25, 15.8], [13.25, yb], [7.95, yb], ...ln.slice(1, -1), [-7.85, yb], [-13.35, yb], [-13.35, 15.8]]
    strings(full); run(S, full, cp(Z.cor, 23.4, 0.7, 0.3), { ends: false }); run(S, ln, detail ? [[-0.02, 23.3], [-0.02, 24.35], [0.12, 24.45], [0.12, 24.7], [-0.5, 24.7], [-0.5, 23.8]] : [[0.05, 23.3], [0.05, 24.7], [-0.5, 24.7], [-0.5, 23.8]], { ends: false }); cap(D, [...ln, [-7.8, 19.5], [7.9, 19.5]], 24.0)
  }
  mark('north centre')

  // ================= courts =================
  const WC: XY[] = [[-58.68, -5.92], [-58.68, 2.05], [-30.2, 2.05], [-29.6, 0.2], [-28.2, -1.0], [-26.4, -1.6], [-26.4, -6.7], [-28.2, -7.3], [-29.6, -8.6], [-30.2, -10.45], [-57.83, -10.45], [-57.83, -5.92]]
  const EC: XY[] = [[30.35, 2.05], [58.65, 2.05], [58.65, -5.55], [57.73, -5.55], [57.73, -10.4], [30.45, -10.4], [29.8, -8.7], [28.2, -7.3], [26.3, -6.5], [26.3, -1.5], [28.0, -0.9], [29.4, 0.2]]
  for (const [r, g] of [[WC, -1], [EC, 1]] as Array<[XY[], number]>) {
    r.forEach((a: XY, i: number) => {
      const b = r[(i + 1) % r.length], F = face(a, b), long = F.L > 20, north = long && F.o[1] < 0
      const flat18 = !long && Math.abs((a[0] + b[0]) / 2) < 31
      const over = (p: XY) => (Math.abs(p[0]) > 57 ? 23.36 + (Math.abs(p[0]) - 57.65) * 0.589 : 24.0) // under the slope of the end wing
      if (!long) { if (flat18) rectW(S, F, 0, F.L, 0, 18.5); else poly(S, [F.P(0, 0, 0), F.P(F.L, 0, 0), F.P(F.L, over(b), 0), F.P(0, over(a), 0)], F.N); return }
      const n = 7, cs = axes(F.L / 2, n, F.L / n)
      rectW(S, F, 0, F.L, 0, north ? 25.0 : 24.0, cs.flatMap((c: number) => north ? [detail ? fl({ shape: archShape(c, 1.7, 12.9, 15.0, 6), back: W }) : fl(sq(c, 1.7, 12.9, 15.6)), fl(sq(c, 0.9, 20.2, 21.6)), ...(detail ? [fl(sq(c, 1.5, 8.2, 10.4)), fl(sq(c, 1.5, 3.2, 5.6))] : [])] : [fl(sq(c, 1.5, ...II)), fl(sq(c, 1.5, ...I)), ...(detail ? [fl(sq(c, 1.5, ...GR))] : [])]))
      if (detail) for (const c of cs) { if (north) { for (const s of [-0.28, 0.28]) quad(S, F, c + s - 0.04, c + s + 0.04, 12.9, 15.5, 0.14); quad(S, F, c - 0.85, c + 0.85, 14.3, 14.4, 0.2) } else for (const [z0, z1] of [I, II]) quad(S, F, c - 0.05, c + 0.05, z0, z1, 0.14) }
      if (north) { run(S, [a, b], bp(16.9, 17.3, 0.3), { ends: false }); run(R, [a, b], [[0.5, 17.3], [0.5, 17.42], [-0.02, 17.95]], { ends: false }) }
      run(S, [a, b], north ? cp(24.4, 24.95, 0.35) : cp(23.2, 23.75, 0.4), { ends: false })
    })
    // the flat blocks at the inner end of the courts with their glazed lifts
    const poly18: XY[] = g < 0 ? [[-30.2, 2.6], [-30.2, 2.05], [-29.6, 0.2], [-28.2, -1.0], [-26.4, -1.6], [-26.4, -6.7], [-28.2, -7.3], [-29.6, -8.6], [-30.2, -10.45], [-30.2, -11], [-20.6, -11], [-20.6, 2.6]] : [[30.45, -11], [30.45, -10.4], [29.8, -8.7], [28.2, -7.3], [26.3, -6.5], [26.3, -1.5], [28.0, -0.9], [29.4, 0.2], [30.35, 2.05], [30.35, 2.6], [20.6, 2.6], [20.6, -11]]
    cap(D, poly18, 18.45)
    const sx = g * 20.6; { const F = g > 0 ? face([sx, -11], [sx, 3]) : face([sx, 3], [sx, -11]); rectW(S, F, 0, 14, 18, 23.8, axes(7, 4, 3).map((c: number) => fl(sq(c, 1.3, 20.2, 22.4)))); cap(D, g > 0 ? [[12, -11], [20.7, -11], [20.7, 3], [12, 3]] : [[-20.7, -11], [-12, -11], [-12, 3], [-20.7, 3]], 23.8); if (detail) run(D, g > 0 ? [[sx, -11], [sx, 3]] : [[sx, 3], [sx, -11]], [[0, 23.65], [0.12, 23.65], [0.12, 23.85], [-0.1, 23.85]]) }
    { const x0 = g > 0 ? 21.6 : -24.4, x1 = x0 + 2.8; K.box(W, x0, x1, -5.0, -2.2, 18.4, 24.2, 'b'); if (detail) { for (const x of [x0, x1]) for (const y of [-5.0, -2.2]) K.box(D, x - 0.09, x + 0.09, y - 0.09, y + 0.09, 18.4, 24.35); for (const z of [21.3, 24.2]) run(D, [[x0, -5], [x1, -5], [x1, -2.2], [x0, -2.2]], [[-0.05, z], [0.09, z], [0.09, z + 0.15], [-0.05, z + 0.15], [-0.05, z]], { closed: true }) } }
    for (const [y, o, h] of [[2.05, -1, 25.0], [-10.45, 1, 24.0]]) { const x0 = g * (o < 0 ? 12.5 : 20.6), x1 = g * 30.45, F = (g > 0) === (o < 0) ? face([x0, y], [x1, y]) : face([x1, y], [x0, y]); rectW(S, F, 0, F.L, 18.3, h); run(S, (g > 0) === (o < 0) ? [[x0, y], [x1, y]] : [[x1, y], [x0, y]], h > 24.5 ? cp(24.4, 24.95, 0.35) : cp(23.2, 23.75, 0.4), { ends: false }) }
    // the vaulted gable over the stair hall
    const F = g > 0 ? face([17.5, -9.0], [17.5, 1.7]) : face([-17.5, 1.7], [-17.5, -9.0]), L = F.L, m = detail ? 8 : 5, arc = (e: number): XY[] => Array.from({ length: m + 1 }, (_: unknown, i: number): XY => { const a = (Math.PI * i) / m; return [L / 2 + (L / 2 + e) * Math.cos(a), 24.0 + (4.6 + e) * Math.sin(a) ** 0.9] })
    K.fpoly(S, F, [[0, 23.5], [L, 23.5], ...arc(0)], 0); const p = arc(0), q = arc(0.35)
    coping(R, F, p, q, -8, 0.3)
    for (const s of [-2.3, 0, 2.3]) K.fpoly(W, F, archShape(L / 2 + s, 1.6, 24.2, s ? 25.9 : 26.7, 4), 0.07)
  }
  mark('courts')

  // ================= roofs =================
  for (const g of [-1, 1]) {
    const X0 = g > 0 ? 11 : -60, X1 = g > 0 ? 60 : -11
    roofQ(R, [[X0, YS - 0.61, 23.36], [X1, YS - 0.61, 23.36], [X1, -16.7, 27.7], [X0, -16.7, 27.7]]); roofQ(R, [[X0, -10.0, 23.75], [X0, -16.7, 27.7], [X1, -16.7, 27.7], [X1, -10.0, 23.75]]); rectW(S, face([X1, -10.04], [X0, -10.04]), 0, 49, 23.3, 23.77) // river wing
    roofQ(R, [[X0, 14.6, 24.95], [X0, 8.5, 28.4], [X1, 8.5, 28.4], [X1, 14.6, 24.95]]); roofQ(D, [[X0, 1.7, 24.95], [X1, 1.7, 24.95], [X1, 4.7, 26.6], [X0, 4.7, 26.6]]); roofQ(R, [[X0, 4.7, 26.6], [X1, 4.7, 26.6], [X1, 8.5, 28.4], [X0, 8.5, 28.4]]) // street wing
    const x = g > 0 ? 67.7 : -67.9, xo = g > 0 ? EX + 0.61 : WX - 0.61, xi = g > 0 ? 57.6 : -57.7, y0 = -13, y1 = g > 0 ? 22.5 : 30 // end wing
    roofQ(R, [[xo, y0, 23.36], [xo, y1, 23.36], [x, y1, 29.3], [x, y0, 29.3]]); roofQ(R, [[xi, y0, 23.35], [xi, y1, 23.35], [x, y1, 29.3], [x, y0, 29.3]])
    poly(S, (g > 0 ? [[57.62, -5.55], [58.68, -5.55], [58.68, 2.08], [57.62, 2.08]] : [[-58.7, -5.92], [-57.72, -5.92], [-57.72, 2.08], [-58.7, 2.08]]).map(([x, y]: number[]): V3 => [x, y, 23.34]), [0, 0, -1]) // soffit over the recess
    const vent = (vx: number, vy: number, z: number) => { tier(C, [vx, vy], [[0.75, z - 1.4], [0.6, z + 1.1]], false); tier(D, [vx, vy], detail ? [[0.58, z + 1.03], [0.75, z + 1.05], [0.75, z + 1.25], [0.5, z + 1.3], [0.5, z + 1.9], [0.8, z + 1.95], [0.7, z + 2.15], [0.3, z + 2.4]] : [[0.6, z + 1.1], [0.3, z + 2.4]]) }
    for (const y of g > 0 ? [-7.6, 2.4, 12.3] : [-6.4, 2.0, 14.7, 22.9]) vent(x + g * 1.2, y, 29.2)
    if (detail) for (const y of g > 0 ? [-2.6, 12.3] : [-3.2, 20.0]) { // eyebrow dormers
      const F = g > 0 ? face([75.3, y - 1.6], [75.3, y + 1.6]) : face([-75.5, y + 1.6], [-75.5, y - 1.6]); K.extrude(R, F, [[0, 24.7], [3.2, 24.7], [2.6, 25.1], [2.1, 25.6], [1.6, 25.75], [1.1, 25.6], [0.6, 25.1]], -1.9, 0.1, { back: false }); K.fpoly(W, F, archShape(1.6, 1.0, 24.95, 25.15, 4), 0.17)
    }
  }
  { // the great roof in two pitches
    const e = 12.95, a = loftR(R, { x0: -e, x1: e, y0: -26.95, y1: 20.1 }, 27.0, 33.1, { w: 4.75, e: 4.75, s: 3.7, n: 3.7 }), o = detail ? 0.3 : 0, u = { x0: a[0][0] - o, x1: a[1][0] + o, y0: a[0][1] - o, y1: a[2][1] + o }
    if (detail) run(R, flat(u), [[-0.35, 32.95], [0, 33.0], [0, 33.25]], { closed: true })
    loftR(R, u, detail ? 33.25 : 33.1, 40.3, { w: -u.x0 - 0.001, e: u.x1 - 0.001, s: -15.6 - u.y0, n: u.y1 - 7.0 })
    const w: XY[] = flat({ x0: -e + 0.1, x1: e - 0.1, y0: -26.6, y1: 20.0 }); for (const i of [0, 1, 2, 3]) { const F = face(w[i], w[(i + 1) % 4]); rectW(S, F, 0, F.L, 22, 27.1) }
    run(S, [w[1], w[2], w[3], w[0]], [[-0.02, 26.3], [0.35, 26.7], [0.35, 27.0], [0, 27.05]])
    if (detail) for (const [A, B, n] of [[[e, -20], [e, 16], 3], [[-e, 16], [-e, -20], 3], [[10, 20.1], [-10, 20.1], 3]] as Array<[XY, XY, number]>) { const F = face(A, B); for (const c of axes(F.L / 2, n, F.L < 25 ? 6.5 : 4.5)) { const d = F.L < 25 ? -1.6 : -2.05; K.extrude(R, F, ([[-1.7, 29.4], [1.7, 29.4], [1.1, 29.8], [0.6, 30.3], [0, 30.45], [-0.6, 30.3], [-1.1, 29.8]] as XY[]).map(([s, z]: XY): XY => [c + s, z]), d - 1.8, d, { back: false }); K.fpoly(W, F, archShape(c, 0.95, 29.6, 29.85, 4), d + 0.07) } }
  }
  mark('roofs')

  // ================= tower =================
  {
    const T: XY = [0, -4], rot = [[1, 0], [0, 1], [-1, 0], [0, -1]]
    /** A square of half width h with rounded corners, counterclockwise. */
    const sqr = (h: number, r: number): XY[] => { const m = detail ? 3 : 1; return rot.flatMap(([cx, sx]: number[]) => Array.from({ length: m + 1 }, (_: unknown, i: number): XY => { const a = (Math.PI / 2) * (i / m), x = h - r + r * Math.cos(a), y = h - r + r * Math.sin(a); return [T[0] + x * cx - y * sx, T[1] + x * sx + y * cx] })) }
    const body = (pr: XY[], r: number) => { for (let k = 0; k < pr.length - 1; k++) { const A = sqr(pr[k][0], r), B = sqr(pr[k + 1][0], r), l = Math.hypot(pr[k + 1][0] - pr[k][0], pr[k + 1][1] - pr[k][1]); A.forEach((p: XY, i: number) => { const j = (i + 1) % A.length, F = face(p, A[j]), no = (pr[k + 1][1] - pr[k][1]) / l, nz = (pr[k][0] - pr[k + 1][0]) / l; poly(D, [[...p, pr[k][1]], [...A[j], pr[k][1]], [...B[j], pr[k + 1][1]], [...B[i], pr[k + 1][1]]] as V3[], [F.o[0] * no, F.o[1] * no, nz]) }) } }
    body(detail ? [[7.15, 34], [7.15, 38.2], [6.85, 39.6], [6.72, 41.0], [6.72, 42.3], [6.95, 42.45], [6.95, 42.95], [6.72, 43.1], [6.72, 45.2], [6.95, 45.4], [7.05, 45.8]] : [[7.15, 34], [7.15, 38.2], [6.75, 41.0], [6.75, 45.2], [7.05, 45.8]], 1.3)
    poly(D, [[-7.05, -11.05, 45.8], [7.05, -11.05, 45.8], [7.05, 3.05, 45.8], [-7.05, 3.05, 45.8]], [0, 0, -1]) // the square dome over the rounded corners
    tier(D, T, [[7.05, 45.8], [5.6, 46.75], [3.9, 48.35], [2.9, 49.5], [2.45, 50.0]], false)
    for (const [cx, sx] of rot) {
      const p = (s: number): XY => [T[0] + 7.15 * cx - s * sx, T[1] + 7.15 * sx + s * cx], H = face(p(-3.95), p(3.95)), c = 3.95, m = detail ? 12 : 4
      const hz = (u: number) => 45.55 + 2.0 * (Math.abs(u) > 0.92 ? 0 : Math.cos((u / 0.92) * Math.PI * 0.5) ** 0.8), us = Array.from({ length: m + 1 }, (_: unknown, i: number) => 1 - (2 * i) / m), lo = us.map((u: number): XY => [c + u * 3.95, hz(u)]), l2 = us.map((u: number): XY => [c + u * 4.3, hz(u)]), up = us.map((u: number): XY => [c + u * 4.35, hz(u) + 0.38])
      const lights = [[-2.75, -1.6], [-1.2, 1.2], [1.6, 2.75]].map(([s0, s1]: number[]): XY[] => light(c, 44.05, 2.78, c + s0, c + s1, 43.05))
      K.wall(D, H, [[0, 34], [7.9, 34], ...lo], lights.map((s: XY[]): Open => ({ shape: s, depth: 0.35, back: W })))
      K.fbox(D, H, 0, 7.9, 34, 45.6, -1.2, 0, 'fkbt')
      coping(D, H, l2, up, -5.2, 0.42)
      K.fbox(D, H, -0.12, 8.02, 42.45, 42.95, -1.2, 0.22, 'k')
      if (detail) { for (const [s0, s1, n] of [[-2.75, -1.6, 2], [-1.2, 1.2, 4], [1.6, 2.75, 2]]) { for (let i = 1; i < n; i++) { const s = c + s0 + ((s1 - s0) * i) / n; quad(S, H, s - 0.045, s + 0.045, 43.05, circ(c, 44.05, 2.74, s), -0.28) } for (const z of [43.7, 44.45, 45.2, 45.95]) { const h = Math.sqrt(Math.max(0, 2.72 ** 2 - Math.max(0, z - 44.05) ** 2)), a = Math.max(c + s0, c - h), b = Math.min(c + s1, c + h); if (b - a > 0.15) quad(S, H, a, b, z - 0.045, z + 0.045, -0.22) } } K.extrude(D, H, [[c - 0.22, 46.85], [c + 0.22, 46.85], [c + 0.32, 47.6], [c - 0.32, 47.6]], 0, 0.3, { back: false }); band(H, c, 44.05, 2.85, 0.3, 0.12, D); for (const s of [0.35, 7.55]) fbox(D, H, s - 0.3, s + 0.3, 43.0, 45.3, 0, 0.14, 'kb') }
    }
    // lantern
    tier(D, T, detail ? [[2.6, 49.75], [2.6, 50.0], [2.4, 50.1], [2.4, 50.7], [2.3, 50.75], [2.25, 52.5], [2.45, 52.6], [2.45, 52.85], [2.2, 52.95], [2.0, 54.1], [2.05, 54.2], [1.3, 55.1], [0.95, 55.75], [1.1, 55.85], [1.1, 55.95]] : [[2.6, 49.75], [2.3, 50.7], [2.25, 52.5], [2.45, 52.8], [2.05, 53.0], [2.0, 54.1], [0.95, 55.8]])
    for (const [cx, sx] of rot) { const p: XY = [T[0] + 1.75 * cx - 1.75 * sx, T[1] + 1.75 * sx + 1.75 * cx]
      tier(D, p, detail ? [[0.52, 52.7], [0.48, 54.6], [0.58, 54.7], [0.58, 54.85]] : [[0.54, 52.7], [0.54, 55.55]]); if (detail) { for (const [a, b] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) K.box(D, p[0] + a * 0.36 - 0.1, p[0] + a * 0.36 + 0.1, p[1] + b * 0.36 - 0.1, p[1] + b * 0.36 + 0.1, 54.8, 55.35) } if (detail) lathe(D, p[0], p[1], [[0.55, 55.3], [0.55, 55.45], [0.4, 55.65]], 8, { bottom: true })
      lathe(G, p[0], p[1], detail ? [[0.42, 55.62], [0.32, 55.85], [0.08, 55.95], [0.14, 56.2], [0, 56.6]] : [[0.42, 55.55], [0, 56.5]], detail ? 7 : 4)
      if (detail) { const H = face([T[0] + 2.28 * cx + 1 * sx, T[1] + 2.28 * sx - 1 * cx], [T[0] + 2.28 * cx - 1 * sx, T[1] + 2.28 * sx + 1 * cx]), o = (a: number, b: number): XY[] => Array.from({ length: 10 }, (_: unknown, i: number): XY => [1 + a * Math.cos((Math.PI * i) / 5), 51.75 + b * Math.sin((Math.PI * i) / 5)]); K.extrude(D, H, o(0.65, 0.5), -0.05, 0.16, { back: false }); K.fpoly(W, H, o(0.45, 0.32), 0.23) } }
    lathe(D, T[0], T[1], detail ? [[1.0, 55.8], [1.36, 56.2], [1.45, 56.65], [1.32, 57.2], [1.05, 57.9], [0.82, 58.6], [0.66, 59.35], [0.74, 59.45], [0.74, 59.6], [0.55, 59.65], [0.55, 60.9], [0.74, 61.0], [0.74, 61.15]] : [[1.0, 55.8], [1.45, 56.6], [1.05, 57.9], [0.62, 59.4], [0.58, 61.1]], detail ? 12 : 6)
    for (let k = 0; k < 4; k++) { // gilt straps down the bulb
      const g = (k * Math.PI) / 2, F = face([T[0] + Math.cos(g) * 0 + Math.sin(g) * 0.5, T[1] + Math.sin(g) * 0 - Math.cos(g) * 0.5], [T[0] - Math.sin(g) * 0.5, T[1] + Math.cos(g) * 0.5]), pr: number[][] = detail ? [[1.39, 57.05, 0.12], [1.27, 57.4, 0.33], [1.09, 57.95, 0.3], [0.88, 58.6, 0.24], [0.74, 59.3, 0.22]] : [[1.3, 57.0, 0.25], [1.0, 57.9, 0.4], [0.6, 59.3, 0.28]]
      for (let i = 0; i < pr.length - 1; i++) { const [r0, z0, w0] = pr[i], [r1, z1, w1] = pr[i + 1]; poly(G, [F.P(0.5 - w0, z0, r0 + 0.04), F.P(0.5 + w0, z0, r0 + 0.04), F.P(0.5 + w1, z1, r1 + 0.04), F.P(0.5 - w1, z1, r1 + 0.04)], [F.o[0], F.o[1], 0.4]); if (detail) for (const g of [-1, 1]) poly(G, [F.P(0.5 + g * w0, z0, r0 + 0.04), F.P(0.5 + g * w1, z1, r1 + 0.04), F.P(0.5 + g * w1, z1, r1 - 0.12), F.P(0.5 + g * w0, z0, r0 - 0.12)], [g * F.t[0], g * F.t[1], 0]) }
      if (detail) { lump(G, ...F.P(0.5, 56.85, 1.45), 0.13, 0.08, 0.2, g, 5); fbox(G, F, 0.28, 0.72, 59.8, 60.7, 0.5, 0.68, 'k'); lump(G, ...F.P(0.5, 60.35, 0.7), 0.14, 0.32, 0.14, g, 6) }
    }
    if (detail) { lathe(G, T[0], T[1], [[0.6, 59.62], [0.68, 59.7], [0.6, 59.8]], 12, { top: false }); lathe(G, T[0], T[1], [[0.8, 61.1], [0.92, 61.2], [0.92, 61.35], [0.72, 61.4], [0.72, 61.75], [0.84, 61.85]], 12, { bottom: true })
      for (let k = 0; k < 8; k++) { const g = (k * Math.PI) / 4, q: V3[] = [[0.76, 61.8], [1.0, 62.3], [0.92, 62.75], [0.55, 63.0], [0.1, 62.95]].map(([r, z]: number[]): V3 => [T[0] + r * Math.cos(g), T[1] + r * Math.sin(g), z]); for (let i = 0; i < 4; i++) limb(G, q[i], q[i + 1], 0.09, 0.08, 4); lump(G, T[0] + 0.86 * Math.cos(g + 0.39), T[1] + 0.86 * Math.sin(g + 0.39), 62.0, 0.12, 0.12, 0.2, 0, 5) }
      lathe(G, T[0], T[1], [[0.12, 62.85], [0.12, 63.1], [0.26, 63.3], [0.26, 63.5], [0.07, 63.65], [0.07, 64.3]], 7); K.box(G, T[0] - 0.24, T[0] + 0.24, T[1] - 0.06, T[1] + 0.06, 63.95, 64.08) }
    else { lathe(G, T[0], T[1], [[0.75, 61.0], [0.75, 61.7], [1.05, 62.4], [0.8, 62.95], [0.2, 63.05]], 7, { bottom: true }); lathe(G, T[0], T[1], [[0.16, 62.9], [0.26, 63.4], [0, 64.3]], 4) }
  }
  mark('tower')
  return { S, D, R, C, W, G }
}

if (import.meta.main) for (const detail of [false, true]) {
  const m = buildStaatskanzlei(detail, process.argv.includes('-v'))
  writeModel(`models/dresden-staatskanzlei${detail ? '.detail' : ''}.glb`, 'dresden-staatskanzlei', [
    { part: m.S, material: finish('sandstone', 0x9c8c74) },
    { part: m.D, material: finish('sandstone-black', 0x57504a) },
    { part: m.R, material: finish('tiles', 0xbd6a4c) },
    { part: m.C, material: finish('patina', 0x9cbaa6) },
    { part: m.W, material: { ...PALETTE.window, name: 'glass' } },
    { part: m.G, material: finish('gold', 0xd9ae4a) },
  ])
}
