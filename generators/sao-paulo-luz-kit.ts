/**
 * Shared massing kit for the São Paulo Luz-area models (Estação da Luz,
 * Pinacoteca, Sala São Paulo / Estação Júlio Prestes, Mercado Municipal):
 * boxes, bevelled ledges, hip and mansard roofs, spires, domes, barrel
 * vaults and window rows. Facade faces and arched panels come from
 * `berlin-kit.ts`. Map frame of `mesh.ts`: x east, y north, z up, metres.
 * CC0-1.0.
 */
import { Part, writeGlb, type V3 } from './mesh'
import { faceOf, farch, fp, fpanel, type Face, type XY } from './berlin-kit'

export { faceOf, farch, fpanel, fblock, fgable, type Face, type XY } from './berlin-kit'

export type Rect = { x0: number; x1: number; y0: number; y1: number }
export const rect = (x0: number, x1: number, y0: number, y1: number): Rect => ({ x0, x1, y0, y1 })
export const grow = (r: Rect, d: number): Rect => ({ x0: r.x0 - d, x1: r.x1 + d, y0: r.y0 - d, y1: r.y1 + d })

/** The four walls of a rectangle as faces, outward on the right: south, east, north, west. */
export function faces(r: Rect): { s: Face; e: Face; n: Face; w: Face } {
  return {
    s: faceOf([r.x0, r.y0], [r.x1, r.y0]),
    e: faceOf([r.x1, r.y0], [r.x1, r.y1]),
    n: faceOf([r.x1, r.y1], [r.x0, r.y1]),
    w: faceOf([r.x0, r.y1], [r.x0, r.y0]),
  }
}

const corners = (r: Rect, z: number): V3[] => [[r.x0, r.y0, z], [r.x1, r.y0, z], [r.x1, r.y1, z], [r.x0, r.y1, z]]

/** A box: four walls plus top (and bottom if asked). */
export function box(p: Part, r: Rect, z0: number, z1: number, o: { top?: boolean; bottom?: boolean } = {}) {
  p.loft([corners(r, z0), corners(r, z1)])
  if (o.top !== false) p.cap(corners(r, z1), true)
  if (o.bottom) p.cap(corners(r, z0), false)
}

/**
 * A bevelled ledge round a rectangle at height z: a chamfer out from the
 * wall to `d` beyond it, a band `h` tall, and a chamfered top back to the
 * wall line, so the edge catches a highlight (STYLE.md, "Bevel the edges").
 */
export function ledge(p: Part, r: Rect, z: number, d: number, h: number, capTop = false) {
  const b = Math.min(d, h * 0.35)
  const a = corners(r, z), m0 = corners(grow(r, d), z + b), m1 = corners(grow(r, d), z + h - b), t = corners(grow(r, d - b), z + h)
  p.loft([a, m0, m1, t])
  if (capTop) p.cap(t, true)
  else p.loft([t, corners(r, z + h)])
}

/** A hipped or mansard roof: eaves rectangle at z, rising h to a ridge or to a flat top inset by `top`. */
export function hip(p: Part, r: Rect, z: number, h: number, top?: number) {
  if (top === undefined) {
    // True hip: a ridge along the long axis.
    const k = Math.min(r.x1 - r.x0, r.y1 - r.y0) / 2
    const t: V3[] = [[r.x0 + k, r.y0 + k, z + h], [r.x1 - k, r.y0 + k, z + h], [r.x1 - k, r.y1 - k, z + h], [r.x0 + k, r.y1 - k, z + h]]
    const b = corners(r, z)
    for (let i = 0; i < 4; i++) {
      const j = (i + 1) % 4
      if (Math.hypot(t[j][0] - t[i][0], t[j][1] - t[i][1]) < 1e-6) p.tri(b[i], b[j], t[i])
      else p.quad(b[i], b[j], t[j], t[i])
    }
    return
  }
  const t = corners({ x0: r.x0 + top, x1: r.x1 - top, y0: r.y0 + top, y1: r.y1 - top }, z + h)
  p.loft([corners(r, z), t])
  p.cap(t, true)
}

