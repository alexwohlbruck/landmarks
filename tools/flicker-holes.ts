/**
 * Which models flicker (z-fighting) or can be seen through (holes).
 *
 *   bun tools/flicker-holes.ts [<landmark-id> ...] [--jobs 8] [--out preview/flicker-holes] [--images]
 *
 * Each model (its detail LOD if it has one) is rasterised from VIEWS, with
 * back faces culled as the map culls them.
 *
 * A pixel flickers when the front face has a face of another colour, facing
 * the same way, less than GAP behind it. Wider gaps are not counted, though
 * they may still flicker from far away.
 *
 * A pixel is a hole when only faces turned away cover it and the map's terrain
 * under the model's first placement is not in front of them. A missing face
 * with another visible face behind it is not found. Bridges draw no road
 * surface (the map does), so their holes are not listed.
 *
 * Some listed holes are meant: a sign with no back against a wall, or a model
 * that includes part of what it is mounted on.
 *
 * Writes report.md and report.json to --out; --images adds a picture of each
 * listed model's worst view (magenta flickers, cyan holes).
 */
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { encodePng } from '../generators/mesh'
import { readCatalog } from '../src/catalog-files'
import { loadScene, render, type Scene } from './render'
import { groundScene } from './terrain'

const ROOT = join(import.meta.dir, '..')
/** Metres between two faces under which the depth buffer can't tell them apart. */
const GAP = 0.005
/** Azimuth and elevation, degrees: round the compass, low and high, and from above. */
const VIEWS: [number, number][] = [...Array.from({ length: 8 }, (_, i): [number, number] => [i * 45, i % 2 ? 35 : 12]), [270, 88]]

type Ground = Scene['primitives'][number]
export type Result = {
  id: string; name: string; bridge: boolean
  flickShare: number; flickM2: number; holeShare: number; holeM2: number
  worst: [number, number]; error?: string
}

const norm = (v: number[]) => { const l = Math.hypot(...v) || 1; return v.map((x) => x / l) }
const cross = (a: number[], b: number[]) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]]

/** Stand the scene on the terrain; returns the ground, and recentres the scene on the model alone. */
async function stand(scene: Scene, glb: Uint8Array, l: any): Promise<Ground> {
  await groundScene(scene, glb, { lng: l.lng, lat: l.lat, bearing: l.bearing ?? 0, elevation: l.elevation ?? 0 })
  const ground = scene.primitives.shift()!
  const lo = [Infinity, Infinity, Infinity], hi = [-Infinity, -Infinity, -Infinity]
  for (const pr of scene.primitives) for (let k = 0; k < pr.p.length; k += 3) {
    const v = [pr.p[k], -pr.p[k + 2], pr.p[k + 1]]
    for (let i = 0; i < 3; i++) { lo[i] = Math.min(lo[i], v[i]); hi[i] = Math.max(hi[i], v[i]) }
  }
  scene.centre = lo.map((v, i) => (v + hi[i]) / 2)
  return ground
}

/** Triangles in view space: x east, y north, z up, about the scene's centre. */
function prep(scene: Scene, ground: Ground) {
  const at = (p: Float32Array, i: number) => [p[i * 3] - scene.centre[0], -p[i * 3 + 2] - scene.centre[1], p[i * 3 + 1] - scene.centre[2]]
  const pos: number[] = [], normal: number[] = [], colour: number[][] = [], twoSided: boolean[] = []
  for (const pr of scene.primitives) {
    const mat = pr.mat as any
    // Lamps are night lights, not surfaces.
    if ((mat.name ?? '').startsWith('lamp')) continue
    const pbr = mat.pbrMetallicRoughness ?? {}
    const c = [...(pbr.baseColorFactor ?? [1, 1, 1, 1]).slice(0, 3), pbr.baseColorTexture?.index ?? -1]
    for (let t = 0; t < pr.ix.length; t += 3) {
      const [a, b, d] = [0, 1, 2].map((k) => at(pr.p, pr.ix[t + k]))
      const n = cross(b.map((x, k) => x - a[k]), d.map((x, k) => x - a[k])), l = Math.hypot(...n)
      if (l < 1e-6) continue
      pos.push(...a, ...b, ...d); normal.push(...n.map((x) => x / l)); colour.push(c); twoSided.push(!!mat.doubleSided)
    }
  }
  const terrain: number[] = []
  for (const i of ground.ix) terrain.push(...at(ground.p, i))
  return { pos: Float64Array.from(pos), terrain: Float64Array.from(terrain), normal, colour, twoSided, count: colour.length }
}
type Model = ReturnType<typeof prep>

