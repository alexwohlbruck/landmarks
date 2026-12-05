/**
 * Union Square/Market Street station, north headhouse (Central Subway,
 * SFMTA; opened November 2022), in the south-east corner of Union Square,
 * on Geary Street: procedural, CC0-1.0, no textures.
 * bun generators/sf-union-square-station.ts
 *
 * Writes models/sf-union-square-station.glb (low) and
 * models/sf-union-square-station.detail.glb (detail: the precast panel
 * grid in relief, the escalators and stair inside the portal, the
 * canopy's perforated slats, mullions on the glazing and lanterns, the
 * glass railing on posts, the lift doors).
 *
 * Map frame: x east, y north, z up, metres, turned to BEARING 351.5 (the
 * Union Square grid and the headhouse outline way/616479968): model +y is
 * compass 351.5, so the Geary Street front faces model -y. Anchor: the
 * outline's area centroid, lng -122.4070886, lat 37.7876873. z = 0 is the
 * Geary Street sidewalk at the east end of the front (the lowest ground
 * under the footprint); the roof is flush with the upper plaza behind it,
 * so the north and west walls stand in the plaza's fill.
 *
 * What makes it this headhouse, and how each is drawn
 * - A long, low pavilion cut into the plaza's south-east corner, clad in
 *   pinkish-tan precast concrete panels, its roof part of the plaza.
 * - The big open portal at the west end of the front, showing the lit
 *   escalator hall, under a tilted perforated-steel canopy.
 * - The glazed east part with art-glass panels (coloured circles), a
 *   steel door on the return, and the lift at the east end.
 * - On the roof: a large flat art-glass skylight (blue, with orbit lines)
 *   and two wedge-shaped frosted art-glass lanterns at the front edge,
 *   with a glass railing along the street edge.
 *
 * Evidence
 * - OSM (ODbL): way/616479968 (building=train_station, building:levels 1,
 *   "Union Square/Market Street Station", wikidata Q21016288), an L-shaped
 *   outline 16.6 x 9.2 m whose west part steps back 2.3 m from the street.
 *   way/184956226 (same name) is the underground station box
 *   (location=underground, layer -1, levels -1 to -4) under Stockton
 *   Street and the plaza: not modelled and not in `replaces`.
 * - Lidar: USGS 3DEP CA_SanFrancisco_1_B23 (2023 flight, after opening),
 *   0.5 m grid: sidewalk 0.55-0.7 m above the crop minimum along the
 *   front (falling east); roof 4.0-4.1 m, flush with the upper plaza; the
 *   lanterns 5.3 m at the front edge rising to 6.2 m at the back, at
 *   x -1.4..2.3 and 4.4..7.4; the railing about 4.9 m; the canopy about
 *   3.8 m over the sidewalk west of x -2.5. Palms over the east end.
 * - USGS NAIP orthophoto: the blue skylight filling most of the roof, the
 *   pale lanterns at its south-east, the stepped lawn terraces to the west.
 * - Photos (Wikimedia Commons), each as evidence:
 *   "North headhouse of Union Square Market Street station, November
 *     2022.jpg", Pi.1415926535, CC BY-SA 4.0 (the front from the
 *     south-west: portal, canopy, art glass, panels, railing, lantern)
 *     https://commons.wikimedia.org/wiki/File:North_headhouse_of_Union_Square_Market_Street_station,_November_2022.jpg
 *   "Union Square Market Street headhouse under construction, April
 *     2022.JPG", Pi.1415926535, CC BY-SA 4.0 (from above, from the south
 *     across Geary: the skylight, the two lanterns, the panel cladding,
 *     the terraces)
 *     https://commons.wikimedia.org/wiki/File:Union_Square_Market_Street_headhouse_under_construction,_April_2022.JPG
 * - Measured: plan from OSM (agrees with NAIP and lidar); heights from
 *   lidar, above the sidewalk at z = 0: roof 3.5, lanterns 4.75 front /
 *   5.65 back, railing top 4.35.
 * - Estimated from the photos (people as scale): portal 4.5 m wide and
 *   3.0 m high; canopy 2.2 m deep, falling 0.35 m; art-glass panels 0.2-2.9 m; lift bay
 *   1.4 m; precast panels about 1.5 x 1.1 m.
 * - Invented/simplified: the escalators as plain masses; the art glass's
 *   circles and orbits are left out (a texture), the panels take one
 *   colour each. The red Muni roundel is left out (no seventh material).
 * - Look-only references: none.
 * - Doubts: the east end is under palms in the lidar and only seen
 *   obliquely; the lift's exact place; a second Muni exit in the plaza
 *   (the emergency exit) is a flush hatch and not a building.
 *
 * Night: the portal's lit hall glows (`entrance`), the art-glass panels
 * glow as windows; the skylight and lanterns stay dark (`glass`).
 */