/** A pyramid over a rectangle. */
export function pyramid(p: Part, r: Rect, z: number, h: number) {
  const c: V3 = [(r.x0 + r.x1) / 2, (r.y0 + r.y1) / 2, z + h], b = corners(r, z)
  for (let i = 0; i < 4; i++) p.tri(b[i], b[(i + 1) % 4], c)
}

/** A steep pavilion roof (French torreão): bellied mansard sides up to a short flat-topped pyramid. */
export function pavilionRoof(p: Part, r: Rect, z: number, h: number) {
  const cx = (r.x0 + r.x1) / 2, cy = (r.y0 + r.y1) / 2, hx = (r.x1 - r.x0) / 2, hy = (r.y1 - r.y0) / 2
  const lvl = (k: number): Rect => ({ x0: cx - hx * k, x1: cx + hx * k, y0: cy - hy * k, y1: cy + hy * k })
  const z1 = z + h * 0.62
  p.loft([corners(lvl(1), z), corners(lvl(0.86), z1)])
  pyramid(p, lvl(0.86), z1, h * 0.38)
}

/** A thin square spike (finial, flagpole) from z0 to z1. */
export function spike(p: Part, x: number, y: number, r: number, z0: number, z1: number) {
  const b = corners({ x0: x - r, x1: x + r, y0: y - r, y1: y + r }, z0)
  const c: V3 = [x, y, z1]
  for (let i = 0; i < 4; i++) p.tri(b[i], b[(i + 1) % 4], c)
}

/** A smooth-shaded vertical cylinder wall. */
export function cylinder(p: Part, x: number, y: number, r: number, z0: number, z1: number, n = 16, top = false) {
  for (let i = 0; i < n; i++) {
    const a0 = (2 * Math.PI * i) / n, a1 = (2 * Math.PI * (i + 1)) / n
    const n0: V3 = [Math.cos(a0), Math.sin(a0), 0], n1: V3 = [Math.cos(a1), Math.sin(a1), 0]
    const P = (a: number, z: number): V3 => [x + r * Math.cos(a), y + r * Math.sin(a), z]
    p.tri(P(a0, z0), P(a1, z0), P(a1, z1), undefined, undefined, undefined, [n0, n1, n1])
    p.tri(P(a0, z0), P(a1, z1), P(a0, z1), undefined, undefined, undefined, [n0, n1, n0])
  }
  if (top) for (let i = 0; i < n; i++) {
    const a0 = (2 * Math.PI * i) / n, a1 = (2 * Math.PI * (i + 1)) / n
    p.tri([x, y, z1], [x + r * Math.cos(a0), y + r * Math.sin(a0), z1], [x + r * Math.cos(a1), y + r * Math.sin(a1), z1])
  }
}

/** A smooth dome (half ellipsoid) of radius r and height h on a circle at z. */
export function dome(p: Part, x: number, y: number, r: number, z: number, h: number, n = 16, rows = 5) {
  const pt = (i: number, j: number): V3 => {
    const a = (2 * Math.PI * i) / n, b = (Math.PI / 2) * (j / rows)
    return [x + r * Math.cos(b) * Math.cos(a), y + r * Math.cos(b) * Math.sin(a), z + h * Math.sin(b)]
  }
  const nm = (i: number, j: number): V3 => {
    const a = (2 * Math.PI * i) / n, b = (Math.PI / 2) * (j / rows)
    const v: V3 = [Math.cos(b) * Math.cos(a) / r, Math.cos(b) * Math.sin(a) / r, Math.sin(b) / h]
    const l = Math.hypot(...v)
    return [v[0] / l, v[1] / l, v[2] / l]
  }
  for (let j = 0; j < rows; j++) for (let i = 0; i < n; i++) {
    if (j === rows - 1) { p.tri(pt(i, j), pt(i + 1, j), pt(i, j + 1), undefined, undefined, undefined, [nm(i, j), nm(i + 1, j), [0, 0, 1]]); continue }
    p.tri(pt(i, j), pt(i + 1, j), pt(i + 1, j + 1), undefined, undefined, undefined, [nm(i, j), nm(i + 1, j), nm(i + 1, j + 1)])
    p.tri(pt(i, j), pt(i + 1, j + 1), pt(i, j + 1), undefined, undefined, undefined, [nm(i, j), nm(i + 1, j + 1), nm(i, j + 1)])
  }
}

