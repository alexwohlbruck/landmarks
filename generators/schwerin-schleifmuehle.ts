/**
 * Schleifmühle, Schwerin (schwerin-schleifmuehle)
 *
 * The small half-timbered watermill on the Faulen-See-Graben at the south
 * end of the Schlossgarten, Schleifmühlenweg 1: a former stone-grinding
 * and polishing mill, now a working technical museum. Original procedural
 * geometry, CC0-1.0.
 *   bun generators/schwerin-schleifmuehle.ts
 * Writes models/schwerin-schleifmuehle.glb (Low) and
 * models/schwerin-schleifmuehle.detail.glb (High).
 *
 * Features
 * 1. The mill house: a steep gabled block with its gable to the west, over
 *    the stream: red brick nogging in a dark oak frame (posts, rails at each
 *    floor, corner braces), small-paned windows in three rows on the west
 *    gable, a fieldstone base.
 * 2. The lower east part with its own east-west ridge set north of the mill
 *    house's, a long shallow south slope to Schleifmühlenweg and a steep
 *    north slope to the garden; a big shuttered window on the garden side.
 * 3. The undershot water wheel, about 4.2 m across, in front of the west
 *    gable: two rims, buckets on a closed sole, clasp arms, the axle into
 *    the house, all on a timber trestle with braces and a bearing block.
 * 4. The leat: a wooden trough from the road to the wheel, with the sluice
 *    gate (posts, the operator's bench, gate board, rack), the plank
 *    footbridge with its railing at the road; plank sides and X-braced
 *    trestle bays in High.
 * 5. Brown clay-tile roofs with dark bargeboards; a chimney on the east
 *    part.
 *
 * Sources
 * - OSM, (c) OpenStreetMap contributors, ODbL: way/96786998 (building=
 *   civic, "Schleifmühle", Q2238882) and its parts way/219026084 (the mill
 *   block, man_made=watermill) and way/219026085 (the east part); plan
 *   from these, squared to the frame (bearing 354).
 * - (c) GeoBasis-DE/M-V: DOM1 surface model and DGM1 bare earth (WCS
 *   https://www.geodaten-mv.de/dienste/dom_wcs, .../dgm_wcs) for the ridge
 *   and eave heights and the ground; 20 cm orthophoto (WMS
 *   https://www.geodaten-mv.de/dienste/adv_dop) for the roof plan and the
 *   wheel and leat west of the house.
 * - Map terrain: Mapterhorn via tools/terrain.ts.
 * - Published: https://de.wikipedia.org/wiki/Schleifmühle_Schwerin
 * - Photos (Wikimedia Commons), opened and compared:
 *   "2023 Schleifmühle (1)", "(2)", "(3)", Klaus Bärwinkel, CC BY-SA 4.0 (west gable with the wheel; from the road, south-west; the wheel and pond)
 *     https://commons.wikimedia.org/wiki/File:2023_Schleifmühle_(1).jpg
 *   "Museum Schleifmühle Schwerin", Redeemer, CC BY-SA 4.0 (2024; west gable)
 *     https://commons.wikimedia.org/wiki/File:Museum_Schleifmühle_Schwerin.jpg
 *   "Schwerin -Schleifmühle- 2017 by-RaBoe 001", "036", "056", Ra Boe, CC BY-SA 3.0 de (west gable; the leat and sluice; the garden side from the north-east)
 *     https://commons.wikimedia.org/wiki/File:Schwerin_-Schleifmühle-_2017_by-RaBoe_056.jpg
 *   "Schleifmühle Schwerin (1)" and "(2)", Thomas Kohler, CC BY-SA 2.0 (2011; west gable in sun)
 *     https://commons.wikimedia.org/wiki/File:Schleifmühle_Schwerin_(1).jpg
 *   "Schwerin Schleifmühle Wasserrad 2012-09-29 023", Niteshift, CC BY-SA 3.0 (the wheel)
 *     https://commons.wikimedia.org/wiki/File:Schwerin_Schleifmühle_Wasserrad_2012-09-29_023.JPG
 * - Look-only: none.
 *
 * Numbers
 * - Model z = 0 at 37.89 m, 0.3 m under the lowest map ground under the
 *   model (the stream bed at the wheel, 38.19 m).
 * - Measured (DOM): mill house ridge 48.7 m (z 10.8), eaves about 44.7 m
 *   (z 6.8, with the gable photos); east part ridge 47.4 m (z 9.5) about
 *   3.6 m north of the mill house's, eaves about 42.7 m (z 4.8) both sides.
 *   Ground: road 1.8, garden 1.3, stream bank 0.6, stream bed 0.3 (model z).
 * - From the photos (scaled by the gable's 8.75 m): window rows on the west
 *   gable (2.75-3.85, 5.75-6.6, 8.05-8.85), the wheel (radius 2.1, axle
 *   2.7, centre 0.8 m north of the gable's middle), the trestle deck (2.0).
 * - Estimated: the east gable (not photographed: one door, two windows and
 *   a gable window drawn), the south wall of the east part, the frame
 *   layout away from the west gable (regular posts about 1.25 m apart), the
 *   leat's length and the sluice.
 * - Simplified: the newer orange-tiled patch of the east roof next to the
 *   mill house (garden side) has the same tile colour as the rest (six
 *   materials used); the weathered grey-brown of the north slopes is not
 *   told apart; the brick steps beside the wheel are left out; no lettering,
 *   no gutters in Low; the stream itself is not drawn.
 * - Colours from the 2023 photos: brick 0x9c4b3a, oak 0x4a382d, clay tiles
 *   0x7b6259, weathered wheel 0x857f76, granite 0x8d8a83.
 * - Night: the windows glow; no floodlight (none photographed).
 * - Elevation 0.
 */

import { Part, type V3 } from './mesh'
import { PALETTE, finish } from './palette'
import { makeKit, writeModel, face, poly, type XY, type Face } from './schwerin-staatstheater'

