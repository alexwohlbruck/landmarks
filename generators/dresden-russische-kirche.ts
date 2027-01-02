/**
 * Russian Orthodox church of St Simeon of the Wonderful Mountain, Dresden (way/42706546). Built 1872-74 by Harald Julius
 * von Bosse in the Russian-Byzantine manner: a cube with five blue onion domes, a bell tower
 * with a tent roof and a gilded onion in front of it. Shown as in 2025.
 *
 * Frame: metres, x along the nave to the apse (compass 107), y to its left (compass 17), z up; origin at the middle of the
 * plan, z = 0 at the lowest map ground under the walls. The code below measures from the centre of the main dome and from
 * the church floor; `build` moves everything by AX and AZ at the end.
 *
 * Sources
 * - Plan and place: OpenStreetMap contributors, ODbL 1.0.
 * - Wall lines, eaves, dome and tower heights: LoD2, DGM1, DOM1 and DOP20, GeoSN, DL-DE-BY-2.0, https://www.geodaten.sachsen.de/.
 * - Proportions and storeys: "Die Bauten von Dresden" (1878), illustration pages 052a (plan), 053a (west front), 054a
 *   (section), public domain, on Wikimedia Commons.
 * - Photos on Wikimedia Commons: Bybbisch94, 20250401 and 20250404 series (2025); "L03 205" to "L03 208 Hl. Siemon von
 *   wunderaren Berge"; "Zwiebeltuerme"; "Glockenturm"; "Kuppeln der ... 2H1A7894WI"; Joerg Blobelt 2003 and 2007.
 *   URLs, authors and licences are in the catalog entry.
 *
 * Measured: plan, eaves, cornice of the cube, dome centres and tops. The surface model ends at the balls of the finials, the
 * thin crosses are missing in it; tower stages above the belfry floor and all cross tops are fitted from photo 20250401 -013
 * and the 1878 section, about half a metre uncertain.
 * Estimated from photos: all relief depths, sizes of the kokoshniks, belfry openings, lamps, shrine.
 * Simplified: the red-brown door is drawn in the darker stone (six materials); friezes are wider spaced than built, the crosses keep their three bars and the crescent only.
 * Invented: the exact place of the darker stones. Not seen in any photo: the apse side at eye level, drawn like the south side.
 * The domes are plain blue today, without stars; the small onion over the apse in the 1878 section is gone.
 * No night photo was found, so the windows and the porch lanterns glow, as STYLE.md has it.
 */
import { Part, type V3 } from './mesh'
import { PALETTE, finish } from './palette'
import { archShape, discShape, face, offsetLine, poly, rectShape, writeModel, type Face, type Open, type XY } from './dresden-semperoper'
import { softKit } from './dresden-kunstakademie'

const AX = 6, AZ = 2.75, G = -AZ
/** Cornice of the lower church, cornice of the cube, heights over the floor. */
const E0 = 6.3, E1 = 7.2, Q0 = 12.0, Q1 = 12.7
const TX = -17.35
const rad = (d: number) => (d * Math.PI) / 180
const arcP = (cx: number, cy: number, r: number, a0: number, a1: number, n: number): XY[] => Array.from({ length: n + 1 }, (_: unknown, i: number): XY => { const a = rad(a0 + ((a1 - a0) * i) / n); return [cx + r * Math.cos(a), cy + r * Math.sin(a)] })
/** An ogee arch from its right foot over the tip to its left foot; the tip stands 1.28 r above the feet. */
const ogee = (s: number, z: number, r: number, n: number, tip = 1.28): XY[] => {
  const right: XY[] = n > 2 ? [...Array.from({ length: n }, (_: unknown, i: number): XY => { const a = rad((62 * i) / (n - 1)); return [r * Math.cos(a), r * Math.sin(a)] }), [r * 0.2, r * (tip - 0.23)]] : [[r, 0], [r * 0.8, r * 0.62], [r * 0.3, r * 0.98]]
  return [...right.map(([a, b]: XY): XY => [s + a, z + b]), [s, z + r * tip], ...right.map(([a, b]: XY): XY => [s - a, z + b]).reverse()]
}
/** A window with two lights under a round eye, the shape of all lower windows. */
const keyhole = (s: number, w: number, z0: number, hi: boolean): XY[] => {
  const h = w / 2, r: XY[] = hi ? [[h, 0], [h, 1.55], [h * 0.86, 1.88], [h * 0.42, 2.08], [h * 0.64, 2.3], [h * 0.5, 2.62], [h * 0.2, 2.78]] : [[h, 0], [h, 2.02], [h * 0.8, 2.48], [h * 0.31, 2.76]]
  return [...r.map(([a, b]: XY): XY => [s + a, z0 + b]), ...r.map(([a, b]: XY): XY => [s - a, z0 + b]).reverse()]
}

