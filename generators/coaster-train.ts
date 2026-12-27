/**
 * A train that runs round a coaster's own measured track, as rigid glTF nodes
 * with one looping clip (STYLE.md, "Animation"): one node per car, each moved
 * by its own translation and rotation, all cars sharing their meshes.
 *
 * The speed is the train's own: the station's and the lift's pace is given,
 * and from the crest to the brakes it follows the energy check the generators
 * already make (head lost per metre is a + b x head). Keyframes are placed
 * only where a straight blend between them would leave the track by more than
 * a given distance, so a long lift costs two and a loop costs a dozen.
 * Only the close-up model gets a train.
 *
 * Author a car with x forward, y to the riders' left and z up, its origin on
 * the rails' tops half way along the car. Under an inverted or suspended
 * track, whose frames' up is still the riders' up, the car hangs below z = 0.
 */
import type { AnimationSpec, GlbOptions, MaterialSpec, NodeSpec, Quat } from './mesh'
import { Part, cross, sub, type V3 } from './mesh'

/** A place on the track; `p` is the rails' top. `TrackFrame` and `Hang` both fit. */
export interface Place { p: V3; t: V3; up: V3; s: number }
export type CarParts = Array<{ part: Part; material: MaterialSpec }>

export interface Ride {
  /** Where the train's middle stands in the station, m along the track. */
  start: number
  /** Where the chain lets go and where the brakes begin. */
  crest: number
  brake: number
  /** Where the chain takes hold; the train rolls out of the station at `creep` until then. */
  lift: number
  /** Speeds in m/s. */
  creep: number
  chain: number
  /** Head lost per metre: a + b x head. */
  losses: [number, number]
  /** Seconds in the station. */
  dwell: number
  /**
   * Launches and mid-course brakes, in ride order: from `from` to `to` the
   * train is driven or slowed evenly to `speed`. A ride with a launch and no
   * lift puts `lift` and `crest` where its first launch begins.
   */
  drives?: { from: number; to: number; speed: number }[]
}

/**
 * A shuttle's ride on an open track: a chain tows the train backwards from the
 * station to `back`, it runs forwards through everything and up the far end,
 * where a second chain takes it on to `front`; then it runs home backwards, is
 * slowed in the station, rolls a little way up the first lift and comes to rest.
 * All places are those of the train's middle.
 */
export interface Shuttle {
  start: number
  back: number
  front: number
  /** Where the second chain waits; the train must reach it by itself. */
  catch: number
  /** The chains' speed, m/s. */
  chain: number
  losses: [number, number]
  /** The station's brakes: the stretch, and how hard they slow the train on its way back and at the end, m/s2. */
  brakes: { from: number; to: number; slow: number; stop: number }
  /** Seconds in the station, and at the top of either lift. */
  dwell: number
  hold: number
}

/**
 * A ride in several legs, some of them backwards, that change over at switches
 * (Expedition Everest). Each leg has its own open line of track, and always
 * faces the way the train faces: a leg run backwards has places that fall.
 * Where one leg ends the next begins, on a stretch both lines share, at least
 * a train long. The last leg must end where the first began.
 */
export interface Journey {
  legs: {
    F: Place[]
    /** Where the train's middle sets out; without it, at the same place along the line as the last leg ended. */
    from?: number
    /** The leg's stretches in order: to `to` at `speed`, taken up or braked for at `by` m/s2 (1 if not given), or rolling freely where no speed is given. */
    runs: { to: number; speed?: number; by?: number }[]
    /** The train rolls until it stands of itself, before the last `to`, and at least as far as here. */
    swing?: number
    /** Seconds it stands at the leg's end. */
    hold: number
  }[]
  losses: [number, number]
  /** Seconds in the station before it sets out. */
  dwell: number
}

const add = (a: V3, b: V3): V3 => [a[0] + b[0], a[1] + b[1], a[2] + b[2]]
const mul = (a: V3, k: number): V3 => [a[0] * k, a[1] * k, a[2] * k]
const dot = (a: V3, b: V3) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2]
const unit = (a: V3): V3 => mul(a, 1 / (Math.hypot(...a) || 1))

