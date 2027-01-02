import { expect, test } from 'bun:test'
import { execFileSync } from 'node:child_process'
import { mkdtempSync, mkdirSync, writeFileSync, rmSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { buildHistory, type AssetHistory } from '../src/history'
import { buildRelease } from '../src/release'
import type { Catalog } from '../src/catalog'
import { box, material, writeGlb } from './helpers'
import { writeCatalog } from '../src/catalog-files'

test('publishes real Git versions with their original geometry, source, placement, and license', () => {
  const root = mkdtempSync(join(tmpdir(), 'landmarks-history-'))
  const git = (...args: string[]) => execFileSync('git', ['-C', root, ...args], { stdio: 'pipe' }).toString().trim()
  try {
    git('init')
    mkdirSync(join(root, 'models'))
    mkdirSync(join(root, 'generators'))
    const c: Catalog = { models: [{ id: 'tower', file: 'models/tower.glb', source: 'generators/tower.ts', license: 'CC-BY-4.0', author: 'Original author', attribution: 'Original credit' }], landmarks: [{ id: 'tower', name: 'Tower', model: 'tower', lng: 2, lat: 48, bearing: 30 }] }
    // The first version uses the old single catalog.json, the second the
    // one-file-per-entry layout: history has to read both.
    const save = (height: number, layout: 'legacy' | 'files') => {
      writeFileSync(join(root, 'models/tower.glb'), writeGlb('tower', [{ part: box([-1, -1, 0], [1, 1, height]), material }]))
      writeFileSync(join(root, 'generators/tower.ts'), `// height ${height}`)
      if (layout === 'legacy') writeFileSync(join(root, 'catalog.json'), JSON.stringify(c))
      else { rmSync(join(root, 'catalog.json'), { force: true }); writeCatalog(root, c) }
    }
    const commit = (message: string) => {
      git('add', '-A')
      git('-c', 'user.name=Test', '-c', 'user.email=test@example.com', 'commit', '-m', message)
      return git('rev-parse', 'HEAD')
    }
    save(10, 'legacy')
    const first = commit('First tower')
    const mainBranch = git('branch', '--show-current')
    const before = buildRelease(root, structuredClone(c)).assets[0]
    git('checkout', '-b', 'model-update')
    c.models[0].license = 'CC0-1.0'
    c.models[0].author = 'New author'
    c.landmarks[0].bearing = 60
    save(20, 'files')
    const second = commit('Update tower')
    git('checkout', mainBranch)
    git('-c', 'user.name=Test', '-c', 'user.email=test@example.com', 'merge', '--no-ff', 'model-update', '-m', 'Merge updated tower')
    const release = buildRelease(root)
    const id = release.release
    const summary = buildHistory(root, release)
    const history: AssetHistory = JSON.parse(new TextDecoder().decode(release.files.get('api/v1/history/tower.json')))
    expect(summary).toMatchObject({ complete: true, versions: 2, unavailable: 0 })
    expect(history.versions.map(v => v.commit)).toEqual([second, first])
    const past = history.versions[1].asset
    expect(past).toEqual(before)
    expect(past.artisticLicense).toBe('CC-BY-4.0')
    expect(past.authors).toEqual(['Original author'])
    expect(release.files.has(past.lods.low.url.slice(1))).toBe(true)
    expect(new TextDecoder().decode(release.files.get(past.source!.url.slice(1)))).toBe('// height 10')
    expect(release.release).toBe(id)
    expect(JSON.parse(new TextDecoder().decode(release.files.get('api/v1/latest.json'))).release).toBe(id)
    expect(release.assets[0].lods.low.sha256).not.toBe(past.lods.low.sha256)
    // Rebuilding from a clean output requires no previous deployment or network.
    const again = buildRelease(root)
    buildHistory(root, again)
    expect(again.files.get('api/v1/history/tower.json')).toEqual(release.files.get('api/v1/history/tower.json'))
  } finally { rmSync(root, { recursive: true, force: true }) }
})

test('looks again at what a commit touches, and at nothing else', () => {
  const root = mkdtempSync(join(tmpdir(), 'landmarks-history-'))
  const git = (...args: string[]) => execFileSync('git', ['-C', root, ...args], { stdio: 'pipe' }).toString().trim()
  try {
    git('init')
    for (const dir of ['models', 'generators']) mkdirSync(join(root, dir))
    const glb = (id: string, height: number) => writeFileSync(join(root, `models/${id}.glb`), writeGlb(id, [{ part: box([-1, -1, 0], [1, 1, height]), material }]))
    const commit = (message: string) => {
      git('add', '-A')
      git('-c', 'user.name=Test', '-c', 'user.email=test@example.com', 'commit', '-m', message)
    }
    const c: Catalog = {
      places: [{ id: 'city', name: 'City', kind: 'city', parent: 'land' }, { id: 'land', name: 'Land', kind: 'country' }],
      models: ['hall', 'tower'].map(id => ({ id, file: `models/${id}.glb`, author: 'me' })),
      landmarks: ['hall', 'tower'].map(id => ({ id, name: id, model: id, lng: 2, lat: 48, place: 'city' })),
    }
    glb('hall', 5); glb('tower', 10); writeCatalog(root, c)
    commit('Hall and tower')
    c.places!.push({ id: 'elsewhere', name: 'Elsewhere', kind: 'city' }); writeCatalog(root, c)
    commit('A place of neither')
    glb('tower', 20)
    commit('Taller tower')
    c.places![1].name = 'Country'; writeCatalog(root, c)
    commit('Rename the country both are in')
    rmSync(join(root, 'models/hall.glb'))
    commit('Lose the hall')
    glb('hall', 6)
    commit('Find it changed')
    glb('tower', 10)
    commit('The first tower, in the renamed country')
    // Once a file could be named otherwise than its entry.
    git('mv', 'catalog/landmarks/tower.json', 'catalog/landmarks/old-name.json')
    commit('Another file name')
    c.landmarks[1].name = 'The tower'; rmSync(join(root, 'catalog/landmarks/old-name.json')); writeCatalog(root, c)
    commit('Another name')

    // A branch from before the catalog was split, merged after: back to one file, and on from there.
    const legacy = (catalog: Catalog) => writeFileSync(join(root, 'catalog.json'), JSON.stringify(catalog))
    legacy(c); rmSync(join(root, 'catalog'), { recursive: true })
    commit('One file again')
    c.landmarks[0].name = 'The hall'; legacy(c)
    commit('Another name for the hall')
    // With both, the single file is a leftover.
    writeCatalog(root, c); legacy({ ...c, landmarks: [] })
    commit('Both')
    rmSync(join(root, 'catalog.json'))
    commit('Only files')

    const release = buildRelease(root)
    buildHistory(root, release)
    const history = (id: string): AssetHistory => JSON.parse(new TextDecoder().decode(release.files.get(`api/v1/history/${id}.json`)))
    expect(history('tower').versions.map(v => v.message)).toEqual(['Another name', 'The first tower, in the renamed country', 'Rename the country both are in', 'Taller tower', 'Hall and tower'])
    expect(history('tower').unavailable).toBe(0)
    expect(history('hall').versions.map(v => v.message)).toEqual(['Another name for the hall', 'Find it changed', 'Rename the country both are in', 'Hall and tower'])
    expect(history('hall').unavailable).toBe(1)
    // The newest version is the one published now.
    for (const { id, revision } of release.assets) expect(history(id).versions[0].asset.revision).toBe(revision)
  } finally { rmSync(root, { recursive: true, force: true }) }
})
