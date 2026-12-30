/**
 * Lucas Oil Stadium, Indianapolis (NFL, Indianapolis Colts, opened 2008,
 * HKS) — procedural, CC0-1.0, no textures.  bun generators/indy-lucas-oil-stadium.ts
 * Writes the low model and the detail model from one plan.
 *
 * Map frame: turned to bearing 26. +y points NNE, to the north gable toward
 * downtown; +x points ESE. "North", "east" ... below mean these model sides.
 * Anchor: area centroid of OSM way/27258709. z = 0 is the lowest ground
 * under the outline; the drawn street lies STREET over it, and every height
 * given here is metres over that street.
 *
 * Roof: drawn CLOSED, as in the lidar (2016), on NAIP and in the Highsmith
 * photo of 16 Sep 2016. The drone photos of 6 Sep 2025 show it OPEN, its two
 * halves run out over the side roofs. Closed roof and opaque glass: nothing
 * inside can be seen, so there is no bowl, no seats and no field.
 *
 * Measured, USGS lidar USGS_LPC_IN_Central_MarionCo_2016_LAS_2018, 1 m grid:
 *   raised roof x +-49.5, y +-91.5, eave 71.6, ridge 83.2; end roofs 67.6 to
 *   78.4; side roofs 57.2 falling to 45.7 at the outer wall; gable walls at
 *   y 126-130.5, x +-62.3, level shoulders 69, peak 80; podium 34.8; plant
 *   blocks 43.7; tower heads 49.7 at y 58.6-72.8; porches 11 high at
 *   y 4.3-39.5; trusses at y 0, +-44, +-88, 4.4 wide, about 9 over the roof.
 * The four quadrants agree within about 1 m, so the plan is mirrored.
 *
 * Read from photos with a fitted camera, not measured: the great windows
 * (73.2 wide, sill 24.4, springing 56, crown 62.5, 14 lights), piers, storey
 * windows, arches, tower openings, ducts, truss members and all lettering.
 *
 * What was seen on which side
 *  - South gable, east side, SE corner: Highsmith.
 *  - North gable, west side, NW corner: drone photo 178.
 *  - Porches and two tower heads on each long side: the same two photos.
 *  - Plant blocks with four bent ducts: SE Highsmith, NW drone photo 178,
 *    all four corners NAIP.
 *  - Doors: the canopies on rods stand at the SE corner only (Highsmith);
 *    the NW corner has none in drone photo 178. The gate roofs before the
 *    north arches, seen in part in the night photo, are left out.
 *  - SW and NE corners: seen only at an angle or from above; their facades
 *    repeat the two corners that were seen.
 *
 * Lettering, detail only, "LUCAS OIL" over "STADIUM" each time:
 *  - north gable: drone photo 178 (6 Sep 2025); lit red and white in the
 *    night photo of 22 Oct 2022;
 *  - south gable: Highsmith (16 Sep 2016);
 *  - east side, on a steel frame over the piers: Highsmith (16 Sep 2016);
 *  - west side, the same: drone photo 178 (6 Sep 2025);
 *  - roof, east slope, read from the east: Highsmith (16 Sep 2016), NAIP,
 *    and on the opened east half in drone photo 180 (6 Sep 2025).
 * The two long-side signs are lit here like the gable ones; no night photo
 * of them was found. The letters' grey metal sides are drawn in the colour
 * of their faces.
 *
 * Left out: horseshoes (seen only on banners, tents and the field), player
 * pictures and banners, gates, fences, steps and planting outside, darker
 * cross bands and masts on the roof. The paler ribbed metal cladding over
 * the podium is drawn in the brick colour.
 * Estimated: depth of recesses and piers, glazing bars' spacing, truss
 * members' thickness and number, the brick's one flat colour. The low lays
 * its windows on the wall, thins the trusses and has no lettering or ducts.
 *
 * Evidence
 * - OSM (ODbL): way/27258709 and its building parts, outline and anchor.
 * - USGS NAIP orthophoto and the lidar above (public domain).
 * - Wikimedia Commons:
 *   "Aerial view of Indianapolis, Indiana, with a focus on Lucas Oil Stadium,
 *   highsm.40934.jpg", Carol M. Highsmith, public domain, 16 Sep 2016;
 *   "Dji fly 20250906 194826 178 1757202678990 photo.jpg" and
 *   "Dji fly 20250906 195018 180 1757202679335 photo.jpg", Colton Soloviev,
 *   CC BY 4.0, 6 Sep 2025;
 *   "A steeply-angled-up shot of Lucas Oil Stadium in Indianapolis at
 *   night.jpg", Shocksingularity, CC0, 22 Oct 2022: signs and windows lit;
 *   "Lucas Oil Stadium - June 2012 02.jpg", Jun Wang, CC BY-SA 2.0,
 *   18 Jun 2012: a corner with its piers, bands and glazed bays.
 */
import { Part, writeGlb, type V3 } from './mesh'
import { PALETTE, finish } from './palette'
import { Pen, strokes } from './lettering'
import { add, box, earclip, mix, mul, quad, tri, unit } from './la-dodger-stadium'

type XY = [number, number]
type Mat = 'brick' | 'stone' | 'roof' | 'win' | 'steel' | 'red'
type P = Record<Mat, Part>
const UP: V3 = [0, 0, 1], DOWN: V3 = [0, 0, -1]

// ---------------------------------------------------------------------------
// Facades: a wall runs along `e` from `o`, `n` looks out of it. A point on it
// is (u along the wall, d out of it, z up).
interface Face { o: XY, e: XY, n: XY }
const at = (f: Face, u: number, d: number, z: number): V3 => [f.o[0] + f.e[0] * u + f.n[0] * d, f.o[1] + f.e[1] * u + f.n[1] * d, z]
const nrm = (f: Face, s = 1): V3 => [f.n[0] * s, f.n[1] * s, 0], along = (f: Face, s = 1): V3 => [f.e[0] * s, f.e[1] * s, 0]
/** A flat rectangle on the face, `d` out of it. */
const pane = (p: Part, f: Face, u0: number, u1: number, z0: number, z1: number, d: number, s = 1) => quad(p, at(f, u0, d, z0), at(f, u1, d, z0), at(f, u1, d, z1), at(f, u0, d, z1), nrm(f, s))
/** A block on the face; `skip` as in box(): 0 along, 1 out, 2 up. */
const block = (p: Part, f: Face, u0: number, u1: number, d0: number, d1: number, z0: number, z1: number, skip = '-1-2') =>
  box(p, at(f, (u0 + u1) / 2, (d0 + d1) / 2, (z0 + z1) / 2), [along(f), nrm(f), UP], [(u1 - u0) / 2, (d1 - d0) / 2, (z1 - z0) / 2], skip)
