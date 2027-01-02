/** The standalone viewer: one model, from dropped files, `?model=<url>` or `?pr=<number>`, alone or on the website's map. */
import '@google/model-viewer'
import type { ModelViewerElement } from '@google/model-viewer'
import type { CatalogLandmark } from '../src/catalog'
import { bakePlacement, glbBounds } from '../src/glb'
import { inspectGlb } from '../src/model-info'
import { modelSize, type ModelSize } from '../src/model-size'
import { courses, lead, type Course } from '../src/motion'
import { placementBounds } from '../src/placement'
import type { Roadways } from '../src/roadways'
import { hydrateIcons, icon, typeIcon } from './icons'
import { LandmarkMap } from './landmark-map'
import type { MapLandmark } from './landmark-tiles'
import { reflectSky } from './metal'
import { lightPreview, nightGlb } from './night-model'
import { RidePlayer } from './ride-player'
import { terrainPatch, withTerrain, type TerrainPatch } from './terrain-patch'
import { aboutBlock, deckBlock, fileBlock, headline, modelBlock, placeBlock, sourceBlocks, statTiles, typeTitle } from './viewer-panel'
import { commitFile, commitModelQuery, modelName, pairFiles, pullChanges, readEntry, readModelLink, readPlacement, readPullLink, readRoadwayFile, readSharedView, REPO, type ModelEntry } from './viewer-source'

type Lod = 'low' | 'detail'
type Level = { bytes: Uint8Array; fileBytes: number; radius: number; height: number; triangles: number; animated: boolean; base?: string }
type Levels = Partial<Record<Lod, Level>>
/** A landmark as the catalog places it. */
type Placed = { landmark: CatalogLandmark }
/** A model a pull request changes, and the landmark that places it, if there is one at its commit. */
type PullEntry = { key: string; name: string; model: string; landmark?: string }
type Pull = { pr: number; commit: string; entries: PullEntry[]; loaded: Map<string, Promise<Loaded>> }
/** One model as loaded: its LODs, its placement if it has one, and what went wrong on the way. */
type Loaded = { name: string; levels: Levels; placed?: Placed; entry?: ModelEntry; roadway?: Roadways; problems: string[] }
type MapView = { map: LandmarkMap; items: (Loaded & { placed: Placed })[] }

hydrateIcons()
const $ = <T extends HTMLElement = HTMLElement>(id: string) => document.getElementById(id) as T
const viewer = $<ModelViewerElement>('viewer')
const fileInput = $<HTMLInputElement>('file')
const lodButtons = [...document.querySelectorAll<HTMLButtonElement>('#lod-control button')]
const viewButtons = [...document.querySelectorAll<HTMLButtonElement>('#view-control button')]
const page = document.querySelector<HTMLElement>('.model-page')!
const player = new RidePlayer($('player'), viewer)

let dark = document.documentElement.dataset.theme === 'dark'
let levels: Levels = {}
let placed: Placed | undefined
// What is known of the model beyond its files, for the panel.
let subject: Loaded | undefined
let grounding = true
// How far the terrain raises the model in what is drawn.
let lift = 0
// Where a shared link looks; only the first model shown takes it.
let shared = readSharedView(location.href)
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
// The ground under each LOD, read once.
const grounded = new WeakMap<Level, Promise<TerrainPatch>>()
// The pull request being looked through, read from GitHub once per visit.
let pull: Pull | undefined
let pullKey: string | undefined

/** Read a model, turned and scaled as its placement is on the map, where its light comes from. */
function readLevel(file: Uint8Array, landmark?: CatalogLandmark, base?: string): Level {
  const bytes = bakePlacement(file, { bearing: landmark?.bearing, scale: landmark?.scale })
  const { triangles, animations } = inspectGlb(bytes)
  const bounds = glbBounds(bytes)
  // The file's own size, as the budget and the contact sheets count it.
  return { bytes, fileBytes: file.length, radius: bounds.radius, height: bounds.height, triangles, animated: animations.some(a => a.durationSeconds), base }
}

function notify(kind: keyof typeof notices, text: string) {
  notices[kind] = text
  $('notice').textContent = Object.values(notices).filter(Boolean).join(' ')
}
const message = (err: unknown) => err instanceof Error ? err.message : String(err)

function fail(err: unknown) {
  $('model-status').textContent = ''
  notify('files', message(err))
  const shown = !!(levels.low ?? levels.detail) || !!group
  $('start').hidden = shown
  // With nothing to look at, the panel is there to say why.
  if (!shown) page.dataset.state = 'failed'
}

