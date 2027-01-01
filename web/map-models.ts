import { MercatorCoordinate, type CustomLayerInterface, type CustomRenderMethodInput, type Map as LibreMap, type MapMouseEvent } from 'maplibre-gl'
import { AnimationMixer, AmbientLight, Box3, Camera, DirectionalLight, Group, InstancedMesh, LoaderUtils, Matrix4, Mesh, PMREMGenerator, Raycaster, Scene, Vector3, Vector4, WebGLRenderer,
  type AnimationClip, type Material, type MeshStandardMaterial, type Object3D, type Texture } from 'three'
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js'
import type { Asset } from '../src/release'
import { glaze } from './glass'
import { metalsIn, skyTexture } from './metal'
import { nightGlb } from './night-model'
import { BuildingTiles } from './building-tiles'
import { planCoverage, type Coverage } from '../tools/parchment/landmark-coverage'
import { GroundFills } from './ground-fills'
import { TERRAIN_SOURCE } from './terrain-style'
import { groundContacts, groundModel, groundSink, modelGround, type Contact, type Footprint, type ModelGround } from './landmark-ground'

/** OpenFreeMap uses Planetiler IDs: OSM ID * 10 + node/way/relation type. */
export function replacementIds(asset: Asset): number[] {
  return [asset.osm, ...asset.additionalOsm].flatMap(ref => {
    if (!ref) return []
    const kind = { node: 1, way: 2, relation: 3 }[ref.type]
    return kind ? [ref.id * 10 + kind] : []
  })
}

export function isInView(asset: Asset, bounds: [number, number, number, number], zoom: number, selectedId?: string) {
  return zoom >= (asset.id === selectedId ? 13 : Math.max(13, asset.minZoom)) &&
    asset.bounds[0] <= bounds[2] && asset.bounds[2] >= bounds[0] &&
    asset.bounds[1] <= bounds[3] && asset.bounds[3] >= bounds[1]
}

/** A point `x` metres east and `z` south of an anchor, as a placement's frame puts it. */
export function modelToLngLat(anchor: [number, number], x: number, z: number): [number, number] {
  const at = MercatorCoordinate.fromLngLat(anchor)
  const unit = at.meterInMercatorCoordinateUnits()
  const p = new MercatorCoordinate(at.x + x * unit, at.y + z * unit, 0).toLngLat()
  return [p.lng, p.lat]
}

/** The GROUND_GRID² points the ground is read at over a model's plan extent, row by row from its north-west corner. */
export function groundGrid({ minX, maxX, minZ, maxZ }: Footprint): [number, number, number][] {
  const n = GROUND_GRID - 1
  const points: [number, number, number][] = []
  for (let j = 0; j <= n; j++)
    for (let i = 0; i <= n; i++) points.push([minX + ((maxX - minX) * i) / n, 0, minZ + ((maxZ - minZ) * j) / n])
  return points
}

/** Points per side of the grid the ground under a model is read on, as Parchment reads it. */
const GROUND_GRID = 7

/**
 * What grounding needs of a model, read once from its geometry in its own
 * frame: its plan extent and the lowest vertex across it (see
 * `groundContacts`), leaving out the parts its animation moves.
 */
/** Metres a side of the cells a model's plan is kept in (see `ModelPlan`). */
export const PLAN_CELL = 4

/** Where a shown model stands, as the cells of PLAN_CELL metres its geometry covers, east (x) and south (z) of its anchor. */
export type ModelPlan = { asset: Asset; cells: Set<string> }

