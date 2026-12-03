/**
 * Edifício Itália (Circolo Italiano; Franz Heep, 1956–1965), Avenida
 * Ipiranga 344, República, São Paulo: original procedural geometry,
 * CC0-1.0, no textures.
 *   bun generators/sao-paulo-edificio-italia.ts
 *
 * Map frame: x east, y north, z up, metres; origin on the lowest ground
 * under the footprint. Anchor = OSM way/251211619's Nominatim centre,
 * lng -46.6435766, lat -23.5455295. Bearing 0: the plans are the OSM
 * rings, turned into metres about the anchor.
 *
 * Identity, in order: the slender lens-shaped tower, rounded at both
 * ends, much taller than anything round it; the close grid of concrete
 * fins and spandrels over the whole skin, warm grey-brown; the Terraço
 * Itália at the top, a glazed restaurant floor set in under a thin roof;
 * the antenna mast on the roof; the low Circolo Italiano podium wrapped
 * round the west and north of the tower.
 *
 * Evidence
 *  - Plans: the tower, OSM way/251211619 (building:part, height 168,
 *    levels 46); the podium, way/421215400 (building:part, height 14.2),
 *    which wraps the tower's west and north; the outline over both,
 *    way/421215442. The Terraço parts way/457506927–932 (min_height 158,
 *    height 163–165) lie inside the tower's top.
 *  - Heights: 165 m (pt.wikipedia "Edifício Itália"), 46 storeys; OSM
 *    168 with the roof structures. The office floors stop at 158 m and
 *    the Terraço runs 158–165 m (OSM parts). The map's Mapterhorn terrain
 *    is z12 only here (z13–z15 return 404) and falls about 14 m from the
 *    south end to the north; y = 0 is the lowest ground (north). Every OSM
 *    height is taken above the ground at the tower's middle, which the
 *    terrain puts 7 m above the north end (estimated), so the roof is at
 *    172 m here; the south end sinks into the slope.
 *  - The top: i17, i47 and o6 show the glazed Terraço floor set back under
 *    a thin roof slab, a smaller glazed pavilion over it, a plant house,
 *    and the square antenna lattice with its dishes (measured from i17,
 *    i47 and o6: 12 m from the Terraço roof to the lattice top). Drawn as
 *    a four-legged lattice tapering 3.2 m to 1.6 m, banded by platforms
 *    (braced in the detail model), with dishes hung round its upper half.
 *  - The facade: i3, i12, i47, o6: a close grid of fins and spandrels, one
 *    window a storey (3.43 m: 46 storeys in 158 m), about 1.3 m wide.
 *    Drawn with a proud fin every bay and a window a storey per bay in the
 *    detail model (and a proud sill a storey); the low model keeps a fin
 *    every 2.6 m and a window two storeys tall per 2.6 m bay. The windows,
 *    many with pale shutters (i61), read warm grey, so they are a grey
 *    window variant.
 *  - The tower's foot: i61 shows the two storeys over the podium standing
 *    back on round pilotis, so the tower reads as lifted off the Circolo.
 *    Drawn as the skin set 2.2 m in with columns round it.
 *  - Colour: the warm grey-brown concrete (i1, i47), pulled to the
 *    palette's lightness, #d2c7b8; the windows the palette's slate.
 *  - The podium: i3, i6 and i61 (the Circolo Italiano front, curved at the
 *    north): a glazed ground floor, a pale band with the first floor's
 *    window band, then a terrace with planting behind its parapet and a
 *    glazed top storey set back about 2.4 m; the sign "CIRCOLO ITALIANO"
 *    on the terrace parapet over the north front (a plain box, STYLE.md).
 *    The roof garden: beds round the tower's foot on the podium roof, in
 *    muted green (estimated: i61 shows the planting over the parapet,
 *    no aerial was found).
 *  - Photos (EVIDENCE):
 *    - i1 Wilfredor, "Circolo Italiano Building in São Paulo.jpg", CC0.
 *      https://commons.wikimedia.org/wiki/File:Circolo_Italiano_Building_in_S%C3%A3o_Paulo.jpg
 *    - i3 Dornicke (Lucas B. Salles), "Edifício Itália, SP.jpg", public
 *      domain. https://commons.wikimedia.org/wiki/File:Edif%C3%ADcio_It%C3%A1lia,_SP.jpg
 *    - i6 Slyronit, "Edificio Italia, Sao Paulo.jpg", CC BY-SA 4.0.
 *      https://commons.wikimedia.org/wiki/File:Edificio_Italia,_Sao_Paulo.jpg
 *    - i12 Felipe Mostarda, "Itália Building in São Paulo (By Felipe
 *      Mostarda).JPG", CC BY-SA 3.0.
 *      https://commons.wikimedia.org/wiki/File:It%C3%A1lia_Building_in_S%C3%A3o_Paulo_(By_Felipe_Mostarda).JPG
 *    - i17 Andre Deak, "São Paulo - Terraço Itália.jpg", CC BY 2.0.
 *      https://commons.wikimedia.org/wiki/File:S%C3%A3o_Paulo_-_Terra%C3%A7o_It%C3%A1lia.jpg
 *    - i47 Kleber Narvaes, "EDIFÍCIO ITÁLIA.jpg", CC BY-SA 4.0.
 *      https://commons.wikimedia.org/wiki/File:EDIF%C3%8DCIO_IT%C3%81LIA.jpg
 *    - i61 Paul R. Burley, "Edifício Itália-12151.jpg", CC BY-SA 4.0.
 *      https://commons.wikimedia.org/wiki/File:Edif%C3%ADcio_It%C3%A1lia-12151.jpg
 *    - o6 Andre Deak, "São Paulo - Terraço Itália", CC0 (Flickr), from the
 *      Copan's roof. https://www.flickr.com/photos/30578078@N00/1815935883
 *  No look-only sources. No commercial imagery. No lidar here.
 *
 * Levels of detail: the low model (under 5,000 triangles) and a detail
 * model (models/sao-paulo-edificio-italia.detail.glb, from zoom 16).
 *
 * Invented or simplified: in the low model the windows are two storeys a
 * panel; the dishes' count and places, the pilotis' spacing and the
 * roof-garden beds are estimated; the sign has no lettering; the Fazzini
 * horse and the flags are left out; the podium's windows start at the
 * map's ground on its uphill (south) side. Doubts: the absolute roof
 * height over the sloping, coarse terrain; the plant house and the
 * pavilion's sizes (estimated from i47 and o6).
 */