/** A profile in (d, z) drawn out along the wall, all sides closed. */
function prism(p: Part, f: Face, u0: number, u1: number, q: XY[]) {
  let a = 0
  q.forEach((v, i) => { const w = q[(i + 1) % q.length]; a += v[0] * w[1] - w[0] * v[1] })
  q.forEach((v, i) => {
    const w = q[(i + 1) % q.length], s = Math.sign(a), h = add(mul(nrm(f), (w[1] - v[1]) * s), [0, 0, -(w[0] - v[0]) * s])
    quad(p, at(f, u0, v[0], v[1]), at(f, u1, v[0], v[1]), at(f, u1, w[0], w[1]), at(f, u0, w[0], w[1]), h)
  })
  for (const [i, j, k] of earclip(q)) for (const [u, s] of [[u0, -1], [u1, 1]]) tri(p, at(f, u, ...q[i]), at(f, u, ...q[j]), at(f, u, ...q[k]), along(f, s))
}

/** An opening: rectangle, or with `rise` an arch that springs at z1 and tops out at z1 + rise. */
interface Hole { u0: number, u1: number, z0: number, z1: number, rise?: number, deep?: number, nu?: number, nz?: number, bands?: [number, number][], seg?: number, blind?: boolean }
/** A wall with openings: recessed panes, reveals, and in the detail the glazing bars. */
function wall(p: P, f: Face, u0: number, u1: number, z0: number, z1: number, holes: Hole[], detail: boolean, m: Mat = 'brick') {
  const top = (h: Hole) => h.z1 + (h.rise ?? 0)
  if (!detail) pane(p[m], f, u0, u1, z0, z1, 0) // the low lays its panes on the wall
  else {
  const zs = [...new Set([z0, z1, ...holes.flatMap(h => [h.z0, top(h)])])].filter(z => z >= z0 && z <= z1).sort((a, b) => a - b)
  for (let i = 0; i + 1 < zs.length; i++) {
    const a = zs[i], b = zs[i + 1], cut = holes.filter(h => h.z0 < b - 1e-6 && top(h) > a + 1e-6).sort((x, y) => x.u0 - y.u0)
    let u = u0
    for (const h of [...cut, { u0: u1, u1 }]) { if (h.u0 > u + 1e-6) pane(p[m], f, u, h.u0, a, b, 0); u = h.u1 }
  }
  }
  for (const h of holes) {
    if (h.blind && !detail) continue
    const g = h.blind ? m : 'win'
    const back = detail ? -(h.deep ?? 0.6) : 0.08, n = h.rise ? h.seg ?? (detail ? 10 : 6) : 0, c = (h.u0 + h.u1) / 2, w = (h.u1 - h.u0) / 2
    // reveals
    if (detail) for (const [u, s] of [[h.u0, 1], [h.u1, -1]]) quad(p[m], at(f, u, 0, h.z0), at(f, u, back, h.z0), at(f, u, back, h.z1), at(f, u, 0, h.z1), along(f, s))
    if (detail) quad(p[m], at(f, h.u0, 0, h.z0), at(f, h.u1, 0, h.z0), at(f, h.u1, back, h.z0), at(f, h.u0, back, h.z0), UP)
    pane(p[g], f, h.u0, h.u1, h.z0, h.z1, back)
    const arc = (i: number): XY => { // a segment of a circle through both springers
      const r = h.rise!, R = (w * w + r * r) / (2 * r), a0 = 2 * Math.atan2(r, w), a = -a0 + (2 * a0 * i) / n
      return [c + R * Math.sin(a), h.z1 + r - R + R * Math.cos(a)]
    }
    if (h.rise) for (let i = 0; i < n; i++) {
      const [ua, za] = arc(i), [ub, zb] = arc(i + 1), um = (ua + ub) / 2
      tri(p[g], at(f, c, back, h.z1), at(f, ua, back, za), at(f, ub, back, zb), nrm(f))
      if (!detail) continue
      tri(p[m], at(f, um < c ? h.u0 : h.u1, 0, top(h)), at(f, ua, 0, za), at(f, ub, 0, zb), nrm(f))
      quad(p[m], at(f, ua, 0, za), at(f, ub, 0, zb), at(f, ub, back, zb), at(f, ua, back, za), [f.e[0] * (c - um), f.e[1] * (c - um), h.z1 - top(h) - 1])
    } else if (detail) quad(p[m], at(f, h.u0, 0, h.z1), at(f, h.u1, 0, h.z1), at(f, h.u1, back, h.z1), at(f, h.u0, back, h.z1), DOWN)
    if (!detail || h.blind) continue
    for (const [a, b] of h.bands ?? []) pane(p.steel, f, h.u0, h.u1, a, b, back + 0.16)
    const roofAt = (u: number) => { if (!h.rise) return h.z1; const r = h.rise, R = (w * w + r * r) / (2 * r); return h.z1 + r - R + Math.sqrt(Math.max(0, R * R - (u - c) ** 2)) }
    const nu = h.nu ?? Math.max(2, Math.round((2 * w) / 1.9)), nz = h.nz ?? Math.max(2, Math.round((h.z1 - h.z0) / 2.1)), t = 0.09
    for (let i = 1; i < nu; i++) { const u = mix(h.u0, h.u1, i / nu); pane(p.steel, f, u - t, u + t, h.z0, roofAt(u) - 0.05, back + 0.08) }
    for (let i = 1; i <= nz; i++) { const z = mix(h.z0, h.z1, i / nz) - (i === nz && !h.rise ? t : 0); pane(p.steel, f, h.u0, h.u1, z - t, z + t, back + 0.08) }
  }
}

/** A brick buttress on a stone foot: wider below the set-off at `zs`, a sloped stone head on each part. */
function pier(p: P, f: Face, u: number, w: number, zt: number, detail: boolean, o: { zs?: number, dl?: number, du?: number, z0?: number, back?: number } = {}) {
  const { zs = 11, dl = 2.5, du = 1.5, z0 = 0, back = -1.4 } = o, h = w / 2
  const cap = (d: number, z: number, b: number, H: number): XY[] => [[b, z - H], [d + 0.15, z - H], [d + 0.15, z - H * 0.45], ...(detail ? [[Math.max(b + 0.3, d * 0.35), z]] as XY[] : []), [b, z]]
  prism(p.stone, f, u - h - 0.15, u + h + 0.15, cap(du, zt, back, 3.4))
  if (!detail) {
    block(p.brick, f, u - h, u + h, back, du, z0, zt - 3.4, zt > 35 && back < 0 ? '-2+2' : '-1-2+2')
    return
  }
  block(p.brick, f, u - h, u + h, back, du, zs, zt - 3.4, zt > 35 && back < 0 ? '-2+2' : '-1-2+2')
  block(p.brick, f, u - h, u + h, 0, dl, 2.3, zs - 1.4, '-1-2+2')
  prism(p.stone, f, u - h - 0.15, u + h + 0.15, [[0, zs - 1.4], [dl + 0.15, zs - 1.4], [dl + 0.15, zs - 0.4], [du - 0.05, zs + 1], [0, zs + 1]])
  block(p.stone, f, u - h - 0.15, u + h + 0.15, 0, dl + 0.2, z0, 2.3)
}
/** A thin stone course on the face. */
const course = (p: P, f: Face, u0: number, u1: number, z: number, h = 0.55, d = 0.12) => block(p.stone, f, u0, u1, 0, d, z, z + h, '-1')

