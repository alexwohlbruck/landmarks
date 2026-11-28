/**
 * Hotel Europe (Parr and Fee, 1908–09), 43 Powell Street at Maple Tree
 * Square, Gastown, Vancouver: procedural, CC0-1.0, no textures.
 *   bun generators/van-hotel-europe.ts
 *
 * Vancouver's flatiron: a six-storey wedge of buff brick on the sharp corner
 * of Powell and Alexander Streets, its narrow west end rounded into a nose
 * of stacked curved bay windows, the whole crowned by a deep pale-grey
 * bracketed cornice; a dark storefront storey with a projecting entablature
 * (a balcony over the nose) and a granite-columned porch at the tip.
 *
 * Frame: x east, y north, z up, metres (bearing 0). Origin at the area
 * centroid of OSM way/363651940, lng -123.1034075, lat 49.2833991.
 * Elevation 0.
 *
 * Evidence
 *  - OSM (ODbL): way/363651940 (Hotel Europe, building=hotel, 6 levels) and
 *    its parts way/363651938 (the body, 21 m), way/363651939 (the porch at
 *    the tip, 4.5 m), way/136251333 (the cornice, 21–22 m) and
 *    way/363651941 (a rooftop box, 22–25 m). The Europe Hotel Annex to the
 *    east (way/136251328 and its parts 363651942/363651943, 14–17 m) is a
 *    separate building and is left to the map.
 *  - City of Vancouver building-footprints-2009 (City 2009 lidar; Contains
 *    information licensed under the Open Government Licence – Vancouver),
 *    bldgid 147200: the main roof 21.1 m over the ground (MEASURED), the
 *    highest return 24.8 m (the rooftop box), the annex 13.3 m.
 *  - Mapterhorn terrain: the ground under the wedge varies by under 1 m;
 *    y = 0 at the lowest point.
 *  - Photos (Wikimedia Commons, EVIDENCE):
 *    - xi2: Xicotencatl, "Hotel Europe 02.jpg", CC BY-SA 3.0, from the
 *      west down the nose: the nose's five stacked bay windows, the
 *      cornice, the dark storefront and porch.
 *      https://commons.wikimedia.org/wiki/File:Hotel_Europe_02.jpg
 *    - ymb: Ymblanter, "Hotel Europe Vancouver.jpg", CC BY-SA 4.0, from the
 *      south-west: the Powell Street wall, its window rhythm, the cornice's
 *      brackets and overhang, the porch's columns, the brick colour.
 *      https://commons.wikimedia.org/wiki/File:Hotel_Europe_Vancouver.jpg
 *  No aerials (Canada) and no commercial imagery.
 *
 * Estimated, and doubts:
 *  - Storeys: a 5.0 m storefront storey and five of 3.0 m to the cornice,
 *    from ymb against the 21.1 m lidar roof. The cornice overhangs 1.2 m
 *    (ymb), from 19.4 to 21.3 m, and doesn't return over the east party
 *    wall.
 *  - Windows: on the long walls one panel per pair of real window columns
 *    (3.0 m apart, counted on ymb), grouped two, two and one storeys; the nose's
 *    curved bays one storey each, as they read (xi2, ymb), with brick
 *    bands between. The bays' little Ionic columns are left out.
 *  - The porch: four granite columns round the nose under the balcony
 *    (ymb); OSM's porch part is only 2 m wide. The rooftop box isn't seen
 *    in any photo; drawn plain from OSM and the lidar.
 *  - Night: windows glow; the door at the tip is `entrance`.
 */
import { Part, writeGlb, type MaterialSpec, type V3 } from './mesh'
import { PALETTE, finish } from './palette'
import { area, block, cap, lathe, panel, walls, type XY } from './chi-aon-center'

export const ANCHOR = { lng: -123.1034075, lat: 49.2833991 }
const ccw = (r: XY[]) => (area(r) < 0 ? [...r].reverse() : r)