import { Part, type V3 } from './mesh'
import { PALETTE, finish, windowVariant } from './palette'
import { type XY, ccw, capPoly, circle, ledge, offset, smoothWall, wall } from './atl-flatiron-building'
import { gridGround, simplify, writeLod } from './sao-paulo-copan'

const ID = 'sao-paulo-edificio-italia'
const NAME = 'Edifício Itália'
const ANCHOR = { lng: -46.6435766, lat: -23.5455295 }

/** OSM way/251211619, the tower. */
const TOWER: XY[] = [
  [0.55, -20.56], [-1.22, -23.52], [-1.63, -24.13], [-2.12, -24.68], [-2.67, -25.17], [-3.28, -25.58], [-3.93,
  -25.92], [-4.62, -26.18], [-5.34, -26.35], [-6.07, -26.43], [-6.81, -26.43], [-7.54, -26.33], [-8.26,
  -26.15], [-8.95, -25.88], [-9.60, -25.53], [-10.21, -25.10], [-10.76, -24.61], [-11.24, -24.05], [-11.64,
  -23.43], [-11.98, -22.78], [-12.24, -22.09], [-12.40, -21.38], [-12.46, -20.65], [-12.76, -9.90], [-12.86,
  -6.12], [-12.95, -3.32], [-12.95, -2.58], [-12.94, -1.85], [-12.90, -1.11], [-12.84, -0.38], [-12.76, 0.36],
  [-12.64, 1.09], [-12.51, 1.81], [-12.36, 2.54], [-12.18, 3.26], [-11.98, 3.97], [-11.76, 4.68], [-11.51,
  5.37], [-11.25, 6.07], [-10.96, 6.74], [-10.65, 7.42], [-10.32, 8.08], [-9.97, 8.73], [-9.22, 9.98], [-2.94,
  20.11], [-0.81, 23.56], [-0.44, 24.19], [-0.02, 24.81], [0.47, 25.35], [1.03, 25.83], [1.64, 26.24], [2.31,
  26.57], [3.01, 26.82], [3.74, 26.96], [4.47, 27.03], [5.20, 26.98], [5.94, 26.85], [6.64, 26.63], [7.32,
  26.32], [7.94, 25.92], [8.51, 25.46], [9.02, 24.92], [9.46, 24.32], [9.81, 23.67], [10.08, 22.98], [10.26,
  22.26], [10.34, 20.78], [10.76, 11.18], [10.91, 7.22], [10.85, 4.23], [10.86, 2.89], [10.74, 1.47], [11.35,
  1.26], [12.07, 1.12], [12.56, 0.72], [13.48, -2.10], [13.52, -2.81], [13.19, -4.24], [12.90, -4.90], [10.56,
  -6.72], [9.92, -6.84], [9.22, -6.61], [8.68, -6.68], [7.90, -8.30],
]
/** OSM way/421215400, the podium round the tower's west and north. */
const PODIUM: XY[] = [
  [22.52, -19.62], [5.80, -23.29], [0.55, -20.56], [7.90, -8.30], [8.68, -6.68], [9.22, -6.61], [9.92, -6.84],
  [10.56, -6.72], [12.90, -4.90], [13.19, -4.24], [13.52, -2.81], [13.48, -2.10], [12.56, 0.72], [12.07,
  1.12], [11.35, 1.26], [10.74, 1.47], [10.86, 2.89], [10.85, 4.23], [10.91, 7.22], [10.76, 11.18], [10.34,
  20.78], [10.26, 22.26], [10.08, 22.98], [9.81, 23.67], [9.46, 24.32], [9.02, 24.92], [8.51, 25.46], [7.94,
  25.92], [7.32, 26.32], [6.64, 26.63], [5.94, 26.85], [5.20, 26.98], [4.47, 27.03], [3.74, 26.96], [3.01,
  26.82], [2.31, 26.57], [1.64, 26.24], [1.03, 25.83], [0.47, 25.35], [-0.02, 24.81], [-0.44, 24.19], [-0.81,
  23.56], [-2.94, 20.11], [-9.22, 9.98], [-9.97, 8.73], [-10.32, 8.08], [-10.65, 7.42], [-10.96, 6.74],
  [-11.25, 6.07], [-11.51, 5.37], [-11.76, 4.68], [-11.98, 3.97], [-12.18, 3.26], [-12.36, 2.54], [-12.51,
  1.81], [-12.64, 1.09], [-12.76, 0.36], [-12.84, -0.38], [-12.90, -1.11], [-12.94, -1.85], [-12.95, -2.58],
  [-12.95, -3.32], [-12.86, -6.12], [-18.23, -6.36], [-27.71, 3.74], [-8.13, 22.35], [-5.83, 24.54], [-3.78,
  26.49], [-1.83, 28.34], [-1.50, 28.67], [-1.33, 28.84], [-0.80, 29.29], [-0.22, 29.71], [0.39, 30.08],
  [0.71, 30.23], [1.02, 30.39], [1.69, 30.65], [2.39, 30.87], [3.10, 31.03], [3.53, 31.08], [3.83, 31.13],
  [4.56, 31.17], [5.30, 31.16], [6.03, 31.08], [6.77, 30.96], [7.48, 30.77], [8.18, 30.54], [8.86, 30.24],
  [9.51, 29.91], [10.13, 29.51], [10.72, 29.08], [11.27, 28.61], [11.77, 28.09], [12.22, 27.54], [12.62,
  26.96], [12.97, 26.34], [13.27, 25.71], [13.50, 25.06], [13.67, 24.40], [16.57, 9.98], [17.71, 4.32],
  [18.88, -1.51], [20.63, -10.25],
]

