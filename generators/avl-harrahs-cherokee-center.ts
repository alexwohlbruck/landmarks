/**
 * Harrah's Cherokee Center (Asheville Civic Center), 87 Haywood Street,
 * Asheville: the 1974 arena and the Thomas Wolfe Auditorium — original
 * procedural geometry, CC0-1.0, no textures.
 * bun generators/avl-harrahs-cherokee-center.ts   (writes the low and the detail GLB)
 *
 * Map frame: x, y, z up, metres; catalog bearing 332.4, so Haywood Street
 * runs along -x. Anchor = centroid of OSM way/237757140.
 *
 * What makes it recognisable: a broad flat-roofed arena under a deep, sloped
 * dark-bronze metal band, brick panels between pale double piers below it; a
 * wider concourse tier of precast concrete with a long window band, carried
 * over a rubble-stone base; to the south the auditorium's eight-bay concrete
 * and glass front on tall columns with a red canopy; between them the glass
 * entrance vestibule under a thin pale slab; the taller stage house behind.
 *
 * One building: the arena and the auditorium share OSM's outline, a lobby and
 * a continuous roof in the lidar, so they are one model.
 *
 * Evidence
 * - OSM way/237757140 for the plan. The lidar sits about 1.5 m south of it;
 *   the model follows the lidar.
 * - Lidar: USGS 3DEP NC_Phase5_Buncombe_2017, 1 m grid. y = 0 is 5.4 m over its
 *   ground_min, the street at the north-east corner. Measured from there:
 *   arena roof 28.0 rising to 28.4; concourse roof 19.4, parapet 20.5;
 *   auditorium 27.8 falling to 26.4; stage house 34; vestibule 20.8; canopy
 *   19.2; dock 14.6; ground 14.4 at the front, 13.3 to 8 down Haywood Street.
 * - Estimated from photos scaled to those heights: bays, window bands, piers,
 *   the vestibule's glass, the canopy's depth.
 * - The loading dock block on the east is not in OSM's outline; the lidar and
 *   the aerial show it attached.
 *
 * Photos (all evidence), Warren LeMay (w_lemay)
 *  - Asheville Civic Center, Asheville, NC, CC BY-SA 2.0
 *    https://www.flickr.com/photos/59081381@N03/53418572521
 *    https://www.flickr.com/photos/59081381@N03/53418893354
 *  - Asheville Civic Center and George Vanderbilt Hotel, CC BY-SA 2.0
 *    https://www.flickr.com/photos/59081381@N03/53418738058
 *  - Asheville Civic Center, Asheville, NC, CC0
 *    https://www.flickr.com/photos/59081381@N03/46690372712
 *  - Asheville Civic Center, Asheville, NC (46690372192).jpg, CC0
 *    https://commons.wikimedia.org/wiki/File:Asheville_Civic_Center,_Asheville,_NC_(46690372192).jpg
 *  - USGS NAIP aerial, public domain. No commercial imagery.
 *
 * Doubts: no open photo shows the north, east and south sides. The arena's
 * piers and panels are carried round it; the concourse there has no windows,
 * and the auditorium's flank, the stage house and the dock are kept plain.
 * Signs are plain boxes. The plaza's bronze musicians are a separate artwork.
 */
import { Part, writeGlb, type V3 } from './mesh'
import { PALETTE, finish } from './palette'

const ID = 'avl-harrahs-cherokee-center'
type P2 = [number, number]

