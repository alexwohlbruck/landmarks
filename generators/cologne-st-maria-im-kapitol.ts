/**
 * St. Maria im Kapitol, Köln: the Romanesque church on the Capitol hill with
 * its great trefoil choir, a high crossing cross, Gothic corner chapels, long
 * nave and the brick west block between two stair towers, as rebuilt after
 * the war. Built with the Romanesque kit of cologne-gross-st-martin.ts.
 *
 * Frame: x along the nave towards the choir, y to the north, bearing 358.
 * Anchor 6.9585611, 50.9346002, on the axis at the centre of the crossing.
 * y = 0 is the lowest ground the church touches, at the east end (51.0 m above
 * sea level). The hill rises 1.2 to 1.4 m on the north side and about 3.6 m
 * at the west end and the south side, so those walls run down into the slope.
 *
 * Sources
 * - Plan: OpenStreetMap way/30079415, its building parts and the porches
 *   way/30079275 and way/689886808 with its parts way/30079776 and way/328543861 (ODbL).
 * - Heights: Geobasis NRW surface and terrain model, LoD2 and orthophoto
 *   (https://www.opengeodata.nrw.de/produkte/geobasis/, dl-de/zero-2-0).
 * - Photos and drawings, Wikimedia Commons, https://commons.wikimedia.org/wiki/File:
 *   "Köln, St. Maria im Kapitol (Außenansicht) (1).jpg" to "(6).jpg" (Cmcmcm1, CC BY-SA 4.0)
 *   "Kirche St. Maria im Kapitol u. Kreuzgang 11.jpg" and "13.jpg" (Johan Bakker, CC BY-SA 4.0)
 *   "St. Maria im Kapitol. Ansicht von Nordwesten-9799.jpg" and
 *   "St. Maria im Kapitol - Westseite (7995-7).jpg" (Raimond Spekking, CC BY-SA 4.0)
 *   "Sankt Maria im Kapitol (Flight over Cologne).jpg" (Neuwieser, CC BY-SA 2.0), aerial from the north
 *   "Koeln-sankt-maria-im-kapitol-01.jpg" (Axel Kirch, CC BY-SA 4.0)
 *   "St. Maria im Kapitol.jpg" (Heinz Winterscheid, CC BY-SA 4.0)
 *   "2016 St. Maria im Kapitol (Köln) (2).jpg" (Chris06, CC BY-SA 4.0)
 *   "St. Maria im Kapitol, Köln, Juni 2019 (2) die Dreikonchenanlage von Nordosten.jpg"
 *   (Qwertzu111111, CC BY-SA 4.0; it shows a photo of 1911)
 *   "DKdm Stadt Köln Band7 Abt1 - 0237.jpg", 0241 (plan), 0245 (north elevation), 0257 and
 *   0265 (sections), 0273 (plan with porches) (Clemen, Rahtgens 1911, public domain)
 *
 * Measured (surface model, above y = 0): ridge 28.85, nave eaves 23.4, aisle
 * eaves 13.4 and tops 17, ambulatory eaves 12.8, upper conch eaves 21.6,
 * stair tower eaves 31.7, points 37.2, balls 38.6. No published height was found.
 * Read from photos and the 1911 elevation and sections: storeys, windows,
 * pilasters of two stones, friezes, crypt arcade, chapels, oriels, colours.
 * Assumed: the south side, which no open photo shows whole (aisle windows and
 * the south conch mirror the north side), the windows and stair turret of the
 * south porch, the blind arches of the north porch beyond the third, its
 * plain west side, the south window of the south-east chapel, the second
 * raking buttress of the south tower (surface model only) and the night light.
 * Simplified: tracery, the banding of the pilasters, no weathering.
 * The two porches belong to the church and touch it, so they are in the
 * model. Left out as buildings of their own: the cloister and its west range,
 * the low annex way/334378685 by the north aisle, the houses way/30079777 and
 * way/30079778 at the south porch and the Dreikönigenpförtchen way/30079779.
 *
 * LIFT: the map's ground stands up to 0.9 m above the measured ground at the
 * north steps and 0.4 to 0.6 m at the choir. All heights above are counted
 * from LIFT; only the feet of the walls run down to y = 0.
 */
import { Part, writeGlb, type V3 } from './mesh'
import { PALETTE, finish } from './palette'
import { closeUp, roomFor } from './close-backs'
import * as K from './cologne-gross-st-martin'
import type { Contour, Facet, XY } from './cologne-gross-st-martin'

const DEG = Math.PI / 180
const LIFT = 0.65

