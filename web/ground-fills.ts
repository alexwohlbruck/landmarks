/**
 * The map's terrain, brought down under the landmark models shown on it, as
 * Parchment does (tools/parchment/fill.ts): lidar counts podiums, stands and
 * embankments as ground, and the DEM can be older than the building, so
 * without this the terrain buries parts of a model that draws them itself.
 *
 * MapLibre reads the DEM through a protocol here. Each tile is fetched as
 * published, and one that a fill reaches has it applied before MapLibre
 * decodes it. A fill is worked out once per model, from the bare DEM at its
 * finest zoom, and then only the tiles under it are read again. Fills stay
 * until the map closes, so the ground doesn't move as models come and go.
 */
import { addProtocol, type Map as LibreMap } from 'maplibre-gl'
import { fillTile, groundFill, type GroundFill } from '../tools/parchment/fill'
import type { Coverage } from '../tools/parchment/landmark-coverage'
import { modelGround, type Contact, type ModelGround } from './landmark-ground'
import { Dem, DEM_MAX_ZOOM, decodeTile, demTileUrl, mercator, toLngLat, zoomAt, type TileSource } from './terrain-patch'

const PROTOCOL = 'landmark-terrain'
/** The DEM's tiles, with the fills applied. */
export const FILLED_TILES = `${PROTOCOL}://{z}/{x}/{y}`
/** Decoded DEM tiles kept for the next models, 1 MB each. */
const KEPT_TILES = 24
/**
 * Milliseconds after the last fill before tiles are read again, and the most
 * a fill waits: a city's models load a few at a time and share their tiles.
 */
const GATHER = 400, GATHER_MOST = 2500
/** Metres a fill must move the ground somewhere to be worth reading its tiles again. */
const WORTH = 0.05
/** Published tiles kept as downloaded, so filling one again needs no request. */
const KEPT_BYTES = 48

type TileId = { z: number; x: number; y: number }
const keyOf = ({ z, x, y }: TileId) => `${z}/${x}/${y}`

/** The tiles a fill reaches at every zoom, with a pixel round it for the borders tiles share. */
export function tilesUnder({ bounds: b }: Pick<GroundFill, 'bounds'>, maxZoom = DEM_MAX_ZOOM): TileId[] {
  const out: TileId[] = []
  for (let z = 0; z <= maxZoom; z++) {
    const n = 2 ** z, pixel = 1 / 512
    for (let x = Math.floor(b.minX * n - pixel); x <= Math.floor(b.maxX * n + pixel); x++)
      for (let y = Math.floor(b.minY * n - pixel); y <= Math.floor(b.maxY * n + pixel); y++)
        if (x >= 0 && y >= 0 && x < n && y < n) out.push({ z, x, y })
  }
  return out
}

/** Apply fills to a terrarium tile's RGBA pixels in place; whether anything changed. */
export function fillPixels(data: Uint8ClampedArray, dim: number, { z, x, y }: TileId, fills: Iterable<GroundFill>): boolean {
  const tile = {
    dim, border: 0,
    get: (px: number, py: number) => {
      const k = (py * dim + px) * 4
      return data[k] * 256 + data[k + 1] + data[k + 2] / 256 - 32768
    },
    set: (px: number, py: number, metres: number) => {
      const k = (py * dim + px) * 4
      const v = Math.floor((metres + 32768) * 256) // never over the fill, so filling again changes nothing
      data[k] = v >> 16
      data[k + 1] = (v >> 8) & 255
      data[k + 2] = v & 255
    },
  }
  let changed = false
  for (const fill of fills) changed = fillTile(tile, [z, x, y], fill) || changed
  return changed
}

/** What standing a model takes: where, and its plan. */
export type Standing = { anchor: [number, number]; elevation?: number; fillHoles?: boolean; contacts: Contact[]; coverage: Coverage }

/** Which ground a model was built on, and the fill under it: none under a raised model, nor one built on the DEM. */
export async function standOn(model: Standing, source: TileSource): Promise<{ own: ModelGround; fill: GroundFill | null }> {
  const anchor = { lng: model.anchor[0], lat: model.anchor[1] }
  const at = (x: number, z: number) => mercator(...toLngLat(anchor, x, z))
  const { minX, maxX, minZ, maxZ } = model.coverage.bounds
  const dem = new Dem(source, await zoomAt(source, anchor))
  // The fill reads a ring of bare ground a few cells outside the plan.
  const room = 4 * model.coverage.cell + 8
  await dem.load([at(minX - room, minZ - room), at(maxX + room, maxZ + room)], 0)
  const own = modelGround(model.contacts, model.contacts.map(([x, , z]) => dem.height(at(x, z)) ?? NaN), 1)
  const fill = (model.elevation ?? 0) <= 0 && !own.follows ? groundFill(model.coverage, at, 1, p => dem.height(p), model.fillHoles) : null
  return { own, fill: fill && moves(fill, p => dem.height(p)) ? fill : null }
}

/** Whether a fill moves the ground anywhere: down, or up as well where it fills holes. */
function moves({ cols, inside, heights, holes, toCell: [a, b, c, d, e, f] }: GroundFill, bare: (p: [number, number]) => number | null): boolean {
  const det = a * e - b * d
  for (let k = 0; k < inside.length; k++) {
    if (!inside[k]) continue
    const u = (k % cols) + 0.5 - c, v = Math.floor(k / cols) + 0.5 - f
    const h = bare([(e * u - b * v) / det, (a * v - d * u) / det])
    if (h !== null && (holes ? Math.abs(h - heights[k]) : h - heights[k]) > WORTH) return true
  }
  return false
}

