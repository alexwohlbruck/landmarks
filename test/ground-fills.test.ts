import { expect, test } from 'bun:test'
import { fillPixels, standOn, tilesUnder } from '../web/ground-fills'
import { planCoverage } from '../tools/parchment/landmark-coverage'
import { Dem, mercator, toLngLat } from '../web/terrain-patch'
import type { Contact } from '../web/landmark-ground'

const SIZE = 512
const anchor = { lng: -80.828209, lat: 35.218231 }
/** Level ground at 200 m with a 12 m mound within 20 m of the anchor. */
const mound = (z: number) => {
  const [cx, cy] = mercator(anchor.lng, anchor.lat), n = 2 ** z
  const metres = 40_075_016.686 * Math.cos(anchor.lat * Math.PI / 180) / n / SIZE
  return async (_z: number, x: number, y: number) => {
    const out = new Float32Array(SIZE * SIZE)
    for (let j = 0; j < SIZE; j++) for (let i = 0; i < SIZE; i++)
      out[j * SIZE + i] = 200 + (Math.hypot((x * SIZE + i + 0.5) - cx * n * SIZE, (y * SIZE + j + 0.5) - cy * n * SIZE) * metres < 20 ? 12 : 0)
    return out
  }
}
/** A flat 60 m square slab 5 m up on four walls' worth of contacts. */
const position = new Float32Array([-30, 5, -30, 30, 5, -30, 30, 5, 30, -30, 5, 30])
const coverage = planCoverage({ min: [-30, 0, -30], max: [30, 5, 30], primitives: [{ position, index: new Uint32Array([0, 1, 2, 0, 2, 3]), node: -1 }] })
const contacts: Contact[] = Array.from({ length: 20 }, (_, i) => [-30 + i * 3, 0, 28])
const model = { anchor: [anchor.lng, anchor.lat] as [number, number], contacts, coverage }

test('a mound under a flat model is taken out of the tiles, and nothing outside it moves', async () => {
  const { own, fill } = await standOn(model, mound(15))
  expect(own.follows).toBe(false)
  expect(fill).not.toBeNull()
  const [mx, my] = mercator(anchor.lng, anchor.lat), n = 2 ** 15
  const id = { z: 15, x: Math.floor(mx * n), y: Math.floor(my * n) }
  const heights = await mound(15)(15, id.x, id.y)
  const data = new Uint8ClampedArray(SIZE * SIZE * 4).fill(255)
  heights.forEach((h, k) => { const v = Math.round((h + 32768) * 256); data[k * 4] = v >> 16; data[k * 4 + 1] = (v >> 8) & 255; data[k * 4 + 2] = v & 255 })
  const read = (x: number, z: number) => {
    const [px, py] = mercator(...toLngLat(anchor, x, z))
    const k = (Math.floor((py * n - id.y) * SIZE) * SIZE + Math.floor((px * n - id.x) * SIZE)) * 4
    return data[k] * 256 + data[k + 1] + data[k + 2] / 256 - 32768
  }
  expect(read(0, 0)).toBe(212)
  const before = data.slice()
  expect(fillPixels(data, SIZE, id, [fill!])).toBe(true)
  expect(read(0, 0)).toBeCloseTo(200, 1)
  expect(read(45, 0)).toBe(200)
  expect(data.every((v, k) => k % 4 !== 3 || v === before[k])).toBe(true)
  // Filling again moves nothing.
  const once = data.slice()
  fillPixels(data, SIZE, id, [fill!])
  expect(data.every((v, k) => v === once[k])).toBe(true)
})

test('a raised model keeps its ground', async () => {
  expect((await standOn({ ...model, elevation: 3 }, mound(15))).fill).toBeNull()
})

test('the tiles under a fill are found at every zoom', () => {
  const [mx, my] = mercator(anchor.lng, anchor.lat)
  const ids = tilesUnder({ bounds: { minX: mx, maxX: mx + 1e-7, minY: my, maxY: my + 1e-7 } })
  for (const z of [0, 12, 15]) expect(ids).toContainEqual({ z, x: Math.floor(mx * 2 ** z), y: Math.floor(my * 2 ** z) })
  expect(ids.length).toBeLessThan(64)
})

test('level ground needs no fill', async () => {
  const level = async () => new Float32Array(SIZE * SIZE).fill(200)
  expect((await standOn(model, level)).fill).toBeNull()
})

test('a pit under a model stays, unless the landmark says it is not there', async () => {
  const pit: ReturnType<typeof mound> = async (z, x, y) => (await mound(15)(z, x, y)).map(h => 400 - h)
  expect((await standOn(model, pit)).fill).toBeNull()
  const { fill } = await standOn({ ...model, fillHoles: true }, pit)
  const at = mercator(anchor.lng, anchor.lat), ground = new Dem(pit, 15)
  await ground.load([at])
  expect(ground.height(at)).toBe(188)
  expect(ground.height(at, fill)).toBeCloseTo(200, 1)
})
