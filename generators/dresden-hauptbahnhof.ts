import { Part, type V3 } from './mesh'
import { finish, windowVariant } from './palette'
import { archShape, discShape, face, makeKit, offsetLine, orient, poly, rect, rectShape, triangulate, writeModel, type Face, type XY } from './dresden-semperoper'
import { softKit } from './dresden-kunstakademie'

/**
 * Dresden Hauptbahnhof (Giese & Weidner with Arwed Rossbach, 1892-1898; membrane roof by Foster + Partners, 2006).
 *
 * Frame: x along the tracks towards the main front (bearing 27.4), y towards Wiener Platz, origin 13.73168, 51.04048;
 * heights are DOM1 metres above 113.5 m, street level lies at 0.3 to 1.1.
 *
 * Measured: plan from OpenStreetMap way/22764481 and its parts (ODbL); roof sections, dome, towers and the reception
 * building's roofs from Saxony's DOM1/DGM1, the places of the arches, slits and skylights from its orthophoto (GeoSN,
 * dl-de/by-2-0); the fronts from licensed Commons photos: Gerd Eichmann, Fred Romero, Albrecht Voss, Bybbisch94,
 * Tjbobersen, Einspender, Kalispera Dell, Robert von Oliva, Maksym Kozlenko and others listed in the catalog.
 * Estimated: platforms and tracks, the arcade between the halls, the west front of the reception building (it hides in
 * the middle hall), the steel arches' section, the order of shop doors and windows in the two long walls.
 * Left out: trains, overhead wires, signs and advertisements, the DB and S signs, flags, kiosks.
 * Night: the halls, the great arch and the shops glow, the arched windows of the wings stay dark, the clocks are lit.
 */
const PI = Math.PI
/** Track level of the raised halls, their platforms, the street, head of the long walls. */
const DK = 5.6, GR = 0.75, HD = 16.2
/** The halls: outer wall and valley lines in y, west ends, east ends of the outer halls and of the middle one. */
const N1 = 51, N0 = 18.5, S0 = -41.8, S1 = -72.6, XW = -130.5, XE = 111.8, XM = 45.9
/** Arches along the halls (from the glazed slits in the orthophoto). */
const AR = [XW, -120, -110, -100, -90, -80, -70, -60, -50, -40, -30, -20, -10, 0, 10, 20, 25, 39, 44, 52.5, 61, 70, 78, 87, 92, 106, XE]
const NC = 34.7, SC = -57.2, MC = -11.7
/** Half profiles [distance from the crown line, height] between the arches: outer halls, middle hall. */
const PO: XY[] = [[0, 23.3], [4.3, 22.7], [7.3, 21.3], [9.3, 20.1], [11.3, 18.6], [13.3, 16.8], [14.7, 15.4]]
const PM: XY[] = [[0, 31.8], [5.7, 31.2], [9.7, 30.2], [13.7, 28.7], [16.7, 27.2], [19.7, 25.5], [22.7, 23.6], [25.7, 21.2], [28, 18.6], [29.7, 15.5]]
/** The membrane over everything west of the reception building, south to north. */
const PW: XY[] = [[-71.9, 15.4], [-70.4, 17.6], [-68.5, 19.6], [-66, 21.3], [-63, 22.6], [-60, 23.2], [-57, 23.4], [-53, 23], [-49, 22], [-45, 21.1], [-42, 21.1], [-39, 21.9], [-36, 23.4], [-32, 25.9], [-28, 28], [-23, 30.1], [-17.5, 31.4], [-11.7, 31.8], [-6, 31.2], [-1, 29.8], [4, 27.7], [8, 25.5], [12, 23.1], [15, 21.7], [18.5, 21], [22, 21.3], [26, 22.3], [30, 23.2], [34, 23.4], [38, 23], [42, 21.4], [45, 19.4], [47.5, 16.9], [49.4, 15.4]]

