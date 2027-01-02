import * as T from 'three'
import photos from './photos.json'
import { OrbitControls } from 'three/addons/controls/OrbitControls.js'
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js'
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js'
import {
  Moon,
  Sun,
  Box,
  Info,
  Plus,
  Minus,
  Scan,
  Map as MapIcon,
  Focus,
  Layers,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Download,
  Play,
  Pause,
  Check,
  X,
  ExternalLink,
  MessageSquare,
  createElement,
} from 'lucide'
const icons = {
  Moon,
  Sun,
  Box,
  Info,
  Plus,
  Minus,
  Scan,
  Map: MapIcon,
  Focus,
  Layers,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Download,
  Play,
  Pause,
  Check,
  X,
  ExternalLink,
  MessageSquare,
}
const $ = (id) => document.getElementById(id)
const icon = (name, size = 18) => {
  const el = createElement(icons[name])
  el.setAttribute('width', size)
  el.setAttribute('height', size)
  el.setAttribute('stroke-width', 1.9)
  return el
}
document.querySelectorAll('[data-icon]').forEach((el) => el.replaceChildren(icon(el.dataset.icon)))
const svg = (name) => icon(name, 16).outerHTML,
  aside = document.querySelector('aside'),
  mobile = () => matchMedia('(max-width:760px)').matches
const V = (x = 0, y = 0, z = 0) => new T.Vector3(x, y, z),
  canvas = $('canvas'),
  stage = $('stage')
let renderer
try {
  renderer = new T.WebGLRenderer({ canvas, antialias: true, alpha: false })
} catch (e) {
  $('loading').textContent = '3D needs WebGL 2. Enable hardware acceleration or try another browser.'
  throw e
}
renderer.setPixelRatio(Math.min(2, devicePixelRatio))
renderer.shadowMap.enabled = true
renderer.shadowMap.type = T.PCFShadowMap
const scene = new T.Scene(),
  camera = new T.OrthographicCamera(-1, 1, 1, -1, 0.1, 4500),
  controls = new OrbitControls(camera, canvas)
camera.position.set(0, 200, 600)
controls.maxPolarAngle = Math.PI * 0.493
controls.enableDamping = true
controls.dampingFactor = 0.15
controls.screenSpacePanning = true
controls.zoomToCursor = true
controls.maxZoom = 80
controls.minZoom = 0.045
const hemi = new T.HemisphereLight(0xfffcf5, 0xd1e4ff, 2.0),
  sun = new T.DirectionalLight(0xfff5e6, 1.82)
sun.castShadow = true
sun.shadow.mapSize.set(2048, 2048)
sun.shadow.bias = -0.0002
sun.shadow.normalBias = 0.09
Object.assign(sun.shadow.camera, { near: 10, far: 2400 })
scene.add(sun, sun.target, hemi)
const context = new T.Group()
scene.add(context)
const mat = (color) => new T.MeshStandardMaterial({ color, roughness: 1 })
const ground = mat(0xbad7ba),
  plane = new T.Mesh(new T.PlaneGeometry(9000, 9000), ground)
plane.rotation.x = -Math.PI / 2
plane.position.y = -0.12
plane.receiveShadow = true
scene.add(plane)
const park = { name: 'Park overview', k: 'park', anchor: [238, 35], style: 'Biddinghuizen, Netherlands' }
let all = [],
  current = park,
  mode = 'detail',
  tab = 'details',
  night = false,
  isolated = false,
  playing = !matchMedia('(prefers-reduced-motion: reduce)').matches,
  follow = false,
  elapsed = 0,
  rate = 1,
  span = 150,
  needsFrame = true
const models = new Map(),
  loader = new GLTFLoader()