/** Mapterhorn z12 under the site (`terrain.ts grid`, 10 m steps, -40 to 40, rows north to south). */
const TERRAIN = [
  [4.8, 4.7, 4.1, 3.1, 2.0, 1.1, 0.3, 0.0, 0.1],
  [6.0, 5.9, 5.5, 4.7, 3.6, 2.9, 2.3, 2.2, 2.3],
  [7.2, 7.2, 6.9, 6.3, 5.4, 4.8, 4.4, 4.4, 4.5],
  [8.7, 9.0, 8.9, 8.4, 7.7, 7.1, 6.7, 6.7, 6.7],
  [10.3, 10.9, 11.0, 10.6, 10.1, 9.5, 9.1, 8.9, 8.8],
  [12.2, 13.0, 13.2, 13.0, 12.7, 12.1, 11.6, 11.1, 10.8],
  [13.8, 14.9, 15.4, 15.4, 15.3, 14.7, 14.1, 13.3, 12.7],
  [15.4, 16.8, 17.6, 17.9, 17.8, 17.3, 16.6, 15.5, 14.5],
  [16.9, 18.7, 19.8, 20.3, 20.4, 19.6, 18.7, 17.5, 16.3],
]
const RAW = gridGround(TERRAIN, 40, 10, 0)
const LOW = Math.min(...[...TOWER, ...PODIUM].map(RAW))
const ground = (p: XY) => Math.max(0, RAW(p) - LOW)

