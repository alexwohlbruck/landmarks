/**
 * Hauptkirche St. Petri, Hamburg: the Brick Gothic hall church rebuilt after
 * the fire of 1842 (Alexis de Chateauneuf and Hermann Peter Fersenfeldt),
 * its 132 m west tower finished in 1878 with the copper spire by Johann
 * Hermann Maack: original procedural geometry, CC0-1.0.
 * bun generators/hamburg-st-petri.ts
 * Writes models/hamburg-st-petri.glb (Low) and
 * models/hamburg-st-petri.detail.glb (High).
 *
 * Model frame: x along the church's axis towards the east, y to the north,
 * z up, metres; bearing 357.8 (the axis runs 2.2 degrees north of east).
 * Origin = the centroid of the OSM outline way/34322749, 9.996721 E,
 * 53.550348 N. All plan coordinates below are in this frame.
 *
 * What makes it St. Petri, and how each is drawn
 * 1. The square brick west tower, 55 m to its cornice, with the tall west
 *    window, the round-headed belfry openings, and the four clock gables
 *    (dials on each) whose crossing roofs carry the spire; the gabled main
 *    portal under the west window, two smaller ones under the aisle windows.
 * 2. The tall octagonal copper spire to 132 m, dark grey-brown today
 *    (photos 2018-2023), with its portholes near the top and the gilt
 *    ball and vane.
 * 3. The hall church's huge dark slate roof (eaves 22.5 m, ridge 37.5 m),
 *    a brick gable at the west front, a hip to the east.
 * 4. The south front of four steep brick gables (Zwerchgiebel) over the
 *    outer south aisle, each with pinnacles and light green copper copings,
 *    tall Gothic windows between buttresses, and the two sandstone porches,
 *    each a wide middle arch between two narrow ones; four lower gables on
 *    the north side.
 * 5. The staggered three-apse east end: the polygonal choir under its own
 *    hipped roof, the two polygonal side chapels.
 *
 * Sources
 * - OSM, (c) OpenStreetMap contributors, ODbL: the outline way/34322749
 *   (height 22.5, the eaves) and its parts: 362580561 (tower body, 55 m),
 *   362580559/362580560 (the clock gables, 68.5 m), 362580557 (spire,
 *   132 m), 362580558 (the main roof, 37.5 m), 362583713/14/15/19 (the four
 *   south gables, 31.5 m), 362583716 (the choir roof, 34.5 m), 1327179546/7
 *   (the porches, 6 m).
 * - LGV Hamburg orthophoto 2024 (DOP) and LoD2-DE, Freie und Hansestadt
 *   Hamburg, LGV, Datenlizenz Deutschland Namensnennung 2.0
 *   (dl-de/by-2-0): the roof plan (ridge line, the north gables, the apse).
 *   LoD2 holds the church only as a flat block of 26.2 m (roof type 1000),
 *   so its height was not used for the ridge.
 * - Published (https://de.wikipedia.org/wiki/Hauptkirche_St._Petri_(Hamburg)):
 *   tower 132 m, copper-clad spire, viewing portholes at 123 m.
 * - Photos (Wikimedia Commons), opened and compared:
 *   "Petrikirche Hamburg 2022 07", "01", "03", "05", Dirtsc, CC BY-SA 4.0
 *     https://commons.wikimedia.org/wiki/File:Petrikirche_Hamburg_2022_07.jpg
 *   "Sankt.Petri.Suedansicht.Hamburg", Membeth, CC0
 *     https://commons.wikimedia.org/wiki/File:Sankt.Petri.Suedansicht.Hamburg.jpg
 *   "St. Petri (Hamburg-Altstadt).hf.phb.ajb", Ajepbah, CC BY-SA 3.0 de
 *     https://commons.wikimedia.org/wiki/File:St._Petri_(Hamburg-Altstadt).hf.phb.ajb.jpg
 *   "Phb dt 8278 St Petri", Dirtsc, CC BY-SA 3.0
 *     https://commons.wikimedia.org/wiki/File:Phb_dt_8278_St_Petri.jpg
 *   "20230318 St. Petri Hamburg 01", "02", Flocci Nivis, CC BY 4.0
 *     https://commons.wikimedia.org/wiki/File:20230318_St._Petri_Hamburg_02.jpg
 *   "Hamburg StPetri W Turm 2892 201409", Karlunun, CC BY-SA 4.0
 *     https://commons.wikimedia.org/wiki/File:Hamburg_StPetri_W_Turm_2892_201409.jpg
 *   "Hamburg kosciol sw Piotra 1", Andrzej Otrebski, CC BY-SA 4.0
 *     https://commons.wikimedia.org/wiki/File:Hamburg_kosciol_sw_Piotra_1.jpg
 *   "External view of St. Petri, Hamburg 03", "05", John Samuel, CC BY-SA 4.0
 *     https://commons.wikimedia.org/wiki/File:External_view_of_St._Petri,_Hamburg_05.jpg
 *
 * Measured / published / estimated
 * - Plan: OSM, checked on the 2024 orthophoto (the ridge sits at y 4.2,
 *   the gables' bays match the buttress jogs of the outline).
 * - Heights: OSM's parts (eaves 22.5, ridge 37.5, south gables 31.5, choir
 *   34.5, tower 55 / 68.5 / 132), checked on "Petrikirche Hamburg 2022 07"
 *   (taken from afar): tower cornice 54.5 m, gable tips 72 m when the tip is
 *   132 m. The tower's 13 m square is OSM's part, made square.
 * - Estimated from photos: windows (sills, springings), buttress and
 *   pinnacle heights, the north gables' height (29 m), the side chapels'
 *   roofs, the porches' arches, the clock dials (3.6 m), the portholes.
 * - Colours sampled from the photos: a deep red-brown brick, dark slate,
 *   the spire's dark grey-brown copper, light green copings and caps.
 * - Ground: the map's terrain rises up to 4.9 m towards the choir (the north-
 *   east corner), though the real streets are nearly level. The church is
 *   built from the street at the west front, LIFT (0.45 m) above the
 *   lowest drawn ground, so the west portals and the south porches stand
 *   free to their feet. The east end sinks up to 4.5 m: only plain wall
 *   is hidden, the choir's window sills and stone course stay clear.
 *   Raising the church to free the apse would put every door on a plinth.
 * - Night: the walls and tower are floodlit to the clock gables; the spire
 *   and roofs stay dark; windows glow faintly.
 */
