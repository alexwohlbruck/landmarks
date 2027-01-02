import { expect, test } from 'bun:test'
import { VectorTile } from '@mapbox/vector-tile'
import { PbfReader } from 'pbf'
import type { Asset } from '../src/release'
import { landmarkServer, landmarkTile, mapLandmark, modelFile, type MapLandmark } from '../web/landmark-tiles'

const hash = (digit: string) => digit.repeat(64)
const asset = {
  id: 'open-landmarks--arch', name: 'Arch', anchor: [-73.9857, 40.7484], bounds: [-73.9877, 40.7464, -73.9837, 40.7504], minZoom: 15, elevation: -2, height: 40,
  osm: { type: 'way', id: 12, url: '' }, additionalOsm: [{ type: 'relation', id: 7, url: '' }], authors: ['Someone'], artisticLicense: 'CC-BY-4.0',
  lods: { low: { url: '/low.glb', sha256: hash('a') }, detail: { url: '/detail.glb', sha256: hash('b') } }, detailZoom: 16,
} as unknown as Asset
const landmark = mapLandmark(asset, path => `https://example.com${path}`)
const read = (landmarks: MapLandmark[], z: number, x: number, y: number) => {
  const layer = new VectorTile(new PbfReader(landmarkTile(landmarks, z, x, y))).layers.landmarks
  return Array.from({ length: layer?.length ?? 0 }, (_, i) => layer.feature(i))
}

test('a landmark tile has what the engine reads, at the place it stands', () => {
  const [feature, ...rest] = read([landmark], 14, 4824, 6157)
  expect(rest).toEqual([])
  expect(feature.properties).toEqual({
    id: 'open-landmarks--arch', model: 'open-landmarks-arch.aaaaaaaaaaaa.glb', detail: 'open-landmarks-arch.bbbbbbbbbbbb.glb', detailzoom: 16,
    minzoom: 15, elevation: -2, height: 40, replaces: 'way/12 relation/7', attribution: 'Someone · CC-BY-4.0',
  })
  const [lng, lat] = (feature.toGeoJSON(4824, 6157, 14).geometry as GeoJSON.Point).coordinates
  expect(lng).toBeCloseTo(-73.9857, 4)
  expect(lat).toBeCloseTo(40.7484, 4)
})
test('a landmark is in every tile it reaches into, and in no other', () => {
  const wide = { ...landmark, bounds: [-74.02, 40.7464, -73.9837, 40.7504] as MapLandmark['bounds'] }
  expect(read([landmark], 14, 4823, 6157)).toHaveLength(0)
  expect(read([wide], 14, 4823, 6157)).toHaveLength(1)
  // Its own place is then outside the tile.
  expect(read([wide], 14, 4823, 6157)[0].loadGeometry()[0][0].x).toBeGreaterThan(4096)
  expect(read([wide], 14, 8000, 6157)).toHaveLength(0)
})
test('our own models carry no credit line', () => {
  expect(mapLandmark({ ...asset, artisticLicense: 'CC0-1.0' }, p => p).credit).toBeUndefined()
})
test('model names are ones the engine takes', () => {
  expect(modelFile('a--b---c', hash('0'))).toBe('a-b-c.000000000000.glb')
})
test('the engine is answered for landmarks and left to its server for the rest', async () => {
  const own = { ...landmark, low: { ...landmark.low, load: async () => new Response('glb') } }
  const answer = landmarkServer([own]), { signal } = new AbortController(), root = 'https://tiles.example/proxy'
  expect(await (await answer(`${root}/landmarks/models/open-landmarks-arch.aaaaaaaaaaaa.glb`, signal))!.text()).toBe('glb')
  expect((await answer(`${root}/landmarks/models/other.aaaaaaaaaaaa.glb`, signal))!.status).toBe(404)
  const tile = (await answer(`${root}/landmarks/14/4824/6157`, signal))!
  expect(tile.headers.get('cache-control')).toBe('no-store')
  expect(answer(`${root}/basemap/14/4824/6157`, signal)).toBeUndefined()
})
