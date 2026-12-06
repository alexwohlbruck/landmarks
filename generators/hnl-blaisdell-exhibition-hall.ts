/**
 * Neal S. Blaisdell Exhibition Hall, 777 Ward Avenue, Honolulu (Merrill,
 * Simms & Roehrig, 1964; the galleria on Ward Avenue added later) —
 * original procedural geometry, CC0-1.0, no textures.
 * bun generators/hnl-blaisdell-exhibition-hall.ts   (writes the low and the detail GLB)
 *
 * Map frame: x, y, z up, metres, catalog bearing 30: the building's own
 * grid, model +y along the hall's long side (about NNE), +x about ESE
 * towards the pond. Anchor = the OSM point moved 5.8 m east and 1.1 m
 * south onto the lidar: -157.851044, 21.29988.
 *
 * What makes it recognisable: a long, low white exhibition hall under a
 * folded-plate roof, its pond-side wall plain white panels with a row of
 * glazed triangular gables along the top, one per fold; on Ward Avenue a
 * three-storey white-framed galleria with a tall arched glass entrance
 * hall and a portico; a round meeting pavilion at the south-west corner
 * and low wings and links round the rest.
 *
 * Evidence (the Blaisdell Center is being renovated; this is the hall as
 * photographed 2010-2022 and as scanned by the 2012 lidar)
 * - OSM: the outline way/66833116 (height 9) and its parts, the galleria
 *   way/483957111 (15 m) and the arched entrance way/483957110 (20 m). All
 *   moved onto the lidar (the OSM outlines here sit about 6 m west of the
 *   roofs); the outline's east edge is pulled 3.4 m in, under the roof edge the
 *   lidar shows.
 * - Lidar: USGS 3DEP USGS_LPC_HI_Oahu_2012_LAS_2015, 1 m grid, read in the
 *   model frame. Ground about 0.7 m over ground_min. Above ground: the
 *   hall roof 7-8 m (median 7.7) with ridges every 9.4-9.5 m along the
 *   hall, running across it; the roof's pond edge at x 63.3; the
 *   galleria 12.1 m; the arched entrance 17.4 m; the block north of the
 *   galleria, west of the hall, 8.2 m; the strip along the west of it
 *   12.1 m; the round pavilion 8.5 m; the south link and the east wings
 *   4.8-4.9 m.
 * - Estimated from the photos against those heights: the folds 2.8 m
 *   deep (valleys 6.0 m, ridges 8.8 m), the plates 0.35 m thick and
 *   overhanging the pond wall by 2.3 m; the gables glazed; the galleria in
 *   three storeys of 4 m; the entrance arch springing at 11.6 m; the
 *   portico 5.5 m high.
 * - Colours from the photos: white panels and frames, a grey metal roof,
 *   blue-green glass.
 *
 * Photos (all evidence):
 *  - Blaisdell Exhibition Hall - Honolulu 10-Feb-2010.jpg, Robert.Allen,
 *    CC BY-SA 3.0 (the Ward Avenue galleria)
 *    https://commons.wikimedia.org/wiki/File:Blaisdell_Exhibition_Hall_-_Honolulu_10-Feb-2010.jpg
 *  - Blaisdell Center Galleria.jpg, Blaisdellcenter, CC BY-SA 4.0 (2016)
 *    https://commons.wikimedia.org/wiki/File:Blaisdell_Center_Galleria.jpg
 *  - Neal S. Blaisdell Center, Ward Avenue, Kakaako, Honolulu, HI -
 *    52263935646.jpg, w_lemay, CC BY-SA 2.0 (May 2022; the pond side)
 *    https://commons.wikimedia.org/wiki/File:Neal_S._Blaisdell_Center,_Ward_Avenue,_Kakaako,_Honolulu,_HI_-_52263935646.jpg
 *  - Neal S. Blaisdell Center, Ward Avenue, Kakaako, Honolulu, HI -
 *    52264204429.jpg, w_lemay, CC BY-SA 2.0 (May 2022; the folded plates)
 *    https://commons.wikimedia.org/wiki/File:Neal_S._Blaisdell_Center,_Ward_Avenue,_Kakaako,_Honolulu,_HI_-_52264204429.jpg
 *  No look-only sources. No commercial imagery.
 *
 * Elevation 0; the drawn terrain is flat here.
 *
 * Low model: the low base over the whole outline, the hall's walls and
 * folded-plate roof with its glazed gables, the block and strip north of
 * the galleria, the galleria with three window bands crossed by piers,
 * the arched glass entrance and portico, the round pavilion.
 * Detail model adds: panel joints, doors and gable mullions on the pond
 * wall, the galleria's floor bands and roof-top frames, the arch's ribs,
 * the pavilion's fins.
 *
 * Left out: the pond and its fountains, the trees.
 */
