/**
 * Stand bridge models on the map's terrain against their surveyed roadways.
 *
 *   bun tools/roadways.ts [<landmark-id> ...] [--write]
 *
 * For every file in catalog/roadways/ (all without ids), finds the height at
 * which the map stands the model's y = 0, as `tools/terrain.ts check` does,
 * and lists what of the model stands in the way of its roadways. `--write`
 * records that height as the file's `zero`, which test/roadways.test.ts needs
 * to check the model without fetching terrain: run it after
 * tools/bridge_roadway.py, and again when the model's ground changes.
 */
import { execFileSync } from 'node:child_process'
import { existsSync, readFileSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { readGlb } from '../generators/mesh'
import { readCatalog } from '../src/catalog-files'
import { bakePlacement } from '../src/glb'
import { readRoadways, ROADWAYS_DIR, solidsOnRoadway } from '../src/roadways'
import { standingHeight } from './terrain'

const ROOT = process.env.ROADWAYS_ROOT ?? join(import.meta.dir, '..')
const args = process.argv.slice(2)
const write = args.includes('--write')
const ids = new Set(args.filter(a => !a.startsWith('--')))

/** A file of the repo, from Git where a sparse checkout leaves it out. */
const read = (file: string) => {
  const path = join(import.meta.dir, '..', file)
  return new Uint8Array(existsSync(path) ? readFileSync(path) : execFileSync('git', ['-C', import.meta.dir, 'show', `HEAD:${file}`], { maxBuffer: 1 << 28 }))
}

const catalog = readCatalog(join(import.meta.dir, '..'))
const models = new Map(catalog.models.map(m => [m.id, m]))
const marks = new Map(catalog.landmarks.map(l => [l.id, l]))
let wrong = 0
for (const [id, file] of readRoadways(ROOT)) {
  if ((ids.size && !ids.has(id)) || !file.roadways.length) continue
  const l = marks.get(id)!, m = models.get(l.model)!
  const placement = { bearing: l.bearing ?? 0, scale: l.scale ?? 1 }
  const zero = Number((await standingHeight(readGlb(read(m.file)), { lng: l.lng, lat: l.lat, bearing: placement.bearing, elevation: l.elevation ?? 0, fillHoles: l.fillHoles })).toFixed(2))
  if (write && file.zero !== zero) {
    const path = join(ROOT, ROADWAYS_DIR, `${id}.json`)
    const text = readFileSync(path, 'utf8').replace(/\n {2}"zero": [-\d.]+,/, '').replace(/(\n {2}"source": .*,)/, `$1\n  "zero": ${zero},`)
    writeFileSync(path, text)
  }
  const solids = [m.file, ...(m.detail ? [m.detail] : [])].map(f => solidsOnRoadway(bakePlacement(read(f), placement), [l.lng, l.lat], zero, file.roadways))
  const most = solids.sort((a, b) => b.length - a.length)[0]
  const total = file.roadways.reduce((n, r) => n + r.line.length - 1, 0)
  wrong += most.length ? 1 : 0
  console.log(`${id}: y = 0 at ${zero} m; ${most.length ? `${most.length} of ${total} stretches blocked` : `${total} stretches clear`}`)
  const by = new Map<string, number[]>()
  for (const s of most) by.set(`${s.kind} ${s.ways[0]} by "${s.material}"`, [...(by.get(`${s.kind} ${s.ways[0]} by "${s.material}"`) ?? []), s.over])
  for (const [what, over] of [...by].sort((a, b) => b[1].length - a[1].length).slice(0, 4))
    console.log(`  ${what}: ${over.length}, from ${Math.min(...over)} to ${Math.max(...over)} m over it`)
}
console.log(`${wrong} models stand in the way of a roadway`)
