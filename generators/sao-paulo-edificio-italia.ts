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
 * Feature list (the detail bar), each tied to its photos:
 *  Identity
 *  1. The slender lens-shaped tower, rounded at both ends, much taller than
 *     anything round it (i1, i61, i6): both models.
 *  2. The close grid of concrete fins and storey spandrels over the whole
 *     skin, warm grey-brown, with dark glass and pale shutters mixed (i8,
 *     i47, i17): low as panels two bays by two storeys, the concrete
 *     between them standing for the fins; detail a window a storey per
 *     1.3 m bay between proud fins, about one in seven dark glass.
 *  3. The Terraço Itália on top (i8, i17, i47): a solid parapet band flush
 *     with the skin, pierced by a row of square openings; behind it a
 *     glazed restaurant box under a thin roof over the south end, with an
 *     open terrace round it, and a grey metal-clad volume with a sloped
 *     upper face over the north. Both models; the openings, the terrace's
 *     glass rail (a rail on posts), the box's posts and the clad volume's
 *     window strip in the detail model only.
 *  4. The lattice antenna mast with its dishes (i17, i47, o6): both; the
 *     bracing and the panel antennas round its head in the detail model.
 *  5. The east spine (i1, i5, i9): a proud strip of square glazed panels
 *     up the east side, stopping about 21 m under the roof: both; panels
 *     three storeys tall in the low model, one per storey and 1.5 m in the
 *     detail model.
 *  Secondary
 *  6. The pilotis: the two storeys over the podium set back on round
 *     columns about 5 m apart, under a solid band (i61, i3): both.
 *  7. The Circolo Italiano podium (i61, i3, i6): a glazed ground floor and
 *     a first-floor window band round the curved north front, a terrace
 *     with planters, a set-back glazed top storey, and the parapet rising
 *     to a prow over the north front with the "CIRCOLO ITALIANO" board
 *     (a plain board, no lettering): both; mullions about every 2.5 m in
 *     the detail model.
 *  8. The roof garden round the tower's foot (i61, estimated): both.
 *  9. The five flags before the pilotis (i3, i61): detail only, pale (the
 *     model has no spare material for their colours).
 *  Left out: the bronze horse before the pilotis (about 3 m, its artist not
 *  confirmed from an open source, so it can't be credited), the air
 *  conditioners and the corrugation on the clad volume (too small).
 *
 * Evidence
 *  - Plans: the tower, OSM way/251211619 (building:part, height 168,
 *    levels 46), whose bump on the east side between (10.74, 1.47) and
 *    (7.90, -8.30) is the spine, drawn as its own prism with the shaft's
 *    wall straight behind it; the podium, way/421215400 (building:part,
 *    height 14.2), which wraps the tower's west and north; the outline over
 *    both, way/421215442. The Terraço parts way/457506927–932 (min_height
 *    158, height 163–165) lie inside the tower's top.
 *  - Heights: 165 m (pt.wikipedia "Edifício Itália"), 46 storeys; OSM
 *    168 with the roof structures. The office floors stop at 158 m under
 *    the parapet and the Terraço runs 158–163.5 m (OSM parts; i47: the
 *    box stands about 1.5 storeys over the parapet). The map's Mapterhorn
 *    terrain is z12 only here and falls about 14 m from the south end to
 *    the north; y = 0 is the lowest ground (north). Every OSM height is
 *    taken above the ground at the tower's middle, which the terrain puts
 *    7 m above the north end (estimated); the south end sinks into the
 *    slope.
 *  - The top (rework 3): i8, i17 and i47 show no second glazed pavilion
 *    over the Terraço, which the earlier model had, but a glazed box over
 *    the south end and a lower grey clad volume over the north, with the
 *    plant and the antenna on the box's roof; i1 (from the north) shows
 *    the clad volume's slope rising to the box. Which end is which is read
 *    from i1 and i17 (taken from the Copan, south-west); the split at the
 *    lens's middle third is estimated. The antenna: 12 m from the Terraço
 *    roof to the lattice top (measured from i17, i47 and o6), a
 *    four-legged lattice tapering 3.2 m to 1.6 m.
 *  - The facade: i8, i17, i47: one window a storey (3.43 m: 46 storeys in
 *    158 m), bays about 1.3 m. The windows read warm grey (many pale
 *    shutters), so most are a grey window variant.
 *  - Colour: the warm grey-brown concrete (i1, i47), pulled to the
 *    palette's lightness, #d2c7b8; the glass the palette's slate.
 *  - Photos (EVIDENCE):
 *    - i1 Wilfredor, "Circolo Italiano Building in São Paulo.jpg", CC0.
 *      https://commons.wikimedia.org/wiki/File:Circolo_Italiano_Building_in_S%C3%A3o_Paulo.jpg
 *    - i3 Dornicke (Lucas B. Salles), "Edifício Itália, SP.jpg", public
 *      domain. https://commons.wikimedia.org/wiki/File:Edif%C3%ADcio_It%C3%A1lia,_SP.jpg
 *    - i5 Paul R. Burley, "Edifício Itália São Paulo 2017-12114.jpg",
 *      CC BY-SA 4.0 (the east spine, from below).
 *      https://commons.wikimedia.org/wiki/File:Edif%C3%ADcio_It%C3%A1lia_S%C3%A3o_Paulo_2017-12114.jpg
 *    - i6 Slyronit, "Edificio Italia, Sao Paulo.jpg", CC BY-SA 4.0.
 *      https://commons.wikimedia.org/wiki/File:Edificio_Italia,_Sao_Paulo.jpg
 *    - i8 paulisson miura, "Edifício Itália (8576576952).jpg", CC BY 2.0
 *      (the top, close).
 *      https://commons.wikimedia.org/wiki/File:Edif%C3%ADcio_It%C3%A1lia_(8576576952).jpg
 *    - i9 Paul R. Burley, "Edifício Itália São Paulo 2017-12109.jpg",
 *      CC BY-SA 4.0 (the spine over the podium).
 *      https://commons.wikimedia.org/wiki/File:Edif%C3%ADcio_It%C3%A1lia_S%C3%A3o_Paulo_2017-12109.jpg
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
 * What still differs from the photos: the box's roof and the clad volume
 * share the palette's pale roof grey, where the photos show a dark roof
 * slab and weathered grey metal; the spine's panels are the palette's
 * glass, a little bluer than the greenish grey of i1; the dishes' count
 * and places, the pilotis' spacing, the roof-garden beds and the spine's
 * top height are estimated; the podium's windows start at the map's
 * ground on its uphill (south) side. Doubts: the absolute roof height
 * over the sloping, coarse terrain.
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
const BODY = 158 + LIFT, PODIUM_TOP = 14.2 + LIFT
/** The Terraço (o6, i8, i17, i47): the glazed restaurant box's roof, and the grey clad volume's top. */
const BOX_TOP = 163.5 + LIFT, CLAD_TOP = 162.5 + LIFT
/** The east spine stops about 21 m under the roof (i1, measured; perspective makes it ±3 m). */
const SPINE_TOP = BODY - 21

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

/** A closed box between z0 and z1 over a 4-corner ccw rect. */
function box(p: Part, r: XY[], z0: number, z1: number, top: Part = p) {
  wall(p, r, z0, z1)
  capPoly(top, r, z1, true)
}

// The lens's long axis runs at bearing 11°: u across it (east), v along it (north).
const AX: XY = [0.191, 0.982], AU: XY = [0.982, -0.191]
const ax = (u: number, v: number): XY => [0.5 + u * AU[0] + v * AX[0], 0.5 + u * AU[1] + v * AX[1]]
const vOf = (p: XY) => (p[0] - 0.5) * AX[0] + (p[1] - 0.5) * AX[1]
const rect = (u0: number, u1: number, v0: number, v1: number) => ccw([ax(u0, v0), ax(u1, v0), ax(u1, v1), ax(u0, v1)])

/** The part of a ring on one side of v = s (Sutherland–Hodgman), north when `north`. */
function clipV(ring: XY[], s: number, north: boolean): XY[] {
  const keep = (p: XY) => (north ? vOf(p) >= s : vOf(p) <= s)
  const out: XY[] = []
  for (let i = 0; i < ring.length; i++) {
    const a = ring[i], b = ring[(i + 1) % ring.length], ka = keep(a), kb = keep(b)
    if (ka) out.push(a)
    if (ka !== kb) {
      const t = (s - vOf(a)) / (vOf(b) - vOf(a))
      out.push([a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t])
    }
  }
  return out
}

// The east spine: the OSM tower ring's bump between these two corners is a
// full-height strip of square glazed panels standing proud of the fins (i9,
// i5, i1). The shaft's own wall runs straight across behind it.
const S0 = TOWER.findIndex((p) => p[0] === 10.74 && p[1] === 1.47)
if (S0 < 0) throw new Error('the spine corner (10.74, 1.47) is missing from TOWER')
const SHAFT: XY[] = [...TOWER.slice(0, S0 + 1), TOWER[TOWER.length - 1]]
const SPINE: XY[] = TOWER.slice(S0)
/** The Terraço splits at v = -8: the glazed box to the south, the clad volume to the north. */
const SPLIT = -8

type Sizes = { detail: boolean; bay: number; floors: number; dishN: number }
const LOW_LOD: Sizes = { detail: false, bay: 2.6, floors: 2, dishN: 8 }
const DETAIL: Sizes = { detail: true, bay: 1.3, floors: 1, dishN: 12 }
const FLOOR = 3.43 // 46 storeys in 158 m (OSM, pt.wikipedia)

/** A repeatable 0..1 hash, for which windows show pale shutters. */
const hash = (i: number, k: number) => {
  const x = Math.sin(i * 127.1 + k * 311.7) * 43758.5453
  return x - Math.floor(x)
}

function build(s: Sizes) {
  const skin = new Part(), win = new Part(), tw = new Part(), roof = new Part(), metal = roof, stone = new Part(), garden = new Part()

  // --- The shaft: smooth skin, resampled so each facet is one bay (1.3 m,
  // the real window; two to a facet in the low model).
  const ring = resample(ccw(SHAFT), s.bay)
  const n = ring.length
  const outN = ring.map((q, i) => {
    const a = ring[(i - 1 + n) % n], b = ring[(i + 1) % n], ex = b[0] - a[0], ey = b[1] - a[1], l = Math.hypot(ex, ey) || 1
    return [ey / l, -ex / l] as XY
  })
  const spine = ccw(simplify(SPINE, 0.35))
  const spineHalo = offset(spine, 0.3)
  const behindSpine = (a: XY, b: XY) => inside([(a[0] + b[0]) / 2, (a[1] + b[1]) / 2], spineHalo)

  // The pilotis storeys over the podium (i61): the skin stands back
  // 2.2 m on round columns about 5 m apart, and a solid band (i61, i3) closes
  // the grid's foot over them.
  const PIL0 = PODIUM_TOP, PIL1 = PODIUM_TOP + 2 * FLOOR, WIN0 = PIL1 + 2.4, WIN1 = BODY - 1.6
  const core = offset(ring, -2.2)
  smoothWall(skin, ring, 0, PIL0)
  capPoly(roof, ring, PIL0, true)
  smoothWall(skin, core, PIL0, PIL1)
  capPoly(skin, ring, PIL1, false) // the soffit under the lifted skin
  smoothWall(skin, ring, PIL1, BODY + 1.0) // up to the parapet's top
  const colEvery = s.detail ? 4 : 2
  for (let i = 0; i < n; i += colEvery) {
    if (behindSpine(ring[i], ring[(i + 1) % n])) continue
    const c: XY = [ring[i][0] - outN[i][0] * 0.9, ring[i][1] - outN[i][1] * 0.9]
    smoothWall(skin, circle(c, 0.6, s.detail ? 12 : 8), PIL0, PIL1)
  }

  // The grid: one window a storey in each 1.3 m bay between concrete fins
  // (detail, the fins proud, the windows mixing dark glass and the pale
  // shutters i8 and i47 show); two bays and two storeys a panel in the low
  // model, the concrete between the panels standing for the fins.
  const floors: number[] = []
  for (let z = WIN0; z + FLOOR <= WIN1 + 0.01; z += FLOOR) floors.push(z)
  for (let i = 0; i < n; i++) {
    const a = ring[i], b = ring[(i + 1) % n], hid = behindSpine(a, b)
    for (let k = 0; k + s.floors <= floors.length; k += s.floors) {
      if (hid && floors[k] + s.floors * FLOOR < SPINE_TOP + 0.5) continue
      const z0 = floors[k] + 0.75, z1 = floors[k] + s.floors * FLOOR - 0.2
      if (s.detail) panel(hash(i, k) < 0.15 ? win : tw, a, b, 0.15, z0, z1)
      else panel(tw, a, b, 0.28, z0, z1)
    }
  }
  if (s.detail) {
    const FD = 0.4, FW = 0.24
    for (let i = 0; i < n; i++) {
      const q = ring[i], o = outN[i], t: XY = [-o[1], o[0]], h = FW / 2
      const A: XY = [q[0] - t[0] * h, q[1] - t[1] * h], B: XY = [q[0] + t[0] * h, q[1] + t[1] * h]
      const C: XY = [B[0] + o[0] * FD, B[1] + o[1] * FD], D: XY = [A[0] + o[0] * FD, A[1] + o[1] * FD]
      const z0 = behindSpine(ring[(i - 1 + n) % n], q) || behindSpine(q, ring[(i + 1) % n]) ? SPINE_TOP : WIN0
      for (const [P, Q] of [[A, D], [D, C], [C, B]] as [XY, XY][]) skin.quad([P[0], P[1], z0], [Q[0], Q[1], z0], [Q[0], Q[1], WIN1], [P[0], P[1], WIN1])
      skin.quad([D[0], D[1], WIN1], [A[0], A[1], WIN1], [B[0], B[1], WIN1], [C[0], C[1], WIN1])
    }
  }

  // --- The east spine: a proud strip of square panels in grey frames.
  {
    box(skin, spine, PIL0, SPINE_TOP, roof)
    for (let i = 0; i < spine.length; i++) {
      const a = spine[i], b = spine[(i + 1) % spine.length], L = Math.hypot(b[0] - a[0], b[1] - a[1])
      if (L < 1.2 || inside([(a[0] + b[0]) / 2 + (b[1] - a[1]) * 0.2 / L, (a[1] + b[1]) / 2 - (b[0] - a[0]) * 0.2 / L], ring)) continue
      const cols = s.detail ? Math.max(1, Math.round(L / 1.5)) : 1
      for (let c = 0; c < cols; c++) {
        const p0: XY = [a[0] + ((b[0] - a[0]) * c) / cols, a[1] + ((b[1] - a[1]) * c) / cols]
        const p1: XY = [a[0] + ((b[0] - a[0]) * (c + 1)) / cols, a[1] + ((b[1] - a[1]) * (c + 1)) / cols]
        const m = s.detail ? 0.1 : 0.35
        if (s.detail) for (const z of floors) { if (z + FLOOR <= SPINE_TOP) panel(win, p0, p1, m, z + 0.12, z + FLOOR - 0.12) }
        else for (let k = 0; k + 3 <= floors.length && floors[k + 3 - 1] + FLOOR <= SPINE_TOP; k += 3) panel(win, p0, p1, m, floors[k] + 0.3, floors[k] + 3 * FLOOR - 0.3)
      }
    }
  }

  // --- The top: a solid parapet band flush with the skin, pierced by a row
  // of square openings (i8, i17, i47); the Terraço behind it, a glazed box
  // over the south end with a dark thin roof and an open terrace round it
  // behind a glass rail, and a grey metal-clad volume with a sloped upper
  // face over the north (i8, i47, i1).
  const parIn = offset(ring, -0.35)
  wall(skin, [...parIn].reverse(), BODY, BODY + 1.0)
  ledge(skin, ring, parIn, BODY + 1.0)
  capPoly(roof, parIn, BODY, true) // the terrace floor
  if (s.detail) for (let i = 0; i < n; i++) panel(tw, ring[i], ring[(i + 1) % n], 0.35, BODY - 0.35, BODY + 0.4, 0.03)
  if (s.detail) {
    // the glass rail round the open terrace: a rail on posts
    const rail = offset(ring, -0.6)
    const z0 = BODY + 1.0, z1 = BODY + 2.1
    for (let i = 0; i < rail.length; i++) {
      const a = rail[i], b = rail[(i + 1) % rail.length]
      if (vOf(a) > SPLIT - 1 || vOf(b) > SPLIT - 1) continue
      if (i % 2 === 0) member(metal, [a[0], a[1], BODY], [a[0], a[1], z1], 0.08)
      member(metal, [a[0], a[1], z1], [b[0], b[1], z1], 0.08)
    }
  }
  // the glazed restaurant box
  const boxR = clipV(offset(ring, -2.2), SPLIT, false)
  wall(skin, boxR, BODY, BODY + 0.6)
  for (let i = 0; i < boxR.length; i++) {
    const a = boxR[i], b = boxR[(i + 1) % boxR.length]
    if (Math.hypot(b[0] - a[0], b[1] - a[1]) > 0.5) panel(win, a, b, 0, BODY + 0.6, BOX_TOP - 0.9, 0.04)
  }
  if (s.detail) for (let i = 0; i < boxR.length; i += 3) {
    const q = boxR[i]
    member(metal, [q[0], q[1], BODY + 0.6], [q[0], q[1], BOX_TOP - 0.9], 0.18)
  }
  wall(skin, boxR, BOX_TOP - 0.9, BOX_TOP - 0.85) // a thin seam so the glass meets the fascia
  const slab = offset(boxR, 0.5)
  wall(metal, slab, BOX_TOP - 0.85, BOX_TOP)
  capPoly(metal, slab, BOX_TOP - 0.85, false)
  capPoly(metal, slab, BOX_TOP, true)
  // the clad volume: a vertical face, then a sloped one, under a flat top
  const clad = clipV(offset(ring, -1.0), SPLIT, true)
  const cladIn = offset(clad, -1.4)
  wall(metal, clad, BODY, CLAD_TOP - 1.6)
  metal.loft([clad.map(([x, y]) => [x, y, CLAD_TOP - 1.6] as V3), cladIn.map(([x, y]) => [x, y, CLAD_TOP] as V3)])
  capPoly(metal, cladIn, CLAD_TOP, true)
  if (s.detail) {
    // the clad volume's window strip under the slope (i47)
    for (let i = 0; i < clad.length; i++) {
      const a = clad[i], b = clad[(i + 1) % clad.length]
      if (Math.hypot(b[0] - a[0], b[1] - a[1]) > 1) panel(win, a, b, 0.25, BODY + 1.4, BODY + 2.4, 0.03)
    }
  }
  // the plant house and the air-conditioning plant on the box's roof
  // (placed about the box's own centre: the lens is not centred on the axis origin)
  const bc = boxR.reduce((m, q) => [m[0] + q[0] / boxR.length, m[1] + q[1] / boxR.length] as XY, [0, 0] as XY)
  const bu = (bc[0] - 0.5) * AU[0] + (bc[1] - 0.5) * AU[1], bv = vOf(bc)
  const house = rect(bu - 3, bu + 3, bv - 3.5, bv + 3.5)
  box(skin, house, BOX_TOP, BOX_TOP + 1.8, metal)
  const roofIn = offset(boxR, -1.2)
  const units = [[-5, -5], [5, -5], [-5.5, 1], [5.5, 1], [-4, 5.5], [4, 5.5]].slice(0, s.detail ? 6 : 4)
  for (const [du, dv] of units) {
    const r = rect(bu + du - 0.8, bu + du + 0.8, bv + dv - 0.7, bv + dv + 0.7)
    if (r.every((q) => inside(q, roofIn))) box(skin, r, BOX_TOP, BOX_TOP + 1.1, metal)
  }

  // --- The antenna: a square lattice tower, 4 legs tapering from 3.2 m
  // to 1.6 m, 12 m over the Terraço roof, banded by its platforms (braced
  // in the detail model), with dishes and panels hung round it (i17, i47, o6).
  {
    const c = ax(bu, bv), z0 = BOX_TOP + 1.8, z1 = BOX_TOP + 12, r0 = 1.6, r1 = 0.8
    const leg = (k: number, z: number): V3 => {
      const r = r0 + (r1 - r0) * ((z - z0) / (z1 - z0)), sx = k === 0 || k === 3 ? -1 : 1, sy = k < 2 ? -1 : 1
      return [c[0] + sx * r, c[1] + sy * r, z]
    }
    for (let k = 0; k < 4; k++) member(metal, leg(k, z0), leg(k, z1), s.detail ? 0.22 : 0.4)
    const levels = s.detail ? [0, 2.05, 4.1, 6.15, 8.2, 10.2] : [0, 5, 10.2]
    for (const h of levels) for (let k = 0; k < 4; k++) member(metal, leg(k, z0 + h), leg((k + 1) % 4, z0 + h), s.detail ? 0.16 : 0.32)
    if (s.detail) for (let q = 0; q < levels.length - 1; q++) for (let k = 0; k < 4; k++) {
      // the cross bracing
      member(metal, leg(k, z0 + levels[q]), leg((k + 1) % 4, z0 + levels[q + 1]), 0.1)
      member(metal, leg((k + 1) % 4, z0 + levels[q]), leg(k, z0 + levels[q + 1]), 0.1)
    }
    // dishes round the upper half, and panel antennas round the head
    const dirs: XY[] = [[1, 0], [0, 1], [-1, 0], [0, -1], [0.707, 0.707], [-0.707, -0.707]]
    dirs.slice(0, s.detail ? 6 : 4).forEach((d, k) => {
      const z = z0 + 4.2 + (k % 2) * 2.0, r = 1.4
      dish(metal, [c[0] + d[0] * r, c[1] + d[1] * r, z], d, 0.65, s.dishN)
    })
    if (s.detail) for (let k = 0; k < 4; k++) {
      const p = leg(k, z1 - 1.2), q = leg(k, z1 + 0.6), o: V3 = [(p[0] - c[0]) * 0.35, (p[1] - c[1]) * 0.35, 0]
      member(metal, [p[0] + o[0], p[1] + o[1], p[2]], [q[0] + o[0], q[1] + o[1], q[2]], 0.32)
    }
    member(metal, [c[0], c[1], z1], [c[0], c[1], z1 + 1.5], 0.18) // the whip on top
  }

  // --- The podium: the Circolo Italiano, in three levels (i61, i3): a
  // glazed ground floor, a pale band with its first-floor windows, then a
  // terrace with planters and a glazed top storey set back; over the curved
  // north front the parapet rises to a prow (i1, i61) carrying the sign.
  const pod = ccw(s.detail ? PODIUM : [...simplify(PODIUM.slice(0, 60), 0.3).slice(0, -1), ...simplify([...PODIUM.slice(59), PODIUM[0]], 0.3).slice(0, -1)])
  const towerEdge = offset(ring, 0.5)
  const TER = PODIUM_TOP - 4.6 // the terrace level
  wall(stone, pod, 0, TER)
  const isOuter = (a: XY, b: XY) => !inside([(a[0] + b[0]) / 2, (a[1] + b[1]) / 2], towerEdge) && !inside([(a[0] + b[0]) / 2, (a[1] + b[1]) / 2], offset(spine, 0.5))
  const set = offset(pod, -2.4)
  for (let i = 0; i < pod.length; i++) {
    const a = pod[i], b = pod[(i + 1) % pod.length], L = Math.hypot(b[0] - a[0], b[1] - a[1])
    if (!isOuter(a, b)) {
      wall(stone, [a, b], TER, PODIUM_TOP) // against the tower: the podium's full height
      continue
    }
    if (L < 0.4) continue // the curved fronts come in short facets; they are glazed too (i61)
    const g = Math.max(ground(a), ground(b))
    // the ground floor's shop fronts and the first floor's window band, with
    // (detail) their mullions about every 2.5 m
    const bands: [number, number][] = []
    if (TER - 6 - (g + 0.8) >= 2) bands.push([g + 0.8, Math.min(g + 5.2, TER - 6.0)])
    if (TER - 1.2 - Math.max(g + 6.2, TER - 5.0) >= 1.5) bands.push([Math.max(g + 6.2, TER - 5.0), TER - 1.2])
    const cols = s.detail ? Math.max(1, Math.round(L / 2.5)) : 1
    for (const [z0, z1] of bands) for (let c = 0; c < cols; c++) {
      const p0: XY = [a[0] + ((b[0] - a[0]) * c) / cols, a[1] + ((b[1] - a[1]) * c) / cols]
      const p1: XY = [a[0] + ((b[0] - a[0]) * (c + 1)) / cols, a[1] + ((b[1] - a[1]) * (c + 1)) / cols]
      panel(win, p0, p1, Math.min(s.detail ? 0.12 : 0.3, L / (cols * 8)), z0, z1)
    }
  }
  // the terrace: a parapet rising to the prow over the north front, with
  // planters inside it, and the set-back top storey
  const tip = pod.reduce((best, q) => (q[1] > best[1] ? q : best), pod[0])
  const parTop = (q: XY) => TER + 1.1 + 5.0 * Math.min(1, Math.max(0, 1.5 - Math.hypot(q[0] - tip[0], q[1] - tip[1]) / 7))
  const podIn = offset(pod, -0.4)
  for (let i = 0; i < pod.length; i++) {
    const j = (i + 1) % pod.length, a = pod[i], b = pod[j], c = podIn[j], d = podIn[i]
    const ha = parTop(a), hb = parTop(b)
    stone.quad([a[0], a[1], TER], [b[0], b[1], TER], [b[0], b[1], hb], [a[0], a[1], ha])
    stone.quad([c[0], c[1], TER], [d[0], d[1], TER], [d[0], d[1], ha], [c[0], c[1], hb])
    roof.quad([d[0], d[1], ha], [a[0], a[1], ha], [b[0], b[1], hb], [c[0], c[1], hb])
  }
  // the planting strip on the terrace floor, inside the parapet
  ledge(garden, podIn, offset(pod, -1.6), TER + 0.55)
  ledge(roof, offset(pod, -1.6), set, TER + 0.05)
  wall(stone, set, TER, PODIUM_TOP - 0.6)
  for (let i = 0; i < set.length; i++) {
    const a = set[i], b = set[(i + 1) % set.length], L = Math.hypot(b[0] - a[0], b[1] - a[1])
    if (L < 1.5 || !isOuter(pod[i], pod[(i + 1) % pod.length])) continue
    const cols = s.detail ? Math.max(1, Math.round(L / 2.5)) : 1
    for (let c = 0; c < cols; c++) {
      const p0: XY = [a[0] + ((b[0] - a[0]) * c) / cols, a[1] + ((b[1] - a[1]) * c) / cols]
      const p1: XY = [a[0] + ((b[0] - a[0]) * (c + 1)) / cols, a[1] + ((b[1] - a[1]) * (c + 1)) / cols]
      panel(win, p0, p1, s.detail ? 0.12 : 0.2, TER + 0.6, PODIUM_TOP - 1.1)
    }
  }
  const cap = offset(set, 0.4)
  wall(stone, cap, PODIUM_TOP - 0.6, PODIUM_TOP)
  capPoly(stone, cap, PODIUM_TOP - 0.6, false)
  capPoly(roof, cap, PODIUM_TOP, true)
  // the roof garden: planted beds on the podium roof round the tower's foot
  ledge(garden, offset(cap, -1.0), offset(cap, -3.2), PODIUM_TOP + 0.5)
  // the sign "CIRCOLO ITALIANO" on the prow, a dark plain board (no lettering)
  {
    const t: XY = [1, -0.2], l = Math.hypot(...t), u: XY = [t[0] / l, t[1] / l], nn: XY = [u[1], -u[0]]
    const c: XY = [tip[0], tip[1] + 0.05]
    const P = (s: number, d: number, z: number): V3 => [c[0] + u[0] * s - nn[0] * d, c[1] + u[1] * s - nn[1] * d, z]
    const zs = TER + 2.4, ze = TER + 3.8
    tw.quad(P(-4.5, -0.3, zs), P(4.5, -0.3, zs), P(4.5, -0.3, ze), P(-4.5, -0.3, ze))
    tw.quad(P(4.5, 0.1, zs), P(-4.5, 0.1, zs), P(-4.5, 0.1, ze), P(4.5, 0.1, ze))
    tw.quad(P(-4.5, 0.1, ze), P(-4.5, -0.3, ze), P(4.5, -0.3, ze), P(4.5, 0.1, ze))
  }
  // (detail) the five flags on poles on the podium roof before the pilotis (i3, i61)
  if (s.detail) {
    const north = ring.reduce((best, q) => (q[1] > best[1] ? q : best), ring[0])
    for (let k = -2; k <= 2; k++) {
      const p: XY = [north[0] + k * 2.6, north[1] + 2.6 - Math.abs(k) * 0.9]
      member(metal, [p[0], p[1], PODIUM_TOP], [p[0], p[1], PODIUM_TOP + 8], 0.12)
      stone.quad([p[0], p[1], PODIUM_TOP + 6.6], [p[0] + 1.5, p[1] + 0.3, PODIUM_TOP + 6.6], [p[0] + 1.5, p[1] + 0.3, PODIUM_TOP + 7.9], [p[0], p[1], PODIUM_TOP + 7.9])
      stone.quad([p[0] + 1.5, p[1] + 0.3, PODIUM_TOP + 6.6], [p[0], p[1], PODIUM_TOP + 6.6], [p[0], p[1], PODIUM_TOP + 7.9], [p[0] + 1.5, p[1] + 0.3, PODIUM_TOP + 7.9])
    }
  }

  return [
    { part: skin, material: finish('italia-concrete', 0xd2c7b8) },
    { part: win, material: PALETTE.window },
    { part: tw, material: windowVariant(2, 0x76797b) },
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
