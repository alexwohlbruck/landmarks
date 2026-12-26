/**
 * Omni Grove Park Inn, Asheville, North Carolina: procedural, CC0-1.0.
 * bun generators/avl-grove-park-inn.ts  (writes the low and the detail GLB)
 *
 * Opened 1913 (built by Edwin W. Grove and Fred L. Seely): walls of uncut
 * granite boulders under an undulating red tile roof with rows of eyelid
 * dormers. The Sammons Wing (1984, the south-east block) and the Vanderbilt
 * Wing (1988, the north-west block) join it above ground and are included.
 *
 * Frame: x along the inn (south-east), y toward the entrance drive
 * (north-east), z up, metres. Bearing 48.2 (the common axis of every wing in
 * the OSM outline). Anchor -82.54287, 35.62018. Every height below is written
 * as `h`, metres above lidar ground_min (670.12 m NAVD88), as measured;
 * z = h - 14, since the lowest ground under the footprint, at the Vanderbilt
 * Wing's west corner, is at h = 14.
 *
 * The site falls about 30 m, from the drive (h 43) to the golf course
 * (h 14-24). Walls run down to z = 0 and the uphill sides sink into the hill;
 * windows, doors and piers start at the ground of their own side. Elevation 0.
 *
 * OSM: way/456113421 (one outline, no parts, no heights). Replaced. The
 * sports building (way/511167366), the club house (way/509686298) and the
 * spa sunk in the garden are separate and are not modelled.
 *
 * Measured (USGS 3DEP lidar NC_Phase5_Buncombe_2017, 1 m grid): every eave,
 * ridge, deck and chimney height and extent, the ground on each side, the
 * roof slopes, the canopies and lean-to roofs. The flight is from 2017 and
 * agrees with the 2021 photos.
 * The eaves are read from the edge row of cells: every roof of the inn drops
 * about 2.5 m over its last metre (the tiles curl down over the wall head).
 * One uphill eave corner of the Sammons Wing (x 77, y 72) stands within 0.3 m
 * of the hillside; the lidar shows the same, so it is left.
 * Measured (USGS NAIP aerial, corrected for about 3.5 m of lean): dormer and
 * vault positions, roof materials.
 * From photos: storey rows, window pairs and sizes, lintel stones, the glass
 * strips and their vaulted hoods, piers, colours.
 * Estimated: the size of the boulders; the entry porch of the old service
 * wing (place from lidar, form from a photo); the window rows on the faces no
 * photo shows (the Vanderbilt Wing's west and north sides, the Sammons Wing's
 * east and north sides), which repeat the seen faces' rows, plainly.
 * Invented: nothing.
 *
 * Photos (evidence):
 * - w_lemay, CC BY-SA 2.0, "Grove Park Inn, Grove Park-Sunset, Asheville, NC":
 *   https://www.flickr.com/photos/59081381@N03/51853832965 (south, porch and roof)
 *   https://www.flickr.com/photos/59081381@N03/51853255978 (garden front)
 *   https://www.flickr.com/photos/59081381@N03/51852208197 (south, SE wing)
 *   https://www.flickr.com/photos/59081381@N03/51853188421 (entrance front)
 *   https://www.flickr.com/photos/59081381@N03/51853843025 (dormers, lintels)
 *   https://www.flickr.com/photos/59081381@N03/51853822790 (old service wing)
 * - w_lemay, CC BY-SA 2.0, Wikimedia Commons: "Vanderbilt Wing, Grove Park Inn"
 *   and "Sammons Wing, Grove Park Inn" files.
 * - Teemu008, CC BY-SA 2.0, https://www.flickr.com/photos/43943756@N07/7844751826
 *   (the whole inn from the Sammons Wing)
 * - davidwilson1949, CC BY 2.0, https://www.flickr.com/photos/32693718@N07/6246840393
 *   (the whole front from the golf course)
 * - Sandra Cohen-Rose and Colin Rose, CC BY-SA 2.0,
 *   https://www.flickr.com/photos/73416633@N00/15782422461 (Sammons Wing)
 *
 * Night: the windows glow. No open night photo of the outside was found, so
 * no floodlighting is claimed.
 */
import { Part, writeGlb, type MaterialSpec, type V3 } from './mesh'
import { finish, PALETTE } from './palette'
import { earcut, type XY } from './sf-de-young'

const H0 = 14
const BOULDER = finish('grove-boulder', 0xa99b86)
const BOULDER_DARK = finish('grove-boulder-dark', 0x887c6d)
const PALE = finish('grove-aggregate', 0xd3c9b6)
const TILE = finish('grove-tile', 0xc9694e)

