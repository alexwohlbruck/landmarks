/**
 * Disney's Grand Floridian Resort & Spa, the main building with its monorail
 * station, 1988. Procedural, CC0-1.0.
 * bun generators/wdw-grand-floridian.ts   (writes the low and the detail model)
 *
 * Frame: bearing 353, so x runs along the front to the east and y to the north;
 * the anchor is in the middle of the block. y = 0 is the ground, 1.2 m over
 * the lowest lidar return near by.
 *
 * Measured, USGS 3DEP lidar FL_Peninsular_FDEM_Orange_2018, less 1.2 m: the
 *   spire 45.1 (its vane to 46.7), the atrium roof's deck 28.2 and eaves 21.7, the turrets'
 *   tips 28.1, 28.1, 29.4 and 31.7, the wings' ridges 23.4 and 23.7 over eaves at
 *   18, flat roofs 21.6 and 11.4, the long roof 11.3 to 16.2, the low ring 9 to
 *   11.3, the south pavilions 11.1 and 12.1, the service court 8.6, the station's
 *   ridge 16.6 and lookout 22, the canopy 4.8 and 6, the monorail beams 6.4; and
 *   the place of every gable. Checked by scaling the lagoon photo from the spire's
 *   eave to the front wing's: the storeys and turret tips agree within about 0.5 m.
 * Plan: OSM relation/5329045 and way/1524239696, with the lidar and USGS NAIP.
 * Scaled in photos: storey floors (6, 10.8 and 14 m), bays, window groups,
 *   the belvedere's stages, porches, fretwork, gable trusses, louvred dormers.
 * Colours: daylight photos of 2008 to 2022; the roof's red is drawn a little lighter.
 *
 * The monorail station is part of the model: it is joined to the main building
 *   by a two-storey link and the entrance canopy hangs on it. Its upper floor is
 *   open, with a trough where the two beams run through. Its roof and south-east side
 *   are in the photos; its ends and west side, the platforms and the doors are estimated.
 * The entrance canopy is being rebuilt until early 2027, so it is drawn plain: two
 *   white slabs on posts, in the outline and at the heights of 2018. Redo it when
 *   the new one is open and photographed. Source (look-only, a news page):
 *   https://www.mousehacking.com/blog/disney-world-hotel-refurbishment-schedule
 * Estimated: the balconies on the north turret's east face, as on the south one; the
 *   link's windows; the service court's windows; glass over the east porch, which
 *   is dark between white ribs in NAIP and gave gaps in the lidar.
 * Plain, for want of an open photo: the walls round the ballroom roof, the
 *   north-west end, the yard.
 * Left out: clapboards, downpipes, shutters, roof plant, the grounds; the
 *   lodges, Villas, convention centre, pool buildings and covered walk
 *   (way/357261698), which are separate buildings.
 * Lettering: no photo shows a name sign on this building, so there is none.
 * Night: carriage lamps on the porches and the arcade, lit in the dusk photo.
 * Bare metal: none; the vanes are thin and dark against the sky.
 *
 * Architects: Wimberly Allison Tong & Goo carried out Disney's design:
 *   https://en.wikipedia.org/wiki/Disney%27s_Grand_Floridian_Resort_%26_Spa
 *
 * Photos, all openly licensed:
 *   Disneygrandfloridian.jpg (front, dusk), Scdis32, CC BY 3.0,
 *     https://commons.wikimedia.org/wiki/File:Disneygrandfloridian.jpg
 *   US Magic Kingdom 1211 (8) (16629161043).jpg (from the lagoon, SE), Diego Tirira, CC BY-SA 2.0,
 *     https://commons.wikimedia.org/wiki/File:US_Magic_Kingdom_1211_(8)_(16629161043).jpg
 *   Grand Floridian Resort & Spa (from the lagoon, 10 March 2022), Andres Alvarado, CC BY-SA 2.0,
 *     https://www.flickr.com/photos/104082864@N04/52369095053/
 *   Walt Disney Grand Floridian Resort (east wing, 21 May 2008), Michael Gray, CC BY-SA 2.0,
 *     https://www.flickr.com/photos/kathika/2530887259/
 *   Walt Disney Grand Floridian Resort (atrium from the east, 21 May 2008), Michael Gray, CC BY-SA 2.0,
 *     https://www.flickr.com/photos/kathika/2531702446/
 *   Walt Disney World - Disney's Grand Floridian Resort & Spa - Main Building - Victorian Architecture (south-east corner, 14 July 2012), Jared, CC BY 2.0,
 *     https://www.flickr.com/photos/jared422/7630468890/
 *   Grand Floridian Resort - Disney World (from the east lawn, 30 November 2016), Jaimie Michaels, CC BY 2.0,
 *     https://www.flickr.com/photos/166704778@N03/46253468862/
 *   Disney's Grand Floridian Resort and Spa - The side of the main building, looking toward Gasparilla's Grill & Games.jpg (north-east wing, 2007), LlamasTasteFunny, Public domain,
 *     https://commons.wikimedia.org/wiki/File:Disney%27s_Grand_Floridian_Resort_and_Spa_-_The_side_of_the_main_building,_looking_toward_Gasparilla%27s_Grill_%26_Games.jpg
 *   The Grand (from across the lagoon, 24 August 2016), Chad Sparkes, CC BY 2.0,
 *     https://www.flickr.com/photos/chad_sparkes/29333601715/
 */
import { Part, type V3 } from './mesh'
import { Face, brackets, faces, fill, inset, panes, rim, shaded, shell, type Rect, type XY } from './closer-kit'
import { PALETTE, finish } from './palette'
import { ears, paint, writeBoth } from './wdw-dolphin'

// x runs east along the building, y north, z up from the ground. Metres.

const WHITE = finish('white-clapboard', 0xf3f2ee)
const RED = finish('red-shingle', 0xb04a3e)
/** The backs of balconies, porches and open gables, which the photos show grey in their own shade. */
const RECESS = finish('shaded-clapboard', 0xd0d6da)

/** Floors of the guest storeys, the eaves over them, and the flat roof behind. */
const L2 = 6, L3 = 10.8, L4 = 14, EAVE = 18, FLAT = 21.6
/** The porch roof's edge, and where it meets the wall. */
const PORCH = 5.2

const sideOf = (n: XY): XY => [-n[1], n[0]]
const octagon = ([x, y]: XY, r: number): XY[] => Array.from({ length: 8 }, (_, i): XY => {
  const a = (i - 0.5) / 4 * Math.PI, k = r / Math.cos(Math.PI / 8)
  return [x + k * Math.cos(a), y + k * Math.sin(a)]
})

