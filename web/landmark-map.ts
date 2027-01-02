/** The website's map, as both the collection page and the standalone viewer draw it: Ressel, with this site's landmarks. */
import { icon } from './icons'
import { landmarkServer, type MapLandmark } from './landmark-tiles'
import { covers, modelTriangles } from './map-pick'
import { loadRessel, TILES, type CameraState, type Credit, type Insets, type Look, type MapRequest, type Overlay, type Position, type ResselMap, type Screen } from './ressel'
import { terrainPatch, toLngLat } from './terrain-patch'

/** From here in the engine draws buildings and landmarks at full height; from a level further out they lie flat. Until then landmarks are points, gathered where they are close. */
const MODEL_ZOOM = 15
const VIEW = { pitch: 60, bearing: -25 }
const reducedMotion = () => matchMedia('(prefers-reduced-motion: reduce)').matches

/** Names of shops and the like would hide the models; those that help to find one's way stay. */
const QUIET = Object.fromEntries(['food', 'shops', 'health', 'education', 'lodging', 'civic', 'other'].map(group => [group, false]))
// One light and one season, so that a model looks the same whenever it is looked at.
const look = (dark: boolean): Look => ({ theme: 'charlotte', dark, light: null, seasons: false, show: { names: QUIET } })

/** Markers use the interface's primary colour: brown-gold by day, brighter gold at night. */
const markerColors = (dark: boolean) => dark ? { fill: '#c69853', ink: '#1a140c', line: '#110f0c' } : { fill: '#896734', ink: '#fdfaf4', line: '#fdfcfa' }
const clusterLook = (dark: boolean) => {
  const { fill, ink, line } = markerColors(dark), size = (one: number, few: number, more: number, most: number) =>
    ['case', ['has', 'point_count'], ['step', ['get', 'point_count'], few, 20, more, 70, most], one]
  return {
    slot: 'label', key: 'id', zooms: [0, MODEL_ZOOM], cluster: { radius: 48, maxZoom: MODEL_ZOOM - 1 },
    circles: { color: fill, edge: line, edgeWidth: 2, radius: size(7, 18, 24, 31) },
    points: { label: ['case', ['has', 'point_count'], ['to-string', ['get', 'point_count']], ''], whenCrowded: 'show', through: true },
    text: { size: 12, color: ink, halo: fill, haloWidth: 0 },
  }
}
/** Points of landmarks whose models start later than the rest, until they do. */
const lateLook = (dark: boolean, until: number) => {
  const { fill, line } = markerColors(dark)
  return { slot: 'label', key: 'id', zooms: [MODEL_ZOOM, until], circles: { color: fill, edge: line, edgeWidth: 2, radius: 4 } }
}

const OUTAGE = 'Some of the map could not load. You can still browse the collection and preview models.'

export type LandmarkMapOptions = {
  landmarks: MapLandmark[]
  center: [number, number]
  dark: boolean
  /** Whether landmarks show as points from afar. */
  points?: boolean
  onSelect?: (id: string) => void
  onMove?: (camera: CameraState) => void
  /** What could not load, or nothing once it has. */
  onStatus: (message: string, error?: Error) => void
}

export class LandmarkMap {
  private engine?: ResselMap
  private canvas?: HTMLCanvasElement
  private readonly credits = document.createElement('details')
  private readonly compass = button('navigation', 'Reset bearing to north', () => void this.engine?.camera.ease({ bearing: 0 }, { seconds: reducedMotion() ? 0 : 0.5 }))
  private readonly controls = document.createElement('div')
  private landmarks: MapLandmark[]
  private shown: ReadonlySet<string> | undefined
  private camera: CameraState
  private covered: Insets = {}
  private dark: boolean
  private markers: { overlay: Overlay; look: (dark: boolean) => object; of: (l: MapLandmark) => boolean }[] = []
  /** Only the newest opening may become the map. */
  private opening = 0
  private tap = 0
  /** A view to frame that was asked for before the map was there. */
  private framing?: () => void
  /** Models' triangles and floors, for taps, by file. */
  private readonly models = new Map<string, Promise<{ triangles: Float32Array; floor: number }>>()

