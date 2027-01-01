/** The standalone viewer: one model, from dropped files, `?model=<url>` or `?pr=<number>`, alone or on the website's map. */
import * as maplibregl from 'maplibre-gl'
import '@google/model-viewer'
import type { ModelViewerElement } from '@google/model-viewer'
import type { CatalogLandmark } from '../src/catalog'
import { bakePlacement, glbBounds } from '../src/glb'
import { inspectGlb } from '../src/model-info'
import { osmRef, placementBounds } from '../src/placement'
import type { Asset } from '../src/release'
import { hydrateIcons } from './icons'
import { addLandmarkLayers, MAP_OPTIONS, setMapNight, setMapWorker, watchMap } from './landmark-map'
import { reflectSky } from './metal'
import { lightPreview, nightGlb } from './night-model'
import { terrainPatch, withTerrain } from './terrain-patch'
import { commitFile, commitModelQuery, modelName, pairFiles, pullChanges, readLandmarkLink, readModelLink, readPlacement, readPullLink, REPO } from './viewer-source'

type Lod = 'low' | 'detail'
type Level = { bytes: Uint8Array; radius: number; triangles: number; stats: string; base?: string }
type Levels = Partial<Record<Lod, Level>>
/** A landmark, and where its commit keeps the outlines of the buildings it replaces. */
type Placed = { landmark: CatalogLandmark; footprints?: string }
/** A model a pull request changes, and the landmark that places it, if there is one at its commit. */
type PullEntry = { key: string; name: string; model: string; landmark?: string }
type Pull = { pr: number; commit: string; entries: PullEntry[]; loaded: Map<string, Promise<Loaded>> }
/** One model as loaded: its LODs, its placement if it has one, and what went wrong on the way. */
type Loaded = { name: string; levels: Levels; placed?: Placed; problems: string[] }
/** A model on the map: what the map draws, and the object URLs of the LODs it has been given. */
type OnMap = { asset: Asset; levels: Levels; urls: Partial<Record<Lod, string>> }
type MapView = { map: maplibregl.Map; layers?: ReturnType<typeof addLandmarkLayers>; items: OnMap[] }

hydrateIcons()
const $ = <T extends HTMLElement = HTMLElement>(id: string) => document.getElementById(id) as T
const viewer = $<ModelViewerElement>('viewer')
const fileInput = $<HTMLInputElement>('file')
const lodButtons = [...document.querySelectorAll<HTMLButtonElement>('#lod-control button')]
const viewButtons = [...document.querySelectorAll<HTMLButtonElement>('#view-control button')]
const START_ORBIT = viewer.cameraOrbit
const pick = $<HTMLSelectElement>('pick')

let dark = document.documentElement.dataset.theme === 'dark'
let levels: Levels = {}
let placed: Placed | undefined
// A pull request's models shown together on the map, in place of one model.
let group: Loaded[] | undefined
let view: 'model' | 'map' = 'model'
let mapView: MapView | undefined
// The model view's camera is set when a model is first drawn there, then left alone.
let framed = false
// What went wrong with the files, and with drawing them. Each is cleared on its own, so neither hides the other.
const notices = { files: '', drawing: '' }
let lod: Lod = 'detail'
let objectUrl: string | undefined
// Only the newest file or link may draw; a slower, older one is dropped.
let request = 0
// Only the newest draw of the model view may set its file.
let drawing = 0
// Each LOD stood on its landmark's terrain, once.
const grounded = new WeakMap<Level, Promise<Uint8Array>>()
// The pull request being looked through, read from GitHub once per visit.
let pull: Pull | undefined
/** The picker's value for all of a pull request's models at once. */
const ALL = ' all'
setMapWorker(path => new URL(path, document.baseURI).href)

/** Read a model, turned and scaled as its placement is on the map, where its light comes from. */
function readLevel(file: Uint8Array, landmark?: CatalogLandmark, base?: string): Level {
  const bytes = bakePlacement(file, { bearing: landmark?.bearing, scale: landmark?.scale })
  const { triangles } = inspectGlb(bytes)
  const bounds = glbBounds(bytes)
  const height = bounds.height.toLocaleString(undefined, { maximumFractionDigits: 1 })
  // The file's own size, as the budget and the contact sheets count it.
  return { bytes, radius: bounds.radius, triangles, base, stats: `${triangles.toLocaleString()} triangles · ${Math.round(file.length / 1024).toLocaleString()} KB · ${height} m` }
}