import { Part, writeGlb, type V3 } from './mesh'
import { finish, windowVariant } from './palette'

const ID = 'hnl-blaisdell-exhibition-hall'
const ANCHOR: [number, number] = [21.29988, -157.851044]
const BEARING = 30

type P2 = [number, number]
const OUT: P2[] = [[-41.3, -26.3], [-47.5, -26.3], [-53.2, -29.7], [-56.3, -35.4], [-56.5, -41.9], [-53.2, -47.4], [-47.6, -50.4], [-41.0, -50.6], [-35.4, -47.2], [-32.2, -41.4], [-26.6, -42.7], [-26.4, -47.1], [-19.5, -46.9], [-16.1, -46.9], [9.6, -46.2], [9.9, -54.7], [13.8, -55.2], [14.1, -56.6], [24.2, -57.4], [34.0, -57.2], [37.9, -55.4], [37.8, -46.9], [71.1, -46.4], [89.0, -46.2], [88.2, -27.7], [85.5, -27.7], [73.0, -27.6], [61, -27.6], [61, 49.1], [73.1, 49.4], [84.7, 49.8], [88.6, 50.0], [87.7, 68.7], [61, 68.4], [61, 81.7], [8.6, 81.5], [8.9, 77.5], [-13.2, 76.9], [-13.0, 81.2], [-14.6, 81.2], [-14.5, 83.5], [-23.5, 83.1], [-23.3, 42.7], [-23.3, 35.7], [-29.2, 35.6], [-28.9, 30.7], [-33.0, 30.6], [-32.9, 27.9], [-35.2, 27.8], [-35.0, 23.5], [-32.8, 23.5], [-32.7, 21.5], [-29.2, 21.6], [-29.1, 17.0], [-27.2, 17.2], [-26.7, -33.6], [-32.4, -34.8], [-35.7, -29.2]]
const GAL: P2[] = [[-18.6, -29.1], [10.5, -29.6], [11.3, 35.2], [-26.2, 35.2], [-27.9, 19.4], [-24.7, 19.0], [-23.6, -29.1]]
const ARM: P2[] = [[-23.4, 35.2], [-13.2, 35.2], [-13.2, 76.9], [-14.6, 81.2], [-14.5, 83.5], [-23.5, 83.1]]
const ARCH = { x0: -24.7, x1: 11.2, y0: 19.8, y1: 31.3, spring: 11.6 }
const ROT = { c: [-44.4, -38.4] as P2, r: 12.2, h: 8.5 }
const HALL = { x0: 11, x1: 61, y0: -27.6, y1: 81.6, xw: -13.2, yw: 35.2 }
const VAL = 6.0, RID = 8.8, TH = 0.35, OV = 2.3, NB = 11.5
const BAY = (HALL.y1 - HALL.y0) / NB
const BASE = 4.8, GALH = 12.1

type M = { wall: Part; roof: Part; glass: Part; flat: Part }