export function grandFloridian(detail: boolean) {
  const P = () => new Part()
  const white = P(), red = P(), roof = P(), win = P(), shade = P(), glass = P(), lamp = P()

  // --- Pieces -------------------------------------------------------------
  /** A sloping roof: any ring in plan, `z` giving its height. */
  const slope = (p: Part, ring: XY[], z: (x: number, y: number) => number) => {
    const e = 1, [x, y] = ring[0], n0: V3 = [z(x, y) - z(x + e, y), z(x, y) - z(x, y + e), 1], l = Math.hypot(...n0)
    const n: V3 = [n0[0] / l, n0[1] / l, n0[2] / l]
    for (const t of ears(ring)) p.tri(...(t.map((i) => [...ring[i], z(...ring[i])]) as [V3, V3, V3]), undefined, undefined, undefined, [n, n, n])
  }
  /** One roof face, or any flat quad, facing up and away from the building. */
  const plane = (p: Part, v: V3[]) => {
    const [a, b, c, d] = v, u = [c[0] - a[0], c[1] - a[1], c[2] - a[2]], w = [d[0] - b[0], d[1] - b[1], d[2] - b[2]]
    let n: V3 = [u[1] * w[2] - u[2] * w[1], u[2] * w[0] - u[0] * w[2], u[0] * w[1] - u[1] * w[0]]
    const l = Math.hypot(...n) * (n[2] < 0 ? -1 : 1) || 1
    n = [n[0] / l, n[1] / l, n[2] / l]
    shaded(p, v, [n, n, n, n])
  }
  /**
   * A hipped roof over `ring`: a white eave standing `over` out, and red
   * slopes to `tops`, one point for each corner. `skip` leaves faces out.
   */
  const hip = (ring: XY[], over: number, z: number, tops: V3[], o: { skip?: number[]; fascia?: number; soffit?: boolean; gap?: number } = {}) => {
    const out = inset(ring, -over), h = o.fascia ?? 0.4
    out.forEach((a, i) => {
      if (o.skip?.includes(i)) return
      const j = (i + 1) % out.length, b = out[j], f = new Face(a, b)
      f.panel(white, { s0: 0, s1: f.length, z0: z - h, z1: z })
      if (o.soffit !== false) shaded(white, [[...a, z - h], [...b, z - h], [...ring[j], z - h], [...ring[i], z - h]], [[0, 0, -1], [0, 0, -1], [0, 0, -1], [0, 0, -1]])
      plane(red, [[...a, z], [...b, z], tops[j], tops[i]])
      if (detail && o.gap) {
        const w = new Face(ring[i], ring[j]), n = Math.round(w.length / o.gap)
        for (let k = 0; k <= n && w.length > 1.5; k++) {
          const s = 0.3 + (w.length - 0.6) * k / Math.max(1, n)
          w.block(white, { s0: s - 0.1, s1: s + 0.1, z0: z - h - 0.55, z1: z - h }, 0, over * 0.75, { ends: true, top: false, under: true })
        }
      }
    })
  }
  const spire = (ring: XY[], over: number, z: number, tip: V3, o: Parameters<typeof hip>[4] = {}) => hip(ring, over, z, ring.map(() => tip), o)
  /** A weather vane: a slim mast. */
  const vane = ([x, y, z]: V3, h: number) => {
    const r = octagon([x, y], detail ? 0.1 : 0.14).filter((_, i) => i % 2 === 0)
    shell(white, r, r.map(() => [x, y]), z - 0.3, z + h)
    // Its arrow, flying to one side.
    if (detail) for (const [a, b, k] of [[-0.5, 1, 1], [1, -0.5, -1]]) { const f = new Face([x + a, y], [x + b, y]), t = z + h; paint(white, f, (k > 0 ? [[0, t - 0.4], [1.5, t - 0.22], [0, t - 0.04]] : [[1.5, t - 0.4], [1.5, t - 0.04], [0, t - 0.22]]) as XY[]) }
  }

  /** A window `w` wide standing on `z`; `round` gives it a semicircular head, or a flatter one. */
  const light = (f: Face, s: number, z: number, w: number, h: number, round = 0, d = 0.08) => {
    const n = detail ? 8 : 4
    const shape = (g: number): XY[] => {
      const r = w / 2 + g, rise = round * w / 2 + g, spring = z + h - round * w / 2
      if (!round) return [[s - r, z - g], [s + r, z - g], [s + r, z + h + g], [s - r, z + h + g]]
      return [[s - r, z - g], [s + r, z - g], ...Array.from({ length: n + 1 }, (_, i): XY => { const a = i / n * Math.PI; return [s + r * Math.cos(a), spring + rise * Math.sin(a)] })]
    }
    if (detail) paint(white, f, shape(0.16), d - 0.03)
    panes(win, 1, 1, z, () => paint(win, f, shape(0), d), (v) => [(f.from(v) - s) / w + 0.5, (v[2] - z) / h])
    if (detail) {
      f.panel(white, { s0: s - 0.05, s1: s + 0.05, z0: z, z1: z + h - 0.05 }, d + 0.03)
      const bar = round ? z + h - round * w / 2 : z + h / 2
      f.panel(white, { s0: s - w / 2, s1: s + w / 2, z0: bar - 0.05, z1: bar + 0.05 }, d + 0.03)
    }
  }
  /** `n` windows side by side about `s`. The low model runs plain ones together. */
  const group = (f: Face, s: number, z: number, n: number, w: number, h: number, round = 0, gap = 0.35) => {
    if (!detail && !round) { light(f, s, z, n * w + (n - 1) * gap, h); return }
    for (let i = 0; i < n; i++) light(f, s + (i - (n - 1) / 2) * (w + gap), z, w, h, round)
  }
  /** A carriage lamp on a wall or a post. */
  const lantern = (f: Face, s: number, z: number, d: number, r = 0.2) => {
    f.block(lamp, { s0: s - r, s1: s + r, z0: z, z1: z + r * 3 }, d, d + r * 2, { ends: detail, top: detail, under: detail })
    if (detail) f.block(shade, { s0: s - r * 1.4, s1: s + r * 1.4, z0: z + r * 3, z1: z + r * 4 }, d - 0.1, d + r * 2.4)
  }
  /**
   * A railing on the line `d` out of the wall: a rail on posts and slats close
   * up, one white band from afar.
   */
  const railing = (f: Face, s0: number, s1: number, z: number, d: number, h = 1.05) => {
    if (!detail) { f.panel(white, { s0, s1, z0: z, z1: z + h }, d); return }
    f.block(white, { s0, s1, z0: z + h - 0.12, z1: z + h }, d - 0.12, d, { ends: false, top: true, under: false })
    f.panel(white, { s0, s1, z0: z + 0.08, z1: z + 0.2 }, d)
    const n = Math.max(2, Math.round((s1 - s0) / 0.46))
    for (let i = 0; i < n; i++) { const s = s0 + (s1 - s0) * (i + 0.5) / n; f.panel(white, { s0: s - 0.1, s1: s + 0.1, z0: z + 0.2, z1: z + h - 0.12 }, d - 0.02) }
  }
  type Open = Rect & { n: number; rail?: boolean; arches?: boolean; glazed?: 'door' | 'wall' | 'round'; lamps?: boolean; deep?: number }
  /**
   * An open storey: balconies, a porch or an arcade of `n` bays let into the
   * wall, with posts and fretwork along the front.
   */
  const open = (f: Face, o: Open) => {
    const w = (o.s1 - o.s0) / o.n, D = o.deep ?? 1.5, h = o.z1 - o.z0, d = detail ? -D : 0.03, t = f.along
    f.panel(shade, o, d)
    if (detail) {
      const v = (s: number, z: number, e: number) => f.at(s, z, e)
      shaded(shade, [v(o.s0, o.z0, -D), v(o.s1, o.z0, -D), v(o.s1, o.z0, 0), v(o.s0, o.z0, 0)], Array(4).fill([0, 0, 1]))
      shaded(shade, [v(o.s0, o.z1, -D), v(o.s1, o.z1, -D), v(o.s1, o.z1, 0), v(o.s0, o.z1, 0)], Array(4).fill([0, 0, -1]))
      shaded(shade, [v(o.s0, o.z0, -D), v(o.s0, o.z1, -D), v(o.s0, o.z1, 0), v(o.s0, o.z0, 0)], Array(4).fill(t))
      shaded(shade, [v(o.s1, o.z0, -D), v(o.s1, o.z1, -D), v(o.s1, o.z1, 0), v(o.s1, o.z0, 0)], Array(4).fill([-t[0], -t[1], 0]))
    }
    for (let i = 0; i <= o.n; i++) {
      const s = o.s0 + i * w
      if (i < o.n) {
        const m = s + w / 2, kind = o.glazed ?? 'door'
        if (kind === 'door') light(f, m, o.z0 + 0.05, Math.min(2.4, w * 0.6), 2.25, 0, d + 0.05)
        else if (kind === 'round') for (const q of w > 3.4 && detail ? [-0.24, 0.24] : [0]) light(f, m + q * w, o.z0 + 0.1, w > 3.4 && detail ? w * 0.4 : w * 0.66, h * 0.76, detail ? 1 : 0.6, d + 0.05)
        else light(f, m, o.z0 + 0.1, w * 0.74, h * 0.74, 0, d + 0.05)
        if (o.lamps && i % 2 === (detail ? i % 2 : 0)) lantern(f, m + w * 0.42, o.z0 + 1.9, d, detail ? 0.2 : 0.34)
      }
      const p = detail ? 0.11 : 0.16, a = Math.max(o.s0, s - p), b = Math.min(o.s1, s + p)
      if (detail) f.block(white, { s0: a, s1: b, z0: o.z0, z1: o.z1 }, -0.2, 0.05, { ends: true, top: false, under: false })
      else f.panel(white, { s0: a, s1: b, z0: o.z0, z1: o.z1 }, 0.16)
      // Fretwork: a slatted frieze, with a scroll in each corner.
      if (detail && i < o.n) {
        const L = s + p, R = s + w - p, r = Math.min(0.75, w * 0.2), g = 0.02
        paint(white, f, [[L, o.z1 - 0.34 - r], [L + 0.12, o.z1 - 0.34 - r], [L + r * 0.45, o.z1 - 0.34 - r * 0.45], [L + r, o.z1 - 0.34], [L, o.z1 - 0.34]], g)
        paint(white, f, [[R, o.z1 - 0.34 - r], [R, o.z1 - 0.34], [R - r, o.z1 - 0.34], [R - r * 0.45, o.z1 - 0.34 - r * 0.45], [R - 0.12, o.z1 - 0.34 - r]], g)
      }
    }
    f.panel(white, { s0: o.s0, s1: o.s1, z0: o.z1 - (detail ? 0.34 : 0.4), z1: o.z1 }, detail ? 0.03 : 0.12)
    if (o.rail !== false) railing(f, o.s0, o.s1, o.z0, detail ? 0 : 0.1)
  }
  /** Walls round a ring. `put` dresses a face and may ask for holes; `skip` leaves out what nobody sees. */
  const body = (ring: XY[], z0: number, z1: number, put: Record<number, (f: Face) => Open[] | void> = {}, skip: number[] = [], band: number[] = []) =>
    faces(ring).forEach((f, i) => {
      if (skip.includes(i)) return
      const holes = put[i]?.(f) ?? []
      f.wall(white, { s0: 0, s1: f.length, z0, z1 }, detail ? holes : [])
      for (const o of holes) open(f, o)
      if (detail) for (const z of band) f.block(white, { s0: 0, s1: f.length, z0: z - 0.12, z1: z + 0.12 }, 0, 0.14, { ends: false, top: true, under: true })
    })

  /**
   * A gabled dormer on a roof that rises `m` a metre behind it, its foot at
   * `z0` and its tip at `z1`. `kind` is what stands in the gable.
   */
  const dormer = (at: XY, n: XY, w: number, z0: number, z1: number, m: number, kind: 'fret' | 'louvre' | 'window') => {
    const t = sideOf(n), a: XY = [at[0] - t[0] * w / 2, at[1] - t[1] * w / 2], b: XY = [at[0] + t[0] * w / 2, at[1] + t[1] * w / 2]
    const f = new Face(a, b), pitch = kind === 'louvre' ? 1.1 : 0.95, zs = z1 - w / 2 * pitch, over = kind === 'louvre' ? 0.15 : 0.35
    const back = (z: number) => -Math.max(0, (z - z0) / m), O = kind === 'louvre' ? 0.12 : 0.4, ze = zs - over * pitch
    for (const [s, k] of [[-over, 0], [w + over, 1]]) {
      const v: V3[] = [f.at(s, ze, O), f.at(w / 2, z1, O), f.at(w / 2, z1, back(z1)), f.at(s, ze, back(ze))]
      plane(red, v)
      if (detail) { const u = f.along, q = k ? -1 : 1, nn: V3 = [u[0] * q * 0.7, u[1] * q * 0.7, -0.7]; shaded(white, v, [nn, nn, nn, nn]) }
      // The cheek under it.
      const c = k ? w : 0, u = f.along, o: V3 = k ? u : [-u[0], -u[1], 0]
      shaded(white, [f.at(c, z0, 0), f.at(c, zs, 0), f.at(c, zs, back(zs)), f.at(c, z0, 0)], [o, o, o, o])
    }
    const gable: XY[] = [[0, z0], [w, z0], [w, zs], [w / 2, z1], [0, zs]]
    paint(kind === 'fret' ? shade : white, f, gable, 0)
    const e = kind === 'louvre' ? 0.12 : detail ? 0.24 : 0.34
    if (kind === 'fret') {
      const d = detail ? O + 0.03 : O
      // The white edge of the gable, its beam, and the sill.
      for (const s of [-1, 1]) {
        const x = (q: number) => w / 2 + s * q
        paint(white, f, [[x(0), z1], [x(w / 2 + over), ze], [x(w / 2 + over), ze - e * 1.3], [x(0), z1 - e * 1.4]], d)
        f.panel(white, { s0: s < 0 ? 0 : w - e * 0.7, s1: s < 0 ? e * 0.7 : w, z0, z1: zs }, detail ? 0.35 : 0.1)
        if (detail) paint(white, f, [[x(0), zs + 0.02], [x(0.14), zs + 0.02], [x(w * 0.24), zs + (z1 - zs) * 0.5], [x(w * 0.24 - 0.14), zs + (z1 - zs) * 0.56]], d - 0.04)
      }
      f.panel(white, { s0: 0, s1: w, z0: zs - e * 0.5, z1: zs + e * 0.5 }, d - 0.03)
      if (detail) {
        f.panel(white, { s0: w / 2 - 0.08, s1: w / 2 + 0.08, z0: zs, z1: z1 - 0.2 }, d - 0.02)
        light(f, w / 2, z0 + 0.35, w * 0.6, (zs - z0) * 0.66)
        railing(f, 0, w, z0, 0.3, 0.7)
      } else light(f, w / 2, z0 + 0.4, w * 0.5, (zs - z0) * 0.7)
    } else if (kind === 'window') light(f, w / 2, z0 + (zs - z0) * 0.3, w * 0.42, (z1 - z0) * 0.55, 1)
    else if (detail) for (let k = 0; k < 3; k++) f.panel(shade, { s0: w * 0.2, s1: w * 0.8, z0: z0 + 0.3 + k * 0.4, z1: z0 + 0.48 + k * 0.4 }, 0.03)
  }

  /** An eight-sided corner turret with its spire and dormers. */
  const turret = (c: XY, r: number, over: number, z0: number, eave: number, tip: number, dorm: { on: number[]; w: number; h: number; kind: 'fret' | 'louvre' },
    put: Record<number, (f: Face) => Open[] | void>, skip: number[], band: number[]) => {
    const ring = octagon(c, r)
    body(ring, z0, eave, put, skip, band)
    spire(ring, over, eave, [...c, tip], { gap: 9, skip: [] })
    vane([...c, tip], 1.5)
    const m = (tip - eave) / (r + over)
    for (const i of dorm.on) {
      const a = i / 4 * Math.PI, n: XY = [Math.cos(a), Math.sin(a)], q = r + over - 0.7
      dormer([c[0] + n[0] * q, c[1] + n[1] * q], n, dorm.w, eave + 0.7 * m, eave + 0.7 * m + dorm.h, m, dorm.kind)
    }
  }

  // --- The atrium: a long octagon under the great hipped roof --------------
  const AT: XY[] = [[-8.4, -50], [-2.4, -56], [32.4, -56], [38.4, -50], [38.4, -41.2], [31.2, -34], [-1.2, -34], [-8.4, -41.2]]
  const DECK = 28.2
  const deck: XY[] = [[-1.6, -48.2], [0.8, -50.6], [29.2, -50.6], [31.6, -48.2], [31.6, -43.6], [29.2, -41.4], [0.8, -41.4], [-1.6, -43.6]]
  /** Three storeys of windows, arched at the top. */
  const rows = (n: number, at: number[] = [0.5]) => (f: Face) => {
    for (const k of at) {
      group(f, f.length * k, 17.2, n, 1.55, 2.5, 1)
      group(f, f.length * k, L4 + 0.7, n, 1.55, 1.7)
      group(f, f.length * k, 11.9, n, 1.55, 1.5)
    }
  }
  body(AT, 9.4, 21.5, { 3: rows(3), 4: rows(2), 7: rows(3), 0: rows(2), 2: rows(2), 6: rows(2) }, [], [L4 - 0.2, 16.6])
  hip(AT, 0.7, 21.7, deck.map((p): V3 => [...p, DECK]), { gap: 2.6 })
  // The deck's two grey halves, the shingles between them, and the railings.
  const half = (ring: XY[]) => {
    fill(roof, ring, DECK + 0.02)
    for (const f of faces(inset(ring, 0.15))) {
      railing(f, 0, f.length, DECK, 0, 1)
      const b = new Face([f.at(f.length, 0)[0], f.at(f.length, 0)[1]], f.a)
      railing(b, 0, b.length, DECK, 0, 1)
    }
  }
  half([deck[0], deck[1], [10, -50.6], [10, -41.4], deck[6], deck[7]])
  half([[20.4, -50.6], deck[2], deck[3], deck[4], deck[5], [20.4, -41.4]])
  fill(red, [[10, -50.6], [20.4, -50.6], [20.4, -41.4], [10, -41.4]], DECK)

  // --- The belvedere on top of it.
  const TC: XY = [15.2, -46], ring = (r: number) => octagon(TC, r)
  shell(white, ring(4), ring(3.6), DECK - 0.1, 29.2)
  shell(white, ring(3.6), ring(4.6), 29.2, 29.9)
  shell(white, ring(4.6), ring(4.6), 29.9, 30.1)
  rim(white, ring(4.6), ring(3.3), 30.1)
  for (const f of faces(ring(4.55))) {
    railing(f, 0, f.length, 30.1, 0, 1.1)
  }
  body(ring(3.45), 30.1, 34.3, Object.fromEntries([...Array(8).keys()].map((i) => [i, (f: Face) => group(f, f.length / 2, 31.2, 2, 0.75, 2.1, 0, 0.22)])))
  hip(ring(3.45), 1.35, 34.5, ring(3.4).map((p): V3 => [...p, 35.9]), { gap: 9 })
  shell(white, ring(3.3), ring(3.3), 35.7, 36.6)
  hip(ring(3.3), 0.25, 37, ring(1.95).map((p): V3 => [...p, 41]), { fascia: 0.45 })
  const mid = ring(1.95)
  mid.forEach((a, i) => { const b = mid[(i + 1) % 8]; plane(red, [[...a, 41], [...b, 41], [...TC, 45.1], [...TC, 45.1]]) })
  vane([...TC, 45.1], 1.6)
  for (let i = 0; i < 8; i++) {
    const a = i / 4 * Math.PI, n: XY = [Math.cos(a), Math.sin(a)]
    dormer([TC[0] + n[0] * 3.15, TC[1] + n[1] * 3.15], n, 0.95, 37.9, 40.1, 2.4, 'louvre')
  }

  // --- The front wing, its balconies to the south ---------------------------
  const FW: XY[] = [[-4.6, -67.4], [-1.6, -70.6], [32, -70.6], [35.4, -67.4], [35.4, -57], [-4.6, -57]]
  // Bay lines: six bays of 4.42 m under the six gables, a wide one beyond.
  const B0 = 1.9 + 1.6, BW = 4.42, B6 = B0 + 6 * BW
  body(FW, 0, EAVE, {
    0: (f) => [L2, L3, L4].map((z): Open => ({ s0: 0.4, s1: f.length - 0.3, z0: z, z1: z === L2 ? 9.6 : z + 2.9, n: detail ? 2 : 1, lamps: z === L2 })).concat({ s0: 0.4, s1: f.length - 0.3, z0: 0.2, z1: 4.2, n: detail ? 2 : 1, glazed: 'round' }),
    1: (f) => [
      ...[L3, L4].flatMap((z): Open[] => [{ s0: 0.2, s1: B0, z0: z, z1: z + 2.9, n: 1 }, { s0: B0, s1: B6, z0: z, z1: z + 2.9, n: 6 }, { s0: B6, s1: f.length - 0.9, z0: z, z1: z + 2.9, n: 1 }]),
      { s0: 0.2, s1: 8.2, z0: L2, z1: 9.6, n: 4, glazed: 'round', lamps: true }, { s0: 25.2, s1: f.length - 0.4, z0: L2, z1: 9.6, n: 4, glazed: 'round', lamps: true },
      { s0: 0.2, s1: 8.2, z0: 0.2, z1: 4.2, n: 4, glazed: 'round', lamps: true }, { s0: 25.2, s1: f.length - 0.4, z0: 0.2, z1: 4.2, n: 4, glazed: 'round', lamps: true },
    ],
  }, [4], [10.45])
  // The strip of porch roof along the front.
  const strip = (a: V3, b: V3, out: number, z = PORCH, rise = 0.8, e0 = 0, e1 = 0) => {
    const f = new Face([a[0], a[1]], [b[0], b[1]]), L = f.length
    f.block(white, { s0: -e0, s1: L + e1, z0: z - 0.35, z1: z }, 0, out, { ends: true, top: false, under: true })
    plane(red, [f.at(-e0, z, out), f.at(L + e1, z, out), f.at(L, z + rise, 0), f.at(0, z + rise, 0)])
  }
  strip([-4.6, -67.4, 0], [-1.6, -70.6, 0], 1, PORCH, 0.8, 0, 0.42); strip([-1.6, -70.6, 0], [7.6, -70.6, 0], 1, PORCH, 0.8, 0.42); strip([22.4, -70.6, 0], [34, -70.6, 0], 1)
  const RIDGE: [V3, V3] = [[4, -61.6, 23.7], [27.8, -61.6, 23.7]]
  hip(FW, 0.6, EAVE, [[4, -61.6, 23.7], RIDGE[0], RIDGE[1], [27.8, -61.6, 23.7], [30, -57, 23], [1, -57, 23]], { skip: [4], gap: 4.42 })
  new Face([RIDGE[1][0], -61.55], [RIDGE[0][0], -61.55]).panel(red, { s0: 0, s1: RIDGE[1][0] - RIDGE[0][0], z0: FLAT, z1: 23.7 })
  fill(roof, [[1, -61.6], [31, -61.6], [31, -56], [1, -56]], FLAT)
  fill(red, [[-4.6, -67.4], [35.4, -67.4], [35.4, -55.8], [-4.6, -55.8]], EAVE)
  const SL = (23.7 - EAVE) / (71.2 - 61.6)
  for (let i = 0; i < 6; i++) dormer([-1.6 + B0 + (i + 0.5) * BW, -70], [0, -1], 3.3, EAVE + 1.2 * SL, 21.75, SL, 'fret')
  dormer([-2.6, -68.6], [-0.73, -0.68], 3.1, EAVE + 0.7, 21.8, SL, 'fret')
  dormer([33.2, -68.4], [0.68, -0.73], 3.1, EAVE + 0.7, 21.8, SL, 'fret')
  // Its two slender turrets.
  const pairs = (f: Face) => { group(f, f.length / 2, 17.4, 2, 0.95, 2.4, 1, 0.3); group(f, f.length / 2, L4 + 0.5, 2, 1, 1.7, 0, 0.3); group(f, f.length / 2, 11.3, 2, 1, 1.7, 0, 0.3) }
  turret([-8, -61.8], 4, 0.75, 9, 21.4, 28.1, { on: [2, 3, 4, 5, 6, 7], w: 1.5, h: 2.3, kind: 'louvre' }, { 3: pairs, 4: pairs, 5: pairs, 6: pairs }, [0, 1], [L4 - 0.2, 16.6])
  turret([38.4, -61.8], 4, 0.75, 9, 21.4, 28.1, { on: [0, 1, 2, 5, 6, 7], w: 1.5, h: 2.3, kind: 'louvre' }, { 6: pairs, 7: pairs, 0: pairs, 1: pairs }, [3, 4], [L4 - 0.2, 16.6])

  // --- The two low storeys round the atrium ---------------------------------
  const LOW: XY[] = [[-17.4, -53], [-7, -63], [35.4, -63], [44.8, -53], [44.8, -38.6], [36, -29.8], [-7.4, -27.6], [-17.4, -37.6]]
  const two = (n: number, m = n) => (f: Face) => {
    for (let i = 0; i < m; i++) { const s = f.length * (i + 0.5) / m; group(f, s, 0.7, detail ? n : 1, detail ? 1.45 : f.length / m * 0.72, 3.1, detail ? 1 : 0.35); group(f, s, 6, detail ? n : 1, detail ? 1.45 : f.length / m * 0.72, 1.9, 0.3) }
  }
  body(LOW, 0, 9, { 0: two(2), 3: two(3, 3), 4: two(3, 2), 6: two(2), 7: two(2) }, [1, 2, 5], [5])
  hip(LOW, 0.5, 9, AT.map(([x, y]): V3 => [x, y, 11.3]), { gap: 3.4 })

  // The corner pavilion under the south-east turret, and its wide porch.
  const SE: XY[] = [[34, -68.2], [42.4, -68.2], [46.2, -64.4], [46.2, -58.8], [41.6, -54.2], [34, -54.2]]
  const three = (f: Face) => {
    const n = f.length > 6 ? 4 : 3
    group(f, f.length / 2, 6.4, n, 1.3, 1.9, 0.25, 0.25)
    group(f, f.length / 2, 0.5, n, 1.35, 3.2, 1, 0.3)
  }
  body(SE, 0, 9, { 0: three, 1: three, 2: three, 3: three }, [4, 5])
  hip(SE, 0.7, 9.1, [[36, -61.8, 11.6], [38.4, -65.6, 11.6], [42.2, -61.8, 11.6], [42.2, -61.8, 11.6], [38.4, -58, 11.6], [36, -58, 11.6]], { skip: [4, 5], gap: 3 })
  /** A porch roof on posts round the outside of `wall`, `out` wide. */
  const porch = (wall: XY[], sides: number[], out: number, o: { rise?: number; gap?: number; glazed?: number } = {}) => {
    const edge = inset(wall, -out), posts = inset(wall, -(out - 0.45)), F = faces(edge), W = faces(posts), z = PORCH
    for (const i of sides) {
      const j = (i + 1) % wall.length, a = edge[i], b = edge[j], f = F[i], w = W[i], top = z + (o.rise ?? 1)
      f.panel(white, { s0: 0, s1: f.length, z0: z - 0.35, z1: z })
      if (o.glazed) {
        // A shingled edge, and glass between white ribs behind it.
        const k = 1.3 / out, q = (p: XY, r: XY, t: number, h: number): V3 => [p[0] + (r[0] - p[0]) * t, p[1] + (r[1] - p[1]) * t, h]
        plane(red, [[...a, z], [...b, z], q(b, wall[j], k, z + 0.55), q(a, wall[i], k, z + 0.55)])
        plane(glass, [q(a, wall[i], k, z + 0.5), q(b, wall[j], k, z + 0.5), [...wall[j], z + 0.35], [...wall[i], z + 0.35]])
        const ribs = detail ? o.glazed : 4
        for (let r = 0; r <= ribs; r++) {
          const s = 0.1 + (f.length - 0.2) * r / ribs, e = detail ? 0.09 : 0.16
          plane(white, [f.at(s - e, z + 0.56, -1.2), f.at(s + e, z + 0.56, -1.2), f.at(s + e, z + 0.42, -out), f.at(s - e, z + 0.42, -out)])
        }
      } else plane(red, [[...a, z], [...b, z], [...wall[j], top], [...wall[i], top]])
      shaded(white, [[...a, z - 0.35], [...b, z - 0.35], [...wall[j], z - 0.35], [...wall[i], z - 0.35]], Array(4).fill([0, 0, -1]))
      const n = Math.max(1, Math.round(w.length / (o.gap ?? (detail ? 3 : 4.5))))
      w.block(white, { s0: 0, s1: w.length, z0: 4.1, z1: z - 0.35 }, -0.15, 0, { ends: false, top: false, under: true })
      const bk = new Face(posts[j], posts[i]); bk.panel(white, { s0: 0, s1: bk.length, z0: 4.1, z1: z - 0.35 }, 0.15)
      for (let k = 0; k <= n; k++) {
        const s = w.length * k / n, p = detail ? 0.12 : 0.17
        for (const q of detail && k > 0 && k < n ? [-0.22, 0.22] : [0]) {
          const r = { s0: s + q - p, s1: s + q + p, z0: 0, z1: 4.1 }
          w.block(white, r, -0.24, 0, { ends: true, top: false, under: false })
          bk.panel(white, { ...r, s0: bk.length - r.s1, s1: bk.length - r.s0 }, 0.24)
        }
        if (k < n && detail) {
          const L = s + 0.3, R = s + w.length / n - 0.3, r = 0.7, y = 4.1
          paint(white, w, [[L, y - r], [L + 0.12, y - r], [L + r * 0.45, y - r * 0.45], [L + r, y], [L, y]], -0.05)
          paint(white, w, [[R, y - r], [R, y], [R - r, y], [R - r * 0.45, y - r * 0.45], [R - 0.12, y - r]], -0.05)
        }
        if (k < n && (detail || k % 2 === 0)) lantern(w, s + w.length / n / 2, 2.2, -out + 0.5, detail ? 0.2 : 0.34)
      }
      railing(w, 0, w.length, 0.15, -0.05, 0.95)
    }
  }
  porch(SE, [0, 1, 2, 3], 2.6)

  // --- The pavilion on the south lawn ---------------------------------------
  const SP: XY[] = [[7.8, -70.4], [7.8, -79.8], [10.8, -82.7], [19.2, -82.7], [22.2, -79.8], [22.2, -70.4]]
  body(SP, 4.1, 7, {}, [5], [6.5])
  SP.slice(0, 5).forEach((a, i) => {
    const f = new Face(a, SP[i + 1]), n = f.length > 8 ? 2 : 1
    const back = new Face(SP[i + 1], a); back.panel(shade, { s0: 0, s1: f.length, z0: 4.1, z1: 6.6 }, 0.3)
    for (let k = 0; k <= n; k++) {
      const s = f.length * k / n, p = 0.45
      f.block(white, { s0: Math.max(0, s - p), s1: Math.min(f.length, s + p), z0: 0, z1: 4.1 }, -0.8, 0, { ends: true, top: false, under: false })
      back.panel(white, { s0: Math.max(0, f.length - s - p), s1: Math.min(f.length, f.length - s + p), z0: 0, z1: 4.1 }, 0.8)
      if (k < n && detail) {
        const L = s + p, R = s + f.length / n - p
        paint(white, f, [[L, 3], [L + 0.15, 3], [L + 0.5, 3.6], [L + 1.1, 3.8], [R - 1.1, 3.8], [R - 0.5, 3.6], [R - 0.15, 3], [R, 3], [R, 4.1], [L, 4.1]], -0.1)
      }
    }
  })
  fill(shade, SP, 4.6, false)
  hip(SP, 0.6, 7.1, [[15, -70.6, 11.1], [15, -76.6, 11.1], [15, -76.6, 11.1], [15, -76.6, 11.1], [15, -76.6, 11.1], [15, -70.6, 11.1]], { skip: [5], gap: 2.6 })
  const door = new Face([7.8, -70.6], [22.2, -70.6])
  for (const s of [2.6, 7.2, 11.8]) { light(door, s, 0.1, detail ? 2.4 : 3, 3.3, detail ? 0 : 0); if (detail || s > 7) lantern(door, s + 2.2, 2.2, 0.05, detail ? 0.2 : 0.34) }

  // --- The two-storey pavilion to the south-west -----------------------------
  const SW: XY[] = [[-13.6, -56.4], [-22.8, -65.7], [-22.8, -71], [-18.4, -75.6], [-13, -75.6], [-3.2, -65.8]]
  const arches = (n: number) => (f: Face) => {
    for (let i = 0; i < n; i++) { const s = f.length * (i + 0.5) / n, w = detail ? 2 : Math.min(2.4, f.length / n * 0.7); light(f, s, 5.6, w, 2.1, 0.3); light(f, s, 1, w, 2.9, 0.4) }
  }
  body(SW, 0, 8.8, { 0: arches(4), 1: arches(2), 2: arches(2), 3: arches(2), 4: arches(4) }, [5], [4.7])
  hip(SW, 0.6, 8.8, [[-8.4, -61.2, 12.1], [-15.8, -69.4, 12.1], [-15.8, -69.4, 12.1], [-15.8, -69.4, 12.1], [-15.8, -69.4, 12.1], [-8.4, -61.2, 12.1]], { skip: [5], gap: 2.8 })

  // --- The flat-roofed middle, five storeys, between the wings ---------------
  const MID: XY[] = [[31.4, -35.2], [38.4, -28.2], [38.4, -10], [36.4, -10], [36.4, 29.4], [27.3, 32.4], [23.7, 28.4], [23.7, 19], [26.6, 13.8], [31, 13.8], [31, -16.4], [24.2, -23], [8.4, -23], [8.4, -34.2]]
  body(MID, 0, FLAT, { 0: rows(3), 1: (f) => { rows(2, [0.18])(f); group(f, 2.4, L2, 2, 1.45, 2.4, 1) } }, [2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13], [L4 - 0.2, 16.6])
  // The sides that rise from the ballroom roof, which no open photo shows, stay plain.
  for (const i of [5, 6, 7, 8, 9, 10, 11, 12]) { const f = faces(MID)[i]; f.panel(white, { s0: 0, s1: f.length, z0: 11, z1: FLAT }) }
  {
    const back = inset(MID, 0.4)
    for (const [i, f] of faces(MID).entries()) if (i < 2 || i > 4) f.block(white, { s0: 0, s1: f.length, z0: FLAT - 0.7, z1: FLAT + 0.15 }, -0.4, 0.35, { ends: false, top: true, under: true })
    fill(roof, back, FLAT)
  }
  if (detail) { const bow: XY[] = [[9.2, -34], [22.4, -34], [22.4, -26.4], [20, -24], [11.6, -24], [9.2, -26.4]]; for (const f of faces(bow).slice(1)) f.block(red, { s0: 0, s1: f.length, z0: FLAT, z1: FLAT + 1.1 }, -0.9, 0, { ends: false, top: true, under: false }) }
  { const c: XY[] = [[25.6, 14.4], [29.2, 14.4], [29.2, 17.8], [25.6, 17.8]]; shell(white, c, c, 11.4, 23.4); spire(c, 0.3, 23.4, [27.4, 16.1, 25.6], { soffit: false }) }

  // --- The east wing, its two broad turrets and the glazed porch --------------
  const EW: XY[] = [[46.2, -11], [46.2, 17]]
  const east = new Face(...(EW as [XY, XY])), EN = 6, ES = 0.6, EB = (east.length - 2.4) / EN
  body([EW[0], EW[1], [36, 17], [36, -11]], 0, EAVE, {
    0: () => [
      ...[L3, L4].map((z): Open => ({ s0: ES + 0.6, s1: ES + 0.6 + EN * EB, z0: z, z1: z + 2.9, n: EN })),
      { s0: ES + 0.6, s1: ES + 0.6 + EN * EB, z0: L2, z1: 9.7, n: EN, glazed: 'round' as const },
      { s0: ES + 0.6, s1: ES + 0.6 + EN * EB, z0: 0.2, z1: 4.4, n: EN, glazed: 'round' as const, rail: false },
    ],
  }, [1, 2, 3], [10.45])
  porch([EW[0], EW[1], [36, 17], [36, -11]], [0], 4.4, { glazed: 10, gap: detail ? EB : 7 })
  // One storeyed eave runs from turret to turret and round into the north-east wing.
  const A: XY = [41.7, 34.7], ax: XY = [-0.7075, 0.7067], nn: XY = [0.7067, 0.7075]
  const Q = (t: number, s: number): XY => [A[0] + ax[0] * t - nn[0] * s, A[1] + ax[1] * t - nn[1] * s]
  const E3 = (p: XY, z: number): V3 => [...p, z], TOP = 23.4, RX = 38.7
  east.block(white, { s0: 0, s1: east.length, z0: EAVE - 0.4, z1: EAVE }, 0, 0.6, { ends: false, top: false, under: true })
  plane(red, [[46.8, -12, EAVE], [46.8, 18, EAVE], [RX, 27.1, TOP], [RX, -12, TOP]])
  slope(red, [[46.8, 17.9], [46.8, 29.6], [RX, 27.1]], (x) => TOP - (x - RX) * (TOP - EAVE) / (46.8 - RX))
  plane(red, [[RX, -12, TOP], [RX, 27.1, TOP], [36.2, 28.2, FLAT], [36.2, -12, FLAT]])
  const EM = (TOP - EAVE) / (46.8 - RX)
  for (let i = 0; i < EN; i++) dormer([45.6, EW[0][1] + ES + 0.6 + (i + 0.5) * EB], [1, 0], 3.2, EAVE + 1.2 * EM, 21.8, EM, 'fret')

  /** The front of a broad turret: balconies over three tall arches. */
  const bay = (f: Face): Open[] => {
    const e = 0.2
    return [L3, L4].map((z): Open => ({ s0: e, s1: f.length - e, z0: z, z1: z + 2.9, n: 2 }))
  }
  const tall = (n: number) => (f: Face) => { group(f, f.length / 2, 6.1, n, n > 2 ? 1.5 : 1.7, 3.1, 0.8, 0.3) }
  const lower = (f: Face) => group(f, f.length / 2, 0.4, 2, 1.8, 3.4, 1, 0.5)
  const S: XY = [41.5, -16.2], N: XY = [47, 23.8]
  const both = (...g: ((f: Face) => Open[] | void)[]) => (f: Face) => g.flatMap((q) => q(f) ?? [])
  turret(S, 6.6, 0.7, 0, EAVE, 29.4, { on: [6, 7, 0, 1], w: 3.1, h: 3.5, kind: 'fret' }, { 0: both(bay, tall(3), lower), 7: both(tall(3), lower), 1: both(tall(3), lower), 6: both(tall(2), lower) }, [2, 3, 4, 5], [10.45])
  turret(N, 7.7, 0.7, 0, EAVE, 31.7, { on: [6, 7, 0, 1, 2], w: 3.3, h: 3.7, kind: 'fret' }, { 0: both(bay, tall(3), lower), 7: both(tall(2), lower), 1: both(tall(2), lower), 6: both(tall(2), lower), 2: lower }, [3, 4, 5], [10.45])
  porch(octagon(S, 6.6), [6, 7, 0, 1], 2.8)
  porch(octagon(N, 7.7), [7, 0, 1, 2], 1.6, { rise: 0.8 })

  // --- The north-east wing ----------------------------------------------------
  const NE: XY[] = [Q(-4, 0.7), Q(42, 0.7), Q(42, 5.2), Q(45.4, 5.2), Q(45.4, 14.9), Q(12, 14.9)]
  body(NE, 0, EAVE, {
    0: (f) => [
      ...[L2 + 0.7, L3, L4].map((z): Open => ({ s0: 7.8, s1: f.length - 0.4, z0: z, z1: z === L3 || z === L4 ? z + 2.9 : 9.7, n: 9 })),
      { s0: 7.8, s1: f.length - 0.4, z0: 0.2, z1: 4.4, n: 9, glazed: 'wall' as const, lamps: true },
    ],
  }, [4, 5], [10.45])
  { const f = new Face(Q(45.4, 14.9), Q(4, 14.9)); f.panel(white, { s0: 0, s1: f.length, z0: 0, z1: EAVE }) }
  { const p = Q(-2, 0.7), q = Q(42, 0.7); strip([...p, 0], [...q, 0], 1.2, PORCH, 1.1) }
  const RS = 7.5, eaves: [XY, XY][] = [[Q(-5, 0), Q(42.5, 0)], [Q(45.9, 15.5), Q(10, 15.5)]]
  for (const [a, b] of eaves) { const f = new Face(a, b); f.block(white, { s0: 0, s1: f.length, z0: EAVE - 0.4, z1: EAVE }, -0.7, 0, { ends: true, top: false, under: true }) }
  plane(red, [E3(Q(-5, 0), EAVE), E3(Q(42.5, 0), EAVE), E3(Q(42.5, RS), TOP), E3(Q(-3.2, RS), TOP)])
  plane(red, [E3(Q(-3.2, RS), TOP), E3(Q(42.5, RS), TOP), E3(Q(42.5, 15.5), EAVE), E3(Q(6, 15.5), EAVE)])
  // Closes the valley where the two wings and the turret meet.
  fill(red, [Q(-5, 15.5), Q(-5, 0), Q(6, 0), Q(6, 15.5)], EAVE - 0.05)
  // The wing's end: a gable over its eastern half, a hip over the western.
  { const f = new Face(Q(42.5, 0), Q(42.5, 15.5)); paint(white, f, [[0, EAVE - 0.4], [15.5, EAVE - 0.4], [15.5, EAVE], [RS, TOP], [0, EAVE]]); if (detail) light(f, RS - 2.4, EAVE + 0.5, 1.4, 2.2, 1) }
  { const z = 20.7, s = 15.5 - (z - EAVE) * (15.5 - RS) / (TOP - EAVE)
    plane(red, [E3(Q(45.9, 5), EAVE), E3(Q(45.9, 15.5), EAVE), E3(Q(42.5, s), z), E3(Q(42.5, 5), z)])
    plane(red, [E3(Q(45.9, 15.5), EAVE), E3(Q(42.5, 15.5), EAVE), E3(Q(42.5, s), z), E3(Q(42.5, s), z)])
    const f = new Face(Q(45.9, 5), Q(45.9, 15.5)); f.panel(white, { s0: 0, s1: 10.5, z0: EAVE - 0.4, z1: EAVE })
    const c = new Face(Q(42.5, 5), Q(45.9, 5)); paint(white, c, [[0, EAVE - 0.4], [3.4, EAVE - 0.4], [3.4, EAVE], [0, z]]) }

  // --- The ballrooms in the middle, and the long roof west of them -------------
  fill(roof, [[5.6, -23], [31, -23], [31, 32], [24, 32], [5.6, 48]], 11.4)
  const mono = (x0: number, k = 0.54) => (x: number) => 11.3 + (x - x0) * k
  const W1: XY[] = [[-3.3, -1.2], [4.2, -1.2], [4.2, -7.8], [5.9, -7.8], [5.9, 47.6], [0.8, 52.7], [-3.3, 49.4]]
  slope(red, W1, mono(-3.3))
  const W2: XY[] = [[-4.9, -24], [4.2, -24], [4.2, -1.2], [-4.9, -1.2]]
  slope(red, W2, mono(-4.9, 0.51))
  slope(red, [[-4.9, -24], [1.4, -33.8], [8.4, -33.8], [8.4, -30], [4.2, -24]], (x, y) => 11.3 + (x + 4.9) * 0.51 + (y + 24) * 0.328)
  fill(roof, [[4.2, -24], [8.4, -30], [8.4, -23.4], [4.2, -23.4]], 14.9)
  const wall = (a: XY, b: XY, z0: number, za: number, zb = za) => { const f = new Face(a, b); paint(white, f, [[0, z0], [f.length, z0], [f.length, zb], [0, za]]) }
  wall([5.9, -7.8], [5.9, 47.6], 11.4, 16.2); wall([5.9, 47.6], [0.8, 52.7], 0, 16.2, 13.5); wall([0.8, 52.7], [-3.3, 49.4], 0, 13.5, 11.3)
  wall([-3.3, 49.4], [-3.3, -1.2], 4.6, 11.3); wall([4.2, -1.2], [-4.9, -1.2], 4.6, 15.94, 11.3); wall([-4.9, -1.2], [-4.9, -24], 5.5, 11.3); wall([-4.9, -24], [1.4, -33.8], 5.5, 11.3)
  wall([4.2, -24], [4.2, -1.2], 11.4, 15.9); wall([4.2, -7.8], [5.9, -7.8], 14.9, 15.4, 16.2); wall([8.4, -33.8], [8.4, -24], 11.4, 16.6)
  // A flat-topped box between the long roof and the ballrooms.
  { const b: XY[] = [[4.2, -23.6], [11.2, -23.6], [11.2, -7.8], [4.2, -7.8]]; for (const i of [1, 2]) { const f = faces(b)[i]; f.panel(white, { s0: 0, s1: f.length, z0: 11.4, z1: 14.9 }) } fill(roof, b, 14.9) }
  for (const y of [46.3, 39, 31.5, 24, 16.5, 9, 2.3]) dormer([-2.6, y], [-1, 0], 2.9, 11.6, 14, 0.54, 'window')
  for (const y of [-7.3, -15.2]) dormer([-4.2, y], [-1, 0], 2.9, 11.6, 14, 0.51, 'window')

  // --- The service court to the north-west --------------------------------------
  const COURT: XY[] = [[-33, -10.8], [-12.7, -10.8], [-12.7, -33], [-4.9, -33], [-4.9, 1], [-3.3, 1], [-3.3, 49.4], [-33, 49.4]]
  body(COURT, 0, 5.3, {
    7: (f) => { for (let i = 0; i < (detail ? 10 : 6); i++) light(f, f.length * (i + 0.5) / (detail ? 10 : 6), 1.4, 2, 2.2) },
    0: (f) => { for (let i = 0; i < 3; i++) light(f, f.length * (i + 0.5) / 3, 1.4, 2, 2.2) },
  }, [2, 3, 4, 5])
  // Inside walls of the yard.
  const YARD: XY[] = [[-22.6, 10], [-8.6, 10], [-8.6, 40.6], [-22.6, 40.6]]
  faces(YARD).forEach((f) => { const b = new Face([f.at(f.length, 0)[0], f.at(f.length, 0)[1]], f.a); b.panel(white, { s0: 0, s1: b.length, z0: 0, z1: 5.3 }) })
  const h5 = 5.4, hr = 8.6, X0 = -33.5, XR = -28, X1 = -22.4
  // Three ranges round it, their ridges meeting in hips.
  plane(red, [[X0, 49.9, h5], [X0, -11.3, h5], [XR, -5.6, hr], [XR, 44.4, hr]])
  plane(red, [[X1, 0.4, h5], [X1, 39, h5], [XR, 44.4, hr], [XR, -5.6, hr]])
  plane(red, [[X0, -11.3, h5], [-8.6, -11.3, h5], [-8.6, -5.6, hr], [XR, -5.6, hr]])
  plane(red, [[-3.2, 0.4, h5], [X1, 0.4, h5], [XR, -5.6, hr], [-3.2, -5.6, hr]])
  plane(red, [[-3.3, 49.9, h5], [X0, 49.9, h5], [XR, 44.4, hr], [-3.3, 44.4, hr]])
  plane(red, [[X1, 39, h5], [-3.3, 39, h5], [-3.3, 44.4, hr], [XR, 44.4, hr]])
  fill(roof, [[X1 - 1, -0.6], [-3.3, -0.6], [-3.3, 10], [X1 - 1, 10]], 5); fill(roof, [[-8.6, 10], [-3.3, 10], [-3.3, 40.4], [-8.6, 40.4]], 5)
  plane(red, [[X1, 29.6, h5], [-16.3, 29.6, h5], [-16.3, 39.6, h5 + 0.6], [X1, 39.6, h5 + 0.6]])
  // The strip beside the long roof: a low slope, then a higher one.
  plane(red, [[-12.9, -33.2, h5], [-8.8, -33.2, 5.9], [-8.8, -11, 5.9], [-12.9, -11, h5]])
  plane(red, [[-8.8, -30, 7.6], [-4.9, -30, 8.4], [-4.9, -5, 8.4], [-8.8, -5, 7.6]])
  fill(red, [[-4.9, -24], [-4.9, -33.6], [1.6, -33.9]], 8.4)
  new Face([-8.8, -5], [-8.8, -30]).panel(white, { s0: 0, s1: 25, z0: 5.4, z1: 7.6 })
  const small = (x: number, y: number, r: number, z0: number, z1: number, tip: number, p = white) => { const c: XY[] = [[x - r, y - r], [x + r, y - r], [x + r, y + r], [x - r, y + r]]; shell(p, c, c, z0, z1); if (tip > z1) spire(c, 0.3, z1, [x, y, tip], { soffit: false }); else fill(p, c, z1) }
  small(-24.4, 40.6, 1.7, 7.5, 10.9, 12.4); small(-25.6, 30.7, 1, 6.5, 11.5, 0, red); small(-26.6, -5.2, 1.3, 8, 9.3, 10.5)

  // --- The link to the station, and the station astride the monorail ------------
  const LINK: XY[] = [[-32.4, -49], [-16, -49], [-16, -41], [-32.4, -41]]
  const over = (n: number) => (f: Face) => { for (let i = 0; i < n; i++) light(f, f.length * (i + 0.5) / n, 5.9, 2, 2.4, 0.3) }
  body(LINK, 0, 9.3, { 0: over(4), 2: over(4) }, [1, 3], [4.7])
  hip(LINK, 0.4, 9.4, [[-32.4, -45, 11.2], [-10, -45, 11.2], [-10, -45, 11.2], [-32.4, -45, 11.2]], { skip: [1, 3] })

  const X = [-52.4, -32.6], Y = [-80.7, -19.8], RZ = 16.6, SE0 = 9.7, xr = -42.5
  /** The way through for the monorail, whose beams top out at 6.4 m. */
  const GO = [-46.2, -37.6], FLOOR = 5.6, SILL = 4.4
  const doors = (f: Face) => {
    for (let i = 0; i < 6; i++) { const s = f.length * (i + 0.5) / 6; light(f, s, 0.2, detail ? 3 : 4, 3.1, 0) }
  }
  faces([[X[0], Y[0]], [X[1], Y[0]], [X[1], Y[1]], [X[0], Y[1]]]).forEach((f, i) => {
    if (i % 2) { f.panel(white, { s0: 0, s1: f.length, z0: 0, z1: FLOOR }); doors(f) } else {
      const [a, b] = i ? [X[1] - GO[1], X[1] - GO[0]] : [GO[0] - X[0], GO[1] - X[0]]
      f.wall(white, { s0: 0, s1: f.length, z0: 0, z1: FLOOR }, [{ s0: a, s1: b, z0: SILL, z1: FLOOR + 1 }])
    }
  })
  fill(roof, [[X[0], Y[0]], [GO[0], Y[0]], [GO[0], Y[1]], [X[0], Y[1]]], FLOOR); fill(roof, [[GO[1], Y[0]], [X[1], Y[0]], [X[1], Y[1]], [GO[1], Y[1]]], FLOOR)
  fill(roof, [[GO[0], Y[0]], [GO[1], Y[0]], [GO[1], Y[1]], [GO[0], Y[1]]], SILL)
  for (const f of [new Face([GO[0], Y[0]], [GO[0], Y[1]]), new Face([GO[1], Y[1]], [GO[1], Y[0]])]) f.panel(white, { s0: 0, s1: f.length, z0: SILL, z1: FLOOR })
  // Posts under the eaves, one between every two gables.
  const PY = [-81.3 + 10.1 * 0, -71.2, -61.2, -51.2, -41.2, -31.2, -21]
  for (const x of X) {
    const s = x < xr ? 1 : -1
    PY.forEach((y0) => {
      const y = Math.min(Y[1] - 0.3, Math.max(Y[0] + 0.3, y0)), r: XY[] = [[x, y - 0.3], [x + s * 0.6, y - 0.3], [x + s * 0.6, y + 0.3], [x, y + 0.3]]
      const c = s > 0 ? r : [...r].reverse()
      shell(white, c, c, FLOOR, SE0 - 0.4)
    })
    const f = s > 0 ? new Face([x, Y[1]], [x, Y[0]]) : new Face([x, Y[0]], [x, Y[1]]), g = s > 0 ? new Face([x, Y[0]], [x, Y[1]]) : new Face([x, Y[1]], [x, Y[0]])
    for (const q of [f, g]) { railing(q, 0, q.length, FLOOR, 0, 1.1); q.panel(white, { s0: 0, s1: q.length, z0: SE0 - 1.1, z1: SE0 - 0.4 }) }
  }
  // The roof: one ridge, six gables a side, and gabled ends over the beams.
  const RM = (RZ - SE0) / (xr - (X[0] - 0.6)), ye = [Y[0] - 0.5, Y[1] + 0.5]
  for (const s of [-1, 1]) {
    const xe = s < 0 ? X[0] - 0.6 : X[1] + 0.7
    plane(red, [[xe, ye[0], SE0], [xe, ye[1], SE0], [xr, ye[1], RZ], [xr, ye[0], RZ]])
    // Its boarded underside, seen from the ground and through the open floor.
    const u: V3 = [s * 0.55, 0, -0.83]
    shaded(white, [[xe, ye[0], SE0 - 0.3], [xe, ye[1], SE0 - 0.3], [xr, ye[1], RZ - 0.3], [xr, ye[0], RZ - 0.3]], [u, u, u, u])
    const f = s < 0 ? new Face([xe, ye[1]], [xe, ye[0]]) : new Face([xe, ye[0]], [xe, ye[1]])
    f.panel(white, { s0: 0, s1: f.length, z0: SE0 - 0.4, z1: SE0 })
    for (const y of [-76.3, -66.2, -56.2, -46.2, -36.2, -26.2]) dormer([s < 0 ? X[0] + 1.6 : X[1] - 1.6, y], [s, 0], 5.2, SE0 + 2.2 * RM, 15.1, RM, 'window')
  }
  for (const [y, d] of [[ye[0], 1], [ye[1], -1]] as const) {
    const f = d > 0 ? new Face([X[0] - 0.6, y], [X[1] + 0.7, y]) : new Face([X[1] + 0.7, y], [X[0] - 0.6, y]), L = f.length, m = d > 0 ? xr - X[0] + 0.6 : X[1] + 0.7 - xr
    const tri: XY[] = [[0, SE0 - 0.4], [L, SE0 - 0.4], [L, SE0], [m, RZ], [0, SE0]]
    paint(white, f, tri); light(f, m, 11, 2.2, 3.2, 1)
    const b = d > 0 ? new Face([X[1] + 0.7, y], [X[0] - 0.6, y]) : new Face([X[0] - 0.6, y], [X[1] + 0.7, y])
    paint(shade, b, [[0, SE0 - 0.4], [L, SE0 - 0.4], [L, SE0], [L - m, RZ], [0, SE0]], -0.05)
  }
  // The lookout on its ridge.
  { const c: XY[] = [[-44.3, -47.6], [-40.3, -47.6], [-40.3, -43.6], [-44.3, -43.6]]
    body(c, 14.6, 18.9, Object.fromEntries([0, 1, 2, 3].map((i) => [i, (f: Face) => group(f, 2, 16.9, 2, 0.75, 1.6, 0, 0.15)])))
    spire(c, 0.8, 19, [-42.3, -45.6, 22], { gap: 9 }); vane([-42.3, -45.6, 22], 0.9) }

  // The entrance canopy, being rebuilt: two plain slabs on posts.
  { const slab: XY[] = [[-65.2, -55.6], [-63.4, -57.4], [-61.8, -57.4], [-60.6, -55.8], [-60.6, -34.2], [-62, -32.8], [-63.6, -32.8], [-65.2, -34.4]]
    shell(white, slab, slab, 4.2, 4.8); fill(white, slab, 4.8); fill(white, slab, 4.2, false)
    const deep: XY[] = [[-62.6, -49.8], [X[0], -49.8], [X[0], -40], [-62.6, -40]]
    shell(white, deep, deep, 4.8, 6); fill(white, deep, 6); fill(white, deep, 4.8, false)
    for (const y of [-54, -48.6, -41.2, -35.8]) { const c: XY[] = [[-63.3, y - 0.3], [-62.7, y - 0.3], [-62.7, y + 0.3], [-63.3, y + 0.3]]; shell(white, c, c, 0, 4.2) } }

  if (detail) brackets(white, inset(LINK, 0), 8.5, 9, 3, 0.18, 0.35)

  return [
    { part: white, material: WHITE }, { part: red, material: RED }, { part: roof, material: PALETTE.roof }, { part: win, material: PALETTE.window },
    { part: shade, material: RECESS }, { part: glass, material: PALETTE.glass }, { part: lamp, material: finish('neon-lantern', 0xf2e6cc) },
  ]
}

if (import.meta.main) await writeBoth('wdw-grand-floridian', "Disney's Grand Floridian Resort & Spa", grandFloridian)
