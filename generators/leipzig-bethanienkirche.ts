/**
 * Bethanienkirche, Leipzig-Schleußig (1931-1933, Carl William Zweck and Hans Voigt): a round reinforced-concrete
 * tower with a 14 m cross on a tall window slot, a broad nave with lower aisles behind it, and two open stair arcades
 * that reach forward to the street and hold a small forecourt between them. Roughcast, flat two-step cornices.
 *
 * Frame: y runs along the nave away from the street (bearing 49.61), x to the right of it, z up. The origin is on the
 * axis. y = 0 of the GLB is 108.3 m above sea level, a little under the ground at the rear; the street lies at 109.7, so the
 * doors, steps and gates of the front start 1.4 m up, where the map draws the street, and the plain walls run down to 0.
 *
 * Sources
 * - Plan: OpenStreetMap way/40861886 (ODbL), https://www.openstreetmap.org/way/40861886
 * - DOM1, DGM1, LoD2 and DOP20: GeoSN, DL-DE-BY-2.0, https://www.geodaten.sachsen.de/
 * - History, 38.6 m tower, 14 m cross lit at night, 14.5 m stairs, floor 2.5 m over the street, architects:
 *   https://de.wikipedia.org/wiki/Bethanienkirche_(Leipzig) (CC BY-SA 4.0)
 * Photos:
 * - Bethanienkirche Leipzig, Andreas Wolf 01, CC0 (front; most measures)
 *   https://commons.wikimedia.org/wiki/File:Bethanienkirche_Leipzig.jpg
 * - Bethanienkirche Leipzig Schleußig Sep2008, Langer Thomas, CC BY-SA 3.0
 *   https://commons.wikimedia.org/wiki/File:Bethanienkirche_Leipzig_Schleu%C3%9Fig_Sep2008.jpg
 * - Bethanienkirche-Leipzig-Sep-2008-hs, HubertSt, CC BY-SA 4.0
 *   https://commons.wikimedia.org/wiki/File:Bethanienkirche-Leipzig-Sep-2008-hs.jpg
 * - SchleußigBethanien, Jwaller, CC BY-SA 3.0
 *   https://commons.wikimedia.org/wiki/File:Schleu%C3%9FigBethanien.JPG
 * - SchleußigBethanienR, Jwaller, CC BY-SA 3.0 (rear and east side)
 *   https://commons.wikimedia.org/wiki/File:Schleu%C3%9FigBethanienR.JPG
 * - Stieglitzstraße 42 Leipzig, 42-2 and 42-3, Freddo213, CC BY-SA 4.0
 *   https://commons.wikimedia.org/wiki/File:Stieglitzstra%C3%9Fe_42_Leipzig.jpg
 *   https://commons.wikimedia.org/wiki/File:Stieglitzstra%C3%9Fe_42-2_Leipzig.jpg
 *   https://commons.wikimedia.org/wiki/File:Stieglitzstra%C3%9Fe_42-3_Leipzig.jpg
 *
 * Measured: plan (OSM, surface model, orthophoto), heights of every roof (surface model; tower rim 140.9, LoD2 spire
 * 148.4 = 38.7 m over the street, published 38.6). Openings, arcades, cross, clocks and balconies were measured on the
 * front photo and the rear windows, oriel and stair on the rear photo, each with its camera solved on known corners.
 * Estimated: the rear window behind a tree (its left half is seen, drawn symmetrical); depth of recesses; the doors at
 * the rear; the basement windows' sills.
 * Assumed symmetrical: the west side (trees hide it but for its oval window) repeats the east side.
 * Left out: notice boards and banner, lamps, drainpipes, fences beside the church, the plot's own walls.
 * The clock hands are gilt in the photos; they share the pale paint of gates and glazing bars, as six materials are
 * used. No bare metal: the tower's roof is brown and green copper. No night photo; the cross is floodlit according to
 * the Wikipedia article.
 */
import { Part, writeGlb, type V3 } from './mesh'
import { PALETTE, finish } from './palette'
import { closeUp, roomFor } from './close-backs'
import { arch, bar, beam, block, cullHidden, fill, moulding, plate, quad, rect, reveal, tri, walls, whole, type Contour, type Facet, type XY } from './leipzig-thomaskirche'

const Y0 = 108.3, h = (asl: number) => asl - Y0
const G = h(109.65) // the street and forecourt
const mix = (a: number, b: number, t: number) => a + (b - a) * t
const AX = 13.5 // outer face of aisles and arcades
const YB = -10.5, YA = -8.8 // the two front walls
const YR = 21.1, YN = 22.4 // rear of the low corner blocks, of the nave
const TY = -7.1, TR = 4.2 // tower
const WI = 9.95, WF = -22.75 // arcade: inner face, front
const FLOOR = h(112.5)

/** The flat two-step cornice: a band, a recess under a sloped soffit, a slab. `z` is its top. */
const corn = (z: number, o = 0.27): [number, number][] => [[0, z - 0.62], [0.07, z - 0.62], [0.07, z - 0.4], [o, z - 0.27], [o, z], [-0.35, z], [-0.35, z - 0.1]]
const cornLow = (z: number, o = 0.27): [number, number][] => [[0, z - 0.64], [0.02, z - 0.62], [o, z - 0.27], [o, z], [-0.35, z]]

