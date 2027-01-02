/**
 * Baldwin Auditorium, Duke University East Campus, Durham, North Carolina
 * (1927) — original procedural geometry, CC0-1.0, no textures.
 * bun generators/dur-baldwin-auditorium.ts writes both levels. It also exports
 * `georgian`, the kit for East Campus's red brick and Vermont marble (rings of
 * wall, cornices, parapets, Ionic columns, round-headed windows, quoins, steps,
 * carved capitals), which dur-lilly-library.ts builds with.
 *
 * Frame: x, y, z up, metres, turned to bearing 1.4; the portico looks to -y,
 * down the lawn. The origin is 36.00906, -78.914635. Heights in the code are
 * above the paving at the foot of the steps, which stands 2.9 m over the
 * lowest ground, at the north-west corner (map terrain, z13, the finest there
 * is here). `elevation` is 0.
 *
 * What makes it read as itself: a low, broad dome of mottled grey clay tile
 * with a green copper lantern ring, dark stepped copper round its foot, a
 * brick drum over two tiers of cross-shaped brick walls with cut corners, and
 * a six-column Ionic portico under a pediment.
 *
 * Evidence
 *  - OpenStreetMap (ODbL): way/625121109, the plan and position.
 *  - NC OneMap orthophotos of 2010 to the latest ("NC OneMap terms: free and
 *    unrestricted use"), https://services.nconemap.gov/secure/rest/services/Imagery/Orthoimagery_Latest/ImageServer:
 *    the tiers, the cut corners, the drum, the roofs. They lean different
 *    ways, so the 2010 one shows the west arm's wall and the 2016-19 one the
 *    east arm's: three windows between pale pilasters on each.
 *  - Photos, Wikimedia Commons, all of the front:
 *     https://commons.wikimedia.org/wiki/File:2009-04-18_Volvo_in_front_of_Baldwin_Auditorium.jpg (Ildar Sagdejev, CC BY-SA 4.0)
 *     https://commons.wikimedia.org/wiki/File:Baldwin.jpg (Bluedog423, public domain, 2006)
 *     https://commons.wikimedia.org/wiki/File:Baldwin_Auditorium,_East_Campus,_Duke_University,_Durham,_NC_(48960460023).jpg (Warren LeMay, CC0, 2019)
 *  - Office of Horace Trumbauer, 1927; renovated by Pfeiffer Partners, 2013:
 *    Duke Directory of Buildings, 2017 draft
 *    (https://facilities.duke.edu/sites/default/files/Building-Landscape-Directory-Feb-draft-2017-compressed.pdf).
 *    Julian Abele as its designer: https://ncarchitects.lib.ncsu.edu/buildings/B001154
 *    (which dates it 1930) and https://today.duke.edu/2017/01/day-view-duke-university-designs-julian-abele-and-trumbauer-co
 *  - The dome's covering ("a signature dome clad in Ludowici clay tiles"):
 *    https://www.studiodsk.com/project-process/duke-university-lilly-library.
 *
 * Heights: pinhole cameras solved together for the three photos, on the plan.
 * They agree within about 0.2 m on the portico and 0.4 m higher up: floor 0.9,
 * capitals 9.5, pediment 15.0, first tier 14.65, second tier 18.6. The drum
 * and dome (tile from 22.1, top 28.0) are read off the 2009 photo alone, to
 * about 0.4 m. No published height and no lidar exist to check them.
 * Estimated: the side and back walls, which no open photo shows. The arms'
 * three windows and pilasters are placed from the aerials and take the front
 * windows' shape; the corner blocks' tall surrounds are half hidden by
 * magnolias in the photos; the back is left as plain brick under its cornice.
 *
 * Nothing here is bare metal: the dome is tile, the copper is brown or green.
 * AUDITORIUM, carved on the frieze, is traced in the detail model only, beyond
 * STYLE.md "Famous signs", at the user's wish.
 * Left out: the arcades to the halls either side (separate structures), the
 * stair rails, dome tiles, lamps and the statue on the lawn. Night: windows
 * glow; no night photo was found.
 */
import { Part, type V3 } from './mesh'
import { finish, PALETTE, windowVariant } from './palette'
import { inset, lathe, triangulate, type XY } from './chi-aon-center'
import { writeLod } from './clt-stadium-kit'
import { gothic, type Wall } from './dur-allen-building'
import { Pen, type Pt } from './lettering'