function face(p: Part, pts: V3[], n: V3) {
  let gx = 0, gy = 0, gz = 0
  for (let i = 0; i < pts.length; i++) {
    const a = pts[i], b = pts[(i + 1) % pts.length]
    gx += (a[1] - b[1]) * (a[2] + b[2]); gy += (a[2] - b[2]) * (a[0] + b[0]); gz += (a[0] - b[0]) * (a[1] + b[1])
  }
  const q = gx * n[0] + gy * n[1] + gz * n[2] >= 0 ? pts : [...pts].reverse()
  for (let i = 1; i < q.length - 1; i++) p.tri(q[0], q[i], q[i + 1])
}
const area = (P: P2[]) => P.reduce((s, [x, y], i) => { const [u, v] = P[(i + 1) % P.length]; return s + x * v - u * y }, 0) / 2
const ccw = (P: P2[]) => (area(P) < 0 ? [...P].reverse() : P)
const norm = ([x, y]: P2): P2 => { const l = Math.hypot(x, y) || 1; return [x / l, y / l] }
function offset(P: P2[], d: number): P2[] {
  const n = P.length
  return P.map((p, i) => {
    const a = P[(i - 1 + n) % n], b = P[(i + 1) % n]
    const e1 = norm([p[0] - a[0], p[1] - a[1]]), e2 = norm([b[0] - p[0], b[1] - p[1]])
    const n1: P2 = [e1[1], -e1[0]], n2: P2 = [e2[1], -e2[0]]
    const m = norm([n1[0] + n2[0], n1[1] + n2[1]]), c = m[0] * n1[0] + m[1] * n1[1]
    return [p[0] + (m[0] * d) / Math.max(c, 0.35), p[1] + (m[1] * d) / Math.max(c, 0.35)]
  })
}
function walls(p: Part, P: P2[], z0: number, z1: number) {
  for (let i = 0; i < P.length; i++) {
    const a = P[i], b = P[(i + 1) % P.length]
    face(p, [[a[0], a[1], z0], [b[0], b[1], z0], [b[0], b[1], z1], [a[0], a[1], z1]], [b[1] - a[1], a[0] - b[0], 0])
  }
}
function cap(p: Part, P: P2[], z: number, up = true) {
  const Q = ccw(P), idx = Q.map((_, i) => i), tris: number[][] = []
  const cross = (o: P2, a: P2, b: P2) => (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0])
  let guard = 0
  while (idx.length > 3 && guard++ < 20000) {
    let cut = false
    for (let i = 0; i < idx.length; i++) {
      const i0 = idx[(i - 1 + idx.length) % idx.length], i1 = idx[i], i2 = idx[(i + 1) % idx.length]
      if (cross(Q[i0], Q[i1], Q[i2]) <= 1e-9) continue
      let ok = true
      for (const j of idx) {
        if (j === i0 || j === i1 || j === i2) continue
        if (cross(Q[i0], Q[i1], Q[j]) >= 0 && cross(Q[i1], Q[i2], Q[j]) >= 0 && cross(Q[i2], Q[i0], Q[j]) >= 0) { ok = false; break }
      }
      if (!ok) continue
      tris.push([i0, i1, i2]); idx.splice(i, 1); cut = true; break
    }
    if (!cut) break
  }
  if (idx.length === 3) tris.push(idx)
  for (const t of tris) face(p, t.map((i) => [Q[i][0], Q[i][1], z] as V3), [0, 0, up ? 1 : -1])
}
const rect = (x0: number, x1: number, y0: number, y1: number): P2[] => [[x0, y0], [x1, y0], [x1, y1], [x0, y1]]
/** A flat panel on the wall a->b (outward to the right), u0..u1 along it, z0..z1. */
function panel(p: Part, a: P2, b: P2, u0: number, u1: number, z0: number, z1: number, d = 0.04) {
  const e = norm([b[0] - a[0], b[1] - a[1]]), o: P2 = [e[1], -e[0]]
  const q = (u: number, z: number): V3 => [a[0] + e[0] * u + o[0] * d, a[1] + e[1] * u + o[1] * d, z]
  face(p, [q(u0, z0), q(u1, z0), q(u1, z1), q(u0, z1)], [o[0], o[1], 0])
}