const read = async (f) => {
  const r = await fetch(f)
  if (!r.ok) throw Error(await r.text())
  return r.json()
}
function surroundings(entries) {
  const groups = { wood: [], plaza: [], building: [], path: [], water: [], edge: [] },
    colors = { wood: 0xb4d0a8, plaza: 0xf5ebd7, water: 0x84c3d6, path: 0xf5ebd7, building: 0xede7dc, edge: 0xe5eddb }
  const replaced = new Set(all.flatMap((a) => a.landmark.replaces))
  const toFlat = (p, y, hole) => {
    const vectors = (pts) => pts.map(([x, z]) => new T.Vector2(x, z))
    const shape = new T.Shape(vectors(p))
    if (hole) shape.holes.push(new T.Path(vectors(hole)))
    return new T.ShapeGeometry(shape).rotateX(-Math.PI / 2).translate(0, y, 0)
  }
  const trees = [],
    avoid = new Set()
  const key = (x, z) => Math.round(x / 4) + ',' + Math.round(z / 4)
  // Vegetation candidates are lidar maxima. Exclude roof and ride corridors.
  for (const a of all) {
    const pos = models.get(a.k).low.scene.children[0]
    pos.traverse((m) => {
      if (!m.isMesh) return
      const p = m.geometry.attributes.position
      for (let i = 0; i < p.count; i += 3) avoid.add(key(p.getX(i) + a.anchor[0], a.anchor[1] - p.getZ(i)))
    })
  }
  for (const [kind, id, pts, hole] of entries) {
    if (kind === 'trees') {
      trees.push(...pts)
      continue
    }
    if (replaced.has('way/' + id)) continue
    if (kind === 'path') {
      for (let i = 1; i < pts.length; i++) {
        const [x, y] = pts[i - 1],
          [a, b] = pts[i],
          w = 3.45,
          d = Math.hypot(a - x, b - y)
        if (d < 0.1) continue
        groups.path.push(
          new T.PlaneGeometry(d + w * 0.55, w)
            .rotateX(-Math.PI / 2)
            .rotateY(Math.atan2(b - y, a - x))
            .translate((x + a) / 2, 0.035, -(y + b) / 2),
        )
      }
    } else if (kind === 'building') {
      const shape = new T.Shape(pts.map(([x, y]) => new T.Vector2(x, y)))
      const g = new T.ExtrudeGeometry(shape, { depth: 3.3 + (id % 4) * 0.45, bevelEnabled: false }).rotateX(-Math.PI / 2)
      groups.building.push(g)
    } else if (pts.length > 2) {
      groups[kind].push(toFlat(pts, kind === 'water' ? -0.015 : kind === 'plaza' ? 0.023 : -0.06, hole))
      if (kind === 'water' && !hole) {
        const center = pts.reduce(([a, b], [x, y]) => [a + x / pts.length, b + y / pts.length], [0, 0])
        groups.edge.push(
          toFlat(
            pts.map(([x, y]) => [x + (x - center[0]) * 0.028, y + (y - center[1]) * 0.028]),
            -0.04,
          ),
        )
      }
    }
  }
  for (const [k, geo] of Object.entries(groups))
    if (geo.length) {
      const m = new T.Mesh(mergeGeometries(geo), mat(colors[k]))
      m.receiveShadow = true
      m.castShadow = k === 'building'
      context.add(m)
      geo.forEach((g) => g.dispose())
    }
  const leaf = new T.InstancedMesh(new T.IcosahedronGeometry(1, 1), mat(0xffffff), trees.length),
    bark = new T.InstancedMesh(new T.CylinderGeometry(0.26, 0.39, 1, 6), mat(0x918370), trees.length)
  let n = 0
  const o = new T.Object3D()
  trees.forEach(([x, y, h], i) => {
    let near = false
    for (let dx = -4; dx <= 4; dx += 4) for (let dy = -4; dy <= 4; dy += 4) if (avoid.has(key(x + dx, y + dy))) near = true
    if (near || h > 29 || h < 5) return
    h = Math.min(h * 0.68, 12.5)
    o.position.set(x, h * 0.32, -y)
    o.scale.set(1, h * 0.64, 1)
    o.updateMatrix()
    bark.setMatrixAt(n, o.matrix)
    o.position.y = h * 0.7
    o.rotation.y = i * 1.6
    o.scale.set(h * 0.315, h * 0.42, h * 0.34)
    o.updateMatrix()
    leaf.setMatrixAt(n, o.matrix)
    leaf.setColorAt(n++, new T.Color([0x86b183, 0x709d78, 0x9abb88, 0x81a978, 0x93b97e][i % 5]))
  })
  leaf.count = bark.count = n
  leaf.castShadow = leaf.receiveShadow = true
  context.add(leaf, bark)
}
function resize() {
  const w = stage.clientWidth,
    h = stage.clientHeight
  renderer.setSize(w, h, false)
  camera.left = (-span * w) / h / 2
  camera.right = -camera.left
  camera.top = span / 2
  camera.bottom = -span / 2
  camera.updateProjectionMatrix()
  needsFrame = true
}
new ResizeObserver(resize).observe(stage)
const animated = (a) => ['coaster', 'ride'].includes(a.model?.type)
function selected(a) {
  if (current === park) return true
  if (isolated) return current === a
  if (current.k === 'chill' || current.k === 'thrill') return ['chill', 'thrill'].includes(a.k)
  if (!animated(current)) return !animated(a)
  return current === a
}
function show() {
  context.visible = !isolated
  ground.color.set(isolated ? 0xe7edf1 : 0xbad7ba)
  for (const a of all) {
    const m = models.get(a.k)
    m.detail.scene.visible = mode === 'detail' && selected(a)
    m.low.scene.visible = !m.detail.scene.visible && (!isolated || selected(a))
    for (const node of [m.low, m.detail])
      if (node.scene.visible)
        node.scene.traverse((x) => {
          if (x.isMesh) {
            const material = x.material
            const glow = /^(entrance|window|neon)/.test(material.name)
            material.emissive.set(night && glow ? 0xffbe62 : 0x000000)
            material.emissiveIntensity = night && glow ? 1.5 : 0
          }
        })
  }
  hemi.intensity = night ? 0.48 : 2.0
  hemi.color.set(night ? 0x9bb7ff : 0xfffcf5)
  sun.intensity = night ? 0.83 : 1.82
  sun.color.set(night ? 0xaac6ff : 0xfff5e6)
  for (let id of ['low', 'detail', 'night', 'isolate', 'follow']) {
    let on = id === mode || (id === 'night' && night) || (id === 'isolate' && isolated) || (id === 'follow' && follow)
    $(id).classList.toggle('active', on)
    $(id).setAttribute('aria-pressed', String(on))
  }
  $('night').replaceChildren(icon(night ? 'Sun' : 'Moon'))
  const label = current.k === 'wheel' ? 'Follow gondola' : current.k === 'river' ? 'Follow log' : 'Follow train'
  $('follow').title = label
  $('follow').setAttribute('aria-label', label)
  $('player').hidden = !(animated(current) && mode === 'detail')
  $('isolate').disabled = current === park
  $('labels').replaceChildren()
  if (current === park)
    for (const a of all.filter((a) => a.k !== 'thrill' && (animated(a) || a.k === 'main'))) {
      const b = document.createElement('button')
      b.className = 'row'
      b.innerHTML = dot(a) + (a.k === 'chill' ? 'YOY' : a.k === 'main' ? 'Main Street' : str(a.name))
      b.onclick = () => select(a)
      b.obj = a
      $('labels').append(b)
    }
  needsFrame = true
}
function shadows(target, radius) {
  const q = sun.shadow.camera,
    r = Math.max(65, radius)
  sun.position.copy(target).add(V(-600, 1050, 480))
  sun.target.position.copy(target)
  Object.assign(q, { left: -r, right: r, top: r, bottom: -r })
  q.updateProjectionMatrix()
}
function fit(view = 'angle') {
  if (location.hash.startsWith('#' + current.k + '/')) history.replaceState(null, '', '#' + current.k)
  follow = false
  $('follow').classList.remove('active')
  const k = current.k
  let dir = V(0.74, 0.7, 1)
  if (k === 'goliath') dir = V(1, 0.52, -0.09)
  if (k === 'untamed') dir = V(0.3, 0.7, 1)
  if (k === 'condor') dir = V(1, 0.52, 0.23)
  if (k === 'chill' || k === 'thrill') dir = V(0.65, 0.66, 1)
  if (k === 'speed') dir = V(1, 0.62, 0.1)
  if (k === 'dust') dir = V(-0.65, 0.8, -1)
  if (k === 'drako') dir = V(-0.4, 0.74, 1)
  if (k === 'wheel') dir = V(0.74, 0.24, 0.71)
  if (k === 'river') dir = V(-0.88, 0.84, 0.64)
  if (k === 'main') dir = V(0.86, 0.64, 0.26)
  if (k === 'gate' || k === 'globe') dir = V(0.29, 0.34, 1)
  if (k === 'park') dir = V(0.17, 1.9, 1)
  if (view === 'north') dir = V(0, 0.82, 1)
  if (view === 'top') dir = V(0, 1, 0.0001)
  const b = new T.Box3()
  const focus = all.filter(
    (a) =>
      current === park ||
      a === current ||
      (!isolated && ['chill', 'thrill'].includes(k) && ['chill', 'thrill'].includes(a.k)),
  )
  for (const a of focus) b.expandByObject(models.get(a.k).low.scene)
  const center = b.getCenter(V()),
    diag = b.getSize(V()).length()
  controls.target.copy(center)
  camera.position.copy(center).add(dir.normalize().multiplyScalar(1200))
  controls.update()
  camera.lookAt(center)
  camera.updateMatrixWorld()
  // Fit actual projected vertices, avoiding the empty corners of diagonal rides.
  const bb = new T.Box3(),
    v = V()
  for (const a of focus)
    models.get(a.k).low.scene.traverse((m) => {
      if (!m.isMesh) return
      const p = m.geometry.attributes.position
      for (let j = 0; j < p.count; j++)
        bb.expandByPoint(v.fromBufferAttribute(p, j).applyMatrix4(m.matrixWorld).applyMatrix4(camera.matrixWorldInverse))
    })
  const size = bb.getSize(V()),
    mid = bb.getCenter(V()),
    ratio = stage.clientWidth / stage.clientHeight
  const shift = V(mid.x, mid.y, 0).applyQuaternion(camera.quaternion)
  controls.target.add(shift)
  camera.position.add(shift)
  span = Math.max(size.y * (mobile() ? 1.49 : 1.32), (size.x / ratio) * (mobile() ? 1.34 : 1.21), 10)
  camera.zoom = 1
  resize()
  controls.update()
  shadows(center, diag * 0.67)
}
const str = (x) =>
  String(x).replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;')
