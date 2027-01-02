/** Materialize Git revisions into the static site. No GitHub API or visitor-side
 * Git access, and no dependency on a previous deployment surviving.
 *
 * There are thousands of commits and thousands of landmarks, so the work must
 * follow what changed, never commits times landmarks: one `git diff-tree` lists
 * what differs from each commit to the next, and only the landmarks that depend
 * on a changed path are looked at again. */
import { execFileSync } from 'node:child_process'
import { buildRelease, type Asset, type Release } from './release'
import { basename } from 'node:path'
import type { Catalog, CatalogLandmark, CatalogModel, Place } from './catalog'
import { CATALOG_DIR, readBlobs } from './catalog-files'
import { readRoadways } from './roadways'

export type HistoryEntry = { commit: string; date: string; message: string; asset: Asset }
export type AssetHistory = { complete: boolean; unavailable: number; versions: HistoryEntry[] }
export type HistorySummary = { complete: boolean; commits: number; versions: number; unavailable: number }

type Commit = { commit: string; tree: string; date: string; message: string }
type Change = { path: string; oid?: string }
/** A landmark as one commit had it, with the files it names. */
type Snapshot = { commit: Commit; landmark: CatalogLandmark; model: CatalogModel; places?: Place[]; files: Map<string, string> }

const EMPTY_TREE = '4b825dc642cb6eb9a060e54bf8d69288fbee4904'
const LEGACY = 'catalog.json'
/** Snapshots whose files are read from Git together. */
const BATCH = 100
const entryPath = (kind: 'places' | 'models' | 'landmarks', id: string) => `${CATALOG_DIR}/${kind}/${id}.json`
const isEntry = (path: string) => /^catalog\/(places|models|landmarks)\/[^/]+\.json$/.test(path)

/** What differs from each commit's files to those of the one listed before it, whether or not that is its parent. */
function changes(root: string, commits: Commit[]): Change[][] {
  const pairs = commits.map(({ tree }, i) => [i ? commits[i - 1].tree : EMPTY_TREE, tree] as const)
  const input = pairs.filter(([a, b]) => a !== b).map(pair => pair.join(' ')).join('\n') + '\n'
  const fields = execFileSync('git', ['-C', root, 'diff-tree', '--stdin', '-r', '-z', '--no-renames'], { input, maxBuffer: 1024 * 1024 * 1024, stdio: ['pipe', 'pipe', 'pipe'] }).toString()
  // Each pair is answered by its own line, then a "modes oids status" and a path per change.
  const found = new Map<string, Change[]>()
  let list: Change[] = []
  const tokens = fields.split('\0')
  for (let i = 0; i < tokens.length; i++) {
    let token = tokens[i]
    const line = token.indexOf('\n')
    if (line >= 0) { found.set(token.slice(0, line), list = []); token = token.slice(line + 1) }
    if (!token.startsWith(':')) continue
    const [, , , oid, status] = token.split(' ')
    list.push({ path: tokens[++i], ...(status === 'D' ? {} : { oid }) })
  }
  return pairs.map(pair => found.get(pair.join(' ')) ?? [])
}

/** The entries of an old catalog.json, by the path they would have now. */
function legacyEntries(root: string, oid?: string) {
  const entries = new Map<string, string>()
  if (!oid) return entries
  // Whole old catalogs are megabytes each and rarely repeat: read one at a time.
  const once = new Map<string, string>()
  readBlobs(root, [oid], once)
  const catalog = JSON.parse(once.get(oid)!) as Catalog
  for (const kind of ['places', 'models', 'landmarks'] as const)
    for (const entry of catalog[kind] ?? []) if (!entries.has(entryPath(kind, entry.id))) entries.set(entryPath(kind, entry.id), JSON.stringify(entry))
  return entries
}

