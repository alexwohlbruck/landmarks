/**
 * Slabs of alpine rock and patches of snow over a measured surface, for dlr-matterhorn.ts.
 *
 * The mountain is a solid, not a height field, so that ledges, caves and the summit's
 * hook can overhang: the measured surface is worn into tilted, broken ledges above and
 * broad blocks below, cut by the caves and by the trains' way, meshed by surface nets
 * and simplified (both from dlr-big-thunder-rock.ts). Snow lies where the finished rock
 * faces up; its edge is a line cut through the faces, never a face more or less.
 */
import { dropSpecks, noise, sample, simplify, surfaceNets, type Mesh, type Relief } from './dlr-big-thunder-rock'
import type { V3 } from './mesh'

const ease = (x: number) => { const t = Math.max(0, Math.min(1, x)); return t * t * (3 - 2 * t) }
const hash = (i: number, j: number) => { const s = Math.sin(i * 127.1 + j * 311.7) * 43758.5453; return s - Math.floor(s) }

/** The measured surface between its grid points, m over y = 0; far below the ground where there is no rock. */
export function surface(R: Relief, H: Float32Array) {
  const raw = (i: number, j: number) => (i < 0 || j < 0 || i >= R.nx || j >= R.ny ? -9 : Math.max(-9, H[j * R.nx + i]))
  return (x: number, y: number) => {
    const u = (x - R.x0) / R.step, v = (y - R.y0) / R.step, i = Math.floor(u), j = Math.floor(v), s = u - i, t = v - j
    return (raw(i, j) * (1 - s) + raw(i + 1, j) * s) * (1 - t) + (raw(i, j + 1) * (1 - s) + raw(i + 1, j + 1) * s) * t
  }
}

/** A cell pattern of tilted slabs: how near a place is to the seam between two of them (0 on it), and the slab's own number. */
function slabs(a: number, z: number, w: number, h: number): [number, number, number] {
  const row = Math.floor(z / h)
  let one = 9, two = 9, id = 0, low = 0
  for (let r = row - 1; r <= row + 1; r++) {
    const c = Math.floor(a / w + hash(r, 3) * 7)
    for (let k = c - 1; k <= c + 1; k++) {
      const n = hash(k * 1.3, r * 2.1), ca = (k + 0.15 + 0.7 * hash(k, r) - hash(r, 3) * 7) * w, cz = (r + 0.15 + 0.7 * hash(r * 1.7, k)) * h, da = (a - ca) / w, dz = (z - cz) / h + (n - 0.5) * 0.9 * da, d = Math.hypot(da, dz)
      if (d < one) { two = one; one = d; id = n; low = dz } else if (d < two) two = d
    }
  }
  return [two - one, id, low]
}

export interface AlpOptions {
  /** Grid steps in plan and height, m, and passes of smoothing over the finished solid. */
  h: number; hz: number; smooth: number
  faces: number
  /** Middle of the mountain, for the slabs' way round it. */
  axis: [number, number]
  /** Width and height of the slabs on the peak and on the lower rock, m, and how far they stand out. */
  high: [number, number, number]; low: [number, number, number]
  /** Heights between which the lower rock turns into the peak's. */
  rise: [number, number]
  top: number
  /** How far the rock is worn back at a place besides, m: the hook's undercut. */
  undercut: (x: number, y: number, z: number) => number
  /** Signed distance to what is cut away, negative inside. */
  bore: (x: number, y: number, z: number) => number
  weight: (p: V3) => number
}