/** Draw the chosen view, LOD and light. Each view's camera stays put. */
function draw() {
  const level = levels[lod]
  if (!group && !level) return
  lodButtons.forEach(b => b.setAttribute('aria-checked', String(b.dataset.lod === lod)))
  viewButtons.forEach(b => b.setAttribute('aria-checked', String(b.dataset.view === view)))
  if (group) $('stats').textContent = groupStats(group)
  else describeFiles()
  viewer.hidden = view === 'map'
  $('map').hidden = view === 'model'
  $('tools').hidden = view === 'map'
  $('player').classList.toggle('on-map', view === 'map')
  if (view === 'map') drawMap()
  else if (level) void drawModel(level)
}

/** How many models a group has, and how many triangles they draw at the chosen LOD. */
function groupStats(items: Loaded[]) {
  const triangles = items.reduce((sum, i) => sum + ((i.levels[lod] ?? i.levels.low ?? i.levels.detail)?.triangles ?? 0), 0)
  return `${triangles.toLocaleString()} triangles`
}

/** The terrain under and round a model, and how it stands on it. */
function groundOf(level: Level, landmark: CatalogLandmark): Promise<TerrainPatch> {
  let found = grounded.get(level)
  if (!found) {
    found = terrainPatch(level.bytes, landmark)
    grounded.set(level, found)
    found.catch(() => grounded.delete(level))
  }
  return found
}

async function drawModel(level: Level) {
  const current = ++drawing
  const ground = placed && grounding
  $('model-status').textContent = ground ? 'Loading terrain…' : 'Loading 3D model…'
  let bytes = level.bytes, raised = 0
  if (ground) {
    try {
      const patch = await groundOf(level, placed!.landmark)
      bytes = withTerrain(level.bytes, patch)
      raised = patch.shift
    } catch (err) {
      notify('drawing', `The terrain could not load, so the model is drawn alone: ${message(err)}`)
    }
    if (current !== drawing || levels[lod] !== level || view !== 'model') return
  }
  lift = raised
  if (level.animated) player.setCourse(lead(courses(bytes)))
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
    const { target, distance } = framing()
    viewer.fieldOfView = `${FIELD}deg`
    viewer.cameraTarget = shared.target ?? target
    viewer.cameraOrbit = shared.orbit ?? `-35deg 68deg ${distance}`
    shared = {}
  } else if (viewer.loaded) {
    viewer.cameraOrbit = viewer.getCameraOrbit().toString()
    viewer.cameraTarget = viewer.getCameraTarget().toString()
    viewer.fieldOfView = `${viewer.getFieldOfView()}deg`
  }
  player.hold()
  lightPreview(viewer, night)
  $('model-status').textContent = 'Loading 3D model…'
  if (objectUrl) URL.revokeObjectURL(objectUrl)
  objectUrl = URL.createObjectURL(new Blob([bytes as BlobPart], { type: 'model/gltf-binary' }))
  viewer.src = objectUrl
}

const hashes = new WeakMap<Level, string>()
let hashed = 0
/** The landmark as the map takes one, with the chosen LOD as its only one. The website picks it by zoom; here it can be checked at any zoom. */
function onMap({ landmark: l }: Placed, from: Levels): MapLandmark | undefined {
  // A model with one LOD draws it whichever is chosen.
  const level = from[lod] ?? from.low ?? from.detail
  if (!level) return undefined
  // A name of its own for each file looked at: nothing here outlives the page.
  let hash = hashes.get(level)
  if (!hash) hashes.set(level, hash = (++hashed).toString(16).padStart(12, '0'))
  return {
    id: l.id, name: l.name, anchor: [l.lng, l.lat], bounds: placementBounds(l.lng, l.lat, level.radius), elevation: l.elevation, height: level.height, minZoom: 0, replaces: l.replaces ?? [],
    low: { hash, load: async () => new Response(level.bytes as BodyInit, { headers: { 'cache-control': 'no-store' } }) },
  }
}

function closeMap() {
  mapView?.map.destroy()
  mapView = undefined
}

const landmarksOf = ({ items }: MapView) => items.flatMap(i => onMap(i.placed, i.levels) ?? [])

