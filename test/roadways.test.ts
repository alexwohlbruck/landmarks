import { describe, expect, setDefaultTimeout, test } from 'bun:test'
import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import type { Catalog } from '../src/catalog'
import { readCatalog } from '../src/catalog-files'
import { bakePlacement } from '../src/glb'
import { buildRelease } from '../src/release'
import { planFrame, publishedRoadways, readRoadways, roadwayProblems, solidsOnRoadway, type Roadway, type Roadways } from '../src/roadways'
import { catalogInScope } from '../src/scope'
import { box, material, writeGlb } from './helpers'
import type { V3 } from '../generators/mesh'

setDefaultTimeout(120_000)

const ROOT = join(import.meta.dir, '..')
const LNG = -74, LAT = 40.7
/** The place so many metres east and north of the anchor. */
const place = (east: number, north: number, height: number): [number, number, number] => {
  const [e] = planFrame(LNG, LAT)(LNG + 0.001, LAT), [, s] = planFrame(LNG, LAT)(LNG, LAT + 0.001)
  return [LNG + (east / e) * 0.001, LAT - (north / s) * 0.001, height]
}
/** A road 100 m east through the anchor, climbing from 30 m to 35 m; y = 0 of the model is at -2 m. */
const road = (over: Partial<Roadway> = {}): Roadway =>
  ({ kind: 'road', layer: 1, ways: [7], spread: 0.02, line: [0, 1, 2, 3, 4, 5].map(i => place(-50 + i * 20, 0, 30 + i)), ...over })
const model = (...boxes: [V3, V3][]) =>
  writeGlb('model', boxes.map(([a, b]) => ({ part: box(a, b), material })))
const solids = (glb: Uint8Array, r = road()) => solidsOnRoadway(glb, [LNG, LAT], -2, [r])

describe('solids on a roadway', () => {
  test('trusses beside it, a deck under it and a portal over it leave it clear', () => {
    // At the middle the road runs 34.5 m over y = 0.
    expect(solids(model([[-50, 3, 20], [50, 4, 50]], [[-50, -6, 20], [50, 6, 31]], [[-1, -6, 40], [1, 6, 42]]))).toEqual([])
  })

  test('a tower without an arch, a deck built too high and a girder across are found where they stand', () => {
    const tower = solids(model([[-1, -5, 0], [1, 5, 80]]))
    expect(tower).toHaveLength(1)
    expect(tower[0]).toMatchObject({ ways: [7], kind: 'road', material: 'stone' })
    expect(tower[0].place[0]).toBeCloseTo(place(10, 0, 0)[0], 6)
    expect(solids(model([[-50, -5, 30], [50, 5, 38]])).length).toBeGreaterThan(2)
    expect(solids(model([[20, -5, 37.5], [21, 5, 38.5]]))).toHaveLength(1)
  })

  test('a wall the road only passes beside is not in its way, one a lane off is', () => {
    expect(solids(model([[-50, 1.4, 0], [50, 2, 60]]))).toEqual([])
    expect(solids(model([[-50, 1.1, 0], [50, 2, 60]]))).toHaveLength(5)
  })

  test('a placement that is turned is checked as it stands', () => {
    // Built running north, turned to run east.
    const wall = model([[-5, -1, 0], [5, 1, 80]]), beside = model([[3, -50, 0], [4, 50, 80]])
    expect(solids(bakePlacement(wall, { bearing: 90 }))).toHaveLength(1)
    expect(solids(bakePlacement(beside, { bearing: 90 }))).toEqual([])
    expect(solids(beside).length).toBe(1)
  })
})

describe('roadway files', () => {
  const catalog = { models: [], landmarks: [{ id: 'bridge', name: 'Bridge', model: 'm', lng: LNG, lat: LAT }] } as unknown as Catalog
  const file = (over: Partial<Roadways> = {}): Map<string, Roadways> =>
    new Map([['bridge', { landmark: 'bridge', datum: 'NAVD88', source: 'survey', zero: 0, roadways: [road()], unsurveyed: [], ...over }]])
  const wrong = (over: Partial<Roadways>) => roadwayProblems(file(over), catalog).join('\n')

  test('a sound file has no problems', () => expect(wrong({})).toBe(''))

  test('says what is wrong with one', () => {
    expect(wrong({ landmark: 'other' })).toContain('names landmark "other"')
    expect(wrong({ datum: 'WGS84' as never })).toContain('unknown datum')
    expect(wrong({ roadways: [road(), road()] })).toContain('way 7 is listed twice')
    expect(wrong({ roadways: [road({ line: [place(0, 0, 30), place(40, 0, 30)] })] })).toContain('40 m apart')
    expect(wrong({ roadways: [road({ line: [place(0, 0, 30), place(20, 0, 36)] })] })).toContain('climbs 6.00 m')
    expect(wrong({ unsurveyed: [{ kind: 'road', layer: 1, ways: [], why: '' }] })).toContain('needs its OSM ways')
    expect(roadwayProblems(new Map([['gone', file().get('bridge')!]]), catalog).join()).toContain('no such landmark')
  })
})