/** Upright walls on a ring, outside to the right of a counter-clockwise run, each edge up to `z1`. */
function ringWalls(p: Part, q: XY[], z0: number, z1: (v: XY) => number, skip: (i: number) => boolean = () => false) {
  const s = Math.sign(area(q))
  q.forEach((a, i) => { if (skip(i)) return; const b = q[(i + 1) % q.length]; quad(p, [...a, z0], [...b, z0], [...b, z1(b)], [...a, z1(a)], [(b[1] - a[1]) * s, -(b[0] - a[0]) * s, 0]) })
}
const area = (q: XY[]) => q.reduce((s, a, i) => { const b = q[(i + 1) % q.length]; return s + a[0] * b[1] - b[0] * a[1] }, 0) / 2
const cap = (p: Part, q: XY[], z: (v: XY) => number) => { for (const [i, j, k] of earclip(q)) tri(p, [...q[i], z(q[i])], [...q[j], z(q[j])], [...q[k], z(q[k])], UP) }
/** The ring moved outward by d (right angles only). */
function grow(q: XY[], d: number): XY[] {
  const s = Math.sign(area(q))
  return q.map((v, i) => {
    const a = q[(i + q.length - 1) % q.length], b = q[(i + 1) % q.length], n1 = unit([(v[1] - a[1]) * s, -(v[0] - a[0]) * s, 0]), n2 = unit([(b[1] - v[1]) * s, -(b[0] - v[0]) * s, 0])
    return [v[0] + (n1[0] + n2[0]) * d, v[1] + (n1[1] + n2[1]) * d]
  })
}
/** A coping round a flat roof: outer face, top and drip. */
function coping(p: Part, q: XY[], z0: number, z1: number, out: number, inn: number, skip: (i: number) => boolean = () => false) {
  const A = grow(q, out), B = grow(q, -inn), n = q.length
  for (let i = 0; i < n; i++) {
    if (skip(i)) continue
    const j = (i + 1) % n, h: V3 = [(A[j][1] - A[i][1]) * Math.sign(area(q)), -(A[j][0] - A[i][0]) * Math.sign(area(q)), 0]
    quad(p, [...A[i], z0], [...A[j], z0], [...A[j], z1], [...A[i], z1], h)
    quad(p, [...A[i], z1], [...A[j], z1], [...B[j], z1], [...B[i], z1], UP)
    quad(p, [...A[i], z0], [...A[j], z0], [...q[j], z0], [...q[i], z0], DOWN)
    quad(p, [...B[i], z0], [...B[j], z0], [...B[j], z1], [...B[i], z1], mul(h, -1))
  }
}

// ---------------------------------------------------------------------------
// Measures (metres over the street)
/** The map's street stands this far over the lowest ground under the outline, where the model's zero lies. */
const STREET = 2.2
const GX = 62.3, GY = 130.5, GB = 126 // gable walls: half width, face, back
const POD = 34.8 // podium roof
const WALL = 103.8, WEND = 102.8, METAL = 101.9
const zRoof = (x: number) => 57.2 - 0.2333 * (Math.abs(x) - 52.5) // side roofs
const TRUSS = [-88, -44, 0, 44, 88]
/** Podium ring, counter-clockwise from the south-east; the gable walls are part of it. */
const Q: XY[] = [[GX, 122.5], [85, 122.5], [85, 119.5], [88.8, 119.5], [88.8, 115.5], [92.3, 115.5], [92.3, 94.5], [WEND, 94.5], [WEND, 65], [WALL, 65]]
const PODIUM: XY[] = (() => {
  const ne: XY[] = [...Q].reverse(), nw = Q.map(([x, y]): XY => [-x, y]), sw = [...Q].reverse().map(([x, y]): XY => [-x, -y]), se = Q.map(([x, y]): XY => [x, -y])
  return [...ne, ...nw, ...sw, ...se]
})()
const sides = [1, -1]
const gable = (t: number): Face => ({ o: [0, t * GY], e: [-t, 0], n: [0, t] })
const flank = (s: number): Face => ({ o: [s * WALL, 0], e: [0, s], n: [s, 0] })

function gables(p: P, detail: boolean) {
  for (const t of sides) {
    const f = gable(t), holes: Hole[] = []
    // the great window: 73 m wide under a flat arch
    holes.push({ u0: -36.6, u1: 36.6, z0: 24.4, z1: 56, rise: 6.5, deep: 1.2, nu: 14, nz: 9, seg: detail ? 20 : 10, bands: [[50.2, 51.4]] })
    for (const u of [-33, -22, -11, 0, 11, 22, 33]) {
      holes.push({ u0: u - 3.2, u1: u + 3.2, z0: 0.5, z1: 5.9, rise: 3, deep: 1.3, nu: 4, nz: 2 })
      holes.push({ u0: u - 3.7, u1: u + 3.7, z0: 12.6, z1: 21.9, bands: [[17.2, 17.8]] })
    }
    for (const u of [-54.8, -44, 44, 54.8]) {
      holes.push({ u0: u - 3.5, u1: u + 3.5, z0: 0.5, z1: 9.4 }, { u0: u - 3.5, u1: u + 3.5, z0: 12.6, z1: 22.6, bands: [[17.2, 17.8]] })
    }
    wall(p, f, -GX, GX, 0, 69, holes, detail)
    tri(p.brick, at(f, -45, 0, 69), at(f, 45, 0, 69), at(f, 0, 0, 80), nrm(f))
    if (!detail) {
      for (let i = 1; i < 7; i++) { const u = -36.6 + 73.2 * i / 7; pane(p.steel, f, u - 0.35, u + 0.35, 24.4, 55.8 + 6.4 * (1 - (u / 36.6) ** 2), 0.15) }
      pane(p.steel, f, -36.6, 36.6, 50, 51.4, 0.22)
    } else { // mullions that carry the great window
      for (let i = 1; i < 14; i++) { const u = -36.6 + 73.2 * i / 14; block(p.steel, f, u - 0.22, u + 0.22, -1.1, -0.65, 24.4, 55.9 + 6.5 * (1 - (u / 36.6) ** 2), '-1-2+2') }
      block(p.steel, f, -36.6, 36.6, -1.1, -0.6, 50.2, 51.4, '-1-0+0')
    }
    // back over the roof, ends, coping
    const back = GY - GB, top: XY[] = [[-GX, 69], [-45, 69], [0, 80], [45, 69], [GX, 69]]
    for (let i = 0; i < 4; i++) {
      const [a, za] = top[i], [b, zb] = top[i + 1]
      quad(p.brick, at(f, a, -back, 50), at(f, b, -back, 50), at(f, b, -back, zb), at(f, a, -back, za), nrm(f, -1))
      const o = 0.35, x0 = i ? a : a - o, x1 = i < 3 ? b : b + o, E = (u: number, d: number, z: number, dz: number) => at(f, u, d, z + dz)
      quad(p.stone, E(x0, o, za, 0.35), E(x1, o, zb, 0.35), E(x1, -back - o, zb, 0.35), E(x0, -back - o, za, 0.35), UP)
      for (const [d, s] of [[o, 1], [-back - o, -1]]) quad(p.stone, E(x0, d, za, -0.75), E(x1, d, zb, -0.75), E(x1, d, zb, 0.35), E(x0, d, za, 0.35), nrm(f, s))
      for (const [d0, d1] of [[0, o], [-back - o, -back]]) quad(p.stone, E(x0, d0, za, -0.75), E(x1, d0, zb, -0.75), E(x1, d1, zb, -0.75), E(x0, d1, za, -0.75), DOWN)
    }
    for (const s of sides) {
      quad(p.brick, at(f, s * GX, 0, POD), at(f, s * GX, -back, POD), at(f, s * GX, -back, 69), at(f, s * GX, 0, 69), along(f, s))
      quad(p.brick, at(f, s * GX, 0, 0), at(f, s * GX, -8, 0), at(f, s * GX, -8, POD), at(f, s * GX, 0, POD), along(f, s))
      const o = 0.35; quad(p.stone, at(f, s * (GX + o), o, 68.25), at(f, s * (GX + o), -back - o, 68.25), at(f, s * (GX + o), -back - o, 69.35), at(f, s * (GX + o), o, 69.35), along(f, s))
      quad(p.stone, at(f, s * GX, 0, 68.25), at(f, s * (GX + o), o, 68.25), at(f, s * (GX + o), -back - o, 68.25), at(f, s * GX, -back, 68.25), DOWN)
    }
    // piers: three tall ones at each side of the window, six short ones under it
    for (const u of [5.5, 16.45, 27.4]) for (const s of sides) pier(p, f, s * u, 3, 23.2, detail, { back: 0 })
    for (const u of [38.4, 49.35, 60.3]) for (const s of sides) pier(p, f, s * u, 3, 38.8, detail, { back: 0 })
    // courses
    course(p, f, -36.9, 36.9, 23.6, 0.6, 0.3)
    if (detail) for (const s of sides) for (const z of [24.2, 29, 34]) for (const [a, b] of [[50.85, 58.8], [61.8, GX]]) course(p, f, Math.min(a * s, b * s), Math.max(a * s, b * s), z)
    if (detail) for (const u of [-33, -22, -11, 0, 11, 22, 33]) course(p, f, u - 3.98, u + 3.98, 11.4, 0.45)
  }
}