  constructor(private readonly container: HTMLElement, private readonly options: LandmarkMapOptions) {
    this.landmarks = options.landmarks
    this.dark = options.dark
    this.camera = { center: { lon: options.center[0], lat: options.center[1] }, zoom: 16.5, ...VIEW }
    this.controls.className = 'map-controls'
    this.controls.append(
      button('plus', 'Zoom in', () => void this.engine?.camera.step({ zoom: 1 })),
      button('minus', 'Zoom out', () => void this.engine?.camera.step({ zoom: -1 })), this.compass)
    this.credits.className = 'map-credits'
    container.append(this.controls, this.credits)
    void this.open()
  }

  /** Open the engine on the landmarks as they are now, where the camera is. */
  private async open() {
    const turn = ++this.opening
    this.close()
    const canvas = document.createElement('canvas')
    canvas.setAttribute('aria-label', this.container.getAttribute('aria-label') ?? 'Map')
    this.container.prepend(canvas)
    this.canvas = canvas
    const own = landmarkServer(this.landmarks)
    try {
      const { Ressel } = await loadRessel()
      if (turn !== this.opening) return
      const engine = await Ressel.open(canvas, {
        tiles: TILES, camera: this.camera, look: look(this.dark), language: ['en', 'local'], pins: false,
        fetch: (request: MapRequest) => own(request.url, request.signal) ??
          fetch(request.url, { headers: request.headers, signal: request.signal, priority: request.priority, cache: request.fresh ? 'no-cache' : 'default' }),
      })
      if (turn !== this.opening) { engine.destroy(); return }
      this.engine = engine
      // For tools/demo-shot.mjs, which drives the camera of a local build.
      if (['localhost', '127.0.0.1'].includes(location.hostname)) (window as { __landmarksMap?: ResselMap }).__landmarksMap = engine
      engine.camera.setLimits({ maxPitch: 80, maxZoom: 20 })
      engine.camera.setCovered(this.covered)
      // The camera, colours and points may have been asked for while it opened.
      engine.camera.jump(this.camera)
      void engine.setLook(look(this.dark))
      this.listen(engine)
      if (this.options.points) this.addMarkers(engine)
      this.turned(engine.camera.state)
      this.credit(engine.credits())
      this.framing?.()
      this.framing = undefined
    } catch (error) {
      if (turn !== this.opening) return
      console.error('Map:', error)
      this.options.onStatus('The map could not start. It needs WebGL and a connection. You can still browse the collection and preview models.', error as Error)
    }
  }

  private listen(engine: ResselMap) {
    let failed = false
    engine.on('camera', ({ camera }) => { this.camera = camera; this.turned(camera); this.options.onMove?.(camera) })
    engine.on('credits', ({ credits }) => this.credit(credits))
    engine.on('error', ({ error }) => { failed = true; console.error(error); this.options.onStatus(OUTAGE, error) })
    engine.on('status', ({ failing }) => {
      failed = failing > 0
      // The map can be used as soon as some of it is there; the rest comes in by itself.
      if (failed) this.options.onStatus(OUTAGE); else if (engine.stats?.tiles) this.options.onStatus('')
    })
    engine.on('settled', () => { if (!failed) this.options.onStatus('') })
    if (this.options.onSelect) engine.on('tap', ({ screen }) => void this.pick(engine, screen))
  }

  private addMarkers(engine: ResselMap) {
    const late = [...new Set(this.landmarks.map(l => l.minZoom).filter(zoom => zoom > MODEL_ZOOM))]
    this.markers = [
      { name: 'landmarks', look: clusterLook, of: () => true },
      ...late.map(zoom => ({ name: `landmarks from ${zoom}`, look: (dark: boolean) => lateLook(dark, zoom), of: (l: MapLandmark) => l.minZoom === zoom })),
    ].map(({ name, ...rest }) => {
      const overlay = engine.overlay(name, rest.look(this.dark))
      overlay.on('tap', event => {
        event.stop()
        // The engine's own tap follows, and must not pick a model behind the point.
        this.tap++
        const group = overlay.group(event.hit.key)
        if (!group) { this.options.onSelect?.(event.hit.key); return }
        void engine.camera.fly({ center: event.hit.at, zoom: group.splitsAt, pitch: group.splitsAt >= MODEL_ZOOM ? VIEW.pitch : 0 }, { seconds: reducedMotion() ? 0 : 0.65 })
      })
      overlay.on('enter', () => { this.canvas!.style.cursor = 'pointer' })
      overlay.on('leave', () => { this.canvas!.style.cursor = '' })
      return { overlay, ...rest }
    })
    this.placeMarkers()
  }

