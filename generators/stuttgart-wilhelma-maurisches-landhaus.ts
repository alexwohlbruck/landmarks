/**
 * Maurisches Landhaus, Wilhelma, Stuttgart: King Wilhelm I's Moorish country
 * house (Karl Ludwig von Zanth, 1842-46), rebuilt after the war as a tropical
 * house behind the old striped sandstone fronts, with the original cast-iron
 * greenhouses attached left and right, each ending in a domed corner pavilion.
 * Villa, wings and pavilions join above ground and make one model.
 *
 *   bun generators/stuttgart-wilhelma-maurisches-landhaus.ts
 *     -> models/stuttgart-wilhelma-maurisches-landhaus.glb and .detail.glb
 *
 * The building kit comes from stuttgart-grabkapelle.ts.
 *
 * Frame: anchor 9.205072, 48.806615 (middle of the row), bearing 22.
 * +x is the garden front (east-south-east), -x the hill side, y runs along the
 * row, which is symmetrical about y = 0 but for the chimney.
 * y = 0 of the GLB (z here) is 225.84 m above sea level, about 0.3 m under the
 * lowest map terrain; the garden stands at 0.45, the hill side at 1.0.
 *
 * Sources
 * - OSM (ODbL): way/25309635 (its southern half lies 1.3 m too far north; the state survey is followed).
 * - DOM1, DGM1, LoD2, DOP20: LGL-BW (2026), www.lgl-bw.de, Datenlizenz Deutschland -
 *   Namensnennung - Version 2.0, https://opengeodata.lgl-bw.de: outline, eaves, ridges, domes, roof glass.
 * - Photos, commons.wikimedia.org, category "Maurisches Landhaus" (titles, authors and
 *   licences in the catalog entry): garden front, both greenhouses, pavilions, hill side from above.
 *
 * Measured: outline, heights of eaves, ridges, drums and domes. Scaled from
 * photos: bays, arches, windows, stripes, ironwork, terrace and stairs.
 * Estimated: relief depths, small windows in the brick rear wings, chimney plan.
 * Left out: the covered walk that runs on from the south pavilion, garden lamps,
 * statues and fountains (separate works), planting, the cleaning gantry on the roof.
 * The greenhouse glass is frosted and reads solid in the photos, so it is opaque.
 */
import { Part, type V3 } from './mesh'
import { finish } from './palette'
import { face, makeKit, poly, triangulate, writeModel, type Face, type XY } from './stuttgart-grabkapelle'

const VH = 13.05, VF = 7.65, VR = -15 // villa: half length, front of the corner blocks, rear
const CF = 6.3, BF = 6.52, CY = 5.9, BI = 4.4, BO = 6.5 // centre: wall, buttress front; half terrace; buttress
const FL = 1.65, VT = 8.27, CT = 9.35 // floor, cornice of the corner blocks and of the centre
const WF = 5.05, WR = -2.7, WE = 6.5, WZ = 7.6, WX = 1.25 // wings: glass front, rear edge of glass roof, eaves, ridge
const Y1 = 34.6, PC = 40.55, PH = 5.95, PX = 1.4, PE = 6.75 // pavilions: inner side, centre, half width, centre x, eaves
const DA = 3.62, D0 = 7.5, D1 = 9.72 // drum: apothem, foot, top