import { Part, type V3, type MaterialSpec } from './mesh'
import { writeModel } from './london-buckingham-palace'
import { capPoly, wallsPoly, type XY } from './dc-national-cathedral'
import { welded } from './berlin-kit'
import { mat } from './berlin-konzerthaus'

export const ID = 'sf-union-square-station'
export const BEARING = 351.5

// Plan (OSM, model frame) and heights (lidar, above the sidewalk).
const XW = -8.84, XE = 7.7, YN = 4.15, YF = -4.92, YR = -2.62, XS = -2.47
const ZR = 3.5, ZRAIL = 4.35

/** An axis-aligned box with all six faces (or without the bottom). */
function box(p: Part, x0: number, y0: number, z0: number, x1: number, y1: number, z1: number, bottom = false) {
  const r = (z: number): V3[] => [[x0, y0, z], [x1, y0, z], [x1, y1, z], [x0, y1, z]]
  p.loft([r(z0), r(z1)])
  p.cap(r(z1), true)
  if (bottom) p.cap(r(z0), false)
}
/** A flat panel on a face: side 's' (y = at, facing -y), 'e' (x = at, facing +x), 'w', 'n'. */
function panel(p: Part, side: 's' | 'n' | 'e' | 'w', at: number, a0: number, a1: number, z0: number, z1: number, d = 0.03) {
  if (side === 's') p.quad([a0, at - d, z0], [a1, at - d, z0], [a1, at - d, z1], [a0, at - d, z1])
  if (side === 'n') p.quad([a1, at + d, z0], [a0, at + d, z0], [a0, at + d, z1], [a1, at + d, z1])
  if (side === 'e') p.quad([at + d, a0, z0], [at + d, a1, z0], [at + d, a1, z1], [at + d, a0, z1])
  if (side === 'w') p.quad([at - d, a1, z0], [at - d, a0, z0], [at - d, a0, z1], [at - d, a1, z1])
}
/** A quad seen from both sides (thin glass, a canopy plate). */
function both(p: Part, a: V3, b: V3, c: V3, d: V3) {
  p.quad(a, b, c, d)
  p.quad(d, c, b, a)
}

