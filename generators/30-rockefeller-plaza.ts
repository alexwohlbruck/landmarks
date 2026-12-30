/**
 * 30 Rockefeller Plaza (Comcast Building) — original procedural geometry, CC0-1.0.
 * bun generators/30-rockefeller-plaza.ts
 *
 * Frame: x along the cross streets (Manhattan "east", true bearing 119°), y
 * along the avenues (bearing 29°), z up, metres. z = 0 is the Sixth Avenue
 * pavement, the lowest ground; Rockefeller Plaza is 2.5 m higher. The anchor
 * is the centroid of OSM way/487519790.
 *
 * MASSING, measured on USGS lidar (NY_NewYorkCity, flown March 2014), which
 * replaces the older model's OSM heights. The 260 m box that stood on top is
 * really a stepped crown: a core at 252.6 m, its east part at 247.4 m, and a
 * 7.6 m wide spine at 256.2 m that runs out to the east front, where a fin
 * stands 3.4 m over every setback. Published: 850 ft (259 m) and 66 storeys
 * (Wikipedia). The setbacks fall every 8.4 m (27 ft 6 in), one bay.
 *
 * SIGNS. STYLE.md letters only famous signs; the rework of 2026 letters a
 * building's own signs, and these are the ones here:
 *  - COMCAST under the NBC peacock on the crown, facing south, traced from E1
 *    rectified through a camera fitted to nine lidar corners (about 1 px) and
 *    checked on E2 (within 0.3 m): 24.6 m long, 3.8 m high, white tube
 *    outlines. The north one is the same by the published description
 *    (Wikipedia: "a 10 ft tall Comcast wordmark and NBC logo on the northern
 *    and southern elevations"); no open photo shows it, so its place along
 *    the wall is assumed to mirror the south one;
 *  - a larger peacock on the crown's west wall: height and place from E2,
 *    published as 17 ft (5.2 m) high; its width follows the south one's shape;
 *  - the neon marquees on 49th and 50th Streets, RAINBOW ROOM, OBSERVATION
 *    DECK and NBC STUDIOS on both ends and OBSERVATION DECK in front (E5 to
 *    E8). Size from lidar;
 *  - THE TONIGHT SHOW STARRING JIMMY FALLON on the Sixth Avenue marquee (E9,
 *    2018, the newest open photo of it).
 * They are drawn as neon, all of them lit at night. In December 2024 the owner
 * asked to swap the street marquees' neon for LEDs (Wikipedia); no open photo
 * shows whether that happened.
 *
 * Evidence (all open licences):
 *  E1 30RockefellerPlazaFromEmpireStateBuilding86thFloor2020.jpg, DanielPenfield, CC BY-SA 4.0
 *  E2 Rockefeller Plaza - Comcast.jpg (2019), TastyPoutine, CC BY-SA 4.0
 *  E3 30 Rockefeller Plaza viewed from 5th Avenue, August 29, 2024.jpg, D. Benjamin Miller, CC0
 *  E4 Rockefeller Center Christmas Tree, 2025 (54982959538).jpg, Ethan Long, CC BY 4.0
 *  E5 Rainbow Room sign 2023-08-21 02.jpg, Hameltion, CC BY-SA 4.0 (49th Street)
 *  E6 Marquee for Top of Rock 2021 jeh.jpg, Jim.henderson, CC BY 4.0 (50th Street)
 *  E7 NBC Studios Rockefeller Center.JPG (2015), Steven Lek, CC BY-SA 4.0
 *  E8 Rainbow Room.jpg (2019), Chad Davis, CC BY-SA 2.0
 *  E9 50th St 6th Av td 18 - 30 Rock.jpg (2018), Tdorante10, CC BY-SA 4.0
 *  Night: 30 Rockefeller Plaza 20170313-2.jpg, Suicasmo, CC BY-SA 4.0;
 *  Rockefeller Center, 2023-12-02.jpg, JJonahJackalope, CC BY-SA 4.0;
 *  30 Rockefeller Plaza (NBC headquarters).jpg (2021), 句, CC BY-SA 4.0
 *  (all from commons.wikimedia.org; links are in the catalog)
 *
 * Estimated: storey height (3.5 m, from E1), the shop windows, the east
 * portals (from the published 15 by 55 ft glass screen), and the sculptures,
 * which are plain slabs in relief. Left out: the rooftop radome, dishes and
 * the 2024 Skylift, which no open photo here places; tenants' signs.
 */
import { Part, writeGlb, type V3 } from './mesh'
import { finish } from './palette'
import { Pen, strokes, type Pt } from './lettering'
import { outlines, arc } from './outline-letters'

type XY = [number, number]

const BEVEL = 0.5     // rounded vertical corners
const RECESS = 0.65   // window band depth
const LIP = 0.2       // chamfer round a band's opening
const PARAPET = 0.6   // coping height above each wall top
const END = 0.5       // stone left under a window column; at its top only the coping closes it
const FLOOR = 3.5     // one storey
const YC = -0.5       // the slab's centreline
const unit = (v: V3): V3 => { const l = Math.hypot(...v) || 1; return v.map(n => n / l) as V3 }
const up: V3 = [0, 0, 1]

function quadN(p: Part, a: V3, b: V3, c: V3, d: V3, na: V3, nb: V3, nc: V3, nd: V3) {
  p.tri(a, b, c, undefined, undefined, undefined, [na, nb, nc])
  p.tri(a, c, d, undefined, undefined, undefined, [na, nc, nd])
}

// ------------------------------------------------------------------ massing

type Kind = 'tower' | 'wing' | 'annex' | 'plain'
type Solid = { ring: XY[]; z0: number; h: number; kind: Kind }
let solids: Solid[] = []
const add = (ring: XY[], z0: number, h: number, kind: Kind) => solids.push({ ring, z0: z0 ? z0 - PARAPET : 0, h, kind })
const wt = (s: Solid) => s.h - PARAPET    // wall top: the next tier starts here
const rect = (x0: number, x1: number, y0: number, y1: number): XY[] => [[x0, y0], [x1, y0], [x1, y1], [x0, y1]]

const ARM = 11, WIDE = 16.3, SPINE = 3.8      // half-widths of the three nested slabs
/** The slab at one level: west arm, wide middle, east arm and the spine's front. */
function slab(w: number, wc: number, ec: number, e: number, c: number): XY[] {
  const y = (d: number) => YC + d
  return [[w, y(-ARM)], ...(ec > wc ? [[wc, y(-ARM)], [wc, y(-WIDE)], [ec, y(-WIDE)], [ec, y(-ARM)]] as XY[] : []), [e, y(-ARM)],
    ...(c > e ? [[e, y(-SPINE)], [c, y(-SPINE)], [c, y(SPINE)], [e, y(SPINE)]] as XY[] : []),
    [e, y(ARM)], ...(ec > wc ? [[ec, y(ARM)], [ec, y(WIDE)], [wc, y(WIDE)], [wc, y(ARM)]] as XY[] : []), [w, y(ARM)]]
}

