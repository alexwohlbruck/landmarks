/**
 * Nasher Museum of Art at Duke University, 2001 Campus Drive, Durham, North
 * Carolina. Rafael Viñoly, opened 2005: five plain boxes of buff precast
 * concrete set loosely round a hall roofed in faceted glass.
 * Original procedural geometry, CC0-1.0.
 *
 *   bun generators/dur-nasher-museum.ts
 *
 * Writes the low model and, from the same massing, the detail model. x is
 * east and y north of the OSM outline's centre, bearing 0. Heights in the
 * code are above the hall floor; G lifts them to the model's base.
 *
 * PLAN: the boxes' roof corners read in the near-vertical newest NC OneMap
 *   aerial, each fitted to a rectangle within 0.35 m. OSM's outline
 *   (way/30424777) was traced from a leaning image and sits up to 3 m off on
 *   the south and east boxes.
 * HEIGHTS (no lidar covers Durham). Two photos' cameras were solved on the
 *   plan (3 px and 6 px): galleries 9.1 and south box 14.3 above the hall
 *   floor (+/- 0.3), glazed bays' eaves 4.0 to 5.4 (+/- 0.3), strip window
 *   7.43 to 9.04. How far each roof moves between the 2012-15 and newest
 *   aerials gives the same order: 8.6 and 15 or so.
 *   ATRIUM: peak 11.9 (+/- 0.5) from both photos. The builder publishes 45 ft
 *   (13.7 m); the photos rule that out from the hall floor, so it is probably
 *   taken from a lower level. The west plane's slope is checked by the
 *   shadows on it in two aerials (6.4 and 4.7 where they fall, 6.3 and 4.3
 *   here).
 *   Other planes: aerial parallax, +/- 0.8.
 * GROUND: the service court on the south-east lies some 6 m below the hall,
 *   but the map's terrain has no trace of it, so the dock and its canopy
 *   would be underground; walls and terrace stop at the base instead.
 * ESTIMATED: depths of the roof wells and trenches (from shadows), the plant
 *   screens' height, joint spacing (3.05 m panels; one course line in three
 *   is drawn).
 * DOUBTS: no open photo shows the north or south sides. The strip window is
 *   carried round the south wall because it runs into both corners there.
 *   The entrance bay on the north-west is drawn like the two photographed
 *   bays, without doors. The east plane of the roof is simplified.
 * MATERIALS: the roof's steel is painted white, so not bare metal.
 *
 * PHOTOS (evidence):
 *   NasherMuseum.jpg, Bluedog423, public domain, https://commons.wikimedia.org/wiki/File:NasherMuseum.jpg
 *   2008-07-24 Nasher Museum of Art.jpg, Ildar Sagdejev (Specious), CC BY-SA 4.0, https://commons.wikimedia.org/wiki/File:2008-07-24_Nasher_Museum_of_Art.jpg
 *   Modern Art with Leica M11 (52113835379), Sergiy Galyonkin, CC BY-SA 2.0, https://www.flickr.com/photos/sergesegal/52113835379/
 *   NC OneMap orthoimagery (2010 to latest), free and unrestricted use.
 * FACTS: https://vinoly.com/works/duke-university-nasker-museum-of-art/
 *   https://www.beckgroup.com/projects/nasher-museum-of-art-at-duke-university/
 */
import { Part, writeGlb, type V3 } from './mesh'
import { finish, PALETTE } from './palette'

type P2 = [number, number]
/** Height of the hall floor above the model's base; every z below is above that floor. */
const G = 2.1
const GAL = 9.1, TALL = 14.3
const add = (a: P2, d: P2, s: number): P2 => [a[0] + d[0] * s, a[1] + d[1] * s]
const unit = (a: P2, b: P2): P2 => { const l = Math.hypot(b[0] - a[0], b[1] - a[1]); return [(b[0] - a[0]) / l, (b[1] - a[1]) / l] }

