/**
 * "Runde Ecke", Leipzig: the office building of the Leipziger Feuerversicherung at Dittrichring 24, 1911-1913,
 * seat of the district office of the Stasi 1950-1989, now Museum in der "Runden Ecke". Architects Hugo Licht with Karl Poser
 * and Weidenbach & Tschammer.
 *
 * Frame: x runs along the Dittrichring front, y into the block, z up; bearing 21.59. y = 0 of the GLB is 108.6 m above sea
 * level, the lowest pavement at the building; the street climbs by about 1.6 m along the south front (`ground`).
 *
 * Sources
 * - Plan: OpenStreetMap way/24606672 (ODbL), https://www.openstreetmap.org/way/24606672
 * - DOM1, DGM1, LoD2 and DOP20: GeoSN, DL-DE-BY-2.0, https://www.geodaten.sachsen.de/
 * - Dates and architects: https://de.wikipedia.org/wiki/Hugo_Licht, .../Karl_Poser, .../Georg_Weidenbach, .../Richard_Tschammer
 * Photos (Wikimedia Commons; file pages, authors and licences in the catalog entry): Runde Ecke Leipzig (corner and both
 * fronts), Dittrichring 22; 24 and 24-2, the series Musee Runde Ecke of 2025 (corner, entrance), 20200913 Gedenkstaette
 * Museum Runde Ecke (entrance reliefs, courts), and panoramas of the ring for the long fronts.
 *
 * Measured (surface model): gutter 22.6 m, lip of the mansard 25.8 m, ridge 32.45 m, pediments 29 m, turrets 38.1 m; plan
 * of the wings, courts and roofs (orthophoto). Counted in photos: window axes, storeys, dormers, gabled blocks, reliefs.
 * Estimated: depths of the cornices and reveals, the reliefs and figures as simple bodies, the east front and the parts of
 * the court walls no photo shows, heights of the storeys on the court side.
 * Not seen: the north party wall behind the annex of 1957 (way/184923170, a building of its own, left to the map).
 * No published height was found. Left out: railings of the light wells, gilding of the coat of arms, banners, plaques.
 */
import { Part, type V3, type MaterialSpec } from './mesh'
import { finish, PALETTE } from './palette'
import { kit, range, type XY, type Win } from './leipzig-neues-rathaus'
import { write } from './leipzig-kroch-hochhaus'

const STONE = finish('leipzig-runde-ecke-sandstone', 0xcdbf9f)
const PLASTER = finish('leipzig-runde-ecke-plaster', 0xe6e2da)
const TILE = finish('leipzig-runde-ecke-tile', 0xbd6345)
const DARK = finish('leipzig-runde-ecke-dark-metal', 0x56524a)
const ZINC = finish('leipzig-runde-ecke-zinc', 0x8c918e)
const GLASS: MaterialSpec = { ...PALETTE.window, color: 0x56626c }

const UP: V3 = [0, 0, 1], DN: V3 = [0, 0, -1]
// ===== Plan (metres; x along the Dittrichring front, y into the block) =====
const YS = -21.2, YC = -5.15, XE = 60.35, YN = 4.4, XI = 46.5 // street front, court wall, east end, its north end, its inner wall
const S0: XY = [-20.85, YS], W0: XY = [-28.83, -14.69], W1: XY = [-33.08, 29.2] // the corner piers, the north end
const C0: XY = [-13.98, -0.99], C1: XY = [-16.54, 25.07] // court wall of the west wing
const O: XY = [-20, -12.2], A = 229 // axis and middle direction of the round corner
const T: XY = [-12.62, -4.32], TR = 3.6 // round stair tower in the court
const EAVE = 22.62, KNICK = 25.8, RIDGE = 32.45
/** The heights of the fronts were read off panoramas on a scale 8% too tall; `level` brings them to the surface model and a level horizon. */
const level = (z: number) => (z < 1.5 ? z : 1.5 + 0.92 * (z - 1.5))
const ground = (x: number) => 0.45 + Math.max(0, x + 8) * 0.0235 // pavement along the south front