/** Every state each of these landmarks has had, in commit order. */
function snapshots(root: string, commits: Commit[], wanted: ReadonlySet<string>): Snapshot[] {
  const diffs = changes(root, commits)
  const texts = new Map<string, string>()
  readBlobs(root, diffs.flat().filter(c => c.oid && isEntry(c.path)).map(c => c.oid!), texts)

  const tree = new Map<string, string>()
  /** Entries as text, by the path that goes with their id: those in files of their own, and those in the old single file. */
  const filed = new Map<string, string>()
  let legacy = new Map<string, string>()
  let legacyOid: string | undefined
  /** The ones that count: a commit may have both, and then the single file is a leftover. */
  let entries = legacy
  /** What the path of each entry's file is by its id. A few old files were named otherwise. */
  const names = new Map<string, string>()
  const catalogFiles = new Set<string>()
  /** Which landmarks to look at again when a path changes, be it there yet or not. */
  const dependents = new Map<string, Set<string>>()
  const seen = new Map<string, Set<string>>()
  const found: Snapshot[] = []

  commits.forEach((commit, i) => {
    const touched = new Set<string>()
    for (const { path, oid } of diffs[i]) {
      if (oid) tree.set(path, oid); else tree.delete(path)
      touched.add(path)
    }
    for (const { path } of diffs[i]) if (names.has(path)) {
      filed.delete(names.get(path)!)
      touched.add(names.get(path)!)
      names.delete(path)
    }
    for (const { path, oid } of diffs[i]) {
      if (!path.startsWith(`${CATALOG_DIR}/`)) continue
      if (oid) catalogFiles.add(path); else catalogFiles.delete(path)
      if (!oid || !isEntry(path)) continue
      const entry = JSON.parse(texts.get(oid)!) as { id: string }
      const named = entryPath(path.split('/')[1] as 'places', entry.id)
      filed.set(named, JSON.stringify(entry))
      touched.add(named)
      names.set(path, named)
    }
    const before = entries
    if (catalogFiles.size) entries = filed
    else {
      const oid = tree.get(LEGACY)
      if (oid !== legacyOid) legacy = legacyEntries(root, oid)
      legacyOid = oid
      entries = legacy
    }
    if (entries !== before) for (const path of new Set([...before.keys(), ...entries.keys()])) if (before.get(path) !== entries.get(path)) touched.add(path)
    const again = new Set<string>()
    for (const path of touched) {
      for (const id of dependents.get(path) ?? []) again.add(id)
      const id = path.startsWith(`${CATALOG_DIR}/landmarks/`) ? basename(path, '.json') : undefined
      if (id && wanted.has(id)) again.add(id)
    }
    const hasPlaces = again.size > 0 && [...entries.keys()].some(path => path.startsWith(`${CATALOG_DIR}/places/`))
    for (const id of again) {
      const look = <T>(path: string): T | undefined => {
        let ids = dependents.get(path)
        if (!ids) dependents.set(path, ids = new Set())
        ids.add(id)
        const text = entries.get(path)
        return text === undefined ? undefined : JSON.parse(text) as T
      }
      const landmark = look<CatalogLandmark>(entryPath('landmarks', id))
      const authored = landmark && look<CatalogModel>(entryPath('models', landmark.model))
      if (!authored) continue
      const model = { ...authored }
      // Imported models once used source for a credit page, not a repo file.
      if (model.source && /^https?:\/\//.test(model.source)) {
        model.sourcePage = model.source
        delete model.source
      }
      // Early catalogs retained Barrelman paths after moving generators here.
      // Resolve that recorded layout mismatch using files in this exact tree.
      if (model.source && !tree.has(model.source) && model.source.startsWith('scripts/landmarks/')) {
        look(model.source)
        const relocated = `generators/${basename(model.source)}`
        look(relocated)
        if (tree.has(relocated)) model.source = relocated
      }
      const files = new Map<string, string>()
      for (const path of [model.file, model.detail, model.opening?.below, model.source]) if (path) {
        look(path)
        if (tree.has(path)) files.set(path, tree.get(path)!)
      }
      // A landmark's record holds its own place and those that one lies in, no others.
      const places: Place[] = []
      for (let at = landmark!.place; at && !places.some(p => p.id === at);) {
        const place = look<Place>(entryPath('places', at))
        if (!place) break
        places.push(place)
        at = place.parent
      }
      const state = JSON.stringify([landmark, model, hasPlaces && places, [...files]])
      const states = seen.get(id) ?? new Set<string>()
      if (states.has(state)) continue
      seen.set(id, states.add(state))
      found.push({ commit, landmark: landmark!, model, ...(hasPlaces ? { places } : {}), files })
    }
  })
  return found
}

export function buildHistory(root: string, current: Release): HistorySummary {
  const git = (...args: string[]) => execFileSync('git', ['-C', root, ...args], { maxBuffer: 32 * 1024 * 1024, stdio: ['ignore', 'pipe', 'pipe'] })
  const write = (path: string, value: unknown) => current.files.set(path, new TextEncoder().encode(JSON.stringify(value)))
  const histories = new Map(current.assets.map(a => [a.id, { complete: false, unavailable: 0, versions: [] } as AssetHistory]))
  let complete = false
  let commits: Commit[] = []
  try {
    complete = git('rev-parse', '--is-shallow-repository').toString().trim() === 'false'
    commits = git('log', '--topo-order', '--reverse', '--format=%H%x00%T%x00%cI%x00%s', '--', LEGACY, CATALOG_DIR, 'models', 'generators').toString().split('\n').filter(Boolean)
      .map(line => { const [commit, tree, date, message] = line.split('\0'); return { commit, tree, date, message: message.trimEnd() } })
  } catch { /* Source archives can still build a current-only collection. */ }
  const revisions = new Map<string, Set<string>>()
  let unavailable = 0
  let versions = 0
  const all = commits.length ? snapshots(root, commits, new Set(histories.keys())) : []
  const roadways = all.length ? readRoadways(root) : undefined
  for (let from = 0; from < all.length; from += BATCH) {
    const batch = all.slice(from, from + BATCH)
    const blobs = new Map<string, Uint8Array>()
    readBlobs(root, batch.flatMap(s => [...s.files.values()]), blobs, bytes => new Uint8Array(bytes))
    for (const { commit: { commit, date, message }, landmark, model, places, files } of batch) {
      const history = histories.get(landmark.id)!
      try {
        const { assets: [asset], files: written } = buildRelease(root, { models: [model], landmarks: [landmark], ...(places ? { places } : {}) }, path => {
          const bytes = blobs.get(files.get(path) ?? '')
          if (!bytes) throw new Error(`Missing historical file: ${path}`)
          return bytes
        }, roadways)
        const seenRevisions = revisions.get(landmark.id) ?? new Set<string>()
        if (seenRevisions.has(asset.revision)) continue
        revisions.set(landmark.id, seenRevisions.add(asset.revision))
        // Only immutable model, source and metadata objects, not release pointers.
        for (const [path, value] of written) if (!path.startsWith('api/')) current.files.set(path, value)
        history.versions.push({ commit, date, message, asset })
        versions++
      } catch {
        history.unavailable++
        unavailable++
      }
    }
  }
  for (const [id, history] of histories) {
    history.complete = complete
    history.versions.reverse()
    write(`api/v1/history/${id}.json`, history)
  }
  const summary = { complete, commits: commits.length, versions, unavailable }
  write('api/v1/history.json', summary)
  return summary
}