/** The fills in force, shared by every map on the page: a protocol is global to MapLibre. */
const fills = new Map<string, GroundFill>()
/** Tiles handed to MapLibre, and those of them since changed by a fill. */
const served = new Map<string, TileId>(), stale = new Map<string, TileId>()

const published = new Map<string, ArrayBuffer>()
/** A tile as Mapterhorn publishes it. */
async function publishedTile({ z, x, y }: TileId, signal?: AbortSignal): Promise<ArrayBuffer> {
  const key = keyOf({ z, x, y })
  const kept = published.get(key)
  if (kept) return kept
  const response = await fetch(demTileUrl(z, x, y), { signal })
  // MapLibre takes a 404 as no tile here, not as a failure.
  if (!response.ok) throw Object.assign(new Error(`Terrain: HTTP ${response.status}`), { status: response.status })
  const bytes = await response.arrayBuffer()
  published.set(key, bytes)
  if (published.size > KEPT_BYTES) published.delete(published.keys().next().value!)
  return bytes
}

/** A tile's heights, from the same download the map draws; null where there is none. */
const readPublished: TileSource = async (z, x, y) => {
  try { return await decodeTile(new Blob([await publishedTile({ z, x, y })])) }
  catch (error) { if ((error as { status?: number }).status === 404) return null; throw error }
}

let registered = false
/** Serve FILLED_TILES. Call before adding a source that uses them. */
export function serveFilledTiles() {
  if (registered) return
  registered = true
  addProtocol(PROTOCOL, async ({ url }, controller) => {
    const [z, x, y] = url.slice(PROTOCOL.length + 3).split('/').map(Number)
    const id = { z, x, y }, key = keyOf(id)
    served.set(key, id)
    stale.delete(key)
    const bytes = await publishedTile(id, controller.signal)
    const n = 2 ** z
    const near = [...fills.values()].filter(({ bounds: b }) => b.maxX * n > x - 0.01 && b.minX * n < x + 1.01 && b.maxY * n > y - 0.01 && b.minY * n < y + 1.01)
    if (!near.length) return { data: bytes.slice(0) }
    const image = await createImageBitmap(new Blob([bytes]), { colorSpaceConversion: 'none', premultiplyAlpha: 'none' })
    const canvas = new OffscreenCanvas(image.width, image.height)
    const context = canvas.getContext('2d', { willReadFrequently: true })!
    context.drawImage(image, 0, 0)
    image.close()
    const pixels = context.getImageData(0, 0, canvas.width, canvas.height)
    if (!fillPixels(pixels.data, canvas.width, id, near)) return { data: bytes.slice(0) }
    return { data: await createImageBitmap(pixels, { colorSpaceConversion: 'none', premultiplyAlpha: 'none' }) }
  })
}

/** Fills the ground of one map's terrain source under its models. */
export class GroundFills {
  private standing = new Map<string, Promise<void>>()
  private owns = new Map<string, ModelGround>()
  private tiles = new Map<string, Promise<Float32Array | null>>()
  private timer?: ReturnType<typeof setTimeout>
  private closed = false
  /** When the oldest fill not yet drawn was made. */
  private since?: number

  constructor(private map: LibreMap, private sourceId: string, private read: TileSource = readPublished) {
    map.on('idle', this.settled)
  }

  /** The ground a model was built on, read from the bare DEM; undefined until `add` has read it. */
  own(key: string): ModelGround | undefined { return this.owns.get(key) }

  /** Fill the ground under a model, once; resolves when its ground is known. Without the DEM it stands on the terrain as it is. */
  add(key: string, model: Standing): Promise<void> {
    let found = this.standing.get(key)
    if (!found) {
      found = standOn(model, this.source).then(({ own, fill }) => {
        this.owns.set(key, own)
        if (!fill || this.closed) return
        fills.set(key, fill)
        for (const id of tilesUnder(fill)) if (served.has(keyOf(id))) stale.set(keyOf(id), id)
        this.since ??= performance.now()
        clearTimeout(this.timer)
        this.timer = setTimeout(this.refresh, Math.max(0, Math.min(GATHER, this.since + GATHER_MOST - performance.now())))
      }).catch(error => {
        this.standing.delete(key)
        console.warn('Ground under a model:', error)
      })
      this.standing.set(key, found)
    }
    return found
  }

  /** A tile changed while out of view is read again once the map comes to rest on it. */
  private settled = () => { if (this.timer === undefined) this.refresh() }

  /** Read changed tiles again. Only those in view are; the rest stay stale until the map next settles on them. */
  private refresh = () => {
    clearTimeout(this.timer)
    this.timer = this.since = undefined
    if (stale.size && this.map.getSource(this.sourceId)) this.map.refreshTiles(this.sourceId, [...stale.values()])
  }

  private source: TileSource = (z, x, y) => {
    const key = keyOf({ z, x, y })
    let tile = this.tiles.get(key)
    if (tile) { // the least recently read goes first
      this.tiles.delete(key)
      this.tiles.set(key, tile)
    } else {
      tile = this.read(z, x, y).catch(error => { this.tiles.delete(key); throw error })
      this.tiles.set(key, tile)
      if (this.tiles.size > KEPT_TILES) this.tiles.delete(this.tiles.keys().next().value!)
    }
    return tile
  }

  remove() {
    this.closed = true
    clearTimeout(this.timer)
    this.map.off('idle', this.settled)
    // The next map on the page may show another version of the same model.
    for (const key of this.standing.keys()) fills.delete(key)
    served.clear()
    stale.clear()
  }
}
