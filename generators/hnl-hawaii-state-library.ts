/**
 * Hawaii State Library, 478 South King Street, Honolulu (1913, Henry D.
 * Whitfield, as the Library of Hawaii, a Carnegie library; wings round a
 * courtyard and the rear block added later; NRHP, part of the Hawaii
 * Capital Historic District) — original procedural geometry, CC0-1.0, no
 * textures.
 * bun generators/hnl-hawaii-state-library.ts   (writes the low and the detail GLB)
 *
 * Map frame: x east, y north, z up, metres; origin on the ground at the
 * anchor. Built turned to the library's own axes: catalog bearing 48.2
 * (the outline's long walls run at 48 / 228 degrees). Model -y is the
 * King Street front (south-west), +y the rear over the State Capitol's
 * reflecting pool; x runs along King Street towards Punchbowl Street.
 * Anchor = area centroid of the OSM multipolygon relation/11351641's outer
 * ring: -157.8575472, 21.3059059.
 *
 * Identity, in order: the long, low cream King Street front with its
 * recessed loggia of eight tall white Ionic columns before three great
 * arched doorways, on a broad flight of steps, between two solid end
 * pavilions with a big window over a smaller one; the low-pitched hipped
 * roofs of green tile all round, flat-topped over the deep blocks, with the
 * front block's skylight lantern; the open courtyard behind the front
 * block, closed by two-storey wings with open upper galleries; the long
 * side walls with two storeys of tall windows; the rear block with three
 * great arched windows in a recessed centre between two pavilions.
 *
 * Evidence
 * - OSM relation/11351641 (Hawaii State Library, building=yes, height 17,
 *   2 levels): outer way/807416825 (untagged, 42.7 x 86.6 m, with small
 *   jogs along the sides and a 16 x 2.8 m recess in the middle of the
 *   rear) and inner way/830440950 (area=yes, the 16.6 x 17.4 m open
 *   courtyard behind the front block). No building:part or other building
 *   lies inside (OSM API map query). Everything in the outer ring is one
 *   building joined above ground: the lidar shows roof all the way round
 *   the courtyard, 9-13 m up, and no gap anywhere between front block,
 *   wings and rear block.
 * - Lidar: HI_NOAAMauiOahu_2_B20 (NOAA, flown 2020), 0.5 m grid, sampled in
 *   the model frame (about 3 m off OSM, which is followed). Ground 5.6 m
 *   (abs.) round the building, the courtyard 1.0 higher. Above the ground:
 *   eaves 10.1 all round the outside; the front block a hipped roof to a
 *   flat top at 11.9 with a raised middle (the skylight) to 13.2; the side
 *   wings ridged to 12.2 along their middles, with their courtyard eaves
 *   at 9.2; a ridged range across the back of the courtyard to 11.5; the
 *   rear block hipped to a broad flat top at 12.9.
 * - USGS NAIP: green tile slopes round pale flat tops; the dark skylight
 *   rectangle in the front block; the dark courtyard.
 * - Terrain (Mapterhorn z15): dips up to 2.6 m under the footprint from
 *   the King Street front; the model stands on the front's level, G = 2.8
 *   over the footprint's lowest point, with the walls run down to it;
 *   elevation 0.
 * - Front proportions from Senapa's frontal photo (01), scaled by the
 *   42.7 m front: the loggia 26.4 m wide and some 3.6 m deep, eight
 *   columns 3.3 m apart, about 1 m thick and 7.4 m tall from a platform
 *   1.0 m up, the entablature from 8.4 to the eaves at 10.1; arched
 *   doorways 3.2 m wide at x 0 and +-6.6, springing at 6.5; the end
 *   pavilions with a 2.4 m window from 2.0 to 5.4 and a 1.8 m one from 6.4
 *   to 8.0, pilasters at their edges.
 * - Rear from the Flickr photo 15046208991 (across the pool): two storeys;
 *   three arched windows about 3.4 m wide in the recessed centre; three
 *   bays of paired-storey windows on each pavilion; the long side walls
 *   with two storeys of tall narrow windows.
 * - Courtyard from Senapa's photos (04, 05): two storeys in grey cast
 *   stone, doors below, the wings with open galleries upstairs.
 * - Colours from the photos: cream walls #e6dcc3, white columns and
 *   cornices #f3efe4, green tile #6d8166, flat roofs pale grey #c9c8c0,
 *   courtyard stone grey #aaa69c.
 * - Published: NRHP; Wikipedia "Hawaii State Library" (1913, Whitfield;
 *   Neoclassical). The brief's "red tile roof" does not match the photos:
 *   the tile is green.
 *
 * Photos (all evidence):
 *  - Steven Pavlov (Senapa), "2023-04-19, Hawaii State Library, 01-09.jpg",
 *    CC BY-SA 4.0 (front 01, 02; courtyard 04, 05)
 *    https://commons.wikimedia.org/wiki/File:2023-04-19,_Hawaii_State_Library,_01.jpg
 *  - Teemu008, "Hawaii State Library (15046208991).jpg", Flickr via
 *    Commons, CC BY-SA 2.0 (rear and east side)
 *    https://commons.wikimedia.org/wiki/File:Hawaii_State_Library_(15046208991).jpg
 *  - Cliff, "Honolulu Library (2853707705).jpg" and "(2854638602).jpg",
 *    CC BY 2.0 (front from the east and the west)
 *  - Joel Bradshaw, "HawaiiStateLibrary.JPG", public domain (front)
 *  - Radosław Botev, "Hawaii State Library Honolulu.jpg", CC BY 3.0 pl (front)
 *
 * Doubts: the courtyard eaves are drawn at one height with the outer ones'
 * slopes; the flat tops' extents and the lantern's size are read from
 * lidar and NAIP; the side walls' window rhythm is regular, not counted
 * bay by bay; the loggia's depth is estimated.
 */
