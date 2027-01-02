/**
 * Which files of a pull request need reading before it is merged.
 *
 *   bun run pr-safety <number>              # fetches the PR's objects from origin
 *   bun run pr-safety --head <commit>       # a commit that is already here
 *     [--base <ref>]                        # what to compare with; origin/main
 *
 * Reads the PR out of Git. Nothing of it is checked out, imported or run, so
 * it is safe on a PR from anyone. Run it from main, not from the PR's branch,
 * or the PR brings its own checker. Exits 1 when something needs reading.
 * The rules are in src/pr-safety.ts.
 */
import { execFileSync } from 'node:child_process'
import { appendFileSync } from 'node:fs'
import { parseArgs } from 'node:util'
import { checkFiles, isModelFile, type PrFile } from '../src/pr-safety'

const { values, positionals } = parseArgs({ allowPositionals: true, options: { head: { type: 'string' }, base: { type: 'string', default: 'origin/main' } } })
const root = new URL('..', import.meta.url).pathname
const git = (args: string[], input?: string) => execFileSync('git', ['-C', root, ...args], { input, maxBuffer: 2 ** 31 - 1, stdio: ['pipe', 'pipe', 'inherit'] })
const line = (args: string[]) => git(args).toString().trim()

let head = values.head
if (!head) {
  if (!/^\d+$/.test(positionals[0] ?? '')) { console.error('usage: bun run pr-safety <PR number> | --head <commit>'); process.exit(2) }
  git(['fetch', '--quiet', '--no-tags', 'origin', `+refs/pull/${positionals[0]}/head:refs/pr-safety/${positionals[0]}`])
  head = `refs/pr-safety/${positionals[0]}`
}
head = line(['rev-parse', '--verify', '--end-of-options', `${head}^{commit}`])
const base = line(['merge-base', values.base, head])

// Records are ":oldmode newmode oldid newid status\0path\0".
const raw = git(['diff', '--raw', '-z', '--no-renames', '--no-abbrev', base, head]).toString().split('\0')
const changes: { path: string; mode: string; oid: string; status: string }[] = []
for (let i = 0; i + 1 < raw.length; i += 2) {
  const [, mode, , oid, status] = raw[i].split(' ')
  changes.push({ path: raw[i + 1], mode, oid, status })
}

const present = changes.filter(c => c.status !== 'D')
const files: PrFile[] = []
const blobs = present.filter(c => c.mode !== '160000')
// CI's clone has no file contents; ask for these all at once, as cat-file would fetch them one by one.
const partial = git(['config', '--default', 'false', '--get', 'remote.origin.promisor']).toString().trim() === 'true'
if (partial && blobs.length) git(['-c', 'fetch.negotiationAlgorithm=noop', 'fetch', '--quiet', '--no-tags', '--no-write-fetch-head', '--filter=blob:none', '--stdin', 'origin'], blobs.map(c => c.oid + '\n').join(''))
const packed = blobs.length ? git(['cat-file', '--batch'], blobs.map(c => c.oid + '\n').join('')) : Buffer.alloc(0)
let at = 0
for (const c of blobs) {
  const end = packed.indexOf(10, at), size = Number(packed.subarray(at, end).toString().split(' ')[2])
  if (!Number.isInteger(size)) throw new Error(`cannot read ${c.oid}`)
  files.push({ path: c.path, mode: c.mode, data: new Uint8Array(packed.subarray(end + 1, end + 1 + size)) })
  at = end + 2 + size
}
for (const c of present) if (c.mode === '160000') files.push({ path: c.path, mode: c.mode, data: new Uint8Array() })

const found = checkFiles(files)
for (const c of changes) if (c.status === 'D' && !isModelFile(c.path)) found.set(c.path, [{ what: 'is deleted, and is not a model file' }])

/** Text from the PR as inline code that can't end early, so it can't write the report. */
const code = (s: string) => '`' + s.replace(/[^\x20-\x7e\xa0-\u1fff\u2e80-\ud7ff]/g, '?').replaceAll('`', "'").trim().slice(0, 160) + '`'
const text = new Map(files.map(f => [f.path, f]))
const out: string[] = []
const other = [...found].filter(([p]) => !isModelFile(p)), inside = [...found].filter(([p]) => isModelFile(p))
out.push(found.size ? `## ${found.size} of ${changes.length} files need reading` : `## Only models: nothing in ${changes.length} files needs reading for safety`, '', `Commit ${head}`, '')
if (other.length) out.push('### Not model files', '', 'These can change the site, the build, or what an AI agent is told to do. Read all of each one.', '', ...other.map(([p, f]) => `- ${code(p)} ${f[0].what === 'is not a model file' ? '' : f[0].what}`.trimEnd()), '')
if (inside.length) {
  out.push('### Model files that do something unusual', '')
  for (const [p, findings] of inside) {
    out.push(`- ${code(p)}`)
    const lines = findings.some(f => f.line) ? new TextDecoder().decode(text.get(p)!.data).split('\n') : []
    for (const f of findings.slice(0, 20)) out.push(`  - ${f.line ? `line ${f.line}: ` : ''}${f.what.replace(/[`<>\[\]\r\n]/g, '?')}${f.line ? ` ${code(lines[f.line - 1])}` : ''}`)
    if (findings.length > 20) out.push(`  - and ${findings.length - 20} more`)
  }
  out.push('')
}
const existing = changes.filter(c => c.status !== 'A' && isModelFile(c.path))
if (existing.length) out.push(`### Changes ${existing.length} existing model files`, '', 'Not a safety problem by itself; check it is meant.', '', ...existing.slice(0, 40).map(c => `- ${c.status === 'D' ? 'deletes ' : ''}${code(c.path)}`), ...(existing.length > 40 ? [`- and ${existing.length - 40} more`] : []), '')
const hosts = new Map<string, number>()
for (const f of files) if (/^catalog\/.*\.json$/.test(f.path)) for (const [, h] of new TextDecoder().decode(f.data).matchAll(/"https?:\/\/([^/"?#]+)/g)) hosts.set(h, (hosts.get(h) ?? 0) + 1)
if (hosts.size) out.push('### Sites the catalog entries link to', '', [...hosts].sort((a, b) => b[1] - a[1]).slice(0, 80).map(([h, n]) => `${code(h)} ${n}`).join(', '), '')

const report = out.join('\n')
console.log(report)
if (process.env.GITHUB_STEP_SUMMARY) appendFileSync(process.env.GITHUB_STEP_SUMMARY, report)
process.exit(found.size ? 1 : 0)