// the nose: a semicircle about NC, facing west
const NC: XY = [-23.5, -2.35], NR = 2.85, NSEG = 8
const nose = (r: number, a0 = 90, a1 = 270): XY[] => Array.from({ length: NSEG + 1 }, (_, i) => {
  const t = ((a0 + ((a1 - a0) * i) / NSEG) * Math.PI) / 180
  return [NC[0] + r * Math.cos(t), NC[1] + r * Math.sin(t)] as XY
})
// OSM way/363651940 (0.1 m), the nose redrawn as a true semicircle
const SW: XY = [-23.5, -5.2], SE: XY = [18.5, -7.2], NE: XY = [19.4, 11.0], NW: XY = [-23.5, 0.5]
const RING: XY[] = ccw([SW, SE, NE, NW, ...nose(NR).slice(1, -1)])

const BASE = 5.0, ST = 3.0, CORN0 = 19.4, CORN1 = 20.1, TOP = 21.3, OVER = 1.2

/** Where the lines p+t·u and q+s·v cross. */
function cross(p: XY, u: XY, q: XY, v: XY): XY {
  const d = u[0] * v[1] - u[1] * v[0], t = ((q[0] - p[0]) * v[1] - (q[1] - p[1]) * v[0]) / d
  return [p[0] + u[0] * t, p[1] + u[1] * t]
}
/** A wall line a→b moved outwards (to its right in a counter-clockwise ring) by d. */
function shift(a: XY, b: XY, d: number): [XY, XY] {
  const L = Math.hypot(b[0] - a[0], b[1] - a[1]), u: XY = [(b[0] - a[0]) / L, (b[1] - a[1]) / L]
  return [[a[0] + u[1] * d, a[1] - u[0] * d], u]
}