const differ = (a: number[], b: number[]) => a[3] !== b[3] || Math.abs(a[0] - b[0]) + Math.abs(a[1] - b[1]) + Math.abs(a[2] - b[2]) > 0.05

function look(m: Model, size: number, scale: number, az: number, el: number) {
  const a = (az * Math.PI) / 180, e = (el * Math.PI) / 180
  const cam = [Math.cos(a) * Math.cos(e), Math.sin(a) * Math.cos(e), Math.sin(e)]
  const right = norm(cross([0, 0, 1], cam)), up = cross(cam, right)
  /** To screen x, screen y and nearness. */
  const project = (p: Float64Array) => {
    const s = new Float64Array(p.length)
    for (let i = 0; i < p.length; i += 3) {
      const x = p[i], y = p[i + 1], z = p[i + 2]
      s[i] = size / 2 + (x * right[0] + y * right[1] + z * right[2]) * scale
      s[i + 1] = size / 2 - (x * up[0] + y * up[1] + z * up[2]) * scale
      s[i + 2] = x * cam[0] + y * cam[1] + z * cam[2]
    }
    return s
  }
  const raster = (s: Float64Array, t: number, f: (pixel: number, z: number) => void) => {
    const o = t * 9, [ax, ay, az, bx, by, bz, cx, cy, cz] = s.subarray(o, o + 9)
    const det = (bx - ax) * (cy - ay) - (by - ay) * (cx - ax)
    if (Math.abs(det) < 1e-9) return
    const x1 = Math.min(size - 1, Math.ceil(Math.max(ax, bx, cx))), y1 = Math.min(size - 1, Math.ceil(Math.max(ay, by, cy)))
    for (let y = Math.max(0, Math.floor(Math.min(ay, by, cy))); y <= y1; y++)
      for (let x = Math.max(0, Math.floor(Math.min(ax, bx, cx))); x <= x1; x++) {
        const dx = x + 0.5 - ax, dy = y + 0.5 - ay
        const wb = (dx * (cy - ay) - dy * (cx - ax)) / det, wc = (dy * (bx - ax) - dx * (by - ay)) / det
        if (wb < -1e-7 || wc < -1e-7 || wb + wc > 1 + 1e-7) continue
        f(y * size + x, az + wb * (bz - az) + wc * (cz - az))
      }
  }
  const empty = () => new Float32Array(size * size).fill(-Infinity)
  const front = empty(), back = empty(), earth = empty(), top = new Int32Array(size * size).fill(-1)
  const s = project(m.pos), facing = new Uint8Array(m.count)
  for (let t = 0; t < m.count; t++) {
    const o = t * 9
    facing[t] = (s[o + 3] - s[o]) * (s[o + 7] - s[o + 1]) - (s[o + 4] - s[o + 1]) * (s[o + 6] - s[o]) < 0 || m.twoSided[t] ? 1 : 0
    if (facing[t]) raster(s, t, (i, z) => { if (z > front[i]) { front[i] = z; top[i] = t } })
    else raster(s, t, (i, z) => { if (z > back[i]) back[i] = z })
  }
  const ground = project(m.terrain)
  for (let t = 0; t < ground.length / 9; t++) raster(ground, t, (i, z) => { if (z > earth[i]) earth[i] = z })

  const flick = new Uint8Array(size * size)
  for (let t = 0; t < m.count; t++) if (facing[t]) {
    const [n0, n1, n2] = m.normal.slice(t * 3, t * 3 + 3), square = Math.abs(n0 * cam[0] + n1 * cam[1] + n2 * cam[2])
    raster(s, t, (i, z) => {
      const u = top[i]
      if (u === t || u < 0 || (front[i] - z) * square >= GAP) return
      if (n0 * m.normal[u * 3] + n1 * m.normal[u * 3 + 1] + n2 * m.normal[u * 3 + 2] < 0.995) return
      if (differ(m.colour[t], m.colour[u])) flick[i] = 1
    })
  }
  const through = new Uint8Array(size * size), hole = new Uint8Array(size * size)
  for (let i = 0; i < size * size; i++) if (front[i] === -Infinity && back[i] > earth[i]) through[i] = 1
  let seen = 0, flicks = 0, holes = 0
  for (let y = 1; y < size - 1; y++) for (let x = 1; x < size - 1; x++) {
    const i = y * size + x
    if (top[i] >= 0 || through[i]) seen++
    if (flick[i]) flicks++
    // A hole one pixel wide is an edge, not a hole.
    if (through[i] && through[i - 1] && through[i + 1] && through[i - size] && through[i + size]) { hole[i] = 1; holes++ }
  }
  return { flick, hole, seen, flicks, holes }
}

