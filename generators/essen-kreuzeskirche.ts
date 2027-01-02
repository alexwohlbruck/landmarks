/**
 * Kreuzeskirche, Essen: August Orth's Protestant town church of 1896 on the Weberplatz, red brick and Ruhr sandstone in round-arched
 * forms. A west tower with diagonal corner piers turns into an open eight-sided belfry under a ribbed spire; two stair
 * towers, two round chapels, a short nave with transepts and a polygonal choir. An event venue since 2014.
 *
 * Frame while drawing: y along the nave to the choir (bearing 43.5), x to its right (south-east), origin 0.35 m right of
 * 7.01111, 51.45949; heights are metres over 70 m a.s.l. "Front" is the south-west side, "right" the south-east.
 *
 * SOURCES
 * - Plan: OpenStreetMap way 51254929 and its parts 520026758 to 520026763 (ODbL).
 * - Roof planes, ridge, caps: DOM, DGM and DOP, Geobasis NRW, https://www.opengeodata.nrw.de/produkte/geobasis/,
 *   dl-de/zero-2-0. (LoD2 covers the whole church with one gable: not used.)
 * - Photos, all https://commons.wikimedia.org/wiki/File:<title>:
 *   front: NRW, Essen, Stadtkern - Kreuzes Kirche.jpg and NRW, Essen - Kreuzeskirche.jpg (Островский Александр, Киев,
 *     CC BY-SA 3.0); Essen, Kreuzeskirche (18).jpg, (19).jpg, (46).jpg (Subbass1, CC BY-SA 4.0); Kreuzeskirche Essen 2013.JPG (Palnatoke,
 *     CC BY-SA 3.0); Essen - Kreuzeskirche (49454936021).jpg (Fred Romero, CC BY 2.0)
 *   west: Kreuzeskirche -2013.jpg, Kreuzeskirche -Weberplatz-Essen-2013.jpg (Tuxyso, CC BY-SA 3.0)
 *   east: Essen - Kreuzeskirche (49454461928).jpg (Fred Romero, CC BY 2.0)
 *   north: Kreuzeskirche (Essen).jpg, Essen Kreuzeskirche m Gerüst.jpg (Wiki05, CC BY-SA 3.0)
 *   night: Essen Light Festival 2016 12.jpg (Wiki05, CC BY-SA 4.0)
 *
 * MEASURED: plan (OSM); from seven photos solved together on the plan: every height of the tower (cross 61.6, cornices, clocks,
 *   windows), of the stair towers, transept, choir and eaves, the windows' places on the right side and the choir's left.
 * ESTIMATED: the left side's nave windows and the choir's right side (mirrored; the night photo shows the two nave windows),
 *   depths of reveals and of the porch, the lower windows' sills (behind shrubs), the glass foyer's height (night photo)
 *   and frames, the break in the transept roofs' slope, the bell frame and bells inside the belfry.
 * PLAIN because no photo shows it: the foot of the choir's end wall; the stone foot of the walls behind the chapels is assumed.
 * COLOUR: the dormers' pale grey fronts take the sandstone tone and the foyer's frames the slate tone (six materials).
 * NIGHT: windows glow; the photo shows no floodlight on the walls.
 * LEFT OUT: the lanterns, railings and gates of the forecourt, the foyer's terrace, James Rizzi's pictures in the transept windows.
 */
import {
  arch, archHalf, at, bar, box, disc, edgeFace, ext, faceAt, facing, grow, lid, plane, plate, poly, post, prism, rect, relief, rim, ring,
  roundArch, saveModel, shift, strip, type Cut, type Face, type Kit, type XY,
} from './essen-muenster'
import { Part, type V3 } from './mesh'
import { finish, PALETTE } from './palette'

const ID = 'essen-kreuzeskirche'
/** The anchor in the drawing frame, and the height of y = 0 there. */
const OX = 0, OY = 2.35, Z0 = 0.55
/** The tower's middle, and the transept's. */
const TY = -13.7, QY = 8.45
const EAVE = 17.72, OV = 0.42, RIDGE = 26.8, SL = (RIDGE - EAVE) / (9 + OV), STR = 9.0
const LOWER: XY[] = [[9, -5.9], [9, -1.2], [10.17, -1.2], [10.17, -0.58], [13.5, 2.75], [13.5, 14.15], [10.17, 17.48], [9, 18.95], [5.46, 18.95], [5.46, 22.43], [2.24, 25.65]]
const OUT: XY[] = [...LOWER, ...LOWER.map(([x, y]: XY): XY => [-x, y]).reverse()]
const APSE: XY[] = [[4.6, 18.4], [4.6, 22.07], [1.88, 24.79], [-1.88, 24.79], [-4.6, 22.07], [-4.6, 18.4]]