/** A pavilion: u runs along its atrium wall, v away from the atrium. */
type Box = { o: P2; ev: P2; w: number; d: number; top: number }
const W: Box = { o: [-17.2, -11.35], ev: [-0.9958, -0.0915], w: 14.8, d: 21.7, top: GAL }
const NW: Box = { o: [-14.4, 6.4], ev: [-0.5563, 0.831], w: 16.8, d: 29.1, top: GAL }
const NE: Box = { o: [1.5, 21.9], ev: [0.536, 0.8443], w: 24.2, d: 16.9, top: GAL }
const E: Box = { o: [17.7, 5.95], ev: [0.9291, -0.3697], w: 19.4, d: 31.9, top: GAL }
const S: Box = { o: [9.5, -18.2], ev: [-0.1616, -0.9869], w: 25.6, d: 25.2, top: TALL }
const eu = (b: Box): P2 => [-b.ev[1], b.ev[0]].map(v => -v) as P2
const at = (b: Box, u: number, v: number, z: number): V3 => { const p = add(add(b.o, eu(b), u), b.ev, v); return [p[0], p[1], z + G] }
const plan = (b: Box, u: number, v: number): P2 => at(b, u, v, 0).slice(0, 2) as P2

type N3 = [number, number, number]
// Nodes of the atrium roof, z above the hall floor.
const Q: N3 = [8.4, -6, 11.9], P: N3 = [-7, 1.5, 10.7], R: N3 = [8.3, 5, 8.4]
/** The west plane, which slides in under the raised north-east one. */
const wz = (p: P2) => Q[2] + 0.187 * (p[0] - Q[0]) - 0.048 * (p[1] - Q[1])
const west = (p: P2): N3 => [p[0], p[1], wz(p)]
const ne = (p: P2): N3 => [p[0], p[1], P[2] - 0.148 * (p[0] - P[0]) - 0.014 * (p[1] - P[1])]
const north = (p: P2): N3 => [p[0], p[1], wz([P[0], P[1]]) - 0.124 * (p[1] - P[1])]

const A: P2 = [-28.3, 13.2], w1: P2 = plan(W, 14.8, 12.1), n1: P2 = plan(NW, 0, 10.6), B5w: P2 = plan(W, 4.1, 0)
const m1: P2 = plan(NW, 4.4, 0), n2: P2 = plan(NW, 16.8, 13.6), n3: P2 = [2.6, 28.8], b1: P2 = plan(NE, 3.75, 0)
const e2: P2 = plan(NE, 24.2, 4.5), T2: P2 = [29.4, 10.4], e3: P2 = plan(E, 0, 11.8), f1: P2 = plan(E, 4.8, 0)
const e0: N3 = [...plan(E, 12.2, 0), 8.6], ew: N3 = [...plan(E, 19.4, 0), 7.2], e1: N3 = [...plan(E, 19.4, 15.8), 4.9], T3: N3 = [15.5, -23.8, 4.0], s1: N3 = [...plan(S, 0, 4.6), 5.0]
const sne: N3 = [...plan(S, 0, 0), 6.3], snw: N3 = [...plan(S, 25.6, 0), 5.5], s2: N3 = [...plan(S, 25.6, 9.6), 4.5], T4: N3 = [-24.6, -18.6, 4.0], w2: N3 = [...plan(W, 0, 6.6), 5.4], wse: N3 = [...plan(W, 0, 0), 6.1]
const wne = plan(W, 14.8, 0), nws = plan(NW, 0, 0), nwe = plan(NW, 16.8, 0), nww = plan(NE, 0, 0), nes = plan(NE, 24.2, 0), en = plan(E, 0, 0)
/** Glass facets, counter-clockwise, each with the compass line its ribs follow. */
const FACETS: { tris: N3[][]; rib: P2 }[] = [
  { tris: fan([west(P.slice(0, 2) as P2), west(m1), west(nws), west(n1), west(A), west(w1), west(wne), west(B5w), Q]), rib: [15.4, -7.5] },
  { tris: fan([north([P[0], P[1]]), north(b1), north(nww), north(n3), north(n2), north(nwe), north(m1)]), rib: [0.05, 1] },
  { tris: fan([P, R, ne(f1), ne(en), ne(e3), ne(T2), ne(e2), ne(nes), ne(b1)]), rib: [15.3, 3.5] },
  { tris: [[P, Q, R]], rib: [15.3, 3.5] },
  { tris: [[Q, ne(f1), R], [Q, e0, ne(f1)], [Q, ew, e0]], rib: [5, -10] },
  { tris: [[Q, sne, ew], [sne, s1, T3], [sne, T3, ew], [ew, T3, e1]], rib: [5, -11] },
  { tris: [[west(B5w), snw, Q], [snw, sne, Q]], rib: [1.5, 1] },
  { tris: [[west(B5w), wse, snw], [wse, w2, T4], [wse, T4, snw], [snw, T4, s2]], rib: [1.5, 1] },
]
function fan(p: N3[]): N3[][] {
  // Ear clipping in plan, so a facet that wraps a pavilion's corner stays off its roof.
  const left = [...p], out: N3[][] = [], area = (a: N3, b: N3, c: N3) => (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0])
  while (left.length > 2) {
    const n = left.length, i = left.findIndex((b, k) => { const a = left[(k + n - 1) % n], c = left[(k + 1) % n]; return area(a, b, c) > 1e-6 && !left.some(q => q !== a && q !== b && q !== c && area(a, b, q) >= 0 && area(b, c, q) >= 0 && area(c, a, q) >= 0) })
    if (i < 0) throw new Error('facet is not simple or not counter-clockwise')
    out.push([left[(i + n - 1) % n], left[i], left[(i + 1) % n]]); left.splice(i, 1)
  }
  return out
}