const LIFT = 7 // OSM heights are over the tower's middle, 7 m above the north end
const BODY = 158 + LIFT, TERRACE = 165 + LIFT, PODIUM_TOP = 14.2 + LIFT

/** Points every `step` metres round a closed ring. */
export function resample(ring: XY[], step: number): XY[] {
  const segs = ring.map((a, i) => {
    const b = ring[(i + 1) % ring.length]
    return { a, b, L: Math.hypot(b[0] - a[0], b[1] - a[1]) }
  })
  const total = segs.reduce((s, x) => s + x.L, 0), n = Math.max(3, Math.round(total / step))
  const out: XY[] = []
  let k = 0, acc = 0
  for (let i = 0; i < n; i++) {
    const d = (i * total) / n
    while (acc + segs[k].L < d && k < segs.length - 1) acc += segs[k++].L
    const t = (d - acc) / (segs[k].L || 1)
    out.push([segs[k].a[0] + (segs[k].b[0] - segs[k].a[0]) * t, segs[k].a[1] + (segs[k].b[1] - segs[k].a[1]) * t])
  }
  return out
}

/** Whether a point lies inside a ring. */
function inside(p: XY, ring: XY[]) {
  let c = false
  for (let i = 0, j = ring.length - 1; i < ring.length; j = i++) {
    const [xi, yi] = ring[i], [xj, yj] = ring[j]
    if (yi > p[1] !== yj > p[1] && p[0] < ((xj - xi) * (p[1] - yi)) / (yj - yi) + xi) c = !c
  }
  return c
}

/** A panel on the wall a→b (outside to the right), inset by `m` at each end, between z0 and z1. */
function panel(p: Part, a: XY, b: XY, m: number, z0: number, z1: number, out = 0.06) {
  const L = Math.hypot(b[0] - a[0], b[1] - a[1]), t: XY = [(b[0] - a[0]) / L, (b[1] - a[1]) / L], n: XY = [t[1], -t[0]]
  const P = (s: number, z: number): V3 => [a[0] + t[0] * s + n[0] * out, a[1] + t[1] * s + n[1] * out, z]
  p.quad(P(m, z0), P(L - m, z0), P(L - m, z1), P(m, z1))
}

