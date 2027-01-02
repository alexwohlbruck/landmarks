/**
 * Kunsthalle zu Kiel, Germany: the art museum of 1909 (Georg Lohr), rebuilt by 1958 with a new south end and glazed
 * stair tower, the gallery wing round a courtyard of 1986 (Diethelm Hoffmann) and the glass entrance of 2012
 * (Sunder-Plassmann). Closed for renovation since September 2023; the building is
 * as in the April 2026 photo but without the temporary boards; the entrance glazing follows the 2017 and 2023 photos.
 * Original procedural geometry, CC0-1.0. Writes models/kiel-kunsthalle.glb and models/kiel-kunsthalle.detail.glb.
 * The wall and window helpers come from kiel-rathaus.ts.
 *
 * Sources (all looked at for this model; nothing copied from any map or 3D imagery):
 *  - LoD2 building model (outline, heights), DGM1 (ground) and DOP20 (roof plan, skylights),
 *    GeoBasis-DE/LVermGeo SH, CC BY 4.0, https://www.schleswig-holstein.de/LVERMGEOSH/
 *  - OpenStreetMap way/26930828, OpenStreetMap contributors, ODbL 1.0
 *  - "Kunsthalle zu Kiel", de.wikipedia.org, CC BY-SA 4.0 (dates, architects, shell limestone, closure)
 *  - Wikimedia Commons (https://commons.wikimedia.org/wiki/File:<title>):
 *    "Kunsthalle Kiel Umbau 2026.jpg", Lanthan2003, CC BY-SA 4.0 (April 2026, from the south-east)
 *    "Kunsthalle Kiel msu2017-8814.jpg" and "Kunsthalle Kiel-msu-2023-0I9A-9177-9177.jpg", Matthias Suessen, CC BY-SA 4.0
 *    "Kunsthalle Kiel 2012.JPG", KarleHorn, CC BY-SA 3.0
 *    "Kunsthalle zu Kiel abends HDR.jpg", VollwertBIT, CC BY-SA 2.5 (2007, floodlight); "Kiel,die Kunsthalle.jpg", Dguendel, CC BY 3.0
 *    "Kieler Kunsthalle (2008-07) - panoramio.jpg", Tapico, CC BY-SA 3.0 (roof from the fjord)
 *
 * Measured: plan and roof heights (LoD2, DOP20); window axes, sills and heads of the street and south sides (2017 photo
 * against LoD2). Published: dates and architects. Estimated: depths, sheds of the gallery roof.
 * Doubts: no licensed photo shows the back, the north end, the court or the 1986 wing. Their walls are plain and in the
 * street front's stone; the court's glass band and the north windows are assumed; roofs are from LoD2 and DOP20.
 * Left out: the 2026 building site (wooden boards round the entrance, fences, scaffold), banners, flags, the wide steps
 * and Gaul's two bisons in front (apart from the building), a short sloping passage at the back that the map's ground
 * covers. The entrance floor and steps are raised 0.25 m to clear the map's ground; the court's floor is drawn at 15.5, not at LoD2's 12.5, for the same reason.
 * Floodlight on the street front only, after one evening photo of 2007, before the
 * entrance of 2012 and the closure.
 *
 * Local frame: +x along the street front to the north-north-east (bearing 27.5), +y away from the street (bearing
 * 297.5); heights as in the LoD2 extract, metres above 2.24 m above sea level.
 */
import { finish, PALETTE } from './palette'
import type { MaterialSpec, V3 } from './mesh'
import { Face, Kit, write, type Hole, type P2 } from './kiel-rathaus'

const Z0 = 8.0
class Hall extends Kit { tri(m: string, a: V3, b: V3, c: V3) { const f = (p: V3): V3 => [p[0], p[1], p[2] - Z0]; super.tri(m, f(a), f(b), f(c)) } }