export function build(hi: boolean) {
  const stone = new Part(), white = new Part(), tile = new Part(), dark = new Part(), zinc = new Part(), win = new Part()
  const { poly, face, mould, lathe } = kit(hi, stone, white, tile, dark, win)
  type F = ReturnType<typeof face>
  const rad = (d: number) => (d * Math.PI) / 180
  const pol = (c: XY, r: number, a: number, z: number): V3 => [c[0] + r * Math.cos(rad(a)), c[1] + r * Math.sin(rad(a)), z]
  const q4 = (p: Part, f: F, s0: number, s1: number, z0: number, z1: number, d = 0) => { if (s1 - s0 > 1e-3 && z1 - z0 > 1e-3) poly(p, [f.P(s0, z0, d), f.P(s1, z0, d), f.P(s1, z1, d), f.P(s0, z1, d)], f.n) }
  const box = (p: Part, x0: number, x1: number, y0: number, y1: number, z0: number, z1: number, top = p, bottom = false) => {
    const q: XY[] = [[x0, y0], [x1, y0], [x1, y1], [x0, y1]]
    q.forEach((a, i) => { const f = face(a, q[(i + 1) % 4]); q4(p, f, 0, f.w, z0, z1) })
    poly(top, q.map(([x, y]): V3 => [x, y, z1]), UP); if (bottom) poly(p, q.map(([x, y]): V3 => [x, y, z0]), DN)
  }

  // Fronts are drawn in the heights of the photos and brought to the true ones at the end; roofs wait until then.
  const layers = [stone, white, tile, dark, zinc, win], later: (() => void)[] = []
  let scaling = false, last = 0
  const mark = (t: string) => { const n = layers.reduce((a, q) => a + q.triangles, 0); if (process.env.MARK) console.log(t, n - last); last = n }
  function tall(draw: () => void) {
    const from = layers.map((p) => p.pos.length); scaling = true; draw(); scaling = false
    layers.forEach((p, i) => { for (let k = from[i] + 1; k < p.pos.length; k += 3) p.pos[k] = level(p.pos[k]) })
    for (const f of later.splice(0)) f()
  }
  /** A flat relief with sloping sides, so that it also shows from straight ahead. */
  function boss(f: F, pts: XY[], c: XY, d0: number, d1: number, k = 0.55) {
    const q = pts.map(([a, b]): XY => [c[0] + (a - c[0]) * k, c[1] + (b - c[1]) * k]), g = pts.reduce((a, [x, y], i) => { const [u, v] = pts[(i + 1) % pts.length]; return a + x * v - u * y }, 0) > 0 ? 1 : -1
    pts.forEach((a, i) => { const j = (i + 1) % pts.length, b = pts[j], x = (b[1] - a[1]) * g, z = (a[0] - b[0]) * g, l = Math.hypot(x, z) || 1; poly(stone, [f.P(a[0], a[1], d0), f.P(b[0], b[1], d0), f.P(q[j][0], q[j][1], d1), f.P(q[i][0], q[i][1], d1)], [(f.u[0] * x) / l + f.n[0] * 0.6, (f.u[1] * x) / l + f.n[1] * 0.6, z / l]); poly(stone, [f.P(c[0], c[1], d1), f.P(q[i][0], q[i][1], d1), f.P(q[j][0], q[j][1], d1)], f.n) })
  }

  // ===== Round work =====
  /** A smooth piece of drum or cone between two angles; `inside` faces the axis. */
  function drum(p: Part, c: XY, r0: number, r1: number, a0: number, a1: number, z0: number, z1: number, n: number, inside = false) {
    const k = inside ? -1 : 1, l = Math.hypot(z1 - z0, r1 - r0), N = (a: number): V3 => [(Math.cos(rad(a)) * k * (z1 - z0)) / l, (Math.sin(rad(a)) * k * (z1 - z0)) / l, (k * (r0 - r1)) / l]
    for (const i of range(n)) { const a = a0 + ((a1 - a0) * i) / n, b = a0 + ((a1 - a0) * (i + 1)) / n
      const Q = [pol(c, r0, a, z0), pol(c, r0, b, z0), pol(c, r1, b, z1), pol(c, r1, a, z1)], M = [N(a), N(b), N(b), N(a)], m = N((a + b) / 2)
      if (r1 < 1e-3) poly(p, Q.slice(0, 3), m, [M[0], M[1], m]); else poly(p, Q, m, M) }
  }
  const disc = (p: Part, c: XY, r0: number, r1: number, a0: number, a1: number, z: number, n: number, up = true) => { for (const i of range(n)) { const a = a0 + ((a1 - a0) * i) / n, b = a0 + ((a1 - a0) * (i + 1)) / n; poly(p, [pol(c, r0, a, z), pol(c, r1, a, z), pol(c, r1, b, z), pol(c, r0, b, z)], up ? UP : DN) } }
  /** A curved moulding, profile [radius, z] from the bottom up, closed at both ends. */
  function bend(p: Part, c: XY, prof: XY[], a0: number, a1: number, n: number, ends = true) {
    for (let k = 0; k + 1 < prof.length; k++) { const [r0, z0] = prof[k], [r1, z1] = prof[k + 1]; if (Math.abs(z1 - z0) < 1e-4) disc(p, c, Math.min(r0, r1), Math.max(r0, r1), a0, a1, z0, n, r1 < r0); else if (Math.abs(z1 - z0) < Math.abs(r1 - r0) * 0.3) { for (const i of range(n)) { const a = a0 + ((a1 - a0) * i) / n, b = a0 + ((a1 - a0) * (i + 1)) / n; poly(p, [pol(c, r0, a, z0), pol(c, r0, b, z0), pol(c, r1, b, z1), pol(c, r1, a, z1)], r1 < r0 ? UP : DN) } } else drum(p, c, r0, r1, a0, a1, z0, z1, n) }
    if (ends) for (const [a, s] of [[a0, 1], [a1, -1]]) { const m: V3 = [Math.sin(rad(a)) * s, -Math.cos(rad(a)) * s, 0]; poly(p, prof.map(([r, z]) => pol(c, r, a, z)), m) }
  }
  type Hole = { a: number; h: number; b: number; t: number } // middle and half width in degrees, sill, head
  /** One storey of curved wall with openings, reveals and flat glass set back. Low: the glass stands just in front. */
  function curved(p: Part, c: XY, r: number, a0: number, a1: number, z0: number, z1: number, holes: Hole[], dep = 0.45, step = 6) {
    const n = (w: number) => Math.max(1, Math.ceil(w / (hi ? step : r < 5 ? 19 : 14)))
    if (!hi) { drum(p, c, r, r, a0, a1, z0, z1, n(a1 - a0)); for (const o of holes) { const g = face(pol(c, r, o.a - o.h, 0).slice(0, 2) as XY, pol(c, r, o.a + o.h, 0).slice(0, 2) as XY), e = r * (1 - Math.cos(rad(o.h))); g.block(win, 0, g.w, o.b, o.t, 0, e + 0.12, 'lr') } return }
    let at = a0
    for (const o of holes) {
      const l = o.a - o.h, e = o.a + o.h; if (l > at + 0.01) drum(p, c, r, r, at, l, z0, z1, n(l - at)); at = e
      if (o.b > z0 + 0.01) drum(p, c, r, r, l, e, z0, o.b, n(2 * o.h)); if (z1 > o.t + 0.01) drum(p, c, r, r, l, e, o.t, z1, n(2 * o.h))
      const g = opening(c, r, o, dep), m = n(2 * o.h)
      poly(win, [g.P(0, o.b), g.P(g.w, o.b), g.P(g.w, o.t), g.P(0, o.t)], g.n)
      const out = (a: number, z: number) => pol(c, r, a, z)
      poly(p, [g.P(0, o.b), out(l, o.b), out(l, o.t), g.P(0, o.t)], [g.u[0], g.u[1], 0]); poly(p, [g.P(g.w, o.b), out(e, o.b), out(e, o.t), g.P(g.w, o.t)], [-g.u[0], -g.u[1], 0])
      const arc = range(m + 1).map((i) => l + ((e - l) * i) / m)
      poly(p, [g.P(0, o.b), ...arc.map((a) => out(a, o.b)), g.P(g.w, o.b)], UP); poly(p, [g.P(0, o.t), ...arc.map((a) => out(a, o.t)), g.P(g.w, o.t)], DN)
    }
    if (a1 > at + 0.01) drum(p, c, r, r, at, a1, z0, z1, n(a1 - at))
  }
  /** The plane of the glass in a curved wall. */
  const opening = (c: XY, r: number, o: Hole, dep: number) => { const R = (r * Math.cos(rad(o.h)) - dep), k = r * Math.sin(rad(o.h)), u: XY = [-Math.sin(rad(o.a)), Math.cos(rad(o.a))], m: XY = [c[0] + R * Math.cos(rad(o.a)), c[1] + R * Math.sin(rad(o.a))]; return face([m[0] - u[0] * k, m[1] - u[1] * k], [m[0] + u[0] * k, m[1] + u[1] * k]) }
  /** A plane touching the round corner at angle `a`, distance `r` from its axis; s = 0 is its middle. */
  const tangent = (c: XY, r: number, a: number, half: number) => { const u: XY = [-Math.sin(rad(a)), Math.cos(rad(a))], m: XY = [c[0] + r * Math.cos(rad(a)), c[1] + r * Math.sin(rad(a))]; return face([m[0] - u[0] * half, m[1] - u[1] * half], [m[0] + u[0] * half, m[1] + u[1] * half]) }

  // ===== Windows =====
  /** Flat windows. Low: panes just proud of a plain wall. Detail: one strip of glass behind each level band of openings, the piers between them just in front. */
  function flush(f: F, p: Part, s0: number, s1: number, z0: number, z1: number, ws: Win[], d: number) {
    if (!hi) { q4(p, f, s0, s1, z0, z1, d); for (const w of ws) q4(w.glass ?? win, f, w.c - w.w / 2, w.c + w.w / 2, w.b, w.t, d + 0.07); return }
    const zs = [...new Set([z0, z1, ...ws.flatMap((w) => [w.b, w.t])])].filter((z) => z >= z0 && z <= z1).sort((a, b) => a - b)
    zs.slice(1).forEach((t, i) => {
      const b = zs[i], row = ws.filter((o) => o.b < t - 1e-6 && o.t > b + 1e-6).sort((x, y) => x.c - y.c); let at = s0
      for (const w of row) { q4(p, f, at, w.c - w.w / 2, b, t, d); at = w.c + w.w / 2 } q4(p, f, at, s1, b, t, d)
      const e = s1 - s0 < 2 ? row.length && row[0].c - row[0].w / 2 - s0 - 0.01 : 0.15 // behind a dormer's front the glass runs from cheek to cheek
      if (row.length) q4(row[0].glass ?? win, f, row[0].c - row[0].w / 2 - e, at + e, b - 0.15, t + 0.15, d - (s1 - s0 < 2 ? 0.1 : 0.065))
    })
  }
  /** White glazing bars: `v` mullions and one transom (or `h` heights). */
  function bars(f: F, w: Win, d: number, p = white) {
    if (!hi) return
    const D = d - (w.dep ?? 0.42), l = w.c - w.w / 2, r = w.c + w.w / 2, v = w.w < 0.8 ? 0 : (w.v ?? 1), zs = w.arch ? w.t - w.w / 2 : w.t
    for (const i of range(v)) { const x = l + (w.w * (i + 1)) / (v + 1), e = x - w.c, top = w.arch ? zs + Math.sqrt(Math.max(0, (w.w / 2) ** 2 - e * e)) : w.t; q4(p, f, x - 0.06, x + 0.06, w.b, top, D + 0.07) }
    if (w.h !== 0) { const z = w.arch ? zs : w.b + (w.t - w.b) * 0.64; q4(p, f, l, r, z - 0.045, z + 0.045, D + 0.07) }
  }
  /** A piece of front with its columns of windows. */
  function front(f: F, p: Part, s0: number, s1: number, z0: number, z1: number, cols: Win[][], d = 0) {
    if (!hi) { flush(f, p, s0, s1, z0, z1, cols.flat(), d); return }
    f.grid(p, s0, s1, z0, z1, cols.map((c) => c.map((w) => ({ dep: 0.42, ...w, v: 0, h: 0 }))), d)
    for (const c of cols) for (const w of c) if (!w.glass) bars(f, w, d)
  }
  const sill = (f: F, p: Part, c: number, w: number, z: number, d = 0, out = 0.2) => { if (hi) f.block(p, c - w / 2 - 0.2, c + w / 2 + 0.2, z - 0.26, z, d, d + out, 'tblr') }
  /** Relief garland with a shield on a string course. */
  function garland(f: F, c: number, z: number, w: number, d = 0) {
    if (!hi) return
    const k = w / 2
    boss(f, [[c - k, z], [c, z - 0.12], [c + k, z], [c + k * 0.7, z + 0.32], [c, z + 0.8], [c - k * 0.7, z + 0.32]], [c, z + 0.25], d, d + 0.3, 0.5)
  }
  /** Balusters under a rail in front of a window. */
  function balusters(f: F, s0: number, s1: number, z0: number, z1: number, d: number, n: number) {
    if (!hi) { f.block(stone, s0, s1, z0, z1, d - 0.16, d, 't'); return }
    f.block(stone, s0, s1, z1 - 0.13, z1, d - 0.18, d + 0.02, 'tbk')
    for (const i of range(n)) { const s = s0 + ((s1 - s0) * (i + 0.5)) / n; f.block(stone, s - 0.07, s + 0.07, z0, z1 - 0.1, d - 0.15, d - 0.02, 'lr') }
  }
  /** Row of small bellied balusters, a seventh of a metre thick. */
  const baluster = (c: V3, h: number) => lathe(stone, c[0], c[1], [[0.08, c[2]], [0.13, c[2] + h * 0.35], [0.06, c[2] + h]], 4)
  const mouldOn = (p: Part, f: F, s0: number, s1: number, prof: XY[], d = 0, ends = true) => { const P = (s: number, o: number): XY => { const v = f.P(s, 0, o); return [v[0], v[1]] }; mould(p, [P(s0, d), P(s1, d)], prof, false, ends) }

  // ===== The storeys of a street front =====
  const prof = { s1: [[0, 6.45], [0.16, 6.6], [0.3, 6.82], [0.3, 6.95], [0, 7.02]] as XY[], s2: [[0, 10.42], [0.24, 10.58], [0.24, 10.74], [0, 10.78]] as XY[], c: [[0, 18.95], [0.14, 19.1], [0.16, 19.4], [0.42, 19.72], [0.42, 19.9], [0, 19.98]] as XY[], u: [[0, 20.52], [0.16, 20.62], [0.16, 20.82], [0, 20.86]] as XY[], top: [[0, 23.15], [0.2, 23.35], [0.3, 23.7], [0.72, 24.05], [0.72, 24.2]] as XY[] }
  const lowProf = (q: XY[]): XY[] => [[0, q[0][1]], [Math.max(...q.map((x) => x[0])), q[q.length - 2][1]], [0, q[q.length - 1][1]]]
  const pr = (k: keyof typeof prof) => (hi ? prof[k] : k === 'top' ? ([[0, 23.3], [0.72, 24.1], [0.72, 24.2]] as XY[]) : lowProf(prof[k]))
  const GUT: XY[] = [[0.7, 24.18], [0.92, 24.22], [0.92, EAVE], [0, EAVE + 0.02]]
  type Bay = { s: number; w?: number; g?: 'win' | 'shop' | 'short' | 'door' | 'porch' | 'hood' | 'none'; gb?: number; cellar?: boolean; rail?: boolean; dormer?: boolean }
  function street(f: F, s0: number, s1: number, bays: Bay[], base: (s: number) => number, o: { rail?: boolean; caps?: boolean } = {}) {
    const cols = bays.map((b): Win[] => {
      const w = b.w ?? 1.42, g = b.g ?? 'win', c = b.s, u: Win[] = [{ c, w, b: o.rail ? 7.0 : 7.85, t: 10.1 }, { c, w, b: 12.35, t: 14.4 }, { c, w, b: 16.72, t: 18.5 }, { c, w, b: 20.98, t: 22.9 }]
      if (o.rail && !hi) u[0].b = 7.8
      if (g === 'shop' || g === 'short') u.unshift({ c, w: w + 0.25, b: hi ? (b.gb ?? base(c) + 0.25) : b.gb ? (g === 'shop' ? 3.1 : b.gb) : base((s0 + s1) / 2) + 0.4, t: 5.62, dep: 0.5, v: g === 'short' ? 2 : 1, glass: undefined })
      else if (g === 'win' || g === 'hood' || g === 'door') u.unshift({ c, w, b: 3.05, t: 5.62, dep: 0.5 })
      return u
    })
    front(f, stone, s0, s1, 0, 23.3, cols)
    for (const b of bays) {
      const w = b.w ?? 1.42, c = b.s, l = c - w / 2, r = c + w / 2, g = b.g ?? 'win'
      garland(f, c, 10.76, w + 0.6)
      if (o.rail) { if (hi) f.block(stone, l, r, 7.0, 7.1, -0.42, -0.1, 't'); if (hi) balusters(f, l, r, 7.02, 7.82, 0, 5) } else sill(f, stone, c, w, 7.85)
      sill(f, stone, c, w, 12.35); sill(f, stone, c, w, 16.72)
      if (hi) { f.block(stone, c - 0.3, c + 0.3, 15.2, 15.72, 0, 0.1, 'tblr'); const q = f.P(c, 0, 0.12); boss(f, [[c, 19.92], [c + 0.2, 20.35], [c, 20.56], [c - 0.2, 20.35]], [c, 20.28], 0, 0.3, 0.45) }
      if (g === 'win' || g === 'hood' || g === 'door') { // the panel under the window
        if (hi) { f.block(stone, l - 0.1, r + 0.1, 2.86, 3.05, 0, 0.16); f.block(stone, l, r, 1.9, 2.66, 0, 0.08) }
      }
      if (b.cellar) q4(dark, f, c - 0.5, c + 0.5, base(c) + 0.05, base(c) + 0.85, 0.07)
      if (g === 'hood' || g === 'door') {
        const z = base(c); if (hi) f.block(stone, c - 0.95, c + 0.95, 2.1, 2.38, 0, 0.45); if (hi) for (const e of [-1, 1]) f.block(stone, c + e * 0.72 - 0.16, c + e * 0.72 + 0.16, 0, 2.1, 0, 0.26, 'lr')
        f.block(g === 'door' ? dark : dark, c - 0.56, c + 0.56, g === 'door' ? 0 : z + 0.1, g === 'door' ? 2.1 : z + 0.95, 0.03, 0.12, 'lrt')
      }
      if (b.dormer !== false) dormer(f, c)
    }
    if (hi) { // caps of the piers on the ground floor
      const e = bays.map((b) => { const w = (b.w ?? 1.42) + (b.g === 'shop' || b.g === 'short' ? 0.25 : 0); return [b.s - w / 2, b.s + w / 2] })
      let at = s0; for (const [l, r] of [...e, [s1, s1]]) { if (l - at > 0.3) { f.block(stone, at, l, 5.7, 5.98, 0, 0.16, 'tblr') } at = r }
    }
  }
  /** A dormer with a small gable on the steep part of the roof. */
  function dormer(f: F, c: number, d = 0.05, p = stone, w = 1.4) {
    if (scaling) { later.push(() => dormer(f, c, d, p, w)); return }
    const h = w / 2, z0 = 22.9, z1 = 25.22, za = 26.0, back = 1.7
    const o: Win = { c, w: w - 0.5, b: 23.64, t: 25.02, dep: 0.16, v: 1, h: 1 }
    if (hi) { flush(f, p, c - h, c + h, z0, z1 + 0.16, [o], d); bars(f, { ...o, dep: 0.1 }, d); const l = c - o.w / 2, e = c + o.w / 2, k = d - 0.1; for (const [x, n] of [[l, 1], [e, -1]]) poly(p, [f.P(x, o.b, d), f.P(x, o.b, k), f.P(x, o.t, k), f.P(x, o.t, d)], [f.u[0] * n, f.u[1] * n, 0]); poly(p, [f.P(l, o.b, d), f.P(e, o.b, d), f.P(e, o.b, k), f.P(l, o.b, k)], UP) } else flush(f, p, c - h, c + h, z0, z1 + 0.16, [o], d)
    poly(p, [f.P(c - h, z1 + 0.16, d), f.P(c + h, z1 + 0.16, d), f.P(c, hi ? za + 0.06 : za + 0.2, d)], f.n)
    for (const e of [-1, 1]) {
      poly(p, [f.P(c + e * h, z0, d), f.P(c + e * h, z1 + 0.16, d), f.P(c + e * h, z1 + 0.16, -back)], [f.u[0] * e, f.u[1] * e, 0])
      const o = hi ? 0.14 : 0, a = h + o, k = (za - z1) / h, zl = z1 + 0.16 - o * k, N: V3 = [f.u[0] * e * k, f.u[1] * e * k, 1], n: V3 = [-N[0], -N[1], -1]
      const E = (x: number, z: number, y: number) => f.P(c + e * x, z, y), fr = d + (hi ? 0.16 : 0), bz = za + 0.2
      poly(tile, [E(a, zl, fr), E(0, bz, fr), E(0, bz, -back - 0.2), E(a, zl, -back)], N)
      if (hi) { poly(tile, [E(a, zl, fr), E(0, bz - 0.14, fr), E(0, bz - 0.14, -back), E(a, zl, -back)], n); poly(p, [E(a, zl, fr), E(0, bz - 0.14, fr), E(0, bz, fr)], f.n) }
    }
  }

  const fS = face(S0, [XE, YS]), X = (x: number) => x - S0[0], gs = (s: number) => ground(s + S0[0])
  const B1: XY = [-7.12, 8.82], B2: XY = [30.76, 46.7]
  const fE = face([XE, YS], [XE, YN]), ge = (s: number) => 2 + s * 0.075
  const fN = face([XE, YN], [XI, YN])
  const fW = face(W1, W0), gw = () => 0.25, WL = fW.w, M1: XY = [13.75, 29.7]
  const fC = face([44.6, YC], [-9.05, YC]), Y = (x: number) => 44.6 - x
  const fV = face(C0, C1)
  const gutter = (pts: XY[], p = dark) => mould(p, pts, hi ? [[0.64, 22.34], [0.92, 22.38], [0.92, EAVE], [0, EAVE + 0.02]] : [[0.64, 22.33], [0.92, EAVE], [0, EAVE + 0.02]], false, true)
  tall(() => {
  // ===== Fronts to the street =====
  street(fS, 0, X(B1[0]), [-17.9, -14.95, -12.05, -9.2].map((x, i) => ({ s: X(x), cellar: i !== 2, g: i === 2 ? ('hood' as const) : ('win' as const) })), gs, { rail: true })
  street(fS, X(B1[1]), X(B2[0]), range(7).map((i) => ({ s: X(19.79 + 3 * (i - 3)), g: i ? ('shop' as const) : ('win' as const), cellar: !i })), gs)
  street(fS, X(B2[1]), fS.w, [48.95, 52.0, 55.05, 58.0].map((x) => ({ s: X(x), g: 'shop' as const })), gs, { rail: true })
  street(fE, 0, fE.w, range(7).map((i) => ({ s: 12.8 + 3.1 * (i - 3), w: 1.3, g: i < 4 ? ('shop' as const) : ('short' as const), gb: i < 4 ? 2.8 + i * 0.2 : 4.35, dormer: i === 0 || i === 6 })), ge, { rail: true })
  street(fN, 0, fN.w, [2.3, 5.25, 8.2, 11.15].map((s) => ({ s, w: 1.3, g: 'short' as const, gb: 4.5, dormer: false })), () => 3.9, { rail: true })
  street(fW, 0, M1[0], [1.95, 5.15, 8.35, 11.5].map((s) => ({ s, cellar: true })), gw, { rail: true })
  street(fW, M1[1], WL, [12.5, 9.35, 6.25, 3.1].map((s, i) => ({ s: WL - s, cellar: i !== 2, g: i === 2 ? ('door' as const) : ('win' as const) })), gw, { rail: true })

  // strings and cornices run round the corners in one piece
  const G = (f: F, s: number): XY => { const v = f.P(s, 0, 0); return [v[0], v[1]] }, Z0 = pol(O, 7.3, A - 34.5, 0), Z1 = pol(O, 7.3, A + 36, 0)
  for (const pts of [[[Z1[0], Z1[1]], S0, G(fS, X(B1[0]))], [G(fS, X(B1[1])), G(fS, X(B2[0]))], [G(fS, X(B2[1])), [XE, YS], [XE, YN], [XI, YN], [XI, YN - 0.1]], [G(fW, -0.06), G(fW, M1[0])], [G(fW, M1[1]), W0, [Z0[0], Z0[1]]]] as XY[][]) for (const k of ['s1', 's2', 'c', 'u', 'top'] as const) if (hi || k !== 'u') mould(stone, pts, pr(k))

  poly(stone, [...pr('top').filter((q) => q[1] < 24.05), [0.72, 24.09], [-0.25, 24.09], [-0.25, 23.15]].map(([d, z]) => fW.P(-0.06, z, d)), [-fW.u[0], -fW.u[1], 0])
  if (hi) for (const k of ['s1', 's2', 'c', 'u'] as const) { const q = pr(k), t = Math.max(...q.map((v) => v[0])), zt = Math.max(...q.map((v) => v[1])), zb = q[0][1], e = q.find((v) => v[0] === t)!; poly(stone, [[-0.25, zb], [0, zb], ...(q[1] === e ? [] : [q[1]]), [t, e[1]], [t, zt - 0.05], [-0.25, zt]].map(([d, z]) => fW.P(-0.06, z, d)), [-fW.u[0], -fW.u[1], 0]) }
  mark('streets')
  // ===== The three gabled blocks =====
  function block(g: F, s0: number, s1: number, gf: Bay['g'][], base: (s: number) => number) {
    const P = (s: number, d: number): XY => { const v = g.P(s, 0, d); return [v[0], v[1]] }, f = face(P(s0, 0.7), P(s1, 0.7)), L = f.w, bs = (s: number) => base(s + s0)
    const pil = range(5).map((i) => L / 2 + 3.35 * (i - 2)), mid = range(4).map((i) => L / 2 + 3.35 * (i - 1.5)), TOP = 26.4
    const sides = [face(P(s0, -1.9), P(s0, 0.7)), face(P(s1, 0.7), P(s1, -1.9))]
    for (const k of sides) q4(stone, k, 0, k.w, 0, 26.95)
    // ground floor
    const gw: Win[] = gf.map((t, i) => ({ c: mid[i], w: t === 'shop' ? 1.9 : t === 'porch' ? 1.2 : 1.55, b: t === 'shop' ? bs(hi ? mid[i] : L / 2) + 0.3 : t === 'porch' ? bs(mid[i]) + 0.2 : 3.05, t: t === 'porch' ? 3.9 : 5.62, dep: t === 'porch' ? 0.7 : 0.5, glass: t === 'porch' ? dark : undefined, v: 1 }))
    front(f, stone, 0, L, 0, 6.5, gw.filter((w) => hi || !w.glass).map((w) => [w])); if (!hi) for (const w of gw) if (w.glass) q4(dark, f, w.c - w.w / 2, w.c + w.w / 2, w.b, w.t, 0.065)
    gf.forEach((t, i) => {
      const c = mid[i]
      if (t === 'win') { if (hi) { f.block(stone, c - 0.88, c + 0.88, 2.86, 3.05, 0, 0.16); f.block(stone, c - 0.78, c + 0.78, 1.95, 2.7, 0, 0.07) } q4(dark, f, c - 0.5, c + 0.5, bs(c) + 0.05, bs(c) + 0.85, 0.07) }
      if (t === 'porch') { // door with its own small gable
        for (const e of [-1, 1]) f.block(stone, c + e * 1.05 - 0.4, c + e * 1.05 + 0.4, 0, 5.0, 0, 0.35, 'lr')
        f.block(stone, c - 0.65, c + 0.65, 3.9, 5.0, 0, 0.35, 'b'); f.block(stone, c - 1.65, c + 1.65, 5.0, 5.25, 0, 0.6)
        f.prism(stone, [[c - 1.65, 5.25], [c + 1.65, 5.25], [c, 6.35]], 0, 0.6, false)
      }
    })
    if (hi) { let at = 0; for (const [l, r] of [...gw.map((w, i) => [w.c - w.w / 2, w.c + w.w / 2, gf[i] === 'porch' ? 1 : 0]).filter((x) => !x[2]), [L, L]]) { if (l - at > 0.3) { const pin = gf.indexOf('porch'), a = at, skip = pin >= 0 && mid[pin] > a && mid[pin] < l; for (const [x, y] of skip ? [[a, mid[pin] - 1.7], [mid[pin] + 1.7, l]] : [[a, l]]) if (y - x > 0.2) { f.block(stone, x, y, 5.7, 5.98, 0, 0.16) } } at = r } }
    const loop = [P(s0, 0), P(s0, 0.7), P(s1, 0.7), P(s1, 0)]
    mould(stone, loop, pr('s1'))
    // three storeys of coupled windows between giant pilasters
    const D = -0.6
    const ws = [[7.95, 10.15], [12.35, 14.45], [16.5, 18.5]]
    for (const c of mid) {
      const l = c - 1.25, r = c + 1.25, cols = [ws.map(([b, t]): Win => ({ c, w: 1.8, b, t, v: 0, dep: 0.35 }))]
      if (hi) { front(f, stone, l, r, 6.5, 19, cols, D); for (const [b, t] of ws) f.block(stone, c - 0.14, c + 0.14, b, t, D - 0.35, D, 'lr') }
      else flush(f, stone, l, r, 6.5, 19, ws.map(([b, t]) => ({ c, w: 1.7, b, t })), D)
      poly(stone, [f.P(l, 7, D), f.P(r, 7, D), f.P(r, 7, 0.02), f.P(l, 7, 0.02)], UP)
      poly(stone, [f.P(l, 18.96, D), f.P(r, 18.96, D), f.P(r, 18.96, 0.05), f.P(l, 18.96, 0.05)], DN); q4(stone, f, l, r, 18.96, hi ? 19.08 : 19.3, 0.05)
      for (const e of [l, r]) poly(stone, [f.P(e, 6.5, D), f.P(e, 6.5, 0), f.P(e, 26.4, 0), f.P(e, 26.4, D)], [f.u[0] * (e === l ? 1 : -1), f.u[1] * (e === l ? 1 : -1), 0])
      if (hi) for (const [z] of ws) f.prism(stone, [[0, 0]].length ? [[c - 1.15, z - 0.26], [c + 1.15, z - 0.26], [c + 1.15, z], [c - 1.15, z]] : [], D, D + 0.26, false)
      garland(f, c, 10.5, 2.3, D)
      if (hi) { boss(f, range(6).map((i): XY => [c + 0.32 * Math.cos(((i + 0.5) * Math.PI) / 3), 15.45 + 0.52 * Math.sin(((i + 0.5) * Math.PI) / 3)]), [c, 15.45], D, D + 0.2, 0.55) }
    }
    // the walls of the pilasters: one plane, the bays cut out
    let at = 0; for (const c of [...mid, NaN]) { const l = Number.isNaN(c) ? L : c - 1.25; q4(stone, f, at - 0.004, l + 0.004, 6.5, 26.4, 0); at = c + 1.25 }
    for (const c of pil) {
      const w = 0.84, o = 0.16
      if (!hi) { f.block(stone, c - w / 2, c + w / 2, 7.0, 26.1, -0.01, o, 'lr'); f.block(stone, c - w / 2 - 0.08, c + w / 2 + 0.08, 24.4, 26.1, 0, o + 0.14, 'lrb'); continue }
      f.block(stone, c - w / 2, c + w / 2, 7.0, 19.0, -0.01, o, 'lr'); f.block(stone, c - w / 2, c + w / 2, 20.7, 24.45, -0.01, o, 'lr')
      if (hi) { f.block(stone, c - w / 2 - 0.08, c + w / 2 + 0.08, 18.55, 18.95, 0, o + 0.1); f.block(stone, c - w / 2 - 0.08, c + w / 2 + 0.08, 19.98, 20.7, 0, o + 0.1, 'lrt') // and the capital, a half figure on a plain block
        f.block(stone, c - w / 2 - 0.1, c + w / 2 + 0.1, 24.4, 24.62, 0, o + 0.14); f.block(stone, c - w / 2, c + w / 2, 24.62, 26.1, 0, o, 'lr'); boss(f, [[c - 0.16, 24.66], [c + 0.16, 24.66], [c + 0.3, 25.2], [c + 0.14, 25.75], [c - 0.14, 25.75], [c - 0.3, 25.2]], [c, 25.25], o, o + 0.3, 0.45) }
    }
    mould(stone, loop, hi ? [[0, 18.95], [0.2, 19.1], [0.22, 19.4], [0.46, 19.72], [0.46, 19.9], [0, 19.98]] : lowProf(prof.c))
    for (const c of mid) poly(stone, [[c - 1.25, 0.02], [c + 1.25, 0.02], [c + 1.25, -0.95], [c - 1.25, -0.95]].map(([a, d]) => f.P(a, hi ? 26.04 : 26.19, d)), DN); if (hi) for (const c of mid) q4(stone, f, c - 1.25, c + 1.25, 26.04, 26.22, 0.02)
    for (const c of mid) {
      const l = c - 1.25, r = c + 1.25, E = -0.95
      poly(stone, [f.P(l, 19.95, E), f.P(r, 19.95, E), f.P(r, 19.95, 0.1), f.P(l, 19.95, 0.1)], UP); if (!hi) q4(stone, f, l, r, 19.84, 19.95, 0.1)
      balusters(f, l, r, 19.95, 20.72, 0.02, 6)
      // the top storey: small coupled lights, a round window and the blind arch over it
      const n = hi ? 8 : 3, zs = 23.75, R = 1.02
      if (hi) f.block(stone, c - 0.13, c + 0.13, 20.95, 22.15, E - 0.3, E, 'lr')
      if (hi) front(f, stone, l, r, 19.95, 22.35, [[{ c, w: 1.42, b: 20.95, t: 22.15, v: 0, h: 0, dep: 0.3 }]], E)
      else flush(f, stone, l, r, 19.95, 26.4, [{ c, w: 1.5, b: 20.95, t: 22.15 }], E)
      if (hi) { f.wall(stone, l, r, 22.35, 26, [{ c, w: 1.16, b: 23.0, t: 24.16, oval: true, dep: 0.25 }], E); f.block(white, c - 0.05, c + 0.05, 23.02, 24.14, E - 0.25, E - 0.13, 'lr'); f.block(white, c - 0.56, c + 0.56, 23.53, 23.63, E - 0.25, E - 0.12, 'tb'); f.block(stone, c - 0.62, c + 0.62, 22.5, 22.78, E, E + 0.3) }
      else poly(win, range(6).map((i): V3 => f.P(c + 0.58 * Math.cos((i * Math.PI) / 3), 23.6 + 0.58 * Math.sin((i * Math.PI) / 3), E + 0.065)), f.n)
      for (const e of [l, r]) poly(stone, [f.P(e, 19.95, E), f.P(e, 19.95, D + 0.004), f.P(e, 26, D + 0.004), f.P(e, 26, E)], [f.u[0] * (e === l ? 1 : -1), f.u[1] * (e === l ? 1 : -1), 0])
      if (!hi) { f.block(stone, l, r, 24.9, TOP, E, -0.12, 'b'); continue }
      // spandrel over the arch, flush with the pilasters' wall less a little
      const F0 = -0.12, pt = (i: number): XY => [c + R * Math.cos((Math.PI * i) / n), zs + R * Math.sin((Math.PI * i) / n)]
      for (const i of range(n)) { const a = pt(i), b = pt(i + 1); poly(stone, [f.P(b[0], b[1], F0), f.P(a[0], a[1], F0), f.P(a[0], TOP, F0), f.P(b[0], TOP, F0)], f.n); const t = (Math.PI * (i + 0.5)) / n; poly(stone, [f.P(a[0], a[1], E), f.P(a[0], a[1], F0), f.P(b[0], b[1], F0), f.P(b[0], b[1], E)], [-Math.cos(t) * f.u[0], -Math.cos(t) * f.u[1], -Math.sin(t)]) }
      for (const e of [-1, 1]) { const a = c + e * R, b = c + e * 1.25; q4(stone, f, Math.min(a, b), Math.max(a, b), 22.9, TOP, F0); poly(stone, [f.P(a, 22.9, E), f.P(a, 22.9, F0), f.P(a, zs, F0), f.P(a, zs, E)], [-e * f.u[0], -e * f.u[1], 0]); poly(stone, [f.P(a, 22.9, E), f.P(b, 22.9, E), f.P(b, 22.9, F0), f.P(a, 22.9, F0)], DN); if (hi) f.block(stone, Math.min(a, b) - 0.04, Math.max(a, b) + 0.04, 23.5, 23.72, F0, F0 + 0.1, 'tb') }
    }
    // pediment
    gableTop(f, 0, L, TOP, 26.95, 31.3, -1.9, 0.62, [-4.9, -1.7])
    const cart = (c: number, z: number, w: number, h: number) => { const q: XY[] = [[c, z - h / 2], [c + w * 0.36, z - h * 0.34], [c + w * 0.5, z + h * 0.1], [c + w * 0.44, z + h * 0.4], [c, z + h / 2], [c - w * 0.44, z + h * 0.4], [c - w * 0.5, z + h * 0.1], [c - w * 0.36, z - h * 0.34]]; boss(f, hi ? q : q.filter((_, i) => i % 2 === 1), [c, z], 0, 0.22, 0.72); if (hi) { boss(f, q.map(([a, b]): XY => [c + (a - c) * 0.58, z - h * 0.06 + (b - z) * 0.6]), [c, z - h * 0.06], 0.22, 0.36, 0.5); if (w > 1) for (const e of [-1, 1]) boss(f, [[c + e * w * 0.1, z + h * 0.44], [c + e * w * 0.42, z + h * 0.28], [c + e * w * 0.5, z + h * 0.5], [c + e * w * 0.2, z + h * 0.62]], [c + e * w * 0.3, z + h * 0.46], 0.1, 0.4) } }
    cart(L / 2, 28.75, 1.45, 2.3); if (hi) { cart(L / 2 - 2.6, 28.0, 0.9, 1.3); cart(L / 2 + 2.6, 28.0, 0.9, 1.3) }
  }
  /** Horizontal cornice, tympanum, raking cornice and the metal roof that runs back into the tiles. */
  function gableTop(f: F, s0: number, s1: number, z0: number, z1: number, za: number, dSide: number, out: number, back: [number, number]) {
    const m = (s0 + s1) / 2, h = (s1 - s0) / 2, w = h + out, k = (za - z1) / w, t = hi ? 0.5 : 0.45, P = (s: number, d: number): XY => { const v = f.P(s, 0, d); return [v[0], v[1]] }
    mould(stone, [P(s0, dSide), P(s0, 0), P(s1, 0), P(s1, dSide)], hi ? [[0, z0 - 0.35], [0.1, z0 - 0.3], [0.14, z0], [out - 0.08, z0 + 0.1], [out - 0.08, z0 + 0.3], [out, z0 + 0.36], [out, z1], [-0.05, z1 + 0.01]] : [[0, z0 - 0.2], [out, z0 + 0.1], [out, z1], [-0.05, z1 + 0.01]])
    const zi = z1, hi0 = w - t / k // inner foot of the raking cornice
    poly(stone, [f.P(m - h, z1, -0.02), f.P(m + h, z1, -0.02), f.P(m, z1 + k * h, -0.02)], f.n)
    for (const e of [-1, 1]) {
      const A0: XY = [m + e * w, z1], A1: XY = [m, za], I0: XY = [m + e * hi0, zi], I1: XY = [m, za - t], N: V3 = [f.u[0] * e * k, f.u[1] * e * k, 1], n: V3 = [-N[0], -N[1], -1], Q = (a: XY, d: number) => f.P(a[0], a[1], d)
      poly(stone, [Q(A0, out), Q(I0, out), Q(I1, out), Q(A1, out)], f.n); poly(stone, [Q(I0, out), Q(I1, out), Q(I1, -0.05), Q(I0, -0.05)], n)
      if (hi) { const J0: XY = [I0[0] - e * 0.32 / k, zi], J1: XY = [m, za - t - 0.32]; poly(stone, [Q(I0, out - 0.3), Q(J0, out - 0.3), Q(J1, out - 0.3), Q(I1, out - 0.3)], f.n); poly(stone, [Q(J0, out - 0.3), Q(J1, out - 0.3), Q(J1, -0.05), Q(J0, -0.05)], n) }
      const [db, de] = back // where ridge and foot of the metal roof meet the tiles
      poly(zinc, [Q([A0[0], A0[1] + 0.06], out + 0.03), Q([A1[0], A1[1] + 0.06], out + 0.03), Q([A1[0], A1[1] + 0.06], db), Q([A0[0], A0[1] + 0.06], de)], N); if (hi) poly(zinc, [Q([A0[0], A0[1] + 0.06], out + 0.03), Q([A1[0], A1[1] + 0.06], out + 0.03), Q([A1[0], A1[1] + 0.06], db), Q([A0[0], A0[1] + 0.06], de)], [-N[0], -N[1], -N[2]])
      poly(zinc, [Q(A0, out + 0.03), Q(A1, out + 0.03), Q([A1[0], A1[1] + 0.06], out + 0.03), Q([A0[0], A0[1] + 0.06], out + 0.03)], f.n)
      poly(stone, [Q(A0, out), Q([A0[0], A0[1] + 0.06], out), Q([A0[0], A0[1] + 0.06], de), Q(A0, de)], [f.u[0] * e, f.u[1] * e, 0])
      poly(stone, [f.P(m + e * h, z1 - 0.2, 0), f.P(m + e * w, z1 - 0.005, 0), f.P(m + e * w, z1 - 0.005, de), f.P(m + e * h, z1 - 0.2, de)], DN)
    }
  }
  block(fS, X(B1[0]), X(B1[1]), ['win', 'win', 'win', 'win'], gs)
  block(fS, X(B2[0]), X(B2[1]), ['shop', 'shop', 'porch', 'shop'], gs)
  block(fW, M1[0], M1[1], ['win', 'win', 'win', 'win'], gw)
  mark('blocks')
  // the gable of the east front, over three small attic windows
  {
    const s0 = 7.75, s1 = 17.85, f = face([XE + 0.05, YS], [XE + 0.05, YN])
    f.wall(stone, s0, s1, 23.5, 26.6, [-3.1, 0, 3.1].map((k) => ({ c: 12.8 + k, w: 1.0, b: 24.9, t: 25.95, dep: 0.35 }))); for (const k of [-3.1, 0, 3.1]) { bars(f, { c: 12.8 + k, w: 1.0, b: 24.9, t: 25.95, dep: 0.35, h: 0 }, 0); sill(f, stone, 12.8 + k, 1.0, 24.9) }
    for (const [a, b] of [[[XE - 1.5, YS + s0], [XE + 0.05, YS + s0]], [[XE + 0.05, YS + s1], [XE - 1.5, YS + s1]]] as [XY, XY][]) { const g = face(a, b); q4(stone, g, 0, g.w, 23.5, 27) }
    poly(stone, [f.P(s0 - 0.2, 24.19, 0), f.P(s1 + 0.2, 24.19, 0), f.P(s1 + 0.2, 24.19, 0.68), f.P(s0 - 0.2, 24.19, 0.68)], UP)
    gableTop(f, s0, s1, 26.5, 27.05, 30.1, -1.6, 0.55, [-3.2, -1])
    const c = (s0 + s1) / 2; f.prism(stone, range(10).map((i): XY => [c + 0.62 * Math.cos((i * Math.PI) / 5), 28.2 + 0.62 * Math.sin((i * Math.PI) / 5)]), 0, 0.14, false)
    if (hi) f.prism(stone, range(8).map((i): XY => [c + 0.36 * Math.cos((i * Math.PI) / 4), 28.2 + 0.4 * Math.sin((i * Math.PI) / 4)]), 0, 0.28, false)
  }

  mark('egable')
  // ===== The round corner =====
  {
    const a0 = A - 33.5, a1 = A + 35, R = 8.2, n = hi ? 16 : 7, E0 = pol(O, R, a0, 0), E1 = pol(O, R, a1, 0)
    const ret = [face(W0, [E0[0], E0[1]]), face([E1[0], E1[1]], S0)]
    for (const f of ret) { q4(stone, f, 0, f.w, 0, 23.3); }
    // upper storeys
    const side = 22, H = (b: number, t: number, half = [6.9, 6.1]): Hole[] => [{ a: A - side, h: half[1], b, t }, { a: A, h: half[0], b, t }, { a: A + side, h: half[1], b, t }]
    const rows: [number, number, number, number, Hole[]][] = [[R, 7.2, 10.5, 1, H(7.4, 10.1)], [R, 10.5, 15, 1, H(12.35, 14.45)], [R, 15, 19, 1, H(16.72, 18.6)]]
    if (hi) for (const [r, z0, z1, , h] of rows) curved(stone, O, r, a0, a1, z0, z1, h, 0.5); else curved(stone, O, R, a0, a1, 7.2, 19, rows.flatMap((x) => x[4]))
    for (const k of [-1, 1]) { const f = tangent(O, R * Math.cos(rad(3.3)), A + k * 11.6, 0.5); f.block(stone, 0, 1, 7.3, 18.95, 0, 0.24, 'lrt') }
    for (const o of rows.flatMap((r) => r[4])) {
      const g = opening(O, R, o, 0.5), m = g.w / 2, first = o.t < 11
      if (hi) { // a stone mullion between two lights, or three lights
        if (first) { for (const s of [m - m * 0.4, m + m * 0.4]) g.block(white, s - 0.06, s + 0.06, o.b, o.t, 0, 0.12, 'lr'); g.block(white, 0, g.w, 9.18, 9.3, 0, 0.14, 'tb') }
        else { g.block(stone, m - 0.14, m + 0.14, o.b, o.t, 0, 0.32, 'lr'); for (const s of [m * 0.43, m * 1.57]) g.block(white, s - 0.04, s + 0.04, o.b, o.t, 0, 0.1, 'lr'); const z = o.b + (o.t - o.b) * 0.64; g.block(white, 0, g.w, z - 0.06, z + 0.06, 0, 0.12, 'tb') }
      }
      const t = tangent(O, R * Math.cos(rad(o.h)) + 0.02, o.a, m + 0.16)
      if (first) garland(t, m + 0.16, 10.62, g.w + 0.4); else if (hi) t.block(stone, 0, t.w, o.b - 0.28, o.b, 0, 0.34)
      if (hi && first) t.block(stone, -0.05, t.w + 0.05, 10.32, 10.6, 0, 0.3)
      if (hi && o.t < 15 && !first) t.block(stone, m - 0.18, m + 0.5, 15.2, 15.72, 0, 0.16)
    }
    bend(stone, O, hi ? [[R, 18.9], [R + 0.16, 19.05], [R + 0.18, 19.4], [R + 0.46, 19.7], [R + 0.46, 19.95], [R - 0.9, 19.98]] : [[R, 18.9], [R + 0.46, 19.7], [R + 0.46, 19.95], [R - 0.9, 19.98]], a0, a1, n)
    // the set-back top storey behind its balustrade, and the sides of the piers beside it
    for (const [a, e] of [[a0, -1], [a1, 1]]) { const f = e < 0 ? face([E0[0], E0[1]], pol(O, 7, a, 0).slice(0, 2) as XY) : face(pol(O, 7, a, 0).slice(0, 2) as XY, [E1[0], E1[1]]); q4(stone, f, 0, f.w, 19.9, 24.2) }
    const Q = 7.5, top = [{ a: A - side, h: 6.2, b: 20.98, t: 22.75 }, { a: A, h: 6.2, b: 20.98, t: 22.75 }, { a: A + side, h: 6.2, b: 20.98, t: 22.75 }]
    curved(stone, O, Q, a0 - 1, a1 + 1, 19.95, 23.4, top, 0.4)
    if (hi) for (const o of top) { const g = opening(O, Q, o, 0.4), m = g.w / 2; g.block(stone, m - 0.12, m + 0.12, o.b, o.t, 0, 0.24, 'lr'); for (const s of [m * 0.45, m * 1.55]) g.block(white, s - 0.04, s + 0.04, o.b, o.t, 0, 0.1, 'lr') }
  mark('c:balcony(R + 0.28, ')
    balcony(R + 0.28, 19.97, 0.85, a0 + 1, a1 - 1, [a0 + 2.6, A - 11.6, A + 11.6, a1 - 2.6], hi ? [5, 8, 5] : [], 0.34, 0.62)
    for (const a of [a0 + 2.6, A - 11.6, A + 11.6, a1 - 2.6]) { const c = pol(O, R + 0.28, a, 0); lathe(stone, c[0], c[1], hi ? [[0.2, 20.8], [0.4, 21.22], [0.42, 21.45], [0.2, 21.75], [0, 21.82]] : [[0.3, 20.8], [0.4, 21.35], [0, 21.8]], hi ? 7 : 4) }
    bend(stone, O, hi ? [[Q, 23.15], [Q + 0.2, 23.35], [Q + 0.3, 23.7], [Q + 0.72, 24.05], [Q + 0.72, 24.2]] : [[Q, 23.3], [Q + 0.72, 24.1], [Q + 0.72, 24.2]], a0 - 1, a1 + 1, n, false)
    dormer(tangent(O, Q, A, 1.5), 1.5)

  mark('c:// portal: wall, f')
    // portal: wall, four pillars, stepped openings
    const G = 8.45, PL = 0.98, px = [-33.5, -14, 14, 36] // platform; pillars, degrees from the middle
    const bays = [[-33.5, -14], [-14, 14], [14, 36]]
    bays.forEach(([u, v], i) => {
      const a = A + (u + v) / 2, half = G * Math.sin(rad((v - u) / 2)) + 0.25, f = tangent(O, G * Math.cos(rad((v - u) / 2)) + 0.12, a, half), c = half, door = i === 1, w = door ? 2.3 : 1.7, b = door ? PL : 2.85, t = 5.3
      if (!hi) { q4(stone, f, 0, f.w, 0.5, 6.1); f.block(stone, c - w / 2 - 0.35, c - w / 2, PL, 5.65, 0, 0.3, 'lr'); f.block(stone, c + w / 2, c + w / 2 + 0.35, PL, 5.65, 0, 0.3, 'lr'); f.block(stone, c - w / 2, c + w / 2, 5.3, 5.65, 0, 0.3, 'tb'); if (door) { f.block(dark, c - w / 2, c + w / 2, 0.9, 4.15, 0.02, 0.1, 't'); f.block(win, c - w / 2, c + w / 2, 4.5, 5.3, 0.02, 0.1, 'b') } else f.block(win, c - w / 2, c + w / 2, b, t, 0.02, 0.1, 'b'); return }
      // three steps inwards
      const st = [0.5, 0.33, 0.17, 0], dp = [0, -0.25, -0.5, -0.75]
      q4(stone, f, 0, c - w / 2 - 0.5, 0, 6.1); q4(stone, f, c + w / 2 + 0.5, f.w, 0, 6.1); q4(stone, f, c - w / 2 - 0.5, c + w / 2 + 0.5, t + 0.5, 6.1)
      for (const k of [0, 1, 2]) { const o = w / 2 + st[k], q = w / 2 + st[k + 1], d = dp[k + 1]
        for (const e of [-1, 1]) { poly(stone, [f.P(c + e * o, 0, dp[k]), f.P(c + e * o, 0, d), f.P(c + e * o, t + st[k], d), f.P(c + e * o, t + st[k], dp[k])], [-e * f.u[0], -e * f.u[1], 0]); poly(stone, [f.P(c + e * o, 0, d), f.P(c + e * q, 0, d), f.P(c + e * q, t + st[k + 1], d), f.P(c + e * o, t + st[k], d)], f.n) }
        poly(stone, [f.P(c - o, t + st[k], dp[k]), f.P(c + o, t + st[k], dp[k]), f.P(c + o, t + st[k], d), f.P(c - o, t + st[k], d)], DN); poly(stone, [f.P(c - q, t + st[k + 1], d), f.P(c + q, t + st[k + 1], d), f.P(c + o, t + st[k], d), f.P(c - o, t + st[k], d)], f.n) }
      const d = dp[3], I = d - (door ? 0.55 : 0.3)
      if (door) {
        f.wall(stone, c - w / 2, c + w / 2, 0, t, [{ c, w: w - 0.02, b: PL - 0.05, t: 4.1, dep: 0.55, glass: dark }], d); void I
        for (const e of [-1, 1]) for (const r of range(6)) for (const k of [0.3, 0.82]) f.block(dark, c + e * k - 0.21, c + e * k + 0.21, PL + 0.18 + r * 0.49, PL + 0.56 + r * 0.49, d - 0.55, d - 0.47, 'lrtb')
        q4(win, f, c - w / 2, c + w / 2, 4.5, t, d + 0.07); f.block(stone, c - w / 2, c + w / 2, 4.1, 4.5, d, d + 0.14, 'tb')
        for (const r of range(13)) { const s = c - w / 2 + 0.06 + (r * (w - 0.12)) / 12; f.block(white, s - 0.025, s + 0.025, 4.52, 5.28, d + 0.12, d + 0.17, 'lr') } f.block(white, c - w / 2, c + w / 2, 4.52, 4.6, d + 0.07, d + 0.19); f.block(white, c - w / 2, c + w / 2, 5.2, 5.28, d + 0.07, d + 0.19)
        for (const r of range(6)) { const x = (r + 0.5) / 6, s = c - w / 2 + w * x, h = 0.28 * Math.sin(Math.PI * x); f.block(white, s - w / 12, s + w / 12, 4.58, 4.66 + h, d + 0.08, d + 0.18, 'lrt') }
      } else {
        f.wall(stone, c - w / 2, c + w / 2, 0, t, [{ c, w: 1.5, b, t: 5.15, dep: 0.3 }], d); f.block(stone, c - w / 2, c + w / 2, b - 0.24, b, d, d + 0.25); f.block(stone, c - 0.5, c + 0.5, 1.9, 2.4, d, d + 0.07)
        for (const r of range(7)) { const s = c - 0.72 + (r * 1.44) / 6; f.block(white, s - 0.022, s + 0.022, b, 5.15, d - 0.16, d - 0.11, 'lr') } for (const z of [b + 0.05, 3.55, 4.55, 5.06]) f.block(white, c - 0.75, c + 0.75, z - 0.03, z + 0.03, d - 0.16, d - 0.1, 'tb')
      }
    })
    px.forEach((u, i) => {
      const out = i === 1 || i === 2, h = out ? 0.62 : 0.6, r = 9.22, f = tangent(O, r, A + u, h), dd = -1.25
      f.block(stone, 0, 2 * h, 0, 6.0, dd, 0, 'lr'); if (hi) f.block(stone, -0.1, 2 * h + 0.1, 0, 1.75, dd, 0.12, 'lrt')
      if (hi) { f.block(stone, -0.08, 2 * h + 0.08, 5.5, 5.72, dd, 0.1, 'lrtb'); f.block(stone, -0.18, 2 * h + 0.18, 5.72, 6.0, dd, 0.2, 'lrtb') } else f.block(stone, -0.14, 2 * h + 0.14, 5.55, 6.0, dd, 0.16, 'lrtb')
      // the relief: vase, birds, shield, two children under a basket
      const c = h, S = (q: XY[], d: number) => f.prism(stone, q.map(([a, b]): XY => [c + a, b]), 0, d, false)
      if (!hi) return
      f.block(stone, c - 0.3, c + 0.3, 2.62, 2.7, 0, 0.14); S([[-0.1, 2.7], [0.1, 2.7], [0.07, 2.84], [-0.07, 2.84]], 0.13); S([[-0.07, 2.84], [0.07, 2.84], [0.28, 3.02], [0.3, 3.14], [-0.3, 3.14], [-0.28, 3.02]], 0.17)
      S([[-0.05, 3.14], [0.05, 3.14], [0.08, 3.5], [-0.08, 3.5]], 0.1); for (const e of [-1, 1]) { S([[e * 0.07, 3.28], [e * 0.25, 3.36], [e * 0.28, 3.6], [e * 0.16, 3.78], [e * 0.06, 3.6]], 0.13); S([[e * 0.04, 4.74], [e * 0.24, 4.7], [e * 0.22, 5.0], [e * 0.1, 5.05]], 0.15); S(range(5).map((k): XY => [e * 0.14 + 0.08 * Math.cos((k * Math.PI) / 2.5), 5.1 + 0.08 * Math.sin((k * Math.PI) / 2.5)]), 0.18) }
      S(range(8).map((k): XY => [0.22 * Math.cos(((k + 0.5) * Math.PI) / 4), 4.27 + 0.36 * Math.sin(((k + 0.5) * Math.PI) / 4)]), 0.16); S([[-0.16, 5.18], [0.16, 5.18], [0.3, 5.3], [0.3, 5.4], [-0.3, 5.4], [-0.3, 5.3]], 0.19)
    })
  mark('c:// architrave, cor')
    // architrave, cornice and balcony
    const b0 = A - 39, b1 = A + 39.5, N = hi ? 16 : 6
    bend(stone, O, hi ? [[8.1, 6.0], [9.5, 6.0], [9.5, 6.8], [9.62, 6.86], [9.66, 7.0], [9.95, 7.12], [9.95, 7.28], [7.9, 7.3]] : [[8.1, 6.0], [9.55, 6.0], [9.95, 7.1], [9.95, 7.28], [7.9, 7.3]], b0, b1, N)
    const posts = [b0 + 2.7, A - 14, A + 14, b1 - 2.7]
    balcony(9.62, 7.28, 0.92, b0 + 0.3, b1 - 0.3, posts, hi ? [9, 11, 9] : [], 0.5, 1.15)
    posts.forEach((a, i) => crouching(a, 8.2, i))
  mark('c:// steps')
    // steps
    const z = [PL, 0.83, 0.68, 0.53, 0.38], r0 = [10.35, 10.68, 11.01, 11.34, 11.67], s0 = A - 39.5, s1 = A + 40.5
    if (hi) z.forEach((h, k) => { drum(stone, O, r0[k], r0[k], s0, s1, k === 4 ? 0 : z[k + 1], h, 12); disc(stone, O, k ? r0[k - 1] : 7.6, r0[k], s0, s1, h, 12); if (k === 4) for (const [a, s] of [[s0, 1], [s1, -1]]) poly(stone, [pol(O, 8.6, a, 0), ...[...r0].reverse().flatMap((r, j) => { const q = 4 - j; return [pol(O, r, a, q === 4 ? 0 : z[q + 1]), pol(O, r, a, z[q])] }), pol(O, 8.6, a, PL)], [Math.sin(rad(a)) * s, -Math.cos(rad(a)) * s, 0]) })
    else bend(stone, O, [[11.67, 0], [11.67, 0.38], [10.35, PL], [7.6, PL]], s0, s1, N)
  }
  /** A curved balustrade: posts at the given angles, rail, balusters. */
  function balcony(r: number, z: number, h: number, a0: number, a1: number, posts: number[], n: number[], t: number, wide: number) {
    const N = hi ? 16 : 6, half = (wide / 2 / r) * (180 / Math.PI)
    if (!hi) { bend(stone, O, [[r + t / 3, z], [r + t / 3, z + h], [r - t / 3, z + h], [r - t / 3, z]], a0, a1, N); for (const a of posts) tangent(O, r + t / 2 + 0.04, a, wide / 2).block(stone, 0, wide, z, z + h + 0.04, -t - 0.08, 0, 'lrt'); return }
    bend(stone, O, [[r - t / 2, z + h - 0.16], [r + t / 2, z + h - 0.16], [r + t / 2, z + h], [r - t / 2, z + h], [r - t / 2, z + h - 0.16]], a0, a1, N)
    for (const a of posts) { const f = tangent(O, r + t / 2 + 0.04, a, wide / 2); f.block(stone, 0, wide, z, z + h + 0.04, -t - 0.08, 0, 'lrtk'); if (hi && wide > 1) { const c = wide / 2; boss(f, [[c, z + 0.1], [c + 0.14, z + 0.24], [c + 0.2, z + 0.5], [c + 0.12, z + 0.72], [c - 0.12, z + 0.72], [c - 0.2, z + 0.5], [c - 0.14, z + 0.24]], [c, z + 0.42], 0, 0.2, 0.5) } }
    posts.slice(1).forEach((a, i) => { for (const k of range(n[i])) baluster(pol(O, r, posts[i] + half + ((a - posts[i] - 2 * half) * (k + 0.5)) / n[i], z), h - 0.14) })
  }
  /** A crouching figure with a basket or a cloak, on a post of the balcony. */
  function crouching(a: number, z: number, i: number) {
    const e = i < 2 ? -1 : 1, outer = i === 0 || i === 3, n = hi ? 6 : 4, at = (t: number, r: number): XY => { const v = pol(O, 9.62 + r, a + ((t * 180) / Math.PI) / 9.62, 0); return [v[0], v[1]] }, L = (c: XY, q: XY[], k = n) => lathe(stone, c[0], c[1], q.map(([r, h]): XY => [r, z + h]), k)
    L(at(-e * 0.14, -0.05), hi ? [[0.44, 0], [0.4, 0.25], [0.27, 0.45], [0.31, 0.75], [0.08, 0.92]] : [[0.46, 0], [0.3, 0.75], [0, 0.95]]) // hips, back and shoulders
    L(at(-e * 0.08, 0.04), hi ? [[0, 0.86], [0.15, 0.97], [0.17, 1.1], [0, 1.27]] : [[0.1, 0.8], [0.18, 1.08], [0, 1.27]]) // head
    if (hi) { L(at(-e * 0.28, 0.24), [[0.17, 0], [0.15, 0.36], [0, 0.5]], 5); L(at(e * 0.08, 0.26), [[0.16, 0], [0.14, 0.42], [0, 0.55]], 5) } // knees
    if (outer) L(at(e * 0.42, 0), hi ? [[0.24, 0], [0.36, 0.55], [0, 0.78]] : [[0.34, 0], [0, 0.78]]) // the basket
    else if (hi) L(at(e * 0.34, -0.04), hi ? [[0.3, 0], [0.34, 0.35], [0.24, 0.8], [0, 0.98]] : [[0.34, 0], [0, 0.95]]) // the cloak
  }

  })
  const uw: XY = [fW.u[0], fW.u[1]], nw: XY = [fW.n[0], fW.n[1]], I = (p: XY, du: number, dn: number): XY => [p[0] + uw[0] * du + nw[0] * dn, p[1] + uw[1] * du + nw[1] * dn]
  mark('c:// ===== Gutters, ')
  // ===== Gutters, the steep lower roof and the main roof =====
  const E0 = pol(O, 7.6, A - 34.5, 0), E1 = pol(O, 7.6, A + 36, 0), P0: XY = [E0[0], E0[1]], P1: XY = [E1[0], E1[1]], past = (a: XY, b: XY, l: number): XY => { const q = Math.hypot(b[0] - a[0], b[1] - a[1]); return [b[0] + ((b[0] - a[0]) * l) / q, b[1] + ((b[1] - a[1]) * l) / q] }
  const G = (f: F, s: number): XY => { const v = f.P(s, 0, 0); return [v[0], v[1]] }
  gutter([G(fS, X(B1[1])), G(fS, X(B2[0]))]); gutter([G(fW, M1[1]), W0, P0]); gutter([P1, S0, G(fS, X(B1[0]))]); gutter([W1, G(fW, M1[0])])
  gutter([G(fS, X(B2[1])), [XE, YS], [XE, YS + 7.75]]); gutter([[XE, YS + 17.85], [XE, YN], [XI, YN], [XI, YC], [42.67, YC]])
  /** Flared foot, steep tiles and the lip of the slope above, offsets from the wall. */
  const steep = (lip: number): XY[] => [[0.62, 22.6], [-0.1, 23.25], [-lip - 0.34, 25.55], [-lip, KNICK - 0.2], [-lip, KNICK], [-lip - 0.4, KNICK + 0.3]], ST = steep(0.5), CT = steep(1.25)
  const low = (q: XY[]) => (hi ? q : [q[0], q[2], q[3], q[4]])
  const mansard = (pts: XY[], q = ST, ends = true) => mould(tile, pts, low(q), false, ends)
  // the tiles stop at the gabled blocks, behind which only the edge of the slope runs on
  const capEnd = (f: F, s: number) => { const c = f.P(s, 22.3, -0.95), q = [[0.72, 22.3], ...low(ST).slice(0, 5)].map(([d, z]) => f.P(s, z, d)), u: V3 = [f.u[0], f.u[1], 0]; q.slice(1).forEach((b, i) => { poly(tile, [c, q[i], b], [-u[0], -u[1], 0]); if (hi || s < 0) poly(tile, [c, q[i], b], u) }) }
  mansard([past(S0, P1, 3), S0, G(fS, X(B1[0]) + 0.12)], ST, false); mansard([G(fS, X(B1[1]) - 0.12), G(fS, X(B2[0]) + 0.12)], ST, false); mansard([G(fS, X(B2[1]) - 0.12), [XE, YS], [XE, YS + 7.75]], ST, false);
  { for (const s of [X(B1[0]) + 0.12, X(B1[1]) - 0.12, X(B2[0]) + 0.12, X(B2[1]) - 0.12]) capEnd(fS, s); capEnd(fW, M1[0] + 0.12); capEnd(fW, M1[1] - 0.12) }
  for (const [f, a, b] of [[fS, X(B1[0]), X(B1[1])], [fS, X(B2[0]), X(B2[1])], [fW, M1[0], M1[1]]] as [F, number, number][]) q4(tile, f, a, b, 24.3, KNICK, -0.5)
  mansard([[XE, YS + 17.85], [XE, YN], [XI, YN], [XI, YC - 1.6]], ST, false);
  for (const [y, n] of [[YS + 7.75, 1], [YS + 17.85, -1]]) poly(tile, [[XE + 0.04, y, 22.65], [XE + 0.56, y, 22.65], [XE + 0.04, y, hi ? 23.12 : 23.7]], [0, n, 0]) // the foot of the tiles stands out beside the gable
  for (const [y, n] of [[YS + 7.69, 1], [YS + 17.91, -1]]) poly(stone, [[XE - 1.5, y, 22.29], [XE + 0.55, y, 22.29], [XE + 0.55, y, 22.6], [XE - 1.5, y, 22.6]], [0, n, 0]) // closes the gutter's end below the tiles
  mansard([[XI + 1.6, YC], [42.6, YC]], CT); mansard([[38.45, YC], [-14, YC]], CT); mansard([[-13.45, -6.4], C1], CT); mansard([G(fW, -0.07), G(fW, M1[0] + 0.12)], ST, false); capEnd(fW, -0.07)
  mansard([G(fW, M1[1] - 0.12), W0, past(W0, P0, 3)], ST, false)
  poly(tile, [[XE - 0.5, YS + 7.7, 24.2], [XE - 0.5, YS + 17.9, 24.2], [XE - 0.5, YS + 17.9, KNICK], [XE - 0.5, YS + 7.7, KNICK]], [1, 0, 0])
  {
    const Q = 7.5, a0 = A - 36, a1 = A + 38, n = hi ? 16 : 7
    bend(dark, O, [[Q + 0.7, 22.34], [Q + 0.92, 22.38], [Q + 0.92, EAVE], [Q - 0.1, EAVE + 0.02]], a0, a1, n, false)
    bend(tile, O, low(ST).map(([d, z]): XY => [Q + d, z]), a0 - 14, a1 + 14, n + 2, false)
    // the half cone over the corner; its tip stands just before the ridge
    const tip: V3 = [-20.5, -12.9, 32.1], m0 = hi ? 64 : 32, c0 = a0 - 14, c1 = c0 + (m0 * (a1 - a0 + 28)) / (n + 2), /* same joints as the lip */ N = (a: number): V3 => [Math.cos(rad(a)), Math.sin(rad(a)), 1]
    for (const i of range(m0)) { const b0 = c0 + ((c1 - c0) * i) / m0, b1 = c0 + ((c1 - c0) * (i + 1)) / m0, m = (b0 + b1) / 2; poly(tile, [pol(O, Q - 0.5, b0, KNICK), pol(O, Q - 0.5, b1, KNICK), tip], N(m), [N(b0), N(b1), N(m)]) }
    lathe(dark, tip[0], tip[1], [[0.16, 31.9], [0.05, 32.3], [0.05, 33.3], [0.17, 33.42], [0.17, 33.6], [0, 33.75]], hi ? 6 : 4)
  }
  const kS0: XY = [-20.3, YS + 0.5], kE0: XY = [XE - 0.5, YS + 0.5], kE1: XY = [XE - 0.5, YN - 0.5], kN: XY = [XI + 0.5, YN - 0.5], kI: XY = [XI + 0.5, YC - 1.25], kW0 = I(W0, -0.5, -0.5), kW1 = I(W1, -0.07, -0.5)
  const V0: XY = [-14.75, YC - 1.25], kC1: XY = [C1[0] - 1.256 + ((28.31 - C1[1]) * (C1[0] + 13.45)) / (C1[1] + 6.4), 28.31] // on the line of the lip, where it meets the hip
  const rB: V3 = [-14.4, -14.2, RIDGE], rC: V3 = [-23.1, -5.6, RIDGE], rE: V3 = [53.5, -14.2, RIDGE], rN: V3 = [53.5, -2.6, RIDGE], rW: V3 = [-25.5, 23.2, RIDGE], K = (p: XY, z = KNICK): V3 => [p[0], p[1], z]
  poly(tile, [K(kS0), K(kE0), rE, rB], UP); poly(tile, [K(kE0), K(kE1), rN, rE], UP); poly(tile, [K(kE1), K(kN), rN], UP); poly(tile, [K(kN), K(kI), rE, rN], UP)
  poly(tile, [K(kI), K(V0), rB, rE], UP); poly(tile, [K(V0), rC, rB], UP); poly(tile, [K(V0), K(kC1), rW, rC], UP); poly(tile, [K(kW1), K(kW0), rC, rW], UP)
  for (const n of [UP, DN]) poly(tile, [K(kW0), K(kS0), rB], n); poly(tile, [K(kW0), rB, rC], UP)
  for (const n of [[-0.63, -0.77, 0], [0.63, 0.77, 0]] as V3[]) poly(tile, [[...kW0, 24.3], [...kS0, 24.3], K(kS0), K(kW0)], n); { const u = [(kS0[0] - kW0[0]), (kS0[1] - kW0[1])], q = (t: number, d: number): V3 => [kW0[0] + u[0] * t + 0.63 * d, kW0[1] + u[1] * t + 0.77 * d, 24.3]; for (const [a, b] of [[0, 0.15], [0.15, 0.85], [0.85, 1]]) for (const n of [DN, UP]) poly(tile, [q(a, 0), q(b, 0), q(b, 1.6), q(a, 1.6)], n) } // behind the re-entrant corners, closed from below
  // the nook between that piece and the mitre of the steep tiles
  for (const [w, k, a, b] of [[W0, kW0, fW.n, face(W0, P0).n], [S0, kS0, fS.n, face(P1, S0).n]] as [XY, XY, V3, V3][]) {
    const D = a[0] * b[1] - a[1] * b[0], M = (d: number, z: number): V3 => [w[0] + (d * (b[1] - a[1])) / D, w[1] + (d * (a[0] - b[0])) / D, z], q: V3[] = [[...k, 24.3], M(-0.44, 24.3), M(-0.84, 25.55), M(-0.5, 25.6), M(-0.5, KNICK), [...k, KNICK]]
    const v: V3 = [M(-0.84, 0)[1] - k[1], k[0] - M(-0.84, 0)[0], 0]; for (const n of [v, v.map((x) => -x) as V3]) for (const t of [[q[0], q[1], q[2]], [q[0], q[2], q[5]], [q[5], q[2], q[3]], [q[5], q[3], q[4]]]) poly(tile, t, n)
  }
  // the north end is hipped above the building of 1957
  const nE: XY = [-16.9, 29.8], nz = EAVE + 1.2
  const pf = low(ST), at = pf.findIndex((q) => q[1] > nz), eD = pf[at - 1][0] + ((pf[at][0] - pf[at - 1][0]) * (nz - pf[at - 1][1])) / (pf[at][1] - pf[at - 1][1]), eW: V3 = fW.P(-0.07, nz, eD) // where the steep tiles cross the top of the north wall
  if (hi) poly(tile, [fW.P(-0.07, KNICK, -0.5), fW.P(0.6, KNICK, -0.5), fW.P(0.6, KNICK + 0.3, -0.9), fW.P(-0.07, KNICK + 0.3, -0.9)], DN) // underside of the slope's edge over the hip
  { const edge = [eW, ...pf.slice(at, hi ? 5 : 4).map(([d, z]) => fW.P(-0.07, z, d))]; edge.slice(1).forEach((q, i) => { poly(tile, [edge[i], q, rW], [-0.5, 0.6, 0.6]); poly(tile, [edge[i], q, rW], [0.5, -0.6, -0.6]) }) }
  poly(tile, [[...nE, nz], eW, rW], UP); poly(tile, [[...nE, nz], rW, K(kC1)], UP)
  { const f = face(nE, W1); const zt = hi ? 23.16 : nz; q4(white, f, 0, f.w, 0, zt); if (hi) { const e = f.w + Math.min(0, eD); poly(white, [f.P(0, zt, 0), f.P(f.w, zt, 0), f.P(e, nz, 0), f.P(0, nz, 0)], f.n) } f.block(dark, -0.05, f.w - 0.3, nz - 0.2, nz + 0.02, 0, 0.2) }

  mark('corner+roof')
  // ===== Turrets =====
  for (const [x, y, t] of [[1.0, -14.45, 0], [39.6, -14.45, 0], [-24.4, 7.6, Math.atan2(uw[1], uw[0]) + Math.PI / 2]] as [number, number, number][]) {
    const d = t + Math.PI / 4, r2 = Math.SQRT2
    if (!hi) { lathe(dark, x, y, [[2.2 * r2, 26.5], [2.2 * r2, 33.6], [2.45 * r2, 33.75], [1.72 * r2, 34.05], [1.72 * r2, 35.5], [2.05 * r2, 35.65], [1.2 * r2, 36.75], [0, 37.1]], 4, d, true); lathe(dark, x, y, [[0.07, 37], [0.07, 37.6], [0.3, 37.85], [0, 38.15]], 4); continue }
    lathe(dark, x, y, [[2.2 * r2, 26.5], [2.2 * r2, 33.55], [2.48 * r2, 33.68], [2.48 * r2, 33.8], [1.85 * r2, 34.15], [1.75 * r2, 34.2], [1.1 * r2, 34.21]], 4, d, true)
    // the upper stage has cut corners
    const oct = (h: number, c: number): XY[] => [[h, -h + c], [h, h - c], [h - c, h], [-h + c, h], [-h, h - c], [-h, -h + c], [-h + c, -h], [h - c, -h]].map(([a, b]): XY => [x + a * Math.cos(t) - b * Math.sin(t), y + a * Math.sin(t) + b * Math.cos(t)])
    const ring = (q: XY[], z: number): V3[] => q.map(([a, b]) => [a, b, z]), steps: [number, number, number][] = [[1.72, 0.5, 34.1], [1.72, 0.5, 35.55], [2.08, 0.62, 35.72], [2.08, 0.62, 35.84], [1.5, 0.5, 36.25], [1.5, 0.5, 36.32], [1.36, 0.48, 36.7], [1.0, 0.38, 37.02], [0.45, 0.17, 37.2], [0.06, 0.02, 37.26]]
    for (let k = 0; k + 1 < steps.length; k++) { const a = ring(oct(steps[k][0], steps[k][1]), steps[k][2]), b = ring(oct(steps[k + 1][0], steps[k + 1][1]), steps[k + 1][2]); for (const i of range(8)) { const j = (i + 1) % 8, m: V3 = [(a[i][0] + a[j][0]) / 2 - x, (a[i][1] + a[j][1]) / 2 - y, 0], dz = steps[k + 1][2] - steps[k][2], dr = steps[k][0] - steps[k + 1][0]; const l = Math.hypot(m[0], m[1]); poly(dark, [a[i], a[j], b[j], b[i]], [(m[0] / l) * dz, (m[1] / l) * dz, dr]) } }
    lathe(dark, x, y, [[0.09, 37.2], [0.06, 37.68], [0.29, 37.85], [0.24, 38.08], [0, 38.2]], 6)
    for (const k of range(4)) { const a = t + (k * Math.PI) / 2, n: XY = [Math.cos(a), Math.sin(a)], u: XY = [-n[1], n[0]], f = face([x + n[0] * 2.2 - u[0] * 2.2, y + n[1] * 2.2 - u[1] * 2.2], [x + n[0] * 2.2 + u[0] * 2.2, y + n[1] * 2.2 + u[1] * 2.2]), g = face([x + n[0] * 1.72 - u[0] * 1.2, y + n[1] * 1.72 - u[1] * 1.2], [x + n[0] * 1.72 + u[0] * 1.2, y + n[1] * 1.72 + u[1] * 1.2])
      const W = 2.2, z = 32.2; f.block(dark, W - 0.68, W + 0.68, z - 0.62, z + 0.62, 0, 0.1, 'tblr'); poly(win, ([[W - 0.52, z - 0.3], [W - 0.35, z - 0.48], [W + 0.35, z - 0.48], [W + 0.52, z - 0.3], [W + 0.52, z + 0.3], [W + 0.35, z + 0.48], [W - 0.35, z + 0.48], [W - 0.52, z + 0.3]] as XY[]).map(([a, b]) => f.P(a, b, 0.165)), f.n); q4(white, f, W - 0.03, W + 0.03, z - 0.48, z + 0.48, 0.235); q4(white, f, W - 0.52, W + 0.52, z - 0.03, z + 0.03, 0.235)
      for (const e of [-1, 1]) { q4(dark, f, W + e * 1.9 - 0.06, W + e * 1.9 + 0.06, 27, 33.55, 0.07); q4(win, g, 1.2 + e * 0.52 - 0.36, 1.2 + e * 0.52 + 0.36, 34.72, 35.25, 0.07) } }
  }

  mark('turrets')
  // ===== Courts =====
  tall(() => {
  const court = (f: F, s0: number, s1: number, cols: Win[][], o: { str?: boolean; cor?: boolean; c0?: number } = {}, z1 = 23.4) => {
    if (hi) { flush(f, white, s0, s1, 0, 6.5, cols.flat().filter((w) => w.b < 6), 0); f.grid(white, s0, s1, 6.5, z1, cols.map((c) => c.filter((w) => w.b > 6).map((w) => ({ dep: 0.24, ...w, v: 0, h: 0 })))) } else flush(f, white, s0, s1, 0, z1, cols.flat().filter((w) => w.b > 6 && w.w > 0.8), 0)
    for (const c of cols) for (const w of c) { if (w.b < 6) { if (hi && w.w > 1) for (const k of [0]) q4(white, f, w.c + k * w.w - 0.04, w.c + k * w.w + 0.04, w.b, w.t, 0.065); continue } bars(f, { dep: 0.24, ...w }, 0); if (hi) f.block(stone, w.c - w.w / 2 - 0.2, w.c + w.w / 2 + 0.2, w.b - 0.2, w.b, 0, 0.16, 'tblr') }
    if (o.str !== false) for (const z of hi ? [6.75, 19.75] : [19.75]) f.block(stone, s0, s1, z, z + 0.16, 0, 0.14, 'tb')
    if (o.cor !== false) mouldOn(white, f, s0 + (o.c0 ?? 0), s1, hi ? [[0, 23.1], [0.12, 23.25], [0.18, 23.6], [0.66, 24.02], [0.7, 24.2]] : [[0, 23.3], [0.7, 24.2]], 0, !o.c0)
  }
  const col = (c: number, w = 1.22, k = '01234', v = 1): Win[] => ([[4.75, 5.95], [7.85, 10.25], [12.3, 14.5], [16.7, 18.8], [20.95, 22.95]] as XY[]).flatMap(([b, t], i) => (k.includes(`${i}`) ? [{ c, w: i || w < 1 ? w : w + 0.3, b, t, v, dep: 0.24, h: i ? undefined : 0 }] : []))
  const loggias = (f: F, c: number, w: number) => { // two storeys of loggia with cut upper corners
    for (const [b, t] of [[16.1, 18.9], [20.35, 23.0]] as XY[]) {
      const l = c - w / 2, r = c + w / 2, D = -1.7, k = hi ? 0.5 : 0
      q4(white, f, l, r, b, t, D); poly(white, [f.P(l, b, D), f.P(r, b, D), f.P(r, b, 0), f.P(l, b, 0)], UP); poly(white, [f.P(l + k, t, D), f.P(r - k, t, D), f.P(r - k, t, 0), f.P(l + k, t, 0)], DN)
      for (const [s, e] of [[l, 1], [r, -1]]) { poly(white, [f.P(s, b, D), f.P(s, b, 0), f.P(s, t - k, 0), f.P(s, t - k, D)], [f.u[0] * e, f.u[1] * e, 0]); if (hi) poly(white, [f.P(s, t - k, D), f.P(s, t - k, 0), f.P(s + e * k, t, 0), f.P(s + e * k, t, D)], [f.u[0] * e, f.u[1] * e, -1]); if (hi) poly(white, [f.P(s, t - k, 0), f.P(s + e * k, t, 0), f.P(s, t, 0)], f.n) }
      if (!hi) q4(win, f, c - 1.3, c + 1.3, b + 0.1, b + 2.35, D + 0.065); else for (const e of [-1, 1]) { const o: Win = { c: c + e * 0.85, w: 1.0, b: b + 0.1, t: b + 2.35, dep: -0.08, v: 1 }; f.block(win, o.c - 0.5, o.c + 0.5, o.b, o.t, D, D + 0.08, 'lrt'); bars(f, o, D) }
      if (hi) f.block(stone, l - 0.15, r + 0.15, b - 0.28, b - 0.02, 0, 0.35)
      if (!hi) { f.block(dark, l, r, b + 0.9, b + 1.0, 0.05, 0.15, 'tbk'); continue }
      f.block(dark, l, r, b + 0.92, b + 0.98, 0.1, 0.16, 'lrtbk'); f.block(dark, l, r, b + 0.1, b + 0.14, 0.1, 0.15, 'tbk'); for (const i of range(11)) { const s = l + 0.06 + ((w - 0.12) * i) / 10; f.block(dark, s - 0.02, s + 0.02, b, b + 0.92, 0.11, 0.15, 'k') }
    }
  }
  /** Wall with the two loggias cut out, and what lies under them. */
  function loggiaWall(f: F, s0: number, s1: number, c: number, w: number, extra: Win[]) {
    const l = c - w / 2, r = c + w / 2
    court(f, s0, l, [], { cor: false, str: false }); court(f, r, s1, [], { cor: false, str: false })
    if (!hi) flush(f, white, l, r, 0, 16.1, extra.filter((o) => o.w > 0.8), 0); else f.grid(white, l, r, 0, 16.1, [...new Set(extra.map((o) => o.c))].map((x) => extra.filter((o) => o.c === x).map((o) => ({ dep: 0.24, ...o, v: 0, h: 0 })))); for (const o of extra) bars(f, { dep: 0.24, ...o }, 0)
    q4(white, f, l, r, 18.9, 20.35); q4(white, f, l, r, 23, 23.4)
    loggias(f, c, w)
    for (const z of hi ? [6.75, 19.75] : [19.75]) f.block(stone, s0, s1, z, z + 0.16, 0, 0.14, 'tb')
    mouldOn(white, f, s0, s1, hi ? [[0, 23.1], [0.12, 23.25], [0.18, 23.6], [0.66, 24.02], [0.7, 24.2]] : [[0, 23.3], [0.7, 24.2]])
  }
  { // south wing, from the stair tower to the round tower
    const a = Y(38.4), b = Y(-4.3)
    court(fC, a, b, [col(Y(36.4)), col(Y(34.25)), col(Y(31.6)), col(Y(28.5)), col(Y(26.1), 0.66, '0145', 0), col(Y(23.75), 1.1, '014'), col(Y(21.75), 0.66, '014', 0), col(Y(18.9)), col(Y(15.6), 1.22, '01234'), col(Y(12.3)), col(Y(9.6)), col(Y(6.75)), col(Y(3.9)), col(Y(1.1)), col(Y(-1.7))])
    loggiaWall(fC, b, fC.w, Y(-6.35), 3.3, [{ c: Y(-5.4), w: 1.1, b: 7.85, t: 10.25 }, { c: Y(-5.4), w: 1.1, b: 12.3, t: 14.5 }, { c: Y(-7.1), w: 1.1, b: 7.85, t: 10.25 }, { c: Y(-7.1), w: 1.1, b: 12.3, t: 14.5 }])
    for (const x of [36.4, 31.6, 28.5, 23.75, 18.9, 15.6, 12.3, 9.6, 3.9, 1.1, -1.7, -4.6, -7.2]) dormer(fC, Y(x), -0.15, white, 1.6)
    later.push(() => gutter([G(fC, a), G(fC, fC.w)]))
    if (hi) for (const x of [26.75, 2.5]) { const q = fC.P(Y(x), 0, 0.12); lathe(dark, q[0], q[1], [[0.09, 0], [0.09, 23.6]], 5) }
    // sandstone bay over two storeys on three consoles
    const c = Y(23.75), h = 2.65, k = 1.45, d = 1.25, P = (s: number, e: number): XY => { const v = fC.P(s, 0, e); return [v[0], v[1]] }, q: XY[] = [P(c - h, 0), P(c - k, d), P(c + k, d), P(c + h, 0)], fs = [0, 1, 2].map((i) => face(q[i], q[i + 1]))
    fs.forEach((f, i) => { const w = i === 1 ? [[f.w / 2 - 0.68, 1.05], [f.w / 2 + 0.68, 1.05]] : [[f.w / 2, 1.05]]; front(f, stone, 0, f.w, 11.3, 19.9, w.map(([s, e]) => [{ c: s, w: e, b: 12.3, t: 14.5, dep: 0.25 }, { c: s, w: e, b: 16.7, t: 18.8, dep: 0.25 }])); if (hi) for (const z of [12.3, 16.7]) f.block(stone, 0, f.w, z - 0.25, z, 0, 0.14, 'tb') })
    mould(stone, q, [[0, 19.5], [0.25, 19.7], [0.25, 19.9], [0, 19.95]]); mould(dark, q, [[0.25, 19.9], [0.3, 19.92], [0.3, 20.02], [-0.6, 20.5]], false, false); poly(dark, [...q.map((p): V3 => { const m = fC.P(c, 0, 0); return [p[0] * 0.55 + m[0] * 0.45, p[1] * 0.55 + m[1] * 0.45, 20.4] })], UP)
    const q2 = q.map((p): V3 => { const m = fC.P(c, 0, 0.1); return [p[0] * 0.72 + m[0] * 0.28, p[1] * 0.72 + m[1] * 0.28, 10.75] }); fs.forEach((f, i) => poly(stone, [q2[i], q2[i + 1], [...q[i + 1], 11.3], [...q[i], 11.3]], [f.n[0], f.n[1], -1.4])); poly(stone, q2, DN)
    for (const s of [-1.2, 1.2]) fC.block(stone, c + s - 0.28, c + s + 0.28, 10.15, 10.9, 0, 0.75)
  }
  { // the deep corner beside the east wing
    const f = face([44.6, -6.5], [42.67, -6.5]); void f
    const g = face([44.6, YC], [42.67, YC]); court(g, 0, g.w, [col(0.5, 0.45, '1234', 0), col(1.35, 0.45, '1234', 0)], { cor: false })
    const e = face([46.9, YN - 8.65], [46.9, -6.6]); front(e, white, 0, e.w, 0, 23.4, [[7.85, 12.3, 16.7].map((b) => ({ c: e.w / 2, w: 1.5, b, t: b + 2.45, arch: true, v: 2, dep: 0.24 }))]); for (const b of [7.85, 12.3, 16.7]) sill(e, stone, e.w / 2, 1.5, b); front(e, white, 0, 0.001, 0, 0.001, [])
    const b = face([46.9, -6.55], [44.6, -6.55]); front(b, white, 0, b.w, 0, 23.4, [col(b.w / 2, 1.15, '01234').map((w) => ({ ...w, dep: 0.085 }))]); for (const z of [7.85, 12.3, 16.7, 20.95]) sill(b, stone, b.w / 2, 1.15, z)
    const s = face([44.6, -6.6], [44.6, YC]); q4(white, s, 0, s.w, 0, 23.4); q4(white, face([46.9, YN - 8.65], [46.5, YN - 8.65]), 0, 0, 0, 0)
    const r = face([46.5, YN - 8.65], [46.9, YN - 8.65]); q4(white, r, 0, r.w, 0, 23.4)
    poly(white, [[44.6, YC, 23.4], [46.9, YC, 23.4], [46.9, -6.6, 23.4], [44.6, -6.6, 23.4]], DN); poly(white, [[46.5, YC + 0.1, 23.4], [46.95, YC + 0.1, 23.4], [46.95, YN - 8.65, 23.4], [46.5, YN - 8.65, 23.4]], DN)
    const top = face([46.5, YN - 8.65], [44.6, YC]); void top
    // inner wall of the east wing, white behind a corner of sandstone
    const i = face([XI, YN], [XI, YN - 8.65]); court(i, 0, i.w, [1.55, 3.9, 6.3].map((c) => col(c, 1.2)), { c0: 0.1 })
    i.block(stone, 0, 0.62, 0, 23.1, 0, 0.1, 'lr'); if (hi) for (const k of range(20).slice(3)) i.block(stone, 0.62, 0.92, 0.9 + k * 1.12, 1.45 + k * 1.12, 0, 0.1, 'rtb')
    dormer(i, 2.3, 0, white, 1.6); dormer(i, 5.9, 0, white, 1.6)
    mould(white, [[XI, YN - 8.65], [XI, YC], [42.67, YC]], hi ? [[0, 23.1], [0.12, 23.25], [0.18, 23.6], [0.66, 24.02], [0.7, 24.2]] : [[0, 23.38], [0.66, 24.02], [0.7, 24.2]], false, false)
    // flat dormer in the corner, and the one on the north side
    shed(face([XI - 0.0, YC], [42.8, YC]), 1.9, 3.3, 4); shed(fN, 6.6, 5.6, 5)
    if (hi) { // glazed lift of the court entrance
      const x0 = 42.9, x1 = 46.1, y0 = YC + 0.3, y1 = -1.3, z = 8.9; for (const [a, c] of [[[x1, y0], [x1, y1]], [[x1, y1], [x0, y1]], [[x0, y1], [x0, y0]]] as [XY, XY][]) { const h = face(a, c); h.block(win, 0, h.w, 0, z, -0.02, 0, ''); for (const s of [0, h.w / 2, h.w]) h.block(dark, s - 0.08, s + 0.08, 0, z, 0, 0.08, 'lr'); for (const k of [4.4, 5.6, 6.9, 8.1]) h.block(dark, 0, h.w, k - 0.06, k + 0.06, 0, 0.08, 'tb') }
      box(dark, x0 - 0.3, x1 + 0.3, y0 - 0.4, y1 + 0.5, z, z + 0.3, dark, true)
    }
  }
  /** A long flat dormer with `n` lights. */
  function shed(f: F, c: number, w: number, n: number) {
    if (scaling) { later.push(() => shed(f, c, w, n)); return }
    const p = (w - 0.3) / n, d = -0.05; if (!hi) flush(f, white, c - w / 2, c + w / 2, 22.9, 25.3, [{ c, w: w - 0.5, b: 23.6, t: 25.0 }], d); else f.grid(white, c - w / 2, c + w / 2, 22.9, 25.3, range(n).map((i) => [{ c: c - w / 2 + 0.15 + p * (i + 0.5), w: p - 0.22, b: 23.64, t: 25.0, dep: 0.12 }]), d)
    for (const e of [-1, 1]) poly(white, [f.P(c + (e * w) / 2, 22.9, d), f.P(c + (e * w) / 2, 25.3, d), f.P(c + (e * w) / 2, 25.3, -2), f.P(c + (e * w) / 2, 22.9, -2)], [f.u[0] * e, f.u[1] * e, 0])
    f.block(tile, c - w / 2 - 0.15, c + w / 2 + 0.15, 25.38, 25.6, -2, d + 0.2)
  }
  mark('courtS')
  // west wing to the court
  loggiaWall(fV, 0, 5.3, 3.05, 3.6, [{ c: 4.25, w: 1.1, b: 7.85, t: 10.25 }, { c: 4.25, w: 1.1, b: 12.3, t: 14.5 }, ...[1.6, 2.2, 2.8].flatMap((c, i) => [{ c, w: 0.4, b: 12.6, t: 14.5, v: 0 }, { c, w: 0.46, b: 8.2, t: i === 1 ? 10.3 : 9.9, v: 0 }])])
  court(fV, 5.3, fV.w, [col(7.4), col(10.7), col(14.0), col(16.4, 0.52, '01234', 0), col(18.9), col(22), col(24.3)])
  for (const s of [4.4, 7.6, 10.8, 14.1, 18.9, 22, 24.2]) dormer(fV, s, -0.15, white, 1.6)
  shed(fV, 1.9, 3.0, 3)
  later.push(() => gutter([C0, C1]))
  if (hi) { const q = fV.P(20.4, 0, 0.12); lathe(dark, q[0], q[1], [[0.09, 0], [0.09, 23.6]], 5) }
  })
  { // stair tower with the plant on its roof
    const x0 = 38.38, x1 = 42.67, y = YC + 0.73, f = face([x1, y], [x0, y]), w = f.w / 2, rows: XY[] = [[5.6, 7.7], [9.6, 11.8], [13.6, 15.8], [17.7, 19.9], [21.7, 23.8]]
    if (!hi) flush(f, white, 0, f.w, 0, 25, rows.map(([b, t]) => ({ c: w, w: 2.5, b, t })), 0); else f.grid(white, 0, f.w, 0, 25, [-1, 0, 1].map((k) => rows.map(([b, t]) => ({ c: w + k * 0.95, w: 0.62, b, t, dep: 0.3 }))))
    for (const [b, t] of rows) { for (const k of [-1, 0, 1]) bars(f, { c: w + k * 0.95, w: 0.62, b, t, dep: 0.3 }, 0); if (hi) f.block(stone, w - 1.55, w + 1.55, b - 0.24, b, 0, 0.24) }
    for (const g of [face([x0, y], [x0, -9]), face([x1, -9], [x1, y])]) q4(white, g, 0, g.w, 0, 25)
    box(dark, x0 - 0.35, x1 + 0.35, -9, y + 0.35, 24.95, 27.0, zinc, true)
    for (const [a, b] of [[x0 + 0.1, 40.3], [40.7, x1 - 0.1]]) box(zinc, a, b, -7.6, -5.0, 27.0, 28.5)
    if (hi) for (const k of range(4)) box(dark, x0 - 0.1, x1 + 0.1, -8.0, -4.75, 27.3 + k * 0.45, 27.37 + k * 0.45, dark, true)
  }
  mark('courtW')
  // round stair tower
  const oval = (f: F, c: number, z: number) => { const q = (a: number, b: number): XY[] => range(hi ? 10 : 6).map((i) => [c + a * Math.cos((i * Math.PI) / (hi ? 5 : 3)), z + b * Math.sin((i * Math.PI) / (hi ? 5 : 3))]); if (!hi) { poly(win, q(0.55, 0.38).map(([a, b]) => f.P(a, b, 0.07)), f.n); return } f.prism(white, q(0.64, 0.46), 0, 0.14, false); f.prism(win, q(0.48, 0.32), 0.05, 0.21, false) }
  {
    const rows: XY[] = [[5.1, 7.2], [9.1, 11.2], [13, 15.1], [16.9, 19], [20.8, 22.9]], as = [8, 49, 90], n = hi ? 14 : 7
    let z = 0; if (!hi) { drum(white, T, TR, TR, -16, 114, 0, 23.3, n); for (const a of as) for (const [b, t] of rows) { const g = tangent(T, TR * Math.cos(rad(9.5)), a, 0.6); g.block(win, 0, g.w, b, t, 0, 0.12, 'lr') } }
    else for (const [i, [b, t]] of rows.entries()) { const e = i < 4 ? (t + rows[i + 1][0]) / 2 : 23.3; curved(white, T, TR, -20, 118, z, e, as.map((a) => ({ a, h: 9.5, b, t })), 0.24, 10); z = e
      if (hi) for (const a of as) { const o = { a, h: 9.5, b, t }, g = opening(T, TR, o, 0.24), m = g.w / 2; g.block(white, m - 0.07, m + 0.07, b, t, 0, 0.1, 'lr'); g.block(white, 0, g.w, b + 1.35, b + 1.47, 0, 0.12, 'tb'); const s = tangent(T, TR * Math.cos(rad(9.5)), a, m + 0.16); s.block(stone, a === 8 ? 0.35 : 0, s.w, b - 0.26, b - 0.07, -0.12, 0.22) } }
    drum(white, T, TR, TR, -16, 114, 23.3, 25.3, n)
    for (const a of as) oval(tangent(T, TR * Math.cos(rad(7)), a, 0.62), 0.62, 24.15)
    bend(white, T, [[TR, 24.95], [TR + 0.35, 25.2], [TR + 0.35, 25.3]], -40, 138, n, false); bend(dark, T, [[TR + 0.33, 25.28], [TR + 0.5, 25.31], [TR + 0.5, 25.5], [TR - 0.1, 25.52]], -40, 138, n, false)
    drum(white, T, TR, TR, -50, -16, 22, 25.3, 3); drum(white, T, TR, TR, 114, 148, 22, 25.3, 3)
    drum(tile, T, TR + 0.3, 0, -90, 270, 25.5, 28.6, hi ? 24 : 12)
  }
  // north stair tower of the west wing with its porch
  {
    const a: XY = [-15.5, 24.95], b: XY = [-15.8, 29.85], f = face(a, b), w = f.w / 2, rows: XY[] = [[10.5, 12.7], [14.6, 16.8], [18.7, 20.9], [22.6, 24.7]], top = 27.1, c: XY = [-19.4, 29.7], d: XY = [-19.1, 24.85]
    if (!hi) flush(f, white, 0, f.w, 0, top, rows.map(([b, t]) => ({ c: w, w: 1.5, b, t })), 0); else f.grid(white, 0, f.w, 0, top, [[...rows.map(([p, t]) => ({ c: w, w: 1.5, b: p, t, dep: 0.24 }))]]); for (const [p, t] of rows) { bars(f, { c: w, w: 1.5, b: p, t, dep: 0.24 }, 0); sill(f, stone, w, 1.5, p) }
    oval(f, w, 25.85)
    for (const [p, q] of [[d, a], [b, c], [c, d]] as [XY, XY][]) { const g = face(p, q); q4(white, g, 0, g.w, 0, top) }
    mould(white, [a, b, c, d], [[0, 26.75], [0.3, 27], [0.3, 27.1]], true); mould(dark, [a, b, c, d], [[0.28, 27.08], [0.46, 27.1], [0.46, 27.26], [0, 27.28]], true)
    const m: V3 = [(a[0] + c[0]) / 2, (a[1] + c[1]) / 2, 28.9], R = [a, b, c, d].map((p): V3 => [m[0] + (p[0] - m[0]) * 1.12, m[1] + (p[1] - m[1]) * 1.12, 27.25]); R.forEach((p, i) => { const q = R[(i + 1) % 4], g = face([p[0], p[1]], [q[0], q[1]]); poly(tile, [p, q, m], [g.n[0], g.n[1], 1]) })
    f.block(white, f.w - 0.55, f.w + 0.05, 27.3, 28.35, -0.5, 0.3, 'lrtk'); const k = f.P(f.w - 0.25, 0, -0.1); lathe(stone, k[0], k[1], [[0.15, 28.3], [0.32, 28.5], [0.34, 28.75], [0, 29.05]], hi ? 8 : 5)
    // porch
    const s0 = w - 1.75, s1 = w + 1.9, D = 2.3; f.block(white, s0, s1, 0, 7.9, 0, D, 'lr'); if (hi) { f.block(stone, s0 + 0.35, s0 + 0.75, 4.3, 7.4, D, D + 0.14, 'lr'); f.block(stone, s1 - 0.75, s1 - 0.35, 4.3, 7.4, D, D + 0.14, 'lr') }
    f.block(dark, w - 0.62, w + 0.78, 4.4, 7.0, D + 0.02, D + 0.1, 'lrt'); f.block(white, s0 - 0.15, s1 + 0.15, 7.6, 7.9, 0, D + 0.15, 'lrb'); f.block(stone, s0 + 0.3, s1 - 0.3, 0, 4.4, 0, D + 0.9, 'lrt')
    const t0 = f.P(s0 - 0.3, 7.9, D + 0.35), t1 = f.P(s1 + 0.3, 7.9, D + 0.35), u0 = f.P(s0 + 0.9, 9.0, 0), u1 = f.P(s1 - 0.9, 9.0, 0), v0 = f.P(s0 - 0.3, 7.9, 0), v1 = f.P(s1 + 0.3, 7.9, 0); poly(zinc, [t0, t1, u1, u0], [f.n[0], f.n[1], 1]); poly(zinc, [v0, t0, u0], [-f.u[0], -f.u[1], 1]); poly(zinc, [t1, v1, u1], [f.u[0], f.u[1], 1]); poly(zinc, [v0, v1, t1, t0], DN)
  }

  mark('towers')
  // ===== Small things on the roofs =====
  /** An eyebrow window on a slope: middle of its sill, direction down the slope. */
  function eyebrow(x: number, y: number, z: number, n: XY, k: number, w = 2.3, h = 0.85) {
    const u: XY = [-n[1], n[0]], m = hi ? 6 : 3, E = hi ? 0.16 : 0, P = (s: number, b: number, t: number): V3 => [x + u[0] * s + n[0] * t, y + u[1] * s + n[1] * t, z + b], c = (i: number): XY => { const t = (i / m) * 2 - 1; return [(t * w) / 2, h * (0.5 + 0.5 * Math.cos(Math.PI * t))] }
    for (const i of range(m)) { const a = c(i), b = c(i + 1); poly(tile, [P(a[0], a[1], E), P(b[0], b[1], E), P(b[0], b[1], -b[1] / k - 0.05), P(a[0], a[1], -a[1] / k - 0.05)], [0, 0, 1]); if (hi) poly(tile, [P(a[0], a[1] - 0.12, E), P(b[0], b[1] - 0.12, E), P(b[0], b[1], E), P(a[0], a[1], E)], [n[0], n[1], 0]); if (hi) poly(tile, [P(a[0], a[1] - 0.12, E), P(b[0], b[1] - 0.12, E), P(b[0], b[1] - 0.12, 0), P(a[0], a[1] - 0.12, 0)], DN) }
    poly(win, range(m + 1).map((i): V3 => { const a = c(i); return P(a[0], Math.max(0, a[1] - (hi ? 0.06 : 0)), 0) }), [n[0], n[1], 0]); if (hi) for (const s of [-0.45, 0, 0.45]) { const t = h * (0.5 + 0.5 * Math.cos((2 * Math.PI * s) / w)) - 0.08; poly(dark, [P(s - 0.05, 0, 0.07), P(s + 0.05, 0, 0.07), P(s + 0.05, t, 0.07), P(s - 0.05, t, 0.07)], [n[0], n[1], 0]) }
  }
  const sl = (RIDGE - KNICK) / 6.5
  for (const x of [-15.6, -11.0, 14.6, 23.6, 51.5]) eyebrow(x, YS + 0.5 + 0.9, KNICK + 0.9 * sl, [0, -1], sl)
  for (const s of [5.5, 32.6, 37.3]) { const p = fW.P(s, 0, -1.5); eyebrow(p[0], p[1], KNICK + 1.0 * 0.98, nw, 0.98) }
  if (hi) {
    /** A roof light lying on a slope. */
    const light = (x: number, y: number, z: number, n: XY, k: number, w: number, l: number) => { const u: XY = [-n[1], n[0]], L = Math.hypot(1, k), P = (s: number, t: number, d: number): V3 => [x + u[0] * s - (n[0] * t) / L + (n[0] * k * d) / L, y + u[1] * s - (n[1] * t) / L + (n[1] * k * d) / L, z + (t * k) / L + d / L], N: V3 = [n[0] * k, n[1] * k, 1]
      const bx = (p: Part, s0: number, s1: number, t0: number, t1: number, d: number) => { const q = [[s0, t0], [s1, t0], [s1, t1], [s0, t1]] as XY[]; poly(p, q.map(([s, t]) => P(s, t, d)), N); q.forEach((a, i) => { const b = q[(i + 1) % 4]; poly(p, [P(...a, -0.05), P(...b, -0.05), P(...b, d), P(...a, d)], [[-n[0], -n[1], 0], [u[0], u[1], 0], [-n[0], -n[1], 0], [-u[0], -u[1], 0]].map((v, j) => (j === 0 ? [n[0], n[1], 0] : v))[i] as V3) }) }
      bx(dark, -w / 2, w / 2, 0, l, 0.1); poly(win, ([[-w / 2 + 0.1, 0.1], [w / 2 - 0.1, 0.1], [w / 2 - 0.1, l - 0.1], [-w / 2 + 0.1, l - 0.1]] as XY[]).map(([a, b]) => P(a, b, 0.165)), N) }
    const sc = (RIDGE - KNICK) / 7.8, nC: XY = [fV.n[0], fV.n[1]]
    for (const s of [3.2, 5.1, 7.9, 8.9, 11.0, 12.0, 14.3, 15.3, 17.4, 18.4, 22.8]) { const p = fV.P(s, 0, -2.6); light(p[0], p[1], KNICK + 1.35 * 0.83 + 0.14, nC, 0.83, 0.8, 1.0) }
    for (const x of [-4, -1, 2.5, 7, 12, 15.5, 16.8, 19.5, 20.8, 23.5, 24.8]) light(x, YC - 1.25 - 1.4, KNICK + 1.4 * sc, [0, 1], sc, x > 12 ? 1.1 : 0.7, x > 12 ? 1.4 : 0.9)
    tall(stairs)
  }
  /** The steel fire stair in the court: a landing at each storey, flights back and forth between two rows of posts. */
  function stairs() {
    const x0 = 11.2, x1 = 16.9, y0 = YC + 0.05, y1 = YC + 3.3, fl = [7.7, 12.15, 16.55, 20.8, 25.0], rail = (a: V3, b: V3) => { const f = face([a[0], a[1]], [b[0], b[1]]), at = (s: number) => a[2] + ((b[2] - a[2]) * s) / f.w; const tube = (h: number, t: number) => { for (const d of [-0.03, 0.03]) poly(dark, [f.P(0, a[2] + h, d), f.P(f.w, b[2] + h, d), f.P(f.w, b[2] + h + t, d), f.P(0, a[2] + h + t, d)], d > 0 ? f.n : [-f.n[0], -f.n[1], 0]); poly(dark, [f.P(0, a[2] + h + t, -0.03), f.P(f.w, b[2] + h + t, -0.03), f.P(f.w, b[2] + h + t, 0.03), f.P(0, a[2] + h + t, 0.03)], UP); poly(dark, [f.P(0, a[2] + h, -0.03), f.P(f.w, b[2] + h, -0.03), f.P(f.w, b[2] + h, 0.03), f.P(0, a[2] + h, 0.03)], DN) }; tube(1.0, 0.07); const n = Math.max(1, Math.round(f.w / 1.9)); for (const i of range(n + 1)) { const s = Math.min(f.w - 0.03, Math.max(0.03, (f.w * i) / n)); f.block(dark, s - 0.03, s + 0.03, at(s) - 0.05, at(s) + 1.0, -0.03, 0.03, 'lrk') } }
    for (const [x, y] of [[x0, y0 + 1.5], [x1, y0 + 1.5], [x0, y1], [x1, y1]]) box(dark, x - 0.12, x + 0.12, y - 0.12, y + 0.12, 0, 26)
    const slab = (a: number, b: number, c: number, d: number, z: number) => box(dark, a, b, c, d, z - 0.16, z, dark, true)
    fl.forEach((z, i) => {
      slab(x1 - 3.0, x1, y0, y0 + 1.6, z); slab(x1 - 1.2, x1, y0 + 1.6, y1, z); rail([x1, y0, z], [x1, y1, z]); rail([x1 - 3, y0 + 1.6, z], [x1 - 3, y0, z])
      const zp = i ? fl[i - 1] : 3.9, zm = (z + zp) / 2; slab(x0, x0 + 1.2, y0 + 1.6, y1, zm); rail([x0, y1, zm], [x0, y0 + 1.6, zm]); 
      // two flights, each a sloping slab with its own rail
      for (const [za, zb, ya, yb] of [[zm, zp, y0 + 2.45, y1], [zm, z, y0 + 1.6, y0 + 2.4]]) { const a = x0 + 1.2, b = x1 - 1.2, q = (x: number, y: number, h: number): V3 => [x, y, (x === a ? za : zb) + h]
        const t = 0.2; poly(dark, [q(a, ya, 0), q(b, ya, 0), q(b, yb, 0), q(a, yb, 0)], UP); poly(dark, [q(a, ya, -t), q(b, ya, -t), q(b, yb, -t), q(a, yb, -t)], DN); for (const [y, s] of [[ya, -1], [yb, 1]]) poly(dark, [q(a, y, -t), q(b, y, -t), q(b, y, 0), q(a, y, 0)], [0, s, 0]); for (const [x, s] of [[a, -1], [b, 1]]) poly(dark, [q(x, ya, -t), q(x, yb, -t), q(x, yb, 0), q(x, ya, 0)], [s, 0, 0]); rail([b, yb, zb], [a, yb, za]) }
    })
  }
  mark('small')
  // the whole house stands 10 cm higher on walls that still start at y = 0, so that steps and sills clear the map's rounded terrain
  for (const p of layers) for (let k = 1; k < p.pos.length; k += 3) if (p.pos[k] > 0.02) p.pos[k] += 0.1
  return [{ part: stone, material: STONE }, { part: white, material: PLASTER }, { part: tile, material: TILE }, { part: dark, material: DARK }, { part: zinc, material: ZINC }, { part: win, material: GLASS }]
}

if (import.meta.main) await write('leipzig-runde-ecke', 'Museum in der Runden Ecke Leipzig', build)