/** The turn that takes x, y, z to the train's forward, left and up. */
function turn(t: V3, up: V3): Quat {
  const l = cross(up, t), m = [[t[0], l[0], up[0]], [t[1], l[1], up[1]], [t[2], l[2], up[2]]], tr = m[0][0] + m[1][1] + m[2][2]
  if (tr > 0) { const k = 2 * Math.sqrt(tr + 1); return [(m[2][1] - m[1][2]) / k, (m[0][2] - m[2][0]) / k, (m[1][0] - m[0][1]) / k, k / 4] }
  const i = m[0][0] > m[1][1] && m[0][0] > m[2][2] ? 0 : m[1][1] > m[2][2] ? 1 : 2, j = (i + 1) % 3, n = (i + 2) % 3
  const k = 2 * Math.sqrt(1 + m[i][i] - m[j][j] - m[n][n]), q: Quat = [0, 0, 0, (m[n][j] - m[j][n]) / k]
  q[i] = k / 4; q[j] = (m[j][i] + m[i][j]) / k; q[n] = (m[n][i] + m[i][n]) / k
  return q
}
const qdot = (a: Quat, b: Quat) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2] + a[3] * b[3]

/** The track as a closed line, or an open one: where a car whose axles are `base` apart stands with its middle at `s`. */
export function trackAt(F: Place[], open = false) {
  const T = F[F.length - 1].s + (open ? 0 : Math.hypot(...sub(F[0].p, F[F.length - 1].p)))
  const at = (s: number) => {
    s = open ? Math.max(0, Math.min(T, s)) : ((s % T) + T) % T
    let a = 0, b = F.length
    while (b - a > 1) { const m = (a + b) >> 1; if (F[m].s <= s) a = m; else b = m }
    const f = F[a], g = F[(a + 1) % F.length], k = (s - f.s) / ((a + 1 < F.length ? g.s : T) - f.s || 1), mix = (x: V3, y: V3) => add(mul(x, 1 - k), mul(y, k))
    return { p: mix(f.p, g.p), up: mix(f.up, g.up) }
  }
  const pose = (s: number, base: number): { p: V3; q: Quat } => {
    const a = at(s + base / 2), b = at(s - base / 2), t = unit(sub(a.p, b.p)), u = add(a.up, b.up)
    return { p: mul(add(a.p, b.p), 0.5), q: turn(t, unit(sub(u, mul(t, dot(u, t))))) }
  }
  return { T, at, pose }
}

/** Where the train's middle is at each time: samples `dt` apart over one loop, starting in the station. */
function timetable(F: Place[], r: Ride, length: number, dt: number) {
  const { T, at } = trackAt(F), ds = 0.25, n = Math.round(T / ds), step = T / n, rel = (s: number) => (((s - r.start) % T) + T) % T
  const crest = rel(r.crest), brake = rel(r.brake), lift = rel(r.lift)
  // The whole train rises and falls, not its middle alone.
  const height = (s: number) => [-0.4, -0.2, 0, 0.2, 0.4].reduce((h, k) => h + at(r.start + s + k * length).p[2], 0) / 5
  const drives = (r.drives ?? []).map((d) => ({ from: rel(d.from), to: rel(d.to), speed: d.speed, v0: 0 })), v = new Float64Array(n + 1)
  let head = height(crest) + r.chain ** 2 / 19.62, slowest = Infinity, fastest = 0
  for (let i = 0; i <= n; i++) {
    const s = i * step
    if (s < lift) v[i] = r.creep
    else if (s < crest) v[i] = r.chain
    else if (s < brake) {
      const d = drives.find((q) => s >= q.from && s <= q.to)
      if (d) {
        d.v0 ||= Math.max(0.5, v[i - 1])
        const k = Math.min(1, (s - d.from + step) / (d.to - d.from)); v[i] = Math.sqrt(d.v0 ** 2 + (d.speed ** 2 - d.v0 ** 2) * k)
        head = height(s) + v[i] ** 2 / 19.62; fastest = Math.max(fastest, v[i]); continue
      }
      const e = head - height(s)
      if (e <= 0.05) throw new Error(`the train stalls ${s.toFixed(0)} m from the station`)
      v[i] = Math.sqrt(19.62 * e); head -= (r.losses[0] + r.losses[1] * e) * step
      if (s > crest + length) slowest = Math.min(slowest, v[i])
      fastest = Math.max(fastest, v[i])
    } else v[i] = r.creep
  }
  // Gentle starts and stops wherever something other than gravity drives the train.
  v[0] = v[n] = 0
  for (let i = 1; i <= n; i++) if (i * step < crest || i * step >= brake) v[i] = Math.min(v[i], Math.sqrt(v[i - 1] ** 2 + 2 * 1 * step))
  for (let i = n - 1; i >= 0; i--) if (i * step >= brake || i * step < crest) v[i] = Math.min(v[i], Math.sqrt(v[i + 1] ** 2 + 2 * (i * step >= brake ? 4 : 1) * step))
  // The brakes take hold at full speed.
  for (let i = Math.ceil(brake / step), u = v[i - 1]; i < n && u > r.creep; i++) { u = Math.sqrt(Math.max(r.creep ** 2, u * u - 2 * 5 * step)); v[i] = Math.min(Math.max(v[i], u), Math.sqrt(2 * 5 * (n - i) * step)) }
  const t = new Float64Array(n + 1)
  for (let i = 1; i <= n; i++) t[i] = t[i - 1] + (2 * step) / (v[i] + v[i - 1])
  const run = t[n], total = run + r.dwell, m = Math.round(total / dt), out: number[] = []
  for (let k = 0, i = 0; k <= m; k++) {
    const x = Math.min(run, Math.max(0, (k * total) / m - r.dwell))
    while (i < n - 1 && t[i + 1] < x) i++
    // Constant acceleration between two samples.
    const u = x - t[i], a = (v[i + 1] - v[i]) / (t[i + 1] - t[i] || 1)
    out.push(r.start + Math.min(T, i * step + v[i] * u + (a * u * u) / 2))
  }
  return { s: out, total, slowest, fastest }
}

