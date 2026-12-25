/**
 * Merkur Ostseehalle, Kiel, Germany (Ostseehalle 1951, Sparkassen-Arena 2008, Wunderino Arena 2020, Merkur
 * Ostseehalle since April 2026): the hall as enlarged in 2000-2001, with the glass foyer over the car park, the two
 * flying side roofs above bellied seating tiers, and the slate-grey business lounge on the Ziegelteich side.
 * Original procedural geometry, CC0-1.0. Writes models/kiel-ostseehalle.glb and models/kiel-ostseehalle.detail.glb.
 * The wall and window helpers come from kiel-rathaus.ts.
 *
 * Sources (all looked at for this model; nothing copied from any map or 3D imagery):
 *  - LoD2 building model (outline, roof heights, tier outline, lounge plan), DGM1 (ground) and DOP20 (roof plan),
 *    GeoBasis-DE/LVermGeo SH, CC BY 4.0, https://www.schleswig-holstein.de/LVERMGEOSH/
 *  - OpenStreetMap way/18921747 and its parts, OpenStreetMap contributors, ODbL 1.0 (parts, present name)
 *  - "Ostseehalle", de.wikipedia.org, CC BY-SA 4.0 (names, use)
 *  - Wikimedia Commons (https://commons.wikimedia.org/wiki/File:<title>):
 *    "Ostseehalle in Kiel, 2026 - 01.jpg" (Ziegelteich side) and "- 02.jpg" (north-east corner), DYVER, CC BY-SA 4.0
 *    "Ostseehalle 2026.jpg", Lanthan2003, CC BY-SA 4.0 (lounge)
 *    "Sparkassen Arena Kiel Suedansicht.JPG" and "Sparkassen Arena (Kiel, GER) 2016.JPG", KarleHorn, CC BY 3.0 (car park front)
 *    "Wunderino Arena.jpg", Wunderino Arena, CC BY-SA 4.0 (car park front from afar)
 *    "Ostseehalle (01) (42640374835).jpg", Ruediger Stehn, CC BY-SA 2.0 (tier, columns and outer stairs)
 *    "Ostseehalle-Kiel(South).jpg" and "Ostseehalle-Kiel.jpg", Sechmet, CC BY-SA 2.5 (2006, before the lounge)
 *
 * Measured: plan and heights (LoD2, DOP20); storeys, ribbon, belly, gates and windows (photos against LoD2).
 * Published: names and dates. Estimated: undersides and depths, lounge flare, bars, columns, outer stairs.
 * Invented: which panes are lit; the west strip's plain walls (no photo of that side).
 * No sign on the building: the 2026 photos show the present name on flags only, and the older ones the former names.
 * Left out: flags, posters, the club badges' pictures, ticket booths, the blue-mouthed vent pipes, masts, fences,
 * the three short street stairs on the north (the map's ground covers them). The lounge plinth and gate sills are
 * raised a little to clear the map's ground. State shown: June 2026.
 *
 * Local frame: +x along the hall towards the car park (bearing 110.3), -y the Ziegelteich side (bearing 200.3); heights
 * as in the LoD2 extract, metres above 10.88 m above sea level.
 */
import { finish, PALETTE } from './palette'
import type { MaterialSpec, V3 } from './mesh'
import { Face, Kit, write, type Hole, type P2 } from './kiel-rathaus'

const Z0 = 1.9 // heights are LoD2's, counted from 10.88 m above sea level; Z0 is the model's foot
class Arena extends Kit { tri(m: string, a: V3, b: V3, c: V3) { const f = (p: V3): V3 => [p[0], p[1], p[2] - Z0]; super.tri(m, f(a), f(b), f(c)) } }

const A = 'alu', W = 'roof', C = 'grey', Z = 'glass', D = 'dark', G = 'window', FOOT = Z0
const MATS: Record<string, MaterialSpec> = {
  alu: finish('kiel-ostseehalle-aluminium', 0xc2c8ce, 0.55),
  roof: finish('kiel-ostseehalle-white-roof', 0xe6e8e9, 0.7),
  grey: finish('kiel-ostseehalle-concrete-grey', 0xa6a6a2),
  glass: { name: 'kiel-ostseehalle-unlit-glass', color: 0x5d7182, roughness: 0.35 }, // the windows' glass, but dark at night
  dark: finish('kiel-ostseehalle-slate-panels', 0x54595e, 0.65),
  window: PALETTE.window,
}

