/**
 * Diamond Head Lighthouse, Diamond Head Road, Honolulu (US Lighthouse
 * Service, 1917, replacing the 1899 tower; NRHP 80001282) — original
 * procedural geometry, CC0-1.0, no textures.
 * bun generators/hnl-diamond-head-lighthouse.ts   (writes the low and the detail GLB)
 *
 * Map frame: x, y, z up, metres, built turned to the tower: catalog bearing
 * 2.0 (the faces of the square shaft, per the OSM outline), model +y north,
 * the door on the north (road) face.
 * Anchor = the tower centre from the lidar, -157.8095433, 21.2557225: the
 * OSM outline way/1254582682 (4.9 x 4.6 m, centroid -157.809499,
 * 21.2557116) sits about 4.6 m east and 1.2 m south of the tower that the
 * lidar and the photos show; the neighbouring OSM buildings are offset the
 * same way, so this is an OSM placement error.
 *
 * What makes it recognisable: a slim white square concrete shaft tapering
 * upward, with a corbelled round gallery on top, a short white watch room,
 * a second gallery, the glazed lantern and the red dome with its ventilator
 * ball and weathervane, on the green slope under Diamond Head.
 *
 * Evidence
 * - OSM way/1254582682 "Diamond Head Lighthouse", man_made=lighthouse,
 *   height 17, ele 24.
 * - Lidar: USGS 3DEP USGS_LPC_HI_Oahu_2012_LAS_2015, 0.5 m grid. Ground
 *   round the tower 28.2 m above ground_min (the ground falls toward the
 *   sea to the south). Measured above that ground: the lower gallery ring
 *   12.6 m at about 2.7 m from the centre; the lantern and dome 18.4-18.9
 *   m; the weathervane tip 20.4 m.
 * - Published: 55 ft (16.8 m) tower; OSM height 17.
 * - Estimated from the photos against those heights: base 4.6 m square
 *   (OSM) tapering to 3.5 m at the top, the watch room (radius 1.55 m,
 *   12.3-15.2 m), upper gallery 15.2 m, lantern glazing 15.7-17.0 m, dome
 *   to 18.7 m, ball to 19.3 m; door and window sizes.
 * - Colours from the photos: white tower and watch room, grey gallery
 *   decks, dark railings, red dome and ball.
 *
 * Photos (all evidence):
 *  - Diamond Head Lighthouse - Oct 2015.jpg, Nesnad, CC BY 3.0
 *    https://commons.wikimedia.org/wiki/File:Diamond_Head_Lighthouse_-_Oct_2015.jpg
 *  - Diamond Head Lighthouse, Honolulu, USA-4Aug2009.jpg, hitachiota, CC BY 2.0
 *    https://commons.wikimedia.org/wiki/File:Diamond_Head_Lighthouse,_Honolulu,_USA-4Aug2009.jpg
 *  - Diamond Head Light.jpg, Reweaver33, CC BY-SA 4.0
 *    https://commons.wikimedia.org/wiki/File:Diamond_Head_Light.jpg
 *  - Diamond Head Lighthouse (2853612051) and (2853611809), Cliff from
 *    Arlington, Virginia, CC BY 2.0 (from the road, north)
 *    https://commons.wikimedia.org/wiki/File:Diamond_Head_Lighthouse_(2853612051).jpg
 *    https://commons.wikimedia.org/wiki/File:Diamond_Head_Lighthouse_(2853611809).jpg
 *  No look-only sources. No commercial imagery.
 *
 * Elevation: 0. The map puts y = 0 on the lowest ground under the small
 * footprint. The drawn terrain rises 1.6 m across the 4.8 m footprint
 * toward the road, while the lidar shows a level lawn round the tower, so
 * a 1.95 m white plinth fills up to the uphill ground and the door sits on
 * it; the downhill side shows the plinth.
 *
 * Low model: the tapering shaft with its door and windows, both galleries
 * with solid rail bands, the watch room, the lantern, dome, ball and vane.
 * Detail model adds: corbel brackets under the lower gallery, railings as
 * posts and rails, lantern astragals, watch-room windows, the lightning
 * rod and vane arms.
 *
 * Left out: the keeper's and guest houses, the garage and the flagpole
 * (separate OSM buildings; see the report).
 */
import { Part, writeGlb, type V3 } from './mesh'
import { PALETTE, finish } from './palette'
import { lathe } from './chi-aon-center'

const ID = 'hnl-diamond-head-lighthouse'
const ANCHOR: [number, number] = [21.2557225, -157.8095433]
const BEARING = 2.0

const B0 = 2.3, B1 = 1.75, SH = 12.0 // shaft half widths at foot and head, height
/** Plinth: the drawn terrain rises 1.6 m across the footprint toward the road (north); the
 * real lawn round the tower is level, so a plinth fills up to the uphill ground. */
const PL = 1.95
type M = { white: Part; grey: Part; dark: Part; red: Part; glass: Part; door: Part }