/** Add the PLAN_CELL cells a mesh's triangles cover in plan (x east, z south): its vertices and every cell centre inside a triangle. */
export function planTriangles(plan: Set<string>, position: ArrayLike<number>, index?: ArrayLike<number>) {
  const count = index ? index.length : position.length / 3
  const cell = (x: number, z: number) => `${Math.floor(x / PLAN_CELL)},${Math.floor(z / PLAN_CELL)}`
  for (let t = 0; t + 2 < count; t += 3) {
    const [a, b, c] = [0, 1, 2].map(k => (index ? index[t + k] : t + k) * 3)
    const ax = position[a], az = position[a + 2], bx = position[b], bz = position[b + 2], cx = position[c], cz = position[c + 2]
    plan.add(cell(ax, az)); plan.add(cell(bx, bz)); plan.add(cell(cx, cz))
    const area = (bx - ax) * (cz - az) - (bz - az) * (cx - ax)
    if (Math.abs(area) < PLAN_CELL * PLAN_CELL * 0.5) continue // within the cells its corners already mark
    const i0 = Math.floor(Math.min(ax, bx, cx) / PLAN_CELL), i1 = Math.floor(Math.max(ax, bx, cx) / PLAN_CELL)
    const j0 = Math.floor(Math.min(az, bz, cz) / PLAN_CELL), j1 = Math.floor(Math.max(az, bz, cz) / PLAN_CELL)
    for (let i = i0; i <= i1; i++) for (let j = j0; j <= j1; j++) {
      const px = (i + 0.5) * PLAN_CELL, pz = (j + 0.5) * PLAN_CELL
      const w0 = (bx - px) * (cz - pz) - (bz - pz) * (cx - px), w1 = (cx - px) * (az - pz) - (cz - pz) * (ax - px), w2 = (ax - px) * (bz - pz) - (az - pz) * (bx - px)
      if ((w0 >= 0 && w1 >= 0 && w2 >= 0) || (w0 <= 0 && w1 <= 0 && w2 <= 0)) plan.add(`${i},${j}`)
    }
  }
}

function groundOf(scene: Object3D, animations: readonly AnimationClip[]): { footprint: Footprint; contacts: Contact[]; plan: Set<string>; coverage: Coverage } {
  scene.updateMatrixWorld(true)
  const box = new Box3().setFromObject(scene)
  const footprint = { minX: box.min.x, maxX: box.max.x, minZ: box.min.z, maxZ: box.max.z }
  const moving = new Set(animations.flatMap(clip => clip.tracks.map(track => track.name.split('.')[0])))
  const primitives: { position: Float32Array; index: Uint32Array; node: number }[] = []
  const plan = new Set<string>()
  const v = new Vector3()
  const instance = new Matrix4()
  scene.traverse(object => {
    if (!(object instanceof Mesh)) return
    for (let o: Object3D | null = object; o; o = o.parent) if (moving.has(o.name) || moving.has(o.uuid)) return
    const attribute = object.geometry.getAttribute('position')
    const matrices = object instanceof InstancedMesh
      ? Array.from({ length: object.count }, (_, i) => { object.getMatrixAt(i, instance); return instance.clone().premultiply(object.matrixWorld) })
      : [object.matrixWorld]
    for (const matrix of matrices) {
      const position = new Float32Array(attribute.count * 3)
      for (let i = 0; i < attribute.count; i++) v.fromBufferAttribute(attribute, i).applyMatrix4(matrix).toArray(position, i * 3)
      const index = object.geometry.index ? Uint32Array.from(object.geometry.index.array) : Uint32Array.from({ length: attribute.count }, (_, i) => i)
      primitives.push({ position, index, node: -1 })
      planTriangles(plan, position, object.geometry.index?.array)
    }
  })
  const coverage = planCoverage({ min: box.min.toArray(), max: box.max.toArray(), primitives })
  return { footprint, contacts: groundContacts(primitives, footprint), plan, coverage }
}

/** One ground per placed model, whichever LOD is drawn. */
const groundKey = (asset: Asset) => `${asset.id} ${asset.anchor} ${asset.elevation ?? 0} ${asset.fillHoles ?? false} ${asset.lods.low.url}`

type Model = {
  asset: Asset; url: string; root: Group; mixer?: AnimationMixer; size: Vector3
  footprint: Footprint; contacts: Contact[]; plan: Set<string>; own?: ModelGround; base: number
}
type Pending = { url: string; controller: AbortController }