async function scan(l: any, model: any, images?: string): Promise<Result> {
  const file = model.detail && existsSync(join(ROOT, model.detail)) ? model.detail : model.file
  const glb = new Uint8Array(readFileSync(join(ROOT, file)))
  const scene = loadScene(glb)
  const m = prep(scene, await stand(scene, glb, l))
  // About 0.2 m a pixel, between 400 and 700 px.
  const size = Math.round(Math.min(700, Math.max(400, (scene.radius * 2) / 0.2 / 0.92)))
  const scale = (size * 0.46) / scene.radius, area = 1 / (scale * scale)
  let flicks = 0, holes = 0, seen = 0, most = -1, worst = VIEWS[0]
  for (const view of VIEWS) {
    const r = look(m, size, scale, ...view)
    flicks += r.flicks; holes += r.holes; seen += r.seen
    if (r.flicks + r.holes > most) { most = r.flicks + r.holes; worst = view }
  }
  const bridge = model.type === 'bridge'
  const result = {
    id: l.id, name: l.name, bridge, worst,
    flickShare: flicks / Math.max(seen, 1), flickM2: (flicks * area) / VIEWS.length,
    holeShare: bridge ? 0 : holes / Math.max(seen, 1), holeM2: bridge ? 0 : (holes * area) / VIEWS.length,
  }
  if (images && (grade(result.flickShare, result.flickM2) || grade(result.holeShare, result.holeM2))) {
    const r = look(m, size, scale, ...worst), picture = render(scene, size, size, ...worst, 1)
    for (let i = 0; i < size * size; i++)
      if (r.flick[i]) picture.data.set([255, 0, 255, 255], i * 4)
      else if (r.hole[i]) picture.data.set([0, 220, 255, 255], i * 4)
    writeFileSync(join(images, `${l.id}.png`), encodePng(picture.w, picture.h, picture.data))
  }
  return result
}

/** 3 severe, 2 medium, 1 minor but large, 0 not listed. */
export function grade(share: number, m2: number): number {
  if ((share >= 0.05 && m2 >= 20) || m2 >= 500) return 3
  if ((share >= 0.02 && m2 >= 10) || m2 >= 150) return 2
  if ((share >= 0.01 && m2 >= 10) || m2 >= 75) return 1
  return 0
}

async function run(ids: string[], images?: string): Promise<Result[]> {
  const catalog = readCatalog(ROOT)
  const out: Result[] = []
  for (const id of ids) {
    const l: any = catalog.landmarks.find((x) => x.id === id)
    const model = catalog.models.find((m) => m.id === l?.model)
    if (!model) { console.error(`${id}: not in the catalog`); continue }
    try {
      out.push(await scan(l, model, images))
    } catch (error) {
      out.push({ id, name: l.name, bridge: false, flickShare: 0, flickM2: 0, holeShare: 0, holeM2: 0, worst: VIEWS[0], error: String(error) })
    }
  }
  return out
}

