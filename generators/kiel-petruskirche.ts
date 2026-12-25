/**
 * Petruskirche, Kiel-Wik: the garrison church of the imperial navy, 1905-07, by
 * Curjel & Moser: one massive battered brick tower across the front (not two:
 * the two small things beside it are stair turrets), a steep tiled nave behind.
 *
 * Sources (shape evidence)
 * - Outline and parts: OpenStreetMap way/135854582, way/1172018803..805,
 *   (c) OpenStreetMap contributors, ODbL.
 * - LoD2 building (it leaves the tower out), DGM1 terrain, DOP20 orthophoto:
 *   GeoBasis-DE/LVermGeo SH, CC BY 4.0, https://www.schleswig-holstein.de/LVERMGEOSH/
 * - Wikimedia Commons photos:
 *   "Petruskirche-Wik-2024-msu-2530.jpg", Matthias Suessen, CC BY-SA 4.0 (front, 2024)
 *   "Iglesia de San Pedro, Kiel, Alemania, 2019-09-10, DD 02.jpg", Diego Delso, CC BY-SA 4.0
 *   "Petruskirche Kiel Wik Rueckansicht.JPG", KarleHorn, CC BY 3.0 (north-west)
 *   "Petruskirche Kiel 03, 05, 06, 09, 11, 15", Ruediger Stehn, CC BY-SA 2.0
 *   "Church, Kiel (LRM 20200405 143328).jpg", Matti Blume, CC BY-SA 4.0
 *   "Matthias Suessen -5399.jpg", Matthias Suessen, CC BY-SA 4.0 (tower's west side, corner)
 *   "Petrus kirche grundriss.jpg", Rainer Matthias Engel, CC BY-SA 3.0 (plan)
 *
 * Measured: plan, nave ridge 22.6 and eaves, link, arcade from LoD2 (model zero =
 * 10.85 m above sea level, the lowest ground under the church, 0.5 m under the
 * forecourt). The tower was solved from five photos together (front twice, north-
 * east, north-west, south-west; about +-0.2 m): 12.8 x 6.5 m at the eaves, eaves
 * 32.5, clock turret 36.7-40.5, needle's knob 48.2, cross 51.9, tip 53.4; so 53 m
 * above the forecourt, where OSM's part says 50
 *   (no published height was found, de.wikipedia gives none). Openings and turrets from the same cameras.
 * Estimated: side doors of the annexes (the plan shows them and their steps), the
 * north side of the west link and of the arcade, bells and beam in the belfry,
 * window lights on the west side (mirrored from the east).
 * Doubts: the stair turrets' green copper caps are new, brown copper in 2024.
 *
 * Features: see-through belfry behind a grille of brick bars and rings; flared
 * slate roof, wooden clock turret with pale Arabic figures, needle and cross;
 * three-arched porch with stepped portals above wide granite steps; octagonal
 * stair turrets; nave windows between raking buttresses; lower choir gable with
 * two hipped annexes; tiled link with its two-storey corner; open east arcade.
 * Left out: the parsonage to the west and the flat building to the east (separate
 * buildings, left to the map), handrails, lamps, downpipes; the finials' green (no
 * seventh material).
 *
 * Frame: y along the nave, bearing 2.35 (LoD2 long walls), anchor 10.13573 E 54.35933 N.
 */
import { finishModel, arch, ball, bar, box, face, faceAB, ngon, plate, profile, pt, rect, circle, slab, solid, wall, type Face, type Hole, type P2 } from './kiel-nikolaikirche'
import { Part, type V3 } from './mesh'
import { PALETTE, finish } from './palette'

const CX = 0.94, XW = -9.97, XE = 11.84 // the nave's middle and side walls
const TX = 1.15, TY = -14.75 // the tower's middle
const YF = -21.4, YB = -18.4, YN = 16.64 // front, foot of the gable behind it, north gable
const RIDGE = 22.6, SL = 1.303, T = 0.35
/** Half width and half depth of the battered tower at a height. */
const KX = 0.0225, KY = 0.012, hx = (z: number) => 7.1 - KX * z, hy = (z: number) => 3.62 - KY * z
const FLOOR = 1.92, EAVE = 32.45

