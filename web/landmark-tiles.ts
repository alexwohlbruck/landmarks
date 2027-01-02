/**
 * This site's landmarks as Ressel asks for them. The engine reads landmarks
 * from its tile server: where they stand from `landmarks/{z}/{x}/{y}`, and each
 * model from `landmarks/models/<file>`. The site answers both itself, from its
 * own release or from a pull request's files, so the engine draws them as it
 * draws the published ones: on the terrain, lit at night, in place of the
 * buildings they replace.
 */
import { fromVectorTileJs, GeoJSONWrapper, type Feature } from '@maplibre/vt-pbf'
import type { Asset } from '../src/release'

/** A model file: what tells its contents apart, and how to get it. */
export type ModelFile = { hash: string; load: (signal: AbortSignal) => Promise<Response> }
/** A landmark as the map draws it. Its GLBs are already turned and scaled. */
export type MapLandmark = {
  id: string; name: string; anchor: [number, number]; bounds: [number, number, number, number]
  elevation?: number; height?: number; minZoom: number; replaces: string[]; credit?: string
  low: ModelFile; detail?: ModelFile & { zoom: number }
}

const EXTENT = 4096
const DETAIL_ZOOM = 17
const TILE = /\/landmarks\/(\d+)\/(\d+)\/(\d+)$/
const MODEL = /\/landmarks\/models\/([^/?]+)$/

/** A published asset, with its files at the addresses `assetUrl` gives. */
export function mapLandmark(asset: Asset, assetUrl: (path: string) => string): MapLandmark {
  const file = (lod: Asset['lods']['low']): ModelFile => ({ hash: lod.sha256, load: signal => fetch(assetUrl(lod.url), { signal }) })
  return {
    id: asset.id, name: asset.name, anchor: asset.anchor, bounds: asset.bounds, minZoom: asset.minZoom,
    elevation: asset.elevation, height: asset.height,
    replaces: [asset.osm, ...asset.additionalOsm].flatMap(ref => ref ? [`${ref.type}/${ref.id}`] : []),
    ...(asset.artisticLicense === 'CC0-1.0' ? {} : { credit: `${asset.attribution ?? asset.authors.join(', ')} · ${asset.artisticLicense}` }),
    low: file(asset.lods.low),
    ...(asset.lods.detail ? { detail: { ...file(asset.lods.detail), zoom: asset.detailZoom ?? DETAIL_ZOOM } } : {}),
  }
}

/** A name the engine takes for a model: single-hyphenated words and twelve hex digits. */
export const modelFile = (id: string, hash: string) => `${id.replace(/-{2,}/g, '-')}.${hash.slice(0, 12)}.glb`

/** A position in tiles of a zoom level, x east and y south. */
function tilePosition([lng, lat]: readonly number[], z: number): [number, number] {
  const n = 2 ** z
  return [(lng + 180) / 360 * n, (1 - Math.asinh(Math.tan(lat * Math.PI / 180)) / Math.PI) / 2 * n]
}

/** The landmarks a tile shows any part of, as the tile the engine reads. One can stand outside the tile. */
export function landmarkTile(landmarks: readonly MapLandmark[], z: number, x: number, y: number): Uint8Array {
  const features = landmarks.flatMap((l): Feature[] => {
    const [west, south] = tilePosition([l.bounds[0], l.bounds[1]], z), [east, north] = tilePosition([l.bounds[2], l.bounds[3]], z)
    if (east < x || west > x + 1 || south < y || north > y + 1) return []
    const [px, py] = tilePosition(l.anchor, z)
    return [{
      type: 1, geometry: [[Math.round((px - x) * EXTENT), Math.round((py - y) * EXTENT)]],
      tags: {
        id: l.id, model: modelFile(l.id, l.low.hash), minzoom: l.minZoom, elevation: l.elevation ?? 0, height: l.height ?? 0,
        replaces: l.replaces.join(' '),
        ...(l.detail ? { detail: modelFile(l.id, l.detail.hash), detailzoom: l.detail.zoom } : {}),
        ...(l.credit ? { attribution: l.credit } : {}),
      },
    }]
  })
  const layer = Object.assign(new GeoJSONWrapper(features, { version: 2, extent: EXTENT }), { name: 'landmarks' })
  return fromVectorTileJs({ layers: { landmarks: layer } })
}

/** Answers the engine's requests for these landmarks; undefined for everything else, which its server has. */
export function landmarkServer(landmarks: readonly MapLandmark[]) {
  const models = new Map(landmarks.flatMap(l => [l.low, ...(l.detail ? [l.detail] : [])].map(f => [modelFile(l.id, f.hash), f] as const)))
  return (url: string, signal: AbortSignal): Promise<Response> | undefined => {
    const model = MODEL.exec(url)
    if (model) return models.get(model[1])?.load(signal) ?? Promise.resolve(new Response(null, { status: 404 }))
    const tile = TILE.exec(url)
    if (!tile) return undefined
    const [z, x, y] = tile.slice(1).map(Number)
    // Not kept: the engine would save it under the server's address, past the next release.
    return Promise.resolve(new Response(landmarkTile(landmarks, z, x, y) as BodyInit, { headers: { 'cache-control': 'no-store' } }))
  }
}
