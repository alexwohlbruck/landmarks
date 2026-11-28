/**
 * St. Andrew's-Wesley United Church (Twizell and Twizell, 1931-33), 1022
 * Nelson Street at Burrard Street, Vancouver: procedural, CC0-1.0, no
 * textures.
 *   bun generators/van-st-andrews-wesley.ts
 *
 * A Gothic Revival church of rock-faced grey granite: a steep gable to
 * Burrard Street filled by one great traceried pointed window over a small
 * gabled porch, buttressed at its corners; the square bell tower at the
 * Burrard / Nelson corner, buttressed, with paired tall belfry lancets on
 * each face, a pierced parapet and four corner pinnacles; the nave running
 * back along Nelson under a brown roof; a lower flat-roofed hall wing on
 * the south side and low wings along Nelson.
 *
 * Map frame: x east', y north', z up, metres, turned to bearing 44.5 (the
 * downtown grid): +x is Burrard Street (the front gable), +y Nelson
 * Street, the tower at the +x +y corner. Anchor: the area centroid of OSM
 * way/228646470, lng -123.1267707, lat 49.2813022. Elevation 0.
 *
 * Evidence
 *  - OSM (ODbL): way/228646470 (Saint Andrew's Wesley Church, Q7586909,
 *    stone, roof #837069, 1933, Twizel and Twizel) and the tower part
 *    way/446018121 (x 18.5..25.5, y 4.8..11.0).
 *  - City of Vancouver building-footprints-2009 (City 2009 lidar; Contains
 *    information licensed under the Open Government Licence - Vancouver),
 *    bldgid 145443, tops above sea level: the tower 67.18 (28.9 m over its
 *    38.3 base), the main roof's ridge 57.62, the south hall wing 45.9
 *    (flat), the west block 54.24 (flat), the low Nelson wings 46.0-46.9.
 *  - Mapterhorn terrain: the site falls about 1.5 m from the west end to
 *    Burrard; y = 0 is the map's lowest ground under the footprint.
 *  - Photos (Wikimedia Commons, EVIDENCE):
 *    - dr1: Dietmar Rabich, "Vancouver (BC, Canada), St Andrew's Wesley
 *      United Church -- 2022 -- 1932.jpg", CC BY-SA 4.0 (from the corner:
 *      the tower, the front gable, the Nelson side and its roof).
 *      https://commons.wikimedia.org/wiki/File:Vancouver_(BC,_Canada),_St_Andrew%27s_Wesley_United_Church_--_2022_--_1932.jpg
 *    - tor: Torecles, "St Andrews Wesley Church, Vancouver 01.jpg", CC
 *      BY-SA 3.0 (the Burrard gable and its window, the hall wing; the
 *      image appears mirrored: kl and dr1 put the tower on Nelson, right of
 *      the gable seen from Burrard).
 *      https://commons.wikimedia.org/wiki/File:St_Andrews_Wesley_Church,_Vancouver_01.jpg
 *    - kl: Ken Lund, "St. Andrew's Wesley United Church and the Butterfly
 *      Tower, Vancouver, British Columbia.jpg", CC BY-SA 2.0 (from Burrard:
 *      the gable, its window and central portal, the tower on its right,
 *      First Baptist across Nelson; fixes the orientation).
 *      https://commons.wikimedia.org/wiki/File:St._Andrew%27s_Wesley_United_Church_and_the_Butterfly_Tower,_Vancouver,_British_Columbia.jpg
 *    - jm: Joe Mabel, "Vancouver - St. Andrews-Wesley Church 01.jpg", CC
 *      BY-SA 3.0 (the tower from Nelson).
 *      https://commons.wikimedia.org/wiki/File:Vancouver_-_St._Andrews-Wesley_Church_01.jpg
 *  No lidar point cloud or aerials (Canada); no commercial imagery.
 *
 * Estimated, and doubts:
 *  - The plan: the front gable 12.2 m wide (y -7.4..4.8, from tor against
 *    the tower's 6.2 m); the nave behind it 18.4 m wide (y -7.4..11), its
 *    ridge at the lidar's 57.6; eaves estimated (gable 11.5, nave 10.5).
 *    The lidar's ridge facet covers the whole building, so the roof's
 *    exact split between gable arm and nave is read from the photos.
 *  - The tower: stage to 23.1 m, parapet to 24.7, short corner turrets to
 *    the lidar's 29.3 (jm, kl); belfry openings and buttress steps scaled from dr1 and jm.
 *  - The west end and the Nelson-side gable at the far end (dr1) are drawn
 *    plainly; no close photo of the west and south sides.
 *  - Colours: the granite a cool grey from dr1 and tor (about #9b9c99 in
 *    sun) lifted to #c4c5c1; the roof brown from dr1 and OSM (#8b7a72).
 *  - Night: windows glow, the tower and the Burrard gable are floodlit.
 */