function build(detail: boolean) {
  const brick = new Part(), tile = new Part(), slate = new Part(), win = new Part(), dark = new Part(), stone = new Part()
  const K = detail ? 7 : 3
  const roofZ = (x: number) => RIDGE - Math.abs(x - CX) * SL
  const pane = (ring: P2[], depth = 0.16, back = win): Hole => (detail ? { ring, depth, side: dark, back } : { ring, depth: 0, back })
  /** A wall standing on an arcade: round arches [middle, half width] springing at `zs`, open down to `z0`. */
  const arcade = (f: Face, s0: number, s1: number, z0: number, z1: number, zs: number, arches: P2[], t: number, inner = brick, ring = false) => {
    const r: P2[] = [[s0, z0]], k = detail ? 8 : 4
    arches.forEach(([c, h], i) => {
      if (i === 0) r.push([c - h, z0])
      for (let q = 0; q <= 2 * k; q++) { const a = Math.PI - (q * Math.PI) / (2 * k); r.push([c + h * Math.cos(a), zs + h * Math.sin(a)]) }
      if (i === arches.length - 1) r.push([c + h, z0])
    })
    r.push([s1, z0], [s1, z1], [s0, z1])
    wall(brick, f, r)
    // reveals and soffits; the ends and the top meet walls and roof
    r.slice(1, -3).forEach((a, i) => { const b = r[i + 2]; dark.quad(pt(f, ...a, -t), pt(f, ...b, -t), pt(f, ...b, 0), pt(f, ...a, 0)) })
    if (!ring) for (const [a, b] of [[r[r.length - 3], r[r.length - 2]], [r[r.length - 1], r[0]]]) brick.quad(pt(f, ...a, -t), pt(f, ...b, -t), pt(f, ...b, 0), pt(f, ...a, 0))
    const g: Face = { ...f, u: [-f.u[0], -f.u[1], 0], n: [-f.n[0], -f.n[1], 0] }
    wall(inner, g, r.map(([s, z]) => [-s, z] as P2).reverse(), [], t)
    if (detail || ring) arches.forEach(([c, h]) => { // the arch's own ring of bricks
      const o: P2[] = [], i: P2[] = []
      for (let q = 0; q <= 2 * k; q++) { const a = (q * Math.PI) / (2 * k); o.push([c + (h + 0.24) * Math.cos(a), zs + (h + 0.24) * Math.sin(a)]); i.push([c + h * Math.cos(a), zs + h * Math.sin(a)]) }
      plate(brick, f, [...o, ...i.reverse()], ring ? 0.19 : 0.05, 0, [], ring ? dark : brick)
    })
  }
  /** A brick column with its block and its cap. */
  const column = (x: number, y: number, z0: number, z1: number, r: number, w: number, hb = 0.5) => {
    const sq = (z: number, h: number): V3[] => [[x - h, y - h, z], [x + h, y - h, z], [x + h, y + h, z], [x - h, y + h, z]]
    solid(brick, [sq(z0, w), sq(z0 + hb, w)], true, false)
    brick.loft([ngon(x, y, z0 + hb, r * 1.15, detail ? 12 : 6), ngon(x, y, z1 - 0.45, r, detail ? 12 : 6)])
    solid(dark, [sq(z1 - 0.5, r * 0.9), sq(z1 - 0.25, w), sq(z1, w)])
  }

  // ---- nave
  const S = face(0, YB, 0, -1), N = face(0, YN, 0, 1), E = face(XE, 0, 1, 0), W = face(XW, 0, -1, 0)
  const zw = roofZ(XE) - T / 2, zp = RIDGE - T / 2
  /** The wide windows between the buttresses: five lights behind brick bars, in two tiers. */
  const side = (s: number): Hole => {
    const h = 1.88, n = 5, w = (2 * h) / n, back: Hole[] = []
    for (let i = 0; i < n; i++) {
      const a = s - h + i * w + 0.09, b = s - h + (i + 1) * w - 0.09, m = (a + b) / 2
      if (detail) back.push({ ring: rect(a, b, 2.5, 4.35), depth: 0.16, side: dark, back: win }, { ring: arch(m, (b - a) / 2, 4.6, 6.25, (b - a) * 0.75, 3), depth: 0.16, side: dark, back: win }, { ring: circle(m, 6.87, 0.15, 6), depth: 0.16, side: dark, back: win })
      else back.push({ ring: rect(a, b, 2.5, 6.85), depth: 0, back: win })
    }
    return { ring: rect(s - h, s + h, 2.3, 7.1), depth: 0.45, side: brick, back: brick, holes: back }
  }
  const bays = [-8.05, -1.0, 5.75, 12.9]
  wall(brick, E, rect(YB, YN, 0, zw), bays.map(side)); wall(brick, W, rect(-YN, 12.3, 0, zw), bays.map((s) => side(-s)))
  wall(brick, W, rect(12.3, -YB, 0, zw))
  for (const f of [E, W]) for (const y of [-4.55, 2.35, 9.3]) {
    const s = f === E ? y : -y
    profile(brick, f, s - 0.45, s + 0.45, [[-0.05, 0], [1.7, 0], [1.55, 1.6], [0.12, 7.35], [-0.05, 7.35]], (i) => (i === 4 ? null : brick))
  }
  const gable = (y: number): P2[] => [[XW, 0], [XE, 0], [XE, roofZ(XE) - T / 2], [CX, zp], [XW, roofZ(XW) - T / 2]].map(([x, z]) => [x * y, z] as P2)
  wall(brick, N, gable(-1).reverse())
  for (const q of [-1, 1]) { // the gable shows only beside the tower
    const o = q < 0 ? XW : XE, i = (z: number) => TX + q * hx(z), t = roofZ(i(14)) - T / 2, r: P2[] = [[o, 0], [i(0), 0], [i(t), t], [o, zw]]
    wall(brick, S, q < 0 ? r : r.reverse())
  }
  const P = (x: number, y: number): V3 => [x, y, roofZ(x)], xw = -10.28, xe = 12.16, ys = YB - 0.14, yn = YN + 0.16, yt = TY + 3.3, xl = TX - 6.65, xr = TX + 6.65
  slab(tile, [P(xw, yt), P(CX, yt), P(CX, yn), P(xw, yn)], T, [2, 3]); slab(tile, [P(CX, yt), P(xe, yt), P(xe, yn), P(CX, yn)], T, [1, 2])
  slab(tile, [P(xw, ys), P(xl, ys), P(xl, yt), P(xw, yt)], T, [0, 3]); slab(tile, [P(xr, ys), P(xe, ys), P(xe, yt), P(xr, yt)], T, [0, 1])

  // ---- choir with its lower gable, and the two hipped annexes beside it
  {
    const y = 21.5, z = 16.55, h = 6.9, m = 1.26, e = z - (h + 0.25) * m, zt = (d: number) => z - d * m
    wall(brick, face(CX, y, 0, 1), [[-h, 4.4], [-5.7, 0], [5.7, 0], [h, 4.4], [h, zt(h) - T / 2], [0, z - T / 2], [-h, zt(h) - T / 2]], [])
    for (const q of [-1, 1]) {
      const a: V3 = [CX, YN - 0.1, z], b: V3 = [CX, y + 0.15, z], c: V3 = [CX + q * (h + 0.25), y + 0.15, e], d: V3 = [CX + q * (h + 0.25), YN - 0.1, e]
      if (q < 0) slab(tile, [a, b, c, d], T, [1, 2]); else slab(tile, [d, c, b, a], T, [0, 1])
      // annex
      const o = q < 0 ? XW : XE, i = q < 0 ? -4.4 : 6.55, x0 = Math.min(o, i), x1 = Math.max(o, i), yN = 23.05, zE = 4.95, xm = q < 0 ? -7.2 : 9.2, l = (x1 - x0) / 2
      const wn = face((x0 + x1) / 2, yN, 0, 1), lancet = (s: number): Hole => { const j = detail ? 4 : 2; return { ring: arch(s, 0.38, 2.85, 3.65, 0.38, j), to: arch(s, 0.3, 2.95, 3.65, 0.3, j), depth: 0.2, side: dark, back: win } }
      wall(brick, wn, rect(-l, l, 0, zE), [-1.65, 0, 1.65].map(lancet))
      const wo = face(o, (YN + yN) / 2, q, 0), lo = (yN - YN) / 2
      const door: Hole = { ring: arch(q * -0.6, 0.62, 1.5, 3.2, 0.62, detail ? 4 : 2), to: arch(q * -0.6, 0.52, 1.5, 3.2, 0.52, detail ? 4 : 2), depth: 0.3, side: brick, back: dark }
      wall(brick, wo, rect(-lo, lo, 0, zE), [door])
      for (let n = 0; n < 3; n++) box(stone, wo, q * -0.6 - 0.95 - n * 0.3, q * -0.6 + 0.95 + n * 0.3, 0, 1.45 - n * 0.3, 1.0 + n * 0.3)
      wall(brick, face(i, (y + yN) / 2, -q, 0), rect(-(yN - y) / 2 - 0.1, (yN - y) / 2, 0, zE))
      const A: V3 = [x0 - 0.28, YN - 0.1, zE - 0.1], B: V3 = [x1 + 0.28, YN - 0.1, zE - 0.1], C: V3 = [x1 + 0.28, yN + 0.28, zE - 0.1], D: V3 = [x0 - 0.28, yN + 0.28, zE - 0.1], R0: V3 = [xm, YN - 0.1, 8.65], R1: V3 = [xm, 20.75, 8.65]
      slab(tile, [A, R0, R1, D], 0.22, [3]); slab(tile, [R0, B, C, R1], 0.22, [1]); slab(tile, [D, R1, C], 0.22, [2])
    }
  }

  // ---- tower: a battered slab, its belfry open from front to back behind a brick grille
  {
    const lean = (x: number, y: number, nx: number, ny: number): Face => ({ ...face(x, y, nx, ny), k: nx ? KX : KY })
    const tudor = (h: number, z0: number, zs: number, a: number, b: number, c: number): P2[] => [[-h, z0], [h, z0], [h, zs], [h * 0.94, zs + a], [h * 0.78, zs + b], [0, zs + c], [-h * 0.78, zs + b], [-h * 0.94, zs + a], [-h, zs]]
    const oB = tudor(2.97, 22.1, 29.0, 0.5, 0.78, 1.38), iB = tudor(2.7, 22.95, 28.75, 0.42, 0.64, 1.05)
    const grille: Hole[] = [], w = 5.4 / 7, r = 0.31
    for (let i = -3; i <= 3; i++) {
      const c = i * w, top = (s: number) => { const a = Math.abs(s); return (a > 2.538 ? 29.17 - (a - 2.538) * 2.6 : a > 2.106 ? 29.39 - (a - 2.106) * 0.51 : 29.8 - a * 0.195) - 0.16 }
      const d = { depth: 0.24, side: dark }
      if (detail) grille.push(
        { ring: arch(c, r, 23.95, 26.25, r * 2.2, 3), ...d }, { ring: circle(c, 27.25, r, 10), ...d },
        { ring: [[c, 27.68], [c + r * 0.7, 27.9], [c + r, 28.25], [c + r, top(c + r)], [c - r, top(c - r)], [c - r, 28.25], [c - r * 0.7, 27.9]], ...d })
      else grille.push({ ring: rect(c - r, c + r, 23.95, 26.8), ...d }, { ring: [[c - r, 27.6], [c + r, 27.6], [c + r, top(c + r)], [c - r, top(c - r)]], ...d })
    }
    const narrow = (h: number, z0: number, e: number): P2[] => arch(0, h, z0, 28.75 + e, h * 1.35, detail ? 5 : 2)
    const slit = (s: number): Hole => ({ ring: rect(s - 0.17, s + 0.17, 16.8, 19.0), depth: 0.3, side: dark, back: dark })
    const pz = 3.65, kp = detail ? 8 : 3
    /** Portals under the porch: round arches in stepped, moulded orders. */
    const portal = (s: number, h: number, n: number): Hole => {
      const at = (i: number) => { const g = 0.86 + ((h - 0.86) * (n - i)) / n; return arch(s, g, FLOOR + 0.07, pz, g, kp) }
      const order = (i: number): Hole => i === n - 1 ? { ring: at(i), to: at(i + 1), depth: 0.22, side: brick, back: dark, holes: detail ? [-0.6, -0.2, 0.2, 0.6].map((c) => ({ ring: arch(s + c, 0.16, 3.85, 3.95 + (Math.abs(c) < 0.3 ? 0.3 : 0.06), 0.16, 2), depth: 0.08, back: win })) : [{ ring: arch(s, 0.66, 3.72, 3.75, 0.66, 2), depth: 0, back: win }] }
        : { ring: at(i), to: at(i + 1), depth: 0.22, side: brick, holes: [order(i + 1)] }
      return order(0)
    }
    for (const f of [lean(TX, TY - hy(0), 0, -1), lean(TX, TY + hy(0), 0, 1), lean(TX + hx(0), TY, 1, 0), lean(TX - hx(0), TY, -1, 0)]) {
      const long = f.n[1] !== 0, h = long ? hx : hy, south = f.n[1] < 0, z1 = EAVE + 0.12, z0 = south ? 0 : long ? 7 : 7
      const belfry: Hole = long ? { ring: oB, to: iB, depth: 0.5, side: dark, back: brick, holes: grille } : { ring: narrow(1.12, 21.9, 0), to: narrow(0.92, 22.3, 0), depth: 0.35, side: dark, holes: [{ ring: narrow(0.92, 22.3, 0), depth: 0.39, side: dark }] }
      const zc = south ? 6.05 : z0 // the front below the porch's ceiling is its back wall, in shade: dark
      wall(brick, f, [[-h(zc), zc], [h(zc), zc], [h(z1), z1], [-h(z1), z1]], [belfry, ...(long ? [] : [slit(-0.8), slit(0.8)])])
      if (south) wall(dark, f, [[-h(0), 0], [h(0), 0], [h(zc), zc], [-h(zc), zc]], [portal(0, 1.7, detail ? 5 : 3), portal(-3.9, 1.2, detail ? 3 : 1), portal(4.05, 1.2, detail ? 3 : 1)])
      // the room behind, seen through the openings
      const g: Face = { ...f, u: [-f.u[0], -f.u[1], 0], n: [-f.n[0], -f.n[1], 0], k: -(f.k ?? 0) }
      const zr = [22.0, 31.0]
      wall(dark, g, [[-h(zr[0]) + 0.74, zr[0]], [h(zr[0]) - 0.74, zr[0]], [h(zr[1]) - 0.74, zr[1]], [-h(zr[1]) + 0.74, zr[1]]], (long ? grille : [{ ring: narrow(0.92, 22.3, 0), depth: 0 }]).map((q) => ({ ring: q.ring.map(([s, z]) => [-s, z] as P2).reverse(), depth: 0 })), 0.74)
      // toothed string at the height of the arches, stopped by them
      const a = long ? 3.05 : 1.2
      for (const q of [-1, 1]) {
        const s0 = q < 0 ? -h(28.6) - 0.1 : a, s1 = q < 0 ? -a : h(28.6) + 0.1
        profile(brick, f, s0, s1, [[-0.05, 28.42], [0.1, 28.42], [0.1, 28.7], [-0.05, 28.85]], (i) => (i === 3 ? null : i === 0 ? dark : brick))
        if (detail) { const u = q < 0 ? s0 + 0.24 : s0, v = q < 0 ? s1 : s1 - 0.24, n = Math.round((v - u) / 0.34); for (let i = 0; i < n; i++) { const c = u + ((i + 0.5) * (v - u)) / n; box(dark, f, c - 0.08, c + 0.08, 28.26, 28.42, 0.09) } }
      }
      if (long && detail) { // moulded hood over the belfry arch
        const o = tudor(3.17, 22.1, 29.0, 0.56, 0.93, 1.58).slice(2), i = oB.slice(2)
        plate(brick, f, [...o, ...i.reverse()], 0.07)
      }
    }
    const room = (z: number): V3[] => { const a = hx(z) - 0.74, b = hy(z) - 0.74; return [[TX - a, TY - b, z], [TX + a, TY - b, z], [TX + a, TY + b, z], [TX - a, TY + b, z]] }
    dark.cap(room(22.0), true); dark.cap(room(31.0), false)
    // bell frame and two bells
    for (const x of [TX - 1.4, TX + 1.4]) {
      solid(slate, [ngon(x, TY, 24.0, 0.72, detail ? 14 : 6), ngon(x, TY, 24.35, 0.55, detail ? 14 : 6), ngon(x, TY, 25.0, 0.42, detail ? 14 : 6), ngon(x, TY, 25.25, 0.2, detail ? 14 : 6)])
      solid(dark, [ngon(x, TY, 25.2, 0.09, 4), ngon(x, TY, 25.6, 0.09, 4)])
    }
    box(dark, face(TX, TY, 0, -1), -5.6, 5.6, 25.55, 25.85, 0.15, -0.15); dark.cap([[TX - 5.6, TY - 0.15, 25.55], [TX + 5.6, TY - 0.15, 25.55], [TX + 5.6, TY + 0.15, 25.55], [TX - 5.6, TY + 0.15, 25.55]], false)

    // slate roof, flared at the eaves, steep and then flat
    const q4 = (a: number, b: number, z: number): V3[] => [[TX - a, TY - b, z], [TX + a, TY - b, z], [TX + a, TY + b, z], [TX - a, TY + b, z]]
    const e = 6.5, d = 3.4
    solid(slate, [q4(e, d, EAVE), q4(e, d, EAVE + 0.16), ...(detail ? [q4(5.98, 2.92, 33.4)] : []), q4(5.62, 2.55, 34.4), ...(detail ? [q4(5.25, 2.18, 35.7)] : []), q4(4.92, 1.85, 36.7), q4(2.6, 0.12, 37.75)])
    // clock turret
    const c = 1.75, cy = 1.6
    solid(dark, [q4(c, cy, 36.6), q4(c, cy, 40.5)], false, true)
    if (detail) for (const x of [-1, 1]) for (const y of [-1, 1]) solid(dark, [ngon(TX + x * c, TY + y * cy, 36.7, 0.16, 4, Math.PI / 4), ngon(TX + x * c, TY + y * cy, 40.45, 0.16, 4, Math.PI / 4)], false, true)
    solid(slate, [q4(c + 0.2, cy + 0.2, 40.42), q4(c + 0.2, cy + 0.2, 40.6), q4(1.62, 1.5, 41.1), q4(1.42, 1.3, 41.65), ...(detail ? [q4(0.8, 0.75, 42.2)] : []), q4(0.42, 0.4, 42.85), q4(0.2, 0.2, 44.2), q4(0.09, 0.09, 47.7)])
    solid(dark, [ngon(TX, TY, 47.6, 0.08, 6), ngon(TX, TY, 48.15, 0.27, 6), ngon(TX, TY, 48.75, 0.08, 6)])
    solid(dark, [ngon(TX, TY, 48.7, 0.07, 4), ngon(TX, TY, 53.4, 0.04, 4)])
    for (const f of [face(TX, TY, 0, -1), face(TX, TY, 1, 0)]) box(dark, f, -0.85, 0.85, 51.84, 51.96, 0.05, -0.05)
    if (detail) for (const f of [face(TX, TY, 0, -1), face(TX, TY, 1, 0)]) { bar(dark, f, [-0.4, 51.5], [0.4, 52.3], 0.05, 0.03, -0.03); bar(dark, f, [-0.4, 52.3], [0.4, 51.5], 0.05, 0.03, -0.03) }
    for (const x of [-3.2, 3.2]) { solid(slate, [ngon(TX + x, TY, 37.2, 0.3, 6), ngon(TX + x, TY, 38.3, 0.09, 6), ngon(TX + x, TY, 39.7, 0.07, 6)], false); solid(slate, [ngon(TX + x, TY, 39.6, 0.07, 6), ngon(TX + x, TY, 40.0, 0.17, 6), ngon(TX + x, TY, 40.55, 0.04, 6)]) }
    // clocks: loose figures (gilt in life; here the steps' pale granite, the sixth material) on the boards
    const D: Record<string, P2[][]> = {
      0: [[[0.25, 0], [0.02, 0.25], [0.02, 0.75], [0.25, 1], [0.48, 0.75], [0.48, 0.25], [0.25, 0]]], 1: [[[0.05, 0.75], [0.28, 1], [0.28, 0]]], 2: [[[0.02, 0.78], [0.2, 1], [0.42, 0.95], [0.46, 0.68], [0.02, 0.05], [0.5, 0.05]]],
      3: [[[0.02, 0.92], [0.4, 0.98], [0.42, 0.62], [0.15, 0.54], [0.48, 0.4], [0.42, 0.05], [0.02, 0.06]]], 4: [[[0.38, 0], [0.38, 1], [0.0, 0.3], [0.52, 0.3]]], 5: [[[0.45, 0.96], [0.08, 0.96], [0.06, 0.56], [0.36, 0.6], [0.48, 0.32], [0.36, 0.04], [0.02, 0.06]]],
      6: [[[0.42, 0.98], [0.08, 0.6], [0.04, 0.22], [0.25, 0.02], [0.47, 0.22], [0.42, 0.5], [0.1, 0.45]]], 7: [[[0.02, 0.95], [0.48, 0.95], [0.18, 0]]], 8: [[[0.25, 0.53], [0.06, 0.75], [0.25, 0.98], [0.44, 0.75], [0.25, 0.53], [0.03, 0.27], [0.25, 0.02], [0.47, 0.27], [0.25, 0.53]]],
      9: [[[0.08, 0.02], [0.42, 0.4], [0.46, 0.78], [0.25, 0.98], [0.03, 0.78], [0.08, 0.5], [0.4, 0.55]]],
    }
    for (const [f, r] of [[face(TX, TY - cy, 0, -1), 1], [face(TX, TY + cy, 0, 1), 1], [face(TX + c, TY, 1, 0), 0.95], [face(TX - c, TY, -1, 0), 0.95]] as [Face, number][]) {
      const zc = 38.75, R = 1.08 * r
      for (let i = 1; i <= 12; i++) {
        const a = Math.PI / 2 - (i * Math.PI) / 6, x = R * Math.cos(a), z = zc + 1.12 * Math.sin(a), h = 0.46, t = String(i), wd = 0.27
        if (!detail) { stone.quad(pt(f, x - 0.13, z - 0.2, 0.06), pt(f, x + 0.13, z - 0.2, 0.06), pt(f, x + 0.13, z + 0.2, 0.06), pt(f, x - 0.13, z + 0.2, 0.06)); continue }
        ;[...t].forEach((ch, n) => { const x0 = x - (t.length * wd) / 2 + n * wd + 0.02; for (const l of D[ch]) for (let q = 0; q + 1 < l.length; q++) bar(stone, f, [x0 + l[q][0] * h, z - h / 2 + l[q][1] * h], [x0 + l[q + 1][0] * h, z - h / 2 + l[q + 1][1] * h], 0.065, 0.07 + (q % 2) * 0.006, -0.02) })
      }
      bar(stone, f, [0.05, zc - 0.25], [-0.42, zc + 0.5], 0.12, 0.09, -0.02); bar(stone, f, [-0.04, zc - 0.28], [0.35, zc + 0.85], 0.085, 0.11, -0.02)
    }
  }

  // ---- front: the porch between two corner blocks that carry the stair turrets
  const F = face(0, YF, 0, -1), PL = -5.41, PR = 7.78, zF = 6.75
  {
    arcade(F, PL, PR, FLOOR, zF, 3.9, [[-3.12, 1.75], [1.12, 1.85], [5.375, 1.765]], 0.55, dark, true)
    for (const x of [-1.05, 3.29]) column(x, YF + 0.28, FLOOR, 3.92, 0.24, 0.4)
    const hp = (YB - YF) / 2
    wall(dark, face(PL, (YF + YB) / 2, 1, 0), rect(-hp, hp + 0.1, 0, zF)); wall(dark, face(PR, (YF + YB) / 2, -1, 0), rect(-hp - 0.1, hp, 0, zF))
    const lv = (z: number): V3[] => [[PL, YF, z], [PR, YF, z], [PR, YB + (z > 3 ? 0.2 : 0.055), z], [PL, YB + (z > 3 ? 0.2 : 0.055), z]]
    dark.cap(lv(FLOOR), true); dark.quad([PL, YF, FLOOR - 0.2], [PR, YF, FLOOR - 0.2], [PR, YF, FLOOR], [PL, YF, FLOOR]); dark.cap(lv(6.05), false)
    const yo = YF - 0.4, zo = 6.45, ti = YB + 0.3, zi = 9.55
    slab(tile, [[TX - 7.65, yo, zo], [TX + 7.65, yo, zo], [TX + 6.9, ti, zi], [TX - 6.9, ti, zi]], 0.25, [0, 1, 3])
    // the blocks: a door on the left, a small window on the right
    const door: Hole = { ring: arch(-7.09, 1.0, 1.29, 3.1, 1.0, K), to: arch(-7.09, 0.82, 1.29, 3.1, 0.82, K), depth: 0.35, side: brick, back: dark }
    wall(brick, F, rect(XW, PL, 0, zF), [door])
    wall(brick, F, rect(PR, XE, 0, zF), [{ ring: [[9.0, 2.85], [9.88, 2.85], [9.88, 3.7], [9.44, 4.1], [9.0, 3.7]], to: [[9.12, 2.98], [9.76, 2.98], [9.76, 3.66], [9.44, 3.95], [9.12, 3.66]], depth: 0.2, side: dark, back: brick, holes: [pane(rect(9.17, 9.39, 3.03, 3.6)), pane(rect(9.49, 9.71, 3.03, 3.6))] }])
    wall(brick, face(XE, (YF + YB) / 2, 1, 0), rect(-1.5, 1.5, 0, zF)); wall(brick, face(XW, (YF + YB) / 2, -1, 0), rect(-1.5, 1.5, 0, zF))
    for (const [a, b] of [[XW, PL], [PR, XE]]) brick.cap([[a, YF, zF], [b, YF, zF], [b, YB, zF], [a, YB, zF]], true)
    // turrets
    for (const q of [-1, 1]) {
      const x = TX + q * 8.25, y = -19.5, a0 = Math.PI / 8, oct = (z: number, ap: number) => ngon(x, y, z, ap / Math.cos(Math.PI / 8), 8, a0), ap = 1.84
      const sq = (z: number, h: number): V3[] => { const o: V3[] = []; for (let i = 0; i < 8; i++) { const a = a0 + (i * Math.PI) / 4, m = Math.max(Math.abs(Math.cos(a)), Math.abs(Math.sin(a))); o.push([x + (h * Math.cos(a)) / m, y + (h * Math.sin(a)) / m, z]) } return o }
      brick.loft([sq(6.6, 1.88), sq(6.95, 1.88), oct(7.5, ap + 0.1)]); solid(dark, [oct(7.42, ap + 0.14), oct(7.6, ap + 0.14)])
      const r = oct(0, ap)
      for (let i = 0; i < 8; i++) {
        const A = r[i], B = r[(i + 1) % 8], f = faceAB([A[0], A[1]], [B[0], B[1]]), l = Math.hypot(B[0] - A[0], B[1] - A[1]) / 2
        const holes = [-0.36, 0.36].flatMap((s): Hole[] => detail ? [
          { ring: arch(s, 0.25, 9.3, 10.25, 0.25, 4), depth: 0.22, side: dark, back: win }, { ring: rect(s - 0.25, s + 0.25, 7.85, 8.8), depth: 0.22, side: dark, back: win }]
          : [{ ring: arch(s, 0.25, 9.3, 10.25, 0.3, 1), depth: 0, back: win }, { ring: rect(s - 0.25, s + 0.25, 7.85, 8.8), depth: 0, back: win }])
        wall(brick, f, rect(-l, l, 7.5, 11.1), holes)
        if (detail) { box(brick, f, -0.05, 0.05, 7.6, 10.75, 0.12); box(dark, f, -l, l, 8.92, 9.1, 0.19); box(brick, f, -l, l, 10.75, 10.98, 0.19) }
      }
      solid(dark, [oct(11.0, 2.12), oct(11.14, 2.12), oct(11.95, 1.22), oct(12.75, 0.42), oct(13.2, 0.1), oct(13.7, 0.07)])
      solid(slate, [ngon(x, y, 13.6, 0.06, 6), ngon(x, y, 13.95, 0.17, 6), ngon(x, y, 14.35, 0.04, 6)])
    }
    // granite steps, rounded at the corners; the lower ones run on under the door on the left. They fall
    // with the map's ground, which keeps a hump here: 0.12 m each, so the lowest still shows.
    const n = detail ? 10 : 4, k = 10 / n
    stone.cap([[PL - 0.3, YF - 0.3, FLOOR - 0.07], [PR + 0.2, YF - 0.3, FLOOR - 0.07], [PR + 0.2, YF, FLOOR - 0.07], [PL - 0.3, YF, FLOOR - 0.07]], true)
    for (let i = n; i >= 0; i--) {
      const g = i * k, z = FLOOR - 0.07 - g * 0.12, l = g > 4.6 ? -8.35 - (g - 4.5) * 0.24 : PL - 0.3 - g * 0.12, r = PR + 0.35 + g * 0.22, y = YF - 0.3 - g * 0.335, c = 0.35 + g * 0.18, m = detail ? 4 : 2
      const p: V3[] = [[l, YF, z]]
      for (let j = 0; j <= m; j++) { const a = Math.PI + (j * Math.PI) / 2 / m; p.push([l + c + c * Math.cos(a), y + c + c * Math.sin(a), z]) }
      for (let j = 0; j <= m; j++) { const a = 1.5 * Math.PI + (j * Math.PI) / 2 / m; p.push([r - c + c * Math.cos(a), y + c + c * Math.sin(a), z]) }
      p.push([r, YF, z]); stone.cap(p, true)
      const zb = i === n ? 0 : z - 0.125 * k
      for (let j = 0; j + 1 < p.length; j++) stone.quad([p[j][0], p[j][1], zb], [p[j + 1][0], p[j + 1][1], zb], p[j + 1], p[j])
    }
  }

  // ---- west: the link to the parsonage, with its two-storey corner
  {
    const x0 = -22.5, yS = -21.5, yM = -16.9, yNn = -12.3, zl = 6.5, zr = 11.5, zc = 6.75, f = face(0, yS, 0, -1), g = face(0, yNn, 0, 1)
    const three = (s: number): Hole => ({ ring: rect(s - 1.13, s + 1.13, 3.2, 5.35), depth: 0.2, side: brick, back: brick, holes: [-0.74, 0, 0.74].flatMap((c): Hole[] => detail ? [
      { ring: rect(s + c - 0.29, s + c + 0.29, 3.32, 4.72), depth: 0.1, side: dark, back: win }, { ring: arch(s + c, 0.29, 4.8, 4.86, 0.42, 3), depth: 0.1, side: dark, back: dark }] : [{ ring: rect(s + c - 0.29, s + c + 0.29, 3.32, 5.0), depth: 0, back: win }]) })
    const xs = [-17.05, -14.2, -11.35]
    wall(brick, f, rect(-19.1, XW, 0, zc), xs.map((x) => three(x))); wall(brick, g, rect(-XW, -x0, 0, zc), [...xs, -19.8].map((x) => three(-x)))
    wall(brick, face(XW, 0, 1, 0), rect(yS, YF + 0.02, 0, zc)) // the step back to the turret's block
    profile(dark, f, -19.0, XW - 0.01, [[-0.05, 2.75], [0.16, 2.75], [0.16, 2.95], [-0.05, 3.1]], (i) => (i === 3 ? null : dark))
    for (const x of [-18.48, -15.62, -12.78]) box(brick, f, x - 0.2, x + 0.2, 3.0, 6.3, 0.14)
    const e = 0.35, sl = (zr - zl) / (yM - (yS - e)), xo = -7.4
    const xr = x0 - 0.09
    const xi = x0 + 0.1, yv = -18.6, zv = zr - (yM - yv) * sl // the verge ends where the corner's roof takes over
    slab(tile, [[xi, yS - e, zl], [XW + 0.02, yS - e, zl], [xo, yM, zr], [xi, yM, zr]], 0.25, [0, 1, 3])
    slab(tile, [[xr, yv, zv], [xi, yv, zv], [xi, yM, zr], [xr, yM, zr]], 0.25, [0, 3])
    wall(brick, face(XW + 0.02, 0, 1, 0), [[YF, 6.6], [YB + 0.05, 6.6], [YB + 0.05, zl + (YB - yS + e) * sl - 0.12]]) // closes the roof's end over the block
    slab(tile, [[xr, yM, zr], [xo, yM, zr], [XW + 0.02, yNn + e, zl], [xr, yNn + e, zl]], 0.25, [2, 3])
    wall(brick, face(x0, 0, -1, 0), [[-yNn, 0], [-yS, 0], [-yS, zl + 0.23], [-yM, zr - 0.12], [-yNn, zl + 0.23]])
    // the corner: two storeys under a half hip
    const x1 = -19.0, y0 = -25.8, h = (x1 - x0) / 2, zt = 7.95, fs = face((x0 + x1) / 2, y0, 0, -1), fe = face(x1, (y0 + yS) / 2, 1, 0), le = (yS - y0) / 2
    const low = (s: number, w: number): Hole => ({ ring: arch(s, w, 2.85, 3.85, w * 1.05, K), to: arch(s, w - 0.12, 2.95, 3.85, w * 1.05 - 0.12, K), depth: 0.2, side: brick, back: dark, holes: (w > 0.95 ? [-1, 0, 1] : [-0.5, 0.5]).map((c) => pane(rect(s + c * 0.6 - 0.25, s + c * 0.6 + 0.25, 3.05, 4.3), 0.1)) })
    wall(brick, fs, rect(-h, h, 0, zt), [{ ring: rect(-0.85, 0.85, 6.1, 7.35), depth: 0.2, side: brick, back: dark, holes: [pane(rect(-0.75, -0.05, 6.2, 7.25), 0.1), pane(rect(0.05, 0.75, 6.2, 7.25), 0.1)] }, low(0, 0.95)])
    wall(brick, fe, rect(-le, le + 1.4, 0, zt), [{ ring: rect(-1.4, 1.4, 6.1, 7.35), depth: 0.2, side: brick, back: dark, holes: [-1.02, -0.34, 0.34, 1.02].map((c) => pane(rect(c - 0.28, c + 0.28, 6.2, 7.25), 0.1)) }, low(0, 1.15)])
    wall(brick, face(x0, (y0 + yS) / 2, -1, 0), [[-le - 3.2, 0], [le, 0], [le, zt], [0.1, 9.9], [-le - 3.2, 9.9]])
    profile(dark, fs, -h + 0.07, h + 0.12, [[-0.05, 2.45], [0.12, 2.45], [0.12, 2.6], [-0.05, 2.72]], (i) => (i === 3 ? null : dark)); profile(dark, fe, -le - 0.12, le, [[-0.05, 2.45], [0.12, 2.45], [0.12, 2.6], [-0.05, 2.72]], (i) => (i === 3 ? null : dark))
    const a: V3 = [xr, y0 - 0.35, 7.85], b: V3 = [x1 + 0.4, y0 - 0.35, 7.85], p: V3 = [xr, -23.6, 10.05], yk = yS - e + (10.05 - zl) / sl + 0.3, yj = yS - e + (7.85 - zl) / sl + 0.3
    slab(tile, [a, b, p], 0.25, [0, 2]); slab(tile, [b, [x1 + 0.4, yj, 7.85], [xr, yk, 10.05], p], 0.25, [0, 2])
  }

  // ---- east: the open arcade to the neighbouring building
  {
    const x1 = 23.6, yS = -21.1, yn2 = -16.5, yM = -18.8, zt = 5.15, ar: P2[] = [[13.67, 1.58], [17.51, 1.62], [21.55, 1.75]]
    const f = face(0, yS, 0, -1), g = face(0, yn2, 0, 1)
    arcade(f, XE - 0.05, x1, 0, zt, 2.62, ar, 0.5); arcade(g, -x1, -XE + 0.05, 0, zt, 2.62, ar.map(([c, h]) => [-c, h] as P2).reverse(), 0.5)
    for (const x of [15.57, 19.45]) { column(x, yS + 0.25, 0.3, 2.64, 0.2, 0.37, 0.85); column(x, yn2 - 0.25, 0.3, 2.64, 0.2, 0.37, 0.85) }
    brick.cap([[XE, yS, 4.75], [x1, yS, 4.75], [x1, yn2, 4.75], [XE, yn2, 4.75]], false)
    const ze = 5.0, zr = 7.35, e = 0.35
    slab(tile, [[XE - 0.05, yS - e, ze], [x1 + 0.18, yS - e, ze], [x1 + 0.18, yM, zr], [XE - 0.05, yM, zr]], 0.22, [0, 1]); slab(tile, [[XE - 0.05, yM, zr], [x1 + 0.18, yM, zr], [x1 + 0.18, yn2 + e, ze], [XE - 0.05, yn2 + e, ze]], 0.22, [1, 2])
    wall(brick, face(XE, 0, -1, 0), [[-yM + 1.0, 6.5], [-yM, zr - 0.12], [-yM - 0.6, 6.95], [-yM - 0.6, 6.5]].map(([a, b]) => [a, b] as P2).reverse())
    wall(brick, face(x1 + 0.08, 0, 1, 0), [[yS, 0], [yn2, 0], [yn2, zt], [yM, zr - 0.12], [yS, zt]]); wall(brick, face(x1 - 0.2, 0, -1, 0), rect(-yn2, -yS, 0, 4.8))
  }

  if (process.env.COUNT) console.log([brick, tile, slate, win, dark, stone].map((q) => q.triangles).join(' '))
  finishModel('kiel-petruskirche', detail, [
    { part: brick, material: finish('wik-brick', 0xb56a4e) },
    { part: tile, material: finish('wik-roof-tile', 0xd9824f) },
    { part: slate, material: finish('wik-slate', 0x74777a) },
    { part: win, material: PALETTE.window },
    { part: dark, material: finish('wik-brown', 0x5f4a42) },
    { part: stone, material: finish('wik-granite', 0xbfb09a) },
  ], detail ? 40000 : 6500, detail ? 1_500_000 : 245_000)
}

if (import.meta.main) { build(false); build(true) }
