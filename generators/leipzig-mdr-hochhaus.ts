/**
 * MDR-Hochhaus, Leipzig (2000): the office tower of the broadcaster Mitteldeutscher Rundfunk on the old slaughterhouse site. A curved glass
 * skin on a pale steel grid stands before storeys with wooden windows, "mdr" on it in white, a dish mast on the roof, and the glazed and
 * tiled entrance building at its foot.
 *
 * SOURCES
 *   OSM way/36877539 (the tower, 65 m, 13 levels) and way/1286570339 ("Haus 11", the entrance building), ODbL. OSM draws the tower about
 *     6 m too far north against surface model and orthophoto (it was traced from a leaning image); the plan here follows those two.
 *   GeoSN DOM1, DGM1, DOP20, dl-de/by-2-0, https://www.geodaten.sachsen.de/: plan, roof heights, roof structures. LoD2 leaves the tower out.
 *   https://en.wikipedia.org/wiki/List_of_tallest_buildings_in_Leipzig: 65 m, 13 floors, 2000; Gondesen Plachnow Staack (GPS) with Struhk & Partner.
 *   Photos (Wikimedia Commons):
 *   h1: "131008-MDR-Leipzig.JPG", Gunnar Richter Namenlos.net, CC BY 3.0 (2013): south front straight on: storeys, grid, columns, entrance building
 *      https://commons.wikimedia.org/wiki/File:131008-MDR-Leipzig.JPG
 *   h10: "Leipzig Ri.-Le.-Str 6.jpg", Martin Geisler, CC BY-SA 3.0 (2010): from the south-east by daylight: colours, wooden windows, mast, sign
 *      https://commons.wikimedia.org/wiki/File:Leipzig_Ri.-Le.-Str_6.jpg
 *   h9: "MDR-Hochhaus.jpg", Martin Geisler, CC BY-SA 3.0 (2007): east end from below: soffit, end walls, stair glazing
 *      https://commons.wikimedia.org/wiki/File:MDR-Hochhaus.jpg
 *   h6: "MDR - Alt und Neu.jpg", Geisler Martin, CC BY-SA 3.0 (2012): west end and the sign close up (traced)
 *      https://commons.wikimedia.org/wiki/File:MDR_-_Alt_und_Neu.jpg
 *   h7: "MDR haltestelle- leipzig.jpg", Bettenburg, CC BY-SA 4.0 (2013): north side at dusk: recess, shaft, dishes, lit storeys
 *      https://commons.wikimedia.org/wiki/File:MDR_haltestelle-_leipzig.jpg
 *   h3: "Bayerischer bhf. Leipzig.jpg", Bettenburg, CC BY-SA 4.0 (2016): north side by sun: windows and balconies
 *      https://commons.wikimedia.org/wiki/File:Bayerischer_bhf._Leipzig.jpg
 *   h5: "Leipzig Ehemaliger Schlachthof 101.jpg", GFreihalter, CC BY-SA 4.0 (2022): from the south-west, the present look
 *      https://commons.wikimedia.org/wiki/File:Leipzig_Ehemaliger_Schlachthof_101.jpg
 *
 * NUMBERS (metres over y = 0, the ground at 122.35 m a.s.l.)
 *   Measured: roof 57.2, north block 59.6, lift head 65.2 (the 65 m of OSM), dish platform 69.4, aerials 80.7, entrance building 11.2 (DOM1);
 *     plan of the roof, brackets, mast, dishes and louvres (DOP20). The skin's curve (radius 66 m) from DOM1, its ends from the brackets in DOP20.
 *   Counted: 22 bays of the skin, 8 office storeys of 4 m plus a glass and a louvred one, 8 columns (h1), 18 windows in the northern recess (h3).
 *   From h1 and h3, scaled: storey heights, columns, recess, slit, balconies, louvres and canopy.
 *   Estimated: depth of reveals, mullions of the ends, east wall of the entrance building (plain; only seen in shadow in h10), undersides,
 *     platforms' thickness, aerials, where the two steered dishes point (they differ from photo to photo; h1 and h5), which blinds are down (they change daily). The north wall below 18 m is seen on no photo: plain.
 *   Left out: the production building behind and the office combs to the west (own buildings in OSM), the delivery roof on the east side.
 * NIGHT: h7 at dusk: office windows and stairs lit. No open photo shows the sign lit, so it is not `neon`.
 * DRAFT=1 skips closing, ONLY=low|detail builds one file.
 */
import { writeFileSync } from 'node:fs'
import { closeUp, roomFor } from './close-backs'
import { Part, cross, len, sub, writeGlb, type MaterialSpec, type V3 } from './mesh'
import { finish } from './palette'

const DRAFT = !!process.env.DRAFT, ONLY = process.env.ONLY
type P2 = [number, number]
const CX = -1.2, CY = 47.1, ROUT = 66, RIN = 64.6, RREC = 61.1, BAYS = 22, STEP = (2.52 * Math.PI) / 180
const ROOF = 57.2, EDGE = 57.6, NTOP = 59.6, SOFFIT = 16.6, SKIN0 = 16.4, GRID = 58.4, SKIN1 = 60, Z = (k: number) => 18.5 + 4 * k
/** A point on the curved front: `u` counts bays from the west end, 0 to 22. */
const arc = (u: number, r: number): P2 => { const a = (u - BAYS / 2) * STEP; return [CX + r * Math.sin(a), CY - r * Math.cos(a)] }
const unit = (a: V3): V3 => { const l = len(a) || 1; return [a[0] / l, a[1] / l, a[2] / l] }

