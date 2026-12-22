import { expect, test } from 'bun:test'
import { quarter } from '../tools/terrain'

test('a missing tile is stretched from its quarter of the tile above', () => {
  // A 4 x 4 parent rising 1 a pixel east and 10 a pixel south.
  const parent = Float32Array.from({ length: 16 }, (_, i) => (i % 4) + 10 * Math.floor(i / 4))
  const at = (q: Float32Array, x: number, y: number) => q[y * 4 + x]
  const nw = quarter(parent, 0, 0, 4), se = quarter(parent, 1, 1, 4)
  // Half a parent pixel per child pixel, clamped at the parent's edge.
  expect(at(nw, 1, 1)).toBeCloseTo(0.25 + 2.5)
  expect(at(nw, 2, 1) - at(nw, 1, 1)).toBeCloseTo(0.5)
  expect(at(nw, 0, 0)).toBe(0)
  expect(at(se, 3, 3)).toBe(33)
  // The quarters join without a step.
  expect(at(quarter(parent, 1, 0, 4), 0, 1) - at(nw, 3, 1)).toBeCloseTo(0.5)
})