function flanks(p: P, detail: boolean) {
  for (const s of sides) {
    const f = flank(s), holes: Hole[] = [], tall = (c: number, w: number): Hole => ({ u0: c - w, u1: c + w, z0: 0.5, z1: 33.6, bands: [[30.6, 33.6], [23.6, 24.8], [17.2, 18.4], [10.4, 11.6]] })
    holes.push(tall(0, 4.1), tall(44, 4.1), tall(-44, 4.1))
    for (const c of [11, 22, 33]) for (const k of sides) holes.push({ u0: k * c - 3.9, u1: k * c + 3.9, z0: 12, z1: 31, bands: [[17.2, 18.4], [23.6, 24.8]] })
    for (const k of sides) holes.push({ u0: k * 54.9 - 3.5, u1: k * 54.9 + 3.5, z0: 13, z1: 31, bands: [[17.8, 18.8], [23.8, 24.8]] }, { u0: k * 54.9 - 3.5, u1: k * 54.9 + 3.5, z0: 0.5, z1: 9.6 })
    wall(p, f, -65, 65, 0, POD, holes, detail)
    for (const u of [5.5, 16.5, 27.5, 38.5, 49.5]) for (const k of sides) pier(p, f, k * u, 2.7, 39.4, detail)
    if (detail) for (const [a, b] of [[-58, -50.9], [-37.1, -28.9], [-26.1, -17.9], [-15.1, -6.9], [6.9, 15.1], [17.9, 26.1], [28.9, 37.1], [50.9, 58]]) course(p, f, a, b, 32.1)
    // the ends beyond the towers
    for (const k of sides) {
      const g: Face = { o: [s * WEND, 0], e: [0, k], n: [s, 0] }
      wall(p, g, 65, 94.5, 0, POD, [
        { u0: 74.4, u1: 83.4, z0: 13, z1: 31, bands: [[17.8, 18.8], [23.8, 24.8]] }, { u0: 74.4, u1: 83.4, z0: 0.5, z1: 9.6 },
        { u0: 87, u1: 91.6, z0: 0.5, z1: 33.6, bands: [[30.6, 33.6], [23.6, 24.8], [17.2, 18.4], [10.4, 11.6]] },
      ], detail)
      pier(p, g, 85.2, 2.7, 34.4, detail, { back: 0 }); pier(p, g, 93.1, 2.7, 34.4, detail, { back: 0 })
      if (detail) course(p, g, 73.2, 83.7, 32.1)
      tower(p, s, k, detail)
      corner(p, s, k, detail)
    }
    porches(p, f, detail)
  }
}

/** Stair tower: brick shaft with a glazed slot, stone foot, stone head with an arched niche. */
function tower(p: P, s: number, k: number, detail: boolean) {
  const X = 106.5, f: Face = { o: [s * X, k * 65.7], e: [0, k], n: [s, 0] }, W = 7.1, D = 8.5
  const slot: Hole = { u0: -2.1, u1: 2.1, z0: 12.2, z1: 36.4, nu: 3, nz: 12 }, door: Hole = { u0: -2.1, u1: 2.1, z0: 0.5, z1: 9 }
  wall(p, f, -W, W, 11, 37.4, [slot], detail)
  wall(p, f, -W, W, 0, 11, [door], detail, 'stone')
  for (const e of sides) {
    for (const [m, a, b] of [['stone', 0, 11], ['brick', 11, 37.4]] as [Mat, number, number][]) quad(p[m], at(f, e * W, 0, a), at(f, e * W, -D, a), at(f, e * W, -D, b), at(f, e * W, 0, b), along(f, e))
    // buttresses either side of the slot
    block(p.brick, f, e > 0 ? 3.1 : -6.7, e > 0 ? 6.7 : -3.1, 0, 0.7, 11.9, 37.4, '-1-2+2')
    block(p.stone, f, e > 0 ? 3 : -6.8, e > 0 ? 6.8 : -3, 0, 0.85, 0, 11.9)
  }
  // head: a broad block, a narrower one on it with the niche, sloped shoulders
  block(p.stone, f, -W - 0.15, W + 0.15, -7.9, 1, 37.4, 41.4, '')
  block(p.stone, f, -5.2, 5.2, -7.4, 0.4, 41.4, 49.7, '+1-2')
  wall(p, { ...f, o: [f.o[0] + s * 0.4, f.o[1]] }, -5.2, 5.2, 41.4, 49.7, [{ u0: -2.3, u1: 2.3, z0: 42.2, z1: 45.2, rise: 2.25, deep: 0.7, seg: 12, blind: true }], detail, 'stone')
  // the stone bars that stand in the blind niche
  if (detail) for (const u of [-0.8, 0.8]) block(p.stone, f, u - 0.2, u + 0.2, -0.3, 0.2, 42.2, 46.9, '-1-2')
  for (const e of sides) prism2(p.stone, f, e)
}
/** The sloped shoulder of a tower's head. */
function prism2(p: Part, f: Face, e: number) {
  const a = 5.2 * e, b = 7.1 * e, d0 = -6.9, d1 = 0.7, z = 41.4, zt = 45.4
  quad(p, at(f, b, d0, z), at(f, b, d1, z), at(f, a, d1, zt), at(f, a, d0, zt), add(along(f, e), UP))
  for (const [d, s] of [[d0, -1], [d1, 1]]) tri(p, at(f, a, d, z), at(f, b, d, z), at(f, a, d, zt), nrm(f, s))
  quad(p, at(f, a, 0.4, z), at(f, a, d1, z), at(f, a, d1, zt), at(f, a, 0.4, zt), along(f, -e))
}