/**
 * A segmental barrel vault running along x from x0 to x1, spanning y0..y1:
 * it springs at zs on both sides and rises `rise` at the crown. Returns the
 * arch profile (y, z) so gable ends can be filled to match. Smooth-shaded.
 */
export function barrel(p: Part, x0: number, x1: number, y0: number, y1: number, zs: number, rise: number, seg = 12, pick?: (k: number) => Part) {
  const half = (y1 - y0) / 2, yc = (y0 + y1) / 2
  const R = (half * half + rise * rise) / (2 * rise), zc = zs + rise - R
  const a0 = Math.asin(half / R)
  const prof: [number, number, V3][] = []
  for (let k = 0; k <= seg; k++) {
    const a = -a0 + (2 * a0 * k) / seg
    prof.push([yc + R * Math.sin(a), zc + R * Math.cos(a), [0, Math.sin(a), Math.cos(a)]])
  }
  for (let k = 0; k < seg; k++) {
    const [ya, za, na] = prof[k], [yb, zb, nb] = prof[k + 1]
    const q = pick ? pick(k) : p
    q.tri([x0, ya, za], [x1, ya, za], [x1, yb, zb], undefined, undefined, undefined, [na, na, nb])
    q.tri([x0, ya, za], [x1, yb, zb], [x0, yb, zb], undefined, undefined, undefined, [na, nb, nb])
  }
  return prof.map(([y, z]) => [y, z] as XY)
}

/** Fill under an arch profile in the plane x = x, facing +x (east) or -x (west), down to z = base. */
export function archFill(p: Part, x: number, prof: XY[], base: number, east: boolean) {
  for (let k = 0; k < prof.length - 1; k++) {
    const [ya, za] = prof[k], [yb, zb] = prof[k + 1]
    const a: V3 = [x, ya, base], b: V3 = [x, yb, base], c: V3 = [x, yb, zb], d: V3 = [x, ya, za]
    // Profile runs south to north (y increasing). Seen from +x that is left to right.
    if (east) p.quad(a, b, c, d)
    else p.quad(b, a, d, c)
  }
}

/**
 * A row of windows on a face: `n` bays evenly spread over s0..s1, each a
 * panel w wide from z0 to z1 (round-headed when `arch`).
 */
export function windowRow(p: Part, f: Face, s0: number, s1: number, n: number, w: number, z0: number, z1: number, arch = false, d = 0.06) {
  const pitch = (s1 - s0) / n
  for (let i = 0; i < n; i++) {
    const s = s0 + pitch * (i + 0.5)
    if (arch) farch(p, f, s, w, z0, z1 - w / 2, d, 6)
    else fpanel(p, f, s - w / 2, s + w / 2, z0, z1, d)
  }
}

/** Triangle total, budget checks and the GLB write every generator ends with. */
export async function finishModel(id: string, name: string, parts: Array<{ part: Part; material: any }>, extras: Record<string, unknown>, limit = 6500) {
  const used = parts.filter(({ part }) => part.triangles > 0)
  const triangles = used.reduce((s, { part }) => s + part.triangles, 0)
  if (triangles > limit) throw new Error(`${id}: triangle budget exceeded: ${triangles}`)
  if (used.length > 6) throw new Error(`${id}: ${used.length} materials, at most six`)
  const glb = writeGlb(name, used, { license: 'CC0-1.0', frame: 'Y up, -Z north, +X east, metres; origin at the ground anchor', ...extras })
  if (glb.length > 256000) throw new Error(`${id}: file budget exceeded: ${glb.length}`)
  const out = new URL(`../models/${id}.glb`, import.meta.url).pathname
  await Bun.write(out, glb)
  console.log(`${out}: ${triangles} triangles, ${glb.length} bytes (${(glb.length / 1024).toFixed(1)} KiB)`)
}

