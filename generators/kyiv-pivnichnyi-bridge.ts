/**
 * Pivnichnyi (North) Bridge over the Dnipro, Kyiv, until 2018 the Moskovskyi
 * Bridge (opened 3 December 1976) — procedural, CC0-1.0.
 * bun generators/kyiv-pivnichnyi-bridge.ts
 *
 * The river bridge only, along its OSM man_made=bridge outline
 * (way/227851465): the 300 m main span and the anchor span on twelve stay
 * bundles from one A-shaped concrete pylon (way/1382246764 to 1382246766), the six viaduct
 * spans of 63 m toward Obolon and the anchorage in the east embankment. The
 * separate bridge over the Desenka is another structure.
 *
 * Frame: x across (+x south-east, downstream), y along the bridge toward the
 * east bank, z up, metres; bearing 64.66, the outline's axis. z = 0 is the
 * Dnipro as the map's terrain draws it. Feet in the river stand at z = 0, the
 * abutments and the two land piers run down to the terrain (tables below).
 *
 * The map draws the roadways and footpaths: the girder's closed top lies
 * 0.3 m under the roadway. ROADWAY the model is built to: 18.6 m at the west
 * end, 24.2 m at the crest (y = 97), 23.4 m at the pylon, 22.2 m at the east
 * end. From camera fits to two photos (see "Measured").
 *
 * Published (uk.wikipedia, Північний міст (Київ)): pylon 119 m, main span
 * 300 m, viaduct spans of 63 m, width 31.4 m, length over the Dnipro 816 m.
 * OSM's outline is 790 m long; the model ends where the outline does, the
 * remaining metres lie inside the east embankment.
 *
 * Measured: cameras fitted to photo 2 + 3 (against OSM's lamp posts) and to
 * photo 1 gave 112 and 115 m for the pylon's concrete top over the water. The
 * model uses 117 m, with the railing and warning lamps reaching the published
 * 119 m; so heights carry about 3 %. The fits differ
 * by up to 3 m on the road at mid-span; the profile lies between them. From the same fits: the road's profile,
 * girder depth 4.1 m, leg lines, arch, slots, stay landings, lamp height 15 m,
 * pier size and holes. The west end was then raised about 1.3 m over the fit,
 * to clear the map's terrain.
 *
 * Estimated or invented: the girder's underside (flat), the two piers on the
 * west bank (trees hide them; the map's ground reaches almost to the girder
 * there, so no west abutment is drawn), the walkways' width, the
 * bars' spacing (wider than built), the south broadside (taken as the north
 * side's mirror; seen by day only near the pylon and the east abutment).
 *
 * State: as in 2023-2024. The pylon's copper coat of arms is gone, its bare
 * shield stays. Strikes in October to December 2026 damaged the road surface
 * and wires (uk.wikipedia, with press sources); no loss of structure is
 * reported, so no damage is modelled. The movable inspection gantry, trolley
 * wires and advertising are left out.
 *
 * Night: 2020 and 2023 photos show the road lamps, red warning lights on the
 * pylon and green navigation lights on the girder; the pylon itself is dark.
 *
 * Photos (Wikimedia Commons, File:...):
 *  1 Північний міст 02.jpg, AlexanderVovck, CC BY-SA 4.0 (2019), north side
 *  2 Київ..Північний міст.jpg, ОленаСугак, CC BY-SA 4.0 (2024), north-west
 *  3 Північний мостовий перехід.jpg, Богдан Русінко, CC BY-SA 4.0 (2023), dusk
 *  4 Вид з Труханового острову.jpg, AnryGrey, CC BY-SA 4.0 (2023), south-east
 *  5 Ванти мосту.jpg, AnryGrey, CC BY-SA 4.0 (2023), on the deck
 *  6 Міст верхівка літо 2024.jpg, Ліна Комлєва, CC BY-SA 4.0, pylon top
 *  7 Вечірний північний міст.jpg, Серафим Громов, CC BY-SA 4.0 (2020), night
 *  8 Северный мост, Киев (2019) 01.jpg, Mitte27, CC BY-SA 4.0, on the deck
 *  9 Pivnichnyi Bridge - Kyiv - 2021.jpg, Фазель Налгієв, CC BY-SA 4.0, aerial
 * 10 Герб киева на московском мосту - panoramio.jpg, Alex 2011, CC BY 3.0
 * 11 Пилон Северного моста в Киеве, 2017.jpg, Yvpyvp, CC BY-SA 4.0, east face
 * Terrain: Mapterhorn. Footprints and lamp posts: OpenStreetMap, ODbL.
 */