function face(p: Part, pts: V3[], n: V3) {
  let gx = 0, gy = 0, gz = 0
  for (let i = 0; i < pts.length; i++) {
    const a = pts[i], b = pts[(i + 1) % pts.length]
    gx += (a[1] - b[1]) * (a[2] + b[2]); gy += (a[2] - b[2]) * (a[0] + b[0]); gz += (a[0] - b[0]) * (a[1] + b[1])
  }
  const q = gx * n[0] + gy * n[1] + gz * n[2] >= 0 ? pts : [...pts].reverse()
  for (let i = 1; i < q.length - 1; i++) p.tri(q[0], q[i], q[i + 1])
}
function box(p: Part, x0: number, x1: number, y0: number, y1: number, z0: number, z1: number) {
  face(p, [[x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1]], [0, 0, 1])
  face(p, [[x0, y0, z0], [x1, y0, z0], [x1, y0, z1], [x0, y0, z1]], [0, -1, 0])
  face(p, [[x0, y1, z0], [x1, y1, z0], [x1, y1, z1], [x0, y1, z1]], [0, 1, 0])
  face(p, [[x0, y0, z0], [x0, y1, z0], [x0, y1, z1], [x0, y0, z1]], [-1, 0, 0])
  face(p, [[x1, y0, z0], [x1, y1, z0], [x1, y1, z1], [x1, y0, z1]], [1, 0, 0])
}
/** A ring band (open cylinder, both sides) for railings. */
function band(p: Part, r: number, z0: number, z1: number, seg: number) {
  for (let i = 0; i < seg; i++) {
    const a = (2 * Math.PI * i) / seg, b = (2 * Math.PI * (i + 1)) / seg
    const A0: V3 = [r * Math.cos(a), r * Math.sin(a), z0], B0: V3 = [r * Math.cos(b), r * Math.sin(b), z0]
    const A1: V3 = [A0[0], A0[1], z1], B1: V3 = [B0[0], B0[1], z1]
    const n: V3 = [Math.cos((a + b) / 2), Math.sin((a + b) / 2), 0]
    face(p, [A0, B0, B1, A1], n)
    face(p, [A0, B0, B1, A1], [-n[0], -n[1], 0])
  }
}
/** A point on the tapering shaft face: side s in {N,E,S,W}, along u in [-1,1]. */
const hw = (z: number) => B0 + ((B1 - B0) * z) / SH