function build(D: boolean) {
  const brick = new Part(), sand = new Part(), slate = new Part(), copper = new Part(), win = new Part(), dark = new Part()
  const K: Kit = { D, wall: sand, trace: sand, win, dark, roof: slate }, N = D ? 5 : 4
  const v3 = (p: XY, z: number): V3 => [p[0], p[1], z]
  const hoop = (m: Part, p: XY[], sec: XY[]) => m.loft(sec.map(([o, z]: XY) => grow(p, o).map((q: XY) => v3(q, z))))
  const oct = (a: number, z: number): V3[] => ring(0, TY, a / Math.cos(Math.PI / 8), 8, 22.5, z)
  const octXY = (a: number): XY[] => oct(a, 0).map((p: V3): XY => [p[0], p[1]])
  const side = (s: number, x: number, y: number) => faceAt(s * x, y, s > 0 ? 0 : 180)

  tower(); belfry8(); spire(); porch(); lowerWalls(); upperWalls(); apse(); roofs()
  for (const s of [1, -1]) {
    stair(s); chapel(s); transept(s)
    pier(s * 13.45, 4.2, 0.8, 0.7, 17.35, 18.6, [s, -0.2]); pier(s * 13.45, 12.7, 0.8, 0.7, 17.35, 18.6, [s, 0.2]); pier(s * 9.1, 18.7, 0.97, 0.85, 17.75, 19.06, [s, 1])
    for (const n of [0, 1]) aedicule(s, n)
  }
  return { brick, sand, slate, copper, win, dark }

  /** A corbel table: a stone band with little round arches cut from its lower edge; a plain band in the low model. */
  function frieze(f: Face, u0: number, u1: number, z: number, h: number, pitch: number) {
    if (!D) { box(sand, f, u0, u1, z - h * 0.6, z, -0.02, 0.12, 'tlr'); return }
    const n = Math.max(1, Math.round((u1 - u0) / pitch)), w = (u1 - u0) / n, zp = z - h, r = w * 0.36, d = 0.13
    const c = (i: number) => u0 + w * (i + 0.5), P = (u: number, y: number, e = d) => at(f, u, y, e), under = (a: XY, b: XY) => sand.quad(P(...a, -0.02), P(...b, -0.02), P(...b), P(...a))
    for (let i = 0; i < n; i++) {
      const m = c(i), q: XY[] = [[m - r, zp], [m - r * 0.6, zp + r * 1.15], [m + r * 0.6, zp + r * 1.15], [m + r, zp]], tl = P(m - r, z), tr = P(m + r, z)
      poly(sand, [tl, P(...q[0]), P(...q[1])]); poly(sand, [tl, P(...q[1]), P(...q[2]), tr]); poly(sand, [tr, P(...q[2]), P(...q[3])])
      for (let k = 0; k < 3; k++) under(q[k], q[k + 1])
    }
    for (let i = 0; i <= n; i++) { const a = i ? c(i - 1) + r : u0, b = i < n ? c(i) - r : u1; poly(sand, [P(a, zp), P(b, zp), P(b, z), P(a, z)]); under([a, zp], [b, zp]) }
    for (const [u, k] of [[u0, -1], [u1, 1]]) facing(sand, [at(f, u, zp, -0.02), at(f, u, z, -0.02), at(f, u, z, d), at(f, u, zp, d)], at(f, u + k, z - h / 2, 0))
  }
  function some(c: (Cut | null)[]): Cut[] { return c.filter((x: Cut | null): x is Cut => !!x) }
  /** A flat pane or panel of the low model. */
  function flat(m: Part, f: Face, p: XY[], d: number) { poly(m, p.map(([u, z]: XY) => at(f, u, z, d))) }
  /** A round-arched window: a dressed-stone ring let into the brick, then the glass; iron bars in the detail model. */
  function light(f: Face, c: number, hw: number, z0: number, zt: number, w: number, o: { cols?: number; dz?: number; fan?: boolean; d?: number; m?: Part; n?: number } = {}): Cut | null {
    const d = o.d ?? -0.38, n = o.n ?? N, m = o.m ?? win
    if (!D && hw < 0.7) { flat(sand, f, roundArch(c, hw + Math.max(w, 0.12), z0, zt + Math.max(w, 0.12), 3), 0.07); flat(m, f, roundArch(c, hw, z0, zt, 3), 0.14); return null }
    if (!D) { flat(m, f, roundArch(c, hw, z0, zt, n), -0.16); return { p: roundArch(c, hw + w, z0, zt + w, n), d: -0.25, m: sand, side: sand } }
    if (D && o.cols) grille(f, c, hw, z0, zt, d, o.cols, o.dz ?? 0.75, !!o.fan)
    const inner: Cut = { p: roundArch(c, hw, z0, zt, n), d, m, side: sand }
    return w ? { p: roundArch(c, hw + w, z0, zt + w, n), d: -0.1, m: sand, side: sand, in: [inner] } : inner
  }
  function grille(f: Face, c: number, hw: number, z0: number, zt: number, d: number, cols: number, dz: number, fan: boolean) {
    const zs = zt - hw, w = 0.055, e = d + 0.07, P = (q: number, a: number): XY => [c + q * Math.cos(a), zs + q * Math.sin(a)]
    for (let i = 1; i < cols; i++) { const u = -hw + (2 * hw * i) / cols; bar(slate, f, [c + u, z0], [c + u, fan ? zs : zs + Math.sqrt(hw * hw - u * u) - 0.01], w, d, e, false) }
    for (let z = z0 + dz; z < (fan ? zs - 0.2 : zt - 0.2); z += dz) { const h = archHalf(hw, zs, zt, z) - 0.005; bar(slate, f, [c - h, z], [c + h, z], w, d, e, false) }
    if (!fan) return
    bar(slate, f, [c - hw, zs], [c + hw, zs], w, d, e, false)
    const k = hw > 1.6 ? 8 : 5, q = hw > 1.6 ? [0.3, 0.66] : [0.42]
    for (const t of q) strip(slate, f, Array.from({ length: k + 1 }, (_: unknown, i: number) => P(hw * t, (Math.PI * i) / k)), w, d, e)
    for (let i = 1; i < k; i++) bar(slate, f, P(hw * q[0], (Math.PI * i) / k), P(hw - 0.01, (Math.PI * i) / k), w, d, e, false)
  }
  /** A pier's face: a brick panel between dressed-stone edges, two little arches at its head. */
  function panel(f: Face, u0: number, u1: number, z0: number, z1: number, b: number, zb: number, zt: number) {
    const d = -0.2
    if (!D) { flat(sand, f, rect(u0, u1, z0, z1), 0); flat(brick, f, rect(u0 + b, u1 - b, zb, zt - 0.3), 0.07); return }
    relief(sand, f, rect(u0, u1, z0, z1), 0, [{ p: rect(u0 + b, u1 - b, zb, zt), d, m: brick, side: sand }])
    frieze(shift(f, 0, d), u0 + b, u1 - b, zt, 0.5, 0.5)
  }
  /** A small gable: brick, a stone coping along its rakes, an eye in the middle; low, its foot stands h over z0. */
  function gablet(f: Face, hw: number, z0: number, h: number, zt: number, w: number, eye: number) {
    const p: XY[] = [[-hw, z0], [hw, z0], [hw, z0 + h], [0, zt], [-hw, z0 + h]], ze = z0 + h + (zt - z0 - h) * 0.33
    relief(brick, f, p, 0, D && eye ? [{ p: disc(0, ze, eye + 0.1, 8), d: -0.08, m: sand, side: sand, in: [{ p: disc(0, ze, eye, 6), d: -0.25, m: dark, side: sand }] }] : [])
    const l = Math.hypot(hw, zt - z0 - h), nx = ((zt - z0 - h) / l) * w, nz = (hw / l) * w, q: XY[] = [[hw, z0 + h], [0, zt], [-hw, z0 + h]], i: XY[] = [[hw - nx, z0 + h - nz], [0, zt - (w * l) / hw], [-hw + nx, z0 + h - nz]]
    if (!D) { for (const k of [0, 1]) { flat(sand, f, k ? [q[1], q[2], i[2], i[1]] : [q[0], q[1], i[1], i[0]], 0.08); facing(sand, [at(f, ...q[k], 0.08), at(f, ...q[k + 1], 0.08), at(f, ...q[k + 1], -0.05), at(f, ...q[k], -0.05)], at(f, k ? -99 : 99, 99, 0)) } return }
    for (const k of [0, 1]) for (const [a, b, c, e] of [[q[k], q[k + 1], i[k + 1], i[k]]]) {
      facing(sand, [at(f, ...a, 0.12), at(f, ...b, 0.12), at(f, ...c, 0.12), at(f, ...e, 0.12)], at(f, 0, zt, 99))
      facing(sand, [at(f, ...e, 0.12), at(f, ...c, 0.12), at(f, ...c, -0.02), at(f, ...e, -0.02)], at(f, 0, z0 - 9, 0))
      facing(sand, [at(f, ...a, 0.12), at(f, ...b, 0.12), at(f, ...b, -0.12), at(f, ...a, -0.12)], at(f, (k ? -9 : 9), zt + 9, 0))
      const g = k ? e && c : a, h2 = k ? b : e
      if (k === 0) facing(sand, [at(f, ...g, 0.12), at(f, ...h2, 0.12), at(f, ...h2, -0.02), at(f, ...g, -0.02)], at(f, 9, z0 - 9, 0))
      else facing(sand, [at(f, ...b, 0.12), at(f, ...c, 0.12), at(f, ...c, -0.02), at(f, ...b, -0.02)], at(f, -9, z0 - 9, 0))
    }
  }

  // ------------------------------------------------------------------------------------------------ the tower
  /** The tower's plan: four main walls `a` from its middle, four diagonal piers with faces `d` out, 2h wide. */
  function plan(a: number, d: number, h: number): XY[] {
    const r: XY[] = [], w = a - h * Math.SQRT2
    for (let k = 0; k < 4; k++) {
      const c = [1, 0, -1, 0][k], s = [0, 1, 0, -1][k], P = (m: number, l: number): XY => [c * m - s * l, TY + s * m + c * l], q = Math.SQRT1_2
      r.push(P(a, -w), P(a, w), P((d + h) * q, (d - h) * q), P((d - h) * q, (d + h) * q))
    }
    return r
  }
  function tower() {
    const A = 4.75, B = 4.4, lo = plan(A, 6.88, 1.0), up = plan(B, 6.62, 0.93), wl = A - Math.SQRT2, wu = B - 0.93 * Math.SQRT2
    for (let i = 0; i < 16; i++) {
      const f = edgeFace(lo[i], lo[(i + 1) % 16]), g = edgeFace(up[i], up[(i + 1) % 16]), k = i >> 2, main = i % 4 === 0
      // lower stage: ashlar piers, brick between them
      if (!main) relief(sand, f, rect(-f.half, f.half, Z0, 17.2), 0, [])
      else if (k === 3) relief(brick, f, rect(-wl, wl, 9.2, 17.2), 0, [{ p: roundArch(0, 3, 9.2, 12.2, D ? 12 : 6), d: 0, open: true }])
      else if (k === 1) relief(brick, f, rect(-wl, wl, 12, 17.2), 0, [])
      else { relief(sand, f, rect(-wl, wl, Z0, 3.9), 0, []); relief(brick, f, rect(-wl, wl, 3.9, 17.2), 0, some([light(f, k === 0 ? -0.95 : 0.95, 0.3, 10.5, 11.95, 0.28, { d: -0.3 })])) }
      if (main && k !== 1) frieze(f, -wl, wl, 17.22, 0.62, 0.8)
      // the piers' upper stage
      if (!main) { if (i % 4 === 2) panel(g, -g.half, g.half, 17.8, 28.1, 0.42, 18.85, 27.45); else if (!D && (k === 1 ? i !== 7 && i !== 5 : false)) relief(sand, g, rect(-g.half, g.half, 17.8, 28.1), 0, []); else panel(g, -g.half, g.half, 17.8, 28.1, 0.36, 18.85, 27.45) }
      else wall(g, k)
    }
    hoop(sand, lo, (D ? [[0, 17.15], [0.12, 17.2], [0.26, 17.4], [0.26, 17.55], [0.05, 17.62], [-0.4, 17.95]] : [[0, 17.15], [0.26, 17.48], [-0.4, 17.95]]) as XY[])
    // the piers' heads
    for (let k = 0; k < 4; k++) {
      const a = ((45 + 90 * k) * Math.PI) / 180, c = Math.cos(a), s = Math.sin(a), sq = (m: number, h: number, z: number): V3[] => ([[m + h, -h], [m + h, h], [m - h, h], [m - h, -h]] as XY[]).map(([p, q]: XY): V3 => [c * p - s * q, TY + s * p + c * q, z]), m = 5.72
      sand.loft(D ? [sq(m, 0.9, 28.0), sq(m, 1.14, 28.2), sq(m, 1.14, 28.36), sq(m, 0.98, 28.42), sq(m, 0.98, 28.72)] : [sq(m, 0.9, 28.0), sq(m, 1.12, 28.25), sq(m, 1.06, 28.78)]); sand.cap(sq(m, 0.9, 28.0), false)
      if (D) { copper.loft([sq(m, 1.06, 28.7), sq(m, 1.06, 28.78)]); copper.cap(sq(m, 1.06, 28.7), false) }
      for (let i = 0; i < 4; i++) { const r = sq(m, 1.06, 28.78); copper.tri(r[i], r[(i + 1) % 4], [c * m, TY + s * m, 29.42]) }
      // the slate slope behind the head, up to the drum
      const p = up[k * 4 + 1], q = up[(k * 4 + 4) % 16], o8 = (j: number): XY => { const t = ((45 * j + 22.5) * Math.PI) / 180, R = B / Math.cos(Math.PI / 8); return [R * Math.cos(t), TY + R * Math.sin(t)] }
      facing(slate, [v3(p, 28.1), v3(q, 28.1), v3(o8(2 * k + 1), 29.65), v3(o8(2 * k), 29.65)], [c * 99, TY + s * 99, 99])
      lid(sand, [p, up[k * 4 + 2], up[k * 4 + 3], q], 28.1)
      const f = edgeFace(o8(2 * k), o8(2 * k + 1)), h = f.half
      if (D) relief(sand, f, rect(-h, h, 29.65, 31.1), 0, [{ p: rect(-h + 0.42, h - 0.42, 29.95, 30.95), d: -0.1, m: brick, side: sand }])
      else { flat(sand, f, rect(-h, h, 29.65, 31.1), 0); flat(brick, f, rect(-h + 0.42, h - 0.42, 29.75, 30.95), 0.07) }
    }
    function wall(f: Face, k: number) {
      const c = B * Math.tan(Math.PI / 8), hw = 2.1, zt = 27.7, zb = 17.8, z1 = 18.35
      const p: XY[] = [[-wu, zb], [wu, zb], [wu, 28.1], [c, 29.65], [c, 31.1], [-c, 31.1], [-c, 29.65], [-wu, 28.1]]
      const back = k === 1, pair = (z0: number, top: number): Cut[] => [-1, 1].map((s: number) => pw(s * 0.83, z0, top))
      const e = -0.45, g = shift(f, 0, e)
      const pw = (u: number, z0: number, top: number): Cut => { if (D && !back) grille(f, u, 0.62, z0, top, e - 0.3, 4, 0.78, false); return { p: roundArch(u, 0.62, z0, top, N), d: e - 0.3, m: win, side: sand } }
      const S = roundArch(0, hw, 18.05, zt, D ? 12 : 7)
      if (back) relief(brick, f, p, 0, [])
      else if (!D) {
        relief(brick, f, p, 0, [{ p: roundArch(0, hw + 0.25, 18.05, zt + 0.25, 5), d: -0.35, m: sand, side: sand }])
        for (const [z0, top] of [[z1, 21.3], [22.55, 26.05]]) for (const s of [-1, 1]) flat(win, f, roundArch(s * 0.83, 0.62, z0, top, 3), -0.27)
        ext(slate, f, [[-0.4, 22.1], [0.06, 22.1], [0.06, 22.25], [-0.35, 22.5]], -hw, hw, [0, 3], 'lr'); clock(f)
      }
      else {
        const eye: Cut[] = D ? [{ p: disc(0, 26.85, 0.36, 12), d: e + 0.08, m: sand, in: [{ p: disc(0, 26.85, 0.16, 8), d: e - 0.2, m: dark }] }] : []
        relief(brick, f, p, 0, [{ p: roundArch(0, hw + 0.28, 18.05, zt + 0.28, D ? 12 : 7), d: -0.1, m: sand, side: sand, in: [{ p: S, d: e, m: brick, side: sand, in: [...pair(z1, 21.3), ...pair(22.55, 26.05), ...eye] }] }])
        // the twin windows' stone arches and jambs, the shared colonnette, slated sills
        for (const [z0, top] of [[z1, 21.3], [22.55, 26.05]]) {
          for (const s of [-1, 1]) {
            const n = 6, arc = Array.from({ length: n + 1 }, (_: unknown, i: number): XY => { const t = (Math.PI * i) / n; return [s * 0.83 + 0.75 * Math.cos(t), top - 0.62 + 0.75 * Math.sin(t)] })
            strip(sand, g, arc, 0.26, 0, D ? 0.1 : 0.08)
            box(sand, g, s > 0 ? 1.45 : -hw + 0.02, s > 0 ? hw - 0.02 : -1.45, z0 - 0.05, top - 0.62, 0, 0.1, 'b')
          }
          if (D) { colonnette(...axis(g, 0, 0.02), 0.15, z0, top - 0.62, 0.24) } else box(sand, g, -0.2, 0.2, z0, top - 0.62, 0, 0.1, 'b')
          const zs = z0 - 0.06
          ext(slate, f, [[e - 0.05, zs - 0.12], [top > 25 ? -0.12 : 0.1, zs - 0.38], [top > 25 ? -0.12 : 0.1, zs - 0.24], [e - 0.32, zs + 0.06]], -hw + 0.01, hw - 0.01, [3])
          if (top > 25) box(sand, f, -hw + 0.01, hw - 0.01, zs - 0.58, zs - 0.3, e, -0.16)
        }
        clock(f)
      }
      frieze(f, -c + 0.36, c - 0.36, 31.1, 0.6, 0.5)
      // the shoulders' stone edges
      const q: XY[] = [[wu, 28.1], [c, 29.65], [c, 31.1]], w = 0.36
      for (const s of [-1, 1]) {
        const a = q.map(([u, z]: XY): XY => [s * u, z]), b: XY[] = [[s * (wu - 0.1), 28.1 - w * 0.95], [s * (c - w), 29.65 - w * 0.55], [s * (c - w), 31.1]]
        for (const i of [0, 1]) {
          facing(sand, [a[i], a[i + 1], b[i + 1], b[i]].map((x: XY) => at(f, ...x, 0.1)), at(f, 0, 29, 99))
          facing(sand, [at(f, ...b[i], 0.1), at(f, ...b[i + 1], 0.1), at(f, ...b[i + 1], -0.02), at(f, ...b[i], -0.02)], at(f, 0, i ? 30 : 0, 0))
          facing(sand, [at(f, ...a[i], 0.1), at(f, ...a[i + 1], 0.1), at(f, ...a[i + 1], -0.02), at(f, ...a[i], -0.02)], at(f, s * 99, i ? 30 : 99, 0))
        }
        facing(sand, [at(f, ...a[0], 0.1), at(f, ...b[0], 0.1), at(f, ...b[0], -0.02), at(f, ...a[0], -0.02)], at(f, 0, 0, 0))
      }
    }
  }
  function axis(f: Face, u: number, d: number): XY { const p = at(f, u, 0, d); return [p[0], p[1]] }
  /** A round shaft with a block capital and a foot. */
  function colonnette(x: number, y: number, r: number, z0: number, z1: number, cap = r * 2, deg = 0, n = 6) {
    const R = (q: number, z: number) => ring(x, y, q, n, 0, z), k = z1 - cap * 1.5
    if (!D) { post(sand, x, y, r, r, z0, z1, deg, ''); return }
    sand.loft([R(r * 1.4, z0), R(r * 1.4, z0 + r), R(r, z0 + r * 1.7), R(r, k), R(r * 1.5, z1 - cap * 0.6)])
    post(sand, x, y, r * 1.6, r * 1.6, z1 - cap * 0.62, z1, deg)
  }
  function clock(f: Face) {
    const z = 29.25, r = 1.13
    if (D) plate(slate, f, disc(0, z, r, 16), 0, 0.12); else flat(slate, f, disc(0, z, r, 10), 0.12)
    const P = (q: number, a: number): XY => [q * Math.sin(a), z + q * Math.cos(a)], g = shift(f, 0, 0.12)
    if (D) for (let i = 0; i < 12; i++) bar(sand, g, P(r * 0.7, (i * Math.PI) / 6), P(r * 0.94, (i * Math.PI) / 6), 0.1, 0, 0.1)
    bar(sand, g, P(-0.15, -0.35), P(r * 0.55, -0.35), D ? 0.12 : 0.16, 0, D ? 0.1 : 0.07); bar(sand, g, P(-0.15, 2.9), P(r * 0.85, 2.9), D ? 0.09 : 0.14, 0, D ? 0.17 : 0.07)
  }

  /** The open belfry: on each side a big blind arch with a pair of openings, round shafts at the corners. */
  function belfry8() {
    const A = 3.97, zb = 31.7, zt = 40.3, p = octXY(A), q = octXY(3.15)
    sand.loft((D ? [[4.4, 31.05], [4.5, 31.1], [4.62, 31.28], [4.62, 31.42], [4.15, 31.75]] : [[4.4, 31.05], [4.62, 31.38], [4.15, 31.75]]).map(([a, z]: number[]) => oct(a, z))); sand.cap(oct(4.15, 31.75), true)
    for (let i = 0; i < 8; i++) {
      const f = edgeFace(p[i], p[(i + 1) % 8]), h = f.half, e = -0.3, open = (u: number) => roundArch(u, 0.47, 32.9, 38, N)
      const holes = D ? [-0.565, 0.565].map((u: number): Cut => ({ p: open(u), d: e, open: true })) : []
      relief(brick, f, rect(-h, h, zb, zt), 0, [{ p: roundArch(0, 1.2, zb, 38.75, 4), d: e, m: brick, side: sand, in: holes }])
      const arc = (u: number, z: number, r: number, n: number) => Array.from({ length: n + 1 }, (_: unknown, j: number): XY => { const t = (Math.PI * j) / n; return [u + r * Math.cos(t), z + r * Math.sin(t)] })
      strip(sand, f, arc(0, 37.55, 1.33, D ? 8 : 4), 0.26, 0, D ? 0.1 : 0.08, false, D)
      const g = shift(f, 0, e)
      if (D) for (const s of [-1, 1]) strip(sand, g, arc(s * 0.565, 37.55, 0.53, 5), 0.16, 0, 0.1)
      if (D) box(slate, g, -1.18, 1.18, 32.72, 32.9, 0, 0.12)
      if (D) {
        colonnette(...axis(g, 0, 0.02), 0.155, 32.9, 37.55, 0.22, (Math.atan2(f.ny, f.nx) * 180) / Math.PI)
        // the wall's inner face, with the same openings through it
        const b = edgeFace(q[(i + 1) % 8], q[i]), dp = A - 3.15
        relief(brick, b, rect(-b.half, b.half, zb, zt), 0, [-0.565, 0.565].map((u: number): Cut => ({ p: open(u), d: 0, open: true })))
        for (const u of [-0.565, 0.565]) rim(brick, f, open(u), -dp, e, true)
      } else for (const u of [-0.55, 0.55]) flat(dark, g, roundArch(u, 0.46, 32.9, 38, 3), 0.08)
      // corner shafts
      const c = ring(0, TY, 4.32, 8, 22.5, 0)[i], a = 22.5 + 45 * i
      if (D) { colonnette(c[0], c[1], 0.24, 31.72, 37.5, 0.42, a, 6); post(sand, c[0], c[1], 0.12, 0.12, 37.45, 40.4, a, '') }
      else post(sand, c[0], c[1], 0.24, 0.24, 31.6, 37.5, a, 't')
      if (D) frieze(f, -h + 0.12, h - 0.12, 40.36, 0.6, 0.62)
    }
    sand.loft(D ? [oct(3.95, 40.3), oct(4.16, 40.4), oct(4.4, 40.75), oct(4.4, 40.95), oct(4.05, 41.1)] : [oct(3.95, 40.3), oct(4.4, 40.85), oct(4.05, 41.1)])
    if (D) {
      lid(slate, q.map(([x, y]: XY): XY => [x, y]), 31.8); slate.cap(oct(3.15, 40.25), false)
      // the steel bell frame and four bells
      for (const x of [-1.5, 0, 1.5]) for (const y of [-1.5, 1.5]) post(dark, x, TY + y, 0.09, 0.09, 31.8, 37.6, 0, 't')
      for (const z of [32.9, 35.3, 37.5]) { for (const y of [-1.5, 1.5]) beam([-1.6, TY + y, z], [1.6, TY + y, z], 0.08); for (const x of [-1.5, 0, 1.5]) beam([x, TY - 1.6, z], [x, TY + 1.6, z], 0.08) }
      for (const y of [-1.5, 1.5]) for (const [a, b] of [[-1.5, 0], [0, 1.5]]) { beam([a, TY + y, 32.9], [b, TY + y, 35.3], 0.06); beam([b, TY + y, 35.3], [a, TY + y, 37.5], 0.06) }
      for (const [x, z, r] of [[-0.75, 34.9, 0.62], [0.75, 34.9, 0.55], [-0.75, 37.2, 0.45], [0.75, 37.2, 0.4]]) {
        const R = (k: number, h: number) => ring(x, TY, r * k, 8, 0, z - r * h)
        dark.loft([R(1, 1.75), R(0.68, 1.1), R(0.56, 0.5), R(0.42, 0.2), R(0.15, 0.06)]); dark.cap(R(1, 1.75), false); dark.cap(R(0.15, 0.06), true)
        beam([x - 0.7, TY, z], [x + 0.7, TY, z], 0.09)
      }
    }
  }
  /** A square beam between two points, not upright. */
  function beam(a: V3, b: V3, h: number) {
    const l = Math.hypot(b[0] - a[0], b[1] - a[1]), nx = (-(b[1] - a[1]) / l) * h, ny = ((b[0] - a[0]) / l) * h
    const r = (p: V3): V3[] => [[p[0] - nx, p[1] - ny, p[2] - h], [p[0] + nx, p[1] + ny, p[2] - h], [p[0] + nx, p[1] + ny, p[2] + h], [p[0] - nx, p[1] - ny, p[2] + h]]
    const A = r(a), B = r(b), m: V3 = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2]
    for (let i = 0; i < 4; i++) { const j = (i + 1) % 4, q = [A[i], A[j], B[j], B[i]], c = [0, 1, 2].map((k: number) => (A[i][k] + A[j][k]) / 2 - a[k]); facing(dark, q, [m[0] + c[0] * 99, m[1] + c[1] * 99, m[2] + c[2] * 99]) }
    facing(dark, A, [2 * a[0] - b[0], 2 * a[1] - b[1], 2 * a[2] - b[2]]); facing(dark, B, [2 * b[0] - a[0], 2 * b[1] - a[1], 2 * b[2] - a[2]])
  }

  /** The spire: its eight arrises spring from the tips of eight gablets and carry ribs of stone. */
  function spire() {
    const a = 4.12, zg = 41.0, z1 = 44.1, za = 57.85, rt = 0.3, p = octXY(a), ang = (i: number) => (Math.PI / 4) * i
    const tip = (i: number, r = a, z = z1): V3 => [r * Math.cos(ang(i)), TY + r * Math.sin(ang(i)), z]
    for (let i = 0; i < 8; i++) {
      const f = edgeFace(p[(i + 7) % 8], p[i]) // faces ang(i)
      gablet(f, f.half, zg, 0.5, z1, 0.3, 0.17)
      const j = i + 1, vz = zg + 0.5, val: V3 = [p[i][0], p[i][1], vz], far = (z: number): V3 => [99 * Math.cos(ang(i + 0.5)), TY + 99 * Math.sin(ang(i + 0.5)), z]
      facing(slate, [tip(i), tip(j), tip(j, rt, za), tip(i, rt, za)], far(60)); facing(slate, [tip(i), val, tip(j)], far(60))
      // the rib
      const w = D ? 0.13 : 0.16, c = Math.cos(ang(i)), s = Math.sin(ang(i)), R = (r: number, z: number, k = 1): V3[] => ([[-0.06, -w * k], [0.13 * k, -w * 0.55 * k], [0.13 * k, w * 0.55 * k], [-0.06, w * k]] as XY[]).map(([o, l]: XY): V3 => [c * (r + o) - s * l, TY + s * (r + o) + c * l, z])
      const A = R(a - 0.02, z1 - 0.15), B = R(rt, za)
      for (const k of D ? [0, 1, 2] : [0, 2]) { const q = D ? [A[k], A[k + 1], B[k + 1], B[k]] : k ? [A[3], mid(A), mid(B), B[3]] : [A[0], mid(A), mid(B), B[0]]; facing(sand, q, [c * 99 - s * (k - 1) * 199, TY + s * 99 + c * (k - 1) * 199, 60]) }
      if (D) for (let n = 1; n < 9; n++) { const t = n / 9, r = a + (rt - a) * t, z = z1 + (za - z1) * t, k = 1.6 - 0.3 * t; sand.loft([R(r + 0.03, z - 0.07, k), R(r + 0.02, z + 0.07, k)]); sand.cap(R(r + 0.03, z - 0.07, k), false); sand.cap(R(r + 0.02, z + 0.07, k), true) }
    }
    function mid(A: V3[]): V3 { return [(A[1][0] + A[2][0]) / 2, (A[1][1] + A[2][1]) / 2, A[1][2]] }
    const k = (r: number, z: number) => ring(0, TY, r, D ? 10 : 5, 0, z)
    const prof: XY[] = D ? [[0.36, 57.6], [0.52, 57.75], [0.54, 58.05], [0.42, 58.3], [0.27, 58.7], [0.24, 59.0], [0.36, 59.2], [0.44, 59.5], [0.4, 59.8], [0.26, 60.0], [0.36, 60.1], [0.36, 60.2], [0.08, 60.35]] : [[0.36, 57.6], [0.52, 57.95], [0.25, 58.8], [0.44, 59.5], [0.3, 60.2]]
    sand.loft(prof.map(([r, z]: XY) => k(r, z))); sand.cap(k(prof[0][0], prof[0][1]), false); sand.cap(k(prof[prof.length - 1][0], prof[prof.length - 1][1]), true)
    const t = D ? 0.05 : 0.08
    post(dark, 0, TY, t, t, 60.1, 61.62, 0, 't'); for (const s of [-1, 1]) box(dark, faceAt(0, TY + t * 0.9, 90), s > 0 ? t : -0.45, s > 0 ? 0.45 : -t, 60.95, 60.95 + 2 * t, -1.8 * t, 0); for (const s of [-1, 1]) facing(dark, [[s * t, TY - t * 0.9, 60.95], [s * 0.45, TY - t * 0.9, 60.95], [s * 0.45, TY - t * 0.9, 60.95 + 2 * t], [s * t, TY - t * 0.9, 60.95 + 2 * t]], [0, -99, 60])
  }

  // ------------------------------------------------------------------------------------------------ the porch
  function porch() {
    const YF = -20.35, YB = -17.2, FL = 3.72, f = faceAt(0, YF, -90), g = faceAt(0, YB, -90), H = 3.72, zc = 9.2, n = D ? 12 : 6
    const vault = (h: number, zt: number) => arch(0, h, zc, zt - h, zt, n)
    // the gabled front, its arch on two free columns
    const O = vault(3.36, 12.56)
    plane(brick, f, [[-H, zc], [H, zc], [H, 13.05], [0, 16.8], [-H, 13.05]], 0, [O]); plane(sand, f, O, -0.1, [vault(3.0, 12.2)])
    for (let i = 0; i + 1 < O.length; i++) if (O[i][1] > zc || O[i + 1][1] > zc) facing(sand, [at(f, ...O[i], -0.1), at(f, ...O[i + 1], -0.1), at(f, ...O[i + 1], 0), at(f, ...O[i], 0)], at(f, 0, zc, 0))
    const V = vault(3.0, 12.2), t: V3 = [0, -19, 9.5]
    for (let i = 0; i + 1 < V.length; i++) { const a = V[i], b = V[i + 1]; if (a[1] > zc || b[1] > zc) facing(sand, [at(f, ...a, -0.1), at(f, ...b, -0.1), at(g, ...b, 0), at(g, ...a, 0)], t) }
    if (D) beam([-2.98, YF + 0.35, 9.85], [2.98, YF + 0.35, 9.85], 0.03) // the iron tie across the arch
    // coping and stepped corbels
    const rake = (3.75 / H), zAt = (u: number) => 16.8 - Math.abs(u) * (3.75 / 3.72)
    for (const s of [-1, 1]) {
      const a: XY = [0, 17.0], b: XY = [s * 4.0, 17.0 - 4 * rake], sec = (p: XY): XY[] => [p, [p[0], p[1] - 0.55]]
      const [p, q] = [sec(a), sec(b)]
      facing(sand, [p[0], p[1], q[1], q[0]].map((x: XY) => at(f, ...x, 0.14)), at(f, 0, 14, 99)); facing(sand, [at(f, ...p[1], 0.14), at(f, ...q[1], 0.14), at(f, ...q[1], -0.02), at(f, ...p[1], -0.02)], at(f, 0, 0, 0))
      facing(sand, [at(f, ...p[0], 0.14), at(f, ...q[0], 0.14), at(f, ...q[0], -0.4), at(f, ...p[0], -0.4)], at(f, s * 99, 99, 0)); facing(sand, [at(f, ...q[0], 0.14), at(f, ...q[1], 0.14), at(f, ...q[1], -0.4), at(f, ...q[0], -0.4)], at(f, s * 99, 13, 0)); facing(sand, [at(f, ...q[1], 0.14), at(f, s * H, 16.45 - H * rake, 0.14), at(f, s * H, 16.45 - H * rake, -0.4), at(f, ...q[1], -0.4)], at(f, s * 3.9, 0, 0)); facing(sand, [at(f, ...q[0], -0.4), at(f, ...q[1], -0.4), at(f, s * H, 16.45 - H * rake, -0.4), at(f, s * H, 17 - H * rake, -0.4)], at(f, s * 3.9, 13, -99))
      if (D) for (let i = 0; i < 6; i++) { const u = s * (0.62 + i * 0.56), z = zAt(u); for (const [w, h] of [[0.1, 1.25], [0.2, 0.9]]) box(sand, f, u - w, u + w, z - h, z - 0.3, -0.02, w > 0.15 ? 0.1 : 0.08, 't') }
      // little corner shafts over the capitals, side walls, roof
      if (D) colonnette(...axis(f, s * 3.6, 0.02), 0.1, zc + 0.05, 12.6, 0.2, 0, 6)
      const w = side(s, H, 0)
      relief(brick, w, s > 0 ? rect(YF, -18.6, zc, 12.95) : rect(18.6, -YF, zc, 12.95), 0, [])
      const e = 12.98, r = 16.62, y0 = YF + 0.3
      facing(slate, [[s * 4.07, y0, e], [s * 4.07, -18.4, e], [0, -18.4, r], [0, y0, r]].map((x: number[]) => x as V3), [s * 99, -19, 99])
      facing(slate, [[s * 4.07, y0, e], [s * 4.07, -18.4, e], [s * 4.07, -18.4, e - 0.16], [s * 4.07, y0, e - 0.16]] as V3[], [s * 99, -19, e]); facing(slate, [[s * 4.07, y0, e - 0.16], [s * 4.07, -18.4, e - 0.16], [s * H, -18.4, e - 0.16], [s * H, y0, e - 0.16]] as V3[], [s * 3.9, -19, 0]); facing(slate, [[s * 4.07, y0, e], [s * 4.07, y0, e - 0.16], [s * H, y0, e - 0.16], [s * H, y0, e]] as V3[], [s * 3.9, -99, e])
      // jambs behind the columns
      const y1 = -19.55, J: XY[] = s > 0 ? [[3.0, YB], [3.0, y1], [H, y1], [H, -18.3]] : [[-H, -18.3], [-H, y1], [-3.0, y1], [-3.0, YB]]
      for (let i = 0; i < 3; i++) relief(sand, edgeFace(J[i], J[i + 1]), rect(-edgeFace(J[i], J[i + 1]).half, edgeFace(J[i], J[i + 1]).half, FL - 0.1, zc), 0, [])
      facing(sand, [[s * 3.0, YF, zc], [s * H, YF, zc], [s * H, y1, zc], [s * 3.0, y1, zc]] as V3[], [s * 3.3, -20, 0])
      // the column
      const x = s * 3.32, y = -19.97, R = (q: number, z: number) => ring(x, y, q, D ? 10 : 6, 22.5, z)
      sand.loft((D ? [[0.42, FL - 0.02], [0.42, 3.95], [0.36, 4.05], [0.35, 8.2], [0.4, 8.25], [0.4, 8.32], [0.36, 8.36], [0.44, 8.85]] : [[0.38, FL - 0.02], [0.35, 8.3], [0.44, 8.85]]).map(([q, z]: number[]) => R(q, z)))
      post(sand, x, y, 0.5, 0.45, 8.82, zc + 0.08)
    }
    post(sand, 0, YF + 0.1, 0.26, 0.24, 16.5, 17.35, 0, ''); post(sand, 0, YF + 0.1, 0.34, 0.32, 17.35, 17.5); sand.loft([ring(0, YF + 0.1, 0.36, 4, 45, 17.5), ring(0, YF + 0.1, 0.05, 4, 45, 18.0)]); sand.cap(ring(0, YF + 0.1, 0.05, 4, 45, 18.0), true)
    // the back wall: doors, lintel, the mosaic of Christ carrying the cross, two narrow niches
    const arcN = D ? 12 : 5, doors: Cut[] = [-1, 1].map((s: number): Cut => ({ p: rect(s > 0 ? 0.26 : -1.9, s > 0 ? 1.9 : -0.26, FL, 6.05), d: -0.4, m: dark, side: sand }))
    const mos: Cut = { p: roundArch(0, 2.12, 7.0, 11.55, arcN), d: -0.2, m: D ? brick : dark, side: sand, in: D ? [{ p: roundArch(0, 1.95, 7.12, 11.4, arcN), d: -0.3, m: dark }] : [] }
    if (!D) for (const c of doors) flat(dark, g, c.p, 0.07)
    relief(sand, g, [[-3, FL], [3, FL], ...V], 0, [...(D ? doors : []), mos, ...(D ? [-1, 1].map((s: number): Cut => ({ p: roundArch(s * 2.62, 0.22, FL + 0.3, 9.6, 5), d: -0.25, m: brick, side: sand })) : [])])
    const m = shift(g, 0, D ? -0.3 : -0.2)
    strip(sand, m, roundArch(0, 1.72, 7.35, 11.17, arcN), D ? 0.07 : 0.14, 0, 0.1, true)
    picture(m)
    box(sand, g, -2.2, 2.2, 6.55, 6.85, 0, 0.16)
    if (D) {
      for (const s of [-1, 1]) {
        strip(sand, g, Array.from({ length: 7 }, (_: unknown, i: number): XY => [s * 1.08 - 0.8 + (1.6 * i) / 6, 6.12 + 0.3 * Math.sin((Math.PI * i) / 6)]), 0.1, 0, 0.1)
        const h = shift(g, 0, -0.4)
        for (const k of [-1, 1]) { const u = s * 1.08 + k * 0.4; strip(sand, h, disc(u, 5.1, 0.24, 8).map(([a, b]: XY): XY => [a, 5.1 + (b - 5.1) * 2]), 0.05, 0, 0.1, true); box(sand, h, u - 0.26, u + 0.26, 4.0, 4.06, 0, 0.07) }
        bar(sand, h, [s * 1.08, FL], [s * 1.08, 6.05], 0.05, 0, 0.1, false)
      }
    }
    colonnette(...axis(g, 0, 0.05), 0.15, FL, 6.55, 0.4, 0, D ? 10 : 6)
    // floor and steps to the street, between cheeks
    ext(sand, f, [[-3.4, Z0], [0.95, Z0], [0.95, FL], [-3.4, FL]], -H, H, [0, 3])
    const st = D ? 8 : 3, top = FL - 0.02, run = 2.4 / st, dz = 1.7 / st
    const sec: XY[] = [[0.9, Z0], [0.95 + run * (st - 0), Z0]]; for (let i = st; i > 0; i--) sec.push([0.95 + run * i, top - dz * i], [0.95 + run * (i - 1), top - dz * i])
    sec.push([0.9, top - dz]); for (let i = 0; i + 1 < sec.length - 1; i++) { const a = sec[i], b = sec[i + 1]; if (Math.hypot(a[0] - b[0], a[1] - b[1]) > 1e-6) facing(sand, [at(f, -3.0, a[1], a[0]), at(f, 3.0, a[1], a[0]), at(f, 3.0, b[1], b[0]), at(f, -3.0, b[1], b[0])], i === 0 ? at(f, 0, -9, 2) : at(f, 0, 99, 99)) }
    for (const s of [-1, 1]) ext(sand, f, [[0.9, Z0], [3.4, Z0], [3.4, 2.9], [2.6, 2.9], [0.9, 4.1]], s > 0 ? 2.95 : -3.8, s > 0 ? 3.8 : -2.95)
  }
  /** The mosaic, much simplified: a pale sky and tower, the cross, Christ in white among darker figures. */
  function picture(m: Face) {
    if (!D) { bar(sand, m, [-0.1, 8.0], [0.1, 9.0], 0.5, 0, 0.08); return }
    const fig = (u: number, h: number, w: number, p: Part, d: number) => { plate(p, m, [[u - w, 7.6], [u + w, 7.6], [u + w * 0.75, 7.6 + h * 0.55], [u + w * 0.3, 7.6 + h * 0.78], [u - w * 0.3, 7.6 + h * 0.78], [u - w * 0.75, 7.6 + h * 0.55]], 0, d); plate(sand, m, disc(u, 7.6 + h * 0.88, h * 0.1, 7), 0, d) }
    fig(-1.25, 1.35, 0.26, brick, 0.08); fig(-0.72, 1.45, 0.28, slate, 0.12); fig(0.95, 1.6, 0.26, brick, 0.08); fig(1.4, 1.5, 0.2, slate, 0.12); fig(0.55, 1.5, 0.22, slate, 0.12); fig(0.12, 1.2, 0.3, sand, 0.16)
    bar(brick, m, [-0.35, 9.0], [0.95, 8.45], 0.14, 0, 0.2); bar(brick, m, [-0.05, 8.25], [0.4, 9.55], 0.14, 0, 0.22)
    plate(slate, m, [[0.55, 9.6], [1.55, 9.6], [1.55, 9.75], [1.4, 10.2], [1.1, 10.6], [0.55, 10.6]], 0, 0.07); plate(copper, m, [[-0.75, 10.35], [0.35, 10.3], [0.4, 10.5], [0.1, 10.72], [-0.45, 10.75]], 0, 0.07)
  }

  // ------------------------------------------------------------------------------------------------ stair towers and chapels
  function stair(s: number) {
    const cx = s * 8.72, cy = -8.12, sq = (h: number): XY[] => [[cx - h, cy - h], [cx + h, cy - h], [cx + h, cy + h], [cx - h, cy + h]], q = (h: number, z: number) => sq(h).map((p: XY) => v3(p, z))
    for (const a of [0, 90, 180, 270]) {
      const f = (r: number): Face => ({ ...faceAt(cx, cy, a), ...((g: Face) => ({ x: g.x + g.nx * r, y: g.y + g.ny * r }))(faceAt(cx, cy, a)) })
      const out = a === (s > 0 ? 0 : 180), front = a === 270, F0 = f(2.26), F1 = f(2.14), F2 = f(1.98)
      const show = out || front, hid = a === (s > 0 ? 180 : 0)
      if (!hid) relief(sand, F0, rect(-2.26, 2.26, Z0, 8.9), 0, out && D ? [{ p: roundArch(0, 0.62, 2.4, 5.6, N), d: -0.45, m: dark }] : [])
      if (out && !D) flat(dark, F0, roundArch(0, 0.62, 1.4, 5.6, 3), 0.07)
      const cuts: Cut[] = show ? some([light(F1, 0, 0.3, 14.35, 15.85, 0.28, { d: -0.32 }), ...(D ? [light(F1, 0, 0.27, 9.95, 11.15, 0.34, { d: -0.32 })] : [])]) : []
      if (!hid) relief(brick, F1, rect(-2.14, 2.14, 9.2, 17.2), 0, cuts)
      if (!hid) for (const k of [-1, 1]) if (!D) flat(sand, F1, k > 0 ? rect(1.5, 2.21, 9.2, 17.2) : rect(-2.21, -1.5, 9.2, 17.2), 0.07); else box(sand, F1, k > 0 ? 1.56 : -2.26, k > 0 ? 2.26 : -1.56, 9.2, 17.2, 0, 0.12, 'tb')
      if (!hid) frieze(F1, -1.56, 1.56, 17.25, 0.6, 0.78)
      gablet(f(2.0), 2.0, 22.0, 0.12, 24.35, 0.28, 0.17)
      if (hid && D) { relief(sand, F2, rect(-1.98, 1.98, 17.9, 21.8), 0, [{ p: rect(-1.42, 1.42, 18.2, 21.62), d: -0.1, m: brick, side: sand }]); frieze(shift(F2, 0, -0.1), -1.42, 1.42, 21.66, 0.45, 0.47); continue }
      if (!D) { relief(sand, F2, rect(-1.98, 1.98, 17.9, 21.8), 0, []); flat(brick, F2, rect(-1.35, 1.35, 20.95, 21.55), 0.07); for (const k of [-1, 1]) flat(win, F2, roundArch(k * 0.5, 0.31, 18.35, 20.85, 3), 0.07); continue }
      relief(sand, F2, rect(-1.98, 1.98, 17.9, 21.8), 0, [{ p: rect(-1.42, 1.42, 18.2, 21.62), d: -0.1, m: brick, side: sand, in: some([-1, 1].map((k: number) => light(F2, k * 0.52, 0.31, 18.35, 20.85, 0, { d: -0.42, m: win }))) }])
      const g = shift(F2, 0, -0.1)
      for (const k of [-1, 1]) {
        const n = 5; strip(sand, g, Array.from({ length: n + 1 }, (_: unknown, i: number): XY => { const t = (Math.PI * i) / n; return [k * 0.52 + 0.42 * Math.cos(t), 20.54 + 0.42 * Math.sin(t)] }), 0.2, 0, 0.09)
        box(sand, g, k > 0 ? 0.85 : -1.1, k > 0 ? 1.1 : -0.85, 18.3, 20.54, 0, 0.09)
      }
      colonnette(...axis(g, 0, 0.0), 0.11, 18.35, 20.54, 0.2, 0, 6); frieze(g, -1.42, 1.42, 21.66, 0.45, 0.47)
    }
    // the strip of the inner side in front of the nave's front wall
    for (const [m, r, z0, z1] of [[sand, 2.26, Z0, 8.9], [brick, 2.14, 9.2, 17.2]] as [Part, number, number, number][]) { const x = cx - s * r; facing(m, [[x, cy - r, z0], [x, -9.6, z0], [x, -9.6, z1], [x, cy - r, z1]] as V3[], [0, cy, z0]) }
    const band = (r: V3[][]) => sand.loft(D ? r : [r[0], r[2], r[3]])
    band([q(2.2, 8.7), q(2.46, 8.95), q(2.46, 9.1), q(2.08, 9.45)]); band([q(2.1, 17.15), q(2.42, 17.45), q(2.42, 17.6), q(1.95, 17.95)])
    band([q(1.94, 21.6), q(2.24, 21.85), q(2.24, 22.0), q(1.96, 22.14)])
    const tip = (i: number, r: number, z: number): V3 => [cx + r * [1, 0, -1, 0][i % 4], cy + r * [0, 1, 0, -1][i % 4], z], c = sq(2.0)
    for (let i = 0; i < 4; i++) { // four diagonal slates between the gables' tips
      const v = c[(i + 2) % 4], t: V3 = [cx + (v[0] - cx) * 99, cy + (v[1] - cy) * 99, 99]
      facing(slate, [tip(i, 2.0, 24.35), tip(i + 1, 2.0, 24.35), tip(i + 1, 0.12, 28.35), tip(i, 0.12, 28.35)], t)
      facing(slate, [tip(i, 2.0, 24.35), v3(v, 22.12), tip(i + 1, 2.0, 24.35)], t)
    }
    const k = (r: number, z: number) => ring(cx, cy, r, D ? 8 : 4, 0, z); sand.loft([k(0.16, 28.2), k(0.22, 28.32), k(0.13, 28.45), k(0.03, 28.75)]); sand.cap(k(0.16, 28.2), false); sand.cap(k(0.03, 28.75), true)
  }
  /** The round chapels beside the porch: an arcade of windows, a low lead cone. */
  function chapel(s: number) {
    const cx = 7.15, cy = -13.5, P = (a: number, r: number): XY => { const t = (a * Math.PI) / 180; return [s * (cx + r * Math.cos(t)), cy + r * Math.sin(t)] }, st = 28.5, n = 6
    const angs = Array.from({ length: n + 1 }, (_: unknown, i: number) => 36.5 - st * (n - i)), poly = angs.map((a: number) => P(a, 3.25)), line = (r: number): XY[] => [...angs.map((a: number) => P(a, r)), P(62, r), [P(62, r)[0], -10.3]], ringAt = (r: number, z: number): V3[] => { const q = line(r).map((p: XY) => v3(p, z)); return s > 0 ? q : q.reverse() }
    // a plain strip of wall runs into the stair tower
    const L = line(3.25); for (const i of [n, n + 1]) { const f = edgeFace(...(s > 0 ? [L[i], L[i + 1]] : [L[i + 1], L[i]]) as [XY, XY]); relief(sand, f, rect(-f.half, f.half, Z0, 3.9), 0, []); relief(brick, f, rect(-f.half, f.half, 3.9, 8.75), 0, []) }
    for (let i = 0; i < n; i++) {
      const [a, b] = s > 0 ? [poly[i], poly[i + 1]] : [poly[i + 1], poly[i]], f = edgeFace(a, b), h = f.half
      relief(sand, f, rect(-h, h, Z0, 3.9), 0, [])
      relief(brick, f, rect(-h, h, 3.9, 8.75), 0, D ? [{ p: roundArch(0, 0.6, 3.9, 7.62, N), d: -0.35, m: win, side: sand }] : [])
      if (!D) { flat(sand, f, roundArch(0, 0.78, 3.9, 7.84, 3), 0.07); flat(win, f, roundArch(0, 0.56, 3.9, 7.6, 3), 0.14); continue }
      const m = 6; strip(sand, f, Array.from({ length: m + 1 }, (_: unknown, j: number): XY => { const t = (Math.PI * j) / m; return [0.7 * Math.cos(t), 7.02 + 0.7 * Math.sin(t)] }), 0.2, 0, 0.1)
      { for (const u of [-0.2, 0.2]) bar(slate, f, [u, 3.9], [u, 7.55], 0.05, -0.35, -0.28, false); for (const z of [4.7, 5.5, 6.3, 7.0]) bar(slate, f, [-0.59, z], [0.59, z], 0.05, -0.35, -0.28, false) }
    }
    angs.forEach((a: number) => { const [x, y] = P(a, 3.24); if (D) colonnette(x, y, 0.15, 3.85, 6.95, 0.34, s > 0 ? a : -a, 6); })
    // cornice and roof run on into the walls behind
    const open = (m: Part, A: V3[], B: V3[]) => { for (let i = 0; i + 1 < A.length; i++) m.quad(A[i], A[i + 1], B[i + 1], B[i]) }
    const pr: XY[] = D ? [[3.23, 8.65], [3.36, 8.72], [3.36, 8.85], [3.55, 9.0], [3.55, 9.18], [3.3, 9.18]] : [[3.23, 8.65], [3.55, 9.12], [3.3, 9.12]]
    for (let i = 0; i + 1 < pr.length; i++) open(sand, ringAt(...pr[i]), ringAt(...pr[i + 1]))
    const R = ringAt(3.55, D ? 9.18 : 9.12), t: V3 = [s * 6.5, cy, 10.55]; for (let i = 0; i + 1 < R.length; i++) slate.tri(R[i], R[i + 1], t)
    // the ledge around the plinth
    if (D) open(sand, ringAt(3.23, 3.55), ringAt(3.42, 3.65)); if (D) open(sand, ringAt(3.42, 3.65), ringAt(3.42, 3.78)); if (D) open(sand, ringAt(3.42, 3.78), ringAt(3.23, 3.92))
  }

  // ------------------------------------------------------------------------------------------------ nave, transept, choir
  /** The lower storey all round, up to the string on which the big windows stand. */
  function lowerWalls() {
    const n = OUT.length
    for (let i = 0; i < n - 1; i++) {
      const a = OUT[i], b = OUT[i + 1], f = edgeFace(a, b), h = f.half, s = i < 10 ? 1 : -1, j = s > 0 ? i : n - 2 - i, cuts: (Cut | null)[] = [], U = (y: number) => (y - f.y) * s
      if (j === 0) for (const y of [-4.05, -2.67]) cuts.push(light(f, U(y), 0.46, 4.2, 6.75, 0.18, { cols: 3, dz: 0.6 }))
      if (j === 4 && s > 0) cuts.push(light(f, U(QY), 0.55, 4.2, 7.3, 0.3, { cols: 3, dz: 0.6 }), light(f, U(QY - 1.6), 0.42, 4.2, 6.35, 0.3, { cols: 3, dz: 0.6 }), light(f, U(QY + 1.6), 0.42, 4.2, 6.35, 0.3, { cols: 3, dz: 0.6 }))
      if (j === 5 && s < 0) cuts.push(light(f, 1.55, 0.4, 2.7, 6.0, 0.22, { m: dark }))
      if (j === 8) { const c = U(20.72); if (!D) { flat(sand, f, disc(c, 7.15, 0.88, 8), 0.07); flat(win, f, disc(c, 7.15, 0.55, 8), 0.14) } else cuts.push({ p: disc(c, 7.15, 0.88, D ? 16 : 10), d: -0.1, m: sand, side: sand, in: [{ p: disc(c, 7.15, 0.55, D ? 14 : 8), d: -0.35, m: win }] }); if (D) for (const t of [0, 1, 2]) bar(slate, f, [c - 0.54 * Math.cos((t * Math.PI) / 3), 7.15 - 0.54 * Math.sin((t * Math.PI) / 3)], [c + 0.54 * Math.cos((t * Math.PI) / 3), 7.15 + 0.54 * Math.sin((t * Math.PI) / 3)], 0.06, -0.35, -0.28, false) }
      if (!D) relief(sand, f, rect(-h, h, Z0, 3.6), 0, [])
      relief(brick, f, rect(-h, h, D ? 2.4 : 3.6, STR), 0, some(cuts))
    }
    const o = OUT
    if (D) hoop(sand, o, [[0, Z0], [0.14, Z0], [0.14, 3.5], [-0.02, 3.68]].slice(1) as XY[])
    hoop(sand, o, (D ? [[0, STR - 0.3], [0.1, STR - 0.22], [0.26, STR], [0.26, STR + 0.2], [-0.02, STR + 0.42]] : [[0, STR - 0.3], [0.26, STR + 0.05], [-0.02, STR + 0.42]]) as XY[])
    for (const s of [1, -1]) { // flat roofs over the corner bays
      const r = (q: XY[]) => lid(slate, q.map(([x, y]: XY): XY => [s * x, y]), STR + 0.41)
      r([[8.9, -1.2], [10.17, -1.2], [10.17, -0.58], [13.5, 2.75], [13.5, 5], [8.9, 5]]); r([[8.9, 12], [13.5, 12], [13.5, 14.15], [10.17, 17.48], [8.9, 19.1]])
    }
  }
  function eaves(f: Face, u0: number, u1: number) {
    ext(sand, f, (D ? [[-0.05, 17.05], [0.1, 17.12], [0.16, 17.3], [0.32, 17.45], [0.32, 17.58], [-0.05, 17.58]] : [[-0.05, 17.05], [0.32, 17.42], [0.32, 17.62], [-0.05, 17.62]]) as XY[], u0, u1, D ? [4, 5] : [3], D ? '' : 'lr')
    ext(slate, f, [[-0.05, 17.58], [OV, 17.58], [OV, EAVE], [-0.05, EAVE]], u0, u1, D ? [3] : [0, 2, 3], D ? '' : 'lr')
    if (D) frieze(f, u0, u1, 17.14, 0.62, 0.9)
  }
  function upperWalls() {
    for (const s of [1, -1]) {
      const y0 = -5.95, y1 = 4.45, f = side(s, 9, 0), U = (y: number) => s * y, R = (a: number, b: number, z0: number, z1: number) => (s > 0 ? rect(a, b, z0, z1) : rect(-b, -a, z0, z1))
      const big = (g: Face, y: number, top: number) => light(g, U(y), 1.13, 9.65, top, 0.36, { cols: 6, dz: 0.78, fan: true, n: D ? 7 : 4 })
      relief(brick, f, R(y0, y1, STR, 17.6), 0, some([big(f, -3.2, 15.85), big(f, 1.95, 15.85)]))
      relief(brick, f, R(12.45, 18.95, STR, 17.6), 0, some([big(f, 15.0, 15.6)]))
      eaves(f, Math.min(U(y0), U(y1)), Math.max(U(y0), U(y1))); eaves(f, Math.min(U(12.45), U(18.4)), Math.max(U(12.45), U(18.4)))
      // the pilaster between the nave windows, on a gabled buttress
      box(sand, f, U(-0.8) - 0.42, U(-0.8) + 0.42, 13.4, 17.1, 0, 0.18, 'bt')
      const b = U(-0.95); box(sand, f, b - 0.47, b + 0.47, 9.3, 13.1, 0, 0.62, 't'); box(sand, f, b - 0.6, b + 0.6, 13.05, 13.2, 0, 0.72)
      facing(sand, [at(f, b - 0.6, 13.2, 0.72), at(f, b + 0.6, 13.2, 0.72), at(f, b, 13.95, 0.72)], at(f, b, 13, 99)); for (const k of [-1, 1]) facing(sand, [at(f, b + k * 0.6, 13.2, 0.72), at(f, b, 13.95, 0.72), at(f, b, 13.95, -0.02), at(f, b + k * 0.6, 13.2, -0.02)], at(f, b + k * 99, 99, 0))
      // quoins where the nave meets the stair tower, the downpipe
      box(sand, f, Math.min(U(-5.95), U(-5.3)), Math.max(U(-5.95), U(-5.3)), 9.4, 17.05, 0, 0.1, 'bt')
      if (D) { post(slate, s * 9.24, -5.15, 0.07, 0.07, 1.0, 17.11, 0, 'b'); post(slate, s * 5.0, 19.12, 0.07, 0.07, 1.0, 17.11, 0, 'b') }
      // the end wall beside the choir, the transept's side walls
      const g = faceAt(0, 18.95, 90), e = s > 0 ? rect(-9, -4.5, STR, 17.6) : rect(4.5, 9, STR, 17.6); relief(brick, g, e, 0, []); eaves(g, s > 0 ? -8.3 : 4.6, s > 0 ? -4.6 : 8.3)
      for (const [y, a] of [[4.45, -90], [12.45, 90]]) { const w = faceAt(0, y, a), k = a < 0 ? s : -s, r = k > 0 ? rect(9, 13.4, STR, 17.6) : rect(-13.4, -9, STR, 17.6); relief(brick, w, r, 0, []); eaves(w, k > 0 ? 9 : -13.3, k > 0 ? 13.3 : -9) }
      // the nave's front wall between tower and stair tower, with a little parapet
      const F = faceAt(0, -9.7, -90), x0 = 3.6, x1 = 6.8, rr = (z0: number, z1: number) => (s > 0 ? rect(x0, x1, z0, z1) : rect(-x1, -x0, z0, z1)), a0 = s > 0 ? x0 : -x1, a1 = s > 0 ? x1 : -x0
      relief(sand, F, rr(Z0, 3.9), 0, []); relief(brick, F, rr(3.9, 21.0), 0, []); frieze(F, a0, a1, 17.22, 0.62, 0.8); ext(sand, F, [[-0.02, 17.15], [0.26, 17.4], [0.26, 17.55], [-0.02, 17.85]], a0, a1, [3], 'lr')
      if (D) frieze(F, a0, a1, 20.75, 0.5, 0.75)
      ext(sand, F, [[-0.55, 20.7], [0, 20.7], [0.24, 20.95], [0.24, 21.12], [-0.55, 21.12]], a0, a1, [0], 'lr'); ext(slate, F, [[-0.6, 21.08], [0.32, 21.08], [0.32, 21.2], [-0.6, 21.75]], a0, a1, [], 'lr')
      facing(brick, [[a0, -9.15, 19.5], [a1, -9.15, 19.5], [a1, -9.15, 20.7], [a0, -9.15, 20.7]] as V3[], [0, 99, 20])
    }
    // the gable over it, behind the tower
    facing(brick, [[-6.1, -9.32, 20.9], [6.1, -9.32, 20.9], [0, -9.32, RIDGE]], [0, -99, 22])
  }
  function transept(s: number) {
    const f = side(s, 13.4, QY), sl = 1.317, top = 22.75, w = 3.3, p: XY[] = [[-4, STR], [4, STR], [4, 17.6], [(top - 17.6) / sl, 17.6], [0, top], [-(top - 17.6) / sl, 17.6], [-4, 17.6]]
    const twin: Cut[] = D ? [{ p: rect(-0.5, 0.5, 17.95, 19.35), d: -0.1, m: sand, side: sand, in: [-1, 1].map((k: number): Cut => ({ p: roundArch(k * 0.23, 0.16, 18.05, 19.2, 4), d: -0.4, m: dark })) }] : some([light(f, 0, 0.36, 18.0, 19.2, 0, { m: dark })])
    relief(brick, f, p, 0, some([light(f, 0, 2.1, 9.65, 16.85, 0.42, { cols: 10, dz: 0.82, fan: true, n: D ? 9 : 5 }), ...twin]))
    const back = shift(f, 0, -0.45)
    facing(sand, [[w, 17.6], [w, top + 0.12 - w * sl], [0, top + 0.12], [-w, top + 0.12 - w * sl], [-w, 17.6]].map(([u, z]: number[]) => at(back, u, z)), at(f, 0, 18, -99))
    for (const k of [-1, 1]) {
      const a: XY = [0, top + 0.12], b: XY = [k * w, top + 0.12 - w * sl], h = 0.62
      facing(sand, [a, b, [b[0], b[1] - h] as XY, [0, a[1] - h] as XY].map((x: XY) => at(f, ...x, 0.14)), at(f, 0, 18, 99))
      facing(sand, [at(f, b[0], b[1] - h, 0.14), at(f, 0, a[1] - h, 0.14), at(f, 0, a[1] - h, -0.02), at(f, b[0], b[1] - h, -0.02)], at(f, 0, 0, 0))
      facing(sand, [at(f, ...a, 0.14), at(f, ...b, 0.14), at(f, ...b, -0.5), at(f, ...a, -0.5)], at(f, k * 99, 99, 0))
      if (D) for (let i = 0; i < 5; i++) { const u = k * (0.55 + i * 0.54), z = top - Math.abs(u) * sl; for (const [q, l] of [[0.1, 1.35], [0.2, 0.95]]) box(sand, f, u - q, u + q, z - l, z - 0.4, -0.02, q > 0.15 ? 0.1 : 0.08, 't') }
      box(sand, f, k > 0 ? 2.85 : -3.3, k > 0 ? 3.3 : -2.85, 9.4, 17.6, 0, 0.1, 'b')
    }
    for (const k of [-1, 1]) facing(sand, [at(f, k * w, 17.6, 0.14), at(f, k * w, top + 0.12 - w * sl, 0.14), at(f, k * w, top + 0.12 - w * sl, -0.5), at(f, k * w, 17.6, -0.5)], at(f, k * 99, 18, 0))
    const c = at(f, 0, 0, -0.2); post(sand, c[0], c[1], 0.24, 0.24, top - 0.3, 23.0, 0, 't')
    // the roof
    const y = (k: number) => QY + k * (4 + OV), x0 = (RIDGE - 22.5) / SL
    // steep behind the gable's coping, flatter over the eaves
    const zk = 22.5 - w * sl, xk = (RIDGE - zk) / SL
    for (const k of [-1, 1]) {
      facing(slate, [[s * x0, QY, 22.5], [s * xk, QY + k * w, zk], [s * 13.05, QY + k * w, zk], [s * 13.05, QY, 22.5]] as V3[], [s * 11, k * 99, 99])
      facing(slate, [[s * xk, QY + k * w, zk], [s * (9 + OV), y(k), EAVE], [s * 13.39, y(k), EAVE], [s * 13.39, QY + k * w, zk]] as V3[], [s * 11, k * 99, 99])
    }
    if (s < 0) foyer()
  }
  /** The glass foyer of 2014 under the left transept window: grey frames, a door leaf in it. */
  function foyer() {
    const x = -14.05, y0 = 6.15, y1 = 10.95, zt = 8.3, zb = 2.3, f = faceAt(x, QY + 0.1, 180)
    const r = (z: number): V3[] => [[-13.45, y0, z], [-13.45, y1, z], [x, y1, z], [x, y0, z]]
    win.loft([r(zb), r(zt)]); sand.loft([r(Z0), r(zb)])
    const o = (z: number): V3[] => [[-13.45, y0 - 0.12, z], [x - 0.12, y0 - 0.12, z], [x - 0.12, y1 + 0.12, z], [-13.45, y1 + 0.12, z]]
    slate.loft([o(zt).reverse(), o(zt + 0.22).reverse()]); slate.cap(o(zt + 0.22).reverse(), true); slate.cap(o(zt).reverse(), false)
    if (D) { for (const u of [-2.36, -1.2, 0, 1.2, 2.36]) box(slate, f, u - 0.035, u + 0.035, zb, zt, 0, 0.08, 'tb'); bar(slate, f, [-2.36, 4.75], [2.36, 4.75], 0.07, 0, 0.1); plate(dark, f, rect(0.12, 1.08, zb + 0.05, 4.65), 0, 0.07) }
  }
  /** A square pier set diagonally: ashlar below the string, brick panels above, a copper cap. */
  function pier(x: number, y: number, h0: number, h1: number, zt: number, tip: number, out: XY) {
    const q = (h: number, z: number) => ring(x, y, h * Math.SQRT2, 4, 0, z)
    sand.loft(D ? [q(h0 + 0.14, Z0), q(h0 + 0.14, 3.5), q(h0, 3.7), q(h0, STR - 0.3), q(h0 + 0.24, STR), q(h0 + 0.24, STR + 0.2), q(h1, 9.75)] : [q(h0, Z0), q(h0, STR - 0.3), q(h0 + 0.24, STR + 0.05), q(h1, 9.75)])
    for (const a of [45, 135, 225, 315]) {
      const c = Math.cos((a * Math.PI) / 180), s = Math.sin((a * Math.PI) / 180), f = faceAt(x + c * h1, y + s * h1, a)
      if (c * out[0] + s * out[1] > -0.3) panel(f, -h1, h1, 9.75, zt - 0.3, 0.3, 10.0, zt - 0.4); else relief(sand, f, rect(-h1, h1, 9.75, zt - 0.3), 0, [])
    }
    sand.loft([q(h1 - 0.02, zt - 0.32), q(h1 + 0.22, zt - 0.1), q(h1 + 0.22, zt + 0.05), q(h1 + 0.08, zt + 0.12), q(h1 + 0.08, tip - 0.55)].slice(0, D ? 5 : 3))
    if (D) { copper.loft([q(h1 + 0.16, tip - 0.58), q(h1 + 0.16, tip - 0.48)]); copper.cap(q(h1 + 0.16, tip - 0.58), false) } else sand.loft([q(h1 + 0.16, zt + 0.05), q(h1 + 0.16, tip - 0.48)])
    const r = q(h1 + 0.16, tip - 0.48); for (let i = 0; i < 4; i++) copper.tri(r[i], r[(i + 1) % 4], [x, y, tip])
  }
  /** The stone doorways set across the four corner bays. */
  function aedicule(s: number, n: number) {
    const cy = n ? 16.9 - 1.17 : 1.17, cx = 11.92, a = (n ? 45 : -45), F = faceAt(s * cx, cy, s > 0 ? a : 180 - a), d = 0.6, g = shift(F, 0, d), w = 1.3, z0 = 2.35
    const hole = roundArch(0, 0.8, 7.0, 8.05, 6)
    if (!D) {
      ext(sand, F, [[-0.05, 6.6], [d, 6.6], [d + 0.2, STR + 0.05], [-0.05, STR + 0.42]], -w, w, [3])
      for (const k of [-1, 1]) { const [x, y] = axis(F, k * 1.04, 0.3); post(sand, x, y, 0.24, 0.24, Z0, 6.65, (Math.atan2(F.ny, F.nx) * 180) / Math.PI, '') }
      flat(sand, F, rect(-0.85, 0.85, 1.6, 6.6), 0.07); flat(dark, F, rect(-0.65, 0.65, 1.6, 6.1), 0.14); flat(win, shift(F, 0, d + 0.1), disc(0, 7.6, 0.42, 6), 0.06)
      return
    }
    // the block over the columns
    relief(sand, g, rect(-w, w, 7.0, STR - 0.1), 0, [{ p: hole, d: 0, open: true }])
    rim(sand, g, hole.slice(0), -d, 0, true)
    box(sand, F, -0.82, 0.82, 6.84, 7.0, 0, d, 't') // the lintel under the round light
    for (const k of [-1, 1]) {
      facing(sand, [at(F, k * w, 7.0, -0.05), at(F, k * w, 7.0, d), at(F, k * w, STR - 0.1, d), at(F, k * w, STR - 0.1, -0.05)], at(F, k * 99, 8, 0))
      facing(sand, [at(F, k * 0.8, 7.0, 0), at(F, k * w, 7.0, 0), at(F, k * w, 7.0, d), at(F, k * 0.8, 7.0, d)], at(F, k, 0, 0.3))
      const [x, y] = axis(F, k * 1.04, 0.36), deg = (Math.atan2(F.ny, F.nx) * 180) / Math.PI
      if (D) { colonnette(x, y, 0.17, z0 + 1.0, 7.02, 0.4, deg, 6); post(sand, x, y, 0.3, 0.3, Z0, z0 + 1.02, deg, 't') } else { post(sand, x, y, 0.2, 0.2, Z0, 6.5, deg, ''); post(sand, x, y, 0.29, 0.27, 6.5, 7.02, deg) }
    }
    ext(sand, F, [[-0.05, STR - 0.3], [d, STR - 0.3], [d + 0.26, STR], [d + 0.26, STR + 0.2], [-0.05, STR + 0.42]], -w - 0.2, w + 0.2, [4])
    // the wall inside it: a round light over two arched doors
    const m = shift(F, 0, 0), b = roundArch(0, 0.8, Z0 + 1.6, 8.05, 6)
    plate(sand, m, b, 0, 0.21)
    const q = shift(F, 0, 0.21)
    flat(win, q, disc(0, 7.35, 0.42, 10), 0.07); if (D) { strip(sand, q, disc(0, 7.35, 0.48, 10), 0.12, 0, 0.13, true); for (const t of [0, 1]) bar(sand, q, t ? [0, 6.95] : [-0.4, 7.35], t ? [0, 7.75] : [0.4, 7.35], 0.07, 0, 0.13) }
    for (const k of [-1, 1]) plate(dark, q, roundArch(k * 0.37, 0.3, z0 + 0.1, 6.35, 4), 0, 0.07)
    if (D) for (const k of [-1, 1]) box(sand, shift(q, 0, 0.07), k * 0.37 - 0.025, k * 0.37 + 0.025, z0 + 0.1, 6.2, 0, 0.07, 'b')
  }
  function apse() {
    const up = APSE, lo: XY[] = [[5.46, 18.95], [5.46, 22.43], [2.24, 25.65], [-2.24, 25.65], [-5.46, 22.43], [-5.46, 18.95]]
    for (let i = 0; i < 5; i++) {
      const f = edgeFace(up[i], up[i + 1]), h = f.half, c = i === 0 ? 20.7 - f.y : i === 4 ? f.y - 20.7 : 0
      relief(brick, f, rect(-h, h, 9.6, 17.6), 0, D ? [{ p: roundArch(c, 1.36, 10.45, 16.1, 6), d: -0.1, m: sand, side: sand, in: [{ p: roundArch(c, 1.1, 10.45, 15.84, 6), d: -0.35, m: sand, in: some([light(f, c, 0.64, 10.6, 15.2, 0, { d: -0.7, cols: 2, dz: 1.05 })]) }] }] : [{ p: roundArch(c, 1.3, 10.45, 16.0, 4), d: -0.3, m: sand, side: sand }])
      if (!D) flat(win, f, roundArch(c, 0.64, 10.6, 15.2, 3), -0.2)
      if (D) frieze(f, -h + 0.12, h - 0.12, 17.14, 0.6, 0.7)
      // the lean-to roof over the lower storey
      const o = grow(lo, 0.3), a = o[i], b = o[i + 1]
      facing(slate, [v3(i === 0 ? [a[0], 18.9] : a, STR + 0.26), v3(i === 4 ? [b[0], 18.9] : b, STR + 0.26), v3(i === 4 ? [up[5][0], 18.9] : up[i + 1], 10.42), v3(i === 0 ? [up[0][0], 18.9] : up[i], 10.42)], [f.x + f.nx * 99, f.y + f.ny * 99, 99])
    }
    const e: XY[] = D ? [[0, 17.05], [0.1, 17.12], [0.16, 17.3], [0.32, 17.45], [0.32, 17.62]] : [[0, 17.05], [0.32, 17.62]]
    hoop(sand, up, e); hoop(slate, up, (D ? [[0.1, 17.58], [OV, 17.58], [OV, EAVE]] : [[0.3, 17.6], [OV, EAVE]]) as XY[])
    for (let i = 1; i < 5; i++) { // corner buttresses and shafts
      const a = [22.5, 67.5, 112.5, 157.5][i - 1], t = (a * Math.PI) / 180, c = Math.cos(t), s = Math.sin(t), f = faceAt(lo[i][0], lo[i][1], a)
      ext(sand, f, [[-0.5, Z0], [0.62, Z0], [0.62, 8.95], [-0.5, 8.95]], -0.47, 0.47, [0, 3]); ext(sand, f, [[-0.75, 8.93], [0.76, 8.93], [0.76, 9.2], [-0.75, 10.65]], -0.58, 0.58)
      const [x, y] = [up[i][0] + c * 0.03, up[i][1] + s * 0.03]
      if (D) { colonnette(x, y, 0.16, 10.3, 14.75, 0.36, a, 8); post(sand, x, y, 0.09, 0.09, 14.7, 17.1, a, '') } else post(sand, x, y, 0.2, 0.2, 10.2, 14.75, a, 't')
    }
  }
  function roofs() {
    const zx = (x: number) => RIDGE - SL * x, ye = 18.95 + OV, W = 9 + OV, tip: V3 = [0, 16.6, RIDGE], yw = -9.3
    for (const s of [1, -1]) {
      facing(slate, [tip, [s * W, ye, EAVE], [s * W, -6, EAVE], [s * 6.8, -6, zx(6.8)], [s * 6.8, yw, zx(6.8)], [0, yw, RIDGE]], [s * 99, 0, 99])
      for (const y of D ? [-3.1, 1.3, 14.6] : []) hatch(s, y)
    }
    facing(slate, [tip, [W, ye, EAVE], [-W, ye, EAVE]], [0, 99, 99])
    // the choir's roof
    const o = grow(APSE, OV), z1 = 22.9, k = (ye - 16.6) / (RIDGE - EAVE), yb = 16.6 + (RIDGE - z1) * k, t: V3 = [0, 22.45, z1]
    for (let i = 1; i < 4; i++) facing(slate, [v3(o[i], EAVE), v3(o[i + 1], EAVE), t], [o[i][0] + o[i + 1][0], 99, 99])
    for (const s of [1, -1]) facing(slate, [[0, yb, z1], [s * o[0][0], ye - 0.02, EAVE], [s * o[0][0], o[1][1], EAVE], t], [s * 99, 20, 99])
    if (D) { // ridge and hip tiles
      const roll = (p: V3, q: V3) => { const l = Math.hypot(q[0] - p[0], q[1] - p[1]), x = (-(q[1] - p[1]) / l) * 0.14, y = ((q[0] - p[0]) / l) * 0.14, c = (e: V3, m: number, h: number): V3 => [e[0] + x * m, e[1] + y * m, e[2] + h]; for (const m of [-1, 1]) facing(slate, [c(p, m, -0.3), c(q, m, -0.3), c(q, 0, 0.09), c(p, 0, 0.09)], [p[0] + x * m * 999, p[1] + y * m * 999, 99]) }
      const hip = (p: V3, q: V3) => roll([0, 1, 2].map((k: number) => p[k] + (q[k] - p[k]) * 0.07) as V3, q) // from just above the eave
      roll([0, yw, RIDGE], tip); for (const s of [1, -1]) { hip([s * W, ye, EAVE], tip); roll([s * x4(), QY, 22.5], [s * 13, QY, 22.5]); hip([s * o[1][0], o[1][1], EAVE], t); hip([s * o[2][0], o[2][1], EAVE], t) }
      roll([0, yb, z1], t)
    }
    function x4() { return (RIDGE - 22.5) / SL }
    /** The little triangular roof lights. */
    function hatch(s: number, y: number) {
      const x = 6.6, z = zx(x), x2 = x - 1.25 / SL, p: V3[] = [[s * x, y - 0.75, z], [s * x, y + 0.75, z], [s * x, y, z + 1.25]]
      facing(sand, p, [s * 99, y, z]); for (const k of [0, 1]) facing(slate, [p[k], p[2], [s * x2, y, z + 1.25]], [s * 9, y + (k ? 99 : -99), z + 99])
      const g = side(s, x, y); plate(dark, g, arch(0, 0.33, z + 0.1, z + 0.35, z + 0.68, 4), 0, 0.07)
    }
  }
}

if (import.meta.main) for (const D of [false, true]) {
  const m = build(D)
  saveModel(D ? `${ID}.detail` : ID, 'Kreuzeskirche', [
    [m.brick, finish('red-brick', 0x7f5045)], [m.sand, finish('ruhr-sandstone', 0x9f8a6c)], [m.slate, finish('slate', 0x55565c)],
    [m.copper, finish('copper', 0xa4c9ba)], [m.win, { ...PALETTE.window, color: 0x333a44 }], [m.dark, finish('dark-metal', 0x353a42)],
  ], { ox: OX, oy: OY, z0: Z0, maxTris: D ? 40000 : 6500, maxBytes: D ? 1500000 : 250000 })
}
