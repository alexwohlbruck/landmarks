/**
 * Which models have parts you should see hidden under the map's ground:
 * stadium ranks and fields, bridge decks, coaster track, doors and windows.
 *
 *   bun tools/below-ground.ts [<landmark-id> ...] [--jobs 8] [--out preview/below-ground]
 *
 * Each placement is stood on the terrain the way the map does it
 * (`placeOnTerrain` in terrain.ts). A point of the model counts when it is
 * more than DEEP under the drawn ground and could be seen without that
 * ground: a ray from it leaves the model upwards or sideways. So a floor
 * inside a closed building is not counted.
 *
 * Counted as parts: surfaces facing up (ranks, decks, track, steps, roofs),
 * fields and seats by material name, and doors and windows. Plain walls,
 * piers and footings that run into the ground are how a model should be
 * built, so they are only totalled, never ranked.
 *
 * `bare` is the same against the unfilled terrain, as the website draws it.
 * Writes report.md, report.json and report.csv to --out. `--report` redraws
 * the report from report.json without measuring again.
 */
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { homedir } from 'node:os'
import { join } from 'node:path'
import { readGlb, type ReadPrimitive } from '../generators/mesh'
import { readCatalog } from '../src/catalog-files'
import { height, placeOnTerrain, toLngLat, type Place } from './terrain'

const ROOT = join(import.meta.dir, '..')
/** Metres under the drawn ground before a point counts: the map sinks a flat model 0.3 m itself. */
const DEEP = 0.4
/** Surfaces facing up this low are the model's own floor, unless the material says they are a field. */
const FLOOR = 0.2
const MAX_SAMPLES = 60000
const MAX_RAYS_FOR = 4000

const FIELD = /(^|-)(field|grass|turf|pitch|infield|outfield|clay|court|lawn|ice)(-|$)/
const SEATS = /seat|bleacher|(^|-)stands?(-|$)/
const DOORS = /door|entrance/
const WINDOWS = /^window|^neon|(^|-)glass(-|$)/

type Class = 'field' | 'seats' | 'tops' | 'doors' | 'windows' | 'walls'
const CLASSES: Class[] = ['field', 'seats', 'tops', 'doors', 'windows', 'walls']

type Spot = { x: number; north: number; y: number; depth: number; material: string }
type Tally = { area: number; buried: number; bare: number; max: number; worst?: Spot }
export type Result = {
  id: string; name: string; kind: string; elevation: number; follows: boolean; opening: boolean; coarse?: boolean
  classes: Record<Class, Tally>; materials: Record<string, number>; error?: string
}

// ---- any-hit BVH ----
type Node = { lo: number[]; hi: number[]; left?: Node; right?: Node; tris?: number[] }
function bvh(t: Float32Array): (o: number[], d: number[]) => boolean {
  const n = t.length / 9
  const centre = (i: number, a: number) => (t[i * 9 + a] + t[i * 9 + 3 + a] + t[i * 9 + 6 + a]) / 3
  const build = (ids: number[]): Node => {
    const lo = [Infinity, Infinity, Infinity], hi = [-Infinity, -Infinity, -Infinity]
    for (const i of ids) for (let k = 0; k < 9; k++) {
      const a = k % 3, v = t[i * 9 + k]
      if (v < lo[a]) lo[a] = v
      if (v > hi[a]) hi[a] = v
    }
    if (ids.length <= 6) return { lo, hi, tris: ids }
    const axis = [0, 1, 2].reduce((m, a) => (hi[a] - lo[a] > hi[m] - lo[m] ? a : m), 0)
    ids.sort((p, q) => centre(p, axis) - centre(q, axis))
    const half = ids.length >> 1
    return { lo, hi, left: build(ids.slice(0, half)), right: build(ids.slice(half)) }
  }
  const root = build(Array.from({ length: n }, (_, i) => i))
  return (o, d) => {
    const inv = d.map(v => 1 / (v || 1e-12))
    const stack: Node[] = [root]
    while (stack.length) {
      const node = stack.pop()!
      let near = 0, far = Infinity
      for (let a = 0; a < 3; a++) {
        const p = (node.lo[a] - o[a]) * inv[a], q = (node.hi[a] - o[a]) * inv[a]
        near = Math.max(near, Math.min(p, q))
        far = Math.min(far, Math.max(p, q))
      }
      if (near > far) continue
      if (!node.tris) { stack.push(node.left!, node.right!); continue }
      for (const i of node.tris) {
        const k = i * 9
        const ax = t[k], ay = t[k + 1], az = t[k + 2]
        const e1x = t[k + 3] - ax, e1y = t[k + 4] - ay, e1z = t[k + 5] - az
        const e2x = t[k + 6] - ax, e2y = t[k + 7] - ay, e2z = t[k + 8] - az
        const px = d[1] * e2z - d[2] * e2y, py = d[2] * e2x - d[0] * e2z, pz = d[0] * e2y - d[1] * e2x
        const det = e1x * px + e1y * py + e1z * pz
        if (Math.abs(det) < 1e-9) continue
        const sx = o[0] - ax, sy = o[1] - ay, sz = o[2] - az
        const u = (sx * px + sy * py + sz * pz) / det
        if (u < 0 || u > 1) continue
        const qx = sy * e1z - sz * e1y, qy = sz * e1x - sx * e1z, qz = sx * e1y - sy * e1x
        const v = (d[0] * qx + d[1] * qy + d[2] * qz) / det
        if (v < 0 || u + v > 1) continue
        if ((e2x * qx + e2y * qy + e2z * qz) / det > 0.03) return true
      }
    }
    return false
  }
}

