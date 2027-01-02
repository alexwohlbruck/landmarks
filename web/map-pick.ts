/** Which model is under a tap. Ressel tells of places and overlays, not of landmarks, so their triangles are looked at here. */
import { drawnTriangles } from '../src/glb'

type Point = { x: number; y: number }

/** Corners of a GLB's triangles, nine numbers each: metres east, up and south of its origin. */
export function modelTriangles(glb: Uint8Array): Float32Array {
  const out: number[] = []
  drawnTriangles(glb, corners => { for (const corner of corners) out.push(...corner) })
  return new Float32Array(out)
}

const side = (a: Point, b: Point, p: Point) => (b.x - a.x) * (p.y - a.y) - (b.y - a.y) * (p.x - a.x)

/** Whether any triangle covers a point of the screen. `project` gives undefined for what is behind the eye. */
export function covers(triangles: ArrayLike<number>, project: (x: number, y: number, z: number) => Point | undefined, at: Point): boolean {
  // Corners are shared, and projecting one costs more than looking it up.
  const seen = new Map<string, Point | undefined>()
  const corner = (i: number) => {
    const [x, y, z] = [triangles[i], triangles[i + 1], triangles[i + 2]], key = `${x},${y},${z}`
    if (!seen.has(key)) seen.set(key, project(x, y, z))
    return seen.get(key)
  }
  for (let i = 0; i + 8 < triangles.length; i += 9) {
    const a = corner(i), b = corner(i + 3), c = corner(i + 6)
    if (!a || !b || !c) continue
    const [u, v, w] = [side(a, b, at), side(b, c, at), side(c, a, at)]
    if ((u >= 0 && v >= 0 && w >= 0) || (u <= 0 && v <= 0 && w <= 0)) return true
  }
  return false
}
