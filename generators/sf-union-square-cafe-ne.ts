/**
 * Union Square café pavilion, north-east (Super Duper Burgers): procedural, CC0-1.0.
 *   bun generators/sf-union-square-cafe-ne.ts   (writes the low and the detail model)
 *
 * The four small pavilions at the edges of Union Square's plaza (April
 * Philips and WET Design's 2002 rebuilding of the square) share one design:
 * a glass shop with a thin flat roof that runs on, past a curved front, as
 * a slatted steel canopy on round posts over the café tables. This file
 * holds the shared builder, used by sf-union-square-cafe-se, -kiosk-w and
 * -kiosk-sw too, and the north-east pavilion's own figures.
 *
 * North-east pavilion: OSM way/115921779 (the shop, height=6) and
 * way/616479963 (building=roof, its canopy: a 2 m band along the shop's
 * curved west front, one structure with it). It stands on the plaza's east
 * edge near Geary, its back to Stockton Street.
 *
 * Map frame: x east, y north, z up, metres, turned to bearing 351 (the
 * downtown grid). Origin: the area centroid of the shop's OSM way. z = 0 is
 * the lowest ground under the model, the Stockton side; the plaza stands
 * 0.3 m up.
 *
 * Measured, USGS 3DEP lidar CA_SanFrancisco_1_B23 (2023 flight): the roof
 * 4.3 m over z = 0 at the west front falling to 3.8 m at the back (OSM's 6 m
 * is not borne out); the plan is OSM's, which the lidar roof matches. The
 * map's smoothed terrain rises 1.4 m across the model to the west, where the
 * plaza is really level with the east side, so the roof is drawn 0.6 m
 * higher than measured, to keep the canopy about 3.3 m over the drawn plaza.
 * Estimated from Dllu's panorama: the canopy at the roof's height, its posts
 * 3 m apart, the slats 0.45 m apart, the glass shopfront round the west and
 * south faces with a sign band over it, the back to Stockton closed.
 * Colours: silver-grey steel frame, posts and slats; grey metal roof; light
 * grey panels; the glass `window`, which glows at night.
 * Left out: the café's lettering, tables and umbrellas, the planters.
 *
 * Photos (Wikimedia Commons, EVIDENCE):
 * - "Union Square, San Francisco December 2016.jpg", Dllu, CC BY-SA 4.0
 *   https://commons.wikimedia.org/wiki/File:Union_Square,_San_Francisco_December_2016.jpg
 * - "Union Square and the Westin seen from Macy's, San Francisco.jpg", Dllu, CC BY-SA 4.0
 *   https://commons.wikimedia.org/wiki/File:Union_Square_and_the_Westin_seen_from_Macy%27s,_San_Francisco.jpg
 * Also USGS NAIP (public domain). No commercial imagery.
 *
 * Doubts: lidar passes through the slatted canopies, so their height is
 * read from the photos as the roof's; the café's south face is seen only
 * at night.
 */
import { Part, type V3, writeGlb } from './mesh'
import { PALETTE, finish, type Swatch } from './palette'
import { onWall, panel, lathe, triangulate, type XY } from './chi-merchandise-mart'

export type LL = [number, number]
export type PavilionSpec = {
  id: string
  name: string
  anchor: LL // area centroid of the shop's OSM way
  shop: LL[]
  canopy: LL[]
  /** Roof plane: z = roof0 + roofSlope * x (model metres), top of the slab. */
  roof0: number
  roofSlope: number
  /** A closed kiosk with its own lower flat roof, under the canopy's level. */
  kiosk?: { top: number }
  /** Walls whose midpoint lies north of this y are closed panels (the TIX booth). */
  closedNorthOf?: number
  wall: number // colour of the closed panels
}

const BEARING = 351
const DEWEY: LL = [-122.407524, 37.787937]
const SLAB = 0.3

/** OSM lng/lat to the model frame (metres, turned to the bearing). */
export function project(anchor: LL, p: LL): XY {
  const k = 111320 * Math.cos((anchor[1] * Math.PI) / 180)
  const x = (p[0] - anchor[0]) * k, y = (p[1] - anchor[1]) * 110574
  const t = ((360 - BEARING) * Math.PI) / 180
  return [x * Math.cos(t) + y * Math.sin(t), -x * Math.sin(t) + y * Math.cos(t)]
}
const area = (r: XY[]) => r.reduce((s, a, i) => { const b = r[(i + 1) % r.length]; return s + a[0] * b[1] - b[0] * a[1] }, 0) / 2
const ccw = (r: XY[]) => (area(r) < 0 ? [...r].reverse() : r)
const same = (a: XY, b: XY) => Math.hypot(a[0] - b[0], a[1] - b[1]) < 0.05

type Parts = { steel: Part; win: Part; roof: Part; wall: Part }

