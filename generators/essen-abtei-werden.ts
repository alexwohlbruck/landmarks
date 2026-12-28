/**
 * Abtei Werden: the baroque residence and convent of the former imperial abbey at Essen-Werden, today the main building of the
 * Folkwang University of the Arts. Ochre-rendered wings with mansard roofs round the court of honour (west) and an inner court (east),
 * a corps de logis with a big sandstone centre, the treasury in the east wing's north end, and the white Prussian wing with its
 * battlemented tower, joined by a low link.
 *
 * Frame while drawing: the one of St. Ludgerus next door, so that the pair fits: x along the church's nave (bearing 351), y to its left,
 * origin 7.00455, 51.38801, heights in metres over 59.8 m a.s.l. Anchor of the model: x -15, y -50.
 *
 * SOURCES
 * - Plan: OpenStreetMap relation 12930727 (outline way 962559860), way 163742522 (treasury), way 961619090 (Prussian wing) (ODbL).
 * - Eaves, breaks, ridges, dormer and chimney positions: DOM, DGM, DOP and LoD2, Geobasis NRW,
 *   https://www.opengeodata.nrw.de/produkte/geobasis/, dl-de/zero-2-0.
 * - Photos, all https://commons.wikimedia.org/wiki/File:<title>.jpg:
 *   Fassade-Abtei-Werden-Mittelrisalit-2026, Abtei-Werden-Essen-Wappenportal-am-Ehrenhof-2026, Abtei-Werden-Essen-Ehrenhof-2026
 *   (Tuxyso, CC BY-SA 4.0)
 *   Essen-Werden, Klemensborn 39, Ehrenhof der Abteilichen Residenz, nach N; ... nach NO (Im Fokus, CC BY 4.0)
 *   Essen-Werden, Brückstr. 54, Konventsgebäude der Abtei, Ostflügel, nördl. Kopfbau (Im Fokus, CC BY 4.0)
 *   Essen-Werden, Klemensborn 39, Konventsgebäude der Abtei, Ostflügel, Mittelrisalit, Bild 1; Bild 2 (Im Fokus, CC BY 4.0)
 *   Essen Werden - Folkwang-Hochschule 02 ies; 03 ies; 05 ies (Frank Vincentz, CC BY-SA 3.0)
 *
 * MEASURED: plan, eaves, breaks, ridges, places of dormers and chimneys (height model, aerial photo); the court's north and west fronts, the
 *   east front and its north end, the south and south-west sides of the Prussian wing (nine photos solved as cameras, then rectified).
 * ESTIMATED: depths of reveals and mouldings; the shapes of the carved arms, garlands and crests, simplified; the roof behind the link.
 * INVENTED, no free photo: the inner court, all north fronts but the treasury's, the south-west wing and the south front of the south
 *   wing. Their windows stand under the dormers seen from the air, in the storeys of the photographed wings; the south-west wing repeats
 *   its north-west twin with portal and gable. These sides carry plainer windows, and the low model draws every second axis of most.
 * COLOUR: six materials. Doors are white or, at link and tower, the brick's red-brown; iron, louvres and the cellar door take the slate.
 * NIGHT: no night photo is known. The windows glow as in any building in use; there is no floodlight.
 * LEFT OUT: the Rektorat and the gate arch (Torbau) west of the court, which stand free of this building; downpipes, roof railings,
 *   skylights in the mansards, joints of the ashlar, the inscriptions, the flag, lamps, garden walls and the fountain.
 */
import {
  arch, at, bar, box, disc, edgeFace, ext, faceAt, facing, grow, lid, plane, plate, poly, post, rect, relief, rim, saveModel, shift, strip,
  type Cut, type Face, type XY,
} from './essen-muenster'
import { Part, type V3 } from './mesh'
import { finish, PALETTE } from './palette'

const ID = 'essen-abtei-werden'
const E = 0, N = 90, W = 180, S = -90
const Z0 = -0.9 // the lowest ground, at the brick tower's west corner

export type Mats = { och: Part; sto: Part; sla: Part; whi: Part; bri: Part; win: Part }

// ---------------------------------------------------------------- measured storeys: [sill, head] of the glass
type Row = [number, number]
const ROW: Record<string, Row> = {
  ng: [4.35, 6.8], nu: [9.35, 11.7], nt: [13.4, 14.55], // side wings and convent wings
  wg: [4.45, 6.9], wu: [9.4, 11.65], wt: [13.95, 15.15], // corps de logis
  eg: [5.15, 7.6], eu: [9.7, 12.05], // east wing
  pg: [3.4, 5.4], pu: [7.2, 8.9], pt: [10.95, 12.4], // Prussian wing
}
type Win = { a: number; r: string; w?: number }
type Side = {
  /** Plinth top, string courses, cornice height above the wall's own part, wall top. */
  zp: number; str: number[]; top: number; corn?: number
  /** Dressed corner strips at the left and right end; a free (convex) end. */
  ql?: number; qr?: number; fl?: boolean; fr?: boolean
  style: 'plain' | 'state' | 'prussia'
  wins: Win[]
  /** Glazing bars drawn in the detail model: 2 all, 1 the main ones, 0 (sides without a photo) only the cross. */
  rank?: number
  cellar?: number[]
}
/** u on face f of the plan coordinate v (x on faces looking north or south, y on the others). */
const ua = (f: Face, v: number) => (Math.abs(f.nx) > 0.7 ? (v - f.y) / f.nx : (v - f.x) / -f.ny)
/** The low model draws every second axis of the sides that no photo shows. */
let LOW = false
const half = (a: number[]) => (LOW ? a.filter((_: number, i: number) => i % 2 === 0) : a)
const axes = (a: number[], ...rows: string[]): Win[] => a.flatMap((v: number) => rows.map((r: string): Win => ({ a: v, r })))
const rankOf = (o: Side) => o.rank ?? 0
const run = (a: number, step: number, n: number) => Array.from({ length: n }, (_: unknown, i: number) => a + step * i)

