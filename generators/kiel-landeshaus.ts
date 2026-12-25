/**
 * Landeshaus Kiel, Germany: the former naval academy of 1888, seat of the Landtag of Schleswig-Holstein since 1950
 * (top storey rebuilt after the war), with the glass plenary hall by Anja Brüning and Wolfgang-Michael Pax
 * (2001-2003) on the fjord side.
 * Original procedural geometry, CC0-1.0. Writes models/kiel-landeshaus.glb and models/kiel-landeshaus.detail.glb.
 * The wall and window helpers come from kiel-rathaus.ts.
 *
 * Sources (all looked at for this model; nothing copied from any map or 3D imagery):
 *  - LoD2 building model (outline, roof heights), DGM1 (ground) and DOP20 (roof plan, terrace, courts),
 *    GeoBasis-DE/LVermGeo SH, CC BY 4.0, https://www.schleswig-holstein.de/LVERMGEOSH/
 *  - OpenStreetMap relation/1330750 and its parts, OpenStreetMap contributors, ODbL 1.0
 *  - "Landeshaus (Kiel)", de.wikipedia.org, CC BY-SA 4.0 (dates, architects)
 *  - Wikimedia Commons (https://commons.wikimedia.org/wiki/File:<title>):
 *    "Landeshaus-Kiel-msu-2023-0I9A-9344-9344.jpg" (fjord front, measured), "Matthias Suessen -5349.jpg",
 *    "Matthias Suessen -5351.jpg", "LandeshausSchleswigHolstein msu2017-8798.jpg", Matthias Süßen, CC BY-SA 4.0
 *    "Kiel IMG 3641 landtag.JPG", Bjoertvedt, CC BY-SA 3.0 (from above)
 *    "Landtag Kiel Schleswig-Holstein.jpg", "Landtag Kiel Schleswig-Holstein1.jpg" (north end) and "Landtag
 *    Schleswig-Holstein.jpg" (night), R.Bajela, CC BY-SA 4.0
 *    "Landtag Schleswig-Holstein6705.JPG", Olaf Kosinsky, CC BY-SA 3.0 (plenary hall from the side)
 *    "Schleswig-Holsteinischer Landtag 2021.jpg" (CC BY-SA 4.0) and "Schleswig-Holsteinischer Landtag bei Nacht.jpg"
 *    (CC BY 4.0), DYVER
 *    "Landeshaus Kiel (01) (35332148850).jpg" and "Landeshaus Kiel (24874106304).jpg", Rüdiger Stehn, CC BY-SA 2.0
 *    "Landeshaus-SH kl.JPG", Schmull, CC BY-SA 3.0 (street side, 2004)
 *    "Landeshaus Kiel.jpg", N-Lange.de, CC BY-SA 3.0; "Kiel Landeshaus 2012.jpg", Peter Oldekop, CC BY-SA 3.0
 *    "Landeshaus im Düsternbrooker Weg 70-76 (Kiel 67.232).jpg", Friedrich Magnussen, Stadtarchiv Kiel, CC BY-SA 3.0 DE
 *
 * Measured: outline, wing and centre heights, storeys and window axes of the fjord front (2023 photo against LoD2, which
 * agree on a front of 23 m), plenary hall, terrace and roofs (LoD2, DOP20). Published: dates and architects.
 * Corrected against LoD2: it ends the raised centre at the wings; DOP20 and the photos show it 7 m further out.
 * Estimated: relief depths; the south end (after the north end); the street front, whose centre is known from one small
 * photo of 2004 through trees (pale cladding, set-back top, portals: its window sizes are guesses); the courts.
 * The hall's metal roof edge, the glazing bars and the masts are drawn in the sandstone tone, to leave a material for the green glass.
 * State shown: 2023. Left out: patterned brickwork, gutters, guy wires, the bell column and the sculptures on the lawn,
 * basement windows on the street side (the map's ground covers them).
 *
 * Local frame: -y faces the fjord (bearing 113.9), +y the street, heights above sea level.
 */
import { PALETTE, finish } from './palette'
import type { MaterialSpec, V3 } from './mesh'
import { Face, Kit, write, type Hole, type P2 } from './kiel-rathaus'

const OX = -2, OY = 0, Z0 = 3 // heights are authored above sea level; Z0 is the model's foot
class Asl extends Kit { tri(m: string, a: V3, b: V3, c: V3) { const f = (p: V3): V3 => [p[0], p[1], p[2] - Z0]; super.tri(m, f(a), f(b), f(c)) } }

