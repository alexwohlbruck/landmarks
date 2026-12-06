/**
 * Makapuʻu Point Lighthouse, Makapuʻu Point, Oʻahu (US Lighthouse Service,
 * 1909; its hyperradiant Fresnel lens is the largest in the United States;
 * NRHP 77000447) — original procedural geometry, CC0-1.0, no textures.
 * bun generators/hnl-makapuu-lighthouse.ts   (writes the low and the detail GLB)
 *
 * Map frame: x, y, z up, metres, catalog bearing 0 (model +y north). The
 * door faces the stair down from the trail, to the west.
 * Anchor = the tower centre from the lidar, -157.6497399, 21.3099015, about
 * 2 m east of the centroid of the OSM outline way/158322483 (40 m²).
 *
 * What makes it recognisable: a short, stout white cylinder on a ledge
 * high on the sea cliff, carrying a lantern almost as tall as itself — the
 * glazing shows the huge lens inside — under a red conical roof with a red
 * ventilator ball; a grey gallery round the lantern foot and a grey
 * concrete apron round the tower.
 *
 * Evidence
 * - OSM way/158322483 "Makapu'u Point Lighthouse", building=lighthouse,
 *   ele 60 (the light is charted 420 ft above the sea).
 * - Lidar: USGS 3DEP USGS_LPC_HI_Oahu_2012_LAS_2015, 0.5 m grid. The apron
 *   is level at 32.1 m above ground_min out to about 7 m from the tower;
 *   the ground falls away north and east and rises to the cliff on the
 *   west. Measured above the apron: the gallery ring 6.0 m at about 2.9 m
 *   from the centre; lantern roof 11-12 m; ventilator tip 13.7 m.
 * - Published: 46 ft (14 m) tower.
 * - Estimated from the photos against those heights: tower radius 2.3 m,
 *   the lantern base 6.3-6.9 m, glazing 6.9-10.4 m (radius 2.15 m, twelve
 *   sides, diagonal astragals), the roof cone from 2.55 m radius at 10.4 m
 *   to the ball at 12.4-13.2 m, finial to 13.9 m; apron radius 4.6 m.
 * - Colours from the photos: white tower, grey gallery, lantern base and
 *   apron, red roof and ball, dark lantern frame.
 *
 * Photos (all evidence):
 *  - Makapuu Point Lighthouse - Hawaii (6748327465), (6748333565) and
 *    (6748330163), Pete Markham, CC BY-SA 2.0
 *    https://commons.wikimedia.org/wiki/File:Makapuu_Point_Lighthouse_-_Hawaii_(6748327465).jpg
 *    https://commons.wikimedia.org/wiki/File:Makapuu_Point_Lighthouse_(6748333565).jpg
 *  - Makapu Point Lighthouse, Waimanalo (503362) (17797152613), Robert
 *    Linsdell, CC BY 2.0 (profile against the sky)
 *    https://commons.wikimedia.org/wiki/File:Makapu_Point_Lighthouse,_Waimanalo_(503362)_(17797152613).jpg
 *  - U.S. Coast Guard Makapuu Point Light.jpg, Asreger, CC BY-SA 4.0
 *    https://commons.wikimedia.org/wiki/File:U.S._Coast_Guard_Makapuu_Point_Light.jpg
 *  No look-only sources. No commercial imagery.
 *
 * Elevation and the cliff: elevation 0. The drawn terrain (Mapterhorn
 * z15) has no ledge here: it is a smooth slope falling about 0.73 m per
 * metre to the south-east, about 9.8 m across the 7x7 grid round the
 * tower, where the lidar shows a level apron 7 m wide with the ground
 * falling 2-6 m beyond it. Built as the evidence shows, the apron would sit
 * up to 6 m under the drawn slope on its uphill side. So the model carries
 * the ledge itself: a rock-coloured plinth of the apron's size runs from
 * the lowest drawn ground under it (y = 0, on the downhill side) up 5.7 m
 * to the apron, which then meets the drawn slope on the uphill side. The
 * tower and lantern above the apron are true to the lidar and photos.
 *
 * Low model: the ledge plinth, apron, tower with door and window, gallery with a rail band,
 * lantern base and glazing with mullions, roof, ball and finial, the lens
 * as a dark-glass core in the glazing.
 * Detail model adds: railing posts and rails, diagonal astragals, the lens
 * as a stack of rings, roof seams, the apron's edge railing.
 *
 * Left out: the trail fence above the ledge, the stair, the cliff.
 */
import { Part, writeGlb, type V3 } from './mesh'
import { PALETTE, finish } from './palette'
import { lathe } from './chi-aon-center'

const ID = 'hnl-makapuu-lighthouse'
const ANCHOR: [number, number] = [21.3099015, -157.6497399]
const BEARING = 0