function notify(kind: keyof typeof notices, text: string) {
  notices[kind] = text
  $('notice').textContent = Object.values(notices).filter(Boolean).join(' ')
}
const message = (err: unknown) => err instanceof Error ? err.message : String(err)

function fail(err: unknown) {
  $('model-status').textContent = ''
  notify('files', message(err))
  $('start').hidden = !!(levels.low ?? levels.detail)
}

/** Draw the chosen view, LOD and light. Each view's camera stays put. */
function draw() {
  const level = levels[lod]
  if (!group && !level) return
  lodButtons.forEach(b => b.setAttribute('aria-checked', String(b.dataset.lod === lod)))
  viewButtons.forEach(b => b.setAttribute('aria-checked', String(b.dataset.view === view)))
  $('stats').textContent = group ? groupStats(group) : level!.stats
  viewer.hidden = view === 'map'
  $('map').hidden = view === 'model'
  $('hint').hidden = view === 'map'
  $('floor').hidden = true
  if (view === 'map') void drawMap()
  else if (level) void drawModel(level)
}

/** How many models a group has, and how many triangles they draw at the chosen LOD. */
function groupStats(items: Loaded[]) {
  const triangles = items.reduce((sum, i) => sum + ((i.levels[lod] ?? i.levels.low ?? i.levels.detail)?.triangles ?? 0), 0)
  return `${items.length} models · ${triangles.toLocaleString()} triangles`
}

/** The model stood whole on the map's terrain, the ground round it drawn, as the map places it. */
function groundedBytes(level: Level, landmark: CatalogLandmark): Promise<Uint8Array> {
  let found = grounded.get(level)
  if (!found) {
    found = terrainPatch(level.bytes, landmark).then(patch => withTerrain(level.bytes, patch))
    grounded.set(level, found)
    found.catch(() => grounded.delete(level))
  }
  return found
}

async function drawModel(level: Level) {
  const current = ++drawing
  $('model-status').textContent = placed ? 'Loading terrain…' : 'Loading 3D model…'
  let bytes = level.bytes
  if (placed) {
    try {
      bytes = await groundedBytes(level, placed.landmark)
    } catch (err) {
      notify('drawing', `The terrain could not load, so the model is drawn alone: ${message(err)}`)
    }
    if (current !== drawing || levels[lod] !== level || view !== 'model') return
  }
  let night = dark
  if (dark) {
    try {
      bytes = nightGlb(bytes, level.base)
    } catch (err) {
      night = false
      notify('drawing', `Night lighting could not be drawn: ${message(err)}`)
    }
  }
  if (!framed) {
    framed = true
    viewer.cameraOrbit = START_ORBIT
    viewer.cameraTarget = 'auto auto auto'
    viewer.fieldOfView = 'auto'
  } else if (viewer.loaded) {
    viewer.cameraOrbit = viewer.getCameraOrbit().toString()
    viewer.cameraTarget = viewer.getCameraTarget().toString()
    viewer.fieldOfView = `${viewer.getFieldOfView()}deg`
  }
  lightPreview(viewer, night)
  $('model-status').textContent = 'Loading 3D model…'
  if (objectUrl) URL.revokeObjectURL(objectUrl)
  objectUrl = URL.createObjectURL(new Blob([bytes as BlobPart], { type: 'model/gltf-binary' }))
  viewer.src = objectUrl
}

/** The landmark as the map's code takes one, with the LOD it should draw as its only one. */
function mapAsset({ landmark: l }: Placed, from: Levels, replacementFootprint?: Asset['replacementFootprint']): Asset {
  const [osm = null, ...additionalOsm] = (l.replaces ?? []).map(osmRef)
  const radius = Math.max(from.low?.radius ?? 0, from.detail?.radius ?? 0)
  // Only what the map reads: the rest of a published asset describes its release.
  return {
    id: l.id, name: l.name, anchor: [l.lng, l.lat], elevation: l.elevation, minZoom: 0, osm, additionalOsm,
    bounds: placementBounds(l.lng, l.lat, radius), replacementFootprint,
  } as Asset
}