import { closeUp, roomFor } from './close-backs'
import { footedLoft, groundAt, merged, piecewise, type GroundGrid } from './bridge-kit'
import { Part, cross, sub, writeGlb, type MaterialSpec, type V3 } from './mesh'
import { finish } from './palette'

// Ground at the two banks, metres over the river, rows along y, columns along x.
const EAST: GroundGrid = { y0: 240, x0: -32, step: 8, z: [
  [0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0],
  [0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0],
  [0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0],
  [0.0,0.1,0.2,0.2,0.2,0.1,0.0,0.0,0.0],
  [0.4,0.6,0.8,0.8,0.8,0.5,0.3,0.3,0.3],
  [1.2,1.6,1.8,2.0,1.9,1.6,1.2,1.0,1.0],
  [2.4,3.1,3.5,3.6,3.5,3.1,2.6,2.3,2.3],
  [4.0,4.9,5.5,5.8,5.8,5.4,4.8,4.1,3.7],
  [6.0,7.2,8.0,8.6,8.7,8.2,7.3,6.1,5.2],
  [7.9,9.5,10.7,11.5,11.7,11.1,9.6,8.0,6.6],
  [9.7,11.5,13.0,14.1,14.3,13.6,11.8,9.7,7.9],
  [11.2,13.1,14.8,16.0,16.2,15.4,13.6,11.2,9.2],
  [12.3,14.1,15.9,17.0,17.2,16.5,14.9,12.6,10.4],
  [13.0,14.8,16.4,17.5,17.8,17.3,15.7,13.6,11.5],
  [13.6,15.3,16.7,17.7,18.1,17.8,16.4,14.5,12.5],
  [14.4,15.9,17.2,18.2,18.6,18.3,17.1,15.4,13.6],
  [15.4,16.9,18.0,18.8,19.1,18.8,17.8,16.3,14.5],
  [16.7,18.0,19.0,19.6,19.8,19.4,18.5,17.0,15.2],
  [17.9,19.2,20.0,20.5,20.6,20.1,19.1,17.6,15.8],
  [18.9,20.1,20.8,21.3,21.3,20.7,19.6,18.0,16.2],
  [19.6,20.7,21.5,21.9,21.8,21.1,19.9,18.2,16.4],
] }
const WEST: GroundGrid = { y0: -400, x0: -32, step: 8, z: [
  [16.4,17.1,17.4,17.7,17.9,17.7,17.3,16.6,15.7],
  [16.2,16.9,17.3,17.6,17.8,17.7,17.3,16.6,15.8],
  [16.0,16.6,17.1,17.4,17.6,17.5,17.1,16.6,15.8],
  [15.6,16.4,16.9,17.3,17.4,17.3,17.0,16.4,15.7],
  [15.2,16.0,16.6,16.9,17.0,17.0,16.8,16.2,15.4],
  [14.8,15.7,16.2,16.5,16.7,16.7,16.5,15.9,15.1],
  [14.5,15.3,16.0,16.3,16.5,16.4,16.2,15.6,14.8],
  [14.5,15.3,15.9,16.3,16.4,16.3,15.9,15.3,14.5],
  [14.9,15.7,16.2,16.4,16.5,16.3,15.7,15.0,14.2],
  [15.4,16.1,16.6,16.9,16.9,16.4,15.8,14.9,13.9],
  [16.2,16.8,17.2,17.4,17.3,16.7,15.9,14.9,13.7],
  [17.1,17.5,17.7,17.7,17.5,17.0,16.1,14.9,13.5],
  [17.8,18.1,18.2,18.1,17.8,17.2,16.1,14.7,13.1],
  [18.3,18.5,18.6,18.5,18.0,17.2,15.9,14.3,12.4],
  [18.2,18.5,18.7,18.4,17.7,16.7,15.3,13.3,11.2],
  [17.7,18.0,18.1,17.7,16.8,15.5,13.9,11.7,9.4],
  [16.7,16.9,16.7,16.2,15.0,13.4,11.5,9.2,6.9],
  [14.9,14.9,14.5,13.6,12.0,10.2,8.3,6.4,4.5],
  [12.4,12.0,11.3,10.0,8.4,6.8,5.1,3.5,2.3],
  [9.2,8.5,7.6,6.5,5.0,3.7,2.6,1.7,1.0],
  [6.0,5.2,4.3,3.4,2.5,1.7,1.1,0.6,0.3],
  [3.3,2.6,2.0,1.5,1.0,0.6,0.3,0.2,0.1],
  [1.6,1.2,0.8,0.5,0.3,0.2,0.1,0.0,0.0],
  [0.7,0.5,0.3,0.1,0.1,0.0,0.0,0.0,0.0],
  [0.2,0.1,0.1,0.0,0.0,0.0,0.0,0.0,0.0],
  [0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0],
] }
const ground = (x: number, y: number) =>
  y >= EAST.y0 ? groundAt(EAST, x, y) : y <= -200 ? groundAt(WEST, x, y) : 0