function massing(fine: boolean) {
  solids = []
  // The street front of the whole block, OSM's outline.
  add([[-82.8, -23.7], [-61.8, -23.7], [-61.8, -28.6], [78.1, -28.6], [78.1, -16.6], [79.9, -16.6], [79.9, 15.6],
    [78.1, 15.6], [78.1, 28.4], [-61.8, 28.4], [-61.8, 22.4], [-82.8, 22.4]], 0, 11.3, 'plain')
  // The low wings on 49th and 50th Streets step down a bay group at a time.
  add(rect(-61.8, 65.4, -26.6, 25.6), 11.3, 25.3, 'wing')
  add(rect(-61.8, 40.3, -26.6, 25.6), 25.3, 39.3, 'wing')
  add(rect(-61.8, 15.3, -26.6, 25.6), 39.3, 45, 'wing')
  // 1250 Sixth Avenue, the west block, with its penthouses.
  add(rect(-82.8, -61.8, -23.7, 22.4), 11.3, 64.2, 'annex')
  add(rect(-81.2, -62.6, -21.6, 20.6), 64.2, 69.4, 'plain')
  add(rect(-74.2, -65, -14, 13), 69.4, 72.9, 'plain')
  // The slab: top, then the east ends of the wide middle, the arm and the spine.
  const tiers: [number, number, number, number][] = fine ? [
    [44.7, 73.9, 80.2, 80.8], [122.3, 65.4, 80.2, 80.8], [125.7, 57.2, 80.2, 80.8], [128.6, 57.2, 77.4, 80.8],
    [169.8, 57.2, 77.4, 78.9], [180.3, 48.8, 77.4, 78.9], [187, 48.8, 73.9, 78.9], [217.3, 48.8, 73.9, 75],
    [224.3, 40.3, 73.9, 75], [231.4, 40.3, 65.4, 75], [239.6, 40.3, 65.4, 68.9],
  ] : [
    // The low model steps the arm and the spine together until the crown.
    [44.7, 73.9, 80.4, 80.4], [122.3, 65.4, 80.4, 80.4], [127, 57.2, 80.4, 80.4], [169.8, 57.2, 77.8, 77.8],
    [182.5, 48.8, 77.8, 77.8], [217.3, 48.8, 74.2, 74.2], [227, 40.3, 74.2, 74.2], [239.6, 40.3, 65.4, 68.9],
  ]
  let floor = 11.3
  for (const [h, ec, e, c] of tiers) { add(slab(-21, -4.2, ec, e, c), floor, h, 'tower'); floor = h }
  // The crown: core, spine, the penthouse on the west arm and the Rainbow Room's glazed terraces.
  add(slab(2.5, 0, 0, 65.4, 68.9), floor, 247.4, 'tower')
  add(slab(2.5, 0, 0, 48.6, 68.9), 247.4, 252.6, 'tower')
  add(rect(5, 68.9, YC - SPINE, YC + SPINE), 252.6, 256.2, 'tower')
  add(rect(-15.6, 2.5, -9.4, 8.4), 239.6, 246, 'tower')
  for (const s of [-1, 1]) add(s < 0 ? rect(-2.8, 38.9, YC - WIDE + 1.3, YC - ARM) : rect(-2.8, 38.9, YC + ARM, YC + WIDE - 1.3), 239.6, 242.7, 'plain')
  // Lift houses.
  add(rect(4.8, 10.4, YC - 2.4, YC + 2.4), 256.2, 258.9, 'plain')
  add(rect(32.4, 41.8, YC - 2.6, YC + 2.6), 256.2, 261.3, 'plain')
}

// --------------------------------------------------------------- plan tools

type Edge = { a: XY; b: XY; na: V3; nb: V3; n: V3; main: boolean; corner: number }

/** Round each convex corner with a short bevel edge; long faces stay flat-shaded. */
function edges(ring: XY[]): Edge[] {
  const pts: { p: XY; n: V3; main: boolean; corner: number }[] = []   // n: normal of the edge leaving p
  const out: Edge[] = []
  const nOf = (a: XY, b: XY): V3 => unit([b[1] - a[1], a[0] - b[0], 0])
  for (let i = 0; i < ring.length; i++) {
    const a = ring[(i + ring.length - 1) % ring.length], b = ring[i], c = ring[(i + 1) % ring.length]
    const u = unit([b[0] - a[0], b[1] - a[1], 0]), v = unit([c[0] - b[0], c[1] - b[1], 0])
    const turn = u[0] * v[1] - u[1] * v[0]
    if (turn > 1e-5) {
      pts.push({ p: [b[0] - u[0] * BEVEL, b[1] - u[1] * BEVEL], n: nOf(a, b), main: false, corner: i })
      pts.push({ p: [b[0] + v[0] * BEVEL, b[1] + v[1] * BEVEL], n: nOf(b, c), main: true, corner: i })
    } else pts.push({ p: b, n: nOf(b, c), main: true, corner: i })
  }
  for (let i = 0; i < pts.length; i++) {
    const p = pts[i], q = pts[(i + 1) % pts.length]
    if (p.main) out.push({ a: p.p, b: q.p, na: p.n, nb: p.n, n: p.n, main: true, corner: p.corner })
    else out.push({ a: p.p, b: q.p, na: p.n, nb: q.n, n: unit([p.n[0] + q.n[0], p.n[1] + q.n[1], 0]), main: false, corner: p.corner })
  }
  return out
}

function inset(ring: XY[], d: number): XY[] {
  return ring.map((b, i) => {
    const a = ring[(i + ring.length - 1) % ring.length], c = ring[(i + 1) % ring.length]
    const u = unit([b[1] - a[1], a[0] - b[0], 0]), v = unit([c[1] - b[1], b[0] - c[0], 0])
    const k = 1 + u[0] * v[0] + u[1] * v[1]
    return [b[0] - (u[0] + v[0]) * d / k, b[1] - (u[1] + v[1]) * d / k]
  })
}

function inside([x, y]: XY, ring: XY[]) {
  let c = false
  for (let i = 0, j = ring.length - 1; i < ring.length; j = i++) {
    const [xi, yi] = ring[i], [xj, yj] = ring[j]
    if ((yi > y) !== (yj > y) && x < xi + (y - yi) * (xj - xi) / (yj - yi)) c = !c
  }
  return c
}

