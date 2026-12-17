/**
 * Links that open a branch's models in the website's 3D viewer, as Markdown
 * for a pull request description.
 *
 *   bun run viewer-links [--pr <n>]            every landmark this branch adds or changes
 *   bun run viewer-links [--pr <n>] <id ...>   these landmarks (placement or model ids)
 *
 * Once the branch has a pull request (found with `gh`, or given by --pr), the
 * links name the pull request, so they always open its newest push and never
 * need redoing. Before that they name the current commit, so commit and push
 * the models first. Each link names its landmark, so the viewer places the
 * model from the catalog at that commit.
 */
import { execFileSync } from 'node:child_process'
import { join } from 'node:path'
import { readCatalog } from '../src/catalog-files'
import { landmarksTouchedBy } from '../src/scope'
import { pullLink, viewerLink } from '../src/viewer-link'

const ROOT = join(import.meta.dir, '..')
const git = (...args: string[]) => execFileSync('git', ['-C', ROOT, ...args]).toString().trim()
const fail = (text: string): never => {
  console.error(text)
  process.exit(1)
}
const args = process.argv.slice(2)
const prAt = args.indexOf('--pr')
const prArg = prAt < 0 ? undefined : args.splice(prAt, 2)[1]
if (prArg !== undefined && !/^[1-9]\d*$/.test(prArg)) fail('--pr needs a pull request number')
const ids = args
if (ids.some((id) => id.startsWith('-'))) fail('usage: bun run viewer-links [--pr <n>] [id ...]')
const catalog = readCatalog(ROOT)
const known = new Set(catalog.landmarks.flatMap((l) => [l.id, l.model]))
const unknown = ids.filter((id) => !known.has(id))
if (unknown.length) fail(`not in the catalog: ${unknown.join(', ')}`)

// A changed place changes no model, so it doesn't count.
const touched = ids.length ? new Set(ids) : landmarksTouchedBy(
  git('diff', '--name-only', 'origin/main...HEAD').split('\n').filter((path) => !path.startsWith('catalog/places/')),
  catalog,
)
const picked = catalog.landmarks.filter((l) => touched.has(l.id) || (ids.length && touched.has(l.model)))
if (!picked.length) fail('this branch changes no landmarks; commit them first, or name some')

const models = new Map(catalog.models.map((m) => [m.id, m]))
const files = picked.flatMap((l) => {
  const { file, detail } = models.get(l.model)!
  return [file, ...(detail ? [detail] : []), `catalog/landmarks/${l.id}.json`, 'web/replacement-footprints.json']
})
// A link shows the commit, so work that isn't in it would be missing.
const uncommitted = git('status', '--porcelain', '--', ...new Set(files))
if (uncommitted) fail(`commit these first, the links show the commit:\n${uncommitted}`)

// The branch's pull request, if gh can find one.
const openPull = () => {
  try {
    return Number(execFileSync('gh', ['pr', 'view', '--json', 'number', '--jq', '.number'], { cwd: ROOT, stdio: ['ignore', 'pipe', 'ignore'] }).toString()) || undefined
  } catch {
    return undefined
  }
}
const pr = prArg ? Number(prArg) : openPull()
if (pr) {
  console.log(`**[Open ${picked.length > 1 ? `all ${picked.length} models` : 'the model'} in 3D](${pullLink(pr)})**\n`)
  for (const l of picked) console.log(`- [${l.name}](${pullLink(pr, l.id)})`)
} else {
  const commit = git('rev-parse', 'HEAD')
  for (const l of picked) console.log(`- [${l.name}](${viewerLink(models.get(l.model)!.file, commit, l.id)})`)
}
