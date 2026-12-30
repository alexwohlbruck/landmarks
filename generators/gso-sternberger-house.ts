/**
 * Sigmund Sternberger House, 712 Summit Avenue, Greensboro, North Carolina: an Italian
 * Renaissance villa of 1926 in dark red brick under green barrel tile, by Harry Barton; since
 * 1964 the Sternberger Artists Center. Original procedural geometry, CC0-1.0.
 *
 *   bun generators/gso-sternberger-house.ts
 *
 * Writes the low and the detail model. Frame: bearing 142.6, x along the front to the viewer's
 * right (south-west), y into the house from the main front wall, metres; z is read over the
 * floor of the entry loggia and the model's y = 0 is z = BASE.
 *
 * PLAN: Barton's own floor plans, reproduced with their room sizes in the nomination, scaled on
 *   those sizes (main block 16.3 m, whole front 24.4 m); roofs from NC OneMap orthophotos of
 *   three flights. OSM way/692848651 follows the eaves and agrees; the rear rooms are outside it.
 * HEIGHTS: none published, no lidar. Two photos (S0, S1) were solved together on 49 image points,
 *   residuals mostly under 5 px, with the plan as the scale. Over the loggia floor: belt 4.38, eaves
 *   6.75, ridge 9.5, chimneys 10.25 and 10.5, arches 3.4. Good to about 0.15 m.
 * FACTS (National Register nomination, 1992, GF0366.pdf): seven bays; limestone entry arcade on
 *   Composite columns; five casements with colonettes and medallions over a cast-iron flower
 *   box; belt course; twisted corner colonettes; Venetian arches on the front of both side
 *   porches and the back of the south-west one, an arcade of five columns down its side, all
 *   closed with stucco walls; blind brick arcades; set-back upper wings; three rear dormers
 *   faced in flat tile; a shallow rear pavilion with a back entry under a segmental arch; a frame
 *   solarium of three bays a side; a frame rear porch at the north-east; two lanterns on posts.
 * UNSEEN: the rear and both ends. Their openings follow the plans and the text above, their
 *   heights the front; window sizes there are estimates. The main ridge, dormers and rear roofs
 *   show in the orthophotos; dormer and rear-room heights are estimates.
 * ESTIMATED: depth of the south-west arcade's bays (five columns between the plan's corner piers).
 * LEFT OUT: the two outbuildings; the steps lower down the walk; the lawn sign "Sternberger
 *   Artists Center 712", which stands by the pavement; shrubs; the cartouche with an S over the
 *   back door, which no open photo shows; the tiles' single waves; air conditioners.
 * NIGHT: windows and the three lanterns glow (S0 shows the loggia's lit); no night photo found.
 * METAL: none; the ironwork and gutters are painted.
 *
 * PHOTOS (evidence), commons.wikimedia.org/wiki/File: : Home_of_the_Sternberger_Artists'_Center.JPG (S0),
 *   Rhpotter, CC BY-SA 3.0, 25 September 2012, from the front; Sigmund_Sternberger_House.jpg (S1), Upstateherd,
 *   CC BY-SA 4.0, 10 March 2015, from the front left. Aerials: NC OneMap, free and unrestricted use.
 * LOOK-ONLY: the photograph at the end of the nomination.
 */
import { Kit, type Wall, type XY } from './dur-hill-building'
import { pitched, poly } from './gso-hillside'
import { rect } from './gso-preyer-courthouse'
import { plate, turned } from './gso-woolworth'
import type { Pt } from './lettering'
import type { V3 } from './mesh'
import { finish } from './palette'

const BASE = -1.15, M = 8.16, WX = 12.2, ANCHOR: XY = [0, 3.15]
/** Eaves, their slope, the ridges, and the belt course. */
const E = 6.75, SL = 0.482, BELT = 4.38, REAR = 9.4, PAV = 10.4
const both = (l: number[]) => [...l.map((v) => -v), ...l]

