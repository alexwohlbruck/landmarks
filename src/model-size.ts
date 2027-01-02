/** A model's size as one would measure the real thing: along it and across it, whichever way it stands. */
import { drawnTriangles } from './glb'

export type ModelSize = {
  length: number
  width: number
  height: number
  /** The middle of its plan, x and z, and how far it reaches from there. */
  middle: [number, number]
  reach: number
}

/** The sides of the smallest rectangle round the model's plan, the longer first, and its height above y = 0. */
export function modelSize(glb: Uint8Array): ModelSize {
  const seen = new Map<string, [number, number]>()
  let height = 0
  drawnTriangles(glb, corners => {
    for (const [x, y, z] of corners) {
      height = Math.max(height, y)
      // To 5 cm, as a model's many shared corners need looking at once.
      const at: [number, number] = [Math.round(x * 20) / 20, Math.round(z * 20) / 20]
      seen.set(`${at[0]},${at[1]}`, at)
    }
  })
  const points = [...seen.values()].sort((a, b) => a[0] - b[0] || a[1] - b[1])
  const half = (list: [number, number][]) => {
    const out: [number, number][] = []
    for (const p of list) {
      while (out.length > 1) {
        const [a, b] = out.slice(-2)
        if ((b[0] - a[0]) * (p[1] - a[1]) - (b[1] - a[1]) * (p[0] - a[0]) > 0) break
        out.pop()
      }
      out.push(p)
    }
    return out.slice(0, -1)
  }
  const hull = [...half(points), ...half([...points].reverse())]
  let best = { length: 0, width: 0, area: Infinity }
  // The smallest rectangle has a side along one of the hull's.
  hull.forEach((a, i) => {
    const b = hull[(i + 1) % hull.length], l = Math.hypot(b[0] - a[0], b[1] - a[1])
    if (!l) return
    const ux = (b[0] - a[0]) / l, uz = (b[1] - a[1]) / l
    let s0 = Infinity, s1 = -Infinity, t0 = Infinity, t1 = -Infinity
    for (const [x, z] of hull) {
      const s = x * ux + z * uz, t = z * ux - x * uz
      s0 = Math.min(s0, s); s1 = Math.max(s1, s); t0 = Math.min(t0, t); t1 = Math.max(t1, t)
    }
    const area = (s1 - s0) * (t1 - t0)
    if (area < best.area) best = { length: Math.max(s1 - s0, t1 - t0), width: Math.min(s1 - s0, t1 - t0), area }
  })
  const edges = (k: 0 | 1) => hull.reduce(([lo, hi], p) => [Math.min(lo, p[k]), Math.max(hi, p[k])], [Infinity, -Infinity])
  const middle = hull.length ? ([0, 1] as const).map(k => (edges(k)[0] + edges(k)[1]) / 2) as [number, number] : [0, 0] as [number, number]
  const reach = hull.reduce((far, [x, z]) => Math.max(far, Math.hypot(x - middle[0], z - middle[1])), 0)
  return { length: best.length, width: best.width, height, middle, reach }
}
