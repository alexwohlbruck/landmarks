/**
 * Residenzschloss, Dresden: the four-winged palace with the Hausmannsturm, the Georgenbau, the Langer Gang with the
 * Fuerstenzug, and the covered bridges to the Hofkirche and the Taschenbergpalais.
 *
 *   bun generators/dresden-residenzschloss.ts   (writes models/dresden-residenzschloss.glb and .detail.glb)
 *
 * Frame: +x along the north front (6.5 deg south of true east), +y north of it, z up; origin at 13.7373145, 51.0526079.
 * Plan from OpenStreetMap (relation 5764 and its parts, ways 76196047, 23057817, 307294168, 249574634), heights from
 * GeoSN's DOM1/DGM1/LoD2 (z = metres above sea level less 111.3) and photographs. Published: Hausmannsturm 100.27 m.
 */
import { Part, type V3 } from './mesh'
import { finish, PALETTE } from './palette'
import { DRESDEN, archShape, discShape, face, makeKit, offsetLine, orient, poly, rectShape, writeModel, type Face, type XY } from './dresden-semperoper'

const EAVE = 19.4 // main cornice, all round
const RIDGE = 31.7
const FL = { g0: 2.2, g1: 5.6, str: 8.5, a0: 9.3, a1: 12.6, b0: 14.0, b1: 17.3 } // storeys: ground, string course, first, second floor windows
const GBE = 25.4 // Georgenbau cornice
const LGE = 14.6, LGR = 19.0 // Langer Gang eaves, ridge

// ---- plan rings (counter-clockwise)
const MAIN: XY[] = [[-76.8, 50.5], [-76.8, 53.2], [-83.8, 53.2], [-83.8, 46.2], [-81.05, 46.2], [-81.05, 6], [-80.6, 6], [-80.6, -15.1], [-84.75, -15.1], [-84.75, -22.2], [-77.77, -22.2], [-77.77, -18.3],
  [-60.85, -18.25], [-60.8, -30], [-39.4, -30], [-39.4, -44.95], [-40.5, -44.95], [-41.3, -55], [-35.2, -63.3], [9.5, -69.4], [17.3, -62.8], [15.95, -36.65], [16.4, -19.4], [17.7, -7.2], [19.85, -7.55], [27.45, 33.3], [28.3, 37.85], [29.26, 52.4], [29.2, 50.3]]
const COURT: XY[] = [[-58.75, -6.4], [3.05, -6.4], [11.0, 36.35], [-58.75, 36.35]]
const GB: XY[] = [[28.3, 37.85], [42.16, 33.16], [39.92, 26.31], [49.45, 23.11], [54.92, 46.26], [61.3, 43.3], [64.61, 47.01], [67.46, 52.66], [56.3, 58.65], [57.5, 61.8], [33.1, 69.6], [31.1, 59.2], [29.26, 52.4]]
const LG = { s0: [64.61, 47.01] as XY, s1: [154.38, 1.77] as XY, n1: [159.33, 6.4] as XY, n0: [67.46, 52.66] as XY }
const HM: XY = [-24, 43.3]

