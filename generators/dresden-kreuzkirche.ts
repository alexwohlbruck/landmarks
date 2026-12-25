/**
 * Kreuzkirche, Dresden: Johann Georg Schmidt, Christian Friedrich Exner and Gottlob August Hoelzer, 1764-1800,
 * on the site of a medieval church; burnt out in 1897 and 1945, exterior restored in the old form.
 *
 * Sources. Plan: OpenStreetMap way 1087238064 and its building:part ways. Heights: GeoSN LoD2 and DOM1 (dl-de/by-2-0), the
 * tower's 92 m as published. Facades: photos on Wikimedia Commons by Gerd Eichmann, Chris06, Ad Meskens, Derbrauni, Jörg Blobelt
 * and others, listed in the catalog entry.
 * Measured: outline, eaves, ridge, tower stages, ball and cross. Interpolated from photos: sills, capitals, ledges, openings.
 * Assumed: the north side mirrors the south (the plan supports it; no photo of it was found). Invented: which stones are dark or new,
 * and the clocks' time. At night only the crosses in the belfry's openings are lit, as in photos of 2005 and 2014.
 *
 *   bun generators/dresden-kreuzkirche.ts
 */
import { Part, type V3 } from './mesh'
import { PALETTE, finish } from './palette'
import { archShape, discShape, face, offsetLine, poly, rectShape, writeModel, type Face, type Open, type XY } from './dresden-semperoper'
import { softKit } from './dresden-kunstakademie'

// Heights: z = metres a.s.l. less 113.72, the lowest map terrain under the outline; the street lies at about 0.05
const Z = { pl: 2.1, cap: 14.9, arc: 16.8, cor: 19.4, cu: 20.8, att: 24.9, wr: 26.2, ridge: 36.9 }
const T: XY = [-22.2, 0] // the tower's axis
const ST1 = { base: 25.9, cap: 37.6, arc: 39.0, cor: 41.5, cu: 42.4 }
const CL = { c: 45.3, cor: 48.3, ped: 50.0 }
const BE = { sill: 51.3, spring: 56.8, cap: 58.9, arc: 60.2, cor: 61.9 }
const LA = { base: 63.4, oval: 66.7, cor: 68.7, dome: 73.0 }

const my = ([x, y]: XY): XY => [x, -y]
const closeRing = (h: XY[]): XY[] => [...h, ...[...h].reverse().map(my)]
/** Southern half of the walls' line, west to east; `portico` false runs straight past the side portals. */
const WALL: XY[] = [[-31.1, -2.5], [-30.45, -3.3], [-30.9, -4.7], [-29.75, -6.8], [-27.6, -9.0], [-27.6, -19.54], [22.5, -19.54], [22.8, -18.5], [23.45, -17.3], [24.35, -16.2], [24.85, -15.2], [28.35, -11.7], [29.4, -9.9], [31.4, -5.2], [32.1, -4.6]]
/** Line of the entablature, breaking forward over pilasters and columns. */
const ENT: XY[] = [[-31.5, -2.6], [-31.05, -3.3], [-31.3, -4.5], [-32.1, -5.6], [-31.3, -7.1], [-29.2, -9.4], [-28.35, -9.4], [-28.35, -11.4], [-27.9, -11.4], [-27.9, -18.0], [-28.35, -18.0], [-28.35, -20.4], [-24.8, -20.4], [-24.8, -19.86], [-19.05, -19.86], [-19.05, -20.4], [-16.4, -20.4], [-16.4, -19.86], [11.5, -19.86], [11.5, -20.4], [14.15, -20.4], [14.15, -19.86], [20.0, -19.86], [20.0, -20.4], [22.95, -20.4], [23.15, -18.6], [23.75, -17.45], [24.7, -16.4], [25.2, -15.35], [27.9, -12.65], [28.4, -13.05], [30.45, -10.0], [29.95, -9.55], [31.55, -5.8], [32.3, -5.35], [33.65, -5.35], [33.95, -3.1], [32.6, -2.9]]