/** Shared-depth Three.js layer. Published GLBs already contain bearing and scale. */
export class LandmarkModels implements CustomLayerInterface {
  readonly id = 'landmark-models'
  readonly type = 'custom' as const
  readonly renderingMode = '3d' as const
  private map!: LibreMap
  private renderer!: WebGLRenderer
  private scene = new Scene()
  private ambient = new AmbientLight(0xffffff, 1.5)
  private sun = new DirectionalLight(0xfff4df, 2.5)
  /** The sky that bare metal reflects, blurred for each roughness, and the metal still waiting for it. */
  private skies = new Map<boolean, Texture>()
  private metals: { material: MeshStandardMaterial; night: boolean }[] = []
  private camera = new Camera()
  private projectionInverse = new Matrix4()
  private loader = new GLTFLoader()
  private models = new Map<string, Model>()
  private pending = new Map<string, Pending>()
  private failures = new Map<string, number>()
  private wanted: Asset[] = []
  private assets: Asset[] = []
  private night = false
  private selectedId?: string
  private focusId?: string
  private origin = MercatorCoordinate.fromLngLat([0, 0])
  private frame = new Matrix4()
  private removed = false
  private buildings!: BuildingTiles
  private fills!: GroundFills
  private frameRequest?: number
  private replacementKey?: string

  constructor(private url: (path: string) => string, private onSelect: (asset: Asset) => void,
    private onError: (message: string) => void, private onActive?: (assets: Asset[]) => void) {}

  onAdd(map: LibreMap, gl: WebGL2RenderingContext) {
    this.map = map
    this.renderer = new WebGLRenderer({ canvas: map.getCanvas(), context: gl })
    this.renderer.autoClear = false
    this.sun.position.set(-500, 1000, 500)
    this.scene.add(this.ambient, this.sun)
    this.buildings = new BuildingTiles(map, replacementIds)
    this.fills = new GroundFills(map, TERRAIN_SOURCE)
    const before = map.getStyle().layers.find(l => l.type === 'symbol')?.id
    map.addLayer({
      id: 'buildings-3d', type: 'fill-extrusion', source: this.buildings.sourceId, 'source-layer': 'building', minzoom: 14,
      filter: ['!=', ['get', 'hide_3d'], true],
      paint: {
        'fill-extrusion-color': '#d1cec4',
        'fill-extrusion-height': ['coalesce', ['get', 'render_height'], 5],
        'fill-extrusion-base': ['coalesce', ['get', 'render_min_height'], 0],
        'fill-extrusion-opacity': 1,
      },
    }, before)
    map.on('moveend', this.schedule)
    map.on('zoomend', this.schedule)
    map.on('terrain', this.schedule)
    map.on('sourcedata', this.terrainLoaded)
    map.on('click', this.pick)
    map.on('dragstart', this.cancelFocus)
    this.sync()
  }

  setAssets(assets: Asset[], selectedId?: string) {
    this.assets = assets
    this.selectedId = selectedId
    if (this.map) this.schedule()
  }

  setNight(night: boolean) {
    if (this.night === night) return
    this.night = night
    if (this.map) this.schedule()
  }

  focus(asset: Asset) {
    this.focusId = asset.id
    const model = this.models.get(asset.id)
    if (model) this.frameModel(model)
    else this.map.flyTo({ center: asset.anchor, elevation: this.map.queryTerrainElevation(asset.anchor) ?? 0, zoom: 16, pitch: 60, bearing: -25,
      duration: matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : 800 })
  }

  private cancelFocus = () => { this.focusId = undefined }

  /** Models are re-set on the ground as the terrain's tiles arrive. */
  private terrainLoaded = (event: { sourceId?: string; tile?: unknown }) => {
    if (event.tile && event.sourceId === this.map.getTerrain()?.source) this.schedule()
  }

  /** The terrain's height at a point in a model's frame, 0 where its tile has not loaded. */
  private terrainAt(asset: Asset, [x, , z]: readonly number[]) {
    return this.map.queryTerrainElevation(modelToLngLat(asset.anchor, x, z)) ?? 0
  }