/** Where a camera looks from: straight down, and round the compass at 30 and 60 degrees. */
const VIEWS: number[][] = [[0, 1, 0]]
for (const up of [30, 60]) for (let k = 0; k < 8; k++) {
  const a = (k * Math.PI) / 4, e = (up * Math.PI) / 180
  VIEWS.push([Math.cos(e) * Math.sin(a), Math.sin(e), Math.cos(e) * Math.cos(a)])
}

type Sample = { x: number; y: number; z: number; n: number[]; area: number; class: Class; material: string; depth: number; bare: number }

/** Ground heights over a model's plan, read once on a grid and interpolated. */
async function groundGrid(read: (x: number, z: number) => Promise<number>, minX: number, maxX: number, minZ: number, maxZ: number) {
  const step = Math.max(1.5, (maxX - minX) / 300, (maxZ - minZ) / 300)
  const cols = Math.ceil((maxX - minX) / step) + 2, rows = Math.ceil((maxZ - minZ) / step) + 2
  const h = await Promise.all(Array.from({ length: cols * rows }, (_, k) =>
    read(minX + (k % cols) * step, minZ + Math.floor(k / cols) * step)))
  let top = -Infinity
  for (const v of h) top = Math.max(top, v)
  return {
    top,
    at(x: number, z: number) {
      const u = (x - minX) / step, v = (z - minZ) / step
      const i = Math.min(cols - 2, Math.floor(u)), j = Math.min(rows - 2, Math.floor(v)), fu = u - i, fv = v - j
      const k = j * cols + i
      return (h[k] * (1 - fu) + h[k + 1] * fu) * (1 - fv) + (h[k + cols] * (1 - fu) + h[k + cols + 1] * fu) * fv
    },
  }
}

