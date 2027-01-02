import { expect, test } from 'bun:test'
import { Pen, strokes, type Pt } from '../generators/lettering'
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

/** Points inside the strokes that no face turned to the reader covers. */
function holes(paths: Pt[][], width: number) {
  const tris: V3[][] = []
  const part = { quad: (a: V3, b: V3, c: V3, d: V3) => tris.push([a, b, c], [a, c, d]), tri: (...t: V3[]) => tris.push(t) } as unknown as Part
  strokes(part, paths, { width, depth: 0, flat: true, place: (u, v, w) => [u, v, w] })
  const side = (a: V3, b: V3, q: Pt) => (b[0] - a[0]) * (q[1] - a[1]) - (b[1] - a[1]) * (q[0] - a[0])
  const covered = (q: Pt) => tris.some(([a, b, c]) => side(a, b, q) > -1e-6 && side(b, c, q) > -1e-6 && side(c, a, q) > -1e-6)
  const open: Pt[] = []
  for (const path of paths) for (let i = 1; i < path.length; i++) {
    const [a, b] = [path[i - 1], path[i]], len = Math.hypot(b[0] - a[0], b[1] - a[1])
    // Across nearly the whole stroke, clear of its ends.
    for (const t of [0.2, 0.5, 0.8]) for (const k of [-0.45, -0.2, 0, 0.2, 0.45]) {
      const q: Pt = [a[0] + (b[0] - a[0]) * t - ((b[1] - a[1]) / len) * k * width, a[1] + (b[1] - a[1]) * t + ((b[0] - a[0]) / len) * k * width]
      if (!covered(q)) open.push(q)
    }
  }
  return open
}

test('a bend tighter than the stroke is wide leaves no hole', () => {
  // The r of the Coors script in Dallas: a stem running into short steps of an arc.
  const pen = new Pen()
  pen.moveTo([9.1, 0.8]).lineTo([9.2, 3.0]).quadTo([9.7, 3.4], [10.3, 3.1]).quadTo([10.7, 2.9], [10.6, 2.6])
  expect(holes([pen.paths[0].slice(0, -1)], 0.7)).toEqual([])
  // The u of Pillsbury's: a serif exactly half a stroke long.
  expect(holes([[[0.28, 0.55], [0.36, 0.55], [0.36, 0.1]]], 0.16)).toEqual([])
})

test('a trimmed point has no notch when `place` leaves out the depth', () => {
  // Flat signs may map (u, v) only; every face must still turn to the reader.
  const tris: V3[][] = []
  const part = { quad: (a: V3, b: V3, c: V3, d: V3) => tris.push([a, b, c], [a, c, d]), tri: (...t: V3[]) => tris.push(t) } as unknown as Part
  for (const path of [[[0, 0], [0.35, 1], [0.7, 0]], [[0, 1], [0.35, 0], [0.7, 1]]] as Pt[][]) strokes(part, [path], { width: 0.2, depth: 0, flat: true, place: (u, v) => [u, v, 0] })
  for (const [a, b, c] of tris) expect((b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0])).toBeGreaterThan(-1e-9)
})

test('a figure keeps its square ends and its tips', () => {
  const pts: V3[] = []
  const part = { quad: (...q: V3[]) => pts.push(...q), tri: (...t: V3[]) => pts.push(...t) } as unknown as Part
  strokes(part, [[[0, 1], [1, 0], [0, -1]]], { width: 0.2, depth: 0, flat: true, figure: true, place: (u, v) => [u, v, 0] })
  expect(Math.max(...pts.map((p) => p[0]))).toBeCloseTo(1 + 0.1 * Math.SQRT2, 6)
  expect(Math.max(...pts.map((p) => p[1]))).toBeCloseTo(1 + 0.1 * Math.SQRT1_2, 6)
})

test('a full stop moves to the line of the letters and keeps its size', () => {
  const b = facePoints([[[0, 1], [0, 0], [0.5, 0]], [[1, 0], [1, 0.12]]]).filter((p) => p[0] > 0.8).map((p) => p[1])
  expect(Math.min(...b)).toBeCloseTo(-0.1, 6)
  expect(Math.max(...b)).toBeCloseTo(0.02, 6)
})

test('the arms of a Y run into its stem without a step', () => {
  const pts = facePoints([[[0, 1], [0.35, 0.45], [0.7, 1]], [[0.35, 0.45], [0.35, 0]]])
  // Just above the join only the stem's own edges and the arms' tip inside them.
  for (const [u, v] of pts) if (v < 0.4) expect(Math.abs(u - 0.35)).toBeLessThan(0.1 + 1e-6)
})