/** East Campus's own colours. */
export const EAST = { brick: finish('east-campus-brick', 0xa66a5b), marble: finish('vermont-marble', 0xe8e3d7), copper: finish('green-copper', 0x9dbcb0) }

/** Roman capitals, cap height 1, each about its own middle: carved letters as centre-lines. */
const CAPS: Record<string, (p: Pen) => void> = {
  A: (p) => { p.moveTo([-0.42, 0]).lineTo([0, 1]).lineTo([0.42, 0]); p.moveTo([-0.25, 0.36]).lineTo([0.25, 0.36]) },
  B: (p) => { p.moveTo([-0.26, 0]).lineTo([-0.26, 1]).lineTo([0, 1]).arc([0, 0.76], -Math.PI, 5).lineTo([-0.26, 0.52]); p.moveTo([0, 0.52]).arc([0, 0.26], -Math.PI, 5).lineTo([-0.26, 0]) },
  D: (p) => { p.moveTo([-0.36, 0]).lineTo([-0.36, 1]).lineTo([-0.08, 1]).arc([-0.08, 0.5], -Math.PI, 8).lineTo([-0.36, 0]) },
  I: (p) => { p.moveTo([0, 0]).lineTo([0, 1]) },
  L: (p) => { p.moveTo([-0.24, 1]).lineTo([-0.24, 0]).lineTo([0.28, 0]).lineTo([0.28, 0.14]) },
  M: (p) => { p.moveTo([-0.46, 0]).lineTo([-0.34, 1]).lineTo([0, 0.06]).lineTo([0.34, 1]).lineTo([0.46, 0]) },
  O: (p) => { p.circle([0, 0.5], 0.46, 0.5, 14) },
  R: (p) => { p.moveTo([-0.28, 0]).lineTo([-0.28, 1]).lineTo([0, 1]).arc([0, 0.75], -Math.PI, 5).lineTo([-0.28, 0.5]); p.moveTo([0, 0.5]).lineTo([0.36, 0]) },
  T: (p) => { p.moveTo([0, 0]).lineTo([0, 1]); p.moveTo([-0.38, 0.88]).lineTo([-0.38, 1]).lineTo([0.38, 1]).lineTo([0.38, 0.88]) },
  U: (p) => { p.moveTo([-0.36, 1]).lineTo([-0.36, 0.36]).arc([0, 0.36], Math.PI, 7).lineTo([0.36, 1]) },
  Y: (p) => { p.moveTo([-0.38, 1]).lineTo([0, 0.46]).lineTo([0, 0]); p.moveTo([0.38, 1]).lineTo([0, 0.46]) },
}

type RoundOptions = { f?: number; bars?: boolean; key?: boolean; blind?: boolean; foot?: number; off?: number }

