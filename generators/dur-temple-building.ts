/**
 * Temple Building, 302 West Main Street at Market Street, Durham, North
 * Carolina, with 306 and 308 West Main Street beside it. The Temple Building:
 * attributed to Bertrand E. Taylor (Rand & Taylor / Kendall & Taylor), about
 * 1909, its ground floor remodelled in 1960. Original procedural geometry,
 * CC0-1.0.
 *
 *   bun generators/dur-temple-building.ts
 *
 * Writes the low model and, from the same massing, the detail model.
 * The frame's origin is the outline's south-east corner (OSM node 343041080),
 * bearing 13: Market Street runs up +y, Main Street west-north-west. Heights
 * are above the pavement at the corner door. That is 1 m above the lowest
 * ground, the west end (Mapterhorn z13 terrain), and the map sinks a model
 * 0.3 m, so the pavement is at G = 1.35.
 *
 * WHY THREE BUILDINGS: OSM draws them as one outline, way/30841359, which has
 *   no name. 302 is the corner with the tiled roof. The 1960 brick ground
 *   floor runs on under 306; 308 is the buff brick front at the west end.
 *
 * HEIGHTS (no lidar covers Durham): camera fit of five photos (t0-t4) to the
 *   OSM front, 4 px rms, +/- 0.4 m: eave 11.7, top of the tiles 15.2, fire
 *   wall 16, cornice of 306 and 308 13.9. Checks on the scale: the corner
 *   door's leaves come out at 2.1 m (7 ft), and 306 and 308 together are 0 to
 *   5% wider than in three NC OneMap aerials. Brick courses come out at 76
 *   mm, tall for common brick, so the heights are if anything too great.
 * PLAN: OSM, but its Market Street edge follows the eave: the wall is 1.2 m
 *   inside it (aerials and brick scale). Openings rectified from the
 *   photos.
 * ESTIMATED: street trees hide most of the second storey, so its windows on
 *   both streets repeat the one over the door, placed under the photographed
 *   mezzanine windows; Market Street beyond the first bays, seen only at a
 *   slant, repeats the same bay; the second storeys of 306 and 308 follow the
 *   register's text. Roof decks, the two roof blocks (plan from aerials) and
 *   plain rear walls: no photo shows them.
 *
 * SIGNS: none of the three carries a name. The detail model letters the house
 *   number 302 on its plaque by the door. Left out: the tenants' names on
 *   the plaque (Self-Help, CRL) and the shop name on 308.
 * NIGHT: no night photo found, so only the windows glow.
 *
 * PHOTOS (evidence), https://commons.wikimedia.org/wiki/File:...
 *   Temple_Building,_Durham,_NC_(<n>).jpg, all Warren LeMay, CC0, 2019:
 *   t0 49161445731, t1 49161446201, t2 49161447431, t3 49161683582,
 *   t4 49161684002
 * Aerials: NC OneMap, terms: free and unrestricted use.
 * PUBLISHED: Downtown Durham Historic District, additional documentation
 *   (2012), https://files.nc.gov/ncdcr/nr/DH1692ad.pdf; Open Durham.
 */
import { Kit, Wall, type XY, type Hole } from './dur-hill-building'
import { letters } from './dur-kress-building'
import type { Pt } from './lettering'
import type { V3 } from './mesh'
import { PALETTE, finish } from './palette'

const G = 1.35
/** Corners of the walls: Main Street, the cut corner, Market Street. */
const P: XY = [-3.54, -0.76], Q: XY = [-1.19, 0.99], NE: XY = [-0.75, 34.9], WEST: XY = [-27.7, 7.51]
/** Distances along Main Street from the cut corner: 306 starts, 308 starts. */
const D306 = 9.75, D308 = 17.3
const BRICK = 5.05, EAVE = 11.75, SOFFIT = 12.35, RIDGE = 15.2, FIRE = 16, PAR = 13.87
const OUT = 1.72, IN = 1.72, DECK = 14.4
const ANCHOR: XY = [-13.4, 19]

