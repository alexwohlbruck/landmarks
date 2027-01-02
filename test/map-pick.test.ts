import { expect, test } from 'bun:test'
import { covers, modelTriangles } from '../web/map-pick'
import { box, material, writeGlb } from './helpers'

// Seen from straight above: metres east and south are pixels.
const above = (x: number, _y: number, z: number) => ({ x, y: z })

test('a tap is on a model only where its triangles are', () => {
  const triangles = modelTriangles(writeGlb('box', [{ part: box([0, 0, 0], [10, 20, 5]), material }]))
  expect(triangles.length % 9).toBe(0)
  const xs = [...triangles].filter((_, i) => i % 3 === 0), zs = [...triangles].filter((_, i) => i % 3 === 2)
  const middle = { x: (Math.min(...xs) + Math.max(...xs)) / 2, y: (Math.min(...zs) + Math.max(...zs)) / 2 }
  expect(covers(triangles, above, middle)).toBe(true)
  expect(covers(triangles, above, { x: middle.x + 500, y: middle.y })).toBe(false)
})
test('an arch is not tapped through its opening, and what is behind the eye is left out', () => {
  // Two legs either side of x = 5.
  const legs = [0, 0, 0, 2, 0, 0, 0, 0, 9, 10, 0, 0, 8, 0, 0, 10, 0, 9]
  expect(covers(legs, above, { x: 0.5, y: 1 })).toBe(true)
  expect(covers(legs, above, { x: 5, y: 1 })).toBe(false)
  expect(covers(legs, () => undefined, { x: 0.5, y: 1 })).toBe(false)
})
