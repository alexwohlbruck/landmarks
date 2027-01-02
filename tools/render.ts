/**
 * Render a landmark GLB the way the map lights it, without a browser.
 *
 * A small z-buffer rasteriser with Parchment's landmark lighting: faces turned
 * from the sun keep 72% of their colour, so contrast is as flat as on the map.
 * Bare metal (glTF `metallicFactor`) reflects a simple sky and ground instead.
 * Shared by `preview.ts` (every view of one model) and `sheet.ts` (a grid of
 * many models for a pull request).
 */
import { inflateSync } from 'node:zlib'
import { glassColor, isGlazing } from '../src/glass-reflection'
import { metalColor, metalOf } from '../src/metal-sky'

export type Bitmap = { w: number; h: number; data: Uint8Array }
type Mip = { w: number; h: number; data: Float32Array }

/** The page colour every view is drawn on. */
export const BACKGROUND = [234, 230, 220]
/** The page colour at night: the dark map's ground. */
export const NIGHT_BACKGROUND = [24, 29, 42]

/**
 * Night, as the map draws it: unlit surfaces sink to a dim blue, windows
 * and entrances glow warm, `lamp*` materials are drawn as their light (and
 * not at all by day), `neon*` materials (lit signs) glow in their own
 * colour, and
 * the `_FLOODLIGHT` attribute washes a surface back toward its own colour
 * in warm white light. Linear-light colours.
 */
const linear = (hex: string) => [1, 3, 5].map((i) => Math.pow(parseInt(hex.slice(i, i + 2), 16) / 255, 2.2))
const NIGHT = {
  dim: 0.16, tint: [0.012, 0.016, 0.03], window: [1.0, 0.72, 0.4],
  // Parchment's LAMP_LIGHT and FLOODLIGHT (web/src/lib/map-objects/landmarks.ts).
  lamp: linear('#ffe7c4'), flood: linear('#ffeacf'), floodStrength: 0.9,
}
/** Glass gets more opaque toward edge-on; Parchment's GLASS_EDGE (web/src/lib/map-objects/landmark-layer.ts). */
const GLASS_EDGE = { strength: 0.85, power: 3 }
const glows = (name: string) => name.startsWith('lamp') ? NIGHT.lamp : name.startsWith('window') || name === 'entrance' ? NIGHT.window : null
/** A lit sign's own colour at night: a little brighter than by day. */
export const neonGlow = (c: number[]) => c.map((v) => Math.min(1, v * 1.3 + 0.04))

/** 8-bit RGBA PNG → bitmap. Enough PNG for generator textures and photos saved as PNG. */
export function decodePng(png: Uint8Array): Bitmap {
  const b = Buffer.from(png), w = b.readUInt32BE(16), h = b.readUInt32BE(20), chunks: Buffer[] = []
  for (let at = 8; at < b.length;) {
    const n = b.readUInt32BE(at)
    if (b.toString('ascii', at + 4, at + 8) === 'IDAT') chunks.push(b.subarray(at + 8, at + 8 + n))
    at += 12 + n
  }
  const raw = inflateSync(Buffer.concat(chunks)), data = new Uint8Array(w * h * 4)
  for (let y = 0; y < h; y++) for (let x = 0; x < w * 4; x++) {
    const f = raw[y * (w * 4 + 1)], a = x >= 4 ? data[y * w * 4 + x - 4] : 0, bb = y ? data[(y - 1) * w * 4 + x] : 0, c = y && x >= 4 ? data[(y - 1) * w * 4 + x - 4] : 0
    let pred = 0
    if (f === 1) pred = a
    if (f === 2) pred = bb
    if (f === 3) pred = Math.floor((a + bb) / 2)
    if (f === 4) { const p = a + bb - c, pa = Math.abs(p - a), pb = Math.abs(p - bb), pc = Math.abs(p - c); pred = pa <= pb && pa <= pc ? a : pb <= pc ? bb : c }
    data[y * w * 4 + x] = (raw[y * (w * 4 + 1) + 1 + x] + pred) & 255
  }
  return { w, h, data }
}

