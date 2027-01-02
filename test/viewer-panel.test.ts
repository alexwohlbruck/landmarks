import { expect, test } from 'bun:test'
import { Part, writeGlb } from '../generators/mesh'
import { modelSize } from '../src/model-size'
import { specProblems, specText } from '../src/specs'
import { deckProfile, figures, headline, makers } from '../web/viewer-panel'
import { commonsThumb, readEntry, readRoadwayFile, readSharedView } from '../web/viewer-source'

const size = { length: 400, width: 100, height: 48, middle: [0, 0] as [number, number], reach: 206 }
const course = { node: 'car 1', times: [0, 9], points: [], length: 1247, low: 3, high: 47.9 } as never
const labels = (list: { label: string }[]) => list.map(f => f.label)

test('published figures must be known, of the right kind and for the type', () => {
  expect(specProblems({ height: 46.8, speed: 106, inversions: 0, design: 'Mega coaster' }, 'coaster')).toEqual([])
  for (const [specs, type] of [[{ wingspan: 3 }, 'coaster'], [{ inversions: 2 }, 'bridge'], [{ inversions: 1.5 }, 'coaster'], [{ height: '46 m' }, 'tower'], [{ height: -1 }, 'tower'], [{ design: ' ' }, 'ride'], [[], 'ride'], [null, 'ride']] as const)
    expect(specProblems(specs, type)).toHaveLength(1)
  expect(specText('opened', 2002)).toBe('2002')
})
test('each type leads with what matters for it', () => {
  const specs = { height: 46.8, length: 1214, speed: 106 }
  const entry = { ...readEntry({ type: 'coaster' }), specs }
  expect(labels(headline({ type: 'coaster', size, course, entry }))).toEqual(['Height', 'Length', 'Top speed'])
  expect(labels(headline({ type: 'coaster', size, course }))).toEqual(['Height', 'Per ride', 'Length'])
  expect(labels(headline({ type: 'building', size }))).toEqual(['Height', 'Length', 'Width'])
  const rows = figures({ type: 'coaster', size, course, entry })
  expect(labels(rows)).toEqual(['Height', 'Length', 'Footprint'])
  expect(rows[1].note).toContain('in the model')
  // With nothing published there is nothing to add to the tiles.
  expect(figures({ type: 'building', size })).toEqual([])
})
test('who made the real thing is told from who made the model', () => {
  const credit = (role: string, kind = 'organization') => ({ name: 'x', kind, role }) as never
  expect(makers([credit('creator', 'person'), credit('procedural modeling', 'ai'), credit('ride manufacturer'), credit('architects of the building'), credit('sculptor of the statue'), credit('sign and facade rework')]).map(m => m.label))
    .toEqual(['Manufacturer', 'Architect', 'Sculptor'])
  // A role that says more is not cut down to the job.
  expect(makers([credit('architect of the neo-Gothic west front (1884-1889)'), credit('ride design engineer of the roller coaster')]).map(({ label, note }) => [label, note]))
    .toEqual([['Architect', 'architect of the neo-Gothic west front (1884-1889)'], ['Engineer', 'ride design engineer of the roller coaster']])
})
test('a deck is measured along its longest road', () => {
  const road = (kind: string, n: number) => ({ kind, line: Array.from({ length: n }, (_, i) => [0, i / 110574 * 20, 50 + i]) })
  const deck = deckProfile({ roadways: [road('path', 40), road('road', 3), road('road', 11)] } as never)!
  expect(deck.points.at(-1)).toEqual({ at: expect.closeTo(200, 1), height: 60 })
  expect(deck.steepest).toBeCloseTo(0.05)
  expect(deckProfile({ roadways: [] } as never)).toBeUndefined()
})
test('a model is measured along itself, whichever way it stands', () => {
  const part = new Part(), turn = (x: number, z: number): [number, number, number] => [x * 0.8 - z * 0.6, x * 0.6 + z * 0.8, 7]
  part.tri(turn(0, 0), turn(40, 0), turn(40, 10))
  part.tri(turn(0, 0), turn(40, 10), turn(0, 10))
  const { length, width, height, middle, reach } = modelSize(writeGlb('x', [{ part, material: { name: 'a', color: [1, 1, 1] } as never }]))
  expect([length, width, height]).toEqual([expect.closeTo(40, 0), expect.closeTo(10, 0), expect.closeTo(7, 1)])
  expect(middle.every(Number.isFinite)).toBe(true)
  expect(reach).toBeCloseTo(Math.hypot(40, 10) / 2, 0)
})
test('a catalog entry from anywhere can\'t put a script in the page', () => {
  const entry = readEntry({
    type: 'castle', specs: { height: 'x' }, tags: 'no', credits: [{ name: 'A', kind: 'person', url: 'javascript:alert(1)', github: '../x' }, { role: 'nameless' }, null],
    references: [{ title: 'bad', url: 'data:text/html,x' }, { title: 'good', url: 'https://example.com/' }],
  })
  expect(entry.type).toBeUndefined()
  expect(entry.specs).toBeUndefined()
  expect(entry.credits).toEqual([expect.objectContaining({ name: 'A', url: undefined, github: undefined })])
  expect(labels(entry.references.map(r => ({ label: r.title })))).toEqual(['good'])
  for (const bad of [null, 'x', []]) expect(readEntry(bad).credits).toEqual([])
  expect(readRoadwayFile({ datum: 'EGM96', roadways: [{ line: [[1, 2]] }] })).toBeUndefined()
})
test('only photos on Commons have a small picture', () => {
  expect(commonsThumb('https://commons.wikimedia.org/wiki/File:Goliath_station.JPG', 200)).toBe('https://commons.wikimedia.org/wiki/Special:FilePath/Goliath_station.JPG?width=200')
  for (const other of ['https://commons.wikimedia.org/wiki/Category:Goliath', 'https://rcdb.com/1565.htm', 'https://commons.wikimedia.org.evil.example/wiki/File:a.jpg']) expect(commonsThumb(other)).toBeUndefined()
})
test('a shared link keeps the moment and the camera', () => {
  const page = 'https://landmarks.barrelman.dev/viewer.html?pr=1'
  expect(readSharedView(`${page}&t=44.9&follow&orbit=10,70,26`)).toEqual({ time: 44.9, follow: true, orbit: '10deg 70deg 26m' })
  expect(readSharedView(`${page}&orbit=10,70,26&target=1,2,-3`)).toEqual({ orbit: '10deg 70deg 26m', target: '1m 2m -3m' })
  expect(readSharedView(`${page}&t=x&orbit=1,2&target=a,b,c`)).toEqual({})
})