import { Part, writeGlb, type MaterialSpec, type V3 } from './mesh'
import { PALETTE, finish } from './palette'
import { block, circle, onWall, rect, spire, type XY } from './chi-aon-center'

export const BEARING = 44.5
export const ANCHOR = { lng: -123.1267707, lat: 49.2813022 }
const Y0 = 37.9 // the map's lowest ground under the footprint, m above sea level (terrain.ts check: 37.88, on Burrard)
const h = (asl: number) => asl - Y0
/** Ground over y = 0 along the building (Mapterhorn): about 2 m to the west, 0.5 m on Burrard. */
const ground = (x: number) => (x < 5 ? 2.0 : Math.max(0.4, 2.0 - (x - 5) * 0.08))

const FX = 25.6 // the Burrard face
const RIDGE = h(57.6)

function build() {
  const stone = new Part(), roof = new Part(), win = new Part(), trim = new Part(), door = new Part(), flat = new Part()

  /** A pointed window or door on wall a→b, s0..s1 along it, sill z0, springing zs. */
  const lancet = (p: Part, a: XY, b: XY, s0: number, s1: number, z0: number, zs: number, out = 0.06, k = 0.85) => {
    const { P } = onWall(a, b), w = s1 - s0, n = 4, r = w * k // radius: k < 1 is a blunter (four-centred-ish) arch
    p.quad(P(s0, z0, out), P(s1, z0, out), P(s1, zs, out), P(s0, zs, out))
    const half = w / 2, ap = Math.sqrt(r * r - (r - half) * (r - half)) // apex height over springing
    const L: V3[] = [], R: V3[] = []
    const tmax = Math.acos((r - half) / r) // each arc is centred r in from its own jamb and meets the other at the apex
    for (let i = 0; i <= n; i++) {
      const t = (i / n) * tmax
      L.push(P(s0 + r - r * Math.cos(t), zs + r * Math.sin(t), out))
      R.push(P(s1 - r + r * Math.cos(t), zs + r * Math.sin(t), out))
    }
    const c = P(s0 + half, zs, out)
    for (let i = 0; i < n; i++) { p.tri(c, L[i + 1], L[i]); p.tri(c, R[i], R[i + 1]) }
    return zs + ap
  }
  /** A gabled block, ridge along x or y. */
  const gabled = (x0: number, y0: number, x1: number, y1: number, eave: number, ridge: number, alongX: boolean, o = 0.4, ends = [true, true]) => {
    block(stone, null, rect(x0, y0, x1, y1), 0, eave, 0)
    const cx = (x0 + x1) / 2, cy = (y0 + y1) / 2
    const k = alongX ? (ridge - eave) / ((y1 - y0) / 2) : (ridge - eave) / ((x1 - x0) / 2)
    if (alongX) {
      roof.quad([x0, y0 - o, eave - o * k], [x1, y0 - o, eave - o * k], [x1, cy, ridge], [x0, cy, ridge])
      roof.quad([x1, y1 + o, eave - o * k], [x0, y1 + o, eave - o * k], [x0, cy, ridge], [x1, cy, ridge])
      if (ends[0]) stone.tri([x0, y1, eave], [x0, y0, eave], [x0, cy, ridge])
      if (ends[1]) stone.tri([x1, y0, eave], [x1, y1, eave], [x1, cy, ridge])
    } else {
      roof.quad([x1 + o, y0, eave - o * k], [x1 + o, y1, eave - o * k], [cx, y1, ridge], [cx, y0, ridge])
      roof.quad([x0 - o, y1, eave - o * k], [x0 - o, y0, eave - o * k], [cx, y0, ridge], [cx, y1, ridge])
      if (ends[0]) stone.tri([x0, y0, eave], [x1, y0, eave], [cx, y0, ridge])
      if (ends[1]) stone.tri([x1, y1, eave], [x0, y1, eave], [cx, y1, ridge])
    }
  }
  /** A stepped buttress at (x, y) pushing out along d (unit, in plan), w wide, up to top. */
  const buttress = (x: number, y: number, d: XY, w: number, depth: number, top: number, g: number) => {
    const t: XY = [-d[1], d[0]]
    const box = (dep: number, z1: number) => {
      const pts: XY[] = [[x - t[0] * w / 2, y - t[1] * w / 2], [x + t[0] * w / 2, y + t[1] * w / 2], [x + t[0] * w / 2 + d[0] * dep, y + t[1] * w / 2 + d[1] * dep], [x - t[0] * w / 2 + d[0] * dep, y - t[1] * w / 2 + d[1] * dep]]
      const xs = pts.map((p) => p[0]), ys = pts.map((p) => p[1])
      block(stone, stone, rect(Math.min(...xs), Math.min(...ys), Math.max(...xs), Math.max(...ys)), 0, z1, 0.2)
    }
    box(depth, g + (top - g) * 0.55)
    box(depth * 0.6, top)
  }

  // ---- the nave and the front gable -------------------------------------------------------
  const NY0 = -7.4, NY1 = 11.0, FY0 = -7.4, FY1 = 4.8
  gabled(-22.7, NY0, 12.0, NY1, h(49.2), RIDGE, true, 0.4)
  gabled(12.0, FY0, FX, FY1, h(50.0), RIDGE, true, 0.4, [false, true])
  // the gable's coping and the corner buttresses with their pinnacle caps (tor)
  {
    const cy = (FY0 + FY1) / 2, e = h(50.0), x = FX + 0.05
    trim.quad([x, FY0 + 0.1, e + 0.3], [x, FY0 + 0.9, e + 0.3], [x, cy + 0.3, RIDGE + 0.6], [x, cy - 0.3, RIDGE + 0.6])
    trim.quad([x, FY1 - 0.9, e + 0.3], [x, FY1 - 0.1, e + 0.3], [x, cy + 0.3, RIDGE + 0.6], [x, cy - 0.3, RIDGE + 0.6])
    for (const y of [FY0 + 0.6]) {
      buttress(FX, y, [1, 0], 1.3, 1.4, h(50.0) + 0.5, ground(FX))
      block(stone, null, rect(FX - 0.1, y - 0.65, FX + 0.75, y + 0.65), h(50.0) + 0.5, h(50.0) + 2.2, 0)
      spire(stone, rect(FX - 0.1, y - 0.65, FX + 0.75, y + 0.65), h(50.0) + 2.2, [FX + 0.32, y, h(50.0) + 3.6])
    }
    // the great window (tor): pointed, with four lights and Y tracery in trim
    const a: XY = [FX, FY0], b: XY = [FX, FY1], s0 = 2.9, s1 = 9.3, z0 = h(45.8), zs = h(50.2)
    const top = lancet(win, a, b, s0, s1, z0, zs, 0.06, 0.8)
    lancet(trim, a, b, s0 - 0.5, s1 + 0.5, z0 - 0.4, zs, 0.03, 0.8)
    const { P } = onWall(a, b)
    for (const f of [0.25, 0.5, 0.75]) {
      const s = s0 + (s1 - s0) * f
      trim.quad(P(s - 0.09, z0, 0.1), P(s + 0.09, z0, 0.1), P(s + 0.09, zs + (f === 0.5 ? (top - zs) * 0.7 : (top - zs) * 0.3), 0.1), P(s - 0.09, zs + (f === 0.5 ? (top - zs) * 0.7 : (top - zs) * 0.3), 0.1))
    }
    trim.quad(P(s0, zs - 0.1, 0.1), P(s1, zs - 0.1, 0.1), P(s1, zs + 0.1, 0.1), P(s0, zs + 0.1, 0.1))
    // the gabled portal under the window, in the middle of the gable (kl)
    const g = ground(FX), pc = (FY0 + FY1) / 2
    gabled(FX, pc - 2.7, FX + 1.8, pc + 2.7, g + 4.6, g + 6.9, false, 0.25)
    lancet(trim, [FX + 1.8, pc - 2.7], [FX + 1.8, pc + 2.7], 1.0, 4.4, g, g + 2.8, 0.03, 0.7)
    lancet(door, [FX + 1.8, pc - 2.7], [FX + 1.8, pc + 2.7], 1.5, 3.9, g, g + 2.6, 0.06, 0.7)
  }
  // the nave's Nelson side: tall lancets in pairs between buttresses
  for (let k = 0; k < 5; k++) {
    const x = -19.5 + k * 6.0
    lancet(win, [x - 1.6, NY1], [x - 3.6, NY1], 0, 0.85, h(44.5), h(47.6))
    lancet(win, [x - 1.6, NY1], [x - 3.6, NY1], 1.15, 2.0, h(44.5), h(47.6))
  }
  // the west gable's window (plain)
  lancet(win, [-22.7, NY1], [-22.7, NY0], 6.4, 12.0, h(44.0), h(50.0), 0.06, 0.8)

  // ---- low wings -----------------------------------------------------------------------------
  // the south hall, two storeys under a flat roof, square windows (tor)
  {
    const r = rect(-0.5, -15.4, FX, NY0)
    block(stone, flat, r, 0, h(45.9), 0.3)
    const { L, P } = onWall([-0.5, -15.4], [FX, -15.4])
    for (let s = 1.5; s + 2 < L; s += 3.6) for (const [z0, z1] of [[1.2, 3.2], [4.4, 6.4]]) win.quad(P(s, ground(s) + z0, 0.05), P(s + 2, ground(s) + z0, 0.05), P(s + 2, ground(s) + z1, 0.05), P(s, ground(s) + z1, 0.05))
    const e = onWall([FX, -15.4], [FX, NY0])
    for (const [z0, z1] of [[1.2, 3.2], [4.4, 6.4]]) win.quad(e.P(2, ground(FX) + z0, 0.05), e.P(6, ground(FX) + z0, 0.05), e.P(6, ground(FX) + z1, 0.05), e.P(2, ground(FX) + z1, 0.05))
    lancet(door, [FX, -15.4], [FX, NY0], 6.8, 7.8, ground(FX), ground(FX) + 2.0, 0.06, 0.6)
  }
  // the west block (flat, three storeys) and the low wings along Nelson
  block(stone, flat, rect(-22.6, -15.5, -0.5, NY0), 0, h(54.2), 0.3)
  {
    const { L, P } = onWall([-22.6, -15.5], [-0.5, -15.5])
    for (let s = 1.5; s + 2 < L; s += 3.6) for (const [z0, z1] of [[1.2, 3.4], [5.0, 7.4], [9.0, 11.6]]) win.quad(P(s, ground(-10) + z0, 0.05), P(s + 2, ground(-10) + z0, 0.05), P(s + 2, ground(-10) + z1, 0.05), P(s, ground(-10) + z1, 0.05))
  }
  block(stone, flat, rect(-22.6, NY1, 3.7, 17.9), 0, h(46.9), 0.3)
  {
    const { L, P } = onWall([3.7, 17.9], [-22.6, 17.9])
    for (let s = 1.5; s + 1.6 < L; s += 3.3) win.quad(P(s, ground(0) + 1.4, 0.05), P(s + 1.6, ground(0) + 1.4, 0.05), P(s + 1.6, ground(0) + 4.6, 0.05), P(s, ground(0) + 4.6, 0.05))
    lancet(door, [3.7, NY1], [3.7, 17.9], 2.4, 4.4, ground(3.7), ground(3.7) + 2.4, 0.06, 0.6)
  }

  // ---- the tower ---------------------------------------------------------------------------
  {
    const x0 = 18.5, y0 = 4.8, x1 = 25.5, y1 = 11.2, g = ground(22)
    const STAGE = h(61.0), PAR = h(62.6), PIN = h(67.2)
    const r = rect(x0, y0, x1, y1)
    block(stone, flat, r, 0, STAGE, 0)
    block(trim, trim, rect(x0 - 0.3, y0 - 0.3, x1 + 0.3, y1 + 0.3), STAGE - 0.5, STAGE, 0.15)
    // the pierced parapet: solid with an openwork band drawn as a dark-and-pale strip
    for (let i = 0; i < 4; i++) {
      const a = r[i], b = r[(i + 1) % 4], { L, P } = onWall(a, b)
      stone.quad(P(0, STAGE, 0.2), P(L, STAGE, 0.2), P(L, PAR, 0.2), P(0, PAR, 0.2))
      stone.quad(P(L, PAR, 0.2), P(0, PAR, 0.2), P(0, PAR, -0.2), P(L, PAR, -0.2))
      for (let s = 1.6; s + 0.5 < L - 1.4; s += 0.9) win.quad(P(s, STAGE + 0.35, 0.25), P(s + 0.45, STAGE + 0.35, 0.25), P(s + 0.45, PAR - 0.4, 0.25), P(s, PAR - 0.4, 0.25))
      // the belfry: a pair of tall lancets with louvres, a single lancet lower down
      const c = L / 2
      for (const s of [-1.05, 1.05]) {
        lancet(win, a, b, c + s - 0.65, c + s + 0.65, h(53.2), h(58.6), 0.06, 0.9)
        lancet(trim, a, b, c + s - 0.85, c + s + 0.85, h(53.0), h(58.6), 0.03, 0.9)
      }
      // a trim balcony band under the belfry (dr1)
      trim.quad(P(0.6, h(52.2), 0.12), P(L - 0.6, h(52.2), 0.12), P(L - 0.6, h(52.8), 0.12), P(0.6, h(52.8), 0.12))
      if (i !== 3) lancet(win, a, b, c - 0.45, c + 0.45, h(46.5), h(49.0))
    }
    // the tower door on Nelson (dr1)
    lancet(door, [x1, y1], [x0, y1], 2.5, 4.5, g, g + 2.6, 0.08, 0.6)
    lancet(trim, [x1, y1], [x0, y1], 2.2, 4.8, g, g + 2.6, 0.04, 0.6)
    // corner buttresses, stepped, to the parapet's corners
    for (const [x, y, d] of [[x1, y1, [0, 1]], [x1, y1, [1, 0]], [x0, y1, [0, 1]], [x1, y0, [1, 0]]] as [number, number, XY][]) {
      const xx = d[0] ? x : x + (x === x1 ? -0.6 : 0.6), yy = d[1] ? y : y + (y === y1 ? -0.6 : 0.6)
      buttress(xx, yy, d, 1.1, 1.2, h(51.0), g)
    }
    // short octagonal corner turrets to the lidar's top (jm, kl)
    for (const [x, y] of [[x0, y0], [x1, y0], [x1, y1], [x0, y1]]) {
      block(stone, null, circle(x, y, 0.8, 8, Math.PI / 8), STAGE - 1.0, PIN - 1.6, 0)
      block(trim, null, circle(x, y, 0.95, 8, Math.PI / 8), PIN - 1.6, PIN - 1.1, 0)
      spire(stone, circle(x, y, 0.85, 8, Math.PI / 8), PIN - 1.1, [x, y, PIN])
    }
  }

  const flood = (p: V3, n: V3) => (n[2] > 0.6 ? 0.1 : p[0] > 18 && (n[0] > 0.5 || n[1] > 0.5) ? 0.55 : 0.2)
  return [
    { part: stone, material: { ...finish('saw-granite', 0xc4c5c1), floodlight: flood } as MaterialSpec },
    { part: roof, material: finish('saw-roof', 0x8b7a72) as MaterialSpec },
    { part: win, material: PALETTE.window as MaterialSpec },
    { part: trim, material: PALETTE.trim as MaterialSpec },
    { part: door, material: finish('saw-oak', 0x7a5c44) as MaterialSpec },
    { part: flat, material: PALETTE.roof as MaterialSpec },
  ]
}

if (import.meta.main) {
  const parts = build().filter((x) => x.part.triangles > 0)
  const tris = parts.reduce((s, x) => s + x.part.triangles, 0)
  const glb = writeGlb("St. Andrew's-Wesley United Church", parts, { frame: 'Y up, -Z north, +X east; metres; ground anchor', anchor: [ANCHOR.lat, ANCHOR.lng], bearing: BEARING })
  if (tris > 5000 || glb.length > 250_000) throw new Error(`budget: ${tris} triangles / ${glb.length} bytes`)
  const out = new URL('../models/van-st-andrews-wesley.glb', import.meta.url).pathname
  await Bun.write(out, glb)
  console.log(`${out}: ${tris} triangles, ${glb.length} bytes`)
}
