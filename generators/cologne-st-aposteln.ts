/**
 * St. Aposteln, Köln: the Romanesque church at Neumarkt with its trefoil
 * choir, two slim stair towers, domed crossing, west transept and tall west
 * tower. Built with the Romanesque kit of cologne-gross-st-martin.ts.
 *
 * Frame: x along the nave towards the choir, y to the north, z up from the
 * street. Bearing 0.3. Anchor 6.9449986, 50.9365984 (centre of the outline).
 *
 * Sources
 * - Plan: OpenStreetMap way/282443595 and its building parts (ODbL).
 * - Heights: Geobasis NRW surface and terrain model, LoD2 and orthophoto
 *   (https://www.opengeodata.nrw.de/produkte/geobasis/, dl-de/zero-2-0).
 * - Photos and drawings, Wikimedia Commons, https://commons.wikimedia.org/wiki/File:
 *   "St. Aposteln Köln - Ostseite (4539).jpg", "Apostelnkirche, Justizzentrum,
 *   Uni-Center, Köln-4319.jpg", "St. Aposteln Köln - Westseite mit Kirchturm-1069.jpg",
 *   "St. Aposteln Köln - Westseite mit Kirchturm-1067.jpg" and "Köln St. Aposteln v N.jpg"
 *   (Raimond Spekking, CC BY-SA 4.0)
 *   "St Aposteln (Ostseite), Apostelnstraße, Köln, 2024-03-16, yj.jpg" (Fyrtaarn, CC BY-SA 4.0), night
 *   "Köln, Hahnenstraße vor St. Aposteln.jpg" (HOWI - Horsch, Willy, CC BY-SA 3.0)
 *   "2025 St. Aposteln (Köln) (1).jpg", "(3)" and "(6a)" (Chris06, CC BY-SA 4.0)
 *   "St. Aposteln 2018.jpg" (Michael Wittwer, CC BY-SA 4.0)
 *   "Kirche St. Aposteln 3.jpg" (Johan Bakker, CC BY-SA 4.0)
 *   "Die Basilika St. Aposteln in Köln - panoramio.jpg" (Edgar El, CC BY 3.0)
 *   "St Aposteln Ostturm Koeln2007.jpg" (VollwertBIT, CC BY-SA 2.5)
 *   "Köln Basilika St. Aposteln Turm 2.jpg" (Zairon, CC BY-SA 3.0)
 *   "St. Aposteln Köln - Seitenansicht - 1899.jpg", "St. Aposteln Köln - Grundriss - 1899.png",
 *   "St. Aposteln Köln - Aussenansicht Nordseite - 1899.jpg" (public domain)
 *   "DKdm Stadt Köln Band6 Abt4 - 0175.jpg" (Clemen, Rathgens, Ewald 1911, public domain)
 *
 * Published: west tower 67 m (OSM height tag; the model's cross ends there).
 * Measured (surface model, LoD2): nave eaves 18.2 and ridge 24.3, conches 18.4
 * and 22.3, arm gables 26.7, octagon 29.2, dome 33, lantern 36.9, stair towers
 * 40.6, aisles 10.1 (north) and 9.1 (south), west tower eaves 39.95.
 * Read from photos and the 1899 elevation: storeys, windows, blind arches,
 * galleries, gable niches, the fan and the keyhole, belfry, colours, night light.
 * Old evidence only: the sixfoil window beside the west tower (1899 drawing)
 * and the portal of the north transept (1899 photo; a tree hides it today).
 * Assumed: the east side of the south transept arm, the slits near the
 * ground and the blind arches where houses or trees cover the wall.
 * Simplified: gallery arches (3 to a bay), slab friezes, capitals, louvres;
 * the figure over the choir window is a plain shape.
 * Left out: the parish hall way/51072280 against the south aisle, a building
 * of its own; the bells, gutters and lamps.
 *
 * LIFT: the map's ground round the church is uneven and stands up to 0.6 m
 * above the model's base. Plain plinth runs up to LIFT, and all heights and
 * doors count from there.
 */
import { Part, writeGlb, type V3 } from './mesh'
import { PALETTE, finish } from './palette'
import { closeUp, roomFor } from './close-backs'
import * as K from './cologne-gross-st-martin'
import type { Contour, Facet, XY } from './cologne-gross-st-martin'

const LIFT = 0.6
const C = 21.35 // the crossing, on the axis y = 0
const DEG = Math.PI / 180
/** Side k of the crossing (0 south, 1 east, 2 north): `a` along it, left to right seen from outside, `o` outwards. */
const P = (k: number, a: number, o: number): XY => [[C + a, -o], [C + o, a], [C - a, o], [C - o, -a]][k % 4] as XY