const YP = 282.8, Y0 = -395, Y1 = 394.5     // pylon; the bridge's two ends
const ABUT = 367.5                          // front of the east anchorage
const HW = 15.7, DEPTH = 4.1
const road = (y: number) => { const u = (y - YP) / 100; return 23.4 - 0.85 * u - 0.229 * u * u }
const TOP = 117

// ---- Solids ------------------------------------------------------------------

/** A closed solid through convex rings of equal length, its faces turned away from the middle. */
function solid(p: Part, rings: V3[][], caps = true) {
  const mid = (r: V3[]): V3 => [0, 1, 2].map((k) => r.reduce((s, q) => s + q[k], 0) / r.length) as V3
  const tri = (a: V3, b: V3, c: V3, from: V3) => {
    const n = cross(sub(b, a), sub(c, a))
    if (Math.hypot(...n) < 1e-5) return
    const g = mid([a, b, c]), o = sub(g, from)
    if (n[0] * o[0] + n[1] * o[1] + n[2] * o[2] >= 0) p.tri(a, b, c); else p.tri(a, c, b)
  }
  for (let k = 0; k + 1 < rings.length; k++) {
    const [A, B] = [rings[k], rings[k + 1]], m = mid([...A, ...B])
    for (let i = 0; i < A.length; i++) { const j = (i + 1) % A.length; tri(A[i], A[j], B[j], m); tri(A[i], B[j], B[i], m) }
  }
  if (!caps) return
  const all = mid(rings.flat())
  for (const r of [rings[0], rings[rings.length - 1]]) for (let i = 1; i + 1 < r.length; i++) tri(r[0], r[i], r[i + 1], all)
}
const rect = (x0: number, x1: number, y0: number, y1: number, z: number): V3[] => [[x0, y0, z], [x1, y0, z], [x1, y1, z], [x0, y1, z]]
const block = (p: Part, x0: number, x1: number, y0: number, y1: number, z0: number, z1: number) =>
  solid(p, [rect(x0, x1, y0, y1, z0), rect(x0, x1, y0, y1, z1)])
/** A closed bar from a to b: n sides, half sizes w (level) and h (upright). */
function bar(p: Part, a: V3, b: V3, w: number, h = w, n = 4, caps = true) {
  const d = sub(b, a), L = Math.hypot(...d), t: V3 = [d[0] / L, d[1] / L, d[2] / L]
  const s0 = Math.abs(t[2]) > 0.95 ? cross(t, [0, 1, 0]) : cross(t, [0, 0, 1]), sl = Math.hypot(...s0)
  const s: V3 = [s0[0] / sl, s0[1] / sl, s0[2] / sl], u = cross(s, t)
  const ring = (o: V3): V3[] => Array.from({ length: n }, (_, i) => {
    const c = n === 4 ? [1, -1, -1, 1][i] : Math.cos((2 * Math.PI * i) / n), e = n === 4 ? [1, 1, -1, -1][i] : Math.sin((2 * Math.PI * i) / n)
    return [0, 1, 2].map((k) => o[k] + s[k] * c * w + u[k] * e * h) as V3
  })
  solid(p, [ring(a), ring(b)], caps)
}
const stationsAt = (a: number, b: number, step: number) => { const n = Math.max(1, Math.round((b - a) / step)); return Array.from({ length: n + 1 }, (_, i) => a + ((b - a) * i) / n) }
/** A level-sided strip that follows the road: x0..x1, z from road + lo to road + hi. */
const along = (p: Part, x0: number, x1: number, lo: number, hi: number, y0: number, y1: number, step: number) => {
  solid(p, stationsAt(y0, y1, step).map((y) => [[x0, y, road(y) + lo], [x1, y, road(y) + lo], [x1, y, road(y) + hi], [x0, y, road(y) + hi]] as V3[]))
}

// ---- Parts -------------------------------------------------------------------

type Set = Record<'pylon' | 'pale' | 'steel' | 'stay' | 'rail' | 'bars' | 'guard' | 'lamp' | 'red' | 'green' | 'yellow' | 'dark', Part>
const fresh = (): Set => ({ pylon: new Part(), pale: new Part(), steel: new Part(), stay: new Part(), rail: new Part(), bars: new Part(), guard: new Part(), lamp: new Part(), red: new Part(), green: new Part(), yellow: new Part(), dark: new Part() })