export function build(D: boolean): Mats {
  LOW = !D
  const och = new Part(), sto = new Part(), sla = new Part(), whi = new Part(), bri = new Part(), win = new Part()

  // =================================================================== windows
  /** White sashes lying just before the glass. */
  function sash(f: Face, c: number, w: number, z0: number, z1: number, d: number, rank: number, zt = z1) {
    const t = 0.09, H = (z: number, k = 0.05, a = w) => bar(whi, f, [c - a, z], [c + a, z], k, d, d + 0.04), V = (u: number, k = 0.05, zz = z1) => bar(whi, f, [u, z0], [u, zz], k, d, d + 0.04)
    const tr = z1 - z0 > 1.6 ? z0 + (z1 - z0) * 0.6 : 0
    V(c, 0.13, zt); if (tr) H(tr, 0.13); else H((z0 + z1) / 2, 0.05)
    if (!rank) return
    V(c - w + t / 2, t); V(c + w - t / 2, t); H(z0 + t / 2, t); if (zt === z1) H(z1 - t / 2, t)
    if (rank < 2) return
    if (!tr) { V(c - w / 2, 0.06); V(c + w / 2, 0.06); return }
    V(c - w / 2, 0.06); V(c + w / 2, 0.06)
    for (const z of [z0 + (tr - z0) / 3, z0 + ((tr - z0) * 2) / 3, (tr + z1) / 2]) H(z, 0.04)
  }
  function opening(f: Face, o: Side, q: Win): Cut {
    const [z0, z1] = ROW[q.r], c = ua(f, q.a), w = q.w ?? (o.style === 'prussia' ? 0.55 : 0.62), rank = rankOf(o)
    if (o.style === 'prussia') {
      const top = z1 - (q.a > -60 && q.r === 'pt' ? 0.25 : 0)
      if (!D) return { p: rect(c - w, c + w, z0, top), d: 0, m: win }
      if (rank) box(sto, f, c - w - 0.17, c + w + 0.17, z0 - 0.2, z0 - 0.02, 0, 0.12)
      if (rank) for (const s of [-1, 1]) bar(sto, f, [c + s * (w + 0.36), top + 0.2], [c + s * (w + 0.36), top + 0.36], 0.08, 0, 0.06)
      bar(sto, f, [c - w - 0.4, top + 0.36], [c + w + 0.4, top + 0.36], 0.08, 0, 0.06)
      sash(f, c, w, z0, top - 0.09, -0.15, rank, top)
      return { p: [[c - w, z0], [c + w, z0], [c + w, top - 0.09], [c, top], [c - w, top - 0.09]], d: -0.15, m: win }
    }
    if (o.style === 'state') { // full stone surrounds with apron and lintel
      const lo = q.r === 'wg' ? 3.42 : q.r === 'wu' ? 8.3 : 13.65, hi = q.r === 'wt' ? 15.6 : z1 + 0.42
      if (!D) return { p: q.r === 'wt' ? rect(c - w, c + w, z0, z1) : rect(c - 0.82, c + 0.82, lo, hi), d: 0, m: q.r === 'wt' ? win : sto, in: q.r === 'wt' ? [] : [{ p: rect(c - w, c + w, z0, z1), d: 0, m: win }] }
      sash(f, c, w, z0, z1, -0.12, rank)
      box(sto, f, c - 0.86, c + 0.86, z0 - 0.22, z0 - 0.06, 0.05, 0.16)
      if (q.r !== 'wt') box(sto, f, c - 0.95, c + 0.95, hi + 0.12, hi + 0.3, -0.02, 0.2)
      return { p: rect(c - 0.82, c + 0.82, lo, hi), d: 0.06, m: sto, in: [{ p: rect(c - w, c + w, z0, z1), d: -0.12, m: win, side: whi }] }
    }
    if (!D) return { p: rect(c - w, c + w, z0, z1), d: 0, m: win }
    sash(f, c, w, z0, z1, -0.12, rank)
    return { p: rect(c - w - 0.18, c + w + 0.18, z0 - 0.16, z1 + 0.2), d: rank ? 0.05 : 0, m: sto, in: [{ p: rect(c - w, c + w, z0, z1), d: -0.12, m: win, side: whi }] }
  }

  // =================================================================== walls
  /** One front from u0 to u1 with everything on it. */
  function side(f: Face, u0: number, u1: number, o: Side, extra: Cut[] = []) {
    const wall = o.style === 'prussia' ? whi : och, cut = [...o.wins.map((q: Win) => opening(f, o, q)), ...extra], corn = o.corn ?? 0.45
    const x = (p: number): [number, number] => [u0 - (o.fl ? p : 0), u1 + (o.fr ? p : 0)], zc = o.top - 0.1 - corn
    const mid = (c: Cut) => (c.p[0][1] + Math.max(...c.p.map((a: XY) => a[1]))) / 2
    if (!D) {
      const a = u0 + (o.ql ?? 0), b = u1 - (o.qr ?? 0), lv = [o.zp, ...o.str.flatMap((z: number) => [z - 0.13, z + 0.13]), zc]
      plane(sto, f, rect(u0, u1, Z0, o.zp), 0)
      for (let i = 0; i + 1 < lv.length; i++) if (i % 2) plane(sto, f, rect(a, b, lv[i], lv[i + 1]), 0)
      else relief(wall, f, rect(a, b, lv[i], lv[i + 1]), 0, cut.filter((c: Cut) => mid(c) > lv[i] && mid(c) < lv[i + 1]))
      if (corn) plane(o.style === 'prussia' ? bri : sto, f, rect(a, b, zc, o.top), 0)
      if (o.ql) plane(sto, f, rect(u0, a, o.zp, o.top), 0)
      if (o.qr) plane(sto, f, rect(b, u1, o.zp, o.top), 0)
      return
    }
    // the storeys are separate fields, so that the triangles stay short; the courses cover the joints
    const lv = [o.zp - 0.02, ...o.str, o.top]
    for (let i = 0; i + 1 < lv.length; i++) relief(wall, f, rect(u0, u1, lv[i], lv[i + 1]), 0, cut.filter((c: Cut) => mid(c) > lv[i] && mid(c) < lv[i + 1]))
    const [p0, p1] = x(0.08)
    relief(sto, f, rect(p0, p1, Z0, o.zp), 0.08, (o.cellar ?? []).map((v: number): Cut => { const c = ua(f, v); return { p: rect(c - 0.55, c + 0.55, o.zp - 0.85, o.zp - 0.3), d: -0.12, m: win } }))
    sto.quad(at(f, p0, o.zp, 0.08), at(f, p1, o.zp, 0.08), at(f, p1, o.zp, -0.02), at(f, p0, o.zp, -0.02))
    if (!o.fl) sto.quad(at(f, u0, Z0, 0), at(f, u0, Z0, 0.08), at(f, u0, o.zp, 0.08), at(f, u0, o.zp, 0))
    if (!o.fr) sto.quad(at(f, u1, Z0, 0.08), at(f, u1, Z0, 0), at(f, u1, o.zp, 0), at(f, u1, o.zp, 0.08))
    for (const z of o.str) box(sto, f, ...x(0.07), z - 0.13, z + 0.13, -0.02, 0.07)
    if (o.style === 'prussia' && !rankOf(o)) box(bri, f, u0, u1, o.top - 0.5, o.top, 0, 0.12, 't')
    else if (o.style === 'prussia') { // red brick corbels under the eaves
      box(bri, f, u0, u1, o.top - 0.28, o.top, 0, 0.14, 't')
      const n = Math.round((u1 - u0) / 0.62)
      for (let i = 0; i < n; i++) { const c = u0 + ((u1 - u0) * (i + 0.5)) / n; box(bri, f, c - 0.11, c + 0.11, o.top - 0.62, o.top - 0.27, -0.02, 0.12, 't') }
    } else if (corn) {
      box(sto, f, ...x(0.1), zc, zc + corn * 0.5, -0.02, 0.1, 't'); box(sto, f, ...x(0.24), zc + corn * 0.5, o.top, -0.02, 0.24, 't')
    }
    const quoin = (a: number, b: number, fa: boolean, fb: boolean) => box(sto, f, a - (fa ? 0.06 : 0), b + (fb ? 0.06 : 0), o.zp - 0.02, zc + 0.03, -0.02, 0.06, 'tb')
    if (o.ql) quoin(u0, u0 + o.ql, !!o.fl, false)
    if (o.qr) quoin(u1 - o.qr, u1, false, !!o.fr)
  }
  const wallAt = (a: XY, b: XY, o: Side, extra: Cut[] = []): Face => { const f = edgeFace(a, b); side(f, -f.half, f.half, o, extra); return f }

  // =================================================================== roofs
  /** A broken (mansard) roof: steep below, flat above; edges in `open` have no slope. */
  function mansard(plan: XY[], ze: number, inset: number | number[], zb: number, top: V3[], open: number[] = [], upper = true, gaps: Record<number, XY> = {}) {
    const n = plan.length, ov = plan.map((_: XY, i: number) => (open.includes(i) ? 0 : 0.35)), out = grow(plan, ov), th = 0.25
    const brk = grow(plan, plan.map((_: XY, i: number) => (open.includes(i) ? 0 : -(typeof inset === 'number' ? inset : inset[i]))))
    const V = (p: XY, z: number): V3 => [p[0], p[1], z]
    for (let i = 0; i < n; i++) {
      if (open.includes(i)) continue
      const j = (i + 1) % n, a = out[i], b = out[j], c = brk[i], d = brk[j], up: V3 = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2, 999]
      // a cross gable interrupts the steep slope between two plan coordinates
      const f = edgeFace(plan[i], plan[j]), g = gaps[i], ins = typeof inset === 'number' ? inset : inset[i], stops: [XY, XY, XY, XY][] = []
      if (!g) stops.push([a, b, c, d])
      else {
        const [l, r] = [ua(f, g[0]), ua(f, g[1])].sort((x: number, y: number) => x - y), q = (u: number, e: number): XY => { const v = at(f, u, 0, e); return [v[0], v[1]] }
        if (l > -f.half) stops.push([a, q(l, 0.35), c, q(l, -ins)])
        if (r < f.half) stops.push([q(r, 0.35), b, q(r, -ins), d])
        for (const [u, s] of [[l, 1], [r, -1]]) if (Math.abs(u) < f.half) facing(sla, [at(f, u, ze - th, 0.35), at(f, u, ze, 0.35), at(f, u, zb, -ins), at(f, u, ze - th, -ins)], at(f, u + s * 99, ze))
        sla.quad(at(f, l, ze - th, -ins), at(f, r, ze - th, -ins), at(f, r, zb, -ins), at(f, l, zb, -ins)) // behind the attic
      }
      for (const [a, b, c, d] of stops) {
        facing(sla, [V(a, ze), V(b, ze), V(d, zb), V(c, zb)], up)
        const w = (p: XY): XY => { const t = (p[0] - f.x) * f.nx + (p[1] - f.y) * f.ny; return [p[0] - f.nx * t, p[1] - f.ny * t] }, end = (p: XY, k: number, e: XY): XY => (p === out[k] ? plan[k] : w(e))
        sla.quad(V(a, ze - th), V(b, ze - th), V(b, ze), V(a, ze)); facing(sla, [V(end(a, i, a), ze - th), V(end(b, j, b), ze - th), V(b, ze - th), V(a, ze - th)], [up[0], up[1], -999])
      }
      if (!upper) continue
      const A = top[i], B = top[j], same = Math.hypot(A[0] - B[0], A[1] - B[1]) < 1e-6
      facing(sla, same ? [V(c, zb), V(d, zb), A] : [V(c, zb), V(d, zb), B, A], up)
      if (D) trim(c, d, zb)
    }
    return { out, brk }
  }
  /** The pale moulding along the break of a mansard roof. */
  function trim(a: XY, b: XY, z: number) {
    const f = edgeFace(a, b)
    ext(sto, f, [[-0.12, z - 0.14], [0.1, z - 0.14], [0.13, z + 0.07], [-0.12, z + 0.1]], -f.half - 0.1, f.half + 0.1, [3])
  }
  /** A dormer standing on the steep slope over face f: slope from d = 0.35 at ze to d = -inset at zb. */
  function dormer(f: Face, v: number, ze: number, zb: number, inset: number, glazed = true) {
    const u = ua(f, v), k = (inset + 0.35) / (zb - ze), dAt = (z: number) => 0.35 - (z - ze) * k, z0 = ze + 0.45, h = 1.22, hw = 0.5, zs = z0 + h, zt = zs + 0.32, d = dAt(z0) + 0.04
    const front: XY[] = [[u - hw, z0 - 0.02], [u + hw, z0 - 0.02], [u + hw, zs], [u, zt], [u - hw, zs]], P = (a: number, z: number, e: number) => at(f, a, z, e)
    const dt = Math.max(-inset - 0.5, dAt(zt + 0.05)) - 0.05, ds = dAt(zs) - 0.05
    if (!D) {
      if (glazed) relief(whi, f, front, d, [{ p: [[u - 0.34, z0 - 0.02], [u + 0.34, z0 - 0.02], [u + 0.34, zs - 0.12], [u - 0.34, zs - 0.12]], d, m: win }])
      else poly(whi, front.map(([a, z]: XY) => P(a, z, d)))
      for (const s of [-1, 1]) {
        facing(sla, [P(u + s * hw, z0 - 0.02, d), P(u + s * hw, zs, d), P(u, zt, dt)], P(u + s * 9, zs, d))
        facing(sla, [P(u + s * hw, zs, d), P(u, zt, d), P(u, zt, dt)], P(u + s, zt + 9, d))
      }
      return
    }
    // round-headed light in a white front, small swept roof
    const o = 0.13, lz = zs - 0.04
    relief(whi, f, front, d, [{ p: [[u - 0.32, z0 + 0.12], [u + 0.32, z0 + 0.12], [u + 0.32, lz - 0.16], [u, lz], [u - 0.32, lz - 0.16]], d: d - 0.1, m: win }])
    bar(whi, f, [u, z0 + 0.12], [u, lz], 0.07, d - 0.1, d - 0.04); for (const z of [z0 + 0.5, z0 + 0.86]) bar(whi, f, [u - 0.32, z], [u + 0.32, z], 0.05, d - 0.1, d - 0.04)
    for (const s of [-1, 1]) {
      const a = u + s * (hw + o), za = zs - 0.05, q: V3[] = [P(a, za, d + 0.12), P(u, zt + 0.06, d + 0.12), P(u, zt + 0.06, dt), P(a, za, dAt(za) - 0.05)]
      facing(sla, [P(u + s * hw, z0 - 0.02, d), P(u + s * hw, zs, d), P(u + s * hw, zs, ds)], P(u + s * 9, zs, d))
      facing(sla, q, P(u + s, zt + 9, d))
      const lo = (p: V3): V3 => [p[0], p[1], p[2] - 0.12]
      facing(whi, [q[0], q[1], lo(q[1]), lo(q[0])], P(u, z0, 99)); facing(sla, [q[0], q[3], lo(q[3]), lo(q[0])], P(u + s * 99, z0, 0)); facing(sla, q.map(lo), P(u, z0 - 99, d))
    }
  }
  /** A little round-windowed dormer on the upper slope: its front stands at plan point (x, y), z on the slope, looking `deg`. */
  function oculus(x: number, y: number, z: number, deg: number, slope = 0.75) {
    const f = faceAt(x, y, deg), hw = 0.45, h = 0.75, deep = (h + 0.1) / slope + 0.1, b = z - 0.12
    if (!D) {
      poly(whi, [at(f, -hw * 1.3, b), at(f, hw * 1.3, b), at(f, 0, z + h * 1.35)])
      for (const s of [-1, 1]) facing(sla, [at(f, s * hw * 1.3, b), at(f, 0, z + h * 1.35), at(f, 0, z + h * 1.35, -deep * 1.35)], at(f, s * 9, z + 9))
      return
    }
    const p: XY[] = [[-hw, b], [hw, b], [hw, z + 0.45], [hw * 0.55, z + h], [-hw * 0.55, z + h], [-hw, z + 0.45]], q = disc(0, z + 0.36, 0.25, 7)
    relief(whi, f, p, 0, [{ p: q, d: 0, m: sla }])
    for (let i = 1; i < 6; i++) { const a = p[i], c = p[(i + 1) % 6]; facing(sla, [at(f, a[0], a[1]), at(f, c[0], c[1]), at(f, c[0], c[1], -deep), at(f, a[0], a[1], -deep)], at(f, (a[0] + c[0]) * 9, (a[1] + c[1]) / 2 + (i > 1 && i < 5 ? 9 : 0), 0)) }
  }
  /** A cross gable standing on wall face f around u = c: wall up to ze, pediment to zr; the roof runs back `back` metres. */
  function crossGable(f: Face, c: number, hw: number, z0: number, ze: number, zr: number, back: number, cuts: Cut[], sides = 1.9, attic = true) {
    const ov = 0.3, P = (u: number, z: number, d: number) => at(f, c + u, z, d), k = (zr - ze) / (hw + 0.35)
    const wl: XY[] = [[c - hw, z0], [c + hw, z0], ...(attic ? [[c + hw, ze]] as XY[] : []), [c, zr - 0.1], ...(attic ? [[c - hw, ze]] as XY[] : [])]
    relief(och, f, wl, 0, cuts)
    for (const s of [-1, 1]) {
      const q: V3[] = [P(s * (hw + 0.35), ze, ov), P(0, zr, ov), P(0, zr, -back), P(s * (hw + 0.35), ze, attic ? -sides : 0)], lo = (p: V3): V3 => [p[0], p[1], p[2] - 0.22]
      facing(sla, q, P(s * 3, 99, 0)); facing(sla, q.map(lo), P(0, -99, 0)); facing(sto, [q[0], q[1], lo(q[1]), lo(q[0])], P(0, ze, 99)); facing(sla, [q[0], q[3], lo(q[3]), lo(q[0])], P(s * 99, ze, 0))
      if (attic) facing(sla, [P(s * hw, z0 - 0.5, 0), P(s * hw, ze, 0), P(s * hw, ze, -sides), P(s * hw, z0 - 0.5, -sides)], P(s * 99, ze, 0))
    }
    // raking and level cornices; the main cornice runs on under the attic
    if (attic) { box(sto, f, c - hw - 0.06, c + hw + 0.06, z0 - 0.17, z0 + 0.12, -0.02, D ? 0.3 : 0.24) }
    const w = 0.42, e = D ? 0.2 : 0.1
    strip(sto, f, [[c - hw - 0.2, zr - 0.36 - k * (hw + 0.2)], [c, zr - 0.36], [c + hw + 0.2, zr - 0.36 - k * (hw + 0.2)]], w, -0.02, e)
    box(sto, f, c - hw - 0.24, c + hw + 0.24, ze - 0.32, ze - 0.04, -0.02, D ? 0.27 : 0.17)
  }
  const chimney = (x: number, y: number, hx: number, hy: number, z0: number, z1: number, m: Part, deg = 0) => {
    post(m, x, y, hx, hy, z0, z1, deg, 't')
    if (D && m !== bri) post(sto, x, y, hx + 0.09, hy + 0.09, z1 - 0.3, z1 - 0.08, deg, 'tb')
  }

  // =================================================================== the wings' plans
  const xw = (y: number) => 32.2 + (-13.1 - y) * 0.0417, xe = (y: number) => 46.4 + (-12.5 - y) * 0.0432 // east wing
  const ys = (x: number) => -81.9 + (x + 7.4) * 0.0388, yn = (x: number) => -67.5 + (x + 2.5) * 0.0461 // south wing
  const cn = (x: number) => -30.1 + (x + 2.5) * 0.0508, cs = (x: number) => -37.2 + (x + 2.5) * 0.0506 // cloister range
  const XR = -37.2, XW = -16.95, XC = -2.5, YR = -28.95, YB = -78, YS = -91.5
  const ZE = 13.3, ZW = 17.35, th = 0.25, T = (ze: number) => ze - th + 0.1
  const res = (o: Partial<Side> & { wins: Win[] }): Side => ({ zp: 3.25, str: [8.12], top: T(ZE), style: 'plain', ...o })

  // =================================================================== north-west wing (abbot's residence, north side)
  {
    const nA = [-34.6, -31.6, -28.6, -25.6, -22.6, -19.6], sA = [-35.05, -31.95, -28.9, -25.9, -22.8, -19.75]
    wallAt([-17, -15.35], [XR, -15.35], res({ wins: D ? axes(nA, 'ng', 'nu') : axes(nA, 'nu'), fl: true, fr: true, zp: 3.4 }))
    wallAt([-17, -18.8], [-17, -15.35], res({ wins: [], fr: true, zp: 3.4 }))
    wallAt([XC, -18.8], [-17, -18.8], { zp: 3.6, str: [8.12], top: 17.75, corn: 0.35, style: 'plain', wins: axes([-15, -11.9, -8.8, -5.7], 'ng', 'nu', 'nt'), fl: true })
    wallAt([XR, -15.35], [XR, YR], res({ wins: [], fl: true, fr: true, qr: 0.7 }))
    // south front with its gabled risalit and portal
    const f = edgeFace([XR, YR], [XW, YR]), door = ua(f, -22.8)
    side(f, -f.half, f.half, res({ wins: axes(sA, 'ng', 'nu').filter((q: Win) => !(q.a === -22.8 && q.r === 'ng')), fl: true, ql: 0.7, rank: 2, cellar: [-31.95, -28.9, -25.9] }),
      [{ p: rect(door - 0.78, door + 0.78, 3.4, 6.75), d: D ? -0.25 : 0, m: whi, side: sto }])
    portalA(f, door, 6)
    const gz = 13.15, c = ua(f, -22.55)
    crossGable(f, c, 5.6, gz, 15.6, 19.05, 5, [...[-25.9, -22.8, -19.75].map((x: number): Cut => attic(f, ua(f, x))), round(f, ua(f, -22.7), 16.85)], 1.9)
    if (D) for (const s of [-1, 1]) for (let i = 0; i < 5; i++) { const w = i % 2 ? 0.45 : 0.8, a = c + s * 5.6; if (s < 0) box(sto, f, a - 0.05, a + w, 13.1 + i * 0.44, 13.1 + i * 0.44 + 0.42, -0.02, 0.05) }

    const zb = 16.85, zr = 20.6, R = [[-32, -22, zr], [XW, -22, zr]] as V3[]
    const pl: XY[] = [[XR, YR], [XW, YR], [-17, -15.35], [XR, -15.35]]
    mansard(pl, ZE, [1.75, 0, 1.65, 2], zb, [], [1], false, { 0: [-28.15, XW + 0.01] })
    const up = [0, 0, 999] as V3, kS = (zr - zb) / 5.2, kN = (zr - zb) / 5, zN = zb + 1.45 * kN, zS = zr - (6.95 + 0.9) * kS
    facing(sla, [[-35.2, -17, zb], [XW, -17, zb], R[1], R[0]], up)
    facing(sla, [[-35.2, -27.2, zb], [-35.2, -17, zb], R[0]], up)
    facing(sla, [[-35.2, -27.2, zb], [XW, -27.2, zb], R[1], R[0]], up)
    facing(sla, [[XW, -29.85, zS], [-4.15, -29.85, zS], [-4.15, -22.42, 20.3], [-4.39, -22, zr], [XW, -22, zr]], up)
    facing(sla, [[XW, -18.45, zN], [-2.56, -18.45, zN], [-4.39, -22, zr], [XW, -22, zr]], up)
    facing(sla, [[-17, -15, ZE - 0.15], [-17, -15, ZE], [-17, -17, zb], [-17, -18.8, zb + 1.8 * kN], [-17, -18.8, ZE - 0.15]], [99, -17, 15]); facing(sla, [[-17, -15, ZE - th], [-17, -15.35, ZE - th], [-17, -15.35, ZE - 0.15], [-17, -15, ZE - 0.15]], [99, -17, 15])
    facing(sla, [[XW, YR, 15], [XW, YR, zr - 6.95 * kS], [XW, -27.2, zb], [XW, -27.2, 15]], [-99, -28, 15]) // over the gable's roof
    // eaves of the taller north side
    sla.quad([-2.56, -18.45, zN - 0.24], [-17, -18.45, zN - 0.24], [-17, -18.45, zN], [-2.56, -18.45, zN])
    facing(sla, [[-2.15, -18.45, zN - 0.24], [-17, -18.45, zN - 0.24], [-17, -18.8, zN - 0.24], [-2.15, -18.8, zN - 0.24]], [-9, -18, -99])
    facing(sla, [[-17, -18.45, zN - 0.24], [-17, -18.45, zN], [-17, -18.8, zN + 0.2], [-17, -18.8, zN - 0.24]], [-99, -18, 18])
    if (D) { trim([-35.2, -27.2], [XW, -27.2], zb); trim([-17, -17], [-35.2, -17], zb); trim([-35.2, -17], [-35.2, -27.2], zb) }
    // the stair block between this wing and the corps de logis: a sheet roof behind the west wing's steep east slope
    facing(sla, [[-2.15, -29.9, ZW], [-2.15, -18.45, ZW], [-2.56, -18.45, zN], [-4.39, -22, zr], [-4.19, -22.42, 20.3], [-4.19, -29.9, 20.3]], [99, -25, 60])
    facing(sla, [[-8.2, -29.8, 19.6], [-4.19, -29.8, 20.3], [-4.19, -22.42, 20.3], [-8.2, -23.39, 19.6]], up)
    facing(sla, [[-8.2, -29.8, zr - 7.8 * kS], [-8.2, -29.8, 19.6], [-8.2, -23.39, 19.6]], [-99, -26, 18])
    sla.quad([-2.15, -30, ZW - th], [-2.15, -18.45, ZW - th], [-2.15, -18.45, ZW], [-2.15, -30, ZW])
    facing(sla, [[-2.15, -18.45, ZW - th], [-2.56, -18.45, ZW - th], [-2.56, -18.45, zN], [-2.15, -18.45, ZW]], [-2, 99, 17])
    facing(sla, [[-2.15, -30, ZW - th], [XC, -30, ZW - th], [XC, -18.45, ZW - th], [-2.15, -18.45, ZW - th]], [-2, -20, -99])

    const fN = faceAt(-27, -15.35, N), fW = faceAt(XR, -22, W)
    for (const x of nA) dormer(fN, x, ZE, zb, 1.65, D)
    for (const y of [-18.1, -20.9, -23.5, -26.4]) dormer(fW, y, ZE, zb, 2)
    for (const x of sA.slice(0, 3)) dormer(f, x, ZE, zb, 1.75)
    for (const x of [-31.6, -28.7, -25.7, -22.7, -19.7]) oculus(x, -18.1, zb + 1.1 * kN, N)
    for (const x of [-16.6, -13.8, -11, -8.4]) oculus(x, -19.6, zb + 2.6 * kN, N)
    for (const x of [-31.6, -28.7]) oculus(x, -26, zb + 1.2 * kS, S)
    oculus(-34.4, -22, zb + 0.95, W, 1.17)
    chimney(-21.5, -21.8, 0.45, 0.75, 19.8, 21.5, sla)
  }

  // =================================================================== corps de logis with its big stone risalit
  {
    const f = edgeFace([XW, YR], [XW, YB]), nA = run(-30.45, -2.755, 6), sA = run(-62.4, -2.755, 6)
    const o: Side = { zp: 3.35, str: [8.12, 12.95], top: T(ZW), corn: 0.6, style: 'state', wins: [], rank: 2 }
    side(f, -f.half, ua(f, -45.8), { ...o, wins: axes(nA, 'wg', 'wu', 'wt'), cellar: nA })
    side(f, ua(f, -60.9), f.half, { ...o, wins: axes(sA, 'wg', 'wu', 'wt'), cellar: sA })
    const above = (a: XY, b: XY) => { const g = edgeFace(a, b); plane(och, g, rect(-g.half, g.half, 13, T(ZW)), 0) }
    above([XC, cs(XC)], [XC, cn(XC)]); above([XC, -71], [XC, yn(XC)]) // only seen above the lower wings' roofs
    const eA = run(-39.6, -4.35, 7)
    wallAt([XC, yn(XC)], [XC, cs(XC)], { ...o, style: 'plain', zp: 4, wins: axes(half(eA), 'wg', 'wu', 'wt') })
    wallAt([XC, cn(XC)], [XC, -18.8], { ...o, style: 'plain', zp: 3.7, wins: axes([-21, -25.6], 'wg', 'wu', 'wt'), fr: true })
    plane(och, edgeFace([-8.2, YR], [XW, YR]), rect(-4.375, 4.375, 12.5, T(ZW)), 0)
    const pl: XY[] = [[XW, YB], [XC, YB], [XC, YR], [XW, YR]], zb = 20.9
    const n: V3 = [-9.95, -33.2, 25.8], s: V3 = [-9.5, -73, 25.8]
    mansard(pl, ZW, [1.7, 2.1, 1.15, 1.55], zb, [s, s, n, n])
    const g = faceAt(XC, -50, E)
    for (const y of [-32.2, -34.95, -37.7, -40.45, -43.2, -64.3, -67, -69.7, -72.4, -75.2]) dormer(f, y, ZW, zb, 1.55)
    for (const y of [-21, -26.5, -36.2, ...eA.slice(0, 6), -66.4]) dormer(g, y, ZW, zb, 2.1, D)
    for (const y of [-35.8, -40.8, -46.7, -59.7, -65, -70.5]) oculus(-13.7, y, zb + 1.5, W, 0.9)
    for (const y of [-37.5, -43.5, -49.6, -55.8, -62, -67.7]) oculus(-6.2, y, zb + 1.55, E, 0.9)
    oculus(-10.1, -30.9, zb + 1.25, N, 1.5); oculus(-9.4, -75.3, zb + 1.5, S, 1.4)
    chimney(-9, -61.6, 1.1, 0.75, 23.9, 26.5, sla)
    risalit()
  }

  // =================================================================== east and south wings: one roof round the corner
  {
    const W4 = -9.7, pl: XY[] = [[xe(-79.7), ys(49.3)], [46.4, -12.5], [32.2, -13.1], [xw(yn(34.4)), yn(34.4)], [W4, yn(W4)], [W4, ys(W4)]]
    const zb = 17.1, zr = 21.3, a: V3 = [39.75, -19, zr], c: V3 = [41.75, (yn(41.75) + ys(41.75)) / 2, zr], d: V3 = [W4, (yn(W4) + ys(W4)) / 2, zr]
    const { brk } = mansard(pl, ZE, 1.75, zb, [c, a, a, c, d, d], [4], true, { 0: [-52.2, -39.8] })
    // the roof's west end stands free over the flat strip beside the south-west wing
    facing(sla, [[W4, brk[5][1], zb], d, [W4, brk[4][1], zb]], [-99, -75, 19]); facing(sla, [[W4, ys(W4) - 0.35, ZE], [W4, brk[5][1], zb], [W4, brk[4][1], zb], [W4, -70, ZE]], [-99, -75, 15])
    const east = [-15.7, -19.4, -23.3, -27.2, -30.9, -34.6, -38.3], east2 = [-53.6, -57.4, -61.3, -65.2, -69.1, -73, -76.7], cy = -46
    const f = edgeFace([xe(-79.7), -79.7], [46.4, -12.5])
    const eo = (q: Partial<Side> & { wins: Win[] }): Side => res({ zp: 4.75, str: [8.65], ...q })
    const u = (y: number) => ua(f, y), m = (r: string): Win[] => [cy - 3.95, cy, cy + 3.95].map((v: number): Win => ({ a: v, r }))
    const door = u(cy)
    side(f, -f.half, f.half, eo({ wins: [...axes([...east, ...east2], 'eg', 'eu'), ...m('eg').filter((q: Win) => q.a !== cy)], fl: true, fr: true, ql: 0.95, qr: 0.95, rank: 2 }), [
      ...m('eu').map((q: Win): Cut => segment(f, u(q.a), 9.7, 12.15)), { p: rect(door - 0.8, door + 0.8, 4.8, 7.7), d: D ? -0.25 : 0, m: whi, side: sto }])
    portalE(f, door)
    crossGable(f, door, 5.95, 13.15, 13.35, 17.75, 5.5, [], 0, false)
    for (const s of [-1, 1]) pilaster(f, door + s * 5.65, 0.52, 4.7, 13.05)
    armsE(f, door)
    // north front of the treasury with its two doors, and the corner pilaster with a broken pediment
    const n = edgeFace([46.4, -12.5], [32.2, -13.1])
    side(n, -n.half, n.half, eo({ wins: axes([40.55, 38.5], 'eu'), str: [], fl: true, fr: true, ql: 0.95, rank: 2 }), [40.55, 38.5].map((x: number): Cut => { const q = ua(n, x); return { p: rect(q - 0.6, q + 0.6, 4.8, 7.75), d: D ? -0.45 : 0, m: whi, side: sto } }))
    if (D) for (const x of [40.55, 38.5]) { const q = ua(n, x); strip(sto, n, [[q - 0.72, 4.75], [q - 0.72, 7.87], [q + 0.72, 7.87], [q + 0.72, 4.75]], 0.24, -0.02, 0.07); box(whi, n, q - 0.6, q + 0.6, 7.05, 7.15, -0.45, -0.38) }
    for (const [g, s] of [[f, 1], [n, -1]] as [ReturnType<typeof edgeFace>, number][]) { // the corner piece
      const e = s * g.half
      if (D) pilaster(g, e - s * 0.48, 0.48, 4.7, 13.05, true)
      const h = 0.55, q: XY[] = s > 0 ? [[e - 1.9, 12.98], [e + 0.45, 12.98], [e + 0.45, 13.1 + h]] : [[e - 0.45, 12.98], [e + 1.9, 12.98], [e - 0.45, 13.1 + h]]
      plate(sto, g, q, -0.2, 0.45)
      const t = [at(g, q[0][0], 13, 0.45), at(g, q[1][0], 13, 0.45), at(g, q[1][0], 13, -0.2), at(g, q[0][0], 13, -0.2)]
      facing(sto, t.map((p: V3): V3 => [p[0], p[1], 12.98]), [t[0][0], t[0][1], -99])
    }
    const wA = [-39.6, -43.2, -46.9, -50.5, -54.2, -57.9, -61.5], wN = [-16.2, -19.7, -23.3, -26.8]
    wallAt([xw(-13.1), -13.1], [xw(cn(32.9)), cn(32.9)], eo({ wins: axes(wN, 'eg', 'eu'), fl: true }))
    wallAt([xw(cs(33.1)), cs(33.1)], [xw(yn(34.4)), yn(34.4)], eo({ wins: axes(half(wA), 'eg', 'eu') }))
    const g = edgeFace([xw(-13.1), -13.1], [xw(-65.8), -65.8])
    for (const y of [...wN, -36.8, -40.3, -43.6, -46.9, -50.5, -54.2, -57.9, -61.6]) dormer(g, y, ZE, zb, 1.75, D)
    for (const y of [...east, ...east2]) dormer(f, y, ZE, zb, 1.75)
    for (const x of [40.55, 38.4]) dormer(n, x, ZE, zb, 1.75)
    for (const y of [-22.8, -36.3, -43.2, -50, -57.6, -64.3]) oculus(xw(y) + 3.9, y, zb + 1.7, W, 0.78)
    for (const y of [-22.5, -30.5, -37.6, -53, -61, -69]) oculus(xe(y) - 3.6, y, zb + 1.45, E, 0.78)
    oculus(39.4, -15.6, zb + 0.95, N, 0.95)
    chimney(39.6, -20.6, 0.55, 0.75, 20.5, 21.9, sla); chimney(41.6, -69.3, 1.4, 0.85, 20, 23, sto, 2.4); chimney(35.3, -73.5, 1.65, 0.95, 20, 22.9, sto, 2.4)

    // south wing
    const dA = run(-5.2, 3.63, 15).filter((x: number) => Math.abs(x - 34.7) > 1.5), nn = [3.2, 6.7, 10.2, 13.9, 17.6, 21.5, 25.4, 29.4]
    const fs = wallAt([-7.4, ys(-7.4)], [xe(-79.7), ys(49.3)], eo({ zp: 4.5, wins: axes(dA, 'eg', 'eu'), fr: true, qr: 0.95 }))
    const fn = wallAt([xw(yn(34.4)), yn(34.4)], [XC, yn(XC)], eo({ wins: axes(half([-0.4, ...nn, 33]), 'eg', 'eu') }))
    for (const x of dA) dormer(fs, x, ZE, zb, 1.75, true)
    for (const x of nn) dormer(fn, x, ZE, zb, 1.75, D)
    for (const x of [2.8, 10, 17.2, 24.3, 31.4, 38.5]) oculus(x, ys(x) + 3.6, zb + 1.45, S, 0.78)
    for (const x of [10.3, 21.7, 33.5]) oculus(x, yn(x) - 3.3, zb + 1.2, N, 0.78)

    // cloister range between the courts
    const co = eo({ zp: 4.5, wins: [] }), r0: XY[] = [[-4, cn(-4)], [-4, cs(-4)], [35, cs(35)], [35, cn(35)]], y0 = (cn(-4) + cs(-4)) / 2, y1 = (cn(35) + cs(35)) / 2
    mansard(r0, ZE, [0, 1.7, 0, 1.7], 15.95, [[-4, y0, 17.15], [-4, y0, 17.15], [35, y1, 17.15], [35, y1, 17.15]], [0, 2])
    const cA = [3, 7.45, 11.9, 16.4, 20.8, 25.2, 29.4], bA = [1.6, 5, 8.4, 11.8, 15.3, 18.9, 22.3, 25.7, 29.2]
    const kn = wallAt([xw(cn(32.9)), cn(32.9)], [XC, cn(XC)], { ...co, wins: axes(bA, 'eg', 'eu') }), ks = wallAt([XC, cs(XC)], [xw(cs(33.1)), cs(33.1)], { ...co, wins: axes(half(cA), 'eg', 'eu') })
    for (const x of cA) dormer(ks, x, ZE, 15.95, 1.7, D)
    for (const x of [5, 11, 19, 25]) { // wide flat-roofed dormers to the church
      const u = ua(kn, x)
      box(sla, kn, u - 1, u + 1, 13.7, 15.75, -2.4, -0.1, 'b')
      box(whi, kn, u - 0.78, u + 0.78, 14.15, 15.5, -0.12, -0.02)
      if (D) box(win, kn, u - 0.66, u - 0.05, 14.27, 15.38, -0.02, 0.04), box(win, kn, u + 0.05, u + 0.66, 14.27, 15.38, -0.02, 0.04)
    }
  }

  // =================================================================== south-west wing
  {
    const wA = [-80.3, -83.25, -86.2, -89.2], sA = [-34.6, -31.5, -28.6, -25.4, -22.4, -19.4, -16.1, -13.1, -10], nA = [-34.75, -31.65, -28.6, -25.5, -22.4, -19.4]
    const nf = wallAt([XW, YB], [XR, YB], res({ wins: axes(nA, 'ng', 'nu').filter((q: Win) => !(q.a === -22.4 && q.r === 'ng')), fr: true, qr: 0.9, rank: 2 }), [doorCut(ua(faceAt((XW + XR) / 2, YB, N), -22.4))])
    const wf = wallAt([XR, YB], [XR, YS], res({ wins: axes(wA, 'ng', 'nu'), fl: true, fr: true, ql: 0.9, qr: 0.9, zp: 3.1, rank: 2 }))
    const sf = wallAt([XR, YS], [-7.4, YS], res({ wins: axes(sA, 'ng', 'nu').filter((q: Win) => !(q.a === -22.4 && q.r === 'ng')), fl: true, fr: true, ql: 0.9, qr: 0.9 }), [doorCut(ua(faceAt((XR - 7.4) / 2, YS, S), -22.4))])
    const ef = wallAt([-7.4, YS], [-7.4, ys(-7.4)], res({ wins: axes([-89.3, -86.3, -83.4], 'ng', 'nu'), fl: true, ql: 0.9, zp: 3.9 }))
    portalA(nf, ua(nf, -22.4), 5); portalA(sf, ua(sf, -22.4), 3) // the ground rises to the south
    const zb = 17.1, zr = 21.4, a: V3 = [-32, -84.4, zr], b: V3 = [-13, -84.4, zr]
    mansard([[XR, YB], [XR, YS], [-7.4, YS], [-7.4, YB]], ZE, [1.6, 1.7, 1.7, 1.6], zb, [a, a, b, b], [], true, { 1: [-27.85, -16.95], 3: [-27.95, -17.05] })
    // flat sheet strip between this wing, the corps de logis and the south wing
    const st: XY[] = [[-17.3, -80], [-9.7, -80], [-9.7, -77.6], [-17.3, -77.6]]
    lid(sla, st, 17.46); lid(sla, st, 17.22, false); for (let i = 0; i < 4; i++) { const p = st[i], q = st[(i + 1) % 4]; sla.quad([...p, 17.22] as V3, [...q, 17.22] as V3, [...q, 17.46] as V3, [...p, 17.46] as V3) }
    plane(och, faceAt(XW, -79, W), rect(-1, 1, 12.9, 17.3), 0)
    for (const [f, xs, c] of [[nf, [-25.5, -22.4, -19.4], -22.5], [sf, [-25.4, -22.4, -19.4], -22.4]] as [Face, number[], number][])
      crossGable(f, ua(f, c), 5.45, 13.15, 15.6, 19.15, 5, [...xs.map((x: number) => attic(f, ua(f, x))), round(f, ua(f, c), 16.85)], 1.8)
    for (const x of nA.slice(0, 3)) dormer(nf, x, ZE, zb, 1.6)
    for (const y of wA) dormer(wf, y, ZE, zb, 1.6)
    for (const x of [...sA.slice(0, 3), ...sA.slice(6)]) dormer(sf, x, ZE, zb, 1.7)
    for (const y of [-89.3, -86.3, -83.4]) dormer(ef, y, ZE, zb, 1.7)
    const k = (zr - zb) / 4.8
    for (const x of [-31.9, -25.5]) oculus(x, -81, zb + 1.4 * k, N, k)
    for (const x of [-31.8, -29, -16.1, -13.2]) oculus(x, -88.4, zb + 1.4 * k, S, k)
    oculus(-34.5, -84.6, zb + 1.35, W, 1.19); oculus(-10.2, -84.6, zb + 1.2, E, 1.1)
  }

  // =================================================================== Prussian wing, its tower and the link
  {
    const x0 = -73.25, x1 = -40.3, yN = -14.75, ax = run(-67.9, 3.13, 8), zE = 13.8, zr = 18.8
    const po = (q: Partial<Side> & { wins: Win[] }): Side => ({ zp: 2.45, str: [], top: T(zE), corn: 0.5, style: 'prussia', ...q })
    const f = edgeFace([x0, YR], [x1, YR])
    side(f, ua(f, -71.5), f.half, po({ wins: [...axes(ax, 'pg', 'pu', 'pt'), { a: -43.5, r: 'pg' }], cellar: [...ax.slice(1), -43.5].slice(0, 7), rank: 1, fr: false }))
    wallAt([x1, yN], [x0, yN], po({ wins: axes(half(run(-70.2, 3.13, 9)), 'pg', 'pu', 'pt'), zp: 2.3, fr: true, fl: true }))
    wallAt([x0, yN], [x0, YR], po({ wins: axes([-18], 'pg', 'pu', 'pt'), zp: 2.2, fl: true, rank: 1 }))
    const eg = edgeFace([x1, YR], [x1, yN]), yr = -21.85, zl = (y: number) => zE + ((y < yr ? y - YR + 0.35 : yN + 0.35 - y) * (zr - zE)) / 7.45 - 0.12
    poly(whi, [at(eg, -eg.half, Z0), at(eg, eg.half, Z0), at(eg, eg.half, zl(yN)), at(eg, ua(eg, yr), zl(yr)), at(eg, -eg.half, zl(YR))])
    // tiled roof: hipped to the west, a gable to the east
    const A: V3 = [-65.2, yr, zr], B: V3 = [x1 + 0.12, yr, zr], o = 0.35, up: V3 = [-60, -21, 999], e = [[x0 - o, YR - o], [x1 + 0.12, YR - o], [x1 + 0.12, yN + o], [x0 - o, yN + o]] as XY[], V = (p: XY, z: number): V3 => [p[0], p[1], z]
    facing(sla, [V(e[0], zE), V(e[1], zE), B, A], up); facing(sla, [V(e[2], zE), V(e[3], zE), A, B], up); facing(sla, [V(e[3], zE), V(e[0], zE), A], up)
    for (const [i, j] of [[0, 1], [2, 3], [3, 0]]) sla.quad(V(e[i], zE - th), V(e[j], zE - th), V(e[j], zE), V(e[i], zE))
    const pp: XY[] = [[x0, YR], [x1, YR], [x1, yN], [x0, yN]]
    for (const [i, j] of [[0, 1], [2, 3], [3, 0]]) facing(sla, [V(pp[i], zE - th), V(pp[j], zE - th), V(e[j], zE - th), V(e[i], zE - th)], [-60, -21, -99])
    for (const s of [0, 1]) { const p = s ? e[2] : e[1], q = [x1, p[1]] as XY; facing(sla, [V(p, zE - th), V(p, zE), B, [B[0], B[1], zr - th]], [99, -21, 15]); facing(sla, [V(p, zE - th), [B[0], B[1], zr - th], [x1, yr, zr - th], V(q, zE - th)], [x1, s ? 99 : -99, -99]) }
    chimney(-67.2, -21.9, 0.42, 1.4, 16, 19.8, bri); chimney(-59.9, -22, 0.3, 0.8, 18, 19.8, bri)
    if (D) for (const x of [-63, -57.6, -52.3, -45.9]) { const z = zE + ((-24.6 - YR + o) * 5) / 7.45, k = 5 / 7.45; const q: V3[] = [[x - 0.3, -25, z - 0.4 * k + 0.07], [x + 0.3, -25, z - 0.4 * k + 0.07], [x + 0.3, -24.2, z + 0.4 * k + 0.07], [x - 0.3, -24.2, z + 0.4 * k + 0.07]], lo = (p: V3): V3 => [p[0], p[1], p[2] - 0.15]; facing(win, q, up); q.forEach((a: V3, i: number) => { const b = q[(i + 1) % 4]; sla.quad(lo(a), lo(b), b, a) }) }
    // stair annex on the west side
    post(whi, -73.8, -23.05, 0.7, 1.65, Z0, 12.75, 0, ''); post(sla, -73.8, -23.05, 0.85, 1.8, 12.75, 12.95, 0, 'tb')
    // tower turned by 45 degrees
    const tx = -73.6, ty = -28.85, h = 2.42
    for (let i = 0; i < 4; i++) {
      const t = shift(faceAt(tx, ty, 45 + 90 * i), 0, h)
      const c: Cut[] = []
      if (i !== 0) {
        const lt = (u: number, z0: number, z1: number, w: number) => {
          if (D) { sash(t, u, w, z0, z1 - w, -0.16, 1, z1); box(sto, t, u - w - 0.2, u + w + 0.2, z0 - 0.2, z0 - 0.02, 0, 0.1); strip(sto, t, arch(u, w + 0.13, z1 - w, z1 - w, z1 + 0.13, 4), 0.26, -0.02, 0.05) }
          c.push({ p: D ? arch(u, w, z0, z1 - w, z1, 4) : [[u - w, z0], [u + w, z0], [u + w, z1 - w], [u, z1], [u - w, z1 - w]], d: D ? -0.16 : 0, m: win })
        }
        if (D || i > 1) { for (const u of [-0.78, 0, 0.78]) lt(u, 14.95, 16.45, 0.27); for (const u of [-0.45, 0.45]) lt(u, 12.05, 13.5, 0.27) } // the low model joins the lights on the street side
        else c.push({ p: rect(-1, 1, 14.95, 16.4), d: 0, m: win }, { p: rect(-0.7, 0.7, 12.05, 13.4), d: 0, m: win })
        lt(0, 8.2, 10, 0.42); lt(0, 4.6, 6.4, 0.42)
        c.push({ p: disc(0, 18.55, 0.42, D ? 14 : 6), d: D ? -0.16 : 0, m: win }); if (D) bar(whi, t, [-0.42, 18.55], [0.42, 18.55], 0.07, -0.16, -0.1)
      }
      relief(whi, t, rect(-h, h, 2.6, 19.65), 0, c)
      const pd = D ? 0.08 : 0, dr: Cut[] = i === 3 ? [{ p: rect(-0.7, 0.4, Z0, 2.1), d: pd - (D ? 0.3 : 0), m: bri }] : []
      relief(sto, t, rect(-h - pd, h + pd, Z0, 2.6), pd, dr); if (D) sto.quad(at(t, -h - pd, 2.6, pd), at(t, h + pd, 2.6, pd), at(t, h, 2.6, 0), at(t, -h, 2.6, 0))
      // brick parapet with merlons on a corbelled course
      const q = h + 0.14, zc = 19.55, zd = 21, zm = 21.65, m = D ? 5 : 4, w = (2 * q) / (2 * m - 1)
      if (D) { ext(sto, t, [[-0.02, zc - 0.28], [0.1, zc - 0.28], [0.18, zc + 0.02], [-0.02, zc + 0.02]], -h - 0.1, h + 0.1, [2, 3]); for (let k = 0; k < 9; k++) { const u = -h + (2 * h * (k + 0.5)) / 9; box(sto, t, u - 0.09, u + 0.09, zc - 0.5, zc - 0.26, -0.02, 0.1, 't') } }
      const top: XY[] = []; for (let k = 0; k < m; k++) { const a = -q + 2 * w * k; top.push([a, k ? zd : zm], ...(k ? [[a, zm]] as XY[] : []), [a + w, zm], ...(k < m - 1 ? [[a + w, zd]] as XY[] : [])) }
      const out: XY[] = [[-q, zc], [q, zc], ...[...top].reverse()], it = h - 0.22
      plane(bri, t, out, 0.14)
      plane(bri, { ...shift(t, 0, -0.22), nx: -t.nx, ny: -t.ny }, [[-it, 20.4], [it, 20.4], ...[...top].reverse().map(([a, z]: XY): XY => [Math.max(-it, Math.min(it, a)), z])].filter((p: number[], k: number, l: number[][]) => k === 0 || Math.hypot(p[0] - l[k - 1][0], p[1] - l[k - 1][1]) > 1e-6) as XY[], 0)
      for (let k = 0; k + 1 < top.length; k++) { const [a, za] = top[k], [b, zb2] = top[k + 1], ai = Math.max(-it, Math.min(it, a)), bi = Math.max(-it, Math.min(it, b)); facing(bri, [at(t, a, za, 0.14), at(t, b, zb2, 0.14), at(t, bi, zb2, -0.22), at(t, ai, za, -0.22)], za === zb2 ? at(t, a, 99) : at(t, (a + b) / 2 + (zb2 > za ? -9 : 9), za)) }
      facing(sto, [at(t, -q, zc, 0.14), at(t, q, zc, 0.14), at(t, h, zc, 0), at(t, -h, zc, 0)], at(t, 0, -99))
    }
    post(sla, tx, ty, h - 0.1, h - 0.1, 20.2, 20.42, 45, 't')
    post(sto, tx, ty, 0.06, 0.06, 20.4, 26.5, 0, 't')
    // slate passage from the tower into the roof
    post(sla, -70.35, -25.6, 2.45, 1.6, 13.4, 16.9, 45, 't')

    // the low link: a gate arch and one window, flat roof; a higher brick-faced part behind
    const l = edgeFace([x1, YR], [XR, YR]), c0 = -0.12, ar = arch(c0, 1.28, 2.4, 4.25, 5.53, D ? 8 : 4), sh: Side = po({ wins: [], zp: 0 })
    const wz: Row = [7.1, 8.5]
    ROW.lk = wz
    relief(whi, l, rect(-l.half, l.half, Z0, 10.7), 0, [opening(l, { ...sh, rank: 1 }, { a: -38.75, r: 'lk', w: 0.5 }), { p: ar, d: D ? -1.1 : -0.5, m: whi, in: [{ p: arch(c0 - 0.3, 0.95, 2.4, 3.95, 4.9, D ? 8 : 4), d: D ? -1.25 : -0.5, m: bri }] }])
    if (D) { bar(whi, l, [-l.half + 0.1, 6], [l.half - 0.1, 6], 0.12, 0, 0.06); for (const s of [-0.95, -0.32, 0.32, 0.95]) bar(sla, l, [c0 - 0.3 + s * 0.98, 2.4], [c0 - 0.3 + s * 0.98, 3.95], 0.05, -1.25, -1.19) }
    box(sla, l, -l.half, l.half, 10.62, 10.9, -0.02, 0.3)
    sla.quad(at(l, -l.half, 10.9, 0.3), at(l, l.half, 10.9, 0.3), at(l, l.half, 10.95, -3.1), at(l, -l.half, 10.95, -3.1))
    for (let i = 0; i < (D ? 5 : 1); i++) { const z = 2.46 - i * 0.2; box(sto, l, -1.5, 1.45, Z0, z, i ? 1.1 + (i - 1) * 0.32 : D ? -1.05 : -0.45, 1.1 + i * 0.32, 'b') }
    const bk: XY[] = [[x1, -25.9], [XR, -25.9], [XR, -16], [x1, -16]], hz = [14.1, 12.9, 12.9, 14.1]
    bri.quad(V(bk[0], 10.8), V(bk[1], 10.8), V(bk[1], 11.7), V(bk[0], 11.7)); sla.quad(V(bk[0], 11.7), V(bk[1], 11.7), V(bk[1], hz[1]), V(bk[0], hz[0])); whi.quad(V(bk[2], Z0), V(bk[3], Z0), V(bk[3], hz[3]), V(bk[2], hz[2]))
    const rf = bk.map((p: XY, i: number): V3 => [p[0], p[1] + (i < 2 ? -0.25 : 0.25), hz[i] + 0.1])
    facing(sla, rf, [-38, -20, 99]); for (const [i, j] of [[0, 1], [2, 3]]) { const lo = (p: V3): V3 => [p[0], p[1], p[2] - 0.22]; facing(sla, [rf[i], rf[j], lo(rf[j]), lo(rf[i])], [-38, i ? 99 : -99, 14]); facing(sla, [lo(rf[i]), lo(rf[j]), [bk[j][0], bk[j][1], rf[j][2] - 0.22], [bk[i][0], bk[i][1], rf[i][2] - 0.22]], [-38, -20, -99]) }
  }
  return { och, sto, sla, whi, bri, win }

  // =================================================================== pieces
  function doorCut(u: number): Cut { return { p: rect(u - 0.78, u + 0.78, 3.4, 6.75), d: D ? -0.25 : 0, m: whi, side: sto } }
  function attic(f: Face, u: number): Cut {
    const [z0, z1] = ROW.nt, w = 0.62
    if (!D) return { p: rect(u - w, u + w, z0, z1), d: 0, m: win }
    sash(f, u, w, z0, z1, -0.12, 1)
    return { p: rect(u - w - 0.18, u + w + 0.18, z0 - 0.14, z1 + 0.2), d: 0.05, m: sto, in: [{ p: rect(u - w, u + w, z0, z1), d: -0.12, m: win, side: whi }] }
  }
  function round(f: Face, u: number, z: number): Cut {
    if (!D) return { p: disc(u, z, 0.55, 6), d: 0, m: win }
    for (const a of [0, 1, 2]) { const t = (a * Math.PI) / 3 + 0.5; bar(whi, f, [u - 0.4 * Math.cos(t), z - 0.4 * Math.sin(t)], [u + 0.4 * Math.cos(t), z + 0.4 * Math.sin(t)], 0.06, -0.12, -0.06) }
    return { p: disc(u, z, 0.66, 16), d: 0.06, m: sto, in: [{ p: disc(u, z, 0.4, 16), d: -0.12, m: win }] }
  }
  /** A window with a flat curved head (the state rooms of the east risalit). */
  function segment(f: Face, u: number, z0: number, z1: number): Cut {
    const w = 0.68, p = (a: number, l: number, r: number): XY[] => [[u - w - a, z0 - l], [u + w + a, z0 - l], [u + w + a, z1 - 0.22 + a], [u + (w + a) * 0.5, z1 - 0.05 + r], [u, z1 + r], [u - (w + a) * 0.5, z1 - 0.05 + r], [u - w - a, z1 - 0.22 + a]]
    if (!D) return { p: rect(u - w, u + w, z0, z1 - 0.05), d: 0, m: win }
    sash(f, u, w, z0, z1 - 0.22, -0.12, 2, z1); box(sto, f, u - w - 0.28, u + w + 0.28, z0 - 0.26, z0 - 0.1, 0.05, 0.16)
    return { p: p(0.17, 0.12, 0.18), d: 0.05, m: sto, in: [{ p: p(0, 0, 0), d: -0.12, m: win, side: whi }] }
  }
  /** A flat pilaster with base, necking and an architrave block. */
  function pilaster(f: Face, u: number, hw: number, z0: number, z1: number, corner = false) {
    const d = corner ? 0.1 : 0.14
    box(sto, f, u - hw, u + hw, z0, z1, -0.02, D ? d : 0.1, 'tb')
    if (!D) return
    box(sto, f, u - hw - 0.08, u + hw + 0.08, z0, z0 + 0.5, -0.02, d + 0.08, 'b')
    for (const [a, b, e] of [[z1 - 1.75, z1 - 1.55, 0.1], [z1 - 1.5, z1 - 1.25, 0.16], [z1 - 0.18, z1, 0.12]]) box(sto, f, u - hw - e, u + hw + e, a, b, -0.02, d + e)
    for (let i = -1; i <= 1; i++) box(sto, f, u + i * hw * 0.55 - 0.07, u + i * hw * 0.55 + 0.07, z1 - 1.1, z1 - 0.35, d, d + 0.06)
  }
  /** Portal of the side wings: stone jambs, a carved crest between two scrolls, steps. */
  function portalA(f: Face, u: number, n: number) {
    if (!D) {
      for (const s of [-1, 1]) box(sto, f, u + s * 1.05 - 0.27, u + s * 1.05 + 0.27, 3.25, 6.75, -0.02, 0.14, 'b')
      plate(sto, f, [[u - 1.4, 6.75], [u + 1.4, 6.75], [u + 1.7, 8.1], [u, 9.05], [u - 1.7, 8.1]], -0.02, 0.22)
      box(sto, f, u - 1.5, u + 1.5, Z0, 3.35, -0.1, 0.4 + n * 0.28, 'b')
      return
    }
    for (const s of [-1, 1]) { box(sto, f, u + s * 1.04 - 0.28, u + s * 1.04 + 0.28, 3.2, 6.8, -0.02, 0.18, 'b'); box(sto, f, u + s * 1.12 - 0.3, u + s * 1.12 + 0.3, 6.35, 7.35, -0.02, 0.26); box(sto, f, u + s * 1.06 - 0.34, u + s * 1.06 + 0.34, 3.2, 3.6, -0.02, 0.24, 'b') }
    box(sto, f, u - 1.35, u + 1.35, 6.72, 7.3, -0.02, 0.16)
    plate(sto, f, [[u - 1.2, 7.3], [u + 1.2, 7.3], [u + 1.15, 8.1], [u + 0.62, 8.75], [u, 8.95], [u - 0.62, 8.75], [u - 1.15, 8.1]], -0.02, 0.2)
    for (const s of [-1, 1]) { strip(sto, f, [[u + s * 1.85, 7.45], [u + s * 1.62, 7.75], [u + s * 1.35, 8.25], [u + s * 0.95, 8.4]], 0.34, -0.02, 0.34, false, true); plate(sto, f, disc(u + s * 0.55, 8.1, 0.22, 8), 0.2, 0.32) }
    plate(sto, f, disc(u, 8.02, 0.42, 10).map(([a, z]: XY): XY => [a, 8.02 + (z - 8.02) * 1.25]), 0.2, 0.36); box(sto, f, u - 0.18, u + 0.18, 8.8, 9.15, -0.02, 0.3)
    box(whi, f, u - 0.78, u + 0.78, 5.72, 5.86, -0.25, -0.12); bar(sla, f, [u - 0.7, 6.3], [u + 0.7, 6.3], 0.72, -0.25, -0.19); bar(whi, f, [u, 5.9], [u, 6.7], 0.05, -0.19, -0.13); bar(sla, f, [u, 3.4], [u, 5.72], 0.04, -0.25, -0.19)
    for (const s of [-1, 1]) for (const [a, b] of [[3.65, 4.4], [4.6, 5.5]]) strip(sto, f, rect(u + s * 0.39 - 0.24, u + s * 0.39 + 0.24, a, b), 0.05, -0.25, -0.19, true)
    // n steps between cheeks
    const e = 0.9 + (n - 1) * 0.31, zb = 3.55 - (n - 1) * 0.2
    for (let i = 0; i < n; i++) box(sto, f, u - 1.15, u + 1.15, Z0, 3.35 - i * 0.2, i ? 0.7 + (i - 1) * 0.31 : -0.02, 0.7 + i * 0.31, 'blr')
    for (const s of [-1, 1]) { ext(sto, f, [[-0.02, Z0], [e, Z0], [e, zb], [0.75, 3.6], [-0.02, 3.6]], u + s * 1.35 - 0.2, u + s * 1.35 + 0.2, [0, 4]); strip(sla, f, [[u + s * 1.35, 3.6], [u + s * 1.35, 4.45]], 0.05, 0.6, 0.7, false, true) }
  }
  /** Garden portal of the east wing: pilasters, a frieze and a swept hood up to the window above. */
  function portalE(f: Face, u: number) {
    for (const s of [-1, 1]) box(sto, f, u + s * 1.12 - 0.28, u + s * 1.12 + 0.28, 4.7, 7.75, -0.02, D ? 0.16 : 0.12, 'b')
    box(sto, f, u - 1.4, u + 1.4, 7.7, 8.4, -0.02, D ? 0.18 : 0.14)
    plate(sto, f, [[u - 1.5, 8.38], [u + 1.5, 8.38], [u + 1.02, 8.95], [u + 0.92, 9.62], [u - 0.92, 9.62], [u - 1.02, 8.95]], -0.02, D ? 0.13 : 0.12)
    if (!D) return
    box(sto, f, u - 1.62, u + 1.62, 8.32, 8.52, -0.02, 0.34); box(whi, f, u - 0.8, u + 0.8, 6.6, 6.76, -0.25, -0.12)
    bar(sla, f, [u - 0.7, 7.22], [u + 0.7, 7.22], 0.8, -0.25, -0.19); for (const k of [-0.45, -0.15, 0.15, 0.45]) bar(whi, f, [u + k, 6.82], [u + k, 7.62], 0.04, -0.19, -0.13); bar(whi, f, [u - 0.7, 7.22], [u + 0.7, 7.22], 0.04, -0.19, -0.13)
    for (const s of [-1, 1]) for (const [a, b] of [[4.95, 5.6], [5.75, 6.45]]) strip(sto, f, rect(u + s * 0.39 - 0.25, u + s * 0.39 + 0.25, a, b), 0.05, -0.25, -0.19, true)
    for (const k of [-0.7, 0, 0.7]) strip(sto, f, [[u + k - 0.3, 8.22], [u + k, 8.02], [u + k + 0.3, 8.22]], 0.12, 0.17, 0.27)
    box(sto, f, u - 1.7, u + 1.7, Z0, 4.55, -0.02, 0.9, 'b')
  }
  /** Mitred coat of arms with its ribbon and tablet in the east pediment. */
  function armsE(f: Face, u: number) {
    const p: XY[] = [[u - 0.8, 14.35], [u + 0.8, 14.35], [u + 0.82, 15.9], [u + 0.45, 16.35], [u, 16.6], [u - 0.45, 16.35], [u - 0.82, 15.9]]
    if (!D) { plate(sto, f, p, -0.02, 0.12); plate(sto, f, rect(u - 1.9, u + 1.9, 14.75, 15.4), -0.02, 0.1); return }
    plate(sto, f, p, -0.02, 0.14); plate(sto, f, disc(u, 15.25, 0.55, 12).map(([a, z]: XY): XY => [a, 15.25 + (z - 15.25) * 1.15]), 0.14, 0.28); plate(sto, f, disc(u, 15.25, 0.3, 8), 0.28, 0.36)
    for (const s of [-1, 0, 1]) plate(sto, f, [[u + s * 0.48 - 0.2, 16.02], [u + s * 0.48 + 0.2, 16.02], [u + s * 0.48, 16.42 + (s ? 0 : 0.12)]], 0.14, 0.26)
    for (const s of [-1, 1]) { strip(sto, f, [[u + s * 0.8, 15.05], [u + s * 1.15, 14.85], [u + s * 1.45, 14.95], [u + s * 1.6, 15.3], [u + s * 1.95, 15.35]], 0.24, -0.02, 0.18, false, true); strip(sto, f, [[u + s * 1.9, 15.3], [u + s * 1.85, 14.55]], 0.2, -0.02, 0.12, false, true) }
    plate(sto, f, rect(u - 1.45, u + 1.45, 13.72, 14.3), -0.02, 0.16)
  }
  /** The stone centre of the court front: curved ground floor, four giant pilasters, swept gable, double flight of steps. */
  function risalit() {
    const f = faceAt(-18.05, -53.35, W), H = 7.75, back = -1.1, zc = 9, ze = 16.55, zt = 18.05
    const A = (n: number) => arch(0, 1.1, 3.72, 6.95, 7.6, n)
    const wd = (u: number, z0: number, z1: number, w: number, m: Part = sto, head = 0): Cut => {
      if (!D) return { p: rect(u - w, u + w, z0, z1), d: 0, m: win }
      sash(f, u, w, z0, z1 - head, -0.14, 2, z1)
      const g = (a: number): XY[] => head ? [[u - w - a, z0 - a * 0.8], [u + w + a, z0 - a * 0.8], [u + w + a, z1 - head + a * 0.6], [u + (w + a) * 0.55, z1 - head * 0.25 + a], [u, z1 + a], [u - (w + a) * 0.55, z1 - head * 0.25 + a], [u - w - a, z1 - head + a * 0.6]] : rect(u - w - a, u + w + a, z0 - a, z1 + a)
      return { p: g(0.2), d: 0.06, m, in: [{ p: g(0), d: -0.14, m: win, side: whi }] }
    }
    const up: Cut[] = [], lo: Cut[] = []
    const field = (u: number, w: number, z0: number, z1: number, cs: Cut[]): Cut => ({ p: rect(u - w, u + w, z0, z1), d: 0.06, m: sto, in: cs.map((c: Cut) => c.in![0]) })
    for (const s of [-4.8, 4.8]) {
      lo.push(wd(s, 4.65, 7.2, 0.66, sto, 0.35))
      const w = [wd(s, 9.6, 11.8, 0.64), wd(s, 14.25, 15.5, 0.62)]
      if (!D) { up.push(...w); continue }
      up.push(field(s, 0.88, 9.2, 15.75, w))
      box(sto, f, s - 1, s + 1, 12.6, 12.85, 0.04, 0.26); box(sto, f, s - 0.98, s + 0.98, 13.82, 13.98, 0.04, 0.22); box(sto, f, s - 1, s + 1, 9.27, 9.45, 0.04, 0.18); box(sto, f, s - 0.18, s + 0.18, 7.5, 8.05, 0.02, 0.2)
      strip(sto, f, [[s - 0.65, 13.7], [s - 0.35, 13.35], [s, 13.2], [s + 0.35, 13.35], [s + 0.65, 13.7]], 0.24, 0.04, 0.2, false, true); plate(sto, f, [[s - 0.25, 12.05], [s + 0.25, 12.05], [s + 0.32, 12.4], [s, 12.6], [s - 0.32, 12.4]], 0.04, 0.2)
    }
    const mid = [wd(0, 9.55, 11.7, 0.95, sto, 0.4), wd(0, 14.15, 15.4, 0.95)]
    if (D) up.push(field(0, 1.3, 9.2, 15.7, mid)); else up.push(...mid)
    const pil = [-6.85, -2.65, 2.65, 6.85], pw = [0.62, 0.45, 0.45, 0.62]
    if (!D) for (const [i, u] of pil.entries()) up.push({ p: rect(u - pw[i], u + pw[i], zc + 0.05, ze - 0.05), d: 0, m: sto })
    relief(sto, f, rect(-H, H, Z0, zc), 0, lo)
    relief(och, f, rect(-H, H, zc, ze), 0, up)
    plane(sto, f, rect(-H, H, ze, zt), 0)
    for (const s of [-1, 1]) facing(sto, [at(f, s * H, Z0), at(f, s * H, zt), at(f, s * H, zt, back), at(f, s * H, Z0, back)], at(f, s * 99, 9))
    // the bowed middle of the ground floor with the door
    const b: XY[] = D ? [[-3.75, 0], [-3.1, 0.28], [-2.35, 0.75], [-1.45, 0.95], [1.45, 0.95], [2.35, 0.75], [3.1, 0.28], [3.75, 0]] : [[-3.6, 0], [-1.7, 0.95], [1.7, 0.95], [3.6, 0]]
    const P = (q: XY, z: number, k = 1): V3 => at(f, q[0] * k, z, q[1] * k)
    for (let i = 0; i + 1 < b.length; i++) {
      const c = b[i], d = b[i + 1]
      if (Math.abs(c[0] + d[0]) > 1e-6) { sto.quad(P(c, Z0), P(d, Z0), P(d, zc), P(c, zc)) }
      else relief(sto, f, rect(c[0], d[0], Z0, zc), c[1], [{ p: A(D ? 6 : 3), d: D ? 0.45 : c[1], m: whi, side: sto }])
      const C = (q: XY, z: number): V3 => at(f, q[0] * 1.05, z, q[1] + (D ? 0.28 : 0.12)); sto.quad(C(c, 8.4), C(d, 8.4), C(d, zc), C(c, zc))
      facing(sto, [P(c, 8.4), P(d, 8.4), C(d, 8.4), C(c, 8.4)], at(f, 0, -99)); facing(sto, [C(c, zc), C(d, zc), P(d, zc + 0.12, 0.98), P(c, zc + 0.12, 0.98)], at(f, 0, 99))
    }
    poly(sto, b.map((q: XY) => P(q, zc + 0.12, 0.98)))
    if (D) {
      for (const s of [-1, 1]) { // columns beside the door, breaks of the cornice, side piers
        const v = at(f, s * 1.62, 0, 1.12); post(sto, v[0], v[1], 0.32, 0.32, 3.7, 4.55, 0, 't'); post(sto, v[0], v[1], 0.21, 0.21, 4.5, 8.05, 45, ''); post(sto, v[0], v[1], 0.21, 0.21, 4.5, 8.05, 0, ''); post(sto, v[0], v[1], 0.33, 0.33, 7.75, 8.5, 0, 'tb')
        box(sto, f, s * 6.85 - 0.95, s * 6.85 + 0.95, Z0, 8.45, -0.02, 0.2, 't')
      }
      box(sto, f, -H - 0.12, -3.7, 8.4, 9.05, -0.02, 0.34); box(sto, f, 3.7, H + 0.12, 8.4, 9.05, -0.02, 0.34)
      bar(sla, f, [-0.98, 7.02], [0.98, 7.02], 0.55, 0.45, 0.51); for (const s of [-1, 1]) for (const [a, z] of [[3.95, 4.9], [5.1, 6.45]]) strip(sto, f, rect(s * 0.53 - 0.36, s * 0.53 + 0.36, a, z), 0.06, 0.45, 0.51, true)
      bar(sla, f, [0, 3.72], [0, 6.7], 0.04, 0.45, 0.51); for (const u of [-0.6, -0.2, 0.2, 0.6]) bar(whi, f, [u, 6.78], [u, 7.27], 0.05, 0.51, 0.57)
      // giant pilasters with bases and volutes
      for (const [i, u] of pil.entries()) {
        const w = pw[i], d = i % 3 ? 0.2 : 0.3
        box(sto, f, u - w, u + w, 10.2, 15.8, -0.02, d, 'tb'); box(sto, f, u - w - 0.12, u + w + 0.12, zc, 10.2, -0.02, d + 0.12, 'b'); box(sto, f, u - w - 0.06, u + w + 0.06, 10.2, 10.42, -0.02, d + 0.06, 'b')
        for (const s of [-1, 1]) plate(sto, f, disc(u + s * (w - 0.02), 16.02, 0.24, 8), -0.02, d + 0.12)
        box(sto, f, u - w - 0.1, u + w + 0.1, 16.22, ze, -0.02, d + 0.14); box(sto, f, u - w + 0.1, u + w - 0.1, 15.75, 16.25, -0.02, d + 0.06, 't')
        box(sto, f, u - w - 0.06, u + w + 0.06, ze, zt, -0.02, d + 0.02, 't')
      }
      // centre windows: hood, garland, scrolled jambs
      for (const s of [-1, 1]) { box(sto, f, s * 1.47 - 0.17, s * 1.47 + 0.17, 9.25, 12.85, -0.02, 0.2, 'b'); strip(sto, f, [[s * 1.62, 13.05], [s * 1.37, 13.4], [s * 1.22, 13.95]], 0.26, -0.02, 0.18, false, true); strip(sto, f, [[s * 1.29, 14.15], [s * 1.34, 14.75], [s * 1.24, 15.75]], 0.22, -0.02, 0.17, false, true) }
      box(sto, f, -1.8, 1.8, 12.75, 13.03, -0.02, 0.36); strip(sto, f, [[-0.9, 13.8], [-0.5, 13.45], [0, 13.3], [0.5, 13.45], [0.9, 13.8]], 0.26, 0.04, 0.22, false, true); plate(sto, f, [[-0.35, 11.95], [0.35, 11.95], [0.5, 12.5], [0, 12.77], [-0.5, 12.5]], 0.04, 0.26); box(sto, f, -1.35, 1.35, 15.7, 15.9, -0.02, 0.24)
    } else for (const s of [-1, 1]) box(sto, f, s * 5.55 - 2.2, s * 5.55 + 2.2, 8.5, zc, -0.02, 0.16)
    // entablature and swept gable
    box(sto, f, -H - 0.3, H + 0.3, 17.65, zt, back, D ? 0.5 : 0.35)
    if (D) box(sto, f, -H - 0.15, H + 0.15, 17.3, 17.65, back, 0.36, 't')
    const arcT = (n: number, r = 0): XY[] => Array.from({ length: n + 1 }, (_: unknown, i: number): XY => { const t = ((20 + (140 * i) / n) * Math.PI) / 180; return [(2.8 - r) * Math.cos(t) * 1.03, 20.45 + (2.15 - r) * Math.sin(t)] })
    const half: XY[] = D ? [[7.6, zt], [7.6, 18.5], [6.2, 18.62], [5.3, 18.9], [4.4, 19.4], [3.9, 20], [3.7, 20.45], [3.95, 20.5], [3.95, 20.82]] : [[7.6, zt], [7.4, 18.6], [5.4, 19], [4.2, 20], [3.95, 20.8]]
    const out: XY[] = [...half, ...arcT(D ? 10 : 4), ...half.map(([u, z]: XY): XY => [-u, z]).reverse()], g0 = -0.85, ring: XY[] = [out[out.length - 1], ...out.slice(0, -1)]
    plane(sto, f, ring, 0.05); rim(sto, f, ring, g0, 0.05); plane(sto, { ...shift(f, 0, g0), nx: -f.nx, ny: -f.ny }, ring.map(([u, z]: XY): XY => [-u, z]).reverse(), 0)
    // lead roof from the gable back into the mansard
    facing(sla, [at(f, -2.9, 20.9, g0), at(f, 0, 22.3, g0), at(f, 0, 22.3, -5), at(f, -2.9, 20.9, -5)], at(f, -9, 99)); facing(sla, [at(f, 2.9, 20.9, g0), at(f, 0, 22.3, g0), at(f, 0, 22.3, -5), at(f, 2.9, 20.9, -5)], at(f, 9, 99))
    for (const s of [-1, 1]) facing(sla, [at(f, s * 2.9, 20.9, g0), at(f, s * 2.9, 20.9, -3.2), at(f, s * 2.9, 17.5, -3.2), at(f, s * 2.9, 17.5, g0)], at(f, s * 99, 20))
    if (D) {
      const inn = (q: XY): XY => [q[0] - Math.sign(q[0]) * 0.18, q[1] - 0.14]
      strip(sto, f, arcT(10, 0.16), 0.36, 0.03, 0.32, false, true); for (const s of [-1, 1]) { strip(sto, f, half.slice(1, 7).map(inn).map(([u, z]: XY): XY => [s * u, z]), 0.3, 0.03, 0.26, false, true); box(sto, f, s * 3.45 - 0.75, s * 3.45 + 0.75, 20.55, 20.85, 0.03, 0.42); box(sto, f, s * 3.3 - 0.4, s * 3.3 + 0.4, zt, 20.6, 0.03, 0.2, 'b'); plate(sto, f, (s > 0 ? [[4, 18.35], [5.7, 18.35], [4, 19.6]] : [[-5.7, 18.35], [-4, 18.35], [-4, 19.6]]) as XY[], 0.03, 0.13) }
      // the arms with a cross, their wreath, the inscription
      const oval = (r: number, k = 1.08): XY[] => disc(0, 20.65, r, 14).map(([a, z]: XY): XY => [a, 20.65 + (z - 20.65) * k])
      strip(sto, f, oval(1.32), 0.34, 0.03, 0.34, true); strip(sto, f, [[-0.82, 20.2], [0, 19.7], [0.82, 20.2], [0.82, 21.6], [-0.82, 21.6]], 0.14, 0.03, 0.26, true); bar(sto, f, [0, 19.75], [0, 21.55], 0.24, 0.03, 0.26); bar(sto, f, [-0.78, 20.85], [0.78, 20.85], 0.24, 0.03, 0.26)
      plate(sto, f, [[-1.6, 18.2], [1.6, 18.2], [1.6, 18.8], [1.25, 18.95], [-1.25, 18.95], [-1.6, 18.8]], 0.03, 0.2); strip(sto, f, [[-1.35, 19.25], [-0.6, 19.15], [0, 19.25], [0.6, 19.15], [1.35, 19.25]], 0.24, 0.03, 0.3, false, true)
    } else { plate(sto, f, disc(0, 20.6, 1.25, 8), 0.03, 0.2) }
    // Freitreppe: a landing over a vaulted cellar door, a flight down each side along the wall
    const zl = 3.68, dl = 3.7, L: XY[] = D ? [[-3.9, 1.9], [-3.3, 2.9], [-1.9, dl], [1.9, dl], [3.3, 2.9], [3.9, 1.9]] : [[-3.9, 1.9], [-1.9, dl], [1.9, dl], [3.9, 1.9]]
    for (let i = 0; i + 1 < L.length; i++) {
      const c = L[i], d = L[i + 1]
      if (Math.abs(c[0] + d[0]) < 1e-6) relief(sto, f, rect(c[0], d[0], Z0, zl), dl, [{ p: arch(0, 0.95, Z0, 2.5, 3.2, D ? 5 : 2), d: D ? dl - 0.6 : dl, m: sla }])
      else sto.quad(at(f, c[0], Z0, c[1]), at(f, d[0], Z0, d[1]), at(f, d[0], zl, d[1]), at(f, c[0], zl, c[1]))
    }
    poly(sto, [at(f, -3.9, zl, 0), ...L.map((q: XY) => at(f, q[0], zl, q[1])), at(f, 3.9, zl, 0)])
    for (const s of [-1, 1]) {
      const n = D ? 8 : 1, len = 3.3
      if (D) for (let i = 0; i < n; i++) { const a = s * (3.9 + (len * i) / n), b2 = s * (3.9 + (len * (i + 1)) / n); box(sto, f, Math.min(a, b2), Math.max(a, b2), Z0, zl - (i + 1) * 0.19, 0, 1.9, s > 0 ? 'bl' : 'br') }
      else {
        const a = s * 3.9, b2 = s * (3.9 + len), z = 2.1
        facing(sto, [at(f, a, zl, 0), at(f, a, zl, 1.9), at(f, b2, z, 1.9), at(f, b2, z, 0)], at(f, 0, 99)); facing(sto, [at(f, a, Z0, 1.9), at(f, a, zl, 1.9), at(f, b2, z, 1.9), at(f, b2, Z0, 1.9)], at(f, a, 0, 99)); facing(sto, [at(f, b2, Z0, 1.9), at(f, b2, z, 1.9), at(f, b2, z, 0), at(f, b2, Z0, 0)], at(f, s * 99, 0))
      }
    }
    if (D) { // iron railing
      const r = [...L.map((q: XY): XY => [q[0] * 0.97, q[1] - 0.12])], hgt = 0.95
      for (const q of r) { const v = at(f, q[0], 0, q[1]); post(sla, v[0], v[1], 0.03, 0.03, zl - 0.02, zl + hgt, 0, 't') }
      for (let i = 0; i + 1 < r.length; i++) { const p = at(f, r[i][0], 0, r[i][1]), q = at(f, r[i + 1][0], 0, r[i + 1][1]), g = edgeFace([p[0], p[1]], [q[0], q[1]]); for (const z of [0.5, hgt]) ext(sla, g, [[-0.025, zl + z - 0.05], [0.025, zl + z - 0.05], [0.025, zl + z], [-0.025, zl + z]], -g.half, g.half) }
      for (const s of [-1, 1]) { const a: V3 = at(f, s * 3.78, zl + hgt, 1.78), b2 = at(f, s * 7.15, 2.16 + hgt, 1.78), lw = (p: V3, z: number): V3 => [p[0], p[1], p[2] + z]; for (const t of [0, 0.05]) facing(sla, [lw([a[0] + (t ? 0.05 : 0), a[1], a[2]], 0), lw([b2[0] + (t ? 0.05 : 0), b2[1], b2[2]], 0), lw([b2[0] + (t ? 0.05 : 0), b2[1], b2[2]], -0.06), lw([a[0] + (t ? 0.05 : 0), a[1], a[2]], -0.06)], at(f, 0, 0, t ? -99 : 99)); facing(sla, [a, b2, [b2[0] + 0.05, b2[1], b2[2]], [a[0] + 0.05, a[1], a[2]]], at(f, 0, 99)); post(sla, b2[0] + 0.02, b2[1], 0.03, 0.03, 2, 2.16 + hgt, 0, 't') }
    }
  }
}

if (import.meta.main) for (const D of [false, true]) {
  const m = build(D)
  saveModel(D ? `${ID}.detail` : ID, 'Abtei Werden', [
    [m.och, finish('ochre-render', 0xe8ae45)], [m.sto, finish('grey-sandstone', 0xa39a8b)], [m.sla, finish('slate', 0x4d525a)],
    [m.whi, finish('white-render', 0xdfdcd4)], [m.bri, finish('brick', 0x8c4a3c)], [m.win, PALETTE.window],
  ], { ox: -15, oy: -50, z0: Z0, maxTris: D ? 40000 : 6500, maxBytes: D ? 1500000 : 250000 })
}
