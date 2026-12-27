/**
 * Dimensional Place (Dimensional Fund Advisors' Charlotte office),
 * 1515 S. Tryon St, South End, Charlotte — procedural, CC0-1.0.
 * bun generators/clt-dfa-building.ts writes the low model and .detail.glb.
 *
 * A nine-storey office tower over a three-storey parking podium filling the
 * block between S. Tryon St, Camden Rd and W. Park Ave. What identifies it:
 *  - the tower's long, curved plan along Tryon, closing to a sharp prow at
 *    the Tryon / Camden / Summit corner;
 *  - dense bronze vertical fins over blue-grey glass on every face;
 *  - the main entrance under the prow: three round concrete columns before a
 *    recessed glass lobby, under a dark canopy two storeys up that curves round
 *    from Camden and runs on along Tryon;
 *  - the podium of rose-brown terracotta panels with tall brown louvred bays (orange-brown slats on
 *    Tryon and Camden, duller on Park Ave; one bronze here),
 *    a copper-orange block on Camden, and a landscaped green roof.
 *
 * Evidence:
 *  - OSM: way/544817787 (outline, "Dimensional Place", 8 levels) and its
 *    building:parts way/1205358620 (tower, glass, 43 m, 9 levels),
 *    way/1205358621 (roof structure, concrete, 43–49 m), way/1205358622
 *    (glass pavilion on the podium, 18–23 m), way/1205358623 (podium,
 *    "#ca9a93", 18 m, 3 levels), way/1205358624 (curved block, 18.5 m),
 *    way/1205358625 and way/1205358626 (canopies at 6 m), way/1205358627
 *    (canopy at 10 m).
 *  - USGS NAIP (public domain): the plan, the tower's pale roof and
 *    mechanical enclosure, the green podium roof and its paths.
 *  - Lidar, USGS 3DEP NC Phase 4 Mecklenburg 2016 (1 m): before the building,
 *    so ground only. The ground rises ~3.5 m from the Park Ave / Tryon
 *    corner (y = 0) to Camden Rd.
 *  - Photos (Wikimedia Commons, City Dweller 2, CC BY-SA 4.0, May–June 2024):
 *    https://commons.wikimedia.org/wiki/File:Dimensional_Fund_Advisors_Building_on_South_Tryon_St_Mid-May_2024.jpg (tower from Tryon: fins, prow)
 *    https://commons.wikimedia.org/wiki/File:Dimensional_Fund_Advisors_Building_along_South_Tryon_St_Mid-May_2024.jpg (the prow from the Camden / Summit corner)
 *    https://commons.wikimedia.org/wiki/File:Dimensional_Fund_Advisors_Building_along_Camden_St_Mid-May_2024.jpg (podium from Park Ave / Camden)
 *    https://commons.wikimedia.org/wiki/File:Dimensional_Fund_Advisors_Building_main_entrance_on_South_Tryon_St_Mid-May_2024.jpg (colonnade and canopy)
 *    https://commons.wikimedia.org/wiki/File:June_5,_2024,_Scooters_along_Camden_Rd_along_Dimensional_Fund_Advisors_Building.jpg (Camden shopfronts)
 *
 * SIGN (December 2026 rework; lettered as the exception STYLE.md allows for
 * famous signs, at the owner's request). The building carries no name on its
 * walls. Its one sign is the name wall in the planting before the prow, facing
 * the Summit Ave corner: a dark steel board between two posts with the
 * three-bar triangle and "Dimensional" over "1515 SOUTH TRYON STREET" in white.
 * Traced from
 *    https://commons.wikimedia.org/wiki/File:Dimensional_Fund_Advisors_Building_main_entrance_on_South_Tryon_St_Mid-May_2024.jpg
 * and, close up and rectified on the board,
 *    https://commons.wikimedia.org/wiki/File:Dimensional_Fund_Advisors_Building_sign_Mid-May_2024.jpg
 * (both City Dweller 2, CC BY-SA 4.0). At 4.2 x 1.6 m
 * it cannot be read from afar, so only the detail model has it. No night photo
 * was found: it is left unlit.
 *
 * The prow, re-measured on the entrance photo from the ground plane (eye height
 * 1.6 m, the horizon from the people in it, scaled to OSM's 10 m canopy; about
 * +- 1 m): the canopy's straight side along Tryon, 29 m (OSM has only the
 * Camden side, and the first model had none here), the lobby's recessed glass
 * corner, the three columns (they stood outside the canopy's Camden edge),
 * and the sign. The canopy's corner bulges about 3 m past OSM's outline there.
 * Beyond the canopy the tower stands on a terracotta storey with
 * a dark ledge at 6 m, as the photo along Tryon shows.
 *
 * Heights: all OSM, above each part's own ground (tower 43, roof structure
 * 49, podium 18, pavilion 18–23, canopies 6 and 10). Estimated from photos:
 * fin pitch (2.6 m) and depth (0.7 m), louvre bay widths, the copper colour of the
 * curved Camden block.
 *
 * Doubts: no photo of the podium's Tryon side behind the tower or the
 * pavilion on the roof; both are drawn plainly. Colours of the bronze fins
 * vary with light in the photos.
 *
 * Model frame: bearing 30 (model +y runs north-north-east, along Camden Rd;
 * the podium's Park Ave face runs along x); metres above the base.
 */
