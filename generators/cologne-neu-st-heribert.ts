/**
 * Neu St. Heribert, Cologne-Deutz, the "Düxer Dom": a neo-Romanesque basilica
 * by Caspar Clemens Pickel, rebuilt after the war. Two square towers
 * with a portal, an arcade and a rose between them, a nave with aisles, a
 * transept with a rose in each gable, and an apse with a dwarf gallery
 * between two octagonal stair turrets.
 *
 * Frame: +x from the towers to the apse (true south), +y east, z up, origin
 * near the middle of the nave; bearing 90. y = 0 is 45.3 m above sea level;
 * the ground is at 0.3 round the choir and up to 0.9 at the front.
 *
 * Measured. From OpenStreetMap: outline and tower plan. From the NRW surface
 * model and LoD2: ridges (25.1), eaves, tower eaves (45.7) and roofs (49.0),
 * turrets, lean-tos, side chapels, sacristy. From photos with a solved camera
 * (seven poses): storeys and setbacks of the towers, front, transept gables,
 * bays, windows, apse in five bays of 36 degrees, turret storeys.
 * Estimated: depths of recesses and reveals, moulding profiles, the crosses.
 * Simplified: the irregular dark basalt and tuff blocks that patch the war
 * damage are flush blocks at the corners of the upper storeys, coarser and
 * fewer than in reality, their places invented; fewer arches in the friezes;
 * the portal's relief is a seated figure with rays; the evangelists' beasts
 * are plain blocks; leading reduced. The low model draws its windows as panes
 * level with the wall and leaves out blind arches and friezes.
 * Left out: stone joints, gutters and downpipes, notice boards, the garden
 * walls and the modern brick shed west of the sacristy.
 *
 * Photos (Wikimedia Commons):
 * - Neu St. Heribert, Köln-Deutz - Luftaufnahme-0133 and Neu St. Heribert,
 *   Köln-Deutz-4105, Raimond Spekking, CC BY-SA 4.0
 * - Neu St. Heribert Koeln-Deutz Rueckseite, Tohma, CC BY-SA 4.0
 * - Heribertkirche-deutz, A.Savin, CC BY-SA 3.0
 * - Köln-Deutz, Neu St. Heribert (Außenansicht) (1) to (7), Cmcmcm1,
 *   CC BY-SA 4.0
 * - Neu St. Heribert (Köln) (01) 01, Chris06, CC BY-SA 4.0
 * Geobasis NRW: DOM/DGM, DOP, LoD2, dl-de/zero-2-0.
 */
import { Part, writeGlb, type V3 } from './mesh'
import { PALETTE, finish } from './palette'
import { closeUp, roomFor } from './close-backs'
import * as K from './cologne-gross-st-martin'
import type { Contour, Facet, XY } from './cologne-gross-st-martin'
import { buttress, post, wall } from './cologne-st-severin'

const AY = 0.2 // the axis of the church
const EDGE = 20.95, RIDGE = 25.15, RUN = 7.5 // the long roof: its eaves edge, ridge and half width
const PL = 1.65 // top of the basalt plinth

type Step = { c: Contour; d: number; splay?: boolean }

/** A contour on a curved wall with a point wherever it crosses a cut, so that its reveals bend with the wall. */
function bent(f: Facet, c: Contour): Contour {
  const k = f.cuts ?? 1, out: Contour = []
  c.forEach((a, i) => {
    const b = c[(i + 1) % c.length], t: number[] = []
    for (let j = 1; j < k; j++) { const q = ((f.w * j) / k - a[0]) / (b[0] - a[0]); if (q > 1e-3 && q < 1 - 1e-3) t.push(q) }
    out.push(a, ...t.sort((x, y) => x - y).map((q): XY => [a[0] + q * (b[0] - a[0]), a[1] + q * (b[1] - a[1])]))
  })
  return out
}
/** A trefoil arch: two shoulders of radius `q` that spring at `zs`, and a round lobe over them. */
function clover(c: number, w: number, z0: number, zs: number, q: number, seg: number): Contour {
  const h = w / 2, r = h - q * 0.86, a0 = 0.32, z = zs + q + r * Math.sin(a0), out: Contour = [[c - h, z0], [c + h, z0]], n = Math.max(1, Math.round(seg / 3))
  for (let i = 0; i <= n; i++) { const a = (Math.PI / 2) * (i / n); out.push([c + h - q + q * Math.cos(a), zs + q * Math.sin(a)]) }
  for (let i = 0; i <= seg; i++) { const a = -a0 + ((Math.PI + 2 * a0) * i) / seg; out.push([c + r * Math.cos(a), z + r * Math.sin(a)]) }
  for (let i = n; i >= 0; i--) { const a = (Math.PI / 2) * (i / n); out.push([c - h + q - q * Math.cos(a), zs + q * Math.sin(a)]) }
  return out.filter((p, i) => { const b = out[(i + 1) % out.length]; return Math.hypot(p[0] - b[0], p[1] - b[1]) > 0.02 })
}
/** The head of an aisle window: `n` lobes fanned over a straight-sided light `w` wide. `z` is the centre of the fan. */
function fan(c: number, z: number, w: number, z0: number, R: number, r: number, n: number, seg: number): Contour {
  const out: Contour = [[c - w / 2, z0], [c + w / 2, z0]], a0 = -22, step = (180 - 2 * a0) / (n - 1), D = Math.PI / 180
  const h = (step * D) / 2, q = R * Math.cos(h) + Math.sqrt(r * r - (R * Math.sin(h)) ** 2), g = Math.atan2(q * Math.sin(h), q * Math.cos(h) - R) // half the angle of a lobe between its neighbours
  for (let k = 0; k < n; k++) {
    const a = (a0 + k * step) * D, m: XY = [c + R * Math.cos(a), z + R * Math.sin(a)], from = k === 0 ? -Math.PI / 2 : a - g, to = k === n - 1 ? (3 * Math.PI) / 2 : a + g
    for (let i = 0; i <= seg; i++) { const b = from + ((to - from) * i) / seg; out.push([m[0] + r * Math.cos(b), m[1] + r * Math.sin(b)]) }
  }
  return out.filter((p, i) => { const b = out[(i + 1) % out.length]; return Math.hypot(p[0] - b[0], p[1] - b[1]) > 0.03 })
}
/** Fixed numbers from 0 to 1, for the irregular dark stones. */
const dice = (n: number) => { const x = Math.sin(n * 127.1 + 11.7) * 43758.5453; return x - Math.floor(x) }