/** Models with something solid where their road runs, by landmark: how many stretches, and what it is. */
const KNOWN: Record<string, [number, string]> = {
  'bos-tobin-bridge': [12, 'the truss between the decks sits low over the lower one, up to 3 m'],
  'cin-big-mac-bridge': [3, 'girders stand up to 2 m over the road'],
  'cle-center-street-bridge': [1, 'steel 3.7 m over the road'],
  'det-ambassador-bridge': [7, 'the deck is up to 1 m too high'],
  'jax-dames-point-bridge': [20, 'the deck is up to 1 m too high'],
  'jax-fuller-warren-bridge': [24, 'decks and a roof up to 3 m over the ramps'],
  'jax-main-street-bridge': [6, 'steel up to 2 m over the road'],
  'msp-robert-street-bridge': [3, 'the deck is up to 2 m too high at one end'],
  'niagara-whirlpool-rapids-bridge': [13, 'floor beams of the railway deck hang 2.9 m over the road'],
  'nyc-brooklyn-bridge': [4, 'a ramp meets the anchorage, and one steel frame hangs 3.5 m over a lane'],
  'nyc-brooklyn-bridge-brooklyn-approach': [28, 'streets under the approach meet solid masonry where its arches are'],
  'nyc-george-washington-bridge': [1, 'one member hangs 1.3 m over the lower road'],
  'nyc-verrazzano-narrows-bridge': [35, 'truss and piers stand in the lower road near one end'],
  'nyc-williamsburg-bridge': [14, 'tower and frames stand in the outer roads'],
  'pdx-broadway-bridge': [21, 'portals too low, and a pier in a ramp'],
  'pdx-fremont-bridge': [5, 'a pier stands in a ramp'],
  'pdx-hawthorne-bridge': [11, 'the truss stands in the outer lanes'],
  'pdx-interstate-bridge': [13, 'pier tops up to 2 m over the road'],
  'pdx-morrison-bridge': [2, 'the deck is up to 1 m too high at one end'],
  'pdx-sellwood-bridge': [2, 'concrete at the ends stands in the road'],
  'pdx-st-johns-bridge': [1, 'steel over one short stretch'],
  'pdx-steel-bridge': [13, 'the truss and piers stand in the upper road'],
  'pdx-tilikum-crossing': [8, 'towers and stays stand in the road'],
  'phl-walt-whitman-bridge': [1, 'one member stands in the road'],
  'pit-fort-duquesne-bridge': [11, 'pier tops up to 1 m over the ramps'],
  'pit-fort-pitt-bridge': [21, 'pier tops over the ramps, up to 1 m at most of them'],
  'pit-smithfield-street-bridge': [2, 'a girder crosses 1 m over the road'],
  'pit-west-end-bridge': [40, 'pier tops up to 1 m over the ramps'],
  'sd-cabrillo-bridge': [1, 'a parapet crosses the end of the road'],
  'sd-coronado-bridge': [10, 'the frames of nine piers stand in one of its roads'],
  'sf-bay-bridge-west-w2': [1, 'one brace of the tower hangs too low over the lower road'],
  'sf-bay-bridge-west-w3': [1, 'one brace of the tower hangs too low over the lower road'],
  'sf-bay-bridge-west-w5': [1, 'one brace of the tower hangs too low over the lower road'],
  'sf-bay-bridge-west-w6': [1, 'one brace of the tower hangs too low over the lower road'],
  'stl-eads-bridge': [8, 'granite of the piers and ends stands up to 2 m over the road'],
}

describe('the shipped roadways', () => {
  const catalog = catalogInScope(ROOT, readCatalog(ROOT))
  const all = readRoadways(ROOT)
  const placed = catalog.landmarks.filter(l => all.get(l.id)?.roadways.length)
  const model = new Map(catalog.models.map(m => [m.id, m]))

  test('every one knows where its model stands', () => {
    expect(placed.filter(l => all.get(l.id)!.zero === undefined).map(l => l.id)).toEqual([])
  })

  test('no road runs through a solid part of its model, but for the known ones', () => {
    const blocked: Record<string, number> = {}
    const places: string[] = []
    for (const l of placed) {
      const file = all.get(l.id)!, m = model.get(l.model)!
      const roads = file.roadways.filter(r => r.kind === 'road')
      const stretches = new Set<string>()
      for (const glb of [m.file, m.detail]) {
        if (!glb) continue
        const baked = bakePlacement(new Uint8Array(readFileSync(join(ROOT, glb))), { bearing: l.bearing ?? 0, scale: l.scale ?? 1 })
        for (const s of solidsOnRoadway(baked, [l.lng, l.lat], file.zero!, roads)) {
          stretches.add(`${s.ways[0]} ${s.place}`)
          if (!KNOWN[l.id]) places.push(`${glb}: "${s.material}" ${s.over} m over way ${s.ways[0]} at ${s.place.map(v => v.toFixed(6)).join(', ')}`)
        }
      }
      if (stretches.size) blocked[l.id] = stretches.size
    }
    expect(places).toEqual([])
    // Exactly, so that a model put right leaves the list.
    expect(blocked).toEqual(Object.fromEntries(Object.entries(KNOWN).map(([id, [count]]) => [id, count])))
  }, 60_000)

  test('the release publishes them under their hash', () => {
    const l = placed[0]
    if (!l) return
    const { assets, files } = buildRelease(ROOT, { ...catalog, landmarks: [l], models: [model.get(l.model)!] })
    const { url, bytes, sha256 } = assets[0].roadways!
    const sent = files.get(url.slice(1))!
    expect(url).toBe(`/roadways/${l.id}/${sha256}.json`)
    expect(sent.length).toBe(bytes)
    expect(JSON.parse(new TextDecoder().decode(sent))).toEqual(publishedRoadways(all.get(l.id)!))
  })
})
