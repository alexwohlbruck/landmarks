/**
 * Allen Building, Duke University West Campus, Durham, North Carolina (1954)
 * — original procedural geometry, CC0-1.0, no textures.
 * bun generators/dur-allen-building.ts writes both levels. It also exports the
 * wall, window, gable and battlement kit dur-perkins-library.ts builds with.
 *
 * Frame: x, y, z up, metres, turned to bearing 29.8; the front on the main
 * quad looks to -y. The origin is 36.001167, -78.937477. Heights in the code
 * are above the front lawn, which stands 4.2 m over the lowest ground, off
 * the east end (map terrain, z13, the finest there is here). `elevation` is 0.
 *
 * What makes it read as itself: a long three-storey range of dark Duke stone
 * under steep slate, its tower with four round-cornered turrets and a pale
 * battlement, a limestone oriel over the tower's door, tall gabled fronts
 * between pinnacled buttresses, two-storey limestone bays, and on the west a
 * traceried window over a twin-arched porch.
 *
 * Evidence
 *  - OpenStreetMap (ODbL): way/44108884, the plan and position.
 *  - NC OneMap orthophotos of 2010 to the latest ("NC OneMap terms: free and
 *    unrestricted use"), https://services.nconemap.gov/secure/rest/services/Imagery/Orthoimagery_Latest/ImageServer:
 *    roofs, ridges, the flat-roofed backs, chimneys.
 *  - Duke University Directory of Buildings and Landscapes, 2017 draft
 *    (https://facilities.duke.edu/sites/default/files/Building-Landscape-Directory-Feb-draft-2017-compressed.pdf):
 *    1954, Office of Horace Trumbauer. https://en.wikipedia.org/wiki/Julian_Abele:
 *    designed by Abele, finished after his death in 1950.
 *  - Photos, all by Warren LeMay, 1 September 2019, CC0, Wikimedia Commons
 *    "Allen Building, West Campus, Duke University, Durham, NC (N).jpg",
 *    https://commons.wikimedia.org/wiki/File:Allen_Building,_West_Campus,_Duke_University,_Durham,_NC_(N).jpg:
 *      48960801602 the quad front; 48960622476 the tower and its door;
 *      48960190693 the south-west corner; 48960920932 the west front;
 *      48961147177 the west porch and window
 *
 * Heights: pinhole cameras solved on the plan for the quad front, the tower
 * and both west photos. They give the tower 24.8 to 24.9 over the lawn, the
 * great gables 14.5 to 14.9, the small ones 13.0, chimneys 17.4, storeys an
 * even 3.6 apart, each within about 0.5 m of the others. No published height
 * and no lidar exist to check them.
 * Estimated: everything behind the ridges and east of the tower beyond the
 * first gable, where trees hide the walls: gables and roofs there are from
 * the aerials, their windows repeat the front's. No photo shows the back.
 *
 * Left out: name plaque and lamps (too small), flagpoles (free-standing),
 * carved tracery panels, downpipes. Nothing here is bare metal.
 * Night: windows glow; no night photo of the building was found.
 */
import { Part, type V3 } from './mesh'
import { finish, PALETTE } from './palette'
import { triangulate, type XY } from './chi-aon-center'
import { writeLod } from './clt-stadium-kit'

type P2 = [number, number]
export type Wall = { L: number; P: (s: number, z: number, o?: number) => V3; xy: (s: number, o?: number) => XY; at: (v: number) => number }