/** The gate porches: three round arches each, 11 m high. */
function porches(p: P, f: Face, detail: boolean) {
  const D = 4.9
  for (const k of sides) {
    const g: Face = { ...f, o: [f.o[0] + f.n[0] * D, 0] }, a = k > 0 ? 4.3 : -39.5, b = k > 0 ? 39.5 : -4.3
    wall(p, g, a, b, 0, 10, [11, 22, 33].map(c => ({ u0: k * c - 2.9, u1: k * c + 2.9, z0: 0.5, z1: 5.9, rise: 2.8, deep: 1.2, nu: 4, nz: 2 })), detail)
    for (const [u, s] of [[a, -1], [b, 1]]) quad(p.brick, at(g, u, 0, 0), at(g, u, -D, 0), at(g, u, -D, 10), at(g, u, 0, 10), along(g, s))
    block(p.stone, g, a - 0.25, b + 0.25, -D, 0.3, 10, 11.1, '-1')
    for (const [c, w] of [[5.95, 1.6], [16.5, 1.9], [27.5, 1.9], [37.85, 1.6]]) {
      block(p.stone, g, k * c - w, k * c + w, 0, 0.35, 0, 2.6)
      if (detail) { block(p.brick, g, k * c - w * 0.6, k * c + w * 0.6, 0, 0.3, 2.6, 10, '-1-2+2'); block(p.stone, g, k * c - w * 0.6, k * c + w * 0.6, -0.6, 0.45, 10.02, 11.9, '') }
    }
  }
}

/** Corner building: glazed bays to the end and to the flank, pleated brick corner, blank wall beside the truss leg. */
function corner(p: P, s: number, k: number, detail: boolean) {
  const end: Face = { o: [0, k * 122.5], e: [s, 0], n: [0, k] }, side: Face = { o: [s * 92.3, 0], e: [0, k], n: [s, 0] }, blank: Face = { o: [0, k * 94.5], e: [s, 0], n: [0, k] }
  const bay = (a: number, b: number): Hole[] => [{ u0: a, u1: b, z0: 26, z1: 31.2 }, { u0: a, u1: b, z0: 10.2, z1: 24.8, bands: [[17, 18]] }, { u0: a, u1: b, z0: 0.5, z1: 7.8 }]
  wall(p, end, GX, 85, 0, POD, [...bay(63.4, 69.4), ...bay(72.8, 80.9)], detail)
  pier(p, end, 71.1, 2.7, 33.4, detail, { zs: 9.6, back: 0 }); pier(p, end, 83.3, 3, 33.4, detail, { zs: 9.6, back: 0 })
  wall(p, side, 94.5, 115.5, 0, POD, [...bay(97, 103.3), ...bay(107.9, 114.2)], detail)
  pier(p, side, 105.6, 2.7, 33.4, detail, { zs: 9.6, back: 0 })
  wall(p, blank, 92.3, WEND, 0, POD, [{ u0: 95, u1: 98.6, z0: 0.5, z1: 3.2, deep: 0.3, nu: 4, nz: 2 }], detail)
  const doors = detail && s > 0 && k < 0
  const pleat: XY[] = [[85, 122.5], [85, 119.5], [88.8, 119.5], [88.8, 115.5], [92.3, 115.5]]
  for (let i = 0; i < 4; i++) {
    const [a, b] = [pleat[i], pleat[i + 1]], n: V3 = i % 2 ? [0, k, 0] : [s, 0, 0], A = (z: number): V3 => [s * a[0], k * a[1], z], B = (z: number): V3 => [s * b[0], k * b[1], z]
    quad(p.brick, A(0), B(0), B(POD), A(POD), n)
    const q = (v: XY, z: number): V3 => [s * (v[0] + 0.15), k * (v[1] + 0.15), z]
    if (doors && (i === 1 || i === 2)) continue
    quad(p.stone, q(a, 0), q(b, 0), q(b, 2.3), q(a, 2.3), n)
    quad(p.stone, q(a, 2.3), q(b, 2.3), B(2.3), A(2.3), UP)
    // closed ends, where no next plinth follows
    const t: V3 = i % 2 ? [s, 0, 0] : [0, -k, 0]
    if (i === 0 || (doors && i === 3)) quad(p.stone, q(a, 0), A(0), A(2.3), q(a, 2.3), mul(t, -1))
    if (i === 3 || (doors && i === 0)) quad(p.stone, q(b, 0), B(0), B(2.3), q(b, 2.3), t)
  }
  block(p.stone, blank, 92.6, 94.6, 0, 0.15, 0, 2.6); block(p.stone, blank, 99, WEND, 0, 0.15, 0, 2.6)
  if (!doors) return
  // south-east corner only: canopies on rods over the doors, one of them round the middle pleat
  const e2: Face = { o: [0, k * 119.5], e: [s, 0], n: [0, k] }, s2: Face = { o: [s * 88.8, 0], e: [0, k], n: [s, 0] }
  for (const [f, a, b, d] of [[end, 63.2, 69.6, 2.8], [end, 72.6, 81.7, 2.8], [side, 96.7, 104.1, 2.8], [side, 107.1, 114.5, 2.8], [e2, 85.2, 91, 2.2], [s2, 115.7, 119.5, 2.2]] as [Face, number, number, number][]) {
    block(p.steel, f, a, b, 0.1, d, 3.1, 3.3, '')
    for (const u of [a + 0.9, Math.min(b - 0.9, f === e2 ? 88 : 999)]) prism(p.steel, f, u - 0.07, u + 0.07, [[0.1, 5.7], [0.1, 5.5], [d - 0.5, 3.3], [d - 0.3, 3.3]])
  }
  for (const [f, a, b] of [[e2, 85.5, 88.4], [s2, 115.9, 119.1]] as [Face, number, number][]) {
    block(p.win, f, a, b, 0, 0.1, 0.5, 2.95, '-1')
    for (const t of [0.25, 0.5, 0.75]) { const u = a + (b - a) * t; block(p.steel, f, u - 0.08, u + 0.08, 0, 0.22, 0.4, 3.05, '-1') }
  }
}