import { Part, writeGlb, type MaterialSpec, type V3 } from './mesh'
import { PALETTE, finish } from './palette'

type XY = [number, number]

// The map's terrain, metres above 11.76 m; rows z = -40..40 (south +),
// columns x = -40..40, step 5, in the model frame (tools/terrain.ts grid).
const TERRAIN = [
  [3.0, 3.2, 3.2, 3.3, 3.3, 3.4, 3.4, 3.6, 3.8, 4.2, 4.7, 5.2, 5.9, 6.7, 7.6, 8.6, 9.6],
  [2.6, 2.7, 2.7, 2.8, 2.7, 2.7, 2.8, 2.9, 3.1, 3.5, 4.0, 4.6, 5.3, 6.1, 7.1, 8.1, 9.2],
  [2.3, 2.3, 2.3, 2.3, 2.2, 2.2, 2.2, 2.3, 2.6, 2.9, 3.5, 4.1, 4.9, 5.7, 6.7, 7.7, 8.8],
  [2.0, 2.1, 2.0, 2.0, 1.9, 1.8, 1.8, 1.8, 2.1, 2.5, 3.0, 3.7, 4.5, 5.4, 6.3, 7.4, 8.5],
  [1.9, 1.9, 1.8, 1.7, 1.6, 1.5, 1.4, 1.5, 1.8, 2.2, 2.7, 3.4, 4.2, 5.1, 6.1, 7.1, 8.3],
  [1.8, 1.8, 1.7, 1.6, 1.4, 1.3, 1.2, 1.3, 1.5, 1.9, 2.4, 3.1, 3.9, 4.8, 5.8, 6.9, 8.1],
  [1.7, 1.7, 1.7, 1.5, 1.4, 1.2, 1.1, 1.2, 1.4, 1.7, 2.2, 2.9, 3.7, 4.5, 5.6, 6.7, 7.9],
  [1.8, 1.7, 1.6, 1.5, 1.3, 1.1, 1.1, 1.1, 1.3, 1.6, 2.0, 2.7, 3.4, 4.3, 5.3, 6.4, 7.7],
  [1.8, 1.7, 1.7, 1.5, 1.3, 1.2, 1.1, 1.1, 1.2, 1.4, 1.9, 2.4, 3.1, 4.0, 5.0, 6.1, 7.4],
  [1.9, 1.8, 1.7, 1.5, 1.3, 1.2, 1.1, 1.0, 1.1, 1.3, 1.7, 2.2, 2.8, 3.6, 4.6, 5.7, 7.0],
  [1.9, 1.9, 1.7, 1.5, 1.4, 1.2, 1.1, 1.0, 1.0, 1.2, 1.5, 1.9, 2.4, 3.2, 4.1, 5.2, 6.5],
  [2.0, 1.9, 1.7, 1.5, 1.4, 1.2, 1.1, 1.0, 1.0, 1.0, 1.2, 1.5, 2.0, 2.7, 3.6, 4.6, 5.9],
  [2.1, 1.9, 1.7, 1.6, 1.4, 1.2, 1.1, 1.0, 0.9, 0.9, 0.9, 1.2, 1.5, 2.1, 3.0, 4.0, 5.1],
  [2.1, 1.9, 1.7, 1.6, 1.4, 1.3, 1.1, 0.9, 0.8, 0.7, 0.7, 0.8, 1.1, 1.6, 2.3, 3.2, 4.3],
  [2.2, 2.0, 1.8, 1.6, 1.5, 1.3, 1.1, 0.9, 0.7, 0.6, 0.5, 0.5, 0.7, 1.1, 1.6, 2.4, 3.4],
  [2.3, 2.1, 1.8, 1.7, 1.5, 1.3, 1.2, 0.9, 0.7, 0.5, 0.3, 0.2, 0.3, 0.6, 1.0, 1.7, 2.5],
  [2.5, 2.2, 1.9, 1.7, 1.5, 1.4, 1.2, 1.0, 0.7, 0.4, 0.2, 0.0, 0.0, 0.2, 0.5, 1.0, 1.6],
]
function ground(x: number, y: number) {
  const fx = Math.min(15.999, Math.max(0, (x + 40) / 5)), fz = Math.min(15.999, Math.max(0, (-y + 40) / 5))
  const i = Math.floor(fz), j = Math.floor(fx), u = fz - i, v = fx - j
  const a = TERRAIN[i][j], b = TERRAIN[i][j + 1], c = TERRAIN[i + 1][j], d = TERRAIN[i + 1][j + 1]
  return (a * (1 - v) + b * v) * (1 - u) + (c * (1 - v) + d * v) * u
}

/** The walls' plan, counter-clockwise, buttresses left off (OSM, simplified). */
const BODY: XY[] = [
  [-29.7, -11.2], [-19.2, -11.2], [-19.2, -14.7], [-15.1, -14.7], [-15.1, -19.1], [20.1, -19.1],
  [20.1, -14.5], [23.9, -11.8], [25.2, -5.4], [25.2, -3.6], [28.7, -3.6], [33.4, 0.4], [33.6, 5.8],
  [29.2, 9.5], [25.1, 9.8], [23.9, 14.1], [22.3, 17.2], [18.8, 17.3], [-29.7, 17.3],
]
const GMIN = Math.min(...BODY.map(([x, y]) => ground(x, y)))
/** Heights are above the street at the west front; the lowest ground under the walls is z = 0. */
const LIFT = ground(-31, 3) - GMIN
const Z = (h: number) => (h <= 0 ? 0 : h + LIFT)

const EAVE = 22.5, RIDGE = 37.5, RY = 4.15 // the main roof: eaves, ridge, the ridge's y
const TX = -23.2, TY = 3.0, TH = 6.5 // the tower's centre and half width
const SOUTH = -19.1, NORTH = 17.3
const SBAYS: [number, number][] = [[-13.4, -7.1], [-5.7, 0.8], [2.3, 9.1], [11.0, 18.5]] // the south gables (OSM)
const NBAYS: [number, number][] = [[-15.1, -7.4], [-5.8, 0.8], [2.2, 8.7], [10.1, 17.6]] // the north gables (DOP)