import { Part, writeGlb, type V3 } from './mesh'
import { PALETTE, finish } from './palette'
import { cap, lathe, onWall, walls, type XY } from './chi-aon-center'

const ID = 'hnl-hawaii-state-library'
const ANCHOR: [number, number] = [21.3059059, -157.8575472]
const BEARING = 48.2

type Mat = { wall: Part; trim: Part; roof: Part; deck: Part; win: Part; stone: Part }

function face(p: Part, pts: V3[], n: V3) {
  let gx = 0, gy = 0, gz = 0
  for (let i = 0; i < pts.length; i++) {
    const a = pts[i], b = pts[(i + 1) % pts.length]
    gx += (a[1] - b[1]) * (a[2] + b[2]); gy += (a[2] - b[2]) * (a[0] + b[0]); gz += (a[0] - b[0]) * (a[1] + b[1])
  }
  const q = gx * n[0] + gy * n[1] + gz * n[2] >= 0 ? pts : [...pts].reverse()
  for (let i = 1; i < q.length - 1; i++) p.tri(q[0], q[i], q[i + 1])
}
const rect = (x0: number, y0: number, x1: number, y1: number): XY[] => [[x0, y0], [x1, y0], [x1, y1], [x0, y1]]

/** A box between two corners. */
function box(p: Part, x0: number, y0: number, z0: number, x1: number, y1: number, z1: number, skip = 'b') {
  const c = rect(x0, y0, x1, y1)
  for (let i = 0; i < 4; i++) {
    const a = c[i], b = c[(i + 1) % 4]
    if (skip.includes('senw'[i])) continue
    face(p, [[a[0], a[1], z0], [b[0], b[1], z0], [b[0], b[1], z1], [a[0], a[1], z1]], [b[1] - a[1], a[0] - b[0], 0])
  }
  if (!skip.includes('t')) face(p, c.map(([x, y]) => [x, y, z1] as V3), [0, 0, 1])
  if (!skip.includes('b')) face(p, c.map(([x, y]) => [x, y, z0] as V3), [0, 0, -1])
}
/** A round-headed panel on wall a→b: centre s, width wd, sill z0, springing zs. */
function arch(p: Part, a: XY, b: XY, s: number, wd: number, z0: number, zs: number, out = 0.04, seg = 8) {
  const { P, n } = onWall(a, b)
  const pts: V3[] = [P(s - wd / 2, z0, out), P(s + wd / 2, z0, out)]
  for (let i = 0; i <= seg; i++) { const t = (Math.PI * i) / seg; pts.push(P(s + (wd / 2) * Math.cos(t), zs + (wd / 2) * Math.sin(t), out)) }
  face(p, pts, [n[0], n[1], 0])
}
/** A flat panel on wall a→b. */
function pane(p: Part, a: XY, b: XY, s0: number, s1: number, z0: number, z1: number, out = 0.04) {
  const { P, n } = onWall(a, b)
  face(p, [P(s0, z0, out), P(s1, z0, out), P(s1, z1, out), P(s0, z1, out)], [n[0], n[1], 0])
}
/**
 * A hipped (or, with an inset of 0, gabled) roof over a rectangle: the eave
 * ring `oh` outside it at ze, the top ring inset (ix, iy) at zt, flat-topped
 * where the top ring keeps an area.
 */