function build(detail: boolean) {
  const k = new Kit({
    cream: finish('temple-cream', 0xeedfbd),
    brick: finish('temple-brick', 0xb67765),
    tile: finish('red-tile', 0xb5605a),
    window: PALETTE.window,
    buff: finish('buff-brick', 0xd9bd97),
    roof: finish('pale-roof', 0xd3d6d5),
    ...(detail ? { trim: PALETTE.trim, frame: finish('window-red', 0x9c4a44), black: finish('shop-black', 0x4a4f57) } : {}),
  }, 'cream', detail)
  const up = (z: number) => z + G
  const main = k.wall(WEST, P), corner = k.wall(P, Q), market = k.wall(Q, NE)
  /** Position on the Main Street wall from the distance to the corner. */
  const M = main.L, at = (d: number) => M - d
  const C = 'cream', T = detail ? 'trim' : C

  type Win = { s: number; w: number; z0: number; z1: number }
  /** A stretch of wall with its windows: recessed in the detail model. */
  const plain = (w: Wall, m: string, s0: number, s1: number, z0: number, z1: number, wins: Win[] = [], depth = 0.25) => {
    if (detail) w.face(s0, s1, z0, z1, wins.map((v): Hole => ({ s: v.s, w: v.w, z0: up(v.z0), z1: up(v.z1), depth, sheet: 'window' })), m)
    else { w.rect(m, s0, s1, z0, z1); for (const v of wins) w.rect('window', v.s - v.w / 2, v.s + v.w / 2, up(v.z0), up(v.z1), 0.04) }
  }
  /** The brick ground floor, its openings lined in cream. */
  const ground0 = (w: Wall, s0: number, s1: number, wins: Win[]) => {
    if (!detail) return plain(w, 'brick', s0, s1, 0, up(BRICK), wins)
    let s = s0
    for (const v of [...wins].sort((x, y) => x.s - y.s)) {
      const a = v.s - v.w / 2, b = v.s + v.w / 2, z0 = up(v.z0), z1 = up(v.z1), d = -0.4
      w.rect('brick', s, a, 0, up(BRICK)); w.rect('brick', a, b, 0, z0); w.rect('brick', a, b, z1, up(BRICK)); s = b
      w.rect('window', a, b, z0, z1, d); w.cross(C, a, z0, z1, d, 0, true); w.cross(C, b, z0, z1, d, 0, false); w.level(C, a, b, z0, d, 0); w.level(C, a, b, z1, d, 0, false)
    }
    w.rect('brick', s, s1, 0, up(BRICK))
  }
  /** Glazing bars in a recessed window. */
  const bars = (w: Wall, v: Win, nx: number, nz: number, m: string, t = 0.05, d = -0.22) => {
    if (!detail) return
    for (let i = 1; i < nx; i++) { const s = v.s - v.w / 2 + (i * v.w) / nx; w.rect(m, s - t / 2, s + t / 2, up(v.z0), up(v.z1), d) }
    for (let i = 1; i < nz; i++) { const z = up(v.z0) + (i * (v.z1 - v.z0)) / nz; w.rect(m, v.s - v.w / 2, v.s + v.w / 2, z - t / 2, z + t / 2, d) }
  }
  /** A frame round an opening. */
  const frame = (w: Wall, v: Win, t: number, m = C, d = 0.07) => {
    if (!detail) return
    const a = v.s - v.w / 2, b = v.s + v.w / 2, z0 = up(v.z0), z1 = up(v.z1)
    w.block(m, a - t, a, z0, z1, 0, d); w.block(m, b, b + t, z0, z1, 0, d)
    w.block(m, a - t, b + t, z1, z1 + t, 0, d, true); w.block(m, a - t - 0.08, b + t + 0.08, z0 - 0.14, z0, 0, d + 0.08, true)
  }

  // ---- 302: brick below, stucco above, on three fronts
  const mezz = (s: number): Win => ({ s, w: 1.75, z0: 10.25, z1: 11.62 })
  const second = (s: number): Win => ({ s, w: 2.1, z0: 5.25, z1: 7.54 })
  const ground = (s: number, w = 2.3): Win => ({ s, w, z0: 0.7, z1: 3.05 })
  const PITCH = 4.72, bays = Array.from({ length: 7 }, (_, i) => 2.75 + i * PITCH)
  const mainBays = [at(2.6), at(6.75)], mainShops = [at(2.85), at(7.1)]
  const door: Win = { s: corner.L / 2, w: 2, z0: 0.12, z1: 3.1 }
  const fronts: [Wall, number, number, number[], Win[]][] = [
    [main, at(D306), M, mainBays, [...mainShops].reverse().map((s) => ground(s))],
    [corner, 0, corner.L, [corner.L / 2], []],
    // Market Street: windows, a side door, and the shop front at the far end.
    [market, 0, market.L, bays, [ground(2.7), { s: 6.45, w: 1.9, z0: 0.1, z1: 2.95 }, ground(10.3), ground(13.9), { s: 19.6, w: 1.4, z0: 0.1, z1: 2.95 }, ...[22.4, 29.9].map((s): Win => ({ s, w: 1.8, z0: 0.8, z1: 2.4 })), { s: 26.2, w: 1.5, z0: 0.1, z1: 2.4 }]],
  ]
  for (const [w, s0, s1, list, below] of fronts) {
    if (w === corner) {
      const [a, b] = [door.s - 1.1, door.s + 1.1]
      w.rect('brick', s0, a, 0, up(BRICK)); w.rect('brick', b, s1, 0, up(BRICK)); w.rect('brick', a, b, up(3.15), up(BRICK)); w.rect(C, a, b, 0, up(0.05))
      // The doorway: set back between columns, under a pediment.
      const back = -0.7
      w.rect(C, a, b, up(0.05), up(3.15), back); w.level(C, a, b, up(0.05), back, 0); w.level(C, a, b, up(3.15), back, 0, false)
      w.cross(C, a, up(0.05), up(3.15), back, 0, true); w.cross(C, b, up(0.05), up(3.15), back, 0, false)
      for (const [p, q, z0, z1] of [[-0.85, -0.05, 0.4, 2.15], [0.05, 0.85, 0.4, 2.15], [-0.85, 0.85, 2.4, 3.0]]) w.rect('window', door.s + p, door.s + q, up(z0), up(z1), back + 0.04)
      const o = 0.32
      for (const c of [a - 0.12, b + 0.12]) {
        if (!detail) { w.block(C, c - 0.15, c + 0.15, 0, up(3.12), 0, o - 0.05); continue }
        w.block(C, c - 0.18, c + 0.18, 0, up(0.18), 0, o + 0.02); w.block(C, c - 0.18, c + 0.18, up(2.95), up(3.12), 0, o + 0.02, true)
        // Round columns, open at the back against the brick.
        const ring = Array.from({ length: 8 }, (_, i) => { const t = (i * Math.PI) / 4; return [c + 0.13 * Math.cos(t), 0.17 + 0.13 * Math.sin(t)] as Pt })
        k.parts[C].loft([up(0.18), up(2.95)].map((z) => ring.map(([s, d]) => w.p(s, z, -d + 0.34)).map((v) => v as V3)).map((r) => r.reverse()).map((r) => r.reverse()))
      }
      w.block(C, a - 0.32, b + 0.32, up(3.12), up(3.8), 0, o, true)
      const e0 = a - 0.42, e1 = b + 0.42, z0 = up(3.8), z1 = up(4.65), c = door.s, f = o + 0.1
      k.parts[C].tri(w.p(e0, z0, o), w.p(e1, z0, o), w.p(c, z1, o))
      w.level(C, e0, e1, z0, 0, f, false)
      k.parts[C].quad(w.p(e0, z0, 0), w.p(e0, z0, f), w.p(c, z1, f), w.p(c, z1, 0)); k.parts[C].quad(w.p(e1, z0, f), w.p(e1, z0, 0), w.p(c, z1, 0), w.p(c, z1, f))
      if (detail) {
        // Raking cornices, and dentils along the base.
        for (const [s, m] of [[e0, 1], [e1, -1]]) { const q = [w.p(s, z0, f), w.p(s + m * 0.36, z0, f), w.p(c, z1 - 0.2, f), w.p(c, z1, f)] as const; if (m > 0) k.parts.trim.quad(q[0], q[1], q[2], q[3]); else k.parts.trim.quad(q[3], q[2], q[1], q[0]) }
        for (let i = 0; i < 12; i++) { const s = e0 + 0.3 + (i * (e1 - e0 - 0.6)) / 11; w.rect('trim', s - 0.05, s + 0.05, up(3.66), up(3.77), o + 0.02) }
      }
    } else {
      ground0(w, s0, s1, below)
      if (!detail) for (const v of below) w.rect(C, v.s - v.w / 2 - 0.2, v.s + v.w / 2 + 0.2, up(v.z0 - 0.15), up(v.z1 + 0.18), 0.02)
      for (const v of below) { frame(w, v, 0.18); if (v.z0 > 0.5) bars(w, v, 4, 4, C, 0.05, -0.36); else if (detail) { w.rect(C, v.s - v.w / 2, v.s + v.w / 2, up(v.z0), up(2.3), -0.36); w.rect('trim', v.s - 0.02, v.s + 0.02, up(v.z0), up(2.3), -0.34) } }
    }
    // Upper storeys.
    const w2 = list.map(second), w3 = list.map(mezz)
    plain(w, T, s0, s1, up(BRICK), up(8.8), w2); plain(w, C, s0, s1, up(8.8), up(SOFFIT), w3)
    for (const v of w2) { bars(w, v, 6, 5, C); frame(w, v, 0.26, C, 0.08) }
    for (const v of w3) {
      if (!detail) continue
      const a = v.s - v.w / 2, b = v.s + v.w / 2, z0 = up(v.z0), z1 = up(v.z1), d = -0.21
      // Two casements in red frames, with diamond lights above.
      for (const [p, q] of [[a, a + 0.08], [v.s - 0.11, v.s + 0.11], [b - 0.08, b]]) w.rect('frame', p, q, z0, z1, d)
      w.rect('frame', a, b, z1 - 0.08, z1, d)
      for (const c of [(a + v.s) / 2, (v.s + b) / 2]) letters(w, C, [[[c - 0.36, z1 - 0.1], [c + 0.36, z1 - 0.72]], [[c + 0.36, z1 - 0.1], [c - 0.36, z1 - 0.72]]], 0.035, (p) => p, d - 0.01, d, true)
    }
    // Reeded pilasters between the windows, under the cornice.
    const pil = w === main ? [at(9.2), at(4.68), at(0.38)] : w === corner ? [0.2, corner.L - 0.2] : [0.38, ...bays.slice(0, -1).map((s) => s + PITCH / 2), market.L - 0.4]
    const h = w === corner ? 0.2 : 0.36
    for (const s of pil) {
      w.block(T, s - h, s + h, up(BRICK), up(8.75), 0, 0.12)
      if (detail) { w.block(C, s - h - 0.06, s + h + 0.06, up(8.55), up(8.8), 0, 0.24, true); if (w !== corner) for (const o of [-0.18, 0, 0.18]) w.rect(C, s + o - 0.035, s + o + 0.035, up(BRICK + 0.2), up(8.5), 0.13) }
    }
  }
  /** Points on the three fronts moved out by o: west end, two corners, north end. */
  const meet = (a: Wall, b: Wall): XY => { const c = a.u[0] * b.u[1] - a.u[1] * b.u[0], x = b.a[0] - a.a[0], y = b.a[1] - a.a[1], t = (x * b.u[1] - y * b.u[0]) / c; return [a.a[0] + a.u[0] * t, a.a[1] + a.u[1] * t] }
  const ring = (o: number, d = D306, n = 0): XY[] => {
    const [a, b, c] = [main.out(o), corner.out(o), market.out(o)]
    return [[a.b[0] - a.u[0] * d, a.b[1] - a.u[1] * d], meet(a, b), meet(b, c), [c.b[0] + c.u[0] * n, c.b[1] + c.u[1] * n]]
  }
  const V = (p: XY, z: number): V3 => [...p, up(z)]
  /** A band round the three fronts between two profiles, facing out. */
  const band = (m: string, a: XY[], za: number, b: XY[], zb: number) => { for (let i = 0; i < 3; i++) k.parts[m].quad(V(a[i], za), V(a[i + 1], za), V(b[i + 1], zb), V(b[i], zb)) }
  const profile = (m: string, steps: [number, number][]) => { for (let i = 0; i < steps.length - 1; i++) band(m, ring(steps[i][0]), steps[i][1], ring(steps[i + 1][0]), steps[i + 1][1]) }
  // The entablature: a lower moulding, a frieze and the cornice under the mezzanine.
  if (detail) { profile(C, [[0, 8.8], [0.22, 8.85], [0.22, 9.1], [0.1, 9.15], [0.1, 9.72], [0.24, 9.8], [0.36, 9.98], [0.36, 10.1], [0, 10.16]]) }
  else profile(C, [[0, 9.6], [0.34, 9.85], [0.34, 10.08], [0, 10.14]])

  // ---- The tiled roof: soffit, fascia, tiles, and the drop to the flat roof
  const eave = ring(OUT, 10.7), z = EAVE, lip = 0.2
  band(C, [...eave].reverse(), z, [...ring(0, 10.7)].reverse(), SOFFIT)
  band('tile', eave, z, eave, z + lip)
  const crest = ring(-IN), slope = (RIDGE - z - lip) / (OUT + IN)
  // The hipped west end, over the front of 306, stops at the fire wall.
  const hip = ring(OUT - 0.95)[0], wall0 = ring(0)[0], end = ring(0, 10.7)[0], zh = z + lip + 0.95 * slope
  k.parts.tile.quad(V(eave[0], z + lip), V(eave[1], z + lip), V(crest[1], RIDGE), V(crest[0], RIDGE)); k.parts.tile.tri(V(eave[0], z + lip), V(crest[0], RIDGE), V(hip, zh))
  k.parts.tile.quad(V(end, z + lip), V(eave[0], z + lip), V(hip, zh), V(wall0, zh)); k.parts.tile.quad(V(end, z), V(eave[0], z), V(eave[0], z + lip), V(end, z + lip)); k.parts[C].tri(V(end, SOFFIT), V(end, z), V(eave[0], z))
  for (const i of [1, 2]) k.parts.tile.quad(V(eave[i], z + lip), V(eave[i + 1], z + lip), V(crest[i + 1], RIDGE), V(crest[i], RIDGE))
  band('tile', [...crest].reverse(), DECK, [...crest].reverse(), RIDGE)
  if (detail) {
    // Rafters under the eave, and tile ridges along the hips and the crest.
    const rafters = (w: Wall, s0: number, s1: number, n: number) => { for (let i = 0; i < n; i++) {
      const s = s0 + ((i + 0.5) * (s1 - s0)) / n, h = 0.05
      const a = w.p(s - h, up(SOFFIT - 0.12), 0), b = w.p(s + h, up(SOFFIT - 0.12), 0), c = w.p(s + h, up(z - 0.1), OUT - 0.12), d = w.p(s - h, up(z - 0.1), OUT - 0.12)
      const lift = (p: V3): V3 => [p[0], p[1], p[2] + 0.14]
      k.parts.trim.quad(b, a, d, c); k.parts.trim.quad(a, lift(a), lift(d), d); k.parts.trim.quad(lift(b), b, c, lift(c)); k.parts.trim.quad(d, lift(d), lift(c), c)
    } }
    rafters(main, at(10), M, 13); rafters(corner, 0, corner.L, 5); rafters(market, 0, market.L, 38)
    const roll = (a: V3, b: V3) => {
      const l = Math.hypot(b[0] - a[0], b[1] - a[1]), n = [-(b[1] - a[1]) / l * 0.12, (b[0] - a[0]) / l * 0.12], m = (p: V3, s: number, h: number): V3 => [p[0] + n[0] * s, p[1] + n[1] * s, p[2] + h]
      k.parts.frame.quad(m(a, -1, 0), m(b, -1, 0), m(b, 0, 0.14), m(a, 0, 0.14)); k.parts.frame.quad(m(b, 1, 0), m(a, 1, 0), m(a, 0, 0.14), m(b, 0, 0.14))
    }
    for (const i of [1, 2]) roll(V(eave[i], z + lip), V(crest[i], RIDGE))
    roll(V(eave[0], z + lip), V(hip, zh))
    for (let i = 0; i < 3; i++) roll(V(crest[i], RIDGE), V(crest[i + 1], RIDGE))
    // Finials where the hips meet the crest.
    for (const c of [crest[1], crest[2]]) k.box([[c[0] - 0.12, c[1] - 0.12], [c[0] + 0.12, c[1] - 0.12], [c[0] + 0.12, c[1] + 0.12], [c[0] - 0.12, c[1] + 0.12]], up(RIDGE - 0.1), up(RIDGE + 0.35), 'tile')
  }
  // The fire wall between 302 and 306, coped in red.
  const F = new Wall(k, main.p(at(D306 + 0.12), 0, 0).slice(0, 2) as XY, main.p(at(D306 - 0.18), 0, 0).slice(0, 2) as XY), fw = F.L
  const fz = (d: number) => zh + (0.77 - d) * slope
  F.rect(C, 0, fw, up(12.5), up(FIRE), -0.2); F.behind(C, 0, fw, up(DECK - 1), up(FIRE), -2.45)
  F.cross(C, 0, up(12.5), up(FIRE), -2.45, -0.2, false); F.cross(C, fw, up(12.5), up(FIRE), -2.45, -0.2, true)
  F.block('tile', -0.06, fw + 0.06, up(FIRE), up(FIRE + 0.14), -2.52, -0.12, true)
  F.behind('tile', -0.06, fw + 0.06, up(FIRE), up(FIRE + 0.14), -2.52)
  // The tiles' cut end between the hip and the fire wall.
  { const g = main.out(0), s = at(D306); k.parts[C].tri(g.p(s, up(zh), 0.77), g.p(s, up(zh), -0.25), g.p(s, up(fz(-0.25)), -0.25)) }

  // ---- 306 and 308: two fronts of three storeys under one cornice line
  const c306 = Array.from({ length: 4 }, (_, i) => at([11.08, 12.83, 14.58, 16.22][i])), s306 = at(D308), e306 = at(D306)
  const sash = (s: number, w: number, z0: number, z1: number): Win => ({ s, w, z0, z1 })
  /** A round or segmental head over a window: glass, or a hood over it. */
  const head = (s: number, half: number, z0: number, rise: number, m: string, d: number, w = main) => {
    const n = detail ? 8 : 5, p = Array.from({ length: n + 1 }, (_, i): Pt => { const t = (i * Math.PI) / n; return [s + half * Math.cos(t), up(z0) + rise * Math.sin(t)] })
    for (let i = 0; i < n; i++) k.parts[m].tri(w.p(s, up(z0), d), w.p(...p[i], d), w.p(...p[i + 1], d))
  }
  const three = (m: string, s0: number, s1: number, uppers: Win[], arched: Win[], base: number) => {
    plain(main, m, s0, s1, base, up(PAR), uppers, 0.06)
    for (const v of arched) {
      const rise = v.w > 1.5 ? 0.75 : v.w / 2
      if (detail) head(v.s, v.w / 2 + 0.2, v.z1, rise + 0.2, 'trim', 0.012)
      head(v.s, v.w / 2, v.z1, rise, 'window', detail ? 0.03 : 0.04)
      if (v.w > 1.5 && detail) main.rect('black', v.s - 0.05, v.s + 0.05, up(v.z1), up(v.z1 + rise - 0.02), 0.045)
    }
    for (const v of uppers) if (detail) { main.rect(m === 'buff' ? 'black' : 'trim', v.s - v.w / 2, v.s + v.w / 2, up((v.z0 + v.z1) / 2) - 0.04, up((v.z0 + v.z1) / 2) + 0.04, -0.035); if (v.w > 1.5) main.rect('black', v.s - 0.06, v.s + 0.06, up(v.z0), up(v.z1), -0.03); main.block(m === 'buff' ? 'trim' : C, v.s - v.w / 2 - 0.1, v.s + v.w / 2 + 0.1, up(v.z0 - 0.16), up(v.z0), 0, 0.1, true) }
  }
  const arch306 = c306.map((s) => sash(s, 1.05, 8.7, 10.85)), band306 = c306.map((s) => sash(s, 1.15, 5.45, 7.5))
  three(C, s306, e306, [...arch306, ...band306], arch306, up(BRICK))
  const cols = [at(18.65), at(21.03), at(23.78)], widths = [1.15, 2.3, 1.15]
  const top308 = [sash(cols[0], widths[0], 8.6, 10.8), sash(cols[1], widths[1], 8.6, 10.75), sash(cols[2], widths[2], 8.6, 10.8)], mid308 = cols.map((s, i) => sash(s, widths[i], 5.4, 7.4))
  three('buff', 0, s306, [...top308, ...mid308], [top308[1]], up(4))
  // Piers and the two courses of the cornice.
  for (const [m, piers, s0, s1] of [['buff', [0.33, at(22.4), at(19.65), at(17.65)], 0, s306], [C, [at(16.98), at(15.45), at(13.7), at(11.95), at(10.2)], s306, e306]] as [string, number[], number, number][]) {
    for (const s of piers) { main.block(m, s - 0.24, s + 0.24, up(m === C ? BRICK : 4), up(PAR + 0.08), 0, 0.13); main.block(m, s - 0.3, s + 0.3, up(13.2), up(PAR + 0.12), 0, 0.3, true) }
    main.block(m, s0, s1, up(13.5), up(PAR), 0, 0.2, true)
    if (detail) main.block(m, s0, s1, up(12.6), up(12.78), 0, 0.1, true)
    main.level(m, s0, s1, up(PAR), -0.35, 0); main.behind(m, s0, s1, up(PAR - 0.9), up(PAR + 0.08), -0.35)
  }
  // Ground floors: the bank's brick with a wide window, and a glazed shop.
  const wide = sash(at(13.5), 5.3, 0.7, 3.05)
  ground0(main, s306, e306, [wide]); frame(main, wide, 0.2); if (!detail) main.rect(C, wide.s - 2.85, wide.s + 2.85, up(0.55), up(3.23), 0.02)
  if (detail) { bars(main, wide, 11, 4, C, 0.05, -0.36); for (const o of [-1.45, 1.45]) main.block(C, wide.s + o - 0.13, wide.s + o + 0.13, up(0.7), up(3.05), -0.4, -0.05) }
  const D = detail ? 'black' : 'buff'
  main.rect(D, 0.6, s306, up(3), up(4)); main.rect('buff', 0, 0.6, 0, up(4))
  main.rect(D, 0.6, s306, 0, up(3), -0.5); main.level(D, 0.6, s306, up(3), -0.5, 0, false); main.cross('buff', 0.6, 0, up(3), -0.5, 0, true); main.cross('brick', s306, 0, up(3), -0.5, 0, false)
  for (const [a, b] of [[0.9, 1.9], [2.4, 5.2], [5.6, 6.6]]) main.rect('window', a, b, up(-0.4), up(2.8), -0.46)

  if (detail) {
    // The Market Street shop front: a moulded cornice, a doorcase, two lanterns.
    market.block(C, 21, market.L - 0.6, up(3.75), up(4), 0, 0.14, true); market.block(C, 21, market.L - 0.6, up(4), up(4.3), 0, 0.32, true)
    const s = 26.2
    market.block(C, s - 1.05, s + 1.05, up(2.6), up(2.85), 0, 0.3, true)
    for (const m of [-1, 1]) { const q: Pt[] = [[s + m * 1.05, up(2.85)], [s + m * 0.25, up(2.85)], [s + m * 0.25, up(3.4)]]; k.parts[C].tri(...((m < 0 ? q : q.reverse()).map((p) => market.p(...p, 0.2)) as [V3, V3, V3])) }
    // The plaque by the door, with the house number.
    main.block('roof', at(1.05), at(0.35), up(1.15), up(2.25), 0, 0.05, true)
    const digit: Pt[][][] = [
      [[[0.02, 0.88], [0.22, 1], [0.42, 0.88], [0.4, 0.64], [0.18, 0.54]], [[0.18, 0.54], [0.44, 0.42], [0.46, 0.14], [0.24, 0], [0, 0.12]]],
      [[[0.25, 1], [0.44, 0.8], [0.44, 0.2], [0.25, 0], [0.06, 0.2], [0.06, 0.8], [0.25, 1]]],
      [[[0.04, 0.8], [0.22, 1], [0.44, 0.82], [0.38, 0.5], [0.04, 0.02], [0.48, 0.02]]],
    ]
    digit.forEach((d, i) => letters(main, 'black', d, 0.045, ([u, v]) => [at(0.99) + (i * 0.6 + u) * 0.36, up(1.52) + v * 0.34], 0.05, 0.065, true))
  }

  // ---- Side and rear walls, plain; roofs, and the blocks on them
  const m306 = main.p(at(D306), 0, 0).slice(0, 2) as XY, m308 = main.p(at(D308), 0, 0).slice(0, 2) as XY
  const NW: XY = [-19.1, 34.6], N1: XY = [-19.1, 24.75], N2: XY = [-27.8, 29.1], N3: XY = [-20.2, 25.3], S1: XY = [-13.1, 24.6]
  k.wall(NE, NW).rect(C, 0, IN, 0, up(SOFFIT)); k.wall(NE, NW).rect(C, IN, 18.36, 0, up(DECK + 0.5)); k.wall(NW, N1).rect(C, 0, 9.85, 0, up(DECK + 0.5))
  k.wall(N1, N3).rect(C, 0, k.wall(N1, N3).L, 0, up(PAR - 0.2)); k.wall(N3, N2).rect('buff', 0, k.wall(N3, N2).L, 0, up(PAR - 0.2)); k.wall(N2, WEST).rect('buff', 0, k.wall(N2, WEST).L, 0, up(PAR))
  for (const [w, m, top, base] of [[k.wall(crest[3], NW), 'tile', DECK + 0.5, DECK], [k.wall(NW, N1), C, DECK + 0.5, DECK], [k.wall(N1, N3), C, PAR - 0.2, PAR - 0.9], [k.wall(N3, N2), 'buff', PAR - 0.2, PAR - 0.9], [k.wall(N2, WEST), 'buff', PAR, PAR - 0.9]] as [Wall, string, number, number][]) { w.level(m, 0, w.L, up(top), -0.3, 0); w.behind(m, 0, w.L, up(base), up(top), -0.3) }
  // The tiled band ends against the north party wall.
  { const a = V(crest[3], SOFFIT), b = V(crest[3], RIDGE), c = V(eave[3], z + lip), d = V(eave[3], z); k.parts[C].tri(a, b, c); k.parts[C].tri(a, c, d); k.parts[C].tri(a, d, V(NE, SOFFIT)) }
  // 302 stands a little over its neighbours' roofs.
  k.lid([crest[0], crest[1], crest[2], crest[3], NW, N1, S1], up(DECK), 'roof')
  for (const [a, b] of [[N1, S1], [S1, crest[0]], [crest[0], m306]] as [XY, XY][]) { const w = k.wall(a, b); w.rect(C, 0, w.L, up(PAR - 0.9), up(DECK)) }
  k.lid([m306, crest[0], S1, N1, N3, m308], up(PAR - 0.9), 'roof'); k.lid([m308, N3, N2, WEST], up(PAR - 0.9), 'roof')
  const box = (x0: number, x1: number, y0: number, y1: number, z0: number, z1: number, m: string) => k.box([[x0, y0], [x1, y0], [x1, y1], [x0, y1]], up(z0), up(z1), m, 'roof')
  box(-13, -8.4, 7.6, 15.4, DECK, DECK + 1.7, 'roof'); box(-13.3, -9, 25.6, 28.4, DECK, DECK + 2, 'roof')
  // A ridged top on the monitor.
  { const [x0, x1, y0, y1, zb, zt] = [-13, -8.4, 7.6, 15.4, DECK + 1.7, DECK + 2.5], c = (x0 + x1) / 2, r = k.parts.roof; r.quad(V([x0, y1], zb), V([x0, y0], zb), V([c, y0], zt), V([c, y1], zt)); r.quad(V([x1, y0], zb), V([x1, y1], zb), V([c, y1], zt), V([c, y0], zt)); r.tri(V([x0, y0], zb), V([x1, y0], zb), V([c, y0], zt)); r.tri(V([x1, y1], zb), V([x0, y1], zb), V([c, y1], zt)) }
  return k
}

if (import.meta.main) {
  for (const detail of [false, true]) await build(detail).write('dur-temple-building', `dur-temple-building${detail ? '.detail' : ''}.glb`, ...ANCHOR)
}