/** The outlines of the buildings the landmark replaces, at its commit. Without them the map uses the website's, if it has them. */
async function readFootprint({ landmark, footprints }: Placed): Promise<Asset['replacementFootprint']> {
  if (!footprints || !landmark.replaces?.length) return undefined
  const response = await fetch(footprints)
  if (!response.ok) throw new Error(`HTTP ${response.status}`)
  const coordinates = (await response.json()).assets?.[landmark.id]
  return coordinates && { type: 'MultiPolygon', coordinates }
}

function closeMap() {
  if (!mapView) return
  const { map, layers, items } = mapView
  mapView = undefined
  // The layers hold their own listeners, buildings and GPU memory.
  if (layers) for (const layer of [layers.models, layers.decks]) map.removeLayer(layer.id)
  map.remove()
  for (const { urls } of items) for (const url of Object.values(urls)) URL.revokeObjectURL(url)
}

/** Give the map the chosen LOD. The website picks it by zoom; here it can be checked at any zoom. */
function updateMap(current: MapView) {
  if (!current.layers) return
  const assets = current.items.flatMap(item => {
    // A model with one LOD draws it whichever is chosen.
    const chosen: Lod = item.levels[lod] ? lod : item.levels.low ? 'low' : 'detail'
    const level = item.levels[chosen]
    if (!level) return []
    const url = item.urls[chosen] ??= URL.createObjectURL(new Blob([level.bytes as BlobPart], { type: 'model/gltf-binary' }))
    return [{ ...item.asset, lods: { low: { url } } } as Asset]
  })
  current.layers.models.setAssets(assets, group ? undefined : assets[0]?.id)
  setMapNight(current.map, current.layers, dark)
}

/** Frame every model of a group, seen from the south-east and above. */
function frameAll(map: maplibregl.Map, assets: Asset[]) {
  const [w, s, e, n] = assets.reduce(([w, s, e, n], { bounds: b }) =>
    [Math.min(w, b[0]), Math.min(s, b[1]), Math.max(e, b[2]), Math.max(n, b[3])], [Infinity, Infinity, -Infinity, -Infinity])
  map.fitBounds([[w, s], [e, n]], { padding: 60, pitch: 55, bearing: -25, maxZoom: 17.5, duration: 0 })
}

async function drawMap() {
  const shown = (group ?? [{ name: '', levels, placed, problems: [] }]).filter((i): i is Loaded & { placed: Placed } => !!i.placed)
  if (!shown.length) return
  if (mapView) {
    mapView.map.resize()
    updateMap(mapView)
    // Nothing may have changed, and then the map has no reason to draw and come to rest.
    mapView.map.triggerRepaint()
    return
  }
  $('model-status').textContent = 'Loading map…'
  let footprintMessage = ''
  const mapNotice = (text: string) => { if (mapView === current) notify('drawing', text || footprintMessage) }
  let current: MapView
  try {
    const map = new maplibregl.Map({ ...MAP_OPTIONS, container: 'map', center: [shown[0].placed.landmark.lng, shown[0].placed.landmark.lat] })
    current = mapView = { map, items: shown.map(i => ({ asset: mapAsset(i.placed, i.levels), levels: i.levels, urls: {} })) }
  } catch {
    $('model-status').textContent = 'The map needs WebGL support.'
    return
  }
  const { map } = current
  map.addControl(new maplibregl.AttributionControl({ compact: true }))
  map.addControl(new maplibregl.NavigationControl({ showCompass: true, visualizePitch: true }), 'top-right')
  const footprints = Promise.all(shown.map(i => readFootprint(i.placed).catch(err => {
    footprintMessage = `The outlines of the replaced buildings could not load, so some may show through the model: ${message(err)}`
    return undefined
  })))
  const watch = watchMap(map, text => mapNotice(text))
  map.on('load', async () => {
    const outlines = await footprints
    if (mapView !== current) return
    mapNotice(watch.status())
    current.items.forEach((item, k) => { item.asset = mapAsset(shown[k].placed, item.levels, outlines[k]) })
    // In a group, clicking a model opens it alone.
    const onSelect = group ? (asset: Asset) => openFromGroup(asset.id) : undefined
    current.layers = addLandmarkLayers(map, { assetUrl: url => url, onError: mapNotice, onDecks: watch.onDecks, onSelect })
    if (view === 'map') $('model-status').textContent = ''
    updateMap(current)
    if (group) frameAll(map, current.items.map(i => i.asset))
    else current.layers.models.focus(current.items[0].asset)
  })
  map.on('idle', () => {
    const asset = current.items[0].asset
    const floor = group || watch.terrainFailed() ? undefined : current.layers?.models.floor(asset.id)
    $('floor').hidden = view !== 'map' || floor === undefined
    if (floor === undefined) return
    const metres = (v: number) => `${v.toLocaleString(undefined, { maximumFractionDigits: 1 })} m`
    const elevation = asset.elevation ?? 0
    $('floor').textContent = `Floor (y = 0) at ${metres(floor)}: ${metres(floor - elevation)} from the terrain, ${metres(elevation)} elevation`
  })
}