function roof(m: Mat, x0: number, y0: number, x1: number, y1: number, ze: number, zt: number, ix: number, iy: number, oh = 0.5) {
  const E = rect(x0 - oh, y0 - oh, x1 + oh, y1 + oh)
  const T = rect(x0 + ix, y0 + iy, x1 - ix, y1 - iy)
  const out: XY[] = [[0, -1], [1, 0], [0, 1], [-1, 0]]
  for (let i = 0; i < 4; i++) {
    const j = (i + 1) % 4
    const pts: V3[] = [[E[i][0], E[i][1], ze], [E[j][0], E[j][1], ze], [T[j][0], T[j][1], zt], [T[i][0], T[i][1], zt]]
    const q = pts.filter((v, k) => { const w = pts[(k + 1) % 4]; return Math.hypot(v[0] - w[0], v[1] - w[1], v[2] - w[2]) > 1e-6 })
    face(m.roof, q, [out[i][0], out[i][1], 1])
  }
  if (ix * 2 < x1 - x0 - 1e-6 && iy * 2 < y1 - y0 - 1e-6) cap(m.deck, T, zt)
  cap(m.roof, E, ze - 0.02, false)
  // the fascia
  walls(m.trim, E, ze - 0.3, ze)
}

// ---- heights above the street ground ----
// The map's terrain (Mapterhorn) dips 2.6 m under the footprint, to the
// rear and the middle, though the lidar ground is flat; heights below are
// from the street at the King Street front, which stands G over y = 0.
const G = 2.8
const PLAT = 1.0 // the loggia platform, the courtyard and the ground floor
const EAVE = 10.1
const CEAVE = 9.4 // the top of the courtyard galleries' openings
const FTOP = 11.9 // the front block's flat top
const LANT = 13.0 // the skylight lantern
const WRIDGE = 12.2 // the side wings' ridges
const NRIDGE = 11.5 // the range across the back of the courtyard
const RTOP = 12.9 // the rear block's flat top

// ---- plan (OSM outer ring in the model frame; the front squared to y = -42.6) ----
const FY = -42.6
const LX = 13.2, LY = FY + 3.6 // the loggia: half-width and back wall
const OUTER: XY[] = [
  [21.08, 22.28], [20.08, 22.27], [20.08, 24.22], [21.6, 24.22], [21.77, 43.64], [8.21, 43.68], [8.18, 40.91],
  [-8.03, 41.0], [-8.0, 43.83], [-20.84, 43.92], [-21.07, 27.85], [-20.05, 27.84], [-20.14, 21.95], [-21.25, 21.96],
  [-21.92, -15.13], [-20.6, -15.51], [-20.56, -22.67], [-21.42, -22.68], [-21.33, FY],
  [-LX, FY], [-LX, LY], [LX, LY], [LX, FY], [21.37, FY],
]
const CX0 = -8.8, CY0 = -15.6, CX1 = 7.85, CY1 = 1.8 // the courtyard (inner way)
const COLS = [-11.55, -8.25, -4.95, -1.65, 1.65, 4.95, 8.25, 11.55]

