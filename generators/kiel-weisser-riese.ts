/**
 * Weisser Riese, Kurt-Schumacher-Platz 1, Kiel-Mettenhof (Hans Konwiarz, 1968-71). Low and detail GLB.
 *
 *   bun generators/kiel-weisser-riese.ts
 *
 * Sources: LoD2, DGM1 and DOP20 (GeoBasis-DE/LVermGeo SH, CC BY 4.0); OSM way/26149984 (ODbL);
 * de.wikipedia "Weisser Riese (Kiel)" (25 levels, 22 of them flats); Wikimedia Commons:
 *   "Weisser Riese Mettenhof.jpg", Christian Alexander Tietgen, CC BY-SA 3.0 (2012, from the south-west, colours)
 *   Friedrich Magnussen, Stadtarchiv Kiel, CC BY-SA 3.0 de: "Hochhaus Weisser Riese ... (Kiel 57.433).jpg" (1974, west and
 *   south sides), "... (Kiel 65.379).jpg" (1974, south and east sides), "... (Kiel 66.725).jpg" (1975, east side)
 *
 * Height: LoD2 has the lower roof 64.6 m and the main block 70.0 m over the ground. A camera solved on the 2012 and 1974
 * photos together puts the lift house at 74.7 m. The published 85 m (Wikipedia) can only hold with an
 * antenna mast, and the 100 m in OSM fits nothing; neither is used.
 * Measured on the four solved photos (about +-0.4 m): 22 floors of 2.75 m and, floor by floor, which bay
 * is a balcony, a window or a blank panel on the west, south and east sides. Plan steps from LoD2 and DOP20.
 * Estimated: how far each block of balconies stands out, the ground floor, roof equipment.
 * Inferred: the north side, in no photo; its steps in plan come from LoD2 and DOP20, its bays copy the south side.
 *
 * Features: the tower's shifted blocks of balconies, five storeys of overhang at the two north corners, corner
 * balconies, blank panelled piers, open concrete frame at the north-west corner, the lower south part, the
 * windowless top block and the lift house with its tall dark louvre.
 * Detail adds hollow balconies, window frames, panel joints, dishes and rods on the roof.
 * Left out: awnings and glazing single tenants added, joints between single panels, adverts, the plaza and its shops.
 * Night: lit windows only.
 *
 * Frame: y along the building, bearing 22.6, anchor 10.05279 E 54.32242 N.
 */
import { Part, type V3 } from './mesh'
import { PALETTE, finish } from './palette'
import { finishModel, triangulate } from './kiel-nikolaikirche'
import { rod } from './kiel-schloss'

const B = 3.0 // the model's y = 0 in LoD2 heights
const Z0 = 6.9, H = 2.75, RIM = 1.4, TOP = Z0 + 22 * H + RIM, MAIN = 73.3, LIFT = 77.7
const MX0 = -10, MX1 = 7.7, MY0 = -6.4, MY1 = 14 // the windowless block
const zf = (k: number) => (k < 0 ? B : k > 22 ? TOP : Z0 + k * H) // floor of storey k; -1 ground floor, 22 parapet

/** P blank panel, W window, B balcony, G shop glass, N nothing; d = how far out the front stands. */
type Kind = 'P' | 'W' | 'B' | 'G' | 'N'
type Cell = { t: Kind; d: number; s: number }
/** A bay from a to b; runs from the top: [lowest storey, kind, front]. The first one starts at the parapet. */
type Bay = [a: number, b: number, runs: [number, Kind, number][], ground?: number]
type Side = 'E' | 'W' | 'S' | 'N'

const DEEP = 1.3, ROWS = 24 // storeys -1 .. 22 are rows 0 .. 23
const cells = (bay: Bay): Cell[] => {
  const out: Cell[] = []
  let k = 22
  for (const [low, t, d] of bay[2]) for (; k >= low; k--) { const q: Kind = k === 22 && t !== 'N' ? 'P' : t; out[k + 1] = { t: q, d, s: q === 'B' ? d - DEEP : q === 'W' ? d - 0.2 : d } }
  const g = out[1], open = g.t === 'B', d = bay[3] ?? (open ? g.d - 0.5 : g.d)
  out[0] = g.t === 'N' ? g : { t: open ? 'G' : 'P', d, s: open ? d - 0.2 : d }
  return out
}

