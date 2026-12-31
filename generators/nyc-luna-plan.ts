/**
 * Parts shared by Luna Park's three smaller Zamperla coasters, Coney Island
 * (nyc-steeplechase, nyc-tickler, nyc-circus-coaster): the ladder track, posts
 * and beams that keep out of the trains' way, bulb hoops, and the lettering of
 * their boards. Not a model: nothing is written when it runs.
 */
import { add, clearOf, dot, mul, poly, slab, tube, unit, walls, type Clear, type P2 } from './heidepark-krake'
import { Pen, strokes, type Pt } from './lettering'
import { Part, cross, sub, type V3 } from './mesh'
import { off, sections, type Hang } from './nyc-soarin-eagle'
import { pipe, type Ride } from './nyc-tonys-express'

/** Distance along the closed line of keys at each key. */
export const alongKeys = (K: number[][]) => K.reduce((o, k, i) => { const n = K[(i + 1) % K.length]; o.push(o[i] + Math.hypot(n[0] - k[0], n[1] - k[1], n[2] - k[2])); return o }, [0])
export const rod = (p: Part, a: V3, b: V3, r: number, n: number, cap: boolean | 'both' = false) => tube(p, [a, b], [r, r], n, cap)
/** An upright box between two corners. */
export const box = (p: Part, x0: number, x1: number, y0: number, y1: number, z0: number, z1: number, skip = '') => slab(p, [(x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2], [(x1 - x0) / 2, 0, 0], [0, (y1 - y0) / 2, 0], [0, 0, (z1 - z0) / 2], skip)

/** Two round rails joined like a ladder every `tie` m, or by a zigzag; `deep` stretches have plates down from the rails. */
export function ladder(p: Part, F: Hang[], o: { gauge: number; r: number; tie: number; deg: number; zigzag?: boolean; deep?: [number, number][] }) {
  const K = sections(F, o.deg, 4), g = o.gauge / 2
  for (const s of [1, -1]) pipe(p, K, s * g, -o.r, o.r, o.r, 4)
  const step = Math.max(1, Math.round(o.tie / F[1].s))
  for (let i = 0, k = 0; i < F.length; i += step, k++) {
    const a = F[i], b = o.zigzag ? F[(i + step) % F.length] : a, s = o.zigzag && k % 2 ? -1 : 1, A = off(a, s * g, -o.r), B = off(b, -s * g, -o.r), w = mul(a.t, 0.055)
    poly(p, [add(A, w), add(B, w), sub(B, w), sub(A, w)], a.up, true)
  }
  for (const [s0, s1] of o.deep ?? []) {
    const S = sections(F.filter((f) => f.s >= s0 && f.s <= s1), o.deg, 6).slice(0, -1)
    for (let i = 0; i + 1 < S.length; i++) for (const s of [1, -1]) poly(p, [off(S[i], s * g, -o.r), off(S[i + 1], s * g, -o.r), off(S[i + 1], s * g, -0.36), off(S[i], s * g, -0.36)], mul(S[i].left, s), true)
  }
}
/** The low model's track: a flat four-sided band as wide as the real one looks. */
export const band = (p: Part, F: Hang[], deg: number) => pipe(p, sections(F, deg, 5), 0, -0.13, 0.86, 0.19, 4)

/** What stands under a ride: it knows the trains' way and which places on the track are held. */
export class Frame {
  held: number[] = []
  lost: string[] = []
  free: Clear
  private T: number
  constructor(public p: Part, public F: Hang[], public fine: boolean, way: Ride, public sides: number, private foot?: Part) {
    this.free = clearOf(F, { hw: way.half + 0.08, hi: way.high, w: way.wide * 2, depth: way.deep }); this.T = F.length * F[1].s
  }
  far(s: number) { return this.held.reduce((m, h) => { const d = Math.abs(h - s); return Math.min(m, d, this.T - d) }, 99) }
  private pad(q: P2) { if (this.fine && this.foot) box(this.foot, q[0] - 0.32, q[0] + 0.32, q[1] - 0.32, q[1] + 0.32, 0, 0.12, 'd') }
  /** A column, moved up to 0.8 m aside where a train would touch it. */
  stand(x: number, y: number, top: number, r: number): P2 | undefined {
    for (const d of [0, 0.25, 0.5, 0.8]) for (let k = 0; k < (d ? 12 : 1); k++) {
      const q: P2 = [x + d * Math.cos(k * 0.5236), y + d * Math.sin(k * 0.5236)]
      if (!this.free([[...q, 0], [...q, top]], r, 0, 0)) continue
      rod(this.p, [...q, 0], [...q, top], r, this.sides, true); this.pad(q)
      if (this.fine && top > 5 && this.foot) for (const z of [0.36, 0.72]) rod(this.p, [...q, top * z - 0.07], [...q, top * z + 0.07], r * 1.4, this.sides, 'both')
      return q
    }
    this.lost.push(`column ${x}, ${y}`)
    return undefined
  }
  /** A level or raked beam, and a stub from it to any track just over it. Where a train would touch it, only the ends that reach their columns stay. */
  beam(a: V3, b: V3, r: number, stubs = true) {
    const L0 = Math.hypot(...sub(b, a)), n = Math.ceil(L0 / 0.4), at = (k: number) => add(a, mul(sub(b, a), k / n)), ok = Array.from({ length: n }, (_, k) => this.free([at(k), at(k + 1)], r, 0, 0))
    if (ok.includes(false)) {
      const i = ok.indexOf(false), j = ok.lastIndexOf(false) + 1
      this.lost.push(`beam ${a.map((v) => v.toFixed(1))} to ${b.map((v) => v.toFixed(1))}, ${((i * L0) / n).toFixed(1)} to ${((j * L0) / n).toFixed(1)} m`)
      // An end is worth keeping only where it carries track.
      const carries = (p: V3, q: V3) => this.F.some((f) => { const d = sub(q, p), u = dot(sub(f.p, p), d) / dot(d, d), c = add(p, mul(d, u)), h = f.p[2] - c[2]; return u > 0 && u < 1 && h > 0.2 && h < 1.6 && Math.hypot(f.p[0] - c[0], f.p[1] - c[1]) < 0.27 })
      if (i > 1 && carries(a, at(i - 1))) this.beam(a, at(i - 1), r, stubs)
      if (n - j > 1 && carries(at(j + 1), b)) this.beam(at(j + 1), b, r, stubs)
      return false
    }
    rod(this.p, a, b, r, this.sides, 'both')
    if (stubs) {
      const d = sub(b, a), L = dot(d, d)
      this.F.forEach((f, i) => {
        const u = dot(sub(f.p, a), d) / L, q = add(a, mul(d, u)), h = f.p[2] - q[2]
        if (u < 0 || u > 1 || h < 0.2 || h > 1.6 || Math.hypot(f.p[0] - q[0], f.p[1] - q[1]) > 0.27 || this.far(f.s) < 1.5) return
        if (this.free([q, off(f, 0, -0.2)], 0.1, i, 2)) { rod(this.p, q, off(f, 0, -0.1), r * 0.8, this.sides); this.held.push(f.s) }
      })
    }
    return true
  }
  /** Arms from a column at (x, y) out to each stretch of track that passes within `far` m. */
  arms(x: number, y: number, top: number, far: number, r: number) {
    const F = this.F, N = F.length, d = (i: number) => Math.hypot(F[(i + N) % N].p[0] - x, F[(i + N) % N].p[1] - y)
    F.forEach((f, i) => {
      if (d(i) > far || d(i) > d(i + 1) || d(i) >= d(i - 1) || f.p[2] > top + 0.6 || f.p[2] < 1.6 || this.far(f.s) < 1.2) return
      const q = off(f, 0, -0.3), a: V3 = [x, y, Math.max(0.3, q[2] - 0.25 * d(i))]
      if (!this.free([a, q], r, i, 3)) return
      rod(this.p, a, q, r, 4); rod(this.p, q, off(f, 0, -0.1), r, 4); this.held.push(f.s)
    })
  }
  /** Holds what nothing holds yet: a post straight under it, or one beside it with an arm across. */
  posts(gap: number, r: number, low: number, raked = false, knee = 0) {
    let bare = 0
    this.F.forEach((f, i) => {
      if (this.far(f.s) < gap) { bare = 0; return }
      if ((bare += this.F[1].s) < 0.9) return
      if (f.p[2] < low) return
      const l = unit([f.left[0], f.left[1], 0]), top = off(f, 0, -0.32)
      for (const d of [0, 0.9, -0.9, 1.3, -1.3, 1.8, -1.8, 2.4, -2.4, 3, -3]) {
        const q = add(top, mul(l, d)), g: P2 = [q[0], q[1]], z = top[2] - (d ? 0.1 : 0), e = z - knee * Math.abs(d)
        if (d && e < 0.6) continue
        if (!this.free(d ? [[...g, 0], [...g, e], [top[0], top[1], z]] : [[...g, 0], top], r, i, 2.5)) continue
        rod(this.p, [...g, 0], [...g, d ? e + r : z], r, this.sides, !!d)
        if (d) rod(this.p, [...g, e], [top[0], top[1], z], r * 0.9, this.sides, true)
        rod(this.p, [top[0], top[1], z], off(f, 0, -0.1), r * 0.7, 4)
        this.pad(g); this.held.push(f.s); bare = 0
        // A raked strut along the track, on every tall post that has room for one.
        if (raked && z > 4.5) for (const s of [1, -1]) { const u = unit([f.t[0], f.t[1], 0]), a: V3 = [g[0], g[1], z * 0.72], b: V3 = [g[0] + u[0] * s * z * 0.3, g[1] + u[1] * s * z * 0.3, 0]; if (this.free([b, a], r * 0.8, 0, 0)) { rod(this.p, b, a, r * 0.8, this.sides); break } }
        return
      }
    })
  }
  done() {
    const H = [...this.held].sort((a, b) => a - b)
    if (this.lost.length) console.log('in the way:', this.lost.join(' | '))
    console.log(`${H.length} places held, widest gap ${Math.max(...H.map((s, i) => (i ? s - H[i - 1] : s + this.T - H[H.length - 1]))).toFixed(1)} m`)
  }
}

/** A strip bent over from a to b in a half ellipse `rise` high, with bulbs along it. */
export function hoop(p: Part, bulbs: Part | undefined, a: V3, b: V3, rise: number, w: number, n: number) {
  const m = mul(add(a, b), 0.5), h = mul(sub(b, a), 0.5), at = (k: number): V3 => { const t = Math.PI * (1 - k / n); return add(m, add(mul(h, Math.cos(t)), [0, 0, rise * Math.sin(t)])) }
  tube(p, Array.from({ length: n + 1 }, (_, k) => at(k)), Array(n + 1).fill(w), 4)
  if (bulbs) for (let k = 0.5; k < n; k++) bead(bulbs, add(at(k), [0, 0, w + 0.05]), 0.09)
}
/** A bulb: an eight-faced bead. */
export function bead(p: Part, c: V3, r: number) {
  const e: V3[] = [[r, 0, 0], [0, r, 0], [-r, 0, 0], [0, -r, 0]]
  for (const s of [1, -1]) e.forEach((a, k) => { const b = e[(k + 1) % 4], z: V3 = [0, 0, s * r]; poly(p, [add(c, a), add(c, b), add(c, z)], add(add(a, b), z)) })
}
/** A handrail: two rails and its posts, about every 1.6 m, along a line on the deck. */
export function handrail(p: Part, line: V3[], h = 1.05) {
  for (let i = 0; i + 1 < line.length; i++) {
    const a = line[i], b = line[i + 1], m = Math.max(1, Math.round(Math.hypot(...sub(b, a)) / 1.6))
    for (const z of [h / 2, h]) rod(p, add(a, [0, 0, z]), add(b, [0, 0, z]), 0.05, 3)
    for (let k = i ? 1 : 0; k <= m; k++) { const q = add(a, mul(sub(b, a), k / m)); rod(p, q, add(q, [0, 0, h]), 0.05, 3) }
  }
}
/** A gabled roof over a rectangle, its ridge along x (`along` 'x') or y, with closed gables above the eaves. */
export function gable(roof: Part, trim: Part, x0: number, x1: number, y0: number, y1: number, eave: number, ridge: number, along: 'x' | 'y' = 'x', t = 0.16) {
  const X = along === 'x', q = (u: number, v: number, z: number): V3 => (X ? [u, v, z] : [v, u, z]), [u0, u1, v0, v1] = X ? [x0, x1, y0, y1] : [y0, y1, x0, x1], m = (v0 + v1) / 2
  for (const [v, s] of [[v0, -1], [v1, 1]]) {
    const r = [q(u0, v, eave), q(u1, v, eave), q(u1, m, ridge), q(u0, m, ridge)], o = q(0, s * (ridge - eave), 0), up: V3 = [o[0], o[1], (v1 - v0) / 2], d = r.map((a) => add(a, [0, 0, -t]))
    poly(roof, r, up); poly(trim, d, mul(up, -1)); poly(trim, [r[0], r[1], d[1], d[0]], q(0, s, 0))
  }
  for (const [u, s] of [[u0, -1], [u1, 1]]) poly(trim, [q(u, v0, eave - t), q(u, v0, eave), q(u, m, ridge), q(u, v1, eave), q(u, v1, eave - t)], q(s, 0, 0))
}
/** A box building with walls only. */
export const hut = (p: Part, x0: number, x1: number, y0: number, y1: number, top: number) => walls(p, [[x0, y0], [x1, y0], [x1, y1], [x0, y1]], 0, top)

// ---------------------------------------------------------------- lettering ----
/** Fat capitals with thin slab serifs for a cap height of 1: heavy strokes, light strokes, width. */
function glyph(c: string): [Pt[][], Pt[][], number] {
  const a = new Pen(), b = new Pen(), T = 0.95, B = 0.05, bar = (x0: number, x1: number, z: number) => b.moveTo([x0, z]).lineTo([x1, z]), stem = (x: number) => a.moveTo([x, 0]).lineTo([x, 1])
  let w = 0.56
  if (c === 'S') { a.moveTo([0.42, 0.72]).cubicTo([0.38, 0.98], [0.08, 0.95], [0.12, 0.68], 4).cubicTo([0.14, 0.5], [0.42, 0.52], [0.42, 0.3], 4).cubicTo([0.42, 0.03], [0.1, 0.03], [0.1, 0.3], 4) }
  if (c === 'T') { stem(0.28); bar(0, 0.56, T); b.moveTo([0.03, 1]).lineTo([0.03, 0.72]); b.moveTo([0.53, 1]).lineTo([0.53, 0.72]); bar(0.13, 0.43, B) }
  if (c === 'E' || c === 'L') { stem(0.17); bar(0.02, 0.5, B); b.moveTo([0.48, 0]).lineTo([0.48, 0.3]); if (c === 'E') { bar(0.02, 0.5, T); b.moveTo([0.48, 1]).lineTo([0.48, 0.72]); bar(0.2, 0.4, 0.52) } else bar(0.02, 0.32, T); w = 0.54 }
  if (c === 'P' || c === 'R') { stem(0.17); bar(0.02, 0.3, T); bar(0.02, 0.32, B); a.moveTo([0.2, 0.92]).cubicTo([0.52, 0.96], [0.52, 0.44], [0.2, 0.48], 5); if (c === 'R') a.moveTo([0.28, 0.46]).lineTo([0.46, 0.04]); w = c === 'R' ? 0.6 : 0.54 }
  if (c === 'C') { a.moveTo([0.42, 0.72]).cubicTo([0.38, 0.98], [0.11, 0.95], [0.11, 0.5], 4).cubicTo([0.11, 0.05], [0.38, 0.02], [0.42, 0.28], 4) }
  if (c === 'H') { stem(0.14); stem(0.46); bar(0.14, 0.46, 0.5); for (const z of [T, B]) { bar(0, 0.27, z); bar(0.33, 0.6, z) } w = 0.62 }
  if (c === 'A') { a.moveTo([0.28, 1]).lineTo([0.46, 0]); b.moveTo([0.27, 0.97]).lineTo([0.08, 0]); bar(0.13, 0.42, 0.3); bar(0, 0.18, B); bar(0.34, 0.58, B); w = 0.6 }
  if (c === 'I') { stem(0.17); bar(0.02, 0.32, T); bar(0.02, 0.32, B); w = 0.36 }
  if (c === 'K') { stem(0.14); bar(0, 0.28, T); bar(0, 0.28, B); b.moveTo([0.18, 0.45]).lineTo([0.46, 0.96]); a.moveTo([0.24, 0.55]).lineTo([0.48, 0.03]); w = 0.6 }
  if (c === ' ') w = 0.3
  return [a.paths, b.paths, w]
}
/** Writes `text` between u0 and u1, standing on v0 and `cap` high. */
export function write(p: Part, text: string, u0: number, u1: number, v0: number, cap: number, place: (u: number, v: number, w: number) => V3, flat: boolean, heavy = 0.17) {
  const G = text.split('').map(glyph), k = (u1 - u0) / (G.reduce((s, g) => s + g[2] + 0.07, 0) - 0.07)
  let u = u0
  for (const [a, b, w] of G) {
    const at = u, q = (x: number, y: number, z: number) => place(at + x * k, v0 + y * cap, z)
    strokes(p, a, { lines: [heavy / 2, 1 - heavy / 2], width: heavy, depth: 0.05, flat, place: q }); strokes(p, b, { lines: [0.045, 0.955], width: 0.09, depth: 0.045, flat, place: q })
    u += (w + 0.07) * k
  }
}
/** A place on a board: u to the reader's right along `d`, v up, w towards the reader. */
export const board = (c: V3, d: P2) => (u: number, v: number, w: number): V3 => [c[0] + d[0] * u + d[1] * w, c[1] + d[1] * u - d[0] * w, c[2] + v]
/** A flat shape on a board, drawn as a fan from `m`; `both` closes the back too, `edge` m behind. */
export function shape(p: Part, q: (u: number, v: number, w: number) => V3, R: Pt[], m: Pt, w: number, edge = 0) {
  const o = sub(q(0, 0, 1), q(0, 0, 0))
  R.forEach((a, i) => {
    const b = R[(i + 1) % R.length]
    poly(p, [q(...m, w), q(...a, w), q(...b, w)], o)
    if (!edge) return
    const e = sub(q(...b, 0), q(...a, 0)), n = cross(e, o), mid = sub(mul(add(q(...a, 0), q(...b, 0)), 0.5), q(...m, 0))
    poly(p, [q(...a, w), q(...b, w), q(...b, w - edge), q(...a, w - edge)], dot(n, mid) > 0 ? n : mul(n, -1))
    poly(p, [q(...m, w - edge), q(...a, w - edge), q(...b, w - edge)], mul(o, -1))
  })
}
export const oval = (c: Pt, rx: number, ry: number, n: number, a0 = 0, a1 = 2 * Math.PI): Pt[] => Array.from({ length: a1 - a0 > 6.2 ? n : n + 1 }, (_, k) => { const t = a0 + ((a1 - a0) * k) / n; return [c[0] + rx * Math.cos(t), c[1] + ry * Math.sin(t)] })
/** A sign's spotlight on its bracket: a dark housing with a pale face turned to the board. */
export function spot(dark: Part, lamp: Part, q: (u: number, v: number, w: number) => V3, u: number, v: number) {
  rod(dark, q(u, v - 0.45, 0), q(u, v, 0.85), 0.045, 3)
  slab(dark, q(u, v, 0.95), mul(sub(q(1, 0, 0), q(0, 0, 0)), 0.16), mul(sub(q(0, 0, 1), q(0, 0, 0)), 0.09), [0, 0, 0.12])
  poly(lamp, [q(u - 0.13, v - 0.1, 0.85), q(u + 0.13, v - 0.1, 0.85), q(u + 0.13, v + 0.1, 0.85), q(u - 0.13, v + 0.1, 0.85)], sub(q(0, 0, 0), q(0, 0, 1)))
}