export function build(hi: boolean) {
  const stone = new Part(), dark = new Part(), tile = new Part(), lead = new Part(), copper = new Part(), glass = new Part()
  const S = (a: number, b: number) => (hi ? a : b)
  /** An opening or blind arch in steps, each cut deeper than the last; returns the first outline for `plate`. */
  const nest = (f: Facet, steps: Step[], back: Part, d0 = 0, rim = stone): Contour => {
    const C = steps.map((s) => (f.cuts ? bent(f, s.c) : s.c)); let d = d0
    steps.forEach((s, i) => {
      if (s.splay) K.reveal(rim, f, C[i - 1], d, C[i], s.d)
      else { if (i) K.plate(stone, f, C[i - 1], [C[i]], d); K.reveal(rim, f, C[i], d, C[i], s.d) }
      d = s.d
    })
    K.plate(back, f, C[C.length - 1], [], d)
    return C[0]
  }
  /** The low model's window: a pane level with the wall, in a hole of its own shape. */
  const pane = (f: Facet, c: Contour, p: Part = glass, d = 0): Contour => { const k = f.cuts ? bent(f, c) : c; K.plate(p, f, k, [], d); return k }
  /** A round-arched window in a splayed jamb, optionally inside an outer order. */
  const win = (f: Facet, c: number, w: number, z0: number, zs: number, o: { sp?: number; d?: number; depth?: number; order?: number; back?: Part; seg?: number } = {}): Contour => {
    const sp = o.sp ?? 0.22, d = o.d ?? 0, g = o.seg ?? S(6, 3), a = K.arch(c, w + 2 * sp, z0 - sp * 0.8, zs, g), b = K.arch(c, w, z0, zs, g), t = o.depth ?? 0.4, od = o.order ?? 0
    if (!hi) return pane(f, K.arch(c, w + sp, z0, zs, g), o.back ?? glass, d)
    if (od) return nest(f, [{ c: K.arch(c, w + 2 * (sp + od), z0 - (sp + od) * 0.8, zs, g), d: d - 0.13 }, { c: a, d: d - 0.19 }, { c: b, d: d - 0.19 - t, splay: true }], o.back ?? glass, d)
    return nest(f, [{ c: a, d: d - 0.06 }, { c: b, d: d - 0.06 - t, splay: true }], o.back ?? glass, d)
  }
  const slit = (f: Facet, c: number, z0: number, z1: number, d = 0, w = S(0.24, 0.3)): Contour => { if (hi) return nest(f, [{ c: K.rect(c - w / 2, c + w / 2, z0, z1), d: d - 0.3 }], dark, d); const q = K.rect(c - w / 2, c + w / 2, z0, z1); K.fill(dark, f, q, d); return q }
  /** A ledge: stone moulding with a lead slope on top, running back to a wall `back` behind. */
  const ledge = (pts: XY[], closed: boolean, z: number, o = 0.2, back = 0, round = false, h = 0.45) => {
    K.moulding(stone, pts, closed, hi ? [[0, z - h], [o * 0.45, z - h * 0.8], [o * 0.6, z - h * 0.45], [o, z - h * 0.3], [o, z]] : [[0, z - h], [o, z - h * 0.3], [o, z]], round)
    K.moulding(lead, pts, closed, [[o, z], [-back, z + 0.14 + 0.5 * back]], round)
  }
  const plinth = (pts: XY[], closed = false, z = PL, round = false, o = 0.16) => K.moulding(dark, pts, closed, [[o, 0], [o, z - 0.14], [0, z]], round)
  /** A wall whose corners have irregular dark stones, flush with it, in rows; returns nothing, draws the plate with its holes. */
  const patched = (f: Facet, z0: number, z1: number, holes: Contour[], share: number, seed: number, max: number, mid = 0, row = 1.2) => {
    const n = Math.max(2, Math.round((z1 - z0) / S(row, 4))), h = (z1 - z0) / n, l = f.l(0), r = f.r(0), R: Contour = [], L: Contour = []
    const pick = (e: number, i: number) => ((hi || share > 0.41) && dice(seed * 31 + e * 77 + i) < share ? S(0.34 + 0.5 * dice(seed * 13 + e * 5 + i * 3), 0.62) * max / 0.84 : 0)
    for (let i = 0; i < n; i++) {
      const a = z0 + i * h, b = a + h, p = pick(1, i), q = pick(2, n - 1 - i), a2 = z1 - (i + 1) * h, b2 = a2 + h
      if (p) { K.fill(dark, f, K.rect(r - p, r, a, b), 0); R.push([r - p, a], [r - p, b]) } else R.push([r, a], [r, b])
      if (q) { K.fill(dark, f, K.rect(l, l + q, a2, b2), 0); L.push([l + q, b2], [l + q, a2]) } else L.push([l, b2], [l, a2])
    }
    const extra: Contour[] = []
    if (hi && mid) for (let i = 0; i < n; i++) if (dice(seed * 7 + i * 1.7) < share * 0.7) { const c = K.rect(f.w / 2 - 0.3, f.w / 2 + 0.3, z0 + i * h + 0.04, z0 + (i + 1) * h - 0.04); if (z0 + (i + 1) * h < mid) { K.fill(dark, f, c, 0); extra.push(c) } }
    K.plate(stone, f, [...R, ...L].filter((p, i, a) => { const b = a[(i + 1) % a.length]; return Math.hypot(p[0] - b[0], p[1] - b[1]) > 1e-6 }), [...holes, ...extra])
  }
  /** Small arches under a string, sunk between two pilasters. */
  const frieze = (f: Facet, s0: number, s1: number, z0: number, z1: number, n: number, holes: (d: number) => Contour[], plain = false, seg = 4): Contour[] => {
    if (!hi) return holes(0)
    const c = plain ? K.rect(s0, s1, z0, z1) : K.friezeField(s0, s1, z0, z1, n, { seg, leg: 0.3 }), k = f.cuts ? bent(f, c) : c
    K.reveal(stone, f, k, 0, k, -0.13); K.plate(stone, f, k, holes(-0.13), -0.13); return [k]
  }

  // ======================================================================== the two front towers
  const TX = -30.72, H = [4.0, 3.84, 3.76, 3.69, 3.62], Z = [0, 10.65, 23.5, 31.7, 37.9, 45.7]
  for (const e of [-1, 1]) { // -1 west, 1 east
    const cy = AY + e * 8.12
    const F = H.map((h) => K.walls(K.sq(TX, cy, h), true)) // 0 west, 1 to the nave, 2 east, 3 front
    for (let k = 0; k < 4; k++) {
      const inner = k === (e < 0 ? 2 : 0), nave = k === 1, out = k === (e < 0 ? 0 : 2), front = k === 3, id = k + (e < 0 ? 0 : 4)
      const m = (i: number) => F[i][k].w / 2, field = (i: number, q: number): [number, number] => (q < 0 ? [m(i) - 2.78, m(i) - 0.4] : [m(i) + 0.4, m(i) + 2.78])
      { // the ground storey: one window at the front, a door in each outer side
        const f = F[0][k], hs: Contour[] = []
        if (front) hs.push(win(f, m(0) - e * 0.42, 0.62, 4.25, 6.35, { sp: 0.36, depth: 0.6 }))
        if (out) {
          const c = m(0) - e * 1.2, g = S(10, 4), z = 5.75
          const a = K.arch(c, 3.1, 0.8, z, g), b = K.arch(c, 2.35, 0.8, z, g), t = K.arch(c, 1.75, 0.8, z, g)
          if (hi) {
            nest(f, [{ c: a, d: -0.22 }, { c: b, d: -0.55 }, { c: t, d: -0.85 }], stone)
            K.bar(dark, f, [c - 0.86, 0.8], [c + 0.86, 0.8], 3.9, -0.85, -0.76); K.bar(stone, f, [c - 0.86, 4.7], [c + 0.86, 4.7], 0.3, -0.85, -0.66)
            for (const q of [-1, 1]) { const [x, y] = f.at(c + q * 1.36, 0, -0.36); K.column(stone, x, y, 0.8, z, 0.13, 8, 0) }
            for (const q of [-1, 1]) K.bar(stone, f, [c + q * 1.42 - 0.2, z - 0.02], [c + q * 1.42 + 0.2, z - 0.02], 0.16, -0.5, 0.08)
          } else nest(f, [{ c: b, d: -0.5 }], dark)
          hs.push(hi ? a : b)
        }
        if (inner || nave) K.plain(stone, f, 0, Z[1]); else K.plate(stone, f, K.whole(f, 0, Z[1]), hs)
      }
      { // the second storey: windows below, tall trefoil arches above
        const f = F[1][k], hs: Contour[] = []
        if (!inner) for (const q of [-1, 1]) {
          const [a, b] = field(1, q), c = (a + b) / 2, D = -0.14
          if (!hi) { if (!nave) hs.push(win(f, c, 0.62, 11.65, 13.0, { sp: 0.2 })); hs.push(slit(f, c, 18.75, 20.05)); continue }
          const fl = K.arch(c, b - a, 11.25, 21.15, 7), cut = [slit(f, c, 18.75, 20.05, D), ...(nave ? [] : [win(f, c, 0.6, 11.65, 13.0, { d: D, sp: 0.22 })])]
          hs.push(K.sink(stone, f, fl, 0, 0.14, cut))
          if (hi) { K.bar(stone, f, [a + 0.01, 14.32], [b - 0.01, 14.32], 0.22, D, -0.02, 'e') }
        }
        if (hi && !inner) { hs.push(slit(f, m(1), 15.7, 16.85)); for (const [a, b] of [[0.02, m(1) - 2.8], [m(1) - 0.38, m(1) + 0.38], [m(1) + 2.8, f.w - 0.02]]) K.bar(stone, f, [a, 20.72], [b, 20.72], 0.24, 0, 0.1) }
        K.plate(stone, f, K.whole(f, Z[1], Z[2]), hs)
      }
      { // the third storey: the same arches with slits
        const f = F[2][k], hs: Contour[] = []
        if (hi || !inner) for (const q of [-1, 1]) {
          const [a, b] = field(2, q), c = (a + b) / 2
          hs.push(hi ? K.sink(stone, f, clover(c, b - a, 23.95, 29.45, 0.42, 6), 0, 0.14, [slit(f, c, 27.55, 28.85, -0.14)]) : slit(f, c, 27.55, 28.85))
        }
        if (hi) hs.push(slit(f, m(2), 24.75, 25.9))
        patched(f, Z[2], Z[3], hs, S(0.45, inner ? 0 : 0.45), id + 1, 0.8)
      }
      { // the fourth: louvred windows under small arches
        const f = F[3][k], hs: Contour[] = []
        for (const q of [-1, 1]) {
          const [a, b] = field(3, q), c = (a + b) / 2, D = S(-0.13, 0)
          hs.push(...frieze(f, a, b, 32.05, 37.25, 3, (d) => [win(f, c, 0.66, 34.15, 35.75, { d, back: dark, sp: 0.26, order: 0 })], inner))
        }
        patched(f, Z[3], Z[4], hs, 0.5, id + 11, 0.8, 37.2)
      }
      { // the belfry: pairs of lights in trefoil niches, slabs under the eaves
        const f = F[4][k], hs: Contour[] = []
        for (const q of [-1, 1]) {
          const [a, b] = field(4, q), c = (a + b) / 2
          hs.push(...frieze(f, a, b, 38.25, 43.15, 3, (d) => {
            if (!hi) return [-1, 1].map((j) => pane(f, K.arch(c + j * 0.44, 0.7, 38.95, 41.1, 2), dark))
            const lights = [-1, 1].map((j) => K.arch(c + j * 0.42, 0.62, 38.95, 40.5, 4)), o = clover(c, 1.78, 38.9, 41.1, 0.3, 5)
            K.reveal(stone, f, o, d, o, d - 0.24); K.plate(stone, f, o, lights, d - 0.24)
            for (const l of lights) { K.reveal(stone, f, l, d - 0.24, l, d - 0.6); K.fill(dark, f, l, d - 0.6) }
            if (hi && !inner) {
              const [x, y] = f.at(c, 0, d - 0.15); K.column(tile, x, y, 38.92, 40.5, 0.11, 6, 0, false)
              if (front) for (const j of [-1, 1]) { const [x, y] = f.at(c + j * 0.79, 0, d - 0.14); K.column(stone, x, y, 38.92, 41.05, 0.07, 4, 0, false) }
            }
            return [o]
          }, inner))
        }
        patched(f, Z[4], 43.45, hs, S(0.6, 0.55), id + 21, 0.8, 43.1)
        if (hi) K.slabFrieze({ frame: stone, slab: tile }, f, 43.45, 44.45, 6, { post: 0.3, rail: 0.2, depth: 0.16 }); else K.plate(stone, f, K.whole(f, 43.45, 44.45), [pane(f, K.rect(0.4, f.w - 0.4, 43.7, 44.2), tile)])
        K.plain(stone, f, 44.45, Z[5])
      }
    }
    for (let i = 0; i < 4; i++) ledge(K.sq(TX, cy, H[i]), true, Z[i + 1] - (i ? 0 : 0.1), i ? 0.2 : 0.18, H[i] - H[i + 1], false, 0.4)
    if (hi) K.moulding(stone, K.sq(TX, cy, H[4]), true, [[0, 43.2], [0.09, 43.3], [0.09, 43.42], [0, 43.5]])
    K.moulding(stone, K.sq(TX, cy, H[4]), true, hi ? [[0, 44.5], [0.12, 44.62], [0.12, 44.85], [0.22, 45.1], [0.22, 45.45], [0, 45.55]] : [[0, 44.6], [0.22, 45.1], [0.22, 45.5], [0, 45.6]])
    plinth(e < 0 ? [[TX - 3.6, cy + 4], [TX - 4, cy + 4], [TX - 4, cy - 4], [TX + 4, cy - 4]] : [[TX + 4, cy + 4], [TX - 4, cy + 4], [TX - 4, cy - 4], [TX - 3.6, cy - 4]])
    K.spire(copper, K.sq(TX, cy, H[4]), 45.62, [TX, cy, 48.95], { over: 0.36 })
    K.moulding(dark, K.sq(TX, cy, H[4] + 0.36), true, [[0, 45.5], [0, 45.62]]) // the dark edge of the eaves
    K.coneRoof(dark, K.sq(TX, cy, H[4] + 0.36).map(([x, y]): V3 => [x, y, 45.5]).reverse(), [TX, cy, 45.5], { closed: true })
    K.finialCross(lead, TX, cy, 48.7, S(3.6, 3.6), 1.7, S(0.12, 0.2), 'y')
  }

  // ======================================================================== the front between them
  /** A big wheel window: a moulded ring, a plate with a round light in the middle and eight about it. */
  const wheel = (f: Facet, c: number, z: number, R: number, r: number): Contour => {
    const n = S(24, 10), o = K.roundel(c, z, R, n), m = K.roundel(c, z, R - 0.2, n), i = K.roundel(c, z, r + 0.12, n), g = K.roundel(c, z, r, n), q = r / 2.45
    if (!hi) { K.reveal(stone, f, o, 0, g, -0.4); const L = [K.roundel(c, z, 0.95 * q, 6), ...Array.from({ length: 8 }, (_, k) => { const a = (k * Math.PI) / 4; return K.roundel(c + 1.62 * q * Math.cos(a), z + 1.62 * q * Math.sin(a), 0.54 * q, 4) })]; K.plate(dark, f, g, L, -0.4); for (const l of L) K.fill(glass, f, l, -0.4); return o }
    K.reveal(stone, f, o, 0, o, 0.1 - 0.2); K.plate(stone, f, o, [m], -0.1); K.reveal(stone, f, m, -0.1, i, -0.22); K.reveal(stone, f, i, -0.22, g, -0.5)
    const at = (k: number, d: number, h = 0): XY => { const a = ((k + h) * Math.PI) / 4; return [c + d * q * Math.cos(a), z + d * q * Math.sin(a)] }, L = [K.roundel(c, z, 0.7 * q, 16)]
    for (let k = 0; k < 8; k++) { L.push(K.roundel(...at(k, 1.66), 0.46 * q, 8)); L.push(K.roundel(...at(k, 0.96, 0.5), 0.16 * q, 4)) }
    K.plate(dark, f, g, L, -0.5); for (const l of L) { K.reveal(dark, f, l, -0.5, l, -0.66); K.fill(glass, f, l, -0.66) }
    for (let k = 0; k < 8; k++) { const [s, h] = at(k, 1.66); for (const u of [Math.PI / 2]) K.bar(stone, f, [s - 0.44 * q * Math.cos(u) + 0.03 * Math.sin(u), h - 0.44 * q * Math.sin(u) - 0.03 * Math.cos(u)], [s + 0.44 * q * Math.cos(u) + 0.03 * Math.sin(u), h + 0.44 * q * Math.sin(u) - 0.03 * Math.cos(u)], 0.06, -0.66, -0.58, 'e'); const N = 8; for (let j = 0; j < N; j++) { const p = (x: number, y: number): XY => [s + y * Math.cos((x * 2 * Math.PI) / N), h + y * Math.sin((x * 2 * Math.PI) / N)], a = p(j, 0.46 * q), b = p(j, 0.56 * q), e = p(j + 1, 0.56 * q), g2 = p(j + 1, 0.46 * q); K.quad(stone, f.at(...a, -0.42), f.at(...b, -0.42), f.at(...e, -0.42), f.at(...g2, -0.42)); K.quad(stone, f.at(...b, -0.5), f.at(...e, -0.5), f.at(...e, -0.42), f.at(...b, -0.42)); K.quad(stone, f.at(...g2, -0.66), f.at(...a, -0.66), f.at(...a, -0.42), f.at(...g2, -0.42)) } }
    return o
  }
  /** Five arches on columns, the three in the middle with windows. */
  const arcade = (f: Facet, c: number, pitch: number, z0: number, zs: number): Contour => {
    const w = 5 * pitch, D = -0.32, low: Contour = [[c - w / 2, z0], [c + w / 2, z0]], r = pitch / 2 - 0.1, g = S(6, 2)
    for (let i = 4; i >= 0; i--) { const m = c + (i - 2) * pitch; for (let k = 0; k <= g; k++) low.push([m + r * Math.cos((Math.PI * k) / g), zs + r * Math.sin((Math.PI * k) / g)]) }
    low[1][0] = c + 2 * pitch + r; low[0][0] = c - 2 * pitch - r
    K.reveal(stone, f, low, 0, low, D)
    K.plate(stone, f, low, [-1, 0, 1].map((i) => win(f, c + i * pitch, 0.6, z0 + 0.12, zs + 0.02, { d: D, sp: 0.12, depth: 0.25 })), D)
    for (let i = 0; i <= 5; i++) { const s = i === 0 ? low[0][0] + 0.13 : i === 5 ? low[1][0] - 0.13 : c + (i - 2.5) * pitch, [x, y] = f.at(s, 0, -0.14), n = f.n(0); if (hi) K.column(stone, x, y, z0, zs, 0.11, 6, Math.atan2(n[1], n[0])); else if (i % 5) K.bar(stone, f, [s - 0.12, z0], [s + 0.12, z0], zs - z0, D, -0.04, '') }
    return low
  }
  {
    const X = -34.45, f = wall(X, AY + 4.25, X, AY - 4.25), c = 4.25, sg = S(14, 4), z = 5.42, TOP = 23.95, hs: Contour[] = []
    // the portal: a wide arch, columns in steps, the tympanum and the door
    const G = 0.85, radii = hi ? [3.3, 2.75, 2.4, 2.05, 1.7] : [3.0, 1.75], deep = hi ? [-0.2, -0.65, -1.05, -1.45, -1.85] : [-0.5, -1.5]
    hs.push(nest(f, radii.map((r, i) => ({ c: K.arch(c, 2 * r, G, z, sg), d: deep[i] })), stone))
    const D = deep[deep.length - 1]
    K.bar(dark, f, [c - 1.38, G], [c + 1.38, G], 3.75, D, D + 0.14); K.bar(dark, f, [c - S(1.45, 2.6), 0], [c + S(1.45, 2.6), 0], G - 0.06, 0, 0.07)
    if (hi) {
      K.bar(stone, f, [c - 1.6, 4.62], [c + 1.6, 4.62], 0.7, D, D + 0.2) // the lintel with its row of figures
      for (let i = 0; i < 9; i++) if (Math.abs(i - 4) > 0.5) K.bar(stone, f, [c - 1.3 + i * 0.325 - 0.09, 4.7], [c - 1.3 + i * 0.325 + 0.09, 4.7], 0.5, D + 0.2, D + 0.28)
      { const [x, y] = f.at(c, 0, D + 0.12); post(stone, x, y, [[0.3, 4.65], [0.24, 5.6], [0.34, 6.1], [0.12, 6.35], [0.2, 6.5], [0.2, 6.75], [0.08, 6.95]], 0, 6) }
      for (const a of [18, 42, 66, 114, 138, 162]) { const u = Math.cos(a * Math.PI / 180), v = Math.sin(a * Math.PI / 180); K.bar(stone, f, [c + u * 0.62 + v * 0.09, 5.6 + v * 0.6 - u * 0.09], [c + u * 1.42 + v * 0.09, 5.6 + v * 1.25 - u * 0.09], 0.18, D, D + 0.12) }
      for (const [i, r] of [2.6, 2.24, 1.88].entries()) for (const e of [-1, 1]) { const [x, y] = f.at(c + e * (r - 0.02), 0, deep[i + 1] + 0.18); K.column(stone, x, y, 1.3, z - 0.05, 0.14, 6, 0) }
      for (const e of [-1, 1]) { const [x, y] = f.at(c + e * 3.02, 0, 0.0); post(stone, x, y, [[0.22, 1.28], [0.22, 1.48], [0.17, 1.56], [0.16, 5.02], [0.24, 5.3], [0.24, z - 0.05]], 0, 6); K.bar(dark, f, [c + e * 2.35 - 0.95, 0], [c + e * 2.35 + 0.95, 0], 1.28, -1.86, 0.06) }
      for (const e of [-1, 1]) K.bar(stone, f, [e < 0 ? 0.03 : c + 2.7, z - 0.06], [e < 0 ? c - 2.7 : f.w - 0.03, z - 0.06], 0.22, -0.2, 0.14)
      for (let k = 0; k < 4; k++) K.bar(stone, f, [c + (k % 2 ? 0.2 : -1.12), k < 2 ? 1.35 : 3.05], [c + (k % 2 ? 1.12 : -0.2), k < 2 ? 1.35 : 3.05], 0.06, D + 0.14, D + 0.2)
      { // the outer ring of the arch, standing out
        const N = 24, q = (r: number, i: number): XY => [c + r * Math.cos((Math.PI * i) / N), z + 0.16 + r * Math.sin((Math.PI * i) / N)]
        for (let i = 0; i < N; i++) { const a = q(3.3, i), b = q(3.62, i), e = q(3.62, i + 1), g = q(3.3, i + 1); K.quad(stone, f.at(...a, 0.13), f.at(...b, 0.13), f.at(...e, 0.13), f.at(...g, 0.13)); K.quad(stone, f.at(...b, 0), f.at(...e, 0), f.at(...e, 0.13), f.at(...b, 0.13)); K.quad(stone, f.at(...g, -0.2), f.at(...a, -0.2), f.at(...a, 0.13), f.at(...g, 0.13)) }
      }
    }
    const fr = (z0: number, z1: number, n: number) => { if (!hi) return; const k = K.friezeField(0.35, f.w - 0.35, z0, z1, n, { seg: 4, leg: 0.3 }); hs.push(K.sink(stone, f, k, 0, 0.12)) }
    fr(9.45, 10.12, 12); fr(21.95, 22.68, 14)
    hs.push(arcade(f, c, 1.55, 10.95, 12.75), wheel(f, c, 17.9, 3.12, 2.45))
    K.plate(stone, f, [[0, 0], [f.w, 0], [f.w, TOP], [0, TOP]], hs)
    if (hi) for (const [s, h] of [[-3.45, 20.7], [3.45, 20.7], [-3.4, 15.45], [3.4, 15.45]]) { K.bar(dark, f, [c + s - 0.32, h - 0.4], [c + s + 0.32, h - 0.4], 0.72, 0, 0.14); K.bar(stone, f, [c + s - 0.36, h - 0.62], [c + s + 0.36, h - 0.62], 0.2, 0, 0.1) } // the four beasts of the evangelists
    const line: XY[] = [[X, AY + 4.25], [X, AY - 4.25]]
    ledge(line, false, 10.78, 0.16, 0, false, 0.35); if (hi) K.moulding(stone, line, false, [[0, 14.2], [0.14, 14.32], [0.14, 14.42], [0, 14.52]]); K.moulding(stone, line, false, [[0, 23.0], [0.16, 23.15], [0.16, 23.35], [0.3, 23.55], [0.3, 23.8], [0, 23.85]])
    plinth([[X, AY + 4.25], [X, AY + 2.5]]); plinth([[X, AY - 2.5], [X, AY - 4.25]])
    // the roof over it, falling to the front
    const P = (x: number, u: number, z: number): V3 => [x, AY + u, z], top = P(-31.6, 0, RIDGE + 0.02), E = [P(-35.15, 4.4, 24.05), P(-35.15, -4.4, 24.05)], G2 = [P(-29, 4.4, 22.75), P(-29, -4.4, 22.75)], R2 = P(-29, 0, RIDGE + 0.02)
    K.tri(tile, E[0], E[1], top); K.tri(tile, G2[0], E[0], top); K.tri(tile, G2[0], top, R2); K.tri(tile, E[1], G2[1], top); K.tri(tile, G2[1], R2, top)
    K.quad(dark, P(-35.15, 4.4, 23.7), P(-35.15, -4.4, 23.7), E[1], E[0]); K.quad(dark, P(-35.15, -4.4, 23.7), P(-35.15, 4.4, 23.7), P(-34, 4.4, 23.7), P(-34, -4.4, 23.7))
    for (const e of [-1, 1]) { const a = P(-35.15, e * 4.4, 23.7), b = P(-35.15, e * 4.4, 24.05), c = P(-34, e * 4.4, 23.7), d = P(-34, e * 4.4, 23.83); if (e < 0) K.quad(dark, a, c, d, b); else K.quad(dark, c, a, b, d) }
  }

  // ======================================================================== roofs of nave, choir and transept
  const under = (u: number) => EDGE - 0.3 + ((RIDGE - EDGE) * (RUN - u)) / RUN // underside of the long roof at u from the ridge
  const TX0 = 9.15, TW = 6.05, TR = 7.4, TY = 17.95
  K.gableRoof(tile, -31, 29.4, AY - RUN, AY + RUN, EDGE - 0.3, RIDGE - 0.3, 'x', 0.3)
  K.gableRoof(tile, TX0 - TR, TX0 + TR, AY - 19.15, AY + 19.15, EDGE - 0.24, RIDGE - 0.36, 'y', 0.3)

  /** Pairs of lights under a trefoil arch with a small wheel between their heads. */
  const pair = (f: Facet, c: number, d: number): Contour => {
    const lights = [-1, 1].map((e) => K.arch(c + e * 0.55, 0.64, 15.5, 17.6, 4))
    const o = clover(c, 2.42, 15.3, 17.9, 0.55, 6), e = K.roundel(c, 18.7, 0.36, 6)
    K.reveal(stone, f, o, d, o, d - 0.22); K.plate(stone, f, o, [...lights, e], d - 0.22)
    for (const l of [...lights, e]) { K.reveal(stone, f, l, d - 0.22, l, d - 0.5); K.fill(glass, f, l, d - 0.5) }
    for (const x of [-1, 1]) { K.bar(lead, f, [c + x * 0.55 + 0.025, 15.5], [c + x * 0.55 + 0.025, 17.88], 0.05, d - 0.5, d - 0.43, 'e') }
    return o
  }
  /** A piece of the upper wall: windows between pilasters that carry a small buttress. */
  const upper = (f: Facet, top: number, pil: number[], cs: number[], z0 = 13.4, ends: [number, number] = [0, f.w]) => {
    const e = [...pil].sort((a, b) => a - b), at = [ends[0], ...e, ends[1]], hs: Contour[] = []
    for (let i = 0; i + 1 < at.length; i++) {
      const a = at[i] + (i ? 0.42 : 0.12), b = at[i + 1] - (i + 2 < at.length ? 0.42 : 0.12), here = cs.filter((c) => c > a && c < b)
      if (b - a < 0.8) continue
      hs.push(...frieze(f, a, b, 14.95, 20.3, Math.max(2, Math.round((b - a) / 0.95)), (d) => here.flatMap((c) => (hi ? [pair(f, c, d)] : [-1, 1].map((e) => pane(f, K.arch(c + e * 0.56, 0.74, 15.5, 17.9, 2))))), false, 2))
    }
    K.plate(stone, f, [[0, z0], [f.w, z0], [f.w, top], [0, top]], hs)
    for (const s of e) buttress(stone, f, s - 0.36, s + 0.36, [[0.5, 0], [0.5, 18.0], [0.16, 18.6], [0.16, 20.45], [0, 20.6]].map(([d, z]): XY => [d, Math.max(z, z0)]), 0, !hi)
    if (hi) for (const s of e) K.bar(lead, f, [s - 0.44, 17.98], [s + 0.44, 17.98], 0.1, 0, 0.58)
  }
  const B = (i: number) => -20.75 + 4.88 * i, wallTop = under(6.45) + 0.06
  for (const e of [-1, 1]) {
    const y = AY + e * 6.45, side = (a: number, b: number, h: number) => (e < 0 ? wall(a, h, b, h) : wall(b, h, a, h)), Xs = (a: number, b: number, x: number) => (e < 0 ? x - a : b - x)
    // nave
    upper(side(-27.3, 3.2, y), wallTop, [0, 1, 2, 3, 4].map((i) => Xs(-27.3, 3.2, B(i))), [0, 1, 2, 3, 4].map((i) => Xs(-27.3, 3.2, B(i) - 2.44)))
    // choir
    upper(side(15.1, 29.1, y), wallTop, [Xs(15.1, 29.1, 18.85)], [16.75, 21.15].map((x) => Xs(15.1, 29.1, x)), 8, e < 0 ? [0, 9.6] : [4.4, 14])
    // the long sides of the transept
    for (const [x, k] of [[TX0 - TW, -1], [TX0 + TW, 1]]) {
      const y0 = AY + e * 6.45, y1 = AY + e * TY, lo = Math.min(y0, y1), h = Math.max(y0, y1), f = k > 0 ? wall(x, lo, x, h) : wall(x, h, x, lo), s = (u: number) => (k > 0 ? AY + e * u - lo : h - (AY + e * u))
      upper(f, EDGE - 0.24 + ((RIDGE - EDGE - 0.12) * (TR - TW)) / TR + 0.06, [s(10.98), s(15.6)], [s(8.7), s(13.3)], 0)
      buttress(stone, f, Math.min(s(TY), s(TY - 1.15)), Math.max(s(TY), s(TY - 1.15)), [[0.62, 0], [0.62, 10.9], [0.45, 11.35], [0.45, 18.6], [0.2, 19.1], [0.2, 21.2], [0, 21.25]], 0, !hi)
    }
    // the gable of the transept
    {
      const f = side(TX0 - TW, TX0 + TW, AY + e * TY), c = TW, sl = (RIDGE - EDGE - 0.12) / TR, tp = (s: number) => RIDGE - 0.36 + 0.06 - Math.abs(s - c) * sl, hs: Contour[] = [arcade(f, c, 1.62, 10.98, 12.85), wheel(f, c, 18.1, 3.42, 2.75)]
      if (hi) { hs.push(K.sink(stone, f, K.friezeField(1.4, f.w - 1.4, 9.5, 10.2, 14, { seg: 4, leg: 0.3 }), 0, 0.12)); K.reveal(stone, f, K.roundel(c, 23.2, 0.5, 4), 0, K.roundel(c, 23.2, 0.4, 4), 0.12); K.fill(stone, f, K.roundel(c, 23.2, 0.4, 4), 0.12) }
      K.plate(stone, f, [[0, 0], [f.w, 0], [f.w, tp(f.w)], [c, tp(c)], [0, tp(0)]], hs)
      for (const [a, b] of [[0, 1.2], [f.w - 1.2, f.w]]) buttress(stone, f, a, b, [[0.6, 0], [0.6, 10.9], [0.45, 11.35], [0.45, 18.6], [0.2, 19.1], [0.2, 21.4], [0, 21.45]], 0, !hi)
      { // the plinth, round the buttresses
        const w = TW, L: XY[] = [[w, 16.3], [w, TY - 1.15], [w + 0.62, TY - 1.15], [w + 0.62, TY], [w, TY], [w, TY + 0.6], [w - 1.2, TY + 0.6], [w - 1.2, TY]], Q = [...L, ...L.slice().reverse().map(([x, y]): XY => [-x, y])].map(([x, y]): XY => [TX0 + x, AY + e * y]); plinth(e < 0 ? Q.slice().reverse() : Q, false, PL, false, 0.1)
      }
      const ln = (z: number, o: number) => { K.bar(stone, f, [1.2, z - 0.3], [f.w - 1.2, z - 0.3], 0.24, 0, o); K.bar(lead, f, [1.2, z - 0.06], [f.w - 1.2, z - 0.06], 0.08, 0, o + 0.05) }
      ln(10.86, 0.16); ln(14.5, 0.14)
      if (hi) for (let i = -6; i <= 6; i++) { const x = TX0 + i * 1.12, z = tp(c + i * 1.12) - 0.06, a = AY + e * TY, b = AY + e * 18.95; if (Math.abs(i) > 0) K.block(dark, x - 0.09, x + 0.09, Math.min(a, b), Math.max(a, b), z - 0.26, z + 0.06) }
      if (hi) for (const y1 of [8.8, 11.6, 14.4, 17.2]) for (const k of [-1, 1]) K.block(dark, TX0 + k * (TW + 0.55) - 0.6, TX0 + k * (TW + 0.55) + 0.6, AY + e * y1 - 0.09, AY + e * y1 + 0.09, 20.42, 20.95)
    }

    // ---------------------------------------------------------------------- aisle
    const YA = AY + e * 11.7
    /** An aisle window: seven lobes over a straight light, in a round frame. */
    const lobed = (f: Facet, c: number, z: number, d: number): Contour => {
      if (!hi) return pane(f, K.arch(c, 1.7, z - 1.75, z + 0.1, 4))
      const o = [...K.arch(c, 2.5, z - 0.12, z, 8)]; const i = fan(c, z, 1.24, z - 1.75, 0.66, 0.34, 7, 2)
      const O: Contour = [[c - 0.78, z - 1.95], [c + 0.78, z - 1.95], [c + 0.78, z - 0.75], [c + 1.25, z - 0.75], ...o.slice(2), [c - 1.25, z - 0.75], [c - 0.78, z - 0.75]]
      K.reveal(stone, f, O, d, O, d - 0.16); K.plate(stone, f, O, [i], d - 0.16); K.reveal(stone, f, i, d - 0.16, i, d - 0.45); K.plate(glass, f, i, [], d - 0.45)
      K.bar(dark, f, [c - 0.9, z - 2.12], [c + 0.9, z - 2.12], 0.25, d - 0.1, 0.1)
      for (const h of [-1.2, -0.7]) K.bar(dark, f, [c - 0.62, z + h], [c + 0.62, z + h], 0.05, d - 0.45, d - 0.38, 'e'); K.bar(dark, f, [c + 0.025, z - 1.75], [c + 0.025, z + 0.9], 0.05, d - 0.45, d - 0.38, 'e')
      return O
    }
    {
      const f = side(-27.3, 3.2, YA), hs: Contour[] = [], cs = [0, 1, 2, 3].map((i) => B(i) - 2.44), P = [0, 1, 2, 3].map(B)
      for (let i = 0; i < 5; i++) {
        const a = i ? P[i - 1] : -26.72, b = i < 4 ? P[i] : -2.1, s0 = Math.min(Xs(-27.3, 3.2, a), Xs(-27.3, 3.2, b)) + 0.45, s1 = Math.max(Xs(-27.3, 3.2, a), Xs(-27.3, 3.2, b)) - 0.45, c = i < 4 ? cs[i] : -4.05
        hs.push(...frieze(f, s0, s1, 1.9, 10.55, Math.round((s1 - s0) / 0.95), (d) => [lobed(f, Xs(-27.3, 3.2, c), 8.25, d)], false, 2))
      }
      K.plate(stone, f, K.whole(f, 0, 11.14), hs)
      for (const x of P) buttress(stone, f, Xs(-27.3, 3.2, x) - 0.38, Xs(-27.3, 3.2, x) + 0.38, [[0.36, 0], [0.36, 9.6], [0, 10.1]], 0, !hi)
      if (hi) K.moulding(stone, e < 0 ? [[-26.72, YA], [-2.1, YA]] : [[-2.1, YA], [-26.72, YA]], false, [[0, 10.75], [0.16, 10.85], [0.16, 10.98], [0, 11.02]])
      plinth(e < 0 ? [[-26.72, YA], [-2.1, YA]] : [[-2.1, YA], [-26.72, YA]], false, PL, false, S(0.42, 0.2))
      const a = AY + e * 12.35, b = AY + e * 6.4, R: V3[] = e < 0 ? [[-27.3, a, 11.02], [3.2, a, 11.02], [3.2, b, 14.0], [-27.3, b, 14.0]] : [[3.2, a, 11.02], [-27.3, a, 11.02], [-27.3, b, 14.0], [3.2, b, 14.0]]
      K.roofSlab(tile, R, 0.24)
    }
    // ---------------------------------------------------------------------- the lean-to blocks on either side of the transept
    for (const k of [-1, 1]) {
      const west = e < 0 && k > 0, x0 = k < 0 ? -2.1 : 15.1, x1 = k < 0 ? 3.2 : west ? 23.0 : 20.7, u1 = 16.25, xe = k < 0 ? -3.35 : 22.35, ze = 11.05, xt = k < 0 ? 3.2 : 15.1, zt = k < 0 ? 14.5 : 15.0, zr = (x: number) => ze + ((x - xe) * (zt - ze)) / (xt - xe) - 0.24 + 0.05
      const f = side(x0, x1, AY + e * u1), s = (x: number) => Xs(x0, x1, x), c = k < 0 ? 0.6 : 18.0, xm = west ? 22.3 : x1
      const top: Contour = e < 0 ? [[s(x0), 0], [s(x1), 0], ...(west ? [[s(x1), zr(xm)] as XY] : []), [s(xm), zr(xm)], [s(x0), zr(x0)]] : [[s(x1), 0], [s(x0), 0], [s(x0), zr(x0)], [s(x1), zr(x1)]]
      K.plate(stone, f, top, [lobed(f, s(c), 7.65, 0)])
      if (west) K.block(stone, 21.9, 22.95, AY - u1 + 0.02, AY - u1 + 0.2, 8, 11.07) // its back, where the two roofs leave a gap
      const xo = k < 0 ? x0 : x1
      if (!west) { const g = k < 0 ? wall(xo, Math.max(AY + e * u1, AY + e * 9), xo, Math.min(AY + e * u1, AY + e * 9)) : wall(xo, Math.min(AY + e * u1, AY + e * 9), xo, Math.max(AY + e * u1, AY + e * 9)); K.plate(stone, g, K.whole(g, 0, zr(xo))) }
      const yo = AY + e * u1, yi = AY + e * 9, L: XY[] = k < 0 ? (e < 0 ? [[xo, yi], [xo, yo], [x1, yo]] : [[x1, yo], [xo, yo], [xo, yi]]) : west ? [[x0, yo], [x1, yo]] : [[xo, yi], [xo, yo], [x0, yo]]
      plinth(L)
      const p: XY[] = [[Math.min(xe, xt), AY + e * 6.35], [Math.max(xe, xt), AY + e * 6.35], [Math.max(xe, xt), AY + e * 16.95], [Math.min(xe, xt), AY + e * 16.95]], q = e > 0 ? p : p.slice().reverse()
      K.roofSlab(tile, q.map(([x, y]): V3 => [x, y, zr(x) + 0.19]), 0.24)
      if (hi) for (let x = Math.min(xe, xt) + 0.3; x < Math.max(xe, xt) - 0.5; x += 1.2) { const a = AY + e * u1, b = AY + e * 16.8; K.block(dark, x - 0.08, x + 0.08, Math.min(a, b), Math.max(a, b), zr(x) - 0.28, zr(x) + 0.02) }
    }
    // ---------------------------------------------------------------------- the round chapel in the corner of the choir
    {
      const cx = 22.6, cy = AY + e * 8.7, R = 4.1, n = S(8, 4), P: XY[] = [[20.4, cy + e * R], ...Array.from({ length: n + 1 }, (_, i): XY => { const a = (Math.PI / 2) * (1 - i / n); return [cx + R * Math.cos(a), cy + e * R * Math.sin(a)] }), [cx + R, AY + e * 7.9]], Q = e < 0 ? P : P.slice().reverse()
      const f0 = K.walls(Q, false, true); f0.forEach((f, i) => { const j = e < 0 ? i : f0.length - 1 - i, lit = j === S(4, 2); K.plate(stone, f, K.whole(f, 0, 11.1), lit ? [nest(f, [{ c: K.arch(f.w / 2, S(0.5, 0.6), 6.4, 8.6, S(6, 3)), d: -0.3 }], glass)] : []) })
      K.moulding(stone, Q, false, hi ? [[0, 10.7], [0.16, 10.85], [0.16, 11.1], [0, 11.14]] : [[0, 10.9], [0.16, 11.1], [0, 11.14]], true); plinth(Q, false, PL, true)
      const E = Q.map(([x, y]): V3 => { const a = x - cx, b = y - cy, l = Math.hypot(a, b); return x < cx ? [x, y + e * 0.3, 11.14] : Math.abs(y - AY) < 8 ? [x + 0.3, y, 11.14] : [x + (a / l) * 0.3, y + (b / l) * 0.3, 11.14] })
      { const q: V3 = [27.0, AY + e * 6.3, 11.14]; if (e < 0) E.push(q); else E.unshift(q) } // on to the wall of the choir
      K.coneRoof(lead, E, [20.4, AY + e * 6.3, 13.1], { floor: true })
      if (e < 0) { // the little stair turret beside the sacristy
        const T = K.ngon(25.6, -11.75, 0.95, S(12, 6)); K.walls(T, true, true).forEach((f) => K.plain(stone, f, 0, 14.0)); K.spire(lead, T, 13.95, [25.6, -11.75, 14.95], { over: 0.25, round: hi })
      }
      // the pier under the turret
      const yy = AY + e * 8.35, L: XY[] = e < 0 ? [[25.6, AY - 6], [25.6, yy], [29.2, yy], [29.2, AY - 6]] : [[29.2, AY + 6], [29.2, yy], [25.6, yy], [25.6, AY + 6]]
      K.walls(L).forEach((f, i) => K.plate(stone, f, K.whole(f, 0, 10.9), hi && i === 1 ? [slit(f, 1.8, 6.6, 8.2)] : []));
      ledge(L, false, 10.95, 0.16, 0, false, 0.35); plinth(L)
      const lo = Math.min(yy, AY + e * 6), up = Math.max(yy, AY + e * 6); K.block(lead, 25.55, 29.25, lo - 0.05, up + 0.05, 10.9, 11.3, 0.25, e < 0 ? 's' : 'n')
      if (hi) for (const x of [26.0, 28.8]) post(lead, x, AY + e * 7.95, [[0.34, 11.0], [0, 11.75]])
    }
    // ---------------------------------------------------------------------- the stair turret beside the apse
    {
      const cx = 27.4, cy = AY + e * 6.2, P = K.ngon(cx, cy, 2.12), F = K.walls(P, true)
      F.forEach((f, i) => {
        const away = Math.cos((i * Math.PI) / 4 - (e * Math.PI) / 2) > -0.5, m = f.w / 2
        const sl = !hi || !away ? [] : i % 2 ? [slit(f, m, 13.2, 14.4), slit(f, m, 19.4, 20.6)] : [slit(f, m, 16.3, 17.5)]
        K.plate(stone, f, K.whole(f, 10.8, 23.3), sl)
        if (hi) K.slabFrieze({ frame: stone, slab: tile }, f, 23.95, 25.7, 2, { post: 0.26, rail: 0.26, depth: 0.14 }); else K.plate(stone, f, K.whole(f, 23.95, 25.7), [pane(f, K.rect(0.28, f.w - 0.28, 24.2, 25.45), tile)])
        K.plain(stone, f, 23.3, 23.95)
        patched(f, 25.7, 30.0, [hi ? nest(f, [{ c: K.arch(m, 1.18, 26.95, 28.55, 4), d: -0.16 }, { c: K.arch(m, 0.52, 27.3, 28.35, 3), d: -0.5 }], dark) : pane(f, K.arch(m, 0.7, 27.2, 28.4, 2), dark)], S(0.4, 0.4), i + e * 17 + 90, S(0.28, 0.28), 0, 0.86)
      })
      ledge(P, true, 23.85, 0.16, 0, false, 0.4); ledge(P, true, 25.85, 0.26, 0, false, 0.45)
      K.moulding(stone, P, true, hi ? [[0, 29.35], [0.14, 29.5], [0.14, 29.75], [0.26, 29.95], [0, 30.0]] : [[0, 29.6], [0.26, 29.95], [0, 30.0]])
      K.spire(copper, P, 29.92, [cx, cy, 32.25], { over: 0.62 }); if (hi) post(copper, cx, cy, [[0.1, 32.0], [0.05, 32.4], [0.13, 32.5], [0.04, 32.65], [0.03, 33.2]], 0, S(6, 4))
    }
  }

  // ======================================================================== the apse
  {
    const cx = 29.1, cy = AY, R0 = 6.78, R1 = 6.45, cuts = S(4, 2), n5 = 5, sg = S(8, 4)
    for (let i = 0; i < n5; i++) {
      const a0 = -90 + i * 36, g = K.curve(cx, cy, R0, a0, a0 + 36, cuts), f = K.curve(cx, cy, R1, a0, a0 + 36, cuts), m = g.w / 2, c = f.w / 2
      { // the foot: trefoil arches, open to a window beside the turrets
        const lit = i === 0 || i === 4, blind = (d: number): Contour[] => {
          const o = hi ? clover(m, 2.55, 2.6, 7.85, 0.42, 6) : K.arch(m, 2.4, 2.6, 8.1, 4)
          if (lit) return hi ? [nest(g, [{ c: o, d: d - 0.14 }, { c: K.arch(m, 1.5, 5.2, 8.1, 8), d: d - 0.2 }, { c: K.arch(m, 1.0, 5.6, 8.05, 8), d: d - 0.6, splay: true }], glass, d)] : [win(g, m, 1.1, 5.5, 8.0, { sp: 0.2 })]
          return !hi ? [] : [i === 2 ? nest(g, [{ c: o, d: d - 0.14 }, { c: K.roundel(m, 7.6, 0.72, 14), d: d - 0.45 }], glass, d) : nest(g, [{ c: o, d: d - 0.14 }], stone, d)]
        }
        K.plate(stone, g, K.whole(g, 0, 10.6), frieze(g, 0.36, g.w - 0.36, 2.2, 10.25, 5, blind, false, 3))
      }
      { // the tall windows in their round frames
        const z = 16.15, o = K.arch(c, 3.0, 11.3, z + 0.15, sg), w = K.arch(c, 1.95, 11.35, z + 0.1, sg), v = K.arch(c, 1.38, 11.7, z + 0.05, sg)
        const h = hi ? nest(f, [{ c: o, d: -0.24 }, { c: w, d: -0.3 }, { c: v, d: -0.72, splay: true }], glass) : nest(f, [{ c: K.arch(c, 1.6, 11.6, z + 0.05, 4), d: -0.4 }], glass)
        K.plate(stone, f, K.whole(f, 10.6, 18.35), [h])
        if (hi) {
          for (const q of [-1, 1]) { const s = c + q * 1.38, [x, y] = f.at(s, 0, -0.1), k = f.n(s), t = Math.atan2(k[1], k[0]); K.column(stone, x, y, 11.3, 16.0, 0.12, 6, t) }
          for (let q = 13.0; q < 16.9; q += 1.7) K.bar(dark, f, [c - 0.66, q], [c + 0.66, q], 0.05, -0.72, -0.62, 'e'); for (const q of [-0.33, 0.33]) K.bar(dark, f, [c + q + 0.025, 11.7], [c + q + 0.025, 16.65], 0.05, -0.72, -0.62, 'e')
          for (const [a, b] of [[0, c - 1.24], [c + 1.24, f.w]]) K.bar(stone, f, [a, 16.0], [b, 16.0], 0.26, -0.24, 0.12)
        } else if (i) K.bar(stone, f, [-0.3, 11.3], [0.3, 11.3], 4.9, 0, 0.12)
      }
      // slabs of red stone, then the open gallery
      if (hi) {
        K.slabFrieze({ frame: stone, slab: tile }, f, 18.35, 19.25, 6, { post: 0.2, rail: 0.18, depth: 0.12 })
        K.plate(stone, f, K.whole(f, 19.25, 19.4))
        K.dwarfGallery({ wall: stone, shaft: tile, glass: stone }, f, 19.4, 21.4, 5, { spring: 20.5, s0: 0.19, s1: f.w - 0.19, deep: 0.95, r: 0.095, seg: 4, leg: 0.24, sides: 5 })
      } else {
        K.plate(stone, f, K.whole(f, 18.35, 19.3), [pane(f, K.rect(0.2, f.w - 0.2, 18.55, 19.1), tile)])
        const pit = f.w / 5, h = bent(f, K.rect(0.14, f.w - 0.14, 19.4, 20.85)); K.plate(stone, f, K.whole(f, 19.3, 21.4), [h]); K.reveal(stone, f, h, 0, h, -0.4); K.plate(dark, f, h, [], -0.4)
        for (let k = 1; k < 5; k++) K.bar(stone, f, [k * pit - 0.14, 19.4], [k * pit + 0.14, 19.4], 1.45, -0.4, -0.04, 'e')
      }
    }
    const A = (r: number, n = S(20, 10)) => K.arc(cx, cy, r, -90, 90, n)
    plinth(A(R0), false, PL, true, 0.24); ledge(A(R0), false, 10.62, 0.16, R0 - R1, true, 0.3); if (hi) K.moulding(stone, A(R1), false, [[0, 18.1], [0.14, 18.2], [0.14, 18.36], [0, 18.42]], true); if (hi) K.moulding(lead, A(R1), false, [[0, 19.22], [0.14, 19.26], [0.14, 19.36], [0, 19.42]], true)
    K.moulding(stone, A(R1), false, hi ? [[0, 21.0], [0.14, 21.05], [0.14, 21.25], [0.34, 21.45], [0.34, 21.6], [0, 21.65]] : [[0, 21.0], [0.34, 21.45], [0.34, 21.6], [0, 21.65]], true)
    // its roof: broad flat sides with hips between, a copper gutter round the eaves
    const E = A(7.05, 10).map(([x, y]): V3 => [x, y, 21.62]); K.coneRoof(tile, E, [29.15, cy, RIDGE + 0.12], { floor: true })
    K.tri(tile, [29.1, cy - 7.05, 21.62], [29.1, cy + 7.05, 21.62], [29.1, cy, RIDGE + 0.12]); K.tri(tile, [29.1, cy + 7.05, 21.62], [29.1, cy - 7.05, 21.62], [29.1, cy, RIDGE + 0.12])
    K.moulding(copper, A(7.02), false, [[-0.32, 21.48], [0.12, 21.5], [0.12, 21.64], [-0.35, 21.86]], true)
    if (hi) { for (let i = 0; i <= 5; i++) { const a = ((-90 + i * 36) * Math.PI) / 180, u: V3 = [Math.cos(a), Math.sin(a), 0], p = (r: number, z: number, s: number): V3 => [cx + u[0] * r - u[1] * s, cy + u[1] * r + u[0] * s, z], z = (r: number) => 21.62 + ((RIDGE + 0.12 - 21.62) * (7.05 - r)) / 7.05; const q = [p(6.75, z(6.75) - 0.05, 0.11), p(6.75, z(6.75) + 0.12, 0), p(6.75, z(6.75) - 0.05, -0.11), p(0.2, z(0.2) - 0.05, 0.11), p(0.2, z(0.2) + 0.12, 0), p(0.2, z(0.2) - 0.05, -0.11)]; K.quad(dark, q[1], q[0], q[3], q[4]); K.quad(dark, q[2], q[1], q[4], q[5]); K.tri(dark, q[0], q[1], q[2]) } post(lead, 29.15, cy, [[0.28, 25.0], [0.2, 25.35], [0, 25.6]], 0, 8) }
  }

  // ======================================================================== the sacristy, two storeys under its own gable
  {
    const x0 = 22.9, x1 = 35.15, y0 = -20.42, y1 = -12.4, ym = (y0 + y1) / 2, ev = 10.78, sl = 1.07, tp = 15.0
    const three = (f: Facet, c: number): Contour => { // three oblong lights under a trefoil blind arch
      const L = [-0.68, 0, 0.68].map((q) => K.rect(c + q - 0.25, c + q + 0.25, 6.05, 7.25))
      if (!hi) { const o = K.rect(c - 1.05, c + 1.05, 6.05, 7.3); return nest(f, [{ c: o, d: -0.3 }], glass) }
      const o = clover(c, 2.2, 5.95, 7.35, 0.55, 8); K.reveal(stone, f, o, 0, o, -0.18); K.plate(stone, f, o, L, -0.18); for (const l of L) { K.reveal(stone, f, l, -0.18, l, -0.45); K.fill(glass, f, l, -0.45) } return o
    }
    const two = (f: Facet, c: number): Contour[] => [-0.68, 0.68].map((q) => win(f, c + q, 0.62, 2.6, 4.0, { sp: 0.14 }))
    const long = wall(x0, y0, x1, y0), end = wall(x1, y0, x1, y1), back = wall(x1, y1, x0, y1), head = wall(x0, y1, x0, y0), c = end.w / 2, gable = (f: Facet): Contour => [[0, 5.5], [f.w, 5.5], [f.w, ev], [f.w / 2, tp + 0.07], [0, ev]]
    const lower = (f: Facet, hs: Contour[]) => K.plate(stone, f, K.whole(f, 0, 5.5), hs)
    lower(long, two(long, 6.4)); lower(end, two(end, c)); lower(back, []); lower(head, [])
    K.plate(stone, long, K.whole(long, 5.5, ev), [three(long, 6.4)]); K.plate(stone, back, K.whole(back, 5.5, ev))
    K.plate(stone, end, gable(end), [three(end, c), slit(end, c, 11.3, 13.2, 0, 0.4)]); K.plate(stone, head, gable(head))
    const Q: XY[] = [[x0, y1], [x0, y0], [x1, y0], [x1, y1], [27, y1]]
    ledge(Q, false, 5.62, 0.18, 0, false, 0.4); plinth(Q)
    K.moulding(stone, [[x0, y0], [x1, y0]], false, [[0, 9.9], [0.18, 10.1], [0.18, 10.35], [0, 10.4]]); if (hi) for (const s of [0.05, 3.55, 8.35, long.w - 0.95]) K.bar(stone, long, [s, 5.7], [s + 0.9, 5.7], 4.2, 0, 0.09)
    if (hi) for (const f of [long, end]) for (let s = 1.1; s < f.w - 1; s += 0.62) K.bar(stone, f, [s, 9.72], [s + 0.22, 9.72], 0.3, 0, 0.12)
    if (hi) for (const f of [long, end]) for (const s of [0.05, f.w - 0.95]) K.bar(stone, f, [s, 1.6], [s + 0.9, 1.6], 3.65, 0, 0.09)
    { const g = end; K.bar(lead, g, [-0.1, 10.42], [g.w + 0.1, 10.42], 0.12, 0, 0.26); K.gableCoping(lead, g, c, c + 0.02, 11.33, 15.64, 0.34, 0.3); K.gableCoping(lead, wall(x1 + 0.1, y1, x1 + 0.1, y0), c, c + 0.02, 11.33, 15.64, 0.34, 0.12) }
    K.gableRoof(tile, x0 - 0.65, x1 + 0.2, ym - 4.75, ym + 4.75, tp + 0.02 - sl * 4.75, tp + 0.02, 'x', 0.26)
  }

  return [
    { part: stone, material: finish('tuff', 0xb2a48d) },
    { part: dark, material: finish('basalt-and-openings', 0x686158) },
    { part: tile, material: finish('brown-tile', 0x6b5449) },
    { part: lead, material: finish('lead', 0xa9b0b8) },
    { part: copper, material: finish('green-copper', 0x96ada1) },
    { part: glass, material: PALETTE.window },
  ]
}

if (import.meta.main) {
  for (const [hi, file, maxTris, maxBytes] of [[false, 'cologne-neu-st-heribert.glb', 6450, 246e3], [true, 'cologne-neu-st-heribert.detail.glb', 38000, 1.43e6]] as const) {
    if (process.env.ONLY && (process.env.ONLY === 'detail') !== hi) continue
    const parts = build(hi), size = () => writeGlb('Neu St. Heribert', parts), n = () => parts.reduce((a, p) => a + p.part.triangles, 0), t0 = n(), b0 = size().length
    if (!process.env.OPEN) closeUp(parts, roomFor(t0, maxTris, b0, maxBytes))
    const glb = size(); await Bun.write(new URL(`../models/${file}`, import.meta.url).pathname, glb)
    console.log(file, n(), 'triangles (', t0, 'before closing )', (glb.length / 1000).toFixed(0), 'kB', parts.map((p) => `${p.material.name} ${p.part.triangles}`).join(', '))
  }
}
