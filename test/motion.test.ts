import { expect, test } from 'bun:test'
import { writeGlb } from '../src/glb'
import { climbs, courses, lead, placeAt } from '../src/motion'

/** A GLB whose nodes are moved along lists of [seconds, x, y, z]. */
function moving(nodes: object[], tracks: { node: number; keys: number[][]; path?: string }[]): Uint8Array {
  const floats: number[] = [], accessors: object[] = [], bufferViews: object[] = []
  const add = (rows: number[][], type: string) => {
    bufferViews.push({ buffer: 0, byteOffset: floats.length * 4, byteLength: rows.flat().length * 4 })
    floats.push(...rows.flat())
    return accessors.push({ bufferView: bufferViews.length - 1, componentType: 5126, count: rows.length, type }) - 1
  }
  const samplers = tracks.map(({ keys }) => ({ input: add(keys.map(k => [k[0]]), 'SCALAR'), output: add(keys.map(k => k.slice(1)), keys[0].length === 5 ? 'VEC4' : 'VEC3') }))
  const bin = new Uint8Array(new Float32Array(floats).buffer)
  return writeGlb({ json: {
    asset: { version: '2.0' }, scenes: [{ nodes: [0] }], nodes, accessors, bufferViews, buffers: [{ byteLength: bin.length }],
    animations: [{ samplers, channels: tracks.map(({ node, path = 'translation' }, sampler) => ({ sampler, target: { node, path } })) }],
  }, bin })
}
const LOOP = [[0, 0, 2, 0], [10, 30, 42, 0], [20, 30, 2, 0]]

test('a train\'s course is measured where its parents put it', () => {
  const [course] = courses(moving([{ translation: [0, 5, 0], scale: [2, 2, 2], children: [1] }, { name: 'car 1' }], [{ node: 1, keys: LOOP }]))
  expect(course).toMatchObject({ node: 'car 1', low: 9, high: 89, length: 180 })
  expect(placeAt(course, 5)).toEqual([30, 49, 0])
  expect([placeAt(course, -1), placeAt(course, 99)]).toEqual([[0, 9, 0], [60, 9, 0]])
})
test('the front car leads, though another travels a little farther', () => {
  const nodes = [{ name: 'rest', children: [1, 2, 3] }, { name: 'gate' }, { name: 'car 1' }, { name: 'car 2' }]
  const all = courses(moving(nodes, [{ node: 1, keys: [[0, 0, 0, 0], [20, 1, 0, 0]] }, { node: 2, keys: LOOP }, { node: 3, keys: [[0, 0, 2, 0], [10, 30, 42, 0], [20, 30, 1, 0]] }]))
  expect(lead(all)?.node).toBe('car 1')
  expect(all.map(climbs)).toEqual([false, true, true])
})
test('a part carried by another moving part has no course of its own, and a still model none', () => {
  const nodes = [{ name: 'arm', children: [1] }, { name: 'gondola' }]
  expect(courses(moving(nodes, [{ node: 0, path: 'rotation', keys: [[0, 0, 0, 0, 1], [9, 0, 1, 0, 0]] }, { node: 1, keys: LOOP }]))).toEqual([])
  expect(lead([])).toBeUndefined()
  expect(courses(writeGlb({ json: { asset: { version: '2.0' } }, bin: new Uint8Array() }))).toEqual([])
})