function show(name: string, next: Levels, placement?: Placed, problems: string[] = []) {
  notify('files', problems.join(' '))
  notify('drawing', '')
  closeMap()
  group = undefined
  viewButtons.find(b => b.dataset.view === 'model')!.disabled = false
  viewButtons.find(b => b.dataset.view === 'model')!.title = ''
  levels = next
  placed = placement
  if (!placed) view = 'model'
  framed = false
  lod = next.detail ? 'detail' : 'low'
  $('name').textContent = placed?.landmark.name ?? name
  document.title = `${placed?.landmark.name ?? name} — Landmarks model viewer`
  $('lod-control').hidden = !(next.low && next.detail)
  $('view-control').hidden = false
  const mapButton = viewButtons.find(b => b.dataset.view === 'map')!
  mapButton.disabled = !placed
  mapButton.title = placed ? '' : 'The map needs the model\'s placement, catalog/landmarks/<id>.json'
  $('start').hidden = true
  draw()
}

/** A pull request's models together on the map, on its terrain; each can be opened alone. */
function showGroup(title: string, items: Loaded[], problems: string[]) {
  notify('files', problems.join(' '))
  notify('drawing', '')
  closeMap()
  group = items
  levels = {}
  placed = undefined
  view = 'map'
  lod = items.some(i => i.levels.detail) ? 'detail' : 'low'
  $('name').textContent = title
  document.title = `${title} — Landmarks model viewer`
  $('lod-control').hidden = !items.some(i => i.levels.low && i.levels.detail)
  $('view-control').hidden = false
  const [modelButton, mapButton] = ['model', 'map'].map(v => viewButtons.find(b => b.dataset.view === v)!)
  modelButton.disabled = true
  modelButton.title = 'Pick one model at the top, or click it on the map, to see it alone'
  mapButton.disabled = false
  mapButton.title = ''
  $('start').hidden = true
  draw()
}

async function openFiles(files: File[]) {
  const current = ++request
  notify('files', '')
  try {
    const { low, detail, placement } = pairFiles(files)
    const name = modelName((low ?? detail)!.name)
    const landmark = placement && readPlacement(JSON.parse(await placement.text()), name)
    const read = async (file?: File) => {
      if (!file) return undefined
      try {
        return readLevel(new Uint8Array(await file.arrayBuffer()), landmark)
      } catch (err) {
        throw new Error(`${file.name} could not be read: ${message(err)}`)
      }
    }
    const next = { low: await read(low), detail: await read(detail) }
    if (current !== request) return
    // The address no longer says what is shown, so don't let it be shared.
    history.replaceState(null, '', location.pathname)
    showPicker(undefined)
    show(name, next, landmark && { landmark })
  } catch (err) {
    if (current === request) fail(err)
  }
}

