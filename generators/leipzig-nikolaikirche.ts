/**
 * Nikolaikirche, Leipzig: the city's oldest church, a Romanesque west front
 * under two octagonal towers and a taller octagon between them (1555; lodge,
 * dome and lantern 1730-1734), with a late Gothic hall nave and choir.
 *
 * Frame: x east along the nave, y north, z up, metres. Origin at 12.3785297,
 * 51.3403151; bearing 5.65. Height 0 is the lowest ground at the church,
 * 112.45 m a.s.l., in the north-west; the ground rises about 0.9 m to the
 * south-east and the walls run down to 0. No lift was needed.
 *
 * Sources
 * - GeoSN (Landesamt fuer Geobasisinformation Sachsen), dl-de/by-2-0,
 *   https://www.geodaten.sachsen.de/: LoD2 building (plan, eaves), DOM1 and DGM1
 *   (roofs, ground), orthophoto (roof lines).
 * - OpenStreetMap contributors, ODbL 1.0, way 24606979 and its parts.
 * - Photos on Wikimedia Commons (the title after https://commons.wikimedia.org/wiki/File:):
 *   Église Saint Nicolas - Leipzig (DED5) - 2025-11-24 - 1.jpg - Chabe01, CC BY-SA 4.0: south-east: south chapel, stair block, annex, choir
 *   Église Saint Nicolas - Leipzig (DED5) - 2025-11-24 - 2.jpg - Chabe01, CC BY-SA 4.0: east: choir, gable
 *   Église Saint Nicolas - Leipzig (DED5) - 2025-11-24 - 3.jpg - Chabe01, CC BY-SA 4.0: west front
 *   Église Saint Nicolas - Leipzig (DED5) - 2025-11-24 - 5.jpg - Chabe01, CC BY-SA 4.0: west portal
 *   Église Saint Nicolas - Leipzig (DED5) - 2025-11-24 - 10.jpg - Chabe01, CC BY-SA 4.0: north-west corner, side door
 *   Église Saint Nicolas - Leipzig (DED5) - 2025-11-24 - 11.jpg - Chabe01, CC BY-SA 4.0: tower from the north
 *   Nikolaikirche Leipzig 2009.jpg - Appaloosa, CC BY-SA 3.0: north-east
 *   Nikolai church (Leipzig).jpg - Avi1111, CC BY-SA 4.0: north-west
 *   Nikolaikirche Leipzig 2013.jpg - Tuxyso, CC BY-SA 3.0: north-west
 *   Facade of Nikolaikirche Leipzig.jpg - RudolfSimon, CC BY-SA 3.0: west front from below
 *   Nikolaikirche - Leipzig.jpg - Yves Rötting, CC BY-SA 3.0: west
 *   Leipzig Nikolaikirche lub 2025-03-22.jpg - Lukas Beck, CC BY 4.0: east
 *   Leipzig (Rathausturm, Neues Rathaus) 42 ies.jpg - Frank Vincentz, CC BY-SA 3.0: from the town hall tower, south-west above: roofs
 *   Leipzig - Nikolaikirchhof - Nikolaikirche 03 ies.jpg - Frank Vincentz, CC BY-SA 3.0: lantern and dormers
 *   Leipzig - Nikolaikirchhof - Nikolaikirche 04 ies.jpg - Frank Vincentz, CC BY-SA 3.0: gilded balls and vane
 *   Turm-Obersektion der Nikolaikirche in Leipzig -Nordostansicht- März 2026.jpg - Cmuelle8, CC0-1.0: tower top, north-east
 *   Saint Nicholas church in Leipzig (3).jpg - Krzysztof Golik, CC BY-SA 4.0: north-east
 *   Saint Nicholas church in Leipzig (7).jpg - Krzysztof Golik, CC BY-SA 4.0: aisle windows
 *   Saint Nicholas church in Leipzig (12).jpg - Krzysztof Golik, CC BY-SA 4.0: north-east
 *   Nikolaikirche Leipzig, Turm bei Nacht.jpg - Aagnverglaser, CC BY 4.0: at night
 *   Nikolaikirche Leipzig und Nikolaisäule bei Nacht.jpg - Aagnverglaser, CC BY 4.0: at night
 *
 * Published: height 75 m, tower storeys of 1555 and top of 1730-1734 (German
 * Wikipedia, "Nikolaikirche (Leipzig)").
 * Measured: plan, roofs and ground from GeoSN; heights of windows, strings,
 * cornices and tower storeys from six photos whose cameras were fitted to
 * surveyed points, the tower top's profile off the same photos. The fit put
 * the star at 74.1 m; the middle tower is stretched by 1.8 percent above the
 * west block to meet the published height.
 * Estimated: the south side west of the polygonal chapel (its windows,
 * buttresses, low aisle and the south-west corner block follow the north side
 * on the surveyed plan and heights), the octagons' east faces, the choir's
 * north window, depths of reveals and mouldings. No photo shows the church
 * from the south-west at ground level.
 * The roof colour is a neutral dark grey between the slates (61625c, 5c5a56 in
 * the photos), the dark copper of the lantern (3c4043) and the door (282321).
 * Gold: the photo "Nikolaikirche 04 ies" shows balls, vane and star shining, so
 * they are bare metal. The green copper of the small domes and buttress
 * weatherings shares the roofs' slate colour (six materials at most), as do
 * doors, louvres and dark unglazed openings.
 * Simplified or left out: ashlar and rubble joints, downpipes, snow guards,
 * roof hatches, the filigree of choir vane and gallery railing, the banner by
 * the door. The Nikolaisaeule on the churchyard is an object of its own.
 */
import { Part, writeGlb, type V3 } from './mesh'
import { PALETTE, finish } from './palette'
import { closeUp, roomFor } from './close-backs'
import {
  arch, beam, bud, buttress, cullHidden, fill, moulding, ngon, pane, panel, plain, plate, pointed, portal, quad, quoins, rect, reveal, ribbon, roundel, stages, strip, tri, walls, whole,
  type Contour, type Facet, type XY,
} from './leipzig-thomaskirche'

// Plan, from the survey (metres; x east along the nave, y north)
const N_TOWER: XY[] = [[-28.22, 8.23], [-28.22, 4.87], [-25.0, 3.2], [-21.65, 3.2], [-18.73, 4.87], [-18.73, 8.23], [-21.65, 10.24], [-25.0, 10.24]]
const S_TOWER: XY[] = [[-28.15, -6.28], [-28.15, -10.4], [-25.1, -12.04], [-21.75, -12.04], [-18.73, -10.45], [-18.73, -6.4], [-21.7, -4.92], [-25.2, -4.92]]
const TOWER: XY[] = [[-28.2, 1.5], [-28.2, -3.1], [-25.15, -5.58], [-21.6, -5.58], [-18.7, -3.3], [-18.7, 1.55], [-21.5, 3.81], [-25.2, 3.81]]
const TX = -23.45, TY = -0.88
/** Tower heights as fitted to the photos, drawn out by 1.7 % above the west block so that the star ends at the published 75 m. */
const Z = (z: number) => 21.9 + (z - 21.9) * 1.0176
// The nave's roof: ridge, the steep slope, and the flatter one between the cross roofs
const RY = -0.65, RIDGE = 33.8, M = 1.53, X1 = -18.65, X2 = 15.42, XG = 26.86
const steep = (y: number) => RIDGE - M * Math.abs(y - RY)
const EN = 16.2, ES = 17.1