export function build(hi: boolean) {
  /** S pale sandstone, M weathered sandstone and door, B blue domes, N gilding, R sheet roofs and iron, W windows */
  const S = new Part(), M = new Part(), B = new Part(), N = new Part(), R = new Part(), W = new Part()
  const kit = softKit(hi, { D: M, R, W }), { K, fpoly, wall, cap, extrude, lathe, lump, limb, fbox, strip, run, rev, P2 } = kit
  let seed = 7
  const rnd = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647 }

  // ---- helpers
  /** Eight flat sides over a profile of [distance to the flat, z]; `half` turns the ring by half a side. */
  const oct = (p: Part, c: XY, prof: XY[], half = false) => rev(p, c, prof.map(([a, z]: XY): XY => [a * 1.0824, z]), 8, half ? 0 : 22.5, half ? 360 : 382.5, false)
  /** Side i of a regular ring, its middle at s = 0. */
  const side = (c: XY, ap: number, i: number, n = 8, turn = 0): Face => { const a = (2 * Math.PI * (i + turn)) / n, o: XY = [Math.cos(a), Math.sin(a)], m: XY = [c[0] + o[0] * ap, c[1] + o[1] * ap]; const f = face(m, [m[0] - o[1], m[1] + o[0]]); return f }
  /** A kokoshnik: ogee gable with a metal-covered back, archivolt and a sunk field. */
  const kok = (F: Face, s: number, z: number, r: number, dep: number, o: { d?: number; band?: number; front?: Part; field?: Part | null; n?: number; sunk?: number; back?: boolean } = {}) => {
    const d = o.d ?? 0.12, out = ogee(s, z, r, hi ? (o.n ?? 5) : 2), k = 1 - (o.band ?? 0.32), sunk = o.sunk ?? 0.14, inn = archShape(s, 2 * r * k, z, z + 0.02, hi ? (o.n ?? 5) + 2 : 4).slice(2)
    const mid = out.map(([a, b]: XY): V3 => { const x = a - s, y = b - z, l = Math.hypot(x, y) || 1; return [(F.t[0] * x) / l, (F.t[1] * x) / l, y / l] })
    strip(R, out.map(([a, b]: XY) => F.P(a, b, d)), out.map(([a, b]: XY) => F.P(a, b, -dep)), mid, mid)
    if (o.back) fpoly(o.front ?? S, F, out, -dep, -1)
    if (hi || o.field === null) {
      const L = [...out.slice(0, 1), ...out.slice(1, -1), ...out.slice(-1)]
      fpoly(o.front ?? S, F, [...L, ...[...inn].reverse()], d)
      strip(o.front ?? S, inn.map(([a, b]: XY) => F.P(a, b, d)), inn.map(([a, b]: XY) => F.P(a, b, d - sunk)), inn.map((): V3 => [0, 0, -1]), inn.map((): V3 => [0, 0, -1]))
      if (o.field !== null) fpoly(o.field ?? S, F, inn, d - sunk)
      if (o.field === null || o.back) for (const g of [-1, 1]) poly(o.front ?? S, [F.P(s + g * r, z, d), F.P(s + g * r * k, z, d), F.P(s + g * r * k, z, 0), F.P(s + g * r, z, 0)], [0, 0, -1])
    } else { fpoly(o.front ?? S, F, out, d); if (o.field !== null && r > 1) fpoly(o.field ?? S, F, inn, d + 0.07) }
  }
  /** A ring of kokoshniks round an eight-sided core. */
  const tier = (c: XY, ap: number, z: number, half: boolean, o: { fill?: number; field?: Part | null; front?: Part; d?: number; n?: number; band?: number } = {}) => { for (let i = 0; i < 8; i++) kok(side(c, ap, i, 8, half ? 0.5 : 0), 0, z, ap * 0.4142 * (o.fill ?? 0.98), ap * 0.3, { n: 4, d: 0.12, front: M, ...o }) }
  /** A three-sided bar. */
  const rod = (p: Part, a: V3, b: V3, r: number) => limb(p, a, b, r, r, 3)
  /** An Orthodox cross with its crescent, arms across the nave; `chains` hold it to the shoulder of the onion. */
  const cross = (x: number, y: number, z: number, h: number, onion?: { r: number; z: number }) => {
    const F = face([x, y + 5], [x, y - 5]), b = h * (hi ? 0.032 : 0.045), bar = (s0: number, s1: number, z0: number, z1: number) => K.fbox(N, F, 5 + s0 * h, 5 + s1 * h, z + z0 * h, z + z1 * h, -b, b)
    const e = hi ? 0.03 : 0.04
    bar(-e, e, 0, 1); bar(-0.29, 0.29, 0.66 - e, 0.66 + e)
    if (!hi) return
    bar(-0.14, 0.14, 0.84 - e * 0.8, 0.84 + e * 0.8)
    for (const [s, u] of [[-0.29, 0.66], [0.29, 0.66], [-0.14, 0.84], [0.14, 0.84], [0, 1]]) extrude(N, F, [[5 + (s - 0.055) * h, z + u * h], [5 + s * h, z + (u - 0.055) * h], [5 + (s + 0.055) * h, z + u * h], [5 + s * h, z + (u + 0.055) * h]], -b * 1.3, b * 1.3)
    extrude(N, F, [[5 - 0.13 * h, z + 0.36 * h], [5 + 0.13 * h, z + 0.27 * h], [5 + 0.13 * h, z + 0.31 * h], [5 - 0.13 * h, z + 0.4 * h]], -b, b)
    extrude(N, F, [[5 - 0.13 * h, z + 0.2 * h], [5 - 0.07 * h, z + 0.1 * h], [5, z + 0.07 * h], [5 + 0.07 * h, z + 0.1 * h], [5 + 0.13 * h, z + 0.2 * h], [5, z + 0.13 * h]], -b, b)
    if (onion) for (const g of [-1, 1]) for (const f of [-1, 1]) rod(N, [x, y + g * 0.28 * h, z + 0.65 * h], [x + f * onion.r * 0.62, y + g * onion.r * 0.72, onion.z], 0.022)
  }
  const ON: XY[] = [[0.8, 0], [0.94, 0.17], [1.01, 0.45], [0.97, 0.74], [0.83, 0.98], [0.58, 1.19], [0.34, 1.36], [0.19, 1.56], [0.1, 1.85]]
  /** Gilded lace band, onion, stem with ball, cross. */
  const onion = (x: number, y: number, z: number, r: number, h: number, p: Part, stem: number, cr: number) => {
    const n = hi ? 16 : 8, prof = (hi ? ON : ON.filter((_: XY, i: number) => i !== 1 && i !== 4 && i !== 6)).map(([a, b]: XY): XY => [a * r, z + (b / 1.85) * h])
    lathe(p, x, y, prof, n, { top: true, bottom: hi })
    if (hi) { // the lace: a band with hanging points
      lathe(N, x, y, [[r * 0.86, z - 0.02], [r * 0.93, z + 0.03], [r * 0.93, z + 0.2], [r * 0.9, z + 0.24]], n, { top: false })
      const m = Math.round(r * 13), q = (a: number, u: number, e: number): V3 => [x + e * Math.cos(a), y + e * Math.sin(a), u]
      for (let i = 0; i < m; i++) { const a = (2 * Math.PI * i) / m, b = (2 * Math.PI * (i + 1)) / m, c = (a + b) / 2, t: V3[] = [q(a + 0.01, z + 0.05, r * 0.94), q(b - 0.01, z + 0.05, r * 0.94), q(c, z - 0.2, r * 0.955)]; poly(N, t, [Math.cos(c), Math.sin(c), 0]); poly(N, t.map(([u, v, w]: V3): V3 => [u - 0.003 * Math.cos(c), v - 0.003 * Math.sin(c), w]), [-Math.cos(c), -Math.sin(c), 0]) }
    } else lathe(N, x, y, [[r * 0.86, z - 0.1], [r * 0.95, z], [r * 0.95, z + 0.22], [r * 0.84, z + 0.24]], n, { top: false })
    const k = stem / 1.2, t = z + h - 0.1
    lathe(N, x, y, hi ? [[0.13 * k + 0.05, t], [0.13 * k, t + 0.15 * k], [0.22 * k, t + 0.24 * k], [0.12 * k, t + 0.36 * k], [0.12 * k, t + 0.62 * k], [0.24 * k, t + 0.8 * k], [0.24 * k, t + 1.0 * k], [0.06, t + 1.2 * k + 0.05]] : [[0.18 * k, t], [0.14 * k, t + 0.6 * k], [0.26 * k, t + 0.9 * k], [0.05, t + 1.25 * k]], hi ? 8 : 4, { top: true })
    cross(x, y, t + 1.15 * k, cr, { r, z: z + (h * 0.93) / 1.85 })
  }
  /** A round drum with four small windows and a corbelled head. */
  const drum = (x: number, y: number, r: number, z0: number, z1: number, w: number, h: number) => {
    const n = hi ? 16 : 8, c = z1 - 0.42
    lathe(M, x, y, hi ? [[r * 1.12, z0], [r * 1.12, z0 + 0.12], [r, z0 + 0.22], [r, c], [r * 1.1, c + 0.08], [r * 1.1, c + 0.2], [r * 1.24, z1 - 0.06], [r * 1.24, z1 + 0.02]] : [[r, z0], [r, c], [r * 1.22, z1], [r * 1.22, z1 + 0.02]], n, { top: true })
    for (let i = 0; i < 4; i++) {
      const F = side([x, y], r * Math.cos(Math.PI / n), i, 4), z = z0 + (hi ? 0.4 : 0.35)
      fpoly(W, F, archShape(0, w, z, z + h, hi ? 6 : 2), 0.06)
      if (hi) { const a = archShape(0, w, z, z + h, 6), b = offsetLine(a, 0.09, true); frame(S, F, a, b, 0.13); K.reveal(S, F, a, 0.03, 0.13) }
    }
    if (hi) { const m = Math.round(r * 14); for (let i = 0; i < m; i++) { const F = side([x, y], r * 1.08, i, m); fbox(S, F, -0.08, 0.08, c + 0.2, c + 0.34, -0.05, 0.12, 'k') } }
  }
  /** A flat frame between two outlines with as many corners, with its outer rim. */
  const frame = (p: Part, F: Face, a: XY[], b: XY[], d: number, open = false) => { const n = a.length; for (let i = open ? 1 : 0; i < n; i++) { const j = (i + 1) % n; if (open && i === 0) continue; poly(p, [F.P(...a[i], d), F.P(...b[i], d), F.P(...b[j], d), F.P(...a[j], d)], F.N); const dx = b[j][0] - b[i][0], dz = b[j][1] - b[i][1]; poly(p, [F.P(...b[i], d), F.P(...b[j], d), F.P(...b[j], -0.08), F.P(...b[i], -0.08)], [F.t[0] * dz, F.t[1] * dz, -dx]); poly(p, [F.P(...a[i], d), F.P(...a[j], d), F.P(...a[j], 0), F.P(...a[i], 0)], [-F.t[0] * dz, -F.t[1] * dz, dx]) } }
  /** One wall field: openings, window frames and bars, lesenes at `les`, corbel teeth, a carved cross under the windows. */
  const keyW = (s: number, w = 1.5): Open => ({ shape: keyhole(s, w, 2.3, hi), depth: 0.4, back: W })
  const keyD = (F: Face, s: number, w = 1.5) => {
    if (!hi) return
    const a = keyhole(s, w, 2.3, true); frame(S, F, a, offsetLine(a, 0.13, true), 0.1)
    fpoly(M, F, rectShape(s, 0.12, 2.3, 4.45), -0.3); fpoly(M, F, rectShape(s, w, 3.72, 3.82), -0.26)
    for (const g of [-0.25, 0.25]) fpoly(R, F, rectShape(s + g * w, 0.035, 2.3, 4.2), -0.12)
    fbox(S, F, s - 0.32, s + 0.32, 1.58, 1.72, 0, 0.07, 'k'); fbox(S, F, s - 0.07, s + 0.07, 1.36, 1.94, 0, 0.09, 'k')
  }
  const lesene = (F: Face, s: number, w = 0.5, z0 = G + 1, z1 = E0) => { if (hi) { fbox(S, F, s - w / 2, s + w / 2, 2.2, z1, 0, 0.13, 'ktb'); fbox(S, F, s - w / 2, s + w / 2, z0, 1.1, 0, 0.13, 'kb'); fbox(S, F, s - w / 2 - 0.05, s + w / 2 + 0.05, 4.05, 4.2, 0, 0.2, 'k') } }
  /** Groups of small pointed corbels, the frieze under every cornice. */
  const teeth = (F: Face, s0: number, s1: number, z: number, pitch = 0.42, h = 0.34) => { if (!hi) return; const n = Math.max(1, Math.round((s1 - s0) / pitch)); for (let i = 0; i < n; i++) { const s = s0 + ((i + 0.5) * (s1 - s0)) / n, w = pitch * 0.32, a = F.P(s - w, z + h, 0.12), b = F.P(s + w, z + h, 0.12), c = F.P(s + w, z, 0.1), d = F.P(s - w, z, 0.1); poly(S, [a, b, c, d], F.N); poly(S, [d, c, F.P(s, z - 0.12, 0)], [F.o[0], F.o[1], -1]); poly(S, [a, d, F.P(s - w, z, 0), F.P(s - w, z + h, 0)], [-F.t[0], -F.t[1], 0]); poly(S, [b, c, F.P(s + w, z, 0), F.P(s + w, z + h, 0)], [F.t[0], F.t[1], 0]); poly(S, [a, b, F.P(s + w, z + h, 0), F.P(s - w, z + h, 0)], [0, 0, 1]) } }
  /** Dark stones in small loose groups. */
  const stains = (F: Face, s0: number, s1: number, z0: number, z1: number, n: number, off: XY[] = []) => { if (!hi) return; for (let i = 0; i < n; i++) { let s = s0 + rnd() * Math.max(0, s1 - s0 - 0.9), z = z0 + rnd() * (z1 - z0 - 0.4); for (let k = 0; k < 3; k++) { const w = 0.4 + rnd() * 0.45; if (s + w > s1 || z + 0.36 > z1 || s < s0 || off.some(([a, b]: XY) => s < b && s + w > a)) break; fpoly(M, F, rectShape(s + w / 2, w, z, z + 0.36), 0.045); s += (rnd() - 0.6) * 0.5; z += 0.38 } } }
  /** The cornice's dentils: front and underside. */
  const dent = (p: Part, F: Face, s0: number, s1: number, z0: number, z1: number, d: number, pitch = 0.42) => { if (!hi) return; const n = Math.max(1, Math.round((s1 - s0) / pitch)); for (let i = 0; i < n; i++) { const s = s0 + ((i + 0.5) * (s1 - s0)) / n; fbox(p, F, s - pitch * 0.26, s + pitch * 0.26, z0, z1, 0, d, 'kt') } }

  // ---- the lower church: one ring of walls, counter-clockwise from the tower's south-west corner
  const na = hi ? 7 : 5, nm = hi ? 5 : 3
  const south: XY[] = [[-20.8, -3.95], [-14.7, -3.95], [-14.7, -6.25], [-10.3, -6.25], [-10.3, -5.85], [-6.35, -5.85], [-6.35, -6.45], ...arcP(0, -6.45, 3.45, 180, 360, na), [6.4, -6.45], [6.4, -6.2], ...arcP(9.4, -4.65, 1.55, 270, 395, hi ? 4 : 2)]
  const apse = arcP(8.55, 0, 3.55, -64, 64, nm), ring: XY[] = [...south, ...apse, ...south.map(([x, y]: XY): XY => [x, -y]).reverse()]
  const nr = ring.length
  ring.forEach((a: XY, i: number) => {
    const b = ring[(i + 1) % nr], F = face(a, b), L = F.L, m = i < south.length + apse.length / 2 ? i : -1, mx = (a[0] + b[0]) / 2, my = Math.abs((a[1] + b[1]) / 2)
    void m
    const keys: number[] = [], small: number[] = []; let kw = 1.5
    if (i === nr - 1) { fpoly(S, F, [[0, G], [L, G], [L, E0 + 0.3], [0, E0 + 0.3]]); return } // behind the porch
    const south1 = a[1] < 0, fwd = (x: number) => (south1 ? x - a[0] : a[0] - x)
    if (my < 4 && mx < -15 && L > 5) keys.push(L / 2)
    else if (my > 6.2 && mx < -11 && L > 4) small.push(L / 2)
    else if (mx > -9 && mx < -7.5 && L > 3) keys.push(fwd(-9.25), fwd(-7.4))
    else if (my > 9.5 && Math.abs(mx) < 0.1) { keys.push(L / 2); kw = hi ? 1.2 : 1.3 }
    else if (mx > 10.5 && my > 0.5 && my < 2.6 && L > 1.3) { keys.push(L / 2); kw = 1.1 }
    const opens: Open[] = [...keys.map((s: number) => keyW(s, kw)), ...small.flatMap((s: number): Open[] => [{ shape: archShape(s, 0.78, 1.15, 2.5, hi ? 6 : 3), depth: 0.35, back: W }, { shape: archShape(s, 0.78, 3.75, 4.7, hi ? 6 : 3), depth: 0.35, back: W }])]
    wall(S, F, [[0, G], [L, G], [L, E0 + 0.3], [0, E0 + 0.3]], opens)
    keys.forEach((s: number) => keyD(F, s, kw))
    if (hi) for (const s of small) { for (const [z0, z1] of [[1.15, 2.5], [3.75, 4.7]]) { const q = archShape(s, 0.78, z0, z1, 6); frame(S, F, q, offsetLine(q, 0.14, true), 0.1); fpoly(M, F, rectShape(s, 0.07, z0, z1 + 0.35), -0.24) } }
    // lesenes: at both ends of long walls, along the edges of the round ones
    if (L > 1.9 || (L > 0.9 && my > 5)) { if (L > 2.3) { lesene(F, 0.32); lesene(F, L - 0.32); if (L > 4) { lesene(F, L / 2 - 1.55, 0.3); lesene(F, L / 2 + 1.55, 0.3) } } else { lesene(F, 0.14, 0.26); lesene(F, L - 0.14, 0.26) } }
    if (L > 1.0) { teeth(F, 0.35, L - 0.35, 5.55); dent(S, F, 0, L, 6.36, 6.62, 0.26) }
    if (L > 3) stains(F, 0.7, L - 0.7, 2.4, 5.2, 1, [...keys, ...small].map((s: number): XY => [s - 1.05, s + 1.05])); if (L > 1 && rnd() < 0.45) stains(F, 0.65, L - 0.65, -0.15, 1.05, 1)
    if (hi && (keys.length || small.length) && my > 3) for (const s of [...keys, ...small]) { fpoly(W, F, archShape(s, 0.8, G + 0.9, G + 0.92, 6), 0.31) }
  })
  run(S, ring, [[0.25, G], [0.25, -1.5], [0.02, -1.25]], { closed: true })
  if (hi) { run(M, ring, [[0, 1.1], [0.14, 1.14], [0.14, 1.26], [0, 1.32]], { closed: true }); run(M, ring, [[0, -0.44], [0.2, -0.4], [0.2, -0.28], [0, -0.2]], { closed: true }) }
  run(M, ring, hi ? [[0, 2.02], [0.18, 2.1], [0.18, 2.2], [0, 2.28]] : [[0, 2.02], [0.14, 2.12], [0, 2.24]], { closed: true })
  run(S, ring, hi ? [[0, E0], [0.12, E0 + 0.05], [0.12, 6.62], [0.34, 6.7], [0.34, 6.86], [0.48, 7.0], [0.48, E1]] : [[0, E0], [0.46, 6.9], [0.46, E1]], { closed: true })
  if (!hi) run(M, ring, [[0, 1.0], [0.12, 1.1], [0, 1.22]], { closed: true })
  cap(R, offsetLine(ring, 0.48, true), E1)
  { const g = offsetLine(ring, 0.48, true); if (hi) { const o = offsetLine(ring, 0.54, true); ring.forEach((_: XY, i: number) => { const j = (i + 1) % nr, F = face(ring[i], ring[j]); poly(R, [[...g[i], 7.1], [...g[j], 7.1], [...o[j], 7.14], [...o[i], 7.14]], [F.o[0], F.o[1], -1]); poly(R, [[...o[i], 7.14], [...o[j], 7.14], [...o[j], 7.24], [...o[i], 7.24]], F.N); poly(R, [[...o[i], 7.24], [...o[j], 7.24], [...g[j], 7.27], [...g[i], 7.27]], [0, 0, 1]) }); cap(R, g, 7.27) } }

  // ---- low roofs: the nave's hipped vault, half domes over the apses
  { const p: XY[] = hi ? [[0, 7.25], [1.4, 7.75], [2.4, 8.4], [3.5, 9.05], [4.6, 9.45], [6.5, 9.7]] : [[0, 7.2], [2.4, 8.4], [4.0, 9.25], [6.5, 9.7]], Y = 6.5, X = -14.95, xe = -5.8
    for (let k = 0; k < p.length - 1; k++) { const [d0, z0] = p[k], [d1, z1] = p[k + 1]
      for (const g of [-1, 1]) poly(R, [[X + d0, g * (Y - d0), z0], [xe, g * (Y - d0), z0], [xe, g * (Y - d1), z1], [X + d1, g * (Y - d1), z1]], [0, g * 0.6, 1])
      poly(R, [[X + d0, Y - d0, z0], [X + d0, d0 - Y, z0], [X + d1, d1 - Y, z1], [X + d1, Y - d1, z1]], [-0.6, 0, 1]) }
    if (hi) for (let i = 3; i < 6; i++) for (const g of [-1, 1]) { const x = -13.6 + i * 1.35, q = p.filter(([d]: XY) => X + d < x || d === 0); const top = Math.min(6.5, x - X); const pts: XY[] = [...q, ...(q[q.length - 1][0] < top - 0.1 && top < 6.4 ? [[top, p.reduce((z: number, [d, h]: XY, j: number) => (j && d >= top && p[j - 1][0] < top ? p[j - 1][1] + ((h - p[j - 1][1]) * (top - p[j - 1][0])) / (d - p[j - 1][0]) : z), 9.7)] as XY] : [])]
      for (let k = 0; k < pts.length - 1; k++) { const [d0, z0] = pts[k], [d1, z1] = pts[k + 1]; for (const e of [-1, 1]) poly(R, [[x + e * 0.05, g * (Y - d0), z0], [x, g * (Y - d0), z0 + 0.09], [x, g * (Y - d1), z1 + 0.09], [x + e * 0.05, g * (Y - d1), z1]], [e, g * 0.3, 0.5]) } } }
  for (const g of [-1, 1]) for (const up of [-1, 1]) poly(R, [[-10.4, g * 5.8, E1 - 0.02], [-6.2, g * 5.8, E1 - 0.02], [-6.2, g * 6.52, E1 - 0.02], [-10.4, g * 6.52, E1 - 0.02]], [0, 0, up])
  const half = (c: XY, r: number, h: number, a0: number, a1: number, n: number) => {
    const p: XY[] = (hi ? [[1, 0], [0.93, 0.32], [0.76, 0.62], [0.5, 0.85], [0.22, 0.97], [0, 1]] : [[1, 0], [0.8, 0.58], [0.42, 0.9], [0, 1]]).map(([a, b]: number[]): XY => [a * r, E1 + 0.02 + b * h])
    rev(R, c, p, n, a0, a1)
    if (hi) for (let i = 1; i < n; i += 1) { const a = rad(a0 + ((a1 - a0) * i) / n), t: XY = [-Math.sin(a), Math.cos(a)]; for (let k = 0; k < 4; k++) { const q = (j: number, e: number, u: number): V3 => [c[0] + p[j][0] * Math.cos(a) + t[0] * e, c[1] + p[j][0] * Math.sin(a) + t[1] * e, p[j][1] + u]; for (const e of [-1, 1]) poly(R, [q(k, e * 0.05, 0), q(k, 0, 0.08), q(k + 1, 0, 0.08), q(k + 1, e * 0.05, 0)], [t[0] * e + Math.cos(a) * 0.4, t[1] * e + Math.sin(a) * 0.4, 0.5]) } }
    return p
  }
  for (const g of [-1, 1]) half([0, g * 6.4], 3.88, 1.85, g < 0 ? 180 : 0, g < 0 ? 360 : 180, hi ? 10 : 5)
  { const pm = half([8.55, 0], hi ? 3.98 : 3.74, 2.0, -90, 90, hi ? 8 : 6)
    for (const g of [-1, 1]) {
      for (let k = 0; k < pm.length - 1; k++) poly(R, [[6.3, g * pm[k][0], pm[k][1]], [8.55, g * pm[k][0], pm[k][1]], [8.55, g * pm[k + 1][0], pm[k + 1][1]], [6.3, g * pm[k + 1][0], pm[k + 1][1]]], [0, g, 1])
      const ps = half([9.4, g * 4.65], 1.95, 0.85, -90, 90, hi ? 6 : 4)
      for (let k = 0; k < ps.length - 1; k++) poly(R, [[6.3, g * (4.65 + ps[k][0]), ps[k][1]], [9.4, g * (4.65 + ps[k][0]), ps[k][1]], [9.4, g * (4.65 + ps[k + 1][0]), ps[k + 1][1]], [6.3, g * (4.65 + ps[k + 1][0]), ps[k + 1][1]]], [0, g, 1])
      { const z = E1 + 0.87; poly(R, [[6.3, g * 4.7, z], [9.4, g * 4.7, z], [9.4, g * 2.5, z], [6.3, g * 2.5, z]], [0, 0, 1]); }
    } }

  // ---- the cube with its twelve big kokoshniks and the five domes
  const C = 6.4, sq: XY[] = [[-C, -C], [C, -C], [C, C], [-C, C]]
  for (let i = 0; i < 4; i++) {
    const F = face(sq[i], sq[(i + 1) % 4]), c = C, w = i === 3 ? 9.6 : 9.3
    const win: XY[] = ((): XY[] => { const r: XY[] = hi ? [[0.68, 0], [0.68, 3.3], [0.56, 3.62], [0.3, 3.78], [0.44, 4.0], [0.36, 4.28], [0.14, 4.44]] : [[0.68, 0], [0.68, 3.5], [0.3, 4.4]]; return [...r.map(([a, b]: XY): XY => [c + a, 9.3 + b]), ...r.map(([a, b]: XY): XY => [c - a, 9.3 + b]).reverse()] })()
    void w
    const blind = hi ? [1.55, 2.45, 3.95, 8.85, 10.35, 11.25].map((s: number): Open => ({ shape: archShape(s, 0.62, i === 0 || i === 2 ? 9.6 : 10.4, 11.15, 4), depth: 0.14, back: S })) : []
    const top: XY[] = [[c - 1.3, Q0 + 0.05], [c + 1.3, Q0 + 0.05]], big = ogee(c, Q1 - 0.05, 2.85, hi ? 6 : 2, 1.23)
    void top
    // wall up to the cornice; the window runs on into the middle gable, so both share one face
    wall(S, F, [[0, 6.8], [2 * c, 6.8], [2 * c, Q1 - 0.05], ...big, [0, Q1 - 0.05]], [{ shape: win, depth: 0.45, back: W }, ...blind])
    if (hi) {
      fpoly(M, F, rectShape(c, 0.12, 9.3, 13.0), -0.32); for (const z of [10.3, 11.3, 12.3]) fpoly(M, F, rectShape(c, 1.36, z, z + 0.09), -0.28)
      for (const g of [-0.34, 0.34]) fpoly(R, F, rectShape(c + g, 0.035, 9.3, 12.8), -0.12)
      // its ogee frame on two columns
      const fr = ogee(c, 12.85, 1.18, 5), fi = ogee(c, 12.85, 0.84, 5); frame2(S, F, fi, fr, 0.4)
      for (const g of [-1, 1]) { const p = P2(F, c + g * 1.0, 0.2); lathe(M, ...p, [[0.2, 8.95], [0.2, 9.15], [0.12, 9.25], [0.12, 11.9], [0.2, 12.1]], 6, { top: false, bottom: true }); fbox(M, F, c + g * 1.0 - 0.24, c + g * 1.0 + 0.24, 12.1, 12.87, 0, 0.42, 'k') }
      fbox(M, F, c - 1.25, c + 1.25, 8.75, 8.95, 0, 0.42, 'k')
      for (const b of blind) { const s = (b.shape[0][0] + b.shape[1][0]) / 2; archRing(S, F, s, 0.62, 11.15, 0.1, 0.08) }
      for (const s of [0.35, 0.85, 3.2, 2 * c - 3.2, 2 * c - 0.85, 2 * c - 0.35]) { fbox(S, F, s - 0.17, s + 0.17, 7.2, 11.6, 0, 0.16, 'kb'); fbox(S, F, s - 0.21, s + 0.21, 9.9, 10.08, 0, 0.22, 'k') }
      for (const [a, b] of [[0.1, 5.1], [7.7, 12.7]]) { teeth(F, a, b, 11.62, 0.4, 0.2); dent(M, F, a, b, Q0 + 0.02, Q0 + 0.24, 0.24, 0.42); stains(F, a + 1, b - 1, 7.6, 9.4, 2) }
      { const nx = face(sq[(i + 1) % 4], sq[(i + 2) % 4]), l = [P2(F, 7.7, 0), P2(F, 2 * c, 0), P2(nx, 5.1, 0)]
        K.run(S, l, [[0, Q0], [0.14, Q0 + 0.03], [0.14, Q0 + 0.26], [0.38, Q0 + 0.4], [0.38, Q1]], { back: [[0, Q1]] })
        K.run(R, [P2(F, 7.65, 0), P2(F, 2 * c, 0), P2(nx, 5.15, 0)], [[0.3, Q1 - 0.1], [0.46, Q1 - 0.06], [0.46, Q1 + 0.03], [-0.25, Q1 + 0.12]], { back: [[-0.25, Q1 - 0.1]] }) }
    }
    // the big gable: archivolts over the shared face, side gables
    bigKok(F, c, Q1 - 0.05, 2.85, 1.23, 4.6)
    for (const g of [-1, 1]) kok(F, c + g * 4.6, Q1 - 0.02, 1.62, 3.3, { d: 0.14, n: 6, front: M, tip: 1.3 } as never)
  }
  if (hi) cap(R, sq.flatMap((a: XY, i: number): XY[] => { const F = face(a, sq[(i + 1) % 4]); return [P2(F, 0, 0), P2(F, C - 0.75, 0), P2(F, C - 0.75, -0.5), P2(F, C + 0.75, -0.5), P2(F, C + 0.75, 0)] }), Q1 + 0.03)
  else { run(M, sq, [[0, Q0], [0.36, Q0 + 0.4], [0.36, Q1]], { closed: true }); cap(R, offsetLine(sq, 0.36, true), Q1) }
  lathe(R, 0, 0, [[5.1, 13.4], [2.5, 17.05], [2.3, 17.35]], hi ? 16 : 8, { top: false })
  { const c: XY = [0, 0]
    oct(S, c, hi ? [[2.18, 17.0], [2.18, 17.2], [2.3, 17.26], [2.3, 17.5], [2.45, 17.62], [2.45, 17.85], [2.0, 17.92]] : [[2.25, 17.0], [2.4, 17.7], [2.4, 17.88], [2.0, 17.92]])
    oct(M, c, [[2.12, 17.85], [2.02, 18.5], [1.72, 19.0], [1.3, 19.75]]); tier(c, 2.22, 17.92, false, { field: S }); tier(c, 1.86, 18.72, true, { front: S, field: M })
    drum(0, 0, 1.48, 19.45, 23.05, 0.62, 1.5); onion(0, 0, 23.15, 2.0, 3.75, B, 1.3, 2.75) }
  for (const x of [-4, 4]) for (const y of [-4, 4]) {
    const c: XY = [x, y]
    oct(S, c, hi ? [[1.72, 12.7], [1.72, 15.25], [1.84, 15.32], [1.84, 15.5], [1.98, 15.62], [1.98, 15.82], [1.5, 15.9]] : [[1.75, 12.7], [1.75, 15.2], [1.95, 15.6], [1.95, 15.82], [1.5, 15.9]])
    oct(M, c, [[1.68, 15.85], [1.58, 16.35], [1.3, 16.8], [0.95, 17.35]]); tier(c, 1.76, 15.88, false, { field: S }); if (hi) tier(c, 1.44, 16.52, true, { front: S, field: M, n: 3 })
    drum(x, y, 1.13, 17.1, 19.45, 0.44, 0.75); onion(x, y, 19.55, 1.46, 2.7, B, 0.95, 2.0)
  }

  // rain pipes in the corners of the cube and beside the transept apses
  if (hi) for (const g of [-1, 1]) for (const x of [-3.75, 3.75]) { limb(R, [x, g * 6.66, -1.2], [x, g * 6.66, E0 + 0.3], 0.07, 0.07, 5); limb(R, [x * 0.8, g * 6.6, 7.6], [x * 0.8, g * 6.6, 12.1], 0.065, 0.065, 5) }

  // ---- the bell tower
  const T: XY = [TX, 0], H = 3.65, ts: XY[] = [[TX - H, -H], [TX + H, -H], [TX + H, H], [TX - H, H]]
  for (let i = 0; i < 4; i++) {
    const F = face(ts[i], ts[(i + 1) % 4]), c = H, open = i !== 1
    const pair: Open[] = open ? [-0.48, 0.48].map((g: number): Open => ({ shape: archShape(c + g, 0.62, 8.2, 9.35, hi ? 6 : 3), depth: 0.35, back: W })) : []
    wall(S, F, [[0, 6.8], [2 * c, 6.8], [2 * c, 10.7], [0, 10.7]], pair)
    if (hi) {
      if (open) { for (const o of pair) frame(S, F, o.shape, offsetLine(o.shape, 0.09, true), 0.08)
        for (const g of [-1, 1]) { const p = P2(F, c + g * 1.18, 0.22); lathe(M, ...p, [[0.19, 8.0], [0.12, 8.15], [0.12, 9.5], [0.2, 9.68]], 6, { top: false, bottom: true }); fbox(S, F, c + g * 1.18 - 0.24, c + g * 1.18 + 0.24, 9.68, 10.55, 0, 0.44, 'k'); fbox(M, F, c + g * 1.18 - 0.24, c + g * 1.18 + 0.24, 7.6, 8.0, 0, 0.42, 'k') } }
      for (const s of [0.3, 0.85, 2 * c - 0.85, 2 * c - 0.3]) fbox(S, F, s - 0.17, s + 0.17, 7.2, 10.0, 0, 0.16, 'kb')
      for (const s of [1.6, 2 * c - 1.6]) teeth(F, s - 0.42, s + 0.42, 9.1, 0.4, 0.34)
      for (const s of [1.15, 5.05]) for (let k = 0; k < 4; k++) { const x = s + k * 0.275, u = k % 2 ? 9.86 : 9.62, v = k % 2 ? 9.62 : 9.86; extrude(S, F, [[x, u], [x + 0.275, v], [x + 0.275, v + 0.09], [x, u + 0.09]], 0, 0.09, { back: false }) } // zigzag frieze
      dent(M, F, 0.1, 2.1, 10.0, 10.2, 0.2); dent(M, F, 2 * c - 2.1, 2 * c - 0.1, 10.0, 10.2, 0.2); stains(F, 0.2, 2.2, 7.3, 8.8, 2); stains(F, 5.0, 7.0, 7.3, 8.8, 2)
    }
    if (i === 0 || i === 2 || i === 3) kok(F, c, 10.52, 1.42, 1.5, { d: 0.46, n: 6, front: M, band: 0.36, sunk: 0.3, back: true })
  }
  K.run(M, ts, [[0, 7.55], [0.12, 7.6], [0.12, 7.72], [0, 7.8]], { closed: true })
  run(S, ts, hi ? [[0, 9.98], [0.14, 10.02], [0.14, 10.22], [0.36, 10.36], [0.36, 10.62]] : [[0, 10.0], [0.34, 10.4], [0.34, 10.62]], { closed: true })
  cap(M, offsetLine(ts, 0.36, true), 10.62)
  for (const x of [-1, 1]) for (const y of [-1, 1]) rev(M, [TX + x * 2.75, y * 2.75], (hi ? [[1.55, 10.6], [1.55, 10.85], [1.2, 10.9], [1.2, 11.12], [0.85, 11.16], [0.85, 11.36], [0, 11.9]] : [[1.5, 10.6], [0, 11.9]]) as XY[], 4, 45, 405, false)
  oct(S, T, hi ? [[3.3, 10.5], [3.3, 11.45], [3.45, 11.52], [3.45, 11.72], [3.2, 11.85], [2.2, 11.88]] : [[3.3, 10.5], [3.4, 11.7], [2.2, 11.88]])
  // belfry: eight open arches, seen through. From here up the tower is drawn on the 1878 proportions and then set to the
  // heights fitted from photo -013: LIFT = drawn height, true height
  const LIFT: XY[] = [[12.35, 12.35], [14.85, 15.5], [16.5, 17.3], [18.0, 18.6], [19.25, 20.0], [22.2, 23.59], [25.2, 27.3], [28.0, 30.4], [60, 62.4]], from = [S, M, B, N, R, W].map((p: Part) => p.pos.length)
  const ap = 3.05, hw = ap * 0.41421, bt = 16.05
  for (let i = 0; i < 8; i++) {
    const F = side(T, ap, i), I = side(T, ap - 0.75, i), hole = archShape(0, 1.25, 12.35, 14.85, hi ? 8 : 4), hi2 = (ap - 0.75) * 0.41421
    fpoly(S, F, [[-hw, 11.8], [hw, 11.8], [hw, bt], [-hw, bt]], 0, 1, [hole]); fpoly(M, I, [[-hi2, 11.8], [hi2, 11.8], [hi2, bt], [-hi2, bt]], 0, -1, [hole]); K.reveal(S, F, hole, -0.75, 0)
    if (hi) {
      for (const g of [-1, 1]) { const a = Math.min(g * 0.66, g * hw), b = Math.max(g * 0.66, g * hw); fbox(M, F, a, b, 11.85, 12.75, 0, 0.16, 'k'); fbox(M, F, a, b, 14.5, 14.72, 0, 0.14, 'k'); fbox(S, F, a, b, 14.72, 14.95, 0, 0.24, 'k'); const p = P2(F, g * 0.82, 0.1); lathe(S, ...p, [[0.1, 12.75], [0.1, 14.5]], 5, { top: false }) }
    }
    kok(F, 0, 14.95, hw * 0.98, 0.5, { d: 0.22, n: 6, front: M, field: null, band: 0.42, sunk: 0.2 })
    if (!hi) continue
  }
  cap(M, arcP(TX, 0, 2.5, 22.5, 337.5, 7), 12.0); cap(M, arcP(TX, 0, 2.5, 22.5, 337.5, 7), 15.95, false)
  lathe(M, TX, 0, hi ? [[0.62, 13.2], [0.52, 13.4], [0.36, 13.75], [0.3, 14.1], [0.1, 14.25], [0.05, 15.95]] : [[0.6, 13.2], [0.32, 14.1], [0.05, 14.4]], hi ? 8 : 5, { top: false, bottom: true })
  if (hi) for (const g of [-1, 1]) { limb(M, [TX - 2.4, g * 0.7, 14.3], [TX + 2.4, g * 0.7, 14.3], 0.09, 0.09, 4); limb(M, [TX - 2.4, g * 0.5, 12.2], [TX + 2.4, -g * 0.5, 14.2], 0.08, 0.08, 4) }
  oct(M, T, [[3.02, 16.0], [2.92, 16.35], [2.6, 17.0], [2.3, 17.9], [2.12, 18.85]])
  tier(T, 2.86, 16.42, true, { front: S, field: M, d: 0.14, n: 5 }); tier(T, 2.42, 17.88, false, { field: S, d: 0.14, n: 5 })
  { const a0 = 2.1, z0 = 18.6, a1 = 0.62, z1 = 25.2, at = (z: number) => a0 + ((a1 - a0) * (z - z0)) / (z1 - z0), k = 1.0824
    oct(R, T, [[a0, z0], [a1, z1]]) // the slate tent, in the roofs' colour: slate in the windows' material would glow
    for (let i = 0; i < 8; i++) {
      const a = rad(22.5 + 45 * i), t: XY = [-Math.sin(a), Math.cos(a)], o: XY = [Math.cos(a), Math.sin(a)], q = (z: number, e: number, u: number): V3 => [TX + o[0] * (at(z) * k + u) + t[0] * e, o[1] * (at(z) * k + u) + t[1] * e, z], w = hi ? 0.12 : 0.15
      for (const g of [-1, 1]) poly(R, [q(z0, g * w, -0.03), q(z0, g * 0.05, 0.09), q(z1, g * 0.04, 0.09), q(z1, g * w * 0.8, -0.03)], [t[0] * g + o[0], t[1] * g + o[1], 0.1])
      poly(R, [q(z0, -0.05, 0.09), q(z0, 0.05, 0.09), q(z1, 0.04, 0.09), q(z1, -0.04, 0.09)], [o[0], o[1], 0.2])
      const F = side(T, at(22.2), i), n = hi ? 10 : 6
      if (hi) { extrude(R, F, ogee(0, 22.2, 0.44, 4).concat(discShape(0, 22.2, 0.44, 10).filter(([, z]: XY) => z < 22.15).sort((u: XY, v: XY) => u[0] - v[0])), -0.35, 0.2, { back: false }); fpoly(M, F, discShape(0, 22.22, 0.24, n), 0.26); ringF(R, F, discShape(0, 22.22, 0.24, n), discShape(0, 22.22, 0.34, n), 0.32, 0.2) } else { extrude(R, F, discShape(0, 22.25, 0.45, n), -0.3, 0.16, { back: false }); fpoly(W, F, discShape(0, 22.25, 0.24, n), 0.22) }
      if (hi) { const E = side(T, at(24.9), i), h = at(24.9) * 0.41; poly(R, [E.P(-h, 25.25, 0.06), E.P(h, 25.25, 0.06), E.P(0, 24.55, 0.16)], E.N) }
    }
    oct(R, T, hi ? [[0.6, 25.05], [0.74, 25.15], [0.74, 25.3], [0.66, 25.4], [0.66, 25.85], [0.92, 26.0], [0.92, 26.3], [0.72, 26.4]] : [[0.6, 25.0], [0.7, 25.8], [0.92, 26.1], [0.8, 26.9], [0.5, 27.0]])
    if (hi) { tier(T, 0.88, 26.3, false, { front: R, field: M, d: 0.05, n: 3 }); oct(R, T, [[0.76, 26.25], [0.66, 26.7], [0.52, 27.05]]) }
    lathe(R, TX, 0, hi ? [[0.52, 26.8], [0.5, 27.2], [0.62, 27.45], [0.62, 27.55], [0.8, 27.8], [0.8, 27.88], [0.98, 28.05]] : [[0.52, 26.8], [0.5, 27.2], [0.96, 28.0]], hi ? 12 : 8, { top: true })
    onion(TX, 0, 28.0, 1.24, 2.5, N, 1.3, 2.5) }
  for (const [i, p] of [S, M, B, N, R, W].entries()) for (let j = from[i] + 1; j < p.pos.length; j += 3) { const z = p.pos[j], k = LIFT.findIndex(([a]: XY) => a > z); if (k > 0) { const [a, u] = LIFT[k - 1], [b, v] = LIFT[k]; p.pos[j] = u + ((v - u) * (z - a)) / (b - a) } }
  // the chimney on the nave roof behind the tower
  { const F = face([-13.35, 1.7], [-12.65, 1.7]); fbox(M, F, 0, 0.7, 8.6, 11.0, -0.9, 0, 'b'); K.fbox(S, F, -0.08, 0.78, 11.0, 11.2, -0.98, 0.08) }

  // ---- the porch, its shrine and the outside stair
  { const X0 = -23.25, X1 = -20.6, Y = 3.2, F = face([X0, Y], [X0, -Y]), c = Y, gab: XY[] = [[0, G], [2 * c, G], [2 * c, 6.6], [c + 1.45, 8.9], [c - 1.45, 8.9], [0, 6.6]]
    const aw = 3.6, sp = 3.2, dep = 1.3
    fpoly(S, F, gab, 0, 1, [archShape(c, aw, 0, sp, hi ? 10 : 5)]); K.reveal(S, F, archShape(c, aw, 0, sp, hi ? 10 : 5), -dep, 0)
    fpoly(S, F, archShape(c, aw, 0, sp, hi ? 10 : 5), -dep)
    fpoly(M, F, archShape(c, 2.3, 0, 3.35, hi ? 8 : 4), -dep + 0.07)
    if (hi) {
      for (const [w, d] of [[3.1, -0.5], [2.65, -0.9]]) { const r0 = w / 2, r1 = r0 + 0.3, a = archShape(c, w, 0, sp, 10).slice(1), b = archShape(c, 2 * r1, 0, sp, 10).slice(1), lead = (q: XY[]): XY[] => [q[0], ...q.slice(1)]; const A = [...lead(a), [c - r0, 0] as XY], O = [...lead(b), [c - r1, 0] as XY]; for (let i = 0; i < A.length - 1; i++) { poly(S, [F.P(...A[i], d), F.P(...O[i], d), F.P(...O[i + 1], d), F.P(...A[i + 1], d)], F.N); const m: XY = [c - (A[i][0] + A[i + 1][0]) / 2, i === 0 || i === A.length - 2 ? 0 : sp - (A[i][1] + A[i + 1][1]) / 2]; poly(S, [F.P(...A[i], d), F.P(...A[i + 1], d), F.P(...A[i + 1], d - 0.42), F.P(...A[i], d - 0.42)], [F.t[0] * m[0], F.t[1] * m[0], m[1]]) } }
      // the door leaves: panels, middle post and the round icon
      fpoly(R, F, rectShape(c, 0.05, 0, 3.3), -dep + 0.13); for (const g of [-1, 1]) for (const [z0, z1] of [[0.3, 1.0], [1.3, 2.0], [2.2, 3.0]]) fbox(M, F, c + g * 0.58 - 0.36, c + g * 0.58 + 0.36, z0, z1, -dep + 0.05, -dep + 0.14, 'k')
      fpoly(N, F, discShape(c, 3.82, 0.36, 12), -dep + 0.13); fpoly(R, F, discShape(c, 3.82, 0.27, 10), -dep + 0.17); fpoly(M, F, [[c - 0.13, 3.66], [c + 0.13, 3.66], [c + 0.12, 3.95], [c, 4.03], [c - 0.12, 3.95]], -dep + 0.21)
      archRing(M, F, c, aw, sp, 0.42, 0.16, 10); archRing(S, F, c, aw + 0.84, sp, 0.14, 0.26, 10)
      for (const g of [-1, 1]) { const p = P2(F, c + g * 2.02, 0.14); lathe(M, ...p, [[0.26, 0], [0.26, 0.3], [0.17, 0.45], [0.17, 1.5], [0.21, 1.6], [0.16, 1.75], [0.16, 2.6], [0.28, 3.0], [0.28, sp]], 7, { top: true }); fbox(S, F, c + g * 2.78 - 0.34, c + g * 2.78 + 0.34, G + 0.8, 6.3, 0, 0.18, 'kb'); fbox(M, F, c + g * 2.78 - 0.4, c + g * 2.78 + 0.4, 3.5, 3.7, 0, 0.28, 'k'); fbox(M, F, c + g * 2.78 - 0.4, c + g * 2.78 + 0.4, 1.1, 1.3, 0, 0.28, 'k') }
      // blind arches rising to the middle, stepped frieze along the gable
      for (const [s, z] of [[-1.95, 5.6], [-1.15, 6.15], [-0.42, 6.75], [0.42, 6.75], [1.15, 6.15], [1.95, 5.6]]) archRing(S, F, c + s, 0.56, z, 0.13, 0.1, 5)
      for (let i = 0; i < 6; i++) for (const g of [-1, 1]) { const s = 1.35 + i * 0.3, z = 8.05 - i * 0.378; fbox(M, F, c + g * s - 0.15, c + g * s + 0.15, z - 0.42, z, 0, 0.12, 'k') }
      fbox(M, F, c - 1.2, c + 1.2, 7.85, 8.05, 0, 0.12, 'k'); dent(S, F, c - 1.4, c + 1.4, 8.3, 8.5, 0.24, 0.3)
      for (const g of [-1, 1]) for (let i = 1; i < 7; i++) { const s = 1.35 + i * 0.3, z = 8.14 - (s - 1.6) * 1.26; fbox(S, F, c + g * s - 0.08, c + g * s + 0.08, z - 0.16, z + 0.08, 0, 0.24, 'kt') }
    }
    // gable cornice and the roof behind it
    const cr: XY[] = [[c + 3.5, 6.35], [c + 1.55, 8.8], [c - 1.55, 8.8], [c - 3.5, 6.35]], lo = cr.map(([s, z]: XY): XY => [c + (s - c) * 0.96, z - 0.36])
    extrude(S, F, [...cr.map(([s, z]: XY): XY => [s, z + 0.12]), ...lo.reverse()], -0.3, 0.36, { back: false })
    if (!hi) archRing(M, F, c, aw, sp, 0.45, 0.12, 5)
    const e = X0 - 0.42, top = cr.map(([s, z]: XY): XY => [c - s, z + 0.2]), up = (k: number): V3 => (k === 1 ? [0, 0, 1] : [0, k ? 1 : -1, 1])
    for (let k = 0; k < 3; k++) { const a = top[k], b = top[k + 1]; poly(R, [[e, a[0], a[1]], [X1, a[0], a[1]], [X1, b[0], b[1]], [e, b[0], b[1]]], up(k)); poly(R, [[e, a[0], a[1] - 0.12], [X1, a[0], a[1] - 0.12], [X1, b[0], b[1] - 0.12], [e, b[0], b[1] - 0.12]], up(k).map((q: number) => -q) as V3); poly(R, [[e, a[0], a[1]], [e, b[0], b[1]], [e, b[0], b[1] - 0.12], [e, a[0], a[1] - 0.12]], [-1, 0, 0]) }
    for (const g of [-1, 1]) {
      const s = g < 0 ? face([X0, -Y], [-20.8, -Y]) : face([-20.8, Y], [X0, Y])
      fpoly(S, s, [[0, G], [s.L, G], [s.L, 6.9], [0, 6.9]]); K.run(S, g < 0 ? [[X0, -Y], [X1, -Y]] : [[X1, Y], [X0, Y]], [[0, 5.9], [0.32, 6.3], [0.32, 6.57], [0, 6.6]]); K.run(S, g < 0 ? [[X0, -Y], [X1, -Y]] : [[X1, Y], [X0, Y]], [[0.24, G], [0.24, -1.5], [0, -1.25]], { back: [[0, G]] }); poly(R, [[e, g * 3.5, 6.55], [X1, g * 3.5, 6.55], [X1, g * 3.2, 6.6], [e, g * 3.2, 6.6]], [0, 0, -1])
      if (hi) { lesene(s, 0.4); lesene(s, s.L - 0.4); teeth(s, 0.7, s.L - 0.7, 5.3); dent(M, s, 0, s.L, 6.0, 6.2, 0.22); K.run(M, g < 0 ? [[X0, -Y], [X1, -Y]] : [[X1, Y], [X0, Y]], [[0, 2.02], [0.18, 2.1], [0.18, 2.2], [0, 2.28]]); stains(s, 0.7, 1.9, 2.5, 5, 1) }
    }
    // shrine with the painted icon, open to the street
    const D = face([X0 + 0.05, 1.32], [X0 + 0.05, -1.32]), m = 1.32
    fbox(S, D, -0.22, 2 * m + 0.22, 8.85, 9.35, -1.2, 0.22, 'b'); K.fbox(S, D, -0.12, 2 * m + 0.12, 9.35, 10.95, -1.05, 0, 'b')
    if (!hi) K.fbox(S, D, -0.16, 2 * m + 0.16, 10.6, 10.95, -1.05, 0.24)
    kok(D, m, 10.9, 1.42, 1.15, { d: 0.16, n: 6, front: M, band: 0.34, sunk: 0.18, back: true })
    { const ic = archShape(m, 1.25, 9.5, 10.75, hi ? 8 : 4); fpoly(R, D, ic, hi ? 0.1 : 0.3)
      if (hi) { frame(S, D, ic, offsetLine(ic, 0.16, true), 0.2); K.reveal(S, D, ic, 0.08, 0.2); for (const g of [-1, 1]) { const p = P2(D, m + g * 1.02, 0.1); lathe(M, ...p, [[0.24, 9.35], [0.15, 9.6], [0.2, 10.1], [0.15, 10.5], [0.27, 10.9]], 6, { top: true }) } 
        fpoly(B, D, [[m - 0.48, 9.56], [m + 0.42, 9.56], [m + 0.36, 9.95], [m + 0.12, 10.35], [m + 0.08, 10.75], [m - 0.12, 10.9], [m - 0.3, 10.7], [m - 0.34, 10.3]], 0.15); fpoly(N, D, discShape(m - 0.1, 10.68, 0.17, 8), 0.19); fpoly(S, D, discShape(m + 0.18, 10.25, 0.17, 7), 0.19) } else fpoly(B, D, [[m - 0.45, 9.55], [m + 0.4, 9.55], [m + 0.05, 10.8], [m - 0.3, 10.7]], 0.37) }
    { const Z = 12.68, d0 = -0.55, d1 = -0.35; K.fbox(N, D, m - 0.11, m + 0.11, Z, Z + 1.35, d0, d1); K.fbox(N, D, m - 0.46, m + 0.46, Z + 0.68, Z + 0.9, d0 - 0.02, d1 + 0.02); if (hi) K.fbox(N, D, m - 0.2, m + 0.2, Z - 0.12, Z + 0.12, d0 - 0.08, d1 + 0.08) }
    // stair between cheek walls, the lower steps spreading out round them
    const n = hi ? 14 : 7, run1 = 4.62 / 14, x = (k: number) => X0 - 0.02 - ((k * 4.62) / n) - (k ? run1 : 0) * 0, rise = 1.94 / n, wide = (k: number) => { const u = (k + 1) / n; return u > 0.7 ? 3.35 + (u - 0.7) * 2.6 : 2.2 }
    for (let k = 0; k < n; k++) {
      const z = -k * rise, w = wide(k), xa = x(k), xb = x(k + 1), prev = k ? wide(k - 1) : 0, cut = w > 2.5 ? 0.5 : 0, pl: XY[] = cut ? [[xb, -w + cut], [xb, w - cut], [xb + cut, w], [xb + 1.7, w], [xb + 1.7, -w], [xb + cut, -w]] : [[xb, -w], [xb, w], [xa + 0.06, w], [xa + 0.06, -w]]
      void prev
      cap(S, pl, z); const r = pl.slice(cut ? 5 : 0).concat(pl.slice(0, cut ? 6 : 2)); const bot = Math.max(G, z - rise - 0.05); for (let i = 0; i < r.length - 1; i++) { const a = r[i], b = r[i + 1]; const N0: V3 = [-(b[1] - a[1]) , b[0] - a[0], 0]; const mx = (a[0] + b[0]) / 2 - pl.reduce((t: number, q: XY) => t + q[0] / pl.length, 0), my = (a[1] + b[1]) / 2; const sg = N0[0] * mx + N0[1] * my < 0 ? -1 : 1; poly(M, [[a[0], a[1], z], [b[0], b[1], z], [b[0], b[1], k === n - 1 ? G : bot], [a[0], a[1], k === n - 1 ? G : bot]], [N0[0] * sg, N0[1] * sg, 0]) }
    }
    for (const g of [-1, 1]) {
      const y0 = g * 2.2, y1 = g * 3.15, xf = -26.07, Fs = g < 0 ? face([xf, -3.15], [X0 + 0.02, -3.15]) : face([X0 + 0.02, 3.15], [xf, 3.15]), Fl = face([xf, Math.max(y0, y1)], [xf, Math.min(y0, y1)]), l = Fs.L
      fpoly(S, Fs, [[0, G], [l, G], [l, 0.2], [0, 0.2]]); fpoly(S, Fl, [[0, G], [0.95, G], [0.95, 0.2], [0, 0.2]]); fpoly(S, Fs, [[0, G], [l, G], [l, 0.2], [0, 0.2]], -0.95, -1); cap(S, [[xf, y0], [X0, y0], [X0, y1], [xf, y1]], 0.2)
      const px = -25.65, py = g * 2.68, L = face([px - 0.6, py + 0.6], [px - 0.6, py - 0.6]); fbox(M, L, 0, 1.2, 0.15, 0.38, -1.2, 0)
      if (hi) { fbox(S, L, 0.08, 1.12, G, -0.9, -1.12, 0.12, 'bk')
        lathe(R, px, py, [[0.3, 0.38], [0.3, 0.5], [0.14, 0.75], [0.17, 0.95], [0.08, 1.15], [0.07, 2.45], [0.13, 2.55], [0.06, 2.7], [0.1, 2.8]], 8, { top: true })
        lathe(W, px, py, [[0.13, 2.8], [0.27, 3.3], [0.3, 3.32]], 6, { top: true }); lathe(R, px, py, [[0.33, 3.31], [0.33, 3.36], [0.1, 3.62], [0.05, 3.8]], 6, { top: true, bottom: true })
        for (let i = 0; i < 6; i++) { const a = rad(30 + 60 * i); limb(R, [px + 0.14 * Math.cos(a), py + 0.14 * Math.sin(a), 2.78], [px + 0.29 * Math.cos(a), py + 0.29 * Math.sin(a), 3.33], 0.022, 0.022, 3) }
        const h = (xx: number) => Math.min(0, ((xx - X0) * 1.94) / 4.62), pts = [X0 - 0.3, -24.6, -25.9, -27.1]; for (let i = 0; i < 4; i++) { rod(R, [pts[i], g * 2.05, h(pts[i]) - 0.25], [pts[i], g * 2.05, h(pts[i]) + 0.95], 0.04); if (i) rod(R, [pts[i - 1], g * 2.05, h(pts[i - 1]) + 0.92], [pts[i], g * 2.05, h(pts[i]) + 0.92], 0.035) }
      } else { lathe(R, px, py, [[0.2, 0.35], [0.09, 1.0], [0.09, 2.7]], 4, { top: false }); lathe(W, px, py, [[0.13, 2.7], [0.3, 3.3], [0, 3.75]], 4, { bottom: true }) }
    }
  }

  // ---- shapes used above
  /** A flat arched band with its outer rim. */
  function archRing(p: Part, F: Face, s: number, w: number, z: number, b: number, d: number, n = 4) { const r = w / 2, at = (q: number, i: number, e: number) => F.P(s + q * Math.cos((Math.PI * i) / n), z + q * Math.sin((Math.PI * i) / n), e); for (let i = 0; i < n; i++) { const a = (Math.PI * (i + 0.5)) / n, c = Math.cos(a), k = Math.sin(a); poly(p, [at(r, i, d), at(r + b, i, d), at(r + b, i + 1, d), at(r, i + 1, d)], F.N); poly(p, [at(r + b, i, 0), at(r + b, i, d), at(r + b, i + 1, d), at(r + b, i + 1, 0)], [F.t[0] * c, F.t[1] * c, k]); poly(p, [at(r, i, 0), at(r, i, d), at(r, i + 1, d), at(r, i + 1, 0)], [-F.t[0] * c, -F.t[1] * c, -k]) } for (const g of [-1, 1]) poly(p, [F.P(s + g * r, z, 0), F.P(s + g * (r + b), z, 0), F.P(s + g * (r + b), z, d), F.P(s + g * r, z, d)], [0, 0, -1]) }
  /** An open band between two ogees, closed below. */
  function frame2(p: Part, F: Face, a: XY[], b: XY[], d: number) { const n = a.length; for (let i = 0; i < n - 1; i++) { const m: XY = [b[i + 1][1] - b[i][1], -(b[i + 1][0] - b[i][0])]; poly(p, [F.P(...a[i], d), F.P(...b[i], d), F.P(...b[i + 1], d), F.P(...a[i + 1], d)], F.N); poly(R, [F.P(...b[i], 0), F.P(...b[i], d), F.P(...b[i + 1], d), F.P(...b[i + 1], 0)], [F.t[0] * m[0], F.t[1] * m[0], m[1]]); poly(p, [F.P(...a[i], 0), F.P(...a[i], d), F.P(...a[i + 1], d), F.P(...a[i + 1], 0)], [-F.t[0] * m[0], -F.t[1] * m[0], -m[1]]) } for (const e of [0, n - 1]) poly(p, [F.P(...a[e], 0), F.P(...b[e], 0), F.P(...b[e], d), F.P(...a[e], d)], [0, 0, -1]) }
  function ringF(p: Part, F: Face, a: XY[], b: XY[], d: number, d0: number) { const n = a.length; for (let i = 0; i < n; i++) { const j = (i + 1) % n; poly(p, [F.P(...a[i], d), F.P(...b[i], d), F.P(...b[j], d), F.P(...a[j], d)], F.N); const m: XY = [b[j][1] - b[i][1], -(b[j][0] - b[i][0])]; poly(p, [F.P(...b[i], d0), F.P(...b[i], d), F.P(...b[j], d), F.P(...b[j], d0)], [F.t[0] * m[0], F.t[1] * m[0], m[1]]); poly(p, [F.P(...a[i], d0), F.P(...a[i], d), F.P(...a[j], d), F.P(...a[j], d0)], [-F.t[0] * m[0], -F.t[1] * m[0], -m[1]]) } }
  /** The middle gable of a cube side: two stepped archivolts on the wall's own face, its back covered in metal. */
  function bigKok(F: Face, s: number, z: number, r: number, tip: number, dep: number) {
    const n = hi ? 6 : 2, a = ogee(s, z, r, n, tip), b = ogee(s, z, r * 0.86, n, tip * 0.98), c = ogee(s, z, r * 0.72, n, 1.1)
    if (hi) { frame2(M, F, b, a, 0.42); frame2(S, F, c, b.map(([x, y]: XY): XY => [x, y]), 0.24) } else frame2(M, F, c, a, 0.3)
    const nn = a.map(([x, y]: XY): V3 => { const l = Math.hypot(x - s, y - z) || 1; return [(F.t[0] * (x - s)) / l, (F.t[1] * (x - s)) / l, (y - z) / l] })
    strip(R, a.map(([x, y]: XY) => F.P(x, y, 0)), a.map(([x, y]: XY) => F.P(x, y, -dep)), nn, nn)
  }

  for (const p of [S, M, B, N, R, W]) for (let i = 0; i < p.pos.length; i += 3) { p.pos[i] += AX; p.pos[i + 1] += AZ }
  return { S, M, B, N, R, W }
}

if (import.meta.main) {
  for (const detail of [false, true]) {
    const m = build(detail)
    writeModel(`models/dresden-russische-kirche${detail ? '.detail' : ''}.glb`, 'dresden-russische-kirche', [
      { part: m.S, material: finish('sandstone', 0xcdc0a4) },
      { part: m.M, material: finish('sandstone-weathered', 0x8b7c62) },
      { part: m.B, material: finish('dome-blue', 0x4480b6) },
      { part: m.N, material: finish('gold', 0xf2bc48, 0.25, 1) },
      { part: m.R, material: finish('metal-roof', 0x878f95) },
      { part: m.W, material: { ...PALETTE.window, color: 0x5a626b } },
    ])
  }
}
