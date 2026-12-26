/**
 * Dutch village (Holländisches Dorf), Heide Park Resort, Soltau: a row of
 * stepped and bell gabled show fronts on one flat-roofed shop building, a
 * line of white gables round the east corner, the store hall behind, and the
 * smock windmill joined to the row by a low flat-roofed link.
 *
 * The mill is shown as it stood in May 2026: stone base, gallery, thatched
 * body, cap, fantail and the hub on its windshaft, WITHOUT SAILS. They are
 * there in the aerial of 2024-09-06 and gone in that of 2026-05-02. `sails()`
 * keeps their shape, about the hub `HUB`, for use as an own node once they
 * are back; nothing calls it and it is not in the GLBs.
 *
 * Frame: metres, x along the row (about east), y to its back, z up, turned by
 * the bearing (11). Heights `h` are above the square before the row, which
 * stands G above y=0; the walls run down to y=0. The Pirates Photo hut, the
 * dockside crane, lamps, planting and paving are left out.
 *
 * Sources
 * - Plan: OpenStreetMap way/999057476, ODbL, with roofs and wall tops from
 *   the aerials DOP20 of 2026-05-02 and 2024-09-06, LGLN, CC BY 4.0,
 *   https://ni-lgln-opengeodata.hub.arcgis.com
 * - Heights: DOM1 minus DGM1, LGLN 2017, CC BY 4.0, same address.
 * - Fronts: "Heide Park Resort , Soltau. - panoramio (2).jpg", "(83)" (the
 *   mill), "(84)" and "(49)" (from the air), Sami The Jaguar, CC BY 3.0,
 *   26 and 27 June 2011, Wikimedia Commons,
 *   https://commons.wikimedia.org/wiki/File:Heide_Park_Resort_,_Soltau._-_panoramio_(2).jpg
 *
 * Measured: outline, ridges, gable tops, flat and hall roofs, gallery, cap,
 * hub and fantail positions.
 * Photographed: the red stepped gable and the cream bell gable (Kleiner
 * Smutje), the links beside them, the red gable of 1993 with its yellow brick
 * flank, and the mill from the south and east. In part: the yellow brick gable
 * with tiled pinnacles (right half), the red and white gable at the west end
 * (its top and a side strip), the first two white gables on the east side
 * (seen edge on).
 * Invented: the whole white front behind the mill (only its height, bell
 * outline, white coping and grey roof are measured), with its red shutters;
 * the ground floors of the west end; windows, doors and shutters on the east
 * side and the fronts of its two northern gables; the hall's walls, which
 * follow the brick halls next door; all back walls.
 *
 * Doubts: every photo is from 2011, and the aerials confirm roofs and wall
 * tops only. The bell gable's roof was black in 2011 and looks browner in
 * 2026. The date is read as 1993, the last figure could be an 8.
 */
import { Part, cross, sub, writeGlb, type V3 } from './mesh'
import { PALETTE, finish } from './palette'

const dot = (a: V3, b: V3) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2]

const M = {
  brick: finish('brick-red', 0x9c5241),
  tile: finish('tile-orange', 0xb15d45),
  white: finish('plaster-white', 0xf0ebe0),
  ochre: finish('plaster-ochre', 0xd3b684), // cream plaster, yellow brick, field stone, brackets
  slate: finish('thatch-dark', 0x595653), // thatch, shingles, slate, dark boards, flat roofs
  window: PALETTE.window,
}
type K = keyof typeof M
const G = 2.35
type P2 = [number, number]
/** A plan frame: origin, `u` to the right as seen from outside, `v` outward. */
type F = { o: P2; u: P2; v: P2 }
type Win = { arch?: number; cols?: number; rows?: number; d?: number; fr?: K; gl?: K; deep?: number; e?: number }

// The mill: plan centre, direction of the hub, hub centre.
const MC: P2 = [-2.6, -17.35], AX = (-76 * Math.PI) / 180, PH = (-6.5 * Math.PI) / 180
export const HUB: V3 = [MC[0] + 4.75 * Math.cos(AX), MC[1] + 4.75 * Math.sin(AX), 14.3 + G]

/** The four lattice sails about the hub centre, turned by `turn`. Not shipped: see the header. */
export function sails(turn = 0.2): Part {
  const p = new Part(), a: V3 = [Math.cos(AX), Math.sin(AX), 0], b: V3 = [-a[1], a[0], 0]
  for (let k = 0; k < 4; k++) {
    const t = turn + (k * Math.PI) / 2, r: V3 = [b[0] * Math.cos(t), b[1] * Math.cos(t), Math.sin(t)], w: V3 = [-b[0] * Math.sin(t), -b[1] * Math.sin(t), Math.cos(t)]
    const slat = (l0: number, l1: number, w0: number, w1: number) => {
      const c = (l: number, q: number, d: number): V3 => [0, 1, 2].map((i) => r[i] * l + w[i] * q + a[i] * d) as V3
      p.quad(c(l0, w0, 0.04), c(l1, w0, 0.04), c(l1, w1, 0.04), c(l0, w1, 0.04)); p.quad(c(l0, w1, -0.04), c(l1, w1, -0.04), c(l1, w0, -0.04), c(l0, w0, -0.04))
    }
    for (const q of [0, 0.5, 1.0, 1.5]) slat(1.0, 7.6, q - 0.05, q + 0.05)
    for (let l = 1.0; l <= 7.61; l += 0.44) slat(l - 0.03, l + 0.03, 0, 1.5)
  }
  return p
}

const FONT: Record<string, P2[][]> = { // strokes on a unit cell
  K: [[[0.1, 0], [0.1, 1]], [[0.75, 1], [0.12, 0.45]], [[0.3, 0.6], [0.8, 0]]], l: [[[0.4, 0], [0.4, 1]]],
  e: [[[0.12, 0.36], [0.75, 0.36], [0.68, 0.62], [0.4, 0.7], [0.12, 0.5], [0.14, 0.16], [0.4, 0], [0.75, 0.12]]], i: [[[0.4, 0], [0.4, 0.66]], [[0.4, 0.82], [0.4, 0.98]]],
  n: [[[0.15, 0], [0.15, 0.68]], [[0.15, 0.55], [0.45, 0.7], [0.7, 0.55], [0.7, 0]]], r: [[[0.2, 0], [0.2, 0.68]], [[0.2, 0.5], [0.4, 0.68], [0.7, 0.66]]],
  S: [[[0.75, 0.85], [0.45, 1], [0.15, 0.82], [0.2, 0.58], [0.65, 0.45], [0.75, 0.2], [0.45, 0], [0.1, 0.14]]],
  m: [[[0.05, 0], [0.05, 0.68]], [[0.05, 0.55], [0.25, 0.7], [0.45, 0.55], [0.45, 0]], [[0.45, 0.55], [0.65, 0.7], [0.85, 0.55], [0.85, 0]]],
  u: [[[0.12, 0.68], [0.12, 0.15], [0.4, 0], [0.7, 0.15]], [[0.7, 0.68], [0.7, 0]]], t: [[[0.4, 0.95], [0.4, 0.1], [0.65, 0]], [[0.15, 0.66], [0.7, 0.66]]],
  j: [[[0.5, 0.66], [0.5, -0.15], [0.2, -0.28]], [[0.5, 0.82], [0.5, 0.98]]],
  1: [[[0.2, 0.78], [0.45, 1], [0.45, 0]]], 9: [[[0.7, 0.6], [0.4, 0.45], [0.12, 0.65], [0.2, 0.92], [0.45, 1], [0.7, 0.88], [0.7, 0.5], [0.5, 0]]],
  3: [[[0.12, 0.9], [0.45, 1], [0.7, 0.8], [0.4, 0.55], [0.72, 0.3], [0.45, 0], [0.1, 0.12]]],
}