function build(detail: boolean) {
  const brick = new Part()
  const slate = new Part()  // the church's roofs
  const spire = new Part()  // the spire and the tower's gable roofs: dark copper
  const green = new Part()  // copings, caps, pinnacle tops, ridge lines: light green copper
  const stone = new Part()  // porches, dials, string courses: light sandstone
  const win = new Part()
  const seg = detail ? 16 : 10

  /** A planar polygon (model heights), its winding chosen to face `out`. */
  function rawPoly(part: Part, q: V3[], out: V3) {
    let n: V3 = [0, 0, 0]
    q.forEach((a, i) => {
      const b = q[(i + 1) % q.length]
      n = [n[0] + (a[1] - b[1]) * (a[2] + b[2]), n[1] + (a[2] - b[2]) * (a[0] + b[0]), n[2] + (a[0] - b[0]) * (a[1] + b[1])]
    })
    const pts = n[0] * out[0] + n[1] * out[1] + n[2] * out[2] < 0 ? [...q].reverse() : q
    for (let i = 1; i < pts.length - 1; i++) {
      const [a, b, c] = [pts[0], pts[i], pts[i + 1]]
      const area = Math.hypot((b[1] - a[1]) * (c[2] - a[2]) - (b[2] - a[2]) * (c[1] - a[1]), (b[2] - a[2]) * (c[0] - a[0]) - (b[0] - a[0]) * (c[2] - a[2]), (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0]))
      if (area > 1e-6) part.tri(a, b, c)
    }
  }
  /** The same with street heights. */
  const poly = (part: Part, pts: V3[], out: V3) => rawPoly(part, pts.map(([x, y, h]): V3 => [x, y, Z(h)]), out)

  /** A vertical prism over a convex counter-clockwise ring. */
  function prism(part: Part, ring: XY[], h0: number, h1: number, top: Part | null = part) {
    ring.forEach((a, i) => {
      const b = ring[(i + 1) % ring.length]
      poly(part, [[a[0], a[1], h0], [b[0], b[1], h0], [b[0], b[1], h1], [a[0], a[1], h1]], [b[1] - a[1], a[0] - b[0], 0])
    })
    if (top) poly(top, ring.map(([x, y]): V3 => [x, y, h1]), [0, 0, 1])
  }
  const rect = (x0: number, x1: number, y0: number, y1: number): XY[] => [[x0, y0], [x1, y0], [x1, y1], [x0, y1]]
  const ngon = (cx: number, cy: number, r: number, n: number, phase = 0): XY[] =>
    Array.from({ length: n }, (_, i) => [cx + r * Math.cos(phase + 2 * Math.PI * i / n), cy + r * Math.sin(phase + 2 * Math.PI * i / n)] as XY)
  /** A pinnacle: a square shaft in brick, a green pyramid cap. */
  function pinnacle(x: number, y: number, h0: number, h1: number, r: number, cap = 0.45) {
    const hc = h1 - (h1 - h0) * cap
    prism(brick, rect(x - r, x + r, y - r, y + r), h0, hc, null)
    const sq = rect(x - r * 1.15, x + r * 1.15, y - r * 1.15, y + r * 1.15)
    sq.forEach((a, i) => { const b = sq[(i + 1) % 4]; poly(green, [[a[0], a[1], hc], [b[0], b[1], hc], [x, y, h1]], [(a[0] + b[0]) / 2 - x, (a[1] + b[1]) / 2 - y, r]) })
  }
  /** A flat cap over a simple (possibly concave) counter-clockwise ring, by ear clipping. */
  function flatCap(part: Part, ring: XY[], h: number) {
    const pts = ring.map((p) => p)
    const cross = (a: XY, b: XY, c: XY) => (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0])
    let guard = 0
    while (pts.length > 3 && guard++ < 500) {
      for (let i = 0; i < pts.length; i++) {
        const a = pts[(i + pts.length - 1) % pts.length], b = pts[i], c = pts[(i + 1) % pts.length]
        if (cross(a, b, c) <= 1e-9) continue
        const inside = pts.some((p) => p !== a && p !== b && p !== c && cross(a, b, p) >= 0 && cross(b, c, p) >= 0 && cross(c, a, p) >= 0)
        if (inside) continue
        poly(part, [[a[0], a[1], h], [b[0], b[1], h], [c[0], c[1], h]], [0, 0, 1])
        pts.splice(i, 1)
        break
      }
    }
    if (pts.length === 3) poly(part, pts.map(([x, y]): V3 => [x, y, h]), [0, 0, 1])
  }

  /** A wall's frame: s along it left to right seen from outside, d out of it. */
  function face(a: XY, b: XY) {
    const L = Math.hypot(b[0] - a[0], b[1] - a[1]), t: XY = [(b[0] - a[0]) / L, (b[1] - a[1]) / L], out: XY = [t[1], -t[0]]
    const P = (s: number, h: number, d = 0): V3 => [a[0] + t[0] * s + out[0] * d, a[1] + t[1] * s + out[1] * d, h]
    const N: V3 = [out[0], out[1], 0]
    const quad = (part: Part, s: number, w: number, h0: number, h1: number, d = 0.06) =>
      poly(part, [P(s - w / 2, h0, d), P(s + w / 2, h0, d), P(s + w / 2, h1, d), P(s - w / 2, h1, d)], N)
    /** A pointed arch outline from the left springing over the apex to the right one. */
    const pointed = (s: number, w: number, spring: number, d: number, n: number): V3[] => {
      const R = w, pts: V3[] = []
      for (let i = 0; i <= 2 * n; i++) {
        const u = (Math.min(i, 2 * n - i) / n) * Math.PI / 3, sg = i <= n ? -1 : 1 // even steps along each 60 degree arc
        pts.push(P(s + sg * (R * Math.cos(u) - w / 2), spring + R * Math.sin(u), d))
      }
      return pts
    }
    /** A pointed window: jambs from h0 to the springing, then the arch. */
    const lancet = (part: Part, s: number, w: number, h0: number, spring: number, d = 0.06, n = detail ? 5 : 3) =>
      poly(part, [P(s - w / 2, h0, d), P(s + w / 2, h0, d), ...pointed(s, w, spring, d, n).reverse()], N)
    /** A round-headed opening. */
    const arched = (part: Part, s: number, w: number, h0: number, spring: number, d = 0.06, n = detail ? 8 : 4) => {
      const pts: V3[] = [P(s - w / 2, h0, d), P(s + w / 2, h0, d)]
      for (let i = 0; i <= n; i++) pts.push(P(s + (w / 2) * Math.cos(Math.PI * i / n), spring + (w / 2) * Math.sin(Math.PI * i / n), d))
      poly(part, pts, N)
    }
    const disc = (part: Part, s: number, h: number, r: number, d = 0.06, n = seg) =>
      poly(part, Array.from({ length: n }, (_, i) => P(s + r * Math.cos(2 * Math.PI * i / n), h + r * Math.sin(2 * Math.PI * i / n), d)), N)
    /** A block standing out of the wall. */
    const block = (part: Part, s: number, w: number, h0: number, h1: number, d: number, top: Part | null = part) => {
      const [p, q] = [s - w / 2, s + w / 2]
      poly(part, [P(p, h0, d), P(q, h0, d), P(q, h1, d), P(p, h1, d)], N)
      poly(part, [P(p, h0, 0), P(p, h0, d), P(p, h1, d), P(p, h1, 0)], [-t[0], -t[1], 0])
      poly(part, [P(q, h0, 0), P(q, h0, d), P(q, h1, d), P(q, h1, 0)], [t[0], t[1], 0])
      if (top) poly(top, [P(p, h1, 0), P(q, h1, 0), P(q, h1, d), P(p, h1, d)], [0, 0, 1])
    }
    /** A detail-model tracery set in a pointed window: mullions, a transom, an oculus ring. */
    const tracery = (s: number, w: number, h0: number, spring: number, lights: number) => {
      if (!detail) return
      const bar = 0.24
      for (let i = 1; i < lights; i++) block(stone, s - w / 2 + w * i / lights, bar, h0, spring + w * 0.3, 0.16, null)
      quad(stone, s, w, h0 + (spring - h0) * 0.5 - bar / 2, h0 + (spring - h0) * 0.5 + bar / 2, 0.12)
      const r = w * 0.2, c = spring + w * 0.45, n = 10
      for (let i = 0; i < n; i++) {
        const u = 2 * Math.PI * i / n, v = 2 * Math.PI * (i + 1) / n
        poly(stone, [P(s + r * Math.cos(u), c + r * Math.sin(u), 0.12), P(s + (r + 0.22) * Math.cos(u), c + (r + 0.22) * Math.sin(u), 0.12), P(s + (r + 0.22) * Math.cos(v), c + (r + 0.22) * Math.sin(v), 0.12), P(s + r * Math.cos(v), c + r * Math.sin(v), 0.12)], N)
      }
    }
    /**
     * A big church window: a moulded brick reveal standing 0.3 m proud
     * (jambs, the arch band, a sandstone sill), the glazing, and in the
     * detail model its tracery.
     */
    const big = (s: number, w: number, h0: number, spring: number, lights: number) => {
      const n = detail ? 6 : 4, R = 0.4, D = 0.3
      for (const sg of [-1, 1]) block(brick, s + sg * (w / 2 + R / 2), R, h0, spring, D, null)
      const o = pointed(s, w + 2 * R, spring, D, n), i = pointed(s, w, spring, D, n)
      for (let k = 0; k < o.length - 1; k++) poly(brick, [o[k], o[k + 1], i[k + 1], i[k]], N)
      const oi = pointed(s, w, spring, 0, n)
      for (let k = 0; k < i.length - 1; k++) {
        const m = i[k], c = P(s, spring, D / 2)
        poly(brick, [i[k], i[k + 1], oi[k + 1], oi[k]], [c[0] - m[0], c[1] - m[1], c[2] - m[2]])
      }
      block(stone, s, w + 2 * R + 0.2, h0 - 0.35, h0, D + 0.12)
      lancet(win, s, w, h0, spring, 0.06)
      tracery(s, w, h0, spring, lights)
    }
    /**
     * A gabled brick portal standing D proud of the wall: a pointed opening
     * `w` wide, doors to its springing under a glazed head, `g` wide, its
     * gable from `hb` to `ht` with a sandstone coping.
     */
    const portal = (s: number, w: number, spring: number, g: number, hb: number, ht: number) => {
      const D = 0.7, n = detail ? 6 : 3, arc = pointed(s, w, spring, D, n), in0 = pointed(s, w, spring, 0.14, n)
      poly(brick, [P(s - g / 2, hb, D), P(s - g / 2, spring, D), ...arc.slice(0, n + 1), P(s, ht, D)], N)
      poly(brick, [P(s + g / 2, hb, D), P(s, ht, D), ...arc.slice(n), P(s + g / 2, spring, D)], N)
      for (const sg of [-1, 1]) {
        const a = s + sg * w / 2, b = s + sg * g / 2
        poly(brick, [P(a, 0, D), P(b, 0, D), P(b, spring, D), P(a, spring, D)], N)
        poly(brick, [P(b, 0, 0), P(b, 0, D), P(b, hb, D), P(b, hb, 0)], [t[0] * sg, t[1] * sg, 0])
        poly(brick, [P(a, 0, 0.14), P(a, 0, D), P(a, spring, D), P(a, spring, 0.14)], [-t[0] * sg, -t[1] * sg, 0])
        // The coping: a raking band on the front, and its top back to the wall.
        poly(stone, [P(b, hb - 0.35, D + 0.1), P(b, hb, D + 0.1), P(s, ht, D + 0.1), P(s, ht - 0.5, D + 0.1)], N)
        poly(stone, [P(b, hb, 0), P(b, hb, D + 0.1), P(s, ht, D + 0.1), P(s, ht, 0)], [t[0] * sg, t[1] * sg, 1])
      }
      for (let k = 0; k < arc.length - 1; k++) {
        const c = P(s, spring, 0)
        poly(brick, [arc[k], arc[k + 1], in0[k + 1], in0[k]], [c[0] - arc[k][0], c[1] - arc[k][1], c[2] - arc[k][2] - 0.1])
      }
      quad(spire, s, w, 0, spring, 0.14)
      poly(win, in0, N)
      block(stone, s, w, spring - 0.15, spring + 0.1, 0.24)
      if (detail) { block(stone, s, 0.16, 0, spring + w * 0.5, 0.22, null); block(stone, s, 0.35, ht - 0.2, ht + 0.8, D + 0.12) }
    }
    return { L, t, out, P, N, quad, pointed, lancet, arched, disc, block, tracery, big, portal }
  }

  // ===== Walls ==============================================================
  BODY.forEach((a, i) => {
    const b = BODY[(i + 1) % BODY.length]
    poly(brick, [[a[0], a[1], 0], [b[0], b[1], 0], [b[0], b[1], EAVE], [a[0], a[1], EAVE]], [b[1] - a[1], a[0] - b[0], 0])
  })
  flatCap(slate, BODY, EAVE)
  // The eaves' green gutter line and a sandstone plinth course in the detail model.
  if (detail) BODY.forEach((a, i) => {
    const b = BODY[(i + 1) % BODY.length], f = face(a, b)
    if (i < BODY.length - 1) f.quad(green, f.L / 2, f.L, EAVE - 0.35, EAVE, 0.12) // the west front runs on into its gable
    const h = (a[0] + b[0]) / 2 > 19.5 ? 4.9 : 2.2 // it runs higher round the choir and the chapels (External view 05)
    f.quad(stone, f.L / 2, f.L, h, h + 0.3, 0.08)
  })

  // ===== Roofs ==============================================================
  // The main roof: a brick gable at the west front, a hip to the east.
  {
    const x0 = -29.7, x1 = 19.0, yS = -9.2, yN = 17.5, hw = (yN - yS) / 2, xr = x1 - hw * 0.9
    poly(slate, [[x0, yS - 0.3, EAVE], [x1 + 0.3, yS - 0.3, EAVE], [xr, RY, RIDGE], [x0, RY, RIDGE]], [0, -1, 1])
    poly(slate, [[x0, yN + 0.3, EAVE], [x0, RY, RIDGE], [xr, RY, RIDGE], [x1 + 0.3, yN + 0.3, EAVE]], [0, 1, 1])
    poly(slate, [[x1 + 0.3, yS - 0.3, EAVE], [x1 + 0.3, yN + 0.3, EAVE], [xr, RY, RIDGE]], [1, 0, 1])
    // The overhang past the west gable stops at the tower.
    const onRoof = (y: number) => RIDGE - (RIDGE - EAVE) * Math.abs(y - RY) / (hw + 0.3)
    for (const [p, q] of [[yS - 0.3, TY - TH], [TY + TH, yN + 0.3]]) poly(slate, [[x0 - 0.3, p, onRoof(p)], [x0, p, onRoof(p)], [x0, q, onRoof(q)], [x0 - 0.3, q, onRoof(q)]], [0, 0, 1])
    poly(brick, [[x0, yS, EAVE], [x0, yN, EAVE], [x0, RY, RIDGE]], [-1, 0, 0])
    poly(brick, [[x0, yS, EAVE], [x0, yN, EAVE], [x0, RY, RIDGE]], [1, 0, 0])
    if (detail) {
      // Green ridge and hip lines.
      const line = (p: V3, q: V3) => {
        const dx = q[0] - p[0], dy = q[1] - p[1], l = Math.hypot(dx, dy), nx = -dy / l * 0.18, ny = dx / l * 0.18
        poly(green, [[p[0] + nx, p[1] + ny, p[2] + 0.1], [q[0] + nx, q[1] + ny, q[2] + 0.1], [q[0] - nx, q[1] - ny, q[2] + 0.1], [p[0] - nx, p[1] - ny, p[2] + 0.1]], [0, 0, 1])
      }
      line([x0, RY, RIDGE], [xr, RY, RIDGE])
      line([xr, RY, RIDGE], [x1 + 0.3, yS - 0.3, EAVE])
      line([xr, RY, RIDGE], [x1 + 0.3, yN + 0.3, EAVE])
    }
    // The west front's raking copings in green.
    const f = face([x0, yS], [x0, yN])
    // They stop at the tower, whose openings they would cross.
    const at = (y: number): [number, number] => [y, RIDGE - (RIDGE - EAVE) * Math.abs(y - RY) / hw]
    for (const [p, q] of [[[yS, EAVE], at(TY - TH)], [at(TY + TH), [yN, EAVE]]] as [number, number][][]) {
      const s0 = p[0] - yS, s1 = q[0] - yS
      poly(green, [f.P(s0, p[1], 0.25), f.P(s1, q[1], 0.25), f.P(s1, q[1] + 0.4, 0.25), f.P(s0, p[1] + 0.4, 0.25)], [-1, 0, 0])
    }
  }
  /** A gabled roof running along y from the wall line `y0` inward to `y1`, between x0 and x1, with its brick gable wall at y0. */
  function crossGable(x0: number, x1: number, y0: number, y1: number, eave: number, ridge: number, pin: boolean) {
    const xc = (x0 + x1) / 2, sgn = Math.sign(y0 - y1), o = 0.25
    poly(spire, [[x0 - o, y0 + sgn * 0.3, eave], [xc, y0 + sgn * 0.3, ridge], [xc, y1, ridge], [x0 - o, y1, eave]], [-1, 0, 0.5])
    poly(spire, [[x1 + o, y0 + sgn * 0.3, eave], [x1 + o, y1, eave], [xc, y1, ridge], [xc, y0 + sgn * 0.3, ridge]], [1, 0, 0.5])
    const f = sgn < 0 ? face([x0, y0], [x1, y0]) : face([x1, y0], [x0, y0])
    poly(brick, [f.P(0, eave), f.P(x1 - x0, eave), f.P((x1 - x0) / 2, ridge)], f.N)
    // The coping, standing a little proud, in green copper.
    const w = x1 - x0
    for (const [s0, h0, s1, h1] of [[0, eave, w / 2, ridge], [w / 2, ridge, w, eave]]) {
      poly(green, [f.P(s0, h0, 0.2), f.P(s1, h1, 0.2), f.P(s1, h1 + 0.45, 0.2), f.P(s0, h0 + 0.45, 0.2)], f.N)
      if (detail) poly(green, [f.P(s0, h0 + 0.45, 0.2), f.P(s1, h1 + 0.45, 0.2), f.P(s1, h1 + 0.45, -0.3), f.P(s0, h0 + 0.45, -0.3)], [0, 0, 1])
    }
    if (detail) {
      // A row of blind arches along the gable's foot and a stepped niche under the windows.
      for (let i = 0; i < 6; i++) f.arched(spire, 0.7 + i * (w - 1.4) / 5, 0.5, eave + 0.4, eave + 1.1, 0.06, 4)
      f.lancet(spire, w / 2, 0.6, eave + 4.6, eave + 5.6, 0.06)
    }
    f.quad(stone, w / 2, w - 0.4, eave - 0.1, eave + 0.15, 0.18)
    // Two small windows in the gable, a pinnacle at its tip and at its feet.
    for (const sg of [-1, 1]) f.lancet(win, w / 2 + sg * 0.95, 0.75, eave + 2.0, eave + 3.4, 0.06)
    if (pin) {
      const tip = f.P(w / 2, 0, 0.15)
      pinnacle(tip[0], tip[1], ridge - 0.3, ridge + 2.2, 0.3, 0.6)
    }
    return f
  }
  SBAYS.forEach(([x0, x1]) => crossGable(x0, x1, SOUTH, -1.4, EAVE, 31.5, true))
  NBAYS.forEach(([x0, x1]) => crossGable(x0, x1, NORTH, 10.0, EAVE, 29.0, true))
  /** Hipped roofs over convex rings: each edge's plane, clipped where another edge's is nearer. */
  function envelopeRoof(part: Part, ring: XY[], eave: number, slope: number, skip: number[] = []) {
    const n = ring.length
    const norm = (v: XY): XY => { const l = Math.hypot(v[0], v[1]) || 1; return [v[0] / l, v[1] / l] }
    const lines = ring.map((a, i) => {
      const b = ring[(i + 1) % n], e = norm([b[0] - a[0], b[1] - a[1]]), nn: XY = [-e[1], e[0]]
      return { d: (p: XY) => (skip.includes(i) ? 1e9 : (p[0] - a[0]) * nn[0] + (p[1] - a[1]) * nn[1]) }
    })
    const clip = (pts: XY[], f: (p: XY) => number) => {
      const res: XY[] = []
      for (let i = 0; i < pts.length; i++) {
        const p = pts[i], q = pts[(i + 1) % pts.length], fp = f(p), fq = f(q)
        if (fp <= 1e-9) res.push(p)
        if ((fp < -1e-9 && fq > 1e-9) || (fp > 1e-9 && fq < -1e-9)) { const k = fp / (fp - fq); res.push([p[0] + (q[0] - p[0]) * k, p[1] + (q[1] - p[1]) * k]) }
      }
      return res
    }
    lines.forEach((L, i) => {
      if (skip.includes(i)) return
      let region: XY[] = [...ring]
      lines.forEach((M, j) => { if (j !== i) region = clip(region, (p) => L.d(p) - M.d(p)) })
      if (region.length >= 3) poly(part, region.map((p): V3 => [p[0], p[1], eave + L.d(p) * slope]), [0, 0, 1])
    })
  }
  // The choir: polygonal east end, ridge 34.5 m.
  const CHOIR: XY[] = [[10.3, -3.6], [28.7, -3.6], [33.4, 0.4], [33.6, 5.8], [29.2, 9.5], [10.3, 9.8]]
  envelopeRoof(slate, CHOIR.map(([x, y]) => [x + (x > 20 ? 0.3 : 0), y + (y > 3 ? 0.3 : -0.3)] as XY), EAVE, 12 / 6.9)
  // The side chapels' roofs, north-east and south-east.
  envelopeRoof(slate, [[18.8, 9.8], [25.1, 9.8], [23.9, 14.1], [22.3, 17.2], [18.8, 17.5]], EAVE, 1.1)
  envelopeRoof(slate, [[18.8, -19.1], [20.1, -19.1], [20.1, -14.5], [23.9, -11.8], [25.2, -5.4], [25.2, -3.6], [18.8, -3.6]], EAVE, 1.1)

  // ===== Buttresses =========================================================
  /** A stepped buttress on wall face f at s, with a green cap, and a pinnacle when asked. */
  function buttress(f: ReturnType<typeof face>, s: number, w: number, d: number, h: number, pin: number) {
    f.block(brick, s, w, 0, h * 0.55, d, null)
    f.block(brick, s, w, h * 0.55, h, d * 0.7, null)
    poly(green, [f.P(s - w / 2, h, d * 0.7), f.P(s + w / 2, h, d * 0.7), f.P(s + w / 2, h + 0.8, 0), f.P(s - w / 2, h + 0.8, 0)], [f.N[0], f.N[1], 1])
    poly(green, [f.P(s - w / 2, h, 0), f.P(s - w / 2, h, d * 0.7), f.P(s - w / 2, h + 0.8, 0)], [-f.t[0], -f.t[1], 0])
    poly(green, [f.P(s + w / 2, h, 0), f.P(s + w / 2, h + 0.8, 0), f.P(s + w / 2, h, d * 0.7)], [f.t[0], f.t[1], 0])
    if (pin > h) { const p = f.P(s, 0, 0.1); pinnacle(p[0], p[1], h - 0.5, pin, 0.55) }
  }
  const fS = face([-15.1, SOUTH], [20.1, SOUTH]) // the south wall, s = x + 15.1
  for (const x of [-14.3, -6.4, 1.55, 10.05, 19.2]) buttress(fS, x + 15.1, 1.6, 2.5, 19, 26.5)
  const fN = face([18.8, NORTH], [-29.7, NORTH]) // the north wall, s = 18.8 - x
  for (const x of [-23.3, -16.0, -6.6, 1.5, 9.4, 18.2]) buttress(fN, 18.8 - x, 1.5, 2.0, 18, 24.5)
  const fW = face([-29.7, 17.3], [-29.7, -11.2]) // the west front, s = 17.3 - y
  for (const y of [-11.2, 17.0]) buttress(fW, 17.3 - y, 1.6, 1.6, 15, 0)
  for (const y of [TY - TH - 0.3, TY + TH + 0.3]) buttress(fW, 17.3 - y, 1.4, 1.6, 21, 0)

  // ===== Windows ============================================================
  // South: the outer bays' paired lancets, the middle bays' big traceried windows, the porches.
  SBAYS.forEach(([x0, x1], k) => {
    const s = (x0 + x1) / 2 + 15.1, w = x1 - x0
    if (k === 1 || k === 2) {
      fS.big(s, 4.3, 9.0, 16.4, 3)
      for (const sg of [-1, 1]) fS.quad(win, s + sg * 1.0, 1.1, 2.6, 7.6)
    } else {
      for (const sg of [-1, 1]) fS.big(s + sg * 1.6, 2.1, 8.0, 16.8, 2)
      // The porch: a sandstone front with three pointed arches.
      const p = face([x0, SOUTH - 2.0], [x1, SOUTH - 2.0])
      prism(brick, rect(x0, x1, SOUTH - 2.0, SOUTH), 0, 6.0, stone)
      p.quad(stone, w / 2, w, 0, 6.0, 0.06)
      // A wide middle arch between two narrow ones on slender piers (dark
      // recesses), their archivolts, the glazed door in the middle.
      const n = detail ? 6 : 4
      for (const [c, aw, sp] of [[0.17 * w, 0.2 * w, 2.9], [0.5 * w, 0.36 * w, 2.9], [0.83 * w, 0.2 * w, 2.9]]) {
        p.lancet(spire, c, aw, 0, sp, 0.12, n)
        const R = 0.22, o = p.pointed(c, aw + 2 * R, sp, 0.2, n), q = p.pointed(c, aw, sp, 0.2, n)
        for (let k = 0; k < o.length - 1; k++) poly(stone, [o[k], o[k + 1], q[k + 1], q[k]], p.N)
      }
      p.lancet(win, 0.5 * w, 1.5, 0, 2.3, 0.2, n)
      p.block(stone, w / 2, w, 5.8, 6.1, 0.22)
      for (const [at, pw] of [[0, 0.6], [0.295, 0.3], [0.705, 0.3], [1, 0.6]]) p.block(stone, w * at, pw, 0, at % 1 ? 2.9 : 6.1, 0.34)
      for (const [a0, b0] of [[[x0, SOUTH], [x0, SOUTH - 2.0]], [[x1, SOUTH - 2.0], [x1, SOUTH]]] as XY[][]) {
        const sd = face(a0, b0)
        sd.lancet(spire, 1.0, 1.1, 0, 2.8, 0.06)
      }
    }
  })
  // The south-west bays and the west front's aisle windows.
  {
    // On the set-back bays' short south wall (it used to float off the main south wall's line).
    const fSS = face([-19.2, -14.7], [-15.1, -14.7])
    fSS.big(fSS.L / 2, 1.8, 8, 16, 2)
  }
  {
    const fSW = face([-29.7, -11.2], [-19.2, -11.2])
    fSW.big(5.2, 3.4, 6, 13.5, 2)
  }
  for (const y of [-5.6, 12.4]) { fW.big(17.3 - y, 3.0, 6.9, 15.5, 3); fW.portal(17.3 - y, 2.0, 2.0, 3.6, 2.7, 5.8) }
  // North: one tall window per bay.
  NBAYS.forEach(([x0, x1]) => { const s = 18.8 - (x0 + x1) / 2; fN.big(s, 4.2, 7.0, 16.3, 3) })
  {
    const s = 18.8 - (-26.5); fN.big(s, 3.4, 7, 15.5, 2)
  }
  // The choir's and the chapels' windows: one tall lancet per wall.
  const eastWalls: [XY, XY, number][] = [
    [[28.7, -3.6], [33.4, 0.4], 3.4], [[33.4, 0.4], [33.6, 5.8], 3.4], [[33.6, 5.8], [29.2, 9.5], 3.4],
    [[23.9, -11.8], [25.2, -5.4], 3.6], [[20.1, -14.5], [23.9, -11.8], 2.6],
    [[25.1, 9.8], [23.9, 14.1], 2.6], [[23.9, 14.1], [22.3, 17.2], 1.9],
  ]
  for (const [a, b, w] of eastWalls) {
    const f = face(a, b)
    f.big(f.L / 2, w, 6.5, 17.0, w > 2.8 ? 3 : 2)
    f.block(brick, 0.4, 0.9, 0, 19, 1.4, green)
  }

  // ===== The tower ==========================================================
  const T = rect(TX - TH, TX + TH, TY - TH, TY + TH)
  prism(brick, T, 0, 55, null)
  prism(stone, rect(TX - TH - 0.15, TX + TH + 0.15, TY - TH - 0.15, TY + TH + 0.15), 54.2, 55, null) // the cornice band
  const tFaces = [0, 1, 2, 3].map((k) => face(T[k], T[(k + 1) % 4])) // south, east, north, west
  const GE = 55, GR = 68.5 // the clock gables: eaves, ridge
  tFaces.forEach((f, k) => {
    const c = f.L / 2
    // The clock gable and its dial.
    poly(brick, [f.P(0, GE), f.P(f.L, GE), f.P(c, GR)], f.N)
    const l = Math.hypot(c, GR - GE)
    for (const [s0, h0, s1, h1] of [[0, GE, c, GR], [c, GR, f.L, GE]]) poly(green, [f.P(s0, h0, 0.17), f.P(s1, h1, 0.17), f.P(s1, h1 + 0.4, 0.17), f.P(s0, h0 + 0.4, 0.17)], f.N)
    void l
    f.disc(stone, c, 59.6, 1.8, 0.1, detail ? 20 : 12)
    if (detail) {
      f.disc(spire, c, 59.6, 1.45, 0.14, 16)
      f.quad(stone, c, 0.16, 59.6, 60.9, 0.18); f.quad(stone, c + 0.45, 0.9, 59.52, 59.68, 0.18)
      f.arched(win, c, 0.9, 63.3, 64.3, 0.06)
    }
    // Belfry and stair openings: a single arch, then two pairs.
    f.arched(spire, c, 1.6, 50.0, 51.6, 0.12)
    for (const sg of [-1, 1]) { f.arched(spire, c + sg * 1.9, 1.5, 43.5, 45.6, 0.12); f.arched(spire, c + sg * 1.9, 1.3, 37.0, 38.8, 0.12) }
    for (const sg of [0, 1]) f.block(brick, sg ? f.L - 0.5 : 0.5, 1.0, 0, 54.2, 0.35, null)
    for (const h of [30.5, 41.6, 48.2]) f.quad(stone, c, f.L, h, h + 0.3, 0.08)
    if (detail) {
      for (const sg of [-1, 1]) f.quad(spire, c + sg * 2.4, 0.25, 32.5, 34)
      // Arch surrounds, the corner lesenes and the string courses.
      f.arched(stone, c, 2.0, 49.8, 51.6, 0.06)
      for (const sg of [-1, 1]) { f.arched(brick, c + sg * 1.9, 1.9, 43.2, 45.6, 0.06); f.arched(brick, c + sg * 1.9, 1.7, 36.7, 38.8, 0.06) }
      // A frieze of small blind arches under the cornice.
      for (let i = 0; i < 12; i++) f.arched(spire, 0.8 + i * (f.L - 1.6) / 11, 0.55, 53.1, 53.6, 0.06, 4)
      // Blind lancets in the clock gable.
      for (const sg of [-1, 1]) f.lancet(spire, c + sg * 3.3, 0.7, GE + 0.8, GE + 3.0, 0.06)
    }
    if (k === 3) {
      // The west front: the tall window above the gabled main portal, the statue.
      f.big(c, 3.0, 9.0, 18.0, 3)
      f.portal(c, 3.4, 2.9, 5.6, 3.6, 8.2)
      if (detail) { f.block(brick, c, 0.8, 23, 28.5, 0.5); f.block(spire, c, 0.6, 22, 23, 0.6) }
    }
  })
  // The gables' crossing roofs.
  for (const ax of [0, 1]) {
    const o = 0.3
    if (ax === 0) {
      poly(spire, [[TX - TH - o, TY - TH - o, GE], [TX + TH + o, TY - TH - o, GE], [TX + TH + o, TY, GR], [TX - TH - o, TY, GR]], [0, -1, 1])
      poly(spire, [[TX - TH - o, TY + TH + o, GE], [TX - TH - o, TY, GR], [TX + TH + o, TY, GR], [TX + TH + o, TY + TH + o, GE]], [0, 1, 1])
    } else {
      poly(spire, [[TX - TH - o, TY - TH - o, GE], [TX - TH - o, TY + TH + o, GE], [TX, TY + TH + o, GR], [TX, TY - TH - o, GR]], [-1, 0, 1])
      poly(spire, [[TX + TH + o, TY - TH - o, GE], [TX, TY - TH - o, GR], [TX, TY + TH + o, GR], [TX + TH + o, TY + TH + o, GE]], [1, 0, 1])
    }
  }
  // Little corner pinnacles at the gables' feet, and one on each gable's tip.
  for (const f of tFaces) { const p = f.P(f.L / 2, 0, 0.1); pinnacle(p[0], p[1], GR - 0.4, GR + 2.0, 0.25, 0.6) }
  for (const [sx, sy] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) pinnacle(TX + sx * (TH - 0.2), TY + sy * (TH - 0.2), GE, GE + 3.2, 0.3, 0.6)
  // The spire: octagonal, from within the gables to 129.5 m.
  const oct = (h: number) => ngon(TX, TY, h / Math.cos(Math.PI / 8), 8, Math.PI / 8)
  const TIP = 129.5
  spire.loft([oct(5.0).map(([x, y]): V3 => [x, y, Z(60)]), oct(0.2).map(([x, y]): V3 => [x, y, Z(TIP)])])
  {
    // The portholes at 123 m and two rows of small dormers below.
    for (let k = 0; k < 8; k++) {
      const u = 2 * Math.PI * k / 8
      const rr = (h: number) => 5.0 * (1 - (h - 60) / (TIP - 60))
      for (const [h, r] of [[118.5, 0.28], [84, 0.5], [96, 0.4]] as [number, number][]) {
        const R = rr(h) + 0.06, c = Math.cos(u), s = Math.sin(u)
        const f = face([TX + R * c + s, TY + R * s - c], [TX + R * c - s, TY + R * s + c])
        f.disc(win, 1, h, r, 0.05, 8)
      }
    }
  }
  // The gilt ball and the vane.
  const turned = (part: Part, steps: [number, number][], n = 8) => {
    part.loft(steps.map(([r, h]) => ngon(TX, TY, Math.max(r, 0.01), n).map(([x, y]): V3 => [x, y, Z(h)])))
  }
  turned(green, [[0.12, TIP - 0.5], [0.12, 130.2], [0.45, 130.4], [0.45, 130.9], [0.1, 131.1], [0.06, 132]])
  if (detail) { const f = face([TX - 0.9, TY], [TX + 0.9, TY]); f.quad(green, 0.9, 1.6, 131.2, 131.7, 0.03) }

  return { brick, slate, spire, green, stone, win }
}