/** A model ready to draw from any side: world-space primitives and their bounds. */
export type Scene = {
  primitives: { p: Float32Array; n: Float32Array; uv: any; ix: any; mat: any; flood: Float32Array | null }[]
  textures: Mip[][]
  gltf: any
  /** Plan and height bounds in map axes (x east, y north, z up). */
  lo: number[]
  hi: number[]
  centre: number[]
  radius: number
}

export function loadScene(bytes: Uint8Array): Scene {
  const buf = Buffer.from(bytes), jlen = buf.readUInt32LE(12)
  const gltf = JSON.parse(buf.subarray(20, 20 + jlen).toString()), bin = buf.subarray(28 + jlen)
  const read = (idx: number) => {
    const a = gltf.accessors[idx], v = gltf.bufferViews[a.bufferView], n = ({ SCALAR: 1, VEC2: 2, VEC3: 3, VEC4: 4 } as any)[a.type]
    const Type = ({ 5126: Float32Array, 5123: Uint16Array, 5125: Uint32Array } as any)[a.componentType]
    const b = bin.subarray((v.byteOffset || 0) + (a.byteOffset || 0), (v.byteOffset || 0) + (a.byteOffset || 0) + a.count * n * Type.BYTES_PER_ELEMENT)
    return new Type(Uint8Array.from(b).buffer)
  }
  const textures: Mip[][] = (gltf.images || []).map((im: any) => {
    const v = gltf.bufferViews[im.bufferView], b = decodePng(bin.subarray(v.byteOffset, v.byteOffset + v.byteLength))
    const levels: Mip[] = [{ w: b.w, h: b.h, data: Float32Array.from(b.data, (v, k) => (k % 4 === 3 ? v / 255 : Math.pow(v / 255, 2.2))) }]
    while (levels.at(-1)!.w > 1) {
      const p = levels.at(-1)!, w = Math.max(1, p.w >> 1), h = Math.max(1, p.h >> 1), data = new Float32Array(w * h * 4)
      for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) for (let c = 0; c < 4; c++) for (let dy = 0; dy < 2; dy++) for (let dx = 0; dx < 2; dx++)
        data[(y * w + x) * 4 + c] += p.data[((y * 2 + dy) * p.w + x * 2 + dx) * 4 + c] / 4
      levels.push({ w, h, data })
    }
    return levels
  })
  // Walk the scene, placing every node's mesh by its transform. A moving node
  // is drawn as it stands at t = 0: its first keyframe, where it has one, else
  // its own TRS.
  const frame0 = new Map<string, number[]>()
  for (const ch of gltf.animations?.[0]?.channels || []) {
    const s = gltf.animations[0].samplers[ch.sampler], v = read(s.output), n = ch.target.path === 'rotation' ? 4 : 3
    frame0.set(ch.target.node + '/' + ch.target.path, Array.from(v.subarray(0, n)))
  }
  const mul = (a: number[], b: number[]) => { const o = new Array(16).fill(0); for (let c = 0; c < 4; c++) for (let r = 0; r < 4; r++) for (let k = 0; k < 4; k++) o[c * 4 + r] += a[k * 4 + r] * b[c * 4 + k]; return o }
  const local = (i: number): number[] => {
    const nd = gltf.nodes[i]
    if (nd.matrix) return nd.matrix
    const [x, y, z, w] = frame0.get(i + '/rotation') ?? nd.rotation ?? [0, 0, 0, 1], [sx, sy, sz] = frame0.get(i + '/scale') ?? nd.scale ?? [1, 1, 1], [tx, ty, tz] = frame0.get(i + '/translation') ?? nd.translation ?? [0, 0, 0]
    return [(1 - 2 * (y * y + z * z)) * sx, 2 * (x * y + w * z) * sx, 2 * (x * z - w * y) * sx, 0, 2 * (x * y - w * z) * sy, (1 - 2 * (x * x + z * z)) * sy, 2 * (y * z + w * x) * sy, 0, 2 * (x * z + w * y) * sz, 2 * (y * z - w * x) * sz, (1 - 2 * (x * x + y * y)) * sz, 0, tx, ty, tz, 1]
  }
  const primitives: Scene['primitives'] = []
  const visit = (i: number, parent: number[]) => {
    const m = mul(parent, local(i)), nd = gltf.nodes[i]
    for (const p of nd.mesh !== undefined ? gltf.meshes[nd.mesh].primitives : []) {
      const P = read(p.attributes.POSITION), N = read(p.attributes.NORMAL), pp = new Float32Array(P.length), nn = new Float32Array(N.length)
      for (let k = 0; k < P.length; k += 3) for (let r = 0; r < 3; r++) { pp[k + r] = m[r] * P[k] + m[4 + r] * P[k + 1] + m[8 + r] * P[k + 2] + m[12 + r]; nn[k + r] = m[r] * N[k] + m[4 + r] * N[k + 1] + m[8 + r] * N[k + 2] }
      primitives.push({ p: pp, n: nn, uv: p.attributes.TEXCOORD_0 !== undefined ? read(p.attributes.TEXCOORD_0) : null, ix: read(p.indices), mat: gltf.materials[p.material], flood: p.attributes._FLOODLIGHT !== undefined ? read(p.attributes._FLOODLIGHT) : null })
    }
    for (const c of nd.children || []) visit(c, m)
  }
  for (const r of gltf.scenes[gltf.scene ?? 0].nodes) visit(r, [1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1])
  const lo = [Infinity, Infinity, Infinity], hi = [-Infinity, -Infinity, -Infinity]
  for (const pr of primitives) for (let i = 0; i < pr.p.length / 3; i++) {
    const v = [pr.p[i * 3], -pr.p[i * 3 + 2], pr.p[i * 3 + 1]]
    for (let k = 0; k < 3; k++) { lo[k] = Math.min(lo[k], v[k]); hi[k] = Math.max(hi[k], v[k]) }
  }
  const centre = [(lo[0] + hi[0]) / 2, (lo[1] + hi[1]) / 2, (lo[2] + hi[2]) / 2]
  const radius = Math.hypot(hi[0] - lo[0], hi[1] - lo[1], hi[2] - lo[2]) / 2
  return { primitives, textures, gltf, lo, hi, centre, radius }
}

