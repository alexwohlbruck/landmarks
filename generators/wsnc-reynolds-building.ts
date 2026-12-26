/**
 * Reynolds Building (R. J. Reynolds Building; now the Kimpton Cardinal Hotel
 * and apartments), 51 East Fourth Street, Winston-Salem, North Carolina.
 * Shreve & Lamb, 1928-29; NRHP 14000494. Original procedural geometry,
 * CC0-1.0.
 *
 *   bun generators/wsnc-reynolds-building.ts
 *
 * Writes the low model and, from the same massing, the detail model.
 * x east, y north, z up in the building's own frame (bearing 352.6: the
 * street grid is turned 7.4° anticlockwise). Anchor -80.24362, 36.09886.
 * z = 0 is the lowest ground, Church Street at the north-east corner,
 * 277.95 m (lidar). Main Street is about 4.5 m higher, so the west front's
 * doors stand at z = 4.4 and its plinth runs into the hill.
 *
 * MEASURED, lidar USGS_LPC_NC_Phase4_Forsyth_2017_LAS_2019 (flown 2017),
 * 0.5 m grid, heights above z = 0:
 *   shaft 25.1 m square, corner bays to 68.0; centre bays to 77.1 (roof
 *   76.0), leaving 3.1 m square notches at the corners; upper stage 18.8 m
 *   square to 87.0 (roof 85.4); crown steps 89.6, 95.6, 97.6, 99.3 and
 *   100.7 (roof 98.8). Base 41.8 (roof 40.5), penthouses 44.3, Fourth
 *   Street ledge 14.0, Main Street ledge 14.2, courtyard 9.7. The shaft
 *   and the crown share one centre. 100.7 less the street's 4.4 is 96.3 m
 *   against a published 314-315 ft (95.7-96.0 m).
 *   The outline is OSM way/221848510, which fits the lidar within 0.5 m.
 *   OSM's part levels were not used for any height.
 * MEASURED, photos scaled between those heights: storey pitch 3.82 m,
 *   window heads and widths, bay centres, flagpole top 118.7 (it agrees
 *   with the 65 ft pole of the National Register form).
 * PUBLISHED, National Register form (Jen Hembree, 2014),
 *   https://files.nc.gov/ncdcr/nr/FY2141.pdf: bay counts (8 x 8 tower, six
 *   centre bays, 13 on Church Street), limestone, granite foundation,
 *   lead-coated copper spandrels, stone spandrels over the 4th and 16th
 *   floors, nickel-silver portal, show windows, second entrance next to the
 *   tower on Fourth Street, courtyard arms.
 * ESTIMATED: courtyard and north window layout (bay counts published, no
 *   photo), show-window heights, crown step widths to about 0.3 m, the
 *   loading dock on Church Street (published, not photographed).
 * LEFT OUT: the flag (it moves), carved lettering, sash bars except in the
 *   tall upper windows, the tobacco-flower carving beyond plain bosses, the
 *   courtyard's face-brick piers.
 *
 * NIGHT: the top is lit, in colours that change through the year (Our State,
 * "A Tale of Two Empires", https://www.ourstate.com/a-tale-of-two-empires/;
 * Fox 8, 2016, https://myfox8.com/spotlight/newsmakers/general-manager-talks-about-new-hotel-in-iconic-winston-salem-building/;
 * both for that fact only, no picture used). No openly licensed night photo was found, so which stone is
 * lit is estimated: a wash on the setbacks above z = 68, as on the Empire
 * State Building, in no fixed colour.
 *
 * PHOTOS (evidence), Wikimedia Commons, https://commons.wikimedia.org/wiki/File:...
 *   Cbaile19, CC0: Reynolds_Building,_Winston-Salem,_2025-02-28.jpg, -28-1,
 *     -28-2, 2025-03-01, -01-1, -01-2, -01-3; Top_of_the_Reynolds_Building,_
 *     Winston-Salem,_2025-02-28.jpg, -28-1, 2025-03-01, -01-1, -01-2;
 *     Entrance_to_the_Reynolds_Building,_Winston-Salem,_2025-02-28.jpg;
 *     Fourth_Street_entrance_to_the_Reynolds_Building,_Winston-Salem,_2025-03-01.jpg;
 *     Downtown_in_the_evening,_Winston-Salem,_2025-03-01-1.jpg
 *   P. Hughes, CC BY 4.0: Winston-Salem_-_Reynolds_Building_01.jpg, _05.jpg
 *   Candeadly, CC BY 4.0: Winston_Tower_&_the_Reynolds_Building.jpg
 *   Upstateherd, CC BY-SA 4.0: Reynolds_Building_-_Winston-Salem,_NC.jpg
 *   Chuck Allen, CC BY-SA 2.0: Reynolds_Building_side.jpg
 * Aerial: USGS NAIP (public domain).
 */
import { Part, writeGlb, type V3 } from './mesh'
import { PALETTE, finish } from './palette'

type XY = [number, number]
type Mat = 'stone' | 'lead' | 'window' | 'roof' | 'nickel' | 'entrance'
/** One stretch of a recess's back wall. */
type Seg = [number, number, Mat]
type Hole = {
  s: number; w: number; z0: number; z1: number; depth: number
  back: Seg[]; openTop?: boolean; openBottom?: boolean
}

const CX = -21.15, CY = -11.4
const SHAFT = 12.55, RECESS = 0.5, SET = 0.25, ARM = 9.4, UPPER = 9.15
const CHAMFER = 0.3, COURT = 9.7
/** Six centre bays and the two corner bays, from the tower's centre. */
const BAYS = [-7, -4.2, -1.4, 1.4, 4.2, 7], CORNER = 10.2
const BAY_W = 1.35, CORNER_W = 0.95
/** Window head of storey k below the shaft's top storey, k = 0 the 16th. */
const head = (k: number) => 66.2 - 3.82 * k
const WIN = 2.35