/** A square-section member between two points, `w` thick (four sides, no ends). */
function member(p: Part, a: V3, b: V3, w: number) {
  const d: V3 = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], L = Math.hypot(...d)
  const u: V3 = [d[0] / L, d[1] / L, d[2] / L]
  const ref: V3 = Math.abs(u[2]) < 0.9 ? [0, 0, 1] : [1, 0, 0]
  const cr = (x: V3, y: V3): V3 => [x[1] * y[2] - x[2] * y[1], x[2] * y[0] - x[0] * y[2], x[0] * y[1] - x[1] * y[0]]
  const nz = (v: V3): V3 => { const l = Math.hypot(...v); return [v[0] / l, v[1] / l, v[2] / l] }
  const e1 = nz(cr(u, ref)), e2 = nz(cr(u, e1)), h = w / 2
  const corner = (c: V3, i: number): V3 => {
    const s1 = i === 0 || i === 3 ? -h : h, s2 = i < 2 ? -h : h
    return [c[0] + e1[0] * s1 + e2[0] * s2, c[1] + e1[1] * s1 + e2[1] * s2, c[2] + e1[2] * s1 + e2[2] * s2]
  }
  for (let i = 0; i < 4; i++) {
    const j = (i + 1) % 4
    // both windings, so a thin member never shows a hole from either side
    p.quad(corner(a, i), corner(a, j), corner(b, j), corner(b, i))
    p.quad(corner(a, j), corner(a, i), corner(b, i), corner(b, j))
  }
}

/** A dish: a shallow cone of radius r facing `dir` (a plan direction), centred at c. */
function dish(p: Part, c: V3, dir: XY, r: number, n: number) {
  const f: V3 = [dir[0], dir[1], 0], side: V3 = [-dir[1], dir[0], 0]
  const rim = Array.from({ length: n }, (_, k) => {
    const a = (k / n) * Math.PI * 2
    return [c[0] + side[0] * r * Math.cos(a), c[1] + side[1] * r * Math.cos(a), c[2] + r * Math.sin(a)] as V3
  })
  const back: V3 = [c[0] - f[0] * r * 0.45, c[1] - f[1] * r * 0.45, c[2]]
  for (let k = 0; k < n; k++) {
    const j = (k + 1) % n
    p.tri(c, rim[k], rim[j]); p.tri(c, rim[j], rim[k]) // the face, seen from both sides
    p.tri(back, rim[j], rim[k])
  }
}

type Sizes = { detail: boolean; bay: number; floors: number; dishN: number }
const LOW_LOD: Sizes = { detail: false, bay: 2.6, floors: 2, dishN: 8 }
const DETAIL: Sizes = { detail: true, bay: 1.3, floors: 1, dishN: 14 }
const FLOOR = 3.43 // 46 storeys in 158 m (OSM, pt.wikipedia)

