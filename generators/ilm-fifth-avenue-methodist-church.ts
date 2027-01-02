/**
 * Fifth Avenue United Methodist Church, 409 South Fifth Avenue, Wilmington,
 * North Carolina (1889-90, Benjamin D. Price of Philadelphia; Porter and
 * Godwin, builders): a red-brick Gothic Revival auditorium church with a tall
 * north-west spire and a short south-west one, joined at the back and by a
 * low link to its 1921 education building.
 *
 * Frame: x east, away from Fifth Avenue; y north; turned to bearing -4. y = 0
 * of the GLB is 17.4 m NAVD88, the lowest ground, on the south-west; the
 * ground is about 0.8 higher along the north side.
 *
 * IDENTITY: OSM way/980606418, one unnamed outline over the church and the
 * education building. Confirmed by the address, the 1889 cornerstone and the
 * Historic Wilmington Foundation plaque (photos 03 and 04). The North Carolina
 * Conference closed the congregation in March 2023 and the ownership is still
 * in the courts (NC Supreme Court 44PA25, 18 December 2026). No sale, new name
 * or change to the building was found, so it keeps its name.
 * https://portcitydaily.com/community-and-events/2023/03/27/fifth-ave-umc-shutters-after-170-years/
 * https://ncarchitects.lib.ncsu.edu/people/P000237
 *
 * MEASURED, USGS 3DEP lidar NC_HurFlo_NOAA_14_2020 and NC_NewHanoverCo_2014
 * (raw returns): both ridges 15.65, eaves 7.9, gable copings 16.1; the north
 * tower's plan, cornice 18.1, pinnacles 23.4, gablets 24.2 and the taper of
 * its spire to 37.8; the south tower's spire to about 19.7; chimneys 14.7 and
 * 15.9; vestibule 7.0, link 6.9, rear block 9.1; education building eaves 8.2,
 * ridge 9.2, street parapet 9.5 to 9.95. The lidar sits 0.5 m west and 0.9 m
 * south of the OSM outline; the anchor puts the model on OSM.
 * MEASURED from photos 01, 02 and 05 with cameras solved from the lidar
 * corners: doors, windows, roses, string courses, belfry and white stage.
 *
 * PHOTOS (evidence), all Wikimedia Commons:
 * - Fifth Avenue United Methodist Church - Wilmington, North Carolina 01.jpg
 *   to 05.jpg, Farragutful, CC BY-SA 4.0 (01 from the north-west, 02 the south
 *   tower, 03 cornerstone, 04 plaque, 05 the education building)
 *   https://commons.wikimedia.org/wiki/File:Fifth_Avenue_United_Methodist_Church_-_Wilmington,_North_Carolina_01.jpg
 * - USGS NAIP orthophoto, public domain (roofs)
 *
 * ESTIMATED: the north tower's east and south faces, copied from the two that
 * photo 01 shows; the south wall's two windows from photo 02, sized as their
 * north twins; the south gable's rose, copied from the north; the education
 * building's north windows beyond the first bays.
 * NOT PHOTOGRAPHED, left plain: the east end, the rear block, the education
 * building's south and east sides. The spire's small green tip is left out.
 */
import { Part, type V3 } from './mesh'
import { PALETTE, finish } from './palette'
import { type XY, type Face, south, north, west, east, at, plate, rect, bar, box, band, archRing, ring } from './ilm-thalian-hall'
import { writeLod } from './ilm-federal-courthouse'
import { lancet, surround, yTracery, extr, gabled, buttress, flat } from './ilm-grace-methodist-church'

const C: XY = [-12.65, 12.15], H = 2.45 // north tower
const S: XY = [-12.4, -4.2], K = 1.72 // south tower
const YC = 3.5, XC = -2.6, HW = 6.95, EAVE = 7.9, RIDGE = 15.65

/** The outline of a disc on a wall. */
const disc = (s: number, z: number, r: number, n: number): XY[] => Array.from({ length: n }, (_, i): XY => [s + r * Math.cos((2 * Math.PI * i) / n), z + r * Math.sin((2 * Math.PI * i) / n)])