const S = 'stone', R = 'roof', T = 'pale', D = 'dark', G = 'window', L = 'sky', FOOT = Z0
/** The street front is lit from below, as in "Kunsthalle zu Kiel abends HDR.jpg" (VollwertBIT, 2007). */
const floodlight = (p: V3, n: V3) => { const z = p[2] + Z0; return n[1] > -0.4 || p[1] > -13 || p[1] < -16.9 || p[0] < X0 - 0.3 || p[0] > 34 || z < 8.6 ? 0 : 0.75 - 0.45 * Math.min(1, Math.max(0, (z - 9) / 15)) }
const MATS: Record<string, MaterialSpec> = {
  stone: { ...finish('kiel-kunsthalle-shell-limestone', 0xb8a585), floodlight },
  roof: finish('kiel-kunsthalle-roof-tiles', 0x755548),
  pale: finish('kiel-kunsthalle-pale-metal', 0xd2d6d5, 0.7),
  dark: finish('kiel-kunsthalle-dark-metal', 0x4b4643, 0.7),
  sky: { name: 'kiel-kunsthalle-rooflight', color: 0x9db0ae, roughness: 0.4 }, // rooflights: ribbed pale glass, dark at night
  window: PALETTE.window,
}
// main block
const X0 = -30.5, X1 = 33.8, F = -14.1, B = 4.5, EAVE = 24.1, RIDGE = 30.5, RY = -4.8, OV = 0.4, SL = (RIDGE - EAVE) / (RY - F + OV), WT = EAVE + 0.1
const roofAt = (y: number) => EAVE + (y < RY ? y - F + OV : B + OV - y) * SL
const CX = 12 // axis of the old front