function face(p: Part, pts: V3[], n: V3) {
  let gx = 0, gy = 0, gz = 0
  for (let i = 0; i < pts.length; i++) {
    const a = pts[i], b = pts[(i + 1) % pts.length]
    gx += (a[1] - b[1]) * (a[2] + b[2]); gy += (a[2] - b[2]) * (a[0] + b[0]); gz += (a[0] - b[0]) * (a[1] + b[1])
  }
  const q = gx * n[0] + gy * n[1] + gz * n[2] >= 0 ? pts : [...pts].reverse()
  for (let i = 1; i < q.length - 1; i++) p.tri(q[0], q[i], q[i + 1])
}
/** An axis-aligned box. */
function box(p: Part, x0: number, x1: number, y0: number, y1: number, z0: number, z1: number, bottom = true) {
  frustum(p, [x0, x1, y0, y1], [x0, x1, y0, y1], z0, z1, bottom)
}
type R4 = [number, number, number, number]
const ring = ([x0, x1, y0, y1]: R4, z: number): V3[] => [[x0, y0, z], [x1, y0, z], [x1, y1, z], [x0, y1, z]]
function frustum(p: Part, a: R4, b: R4, z0: number, z1: number, bottom = true, top = true) {
  const A = ring(a, z0), B = ring(b, z1), N: V3[] = [[0, -1, 0], [1, 0, 0], [0, 1, 0], [-1, 0, 0]]
  for (let i = 0; i < 4; i++) face(p, [A[i], A[(i + 1) % 4], B[(i + 1) % 4], B[i]], N[i])
  if (top) face(p, B, [0, 0, 1])
  if (bottom) face(p, A, [0, 0, -1])
}
/** A wall from a to b, its outside on the right of a->b. */
type Wall = { a: P2; b: P2 }
const span = (w: Wall) => Math.hypot(w.b[0] - w.a[0], w.b[1] - w.a[1])
/** A panel u0..u1 along the wall, z0..z1, standing `d` proud, with sides when thick. */
function panel(p: Part, w: Wall, u0: number, u1: number, z0: number, z1: number, d: number, from = 0, d1 = d) {
  const L = span(w), ex = (w.b[0] - w.a[0]) / L, ey = (w.b[1] - w.a[1]) / L, nx = ey, ny = -ex
  const at = (u: number, z: number, o: number): V3 => [w.a[0] + ex * u + nx * o, w.a[1] + ey * u + ny * o, z]
  face(p, [at(u0, z0, d), at(u1, z0, d), at(u1, z1, d1), at(u0, z1, d1)], [nx, ny, 0])
  if (Math.max(d, d1) - from < 0.08) return
  face(p, [at(u0, z0, from), at(u0, z0, d), at(u0, z1, d1), at(u0, z1, from)], [-ex, -ey, 0])
  face(p, [at(u1, z0, from), at(u1, z0, d), at(u1, z1, d1), at(u1, z1, from)], [ex, ey, 0])
  face(p, [at(u0, z1, from), at(u1, z1, from), at(u1, z1, d1), at(u0, z1, d1)], [0, 0, 1])
  face(p, [at(u0, z0, from), at(u1, z0, from), at(u1, z0, d), at(u0, z0, d)], [0, 0, -1])
}