function build(D: boolean) {
  const base = {
    brick: finish('dark-red-brick', 0x82594d), tile: finish('green-tile', 0x9ab5a4), stone: finish('grey-limestone', 0xd8d1c1),
    window: { name: 'window', color: 0x5f6d75, roughness: 0.35 }, dark: finish('green-shutter', 0x59635f), stucco: finish('stucco', 0xc5c2b6),
  }
  const k = new Kit(D ? { ...base, frame: finish('cream-frame', 0xeae5d3), iron: finish('black-iron', 0x4a4f57), lantern: finish('neon-lantern', 0xeadfb8), floor: finish('floor-tile', 0xa06a5c), shade: finish('shaded-brick', 0x724d43), door: finish('door', 0xdcd8cb) } : base, 'brick', D)
  if (!D) Object.assign(k.parts, { frame: k.parts.stone, iron: k.parts.dark, lantern: k.parts.stone, floor: k.parts.brick, shade: k.parts.brick, door: k.parts.stone })
  const P = k.parts, W = (a: XY, b: XY) => k.wall(a, b), N = D ? 12 : 8
  const arc = (c: number, z: number, r: number, from = Math.PI, to = 0, n = N): Pt[] => Array.from({ length: n + 1 }, (_, i): Pt => { const a = from + ((to - from) * i) / n; return [c + r * Math.cos(a), z + r * Math.sin(a)] })

  /** A sash window in its cream frame on a limestone sill, `cols` lights wide, with a rail across at `rail`. */
  const win = (w: Wall, s: number, half: number, z0: number, z1: number, o: { rails?: number[]; cols?: number; sill?: boolean; d?: number } = {}) => {
    const d = o.d ?? 0, g = half - (D ? 0.08 : 0.1), { rails = [(z0 + z1) / 2], cols = 2, sill = true } = o
    if (!D) { w.rect('frame', s - half, s + half, z0, z1, d + 0.025); w.rect('window', s - g, s + g, z0 + 0.1, z1 - 0.1, d + 0.045); return }
    w.block('frame', s - half, s + half, z0, z1, d, d + 0.05); if (sill) w.block('stone', s - half - 0.12, s + half + 0.12, z0 - 0.13, z0, d, d + 0.11, true)
    w.rect('window', s - g, s + g, z0 + 0.08, z1 - 0.08, d + 0.06)
    for (const r of rails) w.rect('frame', s - g, s + g, r - 0.03, r + 0.03, d + 0.075)
    for (let i = 1; i < cols; i++) { const x = s - g + (2 * g * i) / cols; w.rect('frame', x - 0.025, x + 0.025, z0 + 0.08, z1 - 0.08, d + 0.075) }
  }
  const shutter = (w: Wall, a: number, b: number, z0 = 4.4, z1 = 6.0) => { if (D) w.block('dark', a, b, z0, z1, 0, 0.05, true); else w.rect('dark', a, b, z0, z1, 0.03) }
  /** A run of arches on columns in a wall from a to b: brick over them, limestone archivolts and soffits. */
  const arcade = (w: Wall, a: number, b: number, z1: number, cs: number[], r: number, zc: number, ro: number, t: number) => {
    const pts: Pt[] = [[a, 0], [cs[0] - r, 0]]
    for (const c of cs) pts.push(...arc(c, zc, r))
    pts.push([cs.at(-1)! + r, 0], [b, 0], [b, z1], [a, z1]); plate(P.brick, w, pts, 0)
    for (const c of cs) {
      const o = arc(c, zc, ro), i = arc(c, zc, r)
      for (let n = 0; n < N; n++) {
        const [p, q, u, v] = [o[n], o[n + 1], i[n + 1], i[n]], at = (x: Pt, d: number) => w.p(x[0], x[1], d)
        P.stone.quad(at(v, 0.05), at(u, 0.05), at(q, 0.05), at(p, 0.05)); P.stone.quad(at(v, -t), at(u, -t), at(u, 0.05), at(v, 0.05))
        if (D) P.stone.quad(at(p, 0.05), at(q, 0.05), at(q, 0), at(p, 0))
      }
    }
    for (const [s, n] of [[cs[0] - r, 1], [cs.at(-1)! + r, -1]]) { const l = n > 0 ? s - 0.3 : s, q = n > 0 ? s : s + 0.3; w.cross('brick', s, 0, zc, -t, 0, n > 0); w.block('stone', l, q, zc - 0.44, zc - 0.02, 0, 0.07, true) }
    w.level('stone', cs[0] - r, cs.at(-1)! + r, 0, -t, 0)
    for (let i = 0; i < cs.length - 1; i++) column(w, (cs[i] + cs[i + 1]) / 2, zc, -t / 2)
  }
  /** Composite column, `d` in front of the wall's face. */
  const column = (w: Wall, s: number, top: number, d: number) => {
    const [x, y] = w.p(s, 0, d), at = (e: number) => rect(x - e, x + e, y - e, y + e)
    turned(P.stone, [x, y], D ? [[0.17, 0], [0.17, 0.12], [0.125, 0.18], [0.105, top - 0.42], [0.13, top - 0.38], [0.18, top - 0.1]] : [[0.13, 0], [0.12, top - 0.4], [0.2, top - 0.1]], D ? 8 : 6, false)
    k.box(at(0.2), top - 0.1, top, 'stone', 'stone', true)
  }
  /** Venetian opening centred on s, closed with stucco set back in it; the wall from a to b. */
  const venetian = (w: Wall, a: number, b: number, z1: number, s: number) => {
    const o = 1.55, r = 0.73, zc = 2.5, t = 0.22
    plate(P.brick, w, [[a, 0], [s - o, 0], [s - o, 2.3], [s - r, 2.3], ...arc(s, zc, r), [s + r, 2.3], [s + o, 2.3], [s + o, 0], [b, 0], [b, z1], [a, z1]], 0)
    plate(P.stucco, w, [[s - o, 0], [s + o, 0], [s + o, 2.3], [s + r, 2.3], ...arc(s, zc, r, 0, Math.PI), [s - r, 2.3], [s - o, 2.3]], -t)
    w.cross('brick', s - o, 0, 2.3, -t, 0, true); w.cross('brick', s + o, 0, 2.3, -t, 0, false)
    const out = arc(s, zc, 0.96), i = arc(s, zc, r), at = (x: Pt, d: number) => w.p(x[0], x[1], d)
    for (let n = 0; n < N; n++) { P.stone.quad(at(i[n], 0.06), at(i[n + 1], 0.06), at(out[n + 1], 0.06), at(out[n], 0.06)); P.stone.quad(at(i[n], -t), at(i[n + 1], -t), at(i[n + 1], 0.06), at(i[n], 0.06)); if (D) P.stone.quad(at(out[n], 0.06), at(out[n + 1], 0.06), at(out[n + 1], 0), at(out[n], 0)) }
    for (const [l, q] of [[a, s - r], [s + r, b]]) { w.block('stone', l, q, 2.3, 2.56, -t, 0.06, true); if (D) w.block('stone', l, q, 2.48, 2.56, 0.06, 0.12, true) }
    for (const e of [-1, 1]) column(w, s + e * (r + 0.06), 2.3, 0)
    // Limestone cap of the brick corner piers.
    w.block('stone', a, s - o, 2.04, 2.2, 0, 0.05, true); w.block('stone', s + o, b, 2.04, 2.2, 0, 0.05, true)
    win(w, s, 0.54, 0.8, 2.34, { d: -t }); w.level('stone', s - o, s + o, 0, -t, 0)
  }
  /** Blind arcade of small brick arches under the belt. */
  const blind = (w: Wall, a: number, b: number) => {
    if (!D) return
    const n = Math.round((b - a) / 0.41), p = (b - a) / n
    for (let i = 0; i < n; i++) { const c = a + (i + 0.5) * p; plate(P.shade, w, [[c - 0.13, 3.6], [c + 0.13, 3.6], ...arc(c, 3.83, 0.13, 0, Math.PI, 5)], 0.012) }
  }
  const belt = (w: Wall, a = 0, b = w.L, z = BELT) => { if (D) w.block('stone', a, b, z - 0.15, z, 0, 0.08, true); else w.rect('stone', a, b, z - 0.17, z, 0.04) }
  /** The rafters' shaped ends, which show below the gutter: `w` is the wall line, `o` the overhang. */
  const rafters = (w: Wall, a: number, b: number, z: number, o: number) => {
    if (!D) return
    const n = Math.round((b - a) / 0.47)
    for (let i = 0; i <= n; i++) { const s = a + ((b - a) * i) / n; w.rect('frame', s - 0.055, s + 0.055, z - 0.13, z, o); w.level('frame', s - 0.055, s + 0.055, z - 0.13, o - 0.38, o, false); w.cross('frame', s - 0.055, z - 0.13, z, o - 0.38, o, false); w.cross('frame', s + 0.055, z - 0.13, z, o - 0.38, o, true) }
  }
  const gable = (pts: V3[], to: V3 = [0, 0, 1]) => poly(P.tile, pts, to)
  /** Round tiles along a hip or ridge. */
  const roll = (p: V3, q: V3, r = 0.1) => {
    if (!D) return
    const l = Math.hypot(q[0] - p[0], q[1] - p[1]), n = [(-(q[1] - p[1]) / l) * r, ((q[0] - p[0]) / l) * r], at = (c: V3, e: number, u: number): V3 => [c[0] + n[0] * e, c[1] + n[1] * e, c[2] + u]
    for (const e of [-1, 1]) poly(P.tile, [at(p, e * 1.5, -0.03), at(q, e * 1.5, -0.03), at(q, 0, 0.13), at(p, 0, 0.13)], [0, 0, 1])
  }
  const finial = (x: number, y: number, z: number) => { if (D) turned(P.tile, [x, y], [[0.17, z - 0.05], [0.15, z + 0.12], [0.1, z + 0.28], [0.03, z + 0.4]], 6) }

  // ---- Main block. The front wall is cut by the entry arcade.
  const F = W([-M, 0], [M, 0]), f = (x: number) => x + M, L3 = 2.7
  F.rect('brick', 0, F.L, BASE, 0); F.rect('brick', 0, f(-L3), 0, E - 0.15); F.rect('brick', f(L3), F.L, 0, E - 0.15); F.rect('brick', f(-L3), f(L3), 4.2, E - 0.15)
  arcade(F, f(-L3), f(L3), 4.2, [-1.74, 0, 1.74].map(f), 0.68, 2.48, 0.92, 0.36)
  {
    // Loggia: brick walls, a panelled door and two long windows, each under a lunette with a round light.
    const y = 2, a = -2.55, b = 2.55, w = W([a, y], [b, y]); w.rect('brick', 0, w.L, 0, 3.6); W([a, 0.36], [a, y]).rect('brick', 0, y - 0.36, 0, 3.6); W([b, y], [b, 0.36]).rect('brick', 0, y - 0.36, 0, 3.6)
    F.behind('brick', f(a), f(b), 3.16, 3.6, -0.36); w.level('stucco', 0, w.L, 3.6, 0, 2, false); w.level('floor', 0, w.L, 0, 0, 2)
    for (const c of [-1.78, 0, 1.78]) {
      const s = c - a, h = 0.46, z = 2.36
      plate(P.frame, w, [[s - h - 0.08, c ? 0.88 : 0], [s + h + 0.08, c ? 0.88 : 0], ...arc(s, z, h + 0.08, 0, Math.PI, 8)], 0.03)
      plate(P.window, w, [[s - h, z + 0.02], ...arc(s, z + 0.02, h, Math.PI, 0, 8)], 0.045)
      if (D) { const i = arc(s, z + 0.22, 0.2, 0, 2 * Math.PI, 12), o = arc(s, z + 0.22, 0.23, 0, 2 * Math.PI, 12); for (let n = 0; n < 12; n++) P.frame.quad(w.p(...i[n], 0.055), w.p(...o[n], 0.055), w.p(...o[n + 1], 0.055), w.p(...i[n + 1], 0.055)) }
      if (c) { win(w, s, h, 0.9, z - 0.06, { d: 0.02, sill: false }); w.rect('stone', s - h, s + h, 0.1, 0.78, 0.03) }
      else { w.rect('door', s - h, s + h, 0.02, z - 0.08, 0.045); if (D) for (const e of [-0.21, 0.21]) for (const q of [0.18, 0.72, 1.26, 1.78]) { w.rect('stucco', s + e - 0.15, s + e + 0.15, q, q + 0.4, 0.052); w.rect('door', s + e - 0.12, s + e + 0.12, q + 0.03, q + 0.37, 0.058) } }
    }
    if (D) { const q = (r: number) => rect(-r, r, 0.95 - r, 0.95 + r); k.box(q(0.015), 2.95, 3.6, 'iron'); k.box(q(0.12), 2.5, 2.85, 'lantern', 'iron', true); k.box(q(0.16), 2.85, 2.95, 'iron', 'iron', true) }
  }
  belt(F)
  for (const x of both([6.53, 4.3])) {
    win(F, f(x), 0.53, 0.81, 2.88, { rails: [2.33, 1.6] }); win(F, f(x), 0.53, 4.42, 6.03, { sill: false })
    for (const e of [-1, 1]) shutter(F, f(x) + (e > 0 ? 0.53 : -1.0), f(x) + (e > 0 ? 1.0 : -0.53))
    // Soldier courses over the openings.
    if (D) for (const z of [2.9, 6.05]) F.rect('shade', f(x) - 0.62, f(x) + 0.62, z, z + 0.22, 0.01)
  }
  {
    // Five casements between limestone colonettes, medallions over them, and the iron flower box.
    const h = 2.26; F.block('stone', f(-h), f(h), BELT, 6.45, 0, 0.06); F.block('stone', f(-h), f(h), 6.32, 6.45, 0.06, 0.16, true)
    for (let i = 0; i < 5; i++) win(F, f((i - 2) * 0.88), 0.3, 4.42, 6.06, { d: 0.06, cols: 1, sill: false, rails: [4.83, 5.24, 5.65] })
    if (D) for (let i = 0; i < 6; i++) {
      const x = i === 0 ? -h + 0.08 : i === 5 ? h - 0.08 : (i - 2.5) * 0.88
      turned(P.stone, [x, -0.11], [[0.09, 4.4], [0.07, 4.5], [0.06, 5.95], [0.1, 6.07]], 6); plate(P.frame, F, arc(f(x), 6.2, 0.09, 0, 2 * Math.PI, 8).slice(0, 8), 0.09)
    }
    F.block('dark', f(-1.45), f(1.45), 3.94, 4.26, 0, 0.34, true)
  }
  // Twisted limestone colonettes on the upper corners.
  for (const e of [-1, 1]) for (const [x, y, z0, z1] of [[M, 0, BELT, 6.35], [WX, 0.4, 2.56, 3.95]]) { if (D) turned(P.stone, [e * x, y], [[0.12, z0], [0.12, z0 + 0.1], [0.08, z0 + 0.14], [0.08, z1 - 0.22], [0.13, z1 - 0.05], [0.13, z1]], 6); else k.box(rect(e * x - 0.09, e * x + 0.09, y - 0.09, y + 0.09), z0, z1, 'stone', 'stone', true) }
  // Upper side walls between the front and the wings: a shuttered window each side.
  for (const e of [-1, 1]) {
    const w = e < 0 ? W([-M, 3.4], [-M, 0]) : W([M, 0], [M, 3.4]), s = (y: number) => (e < 0 ? 3.4 - y : y)
    w.rect('brick', 0, 3.4, BASE, E - 0.15); belt(w); win(w, s(1.1), 0.42, 4.42, 6.03, { sill: false }); for (const [a, b] of [[0.22, 0.68], [1.52, 1.98]]) shutter(w, Math.min(s(a), s(b)), Math.max(s(a), s(b)))
  }

  // ---- Side wings: a deep lower storey, its roof a terrace in front of the set-back upper one.
  for (const e of [-1, 1]) {
    const lo = rect(Math.min(e * M, e * WX), Math.max(e * M, e * WX), 0.4, 9.1), up = rect(Math.min(e * M, e * WX), Math.max(e * M, e * WX), 3.4, 9), wl = k.ring(lo), wu = k.ring(up)
    const outer = e < 0 ? 3 : 1, C = 10.05, front = wl[0], sf = (x: number) => (e < 0 ? x + WX : x - M)
    for (const i of [0, 2, outer]) { wl[i].rect('brick', 0, wl[i].L, BASE, 0); belt(wl[i]); blind(wl[i], 0.35, wl[i].L - 0.35) }
    venetian(front, 0, front.L, 4.3, sf(e * C))
    if (e > 0) {
      // South-west porch: Venetian arch at the back too, four arches on columns down the side.
      venetian(wl[2], 0, wl[2].L, 4.3, WX - C)
      const w = wl[1], c = [0, 1, 2, 3].map((i) => w.L / 2 + (i - 1.5) * 1.74); arcade(w, 0, w.L, 4.3, c, 0.68, 2.48, 0.92, 0.3)
      w.rect('stucco', c[0] - 0.7, c[3] + 0.7, 0, 3.2, -0.3); for (const s of c) win(w, s, 0.46, 0.8, 2.34, { d: -0.3 })
    } else {
      for (const i of [2, 3]) wl[i].rect('brick', 0, wl[i].L, 0, 4.3)
      const w = wl[3], s = (y: number) => 9.1 - y; w.rect('stucco', s(2.95), s(0.95), 0, 2.3, 0.02); w.block('stone', s(3.2), s(0.7), 2.3, 2.56, 0, 0.06, true); win(w, s(1.95), 0.54, 0.8, 2.2, { d: 0.02 })
      for (const y of [5.4, 7.6]) win(w, s(y), 0.5, 0.95, 2.7)
    }
    k.lid(rect(lo[0][0], lo[1][0], 0.4, 3.5), BELT - 0.06, 'stone')
    for (const i of [0, 2, outer]) wu[i].rect('brick', 0, wu[i].L, 4.3, E - 0.15)
    // Upstairs: closed shutters over the bathroom window, triple sashes to the sleeping porch.
    const bx = sf(e * 9.93); if (D) wu[0].block('frame', bx - 0.52, bx + 0.52, 4.8, 6.08, 0, 0.04); shutter(wu[0], bx - 0.46, bx + 0.46, 4.86, 6.03)
    const o = wu[outer], so = (y: number) => (e < 0 ? 9 - y : y - 3.4)
    win(o, so(4.6), 0.42, 4.75, 6.03); shutter(o, so(4.6) - 0.88, so(4.6) - 0.42, 4.75); if (e > 0) shutter(o, so(4.6) + 0.42, so(4.6) + 0.88, 4.75)
    win(o, so(7.4), 1.2, 4.75, 6.03, { cols: 3 }); win(wu[2], 2.02, 1.2, 4.75, 6.03, { cols: 3 })
    rafters(wu[0], 0, wu[0].L, E - 0.17, 0.9); rafters(o, 0, o.L, E - 0.17, 0.9); rafters(wu[2], 0, wu[2].L, E - 0.17, 0.9)
  }

  // Ends of the main side walls behind the wings, and the front's rain pipes.
  for (const e of [-1, 1]) (e < 0 ? W([-M, REAR], [-M, 9]) : W([M, 9], [M, REAR])).rect('brick', 0, REAR - 9, BASE, E - 0.15)
  if (D) for (const x of [-7.86, 7.86]) F.block('iron', f(x) - 0.05, f(x) + 0.05, -0.02, E - 0.3, 0, 0.1)

  // ---- Rear: main wall, the shallow pavilion with its arched back entry.
  const B = W([M, REAR], [-M, REAR]), G = W([3, PAV], [-4.8, PAV]), gs = (x: number) => 3 - x, bs = (x: number) => M - x
  B.rect('brick', 0, bs(3), BASE, E - 0.15); B.rect('brick', bs(-4.8), B.L, BASE, E - 0.15); G.rect('brick', 0, G.L, BASE, E - 0.6)
  W([3, REAR], [3, PAV]).rect('brick', 0, 1, BASE, E - 0.3); W([-4.8, PAV], [-4.8, REAR]).rect('brick', 0, 1, BASE, E - 0.3)
  belt(B, 0, bs(3)); belt(B, bs(-4.8), B.L); belt(G)
  win(B, bs(6), 0.95, 4.75, 6.03, { cols: 4 }); win(B, bs(-6.4), 0.95, 4.75, 6.03, { cols: 4 }); win(B, bs(-6.4), 0.95, 0.95, 2.88, { cols: 4 })
  win(G, gs(-3.9), 0.5, 3.0, 4.1); win(G, gs(-1.7), 0.4, 4.75, 5.95); win(G, gs(1.4), 0.5, 4.75, 5.95); win(G, gs(1.2), 1.1, 0.95, 2.88, { cols: 4 }); win(G, gs(-3.9), 0.4, 0.95, 2.4)
  plate(P.shade, G, [[gs(-0.95), 0], [gs(-2.55), 0], ...arc(gs(-1.75), 1.45, 1.13, Math.PI * 0.25, Math.PI * 0.75, 6)], 0.015); G.rect('door', gs(-1.35), gs(-2.2), 0, 2.1, 0.03)

  // ---- Roofs, all hipped at one slope.
  const O = 1, X0 = M + O, ry = (REAR + O - O) / 2, run = ry + O, RZ = E + SL * run
  const main = W([0, 0], [1, 0]), hip = [run, run] as [number, number]
  pitched(k, main, { s: [-X0, X0], d: [O, -(REAR + O)], z: [E, E], ridge: [-ry, RZ], hip, t: 0.17 }, 'tile', 'dark', 'stucco')
  const R0: V3 = [-X0 + run, ry, RZ], R1: V3 = [X0 - run, ry, RZ]
  roll(R0, R1); for (const y of [-O, REAR + O]) { roll([-X0, y, E], R0); roll([X0, y, E], R1) }
  finial(R0[0], ry, RZ); finial(R1[0], ry, RZ)
  // The slope runs on over the pavilion.
  {
    const z = E - SL, a = -5.4, b = 3.6, y0 = REAR + O, y1 = PAV + O, q: V3[] = [[a, y0, E], [b, y0, E], [b, y1, z], [a, y1, z]]
    gable(q); poly(P.stucco, q.map(([x, y, h]): V3 => [x, y, h - 0.17]), [0, 0, -1]); W([b, y1], [a, y1]).rect('dark', 0, b - a, z - 0.17, z)
    for (const [x, n] of [[a, -1], [b, 1]]) poly(P.dark, [[x, y0, E], [x, y1, z], [x, y1, z - 0.17], [x, y0, E - 0.17]], [n, 0, 0])
  }
  for (const e of [-1, 1]) {
    const y0 = 2.45, y1 = 9.95, m = (y0 + y1) / 2, h = m - y0, x = e * (WX + 0.95), z = E + SL * h, a: V3 = [x, y0, E], b: V3 = [x, y1, E], r: V3 = [x - e * h, m, z], v = X0 - h, t: V3 = [e * v, m, z], c: V3 = [e * X0, y0, E], d: V3 = [e * X0, y1, E]
    gable([a, c, t, r]); gable([b, d, t, r]); gable([a, b, r]); poly(P.stucco, [a, b, d, c].map(([p, q, u]): V3 => [p, q, u - 0.17]), [0, 0, -1])
    for (const [p, q, n] of [[a, c, [0, -1, 0]], [b, d, [0, 1, 0]], [a, b, [e, 0, 0]]] as [V3, V3, V3][]) poly(P.dark, [p, q, [q[0], q[1], q[2] - 0.17], [p[0], p[1], p[2] - 0.17]], n)
    roll(a, r); roll(b, r); roll(r, t); finial(r[0], m, z)
  }
  rafters(F, 0, F.L, E - 0.17, 0.95); rafters(B, 0, B.L, E - 0.17, 0.95)
  for (const e of [-1, 1]) rafters(e < 0 ? W([-M, 2.4], [-M, 0]) : W([M, 0], [M, 2.4]), 0, 2.4, E - 0.17, 0.95)
  // Three hipped dormers on the rear slope, faced in tile.
  for (const x of [1.9, -1, -3.9]) {
    const y = PAV - 0.4, w = W([x + 0.72, y], [x - 0.72, y]), zb = E + SL * (REAR + O - y), z = 8.02, o = 0.22, rz = z + 0.52, back = (q: number) => REAR + O - (q - E) / SL
    w.rect('tile', 0, 1.44, zb, z); if (D) win(w, 0.72, 0.52, zb + 0.18, z - 0.12, { sill: false }); else w.rect('window', 0.2, 1.24, zb + 0.18, z - 0.12, 0.03)
    for (const e of [-1, 1]) poly(P.tile, [[x + e * 0.72, y, zb], [x + e * 0.72, y, z], [x + e * 0.72, back(z), z]], [e, 0, 0])
    const f0: V3 = [x + 0.72 + o, y + o, z], f1: V3 = [x - 0.72 - o, y + o, z], rf: V3 = [x, y - 0.75, rz], rb: V3 = [x, back(rz), rz], b0: V3 = [f0[0], back(z), z], b1: V3 = [f1[0], back(z), z]
    gable([f0, f1, rf]); gable([f0, rf, rb, b0]); gable([f1, rf, rb, b1]); W([f0[0], y + o], [f1[0], y + o]).rect('dark', 0, 1.88, z - 0.1, z)
    for (const [p, q, e] of [[f0, b0, 1], [f1, b1, -1]] as [V3, V3, number][]) poly(P.dark, [p, q, [q[0], q[1], z - 0.1], [p[0], p[1], z - 0.1]], [e, 0, 0])
    poly(P.frame, [f0, f1, b1, b0].map(([p, q]): V3 => [p, q, z - 0.1]), [0, 0, -1])
  }
  // Chimneys: a gabled front step under a tent of tiles, a taller stack behind.
  for (const e of [-1, 1]) {
    const c = e * 8.13, h = 0.34, at = (g: number, a: number, b: number) => rect(c - h - g, c + h + g, a, b)
    k.box(at(0, 2.5, 3.9), 6.6, 9.1, 'brick'); if (D) k.course(at(0, 2.5, 3.9), [[0, 8.98], [0.06, 9.1]], 'brick')
    k.box(at(0.06, 2.45, 3.95), 9.1, 9.75, 'brick', 'brick', true); k.box(at(0.06, 3.25, 3.95), 9.75, 10.36, 'brick'); k.box(at(D ? 0.14 : 0.1, 3.18, 4.02), 10.36, 10.48, 'stone', 'stone', true)
    const w = W([c - h - 0.06, 2.45], [c + h + 0.06, 2.45]), n = 2 * h + 0.12; plate(P.brick, w, [[0, 9.75], [n, 9.75], [n / 2, 10.12]], 0)
    pitched(k, W([c, 0], [c, 1]), { s: [2.36, 3.25], d: [h + 0.17, -h - 0.17], z: [9.7, 9.7], ridge: [0, 10.2], open: [false, true], t: 0.08 }, 'tile', 'tile', 'tile')
    if (D) { plate(P.shade, w, [[n / 2 - 0.15, 9.25], [n / 2 + 0.15, 9.25], ...arc(n / 2, 9.62, 0.15, 0, Math.PI, 5)], 0.012); for (const [p, q] of [[W([c + h + 0.06, 2.45], [c + h + 0.06, 3.95]), 0.38], [W([c - h - 0.06, 3.95], [c - h - 0.06, 2.45]), 1.12]] as [Wall, number][]) plate(P.iron, p, [[q - 0.09, 9.25], [q + 0.09, 9.25], ...arc(q, 9.6, 0.09, 0, Math.PI, 5)], 0.015) }
  }

  // ---- Rear rooms: the glazed solarium and the kitchen porch, each under a hipped tile roof.
  for (const [x0, x1, y0, y1, glazed] of [[3, 7.5, REAR, 13.4, 1], [-11.2, -7.8, 9.1, 11.5, 0]]) {
    const z = 2.75, r = rect(x0, x1, y0, y1), w = k.ring(r), o = 0.45, half = (y1 - y0 + o) / 2 + 0.2
    for (const i of [1, 2, 3]) {
      const v = w[i]; v.rect('brick', 0, v.L, BASE, 0); v.rect(glazed ? 'frame' : 'stucco', 0, v.L, 0, z)
      if (glazed) for (let j = 0; j < 3; j++) { const c = (v.L * (j + 0.5)) / 3; v.rect('window', c - v.L / 6 + 0.16, c + v.L / 6 - 0.16, 0.9, 2.5, 0.02); if (D) { v.rect('frame', c - 0.03, c + 0.03, 0.9, 2.5, 0.035); v.rect('frame', c - v.L / 6 + 0.16, c + v.L / 6 - 0.16, 2.02, 2.08, 0.035); v.rect('stucco', c - v.L / 6 + 0.2, c + v.L / 6 - 0.2, 0.2, 0.72, 0.012) } }
      else { for (const s of [0, v.L - 0.3]) v.rect('frame', s, s + 0.3, 0, z, 0.03); if (i === 2) v.rect('door', v.L / 2 - 1.1, v.L / 2 - 0.2, 0, 2.1, 0.03) }
    }
    const hx = Math.min(half, (x1 - x0) / 2 + o - 0.05), top = z + (glazed ? 1.0 : 0.85), A: V3[] = [[x0 - o, y0, z], [x0 - o, y1 + o, z], [x1 + o, y1 + o, z], [x1 + o, y0, z]], p: V3 = [x0 - o + hx, y1 + o - hx, top], q: V3 = [x1 + o - hx, y1 + o - hx, top], pb: V3 = [p[0], y0, top], qb: V3 = [q[0], y0, top]
    gable([A[1], A[2], q, p]); gable([A[0], A[1], p, pb]); gable([A[2], A[3], qb, q]); gable([p, q, qb, pb])
    poly(P.frame, A.map(([a, b, c]): V3 => [a, b, c - 0.14]), [0, 0, -1]); for (const [a, b, n] of [[A[0], A[1], [-1, 0, 0]], [A[1], A[2], [0, 1, 0]], [A[2], A[3], [1, 0, 0]]] as [V3, V3, V3][]) poly(P.dark, [a, b, [b[0], b[1], z - 0.14], [a[0], a[1], z - 0.14]], n)
    roll(A[1], p); roll(A[2], q)
  }

  // ---- The tiled terrace along the front, with two steps, and the lantern posts by the walk.
  { const t = rect(-11.6, 11.6, -3.5, 0.4); k.ring(t).forEach((w, i) => { if (i !== 2) w.rect('brick', 0, w.L, BASE, -0.08) }); k.lid(t, -0.08, 'floor'); k.box(rect(-1.9, 1.9, -3.9, -3.5), BASE, -0.23, 'brick') }
  if (D) for (const e of [-1, 1]) {
    const x = e * 1.74, y = -6, q = (cx: number, r: number, cy = y) => rect(cx - r, cx + r, cy - r, cy + r), lx = x + (e < 0 ? 0.66 : -0.66)
    k.box(q(x, 0.045), BASE, 3.2, 'iron'); turned(P.iron, [x, y], [[0.03, 3.2], [0.08, 3.27], [0.03, 3.35]], 6); k.box(rect(Math.min(x, lx), Math.max(x, lx), y - 0.025, y + 0.025), 3.05, 3.1, 'iron', 'iron', true)
    k.box(q(lx, 0.02), 2.86, 3.05, 'iron'); k.box(q(lx, 0.11), 2.5, 2.76, 'lantern', 'iron', true); k.box(q(lx, 0.15), 2.76, 2.86, 'iron', 'iron', true)
  }

  for (const p of new Set(Object.values(P))) for (let i = 1; i < p.pos.length; i += 3) { p.pos[i] -= BASE; p.pos[i - 1] -= ANCHOR[0]; p.pos[i + 1] += ANCHOR[1] }
  return k
}

if (import.meta.main) for (const d of [false, true]) await build(d).write('gso-sternberger-house', `gso-sternberger-house${d ? '.detail' : ''}.glb`, 0, 0)