/** Duke stone, limestone, slate, a pale roof, glass and a warm finish; `G` is the front ground above the lowest. */
export function gothic(D: boolean, G: number) {
  const stone = new Part(), lime = new Part(), slate = new Part(), flat = new Part(), win = new Part(), warm = new Part()
  /** A wall from a to b with its outside on the right; `at` turns the x (or y) it runs along into metres along it. */
  const wall = (a: XY, b: XY): Wall => {
    const L = Math.hypot(b[0] - a[0], b[1] - a[1]), u: XY = [(b[0] - a[0]) / L, (b[1] - a[1]) / L], i = Math.abs(u[0]) > Math.abs(u[1]) ? 0 : 1
    const xy = (s: number, o = 0): XY => [a[0] + u[0] * s + u[1] * o, a[1] + u[1] * s - u[0] * o]
    return { L, xy, P: (s, z, o = 0) => [...xy(s, o), z + G] as V3, at: (v) => (v - a[i]) / u[i] }
  }
  const quad = (p: Part, w: Wall, s0: number, s1: number, z0: number, z1: number, o = 0) => p.quad(w.P(s0, z0, o), w.P(s1, z0, o), w.P(s1, z1, o), w.P(s0, z1, o))
  /** A flat outline on a wall, counter-clockwise from outside. */
  const poly = (p: Part, w: Wall, r: P2[], o: number) => { for (const [a, b, c] of triangulate(r)) p.tri(w.P(r[a][0], r[a][1], o), w.P(r[b][0], r[b][1], o), w.P(r[c][0], r[c][1], o)) }
  const box = (p: Part, w: Wall, s0: number, s1: number, z0: number, z1: number, o1: number, o: { from?: number; top?: Part | null; bottom?: boolean; ends?: boolean; back?: boolean } = {}) => {
    const f = o.from ?? 0, t = o.top === undefined ? p : o.top
    quad(p, w, s0, s1, z0, z1, o1)
    if (o.ends !== false) { p.quad(w.P(s0, z0, f), w.P(s0, z0, o1), w.P(s0, z1, o1), w.P(s0, z1, f)); p.quad(w.P(s1, z0, o1), w.P(s1, z0, f), w.P(s1, z1, f), w.P(s1, z1, o1)) }
    if (t) t.quad(w.P(s0, z1, o1), w.P(s1, z1, o1), w.P(s1, z1, f), w.P(s0, z1, f))
    if (o.bottom) p.quad(w.P(s0, z0, f), w.P(s1, z0, f), w.P(s1, z0, o1), w.P(s0, z0, o1))
    if (o.back) p.quad(w.P(s1, z0, f), w.P(s0, z0, f), w.P(s0, z1, f), w.P(s1, z1, f))
  }
  /** A string course or coping. */
  const band = (w: Wall, s0: number, s1: number, z: number, h = 0.22, o = 0.12) => D ? box(lime, w, s0, s1, z - h, z, o, { bottom: true, ends: true }) : quad(lime, w, s0, s1, z - h, z, 0.04)
  /** A flat or sloping roof face from its corners, turned to look up. */
  const up = (p: Part, ...r: V3[]) => {
    const v = r.map(([x, y, z]) => [x, y, z + G] as V3)
    let a = 0; for (let i = 0; i < v.length; i++) { const q = v[(i + 1) % v.length]; a += v[i][0] * q[1] - q[0] * v[i][1] }
    if (a < 0) v.reverse()
    for (let i = 1; i + 1 < v.length; i++) p.tri(v[0], v[i], v[i + 1])
  }
  /** An upright block over a counter-clockwise plan. */
  const mass = (r: XY[], z0: number, z1: number, top: Part | null = flat, side = stone) => {
    r.forEach((a, i) => { const w = wall(a, r[(i + 1) % r.length]); quad(side, w, 0, w.L, z0, z1) })
    if (top) for (const t of triangulate(r)) { const [a, b, c] = t.map((i) => [...r[i], z1 + G] as V3); top.tri(a, b, c) }
  }
  const rect = (x0: number, y0: number, x1: number, y1: number): XY[] => [[x0, y0], [x1, y0], [x1, y1], [x0, y1]]
  const bar = (w: Wall, a: P2, b: P2, wd: number, o: number, p = lime) => {
    const ds = b[0] - a[0], dz = b[1] - a[1], l = Math.hypot(ds, dz) || 1, x = (-dz / l) * wd / 2, y = (ds / l) * wd / 2
    p.quad(w.P(a[0] + x, a[1] + y, o), w.P(a[0] - x, a[1] - y, o), w.P(b[0] - x, b[1] - y, o), w.P(b[0] + x, b[1] + y, o))
  }
  /** Lights of a window: glass, then the mullions, a transom and the small arched heads close up. */
  const lights = (w: Wall, s: number, wd: number, z0: number, z1: number, n: number, o: { heads?: boolean; bars?: number[]; off?: number } = {}) => {
    const f = o.off ?? 0; quad(win, w, s - wd / 2, s + wd / 2, z0, z1, f + 0.05)
    if (!D) return
    const l = wd / n
    for (let i = 1; i < n; i++) quad(lime, w, s - wd / 2 + l * i - 0.08, s - wd / 2 + l * i + 0.08, z0, z1, f + 0.09)
    for (const z of o.bars ?? []) quad(lime, w, s - wd / 2, s + wd / 2, z - 0.07, z + 0.07, f + 0.1)
    if (o.heads) for (let i = 0; i < n; i++) { const a = s - wd / 2 + l * i, b = a + l, h = l * 0.5; for (const [x, y] of [[a, a + l * 0.42], [b, b - l * 0.42]]) x < y ? lime.tri(w.P(x, z1 - h, f + 0.08), w.P(y, z1, f + 0.08), w.P(x, z1, f + 0.08)) : lime.tri(w.P(x, z1 - h, f + 0.08), w.P(x, z1, f + 0.08), w.P(y, z1, f + 0.08)) }
  }
  /** A square-headed window in its limestone frame. */
  const sq = (w: Wall, s: number, wd: number, z0: number, z1: number, n: number, o: { heads?: boolean; bars?: number[]; hood?: boolean } = {}) => {
    quad(lime, w, s - wd / 2 - 0.26, s + wd / 2 + 0.26, z0 - 0.2, z1 + 0.24, 0.035)
    if (D && o.hood !== false) box(lime, w, s - wd / 2 - 0.36, s + wd / 2 + 0.36, z1 + 0.22, z1 + 0.36, 0.16, { bottom: true })
    lights(w, s, wd, z0, z1, n, { ...o, off: 0.035 })
  }
  /** The pointed head of an opening from its right springer to its left. */
  const head = (c: number, wd: number, zs: number, h: number, seg = D ? 5 : 2): P2[] => {
    if (h < wd * 0.45) { // a low four-centred arch
      const q: P2[] = seg > 2 ? [[1, 0], [0.97, 0.3], [0.87, 0.56], [0.66, 0.77], [0.34, 0.91], [0, 1]] : [[1, 0], [0.87, 0.56], [0, 1]]
      return [...q.map(([x, y]): P2 => [c + (x * wd) / 2, zs + y * h]), ...q.slice(0, -1).reverse().map(([x, y]): P2 => [c - (x * wd) / 2, zs + y * h])]
    }
    const r = (h * h + (wd / 2) ** 2) / wd, t = Math.asin(Math.min(1, h / r)), t1 = r > wd / 2 ? t : Math.PI - t, out: P2[] = []
    for (let i = 0; i <= seg; i++) out.push([c + wd / 2 - r + r * Math.cos((t1 * i) / seg), zs + r * Math.sin((t1 * i) / seg)])
    for (let i = seg - 1; i >= 0; i--) out.push([c - wd / 2 + r - r * Math.cos((t1 * i) / seg), zs + r * Math.sin((t1 * i) / seg)])
    return out
  }
  const arch = (c: number, wd: number, z0: number, zs: number, za: number, seg?: number): P2[] => [[c - wd / 2, z0], [c + wd / 2, z0], ...head(c, wd, zs, za - zs, seg)]
  /** A pointed window with its tracery; `f` is the frame's width, `foot` lets the frame run down as a panel. */
  const point = (w: Wall, s: number, wd: number, z0: number, zs: number, za: number, n: number, o: { f?: number; foot?: number; p?: Part; off?: number; plain?: boolean } = {}) => {
    const f = o.f ?? 0.4, b = o.off ?? 0, foot = o.foot ?? z0 - 0.25, inn = arch(s, wd, z0, zs, za), out = arch(s, wd + 2 * f, foot, zs, za + f * 1.2)
    if (D) {
      // a real frame, proud of the wall, with its reveal
      const a = inn, c = out, m = a.length, pf = b + 0.2
      for (let i = 0; i < m; i++) { const j = (i + 1) % m
        lime.quad(w.P(...c[i], pf), w.P(...c[j], pf), w.P(...a[j], pf), w.P(...a[i], pf)); lime.quad(w.P(...a[i], pf), w.P(...a[j], pf), w.P(...a[j], b + 0.04), w.P(...a[i], b + 0.04))
        lime.quad(w.P(...c[j], pf), w.P(...c[i], pf), w.P(...c[i], b), w.P(...c[j], b)) }
      poly(o.p ?? win, w, inn, b + 0.05)
    } else { poly(lime, w, out, b + 0.03); poly(o.p ?? win, w, inn, b + 0.07) }
    if (o.plain || (!D && wd < 2.4)) return
    const y = b + (D ? 0.09 : 0.1), bw = D ? 0.12 : 0.2, l = wd / n, h = za - zs, k = D ? 1 : Math.max(1, Math.round(n / 3))
    for (let i = k; i < n; i += k) bar(w, [s - wd / 2 + l * i, z0], [s - wd / 2 + l * i, zs + (n > 2 && !D ? h * 0.45 : 0)], bw, y)
    if (!D) return
    for (let i = 0; i < n; i++) { const a = s - wd / 2 + l * i; for (const q of [a, a + l]) bar(w, [q, zs - l * 0.15], [a + l / 2, zs + l * 0.4], 0.09, y) }
    // bars that cross in the head, as the real tracery does
    for (let i = 1; i < n; i++) for (const d of [-1, 1]) {
      const x0 = -wd / 2 + l * i, r = (h * h + (wd / 2) ** 2) / wd; let t = 1
      // follow a straight chord until it meets the arch
      for (t = 0.1; t < 1; t += 0.05) { const x = x0 + d * l * 1.1 * t, lim = r > 0 ? Math.sqrt(Math.max(0, r * r - (Math.abs(x) + r - wd / 2) ** 2)) : 0; if (h * 0.95 * t > lim - 0.14) break }
      t -= 0.05; if (t > 0.2) bar(w, [s + x0, zs], [s + x0 + d * l * 1.1 * t, zs + h * 0.95 * t], 0.09, y)
    }
  }
  /**
   * A gabled front rising over the eaves: the wall from zb, kneelers at zk, apex za,
   * and its roof running back into a main roof that rises at `k` from (o = 0, ze).
   */
  const gable = (w: Wall, s0: number, s1: number, zb: number, zk: number, za: number, ze: number, k: number, o: { run?: number; off?: number; roof?: Part; finial?: boolean } = {}) => {
    const m = (s0 + s1) / 2, f = o.off ?? 0, ra = o.run ?? (za - ze) / k, rk = o.run ?? Math.max(0, (zk - ze) / k), r = o.roof ?? slate, t = D ? 0.12 : 0
    if (f > 0) { for (const [s, q] of [[s0, 1], [s1, -1]]) { const a = w.P(s, zb, 0), b = w.P(s, zb, f), c = w.P(s, zk, f), d = w.P(s, zk, -rk), e = w.P(s, zb, -rk); void e; q > 0 ? stone.quad(a, b, c, w.P(s, zk, 0)) : stone.quad(b, a, w.P(s, zk, 0), c); void d } }
    quad(stone, w, s0, s1, zb, zk, f); stone.tri(w.P(s0, zk, f), w.P(s1, zk, f), w.P(m, za, f))
    if (zk > ze + 0.05 && !o.run) { stone.tri(w.P(s0, ze, 0), w.P(s0, zk, 0), w.P(s0, zk, -rk)); stone.tri(w.P(s1, zk, 0), w.P(s1, ze, 0), w.P(s1, zk, -rk)) }
    r.quad(w.P(s0, zk, f), w.P(m, za, f), w.P(m, za, -ra), w.P(s0, zk, -rk)); r.quad(w.P(m, za, f), w.P(s1, zk, f), w.P(s1, zk, -rk), w.P(m, za, -ra))
    // a roof of fixed length stands above what is behind it: close its back
    if (o.run) stone.tri(w.P(s1, zk, -ra), w.P(s0, zk, -ra), w.P(m, za, -ra))
    // the limestone coping up the rakes
    const c = D ? 0.2 : 0.3, sl = Math.hypot(m - s0, za - zk), nx = (za - zk) / sl, nz = (m - s0) / sl
    for (const d of [-1, 1]) {
      const e = d < 0 ? s0 : s1, lo: P2 = [e - d * nx * c, zk - nz * c + 0.02], hi: P2 = [m, za - c / nz], ou: P2 = [e + d * 0.12, zk + (D ? 0.02 : 0)], tp: P2 = [m, za + (D ? 0.14 : 0)]
      const q = [lo, ou, tp, hi].map(([s, z]) => w.P(s, z, f + 0.1)) as V3[]
      d > 0 ? lime.quad(q[0], q[1], q[2], q[3]) : lime.quad(q[1], q[0], q[3], q[2])
      if (D) { const a = w.P(ou[0], ou[1], f + 0.1), b = w.P(tp[0], tp[1], f + 0.1), g = w.P(tp[0], tp[1], f - 0.35), h = w.P(ou[0], ou[1], f - 0.35); d > 0 ? lime.quad(a, h, g, b) : lime.quad(h, a, b, g)
        const b2 = [w.P(ou[0], ou[1] - 0.14, f - 0.35), w.P(tp[0], tp[1] - 0.14, f - 0.35)]; d > 0 ? lime.quad(h, b2[0], b2[1], g) : lime.quad(b2[0], h, g, b2[1]) }
    }
    void t
    if (D && o.finial) { box(lime, w, m - 0.11, m + 0.11, za - 0.1, za + 0.5, f + 0.02, { from: f - 0.2, back: true }); ball(...w.xy(m, f - 0.09), za + 0.68, 0.22) }
  }
  const ball = (x: number, y: number, z: number, r: number) => { const c = (a: number, h: number): V3 => [x + r * Math.cos(a) * h, y + r * Math.sin(a) * h, z + G]; for (let i = 0; i < 6; i++) { const a = (i * Math.PI) / 3, b = a + Math.PI / 3; lime.tri(c(a, 1), c(b, 1), [x, y, z + r + G]); lime.tri(c(b, 1), c(a, 1), [x, y, z - r + G]) } }
  /** A bay or oriel of limestone with canted sides; `foot` below z0 is its corbel. */
  const bay = (w: Wall, s: number, wt: number, wf: number, p: number, z0: number, z1: number, rows: P2[], n: number, o: { foot?: number; battle?: boolean; body?: Part; heads?: boolean; base?: number } = {}) => {
    const c: XY[] = [w.xy(s - wt / 2), w.xy(s - wf / 2, p), w.xy(s + wf / 2, p), w.xy(s + wt / 2)], b = o.body ?? lime
    for (let i = 0; i < 3; i++) {
      const v = wall(c[i], c[i + 1]), front = i === 1
      quad(b, v, 0, v.L, o.base ?? z0, z1); if (o.base !== undefined) quad(stone, v, 0, v.L, z0, o.base)
      for (const [a, e] of rows) if (front) lights(v, v.L / 2, v.L - 0.5, a, e, n, { heads: o.heads ?? true }); else if (v.L > 0.7) lights(v, v.L / 2, v.L - 0.4, a, e, 1)
      if (D && front) for (let k = 0; k <= 2; k += n % 2 ? 2 : 1) { const x = (v.L * k) / 2; box(b, v, Math.max(0, x - 0.11), Math.min(v.L, x + 0.11), o.base ?? z0, z1, 0.14, { top: b }) }
      if (o.battle) band(v, 0, v.L, z1 + 0.12, 0.2, 0.1)
    }
    up(b, [...c[0], z1], [...c[1], z1], [...c[2], z1], [...c[3], z1])
    if (o.foot) {
      const g: XY[] = [w.xy(s - wt / 2 + 0.2), w.xy(s - wf / 2 + 0.3, 0.05), w.xy(s + wf / 2 - 0.3, 0.05), w.xy(s + wt / 2 - 0.2)], v = (q: XY, z: number): V3 => [...q, z + G] as V3
      for (let i = 0; i < 3; i++) lime.quad(v(g[i], z0 - o.foot), v(g[i + 1], z0 - o.foot), v(c[i + 1], z0), v(c[i], z0))
    }
  }
  /** A stepped buttress under a limestone gablet. */
  const buttress = (w: Wall, s: number, hw: number, z0: number, stages: P2[], cap = 0.9, end = 0) => {
    const st = D ? stages : [stages[stages.length - 1]]; let z = z0
    if (!D) st[0] = [st[0][0], stages[0][1]]
    st.forEach(([z1, d], i) => {
      box(stone, w, s - hw, s + hw, z, z1, d, { top: null, from: Math.min(0, end) })
      const nx = st[i + 1]?.[1] ?? end, a = w.P(s - hw, z1, d + 0.05), b = w.P(s + hw, z1, d + 0.05), t = w.P(s, z1 + cap, d + 0.05)
      if (!D) { const e0 = w.P(s - hw, z1 + cap, nx), e1 = w.P(s + hw, z1 + cap, nx); lime.quad(a, b, e1, e0); stone.tri(b, w.P(s + hw, z1, nx), e1); stone.tri(w.P(s - hw, z1, nx), a, e0); z = z1; return }
      lime.tri(a, b, t); lime.quad(b, w.P(s + hw, z1, nx), w.P(s, z1 + cap, nx), t); lime.quad(w.P(s - hw, z1, nx), a, t, w.P(s, z1 + cap, nx))
      z = z1
    })
  }
  /** A square limestone shaft under a spirelet. */
  const pin = (x: number, y: number, r: number, z0: number, z1: number, tip: number, side = lime) => {
    mass(rect(x - r, y - r, x + r, y + r), z0, z1, null, side); const e = r + (D ? 0.08 : 0), c = rect(x - e, y - e, x + e, y + e)
    c.forEach((a, i) => { const b = c[(i + 1) % 4]; lime.tri([...a, z1 + G] as V3, [...b, z1 + G] as V3, [x, y, tip + G]) })
  }
  /** Merlons along a wall's top, `t` thick, `n` of them, on a parapet that reaches z. */
  const merlons = (w: Wall, s0: number, s1: number, z: number, h: number, n: number, t = 0.45, side = stone, gap = 0.42) => {
    const st = (s1 - s0 + gap) / n
    for (let i = 0; i < n; i++) { const a = s0 + st * i; box(side, w, a, a + st - gap, z, z + h, 0, { from: -t, top: lime, back: true }) }
  }
  /** A parapet wall standing over a roof: outside face, back and coping. */
  const parapet = (w: Wall, s0: number, s1: number, z0: number, z1: number, t = 0.45, side = stone) => {
    quad(side, w, s0, s1, z0, z1); side.quad(w.P(s1, z0, -t), w.P(s0, z0, -t), w.P(s0, z1, -t), w.P(s1, z1, -t)); lime.quad(w.P(s0, z1, 0), w.P(s1, z1, 0), w.P(s1, z1, -t), w.P(s0, z1, -t))
  }
  /** An octagonal corner turret, solid to its battlemented top. */
  const turret = (x: number, y: number, r: number, z0: number, z1: number, o: { sides?: number; bands?: number[]; merlon?: number } = {}) => {
    const n = o.sides ?? 8, k = r / Math.cos(Math.PI / n), c: XY[] = Array.from({ length: n }, (_, i) => [x + k * Math.cos(((i + 0.5) * 2 * Math.PI) / n), y + k * Math.sin(((i + 0.5) * 2 * Math.PI) / n)]), h = o.merlon ?? 0.6
    mass(c, z0, z1, flat)
    c.forEach((a, i) => {
      const w = wall(a, c[(i + 1) % n]), g = D ? 0.16 : 0.2
      if (!h) band(w, 0, w.L, z1, 0.3, 0.08); else if (D || i % 2 === 0) box(stone, w, g, w.L - g, z1, z1 + h, 0, { from: -0.4, top: lime, back: true })
      for (const z of D ? o.bands ?? [] : (o.bands ?? []).slice(0, 1)) band(w, 0, w.L, z, 0.25)
    })
  }
  const door = (w: Wall, s: number, wd: number, zs: number, za: number, z0: number, o: { f?: number; leaf?: number; fan?: Part; bars?: boolean } = {}) => {
    const lf = o.leaf ?? zs
    point(w, s, wd, z0, zs, za, 2, { f: o.f ?? 0.55, foot: z0, p: o.fan ?? win, plain: true })
    const y = D ? 0.08 : 0.1; quad(warm, w, s - wd / 2 + 0.02, s + wd / 2 - 0.02, z0, lf, y)
    if (D) { quad(lime, w, s - 0.04, s + 0.04, z0, lf, y + 0.03); for (const d of [-1, 1]) quad(win, w, s + d * wd * 0.25 - wd * 0.15, s + d * wd * 0.25 + wd * 0.15, z0 + 1.0, lf - 0.25, y + 0.03); if (o.bars !== false) for (const a of [-0.25, 0, 0.25]) bar(w, [s + a * wd, zs], [s + a * wd * 0.5, zs + (za - zs) * 0.82], 0.09, y + 0.03, o.fan === undefined ? lime : warm) }
  }
  /** A stone chimney stack with its shafts. */
  const stack = (x: number, y: number, dx: number, dy: number, z0: number, zs: number, top: number, n: number, shaft: Part, along: 0 | 1) => {
    mass(rect(x - dx / 2, y - dy / 2, x + dx / 2, y + dy / 2), z0, zs, lime)
    const l = along ? dy : dx, r = Math.min(0.42, (along ? dx : dy) * 0.4)
    const one = (a: number, hw: number) => { const c: XY = along ? [x, y + a] : [x + a, y]; const s = along ? rect(c[0] - r, c[1] - hw, c[0] + r, c[1] + hw) : rect(c[0] - hw, c[1] - r, c[0] + hw, c[1] + r); mass(s, zs, top - 0.35, null, shaft); const e = 0.12, q = along ? rect(c[0] - r - e, c[1] - hw - e, c[0] + r + e, c[1] + hw + e) : rect(c[0] - hw - e, c[1] - r - e, c[0] + hw + e, c[1] + r + e); mass(q, top - 0.35, top, shaft === lime ? lime : flat, shaft); if (D) { const [a, b, c, d] = q.map((v) => [...v, top - 0.35 + G] as V3); shaft.quad(d, c, b, a) } }
    if (!D) one(0, l / 2 - 0.1); else for (let i = 0; i < n; i++) one(-l / 2 + (l / n) * (i + 0.5), l / n / 2 - 0.13)
  }
  /** A small lead-cheeked dormer on a roof that rises at k from (0, ze). */
  const dormer = (w: Wall, s: number, wd: number, z0: number, z1: number, ze: number, k: number, n: number) => {
    const o0 = 0.25, h = wd / 2 + 0.18, b = (z: number) => -(z - ze) / k
    quad(slate, w, s - h, s + h, z0, z1 + 0.2, -o0); lights(w, s, wd, z0 + 0.12, z1, n, { off: -o0 })
    slate.tri(w.P(s - h, z0, -o0), w.P(s - h, z1 + 0.2, -o0), w.P(s - h, z1 + 0.2, b(z1 + 0.2))); slate.tri(w.P(s + h, z1 + 0.2, -o0), w.P(s + h, z0, -o0), w.P(s + h, z1 + 0.2, b(z1 + 0.2)))
    slate.quad(w.P(s - h, z1 + 0.2, -o0), w.P(s + h, z1 + 0.2, -o0), w.P(s + h, z1 + 0.7, b(z1 + 0.7)), w.P(s - h, z1 + 0.7, b(z1 + 0.7)))
    for (const [d, q] of [[-h, 1], [h, -1]]) { const a = w.P(s + d, z1 + 0.2, -o0), c = w.P(s + d, z1 + 0.7, b(z1 + 0.7)), e = w.P(s + d, z1 + 0.2, b(z1 + 0.2)); q > 0 ? slate.tri(a, c, e) : slate.tri(c, a, e) }
  }
  return { G, D, stone, lime, slate, flat, win, warm, wall, quad, poly, box, band, up, mass, rect, bar, lights, sq, head, arch, point, gable, ball, bay, buttress, pin, merlons, parapet, turret, door, stack, dormer }
}