export function build(hi: boolean) {
  const pl = new Part(), st = new Part(), po = new Part(), sl = new Part(), gl = new Part(), au = new Part()
  const S = (a: number, b: number) => (hi ? a : b)

  // ---- small tools
  /** A roof face: any flat outline, turned to look up. */
  const up = (p: Part, ...v: V3[]) => {
    const u = [0, 1].map((k) => v[1][k] - v[0][k]), w = [0, 1].map((k) => v[2][k] - v[0][k])
    const q = u[0] * w[1] - u[1] * w[0] >= 0 ? v : [...v].reverse()
    for (let i = 1; i < q.length - 1; i++) tri(p, q[0], q[i], q[i + 1])
  }
  /** Eaves along a wall: a coloured cornice under a slate edge with an underside. */
  const eaves = (p: Part | null, pts: XY[], z: number, closed = false, out = 0.42) => {
    if (p && (hi || p === po)) moulding(p, pts, closed, hi ? [[0, z - 0.78], [0.12, z - 0.7], [0.14, z - 0.5], [0.3, z - 0.36], [0.3, z - 0.2], [0, z - 0.2]] : [[0, z - 0.72], [0.3, z - 0.22]])
    moulding(sl, pts, closed, hi ? [[0, z - 0.2], [out, z - 0.2], [out, z], [0, z]] : [[p === po ? 0.3 : 0, z - 0.22], [out, z]])
  }
  /** The corners of an outline moved `d` out, at height z. */
  const off = (pts: XY[], d: number, z: number, closed = false): V3[] => {
    const F = walls(pts, closed), v = F.map((f): V3 => f.at(f.l(d), z, d))
    if (!closed) { const f = F[F.length - 1]; v.push(f.at(f.r(d), z, d)) }
    return v
  }
  /** Pushes an outline out from the wall: front and sides. */
  const ext = (p: Part, f: Facet, c: Contour, d0: number, d1: number) => { if (c.length > 6) plate(p, f, c, [], d1); else fill(p, f, c, d1); reveal(p, f, c, d0, c, d1) }
  /** A solid of revolution, smooth. */
  const turned = (p: Part, x: number, y: number, prof: XY[], n: number) => {
    const N = prof.map((_, i) => { const a = prof[Math.max(0, i - 1)], b = prof[Math.min(prof.length - 1, i + 1)], l = Math.hypot(b[1] - a[1], b[0] - a[0]) || 1; return [(b[1] - a[1]) / l, (a[0] - b[0]) / l] })
    for (let k = 0; k < prof.length - 1; k++) for (let i = 0; i < n; i++) {
      const P = (q: number, j: number): V3 => { const a = (j * 2 * Math.PI) / n; return [x + prof[q][0] * Math.cos(a), y + prof[q][0] * Math.sin(a), prof[q][1]] }
      const Q = (q: number, j: number): V3 => { const a = (j * 2 * Math.PI) / n; return [N[q][0] * Math.cos(a), N[q][0] * Math.sin(a), N[q][1]] }
      tri(p, P(k, i), P(k, i + 1), P(k + 1, i + 1), [Q(k, i), Q(k, i + 1), Q(k + 1, i + 1)]); tri(p, P(k, i), P(k + 1, i + 1), P(k + 1, i), [Q(k, i), Q(k + 1, i + 1), Q(k + 1, i)])
    }
  }
  const globe = (z: number, r: number, m: number, a0 = -80, a1 = 80): XY[] => Array.from({ length: m + 1 }, (_, i) => { const a = ((a0 + ((a1 - a0) * i) / m) * Math.PI) / 180; return [r * Math.cos(a), z + r * Math.sin(a)] })
  /** A roof on an eight-sided plan: `prof` is [scale of the plan, z]. Smooth up the slope, sharp on the hips. */
  const shell = (p: Part, plan: XY[], cx: number, cy: number, prof: XY[]) => {
    const n = plan.length, P = (k: number, i: number): V3 => [cx + (plan[i % n][0] - cx) * prof[k][0], cy + (plan[i % n][1] - cy) * prof[k][0], prof[k][1]]
    for (let i = 0; i < n; i++) {
      const a = plan[i], b = plan[(i + 1) % n], l = Math.hypot(b[0] - a[0], b[1] - a[1]), o = [(b[1] - a[1]) / l, -(b[0] - a[0]) / l], h = (a[0] - cx) * o[0] + (a[1] - cy) * o[1]
      const nk = prof.slice(1).map((q, k) => { const u = (q[0] - prof[k][0]) * h, v = q[1] - prof[k][1], w = Math.hypot(u, v) || 1; return [v / w, -u / w] })
      const at = (k: number, s: number): V3 => { // the normal at ring k for the band s
        const m = nk[s], q = nk[k === s ? s - 1 : s + 1]; let e = m
        if (q && m[0] * q[0] + m[1] * q[1] > 0.7) { const w = Math.hypot(m[0] + q[0], m[1] + q[1]); e = [(m[0] + q[0]) / w, (m[1] + q[1]) / w] }
        return [o[0] * e[0], o[1] * e[0], e[1]]
      }
      for (let k = 0; k < prof.length - 1; k++) { const x = at(k, k), y = at(k + 1, k); tri(p, P(k, i), P(k, i + 1), P(k + 1, i + 1), [x, x, y]); tri(p, P(k, i), P(k + 1, i + 1), P(k + 1, i), [x, y, y]) }
    }
  }
  /** A facet `w` wide about (x, y), looking along `deg` (0 = east, counter-clockwise). */
  const face = (x: number, y: number, deg: number, w: number): Facet => { const a = (deg * Math.PI) / 180, nx = Math.cos(a), ny = Math.sin(a); return walls([[x + (ny * w) / 2, y - (nx * w) / 2], [x - (ny * w) / 2, y + (nx * w) / 2]])[0] }
  /** A buttress: porphyry front and quoins, plastered sides, slate weatherings (`stone`: all rubble stone). */
  const pier = (f: Facet, c: number, w: number, P: [number, number][], stone = false, b = -0.35) => {
    const prof = hi ? P : slim(P)
    if (stone) { buttress({ wall: st, cap: sl }, f, c, w, prof, { base: b }); return }
    for (let k = 0; k < prof.length - 1; k++) {
      const [d0, z0] = prof[k], [d1, z1] = prof[k + 1], cap = d1 < d0 - 0.02, up2 = Math.abs(d1 - d0) < 0.001 && z1 - z0 > 0.5, n = up2 && hi ? Math.max(1, Math.round((z1 - z0) / 0.48)) : 1
      quad(cap ? sl : po, f.at(c - w / 2, z0, d0), f.at(c + w / 2, z0, d0), f.at(c + w / 2, z1, d1), f.at(c - w / 2, z1, d1))
      if (z1 <= z0) continue
      for (const e of [1, -1]) {
        const s = c + (e * w) / 2, q = (p: Part, a: number, a2: number, y0: number, y1: number, g = b, g2 = b) => { const v = [f.at(s, y0, a), f.at(s, y0, g), f.at(s, y1, g2), f.at(s, y1, a2)]; if (e > 0) quad(p, v[0], v[1], v[2], v[3]); else quad(p, v[1], v[0], v[3], v[2]) }
        if (!up2) { q(pl, d0, d1, z0, z1); continue }
        for (let i = 0; i < n; i++) { const y0 = z0 + ((z1 - z0) * i) / n, y1 = z0 + ((z1 - z0) * (i + 1)) / n, t = Math.max(b, d0 - (hi ? (i % 2 ? 0.62 : 0.36) : 0.45)); q(po, d0, d0, y0, y1, t, t); q(pl, t, t, y0, y1) }
      }
    }
  }
  /** The low model's profile: one step from the foot to the top. */
  const slim = (P: [number, number][]): [number, number][] => { const top = P[P.length - 1], l = P[P.length - 2]; const d = Math.max(...P.slice(-3).map((q) => q[0])); return P.length < 5 ? P : top[1] > 16 && top[1] < 16.2 ? [P[0], [P[0][0], P[1][1]], [d, l[1]], top] : [P[0], [P[0][0], (P[1][1] + l[1]) / 2], top] }
  const butt = (x: number, y: number, deg: number, w: number, prof: [number, number][], stone = false) => pier(face(x, y, deg, w), w / 2, w, prof, stone)
  /** One leg of a corner strip: its front and its inner side. The ends must stand under mouldings. */
  const leg = (p: Part, f: Facet, s0: number, s1: number, z0: number, z1: number, d: number) => { fill(p, f, rect(s0, s1, z0, z1), d); if (s0 > 0) quad(p, f.at(s0, z0, 0), f.at(s0, z0, d), f.at(s0, z1, d), f.at(s0, z1, 0)); else quad(p, f.at(s1, z0, d), f.at(s1, z0, 0), f.at(s1, z1, 0), f.at(s1, z1, d)) }

  type Win = { c: number; w: number; z0: number; top: number; fw?: number; ftop?: number; round?: boolean; frame?: Part; fill?: Part; depth?: number; cols?: number; row?: number; seg?: number; far?: boolean }
  /**
   * The church's window: a flat raised frame, a splayed reveal and the glass
   * at the back with its iron bars. `top` is the glass's point, `ftop` the
   * frame's. Round-headed glass may sit in a pointed frame.
   */
  const win = (f: Facet, o: Win): Contour => {
    const seg = hi ? (o.seg ?? 4) : 1, rise = o.round ? o.w / 2 : o.w * 0.72, zs = o.top - rise, fw = o.fw ?? o.w + 0.5, ft = o.ftop ?? o.top + 0.35, fr = o.frame ?? st, gp = o.fill ?? gl
    const I = o.round ? arch(o.c, o.w, o.z0, zs, seg * 2) : pointed(o.c, o.w, o.z0, zs, rise, seg), fz = o.z0 - (hi ? 0.22 : 0.1)
    const O = pointed(o.c, fw, fz, zs, ft - zs, seg)
    if (!hi && fr === st && o.w < 1.2) return pane(gp, f, rect(o.c - o.w / 2, o.c + o.w / 2, o.z0, o.top - 0.12))
    if (!hi && o.far) return pane(gp, f, I) // small ones: no frame in the low model
    if (!hi) { panel({ frame: fr, glass: gp }, f, 0, [I], O); return [] }
    const mw = o.w + (fw - o.w) * 0.55, mt = o.top + (ft - o.top) * 0.55, A = pointed(o.c, mw, o.z0 - 0.12, zs, mt - zs, seg), D = -(o.depth ?? 0.45)
    plate(fr, f, O, [A], 0.07); reveal(fr, f, O, 0, O, 0.07); reveal(fr, f, A, 0.07, I, D); fill(gp, f, I, D)
    const n = o.cols ?? 0
    for (let i = 1; i < n; i++) { const s = o.c - o.w / 2 + (o.w * i) / n, u = Math.abs(s - o.c) / (o.w / 2), zt = zs + rise * Math.sqrt(1 - u * u) * (o.round ? 1 : 0.93); ribbon(sl, f, [[s, o.z0], [s, zt]], 0.06, D - 0.01, D + 0.07, false, false) }
    if (n) for (let z = o.z0 + (o.row ?? 0.95); z < zs + 0.05; z += o.row ?? 0.95) ribbon(sl, f, [[o.c - o.w / 2, z], [o.c + o.w / 2, z]], 0.06, D - 0.01, D + 0.07, false, false)
    return A
  }
  /** A small plain opening (dark slate colour where it is an unlit attic hatch), straight or round-headed, in a flat stone frame. */
  const slit = (f: Facet, c: number, w: number, z0: number, top: number, o: { frame?: Part; round?: boolean; e?: number; fill?: Part } = {}): Contour => {
    const e = o.e ?? 0.16, k = o.round ? S(4, 2) : 0, I = k ? arch(c, w, z0, top - w / 2, k) : rect(c - w / 2, c + w / 2, z0, top), O = k ? arch(c, w + 2 * e, z0 - e, top - w / 2, k) : rect(c - w / 2 - e, c + w / 2 + e, z0 - e, top + e)
    if (!hi) return pane(o.fill ?? gl, f, rect(c - w / 2, c + w / 2, z0, top - (k ? 0.1 : 0)))
    plate(o.frame ?? st, f, O, [I], 0.07); reveal(o.frame ?? st, f, O, 0, O, 0.07); reveal(o.frame ?? st, f, I, 0.07, I, -0.25); fill(o.fill ?? gl, f, I, -0.25)
    return I
  }
  const eye = (f: Facet, c: number, z: number, r: number): Contour => {
    const I = roundel(c, z, r, 8), O = roundel(c, z, r + 0.14, 8)
    if (!hi) return pane(sl, f, roundel(c, z, r, 6))
    plate(st, f, O, [I], 0.07); reveal(st, f, O, 0, O, 0.07); reveal(st, f, I, 0.07, I, -0.3); fill(sl, f, I, -0.3); return I
  }
  /** A pointed stone doorway with dark leaves; in the low model a plain dark field in its frame. */
  const door = (f: Facet, o: Parameters<typeof portal>[3], head: Part = st): Contour => {
    if (hi) return portal({ wall: st, trim: st, door: sl, glass: head }, f, 0, o)
    return pane(sl, f, pointed(o.c, o.door[0] + 0.1, 0.02, o.zs, o.rise * 0.7, 1), 0, 0.1)
  }
  const wall = (p: Part, f: Facet, z: number, holes: Contour[] = []) => plate(p, f, whole(f, 0, z), holes)

  // ---- west block, x -28.5 to -18.65
  {
    const P: XY[] = [[X1, 10.4], [-28.5, 10.4], [-28.5, -12.3], [X1, -12.3]], F = walls(P, true), z = 21.4, w = F[1], Y = (y: number) => 10.4 - y
    const H: Contour[] = []
    // the two wide windows over the portal and the street windows
    for (const y of [0.68, -2.62]) H.push(win(w, { c: Y(y), w: 2.15, z0: 8.3, top: 12.85, fw: 2.75, ftop: 13.3, cols: 4, row: 0.92, seg: 4, depth: 0.32 }))
    for (const y of [5.6, -7.75]) {
      const I = arch(Y(y), 1.4, 1.35, 4.15, S(8, 4)), O = arch(Y(y), 1.95, 1.1, 4.15, S(8, 4))
      if (!hi) { panel({ frame: po, glass: gl }, w, 0, [I], O); continue }
      plate(po, w, O, [I], 0.1); reveal(po, w, O, 0, O, 0.1); reveal(po, w, I, 0.1, I, -0.35); plate(gl, w, I, [], -0.35); H.push(I)
      for (let i = 1; i < 5; i++) { const s = Y(y) - 0.7 + i * 0.28; ribbon(sl, w, [[s, 1.35], [s, 4.15 + Math.sqrt(0.49 - (s - Y(y)) ** 2)]], 0.045, -0.2, -0.12, false, false) }
      for (let q = 1.8; q < 4.4; q += 0.46) ribbon(sl, w, [[Y(y) - 0.7, q], [Y(y) + 0.7, q]], 0.045, -0.2, -0.12, false, false)
    }
    H.push(eye(w, Y(0.35), 17.5, 0.38), eye(w, Y(-2.25), 17.5, 0.38))
    H.push(slit(w, Y(6.0), 0.8, 7.9, 9.35, { round: true }), slit(w, Y(-8.1), 0.8, 12.1, 13.55, { round: true }), slit(w, Y(6.7), 0.5, 19.9, 21.0, { e: 0.12, fill: sl }), slit(w, Y(6.6), 0.5, 17.1, 18.0, { e: 0.12, fill: sl, round: true }))
    // the portal: red porphyry under a swept pediment
    {
      const c = Y(-0.97), h = 2.95, d = 0.5, zp = 5.45, sweep = (o: number, m: number, e = 0.12): XY[] => Array.from({ length: m + 1 }, (_, i) => { const u = -1 + (2 * i) / m; return [c + u * (h + e), zp + 0.15 + o + 1.4 * (Math.abs(u) < 0.6 ? 1 - 0.55 * (u / 0.6) ** 2 : 0.45 * ((1 - Math.abs(u)) / 0.4) ** 1.63) ] })
      const A = arch(c, 2.4, 0.02, 3.15, S(14, 4)), B = arch(c, 3.2, 0.02, 3.15, 14), body: Contour = [[c - h, 0], [c + h, 0], [c + h, zp], ...sweep(0, S(16, 6)).reverse(), [c - h, zp]]
      const clean = body.filter((q, i) => !i || Math.hypot(q[0] - body[i - 1][0], q[1] - body[i - 1][1]) > 1e-6)
      if (hi) {
        H.push(A)
        const box = (p: Part, m: number, a: number, z0: number, z1: number, d1: number, d0 = 0) => { const q = rect(c + m - a, c + m + a, z0, z1); if (z0) ext(p, w, q, d0, d1); else { fill(p, w, q, d1); reveal(p, w, q, d0, q, d1, false) } } // no underside on the ground
        // the body stands round a sunk field with the arch; its moulding has two steps
        const v = 1.74, zf = 4.87, U: Contour = [[c - h, 0], [c - v, 0], [c - v, zf], [c + v, zf], [c + v, 0], ...clean.slice(1)], B2 = arch(c, 2.94, 0.02, 3.15, 14)
        plate(po, w, U, [], d); reveal(po, w, clean, 0, clean, d, false); { const q = rect(c - v, c + v, 0, zf); reveal(po, w, q, d, q, d - 0.16, false) } plate(po, w, rect(c - v, c + v, 0, zf), [B], d - 0.16)
        reveal(po, w, B, d - 0.16, B, d - 0.02, false); plate(po, w, B, [B2], d - 0.02); reveal(po, w, B2, d - 0.02, B2, d - 0.09); plate(po, w, B2, [A], d - 0.09); reveal(po, w, A, d - 0.09, A, -0.5)
        for (const k of [-1, 1]) {
          box(po, k * 1.45, 0.29, 2.96, 3.12, d + 0.06, 0.2); box(po, k * 1.45, 0.33, 3.12, 3.2, d + 0.11, 0.2) // impost
          box(po, k * 2.375, 0.635, 0, 0.6, d + 0.1) // plinth
          const m = k * 2.28
          for (const [a, z0, z1, u] of [[0.44, 0, 0.6, 0.42], [0.41, 0.6, 0.74, 0.38], [0.36, 0.74, 0.86, 0.31], [0.31, 0.86, 4.87, 0.24], [0.35, 4.87, 4.96, 0.29], [0.4, 4.96, 5.08, 0.36], [0.44, 5.08, 5.17, 0.42]]) box(po, m, a, z0, z1, d + u)
          for (const [a, z0, z1, u] of [[0.34, 5.17, 5.28, 0.28], [0.38, 5.28, 5.36, 0.35], [0.44, 5.36, 5.47, 0.46]]) box(po, m, a, z0, z1, d + u)
        }
        for (const [e, z0, z1, u] of [[0.03, 5.17, 5.28, 0.08], [0.07, 5.28, 5.36, 0.15], [0.14, 5.36, 5.47, 0.26]]) box(po, 0, h + e, z0, z1, d + u)
        // the band under the cornice, cut by the second curve
        const on = sweep(0.05, 20, 0), g = on.filter((q) => Math.abs(q[0] - c) < 2.4), low: XY[] = Array.from({ length: 13 }, (_, i) => { const x = -1.72 + (3.44 * i) / 12; return [c + x, 5.93 + 0.8 * (1 - (x / 1.72) ** 2)] })
        ext(po, w, [...low, ...g.reverse()], d - 0.1, d + 0.09)
        // the door, half a metre behind the arch: fixed side pieces, two leaves with raised panels, a transom, the fanlight
        const e = -0.5, raised = (a: number, b: number, z0: number, z1: number, d0: number) => { const o = rect(c + a, c + b, z0, z1), n = rect(c + a + 0.07, c + b - 0.07, z0 + 0.07, z1 - 0.07); reveal(sl, w, o, d0, n, d0 + 0.07); fill(sl, w, n, d0 + 0.07) }
        plate(sl, w, rect(c - 1.2, c + 1.2, 0.02, 3.15), [], e)
        for (const k of [-1, 1]) {
          box(sl, k * 1.02, 0.16, 0.04, 2.92, e + 0.07, e); box(sl, k * 0.415, 0.385, 0.04, 2.92, e + 0.12, e)
          const p = (a: number, b: number): [number, number] => (k > 0 ? [a, b] : [-b, -a])
          for (const [z0, z1] of [[0.3, 1.1], [1.42, 2.8]]) raised(...p(0.9, 1.14), z0, z1, e + 0.07)
          for (const [z0, z1] of [[0.3, 1.1], [1.42, 2.5], [2.6, 2.84]]) raised(...p(0.12, 0.72), z0, z1, e + 0.12)
          box(sl, k * 0.415, 0.33, 1.2, 1.32, e + 0.21, e)
        }
        box(sl, 0, 0.05, 0.04, 2.92, e + 0.2, e); box(sl, 0, 1.2, 2.92, 3.1, e + 0.2, e); box(sl, 0, 1.2, 3.1, 3.2, e + 0.28, e)
        plate(gl, w, arch(c, 2.4, 3.13, 3.15, 14), [], e)
        const arc = (r: number, m: number): XY[] => Array.from({ length: m + 1 }, (_, i) => [c + r * Math.cos((Math.PI * i) / m), 3.2 + r * Math.sin((Math.PI * i) / m)])
        ribbon(sl, w, arc(1.1, 14), 0.16, e - 0.01, e + 0.2, false, false); ribbon(sl, w, arc(0.72, 12), 0.13, e - 0.01, e + 0.16, false, false); ribbon(sl, w, arc(0.15, 6), 0.1, e - 0.01, e + 0.12, false, false)
        const ray = (t: number, a: number, b: number, wd: number) => ribbon(sl, w, [[c + a * Math.cos(t), 3.2 + a * Math.sin(t)], [c + b * Math.cos(t), 3.2 + b * Math.sin(t)]], wd, e - 0.01, e + 0.09, false, false)
        for (let i = 1; i < 8; i++) ray((i * Math.PI) / 8, 0.15, 0.7, 0.06); for (let i = 1; i < 12; i++) ray((i * Math.PI) / 12, 0.74, 1.05, 0.05)
        // the cornice: four curved courses, each further out, under slate
        for (const [o0, o1, x, u] of [[-0.1, 0.1, 0.05, 0.2], [0.1, 0.19, 0.14, 0.36], [0.19, 0.33, 0.27, 0.62], [0.33, 0.42, 0.35, 0.74]]) ext(po, w, [...sweep(o0, 20, x), ...sweep(o1, 20, x).reverse()], o0 < 0 ? d + 0.03 : 0, d + u)
        const t = sweep(0.42, 20, 0.35), D = d + 0.74
        for (let i = 0; i < 20; i++) quad(sl, w.at(...t[i], D + 0.07), w.at(...t[i + 1], D + 0.07), w.at(t[i + 1][0], t[i + 1][1] + 0.14, 0), w.at(t[i][0], t[i][1] + 0.14, 0))
        for (let i = 0; i < 20; i++) quad(sl, w.at(t[i][0], t[i][1], D), w.at(t[i + 1][0], t[i + 1][1], D), w.at(...t[i + 1], D + 0.07), w.at(...t[i], D + 0.07))
      } else { plate(po, w, clean, [A], d); reveal(po, w, clean, 0, clean, d, false); reveal(po, w, A, d, A, 0.1); fill(sl, w, A, 0.1); strip(po, w, c - h, c + h, 4.95, 5.4, d + 0.2) }
      // the low model's cornice in one piece, slate-covered
      const a = sweep(0, 6), b = sweep(0.34, 6), D = d + 0.5
      if (!hi) for (let i = 0; i < a.length - 1; i++) {
        fill(po, w, [a[i], a[i + 1], b[i + 1], b[i]], D); quad(po, w.at(...a[i], 0), w.at(...a[i + 1], 0), w.at(...a[i + 1], D), w.at(...a[i], D))
        quad(sl, w.at(...b[i], D + 0.06), w.at(...b[i + 1], D + 0.06), w.at(b[i + 1][0], b[i + 1][1] + 0.1, 0), w.at(b[i][0], b[i][1] + 0.1, 0)); quad(sl, w.at(...b[i], D), w.at(...b[i + 1], D), w.at(...b[i + 1], D + 0.06), w.at(...b[i], D + 0.06))
      }
      if (!hi) for (const [i, k] of [[0, 0], [a.length - 1, 1]]) { const q = [w.at(...a[i], 0), w.at(...a[i], D), w.at(...b[i], D), w.at(b[i][0], b[i][1] + 0.1, 0)]; if (k) quad(po, q[1], q[0], q[3], q[2]); else quad(po, q[0], q[1], q[2], q[3]) }
    }
    F.forEach((f, i) => wall(pl, f, z, i === 1 ? H : []))
    // grey stone strips with a shaft on either edge
    const les = (f: Facet, a: number, b: number, l = true, r = true) => { fill(st, f, rect(a, b, 0, z), 0.12); quad(st, f.at(a, 0, 0), f.at(a, 0, 0.12), f.at(a, z, 0.12), f.at(a, z, 0)); quad(st, f.at(b, 0, 0.12), f.at(b, 0, 0), f.at(b, z, 0), f.at(b, z, 0.12)); if (hi) { if (l) strip(st, f, a - 0.02, a + 0.24, 0, z, 0.27); if (r) strip(st, f, b - 0.24, b + 0.02, 0, z, 0.27) } }
    les(F[0], 0, 1.6); les(F[0], F[0].w - 1.85, F[0].r(0.12), true, false); les(w, w.l(0.12), 1.55, false); les(w, Y(4.03), Y(2.15)); les(w, Y(-4.1), Y(-6.05)); les(w, w.w - 1.75, w.r(0.12), true, false); les(F[2], F[2].l(0.12), 1.85, false); les(F[2], F[2].w - 1.6, F[2].w)
    for (const l of [[P[0], P[1], [-28.5, 1.7]], [[-28.5, -3.65], P[2], P[3]]] as XY[][]) moulding(st, l, false, [[0, 0], [0.32, 0], [0.32, 0.75], [0, 0.95]]) // open at the door
    moulding(st, P, true, [[0, z - 0.1], [0.16, z - 0.04], [0.34, z + 0.18], [0.34, z + 0.28]]); moulding(sl, P, true, [[0.34, z + 0.28], [0.42, z + 0.28], [0.42, z + 0.42], [0, z + 0.5]])
    if (hi) F.forEach((f, i) => { if (i < 3) for (let s = 2.1; s < f.w - 2.1; s += 0.5) strip(st, f, s, s + 0.2, z - 0.16, z + 0.06, 0.22) })
    up(sl, ...P.map(([x, y]): V3 => [x, y, z + 0.5]))
    // green copper hips on the corners that the octagons leave free
    for (const [x, y, u, v] of [[-28.8, 10.7, 3.6, 2.4], [-18.35, 10.7, -3.0, 2.4], [-28.8, -12.6, 3.6, -2.2], [-18.35, -12.6, -3.0, -2.2]]) {
      const a: V3 = [x, y, z + 0.42], b: V3 = [x + u, y, z + 0.42], c: V3 = [x, y - v, z + 0.42], t: V3 = [x + u * 0.42, y - v * 0.5, z + 2.0]; up(sl, a, b, t); up(sl, a, c, t); up(sl, b, c, t)
    }
  }

  // ---- the two octagons
  const teeth = (p: Part, f: Facet, z0: number, z1: number, d0: number, d1: number, n: number) => { const a = f.l(d0), w = (f.r(d0) - a) / n; for (let i = 0; i < n; i++) { const c = rect(a + (i + 0.25) * w, a + (i + 0.75) * w, z0, z1); fill(p, f, c, d1); reveal(p, f, c, d0, c, d1) } }
  for (const [plan, cx, cy, sides, dz] of [[N_TOWER, -23.45, 6.72, [0, 6], 0], [S_TOWER, -23.45, -8.48, [0, 2], -0.1]] as [XY[], number, number, number[], number][]) {
    const F = walls(plan, true), z0 = 21.5, z = 30.75
    F.forEach((f, i) => {
      const H: Contour[] = []
      if (sides.includes(i)) {
        const c = f.w / 2; H.push(win(f, { c, w: 1.3, z0: 25.1, top: 28.9, fw: 2.15, ftop: 29.6, fill: sl, depth: 0.5, seg: 3 }))
        if (hi) for (let q = 25.45; q < 28.2; q += 0.42) { const l = (k: number) => [f.at(c - 0.66, q + k, -0.2), f.at(c + 0.66, q + k, -0.2), f.at(c + 0.66, q + 0.16 + k, -0.44), f.at(c - 0.66, q + 0.16 + k, -0.44)] as V3[], a = l(0.07), b = l(0); quad(sl, a[0], a[1], a[2], a[3]); quad(sl, b[3], b[2], b[1], b[0]); quad(sl, b[0], b[1], a[1], a[0]); quad(sl, b[2], b[3], a[3], a[2]) }
      }
      plate(pl, f, whole(f, z0, z), H)
      if (hi || i < 2 || i > 4) leg(st, f, f.l(0.1), 0.2, z0, z, 0.1); if (hi || i < 2 || i > 4) leg(st, f, f.w - 0.2, f.r(0.1), z0, z, 0.1)
      if (hi) teeth(po, f, z + 0.3, z + 0.62, 0.14, 0.34, 7)
    })
    if (!hi) { moulding(po, plan, true, [[0, z - 0.1], [0.4, z + 0.85]]); moulding(sl, plan, true, [[0.4, z + 0.85], [0.5, z + 0.85], [0.5, z + 1.0], [0.3, z + 1.0]]) }
    if (hi) moulding(st, plan, true, [[0, z - 0.32], [0.14, z - 0.28], [0.14, z], [0, z]])
    if (hi) moulding(po, plan, true, [[0, z], [0.14, z + 0.05], [0.14, z + 0.62], [0.38, z + 0.66], [0.38, z + 0.85], [0, z + 0.85]])
    if (hi) moulding(sl, plan, true, [[0, z + 0.85], [0.5, z + 0.85], [0.5, z + 1.0], [0, z + 1.0]])
    const g = (v: XY[]): XY[] => v.map(([k, q]) => [k, q + dz])
    shell(sl, plan, cx, cy, g(hi ? [[1.11, 31.7], [1.0, 32.25], [0.94, 32.8], [0.86, 33.45], [0.74, 34.2], [0.6, 34.95], [0.44, 35.5], [0.29, 35.9], [0.18, 36.2], [0.1, 36.55], [0.05, 37.0], [0.016, 38.5]] : [[1.1, 31.72], [0.89, 33.2], [0.6, 34.95], [0.15, 36.3], [0.016, 38.5]]))
    turned(au, cx, cy, g(hi ? [[0.05, 38.35], ...globe(38.85, 0.34, 8, -75, 65), [0.05, 39.4], [0.001, 40.0]] : [[0.05, 38.4], [0.36, 38.85], [0.05, 39.25], [0.001, 40.0]]), S(12, 5))
  }

  // ---- the middle tower
  {
    const F = walls(TOWER, true), a0 = Z(38.72), a1 = Z(41.1), g = Z(42.45), t1 = Z(46.0)
    F.forEach((f, i) => {
      const c = f.w / 2, card = i % 2 === 0, H: Contour[] = []
      if (!hi && i > 1 && i < 7) { /* the low model keeps the western openings */ } else if (card) { H.push(slit(f, c + 0.1, 0.7, Z(34.7), Z(35.8), { frame: po }), slit(f, c, 0.85, Z(28.3), Z(30.35), { fill: sl })) } else H.push(eye(f, c, Z(34.7), 0.42), eye(f, c, Z(27.4), 0.42))
      if (i === 0) H.push(eye(f, c, Z(24.5), 0.48))
      const aw = (f.w - 0.2) / 3 - 0.25, zs = a1 - 0.14 - aw * 0.42
      const sq = rect(c - 0.36, c + 0.36, a0 + 0.62, a0 + 1.72)
      plate(pl, f, whole(f, 21.5, Z(41.5)), H)
      // three blind arches on porphyry pilasters
      const arcs = [-1, 0, 1].map((k): Contour => { const q = c + k * (aw + 0.25), n = S(6, 2), r = aw / 2; return [[q - r, a0], [q + r, a0], ...Array.from({ length: n + 1 }, (_, j): XY => { const t = (Math.PI * j) / n; return [q + r * Math.cos(t), zs + r * 0.84 * Math.sin(t)] })] })
      if (hi) { plate(po, f, whole(f, a0 - 0.02, a1, 0.16), arcs, 0.16); for (const h of arcs) reveal(po, f, h, 0.16, h, 0) }
      else for (const k of [-1, 1]) { const m = c + (k * (aw + 0.25)) / 2, e = [m - 0.14, m + 0.14]; fill(po, f, rect(e[0], e[1], a0, a1), 0.14); quad(po, f.at(e[0], a0, 0), f.at(e[0], a0, 0.14), f.at(e[0], a1, 0.14), f.at(e[0], a1, 0)); quad(po, f.at(e[1], a0, 0.14), f.at(e[1], a0, 0), f.at(e[1], a1, 0), f.at(e[1], a1, 0.14)) }
      { const d = 0; fill(gl, f, sq, d + 0.08); reveal(st, f, sq, d, sq, d + 0.08) }
      for (const [p, q] of hi ? [[21.5, Z(32.0)], [Z(32.4), Z(38.45)]] : [[21.5, a1]]) { leg(po, f, f.l(0.09), 0.19, p, q, 0.09); leg(po, f, f.w - 0.19, f.r(0.09), p, q, 0.09) }
      if (hi) teeth(po, f, Z(41.32), Z(41.74), 0.26, 0.5, 9)
      // the storey over the gallery
      const d = rect(c - 0.48, c + 0.48, g + 0.12, Z(44.85)), e = rect(c - 0.72, c + 0.72, g + 0.02, Z(45.1))
      if (hi) { plate(po, f, e, [d], 0.08); reveal(po, f, e, 0, e, 0.08); reveal(po, f, d, 0.08, d, -0.25); fill(gl, f, d, -0.25); ribbon(sl, f, [[c, d[0][1]], [c, d[2][1]]], 0.07, -0.26, -0.18, false, false); ribbon(sl, f, [[c - 0.48, Z(44.1)], [c + 0.48, Z(44.1)]], 0.07, -0.26, -0.18, false, false) } else pane(gl, f, d)
      plate(pl, f, whole(f, g - 0.1, t1), hi ? [d] : [])
      if (hi) quoins(po, F[(i + 7) % 8], f, g, t1, 0.42, 0.72, 0.42, 0.07); else { leg(po, f, f.l(0.08), 0.5, g, t1, 0.08); leg(po, f, f.w - 0.5, f.r(0.08), g, t1, 0.08) }
    })
    for (const z of [32.2, 38.56]) moulding(po, TOWER, true, hi ? [[0, Z(z) - 0.22], [0.26, Z(z) - 0.05], [0.26, Z(z) + 0.05], [0, Z(z) + 0.16]] : [[0, Z(z) - 0.22], [0.26, Z(z)], [0, Z(z) + 0.16]])
    moulding(po, TOWER, true, hi ? [[0.16, a1], [0.26, a1 + 0.1], [0.26, Z(41.8)], [0.62, Z(41.85)], [0.75, Z(42.0)], [1.2, Z(42.1)], [1.28, Z(42.2)], [1.28, g], [0, g]] : [[0, a1], [0.4, Z(41.8)], [1.24, Z(42.1)], [1.28, g], [0, g]])
    { const f = F[0], c = f.w / 2 - 0.1, z = Z(32.45); sl.loft([[f.at(c - 0.14, z, -0.1), f.at(c + 0.14, z, -0.1), f.at(c + 0.14, z + 0.3, -0.1), f.at(c - 0.14, z + 0.3, -0.1)], [f.at(c - 0.14, z + 0.35, 2.3), f.at(c + 0.14, z + 0.35, 2.3), f.at(c + 0.14, z + 0.65, 2.3), f.at(c - 0.14, z + 0.65, 2.3)]]); quad(sl, f.at(c - 0.14, z + 0.35, 2.3), f.at(c + 0.14, z + 0.35, 2.3), f.at(c + 0.14, z + 0.65, 2.3), f.at(c - 0.14, z + 0.65, 2.3)) } // the old water spout
    F.forEach((f, i) => { // the iron railing
      const d = 1.16, a = f.l(d), b = f.r(d), h = g + 1.15, n = S(5, 1), w = (b - a) / n
      if (!hi) { ribbon(sl, f, [[a, h - 0.05], [b, h - 0.05]], 0.16, d - 0.1, d, true, false); if (i % 2) ribbon(sl, f, [[a + 0.08, g - 0.02], [a + 0.08, h - 0.05]], 0.14, d - 0.1, d, true, false); return }
      beam(sl, f, [a, h - 0.09], [b, h - 0.09], 0.1, d - 0.1, d); if (hi) beam(sl, f, [a, g + 0.12], [b, g + 0.12], 0.06, d - 0.08, d - 0.02)
      for (let i = 0; i < n; i++) {
        const s = a + i * w + (i ? 0 : 0.08); beam(sl, f, [s + 0.04, g - 0.02], [s + 0.04, h - 0.09], 0.08, d - 0.09, d - 0.01)
        if (hi) { const m = a + (i + 0.5) * w, r = w * 0.4, y = (g + h) / 2; ribbon(sl, f, [[m - r, y], [m, y + 0.44], [m + r, y], [m, y - 0.44], [m - r, y]], 0.07, d - 0.08, d - 0.02, true); ribbon(sl, f, [[m, g + 0.16], [m, h - 0.1]], 0.05, d - 0.075, d - 0.025, true, false) }
      }
    })
    moulding(po, TOWER, true, hi ? [[0, t1 - 0.12], [0.18, t1 - 0.05], [0.2, t1 + 0.18], [0.42, t1 + 0.3], [0.46, Z(46.5)], [0.78, Z(46.66)], [0.84, Z(46.95)], [0, Z(47.05)]] : [[0, t1 - 0.1], [0.3, t1 + 0.25], [0.8, Z(46.62)], [0.84, Z(46.95)], [0, Z(47.05)]])
    shell(sl, TOWER, TX, TY, (hi ? [[1.02, 46.95], [1.0, 47.4], [0.975, 48.0], [0.93, 48.65], [0.86, 49.3], [0.76, 49.9], [0.63, 50.5], [0.5, 50.95], [0.42, 51.2]] : [[1.02, 46.95], [0.97, 48.2], [0.83, 49.5], [0.62, 50.5], [0.42, 51.2]]).map(([k, z]): XY => [k, Z(z)]))
    // eight porphyry dormers with a round window, a swept pediment and an urn
    F.forEach((f) => {
      const c = f.w / 2, D = 0.12, z = Z(47.0), h = (q: number) => z + q
      const body = rect(c - 0.72, c + 0.72, h(-0.1), h(2.1)), o = roundel(c, h(1.35), 0.42, S(12, 6))
      if (hi) {
        plate(po, f, body, [o], D); reveal(po, f, body, D - 2.2, body, D); reveal(po, f, o, D, o, D - 0.22); fill(gl, f, o, D - 0.22)
        for (const k of [-1, 1]) strip(po, f, c + k * 0.58 - 0.13, c + k * 0.58 + 0.13, h(0.35), h(2.1), D + 0.14)
        ext(po, f, rect(c - 0.92, c + 0.92, h(-0.1), h(0.35)), D - 0.6, D + 0.2)
        const n = 6, top = Array.from({ length: n + 1 }, (_, i): XY => { const t = (Math.PI * i) / n; return [c + 0.68 * Math.cos(t), h(2.32) + 0.55 * Math.sin(t)] })
        ext(po, f, [[c - 1.05, h(2.1)], [c + 1.05, h(2.1)], [c + 1.05, h(2.32)], [c - 1.05, h(2.32)]], D - 2.4, D + 0.26); ext(po, f, [[c + 0.68, h(2.3)], ...top.slice(1, -1), [c - 0.68, h(2.3)]].slice() as Contour, D - 2.6, D + 0.2)
        const u = f.at(c, 0, D - 0.15); turned(po, u[0], u[1], [[0.16, h(2.8)], [0.1, h(3.0)], [0.24, h(3.22)], [0.2, h(3.42)], [0.09, h(3.5)], [0.1, h(3.62)], [0.001, h(3.75)]], 6)
      } else {
        const b2: Contour = [[c - 0.8, h(-0.1)], [c + 0.8, h(-0.1)], [c + 0.9, h(2.2)], [c, h(2.95)], [c - 0.9, h(2.2)]], g4 = rect(c - 0.36, c + 0.36, h(0.98), h(1.72))
        ext(po, f, b2, D - 2.4, D + 0.1); pane(gl, f, g4, D + 0.1); const u = f.at(c, 0, D - 0.3), b = ngon(u[0], u[1], 0.2, 4).map(([x, y]): V3 => [x, y, h(2.7)]); for (let j = 0; j < 4; j++) tri(po, b[j], b[(j + 1) % 4], [u[0], u[1], h(3.75)])
      }
    })
    // the open lantern, its curved cap and the needle
    const R = (r: number, z: number): V3[] => ngon(TX, TY, r * Math.cos(Math.PI / 8)).map(([x, y]): V3 => [x, y, Z(z)]), O = ngon(TX, TY, 1)
    const lan = (v: [number, number][]) => shell(sl, O, TX, TY, v.map(([r, z]): XY => [r * Math.cos(Math.PI / 8), Z(z)]))
    lan(hi ? [[2.38, 50.8], [2.2, 51.72], [2.1, 51.78], [2.1, 52.02], [1.9, 52.2]] : [[2.38, 50.8], [2.1, 52.0], [1.9, 52.2]]); sl.cap(R(1.9, 52.2), true)
    if (hi) {
      const E = walls(ngon(TX, TY, 1.92 * Math.cos(Math.PI / 8)), true), I = walls(ngon(TX, TY, 1.62 * Math.cos(Math.PI / 8)).reverse(), true)
      const hole = (f: Facet) => arch(f.w / 2, 0.97, Z(52.32), Z(54.43), 6)
      E.forEach((f) => { const o = hole(f), t = Z(54.18); plate(sl, f, whole(f, Z(52.1), Z(56.05)), [o]); reveal(sl, f, o, 0, o, -0.28); reveal(sl, f, o, -0.28, o, 0); beam(sl, f, [f.l(0.09), t], [f.r(0.09), t], 0.26, -0.24, 0.09); beam(sl, f, [f.l(0.05), Z(55.1)], [f.r(0.05), Z(55.1)], 0.09, -0.02, 0.05); strip(sl, f, f.l(0.07), 0.12, Z(52.1), Z(54.1), 0.07); strip(sl, f, f.w - 0.12, f.r(0.07), Z(52.1), Z(54.1), 0.07) })
      I.forEach((f) => plate(sl, f, whole(f, Z(52.1), Z(56.05)), [arch(f.w / 2, 0.97, Z(52.32), Z(54.43), 6)]))
    } else for (const [x, y] of ngon(TX, TY, 1.72 * Math.cos(Math.PI / 8))) { const q = (z: number) => face(x, y, (Math.atan2(y - TY, x - TX) * 180) / Math.PI, 0.5), b = q(0); sl.loft([[b.at(0, Z(52.1), 0.2), b.at(0.5, Z(52.1), 0.2), b.at(0.5, Z(52.1), -0.2), b.at(0, Z(52.1), -0.2)], [b.at(0, Z(54.95), 0.2), b.at(0.5, Z(54.95), 0.2), b.at(0.5, Z(54.95), -0.2), b.at(0, Z(54.95), -0.2)]]) }
    sl.cap(R(hi ? 1.95 : 1.9, hi ? 55.95 : 54.9), false)
    lan(hi ? [[1.9, 55.5], [2.04, 55.55], [2.3, 55.95], [2.38, 56.0], [2.38, 56.15], [2.2, 56.5], [1.85, 57.0], [1.4, 57.45], [1.12, 57.85], [1.18, 57.95], [1.38, 58.3], [1.38, 58.48], [1.08, 59.05], [1.0, 59.15], [0.9, 59.35], [0.68, 59.95], [0.52, 60.55], [0.43, 61.2], [0.36, 62.1], [0.33, 62.8], [0.58, 63.12], [0.58, 63.28], [0.32, 63.55], [0.2, 63.95]]
      : [[1.9, 54.9], [1.9, 55.6], [2.38, 56.0], [1.95, 56.9], [1.12, 57.85], [1.38, 58.4], [0.9, 59.35], [0.48, 60.8], [0.34, 62.75], [0.58, 63.2], [0.2, 63.95]])
    for (const deg of [0, 90, 180, 270]) { // gablets with gilded knobs
      const a = (deg * Math.PI) / 180, x = TX + 1.62 * Math.cos(a), y = TY + 1.62 * Math.sin(a), f = face(TX + 1.95 * Math.cos(a), TY + 1.95 * Math.sin(a), deg, 1.5)
      if (hi) ext(sl, f, [[0.1, Z(56.0)], [1.4, Z(56.0)], [1.32, Z(56.5)], [1.0, Z(56.9)], [0.5, Z(56.9)], [0.18, Z(56.5)]], -0.9, 0.24)
      if (hi) turned(au, x, y, [[0.12, Z(56.7)], [0.1, Z(57.15)], ...globe(Z(57.45), 0.24, 5, -60, 70), [0.001, Z(57.85)]], 8)
    }
    turned(au, TX, TY, [[0.16, Z(63.85)], [0.18, Z(64.1)], [0.11, Z(64.4)], [0.12, Z(64.95)], ...globe(Z(65.6), 0.6, S(12, 4), -78, 74), ...globe(Z(66.85), 0.4, S(9, 3), -68, 72), [0.09, Z(67.6)], [0.07, Z(69.3)], [0.06, Z(71.4)], [0.035, Z(73.4)]], S(14, 5))
    // vane: a figure with a trumpet; star
    const v = walls([[TX, TY + 3], [TX, TY - 3]])[0], q = (s: number, z: number): XY => [3 + s, Z(69.9) + z]
    ribbon(au, v, [q(0.08, 0.35), q(0.7, 0.42), q(1.4, 0.12), q(2.1, 0.22), q(2.8, -0.12)], S(0.62, 0.7), -0.05, 0.05, true)
    if (hi) { ribbon(au, v, [q(2.5, 0.1), q(3.05, 0.25), q(3.2, -0.15), q(2.9, -0.35)], 0.22, -0.045, 0.045, true); ribbon(au, v, [q(1.0, 0.5), q(1.5, 0.75), q(1.95, 0.5)], 0.2, -0.045, 0.045, true); ribbon(au, v, [q(0, -0.55), q(-0.9, 0.05)], 0.1, -0.04, 0.04, true); ribbon(au, v, [q(0, 0.5), q(-0.9, 0.05)], 0.1, -0.04, 0.04, true) }
    ribbon(au, v, [q(0, 0), q(-1.6, 0.0)], 0.16, -0.05, 0.05, true); ribbon(au, v, [q(-1.6, 0.0), q(-1.95, 0.0)], 0.45, -0.05, 0.05, true)
    for (let i = 0; i < S(4, 2); i++) { const a = (i * Math.PI) / S(4, 2) + S(0, 0.78), r = i % 2 && hi ? 0.36 : 0.52, zc = Z(73.68); ribbon(au, v, [[3 - r * Math.cos(a), zc - r * Math.sin(a)], [3 + r * Math.cos(a), zc + r * Math.sin(a)]], 0.13, -0.05 - i * 0.004, 0.05 + i * 0.004, true) }
  }

  // ---- roofs of the nave: steep in the east, flatter between the cross roofs
  const mN = (y: number) => EN + (15.7 - y) * ((steep(3.7) - EN) / 12), mS = (y: number) => ES + (15.7 + y) * ((steep(-5) - ES) / 10.7) // y negative in the south
  {
    const g = XG + 0.3, R0: V3 = [X1, RY, RIDGE], c = 8.8
    up(sl, R0, [g, RY, RIDGE], [g, 3.7, steep(3.7)], [X1, 3.7, steep(3.7)]); up(sl, R0, [g, RY, RIDGE], [g, -5, steep(-5)], [X1, -5, steep(-5)])
    up(sl, [X1, 3.7, steep(3.7)], [c, 3.7, steep(3.7)], [c, 15.7, EN], [X1, 15.7, EN]); up(sl, [X1, -5, steep(-5)], [c, -5, steep(-5)], [c, -15.7, ES], [X1, -15.7, ES])
    up(sl, [c, 3.7, steep(3.7)], [g, 3.7, steep(3.7)], [g, 10.9, steep(10.9)], [c, 10.9, steep(10.9)]); up(sl, [c, 10.9, steep(10.9)], [g, 10.9, steep(10.9)], [g, 12.92, 13.0], [c, 12.92, 13.0])
    up(sl, [c, -5, steep(-5)], [g, -5, steep(-5)], [g, -12.5, steep(-12.5)], [c, -12.5, steep(-12.5)]); up(sl, [c, -12.5, steep(-12.5)], [g, -12.5, steep(-12.5)], [g, -15.52, 12.3], [c, -15.52, 12.3])
    for (const [k, y0, z, m] of [[1, 3.7, 26.1, mN], [-1, -5, 26.4, mS]] as [number, number, number, (y: number) => number][]) { // the small step where the slopes part
      let a = y0; while (m(a) > z) a += k * 0.02
      const b = RY + (k * (RIDGE - z)) / M, t: V3[] = [[c, y0, steep(y0)], [c, a, z], [c, b, z]]; if (k > 0) tri(sl, t[0], t[2], t[1]); else tri(sl, t[0], t[1], t[2])
    }
    /** A cross roof: ridge at x, z, ending at y; hip down to the eaves from xa to xb at ye. va and vb: its valleys on the main slope. */
    const cross = (x: number, z: number, y: number, xa: number, xb: number, ye: number, ze: number, va: number, vb: number | null) => {
      const m = y > 0 ? mN : mS; let a = 0; while (m(a) > z) a += Math.sign(y) * 0.02
      const T: V3 = [x, y, z], B: V3 = [x, a, z], A: V3 = [xa, ye, ze], C: V3 = [xb, ye, ze]
      const fold = (E: V3, V: V3) => { // both faces of a side share one normal: the slates run over the fold
        const nn = (a: V3, b: V3, c: V3): V3 => { const u = [0, 1, 2].map((i) => b[i] - a[i]), w = [0, 1, 2].map((i) => c[i] - a[i]), n = [u[1] * w[2] - u[2] * w[1], u[2] * w[0] - u[0] * w[2], u[0] * w[1] - u[1] * w[0]], l = Math.hypot(...n) * Math.sign(n[2] || 1); return [n[0] / l, n[1] / l, n[2] / l] }
        const p = nn(T, E, V), q = nn(T, V, B), l = Math.hypot(p[0] + q[0], p[1] + q[1], p[2] + q[2]), n: V3 = [(p[0] + q[0]) / l, (p[1] + q[1]) / l, (p[2] + q[2]) / l]
        tri(sl, T, E, V, [n, n, n]); tri(sl, T, V, B, [n, n, n])
      }
      up(sl, A, C, T); fold(A, [va, y, m(y)])
      if (vb !== null) fold(C, [vb, y, m(y)]); else { const e = RY + (Math.sign(y) * (RIDGE - ze)) / M; up(sl, T, C, [xb, e - Math.sign(y) * 0.5, ze], [x, a - Math.sign(y) * 0.6, z]) }
    }
    cross(-13.6, 27.4, 12.3, -18.65, -8.9, 15.72, EN, X1, -7.8); cross(-2, 27.5, 12.4, -6.8, 2.6, 15.72, EN, -7.8, 3.4); cross(8.8, 26.1, 12.5, 4.3, X2, 15.72, EN, 3.4, null)
    cross(-13.9, 27.9, -13, -18.65, -11, -17.82, ES, X1, -8.2); tri(sl, [-11, -17.82, ES], [-11, -15.72, ES], [-8.2, -13, mS(-13)]) /* the soffit where the bay steps back */; cross(-2, 28.4, -13, -6.9, 2.6, -15.72, ES, -8.2, 3.2); cross(8.8, 26.4, -13, 4.3, X2, -15.72, ES, 3.2, null)
    // the nave's west end beside the block
    { const n = walls([[X1, 15.72], [X1, 10.2]])[0], q = walls([[X1, -12.1], [X1, -17.82]])[0], o = 0; plate(pl, n, [[0.42, 0], [5.52, 0], [5.52, 14.5], [0.42, 14.5]]); plate(sl, n, [[0.42, 14.5], [5.52, 14.5], [5.52, mN(10.2) - o], [15.72 - 12.3, mN(12.3) - o], [0, EN], [0.42, EN]]); plate(pl, q, [[0, 0], [5.3, 0], [5.3, 14.8], [0, 14.8]]); plate(sl, q, [[0, 14.8], [5.3, 14.8], [5.3, ES], [5.72, ES], [0.9, mS(-13) - o], [0, mS(-12.1) - o]]) }
    // and its gable behind the towers, seen only between them
    { const n = walls([[X1, 10.2], [X1, -12.1]])[0], s = (y: number) => 10.2 - y; plate(pl, n, [[0, 19], [22.3, 19], [22.3, mS(-12.1)], [s(-5), steep(-5)], [s(RY), RIDGE], [s(3.7), steep(3.7)], [0, mN(10.2)]]) }
    // chimney
    { const q = (h: number, z: number): V3[] => ([[-h, -h], [h, -h], [h, h], [-h, h]] as XY[]).map(([a, b]) => [12.3 + a, 0.35 + b, z]); sl.loft([q(0.85, 31), q(0.85, 35.2), q(1.05, 35.4), q(1.05, 35.7), q(0.85, 35.8), q(0.85, 36.2)]); sl.cap(q(0.85, 36.2), true) }
  }

  // ---- north side of the nave
  const big = (c: number): Win => ({ c, w: 1.75, z0: 8.3, top: 14.0, fw: 2.65, ftop: 14.7, round: true, frame: po, cols: 4, row: 0.9 });
  {
    const f = walls([[-1.82, 15.3], [X1, 15.3]])[0], q = (x: number) => -1.82 - x, L = [-5.85, -11.2, -16.4].map((x) => win(f, big(q(x)))); wall(pl, f, EN - 0.2, L)
    for (const x of [-8.45, -13.8]) { pier(f, q(x), 0.95, stages([[1.25, 9.6], [0.95, 13.6]], 15.2, S(0.08, 0))) }
    eaves(po, [[-1.82, 15.3], [X1, 15.3]], EN)
    const e: XY[] = [[15.0, 9.5], [15.0, 15.3], [4.79, 15.3]], E = walls(e); wall(pl, E[0], EN - 0.2); wall(pl, E[1], EN - 0.2); eaves(po, e, EN)
    // east part: a plain wall with buttresses
    const n: XY[] = [[XG, 12.5], [15.0, 12.5]], w = walls(n)[0]; wall(pl, w, 12.9, [win(w, { c: XG - 18.95, w: 0.7, z0: 7.4, top: 10.2, fw: 1.35, ftop: 10.6, far: true, frame: po })]); eaves(po, n, 13.0)
    butt(20.85, 12.5, 90, 1.05, stages([[1.75, 2.7], [1.6, 6.1], [1.35, 9.0]], 11.0, S(0.08, 0))); butt(XG - 0.25, 12.25, 42, 1.0, stages([[1.95, 2.7], [1.8, 6.1], [1.5, 9.0]], 11.0, S(0.08, 0)))
  }
  // ---- north aisle of rubble stone, with the ring round the chapel
  {
    const triple = (f: Facet, c: number, g: number, n: number, w: number, z0: number, top: number): Contour[] => Array.from({ length: n }, (_, i) => win(f, { c: c + (i - (n - 1) / 2) * g, w, z0, top, fw: w + 0.36, ftop: top + 0.25, seg: 2, depth: 0.35 }))
    const P: XY[] = [[12.4, 17.87], [7.26, 17.87], [7.0, 19.4], [4.1, 22.4], [-0.9, 22.75], [-4.57, 19.45], [-4.86, 18.52], [X1, 18.52]], F = walls(P), z = 4.05
    const d = 1.3, H0 = door(F[0], { c: d, w: 1.95, z0: 0.6, zs: 2.2, rise: 1.0, orders: 1, step: 0.28, in: 0.18, door: [1.35, 1.7], leaves: 2, head: 'blind', seg: 4 })
    wall(st, F[0], z, [H0, ...triple(F[0], 3.7, 1, 1, 0.5, 1.75, 3.0)]); wall(st, F[1], z)
    for (const i of [2, 3, 4]) wall(st, F[i], z, triple(F[i], F[i].w / 2, 1.42, 2, 0.85, 1.75, 3.3))
    wall(st, F[5], z)
    const S6 = (x: number) => -4.86 - x; wall(st, F[6], z, [...triple(F[6], S6(-16.4), 1.15, 3, 0.62, 1.3, 2.95), ...triple(F[6], S6(-11.2), 1.15, 3, 0.62, 1.3, 2.95), ...triple(F[6], S6(-6.9), 1.15, 2, 0.62, 1.3, 2.95)])
    if (hi) moulding(st, P, false, [[0, 0], [0.16, 0], [0.16, 1.0], [0, 1.12]], false, (i) => i > 0)
    if (hi) for (const x of [-18.1, -13.8, -8.9]) pier(F[6], S6(x), 0.6, stages([[0.4, 3.1]], 3.6, 0), true)
    if (hi) for (const [x, y, a] of [[7.0, 19.4, 22], [4.1, 22.4, 66], [-0.9, 22.75, 112], [-4.57, 19.45, 150]]) butt(x, y, a, 0.7, stages([[0.42, 3.1]], 3.6, 0), true)
    eaves(null, P, z + 0.15, false, 0.35)
    const o = off(P, 0.35, z + 0.15), a: V3 = [4.79, 15.3, 6.8], b: V3 = [-1.82, 15.3, 6.8], C: V3[] = [a, [4.79, 19.4, 7.0], [2.9, 21.5, 7.0], [0.1, 21.5, 7.0], [-1.82, 19.45, 7.0], b]
    up(sl, o[0], o[1], a, [12.4, 15.3, 6.8]); for (let i = 1; i < 6; i++) { up(sl, o[i], o[i + 1], C[i]); up(sl, o[i], C[i], C[i - 1]) } up(sl, o[6], o[7], [X1, 15.3, 6.8], b)
    { const g = walls([[X1, 18.52], [X1, 17.0]])[0]; plate(st, g, [[0, 0], [1.52, 0], [1.52, 5.56], [0, 4.46]]) } // its west end beside the corner block
  }
  // ---- the two polygonal chapels
  const chapel = (k: 1 | -1) => {
    const y = (v: number) => k * v, base: XY[] = k > 0 ? [[4.79, 12.6], [4.79, 19.4], [2.9, 21.5], [0.1, 21.5], [-1.82, 19.45], [-1.82, 12.6]] : [[-1.92, -12.6], [-1.92, -19.45], [0.0, -21.55], [2.85, -21.55], [4.79, -19.45], [4.79, -12.6]], F = walls(base), z = k > 0 ? 16.1 : 16.9
    F.forEach((f, i) => {
      const H: Contour[] = []
      if (i > 0 && i < 4) { H.push(win(f, { c: f.w / 2, w: 1.35, z0: k > 0 ? 8.4 : 8.6, top: k > 0 ? 13.9 : 14.4, fw: 1.95, ftop: k > 0 ? 14.5 : 15.0, round: true, frame: po, cols: 3, row: 0.9 })); if (k < 0) H.push(win(f, { c: f.w / 2, w: 1.35, z0: 1.7, top: 4.9, fw: 1.95, ftop: 5.4, frame: po, far: true, cols: 3, row: 0.8 })) }
      wall(pl, f, z - 0.1, H)
    })
    eaves(po, base, z)
    const v = off(base, 0.42, z), R: V3 = [1.5, y(18.4), 22.4], B: V3 = [1.5, y(6), 22.4]; v.forEach((q, i) => { if (i < v.length - 1 && i > 0 && i < 4) up(sl, q, v[i + 1], R) }); up(sl, v[0], v[1], R, B); up(sl, v[4], v[5], B, R)
    const prof = k > 0 ? [[1.0, 4.3], ...stages([[1.0, 10.3], [0.72, 13.9]], 15.6, S(0.08, 0)).slice(1)] as [number, number][] : stages([[1.7, 8.0], [1.25, 11.3], [0.85, 14.4]], 16.0, S(0.08, 0))
    base.slice(1, 5).forEach(([x, q], i) => butt(x, q, k > 0 ? [22, 66, 114, 158][i] : [202, 246, 294, 338][i], 0.85, prof))
    if (!hi) return
    if (k < 0) moulding(po, base, false, [[0, 7.9], [0.2, 7.95], [0.2, 8.1], [0, 8.35]], false, (i) => i > 0 && i < 4); else moulding(po, base, false, [[0, 7.7], [0.2, 7.75], [0.2, 7.9], [0, 8.1]], false, (i) => i > 0 && i < 4)
  }
  chapel(1); chapel(-1)

  // ---- north-east stair block
  {
    const P: XY[] = [[18.1, 11], [18.1, 17.9], [12.4, 17.9], [12.4, 14]], F = walls(P), z = 11.9, e = F[0], n = F[1], x = (v: number) => 18.1 - v
    const r = { round: true, e: 0.18 }
    const dr = door(e, { c: 5.6, w: 1.45, z0: 0.9, zs: 2.0, rise: 0.75, orders: 1, step: 0.22, in: 0.14, door: [0.95, 1.35], leaves: 1, head: 'blind', seg: 3 })
    wall(st, e, z, [dr, slit(e, 5.8, 0.9, 6.9, 8.55, r), slit(e, 5.8, 0.85, 4.15, 5.4)])
    wall(st, n, z, [...[1.9, 2.75, 3.6].map((s) => slit(n, s, 0.48, 10.05, 11.05, { round: true, e: 0.12 })), ...[3.15, 4.75].flatMap((s) => [slit(n, s, 0.58, 6.95, 8.65, r), slit(n, s, 0.62, 4.1, 5.35)]), ...[1.6, 2.9, 4.6].map((s) => slit(n, s, 0.48, 1.6, 2.7, r))])
    wall(st, F[2], z); if (hi) moulding(st, P, false, [[0, 0], [0.14, 0], [0.14, 1.15], [0, 1.25]], false, (i) => i === 1); if (hi) quad(st, n.at(0, 0, 0), n.at(n.l(0.14), 0, 0.14), n.at(n.l(0.14), 1.15, 0.14), n.at(0, 1.25, 0)); eaves(st, P, z + 0.1)
    const o = off(P, 0.42, z + 0.1), T: V3 = [15.2, 15.6, 15.9], B: V3 = [15.2, 9.2, 15.9]; up(sl, o[1], o[2], T); up(sl, [o[1][0], 9.2, z + 0.1], o[1], T, B); up(sl, o[2], [o[2][0], 9.2, z + 0.1], B, T)
    // the little porch between it and the buttress
    const p: XY[] = [[20.35, 12.5], [20.35, 14.1], [18.1, 14.1]], G = walls(p); wall(st, G[0], 3.0); wall(st, G[1], 3.0, [slit(G[1], 1.1, 1.05, 0.7, 2.6, { round: true, fill: sl })]); eaves(null, [[20.35, 12.42], p[1], p[2]], 3.1, false, 0.25); const q = off(p, 0.25, 3.1); up(sl, q[0], q[1], [20.6, 12.5, 3.75]); up(sl, q[1], q[2], [18.1, 12.5, 3.75], [20.6, 12.5, 3.75])
  }
  // ---- north-west and south-west corner blocks (the southern one drawn after the northern)
  const corner = (k: 1 | -1, Y: number) => { // Y: how far the low front stands from the west block
    const w = k > 0 ? 10.4 : -12.3, y = (v: number) => w + k * v, zE = 10.95, zR = 16.0
    const L: XY[] = [[X1, y(Y - 2.65)], [X1, y(Y)], [-25.27, y(Y)], [-26.55, y(Y - 1.2)], ...(k > 0 ? [[-26.55, y(Y - 3.9)], [-25.1, y(Y - 3.9)], [-25.1, y(0)]] : [[-26.55, y(0)]]) as XY[]], P = k > 0 ? L : [...L].reverse(), F = walls(P), I = (i: number) => (k > 0 ? i : 3 - i)
    F.forEach((f, i) => {
      const H: Contour[] = [], j = I(i), s = (x: number) => (k > 0 ? X1 - x : x + 25.27)
      if (j === 1) { H.push(...[-20.15, -21.3, -22.45].map((x) => win(f, { c: s(x), w: 0.52, z0: 7.45, top: 9.1, fw: 0.95, ftop: 9.4, seg: 2, depth: 0.35 }))); H.push(win(f, { c: s(-21.1), w: 0.55, z0: 3.6, top: 5.15, fw: 0.95, ftop: 5.4, seg: 2, depth: 0.35 })); if (k > 0) H.push(slit(f, s(-21.1), 1.4, 0.27, 2.35, { round: true, e: 0.24, fill: sl })) }
      if (j === 2 && !hi) { const r = rect(f.w / 2 - 0.31, f.w / 2 + 0.31, 5.75, 8.93); fill(gl, f, r, -0.12); reveal(st, f, r, 0, r, -0.12); H.push(r) }
      if (j === 2 && hi) H.push(win(f, { c: f.w / 2, w: 0.62, z0: 5.75, top: 9.05, fw: 1.1, ftop: 9.4, seg: 2, depth: 0.35 }))
      if (j === 5) H.push(slit(f, f.w / 2, 0.55, 8.3, 9.3), slit(f, f.w / 2 + 0.4, 0.55, 6.5, 7.7))
      wall(st, f, zE - 0.1, H)
    })
    if (hi) moulding(st, P, false, [[0, 0], [0.16, 0], [0.16, 1.0], [0, 1.12]], false, (i) => I(i) > 0 && I(i) < 4)
    eaves(st, P, zE)
    const o = off(P, 0.42, zE), E = k > 0 ? o : [...o].reverse(), A: V3 = [-21.6, y(-0.3), zR], B: V3 = [-21.6, y(Y - 2.3), zR], C: V3 = [-24.1, y(Y - 2.2), zR - 0.4]
    up(sl, [E[1][0], y(-0.3), zE], E[1], B, A); up(sl, E[1], E[2], B); up(sl, E[2], C, B); up(sl, E[2], E[3], C); 
    if (k < 0) { up(sl, E[3], [E[4][0], y(-0.3), zE], C); up(sl, [E[4][0], y(-0.3), zE], A, B); up(sl, [E[4][0], y(-0.3), zE], B, C); return }
    up(sl, E[3], E[4], C); up(sl, E[4], E[5], C); up(sl, E[5], B, C); up(sl, E[5], [E[6][0], y(-0.3), zE], A, B)
    // lean-to in the corner towards the west block
    const l: XY[] = [[-26.75, y(Y - 3.9)], [-26.75, y(0)]], m = k > 0 ? l : [...l].reverse(), f = walls(m)[0], c = f.w / 2
    wall(st, f, 3.75, [door(f, { c, w: 2.2, z0: 0.15, zs: 2.0, rise: 1.25, orders: 1, step: 0.28, in: 0.2, door: [1.5, 1.95], leaves: 2, head: 'blind', seg: 4 })]); eaves(null, m, 3.85, false, 0.3)
    up(sl, [-27.05, y(0), 3.85], [-27.05, y(Y - 3.9), 3.85], [-25.1, y(Y - 3.9), 6.2], [-25.1, y(0), 6.2])
    const g = walls(k > 0 ? [[-25.1, y(Y - 3.9)], [-26.75, y(Y - 3.9)]] : [[-26.75, y(Y - 3.9)], [-25.1, y(Y - 3.9)]])[0]; plate(st, g, [[0, 0], [1.65, 0], [1.65, 4.2], [0, 6.18]])
  }
  corner(1, 7.42); corner(-1, 4.75)
  {
    const P: XY[] = [[-22.63, -16.9], [-22.63, -18.2], [-19.06, -18.0], [-19.06, -16.9]], F = walls(P); F.forEach((f, i) => wall(st, f, 3.9, i === 1 ? [slit(f, 1.0, 0.55, 1.6, 2.9, { round: true }), slit(f, 2.5, 0.55, 1.6, 2.9, { round: true })] : [])); eaves(null, P, 4.0, false, 0.25)
    const o = off(P, 0.25, 4.0); up(sl, o[1], o[2], [o[2][0], -17.02, 5.0], [o[1][0], -17.02, 5.0]); up(sl, o[0], o[1], [o[1][0], -17.02, 5.0]); up(sl, o[2], o[3], [o[2][0], -17.02, 5.0])
  }

  // ---- south side
  {
    const P: XY[] = [[X1, -17.4], [-11.4, -17.4], [-11.4, -15.3], [-1.92, -15.3]], F = walls(P), z = ES - 0.2
    wall(pl, F[0], z, [win(F[0], { ...big(2.0), z0: 8.6, top: 14.4, ftop: 15.1 }), win(F[0], { ...big(5.3), z0: 8.6, top: 14.4, ftop: 15.1 })]); wall(pl, F[1], z); wall(pl, F[2], z, [2.4, 7.4].map((c) => win(F[2], { ...big(c), z0: 8.6, top: 14.4, ftop: 15.1 })))
    eaves(po, P, ES); up(sl, [-11.0, -17.82, ES], [-11.0, -15.72, ES], [X1, -15.72, ES], [X1, -17.82, ES])
    const st3 = stages([[1.2, 10], [0.9, 14.0]], 15.8, S(0.08, 0)); pier(F[0], 3.65, 0.9, st3); pier(F[2], 4.9, 0.9, st3); butt(-11.4, -17.4, -45, 0.9, st3.map(([d, h]): [number, number] => [d, Math.max(h, 4.4)])) // its foot stays under the aisle's roof, off the glass
    if (hi) { const q = face(-11.4, -17.4, -45, 0.9); up(sl, q.at(0, 15.79, 0.02), q.at(0.9, 15.79, 0.02), q.at(0.9, 15.79, -0.45), q.at(0, 15.79, -0.45)) } // and its top closes against the corner
    const E: XY[] = [[4.79, -15.3], [15.0, -15.3], [15.0, -10.5]], G = walls(E); wall(pl, G[0], z, [win(G[0], { ...big(2.75), z0: 8.6, top: 14.4, ftop: 15.1 })]); wall(pl, G[1], z); eaves(po, E, ES); pier(G[0], 5.3, 0.9, st3)
    // low aisle, west and east of the chapel
    const l: XY[] = [[-13.7, -17.4], [-13.7, -18.8], [-1.95, -18.8]], A = walls(l); wall(st, A[0], 4.2); wall(st, A[1], 4.2, [2.2, 6.2, 9.8].map((c) => [-0.55, 0.55].map((g) => win(A[1], { c: c + g, w: 0.62, z0: 1.8, top: 3.4, fw: 0.98, ftop: 3.65, seg: 2, depth: 0.35 }))).flat())
    eaves(null, l, 4.35, false, 0.35); up(sl, [-14.05, -19.15, 4.35], [-1.92, -19.15, 4.35], [-1.92, -15.3, 7.2], [-14.05, -15.3, 7.2]); plate(st, A[0], [[0, 4.2], [1.4, 4.2], [1.4, 4.61], [0, 5.64]])
    const r: XY[] = [[4.79, -18.15], [11.3, -18.15]], R = walls(r)[0]
    wall(st, R, 3.95, [door(R, { c: 5.1, w: 1.95, z0: 1.08, zs: 2.3, rise: 1.0, orders: 1, step: 0.28, in: 0.18, door: [1.35, 1.6], leaves: 2, head: 'blind', seg: 4 }), slit(R, 3.2, 0.5, 1.5, 2.5, { round: true })])
    eaves(null, r, 4.1, false, 0.35); up(sl, [4.79, -18.5, 4.1], [11.3, -18.5, 4.1], [11.3, -15.3, 6.9], [4.79, -15.3, 6.9])
  }
  // ---- south-east stair block
  {
    const P: XY[] = [[11.3, -14.5], [11.3, -18.2], [16.8, -18.2], [16.8, -14.5]], F = walls(P), z = 8.4, r = { round: true, e: 0.18 }
    wall(st, F[0], z); wall(st, F[2], z); wall(st, F[1], z, [slit(F[1], 1.2, 0.62, 5.5, 8.0, r), slit(F[1], 3.55, 0.66, 4.9, 8.0, r), slit(F[1], 1.2, 0.6, 3.5, 4.6), slit(F[1], 3.55, 0.66, 2.3, 3.75), slit(F[1], 1.2, 0.55, 1.4, 2.4, r)])
    if (hi) quoins(st, F[1], F[2], 1.12, z, 0.55, 0.75, 0.42, 0.08)
    eaves(st, P, z + 0.1); const o = off(P, 0.42, z + 0.1), a: V3 = [12.9, -15.6, 14.4], b: V3 = [15.0, -15.6, 14.4]
    up(sl, o[1], o[2], b, a); up(sl, o[2], [o[2][0], -14.5, z + 0.1], [15.0, -14.5, 14.4], b); up(sl, [o[1][0], -14.5, z + 0.1], o[1], a, [12.9, -14.5, 14.4]); up(sl, a, b, [15, -14.5, 14.4], [12.9, -14.5, 14.4])
    if (hi) { const e = F[2], c = 1.9; ext(st, e, [[c - 0.5, 2.9], [c, 2.5], [c + 0.5, 2.9], [c + 0.6, 3.6], [c + 0.3, 4.0], [c - 0.3, 4.0], [c - 0.6, 3.6]], 0, 0.16) } // a coat of arms
  }

  // ---- east gable and the south-east annex
  {
    const g = walls([[XG, -15.1], [XG, 12.5]])[0], s = (y: number) => y + 15.1, k = 0.12
    const gw = (y: number, z0: number, top: number, w = 0.62) => slit(g, s(y), w, z0, top, { frame: po, e: 0.14, fill: sl }), low = (y: number) => win(g, { c: s(y), w: 1.15, z0: 2.55, top: 5.1, fw: 1.65, ftop: 5.5, frame: po, far: true, cols: 3, row: 0.7 })
    const H = [gw(8.65, 14.05, 15.0), gw(-10.0, 13.75, 14.6), gw(-6.6, 18.6, 19.4), gw(-3.9, 25.6, 26.4), gw(3.3, 25.0, 25.8), low(6.9), low(10.5), win(g, { c: s(9.6), w: 1.0, z0: 7.5, top: 10.05, fw: 1.65, ftop: 10.55, far: true, round: true, frame: po, cols: 3, row: 0.6 })]
    plate(pl, g, [[2.2, 0], [27.6, 0], [27.6, 13.1 - k], [s(10.9), steep(10.9) - k], [s(RY), RIDGE - k], [s(-12.5), steep(-12.5) - k], [0, 12.55 - k], [0, 11.2], [2.2, 11.2]], H)
    ribbon(sl, g, [[s(12.95), 13.0 - 0.2], [s(10.9), steep(10.9) - 0.24], [s(RY), RIDGE - 0.32], [s(-12.5), steep(-12.5) - 0.24], [s(-15.55), 12.3 - 0.2]], 0.4, 0, 0.3, true)
    const P: XY[] = [[15.0, -15.1], [25.0, -15.1], [27.28, -12.7], [27.28, -7.6]], F = walls(P), st3 = stages([[1.9, 3.6], [1.6, 7.6]], 9.8, S(0.08, 0)), v = (c: number): Win => ({ c, w: 1.3, z0: 3.95, top: 8.25, fw: 2.05, ftop: 8.9, frame: po, far: true, cols: 3, row: 0.95 })
    wall(pl, F[0], 12.2, [win(F[0], v(7.3)), win(F[0], v(3.1))]); eaves(po, [[15.0, -15.1], [25.0, -15.1], [XG, -15.1]], 12.3)
    plate(pl, F[1], whole(F[1], 0, 10.2), [win(F[1], v(F[1].w / 2))]); plate(pl, F[2], whole(F[2], 0, 12.2), [win(F[2], v(2.35)), slit(F[2], 1.0, 0.5, 11.2, 11.9, { round: true, e: 0.1 }), slit(F[2], 0.9, 0.55, 1.6, 2.5, { frame: po, e: 0.13 })])
    // the roof's corner stands out over the cut-off corner on a corbel
    const t: V3[] = [[25.0, -15.1, 0], [XG, -15.1, 0], [27.28, -14.6, 0], [27.28, -12.7, 0]], at = (z: number) => t.map((q): V3 => [q[0], q[1], z]), b = at(10.2), u = at(12.2), m: V3 = [26.14, -13.9, 8.6]
    for (let i = 0; i < 3; i++) { quad(pl, b[i], b[i + 1], u[i + 1], u[i]); tri(po, b[i + 1], b[i], m) } tri(po, b[0], b[3], m); up(sl, ...at(12.25))
    moulding(sl, [[27.28, -14.6], [27.28, -7.6]], false, [[0, 12.15], [0.25, 12.15], [0.25, 12.3], [-0.42, 12.85]])
    moulding(sl, P, false, hi ? [[0, 3.35], [0.2, 3.35], [0.2, 3.5], [0, 3.8]] : [[0, 3.35], [0.2, 3.45], [0, 3.8]])
    butt(20.0, -15.1, 270, 1.15, st3); butt(25.0, -15.1, 291, 1.15, st3); butt(27.15, -12.8, 337, 1.15, st3)
  }

  // ---- choir
  {
    const P: XY[] = [[XG, -8.0], [30.3, -6.55], [33.2, -3.35], [33.2, 0.45], [30.1, 4.1], [XG, 4.1]], F = walls(P), z = 16.95
    F.forEach((f, i) => wall(pl, f, z - 0.1, [win(f, { c: i === 0 ? 1.65 : i === 4 ? f.w - 1.75 : f.w / 2, w: i === 4 ? 1.7 : 1.95, z0: 4.35, top: 14.35, fw: i === 4 ? 2.4 : 2.85, ftop: 15.7, round: true, frame: po, fill: i === 2 ? pl : gl, cols: i === 2 ? 0 : 5, row: 0.92, seg: 5, depth: 0.6 })]))
    eaves(po, P, z)
    moulding(sl, [[XG - 0.08, -8.0], ...P.slice(1, 5), [XG - 0.08, 4.1]], false, hi ? [[0, 3.55], [0.24, 3.55], [0.24, 3.7], [0, 4.1]] : [[0, 3.55], [0.24, 3.65], [0, 4.1]])
    P.slice(1, 5).forEach(([x, y], i) => butt(x, y, [-63, -24, 25, 66][i], 1.15, stages([[1.85, 3.6], [1.6, 8.0], [1.2, 12.6], [0.7, 15.0]], 16.1, S(0.08, 0))))
    const o = off(P, 0.42, z), T: V3 = [29.9, -1.45, 34.8], G: V3 = [XG, -0.9, 33.2]; for (let i = 0; i < 5; i++) up(sl, o[i], o[i + 1], T); up(sl, o[0], T, G); up(sl, o[5], T, G)
    // its iron vane
    sl.loft([ngon(29.9, -1.45, 0.16, 4).map(([x, y]): V3 => [x, y, 34.4]), ngon(29.9, -1.45, 0.05, 4).map(([x, y]): V3 => [x, y, 38.3])])
    const v = walls([[29.9, -2.95], [29.9, 0.05]])[0]; if (hi) { ribbon(sl, v, [[0.6, 37.1], [1.5, 38], [2.4, 37.1], [1.5, 36.2], [0.6, 37.1]], 0.12, -0.05, 0.05, true); ribbon(sl, v, [[0.35, 37.1], [2.65, 37.1]], 0.1, -0.045, 0.045, true); for (const s of [1.05, 1.95]) ribbon(sl, v, [[s, 36.6], [s, 37.6]], 0.08, -0.04, 0.04, true) } else ribbon(sl, v, [[0.4, 37.1], [2.6, 37.1]], 0.14, -0.05, 0.05, true)
  }

  // Night: the west front and the tower up to the upper cornice are floodlit; the nave and the choir catch only the square's lamps.
  const flood = ([x, , z]: V3, n: V3) => (n[2] > 0.5 ? 0.12 : 1) * (x < -18.6 ? (z > 47 ? 0.3 : z > 22 ? 0.85 : n[0] < -0.4 ? 0.7 : 0.35) : 0.2)
  return [
    { part: pl, material: { ...finish('plaster', 0xc6b8a0), floodlight: flood } },
    { part: st, material: { ...finish('rubble-stone', 0x9a8d7a), floodlight: flood } },
    { part: po, material: { ...finish('porphyry', 0xa8725c), floodlight: flood } },
    { part: sl, material: finish('slate-roof', 0x595854) },
    { part: gl, material: { ...PALETTE.window, color: 0x40464c } },
    { part: au, material: finish('gold', 0xe8bf5a, 0.25, 1) },
  ]
}

if (import.meta.main) {
  const only = process.env.ONLY // ONLY=low or detail writes one file
  for (const [hi, file, maxTris, maxBytes] of [[false, 'leipzig-nikolaikirche.glb', 6400, 239.5e3], [true, 'leipzig-nikolaikirche.detail.glb', 37500, 1.45e6]] as const) {
    if (only && (only === 'low') === hi) continue
    const parts = build(hi), t = parts.reduce((a, p) => a + p.part.triangles, 0), gone = process.env.OPEN === '2' ? 0 : cullHidden(parts, hi ? 0.2 : 0.3), size = () => writeGlb('Nikolaikirche Leipzig', parts), n = () => parts.reduce((a, p) => a + p.part.triangles, 0), t0 = n(), b0 = size().length
    if (!process.env.OPEN) closeUp(parts, roomFor(t0, maxTris, b0, maxBytes)) // OPEN=1: a quick look without the last step
    const glb = size(); await Bun.write(new URL(`../models/${file}`, import.meta.url).pathname, glb)
    console.log(file, n(), 'triangles (', t, 'drawn,', gone, 'hidden ones out )', (glb.length / 1000).toFixed(0), 'kB', parts.map((p) => `${p.material.name} ${p.part.triangles}`).join(', '))
  }
}