async function measure(prims: ReadPrimitive[], place: Place) {
  const { shift, ground, lowest, own, fill, bounds: { minX, maxX, minZ, maxZ } } = await placeOnTerrain(prims, place)
  const drawn = await groundGrid((x, z) => ground(...toLngLat(place, x, z)), minX, maxX, minZ, maxZ)
  const unfilled = fill ? await groundGrid((x, z) => height(...toLngLat(place, x, z)), minX, maxX, minZ, maxZ) : drawn
  const highest = Math.max(drawn.top, unfilled.top) - lowest

  const faces: { v: number[][]; n: number[]; area: number; class: Class; material: string }[] = []
  const soup: number[] = []
  let total = 0
  for (const { position: p, index, material } of prims) {
    // Lamps are night lights, not surfaces.
    if (material.name.startsWith('lamp')) continue
    for (let t = 0; t < index.length; t += 3) {
      const v = [index[t], index[t + 1], index[t + 2]].map(k => [p[k * 3], p[k * 3 + 1], p[k * 3 + 2]])
      const [a, b, c] = v
      const e1 = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], e2 = [c[0] - a[0], c[1] - a[1], c[2] - a[2]]
      const n = [e1[1] * e2[2] - e1[2] * e2[1], e1[2] * e2[0] - e1[0] * e2[2], e1[0] * e2[1] - e1[1] * e2[0]]
      const len = Math.hypot(n[0], n[1], n[2])
      if (len < 2e-4) continue
      for (const q of v) soup.push(q[0], q[1], q[2])
      const up = n[1] / len
      const name = material.name
      const cls: Class = FIELD.test(name) && up > 0.5 ? 'field' : SEATS.test(name) ? 'seats'
        : DOORS.test(name) && Math.abs(up) < 0.5 ? 'doors' : WINDOWS.test(name) && Math.abs(up) < 0.5 ? 'windows'
          : up > 0.5 ? 'tops' : 'walls'
      faces.push({ v, n: n.map(x => x / len), area: len / 2, class: cls, material: name })
      total += len / 2
    }
  }

  const spacing = Math.max(1, Math.sqrt(total / MAX_SAMPLES))
  const classes = Object.fromEntries(CLASSES.map(c => [c, { area: 0, buried: 0, bare: 0, max: 0 } as Tally])) as Record<Class, Tally>
  const under: Sample[] = []
  for (const f of faces) {
    classes[f.class].area += f.area
    if (Math.min(f.v[0][1], f.v[1][1], f.v[2][1]) + shift > highest - DEEP) continue
    const k = Math.max(1, Math.ceil(Math.sqrt(f.area) / spacing))
    const share = f.area / ((k * (k + 1)) / 2)
    for (let a = 0; a < k; a++) for (let b = 0; a + b < k; b++) {
      const wa = (a + 1 / 3) / k, wb = (b + 1 / 3) / k, wc = 1 - wa - wb
      const [x, y, z] = [0, 1, 2].map(i => wa * f.v[1][i] + wb * f.v[2][i] + wc * f.v[0][i])
      if (f.class === 'tops' && y < FLOOR) continue
      const depth = drawn.at(x, z) - lowest - (y + shift), bare = unfilled.at(x, z) - lowest - (y + shift)
      if (depth > DEEP || bare > DEEP) under.push({ x, y, z, n: f.n, area: share, class: f.class, material: f.material, depth, bare })
    }
  }

  // Of what is under ground, keep what would be seen without it; large sets are thinned and weighted.
  const hit = under.length ? bvh(Float32Array.from(soup)) : null
  const every = Math.max(1, under.length / MAX_RAYS_FOR)
  const materials: Record<string, number> = {}
  for (let at = 0; at < under.length; at += every) {
    const s = under[Math.floor(at)]
    const o = [s.x + s.n[0] * 0.04, s.y + s.n[1] * 0.04, s.z + s.n[2] * 0.04]
    if (!VIEWS.some(d => d[0] * s.n[0] + d[1] * s.n[1] + d[2] * s.n[2] > 0.1 && !hit!(o, d))) continue
    const tally = classes[s.class], area = s.area * every
    if (s.bare > DEEP) tally.bare += area
    if (s.depth <= DEEP) continue
    tally.buried += area
    if (s.class !== 'walls') materials[s.material] = (materials[s.material] ?? 0) + area
    if (s.depth > tally.max) {
      tally.max = s.depth
      tally.worst = { x: s.x, north: -s.z, y: s.y, depth: s.depth, material: s.material }
    }
  }
  return { classes, materials, follows: own.follows }
}

async function run(ids: string[]): Promise<Result[]> {
  const catalog = readCatalog(ROOT)
  const out: Result[] = []
  for (const id of ids) {
    const l: any = catalog.landmarks.find(x => x.id === id)
    const model: any = catalog.models.find(m => m.id === l?.model)
    if (!model) { console.error(`${id}: not in the catalog`); continue }
    const detail = model.detail && existsSync(join(ROOT, model.detail))
    const base = { id, name: l.name, kind: kindOf(model, id), elevation: l.elevation ?? 0, opening: Boolean(model.opening) }
    try {
      const prims = readGlb(new Uint8Array(readFileSync(join(ROOT, detail ? model.detail : model.file))))
      const place = { lng: l.lng, lat: l.lat, bearing: l.bearing ?? 0, elevation: l.elevation ?? 0 }
      if (l.scale && l.scale !== 1) for (const p of prims) p.position = p.position.map(v => v * l.scale)
      out.push({ ...base, ...(await measure(prims, place)) })
    } catch (error) {
      out.push({ ...base, follows: false, classes: {} as any, materials: {}, error: String(error) })
    }
    console.error(`${out.length}/${ids.length} ${id}`)
  }
  return out
}

function kindOf(model: any, id: string): string {
  const words = `${id} ${model.type ?? ''} ${(model.tags ?? []).join(' ')}`.toLowerCase()
  if (/coaster/.test(words)) return 'coaster'
  if (model.type === 'stadium' || /stadium|arena|ballpark|speedway|amphitheat/.test(words)) return 'stadium'
  if (model.type === 'bridge' || /(^|[- ])(bridge|viaduct)$/.test(id)) return 'bridge'
  if (/\bride\b|amusement|theme.?park/.test(words)) return 'ride'
  return 'other'
}