export const DUKE = { stone: finish('duke-stone', 0xac9f89), lime: finish('limestone', 0xe9dfc9), slate: finish('duke-slate', 0x8f8a80) }

// The front lawn stands 4.2 m over the lowest ground, at the east end.
const G = 4.2
/** The three storeys of windows, the eaves, the ridge. */
const F1: P2 = [0.95, 2.85], F2: P2 = [4.5, 6.4], F3: P2 = [8.2, 9.9], EV = 8.0, RZ = 14.1

async function build(D: boolean) {
  const k = gothic(D, G), { stone, lime, slate, flat, win, warm, wall, quad, box, band, up, mass, rect, sq, point, gable, bay, buttress, pin, merlons, parapet, turret, door, stack, dormer } = k
  const plinth = (w: Wall, s0 = 0, s1 = w.L, z = 0.7) => { if (D) band(w, s0, s1, z, 0.2, 0.16) }
  const S = (x0: number, x1: number, y: number) => wall([x0, y], [x1, y]), N = (x0: number, x1: number, y: number) => wall([x1, y], [x0, y])
  const E = (y0: number, y1: number, x: number) => wall([x, y0], [x, y1]), W = (y0: number, y1: number, x: number) => wall([x, y1], [x, y0])
  const B = -G

  // ---- the front range on the quad, x -41.4 to 7.3, its ridge at y = -7.3
  const X0 = -41.4, X1 = 7.4, Y = -13, RY = -7.3, K = (RZ - EV) / (RY - Y), BK = -4.8, BZ = 10.8
  const front = S(X0, X1, Y)
  quad(stone, front, front.at(-36.6), front.L, B, EV); plinth(front, front.at(-28), front.at(-2))
  up(slate, [X0, Y, EV], [X1, Y, EV], [X1, RY, RZ], [X0, RY, RZ]); up(slate, [X0, RY, RZ], [X1, RY, RZ], [X1, BK, BZ], [X0, BK, BZ])
  k.poly(stone, E(Y, BK, X1), [[0, B], [BK - Y, B], [BK - Y, BZ], [RY - Y, RZ], [0, EV]], 0); k.poly(stone, W(Y, BK, X0), [[0, B], [BK - Y, B], [BK - Y, EV], [BK - RY, RZ], [0, BZ]], 0)
  if (D) band(front, front.at(-28), front.at(-2), EV, 0.2, 0.18)
  const f = (x: number) => front.at(x)
  // small wall gables, each over its windows
  for (const [c, h, wd, n] of [[-23, 2.45, 2.8, 4], [-15.4, 1.95, 1.9, 3], [-8, 2.2, 2.6, 4]] as number[][]) {
    gable(front, f(c - h), f(c + h), EV, 10.1, 13.1, EV, K); sq(front, f(c), wd, ...F3, n); sq(front, f(c), wd, ...F2, n); sq(front, f(c), wd + 0.2, ...F1, n)
  }
  // two-storey bays of limestone between them, under a battlement
  for (const c of [-18.9, -11.8]) { bay(front, f(c), 3.1, 2.1, 0.75, B, 7.7, [F1, F2], 3, { battle: true, base: 0.6 }); }
  for (const c of [-26.8, -3.9]) { sq(front, f(c), 1.7, ...F1, 3); sq(front, f(c), 1.7, ...F2, 3); dormer(front, f(c), 1.7, 8.2, 9.6, EV, K, 3) }

  /** The tall gabled fronts either end: a two-storey limestone bay between pinnacled buttresses. */
  const great = (w: Wall, c: number, hw: number, oriel: boolean, run: number) => {
    const a = c - hw, b = c + hw
    for (const [s, d] of [[a, -1], [b, 1]]) { const r = w.xy(s, 0), q = w.xy(s, -run); quad(stone, d < 0 ? wall(q, r) : wall(r, q), 0, run, B, 11.9) }
    quad(stone, wall(w.xy(b, -run), w.xy(a, -run)), 0, b - a, EV, 11.9)
    quad(stone, w, a, b, B, 11.9); gable(w, a, b, 11.9, 11.9, 14.9, 11.9, 1, { run }); plinth(w, a, b)
    if (D) { quad(lime, w, c - 0.3, c + 0.3, 11.9, 13.1, 0.05); quad(win, w, c - 0.12, c + 0.12, 12.05, 12.95, 0.09); band(w, a, b, 7.5, 0.18, 0.1) }
    for (const s of [a - 0.25, b + 0.25]) { buttress(w, s, 0.6, B, [[4.2, 0.95], [8.4, 0.75]], 0.7); const [x, y] = w.xy(s, 0.2); pin(x, y, 0.42, 8.4, 12.3, 13.2) }
    if (oriel) { bay(w, c, 5, 3.4, 0.9, B, 7.7, [[0.95, 3.1], [4.6, 6.7]], 4, { base: 0.6 }); quad(lime, w, c - 2.1, c + 2.1, 7.7, 8.2, 0.05); sq(w, c, 3.2, 8.3, 9.9, 4) }
    else { sq(w, c, 5.2, ...F1, 6, { heads: true }); sq(w, c, 4.6, ...F2, 6); sq(w, c, 3.4, ...F3, 5) }
  }
  const FY = -14.8
  great(S(-36.6, -28.2, FY), 4.2, 3.75, true, -FY + RY)
  great(S(-1.8, 7.0, FY), 4.4, 3.75, true, -FY + RY)
  // the south-west corner: the range's own west gable
  const we = W(-11.9, -2.7, X0 - 0.1)
  great(we, we.L / 2, 4.25, false, 8)
  { const w = S(X0, -36.6, Y); quad(stone, w, 0, w.L, B, EV); for (const r of [F1, F2]) sq(w, 2.7, 1.9, ...r, 3); gable(w, 1.4, 4, EV, 9.6, 11, EV, K); lights3(w, 2.7) ; plinth(w) }
  function lights3(w: Wall, s: number) { sq(w, s, 1.4, 8.3, 9.6, 2) }
  { const w = N(X0, -34, -2.9); quad(stone, w, 0, w.L, B, 11.9) }
  // the back of the range: a flat roof over a plain court wall
  { const x0 = -25.6, x1 = 3.2, y1 = 2.2, w = N(x0, x1, y1); mass([[x0, BK - 0.5], [X1, BK - 0.5], [X1, y1], [x0, y1]], B, 10.8); parapet(w, 0, w.L, 10.8, 11.3)
    for (let i = 0; i < 6; i++) for (const r of [F1, F2, F3]) sq(w, 3.2 + i * 4.5, D ? 1.9 : 2.2, ...r, 3, { hood: false })
    mass(rect(-17, -1.4, -8, 1), 10.8, 12.6); mass(rect(-24.5, -3.6, -19, 0.8), 10.8, 11.8) }

  // ---- the west wing: slates to the west, a flat ridge, slates to the east
  const WX = -39.4, WK = (13.6 - EV) / 5.2, w = W(-3.7, 15, WX), v = (y: number) => w.at(y)
  quad(stone, w, 0, w.L, B, EV); plinth(w); if (D) band(w, 0, v(2.6), EV, 0.2, 0.18)
  up(slate, [WX, -5, EV], [WX, 15, EV], [-34.2, 15, 13.6], [-34.2, -5, 13.6]); up(flat, [-34.2, RY + 0.2, 13.6], [-34.2, 15, 13.6], [-28.6, 15, 13.6], [-28.6, RY + 0.2, 13.6]); k.poly(stone, N(-34.2, -25.4, 15), [[0, 9], [8.8, 9], [8.8, 13.6], [3.2, 13.6], [0, 10.4]], 0)
  up(slate, [-28.6, RY, 13.6], [-28.6, 15, 13.6], [-25.4, 15, 10.4], [-25.4, RY, 10.4]); up(flat, [-25.4, -5, 10.4], [-25.4, 15, 10.4], [-23, 15, 10.4], [-23, -5, 10.4])
  { const n = N(WX, -34, 15); quad(stone, n, 0, n.L, B, EV); k.poly(stone, n, [[0, EV], [n.L, EV], [0.2, 13.8], [0, 13.8]], 0); for (const r of [F1, F2]) sq(n, 2.6, 2, ...r, 3); if (D) k.bar(n, [n.L, EV], [0.2, 13.8], 0.35, 0.06)
    const e = E(-5, 15, -23); quad(stone, e, 0, e.L, B, 10.4); for (const y of [4.6]) for (const r of [F1, F2, F3]) sq(e, e.at(y), 1.9, ...r, 3, { hood: false }) }
  // the entrance gable: the traceried window over the twin-arched porch
  { const c = v(-0.7), h = 3
    gable(w, c - h, c + h, EV, 10.2, 12.6, EV, WK)
    quad(lime, w, c - 1.95, c + 1.95, 4.1, 6.4, 0.04); point(w, c, 2.9, 6.55, 8.15, 9.95, 4, { f: 0.42 }); k.lights(w, c, 2.9, 4.4, 5.35, 4, { off: 0.04, heads: true })
    box(lime, w, c - 2.55, c + 2.55, 0, 4.15, 0.5); if (D) band({ ...w, P: (s, z, o = 0) => w.P(s, z, o + 0.5) }, c - 2.6, c + 2.6, 4.3, 0.25, 0.1)
    const pw: Wall = { ...w, P: (s, z, o = 0) => w.P(s, z, o + 0.5) }
    for (const d of [-1.12, 1.12]) { door(pw, c + d, 1.7, 1.75, 2.75, 0, { f: 0.22, leaf: 1.75, bars: false }) }
    for (const d of [-2.85, 2.85]) { buttress(w, c + d, 0.35, B, [[3.2, 0.8]], 0.5); if (D) { const [x, y] = w.xy(c + d, 0.45); pin(x, y, 0.2, 3.4, 5.3, 6.6) } }
  }
  for (const y of [3.5, 6]) { dormer(w, v(y), 1.3, 8.2, 9.6, EV, WK, 2) }
  for (const [y, wd, n] of [[3.5, 2.6, 3], [6, 1.6, 2]] as number[][]) { sq(w, v(y), wd - 0.3, ...F1, n); sq(w, v(y), wd - 0.3, ...F2, n) }
  { const c = v(9.2); gable(w, c - 2, c + 2, EV, 9.9, 12.5, EV, WK); sq(w, c, 2, ...F3, 3); bay(w, c, 3.3, 2.2, 0.75, B, 7.7, [F1, [4.6, 6.9]], 3, { battle: true, base: 0.6 }) }
  for (const r of [F1, F2]) sq(w, v(13), 1.9, ...r, 3)
  // the north block: a gable to the north
  { const x0 = -34, x1 = -23, n = N(x0, x1, 19), m = n.L / 2
    for (const s of [E(14, 19, x1), W(14.9, 19, x0)]) { quad(stone, s, 0, s.L, B, 9.6); for (const r of [F1, F2]) sq(s, s.L / 2, 1.8, ...r, 2) }
    quad(stone, n, 0, n.L, B, 9.6); gable(n, 0, n.L, 9.6, 9.6, 14.6, 9.6, 1, { run: 5 })
    for (const s of [m - 2.4, m + 2.4]) for (const r of [F1, F2]) sq(n, s, 2, ...r, 3); sq(n, m, 2.8, ...F3, 4) }
  { const x0 = -23, x1 = -16.9, y0 = 8.9, y1 = 16.5, z = 7.6; mass(rect(x0, y0, x1, y1), B, z); for (const q of [S(x0, x1, y0), E(y0, y1, x1), N(x0, x1, y1)]) { parapet(q, 0, q.L, z, z + 0.5); for (const r of [F1, F2]) sq(q, q.L / 2, 2.4, ...r, 3) } }

  // ---- the tower, 24.9 m over the lawn
  { const x0 = 7.4, x1 = 15.5, y0 = -11, y1 = -2.7, T = 24.9, fl = 22.4, r = 1.45
    mass(rect(x0 + 0.5, y0 + 0.35, x1 - 0.5, y1 - 0.35), B, fl)
    for (const [x, y] of [[x0 + r, y0 + r], [x1 - r, y0 + r], [x1 - r, y1 - r], [x0 + r, y1 - r]]) turret(x, y, r, B, T, { bands: D ? [22.5, 18.5, 12.5] : [22.5], merlon: 0 })
    for (const s of [S(x0, x1, y0 + 0.35), E(y0, y1, x1 - 0.5), N(x0, x1, y1 - 0.35), W(y0, y1, x0 + 0.5)]) {
      const a = 2.7, b = s.L - 2.7, m = s.L / 2
      parapet(s, a, b, fl, 23.5, 0.4, lime); merlons(s, a, b, 23.5, 0.85, 3, 0.4, lime, 0.4); band(s, a, b, 22.5, 0.25)
      if (D) { band(s, a, b, 18.5); band(s, a, b, 12.5); k.poly(lime, s, [[m, 19.6], [m + 0.75, 20.3], [m, 21], [m - 0.75, 20.3]], 0.06); k.poly(win, s, [[m, 19.95], [m + 0.36, 20.3], [m, 20.65], [m - 0.36, 20.3]], 0.1) }
      sq(s, m, 2.2, 16.4, 18.1, 3, { heads: true })
    }
    // the oriel over the door, three storeys up the south face
    const s = S(x0, x1, y0 + 0.35), m = s.L / 2
    bay(s, m, 3.5, 2.1, 0.95, 9, 15.9, [[9.6, 11.7], [13.1, 15]], 2, { foot: 1.1, battle: true }); sq(s, m, 3.4, 4.75, 6.5, 4, { heads: true })
    door(s, m, 2.1, 2.7, 3.75, 0, { f: 0.62, leaf: 2.65 })
    for (const d of [-2.35, 2.35]) sq(s, m + d, 0.45, 0.9, 2.3, 1, { hood: false })
    // stepped corner buttresses with gablets, and the steps
    for (const q of [S(x0, x1, y0), E(y0, y1, x1), W(y0, y1, x0)]) for (const d of [0.55, q.L - 0.55]) buttress(q, d, 0.5, B, [[7.2, 0.75], [11.6, 0.5], [17.6, 0.3]], 0.9, -1)
    const n = D ? 6 : 3; for (let i = 0; i < n; i++) box(lime, s, m - 2, m + 2, B, -(0.75 * i) / n, 0.9 + ((i + 1) * 2.4) / n, { from: 0.9 + (i * 2.4) / n - (i ? 0 : 0.9) })
    for (const d of [-2.3, 2.3]) box(lime, s, m + d - 0.3, m + d + 0.3, B, -0.1, 3.2)
  }

  // ---- the east range, where the ground falls away: a basement storey shows
  { const x0 = 15, x1 = 34.4, y0 = -3.1, ry = 2.4, y1 = 4.8, kE = (RZ - EV) / (ry - y0), s = S(x0, x1, y0), e = (x: number) => s.at(x)
    quad(stone, s, 0, s.L, B, EV); up(slate, [8, y0, EV], [x1 + 4, y0, EV], [x1 + 4, ry, RZ], [8, ry, RZ]); up(slate, [8, ry, RZ], [x1 + 4, ry, RZ], [x1 + 4, y1, 10.8], [8, y1, 10.8])
    k.poly(stone, W(y0, y1, 8), [[0, EV], [y1 - y0, EV], [y1 - ry, RZ], [0, 10.8]], 0)
    if (D) band(s, 0.6, s.L, EV, 0.2, 0.18)
    for (const c of [20.5, 28.3]) { gable(s, e(c - 2.1), e(c + 2.1), EV, 10.1, 13, EV, kE); sq(s, e(c), 2.4, ...F3, 4); bay(s, e(c), 3.2, 2.2, 0.75, -0.3, 7.7, [F1, F2], 3, { foot: 0.8, battle: true }) }
    dormer(s, e(24.4), 1.7, 8.2, 9.6, EV, kE, 3)
    for (const c of [17, 24.4, 32]) for (const r of [F1, F2]) sq(s, e(c), 1.8, ...r, 3)
    for (const c of [20.5, 24.4, 28.3, 32]) sq(s, e(c), 1.7, -2.4, -1.1, 3)
    // the flat-roofed back
    const b0 = 3.2, b1 = 35, n = N(b0, b1, 10.9), q = W(2, 10.9, b0)
    mass([[b0, 1.5], [8, 1.5], [8, y1 - 0.5], [b1, y1 - 0.5], [b1, 10.9], [b0, 10.9]], B, 10.8); mass(rect(b0, -2.8, 15.3, 1.6), B, 10.8); parapet(n, 0, n.L, 10.8, 11.3); parapet(q, 0, q.L, 10.8, 11.3)
    for (let i = 0; i < 6; i++) for (const r of [F1, F2, F3]) sq(n, 3 + i * 5, D ? 2 : 2.4, ...r, 3, { hood: false })
    // the cross gable and the east end
    const c0 = 34.4, c1 = 42.4, sy = -6.4, ny = 13.2, m = 4
    for (const a of [E(sy, ny, c1), W(sy, ny, c0)]) quad(stone, a, 0, a.L, B, 9.6)
    for (const a of [S(c0, c1, sy), N(c0, c1, ny)]) {
      quad(stone, a, 0, a.L, B, 9.6); gable(a, 0, a.L, 9.6, 9.6, 14.6, 9.6, 1, { run: (ny - sy) / 2 }); sq(a, m, 3.4, ...F3, 4); sq(a, m, 3.8, ...F2, 5); sq(a, m, 3.8, ...F1, 5); sq(a, m, 3, -2.6, -1.1, 4); if (D) { quad(lime, a, m - 0.3, m + 0.3, 11.5, 12.7, 0.05); quad(win, a, m - 0.12, m + 0.12, 11.65, 12.55, 0.09) }
      for (const d of [0.2, a.L - 0.2]) { buttress(a, d, 0.55, B, [[4.2, 0.9], [8.4, 0.7]], 0.7); const [x, y] = a.xy(d, 0.2); pin(x, y, 0.4, 8.4, 11, 11.9) }
    }
    const ex = 48.8, ey0 = -2.2, ey1 = 8, ea = E(ey0, ey1, ex), es = S(c1, ex, ey0), en = N(c1, ex, ey1)
    for (const a of [es, en]) { quad(stone, a, 0, a.L, B, EV); for (const r of [F1, F2]) sq(a, a.L / 2, 2.6, ...r, 4); sq(a, a.L / 2, 2.4, -2.9, -1.2, 3) }
    quad(stone, ea, 0, ea.L, B, EV); gable(ea, 0, ea.L, EV, EV, 13.4, EV, 1, { run: 8 })
    for (const d of [-2.4, 2.4]) for (const r of [[-2.9, -1.2], F1, F2] as P2[]) sq(ea, ea.L / 2 + d, 2, ...r, 3); sq(ea, ea.L / 2, 2.8, ...F3, 4)
  }
  // ---- chimneys: stone stacks under red brick shafts
  stack(-35.7, RY, 1.3, 2.1, 12, 14.9, 17.6, 3, warm, 1); stack(-0.7, RY, 1.2, 1.9, 12, 14.9, 17.6, 2, warm, 1); stack(-34.3, 7.4, 1.5, 1.2, 12, 14.9, 17.6, 2, warm, 0); stack(34, 2.4, 1.2, 1.4, 12, 14.9, 17.4, 2, warm, 1)

  await writeLod('dur-allen-building', 'Allen Building', [
    { part: stone, material: DUKE.stone }, { part: lime, material: DUKE.lime }, { part: slate, material: DUKE.slate },
    { part: flat, material: finish('membrane-roof', 0xd9d8d2) }, { part: win, material: PALETTE.window }, { part: warm, material: finish('brick', 0x9e6e58) },
  ], {}, D)
  console.log(Object.entries({ stone, lime, slate, flat, win, warm }).map(([n, p]) => `${n}:${p.triangles}`).join(' '))
}

if (import.meta.main) { await build(false); await build(true) }
