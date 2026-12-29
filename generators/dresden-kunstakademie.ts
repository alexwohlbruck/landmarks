/**
 * Kunstakademie and Lipsius building, Dresden (Constantin Lipsius, 1887-1894): the art academy along Bruehl's
 * Terrace and the exhibition building joined to it, with the pleated glass dome nicknamed the lemon squeezer
 * and the gilded Fama. One model: the wings, courts and halls all meet above ground.
 *
 * Frame: x along the terrace front to the east, y towards the Elbe, z up, metres; bearing 7.2. z = 0 is the
 * lowest map terrain under the outline (110.4 m a.s.l.); the street and courtyard lie at about 2, the terrace at 7.
 *
 * Measured: plan from OpenStreetMap relation 5761 and its parts; roof heights from Saxony's LoD2 and DOM1; the
 * dome's profile, ring, ball and figure from a level photo across the river, checked against DOM1 (top 164.5 m);
 * 24 pleats counted on the DOP20 orthophoto. Storey heights scaled from photos between those levels.
 * Estimated: the south-east pavilion mirrors the south one about the dome's axis; the outside stair's flights, whose layout follows a photo; the
 * small outer court, the hall's rear and the walls against the western neighbours, which few photos show.
 * Left out: ivy, hedge, gate, railings, roof plant, relief figures (blocks stand in), the inscriptions' wording.
 * Night: the terrace front and the gilding are floodlit, the dome pale and dim, the windows dark, as in the one photo.
 */
import { Part, type V3 } from './mesh'
import { PALETTE, finish } from './palette'
import { archShape, crossP, face, faceAt, makeKit, offsetLine, orient, poly, rectShape, triangulate, writeModel, type Face, type Open, type XY } from './dresden-semperoper'

// Heights: z = metres a.s.l. less 110.4, the lowest map terrain under the outline
const ST = 1.8 // city street and courtyard
const TE = 6.95 // Bruehl's Terrace
const NF = { str: 13.9, cor: 20.1, top: 21.0, ridge: 26.4 } // terrace front: string course, main cornice, roof
const PV = { cor: 28.2, top: 29.0 } // its corner pavilions
const LO = 14.9 // low wings
const SF = { base: 7.6, cor: 20.0, top: 21.9, att: 27.2, attTop: 27.9 } // the three tall pavilions and the Lipsius hall
const AX = -17.05 // the terrace front's axis
const DC: XY = [22.6, -21.9] // the pleated dome
const rad = (d: number) => (d * Math.PI) / 180
const pol = (c: XY, r: number, deg: number): XY => [c[0] + r * Math.cos(rad(deg)), c[1] + r * Math.sin(rad(deg))]
/** Mirror about the axis through the dome that swaps the south and the south-east pavilion. */
const TH = rad(-65.3)
const M = (p: XY): XY => { const x = p[0] - DC[0], y = p[1] - DC[1], c = Math.cos(2 * TH), s = Math.sin(2 * TH); return [DC[0] + x * c + y * s, DC[1] + x * s - y * c] }

/**
 * The Semperoper's kit with this pair's cheaper parts on top: boxes and mouldings that share corners, flat panels in
 * the Low model, roofs, skylights and small figures. Shared with the Albertinum next door. D takes ornament, R roof
 * metal and W glass where a helper draws them itself.
 */
export function softKit(detail: boolean, { D, R, W }: { D: Part; R: Part; W: Part }) {
  const K = makeKit(detail)
  const { ARC, fpoly, wall, cap, prism, extrude, hood, limb, finial } = K
  /** The kit's lathe, smooth over its profile as well: neighbouring rings share their corners, so sculpture reads rounder at half the bytes. */
  const lathe: typeof K.lathe = (part, cx, cy, prof, n, o = {}) => {
    const ph = o.ph ?? Math.PI / n, sx = o.sx ?? 1, sy = o.sy ?? 1, cr = Math.cos(o.rot ?? 0), sr = Math.sin(o.rot ?? 0), m = prof.length
    const seg = prof.slice(1).map(([q, z]: XY, k: number): XY => { const dr = q - prof[k][0], dz = z - prof[k][1], l = Math.hypot(dr, dz) || 1; return [dz / l, -dr / l] })
    const pn = prof.map(([q]: XY, k: number): XY => { if (q < 1e-6) return [0, k ? 1 : -1]; const a = seg[Math.max(0, k - 1)], b = seg[Math.min(m - 2, k)], x = a[0] + b[0], y = a[1] + b[1], l = Math.hypot(x, y) || 1; return [x / l, y / l] })
    const at = (k: number, i: number): V3 => { const a = ph + (2 * Math.PI * (i % n)) / n, x = prof[k][0] * Math.cos(a) * sx, y = prof[k][0] * Math.sin(a) * sy; return [cx + x * cr - y * sr, cy + x * sr + y * cr, prof[k][1]] }
    const nr = (k: number, i: number): V3 => { const a = ph + (2 * Math.PI * (i % n)) / n, x = (pn[k][0] * Math.cos(a)) / sx, y = (pn[k][0] * Math.sin(a)) / sy, l = Math.hypot(x, y, pn[k][1]) || 1; return [(x * cr - y * sr) / l, (x * sr + y * cr) / l, pn[k][1] / l] }
    for (let k = 0; k < m - 1; k++) for (let i = 0; i < n; i++) {
      if (prof[k][0] > 1e-6) part.tri(at(k, i), at(k, i + 1), at(k + 1, i + 1), undefined, undefined, undefined, [nr(k, i), nr(k, i + 1), nr(k + 1, i + 1)])
      if (prof[k + 1][0] > 1e-6) part.tri(at(k, i), at(k + 1, i + 1), at(k + 1, i), undefined, undefined, undefined, [nr(k, i), nr(k + 1, i + 1), nr(k + 1, i)])
    }
    const ring = (k: number) => Array.from({ length: n }, (_: unknown, i: number) => at(k, i))
    if (prof[m - 1][0] > 1e-6 && o.top !== false) poly(part, ring(m - 1), [0, 0, 1])
    if (prof[0][0] > 1e-6 && o.bottom) poly(part, ring(0), [0, 0, -1])
  }
  /** An ellipsoid mass, smooth. */
  const lump: typeof K.lump = (part, x, y, z, rx, ry, rz, rot = 0, n = detail ? 6 : 5, m = 3) => lathe(part, x, y, Array.from({ length: m + 1 }, (_: unknown, i: number): XY => { const a = -Math.PI / 2 + (Math.PI * i) / m; return [i % m ? Math.cos(a) : 0, z + rz * Math.sin(a)] }), n, { sx: rx, sy: ry, rot })
  /** A column turned in two pieces, shaft with its base and flaring capital, half the bytes of the kit's. */
  const column = (part: Part, cx: number, cy: number, r: number, z0: number, z1: number, o: NonNullable<Parameters<typeof K.column>[6]> & { closed?: boolean } = {}) => {
    if (!detail) { K.column(part, cx, cy, r, z0, z1, o); return }
    const ch = o.capH ?? r * 2.2, n = o.n ?? 8, k = r * 0.86
    lathe(part, cx, cy, [[r * 1.4, z0], [r * 1.05, z0 + r * 0.7], [k, z1 - ch]], n, { top: false })
    lathe(o.cap ?? part, cx, cy, [[k, z1 - ch], [r * 1.05, z1 - ch * 0.5], [r * 1.4, z1]], n, { top: !!o.closed })
  }
  /** The kit's balustrade; the Low model's plain parapet starts inside the sloping cornice. */
  const balustrade: typeof K.balustrade = (part, ln, z, h, o) => K.balustrade(part, ln, detail ? z : z - 0.3, detail ? h : h + 0.3, o)
  /** The kit's box, but small ones share their corners between faces (half the bytes) and thin plates are one quad in the Low model. */
  const fbox = (part: Part, F: Face, s0: number, s1: number, h0: number, h1: number, d0: number, d1: number, skip = '') => {
    if (!detail && d1 <= 0.16 && d1 > 0) { fpoly(part, F, [[s0, h0], [s1, h0], [s1, h1], [s0, h1]], Math.max(d1, 0.07)); return }
    if (detail && Math.min(s1 - s0, h1 - h0) > 3) { K.fbox(part, F, s0, s1, h0, h1, d0, d1, skip); return }
    const P = (i: number, j: number, k: number): V3 => F.P(i ? s1 : s0, j ? h1 : h0, k ? d1 : d0)
    const N = (i: number, j: number, k: number): V3 => { const t = skip.includes(i ? 'r' : 'l') ? 0 : i ? 0.6 : -0.6, u = skip.includes(j ? 't' : 'b') ? 0 : j ? 0.7 : -0.7, o = k ? 1 : 0.4, l = Math.hypot(t, u, o); return [(F.t[0] * t + F.o[0] * o) / l, (F.t[1] * t + F.o[1] * o) / l, u / l] }
    const Q = (c: Array<[number, number, number]>) => { const v = c.map((q: [number, number, number]) => P(...q)), n = c.map((q: [number, number, number]) => N(...q)); part.tri(v[0], v[1], v[2], undefined, undefined, undefined, [n[0], n[1], n[2]]); part.tri(v[0], v[2], v[3], undefined, undefined, undefined, [n[0], n[2], n[3]]) }
    if (!skip.includes('f')) Q([[0, 0, 1], [1, 0, 1], [1, 1, 1], [0, 1, 1]])
    if (!skip.includes('l')) Q([[0, 0, 0], [0, 0, 1], [0, 1, 1], [0, 1, 0]])
    if (!skip.includes('r')) Q([[1, 0, 1], [1, 0, 0], [1, 1, 0], [1, 1, 1]])
    if (!skip.includes('t')) Q([[0, 1, 1], [1, 1, 1], [1, 1, 0], [0, 1, 0]])
    if (!skip.includes('b')) Q([[0, 0, 0], [1, 0, 0], [1, 0, 1], [0, 0, 1]])
    if (!skip.includes('k')) K.fbox(part, F, s0, s1, h0, h1, d0, d1, 'flrtb')
  }
  /** A strip of quads between two rows of points, normals given per point so rows share them. */
  const strip = (part: Part, a: V3[], b: V3[], na: V3[], nb: V3[]) => { for (let i = 0; i < a.length - 1; i++) { part.tri(a[i], b[i], b[i + 1], undefined, undefined, undefined, [na[i], nb[i], nb[i + 1]]); part.tri(a[i], b[i + 1], a[i + 1], undefined, undefined, undefined, [na[i], nb[i + 1], na[i + 1]]) } }
  /** The kit's mitred moulding, smooth over its profile (half the bytes of flat faces). */
  const run = (part: Part, ln: XY[], prof: XY[], o: { closed?: boolean; ends?: boolean } = {}) => {
    const lines = prof.map(([d]: XY) => offsetLine(ln, d, o.closed)), n = ln.length, sn = prof.slice(1).map((q: XY, k: number): XY => { const dd = q[0] - prof[k][0], dz = q[1] - prof[k][1], l = Math.hypot(dd, dz) || 1; return [dz / l, -dd / l] })
    const pn = prof.map((_: XY, k: number): XY => { const a = sn[Math.max(0, k - 1)], b = sn[Math.min(sn.length - 1, k)], x = a[0] + b[0], y = a[1] + b[1], l = Math.hypot(x, y) || 1; return [x / l, y / l] })
    for (let i = 0; i < (o.closed ? n : n - 1); i++) { const j = (i + 1) % n, F = face(ln[i], ln[j]), nn = pn.map(([d, u]: XY): V3 => [F.o[0] * d, F.o[1] * d, u]); strip(part, prof.map((q: XY, k: number): V3 => [...lines[k][i], q[1]]), prof.map((q: XY, k: number): V3 => [...lines[k][j], q[1]]), nn, nn) }
    if (!o.closed && o.ends !== false) for (const e of [0, n - 1]) { const F = e ? face(ln[n - 2], ln[n - 1]) : face(ln[0], ln[1]); for (const t of triangulate(prof)) poly(part, t.map(([d, z]: XY) => F.P(e ? F.L : 0, z, d)), [F.t[0] * (e ? 1 : -1), F.t[1] * (e ? 1 : -1), 0]) }
  }
  const brackets = (part: Part, ln: XY[], z0: number, z1: number, d0: number, d1: number, pitch: number, w: number) => {
    if (detail) for (let i = 0; i < ln.length - 1; i++) { const F = face(ln[i], ln[i + 1]), n = Math.round(F.L / (pitch * 3.2)); for (let k = 0; k < n; k++) { const q = ((k + 0.5) * F.L) / n; fbox(part, F, q - w * 0.85, q + w * 0.85, z0, z1, d0, d1, 'kt') } }
  }
  /** Rusticated courses, taller than built so that fewer carry the effect. */
  const rustic = (part: Part, F: Face, s0: number, s1: number, z0: number, z1: number, o: { soft?: boolean; course?: number; d?: number; joint?: number } = {}) => K.rustic(part, F, s0, s1, z0, z1, { soft: true, joint: 0.18, ...o, course: (o.course ?? 1.2) * 1.55 })
  /** Arch surround: moulded and jointed round the great openings, a flat strip round the small ones and in the Low model. */
  const archBand = (part: Part, F: Face, c: number, w: number, spring: number, R: number, d: number, o: { n?: number; gap?: number } = {}) => {
    if (detail && w > 2.3 && o.gap) { K.archBand(part, F, c, w, spring, R, d, { ...o, n: Math.min(o.n ?? 8, 8) }); return }
    if (detail && w > 2.3) { // front and outer rim, the rim smooth round the bow
      const n = Math.min(o.n ?? 8, 8), row = (r: number, e: number): V3[] => Array.from({ length: n + 1 }, (_: unknown, i: number): V3 => F.P(c + r * Math.cos((Math.PI * i) / n), spring + r * Math.sin((Math.PI * i) / n), e)), N = row(0, 0).map((): V3 => F.N), out = Array.from({ length: n + 1 }, (_: unknown, i: number): V3 => { const a = (Math.PI * i) / n; return [F.t[0] * Math.cos(a), F.t[1] * Math.cos(a), Math.sin(a)] }), inn = out.map(([x, y, z]: V3): V3 => [-x, -y, -z])
      strip(part, row(w / 2, d), row(w / 2 + R, d), N, N); strip(part, row(w / 2 + R, d), row(w / 2 + R, 0), out, out); strip(part, row(w / 2, 0), row(w / 2, d), inn, inn)
      for (const g of [-1, 1]) { const a = c + g * (w / 2), b = c + g * (w / 2 + R); poly(part, [F.P(a, spring, 0), F.P(b, spring, 0), F.P(b, spring, d), F.P(a, spring, d)], [0, 0, -1]) } // the feet
      return
    }
    const n = detail ? 6 : 4, q = (r: number, i: number): V3 => F.P(c + r * Math.cos((Math.PI * i) / n), spring + r * Math.sin((Math.PI * i) / n), Math.max(0.09, detail ? d : 0.09))
    for (let i = 0; i < n; i++) poly(part, [q(w / 2, i), q(w / 2 + R, i), q(w / 2 + R, i + 1), q(w / 2, i + 1)], F.N)
  }
  /** Figures: the kit's at monumental size, turned shapes for the small ones. */
  const statue = (part: Part, x: number, y: number, z: number, h: number, dir: number, o: { pose?: 'stand' | 'raise' | 'seat'; side?: 1 | -1 } = {}) => {
    const seat = o.pose === 'seat', fx = Math.cos(dir), fy = Math.sin(dir), k = o.side ?? 1
    const at = (f: number, q: number, u: number): V3 => [x + (fx * f - fy * q * k) * h, y + (fy * f + fx * q * k) * h, z + u * h]
    if (!detail) { const p: XY[] = seat ? [[0.3, 0], [0.24, 0.46], [0.1, 0.86], [0, 0.97]] : h > 3.4 ? [[0.15, 0], [0.17, 0.74], [0.06, 0.83], [0.075, 0.92], [0, 1]] : [[0.15, 0], [0.17, 0.74], [0, 1]]; lathe(part, x, y, p.map(([q, t]: XY): XY => [q * h, z + t * h]), seat ? 5 : 4, { rot: dir, bottom: seat }); return }
    const big = h > 2.95, n = big ? 8 : 7
    const p: XY[] = seat ? [[0, 0], [0.27, 0], [0.24, 0.4], [0.12, 0.5], [0.17, 0.72], [0.045, 0.83]] : [[0.17, 0], [0.12, 0.42], [0.15, 0.6], [0.175, 0.75], [0.045, 0.84]] // robe, waist, shoulders, neck
    lathe(part, x, y, p.map(([q, t]: XY): XY => [q * h, z + t * h]), n, { rot: dir, sx: 0.8, sy: 1.08 }); lump(part, ...at(0.015, 0, 0.91), 0.068 * h, 0.06 * h, 0.09 * h, dir, 6)
    if (seat) lump(part, ...at(0.2, 0, 0.36), 0.16 * h, 0.22 * h, 0.12 * h, dir) // knees under the robe
    if (o.pose === 'raise') limb(part, at(0, 0.13, 0.76), at(0.1, 0.25, 1.06), 0.055 * h, 0.035 * h, 4); else limb(part, at(0.02, 0.17, 0.74), at(0.17, 0.1, 0.52), 0.055 * h, 0.045 * h, 4)
    if (big) { limb(part, at(0, -0.17, 0.74), at(0.05, -0.21, 0.46), 0.055 * h, 0.04 * h, 4); if (!seat) lump(part, ...at(0.06, -0.12, 0.3), 0.07 * h, 0.09 * h, 0.27 * h, dir, 5) } // the other arm, a fold of the cloak
  }
  // ---- helpers
  const rectW = (part: Part, F: Face, s0: number, s1: number, z0: number, z1: number, opens: Open[] = [], d = 0) => {
    wall(part, F, [[s0, z0], [s1, z0], [s1, z1], [s0, z1]], detail ? opens.filter((o: Open) => !o.flat) : opens, d)
    if (detail) for (const o of opens) if (o.flat && o.back) fpoly(o.back, F, o.shape, d + 0.07)
  }
  const arch = (s: number, w: number, h0: number, spring: number, depth = 0.4, back: Part = W): Open => ({ shape: archShape(s, w, h0, spring, detail && w < 2 ? 5 : ARC), depth, back })
  const sq = (s: number, w: number, h0: number, h1: number, depth = 0.35, back: Part = W): Open => ({ shape: rectShape(s, w, h0, h1), depth, back })
  const segm = (s: number, w: number, h0: number, h1: number, rise = 0.45, depth = 0.4, back: Part = W): Open => {
    const n = detail ? 4 : 2, p: XY[] = [[s - w / 2, h0], [s + w / 2, h0]]
    for (let i = 0; i <= n; i++) { const u = 1 - (2 * i) / n; p.push([s + (u * w) / 2, h1 - rise * u * u]) }
    return { shape: p, depth, back }
  }
  /** Courtyard windows: drawn flat on the wall in both models, the surround gives the relief. */
  const fl = (o: Open): Open => ({ ...o, flat: true })
  /** Walls of a closed ring, edges listed in `skip` left out. */
  const ringWalls = (part: Part, ring: XY[], z0: number, z1: number, skip: number[] = []) => orient(ring, true).forEach((a: XY, i: number, r: XY[]) => { if (!skip.includes(i)) { const F = face(a, r[(i + 1) % r.length]); rectW(part, F, 0, F.L, z0, z1) } })
  /** A roof face given by plan points and heights, seen from above. */
  const roofQ = (part: Part, q: V3[]) => poly(part, q, [0, 0, 1])
  /** A glazed panel lying `h` over a sloping quad a-b (eaves) c-d (top): u0..u1 along, v0..v1 up. */
  const skylight = (q: V3[], u0: number, u1: number, v0: number, v1: number, h = 0.08) => {
    const at = (u: number, v: number): V3 => [0, 1, 2].map((k: number) => (q[0][k] * (1 - u) + q[1][k] * u) * (1 - v) + (q[3][k] * (1 - u) + q[2][k] * u) * v + (k === 2 ? h : 0)) as V3
    roofQ(W, [at(u0, v0), at(u1, v0), at(u1, v1), at(u0, v1)])
    if (detail) { // glazing bars
      const len = Math.hypot(...([0, 1, 2].map((k: number) => at(u1, v0)[k] - at(u0, v0)[k]) as V3)), n = Math.max(2, Math.round(len / 1.5))
      for (let i = 0; i <= n; i++) { const u = u0 + ((u1 - u0) * i) / n, e = (0.07 * (u1 - u0)) / len; const l = (a: V3): V3 => [a[0], a[1], a[2] + 0.13]; roofQ(R, [l(at(u - e, v0)), l(at(u + e, v0)), l(at(u + e, v1)), l(at(u - e, v1))]) }
    }
  }
  const P2 = (F: Face, s: number, d: number): XY => { const p = F.P(s, 0, d); return [p[0], p[1]] }
  const line = (F: Face, pts: XY[]): XY[] => pts.map(([s, d]: XY) => P2(F, s, d))
  const outA = (F: Face) => Math.atan2(F.o[1], F.o[0])
  /** Cornice profile z0..z1 standing `d` out. */
  const cor = (z0: number, z1: number, d: number, inn = 0.3): XY[] => detail
    ? [[-0.02, z0], [0.16, z0 + (z1 - z0) * 0.35], [d, z0 + (z1 - z0) * 0.62], [d, z1], [-inn, z1]]
    : [[-0.02, z0], [d, z0 + (z1 - z0) * 0.75], [-inn, z1]]
  const bandP = (z0: number, z1: number, d: number): XY[] => [[-0.02, z0], [d, z0], [d, z1], [-0.02, z1]]
  /** A thin plate over a 3D outline, both faces and rim (wings). */
  const plate = (part: Part, pts: V3[], t: V3) => {
    const a = pts.map((p: V3): V3 => [p[0] + t[0], p[1] + t[1], p[2] + t[2]]), b = pts.map((p: V3): V3 => [p[0] - t[0], p[1] - t[1], p[2] - t[2]])
    const c: V3 = [0, 1, 2].map((k: number) => pts.reduce((s: number, p: V3) => s + p[k], 0) / pts.length) as V3
    const cr = (u: V3, v: V3): V3 => [u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]], dot = (u: V3, v: V3) => u[0] * v[0] + u[1] * v[1] + u[2] * v[2], sub = (u: V3, v: V3): V3 => [u[0] - v[0], u[1] - v[1], u[2] - v[2]]
    const turn = Math.sign(pts.reduce((s: number, p: V3, i: number) => s + dot(cr(sub(p, c), sub(pts[(i + 1) % pts.length], c)), t), 0))
    const k = pts.length - 1; for (let i = 0; i < k - 1; i++) { const m = cr(sub(pts[i], pts[k]), sub(pts[i + 1], pts[k])).map((q: number) => q * turn) as V3; poly(part, [a[k], a[i], a[i + 1]], m); poly(part, [b[k], b[i], b[i + 1]], [-m[0], -m[1], -m[2]]) } // fanned from the last point, the notch at the shoulder
    a.forEach((p: V3, i: number) => { const j = (i + 1) % a.length, m = cr(sub(pts[j], pts[i]), t).map((q: number) => q * turn) as V3; poly(part, [p, a[j], b[j], b[i]], m) })
  }
  /** A pair of raised wings on a figure h tall at p facing dir. */
  const wings = (part: Part, x: number, y: number, z: number, h: number, dir: number, u0: number, up: number) => {
    const fx = Math.cos(dir), fy = Math.sin(dir), at = (f: number, r: number, u: number): V3 => [x + (fx * f - fy * r) * h, y + (fy * f + fx * r) * h, z + u * h]
    for (const g of [-1, 1]) {
      const pts = [at(-0.06, 0.06 * g, u0), at(-0.2, 0.2 * g, u0 - 0.12), at(-0.38, 0.34 * g, u0 + 0.12), at(-0.42, 0.42 * g, u0 + up), at(-0.24, 0.27 * g, u0 + up * 0.72), at(-0.1, 0.12 * g, u0 + 0.16)]
      plate(part, detail ? pts : [pts[0], pts[2], pts[3]], [(fx * 0.66 - fy * 0.75 * g) * 0.05, (fy * 0.66 + fx * 0.75 * g) * 0.05, 0])
    }
  }
  /** A lion-head or palmette block standing on a cornice, front on the face. */
  const palmette = (F: Face, s: number, d: number, z: number, h: number, part: Part = D) => {
    const w = h * 0.42
    if (!detail) { fbox(part, F, s - w * 0.8, s + w * 0.8, z - 0.05, z + h * 0.92, d - 0.35, d, 'b'); return }
    const pts: XY[] = [[s - w * 0.62, z], [s + w * 0.62, z], [s + w * 0.62, z + h * 0.24], ...Array.from({ length: 6 }, (_: unknown, i: number): XY => { const a = -0.35 + ((Math.PI + 0.7) * i) / 5; return [s + w * Math.cos(a), z + h * 0.6 + h * 0.4 * Math.sin(a)] }), [s - w * 0.62, z + h * 0.24]]
    extrude(part, F, pts, d - 0.35, d)
  }

  /** A ring of flat facets round c between radii/heights in prof, from angle a0 to a1 (degrees). `round` smooths it. */
  const rev = (part: Part, c: XY, prof: XY[], n: number, a0 = 0, a1 = 360, round = true) => {
    for (let k = 0; k < prof.length - 1; k++) for (let i = 0; i < n; i++) {
      const [r0, z0] = prof[k], [r1, z1] = prof[k + 1], A = a0 + ((a1 - a0) * i) / n, C = a0 + ((a1 - a0) * (i + 1)) / n
      const p = (r: number, a: number, z: number): V3 => [c[0] + r * Math.cos(rad(a)), c[1] + r * Math.sin(rad(a)), z]
      const l = Math.hypot(r1 - r0, z1 - z0) || 1, nn = (a: number): V3 => [((z1 - z0) / l) * Math.cos(rad(a)), ((z1 - z0) / l) * Math.sin(rad(a)), -(r1 - r0) / l]
      const q = [p(r0, A, z0), p(r0, C, z0), p(r1, C, z1), p(r1, A, z1)]
      if (!round) { poly(part, q.filter((v: V3, j: number) => j < 2 || r1 > 1e-6 || j === 2), nn((A + C) / 2)); continue }
      if (r0 > 1e-6) part.tri(q[0], q[1], q[2], undefined, undefined, undefined, [nn(A), nn(C), nn(C)])
      if (r1 > 1e-6) part.tri(q[0], q[2], q[3], undefined, undefined, undefined, [nn(A), nn(C), nn(A)])
    }
  }
  const arcPts = (c: XY, r: number, a0: number, a1: number, n: number): XY[] => Array.from({ length: n + 1 }, (_: unknown, i: number) => pol(c, r, a0 + ((a1 - a0) * i) / n))
  /** Rusticated old stone on a face, cheap in the Low model. */
  const rust = (F: Face, s0: number, s1: number, z0: number, z1: number, course = 1.15) => { if (s1 - s0 > 0.1) { if (detail) rustic(D, F, s0, s1, z0, z1, { soft: true, course, d: 0.1, joint: 0.14 }) } }
  /** A window with a cross of bars. */
  const bars = (F: Face, c: number, w: number, z0: number, z1: number, tr: number, depth = 0.35) => { if (detail) { fpoly(D, F, rectShape(c, 0.12, z0, z1), 0.07 - depth); fpoly(D, F, rectShape(c, w, tr, tr + 0.14), 0.13 - depth) } }

  function loftR(part: Part, r: { x0: number; x1: number; y0: number; y1: number }, z0: number, z1: number, ins: { w: number; e: number; s: number; n: number }): XY[] {
    const o: V3[] = [[r.x0, r.y0, z0], [r.x1, r.y0, z0], [r.x1, r.y1, z0], [r.x0, r.y1, z0]], t: V3[] = [[r.x0 + ins.w, r.y0 + ins.s, z1], [r.x1 - ins.e, r.y0 + ins.s, z1], [r.x1 - ins.e, r.y1 - ins.n, z1], [r.x0 + ins.w, r.y1 - ins.n, z1]]
    for (let i = 0; i < 4; i++) roofQ(part, [o[i], o[(i + 1) % 4], t[(i + 1) % 4], t[i]].filter((p: V3, k: number, a: V3[]) => { const q = a[(k + 3) % 4]; return Math.hypot(p[0] - q[0], p[1] - q[1], p[2] - q[2]) > 1e-6 }))
    return t.map((p: V3): XY => [p[0], p[1]])
  }
  return { K, ARC, fpoly, wall, cap, prism, extrude, lathe, column, hood, balustrade, lump, limb, finial, fbox, strip, run, brackets, rustic, archBand, statue, rectW, arch, sq, segm, fl, ringWalls, roofQ, skylight, P2, line, outA, cor, bandP, plate, wings, palmette, rev, arcPts, rust, bars, loftR }
}