/** Load the model a link names, with its other LOD and its placement when there are any. */
async function loadLink(page: string): Promise<Loaded | undefined> {
    const link = readModelLink(page)
    if (!link) return undefined
    const get = async (url: string) => {
      const response = await fetch(url)
      if (response.status === 404) return undefined
      if (!response.ok) throw new Error(`HTTP ${response.status}`)
      return new Uint8Array(await response.arrayBuffer())
    }
    const name = modelName(new URL(link[link.named]).pathname)
    const getPlacement = async (): Promise<Placed | undefined> => {
      if (!link.placement) return undefined
      const { url, footprints, required } = link.placement
      const bytes = await get(url)
      if (!bytes && required) throw new Error('there is no such landmark beside the model.')
      return bytes && { landmark: readPlacement(JSON.parse(new TextDecoder().decode(bytes)), name), footprints }
    }
    const guessed = link.named === 'low' ? 'detail' : 'low'
    const [named, other, placement] = await Promise.allSettled([get(link[link.named]), get(link[guessed]), getPlacement()])
    if (named.status === 'rejected') throw new Error(`The model could not load: ${message(named.reason)}`)
    if (!named.value) throw new Error('The model could not load: there is no file at that link.')
    const placedAt = placement.status === 'fulfilled' ? placement.value : undefined
    const next: Levels = { [link.named]: readLevel(named.value, placedAt?.landmark, link[link.named]) }
    const problems: string[] = []
    if (placement.status === 'rejected') problems.push(`The placement could not load, so the model is drawn as authored: ${message(placement.reason)}`)
    // Most models have one LOD, so a missing file is normal; a failed one isn't.
    try {
      if (other.status === 'rejected') throw other.reason
      if (other.value) next[guessed] = readLevel(other.value, placedAt?.landmark, link[guessed])
    } catch (err) {
      problems.push(`The ${guessed === 'low' ? 'Low' : 'High'} LOD could not load: ${message(err)}`)
    }
    return { name, levels: next, placed: placedAt, problems }
}

async function openLink(page = location.href) {
  const current = ++request
  notify('files', '')
  try {
    if (!readModelLink(page)) return
    $('start').hidden = true
    $('model-status').textContent = 'Loading 3D model…'
    const loaded = await loadLink(page)
    if (current !== request || !loaded) return
    show(loaded.name, loaded.levels, loaded.placed, loaded.problems)
  } catch (err) {
    if (current === request) fail(err)
  }
}

/** Open a landmark named on its own, as main has it. The address stays short, so it keeps opening the newest. */
async function openLandmark(id: string) {
  const current = ++request
  notify('files', '')
  $('start').hidden = true
  $('model-status').textContent = 'Loading 3D model…'
  try {
    const response = await fetch(commitFile('main', `catalog/landmarks/${id}.json`))
    if (response.status === 404) throw new Error(`There is no landmark "${id}" in the catalog.`)
    if (!response.ok) throw new Error(`${id} could not load: HTTP ${response.status}`)
    const { model } = await response.json() as { model?: unknown }
    if (typeof model !== 'string' || !/^[a-z0-9]+(-[a-z0-9]+)*$/.test(model)) throw new Error(`${id} is not a valid catalog/landmarks entry.`)
    const loaded = await loadLink(`${location.origin}${location.pathname}?${commitModelQuery('main', model, id)}`)
    if (current !== request || !loaded) return
    show(loaded.name, loaded.levels, loaded.placed, loaded.problems)
  } catch (err) {
    if (current === request) fail(err)
  }
}

/** Read GitHub's API, which allows 60 requests an hour to each visitor who isn't signed in. */
async function github<T>(path: string): Promise<T> {
  const response = await fetch(`https://api.github.com/repos/${REPO}/${path}`, { headers: { Accept: 'application/vnd.github+json' } })
  if (response.ok) return response.json()
  if ((response.status === 403 || response.status === 429) && response.headers.get('x-ratelimit-remaining') === '0') {
    const reset = new Date(Number(response.headers.get('x-ratelimit-reset')) * 1000)
    throw new Error(`GitHub allows 60 requests an hour without signing in. Try again after ${reset.toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' })}, or use the links from \`bun run viewer-links\` in the pull request.`)
  }
  throw new Error(`GitHub answered HTTP ${response.status}.`)
}

