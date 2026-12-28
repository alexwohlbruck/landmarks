/**
 * First Presbyterian Church, Wilmington, NC (cornerstone 1927): the church
 * with its tower and spire, the chapel, and the church house that joins it.
 * Low and detail models, procedural, CC0-1.0.
 *   bun generators/ilm-first-presbyterian-church.ts
 *
 * Map frame: x east, y north, z up, metres, turned to bearing -5 (355).
 * Origin -77.94519, 34.23342. y = 0 is the pavement of South Third Street at
 * the foot of the tower (17.0 m NAVD88), the lowest ground under the
 * footprint; the ground rises to about 2.8 m at the east end. Elevation 0.
 *
 * IDENTITY. OSM way/974385246 (building=yes, no name), on the corner of South
 * Third and Orange Streets, beside the OSM node "Wilmington First Presbyterian
 * Church" (357815331, wikidata Q5453655). Confirmed by the lidar (a 53 m
 * spire at its north-west corner) and p5, whose cornerstone reads FIRST
 * PRESBYTERIAN CHURCH 1817 1927. The outline agrees with the lidar walls to
 * about half a metre.
 *
 * MEASURED: USGS lidar NC_HurFlo_NOAA_14_2020 (2020), raw points cut into
 * sections in the model's frame: the nave (13.1 m wide, eaves 16.5 m, ridge
 * 22.75 m, gable 23.5 m), its pinnacles (18.7 m, every 4.9 m), aisles (6.1 to
 * 6.8 m), corner turrets (21.8, 22.3 and 27.3 m); the tower (buttress offsets
 * at 9 and 15 m, belfry from 20.5 m, corner pinnacles 34.5 m), the octagonal
 * spire (2.1 m radius at 30.5 m, point 52.4 m, weathercock 53.3 m); the chapel
 * (ridge 11.0 m); every roof and both chimneys of the church house.
 * SCALED from p1-p4, p6-p9: windows, tracery, the great west arch, portal,
 * belfry lights, the court's half-timbering and its entrance bay.
 * ESTIMATED: the north and east walls of the church house, which no photo
 * shows (plain brick with paired windows); the nave's north windows below the
 * chapel roof, mirrored from the south.
 * LEFT OUT: lettering, lanterns, hinges, statue in the niche, garden walls.
 *
 * Photos (evidence, Wikimedia Commons):
 *  p1-p6 "First Presbyterian Church - Wilmington, North Carolina 01.jpg" to
 *     "06.jpg", Farragutful, CC BY-SA 4.0, 18 January 2020
 *  p7 "First Presbyterian Church Wilmington.jpg", Edward Orde, CC BY-SA 4.0
 *  p8 "First Presbyterian Church Wilmington NC.jpg", Firstonthird, CC BY-SA 3.0
 *  p9 "Wilmington NC 1st Presby PHS1064.jpg", postcard before 1931, public domain
 * Night: windows glow; no night photo was found, so the stone stays unlit.
 */
import { Part, type V3 } from './mesh'
import { PALETTE, finish } from './palette'
import { type XY, type Face, prism, capRing, rect, arc, flatShape, extrudeShape, archShape, lathe } from './sea-tacoma-union-station'
import { box, grow, slabRing, quadO, triO } from './nash-tennessee-state-capitol'
import { writeLod, slab } from './ilm-federal-courthouse'
import { south, north, east, west, solid, ribbon } from './ilm-basilica-st-mary'

/** A two-centred pointed arch's curve, right spring to left spring, h wide each side, rising from zs to za. */
function ogive(sc: number, h: number, zs: number, za: number, n: number): XY[] {
  const r = za - zs, R = (h * h + r * r) / (2 * h), a = (Math.asin(r / R) * 180) / Math.PI
  const right = arc(sc + h - R, zs, R, 0, a, n)
  return [...right, ...right.slice(0, -1).reverse().map(([s, z]) => [2 * sc - s, z] as XY)]
}
const lancet = (sc: number, w: number, z0: number, zs: number, za: number, n: number): XY[] => [[sc - w / 2, z0], [sc + w / 2, z0], ...ogive(sc, w / 2, zs, za, n)]

/** An octagonal (or hexagonal) shaft with flat faces, from [radius, height] pairs. */
function facet(p: Part, x: number, y: number, prof: XY[], k: number) {
  const at = (r: number, z: number, i: number): V3 => { const a = ((i + 0.5) * 2 * Math.PI) / k; return [x + r * Math.cos(a), y + r * Math.sin(a), z] }
  for (let j = 0; j + 1 < prof.length; j++) for (let i = 0; i < k; i++) {
    const [r0, z0] = prof[j], [r1, z1] = prof[j + 1]
    if (r0 > 0) p.tri(at(r0, z0, i), at(r0, z0, i + 1), at(r1, z1, i + 1))
    if (r1 > 0) p.tri(at(r0, z0, i), at(r1, z1, i + 1), at(r1, z1, i))
  }
}

const NY = -15.1, NH = 6.55, N0 = -37.3, N1 = 0.6 // the nave: axis, half width, ends
const PAR = 17.25, EAVE = 16.5, RIDGE = 22.75
const TX = -35.45, TY = -6.9 // the tower's centre
const BAY = [-28.3, -23.4, -18.5, -13.6, -8.75], PIN = [-30.75, -25.85, -20.95, -16.05, -11.2, -6.3]