export function buildKunstakademie(detail: boolean, log = false) {
  /** S pale sandstone, D old dark stone and sculpture, R zinc, W glass, B brick, G gold */
  const S = new Part(), D = new Part(), R = new Part(), W = new Part(), B = new Part(), G = new Part()
  const all = [S, D, R, W, B, G]
  let last = 0
  const mark = (n: string) => { const t = all.reduce((s: number, p: Part) => s + p.triangles, 0); if (log) console.log(`  ${n}: ${t - last}`); last = t }
  const { fpoly, wall, cap, prism, extrude, lathe, column, hood, balustrade, lump, limb, finial, fbox, strip, run, brackets, rustic, archBand, statue, rectW, arch, sq, segm, fl, ringWalls, roofQ, skylight, P2, line, outA, cor, bandP, plate, wings, palmette, rev, arcPts, rust, bars, loftR } = softKit(detail, { D, R, W })

  // ---- stone: one sandstone, blackened in small clusters of courses
  let seed = 7
  const rnd = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647 }
  const off = (F: Face, d: number): Face => ({ ...F, P: (q: number, h: number, e = 0): V3 => F.P(q, h, e + d) } as Face)
  /** Dark stones before a wall, in clusters of two to four courses that shift sideways, never a stack. `p` = how often one starts. */
  const mott = (F: Face, s0: number, s1: number, z0: number, z1: number, p: number, d = 0, course = detail ? 0.8 : 1.1) => {
    const n = Math.max(1, Math.round((z1 - z0) / course)), c = (z1 - z0) / n, L = s1 - s0, river = F.o[1] > 0.3 && F.P(0, 0)[1] > 20, start = river ? (detail ? 0.94 : 0.12) : detail ? 0.11 : 0.02, spread = river ? (detail ? 0.74 : 0.6) : detail ? 0.6 : 0.5; let on = 0, x = 0 // the terrace front is the blackest side
    for (let k = 0; k < n; k++) {
      if (rnd() >= (on === 0 ? p * start : on < 4 ? spread : 0)) { on = 0; continue }
      const l = Math.min(L, course * (1.0 + 1.7 * rnd())), free = L - l
      x = on ? Math.max(0, Math.min(free, x + (rnd() - 0.5) * 1.8 * course)) : rnd() < 0.5 ? free * rnd() : rnd() < 0.5 ? 0 : free; on++
      fpoly(D, F, [[s0 + x, z0 + k * c], [s0 + x + l, z0 + k * c], [s0 + x + l, z0 + (k + 1) * c], [s0 + x, z0 + (k + 1) * c]], d + 0.065)
    }
  }
  /** Rusticated honey stone of the upper storeys with some blackened courses; the Low model keeps the dark stones only. */
  const rustU = (F: Face, s0: number, s1: number, z0: number, z1: number, course: number, p: number) => {
    if (s1 - s0 < 0.1) return
    if (!detail) { mott(F, s0 + 0.1, s1 - 0.1, z0, z1, p); return }
    rustic(S, F, s0, s1, z0, z1, { soft: true, course, d: 0.1, joint: 0.14 }); const n = Math.max(1, Math.round((z1 - z0) / (course * 1.55))); mott(F, s0 + 0.3, s1 - 0.3, z0 + 0.07, z1 - 0.07, p, 0.08, (z1 - z0) / n / 2)
  }
  /** The dark ground floor; in the Low model it stands a hand proud and the wall above starts behind it, so no seam shows. */
  const pr = detail ? 0 : 0.06
  const ledge = (F: Face, s0: number, s1: number, z: number, d: number) => poly(D, [F.P(s0, z, d), F.P(s1, z, d), F.P(s1, z, -0.05), F.P(s0, z, -0.05)], [0, 0, 1])
  const baseW = (F: Face, s0: number, s1: number, z1: number, opens: Open[] = []) => { rectW(D, F, s0 - pr, s1 + pr, 0, z1, opens, pr); if (pr) ledge(F, s0 - pr, s1 + pr, z1, pr) }
  const SB = detail ? SF.base : SF.base - 0.25, UP = detail ? 0.1 : 0.25, SC = SF.cor + UP, NC = NF.cor + UP, SA = SF.att + UP, PC = PV.cor + (detail ? UP : 0), NT = NF.top - (detail ? 0.1 : 0.3), SU = SF.top - (detail ? 0.15 : 0.3) // walls run on behind plinth and cornice
  /** The two ends of a skylight, and its top and foot, closed down to the roof; `glaze` draws the skylight too. */
  const cheeks = (q: V3[], u0: number, u1: number, v0: number, v1: number) => {
    if (!detail) return
    const at = (u: number, v: number, h: number): V3 => [0, 1, 2].map((k: number) => (q[0][k] * (1 - u) + q[1][k] * u) * (1 - v) + (q[3][k] * (1 - u) + q[2][k] * u) * v + (k === 2 ? h : 0)) as V3, D: XY = [q[3][0] - q[0][0], q[3][1] - q[0][1]], e = (0.07 * (u1 - u0)) / Math.hypot(...([0, 1, 2].map((k: number) => at(u1, v0, 0)[k] - at(u0, v0, 0)[k]) as V3)), T: XY = [q[1][0] - q[0][0], q[1][1] - q[0][1]]
    for (const [c, g] of [[u0, -1], [u1, 1]]) for (const [u, s, h] of [[c + e * g, 1, 0], [c, -1, 0.12]]) poly(R, [at(u, v0, h), at(u, v0, 0.25), at(u, v1, 0.25), at(u, v1, h)], [T[0] * g * s, T[1] * g * s, 0]) // outer side, and what shows of the inner one above the glass
    for (const [v, g] of [[v0, -1], [v1, 1]]) poly(R, [at(u0 - e, v, 0), at(u1 + e, v, 0), at(u1 + e, v, 0.12), at(u0 - e, v, 0.12)], [D[0] * g, D[1] * g, 0])
  }
  const glaze = (q: V3[], u0: number, u1: number, v0: number, v1: number) => { skylight(q, u0, u1, v0, v1, 0.12); cheeks(q, u0, u1, v0, v1) }
  /** A sloping coping, its upper face (from the second point to the third) covered with metal. */
  const rake = (F: Face, pts: XY[], d0: number, d1: number) => {
    fpoly(S, F, pts, d1); fpoly(S, F, pts, d0, -1); const r = orient(pts, true)
    r.forEach((p: XY, i: number) => { const q = r[(i + 1) % r.length], ds = q[0] - p[0], dh = q[1] - p[1]; poly([p, q].every((v: XY) => v === pts[1] || v === pts[2]) ? R : S, [F.P(p[0], p[1], d0), F.P(q[0], q[1], d0), F.P(q[0], q[1], d1), F.P(p[0], p[1], d1)], [dh * F.t[0], dh * F.t[1], -ds]) })
  }

  // ================= the terrace front =================
  /** One bay of the long wings between s0 and s1: arched ground floor window, tall upper window between columns. */
  function bay(F: Face, s0: number, s1: number, c: number) {
    rectW(S, F, s0, s1, 0, NF.str, [segm(c, 2.3, 9.2, 12.8)])
    rectW(S, F, s0, s1, NF.str, NC, [sq(c, 2.4, 15.2, 19.3)])
    for (const g of [-1, 1]) {
      fbox(S, F, c + g * 1.45 - 0.25, c + g * 1.45 + 0.25, 9.05, 12.6, 0, 0.18, 'kb')
      fbox(S, F, c + g * 1.6 - 0.24, c + g * 1.6 + 0.24, 15.2, 18.9, 0, 0.36, 'ktb'); fbox(S, F, c + g * 1.6 - 0.34, c + g * 1.6 + 0.34, 18.85, 19.3, 0, 0.44, 'k')
      fbox(S, F, c + g * 1.6 - 0.36, c + g * 1.6 + 0.36, 14.75, 15.2, 0, 0.5, 'k')
    }
    extrude(S, F, [[c - 1.85, 12.95], [c + 1.85, 12.95], [c + 1.5, 13.3], [c, 13.55], [c - 1.5, 13.3]], 0, 0.36, { back: false })
    fbox(D, F, c - 0.26, c + 0.26, 12.6, 13.75, 0, 0.5, 'k')
    fbox(D, F, c - 1.85, c + 1.85, 8.7, 9.05, 0, 0.4, 'k')
    fbox(D, F, c - 1.6, c + 1.6, 19.5, 19.95, 0, 0.1, 'k') // the name plates
    bars(F, c, 2.3, 9.2, 12.75, 11.2, 0.4); bars(F, c, 2.4, 15.2, 19.3, 17.8)
  }
  for (const side of [-1, 1]) {
    const x0 = side < 0 ? -48.4 : -10.35, x1 = side < 0 ? -23.75 : 14.05, F = face([x1, 33], [x0, 33]), L = F.L
    const P = (side < 0 ? [-30.15, -36.4, -43.1] : [9, 2.3, -3.95]).map((x: number) => x1 - x) // piers at the OSM outline's bumps
    const ed = [0, ...P, L]
    const mid = (i: number) => (i === 0 ? P[0] / 2 - 0.25 : i === 3 ? (P[2] + L) / 2 + 0.25 : (P[i - 1] + P[i]) / 2)
    if (detail) for (let i = 0; i < 4; i++) bay(F, ed[i], ed[i + 1], mid(i)); else rectW(S, F, 0, L, 0, NC, [0, 1, 2, 3].flatMap((i: number) => [segm(mid(i), 2.5, 9.2, 12.9), sq(mid(i), 2.9, 15.2, 19.3)]))
    for (const s of P) {
      if (detail) fbox(D, F, s - 0.95, s + 0.95, 0, 9.0, 0, 0.55, 'kb')
      fbox(S, F, s - 0.8, s + 0.8, detail ? 9.0 : 0, detail ? NF.cor + 0.42 : NC, 0, 0.32, 'ktb'); mott(F, s - 0.72, s + 0.72, 9.2, 19.8, 0.8, 0.32)
      if (detail) palmette(F, s, 0.35, NF.top, 1.35)
    }
    if (detail) { run(D, line(F, [[0, 0], [L, 0]]), bandP(NF.str, 14.4, 0.22), { ends: false }); fbox(D, F, 0, L, 0, 8.3, 0, 0.14, 'kblr') }
    run(S, line(F, [[0, 0], [L, 0]]), cor(NF.cor, NF.top, 0.85), { ends: false })
    brackets(S, line(F, [[0, 0], [L, 0]]), NF.cor + 0.2, NF.cor + 0.5, 0.15, 0.6, 1.0, 0.4)
    for (let i = 0; i < 4; i++) fbox(G, F, ed[i] + (i ? 0.75 : 0.35), ed[i + 1] - (i < 3 ? 0.75 : 0.35), detail ? NF.top : NF.top - 0.12, NF.top + 0.5, detail ? 0.1 : 0, detail ? 0.4 : 0.16, detail ? 'b' : 'kb') // the gilded strip
    // mansard with skylights; in the Low model its foot dips behind the cornice, which has no lid there
    const LAP = detail ? -0.05 : -0.25, xw = side < 0 ? x0 : x0 - 0.25, xe = side < 0 ? x1 + 0.25 : x1 // its ends run on into the centre's attic
    const q: V3[] = [[x1, 32.75, NF.top + LAP], [x0, 32.75, NF.top + LAP], [x0, 30, 25.8], [x1, 30, 25.8]]
    roofQ(R, [[xe, 32.75, NF.top + LAP], [xw, 32.75, NF.top + LAP], [xw, 30, 25.8], [xe, 30, 25.8]])
    roofQ(R, [[xe, 30, 25.8], [xw, 30, 25.8], [xw, 25, NF.ridge], [xe, 25, NF.ridge]])
    for (let i = 0; i < 4; i++) { const c = (ed[i] + ed[i + 1]) / 2; skylight(q, (c - 1.2) / L, (c + 1.2) / L, 0.35, 0.85, 0.12) }
    if (detail) { // the cresting
      const C = face([x1, 30], [x0, 30]); fbox(D, C, 0.2, L - 0.2, 25.85, 26.0, -0.06, 0.06); fbox(D, C, 0.2, L - 0.2, 26.35, 26.45, -0.05, 0.05)
      for (let s = 0.6; s < L; s += 1.9) fbox(D, C, s - 0.13, s + 0.13, 25.98, 26.85, -0.05, 0.05, 'b')
    }
  }
  mark('terrace wings')

  /** The gilded seated genius on a corner pavilion. */
  const genius = (x: number, y: number, z: number, h: number, dir: number) => {
    statue(G, x, y, z, h * 0.8, dir, { pose: 'seat' }); wings(G, x, y, z, h, dir, 0.55, 0.45)
    const fx = Math.cos(dir), fy = Math.sin(dir)
    if (detail) limb(G, [x + fx * 0.25 - fy * 0.35, y + fy * 0.25 + fx * 0.35, z + h * 0.56], [x + fx * 1.3 - fy * 0.7, y + fy * 1.3 + fx * 0.7, z + h * 0.72], 0.16, 0.1)
    if (detail) limb(G, [x + fx * 1.3 - fy * 0.7, y + fy * 1.3 + fx * 0.7, z + h * 0.6], [x + fx * 1.35 - fy * 0.75, y + fy * 1.35 + fx * 0.75, z + h * 0.98], 0.08, 0.1); if (detail) lump(G, x + fx * 1.35 - fy * 0.75, y + fy * 1.35 + fx * 0.75, z + h * 1.0, 0.17, 0.17, 0.24)
  }
  for (const side of [-1, 1]) {
    const cx = side < 0 ? -55 : 20.65, hw = 6.6, x0 = cx - hw, x1 = cx + hw, y0 = 19.2, y1 = 34.5, F = face([x1, y1], [x0, y1]), c = hw
    // main storeys
    if (detail) { rectW(S, F, c - 2.9, c + 2.9, 0, NF.str, [segm(c, 2.5, 9.2, 12.8)]); rectW(S, F, c - 2.9, c + 2.9, NF.str, NC, [sq(c, 2.9, 15.2, 19.3)]) }
    else rectW(S, F, c - 2.9, c + 2.9, 0, NC, [segm(c, 2.6, 9.2, 12.8), sq(c, 3.1, 15.2, 19.3)])
    for (const g of [-1, 1]) {
      const a = g < 0 ? 0 : c + 2.9, b = g < 0 ? c - 2.9 : 2 * hw
      rectW(S, F, a, b, 0, NC); rustU(F, a, b, 9.0, 19.6, 1.35, 0.8)
      const s = c + g * 4.6
      fbox(D, F, s - 1.0, s + 1.0, 0, 9.3, 0, 1.25, 'kb')
      const p = F.P(s, 0, 0.62); column(S, p[0], p[1], 0.55, 9.3, NF.cor, { capH: 1.35, rot: 0, cap: S })
      fbox(S, F, s - 0.95, s + 0.95, NF.cor, NF.top, 0, 1.42, 'k')
      if (detail) {
        fbox(S, F, c + g * 1.6 - 0.28, c + g * 1.6 + 0.28, 9.05, 12.6, 0, 0.2, 'kb')
        const w = F.P(c + g * 1.95, 0, 0.16); column(S, w[0], w[1], 0.28, 15.2, 19.3, { n: 6, capH: 0.45, closed: true }); fbox(S, F, c + g * 1.95 - 0.4, c + g * 1.95 + 0.4, 14.6, 15.2, 0, 0.55, 'k')
        bars(F, c + g * 0.5, 0.9, 15.2, 19.3, 17.8)
        bars(F, c + g * 0.4, 0.8, 9.2, 12.6, 11.2, 0.4)
      }
      // upper storey: statues before pilasters
      fbox(D, F, s - 1.3, s + 1.3, NF.top - 0.3, 22.6, 0, 1.0, 'kb'); statue(D, ...P2(F, s, 0.45), 22.6, 3.1, outA(F))
      if (detail) fbox(S, F, s - 1.35, s + 1.35, 21.9, PV.cor + 0.3, 0, 0.18, 'ktb')
      if (detail) palmette(F, s + g * 0.7, 0.4, PV.top, 1.6)
    }
    if (detail) { extrude(S, F, [[c - 2.1, 12.95], [c + 2.1, 12.95], [c + 1.7, 13.3], [c, 13.6], [c - 1.7, 13.3]], 0, 0.4, { back: false }); fbox(S, F, c - 2.1, c + 2.1, 8.7, 9.05, 0, 0.45, 'k'); fbox(D, F, c - 0.6, c + 0.6, 7.3, 8, 0, 0.09, 'k'); fbox(D, F, c - 1.9, c + 1.9, 19.5, 19.95, 0, 0.12, 'k') }
    rectW(S, F, 0, 2 * hw, NT, PC, [arch(c, 4.2, 22.0, 24.6, 0.6)]); for (const g of [0, 1]) mott(F, g * (2 * hw - 1.7) + 0.1, g * (2 * hw - 1.7) + 1.6, 21.4, 28, 0.7)
    archBand(S, F, c, 4.2, 24.6, 0.6, 0.35, { n: detail ? 9 : 5 })
    if (detail) { for (const g of [-1, 1]) { fbox(S, F, c + g * 2.45 - 0.35, c + g * 2.45 + 0.35, 22, 24.6, 0, 0.35, 'kb'); fpoly(D, F, rectShape(c + g * 0.7, 0.12, 22, 26.5), -0.5) } fpoly(D, F, rectShape(c, 4.2, 24.5, 24.65), -0.44); for (const g of [-1, 1]) lump(D, ...P2(F, c + g * 1.6, 0.3), 27.4, 0.9, 0.35, 0.5, Math.atan2(F.t[1], F.t[0])) }
    // sides and rear
    const E = face([x1, y0], [x1, y1]), Wt = face([x0, y1], [x0, y0]), O = side < 0 ? Wt : E, I = side < 0 ? E : Wt
    for (const V of [O, I]) {
      const front = (s: number) => (V === E ? s : V.L - s), mid = V.L / 2
      if (V === O) {
        rectW(S, V, 0, V.L, 0, NC); fbox(D, V, 0, V.L, 0, 8.3, 0, detail ? 0.12 : 0.17, 'kb')
        fbox(S, V, mid - 3.6, mid + 3.6, 15.2, NF.cor, 0, 0.12, 'kb')
        if (detail) { rustU(V, 0, mid - 3.7, 14.9, 19.6, 1.15, 0.6); rustU(V, mid + 3.7, V.L, 14.9, 19.6, 1.15, 0.6); fbox(S, V, mid - 1.3, mid + 1.3, 15.6, 19.4, 0.12, 0.35, 'k'); hood(S, V, mid, 3, 19.3, 0.45, 0.6); fpoly(D, V, archShape(mid, 1.5, 16.2, 18.2, 8), 0.42); statue(D, ...P2(V, mid, 0.55), 16.2, 2.1, outA(V)) ; fbox(S, V, mid - 0.7, mid + 0.7, 15.7, 16.2, 0.35, 0.95, 'k') }
      } else for (const [a, b] of [[front(V.L), front(13.2)], [front(0.9), front(0)]]) rectW(S, V, Math.min(a, b), Math.max(a, b), 0, NC)
      rectW(S, V, 0, V.L, NT, PC, [sq(mid, 1.6, 22.9, 25.4, 0.3)]); mott(V, 0.1, 1.2, 21.4, 28, 0.6); mott(V, V.L - 1.2, V.L - 0.1, 21.4, 28, 0.6)
      if (detail) for (const g of [-1, 1]) fbox(S, V, mid + g * 2.9 - 1.6, mid + g * 2.9 + 1.6, 23.9, 27.3, 0, 0.12, 'k')
      if (detail) { hood(S, V, mid, 2.6, 25.5, 0.6, 0.45); fbox(S, V, mid - 1.2, mid + 1.2, 22.55, 22.9, 0, 0.35, 'k'); for (const g of [-1, 1]) { fbox(S, V, mid + g * 1.02 - 0.2, mid + g * 1.02 + 0.2, 22.9, 25.5, 0, 0.22, 'ktb'); lump(D, ...P2(V, mid + g * 5.9, 0.12), 25.6, 0.75, 0.3, 1.1, Math.atan2(V.t[1], V.t[0])) } }
    }
    const Q = face([x0, y0], [x1, y0])
    rectW(B, Q, 0, 2 * hw, 0, 15.6); rectW(B, Q, 0, 2 * hw, 15.6, NC, [-3.6, 0, 3.6].map((d: number) => arch(c + d, 1.9, 16.0, 18.3)))
    rectW(B, Q, 0, 2 * hw, NT, PC, [-3.6, 0, 3.6].map((d: number) => arch(c + d, 1.8, 22.6, 25.0)))
    for (const [z0, z1] of detail ? [[14.9, 15.5], [22.0, 22.4], [27.0, 27.4]] : []) fbox(S, Q, 0, 2 * hw, z0, z1, 0, 0.15, 'klr')
    if (detail) for (const d of [-3.6, 0, 3.6]) { archBand(S, Q, c + d, 1.9, 18.3, 0.35, 0.14, { n: 6 }); archBand(S, Q, c + d, 1.8, 25.0, 0.35, 0.14, { n: 6 }); bars(Q, c + d, 1.7, 16.0, 19.1, 18.2, 0.4); bars(Q, c + d, 1.6, 22.6, 25.8, 24.9, 0.4) }
    if (detail) for (const g of [0, 1]) fbox(S, Q, g * (2 * hw - 0.9), g * (2 * hw - 0.9) + 0.9, 14.9, PV.cor + 0.32, 0, 0.2, 'ktb')
    const ring: XY[] = [[x0, y0], [x1, y0], [x1, y1], [x0, y1]]
    run(S, ring, cor(NF.cor, NF.top, 0.9), { closed: true })
    run(S, ring, cor(PV.cor, PV.top, 0.95), { closed: true })
    brackets(S, [ring[1], ring[2], ring[3], ring[0]], PV.cor + 0.12, PV.cor + 0.45, 0.15, 0.65, 0.9, 0.35); brackets(S, [ring[2], ring[3]], NF.cor + 0.12, NF.cor + 0.5, 0.15, 0.65, 0.9, 0.35)
    // gables front and rear, roof, lantern, genius
    extrude(S, F, [[c - 3.5, PV.top - 0.1], [c + 3.5, PV.top - 0.1], [c + 3.1, 29.4], [c, 30.7], [c - 3.1, 29.4]], -1.2, 0.8)
    extrude(B, Q, [[c - 3.2, PV.top - 0.1], [c + 3.2, PV.top - 0.1], [c, 30.7]], -1.4, 0.2); if (detail) for (const g of [-1, 1]) extrude(S, Q, [[c + g * 3.7, 29.0], [c + g * 3.7, 29.45], [c, 31.15], [c, 30.7]], -1.4, 0.55)
    fbox(S, F, c - 0.75, c + 0.75, 30.2, 31.3, -1.1, 0.35, 'b')
    genius(...P2(F, c, -0.4), 31.3, 3.9, Math.PI / 2)
    const lt = loftR(R, { x0: x0 + 0.25, x1: x1 - 0.25, y0: y0 + 0.25, y1: y1 - 0.25 }, PV.top - (detail ? 0.01 : -0.02), 31.5, { w: 4.65, e: 4.65, s: 4.2, n: 4.0 })
    prism(R, lt, 31.5, 33.7, { top: null })
    const lc = [cx - 2.35, cx + 2.35, lt[0][1] - 0.45, lt[2][1] + 0.45]
    if (detail) prism(R, [[lc[0], lc[2]], [lc[1], lc[2]], [lc[1], lc[3]], [lc[0], lc[3]]], 33.7, 34.05, { bottom: true, top: null })
    if (detail) loftR(R, { x0: lc[0], x1: lc[1], y0: lc[2], y1: lc[3] }, 34.05, 34.75, { w: 2.35, e: 2.35, s: 2.2, n: 2.2 })
    else loftR(R, { x0: lt[0][0], x1: lt[1][0], y0: lt[0][1], y1: lt[2][1] }, 33.7, 34.7, { w: (lt[1][0] - lt[0][0]) / 2, e: (lt[1][0] - lt[0][0]) / 2, s: 2, n: 2 })
    if (detail) lt.forEach((a: XY, i: number) => { const V = face(a, lt[(i + 1) % 4]), n = detail ? (V.L > 5 ? 3 : 2) : 1; for (let k = 0; k < n; k++) fbox(W, V, ((k + 0.5) * V.L) / n - (V.L / n) * 0.36, ((k + 0.5) * V.L) / n + (V.L / n) * 0.36, 32.1, 33.4, 0, 0.07, 'k') })
    if (detail) for (const g of [-1, 1]) finial(R, cx, (lc[2] + lc[3]) / 2 + g * 1.6, 34.65, 0.9, 'ball')
  }
  mark('corner pavilions')

  // ---- the centre: coupled columns, portal, attic with the arms, glazed octagon
  {
    const x0 = AX - 6.7, x1 = AX + 6.7, F = face([x1, 36.4], [x0, 36.4]), c = 6.7
    rectW(S, F, c - 3.35, c + 3.35, 0, NF.str, [arch(c, 2.9, 7.3, 10.6, 0.9, B)])
    rectW(S, F, c - 3.35, c + 3.35, NF.str, NC, detail ? [-1.95, 0, 1.95].map((d: number) => sq(c + d, 1.5, 15.3, 19.2)) : [sq(c, 5.3, 15.3, 19.2)])
    archBand(S, F, c, 2.9, 10.6, 0.75, 0.4, { n: detail ? 10 : 5 })
    if (detail) {
      for (const d of [-0.98, 0.98]) { const p = F.P(c + d, 0, 0.1); column(S, p[0], p[1], 0.24, 15.17, 19.2, { n: 6, capH: 0.4, closed: true }) }
      fbox(S, F, c - 3.2, c + 3.2, 14.6, 15.2, 0, 0.45, 'k')
      lump(D, ...P2(F, c, 0.45), 12.6, 0.5, 0.4, 0.75); for (const g of [-1, 1]) { fbox(S, F, c + g * 1.8 - 0.33, c + g * 1.8 + 0.33, 7.3, 10.6, 0, 0.4, 'kb'); statue(D, ...P2(F, c + g * 2.55, 0.3), 11.3, 2.2, outA(F), { side: g as 1 | -1 }) ; fbox(S, F, c + g * 2.55 - 0.55, c + g * 2.55 + 0.55, 10.7, 11.3, 0, 0.6, 'k') }
      fpoly(W, F, archShape(c, 2.5, 10.7, 10.75, 8), -0.8); fpoly(D, F, rectShape(c, 0.12, 7.3, 10.6), -0.82); for (const d of [-1.95, 0, 1.95]) bars(F, c + d, 1.5, 15.3, 19.2, 17.8)
      for (const [d, z] of [[2.0, 7.3], [2.5, 7.12]] as XY[]) fbox(D, F, c - 2.6, c + 2.6, 0, z, 0, d, 'kb')
    } else fbox(D, F, c - 2.6, c + 2.6, 0, 7.3, 0, 2.0, 'kb')
    for (const g of [-1, 1]) {
      const a = g < 0 ? 0 : c + 3.35, s = c + g * 5.05
      rectW(S, F, a, a + 3.35, 0, NC); fbox(D, F, s - 1.65, s + 1.65, 0, 9.4, 0, 1.6, detail ? 'kbt' : 'kb')
      if (detail) fbox(D, F, s - 1.75, s + 1.75, 9.1, 9.45, 0, 1.7, 'k')
      for (const e of [-0.85, 0.85]) { const p = F.P(s + e, 0, 0.85); column(S, p[0], p[1], 0.58, 9.4, NF.cor, { n: detail ? 7 : 4, cap: S, capH: 1.5, closed: true }) }
      fbox(D, F, s - 1.6, s + 1.6, NF.top, 21.8, 0, 1.5, 'kb')
      if (detail) for (const e of [-0.8, 0.8]) statue(D, ...P2(F, s + e, 0.75), 21.8, 2.2, outA(F) + e * 0.4, { pose: 'seat', side: (e > 0 ? 1 : -1) as 1 | -1 })
      for (const e of detail ? [-0.95, 0.95] : [0]) statue(D, ...P2(F, s + e, -0.9), 26.7, 2.9, outA(F), { side: (e > 0 ? 1 : -1) as 1 | -1 })
      const V = g < 0 ? face([x1, 33], [x1, 36.4]) : face([x0, 36.4], [x0, 33]); rectW(S, V, 0, 3.4, 0, NC); rustU(V, 0.1, 3.3, 7.4, 19.6, 1.35, 0.7)
    }
    // entablature breaking forward over the pairs
    const brk = line(F, [[0, -3.7], [0, 1.45], [3.35, 1.45], [3.35, 0], [2 * c - 3.35, 0], [2 * c - 3.35, 1.45], [2 * c, 1.45], [2 * c, -3.7]])
    run(S, brk, cor(NF.cor, NF.top, 0.85), { ends: false })
    for (const g of [0, 1]) { const a = g * (2 * c - 3.35); cap(S, line(F, [[a, 0], [a + 3.35, 0], [a + 3.35, 1.45], [a, 1.45]]), NF.cor, false); cap(S, line(F, [[a, -0.2], [a + 3.35, -0.2], [a + 3.35, 1.45], [a, 1.45]]), NF.top - 0.02) }
    brackets(S, brk, NF.cor + 0.15, NF.cor + 0.5, 0.15, 0.6, 1.0, 0.4)
    roofQ(R, [[-23.8, 25, NF.ridge], [-10.3, 25, NF.ridge], [-10.3, 28.9, 26.05], [-23.8, 28.9, 26.05]])
    // attic
    const at: XY[] = [[x0 + 0.2, 28.8], [x1 - 0.2, 28.8], [x1 - 0.2, 36.2], [x0 + 0.2, 36.2]]
    ringWalls(S, at, NT, detail ? 26.0 : 25.9); run(S, at, cor(25.9, 26.7, 0.6, 0), { closed: true }); cap(R, at, 26.7)
    const A = face([x1 - 0.2, 36.2], [x0 + 0.2, 36.2]), m = c - 0.2
    fbox(B, A, m - 3.0, m + 3.0, 22.2, 24.1, 0, 0.25, 'k'); if (detail) { fbox(S, A, m - 3.3, m + 3.3, 24.1, 24.45, 0, 0.35, 'k'); fbox(S, A, m - 3.3, m + 3.3, 21.85, 22.2, 0, 0.35, 'k'); for (const [z, w] of [[23.35, 2.6], [22.65, 2.3]]) fbox(G, A, m - w, m + w, z - 0.13, z + 0.13, 0.25, 0.33, 'k') }
    { // the arms: a dark cartouche, gilded shield and crown
      const p = P2(A, m, 0.45), r = Math.atan2(A.t[1], A.t[0]); if (detail) lump(D, p[0], p[1], 25.9, 1.35, 0.55, 1.75, r); const g = P2(A, m, 0.95); lump(G, g[0], g[1], 25.9, 0.7, 0.28, 0.95, r); lathe(G, p[0], p[1], detail ? [[0, 27.45], [0.45, 27.5], [0.75, 28.2], [0.35, 28.5], [0, 28.75]] : [[0.45, 26.5], [0.7, 28.2], [0, 28.7]], detail ? 8 : 4)
    }
    // octagon and its dome
    const O: XY = [AX, 29.4]
    rev(S, O, [[6.3, 25.2], [6.3, 26.9]], 8, 22.5, 382.5, false); rev(S, O, detail ? [[6.3, 26.9], [6.75, 27.1], [6.75, 27.5], [6.0, 27.5]] : [[6.3, 26.9], [6.0, 27.5]], 8, 22.5, 382.5, false)
    const pf: XY[] = detail ? [[6.0, 27.5], [5.95, 28.7], [5.6, 29.9], [4.95, 31.1], [4.0, 32.1], [3.2, 32.7]] : [[6.0, 27.5], [5.8, 29.3], [4.7, 31.4], [3.2, 32.7]]
    rev(W, O, pf, 8, 22.5, 382.5, false)
    if (!detail) for (let i = 0; i < 8; i++) { // ribs folded over the edges, close on the glass
      const a = 22.5 + 45 * i, col = (g: number): V3[] => pf.map(([r, z]: XY): V3 => { const c = rad(a + g * 112.5), o = rad(a + g * 22.5); return [O[0] + r * Math.cos(rad(a)) + g * g * 0.33 * Math.cos(c) + 0.06 * Math.cos(o), O[1] + r * Math.sin(rad(a)) + g * g * 0.33 * Math.sin(c) + 0.06 * Math.sin(o), z + 0.04] }), nn = pf.map((): V3 => [Math.cos(rad(a)) * 0.9, Math.sin(rad(a)) * 0.9, 0.44])
      strip(R, col(-1), col(0), nn, nn); strip(R, col(0), col(1), nn, nn)
    } else for (let i = 0; i < 8; i++) for (let k = 0; k < pf.length - 1; k++) {
      const a = 22.5 + 45 * i, e = 0.33, h = 0.14, t = rad(a + 90), u: XY = [Math.cos(rad(a)), Math.sin(rad(a))], v: XY = [Math.cos(t) * e, Math.sin(t) * e], q = (r: number, z: number, g: number): V3 => [O[0] + u[0] * (r + h) + v[0] * g, O[1] + u[1] * (r + h) + v[1] * g, z + h * 0.7]
      const [r0, z0] = pf[k], [r1, z1] = pf[k + 1]; poly(R, [q(r0, z0, 1), q(r0, z0, -1), q(r1, z1, -1), q(r1, z1, 1)], [u[0], u[1], 0.5])
      if (detail) for (const g of [-1, 1]) { const dn = (p: V3): V3 => [p[0] - u[0] * 0.3, p[1] - u[1] * 0.3, p[2] - 0.12]; poly(R, [q(r0, z0, g), q(r1, z1, g), dn(q(r1, z1, g)), dn(q(r0, z0, g))], [v[0] * g, v[1] * g, 0]) }
    }
    if (detail) for (let i = 0; i < 8; i++) for (let k = 1; k < pf.length - 1; k++) { // glazing rings
      const a = rad(22.5 + 45 * i), b = rad(67.5 + 45 * i), [r, z] = pf[k], q = (an: number, d: number, dz: number): V3 => [O[0] + Math.cos(an) * (r + d), O[1] + Math.sin(an) * (r + d), z + dz]; poly(R, [q(a, 0.1, -0.09), q(b, 0.1, -0.09), q(b, 0.04, 0.12), q(a, 0.04, 0.12)], [Math.cos((a + b) / 2), Math.sin((a + b) / 2), 0.4])
    }
    rev(R, O, detail ? [[3.2, 32.7], [3.3, 33.0], [3.75, 33.1], [3.75, 33.4], [0, 34.5]] : [[3.2, 32.7], [3.75, 33.3], [0, 34.8]], 8, 22.5, 382.5, false); if (detail) finial(R, O[0], O[1], 34.3, 1.3, 'ball')
  }
  mark('centre')

  // ================= the terrace's low arms =================
  { // west arm, five arched windows and the statue-crowned end
    const x0 = -88.6, x1 = -61.6, y0 = 24.2, y1 = 31.9, F = face([x1, y1], [x0, y1]), top = LO - 0.75, tp = top + 0.15
    const cs = [-64.8, -69.4, -74.2, -79.0, -85.2].map((x: number) => x1 - x)
    let s0 = 0
    if (!detail) rectW(S, F, 0, F.L, 0, top + 0.15, cs.map((c: number, i: number) => segm(c, i < 4 ? 2.8 : 1.9, 9.0, 13.1, 0.5))); else cs.forEach((c: number, i: number) => { const s1 = i < 4 ? (c + cs[i + 1]) / 2 : F.L; rectW(S, F, s0, s1, 0, tp, [segm(c, i < 4 ? 2.8 : 1.9, 9.0, 13.1, 0.5)]); s0 = s1; if (detail && i < 4) { bars(F, c, 2.7, 9, 13, 11.4, 0.4); fbox(S, F, c - 1.55, c + 1.55, 7.6, 7.9, 0, 0.3, 'k'); fbox(S, F, c - 1.55, c + 1.55, 8.75, 9.0, 0, 0.3, 'k'); for (let k = -2; k <= 2; k++) fbox(S, F, c + k * 0.55 - 0.12, c + k * 0.55 + 0.12, 7.9, 8.75, 0, 0.2, 'ktb'); extrude(S, F, [[c - 1.7, 13.0], [c + 1.7, 13.0], [c + 1.3, 13.4], [c, 13.6], [c - 1.3, 13.4]], 0, 0.25, { back: false }) } })
    for (let i = 0; i < 4; i++) { if (detail) { rustU(F, cs[i] + 1.75, cs[i + 1] - (i < 3 ? 1.75 : 1.2), 7.6, 13.6, 1.15, 0.6) } else mott(F, cs[i] + 1.8, cs[i + 1] - (i < 3 ? 1.8 : 1.3), 7.6, 13.6, 0.8) }
    for (const s of [F.L - 1.2, F.L - 5.6]) { fbox(S, F, s - 1.1, s + 1.1, 0, top, 0, 0.7, 'kb'); mott(F, s - 1.0, s + 1.0, 7.3, 13.8, 0.6, 0.7); if (detail) for (const e of [-0.55, 0.55]) { const p = F.P(s + e, 0, 0.62); column(S, p[0], p[1], 0.33, 8.8, top + 0.07, { n: 7, closed: true }) } if (detail) fbox(D, F, s - 1.2, s + 1.2, 8.3, 8.8, 0, 1.08, 'k'); if (detail) statue(D, ...P2(F, s, 0), LO - 0.02, 2.3, outA(F)) }
    const V = face([x0, y1], [x0, y0]); rectW(S, V, 0, V.L, 0, tp, [arch(V.L / 2, 2.8, 7.4, 10.8, 0.8, B)]); for (const s of [1.1, V.L - 1.1]) { fbox(S, V, s - 1.0, s + 1.0, 0, top, 0, 0.7, 'kb'); if (detail && s > 2) statue(D, ...P2(V, s, 0), LO - 0.02, 2.3, outA(V)) }
    if (detail) archBand(S, V, V.L / 2, 2.8, 10.8, 0.5, 0.25)
    const U = face([x0, y0], [x1 - 3.4, y0]); rectW(S, U, 0, U.L, 0, tp)
    const curve: XY[] = [[-65, 24.2], [-64.6, 22.9], [-63.6, 21.8], [-62.4, 21], [-61.0, 19.95]] // it ends inside the pavilion
    for (let i = 0; i < 4; i++) { const C = face(curve[i], curve[i + 1]); rectW(S, C, 0, C.L, 0, tp) }
    const ring: XY[] = [[x1, y1], [x0, y1], [x0, y0], ...curve]
    run(S, ring, cor(top, LO, 0.55, 0), { ends: false }); cap(R, [...ring, [x1, 22]], LO)
    fbox(D, F, 0, F.L, 0, 7.5, 0, 0.2, 'kbl')
  }
  mark('west arm')
  const RC: XY = [41.4, 30.2]
  { // east arm, round pavilion, link to the portico
    const top = LO - 0.75, tp = top + 0.15
    const F = face(pol(RC, 5.4, 157), [27.25, 32.2])
    rectW(S, F, 0, 4.6, 0, tp, [segm(2.5, 2.6, 9.0, 13.0, 0.5)]); rectW(S, F, 4.6, F.L, 0, tp, [segm(7.1, 2.6, 9.0, 13.0, 0.5)])
    if (detail) { rustU(F, 4.0, 5.6, 7.6, 13.6, 1.15, 0.6); for (const c of [2.5, 7.1]) { bars(F, c, 2.5, 9, 12.9, 11.4, 0.4); fbox(S, F, c - 1.45, c + 1.45, 7.7, 8.9, 0, 0.2, 'k') } } else mott(F, 4.1, 5.5, 7.6, 13.6, 0.9)
    { const V = face([54.7, 23.3], [53.6, 23.1]); rectW(S, V, 0, V.L, 0, tp); fbox(D, V, -0.2, V.L + 0.2, 0, 7.5, 0, 0.2, 'kb') }
    const an = [157, 121, 115, 79, 73, 37, 31, -8] // piers between three windows
    for (let i = 0; i < 7; i++) {
      const V = face(pol(RC, 5.4, an[i + 1]), pol(RC, 5.4, an[i]))
      if (i % 2) { fbox(S, V, -0.55, V.L + 0.55, 7.4, top, -0.3, 0.55, 'kb'); fbox(D, V, -0.61, V.L + 0.61, 0, 7.6, -0.3, 0.61, 'kb'); rustU(off(V, 0.55), -0.5, V.L + 0.5, 7.8, 13.8, 1.15, 0.5) }
      else { rectW(D, V, 0, V.L, 0, 7.6, [], 0.1); ledge(V, 0, V.L, 7.6, 0.1); if (i === 6) poly(D, [V.P(0, 0, 0), V.P(0, 0, 0.1), V.P(0, 7.6, 0.1), V.P(0, 7.6, 0)], [-V.t[0], -V.t[1], 0]); rectW(S, V, 0, V.L, 7.5, tp, [segm(V.L / 2, 2.3, 9.0, 13.0, 0.5)]); if (detail) { bars(V, V.L / 2, 2.2, 9, 12.9, 11.4, 0.4); fbox(S, V, V.L / 2 - 1.3, V.L / 2 + 1.3, 7.7, 8.9, 0, 0.2, 'k') } }
    }
    { const V = face([46.7, 28.95], pol(RC, 5.4, -8)); rectW(S, V, 0, V.L, 0, tp) }
    const L = face([53.6, 23.1], [46.7, 28.95]); rectW(S, L, 0, L.L, 0, tp, [segm(L.L / 2, 2.6, 9, 13, 0.5)]); if (detail) { bars(L, L.L / 2, 2.5, 9, 12.9, 11.4, 0.4); rustU(L, 0.4, L.L / 2 - 1.7, 7.6, 13.6, 1.15, 0.4); rustU(L, L.L / 2 + 1.7, L.L - 0.3, 7.6, 13.6, 1.15, 0.4); fbox(S, L, L.L / 2 - 1.45, L.L / 2 + 1.45, 7.7, 8.9, 0, 0.2, 'k') }
    const north: XY[] = [[54.7, 23.3], [53.6, 23.1], [46.7, 28.95], ...[...an].reverse().map((q: number) => pol(RC, 5.4, q)), [27.25, 32.2]]
    run(S, north, cor(top, LO, 0.6, 0), { ends: true })
    const back: XY[] = [[27.25, 20.2], [33.7, 20.2], [34.4, 17], [38.1, 15.7], [40.5, 17.4], [46.1, 12.1]]
    for (let i = 0; i < back.length - 1; i++) { const V = face(back[i], back[i + 1]); rectW(B, V, 0, V.L, 0, top + 0.1, V.L > 3.5 ? [arch(V.L / 2, 1.6, 8.6, 11.0)] : []) }
    run(S, back, cor(top, LO, 0.35, 0), { ends: false })
    cap(R, [...back, ...north], LO)
    // attic drum with round windows, dome
    const n = detail ? 16 : 8
    rev(S, RC, [[4.5, LO - 0.05], [4.5, 17.8]], n, -198.5, 161.5); rev(S, RC, detail ? [[4.5, 17.8], [4.95, 18.0], [4.95, 18.35], [4.4, 18.4]] : [[4.5, 17.8], [4.95, 18.2], [4.4, 18.4]], n, -198.5, 161.5); prism(S, [[36.6, 23.4], [42.6, 23.4], [42.6, 28], [36.6, 28]], LO - 0.05, 18.1, { top: R })
    rev(R, RC, detail ? [[4.4, 18.4], [4.25, 19.2], [3.7, 20.1], [2.7, 20.9], [1.4, 21.4], [1.1, 21.5], [1.1, 21.9], [0.9, 22.1], [0, 22.4]] : [[4.4, 18.4], [3.4, 20.4], [0, 22.2]], n, -198.5, 161.5)
    for (const a of detail ? [139, 97, 55, 13] : [139, 94, 49, 4]) { const V = faceAt(pol(RC, detail ? 4.6 : 4.02, a), [Math.cos(rad(a)), Math.sin(rad(a))], 1.5), o = (r: number, k: number): XY[] => Array.from({ length: k }, (_: unknown, i: number): XY => [1.5 + r * Math.cos((2 * Math.PI * i) / k), 17.1 + r * Math.sin((2 * Math.PI * i) / k)]); if (detail) extrude(S, V, o(1.35, 12), -0.6, 0.15, { back: false }); fpoly(W, V, o(0.85, detail ? 10 : 6), 0.22) }
    fbox(D, F, 0, F.L, 0, 7.5, 0, 0.2, 'kblr'); fbox(D, L, 0, L.L, 0, 7.5, 0, 0.2, 'kblr')
  }
  mark('east arm')

  // ================= the courtyard side =================
  const wing3 = (F: Face, cs: number[], z1 = detail ? NC : NF.cor) => { // brick wing with three storeys
    const e = [0, ...cs.slice(1).map((c: number, i: number) => (c + cs[i]) / 2), F.L]
    if (!detail) { rectW(B, F, 0, F.L, 0, z1, cs.flatMap((c: number) => [arch(c, 1.6, 8.6, 11.3), sq(c, 1.6, 15.2, 18.3)])); return }
    cs.forEach((c: number, i: number) => {
      rectW(B, F, e[i], e[i + 1], 0, 7.0, detail ? [fl(sq(c, 1.6, 3.0, 5.6))] : []); rectW(B, F, e[i], e[i + 1], 7.0, 13.9, [fl(arch(c, 1.6, 8.6, 11.3))]); rectW(B, F, e[i], e[i + 1], 13.9, z1, [fl(sq(c, 1.6, 15.2, 18.3))])
      if (detail) { archBand(S, F, c, 1.6, 11.3, 0.32, 0.14, { n: 6 }); fbox(S, F, c - 1.1, c + 1.1, 18.3, 18.65, 0, 0.2, 'k'); fbox(S, F, c - 1.1, c + 1.1, 14.85, 15.2, 0, 0.2, 'k'); for (const [a, b, t] of [[8.6, 12, 11.2], [15.2, 18.3, 17.2]]) bars(F, c, 1.5, a, b, t, -0.05) }
    })
    if (detail) for (const z of [6.9, 13.7]) fbox(S, F, 0, F.L, z, z + 0.45, 0, 0.16, 'k')
  }
  wing3(face([-48.4, 20], [-34.5, 20]), [1.9, 5.3, 8.7, 12.1]); wing3(face([0.4, 20], [14.05, 20]), [1.8, 5.2, 8.6, 12.0])
  const slope = (x0: number, x1: number) => { roofQ(R, [[x0, 19.7, NF.top], [x1, 19.7, NF.top], [x1, 21.2, 25.6], [x0, 21.2, 25.6]]); roofQ(R, [[x0, 21.2, 25.6], [x1, 21.2, 25.6], [x1, 25, NF.ridge], [x0, 25, NF.ridge]]) }
  slope(-48.4, AX - 16.15); slope(AX + 16.15, 14.05); roofQ(R, [[-34.4, 21.2, 25.6], [0.3, 21.2, 25.6], [0.3, 25, NF.ridge], [-34.4, 25, NF.ridge]])
  {
    const cy: XY[] = [[-48.4, 20], [-34.5, 20], [-34.5, 16], [-31.5, 16], [-31.5, 13.6], [-22.8, 13.6], [-22.8, 14.4], [-11.3, 14.4], [-11.3, 13.6], [-2.6, 13.6], [-2.6, 16], [0.4, 16], [0.4, 20], [14.05, 20]]
    for (let i = 1; i < 12; i++) {
      const F = face(cy[i], cy[i + 1]), m = F.L / 2
      if (i === 4 || i === 8) { // the side bays: tall arched window under a segmental gable
        rectW(B, F, 0, F.L, 0, 7.0, [sq(m, 1.8, 3.0, 5.8)]); rectW(B, F, 0, F.L, 7.0, 16.6, [arch(m, 2.7, 8.4, 12.4)]); rectW(B, F, 0, F.L, 16.6, detail ? NC : NF.cor, detail ? [sq(m - 0.8, 1.1, 17.3, 18.5), sq(m + 0.8, 1.1, 17.3, 18.5)] : [])
        archBand(S, F, m, 2.7, 12.4, 0.5, 0.22, { n: detail ? 8 : 5 }); if (detail) { bars(F, m, 2.6, 8.4, 13.5, 12.2, 0.4); fbox(S, F, m - 1.9, m + 1.9, 7.9, 8.4, 0, 0.3, 'k'); bars(F, m, 1.8, 3, 5.8, 4.8); for (const g of [0, 1]) fbox(S, F, g * (F.L - 0.8), g * (F.L - 0.8) + 0.8, 7, NF.cor + 0.35, 0, 0.18, 'kt') }
        const g: XY[] = [[0.5, NF.top - 0.05], [F.L - 0.5, NF.top - 0.05]], up = detail ? 7 : 4; for (let k = 0; k <= up; k++) { const u = 1 - (2 * k) / up; g.push([m + u * (m - 0.5), NF.top + 0.05 + 1.75 * (1 - u * u)]) }
        extrude(S, F, g, -0.6, 0.45, { back: false }); if (detail) extrude(B, F, g.map(([s, z]: XY): XY => [m + (s - m) * 0.82, NF.top + 0.08 + (z - NF.top) * 0.68]), 0.4, 0.52, { back: false })
      } else if (i === 6) { // the portal axis
        rectW(B, F, 0, F.L, 0, 10.2, [arch(m, 2.4, 3.3, 8.0, 0.5, detail ? S : W), sq(m - 3.9, 1.6, 4.3, 7.5), sq(m + 3.9, 1.6, 4.3, 7.5)])
        rectW(B, F, 0, F.L, 10.2, detail ? NC : NF.cor, [sq(m, 2.4, 11.5, 17.4), arch(m - 3.9, 1.7, 11.5, 16.6), arch(m + 3.9, 1.7, 11.5, 16.6)])
        archBand(S, F, m, 2.4, 8.0, 0.5, 0.28, { n: detail ? 8 : 5 })
        for (const [d, z] of detail ? [[1.0, 3.25], [1.4, 2.95], [1.8, 2.65], [2.2, 2.35]] : [[1.8, 2.9]]) fbox(S, F, m - 1.9 - d * 0.5, m + 1.9 + d * 0.5, 0, z, 0, d, 'kb')
        if (detail) {
          fpoly(D, F, rectShape(m, 2.1, 3.3, 7.9), -0.42); fpoly(W, F, archShape(m, 2.0, 8.0, 8.1, 8), -0.42)
          for (const g of [-1, 1]) {
            fbox(S, F, m + g * 1.6 - 0.27, m + g * 1.6 + 0.27, 11.5, 17.4, 0, 0.45, 'k'); bars(F, m + g * 3.9, 1.6, 11.5, 17.3, 16.5, 0.4); bars(F, m + g * 3.9, 1.5, 4.3, 7.5, 6.6)
            archBand(S, F, m + g * 3.9, 1.7, 16.6, 0.32, 0.16, { n: 6 }); fpoly(W, F, Array.from({ length: 10 }, (_: unknown, k: number): XY => [m + g * 3.9 + 0.5 * Math.cos(k * 0.628), 9.0 + 0.5 * Math.sin(k * 0.628)]), 0.07)
            fbox(S, F, m + g * 5.35 - 0.35, m + g * 5.35 + 0.35, 2, NF.cor + 0.35, 0, 0.2, 'kt'); balustrade(S, [P2(F, m + g * 3.9 + 1.0, 0.4), P2(F, m + g * 3.9 - 1.0, 0.4)], 10.45, 0.95, { t: 0.24, postW: 0, post: 9 })
          }
          balustrade(S, [P2(F, m - 1.4, 0.45), P2(F, m + 1.4, 0.45)], 10.45, 0.95, { t: 0.24, postW: 0, post: 9 }); bars(F, m, 2.4, 11.5, 17.4, 15.9); fbox(S, F, 0.1, F.L - 0.1, 10.1, 10.5, 0, 0.55, 'k')
        }
        // gable dormer with three arches
        const Z = face(P2(F, m - 3.3, 0.42), P2(F, m + 3.3, 0.42)); const dz = 20.95, ze = detail ? 24.33 : 24.2
        wall(B, Z, [[0, dz], [6.6, dz], [6.6, ze], [3.3, ze + 1.5], [0, ze]], detail ? [-1.3, 0, 1.3].map((d: number) => arch(3.3 + d, 0.95, 22.0, 23.2, 0.08)) : [sq(3.3, 3.4, 21.9, 23.6)])
        for (const g of [-1, 1]) { const e = 3.3 + g * 3.3; poly(B, [Z.P(e, dz, 0), Z.P(e, ze, 0), Z.P(e, ze, -4)], [g, 0, 0]); poly(B, [Z.P(e, dz, 0), Z.P(e, ze, -4), Z.P(e, dz, -4)], [g, 0, 0]); if (detail) extrude(S, Z, [[3.3 + g * 3.8, 23.95], [3.3 + g * 3.8, 24.4], [3.3, 26.15], [3.3, 25.7]], 0, 0.45); const q: V3[] = [Z.P(3.3 + g * 3.32, 24.35, 0), Z.P(3.3, 25.88, 0), Z.P(3.3, 25.88, -5.5), Z.P(3.3 + g * 3.32, 24.35, -4.5)].map((v: V3): V3 => [v[0], v[1], v[2] - (detail ? 0 : 0.17)]); roofQ(R, q) }
      } else {
        rectW(B, F, 0, F.L, 0, detail ? NC : NF.cor); if (F.L > 2.5 && Math.abs(F.o[1]) > 0.5) for (const [a, b] of [[3, 5.4], [8.6, 11.6], [15.2, 18.3]]) { if (detail) { fbox(S, F, m - 0.95, m + 0.95, a - 0.3, b + 0.3, 0, 0.12, 'k'); fpoly(W, F, rectShape(m, 1.3, a, b), 0.19) } else fpoly(W, F, rectShape(m, 1.4, a, b), 0.07) }
        if (detail) for (const z of [6.9, 13.7]) fbox(S, F, 0, F.L, z, z + 0.45, 0, 0.16, 'k')
      }
    }
    run(S, cy, cor(NF.cor, NF.top, 0.55), { ends: false })
    poly(S, [[-22.8, 13.72, 20.98], [-11.3, 13.72, 20.98], [-11.3, 14.8, 20.98], [-22.8, 14.8, 20.98]], [0, 0, -1])
    // roof of the projection: steep slate rising to the ridge's rear edge
    const lo = NF.top - 0.01, hi = 25.6
    roofQ(R, [[-31.6, 13.7, lo], [-2.5, 13.7, lo], [-3.6, 15.4, hi], [-30.5, 15.4, hi]])
    roofQ(R, [[-34.4, 16.1, lo], [-30.5, 16.1, lo], [-30.5, 17.6, hi], [-33.2, 17.6, hi]]); roofQ(R, [[0.3, 16.1, lo], [-3.6, 16.1, lo], [-3.6, 17.6, hi], [-0.9, 17.6, hi]])
    for (const g of [-1, 1]) { const x = (v: number) => AX + g * v; poly(R, [[x(17.35), 16.1, lo], [x(17.35), 21.3, lo], [x(16.15), 21.3, hi], [x(16.15), 17.6, hi]], [g, 0, 0.3]); poly(R, [[x(14.55), 13.7, lo], [x(14.55), 17.0, lo], [x(13.45), 17.7, hi], [x(13.45), 15.4, hi]], [g, 0, 0.3]) }
    roofQ(R, [[AX - 16.15, 17.6, hi], [AX + 16.15, 17.6, hi], [AX + 16.15, 21.25, hi], [AX - 16.15, 21.25, hi]]); roofQ(R, [[AX - 13.45, 15.4, hi], [AX + 13.45, 15.4, hi], [AX + 13.45, 17.6, hi], [AX - 13.45, 17.6, hi]])
    if (detail) for (const [x, y] of [[-46, 20.14], [-42.8, 20.14], [-39.4, 20.14], [-36, 20.14], [1.9, 20.14], [5.4, 20.14], [8.8, 20.14], [12.2, 20.14], [-33, 16.54], [-1.1, 16.54], [-21.9, 14.2], [-12.2, 14.2]]) { const V0 = faceAt([x, y + 0.04], [0, -1], 1), k = (y < 15 ? 1.7 : 1.5) / 4.6, V = { ...V0, P: (s: number, z: number, d = 0): V3 => V0.P(s, z, d - (z - 22.6) * k) } as Face, o = Array.from({ length: 7 }, (_: unknown, k: number): XY => [1 + 0.64 * Math.cos(k * 0.8976), 22.6 + 0.64 * Math.sin(k * 0.8976)]); fpoly(S, V, o, 0); fpoly(W, V, o.map(([s, z]: XY): XY => [1 + (s - 1) * 0.62, 22.6 + (z - 22.6) * 0.62]), 0.07); } // round dormers
  }
  mark('courtyard front')

  // ---- the low ranges round the courtyard
  const LOW = 14.5, LT = detail ? LOW - 0.6 : LOW // the low ranges' wall tops; the cornice closes the rest
  const corner: XY[] = [[-45, 20], [-45, -0.9], [-44.5, -2.9], [-43.4, -5.4], [-41.1, -7.8], [-38, -9.4], [-35.5, -9.9]], turret: XY[] = [[4.3, -9.9], [4.3, -8.5], [5.0, -6.3], [6.6, -4.4], [8.9, -3.3], [11.1, -3.1], [11.1, 20]]
  {
    const F = (a: XY, b: XY, n: number) => { // brick range, two storeys of arched windows
      const V = face(a, b); if (!detail) rectW(B, V, 0, V.L, 0, LT, Array.from({ length: n }, (_: unknown, i: number) => sq((V.L * (i + 0.5)) / n, 1.7, 8.6, 12.0))); else for (let i = 0; i < n; i++) { const s0 = (V.L * i) / n, s1 = (V.L * (i + 1)) / n, c = (s0 + s1) / 2; rectW(B, V, s0, s1, 0, 7.4, detail ? [fl(sq(c, 1.6, 3.0, 5.7))] : []); rectW(B, V, s0, s1, 7.4, LT, [detail ? fl(arch(c, 1.7, 8.6, 11.4)) : sq(c, 1.7, 8.6, 12.0)]); if (detail) { archBand(S, V, c, 1.7, 11.4, 0.32, 0.14, { n: 6 }); fbox(S, V, c - 1.1, c + 1.1, 8.25, 8.6, 0, 0.2, 'k'); bars(V, c, 1.6, 8.6, 12.1, 11.2, -0.05) } }
      if (detail) fbox(S, V, 0, V.L, 7.2, 7.65, 0, 0.16, 'klr')
    }
    // the courtyard ring runs clockwise so its walls face in
    F(corner[1], corner[0], 5); for (let i = 5; i > 0; i--) { const V = face(corner[i + 1], corner[i]); rectW(B, V, 0, V.L, 0, LT) }
    F(turret[0], corner[6], 7); for (let i = 5; i > 0; i--) { const V = face(turret[i], turret[i - 1]); rectW(S, V, 0, V.L, 0, LT) } F(turret[6], turret[5], 5)
    const inner = [...turret].reverse().concat([...corner].reverse())
    if (detail) run(S, inner, cor(LOW - 0.7, LOW, 0.4, 0), { ends: false })
    cap(R, [[-60.6, 20], [-60.6, -2.7], [-56, -2.7], [-56, -11.4], [-51.9, -11.4], [-51.9, -26], [8, -26], [8, -15], [9.4, -13], [26.9, -7], [26.9, 20], [11.1, 20], ...[...turret].reverse().slice(1), ...[...corner].reverse()], LOW)
    // skylights over the wings, the party wall and the raised block behind the studio
    for (const [x0, x1, y0, y1, a, b, t] of [[-58.5, -50.8, -0.3, 13.7, 14.5, 16.4, 19.2], [16.7, 24.6, 0, 13.9, 14.5, 16.0, 19.0]]) {
      prism(R, [[x0, y0], [x1, y0], [x1, y1], [x0, y1]], a - 0.05, b, { top: null }); const o: V3[] = [[x0, y0, b], [x1, y0, b], [x1, y1, b], [x0, y1, b]], m = (x0 + x1) / 2, r0: V3 = [m, y0 + 3.2, t], r1: V3 = [m, y1 - 3.2, t]
      roofQ(R, [o[1], o[2], r1, r0]); roofQ(R, [o[3], o[0], r0, r1]); roofQ(R, [o[0], o[1], r0]); roofQ(R, [o[2], o[3], r1]); for (const q of [[o[1], o[2], r1, r0], [o[3], o[0], r0, r1]]) glaze(q, 0.05, 0.95, 0.08, 0.9)
    }
    const Pw = face([-60.6, 19.2], [-60.6, -2.7]); rectW(S, Pw, 0, Pw.L, -0.03, 15.3); // 3 cm low, so both files stand on this corner, the lowest ground under the outline
    const Ps = face([-60.6, -2.7], [-56, -2.7]); rectW(S, Ps, 0, Ps.L, 0, 15.3)
    fbox(S, Pw, 0, Pw.L, LOW - 0.05, 15.3, -0.5, 0, 'fb'); fbox(S, Ps, 0.5, Ps.L, LOW - 0.05, 15.3, -0.5, 0, 'fbl')
    const V = face([-56, -2.7], [-56, -11.4]); rectW(S, V, 0, V.L, 0, 19.4); rectW(S, face([-56, -11.4], [-51, -11.4]), 0, 5, 0, 19.4); rectW(S, face([-51.9, -11.4], [-51.9, -13.3]), 0, 1.9, 0, LOW)
    const N = face([-49, -2.7], [-56, -2.7]); rectW(S, N, 0, 7, LOW - 0.05, 19.4); rectW(S, face([-49, -11.4], [-49, -2.7]), 0, 8.7, LOW - 0.05, 19.4); cap(R, [[-56, -11.4], [-49, -11.4], [-49, -2.7], [-56, -2.7]], 19.4)
    if (detail) run(S, [[-56, -2.7], [-56, -11.4], [-51.9, -11.4]], bandP(18.9, 19.3, 0.2), {})
    // the outer court towards the Lipsius building
    const Eo = face([26.9, -7], [26.9, 20])
    if (!detail) rectW(B, Eo, 0, Eo.L, 0, LOW - 0.5, [0, 1, 2, 3, 4].map((i: number) => sq((Eo.L * (i + 0.5)) / 5, 1.7, 8.6, 12.0))); else for (let i = 0; i < 5; i++) { const s0 = (Eo.L * i) / 5, s1 = (Eo.L * (i + 1)) / 5; rectW(B, Eo, s0, s1, 0, LT, [detail ? fl(arch((s0 + s1) / 2, 1.7, 8.6, 11.4)) : sq((s0 + s1) / 2, 1.7, 8.6, 12.0)]) }
    run(S, [[26.9, -7], [26.9, 20]], cor(LOW - 0.7, LOW, 0.4, 0), { ends: false })
    // the oval stair turret
    const T: XY = [8.8, -7.7], n = detail ? 10 : 6, el = (pr: XY[], part: Part) => lathe(part, T[0], T[1], pr, n, { sx: 1.18, sy: 0.85, rot: rad(40), top: false })
    el([[2.75, LOW - 0.05], [2.75, 18.2]], S); el(detail ? [[2.75, 18.2], [3.1, 18.4], [3.1, 18.75], [2.6, 18.8]] : [[2.75, 18.2], [3.1, 18.6], [2.6, 18.8]], S); el(detail ? [[2.6, 18.8], [2.55, 19.6], [2.1, 20.6], [1.3, 21.3], [0.6, 21.7], [0.35, 22.3], [0, 23.2]] : [[2.6, 18.8], [2.1, 20.6], [0, 22.4]], R)
  }
  // The map reads the ground under a sample of the model's feet. These slivers in the court, two metres under
  // its paving, make both samples include the lowest corner, so that the two files stand at the same height.
  for (let i = 0; i < 4; i++) S.tri([-40 + 4 * i, 4, 0], [-39.8 + 4 * i, 4, 0], [-39.8 + 4 * i, 4.2, 0])
  mark('low ranges')

  // ================= the Neumarkt side =================
  { // festival hall: gable and half-round front
    const x0 = AX - 13.6, F = face([x0, -29.2], [x0 + 27.2, -29.2]), m = 13.6, zE = 21.3, zA = 26.9
    extrude(S, F, [[0, 0], [27.2, 0], [27.2, zE + 0.28], [m, zA + 0.05], [0, zE + 0.28]], -3.3, 0) // up into the coping
    for (const g of [-1, 1]) {
      const a = g < 0 ? 0 : 27.2 - 3.6, V = g < 0 ? face([x0, -25.9], [x0, -29.2]) : face([x0 + 27.2, -29.2], [x0 + 27.2, -25.9])
      fbox(S, F, a, a + 3.6, 7.4, 20.5, 0, 0.6, 'kbt'); fbox(D, F, a - 0.12, a + 3.72, 0, 7.6, 0, 0.72, 'kb'); fbox(D, V, 0, V.L, 0, 7.6, 0, 0.12, 'kblr'); rust(off(F, 0.72), a, a + 3.6, 2.6, 7.3, 1.3); rustU(off(F, 0.6), a + 0.05, a + 3.55, 8, 19.8, 1.3, 0.6)
      run(S, line(F, g < 0 ? [[0, -2.6], [0, 0.6], [3.6, 0.6], [3.6, 0]] : [[23.6, 0], [23.6, 0.6], [27.2, 0.6], [27.2, -2.6]]), cor(20.3, zE, 0.75)); cap(S, line(F, [[a, 0], [a + 3.6, 0], [a + 3.6, 0.6], [a, 0.6]]), zE - 0.02)
      const sl: XY[] = [[m + g * 14.3, zE - 0.05], [m + g * 14.3, zE + 0.75], [m, zA + 0.85], [m, zA]]
      rake(F, sl, -2.75, 0.85)
      if (detail) for (let k = 1; k < 14; k++) { const s = m + g * k, z = zA - (k / 14.3) * (zA - zE); fbox(S, F, s - 0.18, s + 0.18, z - 0.45, z + 0.3, 0, 0.45, 'kt') }
      // roof lanterns behind the gable
      const bx = AX + g * 9.65, b: XY[] = [[bx - 2.5, -26.8], [bx + 2.5, -26.8], [bx + 2.5, -20.2], [bx - 2.5, -20.2]]
      prism(B, b, LOW - 0.05, 20.5, { top: null }); if (detail) run(S, b, bandP(20.0, 20.5, 0.25), { closed: true }); loftR(R, detail ? { x0: bx - 2.75, x1: bx + 2.75, y0: -27.0, y1: -19.95 } : { x0: bx - 2.5, x1: bx + 2.5, y0: -27.0, y1: -20.2 }, 20.5, 21.7, { w: detail ? 2.75 : 2.5, e: detail ? 2.75 : 2.5, s: 0, n: 2.4 })
      if (detail) skylight([[bx + 2.75, -27, 20.5], [bx + 2.75, -19.95, 20.5], [bx, -22.35, 21.7], [bx, -27, 21.7]], 0.12, 0.62, 0.15, 0.85, 0.1)
      if (detail) skylight([[bx - 2.75, -19.95, 20.5], [bx - 2.75, -27, 20.5], [bx, -27, 21.7], [bx, -22.35, 21.7]], 0.38, 0.88, 0.15, 0.85, 0.1)
    }
    fbox(S, F, m - 0.9, m + 0.9, 27.0, 28.6, -2.2, -0.4, 'b'); lathe(S, ...P2(F, m, -1.3), detail ? [[0.45, 28.6], [0.35, 28.9], [0.95, 29.5], [0.95, 30.1], [0.4, 30.7], [0.2, 31.1], [0, 31.9]] : [[0.4, 28.6], [0.95, 29.8], [0, 31.7]], detail ? 10 : 4)
    // half-round front
    const C: XY = [AX, -29.25], RR = 10.4, an = [-180, -172, -156, -150, -139, -117, -106, -74, -63, -41, -30, -24, -8, 0], top = 14.3
    for (let i = 0; i < an.length - 1; i++) {
      const portal = i === 6, V = portal ? face([AX - 2.95, -40.0], [AX + 2.95, -40.0]) : face(pol(C, RR, an[i]), pol(C, RR, an[i + 1])), w = [1, 4, 8, 11].includes(i), m = V.L / 2
      if (portal) {
        baseW(V, 0, V.L, 7.6, [arch(m, 2.4, 2.0, 5.2, 1.1, B)]); rectW(S, V, 0, V.L, detail ? 7.6 : 7.35, top + 0.1, [sq(m, 1.7, 9.0, 13.6)]); fpoly(B, V, rectShape(m, 1.7, 9.0, 11.0), detail ? -0.28 : 0.13); if (detail) fpoly(S, V, rectShape(m, 0.8, 9.3, 10.5), -0.21)
        for (const g of [0, 1]) { fbox(S, V, g * (V.L + 0.6) - 1.0, g * (V.L + 0.6) + 0.4, 7.4, top + 0.1, -1.2, 0.45, 'kbt'); fbox(D, V, g * (V.L + 0.6) - 1.06, g * (V.L + 0.6) + 0.46, 0, 7.6, -1.2, 0.53, 'kb'); if (detail) rust(off(V, 0.53), g * (V.L + 0.6) - 0.95, g * (V.L + 0.6) + 0.35, 2.4, 7.2); mott(V, g * (V.L + 0.6) - 0.95, g * (V.L + 0.6) + 0.35, 8, 14, 0.6, 0.45) }
        if (detail) { archBand(D, V, m, 2.4, 5.2, 0.7, 0.35, { n: 7, gap: 0.12 }); for (const g of [-1, 1]) fbox(S, V, m + g * 1.3 - 0.3, m + g * 1.3 + 0.3, 8.6, 13.9, 0, 0.25, 'k') }
      } else {
        baseW(V, 0, V.L, 7.6, w && detail ? [segm(m, 2.2, 2.9, 5.8, 0.6)] : []); rectW(S, V, 0, V.L, detail ? 7.6 : 7.35, top + 0.1, w ? [sq(m, 1.8, 9.0, 13.6)] : []); if (w) { fpoly(B, V, rectShape(m, 1.8, 9.0, 11.0), detail ? -0.28 : 0.13); if (detail) { fpoly(S, V, rectShape(m, 0.9, 9.3, 10.5), -0.21); extrude(D, V, [[m - 0.45, 5.7], [m + 0.45, 5.7], [m + 0.8, 7.3], [m - 0.8, 7.3]], 0, 0.4, { back: false }); for (const g of [-1, 1]) fbox(S, V, m + g * 1.25 - 0.22, m + g * 1.25 + 0.22, 8.6, 13.9, 0, 0.2, 'k') } }
      }
    }
    for (const a of [-150, -30, -178, -2]) { const V = faceAt(pol(C, RR - 0.05, a), [Math.cos(rad(a)), Math.sin(rad(a))], 0.8); fbox(S, V, 0, 1.6, 7.4, top + 0.1, -0.5, 0.45, 'kbt'); fbox(D, V, -0.06, 1.66, 0, 7.6, -0.5, 0.53, 'kb'); if (detail) rust(off(V, 0.53), 0.05, 1.55, 2.4, 7.2); mott(V, 0.05, 1.55, 8, 14, 0.6, 0.45) }
    const el: XY[] = [...arcPts(C, RR, -180, -110, detail ? 9 : 5), [AX - 3.6, -40.4], [AX + 3.6, -40.4], ...arcPts(C, RR, -70, 0, detail ? 9 : 5)]
    run(S, el, detail ? [[-0.5, top], [0.5, top], [0.5, 15.9], [0.65, 16.1], [1.05, 16.4], [1.05, 17.0], [-0.4, 17.05]] : [[-0.5, top], [0.45, top + 0.05], [1.05, 16.6], [-0.4, 17.05]], { ends: false }); brackets(S, el, 15.9, 16.25, 0.5, 0.95, 1.1, 0.45)
    if (detail) run(D, el, bandP(7.3, 7.75, 0.3), { ends: false })
    const nd = detail ? 20 : 8
    rev(R, C, detail ? [[10.7, 17.0], [10.2, 17.9], [9.1, 18.9], [7.8, 19.7], [6.2, 20.2], [4.6, 20.5]] : [[10.75, 16.78], [9.2, 18.8], [7.0, 20.0], [3.6, 20.7]], nd, -180, 0)
    if (detail) for (let k = 0; k <= 24; k += 2) { const a = -180 + 7.5 * k, pr: XY[] = [[10.7, 17.0], [10.2, 17.9], [9.1, 18.9], [7.8, 19.7], [6.2, 20.2]], t = rad(a + 90); for (let j = 0; j < 4; j++) { const q = (r: number, z: number, g: number): V3 => { const p = pol(C, r + 0.06, a); return [p[0] + Math.cos(t) * 0.07 * g, p[1] + Math.sin(t) * 0.07 * g, z + 0.1] }; if (k && k < 24) poly(R, [q(...pr[j], -1), q(...pr[j], 1), q(...pr[j + 1], 1), q(...pr[j + 1], -1)], [Math.cos(rad(a)), Math.sin(rad(a)), 1]) } }
    rev(W, C, [[3.7, 20.5], [3.7, 22.2]], nd, -180, 0); if (detail) rev(R, C, [[4.6, 20.5], [3.62, 20.9]], nd, -180, 0); rev(R, C, detail ? [[3.6, 22.1], [4.3, 22.3], [4.5, 22.6], [4.3, 22.95], [2.4, 23.9], [0.5, 24.6], [0, 25.1]] : [[3.6, 22.0], [4.5, 22.7], [0, 24.9]], nd, -180, 0)
    if (detail) for (let k = 0; k < 9; k++) { const a = -170 + 20 * k, V = faceAt(pol(C, 3.7, a), [Math.cos(rad(a)), Math.sin(rad(a))], 0.3); fbox(R, V, 0, 0.6, 20.7, 22.3, -0.1, 0.25, 'ktb') }
    // the segmental gable with its two seated figures
    const V = face([AX - 3.7, -40.4], [AX + 3.7, -40.4]), ga: XY[] = [[0, 16.95], [7.4, 16.95]], gn = detail ? 8 : 4; for (let i = 0; i <= gn; i++) { const u = 1 - (2 * i) / gn; ga.push([3.7 + 3.7 * u, 17.1 + 2.2 * (1 - u * u)]) }
    extrude(S, V, ga, -2.4, 0.9); extrude(D, V, ga.map(([s, z]: XY): XY => [3.7 + (s - 3.7) * 0.8, 17.0 + (z - 16.9) * 0.76]), 0.8, 1.0, { back: false }); lump(G, ...P2(V, 3.7, 1.0), 18.0, 0.5, 0.25, 0.75)
    for (const g of [-1, 1]) statue(D, ...P2(V, 3.7 + g * 1.7, 0), 18.6, 2.9, -Math.PI / 2 + g * 0.5, { pose: 'seat', side: g as 1 | -1 })
    // links to the pavilions
    for (const g of [-1, 1]) {
      const a = g < 0 ? -39.8 : AX + 13.5, b = g < 0 ? AX - 13.5 : 6, U = face([a, -26], [b, -26]), c = g < 0 ? 4.4 : U.L - 4.6
      baseW(U, 0, U.L, 7.6, [segm(c, 2.6, 2.0, 5.8, 0.6, 1.0)]); rectW(S, U, 0, U.L, detail ? 7.6 : 7.35, detail ? LT : LOW - 0.5, [sq(c, 1.4, 9.2, 11.8)])
      run(S, line(U, [[0, 0], [U.L, 0]]), cor(LOW - 0.7, LOW, 0.5, 0), { ends: false }); if (detail) { hood(S, U, c, 2.6, 12.0, 0.7, 0.45); fbox(S, U, c - 1.1, c + 1.1, 8.8, 9.2, 0, 0.3, 'k'); for (const k of [-1, 1]) fbox(S, U, c + k * 0.9 - 0.18, c + k * 0.9 + 0.18, 9.2, 12, 0, 0.18, 'ktb'); bars(U, c, 1.3, 9.2, 11.8, 11); run(D, line(U, [[0, 0], [U.L, 0]]), bandP(7.3, 7.75, 0.3), { ends: false }); }
      balustrade(S, line(U, [[0, -0.2], [U.L, -0.2]]), LOW, 1.05, { t: 0.3, post: 4.5, pitch: 1.1 })
    }
  }
  mark('festival hall')

  /** The tall end facade all three Lipsius pavilions share: coupled columns, the great arched window, attic with lion consoles. */
  function pavFront(F: Face, c: number, o: { low?: 'door' | 'win'; upto?: number } = {}) {
    const L = F.L, w = 4.3, sp = 15.5
    baseW(F, 0, L, SF.base, [segm(c, 3.4, o.low === 'door' ? 2.5 : 2.9, 6.0, 0.7, 0.7, W)])
    for (const g of [-1, 1]) {
      const s = c + g * 5.05, i = c + g * 1.95, e = g < 0 ? 0 : L
      fbox(D, F, s - 1.81, s + 1.81, 0, SF.base, 0, 1.46, 'kb'); fbox(S, F, s - 1.75, s + 1.75, SF.base - 0.2, 9.6, 0, 1.4, detail ? 'kbt' : 'kb')
      rustU(F, Math.min(e, s + g * 1.8), Math.max(e, s + g * 1.8), 8.2, 19.4, 1.2, 0.6)
      if (detail) { rust(F, Math.min(i, s - g * 1.75), Math.max(i, s - g * 1.75), 2.3, 7.2); fbox(D, F, s - 1.85, s + 1.85, 9.3, 9.65, 0, 1.5, 'k') }
      for (const q of [-0.8, 0.8]) { const p = F.P(s + q, 0, detail ? 0.66 : 0.72); column(S, p[0], p[1], 0.55, 9.6, SF.cor, { n: detail ? 7 : 4, cap: S, capH: 1.45, rot: Math.atan2(F.t[1], F.t[0]) }) }
      // half columns and imposts of the window
      if (detail) { const p = F.P(c + g * 2.55, 0, 0.3); column(S, p[0], p[1], 0.3, 9.0, 14.7, { n: 6 }); fbox(S, F, c + g * 2.75 - 0.6, c + g * 2.75 + 0.6, 14.7, sp, 0, 0.75, 'k'); fbox(S, F, c + g * 2.75 - 0.6, c + g * 2.75 + 0.6, SF.base, 9.0, 0, 0.75, 'k'); lump(S, ...P2(F, c + g * 2.4, 0), 17.6, 0.75, 0.2, 0.65, Math.atan2(F.t[1], F.t[0])); }
      cap(S, line(F, [[s - 1.75, 0], [s + 1.75, 0], [s + 1.75, 1.3], [s - 1.75, 1.3]]), SF.cor, false)
      // attic: consoles with lions, palmettes
      fbox(S, F, s - 1.75, s + 1.75, SF.top, 23.5, 0, 1.05, 'kb'); if (detail) fbox(S, F, s - 1.6, s + 1.6, 23.5, SF.att + 0.38, 0, 0.35, 'kbt')
      for (const q of [-0.85, 0.85]) { if (detail) { lump(D, ...P2(F, s + q, 0.72), 25.55, 0.42, 0.42, 0.6, Math.atan2(F.t[1], F.t[0]), 8); lump(D, ...P2(F, s + q, 1.08), 25.35, 0.2, 0.22, 0.2, Math.atan2(F.t[1], F.t[0])); fbox(S, F, s + q - 0.38, s + q + 0.38, 23.6, 24.95, 0.35, 0.95, 'k') } else if (q > 0) fbox(D, F, s - 1.25, s + 1.25, 23.6, 26.2, 0, 0.08, 'krltb'); if (detail) palmette(F, s + q, 0.55, SF.attTop, 1.35); else if (q > 0) fbox(D, F, s - 1.2, s + 1.2, SF.attTop - 0.05, SF.attTop + 1.2, -0.1, 0.25, 'b') }
    }
    rectW(S, F, 0, L, SB, SC, [arch(c, w, 9.0, sp, 0.7)])
    archBand(S, F, c, w, sp, 0.6, 0.4, { n: detail ? 10 : 6 }); fbox(B, F, c - 2.1, c + 2.1, 18.95, 19.6, 0, 0.12, 'k')
    if (detail) {
      fbox(S, F, c - 0.3, c + 0.3, 17.6, 18.6, 0, 0.6, 'k'); balustrade(S, [P2(F, c - 2.2, 0.6), P2(F, c + 2.2, 0.6)], SF.base + 0.2, 1.15, { t: 0.3, post: 9, postW: 0, pitch: 0.6 }); fbox(D, F, c - 2.3, c + 2.3, SF.base - 0.3, SF.base + 0.22, 0, 0.9, 'k')
      for (const d of [-1.43, -0.72, 0, 0.72, 1.43]) fpoly(D, F, rectShape(c + d, 0.09, 9.0, sp + Math.sqrt(2.1 * 2.1 - d * d)), -0.6); for (const z of [10.6, 12.2, 13.8, 15.4]) fpoly(D, F, rectShape(c, w, z, z + 0.12), -0.54)
      for (const d of [-0.6, 0.6]) fpoly(B, F, rectShape(c + d, 1.05, 2.4, 5.2), -0.6)
      extrude(D, F, [[c - 0.5, 5.8], [c + 0.5, 5.8], [c + 0.75, 7.3], [c - 0.75, 7.3]], 0, 0.7, { back: false })
    }
    rectW(S, F, 0, L, SU - 0.05, SA); fbox(D, F, c - 2.9, c + 2.9, 24.1, 26.1, 0, 0.14, 'k'); if (detail) { fpoly(S, F, rectShape(c, 5.4, 24.3, 25.9), 0.21); for (const [z, w] of [[25.4, 4.2], [24.75, 3.7]]) for (let q = 0; q < 4; q++) fpoly(D, F, rectShape(c - w / 2 + ((q + 0.5) * w) / 4, (w / 4) * 0.8, z - 0.14, z + 0.14), 0.28) }
    const zig = line(F, [[0, 0], [c - 6.8, 0], [c - 6.8, 1.3], [c - 3.3, 1.3], [c - 3.3, 0], [c + 3.3, 0], [c + 3.3, 1.3], [c + 6.8, 1.3], [c + 6.8, 0], [L, 0]])
    return zig
  }
  /** The side of a pavilion: rusticated corner, blind aedicule, panelled attic with a roundel. `f` = where the front corner is. */
  function pavSide(F: Face, front: 0 | 1, len = F.L, full = true) {
    const at = (s: number) => (front ? F.L - s : s), R0 = (a: number, b: number): [number, number] => [Math.min(at(a), at(b)), Math.max(at(a), at(b))]
    baseW(F, 0, F.L, SF.base); rectW(S, F, 0, F.L, SB, SC); rectW(S, F, 0, F.L, SU, SA)
    rustU(F, ...R0(0.05, full ? 5.55 : F.L - 0.05), 8.2, 19.4, 1.2, 0.75)
    if (detail) { rust(F, ...R0(0.1, len - 0.1), 2.3, 7.2) }
    if (full && len > 14) {
      const m = at(10.2), ww = 3.3
      if (len > 17.5) { rustU(F, ...R0(15.05, len - 0.1), 8.2, 19.4, 1.2, 0.5) }
      if (detail) {
        fbox(S, F, m - ww, m + ww, 16.6, 19.2, 0, 0.12, 'k'); fbox(S, F, m - ww - 0.2, m + ww + 0.2, 14.6, 15.2, 0, 0.5, 'k'); hood(S, F, m, 3.0, 15.2, 0.9, 0.5, 'seg'); fbox(S, F, m - ww, m + ww, 8.0, 8.5, 0, 0.35, 'k')
        for (const d of [-3.1, -1.15, 1.15, 3.1]) fbox(S, F, m + d - 0.22, m + d + 0.22, 8.5, 14.6, 0, 0.32, 'ktb')
        fbox(D, F, m - 0.3, m + 0.3, 16.0, 16.9, 0, 0.58, 'k')
      } else fbox(S, F, m - ww, m + ww, 8.4, 15.2, 0, 0.3, 'k')
      const o = (r: number): XY[] => Array.from({ length: detail ? 14 : 8 }, (_: unknown, i: number): XY => [m + r * Math.cos((i * 2 * Math.PI) / (detail ? 14 : 8)), 25 + r * Math.sin((i * 2 * Math.PI) / (detail ? 14 : 8))])
      if (detail) { fbox(S, F, m - 4.4, m + 4.4, 23.7, 26.4, 0, 0.1, 'k'); extrude(S, F, o(1.0), 0.1, 0.3, { back: false }); fpoly(D, F, o(0.6), 0.37) } 
      if (detail) for (const q of [5.9, 14.5]) fbox(D, F, at(q) - 1.1, at(q) + 1.1, 23.6, 26.3, 0, 0.18, 'k')
    }
  }
  /** The end of a thin plate on a face, closed in the Low model where it can be seen from the side. */
  const edge = (F: Face, s: number, z0: number, z1: number, d: number, g: number) => { if (!detail) poly(D, [F.P(s, z0, 0), F.P(s, z0, d), F.P(s, z1, d), F.P(s, z1, 0)], [F.t[0] * g, F.t[1] * g, 0]) }
  const entab = (pts: XY[], closed = false, inn = 0.4) => { // entablature and cornice at the main height
    run(S, pts, detail ? [[-0.05, SF.cor], [0.14, SF.cor], [0.16, 21.0], [0.95, 21.4], [0.95, SF.top], [-0.4, SF.top]] : [[-0.05, SF.cor], [0.95, 21.55], [-inn, SF.top]], { closed })
    brackets(S, pts, 21.0, 21.35, 0.12, 0.75, 0.85, 0.35)
  }
  const attic = (pts: XY[], closed = false, ends = false) => run(S, pts, cor(SF.att, SF.attTop, 0.6, 0), { closed, ends })
  const string = (pts: XY[]) => { if (detail) run(D, pts, bandP(SF.base - 0.35, SF.base + 0.15, 0.35), { ends: true }) }

  // ---- the studio block in the south-west
  {
    const x0 = -54.9, x1 = -39.7, y0 = -44.4, F = face([x0, y0], [x1, y0]), c = 7.3, E = face([x1, y0], [x1, -26]), En = face([x1, -26], [x1, -15.6]), Wt = face([x0, -24.3], [x0, y0])
    const z = pavFront(F, c); pavSide(E, 0, 18.4); rectW(S, En, 0, En.L, LOW - 0.05, SA)
    rectW(S, Wt, 0, Wt.L, 0, SA); fbox(D, Wt, 0, Wt.L + pr, 0, SF.base, 0, detail ? 0.12 : 0.07, 'kb'); rustU(Wt, Wt.L - 3.4, Wt.L - 0.05, 8.2, 19.4, 1.2, 0.5); edge(Wt, 0, 0, SF.base, 0.07, -1);
    rectW(S, face([-51.9, -24.3], [x0, -24.3]), 0, 3, 0, SA)
    entab([[x0, y0 + 6], ...z, [x1, -26]]); string([[x0, y0 + 6], ...z, [x1, -26]])
    // the narrower north part with its apse and the rounded stair
    const N = face([-51.9, -13.3], [-51.9, -24.3]); rectW(S, N, 0, 11, 0, SA)
    const ap = arcPts([-47.85, -13.3], 4.05, 0, 180, detail ? 12 : 4), st: XY[] = [[x1, -26], [x1, -15.6], [-40.4, -14.0], [-41.8, -13.3], [-43.8, -13.3]]
    const north: XY[] = [...st, ...ap.slice(1)]
    for (let i = 1; i < north.length - 1; i++) { const V = face(north[i], north[i + 1]); rectW(S, V, 0, V.L, LOW - 0.05, SA) }
    if (detail) for (const [a, b] of [[30, 60], [75, 105], [120, 150]]) { const V = face(pol([-47.85, -13.3], 4.21, a), pol([-47.85, -13.3], 4.21, b)); fbox(D, V, 0.35, V.L - 0.35, 17.5, 24.5, -0.4, 0.05, 'k'); fpoly(W, V, archShape(V.L / 2, 1.1, 18, 22.8, 8), 0.12) }
    const r: XY[] = [[x0, y0], [x1, y0], ...north, [-51.9, -24.3], [x0, -24.3]]
    attic([[x0, -24.3], [x0, y0], [x1, y0], ...north, [-51.9, -24.3]], true); cap(R, r, SF.attTop)
    // glazed roofs
    const o: V3[] = [[-54.2, -43.6, 27.88], [-40.4, -43.6, 27.88], [-40.4, -24.8, 27.88], [-54.2, -24.8, 27.88]], a: V3 = [-47.3, -36.6, 30.6], b: V3 = [-47.3, -29, 30.6]
    for (const q of [[o[0], o[1], a], [o[1], o[2], b, a], [o[2], o[3], b], [o[3], o[0], a, b]]) roofQ(R, q)
    glaze([o[1], o[2], b, a], 0.12, 0.88, 0.06, 0.9); glaze([o[3], o[0], a, b], 0.12, 0.88, 0.06, 0.9); const f = (u: number, v: number): V3 => [o[0][0] * (1 - u) + o[1][0] * u + (a[0] - (o[0][0] * (1 - u) + o[1][0] * u)) * v, o[0][1] + (a[1] - o[0][1]) * v, 27.88 + (a[2] - 27.88) * v + 0.07]; roofQ(W, [f(0.18, 0.12), f(0.82, 0.12), f(0.7, 0.8), f(0.3, 0.8)])
    const g: V3[] = [[-51.3, -24.6, 27.88], [-44.4, -24.6, 27.88], [-44.4, -13.5, 27.88], [-51.3, -13.5, 27.88]], ga: V3 = [-47.85, -24.6, 29.6], gb: V3 = [-47.85, -13.5, 29.6]
    roofQ(R, [g[1], g[2], gb, ga]); roofQ(R, [g[3], g[0], ga, gb]); poly(R, [g[2], g[3], gb], [0, 1, 0]); poly(R, [g[0], g[1], ga], [0, -1, 0]); glaze([g[1], g[2], gb, ga], 0.06, 0.94, 0.1, 0.85); glaze([g[3], g[0], ga, gb], 0.06, 0.94, 0.1, 0.85)
  }
  mark('studio block')

  // ---- the Lipsius building: two pavilions and the exedra between them under the pleated dome
  {
    const A: XY = [5.8, -44.4], Bp: XY = [22.1, -44.4], Bi: XY = [22.1, -38.7], WN: XY = [6.0, -21.7]
    const m = (l: XY[]): XY[] => l.map(M).reverse()
    const F1 = face(A, Bp), F2 = face(M(Bp), M(A)) // south and south-east fronts
    const z1 = pavFront(F1, 8.2), z2 = pavFront(F2, F2.L - 8.2)
    pavSide(face(WN, A), 1, 22.7)
    const ra = face(Bp, Bi), rb = face(M(Bi), M(Bp)); pavSide(ra, 0, ra.L, false); pavSide(rb, 1, rb.L, false)
    // the side towards the hall shows only above its roof
    const J: XY = [32.8, -9.6], H = face(M(A), J); rectW(S, H, 0, H.L, SU, SA); rectW(S, H, 0, H.L, 0, SF.top)
    // north arc in brick with lunettes
    const arcN = [J, [29.6, -7.0], [26.4, -6.0], [22.6, -5.6], [17.2, -6.4], [12.6, -8.8], [9, -12.8], [6.9, -17.8], WN] as XY[]
    for (let i = 0; i < 8; i++) { const V = face(arcN[i], arcN[i + 1]); if (detail) rectW(B, V, 0, V.L, 0, 16.0); rectW(B, V, 0, V.L, detail ? 16.0 : 0, detail ? SA : SF.attTop, V.L > 4 ? [fl(arch(V.L / 2, 3.2, 21.6, 23.2, 0.5))] : []); if (detail && V.L > 4) { archBand(S, V, V.L / 2, 3.2, 23.2, 0.45, 0.2, { n: 8 }); for (const d of [-0.8, 0, 0.8]) fpoly(D, V, rectShape(V.L / 2 + d, 0.1, 21.6, 24.4), 0.14) } }
    if (detail) { run(S, arcN, bandP(20.2, 20.8, 0.25), { ends: false }); run(S, arcN, bandP(26.0, 27.2, 0.12), { ends: false }) }
    // the exedra
    const a0 = Math.atan2(Bi[1] - DC[1], Bi[0] - DC[0]) * 180 / Math.PI, ax = -65.3, rE = Math.hypot(Bi[0] - DC[0], Bi[1] - DC[1]), hw = ax - a0
    const ang = [-1, -0.42, 0.42, 1].map((u: number) => ax + u * hw), ex = ang.map((d: number) => pol(DC, rE, d))
    for (let i = 0; i < 3; i++) {
      const V = face(ex[i], ex[i + 1]), c = V.L / 2
      baseW(V, 0, V.L, SF.base)
      if (i === 1) {
        rectW(S, V, 0, V.L, SB, SC, [arch(c, 3.2, 7.75, 14.9, 1.4)]); archBand(S, V, c, 3.2, 14.9, 0.6, 0.45, { n: detail ? 10 : 6 }); fbox(B, V, c - 1.8, c + 1.8, 18.6, 19.3, 0, 0.12, 'k'); fbox(B, V, c - 1.1, c + 1.1, 7.75, 10.9, detail ? -1.4 : 0.06, detail ? -1.2 : 0.16, 'kb')
        for (const g of [-1, 1]) { fbox(S, V, c + g * 3.6 - 0.6, c + g * 3.6 + 0.6, SB, SC, 0, 0.35, 'k'); mott(V, c + g * 3.6 - 0.55, c + g * 3.6 + 0.55, 7.9, 19.6, 0.5, 0.35); if (detail) { const p = V.P(c + g * 2.1, 0, 0.35); column(S, p[0], p[1], 0.3, 8.6, 14.1, { n: 8 }); fbox(S, V, c + g * 2.3 - 0.6, c + g * 2.3 + 0.6, 14.1, 14.9, 0, 0.75, 'k'); fbox(S, V, c + g * 2.3 - 0.6, c + g * 2.3 + 0.6, 7.6, 8.6, 0, 0.75, 'k'); lump(S, ...P2(V, c + g * 2.2, 0), 17.0, 0.7, 0.18, 0.6, Math.atan2(V.t[1], V.t[0])) } }
        if (detail) { fbox(S, V, c - 1.35, c + 1.35, 10.9, 11.4, -1.4, -0.95, 'k'); fpoly(D, V, rectShape(c, 0.1, 11, 16.3), -1.3) }
      } else { rectW(S, V, 0, V.L, SB, SC); if (detail) fbox(S, V, 0.9, V.L - 0.9, 9.4, 18.6, 0, 0.12, 'k') }
    }
    entab([WN, ...z1, Bi, ...ex.slice(1, 3), M(Bi), ...z2]); string([WN, ...z1, Bi]); string([M(Bi), ...z2])
    balustrade(S, offsetLine(ex, -0.1), SF.top, 1.75, { t: 0.42, post: 5, postW: 1.1, pitch: 0.8 })
    if (!detail) { attic([WN, A, Bp, Bi], false, true); attic([M(Bi), M(Bp), M(A), J], false, true) }
    // attic wall set back round the drum, flat roof behind the balustrade
    cap(R, [Bi, ex[1], ex[2], M(Bi), ...arcPts(DC, 10.6, 2 * ax - a0 + 4, a0 - 4, 6)], SF.top - 0.12)
    const inn = arcPts(DC, 11.4, a0 - 2, 2 * ax - a0 + 2, detail ? 8 : 4), ib = [Bi, ...inn, M(Bi)]; for (let i = 0; i < ib.length - 1; i++) { const V = face(ib[i], ib[i + 1]); rectW(S, V, 0, V.L, SU - 0.05, SA) }
    if (detail) attic([J, ...arcN.slice(1, 8), WN, A, Bp, ...ib, M(Bp), M(A)], true); else attic(ib) // one mitred ring
    cap(R, [A, Bp, ...ib, M(Bp), M(A), ...arcN.slice(0)], SF.attTop)
    // hipped roofs with skylights over both arms
    for (const f of [(p: XY): XY => p, M]) {
      const v = (x: number, y: number, z: number): V3 => [...f([x, y]), z], o = [v(6.6, -43.4, 27.88), v(21.4, -43.4, 27.88), v(21.4, -31, 27.88), v(6.6, -20, 27.88)], t0 = v(14, -35.6, 30.1), t1 = v(13.4, -27.6, 30.1)
      roofQ(R, [o[0], o[1], t0]); roofQ(R, [o[1], o[2], t1, t0]); roofQ(R, [o[3], o[0], t0, t1]); glaze([o[3], o[0], t0, t1], 0.16, 0.86, 0.1, 0.88); glaze([o[1], o[2], t1, t0], 0.2, 0.75, 0.1, 0.88); roofQ(R, [o[3], t1, o[2]])
    }
    // Stair to the exedra: a balcony before the door, an inner flight down each side to a landing against the
    // pavilion, and an outer flight from there back towards the middle. Angles g * a off the axis, radii about the dome.
    {
      const ZT = 7.55, ZL = 5.0, ZF = ST + 0.1, aB = 5.5, aL = 17, aW = 26.2, aF = 4.6, r0 = 15.9, rm = 19.2, r1 = 22.3, t = 0.34
      const P = (g: number, r: number, a: number, z: number): V3 => [...pol(DC, r, ax + g * a), z]
      const rn = (g: number, a: number, o = 1): V3 => [...pol([0, 0], o, ax + g * a), 0], tn = (g: number, a: number, o: number): V3 => [...pol([0, 0], o, ax + g * (a + 90)), 0]
      const quad = (part: Part, a: V3, b: V3, c: V3, d: V3, n: V3) => { if (n[2]) { poly(part, [a, b, c], n); poly(part, [a, c, d], n) } else poly(part, [a, b, c, d], n) } // sloping tops are not flat
      type H = (a: number) => number
      /** A curved wall between two radii from angle a to b, foot and head given by angle; faces f(ront) b(ack) t(op) u(nder) and the ends a, e. */
      const ring = (part: Part, g: number, q0: number, q1: number, a: number, b: number, lo: H, hi: H, faces: string, n = 1) => {
        for (let i = 0; i < n; i++) {
          const u = a + ((b - a) * i) / n, v = a + ((b - a) * (i + 1)) / n, m = (u + v) / 2
          if (faces.includes('f')) quad(part, P(g, q1, u, lo(u)), P(g, q1, v, lo(v)), P(g, q1, v, hi(v)), P(g, q1, u, hi(u)), rn(g, m))
          if (faces.includes('b')) quad(part, P(g, q0, u, lo(u)), P(g, q0, v, lo(v)), P(g, q0, v, hi(v)), P(g, q0, u, hi(u)), rn(g, m, -1))
          if (faces.includes('t')) quad(part, P(g, q0, u, hi(u)), P(g, q1, u, hi(u)), P(g, q1, v, hi(v)), P(g, q0, v, hi(v)), [0, 0, 1])
          if (faces.includes('u')) quad(part, P(g, q0, u, lo(u)), P(g, q1, u, lo(u)), P(g, q1, v, lo(v)), P(g, q0, v, lo(v)), [0, 0, -1])
        }
        for (const [k, c, o] of [['a', a, -1], ['e', b, 1]] as Array<[string, number, number]>) if (faces.includes(k)) quad(part, P(g, q0, c, lo(c)), P(g, q1, c, lo(c)), P(g, q1, c, hi(c)), P(g, q0, c, hi(c)), tn(g, c, o))
      }
      /** Wall under the outer edge with a dark band along the steps, and the parapet over it: balusters, or `plain`. */
      const edge = (g: number, r: number, a: number, b: number, z: H, plain = false) => {
        const up = (h: number): H => (d: number) => z(d) + h
        ring(D, g, r - t, r, a, b, () => 0, up(0.12), 'f')
        if (!detail) { ring(S, g, r - t, r, a, b, up(0.12), up(1.05), plain ? 'ft' : 'fbt'); return }
        ring(D, g, r, r + 0.14, a, b, up(-0.42), up(0.12), 'ftuae'); ring(S, g, r - t, r + 0.05, a, b, up(0.02), up(0.3), 'fbt')
        ring(S, g, r - t, r + 0.05, a, b, up(0.88), up(1.08), 'fbtuae')
        if (plain) { ring(S, g, r - t + 0.06, r - 0.03, a, b, up(0.3), up(0.88), 'fb'); return }
        const n = Math.round((Math.abs(b - a) * rad(1) * r) / 0.55), w = 0.1 / rad(1) / r
        for (let k = 0; k < n; k++) { const c = a + ((b - a) * (k + 0.5)) / n; ring(S, g, r - 0.25, r - 0.07, c - w, c + w, up(0.3), up(0.88), 'fbae') }
      }
      /** The treads between two radii, falling from z0 at angle a to z1 at b; one slope in the Low model. */
      const treads = (g: number, q0: number, q1: number, a: number, z0: number, b: number, z1: number) => {
        const n = detail ? 11 : 1, h = (z0 - z1) / n, at = (k: number) => a + ((b - a) * k) / n, o = Math.sign(b - a)
        if (!detail) { ring(S, g, q0, q1, Math.min(a, b), Math.max(a, b), () => 0, (d: number) => z0 + ((z1 - z0) * (d - a)) / (b - a), 't'); return }
        for (let k = 0; k < n; k++) {
          const z = z0 - (k + 1) * h, u = at(k), v = at(k + 1)
          quad(S, P(g, q0, u, z), P(g, q1, u, z), P(g, q1, v, z), P(g, q0, v, z), [0, 0, 1])
          quad(D, P(g, q0, u, z), P(g, q1, u, z), P(g, q1, u, z + h), P(g, q0, u, z + h), tn(g, u, o))
        }
      }
      const fall = (a: number, z0: number, b: number, z1: number): H => (d: number) => z0 + ((z1 - z0) * (d - a)) / (b - a)
      ring(S, 1, r0, rm, -aB, aB, () => 0, () => ZT, 't'); edge(1, rm, -aB, aB, () => ZT)
      for (const g of [-1, 1]) {
        const lower = fall(aL, ZL, aF, ZF)
        treads(g, r0, rm - t, aB, ZT, aL, ZL); edge(g, rm, aB, aL, fall(aB, ZT, aL, ZL))
        ring(S, g, r0, r1 - t, aL, aW, () => 0, () => ZL, 't'); edge(g, r1, aL, aW, () => ZL, true)
        treads(g, rm, r1 - t, aL, ZL, aF, ZF); edge(g, r1, aF, aL, lower)
        if (detail) ring(D, g, rm, r1 - t, aF, aL, () => 0, () => ZF, 'a')
        if (!detail) { ring(D, g, r1 - t, r1, aF, aL, () => 0, () => ZF + 1.05, 'a'); continue }
        // posts where the flights turn, a round pedestal at the foot, the door under the landing
        for (const [r, a, z] of [[rm, aB, ZT], [rm, aL, ZL], [r1, aL, ZL]]) ring(S, g, r - t - 0.08, r + 0.1, a - 0.9, a + 0.9, () => z - 0.02, () => z + 1.2, 'fbtae')
        const [px, py] = pol(DC, r1 - 0.2, ax + g * (aF - 0.6)); lathe(D, px, py, [[0.72, 0], [0.7, ST + 0.95]], 8); lathe(S, px, py, [[0.5, ST + 0.95], [0.5, ST + 1.7], [0.66, ST + 1.85], [0.66, ST + 2.05]], 8, { top: true })
        ring(W, g, r1, r1 + 0.03, 21.2, 24, () => ST, () => ST + 2, 'f')
      }
    }
    mark('Lipsius pavilions')

    // the drum and the pleated dome
    const n = detail ? 24 : 12
    rev(S, DC, [[9.0, SF.attTop - 1], [9.0, 32.3]], n); rev(S, DC, detail ? [[9.0, 32.3], [9.25, 32.4], [9.55, 32.8], [9.55, 33.1], [9.3, 33.1]] : [[9.0, 32.3], [9.55, 32.8], [9.38, 33.12]], n)
    rev(R, DC, detail ? [[9.4, 33.1], [9.35, 33.7], [9.05, 34.0], [9.0, 34.7], [8.75, 35.0], [7.2, 35.35]] : [[9.4, 33.1], [9.2, 35.0], [7.2, 35.35]], n)
    for (let i = 0; i < 8; i += detail ? 1 : 2) { const a = i * 45 + 22.5, V = faceAt(pol(DC, 9.02, a), [Math.cos(rad(a)), Math.sin(rad(a))], 1); fbox(W, V, 0.1, 1.9, 30.5, 31.7, -0.3, 0.06, 'k'); if (detail) for (const g of [-1, 1]) { const q = a + g * 14.5, U = faceAt(pol(DC, 9.02, q), [Math.cos(rad(q)), Math.sin(rad(q))], 1.1); fbox(S, U, 0, 2.2, 30.3, 31.9, -0.3, 0.02, 'k') } }
    if (detail) rev(S, DC, [[9.0, 29.2], [9.2, 29.3], [9.2, 29.7], [9.0, 29.8]], n)
    const NP = 24, zb = 35.2, zt = 46.0, RB = 8.55
    const pro: XY[] = [[0, 1], [0.1, 0.985], [0.21, 0.96], [0.3, 0.935], [0.43, 0.887], [0.57, 0.81], [0.68, 0.715], [0.79, 0.61], [0.93, 0.4], [1, 0.19]], low: XY[] = [pro[0], [0.48, 0.86], pro[7], pro[9]], pf = (detail ? pro : low).map(([t, r]: XY, k: number): XY => [zb + (zt - zb) * t - (k ? 0 : 0.45), r * RB]) // the foot stands in the metal ring
    const fold = (r: number) => r * 0.105 // depth of the pleats, fading towards the crown
    const rg = (k: number, i: number): V3 => { const [z, r] = pf[k], p = pol(DC, r, (i * 360) / NP); return [p[0], p[1], z] }
    const vl = (k: number, i: number): V3 => { const [z, r] = pf[k], p = pol(DC, r - fold(r), ((i + 0.5) * 360) / NP); return [p[0], p[1], z] }
    const slope = pf.map((_: XY, k: number): XY => { const a = pf[Math.max(0, k - 1)], b = pf[Math.min(pf.length - 1, k + 1)], l = Math.hypot(b[0] - a[0], b[1] - a[1]); return [(b[0] - a[0]) / l, (a[1] - b[1]) / l] }) // outward, up
    for (let i = 0; i < NP; i++) {
      // the two panes of a pleat, each flat across and smooth upwards
      for (const g of [0, 1]) {
        const A = pf.map((_: XY, k: number): V3 => (g ? vl(k, i) : rg(k, i))), C = pf.map((_: XY, k: number): V3 => (g ? rg(k, i + 1) : vl(k, i)))
        const nn = A.map((a: V3, k: number): V3 => { const c = C[k], m = Math.hypot(c[0] - a[0], c[1] - a[1]) || 1, l = slope[k][0]; return [((c[1] - a[1]) / m) * l, (-(c[0] - a[0]) / m) * l, slope[k][1]] })
        strip(W, A, C, nn, nn)
      }
      // ribs on the ridges, thin bars across the panes
      const t = (i * 2 * Math.PI) / NP, u: XY = [Math.cos(t), Math.sin(t)], e = detail ? 0.13 : 0.2
      const q = (g: number, d: number): V3[] => pf.map(([z, rr0]: XY): V3 => { const f = Math.min(1, rr0 / 3.2); return [DC[0] + u[0] * (rr0 + d) - u[1] * e * g * f, DC[1] + u[1] * (rr0 + d) + u[0] * e * g * f, z + d * 0.5] })
      const qn = (g: number, o: number): V3[] => slope.map(([h, v]: XY): V3 => { const l = Math.hypot(g, o); return [(u[0] * h * o - u[1] * g) / l, (u[1] * h * o + u[0] * g) / l, (v * o) / l] })
      if (detail) strip(R, q(-1, 0.12), q(1, 0.12), qn(-0.4, 1), qn(0.4, 1)); else { strip(R, q(-1, -0.12), q(0, 0.06), qn(-0.4, 1), qn(0, 1)); strip(R, q(0, 0.06), q(1, -0.12), qn(0, 1), qn(0.4, 1)) } // folded over the ridge
      if (detail) {
        strip(R, q(1, 0.12), q(1, -0.14), qn(0.4, 1), qn(1, 0.4)); strip(R, q(-1, -0.14), q(-1, 0.12), qn(-1, 0.4), qn(-0.4, 1))
        for (let k = 1; k < 8; k += 2) { const w = (p: V3, z: number): V3 => { const dx = p[0] - DC[0], dy = p[1] - DC[1], l = Math.hypot(dx, dy); return [p[0] + (dx / l) * 0.09, p[1] + (dy / l) * 0.09, p[2] + z + 0.03] }, n0 = qn(0, 1)[k], pts = [rg(k, i), vl(k, i), rg(k, i + 1)]; strip(R, pts.map((p: V3) => w(p, 0)), pts.map((p: V3) => w(p, 0.15)), [n0, n0, n0], [n0, n0, n0]) }
      }
    }
    rev(R, DC, detail ? [[1.7, 45.8], [1.75, 46.15], [1.0, 46.5], [0.85, 46.9], [1.05, 47.1], [0.95, 47.3], [0.6, 47.5], [0.36, 47.95]] : [[1.75, 45.8], [1.0, 46.5], [0.36, 47.95]], detail ? 12 : 8)
    lathe(G, DC[0], DC[1], Array.from({ length: (detail ? 8 : 4) + 1 }, (_: unknown, i: number): XY => { const m = detail ? 8 : 4, t = -Math.PI / 2 + (Math.PI * i) / m; return [i % m ? 0.72 * Math.cos(t) : 0, 48.5 + 0.72 * Math.sin(t)] }), detail ? 12 : 8)
    fama(DC[0], DC[1], 49.1, rad(50))
  }
  mark('dome and Fama')
  /** The gilded Fama on one foot: trumpet forward, wreath in her left hand, robe and raised wings behind. 4.9 m. */
  function fama(x: number, y: number, z: number, dir: number) {
    const h = 4.9, fx = Math.cos(dir), fy = Math.sin(dir), at = (f: number, r: number, u: number): V3 => [x + (fx * f + fy * r) * h, y + (fy * f - fx * r) * h, z + u * h] // r to her right
    const n = detail ? 7 : 4
    limb(G, at(0, 0, -0.02), at(-0.01, 0.02, 0.16), 0.13, 0.17, n); limb(G, at(-0.02, 0, 0.12), at(-0.02, 0, 0.42), detail ? 0.55 : 0.5, 0.34, n)
    if (detail) { limb(G, at(-0.02, -0.02, 0.3), at(-0.2, -0.05, 0.1), 0.42, 0.12, 6); limb(G, at(-0.08, -0.04, 0.26), at(-0.27, -0.06, 0.13), 0.2, 0.1, 5); limb(G, at(-0.08, 0.03, 0.34), at(-0.19, 0.08, 0.2), 0.25, 0.08, 5) } else limb(G, at(-0.02, -0.02, 0.32), at(-0.24, -0.05, 0.12), 0.38, 0.1, 4)
    limb(G, at(-0.02, 0, 0.4), at(0.03, 0, 0.58), 0.33, 0.4, n); const hd = at(0.06, 0, 0.665); lump(G, hd[0], hd[1], hd[2], 0.24, 0.21, 0.3, dir)
    limb(G, at(0.03, 0.05, 0.57), at(0.16, 0.1, 0.63), 0.13, 0.09, 4); limb(G, at(0.1, 0.02, 0.655), at(0.42, 0.05, 0.75), 0.05, detail ? 0.09 : 0.12, 4); if (detail) limb(G, at(0.4, 0.05, 0.745), at(0.47, 0.05, 0.765), 0.08, 0.22, 6)
    limb(G, at(0.03, -0.05, 0.57), at(0.1, -0.33, 0.5), 0.13, 0.08, 4); const wr = at(0.1, -0.37, 0.5); if (detail) for (let i = 0; i < 8; i++) { const a = (i * Math.PI) / 4, b = a + Math.PI / 4, q = (t: number): V3 => [wr[0] + Math.cos(t) * 0.33, wr[1] + Math.sin(t) * 0.33, wr[2]]; limb(G, q(a), q(b), 0.09, 0.09, 4) } else lump(G, wr[0], wr[1], wr[2], 0.32, 0.32, 0.13)
    for (const g of [-1, 1]) { const o: V3[] = [at(-0.02, 0.04 * g, 0.55), at(-0.12, 0.12 * g, 0.44), at(-0.27, 0.2 * g, 0.55), at(-0.36, 0.25 * g, 0.78), at(-0.36, 0.24 * g, 1.0), at(-0.24, 0.16 * g, 0.86), at(-0.1, 0.07 * g, 0.7)]; plate(G, detail ? o : [o[0], o[2], o[4], o[6]], [(fx * 0.55 + fy * 0.83 * g) * 0.06, (fy * 0.55 - fx * 0.83 * g) * 0.06, 0]) }
  }

  // ---- the exhibition hall and the portico block, in the Lipsius building's own axes
  {
    const a: XY = [50.4, -23.2], b: XY = [66.4, -4.4], N0: XY = [47.0, 11.4], N1: XY = [32.8, -9.6]
    const F = face(a, b), L = F.L, e = [0.2, 0.2 + (L - 0.4) / 3, 0.2 + (2 * (L - 0.4)) / 3, L - 0.2]
    for (let i = 0; i < 3; i++) {
      const s0 = i ? e[i] : 0, s1 = i < 2 ? e[i + 1] : L, c = (e[i] + e[i + 1]) / 2
      baseW(F, s0, s1, SF.base, [arch(c, 5.0, i === 1 ? 1.9 : 2.6, 4.2, 0.8, i === 1 ? B : W)]); rectW(S, F, s0, s1, SB, SC, detail ? [arch(c, 1.5, 9.4, 12.2, 0.55, S)] : [])
      fbox(D, F, c - 2.3, c + 2.3, 16.7, 18.7, 0, 0.12, 'ktb')
      statue(D, ...P2(F, c, detail ? 0.05 : 0.3), 9.5, detail ? 3.0 : 2.9, outA(F)); if (!detail) poly(D, [F.P(c, 9.5, -0.135), F.P(c + 0.435, 9.5, 0.3), F.P(c, 9.5, 0.735), F.P(c - 0.435, 9.5, 0.3)], [0, 0, -1]); if (detail) fbox(S, F, c - 0.75, c + 0.75, 8.9, 9.5, 0, 0.7, 'k')
      if (detail) {
        for (const d of [-1.1, 1.1]) lump(D, ...P2(F, c + d, 0.12), 17.6, 0.95, 0.2, 0.75, Math.atan2(F.t[1], F.t[0])); fbox(S, F, c - 2.6, c + 2.6, 18.7, 18.95, 0, 0.25, 'k'); fbox(S, F, c - 2.6, c + 2.6, 16.4, 16.7, 0, 0.25, 'k')
        hood(S, F, c, 3.1, 14.1, 0.8, 0.6); for (const g of [-1, 1]) fbox(S, F, c + g * 1.1 - 0.22, c + g * 1.1 + 0.22, 9.5, 14.1, 0, 0.35, 'kbt'); archBand(S, F, c, 1.5, 12.2, 0.25, 0.2, { n: 6 })
        archBand(D, F, c, 5.0, 4.2, 0.8, 0.45, { n: 9, gap: 0.1 }); extrude(D, F, [[c - 0.9, 6.5], [c + 0.9, 6.5], [c + 1.5, 9.0], [c - 1.5, 9.0]], 0, 0.75, { back: false })
        for (const d of [-1.6, -0.8, 0, 0.8, 1.6]) fpoly(i === 1 ? S : D, F, rectShape(c + d, 0.11, 2.6, 4.2 + Math.sqrt(6.2 - d * d)), -0.7); fpoly(i === 1 ? S : D, F, rectShape(c, 5, 4.1, 4.25), -0.64)
      }
    }
    for (const s of [e[1], e[2]]) { statue(D, ...P2(F, s, 0.65), 4.6, 2.9, outA(F), { pose: 'seat' }); fbox(D, F, s - 1.1, s + 1.1, 0, 4.6, 0, 1.4, 'kb') }
    for (const s of [0.95, e[1], e[2], L - 0.95]) { if (detail) fbox(S, F, s - 0.88, s + 0.88, SF.base - 0.15, 9.7, 0, 0.5, 'k'); fbox(S, F, s - 0.8, s + 0.8, detail ? 9.7 : SB, detail ? 18.6 : SC, 0, 0.3, detail ? 'kbt' : 'kt'); mott(F, s - 0.75, s + 0.75, 9.9, 18.5, 0.5, 0.3); if (detail) fbox(S, F, s - 0.9, s + 0.9, 18.6, SF.cor, 0, 0.42, 'k') }
    const hl = line(F, [[0, 0], [L, 0]]); entab(hl, false, 0.2); string(hl); balustrade(S, line(F, [[-0.15, 0.15], [L + 0.15, 0.15]]), SF.top, 1.85, { t: 0.45, post: L / 3, postW: 2.2, pitch: 0.9 })
    // rear of the hall
    const Q = face(N0, N1); rectW(S, Q, 0, Q.L, 0, SC); for (let i = 0; i < 4; i++) { const s0 = (Q.L * i) / 4, s1 = (Q.L * (i + 1)) / 4; if (detail) fbox(S, Q, s0 + 1.2, s1 - 1.2, 9, 18.4, 0, 0.12, 'k'); fbox(S, Q, s0 - (i ? 0.6 : 0), s0 + 0.7, SB, SC, 0, 0.25, 'kb') } fbox(D, Q, 0, Q.L, 0, SF.base, 0, 0.12, 'kblr')
    entab([N0, N1], false, 0.2); balustrade(S, line(Q, [[-0.15, -0.1], [Q.L + 0.15, -0.1]]), SF.top, 1.6, { t: 0.4, post: Q.L / 4, postW: 1.6, pitch: 1.6 })
    // roof: two glazed ridges along the hall
    const jt = M([5.8, -44.4]), Jt = face(jt, a); rectW(S, Jt, 0, Jt.L, 0, SF.top); fbox(D, Jt, -0.12, Jt.L + 0.12, 0, SF.base, 0, 0.12, 'kb'); cap(R, [jt, a, b, N0, N1], SF.top - 0.1)
    const at = (u: number, v: number, z: number): V3 => [a[0] * (1 - u) * (1 - v) + b[0] * u * (1 - v) + N0[0] * u * v + N1[0] * (1 - u) * v, a[1] * (1 - u) * (1 - v) + b[1] * u * (1 - v) + N0[1] * u * v + N1[1] * (1 - u) * v, z]
    for (const [v0, v1, vr, z] of [[0.1, 0.5, 0.42, 25.6], [0.54, 0.92, 0.84, 25.6]]) {
      const q1: V3[] = [at(0.01, v0, SF.top - 0.12), at(0.99, v0, SF.top - 0.12), at(0.99, vr, z), at(0.01, vr, z)], r0 = at(0.01, vr, z), r1 = at(0.99, vr, z), e0 = at(0.01, v1, SF.top - 0.12), e1: V3 = [e0[0] + r1[0] - r0[0], e0[1] + r1[1] - r0[1], e0[2]], q2: V3[] = [e1, e0, r0, r1] // eaves along the ridge, so that glass and bars share one plane
      roofQ(R, q1); const lv = (v: number): V3[] => [[0, 3], [1, 2]].map(([i, j]: number[]): V3 => [0, 1, 2].map((k: number) => q2[i][k] + (q2[j][k] - q2[i][k]) * v) as V3), [l0, l1, l2, l3] = [0, 0.14, 0.86, 1].map(lv); roofQ(R, [l0[0], l0[1], l1[1], l1[0]]); roofQ(R, [l2[0], l2[1], l3[1], l3[0]]); skylight([l1[0], l1[1], l2[1], l2[0]], 0, 1, 0, 1, 0); // the glass lies in the roof
      for (const [i, u] of [[0, 0.01], [1, 0.99]]) poly(R, [at(u, v0, SF.top - 0.12), i ? e1 : e0, at(u, vr, z)], [(i ? 1 : -1) * F.t[0], (i ? 1 : -1) * F.t[1], 0])
    }
    // the portico block
    const c0: XY = [66.4, -4.4], c1: XY = [75.5, 7.6], c2: XY = [55.2, 24.0], c3: XY = [46.1, 12.1]
    const G1 = face(c0, c1), P = face(c1, c2), G2 = face(c2, c3), G3 = face(c3, c0)
    const z = pavFront(G1, 7.45, { low: 'door' }); entab(z); string(z)
    rectW(S, G2, 0, G2.L, 0, SA); fbox(D, G2, 0, G2.L, 0, SF.base + 1.1, 0, 0.12, 'kblr'); if (!detail) mott(G2, 0.1, G2.L - 0.1, 9.2, 19.4, 0.8); entab([c2, c3]); rectW(S, G3, 0, G3.L, SU - 0.15, SA); rectW(S, G3, 0, 1.4, 0, SF.top); if (detail) { rustU(G2, 0.1, G2.L - 0.1, 15.4, 19.4, 1.15, 0.6); fbox(S, G2, 4, G2.L - 4, 23.6, 26.2, 0, 0.15, 'k') }
    attic([c0, c1, c2, c3], true); cap(R, [c0, c1, c2, c3], SF.attTop)
    { const m = (p: XY, q: XY, t: number): XY => [p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t], r0 = m(m(c0, c1, 0.5), m(c3, c2, 0.5), 0.27), r1 = m(m(c0, c1, 0.5), m(c3, c2, 0.5), 0.73), o = [c0, c1, c2, c3].map((p: XY): V3 => [p[0] + (60.8 - p[0]) * 0.04, p[1] + (9.8 - p[1]) * 0.04, SF.attTop - 0.02]), t0: V3 = [...r0, 29.7], t1: V3 = [...r1, 29.7]; roofQ(R, [o[0], o[1], t0]); roofQ(R, [o[1], o[2], t1, t0]); roofQ(R, [o[2], o[3], t1]); roofQ(R, [o[3], o[0], t0, t1]); glaze([o[1], o[2], t1, t0], 0.33, 0.67, 0.2, 0.85); glaze([o[3], o[0], t0, t1], 0.33, 0.67, 0.2, 0.85) }
    // portico wall, stylobate, columns, pediment
    const W0 = P.L, cc = W0 / 2, FL = 8.7, dp = 4.6, ps = [-10.45, -3.55, 3.55, 10.45].map((d: number) => cc + d)
    rectW(S, P, 0, W0, 0, SF.top, [arch(cc, 2.9, FL, 13.0, 0.7, B), ...(detail ? [arch(cc - 7, 2.0, FL + 1, 12.6, 0.5, D), arch(cc + 7, 2.0, FL + 1, 12.6, 0.5, D)] : [])]); rectW(S, P, 0, W0, SU, SA)
    archBand(S, P, cc, 2.9, 13.0, 0.5, 0.3, { n: detail ? 9 : 5 }); if (detail) { hood(S, P, cc, 4.6, 15.2, 1.1, 0.7, 'seg'); for (const s of [0.9, ...ps.slice(1, 3).flatMap((q: number) => [q - 0.85, q + 0.85]), W0 - 0.9]) fbox(S, P, s - 0.5, s + 0.5, FL, SF.cor, 0, 0.22, 'kbt') }
    fbox(D, P, 0, cc - 5.3, 0, FL, 0, dp - 0.9, 'kb'); fbox(D, P, cc + 5.3, W0, 0, FL, 0, dp - 0.9, 'kb'); fbox(S, P, cc - 5.3, cc + 5.3, 0, FL, 0, dp - 0.9, 'kblr')
    for (const s of ps) { fbox(D, P, s - 1.75, s + 1.75, 0, 9.8, dp - 1.9, dp + 0.55, 'b'); for (const q of [-0.85, 0.85]) { const p = P.P(s + q, 0, dp - (detail ? 0.79 : 0.68)); column(S, p[0], p[1], 0.56, 9.8, SF.cor, { n: detail ? 7 : 4, cap: S, capH: 1.5, rot: Math.atan2(P.t[1], P.t[0]) }) } }
    const stp = detail ? 6 : 2; for (let i = 0; i < stp; i++) fbox(S, P, ps[1] + 1.75, ps[2] - 1.75, 0, FL - ((i + 1) * (FL - 7.45)) / (stp + 1), dp - 0.9 + (i * 2.6) / stp, dp - 0.9 + ((i + 1) * 2.6) / stp, 'kb')
    if (detail) for (const g of [0, 2]) balustrade(S, line(P, [[ps[g] + 1.8, dp - 1.2], [ps[g + 1] - 1.8, dp - 1.2]]), FL, 1.1, { t: 0.3, postW: 0, post: 9, pitch: 0.55 })
    fbox(S, P, 0.1, W0 - 0.1, SF.cor - 0.02, SF.cor + 1.0, 0, dp, 'kt') // architrave and ceiling
    const pl = line(P, [[0.1, 0], [0.1, dp], [W0 - 0.1, dp], [W0 - 0.1, 0]]); run(S, pl, [[0, SF.cor + 0.95], [0.3, 21.1], [0.95, 21.4], [0.95, SF.top], [-0.4, SF.top]], { ends: false }); if (!detail) poly(S, ([[0, SF.cor + 0.95], [0.95, 21.4], [0.95, SF.top], [-0.4, SF.top]] as XY[]).map(([d, z]: XY) => P.P(W0 - 0.1 + d, z, 0)), [-P.o[0], -P.o[1], 0]); brackets(S, [pl[1], pl[2]], 21.0, 21.35, 0.12, 0.75, 0.75, 0.32)
    const ap = 25.6; fpoly(D, P, [[-0.75, SF.top - 0.03], [W0 + 0.75, SF.top - 0.03], [cc, ap + 0.1]], dp - 0.3)
    for (const g of [-1, 1]) {
      rake(P, [[cc + g * (cc + 0.75), SF.top], [cc + g * (cc + 0.75), SF.top + 0.7], [cc, ap + 0.95], [cc, ap + 0.05]], 0, dp + 0.9)
      if (detail) { for (let k = 1; k < 9; k += 1.5) { const s = cc + g * k * 1.15, hh = (ap - SF.top) * (1 - k / 11.8) - 0.75; lump(D, ...P2(P, s, dp - 0.4), SF.top + 0.2 + hh * 0.5, 0.6, 0.35, Math.max(0.3, hh * 0.55), Math.atan2(P.t[1], P.t[0])) } for (let k = 1; k < 15; k += 1.6) { const s = cc + g * k * 0.85, zz = ap - (k * 0.85 * (ap - SF.top)) / cc; fbox(S, P, s - 0.16, s + 0.16, zz - 0.3, zz + 0.3, dp - 0.5, dp + 0.55, 'kt') } }
      // statue pairs on blocks at the attic, palmettes
      const s = cc + g * 9.6; fbox(S, P, s - 1.7, s + 1.7, SF.top, 24.6, 0, 1.9, 'kb'); for (const q of detail ? [-0.75, 0.75] : [0]) statue(D, ...P2(P, s + q, 1.0), 24.6, 3.5, outA(P), { side: (q > 0 ? 1 : -1) as 1 | -1 }); for (const q of detail ? [11.2, 12.2] : [11.7]) palmette(P, cc + g * q, 0.55, SF.attTop, 1.35)
    }
    if (detail) lump(D, ...P2(P, cc, dp - 0.4), 23.4, 0.8, 0.4, 1.3, Math.atan2(P.t[1], P.t[0]))
    statue(D, ...P2(P, cc, dp - 0.2), ap + 0.9, 1.9, outA(P))
    // Athena group on its arched pedestal
    const pd: XY[] = [[cc - 3.4, SF.att], [cc + 3.4, SF.att], [cc + 3.4, 28.6], [cc + 2.7, 28.8]]; for (let i = 0, k = detail ? 8 : 4; i <= k; i++) { const u = 1 - (2 * i) / k; pd.push([cc + 2.6 * u, 29.6 + 1.9 * (1 - u * u)]) } pd.push([cc - 2.7, 28.8], [cc - 3.4, 28.6]); extrude(S, P, pd, -1.6, 0.55)
    statue(D, ...P2(P, cc, -0.5), 31.22, 5.0, outA(P)); { const q = P.P(cc - 1.0, 34.2, 0.1), t = P.P(cc - 1.2, 37.0, 0.2), u = P.P(cc - 1.0, 31.6, 0.1); if (detail) { limb(D, u, q, 0.08, 0.08); limb(D, q, t, 0.08, 0.05); const sh = P2(P, cc + 1.1, 0.1); lump(D, sh[0], sh[1], 33.8, 0.8, 0.18, 0.8, Math.atan2(P.t[1], P.t[0]) + 0.4, 8) } }
    for (const g of [-1, 1]) statue(D, ...P2(P, cc + g * 2.2, -0.4), 28.8, 3.4, outA(P) - g * 0.6, { pose: 'seat', side: g as 1 | -1 })
  }
  mark('hall and portico')
  return { S, D, R, W, B, G }
}