function build(det: boolean) {
  const m = { conc: new Part(), bronze: new Part(), brick: new Part(), window: new Part(), red: new Part(), rubble: new Part() }

  // ---- the arena: brick panels between double piers under the bronze band
  const A: R4 = [-42.5, 39.5, -14.5, 44.5], C: R4 = [-47, 43.7, -18, 48.8]
  const wallsOf = ([x0, x1, y0, y1]: R4): Wall[] => [{ a: [x0, y1], b: [x0, y0] }, { a: [x0, y0], b: [x1, y0] }, { a: [x1, y0], b: [x1, y1] }, { a: [x1, y1], b: [x0, y1] }]
  box(m.brick, A[0] + 0.5, A[1] - 0.5, A[2] + 0.5, A[3] - 0.5, 19, 27, false)
  const inner: R4 = [A[0] + 0.5, A[1] - 0.5, A[2] + 0.5, A[3] - 0.5]
  wallsOf(inner).forEach((w, k) => {
    const L = span(w), n = k % 2 ? 12 : 9, b = L / n
    panel(m.conc, w, 0, L, 24.7, 26.3, 0.42, -0.1)
    for (let i = 0; i <= n; i++) {
      const u = i * b
      if (det) for (const o of [-0.42, 0.42]) panel(m.conc, w, Math.max(-0.5, u + o - 0.27), Math.min(L + 0.5, u + o + 0.27), 19.4, 26.3, 0.55, -0.1)
      else panel(m.conc, w, Math.max(-0.5, u - 0.6), Math.min(L + 0.5, u + 0.6), 19.4, 26.3, 0.55, -0.1)
    }
  })
  frustum(m.bronze, [A[0] - 0.35, A[1] + 0.35, A[2] - 0.35, A[3] + 0.35], [A[0] + 0.5, A[1] - 0.5, A[2] + 0.5, A[3] - 0.5], 25.9, 28.2, true, false)
  { // the roof, a shallow ridge along x
    const x0 = A[0] + 0.5, x1 = A[1] - 0.5, y0 = A[2] + 0.5, y1 = A[3] - 0.5, r = 15
    face(m.conc, [[x0, y0, 28.2], [x1, y0, 28.2], [x1, r, 28.55], [x0, r, 28.55]], [0, 0, 1])
    face(m.conc, [[x0, r, 28.55], [x1, r, 28.55], [x1, y1, 28.2], [x0, y1, 28.2]], [0, 0, 1])
    for (const [x, s] of [[x0, -1], [x1, 1]]) face(m.bronze, [[x, y0, 28.2], [x, y1, 28.2], [x, r, 28.55]], [s, 0, 0])
    // roof vents, on the grid the lidar and the aerial show
    for (const x of det ? [-26, -14, -2, 10, 23] : [-26, -2, 23]) for (const y of det ? [-4, 7.5, 16, 24, 36] : [7.5, 24]) if (!(y === 36 && Math.abs(x) === 14)) box(m.bronze, x - 0.8, x + 0.8, y - 0.8, y + 0.8, 28.1, 29.3, false)
  }
  if (det) wallsOf([A[0] - 0.35, A[1] + 0.35, A[2] - 0.35, A[3] + 0.35]).forEach((w) => { // standing seams
    const L = span(w), n = Math.round(L / 1.7)
    for (let i = 1; i < n; i++) panel(m.bronze, w, (i * L) / n - 0.05, (i * L) / n + 0.05, 25.95, 28.15, 0.1, -0.9, -0.76)
  })

  // ---- the concourse tier: precast bands and piers, the window band on Haywood Street
  box(m.conc, C[0] + 2, C[1] - 0.6, C[2] + 0.6, C[3] - 0.6, 0, 14.6, false)
  box(m.rubble, C[0] + 1.3, C[0] + 2.2, C[2] + 0.6, C[3] - 0.55, 0, 14.6, false)
  box(m.conc, C[0], C[1], C[2], C[3], 14.3, 19.4)
  wallsOf(C).forEach((w, k) => {
    const L = span(w), street = k === 0, n = k % 2 ? 13 : 10, b = L / n
    if (k === 1) return // against the auditorium
    panel(m.conc, w, 0, L, 18.9, 20.5, 0.45, -0.35, 0.2) // the flared parapet
    panel(m.conc, w, 0, L, 14.3, 16.2, 0.3, -0.1)
    for (let i = 0; i <= n; i++) {
      const u = i * b
      panel(m.conc, w, Math.max(0, u - 0.42), Math.min(L, u + 0.42), street ? 13.7 : 14.3, 20.6, 0.62, -0.1)
      if (i === n || !street) continue
      panel(m.window, w, u + 0.42, u + b - 0.42, 16.25, 18.85, 0.05)
      if (det) for (const f of [0.25, 0.5, 0.75]) panel(m.bronze, w, u + b * f - 0.06, u + b * f + 0.06, 16.25, 18.85, 0.1)
    }
  })
  box(m.conc, -16.2, C[1], -20.6, C[2] + 0.2, 0, 19.4, false) // the roof court's floor, closing arena to auditorium
  // the wall under the tier where the hill drops: plain concrete piers
  for (const k of [2, 3]) {
    const w = wallsOf([C[0] + 1.3, C[1] - 0.6, C[2] + 0.6, C[3] - 0.6])[k], L = span(w), n = k === 3 ? 13 : 10
    for (let i = 0; i <= n; i++) panel(m.conc, w, Math.max(0, (i * L) / n - 0.4), Math.min(L, (i * L) / n + 0.4), 0, 14.4, 0.5, -0.1)
  }

  // ---- the auditorium
  const X0 = -37.5, X1 = 33.6, Y0 = -52.8, Y1 = -19.6
  box(m.conc, X0 + 4.2, X1, Y0 + 0.4, Y1, 0, 21.6, false) // the recessed ground floor
  // body over it, its roof falling from the front block to the stage
  box(m.conc, X0, -9, Y0, Y1, 21.6, 27.6)
  box(m.conc, -9.2, X1, Y0 + 0.2, Y1 - 0.2, 21, 26.7, false)
  box(m.conc, X0, -16, Y1 - 0.2, A[2] + 0.4, 19, 27.6) // the link along the arena
  box(m.bronze, X0 - 0.75, -8.8, Y0 - 0.2, Y1 + 0.2, 27.5, 27.82)
  box(m.conc, X0 - 0.45, -9.1, Y0 + 0.1, Y1 - 0.1, 27.7, 27.92, false)
  { // the link's upper windows, set back between arena and auditorium
    const w: Wall = { a: [X0, A[2] + 0.4], b: [X0, Y1] }
    panel(m.window, w, 0.9, span(w) - 0.2, 22, 26, 0.05)
    if (det) for (const u of [2, 3.1, 4.2]) panel(m.bronze, w, u - 0.06, u + 0.06, 22, 26, 0.1)
  }
  { // the Haywood Street front, eight bays
    const w: Wall = { a: [X0, Y1], b: [X0, Y0] }, L = span(w), n = 8, b = L / n
    panel(m.conc, w, 0, L, 25.8, 27.6, 0.3, -0.1, 0.7)
    panel(m.conc, w, 0, L, 21.6, 23.2, 0.35, -0.1, 0.7)
    for (let i = 0; i <= n; i++) {
      const u = Math.min(L - 0.35, Math.max(0.35, i * b))
      if (det) for (const o of [-0.2, 0.2]) panel(m.conc, w, u + o - 0.17, u + o + 0.17, 0, 27.65, 0.85, -0.5)
      else panel(m.conc, w, u - 0.36, u + 0.36, 0, 27.65, 0.85, -0.5)
      if (i === n) continue
      panel(m.window, w, i * b + 0.36, (i + 1) * b - 0.36, 23.25, 25.75, 0.05)
      if (det) for (const f of [0.25, 0.5, 0.75]) panel(m.bronze, w, i * b + b * f - 0.06, i * b + b * f + 0.06, 23.25, 25.75, 0.1)
    }
    // the glass behind the columns, the doors' transom, the red canopy and signs
    const g: Wall = { a: [X0 + 4.2, Y1], b: [X0 + 4.2, Y0 + 0.4] }, G = span(g)
    panel(m.window, g, 0.4, G - 0.3, 14.4, 21.5, 0.05)
    if (det) { for (let i = 0; i <= 16; i++) panel(m.bronze, g, 0.4 + (i * (G - 0.9)) / 16, 0.6 + (i * (G - 0.9)) / 16, 14.4, 21.5, 0.12); panel(m.bronze, g, 0.4, G - 0.3, 17, 17.25, 0.14) }
    for (let i = 2; i < 5; i++) { // the doors: framed glass leaves under a transom
      const n = det ? 4 : 2, u0 = i * b + 0.45, u1 = (i + 1) * b - 0.45, leaf = (u1 - u0) / n
      panel(m.bronze, g, u0, u1, 16.75, 17.1, 0.2)
      for (let k = 0; k <= n; k++) panel(m.bronze, g, u0 + k * leaf - 0.1, u0 + k * leaf + 0.1, 14.4, 16.75, 0.2)
      if (det) panel(m.bronze, g, u0, u1, 14.4, 14.7, 0.18)
    }
    panel(m.red, g, G - 13, G - 3.5, 14.4, 17.3, 0.5, 0)
    panel(m.window, g, G - 11.5, G - 8, 15.5, 16.8, 0.55)
    for (let i = 2; i < n; i++) panel(m.red, w, i * b + (det ? 0.06 : 0), (i + 1) * b - (det ? 0.06 : 0) + (i === n - 1 ? 1.6 : 0), 18.5, 19.4, 1.9, 0.3)
    { // the back of the canopy where it runs on past the wall
      const ex = (w.b[0] - w.a[0]) / span(w), ey = (w.b[1] - w.a[1]) / span(w)
      const at = (u: number, z: number): V3 => [w.a[0] + ex * u + ey * 0.3, w.a[1] + ey * u - ex * 0.3, z]
      const u0 = n * b - 0.3, u1 = n * b - (det ? 0.06 : 0) + 1.6
      face(m.red, [at(u0, 18.5), at(u1, 18.5), at(u1, 19.4), at(u0, 19.4)], [-ey, ex, 0])
    }
    panel(m.bronze, w, 4 * b + 0.4, 5 * b - 0.4, 19.45, 21.75, 1.0, 0) // the venue's white sign, in its frame
    panel(m.conc, w, 4 * b + 0.55, 5 * b - 0.55, 19.6, 21.6, 1.05)
    panel(m.bronze, w, 5 * b + 0.45, 6 * b - 0.45, 19.6, 21.4, 1.0, 0) // and its screen
    panel(m.window, w, 5 * b + 0.65, 6 * b - 0.65, 19.8, 21.2, 1.04)
  }
  // the south flank: only its structural bays, no openings are recorded
  { const w: Wall = { a: [X0, Y0], b: [X1, Y0] }, L = span(w); for (let i = 1; i < 12; i++) panel(m.conc, w, (i * L) / 12 - 0.3, (i * L) / 12 + 0.3, 0, 26.6, 0.35, -0.5) }
  box(m.conc, 33.4, 48, -52.6, -20.4, 0, 34, false) // the stage house
  box(m.bronze, 33.25, 48.15, -52.75, -20.25, 33.75, 34.1)
  box(m.conc, 33.6, 47.8, -52.4, -20.6, 34, 34.3, false)
  if (det) for (const [x, y] of [[-23, -28], [2, -28], [23, -28], [2, -43], [23, -43]]) box(m.bronze, x - 0.9, x + 0.9, y - 0.9, y + 0.9, 26.5, x < -9 ? 29.6 : 28, false)
  for (const x of det ? [17, 20, 23, 26] : [18.5, 24.5]) box(m.bronze, x - (det ? 1.2 : 2.6), x + (det ? 1.2 : 2.6), -18, -15.6, 19.3, 26, false) // cooling plant in the roof court

  // ---- the glass vestibule between the two
  box(m.window, -47.3, -36, -26.8, -17.8, 14.2, 20, false)
  box(m.conc, -47.5, -36, -27, -17.6, 0, 14.6, false)
  box(m.conc, -49.4, -36, -29, -17.2, 20, 20.9)
  for (const w of [{ a: [-47.3, -17.8], b: [-47.3, -26.8] }, { a: [-47.3, -26.8], b: [-37.6, -26.8] }] as Wall[]) {
    const L = span(w), n = det ? 5 : 3
    panel(m.red, w, -0.1, L + 0.1, 18.3, 19, 0.35, -0.1)
    for (let i = 0; i <= n; i++) panel(m.conc, w, Math.max(0, (i * L) / n - 0.1), Math.min(L, (i * L) / n + 0.1), 14.6, 20, 0.1)
    if (w.a[0] === w.b[0]) continue
    panel(m.conc, w, 0, L, 16.9, 17.15, 0.14) // its doors face the plaza: pale frames under a transom
    for (let i = 0; i < n; i++) for (const f of det ? [0.33, 0.67] : [0.5]) panel(m.conc, w, ((i + f) * L) / n - 0.07, ((i + f) * L) / n + 0.07, 14.6, 16.9, 0.12)
  }

  // ---- the loading dock block on the east
  { // skewed on its north and south sides, with a parapet (lidar)
    const D: P2[] = [[43, -20.9], [48, -20.9], [65.3, -22.4], [65.3, -4.2], [49, 0.2], [43, 0.3]], I: P2[] = [[43.5, -20.4], [48, -20.4], [64.8, -21.9], [64.8, -4.6], [49, -0.3], [43.5, -0.2]]
    D.forEach((a, i) => {
      const j = (i + 1) % D.length, c = D[j], n: V3 = [c[1] - a[1], a[0] - c[0], 0]
      face(m.conc, [[...a, 0], [...c, 0], [...c, 15.7], [...a, 15.7]], n)
      face(m.conc, [[...I[i], 14.6], [...I[j], 14.6], [...I[j], 15.7], [...I[i], 15.7]], [-n[0], -n[1], 0])
      face(m.conc, [[...a, 15.7], [...c, 15.7], [...I[j], 15.7], [...I[i], 15.7]], [0, 0, 1])
    })
    face(m.conc, I.map(([x, y]) => [x, y, 14.6] as V3), [0, 0, 1])
  }
  return m
}

