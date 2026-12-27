/**
 * East Duke Building, Duke University East Campus, Durham, North Carolina
 * (1912) — original procedural geometry, CC0-1.0, no textures.
 * bun generators/dur-east-duke.ts writes both levels. It exports `twin`, which
 * dur-west-duke.ts builds West Duke (1911) with: C.C. Hook drew the pair as one
 * design, its two porches facing each other across the main drive.
 *
 * Frame: x, y, z up, metres, turned to bearing 0.8 (West Duke 1.6); the portico
 * looks to -y. The origin is 36.0049559, -78.9141106 (West Duke 36.004975,
 * -78.915383). Heights in the code are above the top of the stone string
 * course over the basement, G above the lowest ground. `elevation` is 0.
 *
 * What makes it read as itself: a long two-storey block of pale buff brick
 * under a green tile roof hipped round a flat deck; a portico of four plain
 * Doric columns and a pediment in the middle of the south front; round-headed
 * windows over square ones; a heavy painted entablature with triglyphs and
 * brackets; gablets on both ends, one over a small columned porch.
 *
 * Evidence
 *  - OpenStreetMap (ODbL): way/27466238 and way/625121112, plan and position.
 *    West Duke's outline has the two notches at the back that the aerials show
 *    on both; East Duke's leaves them out, so it takes West Duke's plan.
 *  - NC OneMap orthophotos, 2010 to the latest ("NC OneMap terms: free and
 *    unrestricted use"), https://services.nconemap.gov/secure/rest/services/Imagery/Orthoimagery_Latest/ImageServer:
 *    hips, deck, vents, chimneys, stairs, the notches.
 *  - Photos by Warren LeMay, 31 August 2019, CC0, Wikimedia Commons:
 *     East Duke: https://commons.wikimedia.org/wiki/File:East_Duke_Building,_East_Campus,_Duke_University,_Durham,_NC_(NUMBER).jpg
 *       48961036676 (south), 48960484973 (north-west), 48960485743 (west), 48961031666 (wall close up)
 *     West Duke: https://commons.wikimedia.org/wiki/File:West_Duke_Building,_East_Campus,_Duke_University,_Durham,_NC_(NUMBER).jpg
 *       48960486208 (east), 48960488258 (south-east), 48961157097 (north), 48961158932 (north-west), 48960970481 (north-east)
 *  - C.C. Hook, 1911 and 1912: Duke Directory of Buildings, 2017 draft
 *    (https://facilities.duke.edu/sites/default/files/Building-Landscape-Directory-Feb-draft-2017-compressed.pdf).
 *
 * Heights: pinhole cameras solved together for six photos (three sides of West
 * Duke, two of East Duke, one more corner) on the shared plan: architrave 8.9,
 * eaves 10.7, roof deck 14.3, pediment 13.85, gablets 12.2, to about 0.3 m.
 * No published height and no lidar exist to check them.
 * Estimated: the height of the vents and chimneys (from shadows); how far the
 * base stands over the map's coarse (z13) terrain; the ends without a porch,
 * half hidden by trees on West Duke and in no photo of East Duke, which take
 * the other end's bays; West Duke's west basement windows past the first two;
 * East Duke's north side past its west wing, which takes West Duke's.
 *
 * The buildings are buff brick and grey paint, not the red brick and marble of
 * Baldwin and Lilly, so only the kit's geometry is used, not EAST's colours.
 * Nothing here is bare metal: the deck is a painted roof. No name sign stands on
 * either building. Left out: the covered walk to the hall behind East Duke and
 * its fire stair (both separate), stair rails, the gutter crickets in the
 * notches, lamps. Night: windows glow; no night photo was found.
 */
import { Part, type V3 } from './mesh'
import { finish, PALETTE, windowVariant } from './palette'
import { lathe, type XY } from './chi-aon-center'
import { writeLod } from './clt-stadium-kit'
import { georgian } from './dur-baldwin-auditorium'
import type { Wall } from './dur-allen-building'

