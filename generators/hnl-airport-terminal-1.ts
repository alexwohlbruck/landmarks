/**
 * Daniel K. Inouye International Airport (HNL), Honolulu: Terminal 1, the
 * former Interisland Terminal (1993), with the Mauka Concourse (2021) —
 * procedural, CC0-1.0.
 *
 *   bun generators/hnl-airport-terminal-1.ts
 *
 * One of three HNL models (with `hnl-airport-terminal-2`, which holds the
 * shared kit, frame and gate list, and `hnl-airport-concourses`). Site
 * frame: x along bearing 99.1°, y towards 9.1°, z up, metres, placed at
 * bearing 9.1; the origin is the centre of these outlines' bounding box.
 *
 * Here: the terminal (way/799508179) as its building:parts — the gate pier
 * along the airfield (1434507599), the lobby block (1013400621) whose roof
 * is parking (Glenn Cando, "HNL Interisland Terminal DSC00913.jpg", 2007,
 * shows cars on the decks over the terminal), its two stair towers
 * (1434507616/617) and corner blocks (1434507600/601), the Mauka
 * Concourse (838410346; ground broken 2018, opened 2021, gates A1–A12),
 * and the south hold rooms (1009137331, 1009137332). The C. B. Lansing
 * Garden (leisure=garden way/1434786806, 1995) lies beside it: its trees
 * are drawn, as OSM maps none there. Not here: the T1 parking garage
 * (way/146167070 and part 1434507612 over the roadway) and its parts
 * 1434507613..615.
 *
 * Sources. Outlines: OSM (© OpenStreetMap contributors, ODbL), fetched
 * 2026-12, unchanged. Heights: NOAA lidar (HI_NOAAMauiOahu_2_B20, 2020,
 * 1 m DSM, minus the apron at 5.0 m):
 * - gate pier 12.0 m, with a 17.7 m block over x -171..-145, y 8..60 and
 *   12.8 m at its two ends (y < -62, y > 136).
 * - lobby block: parking roof 32.2 m; the terminal storeys below it are
 *   taken as 13 m (estimate: two terminal levels at 6.5 m), five parking
 *   decks over them (deck spacing estimated from the photo); stair towers
 *   35.2 m; corner blocks 16.9 m.
 * - Mauka Concourse 14.5 m; hold rooms 11.1 m and 10.3 m.
 * - Lansing Garden trees: lidar crown tops (11–20 m), crown radii
 *   estimated from the lidar spread.
 * - jet bridges: from OSM aeroway=parking_position, as in the T2 kit.
 * Colours as the T2 kit: pale concrete walls and roofs, dark bronze glazing,
 * a charcoal band under the airside eaves and in the parking decks' gaps,
 * steel-grey jet bridges.
 */
import { Part } from './mesh'
import { block, cap, clean, clip as clipR, inset, panels, rect, walls, type XY } from './clt-terminal'
import { GATES, HNL, jetBridgesFor, ring, save, shadeTree, stripe } from './hnl-airport-terminal-2'

// ---------------------------------------------------------------------------
// Outlines (OSM ways, site frame, metres)