/** The mountain's mesh, and the solid it was made from: negative inside, about in metres. */
export function alp(R: Relief, H: Float32Array, o: AlpOptions): { mesh: Mesh; at: (x: number, y: number, z: number) => number } {
  const S = surface(R, H), e = R.step, box: [number, number, number, number, number, number] = [R.x0 - 1.5, R.y0 - 1.5, -0.6, R.x0 + R.nx * R.step + 1, R.y0 + R.ny * R.step + 1, o.top + 1.5]
  const nx = Math.ceil((box[3] - box[0]) / o.h) + 1, ny = Math.ceil((box[4] - box[1]) / o.h) + 1
  // Per column of the grid: the surface and how steep it is.
  const base = new Float32Array(nx * ny), steep = new Float32Array(nx * ny), peak = new Float32Array(nx * ny), turn = new Float32Array(nx * ny)
  for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) {
    const x = box[0] + i * o.h, y = box[1] + j * o.h, gx = (S(x + e, y) - S(x - e, y)) / (2 * e), gy = (S(x, y + e) - S(x, y - e)) / (2 * e), dx = x - o.axis[0], dy = y - o.axis[1]
    base[j * nx + i] = S(x, y); peak[j * nx + i] = Math.max(S(x, y), ...[0, 1, 2, 3, 4, 5, 6, 7].map((k) => S(x + 1.3 * Math.cos((k * Math.PI) / 4), y + 1.3 * Math.sin((k * Math.PI) / 4)))); steep[j * nx + i] = Math.hypot(1, gx, gy)
    // Round the mountain, in metres along its flank: a face keeps its slabs' width from top to foot.
    turn[j * nx + i] = Math.abs(dx) > Math.abs(dy) ? Math.sign(dx) * 40 + dy : Math.sign(dy) * 90 + dx
  }
  const solid = sample(box, o.h, o.hz, (x, y, z) => {
    const c = Math.round((y - box[1]) / o.h) * nx + Math.round((x - box[0]) / o.h), g = steep[c]
    let d = (z - base[c]) / g
    if (d > 3 || d < -3) return Math.max(d, -o.bore(x, y, z))
    const t = ease((z - o.rise[0]) / (o.rise[1] - o.rise[0])), wander = 2.4 * noise(x / 6 + 5, y / 6) + 1.6 * noise(x / 2.6, y / 2.6 + 9), a = turn[c] + 1.2 * noise(z / 3, 4)
    const one = ([w, h, out]: [number, number, number], q: number) => {
      const [seam, id, low] = slabs(a, z + wander * q, w, h)
      // A slab leans out towards its upper edge, ends in a lip, and the seam under it is worn back.
      return out * (0.75 * ease(low + 0.55) * (0.5 + id) + 0.5 * (id - 0.5) - 0.7 * (1 - ease(seam / 0.28)))
    }
    const out = t * one(o.high, 1) + (1 - t) * one(o.low, 0.6), flat = Math.min(1, g / 2.2)
    d -= out * (0.35 + 0.65 * flat) * Math.min(1, Math.max(0.05, (z - 1) / 2.5)) * (1 - 0.35 * ease((z - 33) / 8))
    // However far a slab stands out, nothing rises over the measured rock beside it.
    return Math.max(d + o.undercut(x, y, z), z - peak[c] - 0.3, -o.bore(x, y, z))
  })
  for (let pass = 0; pass < o.smooth; pass++) for (const [step, n] of [[1, nx], [nx, ny], [nx * ny, solid.nz]]) {
    const c = solid.d.slice()
    for (let i = 0; i < c.length; i++) { const k = Math.floor(i / step) % n; if (k && k < n - 1) solid.d[i] = (c[i - step] + 2 * c[i] + c[i + step]) / 4 }
  }
  const at = (x: number, y: number, z: number) => {
    const u = Math.max(0, Math.min(solid.nx - 1.001, (x - solid.x0) / solid.h)), v = Math.max(0, Math.min(solid.ny - 1.001, (y - solid.y0) / solid.h)), w = Math.max(0, Math.min(solid.nz - 1.001, (z - solid.z0) / solid.hz))
    const i = Math.floor(u), j = Math.floor(v), k = Math.floor(w), p = u - i, q = v - j, r = w - k, D = solid.d, n = i + j * nx + k * nx * ny, m = nx * ny
    const f = (b: number) => (D[b] * (1 - p) + D[b + 1] * p) * (1 - q) + (D[b + nx] * (1 - p) + D[b + nx + 1] * p) * q
    return f(n) * (1 - r) + f(n + m) * r
  }
  const g = 0.7, outward = (x: number, y: number, z: number): V3 => { const n = [at(x + g, y, z) - at(x - g, y, z), at(x, y + g, z) - at(x, y - g, z), at(x, y, z + g) - at(x, y, z - g)], l = Math.hypot(...n) || 1; return [n[0] / l, n[1] / l, n[2] / l] }
  const raw = dropSpecks(surfaceNets(solid), 400), f: number[] = []
  // What lies wholly under y = 0 is never seen.
  for (let t = 0; t < raw.f.length; t += 3) if (Math.max(raw.v[raw.f[t] * 3 + 2], raw.v[raw.f[t + 1] * 3 + 2], raw.v[raw.f[t + 2] * 3 + 2]) > 0) f.push(raw.f[t], raw.f[t + 1], raw.f[t + 2])
  const mesh = simplify({ v: raw.v, f: Int32Array.from(f) }, o.faces, o.weight, outward)
  for (let i = 2; i < mesh.v.length; i += 3) mesh.v[i] = Math.max(0, mesh.v[i])
  return { mesh, at }
}