// ----- plan and heights (model frame: x east, y north, z up) -----
const M = { x0: -5.12, x1: -0.66, y0: -4.55, y1: 4.2 } // the mill house
const M_R = (M.y0 + M.y1) / 2 // its ridge line
const M_EAVE = 6.8, M_RIDGE = 10.8
const E = { x0: -0.66, x1: 5.45, y0: -4.55, y1: 7.27 } // the east part
const E_R = 3.4, E_EAVE = 4.8, E_RIDGE = 9.5
const TH = 0.16 // roof slab
const OV = 0.4, VERGE = 0.35 // eaves and verge overhangs
// ground at the walls
const G_ROAD = 1.8, G_GARDEN = 1.3, G_BANK = 0.6, G_EAST = 1.5
// the wheel
const XW = -6.75, YW = 0.8, ZW = 2.7, RW = 2.1, HALF_W = 0.42
const TROUGH = { x0: -7.6, x1: -5.35, y0: -6.2, yF: -1.45, y1: 3.6, floor: 0.45, flume: 1.15 }
const DECK = 2.0

type Op = { s: number; w: number; h0: number; h1: number; door?: boolean; shutters?: boolean }
type Prof = XY[] // (s, top) points, increasing s

const topAt = (p: Prof, s: number) => {
  for (let i = 0; i < p.length - 1; i++) {
    const [a, za] = p[i], [b, zb] = p[i + 1]
    if (s <= b + 1e-9) return za + ((zb - za) * (s - a)) / Math.max(b - a, 1e-9)
  }
  return p[p.length - 1][1]
}
/** s ranges (within the profile) where the top lies at least z. */
function spanAbove(p: Prof, z: number): [number, number][] {
  const out: [number, number][] = []
  let start: number | null = p[0][1] >= z ? p[0][0] : null
  for (let i = 0; i < p.length - 1; i++) {
    const [a, za] = p[i], [b, zb] = p[i + 1]
    if ((za - z) * (zb - z) < 0) {
      const sc = a + ((z - za) * (b - a)) / (zb - za)
      if (start === null) start = sc
      else { out.push([start, sc]); start = null }
    }
  }
  if (start !== null) out.push([start, p[p.length - 1][0]])
  return out.filter(([a, b]: [number, number]) => b - a > 0.05)
}