/** A pull request's newest commit, and the models it changes there with their landmarks. */
async function readPull(pr: number): Promise<Pull> {
  const head = await github<{ head: { sha: string }; changed_files: number }>(`pulls/${pr}`).catch(err => {
    throw /HTTP 404/.test(message(err)) ? new Error(`There is no pull request #${pr} in ${REPO}.`) : err
  })
  const commit = head.head.sha
  // GitHub lists at most 3,000 files, 100 to a page.
  const pages = Math.min(30, Math.ceil(head.changed_files / 100))
  const files = (await Promise.all(Array.from({ length: pages }, (_, i) =>
    github<{ filename: string; status: string }[]>(`pulls/${pr}/files?per_page=100&page=${i + 1}`)))).flat()
  const { landmarks, models } = pullChanges(files)
  const placement = async (id: string) => {
    const response = await fetch(commitFile(commit, `catalog/landmarks/${id}.json`))
    if (response.status === 404) return undefined
    if (!response.ok) throw new Error(`${id} could not load: HTTP ${response.status}`)
    const l = await response.json() as { id?: unknown; name?: unknown; model?: unknown }
    if (typeof l.name !== 'string' || typeof l.model !== 'string' || !/^[a-z0-9]+(-[a-z0-9]+)*$/.test(l.model))
      throw new Error(`${id} is not a valid catalog/landmarks entry.`)
    return { key: id, name: l.name, model: l.model, landmark: id }
  }
  const placed = (await Promise.all(landmarks.map(placement))).filter(e => e !== undefined)
  const shown = new Set(placed.map(e => e.model))
  // A model whose placement didn't change: its landmark is most likely named after it. Without one, it is drawn as authored.
  const unplaced = await Promise.all(models.filter(m => !shown.has(m)).map(async m => (await placement(m)) ?? { key: m, name: m, model: m }))
  const entries = [...placed, ...unplaced].sort((a, b) => a.name.localeCompare(b.name))
  if (!entries.length) throw new Error(`Pull request #${pr} changes no models.`)
  return { pr, commit, entries, loaded: new Map() }
}

/** A pull request's model, loaded once per visit. */
function loadEntry(from: Pull, entry: PullEntry): Promise<Loaded> {
  let found = from.loaded.get(entry.key)
  if (!found) {
    const page = `${location.origin}${location.pathname}?${commitModelQuery(from.commit, entry.model, entry.landmark)}`
    found = loadLink(page).then(loaded => loaded!)
    from.loaded.set(entry.key, found)
    found.catch(() => from.loaded.delete(entry.key))
  }
  return found
}

/** Open one of a group's models alone, from the map. */
function openFromGroup(id: string) {
  if (!pull) return
  history.pushState(null, '', `?${new URLSearchParams({ pr: String(pull.pr), landmark: id })}`)
  void openPull(pull.pr, id)
}

function showPicker(current: Pull | undefined, key?: string) {
  pull = current
  $('pick-field').hidden = !current || current.entries.length < 2
  const all = current && current.entries.length > 1 ? [new Option(`All ${current.entries.length} models`, ALL, false, key === ALL)] : []
  pick.replaceChildren(...all, ...(current?.entries ?? []).map(e => new Option(e.name, e.key, false, e.key === key)))
}