/** Cuts a mesh along the line where `field` is nought, so that what lies on either side can have its own colour; cuts that would leave a sliver nearer than `least` (a share of the edge) go to the corner instead. */
export function cutLine(m: Mesh, field: (x: number, y: number, z: number) => number, least = 0.12): { mesh: Mesh; side: Int8Array } {
  const V = Array.from(m.v), n0 = m.v.length / 3, F = new Float64Array(n0), key = new Map<string, number>(), f: number[] = [], side: number[] = []
  for (let i = 0; i < n0; i++) F[i] = field(V[i * 3], V[i * 3 + 1], V[i * 3 + 2])
  // A corner very near the line is put on it.
  const near = new Uint8Array(n0)
  for (let t = 0; t < m.f.length; t += 3) for (let k = 0; k < 3; k++) { const a = m.f[t + k], b = m.f[t + ((k + 1) % 3)]; if (F[a] > 0 !== F[b] > 0) { const s = F[a] / (F[a] - F[b]); if (s < least) near[a] = 1; if (s > 1 - least) near[b] = 1 } }
  for (let i = 0; i < n0; i++) if (near[i]) F[i] = 0
  const mid = (a: number, b: number) => {
    const k = a < b ? `${a},${b}` : `${b},${a}`, old = key.get(k)
    if (old !== undefined) return old
    const s = F[a] / (F[a] - F[b]), i = V.length / 3
    for (let e = 0; e < 3; e++) V.push(V[a * 3 + e] + (V[b * 3 + e] - V[a * 3 + e]) * s)
    key.set(k, i); return i
  }
  for (let t = 0; t < m.f.length; t += 3) {
    const q = [m.f[t], m.f[t + 1], m.f[t + 2]], s = q.map((i) => Math.sign(F[i])), up = s.filter((v) => v > 0).length, down = s.filter((v) => v < 0).length
    if (!up || !down) { f.push(...q); side.push(up ? 1 : -1); continue }
    if (up + down === 2) { const k = s.indexOf(0), [a, b, c] = [q[k], q[(k + 1) % 3], q[(k + 2) % 3]], p = mid(b, c); f.push(a, b, p, a, p, c); side.push(Math.sign(F[b]), Math.sign(F[c])); continue }
    const alone = up === 1 ? 1 : -1, k = s.indexOf(alone), [a, b, c] = [q[k], q[(k + 1) % 3], q[(k + 2) % 3]], p = mid(a, b), r = mid(a, c)
    f.push(a, p, r, p, b, c, p, c, r); side.push(alone, -alone, -alone)
  }
  return { mesh: { v: Float64Array.from(V), f: Int32Array.from(f) }, side: Int8Array.from(side) }
}