export type Twin = { id: string; name: string; G: number; porch: 1 | -1; foot: { south: (x: number) => number; west: number; east: number; north: number }; stair: number; vents: XY[]; box?: XY; stack: XY }

/** Half length, south front, wings' back, middle block's back, its half width, the wings' inner corner, the notch. */
const X = 26.48, F = -11.37, B = 12.6, N = 15.35, C = 9.82, W = 12.56, T = 10.2
const YC = (F + B) / 2, BAY = 2.65, OUT = 0.42, EV = 0.75, EZ = 10.7, RUN = 5.25, DECK = 14.3, SL = (DECK - EZ) / RUN

/** East Duke or West Duke: one design, with the porch on the end that faces the other. */
export async function twin(D: boolean, o: Twin) {
  const { G } = o, k = georgian(D, G), { brick, marble: stone, win, quad, poly, box, bar, at, sides, off, mould, level, steps } = k
  const tile = k.slate, deck = k.flat, trim = k.warm
  const plan: XY[] = [[-X, F], [X, F], [X, YC - BAY], [X + OUT, YC - BAY], [X + OUT, YC + BAY], [X, YC + BAY], [X, B], [W, B], [W, T], [C, T], [C, N], [-C, N], [-C, T], [-W, T], [-W, B], [-X, B], [-X, YC + BAY], [-X - OUT, YC + BAY], [-X - OUT, YC - BAY], [-X, YC - BAY]]
  const w = sides(plan), south = w[0], plain = [8, 9, 10, 11, 12] // the north block and its notches have no architrave
  const north = (i: number) => i >= 6 && i <= 14

  // ---- walls: a stone basement (brick behind), the string course, buff brick, the painted entablature
  w.forEach((v, i) => { quad(north(i) ? brick : stone, v, 0, v.L, -G, -0.35); quad(brick, v, 0, v.L, 0, plain.includes(i) ? 9.25 : 8.9) })
  mould(stone, plan, D ? [[0, -0.42], [0.12, -0.35], [0.18, -0.35], [0.18, -0.08], [0, 0]] : [[0, -0.35], [0.16, -0.35], [0.16, 0], [0, 0]])
  if (D) {
    mould(trim, plan, [[0, 8.9], [0.1, 8.9], [0.1, 9.25], [0.18, 9.3], [0.18, 9.4], [0.04, 9.42]], plain)
    mould(trim, plan, [[0, 9.25], [0.04, 9.25], [0.04, 9.42]], plan.map((_, i) => i).filter((i) => !plain.includes(i)))
    mould(trim, plan, [[0.04, 9.42], [0.04, 10.2], [0.6, 10.24], [0.6, 10.42], [EV, 10.62], [EV, EZ]])
    w.forEach((v) => { // triglyphs, each under a bracket
      if (v.L < 1.5) return
      const n = Math.max(1, Math.round((v.L - 0.5) / 1.06)), st = (v.L - 0.5) / n
      for (let i = 0; i <= n; i++) { const s = 0.25 + st * i; box(trim, v, s - 0.2, s + 0.2, 9.46, 10.2, 0.1, { from: 0.04, top: null, bottom: true }); box(trim, v, s - 0.17, s + 0.17, 10.05, 10.24, 0.52, { from: 0.04, top: null, bottom: true }) }
    })
  } else mould(trim, plan, [[0.05, 8.9], [0.05, 10.15], [EV, 10.4], [EV, EZ]])

  // ---- the green tile roof, hipped round a flat deck
  const eave = off([[-X, F], [X, F], [X, B], [W, B], [W, T], [C, T], [C, N], [-C, N], [-C, T], [-W, T], [-W, B], [-X, B]], EV), top = off(eave, -RUN)
  eave.forEach((a, i) => { const j = (i + 1) % eave.length; tile.quad(at(a, EZ), at(eave[j], EZ), at(top[j], DECK), at(top[i], DECK)) })
  mould(trim, top, [[0.05, DECK - 0.05], [0.05, DECK + 0.22], [-0.25, DECK + 0.22], [-0.25, DECK]]); level(deck, off(top, -0.25), DECK)
  const cube = (p: Part, x: number, y: number, h: number, z0: number, z1: number, lid: Part | null) => { const r: XY[] = [[x - h, y - h], [x + h, y - h], [x + h, y + h], [x - h, y + h]]; for (const v of sides(r)) quad(p, v, 0, v.L, z0, z1); if (lid) level(lid, r, z1); return r }
  for (const [x, y] of o.vents) { cube(trim, x, y, 1.2, DECK, DECK + 1.3, null); const r = cube(trim, x, y, 1.42, DECK + 1.3, DECK + 1.42, null); if (D) { const [a, b, c, d] = r.map((q) => at(q, DECK + 1.3)); trim.quad(d, c, b, a) } r.forEach((a, i) => trim.tri(at(a, DECK + 1.42), at(r[(i + 1) % 4], DECK + 1.42), at([x, y], DECK + 2.2))) }
  if (o.box) cube(deck, ...o.box, 1.05, DECK, DECK + 1.5, deck)
  if (D) cube(brick, ...o.stack, 0.42, DECK, DECK + 1.2, trim)

  // ---- openings
  const cross = (v: Wall, s: number, wd: number, z0: number, z1: number, zt: number, y: number) => { quad(stone, v, s - 0.11, s + 0.11, z0, z1, y); quad(stone, v, s - wd / 2, s + wd / 2, zt - 0.08, zt + 0.08, y) }
  const rail = (v: Wall, s: number, wd: number, z: number, y: number) => { if (D) quad(stone, v, s - wd / 2, s + wd / 2, z - 0.04, z + 0.04, y) }
  const sill = (v: Wall, s: number, wd: number, z: number) => { if (D) box(stone, v, s - wd / 2 - 0.2, s + wd / 2 + 0.2, z - 0.18, z, 0.16, { bottom: true }) }
  const arched = (v: Wall, s: number, wd = 2.07, z0 = 5.45, zs = 7.33) => {
    const g = wd / 2 - 0.1, n = D ? 10 : 6, ring = (h: number, z: number): XY[] => [[s - h, z], [s + h, z], ...Array.from({ length: n + 1 }, (_, i): XY => [s + h * Math.cos((Math.PI * i) / n), zs + h * Math.sin((Math.PI * i) / n)])]
    poly(stone, v, ring(wd / 2, z0), 0.03); poly(win, v, ring(g, z0 + 0.06), 0.06); cross(v, s, wd - 0.2, z0, zs + wd / 2 - 0.16, zs, 0.1); rail(v, s, wd - 0.2, (z0 + zs) / 2, 0.09); sill(v, s, wd, z0)
    if (D) { const t = zs + wd / 2; poly(stone, v, [[s - 0.13, t], [s + 0.13, t], [s + 0.2, 8.9], [s - 0.2, 8.9]], 0.1); quad(brick, v, s - wd / 2 - 0.02, s + wd / 2 + 0.02, 4.42, 5.05, 0.05) }
  }
  const square = (v: Wall, s: number, wd: number, z0: number, z1: number, zt: number | null, mull = true) => {
    quad(stone, v, s - wd / 2, s + wd / 2, z0, z1, 0.03); const g = wd / 2 - 0.1
    quad(win, v, s - g, s + g, z0 + 0.06, z1 - 0.1, 0.06)
    if (mull && zt !== null) cross(v, s, wd, z0, z1, zt, 0.1); else if (zt !== null && D) quad(stone, v, s - g, s + g, zt - 0.07, zt + 0.07, 0.1)
    rail(v, s, wd, zt === null ? (z0 + z1) / 2 : (z0 + zt) / 2, 0.09); sill(v, s, wd, z0)
  }
  /** A basement window under a flat arch, cut off by the ground at `z0`. */
  const low = (v: Wall, s: number, z0: number) => {
    const n = D ? 6 : 4, head = (h: number, z: number, r: number): XY[] => Array.from({ length: n + 1 }, (_, i) => { const t = 1 - (2 * i) / n; return [s + h * t, z + r * (1 - t * t)] })
    poly(stone, v, [[s - 1.05, z0], [s + 1.05, z0], ...head(1.05, -1.32, 0.33)], 0.03); poly(win, v, [[s - 0.93, z0 + 0.06], [s + 0.93, z0 + 0.06], ...head(0.93, -1.42, 0.3)], 0.06)
    if (D) { quad(stone, v, s - 0.1, s + 0.1, z0, -1.05, 0.1); rail(v, s, 2, (z0 - 1.05) / 2, 0.09); poly(stone, v, [[s - 0.12, -0.99], [s + 0.12, -0.99], [s + 0.17, -0.42], [s - 0.17, -0.42]], 0.08) }
  }
  /** A brick strip and its painted capital. */
  const pier = (v: Wall, a: number, b: number, d = 0.2, ends = true) => {
    const s0 = Math.min(a, b), s1 = Math.max(a, b)
    if (!D) { quad(trim, v, s0, s1, 8.45, 8.9, 0.06); return }
    box(brick, v, s0, s1, 0, 8.45, d, { top: null, ends }); box(trim, v, s0, s1, 8.45, 8.72, d + 0.02, { top: null, bottom: true }); box(trim, v, s0 - 0.09, s1 + 0.09, 8.72, 8.9, d + 0.12, { top: null, bottom: true })
  }
  const disc = (v: Wall, s: number, y: number) => { if (D) poly(trim, v, Array.from({ length: 10 }, (_, i): XY => [s + 0.2 * Math.cos((i * Math.PI) / 5), 8.56 + 0.2 * Math.sin((i * Math.PI) / 5)]), y) }
  const corner = (v: Wall, a: number, b: number) => { pier(v, a, b); pier(v, b, b + Math.sign(b - a) * 0.35, 0.1); disc(v, (a + b) / 2, 0.23) }
  const pipe = (v: Wall, s: number, z0: number, y = 0.2) => { if (D) box(trim, v, s - 0.07, s + 0.07, z0, 10.2, y + 0.13, { from: y, top: null }) }

  // the south front: four bays each side of the portico, three under it
  const S = (x: number) => south.at(x)
  for (const d of [-1, 1]) {
    for (const x of [11.6, 15.35, 19.15, 22.95]) { arched(south, S(d * x)); square(south, S(d * x), 2.07, 1.25, 4.1, 3.3); low(south, S(d * x), o.foot.south(d * x)) }
    for (const x of [13.48, 17.25, 21.05]) pier(south, S(d * x) - 0.36, S(d * x) + 0.36)
    corner(south, S(d * X), S(d * (X - 1.85))); corner(south, S(d * 7.5), S(d * 9.35))
    pipe(south, S(d * 13.48), 0); pipe(south, S(d * 21.05), 0)
    arched(south, S(d * 4.65)); square(south, S(d * 4.65), 2.07, 1.25, 4.1, 3.3); pier(south, S(d * 2.4) - 0.36, S(d * 2.4) + 0.36)
  }
  arched(south, S(0))
  { // the south door
    const s = S(0), b = D ? 0.2 : 0.05
    box(stone, south, s - 1.65, s + 1.65, -0.25, 4.85, b, { top: null, ends: D }); if (D) { box(stone, south, s - 1.95, s + 1.95, 4.85, 5.25, 0.5, { bottom: true }); poly(stone, south, [[s - 0.18, 4.0], [s + 0.18, 4.0], [s + 0.26, 4.85], [s - 0.26, 4.85]], 0.3) }
    leaves(south, s, 0.9, -0.25, 2.66, [[s - 0.9, 2.8], [s + 0.9, 2.8], [s + 0.9, 3.9], [s - 0.9, 3.9]], b)
  }
  /** Pale panelled double doors with small lights, under a latticed fanlight. */
  function leaves(v: Wall, s: number, h: number, z0: number, z1: number, fan: XY[], b: number) {
    quad(trim, v, s - h, s + h, z0, z1, b + 0.02); poly(win, v, fan, b + 0.03)
    const y = b + (D ? 0.05 : 0.04)
    for (const d of [-1, 1]) { const m = s + d * h * 0.5; quad(stone, v, m - h * 0.46, m + h * 0.46, z0 + 0.04, z1 - 0.04, y); if (D) { quad(win, v, m - h * 0.3, m + h * 0.3, z1 - 0.85, z1 - 0.25, y + 0.02); for (const t of [-0.12, 0.12]) quad(trim, v, m + h * t - 0.03, m + h * t + 0.03, z0 + 0.35, z1 - 1.05, y + 0.02); quad(stone, v, m - 0.03, m + 0.03, z1 - 0.85, z1 - 0.25, y + 0.04) } }
    if (D) { const zb = fan[0][1], zt = fan[Math.floor(fan.length / 2)][1] - 0.12, n = 4, c = (2 * h) / n; for (let i = 0; i < n; i++) { const a = s - h + c * i; bar(v, [a, zb], [a + c, zt], 0.06, b + 0.06, stone); bar(v, [a + c, zb], [a, zt], 0.06, b + 0.06, stone) } }
  }

  // the two ends: five bays, the middle one standing forward under a gablet
  for (const e of [1, -1] as const) {
    const i = e > 0 ? 1 : 15, A = w[i], M = w[i + 2], Z = w[i + 4], foot = e > 0 ? o.foot.east : o.foot.west
    for (const d of [-1, 1]) {
      const v = (d < 0) === (e > 0) ? A : Z, s = (y: number) => v.at(YC + d * y)
      for (const y of [4.45, 8.2]) { arched(v, s(y)); square(v, s(y), 2.07, 1.25, 4.1, 3.3); low(v, s(y), foot) }
      pier(v, s(6.32) - 0.36, s(6.32) + 0.36); pipe(v, s(6.32), 0); corner(v, s((B - F) / 2), s((B - F) / 2 - 1.85))
      pier(M, M.at(YC + d * BAY), M.at(YC + d * (BAY - 1.05))); disc(M, M.at(YC + d * (BAY - 0.52)), 0.23)
    }
    const m = M.at(YC)
    arched(M, m, 2.34, 5.4, 7.75)
    // its gablet
    const H = BAY + EV, AP = 12.25, fr = EV, bk = EV - OUT - (AP - EZ) / SL, P = (x: number, z: number, y: number) => M.P(m + x, z, y)
    trim.quad(P(-H, EZ, EV), P(H, EZ, EV), P(H, EZ, 0), P(-H, EZ, 0)) // the shelf the gablet stands on
    poly(brick, M, [[m - H + 0.4, EZ], [m + H - 0.4, EZ], [m, AP - 0.25]], 0.1)
    rake(M, m, H, AP, fr, 0.1, 0.32); tile.quad(P(-H, EZ, fr), P(0, AP, fr), P(0, AP, bk), P(-H, EZ, EV - OUT)); tile.quad(P(0, AP, fr), P(H, EZ, fr), P(H, EZ, EV - OUT), P(0, AP, bk))
    if (D) acro(M, m, AP, fr)
    if (e === o.porch) porch(M, m); else { square(M, m, 2.07, 1.25, 4.1, 3.3); low(M, m, foot) }
  }
  /** Raking cornices from (±H, eaves) to the apex, `t` deep, with their brackets and soffit. */
  function rake(v: Wall, m: number, H: number, AP: number, o1: number, o0: number, t: number, z = EZ) {
    const sl = (AP - z) / H, a = t / sl
    for (const d of [-1, 1]) {
      const P = (x: number, zz: number, y: number) => v.P(m + d * x, zz, y), q = (A1: V3, B1: V3, C1: V3, E1: V3) => (d > 0 ? trim.quad(A1, B1, C1, E1) : trim.quad(B1, A1, E1, C1))
      q(P(0, AP - t, o1), P(H - a, z, o1), P(H, z, o1), P(0, AP, o1)); q(P(0, AP - t, o0), P(H - a, z, o0), P(H - a, z, o1), P(0, AP - t, o1))
      if (D) { const n = Math.round((H - a - 0.5) / 0.75); for (let i = 0; i < n; i++) { const x = 0.45 + i * 0.75, zz = (u: number) => AP - t - sl * u, x1 = x + 0.26, b = o1 - 0.2; q(P(x, zz(x) - 0.17, b), P(x1, zz(x1) - 0.17, b), P(x1, zz(x1), b), P(x, zz(x), b)); q(P(x, zz(x) - 0.17, o0), P(x1, zz(x1) - 0.17, o0), P(x1, zz(x1) - 0.17, b), P(x, zz(x) - 0.17, b)); q(P(x, zz(x) - 0.17, o0), P(x, zz(x) - 0.17, b), P(x, zz(x), b), P(x, zz(x), o0)); q(P(x1, zz(x1) - 0.17, b), P(x1, zz(x1) - 0.17, o0), P(x1, zz(x1), o0), P(x1, zz(x1), b)) } }
    }
  }
  function acro(v: Wall, m: number, z: number, y: number) { box(tile, v, m - 0.11, m + 0.11, z - 0.1, z + 0.12, y + 0.02, { from: y - 0.22, back: true }); const c = v.xy(m, y - 0.1); lathe(tile, c[0], c[1], [[0.1, z + 0.12 + G], [0.09, z + 0.24 + G], [0, z + 0.32 + G]], 6) }

  /** A plain Roman Doric column. */
  function doric(x: number, y: number, z0: number, z1: number, r: number, p = stone) {
    const sq = (h: number, a: number, b: number, under: boolean) => { const c: XY[] = [[x - h, y - h], [x + h, y - h], [x + h, y + h], [x - h, y + h]]; for (const v of sides(c)) quad(p, v, 0, v.L, a, b); if (under) { const [q0, q1, q2, q3] = c.map((q) => at(q, a)); p.quad(q3, q2, q1, q0) } else level(p, c, b) }
    const pr = (q: XY[]): XY[] => q.map(([a, z]) => [a, z + G]), sg = D ? 14 : 8, u = r / 0.6
    sq(r * 1.45, z1 - 0.2 * u, z1, true)
    if (!D) { lathe(p, x, y, pr([[r, z0], [r * 0.8, z1 - 0.2 * u]]), sg); return }
    sq(r * 1.35, z0, z0 + 0.18 * u, false); lathe(p, x, y, pr([[r * 1.25, z0 + 0.18 * u], [r * 1.25, z0 + 0.34 * u], [r, z0 + 0.42 * u]]), sg)
    lathe(p, x, y, pr([[r, z0 + 0.42 * u], [r * 0.97, z0 + (z1 - z0) * 0.35], [r * 0.79, z1 - 0.75 * u]]), sg)
    lathe(p, x, y, pr([[r * 0.88, z1 - 0.78 * u], [r * 0.88, z1 - 0.68 * u], [r * 0.79, z1 - 0.66 * u], [r * 0.8, z1 - 0.42 * u], [r * 1.25, z1 - 0.2 * u]]), sg)
  }

  /** The end entrance: two pairs of columns under a broken-based pediment, a segmental door behind. */
  function porch(v: Wall, m: number) {
    const DP = 1.95, zf = -0.55, b = D ? 0.1 : 0.05, fan: XY[] = [[m - 1.12, 2.1], [m + 1.12, 2.1], ...Array.from({ length: D ? 7 : 3 }, (_, i): XY => { const t = 1 - (2 * i) / (D ? 6 : 2); return [m + 1.12 * t, 2.72 + 0.46 * (1 - t * t)] })]
    box(stone, v, m - 1.55, m + 1.55, zf, 4.0, b, { top: null, ends: D }); leaves(v, m, 1.12, zf, 1.95, fan, b)
    for (const d of [-1, 1]) {
      const s = m + d * 1.95
      box(stone, v, s - 0.45, s + 0.45, -G, zf, DP + 0.15)
      for (const y of D ? [0.42, DP - 0.35] : [DP - 0.35]) { const [x0, y0] = v.xy(s, y); doric(x0, y0, zf, 3.05, 0.32) }
      box(stone, v, s - 0.38, s + 0.38, 3.05, 3.72, DP, { top: null, bottom: true }); box(trim, v, s - 0.62, s + 0.62, 3.72, 4.05, DP + 0.25, { bottom: true })
    }
    box(stone, v, m - 1.57, m + 1.57, 3.3, 3.72, 0.4, { top: null, bottom: true, ends: false }); box(trim, v, m - 1.33, m + 1.33, 3.72, 4.05, 0.45, { bottom: true, ends: false })
    const H = 2.62, AP = 5.1, P = (x: number, z: number, y: number) => v.P(m + x, z, y)
    rake(v, m, H, AP, DP + 0.3, 0, 0.3, 4.05); tile.quad(P(-H, 4.05, DP + 0.3), P(0, AP, DP + 0.3), P(0, AP, 0), P(-H, 4.05, 0)); tile.quad(P(0, AP, DP + 0.3), P(H, 4.05, DP + 0.3), P(H, 4.05, 0), P(0, AP, 0))
    steps(v, m - 1.5, m + 1.5, -2.05, zf, DP - 0.2, 0.32, D ? 5 : 3, DP + 0.15)
  }

  // ---- the north side: the wings' three bays, the middle block's eight windows a floor
  for (const d of [-1, 1]) {
    const v = d > 0 ? w[6] : w[14], s = (x: number) => v.at(d * x), foot = d > 0 ? o.foot.north : o.foot.west
    for (const x of [15.87, 19.52, 23.17]) { arched(v, s(x)); square(v, s(x), 2.07, 1.25, 4.1, 3.3); low(v, s(x), foot) }
    for (const x of [17.7, 21.35]) pier(v, s(x) - 0.36, s(x) + 0.36)
    corner(v, s(X), s(X - 1.65)); corner(v, s(W), s(W + 1.6))
    const e = d > 0 ? w[9] : w[11], n = d > 0 ? w[8] : w[12]
    for (const y of [11.6, 13.65]) { square(e, e.at(y), 1.12, 5.4, 8.45, 7.78, false); square(e, e.at(y), 1.12, 1.5, 3.95, null); square(e, e.at(y), 1.12, Math.max(-3.27, foot), -1, null) }
    if (D) for (const [a, b] of [[6.4, 7.8], [3.2, 5], [-0.6, 1.2]]) square(n, n.L / 2, 0.95, a, b, null)
  }
  { const v = w[10]
    for (const x of [1.35, 3.25, 6.05, 7.95]) for (const d of [-1, 1]) { const s = v.at(d * x); square(v, s, 1.12, 5.4, 8.45, 7.78, false); square(v, s, 1.12, 1.5, 3.95, null); square(v, s, 1.12, Math.max(-3.27, o.foot.north), -1, null) }
    for (const d of [-1, 1]) pipe(v, v.at(d * 4.65), -G + 0.1, 0) }

  // ---- the south portico: four Doric columns on a stone platform, a brick-faced pediment
  const PW = 7.15, PF = -15.0, zf = -0.25, ent: XY[] = [[-PW, PF], [PW, PF], [PW, F], [-PW, F]], es = sides(ent), f = es[0], m = f.L / 2
  for (const x of [-6.65, -2.2, 2.2, 6.65]) doric(x, PF + 0.55, zf, 9.15, 0.6)
  mould(trim, ent, D ? [[0, 9.15], [0, 9.6], [0.08, 9.64], [0.08, 9.74], [0, 9.76], [0, 10.18]] : [[0, 9.15], [0, 10.18]], [2])
  mould(trim, ent, D ? [[0, 10.18], [0.2, 10.2], [0.2, 10.38], [0.62, 10.4], [0.75, 10.62], [0.75, EZ], [0, EZ]] : [[0, 10.18], [0.75, 10.42], [0.75, EZ], [0, EZ]], [2])
  if (D) for (const v of [es[0], es[1], es[3]]) { const n = Math.round(v.L / 0.62), st = v.L / n; for (let i = 0; i < n; i++) box(trim, v, st * (i + 0.5) - 0.13, st * (i + 0.5) + 0.13, 10.22, 10.4, 0.55, { from: 0.2, top: null, bottom: true }) }
  { const [a, b, c, d] = ent.map((q) => at(q, 9.15)); trim.quad(d, c, b, a) }
  const HP = PW + EV, AP = 13.85, fy = PF - EV, ry = F - EV + (AP - EZ) / SL
  poly(brick, f, [[m - HP + 1.1, EZ], [m + HP - 1.1, EZ], [m, AP - 0.45]], 0); rake(f, m, HP, AP, EV, 0, 0.5)
  tile.quad(at([-HP, fy], EZ), at([0, fy], AP), at([0, ry], AP), at([-HP, F - EV], EZ)); tile.quad(at([0, fy], AP), at([HP, fy], EZ), at([HP, F - EV], EZ), at([0, ry], AP))
  if (D) acro(f, m, AP, EV)
  { const r: XY[] = [[-7.6, PF - 0.4], [7.6, PF - 0.4], [7.6, F], [-7.6, F]], v = sides(r); for (const i of [0, 1, 3]) quad(stone, v[i], 0, v[i].L, -G, zf); level(stone, r, zf)
    const a = v[0], c = a.L / 2
    for (const d of [-1, 1]) box(stone, a, c + d * 3.55 - 0.7, c + d * 3.55 + 0.7, -G, zf, 1.6)
    const n = Math.round((zf - o.stair) / 0.165); steps(a, c - 2.85, c + 2.85, o.stair, zf, 0.2, D ? 0.3 : 0.9, D ? n : 4, 1.6) }

  await writeLod(o.id, o.name, [
    { part: brick, material: finish('buff-brick', 0xd2c6b4) }, { part: stone, material: finish('limestone', 0xe7e0d0) }, { part: trim, material: finish('painted-entablature', 0xb4afa4) },
    { part: tile, material: finish('green-tile', 0x9bae7c) }, { part: deck, material: finish('pale-roof-deck', 0xc6cbcb) }, { part: win, material: { ...windowVariant(2, 0x6b7f8e), name: PALETTE.window.name } },
  ], {}, D)
  console.log(Object.entries({ brick, stone, trim, tile, deck, win }).map(([n, p]) => `${n}:${p.triangles}`).join(' '))
}

const EAST_DUKE: Twin = { id: 'dur-east-duke', name: 'East Duke Building', G: 2.3, porch: -1, foot: { south: () => -1.75, west: -1.8, east: -1.8, north: -1.8 }, stair: -1.9, vents: [[-14.2, 0.9], [14.2, 0.9], [0.1, 7.9]], stack: [-0.3, 2.3] }
if (import.meta.main) { await twin(false, EAST_DUKE); await twin(true, EAST_DUKE) }