const EAST: Bay[] = [
  [-14.3, -9.6, [[21, 'P', 3], [0, 'P', 8.1]]],
  [-9.6, -7.5, [[21, 'P', 3], [19, 'P', 8.1], [16, 'B', 9.4], [0, 'P', 8.1]]],
  [-7.5, -6.4, [[21, 'P', 3], [19, 'W', 7.9], [16, 'B', 9.4], [0, 'W', 7.9]]],
  [-6.4, -5.6, [[19, 'P', 7.9], [16, 'B', 9.4], [9, 'B', 9], [0, 'P', 8.9]]],
  [-5.6, -1.3, [[19, 'W', 7.9], [16, 'B', 9.4], [0, 'B', 9]]],
  [-1.3, -0.3, [[18, 'P', 8.4], [16, 'P', 8.0], [14, 'P', 9.4], [9, 'P', 8.9], [7, 'P', 9.4], [0, 'P', 8.9]]],
  [-0.3, 1.1, [[16, 'W', 7.9], [14, 'B', 9.4], [9, 'P', 8.9], [7, 'B', 9.4], [0, 'P', 8.9]]],
  [1.1, 4.1, [[16, 'W', 7.9], [14, 'B', 9.4], [9, 'B', 8.9], [7, 'B', 9.4], [0, 'B', 8.9]]],
  [4.1, 4.6, [[17, 'P', 10.2], [16, 'P', 8.0], [0, 'P', 9.4]]],
  [4.6, 9.1, [[17, 'B', 10.2], [16, 'W', 8.0], [0, 'B', 9.4]]],
  [9.1, 9.6, [[17, 'P', 10.2], [16, 'P', 8.0], [0, 'P', 9.4]]],
  [9.6, 11.1, [[17, 'B', 10.2], [16, 'W', 8.0], [7, 'P', 8.7], [6, 'B', 8.7], [0, 'P', 8.7]]],
  [11.1, 13.9, [[17, 'B', 10.2], [16, 'W', 8.0], [0, 'B', 8.7]]],
  [13.9, 14.4, [[17, 'P', 10.2], [16, 'P', 8.0], [0, 'P', 8.7]]],
  [14.4, 16.3, [[16, 'P', 7.5], [9, 'W', 7.5], [0, 'B', 7.5]]],
  [16.3, 17, [[16, 'P', 3.5], [0, 'P', 7.5]]],
]
const lowW = (wide: number, narrow: Kind): [number, Kind, number][] => [[14, 'B', wide], [9, narrow, 10.4], [7, 'B', wide], [2, narrow, 10.4], [0, 'B', wide]]
const WEST: Bay[] = [
  [-10.2, -8.6, [[20, 'P', 7.2], [0, 'P', 10]]],
  [-8.6, -6.4, [[20, 'P', 7.2], [7, 'P', 10], [4, 'B', 11.3], [0, 'P', 10]]],
  [-6.4, -5.7, [[7, 'P', 10], [4, 'B', 11.3], [0, 'P', 10]]],
  [-5.7, -2.8, [[14, 'B', 10], [11, 'B', 11.3], [7, 'B', 10], [4, 'B', 11.3], [0, 'B', 10.7]]],
  [-2.8, -0.5, [[14, 'P', 10], [11, 'B', 11.3], [7, 'P', 10], [4, 'B', 11.3], [0, 'B', 10.7]]],
  [-0.5, 0.2, [[16, 'P', 10.6], [14, 'P', 11.1], [9, 'P', 10.5], [7, 'P', 11.1], [2, 'P', 10.5], [0, 'P', 11.1]]],
  [0.2, 1.6, [[16, 'W', 10.2], ...lowW(11, 'P')]],
  [1.6, 2.9, [[16, 'W', 10.2], ...lowW(11, 'B')]],
  [2.9, 4.0, [[17, 'P', 12.2], [16, 'W', 10.2], ...lowW(11, 'B')]],
  [4.0, 4.7, [[17, 'B', 12.2], [16, 'W', 10.2], ...lowW(11, 'B')]],
  [4.7, 5.3, [[17, 'B', 12.2], [16, 'P', 10.2], [0, 'P', 11]]],
  [5.3, 8.6, [[17, 'B', 12.2], [16, 'W', 10.2], [0, 'B', 11]]],
  [8.6, 9.0, [[17, 'P', 12.2], [16, 'W', 10.2], [0, 'B', 11]]],
  [9.0, 10.2, [[17, 'B', 12.2], [16, 'W', 10.2], [0, 'B', 11]]],
  [10.2, 10.8, [[17, 'B', 12.2], [15, 'P', 10.2], [0, 'P', 11]]],
  [10.8, 14.4, [[17, 'B', 12.2], [15, 'W', 10.2], [0, 'B', 10.4]]],
  [14.4, 16.1, [[17, 'B', 12.2], [13, 'P', 8], [0, 'W', 10]]],
  [16.1, 16.6, [[17, 'P', 12.2], [13, 'P', 8], [0, 'P', 10]]],
]
const SOUTH: Bay[] = [
  [-10, -9.7, [[20, 'P', 6.4], [0, 'P', 10.2]]],
  [-9.7, -8, [[20, 'P', 6.4], [0, 'W', 10.2]]],
  [-8, -7.2, [[20, 'P', 6.4], [0, 'P', 10.2]]],
  [-7.2, -6.7, [[0, 'P', 14]]],
  [-6.7, -2.9, [[18, 'W', 14], [16, 'B', 14], [12, 'W', 14], [6, 'B', 14], [4, 'B', 15], [0, 'B', 14]]],
  [-2.9, -2.1, [[16, 'P', 15.6], [6, 'P', 16.5], [0, 'P', 15.6]]],
  [-2.1, 2.5, [[16, 'B', 15.6], [6, 'B', 16.5], [0, 'B', 15.6]]],
  [2.5, 3, [[16, 'P', 15.6], [6, 'P', 16.5], [0, 'P', 15.6]]],
  [3, 7.6, [[21, 'P', 6.4], [16, 'B', 15.6], [15, 'W', 15.6], [11, 'B', 15.6], [9, 'B', 16.5], [6, 'W', 15.6], [4, 'B', 16.5], [0, 'B', 15.6]]],
  [7.6, 7.9, [[21, 'P', 6.4], [0, 'P', 15.6]]],
  [7.9, 8.1, [[21, 'N', 0], [0, 'P', 15.6]]],
]
const NORTH: Bay[] = [
  [-12.2, -11.7, [[17, 'P', 16.6], [0, 'N', 0]]],
  [-11.7, -10, [[17, 'P', 16.6], [0, 'N', 0]]],
  [-10, -9.6, [[17, 'P', 16.6], [13, 'N', 0], [0, 'P', 16.6]]],
  [-9.6, -8, [[17, 'W', 16.6], [13, 'N', 0], [0, 'W', 16.6]]],
  [-8, -7.2, [[0, 'P', 16.6]]],
  [-7.2, -5.2, [[0, 'P', 15]]],
  [-5.2, -4.7, [[0, 'P', 16.9]]],
  [-4.7, -0.1, [[17, 'B', 16.9], [13, 'W', 16.9], [0, 'B', 16.9]]],
  [-0.1, 0.4, [[0, 'P', 18]]],
  [0.4, 3, [[18, 'W', 18], [12, 'B', 18], [9, 'W', 18], [0, 'B', 18]]],
  [3, 3.5, [[0, 'P', 18]]],
  [3.5, 3.9, [[16, 'P', 16.3], [0, 'P', 17]]],
  [3.9, 5.9, [[16, 'W', 16.3], [0, 'B', 17]]],
  [5.9, 7.5, [[16, 'P', 16.3], [0, 'P', 17]]],
]

