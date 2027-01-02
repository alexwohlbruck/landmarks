import { describe, expect, test } from 'bun:test'
import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import { validateCatalog, type Catalog } from '../src/catalog'
import { readCatalog, storageProblems } from '../src/catalog-files'
import { glbBounds } from '../src/glb'
import { checkCatalog } from '../src/release'
import { catalogInScope } from '../src/scope'
import { box, material, writeGlb } from './helpers'
import { axisAngle } from '../generators/mesh'

const ROOT = join(import.meta.dir, '..')
const model = (id: string) => new Uint8Array(readFileSync(join(ROOT, 'models', `${id}.glb`)))

describe('the catalog', () => {
  test('is valid, and every model it lists exists and stands on its origin', () => {
    const catalog = readCatalog(ROOT)
    expect(validateCatalog(catalog)).toEqual([])
    // Reads and measures the GLBs of changed landmarks locally, every GLB on
    // CI or with LANDMARKS_ALL=1 (src/scope.ts): about 5 s for 1,200 models.
    expect(checkCatalog(ROOT, catalogInScope(ROOT, catalog))).toEqual([])
  }, 30_000)

  test('is stored one formatted file per entry, named by id, so pull requests merge', () => {
    expect(storageProblems(ROOT)).toEqual([])
  })
})

describe('validateCatalog', () => {
  const ok: Catalog = {
    models: [{ id: 'tower', file: 'models/tower.glb', license: 'CC0-1.0', author: 'me' }],
    landmarks: [{ id: 'the-tower', name: 'Tower', model: 'tower', lng: 2.29, lat: 48.86, replaces: ['way/1'] }],
  }

  test('passes a well-formed catalog', () => {
    expect(validateCatalog(ok)).toEqual([])
  })

  test('reports every problem at once', () => {
    const problems = validateCatalog({
      models: [{ id: 'Tower', file: '../tower.obj', license: '', author: 'me' }],
      landmarks: [{ id: 'a', name: 'A', model: 'missing', lng: 200, lat: 0, scale: 0, replaces: ['5013364'] }],
    })
    expect(problems.length).toBeGreaterThanOrEqual(8)
  })

  test('refuses a CC-BY model with no credit to show', () => {
    expect(validateCatalog({ ...ok, models: [{ ...ok.models[0], license: 'CC-BY-3.0' }] })).toEqual([
      'model "tower": a CC-BY-3.0 model needs an attribution',
    ])
  })

  test('requires OSM refs with their type, since a bare number is ambiguous', () => {
    expect(validateCatalog({ ...ok, landmarks: [{ ...ok.landmarks[0], replaces: ['5013364'] }] })[0]).toContain('not an OSM ref')
  })

  test('takes fillHoles as true or not at all, and not on a raised landmark', () => {
    const at = (extra: object) => validateCatalog({ ...ok, landmarks: [{ ...ok.landmarks[0], ...extra }] })
    expect(at({ fillHoles: true })).toEqual([])
    expect(at({ fillHoles: false })).toEqual(['landmark "the-tower": fillHoles is true or left out'])
    expect(at({ fillHoles: true, elevation: 5 })).toEqual(['landmark "the-tower": fillHoles does nothing under a raised landmark'])
  })

  test('takes an elevation within ±200 m either way, and nothing past it', () => {
    const at = (elevation: number) => validateCatalog({ ...ok, landmarks: [{ ...ok.landmarks[0], elevation }] })
    expect(at(10)).toEqual([])
    expect(at(-7)).toEqual([])
    expect(at(200)).toEqual([])
    expect(at(-200.5)).toEqual(['landmark "the-tower": elevation must be a number of metres within ±200'])
    expect(at(NaN)).toHaveLength(1)
  })

  test('takes a detail GLB, and a detail zoom only beside one', () => {
    const tower = ok.models[0]
    const at = (m: object) => validateCatalog({ ...ok, models: [{ ...tower, ...m }] })
    expect(at({ detail: 'models/tower.detail.glb', detailZoom: 16 })).toEqual([])
    expect(at({ detail: 'models/tower.obj' })).toEqual(['model "tower": detail must be a .glb'])
    expect(at({ detailZoom: 16 })).toEqual(['model "tower": detailZoom must be 0-24, on a model with a detail file'])
  })

  test('takes an opening of sound rings, with or without a model for what is below', () => {
    const at = (opening: object) => validateCatalog({ ...ok, models: [{ ...ok.models[0], opening: opening as never }] })
    const square = [[-5, -5], [5, -5], [5, 5], [-5, 5]]
    expect(at({ outline: [square, [[-1, -1], [1, -1], [0, 1]]] })).toEqual([])
    expect(at({ outline: [square], below: 'models/tower.below.glb' })).toEqual([])
    expect(at({ outline: [square], below: '../tower.glb' })).toEqual(['model "tower": opening.below must be a .glb inside the repo'])
    for (const outline of [undefined, [], [square.slice(0, 2)], [[[0, 0], [1, 1], [2, 2]]], [[[0, 0], [9000, 0], [0, 1]]], [[[0, 0], [NaN, 0], [0, 1]]]])
      expect(at({ outline })).toHaveLength(1)
  })

  test('flags a model nothing places', () => {
    const problems = validateCatalog({ ...ok, models: [...ok.models, { ...ok.models[0], id: 'spare' }] })
    expect(problems).toEqual(['model "spare": not placed anywhere'])
  })
})