async function openPull(pr: number, key?: string) {
  const current = ++request
  notify('files', '')
  $('start').hidden = true
  try {
    if (pull?.pr !== pr) {
      $('model-status').textContent = `Reading pull request #${pr}…`
      const read = await readPull(pr)
      if (current !== request) return
      pull = read
    }
    const from = pull
    const entry = from.entries.find(e => e.key === key || e.landmark === key || e.model === key)
    // The address names the pull request, not its commit, so a shared one opens the newest push.
    if (!entry && from.entries.length > 1) {
      showPicker(from, ALL)
      history.replaceState(null, '', `?${new URLSearchParams({ pr: String(pr) })}`)
      let done = 0
      $('model-status').textContent = `Loading ${from.entries.length} models…`
      const results = await Promise.allSettled(from.entries.map(e => loadEntry(from, e).finally(() => {
        if (current === request) $('model-status').textContent = `Loading models… ${++done} of ${from.entries.length}`
      })))
      if (current !== request) return
      const items: Loaded[] = [], problems: string[] = []
      results.forEach((r, k) => {
        const name = from.entries[k].name
        if (r.status === 'rejected') problems.push(`${name} could not load: ${message(r.reason)}`)
        else if (!r.value.placed) problems.push(`${name} has no placement, so it isn't on the map; pick it at the top to see it alone.`)
        else items.push(r.value)
      })
      if (!items.length) throw new Error(problems.join(' ') || 'None of the models could load.')
      showGroup(`Pull request #${pr}`, items, problems)
      return
    }
    const chosen = entry ?? from.entries[0]
    showPicker(from, chosen.key)
    history.replaceState(null, '', `?${new URLSearchParams({ pr: String(pr), landmark: chosen.key })}`)
    $('model-status').textContent = 'Loading 3D model…'
    const loaded = await loadEntry(from, chosen)
    if (current !== request) return
    show(loaded.name, loaded.levels, loaded.placed, loaded.problems)
  } catch (err) {
    if (current === request) fail(err)
  }
}

/** Open what the address names: a pull request, a landmark, or a model link. */
function openPage() {
  try {
    const link = readPullLink(location.href)
    if (link) return void openPull(link.pr, link.landmark)
    const landmark = readLandmarkLink(location.href)
    if (landmark) {
      showPicker(undefined)
      return void openLandmark(landmark)
    }
  } catch (err) {
    return fail(err)
  }
  showPicker(undefined)
  void openLink()
}

function updateAppearance() {
  document.documentElement.dataset.theme = dark ? 'dark' : 'light'
  $('theme-toggle').setAttribute('aria-checked', String(dark))
  $('theme-toggle').title = dark ? 'Night: switch to day mode' : 'Day: switch to night mode'
  document.querySelector('meta[name="theme-color"]')?.setAttribute('content', dark ? '#110f0c' : '#f9f8f6')
}
$('theme-toggle').addEventListener('click', () => {
  dark = !dark
  try { localStorage.setItem('landmarks-theme', dark ? 'dark' : 'light') } catch {}
  updateAppearance()
  notify('drawing', '')
  draw()
})
lodButtons.forEach(button => button.addEventListener('click', () => { lod = button.dataset.lod as Lod; draw() }))
viewButtons.forEach(button => button.addEventListener('click', () => {
  view = button.dataset.view as typeof view
  $('model-status').textContent = ''
  draw()
}))
viewer.addEventListener('load', () => { reflectSky(viewer, dark); $('model-status').textContent = '' })
viewer.addEventListener('error', () => { $('model-status').textContent = 'The model could not be drawn.' })

$('open').addEventListener('click', () => fileInput.click())
fileInput.addEventListener('change', () => {
  const files = [...fileInput.files ?? []]
  // Cleared so that choosing the same file again, once it has changed, reopens it.
  fileInput.value = ''
  if (files.length) void openFiles(files)
})
document.addEventListener('dragover', event => { event.preventDefault(); document.body.classList.add('dropping') })
document.addEventListener('dragleave', event => { if (!event.relatedTarget) document.body.classList.remove('dropping') })
document.addEventListener('drop', event => {
  event.preventDefault()
  document.body.classList.remove('dropping')
  const files = [...event.dataTransfer?.files ?? []]
  if (files.length) void openFiles(files)
})
$('start').addEventListener('submit', event => {
  event.preventDefault()
  history.pushState(null, '', `?${new URLSearchParams({ model: $<HTMLInputElement>('url').value })}`)
  openPage()
})
pick.addEventListener('change', () => {
  if (!pull) return
  history.pushState(null, '', `?${new URLSearchParams(pick.value === ALL ? { pr: String(pull.pr) } : { pr: String(pull.pr), landmark: pick.value })}`)
  void openPull(pull.pr, pick.value)
})
// Back and forward change the link without loading the page again.
addEventListener('popstate', () => location.reload())

updateAppearance()
openPage()