/** Upper parts: podium roof, metal-clad shoulders of the bowl, plant blocks, raised roof. */
function upper(p: P, detail: boolean) {
  cap(p.roof, PODIUM, () => POD)
  coping(p.stone, PODIUM, POD - 0.7, POD + 0.35, 0.2, 0.5, i => { const a = PODIUM[i], b = PODIUM[(i + 1) % PODIUM.length]; return Math.abs(a[0] - b[0]) > 100 || (Math.abs(a[1]) === 65 && Math.abs(b[1]) === 65 && a[0] !== b[0]) })
  for (const s of sides) {
    // side roof with a slot for every truss leg
    const X0 = 47.5, XI = 99.2, h = 2.6, r: XY[] = [[X0, -91], [XI, -91], [XI, -85.4]]
    r.push([METAL, -85.4])
    for (const t of [-44, 0, 44]) r.push([METAL, t - h], [XI, t - h], [XI, t + h], [METAL, t + h])
    r.push([METAL, 85.4], [XI, 85.4], [XI, 91], [X0, 91])
    const m = r.map(([x, y]): XY => [s * x, y]), z = (v: XY) => zRoof(v[0])
    ringWalls(p.brick, m, POD - 0.3, z, i => i === m.length - 1)
    // roof in strips across, so that its slope stays plane
    cap(p.roof, m, z)
    for (const t of sides) {
      const q: XY[] = [[X0, 91], [GX, 91], [GX, GB], [X0, GB]].map(([x, y]): XY => [s * x, t * y])
      cap(p.roof, q, z)
      quad(p.brick, [s * GX, t * 91, POD - 0.3], [s * GX, t * GB, POD - 0.3], [s * GX, t * GB, zRoof(GX)], [s * GX, t * 91, zRoof(GX)], [s, 0, 0])
      // plant block with its cut-out corner
      const b: XY[] = [[GX, 91], [88, 91], [88, 111], [81, 111], [81, 118.5], [GX, 118.5]].map(([x, y]): XY => [s * x, t * y])
      ringWalls(p.brick, b, POD - 0.3, () => 43.7, i => i === 5 || i === 0)
      cap(p.roof, b, () => 43.7)
      if (detail) { coping(p.steel, b, 43.4, 44, 0.12, 0.4, i => i === 5 || i === 0); ducts(p, s, t) }
    }
    // white band under the raised roof, its posts and the dark sill
    for (const [y0, y1, zt] of [[-GB, -91.5, 65.6], [-91.5, 91.5, 68.6], [91.5, GB, 65.6]]) {
      quad(p.stone, [s * X0, y0, zRoof(X0) - 1.5], [s * X0, y1, zRoof(X0) - 1.5], [s * X0, y1, zt], [s * X0, y0, zt], [s, 0, 0])
    }
    if (detail) {
      for (const [y0, y1] of [[-86, -46], [-42, -2], [2, 42], [46, 86]]) for (let i = 1; i < 8; i++) { const y = mix(y0, y1, i / 8); quad(p.steel, [s * (X0 + 0.08), y - 0.12, 58.2], [s * (X0 + 0.08), y + 0.12, 58.2], [s * (X0 + 0.08), y + 0.12, 68.5], [s * (X0 + 0.08), y - 0.12, 68.5], [s, 0, 0]) }
    }
  }
  // raised roof and the two lower end roofs: dark fascia all round, a ridge in the middle
  const slab = (y0: number, y1: number, X: number, eave: number, ridge: number, deep: number, seams: number[]) => {
    for (const s of sides) {
      quad(p.roof, [s * X, y0, eave], [s * X, y1, eave], [0, y1, ridge], [0, y0, ridge], UP)
      quad(p.steel, [s * X, y0, eave - deep], [s * X, y1, eave - deep], [s * X, y1, eave], [s * X, y0, eave], [s, 0, 0])
      quad(p.steel, [s * X, y0, eave - deep], [s * X, y1, eave - deep], [s * 47.2, y1, eave - deep], [s * 47.2, y0, eave - deep], DOWN)
      const k = (ridge - eave) / X, S = (x: number, y: number, d: number): V3 => [s * x, y, ridge - k * x + d]
      if (detail) for (const x of seams) quad(p.steel, S(x - 0.12, y0 + 0.3, 0.08), S(x + 0.12, y0 + 0.3, 0.08), S(x + 0.12, y1 - 0.3, 0.08), S(x - 0.12, y1 - 0.3, 0.08), UP)
      for (const [y, t] of [[y0, -1], [y1, 1]]) if (Math.abs(y) < 100) quad(p.steel, [0, y, eave - deep], [s * X, y, eave - deep], [s * X, y, eave], [0, y, ridge], [0, t, 0]), quad(p.steel, [0, y, 66], [s * 47.5, y, 66], [s * 47.5, y, eave - deep], [0, y, eave - deep], [0, t, 0])
      // trim over the roof's ends, so that roof and fascia do not meet in a bare edge
      for (const [y, t] of [[y0, -1], [y1, 1]]) if (Math.abs(y) < 100) {
        const L = (x: number, dy: number, dz: number): V3 => [s * x, y + t * dy, ridge - k * x + dz]
        const c: XY[] = [[0.12, -0.3], [0.12, 0.12], [-0.25, 0.12], [-0.25, -0.3]], h: V3[] = [[0, t, 0], UP, [0, -t, 0], DOWN]
        c.forEach((a, i) => { const b = c[(i + 1) % 4]; if (i !== 2) quad(p.steel, L(0, ...a), L(X, ...a), L(X, ...b), L(0, ...b), h[i]); else quad(p.steel, L(0, ...a), L(X, ...a), L(X, a[0], -0.02), L(0, a[0], -0.02), h[i]) })
        quad(p.steel, L(X, ...c[0]), L(X, ...c[1]), L(X, ...c[2]), L(X, ...c[3]), [s, 0, 0])
      }
    }
  }
  slab(-91.5, 91.5, 49.5, 71.6, 83.2, 3.1, [9.5, 18.7, 28, 37.2, 46])
  for (const t of sides) slab(t > 0 ? 91.5 : -GB, t > 0 ? GB : -91.5, 48.5, 67.6, 78.4, 2.1, [9.5, 18.7, 28, 37.2])
}