export function buildHauptbahnhof(detail: boolean) {
  const M = new Part(), S = new Part(), W = new Part(), D = new Part(), G = new Part(), L = new Part()
  const K = { ...makeKit(detail), ...softKit(detail, { D: W, R: D, W: L }) }
  const { fpoly, wall, cap, lathe, fbox, run, strip } = K
  const tri = (p: Part, a: V3, b: V3, c: V3, na: V3, nb: V3, nc: V3) => p.tri(a, b, c, undefined, undefined, undefined, [na, nb, nc])
  const unit = (v: V3): V3 => { const l = Math.hypot(v[0], v[1], v[2]) || 1; return [v[0] / l, v[1] / l, v[2] / l] }
  const half = (p: XY[], c: number): XY[] => [...[...p].reverse().map(([d, z]: XY): XY => [c - d, z]), ...p.slice(1).map(([d, z]: XY): XY => [c + d, z])]
  const lerpZ = (p: XY[], y: number) => { for (let i = 0; i < p.length - 1; i++) if (y <= p[i + 1][0]) { const t = (y - p[i][0]) / (p[i + 1][0] - p[i][0]); return p[i][1] + t * (p[i + 1][1] - p[i][1]) } return p[p.length - 1][1] }
  const thin = (p: XY[], n: number) => detail ? p : p.filter((_: XY, i: number) => i % n === 0 || i === p.length - 1)
  const box = (p: Part, x0: number, x1: number, y0: number, y1: number, z0: number, z1: number, o: { b?: boolean; t?: boolean } = {}) => {
    const r = rect(x0, x1, y0, y1); r.forEach((a: XY, i: number) => { const F = face(a, r[(i + 1) % 4]); fpoly(p, F, [[0, z0], [F.L, z0], [F.L, z1], [0, z1]]) })
    if (o.t !== false) cap(p, r, z1); if (o.b) cap(p, r, z0, false)
  }

  // ================= the membrane =================
  /** How far the arch lifts the membrane: a metre on the free flanks, little in the valleys and at the walls. */
  const lift = (y: number, wide: boolean) => { const e = (c: number, h: number) => Math.max(0, 1 - ((y - c) / h) ** 4); return Math.max(0.25, e(NC, 12), e(SC, 12), wide ? e(MC, 24) : 0) }
  function membrane(p0: XY[], xs: number[], wide: boolean) {
    const p = p0, m = p.length
    for (let k = 0; k < xs.length - 1; k++) {
      const x0 = xs[k], x1 = xs[k + 1], big = x1 - x0 > 12, f = detail ? [0, 0.18, 0.5, 0.82, 1] : [0, 0.5, 1]
      const u = (t: number) => (1 - Math.abs(2 * t - 1)) , z = (i: number, t: number) => p[i][1] + lift(p[i][0], wide) * (1 - (detail ? Math.sqrt(u(t)) : u(t))) - (big && lift(p[i][0], wide) > 0.6 ? 0.8 * u(t) : 0)
      const P = (i: number, t: number): V3 => [x0 + (x1 - x0) * t, p[i][0], z(i, t)]
      const N = (i: number, t: number): V3 => { const a = Math.max(0, i - 1), b = Math.min(m - 1, i + 1), dy = (z(b, t) - z(a, t)) / (p[b][0] - p[a][0]), l = Math.max(0, t - 0.1), r = Math.min(1, t + 0.1), dx = (z(i, r) - z(i, l)) / ((r - l) * (x1 - x0)); return unit([-dx, -dy, 1]) }
      for (let j = 0; j < f.length - 1; j++) strip(M, p.map((_: XY, i: number) => P(i, f[j])), p.map((_: XY, i: number) => P(i, f[j + 1])), p.map((_: XY, i: number) => N(i, f[j])), p.map((_: XY, i: number) => N(i, f[j + 1])))
    }
  }
  const west = AR.filter((x: number) => x < XM - 3).slice(0, -1).concat(XM), east = AR.filter((x: number) => x > 40)
  const pw = detail ? PW : PW.filter((_: XY, i: number) => ![2, 4, 7, 9, 12, 14, 15, 19, 21, 23, 25, 28, 30].includes(i)), po = thin(PO, 2)
  membrane(pw, west, true)
  for (const c of [NC, SC]) membrane(half(po, c), [XM, ...east.slice(1)], false)
  /** A glazed slit along an arch, y0..y1, w wide, lying on the membrane. */
  function slit(p: XY[], x: number, y0: number, y1: number, w: number, wide: boolean) {
    const kn = p.map(([y]: XY) => y).filter((y: number) => y > y0 + 1 && y < y1 - 1), nu = detail ? 10 : w > 5 ? 4 : kn.length > 0 ? 0 : 2
    const un = Array.from({ length: Math.max(0, nu - 1) }, (_: unknown, i: number) => y0 + ((y1 - y0) * (i + 1)) / nu).filter((y: number) => kn.every((k: number) => Math.abs(k - y) > (detail ? 0.35 : w > 5 ? 0.4 : 1.2))), ys = [y0, ...kn, ...un, y1].sort((u: number, v: number) => u - v), a: V3[] = [], b: V3[] = [], q: V3[] = []
    for (const y of ys) { const h = w * 0.5 * Math.sin((PI * (y - y0)) / (y1 - y0)) + 0.02, z = lerpZ(p, y) + lift(y, wide) + 0.17; a.push([x - h, y, z]); b.push([x + h, y, z]); const s = (lerpZ(p, y + 1) - lerpZ(p, y - 1)) / 2; q.push(unit([0, -s, 1])) }
    strip(D, a, b, q, q)
  }
  for (const x of AR.slice(1, -1)) {
    const w = x < XM - 3, p = w ? pw : half(po, NC), q = w ? pw : half(po, SC)
    slit(p, x, 28, 43, 1.7, w); slit(q, x, -62, -49, 1.5, w)
    if (w) slit(pw, x, x < -25 ? -11 : -26, 8.3, 2, true)
  }
  for (const [x, w] of [[-20, 4], [0, 4], [22.5, 9], [39, 4]]) for (const [a, b] of [[13, 20], [-47, -40]]) slit(pw, x, a, b, w, true)

  // ================= the open ends: lattice glazing under a pale arch =================
  /** The end of one hall at x, seen from `dir`; the glazing hangs from the arch down to zb. */
  function screen(x: number, dir: 1 | -1, p0: XY[], c: number, zb: number) {
    const p = thin(p0, 2), y0 = p[p.length - 1][0], arc = half(p, c).map(([y, z]: XY): XY => [y, z + lift(y, true) - 0.12]), F = dir > 0 ? face([x, c - y0], [x, c + y0]) : face([x, c + y0], [x, c - y0]), s = (y: number) => (dir > 0 ? y - (c - y0) : c + y0 - y)
    const top = arc.map(([y, z]: XY): XY => [s(y), z]).sort((a: XY, b: XY) => a[0] - b[0]), t = 1.15
    const mid = (k: number): XY => { const a = top[Math.max(0, k - 1)], b = top[Math.min(top.length - 1, k + 1)], l = Math.hypot(b[0] - a[0], b[1] - a[1]); return [top[k][0] + ((b[1] - a[1]) / l) * t, top[k][1] - ((b[0] - a[0]) / l) * t] }
    const inn = top.map((_: XY, k: number) => mid(k))
    for (let k = 0; k < top.length - 1; k++) { // the pale rim: front and its soffit
      fpoly(M, F, [inn[k], inn[k + 1], top[k + 1], top[k]], 0.2)
      if (detail) poly(M, [F.P(...inn[k], 0.2), F.P(...inn[k + 1], 0.2), F.P(...inn[k + 1], -0.5), F.P(...inn[k], -0.5)], [0, 0, -1])
    }
    // legs down to the deck
    const zl = c === MC ? (dir > 0 ? 15.9 : GR) : DK
    if (c !== MC || dir < 0) for (const k of [0, top.length - 1]) { const g = k ? -1 : 1, a = top[k]; fbox(M, F, Math.min(a[0], a[0] + g * 1.1), Math.max(a[0], a[0] + g * 1.1), zl - 0.7, a[1] + 0.2, -0.5, 0.2, 'b') }
    const zAt = (q: number) => lerpZ(inn, q)
    const lo = inn.filter((q: XY) => q[1] > zb), sL = (() => { for (let q = 0; q < F.L; q += 0.05) if (zAt(q) > zb && q > inn[0][0]) return q; return 0 })(), sR = F.L - sL
    fpoly(G, F, [[sL, zb], [sR, zb], ...[...lo].reverse()], 0)
    fbox(D, F, sL - 0.4, sR + 0.4, zb - 0.45, zb + 0.35, -0.3, 0.25)
    // the diamond lattice, clipped to the glazing
    const step = detail ? 1.9 : 8, bw = detail ? 0.15 : 0.34, inside = (q: number, z: number) => q > sL && q < sR && z > zb + 0.3 && z < zAt(q)
    for (const g of [1, -1]) for (let o = -40; o < F.L + 40; o += step) {
      let a: XY | null = null, b: XY | null = null
      for (let z = zb + 0.3; z < 33; z += 0.25) { const q = o + g * (z - zb) * 0.9; if (inside(q, z)) { a ??= [q, z]; b = [q, z] } }
      if (!a || !b || b[1] - a[1] < 1) continue
      fpoly(D, F, [[a[0] - bw * 0.7, a[1]], [a[0] + bw * 0.7, a[1]], [b[0] + bw * 0.7, b[1]], [b[0] - bw * 0.7, b[1]]], g > 0 ? 0.06 : 0.1)
    }
    // posts carrying the beam
    const n = c === MC ? 6 : 3
    if (detail) for (let i = 1; i < n; i++) { const q = sL + ((sR - sL) * i) / n; fbox(D, F, q - 0.2, q + 0.2, zl - 0.7, zb - 0.45, -0.2, 0.2, 'tb') }
  }
  screen(XW, -1, PO, NC, 12.2); screen(XW, -1, PO, SC, 12.2); screen(XW, -1, PM, MC, 12.6)
  screen(XE, 1, PO, NC, 12.2); screen(XE, 1, PO, SC, 12.2); screen(XM, 1, PM, MC, 17.2)
  for (const x of [XW, XM]) { // the membrane coming down between the arches at the west end and above the reception building
    const w = x < 0, F = w ? face([x, N1], [x, S1]) : face([x, S1], [x, N1]), s = (y: number) => (w ? N1 - y : y - S1)
    const at = (p: XY[], y: number, c: number) => (Math.abs(y - c) <= p[p.length - 1][0] ? lerpZ(p, Math.abs(y - c)) + lift(y, true) - 0.12 : 15.4)
    for (const [ya, yb] of w ? [[-71.9, 49.4]] : [[MC + 6, NC - 1], [SC + 1, MC - 6]]) {
      const kn = [...pw.map(([y]: XY) => y), ...half(thin(PO, 2), NC).map(([y]: XY) => y), ...half(thin(PO, 2), SC).map(([y]: XY) => y), ...half(thin(PM, 2), MC).map(([y]: XY) => y)].filter((y: number) => y > ya + 0.3 && y < yb - 0.3).sort((a: number, b: number) => a - b), ys = [ya, ...kn.filter((y: number, i: number) => i === 0 || y - kn[i - 1] > (detail ? 0.2 : 0.9)), yb], n = ys.length - 1, lo = (y: number) => Math.max(at(thin(PM, 2), y, MC), at(thin(PO, 2), y, NC), at(thin(PO, 2), y, SC)) - 0.5, hi = (y: number) => Math.max(lo(y) + 0.02, lerpZ(pw, y) + lift(y, true))
      for (let i = 0; i < n; i++) { const [a, b] = [ys[i], ys[i + 1]]; fpoly(M, F, orient([[s(b), lo(b)], [s(a), lo(a)], [s(a), hi(a)], [s(b), hi(b)]], true), 0.08) }
    }
  }
  // ================= steel arches inside =================
  const ins = detail ? AR.slice(1, -1) : AR.slice(1, -1).filter((_: number, i: number) => i % 5 === 2)
  for (const x of ins) for (const [c, p0] of [[NC, PO], [SC, PO], [MC, PM]] as Array<[number, XY[]]>) {
    if (c === MC && x > XM - 1) continue
    const p = half(p0.filter((_: XY, i: number) => i % 2 === 0 || i === p0.length - 1), c), a = p.map(([y, z]: XY): V3 => [x, c + (y - c) * 0.985, z - 0.5]), b = p.map(([y, z]: XY): V3 => [x, c + (y - c) * 0.94, z - (c === MC ? 2.2 : 1.7)]), nn = p.map((): V3 => [1, 0, 0])
    if (c === MC) { const f = (y: number, k: number): V3 => [x, c + (y - c) * k, DK + 1]; a.unshift(f(p[0][0], 0.995)); b.unshift(f(p[0][0], 0.965)); a.push(f(p[p.length - 1][0], 0.995)); b.push(f(p[p.length - 1][0], 0.965)); nn.push([1, 0, 0], [1, 0, 0]) }
    strip(D, a, b, nn, nn)
    if (c === MC) continue
    for (const g of [1, -1]) { const y = c + g * 14.1; if ((c === NC && g > 0) || (c === SC && g < 0)) continue; box(D, x - 0.3, x + 0.3, y - 0.35, y + 0.35, DK - 0.1, 15.6, { t: false }) }

  }

  if (detail) for (const [c, p0, xe] of [[NC, PO, XE], [SC, PO, XE], [MC, PM, XM]] as Array<[number, XY[], number]>) for (const g of [-1, 1]) for (const k of c === MC ? [1, 3, 5, 7] : [1, 3, 5]) { // purlins
    const y = c + g * p0[k][0] * 0.96, z = p0[k][1] - 1.1; box(D, XW + 0.6, xe - 0.6, y - 0.09, y + 0.09, z - 0.14, z + 0.14, { b: true })
  }
  // lattice stanchions leaning out of the valleys into the middle hall
  if (detail) for (const x of AR.slice(1, -1)) if (x < XM - 1) for (const [y, g] of [[N0 - 0.9, -1], [S0 + 0.9, 1]]) for (const o of [0, 1.5]) K.limb(D, [x, y, DK], [x, y + g * (o + 1.2), o ? 18.4 : 20], 0.22, 0.14, 4)

  // ================= decks, platforms =================
  const DX = 121.7
  for (const [a, b] of [[N0, N1], [S1, S0]]) {
    cap(W, rect(XW, DX, a, b), DK)
    const F = face([DX, a], [DX, b]); fpoly(S, F, [[0, 0], [F.L, 0], [F.L, DK], [0, DK]])
    const E = face([XW, b], [XW, a]); fpoly(S, E, [[0, 0], [E.L, 0], [E.L, DK], [0, DK]])
    const c = (a + b) / 2
    for (const y of [c - 8.5, c + 8.5]) box(S, XW + 0.3, DX - 0.3, y - 3.1, y + 3.1, DK, DK + 0.75)
    for (const y of [c - 13.4, c - 3.6, c, c + 3.6, c + 13.4]) for (const g of detail ? [-0.72, 0.72] : []) cap(D, rect(XW + 0.3, DX - 0.3, y + g - 0.07, y + g + 0.07), DK + 0.08)
  }
  for (const y of [-31, -19.5, -8, 3.5]) box(S, -117, 24, y - 2.9, y + 2.9, 0.2, 1.75)
  box(S, 24, XM, S0, N0, 0.2, 1.7); cap(W, rect(-109, 24, S0, N0), 1.25)
  // the walls between the low middle hall and the raised side halls, arcaded
  for (const F of [face([XW, N0], [XM, N0]), face([XM, S0], [XW, S0])]) {
    const op = Array.from({ length: detail ? 35 : 13 }, (_: unknown, i: number) => { const w = F.L / (detail ? 35 : 13); return detail ? archShape((i + 0.5) * w, w * 0.62, 1.75, 3.4, 6) : rectShape((i + 0.5) * w, w * 0.62, 1.9, 4.4) })
    wall(S, F, [[0, 0], [F.L, 0], [F.L, DK], [0, DK]], op.filter((q: XY[]) => { const x = F.P(q[0][0], 0)[0]; return x > -114 }).map((shape: XY[]) => ({ shape, depth: 0.3, back: D })))
    fbox(S, F, 0, F.L, DK, DK + 1, -0.35, 0, 'b')
  }

  // ================= the long walls =================
  const lights = (F: Face, shape: XY[], c: number, w: number, z0: number, z1: number, d: number) => { // glazing bars of an arched light
    if (!detail) return
    for (const x of [-w / 6, w / 6]) { const h = z1 - (w > 6 ? 0.5 : 0.35); fpoly(D, F, rectShape(c + x, 0.14, z0, h), d + 0.07) }
    for (let z = z0 + 1.5; z < z1 - w * 0.3; z += 1.5) fpoly(D, F, rectShape(c, w, z, z + 0.1), d + 0.07); void shape
  }
  /** One bay of the steel upper wall between piers at s0 and s1. */
  function steelBay(F: Face, s0: number, s1: number, z0: number) {
    const c = (s0 + s1) / 2, b = s1 - s0, big = b > 12
    if (big) { // a portal front: a great arch rising through the parapet
      const r = 5.6, sp = 11.6, q = archShape(c, r * 2, z0 + 1.2, sp, detail ? 12 : 6), R = r + 1.45, hd: XY[] = archShape(c, R * 2, z0, sp, detail ? 12 : 6)
      wall(D, F, [[s0, z0], [s1, z0], [s1, HD], [c + 5.2, HD], ...hd.slice(2).filter(([, z]: XY) => z > HD + 0.2), [c - 5.2, HD], [s0, HD]], [{ shape: q, depth: 0.46, back: L }])
      if (detail) { const a = q.slice(2), o = archShape(c, (r + 0.35) * 2, z0, sp, 12).slice(2); for (let k = 0; k < a.length - 1; k++) fpoly(D, F, [a[k], o[k], o[k + 1], a[k + 1]], 0.14)
        { const u = archShape(c, r * 1.42, z0 + 1.2, sp - 0.6, 12).slice(1), v = archShape(c, r * 1.42 + 0.5, z0 + 1.2, sp - 0.6, 12).slice(1); for (let k = 0; k < u.length - 1; k++) fpoly(D, F, [u[k], v[k], v[k + 1], u[k + 1]], -0.2); fpoly(D, F, [[c - r * 0.71 - 0.25, z0 + 1.2], [c - r * 0.71, z0 + 1.2], [c - r * 0.71, sp - 0.6], [c - r * 0.71 - 0.25, sp - 0.6]], -0.2) }
        for (const x of [-1.15, 1.15]) fpoly(D, F, rectShape(c + x, 0.2, z0 + 1.2, sp + Math.sqrt(r * r - x * x) - 0.1), -0.27); for (const z of [z0 + 3, sp - 0.6, sp + 1.6]) { const h = z > sp ? Math.sqrt(r * r - (z - sp) ** 2) : r; fpoly(D, F, rectShape(c, h * 2 - 0.1, z, z + 0.16), -0.27) } }
      if (detail) fpoly(L, F, q, -0.46, -1)
      // the back of the raised head
      const bk = hd.slice(2).filter(([, z]: XY) => z > HD + 0.2); fpoly(D, F, [[c + 5.2, HD - 1], ...bk, [c - 5.2, HD - 1]], -0.4, -1)
      const ed: XY[] = [[c + 5.2, HD], ...bk, [c - 5.2, HD]]; for (let k = 0; k < ed.length - 1; k++) poly(D, [F.P(...ed[k], 0), F.P(...ed[k + 1], 0), F.P(...ed[k + 1], -0.4), F.P(...ed[k], -0.4)], [0, 0, 1])
      return
    }
    const w = Math.min(b - 2.3, 7.4), zt = 14.1, sh = b > 7 ? (detail ? (() => { const h = 2.6, sp = zt - h; return [[c - w / 2, z0 + 1.2], [c + w / 2, z0 + 1.2], ...Array.from({ length: 9 }, (_: unknown, i: number): XY => { const a = (PI * i) / 8; return [c + (w / 2) * Math.cos(a), sp + h * Math.sin(a)] })] as XY[] })() : ([[c - w / 2, z0 + 1.2], [c + w / 2, z0 + 1.2], [c + w / 2, zt - 2.2], [c + w * 0.26, zt], [c - w * 0.26, zt], [c - w / 2, zt - 2.2]] as XY[])) : archShape(c, w, z0 + 1.2, zt - w / 2, detail ? 6 : 3)
    wall(D, F, [[s0, z0], [s1, z0], [s1, HD], [s0, HD]], [{ shape: sh, depth: 0.35, back: L }])
    lights(F, sh, c, w, z0 + 1.2, zt, -0.35); if (detail) fpoly(L, F, sh, -0.35, -1)
    if (detail) { const a = sh.slice(2), o = offsetLine(a, 0.3); for (let k = 0; k < a.length - 1; k++) fpoly(D, F, [a[k], o[k], o[k + 1], a[k + 1]], 0.12) }
  }
  function steelWall(F: Face, sOf: (x: number) => number, z0: number) {
    const st = AR.map(sOf).sort((a: number, b: number) => a - b)
    for (let i = 0; i < st.length - 1; i++) steelBay(F, st[i], st[i + 1], z0)
    for (const s of st) { const a = Math.max(0, s - 0.55), b = Math.min(F.L, s + 0.55); fbox(D, F, a, b, z0, HD + 0.75, detail ? -0.1 : 0, 0.32, detail ? 'b' : 'bk') }
    for (let i = 0; i < st.length - 1; i++) { const big = st[i + 1] - st[i] > 12, a = st[i] + 0.55, b = st[i + 1] - 0.55; if (!big) { fbox(D, F, a, b, HD - 0.35, HD, -0.5, 0.4, detail ? 'lr' : 'lrkb'); if (detail) { fbox(D, F, a, b, 14.6, 14.75, 0, 0.16, 'lrk'); const n = Math.round((b - a) / 1.15), w = (b - a) / n; for (let k = 0; k < n; k++) for (const g of [1, -1]) { const x = a + (k + 0.5) * w; fpoly(M, F, orient([[x - g * w * 0.42, 14.85], [x - g * w * 0.42 + 0.16, 14.85], [x + g * w * 0.42, 15.65], [x + g * w * 0.42 - 0.16, 15.65]], true), g > 0 ? 0.07 : 0.11) } } } ; if (detail) fbox(D, F, a, b, z0, z0 + 0.3, 0, 0.2, 'lrkb') }
  }
  const FN = face([XE, N1], [XW, N1]), sN = (x: number) => XE - x
  steelWall(FN, sN, 7.2)
  fbox(S, FN, 0, FN.L, DK, 7.2, -0.45, 0, 'bf'); fpoly(S, FN, [[0, 7.1], [FN.L, 7.1], [FN.L, 7.2], [0, 7.2]])
  const FS = face([XW, S1], [XE, S1]), sS = (x: number) => x - XW
  steelWall(FS, sS, DK)
  // backs of the long walls inside the halls are the same steel sheets seen from behind; the gutter joins them to the membrane
  for (const [y, g] of [[N1, -1], [S1, 1]]) {
    const q = (a: number, b: number, e: number) => poly(D, [[a, y + g * e, HD - 0.4], [b, y + g * e, HD - 0.4], [b, y + g * 1.7, 15.5], [a, y + g * 1.7, 15.5]], [0, 0, 1])
    q(XW, 25, 0); q(25, 39, 0.52); q(39, 92, 0); q(92, 106, 0.52); q(106, XE, 0)
    for (const x of [XW, XE]) { const e = x > 0 ? x - 0.08 : x + 0.08; poly(D, [[e, y, DK - 0.1], [e, y + g * 1.8, DK - 0.1], [e, y + g * 1.8, 15.6], [e, y, HD - 0.1]], [x > 0 ? 1 : -1, 0, 0]) }
  }
  { // north: the sandstone ground floor, bay by bay
    const st = AR.map(sN).sort((a: number, b: number) => a - b), op: Array<{ shape: XY[]; depth: number; back: Part }> = [], ped: number[] = []
    st.slice(0, -1).forEach((a: number, i: number) => {
      const b = st[i + 1], c = (a + b) / 2, w = b - a, x = XE - c
      if (w > 12) { for (const k of [-3.5, 0, 3.5]) op.push({ shape: archShape(c + k, 2.9, 0.03, 3.3, detail ? 6 : 3), depth: 0.7, back: L }); return }
      if (x < -70 && x > -99) return // the royal pavilion stands here
      if (w < 7) { op.push({ shape: rectShape(c, 1.7, 1.6, 4.5), depth: 0.35, back: L }); return }
      if (i % 2) { op.push({ shape: rectShape(c, 3.6, x < -100 ? 1.05 : GR, 4.6), depth: 0.4, back: L }); ped.push(c) } else op.push({ shape: archShape(c, 3.4, GR + 0.4, 2.9, detail ? 6 : 3), depth: 0.4, back: L })
    })
    wall(S, FN, [[0, 0], [FN.L, 0], [FN.L, 7.1], [0, 7.1]], op)
    run(S, [FN.a, FN.b], detail ? [[0, 6.1], [0.2, 6.2], [0.25, 6.6], [0.6, 6.8], [0.6, 7.05], [0, 7.15]] : [[0, 6.2], [0.55, 6.8], [0.55, 7.05], [0, 7.15]], { ends: true })
    for (const c of ped) { // blocks with a segmental gable
      const h: XY[] = [[c - 3, 5.2], [c + 3, 5.2], [c + 3, 7.2], [c + 1.6, 7.95], [c, 8.2], [c - 1.6, 7.95], [c - 3, 7.2]]
      fpoly(S, FN, h, 0.7); h.forEach((p: XY, i: number) => { const q = h[(i + 1) % h.length]; poly(S, [FN.P(...p, 0), FN.P(...q, 0), FN.P(...q, 0.7), FN.P(...p, 0.7)], [FN.t[0] * (q[1] - p[1]), FN.t[1] * (q[1] - p[1]), -(q[0] - p[0])]) })
      for (const g of [-1, 1]) fbox(S, FN, c + g * 2.4 - 0.45, c + g * 2.4 + 0.45, 0, 5.2, 0, 0.55, 'kbt')
    }
    // the piers, slightly proud, their ashlar drawn as deep joints
    if (detail) for (const s of st) { const a = Math.max(0, s - 1.3), b = Math.min(FN.L, s + 1.3), x = XE - s; if (x < -70 && x > -99) continue; for (let k = 0; k < 7; k++) fbox(S, FN, a, b, 0.9 + k * 0.74, 1.54 + k * 0.74, 0, 0.13, 'k') }
    for (const x of [32, 99]) { const c = sN(x); fbox(D, FN, c - 6.6, c + 6.6, 5.0, 5.35, 0.02, 3.2, 'k'); if (detail) for (const g of [-5.2, -1.75, 1.75, 5.2]) fbox(D, FN, c + g - 0.12, c + g + 0.12, 3.6, 5.0, 0, 2.6, 'kt') }
  }
  { // south: the freight track on its viaduct over the shops of Bayrische Strasse
    const y0 = -84, F = face([XW, y0], [DX, y0]), n = detail ? 24 : 12, w = F.L / n, op: Array<{ shape: XY[]; depth: number; back: Part }> = []
    for (let i = 0; i < n; i++) for (const [o, u] of detail ? [[-3, 1.9], [0, 2.5], [3, 1.9]] : [[-6, 3.4], [0, 4.4], [6, 3.4]]) { const c = (i + 0.5) * w + o; op.push({ shape: detail ? [[c - u / 2, o ? 1.5 : 0.03], [c + u / 2, o ? 1.5 : 0.03], [c + u / 2, 3.7], [c + u * 0.25, 4.1], [c - u * 0.25, 4.1], [c - u / 2, 3.7]] : rectShape(c, u, o ? 1.5 : 0.03, 4), depth: 0.4, back: o ? L : D }) }
    wall(S, F, [[0, 0], [F.L, 0], [F.L, DK - 0.7], [0, DK - 0.7]], op)
    if (detail) for (let i = 0; i <= n; i++) { const c = Math.min(F.L - 0.5, Math.max(0.5, i * w)); fbox(S, F, c - 0.5, c + 0.5, 0, DK - 0.7, 0, 0.18, 'bt') }
    run(S, [F.a, F.b], [[0, DK - 0.7], [0.6, DK - 0.6], [0.6, DK + 0.25], [-0.2, DK + 0.25], [-0.2, DK]], { ends: true })
    cap(W, rect(XW, DX, y0 + 0.1, S1), DK)
    for (const [a, b] of [[[DX, y0], [DX, S1]], [[XW, S1], [XW, y0]]] as Array<[XY, XY]>) { const E = face(a, b); fpoly(S, E, [[0, 0], [E.L, 0], [E.L, DK], [0, DK]]) }
    for (const g of detail ? [-0.72, 0.72] : []) for (const y of [-80.2, -75.4]) cap(D, rect(XW + 0.3, DX - 0.3, y + g - 0.07, y + g + 0.07), DK + 0.08)
    if (detail) { const R = face([XW, y0 - 0.45], [DX, y0 - 0.45]); for (const z of [DK + 0.75, DK + 1.2]) fbox(D, R, 0, R.L, z, z + 0.08, -0.04, 0.04); for (let s = 1; s < R.L; s += 3) fbox(D, R, s - 0.05, s + 0.05, DK + 0.25, DK + 1.2, -0.04, 0.04, 'bt') }
  }
  // parapets of the bare deck ends east of the halls
  for (const [a, b] of [[[DX, N1], [XE, N1]], [[XE, N0], [DX, N0]], [[DX, S0], [XE, S0]]] as Array<[XY, XY]>) { const F = face(a, b); fpoly(S, F, [[0, 0], [F.L, 0], [F.L, DK], [0, DK]]); fbox(S, F, 0, F.L, DK, DK + 1, -0.3, 0, '') }

  // ================= the reception building =================
  const RX = 116.4, PX = 117.6, cx = 98.6, cy = -11.55
  { // its flat roofs, glass courts and the vaulted nave
    cap(D, rect(XM, RX - 0.6, S0, N0), 15.2)
    { // its west front inside the middle hall: the arch of the nave between the arches of the waiting rooms (estimated)
      const F = face([XM, N0], [XM, S0]), c = N0 - cy, n = detail ? 10 : 4
      wall(S, F, [[0, 0], [F.L, 0], [F.L, 15.2], [0, 15.2]], [{ shape: archShape(c, 10, 1.75, 8.5, n), depth: 0.8, back: L }, ...[-22, -14, 14, 22].map((o: number) => ({ shape: archShape(c + o, 4.6, 1.75, 6, n), depth: 0.5, back: D }))])
      if (detail) run(S, [F.a, F.b], [[0, 14.2], [0.5, 14.7], [0.5, 15.1], [0, 15.2]], { ends: true })
    }
    for (const [y, g] of [[N0, 1], [S0, -1]]) { const F = g > 0 ? face([111.8, y], [XM, y]) : face([XM, y], [111.8, y]); fpoly(S, F, [[0, DK], [F.L, DK], [F.L, 17.3], [0, 17.3]]); fbox(S, F, 0, F.L, 15.2, 17.3, -0.5, 0, 'bf') }
    for (const [a, b] of [[-38, -20.3], [-4, 14]]) { box(S, 53, 78, a, b, 15.2, 16.1); box(G, 53.4, 77.6, a + 0.4, b - 0.4, 16.1, 16.6); if (detail) { for (let i = 1; i < 5; i++) cap(D, rect(53.4 + i * 4.84 - 0.15, 53.4 + i * 4.84 + 0.15, a + 0.4, b - 0.4), 16.68); for (let y = a + 2.3; y < b - 1; y += 1.85) cap(D, rect(53.4, 77.6, y - 0.05, y + 0.05), 16.68) } else for (const i of [1, 2, 3]) cap(D, rect(53.4 + i * 6 - 0.2, 53.4 + i * 6 + 0.2, a + 0.4, b - 0.4), 16.68) }
    const vault = (part: Part, ax: 'x' | 'y', c: number, h: number, a: number, b: number, z0: number, z1: number, e = 0) => { const n = detail ? 10 : 5, p = Array.from({ length: n + 1 }, (_: unknown, i: number): XY => { const t = 0.35 + ((PI - 0.7) * i) / n; return [c - (h * Math.cos(t)) / Math.cos(0.35), z0 + ((z1 - z0) * (Math.sin(t) - Math.sin(0.35))) / (1 - Math.sin(0.35)) + e] }), nn = p.map(([q, z]: XY): V3 => { const d = (q - c) / h, u = unit([0, d * 0.8, 1]); void z; return ax === 'x' ? u : [u[1], 0, u[2]] }), v = (q: XY, s: number): V3 => (ax === 'x' ? [s, q[0], q[1]] : [q[0], s, q[1]]); strip(part, p.map((q: XY) => v(q, a)), p.map((q: XY) => v(q, b)), nn, nn); return p }
    const nave = vault(D, 'x', -11.55, 7.7, XM, 88.6, 16.2, 19.6); if (detail) for (const s of [-1, 1]) poly(D, [[XM, -11.55 + s * 7.7, 15.2], [53, -11.55 + s * 7.7, 15.2], [53, -11.55 + s * 7.7, 16.3], [XM, -11.55 + s * 7.7, 16.3]], [0, s, 0]); { const F = face([XM, -3.85], [XM, -19.25]); fpoly(S, F, [[0, 15.2], [F.L, 15.2], ...nave.map(([y, z]: XY): XY => [-3.85 - y, z]).sort((a: XY, b: XY) => b[0] - a[0]).reverse().reverse()], 0.02) }
    for (const y of [-3.85, -19.25]) { const F = y > -10 ? face([88.6, y], [XM, y]) : face([XM, y], [88.6, y]); fpoly(D, F, [[0, 15.2], [F.L, 15.2], [F.L, 16.2], [0, 16.2]]) }
    { const g = Array.from({ length: 7 }, (_: unknown, i: number): XY => { const y = -15.5 + (7.9 * i) / 6; return [y, lerpZ(nave.slice().sort((a: XY, b: XY) => a[0] - b[0]), y) + 0.12] }), nn = g.map(([y]: XY): V3 => unit([0, (y + 11.55) * 0.1, 1])); strip(G, g.map(([y, z]: XY): V3 => [54, y, z]), g.map(([y, z]: XY): V3 => [87, y, z]), nn, nn) }
    // the cross vaults either side of the crossing
    for (const [a, b] of [[-41.2, -21.6], [-1.6, 17.9]]) { const p = vault(D, 'y', 98.6, 8.9, a, b, 16.3, 20.6); for (const y of [a, b]) { const F = y === b ? face([107.5, y], [89.7, y]) : face([89.7, y], [107.5, y]); fpoly(S, F, [[0, 15.2], [F.L, 15.2], ...p.map(([x, z]: XY): XY => [y === b ? 107.5 - x : x - 89.7, z]).sort((u: XY, v: XY) => v[0] - u[0])], 0) }
      for (const x of [89.7, 107.5]) { const F = x > 100 ? face([x, a], [x, b]) : face([x, b], [x, a]); fpoly(S, F, [[0, 15.2], [F.L, 15.2], [F.L, 16.3], [0, 16.3]]) }
      const q = p.filter(([x]: XY) => x > 93 && x < 104.2), g: XY[] = [[93.8, lerpZ(p, 93.8)], ...q.filter(([x]: XY) => x > 94 && x < 103.2), [103.4, lerpZ(p, 103.4)]], nn = g.map(([x]: XY): V3 => unit([(x - 98.6) * 0.08, 0, 1])); strip(G, g.map(([x, z]: XY): V3 => [x, a + 2.5, z + 0.12]), g.map(([x, z]: XY): V3 => [x, b - 2.5, z + 0.12]), nn, nn) }
  }
  // the crossing block and the glass dome
  {
    const r = rect(88.6, 108.7, -21.6, -1.5)
    r.forEach((a: XY, i: number) => { const F = face(a, r[(i + 1) % 4]); fpoly(S, F, [[0, 15.2], [F.L, 15.2], [F.L, 22.3], [0, 22.3]]) })
    run(S, r, detail ? [[0, 21.1], [0.3, 21.4], [0.3, 21.8], [0.7, 22.1], [0.7, 22.5], [-0.6, 22.65]] : [[0, 21.2], [0.7, 22.1], [0.7, 22.5], [-0.6, 22.65]], { closed: true }); cap(S, offsetLine(r, -0.55, true), 22.6)
    const PD: XY[] = [[9.75, 22.7], [9.65, 25.2], [9.1, 28], [8.2, 30], [7.0, 31.8], [5.4, 33.4], [3.3, 34.6]], pd = thin(PD, 2)
    for (let q = 0; q < 4; q++) { const a = (q * PI) / 2, u: XY = [Math.cos(a), Math.sin(a)], v: XY = [-u[1], u[0]], at = (r0: number, t: number, z: number, e = 0): V3 => [cx + u[0] * (r0 + e) + v[0] * t, cy + u[1] * (r0 + e) + v[1] * t, z + e * 0.5]
      const nn = pd.map((_: XY, k: number): V3 => { const p0 = pd[Math.max(0, k - 1)], p1 = pd[Math.min(pd.length - 1, k + 1)]; return unit([u[0] * (p1[1] - p0[1]), u[1] * (p1[1] - p0[1]), p0[0] - p1[0]]) })
      strip(G, pd.map(([d, z]: XY) => at(d, -d, z)), pd.map(([d, z]: XY) => at(d, d, z)), nn, nn)
      const rib = (f: number, w: number, e: number) => strip(D, pd.map(([d, z]: XY) => at(d, f * d - w, z, e)), pd.map(([d, z]: XY) => at(d, f * d + w, z, e)), nn, nn)
      for (const f of detail ? [-0.75, -0.5, -0.25, 0.25, 0.5, 0.75] : [0.33, -0.33]) rib(f, detail ? 0.07 : 0.14, 0.08)
      // the hip ribs, bent round the corner
      for (const g of [-1, 1]) strip(D, pd.map(([d, z]: XY) => at(d, g * (d + 0.1), z, 0.1)), pd.map(([d, z]: XY) => at(d, g * (d - 0.35), z, 0.1)), nn, nn)
      pd.slice(1, -1).forEach(([d, z]: XY, k: number) => { if (!detail && k % 2) return; const h = detail ? 0.07 : 0.14; poly(D, [at(d, -d, z - h, 0.1), at(d, d, z - h, 0.1), at(d, d, z + h, 0.1), at(d, -d, z + h, 0.1)], nn[k + 1]) })
    }
    box(D, cx - 3.35, cx + 3.35, cy - 3.35, cy + 3.35, 34.45, 34.9); if (detail) box(D, cx - 2.7, cx + 2.7, cy - 2.7, cy + 2.7, 34.9, 35.3)
    if (detail) { for (const g of [-1, 1]) box(S, 88.6, 108.7, cy + g * 9.7 - 0.2, cy + g * 9.7 + 0.2, 22.6, 22.9) }
  }
  // the east front
  const front = (x: number) => face([x, S0], [x, N0]), FW = front(RX), sY = (y: number) => y - S0
  for (const g of [-1, 1]) {
    const c = sY(cy), a = g < 0 ? sY(-36.4) : c + 11.9, b = g < 0 ? c - 11.9 : sY(13.3), op: Array<{ shape: XY[]; depth: number; back: Part }> = []
    for (const o of [13.75, 18.2, 22.65]) { op.push({ shape: archShape(c + g * o, 2.9, 5.9, 9.6, detail ? 8 : 4), depth: 0.5, back: D }); op.push({ shape: rectShape(c + g * o, 1.4, 1.9, 3.6), depth: 0.35, back: L }) }
    wall(S, FW, [[a, 0], [b, 0], [b, 15.2], [a, 15.2]], op)
    const ln: XY[] = [FW.P(a, 0).slice(0, 2) as XY, FW.P(b, 0).slice(0, 2) as XY]
    run(S, ln, [[0, 4.6], [0.35, 4.75], [0.35, 5.2], [0, 5.35]], {})
    run(W, ln, detail ? [[0, 12.6], [0.25, 12.7], [0.25, 13.3], [0.35, 13.4], [0.35, 14.3], [0.9, 14.8], [0.95, 15.3], [-0.7, 15.45]] : [[0, 12.6], [0.3, 12.8], [0.3, 14.3], [0.95, 14.8], [0.95, 15.3], [-0.7, 15.45]], {})
    if (detail) for (let s = a + 0.5; s < b; s += 1.05) fbox(W, FW, s, s + 0.4, 14.2, 14.62, 0.3, 0.75, 'kt')
    fbox(S, FW, a, b, 15.2, 17.4, -1.4, -0.6, 'b')
    for (const o of [11.95 + 0.1, 15.98, 20.43, 24.3]) { const p = FW.P(c + g * o, 0, 0.18); lathe(S, p[0], p[1], detail ? [[0.62, 5.35], [0.62, 5.7], [0.46, 5.9], [0.4, 11.8], [0.62, 12.2], [0.66, 12.6]] : [[0.5, 5.35], [0.42, 12.6]], detail ? 10 : 5, { top: true, bottom: detail }) }
    if (detail) for (const o of [13.75, 18.2, 22.65]) { const q = archShape(c + g * o, 2.9, 5.9, 9.6, 8).slice(2), h = archShape(c + g * o, 3.7, 5.9, 9.6, 8).slice(2); for (let k = 0; k < q.length - 1; k++) fpoly(S, FW, [q[k], h[k], h[k + 1], q[k + 1]], 0.1); for (const x of [-0.5, 0.5]) fpoly(S, FW, rectShape(c + g * o + x, 0.09, 5.9, 10.8), -0.42); for (const z of [7.4, 9]) fpoly(S, FW, rectShape(c + g * o, 2.85, z, z + 0.09), -0.42) }
  }
  { // the portal block
    const h = 12.1, F = face([PX, cy - h], [PX, cy + h]), c = h, r = 5.2, sp = 10.1, arch = archShape(c, r * 2, 5.9, sp, detail ? 14 : 8)
    const dr = rectShape(c, 9.4, 0.03, 4.6)
    wall(S, F, [[0, 0], [2 * h, 0], [2 * h, 17], [0, 17]], [{ shape: arch, depth: 1, back: L }, { shape: dr, depth: 1, back: L }])
    if (detail) { for (const x of [-3.4, -1.7, 0, 1.7, 3.4]) fpoly(D, F, rectShape(c + x, 0.13, 5.9, sp + Math.sqrt(r * r - x * x) - 0.05), -0.92); for (const z of [7.4, 8.9, 10.4, 11.9, 13.4]) { const w = z > sp ? Math.sqrt(r * r - (z - sp) ** 2) : r; fpoly(D, F, rectShape(c, w * 2 - 0.05, z, z + 0.12), -0.92) } for (const x of [-3.1, -1.6, 0, 1.6, 3.1]) fpoly(D, F, rectShape(c + x, 0.16, 0, 4.6), -0.92) }
    else { for (const x of [-1.8, 1.8]) fpoly(D, F, rectShape(c + x, 0.25, 5.9, sp + 4.6), 0.14); fpoly(D, F, rectShape(c, r * 2, sp - 0.15, sp + 0.15), 0.14) }
    const ring = (a: number, b: number, d: number, part: Part) => { const q = archShape(c, a * 2, sp, sp, detail ? 14 : 8).slice(2), o = archShape(c, b * 2, sp, sp, detail ? 14 : 8).slice(2); for (let k = 0; k < q.length - 1; k++) { fpoly(part, F, [q[k], o[k], o[k + 1], q[k + 1]], d); if (detail) poly(part, [F.P(...o[k], 0), F.P(...o[k + 1], 0), F.P(...o[k + 1], d), F.P(...o[k], d)], [0, F.t[1] * (o[k][0] + o[k + 1][0] - 2 * c), o[k][1] + o[k + 1][1] - 2 * sp]) } }
    ring(r, 6.4, 0.12, S); if (detail) ring(6.4, 7.1, 0.25, S)
    if (detail) for (const [a, d0, d1] of [[r, 0, 0.12], [6.4, 0.12, 0.25]]) { const q = archShape(c, a * 2, sp, sp, 14).slice(2); for (let k = 0; k < q.length - 1; k++) poly(S, [F.P(...q[k], d0), F.P(...q[k + 1], d0), F.P(...q[k + 1], d1), F.P(...q[k], d1)], [0, F.t[1] * (2 * c - q[k][0] - q[k + 1][0]), 2 * sp - q[k][1] - q[k + 1][1]]) }
    // corner pilasters with their caps, and the joints of the ashlar beside the arch
    for (const o of detail ? [-10.9, 10.9] : []) { fbox(S, F, c + o - 1.2, c + o + 1.2, 5.35, 15.4, 0, 0.22, 'b'); fbox(S, F, c + o - 1.35, c + o + 1.35, 15.4, 16, 0, 0.38, ''); for (const z of [7.4, 9.4, 11.4, 13.4]) fpoly(W, F, rectShape(c + o, 2.4, z, z + 0.07), 0.28) }
    if (detail) { run(S, [[PX, cy - h], [PX, cy - 5.1]], [[0, 4.6], [0.2, 4.7], [0.2, 5.15], [0, 5.3]], {}); run(S, [[PX, cy + 5.1], [PX, cy + h]], [[0, 4.6], [0.2, 4.7], [0.2, 5.15], [0, 5.3]], {}) }
    // sides back to the crossing, the roof
    for (const g of [-1, 1]) { const E = g > 0 ? face([PX, cy + h], [108, cy + h]) : face([108, cy - h], [PX, cy - h]); fpoly(S, E, [[0, 0], [E.L, 0], [E.L, 17], [0, 17]]) }
    { const E = face([108, cy + h], [108, cy - h]); fpoly(S, E, [[0, 15], [E.L, 15], [E.L, 17.9], [0, 17.9]]) }
    // cornice returning round the block, broken by the great segmental hood
    const y0 = cy - h, y1 = cy + h, pc: XY[] = detail ? [[0, 16.2], [0.3, 16.4], [0.35, 16.9], [1, 17.3], [1.05, 17.8], [-0.7, 17.95]] : [[0, 16.2], [1, 17.2], [1, 17.8], [-0.7, 17.95]]
    run(W, [[107.9, y0], [PX, y0], [PX, cy - 7.4]], pc, { ends: true }); run(W, [[PX, cy + 7.4], [PX, y1], [107.9, y1]], pc, { ends: true })
    cap(W, rect(108, PX - 0.4, y0 + 0.4, y1 - 0.4), 17.9)
    for (const g of [-1, 1]) for (const [p, q, z] of [[7.4, 11.4, 18.7], [7.6, 10.2, 19.5]]) { const a = cy + g * p, b = cy + g * q; box(W, 112.5, PX + (z > 19 ? 0.05 : 0.3), Math.min(a, b), Math.max(a, b), 17.8, z) }
    const R = 11.2, zc = 9.95, n = detail ? 12 : 6, T = 0.72, hood = (q: number): XY[] => Array.from({ length: n + 1 }, (_: unknown, i: number): XY => { const t = PI / 2 - T + (2 * T * i) / n; return [c + q * Math.cos(t), zc + q * Math.sin(t)] })
    const o0 = hood(R - 1.7), o1 = hood(R - 0.6), o2 = hood(R), top0: XY[] = [[c - 7.4, 17], [c + 7.4, 17], o2[0], ...o0, o2[n]]
    fpoly(S, F, top0.filter((p: XY) => p[1] >= 16.99), 0)
    for (let k = 0; k < n; k++) {
      const q = (A: XY[], B: XY[], d0: number, d1: number, N: V3, part: Part) => poly(part, [F.P(...A[k], d0), F.P(...A[k + 1], d0), F.P(...B[k + 1], d1), F.P(...B[k], d1)], N), m = PI / 2 - T + (2 * T * (k + 0.5)) / n, up: V3 = [0, Math.cos(m), Math.sin(m)]
      q(o0, o0, 0, 0.35, [0, -up[1], -up[2]], W); q(o0, o1, 0.35, 0.35, F.N, S); q(o1, o1, 0.35, 1, [0, -up[1], -up[2]], W); q(o1, o2, 1, 1, F.N, W); q(o2, o2, 1, -5, up, W)
      if (detail && k % 1 === 0) { const a = hood(R - 1), t0 = a[k]; fbox(W, F, t0[0] - 0.22, t0[0] + 0.22, t0[1] - 0.25, t0[1] + 0.2, 0.35, 0.8, 'k') }
    }
    for (const k of [0, n]) { const e: V3 = [0, k ? -0.75 : 0.75, -0.66]; poly(W, [F.P(...o0[k], 0), F.P(...o1[k], 0), F.P(...o1[k], 0.35), F.P(...o0[k], 0.35)], e); poly(W, [F.P(...o1[k], 0), F.P(...o2[k], 0), F.P(...o2[k], 1), F.P(...o1[k], 1)], e) }
    { const bk = [...o2].reverse(), E = face([PX - 5, cy + h], [PX - 5, cy - h]); fpoly(W, E, [[2 * h - bk[0][0], 17.9], ...bk.map(([s, z]: XY): XY => [2 * h - s, z]).reverse().reverse(), [2 * h - bk[n][0], 17.9]]) }
    // Saxonia between two seated figures, a green spear in her hand
    box(W, 114.6, PX + 0.7, cy - 3, cy + 3, 20.4, 21.7); box(W, 115, PX + 0.4, cy - 2.4, cy + 2.4, 21.7, 22.3)
    if (detail) K.statue(W, 116.4, cy, 22.3, 5.4, 0, { pose: 'raise', side: -1 }); else { lathe(W, 116.4, cy, [[1, 22.3], [0.75, 24.2], [0.7, 26.2], [0.25, 26.7], [0.38, 27.2], [0.1, 27.7]], 6); K.limb(W, [116.4, cy - 0.5, 25.9], [116.9, cy - 1.5, 26.9], 0.25, 0.2, 3); for (const g of [-1, 1]) lathe(W, 116.4, cy + g * 1.9, [[1, 22.3], [0.5, 24.7], [0.2, 25], [0.3, 25.4], [0.05, 25.7]], 5) }
    K.limb(D, [117.1, cy - 0.6, 22.3], [116.5, cy - 1.4, 29.3], 0.08, 0.06, 3)
    if (detail) for (const g of [-1, 1]) K.statue(W, 116.6, cy + g * 1.75, 22.3, 3.3, g * 0.5, { pose: 'seat', side: g > 0 ? 1 : -1 })
    // the glass canopy on its steel frame
    const y2 = cy - 11.2, y3 = cy + 11.4; box(G, PX + 0.1, 126.3, y2, y3, 5.5, 5.62, { b: true })
    for (const y of detail ? [y2, cy - 7, cy - 2.4, cy + 2.4, cy + 7, y3] : [y2, y3]) box(D, PX - 0.3, 126.4, y - 0.13, y + 0.13, 4.95, 5.42, { b: true })
    box(D, 126, 126.5, y2 - 0.2, y3 + 0.2, 4.9, 5.75, { b: true }); if (detail) for (const x of [119.6, 121.7, 123.8]) box(D, x - 0.08, x + 0.08, y2, y3, 5.2, 5.42, { b: true })
    // HAUPTBAHNHOF above the canopy
    const LT: Record<string, number[][]> = { H: [[0, 0, 0, 1], [0.6, 0, 0.6, 1], [0, 0.5, 0.6, 0.5]], A: [[0, 0, 0.32, 1], [0.64, 0, 0.32, 1], [0.12, 0.32, 0.52, 0.32]], U: [[0, 0.1, 0, 1], [0.6, 0.1, 0.6, 1], [0, 0.08, 0.6, 0.08]], P: [[0, 0, 0, 1], [0, 0.92, 0.5, 0.92], [0.55, 0.92, 0.55, 0.5], [0, 0.48, 0.5, 0.48]], T: [[0.3, 0, 0.3, 1], [0, 0.92, 0.6, 0.92]], B: [[0, 0, 0, 1], [0, 0.92, 0.5, 0.92], [0, 0.5, 0.52, 0.5], [0, 0.08, 0.5, 0.08], [0.55, 0.08, 0.55, 0.92]], N: [[0, 0, 0, 1], [0.6, 0, 0.6, 1], [0, 1, 0.6, 0]], O: [[0, 0.08, 0, 0.92], [0.6, 0.08, 0.6, 0.92], [0, 0.08, 0.6, 0.08], [0, 0.92, 0.6, 0.92]], F: [[0, 0, 0, 1], [0, 0.92, 0.55, 0.92], [0, 0.5, 0.48, 0.5]] }
    if (detail) { let s = c - 5.2; const H = 1.05, E = face([PX + 0.5, cy - h], [PX + 0.5, cy + h]); for (const l of 'HAUPTBAHNHOF'.split('')) { for (const [x0, z0, x1, z1] of LT[l]) { const u = Math.hypot(x1 - x0, z1 - z0), a = (-(z1 - z0) / u) * 0.08, b = ((x1 - x0) / u) * 0.08; fpoly(M, E, orient([[s + (x0 - a) * H, 6.35 + (z0 - b) * H], [s + (x1 - a) * H, 6.35 + (z1 - b) * H], [s + (x1 + a) * H, 6.35 + (z1 + b) * H], [s + (x0 + a) * H, 6.35 + (z0 + b) * H]], true)) } s += 0.88 * H } fbox(D, E, c - 5.3, c + 5.7, 6.15, 6.27, -0.4, 0.05) }
    else fbox(M, F, c - 5.2, c + 5.4, 6.35, 7.2, 0.1, 0.35, 'k')
  }
  // the two clock towers
  for (const [y0, y1] of [[-41.8, -36.4], [13.1, 18.4]]) {
    const x0 = 111.8, x1 = 117.3, r = rect(x0, x1, y0, y1), c: XY = [(x0 + x1) / 2, (y0 + y1) / 2]
    r.forEach((a: XY, i: number) => { const F = face(a, r[(i + 1) % 4]), m = F.L / 2; wall(W, F, [[0, 0], [F.L, 0], [F.L, 18.4], [0, 18.4]], i === 1 ? [{ shape: rectShape(m, 1.3, 7.2, 9.3), depth: 0.3, back: S }] : []); if (detail) for (const z of [14.6]) for (const o of [-0.4, 0.4]) fpoly(D, F, archShape(m + o, 0.35, z, z + 0.7, 3), 0.07) })
    run(W, r, detail ? [[0, 4.6], [0.3, 4.75], [0.3, 5.2], [0, 5.35]] : [[0, 4.6], [0.3, 4.9], [0, 5.35]], { closed: true })
    run(S, r, detail ? [[0, 17.4], [0.2, 17.5], [0.25, 18], [0.65, 18.3], [0.65, 18.8], [-0.6, 19.1]] : [[0, 17.4], [0.65, 18.3], [0.65, 18.8], [-0.6, 19.1]], { closed: true })
    const u = offsetLine(r, -0.55, true); u.forEach((a: XY, i: number) => { const F = face(a, u[(i + 1) % 4]), m = F.L / 2; fpoly(S, F, [[0, 18.9], [F.L, 18.9], [F.L, 26.6], [0, 26.6]])
      fpoly(M, F, discShape(m, 23.3, 1.05, detail ? 16 : 8), 0.12); if (detail) { fpoly(D, F, discShape(m, 23.3, 1.18, 16), 0.06); fpoly(D, F, [[m - 0.07, 23.2], [m + 0.07, 23.2], [m + 0.07, 24.1], [m - 0.07, 24.1]], 0.18); fpoly(D, F, [[m - 0.68, 23.55], [m + 0.05, 23.22], [m + 0.05, 23.36], [m - 0.62, 23.67]], 0.18); for (let k = 0; k < 12; k++) { const t = (PI * k) / 6; fpoly(D, F, discShape(m + 0.88 * Math.cos(t), 23.3 + 0.88 * Math.sin(t), 0.07, 4), 0.18) } fpoly(D, F, rectShape(m, 0.6, 20.3, 21.3), 0.07) } else fpoly(D, F, orient([[m - 0.75, 23.5], [m, 23.15], [m + 0.12, 24.2], [m - 0.1, 24.2], [m - 0.12, 23.4], [m - 0.7, 23.7]], true), 0.18) })
    run(S, u, detail ? [[0, 26], [0.15, 26.1], [0.15, 26.4], [0.55, 26.9], [0.55, 27.6], [0.1, 27.6], [0.1, 27.2]] : [[0, 26], [0.55, 26.9], [0.55, 27.6], [0.1, 27.6], [0.1, 27.2]], { closed: true }); cap(S, offsetLine(u, 0.15, true), 27.25)
    const o = offsetLine(u, 0.55, true); o.forEach((a: XY, i: number) => { const F = face(a, o[(i + 1) % 4]), n = detail ? 5 : 3, p = F.L / (2 * n - 1); for (let k = 0; k < n; k++) fbox(S, F, 2 * k * p, (2 * k + 1) * p, 27.6, 28.2, -0.45, 0, 'b'); if (detail) for (let k = 0; k < 6; k++) fbox(S, F, 0.3 + k * 0.85, 0.65 + k * 0.85, 26.3, 26.9, -0.5, -0.12, 'kt') })
    lathe(D, c[0], c[1], [[0.09, 27.2], [0.05, 36.8]], detail ? 5 : 3)
  }

  // ================= the royal pavilion on the north side =================
  {
    const x0 = -95.5, x1 = -73.5, F0 = N1 + 0.05
    const wing: XY[] = [[x1, F0], [x1, 58.8], [x0, 58.8], [x0, F0]], mid: XY[] = [[-79.2, 57], [-79.2, 63.4], [-90, 63.4], [-90, 57]]
    const go = (ln: XY[], z1: number, zs: number, win: (F: Face, i: number) => XY[][]) => { for (let i = 0; i < ln.length - 1; i++) { const F = face(ln[i], ln[i + 1]); wall(S, F, [[0, 0], [F.L, 0], [F.L, z1], [0, z1]], win(F, i).map((shape: XY[]) => ({ shape, depth: 0.35, back: L }))) } run(S, ln, detail ? [[0, z1 - 0.7], [0.2, z1 - 0.6], [0.2, z1 - 0.3], [0.6, z1], [0.6, z1 + 0.3], [-0.5, z1 + 0.45]] : [[0, z1 - 0.7], [0.6, z1], [0.6, z1 + 0.3], [-0.5, z1 + 0.45]], { ends: true }); void zs }
    go(wing, 7.2, 0, (F: Face, i: number) => (i === 1 ? [2.6, F.L - 2.6] : [F.L / 2]).map((s: number) => archShape(s, 2, 1.9, 4.6, detail ? 6 : 3)))
    go(mid, 9.2, 0, (F: Face, i: number) => (i === 1 ? [archShape(F.L / 2, 2.9, 0.7, 4.9, detail ? 8 : 4)] : [archShape(F.L / 2, 1.8, 2, 5, detail ? 6 : 3)]))
    cap(D, offsetLine(orient(wing, true), -0.45, true), 7.6)
    { // its segmental gable, and in detail the paired piers beside the door
      const F = face([-79.2, 63.4], [-90, 63.4]), c = F.L / 2, n = detail ? 8 : 4, w = 4.4, seg = (q: number, up: number): XY[] => Array.from({ length: n + 1 }, (_: unknown, i: number): XY => { const t = 1 - (2 * i) / n; return [c + t * (w + q), 9.55 + up + 1.45 * (1 - t * t)] })
      const o = seg(0.25, 0.35), i = seg(0, 0); fpoly(S, F, [[c - w, 9.5], [c + w, 9.5], ...i], 0.3)
      for (let k = 0; k < n; k++) { poly(S, [F.P(...i[k], 0.7), F.P(...i[k + 1], 0.7), F.P(...o[k + 1], 0.7), F.P(...o[k], 0.7)], F.N); poly(S, [F.P(...o[k], 0.7), F.P(...o[k + 1], 0.7), F.P(...o[k + 1], -1.6), F.P(...o[k], -1.6)], [0, 0, 1]); poly(S, [F.P(...i[k], 0.7), F.P(...i[k + 1], 0.7), F.P(...i[k + 1], 0.3), F.P(...i[k], 0.3)], [0, 0, -1]) }
      for (const k of [0, n]) poly(S, [F.P(...i[k], 0.7), F.P(...o[k], 0.7), F.P(...o[k], -1.6), F.P(...i[k], -1.6)], [F.t[0] * (k ? -1 : 1), F.t[1] * (k ? -1 : 1), -0.4])
      if (detail) for (const g of [-1, 1]) for (const q of [2.75, 4.45]) { fbox(S, F, c + g * q - 0.55, c + g * q + 0.55, 0, 7.7, 0, 0.35, 'bt'); fbox(S, F, c + g * q - 0.7, c + g * q + 0.7, 7.7, 8.2, 0, 0.5, '') }
    }
    // the curved lead roof of the middle
    const r = orient([[-79.2, 51.2], [-79.2, 63.4], [-90, 63.4], [-90, 51.2]], true), pr: XY[] = [[0.1, 9.6], [-0.3, 10.6], [-1.3, 11.9], [-2.6, 12.7], [-3.6, 13]]
    fpoly(S, face([-90, 58], [-90, 51]), [[0, 7.5], [7, 7.5], [7, 9.6], [0, 9.6]]); fpoly(S, face([-79.2, 51], [-79.2, 58]), [[0, 7.5], [7, 7.5], [7, 9.6], [0, 9.6]])
    for (let k = 0; k < pr.length - 1; k++) { if (!detail && k % 2) continue; const e = detail ? 1 : 2, A = offsetLine(r, pr[k][0], true), B = offsetLine(r, pr[Math.min(4, k + e)][0], true); for (let i = 0; i < 4; i++) { const j = (i + 1) % 4, F = face(A[i], A[j]); poly(D, [[...A[i], pr[k][1]], [...A[j], pr[k][1]], [...B[j], pr[Math.min(4, k + e)][1]], [...B[i], pr[Math.min(4, k + e)][1]]] as V3[], [F.N[0], F.N[1], 0.8]) } }
    cap(D, offsetLine(r, pr[4][0], true), pr[4][1]); cap(D, offsetLine(r, 0.1, true), 9.6, false)
  }

  // the lamps under the halls' roofs at night
  const lit = ([x, y, z]: V3) => (x < XM + 0.3 && y > S1 + 1 && y < N1 - 1.2 && z < 30.5 && !(x < XW + 0.4) ? 0.55 : x < XE && x > XM && z < 23 && ((y > N0 + 0.2 && y < N1 - 1.2) || (y < S0 - 0.2 && y > S1 + 1)) ? 0.55 : 0)
  writeModel(`models/dresden-hauptbahnhof${detail ? '.detail' : ''}.glb`, 'dresden-hauptbahnhof', [
    { part: M, material: { ...finish('hbf-membrane', 0xeeece6), doubleSided: true, ...(detail ? { floodlight: ([x, y, z]: V3) => (x > 111 && x < 118.5 && z > 22 && z < 24.6 && (Math.abs(y - 15.75) < 3.2 || Math.abs(y + 39.1) < 3.2) ? 1 : 0) } : {}) } },
    { part: S, material: { ...finish('sandstone', 0xd8c4a0), floodlight: lit } },
    { part: W, material: { ...finish('sandstone-old', 0xa08c70), ...(detail ? { floodlight: lit } : {}) } },
    { part: D, material: { ...finish('hbf-steel', 0x7f8280), doubleSided: true, ...(detail ? { floodlight: lit } : {}) } },
    { part: G, material: { ...finish('glass', 0x9fc0cc), roughness: 0.2, opacity: 0.32, doubleSided: true } },
    { part: L, material: windowVariant(1, 0x55636b) },
  ])
}
if (import.meta.main) { buildHauptbahnhof(false); buildHauptbahnhof(true) }
