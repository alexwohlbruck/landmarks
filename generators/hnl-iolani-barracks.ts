/**
 * ʻIolani Barracks (Hale Koa), ʻIolani Palace grounds, Honolulu (Theodore
 * Heuck, 1870; moved here stone by stone in 1965) — original procedural
 * geometry, CC0-1.0, no textures.
 * bun generators/hnl-iolani-barracks.ts   (writes the low and the detail GLB)
 *
 * Map frame: x, y, z up, metres, catalog bearing 50.5: the building's own
 * grid, model +y about NE, +x about SE. Anchor = the middle of the
 * building as the lidar shows it: -157.858893, 21.307515.
 *
 * What makes it recognisable: a one-storey hollow rectangle of pale
 * coral-stone blocks round a courtyard, every wall topped by a crenellated
 * parapet that hides a low grey roof; a square crenellated tower at each
 * corner, a little higher than the ranges, and in the middle of each short
 * front a taller crenellated tower, the gate tower with a round-arched
 * carriage entrance; cross-shaped marks in the towers; plain square-headed
 * windows with dark shutters.
 *
 * Evidence
 * - OSM: the multipolygon relation/14866395 (building=barracks, height
 *   13), outer way/288604718 (about 31 x 31 m) and the courtyard
 *   way/1111859410. The outer ring is drawn too large and about 7 m west
 *   of the lidar; the building is placed from the lidar.
 * - Lidar: USGS 3DEP USGS_LPC_HI_Oahu_2012_LAS_2015, 0.5 m grid, read in
 *   the model frame: the building 26 x 31 m; the ranges 5-7 m high; the
 *   corner towers about 8 m; a taller tower 10-12 m in the middle of each
 *   short side (x about 0, y -13 and +15); the courtyard 1-4 m (trees).
 *   The trees along the north-west side hide that wall in the lidar.
 * - Estimated from the photos against those heights: (scaled from the
 *   straight-on front photo, the front 26 m wide) the walls 4.1 m to the
 *   string course, the parapet 0.4 m with merlons 0.4 m high and about
 *   0.6 m wide; the corner towers 5 m square to 7.7 m; the middle towers
 *   4.9 m wide, nearly flush, to 10.4 m; the ranges 6.5 m deep under grey gabled roofs on
 *   the long ranges whose ridge (5.6 m) shows above the outer parapet
 *   (flat behind the parapet on the short ranges), with plain eaves on
 *   the courtyard side; windows
 *   about 1.0 x 1.8 m from 0.9 m, 3 m apart; the gate arch 2.6 m wide and
 *   2.9 m high.
 * - Colours from the photos: pale buff coral block, slightly paler trim,
 *   grey roof, dark green-black shutters and doors.
 *
 * Photos (all evidence):
 *  - Iolani Barracks - Honolulu 01.jpg, Farragutful, CC BY-SA 4.0
 *    https://commons.wikimedia.org/wiki/File:Iolani_Barracks_-_Honolulu_01.jpg
 *  - Iolani Barracks - Honolulu 02.jpg, Farragutful, CC BY-SA 4.0
 *    https://commons.wikimedia.org/wiki/File:Iolani_Barracks_-_Honolulu_02.jpg
 *  - ’Iolani Barracks, King Street, Honolulu, HI.jpg, w_lemay, CC BY-SA 2.0
 *    https://commons.wikimedia.org/wiki/File:%E2%80%99Iolani_Barracks,_King_Street,_Honolulu,_HI.jpg
 *  - Iolani Barracks (23689324596).jpg, Daniel Ramirez, CC BY 2.0
 *    https://commons.wikimedia.org/wiki/File:Iolani_Barracks_(23689324596).jpg
 *  No look-only sources. No commercial imagery.
 *
 * Elevation 0; the drawn ground varies about 0.6 m under the building and
 * the walls run down to its lowest point.
 *
 * Low model: the four ranges with their parapets and merlons, the roofs,
 * the corner towers, the two middle towers, the gate arch, the windows.
 * Detail model adds: the stone crosses on the towers, the string course
 * and base course, window sills and lintels, tower windows, the doors
 * into the courtyard.
 *
 * Left out: the courtyard's trees and paving, the lawns and palms.
 */