function drawMap() {
  const items = (group ?? [{ name: '', levels, placed, problems: [] }]).filter((i): i is Loaded & { placed: Placed } => !!i.placed)
  if (!items.length) return
  $('model-status').textContent = ''
  if (mapView) {
    mapView.map.setNight(dark)
    mapView.map.setLandmarks(landmarksOf(mapView))
  } else {
    const first = items[0].placed.landmark
    const map = new LandmarkMap($('map'), {
      landmarks: items.flatMap(i => onMap(i.placed, i.levels) ?? []), center: [first.lng, first.lat], dark,
      // In a group, clicking a model opens it alone.
      ...(group ? { onSelect: openFromGroup } : {}),
      onStatus: text => notify('drawing', text),
    })
    mapView = { map, items }
    if (group) map.fit(landmarksOf(mapView).map(l => l.bounds), { pitch: 55, maxZoom: 17.5, seconds: 0 })
    else map.focus(first.id)
  }
}

/** The height of the model's y = 0, worked out as the map does. */
async function describeFloor(element: HTMLElement, level: Level, landmark: CatalogLandmark) {
  const metres = (v: number) => `${v.toLocaleString(undefined, { maximumFractionDigits: 1 })} m`
  const elevation = landmark.elevation ?? 0
  try {
    const { floor } = await groundOf(level, landmark)
    element.textContent = metres(floor)
    const parts = document.createElement('small')
    parts.className = 'kv-note'
    parts.textContent = elevation ? `${metres(floor - elevation)} from the terrain, ${metres(elevation)} elevation` : 'above sea level, from the terrain'
    element.append(parts)
  } catch { element.textContent = 'Unknown: the terrain could not load' }
}

const downloads = new WeakMap<Level, string>()
/** Both files, and which is drawn. */
function describeFiles() {
  const rows = (['low', 'detail'] as const).flatMap(key => {
    const level = levels[key]
    if (!level) return []
    let href = level.base ?? downloads.get(level)
    if (!href) downloads.set(level, href = URL.createObjectURL(new Blob([level.bytes as BlobPart], { type: 'model/gltf-binary' })))
    return [{ lod: key === 'low' ? 'Low' : 'High', triangles: level.triangles, bytes: level.fileBytes, name: `${subject!.name}${key === 'detail' ? '.detail' : ''}.glb`, href, shown: key === lod }]
  })
  $('files').replaceChildren(fileBlock(rows))
}

const sizes = new WeakMap<Level, ModelSize>()
function sizeOf(level: Level): ModelSize {
  let size = sizes.get(level)
  if (!size) sizes.set(level, size = modelSize(level.bytes))
  return size
}

const FIELD = 30
/** Where the camera looks and from how far, to fill the view with the model rather than with the terrain round it. */
function framing() {
  const { middle: [x, z], reach, height } = sizeOf(levels.detail ?? levels.low!)
  const narrow = Math.min(1, viewer.clientWidth / viewer.clientHeight || 1)
  // Clear of the player, and as far from the top edge, so the model stays in the middle.
  const free = Math.max(0.5, 1 - 2 * ($('player').offsetHeight + 16) / (viewer.clientHeight || 1))
  const distance = Math.hypot(reach, height / 2) / Math.sin(FIELD / 2 * Math.PI / 180) / Math.min(narrow, $('player').hidden ? 1 : free)
  return { target: `${x}m ${lift + height / 2}m ${z}m`, distance: `${Math.max(distance, 4)}m` }
}

/** Everything in the panel but the files, which change with the LOD. */
function describe({ name, entry, roadway, placed }: Loaded, course?: Course) {
  const level = levels.detail ?? levels.low!
  const size = sizeOf(level)
  const about = { type: entry?.type, size, course, entry, roadway }
  const files = document.createElement('div')
  files.id = 'files'
  const { photos, sources } = sourceBlocks(entry?.references ?? [])
  const place = placed && placeBlock(placed.landmark)
  $('eyebrow').replaceChildren(typeIcon(entry?.type), typeTitle(entry?.type))
  $('name').textContent = placed?.landmark.name ?? name
  $('stats').textContent = entry?.description ?? ''
  $('tiles').replaceChildren(...statTiles(headline(about)))
  $('about').replaceChildren(...[
    aboutBlock(about), roadway && deckBlock(roadway), photos, files, place?.element, entry && modelBlock(entry), sources,
  ].filter(block => !!block))
  if (place) void describeFloor(place.floor, level, placed!.landmark)
}