/** A wedge lantern: a frosted glass box whose top slopes down to the front. */
function lantern(glass: Part, metal: Part, x0: number, x1: number, y0: number, y1: number, z0: number, zf: number, zb: number, hi: boolean) {
  const P = (x: number, y: number, z: number): V3 => [x, y, z]
  // Front, back, sides and the sloping top.
  glass.quad(P(x0, y0, z0), P(x1, y0, z0), P(x1, y0, zf), P(x0, y0, zf))
  glass.quad(P(x1, y1, z0), P(x0, y1, z0), P(x0, y1, zb), P(x1, y1, zb))
  glass.quad(P(x1, y0, z0), P(x1, y1, z0), P(x1, y1, zb), P(x1, y0, zf))
  glass.quad(P(x0, y1, z0), P(x0, y0, z0), P(x0, y0, zf), P(x0, y1, zb))
  glass.quad(P(x0, y0, zf), P(x1, y0, zf), P(x1, y1, zb), P(x0, y1, zb))
  // Steel frame: the edges of the top and the corner posts.
  const t = hi ? 0.045 : 0.06
  const edge = (a: V3, b: V3) => {
    const dx = b[0] - a[0], dy = b[1] - a[1], dz = b[2] - a[2], l = Math.hypot(dx, dy, dz)
    const u: V3 = [dx / l, dy / l, dz / l]
    const s: V3 = Math.abs(u[2]) > 0.9 ? [1, 0, 0] : [-u[1], u[0], 0]
    const sl = Math.hypot(s[0], s[1], s[2]), sn: V3 = [s[0] / sl, s[1] / sl, s[2] / sl]
    const w: V3 = [u[1] * sn[2] - u[2] * sn[1], u[2] * sn[0] - u[0] * sn[2], u[0] * sn[1] - u[1] * sn[0]]
    const ring = (c: V3): V3[] => [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([i, j]): V3 => [c[0] + (sn[0] * i + w[0] * j) * t, c[1] + (sn[1] * i + w[1] * j) * t, c[2] + (sn[2] * i + w[2] * j) * t])
    const r0 = ring(a), r1 = ring(b)
    metal.loft([r0, r1])
    metal.cap(r1, true); metal.cap(r0, false)
  }
  edge(P(x0, y0, zf), P(x1, y0, zf)); edge(P(x0, y1, zb), P(x1, y1, zb))
  edge(P(x0, y0, zf), P(x0, y1, zb)); edge(P(x1, y0, zf), P(x1, y1, zb))
  for (const [x, y, z] of [[x0, y0, zf], [x1, y0, zf], [x0, y1, zb], [x1, y1, zb]] as V3[]) edge(P(x, y, z0), P(x, y, z))
  if (hi) {
    // Mullions dividing each face into its glass panes.
    const n = 3
    for (let i = 1; i < n; i++) {
      const x = x0 + ((x1 - x0) * i) / n
      edge(P(x, y0, z0), P(x, y0, zf)); edge(P(x, y0, zf), P(x, y1, zb))
    }
    edge(P(x0, (y0 + y1) / 2, z0), P(x0, (y0 + y1) / 2, (zf + zb) / 2))
    edge(P(x1, (y0 + y1) / 2, z0), P(x1, (y0 + y1) / 2, (zf + zb) / 2))
  }
}