function shell(m: Mat, det: boolean) {
  walls(m.wall, OUTER, 0, EAVE)
  // the cornice band under the eaves
  // (low: the fascia only; detail: a projecting band on every outer wall)
  if (det) {
    for (let i = 0; i < OUTER.length; i++) {
      const a = OUTER[i], b = OUTER[(i + 1) % OUTER.length]
      const { P, L } = onWall(a, b)
      if (L < 0.5) continue
      if (Math.abs(a[1] - LY) < 0.01 && Math.abs(b[1] - LY) < 0.01) continue
      face(m.trim, [P(0, EAVE - 0.9, 0.25), P(L, EAVE - 0.9, 0.25), P(L, EAVE - 0.3, 0.25), P(0, EAVE - 0.3, 0.25)], [...onWall(a, b).n, 0] as V3)
      face(m.trim, [P(0, EAVE - 0.9, 0), P(L, EAVE - 0.9, 0), P(L, EAVE - 0.9, 0.25), P(0, EAVE - 0.9, 0.25)], [0, 0, -1])
      // the base course
      face(m.trim, [P(0, 0, 0.12), P(L, 0, 0.12), P(L, PLAT, 0.12), P(0, PLAT, 0.12)], [...onWall(a, b).n, 0] as V3)
      face(m.trim, [P(0, PLAT, 0), P(L, PLAT, 0), P(L, PLAT, 0.12), P(0, PLAT, 0.12)], [0, 0, 1])
    }
  }
  // the courtyard: its walls face in, grey cast stone on both storeys
  const C = rect(CX0, CY0, CX1, CY1).reverse()
  walls(m.stone, C, PLAT - 0.1, PLAT + 4.2)
  walls(m.stone, C, PLAT + 4.2, EAVE)
  cap(m.stone, rect(CX0, CY0, CX1, CY1), PLAT)
  if (det) {
    // the round planter in the middle
    lathe(m.stone, (CX0 + CX1) / 2, (CY0 + CY1) / 2, [[3.0, PLAT], [3.0, PLAT + 0.5], [2.8, PLAT + 0.5], [2.8, PLAT + 0.6]], 24)
  }
}

function roofs(m: Mat, det: boolean) {
  // the front block, hipped to a flat top, with the skylight lantern
  roof(m, -21.4, FY, 21.4, CY0, EAVE, FTOP, 4.5, 4.5)
  const lx = 8, ly0 = -33.5, ly1 = -28.5
  box(m.win, -lx, ly0, FTOP, lx, ly1, LANT - 0.3, 'bt')
  roof(m, -lx, ly0, lx, ly1, LANT - 0.3, LANT, 1.0, 1.0, 0.2)
  if (det) for (let k = -lx + 1; k < lx - 0.5; k += 2) {
    box(m.trim, k - 0.08, ly0 - 0.07, FTOP, k + 0.08, ly0 + 0.1, LANT - 0.3, 'bt')
    box(m.trim, k - 0.08, ly1 - 0.1, FTOP, k + 0.08, ly1 + 0.07, LANT - 0.3, 'bt')
  }
  // the side wings, ridged along their middles
  roof(m, -21.4, CY0 - 2.5, CX0, 13.5, EAVE, WRIDGE, (CX0 + 21.4) / 2, 0)
  roof(m, CX1, CY0 - 2.5, 21.4, 13.5, EAVE, WRIDGE, (21.4 - CX1) / 2, 0)
  // the range across the back of the courtyard
  roof(m, -15, CY1, 14, 15, EAVE, NRIDGE, 0, (15 - CY1) / 2)
  // the rear block and its two pavilions
  roof(m, -21.4, 13, 21.8, 41, EAVE, RTOP, 6, 6)
  roof(m, -21.4, 34, -8, 43.9, EAVE, 11.9, 3.2, 3.2)
  roof(m, 8.2, 34, 21.8, 43.7, EAVE, 11.9, 3.2, 3.2)
  if (det) {
    // vents and chimneys on the flat tops
    box(m.trim, -12, 24, RTOP, -10.2, 25.4, RTOP + 1.0)
    box(m.trim, 10.2, 24, RTOP, 12, 25.4, RTOP + 1.0)
    box(m.trim, -3, 30, RTOP, 3, 33, RTOP + 0.8)
  }
}