import { Part, writeGlb, type V3 } from './mesh'
import { PALETTE, finish } from './palette'

const ID = 'hnl-iolani-barracks'
const ANCHOR: [number, number] = [21.307515, -157.858893]
const BEARING = 50.5

type M = { stone: Part; trim: Part; roof: Part; glass: Part; dark: Part }

const HX = 13, HY = 15.5, DEPTH = 6.5, WALL = 4.1, PAR = 0.4
const CT = 5.0, CTH = 7.3, GW = 2.45, GH = 10.0, GP = 0.15
const MER = 0.4

function face(p: Part, pts: V3[], n: V3) {
  let gx = 0, gy = 0, gz = 0
  for (let i = 0; i < pts.length; i++) {
    const a = pts[i], b = pts[(i + 1) % pts.length]
    gx += (a[1] - b[1]) * (a[2] + b[2]); gy += (a[2] - b[2]) * (a[0] + b[0]); gz += (a[0] - b[0]) * (a[1] + b[1])
  }
  const q = gx * n[0] + gy * n[1] + gz * n[2] >= 0 ? pts : [...pts].reverse()
  for (let i = 1; i < q.length - 1; i++) p.tri(q[0], q[i], q[i + 1])
}
function box(p: Part, x0: number, x1: number, y0: number, y1: number, z0: number, z1: number, skip = 'b') {
  if (!skip.includes('t')) face(p, [[x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1]], [0, 0, 1])
  if (!skip.includes('b')) face(p, [[x0, y0, z0], [x1, y0, z0], [x1, y1, z0], [x0, y1, z0]], [0, 0, -1])
  if (!skip.includes('s')) face(p, [[x0, y0, z0], [x1, y0, z0], [x1, y0, z1], [x0, y0, z1]], [0, -1, 0])
  if (!skip.includes('n')) face(p, [[x0, y1, z0], [x1, y1, z0], [x1, y1, z1], [x0, y1, z1]], [0, 1, 0])
  if (!skip.includes('w')) face(p, [[x0, y0, z0], [x0, y1, z0], [x0, y1, z1], [x0, y0, z1]], [-1, 0, 0])
  if (!skip.includes('e')) face(p, [[x1, y0, z0], [x1, y1, z0], [x1, y1, z1], [x1, y0, z1]], [1, 0, 0])
}
/** Merlons along an axis-aligned parapet line from (x0,y0) to (x1,y1), wall thickness t, on top at z. */
function merlons(p: Part, x0: number, y0: number, x1: number, y1: number, t: number, z: number, step: number) {
  const L = Math.hypot(x1 - x0, y1 - y0), n = Math.max(2, Math.round(L / step)), w = Math.min(0.65, (L / n) * 0.5)
  for (let i = 0; i <= n; i++) {
    const u = Math.min(Math.max((L * i) / n, w / 2), L - w / 2)
    const cx = x0 + ((x1 - x0) * u) / L, cy = y0 + ((y1 - y0) * u) / L
    if (x0 === x1) box(p, cx - t / 2, cx + t / 2, cy - w / 2, cy + w / 2, z, z + MER)
    else box(p, cx - w / 2, cx + w / 2, cy - t / 2, cy + t / 2, z, z + MER)
  }
}
/** A crenellated block: walls, parapet top, merlons all round. */
function crenBlock(m: M, x0: number, x1: number, y0: number, y1: number, z1: number, step: number) {
  box(m.stone, x0, x1, y0, y1, 0, z1)
  const t = 0.45
  merlons(m.stone, x0 + t / 2, y0 + t / 2, x1 - t / 2, y0 + t / 2, t, z1, step)
  merlons(m.stone, x0 + t / 2, y1 - t / 2, x1 - t / 2, y1 - t / 2, t, z1, step)
  merlons(m.stone, x0 + t / 2, y0 + t / 2, x0 + t / 2, y1 - t / 2, t, z1, step)
  merlons(m.stone, x1 - t / 2, y0 + t / 2, x1 - t / 2, y1 - t / 2, t, z1, step)
}
/** A window or opening on an axis-aligned wall; out is the outward sign, along the wall at u. */
function win(p: Part, axis: 'x' | 'y', at: number, out: number, u: number, w: number, z0: number, z1: number, arch = 0) {
  const d = out * 0.05
  const P = (s: number, z: number): V3 => (axis === 'y' ? [u + s, at + d, z] : [at + d, u + s, z])
  const n: V3 = axis === 'y' ? [0, out, 0] : [out, 0, 0]
  const r = w / 2, spring = arch ? z1 - r : z1
  face(p, [P(-r, z0), P(r, z0), P(r, spring), P(-r, spring)], n)
  if (arch) for (let i = 0; i < arch; i++) {
    const a0 = (Math.PI * i) / arch, a1 = (Math.PI * (i + 1)) / arch
    face(p, [P(0, spring), P(r * Math.cos(a0), spring + r * Math.sin(a0)), P(r * Math.cos(a1), spring + r * Math.sin(a1))], n)
  }
}