/** The same for a shuttle, there and back. */
function shuttletable(F: Place[], r: Shuttle, length: number, dt: number) {
  const { T, at } = trackAt(F, true), ds = 0.1
  if (r.back < length / 2 || r.front > T - length / 2) throw new Error(`the train runs off the track: its middle must stay between ${(length / 2).toFixed(1)} and ${(T - length / 2).toFixed(1)}`)
  const height = (s: number) => [-0.4, -0.2, 0, 0.2, 0.4].reduce((h, k) => h + at(s + k * length).p[2], 0) / 5
  /** Place, speed and time, one row for each step. */
  const S = [r.start], V = [0], t = [0]
  let slowest = Infinity, fastest = 0
  const put = (s: number, v: number) => { const n = S.length - 1; t.push(t[n] + (2 * Math.abs(s - S[n])) / (v + V[n] || 1)); S.push(s); V.push(v) }
  const wait = (seconds: number) => { const n = S.length - 1; t.push(t[n] + seconds); S.push(S[n]); V.push(0) }
  const tow = (to: number) => {
    const from = S[S.length - 1], L = Math.abs(to - from), n = Math.max(2, Math.ceil(L / ds))
    for (let i = 1; i <= n; i++) { const x = (i * L) / n; put(from + ((to - from) * i) / n, i === n ? 0 : Math.min(r.chain, Math.sqrt(2 * Math.min(x, L - x)))) }
  }
  /** Lets go of the standing train: it rolls the way `d` until it stands again, there or, with `home`, in the station. */
  const roll = (d: 1 | -1, slow: boolean, home = false) => {
    let s = S[S.length - 1], head = height(s), e = 0
    for (;;) {
      const q = s + d * ds, braked = slow && s > r.brakes.from && s < r.brakes.to
      head -= (r.losses[0] + r.losses[1] * e + (braked ? r.brakes.slow / 9.81 : 0)) * ds
      if (home && q >= r.start) return put(r.start, 0)
      const h = height(q), next = head - h
      if (next <= 0) { if (e <= 0) throw new Error(`the train does not roll from ${s.toFixed(0)} m`); return put(s + (d * ds * e) / (e - next), 0) }
      const v = Math.sqrt(19.62 * next), kept = home ? Math.min(v, Math.sqrt(2 * r.brakes.stop * (r.start - q))) : v
      if (!slow && !home || q > r.brakes.to) { fastest = Math.max(fastest, v); if (h >= height(q - ds) && h >= height(q + ds)) slowest = Math.min(slowest, v) }
      put(q, kept); s = q; e = next
      if (d > 0 ? s > r.front : s < r.back) throw new Error(`the train runs past its chain at ${s.toFixed(0)} m`)
    }
  }
  wait(r.dwell); tow(r.back); wait(r.hold)
  roll(1, false)
  const far = S[S.length - 1]
  if (far < r.catch) throw new Error(`the train turns back ${far.toFixed(0)} m along, short of its second chain`)
  wait(r.hold / 2); tow(r.front); wait(r.hold)
  roll(-1, true)
  if (S[S.length - 1] > r.brakes.from) throw new Error(`the train stops ${S[S.length - 1].toFixed(0)} m along on its way home`)
  roll(1, false, true)
  if (S[S.length - 1] !== r.start) throw new Error('the train does not come back to its place in the station')
  const total = t[t.length - 1], m = Math.round(total / dt), out: number[] = []
  for (let k = 0, i = 0; k <= m; k++) {
    const x = (k * total) / m
    while (i < t.length - 2 && t[i + 1] < x) i++
    const u = x - t[i], w = t[i + 1] - t[i], a = (V[i + 1] - V[i]) / (w || 1)
    out.push(S[i] + Math.sign(S[i + 1] - S[i]) * (V[i] * u + (a * u * u) / 2))
  }
  return { s: out, total, slowest, fastest }
}