function build(fine: boolean) {
  const window = new Part(), glass = new Part(), panel = new Part(), steel = new Part(), tile = new Part(), wood = new Part()
  /** A wall from A to B, its outside on the right hand: points by way along, distance out and height. */
  const wall = (A: P2, B: P2) => {
    const l = Math.hypot(B[0] - A[0], B[1] - A[1]), t: P2 = [(B[0] - A[0]) / l, (B[1] - A[1]) / l]
    const at = (s: number, d: number, z: number): V3 => [A[0] + t[0] * s + t[1] * d, A[1] + t[1] * s - t[0] * d, z]
    return {
      l, at,
      sheet: (p: Part, s0: number, s1: number, z0: number, z1: number, d = 0) => p.quad(at(s0, d, z0), at(s1, d, z0), at(s1, d, z1), at(s0, d, z1)),
      /** A block on the wall; `back` closes it behind, `ends` its narrow sides, `caps` its top and bottom (left out between two rails). */
      block: (p: Part, s0: number, s1: number, z0: number, z1: number, d0: number, d1: number, back = false, ends = true, caps = true) => {
        p.quad(at(s0, d1, z0), at(s1, d1, z0), at(s1, d1, z1), at(s0, d1, z1))
        if (caps) { p.quad(at(s0, d1, z1), at(s1, d1, z1), at(s1, d0, z1), at(s0, d0, z1)); p.quad(at(s0, d0, z0), at(s1, d0, z0), at(s1, d1, z0), at(s0, d1, z0)) }
        if (ends) { p.quad(at(s0, d0, z0), at(s0, d1, z0), at(s0, d1, z1), at(s0, d0, z1)); p.quad(at(s1, d1, z0), at(s1, d0, z0), at(s1, d0, z1), at(s1, d1, z1)) }
        if (back) p.quad(at(s1, d0, z0), at(s0, d0, z0), at(s0, d0, z1), at(s1, d0, z1))
      },
      /** The sides of a hole that goes `d` into the wall. */
      reveal: (p: Part, s0: number, s1: number, z0: number, z1: number, d: number) => {
        p.quad(at(s0, 0, z0), at(s1, 0, z0), at(s1, -d, z0), at(s0, -d, z0)); p.quad(at(s0, -d, z1), at(s1, -d, z1), at(s1, 0, z1), at(s0, 0, z1))
        p.quad(at(s0, -d, z0), at(s0, -d, z1), at(s0, 0, z1), at(s0, 0, z0)); p.quad(at(s1, 0, z0), at(s1, 0, z1), at(s1, -d, z1), at(s1, -d, z0))
      },
    }
  }
  const box = (p: Part, x0: number, x1: number, y0: number, y1: number, z0: number, z1: number) => { const w = wall([x0, y0], [x1, y0]); w.block(p, 0, x1 - x0, z0, z1, y0 - y1, 0, true) }
  /** A round or square bar between two points, closed. */
  const bar = (p: Part, a: V3, b: V3, r: number, n = 4, r1 = r) => {
    const d = unit(sub(b, a)), u = unit(cross(Math.abs(d[2]) > 0.95 ? [1, 0, 0] : [0, 0, 1], d)), v = cross(d, u)
    const ring = (c: V3, q: number) => Array.from({ length: n }, (_, k) => { const t = ((k + 0.5) * 2 * Math.PI) / n, m = [0, 1, 2].map((i) => u[i] * Math.cos(t) + v[i] * Math.sin(t)) as V3; return { m, v: [0, 1, 2].map((i) => c[i] + m[i] * q) as V3 } })
    const A = ring(a, r), B = ring(b, r1)
    for (let k = 0; k < n; k++) {
      const j = (k + 1) % n
      if (n < 6) p.quad(A[k].v, A[j].v, B[j].v, B[k].v)
      else { p.tri(A[k].v, A[j].v, B[j].v, undefined, undefined, undefined, [A[k].m, A[j].m, B[j].m]); p.tri(A[k].v, B[j].v, B[k].v, undefined, undefined, undefined, [A[k].m, B[j].m, B[k].m]) }
    }
    p.cap(A.map((x) => x.v), false); p.cap(B.map((x) => x.v), true)
  }
  /** A flat cap over any simple ring, counter-clockwise from above. */
  const cap = (p: Part, ring: P2[], z: number, up = true) => {
    const r = [...ring], area = (a: P2, b: P2, c: P2) => (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0])
    for (let guard = 0; r.length > 2 && guard < 999; guard++) {
      const n = r.length
      const i = r.findIndex((b, k) => { const a = r[(k + n - 1) % n], c = r[(k + 1) % n]; return area(a, b, c) > 1e-9 && !r.some((q) => q !== a && q !== b && q !== c && area(a, b, q) >= -1e-9 && area(b, c, q) >= -1e-9 && area(c, a, q) >= -1e-9) })
      if (i < 0) break
      const [a, b, c] = [r[(i + n - 1) % n], r[i], r[(i + 1) % n]].map((q) => [q[0], q[1], z] as V3)
      if (up) p.tri(a, b, c); else p.tri(a, c, b)
      r.splice(i, 1)
    }
  }
  const inset = (ring: P2[], w: number) => ring.map((b, i) => {
    const a = ring[(i + ring.length - 1) % ring.length], c = ring[(i + 1) % ring.length], n = (p: P2, q: P2): P2 => { const l = Math.hypot(q[0] - p[0], q[1] - p[1]); return [-(q[1] - p[1]) / l, (q[0] - p[0]) / l] }
    const n0 = n(a, b), n1 = n(b, c), k = w / Math.max(0.3, 1 + n0[0] * n1[0] + n0[1] * n1[1])
    return [b[0] + (n0[0] + n1[0]) * k, b[1] + (n0[1] + n1[1]) * k] as P2
  })
  /** The top of a building: coping `w` wide at z1, its back down to the roof at z0. */
  const top = (ring: P2[], z0: number, z1: number, w: number, cope: Part, roof: Part) => {
    const q = inset(ring, w)
    ring.forEach((a, i) => {
      const j = (i + 1) % ring.length, b = ring[j]
      cope.quad([a[0], a[1], z1], [b[0], b[1], z1], [q[j][0], q[j][1], z1], [q[i][0], q[i][1], z1])
      cope.quad([q[i][0], q[i][1], z1], [q[j][0], q[j][1], z1], [q[j][0], q[j][1], z0], [q[i][0], q[i][1], z0])
    })
    cap(roof, q, z0)
  }

  // ---- the curved front -------------------------------------------------------------------------
  const group = fine ? 1 : 2 // bays in one flat piece
  const seg = (u0: number, u1: number, r: number, f: (w: ReturnType<typeof wall>, u: number) => void) => { for (let u = u0; u < u1 - 1e-6; u += group) f(wall(arc(u, r), arc(u + group, r)), u) }
  const flat = (u: number): V3 => { const a = (u - BAYS / 2) * STEP; return [Math.sin(a), -Math.cos(a), 0] }
  /** A band along the curve from bay u0 to u1, without a joint and smooth in front. */
  const band = (p: Part, u0: number, u1: number, r: number, z0: number, z1: number, d0: number, d1: number, back = false, under = true, over = true) => {
    const at = (u: number, d: number, z: number): V3 => [...arc(u, r + d), z]
    for (let u = u0; u < u1 - 1e-6; u += group) {
      const v = u + group, sheet = (d: number, k: number) => { const q = [at(u, d, z0), at(v, d, z0), at(v, d, z1), at(u, d, z1)], m = [u, v, v, u].map((x) => flat(x).map((y) => y * k) as V3); p.tri(q[0], q[1], q[2], undefined, undefined, undefined, [m[0], m[1], m[2]]); p.tri(q[0], q[2], q[3], undefined, undefined, undefined, [m[0], m[2], m[3]]) }
      sheet(d1, 1); if (back) sheet(d0, -1)
      if (over) p.quad(at(u, d1, z1), at(v, d1, z1), at(v, d0, z1), at(u, d0, z1)); if (under) p.quad(at(u, d0, z0), at(v, d0, z0), at(v, d1, z0), at(u, d1, z0))
    }
    p.quad(at(u0, d0, z0), at(u0, d1, z0), at(u0, d1, z1), at(u0, d0, z1)); p.quad(at(u1, d1, z0), at(u1, d0, z0), at(u1, d0, z1), at(u1, d1, z1))
  }
  // blinds: a fixed pattern of closed ones, in runs of two or three bays as in h1
  const blind = (u: number, k: number) => { const run = Math.floor((u + ((k * 5) % 3)) / 3); return (run * 7 + k * 5 + ((run * k) % 4)) % 8 < 2 }
  seg(1, 21, RIN, (w, u) => {
    w.sheet(window, 0, w.l, SOFFIT, 53.7); w.sheet(steel, 0, w.l, 53.7, EDGE)
    if (fine) {
      for (let k = 0; k < 8; k++) {
        const z = Z(k)
        if (blind(u, k)) { w.block(panel, 0.06, w.l - 0.06, z + 0.4, z + 3.55, 0, 0.16); continue }
        for (const h of [0.4, 2.45]) w.block(wood, 0, w.l, z + h, z + h + 0.16, 0, 0.16, false, u === 1 || u === 20)
        for (const [s, b] of [[0, 0.16], [w.l * 0.36, 0.11], [w.l * 0.68, 0.11]]) w.block(wood, s, s + b, z + 0.56, z + 2.45, 0, 0.16, false, true, false)
        if (u > 19.5 || blind(u + 1, k)) w.block(wood, w.l - 0.12, w.l, z + 0.56, z + 2.45, 0, 0.16, false, true, false)
      }
      w.block(panel, 0, 0.1, Z(8) + 0.4, 53.7, 0, 0.14, false, true, false)
    }
  })
  band(steel, 1, 21, RIN, SOFFIT, 18.9, 0, 0.3)
  for (let k = 1; k <= 8; k++) band(steel, 1, 21, RIN, Z(k) - 0.4, Z(k) + 0.4, 0, 0.3, false, true, fine || k === 8)
  if (fine) for (let i = 0; i < 6; i++) band(steel, 1, 21, RIN, 53.75 + i * 0.62, 54.05 + i * 0.62, 0, 0.22)
  // maintenance walks between front and skin
  if (fine) for (let k = 0; k <= 8; k++) band(steel, 1, 21, RIN, Z(k) - 0.12, Z(k) + 0.02, 0.36, 1.14, true)
  else for (let k = 0; k < 8; k++) band(wood, 1, 21, RIN, Z(k) + 0.4, Z(k) + 0.85, 0, 0.3, false, k === 0)
  // the skin: one clear sheet, posts and rails of its grid before it
  seg(0, 22, ROUT, (w, u) => {
    const q = [w.at(0, 0, SKIN0), w.at(w.l, 0, SKIN0), w.at(w.l, 0, SKIN1), w.at(0, 0, SKIN1)], m = [flat(u), flat(u + group), flat(u + group), flat(u)]
    glass.tri(q[0], q[1], q[2], undefined, undefined, undefined, [m[0], m[1], m[2]]); glass.tri(q[0], q[2], q[3], undefined, undefined, undefined, [m[0], m[2], m[3]])
  })
  const rows = fine ? [SKIN0 + 0.05, 17.4, ...Array.from({ length: 31 }, (_, i) => 18.5 + (i * 4) / 3)] : [SKIN0 + 0.1, 22.5, 30.5, 38.5, 46.5, 54.5, 58.5]
  for (const z of rows) { const h = fine ? 0.045 : 0.13; band(steel, 0, 22, ROUT, z - h, z + h, -0.08, fine ? 0.07 : 0.1, true) }
  for (let u = 0; u <= 22; u += group) {
    const [x, y] = arc(u, ROUT), n = flat(u), t: P2 = [-n[1], n[0]], h = fine ? 0.06 : 0.12
    const w = wall([x - t[0] * h, y - t[1] * h], [x + t[0] * h, y + t[1] * h])
    w.block(steel, 0, 2 * h, SKIN0, u < 3 && fine ? SKIN1 : GRID + 0.25, -0.12, fine ? 0.12 : 0.14, true)
    // struts from the roof's edge up to the grid
    if (u >= 1 && u <= 21 && fine) {
      const a = arc(u, RIN - 0.2), b = arc(u, ROUT - 0.1)
      bar(steel, [a[0], a[1], EDGE], [b[0], b[1], 59.0 - 0.7], 0.07)
    }
  }
  // the frames that hold the free bay at either end
  for (const [u, v] of [[0, 1], [22, 21]]) for (const [z, y] of fine ? [[58.2, 57.3], [56.2, 57.1], [46.4, 46.4], [34.4, 34.4], [22.4, 22.4]] : [[58.2, 57.3]]) { const a = arc(u, ROUT - 0.05), b = arc(v, RIN - 0.15); bar(steel, [a[0], a[1], z], [b[0], b[1], y], fine ? 0.1 : 0.16) }

  // the sign, traced from h6 and h10 on the grid: bays from the west end, height (stretched below to the height in h1); every stroke between two edges
  const S: [P2[], P2[]][] = [
    [[[2.0, 55.1], [2.4, 55.1], [2.78, 55.1]], [[2.02, 54.65], [2.4, 54.5], [2.78, 54.35]]],
    [[[2.42, 54.6], [2.43, 53.8], [2.45, 52.7]], [[2.78, 54.6], [2.66, 53.8], [2.47, 52.7]]],
    [[[2.7, 54.1], [2.95, 54.85], [3.35, 55.25], [3.7, 55.1], [3.88, 54.6], [3.88, 53.6]], [[2.6, 53.3], [2.92, 54.3], [3.3, 54.75], [3.6, 54.5], [3.77, 54.0], [3.85, 53.6]]],
    [[[3.92, 54.35], [4.1, 54.85], [4.45, 55.2], [4.8, 54.95], [5.02, 54.3], [5.07, 53.25]], [[3.87, 53.7], [4.1, 54.4], [4.42, 54.78], [4.65, 54.55], [4.83, 54.0], [4.9, 53.25]]],
    [[[6.28, 56.8], [6.65, 56.85], [7.0, 56.9]], [[6.32, 56.35], [6.65, 56.3], [7.0, 56.3]]],
    [[[6.66, 56.5], [6.67, 55.2], [6.72, 54.4], [6.95, 52.9]], [[7.0, 56.5], [7.0, 55.2], [7.0, 54.4], [6.99, 52.9]]],
    [[[5.15, 52.7], [5.17, 53.6], [5.35, 54.5], [5.7, 55.1], [6.1, 55.3], [6.45, 55.05], [6.76, 54.5]], [[5.5, 52.7], [5.52, 53.3], [5.62, 54.05], [5.82, 54.6], [6.08, 54.8], [6.38, 54.55], [6.78, 53.7]]],
    [[[7.15, 55.05], [7.6, 55.1], [7.98, 55.1]], [[7.17, 54.65], [7.6, 54.5], [7.98, 54.35]]],
    [[[7.62, 54.6], [7.64, 53.8], [7.67, 52.6]], [[7.98, 54.6], [7.87, 53.8], [7.69, 52.6]]],
    [[[7.9, 54.1], [8.08, 54.65], [8.35, 55.05], [8.65, 55.15], [8.92, 54.85], [8.98, 54.2]], [[7.8, 53.3], [8.1, 54.1], [8.38, 54.6], [8.6, 54.72], [8.74, 54.5], [8.62, 54.25]]],
    [[[8.62, 54.3], [8.6, 54.0], [8.68, 53.78]], [[8.98, 54.3], [8.97, 54.0], [8.87, 53.78]]],
  ]
  // in the detail model a midpoint on every arch, on a smooth curve through its points
  const soft = (q: P2[]) => (!fine || q.length < 5 ? q : q.flatMap((c, k) => {
    if (!k) return [c]
    const p = q[k - 1], o = q[Math.max(0, k - 2)], e = q[Math.min(q.length - 1, k + 1)], mid = (j: 0 | 1) => (9 * (p[j] + c[j]) - o[j] - e[j]) / 16
    return [[mid(0), mid(1)] as P2, c]
  }))
  for (const [i, [a, b]] of S.map(([x, y]) => [soft(x), soft(y)]).entries()) {
    const d = 0.2 + (i % 2) * 0.012, on = (q: P2, r: number): V3 => { const [x, y] = arc(q[0], ROUT + r); return [x, y, q[1] < 55.3 ? 53 + (q[1] - 52.6) * 1.7 : 57.59 + (q[1] - 55.3) * 1.25] }
    const cw = (a[1][0] - a[0][0]) * (b[0][1] - a[0][1]) - (a[1][1] - a[0][1]) * (b[0][0] - a[0][0]) < 0, face = (p: V3, q: V3, r: V3, s: V3) => (cw ? panel.quad(q, p, s, r) : panel.quad(p, q, r, s))
    for (let k = 0; k + 1 < a.length; k++) {
      face(on(a[k], d), on(a[k + 1], d), on(b[k + 1], d), on(b[k], d)); if (fine) face(on(a[k + 1], 0.06), on(a[k], 0.06), on(b[k], 0.06), on(b[k + 1], 0.06))
      face(on(a[k], 0.06), on(a[k + 1], 0.06), on(a[k + 1], d), on(a[k], d)); face(on(b[k + 1], 0.06), on(b[k], 0.06), on(b[k], d), on(b[k + 1], d))
    }
    const n = a.length - 1
    face(on(b[0], 0.06), on(a[0], 0.06), on(a[0], d), on(b[0], d)); face(on(a[n], 0.06), on(b[n], 0.06), on(b[n], d), on(a[n], d))
  }

  // the recessed storey over the entrance building, its columns and the soffit above them
  seg(1, 21, RREC, (w) => { w.sheet(window, 0, w.l, 11, SOFFIT); if (fine) { w.block(panel, 0, 0.1, 11.2, 15.6, 0, 0.12); } })
  band(panel, 1, 21, RREC, 15.6, SOFFIT, 0, 0.12); if (fine) band(panel, 1, 21, RREC, 13.6, 13.72, 0, 0.1)
  for (let u = 1; u < 21; u += group) { const [a, b, c, d] = [arc(u, RIN), arc(u + group, RIN), arc(u + group, RREC), arc(u, RREC)].map((q) => [q[0], q[1], SOFFIT] as V3); panel.quad(d, c, b, a) }
  const E0 = arc(21, RIN), E1: P2 = [24.2, -5.4], ER = arc(21, RREC), W0 = arc(1, RIN), W1: P2 = [-27, -5.4], WR = arc(1, RREC)
  const at3 = (q: P2, z: number): V3 => [q[0], q[1], z]
  panel.tri(at3(E0, SOFFIT), at3(ER, SOFFIT), at3(E1, SOFFIT)); panel.tri(at3(W0, SOFFIT), at3(W1, SOFFIT), at3(WR, SOFFIT))
  wall(ER, E1).sheet(window, 0, wall(ER, E1).l, 11, SOFFIT); wall(W1, WR).sheet(window, 0, wall(W1, WR).l, 11, SOFFIT)
  for (let i = 0; i < 8; i++) for (const r of fine ? [RIN - 0.9, RREC + 0.75] : [RIN - 0.9]) { const x = -21.5 + i * 6.15, a = arc(11 + Math.asin((x - CX) / r) / STEP, r); bar(panel, [a[0], a[1], 11.1], [a[0], a[1], SOFFIT], 0.45, fine ? 14 : 8) }

  // ---- the ends and the north side ---------------------------------------------------------------
  const lines = (w: ReturnType<typeof wall>, z0: number, z1: number, step: number) => { if (fine) for (let z = z1 - step; z > z0 + 0.3; z -= step) w.block(steel, 0, w.l, z - 0.03, z + 0.03, 0, 0.06, false, true) }
  const plain = (A: P2, B: P2, z0: number, z1 = EDGE) => { const w = wall(A, B); w.sheet(panel, 0, w.l, z0, z1); return w }
  /** Glazing storey by storey: one sheet, pale bands at the floors, thin posts, the small opening light in each storey. */
  const glazed = (A: P2, B: P2, z0: number, posts: number, light?: number) => {
    const w = wall(A, B)
    w.sheet(window, 0, w.l, z0, EDGE); w.block(panel, 0, w.l, 56.4, EDGE, 0, 0.12)
    for (let k = -4; k <= 8; k++) {
      const z = Z(k); if (z < z0) continue
      w.block(panel, 0, w.l, z - 0.2, z + 0.95, 0, 0.12)
      if (fine) {
        w.block(panel, 0, w.l, z + 2.3, z + 2.38, 0, 0.1)
        if (light !== undefined) { const s = light, h = z + 1.35; for (const [a, b, c, d] of [[0, 1.3, 0, 0.1], [0, 1.3, 0.6, 0.7], [0, 0.1, 0.1, 0.6], [1.2, 1.3, 0.1, 0.6]]) w.block(panel, s + a, s + b, h + c, h + d, 0, 0.16) }
      }
    }
    for (let i = 0; i <= posts; i++) if (fine) { const s = 0.06 + ((w.l - 0.12) * i) / posts; w.block(panel, s - 0.06, s + 0.06, z0, 56.4, 0, 0.14, false, true, false) }
    return w
  }
  lines(plain(E0, E1, SOFFIT), SOFFIT, EDGE, 2.7); lines(plain(W1, W0, SOFFIT), SOFFIT, EDGE, 2.7)
  glazed(E1, [31.3, -2], 11, 4, 3.6); glazed([31.3, -2], [31.3, -0.2], 0, 2)
  lines(plain([31.3, -0.2], [35, -0.2], 0), 0, EDGE, 2.7)
  glazed([35, -0.2], [35, 3.8], 0, 3)
  glazed([35, 3.8], [32.4, 3.8], 0, 2); lines(plain([32.4, 3.8], [26.8, 3.8], 0), 0, EDGE, 2.7); glazed([26.8, 3.8], [24.5, 3.8], 0, 1)
  plain([24.5, 3.8], [24.5, 7], 0, NTOP); plain([-21.5, 7], [-21.5, 0.5], 0, NTOP)
  glazed([-21.5, 0.5], [-33.5, 0.5], 0, 8); glazed([-33.5, 0.5], [-33.5, -1.6], 0, 2); glazed([-33.5, -1.6], W1, 0, 5, 1.6)
  // north front: panels round a deep recess of windows, a louvred slit, a row of escape balconies
  const N = wall([24.5, 7], [-21.5, 7]), sx = (x: number) => 24.5 - x, r0 = sx(19.3), r1 = sx(-7), b0 = sx(17.3), b1 = sx(-5.4), R0 = 18, R1 = 51.1
  N.sheet(panel, 0, N.l, 0, R0); N.sheet(panel, 0, r0, R0, R1); N.sheet(panel, r1, N.l, R0, R1); N.sheet(panel, 0, N.l, R1, 52.1)
  N.sheet(panel, 0, b0, 52.1, 53.4); N.sheet(panel, b1, N.l, 52.1, 53.4); N.sheet(panel, 0, N.l, 53.4, NTOP)
  N.reveal(panel, r0, r1, R0, R1, 1.2); N.sheet(window, r0, r1, R0, R1, -1.2)
  N.reveal(panel, b0, b1, 52.1, 53.4, 0.3); N.sheet(steel, b0, b1, 52.1, 53.4, -0.3)
  for (let k = 0; k < 8; k++) N.block(steel, r0, r1, Z(k) - 0.05, Z(k) + 1.15, -1.2, -0.95, false, false)
  if (fine) {
    const pitch = (r1 - r0) / 18
    for (let k = 0; k < 8; k++) {
      const z = Z(k) + 1.15, h = k < 7 ? Z(k + 1) - 0.05 : R1
      for (let i = 0; i <= 18; i++) N.block(panel, Math.max(r0, r0 + i * pitch - 0.2), Math.min(r1, r0 + i * pitch + 0.2), z, h, -1.2, -0.95, false, true, false)
      for (let i = 0; i < 18; i++) N.block(steel, r0 + (i + 0.5) * pitch - 0.05, r0 + (i + 0.5) * pitch + 0.05, z, h, -1.2, -1.05, false, true, false)
      N.block(steel, r0, r1, z + 1.9, z + 2, -1.2, -1.08, false, false)
    }
    for (const z of [52.4, 52.7, 53]) N.block(panel, b0, b1, z, z + 0.1, -0.3, -0.1, false, false)
    for (let z = 5.35; z < 59; z += 2.7) for (const [a, b] of z > R0 && z < R1 ? [[0, r0 - 0.1], [r1 + 0.1, sx(-15.2)], [sx(-17.2), N.l]] : z > 52 && z < 53.5 ? [[0, b0], [b1, N.l]] : [[0, N.l]]) N.block(steel, a, b, z - 0.03, z + 0.03, 0, 0.06)
  }
  for (let k = 0; k < 8; k++) {
    const z = Z(k) + 0.1, a = sx(-15.5), b = sx(-16.9)
    if (!fine) N.block(window, a, b, z, z + 2.8, 0, 0.1); else { N.sheet(window, a, b, z, z + 2.8, 0.08); N.block(panel, a - 0.1, a, z - 0.1, z + 2.9, 0, 0.16); N.block(panel, b, b + 0.1, z - 0.1, z + 2.9, 0, 0.16); N.block(panel, a, b, z + 2.8, z + 2.9, 0, 0.16); N.block(panel, a, b, z - 0.1, z, 0, 0.16) }
    N.block(steel, sx(-11.4), sx(-17.1), z - 0.26, z - 0.1, 0, 1.1)
    if (fine) {
      for (const h of [0.5, 1]) { N.block(steel, sx(-11.4), sx(-17.1), z + h - 0.04, z + h + 0.04, 1.02, 1.1, true); for (const s of [sx(-11.4), sx(-17.1) - 0.08]) N.block(steel, s, s + 0.08, z + h - 0.04, z + h + 0.04, 0, 1.02, false) }
      for (let i = 0; i < 5; i++) { const s = sx(-11.4) + i * 1.405; N.block(steel, s, s + 0.08, z - 0.1, z + 1, 1.02, 1.1, true) }
    }
  }
  // the lift shaft: three dark fins with glass between, the closed head over them
  for (const x of [-30, -27.25]) box(window, x + 0.05, x + 2, 0.5, 3.6, 0, 58)
  for (const x of [-30.35, -27.6, -24.8]) box(steel, x - 0.4, x + 0.4, 0.4, 4.05, 0, 58)
  if (fine) for (let k = -4; k <= 9; k++) for (const x of [-30, -27.25]) box(steel, x - 0.05, x + 2.1, 3.55, 3.75, Z(k) - 0.3, Z(k) + 0.3)
  box(panel, -31, -24.2, 0.1, 4.2, 57.9, 65.2)

  // ---- roofs ------------------------------------------------------------------------------------
  const body: P2[] = [...Array.from({ length: 20 / group + 1 }, (_, i) => arc(1 + i * group, RIN)), E1, [31.3, -2], [31.3, -0.2], [35, -0.2], [35, 3.8], [24.5, 3.8], [-21.5, 3.8], [-21.5, 0.5], [-33.5, 0.5], [-33.5, -1.6], W1]
  top(body, ROOF, EDGE, 0.35, panel, steel)
  const block: P2[] = [[-21.5, -0.2], [24.5, -0.2], [24.5, 7], [-21.5, 7]]
  wall(block[0], block[1]).sheet(panel, 0, 46, ROOF, NTOP); wall([24.5, -0.2], [24.5, 3.9]).sheet(panel, 0, 4.1, ROOF, NTOP); wall([-21.5, 0.6], [-21.5, -0.2]).sheet(panel, 0, 0.8, ROOF, NTOP)
  top(block, 58.7, NTOP, 0.45, panel, steel)
  // louvred roof light, white roofing over the west part, the track of the facade lift
  box(steel, -5, 18, -2.8, -0.14, ROOF, 58.3)
  if (fine) {
    for (const [a, b, c, d] of [[-5.1, 18.1, -2.95, -2.65], [-5.1, 18.1, -0.5, -0.04], [-5.1, -4.8, -2.65, -0.5], [17.8, 18.1, -2.65, -0.5]]) box(panel, a, b, c, d, 58.2, 58.45)
    for (let i = 0; i < 15; i++) box(panel, -3.6 + i * 1.45, -3.35 + i * 1.45, -2.65, -0.5, 58.2, 58.42)
    for (let i = 0; i < 13; i++) box(panel, -19.6 + i * 3.4, -19.3 + i * 3.4, 4.4, 6.6, 59.0, 59.3)
    box(panel, -21, 24, 4.2, 4.5, 58.7, 59.3)
    for (const r of [55.6, 56.6]) band(steel, 2, 20, r, ROOF, 57.5, -0.12, 0.12, true, false)
    box(steel, 26.3, 28.1, -2.8, 0.6, 57.5, 59); bar(steel, [27.2, -1, 58.9], [28.8, -8.5, 60.6], 0.16)
  }
  for (let u = 1; u < (fine ? 9 : 9); u += group) { const [a, b, c, d] = [arc(u + (u === 1 ? 0.25 : 0), RIN - 0.6), arc(u + group, RIN - 0.6), arc(u + group, 59.6), arc(u + (u === 1 ? 0.25 : 0), 59.6)].map((q) => [q[0], q[1], ROOF + 0.12] as V3); panel.quad(a, b, c, d); const dn = (v: V3): V3 => [v[0], v[1], ROOF]; panel.quad(dn(a), dn(b), b, a); panel.quad(dn(c), dn(d), d, c); if (u === 1) panel.quad(dn(d), dn(a), a, d); if (u + group >= 9) panel.quad(dn(b), dn(c), c, b) }

  /** A dish: a shallow bowl on a stand, turned to a compass bearing and an elevation in degrees. */
  const dish = (x: number, y: number, z: number, d: number, az: number, el: number, foot: number) => {
    const A = (az * Math.PI) / 180, L = (el * Math.PI) / 180, f: V3 = [Math.sin(A) * Math.cos(L), Math.cos(A) * Math.cos(L), Math.sin(L)], u: V3 = [Math.cos(A), -Math.sin(A), 0], v = cross(u, f), n = fine ? 16 : d > 3 ? 8 : 6
    const q = (r: number, out: number, k: number): V3 => { const t = (k * 2 * Math.PI) / n; return [0, 1, 2].map((i) => [x, y, z][i] + (u[i] * Math.cos(t) + v[i] * Math.sin(t)) * r + f[i] * out) as V3 }
    const o = d / 2, rr: P2[] = fine ? [[0, 0], [o * 0.55, d * 0.05], [o, d * 0.18]] : [[0, 0], [o, d * 0.18]]
    const probe = cross(sub(q(o, 0, 1), q(o, 0, 0)), sub(q(o, 1, 0), q(o, 0, 0))), rad = sub(q(o, 0, 0), q(0, 0, 0)), flip = probe[0] * rad[0] + probe[1] * rad[1] + probe[2] * rad[2] < 0
    const put = (a: V3, b: V3, c: V3, front: boolean) => (front !== flip ? panel.tri(a, b, c) : panel.tri(a, c, b))
    for (let k = 0; k < n; k++) for (let i = 0; i + 1 < rr.length; i++) for (const [t, front] of [[0, true], [-0.12, false]] as [number, boolean][]) {
      const [a, b, c, e] = [q(rr[i][0], rr[i][1] + t, k), q(rr[i][0], rr[i][1] + t, k + 1), q(rr[i + 1][0], rr[i + 1][1] + t, k + 1), q(rr[i + 1][0], rr[i + 1][1] + t, k)]
      if (rr[i][0]) put(a, c, b, front)
      put(a, e, c, front)
      if (front && i + 2 === rr.length) { const g = q(o, d * 0.18 - 0.12, k), h = q(o, d * 0.18 - 0.12, k + 1); put(e, g, h, true); put(e, h, c, true) }
    }
    const back: V3 = [x - f[0] * 0.05, y - f[1] * 0.05, z - f[2] * 0.05], b2: V3 = [x - f[0] * d * 0.2, y - f[1] * d * 0.2, z - d * 0.12]
    if (fine) bar(steel, back, b2, d * 0.05 + 0.03, 6); bar(steel, [b2[0], b2[1], foot], fine ? [b2[0], b2[1], b2[2] + 0.12] : back, d * 0.045 + 0.05, fine ? 6 : 3)
    if (fine) { const tip: V3 = [x + f[0] * d * 0.42, y + f[1] * d * 0.42, z + f[2] * d * 0.42]; for (const k of [2, 7, 13]) bar(steel, q(o * 0.8, d * 0.11, k), tip, 0.04, 3); bar(steel, tip, [tip[0] - f[0] * 0.3, tip[1] - f[1] * 0.3, tip[2] - f[2] * 0.3], 0.13, 6) }
  }
  for (const [x, y, d] of [[16.2, 2.8, 2.3], [13, 2.6, 2.3], [8.4, 3, 2], [5.4, 2.7, 2.2], [1.5, 1.4, 3.2], [-3, 2.6, 2], [-5.4, 3, 1.7]]) dish(x, y, 61.2 + d * 0.1, d, 178, 28, 58.7)

  // the mast: a steel frame with two platforms out to the south, a dish on each, aerials on top
  const mx = [-14.9, -7.5], my = [-2.6, 3.4], c = fine ? 0.16 : 0.22
  for (const x of mx) for (const y of my) box(steel, x - c, x + c, y - c, y + c, ROOF, 74.4)
  const deck = (z: number, y0: number, y1: number, rail: boolean) => {
    const x0 = -15.4, x1 = -7; box(steel, x0, x1, y0, y1, z - 0.3, z)
    if (fine && rail) for (const [A, B] of [[[x0, y0], [x1, y0]], [[x1, y0], [x1, y1]], [[x0, y1], [x0, y0]]] as [P2, P2][]) {
      const w = wall(A, B), n = Math.round(w.l / 1.4)
      for (const h of [0.55, 1.1]) w.block(steel, 0, w.l, z + h - 0.04, z + h + 0.04, -0.08, 0, true)
      for (let i = 0; i < n; i++) w.block(steel, (i * w.l) / n, (i * w.l) / n + 0.08, z, z + 1.06, -0.08, 0, true)
    }
    if (y0 < -5) for (const x of mx) bar(steel, [x, -2.6, z - 3.6], [x, y0 + 0.8, z - 0.25], c * 0.8)
  }
  deck(62.3, -9, 3.8, true); deck(69.4, -8.4, 3.8, true); deck(72.7, -1, 3.8, false)
  for (const y of my) box(steel, mx[0], mx[1], y - c, y + c, 74.1, 74.4)
  for (const x of mx) box(steel, x - c, x + c, my[0], my[1], 74.1, 74.4)
  if (fine) for (const [a, b] of [[58.8, 62], [62.4, 65.7], [65.8, 69.1]]) { for (const x of mx) bar(steel, [x, my[0], a], [x, my[1], b], 0.09); bar(steel, [mx[0], my[1], a], [-11.2, my[1], b], 0.09); bar(steel, [mx[1], my[1], a], [-11.2, my[1], b], 0.09); for (const y of my) box(steel, mx[0], mx[1], y - 0.1, y + 0.1, b - 0.1, b + 0.1) }
  dish(-11.2, -5.8, 72.4, 4.5, 195, 28, 69.4); dish(-11.6, -6.2, 65.3, 4.5, 255, 24, 62.3)
  bar(panel, [-11.6, 0.5, 72.7], [-11.6, 0.5, 80.7], fine ? 0.13 : 0.2, 6)
  if (fine) for (const [z, dx, dy] of [[78.6, 2.1, -0.9], [76.6, 2.1, -0.9]]) {
    const a: V3 = [-11.6 - dx, 0.5 - dy, z], b: V3 = [-11.6 + dx, 0.5 + dy, z]; bar(steel, a, b, 0.07)
    for (const e of [a, b]) { bar(steel, [e[0], e[1], z - 0.75], [e[0], e[1], z + 0.75], 0.05); for (const h of [-0.7, 0.7]) { bar(steel, [e[0] - 0.5, e[1] - 1.1, z + h], [e[0] + 0.5, e[1] + 1.1, z + h], 0.045); for (const t of [-0.85, 0, 0.85]) bar(steel, [e[0] + 0.45 * t - 0.4, e[1] + t + 0.18, z + h], [e[0] + 0.45 * t + 0.4, e[1] + t - 0.18, z + h], 0.035, 3) } }
  }

  // ---- the entrance building --------------------------------------------------------------------
  const FR = 11.2, FE = 11.7, foyer: P2[] = [[-30.5, -37], [13.2, -37], [13.2, -39.5], [33.7, -39.5], [33.7, -2.4], [30.5, -2.4], [-30.5, -3.35]]
  top(foyer, FR, FE, 0.5, panel, steel)
  const south = wall(foyer[0], foyer[1]), west = wall([-30.5, -12], foyer[0])
  wall(foyer[1], foyer[2]).sheet(tile, 0, 2.5, 0, FE)
  const ts = wall(foyer[2], foyer[3]), te = wall(foyer[3], foyer[4]); ts.sheet(tile, 0, ts.l, 0, FE); te.sheet(tile, 0, te.l, 0, FE); wall(foyer[4], foyer[5]).sheet(tile, 0, 3.2, 0, FE); wall(foyer[6], [-30.5, -12]).sheet(tile, 0, 8.65, 0, FE)
  if (fine) for (const [w, n] of [[ts, 4], [te, 7]] as const) { for (const z of [3.7, 7.6]) w.block(steel, 0, w.l, z - 0.04, z + 0.04, 0, 0.06); for (let i = 1; i < n; i++) for (const [a, b] of [[0, 3.66], [3.74, 7.56], [7.64, FE]]) w.block(steel, (i * w.l) / n - 0.04, (i * w.l) / n + 0.04, a, b, 0, 0.06) }
  for (const [w, open] of [[south, [32.4, 37.2]], [west, [-9, -9]]] as [ReturnType<typeof wall>, P2][]) {
    w.sheet(window, 0, w.l, 0, 10.4); w.sheet(panel, 0, w.l, 10.4, FE)
    w.block(steel, 0, w.l, 3, 3.2, 0, 0.12, false, true); w.block(steel, 0, w.l, 8.75, 8.95, 0, 0.12, false, true)
    const n = Math.round(w.l / 2.75), runs = (open[0] > 0 ? [[0, open[0]], [open[1], w.l]] : [[0, w.l]]) as P2[]
    if (fine) w.block(steel, 0, w.l, 10.32, 10.56, 0, 0.2)
    if (fine) for (let i = 0; i <= n; i++) { const s = Math.min(w.l - 0.12, (i * w.l) / n); w.block(steel, s, s + 0.12, 0, 10.5, 0, 0.14); w.block(steel, s, s + 0.12, 5.9, 6.1, 0.1, 0.62) }
    // sun blades hung before the glass
    for (const [a, b] of runs) for (let i = 0; i < (fine ? 10 : 3); i++) { const p = fine ? 0.56 : 1.85, z = 3.25 + i * p; w.block(panel, a + 0.05, b - 0.05, z, z + p * 0.74, 0.5, 0.58, true) }
    if (fine) for (const [a, b] of runs) for (let s = a + 0.4; s < b; s += 2.75) w.block(steel, s, s + 0.08, 3.1, 8.85, 0.42, 0.54, true)
  }
  // glass porch, and door leaves in the glass front
  box(window, 2.7, 5.9, -39.7, -36.9, 0, 7.7); box(panel, 2.6, 6, -39.8, -36.9, 7.7, 9.3)
  if (fine) {
    const w = wall([2.7, -39.7], [5.9, -39.7]); for (const s of [0, 1.05, 2.05, 3.1]) w.block(panel, s, s + 0.1, 0, 7.7, 0, 0.12); for (const z of [2.6, 5.2]) w.block(panel, 0, 3.2, z, z + 0.1, 0, 0.1)
    for (const x of [-20.3, -14.8]) { const s = x + 30.5; for (const [a, b, c0, d] of [[0, 0.16, 0, 2.6], [1.35, 1.5, 0, 2.6], [2.7, 2.86, 0, 2.6], [0, 2.86, 2.6, 2.8]]) south.block(steel, s + a, s + b, c0, d, 0, 0.3) }
  }
  // the glass canopy round the south and west side: frame, beams, posts
  const pane = (x0: number, x1: number, y0: number, y1: number) => { const z = 10.78; glass.quad([x0, y0, z], [x1, y0, z], [x1, y1, z], [x0, y1, z]) }
  pane(-34.8, 12.6, -42, -37.05); pane(-34.8, -30.55, -37.05, -12)
  for (const [a, b, d, e] of [[-35, 12.8, -42.2, -42], [12.6, 12.8, -42, -37], [-35, -34.8, -42, -12], [-34.8, -30.5, -12.2, -12]]) box(steel, a, b, d, e, 10.6, 10.95)
  const every = fine ? 2.7 : 8.1
  for (let x = -32.4; x < 12.5; x += every) box(steel, x - 0.08, x + 0.08, -42, -37, 10.25, 10.7)
  for (let y = -34.4; y < -13; y += every) box(steel, -34.8, -30.5, y - 0.08, y + 0.08, 10.25, 10.7)
  for (let i = 0; i < 6; i++) bar(steel, [-32.4 + i * 8.1, -41.2, 0], [-32.4 + i * 8.1, -41.2, 10.3], fine ? 0.14 : 0.18, fine ? 10 : 5)
  for (let i = 1; i < 4; i++) bar(steel, [-34, -42.5 + i * 8.1, 0], [-34, -42.5 + i * 8.1, 10.3], fine ? 0.14 : 0.18, fine ? 10 : 5)
  // roof plant, and the four air intakes beside the east wall
  box(panel, 19, 27.5, -22.6, -20.2, FR, 13.3)
  if (fine) for (let i = 0; i < 4; i++) bar(steel, [20.1 + i * 2.1, -21.4, 13.3], [20.1 + i * 2.1, -21.4, 13.55], 0.8, 12)
  for (const y of [-25.2, -29.3, -33.5, -37.7]) { bar(steel, [36.2, y, 0], [36.2, y, 4.8], 1.2, fine ? 20 : 8); if (fine) bar(steel, [36.2, y, 4.8], [36.2, y, 5.1], 1.1, 20, 0.5) }

  const parts: { part: Part; material: MaterialSpec }[] = [
    { part: panel, material: finish('panel-white', 0xd8dcdb, 0.75) },
    { part: steel, material: finish('steel-grey', 0x7a8285, 0.75) },
    { part: window, material: { name: 'window', color: 0x5b7079, roughness: 0.3 } },
    { part: wood, material: finish('larch-frames', 0xc4906a, 0.8) },
    { part: tile, material: finish('tile-buff', 0xe8d1a8, 0.85) },
    { part: glass, material: { name: 'glass', color: 0x9fc3cc, roughness: 0.2, opacity: 0.22, doubleSided: true } },
  ]
  return parts.filter((x) => x.part.triangles)
}

if (import.meta.main) for (const fine of [false, true]) {
  if (ONLY && ONLY !== (fine ? 'detail' : 'low')) continue
  const parts = build(fine), id = 'leipzig-mdr-hochhaus' + (fine ? '.detail' : ''), tris = () => parts.reduce((s, p) => s + p.part.triangles, 0)
  if (!DRAFT) console.log('closed', closeUp(parts, roomFor(tris(), fine ? 38000 : 6200, writeGlb(id, parts).length, fine ? 1.42e6 : 238000)))
  const glb = writeGlb('leipzig-mdr-hochhaus', parts)
  writeFileSync(new URL(`../models/${id}.glb`, import.meta.url), glb)
  console.log(id, tris(), 'triangles', (glb.length / 1000).toFixed(0), 'kB', parts.map((p) => `${p.material.name} ${p.part.triangles}`).join(', '))
}