import { Part } from './mesh'
import { finish, windowVariant } from './palette'
import { type Built, type XY, cap, clean, inside } from './clt-highland-park-mill-3'
import { at, column, facesOf, ledge, panel, parapet, walls, writeLevels, type Face } from './clt-vantage-south-end'
import { extrudeRings } from './clt-duke-energy-plaza'
import { strokes, type Pt } from './lettering'

const GLASS = windowVariant(2, 0x8ea5bb)
const BRONZE = finish('dfa-bronze', 0xb07850)
const TERRA = finish('dfa-terracotta', 0xab7468)
const DARK = finish('dfa-dark-metal', 0x626870)
const GARDEN = finish('dfa-garden', 0x9cad86)
const ROOF = finish('dfa-roof', 0xdde0e1)

/** Ground above base (lidar): rises east (+x) and a little north. */
const ground = (p: XY) => Math.max(0, Math.min(3.6, 0.024 * (p[0] + 60) + 0.0147 * (p[1] + 45)))

const TOWER: XY[] = [[27.3, 76.4], [13.4, 63.9], [1.2, 51.0], [-7.7, 40.1], [-15.5, 29.0], [-21.9, 18.3], [-25.5, 10.4], [-17.4, 4.6], [-23.5, -3.9], [-19.5, -5.2], [-4.4, -10.3], [8.0, 3.1], [14.5, 11.1], [16.5, 13.7], [23.7, 22.9], [31.7, 35.8], [34.2, 40.3], [38.6, 49.9], [30.9, 57.8], [32.3, 60.2], [31.0, 65.1], [29.5, 69.9], [27.3, 73.9]]
const ROOFTOP: XY[] = [[-11.5, 13.7], [-4.6, 8.7], [3.8, 19.3], [20.0, 42.5], [26.5, 52.2], [19.6, 57.0], [9.1, 43.1], [-4.0, 25.0]]
const PAVILION: XY[] = [[-19.5, -5.2], [-18.9, -27.0], [14.2, -27.2], [18.3, 8.2], [14.5, 11.1], [8.0, 3.1], [-4.4, -10.3]]
const PODIUM: XY[] = [[-21.9, 18.3], [-24.3, 18.5], [-55.1, -23.6], [-54.9, -45.6], [24.7, -44.6], [30.6, -44.5], [31.7, -31.9], [27.0, -35.4], [25.6, -31.0], [25.0, -27.3], [25.1, -23.1], [26.0, -19.4], [27.0, -17.0], [27.7, -16.8], [28.5, -9.6], [34.5, -8.0], [37.0, 14.0], [25.5, 21.6], [23.7, 22.9], [16.5, 13.7], [14.5, 11.1], [8.0, 3.1], [-4.4, -10.3], [-19.5, -5.2], [-23.5, -3.9], [-17.4, 4.6], [-25.5, 10.4]]
const CURVED: XY[] = [[27.0, -35.4], [25.6, -31.0], [25.0, -27.3], [25.1, -23.1], [26.0, -19.4], [27.0, -17.0], [27.7, -16.8], [27.6, -17.9], [33.4, -21.1], [33.3, -22.7], [33.0, -28.3], [32.8, -31.1], [31.7, -31.9]]
const CANOPY_E: XY[] = [[33.3, -22.7], [35.0, -23.0], [39.6, 15.3], [27.3, 24.1], [25.5, 21.6], [37.0, 14.0], [34.5, -8.0], [28.5, -9.6], [27.7, -16.8], [27.6, -17.9], [33.4, -21.1]]
const CANOPY_S: XY[] = [[24.9, -46.4], [24.7, -44.6], [30.6, -44.5], [31.7, -31.9], [32.8, -31.1], [33.0, -28.3], [34.6, -28.6], [32.4, -46.4]]