function build() {
  const brick = new Part(), trim = new Part(), win = new Part(), dark = new Part(), roof = new Part(), door = new Part()

  // ---- the brick body over the storefront --------------------------------------------------
  walls(brick, RING, BASE - 0.2, CORN0)
  // the storefront storey and its entablature band, 0.45 m out
  walls(dark, RING, 0, BASE)
  {
    // the ring moved 0.45 m out, except on the east party wall
    const [ps, us] = shift(SW, SE, 0.45), [pn, un] = shift(NE, NW, 0.45), ue: XY = [NE[0] - SE[0], NE[1] - SE[1]]
    const band = ccw([cross(ps, us, NC, [0, 1]), cross(ps, us, SE, ue), cross(pn, un, SE, ue), cross(pn, un, NC, [0, 1]), ...nose(NR + 0.45).slice(1, -1)])
    walls(dark, band, BASE - 1.0, BASE)
    cap(dark, band, BASE)
    cap(dark, band, BASE - 1.0, false)
  }
  // shop windows in broad bays on the long walls; the door at the tip
  for (const [a, b] of [[SW, SE], [NE, NW]] as [XY, XY][]) {
    const L = Math.hypot(b[0] - a[0], b[1] - a[1]), k = Math.round((L - 2) / 4.2), w = (L - 2) / k
    for (let q = 0; q < k; q++) panel(win, a, b, 1 + q * w + 0.5, 1 + (q + 1) * w - 0.5, 0.6, 3.6, 0.05)
  }
  {
    const n = nose(NR), mid = NSEG / 2
    panel(door, n[mid - 1], n[mid], 0.05, Math.hypot(n[mid][0] - n[mid - 1][0], n[mid][1] - n[mid - 1][1]) - 0.05, 0, 3.4, 0.05)
    panel(door, n[mid], n[mid + 1], 0.05, Math.hypot(n[mid + 1][0] - n[mid][0], n[mid + 1][1] - n[mid][1]) - 0.05, 0, 3.4, 0.05)
  }
  // the porch: granite columns round the nose under the balcony
  for (const deg of [128, 163, 197, 232]) {
    const t = (deg * Math.PI) / 180, cx = NC[0] + (NR + 0.05) * Math.cos(t), cy = NC[1] + (NR + 0.05) * Math.sin(t)
    lathe(trim, cx, cy, [[0.34, 0], [0.34, 3.6], [0.42, 3.75], [0.42, BASE - 1.0]], 8)
  }

  // ---- the windows of the upper storeys ----------------------------------------------------
  const groups: [number, number][] = [[BASE + 0.5, BASE + 2 * ST - 0.5], [BASE + 2 * ST + 0.5, BASE + 4 * ST - 0.5], [BASE + 4 * ST + 0.4, CORN0 - 0.4]]
  for (const [a, b] of [[SW, SE], [NE, NW]] as [XY, XY][]) {
    // two real window columns (3.0 m apart) to a panel
    const L = Math.hypot(b[0] - a[0], b[1] - a[1]), k = Math.round((L - 2.5) / 6.0), w = (L - 2.5) / k
    for (let q = 0; q < k; q++) for (const [z0, z1] of groups) panel(win, a, b, 1.25 + q * w + w * 0.22, 1.25 + (q + 1) * w - w * 0.22, z0, z1, 0.05)
  }
  // the nose's stacked bay windows, a storey each, framed in pale trim
  {
    const n = nose(NR)
    for (let s = 0; s < 5; s++) {
      const z0 = BASE + s * ST
      for (let i = 1; i < NSEG - 1; i++) {
        const L = Math.hypot(n[i + 1][0] - n[i][0], n[i + 1][1] - n[i][1])
        panel(trim, n[i], n[i + 1], 0, L, z0 + 0.25, z0 + 0.45, 0.06)
        panel(win, n[i], n[i + 1], 0.1, L - 0.1, z0 + 0.45, z0 + 2.45, 0.05)
      }
    }
  }

  // ---- the cornice: a sloped soffit and a fascia, overhanging 1.2 m; not over the party wall --
  {
    const ue: XY = [NE[0] - SE[0], NE[1] - SE[1]]
    const [ps, us] = shift(SW, SE, OVER), [pn, un] = shift(NE, NW, OVER)
    const outer = ccw([cross(ps, us, NC, [0, 1]), cross(ps, us, SE, ue), cross(pn, un, SE, ue), cross(pn, un, NC, [0, 1]), ...nose(NR + OVER).slice(1, -1)])
    // the soffit, from the wall line up and out to the fascia
    walls(trim, RING, CORN0, CORN1, outer)
    walls(trim, outer, CORN1, TOP)
    cap(roof, outer, TOP)
  }
  // the rooftop box (OSM way/363651941; lidar 24.8 m)
  block(roof, roof, ccw([[3.6, 0.2], [8.8, 0.2], [8.8, 4.8], [3.6, 4.8]]), TOP - 0.2, 24.8, 0.2)

  return [
    { part: brick, material: finish('he-brick', 0xd2ae78) as MaterialSpec },
    { part: trim, material: finish('he-cornice', 0xc2bfb7) as MaterialSpec },
    { part: win, material: PALETTE.window as MaterialSpec },
    { part: dark, material: finish('he-storefront', 0x4f5652) as MaterialSpec },
    { part: roof, material: PALETTE.roof as MaterialSpec },
    { part: door, material: PALETTE.entrance as MaterialSpec },
  ]
}

if (import.meta.main) {
  const parts = build().filter((x) => x.part.triangles > 0)
  const tris = parts.reduce((s, x) => s + x.part.triangles, 0)
  const glb = writeGlb('Hotel Europe', parts, { frame: 'Y up, -Z north, +X east; metres; ground anchor', anchor: [ANCHOR.lat, ANCHOR.lng], bearing: 0 })
  if (tris > 5000 || glb.length > 250_000) throw new Error(`budget: ${tris} triangles / ${glb.length} bytes`)
  const out = new URL('../models/van-hotel-europe.glb', import.meta.url).pathname
  await Bun.write(out, glb)
  console.log(`${out}: ${tris} triangles, ${glb.length} bytes`)
}