// Pylon: half widths across the bridge at each height, and half depth along it.
const outer = piecewise([[0, 26.6], [81, 6.5], [87, 5.7], [93, 5.15], [100, 4.75], [108, 4.45], [TOP, 4.3]])
const innerLine = (z: number) => 22.1 - 0.222 * z
const ARCH0 = 69, APEX = 79.5
const inner = (z: number) => z <= ARCH0 ? innerLine(z) : innerLine(z) * Math.sqrt(Math.max(0, 1 - ((z - ARCH0) / (APEX - ARCH0)) ** 2))
const HY = 2.3, STEP = 19
const SLOTS: [number, number][] = [[83.5, 87.2], [93.2, 96.9], [104.4, 108.1]]   // open right through the shaft
const SLOT_X = 3.1

function pylon(s: Set, detail: boolean) {
  const p = s.pylon
  const leg = (sg: number, zs: number[], grow = 0) => solid(p, zs.map((z) => rect(sg * (inner(z) - (z < ARCH0 ? grow : 0)), sg * (outer(z) + grow), YP - HY - grow, YP + HY + grow, z)))
  const arch = detail ? [0, 0.25, 0.45, 0.62, 0.76, 0.87, 0.94, 0.98, 1] : [0, 0.4, 0.7, 0.9, 1]
  for (const sg of [-1, 1]) {
    leg(sg, [0, STEP], 0.3)
    leg(sg, [STEP, ARCH0])
    leg(sg, arch.map((t) => ARCH0 + (APEX - ARCH0) * t))
  }
  // cross beam under the girder, haunched into the legs
  for (const [xa, xb, za, zb] of [[-18.6, -10, 14, 15.5], [-10, 10, 15.5, 15.5], [10, 18.6, 15.5, 14]]) {
    const end = (x: number, z: number): V3[] => [[x, YP - 2, z], [x, YP + 2, z], [x, YP + 2, 19.3], [x, YP - 2, 19.3]]
    const mid = (xa + xb) / 2, zm = za === zb ? za : Math.max(za, zb) - 0.35
    solid(p, [end(xa, za), end(mid, zm), end(xb, zb)])
  }
  const shaft = (z0: number, z1: number, hy = HY) => {
    const zs = [z0, ...[81, 87, 93, 100, 108].filter((z) => z > z0 + 0.3 && z < z1 - 0.3), z1]
    solid(p, zs.map((z) => rect(-outer(z), outer(z), YP - hy, YP + hy, z)))
  }
  let z = APEX
  for (const [a, b] of SLOTS) {
    shaft(z, a)
    for (const sg of [-1, 1]) solid(p, [a, b].map((h) => rect(sg * SLOT_X, sg * outer(h), YP - HY, YP + HY, h)))
    z = b
  }
  shaft(z, 109.4)
  // a hood over every slot, on both faces
  for (const [, b] of SLOTS) for (const sg of [-1, 1]) {
    const y = YP + sg * HY, o = y + sg * 0.9, i = y - sg * 0.3
    solid(p, [[-3.6], [3.6]].map(([x]) => [[x, i, b - 0.25], [x, o, b - 0.25], [x, o, b + 0.75], [x, i, b + 1.35]] as V3[]))
  }
  // the top: two corner blocks, a recessed middle and the bare shield on both faces
  const ht = 1.65
  shaft(109.4, 110.6, ht)
  for (const sg of [-1, 1]) solid(p, [110.6, TOP].map((h) => rect(sg * 2.3, sg * outer(h), YP - ht, YP + ht, h)))
  block(p, -2.3, 2.3, YP - 1.1, YP + 1.1, 110.6, TOP - 0.6)
  const half: [number, number][] = [[0, 110.8], [1.0, 111.5], [1.65, 112.6], [1.8, 113.8], [1.8, 117], [1.2, 117.9], [0, 118.25]]
  const outline = [...half, ...half.slice(1, -1).reverse().map(([x, h]) => [-x, h] as [number, number])]
  solid(p, [YP - 1.45, YP + 1.45].map((y) => outline.map(([x, h]) => [x, y, h] as V3)))
  if (detail) {
    for (const sg of [-1, 1]) {
      block(s.dark, -0.45, 0.45, YP + sg * 1.4, YP + sg * 1.53, 114.6, 115.5)
      // the shield's raised rim
      for (let i = 0; i < outline.length; i++) {
        const [a, b] = [outline[i], outline[(i + 1) % outline.length]]
        bar(p, [a[0] * 0.94, YP + sg * 1.5, a[1]], [b[0] * 0.94, YP + sg * 1.5, b[1]], 0.1, 0.1)
      }
    }
    // formwork joints, standing 6 cm proud
    for (const sg of [-1, 1]) for (let h = 26.5; h < 69; h += 7) {
      const g = 0.06
      solid(s.dark, [h, h + 0.09].map((q) => rect(sg * (inner(q) - g), sg * (outer(q) + g), YP - HY - g, YP + HY + g, q)))
    }
    // rails round the two corner platforms
    for (const sg of [-1, 1]) {
      const c: [number, number][] = [[sg * 2.45, YP - 1.5], [sg * 4.15, YP - 1.5], [sg * 4.15, YP + 1.5], [sg * 2.45, YP + 1.5]]
      c.forEach(([x, y], i) => {
        const [x2, y2] = c[(i + 1) % 4]
        bar(s.guard, [x, y, TOP - 0.05], [x, y, TOP + 1.1], 0.04)
        for (const h of [0.55, 1.1]) bar(s.guard, [x, y, TOP + h], [x2, y2, TOP + h], 0.035)
      })
    }
    // name plate on the south leg's west face (photo 5); its letters are not modelled
    const pz = 26.6, px = (inner(pz) + outer(pz)) / 2
    solid(s.bars, [YP - HY - 0.1, YP - HY + 0.1].map((y) => [[px - 1.4, y, pz], [px + 1.4, y, pz], [px + 1.4, y, pz + 1.5], [px - 1.4, y, pz + 1.5]] as V3[]))
  }
  // flag and warning lights
  bar(s.guard, [0, YP, 118], [0, YP, 125.2], detail ? 0.07 : 0.14)
  if (detail) {
    block(s.rail, 0.05, 2.5, YP - 0.04, YP + 0.04, 124.2, 125)
    block(s.yellow, 0.05, 2.5, YP - 0.04, YP + 0.04, 123.4, 124.2)
  }
  const r = detail ? 0.36 : 0.5
  for (const sg of [-1, 1]) {
    bar(s.guard, [sg * 4, YP, TOP - 0.1], [sg * 4, YP, TOP + 1.6], 0.06)
    bead(s.red, [sg * 4, YP, TOP + 1.7], r)
    for (const f of [-1, 1]) bead(s.red, [sg * (outer(72) - 1.3), YP + f * (HY + r * 0.7), 72], r)
  }
}
function bead(p: Part, [x, y, z]: V3, r: number) {
  const ring = (h: number, q: number): V3[] => Array.from({ length: 6 }, (_, i) => [x + Math.cos((i * Math.PI) / 3) * q, y + Math.sin((i * Math.PI) / 3) * q, z + h])
  solid(p, [ring(-r, r * 0.35), ring(0, r), ring(r, r * 0.35)])
}