/** A parapet: a rectangular wall `t` thick from z0 to z1, open in the middle (outer and inner faces, top band). */
export function parapet(p: Part, r: Rect, z0: number, z1: number, t = 0.4) {
  const i: Rect = { x0: r.x0 + t, x1: r.x1 - t, y0: r.y0 + t, y1: r.y1 - t }
  p.loft([corners(r, z0), corners(r, z1)])
  p.loft([corners(i, z0).reverse(), corners(i, z1).reverse()]) // faces the roof
  const o = corners(r, z1), n = corners(i, z1)
  for (let k = 0; k < 4; k++) {
    const l = (k + 1) % 4
    p.quad(n[k], o[k], o[l], n[l])
  }
}

/** Material and part pairs, as the generators hand them to the writer. */
export type Parts = Array<{ part: Part; material: any }>

/**
 * Writes the low model (models/<id>.glb, held to `limit` triangles and
 * 250 KB) and, when given, the detail model (models/<id>.detail.glb, under
 * 40,000 triangles and 1.5 MB) in the same frame and materials.
 */
export async function saveLods(id: string, name: string, low: Parts, detail: Parts | null, extras: Record<string, unknown>, limit = 6500) {
  await finishModel(id, name, low, extras, limit)
  if (!detail) return
  const used = detail.filter(({ part }) => part.triangles > 0)
  const triangles = used.reduce((s, { part }) => s + part.triangles, 0)
  if (triangles > 40000) throw new Error(`${id} detail: ${triangles} triangles`)
  if (used.length > 6) throw new Error(`${id} detail: ${used.length} materials`)
  const glb = writeGlb(name, used, { license: 'CC0-1.0', frame: 'Y up, -Z north, +X east, metres; origin at the ground anchor', ...extras })
  if (glb.length > 1536 * 1024) throw new Error(`${id} detail: ${glb.length} bytes`)
  const out = new URL(`../models/${id}.detail.glb`, import.meta.url).pathname
  await Bun.write(out, glb)
  console.log(`${out}: ${triangles} triangles, ${glb.length} bytes (${(glb.length / 1024).toFixed(1)} KiB)`)
}

/**
 * A block standing on a face whose outline is symmetric about s = sc:
 * `levels` are [z, half-width] from the bottom up. Front, sides and top,
 * from d0 to d1 out of the face. Gables, pediments, curved Flemish gables.
 */
export function fsym(p: Part, f: Face, sc: number, levels: Array<[number, number]>, d0: number, d1: number) {
  const P = (s: number, z: number, d: number) => fp(f, s, z, d)
  for (let k = 0; k < levels.length - 1; k++) {
    const [za, wa] = levels[k], [zb, wb] = levels[k + 1]
    if (wa < 1e-6 && wb < 1e-6) continue
    if (wb < 1e-6) p.tri(P(sc - wa, za, d1), P(sc + wa, za, d1), P(sc, zb, d1))
    else if (wa < 1e-6) p.tri(P(sc, za, d1), P(sc + wb, zb, d1), P(sc - wb, zb, d1))
    else p.quad(P(sc - wa, za, d1), P(sc + wa, za, d1), P(sc + wb, zb, d1), P(sc - wb, zb, d1))
    // the two sloping or upright sides
    p.quad(P(sc + wa, za, d1), P(sc + wa, za, d0), P(sc + wb, zb, d0), P(sc + wb, zb, d1))
    p.quad(P(sc - wb, zb, d1), P(sc - wb, zb, d0), P(sc - wa, za, d0), P(sc - wa, za, d1))
  }
  const [zt, wt] = levels[levels.length - 1]
  if (wt > 1e-6) p.quad(P(sc - wt, zt, d1), P(sc + wt, zt, d1), P(sc + wt, zt, d0), P(sc - wt, zt, d0))
}

/**
 * The outline of a curved (Flemish) gable, `hw` half-wide at its base z0
 * and h tall: upright shoulders, a concave sweep in to a neck, and a
 * semicircular crown. `n` points per curve.
 */