export function buildResidenzschloss(detail: boolean, log = false) {
  const K = makeKit(detail)
  const { fpoly, cap, prism, fbox, extrude, run, lathe, hood, limb, statue, archBand } = K
  const S = new Part(), W = new Part(), T = new Part(), C = new Part(), G = new Part(), P = new Part()
  let last = 0
  const mark = (n: string) => { (globalThis as { __mark?: (n: string, p: Part[]) => void }).__mark?.(n, [S, W, T, C, G, P]); const t = [S, W, T, C, G, P].reduce((s: number, p: Part) => s + p.triangles, 0); if (log) console.log(`  ${n.padEnd(16)} ${t - last}`); last = t }
  const quad = (p: Part, q: V3[], out: V3) => poly(p, q, out)
  const p3 = (p: XY, z: number): V3 => [p[0], p[1], z]
  /** A slender column in one turned piece: shaft and bell capital. */
  const column = (part: Part, x: number, y: number, r: number, z0: number, z1: number, o: { n?: number } = {}) => lathe(part, x, y, [[r * 1.15, z0], [r * 0.85, z1 - r * 2], [r * 1.45, z1]], o.n ?? 6, { top: false })
  const plain = makeKit(false)
  /** A light balustrade: a rail, posts and slim balusters `pitch` apart (Low: a thin parapet). */
  function balustrade(part: Part, l: XY[], z: number, h: number, o: { t?: number; post?: number; closed?: boolean; postW?: number; pitch?: number; hid?: (x: number, y: number) => boolean } = {}) { // hid: where posts and balusters stand inside other masonry
    const t = (o.t ?? 0.24) / 2, n = l.length, pw = o.postW ?? 0.5
    if (!detail) { // a solid parapet block, closed on top
      const q = offsetLine(l, t, o.closed)
      for (let i = 0; i < (o.closed ? n : n - 1); i++) { const F = face(q[i], q[(i + 1) % n]); poly(part, [F.P(0, z), F.P(F.L, z), F.P(F.L, z + h), F.P(0, z + h)], F.N) }
      cap(part, orient([...q], true), z + h); return
    }
    let rl = l, ring = o.closed
    if (o.hid && ring) { // a rail that runs into the building: only its free stretch
      const h = l.map((p: XY) => o.hid!(p[0], p[1])), a = h.findIndex((x: boolean, i: number) => x && !h[(i + 1) % n])
      if (a >= 0) { rl = [l[a]]; ring = false; for (let i = a + 1; ; i++) { rl.push(l[i % n]); if (h[i % n]) break } }
    }
    run(part, rl, [[-t, z + h - 0.2], [t, z + h - 0.2], [t, z + h], [-t, z + h], [-t, z + h - 0.2]], { closed: ring, ends: false })
    for (let i = 0; i < (o.closed ? n : n - 1); i++) {
      const F = face(l[i], l[(i + 1) % n]), np = Math.max(1, Math.round(F.L / (o.post ?? 3.2)))
      if (pw > 0) for (let k = i ? 1 : 0; k <= np; k++) { const c = Math.min(F.L - pw / 2, Math.max(pw / 2, (F.L * k) / np)); if (!o.hid?.(...at(F, c))) fbox(part, F, c - pw / 2, c + pw / 2, z, z + h + 0.08, -t - 0.04, t + 0.04, 'b') }
      const m = Math.max(2, Math.round(F.L / ((o.pitch ?? 0.85) * 1.6)))
      for (let k = 0; k < m; k++) { const q = F.P(((k + 0.5) * F.L) / m, 0); if (!o.hid?.(q[0], q[1])) lathe(part, q[0], q[1], [[0.17, z], [0.13, z + h - 0.2]], 3, { top: false }) }
    }
  }
  /** A face from a to b on the same wall line, by the distance along it. */
  const at = (F: Face, s: number, d = 0): XY => { const q = F.P(s, 0, d); return [q[0], q[1]] }

  // ===== openings =============================================================
  type Win = { w?: number; pair?: boolean; h0: number; h1: number; arch?: boolean; frame?: Part; hood?: 'tri' | 'seg' | 'flat' | null; deep?: boolean; d?: number; low?: boolean }
  /** One window: a stone surround standing 8 cm proud with dark panels 8 cm before it (deep: the panes set back in a cut opening). */
  function win(F: Face, s: number, o: Win) {
    const w = o.w ?? 1.5, d = o.d ?? 0, fr = o.frame ?? W, b = 0.3
    if (!detail) { if (o.low !== false) fpoly(G, F, rectShape(s, o.pair ? w * 2 + 0.3 : w, o.h0, o.h1), d + 0.08); return }
    const tw = o.pair ? w * 2 + 0.45 : w
    if (o.arch) {
      fpoly(fr, F, archShape(s, tw + 2 * b, o.h0 - 0.25, o.h1 - tw / 2, 4), d + 0.08)
      fpoly(G, F, archShape(s, tw, o.h0, o.h1 - tw / 2, 4), d + 0.16)
    } else {
      fpoly(fr, F, rectShape(s, tw + 2 * b, o.h0 - 0.25, o.h1 + b), d + 0.09)
      if (o.pair) for (const g of [-1, 1]) fpoly(G, F, rectShape(s + g * (w / 2 + 0.225), w, o.h0, o.h1), d + 0.17)
      else fpoly(G, F, rectShape(s, w, o.h0, o.h1), d + 0.17)
    }
    if (o.hood === 'tri' || o.hood === 'seg') { const k = (tw + 1.1) / 2, z = o.h1 + 0.45; extrude(fr, F, o.hood === 'tri' ? [[s - k, z], [s + k, z], [s, z + 0.95]] : [[s - k, z], [s + k, z], [s + k * 0.55, z + 0.75], [s - k * 0.55, z + 0.75]], 0, d + 0.4, { back: false }) }
    else if (o.hood === 'flat') fbox(fr, F, s - tw / 2 - b - 0.1, s + tw / 2 + b + 0.1, o.h1 + 0.35, o.h1 + 0.6, d, d + 0.32, 'k')
  }
  const row = (F: Face, ss: number[], o: Win) => ss.forEach((s: number) => win(F, s, o))
  const spread = (a: number, b: number, n: number) => Array.from({ length: n }, (_: unknown, i: number) => a + ((i + 0.5) * (b - a)) / n)

  // ===== gables ===============================================================
  type Tier = { w: number; h: number } // half width and top of a tier, from the bottom
  /**
   * A scroll gable on a wall: a full-width storey from z0, then narrower tiers flanked by volutes, a pediment and obelisks.
   * `stone` draws front and scrolls, `trim` cornices and finials.
   */
  function gable(F: Face, s: number, z0: number, tiers: Tier[], apex: number, o: { stone?: Part; upper?: Part; trim?: Part; t?: number; wins?: Array<[number, number, number, number, boolean?]>; fin?: number; eye?: boolean; grey?: boolean } = {}) {
    const st = o.stone ?? S, up = o.upper ?? st, tr = o.trim ?? W, t = o.t ?? 0.6, n = tiers.length
    // the storey
    const q = tiers[0], qh = detail ? q.h - 0.17 : q.h // High: the tiers start behind the cornice, down on the roof behind
    fpoly(st, F, [[s - q.w, z0], [s + q.w, z0], [s + q.w, qh], [s - q.w, qh]])
    if (z0 === GBE) fpoly(st, F, [[s - q.w, z0], [s + q.w, z0], [s + q.w, qh], [s - q.w, qh]], detail ? -0.04 : 0, -1)
    if (detail && z0 === GBE) for (const g of [-1, 1]) quad(st, [F.P(s + g * q.w, z0, 0), F.P(s + g * q.w, qh, 0), F.P(s + g * q.w, qh, -0.04), F.P(s + g * q.w, z0, -0.04)], [g * F.t[0], g * F.t[1], 0])
    // volute tiers in one silhouette above the storey
    const right: XY[] = []
    for (let i = 1; i < n; i++) {
      const a = tiers[i - 1], b = tiers[i], z = a.h, H = b.h - a.h, D = a.w - b.w
      right.push([detail ? a.w - 0.1 : b.w + 0.1, z])
      if (detail) right.push([a.w - 0.25 * D, z + 0.4 * Math.min(H, 2.2)], [b.w + 0.3 * D, z + 0.34 * H], [b.w + 0.1 * D, z + 0.62 * H], [b.w + 0.3 * D, z + 0.8 * H], [b.w, z + 0.94 * H])
      
      right.push([b.w, b.h])
    }
    if (!detail && n > 1) right.push([tiers[n - 1].w * 0.55, tiers[n - 1].h])
    right.push([0, apex])
    const sil: XY[] = [...right.map(([x, h]: XY): XY => [s + x, h]), ...right.slice(0, -1).reverse().map(([x, h]: XY): XY => [s - x, h])]
    if (right.length > 1 && n > 1) {
      const c = sil.map(([x, h]: XY): XY => [x, h === q.h ? (detail ? qh : h - 0.12) : h]); const r = orient(c, true)
      fpoly(up, F, c, detail ? 0 : 0.06); fpoly(up, F, c, detail ? -t : 0.06, -1) // seen from the courts too
      // its edge, shaded smoothly round the volutes (each point's vertices are shared)
      const m = r.length, nm = r.map((p: XY, i: number): V3 => { const q = r[(i + m - 1) % m], e = r[(i + 1) % m], l1 = Math.hypot(p[0] - q[0], p[1] - q[1]) || 1, l2 = Math.hypot(e[0] - p[0], e[1] - p[1]) || 1, ds = (p[0] - q[0]) / l1 + (e[0] - p[0]) / l2, dh = (p[1] - q[1]) / l1 + (e[1] - p[1]) / l2, l = Math.hypot(ds, dh) || 1; return [(dh / l) * F.t[0], (dh / l) * F.t[1], -ds / l] })
      if (detail) r.forEach((p: XY, i: number) => { const j = (i + 1) % m, e = r[j]; if (Math.abs(e[1] - p[1]) < 1e-6 && p[1] === qh) return
        const A = F.P(p[0], p[1], -t), B = F.P(e[0], e[1], -t), D = F.P(e[0], e[1], 0), E = F.P(p[0], p[1], 0), k = up === S ? S : tr
        k.tri(A, D, B, undefined, undefined, undefined, [nm[i], nm[j], nm[j]]); k.tri(A, E, D, undefined, undefined, undefined, [nm[i], nm[i], nm[j]]) })
    }
    // cornices, pediment, obelisks
    tiers.forEach((a: Tier, i: number) => { if (detail) fbox(tr, F, s - a.w, s + a.w, a.h - 0.45, a.h + 0.02, 0, 0.32, !i && z0 === GBE ? '' : 'k') })
    if (detail) {
      const L = tiers[n - 1], k = L.w + 0.35
      extrude(tr, F, [[s - k, L.h + 0.02], [s - k + 0.75, L.h + 0.02], [s, apex - 0.35], [s + k - 0.75, L.h + 0.02], [s + k, L.h + 0.02], [s, apex + 0.12]], -t - 0.05, 0.3)
      const ob = (x: number, z: number, h: number) => { const p = at(F, s + x, -t / 2); lathe(tr, p[0], p[1], [[0.27, z], [0, z + h]], 4) }
      tiers.slice(0, n > 3 || o.fin === undefined ? 2 : 1).forEach((a: Tier) => { for (const g of [-1, 1]) ob(g * (a.w - 0.3), a.h, 1.7) })
      const p = at(F, s, -t / 2); lathe(tr, p[0], p[1], [[0.27, apex], [0, apex + (o.fin ?? 2)]], 4)
    }
    for (const [x, w, h0, h1, ar] of o.wins ?? []) win(F, s + x, { w, h0, h1, arch: ar, frame: up === W && h0 > q.h ? S : W, low: h0 < q.h })
    if (o.eye && detail) { const z = tiers[n - 1].h - 1.15; fpoly(up === W ? S : W, F, discShape(s, z, 0.62, 6), 0.08); fpoly(G, F, discShape(s, z, 0.4, 6), 0.16) }
  }
  /** The gabled roof behind a gable: from the face back `len`, half width w, eaves z0, ridge z1; its side walls down to `foot`. */
  function crossRoof(F: Face, s: number, w: number, z0: number, z1: number, len: number, foot = EAVE, side: Part = S, back = false) {
    const a = detail ? 0.3 : z0 === GBE ? 0.06 : 0
    if (!a) z0 += 0.1 // Low: the roof closes flush on the storey's top, the gable a plate before it
    const slope = (z1 - z0) / w
    if (detail) quad(T, [F.P(s - w, z0 - 0.06, 0), F.P(s + w, z0 - 0.06, 0), F.P(s + w, z0 - 0.06, -a), F.P(s - w, z0 - 0.06, -a)], [0, 0, 1])
    if (back) fpoly(T, F, !detail && z0 > foot + 0.2 ? [[s - w, foot], [s + w, foot], [s + w, z0], [s, z1], [s - w, z0]] : [[s - w, z0], [s + w, z0], [s, z1]], -len, -1) // higher than the ridge it meets
    quad(T, [F.P(s - w, z0, -a), F.P(s + w, z0, -a), F.P(s, z1, -a)], F.N)
    for (const g of [-1, 1]) {
      quad(T, [F.P(s + g * w, z0, -a), F.P(s, z1, -a), F.P(s, z1, -len), F.P(s + g * w, z0, -len)], [g * F.t[0] * slope, g * F.t[1] * slope, 1])
      if (z0 > foot) quad(side, [F.P(s + g * w, foot, 0), F.P(s + g * w, z0, 0), F.P(s + g * w, z0, -len), F.P(s + g * w, foot, -len)], [g * F.t[0], g * F.t[1], 0])
    }
  }
  /** A small stone dormer: front with a pediment, volutes hinted by a wider foot, tile roof behind. */
  function dormer(F: Face, s: number, w: number, z0: number, z1: number, len: number, o: { stone?: Part; d?: number; ob?: boolean; back?: boolean } = {}) {
    const st = o.stone ?? S, d = o.d ?? 0.02, tr = W, h = w * 0.42
    if (!detail) { fbox(st, F, s - w / 2, s + w / 2, z0, z1 + h * 0.6, -len, d, 'bk'); fpoly(G, F, rectShape(s, w * 0.5, z0 + 0.5, z1 - 0.2), d + 0.07); return }
    const foot: XY[] = [[s - w * 0.72, z0], [s + w * 0.72, z0], [s + w * 0.62, z0 + 0.7], [s + w / 2, z0 + 0.9], [s - w / 2, z0 + 0.9], [s - w * 0.62, z0 + 0.7]], big = w > 3 // volutes hinted on the large ones
    fpoly(st, F, big ? [...foot.slice(0, 4), [s + w / 2, z1], [s - w / 2, z1], ...foot.slice(4)] : rectShape(s, w, z0, z1), d)
    for (const g of [-1, 1]) {
      quad(st, [F.P(s + g * w / 2, z0, d), F.P(s + g * w / 2, z1, d), F.P(s + g * w / 2, z1, -len), F.P(s + g * w / 2, z0, -len)], [g * F.t[0], g * F.t[1], 0])
      quad(T, [F.P(s + g * w / 2, z1, d - 0.2), F.P(s, z1 + h + 0.02, d - 0.2), F.P(s, z1 + h + 0.02, -len), F.P(s + g * w / 2, z1, -len)], [g * F.t[0], g * F.t[1], 1])
    }
    extrude(tr, F, [[s - w / 2 - 0.2, z1 - 0.1], [s + w / 2 + 0.2, z1 - 0.1], [s + w / 2 + 0.2, z1 + 0.12], [s, z1 + h + 0.25], [s - w / 2 - 0.2, z1 + 0.12]], d - 0.3, d + 0.2)
    if (o.back) fpoly(st, F, [[s - w / 2, z0], [s + w / 2, z0], [s + w / 2, z1], [s, z1 + h], [s - w / 2, z1]], -len, -1)
    if (big) fpoly(st, F, foot, d - 0.02, -1)
    if (o.ob !== false) { const p = at(F, s, d - 0.05); lathe(tr, p[0], p[1], [[0.2, z1 + h + 0.15], [0, z1 + h + 1.5]], 4) }
    fpoly(W, F, archShape(s, w * 0.62, z0 + 0.5, z1 - 0.2 - w * 0.31, 4), d + 0.07)
    fpoly(G, F, archShape(s, w * 0.44, z0 + 0.65, z1 - 0.3 - w * 0.22, 4), d + 0.14)
  }
  /** A shed dormer on a roof plane: its front at depth `d` on the wall frame, foot z, h tall. */
  function shed(F: Face, s: number, w: number, z: number, h: number, d: number, slope: number) {
    if (!detail) return
    const back = d - (h + 0.35) / (slope - 0.35)
    const top = (x: number): number => z + h + (d - x) * 0.35
    fbox(C, F, s - w / 2, s + w / 2, z, z + h, d - 0.1, d, 'kltbr')
    for (const g of [-1, 1]) quad(C, [F.P(s + g * w / 2, z, d), F.P(s + g * w / 2, z + h, d), F.P(s + g * w / 2, top(back), back)], [g * F.t[0], g * F.t[1], 0])
    quad(T, [F.P(s - w / 2, top(d), d), F.P(s + w / 2, top(d), d), F.P(s + w / 2, top(back), back), F.P(s - w / 2, top(back), back)], [F.N[0] * 0.3, F.N[1] * 0.3, 1])
    fpoly(G, F, rectShape(s, w - 0.35, z + 0.25, z + h - 0.12), d + 0.07)
  }
  /** A dormer's front with its sides and roof run back to d0; its foot stands in the roof and stays open. */
  function dormerFront(part: Part, F: Face, pts: XY[], d0: number, d1: number) {
    fpoly(part, F, pts, d1)
    for (let i = 1; i < pts.length; i++) { const p = pts[i], q = pts[(i + 1) % pts.length]; quad(part, [F.P(p[0], p[1], d0), F.P(q[0], q[1], d0), F.P(q[0], q[1], d1), F.P(p[0], p[1], d1)], [(q[1] - p[1]) * F.t[0], (q[1] - p[1]) * F.t[1], p[0] - q[0]]) }
  }
  function chimney(x: number, y: number, along: boolean, z = RIDGE, w = 1.0, h = 2.3) {
    if (!detail && w < 1.4) return
    const a = along ? w : 0.45, b = along ? 0.45 : w, r = (e: number): XY[] => [[x - a - e, y - b - e], [x + a + e, y - b - e], [x + a + e, y + b + e], [x - a - e, y + b + e]]
    prism(S, r(0), z - 1.3, z + h, { top: detail ? null : S }); if (detail) prism(C, r(0.14), z + h, z + h + 0.4, { bottom: true })
  }

  // ===== massing ==============================================================
  /** A flat archivolt plate round a semicircular head. */
  function ringBand(part: Part, F: Face, s: number, w: number, spr: number, R: number, d: number, n = 6) {
    const a = archShape(s, w, 0, spr, n).slice(2), b = archShape(s, w + 2 * R, 0, spr, n).slice(2)
    for (let i = 0; i < n; i++) fpoly(part, F, [a[i], b[i], b[i + 1], a[i + 1]], d)
    soffit(part, F, b, 0, d, -1) // its outer edge
  }
  /** The soffit of an arch that stands on z0, from depth d0 to d1, shaded smoothly round the curve. */
  function soffit(part: Part, F: Face, jamb: XY[], d0: number, dz: number, out = 1) { // out = -1: the outer edge of a band
    const m = jamb.length, nm = jamb.map((p: XY, i: number): V3 => { const q = jamb[Math.max(0, i - 1)], e = jamb[Math.min(m - 1, i + 1)], ds = e[0] - q[0], dh = e[1] - q[1], l = Math.hypot(ds, dh); return out < 0 ? [(dh / l) * F.t[0], (dh / l) * F.t[1], -ds / l] : i === 0 || i === m - 1 ? [F.t[0] * (i ? -1 : 1), F.t[1] * (i ? -1 : 1), 0] : [(dh / l) * F.t[0], (dh / l) * F.t[1], -ds / l] })
    for (let i = 0; i < m - 1; i++) {
      const d1 = out > 0 && i === 0 || out > 0 && i === m - 2 ? Math.min(dz, 0) : dz // the jambs end flush
      const A = F.P(jamb[i][0], jamb[i][1], d0), B = F.P(jamb[i + 1][0], jamb[i + 1][1], d0), D = F.P(jamb[i + 1][0], jamb[i + 1][1], d1), E = F.P(jamb[i][0], jamb[i][1], d1)
      part.tri(A, B, D, undefined, undefined, undefined, [nm[i], nm[i + 1], nm[i + 1]]); part.tri(A, D, E, undefined, undefined, undefined, [nm[i], nm[i + 1], nm[i]])
    }
  }
  const seg = (r: XY[], i: number) => face(r[i], r[(i + 1) % r.length])
  const seam = detail ? FL.str - 0.2 : FL.str // where the ground floor's stone ends: behind the string course
  const mainFaces: Face[] = MAIN.slice(0, -1).map((_: XY, i: number) => seg(MAIN, i))
  mainFaces.forEach((F: Face, i: number) => { if (i < 26) { const k = i < 4 || (i > 6 && i < 11) ? W : S; fpoly(W, F, [[0, 0], [F.L, 0], [F.L, seam], [0, seam]]); fpoly(k, F, [[0, seam], [F.L, seam], [F.L, EAVE], [0, EAVE]]) } }) // the corner towers' square feet in dark stone
  const NF = face(MAIN[28], MAIN[0]) // the north front, east to west
  fpoly(W, NF, [[0, 0], [NF.L, 0], [NF.L, seam], [0, seam]]); fpoly(S, NF, [[0, seam], [NF.L, seam], [NF.L, EAVE], [0, EAVE]])
  // court walls face inward: walk the ring clockwise
  const CR = [...COURT].reverse(), courtF = CR.map((_: XY, i: number) => face(CR[i], CR[(i + 1) % 4])) // the north, east, south and west wall
  const [cN, cE, cS, cW] = courtF
  courtF.forEach((F: Face) => fpoly(S, F, [[0, 0], [F.L, 0], [F.L, EAVE], [0, EAVE]]))
  cap(C, [...MAIN.slice(0, 27), MAIN[28]], EAVE - 0.15, true, [COURT])
  // cornices and string courses
  const cor = (z: number, h: number, d: number): XY[] => detail ? [[0, z - h], [d * 0.45, z - h * 0.55], [d, z - h * 0.3], [d, z], [-0.02, z]] : [[0, z - h], [d, z], [-0.02, z]]
  const line = (z: number, h: number, d: number): XY[] => [[0, z - h], [d, z - h], [d, z], [0, z]]
  const west: XY[] = [[-81.05, 46.2], [-81.05, 6], [-80.6, 6], [-80.6, -15.1]], sw: XY[] = [[-77.77, -18.3], [-60.85, -18.25], [-60.8, -30], [-39.4, -30], [-39.4, -44.95], [-40.5, -44.95], [-41.0, -54.0]]
  const south: XY[] = [[-33.6, -63.52], [8.4, -69.25]], east: XY[] = [[17.05, -60.6], [15.95, -36.65], [16.4, -19.4], [17.7, -7.2], [19.85, -7.55], [27.45, 33.3], [28.3, 37.85]], north: XY[] = [[29.2, 50.3], [-77.1, 50.5]]
  for (const l of [west, sw, south, east, north]) {
    run(W, l, cor(EAVE, 1.0, 0.55), { ends: detail && l === sw })
    if (detail) { run(W, l, line(FL.str, 0.45, 0.25), { ends: false }); run(W, l, [[0.2, 0], [0.2, 1.9], [0, 2.05]], { ends: false }) }
  }
  for (const F of courtF) { run(W, [F.a, F.b], cor(EAVE, 0.7, 0.35), { ends: false }) }

  // ---- roofs
  const R3 = (pts: Array<[number, number, number]>, out: V3, p: Part = T) => quad(p, pts, out)
  // north wing: gable ends at the west gable and inside the Georgenbau
  const rN = 43.3
  R3([[-81.05, 50.5, EAVE], [28.7, 50.3, EAVE], [28.7, rN, RIDGE], [-69.8, rN, RIDGE]], [0, 1, 1])
  R3([[-58.75, 36.35, EAVE], [28.0, 36.35, EAVE], [28.7, rN, RIDGE], [-69.8, rN, RIDGE]], [0, -1, 1])
  R3([[28.02, 36.35, EAVE], [28.7, 50.3, EAVE], [28.7, rN, RIDGE]], [1, 0, 0], S) // its east end, up to the Georgenbau
  // west wing
  const rW = -69.8, sE = -18.0
  R3([[-81.05, 50.5, EAVE], [-80.8, sE, EAVE], [rW, sE, RIDGE], [rW, rN, RIDGE]], [-1, 0, 1]) // hipped into the north wing
  R3([[-58.75, 36.35, EAVE], [-58.75, sE, EAVE], [rW, sE, RIDGE], [rW, rN, RIDGE]], [1, 0, 1])
  R3([[-80.8, sE, EAVE], [-58.75, sE, EAVE], [rW, sE, RIDGE]], [0, -1, 0]) // its south end, behind the gable wall
  // south court wing with the flat solar roof of the small west court, and the front towards the Baerengarten
  R3([[-58.75, -6.4, EAVE], [12.0, -6.4, EAVE], [12.0, -12.2, 29.3], [-67.7, -12.2, 29.3]], [0, 1, 1]); R3([[-67.7, -12.2, 29.3], [-54.4, -12.2, 29.3], [-59.97, -12.2, 20.5]], [0, -1, 0])
  R3([[-60.8, -30, EAVE], [-36.4, -30, EAVE], [-33.86, -23.6, 29.3], [-54.4, -23.6, 29.3]], [0, -1, 1])
  R3([[-60.8, -30, EAVE], [-54.4, -23.6, 29.3], [-54.4, -12.2, 29.3], [-60.8, -12.2, EAVE]], [-1, 0, 1]) // hipped to the west
  R3([[-54.4, -23.6, 29.3], [-33.86, -23.6, 29.3], [-33.58, -12.2, 29.3], [-54.4, -12.2, 29.3]], [0, 0, 1], C)
  R3([[-33.86, -23.6, 27.9], [-33.58, -12.2, 27.9], [-33.58, -12.2, 29.3], [-33.86, -23.6, 29.3]], [1, 0, 0], C)
  R3([[-33.58, -12.2, 29.3], [-33.58, -12.95, 29.3], [12, -13.1, 29.3], [12, -12.2, 29.3]], [0, 0, 1], C); R3([[-33.58, -12.95, 27.6], [12, -13.1, 27.6], [12, -13.1, 29.3], [-33.58, -12.95, 29.3]], [0, -1, 0], C)
  R3([[12, -13.1, 25], [12, -9.68, 25], [12, -12.2, 29.3], [12, -13.1, 29.3]], [1, 0, 0], C)
  R3([[11.62, -12.2, 24], [11.76, -7, 19.5], [11.76, -7, 28.4], [11.62, -12.2, 28.4]], [-1, 0, 0], S)
  if (detail) for (let i = 0; i < 3; i++) K.box(W, -51 + i * 6, -50.8 + i * 6, -23.2, -12.6, 29.3, 29.55, 'b') // louvres
  // east wing
  const eR0: V3 = [11.45, -7.0, RIDGE], eR1: V3 = [19.9, 43.3, RIDGE]
  R3([[19.85, -7.55, EAVE], [27.45, 33.3, EAVE], eR1, eR0], [1, 0, 1]); R3([[27.45, 33.3, EAVE], [28.4, 40, EAVE], eR1], [1, 0, 1])
  R3([[3.05, -6.4, EAVE], [11.0, 36.35, EAVE], eR1, eR0], [-1, 0, 1]); R3([[11.0, 36.35, EAVE], [12, 43.3, EAVE], eR1], [-1, 0, 1])
  R3([[3.05, -6.4, EAVE], [19.85, -7.55, EAVE], eR0], [0, -1, 0], S)
  // south block: eaves, ridges, light well
  const M: XY[] = [[-34.3, -43.2], [10.8, -43], [11.6, -13], [-33.6, -12.8]], MZ = 28.4
  const r1: V3 = [-26.8, -56, 30.2], r2: V3 = [6.8, -60.4, 30.2], r4: V3 = [10.8, -43, MZ], r5: V3 = [11.43, -19.4, MZ], r6: V3 = [11.76, -7, MZ], w1: V3 = [-34.6, -55.5, 28.3], w2: V3 = [-34.3, -43.2, MZ], w3: V3 = [-34.0, -30, MZ]
  const well: V3[] = [[-22.2, -50.5, EAVE], [1.6, -54.0, EAVE], [2.5, -46.3, EAVE], [-21.6, -45.7, EAVE]]
  const e = (i: number): V3 => p3(MAIN[i], EAVE)
  R3([e(18), e(19), r2, r1], [0, -1, 1]); R3([e(18), r1, w1], [0, -1, 1]); R3([e(17), e(18), w1], [-1, -1, 1])
  R3([e(16), e(17), w1, w2], [-1, 0, 1]); R3([p3([-39.4, -44.95], EAVE), e(16), w2], [0, 1, 1]); R3([e(14), e(15), w2, w3], [-1, 0, 1]); R3([e(14), w3, [-33.86, -23.6, 29.3]], [0, -1, 1]); R3([[-34.0, -30, MZ - 0.3], [-33.86, -23.6, MZ - 0.3], [-33.86, -23.6, 29.3], w3], [1, 0, 0], C)
  R3([e(19), e(20), r2], [1, -1, 1]); R3([e(20), e(21), r4, r2], [1, 0, 1]); R3([e(21), e(22), r5, r4], [1, 0, 1]); R3([e(22), e(23), r6, r5], [1, 0, 1])
  R3([r1, r2, well[1], well[0]], [0, 1, 1]); R3([r2, r4, well[2], well[1]], [-1, 0, 1])
  const n0: V3 = [-26.8, -43.17, MZ]
  R3([n0, r4, well[2], well[3]], [0, -1, 1]); R3([r1, n0, well[3], well[0]], [1, 0, 1])
  R3([w1, r1, n0, w2], [0, 0, 1], C)
  // the membrane over the Small Court, its foot on the roofs' edges
  { const nu = detail ? 10 : 6, nv = detail ? 6 : 4, f = (u: number, v: number): V3 => {
      const A = M.map((p: XY) => p), x0 = A[0][0] + (A[3][0] - A[0][0]) * v, x1 = A[1][0] + (A[2][0] - A[1][0]) * v, y0 = A[0][1] + (A[1][1] - A[0][1]) * u, y1 = A[3][1] + (A[2][1] - A[3][1]) * u, g = 2 * u - 1, h = 2 * v - 1
      return [x0 + (x1 - x0) * u, y0 + (y1 - y0) * v, MZ + 7.7 * (1 - Math.pow(Math.abs(g), 3.2)) * (1 - Math.pow(Math.abs(h), 2.6))] }
    // lozenge cushions: each cell's centre lifted, so the steel diagonals read as creases
    for (let i = 0; i < nu; i++) for (let j = 0; j < nv; j++) {
      const a = f(i / nu, j / nv), b = f((i + 1) / nu, j / nv), c = f((i + 1) / nu, (j + 1) / nv), d = f(i / nu, (j + 1) / nv)
      if (!detail) { quad(P, [a, b, c], [0, 0, 1]); quad(P, [a, c, d], [0, 0, 1]); continue }
      const m = f((i + 0.5) / nu, (j + 0.5) / nv), k: V3 = [m[0], m[1], m[2] - 0.18] // creases on the diagonals
      for (const [p, q] of [[a, b], [b, c], [c, d], [d, a]] as Array<[V3, V3]>) quad(P, [p, q, k], [0, 0, 1])
    } }
  mark('massing')

  // ===== Georgenbau: massing and gateway ======================================
  const gbF = GB.map((_: XY, i: number) => seg(GB, i))
  const gS = gbF[0], gN = gbF[9]
  const gate = { s: gS.L / 2 + 0.1, w: 5.6, spring: 3.4, rise: 1.9 }, gateN = { s: gN.L / 2 }
  const arcN = detail ? 10 : 6
  const basket = (s: number): XY[] => { const p: XY[] = [[s - gate.w / 2, 0], [s + gate.w / 2, 0]]; for (let i = 0; i <= arcN; i++) { const a = (Math.PI * i) / arcN; p.push([s + (gate.w / 2) * Math.cos(a), gate.spring + gate.rise * Math.sin(a)]) } return p }
  const side = (s: number): XY[] => archShape(s, 2.7, 0, 3.0, detail ? 6 : 4)
  /** A wall whose openings stand on the ground: notches in its foot, each with jambs and a dark back (or open). */
  function gateWall(F: Face, top: number, gates: Array<{ shape: XY[]; depth: number; back: Part | null; cut?: boolean }>) {
    const cut = gates.filter((g: { cut?: boolean }) => detail || g.cut), foot: XY[] = [[0, 0]]
    cut.forEach((g: { shape: XY[] }) => { foot.push(g.shape[0], ...[...g.shape.slice(2)].reverse(), g.shape[1]) })
    fpoly(S, F, [...foot, [F.L, 0], [F.L, top], [0, top]])
    for (const g of gates) if (!cut.includes(g)) fpoly(C, F, g.shape, 0.08)
    else if (g.back) { K.reveal(W, F, g.shape, -g.depth, F === gS || F === gN ? 0.1 : 0); fpoly(g.back, F, g.shape, -g.depth) }
  }
  gbF.forEach((F: Face, i: number) => {
    if (i === 12) { fpoly(S, F, [[0, 0], [2.15, 0], [2.15, EAVE], [F.L, EAVE], [F.L, GBE], [0, GBE]]); return } // shared with the north wing below its eaves
    if (i === 0 || i === 9) {
      const s = i ? gateN.s : gate.s, o = i ? 7.3 : 5.05
      gateWall(F, GBE, [{ shape: side(s - o), depth: 1.6, back: C }, { shape: basket(s), depth: 0, back: null, cut: true }, { shape: side(s + o), depth: 1.6, back: C }])
    } else if (i === 7) gateWall(F, GBE, [{ shape: archShape(F.L * 0.62, 2.6, 0, 3.6, detail ? 6 : 4), depth: 0.9, back: C }]) // the smaller front towards Augustusstrasse
    else if (i === 3) gateWall(F, GBE, [{ shape: archShape(14.6, 3.2, 0, 2.9, detail ? 6 : 4), depth: 1.6, back: C }, { shape: archShape(19.8, 3.2, 0, 2.9, detail ? 6 : 4), depth: 1.6, back: C }]) // two gateways to the Stallhof
    else fpoly(S, F, [[0, 0], [F.L, 0], [F.L, GBE], [0, GBE]])
  })
  { // the passage: jambs and vault from front to front
    const a = basket(gate.s).slice(1), b = basket(gateN.s).slice(1).concat([basket(gateN.s)[0]]), A = [...a, basket(gate.s)[0]], n = A.length
    const Bq = b.map(([s, h]: XY): XY => [2 * gateN.s - s, h]), cx = (gS.P(gate.s, 0)[0] + gN.P(gateN.s, 0)[0]) / 2, cy = (gS.P(gate.s, 0)[1] + gN.P(gateN.s, 0)[1]) / 2
    for (let i = 0; i < n - 1; i++) {
      const p = gS.P(A[i][0], A[i][1]), q = gS.P(A[i + 1][0], A[i + 1][1]), r = gN.P(Bq[i + 1][0], Bq[i + 1][1]), t = gN.P(Bq[i][0], Bq[i][1])
      const m = [(p[0] + q[0] + r[0] + t[0]) / 4, (p[1] + q[1] + r[1] + t[1]) / 4, (p[2] + q[2] + r[2] + t[2]) / 4]
      quad(W, [p, q, r, t], [cx - m[0], cy - m[1], 2 - m[2]])
    }
  }
  // roofs
  const g0: V3 = [45.35, 65.55, 38.4], tt: V3 = [43.1, 57.7, 38.4], pl: V3[] = [[37, 40.8, 34.9], [49.6, 39.6, 34.9], [50.6, 50.5, 34.9], [38, 53, 34.9]]
  const ge = (i: number): V3 => p3(GB[i], GBE)
  R3([ge(12), ge(11), pl[3]], [-1, 0, 1]); R3([ge(11), tt, pl[3]], [-1, 0, 1]); R3([ge(11), ge(10), g0, tt], [-1, 0, 1])
  R3([ge(9), g0, tt], [1, 0, 1]); R3([ge(9), ge(8), pl[2], tt], [1, 0, 1]); R3([tt, pl[3], pl[2]], [0, -1, 1]); R3([ge(4), ge(8), pl[2]], [1, 0, 1])
  R3([ge(12), ge(0), pl[0], pl[3]], [-1, 0, 1]); R3([ge(0), ge(1), pl[1], pl[0]], [0, -1, 1]); R3([ge(1), [52.3, 34.8, GBE], pl[1]], [0, -1, 1]); R3([[52.3, 34.8, GBE], ge(4), pl[2], pl[1]], [1, 0, 1])
  R3(pl, [0, 0, 1], C)
  const wd = detail ? 0.08 : 0; R3([gN.P(0, GBE, -wd), gN.P(gN.L, GBE, -wd), [g0[0] - gN.N[0] * wd, g0[1] - gN.N[1] * wd, 38.4]], gN.N, S); quad(S, [gN.P(0, GBE - 0.12, -wd), gN.P(gN.L, GBE - 0.12, -wd), gN.P(gN.L, GBE, -wd), gN.P(0, GBE, -wd)], gN.N); if (detail) for (const e of [0, gN.L]) R3([gN.P(e, GBE, 0), g0, [g0[0] - gN.N[0] * 0.08, g0[1] - gN.N[1] * 0.08, 38.4], gN.P(e, GBE, -0.08)], [0, 0, -1]) // the wall behind the north gable, its roof's edge
  R3([gN.P(0, GBE - 0.08, 0), gN.P(gN.L, GBE - 0.08, 0), gN.P(gN.L, GBE - 0.08, -0.1), gN.P(0, GBE - 0.08, -0.1)], [0, 0, 1], S)
  { const a = ge(1), b = ge(2), c = ge(3), d: V3 = [52.3, 34.8, GBE], q0: V3 = [45.6, 28.6, 33.2], q1: V3 = [47.4, 38.5, 33.2] // the wing along the Stallhof
    R3([a, b, q0, q1], [-1, 0, 1]); R3([b, c, q0], [0, -1, 1]); R3([c, d, q1, q0], [1, 0, 1]) }
  { const a = ge(4), b = ge(5), c = ge(6), d = ge(7), f = ge(8), q0: V3 = [51, 50.8, 33.0], q1: V3 = [62.3, 50.3, 33.0]
    R3([a, b, q1, q0], [-0.4, -1, 1]); R3([b, c, q1], [1, -1, 1]); R3([c, d, q1], [1, 0, 1]); R3([d, f, q0, q1], [0.4, 1, 1]) }
  const gbW: XY[] = [GB[11], GB[12]].map((p: XY): XY => p)
  run(W, [GB[10], ...gbW], cor(GBE, 0.9, 0.5), {}); run(W, [GB[9], GB[10]], cor(GBE, 0.9, 0.5), {}); run(W, [GB[0], GB[1], GB[2], GB[3], GB[4], GB[5], GB[6], GB[7], GB[8]], cor(GBE, 0.9, 0.5), {})
  mark('georgenbau mass')

  // ===== Langer Gang ==========================================================
  const lS = face(LG.s0, LG.s1), lN = face(LG.n1, LG.n0), lE = face(LG.s1, LG.n1)
  {
    const rid = (p: XY, q: XY): V3 => [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2, LGR], a = rid(LG.s0, LG.n0), b = rid(LG.s1, LG.n1)
    R3([p3(LG.s0, LGE), p3(LG.s1, LGE), b, a], [-0.4, -1, 1]); R3([p3(LG.n0, LGE), p3(LG.n1, LGE), b, a], [0.4, 1, 1])
    R3([p3(LG.s1, 0), p3(LG.n1, 0), p3(LG.n1, LGE), b, p3(LG.s1, LGE)], [...lE.o, 0])
    fpoly(S, lN, [[0, 0], [lN.L, 0], [lN.L, 9], [0, 9]]); fpoly(W, lN, [[0, 9], [lN.L, 9], [lN.L, LGE], [0, LGE]])
    const n = detail ? 22 : 11, pit = lS.L / n, w = pit - (detail ? 0.75 : 1.3), spr = 4.6, r = w / 2, top = 8.0, dep = 4.0
    const arches = Array.from({ length: n }, (_: unknown, i: number) => archShape((i + 0.5) * pit, w, 0, detail ? spr : 3.6, detail ? 6 : 3))
    // arcade: the front in one strip per bay, the vaulted walk behind it
    arches.forEach((sh: XY[], i: number) => {
      const s0 = i * pit, s1 = s0 + pit, ar = sh.slice(2) // right springing over the crown to the left one
      fpoly(S, lS, [[s0, 0], [sh[0][0], 0], ...[...ar].reverse(), [sh[1][0], 0], [s1, 0], [s1, top], [s0, top]])
      soffit(S, lS, [sh[0], ...[...sh.slice(2)].reverse(), sh[1]], detail ? -0.7 : -1.6, detail ? 0.08 : 0)
      if (detail) {
        ringBand(W, lS, (i + 0.5) * pit, w, spr, 0.32, 0.08)
        const p = at(lS, s0, 0.22); if (i) lathe(S, p[0], p[1], [[0.46, 0.9], [0.36, 4.0], [0.55, 4.6]], 6)
      }
    })
    if (detail) { quad(W, [lS.P(0, 0, -dep), lS.P(lS.L, 0, -dep), lS.P(lS.L, top - 0.9, -dep), lS.P(0, top - 0.9, -dep)], lS.N)
      quad(C, [lS.P(0, top - 0.9, -dep), lS.P(lS.L, top - 0.9, -dep), lS.P(lS.L, top - 0.9, -0.7), lS.P(0, top - 0.9, -0.7)], [0, 0, -1])
      for (const s of [0.15, lS.L - 0.15]) quad(C, [lS.P(s, 0, -dep), lS.P(s, 0, -0.7), lS.P(s, top - 0.9, -0.7), lS.P(s, top - 0.9, -dep)], [lS.t[0] * (s > 1 ? -1 : 1), lS.t[1] * (s > 1 ? -1 : 1), 0])
      arches.forEach((sh: XY[], i: number) => { const s0 = i * pit, s1 = s0 + pit; fpoly(C, lS, [[s0, 0], [sh[0][0], 0], ...[...sh.slice(2)].reverse(), [sh[1][0], 0], [s1, 0], [s1, top - 0.9], [s0, top - 0.9]], -0.7, -1) })
    } else arches.forEach((sh: XY[]) => fpoly(W, lS, sh, -1.6))
    void r
    fpoly(S, lS, [[0, top], [lS.L, top], [lS.L, LGE], [0, LGE]])
    run(W, [LG.s0, LG.s1], line(top + 0.35, 0.35, 0.2), {}); run(W, [LG.s0, LG.s1], cor(LGE, 0.5, 0.35)); run(W, [LG.n1, LG.n0], cor(LGE, 0.6, 0.45))
  }
  mark('langer gang mass')

  // ===== polygonal shafts =====================================================
  const ring = (c: XY, ap: number, n: number, ph = 0): XY[] => Array.from({ length: n }, (_: unknown, i: number): XY => { const a = ph + (2 * Math.PI * (i + 0.5)) / n, r = ap / Math.cos(Math.PI / n); return [c[0] + r * Math.cos(a), c[1] + r * Math.sin(a)] })
  /** Flat-sided stages: [apothem, z] from the bottom up; `n` sides, one of them facing `ph`. */
  function stages(part: Part, c: XY, prof: XY[], n = 8, ph = 0, top = false, soft = false) {
    if (!detail || soft) { lathe(part, c[0], c[1], prof.map(([r, z]: XY): XY => [r / Math.cos(Math.PI / n), z]), n, { ph: ph + Math.PI / n, top }); return }
    for (let k = 0; k < prof.length - 1; k++) {
      const [r0, z0] = prof[k], [r1, z1] = prof[k + 1], A = ring(c, r0, n, ph), B = ring(c, r1, n, ph)
      for (let i = 0; i < n; i++) { const j = (i + 1) % n, m: V3 = [(A[i][0] + A[j][0]) / 2 - c[0], (A[i][1] + A[j][1]) / 2 - c[1], 0], l = Math.hypot(m[0], m[1]) || 1
        quad(part, r1 < 0.01 ? [p3(A[i], z0), p3(A[j], z0), [c[0], c[1], z1]] : [p3(A[i], z0), p3(A[j], z0), p3(B[j], z1), p3(B[i], z1)], [(m[0] / l) * (z1 - z0), (m[1] / l) * (z1 - z0), r0 - r1]) }
    }
    if (top) { const [r, z] = prof[prof.length - 1]; cap(part, ring(c, r, n, ph), z) }
  }
  /** Side i of a stage as a wall frame, its middle at s = L / 2. */
  const sideF = (c: XY, ap: number, n: number, i: number, ph = 0): Face => { const r = ring(c, ap, n, ph); return face(r[(i + n - 1) % n], r[i % n]) } // i = 0 faces ph
  /** A thin railing or parapet round a ring. */
  const rail = (part: Part, r: XY[], z: number, h: number, t = 0.14) => { // both sides, corners shaded smoothly
    const m = r.length, u = offsetLine(r, 1, true).map((p: XY, i: number): V3 => [p[0] - r[i][0], p[1] - r[i][1], 0]), sides = detail ? [1, -1] : [1]
    const top = (k: number, f: number): V3 => [r[k][0] + u[k][0] * t * f, r[k][1] + u[k][1] * t * f, z + h]
    if (detail) for (let i = 0; i < m; i++) { const j = (i + 1) % m; poly(part, [top(i, 1), top(j, 1), top(j, -1), top(i, -1)], [0, 0, 1]) } else cap(part, orient(r.map((_: XY, k: number): XY => [top(k, 1)[0], top(k, 1)[1]]), true), z + h)
    for (const f of sides) for (let i = 0; i < m; i++) {
      const j = (i + 1) % m, P0 = (k: number, zz: number): V3 => [r[k][0] + u[k][0] * t * f, r[k][1] + u[k][1] * t * f, zz], N = (k: number): V3 => { const l = Math.hypot(u[k][0], u[k][1]) * f; return [u[k][0] / l, u[k][1] / l, 0] }
      part.tri(P0(i, z), P0(j, z), P0(j, z + h), undefined, undefined, undefined, [N(i), N(j), N(j)]); part.tri(P0(i, z), P0(j, z + h), P0(i, z + h), undefined, undefined, undefined, [N(i), N(j), N(i)])
    }
  }
  const ball = (part: Part, x: number, y: number, z: number, r: number) => lathe(part, x, y, detail ? [[0, z - r], [r * 0.8, z - r * 0.55], [r * 0.95, z + r * 0.25], [0, z + r]] : [[0, z - r], [r, z], [0, z + r]], detail ? 5 : 4)
  const lite = (a: XY[], b: XY[]) => (detail ? a : b)

  // ===== the Hausmannsturm ====================================================
  {
    const c = HM, q = 7.6, z0 = 25, z1 = 33, hs = q * Math.tan(Math.PI / 8)
    for (let i = 0; i < 4; i++) { // square foot, its corners drawn in under copper broaches
      const a = (Math.PI / 2) * i, o: XY = [Math.round(Math.cos(a)), Math.round(Math.sin(a))], t: XY = [-o[1], o[0]]
      const F = face([c[0] + o[0] * q - t[0] * q, c[1] + o[1] * q - t[1] * q], [c[0] + o[0] * q + t[0] * q, c[1] + o[1] * q + t[1] * q])
      const foot = i === 1 ? 0 : EAVE
      fpoly(W, F, [[0, foot], [F.L, foot], [F.L, z0], [q + hs, z1], [q - hs, z1], [0, z0]])
      const F2 = ring(c, q, 8), v = F2[i * 2], w = F2[(i * 2 + 1) % 8]
      quad(C, [F.P(F.L, z0), p3(v, z1), p3(w, z1)], [o[0] + t[0], o[1] + t[1], 1])
      if (i === 1) { fbox(W, F, 0, F.L, FL.str - 0.45, FL.str, 0, 0.3, 'k'); fbox(W, F, 0, F.L, EAVE - 0.9, EAVE, 0, 0.5, 'k'); for (const [h0, h1] of [[FL.a0, FL.a1], [FL.b0, FL.b1], [21.6, 24]]) win(F, q, { w: 1.2, pair: true, h0, h1, frame: S, low: false }) }
      if (detail && i !== 1) fbox(S, F, i === 2 ? 0 : -0.15, i ? F.L + 0.15 : F.L, 24.7, 25.1, 0, 0.2, 'k')
    }
    stages(W, c, lite([[q, z1], [q, 35.5], [7.95, 36.1], [8.0, 36.5], [8.7, 37.0], [8.7, 37.5]], [[q, z1], [q, 35.5], [8.7, 37.0], [8.7, 37.5]]), 8, 0, detail)
    rail(S, ring(c, 8.5, 8), 37.5, 1.15, 0.09) // the gilded railing
    stages(W, c, lite([[7.0, 37.5], [7.0, 43.4], [7.25, 43.5], [7.25, 43.9], [7.0, 44.0], [7.0, 49.0], [7.35, 49.3], [7.5, 50.0], [8.7, 50.7]], [[7.0, 37.5], [7.0, 49.2], [8.7, 50.7]]))
    stages(C, c, lite([[8.7, 50.7], [8.75, 51.1], [8.5, 51.4], [8.45, 53.3], [8.0, 55.6], [7.0, 57.8], [5.6, 59.6], [4.5, 60.5], [4.35, 60.9], [4.35, 62.4], [4.05, 62.6]], [[8.7, 50.7], [8.6, 51.3], [8.3, 54.5], [6.6, 58.4], [4.35, 60.8], [4.05, 62.6]]))
    for (let i = 0; i < 8; i++) {
      const F = sideF(c, 7.0, 8, i), m = F.L / 2
      if (detail) {
        fpoly(S, F, archShape(m, 3.3, 38.3, 46.2, 6), 0.045); fpoly(W, F, archShape(m, 2.7, 38.3, 46.2, 6), 0.09)
        win(F, m, { w: 1.3, h0: 39.6, h1: 42.6, frame: S, d: 0.05 }); fpoly(S, F, discShape(m, 45.6, 1.05, 6), 0.14); fpoly(G, F, discShape(m, 45.6, 0.65, 6), 0.19)
        const D = sideF(c, 8.75, 8, i), k = D.L / 2 // the dome's pale round windows
        extrude(S, D, discShape(k, 54.4, 1.3, 8), -1.1, 0, { back: false }); fpoly(G, D, discShape(k, 54.4, 0.75, 8), 0.08)
      } else { fpoly(G, F, rectShape(m, 1.5, 39.4, 42.8), 0.08); const A = sideF(c, 8.52, 8, i), B = sideF(c, 8.36, 8, i), a = A.L / 2, b = B.L / 2; quad(S, [A.P(a - 1.05, 52.6), A.P(a + 1.05, 52.6), B.P(b + 1.05, 54.45), B.P(b - 1.05, 54.45)], A.N) } // laid on the dome
      if (i % 2) { const E = sideF(c, q, 8, i), k = E.L / 2; fpoly(detail ? T : S, E, discShape(k, 34.1, 1.3, detail ? 10 : 6), 0.045); if (detail) fpoly(G, E, discShape(k, 34.1, 0.75, 8), 0.085) } // clock dials
      // the open lantern: eight arches one sees through
      const La = sideF(c, 4.05, 8, i), l = La.L / 2, w = La.L - 1.15, n = detail ? 5 : 3, sh = archShape(l, w, 63.6, 66.0, n)
      if (detail) {
        fpoly(C, La, [[0, 62.6], [La.L, 62.6], [La.L, 68.2], [0, 68.2]], 0, 1, [sh]); K.reveal(C, La, sh, -0.45, 0)
        const Li = sideF(c, 3.6, 8, i), li = Li.L / 2; fpoly(C, Li, [[0, 62.6], [Li.L, 62.6], [Li.L, 68.2], [0, 68.2]], 0, -1, [sh.map(([s, h]: XY): XY => [s - l + li, h])])
        fbox(S, La, l - w / 2, l + w / 2, 63.6, 64.4, -0.3, -0.2, 'lrb')
        const g = sideF(c, 4.6, 8, i), gp = g.P(0, 0); ball(S, gp[0], gp[1], 69.0, 0.5) // gilded balls
      } else { fpoly(C, La, [[0, 62.6], [La.L, 62.6], [La.L, 68.2], [0, 68.2]]); fpoly(G, La, sh, 0.08) }
    }
    if (detail) { cap(C, ring(c, 3.6, 8), 63.4); cap(C, ring(c, 3.6, 8), 67.9, false) }
    stages(C, c, lite([[4.05, 68.2], [4.35, 68.4], [4.8, 69.3], [4.75, 69.7], [3.5, 70.2], [2.3, 71.2], [1.8, 72.2]], [[4.05, 68.2], [4.75, 69.5], [2.6, 70.8], [1.8, 72.2]]), 8, 0, false, true)
    lathe(C, c[0], c[1], lite([[1.7, 71.9], [2.6, 72.7], [3.4, 74.0], [3.3, 75.2], [2.4, 76.2], [1.5, 77.0], [1.1, 78.5], [0.62, 84.5], [0.24, 93.1]], [[2.1, 71.4], [3.4, 74.2], [1.4, 77.0], [0.62, 84.5], [0.24, 93.1]]), detail ? 10 : 5)
    if (detail) for (let i = 0; i < 8; i++) { const F = sideF(c, 3.45, 8, i); extrude(C, F, discShape(F.L / 2, 74.6, 0.85, 6), -0.7, 0.05, { back: false }); fpoly(G, F, discShape(F.L / 2, 74.6, 0.5, 6), 0.12) }
    if (detail) ball(S, c[0], c[1], 93.7, 0.75); limb(S, [c[0], c[1], detail ? 94.2 : 92.6], [c[0], c[1], 98.97], 0.12, 0.05)
    { const F = face([c[0] - 2, c[1]], [c[0] + 2, c[1]]); extrude(S, F, [[0.7, 96.3], [3.0, 96.0], [3.4, 96.5], [3.0, 97.0], [0.7, 96.7]], -0.05, 0.05) } // the vane
    // the astronomical clock and the window over the altan
    const F = face([c[0] - q, c[1] - q], [c[0] + q, c[1] - q])
    fpoly(S, F, rectShape(q, 3.3, 29.9, 33.2 - 0.3), 0.08); if (detail) { fpoly(C, F, discShape(q, 31.4, 1.35, 10), 0.15); fpoly(S, F, discShape(q, 31.4, 0.75, 8), 0.22) }
    win(F, q, { w: 0.95, pair: true, h0: 26.4, h1: 28.8, frame: S })
  }
  mark('hausmannsturm')

  // ===== the two octagonal corner towers ======================================
  for (const c of [[-80.3, 49.7], [-81.25, -18.65]] as XY[]) {
    const sq = (e: number): XY[] => [[c[0] - e, c[1] - e], [c[0] + e, c[1] - e], [c[0] + e, c[1] + e], [c[0] - e, c[1] + e]]
    run(W, sq(3.5), detail ? [[0, 18.3], [0.35, 18.9], [0.75, 19.3], [0.75, 19.8]] : [[0, 18.6], [0.75, 19.4], [0.75, 19.8]], { closed: true })
    if (detail) cap(W, sq(4.25), 19.8); if (detail) balustrade(W, [...sq(4.05), sq(4.05)[0]], 19.8, 1.1, { t: 0.24, postW: 0.5, post: 4, pitch: 0.8, hid: (x: number, y: number) => c[1] > 0 ? x > -79.9 && y < 49.5 : x > -79.5 && y > -18.2 }); else rail(W, sq(4.05), 19.8, 1.1)
    for (const z of detail ? [FL.str, 13.4] : [FL.str]) run(W, sq(3.55), [[-0.4, z - 0.4], [0.3, z - 0.3], [0.3, z], [-0.4, z]], { closed: true })
    stages(W, c, lite([[3.35, 19.8], [3.35, 22.6], [3.5, 22.9], [3.3, 23.1], [3.3, 29.0], [3.85, 29.8], [3.85, 30.2]], [[3.3, 19.8], [3.3, 29.0], [3.85, 29.8], [3.85, 30.2]]))
    stages(C, c, lite([[3.85, 30.2], [3.6, 31.6], [3.2, 32.8], [2.2, 34.0], [1.2, 35.0]], [[3.85, 30.2], [3.55, 31.7], [2.3, 33.8], [1.2, 34.9]]), 8, 0, false, true)
    stages(C, c, lite([[1.24, 34.95], [1.1, 35.2], [1.1, 37.6], [1.6, 37.9], [1.55, 38.2], [1.3, 39.0], [0.6, 39.8], [0.25, 40.3]], [[1.25, 34.8], [1.1, 37.6], [1.6, 38.0], [0.25, 40.3]]), 8, 0, false, true)
    lathe(C, c[0], c[1], lite([[0.33, 40.2], [0.2, 41.8], [0.42, 42.1], [0.16, 42.4], [0.12, 44.6], [0, 47.1]], [[0.4, 40.0], [0, 47.1]]), detail ? 6 : 4)
    if (detail) { ball(C, c[0], c[1], 44.7, 0.32); const F = face([c[0] - 1, c[1]], [c[0] + 1, c[1]]); extrude(C, F, [[1.05, 45.9], [2.0, 45.8], [2.0, 46.4], [1.05, 46.2]], -0.04, 0.04) }
    for (let i = 0; i < 8; i++) {
      const F = sideF(c, detail ? 3.26 : 3.3, 8, i), m = F.L / 2
      if (detail || i % 2 === 0) { if (detail) { fpoly(S, F, archShape(m, 1.8, 23.95, 27.3, 4), 0.085); fpoly(G, F, archShape(m, 1.25, 24.2, 27.3, 4), 0.125) } else fpoly(G, F, rectShape(m, 1.4, 24.2, 27.8), 0.08) }
      if (detail) {
        const N = sideF(c, 3.31, 8, i); fpoly(G, N, rectShape(m, 0.9, 20.9, 22.1), 0.08)
        const La = sideF(c, 1.075, 8, i); fpoly(G, La, archShape(La.L / 2, 0.52, 35.7, 36.9, 4), 0.07)
        if (i % 2 === 0) { const D = sideF(c, 3.75, 8, i), k = D.L / 2; dormerFront(W, D, [[k - 1.0, 30.2], [k + 1.0, 30.2], [k + 1.0, 31.8], [k, 32.7], [k - 1.0, 31.8]], -1.0, 0); fpoly(G, D, discShape(k, 31.4, 0.45, 8), 0.07); const p = at(D, k, -0.2); lathe(W, p[0], p[1], [[0.16, 32.5], [0.16, 32.8], [0, 33.7]], 4) }
      }
    }
    // the shaft below the balcony: corner pilasters and tall windows on the free sides
    for (const [a, b] of c[1] > 0 ? [[2, 3], [3, 0]] : [[3, 0], [0, 1]] as Array<[number, number]>) {
      const r = sq(3.5), F = face(r[a], r[b]); if (c[1] > 0) void 0
      row(F, [F.L / 2], { w: 1.7, h0: 14.2, h1: 17.4, frame: S, hood: 'tri', d: 0.06 }); row(F, [F.L / 2], { w: 1.7, h0: 9.3, h1: 12.4, frame: S, d: 0.06 })
      if (detail) { row(F, [F.L / 2], { w: 1.6, h0: 2.4, h1: 6.0, arch: true, frame: S, d: 0.06 }); for (const g of [0.8, F.L - 0.8]) for (const [u, v] of [[FL.str, 13.0], [13.4, 18.65]]) fbox(W, F, g - 0.45, g + 0.45, u, v, 0, 0.2, 'ktb') }
    }
  }
  mark('corner towers')

  // ===== the four stair towers of the Large Court =============================
  ;([[-55.9, 33.5, -1], [-56.5, -4.5, 1], [1.4, -3.9, 1], [6.7, 32.9, -1]] as Array<[number, number, number]>).forEach(([x, y, north]: [number, number, number]) => {
    const c: XY = [x, y], lo = north < 0 ? 3.85 : 3.7
    stages(S, c, [[lo, 0], [lo, EAVE + 0.3]], 8, 0, true)
    if (detail) for (const z of [FL.str, 13.6, EAVE + 0.3]) stages(W, c, [[lo, z - 0.6], [lo + 0.42, z - 0.1], [lo, z + 0.02]], 8, 0, false, true)
    if (detail) { rail(C, ring(c, lo + 0.25, 8), EAVE + 0.2, 1.1, 0.05); if (north < 0) rail(C, ring(c, lo + 0.25, 8), FL.str - 0.1, 1.1, 0.05) }
    const cx = -26, cy = 15
    for (let i = 0; i < 8; i++) {
      const F = sideF(c, lo, 8, i), m = F.L / 2, seen = F.o[0] * (cx - x) + F.o[1] * (cy - y) > 6
      if (!seen) continue
      if (!detail) { if (i % 2 === 0) continue; fpoly(C, F, rectShape(m, 1.9, 9.0, 18.4), 0.07); fpoly(G, F, rectShape(m, 1.0, 14.6, 16.8), 0.14); continue }
      for (const [u, v] of [[FL.str + 0.2, 12.9], [13.8, 19.0]]) { fpoly(C, F, rectShape(m, F.L - 1.0, u, v), 0.045); fpoly(S, F, [[m - 0.85, u + 0.7], [m + 0.85, u + 0.7], [m + 0.85, u + 3.1], [m + 1.05, u + 3.2], [m, u + 3.9], [m - 1.05, u + 3.2], [m - 0.85, u + 3.1]], 0.09); fpoly(G, F, rectShape(m, 0.95, u + 1.0, u + 2.9), 0.135) }
      for (const g of [0.27, F.L - 0.27]) fbox(north < 0 ? W : S, F, g - 0.22, g + 0.22, 1.0, EAVE - 0.05, 0, 0.18, 'ktb')
      if (i % 2) fpoly(C, F, archShape(m, 1.4, 0, 3.0, 5), 0.08); else { fpoly(C, F, rectShape(m, 1.5, 2.6, 5.2), 0.08); fpoly(G, F, rectShape(m, 0.9, 2.9, 4.9), 0.17) }
    }
    const n = 6
    if (detail) { // octagonal, so that the windows lie on the walls
      stages(S, c, [[3.25, EAVE + 0.3], [3.25, 25.2]]); stages(C, c, [[3.25, 25.2], [3.25, 26.0]]); stages(W, c, [[3.25, 26.0], [3.6, 26.3], [3.6, 26.6]], 8, 0, false, true)
      stages(C, c, [[3.6, 26.6], [3.35, 27.9], [2.4, 29.5], [0.95, 30.4]], 8, 0, false, true)
    } else { lathe(S, x, y, [[3.25, EAVE + 0.3], [3.25, 26.2]], n, { top: false }); lathe(C, x, y, [[3.25, 25.9], [3.6, 26.3], [3.1, 28.6], [0.95, 30.4]], n, { top: false }) }
    lathe(C, x, y, lite([[1.05, 30.1], [0.95, 32.6], [1.4, 32.9], [0.55, 34.1], [0, 38.1]], [[1.36, 29.9], [1.2, 32.9], [0.45, 34.3], [0, 38.1]]), detail ? 8 : 4)
    if (detail) {
      for (let i = 0; i < 8; i++) {
        const F = sideF(c, 3.215, 8, i), m = F.L / 2
        fpoly(C, F, rectShape(m, 1.6, 20.6, 24.9), 0.08); fpoly(S, F, rectShape(m, 1.2, 22.2, 24.6), 0.12); fpoly(G, F, rectShape(m, 0.85, 22.4, 24.3), 0.16)
        const L2 = sideF(c, 0.925, 8, i); fpoly(G, L2, rectShape(L2.L / 2, 0.36, 31.1, 32.2), 0.045)
        if (i % 4 === (north < 0 ? 1 : 3) || (i === 5 && north > 0)) { const D = sideF(c, 3.2, 8, i), k = D.L / 2; dormerFront(C, D, [[k - 0.5, 27.6], [k + 0.5, 27.6], [k + 0.5, 28.7], [k, 29.2], [k - 0.5, 28.7]], -1.0, 0.1); fpoly(G, D, rectShape(k, 0.5, 27.9, 28.6), 0.14) }
      }
    }
  })
  mark('court towers')

  // ===== the round towers on the Taschenberg ==================================
  for (const c of [[-37.3, -58.8], [12.9, -65.8]] as XY[]) {
    const n = detail ? 16 : 8, [x, y] = c, R = 4.55, fat = detail ? 1 : 1 / Math.cos(Math.PI / 8) // the low octagon's flats lie on the drum
    const turn = { ph: detail ? Math.PI / 16 : 0 } // the low octagon's flats face the windows
    const band = (z: number, r: number, h = 0.45, d = 0.3) => lathe(W, x, y, [[r, z - h], [r + d, z - h * 0.2], [r, z + 0.02]], n, { top: false, ...turn })
    lathe(W, x, y, lite([[R + 0.2, 0], [R + 0.2, 2.0], [R, 2.2], [R, 17.7], [R + 0.85, 18.9], [R + 0.85, 19.3]], [[R * fat, 0], [R * fat, 17.8], [5.78, 19.3]]), n, { ...turn, top: detail })
    const br = ring(c, detail ? 4.85 : 5.15, detail ? 10 : 8, detail ? 0 : -Math.PI / 8); if (detail) balustrade(W, br, 19.3, 1.1, { t: 0.24, closed: true, postW: 0.45, post: 99, pitch: 1.15, hid: (x: number, y: number) => c[0] < 0 ? x > -34.3 || (y > -54.7 && x > -40) : x < 8.6 || y > -62.5 }); else rail(W, br, 19.3, 1.1)
    if (c[0] > 0) { band(8.4, R, 0.9, 0.9); if (detail) balustrade(W, ring(c, 4.9, 10), 8.2, 1.15, { t: 0.22, closed: true, postW: 0.45, post: 99, pitch: 1.4 }) } else if (detail) band(FL.str, R)
    if (detail) band(13.4, R)
    lathe(S, x, y, [[3.95 * fat, 19.3], [3.95 * fat, 30.2]], n, { top: false, ...turn })
    if (detail) for (const z of [23.9]) lathe(W, x, y, [[3.9, z - 0.7], [4.08, z - 0.4], [3.9, z]], n, { top: false, ...turn })
    if (detail) lathe(W, x, y, [[3.95, 30.0], [4.4, 30.54]], n, { top: false, ...turn })
    lathe(C, x, y, lite([[4.4, 30.54], [4.05, 31.3], [3.85, 32.9], [3.05, 34.3], [1.2, 35.4]], [[4.2, 30.1], [4.5, 30.7], [4.0, 32.2], [2.9, 34.3], [1.2, 35.4]]), n, { top: false, ...turn })
    lathe(P, x, y, lite([[1.35, 35.3], [1.05, 35.9], [1.05, 37.6], [1.6, 38.0], [1.25, 38.9], [0.5, 39.5], [0.24, 40.4], [0, 45.2]], [[1.5, 35.2], [1.05, 37.6], [1.6, 38.1], [0.4, 39.8], [0, 45.2]]), detail ? 8 : 5)
    if (detail) ball(S, x, y, 43.6, 0.26)
    for (let i = 0; i < 8; i++) {
      const F = sideF(c, detail ? 3.875 : 3.95, 8, i, Math.PI / 8), m = F.L / 2
      if (detail) {
        fpoly(W, F, archShape(m, 1.4, 24.4, 27.4, 5), 0.045); fpoly(G, F, archShape(m, 0.95, 24.7, 27.4, 5), 0.09); fpoly(G, F, archShape(m, 1.0, 20.2, 21.6, 4), 0.06)
        const L2 = sideF(c, 0.965, 8, i, Math.PI / 8); fpoly(G, L2, discShape(L2.L / 2, 36.8, 0.28, 6), 0.055)
        if (i % 2 === 0) { const D = sideF(c, 4.15, 8, i, Math.PI / 8), k = D.L / 2; dormerFront(W, D, [[k - 0.75, 30.8], [k + 0.75, 30.8], [k + 0.75, 32.7], [k, 33.5], [k - 0.75, 32.7]], -1.4, 0.05); fpoly(G, D, rectShape(k, 0.65, 31.3, 32.4), 0.13) }
      } else if (i % 2 === 0) fpoly(G, F, rectShape(m, 1.5, 24.6, 28), 0.1)
      const E = sideF(c, detail ? R * Math.cos(Math.PI / 16) - 0.03 : R + 0.03, 8, i, Math.PI / 8), outward = E.o[0] * (x + 12) + E.o[1] * (y + 40)
      if (outward < 2) continue
      if (detail) { win(E, E.L / 2, { w: 1.0, h0: FL.b0, h1: FL.b1, frame: S }); win(E, E.L / 2, { w: 1.0, h0: FL.a0, h1: FL.a1, frame: S }); win(E, E.L / 2, { w: 1.0, h0: 2.6, h1: 6.6, arch: true, frame: S }) }
      else if (i % 2) { fpoly(G, E, rectShape(E.L / 2, 1.8, FL.b0, FL.b1), 0.1); fpoly(G, E, rectShape(E.L / 2, 1.8, FL.a0, FL.a1), 0.1) }
    }
  }
  mark('south towers')

  // ===== gables ===============================================================
  const mw = [face([-81.05, 46.2], [-81.05, 6]), face([-80.6, 6], [-80.6, -15.1])]
  const sf = MAIN.map((_: XY, i: number) => seg(MAIN, i))
  type G = { F: Face; s: number; w: number; top?: number; apex?: number; len: number; up?: Part; st?: Part; n2?: number; wide?: boolean; second?: number; eye?: boolean }
  const gs: G[] = [
    // north front (s runs west from the Georgenbau)
    { F: NF, s: 12.2, w: 6.1, len: 7.2, up: W }, { F: NF, s: 32.5, w: 6.2, len: 7.2, up: W }, { F: NF, s: 75.5, w: 6.2, len: 7.2, up: W }, { F: NF, s: 98.0, w: 7.4, len: 7.2, up: W },
    // west front
    { F: mw[0], s: 4.9, w: 4.9, len: 11, up: W }, { F: mw[0], s: 30.4, w: 9.8, len: 11.2, wide: true }, { F: mw[1], s: 16.0, w: 5.4, len: 10.8, eye: true },
    // the front towards the Baerengarten and its return
    { F: sf[11], s: 8.3, w: 8.2, len: 9, up: W, n2: 3.9 }, { F: sf[12], s: 7.2, w: 4.5, len: 6.6, up: W, apex: 30.4 }, { F: sf[13], s: 4.45, w: 4.4, len: 6.2, up: W, apex: 30.4 }, { F: sf[13], s: 15.2, w: 4.4, len: 6.2, up: W, apex: 30.4 }, { F: sf[16], s: 5.0, w: 4.8, len: 7, up: W },
    // Taschenberg
    { F: sf[18], s: 5.9, w: 4.6, len: 8.2, top: 24.4, apex: 33 }, { F: sf[18], s: 40.0, w: 4.7, len: 8.2, top: 24.4, apex: 33 },
    // Schlossstrasse
    { F: sf[20], s: 10.4, w: 4.9, len: 7.2, top: 24.2, apex: 33 }, { F: sf[24], s: 6.4, w: 6.0, len: 8.55 }, { F: sf[24], s: 38.4, w: 5.0, len: 9.2 },
    // the Large Court
    { F: cN, s: 12.6, w: 6.3, len: 7 }, { F: cN, s: 55.4, w: 6.3, len: 7 }, { F: cS, s: 13.1, w: 5.2, len: 5.6, second: 1 }, { F: cS, s: 30.8, w: 5.2, len: 5.6 }, { F: cS, s: 46.8, w: 5.2, len: 5.6 },
    { F: cW, s: 22.2, w: 9.8, len: 11, wide: true }, { F: cE, s: 25.0, w: 6.8, len: 8 },
  ]
  for (const g of gs) {
    const top = g.top ?? 23.7, apex = g.apex ?? 32.6, court = courtF.includes(g.F), w2 = g.n2 ?? g.w * (g.wide ? 0.72 : 0.62), h2 = top + (apex - top) * 0.45, h3 = top + (apex - top) * 0.78
    const tiers: Tier[] = [{ w: g.w, h: top }, { w: w2, h: h2 }, { w: w2 * 0.58, h: h3 }]; if (!detail) tiers.pop()
    const n = g.wide ? 3 : g.w > 6 ? 2 : g.w > 5.5 ? 2 : 2, wins: Array<[number, number, number, number, boolean?]> = []
    if (!detail) wins.push([0, g.w * 1.3, 20.4, top - 1.0]); else for (const x of spread(-g.w * 0.92, g.w * 0.92, n)) { const h1 = top - (court ? 1.4 : 1.0); wins.push([x - (g.w > 5 ? 0.85 : 0), 1.25, 20.4, h1]); if (g.w > 5) wins.push([x + 0.85, 1.25, 20.4, h1]) }
    if (detail) for (const x of g.wide ? [-3.4, -1.9, 1.9, 3.4] : [-0.75, 0.75]) wins.push([x, 1.0, top + 0.9, h2 - 0.9, true])
    gable(g.F, g.s, EAVE, tiers, apex, { upper: g.up ?? S, trim: court ? S : W, wins, eye: true, fin: 2.0 })
    crossRoof(g.F, g.s, g.w, top - 0.1, Math.min(RIDGE, apex - 0.9), g.len, EAVE, S, g.F === sf[18] || g.F === sf[20] || g.F === sf[16] || g.F === sf[13] || g.F === mw[1] || g.F === sf[11] || g.F === sf[12] || g.F === cS)
    if (court && detail) { // sgraffito: grey fields between white frames
      fpoly(C, g.F, [[g.s - g.w + 0.4, top - 0.9], [g.s + g.w - 0.4, top - 0.9], [g.s + g.w - 0.4, top - 0.5], [g.s - g.w + 0.4, top - 0.5]], 0.08)
      for (const x of g.wide ? [-8.9, -3.05, 3.05, 8.9] : [-g.w + 0.55, 0, g.w - 0.55]) fpoly(C, g.F, rectShape(g.s + x, 0.7, 20.0, top - 1.15), 0.08)
      for (const x of [-1, 1]) fpoly(C, g.F, rectShape(g.s + x * (w2 - 0.75), 0.8, top + 0.4, h2 - 0.7), 0.08)
      fpoly(C, g.F, rectShape(g.s, w2 * 0.9, h3 + 0.15, h3 + 0.6), 0.08)
    }
  }
  mark('gables')

  // ===== roof furniture =======================================================
  const small = (F: Face, ss: number[], o: { stone?: Part; big?: number } = {}) => ss.forEach((s: number, i: number) => (detail || o.big === i || (o.big === undefined && i % 2 === 0 && F !== sf[20])) && dormer(F, s, o.big === i ? 3.2 : 2.3, EAVE, o.big === i ? 23.0 : 22.3, o.big === i ? 4.7 : 3.7, { stone: o.big === i ? (o.stone ?? W) : S, d: -0.12 }))
  small(mw[0], [12.4, 17.2]); small(mw[1], [2.6, 7.6]); small(sf[14], [3.0, 7.6, 12.0], { big: 1 }); small(sf[18], [15.2, 23.0, 30.6], { big: 1, stone: S }); small(NF, [21.6, 41.6, 65.4, 86.6]); small(sf[20], [18.8, 24.0]); small(sf[24], [15.6, 20.6, 25.6, 31.0], { big: 2, stone: S })
  // shed dormers on the court slopes, two rows
  const sl = { w: (RIDGE - EAVE) / 11.05, n: (RIDGE - EAVE) / 6.95, s: (29.3 - EAVE) / 5.8, e: (RIDGE - EAVE) / 8.0 }
  const sheds = (F: Face, ss: number[], z: number, k: number, w = 1.2, h = 1.0) => ss.forEach((s: number) => shed(F, s, w, z, h, -(z - EAVE) / k + 0.02 + 0.25 / k, k))
  sheds(cW, [6.8, 9.6], 25.2, sl.w); sheds(cW, [35, 37.8], 25.2, sl.w); sheds(cW, [8.2, 36.4], 21.0, sl.w, 5.2, 1.0)
  sheds(cE, [8.5, 14, 36.5, 40.5], 24.4, sl.e); sheds(cE, [11.0], 20.9, sl.e, 5.0); sheds(cS, [21.6, 22.9, 38, 39.6, 7.0], 23.6, sl.s); sheds(cN, [21.5, 23.6, 47], 24.0, sl.n)
  for (const [x, y, a, w] of [[-69.8, 38, 0, 1.4], [-69.8, 25.4, 0, 0.9], [-69.8, 5.2, 0, 0.9], [-69.8, -5.0, 0, 1.6], [-60, 43.3, 1, 1.2], [-52, 43.3, 1, 0.8], [-39.6, 43.3, 1, 1.35], [-9.6, 43.3, 1, 1.4], [5.5, 43.3, 1, 1.0], [15.6, 20, 0, 0.8], [14.0, 11.5, 0, 0.8], [17.6, 30.5, 0, 0.8]] as Array<[number, number, number, number]>) chimney(x, y, a === 1, RIDGE, w)
  for (const x of [-52, -38, -24, -11.5, -4]) chimney(x, -12.4, true, 29.3, 0.8, 1.9)
  for (const [x, y] of [[-21.5, -56.7], [-8, -58.4], [-2, -59.2]]) chimney(x, y, true, 30.2, 0.9, 1.9)
  mark('roof furniture')

  // ===== facades ==============================================================
  type Bay = { s: number; pair?: boolean; hood?: boolean }
  function facade(F: Face, bays: Bay[], o: { ground?: 'arch' | 'rect' | null; quoins?: number[]; frame?: Part } = {}) {
    for (const b of bays) {
      const w = b.pair ? 1.35 : 1.45
      win(F, b.s, { w, pair: b.pair, h0: FL.b0, h1: FL.b1, frame: o.frame, hood: b.hood && b.pair ? 'flat' : null })
      win(F, b.s, { w, pair: b.pair, h0: FL.a0, h1: FL.a1, frame: o.frame, hood: b.hood ? 'tri' : null })
      if (o.ground !== null) { if (o.ground === 'arch' && detail) win(F, b.s, { w: 1.6, h0: 2.7, h1: 6.6, arch: true, frame: S }); else win(F, b.s, { w: 1.35, pair: b.pair, h0: 3.0, h1: 5.9, low: false, frame: S }) }
    }
    if (detail) for (const s of o.quoins ?? []) for (let k = 0; k < 5; k += 1) for (const [z0, z1, u] of [[FL.str + 0.15 + k * 2.0, FL.str + 1.05 + k * 2.0, 0.75]]) fbox(W, F, s - u, s + u, z0, z1, 0, 0.08, 'k')
  }
  const B = (ss: number[], pair = false, hd: number[] = []): Bay[] => ss.map((s: number, i: number) => ({ s, pair, hood: hd.includes(i) }))
  facade(mw[0], B([3.2, 7.4, 12.6, 17.4, 23.8, 30.4, 37.0], true, [0, 4, 5, 6]), { quoins: [0.8] })
  facade(mw[1], B([2.4, 7.6, 12.9, 18.6], true, [2, 3]))
  facade(sf[11], B([3.4, 8.2, 13.2])); facade(sf[12], B([2.4, 6.0, 9.4]), { quoins: [0.8] }); facade(sf[13], B([2.6, 6.6, 10.8, 15.0, 19.0]), { quoins: [0.8] })
  facade(sf[14], [...B([2.6, 12.4]), { s: 7.5, pair: true, hood: true }]); facade(sf[16], B([3.0, 7.0]))
  facade(sf[18], [...B([11.6, 15.0, 18.4, 27.0, 31.0, 34.8]), ...B([5.9, 22.8, 40.0], true, [0, 1, 2])], { ground: 'arch', quoins: [10.2] })
  facade(sf[20], [...B([4.2, 16.4, 20.2, 23.8]), { s: 10.4, pair: true, hood: true }], { ground: 'arch' })
  facade(sf[21], B([3, 6.8, 10.6, 14.4]), { ground: null }); if (detail) facade(sf[22], B([2.4, 6.2, 10.0]))
  facade(sf[24], [...B([2.6, 6.4, 10.2, 15.6, 25.6]), ...B([31.2, 38.4], true, [0, 1])], { quoins: [0.8] })
  facade(NF, B([9.4, 15.0, 21.6, 27.2, 65.4, 70.8, 77.2, 83.6, 89.8, 95.4, 101.0], true, [0, 1, 6, 7, 9, 10]), { quoins: [44.2, 62.0] })
  facade(NF, B([32.5, 41.6]))
  // the Green Gate under the tower
  { const F = NF, s = 53.2; fpoly(S, F, archShape(s, 4.6, 0, 4.0, 6), 0.62); fpoly(C, F, archShape(s, 3.6, 0, 4.0, 6), 0.7) // clear of the tower's front, 0.5 before this wall
    for (const g of [-3.4, 3.4]) { if (detail) for (const e2 of [-0.55, 0.55]) { const p = at(F, s + g + e2, 0.95); column(W, p[0], p[1], 0.36, 0, 6.2, { n: 6 }) } else fbox(W, F, s + g - 0.7, s + g + 0.7, 0, 6.2, 0.3, 1.0, 'kb') }
    fbox(W, F, s - 4.4, s + 4.4, 6.2, 7.4, 0.3, 1.5, 'k'); if (detail) fbox(S, F, s - 1.7, s + 1.7, 7.4, 9.6, 0.0, 0.9, 'kb') }
  // west front: the terrace on its atlantes
  { const F = mw[0]; fbox(W, F, 21, 39.6, FL.str - 0.7, FL.str, 0, 1.5, 'k'); const a = at(F, 21.1, 1.35), b = at(F, 39.5, 1.35), a0 = at(F, 21.1), b0 = at(F, 39.5); balustrade(W, [a0, a, b, b0], FL.str, 1.0, { t: 0.24, postW: 0.6, post: 3.7, pitch: 0.95 })
    if (detail) for (const s of [21.8, 27.2, 33.6, 38.8]) { fbox(W, F, s - 0.55, s + 0.55, 0, 2.6, 0, 1.3, 'kb'); const p = at(F, s, 0.75); plain.statue(W, p[0], p[1], 2.6, 5.2, Math.PI) } }
  // Taschenberg door
  { const F = sf[18]; fbox(W, F, 20.3, 25.3, 0, 7.4, 0, 0.8, 'kb'); fpoly(C, F, archShape(22.8, 2.2, 0, 3.6, 6), 0.88); if (detail) balustrade(W, [at(F, 20.4, 0.05), at(F, 20.4, 0.65), at(F, 25.2, 0.65), at(F, 25.2, 0.05)], 7.4, 0.95, { t: 0.2, postW: 0.4, post: 2.4 }) }
  // the lion portal on Schlossstrasse
  { const F = face([18.6, -35.8], [18.9, -20.3]); prism(W, [[15.6, -35.8], [18.6, -35.8], [18.9, -20.3], [16.0, -20.3]], 0, 13.0); run(W, [[15.8, -35.8], [18.6, -35.8], [18.9, -20.3], [16.0, -20.3]], [[0, 12.2], [0.45, 12.7], [0.45, 13.0], [0, 13.0]], { ends: false })
    if (detail) balustrade(S, [[16.2, -35.6], [18.5, -35.6], [18.8, -20.5], [16.6, -20.5]], 13.0, 1.0, { t: 0.24, postW: 0.6, post: 3.8, pitch: 0.95 })
    const m = F.L / 2; fpoly(C, F, archShape(m, 3.0, 0, 3.6, 6), 0.1)
    if (detail) { for (const g of [-1, 1]) { K.rustic(S, F, g < 0 ? 0 : F.L - 1.3, g < 0 ? 1.3 : F.L, 0.6, 12, { course: 1.6, d: 0.14, joint: 0.8 }); for (const e2 of [2.1, 3.2]) { const p = at(F, m + g * e2, 0.55); column(W, p[0], p[1], 0.42, 0, 6.0, { n: 6 }) } win(F, m + g * 5, { w: 1.1, h0: 2.6, h1: 5.6, frame: S }); win(F, m + g * 5, { w: 1.1, h0: 8.6, h1: 11, frame: S, hood: 'tri' }); K.lump(C, ...at(F, m + g * 2.6, 0.7), 8.4, 0.75, 0.9, 1.7, 0) }
      win(F, m, { w: 1.6, h0: 8.2, h1: 11.2, frame: S, hood: 'tri' }) }
    fbox(W, F, m - 3.9, m + 3.9, 6.0, 6.9, 0, 1.15, 'k') }
  // oriels on Schlossstrasse
  for (const [F, s] of [[sf[20], 4.2], [sf[24], 20.6]] as Array<[Face, number]>) {
    if (detail) quad(W, [F.P(s - 1.5, 7.6, 1.2), F.P(s + 1.5, 7.6, 1.2), F.P(s + 0.7, 5.8, 0), F.P(s - 0.7, 5.8, 0)], [F.N[0], F.N[1], -1])
    fbox(S, F, s - 1.5, s + 1.5, 7.6, 18.2, 0, 1.3, 'kb'); quad(W, [F.P(s - 1.5, 7.6, 0), F.P(s + 1.5, 7.6, 0), F.P(s + 1.5, 7.6, 1.3), F.P(s - 1.5, 7.6, 1.3)], [0, 0, -1])
    for (const [a, b] of [[9.3, 12.3], [14.0, 17.0]]) { win(F, s, { w: 0.95, pair: true, h0: a, h1: b, d: 1.3 }) }
    fbox(W, F, s - 1.7, s + 1.7, 17.7, 18.3, 0, 1.55, 'k'); if (detail) fbox(W, F, s - 1.6, s + 1.6, 12.9, 13.3, 0, 1.45, 'k')
  }
  mark('facades')

  // ===== the Large Court: sgraffito walls =====================================
  function court(F: Face, a: number, b: number, n: number, skip: (s: number) => boolean = () => false) {
    const pitch = (b - a) / n
    fpoly(C, F, [[a - 1, 17.95], [b + 1, 17.95], [b + 1, 18.55], [a - 1, 18.55]], 0.08) // the inscription
    fpoly(C, F, [[a - 1, 12.95], [b + 1, 12.95], [b + 1, 13.55], [a - 1, 13.55]], 0.08)
    for (let i = 0; i < n; i++) {
      const s = a + (i + 0.5) * pitch
      if (skip(s)) continue
      for (const [h0, h1] of [[FL.b0, FL.b1], [FL.a0, FL.a1 - 0.4]]) {
        if (detail) for (const g of [-1, 1]) fpoly(G, F, rectShape(s + g * 0.95, 1.35, h0, h1), 0.08); else fpoly(G, F, rectShape(s, 3.0, h0, h1), 0.08)
        if (detail || h0 === FL.b0) fpoly(C, F, rectShape(s + pitch / 2, pitch - 4.0, h0, h1), 0.08)
      }
      if (detail) { fpoly(G, F, rectShape(s - 0.8, 1.2, 3.0, 5.6), 0.16); fpoly(G, F, rectShape(s + 0.8, 1.2, 3.0, 5.6), 0.16) }
    }
    if (detail) for (const z of [1.3, 6.2]) for (let i = 0; i < n * 1.5; i++) { const s = a + ((i + 0.5) * (b - a)) / (n * 1.5) + (z > 2 ? 0.4 : -0.4); if (!skip(s)) fpoly(C, F, [[s - 1.0, z], [s + 1.0, z], [s + 0.75, z + 0.9], [s - 0.75, z + 0.9]], 0.08) } // painted diamond ashlar
    if (detail) fpoly(C, F, [[a - 1, FL.str - 0.4], [b + 1, FL.str - 0.4], [b + 1, FL.str], [a - 1, FL.str]], 0.08)
    else for (let i = 0; i < n; i += 2) fpoly(G, F, rectShape(a + (i + 0.5) * pitch, 2.8, 3.0, 5.6), 0.08)
  }
  court(cW, 7.2, 36.5, 6); court(cE, 9.0, 36.5, 5, (s: number) => s < 0); court(cS, 8.6, 54.2, 9, (s: number) => detail && s < 12); if (detail) win(cS, 11.2, { w: 1.1, pair: true, h0: FL.b0, h1: FL.b1 - 0.6, frame: S }); court(cN, 7.6, 24.2, 3); court(cN, 46.4, 59.6, 3)
  // the south wall's portal: paired columns, balcony and arched aedicule (cream sandstone)
  { const F = cS, s = 11.2; fbox(W, F, s - 2.9, s + 2.9, 7.3, 8.3, 0, 1.6, 'k'); fpoly(W, F, archShape(s, 2.8, 0, 3.8, 6), 0.24); fpoly(C, F, archShape(s, 2.0, 0, 3.8, 6), 0.32)
    if (detail) { for (const g of [-2.4, -1.75, 1.75, 2.4]) { const p = at(F, s + g, 1.05); column(W, p[0], p[1], 0.27, 0, 7.3, { n: 6 }) } rail(C, [at(F, s - 2.7, 0.18), at(F, s + 2.7, 0.18), at(F, s + 2.7, 1.45), at(F, s - 2.7, 1.45)].reverse(), 8.3, 0.95, 0.04)
      fbox(W, F, s - 1.2, s + 1.2, 8.3, 12.2, 0, 0.4, 'k'); fpoly(G, F, rectShape(s, 1.2, 8.9, 11.6), 0.48); hood(W, F, s, 2.8, 12.2, 0.9, 0.6, 'seg') }
    else for (const g of [-2.1, 2.1]) fbox(W, F, s + g - 0.4, s + g + 0.4, 0, 7.3, 0.4, 1.3, 'kb') }
  // the north wall's portal west of the altan
  { const F = cN, s = 17.8; fbox(W, F, s - 1.9, s + 1.9, 0, 6.2, 0, 0.7, 'kb'); fpoly(C, F, archShape(s, 1.5, 0, 3.4, 5), 0.78); fbox(W, F, s - 2.2, s + 2.2, 6.2, 7.6, 0, 1.1, 'k') }
  // ---- the altan before the tower: three arcaded storeys and a loggia
  {
    const x0 = -33.6, x1 = -13.6, yb = 35.27, yf = 31.8, F = face([x0, yf], [x1, yf]), Bk = face([x0, yb], [x1, yb]), n = 5, pit = F.L / n, w = pit - (detail ? 0.62 : 0.8), zs = [0, 8.0, 13.7, 19.5]
    prism(W, [[x0, yb], [x1, yb], [x1, 37], [x0, 37]], 0, 24.4, {})
    for (let k = 0; k < 3; k++) {
      const z0 = zs[k], z1 = zs[k + 1] - 0.35, spr = z1 - 0.4 - w / 2 * 0.92, foot: XY[] = [[0, z0]], m = detail ? 5 : 2, shapes: XY[][] = []
      for (let i = 0; i < n; i++) { const c0 = (i + 0.5) * pit, up: XY[] = []; for (let j = 0; j <= m; j++) { const a = Math.PI - (Math.PI * j) / m; up.push([c0 + (w / 2) * Math.cos(a), spr + (w / 2) * 0.92 * Math.sin(a)]) } foot.push([c0 - w / 2, z0], ...up, [c0 + w / 2, z0]); shapes.push([[c0 - w / 2, z0], [c0 + w / 2, z0], ...[...up].reverse()]) }
      const front: XY[] = [...foot, [F.L, z0], [F.L, z1], [0, z1]]
      fpoly(S, F, front); fpoly(S, F, front, detail ? -0.5 : 0, -1)
      if (detail) for (const sh of shapes) soffit(S, F, [sh[0], ...[...sh.slice(2)].reverse(), sh[1]], -0.5, 0)
      if (detail) for (const s of [0, F.L]) fbox(S, F, s ? s - 0.02 : 0, s ? s : 0.02, z0, z1, -0.5, 0, 'fktb')
      fbox(S, F, -0.12, F.L + 0.12, z1, zs[k + 1], yf - yb, 0.14, 'k')
      if (detail) {
        for (let i = 0; i <= n; i++) { const p = at(F, Math.min(F.L - 0.16, Math.max(0.16, i * pit)), 0.02); lathe(W, p[0], p[1], [[0.32, z0], [0.27, spr - 0.5], [0.44, spr]], 5, { bottom: k > 0 }) }
        if (k) for (let i = 0; i < n; i++) { const s0 = (i + 0.5) * pit; balustrade(S, [at(F, s0 - w / 2, -0.15), at(F, s0 + w / 2, -0.15)], z0, 1.0, { t: 0.18, post: 9, postW: 0, pitch: 1.45 }) }
        for (const s of [pit * 0.5, pit * 4.5]) fpoly(C, Bk, archShape(s, 1.3, z0, z0 + 2.7, 5), 0.08)
        if (k) for (const s of [pit * 1.5, pit * 2.5, pit * 3.5]) fpoly(C, Bk, rectShape(s, 2.9, z0 + 1.0, z1 - 1.0), 0.08)
      }
      if (!k) fpoly(C, Bk, archShape(pit * 2.5, 2.8, 0, 3.6, 5), 0.1) // the gateway through the tower's foot
    }
    for (let i = 0; i <= n; i += detail ? 1 : 5) { const p = at(F, Math.min(F.L - 0.25, Math.max(0.25, i * pit)), -0.2); if (detail) lathe(S, p[0], p[1], [[0.2, 19.5], [0.16, 22.5], [0.3, 22.9]], 5, { top: false }); else fbox(S, F, Math.min(F.L - 0.4, i * pit), Math.min(F.L, i * pit + 0.4), 19.5, 22.9, -0.4, 0, 'tb') }
    balustrade(S, [at(F, 0.2, -3.47), at(F, 0.2, -0.2), at(F, F.L - 0.2, -0.2), at(F, F.L - 0.2, -3.47)], 19.5, 1.0, { t: 0.18, post: 4, postW: 0.4, pitch: 0.85 })
    fpoly(C, Bk, rectShape(F.L / 2, 10.5, 20.2, 22.7), 0.08)
    fbox(S, F, -0.2, F.L + 0.2, 22.9, 23.5, yf - yb, 0.25)
    { const a = F.P(-0.4, 23.5, 0.45), b = F.P(F.L + 0.4, 23.5, 0.45), c0 = Bk.P(F.L - 1.5, 25, -0.4), d = Bk.P(1.5, 25, -0.4), e0 = Bk.P(-0.4, 23.5, -0.4), f = Bk.P(F.L + 0.4, 23.5, -0.4); quad(C, [a, b, c0, d], [0, -1, 1]); quad(C, [a, d, e0], [-1, 0, 1]); quad(C, [b, c0, f], [1, 0, 1]); quad(C, [a, b, f, e0], [0, 0, -1]) }
  }
  mark('large court')

  // ===== Georgenbau: fronts, turrets, gables ==================================
  {
    const lvl = { fl: 6.3, a0: 7.9, a1: 11.6, b0: 13.0, b1: 16.6, s: 18.6, c0: 19.6, c1: 22.3 }
    const mull = (F: Face, s: number, w: number, h0: number, h1: number, hd: Win['hood'] = null, d = 0) => { // a stone cross window
      win(F, s, { w: w / 2 - 0.15, pair: true, h0, h1, hood: hd, d, frame: W }); if (detail) fpoly(W, F, rectShape(s, w + 0.3, h1 - 1.25, h1 - 1.0), d + 0.25) }
    // ---- both fronts of the gateway: balcony on brackets, storeys
    for (const [F, s, o, half] of [[gN, gateN.s, 7.3, 10.6], [gS, gate.s, 5.05, 7.0]] as Array<[Face, number, number, number]>) {
      const N = F === gN
      fbox(W, F, s - half, s + half, lvl.fl - 0.75, lvl.fl, 0, N && detail ? 1.35 : 0.95, 'k')
      balustrade(W, [at(F, s - half + 0.1, 0.05), at(F, s - half + 0.1, detail ? 0.78 : 0.83), at(F, s + half - 0.1, detail ? 0.78 : 0.83), at(F, s + half - 0.1, 0.05)], lvl.fl, 1.1, { t: 0.24, postW: 0.7, post: 3.4, pitch: 0.78, hid: (x: number, y: number) => N ? Math.hypot(x - 34.1, y - 68.9) < 1.9 || Math.hypot(x - 57.1, y - 61.2) < 2.45 || (x > 44.2 && x < 46.9) : x < 29.3 || x > 41.5 })
      if (detail) {
        for (const g of [-1, 1]) { ringBand(W, F, s + g * o, 2.7, 3.0, 0.45, 0.1); for (const e2 of [-1, 1]) fbox(W, F, s + g * o + e2 * 1.57 - 0.22, s + g * o + e2 * 1.57 + 0.22, 0, 3.0, 0, 0.16, 'ktb') }
        const b = basket(s).slice(2), ex = b.map(([x, h]: XY): XY => [s + (x - s) * 1.17, 3.4 + (h - 3.4) * 1.26]); for (let i = 0; i < b.length - 1; i++) { fpoly(W, F, [b[i], ex[i], ex[i + 1], b[i + 1]], 0.2); for (const [p, q, g] of [[b[i], b[i + 1], -1], [ex[i], ex[i + 1], 1]] as Array<[XY, XY, number]>) quad(W, [F.P(...p, 0), F.P(...q, 0), F.P(...q, 0.2), F.P(...p, 0.2)], [g * (p[1] - q[1]) * F.t[0] * -1, g * (p[1] - q[1]) * F.t[1] * -1, g * Math.abs(p[0] - q[0])]) }
        if (N) for (const g of [-1, 1]) { const p = at(F, s + g * 3.75, 0.55); fbox(W, F, s + g * 3.75 - 0.6, s + g * 3.75 + 0.6, 0, 1.5, 0, 1.2, 'kb'); statue(C, p[0], p[1], 1.5, 3.9, Math.atan2(F.o[1], F.o[0]), { pose: 'raise', side: g as 1 | -1 }) } // the two warriors
        else for (const g of [-1, 1]) fbox(W, F, s + g * 3.15 - 0.3, s + g * 3.15 + 0.3, 0, lvl.fl - 0.75, 0, 0.45, 'kb')
      }
      if (detail) run(W, [at(F, 0), at(F, F.L)], line(lvl.s, 0.6, 0.3), { ends: false })
      if (N) {
        for (const g of [-1, 1]) { mull(F, s + g * 6.6, 2.7, lvl.a0, lvl.a1, 'flat'); mull(F, s + g * 6.6, 2.7, lvl.b0, lvl.b1, 'seg'); mull(F, s + g * 5.0, 3.0, lvl.c0, lvl.c1); }
        // the middle bay: paired orders, triple windows, a bell roof
        fbox(S, F, s - 3.6, s + 3.6, lvl.fl, 18.4, 0, 0.7, 'kb')
        for (const g of [-3.3, -1.25, 1.25, 3.3]) if (detail) { const p = at(F, s + g, 0.95); column(W, p[0], p[1], 0.3, lvl.fl, 12.1, { n: 6 }); fbox(W, F, s + g - 0.28, s + g + 0.28, 12.6, 17.3, 0.7, 0.95, 'ktb') } else fbox(W, F, s + g - 0.28, s + g + 0.28, lvl.fl, 17.8, 0.7, 1.0, 'ktb')
        if (detail) for (const z of [12.6, 17.8]) fbox(W, F, s - 3.8, s + 3.8, z - 0.5, z, 0, 1.3, 'k')
        for (const [x, w] of [[-2.25, 1.3], [0, 1.8], [2.25, 1.3]]) for (const [a, b] of [[8.2, 11.6], [13.3, 16.8]]) fpoly(G, F, rectShape(s + x, w, a, b), 0.78)
        if (detail) extrude(C, F, [[s - 3.9, 17.8], [s + 3.9, 17.8], [s + 2.4, 18.8], [s + 1.5, 20.4], [s - 1.5, 20.4], [s - 2.4, 18.8]], 0, 1.1, { back: false }); else fbox(C, F, s - 3.8, s + 3.8, 17.8, 19.6, 0, 1.15, 'k')
      } else {
        for (const g of [-3.6, -1.8, 0, 1.8, 3.6]) { win(F, s + g, { w: 1.15, h0: lvl.a0, h1: lvl.a1 - 0.4 }); win(F, s + g, { w: 1.15, h0: lvl.b0, h1: lvl.b1 - 0.4, hood: Math.abs(g) < 3 ? 'flat' : null }) }
        for (const g of [-3.6, 0, 3.6]) win(F, s + g, { w: 0.95, pair: true, h0: 19.4, h1: 21.8, hood: 'tri' })
        if (detail) hood(W, F, s, 3.2, lvl.a1 + 0.1, 1.2, 0.5, 'seg')
        for (const g of [-5.9, 5.9]) { // polygonal oriels
          const c = at(F, s + g, 0.05), ph = Math.atan2(F.o[1], F.o[0]), k = detail ? 8 : 4
          stages(W, c, [[detail ? 0.35 : 0, 4.4], [1.25, 6.0]], k, ph); if (detail) cap(W, ring(c, 0.35, 8, ph), 4.4, false); stages(S, c, [[1.25, 6.0], [1.25, 17.6]], k, ph); if (detail) stages(W, c, [[1.25, 17.0], [1.5, 17.5], [1.5, 17.9]], 8, ph); stages(C, c, detail ? [[1.5, 17.9], [1.2, 19.0], [0, 19.7]] : [[1.3, 17.6], [0, 19.7]], k, ph)
          for (const i of detail ? [0, 1, 7] : [0]) { const O = sideF(c, 1.25, k, i, ph); for (const [a, b] of [[7.6, 11.2], [12.8, 16.2]]) fpoly(G, O, rectShape(O.L / 2, 0.75, a, b), 0.08) }
          if (detail) for (const z of [7.2, 12.0]) stages(W, c, [[1.27, z - 0.3], [1.42, z - 0.1], [1.27, z + 0.05]], 8, ph, false, true)
        }
      }
    }
    // ---- the gables
    gable(gN, gateN.s, GBE, [{ w: 9.3, h: 27.0 }, { w: 7.6, h: 30.6 }, { w: 5.2, h: 34.0 }, { w: 3.0, h: 37.0 }], 39.6, { stone: S, upper: W, wins: detail ? [[-4.7, 1.0, 28.0, 29.8], [4.7, 1.0, 28.0, 29.8]] : [], fin: 2.6, t: 0.7 })
    if (detail) { // Duke George on horseback in the gable
      const F = gN, s = gateN.s; fpoly(S, F, archShape(s, 3.6, 27.3, 30.3, 6), 0.09); archBand(S, F, s, 3.6, 30.3, 0.35, 0.4, { n: 6 })
      const p = (x: number, h: number, d: number) => F.P(s + x, h, d); limb(C, p(-1.0, 29.1, 0.35), p(1.0, 29.3, 0.35), 0.5, 0.42, 5); for (const x of [-0.8, -0.4, 0.5, 0.9]) limb(C, p(x, 29.0, 0.3), p(x + 0.1, 27.4, 0.35), 0.2, 0.12); limb(C, p(-0.9, 29.3, 0.35), p(-1.4, 30.3, 0.4), 0.32, 0.2); limb(C, p(0.1, 29.4, 0.4), p(0.05, 31.0, 0.4), 0.34, 0.22)
      fpoly(S, F, discShape(s, 35.5, 0.75, 8), 0.09); fpoly(G, F, discShape(s, 35.5, 0.45, 8), 0.17)
    }
    gable(gS, gate.s, GBE, [{ w: 6.0, h: 26.6 }, { w: 3.9, h: 30.8 }, { w: 2.35, h: 34.8 }], 36.4, { stone: W, upper: W, wins: detail ? [[-1.95, 1.25, 27.0, 29.3, true], [0, 1.25, 27.0, 29.3, true], [1.95, 1.25, 27.0, 29.3, true]] : [], eye: true, fin: 0.6 })
    crossRoof(gS, gate.s, 6.0, GBE, 34.6, 9, GBE, S, true)
    { const p = at(gS, gate.s, -0.35); fbox(W, gS, gate.s - 0.55, gate.s + 0.55, 36.0, 36.82, -0.85, 0.36, ''); statue(S, p[0], p[1], 36.8, 3.4, Math.atan2(gS.o[1], gS.o[0]), { pose: 'raise' }); if (detail) limb(C, [p[0] - 0.7, p[1], 36.8], [p[0] - 0.72, p[1], 42.3], 0.06, 0.04) } // the lancer
    // ---- the smaller front towards Augustusstrasse and the Stallhof side
    { const F = gbF[7], s = F.L * 0.5; gable(F, s, GBE, [{ w: 4.0, h: 28.6 }, { w: 2.5, h: 31.2 }], 32.6, { stone: S, upper: W, wins: [[-1.0, 1.1, 26.3, 27.8], [1.0, 1.1, 26.3, 27.8]] }); crossRoof(F, s, 4.0, 28.5, 32.2, 5, GBE, S, true)
      for (const x of [2.4, 5.2, 9.4]) { win(F, x, { w: 1.2, h0: lvl.a0, h1: lvl.a1 }); win(F, x, { w: 1.2, h0: lvl.b0, h1: lvl.b1 }) } row(F, [3.0, 8.0], { w: 0.95, pair: true, h0: 19.6, h1: 22.0, hood: 'tri' })
      if (detail) { fbox(W, F, F.L * 0.62 - 2.4, F.L * 0.62 + 2.4, 5.6, 6.6, 0, 1.0, 'k'); for (const g of [-1.8, 1.8]) { const p = at(F, F.L * 0.62 + g, 0.5); column(W, p[0], p[1], 0.32, 0, 5.6, { n: 6 }) } } }
    { const F = gbF[3], s = 17.2; gable(F, s, GBE, [{ w: 4.2, h: 28.8 }, { w: 2.5, h: 31.4 }], 32.8, { wins: [[-1.1, 1.1, 26.4, 28.0], [1.1, 1.1, 26.4, 28.0]], eye: true }); crossRoof(F, s, 4.2, 28.7, 32.4, 6, GBE, S, true)
      for (const x of detail ? [14.6, 19.8] : []) { win(F, x, { w: 1.1, pair: true, h0: lvl.a0, h1: lvl.a1 - 0.6, hood: 'tri' }); win(F, x, { w: 1.1, pair: true, h0: lvl.b0, h1: lvl.b1 - 0.6 }); win(F, x, { w: 1.1, pair: true, h0: 20.4, h1: 22.8 }) } }
    if (detail) { const F = gbF[4]; for (const x of [3.0]) { win(F, x, { w: 1.1, pair: true, h0: lvl.a0, h1: lvl.a1 }); win(F, x, { w: 1.1, pair: true, h0: lvl.b0, h1: lvl.b1 }); win(F, x, { w: 1.1, pair: true, h0: 19.6, h1: 22.0, hood: 'tri' }) } }
    if (detail) { row(gbF[5], [2.4], { w: 1.2, h0: 19.6, h1: 22.0 }); row(gbF[5], [2.4], { w: 1.2, h0: 15.2, h1: 17.6 }) }
    if (detail) { const F = gbF[1]; row(F, [3.6], { w: 1.2, h0: lvl.a0, h1: lvl.a1 }); row(F, [3.6], { w: 1.2, h0: lvl.b0, h1: lvl.b1 }); row(F, [3.6], { w: 1.2, h0: 19.6, h1: 22.0 }) }
    { const F = gbF[10]; for (const x of [3.4, 7.4]) { win(F, x, { w: 1.2, pair: true, h0: lvl.a0, h1: lvl.a1, hood: 'flat' }); win(F, x, { w: 1.2, pair: true, h0: lvl.b0, h1: lvl.b1 }); win(F, x, { w: 1.2, pair: true, h0: 19.6, h1: 22.0 }) }
      gable(F, 5.3, GBE, [{ w: 4.0, h: 28.4 }, { w: 2.8, h: 31.0 }, { w: 1.6, h: 33.2 }], 34.4, { stone: W, upper: W, wins: [[-1.6, 1.1, 26.3, 27.7], [1.6, 1.1, 26.3, 27.7]] }); crossRoof(F, 5.3, 4.0, 28.3, 33.4, 7, GBE, W, true) }
    if (detail) for (const F of [gbF[3], gbF[7], gbF[10]]) run(W, [at(F, 0.02), at(F, F.L - 0.02)], line(lvl.s, 0.5, 0.22), {})
    // ---- corner turrets
    for (const [c, r] of [[[34.1, 68.9], 1.95], [[57.1, 61.2], 1.9]] as Array<[XY, number]>) {
      stages(W, c, lite([[0.5, 4.3], [1.3, 5.2], [r, 6.4]], [[0, 4.1], [r, 6.4]])); if (detail) cap(W, ring(c, 0.5, 8), 4.3, false); stages(S, c, [[r, 6.4], [r, 24.2]]); if (detail) stages(W, c, [[r, 23.8], [r + 0.35, 24.5], [r + 0.35, 24.9]], 8, 0, true)
      if (detail) for (const z of [7.6, 12.3, 18.6]) stages(W, c, [[r + 0.01, z - 0.7], [r + 0.22, z - 0.1], [r + 0.01, z + 0.05]], 8, 0, false, true)
      lathe(P, c[0], c[1], lite([[r + 0.45, 24.9], [r + 0.2, 25.4], [r * 0.98, 26.3], [r * 0.55, 27.1], [0.5, 27.4], [0.45, 28.0], [0.62, 28.2], [0.3, 29.0], [0.1, 29.9], [0, 31.0]], [[r, 24.1], [r + 0.45, 24.8], [r * 0.95, 26.3], [0.45, 27.5], [0, 31.0]]), detail ? 12 : 8)
      for (let i = 0; i < 8; i++) { const F = sideF(c, r, 8, i); if (F.o[1] * 1.2 + F.o[0] * 0.4 < -0.2 || (!detail && i % 2)) continue; for (const [a, b] of detail ? [[8.0, 11.2], [13.0, 16.4], [19.8, 22.4]] : [[8.0, 11.2], [13.0, 16.4]]) fpoly(G, F, rectShape(F.L / 2, 0.85, a, b), 0.08) }
    }
    // ---- the copper turret on the ridge
    const c: XY = [43.1, 57.7]
    stages(P, c, lite([[4.4, 33.2], [3.2, 37.2], [2.85, 38.8], [3.1, 39.2], [3.7, 39.8], [3.7, 40.2]], [[4.4, 33.2], [2.85, 38.8], [3.7, 39.8], [3.7, 40.2]]), 8, 0, detail, true)
    if (detail) balustrade(P, ring(c, 3.5, 8), 40.2, 1.0, { t: 0.2, closed: true, postW: 0.4, post: 3, pitch: 0.72 }); else rail(P, ring(c, 3.5, 8), 40.2, 1.0)
    stages(P, c, lite([[2.3, 40.2], [2.3, 45.2], [2.5, 45.4], [2.85, 45.9], [2.85, 46.4], [2.5, 47.2], [1.95, 48.4], [1.5, 49.8], [1.3, 50.9], [1.5, 51.1], [1.04, 51.12]], [[2.3, 40.2], [2.3, 45.2], [2.85, 46.2], [1.5, 49.8], [1.3, 50.9]]), 8, 0, false, true)
    stages(P, c, lite([[1.05, 51.05], [1.05, 52.6], [1.45, 52.9], [1.45, 53.2]], [[1.35, 50.6], [1.05, 52.6], [1.45, 53.2]]), 8, 0, true, true)
    lathe(P, c[0], c[1], lite([[1.45, 53.2], [1.35, 54.0], [0.95, 54.8], [0.4, 55.3], [0.22, 56.2], [0.4, 56.5], [0.12, 57.0], [0, 61.2]], [[1.45, 53.2], [1.2, 54.4], [0.25, 55.6], [0, 61.2]]), detail ? 8 : 5)
    for (let i = 0; i < 8; i++) { const F = sideF(c, 2.3, 8, i); if (detail || i % 2 === 0) fpoly(G, F, rectShape(F.L / 2, 0.8, 42.0, 44.4), 0.08)
      if (detail) { const E = sideF(c, 2.95, 8, i), k = E.L / 2; extrude(P, E, [[k - 0.95, 46.2], [k + 0.95, 46.2], [k + 0.5, 47.2], [k, 48.1], [k - 0.5, 47.2]], -1.9, 0.05, { back: false }); const L2 = sideF(c, 1.05, 8, i); fpoly(G, L2, rectShape(L2.L / 2, 0.42, 51.4, 52.4), 0.07) } }
  }
  mark('georgenbau')

  // ===== Langer Gang: the Fuerstenzug and the Stallhof side ===================
  {
    const F = lN, L = F.L, R0 = 0.5, R1 = L - 0.5 // s runs west; the procession rides east, towards its inscription at the Johanneum end
    run(W, [LG.n1, LG.n0], [[0.18, 0], [0.18, 1.6], [0, 1.7]], { back: [[0, 0]] })
    // the tile picture: a dark frame round an ochre ground, with pale and dark riders (six materials leave no gold)
    fpoly(C, F, [[R0, 3.7], [R1, 3.7], [R1, 4.85], [R0, 4.85]], 0.08); fpoly(C, F, [[R0, 8.35], [R1, 8.35], [R1, 9.12], [R0, 9.12]], 0.08)
    fpoly(W, F, [[5.8, 4.85], [R1, 4.85], [R1, 8.35], [5.8, 8.35]], 0.08)
    run(W, [at(F, R0), at(F, R1)], line(3.5, 0.3, 0.2), {})
    fpoly(C, F, [[R0, 4.85], [5.8, 4.85], [5.8, 8.35], [R0, 8.35]], 0.08); if (detail) fpoly(S, F, rectShape(3.1, 3.2, 5.3, 7.9), 0.16) // the verse panel
    const rider: XY[] = detail ? [[0.05, 1.6], [0.35, 2.15], [0.8, 1.7], [0.98, 2.35], [1.0, 3.0], [1.34, 3.0], [1.52, 2.35], [1.56, 1.72], [2.1, 1.7], [2.35, 1.45], [2.5, 0.7], [2.2, 1.0], [2.25, 0], [1.98, 0], [1.7, 0.88], [1.05, 0.82], [0.9, 0], [0.65, 0], [0.7, 0.66], [0.3, 0.45], [0.48, 1.38]] : []
    const walker: XY[] = [[0.1, 0], [0.42, 0], [0.45, 0.9], [0.62, 1.5], [0.5, 1.95], [0.4, 2.35], [0.18, 2.35], [0.12, 1.95], [0, 1.5]]
    const put = (sh: XY[], s: number, k: number, d: number, p: Part = C) => fpoly(p, F, sh.map(([x, h]: XY): XY => [s + x * k, 4.95 + h * k]), d)
    if (detail) {
      let s = 6.6, i = 0
      while (s < 92.5) { // clusters of varied density: a prince, his knights close behind, walkers and banners between
        const k = 0.98 + 0.07 * Math.sin(i * 2.3), d = i % 2 ? 0.16 : 0.22; put(rider, s, k, d, i % 2 ? C : S)
        if (i % 3 === 1) { const b = s + 1.6; fpoly(C, F, [[b, 7.0], [b + 0.1, 7.0], [b + 0.1, 7.5], [b + 1.25, 7.3], [b + 1.0, 7.75], [b + 1.25, 8.15], [b + 0.1, 8.25], [b, 8.25]], 0.28) }
        s += i % 5 === 3 ? 2.95 : 2.2; if (i % 5 === 3) { put(walker, s - 0.4, 1.0, 0.28); s += 0.55 }
        i++
      }
      for (let q = 0; q < 8; q++) put(walker, 93.3 + q * 1.03, 0.95 + 0.06 * (q % 3), q % 2 ? 0.16 : 0.22, q % 2 ? C : S) // scholars, artists, soldiers on foot at the end
    } else { // from afar one dark file of horses, the riders rising close together out of it
      fpoly(C, F, [[6.8, 4.8], [R1 - 0.8, 4.8], [R1 - 0.8, 6.5], [6.8, 6.5]], 0.16)
      for (let q = 0; q < 30; q++) { const c = 8.2 + q * 3.05, h = 7.5 + 0.35 * Math.sin(q * 2.3); fpoly(C, F, [[c - 0.75, 6.4], [c + 0.75, 6.4], [c + 0.1, h]], 0.16) }
    }
    const nw = 21, pit = (L - 1) / nw
    for (let i = 0; i < nw; i++) {
      const s = 0.5 + (i + 0.5) * pit
      win(F, s, { w: 0.95, pair: true, h0: 9.7, h1: 11.9, hood: 'tri', frame: S, low: i % 2 === 0 }); if (detail) fpoly(C, F, [[s + pit / 2 - 0.55, 9.4], [s + pit / 2 + 0.55, 9.4], [s + pit / 2 + 0.3, 11.0], [s + pit / 2 + 0.5, 12.8], [s + pit / 2 - 0.5, 12.8], [s + pit / 2 - 0.3, 11.0]], 0.08)
    }
    // two stone gablets over the wall, little dormers between (positions from the orthophoto)
    const west = (x: number) => (159.33 - x) / ((159.33 - 67.46) / L)
    for (const x of [74.5, 114]) dormer(F, west(x), 3.4, LGE, 17.4, 2.4, { stone: S, d: 0.02, back: true })
    if (detail) for (const x of [83, 93, 103, 123, 133, 143]) shed(F, west(x), 0.9, 15.6, 0.8, -0.45, (LGR - LGE) / 3.15)
    // the Stallhof side: windows in pedimented frames on a dark painted wall
    const n = detail ? 22 : 11, p2 = lS.L / n
    for (let i = 0; i < n; i++) {
      const s = (i + 0.5) * p2
      if (detail) { if (i < n - 1) fpoly(C, lS, rectShape(s + p2 / 2, p2 - 3.2, 9.5, 13.3), 0.08)
        win(lS, s, { w: 0.95, pair: true, h0: 9.9, h1: 12.1, frame: S, hood: 'tri' }) }
      else { fpoly(C, lS, rectShape(s, p2 - 0.4, 9.2, 13.2), 0.08); fpoly(G, lS, rectShape(s, 2.2, 9.7, 12.2), 0.16) }
    }
    if (detail) { fpoly(C, lS, [[0.1, 8.5], [lS.L - 0.1, 8.5], [lS.L - 0.1, 9.1], [0.1, 9.1]], 0.08); for (let i = 0; i < 7; i++) shed(lS, 7 + i * 14.4, 0.9, 15.6, 0.8, -0.45, (LGR - LGE) / 3.15)
      for (let i = 1; i < 22; i++) { const s = i * p2; fbox(W, lS, s - 0.25, s + 0.25, 6.6, 7.6, 0, 0.25, 'k') } } // shields over the columns
  }
  mark('langer gang')

  // ===== the two covered bridges ==============================================
  {
    /** A bridge between two side lines (each a-b), its soffit an arch from `z0` at the ends to `z1`, walls up to `top`. */
    const bridge = (part: Part, a0: XY, a1: XY, b0: XY, b1: XY, z0: number, z1: number, top: number, bulge: number) => {
      const n = detail ? 10 : 6, FA = face(a0, a1), FB = face(b1, b0) // FA looks one way, FB the other
      const arc = (t: number) => z0 + (z1 - z0) * Math.sin(Math.PI * Math.min(1, Math.max(0, t))) ** 0.75
      const crest = (t: number) => top + bulge * Math.max(0, Math.cos((t - 0.5) * Math.PI * 2.6))
      const ts = Array.from({ length: n + 1 }, (_: unknown, i: number) => i / n)
      for (const F of [FA, FB]) fpoly(part, F, [...ts.map((t: number): XY => [t * F.L, arc(t)]), ...(bulge ? ts.filter((t: number) => Math.abs(t - 0.5) < 0.31).reverse().map((t: number): XY => [t * F.L, crest(t)]) : []), ...([] as XY[]), ...(bulge ? [[0, top] as XY] : [[F.L, top] as XY, [0, top] as XY])].filter((p: XY, i: number, l: XY[]) => i === 0 || Math.hypot(p[0] - l[i - 1][0], p[1] - l[i - 1][1]) > 1e-6))
      for (let i = 0; i < n; i++) { const p = FA.P(ts[i] * FA.L, arc(ts[i])), q = FA.P(ts[i + 1] * FA.L, arc(ts[i + 1])), r = FB.P((1 - ts[i + 1]) * FB.L, arc(ts[i + 1])), u = FB.P((1 - ts[i]) * FB.L, arc(ts[i])); quad(part, [p, q, r, u], [0, 0, -1]) }
      return { FA, FB }
    }
    // to the Hofkirche: dark metal-clad, rococo crest; ends flush on the church's south wall
    const e0: XY = [-5.9, 50.28], e1: XY = [-13.075, 65.408], w0: XY = [-9.62, 50.28], w1: XY = [-16.205, 63.408]
    const H = bridge(C, e0, e1, w0, w1, 3.6, 7.5, 13.2, 0)
    cap(C, orient([e0, e1, w1, w0], true), 13.2)
    quad(C, [p3(e1, 3.6), p3(w1, 3.6), p3(w1, 13.2), p3(e1, 13.2)], [0, 1, 0]); quad(C, [p3(e0, 3.6), p3(w0, 3.6), p3(w0, 13.2), p3(e0, 13.2)], [0, -1, 0])
    for (const F of [H.FA, H.FB]) {
      fbox(C, F, 0, F.L, 11.7, 12.1, 0, 0.3, 'k'); if (detail) fbox(C, F, 0, F.L, 8.1, 8.4, 0, 0.16, 'k')
      const m = F.L / 2
      for (const g of [-2, -1, 0, 1, 2]) { const s = m + g * (F.L / 5.4); if (detail) { extrude(C, F, archShape(s, 1.75, 8.6, 10.4, 5), 0, 0.12, { back: false }); fpoly(G, F, archShape(s, 1.25, 8.9, 10.4, 5), 0.2); if (Math.abs(g) < 2) { const p = at(F, s + F.L / 10.8, -0.12); lathe(C, p[0], p[1], [[0.2, 13.2], [0.32, 13.7], [0, 14.2]], 5) } } else fpoly(G, F, rectShape(s, 1.3, 8.9, 10.9), 0.08) }
      extrude(P, F, detail ? [[m - 1.9, 12.3], [m - 1.0, 11.9], [m, 11.6], [m + 1.0, 11.9], [m + 1.9, 12.3], [m + 1.1, 13.4], [m + 0.55, 14.3], [m, 14.9], [m - 0.55, 14.3], [m - 1.1, 13.4]] : [[m - 1.5, 12.2], [m + 1.5, 12.2], [m, 14.8]], -0.3, 0.42) // the crowned cartouche
      if (detail) { const p = at(F, m, 0.15); lathe(P, p[0], p[1], [[0, 6.6], [0.6, 7.5], [0, 8.5]], 5) }
    }
    // to the Taschenbergpalais: stone, three arched windows a side, a low arch, a copper roof
    const te0: XY = [-36.3, -61.9], te1: XY = [-38.1, -72.98], tw0: XY = [-39.15, -61.9], tw1: XY = [-41.46, -72.42]
    const Q = bridge(W, tw0, tw1, te0, te1, 3.2, 6.2, 12.3, 0)
    for (const F of [Q.FA, Q.FB]) {
      fbox(W, F, 0, F.L, 11.8, 12.3, 0, 0.3, 'k'); fbox(W, F, 0, F.L, 7.5, 7.9, 0, 0.2, 'k')
      for (const g of [-1, 0, 1]) { const s = F.L * 0.545 + g * 3.05; if (detail) { fpoly(S, F, archShape(s, 2.75, 8.2, 9.75, 6), 0.08); fpoly(G, F, archShape(s, 2.2, 8.4, 9.75, 6), 0.16); fbox(W, F, s + 1.27, s + 1.79, 7.9, 11.8, 0, 0.2, 'ktb'); const p = at(F, s + 1.52, 0.02); lathe(W, p[0], p[1], [[0.22, 12.3], [0.22, 12.7], [0.13, 12.8], [0, 14.0]], 4) } else fpoly(G, F, rectShape(s, 2.3, 8.4, 10.7), 0.08) }
    }
    { const a: V3 = [(te0[0] + tw0[0]) / 2, -61.9, 13.8], b: V3 = [(te1[0] + tw1[0]) / 2, (te1[1] + tw1[1]) / 2, 13.8]
      quad(C, [p3(te0, 12.3), p3(te1, 12.3), b, a], [1, 0, 1]); quad(C, [p3(tw0, 12.3), p3(tw1, 12.3), b, a], [-1, 0, 1]); quad(W, [p3(te1, 3.2), p3(tw1, 3.2), p3(tw1, 12.3), b, p3(te1, 12.3)], [0, -1, 0]) }
  }
  mark('bridges')
  void offsetLine
  return { S, W, T, C, G, P }
}