// Stays: [slot, landing y, landing x]. On the anchor side the bundles cross above the deck, so they land side by side.
const MAIN = [212, 148.3, 86.3], ANCHOR = [377, 374, 371]
function stays(s: Set, detail: boolean) {
  SLOTS.forEach(([, top], k) => {
    for (const sg of [-1, 1]) for (const [y, x] of [[MAIN[k], 13], [ANCHOR[k], 13 + (k - 1) * 0.56]]) {
      const a: V3 = [sg * 2.2, YP, top - 0.75], b: V3 = [sg * x, y, road(y) + 1.5]
      if (!detail) { bar(s.stay, a, b, 0.3, 0.5); continue }
      // six ropes, touching, two wide and three high
      for (const u of [-1, 1]) for (const v of [-1, 0, 1]) {
        const o = (q: V3): V3 => [q[0] + u * 0.14, q[1], q[2] + v * 0.3]
        bar(s.stay, o(a), o(b), 0.165, 0.165, 6)
      }
    }
  })
  for (const sg of [-1, 1]) {
    const wedge = (x0: number, x1: number, y0: number, h0: number, y1: number, h1: number) =>
      solid(s.bars, [x0, x1].map((x) => [[sg * x, y0, road(y0) + 0.05], [sg * x, y1, road(y1) + 0.05], [sg * x, y1, road(y1) + h1], [sg * x, y0, road(y0) + h0]] as V3[]))
    for (const y of MAIN) wedge(12.3, 13.6, y + 0.4, 2.3, y - 6.5, 0.35)
    wedge(12.0, 14.0, 370.2, 2.3, 385, 0.35)
  }
}