const norm = (v: number[]) => { const l = Math.hypot(...v); return v.map((x) => x / l) }
const dot = (a: number[], b: number[]) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2]
const cross = (a: number[], b: number[]) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]]
const sun = norm([-1, -0.7, 1.5])

function sample(m: Mip, u: number, v: number): number[] {
  const x = (((u % 1) + 1) % 1) * m.w - 0.5, y = (((v % 1) + 1) % 1) * m.h - 0.5, ix = Math.floor(x), iy = Math.floor(y), fx = x - ix, fy = y - iy, c = [0, 0, 0]
  for (let dy = 0; dy < 2; dy++) for (let dx = 0; dx < 2; dx++) {
    const xx = (ix + dx + m.w) % m.w, yy = (iy + dy + m.h) % m.h, k = (yy * m.w + xx) * 4, w = (dx ? fx : 1 - fx) * (dy ? fy : 1 - fy)
    for (let j = 0; j < 3; j++) c[j] += m.data[k + j] * w
  }
  return c
}

/**
 * One view, `w` × `h` px, supersampled `ss` times. Azimuth is where the
 * camera stands, degrees counter-clockwise from east: 270 is due south, 225
 * south-west. Elevation is degrees above the horizon.
 */
export function render(scene: Scene, w: number, h: number, az: number, el: number, ss = 2, night = false): Bitmap {
  const { primitives, textures, gltf, centre, radius } = scene
  const azr = (az * Math.PI) / 180, elr = (el * Math.PI) / 180
  const camera = [Math.cos(azr) * Math.cos(elr), Math.sin(azr) * Math.cos(elr), Math.sin(elr)]
  const right = norm(cross([0, 0, 1], camera)), up = cross(camera, right)
  const target = centre, scale = (Math.min(w, h) * 0.46) / radius, W = w * ss, H = h * ss
  const buffer = new Float32Array(W * H * 3), depth = new Float32Array(W * H).fill(-Infinity)
  const bgl = (night ? NIGHT_BACKGROUND : BACKGROUND).map((v) => Math.pow(v / 255, 2.2))
  for (let i = 0; i < W * H; i++) buffer.set(bgl, i * 3)
  const half = norm(sun.map((s, i) => s + camera[i]))
  // Translucent glass (alphaMode BLEND) is drawn after everything opaque,
  // farthest first, without writing depth: its back faces, then its front, so
  // a glass box shows its far wall through its near one as the map does.
  const opacity = (prim: Scene['primitives'][number]) => prim.mat.alphaMode === 'BLEND' ? prim.mat.pbrMetallicRoughness.baseColorFactor[3] ?? 1 : 1
  const away = (prim: Scene['primitives'][number]) => {
    let d = 0
    for (let i = 0; i < prim.p.length; i += 3) d += (prim.p[i] - centre[0]) * camera[0] + (-prim.p[i + 2] - centre[1]) * camera[1] + (prim.p[i + 1] - centre[2]) * camera[2]
    return d / (prim.p.length / 3)
  }
  const glass = primitives.filter((prim) => opacity(prim) < 1).sort((a, b) => away(a) - away(b))
  const passes: Array<[Scene['primitives'][number], 'opaque' | 'back' | 'front']> = [
    ...primitives.filter((prim) => opacity(prim) >= 1).map((prim) => [prim, 'opaque'] as [Scene['primitives'][number], 'opaque']),
    ...glass.map((prim) => [prim, 'back'] as [Scene['primitives'][number], 'back']),
    ...glass.map((prim) => [prim, 'front'] as [Scene['primitives'][number], 'front']),
  ]
  for (const [prim, pass] of passes) {
    // The map draws lamps only at night.
    if (!night && (prim.mat.name ?? '').startsWith('lamp')) continue
    const alpha = opacity(prim), metal = metalOf(prim.mat), glazed = !night && !metal && isGlazing(prim.mat.name)
    const { p, n, uv, ix, mat, flood } = prim, glow = night ? glows(mat.name ?? '') : null, neon = night && (mat.name ?? '').startsWith('neon'), pbr = mat.pbrMetallicRoughness, tex = pbr.baseColorTexture ? textures[gltf.textures[pbr.baseColorTexture.index].source] : null
    const pos: number[][] = [], normal: number[][] = []
    for (let i = 0; i < p.length / 3; i++) {
      const v = [p[i * 3] - target[0], -p[i * 3 + 2] - target[1], p[i * 3 + 1] - target[2]]
      pos.push([(w / 2 + dot(v, right) * scale) * ss, (h / 2 - dot(v, up) * scale) * ss, dot(v, camera)])
      normal.push([n[i * 3], -n[i * 3 + 2], n[i * 3 + 1]])
    }
    for (let t = 0; t < ix.length; t += 3) {
      const ids = [ix[t], ix[t + 1], ix[t + 2]]
      const [a, b, c] = ids.map((i) => pos[i]), det = (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0])
      if (Math.abs(det) < 1e-8) continue
      // Cull by winding, as the map (and any GPU) does: a face wound
      // clockwise on screen is its back, whatever its normals say.
      if (det > 0 && !mat.doubleSided) continue
      if ((pass === 'back' && det <= 0) || (pass === 'front' && det > 0)) continue
      const xmin = Math.max(0, Math.floor(Math.min(a[0], b[0], c[0]))), xmax = Math.min(W - 1, Math.ceil(Math.max(a[0], b[0], c[0])))
      const ymin = Math.max(0, Math.floor(Math.min(a[1], b[1], c[1]))), ymax = Math.min(H - 1, Math.ceil(Math.max(a[1], b[1], c[1])))
      const dbdx = (c[1] - a[1]) / det, dbdy = -(c[0] - a[0]) / det, dcdx = -(b[1] - a[1]) / det, dcdy = (b[0] - a[0]) / det
      const uvv = uv ? ids.map((i) => [uv[i * 2], uv[i * 2 + 1]]) : [[0, 0], [0, 0], [0, 0]]
      let lod = 0, aniso = 1, du = 0, dv = 0
      if (tex) {
        const deriv = (k: number, d1: number, d2: number) => ((uvv[1][k] - uvv[0][k]) * d1 + (uvv[2][k] - uvv[0][k]) * d2) * ss
        const ux = deriv(0, dbdx, dcdx), vx = deriv(1, dbdx, dcdx), uy = deriv(0, dbdy, dcdy), vy = deriv(1, dbdy, dcdy)
        const lx = Math.hypot(ux * tex[0].w, vx * tex[0].h), ly = Math.hypot(uy * tex[0].w, vy * tex[0].h)
        const major = Math.max(lx, ly), minor = Math.max(0.5, Math.min(lx, ly))
        aniso = Math.min(8, Math.max(1, Math.ceil(major / minor)))
        lod = Math.max(0, Math.min(tex.length - 1, Math.log2(Math.max(minor, major / 8))))
        du = lx > ly ? ux : uy
        dv = lx > ly ? vx : vy
      }
      const level = Math.floor(lod), blend = lod - level
      // Deliberately shallow map lighting: fully turned faces retain 72%.
      const ns = ids.map((i) => normal[i])
      for (let y = ymin; y <= ymax; y++) for (let x = xmin; x <= xmax; x++) {
        const dx = x + 0.5 - a[0], dy = y + 0.5 - a[1], wb = dx * dbdx + dy * dbdy, wc = dx * dcdx + dy * dcdy, wa = 1 - wb - wc
        if (wa < -0.00001 || wb < -0.00001 || wc < -0.00001) continue
        const z = wa * a[2] + wb * b[2] + wc * c[2], at = y * W + x
        if (z < depth[at]) continue
        if (pass === 'opaque') depth[at] = z
        let color = pbr.baseColorFactor.slice(0, 3)
        if (tex) {
          const u = wa * uvv[0][0] + wb * uvv[1][0] + wc * uvv[2][0], v = wa * uvv[0][1] + wb * uvv[1][1] + wc * uvv[2][1], col = [0, 0, 0]
          for (let k = 0; k < aniso; k++) {
            const o = (k + 0.5) / aniso - 0.5, lo = sample(tex[level], u + o * du, v + o * dv), hi = blend ? sample(tex[Math.min(level + 1, tex.length - 1)], u + o * du, v + o * dv) : lo
            for (let j = 0; j < 3; j++) col[j] += (lo[j] * (1 - blend) + hi[j] * blend) / aniso
          }
          color = color.map((v: number, i: number) => v * col[i])
        }
        const smooth = norm(ns[0].map((v: number, i: number) => wa * v + wb * ns[1][i] + wc * ns[2][i]))
        const opacity = alpha < 1 ? alpha + (1 - alpha) * GLASS_EDGE.strength * Math.pow(1 - Math.abs(dot(smooth, camera)), GLASS_EDGE.power) : 1
        // Glass reflects the sky whichever way it faces, so it is barely shaded, as on the map.
        const light = alpha < 1 ? 0.92 + 0.08 * (dot(smooth, sun) * 0.5 + 0.5) : 0.72 + 0.28 * (dot(smooth, sun) * 0.5 + 0.5)
        const spec = pbr.roughnessFactor < 0.5 ? Math.pow(Math.max(0, dot(smooth, half)), 35) * 0.055 : 0
        // Map axes to glTF's, where the reflected sky is: (x, y, z) → (x, z, -y).
        const mirror = metal ? metalColor(color, pbr.roughnessFactor ?? 1, [smooth[0], smooth[2], -smooth[1]], [camera[0], camera[2], -camera[1]], night) : null
        const shine = (v: number, j: number) => mirror ? v + (mirror[j] - v) * metal : v
        if (!night) {
          const shaded = color.map((c: number, j: number) => shine(Math.min(1, c * Math.pow(light, 2.2) + (glazed ? 0 : spec)), j))
          const seen = glazed ? glassColor(shaded, [0, 1, 2].map((k) => wa * p[ids[0] * 3 + k] + wb * p[ids[1] * 3 + k] + wc * p[ids[2] * 3 + k]), [smooth[0], smooth[2], -smooth[1]], [camera[0], camera[2], -camera[1]]) : shaded
          for (let j = 0; j < 3; j++) buffer[at * 3 + j] += (seen[j] - buffer[at * 3 + j]) * opacity
          continue
        }
        const f = flood ? (wa * flood[ids[0]] + wb * flood[ids[1]] + wc * flood[ids[2]]) * NIGHT.floodStrength : 0
        for (let j = 0; j < 3; j++) {
          const dim = shine(color[j] * Math.pow(light, 2.2) * NIGHT.dim + NIGHT.tint[j], j)
          const lit = color[j] * NIGHT.flood[j] * Math.pow(light, 2.2)
          buffer[at * 3 + j] += ((glow ? glow[j] : neon ? neonGlow(color)[j] : Math.min(1, dim + (lit - dim) * f)) - buffer[at * 3 + j]) * opacity
        }
      }
    }
  }
  const data = new Uint8Array(w * h * 4)
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
    const col = [0, 0, 0]
    for (let dy = 0; dy < ss; dy++) for (let dx = 0; dx < ss; dx++) for (let c = 0; c < 3; c++) col[c] += buffer[((y * ss + dy) * W + x * ss + dx) * 3 + c] / (ss * ss)
    data.set([...col.map((v) => Math.round(255 * Math.pow(v, 1 / 2.2))), 255], (y * w + x) * 4)
  }
  return { w, h, data }
}

