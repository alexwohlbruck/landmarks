/**
 * The run of a flat ride, for the `animation` its generator writes (see
 * "Animation" in STYLE.md): it stands, gathers speed, runs, slows and stops
 * where it began. Everything here is a function of the time t in seconds, so
 * that a ride's channels can share one list of keyframe times.
 */
import { axisAngle, type Quat, type V3 } from './mesh'

const TAU = Math.PI * 2
const clamp = (x: number) => Math.min(1, Math.max(0, x))
/** 0 to 1 with no jerk at either end. */
export const smooth = (x: number) => { const k = clamp(x); return k * k * (3 - 2 * k) }
/** The area under `smooth` from 0 to x: the way covered while gathering speed. */
const covered = (x: number) => { const k = clamp(x); return k * k * k - (k * k * k * k) / 2 + Math.max(0, x - 1) }

/** From `start` the ride gathers speed for `up` s, and it slows for the last `down` s before `end`. */
export type Run = { start: number; up: number; down: number; end: number }

/** The share of full speed at t: 0 standing, 1 at full speed. */
export const pace = (r: Run, t: number) => Math.min(smooth((t - r.start) / r.up), smooth((r.end - t) / r.down))

/**
 * The angle turned by t, in radians, for `turns` whole turns in all (negative
 * is clockwise from above). Whole turns bring the ride back to its first pose;
 * a ride of n like arms may stop after k / n of a turn only if the arms are
 * alike in every colour.
 */
export function turned(r: Run, turns: number, t: number) {
  const full = r.end - r.start - (r.up + r.down) / 2
  if (r.up + r.down > r.end - r.start || full <= 0) throw new Error('the run is too short for its ramps')
  const left = r.down * covered((r.end - Math.max(t, r.end - r.down)) / r.down)
  const way = t <= r.end - r.down ? r.up * covered((t - r.start) / r.up) : full - left
  return (turns * TAU * Math.min(full, Math.max(0, way))) / full
}

/** Radians a second at full speed. */
export const topRate = (r: Run, turns: number) => (turns * TAU) / (r.end - r.start - (r.up + r.down) / 2)

/** How far out from plumb a chain `length` long hangs, pinned `radius` from the axle that turns at `rate` rad/s. */
export function flungOut(rate: number, radius: number, length: number) {
  let a = 0
  for (let i = 0; i < 60; i++) a += (Math.atan((rate * rate * (radius + length * Math.sin(a))) / 9.81) - a) / 2
  return a
}

/**
 * Keyframe times from 0 to `loop`: every `step` s, thinned to those a player
 * needs to stay within `tol` of each track between them. A track gives the
 * numbers that matter at t (an angle in radians, a height in metres). No key is
 * more than 1.5 rad of a track's `angles` from the last, so a turn never goes
 * the short way round.
 */
export function keyTimes(loop: number, step: number, tol: number, angles: ((t: number) => number)[], others: ((t: number) => number)[] = []) {
  const n = Math.round(loop / step), at = Array.from({ length: n + 1 }, (_, i) => (i * loop) / n)
  const rows = [...angles, ...others].map((f) => at.map(f)), keep = [0]
  for (let a = 0; a < n;) {
    let b = a + 1
    const fits = (e: number) => rows.every((v, k) => {
      if (k < angles.length && Math.abs(v[e] - v[a]) > 1.5) return false
      for (let i = a + 1; i < e; i++) if (Math.abs(v[a] + ((v[e] - v[a]) * (i - a)) / (e - a) - v[i]) > tol) return false
      return true
    })
    while (b < n && fits(b + 1)) b++
    keep.push(b); a = b
  }
  return keep.map((i) => +at[i].toFixed(4))
}

/** Turn after turn: `first`, then `then` within the frame it leaves. */
export const both = (first: Quat, then: Quat): Quat => {
  const [a, b, c, d] = first, [x, y, z, w] = then
  return [d * x + a * w + b * z - c * y, d * y - a * z + b * w + c * x, d * z + a * y - b * x + c * w, d * w - a * x - b * y - c * z]
}
export const about = (axis: V3, angle: number): Quat => axisAngle(axis, angle)