function build(detail: boolean) {
  const wall = new Part(), band = new Part(), glass = new Part(), dark = new Part(), roof = new Part(), white = new Part()

  const side = (S: Side, bays: Bay[], back: number | null, capless: (i: number) => boolean, skip: (i: number, row: number) => boolean, end?: number) => {
    const at = (t: number, d: number, z: number): V3 => (S === 'E' ? [d, t, z] : S === 'W' ? [-d, t, z] : S === 'S' ? [t, -d, z] : [t, d, z])
    const flip = S === 'W' || S === 'N'
    const quad = (p: Part, a: V3, b: V3, c: V3, e: V3, f = false) => (flip !== f ? p.quad(b, a, e, c) : p.quad(a, b, c, e))
    const front = (p: Part, t0: number, t1: number, z0: number, z1: number, d: number) => quad(p, at(t0, d, z0), at(t1, d, z0), at(t1, d, z1), at(t0, d, z1))
    const level = (p: Part, t0: number, t1: number, d0: number, d1: number, z: number, up: boolean) => { if (d1 - d0 > 0.005) quad(p, at(t0, d0, z), at(t0, d1, z), at(t1, d1, z), at(t1, d0, z), !up) }
    /** A face across the bays at t, from depth d0 to d1, looking towards +t or -t. */
    const cheek = (p: Part, t: number, d0: number, d1: number, z0: number, z1: number, plus: boolean) => { if (d1 - d0 > 0.005) quad(p, at(t, d0, z0), at(t, d1, z0), at(t, d1, z1), at(t, d0, z1), plus) }
    const C = bays.map(cells), n = bays.length

    // blank panels, storeys joined where nothing changes
    for (let i = 0; i < n; i++) for (let r = 0; r < ROWS; ) {
      const c = C[i][r]; let e = r + 1
      while (e < ROWS && C[i][e].t === c.t && C[i][e].d === c.d) e++
      if (c.t === 'P') {
        front(wall, bays[i][0], bays[i][1], zf(r - 1), zf(e - 1), c.d)
      }
      r = e
    }
    // windows, balconies and shop glass, bays joined
    for (let r = 0; r < ROWS; r++) for (let i = 0; i < n; ) {
      const c = C[i][r]; let j = i + 1
      if (c.t === 'P' || c.t === 'N') { i = j; continue }
      while (j < n && C[j][r].t === c.t && C[j][r].d === c.d) j++
      const t0 = bays[i][0], t1 = bays[j - 1][1], z0 = zf(r - 1), z1 = zf(r), L = t1 - t0
      if (c.t === 'G') { front(wall, t0, t1, z0, z0 + 0.35, c.s); front(glass, t0, t1, z0 + 0.35, z1 - 0.75, c.s); front(wall, t0, t1, z1 - 0.75, z1, c.s)
        if (detail) { const m = Math.max(1, Math.round(L / 1.5)); for (let q = 0; q <= m; q++) { const t = Math.min(t1 - 0.05, Math.max(t0 + 0.05, t0 + (L * q) / m)); front(white, t - 0.05, t + 0.05, z0 + 0.35, z1 - 0.75, c.s + 0.08); cheek(white, t - 0.05, c.s, c.s + 0.08, z0 + 0.35, z1 - 0.75, false); cheek(white, t + 0.05, c.s, c.s + 0.08, z0 + 0.35, z1 - 0.75, true) }
          for (const z of [z0 + 0.3, z1 - 0.8]) { front(white, t0, t1, z, z + 0.1, c.s + 0.082); level(white, t0, t1, c.s, c.s + 0.082, z, false); level(white, t0, t1, c.s, c.s + 0.082, z + 0.1, true) } } }
      else if (c.t === 'W') {
        const a = z0 + 0.95, b = z1 - 0.12
        front(wall, t0, t1, z0, a, c.s); front(wall, t0, t1, b, z1, c.s)
        if (!detail) front(glass, t0, t1, a, b, c.s)
        else frames(t0, t1, a, b, c.s, bare(i - 1, r, c.s), bare(j, r, c.s))
      } else {
        const a = z0 + 1.15, lead = (q: number) => (q < 0 || q >= n || C[q][r].t === 'N' ? 0 : C[q][r].t === 'B' ? C[q][r].d : C[q][r].s)
        front(band, t0, t1, z0, a, c.d)
        const l = Math.max(lead(i - 1), c.s), rr = Math.max(lead(j), c.s)
        cheek(band, t0, l, c.d, z0, a, false); cheek(band, t1, rr, c.d, z0, a, true)
        for (let q = i; q < j; q++) level(band, bays[q][0], bays[q][1], Math.max(c.s, r ? C[q][r - 1].s : 0), c.d, z0, false)
        if (!detail) { level(band, t0, t1, c.s, c.d, a, true); front(glass, t0, t1, a, z1, c.s) }
        else {
          const e = c.d - 0.14
          level(band, t0, t1, e, c.d, a, true); quad(band, at(t0, e, z0 + 0.12), at(t1, e, z0 + 0.12), at(t1, e, a), at(t0, e, a), true); level(band, t0, t1, c.s, e, z0 + 0.12, true)
          for (const [t, d, sg] of [[t0, l, 1], [t1, rr, -1]]) if (d < e - 0.02) { const q = t + sg * 0.14; cheek(band, q, d, e, z0 + 0.12, a, sg > 0); level(band, Math.min(t, q), Math.max(t, q), d, e, a, true) }
          front(wall, t0, t1, z0, z0 + 0.12, c.s); front(wall, t0, t1, z1 - 0.12, z1, c.s); frames(t0, t1, z0 + 0.12, z1 - 0.12, c.s, bare(i - 1, r, c.s), bare(j, r, c.s))
        }
      }
      i = j
    }
    /** Does the neighbouring bay stand back, so that the side of the last post shows? */
    function bare(q: number, r: number, s: number) { return q >= 0 && q < n && C[q][r].t !== 'N' && C[q][r].s < s + 0.069 }
    /** Glazing with white posts, a rail and margins, standing 7 cm before the glass; a bare end post is set in 11 cm. */
    function frames(t0: number, t1: number, a: number, b: number, s: number, L: boolean, R: boolean) {
      front(glass, t0, t1, a, b, s)
      const m = Math.max(2, Math.round((t1 - t0) / 1.25)), w = 0.05, e = s + 0.07
      for (let q = 0; q <= m; q++) { const t = Math.min(t1 - w - (R ? 0.11 : 0), Math.max(t0 + w + (L ? 0.11 : 0), t0 + ((t1 - t0) * q) / m)); front(white, t - w, t + w, a, b, e); if (q || L) cheek(white, t - w, s, e, a, b, false); if (q < m || R) cheek(white, t + w, s, e, a, b, true) }
      const u0 = t0 + (L ? 0.11 : 0), u1 = t1 - (R ? 0.11 : 0)
      const o = e + 0.002 // the rails stand a hair before the posts, each a closed bar across the joint of glass and wall
      for (const [z, y] of [[b - 0.05, b + 0.04], [a - 0.04, a + 0.06]]) { front(white, u0, u1, z, y, o); level(white, u0, u1, s, o, z, false); level(white, u0, u1, s, o, y, true); if (L) cheek(white, u0, s, o, z, y, false); if (R) cheek(white, u1, s, o, z, y, true) }
    }
    // steps between neighbouring bays
    for (let i = 0; i + 1 < n; i++) for (let r = 0; r < ROWS; ) {
      const a = C[i][r], b = C[i + 1][r]; let e = r + 1
      while (e < ROWS && C[i][e].s === a.s && C[i + 1][e].s === b.s && C[i][e].t !== 'N' === (a.t !== 'N') && C[i + 1][e].t !== 'N' === (b.t !== 'N') && skip(i, e) === skip(i, r)) e++
      if (a.t !== 'N' && b.t !== 'N' && a.s !== b.s && !skip(i, r)) cheek(wall, bays[i][1], Math.min(a.s, b.s), Math.max(a.s, b.s), zf(r - 1), zf(e - 1), a.s > b.s)
      r = e
    }
    if (end !== undefined) for (let r = 0; r < ROWS; ) { const c = C[n - 1][r]; let e = r + 1; while (e < ROWS && C[n - 1][e].s === c.s && C[n - 1][e].t === c.t) e++; if (c.t !== 'N' && c.s > end) cheek(wall, bays[n - 1][1], end, c.s, zf(r - 1), zf(e - 1), true); r = e }
    // undersides and tops where storeys step in or out
    for (let i = 0; i < n; i++) {
      for (let r = 0; r + 1 < ROWS; r++) {
        const a = C[i][r], b = C[i][r + 1], z = zf(r)
        if (a.t === 'N' || b.t === 'N') continue
        if (b.s > a.s) level(wall, bays[i][0], bays[i][1], a.s, b.s, z, false)
        const u = b.t === 'B' ? b.d : b.s
        if (a.s > u && !capless(i)) level(roof, bays[i][0], bays[i][1], u, a.s, z, true)
      }
      if (back !== null && !(S === 'N' && i < 2) && C[i][ROWS - 1].s > back) level(roof, bays[i][0], bays[i][1], back, C[i][ROWS - 1].s, TOP, true)
    }
  }
  // the S and W sides meet the lower roofs, which are drawn below
  side('E', EAST, 7.5, () => false, (i, r) => i === 2 && r > 21)
  side('W', WEST, -MX0, () => false, (i, r) => i === 1 && r > 20)
  side('S', SOUTH, null, (i) => i < 3 || i > 7, () => false, 14.3)
  side('N', NORTH, MY1, () => false, (i) => i === 1)

  // ---- roofs
  const rect = (x0: number, x1: number, y0: number, y1: number, z: number): V3[] => [[x0, y0, z], [x1, y0, z], [x1, y1, z], [x0, y1, z]]
  /** A flat roof inside a parapet along the edges of a right-angled plan. */
  const tray = (plan: [number, number][], top: number, deck: number, open: number[] = []) => {
    const n = plan.length, th = 0.3, ed = plan.map((p, i) => { const q = plan[(i + 1) % n], l = Math.hypot(q[0] - p[0], q[1] - p[1]); return [(q[1] - p[1]) / l, -(q[0] - p[0]) / l] })
    const ins = plan.map((p, i): [number, number] => { const a = ed[(i + n - 1) % n], b = ed[i], ka = open.includes((i + n - 1) % n) ? 0 : th, kb = open.includes(i) ? 0 : th; return [p[0] - a[0] * ka - b[0] * kb, p[1] - a[1] * ka - b[1] * kb] })
    for (let i = 0; i < n; i++) { if (open.includes(i)) continue; const j = (i + 1) % n, a = plan[i], b = plan[j], c = ins[j], d = ins[i]
      wall.quad([...a, top], [...b, top], [...c, top], [...d, top]); wall.quad([...c, deck], [...d, deck], [...d, top], [...c, top]) }
    for (const t of triangulate(ins)) roof.tri(...(t.map((p) => [p[0], p[1], deck]) as [V3, V3, V3]))
  }
  tray([[-7.2, MY0], [-7.2, -14], [-2.9, -14], [-2.9, -15.6], [3, -15.6], [3, MY0]], TOP, TOP - 0.7, [5])
  wall.quad([-7.2, MY0, TOP - 0.7], [3, MY0, TOP - 0.7], [3, MY0, TOP], [-7.2, MY0, TOP])
  { // the south-east part and the south-west pier end lower
    const z = zf(21), t = z + 1.35
    for (const [a, b] of [[[3, -15.6], [8.1, -15.6]], [[8.1, -15.6], [8.1, -7.5]], [[8.1, -7.5], [7.7, -7.5]], [[7.7, -7.5], [7.7, MY0]]] as [number, number][][]) wall.quad([a[0], a[1], z], [b[0], b[1], z], [b[0], b[1], t], [a[0], a[1], t])
    tray([[3, -15.6], [8.1, -15.6], [8.1, -7.5], [7.7, -7.5], [7.7, MY0], [3, MY0]], t, t - 0.7, [4, 5])
    const y = zf(20), u = y + 1.1
    wall.quad([-10, MY0, y], [-10, -10.2, y], [-10, -10.2, u], [-10, MY0, u]); wall.quad([-10, -10.2, y], [-7.2, -10.2, y], [-7.2, -10.2, u], [-10, -10.2, u])
    tray([[-10, MY0], [-10, -10.2], [-7.2, -10.2], [-7.2, MY0]], u, u - 0.6, [2, 3])
  }
  // the windowless block over the flats, its roof in a parapet
  { const c = rect(MX0, MX1, MY0, MY1, TOP), d = rect(MX0, MX1, MY0, MY1, MAIN); wall.loft([c, d]); tray([[MX0, MY0], [MX1, MY0], [MX1, MY1], [MX0, MY1]], MAIN, MAIN - 0.6)
    if (detail) for (const z of [TOP + 0.4, TOP + 2.9]) { const o = 0.06, a = rect(MX0 - o, MX1 + o, MY0 - o, MY1 + o, z), b = rect(MX0 - o, MX1 + o, MY0 - o, MY1 + o, z + 0.07), e = rect(MX0, MX1, MY0, MY1, z), f = rect(MX0, MX1, MY0, MY1, z + 0.07); band.loft([e, a, b, f]) } }
  // the lift house, standing on the lower roof at its south end, with a tall louvre
  { const x0 = -3.7, x1 = 2.3, y0 = -8.2, y1 = 8.4, z = TOP - 0.7
    wall.quad([x0, y0, z], [x0 + 0.5, y0, z], [x0 + 0.5, y0, LIFT], [x0, y0, LIFT]); wall.quad([x1 - 0.5, y0, z], [x1, y0, z], [x1, y0, LIFT], [x1 - 0.5, y0, LIFT]); wall.quad([x0 + 0.5, y0, LIFT - 0.9], [x1 - 0.5, y0, LIFT - 0.9], [x1 - 0.5, y0, LIFT], [x0 + 0.5, y0, LIFT])
    const d = y0 + 0.5, a = x0 + 0.5, b = x1 - 0.5, t = LIFT - 0.9
    dark.quad([a, d, z], [b, d, z], [b, d, t], [a, d, t]); wall.quad([a, y0, z], [a, d, z], [a, d, t], [a, y0, t]); wall.quad([b, d, z], [b, y0, z], [b, y0, t], [b, d, t]); wall.quad([a, d, t], [b, d, t], [b, y0, t], [a, y0, t])
    wall.quad([x1, y0, z], [x1, y1, z], [x1, y1, LIFT], [x1, y0, LIFT]); wall.quad([x1, y1, z], [x0, y1, z], [x0, y1, LIFT], [x1, y1, LIFT]); wall.quad([x0, y1, z], [x0, y0, z], [x0, y0, LIFT], [x0, y1, LIFT])
    roof.cap(rect(x0, x1, y0, y1, LIFT), true)
    if (detail) for (let i = 1; i < 12; i++) { const q = z + ((t - z) * i) / 12; band.quad([a, d + 0.02, q], [a, d - 0.12, q - 0.12], [b, d - 0.12, q - 0.12], [b, d + 0.02, q]); band.quad([a, d + 0.02, q], [b, d + 0.02, q], [b, d - 0.12, q - 0.12], [a, d - 0.12, q - 0.12]) } }

  // ---- balconies hung on the blank flanks of the south part
  const hung = (x0: number, x1: number, y0: number, y1: number, k: number, out: 1 | -1, cap: boolean) => {
    const z = zf(k), a = z + 1.1, r = (q: number) => rect(x0, x1, y0, y1, q), wx = out > 0 ? x0 : x1, e = 0.14
    const F = (p: Part, v: V3[], up: boolean) => p.cap(v, up)
    F(band, r(z), false); const c = r(z), d = r(a), sides = out > 0 ? [0, 1, 2] : [0, 2, 3]
    for (const i of sides) { const j = (i + 1) % 4; band.quad(c[i], c[j], d[j], d[i]) }
    if (!detail) F(band, d, true)
    else { const ix0 = out > 0 ? x0 : x0 + e, ix1 = out > 0 ? x1 - e : x1, iv = rect(ix0, ix1, y0 + e, y1 - e, a), fv = rect(ix0, ix1, y0 + e, y1 - e, z + 0.12); F(band, fv, true)
      for (const i of sides) { const j = (i + 1) % 4; band.quad(d[i], d[j], iv[j], iv[i]); band.quad(fv[j], fv[i], iv[i], iv[j]) } }
    const g = wx + out * 0.07, u: V3[] = [[g, y0 + 0.4, z + 0.12], [g, y1 - 0.5, z + 0.12], [g, y1 - 0.5, z + 2.45], [g, y0 + 0.4, z + 2.45]]
    if (out > 0) glass.quad(u[0], u[1], u[2], u[3]); else glass.quad(u[1], u[0], u[3], u[2])
    if (cap) { const t = z + H, s = rect(x0, x1, y0, y1, t), v = rect(x0, x1, y0, y1, t + 0.3); F(band, s, false); F(band, v, true); for (const i of sides) { const j = (i + 1) % 4; band.quad(s[i], s[j], v[j], v[i]) } }
  }
  for (let k = 12; k <= 15; k++) hung(-9, -7.2, -13.9, -10.5, k, -1, k === 15)
  for (let k = 0; k <= 9; k++) hung(8.1, 9.4, -15.5, -12.4, k, 1, k === 9)
  // the open frame at the north-west corner
  { const q = (z0: number, z1: number, x0: number, x1: number, y0: number, y1: number) => { wall.loft([rect(x0, x1, y0, y1, z0), rect(x0, x1, y0, y1, z1)]) }
    q(zf(13), zf(17), -9.95, -9.5, 16.1, 16.55)
    for (const k of [14, 15, 16]) { const z = zf(k); for (const b of [[-9.9, -9.55, 14.4, 16.1], [-9.5, -8, 16.15, 16.5]]) { q(z - 0.3, z, b[0], b[1], b[2], b[3]); wall.cap(rect(b[0], b[1], b[2], b[3], z), true); wall.cap(rect(b[0], b[1], b[2], b[3], z - 0.3), false) } } }

  if (detail) { // aerials as on the photo of 2012, placed by eye
    for (const [x, y, z, l] of [[-9.8, 11.5, MAIN, 3], [-9.8, 4, MAIN, 3], [-3.5, -7.9, LIFT, 3.2], [2, -7.8, LIFT, 2.6], [-9.7, -5.5, MAIN, 3.4]]) rod(dark, [x + 0.15, y + 0.15, z - 0.1], [x + 0.15, y + 0.15, z + l], 0.05)
    for (const [x, y, z, r] of [[-9.4, -2.2, MAIN, 1.15], [-9.4, 4.8, MAIN, 0.7]]) { // drum aerials looking west
      const n = 14, c = z + r + 0.35, ring = (q: number, s: number): V3[] => Array.from({ length: n }, (_, i) => [x + q, y - s * Math.cos((2 * Math.PI * i) / n), c + s * Math.sin((2 * Math.PI * i) / n)])
      const f = ring(-0.45, r), b = ring(0.25, r * 0.8); for (let i = 0; i < n; i++) { const j = (i + 1) % n; white.quad(f[i], f[j], b[j], b[i]) }
      const face = (v: V3[], s: number) => { for (let i = 1; i + 1 < n; i++) if (s > 0) white.tri(v[0], v[i], v[i + 1]); else white.tri(v[0], v[i + 1], v[i]) }
      face(f, -1); face(b, 1); rod(dark, [x + 0.1, y, z - 0.65], [x + 0.1, y, c], 0.08) } }

  const parts = [
    { part: wall, material: finish('riese-panel', 0xd8d6d0) },
    { part: band, material: finish('riese-balcony', 0xc8c6bf) },
    { part: glass, material: PALETTE.window },
    { part: dark, material: finish('riese-louvre', 0x5d6165) },
    { part: roof, material: finish('riese-roof', 0xb9b8b3) },
    { part: white, material: finish('riese-frame', 0xe6e5e0) },
  ].filter((p) => p.part.pos.length)
  for (const { part } of parts) for (let i = 1; i < part.pos.length; i += 3) part.pos[i] -= B
  finishModel('kiel-weisser-riese', detail, parts, detail ? 40_000 : 6_500, detail ? 1_490_000 : 245_000)
}

if (import.meta.main) { build(false); build(true) }
