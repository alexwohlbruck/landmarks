/**
 * Vanderbilt Apartments, the former George Vanderbilt Hotel (1924, William L.
 * Stoddart), 75 Haywood Street, Asheville, North Carolina — original
 * procedural geometry, CC0-1.0.
 * bun generators/avl-vanderbilt-apartments.ts writes
 * models/avl-vanderbilt-apartments.glb (low) and .detail.glb (detail) from one
 * builder. Uses `Face`, `band`, `settle` and `save` from avl-city-hall.ts.
 *
 * Its ornate front was stripped when it became apartments in 1969, and the
 * plain brick was given its cornices, belts and lattice in the early 2000s.
 * This is that present building.
 *
 * Map frame: x along the building away from Haywood Street (N 63 E), y towards
 * the Cherokee Center, z up, metres. Anchor = middle of OSM way/237757126's
 * bounds, -82.555192 35.596959; bearing -26.86. y = 0 is the ground behind the
 * building. Elevation 0.
 *
 * Identity, in order: the plain red-brick block with its wide white cornice
 * and two white belts; the cream lattice under the cornice at the corners; the
 * tall pale window frames of the two storeys over the shops; the cream
 * shopfront and its dark awning; the brick lift house and its aerial frame;
 * the taller stair tower at the back.
 *
 * Evidence
 * - OSM way/237757126 (building:levels 9, no height): the plan.
 * - USGS 3DEP lidar NC_Phase5_Buncombe_2017 (2017 flight), 0.5 m; z in this
 *   code = NAVD88 - 671.78, lowered by `settle` to the map's ground. MEASURED:
 *   roof 38.2, parapet 39, lift house 47, its lower part 41.4, stair tower
 *   41.5, and the low annex behind (14.3 and 18.4), which OSM's outline leaves
 *   out. The lidar sits 1.7 m south of OSM; the model follows OSM.
 * - MEASURED on the photos, by solving each camera against those heights and
 *   the plan (2 to 3 px): the 3.28 m storeys, windows, belts, lattice and
 *   shopfront of the Haywood Street front, and the wall facing the arena.
 * - Photos: Warren LeMay (w_lemay), CC BY-SA 2.0, 2023:
 *   "George Vanderbilt Hotel, Haywood Street and Vanderbilt Place"
 *   https://www.flickr.com/photos/59081381@N03/53418577436
 *   "Asheville Civic Center and George Vanderbilt Hotel"
 *   https://www.flickr.com/photos/59081381@N03/53418738058
 *   https://commons.wikimedia.org/wiki/File:Asheville_Civic_Center_and_George_Vanderbilt_Hotel,_Asheville,_NC_July_2023_-_3.jpg
 *   and, CC0, 2019: https://www.flickr.com/photos/59081381@N03/31801731127
 *   The back and the library side: "Asheville Skyline from Beaucatcher
 *   Mountain, August 2023 - 1.jpg" and "- 3.jpg" (Bill McMannis, CC BY 2.0,
 *   Wikimedia Commons).
 * - Published: 1924, Stoddart; 1969 conversion (the first photo's caption).
 * - Doubts: the library side is seen only from 1.5 km, where its belts and
 *   rows are clear but not the exact number of windows in a row: ten is an
 *   ESTIMATE. The annex is not photographed and is kept plain. The shop sign's
 *   lettering is left out.
 */
import { Part } from './mesh'
import { PALETTE, finish } from './palette'
import { cap, parapetRoof, rect, walls, type XY } from './chi-aon-center'
import { Face, band, save, settle } from './avl-city-hall'

const W = -25.3, S = -8.6, N = 16.05, WE = -8.7 // the block on the street
const SN = 7.8, E = 26.8 // the slab behind it
const TOP = 39
const ROW = (k: number) => 36.0 - 3.28 * k // window heads over the lower belt
const LOW = [15.45, 12.05] // and under it
const H = 1.85, WW = 1.1
/** The map stands y = 0 at 674.85 m (tools/terrain.ts check). */
const SETTLE = -3.07