/** A pull request's models, to open one by one. */
function describeGroup(title: string, items: Loaded[]) {
  $('eyebrow').replaceChildren(icon('github'), title)
  $('name').textContent = `${items.length} models`
  $('tiles').replaceChildren()
  const list = document.createElement('div')
  list.className = 'group-list'
  list.replaceChildren(...items.map(item => {
    const button = document.createElement('button'), mark = document.createElement('span'), text = document.createElement('span')
    const label = document.createElement('span'), meta = document.createElement('span')
    button.type = 'button'
    button.className = 'result'
    mark.className = 'result-icon'
    mark.append(typeIcon(item.entry?.type))
    text.className = 'result-text'
    label.className = 'result-name'
    label.textContent = item.placed?.landmark.name ?? item.name
    meta.className = 'result-meta'
    const level = item.levels.detail ?? item.levels.low
    meta.textContent = `${typeTitle(item.entry?.type)} · ${level?.triangles.toLocaleString()} triangles`
    text.append(label, meta)
    button.append(mark, text)
    button.addEventListener('click', () => openFromGroup(item.placed!.landmark.id))
    return button
  }))
  $('about').replaceChildren(list)
}

function show(next: Loaded) {
  notify('files', next.problems.join(' '))
  notify('drawing', '')
  closeMap()
  group = undefined
  subject = next
  levels = next.levels
  placed = next.placed
  if (!placed) view = 'model'
  framed = false
  lod = levels.detail ? 'detail' : 'low'
  const title = placed?.landmark.name ?? next.name
  document.title = `${title} — Landmarks model viewer`
  const moving = levels.detail?.animated ? levels.detail : levels.low?.animated ? levels.low : undefined
  const course = moving && lead(courses(moving.bytes))
  // Shared links say where in the ride, before the first file is drawn.
  player.open(!!moving, course, shared)
  page.dataset.state = 'model'
  setControls({ model: true, map: !!placed, lods: !!(levels.low && levels.detail) })
  $('ground').hidden = !placed
  describe(next, course)
  document.querySelector('.viewer-panel')!.scrollTop = 0
  draw()
}

/** Which views and LODs there are to choose from. */
function setControls({ model, map, lods }: { model: boolean; map: boolean; lods: boolean }) {
  const [modelButton, mapButton] = ['model', 'map'].map(v => viewButtons.find(b => b.dataset.view === v)!)
  modelButton.disabled = !model
  modelButton.title = model ? '' : 'Choose one model to see it alone'
  mapButton.disabled = !map
  mapButton.title = map ? '' : 'The map needs the model\'s placement, catalog/landmarks/<id>.json'
  $('view-control').hidden = false
  $('lod-control').hidden = !lods
  // Files from this device have no address to share.
  $('share').hidden = !location.search
  $('start').hidden = true
}

/** A pull request's models together on the map, on its terrain; each can be opened alone. */
function showGroup(title: string, items: Loaded[], problems: string[]) {
  notify('files', problems.join(' '))
  notify('drawing', '')
  closeMap()
  group = items
  levels = {}
  placed = subject = undefined
  view = 'map'
  lod = items.some(i => i.levels.detail) ? 'detail' : 'low'
  document.title = `${title} — Landmarks model viewer`
  player.open(false, undefined)
  page.dataset.state = 'group'
  setControls({ model: false, map: true, lods: items.some(i => i.levels.low && i.levels.detail) })
  describeGroup(title, items)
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
    showPull(undefined)
    show({ name, levels: next, placed: landmark && { landmark }, problems: [] })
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
      const { url, required } = link.placement
      const bytes = await get(url)
      if (!bytes && required) throw new Error('there is no such landmark beside the model.')
      return bytes && { landmark: readPlacement(JSON.parse(new TextDecoder().decode(bytes)), name) }
    }
    /** Catalog files beside the model say more about it. The model is worth looking at without them. */
    const beside = async <T>(path: string, read: (value: unknown) => T): Promise<T | undefined> => {
      const root = link.placement && /^(.*\/)catalog\/landmarks\/([^/]+)\.json(.*)$/.exec(link.placement.url)
      if (!root) return undefined
      try {
        const bytes = await get(`${root[1]}catalog/${path.replace('<landmark>', root[2])}.json${root[3]}`)
        return bytes && read(JSON.parse(new TextDecoder().decode(bytes)))
      } catch { return undefined }
    }
    const guessed = link.named === 'low' ? 'detail' : 'low'
    const about = beside(`models/${name}`, readEntry)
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
    const entry = await about
    const roadway = placedAt && entry?.type === 'bridge' ? await beside('roadways/<landmark>', readRoadwayFile) : undefined
    return { name, levels: next, placed: placedAt, entry, roadway, problems }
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
    show(loaded)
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