/** way/799508179 {"aeroway":"terminal","air_conditioning":"yes","building":"yes","building:levels":"8","old_name":"Interisland Concourse","operator":"Hawaiʻi Department of Transportation","ref":"1","smoking":"no"} */
const W799508179: XY[] = [[-106.1, 136.5], [-106.1, 150.6], [-106.1, 180.6], [-112.3, 180.6], [-131.6, 180.6], [-131.6, 300.3], [-140.2, 300.3], [-145.1, 300.3], [-225.0, 300.1], [-230.3, 300.1], [-275.9, 300.0], [-281.2, 300.0], [-289.8, 300.0], [-289.8, 274.3], [-289.8, 270.1], [-289.8, 243.9], [-281.6, 243.9], [-277.3, 243.9], [-231.4, 244.0], [-225.3, 244.0], [-170.8, 244.1], [-170.9, 169.5], [-174.0, 169.4], [-174.0, 165.1], [-174.0, 132.6], [-174.0, 91.6], [-173.9, 56.2], [-173.9, 23.2], [-173.9, -20.6], [-173.9, -53.5], [-173.8, -94.2], [-173.8, -109.7], [-162.6, -109.7], [-162.7, -114.0], [-173.4, -114.0], [-173.6, -138.4], [-163.5, -138.4], [-163.2, -142.5], [-172.9, -153.9], [-186.2, -143.2], [-201.6, -162.4], [-218.0, -182.7], [-204.0, -194.0], [-195.0, -201.3], [-179.6, -182.5], [-174.9, -176.6], [-167.1, -176.6], [-153.0, -176.6], [-152.9, -172.4], [-150.6, -172.4], [-150.5, -163.1], [-150.4, -157.1], [-150.4, -156.6], [-150.4, -152.2], [-149.6, -152.2], [-149.6, -148.5], [-149.7, -142.7], [-149.7, -137.2], [-151.4, -137.2], [-151.3, -109.7], [-150.5, -109.6], [-150.7, -76.8], [-142.8, -76.7], [-138.7, -74.4], [-137.9, -74.0], [-133.7, -71.6], [-133.9, -65.7], [-92.2, -65.7], [-92.3, -55.2], [-92.3, -54.1], [-92.4, -39.4], [-99.4, -39.4], [-99.4, -33.0], [-95.7, -33.0], [-95.7, -27.5], [-99.4, -27.5], [-99.4, -14.5], [-99.4, -13.9], [-99.4, -0.2], [-95.9, -0.2], [-95.8, 5.3], [-99.4, 5.2], [-99.4, 18.8], [-99.4, 22.4], [-92.7, 22.4], [-92.8, 37.7], [-92.8, 48.5], [-99.4, 48.5], [-99.4, 53.0], [-99.4, 65.6], [-96.0, 65.6], [-96.0, 71.0], [-99.4, 71.0], [-99.4, 77.9], [-99.4, 80.2], [-99.4, 83.7], [-99.4, 84.6], [-99.4, 98.5], [-95.9, 98.5], [-95.9, 104.1], [-99.4, 104.1], [-99.4, 110.2], [-92.5, 110.2], [-92.5, 119.8], [-92.5, 125.1], [-92.5, 126.0], [-92.6, 136.6], [-106.1, 136.5]]
/** way/838410346 {"building:levels":"2","building:part":"yes","description":"Provides access to gates A1-A12.","name":"Mauka Concourse"} */
const W838410346: XY[] = [[-131.6, 180.6], [-131.6, 300.3], [-140.2, 300.3], [-145.1, 300.3], [-225.0, 300.1], [-230.3, 300.1], [-275.9, 300.0], [-281.2, 300.0], [-289.8, 300.0], [-289.8, 274.3], [-289.8, 270.1], [-289.8, 243.9], [-281.6, 243.9], [-277.3, 243.9], [-231.4, 244.0], [-225.3, 244.0], [-170.8, 244.1], [-170.9, 169.5], [-170.9, 167.4], [-152.8, 167.4], [-152.8, 136.5], [-135.3, 136.5], [-106.1, 136.5], [-106.1, 150.6], [-106.1, 180.6], [-112.3, 180.6], [-131.6, 180.6]]
/** way/1434507599 {"building:levels":"2","building:part":"yes"} */
const W1434507599: XY[] = [[-173.8, -109.7], [-162.6, -109.7], [-151.3, -109.7], [-150.5, -109.6], [-150.7, -76.8], [-142.8, -76.7], [-138.7, -74.4], [-137.9, -74.0], [-133.7, -71.6], [-133.9, -65.7], [-92.2, -65.7], [-92.3, -55.2], [-92.3, -54.1], [-96.2, -54.1], [-96.2, -57.7], [-109.4, -57.7], [-109.4, -54.1], [-140.4, -54.0], [-139.7, 124.8], [-135.1, 124.8], [-135.1, 135.2], [-125.9, 135.2], [-125.9, 124.8], [-120.8, 124.8], [-120.7, 131.4], [-108.6, 131.4], [-108.6, 128.5], [-95.9, 128.4], [-95.9, 125.1], [-92.5, 125.1], [-92.5, 126.0], [-92.6, 136.6], [-106.1, 136.5], [-135.3, 136.5], [-152.8, 136.5], [-152.8, 167.4], [-170.9, 167.4], [-170.9, 169.5], [-174.0, 169.4], [-174.0, 165.1], [-174.0, 132.6], [-174.0, 91.6], [-173.9, 56.2], [-173.9, 23.2], [-173.9, -20.6], [-173.9, -53.5], [-173.8, -94.2], [-173.8, -109.7]]
/** way/1013400621 {"building:levels":"7","building:part":"yes"} */
const W1013400621: XY[] = [[-140.4, -54.0], [-139.7, 124.8], [-135.1, 124.8], [-125.9, 124.8], [-120.8, 124.8], [-109.5, 124.8], [-109.5, 128.5], [-108.6, 128.5], [-95.9, 128.4], [-95.9, 125.1], [-92.5, 125.1], [-92.5, 119.8], [-92.5, 110.2], [-99.4, 110.2], [-99.4, 104.1], [-95.9, 104.1], [-95.9, 98.5], [-99.4, 98.5], [-99.4, 84.6], [-99.4, 80.2], [-99.4, 77.9], [-99.4, 71.0], [-96.0, 71.0], [-96.0, 65.6], [-99.4, 65.6], [-99.4, 53.0], [-99.4, 48.5], [-92.8, 48.5], [-92.8, 37.7], [-92.7, 22.4], [-99.4, 22.4], [-99.4, 18.8], [-99.4, 5.2], [-95.8, 5.3], [-95.9, -0.2], [-99.4, -0.2], [-99.4, -13.9], [-99.4, -14.5], [-99.4, -27.5], [-95.7, -27.5], [-95.7, -33.0], [-99.4, -33.0], [-99.4, -39.4], [-92.4, -39.4], [-92.3, -54.1], [-96.2, -54.1], [-96.2, -57.7], [-109.4, -57.7], [-109.4, -54.1], [-140.4, -54.0]]
/** way/1434507600 {"building:levels":"3","building:part":"yes"} */
const W1434507600: XY[] = [[-120.8, 124.8], [-109.5, 124.8], [-109.5, 128.5], [-108.6, 128.5], [-108.6, 131.4], [-120.7, 131.4], [-120.8, 124.8]]
/** way/1434507601 {"building:levels":"3","building:part":"yes"} */
const W1434507601: XY[] = [[-135.1, 124.8], [-125.9, 124.8], [-125.9, 135.2], [-135.1, 135.2], [-135.1, 124.8]]
/** way/1434507616 {"building:levels":"8","building:part":"yes"} */
const W1434507616: XY[] = [[-109.4, -54.1], [-109.4, -57.7], [-96.2, -57.7], [-96.2, -54.1], [-96.2, -51.9], [-98.4, -51.9], [-98.4, -49.5], [-107.9, -49.5], [-107.9, -51.9], [-109.4, -51.9], [-109.4, -54.1]]
/** way/1434507617 {"building:levels":"8","building:part":"yes"} */
const W1434507617: XY[] = [[-109.5, 124.8], [-109.5, 128.5], [-108.6, 128.5], [-95.9, 128.4], [-95.9, 125.1], [-95.9, 122.7], [-98.5, 122.7], [-98.5, 120.2], [-107.8, 120.1], [-107.8, 122.7], [-109.5, 122.7], [-109.5, 124.8]]
/** way/1009137331 {"building:levels":"2","building:part":"yes"} */
const W1009137331: XY[] = [[-162.6, -109.7], [-151.3, -109.7], [-151.4, -137.2], [-163.5, -137.4], [-163.5, -138.4], [-173.6, -138.4], [-173.4, -114.0], [-162.7, -114.0], [-162.6, -109.7]]
/** way/1009137332 {"building:levels":"2","building:part":"yes"} */
const W1009137332: XY[] = [[-163.5, -137.4], [-163.5, -138.4], [-163.2, -142.5], [-172.9, -153.9], [-186.2, -143.2], [-201.6, -162.4], [-218.0, -182.7], [-204.0, -194.0], [-195.0, -201.3], [-179.6, -182.5], [-174.9, -176.6], [-167.1, -176.6], [-153.0, -176.6], [-152.9, -172.4], [-150.6, -172.4], [-150.5, -163.1], [-150.4, -157.1], [-150.4, -156.6], [-150.4, -152.2], [-149.6, -152.2], [-149.6, -148.5], [-149.7, -142.7], [-149.7, -137.2], [-151.4, -137.2], [-163.5, -137.4]]