/** The Allen Building's wall kit (its `stone` part is the brick, `lime` the marble) and what a Georgian front needs beside it. */
export function georgian(D: boolean, G: number) {
  const k = gothic(D, G), { stone: brick, lime: marble, win, wall, quad, poly, box, bar } = k
  const at = ([x, y]: XY, z: number): V3 => [x, y, z + G]
  const sides = (r: XY[]) => r.map((a, i) => wall(a, r[(i + 1) % r.length]))
  /** A counter-clockwise ring moved out by d (in, when negative). */
  const off = (r: XY[], d: number) => (d ? inset(r, -d) : r)
  /** A moulding round a ring: (out, z) points from the bottom up; `skip` names edges, by index, that need none. */
  const mould = (p: Part, r: XY[], prof: XY[], skip: number[] = []) => {
    const q = prof.map(([o]) => off(r, o))
    for (let i = 0; i < r.length; i++) if (!skip.includes(i)) for (let e = 0, j = (i + 1) % r.length; e + 1 < prof.length; e++) p.quad(at(q[e][i], prof[e][1]), at(q[e][j], prof[e][1]), at(q[e + 1][j], prof[e + 1][1]), at(q[e + 1][i], prof[e + 1][1]))
  }
  const level = (p: Part, r: XY[], z: number) => { for (const t of triangulate(r)) { const [a, b, c] = t.map((i) => at(r[i], z)); p.tri(a, b, c) } }
  /** Dentils or modillions under a cornice: `z1` is the soffit they hang from. */
  const teeth = (w: Wall, s0: number, s1: number, z0: number, z1: number, wd: number, pitch: number, out: number, from = 0) => {
    if (!D) return
    const n = Math.max(1, Math.round((s1 - s0) / pitch)), st = (s1 - s0) / n
    for (let i = 0; i < n; i++) box(marble, w, s0 + st * (i + 0.5) - wd / 2, s0 + st * (i + 0.5) + wd / 2, z0, z1, out, { from, top: null, bottom: true })
  }
  /** A main cornice round a ring from z0 to z1. */
  const cornice = (r: XY[], z0: number, z1: number, out: number, skip: number[] = []) => {
    const h = z1 - z0
    mould(marble, r, D ? [[0, z0], [out * 0.22, z0], [out * 0.22, z0 + h * 0.55], [out * 0.85, z0 + h * 0.55], [out * 0.85, z0 + h * 0.75], [out, z1 - h * 0.08], [out, z1], [0, z1]] : [[0, z0 + h * 0.3], [out, z0 + h * 0.5], [out, z1], [0, z1]], skip)
  }
  /** A string course. */
  const course = (r: XY[], z0: number, z1: number, out: number, skip: number[] = []) => mould(marble, r, D ? [[0, z0], [out, z0], [out, z1], [0, z1]] : [[out, z0], [out, z1], [0, z1]], skip)
  /** The coping and the inner face of a parapet whose outer wall already reaches z1 - h. */
  const coping = (r: XY[], z1: number, h: number, roof: number, t: number, out: number, skip: number[] = [], inner = brick) => {
    mould(marble, r, D ? [[0, z1 - h], [out, z1 - h], [out, z1], [-t, z1]] : [[out, z1 - h], [out, z1], [-t, z1]], skip)
    mould(inner, r, [[-t, z1], [-t, roof]], skip)
  }
  const semi = (c: number, r: number, zs: number, n: number): Pt[] => Array.from({ length: n + 1 }, (_, i) => [c + r * Math.cos((Math.PI * i) / n), zs + r * Math.sin((Math.PI * i) / n)])
  /** A round-headed opening `wd` wide: sill z0, springing zs, in a moulded surround `f` wide that runs down to `foot`. */
  const round = (w: Wall, s: number, wd: number, z0: number, zs: number, o: RoundOptions = {}) => {
    const f = o.f ?? 0.36, b = o.off ?? 0, n = D ? 10 : 6, foot = o.foot ?? z0, h = wd / 2
    const inn: Pt[] = [[s - h, z0], [s + h, z0], ...semi(s, h, zs, n)], out: Pt[] = [[s - h - f, foot], [s + h + f, foot], ...semi(s, h + f, zs, n)], pane = o.blind ? marble : win
    if (D) {
      const m = inn.length, pf = b + 0.16
      for (let i = 0; i < m; i++) {
        const j = (i + 1) % m
        marble.quad(w.P(...out[i], pf), w.P(...out[j], pf), w.P(...inn[j], pf), w.P(...inn[i], pf))
        marble.quad(w.P(...inn[i], pf), w.P(...inn[j], pf), w.P(...inn[j], b + 0.04), w.P(...inn[i], b + 0.04))
        marble.quad(w.P(...out[j], pf), w.P(...out[i], pf), w.P(...out[i], b), w.P(...out[j], b))
      }
      poly(pane, w, inn, b + 0.04)
      if (o.key !== false) box(marble, w, s - 0.17, s + 0.17, zs + h - 0.06, zs + h + f + 0.22, b + 0.28, { bottom: true })
    } else { poly(marble, w, out, b + 0.03); if (!o.blind) poly(win, w, inn, b + 0.07) }
    if (o.blind || !D || o.bars === false) return
    const y = b + 0.07, t = 0.07
    for (const d of [-1, 1]) { bar(w, [s + d * wd / 6, z0], [s + d * wd / 6, zs], t, y); bar(w, [s + (d * h) * 0.5, zs + h * 0.45], [s + (d * h) * 0.74, zs + h * 0.66], t, y) }
    for (const [z, e] of [[zs, t], [(z0 + zs) / 2, 0.11], [z0 + (zs - z0) * 0.25, t], [z0 + (zs - z0) * 0.75, t]]) bar(w, [s - h, z], [s + h, z], e, y)
    const a = semi(s, h * 0.67, zs, 6); for (let i = 0; i < 6; i++) bar(w, a[i], a[i + 1], t, y)
  }
  /** A square-headed sash window under a splayed keystone. */
  const sash = (w: Wall, s: number, wd: number, z0: number, z1: number) => {
    quad(win, w, s - wd / 2, s + wd / 2, z0, z1, 0.05)
    if (!D) return
    for (const d of [-1, 1]) quad(marble, w, s + d * (wd / 2) - 0.05, s + d * (wd / 2) + 0.05, z0, z1, 0.08)
    for (const z of [z1 - 0.05, (z0 + z1) / 2]) quad(marble, w, s - wd / 2, s + wd / 2, z - 0.05, z + 0.05, 0.08)
    quad(marble, w, s - 0.035, s + 0.035, z0, z1, 0.08); box(marble, w, s - wd / 2 - 0.15, s + wd / 2 + 0.15, z0 - 0.17, z0, 0.14, { bottom: true })
    poly(marble, w, [[s - 0.13, z1], [s + 0.13, z1], [s + 0.2, z1 + 0.42], [s - 0.2, z1 + 0.42]], 0.07)
  }
  /** A pair of carved swags hung from three knots, `wd` wide, its top at z. */
  const swag = (w: Wall, s: number, z: number, wd = 1.75) => {
    if (!D) return
    const h = wd / 4, a = [180, 225, 270, 315, 360].map((v) => (v * Math.PI) / 180)
    for (const c of [s - h, s + h]) for (let i = 0; i < 4; i++) { const t = [0.05, 0.17, 0.2, 0.17, 0.05], P = (j: number, e: number) => w.P(c + (h - 0.08) * Math.cos(a[j]), z - 0.06 + 0.3 * Math.sin(a[j]) + e * t[j] * 0.5, 0.07); marble.quad(P(i, -1), P(i + 1, -1), P(i + 1, 1), P(i, 1)) }
    for (const c of [s - 2 * h, s, s + 2 * h]) poly(marble, w, [[c - 0.09, z - 0.42], [c + 0.09, z - 0.42], [c + 0.04, z], [c - 0.04, z]], 0.075)
  }
  /** Long and short quoins up a wall between s0 and s1; `long` says which ends the long stones reach past, by `more`. */
  const quoins = (w: Wall, s0: number, s1: number, z0: number, z1: number, long: [boolean, boolean], n = 11, more = 0.28) => {
    if (!D) { quad(marble, w, s0 - (long[0] ? more / 2 : 0), s1 + (long[1] ? more / 2 : 0), z0, z1, 0.04); return }
    const h = (z1 - z0) / n
    quad(marble, w, s0, s1, z0, z1, 0.03) // the joints
    for (let i = 0; i < n; i++) { const e = i % 2 ? 0 : more; quad(marble, w, s0 - (long[0] ? e : 0), s1 + (long[1] ? e : 0), z0 + h * i + 0.035, z0 + h * (i + 1) - 0.035, 0.06) }
  }
  /** An Ionic column, its volutes facing along `n` (a unit vector in plan). */
  const ionic = (x: number, y: number, z0: number, z1: number, r: number, n: XY) => {
    const e = Math.abs(n[0]) > 0.5, zc = z1 - 0.62, sg = D ? 12 : 8, prof = (q: XY[]) => q.map(([a, z]): XY => [a, z + G])
    const block = (a: number, b: number, za: number, zb: number, under = false) => { const [hx, hy] = e ? [b, a] : [a, b]; for (const w of sides([[x - hx, y - hy], [x + hx, y - hy], [x + hx, y + hy], [x - hx, y + hy]])) quad(marble, w, 0, w.L, za, zb); const q: XY[] = [[x - hx, y - hy], [x + hx, y - hy], [x + hx, y + hy], [x - hx, y + hy]]; if (under) { const [a0, b0, c0, d0] = q.map((v) => at(v, za)); marble.quad(d0, c0, b0, a0) } else level(marble, q, zb) }
    if (!D) { lathe(marble, x, y, prof([[r, z0], [r * 0.86, zc]]), sg); block(r * 1.5, r * 1.05, zc, z1, true); return }
    block(r * 1.38, r * 1.38, z0, z0 + 0.16)
    lathe(marble, x, y, prof([[r * 1.3, z0 + 0.16], [r * 1.34, z0 + 0.27], [r * 1.1, z0 + 0.4], [r, z0 + 0.52]]), sg)
    lathe(marble, x, y, prof([[r, z0 + 0.52], [r * 0.98, z0 + 3], [r * 0.85, zc + 0.12]]), sg)
    block(r * 1.4, r * 1.02, z1 - 0.32, z1, true)
    const v = r * 0.5, m = 8
    for (const d of [-1, 1]) {
      const P = (i: number, o: number): V3 => { const a = (i * 2 * Math.PI) / m, u = d * r * 1.08 + v * Math.cos(a), z = z1 - 0.34 + v * 0.95 * Math.sin(a) - 0.05; return e ? [x + o, y + u, z + G] : [x + u, y - o, z + G] }
      const O = r * 1.06
      for (let i = 0; i < m; i++) { marble.quad(P(i, O), P(i, -O), P(i + 1, -O), P(i + 1, O)); if (i > 0 && i < m - 1) { marble.tri(P(0, O), P(i, O), P(i + 1, O)); marble.tri(P(0, -O), P(i + 1, -O), P(i, -O)) } }
    }
  }
  /** Steps down from z1 to z0 in front of a wall, starting `o` out from it, and the floor behind them; steps that run out past `cheek`, where the blocks beside them end, get end faces. */
  const steps = (w: Wall, s0: number, s1: number, z0: number, z1: number, o: number, run: number, n: number, cheek: number) => {
    quad(marble, w, s0, s1, z1 - (z1 - z0) / n, z1, o); marble.quad(w.P(s0, z1, o), w.P(s1, z1, o), w.P(s1, z1, 0), w.P(s0, z1, 0))
    for (let i = 1; i < n; i++) { const h = (z1 - z0) / n, z = z1 - h * i, a = o + run * (i - 1), b = o + run * i; quad(marble, w, s0, s1, i === n - 1 ? -G : z - h, z, b); marble.quad(w.P(s0, z, b), w.P(s1, z, b), w.P(s1, z, a), w.P(s0, z, a)); if (b > cheek) { marble.quad(w.P(s0, -G, a), w.P(s0, -G, b), w.P(s0, z, b), w.P(s0, z, a)); marble.quad(w.P(s1, -G, b), w.P(s1, -G, a), w.P(s1, z, a), w.P(s1, z, b)) } }
  }
  /** Carved capitals on a wall: each letter with its middle, in metres along the wall; front faces only. */
  const carve = (p: Part, w: Wall, letters: [string, number][], z: number, cap: number, o: number, wt = 0.1) => {
    if (!D) return
    for (const [c, s] of letters) {
      const pen = new Pen(); CAPS[c](pen)
      for (const q of pen.paths) for (let i = 0; i + 1 < q.length; i++) bar(w, [s + q[i][0] * cap, z + q[i][1] * cap], [s + q[i + 1][0] * cap, z + q[i + 1][1] * cap], wt * cap, o, p)
    }
  }
  return { ...k, brick, marble, at, sides, off, mould, level, teeth, cornice, course, coping, round, sash, swag, quoins, ionic, steps, carve }
}