function build(det: boolean): M {
  const m: M = { white: new Part(), grey: new Part(), dark: new Part(), red: new Part(), glass: new Part(), door: new Part() }
  const seg = det ? 24 : 12
  // plinth, then the shaft
  box(m.white, -B0 - 0.15, B0 + 0.15, -B0 - 0.15, B0 + 0.15, 0, PL)
  const c0: V3[] = [[-B0, -B0], [B0, -B0], [B0, B0], [-B0, B0]].map(([x, y]) => [x * hw(PL) / B0, y * hw(PL) / B0, PL] as V3)
  const c1: V3[] = [[-B1, -B1, SH], [B1, -B1, SH], [B1, B1, SH], [-B1, B1, SH]]
  for (let i = 0; i < 4; i++) {
    const j = (i + 1) % 4
    const n: V3 = [[0, -1, 0.05], [1, 0, 0.05], [0, 1, 0.05], [-1, 0, 0.05]][i] as V3
    face(m.white, [c0[i], c0[j], c1[j], c1[i]], n)
  }
  // door (north) and windows: north and south faces at 4.2 and 8.2 m, east and west at 6.2
  const onFace = (side: number, u0: number, u1: number, z0: number, z1: number, p: Part) => {
    const o = 0.04
    const P = (u: number, z: number): V3 => {
      const h = hw(z) + o
      return side === 0 ? [u, h, z] : side === 1 ? [h, -u, z] : side === 2 ? [-u, -h, z] : [-h, u, z]
    }
    const n: V3 = [[0, 1, 0], [1, 0, 0], [0, -1, 0], [-1, 0, 0]][side] as V3
    face(p, [P(u0, z0), P(u1, z0), P(u1, z1), P(u0, z1)], n)
  }
  onFace(0, -0.6, 0.6, PL, PL + 2.1, m.door)
  for (const [side, z] of [[0, 4.6], [0, 8.4], [2, 4.6], [2, 8.4], [1, 6.4], [3, 6.4], [2, 10.6]] as [number, number][]) onFace(side, -0.35, 0.35, z, z + 1.0, m.glass)
  // lower gallery: a grey deck on a shallow corbel, with a railing
  lathe(m.white, 0, 0, [[B1 * 1.15, SH - 0.5], [2.45, SH - 0.05]], seg)
  lathe(m.grey, 0, 0, [[2.45, SH - 0.05], [2.6, SH], [2.6, SH + 0.3], [0, SH + 0.3]], seg)
  if (det) for (let i = 0; i < 12; i++) {
    const a = (2 * Math.PI * (i + 0.5)) / 12, r = 2.05
    box(m.white, r * Math.cos(a) - 0.12, r * Math.cos(a) + 0.12, r * Math.sin(a) - 0.12, r * Math.sin(a) + 0.12, SH - 0.9, SH - 0.1)
  }
  rail(m, 2.5, SH + 0.3, 1.0, det)
  // watch room with its small windows, upper gallery
  const WR = 1.55, W0 = SH + 0.3, W1 = 15.2
  lathe(m.white, 0, 0, [[WR, W0], [WR, W1]], seg)
  for (let i = 0; i < 4; i++) {
    const a = (Math.PI / 2) * i + Math.PI / 4
    const P = (da: number, z: number): V3 => [(WR + 0.03) * Math.cos(a + da), (WR + 0.03) * Math.sin(a + da), z]
    face(m.glass, [P(-0.2, 13.4), P(0.2, 13.4), P(0.2, 14.4), P(-0.2, 14.4)], [Math.cos(a), Math.sin(a), 0])
  }
  lathe(m.grey, 0, 0, [[WR, W1 - 0.1], [1.95, W1], [1.95, W1 + 0.22], [0, W1 + 0.22]], seg)
  rail(m, 1.9, W1 + 0.22, 0.9, det)
  // lantern
  const ls = det ? 10 : 8, L0 = W1 + 0.22, LG = L0 + 0.3, L1 = 17.0
  lathe(m.white, 0, 0, [[1.45, L0], [1.45, LG]], ls)
  lathe(m.glass, 0, 0, [[1.45, LG], [1.45, L1]], ls)
  if (det) for (let i = 0; i < ls; i++) {
    const a = (2 * Math.PI * i) / ls
    box(m.dark, 1.47 * Math.cos(a) - 0.05, 1.47 * Math.cos(a) + 0.05, 1.47 * Math.sin(a) - 0.05, 1.47 * Math.sin(a) + 0.05, LG, L1)
  }
  // dome, ball, vane
  lathe(m.red, 0, 0, [[1.62, L1], [1.58, L1 + 0.3], [1.3, 17.95], [0.75, 18.45], [0.25, 18.7]], seg)
  lathe(m.red, 0, 0, [[0.01, 18.65], [0.3, 18.8], [0.33, 19.0], [0.3, 19.2], [0.01, 19.35]], det ? 10 : 6)
  lathe(m.dark, 0, 0, [[0.04, 19.3], [0.03, 20.4]], 4)
  if (det) {
    box(m.dark, -0.5, 0.5, -0.02, 0.02, 19.75, 19.8)
    box(m.dark, -0.02, 0.02, -0.5, 0.5, 19.75, 19.8)
    face(m.dark, [[0, 0, 20.0], [0.7, 0, 20.0], [0.7, 0, 20.3], [0, 0, 20.3]], [0, 1, 0])
    face(m.dark, [[0, 0, 20.0], [0.7, 0, 20.0], [0.7, 0, 20.3], [0, 0, 20.3]], [0, -1, 0])
  }
  return m
}
function rail(m: M, r: number, z: number, h: number, det: boolean) {
  if (!det) { band(m.dark, r, z + h - 0.12, z + h, 12); band(m.dark, r, z + 0.3, z + 0.36, 12); return }
  band(m.dark, r, z + h - 0.06, z + h, 20)
  band(m.dark, r, z + h * 0.5 - 0.03, z + h * 0.5 + 0.03, 20)
  for (let i = 0; i < 20; i++) {
    const a = (2 * Math.PI * i) / 20
    box(m.dark, r * Math.cos(a) - 0.03, r * Math.cos(a) + 0.03, r * Math.sin(a) - 0.03, r * Math.sin(a) + 0.03, z, z + h)
  }
}

const MAXH = 20.4
function save(det: boolean) {
  const m = build(det)
  const parts = [
    { part: m.white, material: { ...finish('tower-white', 0xf3f1eb), floodlight: (p: V3, n: V3) => (n[2] > 0.8 ? 0.1 : 0.55) } },
    { part: m.grey, material: finish('gallery-grey', 0x8d9599) },
    { part: m.dark, material: finish('rail-dark', 0x3c4044) },
    { part: m.red, material: finish('dome-red', 0xc0302b) },
    { part: m.glass, material: PALETTE.window },
    { part: m.door, material: { ...PALETTE.entrance, color: 0x6a5a4a } },
  ].filter((x) => x.part.triangles > 0)
  const triangles = parts.reduce((s, x) => s + x.part.triangles, 0)
  const glb = writeGlb('Diamond Head Lighthouse', parts, {
    license: 'CC0-1.0', frame: 'Y up, -Z north, +X east; metres; ground anchor', anchor: ANCHOR, bearing: BEARING, height: MAXH,
  })
  const [maxT, maxB] = det ? [40000, 1_500_000] : [5000, 250_000]
  if (triangles > maxT || glb.length > maxB) throw new Error(`${ID}${det ? ' detail' : ''}: budget exceeded: ${triangles} triangles / ${glb.length} bytes`)
  const out = new URL(`../models/${ID}${det ? '.detail' : ''}.glb`, import.meta.url).pathname
  Bun.write(out, glb)
  console.log(`${out}: ${triangles} triangles, ${glb.length} bytes`)
}
if (import.meta.main) { save(false); save(true) }