function build(fine: boolean) {
  const cast = new Part(), roof = new Part(), glass = new Part(), white = new Part(), win = new Part(), joint = new Part()
  const up = (p: N3, dz = 0): V3 => [p[0], p[1], p[2] + G + dz]

  // ---- pavilions -------------------------------------------------------------------------------
  /** A panel on a wall. Walls: 0 the atrium side, 1 the u = w side, 2 the far side, 3 the u = 0 side; s runs to the right as seen from outside. */
  const face = (b: Box, wall: number) => {
    const L = wall % 2 ? b.d : b.w
    return { L, q: (s: number, z: number, o: number): V3 => wall === 0 ? at(b, s, -o, z) : wall === 1 ? at(b, b.w + o, s, z) : wall === 2 ? at(b, b.w - s, b.d + o, z) : at(b, -o, b.d - s, z) }
  }
  const panel = (p: Part, b: Box, wall: number, s0: number, s1: number, z0: number, z1: number, o: number) => { const { q } = face(b, wall); p.quad(q(s0, z0, o), q(s1, z0, o), q(s1, z1, o), q(s0, z1, o)) }
  const flat = (p: Part, b: Box, u0: number, u1: number, v0: number, v1: number, z: number) => p.quad(at(b, u0, v1, z), at(b, u0, v0, z), at(b, u1, v0, z), at(b, u1, v1, z))
  /** Walls round a rectangle, seen from outside it or (well) from inside. */
  const around = (p: Part, b: Box, u0: number, u1: number, v0: number, v1: number, z0: number, z1: number, well: boolean) => {
    const c: P2[] = [[u0, v1], [u0, v0], [u1, v0], [u1, v1]]
    for (let i = 0; i < 4; i++) { const [a, d] = well ? [c[(i + 1) % 4], c[i]] : [c[i], c[(i + 1) % 4]]; p.quad(at(b, ...a, z0), at(b, ...d, z0), at(b, ...d, z1), at(b, ...a, z1)) }
  }
  /** Flat roof between an outer rectangle and a hole. */
  const frame = (p: Part, b: Box, o: number[], i: number[], z: number) => { flat(p, b, o[0], i[0], o[2], o[3], z); flat(p, b, i[1], o[1], o[2], o[3], z); flat(p, b, i[0], i[1], o[2], i[2], z); flat(p, b, i[0], i[1], i[3], o[3], z) }

  const C = fine ? 0.3 : 0.45
  for (const b of [W, NW, NE, E, S]) {
    // Walls, a chamfered coping and the parapet's back.
    const bev = 0.12, out = [0, b.w, 0, b.d]
    around(cast, b, 0, b.w, 0, b.d, -G, b.top - bev, false)
    const c: P2[] = [[0, b.d], [0, 0], [b.w, 0], [b.w, b.d]], i: P2[] = [[bev, b.d - bev], [bev, bev], [b.w - bev, bev], [b.w - bev, b.d - bev]]
    for (let k = 0; k < 4; k++) { const j = (k + 1) % 4; cast.quad(at(b, ...c[k], b.top - bev), at(b, ...c[j], b.top - bev), at(b, ...i[j], b.top), at(b, ...i[k], b.top)) }
    frame(cast, b, [bev, b.w - bev, bev, b.d - bev], [C, b.w - C, C, b.d - C], b.top)
    const deck = b === S ? 11.3 : b === W ? 7.1 : b.top - 0.3
    around(cast, b, C, b.w - C, C, b.d - C, b === S || b === W ? deck : 7.2, b.top, true)
    if (b === W) {
      // The stage end is roofed at the parapet, the rest two metres down.
      flat(roof, b, C, b.w - C, 6.8, b.d - C, deck)
      flat(roof, b, C, b.w - C, C, 6.8, b.top - 0.1)
      cast.quad(at(b, b.w - C, 6.8, deck), at(b, C, 6.8, deck), at(b, C, 6.8, b.top - 0.1), at(b, b.w - C, 6.8, b.top - 0.1))
    } else if (b === S) {
      flat(roof, b, C, b.w - C, C, b.d - C, deck)
      around(roof, b, 9.1, 16, 0.5, 7.8, deck, 14, false); flat(roof, b, 9.1, 16, 0.5, 7.8, 14)
      if (fine) {
        for (const [u, v, r, h] of [[19.6, 2.6, 0.55, 1.1], [17.3, 8.6, 0.65, 0.9], [5.6, 2.4, 0.4, 0.8]]) drum(white, b, u, v, r, deck, deck + h)
        for (const u of [11.4, 13.2]) { around(white, b, u, u + 1.3, 9.2, 18.6, deck + 0.35, deck + 0.7, false); flat(white, b, u, u + 1.3, 9.2, 18.6, deck + 0.7) }
        // Raking props behind the tall parapet.
        for (const v of [7.6, 17]) for (const [u, s] of [[C, 1], [b.w - C, -1]]) prop(b, u, v, s, 0, deck)
        for (const u of [8.4, 18]) prop(b, u, b.d - C, 0, -1, deck)
      }
    } else {
      // Gallery roof: a raised band over the clerestory coves, the well inside it, and the plant trench by the atrium.
      const well = b === NW ? [3.9, 12.9, 5, 25] : b === NE ? [3.4, 20.9, 4.7, 13.5] : [3.6, 15.8, 5.1, 28.4], trench = 4.6
      const hi = b.top - 0.3, lo = 7.9
      flat(roof, b, C, well[0], trench, b.d - C, hi); flat(roof, b, well[1], b.w - C, trench, b.d - C, hi); flat(roof, b, well[0], well[1], well[3], b.d - C, hi)
      flat(roof, b, well[0], well[1], trench, well[3], lo); flat(roof, b, C, b.w - C, C, trench, 7.2)
      const wall = (a: P2, d: P2, z0: number, z1: number) => roof.quad(at(b, ...a, z0), at(b, ...d, z0), at(b, ...d, z1), at(b, ...a, z1))
      wall([well[0], trench], [well[0], well[3]], lo, hi); wall([well[0], well[3]], [well[1], well[3]], lo, hi); wall([well[1], well[3]], [well[1], trench], lo, hi)
      wall([C, trench], [well[0], trench], 7.2, hi); wall([well[1], trench], [b.w - C, trench], 7.2, hi); wall([well[0], trench], [well[1], trench], 7.2, lo)
      const [u0, u1] = b === NW ? [5.7, 14.4] : b === NE ? [5.8, 14.3] : [6, 14.3]
      around(white, b, u0, u1, 0.6, 3.5, 7.2, GAL + 0.15, false); flat(white, b, u0, u1, 0.6, 3.5, GAL + 0.15)
      if (fine) { const u = b === NW ? 2 : b === NE ? 3.4 : 2; drum(white, b, u, 2.2, 0.45, 7.2, 8.5); drum(white, b, b === E ? 17.2 : u + 1.3, 1.6, 0.3, 7.2, 8.1) }
    }
  }
  function drum(p: Part, b: Box, u: number, v: number, r: number, z0: number, z1: number) {
    const c = (i: number, z: number) => { const a = (i * Math.PI) / 5, o = at(b, u, v, z); return [o[0] + r * Math.cos(a), o[1] + r * Math.sin(a), o[2]] as V3 }
    for (let i = 0; i < 10; i++) { p.quad(c(i, z0), c(i + 1, z0), c(i + 1, z1), c(i, z1)); if (i > 1) p.tri(c(0, z1), c(i - 1, z1), c(i, z1)) }
  }
  function prop(b: Box, u: number, v: number, du: number, dv: number, deck: number) {
    bar(white, at(b, u, v, TALL - 0.5), at(b, u + du * 2.6, v + dv * 2.6, deck), 0.14, 0.14)
  }

  // ---- windows of the south pavilion, the west one's door, the precast joints ----------------------
  const strip = (wall: number, s0: number, s1: number, z0: number, z1: number, n: number, deep = 0) => {
    // Glass, then its dark frame in front.
    panel(win, S, wall, s0, s1, z0, z1, 0.02)
    const f = fine ? 0.07 : 0.12
    if (fine || deep) { panel(joint, S, wall, s0, s1, z1 - f, z1, 0.05); panel(joint, S, wall, s0, s1, z0, z0 + f, 0.05); panel(joint, S, wall, s0, s0 + f, z0, z1, 0.05); panel(joint, S, wall, s1 - f, s1, z0, z1, 0.05) }
    if (fine) for (let i = 1; i < n; i++) { const s = s0 + ((s1 - s0) * i) / n; panel(joint, S, wall, s - 0.04, s + 0.04, z0, z1, 0.055) }
  }
  strip(1, 4.6, 25.2, 7.43, 9.04, 14); strip(3, 0, 17.3, 7.43, 9.04, 11); strip(2, 0, 25.6, 7.43, 9.04, 17)
  strip(1, 12.45, 15.55, 0.47, 1.95, 2); strip(3, 9.6, 12.7, 0.47, 1.95, 2)
  strip(1, 18.8, 25.2, -0.45, 2.5, 3, 1); strip(3, 0, 6.6, -0.45, 2.5, 3, 1)
  // The white reveal at the inner end of each corner loggia.
  panel(cast, S, 1, 18.92, 19.9, -0.33, 2.38, 0.07); panel(cast, S, 3, 5.5, 6.48, -0.33, 2.38, 0.07)
  panel(white, W, 2, 12.8, 13.85, -0.35, 1.8, 0.04)
  if (fine) {
    const seam = finishJoints()
    for (const b of [W, NW, NE, E, S]) for (let wall = 0; wall < 4; wall++) {
      const { L } = face(b, wall), n = Math.round(L / 3.05), blocked = b === S ? [[7.4, 9.1]] : []
      const z0 = wall === 0 ? (b === S ? 6.6 : 99) : -G
      if (z0 > 90) continue
      for (let i = 1; i < n; i++) {
        const s = (L * i) / n
        for (const [a, c] of wall === 0 ? [[z0, b.top - 0.12]] : cuts(z0, b.top - 0.12, blocked)) panel(seam, b, wall, s - 0.025, s + 0.025, a, c, 0.012)
      }
      for (let z = b.top - 1.83; z > Math.max(z0, -G + 0.4); z -= 1.83) if (!(b === S && z > 7.3 && z < 9.15)) panel(seam, b, wall, 0, L, z - 0.02, z + 0.02, 0.012)
    }
  }
  function finishJoints() { return shade }
  function cuts(a: number, b: number, h: number[][]) { return h.length ? [[a, h[0][0]], [h[0][1], b]] : [[a, b]] }

  // ---- the atrium roof -------------------------------------------------------------------------
  for (const { tris, rib } of FACETS) {
    const l = Math.hypot(...rib), d: P2 = [rib[0] / l, rib[1] / l], n: P2 = [-d[1], d[0]], step = fine ? 1.55 : 3.1, w = fine ? 0.075 : 0.13
    for (const t of tris) {
      const [a, b, c] = t; glass.tri(up(a), up(b), up(c))
      const k = t.map(p => p[0] * n[0] + p[1] * n[1])
      for (let o = Math.ceil(Math.min(...k) / step) * step; o < Math.max(...k); o += step) {
        const hit: N3[] = []
        for (let i = 0; i < 3; i++) { const j = (i + 1) % 3, f = (o - k[i]) / (k[j] - k[i]); if (f >= 0 && f < 1) hit.push([0, 1, 2].map(m => t[i][m] + (t[j][m] - t[i][m]) * f) as N3) }
        if (hit.length < 2) continue
        const [p, q] = (hit[1][0] - hit[0][0]) * d[0] + (hit[1][1] - hit[0][1]) * d[1] > 0 ? hit : [hit[1], hit[0]]
        if (Math.hypot(q[0] - p[0], q[1] - p[1]) < 0.4) continue
        const o3 = (x: N3, s: number): V3 => [x[0] + n[0] * w * s, x[1] + n[1] * w * s, x[2] + G + 0.07]
        white.quad(o3(p, -1), o3(q, -1), o3(q, 1), o3(p, 1))
      }
    }
  }
  // Clerestory glass where one plane passes above another: P to Q over the west plane, the north-east edge over the north strip.
  const clear = (a: N3, b: N3, za: number, zb: number) => { glass.quad([a[0], a[1], za + G], [b[0], b[1], zb + G], up(b), up(a)); if (fine) for (let i = 1; i < 9; i++) { const f = i / 9, x = a[0] + (b[0] - a[0]) * f, y = a[1] + (b[1] - a[1]) * f, lo = za + (zb - za) * f, hi = a[2] + (b[2] - a[2]) * f; if (hi - lo > 0.3) bar(white, [x, y, lo + G], [x, y, hi + G], 0.09, 0.09) } }
  clear(P, Q, wz([P[0], P[1]]), Q[2]); clear(ne(b1), P, north(b1)[2], north([P[0], P[1]])[2])
  // The primary beams along the folds.
  const beam = (a: N3, b: N3, w = fine ? 0.34 : 0.42) => bar(white, up(a), up(b), w, 0.36)
  beam(P, Q); beam(P, R); beam(R, Q); beam(west(B5w), Q); beam(Q, sne); beam(ne(b1), P); beam(R, ne(f1)); beam(west(nws), west([P[0], P[1]]))

  // ---- glazed bays between the pavilions, each under a projecting white eave --------------------------
  const bay = (pts: N3[]) => {
    const n = pts.length, off = 1.05
    const dir = pts.slice(1).map((p, i) => unit(pts[i] as unknown as P2, p as unknown as P2))
    const outw = (i: number): P2 => { const a = dir[Math.max(0, i - 1)], b = dir[Math.min(n - 2, i)], na: P2 = [a[1], -a[0]], nb: P2 = [b[1], -b[0]], k = 1 + na[0] * nb[0] + na[1] * nb[1]; return [(na[0] + nb[0]) / k, (na[1] + nb[1]) / k] }
    for (let i = 0; i < n - 1; i++) {
      const a = pts[i], b = pts[i + 1], L = Math.hypot(b[0] - a[0], b[1] - a[1]), d = dir[i], o: P2 = [d[1], -d[0]]
      const q = (s: number, z: number, w: number): V3 => [a[0] + d[0] * s + o[0] * w, a[1] + d[1] * s + o[1] * w, z + G], hi = (s: number) => a[2] + ((b[2] - a[2]) * s) / L
      win.quad(q(0, -G, 0), q(L, -G, 0), q(L, hi(L), 0), q(0, hi(0), 0))
      const k = Math.max(1, Math.round(L / (fine ? 1.52 : 3.05))), h = fine ? 0.045 : 0.08
      for (let j = 0; j <= k; j++) { const s = Math.min(L - h, Math.max(h, (L * j) / k)); joint.quad(q(s - h, -G, 0.05), q(s + h, -G, 0.05), q(s + h, hi(s) - 0.1, 0.05), q(s - h, hi(s) - 0.1, 0.05)) }
      joint.quad(q(0, 1.75, 0.055), q(L, 1.75, 0.055), q(L, 1.75 + 2 * h, 0.055), q(0, 1.75 + 2 * h, 0.055))
      // Eave: top, soffit and fascia.
      const A = outw(i), B = outw(i + 1), a1: N3 = [a[0] + A[0] * off, a[1] + A[1] * off, a[2] - 0.05], b1: N3 = [b[0] + B[0] * off, b[1] + B[1] * off, b[2] - 0.05]
      white.quad(up(a, 0.04), up(a1), up(b1), up(b, 0.04))
      white.quad(up(a, -0.55), up(b, -0.55), up(b1, -0.36), up(a1, -0.36))
      white.quad(up(a1, -0.36), up(b1, -0.36), up(b1), up(a1))
    }
    // Close the eave's two ends.
    for (const [i, s] of [[0, 1], [n - 1, -1]]) { const p = pts[i], O = outw(i), e: N3 = [p[0] + O[0] * off, p[1] + O[1] * off, p[2] - 0.05], v = [up(p, 0.04), up(p, -0.55), up(e, -0.36), up(e)]; s > 0 ? white.quad(v[0], v[1], v[2], v[3]) : white.quad(v[3], v[2], v[1], v[0]) }
  }
  bay([west(n1), west(A), west(w1)])
  bay([w2, T4, s2])
  bay([s1, T3, e1])
  bay([ne(e3), ne(T2), ne(e2)])
  bay([north(nww), north(n3), north(n2)])

  // White flashing where the glass meets the precast, as on the west and south walls in the photos.
  if (fine) for (const [a, b] of [[w2, wse], [snw, s2], [s1, sne], [ew, e1]] as N3[][]) bar(white, up(a, 0.25), up(b, 0.25), 0.16, 0.5)

  // ---- the raised terrace on the service side ------------------------------------------------------
  {
    const t: P2[] = [[8.6, -24.7], [32.7, -28.1], [34.6, -21.95], plan(E, 19.4, 14), [15.5, -23.4], plan(S, 0, 4)]
    const z = -0.25, v = (p: P2, h: number): V3 => [p[0], p[1], h + G]
    for (const tri of fan(t.map(p => [...p, z] as N3))) roof.tri(...(tri.map(p => up(p)) as [V3, V3, V3]))
    for (let i = 0; i < 2; i++) cast.quad(v(t[i], -G), v(t[i + 1], -G), v(t[i + 1], z), v(t[i], z))
  }

  return { cast, shade, roof, glass, white, win, joint }
}
const shade = new Part()