  private placeMarkers() {
    for (const { overlay, of } of this.markers) overlay.set({
      type: 'FeatureCollection',
      features: this.landmarks.filter(l => of(l) && (!this.shown || this.shown.has(l.id)))
        .map(l => ({ type: 'Feature', geometry: { type: 'Point', coordinates: l.anchor }, properties: { id: l.id, name: l.name } })),
    })
  }

  /** Show only these as points, or all. Their models stay, like the city around them. */
  setShown(ids?: ReadonlySet<string>) {
    this.shown = ids
    this.placeMarkers()
  }

  /** Draw other landmarks. The engine reads each once, so it is opened again, where the camera is. */
  setLandmarks(landmarks: MapLandmark[]) {
    const key = (list: MapLandmark[]) => list.map(l => `${l.id} ${l.low.hash} ${l.detail?.hash}`).sort().join()
    const same = key(landmarks) === key(this.landmarks)
    this.landmarks = landmarks
    if (!same) void this.open()
  }

  setNight(dark: boolean) {
    this.dark = dark
    void this.engine?.setLook(look(dark))
    for (const marker of this.markers) marker.overlay.setLook(marker.look(dark))
  }

  setCovered(covered: Insets) {
    this.covered = covered
    this.engine?.camera.setCovered(covered)
  }

  go(camera: CameraState, seconds?: number) {
    this.camera = camera
    this.framing = undefined
    void this.engine?.camera.fly(camera, reducedMotion() ? { seconds: 0 } : { seconds })
  }

  /** Bring one landmark into view, as near as its size allows. */
  focus(id: string) {
    const landmark = this.landmarks.find(l => l.id === id)
    if (!landmark) return
    const { anchor: [lon, lat], bounds: [west, south, east, north] } = landmark
    const metres = 40_075_016.686 * Math.cos(lat * Math.PI / 180)
    const extent = Math.max((east - west) / 360 * metres, (north - south) / 360 * 40_075_016.686, landmark.height ?? 0, 30)
    const pixels = Math.min(this.container.clientWidth, this.container.clientHeight) * 0.5
    // A little past where its point gives way to its model, so the two don't overlap.
    const zoom = Math.max(MODEL_ZOOM + 0.1, landmark.minZoom + 0.1, Math.min(18, Math.log2(metres / 512 * pixels / extent)))
    this.go({ center: { lon, lat }, zoom, ...VIEW })
  }

  /** Frame all of these places. */
  fit(bounds: readonly [number, number, number, number][], { pitch = 0, maxZoom = 15, seconds = 0.9 } = {}) {
    if (!bounds.length) return
    const [west, south, east, north] = bounds.reduce(([w, s, e, n], b) => [Math.min(w, b[0]), Math.min(s, b[1]), Math.max(e, b[2]), Math.max(n, b[3])])
    // Two ends of the world don't fit on one side of the globe: show the side with the most.
    if (east - west > 180) {
      const places = bounds.map(b => [(b[0] + b[2]) / 2, (b[1] + b[3]) / 2]), middle = (k: number) => places.map(p => p[k]).sort((a, b) => a - b)[places.length >> 1]
      this.go({ center: { lon: middle(0), lat: middle(1) }, zoom: this.worldZoom(), pitch: 0, bearing: 0 }, seconds)
      return
    }
    const frame = () => void this.engine?.camera.show({ west, south, east, north }, { margin: 50, pitch, bearing: pitch ? VIEW.bearing : 0, maxZoom, seconds: reducedMotion() ? 0 : seconds })
    if (this.engine) frame(); else this.framing = frame
  }

  /** The globe whole in the part of the map that nothing covers, and no larger than it needs to be. */
  private worldZoom() {
    const { top = 0, bottom = 0, left = 0, right = 0 } = this.covered
    const free = Math.max(1, Math.min(this.container.clientWidth - left - right, this.container.clientHeight - top - bottom))
    return Math.max(0, Math.min(2, Math.log2(free * 0.9 * Math.PI / 512)))
  }