/**
 * Night, from the one photo across the river: the terrace front floodlit up to the pavilions' gables with its windows
 * dark, the pleated dome pale and dim above a warmer drum, the gilding bright. The other sides are unlit for want of a photo.
 */
const flood = (k: number) => (p: V3, n: V3) => {
  if (Math.hypot(p[0] - DC[0], p[1] - DC[1]) < 10.2 && p[2] > SF.attTop + 0.1) return k * (p[2] < 33.2 ? 0.45 : 0.3)
  return n[2] > 0.6 ? 0 : p[1] > 32.4 && p[0] > -62 && p[0] < 27.4 && n[1] > -0.3 ? k * (p[2] > 21 ? 0.7 : 1) : 0
}
const GLASS = { name: 'glass-2', color: 0x728b90, roughness: 0.3 } // glass* never glows
const dome = (p: V3, n: V3) => (p[2] > 33 ? flood(1)(p, n) : 0)
if (import.meta.main) {
  for (const detail of [false, true]) {
    const m = buildKunstakademie(detail, process.argv.includes('-v'))
    writeModel(`models/dresden-kunstakademie${detail ? '.detail' : ''}.glb`, 'dresden-kunstakademie', [
      { part: m.S, material: { ...finish('sandstone', 0xd0b98f), floodlight: flood(1) } },
      { part: m.D, material: { ...finish('sandstone-old', 0x8b7a62), floodlight: flood(0.9) } },
      { part: m.R, material: finish('zinc-roof', 0x9aa6ae) },
      { part: m.W, material: { ...GLASS, floodlight: dome } },
      { part: m.B, material: finish('brick', 0x9a6450) }, // courtyard brick, doors and the dull red panels
      { part: m.G, material: { ...finish('gold', 0xf2bc48, 0.25, 1), floodlight: () => 0.9 } },
    ])
  }
}