/** The way between a pull request's models. */
function showPull(current: Pull | undefined, key?: string) {
  pull = current
  pullKey = key
  $('group-nav').hidden = !current || !key || current.entries.length < 2
  $('group-back').querySelector('span')!.textContent = `All ${current?.entries.length} models`
}
function step(by: number) {
  if (!pull || !pullKey || pull.entries.length < 2) return
  const at = pull.entries.findIndex(e => e.key === pullKey)
  openFromGroup(pull.entries[(at + by + pull.entries.length) % pull.entries.length].key)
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
      showPull(from)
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
        else if (!r.value.placed) problems.push(`${name} has no placement, so it isn't on the map.`)
        else items.push(r.value)
      })
      if (!items.length) throw new Error(problems.join(' ') || 'None of the models could load.')
      showGroup(`Pull request #${pr}`, items, problems)
      return
    }
    const chosen = entry ?? from.entries[0]
    showPull(from, chosen.key)
    history.replaceState(null, '', `?${new URLSearchParams({ pr: String(pr), landmark: chosen.key })}`)
    $('model-status').textContent = 'Loading 3D model…'
    const loaded = await loadEntry(from, chosen)
    if (current !== request) return
    show(loaded)
  } catch (err) {
    if (current === request) fail(err)
  }
}

/** Open what the address names: a pull request, or a model link. */
function openPage() {
  try {
    const link = readPullLink(location.href)
    if (link) return void openPull(link.pr, link.landmark)
  } catch (err) {
    return fail(err)
  }
  showPull(undefined)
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
viewer.addEventListener('load', () => { reflectSky(viewer, dark); $('model-status').textContent = ''; player.loaded() })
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
$('group-back').addEventListener('click', () => {
  if (!pull) return
  history.pushState(null, '', `?${new URLSearchParams({ pr: String(pull.pr) })}`)
  void openPull(pull.pr)
})
$('group-previous').addEventListener('click', () => step(-1))
$('group-next').addEventListener('click', () => step(1))

$('zoom-in').addEventListener('click', () => viewer.zoom(3))
$('zoom-out').addEventListener('click', () => viewer.zoom(-3))
/** Look at the whole model from a side; the ride goes on by itself. */
function frame(side: string) {
  player.follow(false, false)
  const { target, distance } = framing()
  viewer.fieldOfView = `${FIELD}deg`
  viewer.cameraTarget = target
  viewer.cameraOrbit = `${side} ${distance}`
}
$('fit').addEventListener('click', () => frame('-35deg 68deg'))
$('top').addEventListener('click', () => frame('0deg 0deg'))
$('ground').addEventListener('click', () => {
  grounding = !grounding
  $('ground').setAttribute('aria-pressed', String(grounding))
  draw()
})
$('share').addEventListener('click', async () => {
  const link = new URL(location.href)
  for (const key of ['t', 'follow', 'orbit', 'target']) link.searchParams.delete(key)
  if (view === 'model' && viewer.loaded) {
    const { theta, phi, radius } = viewer.getCameraOrbit(), { x, y, z } = viewer.getCameraTarget()
    const numbers = (...values: number[]) => values.map(v => String(+v.toFixed(1))).join()
    if (player.time !== undefined) link.searchParams.set('t', player.time.toFixed(1))
    if (player.rides) link.searchParams.set('follow', '')
    link.searchParams.set('orbit', numbers(theta * 180 / Math.PI, phi * 180 / Math.PI, radius))
    if (!player.rides) link.searchParams.set('target', numbers(x, y, z))
  }
  try {
    await navigator.clipboard.writeText(link.href)
    $('share').classList.add('done')
    $('share').title = 'Link copied'
    setTimeout(() => { $('share').classList.remove('done'); $('share').title = 'Copy a link to this view' }, 1500)
  } catch { prompt('Link to this view', link.href) }
})
document.addEventListener('keydown', event => {
  const target = event.target as HTMLElement
  if (event.ctrlKey || event.metaKey || event.altKey || target.closest('input, select, textarea, summary')) return
  if (event.code === 'Space' && !$('player').hidden && view === 'model' && !target.closest('button, a')) { event.preventDefault(); player.toggle() }
  // Over the model and the map, the arrows turn the camera.
  if (target.closest('model-viewer, #map, .segmented')) return
  if (event.key === 'ArrowLeft') step(-1)
  if (event.key === 'ArrowRight') step(1)
})
// Back and forward change the link without loading the page again.
addEventListener('popstate', () => location.reload())

updateAppearance()
openPage()