function front(m: Mat, det: boolean) {
  const seg = det ? 10 : 6
  // the loggia: platform, back wall with three arched doorways, columns, entablature
  cap(m.stone, rect(-LX, FY, LX, LY), PLAT)
  const back: [XY, XY] = [[-LX, LY], [LX, LY]]
  // the loggia's walls in shade, read as the grey of the stone
  pane(m.stone, back[0], back[1], 0, 2 * LX, PLAT, 8.4, 0.07)
  pane(m.stone, [-LX, FY], [-LX, LY], 0, 3.6, PLAT, 8.4, 0.07)
  pane(m.stone, [LX, LY], [LX, FY], 0, 3.6, PLAT, 8.4, 0.07)
  for (const x of [-6.6, 0, 6.6]) {
    arch(m.win, back[0], back[1], x + LX, 3.2, PLAT, 6.5, 0.16, seg)
    if (det) arch(m.trim, back[0], back[1], x + LX, 3.7, PLAT + 5.4, 6.5, 0.1, seg)
  }
  // the loggia's ceiling under the entablature
  cap(m.trim, rect(-LX, FY, LX, LY), 8.4, false)
  box(m.trim, -LX - 0.1, FY - 0.15, 8.4, LX + 0.1, FY + 0.6, EAVE - 0.3, 'bt')
  for (const x of COLS) {
    if (det) lathe(m.trim, x, FY + 0.6, [[0.62, PLAT], [0.62, PLAT + 0.35], [0.5, PLAT + 0.45], [0.43, 7.9], [0.55, 8.05], [0.6, 8.25], [0.6, 8.4]], 14)
    else lathe(m.trim, x, FY + 0.6, [[0.5, PLAT], [0.43, 8.0], [0.58, 8.4]], 8)
    if (det) box(m.trim, x - 0.75, FY + 0.6 - 0.2, 8.0, x + 0.75, FY + 0.6 + 0.2, 8.3, 'b') // Ionic volutes, as a bolster
  }
  // the steps across the loggia
  const n = det ? 6 : 3, run = 2.6 / n
  for (let i = 0; i < n; i++) {
    const z = PLAT - (i * PLAT) / n, y1 = FY - i * run, y0 = y1 - run
    box(m.stone, -LX + 0.5, y0, -G, LX - 0.5, y1, z, 'bn')
  }
  // the end pavilions: a big window over a smaller one, pilasters at the edges
  const f: [XY, XY] = [[-21.33, FY], [21.37, FY]]
  const S = (x: number) => x + 21.33
  for (const x of [-16.8, 16.8]) {
    pane(m.win, f[0], f[1], S(x) - 1.2, S(x) + 1.2, 2.0, 5.4)
    pane(m.win, f[0], f[1], S(x) - 0.9, S(x) + 0.9, 6.4, 8.0)
    if (det) {
      pane(m.trim, f[0], f[1], S(x) - 1.45, S(x) + 1.45, 1.7, 2.0, 0.1)
      pane(m.trim, f[0], f[1], S(x) - 1.1, S(x) + 1.1, 5.6, 6.2, 0.06)
    }
  }
  for (const x of [-20.7, -13.9, 13.9, 20.7]) {
    const { P, n: nn } = onWall(f[0], f[1])
    const s0 = S(x) - 0.6, s1 = S(x) + 0.6, o = det ? 0.18 : 0.1
    face(m.trim, [P(s0, PLAT, o), P(s1, PLAT, o), P(s1, EAVE - 0.9, o), P(s0, EAVE - 0.9, o)], [nn[0], nn[1], 0])
    if (det) {
      face(m.trim, [P(s0, PLAT, 0), P(s0, PLAT, o), P(s0, EAVE - 0.9, o), P(s0, EAVE - 0.9, 0)], [-onWall(f[0], f[1]).u[0], -onWall(f[0], f[1]).u[1], 0])
      face(m.trim, [P(s1, PLAT, 0), P(s1, PLAT, o), P(s1, EAVE - 0.9, o), P(s1, EAVE - 0.9, 0)], [onWall(f[0], f[1]).u[0], onWall(f[0], f[1]).u[1], 0])
    }
  }
}