/** The same for a ride in legs; `line` says which leg's track each sample is on. */
function legtable(r: Journey, length: number, dt: number) {
  const ds = 0.1, S: number[] = [], V: number[] = [], t: number[] = [], K: number[] = []
  let slowest = Infinity, fastest = 0, here = r.legs[0].from ?? 0
  const put = (k: number, s: number, v: number, wait = 0) => { const n = S.length - 1; t.push(n < 0 ? 0 : t[n] + (wait || (K[n] === k ? (2 * Math.abs(s - S[n])) / (v + V[n] || 1) : 0))); S.push(s); V.push(v); K.push(k) }
  r.legs.forEach((leg, k) => {
    const { T, at } = trackAt(leg.F, true), height = (s: number) => [-0.4, -0.2, 0, 0.2, 0.4].reduce((h, q) => h + at(s + q * length).p[2], 0) / 5
    let s = leg.from ?? here, v = 0
    put(k, s, 0)
    if (!k) put(k, s, 0, r.dwell)
    const end = leg.runs[leg.runs.length - 1].to, d = Math.sign(end - s)
    if (Math.min(s, end) < length / 2 - 0.01 || Math.max(s, end) > T - length / 2 + 0.01) throw new Error(`leg ${k + 1}: the train's middle must stay between ${(length / 2).toFixed(1)} and ${(T - length / 2).toFixed(1)}`)
    let stood = false
    for (const run of leg.runs) {
      while (!stood && d * (run.to - s) > 1e-6) {
        const step = Math.min(ds, d * (run.to - s)), q = s + d * step, left = d * (end - q), stop = leg.swing === undefined ? Math.sqrt(2 * (run.by ?? 1) * left) : Infinity
        let next: number
        if (run.speed === undefined) {
          const e = (v * v) / 19.62, h = e + height(s) - height(q) - (r.losses[0] + r.losses[1] * e) * step
          if (h <= 0) {
            if (leg.swing === undefined || d * (s - leg.swing) < 0) throw new Error(`leg ${k + 1}: the train stalls at ${s.toFixed(0)} m, ${height(s).toFixed(1)} m up`)
            stood = true; break
          }
          next = Math.sqrt(19.62 * h); fastest = Math.max(fastest, next)
          if (height(q) >= height(q - ds) && height(q) >= height(q + ds)) slowest = Math.min(slowest, next)
        } else { const by = 2 * (run.by ?? 1) * step; next = v < run.speed ? Math.min(run.speed, Math.sqrt(v * v + by)) : Math.max(run.speed, Math.sqrt(Math.max(0, v * v - by))) }
        v = Math.min(next, stop); s = q; put(k, s, v)
      }
      if (stood) break
    }
    if (leg.swing !== undefined && !stood) throw new Error(`leg ${k + 1}: the train is still running at the end of its track`)
    V[V.length - 1] = 0; here = s
    if (leg.hold) put(k, s, 0, leg.hold)
  })
  const total = t[t.length - 1], m = Math.round(total / dt), out: number[] = [], line: number[] = []
  for (let j = 0, i = 0; j <= m; j++) {
    const x = (j * total) / m
    while (i < t.length - 2 && t[i + 1] <= x) i++
    const u = x - t[i], a = (V[i + 1] - V[i]) / (t[i + 1] - t[i] || 1)
    out.push(S[i] + Math.sign(S[i + 1] - S[i]) * (V[i] * u + (a * u * u) / 2)); line.push(K[i])
  }
  return { s: out, line, total, slowest, fastest }
}