function build(D: boolean) {
  const brick = new Part(), trim = new Part(), slate = new Part(), brown = new Part(), win = new Part(), red = new Part()
  const seg = D ? 6 : 4, rn = D ? 20 : 14

  /** A round window in a brick ring, with a pale rim and, close up, its bars. */
  const rose = (f: Face, s: number, z: number, r: number) => {
    const N = rn, q = (R: number, i: number): XY => [s + R * Math.cos((2 * Math.PI * i) / N), z + R * Math.sin((2 * Math.PI * i) / N)]
    plate(win, f, disc(s, z, r, N), 0.05)
    for (const [p, a, b, d] of D ? [[trim, r, r + 0.12, 0.09], [brick, r + 0.12, r + 0.45, 0.14]] as const : [[trim, r, r + 0.16, 0.09]] as const)
      for (let i = 0; i < N; i++) {
        plate(p, f, [q(a, i), q(b, i), q(b, i + 1), q(a, i + 1)], d)
        const u = q(b, i), v = q(b, i + 1)
        p.quad(at(f, u[0], u[1], 0), at(f, v[0], v[1], 0), at(f, v[0], v[1], d), at(f, u[0], u[1], d))
      }
    if (D) for (const e of [-0.3, 0.3]) { const h = r * 0.95; bar(trim, f, s + e * r - 0.05, s + e * r + 0.05, z - h, z + h, 0.09, 0.05); bar(trim, f, s - h, s + h, z + e * r - 0.05, z + e * r + 0.05, 0.09, 0.05) }
  }
  /** A pointed window: pale frame, keystone and sill, brick hood close up. */
  const light = (f: Face, s: number, r: number, z0: number, zs: number, zt: number, tracery = false) => {
    plate(win, f, lancet(s, r, z0, zs, zt, seg), 0.05)
    if (D || r > 0.5) surround(trim, f, s, r, z0, zs, zt, D ? 0.1 : 0.14, 0.1, seg)
    if (tracery) yTracery(trim, f, s, r, z0, zs, zt, D ? 0.09 : 0.13, 0.09)
    if (!D) return
    bar(trim, f, s - r - 0.15, s + r + 0.15, z0 - 0.2, z0, 0.16)
    surround(brick, f, s, r + 0.18, zs - 0.15, zs, zt + 0.22, 0.24, 0.12, seg)
    plate(trim, f, [[s - 0.09, zt + 0.12], [s + 0.09, zt + 0.12], [s + 0.17, zt + 0.55], [s - 0.17, zt + 0.55]], 0.17)
    if (tracery) for (const t of [0.35, 0.68]) bar(trim, f, s - r, s + r, z0 + (zs - z0) * t - 0.04, z0 + (zs - z0) * t + 0.04, 0.09, 0.05)
  }
  /** Red double doors under a traceried fanlight. */
  const portal = (f: Face, s: number, r: number, z0: number, zh: number, zt: number) => {
    plate(red, f, rect(s - r, s + r, z0, zh), 0.05)
    plate(win, f, lancet(s, r, zh, zh + 0.05, zt, seg), 0.05)
    surround(trim, f, s, r, z0, zh + 0.05, zt, 0.17, 0.12, seg)
    bar(trim, f, s - r, s + r, zh - 0.05, zh + 0.15, 0.1, 0.04)
    if (D) {
      bar(brick, f, s - 0.03, s + 0.03, z0, zh - 0.05, 0.08, 0.05)
      yTracery(trim, f, s, r, zh + 0.1, zh + 0.45, zt, 0.1, 0.1)
      surround(brick, f, s, r + 0.25, zh, zh + 0.05, zt + 0.3, 0.3, 0.12, seg)
      plate(trim, f, [[s - 0.12, zt + 0.2], [s + 0.12, zt + 0.2], [s + 0.26, zt + 0.85], [s - 0.26, zt + 0.85]], 0.18)
    }
  }
  /** A finialled pinnacle: brick or metal shaft, two metal offsets and a spike. */
  const pinnacle = (c: XY, a: number, z0: number, z1: number, z2: number, shaft: Part) => {
    shaft.loft([ring(c, a, z0), ring(c, a, z1)])
    const h = z2 - z1
    trim.loft([ring(c, a + 0.08, z1), ring(c, a * 0.62, z1 + h * 0.3), ring(c, a * 0.62, z1 + h * 0.55), ring(c, a * 0.8, z1 + h * 0.57), ring(c, 0.05, z2)])
    trim.cap(ring(c, a + 0.08, z1), false)
    if (D) { trim.loft([ring(c, 0.05, z2 - 0.08), ring(c, 0.15, z2 + 0.06), ring(c, 0.03, z2 + 0.22)]); trim.cap(ring(c, 0.03, z2 + 0.22), true); trim.cap(ring(c, 0.05, z2 - 0.08), false) }
  }
  const facesOf = (c: XY, h: number): Face[] => [south(c[0], c[1] - h), east(c[0] + h, c[1]), north(c[0], c[1] + h), west(c[0] - h, c[1])]

  // --- the crossing roofs
  const o = { eave: 0.3, up: 0.3, w: 0.45 }
  gabled(brick, slate, trim, 'x', YC, HW, EAVE, RIDGE, -20.5, 7.7, [0], o)
  gabled(brick, slate, trim, 'y', XC, HW, EAVE, RIDGE - 0.04, -5.95, 13.7, [0, 1], o)
  // apex stones
  for (const [x, y] of [[-20.3, YC], [XC, 13.45], [XC, -5.7]]) box(trim, x - 0.25, x + 0.25, y - 0.25, y + 0.25, 15.9, 16.5)
  // chimneys
  for (const [x, y, z] of [[XC + 2.9, 13.1, 14.75], [XC - 2.7, -5.5, 15.9], [XC + 3.1, -5.5, 15.9]]) { box(brick, x - 0.45, x + 0.45, y - 0.4, y + 0.4, 9, z - 0.3); box(brick, x - 0.55, x + 0.55, y - 0.5, y + 0.5, z - 0.3, z, '') }

  // --- the west front on Fifth Avenue
  const wf = west(-20.55, YC)
  rose(wf, 0, 9.55, 1.45)
  for (const s of [-2.6, 0, 2.6]) light(wf, s, 0.78, 2.7, 4.5, 5.95, true)
  bar(trim, wf, -HW - 0.1, HW + 0.1, 1.05, 1.3, 0.14)
  // brick corbels stepping up under the coping
  if (D) for (const [f, k] of [[wf, 1], [north(XC, 13.75), 1], [south(XC, -6.0), 1]] as [Face, number][]) for (let i = 0; i < 9 * k; i++) for (const q of [-1, 1]) {
    const s = 0.7 + i * 0.7, z = RIDGE - 0.75 - s * ((RIDGE - EAVE) / HW)
    bar(brick, f, q * s - 0.13, q * s + 0.13, z - 0.3, z, 0.16)
  }
  // --- side walls either side of the towers
  const nw = north(0, YC + HW), sw = south(0, YC - HW)
  for (const x of [-18.8, -16.4]) { light(nw, -x, 0.55, 2.5, 5.2, 6.75, true); light(sw, x, 0.55, 2.5, 5.2, 6.75, true) }
  if (D) { bar(brick, nw, 15.3, 20.4, 7.1, 7.35, 0.12); bar(brick, sw, -20.4, -14.3, 7.1, 7.35, 0.12) }

  // --- the north and south gables
  const ng = north(XC, 13.75), sg = south(XC, -6.0)
  for (const g of [ng, sg]) { rose(g, 0, 9.5, 1.45); for (const s of [-5.1, 5.1]) light(g, s, 0.5, 2.3, 5.4, 6.9, true) }
  // the gabled vestibule on the north, the link to the education building on the south
  gabled(brick, slate, trim, 'y', -2.75, 3.5, 5.35, 7.0, 13.5, 17.4, [], o)
  const vn = north(-2.75, 17.4), vw = west(-6.25, 15.7)
  light(vn, 0, 0.55, 1.7, 3.7, 4.8)
  plate(trim, vw, rect(-0.55, 0.55, 1.3, 3.1), 0.05)
  plate(win, vw, lancet(0, 0.5, 3.15, 3.2, 3.95, seg), 0.05)
  surround(trim, vw, 0, 0.5, 1.3, 3.2, 3.95, 0.12, 0.1, seg)
  box(trim, -7.2, -6.25, 15.0, 16.4, 0, 1.25)
  gabled(brick, slate, trim, 'y', -2.35, 3.25, 5.3, 6.9, -9.0, -5.8, [], o)
  const lw = west(-5.6, -7.4)
  plate(trim, lw, rect(-0.5, 0.5, 1.4, 3.2), 0.05)
  plate(win, lw, lancet(0, 0.46, 3.25, 3.3, 4.0, seg), 0.05)
  surround(trim, lw, 0, 0.48, 1.4, 3.3, 4.0, 0.12, 0.1, seg)
  // the flat rear block
  flat(brick, trim, 7.6, 11.7, 0.4, 7.8, 8.95, 9.15, 0.3)

  // --- the north tower: a plain shaft, paired lancets, a round window, the white cornice
  const [cx, cy] = C
  brick.loft([ring(C, H + 0.12, 0), ring(C, H + 0.12, 8.3), ring(C, H, 8.6), ring(C, H, 17.5)])
  const tf = facesOf(C, H), tl = facesOf(C, H + 0.12)
  portal(tl[3], 0, 0.95, 1.55, 4.85, 7.1)
  box(trim, cx - H - 1.5, cx - H - 0.1, cy - 1.4, cy + 1.4, 0, 1.5)
  if (D) box(trim, cx - H - 1.9, cx - H - 1.5, cy - 1.4, cy + 1.4, 0, 1.15)
  light(tl[2], 0, 0.55, 2.4, 5.2, 6.75, true)
  tf.forEach((f, i) => {
    const lit = i >= 2 // the south and east faces meet the roofs lower down
    if (lit) for (const s of [-0.92, 0.92]) {
      light(f, s, 0.4, 8.95, 11.6, 12.65)
      if (D) bar(brick, f, s + (s < 0 ? -0.95 : 0.58), s + (s < 0 ? -0.58 : 0.95), 11.45, 11.75, 0.14)
    }
    rose(f, 0, 14.9, 0.78)
    // clasping corner strips and the corbel table
    if (D) { for (const s of [-H + 0.2, H - 0.2]) bar(brick, f, s - 0.28, s + 0.28, 9.0, 17.4, 0.08); for (const z of [16.55, 17.0]) bar(brick, f, -H, H, z, z + 0.2, 0.1) }
  })
  const sq = (c: XY, h: number): XY[] => [[c[0] - h, c[1] - h], [c[0] + h, c[1] - h], [c[0] + h, c[1] + h], [c[0] - h, c[1] + h]]
  band(trim, sq(C, H), 17.45, 18.1, 0.42, true, 0.1)
  trim.cap(ring(C, H + 0.1, 18.1), true)
  // belfry: louvred twin lancets under a brick arch and a metal-coped gablet on each face
  const B = H - 0.38
  brick.loft([ring(C, B, 18.1), ring(C, B, 20.9)])
  facesOf(C, B).forEach((f) => {
    // the gablet, running back into the spire
    const g = 1.62, z0 = 20.0, zt = 23.9
    const tri: XY[] = [[-g, z0], [g, z0], [0, zt]]
    plate(brick, f, tri, 0.02)
    for (const q of [-1, 1]) {
      const a: XY = [q * (g + 0.16), z0 - 0.05], b: XY = [0, zt + 0.35], c: XY = [0, zt - 0.3], e: XY = [q * (g - 0.12), z0 - 0.05]
      const poly = q > 0 ? [e, a, b, c] : [c, b, a, e]
      plate(trim, f, poly, 0.2)
      const P = (p: XY, d: number) => at(f, p[0], p[1], d)
      const quad = (m: V3, n: V3, k: V3, l: V3) => (q > 0 ? trim.quad(m, n, k, l) : trim.quad(l, k, n, m))
      quad(P(a, 0.2), P(a, -1.5), P(b, -1.5), P(b, 0.2)) // coping top, running back as the gablet's roof
      quad(P(c, 0.2), P(c, 0), P(e, 0), P(e, 0.2)) // its soffit
    }
    if (D) trim.cap(([[-0.62, 22.55], [0.62, 22.55], [0, 23.75]] as XY[]).map((p) => at(f, p[0], p[1], 0.08)), true)
    plate(trim, f, lancet(0, 1.16, 18.3, 20.0, 22.35, seg), 0.07)
    if (D) surround(brick, f, 0, 1.18, 18.2, 20.0, 22.4, 0.24, 0.13, seg)
    for (const s of [-0.53, 0.53]) {
      plate(slate, f, lancet(s, 0.4, 18.5, 19.8, 20.8, seg), 0.1)
      if (D) for (let j = 0; j < 5; j++) bar(trim, f, s - 0.39, s + 0.39, 18.7 + j * 0.27, 18.78 + j * 0.27, 0.14, 0.1)
    }
  })
  for (const x of [-1, 1]) for (const y of [-1, 1]) pinnacle([cx + x * (H - 0.33), cy + y * (H - 0.33)], 0.42, 18.1, 20.6, 23.4, brick)
  // the spire: four broad faces with narrow chamfers between them
  const sp = (h: number, z: number): V3[] => { const c = h * 0.45; return [[-h + c, -h], [h - c, -h], [h, -h + c], [h, h - c], [h - c, h], [-h + c, h], [-h, h - c], [-h, -h + c]].map(([x, y]): V3 => [cx + x, cy + y, z]) }
  brown.loft([sp(1.82, 20.8), sp(1.4, 23.6), sp(0.2, 37.3)])
  brown.cap(sp(1.82, 20.8), false)
  brown.loft([sp(0.24, 37.3), sp(0.24, 37.45), sp(0.03, 37.8)])
  brown.cap(sp(0.24, 37.3), false); brown.cap(sp(0.03, 37.8), true)

  // --- the south tower
  const [sx, sy] = S
  brick.loft([ring(S, K, 0), ring(S, K, 11.3)])
  const sf = facesOf(S, K)
  // the door stands beside the wall of the church, as in photo 02
  portal(sf[3], 0.05, 0.92, 1.55, 5.0, 6.9)
  box(trim, sx - K - 1.5, sx - K, sy - 1.6, sy + 1.6, 0, 1.5)
  if (D) box(trim, sx - K - 1.95, sx - K - 1.5, sy - 1.8, sy + 1.6, 0, 1.1)
  light(sf[0], 0, 0.5, 2.6, 5.2, 6.7, true)
  for (const f of sf) rose(f, 0, 9.35, 0.85)
  band(trim, sq(S, K), 11.25, 11.7, 0.28, true, 0.08)
  trim.cap(ring(S, K + 0.1, 11.7), true)
  trim.loft([ring(S, K - 0.18, 11.7), ring(S, K - 0.18, 13.3)])
  band(trim, sq(S, K - 0.18), 13.3, 13.6, 0.16, true, 0.04)
  if (D) for (const f of facesOf(S, K - 0.18)) for (let i = 0; i < 6; i++) { const s = -0.95 + i * 0.38; surround(trim, f, s, 0.13, 11.9, 12.7, 12.98, 0.06, 0.06, 2) }
  trim.loft([ring(S, K - 0.05, 13.6), ring(S, 1.15, 14.2), ring(S, 0.12, 19.4)])
  trim.loft([ring(S, 0.2, 19.35), ring(S, 0.2, 19.5), ring(S, 0.04, 20.5)])
  trim.cap(ring(S, 0.2, 19.35), false)
  for (const x of [-1, 1]) for (const y of [-1, 1]) pinnacle([sx + x * (K - 0.15), sy + y * (K - 0.15)], 0.25, 11.7, 13.0, 15.1, trim)

  // --- stone-capped buttresses on the corners
  const caps: [Face, number, number][] = [
    [west(-20.5, 0), -YC - HW + 0.4, 4.3], [west(-20.5, 0), -YC + HW - 0.4, 4.3], [nw, 20.1, 4.3], [sw, -20.1, 4.3],
    [tl[3], -H + 0.35, 4.4], [tl[2], -H + 0.35, 4.4], [tl[2], H - 0.35, 4.4], [sf[3], K - 0.3, 4.4], [sf[0], -K + 0.3, 4.4],
    [ng, -HW + 0.35, 4.3], [ng, HW - 0.35, 4.3],
  ]
  for (const [f, s, z] of caps) buttress(brick, trim, f, s, 0.75, 0, z, 0.4, 1.0)

  // --- the 1921 education building: low metal roofs behind a shaped street parapet
  {
    const E0 = -19.7, E1 = 22.4, S0 = -22.35, N0 = -8.35, A0 = 10.25, A1 = 3.3, YR = (S0 + N0) / 2, XR = (A0 + E1) / 2, ze = 8.2, zr = 9.2, hip = A1 - (E1 - XR)
    box(brick, -20.0, E1 - 0.4, S0 + 0.4, N0 - 0.4, 0, 8.05)
    box(brick, A0 + 0.4, E1 - 0.4, N0 - 0.5, A1 - 0.4, 0, 8.05)
    trim.quad([E0, S0, ze], [XR, S0, ze], [XR, YR, zr], [E0, YR, zr])
    trim.quad([A0, N0, ze], [E0, N0, ze], [E0, YR, zr], [XR, YR, zr])
    trim.tri([XR, S0, ze], [E1, S0, ze], [XR, YR, zr])
    trim.tri([E1, S0, ze], [E1, YR, ze], [XR, YR, zr])
    trim.quad([E1, YR, ze], [E1, A1, ze], [XR, hip, zr], [XR, YR, zr])
    trim.tri([E1, A1, ze], [A0, A1, ze], [XR, hip, zr])
    trim.quad([A0, A1, ze], [A0, N0, ze], [XR, YR, zr], [XR, hip, zr])
    // the eaves: fascia and soffit all round
    band(trim, [[E0, S0 + 0.4], [E1 - 0.4, S0 + 0.4], [E1 - 0.4, A1 - 0.4], [A0 + 0.4, A1 - 0.4], [A0 + 0.4, N0 - 0.4], [E0, N0 - 0.4]], ze - 0.25, ze, 0.4)
  }
  const ef = west(-20.0, -15.35)
  const prof: XY[] = [[-6.75, 9.95], [-5.7, 9.95], [-4.7, 9.5], [-1.9, 9.5], [-1.9, 9.8], [1.9, 9.8], [1.9, 9.5], [4.7, 9.5], [5.7, 9.95], [6.75, 9.95]]
  for (let i = 0; i + 1 < prof.length; i++) {
    const [a, b] = [prof[i], prof[i + 1]]
    if (a[0] === b[0]) continue
    const ya = -15.35 - a[0], yb = -15.35 - b[0]
    extr(brick, 'x', 0, [[yb, 7.5], [ya, 7.5], [ya, a[1]], [yb, b[1]]], -20.12, -19.65)
    extr(trim, 'x', 0, [[yb, b[1] - 0.14], [ya, a[1] - 0.14], [ya, a[1] + 0.06], [yb, b[1] + 0.06]], -20.2, -19.58)
  }
  for (const q of [-1, 1]) bar(brick, ef, q * 6.75 - (q > 0 ? 0.35 : 0), q * 6.75 + (q > 0 ? 0 : 0.35), 0, 9.9, 0.12, -0.35)
  plate(brick, ef, rect(-6.75, 6.75, 0, 7.5), 0.12)
  const e2: Face = { ...ef, o: [ef.o[0] - 0.12, ef.o[1]] }
  bar(trim, e2, -6.8, 6.8, 0, 1.1, 0.08)
  const pane = (f: Face, s: number, w: number, z0: number, z1: number, n = 1) => {
    bar(trim, f, s - w / 2 - 0.12, s + w / 2 + 0.12, z0 - 0.15, z1 + 0.1, 0.05)
    plate(win, f, rect(s - w / 2, s + w / 2, z0, z1), 0.08)
    if (!D) return
    bar(trim, f, s - w / 2, s + w / 2, (z0 + z1) / 2 - 0.05, (z0 + z1) / 2 + 0.05, 0.12, 0.08)
    for (let i = 1; i < n; i++) { const t = s - w / 2 + (w * i) / n; bar(trim, f, t - 0.06, t + 0.06, z0, z1, 0.12, 0.08) }
  }
  for (const [z0, z1] of [[1.95, 4.0], [5.4, 7.35]]) {
    for (const s of [-4.8, -2.75, 2.75, 4.8]) pane(e2, s, 1.05, z0, z1)
    pane(e2, 0, 2.4, z0, z1, 3)
  }
  if (D) {
    // cast panels in the parapet and the blind basement lights
    for (const s of [-5.2, -4.5, -0.75, 0, 0.75, 4.5, 5.2]) bar(trim, e2, s - 0.2, s + 0.2, 8.3, 9.0, 0.05)
    for (const s of [-4.8, -2.75, -0.8, 0.8, 2.75, 4.8]) bar(brick, e2, s - 0.5, s + 0.5, 0.3, 0.8, 0.1, 0.08)
  }
  buttress(brick, trim, e2, -6.35, 0.8, 0, 4.4, 0.4, 0.9); buttress(brick, trim, e2, 6.35, 0.8, 0, 4.4, 0.4, 0.9)
  // the wall on the court between the two buildings
  const en = north(0, -8.75)
  buttress(brick, trim, en, 19.6, 0.8, 0, 4.4, 0.4, 0.9)
  for (const x of [-17.6, -12.6, -8.0]) pane(en, -x, x === -12.6 ? 0.95 : 1.8, 5.4, 7.2, 2)
  for (const x of [-18.6, -15.6, -9.2]) pane(en, -x, 0.95, 2.1, 4.0)
  for (const x of [-17.1, -11.3]) { bar(trim, en, -x - 0.55, -x + 0.55, 1.3, 4.1, 0.06); plate(win, en, rect(-x - 0.4, -x + 0.4, 3.45, 3.95), 0.09) }
  box(trim, -18.0, -10.5, -8.75, -8.0, 0, 1.25)
  // the white beam across the court to the south tower
  buttress(brick, trim, en, 13.9, 0.6, 0, 4.5, 0.4, 0.6)
  box(trim, -14.05, -13.75, -8.8, sy - K, 4.95, 5.3, '')
  if (D) for (const [y0, y1] of [[-8.7, -7.6], [sy - K, -7.1]]) {
    const lo: XY = [y0, 4.0], hi: XY = [y1, 4.95], up = (p: XY): XY => [p[0], p[1] + 0.25]
    extr(trim, 'x', 0, y1 > y0 ? [lo, hi, up(hi), up(lo)] : [hi, lo, up(lo), up(hi)], -14.02, -13.78)
  }

  return [
    { part: brick, material: finish('fifth-brick', 0xad6257) },
    { part: trim, material: finish('fifth-white', 0xe4e3de) },
    { part: slate, material: finish('fifth-slate', 0x8d959b) },
    { part: brown, material: finish('fifth-spire', 0x6d625b) },
    { part: win, material: PALETTE.window },
    { part: red, material: finish('fifth-doors', 0xbe3b3e) },
  ]
}

if (import.meta.main) for (const D of [false, true]) await writeLod('ilm-fifth-avenue-methodist-church', 'Fifth Avenue United Methodist Church', build(D), { bearing: -4, height: 37.8, replaces: ['way/980606418'] }, D)