export function buildMill(detail: boolean) {
  const K = makeKit(detail)
  const brick = new Part(), timber = new Part(), roof = new Part(), win = new Part(), wood = new Part(), stone = new Part()
  const W = 0.2, D = 0.07 // frame members: width, proud
  const R = 0.12 // window reveal depth

  // ----- a wall with rectangular openings, under a piecewise linear top -----
  function wallFace(F: Face, prof: Prof, ops: Op[], bot = 0) {
    const s0 = prof[0][0], s1 = prof[prof.length - 1][0]
    const cuts = new Set<number>([s0, s1, ...prof.map((p: XY) => p[0])])
    for (const o of ops) { cuts.add(o.s - o.w / 2); cuts.add(o.s + o.w / 2) }
    const xs = [...cuts].filter((s: number) => s >= s0 - 1e-9 && s <= s1 + 1e-9).sort((a: number, b: number) => a - b)
    for (let i = 0; i < xs.length - 1; i++) {
      const a = xs[i], b = xs[i + 1]
      if (b - a < 1e-6) continue
      const inCol = ops.filter((o: Op) => o.s - o.w / 2 <= a + 1e-6 && o.s + o.w / 2 >= b - 1e-6).sort((p: Op, q: Op) => p.h0 - q.h0)
      let z = bot
      for (const o of inCol) {
        if (o.h0 > z + 1e-6) poly(brick, [F.P(a, z), F.P(b, z), F.P(b, o.h0), F.P(a, o.h0)], F.N)
        z = o.h1
      }
      const ta = topAt(prof, a), tb = topAt(prof, b)
      const pts: V3[] = [F.P(a, z), F.P(b, z)]
      if (tb > z + 1e-6) pts.push(F.P(b, tb))
      if (ta > z + 1e-6) pts.push(F.P(a, ta))
      if (pts.length >= 3) poly(brick, pts, F.N)
    }
    for (const o of ops) opening(F, o)
  }
  /** Reveals, pane or door leaf, bars and shutters of one opening. */
  function opening(F: Face, o: Op) {
    const a = o.s - o.w / 2, b = o.s + o.w / 2, T: V3 = [F.t[0], F.t[1], 0]
    poly(brick, [F.P(a, o.h0, 0), F.P(a, o.h1, 0), F.P(a, o.h1, -R), F.P(a, o.h0, -R)], T)
    poly(brick, [F.P(b, o.h0, 0), F.P(b, o.h1, 0), F.P(b, o.h1, -R), F.P(b, o.h0, -R)], [-T[0], -T[1], 0])
    poly(o.door ? brick : timber, [F.P(a, o.h0, 0), F.P(b, o.h0, 0), F.P(b, o.h0, -R), F.P(a, o.h0, -R)], [0, 0, 1])
    poly(timber, [F.P(a, o.h1, 0), F.P(b, o.h1, 0), F.P(b, o.h1, -R), F.P(a, o.h1, -R)], [0, 0, -1])
    if (o.door) {
      poly(timber, [F.P(a, o.h0, -R), F.P(b, o.h0, -R), F.P(b, o.h1, -R), F.P(a, o.h1, -R)], F.N)
      if (detail) {
        // ledges and a brace on the board door
        const lw = 0.12, dd: [number, number] = [-R, -R + 0.05]
        for (const f of [0.15, 0.82]) K.fbox(timber, F, a + 0.06, b - 0.06, o.h0 + (o.h1 - o.h0) * f, o.h0 + (o.h1 - o.h0) * f + lw, dd[0], dd[1], 'k')
        const z0 = o.h0 + (o.h1 - o.h0) * 0.15 + lw, z1 = o.h0 + (o.h1 - o.h0) * 0.82
        poly(timber, [F.P(a + 0.08, z0, dd[1]), F.P(a + 0.08 + lw, z0, dd[1]), F.P(b - 0.08, z1, dd[1]), F.P(b - 0.08 - lw, z1, dd[1])], F.N)
      }
      // a stone step at the sill
      K.fbox(stone, F, a - 0.25, b + 0.25, 0, o.h0, 0, 0.45, 'k')
    } else {
      poly(win, [F.P(a, o.h0, -R), F.P(b, o.h0, -R), F.P(b, o.h1, -R), F.P(a, o.h1, -R)], F.N)
      if (detail) K.fbox(timber, F, a - 0.08, b + 0.08, o.h0 - 0.09, o.h0, 0, 0.16, 'k') // sill board
      if (detail) {
        // the casement frame
        const fw = 0.07
        poly(timber, [F.P(a, o.h0, -0.06), F.P(b, o.h0, -0.06), F.P(b, o.h0 + fw, -0.06), F.P(a, o.h0 + fw, -0.06)], F.N)
        poly(timber, [F.P(a, o.h1 - fw, -0.06), F.P(b, o.h1 - fw, -0.06), F.P(b, o.h1, -0.06), F.P(a, o.h1, -0.06)], F.N)
        poly(timber, [F.P(a, o.h0 + fw, -0.06), F.P(a + fw, o.h0 + fw, -0.06), F.P(a + fw, o.h1 - fw, -0.06), F.P(a, o.h1 - fw, -0.06)], F.N)
        poly(timber, [F.P(b - fw, o.h0 + fw, -0.06), F.P(b, o.h0 + fw, -0.06), F.P(b, o.h1 - fw, -0.06), F.P(b - fw, o.h1 - fw, -0.06)], F.N)
        // small panes: a mullion and two glazing bars
        const bw = 0.045
        poly(timber, [F.P(o.s - bw, o.h0, -0.06), F.P(o.s + bw, o.h0, -0.06), F.P(o.s + bw, o.h1, -0.06), F.P(o.s - bw, o.h1, -0.06)], F.N)
        for (const f of [1 / 3, 2 / 3]) {
          const h = o.h0 + (o.h1 - o.h0) * f
          poly(timber, [F.P(a, h - bw / 2, -0.06), F.P(o.s - bw, h - bw / 2, -0.06), F.P(o.s - bw, h + bw / 2, -0.06), F.P(a, h + bw / 2, -0.06)], F.N)
          poly(timber, [F.P(o.s + bw, h - bw / 2, -0.06), F.P(b, h - bw / 2, -0.06), F.P(b, h + bw / 2, -0.06), F.P(o.s + bw, h + bw / 2, -0.06)], F.N)
        }
      }
      if (o.shutters) {
        // open board shutters, beside the jamb posts
        const sw = o.w / 2
        K.fbox(timber, F, a - W - sw - 0.02, a - W - 0.02, o.h0, o.h1, 0, 0.15, 'kb')
        K.fbox(timber, F, b + W + 0.02, b + W + sw + 0.02, o.h0, o.h1, 0, 0.15, 'kb')
      }
    }
  }

  // ----- the oak frame on one wall -----
  function frame(F: Face, prof: Prof, ops: Op[], rails: number[], bot: number, o: { pitch?: number; corners?: [boolean, boolean]; braces?: boolean } = {}) {
    const s0 = prof[0][0], s1 = prof[prof.length - 1][0], pitch = o.pitch ?? 1.25
    const [c0, c1] = o.corners ?? [true, true]
    const blocked = (a: number, b: number, z0: number, z1: number) => ops.some((q: Op) => q.s - q.w / 2 - 0.02 < b && q.s + q.w / 2 + 0.02 > a && q.h0 - 0.02 < z1 && q.h1 + 0.02 > z0)
    // a vertical member from bot to the top, broken at openings
    const post = (a: number, b: number) => {
      const top = Math.min(topAt(prof, Math.max(a, s0)), topAt(prof, Math.min(b, s1))) - 0.02
      const cutsZ = ops.filter((q: Op) => q.s - q.w / 2 < b && q.s + q.w / 2 > a).map((q: Op): [number, number] => [q.h0, q.h1]).sort((p: [number, number], q: [number, number]) => p[0] - q[0])
      let z = bot
      for (const [h0, h1] of cutsZ) {
        if (h0 > z + 0.05) K.fbox(timber, F, a, b, z, Math.min(h0, top), 0, D, 'k')
        z = Math.max(z, h1)
      }
      if (top > z + 0.05) K.fbox(timber, F, a, b, z, top, 0, D, 'k')
    }
    const posts: number[] = []
    if (c0) { post(s0 - D, s0 + W); posts.push(s0 + W / 2) } else posts.push(s0)
    if (c1) { post(s1 - W, s1 + D); posts.push(s1 - W / 2) } else posts.push(s1)
    // jamb posts beside every opening
    for (const q of ops) for (const p of [q.s - q.w / 2 - W / 2, q.s + q.w / 2 + W / 2]) {
      if (p - W / 2 < s0 + W || p + W / 2 > s1 - W) continue
      if (posts.some((x: number) => Math.abs(x - p) < W)) continue
      if (blocked(p - W / 2, p + W / 2, bot, 99) && ops.some((r: Op) => r !== q && r.s - r.w / 2 < p + W / 2 && r.s + r.w / 2 > p - W / 2)) continue
      post(p - W / 2, p + W / 2); posts.push(p)
    }
    const n = Math.max(1, Math.round((s1 - s0) / pitch))
    for (let i = 1; i < n; i++) {
      const p = s0 + ((s1 - s0) * i) / n
      if (posts.some((x: number) => Math.abs(x - p) < 0.45)) continue
      if (ops.some((q: Op) => q.s - q.w / 2 - 0.12 < p + W / 2 && q.s + q.w / 2 + 0.12 > p - W / 2)) continue
      post(p - W / 2, p + W / 2); posts.push(p)
    }
    posts.sort((a: number, b: number) => a - b)
    // rails, broken at openings and ending under the roof
    const zs = [...rails].sort((a: number, b: number) => a - b)
    for (const z of zs) {
      for (const [a0, b0] of spanAbove(prof, z + W / 2 + 0.05)) {
        let a = Math.max(a0, s0 - (c0 ? D : 0)), b = Math.min(b0, s1 + (c1 ? D : 0))
        const cut = ops.filter((q: Op) => q.h0 - 0.02 < z + W / 2 && q.h1 + 0.02 > z - W / 2).map((q: Op): [number, number] => [q.s - q.w / 2, q.s + q.w / 2]).sort((p: [number, number], q: [number, number]) => p[0] - q[0])
        for (const [ca, cb] of cut) {
          if (cb < a || ca > b) continue
          if (ca > a + 0.05) K.fbox(timber, F, a, ca, z - W / 2, z + W / 2, 0, D, 'k')
          a = Math.max(a, cb)
        }
        if (b > a + 0.05) K.fbox(timber, F, a, b, z - W / 2, z + W / 2, 0, D, 'k')
      }
    }
    // braces in the outer bays, from the corner foot up and in
    if (o.braces !== false && posts.length >= 2) {
      const bands = [bot, ...zs].sort((a: number, b: number) => a - b)
      for (const [pa, pb, dir] of [[posts[0], posts[1], 1], [posts[posts.length - 2], posts[posts.length - 1], -1]] as [number, number, number][]) {
        const a = pa + W / 2, b = pb - W / 2
        if (b - a < 0.6) continue
        for (let k = 0; k < bands.length - 1; k++) {
          const z0 = bands[k] + W / 2, z1 = bands[k + 1] - W / 2
          if (z1 - z0 < 0.6 || z1 > Math.min(topAt(prof, a), topAt(prof, b)) - 0.2) continue
          if (blocked(a, b, z0, z1)) continue
          const w = W * 0.8
          const [sa, sb] = dir > 0 ? [a, b] : [b, a]
          const q: V3[] = [F.P(sa, z0, D), F.P(sa + dir * w * 1.2, z0, D), F.P(sb, z1, D), F.P(sb - dir * w * 1.2, z1, D)]
          poly(timber, q, F.N)
          if (detail) {
            poly(timber, [F.P(sa, z0, 0), F.P(sb - dir * w * 1.2, z1, 0), F.P(sb - dir * w * 1.2, z1, D), F.P(sa, z0, D)], [0, 0, 1])
            poly(timber, [F.P(sa + dir * w * 1.2, z0, 0), F.P(sb, z1, 0), F.P(sb, z1, D), F.P(sa + dir * w * 1.2, z0, D)], [0, 0, -1])
          }
        }
      }
    }
  }

  // ----- a gabled roof slab, ridge along x -----
  function roofX(x0: number, x1: number, y0: number, y1: number, yR: number, eave: number, ridge: number, ovW: number, ovE: number) {
    const xa = x0 - ovW, xb = x1 + ovE
    const kS = (ridge - eave) / (yR - y0), kN = (ridge - eave) / (y1 - yR)
    const ys = y0 - OV, zs = eave - OV * kS, yn = y1 + OV, zn = eave - OV * kN
    for (const [ye, ze] of [[ys, zs], [yn, zn]] as [number, number][]) {
      const outY = ye < yR ? -1 : 1
      const n: V3 = [0, outY * (ridge - ze), Math.abs(yR - ye)]
      if (!detail) poly(roof, [[xa, ye, ze], [xb, ye, ze], [xb, yR, ridge], [xa, yR, ridge]], n)
      else {
        // tile courses: each course a plate tilted a little steeper, its lower edge 4 cm proud
        const run = Math.abs(yR - ye), rise = ridge - ze, L = Math.hypot(run, rise), nc = Math.max(4, Math.round(L / 0.34))
        const nl = Math.hypot(n[1], n[2]), up: [number, number] = [n[1] / nl, n[2] / nl]
        const at = (u: number, lift: number): [number, number] => [ye + ((yR - ye) * u) / L + up[0] * lift, ze + (rise * u) / L + up[1] * lift]
        for (let i = 0; i < nc; i++) {
          const u0 = (L * i) / nc, u1 = (L * (i + 1)) / nc
          const [y0a, z0a] = at(u0, 0.04), [y1a, z1a] = at(u1, 0), [y0b, z0b] = at(u0, 0)
          poly(roof, [[xa, y0a, z0a], [xb, y0a, z0a], [xb, y1a, z1a], [xa, y1a, z1a]], n)
          // the course's butt edge
          poly(roof, [[xa, y0b, z0b], [xb, y0b, z0b], [xb, y0a, z0a], [xa, y0a, z0a]], [0, outY, 0])
        }
        // the verge ends of the courses
        for (const [x, sx] of [[xa, -1], [xb, 1]] as [number, number][]) {
          for (let i = 0; i < nc; i++) {
            const u0 = (L * i) / nc, u1 = (L * (i + 1)) / nc
            const [y0a, z0a] = at(u0, 0.04), [y1a, z1a] = at(u1, 0), [y0b, z0b] = at(u0, 0)
            poly(roof, [[x, y0b, z0b], [x, y0a, z0a], [x, y1a, z1a]], [sx, 0, 0])
          }
        }
        // rafter tails under the overhang
        const nr = Math.max(2, Math.round((xb - xa) / 0.9))
        for (let i = 0; i <= nr; i++) {
          const x = xa + 0.12 + ((xb - xa - 0.24) * i) / nr
          const yw = ye < yR ? ye + OV : ye - OV, zw = ze + (OV * rise) / run
          const yA = ye < yR ? ye + 0.05 : yw, yB = ye < yR ? yw : ye - 0.05
          const zA = (y: number) => ze - TH + ((zw - ze) * Math.abs(y - ye)) / OV
          poly(timber, [[x - 0.06, yA, zA(yA) - 0.14], [x - 0.06, yB, zA(yB) - 0.14], [x - 0.06, yB, zA(yB)], [x - 0.06, yA, zA(yA)]], [-1, 0, 0])
          poly(timber, [[x + 0.06, yA, zA(yA) - 0.14], [x + 0.06, yB, zA(yB) - 0.14], [x + 0.06, yB, zA(yB)], [x + 0.06, yA, zA(yA)]], [1, 0, 0])
          poly(timber, [[x - 0.06, yA, zA(yA) - 0.14], [x + 0.06, yA, zA(yA) - 0.14], [x + 0.06, yB, zA(yB) - 0.14], [x - 0.06, yB, zA(yB) - 0.14]], [0, 0, -1])
          const ye2 = ye < yR ? yA : yB
          poly(timber, [[x - 0.06, ye2, zA(ye2) - 0.14], [x + 0.06, ye2, zA(ye2) - 0.14], [x + 0.06, ye2, zA(ye2)], [x - 0.06, ye2, zA(ye2)]], [0, outY, 0])
        }
      }
      poly(timber, [[xa, ye, ze - TH], [xb, ye, ze - TH], [xb, yR, ridge - TH], [xa, yR, ridge - TH]], [0, -n[1], -n[2]])
      // eaves fascia and the verges (bargeboards)
      poly(timber, [[xa, ye, ze - TH], [xb, ye, ze - TH], [xb, ye, ze], [xa, ye, ze]], [0, outY, 0])
      poly(timber, [[xa, ye, ze - TH], [xa, ye, ze], [xa, yR, ridge], [xa, yR, ridge - TH]], [-1, 0, 0])
      poly(timber, [[xb, ye, ze - TH], [xb, ye, ze], [xb, yR, ridge], [xb, yR, ridge - TH]], [1, 0, 0])
    }
    // ridge tiles
    K.box(roof, xa - 0.06, xb + 0.06, yR - 0.13, yR + 0.13, ridge - 0.12, ridge + 0.1, 'b')
    if (detail) {
      // gutters on the eaves
      for (const [ye, ze, sgn] of [[ys, zs, -1], [yn, zn, 1]] as [number, number, number][]) {
        const ya = sgn < 0 ? ye - 0.16 : ye, yb = sgn < 0 ? ye : ye + 0.16
        K.box(stone, xa, xb, ya, yb, ze - TH - 0.14, ze - TH + 0.02, '')
      }
    }
    return { kS, kN }
  }

  // ===== the mill house =====
  const Lm = M.y1 - M.y0
  const mW = face([M.x0, M.y1], [M.x0, M.y0]) // west gable, s = y1 - y
  const mS = face([M.x0, M.y0], [M.x1, M.y0]) // south, s = x - x0
  const mN = face([M.x1, M.y1], [M.x0, M.y1]) // north, s = x1 - x
  const mE = face([M.x1, M.y0], [M.x1, M.y1]) // east gable (mostly inside the east part)
  const gableM: Prof = [[0, M_EAVE - TH], [Lm / 2, M_RIDGE - TH], [Lm, M_EAVE - TH]]
  const flat = (L: number, z: number): Prof => [[0, z], [L, z]]
  const opsMW: Op[] = [
    { s: M.y1 + 2.6, w: 1.1, h0: 2.75, h1: 3.85, shutters: true }, // ground floor, south of the wheel
    { s: 3.45, w: 1.05, h0: 5.75, h1: 6.55 },
    { s: 6.7, w: 1.05, h0: 5.75, h1: 6.55 },
    { s: 3.45, w: 0.95, h0: 8.05, h1: 8.85 },
    { s: 5.55, w: 0.95, h0: 8.05, h1: 8.85 },
  ]
  const opsMS: Op[] = [
    { s: 1.0, w: 0.75, h0: 5.55, h1: 6.45 },
    { s: 2.7, w: 0.75, h0: 5.55, h1: 6.45 },
    { s: 1.2, w: 0.9, h0: 3.0, h1: 4.0 },
    { s: 3.45, w: 1.0, h0: G_ROAD + 0.15, h1: G_ROAD + 2.25, door: true },
  ]
  const opsMN: Op[] = [
    { s: 1.35, w: 0.9, h0: G_GARDEN + 0.3, h1: G_GARDEN + 2.3, door: true },
    { s: 2.75, w: 0.9, h0: 5.25, h1: 6.25 },
    { s: 3.6, w: 0.75, h0: 2.9, h1: 3.7 },
  ]
  wallFace(mW, gableM, opsMW)
  wallFace(mS, flat(mS.L, M_EAVE - TH), opsMS)
  wallFace(mN, flat(mN.L, M_EAVE - TH), opsMN)
  wallFace(mE, gableM, [])
  frame(mW, gableM, opsMW, [1.7, 2.55, 4.05, 5.5, 6.75, 7.85, 9.1], 1.6)
  frame(mS, flat(mS.L, M_EAVE - TH), opsMS, [2.2, 4.25, 5.35, 6.4], 2.1, { corners: [true, false] })
  frame(mN, flat(mN.L, M_EAVE - TH), opsMN, [1.7, 4.0, 5.05, 6.4], 1.6, { corners: [false, true] })
  roofX(M.x0, M.x1, M.y0, M.y1, M_R, M_EAVE, M_RIDGE, VERGE, 0)

  // ===== the east part =====
  const eS = face([E.x0, E.y0], [E.x1, E.y0]) // s = x - x0
  const eE = face([E.x1, E.y0], [E.x1, E.y1]) // east gable, s = y - y0
  const eN = face([E.x1, E.y1], [E.x0, E.y1]) // s = x1 - x
  const eW = face([E.x0, E.y1], [E.x0, E.y0]) // west gable, s = y1 - y; only its north end and top are outside
  const Le = E.y1 - E.y0
  const gableEE: Prof = [[0, E_EAVE - TH], [E_R - E.y0, E_RIDGE - TH], [Le, E_EAVE - TH]]
  const gableEW: Prof = [[0, E_EAVE - TH], [E.y1 - E_R, E_RIDGE - TH], [Le, E_EAVE - TH]]
  const opsES: Op[] = [
    { s: 1.6, w: 0.8, h0: 2.9, h1: 3.9 },
    { s: 4.4, w: 0.8, h0: 2.9, h1: 3.9 },
  ]
  const opsEE: Op[] = [
    { s: 2.5, w: 0.9, h0: 2.5, h1: 3.6 },
    { s: 5.6, w: 1.0, h0: G_EAST + 0.15, h1: G_EAST + 2.2, door: true },
    { s: 9.6, w: 0.9, h0: 2.5, h1: 3.6 },
    { s: E_R - E.y0, w: 0.8, h0: 6.0, h1: 6.8 },
  ]
  const opsEN: Op[] = [
    { s: 2.25, w: 1.9, h0: 2.3, h1: 3.6, shutters: true },
    { s: 4.9, w: 0.6, h0: 2.9, h1: 3.7 },
  ]
  wallFace(eS, flat(eS.L, E_EAVE - TH), opsES)
  wallFace(eE, gableEE, opsEE)
  wallFace(eN, flat(eN.L, E_EAVE - TH), opsEN)
  wallFace(eW, gableEW, [])
  frame(eS, flat(eS.L, E_EAVE - TH), opsES, [2.2, 3.45, 4.4], 2.1, { corners: [false, true] })
  frame(eE, gableEE, opsEE, [1.8, 3.8, 4.4, 6.1, 7.6], 1.7)
  frame(eN, flat(eN.L, E_EAVE - TH), opsEN, [1.7, 3.8, 4.4], 1.6)
  // the west gable's free end north of the mill house
  const eWfree: Prof = [[0, E_EAVE - TH], [E.y1 - M.y1, E_EAVE - TH + (E.y1 - M.y1) * ((E_RIDGE - E_EAVE) / (E.y1 - E_R))]]
  frame(eW, eWfree, [], [1.7, 3.8, 4.4], 1.6, { corners: [true, false], braces: false })
  roofX(E.x0, E.x1, E.y0, E.y1, E_R, E_EAVE, E_RIDGE, 0, VERGE)
  // the chimney
  K.box(brick, 0.5, 1.05, E_R - 0.28, E_R + 0.28, E_RIDGE - 1.0, E_RIDGE + 0.85, 'b')
  K.box(timber, 0.44, 1.11, E_R - 0.34, E_R + 0.34, E_RIDGE + 0.85, E_RIDGE + 0.97, '')

  // ===== the base: fieldstone and brick plinth, broken at doors =====
  const SOC = 0.13
  const socle = (F: Face, z: number, ops: Op[], e0 = SOC, e1 = SOC) => {
    let a = -e0
    const doors = ops.filter((o: Op) => o.door).sort((p: Op, q: Op) => p.s - q.s)
    for (const d of doors) {
      if (d.s - d.w / 2 - 0.25 > a) K.fbox(stone, F, a, d.s - d.w / 2 - 0.25, 0, z, 0, SOC, 'kb')
      a = d.s + d.w / 2 + 0.25
    }
    if (F.L + e1 > a) K.fbox(stone, F, a, F.L + e1, 0, z, 0, SOC, 'kb')
  }
  socle(mW, 1.2, opsMW)
  socle(mS, 2.1, opsMS, SOC, 0)
  socle(mN, 1.6, opsMN, 0, SOC)
  socle(eS, 2.1, opsES, 0, SOC)
  socle(eE, 1.7, opsEE)
  socle(eN, 1.6, opsEN, SOC, 0)
  K.fbox(stone, eW, -SOC, E.y1 - M.y1, 0, 1.6, 0, SOC, 'kb')

  // ===== the water wheel (axle along x) =====
  const P = (x: number, a: number, r: number): V3 => [x, YW + r * Math.cos(a), ZW + r * Math.sin(a)]
  const NR = detail ? 36 : 14
  const rimIn = RW - 0.48 // the shrouds close the buckets' ends
  for (const xr of [XW - HALF_W, XW + HALF_W]) {
    const xa = xr - 0.06, xb = xr + 0.06
    for (let i = 0; i < NR; i++) {
      const a0 = (2 * Math.PI * i) / NR, a1 = (2 * Math.PI * (i + 1)) / NR, am = (a0 + a1) / 2
      const out: V3 = [0, Math.cos(am), Math.sin(am)]
      poly(wood, [P(xa, a0, RW), P(xb, a0, RW), P(xb, a1, RW), P(xa, a1, RW)], out)
      poly(wood, [P(xa, a0, rimIn), P(xb, a0, rimIn), P(xb, a1, rimIn), P(xa, a1, rimIn)], [0, -out[1], -out[2]])
      poly(wood, [P(xa, a0, rimIn), P(xa, a0, RW), P(xa, a1, RW), P(xa, a1, rimIn)], [-1, 0, 0])
      poly(wood, [P(xb, a0, rimIn), P(xb, a0, RW), P(xb, a1, RW), P(xb, a1, rimIn)], [1, 0, 0])
    }
  }
  // the sole: a closed drum inside the buckets
  const sole = RW - 0.48
  for (let i = 0; i < NR; i++) {
    const a0 = (2 * Math.PI * i) / NR, a1 = (2 * Math.PI * (i + 1)) / NR, am = (a0 + a1) / 2
    poly(wood, [P(XW - HALF_W + 0.06, a0, sole), P(XW + HALF_W - 0.06, a0, sole), P(XW + HALF_W - 0.06, a1, sole), P(XW - HALF_W + 0.06, a1, sole)], [0, Math.cos(am), Math.sin(am)])
    poly(wood, [P(XW - HALF_W + 0.06, a0, sole), P(XW + HALF_W - 0.06, a0, sole), P(XW + HALF_W - 0.06, a1, sole), P(XW - HALF_W + 0.06, a1, sole)], [0, -Math.cos(am), -Math.sin(am)])
  }
  // buckets: boards from the sole to the rim
  const NB = detail ? 48 : 16
  const RB = RW * Math.cos(Math.PI / NR) - 0.02 // inside the rim's chords
  for (let i = 0; i < NB; i++) {
    const a = (2 * Math.PI * (i + 0.5)) / NB, da = 0.025 / RW
    const xa = XW - HALF_W + 0.06, xb = XW + HALF_W - 0.06
    const lead: V3 = [0, -Math.sin(a), Math.cos(a)]
    poly(wood, [P(xa, a + da, sole), P(xb, a + da, sole), P(xb, a + da, RB), P(xa, a + da, RB)], lead)
    poly(wood, [P(xa, a - da, sole), P(xb, a - da, sole), P(xb, a - da, RB), P(xa, a - da, RB)], [0, -lead[1], -lead[2]])
    poly(wood, [P(xa, a - da, RB), P(xb, a - da, RB), P(xb, a + da, RB), P(xa, a + da, RB)], [0, Math.cos(a), Math.sin(a)])
    if (detail) {
      // the bucket's back board, leaning from the rim's edge down to the sole
      const ab = a - (2 * Math.PI) / NB * 0.75, rb = sole + 0.04
      const pa = (r: number, t: number, x: number): V3 => P(x, t, r)
      const nrm = (sg: number): V3 => {
        const p0 = [YW + RB * Math.cos(a), ZW + RB * Math.sin(a)], p1 = [YW + rb * Math.cos(ab), ZW + rb * Math.sin(ab)]
        const d = [p1[0] - p0[0], p1[1] - p0[1]]
        return [0, -d[1] * sg, d[0] * sg]
      }
      poly(wood, [pa(RB, a - da, xa), pa(RB, a - da, xb), pa(rb, ab, xb), pa(rb, ab, xa)], nrm(1))
      poly(wood, [pa(RB - 0.06, a - da, xa), pa(RB - 0.06, a - da, xb), pa(rb + 0.05, ab + 0.02, xb), pa(rb + 0.05, ab + 0.02, xa)], nrm(-1))
    }
  }
  // clasp arms: four beams on each side, round a square hub
  const beam = (x0: number, x1: number, p: XY, q: XY, w: number) => {
    const d: XY = [q[0] - p[0], q[1] - p[1]], L = Math.hypot(d[0], d[1]), n: XY = [-d[1] / L * w / 2, d[0] / L * w / 2]
    const c = (u: XY, s: number, x: number): V3 => [x, u[0] + n[0] * s, u[1] + n[1] * s]
    poly(wood, [c(p, 1, x0), c(q, 1, x0), c(q, 1, x1), c(p, 1, x1)], [0, n[0], n[1]])
    poly(wood, [c(p, -1, x0), c(q, -1, x0), c(q, -1, x1), c(p, -1, x1)], [0, -n[0], -n[1]])
    poly(wood, [c(p, 1, x0), c(q, 1, x0), c(q, -1, x0), c(p, -1, x0)], [-1, 0, 0])
    poly(wood, [c(p, 1, x1), c(q, 1, x1), c(q, -1, x1), c(p, -1, x1)], [1, 0, 0])
    if (detail) {
      poly(wood, [c(p, 1, x0), c(p, -1, x0), c(p, -1, x1), c(p, 1, x1)], [0, -d[0], -d[1]])
      poly(wood, [c(q, 1, x0), c(q, -1, x0), c(q, -1, x1), c(q, 1, x1)], [0, d[0], d[1]])
    }
  }
  const arm = sole - 0.05, off = 0.32, th0 = 0.5
  for (const xr of [XW - HALF_W, XW + HALF_W]) {
    for (const base of [th0, th0 + Math.PI / 2]) {
      for (const sg of [-1, 1]) {
        const t: XY = [Math.cos(base), Math.sin(base)], nn: XY = [-t[1], t[0]], h = Math.sqrt(arm * arm - off * off)
        const p: XY = [YW + nn[0] * off * sg - t[0] * h, ZW + nn[1] * off * sg - t[1] * h]
        const q: XY = [YW + nn[0] * off * sg + t[0] * h, ZW + nn[1] * off * sg + t[1] * h]
        beam(xr - 0.075 + (base > th0 ? 0.0 : 0.0), xr + 0.075, p, q, 0.14)
      }
    }
  }
  // the axle, from the trestle's bearing into the house
  const AX = 8
  for (let i = 0; i < AX; i++) {
    const a0 = (2 * Math.PI * i) / AX, a1 = (2 * Math.PI * (i + 1)) / AX, am = (a0 + a1) / 2, r = 0.16
    poly(wood, [P(TROUGH.x0 - 0.05, a0, r), P(M.x0, a0, r), P(M.x0, a1, r), P(TROUGH.x0 - 0.05, a1, r)], [0, Math.cos(am), Math.sin(am)])
  }
  poly(wood, Array.from({ length: AX }, (_: unknown, i: number): V3 => P(TROUGH.x0 - 0.05, (2 * Math.PI * i) / AX, 0.16)), [-1, 0, 0])
  if (detail) {
    // iron bands on the axle, either side of the wheel and at the wall
    for (const xb of [XW - 0.75, XW + 0.62, M.x0 - 0.35]) {
      const r0 = 0.16, r1 = 0.2, xa = xb - 0.04, xe = xb + 0.04
      for (let i = 0; i < AX; i++) {
        const a0 = (2 * Math.PI * i) / AX, a1 = (2 * Math.PI * (i + 1)) / AX, am = (a0 + a1) / 2
        poly(timber, [P(xa, a0, r1), P(xe, a0, r1), P(xe, a1, r1), P(xa, a1, r1)], [0, Math.cos(am), Math.sin(am)])
        poly(timber, [P(xa, a0, r0), P(xa, a0, r1), P(xa, a1, r1), P(xa, a1, r0)], [-1, 0, 0])
        poly(timber, [P(xe, a1, r0), P(xe, a1, r1), P(xe, a0, r1), P(xe, a0, r0)], [1, 0, 0])
      }
    }
    // wedges where the clasp arms cross, on both faces
    for (const xr of [XW - HALF_W, XW + HALF_W]) for (const sx of [-1, 1]) {
      const xf = xr + sx * 0.075
      for (const [u, v] of [[1, 1], [1, -1], [-1, 1], [-1, -1]]) {
        const ca = Math.cos(th0), sa = Math.sin(th0)
        const yy = YW + 0.32 * (u * ca - v * sa) * 1, zz = ZW + 0.32 * (u * sa + v * ca)
        K.box(wood, Math.min(xf, xf + sx * 0.08), Math.max(xf, xf + sx * 0.08), yy - 0.07, yy + 0.07, zz - 0.07, zz + 0.07, '')
      }
    }
  }

  // ===== the trough (leat) and the trestle =====
  const T = TROUGH
  // boards along y between x0..x1 (thickness), stacked from z0 to z1 with small gaps (High), or one plank (Low)
  const boards = (x0: number, x1: number, y0: number, y1: number, z0: number, z1: number, n: number) => {
    if (!detail) { K.box(wood, x0, x1, y0, y1, z0, z1, ''); return }
    const g = 0.035, h = (z1 - z0 - g * (n - 1)) / n
    for (let k = 0; k < n; k++) K.box(wood, x0, x1, y0, y1, z0 + k * (h + g), z0 + k * (h + g) + h, '')
  }
  // the tailrace trough under the wheel: plank sides on a plank floor
  K.box(wood, T.x0, T.x1, T.yF, T.y1, T.floor - 0.12, T.floor, '')
  boards(T.x0, T.x0 + 0.08, T.yF, T.y1, T.floor, 1.05, 3)
  boards(T.x1 - 0.08, T.x1, T.yF, T.y1, T.floor, 1.05, 3)
  for (const y of [T.yF + 0.1, 1.0, T.y1 - 0.1]) for (const [x, w] of [[T.x0 - 0.12, 0.12], [T.x1, 0.07]] as [number, number][]) K.box(wood, x, x + w, y - 0.07, y + 0.07, 0, 1.1, 'b')
  // the raised flume from the sluice to the wheel's breast, on posts
  K.box(wood, T.x0, T.x1, T.y0, T.yF, T.flume - 0.15, T.flume, '')
  boards(T.x0, T.x0 + 0.08, T.y0, T.yF, T.flume, T.flume + 0.6, 3)
  boards(T.x1 - 0.08, T.x1, T.y0, T.yF, T.flume, T.flume + 0.6, 3)
  for (const [xa, xb] of [[T.x0 - 0.1, T.x0], [T.x1, T.x1 + 0.07]] as [number, number][]) for (const y of [-4.2, -2.6]) K.box(wood, xa, xb, y - 0.06, y + 0.06, T.flume - 0.15, T.flume + 0.65, 'b')
  for (const y of [-4.3, -2.4]) for (const x of [T.x0 + 0.08, T.x1 - 0.22]) K.box(wood, x, x + 0.14, y - 0.07, y + 0.07, 0, T.flume - 0.15, 't')
  // trestle: posts on both sides, beams at the deck, cross beams, braces
  const postYs = [-2.4, -0.2, 1.9, 3.5]
  const xo = T.x0 - 0.32, xi = T.x1 + 0.0
  for (const y of postYs) {
    K.box(wood, xo, xo + 0.14, y - 0.07, y + 0.07, 0, DECK, 'b')
    K.box(wood, xi, xi + 0.07, y - 0.09, y + 0.09, 0, DECK, 'b')
  }
  K.box(wood, xo - 0.04, xo + 0.16, postYs[0] - 0.3, postYs[3] + 0.3, DECK, DECK + 0.24, '') // outer deck beam
  K.box(wood, xi - 0.08, xi + 0.07, postYs[0] - 0.3, postYs[3] + 0.3, DECK, DECK + 0.24, '')
  for (const y of [postYs[0], postYs[3]]) K.box(wood, xo, M.x0 - SOC, y - 0.11, y + 0.11, DECK + 0.24, DECK + 0.44, '')
  if (detail) {
    // a middle rail on both sides and the deck's boards over the cross beams
    K.box(wood, xo - 0.04, xo + 0.2, postYs[0] - 0.1, postYs[3] + 0.1, 1.3, 1.42, '')
    for (const y of [postYs[0], postYs[3]]) for (let k = 0; k < 5; k++) {
      const x = xo + 0.02 + k * 0.24
      if (x + 0.2 > T.x0 + 0.95) break
      K.box(wood, x, x + 0.2, y - 0.28, y + 0.28, DECK + 0.44, DECK + 0.49, '')
    }
    // the hub
    K.box(wood, XW - 0.4, XW + 0.4, YW - 0.3, YW + 0.3, ZW - 0.3, ZW + 0.3, '')
  }
  // diagonal braces on the outer side (X between the posts)
  const brace = (x: number, ya: number, za: number, yb: number, zb: number) => beam(x - 0.04, x + 0.04, [ya, za], [yb, zb], 0.09)
  if (!detail) {
    brace(xo - 0.07, postYs[0] + 0.1, 0.3, postYs[1] - 0.1, DECK - 0.05)
    brace(xo - 0.07, postYs[2] + 0.1, DECK - 0.05, postYs[3] - 0.1, 0.3)
  } else {
    // an X in every bay, on the outer and the inner side
    for (const x of [xo - 0.07]) for (let k = 0; k < postYs.length - 1; k++) {
      const ya = postYs[k] + 0.1, yb = postYs[k + 1] - 0.1
      brace(x, ya, 0.3, yb, DECK - 0.05)
      brace(x + (x < XW ? -0.1 : 0.1), yb, 0.3, ya, DECK - 0.05)
    }
  }
  // the bearing block on the outer beam
  K.box(wood, xo - 0.12, xo + 0.3, YW - 0.35, YW + 0.35, DECK + 0.24, ZW + 0.3, 'b')

  // ===== the sluice and the footbridge at the road =====
  const yG = -5.6
  for (const x of [T.x0 - 0.05, T.x1 - 0.15]) K.box(wood, x, x + 0.2, yG - 0.1, yG + 0.1, 0, DECK + 0.75, 'b')
  K.box(wood, T.x0 - 0.1, T.x1 + 0.1, yG - 0.12, yG + 0.12, DECK + 0.75, DECK + 0.95, '') // the gate's bench
  K.box(wood, T.x0 + 0.15, T.x1 - 0.15, yG - 0.04, yG + 0.04, T.flume, T.flume + 0.75, '') // gate board
  K.box(timber, (T.x0 + T.x1) / 2 - 0.05, (T.x0 + T.x1) / 2 + 0.05, yG - 0.05, yG + 0.05, T.flume + 0.75, DECK + 0.75, 'tb') // rack
  // footbridge deck from the road
  const B0 = -6.45, B1 = -4.75
  if (!detail) K.box(wood, T.x0 - 0.3, M.x0 - SOC, B0, B1, DECK - 0.14, DECK, '')
  else {
    for (const x of [T.x0 - 0.25, M.x0 - SOC - 0.2]) K.box(wood, x, x + 0.16, B0, B1, DECK - 0.3, DECK - 0.08, '')
    const nb = 11, g = 0.02, w = (B1 - B0 - g * (nb - 1)) / nb
    for (let k = 0; k < nb; k++) K.box(wood, T.x0 - 0.3, M.x0 - SOC, B0 + k * (w + g), B0 + k * (w + g) + w, DECK - 0.08, DECK, '')
  }
  for (const [x, y] of [[T.x0 - 0.25, B0 + 0.05], [T.x0 - 0.25, B1 - 0.05], [T.x0 - 0.25, (B0 + B1) / 2]] as [number, number][]) K.box(wood, x - 0.05, x + 0.05, y - 0.05, y + 0.05, DECK, DECK + 0.95, 'tb')
  K.box(wood, T.x0 - 0.32, T.x0 - 0.18, B0, B1, DECK + 0.95, DECK + 1.03, '')
  if (detail) K.box(wood, T.x0 - 0.3, T.x0 - 0.2, B0, B1, DECK + 0.45, DECK + 0.52, '')

  // detail: downpipes from the gutters at the corners
  if (detail) {
    const kM = (M_RIDGE - M_EAVE) / (M_R - M.y0), kE = (E_RIDGE - E_EAVE) / (E.y1 - E_R)
    const pipes: [number, number, number][] = [
      [M.x1 - 0.3, M.y0 - OV - 0.08, M_EAVE - OV * kM],
      [M.x1 - 0.3, M.y1 + OV + 0.08, M_EAVE - OV * kM],
      [E.x0 + 0.4, E.y1 + OV + 0.08, E_EAVE - OV * kE],
    ]
    for (const [x, y, ze] of pipes) K.box(stone, x - 0.05, x + 0.05, y - 0.05, y + 0.05, 0, ze - TH - 0.14, 't')
  }
  return { brick, timber, roof, win, wood, stone }
}

if (import.meta.main) {
  for (const detail of [false, true]) {
    const m = buildMill(detail)
    writeModel(`models/schwerin-schleifmuehle${detail ? '.detail' : ''}.glb`, 'schwerin-schleifmuehle', [
      { part: m.brick, material: finish('brick-red', 0x9c4b3a) },
      { part: m.timber, material: finish('oak-frame', 0x4a382d) },
      { part: m.roof, material: finish('clay-tile', 0x7b6259) },
      { part: m.win, material: PALETTE.window },
      { part: m.wood, material: finish('weathered-wood', 0x857f76) },
      { part: m.stone, material: finish('granite', 0x8d8a83) },
    ])
  }
}