export function flemish(hw: number, z0: number, h: number, n = 3): Array<[number, number]> {
  const rc = hw * 0.5, zn = z0 + h - rc, zs = z0 + h * 0.3
  const out: Array<[number, number]> = [[z0, hw], [zs, hw]]
  // concave quarter sweep from (hw, zs) in to (rc, zn)
  for (let i = 1; i <= n; i++) {
    const a = (Math.PI / 2) * (i / n)
    out.push([zs + (zn - zs) * Math.sin(a), rc + (hw - rc) * Math.cos(a)])
  }
  for (let i = 1; i <= n + 1; i++) {
    const a = (Math.PI / 2) * (i / (n + 1))
    out.push([zn + rc * Math.sin(a), i === n + 1 ? 0 : rc * Math.cos(a)])
  }
  return out
}

/** A pinnacle: a square shaft r half-wide from z0, a ledge, and a steep pyramid to z1. */
export function pinnacle(p: Part, x: number, y: number, r: number, z0: number, z1: number, detail = false) {
  const zs = z0 + (z1 - z0) * 0.5
  box(p, rect(x - r, x + r, y - r, y + r), z0, zs, { top: false })
  if (detail) {
    box(p, rect(x - r * 1.3, x + r * 1.3, y - r * 1.3, y + r * 1.3), zs, zs + r * 0.5, { bottom: true })
    pyramid(p, rect(x - r * 1.05, x + r * 1.05, y - r * 1.05, y + r * 1.05), zs + r * 0.5, z1 - zs - r * 0.5)
  } else pyramid(p, rect(x - r * 1.1, x + r * 1.1, y - r * 1.1, y + r * 1.1), zs, z1 - zs)
}

/** A flush disc (clock dial, roundel) on a face, d proud of it. */
export function fdisc(p: Part, f: Face, sc: number, zc: number, r: number, d: number, n = 12) {
  for (let k = 0; k < n; k++) {
    const a0 = (2 * Math.PI * k) / n, a1 = (2 * Math.PI * (k + 1)) / n
    p.tri(fp(f, sc, zc, d), fp(f, sc + r * Math.cos(a0), zc + r * Math.sin(a0), d), fp(f, sc + r * Math.cos(a1), zc + r * Math.sin(a1), d))
  }
}

/** A railing along a face: square posts every `pitch` and a top rail, t thick, from z0 to z1. */
export function frail(p: Part, f: Face, s0: number, s1: number, z0: number, z1: number, pitch: number, t = 0.12, d = 0.15) {
  const n = Math.max(1, Math.round((s1 - s0) / pitch))
  for (let i = 0; i <= n; i++) {
    const s = s0 + ((s1 - s0) * i) / n
    fblockK(p, f, s - t / 2, s + t / 2, z0, z1 - t, d - t / 2, d + t / 2)
  }
  fblockK(p, f, s0 - t / 2, s1 + t / 2, z1 - t, z1, d - t, d + t, true)
}
function fblockK(p: Part, f: Face, s0: number, s1: number, z0: number, z1: number, d0: number, d1: number, bottom = false) {
  const P = (s: number, z: number, d: number) => fp(f, s, z, d)
  p.quad(P(s0, z0, d1), P(s1, z0, d1), P(s1, z1, d1), P(s0, z1, d1))
  p.quad(P(s1, z0, d0), P(s0, z0, d0), P(s0, z1, d0), P(s1, z1, d0))
  p.quad(P(s0, z1, d1), P(s1, z1, d1), P(s1, z1, d0), P(s0, z1, d0))
  p.quad(P(s0, z0, d0), P(s0, z0, d1), P(s0, z1, d1), P(s0, z1, d0))
  p.quad(P(s1, z0, d1), P(s1, z0, d0), P(s1, z1, d0), P(s1, z1, d1))
  if (bottom) p.quad(P(s0, z0, d0), P(s1, z0, d0), P(s1, z0, d1), P(s0, z0, d1))
}