function build(detail: boolean) {
  const k = new Arena(0, 0, detail)
  const beam = (m: string, a: V3, b: V3, w: number, h = w) => {
    const d: V3 = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], up = Math.abs(d[2]) > 0.9 * Math.hypot(...d), s: V3 = up ? [1, 0, 0] : ((l) => [d[1] / l, -d[0] / l, 0] as V3)(Math.hypot(d[0], d[1]))
    const c: V3 = [s[1] * d[2] - s[2] * d[1], s[2] * d[0] - s[0] * d[2], s[0] * d[1] - s[1] * d[0]], l = Math.hypot(...c), t: V3 = [c[0] / l, c[1] / l, c[2] / l]
    const P = (p: V3, i: number, j: number): V3 => [p[0] + (s[0] * i * w + t[0] * j * h) / 2, p[1] + (s[1] * i * w + t[1] * j * h) / 2, p[2] + (s[2] * i * w + t[2] * j * h) / 2]
    const q: P2[] = [[-1, -1], [1, -1], [1, 1], [-1, 1]]
    q.forEach(([i, j], n) => { const [e, f] = q[(n + 1) % 4]; k.quad(m, P(a, e, f), P(a, i, j), P(b, i, j), P(b, e, f)) })
  }
  /** A glass wall in a grid of bars. Only some panes are lit at night: the rest are the same glass by day in slate. */
  const curtain = (f: Face, u0: number, u1: number, zs: number[], cols: number, lit: (i: number, j: number) => boolean, bar = D, thick = 0.1) => {
    const w = (u1 - u0) / cols
    for (let j = 0; j + 1 < zs.length; j++) for (let i = 0; i < cols;) { let e = i + 1; while (e < cols && lit(e, j) === lit(i, j)) e++; f.rect(lit(i, j) ? G : Z, u0 + i * w, u0 + e * w, zs[j], zs[j + 1]); i = e }
    for (let i = 0; i <= cols; i++) { const u = Math.min(u1 - thick / 2, Math.max(u0 + thick / 2, u0 + i * w)); f.block(bar, u - thick / 2, u + thick / 2, zs[0], zs[zs.length - 1], 0.1, 0, 'btu') }
    if (detail) for (const z of zs.slice(1, -1)) f.block(bar, u0, u1, z - thick / 2, z + thick / 2, 0.07, 0, 'blr')
  }
  /** A thin sheet lying on a slope: its top and its edges. */
  const sheet = (m: string, p: V3[], h: number) => { const t = p.map((q): V3 => [q[0], q[1], q[2] + h]); k.poly(m, t); p.forEach((a, i) => { const j = (i + 1) % p.length; k.quad(m, a, p[j], t[j], t[i]) }) }

  const POD = 7.05, YS = -28.3, YN = 33.2, XW = -47.2, XE = 35.7

  // ---- the dark podium with its gates, terraces and two outer stairs
  const wall = (a: P2, b: P2, holes: Hole[] = [], band = true) => { const f = k.face(a, b); f.wall(D, 0, f.L, FOOT, POD, holes); if (band) f.block(A, 0, f.L, POD - 0.2, POD + 0.06, 0.08, 0, 'blr'); return f }
  const small = (u: number, w = 2.6, z = 4.4): Hole => ({ u0: u, u1: u + w, z0: z, z1: z + 1, depth: 0.2, bars: [1, []], bar: D })
  wall([XW, -39.3], [35.4, -39.3], [58, 62, 66, 70, 74, 78].map((u) => small(u)))
  wall([35.4, -39.3], [35.4, YS]); wall([35.4, YS], [44.4, YS])
  { const y = (v: number) => v + 28.3 // the front to the car park: three tall gates, a row of office windows, a white door
    wall([54.7, YS], [54.7, 33.3], [...[-5.1, -1, 3.1].map((v): Hole => ({ u0: y(v), u1: y(v + 3.9), z0: 2.72, z1: 6.4, depth: 0.3, cut: true, back: A, bars: [1, [0.25, 0.5, 0.75]], bar: C })), { u0: y(8), u1: y(9.1), z0: 2.72, z1: 4.6, depth: 0.2, cut: true, back: A }, ...[-22, -18.3, -14.6, -10.9, 10.6, 14.6, 18.6, 22.6, 26.6].map((v) => small(y(v), 3, 3.3))]) }
  wall([45, 33.3], [45, 46.9]); wall([45, 46.9], [XW, 46.9], [10, 20, 30, 40].map((u) => small(u, 3, 5.1))); wall([XW, 46.9], [XW, YN], [], false); wall([XW, YS], [XW, -39.3], [], false)
  for (const [a, b, c, d] of [[XW, 35.4, -39.3, YS], [XW, 45, YN, 46.9], [45, 54.7, YS, -18.3], [45, 54.7, 23.3, 33.3], [53.9, 54.7, -18.3, 23.3]]) k.quad(C, [a, c, POD], [b, c, POD], [b, d, POD], [a, d, POD])
  const stair = (x0: number, x1: number, y0: number, y1: number, lo: number) => { // from the terrace edge y0 down to y1
    const n = detail ? 24 : 6, s = Math.sign(y1 - y0), P = (x: number, y: number, z: number): V3 => [x, y, z], up = (m: string, p: V3[]) => k.poly(m, s < 0 ? p : p.reverse())
    for (let i = 0; i < n; i++) { const ya = y0 + ((y1 - y0) * i) / n, yb = y0 + ((y1 - y0) * (i + 1)) / n, z = POD - ((POD - lo) * (i + 1)) / (n + 1), below = i === n - 1 ? FOOT : POD - ((POD - lo) * (i + 2)) / (n + 1)
      up(C, [P(x0, yb, z), P(x1, yb, z), P(x1, ya, z), P(x0, ya, z)]); up(C, [P(x0, yb, below), P(x1, yb, below), P(x1, yb, z), P(x0, yb, z)])
      up(D, [P(x1, yb, FOOT), P(x1, ya, FOOT), P(x1, ya, z), P(x1, yb, z)]); up(D, [P(x0, ya, FOOT), P(x0, yb, FOOT), P(x0, yb, z), P(x0, ya, z)]) }
    up(C, [P(x0, y0, POD - (POD - lo) / (n + 1)), P(x1, y0, POD - (POD - lo) / (n + 1)), P(x1, y0, POD), P(x0, y0, POD)])
    if (detail) for (const t of [0.01, 0.33, 0.66, 0.99]) { const x = x0 + (x1 - x0) * t; beam(A, [x, y0, POD + 0.95], [x, y1, lo + 0.95], 0.07); for (const i of [0.5, 5.5, 10.5, 15.5, 19.5, 23.5]) { const y = y0 + ((y1 - y0) * i) / 24, z = POD - ((POD - lo) * i) / 24; k.box(A, x - 0.035, x + 0.035, y - 0.035, y + 0.035, z - 0.35, z + 0.94, 'tu') } }
  }
  stair(44.4, 54.7, YS, -38.8, 2.8); stair(45, 54.7, 33.3, 43.6, 2.8)
  if (detail) { // railings round the terraces
    const rail = (a: P2, b: P2) => { const L = Math.hypot(b[0] - a[0], b[1] - a[1]), n = Math.round(L / 3); for (const h of [0.5, 1]) beam(A, [a[0], a[1], POD + h], [b[0], b[1], POD + h], 0.05); for (let i = 0; i <= n; i++) { const x = a[0] + ((b[0] - a[0]) * i) / n, y = a[1] + ((b[1] - a[1]) * i) / n; k.box(A, x - 0.03, x + 0.03, y - 0.03, y + 0.03, POD - 0.02, POD + 1.02, 'u') } }
    rail([26, -39.15], [35.25, -39.15]); rail([35.25, -39.15], [35.25, YS - 0.5]); rail([54.55, YS + 0.1], [54.55, 33.2]); rail([44.85, 33.5], [44.85, 46.75]); rail([44.85, 46.75], [-47, 46.75]); rail([35.4, YS + 0.12], [44.4, YS + 0.12])
  }

  // ---- the hall: long glass walls under the wings, plain metal above them
  const bow: P2[] = [[-41.7, 0], [-42.4, 1.4], [-38, 3.4], [-34.1, 4.6], [-27, 5.5], [-16, 5.6], [5, 5.6], [15.7, 5.5], [19.9, 5.1], [24.6, 4], [28.8, 2.5], [31.1, 1.4], [30.4, 0]]
  const TIP = 11.6, HEAD = 21.4, SILL = 19.4, SOF = 23.05
  for (const s of [-1, 1]) {
    const y = (d: number) => (s < 0 ? YS - d : YN + d), P = (x: number, d: number, z: number): V3 => [x, y(d), z], f = s < 0 ? k.face([XW, YS], [XE, YS]) : k.face([XE, YN], [XW, YN]), U = (x: number) => (s < 0 ? x - XW : XE - x)
    const q = (m: string, a: V3, b: V3, c: V3, d: V3) => (s < 0 ? k.quad(m, a, b, c, d) : k.quad(m, b, a, d, c)), t3 = (m: string, a: V3, b: V3, c: V3) => (s < 0 ? k.tri(m, a, b, c) : k.tri(m, a, c, b))
    f.wall(D, 0, f.L, POD, 9.6, detail ? Array.from({ length: 12 }, (_, i): Hole => ({ u0: 1.2 + i * 6.8, u1: 6.2 + i * 6.8, z0: POD + 0.1, z1: 9.1, depth: 0.15, back: i % 3 === 1 ? G : Z, bars: [2, []], bar: D })) : [])
    curtain(f, 0, f.L, [9.6, 11.2, 12.9, 14.7], detail ? 25 : 9, (i, j) => (i * 5 + j * 3) % 7 < 2)
    for (const [a, b] of [[XW, -41.7], [30.4, XE]]) curtain(f, Math.min(U(a), U(b)), Math.max(U(a), U(b)), [14.7, 17, 19.4, 21.4, SOF], 2, (i, j) => (i + j) % 3 === 0)
    // the seating tier bellies out over the terrace, with a ribbon of glass on top
    const prof: P2[] = detail ? [[0.2, 14.6], [0.5, 15.6], [0.78, 17], [0.96, 18.6], [1.03, 19.15], [1, SILL]] : [[0.2, 14.6], [0.72, 16.8], [1, SILL]]
    for (let i = 0; i + 1 < bow.length; i++) { const [xa, da] = bow[i], [xb, db] = bow[i + 1]
      for (let j = 0; j + 1 < prof.length; j++) { const [e, z] = prof[j], [g, w] = prof[j + 1]; if (i === 0 || i === bow.length - 2) { if (i === 0) t3(C, P(xa, 0, z), P(xb, db * e, z), P(xb, db * g, w)), t3(C, P(xa, 0, z), P(xb, db * g, w), P(xa, 0, w)); else t3(C, P(xa, da * e, z), P(xb, 0, z), P(xb, 0, w)), t3(C, P(xa, da * e, z), P(xb, 0, w), P(xa, da * g, w)) } else q(C, P(xa, da * e, z), P(xb, db * e, z), P(xb, db * g, w), P(xa, da * g, w)) }
      const under = prof[0][0]; q(C, P(xa, 0, 14.6), P(xb, 0, 14.6), P(xb, db * under, 14.6), P(xa, da * under, 14.6))
      q(C, P(xa, da, SILL), P(xb, db, SILL), P(xb, Math.max(0, db - 0.12), SILL), P(xa, Math.max(0, da - 0.12), SILL)) }
    for (let i = 1; i + 2 < bow.length; i++) { const [xa, da] = bow[i], [xb, db] = bow[i + 1], g = s < 0 ? k.face([xa, y(da - 0.12)], [xb, y(db - 0.12)]) : k.face([xb, y(db - 0.12)], [xa, y(da - 0.12)]); curtain(g, 0, g.L, [SILL, HEAD], detail ? Math.max(1, Math.round(g.L / 2.7)) : Math.max(1, Math.round(g.L / 9)), (n) => (n + i) % 4 !== 1) }
    for (const i of [0, bow.length - 2]) q(Z, P(bow[i][0], Math.max(0, bow[i][1] - 0.12), SILL), P(bow[i + 1][0], Math.max(0, bow[i + 1][1] - 0.12), SILL), P(bow[i + 1][0], Math.max(0, bow[i + 1][1] - 0.12), HEAD), P(bow[i][0], Math.max(0, bow[i][1] - 0.12), HEAD))
    // the soffit sweeps from the ribbon out to a sharp straight edge
    const last = bow.length - 1, rim = (i: number): V3 => (i <= 2 ? P(XW, TIP, SOF) : i >= last - 2 ? P(XE, TIP, SOF) : P(bow[i][0], TIP, SOF)), inn = (i: number) => P(bow[i][0], Math.max(0, bow[i][1] - 0.12), HEAD)
    t3(C, inn(0), P(XW, 0, SOF), rim(0)); t3(C, P(XE, 0, SOF), inn(last), rim(last))
    for (let i = 0; i < last; i++) { t3(C, inn(i), rim(i), inn(i + 1)); if (rim(i)[0] !== rim(i + 1)[0]) t3(C, inn(i + 1), rim(i), rim(i + 1)) }
    // the white roof of the wing
    const lo = Math.min(y(TIP), s < 0 ? -18.5 : 23.5), hi = Math.max(y(TIP), s < 0 ? -18.5 : 23.5); k.box(W, XW, XE, lo, hi, SOF, 23.42, 'u')
    // round columns
    for (const x of detail ? [-33, -24.7, -16.4, -8.1, 0.2, 8.5, 16.8, 26.8] : [-33, -16.4, 0.2, 16.8]) { const d = x > 20 ? 2.1 : 3.2; k.lathe(D, x, y(d), [[0.34, POD], [0.34, 16.6]], detail ? 8 : 4) }
    if (detail) { for (const x of [-42.4, -29.2, -11.9, 7.6, 20.2]) { const a = s < 0 ? -21.4 : 25, b = a + 2.4; k.box(A, x, x + 9.6, a, b, 23.42, 24.1, 'u') } for (const x of [-20, -3.8, 11.9]) { const a = s < 0 ? -30.5 : 34; k.box(D, x - 1.3, x + 1.3, a, a + 1.9, 23.42, 23.8, 'u') } }
  }
  { const w = k.face([XW, YN], [XW, YS]), e = k.face([XE, YS], [XE, YN]); w.wall(A, 0, w.L, 17.9, SOF); e.wall(A, 0, e.L, 18.8, SOF); w.wall(A, YN - 23.5, YN + 18.5, SOF, 23.3); e.wall(A, -18.5 - YS, 23.5 - YS, SOF, 23.3)
    const a: V3 = [XW, -18.5, 23.3], b: V3 = [XE, -18.5, 23.3], c: V3 = [XE, 23.5, 23.3], d: V3 = [XW, 23.5, 23.3], r: V3 = [-23.2, 2.6, 24.7], t: V3 = [11.7, 2.6, 24.7]
    k.quad(C, a, b, t, r); k.quad(C, c, d, r, t); k.tri(C, b, c, t); k.tri(C, d, a, r)
    // the dark strip across the roof, and the domelights
    const z = (y: number) => 23.3 + 1.4 * (1 - Math.abs(y - 2.6) / 21), h = (y: number, x: number): V3 => [x, y, z(y)]
    sheet(D, [h(-18, 6.6), h(-18, 14.5), h(0.1, 14.5), h(2.6, 11.7), h(2.6, 6.6)], 0.07); sheet(D, [h(2.6, 6.6), h(2.6, 11.7), h(5.1, 14.5), h(23, 14.5), h(23, 6.6)], 0.07); sheet(D, [h(2.6, 11.7), h(0.1, 14.5), h(5.1, 14.5)], 0.07)
    if (detail) for (const [x, y] of [[-27.7, 12.3], [-19.9, 12.3], [-11.6, 12.3], [0, 12.3], [16, 12.3], [-19.9, 6], [-11.6, -0.8], [0, -0.8], [-27.7, -7.3], [-19.9, -7.3], [-11.6, -7.3], [0, -7.3], [16, -7.3]] as P2[]) k.box(W, x - 0.8, x + 0.8, y - 1.3, y + 1.3, z(y) - 0.25, z(y) + 0.45, 'u')
    if (detail) for (const [x, y, w2, d2, h2] of [[-38, 6.2, 5, 1.6, 1.2], [-38, -0.6, 5, 1.6, 1.2], [11.6, 17, 5.5, 2.6, 1.6], [28.5, -3, 4, 5, 1.1]]) k.box(A, x - w2 / 2, x + w2 / 2, y - d2 / 2, y + d2 / 2, z(y) - 1, z(y) + h2, 'u')
  }

  // ---- the low strip along the west side
  { const x0 = -56.5, ya = YS + 0.15, yb = YN - 0.15; for (const f of [k.face([XW, ya], [XW, YS]), k.face([XW, YN], [XW, yb])]) { f.wall(A, 0, 0.15, POD, 18.2); f.wall(D, 0, 0.15, FOOT, POD) }
    for (const f of [k.face([x0, ya], [XW, ya]), k.face([x0, yb], [x0, ya]), k.face([XW, yb], [x0, yb])]) { f.wall(D, 0, f.L, FOOT, 8.4); f.wall(A, 0, f.L, 8.4, 17.9); if (detail) for (const z of [11.5, 14.7]) f.block(C, 0, f.L, z - 0.06, z + 0.06, 0.06, 0, 'blr'); f.block(A, f.uy > 0.5 ? 0 : f.ux < -0.5 ? 0 : -0.12, f.ux > 0.5 ? f.L : f.L + 0.12, 17.75, 18.28, 0.12, -0.1, '') }
    k.quad(W, [x0, ya, 18.2], [XW, ya, 18.2], [XW, yb, 18.2], [x0, yb, 18.2]); if (detail) for (const y of [-22, -9, 4, 9, 25]) k.box(A, -54, -51.6, y - 0.9, y + 0.9, 18.2, 19.4, 'u') }

  // ---- the metal-clad corner blocks with their louvres and club badges
  for (const s of [-1, 1]) { const y0 = s < 0 ? YS : 23.4, y1 = s < 0 ? -18.4 : YN, x0 = XE, x1 = 45.1, f = s < 0 ? k.face([x0, y0], [x1, y0]) : k.face([x1, y1], [x0, y1])
    k.box(A, x0, x1, y0, y1, POD, 18.8, s < 0 ? 'lu' : 'lu'); if (detail) k.lathe(A, 39.3, s < 0 ? -24 : 29, [[0.7, 18.8], [0.7, 20.6]], 10)
    const L = s < 0 ? 3 : f.L - 6.9; if (detail) for (let i = 0; i < 11; i++) f.block(C, L, L + 3.9, 9.4 + i * 0.6, 9.65 + i * 0.6, 0.12); else f.block(C, L, L + 3.9, 9.4, 15.6, 0.12)
    for (const [u, z] of [[L + 0.2, 16.1], [L + 3.6, 16.3], [L + 1.9, 14.4]]) { const n = detail ? 14 : 6, ring = (r: number): P2[] => Array.from({ length: n }, (_, i) => [u + r * Math.cos((2 * Math.PI * i) / n), z + r * Math.sin((2 * Math.PI * i) / n)]); f.slab(detail ? C : W, ring(detail ? 0.85 : 0.75), 0.24); if (detail) f.slab(W, ring(0.68), 0.32, 0.24) } }
  k.quad(C, [XE, -18.4, 18.8], [45.1, -18.4, 18.8], [45.1, 23.4, 18.8], [XE, 23.4, 18.8]); for (const [y0, y1, h] of [[-13, -3, 20.7], [1, 11, 20.3], [14, 18, 20.9]]) k.box(A, 37.2, 41.4, y0, y1, 18.8, h, 'u')

  // ---- the glass foyer over the car park, under its thin flying roof
  { const x1 = 53.9, y0 = -18.3, y1 = 23.3, zs = detail ? [POD, 8.3, 9.9, 11.2, 12.8, 14.4, 15.4, 17, 18.9] : [POD, 11.2, 15.4, 18.9], lit = (i: number, j: number) => (detail ? j !== 4 && !(j > 4 && i < 6) : j !== 1)
    for (const [f, n, m] of [[k.face([45.1, y0], [x1, y0]), 4, 2], [k.face([x1, y0], [x1, y1]), 18, 7], [k.face([x1, y1], [45.1, y1]), 4, 2]] as [Face, number, number][]) { curtain(f, 0, f.L, zs, detail ? n : m, lit); for (const z of [11.2, 15.4]) f.block(A, 0, f.L, z - 0.13, z + 0.13, 0.32, 0, 'blr'); f.wall(A, 0, f.L, 18.9, 19.4) }
    k.face([45.1, y1], [45.1, y0]).wall(A, 0, y1 - y0, 18.75, 19.4)
    k.box(W, 42.6, 56.4, -20.8, 25.7, 19.4, 19.72, 'u'); k.quad(C, [42.6, 25.7, 19.4], [56.4, 25.7, 19.4], [56.4, -20.8, 19.4], [42.6, -20.8, 19.4])
    if (detail) { for (let i = 0; i <= 8; i++) { const y = y0 + ((y1 - y0) * i) / 8; k.box(C, x1, 56.2, y - 0.1, y + 0.1, 18.95, 19.41, 'lt') } for (const x of [46.5, 50.2]) { k.box(C, x - 0.1, x + 0.1, -20.6, y0, 18.95, 19.41, 'bt'); k.box(C, x - 0.1, x + 0.1, y1, 25.5, 18.95, 19.41, 'ft') } k.box(A, x1, 55.6, y0 - 1.6, y1 + 1.6, 18.8, 18.96, 'l') } }

  // ---- the business lounge: a slate-grey lens leaning out over its glass ground floor
  { const top: P2[] = [[-36.8, -43.5], [-32, -54.9], [-24.3, -56.3], [-18, -57.1], [-11.7, -57.6], [-5.3, -57.7], [1, -57.4], [7.3, -56.8], [13.6, -55.8], [22.5, -53.8], [25.2, -44.1], [16.5, -42.1], [7.6, -40.7], [-3.4, -39.9], [-15.9, -40.2], [-25.2, -41.2]]
    const low: P2[] = top.map(([x, y], i) => [i === 0 ? x + 3 : i === 1 ? x + 3.6 : i === 9 ? x - 2.2 : i === 10 ? x - 2.6 : x, i >= 1 && i <= 9 ? y + 1.9 : y])
    const glass: P2[] = low.map(([x, y], i) => [i < 2 ? x + 1.4 : i === 9 || i === 10 ? x - 1.4 : x, i >= 1 && i <= 9 ? y + 1.7 : y]), V0 = 9.6, V1 = 15.9, PL = (i: number) => (i < 2 ? 6.45 : i === 2 ? 6.05 : 5.8) // the map's ground stands higher here than the street
    // the skin, cut by a row of slanting slots and one big window at the east end
    const slots: P2[] = [[4.5, 8], [12.5, 15], [17, 28], [31, 42]], t0 = 0.37, t1 = 0.57; let run = 0
    top.forEach((b1, i) => { const j = (i + 1) % top.length, B1 = top[j], b0 = low[i], B0 = low[j], L = Math.hypot(B1[0] - b1[0], B1[1] - b1[1]), nx = (B1[1] - b1[1]) / L, ny = -(B1[0] - b1[0]) / L
      const at = (s: number, t: number, d = 0): V3 => [b0[0] + (B0[0] - b0[0]) * s + (b1[0] - b0[0] + (B1[0] - b1[0] - B0[0] + b0[0]) * s) * t + nx * d, b0[1] + (B0[1] - b0[1]) * s + (b1[1] - b0[1] + (B1[1] - b1[1] - B0[1] + b0[1]) * s) * t + ny * d, V0 + (V1 - V0) * t]
      const pane = (s0: number, s1: number, a: number, b: number) => k.quad(D, at(s0, a), at(s1, a), at(s1, b), at(s0, b))
      const hole = (s0: number, s1: number, a: number, b: number, dep: number, ends: string, n: number) => { k.quad(G, at(s0, a, -dep), at(s1, a, -dep), at(s1, b, -dep), at(s0, b, -dep)); k.quad(D, at(s0, a), at(s1, a), at(s1, a, -dep), at(s0, a, -dep)); k.quad(D, at(s1, b), at(s0, b), at(s0, b, -dep), at(s1, b, -dep)); k.quad(D, at(s0, b), at(s0, a), at(s0, a, -dep), at(s0, b, -dep)); k.quad(D, at(s1, a), at(s1, b), at(s1, b, -dep), at(s1, a, -dep))
        if (detail) for (let q = 1; q < n; q++) { const s = s0 + ((s1 - s0) * q) / n; beam(D, at(s, a, -dep + 0.06), at(s, b, -dep + 0.06), 0.08) } }
      if (i >= 1 && i <= 8) { const cut = slots.map(([a, b]): P2 => [Math.max(0, (a - run) / L), Math.min(1, (b - run) / L)]).filter(([a, b]) => b - a > 0.02); run += L
        if (!cut.length) pane(0, 1, 0, 1); else { pane(0, 1, 0, t0); pane(0, 1, t1, 1); let s = 0; for (const [a, b] of cut) { if (a > s + 1e-6) pane(s, a, t0, t1); hole(a, b, t0, t1, 0.25, '', Math.max(1, Math.round(((b - a) * L) / 1.8))); s = b } if (s < 1 - 1e-6) pane(s, 1, t0, t1) }
      } else if (i === 9) { pane(0, 1, 0, 0.12); pane(0, 1, 0.9, 1); pane(0, 0.06, 0.12, 0.9); pane(0.94, 1, 0.12, 0.9); hole(0.06, 0.94, 0.12, 0.9, 0.7, '', 5) } else pane(0, 1, 0, 1) })
    k.poly(D, low.map(([x, y]): V3 => [x, y, V0]).reverse()); k.poly(D, top.map(([x, y]): V3 => [x, y, V1 + 0.15])); top.forEach((a, i) => { const f = k.face(a, top[(i + 1) % top.length]); f.wall(D, 0, f.L, V1, V1 + 0.15) })
    for (let i = 0; i <= 10; i++) { const f = k.face(glass[i], glass[(i + 1) % glass.length]); if (i > 9) { f.wall(D, 0, f.L, FOOT, V0); continue } curtain(f, 0, f.L, detail ? [PL(i), 6.7, 7.7, 8.6, V0] : [PL(i), V0], Math.max(1, Math.round(f.L / (detail ? 1.7 : 6))), (n, j) => (detail ? j === 1 || j === 2 : true) && (n + i * 2) % 6 !== 0, A, 0.08) }
    for (let i = 11; i < glass.length; i++) { const f = k.face(glass[i], glass[(i + 1) % glass.length]); f.wall(D, 0, f.L, FOOT, V0) }
    for (let i = 0; i <= 9; i++) { const f = k.face(glass[i], glass[i + 1]); f.wall(D, 0, f.L, FOOT, PL(i)); f.block(A, 0, f.L, PL(i) - 0.1, PL(i) + 0.1, 0.12, 0, 'blr') }
    { const f = k.face(low[2], low[3]), n = detail ? 3 : 1; for (let i = 0; i < n; i++) f.block(C, 0.8, 5.2, FOOT, 5.95 - (i * 0.3) / n, -0.35 + ((i + 1) * 1.7) / n, i ? -0.35 + (i * 1.7) / n : -1.7, 'bu') // steps to the shop
      if (detail) { const ring = (r: number): P2[] => Array.from({ length: 18 }, (_, i) => [3 + r * Math.cos((i * Math.PI) / 9), 8.55 + r * Math.sin((i * Math.PI) / 9)]); f.slab(D, ring(0.95), -0.25, -1.62); f.slab(W, ring(0.8), -0.17, -0.25); for (const o of [-0.35, 0, 0.35]) f.block(D, 3 + o - 0.09, 3 + o + 0.09, 8.2, 8.95, -0.1, -0.17) } }
    if (detail) for (const [x, y] of [[-26, -48.7], [-18, -48.7], [-9.7, -48.7], [-1.8, -48.7], [6.4, -48.7], [18, -48.7]]) k.box(W, x - 1, x + 1, y - 0.7, y + 0.7, V1 + 0.15, V1 + 0.6, 'u')
    // two glazed links to the hall
    for (const [a, b] of [[-22.8, -20.1], [4.9, 7.6]]) { for (const f of [k.face([b, -41.2], [b, -31.5]), k.face([a, -31.5], [a, -41.2])]) curtain(f, 0, f.L, [10, 14], detail ? 5 : 2, (i) => i % 3 === 1); k.quad(D, [a, -41.2, 14], [b, -41.2, 14], [b, -31.5, 14], [a, -31.5, 14]); k.quad(D, [a, -31.5, 10], [b, -31.5, 10], [b, -41.2, 10], [a, -41.2, 10]) }
  }

  // ---- the long outer stairs from the tiers down to the north terrace
  for (const x of [-26.4, -4.4, 22.3]) { const top = 12.6, run = 9.4, n = detail ? 18 : 3
    k.box(C, x, x + 3, YN, 44.6, top - 0.25, top, 'f'); k.box(D, x + 2.4, x + 2.7, 43.9, 44.2, POD, top - 0.24, 'tu')
    for (const [a, b] of [[39.4, 41.7], [42.2, 44.5]]) { for (let i = 0; i < n; i++) { const xa = x - (run * i) / n, xb = x - (run * (i + 1)) / n, z = top - ((top - POD) * (i + 1)) / (n + 1), w = z - (top - POD) / (n + 1) - 0.1, h = top - ((top - POD) * i) / (n + 1)
        k.quad(C, [xb, a, z], [xa, a, z], [xa, b, z], [xb, b, z]); if (!i) k.quad(D, [x, a, z - 0.45], [x, b, z - 0.45], [x, b, top - 0.2], [x, a, top - 0.2]); k.quad(C, [xa, b, z], [xa, a, z], [xa, a, h], [xa, b, h]); const lo = Math.max(POD, z - 0.45), lb = Math.max(POD, w - 0.35)
        k.quad(D, [xb, a, lb], [xa, a, lo], [xa, a, z], [xb, a, z]); k.quad(D, [xa, b, lo], [xb, b, lb], [xb, b, z], [xa, b, z]); k.quad(D, [xb, b, lb], [xa, b, lo], [xa, a, lo], [xb, a, lb]) }
      k.quad(C, [x - run, b, POD], [x - run, a, POD], [x - run, a, top - ((top - POD) * n) / (n + 1)], [x - run, b, top - ((top - POD) * n) / (n + 1)])
      if (detail) for (const y of [a + 0.04, b - 0.04]) { for (const e of [0.5, 1]) beam(D, [x, y, top + e], [x - run, y, POD + e + 0.25], 0.06); for (let i = 0; i <= 5; i++) { const g = Math.min(0.99, Math.max(0.01, i / 5)); k.box(D, x - run * g - 0.03, x - run * g + 0.03, y - 0.03, y + 0.03, top - (top - POD) * g - 0.3, top - (top - POD) * g + 1 + 0.25 * g, 'u') } } }
    if (detail) { for (const e of [0.5, 1]) { beam(D, [x + 2.9, YN, top + e], [x + 2.9, 44.56, top + e], 0.06); beam(D, [x + 2.9, 44.56, top + e], [x, 44.56, top + e], 0.06); beam(D, [x + 0.04, 39.4, top + e], [x + 0.04, YN, top + e], 0.06) } for (const [px, py] of [[x + 2.9, 44.56], [x + 2.9, 40.8], [x + 2.9, 37], [x + 0.04, 37], [x + 0.04, 39.4], [x + 1.5, 44.56]]) k.box(D, px - 0.03, px + 0.03, py - 0.03, py + 0.03, top - 0.05, top + 1.03, 'u') }
  }
  return k
}

if (import.meta.main) {
  write('kiel-ostseehalle', 'Merkur Ostseehalle, Kiel', build(false), MATS, 6500, 244900)
  write('kiel-ostseehalle', 'Merkur Ostseehalle, Kiel', build(true), MATS, 39900, 1490000)
}