function deck(s: Set, detail: boolean) {
  const st = detail ? 30 : 66
  // girder: a closed steel box up to 0.3 m under the roadway
  along(s.steel, -HW + 0.25, HW - 0.25, -DEPTH, -0.5, Y0, ABUT + 0.5, st)
  along(s.pale, -12.5, 12.5, -0.65, -0.3, Y0 - 0.1, ABUT + 0.2, st)
  for (const sg of [-1, 1]) {
    // walkway with its edge band and kerb
    along(s.pale, sg * 12.4, sg * HW, -0.42, 0.15, Y0, ABUT + 0.2, st)
    // railing: blue top rail over cream bars
    const rx = HW - 0.15
    if (!detail) {
      along(s.bars, sg * (rx - 0.05), sg * (rx + 0.05), 0.1, 1.0, Y0, ABUT, st)
      along(s.rail, sg * (rx - 0.12), sg * (rx + 0.12), 0.95, 1.2, Y0, ABUT, st)
    } else {
      along(s.rail, sg * (rx - 0.09), sg * (rx + 0.09), 1.08, 1.2, Y0, ABUT, st)
      along(s.bars, sg * (rx - 0.04), sg * (rx + 0.04), 0.27, 0.35, Y0, ABUT, st)
      for (const y of stationsAt(Y0 + 0.3, ABUT - 0.3, 1.2)) bar(s.bars, [sg * rx, y, road(y) + 0.1], [sg * rx, y, road(y) + 1.12], 0.05, 0.05, 3, false)
      // guard rail between walkway and road, open at the stays
      const gaps = [...MAIN.map((y) => [y - 7, y + 1]), [369, 386]]
      let a = Y0
      for (const [g0, g1] of [...gaps].sort((p, q) => p[0] - q[0])) {
        along(s.guard, sg * 12.62, sg * 12.74, 0.62, 0.9, a, g0, 30)
        for (const y of stationsAt(a + 0.3, g0 - 0.3, 5)) bar(s.guard, [sg * 12.68, y, road(y) + 0.1], [sg * 12.68, y, road(y) + 0.7], 0.07, 0.07, 3, false)
        a = g1
      }
      // stiffeners on the girder's web
      for (const y of stationsAt(Y0 + 0.4, ABUT - 0.6, 5)) {
        if (sg > 0 && y > 353) continue   // the repainted panels
        const x0 = HW - 0.3, x1 = HW - 0.13
        solid(s.steel, [y - 0.08, y + 0.08].map((q) => [[sg * x0, q, road(q) - DEPTH + 0.05], [sg * x1, q, road(q) - DEPTH + 0.05], [sg * x1, q, road(q) - 0.4], [sg * x0, q, road(q) - 0.4]] as V3[]))
      }
      // the web's bottom flange, where it stands clear of the map's ground
      along(s.steel, sg * (HW - 0.3), sg * (HW - 0.02), -DEPTH - 0.08, -DEPTH + 0.1, -250, 335, st)
    }
  }
  // web panels repainted grey beside the anchorage, south side (photo 4)
  if (detail) along(s.pale, HW - 0.25, HW - 0.16, -DEPTH + 0.15, -0.62, 354.5, ABUT - 0.05, 30)
  // central barrier, in the gap between the carriageways
  along(s.pale, -0.3, 0.3, -0.32, 0.8, Y0, Y1, st)
}

// The anchorage: a ribbed concrete box whose front hangs out over a recessed footing wall.
function anchorage(s: Set, detail: boolean) {
  const W = 16.3, p = s.pale, low = (y: number) => road(y) - 5.2
  const ys = stationsAt(ABUT, Y1, detail ? 5 : 14)
  solid(p, ys.map((y) => [[-W, y, low(y)], [W, y, low(y)], [W, y, road(y) - 0.3], [-W, y, road(y) - 0.3]] as V3[]))
  for (const sg of [-1, 1]) {
    solid(p, ys.map((y) => [[sg * (W - 0.5), y, road(y) - 0.35], [sg * W, y, road(y) - 0.35], [sg * W, y, road(y) + 1.35], [sg * (W - 0.5), y, road(y) + 1.35]] as V3[]))
    solid(p, ys.map((y) => [[sg * 12.4, y, road(y) - 0.35], [sg * (W - 0.4), y, road(y) - 0.35], [sg * (W - 0.4), y, road(y) + 0.15], [sg * 12.4, y, road(y) + 0.15]] as V3[]))
    if (detail) for (const y of stationsAt(ABUT + 0.25, Y1 - 0.4, 1.9)) block(p, sg * (W - 0.1), sg * (W + 0.12), y - 0.16, y + 0.16, low(y) + 0.05, road(y) + 0.25)
  }
  const plan: [number, number][] = [[-15.2, ABUT + 2.5], [15.2, ABUT + 2.5], [15.2, Y1 - 0.2], [-15.2, Y1 - 0.2]]
  footedLoft(p, ground, [{ plan, z: 'ground' }, { plan, z: low(ABUT + 2.5) + 0.2 }], detail ? 3 : 8, false)
}