const dot = (a) => '<span class="dot" style="--dot:#' + (a.color ?? 0xd79942).toString(16).padStart(6, '0') + '"></span>'
const getItem = (k) => all.find((a) => a.k === k) ?? park
const storeKey = 'walibi-review-1'
let notes = {}
try {
  notes = JSON.parse(localStorage.getItem(storeKey) || '{}')
} catch {}
function save() {
  try {
    localStorage.setItem(storeKey, JSON.stringify(notes))
  } catch {
    $('summary').textContent = 'Browser storage unavailable. Export to keep changes.'
    return
  }
  summary()
}
const revision = (a) => a.counts?.map((c) => c.sha256).join('/')
const status = (a) => (notes[a.k]?.revision === revision(a) ? notes[a.k]?.status || 'Draft' : 'Draft')
const badge = (a) =>
  '<span class="status ' +
  (status(a) === 'Approved' ? 'approved' : status(a) === 'Changes requested' ? 'changes' : '') +
  '">' +
  str(status(a)) +
  '</span>'
function summary() {
  $('summary').textContent =
    all.filter((a) => status(a) === 'Approved').length + ' of ' + all.length + ' approved · Saved in this browser'
}
function navigation() {
  let i = all.indexOf(current)
  $('heading').innerHTML =
    '<div class="row">' +
    (current === park ? '<span class="status">Park models</span>' : badge(current)) +
    '<div class="row"><button id="prev" title="Previous model" aria-label="Previous model">' +
    svg('ChevronLeft') +
    '</button><button id="next" title="Next model" aria-label="Next model">' +
    svg('ChevronRight') +
    '</button></div></div><h1>' +
    str(current.name.replace('Main Street · ', '')) +
    '</h1><div class="sub">' +
    current.style +
    '</div>'
  $('prev').onclick = (e) => {
    e.stopPropagation()
    select(all[i <= 0 ? all.length - 1 : i - 1])
  }
  $('next').onclick = (e) => {
    e.stopPropagation()
    select(all[(i + 1) % all.length])
  }
  $('listText').textContent = 'Browse models (' + all.length + ')'
}
function menu() {
  const m = $('menu')
  m.hidden = !m.hidden
  $('list').setAttribute('aria-expanded', String(!m.hidden))
  if (m.hidden) return
  m.innerHTML = '<button data-id="park" class="row modelRow">' + svg('Map') + ' Park overview</button>'
  for (const a of all) {
    if (a === all[0]) m.innerHTML += '<h3>Roller coasters</h3>'
    if (a.k === 'wheel') m.innerHTML += '<h3>Other rides</h3>'
    if (a.k === 'gate') m.innerHTML += '<h3>Main Street</h3>'
    m.innerHTML +=
      '<button class="row modelRow ' +
      (a === current ? 'active' : '') +
      '" data-id="' +
      a.k +
      '">' +
      dot(a) +
      str(a.name.replace('Main Street · ', '')) +
      (status(a) === 'Approved' ? svg('Check') : status(a) === 'Changes requested' ? svg('MessageSquare') : '') +
      '</button>'
  }
  m.querySelectorAll('button').forEach((b) => (b.onclick = () => select(getItem(b.dataset.id))))
  if (mobile()) aside.classList.add('open')
}
// East, north, elevation, vertical view span, and camera direction.
const inspections = {
  wheel: ['Gondolas', 284, 128.8, 42, 13, 0.84, 0.13, 0.61],
  river: ['Double dip', 295, 284, 8, 36, 0.82, 0.22, -0.58],
  untamed: ['Lift and drop', 96, 326, 19, 57, 0.81, 0.21, -0.59],
  condor: ['Rollover', 97, 72, 12, 39, 1, 0.24, 0.12],
  xpress: ['Sea serpent roll', 279, -98, 13, 38, -0.92, 0.36, 0.42, 26.4],
  lost: ['Dive drop', 414, 277, 11, 33, -0.36, 0.26, -0.93],
  goliath: ['Lift and drop', 74, -77, 23.5, 69, -0.92, 0.1, -0.38, 28.7],
  speed: ['Spike tower', 568, 46, 18, 54, 0.99, 0.28, -0.02],
  chill: ['Twin lifts', 154, -111, 16, 44, -0.27, 0.29, -0.96],
  thrill: ['Twin lifts', 154, -111, 16, 44, -0.27, 0.29, -0.96],
  drako: ['Lift supports', 511, 345, 3, 18, 0.65, 0.23, -1, 14],
  dust: ['Lift', 32, 113, 6, 22, 0.87, 0.23, -0.53],
}
function trackView() {
  const m = models.get(current.k)
  const track = m.clip.tracks.find((t) => t.name.endsWith('.position'))
  // The train's highest point gives a clear approach to the lift crest.
  // Look back along the rails from the side to expose the truss below.
  let top = 0
  for (let i = 1; i < track.times.length; i++) if (track.values[i * 3 + 1] > track.values[top * 3 + 1]) top = i
  const p = (i) => V().fromArray(track.values, i * 3)
  const dir = p(Math.min(top + 2, track.times.length - 1)).sub(p(Math.max(0, top - 2)))
  dir.y = 0
  if (dir.lengthSq() < 0.001) dir.set(1, 0, 0)
  dir.normalize().applyAxisAngle(V(0, 1, 0), 1.04)
  dir.y = current.k === 'condor' ? 0.29 : 0.14
  const target = p(top).add(m.detail.scene.position)
  target.y -= 0.54
  follow = false
  isolated = true
  if (current.k === 'condor') elapsed = m.duration * 0.53
  history.replaceState(null, '', '#' + current.k + '/track')
  aside.classList.remove('open')
  show()
  controls.target.copy(target)
  camera.position.copy(target).addScaledVector(dir, 1200)
  camera.zoom = 1
  span = 10 * Math.max(1, (1.42 * stage.clientHeight) / stage.clientWidth)
  resize()
  controls.update()
  shadows(target, 24)
}
const elements = {
  drako: [['Level first turn', 525, 335, 2.2, 17, 1, 0.4, 0.24, 11.6, 'turn']],
  goliath: [['Banked final turn', 11, 45, 2.6, 21, 0.41, 0.28, 1, 71.9, 'turn']],
  xpress: [['Corkscrew', 279, -98, 18.3, 23, 0.3, 0.14, -1, 25.78, 'corkscrew']],
  thrill: [
    ['Zero-G stall', 187.5, -37, 14, 24, 1, 0.65, 0.25, 44.95, 'stall'],
    ['Right-hand cutback', 180, -86, 10.5, 27, -0.65, 0.43, -1, 48.47, 'cutback'],
    ['Barrel roll', 143, -42, 5.2, 19, 0.3, 0.55, 1, 56.9, 'barrel'],
    ['Final corkscrew', 128, -54, 5.9, 27, -0.2, 0.46, 1, 60.5, 'corkscrew'],
  ],
  condor: [['Immelmann exit', 114, 18, 11.3, 22, -1, 0.29, -0.32, 43.49, 'immelmann']],
  speed: [['Rainbow track', 536, 79, 10.2, 37, -1, 0.32, -0.1, 44.56, 'repaint']],
  lost: [['Level hairpin', 391, 252, 19, 23, 0.68, 0.48, 0.72, 45.25, 'hairpin']],
}
function inspect(view = inspections[current.k]) {
  const [, x, y, z, height, dx, dy, dz, time, slug = 'inspect'] = view
  if (time !== undefined) {
    elapsed = time
    playing = false
    player()
  }
  follow = false
  history.replaceState(null, '', '#' + current.k + '/' + slug)
  isolated = slug !== 'inspect' || !['chill', 'thrill'].includes(current.k)
  aside.classList.remove('open')
  show()
  controls.target.set(x, z, -y)
  camera.position.copy(controls.target).add(V(dx, dy, dz).normalize().multiplyScalar(1200))
  camera.zoom = 1
  span = height * Math.max(1, (1.4 * stage.clientHeight) / stage.clientWidth)
  resize()
  controls.update()
  shadows(controls.target, height)
}
const limits = {
  wheel:
    'Check the blue A-frames, paired rims and level gondolas against the photos. The rotation speed and loading deck are estimates.',
  river:
    'Watch the first log turn at 0:44 and 1:37. It runs backwards between the two transfers. Roof details, drop profiles and timing are estimates.',
  chill:
    'Check the curves after the lift. The two YOY courses share the station shown with Chill. The mapped line runs long.',
  thrill:
    'Check the airtime hill and high five before the stall, then the right-hand cutback. The roll angles are estimates. The mapped course runs long.',
  goliath:
    'Check the box truss over the lift and its change to triangular track two-thirds down the drop. The final right turn peaks at an estimated 60° before the straight.',
  untamed:
    'Compare the lift tower and its angled outer braces with the photos. The detailed frame spacing follows Hurler at Carowinds. Individual posts are estimates.',
  lost: 'Check the unbanked hairpin above Crazy River and the twisting drop. The support layout and station cladding are estimates.',
  condor:
    'Check the corkscrew out of the Immelmann at 0:43. It unwinds from inverted into the descending right turn.',
  speed:
    'The December 2026 repaint was still in progress. The colour boundaries are estimates. The spikes remain orange and the supports purple. Older photos show the previous paint.',
  xpress:
    'Check the full corkscrew between the two half-loops after the launch. Enclosed track and station geometry are inferred. The lake is flat in this view.',
  dust: 'Check the hill height and lift speed. The survey is lower than the published height. The quad-shaped cars are simplified.',
  drako: 'Check the level turn from the station to the lift and the short supports below it. The train and timber station still need decoration.',
  gate: 'The stepped crown and arch follow the 2026 entrance photo. Check the lettering and side wings. The ticket canopy is outside this model.',
  main: 'The roofs follow the lidar and mapped footprints. The storefronts are estimates from older photos. Check the present-day shop fronts and Hall of Fame entrances.',
  kiosk: 'The circular footprint and roof height are surveyed. Window spacing and finishes are provisional.',
  globe: 'Check the globe rings, lettering and basin. The jets are static and the continents are omitted.',
}
// Photo files stay outside the repository. Load previews only on request.
let showPhotos = false
function picture(r) {
  const file = photos[r.url]
  if (!showPhotos || !file) return ''
  const src = 'https://walibi-holland-model-review.zippycow2048.chatgpt.site/photos/' + file
  const code = r.license.replace('CC ', '').split(' ')
  const url = 'https://creativecommons.org/licenses/' + code[0].toLowerCase() + '/' + code[1] + '/'
  return (
    '<a href="' +
    src +
    '" target="_blank" rel="noreferrer"><img referrerpolicy="no-referrer" loading="lazy" src="' +
    src +
    '" alt="' +
    str(r.title) +
    '"></a>' +
    link(url, 'Licence terms')
  )
}
const link = (url, title) => '<a target="_blank" rel="noreferrer" href="' + str(url) + '">' + str(title) + '</a>'
function content() {
  for (const id of ['details', 'review', 'sources']) $(id).classList.toggle('active', tab === id)
  const a = current,
    card = $('content'),
    m = a.model,
    s = notes[a.k] || {},
    stats = a.counts?.[mode === 'detail' ? 1 : 0]
  if (tab === 'review') {
    card.innerHTML =
      (s.revision && s.revision !== revision(a) ? '<p>The geometry changed. Please review this version again.</p>' : '') +
      '<p>' +
      str(limits[a.k] || 'Use this space for notes on the whole park. Approve each model separately.') +
      '</p>' +
      (a === park
        ? ''
        : '<label for="status">Your decision</label><select id="status"><option>Draft</option><option>Changes requested</option><option>Approved</option></select>') +
      '<label for="notes">Review notes</label><textarea id="notes" rows="4" placeholder="What should change?"></textarea><label for="author">Creator credit</label><input id="author" type="text" placeholder="Name, if you want credit"><label for="username">Profile or GitHub username</label><input id="username" type="text" placeholder="Optional"><small>Credit applies only to approved models. Nothing is submitted from this page.</small>'
    if (a !== park) {
      $('status').value = status(a)
      $('status').onchange = (e) => {
        Object.assign((notes[a.k] ??= {}), { revision: revision(a), status: e.target.value })
        save()
        navigation()
      }
    }
    $('notes').value = s.text || ''
    $('notes').oninput = (e) => {
      ;(notes[a.k] ??= {}).text = e.target.value
      save()
    }
    for (const id of ['author', 'username']) {
      $(id).value = notes[id] || ''
      $(id).oninput = (e) => {
        notes[id] = e.target.value
        save()
      }
    }
  } else if (tab === 'sources') {
    const refs = m?.references || all[0].model.references.slice(-3)
    card.innerHTML =
      '<p>Open a reference to compare the model. ' +
      (m ? 'This model uses the ' + link('https://creativecommons.org/licenses/by/4.0/', 'CC BY 4.0') + ' licence.' : '') +
      '</p>' +
      (!showPhotos && refs.some((r) => photos[r.url])
        ? '<button id="photos" class="smallLink">Load photos from the Walibi review site</button>'
        : '') +
      refs
        .map(
          (r) =>
            '<div class="ref">' +
            picture(r) +
            link(r.url, r.title) +
            '<small>' +
            str([r.author, r.license].filter(Boolean).join(' · ')) +
            '</small></div>',
        )
        .join('') +
      '<h3>Modeling</h3><p>' +
      (m ? m.credits.map((c) => str([c.name, c.model, c.role].filter(Boolean).join(' · '))).join('<br>') + '<br>' : '') +
      link('https://github.com/alexwohlbruck/landmarks', 'Landmarks · Carowinds tools') +
      '</p>' +
      (m
        ? '<details><summary>Map objects (' +
          a.landmark.replaces.length +
          ')</summary>' +
          a.landmark.replaces.map((w) => link('https://www.openstreetmap.org/' + w, w)).join('<br>') +
          '</details>'
        : '')
    if ($('photos')) $('photos').onclick = () => {
      showPhotos = true
      content()
    }
    for (const img of card.querySelectorAll('img')) img.onerror = () => img.parentElement.remove()
  } else if (a === park) {
    card.innerHTML =
      '<p>Choose a ride on the map or browse all ' +
      all.length +
      ' models. YOY has two tracks and a shared station.</p><h3>Roller coasters</h3>' +
      all
        .map(
          (b) =>
            (b.k === 'wheel' ? '<h3>Other rides</h3>' : b.k === 'gate' ? '<h3>Main Street</h3>' : '') +
            '<button class="row modelRow" data-id="' +
            b.k +
            '">' +
            dot(b) +
            str(b.name.replace('Main Street · ', '')) +
            svg('ChevronRight') +
            '</button>',
        )
        .join('')
    card.querySelectorAll('button').forEach((b) => (b.onclick = () => select(getItem(b.dataset.id))))
  } else {
    const x = a.landmark
    card.innerHTML =
      (a.length
        ? '<table><thead><tr><th>Track</th><th>Published</th><th>Model</th></tr></thead><tbody><tr><td>Length</td><td>' +
          a.length +
          ' m</td><td>' +
          Math.round(a.measured) +
          ' m</td></tr><tr><td>Height</td><td>' +
          a.height +
          ' m</td><td>' +
          a.peak +
          ' m</td></tr></tbody></table><h3>' +
          a.maker +
          '</h3><p>' +
          a.speed +
          ' km/h · ' +
          a.inversions +
          ' inversion' +
          (a.inversions === 1 ? '' : 's') +
          ' · ' +
          a.cars +
          ' car' +
          (a.cars === 1 ? '' : 's') +
          '</p>'
        : '') +
      (a.trackProfile && mode === 'detail'
        ? '<p>' +
          str(a.trackProfile) +
          '</p><button id="trackView" class="smallLink">' +
          svg('Focus') +
          ' Inspect track</button>'
        : '') +
      (a.model.type === 'ride'
        ? '<h3>' +
          str(a.maker) +
          '</h3><p>' +
          (a.k === 'wheel'
            ? a.height + ' m Ferris wheel · ' + a.cabins + ' gondolas'
            : a.watercourse + ' m log flume · ' + a.drops + ' drops') +
          '</p>'
        : '') +
      (inspections[a.k]
        ? '<button id="inspect" class="smallLink">' +
          svg('Focus') +
          ' Inspect ' +
          inspections[a.k][0].toLowerCase() +
          '</button>'
        : '') +
      (elements[a.k] || [])
        .map((view) =>
          '<div><button data-element="' + view[9] + '" class="smallLink">' +
          svg('Focus') + ' Inspect ' + view[0].toLowerCase() + '</button></div>',
        ).join('') +
      '<h3>What to check</h3><p>' +
      str(limits[a.k]) +
      '</p><button class="smallLink" id="addnote">' +
      svg('MessageSquare') +
      ' Review this model</button><h3>Model file</h3><small>' +
      stats.triangles.toLocaleString('en-US') +
      ' triangles · ' +
      Math.round(stats.bytes / 1000) +
      ' KB</small><a class="row" download href="' +
      (mode === 'detail' ? m.detail : m.file) +
      '">' +
      svg('Download') +
      ' Download ' +
      (mode === 'detail' ? 'detail' : 'low') +
      ' GLB</a><small>' +
      x.lat.toFixed(5) +
      '° N, ' +
      x.lng.toFixed(5) +
      '° E</small>'
    if ($('trackView')) $('trackView').onclick = trackView
    if ($('inspect')) $('inspect').onclick = () => inspect()
    for (const view of elements[a.k] || []) {
      card.querySelector('[data-element="' + view[9] + '"]').onclick = () => inspect(view)
    }
    $('addnote').onclick = () => $('review').click()
  }
}
function profile() {
  const m = models.get(current.k)
  if (!m?.duration) return
  let track = m.clip.tracks.find((t) => t.name.endsWith('.position')),
    it = track.createInterpolant(new Float32Array(3))
  const line = Array.from(
    { length: 401 },
    (_, i) => i + ',' + (46 - (43 * it.evaluate((m.duration * i) / 400)[1]) / Math.max(1, current.peak)).toFixed(2),
  ).join(' ')
  let color = '#' + current.color.toString(16).padStart(6, '0')
  $('profile').innerHTML =
    '<polygon points="0,48 ' +
    line +
    ' 400,48" fill="' +
    color +
    '" opacity=".22"/><polyline fill="none" stroke="' +
    color +
    '" stroke-width="2" points="' +
    line +
    '"/>'
}
function select(a) {
  current = a
  elapsed = animated(a) ? models.get(a.k).duration * 0.35 : 0
  $('menu').hidden = true
  $('list').setAttribute('aria-expanded', 'false')
  aside.classList.remove('open')
  if (a === park) {
    isolated = false
    tab = 'details'
  }
  history.replaceState(null, '', '#' + a.k)
  document.title = a.name + ' · Walibi Holland'
  $('body').scrollTop = 0
  navigation()
  content()
  show()
  profile()
  fit()
}
function player() {
  $('play').replaceChildren(icon(playing ? 'Pause' : 'Play', 19))
  $('play').setAttribute('aria-label', playing ? 'Pause' : 'Play')
}
function dialog(html) {
  $('dialogText').innerHTML = html
  $('modal').showModal()
}
function init() {
  $('list').onclick = menu
  $('park').onclick = () => select(park)
  $('heading').onclick = () => {
    if (mobile()) aside.classList.toggle('open')
  }
  for (const id of ['details', 'review', 'sources'])
    $(id).onclick = () => {
      if (mobile()) aside.classList.toggle('open', tab !== id || !aside.classList.contains('open'))
      tab = id
      content()
      $('body').scrollTop = 0
    }
  $('close').onclick = () => $('modal').close()
  $('help').onclick = () =>
    dialog(
      '<h2>Explore the model</h2><p>Drag to orbit. Right-drag or use two fingers to pan. Scroll or pinch to zoom. Double-click a model to select it.</p><p>Use the box to isolate one model. Low shows its map geometry. Detail animates the rides. Drag the height profile to scrub through a ride. The target follows a car, gondola or log.</p><p>Press Space to play or pause and the left and right keys to switch models. On a phone, tap the active tab to collapse the panel.</p><p>Context buildings, trees and paths are approximate. Only the selected geometry is in the GLB.</p><p>Adapted from AHN6 (2026), Beeldmateriaal / PDOK and © OpenStreetMap contributors. ' +
        link('https://www.openstreetmap.org/copyright', 'ODbL') +
        ' · ' + link('https://creativecommons.org/licenses/by/4.0/', 'AHN6 CC BY 4.0') +
        ' · ' +
        link('third-party.txt', 'Software licences') +
        '</p>',
    )
  $('export').onclick = () => {
    const rides = all.filter(animated)
    const approved = rides.filter((a) => status(a) === 'Approved')
    const changed = rides.filter((a) => notes[a.k]?.revision && notes[a.k].revision !== revision(a))
    const updated = changed.map((a) => str(a.name)).join(', ')
    const credit = notes.author?.trim()
    dialog(
      `<h2>Export review</h2>
       <p><strong>${approved.length} of ${rides.length} rides approved</strong> in this browser.</p>
       ${updated ? `<p>Please review ${updated} again after the latest changes.</p>` : ''}
       <p>${credit ? `Approved models credit <strong>${str(credit)}</strong>.` : 'Add your creator credit in the Review tab before submission.'}</p>
       <p><strong>walibi-review.json</strong> includes your decisions and notes for all ${all.length} models.
          Nothing goes to Landmarks when you download it.</p>
       <button class="primary" id="download">Download JSON</button>`,
    )
    $('download').onclick = () => {
      const result = {
        park: 'Walibi Holland',
        created: new Date().toISOString(),
        credit: { name: notes.author || '', profile: notes.username || '' },
        notes: notes.park?.text || '',
        models: all.map((a) => ({
          id: a.model.id,
          status: status(a),
          notes: notes[a.k]?.text || '',
          files: a.counts,
          placement: a.landmark,
          model: structuredClone(a.model),
        })),
      }
      for (const entry of result.models) {
        if (entry.status !== 'Approved' || !notes.author?.trim()) continue
        const author = { name: notes.author.trim(), kind: 'person', role: 'creator' }
        const profile = notes.username?.trim()
        if (profile && /^https:\/\//.test(profile)) author.url = profile
        else if (profile && /^@?[a-z\d-]+$/i.test(profile)) author.github = profile.replace(/^@/, '')
        entry.model.credits.unshift(author)
        entry.model.author ??= author.name
      }
      const el = document.createElement('a')
      el.href = URL.createObjectURL(new Blob([JSON.stringify(result, null, 2)], { type: 'application/json' }))
      el.download = 'walibi-review.json'
      el.click()
      setTimeout(() => URL.revokeObjectURL(el.href), 5000)
      $('modal').close()
    }
  }
  $('play').onclick = () => {
    playing = !playing
    player()
  }
  $('seek').oninput = (e) => {
    elapsed = (models.get(current.k).duration * e.target.value) / 1000
    playing = false
    player()
    needsFrame = true
  }
  $('rate').onclick = () => {
    rate = rate === 2 ? 0.25 : rate * 2
    $('rate').textContent = rate + '×'
  }
  $('follow').onclick = () => {
    if (follow) {
      fit()
      return
    }
    follow = true
    camera.zoom = span / 28
    camera.updateProjectionMatrix()
    show()
  }
  $('home').onclick = () => fit()
  $('north').onclick = () => fit('north')
  $('top').onclick = () => fit('top')
  $('plus').onclick = () => {
    camera.zoom = Math.min(80, camera.zoom * 1.35)
    camera.updateProjectionMatrix()
    needsFrame = true
  }
  $('minus').onclick = () => {
    camera.zoom = Math.max(0.045, camera.zoom / 1.35)
    camera.updateProjectionMatrix()
    needsFrame = true
  }
  $('night').onclick = () => {
    night = !night
    show()
  }
  $('isolate').onclick = () => {
    isolated = !isolated
    show()
    fit()
  }
  for (const id of ['low', 'detail'])
    $(id).onclick = () => {
      if (follow) fit()
      mode = id
      show()
      content()
    }
  window.addEventListener('keydown', (e) => {
    if (/TEXTAREA|INPUT|SELECT/.test(e.target.tagName) || $('modal').open) return
    if (e.code === 'Escape') {
      $('menu').hidden = true
      aside.classList.remove('open')
    }
    if (e.code === 'Space' && e.target.tagName !== 'BUTTON') {
      e.preventDefault()
      $('play').click()
    }
    if (e.code === 'ArrowRight') $('next').click()
    if (e.code === 'ArrowLeft') $('prev').click()
  })
  canvas.addEventListener('pointerdown', () => {
    aside.classList.remove('open')
    $('menu').hidden = true
  })
  canvas.addEventListener('dblclick', (e) => {
    const r = canvas.getBoundingClientRect(),
      ray = new T.Raycaster()
    ray.setFromCamera(
      new T.Vector2(((e.clientX - r.left) / r.width) * 2 - 1, 1 - ((e.clientY - r.top) / r.height) * 2),
      camera,
    )
    const hit = ray.intersectObjects(
      [...models.values()].flatMap((m) => [m.low.scene, m.detail.scene]).filter((a) => a.visible),
    )[0]
    if (hit) select(getItem(hit.object.userData.id))
  })
  controls.addEventListener('change', () => {
    needsFrame = true
  })
  summary()
  player()
}
const clock = (t) => Math.floor(t / 60) + ':' + String(Math.floor(t % 60)).padStart(2, '0')
let then = performance.now()
function draw(now) {
  const dt = Math.min(0.2, (now - then) / 1000)
  then = now
  requestAnimationFrame(draw)
  if (playing && mode === 'detail') {
    elapsed += dt * rate
    needsFrame = true
  }
  controls.update()
  if (!needsFrame) return
  needsFrame = false
  for (const [id, m] of models) if (m.mix && m.detail.scene.visible) m.mix.setTime(elapsed)
  const m = models.get(current.k)
  if (m?.duration && mode === 'detail') {
    const t = elapsed % m.duration
    $('cursor').style.left = (100 * t) / m.duration + '%'
    $('seek').value = (1000 * t) / m.duration
    $('time').value = clock(t) + ' / ' + clock(m.duration)
    if (follow) {
      const car = m.detail.scene.getObjectByName(m.clip.tracks[0].name.split('.')[0])
      const dest = car.getWorldPosition(V())
      const delta = dest.sub(controls.target)
      camera.position.add(delta)
      controls.target.add(delta)
      camera.updateMatrixWorld()
    }
  }
  $('compass').style.transform = 'rotate(' + controls.getAzimuthalAngle() + 'rad)'
  const visible = []
  for (const b of $('labels').children) {
    let a = b.obj,
      v = V(a.anchor[0], a.peak || 10, -a.anchor[1]).project(camera)
    let x = ((v.x + 1) * stage.clientWidth) / 2,
      y = ((1 - v.y) * stage.clientHeight) / 2
    if (a.k === 'drako') y -= 24
    if (a.k === 'main') y += 35
    const collides = visible.some(([u, w]) => Math.abs(u - x) < 120 && Math.abs(w - y) < 34)
    b.hidden = collides
    if (!collides) visible.push([x, y])
    b.style.left = x + 'px'
    b.style.top = y + 'px'
  }
  renderer.render(scene, camera)
}
async function start() {
  const [list, environment] = await Promise.all([read('models.json'), read('context.json')])
  all = list
  await Promise.all(
    all.map(async (a) => {
      const [detail, low] = await Promise.all([a.model.detail, a.model.file].map((f) => loader.loadAsync(f)))
      for (const g of [detail, low]) {
        g.scene.position.set(a.anchor[0], -a.datum, -a.anchor[1])
        scene.add(g.scene)
        g.scene.traverse((n) => {
          if (n.isMesh) {
            n.userData.id = a.k
            n.castShadow = n.receiveShadow = true
          }
        })
        g.scene.updateMatrixWorld()
      }
      const clip = detail.animations[0],
        mix = clip && new T.AnimationMixer(detail.scene)
      if (mix) mix.clipAction(clip).play()
      models.set(a.k, { low, detail, clip, mix, duration: clip?.duration })
    }),
  )
  surroundings(environment)
  init()
  function openLink() {
    const [id, view] = location.hash.slice(1).split('/')
    if ($('modal').open) $('modal').close()
    if (id === 'walibi-review.json') {
      select(park)
      $('export').click()
      return
    }
    tab = 'details'
    if (view) mode = 'detail'
    select(getItem(id || 'thrill'))
    if (view === 'inspect' && inspections[id]) inspect()
    if (view === 'track' && current.trackProfile) trackView()
    const element = elements[current.k]?.find((entry) => entry[9] === view)
    if (element) inspect(element)
  }
  window.addEventListener('hashchange', openLink)
  openLink()
  $('loading').hidden = true
  requestAnimationFrame(draw)
}
start().catch((e) => {
  console.error(e)
  $('loading').textContent = 'Could not load the park. ' + e.message
})