/** Ear clipping for the flat roofs; the plans are simple but not convex. */
function fill(p: Part, ring: XY[], z: number) {
  const idx = ring.map((_, i) => i)
  const area = (a: XY, b: XY, c: XY) => (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0])
  let guard = 0
  while (idx.length > 3 && guard++ < 1000) {
    for (let i = 0; i < idx.length; i++) {
      const a = ring[idx[(i + idx.length - 1) % idx.length]], b = ring[idx[i]], c = ring[idx[(i + 1) % idx.length]]
      if (area(a, b, c) <= 1e-9) continue
      const blocked = idx.some(k => {
        const q = ring[k]
        if (q === a || q === b || q === c) return false
        return area(a, b, q) > 0 && area(b, c, q) > 0 && area(c, a, q) > 0
      })
      if (blocked) continue
      p.tri([a[0], a[1], z], [b[0], b[1], z], [c[0], c[1], z])
      idx.splice(i, 1)
      break
    }
  }
  const [a, b, c] = idx.map(k => ring[k])
  p.tri([a[0], a[1], z], [b[0], b[1], z], [c[0], c[1], z])
}

// ------------------------------------------------------------- window columns

type Col = { c: number; w: number }
/** Mirror a list of centres and widths about a line. */
const mirrored = (mid: number, list: [number, number][]): Col[] => list.flatMap(([d, w]) => (d ? [{ c: mid + d, w }, { c: mid - d, w }] : [{ c: mid, w }]))

/**
 * Window columns along one main edge. The long fronts have three to every
 * 8.4 m bay between broad piers, one of them at x = 39.2; the ends have their
 * own order, from E3 and E4. The low model draws two for three.
 */
function columns(e: Edge, kind: Kind, fine: boolean): Col[] {
  if (kind === 'plain') return []
  const along = Math.abs(e.n[0]) < 0.5
  const [s0, s1] = along ? [Math.min(e.a[0], e.b[0]), Math.max(e.a[0], e.b[0])] : [Math.min(e.a[1], e.b[1]), Math.max(e.a[1], e.b[1])]
  let all: Col[]
  if (kind === 'annex') {
    all = along
      ? (fine ? mirrored(-72.3, [[0, 1.5], [2.8, 1.5], [5.6, 1.5], [8.4, 1.5]]) : mirrored(-72.3, [[2.1, 2.2], [6.3, 2.2]]))
      : (fine ? mirrored(-0.6, [[0, 1.5], [2.95, 1.5], [6.7, 1.5], [9.4, 1.5], [13.4, 1.5], [16.2, 1.5], [20.2, 1.5]]) : mirrored(-0.6, [[2, 2.2], [8, 2.6], [14.8, 2.6], [20.4, 1.8]]))
  } else if (along) {
    all = []
    for (let k = -4; k < 13; k++) for (const d of fine ? [-2.47, 0, 2.47] : [-2, 2]) all.push({ c: +(39.2 - 8.4 * k - 4.2 + d).toFixed(3), w: fine ? 1.5 : 2.1 })
    all.push({ c: 74.53, w: fine ? 1.5 : 2.1 })   // the end bay has one, then a broad blank pier
  } else {
    all = fine
      ? mirrored(YC, [[1.75, 1.45], [5.4, 1.45], [8, 1.45], [12.4, 1.45], [14.7, 1.45], [18.6, 1.45], [21.2, 1.45], [23.8, 1.45]])
      : mirrored(YC, [[1.8, 1.7], [6.8, 2.6], [13.5, 2.4], [20, 2.6]])
  }
  return all.filter(({ c, w }) => c - w / 2 > s0 + 0.55 && c + w / 2 < s1 - 0.55)
}
const lineKey = (e: Edge) => {
  const along = Math.abs(e.n[0]) < 0.5
  return `${along ? 'y' : 'x'}${Math.sign(along ? e.n[1] : e.n[0])}@${(along ? e.a[1] : e.a[0]).toFixed(1)}`
}
const pointOn = (e: Edge, c: number, out = 0): XY => {
  const along = Math.abs(e.n[0]) < 0.5
  return along ? [c, e.a[1] + e.n[1] * out] : [e.a[0] + e.n[0] * out, c]
}

// ------------------------------------------------------------------ letters