// ===== Materials ============================================================
const lit = (share: number) => (p: V3, n: V3) => (n[2] > 0.5 ? 0 : p[2] > 75 ? 0 : share)
if (import.meta.main) {
  for (const detail of [false, true]) {
    const m = build(detail)
    const parts = [
      { part: m.brick, material: { ...finish('petri-brick', 0x9c5a44), floodlight: lit(0.9) } as MaterialSpec },
      { part: m.slate, material: { ...finish('petri-slate', 0x50535b) } },
      { part: m.spire, material: { ...finish('petri-copper', 0x5a4f4c, 0.6) } },
      { part: m.green, material: { ...finish('petri-verdigris', 0x79ac96, 0.6) } },
      { part: m.stone, material: { ...finish('petri-sandstone', 0xe3d7c1), floodlight: lit(1) } as MaterialSpec },
      { part: m.win, material: { ...PALETTE.window } },
    ]
    const name = detail ? 'hamburg-st-petri.detail' : 'hamburg-st-petri'
    const glb = writeGlb('hamburg-st-petri', parts)
    await Bun.write(new URL(`../models/${name}.glb`, import.meta.url), glb)
    console.log(`${name} ${parts.reduce((k, p) => k + p.part.triangles, 0)} triangles, ${(glb.length / 1024).toFixed(0)} KB`)
  }
}