function build(D: boolean) {
  const stone = new Part(), cast = new Part(), slate = new Part(), win = new Part(), brick = new Part(), oak = new Part()
  const n = D ? 6 : 3
  const proud = (p: Part, f: Face, poly: XY[], d0: number, d1: number) => (D ? extrudeShape(p, f, poly, d0, d1) : flatShape(p, f, poly, d0 + 0.03))
  const box4 = (f: Face, s: number, w: number, z0: number, z1: number): XY[] => [[s - w / 2, z0], [s + w / 2, z0], [s + w / 2, z1], [s - w / 2, z1]]

  /** A pointed window in a cast-stone surround, with `k` lights under simple tracery. */
  const pointed = (f: Face, s: number, w: number, z0: number, zs: number, za: number, k = 1, m: Part = win) => {
    proud(cast, f, lancet(s, w + 0.56, z0 - 0.3, zs, za + 0.36, n), 0, 0.1)
    flatShape(m, f, lancet(s, w, z0, zs, za, n), D ? 0.13 : 0.06)
    if (!D || k < 2) return
    const lw = w / k
    for (let i = 1; i < k; i++) slab(cast, f, s - w / 2 + i * lw - 0.07, s - w / 2 + i * lw + 0.07, z0, zs, 0.12, 0.19)
    for (let i = 0; i < k; i++) extrudeShape(cast, f, ribbon(ogive(s - w / 2 + (i + 0.5) * lw, lw / 2 - 0.02, zs - 0.35, zs + lw * 0.55, 3), -0.13), 0.12, 0.19)
    const r = w * 0.2, zc = zs + (za - zs) * 0.52, o = arc(s, zc, r + 0.13, 0, 360, 10), q = arc(s, zc, r, 0, 360, 10)
    for (let i = 0; i < 10; i++) extrudeShape(cast, f, [q[i], o[i], o[i + 1], q[i + 1]], 0.12, 0.19)
  }
  /** A mullioned window: k lights, optionally with a transom. */
  const mullioned = (f: Face, s: number, w: number, z0: number, z1: number, k: number, transom = false, d = 0) => {
    proud(cast, f, box4(f, s, w + 0.5, z0 - 0.25, z1 + 0.25), d, d + 0.1)
    flatShape(win, f, box4(f, s, w, z0, z1), d + (D ? 0.12 : 0.06))
    if (!D) return
    for (let i = 1; i < k; i++) slab(cast, f, s - w / 2 + (i * w) / k - 0.06, s - w / 2 + (i * w) / k + 0.06, z0, z1, d + 0.11, d + 0.18)
    if (transom) slab(cast, f, s - w / 2, s + w / 2, z0 + (z1 - z0) * 0.6, z0 + (z1 - z0) * 0.6 + 0.11, d + 0.11, d + 0.18)
  }
  /** A crocketed pinnacle: an octagonal shaft, a wider collar and a tall cap. */
  const pinnacle = (x: number, y: number, r: number, z0: number, zc: number, z1: number, crockets = true) => {
    const S = D ? 8 : 6, h = z1 - zc
    facet(cast, x, y, [[r, z0], [r, zc - 0.12], [r * 1.3, zc], [r * 1.3, zc + 0.12], [r * 0.95, zc + 0.16], [r * 0.18, z1 - h * 0.12], ...(D ? [[r * 0.5, z1 - h * 0.08], [0, z1]] as XY[] : [[0, z1]] as XY[])], S)
    if (D && crockets) for (let k = 0; k < 4; k++) for (let j = 0; j < 4; j++) {
      const t = 0.14 + k * 0.19, rr = r * (0.95 - 0.8 * t) + 0.04, a = (j * Math.PI) / 2 + Math.PI / 4, b = r * 0.17
      const X = x + rr * Math.cos(a), Y = y + rr * Math.sin(a), Z = zc + 0.16 + h * 0.86 * t
      box(cast, X - b, Y - b, X + b, Y + b, Z, Z + b * 1.7)
    }
  }
  /** A pitched roof on walls: ridge along x or y between a0 and a1, half width h about c. */
  const roof = (alongX: boolean, a0: number, a1: number, c: number, h: number, ze: number, zr: number, over = 0.3) => {
    const P = (a: number, q: number, z: number): V3 => (alongX ? [a, c + q, z] : [c + q, a, z])
    const k = (zr - ze) / h, H = h + over, zl = ze - over * k
    for (const s of [-1, 1]) {
      const up: V3 = alongX ? [0, s * k, 1] : [s * k, 0, 1]
      quadO(slate, P(a0, s * H, zl), P(a1, s * H, zl), P(a1, 0, zr), P(a0, 0, zr), up)
      quadO(slate, P(a0, s * H, zl), P(a1, s * H, zl), P(a1, s * h, zl - 0.02), P(a0, s * h, zl - 0.02), [0, 0, -1])
    }
  }
  /** Closes a roof's end with a gable wall standing `t` above the slope. */
  const gableEnd = (p: Part, f: Face, s: number, h: number, z0: number, ze: number, zr: number, coping = 0.3) => {
    solid(p, f, [[s - h, z0], [s + h, z0], [s + h, ze + coping], [s, zr + coping], [s - h, ze + coping]], -0.45, 0)
    if (D) solid(cast, f, ribbon([[s - h - 0.05, ze + coping], [s, zr + coping], [s + h + 0.05, ze + coping]], 0.16), -0.52, 0.1)
    else proud(cast, f, ribbon([[s - h, ze + coping], [s, zr + coping], [s + h, ze + coping]], -0.28), 0, 0.05)
  }

  // ----------------------------------------------------------------- the nave
  const ys = NY - NH, yn = NY + NH
  prism(stone, null, rect(N0 + 1.1, ys, N1 - 0.3, yn), 0, PAR - 0.85)
  roof(true, N0 + 0.4, N1 - 0.4, NY, 5.45, EAVE, RIDGE, 0)
  for (const s of [-1, 1]) {
    const f = s < 0 ? south(ys) : north(yn), g = (x: number) => -s * x
    const y0 = s < 0 ? ys : yn - 0.5
    // the parapet, with its gutter behind, crenellated
    box(cast, N0 + 0.3, Math.min(s < 0 ? ys - 0.12 : yn, yn + 0.12), N1 - 0.3, s < 0 ? ys : yn + 0.12, PAR - 0.95, PAR - 0.75)
    box(stone, N0 + 0.3, y0, N1 - 0.3, y0 + 0.5, PAR - 0.85, PAR - 0.3)
    quadO(slate, [N0 + 0.3, NY + s * 5.4, EAVE], [N1 - 0.3, NY + s * 5.4, EAVE], [N1 - 0.3, NY + s * (NH - 0.45), EAVE], [N0 + 0.3, NY + s * (NH - 0.45), EAVE], [0, 0, 1])
    for (let i = 0; i < 6; i++) { // two crenels a bay
      const a = PIN[i], b = i < 5 ? PIN[i + 1] : N1 - 0.6, w = b - a
      for (const [u, v] of [[0.06, 0.24], [0.42, 0.58], [0.76, 0.94]]) box(cast, a + w * u, y0, a + w * v, y0 + 0.5, PAR - 0.3, PAR + 0.05, cast)
    }
    BAY.forEach((x) => pointed(f, g(x), 2.3, 8.7, 12.7, 15.1, 3))
    PIN.forEach((x) => { // buttresses and pinnacles
      const o = s < 0 ? ys : yn
      box(stone, x - 0.38, s < 0 ? o - 0.75 : o - 0.1, x + 0.38, s < 0 ? o + 0.1 : o + 0.75, 5.5, 13.4, null)
      const A: V3 = [x - 0.38, o + s * 0.75, 13.4], B: V3 = [x + 0.38, o + s * 0.75, 13.4], C: V3 = [x + 0.38, o, 14.5], E: V3 = [x - 0.38, o, 14.5]
      quadO(cast, A, B, C, E, [0, s, 1])
      triO(stone, A, E, [x - 0.38, o, 13.4], [-1, 0, 0]); triO(stone, B, C, [x + 0.38, o, 13.4], [1, 0, 0])
      if (D) pinnacle(x, o + s * 0.12, 0.19, 14.2, 17.7, 18.75)
      else facet(cast, x, o + s * 0.12, [[0.24, 14.2], [0.24, 17.7], [0, 18.75]], 4)
    })
  }

  // the aisles under lead-dark lean-to roofs
  const aisle = (s: number, x0: number, x1: number) => {
    const o = NY + s * 8.45, i = NY + s * NH, y = [Math.min(o, i), Math.max(o, i)]
    prism(stone, null, rect(x0, y[0], x1, y[1]), 0, 6.05)
    slabRing(cast, rect(x0 - 0.12, s < 0 ? y[0] - 0.12 : y[0], x1 + 0.12, s < 0 ? y[1] : y[1] + 0.12), 5.8, 6.1)
    quadO(slate, [x0, o, 6.12], [x1, o, 6.12], [x1, i, 6.85], [x0, i, 6.85], [0, s, 3])
    for (const [x, e] of [[x0, -1], [x1, 1]]) triO(stone, [x, o, 6.05], [x, i, 6.05], [x, i, 6.85], [e, 0, 0])
    const f = s < 0 ? south(o) : north(o)
    for (const x of BAY) if (x > x0 + 1 && x < x1 - 1) mullioned(f, -s * x, 2.4, 3.0, 4.9, 3)
    if (D) for (const x of PIN) if (x > x0 + 0.5 && x < x1 - 0.3) slab(stone, f, -s * x - 0.35, -s * x + 0.35, 0, 5.4, 0, 0.35)
    slab(cast, f, s < 0 ? -32.9 : -x1, s < 0 ? x1 : -x0, 1.9, 2.1, 0, 0.12) // clear of the south door
  }
  aisle(-1, -36.2, -6.4)
  aisle(1, -23.5, -6.8)
  // the little pointed door at the south aisle's west end
  const sd = south(NY - 8.45)
  proud(cast, sd, lancet(-34.1, 2.0, 0.6, 2.7, 4.3, n), 0, 0.18)
  flatShape(oak, sd, lancet(-34.1, 1.35, 0.7, 2.7, 3.9, n), D ? 0.2 : 0.07)

  // ------------------------------------------------------------ the west front
  const W = west(N0), c = -NY // s runs along -y
  const H = 2.95
  // below the sill, the portal's arch cut out; above it, the great arch
  solid(stone, W, [[c - 6.3, 0], [c - 1.85, 0], ...ogive(c, 1.85, 4.3, 6.9, n).reverse(), [c + 1.85, 0], [c + 6.3, 0], [c + 6.3, 8.9], [c - 6.3, 8.9]], -1.1, 0)
  const gs = 4.3, gz = 19.35, top = RIDGE + 0.75
  solid(stone, W, [
    [c - 6.3, 8.9], [c - H, 8.9], ...ogive(c, H, 13.0, 17.2, n + 1).reverse(), [c + H, 8.9], [c + 6.3, 8.9],
    [c + 6.3, PAR], [c + gs, PAR], [c + gs, gz + 0.5], [c + gs - 0.9, gz + 0.5], [c, top], [c - gs + 0.9, gz + 0.5], [c - gs, gz + 0.5], [c - gs, PAR], [c - 6.3, PAR],
  ], -1.1, 0)
  solid(cast, W, ribbon([[c - gs + 0.7, gz + 0.45], [c, top], [c + gs - 0.7, gz + 0.45]], 0.2), -1.18, 0.14)
  for (const q of [-1, 1]) {
    slab(cast, W, c + q * (gs - 0.35) - 0.55, c + q * (gs - 0.35) + 0.55, gz + 0.5, gz + 0.72, -1.18, 0.14)
    slab(cast, W, c + q * 3.75 - 0.22, c + q * 3.75 + 0.22, 2.0, gz + 0.5, 0, 0.3) // the bay's strips
    if (D) slab(cast, W, c + q * 5.4 - 0.9, c + q * 5.4 + 0.9, PAR - 0.05, PAR + 0.15, -1.18, 0.12)
  }
  proud(cast, W, ribbon([[c + H, 8.9], ...ogive(c, H, 13.0, 17.2, n + 1), [c - H, 8.9]], -0.34), 0, 0.14)
  slab(cast, W, c - 3.6, c + 3.6, 17.75, 17.95, 0, 0.14)
  slab(cast, W, c - 2.7, c + 2.7, 19.5, 19.7, 0, 0.12)
  // the niche
  if (D) { slab(cast, W, c - 0.42, c + 0.42, 18.9, 19.3, 0, 0.45); slab(cast, W, c - 0.35, c + 0.35, 19.3, 21.0, 0, 0.12); solid(cast, W, [[c - 0.45, 21.0], [c + 0.45, 21.0], [c, 22.2]], 0, 0.4); flatShape(oak, W, archShape(c, 0.4, 19.4, 20.6, 6), 0.14) }
  else flatShape(cast, W, [[c - 0.4, 18.9], [c + 0.4, 18.9], [c + 0.4, 21], [c, 22.1], [c - 0.4, 21]], 0.05)
  // the window, deep in its arch
  const deep = -0.95
  flatShape(win, W, lancet(c, 2 * H, 8.9, 13.0, 17.2, n + 1), deep)
  for (const s of D ? [-2.0, -1.0, 0, 1.0, 2.0] : [-1.0, 1.0]) slab(cast, W, c + s - 0.09, c + s + 0.09, 8.9, 13.2, deep, deep + 0.18)
  const wheel = D ? 14 : 8
  const w0 = arc(c, 14.45, 1.35, 0, 360, wheel), w1 = arc(c, 14.45, 1.55, 0, 360, wheel)
  for (let i = 0; i < wheel; i++) extrudeShape(cast, W, [w0[i], w1[i], w1[i + 1], w0[i + 1]], deep, deep + 0.16, D)
  if (D) {
    for (let i = 0; i < 4; i++) { // the wheel's spokes
      const a = (i * Math.PI) / 4, d: XY = [Math.cos(a), Math.sin(a)], e: XY = [-d[1] * 0.06, d[0] * 0.06], z = 14.45
      extrudeShape(cast, W, [[c - d[0] * 1.4 - e[0], z - d[1] * 1.4 - e[1]], [c + d[0] * 1.4 - e[0], z + d[1] * 1.4 - e[1]], [c + d[0] * 1.4 + e[0], z + d[1] * 1.4 + e[1]], [c - d[0] * 1.4 + e[0], z - d[1] * 1.4 + e[1]]], deep, deep + 0.14)
    }
    for (const s of [-2.45, -1.5, -0.5, 0.5, 1.5, 2.45]) extrudeShape(cast, W, ribbon(ogive(c + s, 0.44, 12.2, 12.95, 3), -0.12), deep, deep + 0.16)
  }
  // the pierced balustrade
  slab(cast, W, c - 3.55, c + 3.55, 7.75, 7.95, 0, 0.3); slab(cast, W, c - 3.55, c + 3.55, 8.7, 8.95, 0, 0.3)
  slab(cast, W, c - 3.5, c + 3.5, 7.95, 8.7, 0, 0.1)
  if (D) for (let i = 0; i < 7; i++) { flatShape(oak, W, arc(c - 3 + i, 8.32, 0.3, 0, 360, 8).slice(0, -1), 0.12); if (i) slab(cast, W, c - 3.56 + i, c - 3.44 + i, 7.95, 8.7, 0.1, 0.22) }
  // the portal: cast-stone reveal, tympanum, two dark doors
  proud(cast, W, ribbon([[c + 1.85, 1.3], ...ogive(c, 1.85, 4.3, 6.9, n), [c - 1.85, 1.3]], -0.42), 0, 0.16)
  flatShape(cast, W, lancet(c, 3.7, 1.3, 4.3, 6.9, n), -0.75)
  for (const q of [-1, 1]) flatShape(oak, W, box4(W, c + q * 0.85, 1.2, 1.35, 4.1), -0.7)
  if (D) slab(cast, W, c - 1.7, c + 1.7, 4.4, 4.75, -0.75, -0.62)
  // plinth and steps
  for (const q of [-1, 1]) slab(cast, W, c + q * 4.2 - 1.9, c + q * 4.2 + 1.9, 1.75, 2.05, 0, 0.2)
  const st = D ? 6 : 3
  for (let i = 0; i < st; i++) { const e = (i * 2.2) / st; box(cast, N0 - 0.75 - e, NY - 2.5 - e * 0.6, i ? N0 - 0.75 - e + 2.2 / st : N0, NY + 2.5 + e * 0.4, -0.02 + 0.02, 1.3 * (1 - i / st)) }

  // corner turrets: clasping buttresses under octagonal crocketed shafts
  const turret = (x: number, y: number, sx: number, sy: number, z0: number) => {
    box(stone, x - 0.95, y - 0.95, x + 0.95, y + 0.95, z0, 15.4, null)
    for (const [a, b, z] of [[0.45, 0.45, 11.3], [0.9, 0.9, 6.6]]) {
      const x0 = sx < 0 ? x - 0.95 - a : x - 0.7, x1 = sx < 0 ? x + 0.7 : x + 0.95 + a
      box(stone, x0, y - 0.7, x1, y + 0.7, z0, z, cast); box(stone, x - 0.7, sy < 0 ? y - 0.95 - b : y - 0.7, x + 0.7, sy < 0 ? y + 0.7 : y + 0.95 + b, z0, z, cast)
    }
    facet(cast, x, y, [[1.25, 15.35], [0.72, 16.4], [0.72, 16.45]], D ? 8 : 6)
  }
  turret(-36.45, -22.0, -1, -1, 0); pinnacle(-36.45, -22.0, 0.62, 16.4, 19.6, 21.9)
  turret(0.2, -21.9, 1, -1, 0); pinnacle(0.2, -21.9, 0.62, 16.4, 20.2, 22.4)
  // the taller north-east turret with its open lantern
  facet(cast, -0.3, -9.6, [[1.3, 14.0], [1.3, 20.6], [1.0, 21.2]], 8)
  lathe(oak, -0.3, -9.6, [[0.6, 21.1], [0.6, 24.2]], 6)
  for (let i = 0; i < 8; i++) { const a = ((i + 0.5) * Math.PI) / 4, X = -0.3 + 0.82 * Math.cos(a), Y = -9.6 + 0.82 * Math.sin(a); if (D || i % 2) box(cast, X - 0.13, Y - 0.13, X + 0.13, Y + 0.13, 21.1, 24.1, null) }
  facet(cast, -0.3, -9.6, [[0.7, 24.05], [1.0, 24.1], [1.12, 24.5], [0.95, 24.6], [0.5, 26.0], [0, 27.3]], 8)

  // the east gable, with its louvred triplet
  const E = east(N1)
  solid(stone, E, [[NY - 6.2, 0], [NY + 6.2, 0], [NY + 6.2, PAR + 0.6], [NY + 5.0, PAR + 0.6], [NY, RIDGE + 0.6], [NY - 5.0, PAR + 0.6], [NY - 6.2, PAR + 0.6]], -0.5, 0)
  solid(cast, E, ribbon([[NY + 5.05, PAR + 0.6], [NY, RIDGE + 0.6], [NY - 5.05, PAR + 0.6]].reverse() as XY[], 0.2), -0.6, 0.12)
  slab(cast, E, NY - 6.2, NY + 6.2, 17.3, 17.5, 0, 0.12)
  for (const [s, z] of [[-0.85, 20.0], [0, 20.9], [0.85, 20.0]]) flatShape(cast, E, lancet(NY + s, 0.7, 17.5, z - 0.8, z, n), 0.06)

  // ---------------------------------------------------------------- the tower
  const sq = (h: number) => rect(TX - h, TY - h, TX + h, TY + h)
  prism(stone, null, sq(3.35), 0, 19.6)
  for (const z of [1.75]) slabRing(cast, grow(sq(3.35), 0.14), z, z + 0.3)
  // paired buttresses at each corner, stepping back at 9 and 15 m
  const butt: [number, number, number][] = [[4.3, 0, 8.6], [3.95, 8.6, 14.6], [3.7, 14.6, 19.0]]
  butt.forEach(([o, z0, z1], k) => {
    for (const sx of [-1, 1]) for (const sy of [-1, 1]) {
      const a = 2.05, b = 3.35
      const X = (p: number, q: number) => [Math.min(TX + sx * p, TX + sx * q), Math.max(TX + sx * p, TX + sx * q)]
      const Y = (p: number, q: number) => [Math.min(TY + sy * p, TY + sy * q), Math.max(TY + sy * p, TY + sy * q)]
      const [x0, x1] = X(b - 0.02, o), [y0, y1] = Y(a, b), [x2, x3] = X(a, b), [y2, y3] = Y(b - 0.02, o)
      const next = butt[k + 1]?.[0] ?? 3.35, rise = k < 2 ? 0.75 : 1.4
      prism(stone, null, rect(x0, y0, x1, y1), z0, z1); prism(stone, null, rect(x2, y2, x3, y3), z0, z1)
      // the weathered set-off, or the little gable at the top
      const ox = TX + sx * o, nx = TX + sx * next, oy = TY + sy * o, ny = TY + sy * next
      quadO(cast, [ox, y0, z1], [ox, y1, z1], [nx, y1, z1 + rise], [nx, y0, z1 + rise], [sx, 0, 1])
      quadO(cast, [x2, oy, z1], [x3, oy, z1], [x3, ny, z1 + rise], [x2, ny, z1 + rise], [0, sy, 1])
      if (D && k === 2) { // the little gables at the belfry's foot
        const fx: Face = { o: [ox, 0, 0], n: [sx, 0] }, fy: Face = { o: [0, oy, 0], n: [0, sy] }, mx = (sx * (y0 + y1)) / 2, my = (-sy * (x2 + x3)) / 2
        for (const [f, m] of [[fx, mx], [fy, my]] as [Face, number][]) solid(cast, f, [[m - 0.72, z1 - 0.15], [m + 0.72, z1 - 0.15], [m, z1 + 1.75]], -0.3, 0.1)
      }
      for (const [y, e] of [[y0, -1], [y1, 1]]) triO(cast, [ox, y, z1], [nx, y, z1], [nx, y, z1 + rise], [0, e, 0])
      for (const [x, e] of [[x2, -1], [x3, 1]]) triO(cast, [x, oy, z1], [x, ny, z1], [x, ny, z1 + rise], [e, 0, 0])
    }
  })
  // the sloping table under the belfry
  const table = (h0: number, z0: number, h1: number, z1: number) => { const a = sq(h0), b = sq(h1); a.forEach((p, i) => { const j = (i + 1) % 4; cast.quad([p[0], p[1], z0], [a[j][0], a[j][1], z0], [b[j][0], b[j][1], z1], [b[i][0], b[i][1], z1]) }) }
  slabRing(cast, sq(3.5), 19.35, 19.65); table(3.5, 19.65, 2.75, 21.0)
  // the belfry: an open cast-stone stage of two tall lights a side
  const BH = 2.95
  prism(oak, null, sq(2.1), 20.6, 29.4)
  capRing(slate, sq(BH - 0.1), 30.3)
  const sides: [Face, number][] = [[west(TX - BH), -TY], [east(TX + BH), TY], [south(TY - BH), TX], [north(TY + BH), -TX]]
  for (const [f, s] of sides) {
    const L = 0.52, cx = 0.95
    extrudeShape(cast, f, [[s - BH, 20.6], [s - cx - L, 20.6], ...ogive(s - cx, L, 27.2, 28.5, n).reverse(), [s - cx + L, 20.6], [s + cx - L, 20.6], ...ogive(s + cx, L, 27.2, 28.5, n).reverse(), [s + cx + L, 20.6], [s + BH, 20.6], [s + BH, 29.0], [s - BH, 29.0]], -0.75, 0)
    slab(cast, f, s - 0.2, s + 0.2, 20.7, 26.6, 0, 0.42)
    slab(cast, f, s - 0.12, s + 0.12, 26.6, 31.1, 0, 0.2)
    if (D) for (const q of [-1, 1]) slab(cast, f, s + q * cx * 1.0 - 0.05, s + q * cx + 0.05, 21, 27.6, -0.6, -0.5)
    slab(stone, f, s - BH, s + BH, 29.0, 30.55, -0.35, 0)
    slab(cast, f, s - BH, s + BH, 28.95, 29.15, 0, 0.12)
    for (const q of D ? [-1.75, -1.05, -0.35, 0.35, 1.05, 1.75] : [-1.4, 0, 1.4]) { const w = D ? 0.2 : 0.35; slab(cast, f, s + q - w, s + q + w, 30.5, 31.15, -0.38, 0.05) }
    flatShape(stone, { o: f.o, n: [-f.n[0], -f.n[1]] }, box4(f, -s, 2 * BH, 29, 30.55), 0.35)
  }
  // angle turrets with their pinnacles
  for (const sx of [-1, 1]) for (const sy of [-1, 1]) {
    const x = TX + sx * 2.95, y = TY + sy * 2.95
    facet(cast, x, y, [[1.05, 19.4], [0.86, 21.2], [0.8, 26.2], [0.58, 27.0], [0.56, 27.1]], D ? 8 : 6)
    pinnacle(x, y, 0.55, 27.0, 32.0, 34.6)
    if (D) for (const z of [28.6, 29.5, 30.4, 31.3]) for (let j = 0; j < 4; j++) { const a = (j * Math.PI) / 2 + Math.PI / 4; box(cast, x + 0.58 * Math.cos(a) - 0.09, y + 0.58 * Math.sin(a) - 0.09, x + 0.58 * Math.cos(a) + 0.09, y + 0.58 * Math.sin(a) + 0.09, z, z + 0.2) }
  }
  // the spire: a plain stone octagon, and its weathercock
  const oct = (r: number, z: number): V3[] => Array.from({ length: 8 }, (_, i) => { const a = ((i + 0.5) * Math.PI) / 4; return [TX + r * Math.cos(a), TY + r * Math.sin(a), z] })
  stone.loft([oct(2.22, 30.3), oct(0.12, 52.2)])
  if (D) stone.cap(oct(0.12, 52.2), true)
  lathe(oak, TX, TY, [[0.2, 52.1], [0.22, 52.3], [0.05, 52.45], [0.05, 52.9], [0, 52.92]], 6)
  solid(oak, south(TY), [[-0.5, 53.25], [-0.32, 52.95], [-0.05, 52.8], [0.18, 52.85], [0.3, 53.05], [0.55, 53.2], [0.3, 53.3], [0.12, 53.05], [-0.2, 53.05], [-0.3, 53.3]].map(([s, z]) => [TX + s, z] as XY), -0.06, 0.06)
  // slit windows
  for (const [f, s, u] of [[west(TX - 3.35), -TY, 1], [north(TY + 3.35), -TX, 1], [south(TY - 3.35), TX, 0], [east(TX + 3.35), TY, 0]] as [Face, number, number][]) {
    for (const q of [-0.75, 0.75]) { proud(cast, f, box4(f, s + q, 0.75, 15.6, 18.6), 0, 0.08); flatShape(win, f, box4(f, s + q, 0.32, 15.9, 18.3), D ? 0.1 : 0.06) }
    if (!u) continue
    proud(cast, f, box4(f, s, 0.8, 10.0, 13.4), 0, 0.08); flatShape(win, f, box4(f, s, 0.36, 10.3, 13.1), D ? 0.1 : 0.06)
    if (f.n[0] < 0) pointed(f, s, 0.5, 3.4, 5.9, 6.6)
  }

  // --------------------------------------------------------------- the chapel
  const CX = -28.4, CW = 5.7, CN = 5.1
  prism(stone, null, rect(CX - CW, NY + NH, CX + CW, CN - 0.2), 0, 5.2)
  roof(false, NY + NH, CN - 0.3, CX, CW, 5.2, 11.0)
  gableEnd(stone, north(CN), -CX, CW, 0, 5.2, 11.0, 0.12)
  const cn = north(CN), ro = (r: number) => arc(-CX, 6.9, r, 0, 360, D ? 14 : 8).slice(0, -1)
  extrudeShape(cast, cn, ro(1.45), 0, 0.1); flatShape(win, cn, ro(1.0), 0.13)
  if (D) { extrudeShape(cast, cn, ro(0.32), 0.12, 0.2); for (let i = 0; i < 4; i++) { const a = (i * Math.PI) / 4, d: XY = [Math.cos(a), Math.sin(a)], e: XY = [-d[1] * 0.06, d[0] * 0.06]; extrudeShape(cast, cn, [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([p, q]) => [-CX + d[0] * p + e[0] * q, 6.9 + d[1] * p + e[1] * q] as XY), 0.12, 0.18) } }
  for (const [f, k] of [[west(CX - CW), -1], [east(CX + CW), 1]] as [Face, number][]) for (const y of [2.8, -0.6]) {
    const s = k * y
    if (D) slab(cast, f, s - 1.15, s + 1.15, 3.75, 3.95, 0, 0.16)
    proud(cast, f, box4(f, s, 2.2, 1.5, 3.7), 0, 0.09)
    for (const q of [-0.48, 0.48]) flatShape(win, f, archShape(s + q, 0.7, 1.75, 3.0, D ? 8 : 4), D ? 0.12 : 0.06)
  }
  // the lobby between chapel and tower, with its arched porch
  box(stone, TX - 1.2, TY + 3.3, CX - CW + 0.05, TY + 5.2, 0, 4.4, slate)
  pointed(west(TX - 1.2), -(TY + 4.3), 1.2, 0.3, 2.0, 3.1, 1, oak)

  // ---------------------------------------------------- the little east transepts
  for (const s of [-1, 1]) {
    const yo = s < 0 ? -24.3 : -6.35, f = s < 0 ? south(yo) : north(yo), y = [Math.min(yo, NY + s * NH), Math.max(yo, NY + s * NH)]
    prism(stone, null, rect(-6.3, y[0], 0.1, y[1]), 0, 11.2)
    roof(false, s < 0 ? yo + 0.3 : NY + NH, s < 0 ? NY - NH : yo - 0.3, -3.1, 3.2, 11.2, 14.6, 0)
    gableEnd(stone, f, s * 3.1, 3.2, 0, 11.2, 14.6)
    if (s < 0) pointed(f, -3.1, 1.9, 5.4, 9.6, 11.4, 3)
  }

  // ----------------------------------------------------------- the church house
  // ranges: [ridge along x?, a0, a1, centre, half width, eave, ridge]
  const G = 0 // brick runs down into the rising ground
  const wall = (p: Part, x0: number, y0: number, x1: number, y1: number, z: number) => prism(p, null, rect(x0, y0, x1, y1), G, z)
  // the south range beside the church, stone to the street and brick to the court
  wall(brick, -0.2, -24.0, 9.0, -3, 8.0)
  roof(false, -24.2, -2.9, 4.1, 5.0, 8.1, 13.15, 0.2)
  gableEnd(stone, south(-24.5), 4.1, 5.1, G, 8.1, 13.15, 0.1)
  // the range north of the court
  wall(brick, -0.8, -8.9, 36, 3, 8.2)
  roof(true, -0.8, 35.9, -2.95, 6.0, 8.3, 13.85, 0.2)
  gableEnd(brick, east(36.2), -2.95, 6.0, G, 8.3, 13.85, 0.1)
  // the east wing
  wall(brick, 26.4, -23.2, 35.4, -3, 8.0)
  roof(false, -23.3, -3, 30.9, 4.6, 8.1, 13.15, 0.3)
  gableEnd(brick, south(-23.5), 30.9, 4.7, G, 8.1, 13.15, 0.1)
  // the flat-roofed middle and its sloping west side
  box(brick, -0.8, -3, 14, 10, G, 12.05, slate)
  wall(brick, -4.6, -8.85, 0, 5.2, 7.9)
  // its slope runs into the ranges north and south of it in two valleys
  quadO(slate, [-4.9, -9.0, 7.9], [-4.9, 4.9, 7.9], [-0.8, 9.0, 12.4], [-0.8, -4.5, 12.4], [-1, 0, 1])
  triO(slate, [-4.9, -9.0, 7.9], [-0.8, -9.15, 8.1], [-0.8, -4.5, 12.4], [0, -1, 1])
  triO(slate, [-0.8, -4.55, 12.35], [-0.8, -1.35, 12.35], [-0.8, -2.95, 13.85], [-1, 0, 0])
  // the north-west range and its north gable
  wall(brick, -7.6, 5.1, 12, 17.7, 8.3)
  roof(true, -7.5, 15.8, 11.4, 6.3, 8.4, 15.05)
  triO(slate, [15.8, 10.4, 14.0], [15.8, 12.4, 14.0], [15.8, 11.4, 15.05], [1, 0, 0])
  gableEnd(brick, west(-7.8), -11.4, 6.3, G, 8.4, 15.05, 0.1)
  wall(brick, -5.2, 16, 5.0, 21.9, 8.1)
  roof(false, 11.4, 22.0, -0.1, 5.1, 8.2, 13.45)
  gableEnd(brick, north(22.2), 0.1, 5.1, G, 8.2, 13.45, 0.1)
  box(brick, 5.0, 17.5, 9.4, 19.6, G, 4.8, slate)
  // the north wing under a flat-topped mansard
  wall(brick, 9.3, 3, 22.2, 32.0, 9.75)
  const r0 = rect(9.0, -2.95, 22.5, 32.3), r1 = rect(13.2, -2.95, 18.6, 28.8)
  for (const i of [1, 2, 3]) { const j = (i + 1) % 4; slate.quad([...r0[i], 9.6] as V3, [...r0[j], 9.6] as V3, [...r1[j], 14.1] as V3, [...r1[i], 14.1] as V3) }
  quadO(slate, [9.0, -2.95, 9.6], [22.5, -2.95, 9.6], [18.6, -2.95, 14.1], [13.2, -2.95, 14.1], [0, -1, 0])
  capRing(slate, r1, 14.1); capRing(slate, r0, 9.6, false)

  // chimneys
  for (const [x, y, z, base] of [[8.0, -6.3, 15.5, 8], [25.9, -8.0, 15.75, 1.5]]) {
    box(brick, x - 0.8, y - (base < 5 ? 1.3 : 0.7), x + 0.8, y + 0.7, base, 10.4)
    box(brick, x - 0.48, y - 0.48, x + 0.48, y + 0.48, 10.4, z - 0.5, null, 0.16)
    box(brick, x - 0.62, y - 0.62, x + 0.62, y + 0.62, z - 0.5, z)
  }

  // the court: stone-dressed windows below, a jettied half-timbered storey above
  const timbered = (f: Face, s0: number, s1: number, z0: number, z1: number, lights: number[], jetty = 0.35) => {
    slab(cast, f, s0, s1, z0, z1, 0, jetty)
    slab(oak, f, s0, s1, z0 - 0.12, z0 + 0.22, 0, jetty + 0.08); slab(oak, f, s0, s1, z1 - 0.22, z1, 0, jetty + 0.08)
    const w = 1.5
    for (const s of lights) {
      flatShape(win, f, box4(f, s, w, z0 + 1.15, z1 - 0.3), jetty + 0.05)
      if (D) { for (const q of [-1, 1]) slab(oak, f, s + (q * w) / 2 - 0.08, s + (q * w) / 2 + 0.08, z0, z1, jetty, jetty + 0.09); slab(oak, f, s - w / 2, s + w / 2, z0 + 1.02, z0 + 1.17, jetty, jetty + 0.09) }
    }
    if (!D) { slab(oak, f, s0, s1, z0 + 1.0, z0 + 1.14, 0, jetty + 0.05); return }
    slab(oak, f, s0, s1, z0 + 1.02, z0 + 1.15, jetty, jetty + 0.06)
    const k = Math.round((s1 - s0) / 0.62)
    for (let i = 0; i <= k; i++) { const s = s0 + 0.07 + ((s1 - s0 - 0.14) * i) / k; const over = lights.some((l) => Math.abs(l - s) < w / 2 + 0.12); slab(oak, f, s - 0.07, s + 0.07, z0, over ? z0 + 1.05 : z1, jetty, jetty + 0.06) }
  }
  const TZ = 5.0, TT = 8.05
  const ce = east(9.0), cw = west(26.4), cs = south(-8.9)
  timbered(ce, -23.6, -9.0, TZ, TT, [-21.9, -18.4, -15.2, -12.0])
  timbered(cw, 9.0, 23.0, TZ, TT, [11.6, 15.0, 18.4, 21.3])
  timbered(cs, 9.4, 26.0, TZ, TT, [11.2, 14.0, 20.9, 23.2])
  mullioned(ce, -20.6, 3.2, 2.6, 4.5, 4, true); mullioned(ce, -16.6, 1.2, 2.6, 4.5, 2); mullioned(ce, -13.0, 1.2, 2.6, 4.5, 2)
  mullioned(cw, 14.5, 1.3, 2.6, 4.5, 2); mullioned(cw, 19.0, 3.0, 2.6, 4.5, 4, true)
  mullioned(cs, 12.4, 4.2, 2.6, 4.5, 6, true); mullioned(cs, 22.2, 3.9, 2.6, 4.5, 6, true)
  // the entrance bay
  const bay = south(-10.0), bx = 17.5
  wall(brick, bx - 1.75, -10.0 + 0.3, bx + 1.75, -8, 9.3)
  roof(false, -9.8, -4, bx, 1.8, 8.7, 11.2, 0.1)
  gableEnd(brick, bay, bx, 1.8, G, 8.7, 11.2, 0.2)
  proud(cast, bay, box4(bay, bx, 2.0, 2.0, 5.5), 0, 0.2)
  flatShape(oak, bay, archShape(bx, 1.15, 2.05, 4.0, D ? 8 : 5), D ? 0.23 : 0.06)
  mullioned(bay, bx, 1.2, 6.5, 8.4, 2, true)
  if (D) { for (const q of [-1, 1]) { slab(cast, bay, bx + q * 1.0 - 0.15, bx + q * 1.0 + 0.15, 2.0, 5.6, 0, 0.4); facet(cast, bx + q * 1.65, -9.85, [[0.2, 8.9], [0.24, 9.3], [0, 9.8]], 6) } facet(cast, bx, -9.8, [[0.16, 11.3], [0.2, 11.7], [0, 12.2]], 6) }

  // the stone gable to Orange Street
  const sg = south(-24.5)
  mullioned(sg, 4.9, 2.9, 1.9, 4.0, 4, true); mullioned(sg, 4.6, 3.2, 5.9, 7.4, 5); mullioned(sg, 4.1, 1.1, 9.4, 10.7, 2)
  if (D) mullioned(sg, 0.9, 1.0, 1.2, 3.0, 2)
  // the east wing's brick gable with its two-storey bay window
  const eg = south(-23.5), bw = 1.9
  prism(cast, cast, [[30.9 - bw, -23.5], [30.9 - 1.2, -24.5], [30.9 + 1.2, -24.5], [30.9 + bw, -23.5]], G + 1.5, 9.4)
  for (const [z0, z1] of [[3.2, 5.2], [6.5, 8.6]]) mullioned(south(-24.5), 30.9, 1.9, z0, z1, 3, true)
  if (D) for (const q of [-1, 1]) { const f: Face = { o: [30.9 + q * 1.55, -24.0, 0], n: [q * 0.819, -0.573] }; for (const [z0, z1] of [[3.2, 5.2], [6.5, 8.6]]) flatShape(win, f, box4(f, 0, 0.75, z0, z1), 0.04) }
  slab(brick, south(-24.5), 30.9 - 1.15, 30.9 + 1.15, 5.55, 6.2, 0, 0.08)
  mullioned(eg, 30.9, 1.1, 10.0, 11.3, 2)
  if (D) for (const q of [-1, 1]) for (let i = 0; i < 8; i++) { const w = i % 2 ? 0.35 : 0.6; slab(cast, eg, 30.9 + q * (4.7 - w / 2) - w / 2, 30.9 + q * (4.7 - w / 2) + w / 2, 2.4 + i * 0.75, 3.05 + i * 0.75, 0, 0.06) }

  // plain paired windows where no photo reaches (estimated), and the timbered west gable (p1)
  const pairs = (f: Face, list: number[], z: [number, number][]) => { for (const s of list) for (const [z0, z1] of z) mullioned(f, s, 1.7, z0, z1, 2) }
  const two: [number, number][] = [[3.4, 4.8], [5.9, 7.2]]
  pairs(east(35.4 + 0), [-20.5, -16.5, -12.5], two); pairs(east(36.2), [-5.6, -0.4], two)
  pairs(east(22.2), [6, 10.5, 15, 19.5, 24, 28.5], [[3.6, 5.2], [7.0, 8.6]]); pairs(north(32.0), [-20, -15.75, -11.5], [[2.8, 4.4], [6.6, 8.2]])
  pairs(west(9.3), [-22.5, -26, -29.5], [[2.8, 4.4], [6.6, 8.2]]); pairs(north(22.2), [-2.6, 2.6], [[1.9, 3.5], [5.6, 7.2]])
  pairs(west(-7.8), [-14.9, -11.4, -7.9], [[1.9, 3.8]])
  timbered(west(-7.8), -17.6, -5.2, 5.4, 8.4, [-14.9, -11.4, -7.9], 0.2)
  pairs(north(3.0), [-25.5, -29.5, -33.5], two)

  return [
    { part: stone, material: finish('grey-granite', 0xa9a69e) },
    { part: cast, material: finish('cast-stone', 0xecd6a6) },
    { part: slate, material: finish('slate-roof', 0x69717d) },
    { part: win, material: PALETTE.window },
    { part: brick, material: finish('church-house-brick', 0xb5806c) },
    { part: oak, material: finish('dark-oak', 0x5c5652) },
  ]
}

if (import.meta.main) for (const detail of [false, true]) await writeLod('ilm-first-presbyterian-church', 'First Presbyterian Church', build(detail), {}, detail)
