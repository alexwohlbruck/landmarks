/** Generic models: in the catalog and on their own page, in no release and on no map. */
import { describe, expect, test } from 'bun:test'
import { join } from 'node:path'
import { readFileSync } from 'node:fs'
import { validateCatalog, genericModels, type Artwork, type Catalog, type CatalogModel } from '../src/catalog'
import { readCatalog } from '../src/catalog-files'
import { genericPage } from '../src/generic-page'
import { buildRelease } from '../src/release'
import { scopeCatalog } from '../src/scope'
import { artworkFrom } from '../tools/flag-artwork'
import { box, material, writeGlb } from './helpers'

const ROOT = join(import.meta.dir, '..')
const bytes = writeGlb('test', [{ part: box([-1, -1, 0], [1, 1, 2]), material }])
const credits = [{ name: 'Ada Lovelace', kind: 'person' as const }]
const art: Artwork = { title: 'Flag <of> "Somewhere"', author: 'A & B', license: 'CC BY-SA 4.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0', url: 'https://commons.wikimedia.org/wiki/File:Flag.svg', changes: 'Scaled down' }
const tower: CatalogModel = { id: 'tower', file: 'models/tower.glb', credits }
const pole: CatalogModel = { id: 'pole', file: 'models/pole.glb', credits, generic: true, name: 'Pole', artwork: [art] }
const catalog = (...models: CatalogModel[]): Catalog => ({ models: [tower, ...models], landmarks: [{ id: 'tower', name: 'Tower', model: 'tower', lng: 0, lat: 0 }] })
const text = (files: Map<string, Uint8Array>, path: string) => new TextDecoder().decode(files.get(path))

describe('a generic model', () => {
  test('needs no place and may have none', () => {
    expect(validateCatalog(catalog(pole))).toEqual([])
    const placed = catalog(pole)
    placed.landmarks.push({ id: 'a-pole', name: 'A pole', model: 'pole', lng: 1, lat: 1 })
    expect(validateCatalog(placed).join()).toContain('is a generic model, which has no place')
    expect(() => buildRelease('', placed, () => bytes)).toThrow('has no place')
    expect(validateCatalog(catalog({ ...pole, generic: undefined, name: undefined })).join()).toContain('not placed anywhere')
    expect(validateCatalog(catalog({ ...pole, name: undefined })).join()).toContain('needs a name')
  })

  test('changes nothing a client of the release reads', () => {
    const without = buildRelease('', catalog(), () => bytes)
    const with_ = buildRelease('', catalog(pole), () => bytes)
    expect(with_.release).toBe(without.release)
    expect([...with_.files].map(([path, file]) => [path, Bun.hash(file)])).toEqual([...without.files].map(([path, file]) => [path, Bun.hash(file)]))
    expect(with_.assets.map(a => a.model)).toEqual(['tower'])
  })

  test('is checked with every change, however few landmarks that touches', () => {
    expect(scopeCatalog(catalog(pole), new Set()).models.map(m => m.id)).toEqual(['pole'])
  })
})

describe('artwork', () => {
  test('needs its author, licence and links', () => {
    for (const bad of [{ ...art, author: ' ' }, { ...art, license: '' }, { ...art, licenseUrl: 'none' }, { ...art, url: 'javascript:alert(1)' }])
      expect(validateCatalog(catalog({ ...pole, artwork: [bad] })).join()).toContain('needs a title, author, license, licenseUrl and url')
  })

  test('of a placed model is published with it', () => {
    const release = buildRelease('', { ...catalog(), models: [{ ...tower, artwork: [art] }] }, () => bytes)
    expect(release.assets[0].artwork).toEqual([art])
  })

  test('comes from an index of flags, only where a credit is asked for', () => {
    const { title, author, license, licenseUrl, url, changes } = art
    const asked = { licence: license, title, author, licenceUrl: licenseUrl, page: url, changes }
    expect(artworkFrom({ US: { licence: 'Public domain' }, XX: asked })).toEqual([art])
    expect(() => artworkFrom({ XX: { ...asked, author: undefined } })).toThrow('XX is not whole')
  })
})

describe('the page of generic models', () => {
  test('shows makers and artwork as text, with the licence of each', () => {
    const files = genericPage(catalog(pole), '<main><!-- models --></main>', () => bytes)
    const page = text(files, 'generic.html')
    expect(page).toContain('Ada Lovelace')
    expect(page).toContain('<a href="https://commons.wikimedia.org/wiki/File:Flag.svg">Flag &#60;of&#62; &#34;Somewhere&#34;</a> by A &#38; B, <a href="https://creativecommons.org/licenses/by-sa/4.0">CC BY-SA 4.0</a>. Scaled down')
    expect(page).toContain('The model: CC0-1.0')
    expect(page).not.toContain('Tower')
    expect([...files.keys()].every(path => path === 'generic.html' || path.startsWith('generic/pole-'))).toBe(true)
  })

  test('credits every flag of the shipped flagpole', () => {
    const shipped = readCatalog(ROOT)
    const flagpole = genericModels(shipped).find(m => m.id === 'flagpole')!
    const page = text(genericPage({ ...shipped, models: [flagpole] }, readFileSync(join(ROOT, 'web/generic.html'), 'utf8'), () => bytes), 'generic.html')
    expect(flagpole.license).toBe('CC0-1.0')
    expect(flagpole.artwork!.length).toBeGreaterThan(20)
    for (const { author, url, licenseUrl, license, changes } of flagpole.artwork!) {
      expect(page).toContain(author.replace(/'/g, '&#39;'))
      expect(page).toContain(url.replace(/'/g, '&#39;'))
      expect(page).toContain(licenseUrl)
      expect(license).toMatch(/^CC BY(-SA)? \d\.\d$/)
      expect(changes).toBeTruthy()
    }
    expect(shipped.landmarks.some(l => l.model === 'flagpole')).toBe(false)
  })
})