/** The lobby and the storeys under the canopy: the tower's plan with the prow cut back to the glass. */
const LOWER: XY[] = [[21.5, 68.0], [15.1, 62.0], [9.4, 55.9], [7.5, 57.7], [1.2, 51.0], ...TOWER.slice(3, 20)]
/** The canopy round the prow: OSM way/1205358627 on Camden, the photo's rounder corner and straight run on Tryon. */
const PROW: XY[] = [[25.5, 21.6], [27.3, 24.1], [33.2, 35.1], [35.5, 39.6], [40.3, 50.0], [40.0, 56.0], [38.9, 62.0], [36.9, 68.0], [33.6, 73.5], [28.9, 78.2], [12.6, 64.9], [6.2, 58.3], [8.5, 55.5], [23.7, 22.9]]

/** An open path of the sign's strokes, on part of an ellipse. */
const bow = (x: number, y: number, rx: number, ry: number, a0: number, sweep: number, n = 6): Pt[] =>
  Array.from({ length: n + 1 }, (_, i) => { const a = ((a0 + (sweep * i) / n) * Math.PI) / 180; return [x + rx * Math.cos(a), y + ry * Math.sin(a)] as Pt })
/** The logo's three bent bars, metres on the board (4.2 x 1.6), traced from the photo. */
const LOGO: XY[][] = [
  [[0.53, 1.24], [0.59, 1.3], [0.56, 0.76], [0.87, 0.93], [0.92, 0.89], [0.53, 0.65], [0.47, 0.66]],
  [[0.6, 0.83], [0.655, 0.86], [0.69, 1.2], [1.11, 0.96], [1.11, 1.02], [0.66, 1.31], [0.62, 1.3]],
  [[0.71, 1.135], [1.1, 0.93], [1.115, 0.89], [0.59, 0.585], [0.51, 0.615], [0.96, 0.875], [0.71, 1.06]],
]
/** "Dimensional": condensed sans, capitals 0.41 m, baseline 0.755. */
function nameStrokes(): Pt[][] {
  const B = 0.755, X = 1.03, lo = B + 0.032
  const n = (x: number, w: number): Pt[][] => [[[x, B], [x, X + 0.03]], [[x, 0.95], ...bow(x + w / 2, 0.95, w / 2, X - 0.95, 160, -160, 5), [x + w, B]]]
  const i = (x: number): Pt[][] => [[[x, B], [x, X + 0.03]], [[x, 1.112], [x, 1.17]]]
  return [
    [[1.335, lo], [1.335, 1.138], [1.41, 1.138], ...bow(1.41, 1.05, 0.09, 0.088, 80, -80, 3), ...bow(1.41, 0.875, 0.09, 0.088, 0, -90, 3), [1.335, lo]],
    ...i(1.612), ...n(1.722, 0.124), ...n(1.846, 0.126),
    [[2.09, 0.9], [2.225, 0.9], ...bow(2.156, 0.91, 0.069, 0.123, 8, 292, 9)],
    ...n(2.335, 0.13),
    [...bow(2.636, 0.97, 0.062, 0.062, 5, 205, 6), ...bow(2.636, 0.848, 0.066, 0.062, 40, -215, 6)],
    ...i(2.8), bow(2.977, 0.91, 0.069, 0.123, 90, 360, 12), ...n(3.155, 0.126),
    [...bow(3.455, 0.96, 0.062, 0.073, 165, -165, 5), [3.517, 0.8], [3.54, B]],
    [[3.517, 0.925], [3.45, 0.91], ...bow(3.45, 0.85, 0.064, 0.063, 100, 180, 5), [3.517, 0.83]],
    [[3.64, B], [3.64, 1.17]],
  ]
}
/** "1515 SOUTH TRYON STREET": a light sans, capitals 0.14 m. */
function addressStrokes(): Pt[][] {
  const h = 0.14, y = 0.255, out: Pt[][] = []
  const G: Record<string, (w: number) => Pt[][]> = {
    1: () => [[[0, 0.11], [0.035, h], [0.035, 0]]],
    5: (w) => [[[w, h], [0.01, h], [0.005, 0.08], ...bow(w * 0.45, 0.045, w * 0.5, 0.045, 80, -220, 5)]],
    S: (w) => [[...bow(w / 2, 0.103, w * 0.45, 0.037, 30, 230, 5), ...bow(w / 2, 0.037, w * 0.5, 0.037, 70, -230, 5)]],
    O: (w) => [bow(w / 2, h / 2, w / 2, h / 2, 90, 360, 10)],
    U: (w) => [[[0, h], [0, 0.045], ...bow(w / 2, 0.045, w / 2, 0.045, 180, 180, 5), [w, h]]],
    T: (w) => [[[0, h], [w, h]], [[w / 2, h], [w / 2, 0]]],
    H: (w) => [[[0, 0], [0, h]], [[w, 0], [w, h]], [[0, h / 2], [w, h / 2]]],
    R: (w) => [[[0, 0], [0, h], [w * 0.5, h], ...bow(w * 0.5, 0.103, w * 0.4, 0.037, 60, -150, 3), [0, 0.066]], [[w * 0.45, 0.066], [w, 0]]],
    Y: (w) => [[[0, h], [w / 2, 0.06], [w, h]], [[w / 2, 0.06], [w / 2, 0]]],
    N: (w) => [[[0, 0], [0, h], [w, 0], [w, h]]],
    E: (w) => [[[w, 0], [0, 0], [0, h], [w, h]], [[0, h / 2], [w * 0.9, h / 2]]],
  }
  for (const [c, x, w] of [['1', 0.84, 0], ['5', 0.945, 0.07], ['1', 1.045, 0], ['5', 1.15, 0.07], ['S', 1.29, 0.075], ['O', 1.4, 0.125], ['U', 1.57, 0.095], ['T', 1.695, 0.095], ['H', 1.81, 0.09],
    ['T', 1.975, 0.09], ['R', 2.1, 0.075], ['Y', 2.19, 0.1], ['O', 2.31, 0.125], ['N', 2.48, 0.1], ['S', 2.67, 0.07], ['T', 2.765, 0.09], ['R', 2.905, 0.075], ['E', 3.015, 0.065], ['E', 3.115, 0.065], ['T', 3.21, 0.09]] as [string, number, number][])
    for (const p of G[c](w)) out.push(p.map(([u, v]) => [x + u, y + v] as Pt))
  return out
}

