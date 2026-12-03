/**
 * Small shared kit for the São Paulo Avenida Paulista models (MASP,
 * Conjunto Nacional, FIESP, Casa das Rosas): bars and fins on walls,
 * ring caps, prisms extruded from a side profile, posts and rails, and a
 * writer for a low and a detail level of detail. Map frame of `mesh.ts`:
 * x, y horizontal, z up, metres. CC0-1.0.
 */
import { Part, writeGlb, type MaterialSpec, type V3 } from './mesh'
import { onWall, type XY } from './chi-aon-center'
import { face } from './phl-independence-hall'

export type Lod = { detail: boolean }
export const LOW: Lod = { detail: false }
export const DETAIL: Lod = { detail: true }

/** The flat ring between two rings of the same length at height z, facing up or down. */
export function ringCap(p: Part, outer: XY[], inner: XY[], z: number, up = true) {
  for (let i = 0; i < outer.length; i++) {
    const j = (i + 1) % outer.length
    face(p, [[outer[i][0], outer[i][1], z], [outer[j][0], outer[j][1], z], [inner[j][0], inner[j][1], z], [inner[i][0], inner[i][1], z]], [0, 0, up ? 1 : -1])
  }
}

/**
 * A vertical bar on wall a→b of a counter-clockwise ring, centred s metres
 * along it, w wide, standing `out` proud of the wall, from z0 to z1: its
 * front and two sides (and its top when `top`).
 */
export function fin(p: Part, a: XY, b: XY, s: number, w: number, out: number, z0: number, z1: number, top = false) {
  const { P, n, u } = onWall(a, b)
  const s0 = s - w / 2, s1 = s + w / 2
  face(p, [P(s0, z0, out), P(s1, z0, out), P(s1, z1, out), P(s0, z1, out)], [n[0], n[1], 0])
  face(p, [P(s0, z0, 0), P(s0, z0, out), P(s0, z1, out), P(s0, z1, 0)], [-u[0], -u[1], 0])
  face(p, [P(s1, z0, out), P(s1, z0, 0), P(s1, z1, 0), P(s1, z1, out)], [u[0], u[1], 0])
  if (top) face(p, [P(s0, z1, 0), P(s0, z1, out), P(s1, z1, out), P(s1, z1, 0)], [0, 0, 1])
}

/** A horizontal bar on wall a→b from s0 to s1, z0 to z1, `out` proud: front, top and underside. */
export function hbar(p: Part, a: XY, b: XY, s0: number, s1: number, out: number, z0: number, z1: number, ends = false) {
  const { P, n, u } = onWall(a, b)
  face(p, [P(s0, z0, out), P(s1, z0, out), P(s1, z1, out), P(s0, z1, out)], [n[0], n[1], 0])
  face(p, [P(s0, z1, 0), P(s0, z1, out), P(s1, z1, out), P(s1, z1, 0)], [0, 0, 1])
  face(p, [P(s0, z0, 0), P(s1, z0, 0), P(s1, z0, out), P(s0, z0, out)], [0, 0, -1])
  if (ends) {
    face(p, [P(s0, z0, 0), P(s0, z0, out), P(s0, z1, out), P(s0, z1, 0)], [-u[0], -u[1], 0])
    face(p, [P(s1, z0, out), P(s1, z0, 0), P(s1, z1, 0), P(s1, z1, out)], [u[0], u[1], 0])
  }
}

/**
 * A prism: a convex profile in a vertical plane, given as (along, z) points,
 * swept `w0`..`w1` across. `M(along, across, z)` maps to the model frame.
 */
export function prism(p: Part, prof: XY[], w0: number, w1: number, M: (s: number, t: number, z: number) => V3) {
  const A = prof.map(([s, z]) => M(s, w0, z)), B = prof.map(([s, z]) => M(s, w1, z))
  const c0 = M(0, w0, 0), c1 = M(0, w1, 0), across: V3 = [c1[0] - c0[0], c1[1] - c0[1], 0]
  face(p, A, [-across[0], -across[1], 0])
  face(p, B, across)
  // the centre of the profile, to point the side faces outwards
  const cs = prof.reduce((s, q) => s + q[0], 0) / prof.length, cz = prof.reduce((s, q) => s + q[1], 0) / prof.length
  const C = M(cs, (w0 + w1) / 2, cz)
  for (let i = 0; i < prof.length; i++) {
    const j = (i + 1) % prof.length
    const m: V3 = [(A[i][0] + A[j][0]) / 2 - C[0], (A[i][1] + A[j][1]) / 2 - C[1], (A[i][2] + A[j][2]) / 2 - C[2]]
    // project out the across component, so the normal lies in the profile plane
    const al = Math.hypot(across[0], across[1]) || 1, d = (m[0] * across[0] + m[1] * across[1]) / (al * al)
    face(p, [A[i], A[j], B[j], B[i]], [m[0] - d * across[0], m[1] - d * across[1], m[2]])
  }
}