/** Four bent ventilation ducts on a plant block. */
function ducts(p: P, s: number, t: number) {
  for (const path of [[[65.2, 105.2], [68, 107], [73, 111.6]], [[64.4, 101.3], [69.6, 103], [76, 109.2]], [[70, 95.4], [73.4, 99.6], [79, 106.8]], [[75.2, 94.8], [78, 98.4], [82, 103]]] as XY[][]) {
    const r = 1.05, z = 47, c: V3[] = []
    const v = path.map(([x, y]): XY => [s * x, t * y]), dir = (a: XY, b: XY) => unit([b[0] - a[0], b[1] - a[1], 0])
    const a = dir(v[0], v[1]), b = dir(v[1], v[2])
    c.push([v[0][0], v[0][1], 43.6], [v[0][0], v[0][1], z - 1.3], [v[0][0] + a[0] * 1.3, v[0][1] + a[1] * 1.3, z], [v[1][0], v[1][1], z], [v[2][0] - b[0] * 1.3, v[2][1] - b[1] * 1.3, z], [v[2][0], v[2][1], z - 1.3], [v[2][0], v[2][1], 43.6])
    tube(p.steel, c, r, 7)
  }
}
/** A round tube along a line of points, mitred at the bends. */
function tube(p: Part, c: V3[], r: number, n: number) {
  const side = unit([-(c[c.length - 1][1] - c[0][1]), c[c.length - 1][0] - c[0][0], 0]), rings = c.map((q, i) => {
    const a = i ? unit(add(q, mul(c[i - 1], -1))) : unit(add(c[1], mul(q, -1))), b = i < c.length - 1 ? unit(add(c[i + 1], mul(q, -1))) : a, d = unit(add(a, b))
    const k = side[0] * d[0] + side[1] * d[1], x = unit(add(side, mul(d, -k))), y: V3 = [d[1] * x[2] - d[2] * x[1], d[2] * x[0] - d[0] * x[2], d[0] * x[1] - d[1] * x[0]]
    return Array.from({ length: n }, (_, j): V3 => add(q, add(mul(x, r * Math.cos((2 * Math.PI * j) / n)), mul(y, r * Math.sin((2 * Math.PI * j) / n)))))
  })
  for (let i = 0; i + 1 < rings.length; i++) for (let j = 0; j < n; j++) { const m = (j + 1) % n, h = add(add(rings[i][j], rings[i][m]), mul(c[i], -2)); quad(p, rings[i][j], rings[i][m], rings[i + 1][m], rings[i + 1][j], h) }
}

/** A square steel bar between two points. */
function bar(p: Part, a: V3, b: V3, r: number, slim = false, ends = false) {
  const d = unit(add(b, mul(a, -1))), L = Math.hypot(b[0] - a[0], b[1] - a[1], b[2] - a[2]), x: V3 = Math.abs(d[1]) > 0.9 ? [1, 0, 0] : [0, 1, 0]
  const k = x[0] * d[0] + x[1] * d[1], s = unit(add(x, mul(d, -k))), t: V3 = [d[1] * s[2] - d[2] * s[1], d[2] * s[0] - d[0] * s[2], d[0] * s[1] - d[1] * s[0]]
  if (slim) { // three sides are enough in the low
    const c = [0, 1, 2].map(i => { const w = Math.PI / 2 + (i * 2 * Math.PI) / 3; return add(mul(s, r * 1.4 * Math.cos(w)), mul(t, r * 1.4 * Math.sin(w))) })
    c.forEach((v, i) => { const w = c[(i + 1) % 3]; quad(p, add(a, v), add(a, w), add(b, w), add(b, v), add(v, w)) })
    if (ends) for (const [q, k] of [[b, 1]] as [V3, number][]) tri(p, add(q, c[0]), add(q, c[1]), add(q, c[2]), mul(d, k))
  } else box(p, mul(add(a, b), 0.5), [d, s, t], [L / 2, r, r], ends ? '' : '-0+0')
}
/** The five box trusses on each side roof, standing on a lattice leg at the eave. */
function trusses(p: P, detail: boolean) {
  const n = detail ? 9 : 5, X1 = 101, x = (i: number) => mix(48.6, X1, i / n), zt = (v: number) => 66 - 0.238 * (v - 52.5), zb = (v: number) => zRoof(v) + 1.2, R = detail ? 0.3 : 0.42
  for (const s of sides) for (const y of TRUSS) {
    const T = (v: number, k: number, z: number): V3 => [s * v, y + k * 1.9, z]
    for (const k of sides) {
      bar(p.steel, T(47, k, zt(47)), T(102.2, k, zt(102.2)), 0.42, !detail, true); bar(p.steel, T(47, k, zb(47)), T(X1, k, zb(X1)), 0.36, !detail, true)
      for (let i = 0; i < n; i++) {
        const a = x(i), b = x(i + 1), up = i % 2
        bar(p.steel, T(a, k, up ? zt(a) : zb(a)), T(b, k, up ? zb(b) : zt(b)), R * 0.8, !detail)
        if (detail) bar(p.steel, T(b, k, zb(b)), T(b, k, zt(b)), R * 0.7)
      }
      // leg
      for (const v of [99.9, 101.9]) box(p.steel, T(v, k, (POD + zt(v)) / 2), [[1, 0, 0], [0, 1, 0], UP], [0.3, 0.3, (zt(v) - POD) / 2], '-2')
      const m = detail ? 6 : 2
      for (let i = 0; i < m; i++) { const a = mix(POD, zt(102) - 0.5, i / m), b = mix(POD, zt(102) - 0.5, (i + 1) / m), o = i % 2; bar(p.steel, T(o ? 101.9 : 99.9, k, a), T(o ? 99.9 : 101.9, k, b), 0.18, !detail) }
    }
    if (detail) {
      for (let i = 0; i <= n; i++) bar(p.steel, [s * x(i), y - 1.9, zt(x(i))], [s * x(i), y + 1.9, zt(x(i))], 0.16)
      for (let i = 0; i < 6; i++) { const a = mix(POD, zt(102) - 0.5, i / 6), b = mix(POD, zt(102) - 0.5, (i + 1) / 6), o = i % 2 ? 1 : -1; bar(p.steel, [s * 101.9, y - 1.9 * o, a], [s * 101.9, y + 1.9 * o, b], 0.18) }
    }
  }
}

// ---------------------------------------------------------------------------
// Lettering: LUCAS OIL in slab serifs, STADIUM in plain capitals