function build(detail: boolean) {
  const boulder = new Part(), dark = new Part(), pale = new Part(), tile = new Part(), win = new Part(), roof = new Part()
  let seed = 1913
  const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647

  // --- primitives ---------------------------------------------------------
  const norm = (v: V3): V3 => { const l = Math.hypot(...v) || 1; return [v[0] / l, v[1] / l, v[2] / l] }
  /** A flat convex polygon (heights in h) facing `n`. */
  function poly(p: Part, pts: V3[], n: V3) {
    const q = pts.map((v) => [v[0], v[1], v[2] - H0] as V3), m = norm(n)
    for (let i = 1; i < q.length - 1; i++) p.tri(q[0], q[i], q[i + 1], undefined, undefined, undefined, [m, m, m])
  }
  /** The flat normal of three points, on the side of `toward`. */
  function facing(a: V3, b: V3, c: V3, toward: V3): V3 {
    const u = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], v = [c[0] - a[0], c[1] - a[1], c[2] - a[2]]
    const n = norm([u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]])
    return n[0] * toward[0] + n[1] * toward[1] + n[2] * toward[2] < 0 ? [-n[0], -n[1], -n[2]] : n
  }
  const flat = (p: Part, pts: V3[], toward: V3) => poly(p, pts, facing(pts[0], pts[1], pts[2], toward))
  /** A smooth-shaded sheet over a grid of points; `up` picks its outer side. */
  function sheet(p: Part, g: V3[][], up: V3) {
    const R = g.length, C = g[0].length
    const nrm = g.map((row, r) => row.map((_, c) => {
      const a = g[Math.max(r - 1, 0)][c], b = g[Math.min(r + 1, R - 1)][c], d = row[Math.max(c - 1, 0)], e = row[Math.min(c + 1, C - 1)]
      const u = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], v = [e[0] - d[0], e[1] - d[1], e[2] - d[2]]
      const n = norm([u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]])
      return n[0] * up[0] + n[1] * up[1] + n[2] * up[2] < 0 ? ([-n[0], -n[1], -n[2]] as V3) : n
    }))
    const P = (v: V3): V3 => [v[0], v[1], v[2] - H0]
    const far = (a: V3, b: V3) => Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]) > 1e-3
    const T = (r: number, c: number, r1: number, c1: number, r2: number, c2: number) => {
      if (far(g[r][c], g[r1][c1]) && far(g[r1][c1], g[r2][c2]) && far(g[r][c], g[r2][c2]))
        p.tri(P(g[r][c]), P(g[r1][c1]), P(g[r2][c2]), undefined, undefined, undefined, [nrm[r][c], nrm[r1][c1], nrm[r2][c2]])
    }
    for (let r = 0; r < R - 1; r++) for (let c = 0; c < C - 1; c++) { T(r, c, r, c + 1, r + 1, c + 1); T(r, c, r + 1, c + 1, r + 1, c) }
  }
  const cap = (p: Part, ring: XY[], h: number, up = true) => {
    for (const [i, j, k] of earcut(ring)) poly(p, [[...ring[i], h], [...ring[j], h], [...ring[k], h]], [0, 0, up ? 1 : -1])
  }
  const rect = (x0: number, y0: number, x1: number, y1: number): XY[] => [[x0, y0], [x1, y0], [x1, y1], [x0, y1]]
  /** Walls round a counter-clockwise ring. */
  function walls(p: Part, ring: XY[], h0: number, h1: number, skip: number[] = []) {
    ring.forEach((a, i) => {
      if (skip.includes(i)) return
      const b = ring[(i + 1) % ring.length]
      poly(p, [[...a, h0], [...b, h0], [...b, h1], [...a, h1]], [b[1] - a[1], a[0] - b[0], 0])
    })
  }
  /** Corners cut back by `c`, so the edges catch the light. */
  const chamfer = (r: XY[], c: number): XY[] => r.flatMap((p, i) => {
    const a = r[(i + r.length - 1) % r.length], b = r[(i + 1) % r.length]
    const la = Math.hypot(a[0] - p[0], a[1] - p[1]), lb = Math.hypot(b[0] - p[0], b[1] - p[1])
    return [[p[0] + ((a[0] - p[0]) / la) * c, p[1] + ((a[1] - p[1]) / la) * c], [p[0] + ((b[0] - p[0]) / lb) * c, p[1] + ((b[1] - p[1]) / lb) * c]] as XY[]
  })
  function box(p: Part, r: XY[], h0: number, h1: number, top: Part | null = p, bottom = false) {
    walls(p, r, h0, h1)
    if (top) cap(top, r, h1)
    if (bottom) cap(p, r, h0, false)
  }

  // --- a wall face, with its windows, lintels and boulders -----------------
  /** Runs from a to b with the outside on its right; d is metres from a. */
  class Face {
    len: number; u: XY; n: XY; used: number[][] = []
    constructor(public a: XY, public b: XY) {
      this.len = Math.hypot(b[0] - a[0], b[1] - a[1])
      this.u = [(b[0] - a[0]) / this.len, (b[1] - a[1]) / this.len]
      this.n = [this.u[1], -this.u[0]]
    }
    P(d: number, h: number, out = 0): V3 { return [this.a[0] + this.u[0] * d + this.n[0] * out, this.a[1] + this.u[1] * d + this.n[1] * out, h] }
    /** d of a point given by its x or y, whichever the face runs along. */
    at(v: number) { return Math.abs(this.u[0]) > Math.abs(this.u[1]) - 1e-6 ? (v - this.a[0]) / this.u[0] : (v - this.a[1]) / this.u[1] }
    panel(p: Part, d0: number, d1: number, h0: number, h1: number, out = 0.05) {
      poly(p, [this.P(d0, h0, out), this.P(d1, h0, out), this.P(d1, h1, out), this.P(d0, h1, out)], [...this.n, 0])
    }
    window(v: number, hc: number, w: number, h: number, lintel = false) {
      const d = this.at(v)
      this.panel(win, d - w / 2, d + w / 2, hc - h / 2, hc + h / 2)
      this.used.push([d - w / 2, d + w / 2, hc - h / 2, hc + h / 2])
      if (!lintel) return
      // The long pale stone laid over each window of the main inn.
      const k = w / 2 + 0.3, t = hc + h / 2 + 0.08, j = (rnd() - 0.5) * 0.3
      const g = 0.62 + rnd() * 0.3
      const stone = detail ? [[-1, 0.3], [-0.8, 0.02], [0.75, 0], [1, 0.35], [0.7, 0.9], [-0.55, 1]] : [[-0.95, 0], [0.95, 0], [0.75, 0.95], [-0.7, 1]]
      poly(pale, stone.map(([q, v]) => this.P(d + q * k + j, t + v * g, 0.055)), [...this.n, 0])
      this.used.push([d - k - 0.2, d + k + 0.2, t, t + 0.85])
    }
    /** Irregular flush boulder faces in the paler and darker granite. */
    boulders(d0: number, d1: number, h0: number, h1: number, per: number) {
      const size = detail ? 0.62 : 1.1
      const n = Math.round(((d1 - d0) * (h1 - h0)) / (per * (detail ? 1 : 7.5)))
      for (let k = 0, tries = 0; k < n && tries < n * 6; tries++) {
        const w = size * (0.7 + rnd() * 0.8), t = w * (0.5 + rnd() * 0.3)
        const d = d0 + w + rnd() * (d1 - d0 - 2 * w), h = h0 + t + rnd() * (h1 - h0 - 2 * t)
        if (d1 - d0 < 2.2 * w || h1 - h0 < 2.2 * t) continue
        if (this.used.some((r) => d + w > r[0] && d - w < r[1] && h + t > r[2] && h - t < r[3])) continue
        this.used.push([d - w * 0.8, d + w * 0.8, h - t * 0.8, h + t * 0.8])
        const m = detail ? 6 : 5, a0 = rnd() * 6.28
        const pts = Array.from({ length: m }, (_, i) => {
          const a = a0 + ((i + (rnd() - 0.5) * 0.5) / m) * 2 * Math.PI, r = 0.8 + rnd() * 0.2
          return this.P(d + Math.cos(a) * w * r, h + Math.sin(a) * t * r, 0.05)
        })
        poly(rnd() < 0.42 ? pale : dark, pts, [...this.n, 0])
        k++
      }
    }
  }
  const DENS = 1.5

  // --- roofs ---------------------------------------------------------------
  type Side = { eave: number; wave?: number[]; open?: boolean }
  /**
   * A hipped tile roof over the rectangle `o`, up to the ridge or deck
   * rectangle `i`, curling over a ring `t` of the way in at height `hm`: the tiles
   * roll down steeply over the last metre, as they do on the real eaves.
   * Sides run south, east, north, west. `wave` lists the crests of an
   * undulating eave: it lifts over each dormer and dips between them.
   */
  function hip(o: number[], i: number[], hi: number, t: number, hm: number, sides: Side[], wall: number, deck?: Part) {
    const O = rect(o[0], o[1], o[2], o[3]), I = rect(i[0], i[1], i[2], i[3])
    const L = (a: XY, b: XY, s: number): XY => [a[0] + (b[0] - a[0]) * s, a[1] + (b[1] - a[1]) * s]
    sides.forEach((sd, k) => {
      if (sd.open) return
      const j = (k + 1) % 4, len = Math.hypot(O[j][0] - O[k][0], O[j][1] - O[k][1])
      const ends = [sides[(k + 3) % 4], sides[j]].map((q) => (q.open ? sd.eave : (q.eave + sd.eave) / 2))
      const steps = sd.wave ? (detail ? 32 : 14) : detail ? 4 : 2
      const axis = k % 2
      const eaveAt = (s: number) => {
        const v = O[k][axis] + (O[j][axis] - O[k][axis]) * s
        let e = sd.eave
        if (sd.wave) {
          const gap = sd.wave[1] - sd.wave[0], w = Math.cos(((v - sd.wave[0]) / gap) * 2 * Math.PI)
          e += v < sd.wave[0] - gap / 2 || v > sd.wave.at(-1)! + gap / 2 ? -0.42 : 0.42 * w
        }
        const near = Math.min(s, 1 - s) * len, f = Math.min(1, near / 3)
        return e * f + (s < 0.5 ? ends[0] : ends[1]) * (1 - f)
      }
      const at = Array.from({ length: steps + 1 }, (_, q) => q / steps)
      const e: V3[] = at.map((s) => [...L(O[k], O[j], s), eaveAt(s)])
      const m: V3[] = at.map((s) => [...L(L(O[k], I[k], t), L(O[j], I[j], t), s), hm])
      const r: V3[] = at.map((s) => [...L(I[k], I[j], s), hi])
      const roll = e.map((v, q) => [v[0] + (m[q][0] - v[0]) * 0.35, v[1] + (m[q][1] - v[1]) * 0.35, v[2] + (m[q][2] - v[2]) * 0.68] as V3)
      sheet(tile, detail ? [e, roll, m, r] : [e, m, r], [0, 0, 1])
      // The thick rounded eave edge and its soffit.
      const out: XY = [[0, -1], [1, 0], [0, 1], [-1, 0]][k] as XY
      for (let q = 0; q < steps; q++) {
        const a = e[q], b = e[q + 1], T = 0.42
        const da: V3 = [a[0], a[1], a[2] - T], db: V3 = [b[0], b[1], b[2] - T]
        poly(tile, [da, db, b, a], [...out, 0])
        flat(dark, [da, db, [db[0] - out[0] * wall, db[1] - out[1] * wall, db[2]], [da[0] - out[0] * wall, da[1] - out[1] * wall, da[2]]], [0, 0, -1])
      }
    })
    if (deck) cap(deck, I, hi)
  }

  // The eyelid's outline: a flat-topped hump flaring out into the roof.
  const LID = detail
    ? [[-1, 0], [-0.86, 0.08], [-0.75, 0.3], [-0.66, 0.62], [-0.52, 0.86], [-0.28, 0.97], [0, 1], [0.28, 0.97], [0.52, 0.86], [0.66, 0.62], [0.75, 0.3], [0.86, 0.08], [1, 0]]
    : [[-1, 0], [-0.74, 0.32], [-0.54, 0.86], [0, 1], [0.54, 0.86], [0.74, 0.32], [1, 0]]
  /**
   * An eyelid dormer on the slope behind face `f`, its front `inset` metres
   * in from the eave where the roof stands at `h`, rising `slope`.
   */
  function eyelid(f: Face, v: number, inset: number, h: number, slope: number, W: number, H: number, ww: number, wh: number) {
    const d = f.at(v), lip = detail ? 0.35 : 0
    const front = LID.map(([u, q]) => f.P(d + u * W, h + q * H, -inset + lip))
    const back = LID.map(([u, q]) => f.P(d + u * W, h + q * H, -inset - (q * H) / slope - 0.15))
    const drop = LID.map(([u, q]) => f.P(d + u * W * 0.9, h + q * H * 0.86, -inset + lip))
    sheet(tile, [front, back], [0, 0, 1])
    if (detail) for (let i = 0; i < LID.length - 1; i++) poly(tile, [front[i], front[i + 1], drop[i + 1], drop[i]], [...f.n, 0])
    const face = LID.map(([u, q]) => f.P(d + u * W * 0.92, h + q * H * 0.93 - (q ? 0 : 0.3), -inset))
    poly(detail ? pale : tile, face, [...f.n, 0])
    if (detail) for (let i = 0; i < LID.length - 1; i++) flat(tile, [drop[i], drop[i + 1], face[i + 1], face[i]], [0, 0, -1])
    const o = -inset + 0.05, s = h + H * 0.13, c = wh * 0.28
    poly(win, [f.P(d - ww / 2, s, o), f.P(d + ww / 2, s, o), f.P(d + ww / 2, s + wh - c, o), f.P(d + ww / 2 - c, s + wh, o), f.P(d - ww / 2 + c, s + wh, o), f.P(d - ww / 2, s + wh - c, o)], [...f.n, 0])
  }

  /** A tapering boulder chimney with a rough top. */
  function chimney(x0: number, y0: number, x1: number, y1: number, h0: number, h1: number, taper: number) {
    const a = chamfer(rect(x0, y0, x1, y1), 0.6), cx = (x0 + x1) / 2, cy = (y0 + y1) / 2
    const b = a.map(([x, y]) => [cx + (x - cx) * taper, cy + (y - cy) * taper] as XY)
    a.forEach((p, i) => {
      const j = (i + 1) % a.length
      const q: V3[] = [[...p, h0], [...a[j], h0], [...b[j], h1], [...b[i], h1]]
      flat(boulder, q, [a[j][1] - p[1], p[0] - a[j][0], 0.01])
      const f = new Face(p, a[j])
      if (f.len < 2 || !detail) return
      // The same boulders, laid on the leaning face.
      f.P = (d, h, out = 0) => {
        const s = d / f.len, t = (h - h0) / (h1 - h0), k = (g: 0 | 1 | 2) => (q[0][g] * (1 - s) + q[1][g] * s) * (1 - t) + (q[3][g] * (1 - s) + q[2][g] * s) * t
        return [k(0) + f.n[0] * out, k(1) + f.n[1] * out, h]
      }
      f.boulders(0.1, f.len - 0.1, Math.max(h0, h1 - 26), h1 - 0.2, DENS)
    })
    cap(boulder, b, h1)
    // A recessed pot mouth, dark on top.
    const c = b.map(([x, y]) => [cx + (x - cx) * 0.62, cy + (y - cy) * 0.62] as XY)
    box(dark, c, h1 - 0.2, h1 + 0.45)
  }

  // ========================================================================
  // The 1913 main inn
  // ========================================================================
  const MD = [-19.8, -10.2, -0.6, 9.0] // the four big dormers, each over a window pair
  const MU = [-15.0, -5.4, 4.2] // the three small ones above
  const main = rect(-26.2, 55.5, 15.4, 83.8)
  walls(boulder, chamfer(main, 0.7), H0, 59.9)
  hip([-27.1, 54.6, 16.3, 84.7], [-16.4, 65, 5.4, 74.2], 67.4, 0.12, 62.3,
    [{ eave: 59.8, wave: MD }, { eave: 59.6 }, { eave: 59.8, wave: MD }, { eave: 59.6 }], 1.0, roof)
  const mainS = new Face([-26.2, 55.5], [15.4, 55.5]), mainN = new Face([15.4, 83.8], [-26.2, 83.8])
  const mainE = new Face([15.4, 55.5], [15.4, 83.8]), mainW = new Face([-26.2, 83.8], [-26.2, 55.5])
  for (const f of [mainS, mainN]) {
    for (const x of MD) {
      for (const h of [58.7, 55.3, 51.7]) for (const s of [-1.85, 1.85]) f.window(x + s, h, 2.4, 1.6, true)
      eyelid(f, x, 0.9, 62.3, 0.6, 2.9, 2.15, 3.2, 1.35)
    }
    for (const x of MU) eyelid(f, x, 5.0, 64.55, 0.6, 1.75, 1.15, 1.8, 0.7)
  }
  // One dormer on each hipped end, toward the garden and toward the drive.
  for (const f of [mainE, mainW]) for (const y of [60.8, 79]) eyelid(f, y, 0.9, 62.2, 0.5, 2.4, 1.9, 2.5, 1.2)
  // Ground floor on the drive: tall glazed doors in pairs.
  for (const x of [10.6, 7.2, -21, -24]) mainN.window(x, 46, 2.3, 4.2)
  for (const x of [-1.5, -8.2, -14.9]) mainN.window(x, 45.3, 4.4, 3.8)
  // Both canopies are deep: the wall behind them stands in shade, which is
  // what makes their piers read in every photo.
  mainN.panel(dark, mainN.at(3.4), mainN.at(-19.8), 42.6, 47.4, 0.02)
  mainN.used.push([mainN.at(4.6), mainN.at(-21), 42, 51])
  mainS.panel(dark, 0.7, mainS.len - 0.7, 42.8, 48, 0.02)
  // Behind the porch: the Great Hall's doors.
  for (const x of [-21, -13.2, -5.4, 2.4, 10.2]) mainS.window(x, 44.6, 4.2, 2.6)
  mainS.boulders(0.4, mainS.len - 0.4, 49, 59.2, DENS)
  mainN.boulders(0.4, mainN.len - 0.4, 43.2, 59.2, DENS)
  mainE.boulders(0.4, 5, 49, 59.2, DENS)
  mainE.boulders(mainE.len - 4, mainE.len - 0.4, 47.6, 59.2, DENS)
  mainW.boulders(mainW.len - 5, mainW.len - 0.4, 48, 59.2, DENS)
  mainW.boulders(0.4, 4.4, 43, 59.2, DENS)
  chimney(-25.6, 67.6, -20.4, 74, 58, 68.0, 0.88)
  chimney(8.6, 67.8, 13.9, 74.2, 58, 68.0, 0.88)

  // --- the three lower wings -------------------------------------------------
  type Wing = { x: [number, number]; y: [number, number]; eave: number; ridge: number; hm: number; end: number; dormers: number[]; rows: number[]; front: number[]; s: number; n: number }
  const wings: Wing[] = [
    { x: [15, 43.4], y: [61.6, 79.2], eave: 57.3, ridge: 63, hm: 59.5, end: 37.2, dormers: [19.2, 25.5, 31.8, 38.1], rows: [55.9, 52.4, 48.9], front: [], s: 47.6, n: 47.6 },
    { x: [-50.4, -26], y: [61.6, 78.8], eave: 54.2, ridge: 59.5, hm: 56.3, end: -43.6, dormers: [-43.9, -37.1, -30.3], rows: [52.8, 49.3], front: [45.8, 42.3], s: 47.5, n: 40.2 },
    { x: [-73, -50.2], y: [62.4, 78.8], eave: 48.4, ridge: 54.8, hm: 50.1, end: -66, dormers: [-67, -61.2, -55.4], rows: [47.1], front: [43.7, 40.4], s: 46.8, n: 38.6 },
  ]
  for (const [k, w] of wings.entries()) {
    const [x0, x1] = w.x, [y0, y1] = w.y, east = k === 0, ym = (y0 + y1) / 2
    walls(boulder, chamfer(rect(x0, y0, x1, y1), 0.5), H0, w.eave + 0.1)
    const o = [x0 - (east ? 0 : 0.8), y0 - 0.8, x1 + (east ? 0.8 : 0), y1 + 0.8]
    const i = east ? [x0, ym, w.end, ym] : [w.end, ym, x1, ym]
    const run = (y1 - y0) / 2 + 0.8, tm = 1.2 / run
    // A one-ended hip: the open end runs into the next, taller wing.
    hip(o, i, w.ridge, tm, w.hm, [{ eave: w.eave }, { eave: w.eave, open: !east }, { eave: w.eave }, { eave: w.eave, open: east }], 0.9)
    const S = new Face([x0, y0], [x1, y0]), N = new Face([x1, y1], [x0, y1])
    const slope = (w.ridge - w.hm) / (run - 1.2)
    for (const f of [S, N]) {
      for (const x of w.dormers) eyelid(f, x, 1.1, w.hm + slope * 0.7, slope, 2.35, k === 2 ? 1.6 : 1.75, 2.7, 1.1)
      const pitch = 3.15, n = Math.floor((x1 - x0 - 2.4) / pitch), m = (x0 + x1) / 2 - ((n - 1) * pitch) / 2
      for (let q = 0; q < n; q++) for (const h of f === S ? w.rows : [...w.rows, ...w.front]) {
        const big = q % 2 === 0
        if (!big && !detail) continue
        f.window(m + q * pitch, h, big ? 1.75 : 1.05, big ? 1.75 : 1.25, detail && big)
      }
      f.boulders(0.4, f.len - 0.4, f === S ? w.s + 0.3 : w.n + 0.3, w.eave - 0.5, DENS)
    }
    const E = east ? new Face([x1, y0], [x1, y1]) : new Face([x0, y1], [x0, y0])
    if (east) for (const h of w.rows) for (const y of [65.5, 75.3]) E.window(y, h, 1.6, 1.6)
    E.boulders(0.4, E.len - 0.4, [47.6, 50.8, 47.6][k], w.eave - 0.5, DENS)
  }
  chimney(38.6, 67.2, 42.6, 73, 56, 62.7, 0.9)
  chimney(-50.6, 67.2, -46.2, 73, 53, 60.0, 0.9)
  chimney(-73, 67.8, -69.4, 73, 46, 55.3, 0.9)

  // --- the old service wing and its tall stack ------------------------------
  walls(boulder, chamfer(rect(-111.3, 69.5, -73, 81.4), 0.5), H0, 43.9)
  hip([-112.1, 68.8, -73, 82.2], [-105, 72, -79, 77], 47.3, 0.24, 45.3, [{ eave: 43.8 }, { eave: 43.8 }, { eave: 43.8 }, { eave: 43.8 }], 0.8, roof)
  const serv = new Face([-73, 81.4], [-111.3, 81.4])
  for (const x of [-76.5, -80, -83.5, -95, -98.6, -102.2, -105.8, -109]) {
    serv.window(x, 42.9, 1.3, 0.9)
    serv.window(x, 40.1, 1.4, 1.8)
    if (x > -90 || x < -104) serv.window(x, 35.2, 1.5, 2.0)
  }
  serv.window(-98.5, 35.1, 6, 3.8)
  serv.used.push([serv.at(-93), serv.at(-104), 31, 40])
  serv.boulders(0.4, serv.len - 0.4, 33, 43.4, DENS)
  chimney(-92.6, 80.8, -87.2, 85.9, H0 + 14, 61.2, 0.74)
  // Its entry porch, the Vanderbilt Wing's door on the drive.
  lean([-103.4, 81.4, -93.6, 87], 39.6, 38, 0.5)
  for (const x of [-102.4, -95.8]) box(boulder, rect(x, 85.2, x + 1.3, 86.5), 31, 37.7, null)

  // --- lean-to roofs, porch and porte-cochere --------------------------------
  /** A tile lean-to on a wall: its high edge on the inn, hipped ends. */
  function lean(o: number[], hTop: number, hEave: number, inset: number, down = false) {
    const [x0, y0, x1, y1] = o
    const yw = down ? y1 : y0, ye = down ? y0 : y1, s = down ? -1 : 1
    const A: V3 = [x0, ye, hEave], B: V3 = [x1, ye, hEave], C: V3 = [x1 - inset, yw, hTop], D: V3 = [x0 + inset, yw, hTop]
    flat(tile, [A, B, C, D], [0, 0, 1])
    flat(tile, [B, [x1, yw, hEave], C], [0.2, 0, 1])
    flat(tile, [A, [x0, yw, hEave], D], [-0.2, 0, 1])
    const T = 0.35, dn = (p: V3): V3 => [p[0], p[1], p[2] - T]
    const W1: V3 = [x1, yw, hEave], W0: V3 = [x0, yw, hEave]
    poly(tile, [dn(A), dn(B), B, A], [0, s, 0])
    poly(tile, [dn(B), dn(W1), W1, B], [1, 0, 0])
    poly(tile, [dn(A), dn(W0), W0, A], [-1, 0, 0])
    poly(dark, [dn(A), dn(B), dn(W1), dn(W0)], [0, 0, -1])
  }
  // The garden porch: a deep tile roof on seven boulder piers.
  const PORCH = { x0: -30.6, x1: 18.2, y: 48 }
  lean([-31.6, 46.9, 19.2, 55.5], 49.2, 46.1, 6.5, true)
  box(boulder, rect(PORCH.x0, PORCH.y, PORCH.x1, 55.5), H0, 42.9)
  for (let k = 0; k < 7; k++) {
    const x = PORCH.x0 + 0.8 + (k * (PORCH.x1 - PORCH.x0 - 1.6)) / 6
    box(boulder, detail ? chamfer(rect(x - 0.8, 48, x + 0.8, 49.6), 0.25) : rect(x - 0.8, 48, x + 0.8, 49.6), 42.9, 45.8, null)
  }
  const porch = new Face([PORCH.x0, PORCH.y], [PORCH.x1, PORCH.y])
  porch.boulders(0.4, porch.len - 0.4, 39.4, 42.7, DENS)
  // The glazed south-east end of the porch, and the vent lid in its roof.
  new Face([PORCH.x1, PORCH.y], [PORCH.x1, 55.5]).panel(win, 2, 7.2, 42.9, 45.7, -0.2)
  eyelid(new Face([-31.6, 46.9], [19.2, 46.9]), -6.2, 3.0, 47.2, 0.36, 3.6, 0.85, 3.4, 0.5)

  // Sun-room fronts under a lean-to, along both garden wings.
  for (const [x0, x1, n] of [[18.2, 47, 5], [-50.6, -30.6, 5]] as const) {
    box(boulder, rect(x0, 56.6, x1, 61.6), H0, 46.2, null)
    lean([x0 - 0.2, 55.9, x1 + 0.4, 61.6], 47.5, 46.3, 0.3, true)
    const f = new Face([x0, 56.6], [x1, 56.6]), p = (x1 - x0) / n
    for (let k = 0; k < n; k++) f.window(x0 + (k + 0.5) * p, 44.3, p - 1.5, 2.5)
    f.boulders(0.4, f.len - 0.4, 39.2, 42.8, DENS)
  }
  // The low front range on the drive, east of the entrance.
  box(boulder, rect(13, 83, 47.2, 89.6), H0, 45.6, null)
  walls(boulder, rect(15.4, 79, 47.2, 84), H0, 45.6)
  lean([12.3, 79.2, 47.8, 90.4], 47.5, 45.7, 0.4)
  const range = new Face([47.2, 89.6], [13, 89.6])
  for (let k = 0; k < 7; k++) range.window(15.6 + k * 4.85, 44.4, 3.2, 1.9)
  // The bay with its pent roof on the wing west of the entrance.
  box(boulder, rect(-38, 78.8, -26.4, 85.6), H0, 46.4, null)
  lean([-38.8, 78.8, -26.2, 86.5], 48, 46.4, 1.6)
  const bay = new Face([-26.4, 85.6], [-38, 85.6])
  for (const x of [-29, -32.2, -35.4]) bay.window(x, 43.9, 2.2, 3.4)

  // The porte-cochere: one long eyelid of a roof on boulder piers.
  {
    const x0 = -20.6, x1 = 4.2, ye = 92, yw = 83.8, n = detail ? 16 : 8, e = 47.7
    const at = Array.from({ length: n + 1 }, (_, i) => -1 + (2 * i) / n)
    const X = (t: number) => (x0 + x1) / 2 + (t * (x1 - x0)) / 2
    const rise = (t: number) => 3.1 * (1 - Math.abs(t) ** 2.3)
    sheet(tile, [at.map((t) => [X(t), ye, e] as V3), at.map((t) => [X(t), (ye * 0.55 + yw * 0.45), e + rise(t) * 0.62] as V3), at.map((t) => [X(t), yw, e + rise(t)] as V3)], [0, 0, 1])
    poly(tile, [[x0, ye, e - 0.45], [x1, ye, e - 0.45], [x1, ye, e], [x0, ye, e]], [0, 1, 0])
    poly(tile, [[x0, ye, e - 0.45], [x0, yw, e - 0.45], [x0, yw, e], [x0, ye, e]], [-1, 0, 0])
    poly(tile, [[x1, ye, e - 0.45], [x1, yw, e - 0.45], [x1, yw, e], [x1, ye, e]], [1, 0, 0])
    poly(dark, [[x0, ye, e - 0.45], [x1, ye, e - 0.45], [x1, yw, e - 0.45], [x0, yw, e - 0.45]], [0, 0, -1])
    for (const x of [1.4, -4.9, -11.5, -17.8]) box(boulder, rect(x - 0.8, 89.4, x + 0.8, 91), 41.5, 47.3, null)
  }

  // ========================================================================
  // The later wings: aggregate panels, tile mansards, vaulted glass bays
  // ========================================================================
  /** The ring moved in by its own distance on every edge. */
  function insetRing(r: XY[], d: number[]): XY[] {
    const n = r.length
    const L = r.map((a, i) => {
      const b = r[(i + 1) % n], l = Math.hypot(b[0] - a[0], b[1] - a[1]), nx = -(b[1] - a[1]) / l, ny = (b[0] - a[0]) / l
      return { p: [a[0] + nx * d[i], a[1] + ny * d[i]], u: [(b[0] - a[0]) / l, (b[1] - a[1]) / l] }
    })
    return r.map((_, i) => {
      const A = L[(i + n - 1) % n], B = L[i], c = A.u[0] * B.u[1] - A.u[1] * B.u[0]
      if (Math.abs(c) < 1e-6) return B.p as XY
      const t = ((B.p[0] - A.p[0]) * B.u[1] - (B.p[1] - A.p[1]) * B.u[0]) / c
      return [A.p[0] + A.u[0] * t, A.p[1] + A.u[1] * t] as XY
    })
  }
  /** A tile mansard round `ring` from the eave to a lip, and a flat deck inside. */
  function mansard(ring: XY[], ins: number[], eave: number, lip: number, deck: number, gaps: Record<number, [Face, number[], number]> = {}) {
    const o = insetRing(ring, ins.map((d) => (d ? -0.8 : 0))), i = insetRing(ring, ins)
    ring.forEach((_, k) => {
      const j = (k + 1) % ring.length, u: V3 = [o[j][1] - o[k][1], o[k][0] - o[j][0], 0]
      if (!ins[k]) {
        poly(pale, [[...o[k], eave - 0.5], [...o[j], eave - 0.5], [...o[j], eave], [...i[j], lip], [...i[k], lip], [...o[k], eave]], u)
        return
      }
      // The slope from the wall line up, then the overhanging eave in runs
      // between the vaulted bays, which break through it.
      // (one height all round, so neighbouring slopes meet at the hips).
      const hw = eave + ((lip - eave) * 0.8) / (Math.max(...ins) + 0.8)
      flat(tile, [[...ring[k], hw], [...ring[j], hw], [...i[j], lip], [...i[k], lip]], [0, 0, 1])
      const f = new Face(ring[k], ring[j]), [, vs, r] = gaps[k] ?? [f, [], 0]
      const cuts = vs.map((v) => f.at(v)).sort((a, b) => a - b)
      const stops = [NaN, ...cuts.flatMap((c) => [c - r + 0.1, c + r - 0.1]), NaN]
      for (let q = 0; q < stops.length; q += 2) {
        const a = stops[q], b = stops[q + 1]
        const wa: XY = q === 0 ? ring[k] : (f.P(a, 0).slice(0, 2) as XY), wb: XY = q + 2 === stops.length ? ring[j] : (f.P(b, 0).slice(0, 2) as XY)
        const oa: XY = q === 0 ? o[k] : (f.P(a, 0, 0.8).slice(0, 2) as XY), ob: XY = q + 2 === stops.length ? o[j] : (f.P(b, 0, 0.8).slice(0, 2) as XY)
        flat(tile, [[...oa, eave], [...ob, eave], [...wb, hw], [...wa, hw]], [0, 0, 1])
        poly(tile, [[...oa, eave - 0.4], [...ob, eave - 0.4], [...ob, eave], [...oa, eave]], u)
        flat(dark, [[...oa, eave - 0.4], [...ob, eave - 0.4], [...wb, eave - 0.4], [...wa, eave - 0.4]], [0, 0, -1])
      }
      if (lip > deck) poly(pale, [[...i[k], deck], [...i[j], deck], [...i[j], lip], [...i[k], lip]], [-u[0], -u[1], 0])
    })
    cap(roof, i, deck)
  }
  /** A barrel-vaulted hood over a glass bay that breaks up through the eave. */
  function vault(f: Face, v: number, r: number, spring: number, bottom: number, slope: number, eave: number) {
    const d = f.at(v), n = detail ? 10 : 5, lip = detail ? 1.1 : 0.9, set = detail ? 0.08 : 0.8
    const arc = Array.from({ length: n + 1 }, (_, i) => { const a = Math.PI - (Math.PI * i) / n; return [Math.cos(a), Math.sin(a)] })
    const side = [[-1, eave - spring - 0.5], ...arc.map(([c, s]) => [c, s * r]), [1, eave - spring - 0.5]] as number[][]
    const back = (h: number) => Math.max(0, (h - eave) / slope) + 0.3
    const F = side.map(([c, s]) => f.P(d + c * r, spring + s, lip)), B = side.map(([c, s]) => f.P(d + c * r, spring + s, -back(spring + s) + 0.8))
    sheet(tile, [F.slice(1, -1), B.slice(1, -1)], [0, 0, 1])
    // Its cheeks below the springing stand upright, so they face sideways.
    for (const [i, j, sg] of [[0, 1, -1], [side.length - 2, side.length - 1, 1]]) flat(tile, [F[i], F[j], B[j], B[i]], [f.u[0] * sg, f.u[1] * sg, 0])
    // The pale front ring and the reveal behind it.
    const k = (r - 0.32) / r
    const G = side.map(([c, s]) => f.P(d + c * r * k, spring + (s > 0 ? s * k : s), lip)), W = side.map(([c, s]) => f.P(d + c * r * k, spring + (s > 0 ? s * k : s), 0.05))
    for (let i = 0; i < side.length - 1; i++) {
      poly(pale, [F[i], F[i + 1], G[i + 1], G[i]], [...f.n, 0])
      if (!detail) continue
      const m = (side[i][0] + side[i + 1][0]) / 2, hh = (side[i][1] + side[i + 1][1]) / 2
      flat(pale, [G[i], G[i + 1], W[i + 1], W[i]], [-m * f.u[0], -m * f.u[1], -Math.max(hh, 0.01)])
    }
    const g = side.map(([c, s]) => f.P(d + c * r * k, spring + (s > 0 ? s * k : s), set))
    poly(win, g, [...f.n, 0])
    if (bottom < eave - 1) f.panel(win, d - r * k, d + r * k, bottom, eave - 0.45, 0.08)
    if (detail) for (let h = bottom + 3.2; h < spring; h += 3.2) f.panel(dark, d - r * k, d + r * k, h, h + 0.28, 0.12)
  }
  /** Ordinary windows down a face: one per storey, or one per two storeys in the low model. */
  function rows(f: Face, vs: number[], tops: number[], w: number, h: number, ground: (v: number) => number) {
    for (const v of vs) {
      const t = tops.filter((q) => q - h > ground(v) + 0.8)
      if (detail) for (const q of t) f.window(v, q - h / 2, w, h)
      else for (let i = 0; i < t.length; i += 2) {
        const a = t[i], b = (t[i + 1] ?? t[i]) - h
        f.window(v, (a + b) / 2, w, a - b)
      }
    }
  }
  const line = (v0: number, h0: number, v1: number, h1: number) => (v: number) => h0 + ((h1 - h0) * (v - v0)) / (v1 - v0)
  /** A flush field of fieldstone facing over the aggregate. */
  const stoneFace = (f: Face, v0: number, v1: number, h0: number, h1: number) => {
    const a = Math.min(f.at(v0), f.at(v1)), b = Math.max(f.at(v0), f.at(v1))
    f.panel(boulder, a, b, h0, h1, 0.03)
    f.boulders(a + 0.3, b - 0.3, Math.max(h0, 24), h1 - 0.4, DENS * 1.6)
  }

  // --- Vanderbilt Wing (north-west) ----------------------------------------
  {
    const low: XY[] = [[-120.6, -1.7], [-95.5, -1.7], [-95.5, -17], [-70.5, -17], [-70.5, 62.4], [-74, 62.4], [-74, 69.5], [-106, 69.5], [-106, 49.6], [-126.6, 49.4]]
    walls(pale, low, H0, 47.4)
    cap(roof, low, 47.4)
    // Its narrow tile skirt, west and north.
    for (const [i, j] of [[9, 0], [8, 9], [7, 8]]) {
      const a = low[i], b = low[j], l = Math.hypot(b[0] - a[0], b[1] - a[1]), n: XY = [(b[1] - a[1]) / l, -(b[0] - a[0]) / l]
      const O = (p: XY, o: number, h: number): V3 => [p[0] + n[0] * o, p[1] + n[1] * o, h]
      flat(tile, [O(a, 0.5, 46.4), O(b, 0.5, 46.4), O(b, -3, 48.1), O(a, -3, 48.1)], [0, 0, 1])
      flat(tile, [O(a, -3, 48.1), O(b, -3, 48.1), O(b, -3, 47.4), O(a, -3, 47.4)], [-n[0], -n[1], 0])
      flat(dark, [O(a, 0.5, 46.4), O(b, 0.5, 46.4), O(b, 0, 46.4), O(a, 0, 46.4)], [0, 0, -1])
    }
    // Corridor roof between the inn's west wing and this block.
    box(boulder, rect(-74, 56, -50.6, 62.4), H0, 46.6, roof)

    const U: XY[] = [[-117, -38.2], [-50.2, -38.2], [-50.2, 56.2], [-70.5, 56.2], [-70.5, -17], [-95.5, -17], [-95.5, 5], [-117, 5]]
    // The guest floors sit back under the public floors' overhang.
    const under = insetRing(U, [0.9, 0.9, 0, 0, 0, 0, 0, 0.9])
    walls(pale, under, H0, 34.8)
    cap(pale, U, 34.8, false)
    walls(pale, U, 34.8, 50.2)
    box(pale, rect(-71, -20, -61.6, 8), 52.3, 55.3, roof)

    const slope = 2.8 / 9.8, SPR = 51.4, R = 1.55
    const E = new Face([-50.2, -38.2], [-50.2, 56.2]), S = new Face([-117, -38.2], [-50.2, -38.2]), W = new Face([-117, 5], [-117, -38.2])
    const VE = [-27, -16.2, -6.7, 2.7, 12.2, 21.6, 30.8], VI = [40.5, 45.3], VS = [-106, -95.2, -85, -81, -71.2, -60.7], VW = [-6, -16, -26]
    mansard(U, [9, 9, 0, 0, 0, 0, 0, 9], 50.4, 53.2, 52.3, { 0: [S, VS, R], 1: [E, [...VE, ...VI], R], 7: [W, VW, R] })
    const bays = (f: Face, vaults: number[], mids: number[], small: number[]) => {
      for (const v of vaults) vault(f, v, R, SPR, 35.8, slope, 50.4)
      for (const v of mids) {
        f.window(v, 48.7, 2.8, 1.4)
        f.window(v, 44.9, 2.8, 2.6)
        f.window(v, 36.9, 2.8, 2.6)
      }
      for (const v of small) f.window(v, 40.3, 2.8, 0.9)
    }
    bays(E, VE, [-21.6, -11.4, -2, 7.5, 16.9, 26.2], [-21.6, 16.9, 26.2])
    E.window(-34, 48.7, 2.8, 1.4); E.window(-35.6, 44.9, 4.4, 2.6); E.window(-34, 36.9, 2.8, 2.6)
    for (const v of VI) vault(E, v, R, SPR, 43.5, slope, 50.4)
    for (const v of [36.6, 51.6]) for (const [h, t] of [[48.7, 1.4], [44.9, 2.6]]) E.window(v, h, 2.8, t)
    bays(S, VS, [-111.5, -100.6, -90, -76, -66, -55], [-100.6, -76])
    bays(W, VW, [-1, -11, -21, -32], [-11])
    for (const v of VI) E.used.push([E.at(v) - R, E.at(v) + R, 43.4, 51])
    stoneFace(E, 34.2, 56, 38.5, 49.9)
    E.panel(boulder, E.at(34.2), E.at(56), 34.8, 38.5, 0.03)
    const low2 = [34, 31, 28, 25, 22, 19]
    const e2 = new Face([-51.1, -37.3], [-51.1, 34]), s2 = new Face([-116.1, -37.3], [-51.1, -37.3]), w2 = new Face([-116.1, 4], [-116.1, -37.3])
    rows(e2, Array.from({ length: 13 }, (_, i) => -34 + i * 4.75), low2, 2.4, 1.4, line(-38, 15.5, 30, 35))
    rows(s2, Array.from({ length: 13 }, (_, i) => -112.5 + i * 4.85), low2, 2.4, 1.4, () => 16)
    rows(w2, [-1, -6, -11, -16, -21, -26, -31, -35], low2, 2.4, 1.4, line(-38, 13.5, 5, 16))
    // Unseen sides: plain rows only.
    const wl = new Face([-126.6, 49.4], [-120.6, -1.7])
    rows(wl, Array.from({ length: 10 }, (_, i) => 3 + i * 4.8), [45.6, 41.8, 38, 34.2, 30.4], 2.4, 1.6, line(0, 17, 48, 25))
    // The timber pergola on the patio at the inn end.
    if (detail) {
      for (const x of [-48.6, -43.8]) for (const y of [36, 41, 46, 51]) box(dark, rect(x, y, x + 0.45, y + 0.45), 37, 42.2, null)
      for (const x of [-48.6, -43.8]) box(dark, rect(x, 35, x + 0.45, 52.4), 42.2, 42.7, dark, true)
      for (let y = 35.4; y < 52.2; y += 1.85) box(dark, rect(-49.4, y, -42.6, y + 0.35), 42.7, 43.05, dark, true)
    }
  }

  // --- Sammons Wing (south-east) -------------------------------------------
  {
    const P: XY[] = [[57.6, -37.8], [153.4, -37.8], [153.4, -7.4], [121.6, -7.4], [121.6, 18.2], [102.4, 36.8], [94.2, 36.8], [78.4, 52.6], [78, 71.6], [57.6, 71.6]]
    walls(pale, P, H0, 46.8)
    box(pale, rect(121.6, -7.4, 134, 18.2), H0, 47.7, roof)
    const slope = 4.2 / 12.8, R = 1.7, SPR = 48.0
    const W = new Face([57.6, 71.6], [57.6, -37.8]), S = new Face([57.6, -37.8], [153.4, -37.8]), E = new Face([153.4, -37.8], [153.4, -7.4])
    const vs = [68.2, 72.3, 85, 89.1, 102, 106.1, 118.7, 122.8, 135.7, 139.8]
    const tops = [41.6, 38.5, 35.4, 32.3, 29.2, 26.1]
    const vw = [12.6, 4.4, -3.8, -11.9, -20.1], fw = [8.5, 0.3, -7.8, -16, -24.2]
    mansard(P, [12, 12, 8, 8, 8, 8, 8, 8, 8, 12], 47.0, 51.2, 50.3, { 0: [S, vs, R], 9: [W, [...vw, 47], R] })
    for (const v of vw) vault(W, v, R, SPR, 42.5, slope, 47)
    for (const v of fw) W.window(v, 44.4, 2.7, 3.8)
    W.window(-32.6, 44.6, 3.6, 3.2)
    const gw = line(-38, 21, 20, 31)
    rows(W, [...vw, ...fw], tops, 2.6, 1.7, gw)
    rows(W, [-32.6], tops, 1.6, 1.6, gw)
    const fs = [64, 76.5, 80.8, 93.3, 97.7, 110.2, 114.5, 127, 131.4, 144, 148.2]
    stoneFace(W, -37.8, -28.4, H0, 46.4)
    stoneFace(W, 15.2, 19.2, H0, 46.4)
    const gs = line(57, 20, 153, 30)
    for (const v of vs) vault(S, v, R, SPR, 42.5, slope, 47)
    for (const v of fs) S.window(v, 44.4, 2.7, 3.8)
    rows(S, [...vs, ...fs], tops, 2.6, 1.7, gs)
    // Unseen sides: plain rows only.
    rows(E, [-33, -28, -23, -18, -13], [45.6, 41.6, 38.5, 35.4], 2.6, 1.7, line(-38, 30, -7, 37))
    for (const [a, b] of [[4, 5], [6, 7]]) {
      const f = new Face(P[a], P[b]), n = Math.floor((f.len - 3) / 4.6)
      for (let k = 0; k < n; k++) f.window(f.a[0] + f.u[0] * (f.len / 2 + (k - (n - 1) / 2) * 4.6), 45, 2.6, 1.7)
    }
    // A lone vault on the inn end, over the link's roof.
    vault(W, 47, R, SPR, 47.0, slope, 47)
  }

  // --- the glazed link between the inn and the Sammons Wing ------------------
  {
    const r = rect(46.8, 19.6, 57.6, 79.4)
    walls(boulder, r, H0, 46)
    box(roof, rect(46.4, 19, 57.6, 79.8), 46, 46.6, roof, true)
    const W = new Face([46.8, 56.4], [46.8, 19.6]), S = new Face([46.8, 19.6], [57.6, 19.6])
    for (const y of [23.4, 29.8, 36.2, 42.6, 49, 53.6]) W.window(y, 44.4, y > 50 ? 3 : 5, 2.6)
    S.window(52.2, 44.4, 8.4, 2.6)
    S.window(52.2, 40.4, 8.4, 2.4)
    // The ribbed metal canopy over the terrace, open on posts.
    box(roof, rect(39.2, 26, 46.8, 44), 42.3, 42.65, roof, true)
    for (const y of [26.6, 34.8, 43]) box(dark, rect(39.8, y, 40.2, y + 0.4), 36, 42.3, null)
  }

  const m = (s: { name: string; color: number; roughness?: number }): MaterialSpec => ({ name: s.name, color: s.color, roughness: s.roughness })
  return [
    { part: boulder, material: m(BOULDER) },
    { part: dark, material: m(BOULDER_DARK) },
    { part: pale, material: m(PALE) },
    { part: tile, material: m(TILE) },
    { part: win, material: m(PALETTE.window) },
    { part: roof, material: m(PALETTE.roof) },
  ]
}

if (import.meta.main) {
  for (const detail of [false, true]) {
    const parts = build(detail)
    const file = `models/avl-grove-park-inn${detail ? '.detail' : ''}.glb`
    const glb = writeGlb('avl-grove-park-inn', parts, { license: 'CC0-1.0' })
    await Bun.write(new URL(`../${file}`, import.meta.url).pathname, glb)
    console.log(file, parts.map((p) => `${p.material.name} ${p.part.triangles}`).join(', '), '=', parts.reduce((s, p) => s + p.part.triangles, 0), 'triangles', glb.length, 'bytes')
  }
}