// Piers, 63 m apart: a wall across the river with an oval hole, a tapered cap on top.
const PIERS = [-17.2, -80.2, -143.2, -206.2, -269.2, -332.2]
function pier(s: Set, y: number, i: number, detail: boolean) {
  const p = s.pylon, cap = road(y) - DEPTH - 3.1, half = 11.5, t = i === 0 ? 2.4 : 1.6, a = 3.7, b = 4.7, zc = cap - 2.3 - b
  const top = road(y) - DEPTH
  if (i < 4) {
    const n = detail ? 32 : 12, pts: [V3, V3, V3, V3][] = []
    const corners = [Math.atan2(cap - zc, half), Math.atan2(cap - zc, -half), Math.atan2(-zc, -half), Math.atan2(-zc, half)].map((q) => (q + 2 * Math.PI) % (2 * Math.PI))
    const th = [...Array.from({ length: n }, (_, k) => (2 * Math.PI * k) / n).filter((q) => corners.every((c) => Math.abs(c - q) > 0.06)), ...corners].sort((u, v) => u - v)
    for (const q of th) {
      const c = Math.cos(q), d = Math.sin(q), m = Math.min(Math.abs(c) < 1e-9 ? Infinity : half / Math.abs(c), Math.abs(d) < 1e-9 ? Infinity : (d > 0 ? cap - zc : zc) / Math.abs(d))
      const e = 1 / Math.hypot(c / a, d / b)
      pts.push([[c * e, y - t, zc + d * e], [c * e, y + t, zc + d * e], [c * m, y - t, zc + d * m], [c * m, y + t, zc + d * m]])
    }
    pts.forEach((A, k) => { const B = pts[(k + 1) % pts.length]; solid(p, [[A[0], A[1], A[3], A[2]], [B[0], B[1], B[3], B[2]]], false) })
  } else {
    const plan: [number, number][] = [[-half, y - t], [half, y - t], [half, y + t], [-half, y + t]]
    footedLoft(p, ground, [{ plan, z: 'ground' }, { plan, z: top + 0.1 }], detail ? 3 : 8, false)
    return
  }
  solid(p, [rect(-half - 0.2, half + 0.2, y - t - 0.1, y + t + 0.1, cap - 0.05), rect(-13.9, 13.9, y - t - 0.9, y + t + 0.9, cap + 1.2), rect(-13.9, 13.9, y - t - 0.9, y + t + 0.9, top - 0.45)])
  for (const x of detail ? [-12, -4, 4, 12] : [-9, 9]) block(s.steel, x - (detail ? 0.9 : 3), x + (detail ? 0.9 : 3), y - 0.9, y + 0.9, top - 0.5, top + 0.1)
}

// OSM's street lamps, a pair at each station. Each post carries a curved bar like a boat with a wire sail.
const LAMPS = [392, 345.8, 300.7, 259.8, 216, 176.4, 134.3, 92.4, 49.5, 7.5, -35.6, -77, -120, -160, -204, -245.6, -288.5, -329, -370]
function lamps(s: Set, detail: boolean) {
  for (const y of LAMPS) for (const sg of [-1, 1]) {
    const x = sg * 13.9, z = road(y), at = (q: number) => z + 12.5 + (q > 0 ? 1.1 * (q / 3.1) ** 2 : 0.35 * (q / 1.1) ** 2)   // q: metres toward the road
    bar(s.guard, [x, y, z + (detail ? 1.4 : 0.1)], [x, y, z + 15], detail ? 0.13 : 0.16, undefined, detail ? 6 : 3)
    if (!detail) { bar(s.guard, [x + sg * 1.1, y, at(-1.1)], [x - sg * 3.1, y, at(3.1)], 0.13, 0.13, 3); bead4(s.lamp, [x - sg * 2.9, y, at(2.9)], 0.55); continue }
    bar(s.rail, [x, y, z + 0.1], [x, y, z + 1.5], 0.2, 0.2, 6)
    const qs = [-1.1, 0, 1.05, 2.1, 3.1]
    for (let i = 0; i < 4; i++) bar(s.guard, [x - sg * qs[i], y, at(qs[i])], [x - sg * qs[i + 1], y, at(qs[i + 1])], 0.06)
    for (const q of [-1.1, 3.1]) {
      bar(s.guard, [x, y, z + 14.9], [x - sg * q, y, at(q)], 0.03, 0.03, 3, false)
      block(s.lamp, x - sg * q - 0.45, x - sg * q + 0.45, y - 0.22, y + 0.22, at(q) - 0.28, at(q) + 0.02)
    }
    // trolley-wire bracket and the twin floodlights half way up
    bar(s.guard, [x, y, z + 6.4], [x - sg * 4.2, y, z + 6.6], 0.05)
    for (const f of [-1, 1]) bar(s.dark, [x - sg * 0.2, y + f * 0.34, z + 8.8], [x + sg * 0.2, y + f * 0.34, z + 8.8], 0.22, 0.22, 5)
  }
}
function bead4(p: Part, [x, y, z]: V3, r: number) { solid(p, [[[x - r, y - r * 0.6, z - r * 0.4], [x + r, y - r * 0.6, z - r * 0.4], [x + r, y + r * 0.6, z - r * 0.4], [x - r, y + r * 0.6, z - r * 0.4]], [[x - r * 0.6, y - r * 0.3, z + r * 0.4], [x + r * 0.6, y - r * 0.3, z + r * 0.4], [x + r * 0.6, y + r * 0.3, z + r * 0.4], [x - r * 0.6, y + r * 0.3, z + r * 0.4]]]) }