function build(detail: boolean) {
  const S = Object.fromEntries(Object.keys(M).map((k) => [k, new Part()])) as Record<K, Part>
  const z = (h: number) => h <= -G ? 0 : h + G
  const P = (f: F, s: number, d: number, h: number): V3 => [f.o[0] + f.u[0] * s + f.v[0] * d, f.o[1] + f.u[1] * s + f.v[1] * d, z(h)]
  const dir = (f: F, s: number, d: number, h: number): V3 => [f.u[0] * s + f.v[0] * d, f.u[1] * s + f.v[1] * d, h]
  const poly = (k: K, pts: V3[], out: V3) => S[k].cap(pts, dot(cross(sub(pts[1], pts[0]), sub(pts[2], pts[0])), out) >= 0)
  const frame = (x: number, y: number, vx: number, vy: number): F => { const l = Math.hypot(vx, vy), v: P2 = [vx / l, vy / l]; return { o: [x, y], u: [-v[1], v[0]], v } }
  /** A frame at s, d of another, turned by quarter turns: 1 looks along +u, -1 along -u, 2 back. */
  const turn = (f: F, s: number, d: number, q: 1 | -1 | 2): F => {
    const o: P2 = [f.o[0] + f.u[0] * s + f.v[0] * d, f.o[1] + f.u[1] * s + f.v[1] * d], m = (a: P2, k: number): P2 => [a[0] * k, a[1] * k]
    return q === 2 ? { o, u: m(f.u, -1), v: m(f.v, -1) } : { o, u: m(f.v, -q), v: m(f.u, q) }
  }
  const box = (k: K, f: F, s0: number, s1: number, d0: number, d1: number, h0: number, h1: number, faces = 'abfktu') => {
    const c = (s: number, d: number, h: number) => P(f, s, d, h)
    if (faces.includes('f')) poly(k, [c(s0, d1, h0), c(s1, d1, h0), c(s1, d1, h1), c(s0, d1, h1)], dir(f, 0, 1, 0))
    if (faces.includes('k')) poly(k, [c(s0, d0, h0), c(s1, d0, h0), c(s1, d0, h1), c(s0, d0, h1)], dir(f, 0, -1, 0))
    if (faces.includes('a')) poly(k, [c(s0, d0, h0), c(s0, d1, h0), c(s0, d1, h1), c(s0, d0, h1)], dir(f, -1, 0, 0))
    if (faces.includes('b')) poly(k, [c(s1, d0, h0), c(s1, d1, h0), c(s1, d1, h1), c(s1, d0, h1)], dir(f, 1, 0, 0))
    if (faces.includes('t')) poly(k, [c(s0, d0, h1), c(s1, d0, h1), c(s1, d1, h1), c(s0, d1, h1)], [0, 0, 1])
    if (faces.includes('u') && h0 > -G) poly(k, [c(s0, d0, h0), c(s1, d0, h0), c(s1, d1, h0), c(s0, d1, h0)], [0, 0, -1])
  }
  /** A raised panel with closed edges. */
  const panel = (k: K, f: F, s0: number, s1: number, h0: number, h1: number, d = 0.05, d0 = 0) => box(k, f, s0, s1, d0, d, h0, h1, detail ? 'abftu' : 'f')
  /** A band along a line in the wall plane, between offsets `a` and `b` to the left of travel. */
  const ribbon = (k: K, f: F, pts: P2[], a: number, b: number, d0: number, d1: number, faces = 'fabe') => {
    const n = pts.length, nr = (p: P2, q: P2): P2 => { const l = Math.hypot(q[0] - p[0], q[1] - p[1]); return [-(q[1] - p[1]) / l, (q[0] - p[0]) / l] }
    const N = pts.map((p, i): P2 => { const u = nr(pts[Math.max(0, i - 1)], pts[Math.max(1, i)]), v = nr(pts[Math.min(n - 2, i)], pts[Math.min(n - 1, i + 1)]), q = 1 + u[0] * v[0] + u[1] * v[1]; return [(u[0] + v[0]) / Math.max(q, 0.6), (u[1] + v[1]) / Math.max(q, 0.6)] })
    const at = (i: number, w: number, d: number) => P(f, pts[i][0] + N[i][0] * w, d, pts[i][1] + N[i][1] * w)
    for (let i = 0; i + 1 < n; i++) {
      const m = nr(pts[i], pts[i + 1])
      if (faces.includes('f')) poly(k, [at(i, a, d1), at(i + 1, a, d1), at(i + 1, b, d1), at(i, b, d1)], dir(f, 0, 1, 0))
      if (faces.includes('k')) poly(k, [at(i, a, d0), at(i + 1, a, d0), at(i + 1, b, d0), at(i, b, d0)], dir(f, 0, -1, 0))
      for (const [w, q, c] of [[a, -1, 'a'], [b, 1, 'b']] as [number, number, string][]) if (faces.includes(c)) poly(k, [at(i, w, d0), at(i + 1, w, d0), at(i + 1, w, d1), at(i, w, d1)], dir(f, m[0] * q, 0, m[1] * q))
    }
    if (faces.includes('e')) for (const [i, j, q] of [[0, 1, -1], [n - 1, n - 2, 1]] as [number, number, number][]) { const m = nr(pts[Math.min(i, j)], pts[Math.max(i, j)]); poly(k, [at(i, a, d0), at(i, b, d0), at(i, b, d1), at(i, a, d1)], dir(f, m[1] * q, 0, -m[0] * q)) }
  }
  const text = (k: K, f: F, t: string, s: number, h: number, w: number, size: number, d: number, th = 0.022) => [...t].forEach((c, i) => FONT[c]?.forEach((l) => ribbon(k, f, l.map(([x, y]): P2 => [s + (i + x - t.length / 2) * w, h + y * size]), -th, th, d, d + 0.035, 'f')))

  /** A window or door: a raised frame with closed sides, the glass set back in it, glazing bars. */
  const win = (f: F, s: number, h0: number, h1: number, hw: number, { arch = 0, cols = 4, rows = 3, d = 0, fr = 'white', gl = 'window', deep = 0, e = 0.09 }: Win = {}) => {
    const n = detail ? 8 : 3
    const line = (x: number): P2[] => {
      const o: P2[] = [[s - hw - x, h0 - x], [s + hw + x, h0 - x]]
      if (!arch) return [...o, [s + hw + x, h1 + x], [s - hw - x, h1 + x]]
      for (let i = 0; i <= n; i++) { const t = (Math.PI * i) / n; o.push([s + (hw + x) * Math.cos(t), h1 - arch + (arch + x) * Math.sin(t)]) }
      return o
    }
    const O = line(e), I = line(0), g = d + (detail ? 0.03 : 0.058), o = d + (detail ? 0.09 : 0.028), at = (p: P2, x: number) => P(f, p[0], x, p[1])
    poly(gl, I.map((p) => at(p, g)), dir(f, 0, 1, 0))
    if (!detail) { poly(fr, O.map((p) => at(p, o)), dir(f, 0, 1, 0)); if (deep) O.forEach((p, i) => { const q = O[(i + 1) % O.length]; poly(fr, [at(p, d - deep), at(q, d - deep), at(q, o), at(p, o)], dir(f, q[1] - p[1], 0, p[0] - q[0])) }); return }
    O.forEach((p, i) => {
      const j = (i + 1) % O.length, q = O[j], out: V3 = dir(f, q[1] - p[1], 0, p[0] - q[0])
      poly(fr, [at(p, o), at(q, o), at(I[j], o), at(I[i], o)], dir(f, 0, 1, 0))
      poly(fr, [at(p, d - deep), at(q, d - deep), at(q, o), at(p, o)], out)
      poly(fr, [at(I[i], g), at(I[j], g), at(I[j], o), at(I[i], o)], [-out[0], -out[1], -out[2]])
    })
    const top = (x: number) => arch ? h1 - arch + arch * Math.sqrt(Math.max(0, 1 - ((x - s) / hw) ** 2)) : h1
    for (let i = 1; i < cols; i++) { const x = s - hw + (2 * hw * i) / cols, w = i * 2 === cols ? 0.035 : 0.016; box(fr, f, x - w, x + w, g, g + 0.03 + w / 2, h0, top(x), 'abf') }
    for (let i = 1; i < rows; i++) { const y = h0 + ((h1 - h0) * i) / rows, w = y > h1 - arch ? hw * Math.sqrt(1 - ((y - h1 + arch) / arch) ** 2) : hw; box(fr, f, s - w, s + w, g, g + 0.03, y - 0.015, y + 0.015, 'ftu') }
  }
  const shutters = (k: K, f: F, s: number, h0: number, h1: number, hw: number, w = 0.34) => { for (const q of [-1, 1]) { const c = s + q * (hw + 0.13 + w / 2); panel(k, f, c - w / 2, c + w / 2, h0, h1, 0.06); if (detail) for (let h = h0 + 0.12; h < h1 - 0.1; h += 0.16) box(k, f, c - w / 2 + 0.05, c + w / 2 - 0.05, 0.06, 0.08, h, h + 0.07, 'ftu') } }

  /** A tile roll along a ridge. */
  const roll = (k: K, a: V3, b: V3, r = 0.1) => {
    const l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, n: P2 = [-(b[1] - a[1]) / l * r, (b[0] - a[0]) / l * r], up = (p: V3, q: number, h: number): V3 => [p[0] + n[0] * q, p[1] + n[1] * q, p[2] + h]
    for (const q of [-1, 1]) poly(k, [up(a, q, -0.09), up(b, q, -0.09), up(b, 0, r * 0.8), up(a, 0, r * 0.8)], [n[0] * q, n[1] * q, r])
  }
  /** A body with a gable roof whose ridge runs back from the front of `f`; `d1` is where the roof starts, `end` marks open gable ends (f front, k back). */
  const house = (f: F, hw: number, eave: number, ridge: number, d1: number, depth: number, wall: K, roof: K, { end = '', over = 0.25, gab = 0.25, base = -G, trim = 'slate', cap = roof }: { end?: string; over?: number; gab?: number; base?: number; trim?: K; cap?: K } = {}) => {
    const T = 0.16, k = (ridge - eave) / hw, E = eave - over * k, W = hw + over, a = d1 + (end.includes('f') ? gab : 0), b = -depth - (end.includes('k') ? gab : 0)
    for (const q of [-1, 1]) {
      poly(roof, [P(f, q * W, a, E), P(f, 0, a, ridge), P(f, 0, b, ridge), P(f, q * W, b, E)], dir(f, q * k, 0, 1))
      poly(trim, [P(f, q * W, a, E), P(f, q * W, b, E), P(f, q * W, b, E - T), P(f, q * W, a, E - T)], dir(f, q, 0, 0))
      poly(trim, [P(f, q * W, a, E - T), P(f, q * W, b, E - T), P(f, q * hw, b, eave - T), P(f, q * hw, a, eave - T)], dir(f, -q * k, 0, -1))
      poly(wall, [P(f, q * hw, d1, base), P(f, q * hw, -depth, base), P(f, q * hw, -depth, eave - 0.08), P(f, q * hw, d1, eave - 0.08)], dir(f, q, 0, 0))
      for (const [c, x, y, v] of [['f', a, d1, 1], ['k', b, -depth, -1]] as [string, number, number, number][]) if (detail || end.includes(c)) {
        poly(trim, [P(f, q * W, x, E), P(f, 0, x, ridge), P(f, 0, x, ridge - T * 1.3), P(f, q * W, x, E - T)], dir(f, 0, v, 0))
        if (!end.includes(c)) continue
        poly(trim, [P(f, q * hw, x, eave - T), P(f, 0, x, ridge - T * 1.3), P(f, 0, y, ridge - T * 1.3), P(f, q * hw, y, eave - T)], dir(f, -q * k, 0, -1))
      }
    }
    for (const [c, y, v] of [['f', d1, 1], ['k', -depth, -1]] as [string, number, number][]) if (end.includes(c)) poly(wall, [P(f, -hw, y, base), P(f, hw, y, base), P(f, hw, y, eave - 0.08), P(f, 0, y, ridge - 0.08), P(f, -hw, y, eave - 0.08)], dir(f, 0, v, 0))
    if (!end.includes('f')) poly(wall, [P(f, -hw, d1 - 0.05, eave - 0.9), P(f, hw, d1 - 0.05, eave - 0.9), P(f, hw, d1 - 0.05, eave - 0.08), P(f, 0, d1 - 0.05, ridge - 0.08), P(f, -hw, d1 - 0.05, eave - 0.08)], dir(f, 0, 1, 0)) // behind a stepped front
    if (detail || cap !== roof) roll(cap, P(f, 0, a, ridge), P(f, 0, b, ridge), detail ? 0.12 : 0.16)
  }
  /** A gable wall from levels [height, half width], bottom to top; equal heights make a step. */
  const gable = (k: K, f: F, L: P2[], d0: number, d1: number, faces = 'abfk') => {
    for (let i = 0; i + 1 < L.length; i++) {
      const [h, w] = L[i], [H, W] = L[i + 1]
      if (H - h < 1e-6) { for (const q of [-1, 1]) if (w - W > 0.01) box(k, f, q > 0 ? W : -w, q > 0 ? w : -W, d0, d1, h - 1, h, 't'); continue }
      for (const [y, v, c] of [[d1, 1, 'f'], [d0, -1, 'k']] as [number, number, string][]) if (faces.includes(c)) poly(k, W < 0.01 ? [P(f, -w, y, h), P(f, w, y, h), P(f, 0, y, H)] : [P(f, -w, y, h), P(f, w, y, h), P(f, W, y, H), P(f, -W, y, H)], dir(f, 0, v, 0))
      for (const q of [-1, 1]) if (faces.includes(q < 0 ? 'a' : 'b')) poly(k, [P(f, q * w, d0, h), P(f, q * w, d1, h), P(f, q * W, d1, H), P(f, q * W, d0, H)], dir(f, q * (H - h), 0, w - W))
    }
    const [h, w] = L[L.length - 1]; if (w > 0.01) box(k, f, -w, w, d0, d1, h - 1, h, 't')
  }
  /** A stepped gable: steps [top, half width] from the lowest up, each with a coping. */
  const stepped = (k: K, f: F, base: number, steps: P2[], d0: number, cop: K, ch = 0.16, co = 0.09) => {
    const L: P2[] = [[base, steps[0][1]]]; steps.forEach(([h, w], i) => { L.push([h, w]); if (steps[i + 1]) L.push([h, steps[i + 1][1]]) })
    gable(k, f, L, d0, 0)
    if (detail || cop !== k) steps.forEach(([h, w], i) => { const n = steps[i + 1]; if (!n) box(cop, f, -w - co, w + co, d0 - co, co, h, h + ch); else for (const q of [-1, 1]) { const a = q * (w + co), b = q * (n[1] - (detail ? 0.12 : 0)); box(cop, f, Math.min(a, b), Math.max(a, b), d0 - co, co, h, h + ch, detail ? 'abfktu' : q < 0 ? 'aftu' : 'bftu') } })
  }
  const cornice = (k: K, f: F, hw: number, h0: number, h1: number, o: number, d0 = 0, s = 0) => {
    if (!detail) { box(k, f, s - hw - o, s + hw + o, d0 - (d0 ? o : 0), o, h0, h1, d0 ? 'abfkt' : 'abft'); return }
    const m = (h1 - h0) / 3; [[0, 0.35], [1, 0.65], [2, 1]].forEach(([i, r]) => box(k, f, s - hw - o * r, s + hw + o * r, d0 - (d0 ? o * r : 0), o * r, h0 + i * m, h0 + (i + 1) * m, 'abfktu'))
  }
  const ngon = (x: number, y: number, r: number, h: number, n: number, t0: number): V3[] => Array.from({ length: n }, (_, i) => { const t = t0 + (i / n) * 2 * Math.PI; return [x + r * Math.cos(t), y + r * Math.sin(t), z(h)] })
  const loft = (k: K, rings: V3[][]) => { for (let j = 0; j + 1 < rings.length; j++) { const a = rings[j], b = rings[j + 1], n = a.length; for (let i = 0; i < n; i++) S[k].quad(a[i], a[(i + 1) % n], b[(i + 1) % n], b[i]) } }
  /** A turned body with smooth sides. */
  const lathe = (k: K, x: number, y: number, prof: P2[], n: number, shape = (_: number) => 1) => {
    const at = (i: number, [r, h]: P2): V3 => { const t = (i / n) * 2 * Math.PI, q = r * shape(t); return [x + q * Math.cos(t), y + q * Math.sin(t), z(h)] }
    for (let j = 0; j + 1 < prof.length; j++) {
      const a = prof[j], b = prof[j + 1], l = Math.hypot(b[0] - a[0], b[1] - a[1]), N = (i: number): V3 => { const t = (i / n) * 2 * Math.PI; return [((b[1] - a[1]) / l) * Math.cos(t), ((b[1] - a[1]) / l) * Math.sin(t), (a[0] - b[0]) / l] }
      for (let i = 0; i < n; i++) {
        if (a[0] > 0) S[k].tri(at(i, a), at(i + 1, a), at(b[0] > 0 ? i + 1 : i, b), undefined, undefined, undefined, [N(i), N(i + 1), N(b[0] > 0 ? i + 1 : i)])
        if (b[0] > 0) S[k].tri(at(i, a), at(i + 1, b), at(i, b), undefined, undefined, undefined, [N(i), N(i + 1), N(i)])
      }
    }
  }
  /** A square bar between two points. */
  const bar = (k: K, a: V3, b: V3, w: number, ends = false) => {
    const d = sub(b, a), l = Math.hypot(...d), e = d.map((x) => x / l) as V3, r0 = Math.abs(e[2]) > 0.95 ? cross(e, [1, 0, 0]) : cross(e, [0, 0, 1]), m = Math.hypot(...r0), r = r0.map((x) => (x / m) * w) as V3, u = cross(r, e)
    const c = (p: V3, i: number, j: number): V3 => [p[0] + r[0] * i + u[0] * j, p[1] + r[1] * i + u[1] * j, p[2] + r[2] * i + u[2] * j], Q = [[1, 1], [-1, 1], [-1, -1], [1, -1]]
    Q.forEach(([i, j], n) => { const [g, h] = Q[(n + 1) % 4], o = c([0, 0, 0], i + g, j + h); poly(k, [c(a, i, j), c(b, i, j), c(b, g, h), c(a, g, h)], o) })
    if (ends) { poly(k, Q.map(([i, j]) => c(a, i, j)), sub(a, b)); poly(k, Q.map(([i, j]) => c(b, i, j)), sub(b, a)) }
  }
  const ball = (k: K, f: F, s: number, d: number, h: number, r: number) => { const p = P(f, s, d, h), n = detail ? 10 : 5, m = detail ? 6 : 2; lathe(k, p[0], p[1], Array.from({ length: m + 1 }, (_, i): P2 => [i === 0 || i === m ? 0 : r * Math.sin((Math.PI * i) / m), h - r * Math.cos((Math.PI * i) / m)]), n) }
  /** Wrought-iron wall anchor. */
  const anchor = (f: F, s: number, h: number, q = 0) => {
    if (!detail) return
    if (q) ribbon('slate', f, [[s + q * 0.16, h + 0.3], [s + q * 0.06, h + 0.38], [s - q * 0.06, h + 0.24], [s, h], [s + q * 0.06, h - 0.24], [s - q * 0.06, h - 0.38], [s - q * 0.16, h - 0.3]], -0.025, 0.025, 0, 0.06)
    else { box('slate', f, s - 0.025, s + 0.025, 0, 0.06, h - 0.35, h + 0.35, 'abftu'); box('slate', f, s - 0.14, s + 0.14, 0, 0.06, h + 0.08, h + 0.13, 'abftu'); box('slate', f, s - 0.1, s + 0.1, 0, 0.06, h - 0.27, h - 0.22, 'abftu') }
  }
  const spiral = (c: P2, r0: number, r1: number, t0: number, t1: number, n: number): P2[] => Array.from({ length: n + 1 }, (_, i) => { const u = i / n, t = t0 + (t1 - t0) * u, r = r0 + (r1 - r0) * u; return [c[0] + r * Math.cos(t), c[1] + r * Math.sin(t)] })
  const mirror = (l: P2[]): P2[] => l.map(([x, y]) => [-x, y])
  /** Every other level only in the low model. */
  const thin = (L: P2[]) => L.filter((_, i) => detail || i % 2 === 0 || i === L.length - 1)
  /** White coping along both curved sides of a bell gable, over levels [height, half width]. */
  const curves = (f: F, L: P2[], d0: number, w = 0.24) => { const r = L.map(([h, x]): P2 => [x, h]); ribbon('white', f, r, -0.03, w, d0 - 0.05, 0.09, detail ? 'fabke' : 'fa'); ribbon('white', f, mirror(r), -w, 0.03, d0 - 0.05, 0.09, detail ? 'fabke' : 'fb') }
  /** Volutes at the foot of a bell gable. */
  const scrolls = (f: F, x: number, h: number, r: number, d0: number, wall: K = 'ochre') => {
    for (const q of [-1, 1]) {
      const t = (l: P2[]) => l.map(([a, b]): P2 => [q * a, b]), n = detail ? 20 : 6
      if (detail) { gable(wall, { ...f, o: [f.o[0] + f.u[0] * q * x, f.o[1] + f.u[1] * q * x] }, spiral([0, 0], r, r, -Math.PI / 2, Math.PI / 2, 8).map(([a, b]): P2 => [h + b, a]), d0, 0.02); ribbon('white', f, t(spiral([x, h], r, r * 0.22, 0, -3.6 * Math.PI, n)), -r * 0.17, r * 0.17, d0 - 0.05, 0.1, 'fabke') }
      else gable('white', { ...f, o: [f.o[0] + f.u[0] * q * x, f.o[1] + f.u[1] * q * x] }, spiral([0, 0], r * 1.1, r * 1.1, -Math.PI / 2, Math.PI / 2, 4).map(([a, b]): P2 => [h + b, a]), d0, 0.1)
    }
  }
  /** A shop window with stall riser and a sloping awning. */
  const shop = (f: F, s: number, hw: number, h0: number, h1: number, awn: K | null, cols = 6, a = 0.8) => {
    win(f, s, h0, h1, hw, { cols, rows: 2 })
    if (!awn) return
    const t = h1 + 0.62, b = h1 + 0.2, w = hw + 0.35, A = [P(f, s - w, 0, t), P(f, s + w, 0, t), P(f, s + w, a, b), P(f, s - w, a, b)], v = [P(f, s - w, a, b - 0.16), P(f, s + w, a, b - 0.16)]
    poly(awn, A, dir(f, 0, 0.4, 1)); poly(awn, [A[3], A[2], v[1], v[0]], dir(f, 0, 1, 0)); poly('slate', [P(f, s - w, 0, t - 0.05), P(f, s + w, 0, t - 0.05), v[1], v[0]], dir(f, 0, -0.4, -1))
    for (const q of [-1, 1]) poly(awn, [P(f, s + q * w, 0, t), P(f, s + q * w, a, b), P(f, s + q * w, a, b - 0.16), P(f, s + q * w, 0, t - 0.05)], dir(f, q, 0, 0))
  }
  /** A segmental brick arch, white with red wedges, over an opening. */
  const segment = (f: F, s: number, hw: number, h: number, rise: number) => {
    const n = detail ? 10 : 4, l: P2[] = Array.from({ length: n + 1 }, (_, i) => { const t = -1 + (2 * i) / n; return [s + t * hw, h + rise * (1 - t * t)] })
    ribbon('white', f, l, 0, 0.26, 0, 0.04, detail ? 'fabe' : 'f')
    poly('slate', [P(f, s - hw + 0.02, 0.03, h), P(f, s + hw - 0.02, 0.03, h), ...l.slice(1, -1).reverse().map(([x, y]) => P(f, x, 0.03, y))], dir(f, 0, 1, 0))
    if (detail) for (let i = 0; i < n; i++) for (const o of [0.25, 0.75]) { const t = -1 + (2 * (i + o)) / n, y = h + rise * (1 - t * t), x = s + t * hw; ribbon('brick', f, [[x - t * 0.01, y - 0.03], [x + t * 0.05, y + 0.295]], -0.04, 0.04, 0.02, 0.075, 'fabe') }
    panel('white', f, s - 0.08, s + 0.08, h + rise - 0.02, h + rise + 0.36, 0.12)
  }

  // ------------------------------------------------------ shops and hall ----
  const X0 = -26.6, X1 = 25.2, YF = -5.6, YB = 3.4, HX = -15.4, HY = 13.8, HM = 8.4
  const south = frame(0, YF, 0, -1), north = frame(0, YB, 0, 1), west = frame(X0, 0, -1, 0)
  poly('slate', [[X0, YF, z(6.15)], [X1, YF, z(6.15)], [X1, YB, z(5.5)], [X0, YB, z(5.5)]], [0, 0, 1])
  panel('brick', south, X0, X1, -G, 6.15, 0)
  box('brick', north, -HX, -X0, 0, 0, -G, 5.5, 'f'); box('white', north, -HX, -X0 + 0.06, -0.3, 0.06, 5.4, 5.7)
  poly('brick', [[X0, YF, 0], [X0, YB, 0], [X0, YB, z(5.5)], [X0, YF, z(6.15)]], [-1, 0, 0])
  { // West coping, falling with the roof from the shops to the back.
    const c = (s: number, d: number, up: number): V3 => { const p = P(west, s, d, 0); return [p[0], p[1], z(5.5 + (0.65 * (YB + s)) / (YB - YF) + up)] }, a = -YB - 0.06, b = -YF - 0.55
    for (const [d, q] of [[0.06, 1], [-0.25, -1]]) poly('white', [c(a, d, -0.1), c(b, d, -0.1), c(b, d, 0.2), c(a, d, 0.2)], dir(west, 0, q, 0))
    for (const [h, q] of [[0.2, 1], [-0.1, -1]]) poly('white', [c(a, -0.25, h), c(b, -0.25, h), c(b, 0.06, h), c(a, 0.06, h)], [0, 0, q])
    for (const [s, q] of [[a, -1], [b, 1]]) poly('white', [c(s, -0.25, -0.1), c(s, 0.06, -0.1), c(s, 0.06, 0.2), c(s, -0.25, 0.2)], dir(west, q, 0, 0))
  }
  for (const x of [17.5, 20.8, 24]) win(north, x, 1.6, 2.9, 0.55, { fr: 'white' })
  { // Store hall: brick panels between white posts, light sheet roof.
    const E = 5.45, R = 6.05, o = 0.25, hn = frame(0, HY, 0, 1), hw = frame(HX, 0, -1, 0), XE = 25.2
    for (const [y, q] of [[YB - o, -1], [HY + o, 1]] as P2[]) {
      poly('white', [[HX - o, y, z(E)], [XE, y, z(E)], [XE, HM, z(R)], [HX - o, HM, z(R)]], [0, q * 0.1, 1])
      poly('white', [[HX - o, y, z(E)], [XE, y, z(E)], [XE, y, z(E - 0.2)], [HX - o, y, z(E - 0.2)]], [0, q, 0])
    }
    poly('slate', [[HX, HY, z(E - 0.2)], [XE, HY, z(E - 0.2)], [XE, HY + o, z(E - 0.2)], [HX, HY + o, z(E - 0.2)]], [0, 0, -1])
    for (const y of [YB - o, HY + o]) poly('white', [[HX - o, y, z(E)], [HX - o, HM, z(R)], [HX - o, HM, z(R - 0.24)], [HX - o, y, z(E - 0.2)]], [-1, 0, 0])
    poly('slate', [[HX - o, YB - o, z(E - 0.2)], [HX - o, HM, z(R - 0.24)], [HX, HM, z(R - 0.24)], [HX, YB - o, z(E - 0.2)]], [0, 0, -1]); poly('slate', [[HX - o, HY + o, z(E - 0.2)], [HX - o, HM, z(R - 0.24)], [HX, HM, z(R - 0.24)], [HX, HY + o, z(E - 0.2)]], [0, 0, -1])
    panel('brick', hn, -XE, -HX, -G, E - 0.1, 0)
    poly('brick', [[HX, YB, 0], [HX, HY, 0], [HX, HY, z(E - 0.1)], [HX, HM, z(R - 0.1)], [HX, YB, z(E - 0.1)]], [-1, 0, 0])
    for (let i = 0; i <= 8; i++) { const x = -HX - 0.12 - i * ((XE - HX - 0.24) / 8); box('white', hn, x - 0.12, x + 0.12, 0, 0.08, -G, E - 0.2, detail ? 'abf' : 'f'); if (i < 8 && (detail || i % 2 === 0)) win(hn, x - 2.55, 2.2, 3.8, 0.75, { cols: 3, rows: 4 }) }
    for (const y of [3.52, 8.4, 13.68]) box('white', hw, -y - 0.12, -y + 0.12, 0, 0.08, -G, y === 8.4 ? 5.7 : E - 0.25, detail ? 'abf' : 'f')
    for (const y of [6, 10.9]) win(hw, -y, 2.2, 3.8, 0.75, { cols: 3, rows: 4 })
    // Air plant on the flat roof.
    for (const [x, y, a, h] of [[-8, 2.0, 1.0, 1.4], [-1.5, 1.7, 0.7, 1.4], [1.5, 1.2, 0.9, 0.9], [-1.4, -1.5, 0.7, 1.2], [10.3, -6.0, 0.4, 2.2], [18.6, -6.0, 0.35, 2.3]].slice(0, detail ? 6 : 2) as [number, number, number, number][]) box('white', frame(x, y, 0, -1), -a, a, -a * 0.7, a * 0.7, 5.4, 5.7 + h, 'abfkt')
  }
  /** A link between two houses: tiled roof, dark boarded wall with white battens. */
  const link = (x0: number, x1: number, y: number, bays: number[], battens = true) => {
    const f = frame(0, y, 0, -1), side = frame(x1, y + 1.25, 1, 0)
    house(side, 1.25, 6.5, 7.75, 0, x1 - x0, 'slate', 'tile', { over: 0.35, trim: 'white' })
    if (battens) for (let x = x0 + 0.12; x < x1; x += detail ? 0.22 : 0.6) box('white', f, x - 0.035, x + 0.035, 0, detail ? 0.05 : 0.03, 2.9, 6.3, detail ? 'abf' : 'f')
    for (const x of bays) { win(f, x, 4.05, 5.6, 0.52, { cols: 4, rows: 3, d: 0.06, deep: 0.06 }); win(f, x, 0.9, 2.3, 0.52, { cols: 4, rows: 3 }) }
    cornice('white', f, (x1 - x0) / 2, 2.72, 2.94, 0.09, 0, (x0 + x1) / 2)
  }
  link(-6.2, 1.2, -7.6, [], false); link(5.4, 9.4, -7.5, [7.95]); link(14.6, 18.2, -7.5, [15.95])

  // --------------------------------------------------- west gable (1) -------
  {
    const f = frame(-23.0, -12.2, 0, -1), W = 3.75, D = 0.4
    house(f, W - 0.1, 10.0, 14.2, -0.3, 7.2, 'brick', 'tile', { end: 'k' })
    for (const [q, t] of [[-1, 4.7], [1, 4.3]] as const) house(turn(f, q * 3.35, -t, q), 1.35, 11.9, 13.55, 0, 3.2, 'brick', 'tile', { end: 'f', base: 9.6, trim: 'white' }), win(turn(f, q * 3.35, -t, q), 0, 11.1, 12.1, 0.42, { cols: 2, rows: 2 })
    gable('ochre', f, [[-G, W], [5.1, W]], -D, 0); gable('brick', f, [[5.1, W], [10.4, W], [10.4, 2.3], [12.6, 2.3], [12.6, 1.25], [14.4, 1.25]], -D, 0)
    cornice('white', f, W, 5.0, 5.45, 0.25); cornice('white', f, W, 8.75, 9.05, 0.18); cornice('white', f, W, 10.3, 10.62, 0.18, -D); cornice('white', f, 1.25, 14.3, 14.6, 0.2, -D)
    for (const x of [-3.5, -1.2, 1.2, 3.5]) { panel('white', f, x - 0.18, x + 0.18, 5.45, 8.75, 0.09); if (detail) ball('white', f, x, 0.06, 7.2, 0.2) }
    for (const x of [-2.35, 0, 2.35]) { win(f, x, 6.0, 8.1, 0.62, { rows: 4 }); panel('white', f, x - 0.75, x + 0.75, 8.35, 8.55, 0.12) }
    for (const x of [-1.05, 1.05]) win(f, x, 10.95, 12.2, 0.42, { cols: 2, rows: 3, arch: 0.3 })
    win(f, 0, 12.85, 13.6, 0.3, { cols: 2, rows: 2, arch: 0.25 })
    panel('white', f, -0.95, 0.95, 13.72, 14.22, 0.09); if (detail) for (let i = -3; i <= 3; i++) box('slate', f, i * 0.23 - 0.05, i * 0.23 + 0.05, 0.09, 0.13, 13.84, 14.1, 'abf')
    // White volutes on the shoulders, balls and the crown.
    for (const q of [-1, 1]) {
      const c = (l: P2[]) => l.map(([a, b]): P2 => [q * a, b])
      ribbon('white', f, c([[2.3, 12.75], [2.55, 12.0], [3.0, 11.3], [3.5, 10.62]]), -0.24, 0.24, -D - 0.06, 0.1, 'fabke')
      ribbon('white', f, c([[1.25, 14.2], [1.4, 13.6], [1.75, 13.1], [2.2, 12.62]]), -0.2, 0.2, -D - 0.06, 0.1, 'fabke')
      box('white', f, q * 2.1 - 0.24, q * 2.1 + 0.24, -D - 0.05, 0.08, 12.6, 12.85); box('white', f, q * 3.55 - 0.25, q * 3.55 + 0.25, -D - 0.05, 0.08, 10.62, 11.1)
      if (detail) ball('white', f, q * 2.1, -0.2, 13.05, 0.22); ball('white', f, q * 3.55, -0.2, 11.32, 0.25)
    }
    gable('white', f, [[14.6, 1.0], [14.9, 0.7], [15.3, 0.62], [15.45, 0.9], [15.55, 0.9], [15.85, 0]], -D - 0.06, 0.08)
    shop(f, -2.0, 1.15, 0.7, 2.4, 'brick', 4); shop(f, 2.0, 1.15, 0.7, 2.4, 'brick', 4)
    win(f, 0, -0.05, 2.7, 0.55, { arch: 0.5, cols: 2, rows: 3 })
    for (const x of [-2.0, 2.0]) { gable('white', { ...f, o: [f.o[0] + x, f.o[1]] }, [[3.4, 1.3], [3.9, 1.15], [4.25, 0.8], [4.42, 0.3]], 0, 0.07, 'abf'); gable('window', { ...f, o: [f.o[0] + x, f.o[1]] }, [[3.55, 1.05], [3.9, 0.92], [4.12, 0.65], [4.24, 0.25]], 0.07, 0.1, 'f') }
  }
  // ------------------------------------------- white bell gable (2) ---------
  {
    const f = frame(-15.05, -11.1, 0, -1), D = 0.4
    house(f, 3.75, 8.6, 12.65, -0.3, 6, 'white', 'slate', { end: 'k', cap: 'tile' })
    const d = turn(f, 3.1, -3.3, 1); house(d, 1.4, 10.6, 12.15, 0, 3, 'slate', 'slate', { end: 'f', base: 9, trim: 'white' }); win(d, 0, 9.7, 10.9, 0.45, { cols: 2, rows: 3 })
    const L1 = thin([[8.4, 3.85], [9.1, 3.75], [9.7, 3.3], [10.3, 2.7], [10.9, 2.3], [11.4, 2.15]]), L2 = thin([[11.75, 2.0], [12.2, 1.5], [12.7, 1.2], [13.15, 1.12]])
    gable('white', f, [[-G, 3.85], ...L1, [11.7, 2.15], [11.7, 2.0], ...L2.slice(1), [13.4, 1.12], [13.65, 1.05], [13.95, 0.75], [14.12, 0]], -D, 0)
    curves(f, L1, -D); curves(f, L2, -D, 0.2); cornice('white', f, 2.15, 11.4, 11.75, 0.2, -D); cornice('white', f, 1.12, 13.1, 13.4, 0.18, -D)
    cornice('white', f, 3.85, 8.1, 8.4, 0.2); cornice('white', f, 3.85, 3.3, 3.6, 0.15)
    panel('brick', f, -3.85, 3.85, -G, 0.55, 0.06)
    for (const x of [-2.3, 0, 2.3]) { win(f, x, 4.5, 6.6, 0.5, { cols: 2, rows: 4 }); shutters('brick', f, x, 4.45, 6.65, 0.5) }
    for (const x of [-1.15, 1.15]) { win(f, x, 8.95, 10.3, 0.42, { cols: 2, rows: 3 }); shutters('brick', f, x, 8.9, 10.35, 0.42, 0.26) }
    win(f, 0, 12.0, 12.8, 0.32, { arch: 0.32, cols: 2, rows: 2 })
    win(f, 0, -0.05, 2.5, 0.6, { cols: 2, rows: 4, arch: 0.35, d: 0.07 }); for (const x of [-2.35, 2.35]) shop(f, x, 0.95, 0.9, 2.35, 'tile', 4, 0.65)
  }
  // -------------------------- yellow brick gable with tiled pinnacles (3) ----
  {
    const f = frame(-7.9, -9.15, 0.348, -0.938), D = 0.45, tops = [12.35, 11.65, 10.95], notch = [11.1, 10.45, 9.85], cx = [0.575, 1.725, 2.87], b = 0.42
    house(f, 3.1, 7.9, 10.75, -0.35, 5.2, 'ochre', 'tile', { end: 'k' })
    gable('ochre', f, [[-G, 3.29], [9.85, 3.29], [9.85, 2.45], [10.45, 2.45], [10.45, 1.305], [11.1, 1.305], [11.1, 0.995]], -D, 0)
    box('ochre', f, -0.995, 0.995, -D, 0, 11.0, 11.1, 't')
    for (const q of [-1, 1]) for (let i = 0; i < 3; i++) {
      const c = q * cx[i], h = tops[i]; box('ochre', f, c - b, c + b, -D, 0, notch[i] - 0.9, h - 0.3, 'abfk')
      for (const [y, e] of [[0.14, 1], [-D - 0.14, -1]]) poly('tile', [P(f, c - b - 0.08, y, h - 0.42), P(f, c + b + 0.08, y, h - 0.42), P(f, c + b + 0.08, -D / 2, h), P(f, c - b - 0.08, -D / 2, h)], dir(f, 0, e, 0.5))
      for (const e of [-1, 1]) poly('ochre', [P(f, c + e * (b + 0.08), 0.14, h - 0.42), P(f, c + e * (b + 0.08), -D - 0.14, h - 0.42), P(f, c + e * (b + 0.08), -D / 2, h)], dir(f, e, 0, 0))
      box('ochre', f, c - b - 0.08, c + b + 0.08, -D - 0.14, 0.14, h - 0.42, h - 0.42, 'u')
      if (detail) { for (let j = -2; j <= 2; j++) for (const y of [0.14, -D - 0.14]) bar('tile', P(f, c + j * 0.2, y, h - 0.4), P(f, c + j * 0.2, -D / 2, h + 0.02), 0.045, true); box('slate', f, c - 0.03, c + 0.03, 0, 0.06, h - 1.25, h - 0.6, 'abftu'); box('slate', f, c - 0.15, c + 0.15, 0, 0.06, h - 0.92, h - 0.85, 'abftu') }
    }
    for (const x of [-1.6, 1.6]) { win(f, x, 8.3, 8.95, 0.36, { arch: 0.2, cols: 2, rows: 2, fr: 'brick' }); win(f, x, 5.4, 7.0, 0.55); shutters('tile', f, x, 5.35, 7.05, 0.55) }
    win(f, 0, 8.6, 9.7, 0.42, { arch: 0.3, cols: 2, rows: 3, fr: 'brick' })
    cornice('ochre', f, 3.29, 4.6, 4.85, 0.12); cornice('ochre', f, 3.29, 7.55, 7.8, 0.12)
    // Low flat-roofed link to the mill.
    const L: P2[] = [[-10.9, -11.35], [-5.7, -13.5], [-1.0, -13.6], [1.55, -12.0], [1.2, -7.4], [-4.6, -7.4], [-10.9, -9.8]]
    const mid: P2 = [-4, -10.5]
    L.forEach((p, i) => { const q = L[(i + 1) % L.length]; poly('slate', [[...p, z(3.1)], [...q, z(3.1)], [...mid, z(3.1)]], [0, 0, 1]); if (i < 3 || i === 6) { const n: V3 = [q[1] - p[1], p[0] - q[0], 0]; poly('ochre', [[...p, 0], [...q, 0], [...q, z(3.1)], [...p, z(3.1)]], n) } })
    const g = frame(-8.3, -12.425, -2.15, -5.2); cornice('white', g, 2.75, 2.9, 3.16, 0.12); shop(g, -0.4, 1.5, 0.6, 2.1, null, 6)
  }
  // -------------------------------- red stepped gable, Kleiner Smutje (4) ----
  {
    const f = frame(4.45, -10.35, 0.488, -0.873), W = 3.38
    house(f, W - 0.12, 8.2, 11.6, -0.3, 9.6, 'brick', 'tile', { end: 'k' })
    house(turn(f, 3.45, -4.2, 1), 1.5, 9.1, 10.85, 0, 3.3, 'brick', 'tile', { end: 'f', base: 7.6 }); win(turn(f, 3.45, -4.2, 1), 0, 8.5, 9.6, 0.45, { cols: 2, rows: 2 })
    stepped('brick', f, -G, [[7.72, W], [8.27, 2.98], [8.82, 2.6], [9.35, 2.2], [9.9, 1.82], [10.47, 1.44], [11.22, 1.03], [11.98, 0.68], [13.0, 0.34]], -0.42, 'white')
    ball('white', f, 0, -0.2, 13.42, 0.27)
    for (const [h, w] of [[3.4, W], [5.3, W], [6.3, W], [8.27, 2.98], [9.35, 2.2]]) box('white', f, -w - 0.06, w + 0.06, -0.02, 0.12, h, h + 0.17, 'abftu')
    win(f, 0, 9.55, 10.4, 0.42, { cols: 2, rows: 2 })
    for (const x of [-1.12, 0.86]) win(f, x + 0.13, 6.56, 7.98, 0.5, { cols: 4, rows: 4 })
    for (const x of [-1.95, 0, 1.95]) win(f, x, 3.68, 5.12, 0.53, { cols: 4, rows: 4 })
    if (detail) {
      for (let i = 0; i < 4; i++) ribbon('brick', f, [[-2.65 + i * 1.33, 5.52], [-1.98 + i * 1.33, 6.16], [-1.32 + i * 1.33, 5.52]], -0.05, 0.05, 0, 0.07)
      for (const [w, h] of [[2.98, 7.72], [2.6, 8.4], [1.82, 9.4], [1.44, 9.95], [1.03, 10.5]] as P2[]) for (const q of [-1, 1]) ribbon('brick', f, [[q * (w - 0.18), h - 0.55], [q * (w - 0.18), h + 0.28], [q * (w - 0.6), h + 0.28]], -0.05, 0.05, 0, 0.06)
      for (const x of [-3.2, -1.0, 1.0, 3.2]) box('brick', f, x - 0.13, x + 0.13, 0, 0.06, 3.57, 5.3, 'abf')
      anchor(f, 0, 11.3); anchor(f, -2.25, 7.2); anchor(f, 2.25, 7.2)
      box('white', f, -0.72, 0.72, 0, 0.09, 2.86, 3.14, 'abftu'); text('slate', f, 'Kleiner Smutje', 0, 2.93, 0.094, 0.14, 0.1, 0.012)
      gable('window', f, [[3.14, 0.42], [3.26, 0.36], [3.36, 0.18]], 0, 0.08, 'abf')
      poly('white', [P(f, 1.95 - 0.7, 0.06, 3.0), P(f, 1.95, 0.06, 2.72), P(f, 1.95 + 0.7, 0.06, 3.0), P(f, 1.95, 0.06, 3.28)], dir(f, 0, 1, 0)); ribbon('slate', f, [[1.45, 3.0], [1.8, 3.1], [2.2, 3.05], [2.45, 2.95]], -0.05, 0.05, 0.06, 0.09)
    } else panel('white', f, -0.72, 0.72, 2.86, 3.14, 0.06)
    shop(f, 0, 2.6, 0.75, 2.0, 'brick', 10)
  }
  // ------------------------------------------------ cream bell gable (5) ----
  {
    const f = frame(11.9, -8.75, 0, -1), D = 0.45
    house(f, 3.0, 6.7, 11.45, -0.35, 4.9, 'slate', 'slate', { end: 'k', cap: 'tile' })
    for (const q of [-1, 1] as const) { const g = turn(f, q * 2.45, -2.6, q); house(g, 0.95, 9.0, 10.55, 0, 2.3, 'slate', 'slate', { end: 'f', base: 7.4, trim: 'white', cap: 'tile' }); win(g, 0, 8.0, 9.0, 0.36, { cols: 3, rows: 3 }) }
    const L1 = thin([[6.35, 3.16], [6.9, 2.98], [7.45, 2.62], [8.0, 2.28], [8.5, 2.05], [8.85, 1.95]]), L2 = thin([[9.6, 1.82], [9.85, 1.5], [10.2, 1.25], [10.55, 1.14], [10.9, 1.12]])
    gable('ochre', f, [[-G, 2.9], [5.8, 2.9], [5.8, 3.1], ...L1, [9.55, 1.95], [9.55, 1.82], ...L2.slice(1), [11.4, 1.12], ...spiral([0, 0], 1, 1, 0, Math.PI / 2, detail ? 7 : 3).map(([a, b]): P2 => [11.4 + b * 1.1, a * 1.1])], -D, 0)
    curves(f, L1, -D, 0.3); curves(f, L2, -D, 0.26); cornice('white', f, 1.98, 8.85, 9.6, 0.2, -D); cornice('white', f, 1.14, 10.9, 11.4, 0.18, -D)
    scrolls(f, 2.62, 6.36, 0.5, -D)
    { const c = spiral([0, 11.4], 1.12, 1.12, 0, Math.PI, detail ? 14 : 6); ribbon('white', f, c, -0.03, 0.22, -D - 0.05, 0.1, 'fabke'); if (detail) for (const q of [-1, 1]) ribbon('white', f, spiral([q * 0.66, 11.78], 0.32, 0.07, q > 0 ? 0 : Math.PI, q > 0 ? -3.4 * Math.PI : 4.4 * Math.PI, 18), -0.06, 0.06, 0, 0.1) }
    box('white', f, -0.24, 0.24, -D - 0.02, 0.05, 12.45, 12.86, 'abfkt')
    const t = P(f, 0, -0.2, 0); lathe('slate', t[0], t[1], [[0.26, 12.86], [0.12, 13.12], [0.05, 13.36]], detail ? 10 : 4); ball('ochre', f, 0, -0.2, 13.48, 0.13)
    if (detail) { bar('slate', P(f, 0, -0.2, 13.55), P(f, 0, -0.2, 14.4), 0.02, true); box('ochre', f, -0.1, 0.42, -0.215, -0.185, 14.1, 14.3); for (const q of [-1, 1]) box('slate', f, Math.min(0, q * 0.25), Math.max(0, q * 0.25), -0.21, -0.19, 13.85, 13.88) }
    for (const q of [-1, 1]) { // peach piers with caps and lamps
      const a = q < 0 ? -3.24 : 2.22, b = a + 1.02; box('ochre', f, a, b, -D, 0.22, -G, 5.5, 'abfk'); box('ochre', f, a - 0.07, b + 0.07, -D - 0.05, 0.3, 5.5, 5.8); box('ochre', f, a - 0.05, b + 0.05, 0, 0.27, 3.0, 3.35, 'abftu')
      if (detail) { const s = q * 2.73; bar('white', P(f, s, 0.22, 2.75), P(f, s, 0.55, 2.8), 0.025, true); const p = P(f, s, 0.55, 0); lathe('white', p[0], p[1], [[0, 2.72], [0.07, 2.85], [0.05, 3.0], [0.13, 3.05]], 8); lathe('window', p[0], p[1], [[0.12, 3.05], [0.17, 3.42]], 8); lathe('white', p[0], p[1], [[0.2, 3.42], [0.15, 3.6], [0.05, 3.7], [0.07, 3.78], [0, 3.88]], 8) }
    }
    win(f, 0, 6.25, 8.25, 0.68, { arch: 0.42, cols: 4, rows: 4, e: 0.2 }); 
    ribbon('white', f, [[-1.45, 5.0], [-0.75, 5.3], [0, 5.4], [0.75, 5.3], [1.45, 5.0]], -0.2, 0.2, 0, 0.11)
    gable('white', f, [[3.6, 1.25], [3.75, 1.38], [4.85, 1.38], [5.02, 1.2]], 0, 0.08, detail ? 'abf' : 'f')
    // A painted two-master on the relief board.
    const g = f, e = detail ? 0.13 : 0.115
    poly('ochre', [P(g, -0.85, e, 4.02), P(g, 0.75, e, 4.02), P(g, 0.98, e, 4.22), P(g, -0.95, e, 4.2)], dir(f, 0, 1, 0))
    for (const [x, w, h] of [[-0.55, 0.36, 4.75], [0.1, 0.46, 4.85]]) poly('tile', [P(g, x - w, e, 4.28), P(g, x + w * 0.6, e, 4.28), P(g, x + w * 0.4, e, h)], dir(f, 0, 1, 0))
    poly('ochre', [P(g, 0.45, e, 4.28), P(g, 1.12, e, 4.26), P(g, 0.4, e, 4.8)], dir(f, 0, 1, 0))
    if (detail) { text('brick', f, 'Kleiner', -0.55, 5.24, 0.13, 0.2, 0.115, 0.017); text('brick', f, 'Smutje', 0.5, 5.24, 0.13, 0.2, 0.115, 0.017) }
    // The arched shop door with its glazed fan.
    win(f, 0, -0.1, 3.0, 1.45, { arch: 1.15, cols: 1, rows: 1, gl: 'white', e: 0.26 })
    { const n = 5; for (let i = 0; i < n; i++) { const a0 = (Math.PI * (i + 0.08)) / n, a1 = (Math.PI * (i + 0.92)) / n, q = (r: number, r2: number, t: number) => P(f, r * Math.cos(t), detail ? 0.08 : 0.1, 1.85 + r2 * Math.sin(t)); poly('window', [q(0.85, 0.62, a0), q(1.36, 1.06, a0), q(1.36, 1.06, (a0 + a1) / 2), q(1.36, 1.06, a1), q(0.85, 0.62, a1)], dir(f, 0, 1, 0)) } }
    for (const q of [-1, 1]) box('window', f, Math.min(q * 0.9, q * 1.36), Math.max(q * 0.9, q * 1.36), 0.05, detail ? 0.08 : 0.1, 0.75, 1.72, 'f')
    win(f, 0, -0.1, 2.3, 0.68, { arch: 0.42, cols: 2, rows: 3, d: 0.06, gl: 'slate' })
  }
  // --------------------------------------------- red gable of 1993 (6) ------
  {
    const f = frame(20.55, -9.55, -0.252, -0.968), W = 3.72, D = 0.45
    house(f, W - 0.1, 7.2, 11.8, -0.35, 6.2, 'brick', 'tile', { end: 'k', over: 0.06 })
    const dq = turn(f, 3.0, -3.7, 1); house(dq, 1.3, 9.2, 10.8, 0, 3, 'white', 'tile', { end: 'f', base: 8.0 }); win(dq, 0, 8.6, 9.6, 0.4, { cols: 2, rows: 2 })
    stepped('brick', f, -G, [[6.75, W], [8.55, 2.75], [10.3, 2.05], [11.7, 1.18]], -D, 'white', 0.24, 0.12)
    // Pediment.
    gable('white', f, [[11.9, 1.4], [12.1, 1.4], [12.85, 0]], -D - 0.12, 0.14); poly('brick', [P(f, -0.75, 0.17, 12.12), P(f, 0.75, 0.17, 12.12), P(f, 0, 0.17, 12.58)], dir(f, 0, 1, 0))
    for (const [w, h] of [[W, 6.99], [2.75, 8.79], [2.05, 10.54]]) for (const q of [-1, 1]) { // lions
      const s = q * (w - (w > 3 ? 0.5 : 0.36))
      if (!detail) { box('white', f, s - 0.13, s + 0.13, -0.3, -0.05, h, h + 0.6, 'abfkt'); continue }
      box('slate', f, s - 0.32, s + 0.32, -D, 0.05, h, h + 0.1, 'abfkt'); const p = P(f, s, -0.2, 0)
      lathe('white', p[0], p[1], [[0.17, h + 0.1], [0.18, h + 0.3], [0.12, h + 0.5], [0.14, h + 0.56], [0.15, h + 0.68], [0.09, h + 0.8], [0, h + 0.83]], 8)
      for (const e of [-1, 1]) box('white', f, s + e * 0.09 - 0.04, s + e * 0.09 + 0.04, -0.12, 0.04, h + 0.1, h + 0.36, 'abft'); box('white', f, s - 0.06, s + 0.06, -0.12, 0.02, h + 0.58, h + 0.7, 'abftu')
    }
    { // brick rosette with a white eye, and the date
      const c = 11.15, n = detail ? 14 : 6, ring = (k: K, r0: number, r1: number, d: number) => ribbon(k, f, spiral([0, c], r1, r1, 0, 2 * Math.PI, n), 0, r1 - r0, 0, d, detail ? 'fab' : 'f')
      ring('white', 0.26, 0.38, 0.07); if (detail) for (let i = 0; i < n; i++) { const t = (i / n) * 2 * Math.PI; ribbon('brick', f, [[0.26 * Math.cos(t), c + 0.26 * Math.sin(t)], [0.38 * Math.cos(t), c + 0.38 * Math.sin(t)]], -0.03, 0.03, 0.06, 0.1, 'fab') }
      poly('white', spiral([0, c], 0.19, 0.19, 0, 2 * Math.PI, n).slice(0, n).map(([x, y]) => P(f, x, 0.04, y)), dir(f, 0, 1, 0))
      panel('white', f, -0.5, 0.5, 10.02, 10.4, 0.07); if (detail) { text('slate', f, '1993', 0, 10.08, 0.22, 0.26, 0.075, 0.022); for (let i = 0; i < 9; i++) for (const h of [9.9, 10.42]) box('white', f, -0.52 + i * 0.13 - 0.02, -0.52 + i * 0.13 + 0.02, 0, 0.05, h, h + 0.1, 'abftu') }
    }
    const jamb = (s: number, hw: number, h0: number, h1: number) => { for (const q of [-1, 1]) { const c = s + q * (hw + 0.28); panel('white', f, c - 0.13, c + 0.13, h0, h1, 0.05); if (detail) for (let h = h0 + 0.08; h < h1; h += 0.16) box('brick', f, c - 0.17, c + 0.17, 0, 0.09, h - 0.045, h + 0.045, 'abftu') } }
    win(f, 0, 7.2, 8.65, 0.62, { rows: 3 }); jamb(0, 0.62, 7.15, 8.75); panel('white', f, -1.15, 1.15, 8.75, 8.92, 0.13); segment(f, 0, 0.95, 8.92, 0.42); panel('white', f, -1.15, 1.15, 6.95, 7.12, 0.16)
    for (const x of [-2.35, 0, 2.35]) { win(f, x, 4.35, 5.8, 0.6); jamb(x, 0.6, 4.3, 5.9); segment(f, x, 0.92, 6.07, 0.4) }
    panel('white', f, -W, W, 5.9, 6.07, 0.12); panel('white', f, -W, W, 4.05, 4.25, 0.15)
    if (detail) for (const x of [-2.35, 0, 2.35]) box('tile', f, x - 0.3, x + 0.3, 0.09, 0.28, 4.25, 4.42, 'abftu')
    if (detail) box('tile', f, -0.3, 0.3, 0.09, 0.28, 7.12, 7.29, 'abftu')
    for (const [x, h] of [[1.6, 9.5], [2.2, 7.8]]) for (const q of [-1, 1]) anchor(f, q * x, h, q)
    for (const x of [-2.35, 0, 2.35]) { segment(f, x, 1.0, 2.95, 0.45); panel('white', f, x - 1.15, x + 1.15, 2.75, 2.95, 0.12) }
    win(f, 0, -0.1, 2.6, 0.75, { cols: 2, rows: 3, fr: 'brick' }); for (const x of [-2.35, 2.35]) win(f, x, 0.8, 2.6, 0.85, { cols: 4, rows: 3, fr: 'brick' })
    // The yellow brick stepped flank.
    const g = turn(f, W + 0.1, -1.95, 1)
    stepped('ochre', g, -G, [[6.7, 1.92], [7.3, 1.5], [7.95, 1.16], [8.6, 0.82], [9.15, 0.46]], -0.4, 'ochre', 0.12, 0.07)
    cornice('white', g, 1.92, 6.0, 6.55, 0.2); win(g, 0, 7.0, 8.4, 0.4, { cols: 3, rows: 4 }); win(g, -0.1, 3.2, 4.5, 0.5, { cols: 3, rows: 3 }); win(g, -0.1, 0.6, 2.3, 0.6, { cols: 3, rows: 3 })
    { const l: P2[] = spiral([-0.1, 4.75], 0.62, 0.62, 0, Math.PI, detail ? 10 : 4); poly('white', l.map(([x, y]) => P(g, x, 0.03, y)), dir(g, 0, 1, 0)); ribbon('ochre', g, l, -0.2, 0, 0, 0.09, detail ? 'fabe' : 'f'); panel('white', g, -0.2, 0, 5.3, 5.68, 0.13) }
  }
  // ------------------------------------------------------- east side --------
  {
    const X = 25.95, D = 0.5, at = (y: number) => frame(X, y, 1, 0)
    { // cream gable with a relief, urn piers
      const f = at(-4.35), W = 2.75
      gable('ochre', f, [[-G, W], [6.9, W], [6.9, 2.2], [8.1, 0.35]], -D, 0); cornice('white', f, W, 5.0, 5.3, 0.16)
      for (const q of [-1, 1]) {
        ribbon('white', f, [[q * 2.3, 6.85], [q * 0.3, 8.17]], q > 0 ? -0.12 : -0.14, q > 0 ? 0.14 : 0.12, -D - 0.06, 0.16, 'fabke')
        box('white', f, q * W - (q > 0 ? 0.62 : 0.12), q * W + (q > 0 ? 0.12 : 0.62), -D - 0.08, 0.16, 5.3, 6.95); box('white', f, q * (W - 0.25) - 0.45, q * (W - 0.25) + 0.45, -D - 0.12, 0.24, 6.95, 7.15); ball('white', f, q * (W - 0.25), -0.18, 7.45, 0.3)
        win(f, q * 1.3, 2.7, 4.2, 0.5, { cols: 3 }); shutters('slate', f, q * 1.3, 2.65, 4.25, 0.5, 0.3)
      }
      box('white', f, -0.5, 0.5, -D - 0.06, 0.16, 8.05, 8.3)
      gable('white', f, [[5.75, 0.2], [6.05, 0.62], [6.6, 0.68], [7.05, 0.4], [7.3, 0]], 0, 0.1, detail ? 'abf' : 'f'); if (detail) for (const q of [-2, -1, 0, 1, 2]) ribbon('ochre', f, [[q * 0.05, 5.85], [q * 0.17, 6.3], [q * 0.2, 6.65], [q * 0.12, 7.0 - Math.abs(q) * 0.06]], -0.025, 0.025, 0.1, 0.14, 'fabe')
      win(f, 0, -0.6, 1.7, 0.55, { cols: 2, rows: 3 }); for (const x of [-1.75, 1.75]) win(f, x, 0.3, 1.7, 0.5, { cols: 3 })
    }
    { // white coursed gable on red brick
      const f = at(0.45), W = 2.05
      gable('brick', f, [[-G, W], [5.6, W]], -D, 0, 'abfk'); gable('white', f, [[5.6, W], [7.1, W], [7.1, 1.3], [9.1, 1.3], [9.1, 0.55], [9.55, 0.4]], -D, 0)
      cornice('white', f, W, 5.5, 5.85, 0.2); cornice('white', f, W, 7.0, 7.25, 0.14, -D); cornice('white', f, 1.3, 9.0, 9.25, 0.16, -D)
      for (const h of detail ? [7.45, 7.8, 8.15, 8.5] : [7.9]) box('white', f, -1.42, 1.42, -D - 0.08, 0.1, h, h + 0.2)
      { const p = P(f, 0, -0.25, 0); lathe('white', p[0], p[1], detail ? [[0.32, 9.55], [0.32, 9.62], [0.2, 9.66], [0.27, 9.74], [0.2, 9.82], [0.24, 9.9], [0.14, 9.98], [0.16, 10.05], [0, 10.15]] : [[0.3, 9.55], [0.2, 9.9], [0, 10.15]], detail ? 10 : 5) }
      for (const q of [-1, 1]) { win(f, q * 0.95, 3.0, 4.6, 0.45, { cols: 2 }); if (detail) ball('white', f, q * 1.7, -0.25, 7.5, 0.24) }
      win(f, 0, 5.98, 6.85, 0.34, { arch: 0.3, cols: 2, rows: 2 }); panel('white', f, -W, W, 2.0, 2.25, 0.08); win(f, 0, -0.6, 1.6, 0.6, { cols: 2, rows: 3 })
    }
    { // tall white volute gable
      const f = at(5.15), W = 2.1, L = thin([[7.3, 2.1], [7.7, 1.7], [8.3, 1.35], [9.0, 1.2], [9.5, 1.25]])
      gable('ochre', f, [[-G, 2.58], [6.2, 2.58]], -D, 0, 'abf'); gable('white', f, [[6.2, W], ...L, [9.8, 1.25], [9.8, 1.0], [10.2, 0.92], [10.55, 0.65], [10.75, 0]], -D, 0)
      curves(f, L, -D, 0.26); cornice('white', f, 2.58, 6.1, 6.5, 0.18, -D); cornice('white', f, 1.25, 9.5, 9.8, 0.18, -D); scrolls(f, 1.75, 7.0, 0.42, -D, 'white')
      ribbon('white', f, spiral([0, 9.75], 1.02, 1.02, 0, Math.PI, detail ? 12 : 5), -0.05, 0.24, -D - 0.05, 0.1, 'fabke')
      win(f, 0, 7.3, 8.9, 0.48, { arch: 0.45, cols: 2, rows: 4 }); for (const x of [-1.35, 1.35]) { win(f, x, 3.2, 4.9, 0.48, { cols: 2, rows: 4 }); shutters('brick', f, x, 3.15, 4.95, 0.48, 0.28) }
      win(f, 0, -0.6, 1.9, 0.7, { arch: 0.6, cols: 2, rows: 3 })
    }
    { // northern stepped gable, white copings
      const f = at(10.7)
      gable('brick', f, [[-G, 2.95], [5.7, 2.95]], -D, 0, 'abf'); stepped('white', f, 5.7, [[8.6, 2.95], [9.1, 1.95], [9.9, 1.45], [10.75, 0.95]], -D, 'white', 0.18, 0.1)
      cornice('white', f, 2.95, 5.6, 5.9, 0.16); win(f, 0, 9.0, 10.2, 0.42, { arch: 0.35, cols: 2, rows: 3 }); ball('white', f, 0, -0.25, 11.15, 0.22)
      for (const x of [-1.7, 0, 1.7]) { win(f, x, 6.4, 7.9, 0.45, { cols: 2, rows: 3 }); win(f, x, 2.8, 4.6, 0.5, { cols: 2, rows: 4 }) }
      win(f, 0, -0.6, 1.8, 0.7, { cols: 2, rows: 3 })
    }
    // Plain wall between them.
    const e = frame(25.6, 0, 1, 0); box('white', e, -7.2, 13.8, -0.4, 0, -G, 6.3, 'abfkt')
  }
  // ------------------------------------------------------------ windmill ----
  {
    const [mx, my] = MC, oct = (r: number, h: number) => ngon(mx, my, r, h, 8, PH), Q = 2 * Math.PI, side = (i: number, r: number): F => { const t = PH + ((i + 0.5) / 8) * Q; return frame(mx + r * Math.cos(Math.PI / 8) * Math.cos(t), my + r * Math.cos(Math.PI / 8) * Math.sin(t), Math.cos(t), Math.sin(t)) }
    loft('ochre', [oct(4.62, -G), oct(4.45, 5.75)])
    for (let i = 0; i < 8; i++) { // i = 0 faces east, 6 the hub
      const f = side(i, 4.55)
      if (i === 0) { win(f, 0, -0.1, 2.35, 0.65, { arch: 0.5, cols: 1, rows: 1, d: 0.12, deep: 0.2, gl: 'slate', fr: 'brick' }) } else if (i !== 1 && i !== 2) win(f, 0, 1.0, 2.75, 0.72, { arch: 0.65, cols: 6, rows: 5, d: 0.03, deep: detail ? 0.1 : 0 })
      win(side(i, 4.48), 0, 4.05, 5.2, 0.55, { arch: 0.4, cols: 4, rows: 3, d: 0.03, deep: detail ? 0.1 : 0 })
      if (detail) { let sd = i * 97 + 13; const rnd = () => (sd = (sd * 16807) % 2147483647) / 2147483647
        for (let r = 0; r < 12; r++) for (let c = 0; c < 6; c++) { // field stones
          const w = 0.2 + rnd() * 0.12, s = -1.5 + c * 0.6 + (r % 2) * 0.28 + rnd() * 0.08, h = -0.3 + r * 0.46 + rnd() * 0.06, k = rnd(); if (Math.abs(s) > 1.62 - w || (Math.abs(s) < 0.95 + w && h > -0.45 && h < 3.1 && i !== 1 && i !== 2) || (Math.abs(s) < 0.75 + w && h > 3.8)) continue
          const b = 0.17, y = 0.09 - (h / 5.75) * 0.13 - 0.02, pts = [[-w, -b * 0.5], [-w * 0.4, -b], [w * 0.6, -b], [w, 0], [w * 0.5, b], [-w * 0.6, b * 0.9]].map(([x, q]) => P(f, s + x, y + 0.03, h + q)), m: K = k < 0.3 ? 'brick' : k < 0.5 ? 'slate' : 'ochre'
          poly(m, pts, dir(f, 0, 1, 0)); pts.forEach((p, n) => { const q = pts[(n + 1) % 6], bk = (a: V3): V3 => [a[0] - f.v[0] * 0.14, a[1] - f.v[1] * 0.14, a[2]]; poly(m, [p, q, bk(q), bk(p)], [(p[0] + q[0]) / 2 - P(f, s, y, h)[0], (p[1] + q[1]) / 2 - P(f, s, y, h)[1], (p[2] + q[2]) / 2 - z(h)]) })
        } }
    }
    // Gallery: deck, leaning balustrade with crossed braces, struts.
    const deck = 3.85, rail = 4.78, R = 6.2
    loft('slate', [oct(4.4, deck - 0.2), oct(R, deck - 0.2)]); loft('white', [oct(R, deck - 0.22), oct(R, deck)]); loft('slate', [oct(R, deck), oct(4.4, deck)])
    const lo = oct(R + 0.03, deck + 0.1), hi = oct(R + 0.28, rail), mixv = (a: V3, b: V3, t: number): V3 => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t]
    const post0 = oct(R - 0.1, deck - 0.4), post1 = oct(R + 0.36, rail + 0.16), post2 = oct(R + 0.42, rail + 0.28), w = detail ? 0.045 : 0.05
    const brace = (p: V3, q: V3, i: number) => {
      if (detail) { bar('white', p, q, 0.03); return }
      const f = side(i, 1), up = (x: V3, h: number): V3 => [x[0], x[1], x[2] + h]
      for (const e of [-1, 1]) poly('white', [up(p, -0.04), up(q, -0.04), up(q, 0.04), up(p, 0.04)], [f.v[0] * e, f.v[1] * e, 0])
    }
    for (let i = 0; i < 8; i++) {
      const j = (i + 1) % 8, a = (t: number) => mixv(lo[i], lo[j], t), b = (t: number) => mixv(hi[i], hi[j], t)
      bar('white', post0[i], post1[i], 0.085, detail); bar('tile', post1[i], post2[i], 0.095, true)
      if (detail) bar('white', lo[i], lo[j], w); else brace(lo[i], lo[j], i); bar('white', hi[i], hi[j], 0.06)
      const n = detail ? 3 : 2; for (let k = 0; k < n; k++) { brace(a(k / n), b((k + 1) / n), i); brace(b(k / n), a((k + 1) / n), i); if (k) bar('white', a(k / n), b(k / n), w) }
      const s0 = oct(4.5, 1.9)[i], e = oct(R - 0.35, deck - 0.2); for (const q of detail ? [i, (i + 7) % 8] : [i]) bar('ochre', s0, q === i ? mixv(e[i], e[j], 0.16) : mixv(e[i], e[q], 0.16), 0.085)
      if (detail) { bar('ochre', oct(4.4, deck - 0.3)[i], oct(R, deck - 0.3)[i], 0.09); for (let k = 1; k < 5; k++) bar('slate', mixv(oct(4.4, deck + 0.01)[i], oct(4.4, deck + 0.01)[j], k / 5), mixv(oct(R, deck + 0.01)[i], oct(R, deck + 0.01)[j], k / 5), 0.02) }
    }
    // Thatched body, softly eight-sided.
    const soft = (t: number) => { const u = ((((t - PH) % (Q / 8)) + Q / 8) % (Q / 8)) - Q / 16; return 0.45 + (0.55 * Math.cos(Q / 16)) / Math.cos(u) }
    const body: P2[] = [[5.45, 5.62], [5.5, 5.75], [4.95, 6.35], [4.5, 7.0], [4.15, 7.9], [3.88, 9.2], [3.68, 11.0], [3.5, 12.95]], n = detail ? 48 : 16
    lathe('slate', mx, my, detail ? body : body.filter((_, i) => ![1, 3, 6].includes(i)), n, soft); lathe('white', mx, my, [[4.5, 5.3], [5.0, 5.42]], n, soft); lathe('slate', mx, my, [[5.0, 5.42], [5.45, 5.62]], n, soft); 
    for (const i of [1, 3, 5, 7]) for (const [h, r, dp] of [[7.7, 4.27, 0.5], [10.4, 3.74, 0.4]]) { const f = side(i, r); win(f, 0, h, h + 1.15, 0.42, { arch: 0.42, cols: 3, rows: 4, deep: dp, d: 0.05 }); if (detail) box('slate', f, -0.55, 0.55, -0.4, 0.17, h - 0.24, h - 0.1) }
    // Boat-shaped shingled cap, its long axis through hub and fantail.
    const ax: P2 = [Math.cos(AX), Math.sin(AX)], bx: P2 = [-ax[1], ax[0]], M3 = (a: number, b: number, h: number): V3 => [mx + ax[0] * a + bx[0] * b, my + ax[1] * a + bx[1] * b, z(h)]
    const cap = (a: number, b: number, h: number, m = 8) => Array.from({ length: m }, (_, i) => { const t = ((i + 0.5) / m) * Q; return M3(a * Math.cos(t), b * Math.sin(t), h) })
    const R0 = cap(4.3, 4.25, 12.55), R1 = cap(4.3, 4.3, 13.6), R2 = cap(3.95, 3.35, 14.75), R3 = cap(3.3, 1.75, 15.6), R4 = cap(2.8, 0.3, 15.95)
    loft('slate', [cap(3.3, 3.3, 12.75), R0, R1, R2, R3, R4]); poly('slate', R4, [0, 0, 1])
    if (detail) { // shingle courses and rim brackets
      for (const [A, B, m] of [[R0, R1, 4], [R1, R2, 5], [R2, R3, 4]] as [V3[], V3[], number][]) for (let k = 0; k < m; k++) for (let i = 0; i < 8; i++) { const j = (i + 1) % 8, t = (k + 0.1) / m, p = mixv(A[i], B[i], t), q = mixv(A[j], B[j], t), c = M3(0, 0, 13), o = (x: V3, e: number): V3 => [x[0] + (x[0] - c[0]) * 0.012 * e, x[1] + (x[1] - c[1]) * 0.012 * e, x[2] + 0.02 * e], p2 = mixv(A[i], B[i], (k + 1) / m), q2 = mixv(A[j], B[j], (k + 1) / m)
        poly('slate', [o(p, 1), o(q, 1), q2, p2], [(p[0] + q[0]) / 2 - c[0], (p[1] + q[1]) / 2 - c[1], 1]); poly('slate', [p, q, o(q, 1), o(p, 1)], [(p[0] + q[0]) / 2 - c[0], (p[1] + q[1]) / 2 - c[1], -3]) }
      for (let i = 0; i < 24; i++) { const t = (i / 24) * Q; bar('ochre', M3(3.35 * Math.cos(t), 3.35 * Math.sin(t), 12.35), M3(3.95 * Math.cos(t), 3.95 * Math.sin(t), 12.6), 0.05) }
    }
    // Windshaft with the white hub block; the sails are off.
    bar('slate', M3(3.2, 0, 14.15), M3(4.6, 0, 14.28), 0.24)
    const h = frame(HUB[0], HUB[1], ax[0], ax[1]), hz = HUB[2] - G; box('white', h, -0.42, 0.42, -0.42, 0.42, hz - 0.42, hz + 0.42)
    for (const q of [-1, 1]) if (detail) ribbon('slate', h, [[-0.36, hz - q * 0.36], [0.36, hz + q * 0.36]], -0.03, 0.03, 0.42, 0.45, 'fab'); else poly('slate', [P(h, -0.36, 0.45, hz - q * 0.36), P(h, -0.3, 0.45, hz - q * 0.36), P(h, 0.36, 0.45, hz + q * 0.36), P(h, 0.3, 0.45, hz + q * 0.36)], dir(h, 0, 1, 0))
    // Fantail on its struts behind the cap; the wheel stands along the axis.
    const fa = -4.2, fz = 16.35; for (const q of [-1, 1]) { bar('slate', M3(-3.0, q * 0.8, 14.9), M3(fa, q * 0.22, fz), 0.06); bar('slate', M3(-3.9, q * 0.9, 13.7), M3(fa, q * 0.22, fz), 0.06) }
    bar('slate', M3(fa, -0.3, fz), M3(fa, 0.3, fz), 0.08, true)
    for (let i = 0; i < 8; i++) { const t = ((i + 0.5) / 8) * Q, c = Math.cos(t), s = Math.sin(t), v = (r: number, e: number, d: number): V3 => M3(fa + r * c - e * s, d, fz + r * s + e * c)
      if (detail) bar('slate', v(0, 0, 0), v(0.75, 0, 0), 0.03)
      const L = [v(0.6, -0.1, -0.08), v(1.5, -0.28, -0.2), v(1.5, 0.28, 0.2), v(0.6, 0.1, 0.08)], nrm: V3 = [bx[0], bx[1], 0]; const back = L.map((p): V3 => [p[0] - bx[0] * 0.05, p[1] - bx[1] * 0.05, p[2]])
      poly('white', L, nrm); poly('white', back, [-nrm[0], -nrm[1], 0]); if (detail) L.forEach((p, k) => { const q = L[(k + 1) % 4], m = v(1.05, 0, 0); poly('white', [p, q, back[(k + 1) % 4], back[k]], [(p[0] + q[0]) / 2 - m[0], (p[1] + q[1]) / 2 - m[1], (p[2] + q[2]) / 2 - m[2]]) }) }
  }
  return (Object.keys(M) as K[]).map((k) => ({ part: S[k], material: M[k] }))
}

if (import.meta.main)
  for (const [detail, file, tris, bytes] of [[false, 'heidepark-hollaendisches-dorf', 6500, 250_000], [true, 'heidepark-hollaendisches-dorf.detail', 40_000, 1_500_000]] as const) {
    const parts = build(detail)
    const n = parts.reduce((s, { part }) => s + part.triangles, 0)
    const glb = writeGlb('Holländisches Dorf', parts, {
      license: 'CC0-1.0', frame: 'Y up, -Z north, +X east, metres; origin at ground anchor', bearing: 11, elevation: 0, height: 17.9 + G,
    })
    console.log(file, n, 'triangles', glb.length, 'bytes', parts.map((p) => p.part.triangles).join(' '))
    await Bun.write(new URL(`../models/${file}.glb`, import.meta.url).pathname, glb)
    if (n > tris || glb.length > bytes) console.error('over budget')
  }