/** A blank bitmap in the page colour. */
export function canvas(w: number, h: number, colour = BACKGROUND): Bitmap {
  const data = new Uint8Array(w * h * 4)
  for (let i = 0; i < w * h; i++) data.set([...colour, 255], i * 4)
  return { w, h, data }
}

/** Copy `im` onto `dst` with its top-left at (ox, oy), clipped to `dst`. */
export function blit(dst: Bitmap, im: Bitmap, ox: number, oy: number) {
  for (let y = 0; y < im.h; y++) {
    const ty = y + oy
    if (ty < 0 || ty >= dst.h) continue
    const x0 = Math.max(0, -ox), x1 = Math.min(im.w, dst.w - ox)
    if (x1 <= x0) continue
    dst.data.set(im.data.subarray((y * im.w + x0) * 4, (y * im.w + x1) * 4), (ty * dst.w + ox + x0) * 4)
  }
}

/** Nearest-neighbour resample of a crop of `b` to `w` × `h`. */
export function resample(b: Bitmap, crop: number[], w: number, h: number): Bitmap {
  const data = new Uint8Array(w * h * 4)
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
    const xx = Math.max(0, Math.min(b.w - 1, Math.floor(crop[0] + ((x + 0.5) / w) * crop[2]))), yy = Math.max(0, Math.min(b.h - 1, Math.floor(crop[1] + ((y + 0.5) / h) * crop[3])))
    data.set(b.data.subarray((yy * b.w + xx) * 4, (yy * b.w + xx) * 4 + 4), (y * w + x) * 4)
  }
  return { w, h, data }
}