function build(det: boolean): M {
  const m: M = { stone: new Part(), trim: new Part(), roof: new Part(), glass: new Part(), dark: new Part() }
  const step = det ? 1.2 : 1.6
  const IX = HX - DEPTH, IY = HY - DEPTH

  // ---- the four ranges: outer and courtyard walls, parapets, low roofs behind them
  const outer: [number, number][] = [[-HX, -HY], [HX, -HY], [HX, HY], [-HX, HY]]
  for (let i = 0; i < 4; i++) {
    const a = outer[i], b = outer[(i + 1) % 4]
    face(m.stone, [[a[0], a[1], 0], [b[0], b[1], 0], [b[0], b[1], WALL + PAR], [a[0], a[1], WALL + PAR]], [b[1] - a[1], a[0] - b[0], 0])
  }
  const inner: [number, number][] = [[-IX, -IY], [-IX, IY], [IX, IY], [IX, -IY]]
  for (let i = 0; i < 4; i++) {
    const a = inner[i], b = inner[(i + 1) % 4]
    face(m.stone, [[a[0], a[1], 0], [b[0], b[1], 0], [b[0], b[1], WALL - 0.4], [a[0], a[1], WALL - 0.4]], [b[1] - a[1], a[0] - b[0], 0])
  }
  // the parapet tops as a ring, 0.45 m thick on both faces, and the roof between
  const t = 0.45
  for (const [x0, x1, y0, y1] of [[-HX, HX, -HY, -HY + t], [-HX, HX, HY - t, HY], [-HX, -HX + t, -HY, HY], [HX - t, HX, -HY, HY]]) {
    face(m.stone, [[x0, y0, WALL + PAR], [x1, y0, WALL + PAR], [x1, y1, WALL + PAR], [x0, y1, WALL + PAR]], [0, 0, 1])
  }
  // merlons on the outer and courtyard parapets
  merlons(m.stone, -HX, -HY + t / 2, HX, -HY + t / 2, t, WALL + PAR, step)
  merlons(m.stone, -HX, HY - t / 2, HX, HY - t / 2, t, WALL + PAR, step)
  merlons(m.stone, -HX + t / 2, -HY, -HX + t / 2, HY, t, WALL + PAR, step)
  merlons(m.stone, HX - t / 2, -HY, HX - t / 2, HY, t, WALL + PAR, step)
  // the roofs: a gable over each range, rising behind the outer parapet to a ridge
  // along the range's middle, then down to plain eaves over the courtyard walls
  const zr = WALL - 0.4, zp = WALL + 1.5
  const ridge = (x0: number, x1: number, y0: number, y1: number, alongY: boolean) => {
    if (alongY) {
      const xc = (x0 + x1) / 2
      face(m.roof, [[x0, y0, zr], [x0, y1, zr], [xc, y1, zp], [xc, y0, zp]], [-1, 0, 2])
      face(m.roof, [[x1, y0, zr], [xc, y0, zp], [xc, y1, zp], [x1, y1, zr]], [1, 0, 2])
    } else {
      const yc = (y0 + y1) / 2
      face(m.roof, [[x0, y0, zr], [x1, y0, zr], [x1, yc, zp], [x0, yc, zp]], [0, -1, 2])
      face(m.roof, [[x0, y1, zr], [x0, yc, zp], [x1, yc, zp], [x1, y1, zr]], [0, 1, 2])
    }
  }
  // the short ranges have flat roofs hidden by their parapets (the front photo shows sky over them)
  for (const [y0, y1] of [[-HY + t, -IY + 0.5], [IY - 0.5, HY - t]]) face(m.roof, [[-HX + t, y0, WALL], [HX - t, y0, WALL], [HX - t, y1, WALL], [-HX + t, y1, WALL]], [0, 0, 1])
  ridge(-HX + t, -IX + 0.5, -HY + CT, HY - CT, true)
  ridge(IX - 0.5, HX - t, -HY + CT, HY - CT, true)
  // the gable ends against the short ranges
  for (const [x0, x1] of [[-HX + t, -IX + 0.5], [IX - 0.5, HX - t]]) for (const y of [-HY + CT, HY - CT]) {
    face(m.stone, [[x0, y, zr], [x1, y, zr], [(x0 + x1) / 2, y, zp]], [0, y < 0 ? -1 : 1, 0])
  }
  // the soffit over the courtyard walls
  for (const [x0, x1, y0, y1] of [[-IX, IX, -IY, -IY + 0.5], [-IX, IX, IY - 0.5, IY], [-IX, -IX + 0.5, -IY, IY], [IX - 0.5, IX, -IY, IY]]) face(m.stone, [[x0, y0, zr], [x1, y0, zr], [x1, y1, zr], [x0, y1, zr]], [0, 0, -1])

  // ---- corner towers
  for (const sx of [-1, 1]) for (const sy of [-1, 1]) {
    const x0 = sx < 0 ? -HX - 0.3 : HX - CT, x1 = sx < 0 ? -HX + CT : HX + 0.3
    const y0 = sy < 0 ? -HY - 0.3 : HY - CT, y1 = sy < 0 ? -HY + CT : HY + 0.3
    crenBlock(m, x0, x1, y0, y1, CTH, det ? 1.0 : 1.4)
    if (det) {
      const cx = (x0 + x1) / 2, cy = (y0 + y1) / 2
      cross(m, 'y', sy < 0 ? y0 : y1, sy, cx, CTH - 1.5)
      cross(m, 'x', sx < 0 ? x0 : x1, sx, cy, CTH - 1.5)
    }
  }

  // ---- middle towers on the short fronts; the gate on the -y front
  for (const sy of [-1, 1]) {
    const y0 = sy < 0 ? -HY - GP : HY - DEPTH, y1 = sy < 0 ? -HY + DEPTH : HY + GP
    crenBlock(m, -GW, GW, y0, y1, GH, det ? 1.0 : 1.4)
    const fy = sy < 0 ? y0 : y1
    win(m.dark, 'y', fy, sy, 0, 2.6, 0, 2.9, det ? 6 : 3)
    win(m.glass, 'y', fy, sy, 0, 1.0, 4.2, 5.9)
    if (det) {
      cross(m, 'y', fy, sy, 0, 7.9)
      face(m.trim, [[-1.5, fy + sy * 0.08, 2.9], [1.5, fy + sy * 0.08, 2.9], [1.5, fy + sy * 0.08, 3.3], [-1.5, fy + sy * 0.08, 3.3]], [0, sy, 0])
      for (const sx of [-1, 1]) cross(m, 'x', sx * GW, sx, (y0 + y1) / 2 + sy * 1.5, 7.9)
      // the arch through to the courtyard
      win(m.dark, 'y', sy < 0 ? -IY : IY, -sy, 0, 2.6, 0, 2.9, 6)
    }
  }

  // ---- windows on the outer walls
  for (const [axis, at, out, u0, u1] of [['y', -HY, -1, -HX + CT, HX - CT], ['y', HY, 1, -HX + CT, HX - CT], ['x', -HX, -1, -HY + CT, HY - CT], ['x', HX, 1, -HY + CT, HY - CT]] as const) {
    const L = u1 - u0, n = Math.round(L / 3)
    for (let i = 0; i < n; i++) {
      const u = u0 + (L * (i + 0.5)) / n
      if (axis === 'y' && Math.abs(u) < GW + 0.8) continue
      win(m.glass, axis, at, out, u, 1.0, 0.9, 2.7)
      if (det) {
        win(m.trim, axis, at + out * 0.02, out, u, 1.3, 0.75, 0.9)
        win(m.trim, axis, at + out * 0.02, out, u, 1.3, 2.7, 3.0)
      }
    }
  }
  // corner towers' own windows
  for (const sx of [-1, 1]) for (const sy of [-1, 1]) {
    const cx = sx * (HX - CT / 2 + 0.15), cy = sy * (HY - CT / 2 + 0.15)
    win(m.glass, 'y', sy * (HY + 0.3), sy, cx, 1.0, 0.9, 2.7)
    win(m.glass, 'x', sx * (HX + 0.3), sx, cy, 1.0, 0.9, 2.7)
  }
  if (det) {
    // base course and string course round the outside
    for (const [z0, z1] of [[0, 0.6], [WALL - 0.05, WALL + 0.15]]) {
      const P: [number, number][] = [[-HX - 0.06, -HY - 0.06], [HX + 0.06, -HY - 0.06], [HX + 0.06, HY + 0.06], [-HX - 0.06, HY + 0.06]]
      for (let i = 0; i < 4; i++) {
        const a = P[i], b = P[(i + 1) % 4]
        face(m.trim, [[a[0], a[1], z0], [b[0], b[1], z0], [b[0], b[1], z1], [a[0], a[1], z1]], [b[1] - a[1], a[0] - b[0], 0])
      }
    }
    // doors and windows on the courtyard side
    for (const sx of [-1, 1]) for (let y = -IY + 2; y < IY - 1; y += 3.2) win(m.glass, 'x', sx * IX, -sx, y, 1.0, y % 6.4 < 3.2 ? 0.2 : 0.9, 2.7)
    for (const sy of [-1, 1]) for (const x of [-4.5, 4.5]) win(m.glass, 'y', sy * IY, -sy, x, 1.0, 0.9, 2.7)
  }
  return m
}