export function buildLandhaus(detail: boolean) {
  const K = makeKit(detail)
  const { fbox, box, cap, fpoly, lathe } = K
  const stone = new Part(), red = new Part(), iron = new Part(), glass = new Part(), white = new Part(), win = new Part()
  const both = (f: (g: number) => void) => { f(-1); f(1) }
  const centred = (F: Face): Face => ({ ...F, P: (s: number, h: number, d = 0) => F.P(s + F.L / 2, h, d) })
  const q = (part: Part, F: Face, s0: number, s1: number, h0: number, h1: number, d = 0) => { if (s1 - s0 > 1e-4 && h1 - h0 > 1e-4) poly(part, [F.P(s0, h0, d), F.P(s1, h0, d), F.P(s1, h1, d), F.P(s0, h1, d)], F.N) }
  /** A bar in a face's frame, its back left open. */
  const bar = (F: Face, s0: number, s1: number, h0: number, h1: number, d = 0.08, skip = '', part: Part = iron) => detail ? fbox(part, F, s0, s1, h0, h1, 0, d, 'k' + skip) : q(part, F, s0, s1, h0, h1, 0.06)
  /** A flat rib laid on a roof plane between two points, `w` wide, lifted off the glass. */
  const rib = (part: Part, a: V3, b: V3, n: V3, w: number, lift = 0.05, closed = false) => {
    const l = Math.hypot(...n), u: V3 = [n[0] / l, n[1] / l, n[2] / l], t: V3 = [b[0] - a[0], b[1] - a[1], b[2] - a[2]]
    const c: V3 = [t[1] * u[2] - t[2] * u[1], t[2] * u[0] - t[0] * u[2], t[0] * u[1] - t[1] * u[0]], k = w / 2 / Math.hypot(...c)
    const P = (p: V3, g: number): V3 => [p[0] + c[0] * k * g + u[0] * lift, p[1] + c[1] * k * g + u[1] * lift, p[2] + c[2] * k * g + u[2] * lift]
    poly(part, [P(a, -1), P(b, -1), P(b, 1), P(a, 1)], n)
    // along an edge between two planes: sides and ends down into the roof
    if (closed) { const m = lift + w * 0.45, D = (p: V3): V3 => [p[0] - u[0] * m, p[1] - u[1] * m, p[2] - u[2] * m]
      for (const g of [-1, 1]) poly(part, [P(a, g), P(b, g), D(P(b, g)), D(P(a, g))], [c[0] * g, c[1] * g, c[2] * g])
      poly(part, [P(a, -1), P(a, 1), D(P(a, 1)), D(P(a, -1))], [-t[0], -t[1], -t[2]]); poly(part, [P(b, -1), P(b, 1), D(P(b, 1)), D(P(b, -1))], t) }
  }
  const lerp = (a: V3, b: V3, t: number): V3 => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t]

  // ===== striped masonry =====
  // courses: red ones 0.16 m high every 0.525 m; the low model draws every second one, wider
  const PER = detail ? 0.525 : 1.05, RED = detail ? 0.17 : 0.27, R0 = 1.78
  type Zone = [number, number, number, number] // s0, s1, h0, h1 left free
  const striped = (F: Face, s0: number, s1: number, h0: number, h1: number, zones: Zone[] = [], d = 0) => {
    const cuts = new Set<number>([h0, h1]), add = (h: number) => { if (h > h0 + 1e-6 && h < h1 - 1e-6) cuts.add(+h.toFixed(4)) }
    for (let k = 0; R0 + k * PER < h1 + 1; k++) { add(R0 + k * PER - RED / 2); add(R0 + k * PER + RED / 2) }
    for (const z of zones) { add(z[2]); add(z[3]) }
    const hs = [...cuts].sort((a, b) => a - b)
    for (let i = 0; i < hs.length - 1; i++) {
      const a = hs[i], b = hs[i + 1], m = (a + b) / 2, k = Math.round((m - R0) / PER), isRed = Math.abs(m - R0 - k * PER) < RED / 2 && m < CT - 0.7
      let at = s0
      for (const z of zones.filter((z) => z[2] < m && z[3] > m).sort((x, y) => x[0] - y[0])) { q(isRed ? red : stone, F, at, z[0], a, b, d); at = z[1] }
      q(isRed ? red : stone, F, at, s1, a, b, d)
    }
  }
  /** Reveals round a sunk rectangle: sides and head (and sill), from depth d0 back to d1. */
  const reveal = (F: Face, z: Zone, d0: number, d1: number, sill = true) => {
    const P = F.P, T: V3 = [F.t[0], F.t[1], 0], [a, b, h0, h1] = z
    poly(stone, [P(a, h0, d0), P(a, h1, d0), P(a, h1, d1), P(a, h0, d1)], T); poly(stone, [P(b, h0, d0), P(b, h1, d0), P(b, h1, d1), P(b, h0, d1)], [-T[0], -T[1], 0])
    poly(stone, [P(a, h1, d0), P(b, h1, d0), P(b, h1, d1), P(a, h1, d1)], [0, 0, -1])
    if (sill) poly(stone, [P(a, h0, d0), P(b, h0, d0), P(b, h0, d1), P(a, h0, d1)], [0, 0, 1])
  }
  /** Voussoirs: a row of leaning red and yellow stones, flush with the wall. */
  const voussoirs = (F: Face, a: number, b: number, h0: number, h1: number, d: number) => {
    const n = Math.max(5, 2 * Math.round((b - a) / 0.36) + 1), c = (a + b) / 2, w = (b - a) / n, sp = 1 - 0.18 / Math.max(1, (b - a) / 2)
    for (let i = 0; i < n; i++) { const x0 = a + i * w, x1 = x0 + w, lo = (x: number) => c + (x - c) * sp
      poly(i % 2 ? stone : red, [F.P(lo(x0), h0, d), F.P(lo(x1), h0, d), F.P(x1, h1, d), F.P(x0, h1, d)], F.N) }
    poly(stone, [F.P(a, h0, d), F.P(c + (a - c) * sp, h0, d), F.P(a, h1, d)], F.N); poly(stone, [F.P(b, h0, d), F.P(b, h1, d), F.P(c + (b - c) * sp, h0, d)], F.N)
  }
  type Arch = { s: number; R: number; hw: number; zc: number; sill: number; door?: boolean }
  /** The outline of a horseshoe-headed opening. */
  const shoe = (o: Arch, n: number, grow = 0): XY[] => {
    const R = o.R + grow, hw = o.hw + grow, a0 = -Math.acos(Math.min(1, hw / R)), a1 = Math.PI - a0
    return [[o.s - hw, o.sill - (o.door ? 0 : grow)], [o.s + hw, o.sill - (o.door ? 0 : grow)], ...Array.from({ length: n + 1 }, (_: unknown, i: number): XY => { const a = a0 + ((a1 - a0) * i) / n; return [o.s + R * Math.cos(a), o.zc + R * Math.sin(a)] })]
  }
  /** Horseshoe windows in a plain stone field (the zone), at wall depth d; `relief` adds the carved archivolts. */
  const arched = (F: Face, z: Zone, os: Arch[], d: number, relief: boolean) => {
    if (!detail) {
      q(stone, F, z[0], z[1], z[2], z[3], d)
      for (const o of os) { fpoly(win, F, shoe(o, 6), d + 0.12); if (relief) fpoly(iron, F, shoe(o, 6, 0.1), d + 0.06) }
      return
    }
    const n = relief ? 10 : 7, hs = os.map((o) => shoe(o, n)), dp = relief ? 0.28 : 0.2
    for (const t of triangulate([[z[0], z[2]], [z[1], z[2]], [z[1], z[3]], [z[0], z[3]]], hs.map((h, i) => (os[i].door || os[i].sill <= z[2] + 1e-6 ? h.map(([s, y]): XY => [s, y <= z[2] + 1e-6 ? z[2] + 0.002 : y]) : h)))) poly(stone, t.map(([s, h]): V3 => F.P(s, h, d)), F.N)
    os.forEach((o, k) => {
      const h = hs[k], g = shoe(o, n, relief ? -0.09 : -0.05), e = d - dp
      h.forEach((a, i) => { const j = (i + 1) % h.length, b = h[j], m: XY = [-(b[1] - a[1]), b[0] - a[0]] // into the opening
        poly(stone, [F.P(...a, d), F.P(...b, d), F.P(...b, e), F.P(...a, e)], [m[0] * F.t[0], m[0] * F.t[1], m[1]])
        poly(iron, [F.P(...a, e), F.P(...b, e), F.P(...g[j], e), F.P(...g[i], e)], F.N) })
      fpoly(win, F, g, e)
      if (relief) {
        const y = o.zc - Math.sqrt(o.R ** 2 - o.hw ** 2)
        q(iron, F, o.s - o.hw + 0.05, o.s + o.hw - 0.05, y - 0.2, y + 0.02, e + 0.06)
        if (o.door) { q(iron, F, o.s - 0.05, o.s + 0.05, o.sill, y - 0.2, e + 0.06); q(iron, F, o.s - o.hw + 0.05, o.s + o.hw - 0.05, o.sill, o.sill + 0.45, e + 0.06) }
        // carved archivolt, a little proud, and two bosses in the corners
        const A = Array.from({ length: n + 1 }, (_: unknown, i: number) => { const a0 = -Math.acos(o.hw / o.R), a = a0 + ((Math.PI - 2 * a0) * i) / n; return [Math.cos(a), Math.sin(a)] as XY }), P = (r: number, i: number, dd: number) => F.P(o.s + r * A[i][0], o.zc + r * A[i][1], dd)
        const r0 = o.R + 0.05, r1 = o.R + 0.22, dd = d + 0.05
        for (let i = 0; i < n; i++) { const m = [(A[i][0] + A[i + 1][0]) / 2, (A[i][1] + A[i + 1][1]) / 2], N: V3 = [m[0] * F.t[0], m[0] * F.t[1], m[1]]
          poly(stone, [P(r0, i, dd), P(r1, i, dd), P(r1, i + 1, dd), P(r0, i + 1, dd)], F.N); poly(stone, [P(r1, i, d), P(r1, i + 1, d), P(r1, i + 1, dd), P(r1, i, dd)], N); poly(stone, [P(r0, i, d), P(r0, i + 1, d), P(r0, i + 1, dd), P(r0, i, dd)], [-N[0], -N[1], -N[2]]) }
      }
    })
  }
  /** Cornice round an open run of points, square to the walls: a hollow and a flat slab. */
  const cornice = (pts: XY[], z: number, over: number) => {
    const n = pts.length, nr = pts.slice(1).map((b, i): XY => { const a = pts[i], l = Math.hypot(b[0] - a[0], b[1] - a[1]); return [(b[1] - a[1]) / l, -(b[0] - a[0]) / l] })
    const off = (o: number) => pts.map((p, i): XY => { const a = nr[Math.max(0, i - 1)], b = nr[Math.min(n - 2, i)]; return i === 0 || i === n - 1 ? [p[0] + a[0] * o, p[1] + a[1] * o] : [p[0] + (a[0] + b[0]) * o, p[1] + (a[1] + b[1]) * o] })
    const run = (o0: number, z0: number, o1: number, z1: number) => { const A = off(o0), B = off(o1); for (let i = 0; i < n - 1; i++) poly(stone, [[...A[i], z0], [...A[i + 1], z0], [...B[i + 1], z1], [...B[i], z1]] as V3[], [nr[i][0] * (z1 - z0 + 1e-9), nr[i][1] * (z1 - z0 + 1e-9), o0 - o1]) }
    if (detail) { run(0, z - 0.55, 0.05, z - 0.5); run(0.05, z - 0.5, 0.05, z - 0.42); run(0.05, z - 0.42, over, z - 0.24) } else run(0, z - 0.5, over, z - 0.24)
    run(over, z - 0.24, over, z); run(over, z, -0.4, z)
  }

  // ===== the villa =====
  const HB = (VH - CY) / 2
  both((g) => {
    const F = centred(g > 0 ? face([VF, CY], [VF, VH]) : face([VF, -VH], [VF, -CY]))
    const H1 = VT - 0.5
    q(red, F, -HB, HB, 0, FL - 0.13)
    const fr: Zone = [-1.95, 1.95, FL - 0.13, 6.33], al: Zone = [-1.5, 1.5, 4.55, 5.92], jm: Zone[] = [-1, 1].map((k): Zone => [k * 0.79 - 0.44, k * 0.79 + 0.44, 2.65, 4.55])
    const os: Arch[] = [-1, 1].map((k) => ({ s: k * 0.79, R: 0.56, hw: 0.44, zc: 5.05, sill: 2.65 }))
    if (detail) {
      const pn: Zone = [-2.85, 2.85, FL - 0.13, 7.3]
      striped(F, -HB, HB, FL - 0.13, H1, [pn]); reveal(F, pn, 0, -0.1, false); striped(F, pn[0], pn[1], pn[2], pn[3], [fr], -0.1); reveal(F, fr, -0.1, -0.2, false)
      striped(F, fr[0], fr[1], fr[2], 5.92, [al, ...jm], -0.2); voussoirs(F, fr[0], fr[1], 5.92, 6.33, -0.2); arched(F, al, os, -0.2, true)
      poly(red, [F.P(pn[0], FL - 0.13, 0), F.P(pn[1], FL - 0.13, 0), F.P(pn[1], FL - 0.13, -0.2), F.P(pn[0], FL - 0.13, -0.2)], [0, 0, 1])
      for (const k of [-1, 1]) fbox(stone, F, k * 0.79 - 0.56, k * 0.79 + 0.56, 2.55, 2.65, -0.2, -0.12, 'k')
      for (const k of [-1, 1]) star(F, k * 0.95, 1.05)
    } else { striped(F, -HB, HB, FL - 0.13, H1, [al]); arched(F, al, os, 0, true); q(red, F, fr[0], fr[1], 6.0, 6.25, 0.06) }
    // the return beside the terrace, the long side, the outer half of the rear
    const R = g > 0 ? face([CF, CY], [VF, CY]) : face([VF, -CY], [CF, -CY])
    striped(R, 0, R.L, FL - 0.13, H1); q(red, R, 0, R.L, 0, FL - 0.13)
    const S = g > 0 ? face([VF, VH], [VR, VH]) : face([VR, -VH], [VF, -VH])
    q(red, S, 0, S.L, 0, FL - 0.13)
    striped(S, 0, S.L, FL - 0.13, H1)
    // the centre's buttresses, breaking forward and standing above the corner blocks
    const B = g > 0 ? face([BF, BI], [BF, CY]) : face([BF, -CY], [BF, -BI])
    striped(B, 0, B.L, FL, CT - 0.5)
    const Bu = g > 0 ? face([BF, CY], [BF, BO]) : face([BF, -BO], [BF, -CY]); striped(Bu, 0, Bu.L, VT - 0.05, CT - 0.5)
    const Bo = g > 0 ? face([BF, BO], [4.9, BO]) : face([4.9, -BO], [BF, -BO]); striped(Bo, 0, Bo.L, VT - 0.05, CT - 0.5)
    const Bi = g > 0 ? face([CF, BI], [BF, BI]) : face([BF, -BI], [CF, -BI]); striped(Bi, 0, Bi.L, FL, CT - 0.5)
    if (detail) { const m = B.L / 2 + g * 0.05; fbox(stone, B, m - 0.36, m - 0.3, FL, 8.3, 0, 0.06, 'kb'); fbox(stone, B, m + 0.3, m + 0.36, FL, 8.3, 0, 0.06, 'kb'); fbox(stone, B, m - 0.36, m + 0.36, 8.3, 8.36, 0, 0.06, 'k') }
  })
  /** An eight-pointed star tile on the plinth. */
  function star(F: Face, s: number, h: number) {
    const n = 16, at = (i: number, d: number) => { const r = i % 2 ? 0.17 : 0.25, a = (2 * Math.PI * i) / n; return F.P(s + r * Math.cos(a), h + r * Math.sin(a), d) }
    for (let i = 0; i < n; i++) { const m = (2 * Math.PI * (i + 0.5)) / n; poly(white, [at(i, 0.06), at(i + 1, 0.06), F.P(s, h, 0.06)], F.N); poly(white, [at(i, 0), at(i + 1, 0), at(i + 1, 0.06), at(i, 0.06)], [Math.cos(m) * F.t[0], Math.cos(m) * F.t[1], Math.sin(m)]) }
  }
  { // the centre between the buttresses
    const F = centred(face([CF, -BI], [CF, BI])), D = 2.55
    const doors: Zone[] = [-1, 0, 1].map((k): Zone => [k * D - 1.13, k * D + 1.13, 4.3, 5.92]), up: Zone[] = [-1, 0, 1].map((k): Zone => [k * D - 1.13, k * D + 1.13, 6.32, 7.97])
    const jd: Zone[] = [-1, 0, 1].map((k): Zone => [k * D - 0.58, k * D + 0.58, FL, 4.3])
    const da = (k: number): Arch[] => [{ s: k * D, R: 0.74, hw: 0.58, zc: 4.84, sill: FL, door: true }], ua = (k: number): Arch[] => [-1, 0, 1].map((j): Arch => ({ s: k * D + j * 0.73, R: 0.27, hw: 0.24, zc: 7.52, sill: 6.45 }))
    if (detail) {
      const pn: Zone = [-4.05, 4.05, FL, 8.42], d = -0.1
      striped(F, -BI, BI, FL, CT - 0.5, [pn]); reveal(F, pn, 0, d, false)
      const bands: Zone[] = [-1, 0, 1].map((k): Zone => [k * D - 1.13, k * D + 1.13, 5.92, 6.32])
      striped(F, pn[0], pn[1], FL, 8.42, [...doors, ...jd, ...up, ...bands, [-3.95, 3.95, 7.97, 8.34]], d); voussoirs(F, -3.95, 3.95, 7.97, 8.34, d)
      bands.forEach((z) => voussoirs(F, z[0], z[1], z[2], z[3], d));
      [-1, 0, 1].forEach((k, i) => { arched(F, doors[i], da(k), d, true); arched(F, up[i], ua(k), d, false) })
      fbox(red, F, -0.42, 0.42, 8.6, 8.84, 0, 0.08, 'k') // the painted escutcheon over the middle
    } else { striped(F, -BI, BI, FL, CT - 0.5, [...doors, ...up]); [-1, 0, 1].forEach((k, i) => { arched(F, doors[i], da(k), 0, true); arched(F, up[i], ua(k), 0, false) }); q(red, F, -3.95, 3.95, 8.05, 8.3, 0.06) }
    cornice([[4.9, -BO], [BF, -BO], [BF, -BI], [CF, -BI], [CF, BI], [BF, BI], [BF, BO], [4.9, BO]], CT, 0.22)
    cap(stone, [[4.5, -BO + 0.3], [CF - 0.1, -BO + 0.3], [CF - 0.1, BO - 0.3], [4.5, BO - 0.3]], [], CT - 0.05)
    const Bk = face([4.52, BO], [4.52, -BO]); q(stone, Bk, 0, Bk.L, VT, CT - 0.05); both((g) => { const S = g > 0 ? face([4.9, BO - 0.3], [4.52, BO - 0.3]) : face([4.52, -BO + 0.3], [4.9, -BO + 0.3]); q(stone, S, 0, S.L, VT, CT) })
    // terrace, stairs with sloping cheeks, iron rails
    const T = centred(face([VF, -CY], [VF, CY])), h = 1.6
    poly(red, [[CF - 0.1, -CY, FL], [VF, -CY, FL], [VF, CY, FL], [CF - 0.1, CY, FL]], [0, 0, 1]); q(red, T, -CY, CY, 0, FL)
    const n = detail ? 8 : 4, run = 2.2
    for (let i = 0; i < n; i++) { const za = i === 0 ? 0 : 0.45 + ((FL - 0.45) * i) / n, zb = 0.45 + ((FL - 0.45) * (i + 1)) / n, d = run - (i * run) / n
      poly(red, [T.P(-h, za, d), T.P(h, za, d), T.P(h, zb, d), T.P(-h, zb, d)], T.N); poly(red, [T.P(-h, zb, d), T.P(h, zb, d), T.P(h, zb, d - run / n), T.P(-h, zb, d - run / n)], [0, 0, 1]) }
    both((g) => { const a = g * h, b = g * (h + 0.4), top = (s: number): V3[] => [T.P(s, 0, 0), T.P(s, 0, run + 0.25), T.P(s, 0.85, run + 0.25), T.P(s, FL + 0.08, 0.1), T.P(s, FL + 0.08, 0)]
      poly(red, top(a), [0, -g, 0]); poly(red, top(b), [0, g, 0]); const A = top(a), B = top(b)
      poly(red, [A[1], B[1], B[2], A[2]], T.N); poly(red, [A[2], B[2], B[3], A[3]], [1, 0, 2]); poly(red, [A[3], B[3], B[4], A[4]], [0, 0, 1]) })
    if (detail) both((g) => {
      const a = g * (h + 0.45), b = g * (CY - 0.05), s0 = Math.min(a, b), s1 = Math.max(a, b), m = 8
      fbox(iron, T, s0, s1, FL + 0.86, FL + 0.93, -0.17, -0.1); fbox(iron, T, s0, s1, FL + 0.6, FL + 0.64, -0.155, -0.115)
      for (let i = 0; i <= m; i++) { const s = s0 + 0.05 + ((s1 - s0 - 0.1) * i) / m, w = i % 2 ? 0.02 : 0.04; fbox(iron, T, s - w, s + w, FL - 0.01, FL + 0.86, -0.135 - w, -0.135 + w, 'tb') }
      for (const s of [2.75, 4.6]) star(T, g * s, 1.16)
    })
  }
  { // the hill side: seven bays, the middle one stepping forward with its great horseshoe door
    const F = centred(face([VR, VH], [VR, -VH])), H1 = VT - 0.5, z0 = 1.3
    const bays = [-11.75, -8.45, -5.1, 5.1, 8.45, 11.75]
    const lo = bays.map((c): Zone => [c - 0.95, c + 0.95, 3.6, 4.45]), lj = bays.flatMap((c): Zone[] => [-1, 1].map((k): Zone => [c + k * 0.48 - 0.31, c + k * 0.48 + 0.31, 2.12, 3.6])), hi = bays.map((c): Zone => [c - 0.68, c + 0.68, 5.95, 7.25])
    const la = (c: number): Arch[] => [-1, 1].map((k): Arch => ({ s: c + k * 0.48, R: 0.36, hw: 0.31, zc: 3.95, sill: 2.12 })), ha = (c: number): Arch[] => [-1, 1].map((k): Arch => ({ s: c + k * 0.32, R: 0.25, hw: 0.22, zc: 6.88, sill: 6.05 }))
    const C: Face = { ...F, P: (s: number, h: number, d = 0) => F.P(s, h, d + 0.4) }, cw = 2.7
    both((g) => { const a = g > 0 ? cw : -VH, b = g > 0 ? VH : -cw; q(red, F, a, b, 0, z0); striped(F, a, b, z0, H1, [...lo, ...(detail ? lj : []), ...hi].filter((z) => z[0] > a && z[1] < b))
      const J = g > 0 ? face([VR - 0.4, -cw], [VR, -cw]) : face([VR, cw], [VR - 0.4, cw]); q(red, J, 0, J.L, 0, z0); striped(J, 0, J.L, z0, H1) })
    bays.forEach((c, i) => { arched(F, lo[i], la(c), 0, false); arched(F, hi[i], ha(c), 0, false) })
    const dz: Zone = [-1.3, 1.3, 3.55, 5.2], row: Zone = [-1.72, 1.72, 5.95, 7.25]
    q(red, C, -cw, cw, 0, z0); striped(C, -cw, cw, z0, H1, [dz, row, ...(detail ? [[-0.7, 0.7, z0, 3.55] as Zone] : [])])
    arched(C, dz, [{ s: 0, R: 0.8, hw: 0.7, zc: 4.1, sill: z0, door: true }], 0, true); arched(C, row, [-2.5, -1.5, -0.5, 0.5, 1.5, 2.5].map((k): Arch => ({ s: k * 0.55, R: 0.24, hw: 0.21, zc: 6.88, sill: 6.05 })), 0, false)
    if (detail) both((g) => fbox(stone, C, Math.min(g * 1.95, g * 2.02), Math.max(g * 1.95, g * 2.02), z0, H1, 0, 0.06, 'ktb'))
  }
  cornice([[4.9, CY], [VF, CY], [VF, VH], [VR, VH], [VR, 2.7], [VR - 0.4, 2.7], [VR - 0.4, -2.7], [VR, -2.7], [VR, -VH], [VF, -VH], [VF, -CY], [4.9, -CY]], VT, 0.28)
  cap(stone, [[VR + 0.3, -VH + 0.3], [VF - 0.3, -VH + 0.3], [VF - 0.3, -CY - 0.3], [CF - 0.4, -CY - 0.3], [CF - 0.4, CY + 0.3], [VF - 0.3, CY + 0.3], [VF - 0.3, VH - 0.3], [VR + 0.3, VH - 0.3], [VR + 0.3, 2.6], [VR - 0.1, 2.6], [VR - 0.1, -2.6], [VR + 0.3, -2.6]], [], VT - 0.03)

  // ===== the glass roof over the villa: a steep front slope, a long fall to a valley, a low rise behind =====
  {
    const z0 = VT - 0.05, yAt = (z: number) => 12.45 - (z - z0) * 0.58
    const A: XY[] = [[6.1, z0], [4.35, 12.12], [-2.1, 10.45], [-8, 8.95], [-12.9, 10.2], [-14.35, z0]] // x, z
    const V = (i: number, g: number, t = 1): V3 => [A[i][0], g * yAt(A[i][1]) * t, A[i][1]]
    const mats = [glass, glass, white, white, glass]
    for (let i = 0; i < 5; i++) {
      const dx = A[i + 1][0] - A[i][0], dz = A[i + 1][1] - A[i][1], n: V3 = [dz, 0, -dx]
      poly(mats[i], [V(i, -1), V(i, 1), V(i + 1, 1), V(i + 1, -1)], n)
      const m = detail ? 22 : 8, pt = mats[i] === white ? iron : white
      if (detail || mats[i] === glass) for (let k = 1; k < m; k++) { const t = -1 + (2 * k) / m; if (i !== 3) rib(pt, V(i, 1, t), V(i + 1, 1, t), n, detail ? 0.07 : 0.14) }
      if (detail && i !== 3) for (const f of i === 0 ? [0.3] : [0.5]) rib(pt, lerp(V(i, -1), V(i + 1, -1), f), lerp(V(i, 1), V(i + 1, 1), f), n, 0.07, 0.09)
    }
    both((g) => {
      const n: V3 = [0, g, 0.58], foot = (x: number): V3 => [x, g * yAt(z0), z0]
      poly(glass, [V(0, g), V(1, g), V(2, g), V(3, g), foot(-8)], n); poly(glass, [foot(-8), V(3, g), V(4, g), V(5, g)], n)
      const zt = (x: number) => { for (let i = 0; i < 5; i++) if (x <= A[i][0] && x >= A[i + 1][0]) return A[i][1] + ((A[i][0] - x) / (A[i][0] - A[i + 1][0])) * (A[i + 1][1] - A[i][1]); return z0 }
      for (let x = 4.35; x > -13; x -= detail ? 1.25 : 2.9) { const z = zt(x) - 0.18; if (z - z0 > 0.3) rib(white, foot(x), [x, g * yAt(z), z], n, detail ? 0.07 : 0.14) }
      if (detail) { rib(iron, V(0, g), V(1, g), [1, g * 1.2, 1], 0.1, 0.05, true); rib(iron, V(4, g), V(5, g), [-1, g * 1.2, 1], 0.1, 0.05, true) }
    })
    if (detail) { rib(iron, V(1, -1), V(1, 1), [0.5, 0, 1], 0.16, 0.08, true); rib(iron, V(4, -1), V(4, 1), [-0.3, 0, 1], 0.16, 0.08, true); rib(iron, V(3, -1), V(3, 1), [0, 0, 1], 0.35, 0.09) }
    // the concrete chimney by the south end
    box(glass, -7.6, -5.7, -10.75, -9.2, 8.6, 13.8, 'b')
    if (detail) box(iron, -7.45, -5.85, -10.6, -9.35, 13.8, 13.86, 'b')
  }

  // ===== ironwork of the greenhouses =====
  /** One glazed bay between two columns: a horseshoe arch, its panes, roundels in the spandrels, a frieze of small arches. */
  const bay = (F: Face, a: number, b: number, z0: number, top: number, eave: number) => {
    const c = (a + b) / 2, R = (b - a) / 2 - 0.1, hw = R - 0.07, zc = top - R - 0.05, zn = zc - Math.sqrt(R * R - hw * hw), n = detail ? 12 : 6
    const a0 = -Math.acos(hw / R), at = (r: number, i: number, d: number) => { const t = a0 + ((Math.PI - 2 * a0) * i) / n; return F.P(c + r * Math.cos(t), zc + r * Math.sin(t), d) }
    const w = detail ? 0.11 : 0.15, d = detail ? 0.1 : 0.06
    for (let i = 0; i < n; i++) { const t = a0 + ((Math.PI - 2 * a0) * (i + 0.5)) / n, N: V3 = [Math.cos(t) * F.t[0], Math.cos(t) * F.t[1], Math.sin(t)]
      poly(iron, [at(R - w, i, d), at(R, i, d), at(R, i + 1, d), at(R - w, i + 1, d)], F.N)
      if (detail) { poly(iron, [at(R - w, i, 0), at(R - w, i + 1, 0), at(R - w, i + 1, d), at(R - w, i, d)], [-N[0], -N[1], -N[2]]); poly(iron, [at(R, i, 0), at(R, i + 1, 0), at(R, i + 1, d), at(R, i, d)], N) } }
    bar(F, a, b, top, top + 0.1, 0.12, 'lr')
    if (!detail) return
    // panes: uprights, cross bars, two concentric rings in the head
    const e = 0.05, qb = (s0: number, s1: number, h0: number, h1: number) => q(iron, F, s0, s1, h0, h1, e)
    for (const s of [-0.62, -0.31, 0, 0.31, 0.62]) qb(c + s * R - 0.02, c + s * R + 0.02, z0, s === 0 ? zc + R - w : zc)
    const nb = 4; for (let i = 0; i <= nb; i++) { const h = z0 + ((zc - z0) * (i + 1)) / (nb + 1), W = h > zn ? R - 0.06 : (b - a) / 2 - 0.09; q(iron, F, c - W, c + W, h - 0.025, h + 0.025, e + 0.02) }
    for (const r of [0.62 * R, 0.31 * R]) { const m = 6, p = (k: number, i: number) => F.P(c + k * Math.cos((Math.PI * i) / m), zc + k * Math.sin((Math.PI * i) / m), e); for (let i = 0; i < m; i++) poly(iron, [p(r - 0.02, i), p(r + 0.02, i), p(r + 0.02, i + 1), p(r - 0.02, i + 1)], F.N) }
    both((g) => ring(F, c + g * (R - 0.09), top - 0.24, 0.17, 0.05, 6))
    // the frieze
    const z1 = top + 0.1, m = 6
    for (let i = 1; i < m; i++) { const s = a + ((b - a) * i) / m; if (i === 3) bar(F, s - 0.05, s + 0.05, z1, eave, 0.1, 'tb'); else qb(s - 0.02, s + 0.02, z1, eave - 0.12) }
    frieze(F, a, b, m, eave)
  }
  /** Small ogee heads under the eaves. */
  const frieze = (F: Face, a: number, b: number, m: number, eave: number) => {
    const w = (b - a) / m
    for (let i = 0; i < m; i++) { const s = a + i * w; poly(iron, [F.P(s, eave, 0.06), F.P(s, eave - 0.26, 0.06), F.P(s + w * 0.5, eave - 0.07, 0.06), F.P(s + w * 0.5, eave, 0.06)], F.N); poly(iron, [F.P(s + w, eave, 0.06), F.P(s + w, eave - 0.26, 0.06), F.P(s + w * 0.5, eave - 0.07, 0.06), F.P(s + w * 0.5, eave, 0.06)], F.N) }
  }
  function ring(F: Face, s: number, h: number, r: number, w: number, n: number, d = 0.06) {
    const p = (k: number, i: number) => F.P(s + k * Math.cos((2 * Math.PI * i) / n), h + k * Math.sin((2 * Math.PI * i) / n), d)
    for (let i = 0; i < n; i++) poly(iron, [p(r - w, i), p(r, i), p(r, i + 1), p(r - w, i + 1)], F.N)
  }
  /** A cast-iron column: slim shaft on a panelled foot, a block capital, the pier over it to the eaves. */
  const column = (F: Face, s: number, z0: number, zk: number, eave: number, w = 1) => {
    if (!detail) { q(iron, F, s - 0.1 * w, s + 0.1 * w, z0, eave, 0.12); return }
    fbox(iron, F, s - 0.13 * w, s + 0.13 * w, z0, z0 + 0.55, 0, 0.2, 'kb'); fbox(iron, F, s - 0.08 * w, s + 0.08 * w, z0 + 0.55, zk - 0.14, 0, 0.15, 'ktb')
    fbox(iron, F, s - 0.17 * w, s + 0.17 * w, zk - 0.14, zk + 0.16, 0, 0.2, 'k'); fbox(iron, F, s - 0.08 * w, s + 0.08 * w, zk + 0.16, eave, 0, 0.15, 'ktb')
  }
  /** A ladder strip between two flat posts. */
  const ladder = (F: Face, a: number, b: number, z0: number, eave: number) => {
    const w = 0.09
    if (!detail) { q(iron, F, a, a + 0.13, z0, eave, 0.06); q(iron, F, b - 0.13, b, z0, eave, 0.06); return }
    bar(F, a, a + w, z0, eave, 0.14, 'tb'); bar(F, b - w, b, z0, eave, 0.14, 'tb')
    const n = 5; for (let i = 1; i <= n; i++) { const h = z0 + ((eave - z0) * i) / n - 0.06, m = (a + b) / 2; q(iron, F, a + w, b - w, h, h + 0.06, 0.06); if (i < n + 1) { poly(iron, [F.P(a + w, h, 0.06), F.P(a + w, h - 0.22, 0.06), F.P(m, h - 0.04, 0.06), F.P(m, h, 0.06)], F.N); poly(iron, [F.P(b - w, h, 0.06), F.P(b - w, h - 0.22, 0.06), F.P(m, h - 0.04, 0.06), F.P(m, h, 0.06)], F.N) } }
    q(iron, F, (a + b) / 2 - 0.015, (a + b) / 2 + 0.015, z0, eave - 0.1, 0.05)
  }
  /** The narrow bay with the wheel window. */
  const wheel = (F: Face, a: number, b: number, z0: number, eave: number) => {
    const c = (a + b) / 2, h = 5.0, r = 0.5
    bar(F, a, b, 4.05, 4.14, 0.08, 'lr'); bar(F, a, b, 5.8, 5.89, 0.08, 'lr')
    if (!detail) { ring(F, c, h, r, 0.14, 6); return }
    ring(F, c, h, r, 0.08, 12, 0.08); ring(F, c, h, 0.17, 0.05, 8)
    for (let i = 0; i < 8; i++) { const t = (Math.PI * (i + 0.5)) / 4, u: XY = [Math.cos(t), Math.sin(t)], p = (k: number, g: number) => F.P(c + u[0] * k - u[1] * g * 0.02, h + u[1] * k + u[0] * g * 0.02, 0.06); poly(iron, [p(0.15, -1), p(r - 0.06, -1), p(r - 0.06, 1), p(0.15, 1)], F.N) }
    ring(F, c, h + 0.65, 0.13, 0.04, 6); ring(F, c, h - 0.68, 0.13, 0.04, 6)
    // below: a small arch and its panes
    const R = (b - a) / 2 - 0.04, zc = 4.0 - R, n = 6, p = (k: number, i: number) => F.P(c + k * Math.cos((Math.PI * i) / n), zc + k * Math.sin((Math.PI * i) / n), 0.07)
    for (let i = 0; i < n; i++) poly(iron, [p(R - 0.08, i), p(R, i), p(R, i + 1), p(R - 0.08, i + 1)], F.N)
    for (const s of [-0.2, 0.2]) q(iron, F, c + s - 0.02, c + s + 0.02, z0, zc + R * 0.8, 0.05)
    for (const k of [1.5, 2.35, zc]) q(iron, F, a, b, k - 0.025, k + 0.025, 0.07)
    for (const s of [-0.2, 0.2]) q(iron, F, c + s - 0.02, c + s + 0.02, 5.89, eave - 0.12, 0.05)
    frieze(F, a, b, 3, eave)
  }
  /** Iron cresting: slim posts with buds and two rails. */
  const crest = (a: V3, b: V3, step: number, h: number) => {
    if (!detail) return
    const F = face([a[0], a[1]], [b[0], b[1]]), n = Math.max(1, Math.round(F.L / step)), z = a[2]
    for (const k of [0.45, 0.95]) fbox(iron, F, 0, F.L, z + h * k - 0.02, z + h * k + 0.02, -0.02, 0.02, 'lr')
    for (let i = 0; i <= n; i++) { const s = (F.L * i) / n; fbox(iron, F, s - 0.022, s + 0.022, z, z + h + 0.1, -0.022, 0.022, 'b') }
  }
  const PL = 0.95 // top of the greenhouses' stone plinth (0.2 m over the true one: the map's coarse terrain would bury that)
  both((g) => {
    // ----- wing: nine bays towards the garden
    const F = g > 0 ? face([WF, VH], [WF, Y1]) : face([WF, -Y1], [WF, -VH]), n = 9, w = F.L / n
    q(glass, F, 0, F.L, PL, WE); fbox(stone, F, 0, F.L, 0, PL, 0, 0.18, 'klrb')
    for (let i = 0; i < n; i++) bay(F, i * w, (i + 1) * w, PL, 5.42, WE - 0.12)
    for (let i = 0; i <= n; i++) column(F, Math.min(F.L - 0.14, Math.max(0.14, i * w)), PL, 3.95, WE - 0.12)
    fbox(iron, F, 0, F.L, WE - 0.12, WE + 0.02, 0, 0.35, 'klr')
    if (detail) for (let i = 1; i < 2 * n; i++) fbox(iron, F, (i * w) / 2 - 0.03, (i * w) / 2 + 0.03, WE - 0.34, WE - 0.12, 0, 0.26, 'kt')
    // its roof, hipped at both ends, shaded white
    const y = (t: number) => g * t, a = VH, b = Y1, h = 2.0, xe = WF + 0.35, ze = WE + 0.02
    const R = (x: number, t: number, z: number): V3 => [x, y(t), z]
    poly(white, [R(xe, a, ze), R(xe, b, ze), R(WX, b - h, WZ), R(WX, a + h, WZ)], [1, 0, 3]); poly(white, [R(WR, a, ze), R(WR, b, ze), R(WX, b - h, WZ), R(WX, a + h, WZ)], [-1, 0, 3])
    poly(white, [R(xe, a, ze), R(WR, a, ze), R(WX, a + h, WZ)], [0, -g, 3]); poly(white, [R(xe, b, ze), R(WR, b, ze), R(WX, b - h, WZ)], [0, g, 3])
    const nr = detail ? 18 : 6
    for (let i = 1; i < nr; i++) { const t = a + ((b - a) * i) / nr, k = Math.min(1, (t - a) / h, (b - t) / h)
      rib(iron, R(xe, t, ze), R(xe + (WX - xe) * k, t, ze + (WZ - ze) * k), [1, 0, 3], detail ? 0.05 : 0.09); rib(iron, R(WR, t, ze), R(WR + (WX - WR) * k, t, ze + (WZ - ze) * k), [-1, 0, 3], detail ? 0.05 : 0.09) }
    if (detail) { rib(iron, R(WX, a + h, WZ), R(WX, b - h, WZ), [0, 0, 1], 0.12, 0.06)
      const m = g < 0 ? 16 : 9; for (let i = 0; i < m; i++) { const t = a + 2.4 + ((b - a - 4.8) * i) / (m - 1), x = -0.55, z = ze + ((x - WR) * (WZ - ze)) / (WX - WR); const p = (dx: number, dy: number): V3 => [x + dx, y(t) + dy, z + dx * ((WZ - ze) / (WX - WR)) + 0.13]; poly(win, [p(-0.25, -0.22), p(0.25, -0.22), p(0.25, 0.22), p(-0.25, 0.22)], [-1, 0, 3]) } }
    crest(g > 0 ? [WF + 0.28, a, ze] : [WF + 0.28, -b, ze], g > 0 ? [WF + 0.28, b, ze] : [WF + 0.28, -a, ze], 1.2, 0.62)
    // ----- the brick rooms behind the wing: a low lean-to, a taller part in the middle
    const B = g > 0 ? face([WR, Y1], [WR, VH]) : face([WR, -VH], [WR, -Y1]); q(red, B, 0, B.L, 4.2, WE + 0.02)
    const m0 = 19.65, m1 = 28.25, xb = -4.2, xc = -5.85, zt = 6.32
    for (const [u, v] of [[VH, m0], [m1, Y1]] as [number, number][]) {
      const L = g > 0 ? face([xb, v], [xb, u]) : face([xb, -u], [xb, -v]); q(red, L, 0, L.L, 0, 4.0)
      poly(glass, [R(xb - 0.2, u, 4.0), R(xb - 0.2, v, 4.0), R(WR, v, 4.35), R(WR, u, 4.35)], [-1, 0, 4]); poly(iron, [R(xb - 0.2, u, 4.0), R(xb - 0.2, v, 4.0), R(xb, v, 4.0), R(xb, u, 4.0)], [0, 0, -1])
      const c = L.L / 2; for (const s of detail ? [c - 1.4, c + 1.4] : [c]) sash(L, s, 0.95, 2.0, 3.3)
    }
    const M = g > 0 ? face([xc, m1], [xc, m0]) : face([xc, -m0], [xc, -m1]); q(red, M, 0, M.L, 0, zt)
    for (const t of [m0, m1]) { const S = (t === m1) === g > 0 ? face([WR, y(t)], [xc, y(t)]) : face([xc, y(t)], [WR, y(t)]); q(red, S, 0, S.L, 0, zt) }
    const eq = (z: number, o: number) => [[xc - o, y(m0 - o)], [xc - o, y(m1 + o)], [WR, y(m1 + o)], [WR, y(m0 - o)]].map(([x, yy]): V3 => [x, yy, z])
    { const lo = eq(zt, 0.2), hi = eq(zt + 0.12, 0.2); poly(glass, hi, [0, 0, 1]); poly(iron, lo, [0, 0, -1]); for (let i = 0; i < 3; i++) poly(iron, [lo[i === 2 ? 3 : i], lo[i === 2 ? 0 : i + 1], hi[i === 2 ? 0 : i + 1], hi[i === 2 ? 3 : i]], [[-1, 0, 0], [0, g, 0], [0, -g, 0]][i] as V3) }
    if (detail) fbox(stone, M, 0, M.L, 3.7, 3.85, 0, 0.07, 'klr')
    for (const s of [1.6, 4.3, 7.0]) { sash(M, s, 0.9, 4.6, 5.5); sash(M, s, 0.95, 1.9, 3.35) }

    // ----- pavilion
    const cy = g * PC, y0 = cy - PH, y1 = cy + PH, x0 = PX - PH, x1 = PX + PH
    const front = centred(face([x1, y0], [x1, y1])), rear = centred(face([x0, y1], [x0, y0])), end = centred(g > 0 ? face([x1, y1], [x0, y1]) : face([x0, y0], [x1, y0])), inn = centred(g > 0 ? face([x0, y0], [x1, y0]) : face([x1, y1], [x0, y1]))
    const ev = PE - 0.12
    for (const f of [front, rear, end]) {
      q(glass, f, -PH, PH, PL, PE); if (f === front) fbox(stone, f, -PH - 0.2, PH + 0.2, 0, PL, 0, 0.2, 'kb'); if (f === end) { const e = g > 0 ? -1 : 1, a = e * 0.4, b = e * (PH + 0.2); fbox(stone, f, Math.min(a, b), Math.max(a, b), 0, PL, 0, 0.2, 'kb') }
      for (const k of [-1, 0, 1]) bay(f, k * 2.5 - 1.25, k * 2.5 + 1.25, PL, 5.75, ev)
      for (const s of [-1.25, 1.25]) column(f, s, PL, 4.2, ev)
      both((e) => { const s = (u: number, v: number): [number, number] => (e > 0 ? [u, v] : [-v, -u]); ladder(f, ...s(3.72, 4.25), PL, ev); wheel(f, ...s(4.25, 5.42), PL, ev); ladder(f, ...s(5.42, PH), PL, ev) })
    }
    // the garden rises to the hill side: a higher plinth there
    fbox(stone, rear, -PH - 0.27, PH + 0.27, 0, 1.2, 0, 0.27, 'kb'); { const e = g > 0 ? 1 : -1, a = e * -0.4, b = e * (PH + 0.2); fbox(stone, end, Math.min(a, b), Math.max(a, b), 0, 1.16, 0, 0.27, 'kb') }
    // the inner side shows beside the wing only
    q(glass, inn, -PH, PH, PL, PE)
    { const sg = g > 0 ? 1 : -1, s = (u: number, v: number): [number, number] => (sg > 0 ? [u, v] : [-v, -u]); fbox(stone, inn, ...s(WF - PX + 0.2, PH), 0, PL, 0, 0.2, 'klrb'); ladder(inn, ...s(5.42, PH), PL, ev); wheel(inn, ...s(4.25, 5.42), PL, ev); if (detail) bar(inn, ...s(WF - PX + 0.12, WF - PX + 0.24), PL, ev, 0.1, 'tb')
      const r = (u: number, v: number): [number, number] => (sg > 0 ? [-v, -u] : [u, v]); fbox(stone, inn, ...r(4.2, PH), 0, 1.2, 0, 0.27, 'klrb'); ladder(inn, ...r(5.42, PH), PL, ev) }
    // eaves, brackets, skirt roof up to the drum
    const o = PH + 0.38, e0 = PE - 0.12, e1 = PE + 0.03, sq = (k: number, z: number): V3[] => [[PX + k, cy - k, z], [PX + k, cy + k, z], [PX - k, cy + k, z], [PX - k, cy - k, z]], ns: V3[] = [[1, 0, 0], [0, 1, 0], [-1, 0, 0], [0, -1, 0]]
    const s1 = sq(o, e0), s2 = sq(o, e1), s0 = sq(PH, e0)
    for (let i = 0; i < 4; i++) { const j = (i + 1) % 4; poly(iron, [s1[i], s1[j], s2[j], s2[i]], ns[i]); poly(iron, [s0[i], s0[j], s1[j], s1[i]], [0, 0, -1]) }
    if (detail) for (const f of [front, rear, end]) for (const s of [-5.88, -5.45, -4.22, -3.76, -2.5, -1.25, 0, 1.25, 2.5, 3.76, 4.22, 5.45, 5.88]) fbox(iron, f, s - 0.035, s + 0.035, e0 - 0.26, e0, 0, 0.3, 'kt')
    const oct = (r: number, z: number): V3[] => Array.from({ length: 8 }, (_: unknown, i: number): V3 => { const t = (Math.PI * (i - 0.5)) / 4, k = r / Math.cos(Math.PI / 8); return [PX + k * Math.cos(t), cy + k * Math.sin(t), z] }) // side i faces angle i * 45
    const O = oct(DA, D0), dir = (i: number): V3 => [Math.cos((Math.PI * i) / 4), Math.sin((Math.PI * i) / 4), 0]
    for (let i = 0; i < 4; i++) { const c0 = s2[i], c1 = s2[(i + 1) % 4], u = O[2 * i], v = O[2 * i + 1], nn: V3 = [ns[i][0], ns[i][1], 2.4], nx = O[(2 * i + 2) % 8]
      poly(glass, [c0, c1, v, u], nn); poly(glass, [c1, nx, v], [dir(2 * i + 1)[0], dir(2 * i + 1)[1], 4])
      const m = detail ? 9 : 3; for (let k = 1; k < m; k++) rib(iron, lerp(c0, c1, k / m), lerp(u, v, k / m), nn, detail ? 0.05 : 0.09)
      if (detail) { rib(iron, c1, v, nn, 0.08, 0.06); rib(iron, c1, nx, [ns[(i + 1) % 4][0], ns[(i + 1) % 4][1], 2.4], 0.08, 0.06) } }
    // drum
      for (let i = 0; i < 8; i++) {
      const j = (i + 1) % 8, f = face([O[i][0], O[i][1]], [O[j][0], O[j][1]]), L = f.L
      q(glass, f, 0, L, D0, D1)
      bar(f, 0, 0.1, D0, D1 - 0.08, 0.1, 'tb'); bar(f, L - 0.1, L, D0, D1 - 0.08, 0.1, 'tb'); bar(f, L / 2 - 0.06, L / 2 + 0.06, D0, D1 - 0.08, 0.1, 'tb'); q(iron, f, 0.1, L - 0.1, D0, D0 + 0.14, 0.06)
      if (detail) both((e) => { const c = L / 2 + e * (L / 4 - 0.02), a = c - L / 4 + 0.1, b = c + L / 4 - 0.1, m = 4, w = (b - a) / m
        frieze(f, a, b, m, D1 - 0.06); for (let k = 1; k < m; k++) q(iron, f, a + k * w - 0.018, a + k * w + 0.018, D0 + 0.14, D1 - 0.3, 0.05)
        // the vent, a dark sash
        ringRect(f, a + w * 0.95, b - w * 0.95, D0 + 0.5, D1 - 0.6) })
      fbox(iron, f, -0.06, L + 0.06, D1 - 0.08, D1 + 0.06, 0, 0.16, 'klr')
      // dome, eight curved gores with ribs
      const prof: XY[] = detail ? [[DA + 0.1, D1 + 0.06], [3.35, 10.5], [2.65, 11.2], [1.6, 11.78], [0.35, 12.08]] : [[DA + 0.1, D1 + 0.06], [3.15, 10.75], [1.8, 11.7], [0.35, 12.08]]
      for (let k = 0; k < prof.length - 1; k++) { const A = oct(prof[k][0], prof[k][1]), B = oct(prof[k + 1][0], prof[k + 1][1]), u = dir(i), dz = prof[k + 1][1] - prof[k][1], dr = prof[k][0] - prof[k + 1][0], nn: V3 = [u[0] * dz, u[1] * dz, dr]
        poly(glass, [A[i], A[j], B[j], B[i]], nn)
        const c = Math.cos((Math.PI * (i - 0.5)) / 4), s = Math.sin((Math.PI * (i - 0.5)) / 4); rib(iron, A[i], B[i], [c * dz, s * dz, dr], detail ? 0.09 : 0.14, 0.06, true)
        if (detail) { if (k < 3) for (const t of [0.25, 0.5, 0.75]) rib(iron, lerp(A[i], A[j], t), lerp(B[i], B[j], t), nn, 0.035); if (k) rib(iron, A[i], A[j], nn, 0.04, 0.045) } }
    }
    // crestings round the eaves and the dome's foot, the crescent
    const cr = sq(o - 0.06, e1), cd = oct(DA + 0.12, D1 + 0.06)
    for (let i = 0; i < 4; i++) crest(cr[i], cr[(i + 1) % 4], 1.25, 0.72)
    for (let i = 0; i < 8; i++) crest(cd[i], cd[(i + 1) % 8], 1.55, 0.72)
    lathe(iron, PX, cy, [[0.45, 12.02], [0.38, 12.18], [0.12, 12.24], [0.09, 12.42], [0.17, 12.5], [0.05, 12.6], [0.03, detail ? 13.55 : 12.8]], detail ? 8 : 5)
    const cn = detail ? 9 : 5, C = (r: number, i: number, d: number): V3 => { const t = Math.PI * (0.62 + (1.76 * i) / cn); return [PX + d, cy + r * Math.cos(t), 12.98 + r * Math.sin(t)] }
    for (let i = 0; i < cn; i++) { const f = (k: number) => 0.1 * Math.sin((Math.PI * k) / cn) + 0.012, p = [C(0.3, i, 0), C(0.3, i + 1, 0), C(0.3 - f(i + 1), i + 1, 0), C(0.3 - f(i), i, 0)]
      const sh = (d: number) => p.map((v): V3 => [v[0] + d, v[1], v[2]]); poly(stone, sh(0.03), [1, 0, 0]); poly(stone, sh(-0.03), [-1, 0, 0]); const m = Math.PI * (0.62 + (1.76 * (i + 0.5)) / cn), a = sh(0.03), b = sh(-0.03)
      poly(stone, [a[0], a[1], b[1], b[0]], [0, Math.cos(m), Math.sin(m)]); poly(stone, [a[3], a[2], b[2], b[3]], [0, -Math.cos(m), -Math.sin(m)]) }
  })
  /** A white-framed window in the brick. */
  function sash(F: Face, s: number, w: number, h0: number, h1: number) {
    q(white, F, s - w / 2 - 0.08, s + w / 2 + 0.08, h0 - 0.08, h1 + 0.08, 0.06)
    if (!detail) { q(win, F, s - w / 2, s + w / 2, h0, h1, 0.12); return }
    both((g) => { const a = s + g * 0.04, b = s + (g * w) / 2, m = (h0 + h1) / 2; q(win, F, Math.min(a, b), Math.max(a, b), h0, m - 0.03, 0.12); q(win, F, Math.min(a, b), Math.max(a, b), m + 0.03, h1, 0.12) })
  }
  function ringRect(F: Face, a: number, b: number, h0: number, h1: number) {
    const w = 0.05, d = 0.1; q(iron, F, a, a + w, h0, h1, d); q(iron, F, b - w, b, h0, h1, d); q(iron, F, a + w, b - w, h1 - w, h1, d); q(iron, F, a + w, b - w, h0, h0 + w, d); q(iron, F, a + w, b - w, (h0 + h1) / 2 - 0.02, (h0 + h1) / 2 + 0.02, d)
  }
  return { stone, red, iron, glass, white, win }
}

if (import.meta.main) {
  for (const detail of [false, true]) {
    const m = buildLandhaus(detail)
    writeModel(`models/stuttgart-wilhelma-maurisches-landhaus${detail ? '.detail' : ''}.glb`, 'stuttgart-wilhelma-maurisches-landhaus', [
      { part: m.stone, material: finish('yellow-sandstone', 0xe6d5b1) },
      { part: m.red, material: finish('red-sandstone', 0xc99d85) },
      { part: m.iron, material: finish('iron-blue', 0x6f93b0) },
      { part: m.glass, material: { name: 'glass', color: 0xbac2bc, roughness: 0.35 } },
      { part: m.white, material: finish('roof-white', 0xdfe4e2) },
      { part: m.win, material: { name: 'window', color: 0x5f7788, roughness: 0.35 } },
    ])
  }
}