const TR = 2.3, TH = 5.8 // tower radius, height
const GR = 2.95, G1 = 6.25 // gallery radius, deck top
const LR = 2.15, LB = 6.9, LT = 10.4 // lantern radius, glazing base, top
/** Apron radius and its height over the lowest drawn ground (see the header). */
const AR = 4.0, LEDGE = 5.7

type M = { white: Part; grey: Part; dark: Part; red: Part; glass: Part; rock: Part }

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
function band(p: Part, r: number, z0: number, z1: number, seg: number) {
  for (let i = 0; i < seg; i++) {
    const a = (2 * Math.PI * i) / seg, b = (2 * Math.PI * (i + 1)) / seg
    const A0: V3 = [r * Math.cos(a), r * Math.sin(a), z0], B0: V3 = [r * Math.cos(b), r * Math.sin(b), z0]
    const n: V3 = [Math.cos((a + b) / 2), Math.sin((a + b) / 2), 0]
    const q: V3[] = [A0, B0, [B0[0], B0[1], z1], [A0[0], A0[1], z1]]
    face(p, q, n); face(p, q, [-n[0], -n[1], 0])
  }
}
function rail(p: Part, r: number, z: number, h: number, det: boolean, n = 20) {
  band(p, r, z + h - (det ? 0.06 : 0.1), z + h, det ? n : 12)
  if (!det) return
  band(p, r, z + h * 0.5 - 0.03, z + h * 0.5 + 0.03, n)
  for (let i = 0; i < n; i++) {
    const a = (2 * Math.PI * i) / n
    box(p, r * Math.cos(a) - 0.03, r * Math.cos(a) + 0.03, r * Math.sin(a) - 0.03, r * Math.sin(a) + 0.03, z, z + h)
  }
}