function build(det: boolean): M {
  const m: M = { wall: new Part(), roof: new Part(), glass: new Part(), flat: new Part() }
  const { x0, x1, y0, y1, xw, yw } = HALL

  // ---- the low base over the whole outline: links, wings, portico
  walls(m.wall, ccw(OUT), 0, BASE)
  cap(m.flat, OUT, BASE)
  if (det) walls(m.glass, offset(ccw(OUT), 0.06), 0.4, 2.6)

  // ---- the hall: white walls, the folded-plate roof, glazed gables
  walls(m.wall, rect(x0, x1, y0, y1), 0, VAL)
  walls(m.wall, rect(xw, x0, yw, y1), 0, VAL)
  const zr = (y: number) => { const t = ((y - y0) / BAY) % 1; return VAL + (RID - VAL) * (1 - Math.abs(2 * t - 1)) }
  const ys: number[] = []
  for (let k = 0; k <= NB * 2; k++) ys.push(y0 + (k * BAY) / 2)
  for (let k = 0; k + 1 < ys.length; k++) {
    const a = ys[k], b = ys[k + 1], za = zr(a), zb = k + 2 === ys.length ? RID : zr(b)
    const xa = b > yw + 0.01 ? xw : x0, xe = x1 + OV
    // the plate: top, the soffit over the overhang, the fascia at the pond edge
    face(m.roof, [[xa, a, za + TH], [xe, a, za + TH], [xe, b, zb + TH], [xa, b, zb + TH]], [0, 0, 1])
    face(m.wall, [[x1, a, za], [xe, a, za], [xe, b, zb], [x1, b, zb]], [0, 0, -1])
    face(m.wall, [[xe, a, za], [xe, b, zb], [xe, b, zb + TH], [xe, a, za + TH]], [1, 0, 0])
    // the glazed gable on the pond wall, and the closed west end
    const tri = (x: number): V3[] => (za > zb ? [[x, a, VAL], [x, b, VAL], [x, a, za]] : [[x, a, VAL], [x, b, VAL], [x, b, zb]])
    face(m.glass, tri(x1), [1, 0, 0])
    face(m.wall, tri(xa), [-1, 0, 0])
  }
  face(m.wall, [[x0, y0, VAL], [x1 + OV, y0, VAL], [x1 + OV, y0, VAL + TH], [x0, y0, VAL + TH]], [0, -1, 0])
  face(m.wall, [[xw, y1, 0], [x1, y1, 0], [x1, y1, RID], [xw, y1, RID]], [0, 1, 0])
  face(m.wall, [[x1, y1, RID], [x1 + OV, y1, RID], [x1 + OV, y1, RID + TH], [x1, y1, RID + TH]], [0, 1, 0])
  face(m.wall, [[xw, y1, RID], [x1, y1, RID], [x1, y1, RID + TH], [xw, y1, RID + TH]], [0, 1, 0])
  if (det) {
    // panel joints and doors on the pond wall
    for (let y = y0 + 3; y < y1; y += 3) face(m.flat, [[x1 + 0.03, y - 0.06, 0], [x1 + 0.03, y + 0.06, 0], [x1 + 0.03, y + 0.06, VAL], [x1 + 0.03, y - 0.06, VAL]], [1, 0, 0])
    for (let k = 0; k < NB; k += 2) { const y = y0 + (k + 0.5) * BAY; panel(m.glass, [x1, y1], [x1, y0], y1 - y - 0.8, y1 - y + 0.8, 0, 2.4, 0.12) }
    // mullions in the gables
    for (let k = 0; k < NB; k++) for (const f of [-0.3, -0.15, 0, 0.15, 0.3]) {
      const y = y0 + (k + 0.5 + f) * BAY, zt = zr(y)
      face(m.wall, [[x1 + 0.05, y - 0.07, VAL], [x1 + 0.05, y + 0.07, VAL], [x1 + 0.05, y + 0.07, zt], [x1 + 0.05, y - 0.07, zt]], [1, 0, 0])
    }
  }

  // ---- the strip west of the hall's north part, and the galleria
  walls(m.wall, ccw(ARM), 0, GALH)
  cap(m.flat, ARM, GALH)
  const G = ccw(GAL)
  walls(m.wall, G, 0, GALH)
  cap(m.flat, G, GALH)
  for (const P of [G, ccw(ARM)]) for (const [z0, z1] of [[0.6, 3.4], [4.6, 7.4], [8.6, 11.2]]) walls(m.glass, offset(P, 0.06), z0, z1)
  // piers every ~6 m across the window bands
  for (const P of [G, ccw(ARM)]) for (let i = 0; i < P.length; i++) {
    const a = P[i], b = P[(i + 1) % P.length], L = Math.hypot(b[0] - a[0], b[1] - a[1]), n = Math.max(1, Math.round(L / 6))
    for (let k = 0; k <= n; k++) panel(m.wall, a, b, Math.max(0, (L * k) / n - 0.6), Math.min(L, (L * k) / n + 0.6), 0, GALH, 0.12)
  }
  if (det) {
    // floor bands and roof-top portal frames
    for (const P of [G, ccw(ARM)]) for (let i = 0; i < P.length; i++) {
      const a = P[i], b = P[(i + 1) % P.length], L = Math.hypot(b[0] - a[0], b[1] - a[1])
      for (const z of [4, 8]) panel(m.wall, a, b, 0, L, z, z + 0.6, 0.18)
    }
    for (const [x, y] of [[-24, -26], [8, -26], [-25, 15], [8, 15], [-25, 33], [8, 33]] as P2[]) {
      walls(m.wall, rect(x - 0.4, x + 0.4, y - 3, y - 2.2), GALH, GALH + 3)
      walls(m.wall, rect(x - 0.4, x + 0.4, y + 2.2, y + 3), GALH, GALH + 3)
      walls(m.wall, rect(x - 0.4, x + 0.4, y - 3, y + 3), GALH + 2.4, GALH + 3)
      cap(m.wall, rect(x - 0.4, x + 0.4, y - 3, y + 3), GALH + 3)
    }
  }

  // ---- the arched glass entrance hall, its west face and the portico
  {
    const { x0: ax0, x1: ax1, y0: ay0, y1: ay1, spring } = ARCH, rr = (ay1 - ay0) / 2, cy = (ay0 + ay1) / 2, N = det ? 16 : 10
    const arc = (i: number): [number, number] => { const t = (Math.PI * i) / N; return [cy - rr * Math.cos(t), spring + rr * Math.sin(t)] }
    for (let i = 0; i < N; i++) {
      const [ya, za] = arc(i), [yb, zb] = arc(i + 1)
      face(m.glass, [[ax0, ya, za], [ax1, ya, za], [ax1, yb, zb], [ax0, yb, zb]], [0, (ya + yb) / 2 - cy, (za + zb) / 2 - spring])
    }
    // the west face: glass, framed in white
    const W: V3[] = [[ax0, ay0, 0], [ax0, ay1, 0], ...Array.from({ length: N + 1 }, (_, i) => { const [y, z] = arc(N - i); return [ax0, y, z] as V3 })]
    face(m.glass, W, [-1, 0, 0])
    walls(m.wall, rect(ax0 - 0.6, ax0, ay0 - 1.6, ay0), 0, spring + 2.5)
    walls(m.wall, rect(ax0 - 0.6, ax0, ay1, ay1 + 1.6), 0, spring + 2.5)
    cap(m.wall, rect(ax0 - 0.6, ax0, ay0 - 1.6, ay0), spring + 2.5)
    cap(m.wall, rect(ax0 - 0.6, ax0, ay1, ay1 + 1.6), spring + 2.5)
    // the east end, closed in white above the galleria roof
    face(m.wall, ([[ax1, ay0, GALH], [ax1, ay1, GALH], ...Array.from({ length: N + 1 }, (_, i) => { const [y, z] = arc(N - i); return [ax1, y, Math.max(z, GALH)] as V3 })] as V3[]).slice(0, N + 3), [1, 0, 0])
    if (det) for (let i = 1; i < N; i++) {
      // ribs stand 0.12 m out along the vault's normal
      const out = (k: number): [number, number] => { const [yy, zz] = arc(k), r = 1 + 0.12 / rr; return [cy + (yy - cy) * r, spring + (zz - spring) * r] }
      const [y, z] = out(i), [yb, zb] = out(i + 1)
      for (let x = ax0 + 4; x < ax1; x += 4) face(m.wall, [[x - 0.12, y, z], [x + 0.12, y, z], [x + 0.12, yb, zb], [x - 0.12, yb, zb]], [0, y - cy, z - spring])
    }
    // the portico before it
    const P = rect(-35.1, -29.2, 23.6, 27.7)
    walls(m.wall, P, 0, 5.5)
    cap(m.wall, P, 5.5)
    panel(m.glass, [-35.1, 27.7], [-35.1, 23.6], 0.8, 3.3, 0, 3.2, 0.05)
  }

  // ---- the round pavilion
  {
    const N = det ? 24 : 16, C: P2[] = Array.from({ length: N }, (_, i) => [ROT.c[0] + ROT.r * Math.cos((2 * Math.PI * i) / N), ROT.c[1] + ROT.r * Math.sin((2 * Math.PI * i) / N)])
    walls(m.wall, C, BASE, ROT.h)
    walls(m.glass, offset(C, 0.04), BASE + 0.6, ROT.h - 0.8)
    walls(m.wall, offset(C, 0.4), ROT.h - 0.8, ROT.h)
    cap(m.flat, offset(C, 0.4), ROT.h)
    if (det) for (const [x, y] of C) walls(m.wall, rect(x - 0.15, x + 0.15, y - 0.15, y + 0.15), BASE, ROT.h - 0.8)
  }
  return m
}