  private frameModel(model: Model) {
    if (this.focusId !== model.asset.id) return
    this.focusId = undefined
    const extent = Math.max(model.size.x, model.size.y, model.size.z, 30)
    const pixels = Math.min(this.map.getCanvas().clientWidth, this.map.getCanvas().clientHeight) * 0.4
    const metersPerPixel = 40_075_016.686 * Math.cos(model.asset.anchor[1] * Math.PI / 180) / 512
    const zoom = Math.max(14, Math.min(18, Math.log2(metersPerPixel * pixels / extent)))
    this.map.flyTo({ center: model.asset.anchor, elevation: model.base + model.size.y * 0.4 + (model.asset.elevation ?? 0),
      zoom, pitch: 60, bearing: -25, duration: matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : 700 })
  }

  private schedule = () => {
    if (this.removed || this.frameRequest !== undefined) return
    this.frameRequest = requestAnimationFrame(() => { this.frameRequest = undefined; this.sync() })
  }

  private sync() {
    const b = this.map.getBounds()
    const bounds: [number, number, number, number] = [b.getWest(), b.getSouth(), b.getEast(), b.getNorth()]
    const zoom = this.map.getZoom()
    this.origin = MercatorCoordinate.fromLngLat(this.map.getCenter())
    const s = this.origin.meterInMercatorCoordinateUnits()
    // Local scene: X east, Y up, Z south. Mercator: X east, Y south, Z up.
    this.frame.makeTranslation(this.origin.x, this.origin.y, 0)
      .multiply(new Matrix4().makeScale(s, -s, s))
      .multiply(new Matrix4().makeRotationX(Math.PI / 2))
    this.wanted = this.assets.filter(a => isInView(a, bounds, zoom, this.selectedId))
      .sort((a, b) => Number(b.id === this.selectedId) - Number(a.id === this.selectedId))
    const wantedIds = new Set(this.wanted.map(a => a.id))
    for (const [id, p] of this.pending) {
      if (!wantedIds.has(id) || p.url !== this.lodUrl(this.wanted.find(a => a.id === id)!)) p.controller.abort()
    }
    for (const [id, model] of this.models) {
      model.root.visible = wantedIds.has(id)
      if (model.root.visible) this.position(model)
    }
    // Evict offscreen GPU resources; visible models are never capped.
    for (const [id, model] of this.models) {
      if (this.models.size <= 100) break
      if (!model.root.visible) { this.dispose(model); this.models.delete(id) }
    }
    this.updateBuildings()
    this.pump()
    this.map.triggerRepaint()
  }

  private lodUrl(asset: Asset) {
    return this.url((this.map.getZoom() >= (asset.detailZoom ?? 17) && asset.lods.detail ? asset.lods.detail : asset.lods.low).url) + (this.night ? '#night' : '')
  }

  private pump() {
    if (this.removed) return
    for (const asset of this.wanted) {
      if (this.pending.size >= 4) break
      const url = this.lodUrl(asset)
      if (this.models.get(asset.id)?.url === url || this.pending.has(asset.id)) continue
      if ((this.failures.get(url) ?? 0) > Date.now()) continue
      const controller = new AbortController()
      this.pending.set(asset.id, { url, controller })
      void this.load(asset, url, controller)
    }
  }

  private async load(asset: Asset, url: string, controller: AbortController) {
    try {
      const response = await fetch(url, { signal: controller.signal })
      if (!response.ok) throw new Error(`HTTP ${response.status}`)
      const original = new Uint8Array(await response.arrayBuffer())
      const bytes = url.endsWith('#night') ? nightGlb(original) : original
      const gltf = await this.loader.parseAsync(bytes.buffer as ArrayBuffer, LoaderUtils.extractUrlBase(url))
      const root = new Group()
      root.add(gltf.scene)
      root.userData.asset = asset
      // The map supplies a composed projection/view matrix, so Three's own
      // frustum extraction is unsuitable; visibility is determined geographically.
      root.traverse(object => { object.frustumCulled = false })
      if (!url.endsWith('#night')) glaze(root)
      this.metals.push(...metalsIn(root).map(material => ({ material, night: url.endsWith('#night') })))
      const { coverage, ...ground } = groundOf(gltf.scene, gltf.animations)
      const model: Model = { asset, url, root, size: new Box3().setFromObject(root).getSize(new Vector3()), ...ground, base: 0 }
      if (gltf.animations.length && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
        model.mixer = new AnimationMixer(gltf.scene)
        gltf.animations.forEach(clip => model.mixer!.clipAction(clip).play())
      }
      if (controller.signal.aborted || this.removed) { this.dispose(model); return }
      const old = this.models.get(asset.id)
      if (old) this.dispose(old)
      this.models.set(asset.id, model)
      if (this.map.getTerrain())
        void this.fills.add(groundKey(asset), { anchor: asset.anchor, elevation: asset.elevation, fillHoles: asset.fillHoles, contacts: model.contacts, coverage }).then(this.schedule)
      this.scene.add(root)
      this.position(model)
      this.frameModel(model)
      this.updateBuildings()
      this.map.triggerRepaint()
    } catch (error) {
      if (!controller.signal.aborted) {
        console.error(`Map model ${asset.id}:`, error)
        this.failures.set(url, Date.now() + 30_000)
        this.onError(`Could not load ${asset.name} on the map. Its original building is retained.`)
      }
    } finally {
      this.pending.delete(asset.id)
      this.pump()
    }
  }