function build(det: boolean): M {
  const m: M = { white: new Part(), grey: new Part(), dark: new Part(), red: new Part(), glass: new Part(), rock: new Part() }
  const seg = det ? 28 : 14
  // the ledge: the drawn terrain has no ledge here (see the header), so a
  // rock plinth runs from the lowest drawn ground up to the apron
  {
    const n = det ? 14 : 9
    const rr = (i: number) => 1 + 0.04 * Math.sin(i * 2.3) + 0.03 * Math.cos(i * 4.1)
    const top: V3[] = [], bot: V3[] = []
    for (let i = 0; i < n; i++) {
      const a = (2 * Math.PI * i) / n
      top.push([AR * Math.cos(a), AR * Math.sin(a), LEDGE])
      bot.push([(AR + 0.35) * rr(i) * Math.cos(a), (AR + 0.35) * rr(i) * Math.sin(a), 0])
    }
    for (let i = 0; i < n; i++) {
      const j = (i + 1) % n, am = (2 * Math.PI * (i + 0.5)) / n
      face(m.rock, [bot[i], bot[j], top[j], top[i]], [Math.cos(am), Math.sin(am), 0.3])
    }
  }
  // the apron
  lathe(m.grey, 0, 0, [[AR, LEDGE], [AR, LEDGE + 0.25], [0, LEDGE + 0.25]], seg)
  if (det) rail(m.white, AR - 0.15, LEDGE + 0.25, 0.9, det, 28)
  // everything above stands on the apron
  const Z = LEDGE
  const lathe2 = (p: Part, prof: [number, number][], sg: number) => lathe(p, 0, 0, prof.map(([r, z]) => [r, z + Z] as [number, number]), sg)
  // the tower, with a slight batter
  lathe2(m.white, [[TR + 0.1, 0.25], [TR, TH]], seg)
  // door to the west, a window over it and one to the east
  const onT = (a: number, w: number, z0: number, z1: number, p: Part) => {
    const r = TR + 0.06, da = w / 2 / r
    const P = (t: number, z: number): V3 => [r * Math.cos(a + t), r * Math.sin(a + t), z]
    face(p, [P(-da, z0), P(da, z0), P(da, z1), P(-da, z1)], [Math.cos(a), Math.sin(a), 0])
  }
  onT(Math.PI, 0.9, Z + 0.25, Z + 2.3, m.grey)
  onT(Math.PI, 0.6, Z + 3.4, Z + 4.4, m.glass)
  onT(0, 0.6, Z + 3.4, Z + 4.4, m.glass)
  // gallery deck on a corbel, its railing
  lathe2(m.white, [[TR, TH - 0.2], [GR - 0.1, TH + 0.1]], seg)
  lathe2(m.grey, [[GR - 0.1, TH + 0.1], [GR, TH + 0.15], [GR, G1], [0, G1]], seg)
  rail(m.dark, GR - 0.08, Z + G1, 1.0, det)
  // lantern base (grey) and glazing, twelve sides
  const ls = 12
  lathe2(m.grey, [[LR + 0.05, G1], [LR + 0.05, LB]], ls)
  lathe2(m.glass, [[LR, LB], [LR, LT]], ls)
  for (let i = 0; i < ls; i++) {
    const a = (2 * Math.PI * (i + 0.5)) / ls, r = LR * Math.cos(Math.PI / ls) + 0.02
    if (det || i % 2 === 0) box(m.dark, r * Math.cos(a) - 0.05, r * Math.cos(a) + 0.05, r * Math.sin(a) - 0.05, r * Math.sin(a) + 0.05, Z + LB, Z + LT)
  }
  for (const z of [LB, (LB + LT) / 2, LT]) band(m.dark, LR + 0.12, Z + z - 0.05, Z + z + 0.05, ls) // proud of the glass and the base
  if (det) for (let i = 0; i < ls; i++) {
    // diagonal astragals
    const a0 = (2 * Math.PI * i) / ls, a1 = (2 * Math.PI * (i + 1)) / ls, r = LR + 0.07
    for (const [za, zb] of [[Z + LB, Z + (LB + LT) / 2], [Z + (LB + LT) / 2, Z + LT]]) {
      const A: V3 = [r * Math.cos(a0), r * Math.sin(a0), za], B: V3 = [r * Math.cos(a1), r * Math.sin(a1), zb]
      const n: V3 = [Math.cos((a0 + a1) / 2), Math.sin((a0 + a1) / 2), 0]
      face(m.dark, [A, B, [B[0], B[1], zb + 0.08], [A[0], A[1], za + 0.08]], n)
    }
  }
  // the hyperradiant lens inside: a tall dark-glass core, rings in detail
  if (det) for (let k = 0; k < 7; k++) {
    const z = LB + 0.3 + k * 0.42, r = 1.35 - Math.abs(k - 3) * 0.12
    lathe2(m.dark, [[r - 0.15, z], [r, z + 0.18], [r - 0.15, z + 0.36]], 12)
  }
  else lathe2(m.dark, [[1.2, LB + 0.3], [1.35, (LB + LT) / 2], [1.2, LT - 0.3], [0, LT - 0.3]], 8)
  // roof cone, ball, finial
  lathe2(m.red, [[LR + 0.05, LT], [2.55, LT + 0.05], [2.55, LT + 0.25], [1.9, LT + 0.75], [0.5, 12.3], [0.25, 12.45]], seg)
  if (det) for (let i = 0; i < 16; i++) {
    const a = (2 * Math.PI * i) / 16
    const A: V3 = [2.56 * Math.cos(a), 2.56 * Math.sin(a), Z + LT + 0.25], B: V3 = [0.52 * Math.cos(a), 0.52 * Math.sin(a), Z + 12.32]
    face(m.red, [A, B, [B[0], B[1], B[2] + 0.06], [A[0], A[1], A[2] + 0.06]], [Math.cos(a), Math.sin(a), 1])
  }
  lathe2(m.red, [[0.01, 12.4], [0.36, 12.55], [0.4, 12.8], [0.36, 13.05], [0.01, 13.2]], det ? 12 : 8)
  lathe2(m.dark, [[0.05, 13.15], [0.03, 13.9]], 4)
  return m
}

const MAXH = LEDGE + 13.9
function save(det: boolean) {
  const m = build(det)
  const parts = [
    { part: m.white, material: { ...finish('tower-white', 0xf3f1eb), floodlight: (p: V3, n: V3) => (n[2] > 0.8 ? 0.1 : 0.5) } },
    { part: m.grey, material: finish('gallery-grey', 0x8e969b) },
    { part: m.dark, material: finish('frame-dark', 0x33383c) },
    { part: m.red, material: finish('roof-red', 0xd0302c) },
    { part: m.glass, material: PALETTE.window },
    { part: m.rock, material: finish('ledge-rock', 0x6f6358) },
  ].filter((x) => x.part.triangles > 0)
  const triangles = parts.reduce((s, x) => s + x.part.triangles, 0)
  const glb = writeGlb('Makapuʻu Point Lighthouse', parts, {
    license: 'CC0-1.0', frame: 'Y up, -Z north, +X east; metres; ground anchor', anchor: ANCHOR, bearing: BEARING, height: MAXH,
  })
  const [maxT, maxB] = det ? [40000, 1_500_000] : [5000, 250_000]
  if (triangles > maxT || glb.length > maxB) throw new Error(`${ID}${det ? ' detail' : ''}: budget exceeded: ${triangles} triangles / ${glb.length} bytes`)
  const out = new URL(`../models/${ID}${det ? '.detail' : ''}.glb`, import.meta.url).pathname
  Bun.write(out, glb)
  console.log(`${out}: ${triangles} triangles, ${glb.length} bytes`)
}
if (import.meta.main) { save(false); save(true) }