function build(hi: boolean) {
  const stone = new Part(), brick = new Part(), trim = new Part(), lead = new Part(), slate = new Part(), glass = new Part()
  const w = { wall: stone, glass }, S = (n: number, low = 3) => (hi ? n : low)
  const slim = (z: number, o: number, h: number): [number, number][] => (hi ? K.cornice(z, o, h) : [[0, z], [o, z + h * 0.7], [0, z + h]])
  const string = (z: number, o = 0.18): [number, number][] => [[0, z - 0.15], [o, z], [0, z + 0.2]]
  const consoles = (f: Facet, s0: number, s1: number, z: number, gap: number, h = 0.26) => {
    if (!hi) return
    const n = Math.round((s1 - s0) / gap)
    for (let i = 0; i < n; i++) { const s = s0 + ((i + 0.5) * (s1 - s0)) / n; K.bar(trim, f, [s - 0.12, z - h], [s + 0.12, z - h], h, -0.12, 0.28) }
  }
  const knob = (p: Part, x: number, y: number, z: number, zb: number, r: number) => {
    if (hi) { K.ball(p, x, y, z, zb, r, 8); return }
    const o = K.ngon(x, y, r * 0.8, 4).map(([a, b]): V3 => [a, b, zb]); K.coneRoof(p, o, [x, y, zb + r], { closed: true }); for (let i = 0; i < 4; i++) K.tri(p, o[i], [x, y, z - 0.4], o[(i + 1) % 4])
  }
  /** A small dark opening with a round head. */
  const slit = (f: Facet, c: number, z0: number, z1: number, d = 0, ww = 0.5, wall = stone): Contour => { const q = K.arch(c, ww, z0, z1 - ww / 2, S(5, 2)); K.reveal(wall, f, q, d, q, d - 0.35); K.fill(slate, f, q, d - 0.35); return q }
  /** Glazing bars of a round-headed window with its glass at depth `b`. */
  const bars = (f: Facet, c: number, ww: number, z0: number, zs: number, b: number, n: number, cols = 2, p = slate, t = 0.07) => {
    if (!hi) return
    for (let i = 1; i < cols; i++) { const s = c - ww / 2 + (i * ww) / cols; K.bar(p, f, [s + t / 2, z0], [s + t / 2, zs + ww * 0.42 * Math.sqrt(1 - (2 * i / cols - 1) ** 2)], t, b, b + 0.08, 'e') }
    for (let i = 1; i <= n; i++) { const z = z0 + (i * (zs - z0)) / n; K.bar(p, f, [c - ww / 2, z - t / 2], [c + ww / 2, z - t / 2], t, b, b + 0.08, 'e') }
  }
  /** A Gothic window: pointed, `n` lights with little arches and a ring in the head. */
  const gothic = (f: Facet, c: number, ww: number, z0: number, zs: number, rise: number, n: number, d = 0): Contour => {
    const q = K.pointed(c, ww, z0, zs, rise, S(5, 2)), b = d - 0.42
    K.reveal(stone, f, q, d, q, b); K.plate(glass, f, q, [], b)
    if (!hi) return q
    const l = ww / n, t = 0.1, d1 = b + 0.2, zh = zs - 0.35
    for (let i = 1; i < n; i++) K.bar(trim, f, [c - ww / 2 + i * l + t / 2, z0], [c - ww / 2 + i * l + t / 2, zh + (n > 2 ? l * 0.5 : 0)], t, b, d1, 'e')
    for (let i = 0; i < n; i++) { const m = c - ww / 2 + (i + 0.5) * l; K.bar(trim, f, [m - l / 2, zh], [m, zh + l * 0.75], t, b, d1); K.bar(trim, f, [m, zh + l * 0.75], [m + l / 2, zh], t, b, d1) }
    const r = ww * 0.2, zc = zs + rise * 0.36, o = K.roundel(c, zc, r, 10), i = K.roundel(c, zc, r - 0.1, 10)
    K.plate(trim, f, o, [i], d1); K.reveal(trim, f, i, d1, i, b)
    for (let k = 0; k < 10; k++) { const a = o[k], e = o[(k + 1) % 10]; K.quad(trim, f.at(...a, b), f.at(...e, b), f.at(...e, d1), f.at(...a, d1)) }
    return q
  }
  /** A ring of roof from an eaves line up to an inner line, with the underside of the eaves back to the wall. */
  const skirt = (p: Part, cx: number, cy: number, r0: number, z0: number, r1: number, z1: number, a0: number, a1: number, n: number, back: number) => {
    const s = Math.hypot(r0 - r1, z1 - z0), nr = (z1 - z0) / s, nz = (r0 - r1) / s
    for (let i = 0; i < n; i++) {
      const a = (a0 + ((a1 - a0) * i) / n) * DEG, b = (a0 + ((a1 - a0) * (i + 1)) / n) * DEG
      const at = (r: number, t: number, z: number): V3 => [cx + r * Math.cos(t), cy + r * Math.sin(t), z], N = (t: number): V3 => [Math.cos(t) * nr, Math.sin(t) * nr, nz]
      K.tri(p, at(r0, a, z0), at(r0, b, z0), at(r1, b, z1), [N(a), N(b), N(b)]); K.tri(p, at(r0, a, z0), at(r1, b, z1), at(r1, a, z1), [N(a), N(b), N(a)])
      K.quad(p, at(r0, a, z0), at(back, a, z0), at(back, b, z0), at(r0, b, z0))
    }
  }

  // ---- the trefoil: three conches with a lower ambulatory and an upper storey
  const R = 11.7, CE = 15.6, CN = 14.2, BAY = 34, ZW = 12.35, ZE = 12.78, ZT = 15.1
  const banded = (f: Facet, s: number, z0: number, z1: number) => { // a pilaster of tuff and red sandstone in turn
    const hw = 0.33, n = hi ? 19 : 1, h = (z1 - z0) / n
    for (let i = 0; i < n; i++) {
      const p = hi && i % 2 ? stone : brick, a = z0 + i * h, b = a + h, v = (t: number, z: number, d: number) => f.at(s + t * hw, z, d)
      K.quad(p, v(-1, a, 0.2), v(1, a, 0.2), v(1, b, 0.2), v(-1, b, 0.2)); K.quad(p, v(-1, a, -0.12), v(-1, a, 0.2), v(-1, b, 0.2), v(-1, b, -0.12)); K.quad(p, v(1, a, 0.2), v(1, a, -0.12), v(1, b, -0.12), v(1, b, 0.2)) // their sides reach into the curved wall
    }
    if (hi) K.bar(trim, f, [s - hw - 0.08, z1], [s + hw + 0.08, z1], 0.35, -0.12, 0.3)
  }
  const shaft = (f: Facet, s: number, z0: number, z1: number) => {
    if (!hi) return
    const [x, y] = f.at(s, 0, 0), g = f.n(s); K.engaged(trim, x, y, z0, z1 - 0.3, 0.27, g)
    K.bar(trim, f, [s - 0.36, z1 - 0.32], [s + 0.36, z1 - 0.32], 0.34, -0.12, 0.42)
  }
  type Rest = [number, number, number[], number[]] // a0, a1, shafts, pilasters (angles)
  const conch = (cx: number, cy: number, mids: number[], rest: Rest[], crypt: boolean, hidden: number, half: number) => {
    const base = 4.2, cuts = S(4, 2), L = (a: number, r = R) => a * DEG * r, foot = crypt ? 12.02 : 11.86
    for (const m of mids) {
      const f = K.curve(cx, cy, R, m - BAY / 2, m + BAY / 2, cuts), c = f.w / 2
      if (m === hidden) { K.plain(stone, f, 0, ZW); continue }
      const win = K.window(w, f, 0, { c, w: S(1.45, 1.8), z0: 6.75, zs: 10.75, splay: hi ? 0.14 : 0, order: hi ? 0.2 : 0, depth: 0.45, seg: S(8) })
      K.plate(stone, f, K.whole(f, crypt ? base : 0, ZW), [win]); bars(f, c, 1.45, 6.75, 10.75, -0.45, 6)
      for (const e of [-1, 1]) banded(f, c + e * 2.05, base, ZW - 0.35)
      shaft(f, 0.001, base, ZW); consoles(f, 0.45, f.w - 0.45, ZW + 0.04, 1.1)
      const g = K.curve(cx, cy, foot, m - BAY / 2, m + BAY / 2, cuts), gc = g.w / 2
      if (crypt) { // the arcade of the crypt: one wide arch with a grated window, two narrow blind ones
        const holes: Contour[] = []
        if (hi) {
          holes.push(K.sink(stone, g, K.arch(gc, 2.65, 0.95, 2.62, 9), 0, 0.3, [grate(g, gc, 1.85, 1, 1.75, -0.3)], stone, trim))
          for (const e of [-1, 1]) { const ax = gc + e * 2.45; holes.push(K.sink(stone, g, K.arch(ax, 1.42, 0.95, 2.87, 9), 0, 0.3, m === mids[0] ? [grate(g, ax, 0.95, 1, 1.75, -0.3)] : [], stone, trim)) }
        } else holes.push(slit(g, gc, 1, 3.4, 0, 2))
        K.plate(stone, g, K.whole(g, 0, base - 0.25), holes)
        if (hi) for (const [ax, aw, zs] of [[gc, 2.65, 2.5], [gc - 2.45, 1.42, 2.75], [gc + 2.45, 1.42, 2.75]]) { // the pale bands round the arches
          const i = K.arch(ax, aw, 2.62, zs + 0.12, 9), o = K.arch(ax, aw + 0.4, 2.62, zs + 0.12, 9)
          K.reveal(trim, g, o, 0.07, i, 0.07, false); K.reveal(trim, g, o, -0.12, o, 0.07, false); K.reveal(trim, g, i, 0.07, i, 0, false)
        }
        if (hi) for (const e of [-1, 1]) K.bar(trim, g, [gc + e * 1.53 - 0.19, 2.42], [gc + e * 1.53 + 0.19, 2.42], 0.2, -0.12, 0.1)
      } else K.plain(stone, g, 0, base - 0.25)
    }
    for (const [a0, a1, sh, pi] of rest) {
      const f = K.curve(cx, cy, R, a0, a1, a1 - a0 > 10 ? 2 : 1); K.plain(stone, f, crypt ? base : 0, ZW); K.plain(stone, K.curve(cx, cy, foot, a0, a1, a1 - a0 > 10 ? 2 : 1), 0, base - 0.25)
      for (const a of sh) shaft(f, L(a - a0), base, ZW); for (const a of pi) banded(f, L(a - a0), base, ZW - 0.35)
      consoles(f, 0.4, f.w - 0.4, ZW + 0.04, 1.1)
    }
    // the ledge between the storeys, the dark stepped foot, the eaves
    const all = [...rest.map(([a, b]): [number, number] => [a, b]), ...mids.map((m): [number, number] => [m - BAY / 2, m + BAY / 2])].sort((p, q) => p[0] - q[0])
    const ring = (r: number, per = 1) => { const o: XY[] = []; all.forEach(([a, b], i) => { const n = b - a > 20 ? cuts * per : b - a > 10 ? 2 : 1; o.push(...K.arc(cx, cy, r, a, b, n).slice(i ? 1 : 0)) }); return o }
    K.moulding(trim, ring(foot), false, hi ? [[0, base - 0.25], [0.16, base - 0.17], [0.16, base - 0.05], [R - foot, base + 0.2]] : [[0, base - 0.25], [0.12, base - 0.15], [R - foot, base + 0.2]], true)
    if (hi && crypt) K.moulding(slate, ring(foot), false, [[0.46, 0], [0.46, 0.42], [0.24, 0.42], [0.24, 0.8], [-0.12, 0.94]], true)
    // on the north side only as far as it shows; round the south conch the hill covers it
    if (hi && !crypt && cy > 0) K.moulding(slate, ring(foot).filter(([x, y]) => Math.atan2(y - cy, x - cx) < 142 * DEG), false, [[0.14, 0], [0.14, 2], [0, 2.1]], true)
    K.moulding(trim, ring(R), false, slim(ZW, 0.5, 0.43), true)
    skirt(lead, cx, cy, R + 0.56, ZE, 6.6, ZT + 0.15, half, half + 180, S(28, 12), R - 0.05)
  }
  /** A grated crypt window: iron bars before the dark. */
  const grate = (f: Facet, c: number, ww: number, z0: number, zs: number, d: number): Contour => {
    const q = K.arch(c, ww, z0, zs, 7); K.reveal(stone, f, q, d, q, d - 0.4); K.fill(slate, f, q, d - 0.4); bars(f, c, ww, z0, zs, d - 0.4, 3, Math.round(ww / 0.3), trim, 0.06)
    return q
  }
  conch(CE, 0, [-68, -34, 0, 34], [[-90, -85, [], []], [51, 71, [51.2], [58.5]]], true, 999, -90)
  conch(0, CN, [56, 90, 124, 158], [[32, 39, [], []], [175, 180, [175], []]], false, 90, 0)
  conch(0, -CN, [202, 236, 270, 304], [[180, 185, [], []], [321, 328, [321], []]], false, 270, 180)
  // the straight pieces by the aisles
  for (const m of [1, -1]) { const f = K.walls(m > 0 ? [[-R, CN], [-R, 13]] : [[-R, -13], [-R, -CN]])[0]; K.plain(stone, f, 0, ZW); K.moulding(trim, m > 0 ? [[-R, CN], [-R, 13]] : [[-R, -13], [-R, -CN]], false, slim(ZW, 0.5, 0.43)) }

  // the lean-to roofs that run on from the conches into the corners
  const lean = (p: V3[], flip: boolean) => K.roofSlab(lead, flip ? p.slice().reverse() : p, 0.3), ro = R + 0.56
  for (const m of [1, -1]) {
    lean([[6, m * ro, ZE], [CE, m * ro, ZE], [CE, m * 6.6, ZT + 0.15], [6, m * 6.6, ZT + 0.15]], m > 0)
    for (const e of [1, -1]) lean([[e * ro, m * 6.6, ZE], [e * ro, m * (CN + 0.07), ZE], [e * 6.6, m * (CN + 0.07), ZT + 0.15], [e * 6.6, m * 6.6, ZT + 0.15]], e * m < 0)
    const ex = m > 0 ? 14.95 : 15.6, ey = m > 0 ? 16.1 : 16.7 // the north one ends inside the chapels
    lean([[8.9, m * 10, ZE + 0.12], [ex, m * 10, ZE + 0.12], [ex, m * ey, ZE + 0.07], [8.9, m * ey, ZE + 0.07]], m < 0)
  }

  // ---- the upper storey: five windows in a round-arched frieze
  for (const k of [0, 1, 2]) {
    const r = k === 1 ? 7.1 : 6.9, [cx, cy, mid] = [[0, -CN, 270], [CE, 0, 0], [0, CN, 90]][k], hw = k === 1 ? 12.6 : 11.5, step = 35, top = 21.35, z0 = 14.4
    const q = (a: number): XY => [cx + r * Math.cos(a * DEG), cy + r * Math.sin(a * DEG)]
    const s0 = q(mid - 90), s1 = q(mid + 90), u: XY = [Math.cos(mid * DEG), Math.sin(mid * DEG)], back = (p: XY): XY => [p[0] - u[0] * ((k === 1 ? CE : CN) - hw), p[1] - u[1] * ((k === 1 ? CE : CN) - hw)]
    for (const pts of [[back(s0), s0], [s1, back(s1)]]) {
      const [l, e] = pts[1] === s0 ? [0.35, 0.1] : [0.1, 0.35] // the pier stands by the gable
      const f = K.walls(pts)[0]
      K.plate(stone, f, K.whole(f, z0, top + 0.4), hi ? [K.sink(stone, f, K.friezeField(l, f.w - e, 15.3, 19.35, k === 1 ? 3 : 2, { seg: 6, leg: 0.12, corbel: 0.2 }), 0, 0.14, [], stone, trim)] : [])
      K.moulding(trim, pts, false, slim(top - 0.05, 0.36, 0.34))
    }
    for (let b = -2; b <= 2; b++) {
      const f = K.curve(cx, cy, r, mid + b * step - step / 2, mid + b * step + step / 2, S(4, 2)), c = f.w / 2
      const win = K.window(w, f, hi ? -0.14 : 0, { c, w: S(1.15, 1.5), z0: 15.75, zs: S(17.55, 17.9), splay: hi ? 0.12 : 0, order: hi ? 0.18 : 0, depth: 0.4, seg: S(8) })
      K.plate(stone, f, K.whole(f, z0, top + 0.4), hi ? [K.sink(stone, f, K.friezeField(0.26, f.w - 0.26, 15.3, 19.35, 5, { seg: 6, leg: 0.12, corbel: 0.2 }), 0, 0.14, [win], stone, trim)] : [win]); bars(f, c, 1.15, 15.75, 17.55, -0.54, 4)
    }
    for (const [a0, a1] of [[-90, -87.5], [87.5, 90]]) K.plain(stone, K.curve(cx, cy, r, mid + a0, mid + a1, 1), z0, top + 0.4)
    const ring = [-90, ...Array.from({ length: 5 * S(4, 2) + 1 }, (_, i) => -87.5 + (i * step) / S(4, 2)), 90].map((a) => q(mid + a))
    K.moulding(trim, ring, false, slim(top - 0.05, 0.36, 0.34), true)
    // the roof: half a cone and a straight piece that dies into the gable
    const zE = top + 0.31, ap = k === 1 ? 24.5 : 25.25, o = r + 0.46, e = (a: number): V3 => [cx + o * Math.cos((mid + a) * DEG), cy + o * Math.sin((mid + a) * DEG), zE], n = S(24, 10), apex: V3 = [cx, cy, ap]
    K.coneRoof(lead, Array.from({ length: n + 1 }, (_, i) => e(-90 + (180 * i) / n)), apex, { round: true, floor: true })
    const bk = (p: V3): V3 => [p[0] - u[0] * 3.4, p[1] - u[1] * 3.4, p[2]], A = e(-90), B = e(90)
    K.quad(lead, bk(A), A, apex, bk(apex)); K.quad(lead, B, bk(B), bk(apex), apex); K.quad(lead, A, bk(A), bk(B), B)
    knob(lead, cx, cy, ap - 0.1, ap + 0.45, 0.16)
  }

  // ---- the crossing and its three arms
  const ZR = 28.85, sl = 0.76, NW = 7.25, AN = 6.95
  for (const k of [0, 1, 2]) {
    const hw = k === 1 ? NW : AN, len = k === 1 ? 12.7 : 11.6, eave = ZR - 0.28 - hw * sl
    const P = (a: number, o: number): XY => [[a, -o], [o, a], [-a, o]][k] as XY
    const F = K.walls([P(-hw, 6), P(-hw, len), P(hw, len), P(hw, 6)])
    for (const i of [0, 2]) {
      const f = F[i], holes: Contour[] = [] // near the crossing: windows to the east, foiled roundels to the west
      const west = (k === 2 && i === 2) || (k === 0 && i === 0)
      if (west) { const q = K.roundel(i ? f.w - 2.6 : 2.6, 17.75, 0.95, S(24, 8), hi ? 6 : 0); K.reveal(stone, f, q, 0, q, -0.4); K.plate(glass, f, q, [], -0.4); holes.push(q) }
      else holes.push(K.window(w, f, 0, { c: i ? f.w - 2.6 : 2.6, w: 1.45, z0: 15.7, zs: 17.75, depth: 0.42, seg: S(8), splay: hi ? 0.12 : 0 }))
      K.plate(stone, f, K.whole(f, 14, eave), holes)
      const c = i ? 0.65 : f.w - 0.65; if (hi) { K.bar(stone, f, [c - 0.62, 14], [c + 0.62, 14], eave - 14.7, 0, 0.25); K.bar(trim, f, [c - 0.72, eave - 0.72], [c + 0.72, eave - 0.72], 0.36, 0, 0.42) }
      K.moulding(trim, i ? [P(hw, len), P(hw, 6)] : [P(-hw, 6), P(-hw, len)], false, slim(eave - 0.35, 0.32, 0.4))
    }
    const f = F[1]
    K.plate(stone, f, [[0, 14], [2 * hw, 14], [2 * hw, eave], [hw, ZR - 0.28], [0, eave]], [])
    K.gableCoping(trim, f, hw, hw, eave, ZR - 0.28, 0.3, 0.2)
    const [x0, y0] = P(-hw - 0.42, 0), [x1, y1] = P(hw + 0.42, len + 0.26)
    K.gableRoof(slate, Math.min(x0, x1), Math.max(x0, x1), Math.min(y0, y1), Math.max(y0, y1), eave - 0.42 * sl, ZR - 0.28, k === 1 ? 'x' : 'y', 0.28)
  }
  knob(trim, 0, 0, ZR - 0.05, ZR + 0.55, 0.2)

  // ---- nave and aisles
  const XW = -43.5, NE = ZR - 0.28 - NW * sl, AW = 13.05, AE = 13.4, AT = 16.95
  for (const m of [1, -1]) {
    const y = m * NW, pts: XY[] = m > 0 ? [[-6, y], [XW, y]] : [[XW, y], [-6, y]], f = K.walls(pts)[0], s = (x: number) => (m > 0 ? -6 - x : x - XW)
    K.plate(stone, f, K.whole(f, 15, NE), [-9.2, -13.7, -18.2, -22.7, -27.2, -31.7, -36.1].map((x) => K.window(w, f, 0, { c: s(x), w: S(1.3, 1.6), z0: 17.55, zs: 20.55, depth: 0.42, seg: S(8), splay: hi ? 0.12 : 0, order: hi ? 0.18 : 0 })))
    K.moulding(trim, pts, false, slim(NE - 0.32, 0.32, 0.38))
    const Y = m * AW, a: XY[] = m > 0 ? [[-R, Y], [XW, Y]] : [[XW, Y], [-R, Y]], g = K.walls(a)[0], t = (x: number) => (m > 0 ? -R - x : x - XW), holes: Contour[] = []
    const bay = (x: number, ww: number, inner: Contour[]) => { if (hi) holes.push(K.sink(stone, g, K.arch(t(x), ww, 4.3, 12.5 - ww / 2, 10), 0, 0.3, inner, stone, trim)); else holes.push(...inner) }
    const d = hi ? -0.3 : 0
    for (const x of [-13.85, -18.25, -22.65, -27.05]) bay(x, 3.3, [gothic(g, t(x), S(2.3, 2.3), 6.8, 10.2, 1.7, 3, d)])
    for (const x of [-31.3, -35.3]) bay(x, 2.9, [K.window(w, g, d, { c: t(x), w: S(1.4, 1.6), z0: 7.6, zs: 10.6, depth: 0.4, seg: S(8) })])
    if (hi) holes.push(K.sink(stone, g, K.friezeField(t(m > 0 ? -37.5 : -42.9), t(m > 0 ? -42.9 : -37.5), 4.3, 12.5, 5, { seg: 6, leg: 0.12, corbel: 0.22 }), 0, 0.2, [slit(g, t(-40.2), 9.6, 11.2, -0.2, 0.6), slit(g, t(-40.2), 5.8, 7.6, -0.2, 0.6)], stone, trim))
    else holes.push(slit(g, t(-40.2), 9.4, 11.2, 0, 0.7))
    K.plate(stone, g, K.whole(g, 0, AE), holes); K.moulding(trim, a, false, slim(AE - 0.3, 0.32, 0.38))
    const lift = 0.3, k = (AT - AE) / (AW - NW), xw = m > 0 ? XW - 0.15 : -42.7, q: V3[] = [[xw, m * (AW + 0.42), AE + lift - 0.42 * k], [-R + 0.5, m * (AW + 0.42), AE + lift - 0.42 * k], [-6.4, m * (NW - 0.1), AT + lift], [xw, m * (NW - 0.1), AT + lift]]
    K.roofSlab(slate, m > 0 ? q.reverse() : q, 0.28)
    const e: XY[] = [[-6.7, m * (NW - 0.1)], [-R + 0.2, m * (AW - 0.1)]], h = K.walls(m > 0 ? e : e.reverse())[0]
    K.plate(lead, h, m > 0 ? [[0, 12], [h.w, 12], [h.w, AE + 0.05], [0, AT + 0.05]] : [[0, 12], [h.w, 12], [h.w, AT + 0.05], [0, AE + 0.05]])
  }
  K.gableRoof(slate, -43.75, 6, -NW - 0.42, NW + 0.42, NE - 0.42 * sl, ZR - 0.28, 'x', 0.28)
  K.gableRoof(slate, -50.05, -43, -5.67, 5.67, ZR - 0.28 - 5.67 * sl, ZR - 0.28, 'x', 0.28)

  // ---- the west block in brick between the towers
  const XB = -49.8, B = 5.25, BE = ZR - 0.28 - B * sl
  {
    const plan: XY[] = [[XW + 0.2, B], [XB, B], [XB, -B], [XW + 0.2, -B]], F = K.walls(plan)
    F.forEach((f, i) => {
      const front = i === 1, c = f.w / 2, holes: Contour[] = [], at = front ? [c - 3.15, c, c + 3.15] : i === 0 ? [f.w - 1.75, f.w - 4.55] : [1.75, 4.55]
      at.forEach((s, j) => {
        const nw = front ? 1.95 : 1.7, zs = front && j === 1 ? 20.9 : 20.7, lit = j === 1, q = K.pointed(s, nw, 18.4, zs, 1.2, S(5, 2))
        holes.push(K.sink(brick, f, q, 0, 0.32, lit ? [K.window({ wall: brick, glass }, f, -0.32, { c: s, w: 1.2, z0: 18.65, zs: 20.7, depth: 0.25, seg: S(7) })] : [], brick, hi ? trim : brick))
        if (lit) bars(f, s, 1.2, 18.65, 20.7, -0.57, 5, 3)
        if (hi) { K.bar(lead, f, [s - nw / 2 - 0.08, 18.22], [s + nw / 2 + 0.08, 18.22], 0.16, 0, 0.14, ''); holes.push(K.sink(brick, f, K.rect(s - nw / 2, s + nw / 2, 13.5, 17.9), 0, 0.12)) }
      })
      const out: Contour = front ? [[0, 0], [f.w, 0], [f.w, BE], [c, ZR - 0.28], [0, BE]] : K.whole(f, 0, BE)
      if (front) { holes.push(slit(f, c, 24.7, 26.4, 0, 0.75, brick)) }
      K.plate(brick, f, out, holes)
      if (!front) K.moulding(trim, i ? [plan[2], plan[3]] : [plan[0], plan[1]], false, slim(BE - 0.3, 0.26, 0.34))
    })
    K.moulding(lead, plan, false, hi ? [[0, 12.6], [0.2, 12.66], [0.2, 12.78], [0, 13.05]] : [[0, 12.6], [0.2, 12.7], [0, 13.05]])
    knob(trim, XB + 0.5, 0, ZR - 0.05, ZR + 0.6, 0.22)
    if (hi) for (const y of [-B, B]) for (let i = 0; i < 9; i++) { // the pale quoins left in the brick
      const f = K.walls(y < 0 ? [[XB, -B], [XB + 2, -B]] : [[XB + 2, B], [XB, B]])[0], g = K.walls([[XB, B], [XB, -B]])[0], z = 13.6 + i * 1.15, l = i % 2 ? 0.55 : 0.38
      K.bar(stone, f, y < 0 ? [0, z] : [f.w - l, z], y < 0 ? [l, z] : [f.w, z], 0.42, 0, 0.07); K.bar(stone, g, y > 0 ? [0, z] : [g.w - 0.93 + l, z], y > 0 ? [0.93 - l, z] : [g.w, z], 0.42, 0, 0.07)
    }
  }
  // the west ends of nave and aisles
  for (const m of [1, -1]) {
    const f = K.walls(m > 0 ? [[XW, AW], [XW, 5]] : [[XW, -5], [XW, -AW]])[0], s = (y: number) => (m > 0 ? AW - y : y - 5), holes: Contour[] = []
    if (m > 0) { if (hi) holes.push(K.sink(stone, f, K.rect(s(12.5), s(10.6), 4.3, 12.4), 0, 0.18, [], stone, trim), K.sink(stone, f, K.rect(s(10), s(7.3), 4.3, 12.4), 0, 0.18, [slit(f, s(8.7), 9.4, 11.4, -0.18, 0.6)], stone, trim)) }
    else { // on the south the tower's wall runs down flush
      for (const [a, b] of [[9.2, 10.7], [12, 13.4], [14.9, 16.2], [18.7, 20]]) holes.push(slit(f, s(8.6), a, b, 0, 0.7))
      K.moulding(trim, [[XW, -5.3], [XW, -10.2]], false, string(17, 0.14))
    }
    const O: XY[] = m < 0 ? [[AW, 0], [AW, AE], [10.95, 14.4], [10.95, 22.4], [NW, 22.4], [NW, NE], [5, ZR - 0.28 - 5 * sl], [5, 0]] : [[AW, 0], [AW, AE], [NW, AT], [NW, NE], [5, ZR - 0.28 - 5 * sl], [5, 0]]
    K.plate(stone, f, (m > 0 ? [0, 5, 4, 3, 2, 1] : [7, 0, 1, 2, 3, 4, 5, 6]).map((i) => O[i]).map(([y, z]): XY => [s(y), z]) as Contour, holes)
  }

  // ---- the two stair towers beside it
  for (const m of [1, -1]) {
    const x = m > 0 ? -40.3 : -40.5, y = 8.7 * m, r = 2.92, plan = K.ngon(x, y, r), ZO = 31.6
    K.walls(plan, true).forEach((f, i) => {
      const c = f.w / 2, holes: Contour[] = [], g = f.n(c), out = g[1] * m > -0.1 || g[0] < -0.9
      if (out && (hi || i % 2 === 0)) {
        holes.push(slit(f, c, 27.6, 29.4, 0, 0.62))
        if (hi) holes.push(slit(f, c, 24.2, 25.6, 0, 0.62))
        if (hi && i % 2 === 0 && !(m < 0 && g[0] < -0.9)) holes.push(slit(f, c, 20.4, 21.8, 0, 0.62))
      }
      K.plate(stone, f, K.whole(f, m < 0 && g[0] < -0.9 ? 21 : 13, ZO), holes) // the south tower's west side lies behind the aisle's west wall
    })
    if (hi) for (const z of m > 0 ? [26.5, 22.6, 18.4] : [26.5, 22.6]) K.moulding(trim, plan, true, string(z, 0.16))
    K.moulding(trim, plan, true, slim(ZO - 0.35, 0.22, 0.4))
    K.coneRoof(slate, K.ngon(x, y, r + 0.36).map(([a, b]): V3 => [a, b, ZO]), [x, y, 37.2], { closed: true, floor: true })
    knob(trim, x, y, 37, 38.35, 0.3)
    // between tower and nave
    K.block(stone, m > 0 ? x - 2.9 : XW + 0.01, x + 2.9, m > 0 ? 6.9 : -11, m > 0 ? 9 : -6.9, m > 0 ? 13.5 : 20.3, m > 0 ? 22.9 : 22.4)
    if (m < 0) K.block(stone, x - 2.3, x + 2.9, -11, -6.9, 17.2, 20.4)
    if (m < 0) for (const x0 of hi ? [XW - 0.2, -39.6] : [XW - 0.2]) { // the long raking buttresses of the south tower
      const x1 = x0 + 1.5, A: V3[] = [[x0, -13.05, 11], [x0, -13.05, 13.9], [x0, -11.5, 21.6], [x0, -10, 21.6], [x0, -10, 11]], Q = A.map(([, b, z]): V3 => [x1, b, z])
      for (let i = 0; i < 3; i++) { K.tri(stone, A[4], A[i], A[i + 1]); K.tri(stone, Q[4], Q[i + 1], Q[i]) }
      K.quad(trim, A[1], Q[1], Q[2], A[2]); K.quad(stone, A[0], Q[0], Q[1], A[1]); K.quad(trim, A[2], Q[2], Q[3], A[3]); K.quad(stone, Q[4], A[4], A[3], Q[3]); K.quad(stone, A[0], A[4], Q[4], Q[0])
    }
  }

  // ---- the two Gothic chapels in the north-east corner
  const oriel = (f: Facet, c: number) => {
    const hw = 1.05, o = 0.85, z0 = 6.5, z1 = 10.7, box = K.walls([f.at(c - hw, 0, 0), f.at(c - hw, 0, o), f.at(c + hw, 0, o), f.at(c + hw, 0, 0)].map(([x, y]): XY => [x, y]))
    box.forEach((g, i) => { K.plate(trim, g, K.whole(g, z0, z1), i === 1 ? [gothic(g, g.w / 2, 1.75, 7.5, 9.5, 0.95, 3)] : hi ? [K.window({ wall: trim, glass }, g, 0, { c: g.w / 2, w: 0.5, z0: 7.5, zs: 9.9, depth: 0.15, seg: 4 })] : []) })
    const u = [f.at(c - hw, z0, 0), f.at(c + hw, z0, 0), f.at(c + hw, z0, o), f.at(c - hw, z0, o)] as [V3, V3, V3, V3]; K.quad(trim, ...u)
    if (hi) for (const s of [-0.85, 0, 0.85]) { const q = K.walls([f.at(c + s - 0.14, 0, 0), f.at(c + s - 0.14, 0, 0.6), f.at(c + s + 0.14, 0, 0.6), f.at(c + s + 0.14, 0, 0)].map(([x, y]): XY => [x, y])); q.forEach((g, i) => { K.plate(trim, g, i === 1 ? K.whole(g, 6, z0) : i ? [[0, 6], [g.w, 5.3], [g.w, z0], [0, z0]] : [[0, 5.3], [g.w, 6], [g.w, z0], [0, z0]]) }); K.quad(trim, f.at(c + s - 0.14, 5.3, 0), f.at(c + s + 0.14, 5.3, 0), f.at(c + s + 0.14, 6, 0.6), f.at(c + s - 0.14, 6, 0.6)) }
    const e = [f.at(c - hw - 0.12, z1, 0), f.at(c - hw - 0.12, z1, o + 0.12), f.at(c + hw + 0.12, z1, o + 0.12), f.at(c + hw + 0.12, z1, 0)], t = f.at(c, 12.2, 0)
    for (let i = 0; i < 3; i++) K.tri(lead, e[i], e[i + 1], t); K.quad(lead, e[0], e[3], e[2], e[1])
  }
  const chapel = (x0: number, x1: number, y0: number, y1: number, apex: number, second: boolean) => {
    const plan: XY[] = [[x0, y0], [x1, y0], [x1, y1], [x0, y1]], zE = 13.1
    K.walls(plan, true).forEach((f, i) => { // 0 south, 1 east, 2 north, 3 west
      const c = f.w / 2, holes: Contour[] = []
      if (i === 0 || i === 3) { K.plain(stone, f, 0, zE); return }
      if (second && i === 1) oriel(f, c - 0.3)
      else holes.push(gothic(f, c, second || i === 2 ? 2.1 : 1.7, 7.35, 10.3, 1.6, second || i === 2 ? 3 : 2))
      if (!second) { const q = K.arch(c + (i === 1 ? 0.4 : -0.2), i === 1 ? 1.7 : 2.5, 0.9, i === 1 ? 3.1 : 2.9, S(9, 3)); K.reveal(trim, f, q, 0, q, -0.55); K.fill(slate, f, q, -0.55); holes.push(q) }
      K.plate(stone, f, K.whole(f, 0, zE), holes)
    })
    const two: XY[] = [[x1, second ? y0 - 0.1 : y0], [x1, y1], [x0, y1]]
    if (hi) {
      K.moulding(trim, two, false, [[0, 6.62], [0.22, 6.78], [0.22, 6.9], [0, 7.1]])
      if (second) K.moulding(trim, two, false, [[0.16, 0], [0.16, 4.3], [0, 4.6]])
      if (!second) K.moulding(trim, two, false, string(4.9, 0.14))
      // the angle buttress with its little gable
      K.block(stone, x1 - 0.42, x1 + 0.32, y1 - 0.42, y1 + 0.32, 0, 7.1); K.block(stone, x1 - 0.34, x1 + 0.2, y1 - 0.34, y1 + 0.2, 7, 11.4); K.block(trim, x1 - 0.3, x1 + 0.45, y1 - 0.3, y1 + 0.45, 11.4, 11.75, 0.2, 'e')
    }
    K.moulding(trim, plan, true, slim(zE - 0.3, 0.26, 0.38))
    K.coneRoof(slate, plan.map(([x, y], i): V3 => [x + (i === 1 || i === 2 ? 0.36 : -0.36), y + (i > 1 ? 0.36 : -0.36), zE + 0.06]), [(x0 + x1) / 2, (y0 + y1) / 2, apex], { closed: true, floor: true })
  }
  chapel(14.9, 20.1, 10.95, 16.05, 15.9, false)
  chapel(9.8, 14.98, 16.05, 21.15, 17.1, true)

  // ---- the south-east corner: the plain wall by the choir, the chapel with the oriel and its bell turret
  {
    const f = K.walls([[15.42, -16.8], [15.42, -11.5]])[0], c = 2.5, holes: Contour[] = []
    if (hi) {
      const eye = K.roundel(c + 1, 10.4, 0.27, 10); K.reveal(trim, f, eye, -0.2, eye, -0.5); K.plate(slate, f, eye, [], -0.5)
      holes.push(K.sink(stone, f, K.arch(c, 3.2, 4.4, 9.9, 9), 0, 0.2, [K.window(w, f, -0.2, { c: c + 0.8, w: 0.95, z0: 5.9, zs: 7.8, depth: 0.35, seg: 6 }), eye], stone, trim))
      holes.push(K.sink(stone, f, K.arch(c + 0.3, 2.6, 0.95, 2.5, 8), 0, 0.3, [grate(f, c + 0.7, 1.3, 1, 1.75, -0.3)], stone, trim))
    } else holes.push(K.window(w, f, 0, { c: c + 0.8, w: 1.1, z0: 5.8, zs: 7.8, depth: 0.35, seg: 3 }))
    K.plate(stone, f, K.whole(f, 0, ZW), holes)
    K.plain(stone, K.walls([[14.8, -16.8], [15.42, -16.8]])[0], 0, ZW)
    K.plain(stone, K.walls([[15.42, -R], [15.62, -R]])[0], 3.9, ZW); K.plain(stone, K.walls([[15.42, -12.02], [15.62, -12.02]])[0], 0, 4) // up to the conch
    K.moulding(trim, [[14.8, -16.8], [15.42, -16.8], [15.42, -11.5]], false, slim(ZW, 0.4, 0.43)); if (hi) K.moulding(trim, [[14.8, -16.8], [15.42, -16.8], [15.42, -11.8]], false, string(4.15, 0.16))
    const plan: XY[] = [[9, -21.3], [15, -21.3], [15, -16.6], [9, -16.6]], F = K.walls(plan, true), zE = 13.15
    K.plate(stone, F[0], K.whole(F[0], 0, zE), [gothic(F[0], 3.3, 2, 7.35, 10.2, 1.5, 3)]) // the south window is assumed
    K.plain(stone, F[1], 0, zE); oriel(F[1], 2.1); K.plain(stone, F[2], 11, zE); K.plain(stone, F[3], 11, zE)
    if (hi) { K.moulding(trim, plan.slice(0, 3), false, string(6.85, 0.16)); K.moulding(trim, plan.slice(0, 3), false, [[0.2, 0], [0.2, 4.2], [0, 4.45]]) }
    K.moulding(trim, plan, true, slim(zE - 0.3, 0.26, 0.38))
    const x = 12.1, y = -18.9, n = 8, oct = (r: number, z: number) => K.ngon(x, y, r, n, 0).map(([a, b]): V3 => [a, b, z]), T = 15.35
    // the flared foot: from the square eaves to the octagon
    const E: XY[] = [[8.7, -21.62], [15.32, -21.62], [15.32, -16.3], [8.7, -16.3]], mid = (r: number, z: number) => K.sq(x, y, r).map(([a, b]): V3 => [a, b, z]), e0 = E.map(([a, b]): V3 => [a, b, zE + 0.07]), e1 = mid(1.5, 14.35), e2 = mid(0.72, T)
    lead.loft([e0, e1, e2]); K.quad(lead, ...([...e0].reverse() as [V3, V3, V3, V3])); K.quad(lead, ...(e2 as [V3, V3, V3, V3]))
    if (hi) {
      for (const [a, b] of K.ngon(x, y, 0.56, 8)) K.column(lead, a, b, T - 0.02, 17.12, 0.08, 4, 0, false)
      K.moulding(lead, K.ngon(x, y, 0.56), true, [[0.12, T - 0.1], [0.12, T + 0.55], [-0.1, T + 0.55], [-0.1, T - 0.1]])
      const s = K.ngon(x, y, 0.3, 6).map(([a, b]): V3 => [a, b, T - 0.05]), t = s.map(([a, b]): V3 => [a, b, 17.15]); slate.loft([s, t])
    } else lead.loft([oct(0.6, T - 0.05), oct(0.6, 17.1)])
    lead.loft([oct(0.98, 17), oct(0.72, 17.55), oct(0.03, 21.9)]); K.coneRoof(lead, oct(0.98, 17).reverse(), [x, y, 17.1], { closed: true }); knob(lead, x, y, 21.7, 22.05, 0.14); K.finialCross(lead, x, y, 22.1, 1.1, 0.75, hi ? 0.08 : 0.13)
  }

  // ---- the porches at the two transept conches
  for (const north of [true, false]) {
    const [x0, x1, y0, y1, e, rz] = north ? [-3.05, 5.35, 24, 43.9, 10, 12.2] : [-4.85, 4.05, -46.5, -24, 10.7, 14.1], xm = (x0 + x1) / 2, h = x1 - xm, k = (rz - e) / h
    const east = K.walls([[x1, y0], [x1, y1]])[0], west = K.walls([[x0, y1], [x0, y0]])[0], end = K.walls(north ? [[x1, y1], [x0, y1]] : [[x0, y0], [x1, y0]])[0], holes: Contour[] = [], small = (f: Facet, c: number, d: number) => K.window(w, f, d, { c, w: 0.85, z0: 5.9, zs: 7.3, depth: 0.35, seg: S(6) })
    if (north) for (const y of [27.1, 30.2, 33.4, 36.7, 40]) {
      const s = y - y0
      if (y === 30.2) { // the portal, up its flight of steps
        const o = K.arch(s, 2.75, 4.2, 7.15, S(10, 4)), i = K.arch(s, 2.15, 4.2, 7.1, S(10, 4))
        if (hi) { K.reveal(trim, east, o, 0, o, -0.25); K.plate(trim, east, o, [K.arch(s, 2.15, 4.35, 7.1, 10)], -0.25); const q = K.arch(s, 2.15, 4.35, 7.1, 10); K.reveal(trim, east, q, -0.25, q, -0.6); K.plate(brick, east, q, [], -0.6); K.bar(slate, east, [s - 0.05, 4.35], [s + 0.05, 4.35], 3.7, -0.6, -0.5); K.bar(brick, east, [s - 1.05, 7], [s + 1.05, 7], 0.16, -0.6, -0.44, 'e') } else { K.reveal(stone, east, i, 0, i, -0.5); K.plate(brick, east, i, [], -0.5) }
        holes.push(hi ? o : i)
      } else if (hi) holes.push(K.sink(stone, east, K.arch(s, 2.45, 4.3, 7.4, 9), 0, 0.2, [small(east, s, -0.2)], stone, trim))
      else holes.push(small(east, s, 0))
    } else for (const y of [-30, -40.5, -44]) holes.push(small(y < -36 ? west : east, y < -36 ? y1 - y : y - y0, 0))
    K.plate(stone, east, K.whole(east, 0, e), north ? holes : holes.slice(0, 1)); K.plate(stone, west, K.whole(west, 0, e), north ? [] : holes.slice(1))
    K.plate(stone, end, [[0, 0], [end.w, 0], [end.w, e], [h, rz], [0, e]])
    for (const f of [[[x1, y0], [x1, y1]], [[x0, y1], [x0, y0]]] as XY[][]) { K.moulding(trim, f, false, slim(e - 0.3, 0.24, 0.34)); if (hi && !(north && f[0][0] === x1)) K.moulding(trim, f, false, string(4, 0.12)) }
    if (hi && north) { K.moulding(trim, [[x1, y0], [x1, 28.6]], false, string(3.95, 0.12)); K.moulding(trim, [[x1, 31.8], [x1, y1], [x0, y1]], false, string(3.95, 0.12)); consoles(east, 0.6, east.w, e - 0.28, 1.2) }
    K.gableRoof(slate, x0 - 0.4, x1 + 0.4, north ? y0 - 1.5 : y0 - 0.25, north ? y1 + 0.25 : y1 + 1.5, e - 0.4 * k, rz, 'y', 0.24)
    if (!north) { // the round stair turret on the west side
      const a = K.curve(x0, -30, 2.45, 95, 265, S(8, 5)); K.plain(stone, a, 0, 8.3)
      const g = K.arc(x0, -30, 2.45, 95, 265, S(8, 5)); K.moulding(trim, g, false, slim(8, 0.22, 0.34), true)
      K.coneRoof(lead, K.arc(x0, -30, 2.75, 90, 270, S(12, 6)).map(([p, q]): V3 => [p, q, 8.35]), [x0 + 0.02, -30, 9.7], { round: true, floor: true })
    }
  }
  { // the steps up to the north portal: a flight between two parapets, spreading at the foot
    const y = 30.2, x = 5.35, foot = 1.9
    if (hi) {
      for (let i = 0; i < 10; i++) K.block(trim, x - 0.1, x + 0.55 + (9 - i) * 0.31 + 0.31, y - 1.5, y + 1.5, i ? foot + 0.23 * i : 0, foot + 0.23 * (i + 1))
      for (let i = 1; i < 6; i++) { const g = (5 - i) * 0.36; K.block(trim, x + 3, x + 5 + g, y - 1.9 - g, y + 1.9 + g, i > 1 ? 0.72 + 0.2 * i : 0, 0.72 + 0.2 * (i + 1)) }
      for (const s of [-1, 1]) {
        const c = y + s * 1.68, f = K.walls([[x, c - 0.18], [x + 3.9, c - 0.18]])[0], g = K.walls([[x + 3.9, c + 0.18], [x, c + 0.18]])[0], z0 = 5, z1 = 2.9
        K.plate(stone, f, [[0, 0], [3.9, 0], [3.9, z1], [0.6, z0], [0, z0]]); K.plate(stone, g, [[0, 0], [3.9, 0], [3.9, z0], [3.3, z0], [0, z1]])
        const v = (a: number, z: number, e: number): V3 => [x + a, c + e, z]
        K.quad(trim, v(0.6, z0, -0.18), v(3.9, z1, -0.18), v(3.9, z1, 0.18), v(0.6, z0, 0.18)); K.quad(trim, v(0, z0, -0.18), v(0.6, z0, -0.18), v(0.6, z0, 0.18), v(0, z0, 0.18)); K.quad(stone, v(3.9, 0, -0.18), v(3.9, 0, 0.18), v(3.9, z1, 0.18), v(3.9, z1, -0.18))
        K.block(trim, x + 3.75, x + 4.25, c - 0.25, c + 0.25, 0, 3.25)
      }
    } else { K.block(trim, x - 0.1, x + 1, y - 1.86, y + 1.86, 0, 4.13); K.block(trim, x + 0.9, x + 3.9, y - 1.86, y + 1.86, 0, 3); K.block(trim, x + 3, x + 6.2, y - 3.1, y + 3.1, 0, 1.5) }
  }

  // Night: no open photo shows the church lit up; a low even street light, a little more on the choir over the square.
  const flood = ([x, y, z]: V3, n: V3) => (n[2] > 0.5 ? 0.3 : 1) * (x > 3 && z < 13.5 + LIFT ? 0.42 - 0.018 * (z - LIFT) : 0.14)
  // everything stands LIFT higher; only the foot of the walls stays at 0
  for (const p of [stone, brick, trim, lead, slate, glass]) for (let i = 1; i < p.pos.length; i += 3) if (p.pos[i] > 1e-6) p.pos[i] += LIFT
  return [
    { part: stone, material: { ...finish('tuff-stone', 0xdcc8a4), floodlight: flood } },
    { part: brick, material: { ...finish('brick-and-red-sandstone', 0xa58471), floodlight: flood } },
    { part: trim, material: { ...finish('trachyte-trim', 0xb5a78f), floodlight: flood } },
    { part: lead, material: finish('lead-roof', 0xc0cad1) },
    { part: slate, material: finish('slate-and-dark-opening', 0x63686d) },
    { part: glass, material: PALETTE.window },
  ]
}

if (import.meta.main) {
  for (const [hi, file, maxTris, maxBytes] of [[false, 'cologne-st-maria-im-kapitol.glb', 5800, 243e3], [true, 'cologne-st-maria-im-kapitol.detail.glb', 38000, 1.515e6]] as const) {
    if (process.env.ONLY && (process.env.ONLY === 'detail') !== hi) continue
    const parts = build(hi), size = () => writeGlb('St. Maria im Kapitol', parts), n = () => parts.reduce((a, p) => a + p.part.triangles, 0), t0 = n(), b0 = size().length
    if (!process.env.OPEN) closeUp(parts, roomFor(t0, maxTris, b0, maxBytes))
    const glb = size(); await Bun.write(new URL(`../models/${file}`, import.meta.url).pathname, glb)
    console.log(file, n(), 'triangles (', t0, 'before closing )', (glb.length / 1000).toFixed(0), 'kB', parts.map((p) => `${p.material.name} ${p.part.triangles}`).join(', '))
  }
}