/** Two storeys of tall windows on every other outer wall; the rear's arches. */
function sides(m: Mat, det: boolean) {
  for (let i = 0; i < OUTER.length; i++) {
    const a = OUTER[i], b = OUTER[(i + 1) % OUTER.length]
    const L = Math.hypot(b[0] - a[0], b[1] - a[1])
    if (L < 4) continue
    if (Math.abs(a[1] - FY) < 0.01 && Math.abs(b[1] - FY) < 0.01) continue // the front
    if (a[1] < LY + 0.01 && b[1] < LY + 0.01 && Math.abs(a[0]) <= LX + 0.01 && Math.abs(b[0]) <= LX + 0.01) continue // the loggia
    if (Math.abs(a[1] - b[1]) < 0.5 && a[1] > 40 && a[1] < 41.5) {
      // the recessed rear centre: three great arched windows
      for (const s of [L / 2 - 5.4, L / 2, L / 2 + 5.4]) {
        arch(m.win, a, b, s, 3.4, PLAT + 0.2, 6.2, 0.13, det ? 10 : 6)
        if (det) arch(m.trim, a, b, s, 4.0, PLAT + 5.2, 6.2, 0.06, 10)
      }
      continue
    }
    const k = Math.max(1, Math.round((L - 1.6) / 3.4)), sp = (L - 1.6) / k
    for (let q = 0; q < k; q++) {
      const s = 0.8 + sp * (q + 0.5)
      pane(m.win, a, b, s - 0.6, s + 0.6, 2.0, 4.6)
      pane(m.win, a, b, s - 0.6, s + 0.6, 5.8, 8.2)
      if (det) {
        pane(m.trim, a, b, s - 0.75, s + 0.75, 1.8, 2.0, 0.08)
        pane(m.trim, a, b, s - 0.75, s + 0.75, 5.6, 5.8, 0.08)
      }
    }
  }
}