function build(s: Sizes) {
  const skin = new Part(), win = new Part(), tw = new Part(), roof = new Part(), metal = roof, stone = new Part(), garden = new Part()

  // --- The tower: smooth skin, resampled so each facet is one bay (1.3 m,
  // the real window; two to a facet in the low model).
  const ring = resample(ccw(TOWER), s.bay)
  const n = ring.length
  const outN = ring.map((q, i) => {
    const a = ring[(i - 1 + n) % n], b = ring[(i + 1) % n], ex = b[0] - a[0], ey = b[1] - a[1], l = Math.hypot(ex, ey) || 1
    return [ey / l, -ex / l] as XY
  })
  // The pilotis storeys over the podium (p67): the skin stands back 2.2 m
  // on round columns, so the tower reads as lifted off the Circolo.
  const PIL0 = PODIUM_TOP, PIL1 = PODIUM_TOP + 2 * FLOOR
  const core = offset(ring, -2.2)
  smoothWall(skin, ring, 0, PIL0)
  capPoly(roof, ring, PIL0, true)
  smoothWall(skin, core, PIL0, PIL1)
  capPoly(skin, ring, PIL1, false) // the soffit under the lifted skin
  smoothWall(skin, ring, PIL1, BODY)
  const colEvery = s.detail ? 4 : 8
  for (let i = 0; i < n; i += colEvery) {
    const c: XY = [ring[i][0] - outN[i][0] * 0.9, ring[i][1] - outN[i][1] * 0.9]
    smoothWall(skin, circle(c, 0.6, s.detail ? 12 : 8), PIL0, PIL1)
  }

  // The fin grid: a window a storey in each bay, between proud vertical
  // concrete fins at every bay, and (detail) a proud sill a storey.
  const floors: number[] = []
  for (let z = PIL1; z + FLOOR <= BODY - 0.5; z += FLOOR) floors.push(z)
  for (let i = 0; i < n; i++) {
    const a = ring[i], b = ring[(i + 1) % n]
    for (let k = 0; k + s.floors <= floors.length; k += s.floors) panel(tw, a, b, 0.12, floors[k] + 0.95, floors[k] + s.floors * FLOOR - 0.35)
  }
  const FD = 0.45, FW = s.detail ? 0.22 : 0.32
  for (let i = 0; i < n; i++) {
    const q = ring[i], o = outN[i], t: XY = [-o[1], o[0]], h = FW / 2
    const A: XY = [q[0] - t[0] * h, q[1] - t[1] * h], B: XY = [q[0] + t[0] * h, q[1] + t[1] * h]
    const C: XY = [B[0] + o[0] * FD, B[1] + o[1] * FD], D: XY = [A[0] + o[0] * FD, A[1] + o[1] * FD]
    for (const [P, Q] of [[A, D], [D, C], [C, B]] as [XY, XY][]) skin.quad([P[0], P[1], PIL1], [Q[0], Q[1], PIL1], [Q[0], Q[1], BODY], [P[0], P[1], BODY])
    skin.quad([D[0], D[1], BODY], [A[0], A[1], BODY], [B[0], B[1], BODY], [C[0], C[1], BODY])
  }
  if (s.detail) {
    const sill = offset(ring, 0.25)
    for (const z of floors) {
      skin.loft([sill.map(([x, y]) => [x, y, z + 0.6] as V3), sill.map(([x, y]) => [x, y, z + 0.95] as V3), ring.map(([x, y]) => [x, y, z + 0.95] as V3)])
    }
  }

  // --- The Terraço: a glazed floor set 1 m in, under a thin roof slab that
  // comes back out past the skin; a glazed pavilion and the plant house on
  // top (o6, i17, i47).
  const inner = offset(ring, -1.0)
  wall(skin, inner, BODY, BODY + 0.9) // a sill under the glass
  for (let i = 0; i < inner.length; i++) panel(win, inner[i], inner[(i + 1) % inner.length], 0, BODY + 0.9, TERRACE - 1.3, 0.04)
  if (s.detail) for (let i = 0; i < inner.length; i += 2) {
    // the glazing's mullions
    const q = inner[i], o = outN[i]
    member(metal, [q[0] + o[0] * 0.1, q[1] + o[1] * 0.1, BODY + 0.9], [q[0] + o[0] * 0.1, q[1] + o[1] * 0.1, TERRACE - 1.3], 0.12)
  }
  capPoly(roof, ring, BODY, true) // the terrace floor's edge, round the glazing
  const lip = offset(ring, 0.5)
  wall(skin, lip, TERRACE - 1.3, TERRACE)
  capPoly(skin, lip, TERRACE - 1.3, false)
  capPoly(roof, lip, TERRACE, true)
  // the axis of the lens: bearing 11°
  const ax = (u: number, v: number): XY => [0.5 + u * 0.982 + v * 0.191, 0.5 - u * 0.191 + v * 0.982]
  const rect = (u0: number, u1: number, v0: number, v1: number) => ccw([ax(u0, v0), ax(u1, v0), ax(u1, v1), ax(u0, v1)])
  // the upper restaurant pavilion, glazed, set well in (o6)
  const pav = rect(-6.5, 6.5, -13, 13)
  wall(skin, pav, TERRACE, TERRACE + 0.6)
  for (let i = 0; i < 4; i++) panel(win, pav[i], pav[(i + 1) % 4], 0.6, TERRACE + 0.6, TERRACE + 3.0, 0.05)
  wall(skin, pav, TERRACE + 3.0, TERRACE + 3.6)
  capPoly(roof, pav, TERRACE + 3.6, true)
  // the plant house
  const house = rect(-3.5, 3.5, -5, 6)
  wall(skin, house, TERRACE + 3.6, TERRACE + 5.2)
  capPoly(roof, house, TERRACE + 5.2, true)

  // --- The antenna: a square lattice tower, 4 legs tapering from 3.2 m
  // to 1.4 m over 12 m, banded by its platforms, with dishes and panels
  // hung round it (o6, i17, i47).
  {
    const c = ax(0, 0.5), z0 = TERRACE + 5.2, z1 = TERRACE + 12.2, r0 = 1.6, r1 = 0.8
    const leg = (k: number, z: number): V3 => {
      const r = r0 + (r1 - r0) * ((z - z0) / (z1 - z0)), sx = k === 0 || k === 3 ? -1 : 1, sy = k < 2 ? -1 : 1
      return [c[0] + sx * r, c[1] + sy * r, z]
    }
    for (let k = 0; k < 4; k++) member(metal, leg(k, z0), leg(k, z1), s.detail ? 0.22 : 0.35)
    const levels = s.detail ? [0, 1.4, 2.8, 4.2, 5.6, 7] : [0, 3.5, 7]
    for (const h of levels) for (let k = 0; k < 4; k++) member(metal, leg(k, z0 + h), leg((k + 1) % 4, z0 + h), s.detail ? 0.16 : 0.3)
    if (s.detail) for (let q = 0; q < levels.length - 1; q++) for (let k = 0; k < 4; k++) {
      // the cross bracing
      member(metal, leg(k, z0 + levels[q]), leg((k + 1) % 4, z0 + levels[q + 1]), 0.1)
      member(metal, leg((k + 1) % 4, z0 + levels[q]), leg(k, z0 + levels[q + 1]), 0.1)
    }
    // dishes round the upper half, and the top platform
    const dirs: XY[] = [[1, 0], [0, 1], [-1, 0], [0, -1], [0.707, 0.707], [-0.707, -0.707]]
    dirs.slice(0, s.detail ? 6 : 4).forEach((d, k) => {
      const z = z0 + 3.6 + (k % 2) * 1.8, r = 1.35
      dish(metal, [c[0] + d[0] * r, c[1] + d[1] * r, z], d, 0.65, s.dishN)
    })
    member(metal, [c[0], c[1], z1], [c[0], c[1], z1 + 1.5], 0.18) // the whip on top
  }

  // --- The podium: the Circolo Italiano, in three levels (p67, i3): a
  // glazed ground floor, a pale band with its first-floor windows, then a
  // terrace with planters and a glazed top storey set back; the sign over
  // the curved north front.
  const pod = ccw(s.detail ? PODIUM : [...simplify(PODIUM.slice(0, 60), 0.3).slice(0, -1), ...simplify([...PODIUM.slice(59), PODIUM[0]], 0.3).slice(0, -1)])
  const towerEdge = offset(ring, 0.5)
  const TER = PODIUM_TOP - 4.6 // the terrace level
  wall(stone, pod, 0, TER)
  const isOuter = (a: XY, b: XY) => !inside([(a[0] + b[0]) / 2, (a[1] + b[1]) / 2], towerEdge)
  const set = offset(pod, -2.4)
  for (let i = 0; i < pod.length; i++) {
    const a = pod[i], b = pod[(i + 1) % pod.length], L = Math.hypot(b[0] - a[0], b[1] - a[1])
    if (!isOuter(a, b)) {
      wall(stone, [a, b], TER, PODIUM_TOP) // against the tower: the podium's full height
      continue
    }
    if (L < 1.5) continue
    const g = Math.max(ground(a), ground(b))
    // the ground floor's shop fronts and the first floor's window band
    if (TER - 6 - (g + 0.8) >= 2) panel(win, a, b, 0.3, g + 0.8, Math.min(g + 5.2, TER - 6.0))
    if (TER - 1.2 - Math.max(g + 6.2, TER - 5.0) >= 1.5) panel(win, a, b, 0.3, Math.max(g + 6.2, TER - 5.0), TER - 1.2)
  }
  // the terrace: a parapet with planters along it, and the set-back top storey
  ledge(roof, pod, offset(pod, -0.4), TER + 1.1)
  wall(stone, [...offset(pod, -0.4)].reverse(), TER, TER + 1.1)
  wall(stone, pod, TER, TER + 1.1)
  // the planting strip on the terrace floor, inside the parapet
  ledge(garden, offset(pod, -0.4), offset(pod, -1.6), TER + 0.55)
  ledge(roof, offset(pod, -1.6), set, TER + 0.05)
  wall(stone, set, TER, PODIUM_TOP - 0.6)
  for (let i = 0; i < set.length; i++) {
    const a = set[i], b = set[(i + 1) % set.length]
    if (Math.hypot(b[0] - a[0], b[1] - a[1]) < 1.5 || !isOuter(pod[i], pod[(i + 1) % pod.length])) continue
    panel(win, a, b, 0.2, TER + 0.6, PODIUM_TOP - 1.1)
  }
  const cap = offset(set, 0.4)
  wall(stone, cap, PODIUM_TOP - 0.6, PODIUM_TOP)
  capPoly(stone, cap, PODIUM_TOP - 0.6, false)
  capPoly(roof, cap, PODIUM_TOP, true)
  // the roof garden: planted beds on the podium roof round the tower's foot
  ledge(garden, offset(cap, -1.0), offset(cap, -3.2), PODIUM_TOP + 0.5)
  // the sign "CIRCOLO ITALIANO" on the terrace parapet over the north front
  {
    const a = pod.reduce((best, q) => (q[1] > best[1] ? q : best), pod[0])
    const t: XY = [1, -0.2], l = Math.hypot(...t), u: XY = [t[0] / l, t[1] / l], nn: XY = [u[1], -u[0]]
    const c: XY = [a[0] + nn[0] * -0.25 - 0 * u[0], a[1] - nn[1] * 0.25]
    const P = (s: number, d: number, z: number): V3 => [c[0] + u[0] * s - nn[0] * d, c[1] + u[1] * s - nn[1] * d, z]
    const zs = TER + 1.1, ze = TER + 2.6
    metal.quad(P(-4.5, -0.3, zs), P(4.5, -0.3, zs), P(4.5, -0.3, ze), P(-4.5, -0.3, ze))
    metal.quad(P(4.5, 0.1, zs), P(-4.5, 0.1, zs), P(-4.5, 0.1, ze), P(4.5, 0.1, ze))
    metal.quad(P(-4.5, 0.1, ze), P(-4.5, -0.3, ze), P(4.5, -0.3, ze), P(4.5, 0.1, ze))
  }

  return [
    { part: skin, material: finish('italia-concrete', 0xd2c7b8) },
    { part: win, material: PALETTE.window },
    { part: tw, material: windowVariant(2, 0x7d8082) },
    { part: roof, material: PALETTE.roof },
    { part: stone, material: PALETTE.stone },
    { part: garden, material: finish('italia-garden', 0x8fa07a) },
  ]
}

if (import.meta.main) {
  const extras = { anchor: ANCHOR, bearing: 0 }
  await writeLod(`${ID}.glb`, NAME, build(LOW_LOD), extras, 5000, 250_000)
  await writeLod(`${ID}.detail.glb`, NAME, build(DETAIL), extras, 40_000, 1536 * 1024)
}