function build(hi: boolean) {
  const pre = new Part(), metal = new Part(), win = new Part(), lit = new Part(), sky = new Part(), lan = new Part()
  // ===== The pavilion: L-shaped plan, walls to the coping ===================
  const plan: XY[] = [[XW, YR], [XS, YR], [XS, YF], [XE, YF], [XE, YN], [XW, YN]]
  // Walls, skipping the portal (cut below) on the west front.
  const PX0 = -7.5, PX1 = -3.0, PZ = 3.15
  wallsPoly(pre, plan, 0, ZR - 0.25, (a, b) => a[1] === YR && b[1] === YR && a[0] < b[0])
  // The west front with the portal opening.
  pre.quad([XW, YR, 0], [PX0, YR, 0], [PX0, YR, ZR - 0.25], [XW, YR, ZR - 0.25])
  pre.quad([PX1, YR, 0], [XS, YR, 0], [XS, YR, ZR - 0.25], [PX1, YR, ZR - 0.25])
  pre.quad([PX0, YR, PZ], [PX1, YR, PZ], [PX1, YR, ZR - 0.25], [PX0, YR, ZR - 0.25])
  // The coping band, projecting a little, and the roof deck inside it.
  const cop = plan.map(([x, y]): XY => [x + (x < 0 && x === XW ? -0.08 : x === XE ? 0.08 : 0), y + (y === YN ? 0.08 : y === YF || y === YR ? -0.08 : 0)])
  wallsPoly(pre, cop, ZR - 0.25, ZR)
  pre.quad([cop[0][0], cop[0][1], ZR - 0.25], [cop[1][0], cop[1][1], ZR - 0.25], [XS, YR, ZR - 0.25], [XW, YR, ZR - 0.25])
  pre.quad([cop[2][0], cop[2][1], ZR - 0.25], [cop[3][0], cop[3][1], ZR - 0.25], [XE, YF, ZR - 0.25], [XS, YF, ZR - 0.25])
  capPoly(pre, cop, ZR, true)
  // ===== The portal: the lit escalator hall seen through the opening =======
  const HD = 2.6 // depth of the hall shown behind the opening
  lit.quad([PX0, YR + HD, 0], [PX1, YR + HD, 0], [PX1, YR + HD, PZ], [PX0, YR + HD, PZ])
  lit.quad([PX0, YR, 0], [PX0, YR + HD, 0], [PX0, YR + HD, PZ], [PX0, YR, PZ])
  lit.quad([PX1, YR + HD, 0], [PX1, YR, 0], [PX1, YR, PZ], [PX1, YR + HD, PZ])
  lit.quad([PX0, YR, PZ], [PX0, YR + HD, PZ], [PX1, YR + HD, PZ], [PX1, YR, PZ])
  // The floor of the hall (the sidewalk carries on in), in precast.
  pre.quad([PX0, YR, 0.02], [PX1, YR, 0.02], [PX1, YR + HD, 0.02], [PX0, YR + HD, 0.02])
  // Escalators going down into the hall, and the stair beside them.
  if (hi) {
    for (const [x0, x1] of [[-6.4, -5.5], [-5.3, -4.4]]) {
      box(metal, x0, YR + 0.9, 0, x1, YR + HD - 0.05, 1.05)
      box(metal, x0 - 0.08, YR + 0.9, 0, x0, YR + HD - 0.05, 1.1)
    }
    for (let i = 0; i < 4; i++) box(pre, -4.2, YR + 1.0 + i * 0.35, 0, -3.15, YR + HD - 0.05, 0.9 - i * 0.2)
    box(metal, -7.3, YR + 0.6, 0, -7.2, YR + 1.8, 1.1)
  } else {
    box(metal, -6.4, YR + 0.9, 0, -4.4, YR + HD - 0.05, 1.05)
  }
  // ===== The canopy: a perforated steel plate sloping down from the portal head =
  const cy0 = YR, cy1 = YR - 2.2, cz0 = PZ + 0.07, cz1 = PZ - 0.3
  box(metal, PX0 - 0.2, cy1, cz1 - 0.08, PX1 + 0.2, cy1 + 0.12, cz1 + 0.04, true)
  if (hi) {
    // The frame and its slats.
    const ns = 9
    for (let i = 0; i <= ns; i++) {
      const x = PX0 - 0.2 + ((PX1 - PX0 + 0.4) * i) / ns
      const a: V3 = [x - 0.04, cy0, cz0], b: V3 = [x + 0.04, cy1, cz1]
      metal.loft([[[a[0], a[1], a[2] - 0.06], [b[0], a[1], a[2] - 0.06], [b[0], a[1], a[2] + 0.06], [a[0], a[1], a[2] + 0.06]], [[a[0], b[1], b[2] - 0.06], [b[0], b[1], b[2] - 0.06], [b[0], b[1], b[2] + 0.06], [a[0], b[1], b[2] + 0.06]]].map((r) => r as V3[]))
    }
    for (let j = 1; j < 6; j++) {
      const t = j / 6, y = cy0 + (cy1 - cy0) * t, z = cz0 + (cz1 - cz0) * t
      both(metal, [PX0 - 0.2, y - 0.1, z], [PX1 + 0.2, y - 0.1, z], [PX1 + 0.2, y + 0.1, z + 0.01], [PX0 - 0.2, y + 0.1, z + 0.01])
    }
  } else {
    both(metal, [PX0 - 0.2, cy0, cz0], [PX1 + 0.2, cy0, cz0], [PX1 + 0.2, cy1, cz1], [PX0 - 0.2, cy1, cz1])
  }
  // ===== Glazing: the return's door and art glass, the east front's panels ==
  // Return face (x = XS, facing west): the steel door and an art-glass panel.
  panel(win, 'w', XS, YF + 0.35, YR - 0.15, 0.15, 2.9)
  panel(metal, 'w', XS, YF + 0.35, YR - 0.15, 2.9, 3.05, 0.04)
  // East front (y = YF): art glass, the Muni pier, art glass, the lift bay.
  const bays: Array<[number, number]> = [[XS + 0.3, -0.1], [1.2, 3.1]]
  for (const [a0, a1] of bays) {
    panel(win, 's', YF, a0, a1, 0.15, 2.9)
    panel(metal, 's', YF, a0 - 0.08, a1 + 0.08, 2.9, 3.02, 0.045)
    panel(metal, 's', YF, a0 - 0.08, a1 + 0.08, 0.0, 0.15, 0.045)
  }
  // The lift: a recess with its steel doors and a glazed head.
  const LX0 = 3.5, LX1 = 4.9
  panel(metal, 's', YF, LX0, LX1, 0.0, 2.3, 0.02)
  panel(win, 's', YF, LX0, LX1, 2.3, 2.9, 0.02)
  if (hi) {
    // Mullions on the art glass, the lift's door split.
    for (const [a0, a1] of bays) for (let k = 0; k <= 2; k++) {
      const x = a0 + ((a1 - a0) * k) / 2
      box(metal, x - 0.04, YF - 0.06, 0.15, x + 0.04, YF, 2.9)
    }
    box(metal, XS - 0.06, YF + 0.35 + 1.0, 0.15, XS, YF + 0.35 + 1.06, 2.9)
    box(metal, (LX0 + LX1) / 2 - 0.02, YF - 0.035, 0.0, (LX0 + LX1) / 2 + 0.02, YF, 2.3)
    // The precast panel grid, each panel slightly proud of its joints.
    const relief = (side: 's' | 'w' | 'e' | 'n', at: number, a0: number, a1: number, skip: (a: number, b: number) => boolean) => {
      const nw = Math.max(1, Math.round((a1 - a0) / 1.5))
      for (let i = 0; i < nw; i++) for (const [z0, z1] of [[0.05, 1.1], [1.15, 2.2], [2.25, 3.2]]) {
        const b0 = a0 + ((a1 - a0) * i) / nw + 0.03, b1 = a0 + ((a1 - a0) * (i + 1)) / nw - 0.03
        if (skip(b0, b1)) continue
        panel(pre, side, at, b0, b1, z0, z1, 0.025)
        // Joint sides so the relief catches light.
        if (side === 'e' || side === 'w') {
          const o = side === 'e' ? 0.025 : -0.025
          for (const bb of [b0, b1]) pre.quad([at, bb, z0], [at + o, bb, z0], [at + o, bb, z1], [at, bb, z1])
          pre.quad([at, b0, z1], [at + o, b0, z1], [at + o, b1, z1], [at, b1, z1])
        }
        if (side === 's') {
          pre.quad([b0, at, z0], [b0, at - 0.025, z0], [b0, at - 0.025, z1], [b0, at, z1])
          pre.quad([b1, at - 0.025, z0], [b1, at, z0], [b1, at, z1], [b1, at - 0.025, z1])
          pre.quad([b0, at - 0.025, z1], [b1, at - 0.025, z1], [b1, at, z1], [b0, at, z1])
        }
      }
    }
    relief('s', YR, XW, PX0, () => false)
    relief('s', YF, XS, XE, (b0, b1) => bays.some(([a0, a1]) => b1 > a0 - 0.1 && b0 < a1 + 0.1) || (b1 > LX0 && b0 < LX1))
    relief('e', XE, YF, YN, () => false)
    relief('w', XW, YR, YN, () => false)
  }
  // ===== Roof: the skylight, the lanterns, the railing =======================
  const LZ = ZR + 0.02
  if (hi) {
    // The skylight's steel grid.
    for (let i = 0; i <= 8; i++) {
      const x = XW + 0.5 + ((XE - 0.5 - (XW + 0.5)) * i) / 8
      box(metal, x - 0.04, -2.1, LZ, x + 0.04, YN - 0.45, LZ + 0.06)
    }
  }
  sky.quad([XW + 0.5, -2.1, LZ + 0.02], [XE - 0.5, -2.1, LZ + 0.02], [XE - 0.5, YN - 0.45, LZ + 0.02], [XW + 0.5, YN - 0.45, LZ + 0.02])
  // The two lanterns at the front edge of the east part.
  for (const [x0, x1] of [[-1.4, 2.3], [4.4, 7.4]]) {
    box(pre, x0 - 0.1, YF + 0.1, ZR - 0.01, x1 + 0.1, -0.5, ZR + 0.25)
    lantern(lan, metal, x0, x1, YF + 0.2, -0.6, ZR + 0.25, 4.75, 5.65, hi)
  }
  // Glass railing on the street edges of the roof.
  const rails: Array<[V3, V3]> = [[[XW, YR - 0.05, ZR], [XS, YR - 0.05, ZR]], [[XS - 0.05, YR, ZR], [XS - 0.05, YF, ZR]], [[XS, YF - 0.05, ZR], [-1.5, YF - 0.05, ZR]], [[2.4, YF - 0.05, ZR], [4.3, YF - 0.05, ZR]]]
  for (const [a, b] of rails) {
    sky.quad(a, b, [b[0], b[1], ZRAIL - 0.05], [a[0], a[1], ZRAIL - 0.05])
    const dx = b[0] - a[0], dy = b[1] - a[1], l = Math.hypot(dx, dy)
    const nx = -dy / l * 0.04, ny = dx / l * 0.04
    // The steel cap rail.
    metal.loft([[[a[0] - nx, a[1] - ny, ZRAIL - 0.06], [b[0] - nx, b[1] - ny, ZRAIL - 0.06], [b[0] + nx, b[1] + ny, ZRAIL - 0.06], [a[0] + nx, a[1] + ny, ZRAIL - 0.06]], [[a[0] - nx, a[1] - ny, ZRAIL], [b[0] - nx, b[1] - ny, ZRAIL], [b[0] + nx, b[1] + ny, ZRAIL], [a[0] + nx, a[1] + ny, ZRAIL]]] as V3[][])
    if (hi) for (let k = 0; k <= Math.round(l / 1.5); k++) {
      const t = k / Math.round(l / 1.5), x = a[0] + dx * t, y = a[1] + dy * t
      box(metal, x - 0.03, y - 0.03, ZR, x + 0.03, y + 0.03, ZRAIL)
    }
  }
  return [
    { part: welded(pre), material: mat('precast', 0xd5bfac) },
    { part: welded(metal), material: mat('metal', 0x62666b, 0.6) },
    { part: welded(win), material: mat('window', 0xa9bfd1, 0.35) },
    { part: welded(lit), material: mat('entrance', 0xfff0cd) },
    { part: welded(sky), material: { ...mat('glass', 0x9cc6df, 0.24), doubleSided: true } },
    { part: welded(lan), material: { ...mat('glass-2', 0xdfe8ec, 0.3), doubleSided: true } },
  ] as Array<{ part: Part; material: MaterialSpec }>
}

if (import.meta.main) {
  const extras = { landmark: 'Union Square/Market Street station', wikidata: 'Q21016288', bearing: BEARING, osm: 'way/616479968' }
  writeModel('Union Square/Market Street station', ID, build(false), extras, 5000)
  writeModel('Union Square/Market Street station', ID, build(true), extras, 40000, `${ID}.detail`)
}