/** A square post from z0 to z1 at (x, y), w wide, with its top. */
export function post(p: Part, x: number, y: number, w: number, z0: number, z1: number, top = true) {
  const h = w / 2
  const r: XY[] = [[x - h, y - h], [x + h, y - h], [x + h, y + h], [x - h, y + h]]
  for (let i = 0; i < 4; i++) {
    const a = r[i], b = r[(i + 1) % 4]
    face(p, [[a[0], a[1], z0], [b[0], b[1], z0], [b[0], b[1], z1], [a[0], a[1], z1]], [b[1] - a[1], a[0] - b[0], 0])
  }
  if (top) face(p, r.map(([u, v]) => [u, v, z1] as V3), [0, 0, 1])
}

/** A square-section rail from point a to point b, w thick (four long faces). */
export function rail(p: Part, a: V3, b: V3, w: number) {
  const d: V3 = [b[0] - a[0], b[1] - a[1], b[2] - a[2]]
  const L = Math.hypot(d[0], d[1], d[2])
  const t: V3 = [d[0] / L, d[1] / L, d[2] / L]
  // a side vector across the rail, horizontal; and one at right angles to both
  let s: V3 = [-t[1], t[0], 0]
  const sl = Math.hypot(s[0], s[1])
  s = sl < 1e-6 ? [1, 0, 0] : [s[0] / sl, s[1] / sl, 0]
  const v: V3 = [t[1] * s[2] - t[2] * s[1], t[2] * s[0] - t[0] * s[2], t[0] * s[1] - t[1] * s[0]]
  const h = w / 2
  const off = (q: V3, i: number, j: number): V3 => [q[0] + (s[0] * i + v[0] * j) * h, q[1] + (s[1] * i + v[1] * j) * h, q[2] + (s[2] * i + v[2] * j) * h]
  const corners: [number, number][] = [[1, 1], [-1, 1], [-1, -1], [1, -1]]
  for (let k = 0; k < 4; k++) {
    const [i0, j0] = corners[k], [i1, j1] = corners[(k + 1) % 4]
    const n: V3 = [s[0] * (i0 + i1) + v[0] * (j0 + j1), s[1] * (i0 + i1) + v[1] * (j0 + j1), s[2] * (i0 + i1) + v[2] * (j0 + j1)]
    face(p, [off(a, i0, j0), off(a, i1, j1), off(b, i1, j1), off(b, i0, j0)], n)
  }
}

/** Write one level of detail, checking its budget. */
export async function writeLod(file: string, name: string, parts: Array<{ part: Part; material: MaterialSpec }>, extras: Record<string, unknown>, maxTris: number, maxBytes: number) {
  const used = parts.filter((p) => p.part.triangles > 0)
  const triangles = used.reduce((t, p) => t + p.part.triangles, 0)
  console.log(used.map((p) => `${p.material.name}: ${p.part.triangles}`).join(', '))
  if (used.length > 6) throw new Error(`${file}: ${used.length} materials`)
  if (triangles > maxTris) throw new Error(`${file}: ${triangles} triangles`)
  const glb = writeGlb(name, used, { license: 'CC0-1.0', frame: 'Y up, -Z north, +X east; metres; origin at the ground anchor', ...extras })
  if (glb.length > maxBytes) throw new Error(`${file}: ${glb.length} bytes`)
  const out = new URL(`../models/${file}`, import.meta.url).pathname
  await Bun.write(out, glb)
  console.log(`${out}: ${triangles} triangles, ${glb.length} bytes`)
}

/** Write the low model and, when given, the detail model. */
export async function writeModel(id: string, name: string, anchor: [number, number], bearing: number, build: (l: Lod) => Array<{ part: Part; material: MaterialSpec }>, detail: boolean, lowMax = 5000) {
  const extras = { anchor, bearing }
  await writeLod(`${id}.glb`, name, build(LOW), extras, lowMax, 250_000)
  if (detail) await writeLod(`${id}.detail.glb`, name, build(DETAIL), extras, 40_000, 1536 * 1024)
}