export function build(hi: boolean) {
  const S = <T>(a: T, b: T) => (hi ? a : b)
  const wa = new Part(), co = new Part(), rf = new Part(), gl = new Part(), br = new Part(), wh = new Part()
  const box = (p: Part, x0: number, x1: number, y0: number, y1: number, z0: number, z1: number) => block(p, Math.min(x0, x1), Math.max(x0, x1), y0, y1, z0, z1)
  const cornice = (pts: XY[], closed: boolean, z: number, o = 0.27, only?: (i: number) => boolean) => moulding(co, pts, closed, S(corn(z, o), cornLow(z, o)), false, only)
  const flat = (p: Part, q: V3[]) => { for (let i = 1; i < q.length - 1; i++) tri(p, q[0], q[i], q[i + 1]) }
  /** A plan drawn for the east side, mirrored to the west with its order kept counter-clockwise. */
  const side = (k: number, pts: XY[]): XY[] => (k > 0 ? pts : pts.map(([x, y]): XY => [-x, y]).reverse())
  /** s on a facet of a mirrored plan. */
  const sk = (k: number, f: Facet, s: number) => (k > 0 ? s : f.w - s)

  /** A rectangular opening with a reveal; in the low model a pane on the wall. Returns its hole. */
  const open = (f: Facet, H: Contour[], s: number, w: number, z0: number, z1: number, o: { depth?: number; fill?: Part; frame?: number; bars?: [number, number]; bar?: Part; always?: boolean; sill?: boolean } = {}) => {
    const c = rect(s - w / 2, s + w / 2, z0, z1), d = o.depth ?? 0.25, p = o.fill ?? gl
    if (!hi && !o.always) { fill(p, f, c, 0.05); return }
    reveal(co, f, c, 0, c, -d); fill(p, f, c, -d); H.push(c)
    const [nx, nz] = o.bars ?? [1, 1], t = 0.06, bp = o.bar ?? wh
    for (let i = 1; i < nx; i++) { const x = mix(s - w / 2, s + w / 2, i / nx); bar(bp, f, [x + t / 2, z0 + 0.01], [x + t / 2, z1 - 0.01], t, -d, -d + 0.07, 'e') }
    for (let i = 1; i < nz; i++) { const z = mix(z0, z1, i / nz); bar(bp, f, [s - w / 2 + 0.01, z - t / 2], [s + w / 2 - 0.01, z - t / 2], t, -d, -d + 0.08, 'e') }
    if (o.frame) { // a raised plaster band round the opening
      const a = o.frame, O = rect(s - w / 2 - a, s + w / 2 + a, z0 - a, z1 + a)
      const B = [[O[0], [O[1][0], z0]], [[O[1][0], z0], [s + w / 2, z1]], [[s - w / 2 - a, z1], O[2]], [[s - w / 2 - a, z0], [s - w / 2, z1]]] as XY[][]
      const R = [rect(O[0][0], O[1][0], O[0][1], z0), rect(s + w / 2, O[1][0], z0, z1), rect(O[0][0], O[1][0], z1, O[2][1]), rect(O[0][0], s - w / 2, z0, z1)]; void B
      for (const r of R) fill(wa, f, r, 0.09)
      reveal(wa, f, [...O], 0, [...O], 0.09); const I = [...c]; for (let i = 0; i < 4; i++) { const j = (i + 1) % 4; quad(wa, f.at(...I[j], 0), f.at(...I[i], 0), f.at(...I[i], 0.09), f.at(...I[j], 0.09)) }
    }
  }
  /** An oval window with a raised ring, in the detail model set into the wall. */
  const oval = (f: Facet, H: Contour[], s: number, z: number) => {
    const n = S(20, 10), el = (a: number, b: number): Contour => Array.from({ length: n }, (_, i) => { const t = ((i + 0.5) / n) * 2 * Math.PI - Math.PI * 0.75; return [s + a * Math.cos(t), z + b * Math.sin(t)] })
    const a = el(0.72, 1.02), b = el(1.06, 1.36)
    if (!hi) { reveal(co, f, b, 0, a, 0.12); fill(gl, f, a, 0.05); return }
    // the ring: outer edge, face, the throat down to the glass
    for (let i = 0; i < n; i++) { const j = (i + 1) % n; quad(co, f.at(...b[i], 0), f.at(...b[j], 0), f.at(...b[j], 0.14), f.at(...b[i], 0.14)); quad(co, f.at(...b[i], 0.14), f.at(...b[j], 0.14), f.at(...a[j], 0.1), f.at(...a[i], 0.1)); quad(co, f.at(...a[i], 0.1), f.at(...a[j], 0.1), f.at(...a[j], -0.3), f.at(...a[i], -0.3)) }
    fill(gl, f, a, -0.3); H.push(a)
    for (const k of [-0.24, 0.24]) { const q = 1.02 * Math.sqrt(1 - (k / 0.72) ** 2) - 0.02; bar(wh, f, [s + k + 0.03, z - q], [s + k + 0.03, z + q], 0.06, -0.3, -0.24, 'e') }
    for (const k of [-0.5, 0, 0.5]) { const q = 0.72 * Math.sqrt(1 - (k / 1.02) ** 2) - 0.02; bar(wh, f, [s - q, z + k - 0.03], [s + q, z + k - 0.03], 0.06, -0.3, -0.23, 'e') }
  }
  /** Lozenge lattice in the roughcast: dark holes behind crossing bars. */
  const lattice = (f: Facet, H: Contour[], s: number, z: number, w: number, hh: number) => {
    const c = rect(s - w / 2, s + w / 2, z - hh / 2, z + hh / 2)
    if (!hi) { fill(br, f, c, 0.05); return }
    reveal(co, f, c, 0, c, -0.2); fill(br, f, c, -0.2); H.push(c)
    const n = Math.round(w / 0.27), m = Math.round(hh / 0.27)
    for (let j = 0; j < m; j++) for (let i = 0; i <= n; i++) { // a lozenge on every other crossing
      const x = s - w / 2 + (i / n) * w, y = z - hh / 2 + ((j + 0.5) / m) * hh, a = (w / n) * 0.34, b = (hh / m) * 0.36
      if (i === 0 || i === n) continue
      const q: Contour = [[x - a, y], [x, y - b], [x + a, y], [x, y + b]]
      fill(wa, f, q, -0.03); reveal(wa, f, q, -0.2, q, -0.03)
    }
  }

  // ---- nave: a flat-gabled hall, its rear corners cut off
  {
    const zt = h(124.3), P: XY[] = [[-7.7, -6.8], [7.7, -6.8], [7.7, YR], [6.3, YN], [-6.3, YN], [-7.7, YR]], F = walls(P, true)
    F.forEach((f, i) => {
      const H: Contour[] = []
      if (i === 3) { // the altar window: four tall lights between deep fins, under a sloped head
        const c = f.w / 2, z0 = h(116.35), z1 = h(121.9), a = 2.55, R = rect(c - a, c + a, z0, z1)
        H.push(R); reveal(co, f, R, 0, R, -0.55); fill(gl, f, R, -0.55)
        for (const k of [-1, 0, 1]) { const s = c + k * 1.28; bar(wa, f, [s + 0.24, z0], [s + 0.24, z1], 0.48, -0.55, -0.1, 'e') }
        if (hi) { for (let k = 0; k < 4; k++) for (let j = 1; j < 9; j++) { const s = c - a + 0.3 + (k * (2 * a)) / 4, z = mix(z0, z1, j / 9); bar(br, f, [s, z], [s + 0.72, z], 0.05, -0.55, -0.49, 'e') } bar(co, f, [c - a - 0.2, z1], [c + a + 0.2, z1], 0.24, 0, 0.2) }
      }
      plate(wa, f, whole(f, 0, zt - 0.6), H)
      if (!hi || i === 0) return
      if (i === 1 || i === 5) return
    })
    cornice(P, true, zt)
    const r = (y: number, x: number, z: number): V3 => [x, y, z], z0 = zt - 0.08, z1 = h(124.65)
    for (const k of [-1, 1]) { const q = [r(-6.5, 7.4 * k, z0), r(20.95, 7.4 * k, z0), r(22.06, 6.15 * k, z0 + 0.05), r(22.06, 0, z1), r(-6.5, 0, z1)]; flat(rf, k > 0 ? q : q.reverse()) }
    tri(rf, r(-6.5, -7.4, z0), r(-6.5, 7.4, z0), r(-6.5, 0, z1)); tri(rf, r(22.06, 6.15, z0), r(22.06, -6.15, z0), r(22.06, 0, z1))
    box(rf, 5.0, 6.4, 19.2, 20.6, z0, h(125.3))
    if (hi) for (const y of [20.3, 12.9, 5.3]) for (const x of [-0.5, 0.7]) box(wh, x - 0.16, x + 0.16, y - 0.16, y + 0.16, h(124.5), h(124.95))
    // the altar bay on the rear wall, over the basement doors
    const Q: XY[] = [[4.95, YN], [4.95, 23.3], [-4.95, 23.3], [-4.95, YN]], zb = h(112.95), zc = h(116.0), W = walls(Q)
    W.forEach((f, i) => { const H: Contour[] = []; if (i === 1 && hi) for (const s of [1.9, 4.95, 8.0]) open(f, H, s, 0.22, h(114.6), h(115.3), { fill: br, depth: 0.2 }); plate(wa, f, whole(f, zb, zc), H) })
    flat(wa, [[-4.95, YN, zb], [-4.95, 23.3, zb], [4.95, 23.3, zb], [4.95, YN, zb]].reverse() as V3[])
    moulding(co, Q, false, [[0, zc - 0.2], [0.2, zc - 0.05], [0.2, zc + 0.08], [-0.9, zc + 0.36]])
    if (hi) moulding(co, Q, false, [[0, zb], [0.06, zb], [0.06, zb + 0.16], [0, zb + 0.16]])
    const f = F[3]; for (const [s, w] of [[1.7, 1.15], [3.9, 1.3], [6.3, 1.3], [8.7, 1.3], [10.9, 1.15]]) { const c = rect(s - w / 2, s + w / 2, h(108.6), h(111.9)); fill(i2(s) ? br : wh, f, c, S(0.05, 0.04)); if (hi) frameOn(f, c, 0.12) }
  }
  function i2(s: number) { return Math.abs(s - 6.3) < 1 }
  /** A raised surround of a closed leaf on a wall. */
  function frameOn(f: Facet, c: Contour, a: number) {
    const [x0, z0] = c[0], [x1, z1] = c[2]
    bar(co, f, [x0, z0], [x0, z1], a, 0, 0.14); bar(co, f, [x1 + a, z0], [x1 + a, z1], a, 0, 0.14); bar(co, f, [x0 - a, z1], [x1 + a, z1], a, 0, 0.16)
  }

  // ---- aisles with their four raised corner blocks, and the low blocks at the rear
  for (const k of [-1, 1]) {
    const zt = h(121.75), zk = h(122.35), zl = h(117.2), y0 = -11.3, y1 = -7.9, y2 = 13.6, y3 = 16.4
    const long = walls(side(k, [[AX, y0], [AX, YR]]))[0], H: Contour[] = []
    const at = (y: number) => sk(k, long, y - y0)
    for (let i = 0; i < 7; i++) {
      const y = 10.6 - i * 2.12
      open(long, H, at(y), 1.04, h(114.45), h(119.85), { frame: 0.17, bars: [2, 14], depth: 0.13, always: false })
      open(long, H, at(y), 0.95, h(110.5), h(112.15), { fill: i === 2 || i > 4 ? gl : wh, depth: 0.14 })
      if (hi) bar(co, long, [at(y) - 0.6, h(112.16)], [at(y) + 0.6, h(112.16)], 0.14, 0, 0.12)
    }
    oval(long, H, at(-9.3), h(115.1))
    open(long, H, at(15.1), 1.35, h(112.55), h(115.2), { fill: br, depth: 0.9, always: true }) // the door on the side stair
    // the wall steps up over the corner blocks and down over the low rear block
    const top = ([[YR, zl - 0.62], [y3, zl - 0.62], [y3, zk - 0.62], [y2, zk - 0.62], [y2, zt - 0.62], [y1, zt - 0.62], [y1, zk - 0.62], [y0, zk - 0.62]] as XY[]).map(([y, z]): XY => [at(y), z])
    plate(wa, long, k > 0 ? [[0, 0], [long.w, 0], ...top] : [[0, 0], [long.w, 0], ...top.reverse()], H)
    // corner blocks
    for (const [a, b, inn] of [[y0, y1, 10.25], [y2, y3, 11.3]] as const) {
      const P = side(k, [[AX, a], [AX, b], [inn, b], [inn, a]]), W = walls(P, true)
      W.forEach((f) => { const e = f.at(f.w / 2, 0, 0); if (Math.abs(Math.abs(e[0]) - AX) < 0.01) return; plate(wa, f, whole(f, Math.abs(e[1] - y0) < 0.01 || (a === y0 && Math.abs(e[0]) < 10.3) ? 0 : h(116.5), zk - 0.62)) })
      cornice(P, true, zk); flat(rf, P.map(([x, y]): V3 => [x - Math.sign(x) * (Math.abs(x) > 12 ? 0.3 : -0.3), y + (y === a ? 0.3 : -0.3), zk - 0.07]))
    }
    // rear wall of the aisle beside its corner block, set back a little
    { const f = walls(side(k, [[11.3, 15.9], [7.7, 15.9]]))[0]; plate(wa, f, whole(f, h(116.5), zt - 0.62)); cornice(side(k, [[11.3, 15.9], [7.7, 15.9]]), false, zt) }
    { const P = side(k, [[AX, y1], [AX, y2]]); cornice(P, false, zt) }
    { const q: V3[] = [[13.2, y1, zt - 0.07], [13.2, y2, zt - 0.07], [11.45, y2, zt], [11.45, 15.6, zt - 0.05], [7.7, 15.6, zt - 0.05], [7.7, YA + 0.3, h(121.83)], [10.55, YA + 0.3, h(121.83)], [10.55, y1, zt + 0.03]].map(([x, y, z]): V3 => [x * k, y, z]); flat2(rf, k > 0 ? q : q.reverse()) }
    // low rear block
    { const P = side(k, [[AX, y3], [AX, YR], [7.7, YR]]), f = walls(side(k, [[AX, YR], [7.7, YR]]))[0], Hr: Contour[] = [], s = (x: number) => sk(k, f, AX - x)
      oval(f, Hr, s(9.3), h(115.1))
      for (const x of [11.0, 9.3, 8.25]) open(f, Hr, s(x), x < 9 ? 0.6 : 1.35, h(109.3), h(111.75), { fill: wh, depth: 0.16 })
      plate(wa, f, whole(f, 0, zl - 0.62), Hr); cornice(P, false, zl)
      if (hi) { bar(co, f, [s(k > 0 ? 11.9 : 7.72), h(111.8)], [s(k > 0 ? 7.72 : 11.9), h(111.8)], 0.16, 0, 0.3) }
      const q: V3[] = [[13.2, y3, zl - 0.07], [13.2, 20.8, zl - 0.07], [7.7, 20.8, zl - 0.07], [7.7, 15.9, zl - 0.07], [11.3, 15.9, zl - 0.07], [11.3, y3, zl - 0.07]].map(([x, y, z]): V3 => [x * k, y, z]); flat2(rf, k > 0 ? q : q.reverse()) }
    // side stair: a landing at the door, a flight down to the rear
    { const X = 15.3, ya = 14.3, yb = 16.9, yc = 21.0, zp = h(113.5), zq = h(111.75), zg = h(109.2), t = 0.24
      const W = walls(side(k, [[X, ya], [X, YR + 1.2]]))[0], s = (y: number) => sk(k, W, y - ya), I = walls(side(k, [[X - t, ya], [X - t, YR + 1.2]]).reverse())[0]
      const line: XY[] = [[ya, zp], [yb, zp], [yc, zq], [YR + 1.2, zq]]
      const L = (f: Facet, g: (y: number) => number, up: boolean) => { const q = line.map(([y, z]): XY => [g(y), z]); const P: Contour = up ? [[0, 0], [f.w, 0], ...q.reverse()] : [[0, 0], [f.w, 0], ...q]; plate(wa, f, P) }
      L(W, s, k > 0); L(I, (y) => sk(-k, I, y - ya), k < 0)
      for (let i = 0; i < 3; i++) { const [p, q] = [line[i], line[i + 1]], A = (y: number, z: number): V3[] => [[(X + 0.07) * k, y, z + 0.1], [(X - t - 0.07) * k, y, z + 0.1], [(X - t - 0.07) * k, y, z], [(X + 0.07) * k, y, z]], a = A(...p), b = A(...q)
        for (let j = 0; j < 4; j++) { const m = (j + 1) % 4; if (k > 0) quad(co, b[j], b[m], a[m], a[j]); else quad(co, a[j], a[m], b[m], b[j]) } 
        if (i === 2) { if (k > 0) quad(co, b[3], b[2], b[1], b[0]); else quad(co, b[0], b[1], b[2], b[3]) } if (i === 0) { if (k > 0) quad(co, a[0], a[1], a[2], a[3]); else quad(co, a[3], a[2], a[1], a[0]) } }
      const S0 = walls(side(k, [[AX, ya], [X, ya]]))[0], E = walls(side(k, [[X, YR + 1.2], [X - t, YR + 1.2]]))[0]
      plate(wa, S0, whole(S0, 0, zp)); { const a = AX * k, b = X * k; box(co, a, b + 0.07 * k, ya - 0.07, ya + t, zp, zp + 0.1) } ; box(wa, AX * k, (X - t) * k, ya, ya + t, FLOOR, zp)
      plate(wa, E, whole(E, 0, zq))
      box(wa, AX * k, (X - t) * k, ya, yb, 0, FLOOR)
      const n = S(18, 6); for (let i = 1; i < n; i++) { const y = mix(yb, YR + 0.9, i / n), z = mix(FLOOR, zg, i / n); box(co, AX * k, (X - t) * k, mix(yb, YR + 0.9, (i - 1) / n), y, 0, z) } }
  }
  /** A flat or nearly flat roof of any outline. */
  function flat2(p: Part, q: V3[]) { const f: Facet = { w: 1, round: false, at: (s, z) => [s, z, q.find((v) => Math.abs(v[0] - s) < 1e-6 && Math.abs(v[1] - z) < 1e-6)?.[2] ?? 0], l: () => 0, r: () => 1, n: () => [0, 0, 1] }; plate(p, f, q.map(([x, y]): XY => [x, y])) }

  // ---- the two front walls between the corner blocks
  {
    const zA = h(121.9), zB = h(119.35)
    const fa = walls([[-10.45, YA], [10.45, YA]])[0], Ha: Contour[] = []; flat(rf, [[-7.9, YA + 0.3, zA - 0.07], [7.9, YA + 0.3, zA - 0.07], [7.9, -6.6, zA - 0.07], [-7.9, -6.6, zA - 0.07]])
    for (const k of [-1, 1]) lattice(fa, Ha, fa.w / 2 + k * 5.5, h(120.15), 0.95, 0.62)
    plate(wa, fa, whole(fa, zB - 0.5, zA - 0.6), Ha); cornice([[-10.45, YA], [10.45, YA]], false, zA)
    flat(rf, [[-10.3, YB + 0.3, zB - 0.07], [10.3, YB + 0.3, zB - 0.07], [10.3, YA, zB - 0.07], [-10.3, YA, zB - 0.07]])
    const fb = walls([[-10.3, YB], [10.3, YB]])[0], Hb: Contour[] = [], c = fb.w / 2
    for (const k of [-1, 1]) {
      lattice(fb, Hb, c + k * 4.95, h(114.75), 0.72, 0.72)
      if (k < 0) lattice(fb, Hb, c - 4.95, h(111.3), 1.1, 0.72)
      // the brown side doors under their hoods
      const s = c + k * 6.95; open(fb, Hb, s, 1.25, G, h(112.2), { fill: br, depth: 0.22, always: true })
      bar(co, fb, [s - 0.98, h(112.6)], [s + 0.98, h(112.6)], 0.3, 0, 0.42); if (hi) bar(co, fb, [s - 1.05, h(112.9)], [s + 1.05, h(112.9)], 0.09, 0, 0.5)
      if (hi) { const g = rect(s - 0.25, s + 0.25, h(111.0), h(111.75)); for (let i = 0; i < 2; i++) for (let j = 0; j < 3; j++) fill(wh, fb, rect(g[0][0] + i * 0.27, g[0][0] + i * 0.27 + 0.2, h(111.0) + j * 0.26, h(111.0) + j * 0.26 + 0.2), -0.16) }
      open(fb, Hb, c + k * 9.0 * 1, 0.01, h(118), h(118.01), { fill: wa, always: false })
    }
    // the lift door of 2016, east of the main entrance
    open(fb, Hb, c + 5.25, 0.95, G, h(111.85), { fill: wh, depth: 0.2, always: true })
    bar(wh, fb, [c + 4.55, h(112.02)], [c + 6.1, h(112.02)], 0.12, 0, 0.75)
    // main entrance: five pale leaves, glass in each, set back under the canopy
    { const R = rect(c - 2.65, c + 2.65, G, h(112.3)); Hb.push(R); reveal(co, fb, R, 0, R, -0.5); fill(wh, fb, R, -0.5)
      for (let i = 0; i < 5; i++) { const s = c - 2.65 + (i + 0.5) * 1.06; if (hi) for (let j = 0; j < 3; j++) { const q = rect(s - 0.3, s + 0.3, mix(G + 0.75, h(112.05), j / 3), mix(G + 0.75, h(112.05), (j + 1) / 3) - 0.1); fill(gl, fb, q, -0.44); reveal(wh, fb, q, -0.5, q, -0.44) } else fill(gl, fb, rect(s - 0.32, s + 0.32, G + 0.75, h(112.05)), -0.44); if (hi && i) bar(wh, fb, [s - 0.5, G], [s - 0.5, h(112.3)], 0.06, -0.5, -0.42, 'e') } }
    plate(wa, fb, whole(fb, 0, zB - 0.6), Hb); cornice([[-10.3, YB], [10.3, YB]], false, zB)
    // bowed canopy
    const n = S(14, 7), ch = 4.95, sg = 1.75, R = (ch * ch + sg * sg) / (2 * sg), a = Math.asin(ch / R)
    const P: XY[] = Array.from({ length: n + 1 }, (_, i) => { const t = mix(-a, a, i / n); return [R * Math.sin(t), YB - sg + R - R * Math.cos(t)] })
    const z0 = h(112.82), z1 = h(113.18)
    moulding(wa, P, false, [[-0.3, z0 - 0.02], [0, z0], [0, z1]], true); moulding(co, P, false, S([[-0.1, z1], [0.1, z1], [0.1, z1 + 0.13], [-0.1, z1 + 0.15]], [[0, z1 - 0.05], [0.1, z1], [0.1, z1 + 0.13]]), true)
    flat(co, P.map(([x, y]): V3 => [x, y, z1 + 0.14])); flat(br, [...P].reverse().map(([x, y]): V3 => [x * 0.97, mix(YB, y, 0.9), z0 - 0.02]))
  }

  // ---- the stair arcades
  for (const k of [-1, 1]) {
    const zt = h(118.85), z1 = h(117.3), P = side(k, [[AX, WF], [AX, -10.0]]), yE = YB, D = 0.75, Wd = 0.62
    const cy = (i: number) => -21.63 + 2.07 * i // the six openings
    const out = walls(side(k, [[AX, WF], [AX, y0()]]))[0], inn = walls(side(k, [[WI, yE], [WI, WF]]))[0], fr = walls(side(k, [[WI, WF], [AX, WF]]))[0]
    // beams over the openings, with a ceiling
    const bt = (f: Facet, a: number, b: number) => plate(wa, f, rect(a, b, z1, zt - 0.6))
    bt(out, 0, out.w); bt(inn, 0, inn.w); bt(fr, 0, fr.w)
    flat(br, side(k, [[WI, WF], [AX, WF], [AX, yE], [WI, yE]]).reverse().map(([x, y]): V3 => [x, y, z1]))
    { const a = k > 0 ? [[WI, yE + 0.1], [WI, WF], [AX, WF], [AX, -10.3]] : [[-AX, -10.3], [-AX, WF], [-WI, WF], [-WI, yE + 0.1]]; cornice(a as XY[], false, zt) ; void P }
    flat(rf, side(k, [[WI + 0.3, WF + 0.3], [AX - 0.3, WF + 0.3], [AX - 0.3, y0()], [WI + 0.3, y0()]]).map(([x, y]): V3 => [x, y, zt - 0.07])); if (hi) box(wh, 11.5 * k, 12.3 * k, -13.6, -12.6, zt - 0.1, zt + 0.25)
    // pillars: two at the front, then pairs between the openings
    // seen from outside their faces are roughcast, towards the passage and the rear in the shade
    const pier = (x0: number, x1: number, a: number, b: number) => walls(side(k, [[x0, a], [x1, a], [x1, b], [x0, b]]), true).forEach((f) => { const c = f.at(f.w / 2, 0, 1), m = f.at(f.w / 2, 0, 0), dx = (c[0] - m[0]) * k, inward = x0 < 11 ? dx > 0.5 : dx < -0.5; plate(inward ? br : c[1] - m[1] > 0.5 ? co : wa, f, whole(f, 0, z1)) })
    for (let i = 0; i <= 6; i++) {
      const a = i ? cy(i - 1) + 0.715 : WF, b = i < 6 ? cy(i) - 0.715 : 0
      if (i < 6) pier(WI, WI + D, a, b)
      if (i < 6) pier(AX - D, AX, a, b)
    }
    for (const [x0, x1] of [[WI, WI + D], [AX - D, AX]]) box(co, (x0 - 0.05) * k, (x1 + 0.05) * k, WF - 0.05, cy(0) - 0.66, 0, G + 0.3)
    // the flight and the landing
    const yb = -21.76, ye = -16.2, n = S(16, 6), xi = WI + D - 0.22, xo = AX - D + 0.22
    for (let i = 0; i < n; i++) box(co, xi * k, xo * k, mix(yb, ye, i / n), mix(yb, ye, (i + 1) / n), 0, mix(G, FLOOR, (i + 1) / n))
    box(co, xi * k, xo * k, ye, -11.32, 0, FLOOR)
    // solid parapets between the pillars, rising with the steps under a dark coping
    for (const [x0, x1] of [[xi - 0.2, xi], [xo, xo + 0.26]]) {
      const Lp: XY[] = [[-21.0, h(110.95)], [ye + 0.2, h(113.55)], [-11.3, h(113.55)]]
      for (let i = 0; i < 2; i++) {
        const [a, b] = [Lp[i], Lp[i + 1]], q = ([x, y, z]: V3): V3 => [x * k, y, z], R = (y: number, z: number, g: number, lo: number): V3[] => [[x0 - g, y, lo], [x1 + g, y, lo], [x1 + g, y, z], [x0 - g, y, z]].map((v) => q(v as V3))
        const hexa = (p: Part, A: V3[], B: V3[]) => { const Q = (a: V3, b: V3, c: V3, d: V3) => (k > 0 ? quad(p, a, b, c, d) : quad(p, d, c, b, a)); Q(A[0], A[1], A[2], A[3]); Q(B[3], B[2], B[1], B[0]); for (let j = 0; j < 4; j++) { const m = (j + 1) % 4; Q(A[m], A[j], B[j], B[m]) } }
        hexa(co, R(a[0], a[1], 0, 0), R(b[0], b[1], 0, 0)); hexa(co, R(a[0], a[1] + 0.13, 0.07, a[1]), R(b[0], b[1] + 0.13, 0.07, b[1]))
      }
      if (hi) beam(wh, walls([[(x0 + x1) / 2 * k, -21.0], [(x0 + x1) / 2 * k, -10.75]])[0], [0.2, h(111.55)], [4.95, h(114.05)], 0.07, -0.04, 0.04)
    }
    // the door at the head of the stair
    { const f = walls([[Math.min(WI * k, AX * k), -11.36], [Math.max(WI * k, AX * k), -11.36]])[0], c = f.w / 2; reveal(co, f, rect(0, f.w, FLOOR, z1), -0.06, rect(0, f.w, FLOOR, z1), 0, false); plate(co, f, rect(0, f.w, FLOOR, z1), [rect(c - 0.95, c + 0.95, FLOOR + 0.08, h(115.3))]); reveal(br, f, rect(c - 0.95, c + 0.95, FLOOR + 0.08, h(115.3)), 0, rect(c - 0.95, c + 0.95, FLOOR + 0.08, h(115.3)), -0.3); fill(br, f, rect(c - 0.95, c + 0.95, FLOOR + 0.08, h(115.3)), -0.3); if (hi) bar(co, f, [c + 0.03, FLOOR + 0.08], [c + 0.03, h(115.3)], 0.06, -0.3, -0.22, 'e') }
    // gates: across the foot of the stair and in the first side openings
    const gate = (a: XY, b: XY) => grille(a, b, G + 0.08, G + 1.25)
    gate([(WI + D + 0.06) * k, -22.33], [(AX - D - 0.06) * k, -22.33]); if (hi) { gate([(WI + 0.35) * k, cy(0) - 0.6], [(WI + 0.35) * k, cy(0) + 0.55]); gate([(AX - 0.35) * k, cy(0) - 0.6], [(AX - 0.35) * k, cy(0) + 0.55]) }
  }
  function y0() { return -10.3 }
  /** A painted steel gate: frame and upright bars. In the low model a few broad bars. */
  function grille(a: XY, b: XY, z0: number, z1: number) {
    const f = walls([a, b])[0], n = Math.max(2, Math.round(f.w / S(0.17, 0.5))), t = S(0.045, 0.09)
    beam(wh, f, [0.02, z0], [f.w - 0.02, z0], 0.07, -0.03, 0.03); beam(wh, f, [0.02, z1 - 0.07], [f.w - 0.02, z1 - 0.07], 0.07, -0.03, 0.03)
    for (let i = 0; i <= n; i++) { const s = mix(0.06, f.w - 0.02, i / n); beam(wh, f, [s, z0 + 0.06], [s, z1 - 0.06], t, -t / 2, t / 2) }
  }

  // ---- forecourt wall with its gate, from arcade to arcade
  {
    const wall = (pts: XY[]) => { const t = 0.3, zt = h(111.0); for (let i = 0; i < pts.length - 1; i++) { const f = walls([pts[i], pts[i + 1]])[0]; beam(wa, f, [0, 0], [f.w, 0], zt, -t, 0); beam(co, f, [-0.04, zt], [f.w + 0.04, zt], 0.14, -t - 0.06, 0.06) } }
    wall([[-WI, -20.2], [-4.9, -20.4], [-1.3, -21.5]]); wall([[2.4, -21.5], [4.3, -20.4], [WI, -20.2]])
    for (const x of [-1.05, 2.15]) { box(wa, x - 0.28, x + 0.28, -21.85, -21.25, 0, h(111.05)); box(co, x - 0.34, x + 0.34, -21.91, -21.19, h(111.05), h(111.2)) }
    grille([-0.77, -21.55], [0.54, -21.55], G + 0.08, G + 1.2); grille([0.56, -21.55], [1.87, -21.55], G + 0.08, G + 1.2)
  }

  // ---- the tower
  {
    const D2 = Math.PI / 180, pol = (r: number, t: number): XY => [r * Math.sin(t * D2), TY - r * Math.cos(t * D2)] // t from the front towards the east
    const zc = h(140.05), zs0 = h(120.75), zs1 = h(134.35)
    const br0 = [0, 11.2, 18.4, 25.6, 37.6, 42.4, 54.4, 63, 73, 84, 96, 107, 117, 125.6, 137.6, 142.4, 154.4, 163, 171.5, 180]
    const A = hi ? [...br0.slice(0, -1).filter((a) => a), ...br0.slice(1, -1).reverse().map((a) => 360 - a), 180].sort((a, b) => a - b) : [11.2, 25, 40, 56, 72, 90, 108, 124, 140, 156, 172, 188, 204, 220, 236, 252, 270, 288, 304, 320, 335, 348.8]
    const ring = [...new Set(A)], F = walls(ring.map((a) => pol(TR, a)), true, true)
    F.forEach((f, i) => {
      const a0 = ring[i], a1 = ring[(i + 1) % ring.length], m = a1 > a0 ? (a0 + a1) / 2 : 0, H: Contour[] = [], low = Math.min(m, 360 - m) < 60 ? h(112.9) : h(116)
      if (m === 0) { // the slot behind the cross: glass far back, its bars, louvres over the arms
        plate(wa, f, whole(f, h(112.9), zs0)); plate(wa, f, whole(f, zs1, zc))
        const R = rect(0, f.w, zs0, zs1), d = -0.62; reveal(co, f, R, 0, R, d); fill(gl, f, R, d)
        const n = S(21, 0); for (let j = 1; j < n; j++) { const z = mix(zs0, zs1, j / n); bar(wh, f, [0.01, z - 0.03], [f.w - 0.01, z - 0.03], 0.06, d, d + 0.09, 'e') }
        return
      }
      const dd = Math.min(Math.abs(m - 31.6), Math.abs(m - 48.4), Math.abs(m - 131.6), Math.abs(m - 148.4), Math.abs(360 - m - 31.6), Math.abs(360 - m - 48.4), Math.abs(360 - m - 131.6), Math.abs(360 - m - 148.4))
      const belfry = (s: number) => { const q = arch(s, 0.72, h(136.35), h(138.3), S(8, 6)); if (!hi) { fill(br, f, q, 0.05); return } reveal(co, f, q, 0, q, -0.55); fill(br, f, q, -0.55); H.push(q); for (let j = 0; j < 6; j++) bar(rf, f, [s - 0.35, h(136.5) + j * 0.22], [s + 0.35, h(136.5) + j * 0.22], 0.1, -0.5, -0.36, 'e') }
      if (hi && dd < 1) belfry(f.w / 2)
      if (!hi && [40, 140, 220, 320].some((c) => Math.abs(m - c) < 8.1)) belfry(Math.abs(m - 40) < 8.1 || Math.abs(m - 140) < 8.1 || Math.abs(m - 220) < 8.1 || Math.abs(m - 320) < 8.1 ? f.w * ([40, 140, 220, 320].some((c) => a0 === c) ? 0.48 : 0.52) : f.w / 2)
      const small = (s: number) => { for (const z of [133.9, 129.75, 125.6]) { open(f, H, s, 0.5, h(z), h(z + 1.15), { depth: 0.35 }); bar(co, f, [s - 0.42, h(z) - 0.2], [s + 0.42, h(z) - 0.2], 0.2, 0, 0.3) } }
      if (Math.abs(m - 90) < 1 || Math.abs(m - 270) < 1) small(f.w / 2)
      if (!hi && (a0 === 90 || a1 === 270)) small(a0 === 90 ? 0.4 : f.w - 0.4)
      plate(wa, f, whole(f, low, zc), H)
    })
    // rim, roof, spire
    const r0 = Array.from({ length: S(40, 24) }, (_, i) => pol(TR, (i * 360) / S(40, 24)))
    moulding(co, r0, true, S([[-0.05, zc - 0.02], [0.06, zc - 0.02], [0.06, zc + 0.2], [0.27, zc + 0.36], [0.27, zc + 0.62], [0.2, zc + 0.62]], [[-0.05, zc - 0.02], [0.27, zc + 0.34], [0.27, zc + 0.62]]), true)
    const lathe = (p: Part, n: number, prof: [number, number][], round = true) => moulding(p, Array.from({ length: n }, (_, i) => pol(1, (i * 360) / n)), true, prof.map(([r, z]) => [r - 1, z]), round)
    lathe(rf, S(40, 24), [[TR + 0.2, zc + 0.6], [TR + 0.33, zc + 0.6], [TR + 0.33, zc + 0.74], [1.3, h(141.3)]])
    lathe(br, S(12, 8), [[1.4, h(141.2)], [1.1, h(142.1)], [0.5, h(146.35)], [0.34, h(146.75)], [0.17, h(147.05)], [0.1, h(147.35)], [0.08, h(147.88)]], false)
    if (hi) for (let i = 0; i < 12; i++) { const t = (i * 360) / 12, a = pol(1.13, t), b = pol(0.52, t), u = pol(1, t + 90), q = (p: XY, z: number, w: number, o: number): V3 => [p[0] + (u[0]) * w * 0 + Math.cos(t * D2) * w + Math.sin(t * D2) * o, p[1] + Math.sin(t * D2) * w - Math.cos(t * D2) * o, z]; void u
      const A0 = [q(a, h(142.1), -0.035, -0.05), q(a, h(142.1), 0.035, -0.05), q(a, h(142.1), 0, 0.07)], B0 = [q(b, h(146.35), -0.035, -0.05), q(b, h(146.35), 0.035, -0.05), q(b, h(146.35), 0, 0.06)]
      for (const [x, y] of [[0, 2], [2, 1]]) quad(br, A0[x], A0[y], B0[y], B0[x]) }
    lathe(br, S(12, 8), [[0.001, h(147.8)], [0.2, h(147.86)], [0.29, h(148.08)], [0.2, h(148.3)], [0.001, h(148.37)]])
    // the cross
    { const f = walls([[-5, TY - TR], [5, TY - TR]])[0], z0 = h(120.4), z1 = h(134.95); beam(wa, f, [5.31, z0], [5.31, z1], 0.62, -0.5, 0.48); for (const [a, b] of [[3.68, 4.7], [5.3, 6.32]]) beam(wa, f, [a, h(132.0)], [b, h(132.0)], 0.58, -0.3, 0.5) }
    // clocks: twelve blocks and two hands
    for (const c of [0, 90, 180, 270]) {
      const o = pol(TR, c), u: V3 = [Math.cos(c * D2), Math.sin(c * D2), 0], n: V3 = [Math.sin(c * D2), -Math.cos(c * D2), 0], zz = h(137.45)
      const P = (x: number, z: number, d: number): V3 => [o[0] + u[0] * x + n[0] * d, o[1] + u[1] * x + n[1] * d, zz + z]
      const wedge = (p: Part, t: number, ra: number, rb: number, wa2: number, wb: number, d0: (x: number) => number, d1: number) => { const s = Math.sin(t), q = Math.cos(t), at = (r: number, w: number, d: number) => { const x = s * r + q * w, z = q * r - s * w; return P(x, z, d > 9 ? d0(x) : d) }; const lo = [at(ra, -wa2, 99), at(rb, -wb, 99), at(rb, wb, 99), at(ra, wa2, 99)].reverse(), up = [at(ra, -wa2, d1), at(rb, -wb, d1), at(rb, wb, d1), at(ra, wa2, d1)].reverse(); quad(p, up[0], up[1], up[2], up[3]); for (let j = 0; j < 4; j++) { const m = (j + 1) % 4; quad(p, lo[j], lo[m], up[m], up[j]) } }
      const back = (x: number) => Math.sqrt(TR * TR - x * x) - TR - 0.06
      for (let i = 0; i < 12; i++) wedge(br, (i * Math.PI) / 6, 0.62, 1.13, S(0.045, 0.06), S(0.075, 0.09), back, 0.15)
      const hand = (t: number, r: number, w: number, d: number) => { wedge(wh, t, -0.22, r, w, w * 0.6, () => d - 0.05, d); if (hi) { const s = Math.sin(t), q = Math.cos(t), at = (rr: number, ww: number) => P(s * rr + q * ww, q * rr - s * ww, d - 0.05); quad(wh, at(-0.22, -w), at(r, -w * 0.6), at(r, w * 0.6), at(-0.22, w)) } }
      hand((-52 * Math.PI) / 180, 1.02, 0.07, 0.3); hand((112 * Math.PI) / 180, 0.74, 0.09, 0.23); wedge(wh, 0, -0.09, 0.09, 0.09, 0.09, () => -0.06, 0.32)
    }
    // balconies before the twin belfry openings
    for (const c of [40, 140, 220, 320]) {
      const zf = h(136.2), n = S(6, 3), w = 13, R = 5.12, P = Array.from({ length: n + 1 }, (_, i) => pol(R, c - w + (2 * w * i) / n)), I = Array.from({ length: n + 1 }, (_, i) => pol(TR - 0.06, c - w * 1.15 + (2.3 * w * i) / n)), L = Array.from({ length: n + 1 }, (_, i) => pol(R - 0.55, c - w + 1 + ((2 * w - 2) * i) / n))
      for (let i = 0; i < n; i++) {
        const t = (p: XY, z: number): V3 => [p[0], p[1], z]
        quad(co, t(P[i], zf - 0.24), t(P[i + 1], zf - 0.24), t(P[i + 1], zf), t(P[i], zf)); quad(co, t(P[i], zf), t(P[i + 1], zf), t(I[i + 1], zf), t(I[i], zf))
        quad(co, t(L[i], zf - 0.42), t(L[i + 1], zf - 0.42), t(P[i + 1], zf - 0.24), t(P[i], zf - 0.24)); quad(co, t(I[i], zf - 0.46), t(I[i + 1], zf - 0.46), t(L[i + 1], zf - 0.42), t(L[i], zf - 0.42))
      }
      const E = (k: number, flip: boolean) => { const q: V3[] = [[...I[k], zf - 0.46], [...L[k], zf - 0.42], [...P[k], zf - 0.24], [...P[k], zf], [...I[k], zf]]; flat(co, flip ? q.reverse() : q) }
      E(0, false); E(n, true)
      // the bracket
      { const g = walls([pol(TR - 0.1, c - 4.2), pol(TR - 0.1, c + 4.2)])[0]; beam(co, g, [0.02, zf - 0.85], [g.w - 0.02, zf - 0.85], 0.5, 0, 0.62) }
      // railing: corner posts with balls, rail and bars
      const rail = (a: XY, b: XY, posts: boolean) => { const g = walls([a, b])[0]; beam(rf, g, [0, zf + 1.0], [g.w, zf + 1.0], S(0.07, 0.09), -0.05, 0.02); beam(rf, g, [0, zf + 0.06], [g.w, zf + 0.06], 0.06, -0.05, 0.02); const q = Math.max(1, Math.round(g.w / S(0.16, 0.42))); for (let i = posts ? 0 : 1; i < q; i++) { const s = (g.w * i) / q, t = S(0.035, 0.06); beam(rf, g, [s + t / 2, zf + 0.02], [s + t / 2, zf + 1.02], t, -t, 0) } }
      const m = S(3, 2), B = Array.from({ length: m + 1 }, (_, i) => pol(R - 0.07, c - w + 0.8 + ((2 * w - 1.6) * i) / m)), e0 = pol(TR - 0.04, c - w * 1.1), e1 = pol(TR - 0.04, c + w * 1.1)
      rail(e0, B[0], false); for (let i = 0; i < m; i++) rail(B[i], B[i + 1], i > 0); rail(B[m], e1, false)
      for (const q of [B[0], B[m]]) { box(rf, q[0] - 0.05, q[0] + 0.05, q[1] - 0.05, q[1] + 0.05, zf - 0.02, zf + 1.18); if (hi) box(rf, q[0] - 0.09, q[0] + 0.09, q[1] - 0.09, q[1] + 0.09, zf + 1.16, zf + 1.33) }
    }
    // the oriel over the entrance: rusticated piers between three windows, a slab above and below
    { const r = 4.66, zb = h(113.75), z0 = h(114.15), z1 = h(116.15), z2 = h(116.72), w = 33, n = S(10, 6)
      const arcP = (rr: number, a: number, b: number, k: number) => Array.from({ length: k + 1 }, (_, i) => pol(rr, mix(a, b, i / k)))
      moulding(wa, arcP(r + 0.12, -w, w, n), false, [[-0.55, zb - 0.02], [0, zb], [0, z0], [-0.35, z0 + 0.04]], true); moulding(co, arcP(r + 0.2, -w - 1, w + 1, n), false, [[-0.13, z0 - 0.02], [0, z0 - 0.02], [0, z0 + 0.1], [-0.4, z0 + 0.12]], true)
      moulding(wa, arcP(r + 0.16, -w, w, n), false, [[-0.6, z1], [0, z1], [0, z2], [-0.6, z2 + 0.05]], true); moulding(co, arcP(r + 0.24, -w - 1, w + 1, n), false, [[-0.13, z2 - 0.03], [0, z2], [0, z2 + 0.12], [-0.9, z2 + 0.2]], true)
      const edges: [number, number][] = [[-32, -23], [-13, -5], [5, 13], [23, 32]]
      for (const [a, b] of edges) { const q = S(4, 1); for (let j = 0; j < q; j++) { const za = mix(z0 + 0.1, z1, j / q), ze = mix(z0 + 0.1, z1, (j + 1) / q) - (hi ? 0.11 : 0), f = walls([pol(r - 0.05, a), pol(r - 0.05, b)])[0]; beam(wa, f, [0, za], [f.w, za], ze - za, -0.45, 0.1) } if (hi) { const f = walls([pol(r - 0.12, a + 0.5), pol(r - 0.12, b - 0.5)])[0]; bar(co, f, [0, z0], [f.w, z0], z1 - z0, -0.3, 0) } }
      for (const c of [-18, 0, 18]) { const f = walls([pol(r - 0.36, c - 5), pol(r - 0.36, c + 5)])[0]; fill(gl, f, rect(0, f.w, z0, z1 + 0.02), 0); if (hi) { bar(br, f, [f.w / 2 + 0.03, z0 + 0.1], [f.w / 2 + 0.03, z1], 0.06, 0, 0.06, 'e'); for (let j = 1; j < 4; j++) { const z = mix(z0 + 0.1, z1, j / 4); bar(br, f, [0.05, z], [f.w - 0.05, z], 0.05, 0, 0.06, 'e') } } }
      if (hi) { const q = (t: number, o: number): V3 => [0.35 + 0.35 * t, TY - 4.85 - 1.15 * t, h(113.9) + 3.1 * t + o * 0]; const a = q(0, 0), b = q(1, 0), s = 0.045; const R0 = (p: V3): V3[] => [[p[0] - s, p[1], p[2]], [p[0], p[1] - s, p[2] - s], [p[0] + s, p[1], p[2]], [p[0], p[1] + s, p[2] + s]]; const u = R0(a), v = R0(b); for (let i = 0; i < 4; i++) { const j = (i + 1) % 4; quad(br, u[i], u[j], v[j], v[i]) } quad(br, v[0], v[1], v[2], v[3]) } }
  }
  // ---- the brick chimneys on the front corner blocks
  for (const k of [-1, 1]) { box(co, 10.9 * k, 11.5 * k, -8.9, -8.3, h(122.2), h(123.35)); if (hi) box(br, 11.1 * k, 11.3 * k, -8.7, -8.5, h(123.3), h(123.6)) }

  // the cross is lit from behind at night
  const lit = (p: V3) => (p[2] > h(120.3) && p[2] < h(135.1) && p[1] < TY - TR - 0.1 && Math.abs(p[0]) < 1.45 ? 1 : 0)
  return [
    { part: wa, material: { ...finish('roughcast', 0xd2be9b), floodlight: (p: V3) => lit(p) } },
    { part: co, material: finish('weathered-concrete', 0x97866e) },
    { part: rf, material: finish('dark-roof', 0x777b7c) },
    { part: gl, material: { ...PALETTE.window, color: 0x58656a } },
    { part: br, material: finish('brown-copper', 0x5f5148) },
    { part: wh, material: finish('pale-paint', 0xdddcd2) },
  ]
}

if (import.meta.main) {
  // DRAFT=1 skips the hidden-triangle and closing steps, ONLY=low|detail builds one file
  const { ONLY: only, DRAFT: draft } = process.env
  for (const [hi, file, maxTris, maxBytes] of [[false, 'leipzig-bethanienkirche.glb', 6400, 241e3], [true, 'leipzig-bethanienkirche.detail.glb', 38000, 1.43e6]] as const) {
    if (only && (only === 'low') === hi) continue
    const parts = build(hi), n = () => parts.reduce((a, p) => a + p.part.triangles, 0), size = () => writeGlb('Bethanienkirche Leipzig', parts), t = n(), gone = draft ? 0 : cullHidden(parts, hi ? 0.2 : 0.3), t0 = n(), b0 = size().length
    if (!draft) closeUp(parts, roomFor(t0, maxTris, b0, maxBytes))
    const glb = size(); await Bun.write(new URL(`../models/${file}`, import.meta.url).pathname, glb)
    console.log(file, n(), 'triangles (', t, 'drawn,', gone, 'hidden,', t0, 'before closing )', (glb.length / 1000).toFixed(0), 'kB', parts.map((p) => `${p.material.name} ${p.part.triangles}`).join(', '))
  }
}