const MAXH = 17.4
function save(det: boolean) {
  const m = build(det)
  const parts = [
    { part: m.wall, material: finish('panel-white', 0xeeeee9) },
    { part: m.roof, material: finish('roof-metal', 0xb3b6b3) },
    { part: m.glass, material: windowVariant(1, 0x4f8f9c) },
    { part: m.flat, material: finish('roof-grey', 0xb4b2ab) },
  ].filter((x) => x.part.triangles > 0)
  const triangles = parts.reduce((s, x) => s + x.part.triangles, 0)
  const glb = writeGlb('Neal S. Blaisdell Exhibition Hall', parts, {
    license: 'CC0-1.0', frame: 'Y up, -Z north, +X east; metres; ground anchor', anchor: ANCHOR, bearing: BEARING, height: MAXH,
  })
  const [maxT, maxB] = det ? [40000, 1_500_000] : [5000, 250_000]
  if (triangles > maxT || glb.length > maxB) throw new Error(`${ID}${det ? ' detail' : ''}: budget exceeded: ${triangles} triangles / ${glb.length} bytes`)
  const out = new URL(`../models/${ID}${det ? '.detail' : ''}.glb`, import.meta.url).pathname
  Bun.write(out, glb)
  console.log(`${out}: ${triangles} triangles, ${glb.length} bytes`)
}
if (import.meta.main) { save(false); save(true) }
