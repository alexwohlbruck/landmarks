import { expect, test } from 'bun:test'
import { parseGlb } from '../src/glb'
import { terrainPatch, withTerrain, type TileSource } from '../web/terrain-patch'
import { box, material, worldVertices, writeGlb } from './helpers'

const ANCHOR = { lng: -80.84, lat: 35.22 }
// A 20 m box, 10 m tall, its base at y = 0.
const building = writeGlb('block', [{ part: box([-10, 0, -10], [10, 10, 10]), material }])

/** Tiles at z15 only, each pixel's height given by `at` from its place in the world, in pixels. */
const tiles = (at: (gx: number, gy: number) => number): TileSource => async (z, x, y) => {
  if (z !== 15) return null
  const out = new Float32Array(512 * 512)
  for (let j = 0; j < 512; j++) for (let i = 0; i < 512; i++) out[j * 512 + i] = at(x * 512 + i, y * 512 + j)
  return out
}

test('a flat model on flat ground sits the map\'s sink into it, raised by its elevation', async () => {
  expect((await terrainPatch(building, ANCHOR, tiles(() => 200))).shift).toBeCloseTo(-0.3, 5)
  expect((await terrainPatch(building, { ...ANCHOR, elevation: 4 }, tiles(() => 200))).shift).toBeCloseTo(3.7, 5)
})

test('the ground reaches past the model and stays over the lowest ground under it', async () => {
  // Rising a metre a pixel to the east.
  const patch = await terrainPatch(building, ANCHOR, tiles(gx => 200 + (gx % 10000)))
  const xs = [], ys = []
  for (let k = 0; k < patch.position.length; k += 3) xs.push(patch.position[k]), ys.push(patch.position[k + 1])
  expect(Math.min(...xs)).toBeLessThan(-10 - 11)
  expect(Math.max(...xs)).toBeGreaterThan(10 + 11)
  // Downhill of the model the ground falls below the lowest ground under it; uphill it rises.
  expect(Math.min(...ys)).toBeLessThan(0)
  expect(Math.max(...ys)).toBeGreaterThan(5)
  expect(patch.index.length % 3).toBe(0)
  expect(Math.max(...patch.index)).toBe(patch.position.length / 3 - 1)
})

test('the ground is added beside the model, which is moved whole and kept as it was', async () => {
  const patch = await terrainPatch(building, ANCHOR, tiles(() => 0))
  const grounded = withTerrain(building, patch)
  const { json } = parseGlb(grounded)
  expect(json.materials.at(-1).name).toBe('terrain')
  const scene: number[] = json.scenes[json.scene ?? 0].nodes
  expect(scene.map(i => json.nodes[i].name)).toEqual(['placed', 'terrain'])
  const before = worldVertices(building).flatMap(v => v.positions)
  const placed = worldVertices(grounded).filter(v => json.nodes[v.node].name !== 'terrain').flatMap(v => v.positions)
  expect(placed.length).toBe(before.length)
  placed.forEach((p, i) => expect(p).toEqual([before[i][0], expect.closeTo(before[i][1] + patch.shift, 5), before[i][2]]))
})