function build(detail: boolean) {
  const k = new Hall(0, 0, detail)
  const win = (u: number, w: number, z0: number, z1: number, n: number, cross: number[], extra: Partial<Hole> = {}): Hole => ({ u0: u - w / 2, u1: u + w / 2, z0, z1, depth: 0.32, bars: [n, cross], bar: T, frame: true, ...extra })
  const oval = (f: Face, u: number, z: number, a: number, b: number) => { const n = detail ? 14 : 8, r = (s: number): P2[] => Array.from({ length: n }, (_, i) => [u + a * s * Math.cos((i * 2 * Math.PI) / n), z + b * s * Math.sin((i * 2 * Math.PI) / n)]); if (detail) f.slab(S, r(1.45), 0.16); f.slab(T, r(1), detail ? 0.26 : 0.1) }

  // ---- the street front of 1909: nine axes, the middle one under a curved gable
  const front = k.face([X0, F], [X1, F]), U = (x: number) => x - X0, AX = [-17.75, -13.2, -9.1, -5, 5, 9.1, 13.2, 17.75], BAY = 3.1, BD = 0.5
  const main = (u: number) => win(u, 2.15, 14.55, 17.4, 3, [0.68])
  const small = (u: number): Hole[] => detail ? [-0.72, 0, 0.72].map((d) => win(u + d, 0.46, 9.95, 11.8, 0, [], { frame: false, depth: 0.22 })) : [win(u, 1.9, 9.95, 11.8, 0, [])]
  { const holes: Hole[] = [win(U(-20.4), 0.8, 19.8, 21, 0, [], {})]
    for (const a of AX) { holes.push(main(U(CX + a))); if (Math.abs(a) === 9.1) holes.push({ u0: U(CX + a) - 0.85, u1: U(CX + a) + 0.85, z0: 9.1, z1: 11.7, depth: 0.4, back: D }); else holes.push(...small(U(CX + a))) }
    front.wall(S, 0, U(CX - BAY), FOOT, WT, holes.filter((h) => h.u1 < U(CX))); front.wall(S, U(CX + BAY), front.L, FOOT, WT, holes.filter((h) => h.u0 > U(CX)))
    const bay = k.face([CX - BAY, F - BD], [CX + BAY, F - BD])
    bay.wall(S, 0, 2 * BAY, FOOT, WT, [main(BAY), ...small(BAY), { u0: BAY - 0.55, u1: BAY + 0.55, z0: 19.35, z1: 21.6, depth: 0.45, back: D }])
    k.face([CX - BAY, F], [CX - BAY, F - BD]).wall(S, 0, BD, FOOT, WT); k.face([CX + BAY, F - BD], [CX + BAY, F]).wall(S, 0, BD, FOOT, WT)
    // the gable and its little metal roof running back into the tiles
    const prof: P2[] = detail ? [[-BAY, 24.35], [-2.75, 24.5], [-2.4, 24.85], [-1.9, 25.3], [-1, 25.85], [0, 26.25], [1, 25.85], [1.9, 25.3], [2.4, 24.85], [2.75, 24.5], [BAY, 24.35]] : [[-BAY, 24.35], [-2.4, 24.8], [0, 26.25], [2.4, 24.8], [BAY, 24.35]]
    const yb = (z: number) => F - OV + (z - EAVE) / SL + 0.12, fy = F - BD
    for (let i = 0; i + 1 < prof.length; i++) { const [a, za] = prof[i], [b, zb] = prof[i + 1]
      k.quad(S, [CX + a, fy, WT], [CX + b, fy, WT], [CX + b, fy, zb], [CX + a, fy, za])
      const e = 0.12, h = 0.14; k.quad(T, [CX + a, fy - e, za + h], [CX + b, fy - e, zb + h], [CX + b, yb(zb + h), zb + h], [CX + a, yb(za + h), za + h]); k.quad(T, [CX + a, fy - e, za - 0.04], [CX + b, fy - e, zb - 0.04], [CX + b, fy - e, zb + h], [CX + a, fy - e, za + h]); k.quad(T, [CX + b, fy - e, zb - 0.04], [CX + a, fy - e, za - 0.04], [CX + a, fy, za - 0.04], [CX + b, fy, zb - 0.04]) }
    for (const s of [-1, 1]) { const x = CX + s * BAY, p: V3[] = [[x, fy, WT], [x, yb(24.49), WT], [x, yb(24.49), 24.49], [x, fy, 24.49]]; k.poly(T, s > 0 ? p : p.reverse()) }
    // the coat of arms, the niche's hood and balcony
    if (detail) { bay.slab(S, [[BAY - 0.9, 22.5], [BAY - 0.55, 22], [BAY, 21.85], [BAY + 0.55, 22], [BAY + 0.9, 22.5], [BAY + 1.05, 23.6], [BAY + 0.7, 24.7], [BAY, 25.2], [BAY - 0.7, 24.7], [BAY - 1.05, 23.6]], 0.14); bay.boss(S, BAY, 23.6, 0.62, 0.9, 0.42, 0.14, 12); bay.boss(S, BAY, 24.85, 0.34, 0.3, 0.36, 0.14, 8); for (const s of [-1, 1]) for (const z of [22.7, 23.5, 24.2]) bay.boss(S, BAY + s * 0.82, z, 0.17, 0.3, 0.3, 0.14, 6)
      bay.block(S, BAY - 0.85, BAY + 0.85, 21.6, 21.85, 0.25, 0, 'b'); bay.block(S, BAY - 0.85, BAY + 0.85, 19.15, 19.35, 0.6, 0, 'b')
      bay.block(D, BAY - 0.8, BAY + 0.8, 20.2, 20.28, 0.56, 0.5, ''); for (let i = 0; i <= 8; i++) { const u = BAY - 0.77 + i * 0.1925; bay.block(D, u - 0.03, u + 0.03, 19.34, 20.21, 0.555, 0.505, 'tu') } }
    else bay.boss(S, BAY, 23.6, 0.95, 1.5, 0.3, 0, 8)
    // window dressings: a carved hood above, a carved panel below
    const dress = (f: Face, u: number, wide: boolean) => {
      f.slab(S, [[u - 1.2, 17.5], [u + 1.2, 17.5], [u + 1.2, 18.55], [u + 0.95, 19], [u - 0.95, 19], [u - 1.2, 18.55]], 0.26)
      f.block(S, u - 1.25, u + 1.25, 14.33, 14.53, 0.32, 0, 'b')
      if (!detail) { f.block(S, u - 1.05, u + 1.05, 12.9, 14.15, 0.12, 0, 'b'); return }
      for (const d of [-0.8, -0.27, 0.27, 0.8]) f.block(S, u + d - 0.13, u + d + 0.13, 17.62, 18.75, 0.44, 0.26, 'b')
      f.block(S, u - 1.15, u + 1.15, 18.78, 18.98, 0.55, 0, 'b')
      f.block(S, u - 1.05, u - 0.85, 12.85, 14.15, 0.24, 0, 'b'); f.block(S, u + 0.85, u + 1.05, 12.85, 14.15, 0.24, 0, 'b'); f.block(S, u - 0.85, u + 0.85, 12.85, 13.0, 0.24, 0, 'blr')
      f.boss(S, u, 13.6, 0.5, 0.42, 0.4, 0, 8); f.boss(S, u - 0.62, 13.65, 0.19, 0.4, 0.3, 0, 6); f.boss(S, u + 0.62, 13.65, 0.19, 0.4, 0.3, 0, 6)
      if (wide) { f.slab(S, [[u - 0.95, 19.05], [u + 0.95, 19.05], [u + 0.95, 20.7], [u - 0.95, 20.7]], 0.14); f.boss(S, u, 19.9, 0.6, 0.65, 0.4, 0.14, 8) }
      for (const s of [-1, 1]) for (let i = 0; i < 4; i++) { const z = 14.6 + i * 0.72, a = u + s * 1.09, b = u + s * 1.3; f.block(S, Math.min(a, b), Math.max(a, b), z, z + 0.4, 0.16, 0, 'b') }
      f.block(D, u - 0.13, u + 0.13, 12.05, 12.6, 0.07, 0, 'b') }
    for (const a of AX) dress(front, U(CX + a), Math.abs(a) > 17); dress(bay, BAY, false)
    for (const a of [-17.75, -9.1, 9.1, 17.75]) oval(front, U(CX + a), 22.4, 0.42, 0.62)
    // lisenes, the string line and the dark plinth
    for (const a of [-15.45, -11.15, -7.05, 7.05, 11.15, 15.45, 20]) front.block(S, U(CX + a) - 0.14, U(CX + a) + 0.14, detail ? 12.6 : 19.2, 23.2, 0.2, 0, 'bt')
    for (const [a, b] of [[U(-11.3), U(CX - BAY)], [U(CX + BAY), front.L]]) { front.block(S, a, b, 23.2, 23.42, 0.28, 0, detail ? 'bl' : 'blu'); front.block(D, a, b, FOOT, 9.35, 0.1, 0, 'blu') }
    bay.block(D, 0, 2 * BAY, FOOT, 9.35, 0.1, 0, 'bu')
    if (detail) for (const s of [-1, 1]) k.box(L, CX + s * (BAY + 0.17) - 0.07, CX + s * (BAY + 0.17) + 0.07, F - 0.2, F - 0.04, 9, 24, 'tu')
  }

  // ---- the south end: five upper windows over a glazed bay on the slope
  const south = k.face([X0, B], [X0, F]), SM = 9.3 // u from the back corner to the front corner
  south.wall(S, 0, south.L, FOOT, WT, [-2, -1, 0, 1, 2].map((i) => win(SM + i * 2.95, 1.75, 19.2, 21.75, 1, [])))
  if (detail) for (const i of [-2, -1, 0, 1, 2]) south.block(D, SM + i * 2.95 - 0.95, SM + i * 2.95 + 0.95, 19.06, 19.18, 0.14, 0, 'b')
  south.block(S, 0, south.L, 23.2, 23.42, 0.28, 0, detail ? 'b' : 'bu'); front.block(S, 0, U(-19.3), 23.2, 23.42, 0.28, 0, detail ? 'blr' : 'blru')
  { const x = -32.7, y0 = -13.2, y1 = 4, f = k.face([x, y1], [x, y0]), z0 = 13.2, z1 = 17.2, n = 5, s = f.L / n
    f.wall(S, 0, f.L, z0, z1, Array.from({ length: n }, (_, i) => win((i + 0.5) * s, s - 0.55, 13.95, 16.85, 2, [0.72], { depth: 0.2 })))
    k.face([x, y0], [X0, y0]).wall(S, 0, X0 - x, z0, z1); k.face([X0, y1], [x, y1]).wall(S, 0, X0 - x, z0, z1)
    k.quad(S, [x, y1, z0], [X0, y1, z0], [X0, y0, z0], [x, y0, z0]); k.box(T, x - 0.35, X0, y0 - 0.35, y1 + 0.35, z1, z1 + 0.22, 'r')
    // under the bay: a stone foot on the slope, open at the street end with two piers and a dark grille
    k.box(S, x + 0.15, X0, -7.2, y1 - 0.15, FOOT, z0, 'rtu'); for (const y of [y0 + 0.1, -10.2]) k.box(S, x + 0.15, x + 0.55, y, y + 0.4, FOOT, z0, 'tu')
    south.block(D, B + 7.2, B + 13, FOOT, z0, 0.12, 0, 'btlu') }
  if (detail) k.box(L, X0 - 0.2, X0 - 0.06, F + 0.35, F + 0.49, 9, 24, 'tu')

  // ---- the stair tower of the 1950s with its tall window
  { const a = -19.3, b = -11.3, y = -16.5, top = 25.9, f = k.face([a, y], [b, y]), h: Hole[] = [[15.2, 20.3], [20.65, 25.1]].map(([z0, z1]) => win(4, 5.9, z0, z1, 0, [], { frame: true, depth: 0.35 }))
    f.wall(S, 0, 8, FOOT, top, h); k.face([a, F], [a, y]).wall(S, 0, F - y, FOOT, top); k.face([b, y], [b, F]).wall(S, 0, F - y, FOOT, top)
    for (const [x, s] of [[a, -1], [b, 1]]) { const p: V3[] = [[x, F, FOOT + 14], [x, F + 2.6, FOOT + 14], [x, F + 2.6, top], [x, F, top]]; k.poly(S, s > 0 ? p : p.reverse()) }
    if (detail) { for (const q of h) { const H = q.z1 - q.z0; for (const u of [2.05, 4, 5.95]) f.block(T, u - 0.09, u + 0.09, q.z0 + 0.09, q.z1 - 0.09, -0.22, -0.35, 'btu'); for (const s of [0.2, 0.82]) f.block(T, q.u0 + 0.09, q.u1 - 0.09, q.z0 + H * s - 0.05, q.z0 + H * s + 0.05, -0.255, -0.35, 'blr') } }
    f.block(T, 0.75, 1.05, 15, 25.3, 0.1, 0, 'b'); f.block(T, 6.95, 7.25, 15, 25.3, 0.1, 0, 'b'); f.block(T, 1.05, 6.95, 20.3, 20.65, 0.1, 0, 'blr'); f.block(T, 1.05, 6.95, 25.1, 25.3, 0.1, 0, 'blr'); f.block(T, 1.05, 6.95, 15, 15.2, 0.1, 0, 'blr')
    const r = (d: number, z: number, back: number): V3[] => [[a - d, y - d, z], [b + d, y - d, z], [b + d, back, z], [a - d, back, z]]
    k.loft(T, [r(0.12, top, -11), r(0.12, top + 0.25, -11), r(-0.5, 26.7, -10)], true); k.poly(T, r(0.12, top, -11).reverse()) }

  // ---- the big tiled roof
  { const xa = X0 - OV, xb = X1 + OV, ya = F - OV, yb = B + OV, e: V3[] = [[xa, ya, EAVE], [xb, ya, EAVE], [xb, yb, EAVE], [xa, yb, EAVE]], p: V3 = [-25.3, RY, RIDGE], q: V3 = [28.7, RY, RIDGE]
    k.quad(R, e[0], e[1], q, p); k.quad(R, e[2], e[3], p, q); k.tri(R, e[1], e[2], q); k.tri(R, e[3], e[0], p)
    const lo = (v: V3): V3 => [v[0], v[1], EAVE - 0.22]; e.forEach((a, i) => { const b = e[(i + 1) % 4]; k.quad(D, lo(a), lo(b), b, a) }); k.poly(D, e.map(lo).reverse())
    // the long rooflight on the street slope
    const u0 = -9.2, u1 = 25, s0 = -12.1, s1 = -5, up = 0.16, P = (x: number, y: number, h = up): V3 => [x, y, roofAt(y) + h]
    k.quad(L, P(u0, s0), P(u1, s0), P(u1, s1), P(u0, s1))
    for (const [a, b] of [[[u0, s0], [u1, s0]], [[u1, s0], [u1, s1]], [[u1, s1], [u0, s1]], [[u0, s1], [u0, s0]]] as [P2, P2][]) k.quad(T, P(a[0], a[1], -0.1), P(b[0], b[1], -0.1), P(b[0], b[1]), P(a[0], a[1]))
    const rib = (x: number, w: number, a = s0, b = s1) => { const h = up + 0.1; k.quad(T, P(x - w, a, h), P(x + w, a, h), P(x + w, b, h), P(x - w, b, h)); k.quad(T, P(x + w, a, up), P(x + w, b, up), P(x + w, b, h), P(x + w, a, h)); k.quad(T, P(x - w, b, up), P(x - w, a, up), P(x - w, a, h), P(x - w, b, h)); k.quad(T, P(x - w, a, up), P(x + w, a, up), P(x + w, a, h), P(x - w, a, h)); k.quad(T, P(x + w, b, up), P(x - w, b, up), P(x - w, b, h), P(x + w, b, h)) }
    if (detail) { const n = 36; for (let i = 0; i <= n; i++) rib(u0 + 0.08 + ((u1 - u0 - 0.16) * i) / n, 0.07); for (const y of [-9.75, -7.4]) k.quad(T, P(u0, y - 0.07, up + 0.07), P(u1, y - 0.07, up + 0.07), P(u1, y + 0.07, up + 0.07), P(u0, y + 0.07, up + 0.07)) } else for (const x of [u0 + 7, u0 + 13.7, u0 + 20.5, u0 + 27.3]) rib(x, 0.14)
    // small roof windows on both slopes, the chimney
    const sky = (x: number, y: number, w: number, h: number) => { const s = y < RY ? 1 : -1, z = (v: number, d: number) => roofAt(v) + d, ya = y - (s * h) / 2, yb = y + (s * h) / 2, c: V3[] = [[x - (s * w) / 2, ya, 0], [x + (s * w) / 2, ya, 0], [x + (s * w) / 2, yb, 0], [x - (s * w) / 2, yb, 0]], t = c.map(([a, b]): V3 => [a, b, z(b, 0.14)]), l = c.map(([a, b]): V3 => [a, b, z(b, -0.05)]); k.poly(L, t); t.forEach((a, i) => { const j = (i + 1) % 4; k.quad(D, l[i], l[j], t[j], a) }) }
    if (detail) for (const x of [-27, -25.4, -23.8]) sky(x, -12.4, 0.85, 1.25)
    if (detail) for (const x of [-14.2, -12.2, -8.2, 8, 13, 19.4, 23.6]) sky(x, -1.2, 0.9, 1.2)
    k.box(R, 25.5, 26.7, -4.3, -3.3, 29, 31.5, 'u'); if (detail) { k.box(T, 25.4, 26.8, -4.4, -3.2, 31.5, 31.62); k.lathe(T, -20.8, -10.2, [[0.3, 25.8], [0.3, 27.9]], 8) } }

  // ---- back and north walls, the small north annex
  const back = k.face([X1, B], [X0, B]); back.wall(S, 0, back.L, FOOT, WT)
  const north = k.face([X1, F], [X1, B]); north.wall(S, 0, north.L, FOOT, WT, [win(2.2, 1.75, 14.55, 17.4, 2, [0.68]), win(2.2, 1.75, 9.95, 11.8, 2, [])]); north.block(S, 0, 4.3, 23.2, 23.42, 0.28, 0, detail ? 'blr' : 'blru')
  { const a = X1, b = 38.3, y0 = -9.7, y1 = -0.1, z = 24.15, e = 0.3, c: P2[] = [[a, y0], [b, y0], [b, y1], [a, y1]]
    for (let i = 0; i < 3; i++) { const f = k.face(c[i], c[i + 1]), n = i === 1 ? 3 : 1; f.wall(S, 0, f.L, FOOT, z + 0.05, [[9.95, 11.8], [14.55, 17.4]].flatMap(([q0, q1]) => Array.from({ length: n }, (_, j) => win(((j + 0.5) * f.L) / n, i === 1 ? 1.75 : 1.4, q0, q1, q1 > 12 ? 2 : 1, q1 > 12 ? [0.68] : [])))) }
    const E: V3[] = [[a - 0.05, y0 - e, z], [b + e, y0 - e, z], [b + e, y1 + e, z], [a - 0.05, y1 + e, z]], m = (y0 + y1) / 2, p: V3 = [31.5, m, 27.1], q: V3 = [36.1, m, 27.1]
    k.quad(R, E[0], E[1], q, p); k.tri(R, E[1], E[2], q); k.quad(R, E[2], E[3], p, q); const lo = (v: V3): V3 => [v[0], v[1], z - 0.2]; for (let i = 0; i < 3; i++) k.quad(D, lo(E[i]), lo(E[i + 1]), E[i + 1], E[i]); k.poly(D, E.map(lo).reverse()) }

  // ---- the entrance of 2012: a glass hall under a dark flying roof
  { const x0 = -33, x1 = -10.6, y = -19.6, z0 = 9.6, z1 = 13.75, fl = 10.35, roofZ = 14.15, back = F
    const glaze = (f: Face, u0: number, u1: number, a: number, b: number, n: number) => { f.rect(G, u0, u1, a, b); if (!detail) n = Math.ceil(n / 2); for (let i = 0; i <= n; i++) { const u = u0 + ((u1 - u0) * i) / n, h = detail ? 0.05 : 0.09; f.block(D, Math.max(u0, u - h), Math.min(u1, u + h), a, b, 0.12, 0, 'btu') } }
    const f = k.face([x0, y], [x1, y]), d0 = 17.6, d1 = 21.2
    f.wall(D, 0, d0, FOOT, z0); f.wall(D, d1, f.L, FOOT, z0); glaze(f, 0, d0, z0, z1, 12); glaze(f, d1, f.L, z0, z1, 1)
    // the recessed doors and the steps up to them
    const g = 0.7, door = f; door.wall(D, d0, d1, FOOT, z1, [{ u0: d0, u1: d1, z0: fl, z1, depth: g, back: 'window', reveal: D }])
    door.block(D, d0, d1, 12.5, 12.7, -g + 0.14, -g, 'blr'); for (const u of detail ? [d0 + 0.6, d0 + 1.2, d0 + 1.8, d0 + 2.4, d0 + 3] : [d0 + 1.8]) door.block(D, u - 0.05, u + 0.05, fl, z1, -g + 0.1, -g, 'btu')
    const n = detail ? 5 : 2; for (let i = 0; i < n; i++) f.block(S, d0 - 0.9, d1 + 0.9, FOOT, fl - ((i + 0.02) * 0.95) / n, 1 + (i * 1.6) / n, i ? 1 + ((i - 1) * 1.6) / n : 0, 'bu')
    if (detail) for (const u of [d0 - 0.75, d1 + 0.75]) { f.block(D, u - 0.03, u + 0.03, fl - 0.03, fl + 0.95, 0.9, 0.84, 'u'); f.block(D, u - 0.03, u + 0.03, 9.3, 10.1, 2.45, 2.39, 'u'); const a = f.at(u - 0.03, fl + 0.9, 0.87), b = f.at(u + 0.03, fl + 0.9, 0.87), c = f.at(u + 0.03, 10.05, 2.42), e = f.at(u - 0.03, 10.05, 2.42), up = (v: V3): V3 => [v[0], v[1], v[2] + 0.06]; k.quad(D, e, c, b, a); k.quad(D, up(a), up(b), up(c), up(e)); k.quad(D, e, a, up(a), up(e)); k.quad(D, b, c, up(c), up(b)); k.quad(D, a, b, up(b), up(a)); k.quad(D, c, e, up(e), up(c)) }
    const e = k.face([x1, y], [x1, back]), w = k.face([x0, back], [x0, y]); e.wall(D, 0, e.L, FOOT, z0); glaze(e, 0, e.L, z0, z1, 3); w.wall(D, 0, w.L, FOOT, z0); glaze(w, 0, w.L, z0, z1, 3)
    // the roof: thin, dark, folded down at the south end over a lower glass bay
    k.box(D, x0 - 0.5, -9, y - 1.5, back, z1, roofZ, detail ? 'b' : 'b')
    k.box(D, x0 - 0.5, x0 - 0.02, y - 1.5, y - 0.02, 12.75, z1, 't')
    const lx = -34.9; k.box(D, lx - 0.5, x0, y - 0.6, back - 0.6, 12.5, 12.75, 'r'); { const a = k.face([lx, y + 0.3], [x0, y + 0.3]), b = k.face([lx, back - 0.9], [lx, y + 0.3]), c = k.face([x0, back - 0.9], [lx, back - 0.9]); for (const q of [a, b, c]) { q.wall(D, 0, q.L, FOOT, z0); glaze(q, 0, q.L, z0, 12.5, q === b ? 3 : 1) } }
  }

  // ---- the gallery wing of 1986 round the courtyard
  { const gx0 = -11.3, gx1 = 30.5, gy0 = 12.3, gy1 = 25.8, wt = 23.2
    const par = (c: P2[], z: number, h: number, t: number) => { const n = c.length, at = (i: number, t: number): P2 => { const p = c[i], a = c[(i + n - 1) % n], b = c[(i + 1) % n], d1 = Math.hypot(p[0] - a[0], p[1] - a[1]), d2 = Math.hypot(b[0] - p[0], b[1] - p[1]), n1: P2 = [-(p[1] - a[1]) / d1, (p[0] - a[0]) / d1], n2: P2 = [-(b[1] - p[1]) / d2, (b[0] - p[0]) / d2]; return [p[0] + (n1[0] + n2[0]) * t, p[1] + (n1[1] + n2[1]) * t] }, I = c.map((_, i) => at(i, t)), O = c.map((_, i) => at(i, -0.07)), lo = z - 0.3 // the coping stands 7 cm proud
      O.forEach((a, i) => { const j = (i + 1) % n, b = O[j]; k.quad(T, [c[i][0], c[i][1], lo], [c[j][0], c[j][1], lo], [b[0], b[1], lo], [a[0], a[1], lo]); k.quad(T, [a[0], a[1], lo], [b[0], b[1], lo], [b[0], b[1], z + h], [a[0], a[1], z + h]); k.quad(T, [a[0], a[1], z + h], [b[0], b[1], z + h], [I[j][0], I[j][1], z + h], [I[i][0], I[i][1], z + h]); k.quad(T, [I[j][0], I[j][1], z], [I[i][0], I[i][1], z], [I[i][0], I[i][1], z + h], [I[j][0], I[j][1], z + h]) }); return I }
    const ring = (c: P2[], z: number) => c.forEach((a, i) => { const f = k.face(a, c[(i + 1) % c.length]); f.wall(S, 0, f.L, FOOT, z) })
    const cap = (c: P2[], z: number, h: number, t: number, m: string) => { const I = par(c, z, h, t); k.poly(m, I.map(([x, y]): V3 => [x, y, z])) }
    // gallery: white terrace strip towards the court, saw-tooth rooflights over the hall
    const g: P2[] = [[gx0, gy0], [gx1, gy0], [gx1, gy1], [gx0, gy1]], ms = 17.8
    ring(g, wt - 0.3)
    { const I = par(g, wt, 0.3, 0.45); k.quad(T, [I[0][0], I[0][1], wt], [I[1][0], I[1][1], wt], [I[1][0], ms, wt], [I[0][0], ms, wt]); const hi = 24.75, lo = 23.45, n = detail ? 16 : 8, w = (I[1][0] - I[0][0]) / n, a = ms, b = I[2][1]
      k.quad(T, [I[0][0], a, wt], [I[1][0], a, wt], [I[1][0], a, lo], [I[0][0], a, lo])
      if (b < gy1) k.quad(T, [I[1][0], b, wt], [I[0][0], b, wt], [I[0][0], b, lo], [I[1][0], b, lo])
      k.quad(T, [I[0][0], b, wt], [I[0][0], a, wt], [I[0][0], a, lo], [I[0][0], b, lo]); k.quad(T, [I[1][0], a, wt], [I[1][0], b, wt], [I[1][0], b, lo], [I[1][0], a, lo])
      for (let i = 0; i < n; i++) { const x = I[0][0] + w * i, y = x + w * 0.72, z = x + w; k.quad(T, [x, a, lo], [y, a, hi], [y, b, hi], [x, b, lo]); k.quad(L, [y, a, hi], [z, a, lo], [z, b, lo], [y, b, hi]); k.tri(T, [x, a, lo], [z, a, lo], [y, a, hi]); k.tri(T, [z, b, lo], [x, b, lo], [y, b, hi]) } }
    // the court side of the gallery: a band of glass
    { const f = k.face([gx0, gy0], [gx1, gy0]); f.block(D, 9.6, 36.8, 17.2, 20.6, 0.1, 0, 'b'); const n = detail ? 18 : 6; for (let i = 0; i < n; i++) f.rect(G, 9.7 + (27 * i) / n + 0.07, 9.7 + (27 * (i + 1)) / n - 0.07, 17.35, 20.45, 0.17) }
    for (const [a, b] of [[gx0, -5.4], [-3, 26.8]]) k.quad(D, [a, B, 15.5], [b, B, 15.5], [b, gy0, 15.5], [a, gy0, 15.5]) // the court's grey floor, just above the map's ground
    // south link with its lower room, north link
    cap([[-17.4, B], [gx0, B], [gx0, 22.5], [-17.4, 22.5]], 21.8, 0.35, 0.4, R); ring([[-17.4, B], [gx0, B], [gx0, 22.5], [-17.4, 22.5]], 21.5)
    { const c: P2[] = [[-25.6, 18.1], [-21.6, 14], [-17.4, 14], [-17.4, 22.5], [-25.6, 22.5]]; for (const i of [0, 1, 3, 4]) { const f = k.face(c[i], c[(i + 1) % 5]); f.wall(S, 0, f.L, FOOT, 17.2) } cap(c, 17.5, 0.25, 0.3, R) }
    cap([[26.8, B], [33.8, B], [33.8, 21.5], [gx1, 21.5], [gx1, gy0], [26.8, gy0]], 22.3, 0.35, 0.4, R); ring([[26.8, B], [33.8, B], [33.8, 21.5], [gx1, 21.5], [gx1, gy0], [26.8, gy0]], 22)
    cap([[-5.4, B], [-3, B], [-3, gy0], [-5.4, gy0]], 21.4, 0.25, 0.3, T); ring([[-5.4, B], [-3, B], [-3, gy0], [-5.4, gy0]], 21.1)
  }
  return k
}

if (import.meta.main) {
  write('kiel-kunsthalle', 'Kunsthalle zu Kiel', build(false), MATS, 6500, 244900)
  write('kiel-kunsthalle', 'Kunsthalle zu Kiel', build(true), MATS, 39900, 1490000)
}