/**
 * The train's nodes and clip for `writeGlb`; for a `Journey`, F is its first leg's track. `cars` run from the front, each
 * `pitch` m behind the last; cars given the same array share one mesh. `off` is
 * how far a car may stray from its place between keyframes, `twist` by how many
 * degrees it may lean from it, `raise` lifts the whole track as the model is raised,
 * `ahead` is how far each car's origin stands ahead of its even place, for a longer lead car.
 */
export function train(F: Place[], cars: CarParts[], r: Ride | Shuttle | Journey, o: { pitch: number; base: number; off: number; twist: number; raise?: number; name?: string; ahead?: number[] }): GlbOptions & { report: string } {
  const shuttle = 'back' in r, length = o.pitch * cars.length, run = 'legs' in r ? legtable(r, length, 1 / 30) : shuttle ? shuttletable(F, r, length, 1 / 30) : timetable(F, r, length, 1 / 30), { s, total, slowest, fastest } = run, n = s.length
  // A ride in legs changes its line of track where it stands.
  const lines = 'legs' in r ? r.legs.map((q) => trackAt(q.F, true)) : [trackAt(F, shuttle)], own = 'line' in run ? (run.line as number[]) : undefined, on = (i: number) => lines[own ? own[i] : 0]
  const P = cars.map((_, c) => {
    const back = (c - (cars.length - 1) / 2) * o.pitch - (o.ahead?.[c] ?? 0), list = s.map((x, i) => { const q = on(i).pose(x - back, o.base); return { p: [q.p[0], q.p[1], q.p[2] + (o.raise ?? 0)] as V3, q: q.q } })
    for (let i = 1; i < n; i++) if (qdot(list[i].q, list[i - 1].q) < 0) list[i].q = list[i].q.map((v) => -v) as Quat
    return list
  })
  const cosTwist = Math.cos((o.twist * Math.PI) / 360)
  const fits = (a: number, b: number) => P.every((L) => {
    for (let i = a + 1; i < b; i++) {
      const k = (i - a) / (b - a)
      if (Math.hypot(...sub(add(mul(L[a].p, 1 - k), mul(L[b].p, k)), L[i].p)) > o.off) return false
      const q = L[a].q.map((v, j) => v * (1 - k) + L[b].q[j] * k) as Quat
      if (Math.abs(qdot(q, L[i].q)) / Math.sqrt(qdot(q, q)) < cosTwist) return false
    }
    return qdot(L[a].q, L[b].q) > 0.3
  })
  // The longest stretch that fits, again and again: double, then halve.
  const keys = [0]
  while (keys[keys.length - 1] < n - 1) {
    const a = keys[keys.length - 1]
    let good = a + 1, bad = n
    for (let d = 2; a + d < n; d *= 2) { if (fits(a, a + d)) good = a + d; else { bad = a + d; break } }
    if (bad === n && fits(a, n - 1)) good = n - 1
    while (bad - good > 1 && good < n - 1) { const m = (good + bad) >> 1; if (m < n && fits(a, m)) good = m; else bad = m }
    keys.push(good)
  }
  const nodes: NodeSpec[] = cars.map((parts, c) => ({ name: `${o.name ?? 'train'} car ${c + 1}`, parts, translation: P[c][0].p, rotation: P[c][0].q }))
  const channels: AnimationSpec['channels'] = cars.flatMap((_, c) => [
    { node: c, path: 'translation' as const, values: keys.map((k) => P[c][k].p) },
    // The loop ends as it began, or on the same turn written the other way round.
    { node: c, path: 'rotation' as const, values: keys.map((k) => P[c][k].q) },
  ])
  const triangles = cars.reduce((sum, parts) => sum + parts.reduce((k, q) => k + q.part.triangles, 0), 0)
  return {
    nodes, animation: { name: `${o.name ?? 'train'} run`, times: keys.map((k) => (k * total) / (n - 1)), channels },
    report: `${cars.length} cars, ${triangles} triangles; loop ${total.toFixed(0)} s, ${(fastest * 3.6).toFixed(0)} km/h at most, ${(slowest * 3.6).toFixed(0)} least; ${keys.length} keyframes, ${((keys.length * (4 + 28 * cars.length)) / 1024).toFixed(1)} KB of motion`,
  }
}