export function build(s: PavilionSpec, detail: boolean): Parts {
  const p: Parts = { steel: new Part(), win: new Part(), roof: new Part(), wall: new Part() }
  const { steel, win, roof, wall } = p
  const shop = ccw(s.shop.map((q) => project(s.anchor, q)))
  const can = ccw(s.canopy.map((q) => project(s.anchor, q)))
  const zr = (x: number) => s.roof0 + s.roofSlope * x // roof top
  const zu = (x: number) => zr(x) - SLAB // its underside
  const dew = project(s.anchor, DEWEY)

  // A slab between the roof plane and its underside over ring r, with edges.
  const slab = (r: XY[], top: Part, under: Part | null, edge: Part, zt: (x: number) => number, t: number) => {
    for (const [a, b, c] of triangulate(r)) {
      top.tri([r[a][0], r[a][1], zt(r[a][0])], [r[b][0], r[b][1], zt(r[b][0])], [r[c][0], r[c][1], zt(r[c][0])])
      if (under) under.tri([r[a][0], r[a][1], zt(r[a][0]) - t], [r[c][0], r[c][1], zt(r[c][0]) - t], [r[b][0], r[b][1], zt(r[b][0]) - t])
    }
    for (let i = 0; i < r.length; i++) {
      const a = r[i], b = r[(i + 1) % r.length]
      edge.quad([a[0], a[1], zt(a[0]) - t], [b[0], b[1], zt(b[0]) - t], [b[0], b[1], zt(b[0])], [a[0], a[1], zt(a[0])])
    }
  }

  // ===== The shop ==========================================================
  const top = s.kiosk ? () => s.kiosk!.top : zu
  for (let i = 0; i < shop.length; i++) {
    const a = shop[i], b = shop[(i + 1) % shop.length]
    const m: XY = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]
    const n: XY = [b[1] - a[1], -(b[0] - a[0])], L = Math.hypot(n[0], n[1])
    const toSq: XY = [dew[0] - m[0], dew[1] - m[1]], ls = Math.hypot(toSq[0], toSq[1])
    const facesSquare = (n[0] * toSq[0] + n[1] * toSq[1]) / (L * ls) > -0.35
    const closed = !!s.kiosk || !facesSquare || (s.closedNorthOf !== undefined && m[1] > s.closedNorthOf)
    const za = top(a[0]), zb = top(b[0])
    if (closed) {
      wall.quad([a[0], a[1], 0], [b[0], b[1], 0], [b[0], b[1], zb], [a[0], a[1], za])
      if (detail && s.kiosk) for (const d of [0.3, 0.7]) panel(steel, a, b, L * d - 0.5, L * d + 0.5, 0, 2.2, 0.03) // doors
      continue
    }
    // glass with a sign band over it
    const band = 0.7
    win.quad([a[0], a[1], 0], [b[0], b[1], 0], [b[0], b[1], zb - band], [a[0], a[1], za - band])
    wall.quad([a[0], a[1], za - band], [b[0], b[1], zb - band], [b[0], b[1], zb], [a[0], a[1], za])
    if (detail && L > 1.5) {
      const { P } = onWall(a, b)
      const nm = Math.max(1, Math.round(L / 2.4))
      for (let k = 0; k <= nm; k++) {
        const t = (k / nm) * L, w = 0.06
        const z1 = Math.min(za, zb) - band
        steel.quad(P(Math.max(0, t - w), 0, 0.04), P(Math.min(L, t + w), 0, 0.04), P(Math.min(L, t + w), z1, 0.04), P(Math.max(0, t - w), z1, 0.04))
      }
      steel.quad(P(0, 2.4, 0.04), P(L, 2.4, 0.04), P(L, 2.5, 0.04), P(0, 2.5, 0.04)) // transom
    }
  }
  if (s.kiosk) slab(shop, roof, null, steel, () => s.kiosk!.top + 0.15, 0.15)
  else slab(shop, roof, null, steel, zr, SLAB)

  // ===== The canopy ========================================================
  // Over a closed kiosk the canopy runs on over the kiosk's own roof too.
  const rings: [XY[], XY[]][] = s.kiosk ? [[can, shop], [shop, can]] : [[can, shop]]
  if (!detail) {
    for (const [ring] of rings) slab(ring, steel, steel, steel, zr, SLAB)
  } else for (const [can, other] of rings) {
    // the frame round the edge, slats across it (perpendicular to the front, east-west)
    for (let i = 0; i < can.length; i++) {
      const a = can[i], b = can[(i + 1) % can.length]
      if (other.some((q) => same(q, a)) && other.some((r) => same(r, b))) continue
      const n: XY = [b[1] - a[1], -(b[0] - a[0])], L = Math.hypot(n[0], n[1]) || 1
      const o: XY = [(-n[0] / L) * 0.15, (-n[1] / L) * 0.15]
      const A0: V3 = [a[0], a[1], zr(a[0])], B0: V3 = [b[0], b[1], zr(b[0])]
      steel.quad([a[0], a[1], zu(a[0])], [b[0], b[1], zu(b[0])], B0, A0)
      steel.quad([b[0] + o[0], b[1] + o[1], zu(b[0])], [a[0] + o[0], a[1] + o[1], zu(a[0])], [a[0] + o[0], a[1] + o[1], zr(a[0])], [b[0] + o[0], b[1] + o[1], zr(b[0])])
      steel.quad(A0, B0, [b[0] + o[0], b[1] + o[1], zr(b[0])], [a[0] + o[0], a[1] + o[1], zr(a[0])])
    }
    const ys = can.map((q) => q[1])
    for (let y = Math.min(...ys) + 0.3; y < Math.max(...ys) - 0.1; y += 0.45) {
      // the slat's runs inside the canopy: crossings of the line at y
      const xs: number[] = []
      for (let i = 0; i < can.length; i++) {
        const a = can[i], b = can[(i + 1) % can.length]
        if ((a[1] > y) !== (b[1] > y)) xs.push(a[0] + ((y - a[1]) / (b[1] - a[1])) * (b[0] - a[0]))
      }
      xs.sort((u, v) => u - v)
      for (let k = 0; k + 1 < xs.length; k += 2) {
        const x0 = xs[k], x1 = xs[k + 1], w = 0.06, d = 0.18
        steel.quad([x0, y - w, zr(x0) - 0.02], [x1, y - w, zr(x1) - 0.02], [x1, y + w, zr(x1) - 0.02], [x0, y + w, zr(x0) - 0.02])
        steel.quad([x0, y - w, zr(x0) - d], [x1, y - w, zr(x1) - d], [x1, y - w, zr(x1) - 0.02], [x0, y - w, zr(x0) - 0.02])
        steel.quad([x1, y + w, zr(x1) - d], [x0, y + w, zr(x0) - d], [x0, y + w, zr(x0) - 0.02], [x1, y + w, zr(x1) - 0.02])
      }
    }
  }
  // Posts along the canopy's free edge, about 3 m apart.
  {
    const free = can.filter((q) => !shop.some((r) => same(r, q)))
    let run = Infinity
    const pts: XY[] = []
    for (let i = 0; i < free.length; i++) {
      if (i > 0) run += Math.hypot(free[i][0] - free[i - 1][0], free[i][1] - free[i - 1][1])
      if (run >= 3.0 || i === free.length - 1) { pts.push(free[i]); run = 0 }
    }
    for (const q of pts) {
      lathe(steel, q[0], q[1], [[0.12, 0], [0.12, zu(q[0])], [0, zu(q[0])]], detail ? 8 : 4)
    }
  }
  return p
}

