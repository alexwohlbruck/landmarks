/**
 * Where a model's moving parts go, read from its animation: the course of a
 * coaster's train, a log or a gondola. Free of Node and of any renderer.
 */
import { IDENTITY, floatElements, multiply, nodeMatrix, parseGlb, transform } from './glb'

export type Course = {
  /** The node that moves. */
  node: string
  /** Seconds, and the place at each in the model's own space: x, y, z in metres. */
  times: number[]
  points: [number, number, number][]
  /** Metres travelled in one run of the animation. */
  length: number
  low: number
  high: number
}

/**
 * The courses of every part that is moved from place to place, in the file's
 * order. A part carried by another moving part is left out: where it goes
 * isn't in its own track.
 */
export function courses(glb: Uint8Array): Course[] {
  const gltf = parseGlb(glb), { json } = gltf
  const clip = json.animations?.[0]
  if (!clip) return []
  const nodes: any[] = json.nodes ?? []
  const parent = new Map<number, number>()
  nodes.forEach((n, i) => { for (const c of n.children ?? []) parent.set(c, i) })
  const moved = new Set<number>(clip.channels.map((c: any) => c.target.node))
  const found: Course[] = []
  for (const { sampler, target } of clip.channels) {
    if (target.path !== 'translation') continue
    const { input, output, interpolation = 'LINEAR' } = clip.samplers[sampler]
    if (interpolation !== 'LINEAR') continue
    let world = IDENTITY, carried = false
    for (let up = parent.get(target.node); up !== undefined; up = parent.get(up)) {
      carried ||= moved.has(up)
      world = multiply(nodeMatrix(nodes[up]), world)
    }
    if (carried) continue
    const at = floatElements(gltf, input), to = floatElements(gltf, output)
    const times = Array.from({ length: at.count }, (_, i) => at.get(i)[0])
    const points = times.map((_, i) => transform(world, to.get(i)) as [number, number, number])
    const heights = points.map(p => p[1])
    found.push({
      node: nodes[target.node].name ?? '', times, points,
      length: points.reduce((sum, p, i) => i ? sum + Math.hypot(p[0] - points[i - 1][0], p[1] - points[i - 1][1], p[2] - points[i - 1][2]) : 0, 0),
      low: heights.reduce((a, b) => Math.min(a, b), Infinity), high: heights.reduce((a, b) => Math.max(a, b), -Infinity),
    })
  }
  return found
}

/** The part to watch: the first of those that go farthest, so a train's front car. */
export function lead(all: Course[]): Course | undefined {
  const farthest = all.reduce((m, c) => Math.max(m, c.length), 0)
  return all.find(c => c.length > 0 && c.length >= farthest * 0.97)
}

/** Where a part is at a time, in the model's own space. */
export function placeAt({ times, points }: Course, seconds: number): [number, number, number] {
  let lo = 0, hi = times.length - 1
  if (seconds <= times[0]) return points[0]
  if (seconds >= times[hi]) return points[hi]
  while (hi - lo > 1) { const mid = (lo + hi) >> 1; if (times[mid] <= seconds) lo = mid; else hi = mid }
  const f = (seconds - times[lo]) / (times[hi] - times[lo])
  return [0, 1, 2].map(k => points[lo][k] + (points[hi][k] - points[lo][k]) * f) as [number, number, number]
}

/** A course whose height is worth a chart: one that goes somewhere, and up and down on the way. */
export const climbs = (c: Course) => c.length > 5 && c.high - c.low > 1