  /**
   * Stands a model on the terrain the way Parchment does (its `place`), as one
   * rigid body: its origin on the lowest ground under its contacts, moved
   * by its own ground's offset and the base sink, then by its elevation (see
   * `groundModel`), over the fill `GroundFills` lays under it. Without the
   * terrain, or before any of it has loaded, it stands flat at its anchor.
   */
  private position(model: Model) {
    const { asset } = model
    model.base = 0
    if (this.map.getTerrain()) {
      const at = (p: readonly number[]) => this.terrainAt(asset, p)
      // Judged on the bare DEM, as the drawn ground is filled under it.
      model.own = this.fills.own(groundKey(asset)) ?? model.own
      if (!model.own) {
        // Unloaded ground reads 0, as does the sea, so the model's ground is
        // judged for good only once the terrain has loaded.
        const loaded = this.map.isSourceLoaded(this.map.getTerrain()!.source)
        const raw = model.contacts.map(at).map(h => (h === 0 && !loaded ? NaN : h))
        const own = modelGround(model.contacts, raw, 1)
        if (loaded) model.own = own
      }
      const own = model.own ?? { follows: false }
      const sink = groundSink(own, true)
      const grounded = groundModel(groundGrid(model.footprint).map(at), 1, own, 1, sink, [], model.contacts.map(at))
      model.base = grounded.lowest + grounded.offset - sink
    }
    const anchor = MercatorCoordinate.fromLngLat(asset.anchor, model.base + (asset.elevation ?? 0))
    const unit = this.origin.meterInMercatorCoordinateUnits()
    model.root.position.set((anchor.x - this.origin.x) / unit, anchor.z / unit, (anchor.y - this.origin.y) / unit)
    model.root.scale.setScalar(anchor.meterInMercatorCoordinateUnits() / unit)
    model.root.updateMatrixWorld(true)
  }

  /** The height of a shown model's y = 0 above sea level, its elevation included; undefined until it stands on loaded terrain. */
  floor(id: string): number | undefined {
    const model = this.models.get(id)
    const terrain = this.map.getTerrain()
    if (!model?.root.visible || !terrain || !this.map.isSourceLoaded(terrain.source)) return undefined
    return model.base + (model.asset.elevation ?? 0)
  }

  /** The plans of the models shown now. */
  plans(): ModelPlan[] {
    return [...this.models.values()].filter(m => m.root.visible).map(m => ({ asset: m.asset, cells: m.plan }))
  }

  private updateBuildings() {
    const active = [...this.models.values()].filter(m => m.root.visible).map(m => m.asset)
    const key = active.map(a => a.id).sort().join(',')
    if (key === this.replacementKey) return
    this.replacementKey = key
    this.onActive?.(active)
    this.buildings.setAssets(active)
    if (this.map.getLayer('landmark-points')) {
      this.map.setFilter('landmark-points', ['all', ['!', ['has', 'point_count']],
        ['!', ['in', ['get', 'id'], ['literal', active.map(a => a.id)]]]])
    }
    // Machine-readable state also makes smoke checks possible without a global debug API.
    this.map.getCanvas().dataset.models = String(active.length)
  }