// ---- report ----
/** Whether the measuring run found a z15 tile here (terrain.ts caches only the tiles that exist). */
function hasFineTile(lng: number, lat: number): boolean {
  const s = Math.sin((lat * Math.PI) / 180), n = 2 ** 15
  const x = Math.floor(((lng + 180) / 360) * n), y = Math.floor((0.5 - Math.log((1 + s) / (1 - s)) / (4 * Math.PI)) * n)
  return existsSync(join(homedir(), '.cache/landmarks/mapterhorn', `15-${x}-${y}.webp`))
}
const PARTS: Class[] = ['field', 'seats', 'tops', 'doors', 'windows']

/** high: a part is plainly missing. medium: a visible patch or a few doors. low: small or shallow. */
export function grade(r: Result): { level: 'high' | 'medium' | 'low' | 'none'; why: string[]; score: number } {
  const why: string[] = []
  let level = 0, score = 0
  const c = r.classes
  const thin = r.kind === 'coaster' || r.kind === 'ride'
  const say = (at: number, text: string) => { level = Math.max(level, at); why.push(text) }
  const share = (t: Tally) => t.buried / Math.max(t.area, 1e-9)
  const tell = (label: string, t: Tally) => `${label} ${Math.round(t.buried)} m² (${Math.min(100, Math.round(share(t) * 100))}%), ${t.max.toFixed(1)} m deep`
  const grade1 = (label: string, t: Tally, big: number, part: number, small: number) => {
    if (t.buried < small || t.max < DEEP) return
    score += t.buried * Math.min(t.max, 10)
    const at = (t.buried >= big || share(t) >= part) && t.max >= 1 ? 3 : t.buried >= big / 4 || share(t) >= part / 3 ? 2 : 1
    say(at, tell(label, t))
  }
  grade1('field', c.field, 200, 0.25, 10)
  grade1('seats', c.seats, 100, 0.15, 5)
  grade1(thin ? 'track/tops' : r.kind === 'bridge' ? 'deck/tops' : r.kind === 'stadium' ? 'ranks/tops' : 'roofs/steps/decks',
    c.tops, thin ? 25 : r.kind === 'other' ? 300 : 150, thin ? 0.08 : 0.2, thin ? 3 : 10)
  grade1('doors', c.doors, 30, 0.3, 2)
  grade1('windows', c.windows, 200, 0.2, 10)
  return { level: (['none', 'low', 'medium', 'high'] as const)[level], why, score }
}