/** The courtyard elevations: doors in the stone storey, galleries above on the wings. */
function court(m: Mat, det: boolean) {
  const C = rect(CX0, CY0, CX1, CY1).reverse()
  for (let i = 0; i < 4; i++) {
    const a = C[i], b = C[(i + 1) % 4]
    const L = Math.hypot(b[0] - a[0], b[1] - a[1])
    const side = Math.abs(a[0] - b[0]) < 0.01 // a wing's courtyard face
    const k = 5, sp = (L - 1.6) / k
    for (let q = 0; q < k; q++) {
      const s = 0.8 + sp * (q + 0.5)
      if (side) arch(m.win, a, b, s, 1.6, PLAT, PLAT + 2.6, 0.04, det ? 8 : 4)
      else pane(m.win, a, b, s - 0.7, s + 0.7, PLAT, PLAT + 3.0)
      if (!side) pane(m.win, a, b, s - 0.9, s + 0.9, PLAT + 5.0, PLAT + 7.2)
    }
    if (side) {
      // the open gallery: a dark band behind square posts
      pane(m.win, a, b, 0.6, L - 0.6, PLAT + 4.8, CEAVE - 0.6)
      if (det) {
        const { P, n } = onWall(a, b)
        for (let q = 0; q <= k; q++) {
          const s = 0.6 + ((L - 1.2) * q) / k
          for (const [s0, s1, o0, o1] of [[s - 0.3, s + 0.3, 0.12, 0.12], [s - 0.3, s - 0.3, 0, 0.12], [s + 0.3, s + 0.3, 0, 0.12]] as const) {
            if (s0 === s1) face(m.stone, [P(s0, PLAT + 4.8, o0), P(s0, PLAT + 4.8, o1), P(s0, CEAVE - 0.6, o1), P(s0, CEAVE - 0.6, o0)], s0 < s ? [-onWall(a, b).u[0], -onWall(a, b).u[1], 0] : [onWall(a, b).u[0], onWall(a, b).u[1], 0])
            else face(m.stone, [P(s0, PLAT + 4.8, o1), P(s1, PLAT + 4.8, o1), P(s1, CEAVE - 0.6, o1), P(s0, CEAVE - 0.6, o1)], [n[0], n[1], 0])
          }
        }
        // the gallery's railing
        const { P: P2, n: n2 } = onWall(a, b)
        face(m.stone, [P2(0.6, PLAT + 4.8, 0.08), P2(L - 0.6, PLAT + 4.8, 0.08), P2(L - 0.6, PLAT + 5.8, 0.08), P2(0.6, PLAT + 5.8, 0.08)], [n2[0], n2[1], 0])
      }
    }
  }
}

function build(det: boolean): Mat {
  const m: Mat = { wall: new Part(), trim: new Part(), roof: new Part(), deck: new Part(), win: new Part(), stone: new Part() }
  shell(m, det)
  roofs(m, det)
  front(m, det)
  sides(m, det)
  court(m, det)
  // everything above was drawn from the street ground; lift it onto the
  // map's terrain, which stands G over the footprint's lowest point at the
  // King Street front, and fill the walls down to y = 0
  for (const p of Object.values(m)) for (let i = 1; i < p.pos.length; i += 3) p.pos[i] += G
  walls(m.wall, OUTER, 0, G)
  return m
}

// floodlit at night along the King Street front
const flood = (p: V3, n: V3) => (n[2] > 0.8 ? 0.05 : p[1] < -38 ? 0.8 : 0.2)
function save(det: boolean) {
  const m = build(det)
  const parts = [
    { part: m.wall, material: { ...finish('hsl-cream', 0xe6dcc3), floodlight: flood } },
    { part: m.trim, material: { ...finish('hsl-white', 0xf3efe4), floodlight: flood } },
    { part: m.roof, material: finish('hsl-green-tile', 0x6d8166) },
    { part: m.deck, material: finish('hsl-flat-roof', 0xc9c8c0) },
    { part: m.win, material: PALETTE.window },
    { part: m.stone, material: finish('hsl-stone', 0xaaa69c) },
  ].filter((x) => x.part.triangles > 0)
  const triangles = parts.reduce((s, x) => s + x.part.triangles, 0)
  console.log(parts.map((x) => `${x.material.name}:${x.part.triangles}`).join(' '))
  const glb = writeGlb('Hawaii State Library', parts, {
    license: 'CC0-1.0', frame: 'Y up, -Z north, +X east; metres; ground anchor', anchor: ANCHOR, bearing: BEARING, height: G + LANT,
  })
  const [maxT, maxB] = det ? [40000, 1_500_000] : [5000, 250_000]
  if (triangles > maxT || glb.length > maxB) throw new Error(`${ID}${det ? ' detail' : ''}: budget exceeded: ${triangles} triangles / ${glb.length} bytes`)
  const out = new URL(`../models/${ID}${det ? '.detail' : ''}.glb`, import.meta.url).pathname
  Bun.write(out, glb)
  console.log(`${out}: ${triangles} triangles, ${glb.length} bytes`)
}
if (import.meta.main) { save(false); save(true) }