export async function write(s: PavilionSpec) {
  const extras = { frame: 'Y up, -Z north, +X east; metres; ground anchor', anchor: s.anchor, bearing: BEARING }
  for (const [file, detail, maxTris, maxBytes] of [
    [`${s.id}.glb`, false, 1500, 120 * 1024],
    [`${s.id}.detail.glb`, true, 8000, 600 * 1024],
  ] as const) {
    const p = build(s, detail)
    const list: { part: Part; material: Swatch }[] = [
      { part: p.steel, material: finish('pavilion-steel', 0xbfc3c6) },
      { part: p.win, material: PALETTE.window },
      { part: p.roof, material: PALETTE.roof },
      { part: p.wall, material: finish('pavilion-panel', s.wall) },
    ].filter((x) => x.part.triangles > 0)
    const tris = list.reduce((n, { part }) => n + part.triangles, 0)
    if (tris > maxTris) throw new Error(`${file}: ${tris} triangles, over ${maxTris}`)
    const glb = writeGlb(s.name, list, extras)
    if (glb.length > maxBytes) throw new Error(`${file}: ${glb.length} bytes, over ${maxBytes}`)
    await Bun.write(new URL(`../models/${file}`, import.meta.url), glb)
    console.log(`${file}: ${tris} triangles, ${glb.length} bytes`)
  }
}

export const SPEC: PavilionSpec = {
  id: 'sf-union-square-cafe-ne',
  name: 'Union Square café pavilion (north-east)',
  anchor: [-122.406975, 37.7880929],
  shop: [[-122.4069228, 37.7881117], [-122.4069121, 37.7880936], [-122.4069094, 37.7880618], [-122.4069322, 37.7880661], [-122.4069295, 37.7880438], [-122.4070308, 37.7880428], [-122.4070301, 37.7880738], [-122.4070246, 37.7881035], [-122.4070116, 37.7881331], [-122.4069989, 37.7881627], [-122.4069473, 37.7881466], [-122.4069456, 37.788117]],
  canopy: [[-122.4070308, 37.7880428], [-122.4070524, 37.7880428], [-122.4070511, 37.7880741], [-122.4070434, 37.7881078], [-122.407033, 37.788138], [-122.4070186, 37.7881684], [-122.4069989, 37.7881627], [-122.4070116, 37.7881331], [-122.4070246, 37.7881035], [-122.4070301, 37.7880738]],
  roof0: 4.65, // lidar 4.05; raised 0.6 m, see the header
  roofSlope: -0.05,
  wall: 0xd6d7d3,
}

if (import.meta.main) await write(SPEC)