/** Centre-lines of the signs' geometric sans capitals, cap height 1, from E1, E7 and E8. */
function glyph(ch: string, n: number): { paths: Pt[][]; w: number } {
  const p = new Pen(), D = Math.PI / 180
  const ring = (r0: number, r1: number) => { p.moveTo([0.5 + 0.5 * Math.cos(r0 * D), 0.5 + 0.5 * Math.sin(r0 * D)]).arc([0.5, 0.5], (r1 - r0) * D, 2 * n) }
  let w = 0
  switch (ch) {
    case 'A': p.moveTo([0, 0]).lineTo([0.43, 1]).lineTo([0.86, 0]); p.moveTo([0.21, 0.34]).lineTo([0.65, 0.34]); w = 0.86; break
    case 'B': p.moveTo([0, 0.53]).lineTo([0.27, 0.53]).arc([0.27, 0.265], -Math.PI, n).lineTo([0, 0]).lineTo([0, 1]).lineTo([0.25, 1]).arc([0.25, 0.765], -Math.PI, n); w = 0.54; break
    case 'C': ring(42, 318); w = 0.87; break
    case 'D': p.moveTo([0, 0]).lineTo([0, 1]).lineTo([0.24, 1]).arc([0.24, 0.5], -Math.PI, n + 1).lineTo([0, 0]); w = 0.74; break
    case 'E': p.moveTo([0.48, 1]).lineTo([0, 1]).lineTo([0, 0]).lineTo([0.48, 0]); p.moveTo([0, 0.52]).lineTo([0.44, 0.52]); w = 0.48; break
    case 'F': p.moveTo([0.46, 1]).lineTo([0, 1]).lineTo([0, 0]); p.moveTo([0, 0.52]).lineTo([0.42, 0.52]); w = 0.46; break
    case 'G': ring(42, 360); p.lineTo([0.58, 0.5]); w = 1; break
    case 'H': p.moveTo([0, 0]).lineTo([0, 1]); p.moveTo([0.68, 0]).lineTo([0.68, 1]); p.moveTo([0, 0.52]).lineTo([0.68, 0.52]); w = 0.68; break
    case 'I': p.moveTo([0, 0]).lineTo([0, 1]); break
    case 'J': p.moveTo([0.36, 1]).lineTo([0.36, 0.2]).arc([0.17, 0.2], -Math.PI * 0.85, n); w = 0.36; break
    case 'K': p.moveTo([0, 0]).lineTo([0, 1]); p.moveTo([0.56, 1]).lineTo([0, 0.45]); p.moveTo([0.17, 0.62]).lineTo([0.6, 0]); w = 0.6; break
    case 'L': p.moveTo([0, 1]).lineTo([0, 0]).lineTo([0.44, 0]); w = 0.44; break
    case 'M': p.moveTo([0, 0]).lineTo([0.2, 1]).lineTo([0.575, 0.07]).lineTo([0.95, 1]).lineTo([1.15, 0]); w = 1.15; break
    case 'N': p.moveTo([0, 0]).lineTo([0, 1]).lineTo([0.72, 0]).lineTo([0.72, 1]); w = 0.72; break
    case 'O': p.circle([0.5, 0.5], 0.5, 0.5, 4 * n - 2); w = 1; break
    case 'R': p.moveTo([0, 0]).lineTo([0, 1]).lineTo([0.27, 1]).arc([0.27, 0.74], -Math.PI, n).lineTo([0, 0.48]); p.moveTo([0.24, 0.48]).lineTo([0.56, 0]); w = 0.56; break
    case 'S': p.moveTo([0.56, 0.86]).quadTo([0.42, 1.03], [0.24, 0.99], n).quadTo([0.02, 0.93], [0.05, 0.72], n).quadTo([0.09, 0.58], [0.32, 0.5], n).quadTo([0.62, 0.4], [0.58, 0.22], n).quadTo([0.52, 0], [0.27, 0], n).quadTo([0.1, 0.01], [0, 0.18], n); w = 0.6; break
    case 'T': p.moveTo([0, 1]).lineTo([0.72, 1]); p.moveTo([0.36, 1]).lineTo([0.36, 0]); w = 0.72; break
    case 'U': p.moveTo([0, 1]).lineTo([0, 0.31]).arc([0.31, 0.31], Math.PI, 2 * n - 1).lineTo([0.62, 1]); w = 0.62; break
    case 'V': p.moveTo([0, 1]).lineTo([0.4, 0]).lineTo([0.8, 1]); w = 0.8; break
    case 'W': p.moveTo([0, 1]).lineTo([0.3, 0]).lineTo([0.6, 0.95]).lineTo([0.9, 0]).lineTo([1.2, 1]); w = 1.2; break
    case 'Y': p.moveTo([0, 1]).lineTo([0.38, 0.45]).lineTo([0.76, 1]); p.moveTo([0.38, 0.45]).lineTo([0.38, 0]); w = 0.76; break
    case ' ': w = 0.45; break
    default: throw new Error(`no letter ${ch}`)
  }
  return { paths: p.paths, w }
}

/** A line of letters, `len` long and `h` high over all, centred on u = 0 with its foot at v = 0. */
function line(text: string, len: number, h: number, stroke: number, n: number): Pt[][] {
  const g = [...text].map((c) => glyph(c, n)), k = h - stroke
  const ink = g.reduce((s, x) => s + x.w * k, 0), gap = (len - stroke - ink) / (g.length - 1)
  const out: Pt[][] = []
  let u = -(len - stroke) / 2
  for (const { paths, w } of g) { for (const p of paths) out.push(p.map(([a, b]) => [u + a * k, stroke / 2 + b * k])); u += w * k + gap }
  return out
}

/** The two edges of a stroke as one closed line: Comcast's letters are drawn in white tube round an open channel. */
function edgesOf(path: Pt[], half: number): Pt[][] {
  const closed = Math.hypot(path[0][0] - path.at(-1)![0], path[0][1] - path.at(-1)![1]) < 1e-6
  const pts = closed ? path.slice(0, -1) : path, n = pts.length
  const side = (s: number) => pts.map((q, i): Pt => {
    const a = pts[closed ? (i + n - 1) % n : Math.max(0, i - 1)], b = pts[closed ? (i + 1) % n : Math.min(n - 1, i + 1)]
    const u = unit([q[0] - a[0], q[1] - a[1], 0]), v = unit([b[0] - q[0], b[1] - q[1], 0])
    const p = i === 0 && !closed ? v : u, r = i === n - 1 && !closed ? u : v
    const m = unit([p[0] + r[0], p[1] + r[1], 0]), k = Math.min(2, 1 / Math.max(0.5, m[0] * p[0] + m[1] * p[1]))
    const end = closed ? 0 : i === 0 ? -half : i === n - 1 ? half : 0
    return [q[0] - m[1] * s * half * k + m[0] * end, q[1] + m[0] * s * half * k + m[1] * end]
  })
  const L = side(1), R = side(-1)
  return closed ? [[...L, L[0]], [...R, R[0]]] : [[...L, ...R.reverse(), L[0]]]
}

/** COMCAST as traced: left edges in metres along the wall, from the C's. Cap centre-lines 3.3 m apart. */
const COMCAST: [string, number][] = [['C', 0], ['O', 3.75], ['M', 7.8], ['C', 12.3], ['A', 16], ['S', 19.5], ['T', 22]]
/** The peacock, in units of the south sign's metres: 5.9 wide, 3.5 high, foot at v = 0. */
const FEATHERS: { c: Pt; r: number; b: Pt }[] = [
  { c: [-2.24, 0.64], r: 0.6, b: [-0.62, 0.08] }, { c: [-1.72, 1.92], r: 0.6, b: [-0.52, 0.2] }, { c: [-0.72, 2.68], r: 0.62, b: [-0.32, 0.36] },
]

// ------------------------------------------------------------------- build

type Place = (u: number, v: number, w: number) => V3
/** Signs on the four walls: u to the reader's right, w out of the wall. */
const facing: Record<'S' | 'N' | 'E' | 'W', (o: V3) => Place> = {
  S: (o) => (u, v, w) => [o[0] + u, o[1] - w, o[2] + v],
  N: (o) => (u, v, w) => [o[0] - u, o[1] + w, o[2] + v],
  E: (o) => (u, v, w) => [o[0] + w, o[1] + u, o[2] + v],
  W: (o) => (u, v, w) => [o[0] - w, o[1] - u, o[2] + v],
}