  /** Select the model under a tap: of several, the one whose foot is lowest on the screen, which is the nearest. */
  private async pick(engine: ResselMap, at: Screen) {
    const turn = ++this.tap
    const zoom = this.camera.zoom
    const near = zoom < MODEL_ZOOM - 1 ? [] : this.landmarks.filter(l => l.minZoom <= zoom && this.mayCover(engine, l, at))
    const found = await Promise.all(near.map(async landmark => {
      const model = await this.model(landmark).catch(() => undefined)
      if (!model || turn !== this.tap || engine !== this.engine) return undefined
      const place = (x: number, y: number, z: number) => engine.project(this.position(landmark, x, z, model.floor + y))
      return covers(model.triangles, place, at) ? { id: landmark.id, foot: place(0, 0, 0)?.y ?? -Infinity } : undefined
    }))
    if (turn !== this.tap || engine !== this.engine) return
    const hit = found.filter(f => f !== undefined).sort((a, b) => b.foot - a.foot)[0]
    if (hit) this.options.onSelect?.(hit.id)
  }

  private position({ anchor: [lng, lat] }: MapLandmark, x: number, z: number, height: number): Position {
    const [lon, south] = toLngLat({ lng, lat }, x, z)
    return { lon, lat: south, height }
  }

  /** Whether the box round a landmark covers a point of the screen, before its model is asked for. */
  private mayCover(engine: ResselMap, landmark: MapLandmark, at: Screen) {
    const [west, south, east, north] = landmark.bounds
    const ground = (engine.height({ lon: landmark.anchor[0], lat: landmark.anchor[1] }) ?? 0) + (landmark.elevation ?? 0)
    const corners = [[west, south], [west, north], [east, south], [east, north]]
      .flatMap(([lon, lat]) => [ground - 30, ground + (landmark.height ?? 300) + 30].map(height => engine.project({ lon, lat, height })))
    const seen = corners.filter(c => c !== undefined)
    // A corner behind the eye says nothing about the rest, which may well be in view.
    if (seen.length < corners.length) return seen.length > 0
    const [xs, ys] = [seen.map(c => c.x), seen.map(c => c.y)]
    return Math.min(...xs) <= at.x && Math.max(...xs) >= at.x && Math.min(...ys) <= at.y && Math.max(...ys) >= at.y
  }

  private model(landmark: MapLandmark) {
    const key = `${landmark.id} ${landmark.low.hash}`
    let found = this.models.get(key)
    if (!found) {
      found = (async () => {
        const response = await landmark.low.load(new AbortController().signal)
        if (!response.ok) throw new Error(`HTTP ${response.status}`)
        const glb = new Uint8Array(await response.arrayBuffer())
        const { floor } = await terrainPatch(glb, { lng: landmark.anchor[0], lat: landmark.anchor[1], elevation: landmark.elevation })
        return { triangles: modelTriangles(glb), floor }
      })()
      this.models.set(key, found)
      found.catch(() => this.models.delete(key))
      if (this.models.size > 40) this.models.delete(this.models.keys().next().value!)
    }
    return found
  }

  private turned({ bearing }: CameraState) {
    (this.compass.firstElementChild as SVGElement).style.transform = `rotate(${-bearing}deg)`
  }

  /** Who made what is on the map now. The engine names the licensed models itself, from their tiles. */
  private credit(credits: Credit[]) {
    const summary = document.createElement('summary')
    summary.textContent = '© OpenStreetMap'
    const names = document.createElement('p')
    names.append(...credits.flatMap(({ name, url }, i) => {
      const entry = document.createElement(url && /^https:/.test(url) ? 'a' : 'span')
      entry.textContent = name
      if (entry instanceof HTMLAnchorElement) entry.href = url!
      return i ? [' · ', entry] : [entry]
    }))
    this.credits.replaceChildren(summary, names)
  }

  private close() {
    this.engine?.destroy()
    this.engine = undefined
    this.markers = []
    this.canvas?.remove()
    this.canvas = undefined
  }

  destroy() {
    this.opening++
    this.close()
    this.controls.remove()
    this.credits.remove()
  }
}

function button(name: string, label: string, run: () => void) {
  const element = document.createElement('button')
  element.type = 'button'
  element.setAttribute('aria-label', label)
  element.title = label
  element.append(icon(name))
  element.addEventListener('click', run)
  return element
}