function build(detail: boolean): Set {
  const s = fresh()
  pylon(s, detail); stays(s, detail); deck(s, detail); anchorage(s, detail); lamps(s, detail)
  PIERS.forEach((y, i) => pier(s, y, i, detail))
  // green navigation lights on the north web, just west of the pylon (photo 3)
  if (detail) for (const h of [1, 2, 3]) bead(s.green, [-HW - 0.05, 275.5, road(275.5) - h], 0.26)
  return s
}

// ---- Materials and files -----------------------------------------------------

/** Night: what the road lamps light, the deck and the posts under their heads. */
const streetLight = ([, y, z]: V3, n?: V3) => z > road(y) - 0.45 && z < road(y) + 1.5 && n && n[2] > 0.5 ? 0.85 : 0
const postLight = ([x, y, z]: V3) => Math.abs(x) > 9 && z - road(y) > 1.5 && z < 41 ? 0.7 : 0
const MATERIALS: Record<keyof Set, MaterialSpec> = {
  pylon: finish('pylon-concrete', 0xa29c91),
  pale: { ...finish('deck-concrete', 0xb3afa5), floodlight: ((p, n) => Math.max(streetLight(p, n), postLight(p))) as MaterialSpec['floodlight'] },
  steel: finish('girder-steel', 0x4f3b33, 0.75),
  stay: finish('stay-rope', 0x4b4644, 0.7),
  rail: finish('rail-blue', 0x86aecb, 0.7),
  bars: finish('railing-cream', 0xcfccc0, 0.8),
  guard: { ...finish('post-paint', 0x9a8f80, 0.8), floodlight: postLight as MaterialSpec['floodlight'] },
  lamp: finish('lamp', 0xd8d4c4, 0.6),
  red: finish('neon-red', 0xc8342c),
  green: finish('neon-green', 0x2fae62),
  yellow: finish('flag-yellow', 0xe3c23c, 0.8),
  dark: finish('joint-dark', 0x857b6d),
}
const extras = {
  license: 'CC0-1.0', frame: 'Y up, -Z north, +X east, metres; origin on the water at the anchor',
  bearing: 64.66, elevation: 0,
  roadwayWestEnd: +road(Y0).toFixed(2), roadwayCrest: +road(97).toFixed(2), roadwayAtPylon: +road(YP).toFixed(2), roadwayEastEnd: +road(Y1).toFixed(2),
}
for (const detail of [false, true]) {
  const s = build(detail)
  // the far model's railing and posts share the deck's pale tone, to stay within six materials
  if (!detail) for (const k of ['bars', 'guard'] as const) { s.pale = merged(s.pale, s[k]); s[k] = new Part() }
  const lists = (Object.keys(MATERIALS) as (keyof Set)[]).map((k) => ({ part: s[k], material: MATERIALS[k] })).filter((l) => l.part.triangles > 0)
  const file = detail ? 'kyiv-pivnichnyi-bridge.detail.glb' : 'kyiv-pivnichnyi-bridge.glb'
  const [maxTris, maxBytes] = detail ? [39500, 1460 * 1024] : [4900, 238 * 1024]
  const count = () => lists.reduce((n, l) => n + l.part.triangles, 0)
  const open = count()
  if (process.env.SIZES) console.log(lists.map((l) => `${l.material.name} ${l.part.triangles}`).join(', '))
  const size = writeGlb('Pivnichnyi Bridge', lists, extras).length
  closeUp(lists, roomFor(open, maxTris, size, maxBytes))
  const glb = writeGlb('Pivnichnyi Bridge', lists, extras)
  if (size > maxBytes || count() > maxTris || glb.length > maxBytes) throw new Error(`${file}: ${count()} triangles, ${size} -> ${glb.length} bytes, over budget`)
  await Bun.write(new URL(`../models/${file}`, import.meta.url), glb)
  console.log(`${file}: ${open} + ${count() - open} triangles, ${(glb.length / 1024).toFixed(0)} KiB, ${lists.map((l) => `${l.material.name} ${l.part.triangles}`).join(', ')}`)
}
console.log(extras)