  render(_gl: WebGL2RenderingContext, options: CustomRenderMethodInput) {
    this.camera.projectionMatrix.fromArray(options.defaultProjectionData.mainMatrix).multiply(this.frame)
    // Stand the camera where the map's eye is (the point its matrix sends to
    // w = 0), so that metal reflects what lies behind the viewer.
    const eye = new Vector4(0, 0, 1, 0).applyMatrix4(this.projectionInverse.copy(this.camera.projectionMatrix).invert())
    this.camera.position.set(eye.x, eye.y, eye.z).divideScalar(eye.w)
    this.camera.updateMatrixWorld(true)
    this.camera.projectionMatrix.multiply(this.camera.matrixWorld)
    this.camera.projectionMatrixInverse.copy(this.camera.projectionMatrix).invert()
    // Every clip runs by the one clock, so a coaster's train keeps its place when the model changes level.
    const seconds = performance.now() / 1000
    let animate = false
    for (const model of this.models.values()) {
      if (model.root.visible && model.mixer) { model.mixer.setTime(seconds); animate = true }
    }
    this.reflectSky()
    // A night model is lit in its own vertices; only its bare metal takes light, from the night sky alone.
    const day = [...this.models.values()].some(m => m.root.visible && !m.url.endsWith('#night'))
    this.ambient.intensity = day ? 1.5 : 0
    this.sun.intensity = day ? 2.5 : 0
    this.renderer.resetState()
    this.renderer.render(this.scene, this.camera)
    this.renderer.resetState()
    if (animate) this.map.triggerRepaint()
  }

  /** Give newly loaded metal its sky. Only while the layer draws, as making one uses the map's own WebGL context. */
  private reflectSky() {
    for (const { material, night } of this.metals.splice(0)) {
      let sky = this.skies.get(night)
      if (!sky) {
        this.renderer.resetState()
        const source = skyTexture(night), generator = new PMREMGenerator(this.renderer)
        this.skies.set(night, sky = generator.fromEquirectangular(source).texture)
        generator.dispose()
        source.dispose()
      }
      material.envMap = sky
      material.needsUpdate = true
    }
  }

  private pick = (event: MapMouseEvent) => {
    const canvas = this.map.getCanvas()
    const x = event.point.x / canvas.clientWidth * 2 - 1
    const y = 1 - event.point.y / canvas.clientHeight * 2
    const near = new Vector3(x, y, -1).unproject(this.camera)
    const far = new Vector3(x, y, 1).unproject(this.camera)
    const ray = new Raycaster(near, far.sub(near).normalize())
    const visible = [...this.models.values()].filter(m => m.root.visible).map(m => m.root)
    const hit = ray.intersectObjects(visible, true)[0]
    if (!hit) return
    let object = hit.object
    while (!object.userData.asset && object.parent) object = object.parent
    if (object.userData.asset) this.onSelect(object.userData.asset)
  }

  private dispose(model: Model) {
    model.mixer?.stopAllAction()
    model.mixer?.uncacheRoot(model.root.children[0])
    this.scene.remove(model.root)
    model.root.traverse(object => {
      if (!(object instanceof Mesh)) return
      object.geometry.dispose()
      const materials = Array.isArray(object.material) ? object.material : [object.material]
      materials.forEach((material: Material) => material.dispose())
    })
  }

  onRemove() {
    this.removed = true
    if (this.frameRequest !== undefined) cancelAnimationFrame(this.frameRequest)
    this.map.off('moveend', this.schedule)
    this.map.off('zoomend', this.schedule)
    this.map.off('terrain', this.schedule)
    this.map.off('sourcedata', this.terrainLoaded)
    this.map.off('click', this.pick)
    this.map.off('dragstart', this.cancelFocus)
    this.pending.forEach(p => p.controller.abort())
    this.models.forEach(model => this.dispose(model))
    this.buildings.dispose()
    this.fills.remove()
    this.skies.forEach(sky => sky.dispose())
    this.renderer.dispose()
  }
}