const G = 2.9, CX = 0.2, CY = 1.4

async function build(D: boolean) {
  const k = georgian(D, G), { brick, marble, win, wall, quad, poly, box, up, at, sides, off, mould, level, teeth, cornice, course, coping, round, ionic, steps, carve } = k
  const tile = k.slate, bronze = k.flat, green = k.warm
  /** A cross with cut corners: half length and half width of its arms (x, y), and the cut's end on each. */
  const cross = (lx: number, ly: number, ax: number, ay: number, cut: number): XY[] => {
    const q: XY[] = [[ax, -ly], [ax, -ay - cut], [ax + cut, -ay], [lx, -ay]]
    const r: XY[] = [...q, ...q.map(([x, y]): XY => [x, -y]).reverse(), ...q.map(([x, y]): XY => [-x, -y]), ...q.map(([x, y]): XY => [-x, y]).reverse()]
    return r.map(([x, y]) => [x + CX, y + CY])
  }
  const turned = (p: Part, q: XY[], seg: number) => lathe(p, CX, CY, q.map(([r, z]): XY => [r, z + G]), seg)

  // ---- the walls: a cross with a lower block in each corner, all under one cornice
  const X = 16.5, B = 15.1, F = -17.2, N = 20.1, AX = 9.15, S0 = CY - 9.4, S1 = CY + 9.4, NB = 18.7
  const plan: XY[] = [[CX - B, F], [CX + B, F], [CX + B, S0], [CX + X, S0], [CX + X, S1], [CX + B, S1], [CX + B, NB], [CX + AX, NB], [CX + AX, N], [CX - AX, N], [CX - AX, NB], [CX - B, NB], [CX - B, S1], [CX - X, S1], [CX - X, S0], [CX - B, S0]]
  const face = sides(plan), front = face[0], fx = (x: number) => front.at(x + CX)
  for (const w of face) { quad(brick, w, 0, w.L, 0.9, 10.1); quad(marble, w, 0, w.L, -G, 0.9, 0.1) }
  mould(marble, plan, [[0.1, 0.9], [0, 0.9]])
  mould(marble, plan, [[0.05, 9.4], [0.05, 10.2]]); if (D) mould(marble, plan, [[0, 9.4], [0.05, 9.4]])
  cornice(plan, 10.15, 11, 0.5); coping(plan, 11.35, 0.35, 10.9, 0.5, 0, [], marble); level(tile, off(plan, -0.5), 10.9)
  for (const i of [1, 3, 5, 11, 13, 15]) teeth(face[i], 0.1, face[i].L - 0.1, 10.4, 10.62, 0.24, 0.56, 0.28)
  for (const [a, b] of [[-B, -9.4], [9.4, B]]) teeth(front, fx(a), fx(b), 10.4, 10.62, 0.24, 0.56, 0.28)
  const pilaster = (w: Wall, s: number, wd: number) => box(marble, w, s - wd / 2, s + wd / 2, 0.9, 9.4, 0.14, { top: null, ends: D })
  // the arms' side walls: three tall windows between pilasters
  for (const i of [3, 13]) { const w = face[i], m = w.L / 2; for (const d of [-3.3, 0, 3.3]) round(w, m + d, 1.65, 4.9, 7.45, { f: 0.35 }); for (const d of [-4.95, -1.65, 1.65, 4.95]) pilaster(w, m + d, 0.6); for (const s of [0.45, w.L - 0.45]) pilaster(w, s, 0.9) }
  // the corner blocks' tall surrounds beside the portico
  for (const x of [-12.1, 11.7]) { round(front, fx(x), 1.65, 4.9, 7.45, { f: 0.38, foot: 0.9 }); quad(marble, front, fx(x) - 1.2, fx(x) + 1.2, 0.9, 4.85, 0.05) }

  // ---- the first tier
  const t1 = cross(16.4, 18.55, AX - 0.1, 9.3, 3) // just inside the arms' coping, so no two faces share a plane
  for (const w of sides(t1)) quad(brick, w, 0, w.L, 10.9, 14.25)
  coping(t1, 14.65, 0.4, 13.7, 0.7, 0.16); level(tile, off(t1, -0.7), 13.7)
  // ---- the second tier
  const t2 = cross(13.7, 13.7, 6.6, 6.6, 4.4)
  for (const w of sides(t2)) quad(brick, w, 0, w.L, 13.7, 18.45)
  mould(marble, t2, D ? [[0, 17.05], [0.1, 17.1], [0.1, 17.25], [0.36, 17.45], [0.36, 17.62], [0, 17.68]] : [[0.04, 17.05], [0.34, 17.4], [0.34, 17.62], [0, 17.68]])
  coping(t2, 18.6, 0.15, 18.1, 0.45, 0.06); level(marble, off(t2, -0.45), 18.1)
  // ---- the drum, the dark stepped copper, the tiled dome and its lantern
  const sg = D ? 48 : 24
  turned(brick, [[11.7, 18.1], [11.7, 20.2]], sg)
  for (const q of [[[11.7, 20.2], [12, 20.2]], [[12, 20.2], [12, 20.52]], [[12, 20.52], [11.5, 20.52]]] as XY[][]) turned(marble, q, sg)
  if (D) for (let i = 0; i < 4; i++) { const r = 11.6 - i * 0.43, z = 20.52 + i * 0.4; turned(bronze, [[r, z], [r, z + 0.28]], sg); turned(bronze, [[r, z + 0.28], [r - 0.43, z + 0.4]], sg) }
  else turned(bronze, [[11.6, 20.52], [11.5, 21], [9.95, 22.12]], sg)
  const dome: XY[] = [[9.95, 22.1], [9.05, 23.2], [7.85, 24.25], [6.7, 25.05], [5.5, 25.72], [4.3, 26.25], [3.1, 26.62]]
  turned(tile, D ? dome : dome.filter((_, i) => i % 2 === 0), sg)
  const ls = D ? 32 : 16
  turned(green, [[3.05, 26.6], [3.25, 26.62]], ls); turned(green, [[3.25, 26.55], [3.25, 26.8]], ls); turned(green, D ? [[3.25, 26.8], [3.4, 26.85], [3.4, 27], [2.75, 27.18]] : [[3.25, 26.8], [2.75, 27.18]], ls)
  turned(tile, [[2.75, 27.18], [0.5, 27.88]], ls); turned(green, [[0.5, 27.88], [0, 28.05]], ls)

  // ---- the portico
  const EY = -20.6, EH = 8.5, pw: Wall = { ...front, P: (s, z, o = 0) => front.P(s, z, o), xy: front.xy }
  for (let i = 0; i < 6; i++) ionic(CX + (i - 2.5) * 3.26, -20, 0.92, 9.5, 0.56, [0, -1])
  const ent: XY[] = [[CX - EH, EY], [CX + EH, EY], [CX + EH, F], [CX - EH, F]], es = sides(ent)
  mould(marble, ent, D ? [[0, 9.5], [0, 9.98], [0.08, 10.02], [0.08, 10.12], [0, 10.12], [0, 10.7]] : [[0, 9.5], [0, 10.7]], [2])
  mould(marble, ent, D ? [[0, 10.7], [0.18, 10.72], [0.18, 10.92], [0.5, 10.92], [0.6, 11.2], [0, 11.24]] : [[0, 10.7], [0.55, 10.92], [0.6, 11.2], [0, 11.24]], [2])
  for (const i of [0, 1, 3]) teeth(es[i], 0, es[i].L, 10.72, 10.92, 0.24, 0.52, 0.34, 0.18)
  { const [a, b, c, d] = ent.map((v) => at(v, 9.5)); marble.quad(d, c, b, a) }
  // the pediment, its raking cornices and copper roof
  const BK = EY - F - 0.1, f = es[0], m = f.L / 2, AP = 15.05, EV = 11.24, H = EH + 0.6, sl = (AP - EV) / H
  poly(marble, f, [[m - H + 0.6, EV], [m + H - 0.6, EV], [m, AP - 0.6]], 0)
  for (const d of [-1, 1]) {
    const P = (x: number, z: number, o: number) => f.P(m + d * x, z, o), face4 = (a: V3, b: V3, c: V3, e: V3, p = marble) => (d > 0 ? p.quad(a, b, c, e) : p.quad(b, a, e, c))
    face4(P(0, AP - 0.62, 0.6), P(H - 1.3, EV, 0.6), P(H, EV, 0.6), P(0, AP, 0.6)) // the fascia
    face4(P(0, AP - 0.62, 0), P(H - 1.3, EV, 0), P(H - 1.3, EV, 0.6), P(0, AP - 0.62, 0.6)) // its soffit
    // the roof back to the first tier, and the saddle over it to the second
    const zz = (x: number) => AP - sl * x
    face4(P(H, EV, 0.6), P(H, EV, BK), P(0, AP, BK), P(0, AP, 0.6), green)
    const bk = EY - (CY - 13.7); face4(P(2.7, zz(2.7), BK), P(2.7, zz(2.7), bk), P(0, AP, bk), P(0, AP, BK), green)
    face4(P(H, EV - 0.3, BK), P(H, EV, BK), P(H, EV, 0.6), P(H, EV - 0.3, 0.6))
    if (D) { // dentils up the rake
      const n = 16, L = H - 1.7, t = 0.12
      for (let i = 0; i < n; i++) { const x = 0.35 + (L * i) / n, z = (v: number) => AP - 0.62 - sl * v * ((AP - 0.62 - EV) / sl) / (H - 1.3), a = x, b = x + 2 * t; face4(P(a, z(a) - 0.2, 0.18), P(b, z(b) - 0.2, 0.18), P(b, z(b), 0.18), P(a, z(a), 0.18)); face4(P(a, z(a) - 0.2, 0), P(b, z(b) - 0.2, 0), P(b, z(b) - 0.2, 0.18), P(a, z(a) - 0.2, 0.18)); face4(P(a, z(a) - 0.2, 0), P(a, z(a) - 0.2, 0.18), P(a, z(a), 0.18), P(a, z(a), 0)); face4(P(b, z(b) - 0.2, 0.18), P(b, z(b) - 0.2, 0), P(b, z(b), 0), P(b, z(b), 0.18)) }
    }
  }
  if (D) { // the carved tablet: a medallion under a little pediment, swags either side
    box(marble, f, m - 0.75, m + 0.75, 11.95, 12.95, 0.08, { bottom: true }); poly(marble, f, [[m - 1.05, 12.98], [m + 1.05, 12.98], [m, 13.45]], 0.14); box(marble, f, m - 1.05, m + 1.05, 12.92, 13, 0.14, { bottom: true })
    const c = (r: number, i: number, o: number) => f.P(m + r * Math.cos((i * Math.PI) / 8), 12.45 + r * Math.sin((i * Math.PI) / 8), o)
    for (let i = 0; i < 16; i++) { marble.quad(c(0.46, i, 0.15), c(0.46, i + 1, 0.15), c(0.36, i + 1, 0.15), c(0.36, i, 0.15)); marble.quad(c(0.46, i + 1, 0.15), c(0.46, i, 0.15), c(0.46, i, 0.08), c(0.46, i + 1, 0.08)); marble.quad(c(0.36, i, 0.15), c(0.36, i + 1, 0.15), c(0.36, i + 1, 0.08), c(0.36, i, 0.08)) }
    k.swag(f, m - 1.45, 12.75, 1.1); k.swag(f, m + 1.45, 12.75, 1.1)
  }
  carve(tile, f, ([['A', 218], ['U', 383], ['D', 562], ['I', 706], ['T', 850], ['O', 1042], ['R', 1235], ['I', 1376], ['U', 1522], ['M', 1710]] as [string, number][]).map(([c, u]) => [c, m + (u - 972) * 0.00363]), 10.2, 0.36, 0.015)

  // the wall behind: pale piers at its ends, a string course, three windows over three double doors
  for (const d of [-1, 1]) pilaster(pw, fx(d * 7.95), 1)
  for (const [a, b] of [[-7.45, -4.45], [-2.05, -1.2], [1.2, 2.05], [4.45, 7.45]]) box(marble, front, fx(a), fx(b), 7.0, 7.55, D ? 0.1 : 0.04, D ? { bottom: true, ends: false } : { top: null, ends: false })
  for (const x of [-3.25, 0, 3.25]) {
    const s = fx(x)
    round(front, s, 1.65, 4.95, 7.4, { f: 0.38, foot: 4.55 })
    box(marble, front, s - 1.2, s + 1.2, 0.92, 4.5, D ? 0.12 : 0.05, { top: D ? marble : null, ends: D })
    if (D) { box(marble, front, s - 1.22, s + 1.22, 4.42, 4.6, 0.28, { bottom: true }); box(marble, front, s - 0.16, s + 0.16, 3.95, 4.36, 0.22, { bottom: true }) }
    // white double doors: a dark joint round panelled leaves
    quad(bronze, front, s - 0.82, s + 0.82, 0.92, 3.88, D ? 0.13 : 0.07)
    for (const d of [-1, 1]) { const a = s + d * 0.42; quad(marble, front, a - 0.385, a + 0.385, 0.95, 3.85, D ? 0.15 : 0.09); if (D) for (const [p, q] of [[1.2, 2], [2.15, 3.05], [3.2, 3.65]]) box(marble, front, a - 0.26, a + 0.26, p, q, 0.19, { from: 0.15, bottom: true }) }
  }
  steps(front, fx(-7.4), fx(7.4), 0, 0.92, 3.7, 0.3, D ? 6 : 3, 4.9)
  for (const d of [-1, 1]) box(marble, front, fx(d * 8.05) - 0.65, fx(d * 8.05) + 0.65, -G, 0.92, 4.9)
  void win; void up

  await writeLod('dur-baldwin-auditorium', 'Baldwin Auditorium', [
    { part: brick, material: EAST.brick }, { part: marble, material: EAST.marble }, { part: tile, material: finish('dome-tile', 0x9a9f98) },
    { part: bronze, material: finish('brown-copper', 0x6f5a50) }, { part: win, material: { ...windowVariant(2, 0xa9b7bf), name: PALETTE.window.name } }, { part: green, material: EAST.copper },
  ], {}, D)
  console.log(Object.entries({ brick, marble, tile, bronze, win, green }).map(([n, p]) => `${n}:${p.triangles}`).join(' '))
}

if (import.meta.main) { await build(false); await build(true) }