export function buildKreuzkirche(detail: boolean, log = false) {
  /** S weathered sandstone, D blackened stone, P new pale stone, C patina copper, W glass, G gold */
  const S = new Part(), D = new Part(), P = new Part(), C = new Part(), W = new Part(), G = new Part()
  const all = [S, D, P, C, W, G]
  let last = 0
  const mark = (n: string) => { const t = all.reduce((s: number, p: Part) => s + p.triangles, 0); if (log) console.log(`  ${n}: ${t - last}`); last = t }
  const { K, fpoly, wall, cap, prism, extrude, lathe, lump, finial, limb, fbox, run, archBand, rectW, arch, sq, segm } = softKit(detail, { D, R: C, W })
  let seed = 11
  const rnd = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647 }
  const pick = <X,>(a: X[]): X => a[Math.min(a.length - 1, Math.floor(rnd() * a.length))]

  /** The wall face from a to b on the south (g = -1) or, mirrored, the north side (g = 1). */
  const mk = (g: number, a: XY, b: XY): Face => (g < 0 ? face(a, b) : face(my(b), my(a)))
  /** Station along such a face of the point t metres from a. */
  const at = (g: number, F: Face, t: number) => (g < 0 ? t : F.L - t)
  const both = (f: (g: number) => void) => { f(-1); f(1) }

  /** Odd stones on a wall in clusters of a few courses that shift sideways, clear of the boxes in `keep`. */
  const odd = (part: Part, F: Face, s0: number, s1: number, z0: number, z1: number, p: number, keep: number[][] = [], d = 0.065) => {
    if (!detail) return
    const n = Math.max(1, Math.round((z1 - z0) / 0.62)), c = (z1 - z0) / n; let on = 0, x = 0
    for (let k = 0; k < n; k++) {
      if (rnd() >= (on === 0 ? p : on < 4 ? 0.55 : 0)) { on = 0; continue }
      const l = Math.min(s1 - s0, 0.55 + 1.15 * rnd()), free = s1 - s0 - l
      x = on ? Math.max(0, Math.min(free, x + (rnd() - 0.5) * 1.6)) : free * rnd(); on++
      const a = s0 + x, b = a + l, h0 = z0 + k * c, h1 = z0 + (k + 1) * c
      if (keep.some(([u0, u1, v0, v1]: number[]) => a < u1 && b > u0 && h0 < v1 && h1 > v0)) continue
      fpoly(part, F, [[a, h0], [b, h0], [b, h1], [a, h1]], d)
    }
  }
  /** Several columns of odd stones across a wide wall. */
  const oddW = (F: Face, s0: number, s1: number, z0: number, z1: number, keep: number[][], tones: Array<[Part, number]>) => {
    const n = Math.max(1, Math.round((s1 - s0) / 2.4)), w = (s1 - s0) / n
    for (let i = 0; i < n; i++) { const [t, p] = tones[i % tones.length]; odd(t, F, s0 + i * w + 0.05, s0 + (i + 1) * w - 0.05, z0, z1, p, keep) }
  }
  /** Window bars: `nx` lights wide, `nz` high, pale stone. */
  const grid = (F: Face, c: number, w: number, z0: number, z1: number, nx: number, nz: number, d: number, head = 0) => {
    if (!detail) return
    for (let i = 1; i < nx; i++) { const s = c - w / 2 + (w * i) / nx; fpoly(P, F, rectShape(s, 0.15, z0, z1 - head * 0.25), d + 0.07) }
    for (let k = 1; k < nz; k++) { const h = z0 + ((z1 - head * 0.4 - z0) * k) / nz; fpoly(P, F, rectShape(c, w, h - 0.07, h + 0.07), d + 0.12) }
  }
  /** A flat strip following a segmental head. */
  const headBand = (part: Part, F: Face, c: number, w: number, z1: number, rise: number, R: number, d: number, lift = 0) => {
    const n = detail ? 6 : 3, q = (e: number, i: number): XY => { const u = -1 + (2 * i) / n; return [c + u * (w / 2 + e), z1 + lift + e - rise * u * u] }
    const pts: XY[] = []; for (let i = 0; i <= n; i++) pts.push(q(0, i)); for (let i = n; i >= 0; i--) pts.push(q(R, i))
    if (detail) extrude(part, F, pts, 0, d, { back: false }); else fpoly(part, F, pts, Math.max(0.16, d * 0.5))
  }
  const HW = 2.3 // width of the great windows
  /** The two tall windows of a bay with frames, sills, panel and hoods; returns openings and boxes to keep clear. */
  const bayOpens = (c: number, lower: 'win' | 'door' | 'none', w = HW): { opens: Open[]; keep: number[][] } => {
    const opens = [segm(c, w, 9.4, 14.6, 0.75, 0.45, W)]
    if (lower === 'win') opens.push(segm(c, w, 2.5, 6.1, 0.4, 0.45, W))
    if (lower === 'door') opens.push(segm(c, 2.2, 0.55, 5.8, 0.5, 0.6, D))
    return { opens, keep: [[c - w / 2 - 0.55, c + w / 2 + 0.55, 7.3, 15.5], [c - w / 2 - 0.7, c + w / 2 + 0.7, 0, 7.4]] }
  }
  const bayTrim = (F: Face, c: number, lower: 'win' | 'door' | 'none', w = HW) => {
    headBand(S, F, c, w, 14.6, 0.75, 0.32, 0.14)
    headBand(S, F, c, w + 0.9, 15.0, 0.95, 0.34, 0.45)
    if (detail) for (const g of [-1, 1]) { fbox(S, F, c + g * (w / 2 + 0.16) - 0.16, c + g * (w / 2 + 0.16) + 0.16, 9.4, 13.8, 0, 0.14, 'kb'); fbox(S, F, c + g * (w / 2 + 0.42) - 0.12, c + g * (w / 2 + 0.42) + 0.12, 9.35, 9.8, 0, 0.3, 'kb') }
    fbox(D, F, c - w / 2 - 0.65, c + w / 2 + 0.65, 9.05, 9.36, 0, 0.45, 'k')
    if (detail) { fbox(S, F, c - 1.25, c + 1.25, 7.65, 8.75, 0, 0.13, 'k'); extrude(S, F, [[c - 0.17, 14.45], [c + 0.17, 14.45], [c + 0.24, 15.1], [c - 0.24, 15.1]], 0, 0.3, { back: false }) }
    grid(F, c, w, 9.4, 14.6, 3, 5, -0.45, 0.75)
    if (lower === 'none') return
    fbox(D, F, c - w / 2 - 0.7, c + w / 2 + 0.7, 6.95, 7.3, 0, 0.55, 'k')
    if (lower === 'win') {
      headBand(S, F, c, w, 6.1, 0.4, 0.3, 0.14); grid(F, c, w, 2.5, 6.1, 3, 4, -0.45, 0.4)
      if (detail) for (const g of [-1, 1]) { fbox(S, F, c + g * (w / 2 + 0.15) - 0.15, c + g * (w / 2 + 0.15) + 0.15, 2.5, 5.7, 0, 0.14, 'kb'); extrude(S, F, discShape(c + g * (w / 2 + 0.6), 2.95, 0.34, 8), 0, 0.14, { back: false }) }
    } else {
      headBand(S, F, c, 2.2, 5.8, 0.5, 0.45, 0.3)
      if (detail) {
        for (const g of [-1, 1]) { fbox(S, F, c + g * 1.33 - 0.23, c + g * 1.33 + 0.23, 0.5, 5.3, 0, 0.3, 'kb'); fbox(D, F, c + g * 0.52 - 0.4, c + g * 0.52 + 0.4, 0.9, 3.9, -0.6, -0.5, 'k') }
        lump(S, ...(F.P(c, 6.45, 0.2) as V3), 0.5, 0.3, 0.4, 0)
        fpoly(W, F, segm(c, 1.9, 4.35, 5.65, 0.45).shape, -0.53)
      }
    }
  }
  /** Attic window over a bay. */
  const atticTrim = (F: Face, c: number, w: number) => { headBand(S, F, c, w, 23.6, 0.55, 0.3, 0.12); grid(F, c, w, 21.35, 23.6, 3, 3, -0.4, 0.55) }

  /** A volute capital on a pilaster, w wide, standing d out of the wall. */
  const pilCap = (F: Face, s: number, w: number, z0: number, z1: number, d: number, part: Part = S) => {
    const h = z1 - z0
    if (!detail) { fbox(part, F, s - w / 2 - 0.12, s + w / 2 + 0.12, z0 + h * 0.35, z1, 0, d + 0.16, 'kt'); return }
    fbox(part, F, s - w / 2 - 0.1, s + w / 2 + 0.1, z0 - 0.12, z0 + 0.06, 0, d + 0.1, 'k')
    for (const g of [-1, 0, 1]) lump(part, ...(F.P(s + g * w * 0.32, z0 + h * 0.3, d + 0.05) as V3), 0.15, w * 0.185, h * 0.28, Math.atan2(F.o[1], F.o[0]), 5)
    for (const g of [-1, 1]) extrude(part, F, discShape(s + g * (w / 2 - 0.02), z1 - h * 0.32, h * 0.21, 6), 0.05, d + 0.26, { back: false })
    fbox(part, F, s - w / 2 - 0.04, s + w / 2 + 0.04, z0 + 0.06, z1 - h * 0.26, 0, d + 0.06, 'kb'); fbox(D, F, s - w / 2 - 0.08, s + w / 2 + 0.08, z1 - h * 0.26, z1 - h * 0.14, 0, d + 0.1, 'kb')
    fbox(part, F, s - w / 2 - 0.2, s + w / 2 + 0.2, z1 - h * 0.14, z1, 0, d + 0.24, 'k')
  }
  /** Giant pilaster: side strips, shaft, dark base and capital, with some odd stones. */
  const pil = (F: Face, s: number, w: number, z0: number, z1: number, d = 0.5, capH = 1.9, o: { side?: number; p?: number } = {}) => {
    const t = S, sd = o.side ?? 0.42
    if (sd > 0 && detail) fbox(t, F, s - w / 2 - sd, s + w / 2 + sd, z0, z1, 0, d * 0.45, 'kbt')
    fbox(t, F, s - w / 2, s + w / 2, z0, z1, 0, d, 'kbt')
    pilCap(F, s, w, z1 - capH, z1, d, t)
    if (detail) { fbox(D, F, s - w / 2 - 0.16, s + w / 2 + 0.16, z0, z0 + 0.42, 0, d + 0.17, 'kb'); odd(D, F, s - w / 2 + 0.12, s + w / 2 - 0.12, z0 + 0.6, z1 - capH - 0.2, o.p ?? 0.07, [], d + 0.065); if (w > 1) odd(P, F, s - w / 2 + 0.36, s + w / 2 - 0.36, z0 + 0.6, z1 - capH - 0.2, 0.05, [], d + 0.13) }
  }
  /** A giant column built of drums in mixed tones. */
  const col = (cx: number, cy: number, r: number, z0: number, z1: number, capH: number, rot: number, tones: Part[], n = 8) => {
    const zc = z1 - capH, rr = (z: number) => r * (1 - 0.14 * Math.max(0, (z - z0) / (zc - z0)) ** 1.6)
    if (!detail) { lathe(tones[0], cx, cy, [[r, z0], [r * 0.88, zc + capH * 0.3]], r < 0.5 ? 5 : 6, { top: false }); lathe(tones[0], cx, cy, [[r * 0.88, zc + capH * 0.1], [r * 1.35, z1]], 4, { top: false, rot, ph: Math.PI / 4 }); return }
    lathe(D, cx, cy, [[r * 1.32, z0], [r * 1.32, z0 + r * 0.4], ...(r < 0.6 ? [] : [[r * 1.1, z0 + r * 0.55] as XY]), [r * 1.18, z0 + r * 0.75], [r, z0 + r * 0.95]], n, { top: false })
    let z = z0 + r * 0.95
    while (z < zc - 0.01) { let e = z + (zc - z0) * (0.07 + 0.16 * rnd()); if (zc - e < (zc - z0) * 0.08) e = zc; lathe(pick(tones), cx, cy, [[rr(z), z], [rr(e), e]], n, { top: false }); z = e }
    const q = r * 0.86; lathe(tones[0], cx, cy, [[q * 0.98, zc - 0.1], [q * 1.12, zc + 0.02], [q, zc + 0.1], [q * 1.34, zc + capH * 0.42]], n); lathe(D, cx, cy, [[q * 1.02, zc + capH * 0.36], [q * 1.32, zc + capH * 0.86]], n, { top: false })
    for (let i = 0; i < 4; i++) { const a = rot + Math.PI / 4 + (i * Math.PI) / 2, x = cx + Math.cos(a) * r * 1.22, y = cy + Math.sin(a) * r * 1.22; lump(tones[0], x, y, z1 - capH * 0.34, r * 0.42, r * 0.26, capH * 0.2, a, 6) }
    lathe(tones[0], cx, cy, [[r * 1.62, z1 - capH * 0.14], [r * 1.62, z1 + 0.08]], 4, { bottom: true, rot, ph: Math.PI / 4 })
  }

  // ================= profiles =================
  const entab = (z0: number, z1: number, out: number, inn: number): XY[] => { const h = z1 - z0; return detail
    ? [[0, z0 + h * 0.35], [0, z0 + h * 0.62], [out * 0.35, z0 + h * 0.74], [out * 0.4, z0 + h * 0.8], [out * 0.92, z0 + h * 0.84], [out, z0 + h * 0.96]]
    : [[-inn, z0], [0, z0], [0, z0 + h * 0.62], [out, z0 + h * 0.86], [out, z1]] }
  /** Architrave and the dark ledge over it, drawn apart from the frieze. */
  const archit = (part: Part, ln: XY[], z0: number, z1: number, inn: number, o: { closed?: boolean; ends?: boolean }) => { if (!detail) return; const h = z1 - z0; run(part, ln, [[-inn, z0], [0, z0], [0, z0 + h * 0.2]], o); run(D, ln, [[0, z0 + h * 0.2], [0.17, z0 + h * 0.23], [0.17, z0 + h * 0.32], [0, z0 + h * 0.35]], o) }
  const gutter = (z1: number, h: number, out: number): XY[] => detail ? [[out, z1 - h * 0.04], [out + 0.05, z1 - h * 0.04], [out + 0.05, z1], [out - 0.1, z1 + 0.03]] : []

  // ================= the body =================
  const WR = closeRing(WALL), ER = closeRing(ENT)
  const E = (i: number): [XY, XY] => [WALL[i], WALL[i + 1]]
  const top = Z.arc + 0.35
  const plainWall = (g: number, i: number, tones: Array<[Part, number]> = [[D, 0.25], [P, 0.06]]) => { const F = mk(g, ...E(i)); rectW(S, F, 0, F.L, 0, top); if (F.L > 0.9) oddW(F, 0.13, F.L - 0.13, 2.3, 16.5, [], tones) }
  { // the west portal bay
    const F = face([WALL[0][0], 2.5], WALL[0]), c = 2.5
    rectW(S, F, 0, F.L, 0, top, [sq(c, 3.4, 0.6, 8.2, 0.7, D), { shape: discShape(c, 13.4, 1.35, detail ? 14 : 8), depth: 0.5, back: W }])
    if (detail) { oddW(F, 0.13, F.L - 0.13, 2.3, 16.5, [[c - 2.5, c + 2.5, 0, 12], [c - 2.3, c + 2.3, 11, 16.2]], [[D, 0.5], [P, 0.5], [D, 0.5]]) }
    for (const g of [-1, 1]) {
      fbox(S, F, c + g * 1.95 - 0.25, c + g * 1.95 + 0.25, 0.5, 8.2, 0, 0.3, 'kb')
      if (detail) { fbox(S, F, c + g * 2.2 - 0.2, c + g * 2.2 + 0.2, 7.0, 9.1, 0, 0.65, 'k'); fbox(D, F, c + g * 0.82 - 0.66, c + g * 0.82 + 0.66, 1.0, 5.2, -0.7, -0.6, 'k'); extrude(S, F, discShape(c + g * 2.0, 13.9, 0.36, 8), 0, 0.42, { back: false }) }
      fbox(D, F, c + g * 1.95 - 0.55, c + g * 1.95 + 0.55, 9.1, 9.55, 0, 0.95, 'k')
    }
    if (detail) { fpoly(W, F, rectShape(c, 3.1, 5.5, 8.0), -0.63); grid(F, c, 3.1, 5.5, 8.0, 5, 3, -0.63) }
    fbox(S, F, c - 2.2, c + 2.2, 8.2, 9.1, 0, 0.35, 'kb')
    const seg = (R: number, n: number): XY[] => Array.from({ length: n + 1 }, (_: unknown, i: number): XY => [c + R * Math.cos((Math.PI * i) / n), 9.55 + R * 0.95 * Math.sin((Math.PI * i) / n)])
    const n = detail ? 8 : 4; extrude(D, F, [...seg(1.95, n), ...seg(1.5, n).reverse()], 0, 0.95, { back: false }); fpoly(S, F, seg(1.5, n), 0.3)
    if (detail) { lump(P, ...(F.P(c, 10.2, 0.35) as V3), 0.3, 0.62, 0.7, 0, 8, 4); for (const g of [-1, 1]) lump(S, ...(F.P(c + g * 0.95, 9.95, 0.3) as V3), 0.25, 0.4, 0.4, 0) }
    const ring = (r0: number, r1: number, d: number, part: Part, a0 = 0, a1 = 2) => { const m = detail ? 14 : 8; for (let i = 0; i < m; i++) { const p = (r: number, k: number): XY => { const a = Math.PI * (a0 + ((a1 - a0) * k) / m); return [c + r * Math.cos(a), 13.4 + r * Math.sin(a)] }; const q = [p(r0, i), p(r1, i), p(r1, i + 1), p(r0, i + 1)]; if (detail) extrude(part, F, q, 0, d, { back: false }); else fpoly(part, F, q, 0.16) } }
    ring(1.35, 1.85, 0.22, S); if (detail) ring(2.05, 2.5, 0.42, S, 0.08, 0.92)
    grid(F, c, 2.4, 12.2, 14.6, 4, 4, -0.5)
    for (let k = 0; k < (detail ? 3 : 1); k++) K.fbox(S, F, c - 2.5 + k * 0.2, c + 2.5 - k * 0.2, 0, detail ? 0.18 * (k + 1) : 0.54, 0, detail ? 1.75 - k * 0.38 : 1.5, 'kb')
  }
  both((g: number) => {
    plainWall(g, 0); plainWall(g, 1); plainWall(g, 2, [[D, 0.8], [P, 0.25]]); plainWall(g, 3, [[D, 0.8], [P, 0.25]])
    { // west wing: side door under a window
      const F = mk(g, ...E(4)), c = at(g, F, 6.4), b = bayOpens(c, 'door'); rectW(S, F, 0, F.L, 0, top, b.opens); bayTrim(F, c, 'door')
      pil(F, at(g, F, 1.35), 1.1, Z.pl, Z.arc, 0.5, 1.9, { side: 0.3, p: 0.5 }); pil(F, at(g, F, 9.35), 1.3, Z.pl, Z.arc, 0.5, 1.9, { side: 0.3, p: 0.5 })
      oddW(F, 0.13, F.L - 0.13, 2.3, 16.5, [...b.keep, [at(g, F, 1.35) - 0.9, at(g, F, 1.35) + 0.9, 0, 20], [at(g, F, 9.35) - 1, at(g, F, 9.35) + 1, 0, 20]], [[D, 0.95], [P, 0.45], [D, 0.8]])
      for (let k = 0; k < (detail ? 3 : 1); k++) K.fbox(S, F, c - 2.6 + k * 0.35, c + 2.6 - k * 0.35, 0, detail ? 0.18 * (k + 1) : 0.54, 0, detail ? 2.1 - k * 0.45 : 1.6, 'kb')
    }
    { // the long side, straight behind the portico too
      const x0 = WALL[5][0], X = (x: number) => x - x0
      const parts: Array<{ a: number; b: number; bays: number[]; pil: number[] }> = [{ a: -27.6, b: -8.05, bays: [-21.9, -13.1], pil: [-26.2, -17.72] }, { a: 3.4, b: 22.5, bays: [8.15, 17.05], pil: [12.85, 21.35] }]
      for (const p of parts) {
        const F = mk(g, [p.a, -19.54], [p.b, -19.54]), s = (x: number) => at(g, F, X(x) - X(p.a)), keep: number[][] = [], opens: Open[] = []
        for (const x of p.bays) { const b = bayOpens(s(x), 'win'); opens.push(...b.opens); keep.push(...b.keep) }
        rectW(S, F, 0, F.L, 0, top, opens)
        for (const x of p.bays) bayTrim(F, s(x), 'win')
        for (const x of p.pil) { pil(F, s(x), 1.35, Z.pl, Z.arc); keep.push([s(x) - 1.15, s(x) + 1.15, 0, 20]) }
        oddW(F, 0.13, F.L - 0.13, 2.3, 16.5, keep, [[D, 0.05], [P, 0.06], [D, 0.04]])
      }
    }
    { // side portal: a pedimented portico of coupled columns
      const F = mk(g, [-8.05, -22.1], [3.4, -22.1]), c = at(g, F, 5.75), b = bayOpens(c, 'none', 2.1)
      rectW(S, F, 0, F.L, 0, top, [...b.opens, sq(c, 2.4, 0.55, 6.0, 0.6, D)]); bayTrim(F, c, 'none', 2.1)
      for (const [p, q] of [[[-8.05, -19.54], [-8.05, -22.1]], [[3.4, -22.1], [3.4, -19.54]]] as Array<[XY, XY]>) { const Q = mk(g, p, q); rectW(S, Q, 0, Q.L, 0, top) }
      headBand(D, F, c, 2.9, 8.35, 1.0, 0.3, 0.5); fbox(S, F, c - 1.75, c + 1.75, 6.0, 6.9, 0, 0.3, 'k')
      if (detail) {
        for (const e of [-1, 1]) { fbox(S, F, c + e * 1.42 - 0.22, c + e * 1.42 + 0.22, 0.5, 6.0, 0, 0.25, 'kb'); fbox(D, F, c + e * 1.7 - 0.45, c + e * 1.7 + 0.45, 7.05, 7.35, 0, 0.6, 'k'); fbox(D, F, c + e * 0.57 - 0.45, c + e * 0.57 + 0.45, 0.9, 4.2, -0.6, -0.5, 'k') }
        lump(P, ...(F.P(c, 7.35, 0.2) as V3), 0.5, 0.25, 0.42, 0); fpoly(W, F, rectShape(c, 2.1, 4.5, 5.8), -0.53)
        oddW(F, 0.13, F.L - 0.13, 2.3, 16.5, [[c - 2.4, c + 2.4, 0, 16]], [[D, 0.4], [P, 0.1], [D, 0.4]])
      }
      for (let k = 0; k < (detail ? 3 : 1); k++) K.fbox(S, F, c - 2.75, c + 2.75, 0, detail ? 0.18 * (k + 1) : 0.54, 0, detail ? 1.6 - k * 0.4 : 1.3, 'kb')
      for (const [x, y] of [[-8.35, -20.25], [-8.35, -22.35], [-6.13, -22.35], [1.4, -22.35], [3.65, -22.35], [3.65, -20.25]] as XY[]) col(x, -g * y, 0.62, Z.pl, Z.arc, 1.9, 0, rnd() < 0.5 ? [D, D, D, S] : [D, D, D, D, S])
      // entablature, pediment and roof
      const ln: XY[] = [[-9.6, -19.4], [-9.6, -23.1], [4.9, -23.1], [4.9, -19.4]], L = g < 0 ? ln : [...ln].reverse().map(my)
      archit(S, L, Z.arc, Z.cor, 0.9, { ends: false }); run(S, L, entab(Z.arc, Z.cor, 0.75, 0.9), { ends: false }); run(D, L, gutter(Z.cor, Z.cor - Z.arc, 0.75), { ends: false })
      const H = mk(g, [-9.6, -23.1], [4.9, -23.1]), m = 7.25, ez = Z.cor, rz = 22.55, e = 0.8
      fpoly(S, H, [[-0.7, ez - 0.1], [15.2, ez - 0.1], [15.2, ez + 0.3], [m, rz + 0.25], [-0.7, ez + 0.3]], -0.25)
      if (detail) { extrude(S, H, segm(m, 2.0, ez + 0.15, ez + 1.45, 0.7).shape, -0.25, -0.1, { back: false }); fpoly(W, H, segm(m, 1.6, ez + 0.2, ez + 1.25, 0.6).shape, -0.03) }
      { const z = ez + (detail ? 0.03 : 0), o = detail ? 0.65 : 0.75; poly(C, [H.P(-o, z, o), H.P(14.5 + o, z, o), H.P(14.5 + o, z, -0.3), H.P(-o, z, -0.3)], [0, 0, 1]) } // ledge under the tympanum
      const chev: XY[] = [[-e, ez], [m, rz], [14.5 + e, ez], [14.5 + e, ez + 0.5], [m, rz + 0.55], [-e, ez + 0.5]]
      const deep = -0.4
      for (const k of [0, 1]) extrude(S, H, k ? [chev[1], chev[2], chev[3], chev[4]] : [chev[0], chev[1], chev[4], chev[5]], deep, e, {}) // raking cornice
      if (detail) { for (const k of [-1, 1]) for (let i = 1; i < 9; i++) { const s = m + k * i * 0.8, h = rz - (Math.abs(s - m) * (rz - ez)) / (m + e); fbox(S, H, s - 0.15, s + 0.15, h - 0.42, h - 0.02, -0.25, 0.35, 'k') }
        for (const [a, b2] of [[ln[0], ln[1]], [ln[1], ln[2]], [ln[2], ln[3]]] as Array<[XY, XY]>) { const Q = mk(g, a, b2), k = Math.round(Q.L / 0.75); for (let i = 0; i < k; i++) { const s = ((i + 0.5) * Q.L) / k; fbox(S, Q, s - 0.15, s + 0.15, Z.arc + 1.72, Z.arc + (Z.cor - Z.arc) * 0.85, 0, 0.6, 'kt') } } }
      const y0 = 23.1 + e, y1 = 19.0, q = (x: number, y: number, z: number): V3 => [x, g * y, z], xm = -2.35
      for (const k of [-1, 1]) poly(C, [q(xm, y0, rz + 0.6), q(xm + k * (m + e), y0, ez + 0.55), q(xm + k * (m + e), y1, ez + 0.55), q(xm, y1, rz + 0.6)], [k * 0.4, 0, 1])
      for (const k of [-1, 1]) { const x = xm + k * (m + e); poly(D, [q(x, y0 - 1.2, ez), q(x, y1, ez), q(x, y1, ez + 0.55), q(x, y0 - 1.2, ez + 0.55)], [k, 0, 0]) }
      poly(D, [q(xm, y0, rz + 0.55), q(xm, y0, rz + 0.6), q(xm + m + e, y0, ez + 0.55), q(xm + m + e, y0, ez + 0.5)], [0, g, 0]); poly(D, [q(xm, y0, rz + 0.55), q(xm, y0, rz + 0.6), q(xm - m - e, y0, ez + 0.55), q(xm - m - e, y0, ez + 0.5)], [0, g, 0])
    }
    for (const i of [6, 7, 8, 9]) plainWall(g, i, [[D, 0.04], [P, 0.05]])
    for (const i of [10, 12]) { const F = mk(g, ...E(i)), c = F.L / 2, b = bayOpens(c, 'win', 2.1); rectW(S, F, 0, F.L, 0, top, b.opens); bayTrim(F, c, 'win', 2.1); oddW(F, 0.13, F.L - 0.13, 2.3, 16.5, b.keep, [[D, 0.04], [P, 0.05]]) }
    { const F = mk(g, ...E(11)); rectW(S, F, 0, F.L, 0, top); pil(F, F.L / 2, 1.3, Z.pl, Z.arc, 0.6, 1.9, { side: 0.3 }) }
    { const F = mk(g, [24.1, -16.75], [25.15, -15.5]); pil(F, F.L / 2, 0.75, Z.pl, Z.arc, 0.15, 1.9, { side: 0.2 }) }
    plainWall(g, 13)
    col(32.75, g * 4.1, 0.62, Z.pl, Z.arc, 1.9, 0, [S, S, S, D])
    { const F = mk(g, [32.1, -5.15], [32.1, -3.0]); fbox(S, F, 0, F.L, Z.pl, Z.arc, -0.5, 0.18, 'kbt') }
    { const c2: XY[] = [[-29.15, -8.1], [-30.73, -6.08]]; for (const [x, y] of c2) col(x, -g * y, 0.63, Z.pl, Z.arc, 1.9, (g * -45 * Math.PI) / 180, [D, D, D, S]) }
  })
  { // the east portal
    const F = face(WALL[14], my(WALL[14])), c = F.L / 2
    const win: Open = segm(c, 2.2, 9.4, 14.6, 0.75, 0.45, W)
    rectW(S, F, 0, F.L, 0, top, [win, sq(c, 2.5, 1.45, 7.0, 0.6, D)]); bayTrim(F, c, 'none', 2.2); headBand(D, F, c, 2.7, 9.0, 0.95, 0.28, 0.5); fbox(S, F, c - 1.8, c + 1.8, 7.0, 7.7, 0, 0.3, 'k')
    if (detail) { for (const e of [-1, 1]) { fbox(S, F, c + e * 1.5 - 0.25, c + e * 1.5 + 0.25, 1.4, 7.0, 0, 0.25, 'kb'); fbox(D, F, c + e * 1.75 - 0.4, c + e * 1.75 + 0.4, 7.75, 8.05, 0, 0.55, 'k'); fbox(D, F, c + e * 0.6 - 0.47, c + e * 0.6 + 0.47, 1.8, 5.0, -0.6, -0.5, 'k') } fpoly(W, F, rectShape(c, 2.2, 5.4, 6.8), -0.53); lump(P, ...(F.P(c, 8.2, 0.2) as V3), 0.25, 0.5, 0.42, 0)
      oddW(F, 0.13, F.L - 0.13, 2.3, 16.5, [[c - 2.3, c + 2.3, 0, 16]], [[D, 0.3], [P, 0.1]]) }
    const n = detail ? 8 : 2, m = detail ? 9 : 5
    for (let k = 0; k < n; k++) { const h = (1.44 * (k + 1)) / n, r = 4.75 - (k * 2.45) / n - (n === 2 ? 0.6 : 0); const pts: XY[] = Array.from({ length: m + 1 }, (_: unknown, i: number): XY => { const a = -Math.PI / 2 + (Math.PI * i) / m; return [32.0 + Math.max(0, r * Math.cos(a)), r * 0.98 * Math.sin(a)] }); run(S, pts, [[0, k ? (1.44 * k) / n : 0], [0, h]], { ends: false }); if (k === n - 1) cap(S, pts, h); else { const r2 = 4.75 - ((k + 1) * 2.45) / n - (n === 2 ? 0.6 : 0); for (let i = 0; i < m; i++) { const s = r2 / r, a = pts[i], b = pts[i + 1], f = (p: XY): XY => [32.0 + (p[0] - 32.0) * s, p[1] * s]; poly(S, [[...a, h], [...b, h], [...f(b), h], [...f(a), h]] as V3[], [0, 0, 1]) } } }
  }
  mark('walls')

  // plinth, broken at the doors
  both((g: number) => {
    const Q = (l: XY[]) => (g < 0 ? l : [...l].reverse().map(my))
    const prof: XY[] = detail ? [[0.12, 0], [0.12, 0.7], [0, 0.8], [0, Z.pl - 0.25], [0.06, Z.pl - 0.2], [0.06, Z.pl], [-0.85, Z.pl]] : [[0.05, 0], [0.05, Z.pl], [-0.85, Z.pl]]
    const lines: XY[][] = [
      [[-31.0, -2.55], [-31.5, -2.6], [-31.05, -3.3], [-31.3, -4.5], [-32.1, -5.6], [-31.3, -7.1], [-29.2, -9.4], [-28.35, -9.4], [-28.35, -11.4], [-27.9, -11.4], [-27.9, -13.55], [-27.5, -13.55]],
      [[-27.5, -17.25], [-27.9, -17.25], [-27.9, -18.0], [-28.35, -18.0], [-28.35, -20.4], [-24.8, -20.4], [-24.8, -19.86], [-19.05, -19.86], [-19.05, -20.4], [-16.4, -20.4], [-16.4, -19.86], [-9.3, -19.86], [-9.3, -23.25], [-5.2, -23.25], [-5.2, -22.0]],
      [[0.55, -22.0], [0.55, -23.25], [4.6, -23.25], [4.6, -19.86], [11.5, -19.86], [11.5, -20.4], [14.15, -20.4], [14.15, -19.86], [20.0, -19.86], [20.0, -20.4], [22.95, -20.4], [23.15, -18.6], [23.75, -17.45], [24.7, -16.4], [25.2, -15.35], [27.9, -12.65], [28.4, -13.05], [30.45, -10.0], [29.95, -9.55], [31.55, -5.8], [32.0, -5.1], [33.75, -5.1], [33.75, -3.1], [32.0, -3.1]],
    ]
    for (const l of lines) run(S, Q(l), prof, { ends: false })
    // tops of the columns' pedestals, deeper than the ledge
    for (const r of [[-9.3, -5.2, 19.6, 23.25], [0.55, 4.6, 19.6, 23.25], [32.0, 33.75, 3.1, 5.1]]) poly(S, [[r[0], g * r[2], Z.pl + 0.0], [r[1], g * r[2], Z.pl], [r[1], g * r[3], Z.pl], [r[0], g * r[3], Z.pl]], [0, 0, 1])
    poly(S, [[-31.05, g * 3.4, Z.pl], [-31.3, g * 4.5, Z.pl], [-32.1, g * 5.6, Z.pl], [-31.3, g * 7.1, Z.pl], [-29.2, g * 9.4, Z.pl], [-27.6, g * 9.0, Z.pl]] as V3[], [0, 0, 1])
  })
  mark('plinth')

  // entablature, copper skirt and attic
  archit(S, ER, Z.arc, Z.cor, 1.3, { closed: true }); run(S, ER, entab(Z.arc, Z.cor, 0.75, 1.3), { closed: true }); run(D, ER, gutter(Z.cor, Z.cor - Z.arc, 0.75), { closed: true })
  run(C, ER, detail ? [[0.65, Z.cor + 0.03], [0.2, Z.cor + 0.25], [-0.45, Z.cor + 0.85], [-1.05, Z.cu]] : [[0.75, Z.cor], [-1.05, Z.cu]], { closed: true })
  if (detail) ER.forEach((a: XY, i: number) => { const F = face(a, ER[(i + 1) % ER.length]); if (F.L > 1.9) { oddW(F, 0.1, F.L - 0.1, Z.arc + 0.95, Z.arc + 1.55, [], [[D, 0.22], [P, 0.16]]); oddW(F, 0.1, F.L - 0.1, Z.arc + 0.04, Z.arc + 0.48, [], [[P, 0.12], [D, 0.12]]) } })
  both((g: number) => { // soffits over the free columns
    const q = (l: XY[]): V3[] => l.map(([x, y]: XY): V3 => [x, -g * y, Z.arc + 0.01])
    poly(S, q([[-31.2, -4.4], [-32.0, -5.6], [-31.2, -7.1], [-29.15, -9.3], [-27.5, -9.2], [-29.6, -6.7], [-30.5, -4.6]]), [0, 0, -1]); poly(S, q([[33.6, -5.3], [33.9, -3.1], [31.9, -2.9], [31.9, -5.3]]), [0, 0, -1])
    const up = (l: XY[]): V3[] => l.map(([x, y]: XY): V3 => [x, -g * y, Z.cu - 0.02])
    poly(C, up([[-30.3, -4.6], [-31.0, -5.6], [-30.45, -6.6], [-28.6, -8.6], [-27.1, -9.0], [-27.0, -8.2], [-29.2, -5.9], [-29.6, -4.7]]), [0, 0, 1]); poly(C, up([[32.9, -4.4], [33.0, -3.9], [31.4, -3.2], [31.2, -5.2]]), [0, 0, 1])
  })
  const AR = offsetLine(WR, -0.35, true), nA = WALL.length
  const AW = (i: number): Face => face(AR[i], AR[(i + 1) % AR.length])
  const z0A = Z.cor + 0.2, zA = Z.att - 0.6
  AR.forEach((_: XY, i: number) => {
    const F = AW(i), south = i < nA - 1, j = south ? i : i === nA - 1 ? 14 : 2 * nA - 2 - i, g = south ? -1 : 1, cs: number[] = []
    if (i === 2 * nA - 1) { rectW(S, F, 0, F.L, z0A, zA + 0.1); if (detail) { fbox(S, F, 0.9, F.L - 0.9, 21.6, 23.8, 0, 0.12, 'k'); oddW(F, 0.1, F.L - 0.1, 21.4, 24.2, [[0.6, F.L - 0.6, 21, 24.2]], [[D, 0.6], [P, 0.4]]) } return }
    if (j === 4) cs.push(at(g, F, 6.1)); if (j === 5) for (const x of [-21.9, -13.1, -2.35, 8.15, 17.05]) cs.push(at(g, F, x + 27.25))
    if (j === 10 || j === 12 || j === 14) cs.push(F.L / 2)
    const w = 2.1
    rectW(S, F, 0, F.L, z0A, zA + 0.1, cs.map((c: number) => segm(c, w, 21.35, 23.6, 0.55, 0.4, W)))
    for (const c of cs) atticTrim(F, c, w)
    const piers = j === 5 ? [1.0, 9.55, 18.6, 31.2, 40.1, 48.6].map((t: number) => at(g, F, t)) : j === 4 ? [1.1, 9.4].map((t: number) => at(g, F, t)) : j === 11 ? [F.L / 2] : []
    for (const s of piers) { const h = j === 11 ? 0.6 : 0.85; K.fbox(S, F, s - h, s + h, z0A, zA + (detail ? 0.112 : 0.28), 0, 0.28, 'kbt'); odd(D, F, s - h + 0.15, s + h - 0.15, 21, zA - 0.1, 0.4, [], 0.28 + 0.065) }
    if (F.L > 1) oddW(F, 0.13, F.L - 0.13, 21.0, zA - 0.1, [...cs.map((c: number) => [c - w / 2 - 0.4, c + w / 2 + 0.4, 20, 25]), ...piers.map((s: number) => [s - 0.95, s + 0.95, 20, 25])], j < 5 ? [[D, 0.6], [P, 0.35]] : [[D, 0.22], [P, 0.08]])
  })
  run(D, AR, detail ? [[-0.05, zA], [0.3, zA + 0.12], [0.3, zA + 0.3], [0.42, zA + 0.36], [0.42, Z.att], [-0.5, Z.att + 0.05]] : [[-0.05, zA], [0.36, zA + 0.3], [0.36, Z.att], [-0.5, Z.att + 0.05]], { closed: true })
  if (detail) run(D, AR, [[0, 20.55], [0.16, 20.6], [0.16, 21.0], [0, 21.15]], { closed: true })
  both((g: number) => { const F = mk(g, [31.95, -5.0], [31.95, -3.2]); K.fbox(S, F, 0, F.L, z0A, Z.att - 0.2, -0.6, 0.75, 'kb'); K.fbox(D, F, -0.15, F.L + 0.15, Z.att - 0.2, Z.att + 0.35, -0.8, 0.95); if (detail) K.fbox(D, F, -0.1, F.L + 0.1, 20.3, 21.0, -0.3, 0.9, 'kb') })
  mark('entablature and attic')

  // ================= roofs =================
  const RR = offsetLine(WR, -0.8, true), rz0 = Z.att + 0.04
  { // west block: a low hipped strip either side of the tower
    both((g: number) => {
      const y1 = 18.74, y0 = 5.4, q = (x: number, y: number, z: number): V3 => [x, g * y, z], xa = -26.8, xr = -22.6, xb = -18.2
      poly(C, [q(xa, y0, rz0), q(xa, y1, rz0), q(xr, y1 - 4, Z.wr), q(xr, y0, Z.wr)], [-0.2, 0, 1]); poly(C, [q(xa, y1, rz0), q(xb, y1, rz0), q(xb, y1 - 4, Z.wr), q(xr, y1 - 4, Z.wr)], [0, 0, 1]); poly(C, [q(xr, y0, Z.wr), q(xr, y1 - 4, Z.wr), q(xb, y1 - 4, Z.wr), q(xb, y0, Z.wr)], [0, 0, 1])
    })
    cap(C, [[-30.45, 2.4], [-30.45, -2.4], [-29.8, -3.35], [-30.2, -4.6], [-29.2, -6.4], [-26.95, -8.6], [-15, -8.6], [-15, 8.6], [-26.95, 8.6], [-29.2, 6.4], [-30.2, 4.6], [-29.8, 3.35]], rz0)
  }
  const A: V3 = [-9.5, 0, Z.ridge], B: V3 = [11.7, 0, Z.ridge]
  const roofRib = (a: V3, b: V3, n: V3) => { if (!detail) return; const d = [b[0] - a[0], b[1] - a[1]], l = Math.hypot(d[0], d[1]), u: XY = [(-d[1] / l) * 0.09, (d[0] / l) * 0.09], t = (p: V3, k: number): V3 => [p[0] + n[0] * 0.1, p[1] + n[1] * 0.1, p[2] + n[2] * 0.1 + k * 0]; for (const s of [-1, 1]) poly(C, [[a[0] + s * u[0], a[1] + s * u[1], a[2]], [b[0] + s * u[0], b[1] + s * u[1], b[2]], t(b, 0), t(a, 0)], [s * u[0] * 8, s * u[1] * 8, 0.7]) }
  both((g: number) => {
    const q = (x: number, y: number, z: number): V3 => [x, g * y, z], up: V3 = [0, 0, 1]
    poly(C, [q(-18.2, 18.74, rz0), q(11.7, 18.74, rz0), B, A], up)
    poly(C, [q(-18.2, 14.74, Z.wr), q(-18.2, 18.74, rz0), A], [-1, 0, 1]); poly(C, [q(-18.2, 0, Z.wr), q(-18.2, 14.74, Z.wr), A], up)
    const fan: V3[] = [q(11.7, 18.74, rz0)]
    for (const [x, y] of RR.slice(6, nA)) fan.push([x, g * Math.abs(y), rz0])
    fan.push([RR[nA - 1][0], 0, rz0])
    for (let i = 0; i < fan.length - 1; i++) poly(C, [fan[i], fan[i + 1], B], up)
    if (detail) {
      const nn: V3 = [0, g * 0.53, 0.85]
      for (let x = -17.1; x < 11.6; x += 1.5) { const t = x < -9.5 ? (x + 18.2) / 8.7 : 1; roofRib(q(x, 18.7, rz0), [x, g * 18.74 * (1 - t), rz0 + (Z.ridge - rz0) * t], nn) }
      for (let i = 0; i < fan.length - 1; i++) { const a = fan[i], b = fan[i + 1], l = Math.hypot(b[0] - a[0], b[1] - a[1]), k = Math.max(1, Math.round(l / 1.9)); for (let j = 0; j < k; j++) { const u = (j + 0.5) / k, p: V3 = [a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u, rz0]; roofRib(p, [p[0] + (B[0] - p[0]) * 0.93, p[1] + (B[1] - p[1]) * 0.93, p[2] + (B[2] - p[2]) * 0.93], [0.4, g * 0.3, 0.85]) } }
    }
    // shed dormers
    for (const [x, y, dx, dy] of [[-12.5, 10.9, 0, 1], [-2.6, 11.2, 0, 1], [7.35, 11.2, 0, 1], [18.5, 9.4, 0.67, 0.74]]) {
      const l = 2.1, F = mk(g, [x + dx * l + dy * 1.1 * -1, -(y + dy * l + dx * 1.1)], [x + dx * l + dy * 1.1, -(y + dy * l - dx * 1.1)])
      const slope = x > 12 ? (Z.ridge - rz0) / 19 : (Z.ridge - rz0) / 18.74, r = x > 12 ? Math.hypot(x + dx * l - 11.7, y + dy * l) : y + dy * l, zb = Z.ridge - slope * r, h = 1.15
      K.fbox(D, F, 0, F.L, zb - 0.9, zb + h, -2.6, 0, 'kbt'); fpoly(W, F, [[0.25, zb + 0.25], [F.L - 0.25, zb + 0.25], [F.L - 0.25, zb + h - 0.15], [0.25, zb + h - 0.15]], 0.07)
      const dz = 4.6 * slope - h, o = 0.07; poly(C, [F.P(-o, zb + h - 0.05, 0.3), F.P(F.L + o, zb + h - 0.05, 0.3), F.P(F.L + o, zb + h + dz * 0.93, -4.4), F.P(-o, zb + h + dz * 0.93, -4.4)], up)
      poly(D, [F.P(-o, zb + h - 0.05, 0.3), F.P(F.L + o, zb + h - 0.05, 0.3), F.P(F.L + o, zb + h - 0.05, 0), F.P(-o, zb + h - 0.05, 0)], [0, 0, -1])
      for (const e of [-1, 1]) { const s = e < 0 ? -o : F.L + o; poly(C, [F.P(s, zb + h - 0.05, 0.3), F.P(s, zb + h - 0.45, 0.3), F.P(s, zb + h - 0.6 + dz * 0.93, -4.4), F.P(s, zb + h + dz * 0.93, -4.4)], [F.t[0] * e, F.t[1] * e, 0]) }
      poly(C, [F.P(-o, zb + h - 0.45, 0.3), F.P(F.L + o, zb + h - 0.45, 0.3), F.P(F.L + o, zb + h - 0.05, 0.3), F.P(-o, zb + h - 0.05, 0.3)], F.N)
    }
  })
  { // the round-headed east dormer and the flue
    const F = face([24.6, -1.25], [24.6, 1.25]), zb = 29.0, sp = 30.3
    const shp = archShape(1.25, 2.5, zb, sp, detail ? 8 : 4)
    extrude(C, F, shp, -5.8, 0, { back: false }); fpoly(D, F, discShape(1.25, sp + 0.05, 0.95, detail ? 12 : 8), 0.08); fpoly(W, F, discShape(1.25, sp + 0.05, 0.72, detail ? 12 : 8), 0.15)
    if (detail) for (let i = 0; i < 8; i++) { const q = (R: number, k: number): XY => { const a = (Math.PI * k) / 8; return [1.25 + R * Math.cos(a), sp + R * Math.sin(a)] }; extrude(D, F, [q(1.0, i), q(1.32, i), q(1.32, i + 1), q(1.0, i + 1)], -0.1, 0.3) }
    lathe(D, 24.4, -4.4, [[0.6, 28.2], [0.6, 30.5]], detail ? 10 : 6)
  }
  mark('roof')

  // ================= the tower =================
  /** Closed ring from a first quadrant line running from the +x to the +y side. */
  const quad = (q: XY[], c: XY = T, east: XY[] = q): XY[] => { const r = [...q].reverse(); return [...east.map(([u, v]: XY): XY => [c[0] + u, c[1] + v]), ...r.map(([u, v]: XY): XY => [c[0] - u, c[1] + v]), ...q.map(([u, v]: XY): XY => [c[0] - u, c[1] - v]), ...[...east].reverse().map(([u, v]: XY): XY => [c[0] + u, c[1] - v])] }
  /** Smoothly shaded loft of a ring about the tower's axis: [scale, z] steps. */
  const loft = (part: Part, ring: XY[], prof: XY[], c: XY = T) => {
    const n = ring.length, m = prof.length, rm = ring.reduce((s: number, p: XY) => s + Math.hypot(p[0] - c[0], p[1] - c[1]), 0) / n
    const en = ring.map((p: XY, i: number): XY => { const a = face(ring[(i + n - 1) % n], p).o, b = face(p, ring[(i + 1) % n]).o, x = a[0] + b[0], y = a[1] + b[1], l = Math.hypot(x, y) || 1; return [x / l, y / l] })
    const sl = prof.map((_: XY, k: number): XY => { const a = prof[Math.max(0, k - 1)], b = prof[Math.min(m - 1, k + 1)], dr = (b[0] - a[0]) * rm, dz = b[1] - a[1], l = Math.hypot(dr, dz) || 1; return [dz / l, -dr / l] })
    const pt = (k: number, i: number): V3 => [c[0] + (ring[i % n][0] - c[0]) * prof[k][0], c[1] + (ring[i % n][1] - c[1]) * prof[k][0], prof[k][1]], nr = (k: number, i: number): V3 => [en[i % n][0] * sl[k][0], en[i % n][1] * sl[k][0], sl[k][1]]
    for (let k = 0; k < m - 1; k++) for (let i = 0; i < n; i++) { part.tri(pt(k, i), pt(k, i + 1), pt(k + 1, i + 1), undefined, undefined, undefined, [nr(k, i), nr(k, i + 1), nr(k + 1, i + 1)]); part.tri(pt(k, i), pt(k + 1, i + 1), pt(k + 1, i), undefined, undefined, undefined, [nr(k, i), nr(k + 1, i + 1), nr(k + 1, i)]) }
  }
  /** Walls of a tower stage; the four faces square to the axes are handed to `front`. */
  const stage = (ring: XY[], z0: number, z1: number, front: (F: Face, c: number) => void, p = 0.35) => ring.forEach((a: XY, i: number) => {
    const F = face(a, ring[(i + 1) % ring.length]), ax = Math.max(Math.abs(F.o[0]), Math.abs(F.o[1])) > 0.999, m = F.P(F.L / 2, 0), mid = Math.min(Math.abs(m[0] - T[0]), Math.abs(m[1] - T[1])) < 0.05
    if (ax && mid) { front(F, F.L / 2); return }
    rectW(D, F, 0, F.L, z0, z1); if (F.L > 0.75) oddW(F, 0.13, F.L - 0.13, z0 + 0.3, z1 - 0.2, [], [[S, p * 0.36], [S, p * 0.25], [P, p * 0.07]])
  })
  // stage one
  const R1 = quad([[6.9, 1.95], [6.4, 2.75], [6.75, 3.7], [6.35, 4.95], [5.05, 6.5], [4.1, 7.35], [2.9, 7.35], [2.75, 6.95], [1.95, 7.35]]), E1 = quad([[7.25, 2.05], [6.95, 2.85], [7.55, 3.75], [7.95, 5.0], [6.1, 7.5], [4.7, 7.95], [3.2, 7.8], [2.95, 7.4], [2.05, 7.7]], T, [[7.25, 2.05], [6.95, 2.85], [7.4, 3.75], [7.65, 4.6], [7.65, 7.4], [7.2, 7.9], [4.7, 7.95], [3.2, 7.8], [2.95, 7.4], [2.05, 7.7]])
  stage(R1, Z.att - 0.2, ST1.arc + 0.3, (F: Face, c: number) => {
    const z0 = Z.att - 0.2, z1 = ST1.arc + 0.3, w = 2.9, sp = 34.95
    rectW(D, F, 0, F.L, z0, z1, [arch(c, w, 26.1, sp, 0.75, W)])
    for (const g of [-1, 1]) fbox(S, F, c + g * (w / 2 + 0.2) - 0.2, c + g * (w / 2 + 0.2) + 0.2, 26.1, sp, 0, 0.16, 'kb')
    archBand(D, F, c, w, sp, 0.42, 0.3, {}); if (detail) { fbox(S, F, c - 0.2, c + 0.2, sp + w / 2 - 0.1, sp + w / 2 + 0.75, 0, 0.42, 'k'); extrude(D, F, [[c - 1.9, 37.5], [c + 1.9, 37.5], [c + 1.9, 37.85], [c - 1.9, 37.85]], 0, 0.22, { back: false }) }
    const d = detail ? -0.35 : 0.2, b = detail ? -0.75 : 0
    fbox(S, F, c - w / 2, c + w / 2, 29.7, 31.3, b, d, 'klr'); // panel under the balustrade
    if (detail) {
      for (const s of [-w / 2 + 0.14, 0, w / 2 - 0.14]) fbox(P, F, c + s - 0.14, c + s + 0.14, 26.1, 29.7, b, d, 'ktb'); fbox(P, F, c - w / 2, c + w / 2, 28.4, 28.65, b, d - 0.06, 'klr')
      fbox(S, F, c - w / 2, c + w / 2, 32.45, 32.7, b, d + 0.05, 'klr'); for (let i = 0; i < 6; i++) { const s = c - w / 2 + ((i + 0.5) * w) / 6, q = F.P(s, 0, d - 0.12); lathe(S, q[0], q[1], [[0.09, 31.3], [0.16, 31.6], [0.09, 32.45]], 5, { top: false }) }
      for (let i = 1; i < 7; i++) fpoly(D, F, rectShape(c - w / 2 + (w * i) / 7, 0.1, 32.7, sp + Math.sqrt(Math.max(0, (w / 2) ** 2 - (-w / 2 + (w * i) / 7) ** 2)) - 0.02), -0.6)
      oddW(F, 0.13, F.L - 0.13, 25.4, 39, [[c - w / 2 - 0.45, c + w / 2 + 0.45, 25, 38]], [[S, 0.4]])
    }
  })
  const dg = (u: number, v: number, a: number, b: number): XY => [T[0] + a * u, T[1] + b * v]
  for (const b of [-1, 1]) {
    for (const [u, v] of [[7.2, 5.05], [5.65, 6.98]]) { const p = dg(u, v, -1, b); col(p[0], p[1], 0.55, Z.att, ST1.arc, 1.4, b * -45 * (Math.PI / 180), [D, D, S], 8) }
    // the east corners are square piers
    const c = dg(5.9, 5.7, 1, b), y0 = Math.min(c[1] - b * 1.9, c[1] + b * 1.9); K.box(D, c[0] - 1.6, c[0] + 1.25, y0, y0 + 3.8, Z.att - 0.2, ST1.arc + 0.3, 'tb')
    for (const F of [face([c[0] + 1.25, y0], [c[0] + 1.25, y0 + 3.8]), b < 0 ? face([c[0] - 1.6, y0], [c[0] + 1.25, y0]) : face([c[0] + 1.25, y0 + 3.8], [c[0] - 1.6, y0 + 3.8])]) { oddW(F, 0.13, F.L - 0.13, 28, 37.5, [], [[S, 0.4]]); for (const s of [0.55, F.L - 0.55]) if (detail) pilCap(F, s, 0.75, ST1.cap, ST1.arc, 0.1, D) }
  }
  run(D, E1, detail ? [[-0.1, Z.att + 0.0], [-0.1, ST1.base - 0.35], [-0.25, ST1.base - 0.2], [-1.6, ST1.base - 0.15]] : [[-0.1, Z.att], [-0.1, ST1.base - 0.2], [-1.6, ST1.base - 0.15]], { closed: true }) // the columns' common socle
  archit(D, E1, ST1.arc, ST1.cor, 1.7, { closed: true }); run(D, E1, entab(ST1.arc, ST1.cor, 0.8, 1.7), { closed: true }); run(D, E1, gutter(ST1.cor, ST1.cor - ST1.arc, 0.8), { closed: true })
  if (detail) E1.forEach((a: XY, i: number) => { const F = face(a, E1[(i + 1) % E1.length]); if (F.L > 1.7) oddW(F, 0.08, F.L - 0.08, ST1.arc + 0.93, ST1.arc + 1.5, [], [[S, 0.8]]) })
  mark('tower stage one')

  // clock stage
  const R2 = quad([[6.05, 2.1], [5.45, 2.7], [6.2, 3.3], [6.1, 4.3], [4.8, 6.05], [3.75, 6.35], [2.8, 5.7], [2.1, 6.2]])
  run(C, E1, detail ? [[0.7, ST1.cor + 0.03], [-0.2, ST1.cor + 0.4], [-1.6, ST1.cor + 0.75]] : [[0.8, ST1.cor], [-2.2, ST1.cu]], { closed: true })
  cap(C, E1, ST1.cor + (detail ? 0.3 : 0.1))
  stage(R2, ST1.cor, CL.cor - 0.7, (F: Face, c: number) => {
    rectW(D, F, 0, F.L, ST1.cor, CL.cor - 0.7)
    const n = detail ? 18 : 8, R = 1.66
    if (detail) { const m = 12; for (let i = 0; i < m; i++) { const p = (r: number, k: number): XY => { const a = (2 * Math.PI * k) / m; return [c + r * Math.cos(a), CL.c + r * Math.sin(a)] }; extrude(D, F, [p(R, i), p(R + 0.36, i), p(R + 0.36, i + 1), p(R, i + 1)], 0, 0.42, { back: false }) } }
    fpoly(P, F, discShape(c, CL.c, R, n), detail ? 0.2 : 0.09); fpoly(W, F, discShape(c, CL.c, R * 0.62, n), detail ? 0.27 : 0.2)
    if (detail) { for (let i = 0; i < 12; i++) { const a = (Math.PI * i) / 6, u: XY = [Math.sin(a), Math.cos(a)], t: XY = [u[1] * 0.06, -u[0] * 0.06], q = (r: number, e: number): XY => [c + u[0] * r + t[0] * e, CL.c + u[1] * r + t[1] * e]; fpoly(D, F, [q(1.14, -1), q(1.56, -1), q(1.56, 1), q(1.14, 1)], 0.27) }
      for (const [a, l, w] of [[2.1, 0.85, 0.13], [-1.35, 1.3, 0.09]]) { const u: XY = [Math.sin(a), Math.cos(a)], t: XY = [u[1] * w, -u[0] * w]; fpoly(G, F, [[c - t[0], CL.c - t[1]], [c + t[0], CL.c + t[1]], [c + u[0] * l, CL.c + u[1] * l]], 0.35) } }
  })
  if (detail) R2.forEach((a: XY, i: number) => { // volutes in the hollows beside the dials
    const F = face(a, R2[(i + 1) % R2.length]); if (F.L > 1.05 || F.L < 0.8) return
    for (const [z, r] of [[46.6, 0.42], [44.2, 0.55]]) { const p = F.P(F.L / 2, 0, 0.05); const H = face([p[0] - F.t[0] * 0.55, p[1] - F.t[1] * 0.55], [p[0] + F.t[0] * 0.55, p[1] + F.t[1] * 0.55]); extrude(z > 46 ? S : D, H, discShape(0.55, z, r, 8), -0.4, 0.42, { back: false }) }
  })
  run(D, R2, detail ? [[0.0, ST1.cu - 0.3], [0.34, ST1.cu - 0.3], [0.34, ST1.cu + 0.45], [0, ST1.cu + 0.85]] : [[0.3, ST1.cu - 0.3], [0, ST1.cu + 0.8]], { closed: true })
  run(D, R2, detail ? [[-0.05, CL.cor - 0.75], [0.2, CL.cor - 0.6], [0.24, CL.cor - 0.35], [0.6, CL.cor - 0.25], [0.6, CL.cor]] : [[-0.05, CL.cor - 0.75], [0.55, CL.cor - 0.2], [0.55, CL.cor]], { closed: true })
  cap(D, offsetLine(R2, detail ? 0.6 : 0.55, true), CL.cor)
  // the gallery: stone pedestals at the corners, iron rails between
  for (const a of [-1, 1]) for (const b of [-1, 1]) {
    const p = dg(6.25, 4.25, a, b), q = dg(4.85, 6.15, a, b), F = a * b > 0 ? face(p, q) : face(q, p), o = F
    K.fbox(S, o, -0.25, F.L + 0.25, CL.cor, CL.ped, -0.6, 0.12, 'bt'); K.fbox(D, o, -0.35, F.L + 0.35, CL.ped, CL.ped + 0.18, -0.7, 0.22)
    if (detail) { fbox(P, o, 0.15, F.L - 0.15, CL.cor + 0.35, CL.ped - 0.25, 0.12, 0.2, 'k') }
  }
  if (detail) R2.forEach((a: XY, i: number) => {
    const F = face(a, R2[(i + 1) % R2.length]), k = i % 8; if (k === 3) return
    if (Math.abs(Math.abs(F.o[0]) - Math.abs(F.o[1])) < 0.45 && F.L > 1.5) return // behind the pedestals
    fbox(D, F, 0, F.L, CL.cor + 1.05, CL.cor + 1.17, 0.3, 0.4); fbox(D, F, 0, F.L, CL.cor + 0.1, CL.cor + 0.2, 0.3, 0.4)
    const n = Math.max(1, Math.round(F.L / 0.55)); for (let j = 0; j < n; j++) { const s = ((j + 0.5) * F.L) / n; fbox(D, F, s - 0.045, s + 0.045, CL.cor, CL.cor + 1.1, 0.31, 0.39, 'tb') }
  })
  mark('clock stage')

  // belfry, open on four sides
  const R3 = quad([[4.45, 1.9], [4.0, 2.35], [4.1, 3.0], [2.75, 4.3], [2.3, 4.45], [1.9, 5.0]]), E3 = quad([[4.75, 2.0], [4.4, 2.45], [4.95, 3.3], [3.4, 5.05], [2.5, 4.85], [2.0, 5.25]]), ix = 3.0, iy = 3.5, ow = 2.3, zf = CL.cor + 2.55, zc = 59.0
  stage(R3, CL.cor - 0.1, BE.arc + 0.2, (F: Face, c: number) => {
    const y = Math.abs(F.o[1]) > 0.5, dep = y ? 5.0 - iy : 4.45 - ix, op: Open = { ...arch(c, ow, BE.sill, BE.spring, dep, D), back: null, cut: true }
    wall(D, F, [[0, CL.cor - 0.1], [F.L, CL.cor - 0.1], [F.L, BE.arc + 0.2], [0, BE.arc + 0.2]], [op])
    const hw = y ? ix : iy; fpoly(D, F, [[c - hw, zf], [c + hw, zf], [c + hw, zc], [c - hw, zc]], -dep, -1, [op.shape]) // the room's inner wall
    if (detail) {
      const q = (R: number, i: number): XY => { const a = (Math.PI * i) / 8; return [c + R * Math.cos(a), BE.spring + R * Math.sin(a)] }
      for (let i = 0; i < 8; i++) extrude(D, F, [q(ow / 2, i), q(ow / 2 + 0.34, i), q(ow / 2 + 0.34, i + 1), q(ow / 2, i + 1)], 0, 0.24, { back: false })
      for (const g of [-1, 1]) K.fbox(D, F, c + g * (ow / 2 + 0.17) - 0.17, c + g * (ow / 2 + 0.17) + 0.17, BE.sill, BE.spring, 0, 0.16, 'kb')
      fbox(S, F, c - 0.16, c + 0.16, BE.spring + ow / 2 - 0.05, BE.spring + ow / 2 + 0.7, 0, 0.34, 'k'); fbox(D, F, c - 1.75, c + 1.75, 59.0, 59.25, 0, 0.2, 'k')
      fbox(D, F, c - ow / 2, c + ow / 2, BE.sill + 1.2, BE.sill + 1.3, -0.35, -0.25, 'lr'); for (let i = 0; i < 6; i++) { const s = c - ow / 2 + ((i + 0.5) * ow) / 6; fbox(D, F, s - 0.04, s + 0.04, BE.sill, BE.sill + 1.2, -0.34, -0.26, 'tb') }
      fbox(P, F, c - 0.09, c + 0.09, BE.sill + 0.6, BE.sill + 2.9, -0.22, -0.08); fbox(P, F, c - 0.62, c + 0.62, BE.sill + 2.0, BE.sill + 2.2, -0.215, -0.085)
      oddW(F, 0.13, F.L - 0.13, 48.6, 60, [[c - ow / 2 - 0.4, c + ow / 2 + 0.4, BE.sill - 0.1, 59.4], [c - 1.2, c + 1.2, 48, 50.4]], [[S, 0.5]])
      fpoly(W, F, rectShape(c - 0.6, 0.9, CL.cor + 0.2, CL.cor + 1.9), 0.07); fpoly(W, F, rectShape(c + 0.6, 0.9, CL.cor + 0.2, CL.cor + 1.9), 0.07)
    }
  }, 0.4)
  { const x0 = T[0] - ix, x1 = T[0] + ix; cap(D, [[x0, -iy], [x1, -iy], [x1, iy], [x0, iy]], zf); cap(D, [[x0, -iy], [x1, -iy], [x1, iy], [x0, iy]], zc, false) }
  for (const a of [-1, 1]) for (const b of [-1, 1]) for (const [u, v] of [[4.42, 3.3], [3.22, 4.62]]) { const p = dg(u, v, a, b); col(p[0], p[1], 0.42, CL.cor + 1.75, BE.arc, 1.3, Math.PI / 4, [D, D, S], 8); lathe(D, p[0], p[1], [[0.62, CL.cor - 0.05], [0.62, CL.cor + 1.75]], 4, { rot: 0, ph: Math.PI / 4 }) }
  archit(D, E3, BE.arc, BE.cor, 1.2, { closed: true }); run(D, E3, entab(BE.arc, BE.cor, 0.7, 1.2), { closed: true }); run(D, E3, gutter(BE.cor, BE.cor - BE.arc, 0.7), { closed: true })
  mark('belfry')

  // lantern storey with its oval openings, stone dome and copper spire
  const R4 = quad([[4.05, 1.75], [3.55, 2.0], [3.6, 2.75], [2.75, 3.6], [2.0, 3.55], [1.75, 4.2]])
  run(C, E3, [detail ? [0.6, BE.cor + 0.03] : [0.7, BE.cor], [-0.5, BE.cor + 0.4], [-1.6, BE.cor + 0.7]], { closed: true })
  run(D, R4, detail ? [[0.5, BE.cor], [0.5, LA.base - 0.4], [0.35, LA.base - 0.25], [0.1, LA.base], [-0.05, LA.base]] : [[0.5, BE.cor], [0.45, LA.base - 0.3], [-0.05, LA.base]], { closed: true })
  const oval = (c: number, a: number, b: number, n: number): XY[] => Array.from({ length: n }, (_: unknown, i: number): XY => [c + a * Math.cos((2 * Math.PI * (i + 0.5)) / n), LA.oval + b * Math.sin((2 * Math.PI * (i + 0.5)) / n)])
  stage(R4, LA.base - 0.1, LA.cor - 0.4, (F: Face, c: number) => {
    const n = detail ? 14 : 8, h = LA.cor - 0.4, R = F.L / 2, arc = Array.from({ length: (detail ? 8 : 4) + 1 }, (_: unknown, i: number): XY => { const a = (Math.PI * i) / (detail ? 8 : 4); return [c + R * Math.cos(a), h - 0.55 + R * 0.92 * Math.sin(a)] })
    wall(D, F, [[0, LA.base - 0.1], [F.L, LA.base - 0.1], ...arc], [{ shape: oval(c, 0.88, 1.35, n), depth: 0.8, back: W }])
    if (detail) { const q = oval(c, 1.2, 1.7, n), p = oval(c, 0.88, 1.35, n); for (let i = 0; i < n; i++) extrude(D, F, [p[i], q[i], q[(i + 1) % n], p[(i + 1) % n]], 0, 0.22, { back: false }); fpoly(D, F, rectShape(c, 0.1, LA.oval - 1.25, LA.oval + 1.25), -0.72); fpoly(D, F, rectShape(c, 1.7, LA.oval - 0.5, LA.oval - 0.4), -0.66) }
    const top = arc.map(([s, z]: XY): XY => [c + (s - c) * 1.22, z + 0.0 + 0.42 * Math.max(0, (z - h + 0.55) / R)]); extrude(D, F, [...arc, ...[...top].reverse()], -0.9, 0.5) // the hood
    const cu = top.map(([s, z]: XY): XY => [c + (s - c) * 1.05, z + 0.1])
    for (let i = 0; i < top.length - 1; i++) { const m = (Math.PI * (i + 0.5)) / (top.length - 1); if (detail) poly(C, [F.P(cu[i][0], cu[i][1], 0.6), F.P(cu[i + 1][0], cu[i + 1][1], 0.6), F.P(cu[i + 1][0], cu[i + 1][1], -0.9), F.P(cu[i][0], cu[i][1], -0.9)], [F.t[0] * Math.cos(m), F.t[1] * Math.cos(m), Math.sin(m)]); if (detail) poly(C, [F.P(cu[i][0], cu[i][1], 0.6), F.P(cu[i + 1][0], cu[i + 1][1], 0.6), F.P(cu[i + 1][0], cu[i + 1][1], 0), F.P(cu[i][0], cu[i][1], 0)], [-F.t[0] * Math.cos(m), -F.t[1] * Math.cos(m), -Math.sin(m)]); if (detail) poly(C, [F.P(cu[i][0], cu[i][1], 0.6), F.P(cu[i + 1][0], cu[i + 1][1], 0.6), F.P(cu[i + 1][0], cu[i + 1][1] - 0.16, 0.6), F.P(cu[i][0], cu[i][1] - 0.16, 0.6)], F.N) }
    const a = F.P(c, 0, 0.1); lathe(C, a[0], a[1], [[0.16, h + R * 0.92 - 0.35], [0.12, h + R * 0.92 + 0.15], [0.27, h + R * 0.92 + 0.5], [0, h + R * 0.92 + 1.1]], detail ? 7 : 4)
  }, 0.4)
  { const n = R4.length / 4; for (let i = 0; i < 4; i++) { const seg = R4.slice(i * n, i * n + n); run(D, seg, detail ? [[-0.05, LA.cor - 0.6], [0.3, LA.cor - 0.4], [0.45, LA.cor - 0.3], [0.45, LA.cor], [-0.6, LA.cor + 0.1]] : [[-0.05, LA.cor - 0.6], [0.42, LA.cor - 0.25], [0.42, LA.cor], [-0.6, LA.cor + 0.1]]) } }
  const DR = quad(detail ? [[3.85, 0.75], [3.6, 1.75], [3.05, 2.7], [2.3, 3.35], [1.35, 3.8], [0.45, 3.95]] : [[3.8, 1.2], [2.8, 2.95], [1.2, 3.9]])
  loft(D, DR, detail ? [[0.99, LA.cor - 0.6], [0.98, 69.4], [0.93, 70.4], [0.84, 71.3], [0.71, 72.1], [0.55, 72.7], [0.46, LA.dome]] : [[0.99, LA.cor - 0.6], [0.96, 69.8], [0.8, 71.6], [0.46, LA.dome]])
  if (detail) for (const a of [-1, 1]) for (const b of [-1, 1]) { // ribs over the corners
    const pr: XY[] = [[0.99, LA.cor], [0.98, 69.4], [0.93, 70.4], [0.84, 71.3], [0.71, 72.1], [0.55, 72.7], [0.46, LA.dome]]
    for (const sd of [-0.55, 0.55]) for (let k = 0; k < pr.length - 1; k++) { const f = (j: number, e: number, u: number): V3 => { const r = 4.1 * pr[j][0] + u, q = sd * pr[j][0] + e; return [T[0] + a * (r * 0.707 - q * 0.707), T[1] + b * (r * 0.707 + q * 0.707), pr[j][1] + u * 0.4] }; const o: V3 = [a * 0.6, b * 0.6, 0.5]; poly(D, [f(k, -0.2, 0.12), f(k, 0.2, 0.12), f(k + 1, 0.2, 0.12), f(k + 1, -0.2, 0.12)], o); for (const e of [-0.2, 0.2]) poly(D, [f(k, e, 0.12), f(k + 1, e, 0.12), f(k + 1, e, -0.15), f(k, e, -0.15)], [-a * 0.707 * Math.sign(e), b * 0.707 * Math.sign(e), 0]) }
  }
  { const oct = Array.from({ length: detail ? 12 : 8 }, (_: unknown, i: number): XY => { const n = detail ? 12 : 8, a = (2 * Math.PI * (i + 0.5)) / n; return [T[0] + Math.cos(a), T[1] + Math.sin(a)] })
    loft(C, oct, detail ? [[1.95, LA.dome - 0.1], [2.0, LA.dome + 0.15], [1.55, 73.5], [1.05, 74.4], [0.95, 75.2]] : [[1.95, LA.dome - 0.1], [1.0, 74.6], [0.95, 75.2]])
    loft(C, oct, detail ? [[0.95, 75.2], [1.2, 75.35], [1.2, 75.6], [1.05, 75.75], [1.6, 76.3], [1.78, 77.0], [1.6, 77.7], [1.0, 78.5], [0.72, 79.4], [0.6, 81.5], [0.52, 83.6], [0.72, 83.8], [0.85, 84.0], [0.85, 84.2], [0.3, 84.5]] : [[0.95, 75.2], [1.1, 75.7], [1.75, 77.0], [0.95, 78.5], [0.6, 80], [0.52, 83.6], [0.82, 84.0], [0.3, 84.5]])
    if (detail) for (let i = 0; i < 8; i++) { const a = (Math.PI * i) / 4, u: XY = [Math.cos(a), Math.sin(a)]; limb(C, [T[0] + u[0] * 0.68, T[1] + u[1] * 0.68, 79.3], [T[0] + u[0] * 0.52, T[1] + u[1] * 0.52, 83.7], 0.09, 0.08) } }
  lathe(G, T[0], T[1], [[0.18, 84.4], [0.18, 84.9], [0.5, 85.05], [0.68, 85.5], [0.5, 86.0], [0.12, 86.25]], detail ? 12 : 5); K.box(G, T[0] - 0.1, T[0] + 0.1, -0.1, 0.1, 86.1, 92.0, 'b'); K.box(G, T[0] - 0.09, T[0] + 0.09, -1.3, 1.3, 90.45, 90.67)
  mark('lantern and spire')
  return { S, D, P, C, W, G }
}

if (import.meta.main) for (const detail of [false, true]) {
  const m = buildKreuzkirche(detail, true)
  /** Night: only the crosses in the belfry's openings are lit. */
  const cross = (p: V3) => (p[2] > BE.sill + 0.5 && p[2] < BE.sill + 3 && Math.hypot(p[0] - T[0], p[1]) < 6 ? 1 : 0)
  writeModel(`models/dresden-kreuzkirche${detail ? '.detail' : ''}.glb`, 'dresden-kreuzkirche', [
    { part: m.S, material: finish('sandstone-weathered', 0xa99b83) },
    { part: m.D, material: finish('sandstone-black', 0x6f665a) },
    { part: m.P, material: { ...finish('sandstone-new', 0xc9baa0), floodlight: cross } },
    { part: m.C, material: finish('patina', 0x9cbaa6) },
    { part: m.W, material: { ...PALETTE.window, name: 'glass' } },
    { part: m.G, material: finish('gold', 0xd9ae4a) },
  ])
}