/** Centre-lines of the serif capitals, cap height 1. */
function serif(c: string): [XY[][], number] {
  const arc = (cx: number, cy: number, rx: number, ry: number, a0: number, a1: number, n: number): XY[] => Array.from({ length: n + 1 }, (_, i) => { const a = ((a0 + (a1 - a0) * i / n) * Math.PI) / 180; return [cx + rx * Math.cos(a), cy + ry * Math.sin(a)] })
  switch (c) {
    case 'L': return [[[[0, 0.94], [0.4, 0.94]], [[0.2, 0.94], [0.2, 0.06]], [[0, 0.06], [0.66, 0.06], [0.7, 0.32]]], 0.72]
    case 'U': return [[[[0, 0.94], [0.36, 0.94]], [[0.18, 0.94], [0.18, 0.36], ...arc(0.45, 0.33, 0.27, 0.27, 180, 360, 6), [0.72, 0.94]], [[0.58, 0.94], [0.86, 0.94]]], 0.86]
    case 'C': return [[arc(0.42, 0.5, 0.36, 0.44, 40, 320, 10), [[0.7, 0.96], [0.7, 0.7]]], 0.78]
    case 'A': return [[[[0.12, 0.06], [0.44, 0.94], [0.78, 0.06]], [[0.24, 0.34], [0.66, 0.34]], [[0, 0.06], [0.26, 0.06]], [[0.6, 0.06], [0.94, 0.06]]], 0.94]
    case 'S': return [[[[0.62, 0.72], [0.6, 0.86], [0.4, 0.94], [0.18, 0.88], [0.1, 0.72], [0.18, 0.58], [0.5, 0.45], [0.62, 0.3], [0.54, 0.12], [0.34, 0.05], [0.14, 0.12], [0.08, 0.3]]], 0.7]
    case 'O': return [[arc(0.44, 0.5, 0.36, 0.44, 0, 360, 14)], 0.88]
    case 'I': return [[[[0, 0.94], [0.42, 0.94]], [[0.21, 0.94], [0.21, 0.06]], [[0, 0.06], [0.42, 0.06]]], 0.42]
  }
  return [[], 0.3]
}
function plain(c: string): [XY[][], number] {
  switch (c) {
    case 'S': return serif('S')
    case 'T': return [[[[0, 0.92], [0.72, 0.92]], [[0.36, 0.92], [0.36, 0]]], 0.72]
    case 'A': return [[[[0.04, 0], [0.42, 0.94], [0.8, 0]], [[0.18, 0.28], [0.66, 0.28]]], 0.84]
    case 'D': return [[[[0.09, 0.08], [0.09, 0.92], [0.34, 0.92], [0.58, 0.82], [0.7, 0.62], [0.7, 0.38], [0.58, 0.18], [0.34, 0.08], [0.09, 0.08]]], 0.78]
    case 'I': return [[[[0.09, 0], [0.09, 1]]], 0.18]
    case 'U': return [[[[0.09, 1], [0.09, 0.34], [0.18, 0.15], [0.38, 0.08], [0.58, 0.15], [0.67, 0.34], [0.67, 1]]], 0.76]
    case 'M': return [[[[0.09, 0], [0.12, 0.96], [0.48, 0.2], [0.84, 0.96], [0.87, 0]]], 0.96]
  }
  return [[], 0.3]
}
/** A word fitted into the box u0..u1 × v0..v1 of `place`. */
function sign(part: Part, t: string, glyph: (c: string) => [XY[][], number], u0: number, u1: number, v0: number, v1: number, weight: number, depth: number, gap: number, place: (u: number, v: number, w: number) => V3, slant = 0) {
  const pen = new Pen(); let u = 0
  for (const c of t) { const [ls, w] = glyph(c); for (const l of ls) { pen.moveTo([l[0][0] + u, l[0][1]]); l.slice(1).forEach(q => pen.lineTo([q[0] + u, q[1]])) } u += w + gap }
  const W = u - gap, kx = (u1 - u0) / W, ky = v1 - v0
  strokes(part, pen.paths.map(l => l.map(([x, y]): XY => [x * kx / ky, y])), { width: weight, depth, back: true, place: (x, y, w) => place(u0 + (x + slant * (y - 0.5)) * ky, v0 + y * ky, w) })
}
function lettering(p: P) {
  for (const t of sides) { // both gables
    const f = gable(t), pl = (u: number, v: number, w: number) => at(f, u, 0.25 + w, v)
    sign(p.red, 'LUCAS OIL', serif, -16.8, 16.2, 68.8, 73.2, 0.17, 1, 0.12, pl, 0.2)
    sign(p.stone, 'STADIUM', plain, -12.1, 11.6, 64.6, 67.8, 0.19, 1, 0.16, pl)
  }
  for (const s of sides) { // both long sides, on a steel frame before the metal wall
    const f = flank(s), D = 0.4, pl = (u: number, v: number, w: number) => at(f, u, D + w, v)
    sign(p.red, 'LUCAS OIL', serif, -17.6, 19.4, 44.2, 49.2, 0.17, 1, 0.12, pl, 0.2)
    sign(p.stone, 'STADIUM', plain, -11.8, 14.2, 39.7, 42.7, 0.19, 1, 0.16, pl)
    for (const z of [40.2, 42.3, 44.8, 48.6]) block(p.steel, f, z < 43 ? -13 : -18, z < 43 ? 15.4 : 19.8, D - 0.36, D - 0.1, z - 0.13, z + 0.13, '')
    for (const u of [-17.4, -11.4, -5.5, 7.4, 13.3, 19.2]) block(p.steel, f, u - 0.14, u + 0.14, -0.66, -0.02 + D - 0.36, POD, 49, '-2')
  }
  // painted on the raised roof's east slope, read from the east
  const k = 11.6 / 49.5, L = Math.hypot(1, k), R = (up: number) => (u: number, v: number, w: number): V3 => { const x = up - v / L; return [x + (k / L) * (0.06 + w), u, 83.2 - k * x + (0.06 + w) / L] }
  sign(p.stone, 'LUCAS OIL', serif, -37.6, 38.7, 0, 9.4, 0.17, 0.1, 0.12, R(21.6), 0.2)
  sign(p.stone, 'STADIUM', plain, -24.4, 24.9, 0, 5.6, 0.19, 0.1, 0.16, R(32.1))
}

export function build(detail: boolean) {
  const parts: P = { brick: new Part(), stone: new Part(), roof: new Part(), win: new Part(), steel: new Part(), red: new Part() }
  gables(parts, detail)
  flanks(parts, detail)
  upper(parts, detail)
  trusses(parts, detail)
  if (detail) lettering(parts)
  // up to the drawn street; the feet of the walls stay down at the lowest ground
  for (const q of Object.values(parts)) for (let i = 1; i < q.pos.length; i += 3) if (q.pos[i] > 1e-6) q.pos[i] += STREET
  // STADIUM is a lit white sign on all four walls, like the red line over it
  const lit = ([x, y, z]: V3) => { const h = z - STREET; return (Math.abs(y) > GY + 0.2 && Math.abs(x) < 13 && h > 64 && h < 68.3) || (Math.abs(x) > WALL + 0.35 && Math.abs(x) < WALL + 1.6 && Math.abs(y) < 15 && h > 39.45 && h < 43) ? 1 : 0 }
  return [
    { part: parts.brick, material: finish('lucas-oil-brick', 0x9e6150) },
    { part: parts.stone, material: detail ? { ...PALETTE.stone, floodlight: lit } : PALETTE.stone },
    { part: parts.roof, material: finish('lucas-oil-roof', 0x8b9197) },
    { part: parts.win, material: PALETTE.window },
    { part: parts.steel, material: finish('lucas-oil-steel', 0x4d5964) },
    { part: parts.red, material: finish('neon-lucas-oil-red', 0xc23b40) },
  ].filter(({ part }) => part.triangles)
}

if (import.meta.main) {
  for (const detail of [false, true]) {
    const parts = build(detail), triangles = parts.reduce((s, { part }) => s + part.triangles, 0)
    const glb = writeGlb('Lucas Oil Stadium', parts, {
      license: 'CC0-1.0', frame: 'Y up, -Z north, +X east, metres; origin at the ground anchor',
      bearing: 26, osm: 'way/27258709', height: 83.2 + STREET,
    })
    const out = new URL(`../models/indy-lucas-oil-stadium${detail ? '.detail' : ''}.glb`, import.meta.url).pathname
    await Bun.write(out, glb)
    console.log(`${out}: ${triangles} triangles, ${glb.length} bytes`)
    if (triangles > (detail ? 40000 : 6500) || glb.length > (detail ? 1.5e6 : 250000)) console.error('BUDGET EXCEEDED')
  }
}