function build(detail: boolean) {
  const parts: Record<Mat, Part> = {
    stone: new Part(), lead: new Part(), window: new Part(), roof: new Part(), nickel: new Part(), entrance: new Part(),
  }

  /** A wall from a to b, outside on the right hand: (along, up, out) → map. */
  class Wall {
    L: number; u: XY; n: XY
    constructor(public a: XY, public b: XY) {
      this.L = Math.hypot(b[0] - a[0], b[1] - a[1])
      this.u = [(b[0] - a[0]) / this.L, (b[1] - a[1]) / this.L]
      this.n = [this.u[1], -this.u[0]]
    }
    p(s: number, z: number, d = 0): V3 {
      return [this.a[0] + this.u[0] * s + this.n[0] * d, this.a[1] + this.u[1] * s + this.n[1] * d, z]
    }
    /** A panel facing out at depth d. */
    rect(m: Mat, s0: number, s1: number, z0: number, z1: number, d = 0) {
      if (s1 - s0 < 1e-6 || z1 - z0 < 1e-6) return
      parts[m].quad(this.p(s0, z0, d), this.p(s1, z0, d), this.p(s1, z1, d), this.p(s0, z1, d))
    }
    /** A level panel facing up, or down. */
    level(m: Mat, s0: number, s1: number, z: number, d0: number, d1: number, up = true) {
      const q = [this.p(s0, z, d1), this.p(s1, z, d1), this.p(s1, z, d0), this.p(s0, z, d0)] as const
      if (up) parts[m].quad(q[0], q[1], q[2], q[3])
      else parts[m].quad(q[3], q[2], q[1], q[0])
    }
    /** A cross panel facing along +s or -s. */
    cross(m: Mat, s: number, z0: number, z1: number, d0: number, d1: number, forward: boolean) {
      const q = [this.p(s, z0, d1), this.p(s, z0, d0), this.p(s, z1, d0), this.p(s, z1, d1)] as const
      if (forward) parts[m].quad(q[0], q[1], q[2], q[3])
      else parts[m].quad(q[3], q[2], q[1], q[0])
    }
    /** The wall seen from behind: the back of a parapet. */
    behind(m: Mat, s0: number, s1: number, z0: number, z1: number, d: number) {
      parts[m].quad(this.p(s1, z0, d), this.p(s0, z0, d), this.p(s0, z1, d), this.p(s1, z1, d))
    }
    /** A block on the wall from depth d0 out to d1, its front top edge bevelled. */
    block(m: Mat, s0: number, s1: number, z0: number, z1: number, d0: number, d1: number,
      o: { bevel?: number; back?: boolean; under?: boolean } = {}) {
      const e = o.bevel ?? 0
      this.rect(m, s0, s1, z0, z1 - e, d1)
      if (e) parts[m].quad(this.p(s0, z1 - e, d1), this.p(s1, z1 - e, d1), this.p(s1, z1, d1 - e), this.p(s0, z1, d1 - e))
      this.level(m, s0, s1, z1, d0, d1 - e)
      for (const [s, f] of [[s0, false], [s1, true]] as const) {
        this.cross(m, s, z0, z1 - e, d0, d1, f)
        if (e) {
          const q = [this.p(s, z1 - e, d1), this.p(s, z1 - e, d0), this.p(s, z1, d0), this.p(s, z1, d1 - e)] as const
          if (f) parts[m].quad(q[0], q[1], q[2], q[3])
          else parts[m].quad(q[3], q[2], q[1], q[0])
        }
      }
      if (o.back) this.behind(m, s0, s1, z0, z1, d0)
      if (o.under) this.level(m, s0, s1, z0, d0, d1, false)
    }
    /**
     * A bay's back wall at depth d. The low model lays the windows on one
     * sheet of lead, which costs half as much as fitting them together.
     */
    bay(h: Hole, d: number) {
      const a = h.s - h.w / 2, b = h.s + h.w / 2
      const lead = h.back.filter(([, , m]) => m === 'lead')
      const sheet = !detail && lead.length > 1
      if (sheet) this.rect('lead', a, b, h.z0, h.z1, d)
      for (const [lo, hi, m] of h.back) if (!sheet || m !== 'lead') this.rect(m, a, b, lo, hi, sheet ? d + 0.04 : d)
    }
    /** Stone wall with recesses cut in it, between s0 and s1. */
    face(s0: number, s1: number, z0: number, z1: number, holes: Hole[] = []) {
      const cuts = [...new Set([z0, z1, ...holes.flatMap((h) => [h.z0, h.z1])])].filter((z) => z >= z0 && z <= z1).sort((a, b) => a - b)
      // Rows with the same openings are one row.
      const rows: { z0: number; z1: number; key: string; inside: Hole[] }[] = []
      for (let i = 0; i < cuts.length - 1; i++) {
        const inside = holes.filter((h) => h.z0 <= cuts[i] + 1e-6 && h.z1 >= cuts[i + 1] - 1e-6).sort((a, b) => a.s - b.s)
        const key = inside.map((h) => `${h.s},${h.w}`).join()
        const last = rows.at(-1)
        if (last?.key === key) last.z1 = cuts[i + 1]
        else rows.push({ z0: cuts[i], z1: cuts[i + 1], key, inside })
      }
      for (const row of rows) {
        let at = s0
        for (const h of row.inside) { this.rect('stone', at, h.s - h.w / 2, row.z0, row.z1); at = h.s + h.w / 2 }
        this.rect('stone', at, s1, row.z0, row.z1)
      }
      for (const h of holes) {
        const a = h.s - h.w / 2, b = h.s + h.w / 2
        this.bay(h, -h.depth)
        this.cross('stone', a, h.z0, h.z1, -h.depth, 0, true)
        this.cross('stone', b, h.z0, h.z1, -h.depth, 0, false)
        if (!h.openBottom) this.level('stone', a, b, h.z0, -h.depth, 0)
        if (!h.openTop) this.level('stone', a, b, h.z1, -h.depth, 0, false)
      }
    }
    /**
     * A stepped parapet: piers rise to zp between the bays' lower infill at
     * zi. `gaps` are the bays; the parapet is t thick and stands on zr.
     */
    parapet(s0: number, s1: number, gaps: Hole[], zi: number, zp: number, zr: number, t = 0.8, bevel = 0.2) {
      this.behind('stone', s0, s1, zr, zi, -t)
      let at = s0
      const pier = (a: number, b: number) => this.block('stone', a, b, zi, zp, -t, 0, { bevel: detail ? bevel : 0, back: true })
      for (const g of [...gaps].sort((a, b) => a.s - b.s)) {
        pier(at, g.s - g.w / 2)
        this.level('stone', g.s - g.w / 2, g.s + g.w / 2, zi, -t, -g.depth)
        at = g.s + g.w / 2
      }
      pier(at, s1)
    }
  }

  /** The bevelled arris where wall a meets wall b at a convex corner. */
  const arris = (a: Wall, b: Wall, z0: number, z1: number, bevel = 0, top = false) => {
    const c = CHAMFER, hi = z1 - bevel
    const a0 = a.p(a.L - c, z0), b0 = b.p(c, z0), a1 = a.p(a.L - c, hi), b1 = b.p(c, hi)
    parts.stone.quad(a0, b0, b1, a1)
    if (!top) return
    const a2 = a.p(a.L - c, z1, -bevel), b2 = b.p(c, z1, -bevel)
    if (bevel) parts.stone.quad(a1, b1, b2, a2)
    if (bevel < c) parts.stone.tri(a2, b2, a.p(a.L - c, z1, -c))
  }
  const slab = (m: Mat, x0: number, x1: number, y0: number, y1: number, z: number) =>
    parts[m].quad([x0, y0, z], [x1, y0, z], [x1, y1, z], [x0, y1, z])
  const box = (x0: number, x1: number, y0: number, y1: number, z0: number, z1: number, top: Mat = 'roof') => {
    parts.stone.loft([[[x0, y0, z0], [x1, y0, z0], [x1, y1, z0], [x0, y1, z0]], [[x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1]]])
    slab(top, x0, x1, y0, y1, z1)
  }

  /**
   * A bay's back wall from z0 to z1 with windows on storeys kTop..kBottom.
   * The low model pairs the storeys. `stoneAbove(k)` puts stone rather than
   * lead over storey k's window.
   */
  const stack = (z0: number, z1: number, kTop: number, kBottom: number, plain: Mat, stoneAbove: (k: number) => boolean = () => false, group = 2): Seg[] => {
    const out: Seg[] = []
    let at = z0
    for (let k = kBottom; k >= kTop; k--) {
      const from = k, lo = Math.max(z0, head(k) - WIN)
      while (!detail && k > kTop && from - k < group - 1 && !stoneAbove(k)) k--
      const hi = head(k)
      if (lo > at + 1e-6) out.push([at, lo, at === z0 || stoneAbove(from + 1) ? 'stone' : plain])
      out.push([lo, hi, 'window'])
      at = hi
    }
    if (z1 > at + 1e-6) out.push([at, z1, 'stone'])
    return out
  }

  /** Street-level openings: cut in the detail model, flush panels in the low. */
  const openings = (w: Wall, s0: number, s1: number, z0: number, z1: number, list: Hole[], extra: Hole[] = []) => {
    if (detail) return w.face(s0, s1, z0, z1, [...list, ...extra])
    w.face(s0, s1, z0, z1, extra)
    for (const h of list) for (const [lo, hi, m] of h.back) w.rect(m, h.s - h.w / 2, h.s + h.w / 2, lo, hi, 0.04)
  }
  const pane = (s: number, w: number, z0: number, z1: number, m: Mat = 'window'): Hole => ({ s, w, z0, z1, depth: 0.3, back: [[z0, z1, m]] })
  const F2 = (s: number, w = BAY_W) => pane(s, w, 9.8, 12.15)
  const F1 = (s: number) => pane(s, BAY_W, 6, 8.35)
  const B1 = (s: number) => pane(s, BAY_W, 2.1, 4.4)
  /** A show window with its marble lintel and stepped metal crest. */
  const show = (w: Wall, s: number, width: number, z0 = 5.7, z1 = 8): Hole => {
    if (detail || width > 2.5) w.rect('nickel', s - width / 2 - 0.12, s + width / 2 + 0.12, z1 + 0.55, z1 + 0.82, 0.05)
    if (detail && width > 2.5) w.rect('nickel', s - 0.5, s + 0.5, z1 + 0.82, z1 + 1.25, 0.05)
    if (detail) for (const f of width > 2.5 ? [-1 / 6, 1 / 6] : []) w.block('nickel', s + f * width - 0.06, s + f * width + 0.06, z0, z1, -0.3, -0.12)
    return pane(s, width, z0, z1)
  }

  // ---- The tower ----------------------------------------------------------
  const square = (h: number): XY[] => [[CX - h, CY - h], [CX + h, CY - h], [CX + h, CY + h], [CX - h, CY + h]]
  const ringWalls = (r: XY[]) => r.map((a, i) => new Wall(a, r[(i + 1) % r.length]))
  // Walls in order: south, east, north, west.
  const shaft = ringWalls(square(SHAFT))
  const stoneOver = (k: number) => k === 12 || k === 0
  shaft.forEach((w, side) => {
    const m = SHAFT
    // Storeys hidden behind the base start at the first one above its roof.
    const lowest = (o: number) => side === 0 || side === 3 || Math.abs(o) > 8 ? 13 : 6
    const centre = BAYS.map((o): Hole => {
      const k = lowest(o), z0 = head(k) - WIN
      return { s: m + o, w: BAY_W, z0, z1: 68, depth: RECESS, openTop: true, back: stack(z0, 68, 0, k, 'lead', stoneOver) }
    })
    const corners = [-CORNER, CORNER].map((o): Hole => {
      const z0 = head(13) - WIN
      return { s: m + o, w: CORNER_W, z0, z1: head(0), depth: 0.25, back: stack(z0, head(0), 0, 13, 'stone', undefined, 1) }
    })
    w.face(CHAMFER, w.L - CHAMFER, 14.2, 68, detail ? [...centre, ...corners] : centre)
    // Low: the corner bays' punched windows are flush, two storeys to a panel.
    if (!detail) for (const o of [-CORNER, CORNER]) for (let k = 13; k > 0; k -= 2) w.rect('window', m + o - CORNER_W / 2, m + o + CORNER_W / 2, head(k) - WIN, head(k - 1), 0.04)
    // Only the south-west corner is free down to the street.
    arris(w, shaft[(side + 1) % 4], side === 3 ? 0 : side === 1 ? COURT : 14, 68, 0, true)
    // Corner terraces: a low parapet on the two outer sides.
    for (const [a, b] of [[CHAMFER, m - ARM], [m + ARM, w.L - CHAMFER]]) {
      w.level('stone', a, b, 68, -0.5, 0)
      w.behind('stone', a, b, 67.3, 68, -0.5)
    }
    // Weathered shoulders where the centre bays step back.
    let at = m - ARM
    for (const g of [...centre, null]) {
      const to = g ? g.s - g.w / 2 : m + ARM
      parts.stone.quad(w.p(at, 68), w.p(to, 68), w.p(to, 69, -SET), w.p(at, 69, -SET))
      if (detail) parts.stone.tri(w.p(at, 69, -SET), w.p(at, 68, -SET), w.p(at, 68))
      if (detail) parts.stone.tri(w.p(to, 68), w.p(to, 68, -SET), w.p(to, 69, -SET))
      if (g) at = g.s + g.w / 2
    }
    if (detail) {
      for (const o of BAYS) {
        // The carved panels over the 16th floor, and a string at their foot.
        w.block('stone', m + o - 0.5, m + o + 0.5, 66.6, 67.5, -RECESS, -RECESS + 0.12)
      }
      for (const o of [-CORNER, CORNER]) for (const r of [-0.3, 0, 0.3]) w.block('stone', m + o + r - 0.08, m + o + r + 0.08, 66.7, 67.7, 0, 0.08)
      // Ribbed pilasters of the 3rd to 5th floors, ending in tobacco flowers.
      if (side === 0 || side === 3) for (const o of [-8.4, -5.6, -2.8, 0, 2.8, 5.6, 8.4]) {
        for (const r of [-0.27, 0, 0.27]) w.block('stone', m + o + r - 0.07, m + o + r + 0.07, 14.6, 21.6, 0, 0.1)
        w.block('stone', m + o - 0.42, m + o + 0.42, 21.6, 22.4, 0, 0.14, { bevel: 0.1, under: true })
      }
    }
  })
  for (const sx of [-1, 1]) for (const sy of [-1, 1]) {
    const xs = [CX + sx * ARM, CX + sx * SHAFT - sx * 0.4].sort((a, b) => a - b), ys = [CY + sy * ARM, CY + sy * SHAFT - sy * 0.4].sort((a, b) => a - b)
    slab('roof', xs[0], xs[1], ys[0], ys[1], 67.3)
  }

  // 17th and 18th floors: a cross, the corners notched out.
  {
    const h = SHAFT - SET, g = ARM
    const ring: XY[] = ([[-g, -h], [g, -h], [g, -g], [h, -g], [h, g], [g, g], [g, h], [-g, h], [-g, g], [-h, g], [-h, -g], [-g, -g]] as XY[]).map(([x, y]) => [CX + x, CY + y])
    const walls = ringWalls(ring), zi = 76.45, zp = 77.1, zr = 76
    walls.forEach((w, i) => {
      const main = i % 3 === 0
      const convexStart = i % 3 !== 2, convexEnd = i % 3 !== 1
      const a = convexStart ? CHAMFER : 0, b = w.L - (convexEnd ? CHAMFER : 0)
      const holes: Hole[] = main
        ? BAYS.map((o) => ({ s: w.L / 2 + o, w: BAY_W, z0: 68, z1: zi, depth: RECESS - SET, openTop: true, openBottom: true, back: stack(68, zi, -2, -1, 'lead') }))
        : [{ s: w.L / 2, w: 1.1, z0: 67.65, z1: zi, depth: 0.25, openTop: detail, back: stack(67.65, zi, -2, -1, 'lead') }]
      w.face(a, b, main ? 68 : 67.3, zi, holes)
      if (main || detail) w.parapet(a, b, holes, zi, zp, zr)
      else {
        w.face(a, b, zi, zp)
        w.level('stone', a, b, zp, -0.8, 0)
        w.behind('stone', a, b, zr, zp, -0.8)
      }
      if (convexEnd) {
        const next = walls[(i + 1) % 12]
        arris(w, next, 67.3, zi)
        arris(w, next, zi, zp, detail ? 0.2 : 0, true)
      }
      // Tobacco flowers over the top windows.
      if (main && detail) for (const o of BAYS) {
        const s = w.L / 2 + o
        w.block('stone', s - 0.33, s + 0.33, 74.4, 75.4, -0.25, 0.02, { bevel: 0.15, under: true })
        for (const r of [-0.22, 0, 0.22]) w.block('stone', s + r - 0.07, s + r + 0.07, 75.4, 76.4, -0.25, -0.05)
      }
    })
    slab('roof', CX - g + 0.5, CX + g - 0.5, CY - h + 0.5, CY + h - 0.5, zr)
    slab('roof', CX - h + 0.5, CX - g + 0.5, CY - g + 0.5, CY + g - 0.5, zr)
    slab('roof', CX + g - 0.5, CX + h - 0.5, CY - g + 0.5, CY + g - 0.5, zr)
    // Where two parapets meet at a notch's inside corner.
    for (const sx of [-1, 1]) for (const sy of [-1, 1]) {
      const [x0, x1] = [CX + sx * g, CX + sx * (g - 0.8)].sort((a, b) => a - b), [y0, y1] = [CY + sy * g, CY + sy * (g - 0.8)].sort((a, b) => a - b)
      if (detail) box(x0, x1, y0, y1, zr, zp, 'stone')
      else slab('stone', x0, x1, y0, y1, zp)
    }
  }

  // 19th to 21st floors: three pairs of tall windows between broad piers.
  {
    const walls = ringWalls(square(UPPER)), zi = 85.9, zr = 85.4
    const pairs = [-5.45, 0, 5.45]
    walls.forEach((w, i) => {
      const m = UPPER
      const holes = pairs.flatMap((c) => [-1.175, 1.175].map((o): Hole => ({
        s: m + c + o, w: 1.1, z0: 77.4, z1: zi, depth: 0.45, openTop: true, back: [[77.4, 83.3, 'window'], [83.3, zi, 'stone']],
      })))
      w.face(CHAMFER, w.L - CHAMFER, 76, zi, holes)
      w.behind('stone', CHAMFER, w.L - CHAMFER, zr, zi, -0.8)
      for (const g of holes) w.level('stone', g.s - 0.55, g.s + 0.55, zi, -0.8, -g.depth)
      const next = walls[(i + 1) % 4]
      arris(w, next, 76, zi)
      arris(w, next, zi, 87, 0.2, true)
      // Broad piers, taller at the corners' heavy caps, in two steps.
      const broad: [number, number][] = [[0, 2], [m - 3.725, m - 1.725], [m + 1.725, m + 3.725], [w.L - 2, w.L]]
      for (const [a, b] of broad) {
        w.block('stone', Math.max(a, CHAMFER), Math.min(b, w.L - CHAMFER), zi, 87, -0.8, 0, { bevel: 0.2, back: true })
        if (detail) w.block('stone', a === 0 ? -0.05 : a + 0.15, b === w.L ? b + 0.05 : b - 0.15, 76, 84.6, 0, 0.25, { bevel: 0.2 })
      }
      // The carved mullion between each pair hangs from the parapet.
      for (const c of pairs) {
        if (detail) w.block('stone', m + c - 0.625, m + c + 0.625, zi, 86.3, -0.8, 0, { back: true })
        w.block('stone', m + c - 0.3, m + c + 0.3, 82.9, 86.8, -0.3, 0.3, { bevel: 0.2, back: true, under: true })
        if (detail) w.block('stone', m + c - 0.18, m + c + 0.18, 82.2, 85.6, 0, 0.42, { bevel: 0.12, under: true })
      }
      if (detail) for (const h of holes) {
        w.block('nickel', h.s - 0.04, h.s + 0.04, 77.4, 83.3, -0.45, -0.38)
        for (const z of [78.9, 80.35, 81.8]) w.block('nickel', h.s - 0.55, h.s + 0.55, z - 0.05, z + 0.05, -0.45, -0.37)
        for (const r of [-0.28, 0.28]) w.block('stone', h.s + r - 0.12, h.s + r + 0.12, 83.8, 85.7, -0.45, -0.25, { bevel: 0.08 })
      }
    })
    slab('roof', CX - UPPER + 0.6, CX + UPPER - 0.6, CY - UPPER + 0.6, CY + UPPER - 0.6, zr)
  }

  // 22nd floor, the tank room: stepped buttresses round two tall windows.
  {
    const walls = ringWalls(square(4.4)), zr = 85.4, bevel = detail ? 0.15 : 0
    walls.forEach((w) => {
      const m = 4.4
      const D = (depth: number) => depth - 4.4
      const both = (a: number, b: number, top: number, depth: number, from = 3.2, back = false, e = bevel) => {
        for (const [s0, s1] of [[m - b, m - a], [m + a, m + b]]) w.block('stone', s0, s1, zr, top, D(from), D(depth), { bevel: e, back })
      }
      const holes = [-0.95, 0.95].map((o): Hole => ({ s: m + o, w: 0.86, z0: 90.3, z1: 95.5, depth: 0.25, back: [[90.3, 95.5, 'window']] }))
      w.face(m - 1.7, m + 1.7, zr, 99.8, holes)
      w.level('stone', m - 1.7, m + 1.7, 99.8, -0.8, 0)
      w.behind('stone', m - 1.7, m + 1.7, 98.8, 99.8, -0.8)
      both(1.6, 4.1, 100.7, 4.85, 3.2, true)
      both(1.7, 3.85, 99.3, 5.35, 4.8)
      both(1.7, 3.5, 97.6, 5.8, 5.3)
      if (detail) both(3.4, 4.9, 94, 5.6, 4.8)
      both(1.75, 2.95, 95.6, 6.15, 5.7)
      both(1.6, 3.3, 89.6, 6.4, 5.6, false, 0.2)
      if (detail) {
        // Round flutes on the pilasters.
        for (const c of [-2.35, 2.35]) for (const r of [-0.42, -0.14, 0.14, 0.42]) w.block('stone', m + c + r - 0.09, m + c + r + 0.09, 90.2, 95.2, D(6.15), D(6.27), { bevel: 0.08 })
        for (const h of holes) {
          w.block('nickel', h.s - 0.03, h.s + 0.03, 90.3, 95.5, -0.25, -0.19)
          for (const z of [91.6, 92.9, 94.2]) w.block('nickel', h.s - 0.43, h.s + 0.43, z - 0.05, z + 0.05, -0.25, -0.18)
        }
      }
      // Sill steps, the round-topped mullion and the carvings over the lights.
      if (detail) w.block('stone', m - 1.5, m + 1.5, zr, 88.6, 0, D(6.1), { bevel })
      w.block('stone', m - 1.7, m + 1.7, zr, 89.7, 0, D(5.4), { bevel })
      w.block('stone', m - 0.36, m + 0.36, 89.7, 97.2, 0, 0.4, { bevel: 0.2 })
      w.block('stone', m - 0.26, m + 0.26, 97, 101.1, -0.8, 0.2, { bevel: 0.2, back: true })
      if (detail) for (const h of holes) w.block('stone', h.s - 0.24, h.s + 0.24, 96, 98.6, 0, 0.25, { bevel: 0.24, under: true })
    })
    for (const [sx, sy] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) {
      // The notched corners fill in below the top step.
      const x = [CX + sx * 3.4, CX + sx * 5].sort((a, b) => a - b), y = [CY + sy * 3.4, CY + sy * 5].sort((a, b) => a - b)
      const w = ringWalls([[x[0], y[0]], [x[1], y[0]], [x[1], y[1]], [x[0], y[1]]])
      for (const f of w) f.rect('stone', 0, f.L, zr, 97, 0)
      slab('stone', x[0], x[1], y[0], y[1], 97)
    }
    slab('roof', CX - 4.2, CX + 4.2, CY - 4.2, CY + 4.2, 98.8)
    // The flagpole, 65 ft, and its ball.
    const n = detail ? 10 : 6
    const ring = (r: number, z: number): V3[] => Array.from({ length: n }, (_, i) => [CX + r * Math.cos((i * 2 * Math.PI) / n), CY + r * Math.sin((i * 2 * Math.PI) / n), z])
    parts.stone.loft([ring(0.26, 98.8), ring(0.17, 118), ring(0.4, 118.35), ring(0.28, 118.7)])
    parts.stone.cap(ring(0.28, 118.7), true)
  }

  // ---- The nine-storey base -----------------------------------------------
  const ROOF = 40.5, INFILL = 41.25, TOP = 41.8
  const evenly = (n: number, pitch: number, L: number) => Array.from({ length: n }, (_, i) => L / 2 + (i - (n - 1) / 2) * pitch)
  /** A street or court wall of the base: bays from storey k up to the 9th. */
  const wing = (w: Wall, z0: number, centres: number[], k: number, ends: [boolean, boolean], street = false) => {
    const a = ends[0] ? CHAMFER : 0, b = w.L - (ends[1] ? CHAMFER : 0)
    const bottom = head(k) - WIN
    if (!detail) {
      // Low: flush bays and no stepped parapet; lead spandrels on the streets.
      const holes = centres.map((s): Hole => ({ s, w: BAY_W, z0: bottom, z1: head(7), depth: 0.4, back: stack(bottom, head(7), 7, k, 'lead', undefined, street ? 2 : 3) }))
      w.face(a, b, z0, TOP)
      for (const h of holes) w.bay(h, 0.02)
      w.level('stone', a, b, TOP, -0.6, 0)
      w.behind('stone', a, b, ROOF, TOP, -0.6)
      return
    }
    const holes = centres.map((s): Hole => ({ s, w: BAY_W, z0: bottom, z1: INFILL, depth: 0.4, openTop: true, back: stack(bottom, INFILL, 7, k, 'lead') }))
    w.face(a, b, z0, INFILL, holes)
    w.parapet(a, b, holes, INFILL, TOP, ROOF)
    if (detail) for (const h of holes) w.block('stone', h.s - 0.4, h.s + 0.4, 40, 40.9, -0.4, -0.28)
  }
  const baseArris = (a: Wall, b: Wall, z0: number) => { if (!detail) return arris(a, b, z0, TOP, 0, true); arris(a, b, z0, INFILL); arris(a, b, INFILL, TOP, 0.2, true) }
  const X0 = CX + SHAFT, X1 = 27.3, Y0 = -20.6, Y1 = 13.4, YS = CY - SHAFT, XC = 6.5, YC = -2.9, XW = CX - SHAFT
  const YT = CY + SHAFT, LEDGE = -30.7, XA = -12.6
  {
    const south = new Wall([X0, Y0], [X1, Y0]), east = new Wall([X1, Y0], [X1, Y1]), north = new Wall([X1, Y1], [XC, Y1])
    const courtE = new Wall([XC, Y1], [XC, YC]), courtS = new Wall([XC, YC], [X0, YC])
    wing(south, 13, evenly(13, 2.76, south.L), 13, [false, true], true)
    wing(east, 14, evenly(12, 2.8, east.L), 13, [true, true], true)
    wing(north, 0, evenly(7, 2.8, north.L), 12, [true, true])
    wing(courtE, COURT, evenly(6, 2.65, courtE.L), 13, [true, false])
    wing(courtS, COURT, evenly(6, 2.45, courtS.L), 13, [false, false])
    baseArris(south, east, 13); baseArris(east, north, 0); baseArris(north, courtE, 0)
    slab('roof', X0, X1 - 0.6, Y0 + 0.6, YC - 0.6, ROOF)
    slab('roof', XC + 0.6, X1 - 0.6, YC - 0.6, Y1 - 0.6, ROOF)
    box(XC, XC + 0.8, YC - 0.8, YC, ROOF, TOP, 'stone')
    // Lift and stair heads, from lidar.
    box(X0, 7.2, -16.4, YC - 0.9, ROOF, 44.3)
    box(7.2, 12.7, -9.5, -1.9, ROOF, 44.3)
    if (detail) box(-4.2, -1.4, -14.5, -6, 44.3, 46)
  }
  {
    // The arm on Main Street, behind its own ledge.
    const courtW = new Wall([XA, YT], [XA, Y1]), north = new Wall([XA, Y1], [LEDGE, Y1]), west = new Wall([LEDGE, Y1], [LEDGE, YT])
    wing(courtW, COURT, evenly(4, 2.8, courtW.L), 13, [false, true])
    wing(north, 0, evenly(6, 2.8, north.L), 11, [true, true])
    wing(west, 13.4, evenly(4, 2.8, west.L), 13, [true, false], true)
    baseArris(courtW, north, 0); baseArris(north, west, 0)
    slab('roof', LEDGE + 0.6, XA - 0.6, YT, Y1 - 0.6, ROOF)
    if (detail) box(-27, -18.5, 4, 9, ROOF, 42.6)
  }
  // The courtyard, one storey up, with its rooflight house.
  slab('roof', XA, XC, YC, Y1 - 0.5, COURT)
  {
    const w = new Wall([XC, Y1], [XA, Y1])
    // Past its ends, to fill the bevelled corners of the arms beside it.
    w.face(-CHAMFER, w.L + CHAMFER, 0, 10.2)
    w.level('stone', 0, w.L, 10.2, -0.5, 0)
    w.behind('stone', 0, w.L, COURT, 10.2, -0.5)
    box(-2.7, 2.2, 1, 8, COURT, 13.8)
  }

  /** The plinth's own bevelled corner. */
  const plinthCorner = (a: Wall, b: Wall, z: number) => {
    const c = CHAMFER, d = 0.06
    const p = [a.p(a.L - c, 0, d), b.p(c, 0, d), b.p(c, z, d), a.p(a.L - c, z, d)] as const
    parts.roof.quad(p[0], p[1], p[2], p[3])
    parts.roof.quad(p[3], p[2], b.p(c, z), a.p(a.L - c, z))
  }
  // ---- Street level -------------------------------------------------------
  const ledge = (w: Wall, s0: number, s1: number, z: number, roof: number, piers: number[]) => {
    w.level('stone', s0, s1, z, -0.6, 0)
    w.behind('stone', s0, s1, roof, z, -0.6)
    if (detail) for (const s of piers) w.block('stone', s - 0.65, s + 0.65, z, z + 0.4, -0.6, 0, { bevel: 0.15, back: true })
  }
  // Main Street: the portal two bays wide and two storeys high.
  {
    const w = shaft[3], m = SHAFT
    const F = 4.4, P = 2.15
    const portal: Hole = {
      s: m, w: 2 * P, z0: F, z1: 12.1, depth: 1.3,
      back: [[F, 6.9, 'entrance'], [6.9, 8, 'window'], [8, 12.1, detail ? 'window' : 'nickel']],
    }
    openings(w, 0, w.L - CHAMFER, 0, 14.2, [
      ...[-7, -4.2, 4.2, 7].map((o) => F2(m + o)), ...[-CORNER, CORNER].map((o) => F2(m + o, 1.2)),
      ...[-5.6, 5.6].map((o) => show(w, m + o, 4.2)), ...[-CORNER, CORNER].map((o) => show(w, m + o, 1.7)),
    ], [portal])
    // Nickel-silver frame, then the grille's posts and rails.
    for (const s of [-1, 1]) {
      const [a, b] = [m + s * P, m + s * (P - 0.35)].sort((x, y) => x - y)
      w.block('nickel', a, b, F, 12.1, -1.3, -0.95)
      const [c, d] = [m + s * 0.72 - 0.09, m + s * 0.72 + 0.09]
      if (detail) w.block('nickel', c, d, F, 12.1, -1.3, -1.1)
    }
    if (detail) w.block('nickel', m - P, m + P, 7.9, 8.15, -1.3, -1.05, { under: true })
    if (detail) w.block('nickel', m - P, m + P, 6.8, 6.98, -1.3, -1.1, { under: true })
    if (detail) {
      w.block('nickel', m - P, m + P, 11.75, 12.1, -1.3, -0.95, { under: true })
      for (const z of [9, 9.95, 10.9]) w.block('nickel', m - P, m + P, z - 0.06, z + 0.06, -1.3, -1.2)
      for (const s of [-1.5, -1.12, -0.36, 0, 0.36, 1.12, 1.5]) w.block('nickel', m + s - 0.05, m + s + 0.05, 8.15, 11.75, -1.3, -1.2)
      for (const s of [-1.25, 0, 1.25]) w.block('nickel', m + s - 0.04, m + s + 0.04, F, 6.8, -1.3, -1.22)
    }
    // The hotel's canopy, hung in the portal and running out over the pavement.
    w.block('nickel', m - 2.5, m + 2.5, 8.25, 8.45, 0, 2.6, { under: true })
    if (detail) for (const s of [-2.2, -0.75, 0.75, 2.2]) w.block('nickel', m + s - 0.07, m + s + 0.07, 7.95, 8.25, 0, 2.4, { under: true })
    // The lanterns each side of the door.
    for (const s of [-1, 1]) {
      w.block('entrance', m + s * 2.85 - 0.17, m + s * 2.85 + 0.17, 6.6, 7.6, 0, 0.36, { under: true })
      if (detail) w.block('nickel', m + s * 2.85 - 0.23, m + s * 2.85 + 0.23, 7.6, 7.8, 0, 0.43, { under: true })
      if (detail) w.block('nickel', m + s * 2.85 - 0.12, m + s * 2.85 + 0.12, 6.4, 6.6, 0, 0.28, { under: true })
    }
    for (const [a, b] of [[0, m - P - 0.01], [m + P + 0.01, w.L - CHAMFER]]) w.block('roof', a, b, 0, 5.55, 0, 0.06)
  }
  // Fourth Street, the tower's half and then the thirteen bays of the base.
  {
    const w = shaft[0], m = SHAFT
    openings(w, CHAMFER, w.L, 0, 14.2, [
      ...BAYS.map((o) => F2(m + o)), ...[-CORNER, CORNER].map((o) => F2(m + o, 1.2)),
      ...[-5.6, 0, 5.6].map((o) => show(w, m + o, 4.2)), ...[-CORNER, CORNER].map((o) => show(w, m + o, 1.7)),
    ])
    w.block('roof', CHAMFER, w.L, 0, 5.55, 0, 0.06)

    plinthCorner(shaft[3], w, 5.55)

    const e = new Wall([X0, YS], [X1, YS])
    const c = evenly(13, 2.76, e.L)
    const door: Hole = { s: c[0], w: 2.2, z0: 3.6, z1: 6.8, depth: 0.9, back: [[3.6, 6.1, 'entrance'], [6.1, 6.8, 'window']] }
    openings(e, 0, e.L - CHAMFER, 0, 14, [
      ...c.map((s) => F2(s)), ...c.slice(3).map(F1), ...c.slice(8).map(B1), show(e, (c[1] + c[2]) / 2, 4, 5, 7.6),
    ], [door])
    // Nickel jambs, marble lintel and crest of the second entrance.
    for (const s of [-1.24, 1.24]) e.block('nickel', c[0] + s - 0.14, c[0] + s + 0.14, 3.6, 8.1, 0, 0.12, { under: true })
    e.rect('nickel', c[0] - 1.1, c[0] + 1.1, 6.8, 7, 0.06)
    e.rect('nickel', c[0] - 1.1, c[0] + 1.1, 7.6, 7.85, 0.06)
    e.rect('nickel', c[0] - 0.35, c[0] + 0.35, 7.85, 8.35, 0.06)
    for (const [a, b, z] of [[0, c[0] - 1.38, 4.6], [c[0] + 1.38, c[7] + 1.38, 4.6], [c[7] + 1.38, e.L - CHAMFER, 2]]) e.block('roof', a, b, 0, z, 0, 0.06)
    // Church Street, a storey lower, with the loading dock at the north end.
    const f = new Wall([X1, YS], [X1, Y1])
    // The bays of the wall above, and one more at the ledge's end.
    const d = Array.from({ length: 13 }, (_, i) => Y0 - YS + 17 + (i - 6.5) * 2.8)
    openings(f, CHAMFER, f.L - CHAMFER, 0, 14, [
      ...d.map((s) => F2(s)), ...d.map(F1), ...d.slice(0, 11).map(B1), pane((d[11] + d[12]) / 2, 4.2, 0.3, 4.4, 'lead'),
    ])
    const dock = (d[11] + d[12]) / 2
    f.block('roof', CHAMFER, dock - 2.15, 0, 2, 0, 0.06)
    f.block('roof', dock + 2.15, f.L - CHAMFER, 0, 2, 0, 0.06)
    arris(e, f, 0, 14, 0, true)
    plinthCorner(e, f, 2)
    ledge(e, 0, e.L - CHAMFER, 14, 13.3, c.slice(0, -1).map((s) => s + 1.38))
    ledge(f, CHAMFER, Y0 - YS, 14, 13.3, [])
    slab('roof', X0, X1 - 0.6, YS + 0.6, Y0, 13.3)
  }
  // The Main Street ledge of the north arm: shops below, one bay deep.
  {
    const w = new Wall([XW, Y1], [XW, YT]), n = new Wall([LEDGE, Y1], [XW, Y1])
    const c = evenly(4, 2.8, w.L)
    openings(w, CHAMFER, w.L, 0, 14.2, [...c.map((s) => F2(s)), show(w, (c[0] + c[1]) / 2, 4.2), show(w, (c[2] + c[3]) / 2, 4.2)])
    w.block('roof', CHAMFER, w.L, 0, 5.1, 0, 0.06)
    n.face(-CHAMFER, n.L - CHAMFER, 0, 14.2)
    arris(n, w, 0, 14.2, 0, true)
    n.block('roof', -CHAMFER, n.L - CHAMFER, 0, 5.1, 0, 0.06)
    plinthCorner(n, w, 5.1)
    ledge(w, CHAMFER, w.L, 14.2, 13.4, c.slice(0, -1).map((s) => s + 1.4))
    ledge(n, 0, n.L - CHAMFER, 14.2, 13.4, [])
    slab('roof', XW + 0.6, LEDGE, YT, Y1 - 0.6, 13.4)
  }
  // The tower's two other sides, mostly buried in the base.
  shaft[1].face(0, shaft[1].L - CHAMFER, 13, 14.2)
  shaft[1].face(YC - YS, shaft[1].L - CHAMFER, COURT, 13)
  shaft[2].face(CHAMFER, X0 - XA, COURT, 14.2)
  shaft[2].face(X0 - LEDGE, 2 * SHAFT - CHAMFER, 13.4, 14.2)

  // A floor at z = 0 with a point at every bay on the streets. The map takes
  // the lowest vertex in each 2 m of plan for the model's feet; without these
  // it would find window sills up the slope and tilt its reading of the base.
  {
    const edge = (n: number, a: XY, b: XY): V3[] => Array.from({ length: n }, (_, i) => [a[0] + ((b[0] - a[0]) * i) / n, a[1] + ((b[1] - a[1]) * i) / n, 0])
    const ring = [...edge(15, [XW, Y1], [XW, YS]), ...edge(24, [XW, YS], [X1, YS]), ...edge(15, [X1, YS], [X1, Y1]), [X1, Y1, 0] as V3]
    ring.forEach((q, i) => parts.roof.tri([-3, -5, 0], ring[(i + 1) % ring.length], q))
  }

  const lit = (p: V3, n: V3) => Math.min(1, Math.max(0, (p[2] - 68) / 6)) * (n[2] > 0.7 ? 0.35 : 0.9)
  const swatch: Record<Mat, { name: string; color: number; roughness?: number }> = {
    stone: finish('limestone', 0xe6dac6),
    lead: finish('lead-spandrel', 0x66707c),
    window: { ...PALETTE.window, color: 0x849aa5 },
    roof: finish('roof', 0xaeaeaa),
    nickel: finish('nickel-silver', 0xa9a595, 0.6),
    entrance: { ...PALETTE.entrance, color: 0x8d7a62 },
  }
  return (Object.keys(parts) as Mat[]).map((m) => ({
    part: parts[m], material: { ...swatch[m], ...(m === 'stone' ? { floodlight: lit } : {}) },
  }))
}

for (const detail of [false, true]) {
  const parts = build(detail)
  if (process.env.STATS) for (const { part, material } of parts) console.log(material.name, part.triangles)
  const triangles = parts.reduce((n, { part }) => n + part.triangles, 0)
  const glb = writeGlb('Reynolds Building', parts, {
    license: 'CC0-1.0', bearing: 352.6, elevation: 0, anchor: [36.09886, -80.24362], height: 118.7,
    frame: 'Y up, -Z north, +X east, metres; origin at the ground anchor',
  })
  const [maxTriangles, maxBytes] = detail ? [40000, 1.5e6] : [6500, 250_000]
  if (triangles > maxTriangles || glb.length > maxBytes) throw new Error(`over budget: ${triangles} triangles, ${glb.length} bytes`)
  const out = new URL(`../models/wsnc-reynolds-building${detail ? '.detail' : ''}.glb`, import.meta.url).pathname
  await Bun.write(out, glb)
  console.log(`${out}: ${triangles} triangles, ${(glb.length / 1024).toFixed(0)} KiB`)
}