function build(detail: boolean) {
  Face.lite = !detail
  const brick = new Part(), stain = new Part(), trim = new Part(), win = new Part(), dark = new Part()

  /** A sash window in its white frame, over an air-conditioner grille where there is one. */
  const sash = (f: Face, t: number, w: number, z0: number, z1: number, grille = false, out = 0) => {
    f.panel(trim, t - w / 2, t + w / 2, z0, z1, out + 0.04)
    const g = 0.12
    if (!detail) { f.panel(win, t - w / 2 + g, t + w / 2 - g, z0 + g, z1 - g, out + 0.07); return }
    const m = (z0 + z1) / 2
    f.panel(win, t - w / 2 + g, t + w / 2 - g, z0 + g, m - 0.04, out + 0.07); f.panel(win, t - w / 2 + g, t + w / 2 - g, m + 0.04, z1 - g, out + 0.07)
    f.box(trim, t - w / 2 - 0.06, t + w / 2 + 0.06, z0 - 0.12, z0, out, out + 0.12)
    if (grille) f.panel(dark, t - w / 2 + 0.03, t + w / 2 - 0.03, z0 - 0.52, z0 - 0.14, out + 0.05)
  }
  /** Storeys `a` to `b` of one column; the low model pairs them. */
  const column = (f: Face, t: number, w: number, a = 0, b = 5, grille = false) => {
    for (let k = a; k <= b; k += detail || k === 0 ? 1 : 2) sash(f, t, w, ROW(detail || k === 0 ? k : Math.min(k + 1, b)) - H, ROW(k), grille)
  }
  /** Crossed cream laths over a cream rail, `n` diamonds from t0 to t1. */
  const lattice = (f: Face, t0: number, t1: number, n: number) => {
    const z0 = 36.62, z1 = 37.85, p = (t1 - t0) / n, q = detail ? 0.08 : 0.11
    f.panel(trim, t0, t1, z0 - 0.2, z0, 0.05)
    for (let i = 0; i < n; i++) {
      const a = t0 + i * p, b = a + p
      f.poly(trim, [[a, z0], [a + q, z0], [b, z1 - q], [b, z1], [b - q, z1], [a, z0 + q]], 0.05)
      f.poly(trim, [[b, z0], [b, z0 + q], [a + q, z1], [a, z1], [a, z1 - q], [b - q, z0]], 0.05)
    }
  }

  // --- the block on the street and the slab behind ---------------------------------------
  const plan: XY[] = [[W, S], [E, S], [E, SN], [WE, SN], [WE, N], [W, N]]
  walls(brick, plan, 0, TOP)
  parapetRoof(trim, trim, plan, TOP, 0.4, 0.8)

  /** A white moulding round the three finished sides, returned at its ends. */
  const girdle = (steps: [number, number, number][]) => {
    for (const [z0, z1, o] of steps) {
      const r: XY[] = [[W - o, N + o], [W - o, S - o], [E, S - o], [E, S + 0.05], [W + 0.05, S + 0.05], [W + 0.05, N - 0.05], [WE, N - 0.05], [WE, N + o]]
      walls(trim, r, z0, z1); cap(trim, r, z1); cap(trim, r, z0, false)
    }
  }
  girdle(detail ? [[37.8, 38.2, 0.2], [38.2, 38.6, 0.5], [38.6, 38.95, 0.78], [38.95, TOP + 0.1, 0.95]] : [[37.8, 38.4, 0.35], [38.4, TOP + 0.1, 0.9]])
  girdle(detail ? [[32.7, 33.2, 0.16], [33.2, 33.6, 0.36]] : [[32.7, 33.6, 0.32]])
  girdle(detail ? [[15.75, 16.3, 0.18], [16.3, 16.65, 0.36], [16.65, 16.95, 0.55]] : [[15.75, 16.4, 0.25], [16.4, 16.95, 0.5]])

  const wf = new Face([W, 0], [-1, 0]) // t = -y
  const cols = [13.15, 8.5, 3.8, -0.85, -5.65].map(y => -y)
  { // Haywood Street
    wf.panel(stain, -10.2, 2.8, 16.95, 37.8, 0.02) // the darker middle between the corner piers
    for (const t of [cols[0], cols[4]]) wf.panel(stain, t - 0.85, t + 0.85, 16.95, 36.42, 0.02)
    lattice(wf, -N, -10.2, 4); lattice(wf, 2.8, -S, 4)
    cols.forEach((t, i) => {
      column(wf, t, WW, 0, 5, i > 0 && i < 4)
      // the tall frames under the belt: two windows and a brick panel between
      wf.box(trim, t - 0.72, t + 0.72, 9.75, 15.75, 0, 0.1)
      wf.panel(brick, t - 0.52, t + 0.52, LOW[1] + 0.12, LOW[0] - H - 0.1, 0.13)
      for (const z of LOW) sash(wf, t, 1.12, z - H, z, detail && z > 13 && i > 0 && i < 4, 0.09)
    })
    for (const y of [10.7, 6.15, 1.5]) wf.poly(trim, [[-y, 11.05], [-y + 0.26, 11.4], [-y, 11.75], [-y - 0.26, 11.4]], 0.05)
  }
  { // the cream shopfront, its sign, and the awning over the doors
    const o = 0.25, f = new Face([W - o, 0], [-1, 0])
    const r: XY[] = [[W - o, S - 0.05], [W + 0.1, S - 0.05], [W + 0.1, N + 0.25], [W - o, N + 0.25]]
    walls(trim, r, 0, 9.0); cap(trim, r, 9.0)
    band(trim, r, 8.75, 9.1, 0.15)
    f.box(trim, -15.7, -11.1, 9.08, 10.0, -0.1, 0.15, true)
    for (const [a, b, z0, z1] of [[-15.0, -11.3, 6.8, 8.45], [-5.05, -2.8, 6.8, 8.2], [4.0, 7.4, 6.7, 8.5]]) {
      f.panel(win, a, b, z0, z1, 0.05)
      if (detail) for (const k of [1, 2]) f.panel(dark, a + ((b - a) * k) / 3 - 0.05, a + ((b - a) * k) / 3 + 0.05, z0, z1, 0.08)
    }
    for (const [a, b] of [[-10.4, -7.4], [-0.6, 1.9]]) { // the doorways
      f.panel(dark, a, b, 5.0, 8.5, 0.05)
      const m = (a + b) / 2
      for (const s of [-1, 1]) f.panel(win, m + s * 0.6 - 0.5, m + s * 0.6 + 0.5, 5.9, 8.2, 0.08)
    }
    f.box(dark, -10.95, 6.2, 8.85, 9.7, 0, 1.5, true)
    if (detail) f.box(trim, -10.95, 6.2, 9.7, 9.8, 0, 1.55, true)
  }
  { // the wall facing the arena
    const f = new Face([0, N], [0, 1]) // t = -x
    for (const t of [22.3, 11.8]) {
      f.panel(stain, t - 1.15, t + 1.15, 16.95, 36.42, 0.02)
      column(f, t, WW, 0, 5, true)
      for (const z of LOW) sash(f, t, WW, z - H, z, true)
    }
    lattice(f, -WE, -W, 12)
    const g = new Face([0, SN], [0, 1])
    for (const x of [4.4, 14.2, 17.9, 21.5, 25]) column(g, -x, x < 5 ? 1.1 : 0.95, 0, 4)
  }
  { // the library side: ten windows to a row
    const f = new Face([0, S], [0, -1])
    for (let i = 0; i < 10; i++) {
      const t = -22.9 + i * 5.05
      column(f, t, WW, 0, 5)
      for (const z of LOW) sash(f, t, WW, z - H, z)
    }
  }

  // --- the stair tower at the back ----------------------------------------------------------
  const tw = rect(E - 0.3, -6.1, 30.3, 3.0)
  walls(brick, tw, 0, 41.2); walls(trim, tw, 41.2, 41.5)
  parapetRoof(trim, trim, tw, 41.5, 0.35, 0.6)
  {
    const f = new Face([30.3, 0], [1, 0]) // t = y
    sash(f, -1.25, 1.1, 38.3, 40.1)
    for (let k = 0; k <= 8; k++) sash(f, -1.25, 1.1, ROW(k) - H - 0.3, ROW(k) - 0.3)
    for (let k = 0; k <= 8; k++) f.panel(trim, 0.3, 0.95, ROW(k) - 0.75, ROW(k) + 0.1, 0.05)
  }

  // --- on the roof ----------------------------------------------------------------------------
  const lift = rect(-9.5, 1.7, -3.5, SN - 0.02), low = rect(-11.5, 1.7, 3.0, SN - 0.02)
  walls(brick, low, TOP - 1, 41.4); parapetRoof(trim, trim, low, 41.4, 0.25, 0.3)
  walls(brick, lift, 41, 47); parapetRoof(trim, trim, lift, 47, 0.3, 0.4)
  { // the aerial frame on the lift house
    const x0 = -9.1, x1 = -6.9, y0 = 2.2, y1 = 4.4, z0 = 46.6, z1 = 49.6, w = detail ? 0.07 : 0.12
    for (const x of [x0, x1]) for (const y of [y0, y1]) { const p = rect(x - w, y - w, x + w, y + w); walls(dark, p, z0, z1); cap(dark, p, z1) }
    for (const z of detail ? [48.0, z1 - 0.14] : [z1 - 0.2]) for (const [a, b] of [[[x0, y0], [x1, y0]], [[x0, y1], [x1, y1]], [[x0, y0], [x0, y1]], [[x1, y0], [x1, y1]]] as [XY, XY][]) {
      const p = rect(a[0] - w, a[1] - w, b[0] + w, b[1] + w)
      walls(dark, p, z, z + 2 * w); cap(dark, p, z + 2 * w); cap(dark, p, z, false)
    }
    const m = rect(-8 - w, 3.3 - w, -8 + w, 3.3 + w)
    walls(dark, m, z0, 53); cap(dark, m, 53)
  }

  // --- the low annex between the slab and the arena ---------------------------------------------
  const ax = rect(WE - 0.1, SN - 0.1, 28, 15.9)
  walls(brick, ax, 0, 15); parapetRoof(trim, trim, ax, 15, 0.35, 0.7)
  const up = rect(-6, SN - 0.1, 18, 12)
  walls(brick, up, 14, 18.3); cap(trim, up, 18.3)

  return { brick, stain, trim, win, dark }
}

if (import.meta.main) {
  for (const detail of [false, true]) {
    const k = build(detail)
    const parts = [
      { part: k.brick, material: finish('avl-va-red-brick', 0xb8705d) },
      { part: k.stain, material: finish('avl-va-stained-brick', 0xa65e50) },
      { part: k.trim, material: PALETTE.trim },
      { part: k.win, material: PALETTE.window },
      { part: k.dark, material: finish('avl-va-charcoal', 0x5a5c5e) },
    ]
    settle(parts, SETTLE)
    await save('avl-vanderbilt-apartments', 'Vanderbilt Apartments', [35.596959, -82.555192], -26.86, parts, detail)
  }
}