function save(det: boolean) {
  const m = build(det)
  const parts = [
    { part: m.conc, material: finish('precast-cream', 0xe8e2d5) },
    { part: m.bronze, material: finish('bronze-band', 0x6b655f) },
    { part: m.brick, material: finish('panel-brick', 0xa97663) },
    { part: m.window, material: PALETTE.window },
    { part: m.red, material: finish('canopy-red', 0xb8434f) },
    { part: m.rubble, material: finish('rubble-stone', 0xa8957f) },
  ]
  const triangles = parts.reduce((s, x) => s + x.part.triangles, 0)
  const glb = writeGlb("Harrah's Cherokee Center", parts, {
    license: 'CC0-1.0', frame: 'Y up, -Z north, +X east; metres; ground anchor', anchor: [35.5975824, -82.5554509], bearing: 332.4, height: 34.3,
  })
  const [maxT, maxB] = det ? [40000, 1_500_000] : [5000, 250_000]
  console.log(`${ID}${det ? '.detail' : ''}: ${triangles} triangles, ${glb.length} bytes`)
  if (triangles > maxT || glb.length > maxB) throw new Error('budget exceeded')
  return Bun.write(new URL(`../models/${ID}${det ? '.detail' : ''}.glb`, import.meta.url).pathname, glb)
}
if (import.meta.main) { await save(false); await save(true) }
