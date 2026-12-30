import { describe, expect, test } from 'bun:test'
import { around, bays, Face, numbers, panes, turn, turned } from '../generators/closer-kit'
import { Part, writeGlb } from '../generators/mesh'

/** The panes a part's triangles cover, as `along,up`. */
const covered = (p: Part) => {
  const seen = new Set<string>()
  for (let i = 0; i < p.uv.length; i += 6) {
    const s = [0, 2, 4].map((k) => p.uv[i + k]), z = [1, 3, 5].map((k) => p.uv[i + k])
    for (let a = Math.floor(Math.min(...s) + 1e-3); a < Math.max(...s) - 1e-3; a++)
      for (let b = Math.floor(Math.min(...z) + 1e-3); b < Math.max(...z) - 1e-3; b++) seen.add(`${a},${b}`)
  }
  return seen
}

describe('pane numbers', () => {
  test('a storeyed wall counts every light, and the next wall goes on from there', () => {
    const glass = new Part(), wall = new Part(), o = { z0: 0, z1: 12, floors: 3, bays: 4, pier: 1, band: 1, lights: 2 }
    bays(new Face([0, 0], [20, 0]), wall, glass, o)
    expect(covered(glass).size).toBe(24)
    bays(new Face([20, 0], [20, 20]), wall, glass, o)
    expect(covered(glass).size).toBe(48)
  })

  test('a round sheet closes at its seam', () => {
    const glass = new Part()
    panes(glass, 12, 1, 0, () => turned(glass, [3, 4], [turn(5, 0, 1, 0), turn(5, 3, 1, 0)], 24), around([3, 4], 12, 0, 3), { round: true })
    expect(covered(glass).size).toBe(12)
    for (let i = 0; i < glass.uv.length; i += 6) {
      const s = [0, 2, 4].map((k) => glass.uv[i + k])
      expect(Math.max(...s) - Math.min(...s)).toBeCloseTo(0.5, 3)
    }
  })

  test('numbers stay below 256', () => {
    const p = new Part()
    for (let i = 0; i < 50; i++) {
      const [s, z] = numbers(p, 40, 60, i * 20)
      expect(s + 40).toBeLessThan(256)
      expect(z + 60).toBeLessThan(256)
    }
  })

  test('are written as _PANES, and only where asked for', () => {
    const glass = new Part(), wall = new Part()
    bays(new Face([0, 0], [20, 0]), wall, glass, { z0: 0, z1: 12, floors: 3, bays: 4, pier: 1, band: 1 })
    const glb = writeGlb('x', [{ part: wall, material: { name: 'stone', color: 0x888888 } }, { part: glass, material: { name: 'window', color: 0x333333, panes: true } }])
    const json = JSON.parse(new TextDecoder().decode(glb.subarray(20, 20 + new DataView(glb.buffer).getUint32(12, true))))
    const [stone, window] = json.meshes[0].primitives
    expect(stone.attributes._PANES).toBeUndefined()
    expect(json.accessors[window.attributes._PANES]).toMatchObject({ type: 'VEC2', componentType: 5126 })
  })
})