function build(hi: boolean) {
  const stone = new Part(), trim = new Part(), lead = new Part(), slate = new Part(), glass = new Part(), dark = new Part()
  const w = { wall: stone, glass }, wd = { wall: stone, glass: dark }, S = (n: number, low = 3) => (hi ? n : low)
  const slim = (z: number, o: number, h: number): [number, number][] => (hi ? K.cornice(z, o, h) : [[0, z], [o, z + h * 0.7], [0, z + h]])
  const string = (z: number, o = 0.18): [number, number][] => [[0, z - 0.15], [o, z], [0, z + 0.2]]
  /** A row of small consoles under a cornice at `z`. */
  const consoles = (f: Facet, s0: number, s1: number, z: number, gap = 1) => {
    if (!hi) return
    const n = Math.round((s1 - s0) / gap)
    for (let i = 0; i < n; i++) { const s = s0 + ((i + 0.5) * (s1 - s0)) / n; K.bar(trim, f, [s - 0.13, z - 0.3], [s + 0.13, z - 0.3], 0.32, 0, 0.24) }
  }
  /** A column whose block base also shows its underside, for those that stand over a string course. */
  const shaft = (x: number, y: number, z0: number, z1: number, r: number, n = 6, turn = 0, base = true) => {
    K.column(trim, x, y, z0, z1, r, n, turn, base); if (!base) return
    const b = r * 1.45, c = Math.cos(turn), t = Math.sin(turn), q = ([[-b, -b], [-b, b], [b, b], [b, -b]] as XY[]).map(([u, v]): V3 => [x + u * c - v * t, y + u * t + v * c, z0]); K.quad(trim, q[0], q[1], q[2], q[3])
  }
  /** A ball on its rod; in the low model a slim double cone. */
  const knob = (p: Part, x: number, y: number, z: number, zb: number, r: number) => {
    if (hi) { K.ball(p, x, y, z, zb, r, 8); return }
    const o = K.ngon(x, y, r * 0.75, 4).map(([a, b]): V3 => [a, b, zb]); K.coneRoof(p, o, [x, y, zb + r], { closed: true }); for (let i = 0; i < 4; i++) K.tri(p, o[i], [x, y, z - 0.4], o[(i + 1) % 4])
  }
  /** Two lights with a shaft between them at the back of a field at depth `d`; returns their outlines. */
  const twin = (f: Facet, c: number, lw: number, m: number, z0: number, zs: number, d: number, r: number, louvres = 0): Contour[] => {
    const q = [-1, 1].map((e) => K.arch(c + e * (lw / 2 + m), lw, z0, zs, lw > 0.8 ? 7 : 4))
    for (const l of q) { K.reveal(stone, f, l, d, l, d - 0.42); K.fill(dark, f, l, d - 0.42) }
    if (hi) {
      const [x, y] = f.at(c, 0, d + (r < 0.09 ? 0.07 : 0)), g = f.n(c); shaft(x, y, z0 + 0.02, zs + 0.03, r, r > 0.09 ? 6 : 4, Math.atan2(g[1], g[0]), r > 0.11)
      for (const e of [-1, 1]) for (let i = 0; i < louvres; i++) K.bar(trim, f, [c + e * (lw / 2 + m) - lw / 2, z0 + 0.3 + i * 0.55], [c + e * (lw / 2 + m) + lw / 2, z0 + 0.3 + i * 0.55], 0.13, d - 0.42, d - 0.2, 'e')
    }
    return q
  }
  const slit = (f: Facet, c: number, z0: number, z1: number, d = 0, ww = 0.32): Contour => { const q = K.arch(c, ww, z0, z1 - ww / 2, S(3, 2)); K.reveal(stone, f, q, d, q, d - 0.35); K.fill(dark, f, q, d - 0.35); return q }

  // ---- the three apses: seven bays each, blind arches below, windows in every second bay above, slab frieze and dwarf gallery
  const R = 7.35, cen = [10.6, 10.15, 10.6], gab = [12.3, 11.05, 12.3], BAY = 24
  for (const k of [0, 1, 2]) {
    const [ax, ay] = P(k, 0, cen[k]), mid = [-90, 0, 90][k], cuts = 2
    const at = (r: number, a: number): XY => [ax + r * Math.cos((mid + a) * DEG), ay + r * Math.sin((mid + a) * DEG)]
    const angles = [-90, ...Array.from({ length: 7 * cuts + 1 }, (_, i) => -84 + (i * BAY) / cuts), 90], ring = angles.map((a) => at(R, a))
    if (k === 2) ring.push([C - R, 6.7]); if (k === 0) ring.unshift([C - R, -6.7])
    const straight = K.walls(ring, false).filter((_, i) => (k === 2 && i === ring.length - 2) || (k === 0 && i === 0))
    for (const f of straight) K.plain(stone, f, -LIFT, 18)
    for (const [a0, a1] of [[-90, -84], [84, 90]]) K.plain(stone, K.curve(ax, ay, R, mid + a0, mid + a1, 1), -LIFT, 18)
    for (let b = 0; b < 7; b++) {
      const f = K.curve(ax, ay, R, mid - 84 + b * BAY, mid - 60 + b * BAY, cuts), c = f.w / 2, lit = b % 2 === 1, aw = f.w - 0.52
      if (hi) {
        const low: Contour[] = []
        if (k === 1 && lit) {
          low.push(K.window(w, f, -0.2, { c, w: 1.1, z0: 3.1, zs: 4.55, splay: 0.12, order: 0.16, depth: 0.4, seg: 6 }))
          if (b === 3) low.push(K.sink(stone, f, K.arch(c, 1.05, 6, 7.75, 6), -0.2, 0.42, [], stone, trim))
        } else if (b === 1 || b === 5) low.push(slit(f, c, 3.4, 4.5, -0.2, 0.26))
        K.plate(stone, f, K.whole(f, -LIFT, 9.8), [K.sink(stone, f, K.arch(c, aw, 1.15, 9.1 - aw / 2, 7), 0, 0.2, low, stone, trim)])
        const up = lit ? [K.window(w, f, -0.28, { c, w: 1.62, z0: 10.55, zs: 13.3, splay: 0.12, order: 0.24, depth: 0.42, seg: 8 })] : []
        K.plate(stone, f, K.whole(f, 9.8, 15.1), [K.sink(stone, f, K.arch(c, aw, 10.15, 13.3, 8), 0, 0.28, up, stone, trim)])
        for (const s of b === 6 ? [0, f.w] : [0]) {
          const [x, y] = f.at(s, 0, 0), g = f.n(s); shaft(x + g[0] * 0.03, y + g[1] * 0.03, 10.05, 13.35, 0.17, 5, Math.atan2(g[1], g[0]))
          K.bar(trim, f, [s === 0 ? 0 : s - 0.3, 7.7], [s === 0 ? 0.3 : s, 7.7], 0.2, 0, 0.1)
        }
        K.slabFrieze({ frame: trim, slab: dark }, f, 15.1, 16.02, 6, { post: 0.15, rail: 0.11 })
        K.dwarfGallery({ wall: stone, shaft: trim, glass: dark }, f, 16.02, 17.95, 3, { spring: 17.2, s0: 0.17, s1: f.w - 0.17, deep: 0.8, r: 0.1, seg: 5, leg: 0.18, sides: 4, ends: [b === 0, b === 6] })
        for (let i = 0; i < 3; i++) K.bar(trim, f, [f.w * (1 + 2 * i) / 6 - 0.12, 17.72], [f.w * (1 + 2 * i) / 6 + 0.12, 17.72], 0.3, 0, 0.26, 't')
      } else {
        const holes = [K.sink(stone, f, K.rect(0.3, f.w - 0.3, 16, 17.6), 0, 0.6, [], dark)]
        if (lit) holes.push(K.window(w, f, 0, { c, w: 1.9, z0: 10.3, zs: 13.3, depth: 0.45, seg: 3 }))
        if (lit && k === 1) holes.push(K.window(w, f, 0, { c, w: 1.3, z0: 3, zs: 4.6, depth: 0.4, seg: 3 }))
        K.plate(stone, f, K.whole(f, -LIFT, 18), holes)
      }
    }
    if (hi) {
      K.moulding(trim, ring, false, [[0.3, -LIFT], [0.3, 0.75], [0.12, 0.95], [-0.1, 1.1]], true)
      K.moulding(trim, ring, false, [[0, 9.55], [0.2, 9.8], [0.2, 9.95], [-0.1, 10.05]], true)
      K.moulding(trim, ring, false, string(15.02, 0.12), true)
    }
    K.moulding(trim, ring, false, slim(17.85, 0.5, 0.55), true)
    const e = angles.map((a): V3 => [...at(R + 0.58, a), 18.4]), top: V3 = [...P(k, 0, gab[k]), 22.3]
    K.coneRoof(lead, e, top, { round: true, floor: true })
    // the lean-to roofs beside the arm
    for (const m of [-1, 1]) {
      const v = (a: number, o: number, z: number): V3 => [...P(k, m * a, o), z], q = [v(7.93, 2.9, 18.4), v(7.93, cen[k], 18.4), v(5.05, cen[k] + 0.364 * (gab[k] - cen[k]), 19.82), v(5.05, 3.5, 19.76)]
      K.roofSlab(lead, m > 0 ? q.reverse() : q, 0.3)
    }
  }
  if (hi) { // the figure over the middle window of the choir
    const [x, y] = [C + cen[1] + R - 0.36, 0]
    K.column(trim, x, y, 6.02, 6.35, 0.3, 6); const ring = (r: number, z: number): V3[] => K.ngon(x, y, r, 6).map(([a, b]): V3 => [a, b, z])
    const s = [ring(0.27, 6.3), ring(0.3, 6.9), ring(0.24, 7.35), ring(0.09, 7.48), ring(0.14, 7.6), ring(0.13, 7.78)]; trim.loft(s); trim.cap(s[5], true)
  }

  // ---- the arms of the choir with their gables
  const A = 5.2, zE = 21.9, zR = 26.75, sl = (zR - zE) / A
  for (const k of [0, 1, 2]) {
    const F = K.walls([P(k, -A, 3.8), P(k, -A, gab[k]), P(k, A, gab[k]), P(k, A, 3.8)]), f = F[1], holes: Contour[] = [], at = (a: number) => A + a
    K.plain(stone, F[0], 17.8, zE); K.plain(stone, F[2], 17.8, zE)
    const eye = (a: number, z: number, r: number) => {
      const o = K.roundel(at(a), z, r + 0.16, S(12, 6)), i = K.roundel(at(a), z, r, S(12, 6))
      if (hi) { K.reveal(trim, f, o, 0, o, -0.12); K.plate(trim, f, o, [i], -0.12); K.reveal(stone, f, i, -0.12, i, -0.45) } else K.reveal(stone, f, o, 0, i, -0.4)
      K.plate(dark, f, i, [], hi ? -0.45 : -0.4); holes.push(o)
    }
    if (k === 2) { // the fan round a little door
      const z = 23.1, n = hi ? 11 : 5
      holes.push(K.window(wd, f, 0, { c: A, w: 0.75, z0: 22.35, zs: z, splay: hi ? 0.1 : 0, depth: 0.5, seg: S(6, 3) }))
      for (let i = 0; i < n; i++) {
        const t = (180 - (i * 180) / (n - 1)) * DEG, u = [Math.cos(t), Math.sin(t)], hw = hi ? 0.3 : 0.5
        const pt = (q: number, y: number): XY => [A + u[0] * q - u[1] * y, z + 0.12 + u[1] * q + u[0] * y]
        const tip = hi ? [-60, -20, 20, 60].map((g): XY => pt(2.05 + hw * Math.cos(g * DEG), hw * 1.05 * Math.sin(g * DEG))) : [pt(2.3, 0)]
        holes.push(K.sink(stone, f, [pt(0.82, 0.07), pt(0.82, -0.07), pt(2.05, -hw), ...tip, pt(2.05, hw)], 0, hi ? 0.16 : 0.2, [], trim, trim))
      }
      if (hi) for (const a of [-3.35, 3.35]) eye(a, 22.15, 0.42)
    } else if (k === 0) { // the keyhole
      const zc = 23.95, r = 0.82, n = S(10, 5), a0 = -55
      const key: Contour = [[A - 0.4, 22.2], [A + 0.4, 22.2], ...Array.from({ length: n + 1 }, (_, i): XY => { const t = (a0 + ((180 - 2 * a0) * i) / n) * DEG; return [A + r * Math.cos(t), zc + r * Math.sin(t)] })]
      K.reveal(stone, f, key, 0, key, -0.5); K.plate(dark, f, key, [], -0.5); holes.push(key)
      for (const a of [-1.95, 1.95]) eye(a, 23.15, 0.55)
    } else { // seven niches that climb with the gable
      for (const [a, nw, z0, top] of [[0, 1.5, 22.6, 25.7], [-1.55, 1.1, 22.1, 24.55], [1.55, 1.1, 22.1, 24.55], [-2.62, 0.7, 21.6, 23.55], [2.62, 0.7, 21.6, 23.55], [-3.52, 0.7, 21.2, 22.75], [3.52, 0.7, 21.2, 22.75]]) {
        if (!hi && Math.abs(a) > 2) continue
        const q = K.arch(at(a), nw, z0, top - nw / 2, S(7)); holes.push(K.sink(stone, f, q, 0, 0.45, [], Math.abs(a) > 2 ? dark : stone, trim))
      }
      if (hi) for (const a of [-3.07, 3.07, -2.19, 2.19]) { const [x, y] = f.at(at(a), 0, 0), g = f.n(0); K.engaged(trim, x, y, 21.4, 22.4 + (Math.abs(a) < 3 ? 0.75 : 0), 0.08, g) }
    }
    K.plate(stone, f, [[0, 18.2], [2 * A, 18.2], [2 * A, zE], [A, zR], [0, zE]], holes)
    K.gableCoping(trim, f, A, A, zE, zR, 0.34, 0.22)
    const [x0, y0] = P(k, -A - 0.35, 3.4), [x1, y1] = P(k, A + 0.35, gab[k] + 0.32)
    K.gableRoof(lead, Math.min(x0, x1), Math.max(x0, x1), Math.min(y0, y1), Math.max(y0, y1), zE - 0.35 * sl, zR, k === 1 ? 'x' : 'y', 0.22)
  }

  // ---- the crossing: octagon, dome roof, lantern
  const O = 6.6
  K.walls(K.ngon(C, 0, O), true).forEach((f, i) => {
    const c = f.w / 2, holes: Contour[] = []
    if (i % 2) holes.push(K.window(w, f, 0, { c, w: S(1.35, 1.7), z0: 22.9, zs: 24.7, seg: S(8), depth: 0.4, splay: hi ? 0.1 : 0, order: hi ? 0.2 : 0 }))
    if (!hi) holes.push(K.sink(stone, f, K.rect(c - 2.2, c + 2.2, 26.8, 28.5), 0, 0.5, [], dark))
    else for (const e of [-1, 1]) {
      const m = c + e * 1.28
      holes.push(K.sink(stone, f, K.friezeField(m - 1.02, m + 1.02, 26.72, 28.6, 3, { seg: 4, leg: 0.17 }), 0, 0.55, [], dark))
      for (const a of [-0.34, 0.34]) { const [x, y] = f.at(m + a, 0, -0.16), g = f.n(0); shaft(x, y, 27.5, 28.34, 0.09, 4, Math.atan2(g[1], g[0]), false) }
      K.bar(trim, f, [m - 1.02, 27.38], [m + 1.02, 27.38], 0.14, -0.3, -0.02, 'e')
      for (const a of [-0.95, -0.34, 0.34, 0.95]) K.bar(trim, f, [m + a - 0.07, 26.72], [m + a + 0.07, 26.72], 0.67, -0.3, -0.05, 'te')
    }
    K.plate(stone, f, K.whole(f, 17.5, 29), holes)
  })
  if (hi) K.moulding(trim, K.ngon(C, 0, O), true, string(26.4, 0.16))
  K.moulding(trim, K.ngon(C, 0, O), true, slim(28.85, 0.32, 0.4))
  {
    const o = (r: number, z: number) => K.ngon(C, 0, r).map(([x, y]): V3 => [x, y, z]), a = o(O + 0.42, 29.25), b = o(1.72, 33.05)
    lead.loft([a, b]); for (let i = 1; i < 7; i++) K.tri(lead, a[0], a[i + 1], a[i])
    const L = 1.68, F = K.walls(K.ngon(C, 0, L), true), n = S(6, 3), top: V3 = [C, 0, 36.95]
    F.forEach((f) => {
      const c = f.w / 2, q = K.arch(c, f.w, 32.7, 34.55, n), holes: Contour[] = []
      if (hi) {
        const eye = K.roundel(c, 34.4, 0.2, 8); K.reveal(trim, f, eye, -0.12, eye, -0.35); K.plate(glass, f, eye, [], -0.35)
        holes.push(K.sink(stone, f, K.arch(c, f.w - 0.5, 33.25, 34.55, 6), 0, 0.12, [eye], stone, trim))
      }
      K.plate(stone, f, q, holes)
      const out = q.slice(2).map(([s, z]): V3 => f.at(s === q[2][0] ? f.r(0.22) : Math.abs(s) < 1e-9 ? f.l(0.22) : c + (s - c) * 1.12, z + 0.1, 0.22)), inn = q.slice(2).map(([s, z]): V3 => f.at(s, z, 0))
      for (let i = 0; i < out.length - 1; i++) { K.tri(lead, out[i + 1], out[i], top); K.quad(lead, inn[i + 1], inn[i], out[i], out[i + 1]) }
    })
    if (hi) K.moulding(trim, K.ngon(C, 0, L), true, [[0.02, 32.75], [0.16, 33.05], [0.16, 33.15], [0, 33.25]])
    knob(lead, C, 0, 36.9, 37.75, 0.26); K.finialCross(lead, C, 0, 37.9, 1.7, 1.1, hi ? 0.09 : 0.16)
  }

  // ---- the two stair towers in the corners of the choir
  for (const m of [1, -1]) {
    const x = 29.15, y = 8 * m, r = 2.95, parts: [number, number, number][] = [[-17, 3, S(2, 1)], [3, 43, S(3, 2)], [43, 83, S(3, 2)], [83, 103, S(2, 1)]], arcs = m > 0 ? parts : parts.map(([a, b, n]): [number, number, number] => [-b, -a, n]).reverse()
    const ring: XY[] = []
    arcs.forEach(([a0, a1, n], b) => {
      const f = K.curve(x, y, r, a0, a1, n), c = f.w / 2, aw = f.w - 0.42, bay = b === 1 || b === 2
      ring.push(...K.arc(x, y, r, a0, a1, n).slice(0, b === 3 ? undefined : -1))
      if (!hi || !bay) {
        K.plate(stone, f, K.whole(f, -LIFT, 18), bay ? [K.sink(stone, f, K.rect(0.25, f.w - 0.25, 16.2, 17.6), 0, 0.5, [], dark)] : [])
        return
      }
      const outer = (b === 1) === (m > 0)
      K.plate(stone, f, K.whole(f, -LIFT, 9.8), [K.sink(stone, f, K.arch(c, aw, 1.15, 8.9 - aw / 2, 7), 0, 0.18, outer ? [slit(f, c, 3, 3.95, -0.18, 0.28), slit(f, c, 5.6, 6.6, -0.18, 0.28)] : [slit(f, c, 3, 3.95, -0.18, 0.28)], stone, trim)])
      K.plate(stone, f, K.whole(f, 9.8, 15.1), [K.sink(stone, f, K.arch(c, aw, 10.15, 13.3, 7), 0, 0.22, outer ? [slit(f, c, 10.7, 11.8, -0.22, 0.28)] : [], stone, trim)])
      for (const s of b === 2 ? [0, f.w] : [0]) { const [px, py] = f.at(s, 0, 0.02), g = f.n(s); shaft(px, py, 10.05, 13.35, 0.14, 5, Math.atan2(g[1], g[0])) }
      K.slabFrieze({ frame: trim, slab: dark }, f, 15.1, 16.02, 4, { post: 0.15, rail: 0.11 })
      K.dwarfGallery({ wall: stone, shaft: trim, glass: dark }, f, 16.02, 17.95, 2, { spring: 17.15, s0: 0.17, s1: f.w - 0.17, deep: 0.55, r: 0.1, seg: 5, leg: 0.2, sides: 4, ends: [b === 1, b === 2] })
    })
    if (hi) {
      K.moulding(trim, ring, false, [[0.3, -LIFT], [0.3, 0.75], [0.12, 0.95], [-0.1, 1.1]], true)
      K.moulding(trim, ring, false, [[0, 9.55], [0.18, 9.8], [0.18, 9.95], [0, 10.05]], true); K.moulding(trim, ring, false, string(15.02, 0.12), true)
    }
    K.moulding(trim, ring, false, slim(17.85, 0.45, 0.55), true)
    K.coneRoof(lead, K.arc(x, y, r + 0.53, 0, 360, S(20, 10)).slice(0, -1).map(([a, b]): V3 => [a, b, 18.41]), [x, y, 20.7], { round: true, closed: true, floor: true })
    // the octagon: a plain stage, one with blind arches, the belfry
    const T: [number, number, number][] = hi ? [[2.28, 18, 24], [2.22, 24, 29.1], [2.14, 29.1, 33.6]] : [[2.22, 18, 29.1], [2.14, 29.1, 33.6]]
    T.forEach(([q, z0, z1], n) => {
      const stage = hi ? n : n * 2
      const plan = K.ngon(x, y, q)
      K.walls(plan, true).forEach((f, i) => {
        const c = f.w / 2, holes: Contour[] = []
        if (stage === 0) { if (hi && (i === 0 || i === (m > 0 ? 1 : 7) || i === (m > 0 ? 2 : 6))) holes.push(slit(f, c, 20.4, 22.9, 0, 0.24)) }
        else if (stage === 1) {
          const lit = i % 2 === 0
          if (hi) holes.push(K.sink(stone, f, K.arch(c, 1.06, 25.75, 27.65, 5), 0, 0.14, lit ? [K.window(wd, f, -0.14, { c, w: 0.6, z0: 26, zs: 27.55, depth: 0.35, seg: 5 })] : [], stone, trim))
        } else if (hi) holes.push(K.sink(stone, f, K.arch(c, 1.22, 30.45, 32.15, 6), 0, 0.16, twin(f, c, 0.44, 0.08, 30.55, 31.9, -0.16, 0.075), stone, trim))
        else holes.push(K.sink(stone, f, K.arch(c, 1.1, 30.5, 32.1, 2), 0, 0.4, [], dark))
        K.plate(stone, f, K.whole(f, z0, z1), holes)
      })
      if (stage < 2) K.moulding(trim, plan, true, hi ? [[0, z1 - 0.3], [0.24, z1 - 0.08], [0.24, z1 + 0.08], [T[n + 1][0] - q, z1 + 0.32]] : [[0, z1 - 0.3], [0.24, z1], [T[n + 1][0] - q, z1 + 0.3]])
      else K.moulding(trim, plan, true, slim(z1 - 0.3, 0.26, 0.4))
    })
    const cap = K.ngon(x, y, 2.2); K.foldedHelm({ wall: stone, roof: lead }, cap, 33.65, 1.75, [x, y, 40.6], 0.2)
    if (hi) for (const f of K.walls(cap, true)) { const v = K.arch(f.w / 2, 0.2, 33.95, 34.3, 3); K.reveal(dark, f, v, -0.02, v, 0.07); K.fill(dark, f, v, 0.07) }
    knob(lead, x, y, 40.55, 41.9, 0.24)
  }

  // ---- the nave: clerestory over the aisles
  const X0 = -30.6, X1 = 15.4, N = 7.05, NE = 18.15, NR = 24.4, ns = (NR - NE) / N, bays = [-9.4, -4.1, 1.25, 6.6, 11.9]
  const TX = -18.15, TH = 6.8, TY = 19.6, ts = (NR - NE) / TH, AW = 12.15
  for (const north of [true, false]) {
    const y = north ? N : -N, ends: [number, number][] = [[X0, TX - TH], [TX + TH, X1]]
    ends.forEach(([a, b], part) => {
      const pts: XY[] = north ? [[b, y], [a, y]] : [[a, y], [b, y]], f = K.walls(pts)[0], s = (x: number) => (north ? b - x : x - a)
      const holes = part ? bays.map((x) => K.window(w, f, 0, { c: s(x), w: S(1.4, 1.7), z0: 13.1, zs: 15.4, splay: hi ? 0.12 : 0, order: hi ? 0.26 : 0, depth: 0.42, seg: S(8) })) : []
      if (!part && hi) K.moulding(trim, pts, false, [[0.2, -LIFT], [0.2, 0.65], [0, 0.85]])
      if (!part) { const q = K.roundel(s(-27.7), 10.8, 0.85, S(24, 6), hi ? 6 : 0); K.reveal(stone, f, q, 0, q, -0.4); K.plate(glass, f, q, [], -0.4); holes.push(q) }
      K.plate(stone, f, K.whole(f, part ? 8.8 : -LIFT, NE), holes)
      K.moulding(trim, pts, false, slim(NE - 0.42, 0.34, 0.42)); consoles(f, 0.3, f.w - 0.3, NE - 0.4)
    })
    // the aisle, its lean-to roof lower on the south
    const Y = north ? AW : -AW, e = north ? 10.1 : 9.1, a = TX + TH - 0.2, b = 14.2, top = 12.65, pts: XY[] = north ? [[b, Y], [a, Y]] : [[a, Y], [b, Y]], f = K.walls(pts)[0]
    K.plate(stone, f, K.whole(f, -LIFT, e), bays.map((x) => K.window(w, f, 0, { c: north ? b - x : x - a, w: S(1.45, 1.7), z0: north ? 3.6 : 5.3, zs: north ? 6 : 7.4, splay: hi ? 0.1 : 0, order: hi ? 0.2 : 0, depth: 0.4, seg: S(8) })))
    K.moulding(trim, pts, false, slim(e - 0.38, 0.28, 0.4))
    if (hi) K.moulding(trim, pts, false, [[0.16, -LIFT], [0.16, 0.8], [0, 1]])
    const sg = north ? 1 : -1, d = (top - e) / (AW - N), q: V3[] = [[a - 0.05, Y + sg * 0.4, e + 0.28 - 0.4 * d], [b + 0.2, Y + sg * 0.4, e + 0.28 - 0.4 * d], [b + 0.2, sg * (N - 0.1), top + 0.28], [a - 0.05, sg * (N - 0.1), top + 0.28]]
    K.roofSlab(slate, north ? q.reverse() : q, 0.26)
  }
  // the roof's end shows in the nooks beside the octagon
  K.plate(stone, K.walls([[C - O + 0.5, -N], [C - O + 0.5, N]])[0], [[0, 17], [2 * N, 17], [2 * N, NE + 0.05], [N, NR + 0.05], [0, NE + 0.05]])
  K.gableRoof(slate, X0 - 0.1, C - O + 0.6, -N - 0.45, N + 0.45, NE - 0.45 * ns, NR, 'x', 0.26)

  // ---- the west transept
  for (const north of [true, false]) {
    const m = north ? 1 : -1, x0 = TX - TH, x1 = TX + TH, pts: XY[] = north ? [[x1, 6.9], [x1, TY], [x0, TY], [x0, 6.9]] : [[x0, -6.9], [x0, -TY], [x1, -TY], [x1, -6.9]], F = K.walls(pts)
    F.forEach((f, i) => {
      const end = i === 1, west = (i === 2) === north && !end, y = (v: number) => (west === north ? TY - v : v - 6.9), holes: Contour[] = []
      const tall = (c: number, j: number) => K.window(w, f, 0, { c, w: S(1.75, 2), z0: !end && !west && !j ? 12.25 : 11, zs: 14.9, splay: hi ? 0.14 : 0, order: hi ? 0.28 : 0, depth: 0.45, seg: S(8) })
      const c2 = end ? [f.w / 2 - 2.45, f.w / 2 + 2.45] : [y(10), y(15.4)]
      holes.push(...c2.map(tall))
      const blind = (c: number, ww: number, top: number, inner: Contour[] = [], z0 = 0.9) => { if (hi) holes.push(K.sink(stone, f, K.arch(c, ww, z0, top - ww / 2, 9), 0, 0.2, inner, stone, trim)) }
      if (west && !north) { // the small door of the south arm
        const door = K.rect(y(17.6) - 0.75, y(17.6) + 0.75, 0.05, 2.45); K.reveal(trim, f, door, 0, door, -0.3); K.fill(dark, f, door, -0.3); holes.push(door)
        if (hi) K.bar(trim, f, [y(17.6) - 1.1, 2.7], [y(17.6) + 1.1, 2.7], 0.12, 0, 0.5)
        blind(y(11.6), 3.6, 8.3)
      } else if (west) { blind(y(10.2), 4, 8.4); blind(y(15.6), 4, 8.4) }
      else if (end) { blind(f.w / 2 - 2.75, 3.6, 8.3); blind(f.w / 2 + 2.75, 3.6, 8.3) }
      else if (north) { // the portal in its great blind arch
        const c = y(15.8), door = K.rect(c - 0.85, c + 0.85, 0.05, 2.75), d = -0.2, o = K.pointed(c, 3, 0.05, 3, 1.75, 5), n = K.pointed(c, 2.3, 0.05, 3, 1.35, 5)
        if (!hi) { const q = K.pointed(c, 2.4, 0.05, 3, 1.4, 2); K.reveal(trim, f, q, 0, q, -0.4); K.plate(dark, f, q, [], -0.4); holes.push(q) } else {
        K.reveal(trim, f, o, d, o, d - 0.2); K.plate(trim, f, o, [n], d - 0.2)
        K.reveal(trim, f, n, d - 0.2, n, d - 0.5)
        K.plate(stone, f, [[n[0][0], 0.05], door[0], door[3], door[2], door[1], ...n.slice(1)], [], d - 0.5); K.reveal(trim, f, door, d - 0.5, door, d - 0.75); K.fill(dark, f, door, d - 0.75)
        blind(c, 5.4, 8.6, [o], 0)
        }
      }
      K.plate(stone, f, K.whole(f, -LIFT, NE), holes)
      consoles(f, 0.25, f.w - 0.25, NE - 0.38)
    })
    K.moulding(trim, pts, false, slim(NE - 0.42, 0.34, 0.44))
    if (hi) { K.moulding(trim, pts, false, string(9.7, 0.16)); 
      // the plinth, open at the two doors
      for (const run of (north ? [[[x1, 6.9], [x1, 14.1]], [[x1, 17.5], [x1, TY], [x0, TY], [x0, 6.9]]] : [[[x0, -6.9], [x0, -16.7]], [[x0, -18.5], [x0, -TY], [x1, -TY], [x1, -6.9]]]) as XY[][]) {
        K.moulding(trim, run, false, [[0.2, -LIFT], [0.2, 0.65], [0, 0.85]])
      }
    }
    // the gable
    const f = K.walls(north ? [[x1, TY], [x0, TY]] : [[x0, -TY], [x1, -TY]])[0], c = TH, holes: Contour[] = []
    if (hi) {
      const lobe = (cx: number, cz: number, r: number, a0: number, a1: number, n: number) => Array.from({ length: n + 1 }, (_, i): XY => { const t = (a0 + ((a1 - a0) * i) / n) * DEG; return [cx + r * Math.cos(t), cz + r * Math.sin(t)] })
      const q: Contour = [[c - 0.42, 18.75], [c + 0.42, 18.75], ...lobe(c + 0.5, 21, 0.36, -90, 80, 5), ...lobe(c, 21.65, 0.42, 0, 180, 6), ...lobe(c - 0.5, 21, 0.36, 100, 270, 5)]
      K.reveal(stone, f, q, 0, q, -0.45); K.plate(dark, f, q, [], -0.45); holes.push(q)
    } else holes.push(K.window(wd, f, 0, { c, w: 1.05, z0: 18.8, zs: 21.4, depth: 0.4, seg: 3 }))
    for (const a of [-2.55, 2.55]) holes.push(K.window(wd, f, 0, { c: c + a, w: 0.72, z0: 18.75, zs: 20.45, depth: 0.42, seg: S(6, 3) }))
    if (hi) { const eye = K.roundel(c, 22.95, 0.36, 10); K.reveal(stone, f, eye, 0, eye, -0.4); K.plate(dark, f, eye, [], -0.4); holes.push(eye) }
    K.plate(stone, f, [[0, NE], [2 * TH, NE], [TH, NR]], holes)
    K.gableCoping(trim, f, TH, TH - 0.4, NE - 0.04 + 0.4 * ts, NR - 0.04, 0.24, 0.16)
  }
  K.gableRoof(slate, TX - TH - 0.42, TX + TH + 0.42, -TY - 0.41, TY + 0.41, NE - 0.42 * ts, NR, 'y', 0.26)

  // ---- the west tower
  const T0 = -35.4, box = (hx: number, hy: number): XY[] => [[T0 - hx, -hy], [T0 + hx, -hy], [T0 + hx, hy], [T0 - hx, hy]]
  const st: [number, number, number, number][] = [[4.95, 5.85, -LIFT, 9.8], [4.85, 5.75, 9.8, 17.05], [4.77, 5.67, 17.05, 25], [4.72, 5.62, 25, 32.1], [4.67, 5.57, 32.1, 39.95]]
  st.forEach(([hx, hy, z0, z1], n) => {
    const plan = box(hx, hy)
    K.walls(plan, true).forEach((f, i) => { // 0 south, 1 east, 2 north, 3 west
      const c = f.w / 2, holes: Contour[] = [], long = i % 2 === 1, off = long ? 2.75 : 2.35
      if (i === 1 && n < 2) { K.plain(stone, f, z0, z1); return }
      const spots = n < 2 && !long ? [i === 0 ? c - off : c + off] : [c - off, c + off] // the stair turrets hide the other half
      const field = (o: number, ww: number, b: number, top: number, d: number, inner: Contour[] = [], back = stone) => holes.push(K.sink(stone, f, K.arch(o, ww, b, top - ww / 2, S(9)), 0, d, inner, back, trim))
      if (n === 0) for (const o of spots) field(o, long ? 4.7 : 4.1, 2.3, 8.95, 0.35, [], trim)
      if (n === 1 && hi) for (const o of spots) {
        const blind: Contour[] = []
        if (i === 3 && hi) {
          const q = K.arch(o + (o < c ? 0.55 : -0.55), 1.2, 10.75, 12.95, 7); blind.push(K.sink(stone, f, q, -0.2, 0.3, [], stone, trim))
          for (const e of [0, 1]) { const [x, y] = f.at(q[e][0] + (e ? 0.16 : -0.16), 0, -0.12), g = f.n(0); shaft(x, y, 10.7, 13, 0.13, 6, Math.atan2(g[1], g[0])) }
        }
        field(o, long ? 3.9 : 3.5, 10.4, 16.3, 0.2, blind)
      }
      if (n === 2) for (const o of spots) {
        if (i === 1) continue
        const low = i === 0 || i === 2 || i === 3 ? [K.window(wd, f, hi ? -0.18 : 0, { c: o, w: 0.42, z0: 18.1, zs: 20.1, depth: 0.35, seg: S(5, 2), order: hi ? 0.2 : 0 })] : []
        if (hi) field(o, long ? 4 : 3.7, 17.65, 24.2, 0.18, low)
      }
      if (n === 3) {
        if (hi) { for (const o of spots) field(o, long ? 4 : 3.7, 25.6, 31.4, 0.18, [slit(f, o, 28.7, 31, -0.18)]); holes.push(slit(f, c, 25.7, 27.2)) }
      }
      if (n === 4) {
        const oo = long ? 2.55 : 2.15, bw = long ? 3.3 : 3, lw = long ? 1.12 : 1
        if (hi) {
          const big = [-1, 1].map((e) => K.sink(stone, f, K.arch(c + e * oo, bw, 32.75, 37.75 - bw / 2, 10), -0.14, 0.2, twin(f, c + e * oo, lw, 0.11, 34.15, 36.2, -0.34, 0.11, 3), stone, trim))
          const eyes = [-1, 1].map((e) => K.window(wd, f, -0.14, { c: c + e * (long ? 1.24 : 1.02), w: 0.5, z0: 38.3, zs: 38.75, depth: 0.3, seg: 5, splay: 0.08 }))
          holes.push(K.sink(stone, f, K.friezeField(0.55, f.w - 0.55, 32.6, 39.4, 4, { seg: 7, leg: 0.14, corbel: 0.35 }), 0, 0.14, [...big, ...eyes], stone, trim))
        } else {
          for (const e of [-1, 1]) holes.push(K.sink(stone, f, K.arch(c + e * oo, 2.3, 34.1, 36.2, 3), 0, 0.45, [], dark))
        }
      }
      K.plate(stone, f, K.whole(f, z0, z1), holes)
      if (n === 0 && hi && i !== 1) consoles(f, i === 2 ? 5 : 0.1, i === 0 ? f.w - 5 : f.w - 0.1, 9.66, 0.85)
    })
    const back = n < 4 ? st[n + 1][0] - hx : -0.02
    if (n === 0) K.moulding(trim, plan, true, hi ? [[0.42, -LIFT], [0.42, 1.2], [0.1, 2.2], [0, 2.3]] : [[0.42, -LIFT], [0.42, 1.2], [0, 2.3]], false, (i) => i !== 1)
    K.moulding(trim, plan, true, n < 4 ? (hi ? [[0, z1 - 0.32], [0.26, z1 - 0.08], [0.26, z1 + 0.05], [back, z1 + 0.34]] : [[0, z1 - 0.32], [0.26, z1], [back, z1 + 0.34]]) : slim(z1 - 0.35, 0.3, 0.42), false, (i) => i !== 1 || n > 1)
  })
  { // the rhombic helm: two pairs of gables of different width, four flat diamonds
    const hx = 4.55, hy = 5.45, g = 12.1, z0 = 40.35, ov = 0.28, apex = z0 + 2 * g
    const plan = box(hx, hy), F = K.walls(plan, true)
    K.moulding(lead, box(4.67, 5.57), true, [[-0.12, 39.95], [0.4, 39.95], [0.4, 40.1], [-0.13, 40.45]])
    F.forEach((f, i) => {
      const c = f.w / 2, long = i % 2 === 1, o = long ? 1.42 : 1.2, holes: Contour[] = []
      if (hi) {
        for (const e of [-1, 1]) holes.push(K.sink(stone, f, K.arch(c + e * o, 1.62, 41.75, 43.85, 8), 0, 0.18, twin(f, c + e * o, 0.58, 0.1, 41.85, 43.5, -0.18, 0.1), stone, trim))
        const O1 = K.roundel(c, 46.75, 1.3, 24), I = K.roundel(c, 46.75, 0.98, 24, 6); K.reveal(trim, f, O1, 0, O1, -0.16); K.plate(stone, f, O1, [I], -0.16); K.reveal(trim, f, I, -0.16, I, -0.5); K.plate(dark, f, I, [], -0.5); holes.push(O1)
        holes.push(slit(f, c, 48.9, 49.8, 0, 0.32))
      } else {
        for (const e of [-1, 1]) holes.push(K.sink(stone, f, K.arch(c + e * o, 1.35, 41.8, 43.9, 2), 0, 0.4, [], dark))
        const q = K.roundel(c, 46.75, 1.15, 6); K.reveal(stone, f, q, 0, q, -0.4); K.plate(dark, f, q, [], -0.4); holes.push(q)
      }
      K.plate(stone, f, [[0, z0], [f.w, z0], [c, z0 + g]], holes)
      if (hi) K.gableCoping(trim, f, c, c * (1 - 0.8 / g), z0 + 0.8, z0 + g, 0.16, 0.14)
    })
    const Q = box(hx + ov, hy + ov), top: V3 = [T0, 0, apex], dz = 0.15
    for (let i = 0; i < 4; i++) {
      const p = (i + 3) % 4, md = (j: number, d: number): V3 => F[j].at(F[j].w / 2, z0 + g - (d ? 0 : 0.16), d), b: V3 = [...Q[i], z0 - dz], gr = md(i, ov), gl = md(p, ov), wb: V3 = [...plan[i], z0 - dz - 0.05]
      K.tri(slate, b, gr, top); K.tri(slate, b, top, gl)
      K.quad(slate, b, wb, md(i, 0), gr); K.quad(slate, gl, md(p, 0), wb, b)
      if (hi) { // the copper spouts at the corners
        const sx = Math.sign(Q[i][0] - T0), sy = Math.sign(Q[i][1]), x = T0 + sx * 4.85, y = sy * 5.75, a = Math.atan2(sy, sx), q = (o: number, s: number, z: number): V3 => [x + Math.cos(a) * o - Math.sin(a) * s, y + Math.sin(a) * o + Math.cos(a) * s, z]
        const sec = (o: number, z: number, h: number): V3[] => [q(o, h, z - h), q(o, h, z + h), q(o, -h, z + h), q(o, -h, z - h)]
        const n = sec(-0.75, 40.02, 0.1), o = sec(1.05, 40.75, 0.16)
        for (let j = 0; j < 4; j++) K.quad(lead, n[j], n[(j + 1) % 4], o[(j + 1) % 4], o[j])
        K.quad(lead, o[0], o[1], o[2], o[3])
      }
    }
    knob(lead, T0, 0, apex, apex + 1.35, 0.46); K.finialCross(lead, T0, 0, apex + 1.65, 1.2, 0.5, 0.2)
  }

  // ---- the stair turrets on its flanks
  for (const m of [1, -1]) {
    const x = -32.05, y = 5.95 * m, r = 2.45, arcs: [number, number][] = m > 0 ? [[-8, 54], [54, 116], [116, 188]] : [[-188, -116], [-116, -54], [-54, 8]], ring: XY[] = []
    arcs.forEach(([a0, a1], b) => {
      const f = K.curve(x, y, r, a0, a1, S(5, 3)), c = f.w / 2
      ring.push(...K.arc(x, y, r, a0, a1, S(5, 3)).slice(0, b === 2 ? undefined : -1))
      if (!hi) { K.plain(stone, f, -LIFT, 20.7); return }
      const shaft = b === 1
      K.plate(stone, f, K.whole(f, -LIFT, 9.8), [K.sink(stone, f, K.arch(c, 1.95, 2.3, 7.95, 7), 0, 0.2, shaft ? [slit(f, c, 4, 5, -0.2, 0.26), slit(f, c, 7, 8, -0.2, 0.26)] : [], trim, trim)])
      K.plate(stone, f, K.whole(f, 9.8, 17), [K.sink(stone, f, K.arch(c, 1.95, 10.3, 15.2, 7), 0, 0.15, shaft ? [slit(f, c, 10.8, 11.8, -0.15, 0.26), slit(f, c, 13.7, 14.8, -0.15, 0.26)] : [], stone, trim)])
      K.plain(stone, f, 17, 20.7)
      consoles(f, 0.1, f.w - 0.1, 9.66, 0.85)
    })
    K.moulding(trim, ring, false, hi ? [[0.36, -LIFT], [0.36, 1.2], [0.1, 2.2], [-0.21, 2.3]] : [[0.36, -LIFT], [0.36, 1.2], [0, 2.3]], true)
    if (hi) { K.moulding(trim, ring, false, [[0, 9.48], [0.24, 9.72], [0.24, 9.85], [0, 10.05]], true); K.moulding(trim, ring, false, string(17, 0.16), true) }
    // its top stands free over the roof of the nave
    const [b0, b1] = m > 0 ? [-68, -8] : [8, 68], inner = K.arc(x, y, r, b0, b1, 2)
    K.plain(stone, K.curve(x, y, r, b0, b1, 2), 16, 20.7)
    K.moulding(trim, m > 0 ? [...inner, ...ring.slice(1)] : [...ring, ...inner.slice(1)], false, slim(20.4, 0.28, 0.4), true)
    K.coneRoof(slate, K.arc(x, y, r + 0.38, 0, 360, S(20, 10)).slice(0, -1).map(([a, b]): V3 => [a, b, 20.8]), [x, y, 23.3], { round: true, closed: true, floor: true })
  }

  for (const p of [stone, trim, lead, slate, glass, dark]) for (let i = 1; i < p.pos.length; i += 3) p.pos[i] += LIFT
  // Night: the street lights up the apses from below, brightest at the foot; the towers and the nave stay dim, the roofs dark.
  const flood = ([x, y, z]: V3, n: V3) => {
    const h = z - LIFT, up = n[2] > 0.5 ? 0.25 : 1
    if (x > 13.8 && (h < 18.5 || (x > 30 && h < 19))) return up * (0.95 - 0.028 * Math.max(0, h))
    return up * (x > 13.8 ? 0.26 : 0.16) * (Math.abs(y) < 20 ? 1 : 0.8)
  }
  return [
    { part: stone, material: { ...finish('tuff-stone', 0xdbc69f), floodlight: flood } },
    { part: trim, material: { ...finish('basalt-trim', 0xa29480), floodlight: flood } },
    { part: lead, material: finish('lead-roof', 0xb3bfc9) },
    { part: slate, material: finish('slate-roof', 0x757a80) },
    { part: glass, material: PALETTE.window },
    { part: dark, material: finish('dark-opening', 0x544d47) },
  ]
}

if (import.meta.main) {
  for (const [hi, file, maxTris, maxBytes] of [[false, 'cologne-st-aposteln.glb', 5600, 243e3], [true, 'cologne-st-aposteln.detail.glb', 38000, 1.515e6]] as const) {
    if (process.env.ONLY && (process.env.ONLY === 'detail') !== hi) continue
    const parts = build(hi), size = () => writeGlb('St. Aposteln', parts), n = () => parts.reduce((a, p) => a + p.part.triangles, 0), t0 = n(), b0 = size().length
    if (!process.env.OPEN) closeUp(parts, roomFor(t0, maxTris, b0, maxBytes))
    const glb = size(); await Bun.write(new URL(`../models/${file}`, import.meta.url).pathname, glb)
    console.log(file, n(), 'triangles (', t0, 'before closing )', (glb.length / 1000).toFixed(0), 'kB', parts.map((p) => `${p.material.name} ${p.part.triangles}`).join(', '))
  }
}