/** A thin flat slab over a ring (canopies), bottom face included. */
function slab(top: Part, side: Part, P: XY[], z0: number, z1: number) {
  walls(side, P, z0, z1)
  cap(top, P, z1)
  cap(side, P, z0, false)
}

function buildDfa(detail: boolean): Built {
  const glass = new Part(), bronze = new Part(), terra = new Part(), dark = new Part(), garden = new Part(), roof = new Part()
  const T = facesOf(TOWER)
  const g0 = ground([-20, -5]), tipG = ground([28, 75])
  const TOP = g0 + 43

  // --- Podium: terracotta, louvred bays, shopfronts, green roof.
  {
    const P = clean(PODIUM), H = ground([-55, -45]) + 18
    walls(terra, P, -0.6, H)
    cap(garden, P, H - 0.4)
    for (const f of facesOf(P)) {
      if (f.L < 9) continue
      // Faces under the tower (shared walls) stay plain.
      const mid: XY = [f.A[0] + f.u[0] * f.L / 2 + f.o[0] * 1.5, f.A[1] + f.u[1] * f.L / 2 + f.o[1] * 1.5]
      if (inside(TOWER, mid) || inside(PAVILION, mid)) continue
      const pitch = 8.2, n = Math.floor(f.L / pitch), s0 = (f.L - n * pitch) / 2
      for (let k = 0; k < n; k++) {
        const s = s0 + pitch * (k + 0.5), c: XY = [f.A[0] + f.u[0] * s, f.A[1] + f.u[1] * s]
        const gz = ground(c)
        panel(glass, f, s - 3.0, s + 3.0, gz + 0.3, gz + 4.6)
        panel(bronze, f, s - 2.6, s + 2.6, gz + 6.4, H - 1.6)
      }
    }
    // The copper-orange curved block on Camden.
    walls(bronze, CURVED, -0.6, ground([30, -25]) + 18.5)
    cap(roof, CURVED, ground([30, -25]) + 18.5)
    // Canopies over the Camden shopfronts.
    slab(dark, dark, CANOPY_E, ground([35, 0]) + 5.6, ground([35, 0]) + 6.2)
    slab(dark, dark, CANOPY_S, ground([30, -40]) + 5.6, ground([30, -40]) + 6.2)
    // The glass pavilion on the podium roof.
    walls(glass, PAVILION, H - 0.4, H + 5)
    parapet(roof, roof, roof, PAVILION, H + 5, 0.5, 0.35)
  }

  // --- Tower: glass with bronze fins, over the lobby and the canopy at the prow.
  {
    const COL = tipG + 10
    walls(glass, LOWER, -0.6, COL - 0.6)
    walls(glass, TOWER, COL - 0.6, TOP - 0.5)
    parapet(roof, roof, roof, TOWER, TOP, 1.2, 0.4)
    /** Where a tower face meets the ground storey: over the canopy, the podium or the ledge on Tryon. */
    const foot = (c: XY, o: XY) => {
      if (inside(PODIUM, [c[0] + o[0] * 1.5, c[1] + o[1] * 1.5])) return ground([-55, -45]) + 18.2
      return o[0] > 0.2 || c[1] > 57.7 ? COL : ground(c) + 6.2
    }
    for (const f of T) {
      const pitch = 2.6, n = Math.max(1, Math.round(f.L / pitch))
      for (let k = 0; k <= n; k++) {
        if ((k === 0 || k === n) && f.L > 3) continue
        const s = (k / n) * f.L, c: XY = [f.A[0] + f.u[0] * s, f.A[1] + f.u[1] * s]
        ledge(bronze, f, s - 0.28, s + 0.28, foot(c, f.o), TOP - 0.2, 0.7)
      }
      if (!detail) continue
      // the pale line at every floor
      const P = (s: number): XY => [f.A[0] + f.u[0] * s, f.A[1] + f.u[1] * s]
      // the face on Tryon that the canopy's end divides has two feet
      const cut = f.o[0] < 0 && f.A[1] > 57.7 && f.B[1] < 57.7 ? (57.7 - f.A[1]) / f.u[1] : f.L
      for (const [a, b] of cut < f.L ? [[0, cut], [cut, f.L]] : [[0, f.L]]) {
        const z0 = foot(P((a + b) / 2), f.o)
        for (let z = TOP - 4.1; z > z0 + 0.3; z -= 4.1) panel(roof, f, a, b, z - 0.08, z + 0.08, 0.06)
      }
    }
    // The terracotta storey on Tryon, its shopfronts and the dark ledge over it.
    for (const f of facesOf(LOWER)) {
      if (f.o[0] > -0.6 || f.A[1] > 57.8 || f.A[1] < 18.4) continue
      const gz = ground(f.A)
      panel(terra, f, 0, f.L, 0, gz + 5.7, 0.06)
      panel(glass, f, 1.2, f.L - 1.2, gz + 0.3, gz + 4.4, 0.1)
      ledge(dark, f, 0, f.L, gz + 5.6, gz + 6.2, 0.9)
    }
    // The columns at the entrance and the canopy, with its wood ceiling.
    for (const c of [[34.6, 60.2], [29.6, 64.4], [24.2, 69.2]] as XY[]) column(roof, c, 0.65, 0, COL - 0.6, detail ? 14 : 8)
    slab(dark, dark, PROW, COL - 0.6, COL)
    cap(bronze, [[27.6, 73.4], [22.4, 68.6], [32.6, 60.8], [35.4, 61.5], [34.2, 66.5], [31.2, 70.8]], COL - 0.64, false)
    if (detail) for (const f of facesOf(LOWER)) { // the lobby's glazing bars
      if (f.A[1] < 49 || f.A[0] < 8) continue
      const n = Math.round(f.L / 1.8)
      for (let k = 0; k <= n; k++) { const s = Math.max(0.06, Math.min(f.L - 0.06, (k * f.L) / n)); panel(dark, f, s - 0.06, s + 0.06, 0, COL - 0.6, 0.04) }
      panel(dark, f, 0, f.L, COL - 2.6, COL - 2.45, 0.05)
    }

    if (detail) { // the name wall
      const A: XY = [21.7, 72.0], a = Math.atan2(1.2, -4.3), u: XY = [Math.cos(a), Math.sin(a)], o: XY = [u[1], -u[0]]
      const f: Face = { A, B: [A[0] + u[0] * 4.2, A[1] + u[1] * 4.2], u, o, L: 4.2 }
      const g: Face = { A: f.B, B: A, u: [-u[0], -u[1]], o: [-o[0], -o[1]], L: 4.2 }, z = ground(A) + 0.55
      ledge(dark, f, 0, 4.2, z, z + 1.6, 0.04); ledge(dark, g, 0, 4.2, z, z + 1.6, 0.04)
      for (const s of [-0.09, 4.05]) { ledge(dark, f, s, s + 0.14, 0, z + 1.05, 0.1); ledge(dark, g, 4.06 - s, 4.2 - s, 0, z + 1.05, 0.1) }
      const place = (x: number, y: number, w: number) => at(f, x, 0.045 + w, z + y)
      extrudeRings(roof, LOGO.map((r) => r.map(([x, y]) => [x, -y] as XY)), 0.04, (x, y, w) => place(x, -y, w))
      strokes(roof, nameStrokes(), { width: 0.064, depth: 0.04, place })
      strokes(roof, addressStrokes(), { width: 0.022, depth: 0.02, place, flat: true })
    }
    // Roof structure (way/1205358621), pale concrete.
    {
      const R = clean(ROOFTOP)
      walls(roof, R, TOP - 1.2, g0 + 49)
      cap(roof, R, g0 + 49)
    }
  }

  return {
    id: 'clt-dfa-building', name: 'Dimensional Place', anchor: [0, 0] as XY, height: g0 + 49,
    parts: [
      { part: glass, material: GLASS },
      { part: bronze, material: BRONZE },
      { part: terra, material: TERRA },
      { part: dark, material: DARK },
      { part: garden, material: GARDEN },
      { part: roof, material: ROOF },
    ],
  }
}

if (import.meta.main) await writeLevels(buildDfa, [35.2153495, -80.8570754], 30)