function report(results: Result[], dir: string) {
  mkdirSync(dir, { recursive: true })
  // Kind and terrain source come from the catalog, so --report picks up a change without measuring again.
  const catalog = readCatalog(ROOT)
  const coarse = new Set<string>()
  for (const r of results) {
    const l: any = catalog.landmarks.find(x => x.id === r.id)
    const model = catalog.models.find(m => m.id === l?.model)
    if (model) r.kind = kindOf(model, r.id)
    r.coarse = Boolean(l) && !hasFineTile(l.lng, l.lat)
    if (r.coarse) coarse.add(r.id)
  }
  const rows = results.filter(r => !r.error).map(r => ({ r, ...grade(r) })).sort((a, b) => b.score - a.score)
  const link = (r: Result) => `\`${r.id}\``
  const note = (r: Result) => [coarse.has(r.id) ? 'coarse terrain' : '', r.follows ? 'follows DEM' : '', r.elevation ? `elevation ${r.elevation}` : '', r.opening ? 'has opening' : ''].filter(Boolean).join(', ')
  const spot = (r: Result) => {
    const w = PARTS.map(c => r.classes[c].worst).filter(Boolean).sort((a, b) => b!.depth - a!.depth)[0]
    return w ? `x ${w.x.toFixed(0)} N ${w.north.toFixed(0)} y ${w.y.toFixed(1)} (${w.material})` : ''
  }
  const table = (list: typeof rows) => ['| model | what is under ground | worst spot | note |', '|---|---|---|---|',
    ...list.map(({ r, why }) => `| ${link(r)} | ${why.join('; ')} | ${spot(r)} | ${note(r)} |`)].join('\n')
  const count = (level: string) => rows.filter(x => x.level === level).length
  const md = [`# Parts under the terrain`, '',
    `${results.length} placements checked: ${count('high')} high, ${count('medium')} medium, ${count('low')} low, ${count('none')} clean, ${results.length - rows.length} failed.`,
    `Made by \`bun tools/below-ground.ts\`. Sizes are visible surface more than ${DEEP} m under the map's ground. Each table is ordered worst first.`,
    '', 'Notes column: **coarse terrain** means Mapterhorn has no z15 tile there (a coarse, often surface, model that counts buildings as ground); **elevation** is the placement\'s own offset (negative sinks the model on purpose); **follows DEM** means the model carries its own ground; **has opening** means the parts may be meant to show only where a map opens its ground.',
    '', '| kind | high | medium | low |', '|---|---|---|---|',
    ...['stadium', 'bridge', 'coaster', 'ride', 'other'].map(k => `| ${k} | ${['high', 'medium', 'low'].map(v => rows.filter(x => x.r.kind === k && x.level === v).length).join(' | ')} |`)]
  for (const level of ['high', 'medium', 'low'] as const) {
    md.push('', `## ${level[0].toUpperCase() + level.slice(1)} (${count(level)})`)
    for (const kind of ['stadium', 'bridge', 'coaster', 'ride', 'other']) {
      const list = rows.filter(x => x.level === level && x.r.kind === kind)
      if (list.length) md.push('', `### ${kind} (${list.length})`, '', table(list))
    }
  }
  const failed = results.filter(r => r.error)
  if (failed.length) md.push('', '## Failed', '', ...failed.map(r => `- ${r.id}: ${r.error}`))
  writeFileSync(join(dir, 'report.md'), md.join('\n') + '\n')
  writeFileSync(join(dir, 'report.json'), JSON.stringify(results))
  const csv = ['id,kind,level,elevation,follows,coarse_terrain,' + CLASSES.flatMap(c => [`${c}_m2`, `${c}_share`, `${c}_depth`, `${c}_bare_m2`]).join(',')]
  for (const { r, level } of rows) csv.push([r.id, r.kind, level, r.elevation, r.follows, coarse.has(r.id),
    ...CLASSES.flatMap(c => { const t = r.classes[c]; return [t.buried.toFixed(1), (t.buried / Math.max(t.area, 1e-9)).toFixed(3), t.max.toFixed(2), t.bare.toFixed(1)] })].join(','))
  writeFileSync(join(dir, 'report.csv'), csv.join('\n') + '\n')
  console.log(`${md[2]}\n${md.slice(7, 14).join('\n')}\n${join(dir, 'report.md')}`)
}

if (import.meta.main) {
  const args = process.argv.slice(2)
  const option = (name: string) => {
    const at = args.indexOf(name)
    return at < 0 ? undefined : args.splice(at, 2)[1]
  }
  const jobs = Number(option('--jobs') ?? 8)
  const dir = option('--out') ?? join(ROOT, 'preview/below-ground')
  const shard = option('--shard')
  if (shard) {
    writeFileSync(shard, JSON.stringify(await run(args)))
  } else if (args[0] === '--report') {
    report(JSON.parse(readFileSync(join(dir, 'report.json'), 'utf8')), dir)
  } else {
    const catalog = readCatalog(ROOT)
    // Neighbours together, so a process reads each terrain tile once.
    const ids = args.length ? args
      : [...catalog.landmarks].sort((a: any, b: any) => Math.floor(a.lng * 4) - Math.floor(b.lng * 4) || a.lat - b.lat).map(l => l.id)
    mkdirSync(dir, { recursive: true })
    // Many small batches: a process keeps every tile it has read.
    const size = Math.max(1, Math.min(60, Math.ceil(ids.length / jobs)))
    const batches = Array.from({ length: Math.ceil(ids.length / size) }, (_, i) => ids.slice(i * size, (i + 1) * size))
    const results: Result[] = []
    let next = 0
    await Promise.all(Array.from({ length: jobs }, async () => {
      while (next < batches.length) {
        const i = next++, file = join(dir, `shard-${i}.json`)
        const child = Bun.spawn(['bun', import.meta.path, ...batches[i], '--shard', file], { stdout: 'ignore', stderr: 'ignore' })
        if ((await child.exited) === 0) {
          results.push(...JSON.parse(readFileSync(file, 'utf8')))
          await Bun.file(file).delete()
        } else results.push(...batches[i].map(id => ({ id, name: id, kind: 'other', elevation: 0, follows: false, opening: false, classes: {} as any, materials: {}, error: 'process died' })))
        console.log(`${results.length}/${ids.length}`)
      }
    }))
    report(results, dir)
  }
}