function build(fine: boolean) {
  massing(fine)
  const stone = new Part(), glass = new Part(), roof = new Part(), spandrel = new Part(), granite = new Part()
  const white = new Part(), red = new Part(), blue = new Part(), gold = new Part(), orange = new Part(), purple = new Part(), green = new Part()
  const box = (p: Part, at: Place, u0: number, u1: number, v0: number, v1: number, w0: number, w1: number, foot = false) => {
    p.quad(at(u0, v0, w1), at(u1, v0, w1), at(u1, v1, w1), at(u0, v1, w1))
    p.quad(at(u0, v1, w1), at(u1, v1, w1), at(u1, v1, w0), at(u0, v1, w0))
    p.quad(at(u0, v0, w0), at(u0, v0, w1), at(u0, v1, w1), at(u0, v1, w0))
    p.quad(at(u1, v0, w1), at(u1, v0, w0), at(u1, v1, w0), at(u1, v1, w1))
    if (foot) p.quad(at(u0, v0, w0), at(u1, v0, w0), at(u1, v0, w1), at(u0, v0, w1))
  }
  const panel = (p: Part, at: Place, u0: number, u1: number, v0: number, v1: number, w = 0.05) => p.quad(at(u0, v0, w), at(u1, v0, w), at(u1, v1, w), at(u0, v1, w))

  // Gather each window column's vertical runs, clipped where a lower block stands in front.
  const plans = solids.map(s => edges(s.ring))
  const runs = new Map<string, { lo: number; hi: number; e: Edge; w: number }[]>()
  const flush = (kind: Kind) => !fine && kind !== 'tower'   // the low model's side blocks: panels on the wall
  solids.forEach((s, i) => {
    for (const e of plans[i]) {
      if (!e.main) continue
      for (const { c, w } of columns(e, s.kind, fine)) {
        let lo = s.z0
        const probe = [-1, 1].map(d => pointOn(e, c + d * w / 2, 0.3))
        for (let moved = true; moved;) {
          moved = false
          for (const o of solids) if (o !== s && o.z0 <= lo + 0.01 && o.h > lo && probe.some(q => inside(q, o.ring))) { lo = o.h; moved = true }
        }
        if (lo >= wt(s) - 0.5) continue
        if (flush(s.kind)) {
          const t: V3 = [-e.n[1], e.n[0], 0], b = pointOn(e, c, 0.05), P = (d: number, z: number): V3 => [b[0] + t[0] * d, b[1] + t[1] * d, z]
          glass.quad(P(-w / 2, lo + END), P(w / 2, lo + END), P(w / 2, wt(s) - 0.4), P(-w / 2, wt(s) - 0.4))
          continue
        }
        const key = `${lineKey(e)}#${c}`
        runs.set(key, [...(runs.get(key) ?? []), { lo, hi: wt(s), e, w }])
      }
    }
  })
  // Merge runs that carry straight on through a tier, then trim their ends.
  const bands = new Map<string, { lo: number; hi: number }[]>()
  let column = 0
  for (const [key, list] of runs) {
    list.sort((a, b) => a.lo - b.lo)
    const merged: { lo: number; hi: number }[] = []
    for (const r of list) {
      const last = merged.at(-1)
      if (last && r.lo <= last.hi + 0.01) last.hi = Math.max(last.hi, r.hi)
      else merged.push({ lo: r.lo, hi: r.hi })
    }
    const c = +key.split('#')[1]
    const trimmed = merged.map(m => ({ lo: m.lo + END, hi: m.hi - 0.12 })).filter(m => m.hi - m.lo > 1)
    bands.set(key, trimmed)
    for (const m of trimmed) recess(list[0].e, c, list[0].w, m.lo, m.hi, column % 255)
    column++
  }

  /** A recessed column: a chamfered stone reveal round a glazed back, or in the detail model round dark aluminium with a window to every storey. */
  function recess(e: Edge, c: number, w: number, lo: number, hi: number, id: number) {
    const t: V3 = [-e.n[1], e.n[0], 0]
    const base = pointOn(e, c)
    const P = (s: number, z: number, d = 0): V3 => [base[0] + t[0] * s - e.n[0] * d, base[1] + t[1] * s - e.n[1] * d, z]
    const h = w / 2, i = h - LIP
    const outer = [P(-h, lo), P(h, lo), P(h, hi), P(-h, hi)]
    const inner = [P(-i, lo + LIP, RECESS), P(i, lo + LIP, RECESS), P(i, hi - LIP, RECESS), P(-i, hi - LIP, RECESS)]
    ;(fine ? spandrel : glass).quad(inner[0], inner[1], inner[2], inner[3])
    const sides: V3[] = [[0, 0, 1], [-t[0], -t[1], 0], [0, 0, -1], [t[0], t[1], 0]]   // inward normal of each reveal
    for (let k = 0; k < 4; k++) {
      const l = (k + 1) % 4, s = sides[k]
      const ni = unit([e.n[0] * 0.5 + s[0], e.n[1] * 0.5 + s[1], s[2]])
      quadN(stone, outer[k], outer[l], inner[l], inner[k], e.n, e.n, ni, ni)
    }
    if (!fine) return
    for (let f = Math.ceil((lo + 0.4 - 12.2) / FLOOR); 12.2 + f * FLOOR + 1.8 < hi - 1.2; f++) {
      const z = 12.2 + f * FLOOR, d = RECESS - 0.06
      glass.quad(P(-i, z, d), P(i, z, d), P(i, z + 1.8, d), P(-i, z + 1.8, d), [[id, f], [id + 1, f], [id + 1, f + 1], [id, f + 1]])
    }
  }

  // ------------------------------------------------------------- walls & roofs

  solids.forEach((s, i) => {
    const top = wt(s)
    for (const e of plans[i]) {
      const A = (u: XY, z: number): V3 => [u[0], u[1], z]
      if (!e.main) { quadN(stone, A(e.a, s.z0), A(e.b, s.z0), A(e.b, top), A(e.a, top), e.na, e.nb, e.nb, e.na); continue }
      const along = Math.abs(e.n[0]) < 0.5
      const coord = (p: XY) => along ? p[0] : p[1]
      const sa = coord(e.a), sb = coord(e.b), dir = Math.sign(sb - sa)
      const at = (s0: number): XY => along ? [s0, e.a[1]] : [e.a[0], s0]
      const panel = (u0: number, u1: number, z0: number, z1: number) => {
        if (z1 - z0 < 1e-3 || Math.abs(u1 - u0) < 1e-3) return
        stone.quad(A(at(u0), z0), A(at(u1), z0), A(at(u1), z1), A(at(u0), z1))
      }
      // Holes, in walking order along the edge.
      const holes = (flush(s.kind) ? [] : columns(e, s.kind, fine)).map(({ c, w }) => {
        const runs = bands.get(`${lineKey(e)}#${c}`) ?? []
        const r = runs.find(m => m.lo < top - 1e-3 && m.hi > s.z0 + 1e-3)
        return r ? { c, w, lo: Math.max(r.lo, s.z0), hi: Math.min(r.hi, top) } : null
      }).filter(Boolean) as { c: number; w: number; lo: number; hi: number }[]
      holes.sort((p, q) => (p.c - q.c) * dir)
      let cur = sa
      for (const hole of holes) {
        const near = hole.c - dir * hole.w / 2, far = hole.c + dir * hole.w / 2
        panel(cur, near, s.z0, top)
        panel(near, far, s.z0, hole.lo)
        panel(near, far, hole.hi, top)
        cur = far
      }
      panel(cur, sb, s.z0, top)
    }
    // Coping: a rounded lip rising from the wall top, then the terrace inside it.
    const rim = plans[i].map(e => e.a)
    const normals = plans[i].map(e => e.na)
    // Inset the sharp plan, not the bevelled rim: an inset wider than a bevel
    // folds its two corner points over each other. Both bevel points share
    // their corner's inset point, so the bevel's coping closes to a fan.
    const corner = plans[i].map(e => e.corner)
    const sharpMid = inset(s.ring, 0.45), sharpInner = inset(s.ring, 1.1)
    const mid = corner.map(c => sharpMid[c]), inner = sharpInner
    for (let k = 0; k < rim.length; k++) {
      const l = (k + 1) % rim.length, nk = normals[k], nl = plans[i][k].nb
      const a0: V3 = [...rim[k], top], a1: V3 = [...rim[l], top]
      const b0: V3 = [...mid[k], s.h], b1: V3 = [...mid[l], s.h]
      const c0: V3 = [...inner[corner[k]], s.h - 0.5], c1: V3 = [...inner[corner[l]], s.h - 0.5]
      if (corner[k] === corner[l]) { stone.tri(a0, a1, b0, undefined, undefined, undefined, [nk, nl, up]); continue }
      // Where the tier above carries this face straight on, the coping would be
      // inside it — and seen through every window band crossing the joint.
      const e = plans[i][k], along = Math.abs(e.n[0]) < 0.5
      const sa = along ? e.a[0] : e.a[1], sb = along ? e.b[0] : e.b[1]
      const covered = solids.filter(o => Math.abs(o.z0 - top) < 0.01).flatMap(o => o.ring.map((p, j): [number, number] | null => {
        const q = o.ring[(j + 1) % o.ring.length]
        const f: Edge = { a: p, b: q, na: up, nb: up, n: unit([q[1] - p[1], p[0] - q[0], 0]), main: true, corner: 0 }
        if (lineKey(f) !== lineKey(e)) return null
        const [u, v] = along ? [p[0], q[0]] : [p[1], q[1]]
        return [Math.min(u, v), Math.max(u, v)]
      }).filter(Boolean) as [number, number][])
      // Walk the edge, emitting coping only over the stretches left open.
      const cuts = new Set([0, 1])
      for (const [u, v] of covered) for (const x of [u, v]) { const t = (x - sa) / (sb - sa); if (t > 0 && t < 1) cuts.add(t) }
      const ts = [...cuts].sort((p, q) => p - q)
      const L = (p: V3, q: V3, t: number): V3 => [p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t, p[2]]
      for (let m = 0; m < ts.length - 1; m++) {
        const t0 = ts[m], t1 = ts[m + 1], sm = sa + (sb - sa) * (t0 + t1) / 2
        if (covered.some(([u, v]) => sm > u && sm < v)) continue
        quadN(stone, L(a0, a1, t0), L(a0, a1, t1), L(b0, b1, t1), L(b0, b1, t0), nk, nl, up, up)
        quadN(stone, L(b0, b1, t0), L(b0, b1, t1), L(c0, c1, t1), L(c0, c1, t0), up, up, [-nl[0], -nl[1], 0], [-nk[0], -nk[1], 0])
      }
    }
    fill(roof, inner, s.h - 0.5)
  })

  // ------------------------------------------------------------------- crown

  // The fin on the east front, standing over each setback; the top one runs back along the spine's roof.
  let from = 11.3
  for (const [x, top, back] of (fine ? [[80.8, 131.8, 1.9], [78.9, 190.3, 1.9], [75, 234.8, 1.9], [68.9, 259.6, 6]] : [[80.4, 130.4, 1.9], [77.8, 186, 1.9], [74.2, 231, 1.9], [68.9, 259.6, 6]])) {
    const at = facing.E([x, YC, 0]), h = 0.75, rear = top - back * 0.25
    stone.quad(at(-h, from, 0.35), at(h, from, 0.35), at(h, top, 0.35), at(-h, top, 0.35))
    for (const d of [-1, 1]) { const q = [at(d * h, from, -back), at(d * h, from, 0.35), at(d * h, top, 0.35), at(d * h, rear, -back)]; if (d > 0) q.reverse(); stone.quad(q[0], q[1], q[2], q[3]) }
    stone.quad(at(-h, top, 0.35), at(h, top, 0.35), at(h, rear, -back), at(-h, rear, -back))
    stone.quad(at(h, from, -back), at(-h, from, -back), at(-h, rear, -back), at(h, rear, -back))
    from = top - 4
  }
  // The Rainbow Room floor's strip of glass behind the terraces.
  for (const s of ['S', 'N'] as const) panel(glass, facing[s]([18, YC + (s === 'S' ? -1 : 1) * (WIDE - 1.3), 0]), -19.8, 19.8, 240.1, 241.7)

  // --------------------------------------------------------------- roof signs

  const peacock = (at: Place) => {
    const n = fine ? 7 : 4, depth = fine ? 0.3 : 0.12
    const feather = (p: Part, { c, r, b }: { c: Pt; r: number; b: Pt }, sx: number, grow: number, w: number, flat: boolean) => {
      // A drop: the round end's arc between the two tangents from the foot.
      const d = Math.hypot(c[0] - b[0], c[1] - b[1]), a = Math.atan2(c[1] - b[1], c[0] - b[0]) * 180 / Math.PI, k = Math.acos((r + grow) / d) * 180 / Math.PI
      const ring: Pt[] = [b, ...arc(c, r + grow, r + grow, a - 180 + k, a + 180 - k, n)]
      outlines(p, [{ ring: ring.map(([u, v]): Pt => [u * sx, v]) }], { depth: w, place: at, flat })
    }
    const colours: [Part, Part][] = fine ? [[gold, green], [orange, blue], [red, purple]] : [[red, blue], [red, blue], [red, blue]]
    FEATHERS.forEach((f, i) => colours[i].forEach((p, side) => {
      if (fine) feather(white, f, side ? -1 : 1, 0.11, depth - 0.06, false)
      feather(p, f, side ? -1 : 1, fine ? 0 : 0.08, depth, true)
    }))
    // The body, with the beak to the right of its neck.
    outlines(white, [{ ring: [[-0.5, 0], [0.5, 0], [0.42, 0.42], [0.13, 1.9], [0.3, 2.12], [0.1, 2.3], [0, 2.42], [-0.12, 2.2], [-0.42, 0.42]] }], { depth: depth + 0.04, place: at, flat: true })
  }
  for (const s of ['S', 'N'] as const) {
    const wall = YC + (s === 'S' ? -1 : 1) * ARM
    const at = facing[s]([22.15, wall, 244.45])
    for (const [ch, u] of COMCAST) {
      const paths = glyph(ch, fine ? 5 : 3).paths.map(p => p.map(([a, b]): Pt => [u - 12 + a * 3.3, b * 3.3]))
      if (!fine) { strokes(white, paths, { width: 0.62, depth: 0.3, place: at, flat: true }); continue }
      strokes(granite, paths, { width: 0.42, depth: 0.42, place: at })
      strokes(white, paths.flatMap(p => edgesOf(p, 0.2)), { width: 0.15, depth: 0.5, place: at, flat: true })
    }
    peacock(facing[s]([22.1, wall, 248.9]))
  }
  const big = facing.W([2.5, -1, 246.7])
  peacock((u, v, w) => big(u * 1.51, v * 1.51, w))

  if (fine) street()
  /** Shop fronts, portals and the lettered marquees, which only read close up. */
  function street() {
    const ground = (x: number, n: boolean) => (n ? 0.5 : 0) + (x + 83) * 0.0143
    for (const s of ['S', 'N'] as const) for (let k = 0; k < 17; k++) {
      const x = 39.2 + 8.4 * 4 - 8.4 * k + 4.2, wall = s === 'S' ? -28.6 : 28.4, g = ground(x, s === 'N'), at = facing[s]([x, wall, 0])
      if (Math.abs(x - 1.5) < 6 || x > 76 || x < -58) continue
      panel(granite, at, -4.2, 4.2, 0, g + 0.9, 0.08)
      panel(glass, at, -2.9, 2.9, g + 0.9, g + 3.9, 0.1)
      panel(spandrel, at, -3.1, 3.1, g + 3.9, g + 4.6, 0.12)
      panel(glass, at, -2.9, 2.9, 7.3, 9.7, 0.1)
    }
    // Plaza front: three portals with glass screens, Lee Lawrie's reliefs over them.
    const east = facing.E([80.2, YC, 0]), front = facing.E([80.8, YC, 0])
    for (const [c, at, h] of [[-6.9, east, 1.9], [0, front, 2.3], [6.9, east, 1.9]] as [number, Place, number][]) {
      panel(spandrel, at, c - h, c + h, 2.5, 4.9, 0.06)
      panel(glass, at, c - h, c + h, 4.9, 8.3, 0.06)
      box(stone, at, c - h - 0.3, c + h + 0.3, 8.3, 8.7, 0, 0.45, true)
      box(stone, at, c - h, c + h, 8.7, 10.7, 0, 0.3)
      if (c) continue
      // Wisdom: the head and beard over his compass, arms spread to both sides.
      box(stone, at, -0.4, 0.4, 9.6, 10.9, 0.3, 0.6, true)
      for (const d of [-1, 1]) outlines(stone, [{ ring: [[d * 0.35, 10.2], [d * 1.8, 10.5], [d * 2, 10], [d * 1, 9.7], [d * 0.7, 8.9], [d * 0.35, 8.9]] }], { depth: 0.48, place: at })
    }
    for (const [x, c, h] of [[79.9, 13.6, 1.6], [78.1, 22, 4.2]]) for (const d of [-1, 1]) {
      panel(granite, facing.E([x, 0, 0]), d * c - h - 0.4, d * c + h + 0.4, 0, 3.4, 0.08)
      panel(glass, facing.E([x, 0, 0]), d * c - h, d * c + h, 3.4, 7, 0.1)
    }
    // Sixth Avenue: three deep portals with Barry Faulkner's dark mosaic, Gaston Lachaise's four panels.
    const west = facing.W([-82.8, -0.6, 0])
    for (const [c, h] of [[-8.4, 1.6], [0, 3.2], [8.4, 1.6]] as XY[]) {
      panel(spandrel, west, c - h, c + h, 3.4, 8.3, 0.08)
      panel(glass, west, c - h, c + h, 0.2, 3.4, 0.08)
      box(stone, west, c - h - 0.5, c + h + 0.5, 8.3, 8.9, 0, 0.3, true)
      for (const d of [-1, 1]) box(stone, west, c + d * (h + 0.25) - 0.25, c + d * (h + 0.25) + 0.25, 0, 8.3, 0, 0.3)
    }
    for (const c of [-11.5, -4.85, 4.85, 11.5]) box(stone, west, c - 0.65, c + 0.65, 12.9, 16.4, 0, 0.35, true)

    /** A two-stage streamlined canopy: `half` wide, `out` deep from the wall, over the pavement at `g`. */
    const marquee = (at: Place, g: number, half: number, out: number, lift: number, step: number) => {
      const plan = (h: number, o: number): Pt[] => [[-h, 0], ...arc([-h + 0.8, o - 0.8], 0.8, 0.8, 180, 90, 4), ...arc([h - 0.8, o - 0.8], 0.8, 0.8, 90, 0, 4), [h, 0]]
      const wall = (p: Part, h: number, o: number, z0: number, z1: number) => { const r = plan(h, o); for (let i = 0; i < r.length - 1; i++) { const [a, b] = [r[i + 1], r[i]]; p.quad(at(b[0], z0, b[1]), at(a[0], z0, a[1]), at(a[0], z1, a[1]), at(b[0], z1, b[1])) } }
      const lid = (h: number, o: number, z: number, upward: boolean) => { const r = plan(h, o).map(([u, w]) => at(u, z, w)); if (upward) r.reverse(); for (let i = 1; i < r.length - 1; i++) { const [a, b] = [r[i], r[i + 1]]; const n = (b[0] - r[0][0]) * (a[1] - r[0][1]) - (b[1] - r[0][1]) * (a[0] - r[0][0]); if ((n < 0) === upward) spandrel.tri(r[0], a, b); else spandrel.tri(r[0], b, a) } }
      const z = [g + lift, g + lift + step, g + lift + step * 2.4]
      wall(spandrel, half, out, z[0], z[1]); lid(half, out, z[0], false); lid(half, out, z[1], true)
      wall(spandrel, half - 0.55, out - 0.6, z[1], z[2]); lid(half - 0.55, out - 0.6, z[2], true)
      // Bright metal beads along both stages, and the light troughs beneath.
      for (const f of [0.3, 0.6]) wall(stone, half + 0.03, out + 0.03, z[0] + step * f - 0.03, z[0] + step * f + 0.03)
      for (const f of [0.08, 0.92]) wall(stone, half - 0.52, out - 0.57, z[1] + step * 1.4 * f - 0.03, z[1] + step * 1.4 * f + 0.03)
      for (let w = 0.7; w < out - 0.5; w += 0.8) white.quad(at(-half + 0.9, z[0] - 0.03, w), at(half - 0.9, z[0] - 0.03, w), at(half - 0.9, z[0] - 0.03, w + 0.22), at(-half + 0.9, z[0] - 0.03, w + 0.22))
    }
        const text = (p: Part, at: Place, words: string, len: number, h: number, v: number, stroke: number, n = 2) =>
      strokes(p, line(words, len, h, stroke, n).map(q => q.map(([a, b]): Pt => [a, b + v])), { width: stroke, depth: 0.12, place: at, flat: true })
    for (const s of ['S', 'N'] as const) {
      const sign = s === 'S' ? -1 : 1, wall = s === 'S' ? -30.3 : 29.9, g = s === 'S' ? 1 : 1.7, x = 1.3
      // The stone pylons that carry Leo Friedlander's groups, and the dark bay between them.
      const at = facing[s]([1.5, s === 'S' ? -28.6 : 28.4, 0]), d = Math.abs(wall) - (s === 'S' ? 28.6 : 28.4)
      for (const c of [-3.75, 3.75]) {
        box(stone, at, c - 1.75, c + 1.75, 0, 15.9, -2, d)
        panel(granite, at, c - 1.75, c + 1.75, 0, g + 2.6, d + 0.05)
        for (const [u, h] of [[-0.75, 1.1], [0.65, 0.75]] as XY[]) {   // a standing figure and a smaller one
          box(stone, at, c + u - 0.42, c + u + 0.42, 11.2 - h, 14 + h * 0.3, d, d + 0.35, true)
          box(stone, at, c + u - 0.22, c + u + 0.22, 14 + h * 0.3, 14.7 + h * 0.3, d, d + 0.35)
        }
      }
      box(spandrel, at, -2, 2, 0, 15.2, -2, 0.9)
      panel(glass, at, -1.7, 1.7, g + 5.6, g + 8, 0.96); panel(glass, at, -1.7, 1.7, g + 9.8, g + 11.3, 0.96)
      panel(glass, at, -1.7, 1.7, g, g + 2.6, 0.96)
      marquee(facing[s]([x, wall, 0]), g, 4.1, 4, 3.2, 0.75)
      text(blue, facing[s]([x, wall + sign * 3.4, 0]), 'OBSERVATION DECK', 5.6, 0.48, g + 4.24, 0.065, 3)
      for (const e of ['E', 'W'] as const) {
        const side = e === 'E' ? 1 : -1
        const hi = facing[e]([x + side * 3.55, wall + sign * 1.65, 0]), lo = facing[e]([x + side * 4.1, wall + sign * 1.65, 0])
        text(red, hi, 'RAINBOW ROOM', 2.85, 0.27, g + 4.78, 0.045)
        text(blue, hi, 'OBSERVATION', 2.4, 0.23, g + 4.42, 0.04); text(blue, hi, 'DECK', 0.86, 0.2, g + 4.12, 0.04)
        const both = (words: string, c: number, len: number, h: number, v: number, w: number, n = 2) => text(red, (u, a, b) => lo(u + c, a, b), words, len, h, v, w, n)
        both('NBC', -0.65, 1.8, 0.6, g + 3.28, 0.09, 3); both('STUDIOS', 0.95, 1.15, 0.2, g + 3.48, 0.04)
      }
    }
    marquee(facing.W([-82.8, -0.6, 0]), 0.1, 3.7, 2.2, 3.2, 0.72)
    text(blue, facing.W([-84.4, -0.6, 0]), 'THE TONIGHT SHOW', 3.7, 0.34, 4.32, 0.055)
    text(red, facing.W([-85, -0.6, 0]), 'STARRING JIMMY FALLON', 4.7, 0.36, 3.5, 0.06)
  }

  // ------------------------------------------------------------------ output

  // Floodlights on the setbacks wash the shaft, strongest on the plaza front and at the crown.
  const floodlight = (p: V3, n: V3) => {
    if (p[2] < 44 || p[0] < -30 || n[2] > 0.5) return 0
    const top = p[2] > 238 ? 0.15 : 0
    return (n[0] > 0.5 ? 0.6 : n[0] < -0.5 ? 0.3 : 0.4) + top
  }
  const low = [
    { part: stone, material: { ...finish('indiana-limestone', 0xd4cab7), floodlight } },
    { part: glass, material: { ...finish('window', fine ? 0x8fa3a8 : 0x6a7579, 0.4), panes: fine } },
    { part: roof, material: finish('terracotta-terraces', 0xc8968a) },
    { part: white, material: finish('neon-white', 0xf4f5f3) },
    { part: red, material: finish('neon-red', 0xd8433f) },
    { part: blue, material: finish('neon-blue', 0x3f86d2) },
  ]
  const parts = fine ? [...low,
    { part: spandrel, material: finish('aluminium-spandrel', 0x6c6c69) },
    { part: granite, material: finish('granite-base', 0x988c80) },
    { part: gold, material: finish('neon-yellow', 0xe5b440) },
    { part: orange, material: finish('neon-orange', 0xe0663a) },
    { part: purple, material: finish('neon-purple', 0x7461ae) },
    { part: green, material: finish('neon-green', 0x5cb35a) },
  ] : low
  return parts
}

for (const fine of [false, true]) {
  const parts = build(fine), triangles = parts.reduce((n, { part }) => n + part.triangles, 0)
  const glb = writeGlb('30 Rockefeller Plaza', parts, {
    license: 'CC0-1.0', bearing: 29, elevation: 0, anchor: [40.7591554, -73.9796355], height: 261.3,
    frame: 'Y up, -Z north, +X east, metres; origin at the ground anchor',
    note: 'Lidar tiers and stepped crown; limestone piers with recessed window columns; COMCAST and NBC peacock signs',
  })
  const out = new URL(`../models/30-rockefeller-plaza${fine ? '.detail' : ''}.glb`, import.meta.url).pathname
  await Bun.write(out, glb)
  console.log(`${out}: ${triangles} triangles, ${(glb.length / 1024).toFixed(1)} KiB  ` + parts.map(({ part, material }) => `${material.name} ${part.triangles}`).join(', '))
  if (triangles > (fine ? 40000 : 6500)) throw new Error(`Triangle budget exceeded: ${triangles}`)
  if (glb.length > (fine ? 1.5e6 : 250e3)) throw new Error(`File budget exceeded: ${glb.length}`)
}