function report(results: Result[], dir: string) {
  const rows = results.map((r) => ({ r, flick: grade(r.flickShare, r.flickM2), hole: grade(r.holeShare, r.holeM2) }))
  const groups = [
    ['Z-fighting and holes', rows.filter((x) => x.flick && x.hole)],
    ['Z-fighting', rows.filter((x) => x.flick && !x.hole)],
    ['Holes', rows.filter((x) => !x.flick && x.hole)],
  ] as const
  const percent = (v: number) => (v >= 0.01 ? `${Math.round(v * 100)} %` : '<1 %')
  const size = (share: number, m2: number) => (grade(share, m2) ? `${percent(share)}, ${Math.round(m2)} m²` : '')
  const weight = (x: (typeof rows)[number]) => Math.max(x.flick, x.hole) * 1e6 + x.r.flickM2 * +!!x.flick + x.r.holeM2 * +!!x.hole
  const md = [`# Z-fighting and holes`, '', `${results.length} placements checked by \`bun tools/flicker-holes.ts\`. Worst first within each group.`]
  for (const [title, list] of groups) {
    md.push('', `## ${title} (${list.length})`, '', '| model | z-fighting | holes |', '|---|---|---|')
    for (const { r } of [...list].sort((a, b) => weight(b) - weight(a)))
      md.push(`| \`${r.id}\` | ${size(r.flickShare, r.flickM2)} | ${size(r.holeShare, r.holeM2)} |`)
  }
  const failed = results.filter((r) => r.error)
  if (failed.length) md.push('', '## Failed', '', ...failed.map((r) => `- ${r.id}: ${r.error}`))
  writeFileSync(join(dir, 'report.md'), md.join('\n') + '\n')
  writeFileSync(join(dir, 'report.json'), JSON.stringify(results))
  console.log(groups.map(([title, list]) => `${title}: ${list.length}`).join(', ') + `, failed: ${failed.length}\n${join(dir, 'report.md')}`)
}

if (import.meta.main) {
  const args = process.argv.slice(2)
  const option = (name: string) => {
    const at = args.indexOf(name)
    return at < 0 ? undefined : args.splice(at, 2)[1]
  }
  const jobs = Number(option('--jobs') ?? 8)
  const dir = option('--out') ?? join(ROOT, 'preview/flicker-holes')
  const shard = option('--shard')
  const at = args.indexOf('--images')
  const wantImages = at >= 0
  if (wantImages) args.splice(at, 1)
  const images = wantImages ? join(dir, 'images') : undefined
  mkdirSync(images ?? dir, { recursive: true })
  if (shard) {
    writeFileSync(shard, JSON.stringify(await run(args, images)))
  } else {
    const catalog = readCatalog(ROOT)
    // Neighbours together, so a process reads each terrain tile once.
    const ids = args.length ? args
      : [...catalog.landmarks].sort((a, b) => Math.floor(a.lng * 4) - Math.floor(b.lng * 4) || a.lat - b.lat).map((l) => l.id)
    // Many small batches: a process keeps every tile it has read, and one that failed to load.
    const per = Math.max(1, Math.min(40, Math.ceil(ids.length / jobs)))
    const batches = Array.from({ length: Math.ceil(ids.length / per) }, (_, i) => ids.slice(i * per, (i + 1) * per))
    const results: Result[] = []
    let next = 0
    await Promise.all(Array.from({ length: jobs }, async () => {
      while (next < batches.length) {
        const i = next++, file = join(dir, `shard-${i}.json`)
        const child = Bun.spawn(['bun', import.meta.path, ...batches[i], '--out', dir, '--shard', file, ...(wantImages ? ['--images'] : [])], { stdout: 'ignore', stderr: 'inherit' })
        if ((await child.exited) === 0) {
          results.push(...JSON.parse(readFileSync(file, 'utf8')))
          await Bun.file(file).delete()
        } else results.push(...batches[i].map((id) => ({ id, name: id, bridge: false, flickShare: 0, flickM2: 0, holeShare: 0, holeM2: 0, worst: VIEWS[0], error: 'process died' })))
        console.log(`${results.length}/${ids.length}`)
      }
    }))
    report(results, dir)
  }
}