/** Night photos: the Hausmannsturm lit to its tip, the west front with its corner towers, and more weakly the Georgenbau's Schlossplatz front; roofs, courts, streets and most windows dark. */
const flood = (p: V3, n: V3) => {
  if (Math.hypot(p[0] - HM[0], p[1] - HM[1]) < 11 && p[2] > 33) return n[2] > 0.9 ? 0.4 : 1
  if (n[2] > 0.6) return 0
  if (p[0] < -76) return n[0] < -0.2 || p[2] > 20 ? 0.95 : 0.35
  if (p[0] < -38 && p[1] < -17.5 && p[1] > -56 && (n[1] < -0.4 || n[0] < -0.4)) return 0.6
  return p[1] > 57 && p[0] > 30 && p[2] < 42 && p[0] < 68 && n[1] > 0.4 ? 0.4 : 0
}
if (import.meta.main) {
  for (const detail of [false, true]) {
    const m = buildResidenzschloss(detail, process.argv.includes('--log'))
    writeModel(`models/dresden-residenzschloss${detail ? '.detail' : ''}.glb`, 'dresden-residenzschloss', [
      { part: m.S, material: { ...finish('plaster-ochre', 0xe9d9ba), floodlight: flood } },
      { part: m.W, material: { ...finish('sandstone-weathered', DRESDEN.weathered), floodlight: flood } },
      { part: m.T, material: finish('tile-red', 0xc2694a) },
      { part: m.C, material: { ...finish('copper-brown', 0x7a706e), floodlight: flood } },
      { part: m.G, material: { ...PALETTE.window, name: 'glass' } }, // the night photos show the windows mostly dark: glass never glows
      { part: m.P, material: finish('copper-patina', 0xb6d0ca) },
    ])
  }
}