/** A square bar from a to b with its ends closed. */
function bar(p: Part, a: V3, b: V3, w: number, h: number) {
  const d: V3 = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], l = Math.hypot(...d), t = d.map(v => v / l) as V3, f = Math.hypot(t[0], t[1])
  const s: V3 = f > 1e-3 ? [t[1] / f, -t[0] / f, 0] : [1, 0, 0], u: V3 = [t[1] * s[2] - t[2] * s[1], t[2] * s[0] - t[0] * s[2], t[0] * s[1] - t[1] * s[0]]
  const q = (o: V3, i: number, j: number) => [0, 1, 2].map(k => o[k] + (s[k] * i * w) / 2 + (u[k] * j * h) / 2) as V3
  const r: P2[] = [[1, -1], [1, 1], [-1, 1], [-1, -1]]
  for (let k = 0; k < 4; k++) { const [i, j] = r[k], [m, n] = r[(k + 1) % 4]; p.quad(q(a, i, j), q(a, m, n), q(b, m, n), q(b, i, j)) }
  p.quad(q(a, 1, -1), q(a, -1, -1), q(a, -1, 1), q(a, 1, 1)); p.quad(q(b, 1, -1), q(b, 1, 1), q(b, -1, 1), q(b, -1, -1))
}

for (const fine of [false, true]) {
  shade.pos.length = shade.nrm.length = shade.uv.length = 0
  const m = build(fine)
  const parts = [
    { part: m.cast, material: finish('buff-precast', 0xe9dccc) },
    { part: m.roof, material: finish('charcoal-roof', 0x7d838a) },
    { part: m.glass, material: { ...PALETTE.glass, color: 0xbccbd0 } },
    { part: m.white, material: finish('white-steel', 0xebebe5) },
    { part: m.win, material: { ...PALETTE.window, color: 0x7f9a97 } },
    { part: m.joint, material: finish('grey-frame', 0x626a6d) },
    ...(fine ? [{ part: m.shade, material: finish('precast-joint', 0xd2c4b3) }] : []),
  ]
  const glb = writeGlb('Nasher Museum of Art', parts, { license: 'CC0-1.0', frame: 'Y up, -Z north, +X east, metres, origin at ground', bearing: 0 })
  const file = `dur-nasher-museum${fine ? '.detail' : ''}.glb`
  await Bun.write(new URL(`../models/${file}`, import.meta.url), glb)
  console.log(`${file}: ${parts.reduce((s, { part }) => s + part.triangles, 0)} triangles, ${glb.length} bytes; ${parts.map(p => `${p.material.name} ${p.part.triangles}`).join(', ')}`)
}
