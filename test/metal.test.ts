import { describe, expect, test } from 'bun:test'
import { metalColor, metalOf, metalProblems, metalSky, skyPixels } from '../src/metal-sky'
import { parseGlb, writeGlb as pack } from '../src/glb'
import { finish } from '../generators/palette'
import { loadScene, render } from '../tools/render'
import { nightGlb } from '../web/night-model'
import { box, writeGlb } from './helpers'

const cube = () => box([-5, -5, 0], [5, 5, 10])
const model = (material: Parameters<typeof writeGlb>[1][0]['material']) => writeGlb('t', [{ part: cube(), material }])
const materials = (glb: Uint8Array) => parseGlb(glb).json.materials

describe('metal materials', () => {
  test('are written as metallicFactor, 0 when left out', () => {
    expect(materials(model(finish('steel', 0xdddddd, 0.1, 1)))[0].pbrMetallicRoughness).toMatchObject({ metallicFactor: 1, roughnessFactor: 0.1 })
    expect(materials(model(finish('stone', 0xdddddd)))[0].pbrMetallicRoughness.metallicFactor).toBe(0)
    expect(finish('stone', 0xdddddd)).not.toHaveProperty('metal')
    expect(() => model(finish('steel', 0xdddddd, 0.1, 1.5))).toThrow('from 0 to 1')
  })

  test('are read as glTF means them: a missing metallicFactor is 1', () => {
    expect(metalOf({ pbrMetallicRoughness: {} })).toBe(1)
    expect(metalOf({ pbrMetallicRoughness: { metallicFactor: 0 } })).toBe(0)
    expect(metalOf(undefined)).toBe(0)
  })

  test('are refused outside 0 to 1', () => {
    const glb = parseGlb(model(finish('steel', 0xdddddd, 0.1, 1)))
    expect(metalProblems(pack(glb))).toEqual([])
    Object.assign(glb.json.materials[0].pbrMetallicRoughness, { metallicFactor: 2, roughnessFactor: '0.1' })
    expect(metalProblems(pack(glb))).toEqual([
      '"steel" has metallicFactor 2, which must be from 0 to 1',
      '"steel" has roughnessFactor "0.1", which must be from 0 to 1',
    ])
  })
})

describe('the sky metal reflects', () => {
  const lum = (c: readonly number[]) => c[0] + c[1] + c[2]
  test('is blue above, pale ground below, and dark at night', () => {
    const [r, , b] = metalSky([0, 1, 0], false)
    expect(b).toBeGreaterThan(r)
    const ground = metalSky([0.9, -0.436, 0], false)
    expect(ground[0]).toBeGreaterThan(ground[2])
    expect(lum(metalSky([0, 1, 0], true))).toBeLessThan(lum(metalSky([0, 1, 0], false)) / 5)
  })
  test('is tinted by the metal, and spread by its roughness', () => {
    const up = [0, 1, 0], gold = metalColor([0.8, 0.5, 0.1], 0.2, up, up, false)
    expect(gold[2] / gold[0]).toBeLessThan(metalSky(up, false)[2] / metalSky(up, false)[0])
    const step = (rough: number) => Math.abs(lum(metalSky([0, 0.05, 1], false, rough)) - lum(metalSky([0, -0.05, 1], false, rough)))
    expect(step(0.6)).toBeLessThan(step(0) / 2)
  })
  test('fills its image with the sky in the top rows', () => {
    const px = skyPixels(16, false)
    expect(px.length).toBe(16 * 8 * 4)
    expect(px[2]).toBeGreaterThan(px[7 * 16 * 4 + 2])
  })
})

test('the preview shows metal reflecting, day and night, and leaves matte alone', () => {
  const at = (material: Parameters<typeof model>[0], night: boolean) => [...render(loadScene(model(material)), 40, 40, 270, 89, 1, night).data.slice((20 * 40 + 20) * 4, (20 * 40 + 20) * 4 + 3)]
  for (const night of [false, true]) {
    const metal = at(finish('steel', 0xcccccc, 0.1, 1), night), matte = at(finish('steel', 0xcccccc, 0.1), night)
    expect(metal).not.toEqual(matte)
    expect(metal[2]).toBeGreaterThan(metal[0])
  }
})

test('at night metal keeps its own material to reflect with, unless it glows or is floodlit', () => {
  const lit = (material: Parameters<typeof model>[0]) => {
    const { json } = parseGlb(nightGlb(model(material)))
    return !json.materials[json.meshes[0].primitives[0].material].extensions?.KHR_materials_unlit
  }
  expect(lit(finish('steel', 0xcccccc, 0.1, 1))).toBe(true)
  expect(lit(finish('steel', 0xcccccc, 0.1))).toBe(false)
  expect(lit(finish('neon-steel', 0xcccccc, 0.1, 1))).toBe(false)
  expect(lit({ ...finish('steel', 0xcccccc, 0.1, 1), floodlight: () => 1 })).toBe(false)
})
