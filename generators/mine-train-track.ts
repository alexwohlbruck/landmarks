/**
 * The mine trains' track, for dlr-big-thunder-mountain.ts and wdw-big-thunder-mountain.ts:
 * rails on timber ties, the trestles under them, and the way the trains need through the rock.
 * Everything is drawn from the measured frames F; `open` says where the track is in the open,
 * `groundAt` the ground's height beside it.
 */
import type { TrackFrame } from './coaster-kit'
import { add, clearOf, dot, mul, poly, slab, tube, unit, type P2 } from './heidepark-krake'
import { cross, sub, type Part, type V3 } from './mesh'

export function mineTrack(F: TrackFrame[], open: boolean[], groundAt: number[]) {
  const on = (f: TrackFrame, l: number, u: number, t = 0): V3 => add(f.p, add(add(mul(f.left, l), mul(f.up, u)), mul(f.t, t)))
  /** Runs of frames that are drawn: the open track, and `deep` metres of each tunnel behind its mouth. */
  function runs(deep: number): number[][] {
    const n = F.length, show = F.map((_, i) => { for (let k = -Math.ceil(deep * 2); k <= deep * 2; k++) if (open[(i + k + n) % n]) return true; return false })
    const out: number[][] = [], from = show.indexOf(false)
    let run: number[] = []
    for (let k = 0; k <= n; k++) { const i = (from + k) % n; if (show[i] && k < n) run.push(i); else { if (run.length > 3) out.push(run); run = [] } }
    return out
  }
  /** Thins a run: a frame every `step` m, or where the track turns or rolls by `deg`. */
  function thin(run: number[], step: number, deg: number): TrackFrame[] {
    const c = Math.cos((deg * Math.PI) / 180), keep = [F[run[0]]]
    for (const i of run) { const f = F[i], l = keep[keep.length - 1]; if (Math.hypot(...sub(f.p, l.p)) > step || dot(f.t, l.t) < c || dot(f.up, l.up) < c) keep.push(f) }
    const end = F[run[run.length - 1]]
    if (keep[keep.length - 1] !== end) keep.push(end)
    return keep
  }
  /** Sweeps a strip of the track's section: from (l0, u0) to (l1, u1), facing (nl, nu). */
  function strip(p: Part, K: TrackFrame[], a: P2, b: P2, n: P2) {
    for (let i = 0; i + 1 < K.length; i++) {
      const f = K[i], g = K[i + 1], d = (q: TrackFrame) => unit(add(mul(q.left, n[0]), mul(q.up, n[1]))), A = on(f, ...a), B = on(f, ...b), C = on(g, ...b), D = on(g, ...a)
      p.tri(A, B, C, undefined, undefined, undefined, [d(f), d(f), d(g)]); p.tri(A, C, D, undefined, undefined, undefined, [d(f), d(g), d(g)])
    }
  }
  const free = clearOf(F, { hw: 0.95, hi: 2.35, w: 1.9, depth: 0.45 })

  const GAUGE = 1.0
  function fineTrack(rail: Part, timber: Part, gap = 1.1) {
    for (const run of runs(4)) {
      const K = thin(run, 6, 8)
      for (const sg of [1, -1]) {
        const c = (sg * GAUGE) / 2, r = 0.075, R: P2[] = [[c + r, -r], [c, 0], [c - r, -r], [c, -2 * r]]
        R.forEach((q, k) => { const w = R[(k + 1) % 4]; strip(rail, K, q, w, [(q[0] + w[0]) / 2 - c, (q[1] + w[1]) / 2 + r]) })
      }
      let d = 0
      for (let k = 1; k < run.length; k++) {
        const f = F[run[k]]
        d += Math.hypot(...sub(f.p, F[run[k - 1]].p))
        if (d < gap) continue
        d = 0
        const w = 0.98, h = 0.11, t = -0.15, b = -0.36, q = (l: number, u: number, x: number) => on(f, l, u, x)
        poly(timber, [q(w, t, h), q(-w, t, h), q(-w, t, -h), q(w, t, -h)], f.up)
        for (const s of [1, -1]) poly(timber, [q(w, t, s * h), q(-w, t, s * h), q(-w, b, s * h), q(w, b, s * h)], mul(f.t, s))
      }
    }
  }
  function lowTrack(rail: Part, timber: Part) {
    for (const run of runs(3)) {
      const K = thin(run, 16, 17)
      strip(timber, K, [1.15, -0.05], [-1.15, -0.05], [0, 1])
      strip(rail, K, [0.62, 0.03], [-0.62, 0.03], [0, 1])
      // Sides only where the track stands clear of the ground.
      for (let k = 0; k + 1 < K.length; k++) { const i = F.indexOf(K[k]); if (F[i].p[2] - groundAt[i] > 0.9) for (const s of [1, -1]) strip(timber, [K[k], K[k + 1]], [s * 1.15, -0.05], [s * 0.95, -0.6], [s, -0.2]) }
    }
  }
  /** The trestles: stringers under the ties, and battered bents down to the ground beside the track, each only where it stays out of the trains' way. */
  function trestles(p: Part, fine: boolean) {
    let bents = 0, missed = 0
    const every = fine ? 3 : 6, r = fine ? 0.15 : 0.24, high = (i: number) => F[i].p[2] - groundAt[i]
    for (const run of runs(0)) {
      let part: number[] = []
      const parts: number[][] = []
      for (const i of run) if (high(i) > 1.1) part.push(i); else { if (part.length > 5) parts.push(part); part = [] }
      if (part.length > 5) parts.push(part)
      for (const span of parts) {
        if (fine) { const K = thin(span, 5, 7); for (const l of [0.62, -0.62]) { strip(p, K, [l + 0.14, -0.36], [l + 0.14, -0.58], [1, 0]); strip(p, K, [l - 0.14, -0.36], [l - 0.14, -0.58], [-1, 0]); strip(p, K, [l + 0.14, -0.58], [l - 0.14, -0.58], [0, -1]) } }
        let d = every
        for (let k = 1; k < span.length; k++) {
          const i = span[k], f = F[i]
          d += Math.hypot(...sub(f.p, F[span[k - 1]].p))
          if (d < every) continue
          const g = Math.max(0, groundAt[i] - 0.5), side = unit([f.left[0], f.left[1], 0]), tilt = unit([f.left[0], f.left[1], f.left[2]]), cap = on(f, 0, -0.72), h = cap[2] - g
          const feet = [1, -1].map((s) => { const a = add(cap, mul(tilt, s * 0.85)), b: V3 = [a[0] + side[0] * s * h * 0.12, a[1] + side[1] * s * h * 0.12, g]; return [a, b] as [V3, V3] })
          if (!feet.every((q) => free(q, r, i, 4))) { missed++; continue }
          d = 0; bents++
          const sides = fine ? 4 : 3
          for (const q of feet) tube(p, q, [r, r], sides)
          slab(p, cap, mul(tilt, 1.12), mul(f.t, r), mul(unit(cross(tilt, f.t)), 0.14), fine ? '' : 'aA')
          if (h > 2.2) { const [[a, b], [c, e]] = feet, m = (x: V3, y: V3, t: number) => add(x, mul(sub(y, x), t)); tube(p, [m(a, b, 0.06), m(c, e, 0.9)], [r * 0.7, r * 0.7], 3); if (fine) tube(p, [m(c, e, 0.06), m(a, b, 0.9)], [r * 0.7, r * 0.7], 3) }
        }
      }
    }
    return { bents, missed }
  }

  /** The trains' way through the rock: its signed distance, negative inside; tunnels are cut `deep` metres in from their mouths. */
  function way(deep: number, hw: number, hi: number, under: number) {
    const S = 3, grid = new Map<string, number[]>()
    for (const run of runs(deep)) for (const i of run) for (let p = -1; p <= 1; p++) for (let q = -1; q <= 1; q++) { const k = `${Math.floor(F[i].p[0] / S) + p},${Math.floor(F[i].p[1] / S) + q}`; const g = grid.get(k); if (g) g.push(i); else grid.set(k, [i]) }
    const each = (x: number, y: number, z: number) => {
      let d = 9, near = -1
      for (const i of grid.get(`${Math.floor(x / S)},${Math.floor(y / S)}`) ?? []) {
        const f = F[i], dx = x - f.p[0], dy = y - f.p[1], n = Math.hypot(f.t[0], f.t[1]), a = Math.abs(dx * f.t[0] + dy * f.t[1]) / n
        if (a > 0.75) continue
        const l = Math.abs(dx * f.t[1] - dy * f.t[0]) / n, u = z - f.p[2], v = Math.max(l - hw, u - hi + 0.35 * Math.max(0, l - hw * 0.55), -under - u)
        if (v < d) { d = v; near = i }
      }
      return { d, near }
    }
    return each
  }
  /** Cuttings at the tunnels' mouths, for a map that opens its ground: from and to, m along the track, and the ground's height there. */
  function cuttings(list: { from: number; to: number; ground: number }[], z: (h: number) => number, HALF = 1.65) {
    const frames = (q: (typeof list)[number]) => thin(F.flatMap((f, i) => (f.s >= q.from && f.s <= q.to ? [i] : [])), 3, 10), flat = (f: TrackFrame): V3 => unit([f.left[0], f.left[1], 0])
    return {
      /** The outlines for the catalog's `opening`: [x, z], z south. */
      outlines: () => list.map((q) => { const K = frames(q), side = (s: number) => K.map((f): P2 => [+(f.p[0] + s * HALF * flat(f)[0]).toFixed(2), +-(f.p[1] + s * HALF * flat(f)[1]).toFixed(2)]); return [...side(1), ...side(-1).reverse()] }),
      /** Their floors and walls. Both ends stay open, one to the tunnel and one level with the ground; a low sill closes the floor there. */
      draw(p: Part) {
        for (const q of list) {
          const K = frames(q), top = z(q.ground) + 0.1, P = (f: TrackFrame, s: number, u: number): V3 => [f.p[0] + s * HALF * flat(f)[0], f.p[1] + s * HALF * flat(f)[1], u], floor = (f: TrackFrame) => f.p[2] - 0.5
          for (let i = 0; i + 1 < K.length; i++) {
            const a = K[i], b = K[i + 1]
            poly(p, [P(a, 1, floor(a)), P(a, -1, floor(a)), P(b, -1, floor(b)), P(b, 1, floor(b))], [0, 0, 1])
            for (const s of [1, -1]) poly(p, [P(a, s, floor(a)), P(b, s, floor(b)), P(b, s, top), P(a, s, top)], mul(flat(a), -s))
          }
          for (const [f, s] of [[K[0], 1], [K[K.length - 1], -1]] as [TrackFrame, number][]) poly(p, [P(f, 1, floor(f)), P(f, -1, floor(f)), P(f, -1, floor(f) + 0.3), P(f, 1, floor(f) + 0.3)], mul(unit([f.t[0], f.t[1], 0]), s))
        }
      },
    }
  }
  return { on, runs, thin, strip, free, fineTrack, lowTrack, trestles, way, cuttings }
}