describe('glbBounds', () => {
  test('reads the Eiffel Tower as 330 m tall on a 125 m base', () => {
    const { height, radius } = glbBounds(model('eiffel-tower'))
    expect(height).toBeCloseTo(330, 0)
    expect(radius).toBeCloseTo(62.5 * Math.SQRT2, 0)
  })

  test('carries a child node’s box through its translation', () => {
    const glb = writeGlb('test', [{ part: box([-1, -1, 0], [1, 1, 2]), material }], {}, {
      nodes: [{ name: 'lamp', translation: [10, 0, 20], parts: [{ part: box([-1, -1, -1], [1, 1, 1]), material }] }],
    })
    const { height, radius } = glbBounds(glb)
    expect(height).toBeCloseTo(21, 5)
    expect(radius).toBeCloseTo(Math.hypot(11, 1), 5)
  })

  test('bounds an animated node by a sphere about its pivot', () => {
    const glb = writeGlb('test', [{ part: box([-1, -1, 0], [1, 1, 2]), material }], {}, {
      nodes: [{ name: 'arm', translation: [0, 0, 20], parts: [{ part: box([0, -0.5, -0.5], [10, 0.5, 0.5]), material }] }],
      animation: {
        name: 'turn',
        times: [0, 1, 2, 3, 4],
        channels: [{ node: 0, path: 'rotation', values: [0, 1, 2, 3, 4].map((i) => axisAngle([0, 1, 0], (i / 4) * Math.PI * 2)) }],
      },
    })
    const tip = Math.hypot(10, 0.5, 0.5)
    const { height, radius } = glbBounds(glb)
    expect(height).toBeCloseTo(20 + tip, 5)
    expect(radius).toBeCloseTo(tip, 5)
  })

  test('keeps the moving Skytower cabin within the tower’s reach', () => {
    const { height, radius } = glbBounds(model('carowinds-skytower'))
    expect(height).toBeCloseTo(101.3, 0) // the flagpole's top, above the pit's floor
    expect(radius).toBeLessThan(10)
  })

  test('keeps the turning Wonder Wheel at its full height', () => {
    const { height, radius } = glbBounds(model('wonder-wheel.detail'))
    expect(height).toBeGreaterThanOrEqual(41.8)
    expect(height).toBeLessThan(46)
    // Its street sign stands 37 m west of the axle.
    expect(radius).toBeGreaterThanOrEqual(37)
    expect(radius).toBeLessThan(42)
  })
})