// ---------------------------------------------------------------------------
// Terminal 1

const ANCHOR = { lng: -157.9242441, lat: 21.3342108, x: -191, y: 49 }

/** C. B. Lansing Garden trees, lidar crown tops: [x, y, height, crown radius]. */
const LANSING: [number, number, number, number][] = [
  [-149, -151, 15.7, 7], [-149, -124, 18.2, 7], [-145, -95, 18.4, 6], [-142, -149, 18.8, 5], [-135, -98, 18.2, 5],
  [-129, -128, 18.6, 7], [-127, -142, 14.9, 6], [-120, -129, 16.6, 5], [-147, -117, 17.8, 4],
]

/** The part of a ring with x, y inside a box (clip of a clip). */
const within = (r: XY[], x0: number, y0: number, x1: number, y1: number): XY[] => {
  const c = (q: XY[], a: number, b: number, v: number) => (q.length ? clipR(q, a, b, v) : q)
  let q = c(r, 1, 0, x1); q = c(q, -1, 0, -x0); q = c(q, 0, 1, y1); q = c(q, 0, -1, -y0)
  return q.length >= 3 ? clean(q, 0.2) : []
}

export function buildT1(detail: boolean) {
  // `stone` walls and roofs, `win` glazing, `shadow` the parking decks' gaps and the band under the eaves, `steel` jet bridges and cars
  const stone = new Part(), win = new Part(), shadow = new Part(), green = new Part(), steel = new Part()
  const roof = stone, trim = steel
  const R = (r: XY[]) => ring(r, detail)
  const winBand = (r: XY[], z0: number, z1: number, bay?: number) =>
    panels(win, r, z0, z1, { bay: bay ?? (detail ? 7 : 24), gap: detail ? 1.4 : 2.5, end: 1.5, minLen: detail ? 6 : 14, out: 0.05 })
  const mass = (r: XY[], z0: number, h: number, wins: [number, number][] = [], eave = false) => {
    if (r.length < 3) return r
    const rr = block(stone, roof, r, z0, h, detail ? 0.4 : 0)
    if (eave) stripe(shadow, rr, h - 3.0, h - 0.6)
    for (const [a, b] of wins) winBand(rr, a, b)
    return rr
  }

  // --- gate pier: 12 m, a 17.7 m block at its middle, 12.8 m ends
  const pier = mass(R(W1434507599), 0, 12.0, [[3.6, 8.6]], true)
  mass(within(pier, -172, 8, -145, 60), 12, 17.7, [[13, 16.8]])
  mass(within(pier, -180, -120, -90, -62), 12, 12.8)
  mass(within(pier, -180, 136, -90, 180), 12, 12.8)

  // --- lobby block with five parking decks on its roof
  {
    const r = R(W1013400621)
    block(stone, roof, r, 0, 13, 0)
    winBand(r, 2, 5.5); winBand(r, 7.5, 12)
    const decks = 5, dz = (32.2 - 13) / decks
    for (let k = 0; k < decks; k++) {
      const z0 = 13 + k * dz
      walls(shadow, inset(r, 0.6), z0, z0 + dz - 1.2)
      walls(stone, r, z0 + dz - 1.2, z0 + dz)
      if (detail) walls(stone, inset(r, 0.6).slice().reverse(), z0 + dz - 1.2, z0 + dz)
      if (detail || k === decks - 1) cap(k === decks - 1 ? roof : stone, r, z0 + dz)
    }
    // parked cars on the top deck
    if (detail) {
      const xs = r.map((p) => p[0]), ys = r.map((p) => p[1])
      let i = 0
      for (let y = Math.min(...ys) + 6; y < Math.max(...ys) - 6; y += 2.6) for (const x of [Math.min(...xs) + 4, Math.min(...xs) + 9.5, (Math.min(...xs) + Math.max(...xs)) / 2 - 2.5, Math.max(...xs) - 9.5]) {
        if (((i++ * 7919) % 10) < 4) continue
        block(trim, trim, rect(x - 2.2, y - 0.9, x + 2.2, y + 0.9), 32.2, 33.6, 0.2)
      }
    }
  }
  for (const w of [W1434507616, W1434507617]) { const r = R(w); block(stone, roof, r, 0, 35.2, detail ? 0.3 : 0); winBand(r, 33, 34.6, 4) }
  for (const w of [W1434507600, W1434507601]) mass(R(w), 0, 16.9)

  // --- Mauka Concourse (2021): a glazed gate concourse
  const mauka = mass(R(W838410346), 0, 14.5, [[4.2, 11.2]], true)
  if (detail) { const r = R(W838410346); walls(stone, r, 4.0, 4.4); walls(stone, r.map(([x, y]) => [x, y] as XY), 13.4, 13.6) }

  // --- south hold rooms
  const h1 = mass(R(W1009137331), 0, 11.1, [[3.6, 7.8]], true)
  const h2 = mass(R(W1009137332), 0, 10.3, [[3.6, 7.0]], true)

  // --- jet bridges
  jetBridgesFor(trim, roof, GATES.filter(([r]) => /^[AB]/.test(r)), [pier, mauka, h1, h2], detail)

  // --- C. B. Lansing Garden trees
  for (const [x, y, h, r] of LANSING) shadeTree(stone, green, x, y, h, r, detail)

  return [
    { part: stone, material: HNL.stone },
    { part: win, material: HNL.window },
    { part: shadow, material: HNL.shadow },
    { part: steel, material: HNL.steel },
    { part: green, material: HNL.foliage },
  ]
}

if (import.meta.main) {
  for (const detail of [false, true]) {
    await save(`hnl-airport-terminal-1${detail ? '.detail' : ''}.glb`, 'Daniel K. Inouye International Airport Terminal 1', buildT1(detail),
      { cx: ANCHOR.x, cy: ANCHOR.y, height: 35.2, detail })
  }
}