/** A cross-shaped stone mark on a wall. */
function cross(m: M, axis: 'x' | 'y', at: number, out: number, u: number, z: number) {
  const d = out * 0.07
  const P = (s: number, h: number): V3 => (axis === 'y' ? [u + s, at + d, z + h] : [at + d, u + s, z + h])
  const n: V3 = axis === 'y' ? [0, out, 0] : [out, 0, 0]
  face(m.trim, [P(-0.12, -0.6), P(0.12, -0.6), P(0.12, 0.6), P(-0.12, 0.6)], n)
  face(m.trim, [P(-0.55, -0.12), P(0.55, -0.12), P(0.55, 0.12), P(-0.55, 0.12)], n)
}

const MAXH = GH + MER
function save(det: boolean) {
  const m = build(det)
  const parts = [
    { part: m.stone, material: finish('coral-block', 0xd8d0b4) },
    { part: m.trim, material: finish('trim-pale', 0xebe5d2) },
    { part: m.roof, material: finish('roof-grey', 0x9ea5ab) },
    { part: m.glass, material: PALETTE.window },
    { part: m.dark, material: finish('door-dark', 0x2f3330) },
  ].filter((x) => x.part.triangles > 0)
  const triangles = parts.reduce((s, x) => s + x.part.triangles, 0)
  const glb = writeGlb('ʻIolani Barracks', parts, {
    license: 'CC0-1.0', frame: 'Y up, -Z north, +X east; metres; ground anchor', anchor: ANCHOR, bearing: BEARING, height: MAXH,
  })
  const [maxT, maxB] = det ? [40000, 1_500_000] : [5000, 250_000]
  if (triangles > maxT || glb.length > maxB) throw new Error(`${ID}${det ? ' detail' : ''}: budget exceeded: ${triangles} triangles / ${glb.length} bytes`)
  const out = new URL(`../models/${ID}${det ? '.detail' : ''}.glb`, import.meta.url).pathname
  Bun.write(out, glb)
  console.log(`${out}: ${triangles} triangles, ${glb.length} bytes`)
}
if (import.meta.main) { save(false); save(true) }