/** At night the fjord front is lit from the lawn, brightest low down; the other sides stay dark. */
const floodlight = (p: V3, n: V3) => (n[1] < -0.6 && p[1] + OY < -17 && p[1] + OY > -26 ? Math.max(0.35, 0.95 - (p[2] + Z0 - 7) * 0.028) : 0)
const B = 'brick', S = 'stone', C = 'copper', D = 'dark', M = 'stone', V = 'hall', G = 'window', FOOT = Z0
const MATS: Record<string, MaterialSpec> = {
  brick: { ...finish('kiel-landeshaus-brick', 0xba633f), floodlight },
  stone: { ...finish('kiel-landeshaus-sandstone', 0xd8d0bb), floodlight },
  copper: finish('kiel-landeshaus-copper', 0x9fb8a8, 0.8),
  dark: finish('kiel-landeshaus-dark-copper', 0x434f48, 0.7),
  window: PALETTE.window,
  hall: { name: 'window-2', color: 0x74a78f, roughness: 0.3 }, // the plenary hall's sea-green glass, lit at night
}
type Look = 'white' | 'pair' | 'plain'

function build(detail: boolean) {
  const k = new Asl(OX, OY, detail)
  const beam = (m: string, a: V3, b: V3, w: number, h = w) => {
    const d: V3 = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], up = Math.abs(d[2]) > 0.9 * Math.hypot(...d), s: V3 = up ? [1, 0, 0] : ((l) => [d[1] / l, -d[0] / l, 0] as V3)(Math.hypot(d[0], d[1]))
    const c: V3 = [s[1] * d[2] - s[2] * d[1], s[2] * d[0] - s[0] * d[2], s[0] * d[1] - s[1] * d[0]], l = Math.hypot(...c), t: V3 = [c[0] / l, c[1] / l, c[2] / l]
    const P = (p: V3, i: number, j: number): V3 => [p[0] + (s[0] * i * w + t[0] * j * h) / 2, p[1] + (s[1] * i * w + t[1] * j * h) / 2, p[2] + (s[2] * i * w + t[2] * j * h) / 2]
    const q: P2[] = [[-1, -1], [1, -1], [1, 1], [-1, 1]]
    q.forEach(([i, j], n) => { const [e, f] = q[(n + 1) % 4]; k.quad(m, P(a, e, f), P(a, i, j), P(b, i, j), P(b, e, f)) })
  }

  // The storeys, above sea level: basement, ground floor, two round-arched floors, the low top floor of 1950.
  const BASE = 7.2, STR = 13, CORN = 25.25, EAVE = 25.7, TOP = 26.75
  const steps = detail ? 8 : 4
  const opening = (u: number, w: number, z0: number, z1: number, rise: number, look: Look): { main: Hole[]; back?: () => void } => {
    if (!detail) return { main: [{ u0: u - w / 2, u1: u + w / 2, z0, z1, ...(rise > 0.5 ? { rise, seg: steps } : {}) }] }
    if (look === 'white') return { main: [{ u0: u - w / 2, u1: u + w / 2, z0, z1, rise, seg: rise > 0.5 ? steps : 4, depth: 0.28, bars: [2, z1 - z0 > 3 ? [0.33, 0.62] : [0.3, 0.6]], bar: S }] }
    return { main: [{ u0: u - w / 2 - 0.12, u1: u + w / 2 + 0.12, z0, z1: z1 + 0.35, rise: rise > 0.5 ? w / 2 + 0.12 : rise, seg: rise > 0.5 ? 6 : 2, depth: 0.2, back: null }] }
  }
  /** The lights inside a blind arch: two (or three) round-headed ones with a brick pier between. */
  const lights = (f: Face, u: number, w: number, z0: number, z1: number, rise: number, n: number) => {
    const p = 0.24, l = (w - p * (n - 1)) / n
    f.wall(B, u - w / 2 - 0.25, u + w / 2 + 0.25, z0, z1 + 0.4, Array.from({ length: n }, (_, i): Hole => { const a = u - w / 2 + i * (l + p); return { u0: a, u1: a + l, z0: z0 + 0.02, z1: rise > 0.5 ? z1 - 0.45 : z1 - 0.1, rise: rise > 0.5 ? l / 2 : 0.1, seg: rise > 0.5 ? 4 : 2, depth: 0.18, bars: [0, [0.55]], bar: S } }), -0.2)
  }
  type Bay = { u: number; look: Look; n?: number; w?: number }
  /** One stretch of the old front. c: a corner block, a little higher; bays: window axes. */
  const front = (f: Face, bays: Bay[], opt: { corner?: boolean; pairs?: number[]; attic?: number[]; l?: boolean; r?: boolean; from?: number; door?: number; sill?: number } = {}) => {
    const up = opt.corner ? 0.55 : 0, l = opt.l ?? true, r = opt.r ?? true, z = opt.from ?? FOOT
    const band = (m: string, z0: number, z1: number, d: number, skip = 'b') => f.block(m, l ? -d : 0, r ? f.L + d : f.L, z0, z1, d, 0, skip)
    const floors: Hole[] = [], attic = opt.attic ?? bays.map((b) => b.u), low: Hole[] = []
    for (const b of bays) {
      const w = b.w ?? 1.85
      for (const [z0, z1, rise] of [[8.1, 11.65, 0.3], [13.85, 17.1, w / 2], [19.2, 21.7, w / 2]]) { floors.push(...opening(b.u, w, z0, z1, rise, b.look).main); if (detail && b.look === 'pair') lights(f, b.u, w, z0, z1, rise, b.n ?? 2)
        if (detail) f.block(S, b.u - w / 2 - 0.2, b.u + w / 2 + 0.2, z0 - 0.28, z0, 0.16) }
      if (b.u !== opt.door && opt.sill !== 0) for (const o of [-0.52, 0.52]) low.push({ u0: b.u + o - 0.36, u1: b.u + o + 0.36, z0: opt.sill ?? 5.15, z1: 6.5, depth: 0.25 })
    }
    for (const u of opt.pairs ?? []) for (const [z0, z1] of [[8.2, 11.1], [13.75, 16.8], [19.05, 21.7]]) { floors.push({ u0: u - 0.98, u1: u + 0.98, z0, z1, depth: 0.2, bars: [3, [0.35, 0.68]], bar: S }); if (detail) f.block(S, u - 1.1, u + 1.1, z0 - 0.22, z0, 0.12) }
    for (const u of opt.pairs ?? []) low.push({ u0: u - 0.5, u1: u + 0.5, z0: 5.15, z1: 6.5, depth: 0.25 })
    if (opt.door) { low.push({ u0: opt.door - 0.85, u1: opt.door + 0.85, z0: 4.75, z1: 7, depth: 0.45, cut: true, back: D }); for (const o of [-1.3, 1.3]) f.block(S, opt.door + o - 0.35, opt.door + o + 0.35, FOOT, 7.1, 0.45); f.block(S, opt.door - 2, opt.door + 2, 7.1, 7.55, 0.6) }
    for (const u of attic) floors.push({ u0: u - 0.68, u1: u + 0.68, z0: 23.4, z1: 24.8, depth: 0.2, bars: [1, []], bar: S })
    f.wall(B, 0, f.L, Math.max(BASE, z), CORN + up, z > BASE ? [] : floors); if (z < BASE) f.wall(S, 0, f.L, FOOT, BASE, detail ? low : low.filter((h, i) => h.cut || opt.pairs || i % 2 === 0).map((h) => ({ ...h, u1: h.u0 + (h.cut ? 1.7 : opt.pairs ? 1 : 1.76) })))
    band(S, CORN + up, EAVE + up, 0.32); band(D, EAVE + up, TOP + up, 0.5)
    if (z < BASE) { band(S, STR, STR + 0.4, 0.2); if (detail) { band(S, BASE - 0.1, BASE + 0.12, 0.14); band(B, STR - 0.3, STR, 0.12); if (!opt.corner) { const n = Math.round(f.L / 0.68); for (let i = 0; i < n; i++) f.block(B, ((i + 0.5) * f.L) / n - 0.13, ((i + 0.5) * f.L) / n + 0.13, STR - 0.72, STR - 0.3, 0.12, 0, 'bu') } band(B, 22.5, 22.72, 0.08) } }
  }
  const bays = (list: number[], look: Look, n?: number, w?: number): Bay[] => list.map((u) => ({ u, look, n, w }))
  const seven = (a: number, d: number) => Array.from({ length: 7 }, (_, i) => a + d * i)

  // ---- the fjord front
  const XL = -50.75, XR = 46.2, XC = -40.9, XD = 36.4, YF = -18, YB = 27.5
  front(k.face([XL, -19.2], [XC, -19.2]), [], { corner: true, pairs: [3.5, 6.25], attic: [2.75, 7.05] })
  front(k.face([XC, YF], [-12.6, YF]), bays(seven(2.44, 3.91), 'white'), { l: false, r: false })
  front(k.face([8.1, YF], [XD, YF]), bays(seven(1.7, 4.03), 'pair'), { l: false, r: false })
  front(k.face([XD, -19.2], [XR, -19.2]), [], { corner: true, pairs: [3.55, 6.3], attic: [2.75, 7.05] })
  // ---- the two ends and the street side
  const XS = -49.55, XT = 45, YN = -9.4, YT = 19, YS = 28.8
  front(k.face([XR, -19.2], [XR, YN]), bays([4.9], 'pair', 3, 3), { corner: true, attic: [2.75, 7.05] })
  front(k.face([XT, YN], [XT, YT]), bays(seven(2.1, 4.03), 'pair'), { l: false, r: false, sill: 5.5, door: 2.1 + 4.03 * 3 })
  front(k.face([XR, YT], [XR, YS]), bays([4.9], 'pair', 3, 3), { sill: 0, corner: true, attic: [2.75, 7.05] })
  front(k.face([XR, YS], [XD, YS]), bays([4.9], 'pair', 3, 3), { sill: 0, corner: true, attic: [2.75, 7.05] })
  front(k.face([XD, YB], [8, YB]), bays(seven(2.1, 4.03), 'pair'), { sill: 0, l: false, r: false })
  front(k.face([-12.8, YB], [XC, YB]), bays(seven(2.05, 4), 'pair'), { sill: 0, l: false, r: false })
  front(k.face([XC, YS], [XL, YS]), bays([4.9], 'pair', 3, 3), { sill: 0, corner: true, attic: [2.75, 7.05] })
  front(k.face([XL, YS], [XL, YT]), bays([4.9], 'pair', 3, 3), { sill: 0, corner: true, attic: [2.75, 7.05] })
  front(k.face([XS, YT], [XS, YN]), bays(seven(2.1, 4.03), 'pair'), { l: false, r: false, sill: 5.5, door: 2.1 + 4.03 * 3 })
  front(k.face([XL, YN], [XL, -19.2]), bays([4.9], 'pair', 3, 3), { corner: true, attic: [2.75, 7.05] })
  // short returns of the corner blocks, and their raised inner edges
  for (const [a, b] of [[[XC, -19.2], [XC, YF]], [[XD, YF], [XD, -19.2]], [[XR, YN], [XT, YN]], [[XT, YT], [XR, YT]], [[XD, YS], [XD, YB]], [[XC, YB], [XC, YS]], [[XL, YT], [XS, YT]], [[XS, YN], [XL, YN]]] as [P2, P2][]) {
    const f = k.face(a, b); f.wall(S, 0, f.L, FOOT, BASE); f.wall(B, 0, f.L, BASE, CORN + 0.55); f.block(S, 0, f.L, CORN + 0.55, EAVE + 0.55, 0.32); f.block(D, 0, f.L, EAVE + 0.55, TOP + 0.55, 0.5); f.block(S, 0, f.L, STR, STR + 0.4, 0.2)
  }
  const CT = TOP + 0.55, block = (x0: number, x1: number, y0: number, y1: number, ix: number, iy: number) => { // ix, iy: the inner sides
    k.quad(C, [x0, y0, CT], [x1, y0, CT], [x1, y1, CT], [x0, y1, CT]); const s = (f: Face) => f.wall(D, 0, f.L, 25.6, CT)
    const a = Math.max(x0, XS), b = Math.min(x1, XT), c = Math.max(y0, YF), d = Math.min(y1, YB); s(ix > 0 ? k.face([x1, c], [x1, d]) : k.face([x0, d], [x0, c])); s(iy > 0 ? k.face([b, y1], [a, y1]) : k.face([a, y0], [b, y0]))
  }
  block(XL, XC, -19.2, YN, 1, 1); block(XD, XR, -19.2, YN, -1, 1); block(XL, XC, YT, YS, 1, -1); block(XD, XR, YT, YS, -1, -1)

  // ---- roofs of the wings and the two courts
  const c0 = [-38.2, -9.8, -6.2, 14.3], c1 = [11.6, 33.6, -6.2, 16.1], RZ = TOP + 0.5
  const ridge = (x0: number, x1: number, y0: number, y1: number, along: 'x' | 'y', r: number) => { if (along === 'x') { k.quad(C, [x0, y0, TOP], [x1, y0, TOP], [x1, r, RZ], [x0, r, RZ]); k.quad(C, [x0, r, RZ], [x1, r, RZ], [x1, y1, TOP], [x0, y1, TOP]) } else { k.quad(C, [x0, y1, TOP], [x0, y0, TOP], [r, y0, RZ], [r, y1, RZ]); k.quad(C, [r, y1, RZ], [r, y0, RZ], [x1, y0, TOP], [x1, y1, TOP]) } }
  ridge(XC, -12.5, YF, -6.2, 'x', -10.4); ridge(8, XD, YF, -6.2, 'x', -10.4); ridge(XC, -12.7, 14.3, YB, 'x', 20.2); ridge(7.9, XD, 16.1, YB, 'x', 20.2)
  ridge(XS, -38.2, YN, YT, 'y', -42.3); ridge(33.6, XT, YN, YT, 'y', 37.6)
  for (const [x0, x1, y0, y1] of [[7.9, 11.6, -6.2, -0.8], [7.9, 11.6, 14.3, 16.1]]) k.quad(C, [x0, y0, TOP], [x1, y0, TOP], [x1, y1, TOP], [x0, y1, TOP])
  for (const [x, a, b] of [[XC, -8.9, YN], [XD, YN, -8.9], [XC, YT, 18.2], [XD, 18.2, YT]]) { const f = k.face([x, a], [x, b]); f.wall(C, 0, f.L, 26.7, 27.11) }
  if (detail) { // the walkways on the ridges
    for (const [x0, x1, y] of [[XC, -20.5, -10.4], [8.2, XD, -10.4], [XC, -17.5, 20.2], [12.4, XD, 20.2]]) k.box(M, x0, x1, y - 0.3, y + 0.3, RZ - 0.1, RZ + 0.1, 'lru'); for (const x of [-42.3, 37.6]) k.box(M, x - 0.3, x + 0.3, YN, YT, RZ - 0.1, RZ + 0.1, 'fbu')
    for (const [x, y, h] of [[-31, -15, 0.9], [-26, -13.5, 0.7], [-20.3, -13.6, 0.9], [-30, 23.5, 0.8], [26, 23.8, 0.8], [36, -12.6, 0.8]]) k.box(D, x - 0.6, x + 0.6, y - 0.5, y + 0.5, TOP, RZ + h, 'u')
  }
  const court = ([x0, x1, y0, y1]: number[], floor: number) => {
    for (const f of [k.face([x1, y0], [x0, y0]), k.face([x0, y0], [x0, y1]), k.face([x0, y1], [x1, y1]), k.face([x1, y1], [x1, y0])]) {
      const n = Math.max(2, Math.round(f.L / 4)), hs = (a: number, b: number, w: number): Hole[] => Array.from({ length: n }, (_, i) => { const u = ((i + 0.5) * f.L) / n; return { u0: u - w, u1: u + w, z0: a, z1: b, depth: 0.2, bars: undefined } })
      f.wall(B, 0, f.L, floor, TOP, [...hs(23.4, 24.8, 0.68), ...(detail ? hs(19.4, 21.8, 0.8) : [])]); if (detail) f.block(D, 0, f.L, TOP - 0.35, TOP - 0.05, 0.12, 0, 'blr')
    }
  }
  court(c0, 8.2); court(c1, 17.8)
  k.quad(D, [c0[0], c0[2], 8.2], [c0[1], c0[2], 8.2], [c0[1], c0[3], 8.2], [c0[0], c0[3], 8.2]); k.box(C, -31, -9.8, 7.9, 14.3, 8.2, 11.5, 'bru')
  { // the glass roof over the right-hand court, folded to a point
    const [x0, x1, y0, y1] = c1, p: V3 = [22.6, 5, 21.1], q: V3[] = [[x0, y0, 18.1], [x1, y0, 18.1], [x1, y1, 18.1], [x0, y1, 18.1]]
    q.forEach((a, i) => { k.tri(G, a, q[(i + 1) % 4], p); beam(M, a, p, 0.3, 0.4) })
    if (detail) q.forEach((a, i) => { const b = q[(i + 1) % 4]; for (let j = 1; j < 8; j++) { const t = j / 8, e: V3 = [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, 18.12], s = t < 0.5 ? a : b, w = t < 0.5 ? t * 2 : (1 - t) * 2; beam(M, e, [s[0] + (p[0] - s[0]) * w, s[1] + (p[1] - s[1]) * w, 18.12 + 2.98 * w], 0.14, 0.3) } })
  }
  for (const [x, m] of [[18.2, M], [-27.2, B]] as [number, string][]) { // the glazed stair towers in the corners of the courts
    k.box(G, x - 2, x + 2, -6.3, -1.6, 8.2, 25, 'ftu'); for (const [a, b] of [[-2, -1.6], [2, -1.6]]) k.box(m, x + a - 0.18, x + a + 0.18, b - 0.18, b + 0.18, 8.2, 25, 'tu'); const r: V3[] = [[x - 2.3, -6.2, 25], [x + 2.3, -6.2, 25], [x + 2.3, -1.3, 25], [x - 2.3, -1.3, 25]], r2 = r.map((v): V3 => [v[0], v[1], 25.3]); k.loft(m, [r, r2], false, true); r2.forEach((v, i) => k.tri(m, v, r2[(i + 1) % 4], [x, -3.7, 26.5]))
  }

  // ---- the raised centre towards the fjord
  const F0 = -12.6, F1 = 8.1, FY = -25.2, FT = 29.5, u0 = 10.4
  const ff = k.face([F0, FY], [F1, FY]), fl = k.face([F0, -0.8], [F0, FY]), fr = k.face([F1, FY], [F1, -0.8]), fb = k.face([F1, -0.8], [F0, -0.8])
  const big = [-6.05, 0, 6.05].map((o) => o + u0), six = Array.from({ length: 6 }, (_, i) => u0 + (i - 2.5) * 2.64)
  ff.wall(B, 0, ff.L, 12.5, 27.35, [...big.map((u): Hole => ({ u0: u - 1.2, u1: u + 1.2, z0: 14.75, z1: 20.25, depth: 0.35, cut: true, bars: [2, [0.25, 0.5, 0.75]], bar: S })), ...six.map((u): Hole => ({ u0: u - 0.98, u1: u + 0.98, z0: 24, z1: 26.5, depth: 0.2, bars: [3, [0.34, 0.67]], bar: S }))])
  ff.wall(S, 0, ff.L, FOOT, BASE); ff.wall(B, 0, ff.L, BASE, 12.5)
  for (const u of big) { for (const s of [-1, 1]) ff.block(S, u + s * 1.32 - 0.12, u + s * 1.32 + 0.12, 14.4, 21.95, 0.14); ff.block(S, u - 1.2, u + 1.2, 20.25, 21.95, detail ? 0.08 : 0.14, 0, detail ? 'lr' : 'blr'); if (detail) ff.block(S, u - 1.2, u + 1.2, 21.7, 21.95, 0.14, 0.08, 'blr') }
  if (detail) for (const u of six) { ff.block(S, u - 1.1, u + 1.1, 23.8, 24, 0.12); ff.block(S, u - 1.1, u + 1.1, 26.5, 26.65, 0.08) }
  const side = (f: Face, a: number, b: number, lo: number, hi: number) => { f.wall(S, a, b, FOOT, BASE); f.wall(B, a, b, BASE, 27.35, [{ u0: (a + b) / 2 - 0.9, u1: (a + b) / 2 + 0.9, z0: 8.1, z1: 11.6, depth: 0.25, bars: [2, [0.35, 0.65]], bar: S }]); f.wall(B, lo, hi, 26, 27.35); f.block(S, a, b, STR, STR + 0.4, 0.2) }
  side(fl, fl.L - 7.2, fl.L, 0, fl.L - 7.2); side(fr, 0, 7.2, 7.2, fr.L); fb.wall(B, 0, fb.L, 8, 27.35)
  for (const f of [ff, fl, fr, fb]) { f.block(S, -0.32, f.L + 0.32, 27.3, 27.85, 0.32); f.block(D, -0.5, f.L + 0.5, 27.85, FT, 0.5); if (detail && f !== fb) f.block(B, f === fl ? f.L - 7.2 : 0, f === fr ? 7.2 : f.L, 23.1, 23.35, 0.08) }
  k.quad(C, [F0, FY, FT], [-2.25, FY, FT + 0.25], [-2.25, -0.8, FT + 0.25], [F0, -0.8, FT]); k.quad(C, [-2.25, FY, FT + 0.25], [F1, FY, FT], [F1, -0.8, FT], [-2.25, -0.8, FT + 0.25]); k.tri(D, [F0, FY, FT], [F1, FY, FT], [-2.25, FY, FT + 0.25]); k.tri(D, [F1, -0.8, FT], [F0, -0.8, FT], [-2.25, -0.8, FT + 0.25])
  // the hipped plant room beside it
  { const a = -20.6, b = F0 + 0.3, c = -7.2, d = -0.85, r: V3[] = [[a, c, 8.2], [b, c, 8.2], [b, d, 8.2], [a, d, 8.2]], e = r.map((v): V3 => [v[0], v[1], 28.7]); k.loft(D, [r, e], false, true); const o: V3[] = [[a - 0.3, c - 0.3, 28.7], [b, c - 0.3, 28.7], [b, d + 0.3, 28.7], [a - 0.3, d + 0.3, 28.7]], t: V3[] = [[a + 2.6, -4, 30], [b, -4, 30]]; k.poly(D, o.slice().reverse()); k.poly(C, [o[0], o[1], t[1], t[0]]); k.poly(C, [o[2], o[3], t[0], t[1]]); k.tri(C, o[3], o[0], t[0]) }

  // ---- the middle wing and the centre towards the street
  { const a = -9.8, b = 11.6, c = -0.8, d = 14.4, m = 0.5; for (const f of [k.face([a, d], [a, c]), k.face([b, c], [b, d])]) { f.wall(D, 0, f.L, TOP, 27.1); f.block(D, 0, f.L, 26.9, 27.12, 0.2) } k.poly(D, [[b, d, 26.6], [a, d, 26.6], [a, d, 27.1], [m, d, 28.4], [b, d, 27.1]]); k.poly(D, [[a, c, 26.6], [b, c, 26.6], [b, c, 27.1], [m, c, 28.4], [a, c, 27.1]]); k.quad(C, [a, d, 27.1], [a, c, 27.1], [m, c, 28.4], [m, d, 28.4]); k.quad(C, [m, d, 28.4], [m, c, 28.4], [b, c, 27.1], [b, d, 27.1]) }
  k.box(D, 0.2, 8.6, 10.6, 17, 27, 30, 'u'); k.box(C, 0, 8.8, 10.4, 17.2, 30, 30.3, '')
  const R0 = -12.8, R1 = 8, RY = 28.8, rf = k.face([R1, RY], [R0, RY]), rl = k.face([R0, RY], [R0, 14.4]), rr = k.face([R1, 14.4], [R1, RY]), rb = k.face([R0, 14.4], [R1, 14.4])
  rf.wall(S, 0, rf.L, 23.6, 27.35, big.map((u): Hole => ({ u0: u - 1.1, u1: u + 1.1, z0: 24.5, z1: 26.5, depth: 0.2, bars: [2, [0.5]], bar: M })))
  for (const f of [rl, rr, rb]) f.wall(S, 0, f.L, f === rb ? 25.5 : FOOT, 27.35)
  for (const f of [rf, rl, rr, rb]) { f.block(S, -0.32, f.L + 0.32, 27.3, 27.8, 0.32); f.block(D, -0.5, f.L + 0.5, 27.8, 28.7, 0.5) }
  { const t: V3[] = [[-10, 17, 30.2], [5.2, 17, 30.2], [5.2, 21.5, 30.2], [-10, 21.5, 30.2]], e: V3[] = [[R0, 14.4, 28.7], [R1, 14.4, 28.7], [R1, RY, 28.7], [R0, RY, 28.7]]; k.loft(C, [e, t], true) }
  { // the entrance projection, clad in pale stone: three deep portals, two floors of tall windows
    const py = 30.5, f = k.face([R1, py], [R0, py]), sd = [k.face([R1, RY], [R1, py]), k.face([R0, py], [R0, RY])], gr = 6.7
    f.wall(S, 0, f.L, FOOT, 23.5, big.flatMap((u): Hole[] => [{ u0: u - 1.2, u1: u + 1.2, z0: gr, z1: 10.7, depth: 1, cut: true, back: D, bars: [1, [0.68]], bar: M }, { u0: u - 0.95, u1: u + 0.95, z0: 13.7, z1: 17.4, depth: 0.35, bars: [2, [0.3, 0.6]], bar: M }, { u0: u - 0.95, u1: u + 0.95, z0: 18.9, z1: 22, depth: 0.35, bars: [2, [0.35, 0.7]], bar: M }]))
    for (const g of sd) g.wall(S, 0, g.L, FOOT, 23.5)
    for (const g of [f, ...sd]) { const e = g === f; g.block(S, e ? -0.35 : 0, e ? g.L + 0.35 : g.L, 23.5, 24, 0.35); g.block(S, e ? -0.18 : 0, e ? g.L + 0.18 : g.L, 11.9, 12.4, 0.18) }
    k.quad(D, [R0, RY, 24], [R1, RY, 24], [R1, py, 24], [R0, py, 24])
  }

  // ---- the glass plenary hall, floating over its dark foot
  const H0 = -12.4, H1 = 8.1, HY = -47.6, HB = -27.1, FL = 6.1, HT = 13.05
  k.box(D, H0 + 2, H1 - 2, HY + 2.2, FY + 0.05, FOOT, 5.7, 'bu'); k.box(M, H0 + 0.1, H1 - 0.1, HY + 0.1, HB, 5.6, FL, ''); k.box(M, -11.4, 7, HB, FY + 0.05, 5.6, FL, 'fb')
  k.box(V, -11.3, 6.9, HB - 0.05, FY + 0.05, FL, HT, 'fbtu'); k.box(M, -11.4, 7, HB - 0.05, FY + 0.05, HT, 13.7, 'fb')
  const hf = [k.face([H0, HY], [H1, HY]), k.face([H1, HY], [H1, HB]), k.face([H1, HB], [H0, HB]), k.face([H0, HB], [H0, HY])]
  hf.forEach((f, s) => {
    f.wall(V, 0, f.L, FL, HT, [], -0.1); const n = 7, rows = detail ? [7.2, 8.3, 9.4, 10.55, 11.7] : [8.3, 10.55]
    for (let i = 0; i <= n; i++) if (detail || i === 0 || i === n) { const u = Math.min(f.L - 0.07, Math.max(0.07, (i * f.L) / n)); f.block(D, u - 0.07, u + 0.07, s === 0 && i > 0 && i < n ? 9.1 : FL, HT, 0, -0.1, detail && i > 0 && i < n ? 'btu' : 'tu') }
    for (const z of rows) for (const [a, b] of s === 0 && z < 9 ? [[0.14, 2.9], [17.6, f.L - 0.14]] : [[0.14, f.L - 0.14]]) f.block(M, a, b, z - 0.06, z + 0.06, 0.06, -0.1, 'b')
  })
  { const f = hf[0], a = 2.7, w = 1.51 // the row of ten glass doors
    f.block(M, a, a + 10 * w, 8.95, 9.2, 0.12, -0.1); for (let i = 0; i <= 10; i++) if (detail || i % 5 === 0) f.block(M, a + i * w - 0.08, a + i * w + 0.08, FL, 8.95, 0.12, -0.1, 'tu')
    if (detail) f.block(M, a, a + 10 * w, FL, FL + 0.18, 0.08, -0.1, 'ulr') }
  k.box(M, H0 - 0.15, H1 + 0.15, HY - 0.15, HB + 0.15, HT, 13.85, ''); k.box(M, H0 + 0.35, H1 - 0.35, HY + 0.35, HB - 0.35, 13.85, 14.15, 'u')
  { const a = -7.3, b = 2.9, c = -42.1, d = -32.6; k.box(D, a - 0.4, b + 0.4, c - 0.4, d + 0.4, 14.15, 14.35, 'u'); k.box(V, a, b, c, d, 14.35, 14.6, 'u'); if (detail) { for (let i = 0; i <= 6; i++) k.box(M, a + ((b - a) * i) / 6 - 0.08, a + ((b - a) * i) / 6 + 0.08, c - 0.1, d + 0.1, 14.55, 14.7, 'u'); for (let i = 0; i <= 6; i++) k.box(M, a - 0.1, b + 0.1, c + ((d - c) * i) / 6 - 0.08, c + ((d - c) * i) / 6 + 0.08, 14.55, 14.72, 'u') } }
  if (detail) for (const x of [-10.5, -7, -3.5, 0, 3.5, 6.2]) k.box(M, x - 0.1, x + 0.1, HB, FY + 0.05, 13.7, 13.95, 'fbu')

  // ---- the deck over the lawn and its steps
  { const a = -9.6, b = 5.4, y0 = -59.6, y1 = -64, n = detail ? 14 : 5, lo = 4.65
    k.box(M, a, b, y0, HY + 0.05, 5.8, 6.05, 'b'); for (const x of [a + 0.6, (a + b) / 2, b - 0.6]) for (const y of [-51, -55, -59]) k.box(D, x - 0.12, x + 0.12, y - 0.12, y + 0.12, FOOT, 5.8, 'tu')
    for (let i = 0; i < n; i++) { const ya = y1 + ((y0 - y1) * i) / n, yb = y1 + ((y0 - y1) * (i + 1)) / n, z = lo + ((6.05 - lo) * (i + 1)) / n, zp = i ? lo + ((6.05 - lo) * i) / n : FOOT; k.quad(D, [a, ya, zp], [b, ya, zp], [b, ya, z], [a, ya, z]); k.quad(D, [a, ya, z], [b, ya, z], [b, yb, z], [a, yb, z]); k.quad(D, [b, ya, FOOT], [b, yb, FOOT], [b, yb, z], [b, ya, z]); k.quad(D, [a, yb, FOOT], [a, ya, FOOT], [a, ya, z], [a, yb, z]) }
    k.quad(D, [b, y0, FOOT], [a, y0, FOOT], [a, y0, 5.8], [b, y0, 5.8])
    if (detail) for (const x of [a + 0.1, (a + b) / 2, b - 0.1]) { const mid = x > a + 1 && x < b - 1; for (const h of mid ? [0.95] : [0.5, 0.95]) { beam(D, [x, y1 + 0.2, lo + 0.1 + h], [x, y0, 6.05 + h], 0.07); if (!mid) beam(D, [x, y0, 6.05 + h], [x, HY - 0.14, 6.05 + h], 0.07) } for (let i = 0; i <= (mid ? 2 : 7); i++) { const y = i < 3 ? y1 + 0.2 + (i * (y0 - y1 - 0.2)) / 2 : y0 + (i - 2) * 2.35, z = i < 3 ? lo + ((6.05 - lo) * i) / 2 : 6.05; k.box(D, x - 0.05, x + 0.05, y - 0.05, y + 0.05, z - 0.1, z + 0.98, 'u') } } }

  // ---- flagpoles
  for (const [x, y, z] of [[-45.6, -14.3, 38], [41.4, -14.1, 38], [-45.8, 23.9, 36.5], [41.3, 23.9, 36.5]]) { k.lathe(M, x, y, [[detail ? 0.13 : 0.16, CT - 0.05], [0.09, z], [0, z + 0.05]], detail ? 6 : 4); if (detail) k.box(D, x - 0.5, x + 0.5, y - 0.5, y + 0.5, CT, CT + 0.5, 'u') }
  return k
}

if (import.meta.main) {
  write('kiel-landeshaus', 'Landeshaus Kiel', build(false), MATS, 6500, 244900)
  write('kiel-landeshaus', 'Landeshaus Kiel', build(true), MATS, 39900, 1490000)
}
