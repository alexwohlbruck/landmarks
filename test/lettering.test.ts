import { expect, test } from 'bun:test'
import { strokes, type Pt } from '../generators/lettering'
import { Part, type V3 } from '../generators/mesh'

/** The corners, in letter units, of the flat faces of some strokes. */
function facePoints(paths: Pt[][], width = 0.2, lines?: number[]) {
  const pts: V3[] = []
  const part = {
    quad: (...q: V3[]) => pts.push(...q),
    tri: (a: V3, b: V3, c: V3) => pts.push(a, b, c),
  } as unknown as Part
  strokes(part, paths, { width, depth: 0.1, flat: true, lines, place: (u, v, w) => [u, v, w] })
  return pts
}

function bounds(paths: Pt[][], width = 0.2, lines?: number[]) {
  const pts = facePoints(paths, width, lines)
  const u = pts.map((p) => p[0]), v = pts.map((p) => p[1])
  return { left: Math.min(...u), right: Math.max(...u), bottom: Math.min(...v), top: Math.max(...v) }
}

test('a V alone gets level ends and a trimmed point, as tall as letters with bars', () => {
  const b = bounds([[[0, 1], [0.35, 0], [0.7, 1]]])
  expect(b.bottom).toBeCloseTo(-0.1, 6)
  expect(b.top).toBeCloseTo(1.1, 6)
})

test('the diagonal of an N stays between the outer edges', () => {
  const b = bounds([[[0, 0], [0, 1], [0.65, 0], [0.65, 1]]])
  expect(b.bottom).toBeCloseTo(-0.1, 6)
  expect(b.top).toBeCloseTo(1.1, 6)
  expect(b.left).toBeCloseTo(-0.1, 6)
  expect(b.right).toBeCloseTo(0.75, 6)
})

test('a stroke that ends on another one keeps its square cut', () => {
  const stem: Pt[] = [[0, 0], [0, 1]]
  const arm: Pt[] = [[0.6, 1], [0, 0.4]]
  // A level cut would reach 0.14 left of the stem's centre-line.
  expect(bounds([stem, arm]).left).toBeCloseTo(-0.1, 6)
})

test('right angles and curves are unchanged', () => {
  expect(bounds([[[0, 1], [0, 0], [0.5, 0]]])).toEqual({ left: -0.1, right: 0.5, bottom: -0.1, top: 1.1 })
  const ring = Array.from({ length: 17 }, (_, i): Pt => [Math.cos((i * Math.PI) / 8), Math.sin((i * Math.PI) / 8)])
  expect(bounds([ring]).top).toBeCloseTo(1 + 0.1 / Math.cos(Math.PI / 16), 6)
})

test('stems, diagonals and points end level with the bars of the word', () => {
  const E: Pt[][] = [[[0.5, 1], [0, 1], [0, 0], [0.5, 0]], [[0, 0.5], [0.4, 0.5]]]
  const letters: Record<string, Pt[][]> = {
    I: [[[1, 0], [1, 1]]],
    A: [[[1, 0], [1.35, 1], [1.7, 0]], [[1.1, 0.3], [1.6, 0.3]]],
    N: [[[1, 0], [1, 1], [1.6, 0], [1.6, 1]]],
    K: [[[1, 0], [1, 1]], [[1.6, 1], [1, 0.4]], [[1.2, 0.6], [1.6, 0]]],
  }
  for (const letter of Object.values(letters)) {
    const word = facePoints([...E, ...letter]).filter((p) => p[0] > 0.8)
    expect(Math.min(...word.map((p) => p[1]))).toBeCloseTo(-0.1, 6)
    expect(Math.max(...word.map((p) => p[1]))).toBeCloseTo(1.1, 6)
  }
})

test('stems already drawn to the outer edge of the bars stay as drawn', () => {
  const b = bounds([[[0, 0], [0, 1]], [[0, 0.9], [0.5, 0.9]], [[0, 0.1], [0.5, 0.1]], [[1, 0], [1, 1]]])
  expect(b.bottom).toBeCloseTo(0, 6)
  expect(b.top).toBeCloseTo(1, 6)
})

test('letters drawn one call each take the heights of the bars from `lines`', () => {
  const b = bounds([[[0, 0], [0, 1]]], 0.2, [0.1, 0.9])
  expect(b.bottom).toBeCloseTo(0, 6)
  expect(b.top).toBeCloseTo(1, 6)
})

test('two paths that meet end to end get a full corner', () => {
  const pts = facePoints([[[0, 0], [0, 1]], [[0.5, 0], [0, 0]]])
  expect(pts.some((p) => Math.abs(p[0] + 0.1) < 1e-6 && Math.abs(p[1] + 0.1) < 1e-6)).toBe(true)
})

test('a path that doubles back, as in the middle of a 3, ends square', () => {
  expect(bounds([[[0.5, 0.8], [0, 0.5], [0.5, 0.2]].map(([u, v]) => [u, 0.5 + (v - 0.5) * 0.1] as Pt)]).left).toBeGreaterThan(-0.05)
})

test('`lines: []` leaves a letter without bars at the height it is drawn', () => {
  const b = bounds([[[0, 0], [0.35, 1], [0.7, 0]]], 0.2, [])
  expect(b.bottom).toBeCloseTo(0, 6)
  expect(b.top).toBeCloseTo(1, 6)
})

test('a single leaning stroke, such as a brace, keeps its square ends', () => {
  const b = bounds([[[0, 0], [1, 1]]])
  expect(b.top).toBeCloseTo(1 + 0.1 * Math.SQRT1_2, 6)
  expect(b.left).toBeCloseTo(-0.1 * Math.SQRT1_2, 6)
})

test('a dot drawn as a short stroke keeps its size', () => {
  expect(bounds([[[0, 0], [0, 0.2]]])).toEqual({ left: -0.1, right: 0.1, bottom: 0, top: 0.2 })
})
