/**
 * Kyiv River Port (Richkovyi vokzal), the river passenger terminal on Poshtova
 * Square, built 1957-1961, since 2023 the seat of American University Kyiv.
 *
 * FRAME: x points to the river (compass 72.1), y along the building (342.1),
 * z up, metres; the anchor is OSM way/27818316's inside, 50.459065 N 30.527028 E.
 *
 * LIFT: the building stands on a bank. The river quay lies 6 m below the
 * square, so the river front has four storeys and the square front two. The
 * map puts y = 0 at the lowest ground under the model (the north-east corner)
 * and its smoothed ground runs as a slope under the house, up to 7 m higher at
 * the square. The quay level stands LIFT above y = 0 so that the square's
 * ground stays below the portico floor; below it is plain light grey base.
 *
 * SOURCES (photos, all Wikimedia Commons, CC BY-SA 4.0)
 * [A] Kyiv - River station with reflection.jpg, Віктор Полянко, 2024: the whole river front
 * [B] Вид на речной вокзал, Подол, город Киев.jpg, U+1EGE13: the square front, head on, with both flags
 * [C] Вид на речной вокзал, Украина, город Киев, Подол.jpg, U+1EGE13: square front and tower from the north-west
 * [D] Київський річковий вокзал.jpg, Navigator334, 13 July 2019: river front and north end from the north-east, before the renovation
 * [E] Річковий вокзал, Київ 03.jpg, Ірина Бучнєва, 28 October 2024: the round south end
 * [F] Вхідна група. Загальний вигляд.jpg, Gala Agieieva, 2020: portico with its drawings, before the renovation
 * [G] Річковий вокзал 05.11.2023 01.jpg and 03.jpg, Maryokhrimenko: square front and tower after the renovation
 * [H] Weather vane at the river station in Kyiv.jpg, Kiyanka: the sailing ship and the compass arms
 * [I] 80-385-0239 Річковий вокзал.jpg, Константинъ, 28 April 2024: roof pavilion and roof railings from the square
 *
 * MEASURED: plan width and north end from OSM. A camera fitted to [D] gives
 * the column spacing against the building's width, 4.40 m with 5.95 m in the
 * middle, and OSM's own tower part (way/606401067) then stands on the centre
 * line. By that fit OSM's south end is about 5 m too long; the model follows
 * the photos. Heights from [A], [B] and the fit, not published anywhere.
 *
 * ESTIMATED: depth of the gallery, the portico and the round end's inner wall,
 * the plan of the roof pavilion, the backs of the roof plant. The north wall's
 * lower storeys are hidden by the next terrace in every photo.
 *
 * NOT MODELLED: the letters КИЇВ / РІЧКОВИЙ ВОКЗАЛ on the roof (gone in all
 * photos since 2023), cameras and wall lamps, the square's barrier and steps,
 * the quay and the restaurant terraces, which are separate structures.
 *
 * NIGHT: no licensed night photo of the building was found, so nothing glows:
 * the panes are `glass`, not `window`.
 */
import { Part, writeGlb, type MaterialSpec, type V3 } from './mesh'
import { PALETTE, finish } from './palette'
import { Face, fill, rect, faces, arcXY, turned, turn, rim, shell, solid, type XY, type Rect } from './closer-kit'
import { closeUp, roomFor } from './close-backs'

export const LIFT = 2.05
const L = 6.4 + LIFT                          // the gallery floor; heights below are measured from it
const QUAY = LIFT - L, SQ = -0.35             // the quay and the square
const X0 = -10, X1 = 12, YN = 42.4, YS = -26.6, YC = 8
const BX = 1.2, BR = 8.85                     // the round end: centre on the south wall, radius of its base
const COL = 4.4, MID = 5.95
const EAVE = 7.95, ROOF = 9.75, D2 = Math.PI / 180
const colY = (k: number) => k < 8 ? YC - MID / 2 - (7 - k) * COL : YC + MID / 2 + (k - 8) * COL
const bayY = (k: number) => (colY(k) + colY(k + 1)) / 2

export function build(fine: boolean) {
  const wall = new Part(), stone = new Part(), joint = fine ? new Part() : stone, roof = stone, glass = new Part(), iron = new Part()
  const gold = new Part(), blue = new Part(), yellow = fine ? new Part() : gold, red = new Part(), line = fine ? new Part() : iron, steel = fine ? new Part() : roof
  const arcN = fine ? 32 : 10

  // ---- small pieces --------------------------------------------------------------
  const Q = (p: Part, a: V3, b: V3, c: V3, d: V3, n: V3 | V3[]) => {
    const m = (Array.isArray(n[0]) ? n : [n, n, n, n]) as V3[]
    p.tri(a, b, c, undefined, undefined, undefined, [m[0], m[1], m[2]]); p.tri(a, c, d, undefined, undefined, undefined, [m[0], m[2], m[3]])
  }
  const bar = (p: Part, a: V3, b: V3, w: number, ends = true, slim = !fine) => {
    const t = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], l = Math.hypot(...t), d = t.map(v => v / l) as V3
    const u: V3 = Math.abs(d[2]) > 0.9 ? [1, 0, 0] : [d[1] / Math.hypot(d[0], d[1]), -d[0] / Math.hypot(d[0], d[1]), 0]
    const v: V3 = [d[1] * u[2] - d[2] * u[1], d[2] * u[0] - d[0] * u[2], d[0] * u[1] - d[1] * u[0]], h = w / 2
    const at = (o: V3, i: number, j: number): V3 => [0, 1, 2].map(k => o[k] + u[k] * i * h + v[k] * j * h) as V3
    if (slim) {
      const C = [90, 210, 330].map(g => [Math.cos(g * D2) * w * 0.62, Math.sin(g * D2) * w * 0.62]), on = (o: V3, q: number[]): V3 => [0, 1, 2].map(k => o[k] + u[k] * q[0] + v[k] * q[1]) as V3
      for (let i = 0; i < 3; i++) { const q = C[i], t = C[(i + 1) % 3], m = [q[0] + t[0], q[1] + t[1]], l2 = Math.hypot(m[0], m[1]); Q(p, on(a, q), on(b, q), on(b, t), on(a, t), [0, 1, 2].map(k => (u[k] * m[0] + v[k] * m[1]) / l2) as V3) }
      if (ends) for (const [o, s] of [[a, -1], [b, 1]] as [V3, number][]) { const n = d.map(k => k * s) as V3; p.tri(on(o, C[0]), on(o, C[1]), on(o, C[2]), undefined, undefined, undefined, [n, n, n]) }
      return
    }
    for (const [i, j] of [[1, 0], [0, 1], [-1, 0], [0, -1]]) {
      const n = [0, 1, 2].map(k => u[k] * i + v[k] * j) as V3
      Q(p, at(a, i - j, j + i), at(b, i - j, j + i), at(b, i + j, j - i), at(a, i + j, j - i), n)
    }
    if (ends) for (const [o, s] of [[a, -1], [b, 1]] as [V3, number][]) Q(p, at(o, -1, -1), at(o, 1, -1), at(o, 1, 1), at(o, -1, 1), d.map(k => k * s) as V3)
  }
  /** A railing along a line: posts, a handrail and thinner rails. */
  const rail = (p: Part, pts: XY[], z: number, h: number, gap: number, rails: number, w = fine ? 0.05 : 0.1, posts = true) => {
    for (let i = 0; i + 1 < pts.length; i++) {
      const [a, b] = [pts[i], pts[i + 1]], n = Math.max(1, Math.round(Math.hypot(b[0] - a[0], b[1] - a[1]) / gap))
      for (let r = 0; r < rails; r++) { const q = z + h * (1 - r / rails); bar(p, [...a, q], [...b, q], r ? w * 0.8 : w * 1.2, false, !fine || r > 0) }
      if (posts) for (let j = i ? 1 : 0; j <= n; j++) bar(p, [a[0] + (b[0] - a[0]) * j / n, a[1] + (b[1] - a[1]) * j / n, z - 0.02], [a[0] + (b[0] - a[0]) * j / n, a[1] + (b[1] - a[1]) * j / n, z + h], w, false, true)
    }
  }
  /** A flat shape with thickness: `poly` counter-clockwise, `at(u, v, w)` into the model. */
  const prism = (p: Part, poly: XY[], at: (u: number, v: number, w: number) => V3, t: number) => {
    const o = at(0, 0, 0), dir = (u: number, v: number, w: number) => { const q = at(u, v, w); return [q[0] - o[0], q[1] - o[1], q[2] - o[2]] as V3 }
    for (const s of [1, -1]) {
      const tmp = new Part(); fill(tmp, poly, 0)
      for (let i = 0; i < tmp.pos.length; i += 9) { const c = [0, 3, 6].map(k => at(tmp.pos[i + k], -tmp.pos[i + k + 2], s * t / 2)); const n = dir(0, 0, s); p.tri(c[0], c[1], c[2], undefined, undefined, undefined, [n, n, n]) }
    }
    poly.forEach((a, i) => { const b = poly[(i + 1) % poly.length], l = Math.hypot(b[0] - a[0], b[1] - a[1]); Q(p, at(...a, -t / 2), at(...b, -t / 2), at(...b, t / 2), at(...a, t / 2), dir((b[1] - a[1]) / l, (a[0] - b[0]) / l, 0)) })
  }
  /** A raised line on a wall, roof-shaped in section, so it is closed with six triangles. */
  const ridge = (p: Part, f: Face, a: XY, b: XY, w: number, up: number) => {
    const d = Math.hypot(b[0] - a[0], b[1] - a[1]), x = (b[0] - a[0]) / d * w / 2, y = (b[1] - a[1]) / d * w / 2
    const A = f.at(a[0], a[1], up), B = f.at(b[0], b[1], up), P = (q: XY, i: number, j: number) => f.at(q[0] + x * i - y * j, q[1] + y * i + x * j, 0)
    const a0 = P(a, -1, -1), a1 = P(a, -1, 1), b0 = P(b, 1, -1), b1 = P(b, 1, 1), n = [f.n, f.n, f.n]
    Q(p, a0, b0, B, A, f.n); Q(p, A, B, b1, a1, f.n)
    for (const t of [[a0, A, a1], [b0, b1, B]]) p.tri(t[0], t[1], t[2], undefined, undefined, undefined, n)
  }
  const Z = (r: Rect): Rect => ({ ...r, z0: r.z0 + L, z1: r.z1 + L })
  /** A wall with openings, each level strip between them in one piece. */
  const cut = (f: Face, p: Part, a: Rect, holes: Rect[]) => {
    const zs = [...new Set([a.z0, a.z1, ...holes.flatMap(h => [h.z0, h.z1]).filter(z => z > a.z0 && z < a.z1)])].sort((x, y) => x - y)
    for (let k = 0; k + 1 < zs.length; k++) {
      const z = (zs[k] + zs[k + 1]) / 2; let runs: [number, number][] = [[a.s0, a.s1]]
      for (const h of holes) if (h.z0 < z && h.z1 > z) runs = runs.flatMap(([x, y]) => ([[x, Math.min(y, h.s0)], [Math.max(x, h.s1), y]] as [number, number][]).filter(([u, v]) => v - u > 1e-4))
      for (const [x, y] of runs) f.panel(p, { s0: x, s1: y, z0: zs[k], z1: zs[k + 1] })
    }
  }
  /** A window set back in its hole, with a frame standing in front of the glass. */
  const pane = (f: Face, r: Rect, cols: number, bars: number[] = [], depth = 0.3, jamb = wall) => {
    f.opening(jamb, null, r, depth); f.panel(glass, r, -depth)
    const w = fine ? 0.09 : 0.13, d0 = -depth, d1 = -depth + (fine ? 0.12 : 0.1), S = { ends: true, top: false, under: false }, T = { ends: false, top: true, under: true }
    if (fine) {
      const c = (k: number, d: number): XY[] => [[r.s0 + k, r.z0 + k], [r.s1 - k, r.z0 + k], [r.s1 - k, r.z1 - k], [r.s0 + k, r.z1 - k]], o = c(0, 0), q = c(w, 0), t = f.along
      const inn: V3[] = [[0, 0, 1], [-t[0], -t[1], 0], [0, 0, -1], t]
      for (let i = 0; i < 4; i++) { const j = (i + 1) % 4; Q(iron, f.at(...o[i], d1), f.at(...o[j], d1), f.at(...q[j], d1), f.at(...q[i], d1), f.n); Q(iron, f.at(...q[i], d0), f.at(...q[j], d0), f.at(...q[j], d1), f.at(...q[i], d1), inn[i]) }
    }
    if (!fine) { cols = r.s1 - r.s0 > 1.4 && (jamb !== wall || r.z0 > L - 1) ? 2 : 1; bars = [] }
    for (let i = 1; i < cols; i++) { const s = r.s0 + (r.s1 - r.s0) * i / cols; f.block(iron, { s0: s - w / 2, s1: s + w / 2, z0: r.z0, z1: r.z1 }, d0, d1, S) }
    for (const b of bars) { const z = r.z0 + (r.z1 - r.z0) * b; f.block(iron, { s0: r.s0, s1: r.s1, z0: z - w / 2, z1: z + w / 2 }, d0, d1 - 0.02, T) }
  }
  /** A round window: a raised ring, and a dark pane inside it. */
  const porthole = (f: Face, s: number, z: number, r = 0.33, deep = fine) => {
    const n = fine ? 12 : 6, R = r + 0.2, P = (q: number, i: number, d: number) => { const a = (i + 0.5) / n * Math.PI * 2; return f.at(s + q * Math.cos(a), z + q * Math.sin(a), d) }
    for (let i = 0; i < n; i++) {
      const N = (k: number, sign: number): V3 => { const a = f.at(0, 0, 0), b = f.at(Math.cos((k + 0.5) / n * Math.PI * 2), Math.sin((k + 0.5) / n * Math.PI * 2), 0); return [(b[0] - a[0]) * sign, (b[1] - a[1]) * sign, (b[2] - a[2]) * sign] }
      if (!deep) { Q(wall, P(R, i, 0), P(r, i, 0.12), P(r, i + 1, 0.12), P(R, i + 1, 0), f.n); if (i > 0 && i < n - 1) glass.tri(P(r, 0, 0.12), P(r, i, 0.12), P(r, i + 1, 0.12), undefined, undefined, undefined, [f.n, f.n, f.n]); continue }
      Q(wall, P(r, i, 0.17), P(R, i, 0.17), P(R, i + 1, 0.17), P(r, i + 1, 0.17), f.n)
      Q(wall, P(R, i, 0), P(R, i, 0.17), P(R, i + 1, 0.17), P(R, i + 1, 0), [N(i, 1), N(i, 1), N(i + 1, 1), N(i + 1, 1)])
      Q(wall, P(r, i, 0.07), P(r, i, 0.17), P(r, i + 1, 0.17), P(r, i + 1, 0.07), [N(i, -1), N(i, -1), N(i + 1, -1), N(i + 1, -1)])
      if (i > 0 && i < n - 1) glass.tri(P(r, 0, 0.07), P(r, i, 0.07), P(r, i + 1, 0.07), undefined, undefined, undefined, [f.n, f.n, f.n])
    }
  }
  const column = (x: number, y: number, z0: number, z1: number, turnBy = 0, r = 0.37) => {
    const n = fine ? 14 : 6, c = Math.cos(turnBy), s = Math.sin(turnBy), slab = ([[-1, -1], [1, -1], [1, 1], [-1, 1]] as XY[]).map(([i, j]) => [x + (i * c - j * s) * (r + 0.1), y + (i * s + j * c) * (r + 0.1)] as XY)
    if (fine) {
      turned(stone, [x, y], [turn(r + 0.07, z0 - 0.06, 1, 0), turn(r + 0.07, z0 + 0.16, 1, 0.3), turn(r - 0.01, z0 + 0.16, 0, 1)], n)
      turned(wall, [x, y], [turn(r, z0 - 0.06, 1, 0), turn(r * 0.93, z1 - 0.95, 1, 0), turn(r * 0.93 + 0.05, z1 - 0.87, 1, 0), turn(r * 0.95, z1 - 0.78, 1, 0), turn(r * 0.95, z1 - 0.3, 1, 0), turn(r + 0.07, z1 - 0.12, 1, 0)], n)
      for (const f of faces(slab)) f.panel(wall, { s0: 0, s1: f.length, z0: z1 - 0.12, z1 })
      fill(wall, slab, z1 - 0.12, false)
    } else turned(wall, [x, y], [turn(r, z0 - 0.06, 1, 0), turn(r, z1 + 0.06, 1, 0)], n)
  }

  // ---- the plan, grown by e: a long box with a half-round south end ------------------
  type Pt = { p: XY; out?: XY }
  const plan = (e: number, west = e): Pt[] => {
    const r = BR + e, yS = YS - e, a = Math.asin(e / r)
    const arc = Array.from({ length: arcN + 1 }, (_, i) => { const t = -Math.PI - a * -1 + (Math.PI - 2 * a) * i / arcN; return { p: [BX + r * Math.cos(t), YS + r * Math.sin(t)] as XY, out: [Math.cos(t), Math.sin(t)] as XY } })
    return [{ p: [X1 + e, yS] }, { p: [X1 + e, YN + e] }, { p: [X0 - west, YN + e] }, { p: [X0 - west, yS] }, ...arc]
  }
  const ring = (e: number, west = e) => plan(e, west).map(q => q.p)
  /** The band between the plan grown by e0 at z0 and by e1 at z1; `open` leaves out the square side. */
  const band = (p: Part, e0: number, z0: number, e1: number, z1: number, open = false, inward = false) => {
    const A = plan(e0, open ? 0 : e0), B = plan(e1, open ? 0 : e1), n = A.length, s = inward ? -1 : 1, flatBand = z0 === z1
    for (let i = 0; i < n; i++) {
      if (open && i === 2) continue
      const j = (i + 1) % n, a = A[i].p, b = A[j].p, l = Math.hypot(b[0] - a[0], b[1] - a[1]), own: XY = [(b[1] - a[1]) / l, (a[0] - b[0]) / l]
      const k = Math.hypot(e1 - e0, z1 - z0), N = (o?: XY): V3 => flatBand ? [0, 0, s] : ((m: XY) => [m[0] * (z1 - z0) / k * s, m[1] * (z1 - z0) / k * s, -(e1 - e0) / k * s] as V3)(o && A[i].out && A[j].out ? o : own)
      Q(p, [...a, z0 + L], [...b, z0 + L], [...B[j].p, z1 + L], [...B[i].p, z1 + L], [N(A[i].out), N(A[j].out), N(A[j].out), N(A[i].out)])
    }
  }

  // ---- rusticated base -----------------------------------------------------------------
  const LEDGE = -0.35, COURSES = [-5.95, -5.15, -4.35, -3.66, -2.97, -2.38, -1.79, -1.2, LEDGE]
  /** Raised blocks of stone over a wall, stopped at its openings. */
  /** The map's ground over y = 0 along the walls, a slope from the square to the quay; blocks wholly under it are left out. */
  const ground = ([x, y]: V3) => y > 30 ? 3.5 - 0.18 * x : Math.max(0, 1.9 - 0.16 * x)
  const blocks = (f: Face, holes: Rect[], s0 = 0, s1 = f.length, size = 1.75, turnNo = -1) => {
    if (!fine) return
    for (let c = 0; c + 1 < COURSES.length; c++) {
      const z0 = COURSES[c] + L, z1 = COURSES[c + 1] + L
      let runs: [number, number][] = [[s0, s1]]
      for (const h of holes) if (h.z0 < z1 - 0.05 && h.z1 > z0 + 0.05) runs = runs.flatMap(([a, b]) => ([[a, Math.min(b, h.s0)], [Math.max(a, h.s1), b]] as [number, number][]).filter(([x, y]) => y - x > 0.12))
      for (const [a, b] of runs) {
        const n = Math.max(1, Math.round((b - a) / size)), w = (b - a) / n, half = c % 2 && n > 1
        const cuts = half ? [a, ...Array.from({ length: n }, (_, i) => a + (i + 0.5) * w), b] : Array.from({ length: n + 1 }, (_, i) => a + i * w)
        for (let i = 0; i + 1 < cuts.length; i++) {
          const r = { s0: cuts[i] + (i || (turnNo >= 0 && (turnNo + c) % 2 === 0) ? 0.025 : 0), s1: cuts[i + 1] - (i + 2 < cuts.length || (turnNo >= 0 && (turnNo + c) % 2) ? 0.025 : 0), z0: z0 + 0.025, z1: z1 - 0.025 }
          if (f.n[0] < 0.9 && r.z1 < ground(f.at((r.s0 + r.s1) / 2, 0)) + 0.2) continue
          f.block(wall, r, 0, 0.07)
        }
      }
    }
  }
  /** The bare base down to y = 0, in short panels, so the map finds the foot of the wall all the way along. */
  const foot = (f: Face, z1: number) => { const n = Math.max(1, Math.round(f.length / (fine ? 3.2 : 5))); for (let i = 0; i < n; i++) f.panel(stone, { s0: f.length * i / n, s1: f.length * (i + 1) / n, z0: 0, z1 }) }
  const baseWall = (f: Face, holes: Rect[], top = 0) => {
    cut(f, fine ? joint : wall, { s0: 0, s1: f.length, z0: LIFT + 0.45, z1: top + L }, holes)
    foot(f, LIFT); cut(f, stone, { s0: 0, s1: f.length, z0: LIFT, z1: LIFT + 0.45 }, holes)
  }
  {
    const f = new Face([X1, YS], [X1, YN]), holes: Rect[] = [], S = (y: number) => y - YS
    for (let k = 0; k < 15; k++) if (k !== 7) for (const sg of [-1, 1]) for (const [z0, z1] of [[-2.97, -1.2], [-5.95, -4.35]]) {
      // the low model cuts each pair as one opening and stands the pier in it
      if (!fine && sg > 0) continue
      const s = S(bayY(k)) + sg * (fine ? 0.675 : 0); if (!fine) { holes.push(Z({ s0: s - 1.165, s1: s + 1.165, z0, z1 })); continue }
      holes.push(Z({ s0: s - 0.49, s1: s + 0.49, z0, z1 }))
    }
    const door = Z({ s0: S(YC) - 1.58, s1: S(YC) + 1.58, z0: QUAY + 0.6, z1: -1.2 })
    baseWall(f, [...holes, door]); blocks(f, [...holes, door])
    for (const h of holes) { pane(f, h, 1, fine ? [0.72] : [], 0.25); if (!fine) { const m = (h.s0 + h.s1) / 2; f.block(wall, { s0: m - 0.19, s1: m + 0.19, z0: h.z0, z1: h.z1 }, -0.25, 0, { ends: true, top: false, under: false }) } }
    f.opening(wall, null, door, 0.9)
    f.glass(glass, door, -0.9)
    for (let i = 1; i < 4; i++) { const s = door.s0 + 3.16 * i / 4; f.block(iron, { s0: s - 0.06, s1: s + 0.06, z0: door.z0, z1: door.z1 }, -0.9, -0.78, { ends: true, top: false, under: false }) }
    for (const z of [2, 3.4]) f.block(iron, { s0: door.s0, s1: door.s1, z0: door.z0 + z - 0.06, z1: door.z0 + z + 0.06 }, -0.9, -0.8, { ends: false, top: true, under: true })
  }
  {
    // north end below the gallery: two windows seen in [D], the rest hidden by the terrace
    const f = new Face([X1, YN], [X0, YN]), holes = [7.1, 3.9].map(x => Z({ s0: X1 - x - 0.55, s1: X1 - x + 0.55, z0: -2.97, z1: -1.2 }))
    baseWall(f, holes); blocks(f, holes); for (const h of holes) pane(f, h, 1, [], 0.25)
  }
  for (const [a, b] of [[X0, BX - BR], [BX + BR, X1]]) { const f = new Face([a, YS], [b, YS]); baseWall(f, []); blocks(f, []) }
  let turnNo = 0
  /** An arc of wall made of flat facets, with windows `deg` wide on facets of their own. `at` is measured from due south, to the east. */
  const round = (r: number, from: number, to: number, wins: { at: number; w: number }[], step: number, each: (f: Face, win: number) => void) => {
    const edges: [number, number, number][] = []; let a = from
    const plain = (x: number, y: number) => { const n = Math.max(1, Math.round((y - x) / step)); for (let i = 0; i < n; i++) edges.push([x + (y - x) * i / n, x + (y - x) * (i + 1) / n, -1]) }
    wins.forEach((w, i) => { const h = Math.asin(w.w / 2 / r) / D2; plain(a, w.at - h); edges.push([w.at - h, w.at + h, i]); a = w.at + h }); plain(a, to)
    const P = (t: number): XY => [BX + r * Math.sin(t * D2), YS - r * Math.cos(t * D2)]
    for (const [x, y, i] of edges) each(new Face(P(x), P(y)), i)
  }
  round(BR, -90, 90, [-56, -28, 0, 28, 56].map(at => ({ at, w: 1.5 })), fine ? 5.6 : 16, (f, win) => {
    // the map's ground hides the foot of the two western windows: one is left out, one starts higher
    const holes = win < 0 ? [] : [[-2.97, -1.2], [win === 1 ? -5.1 : -5.95, -4.35]].filter((_, i) => !i || win).map(([z0, z1]) => Z({ s0: 0.1, s1: f.length - 0.1, z0, z1 }))
    baseWall(f, holes); blocks(f, holes, 0, f.length, 9, turnNo++); for (const h of holes) pane(f, h, 1, fine ? [0.72] : [], 0.25)
  })

  // ---- the gallery: floor, ledge, architrave, ceiling, cornice -----------------------------
  if (fine) { band(wall, 0.07, LEDGE, 0.16, LEDGE, true, true); band(wall, 0.16, LEDGE, 0.3, LEDGE + 0.17, true); band(wall, 0.3, LEDGE + 0.17, 0.3, 0, true) } else band(wall, 0, LEDGE, 0.3, 0, true)
  for (const y of [YN, YS]) { const s = y === YN ? 1 : -1; Q(wall, [X0, y, LEDGE + L], [X0, y + 0.3 * s, LEDGE + 0.17 + L], [X0, y + 0.3 * s, L], [X0, y, L], [-1, 0, 0]) }
  {
    // the gallery's floor; the square side has none, its portico lies lower
    const q = ring(0.3, 0); fill(stone, [q[0], q[1], [7.9, YN + 0.3], [7.9, -25.3], [X0, -25.3], ...q.slice(3)], L)
    Q(wall, [7.9, YN, L], [7.9, YN + 0.3, L], [X0, YN + 0.3, L], [X0, YN, L], [0, 0, 1])
  }
  band(wall, 0, EAVE, 0, 9.05)
  band(wall, -0.95, EAVE, 0, EAVE, false, true); band(wall, -0.95, EAVE, -0.95, 8.7, false, true)
  fill(wall, ring(-0.9), 8.7 + L, false)
  if (fine) { band(wall, 0, 9.05, 0.2, 9.05, false, true); band(wall, 0.2, 9.05, 0.95, 9.28) } else band(wall, 0, 9.05, 0.95, 9.28)
  band(wall, 0.95, 9.28, 0.95, 9.5); band(roof, 0.95, 9.5, 0.66, 9.5, false)
  band(steel, 0.66, 9.5, 0.66, 9.95); band(steel, 0.66, 9.95, 0.3, 9.95, false); band(steel, 0.3, ROOF, 0.3, 9.95, false, true)
  fill(roof, ring(0.3), ROOF + L)
  {
    const r = ring(0.48); rail(steel, [...r, r[0]], 9.95 + L, 1, fine ? 2.4 : 12, fine ? 4 : 1)
  }
  for (let k = 0; k < 16; k++) column(11.45, colY(k), L, EAVE + L)
  for (const t of [-70, -42, -14, 14, 42, 70]) column(BX + 8.35 * Math.sin(t * D2), YS - 8.35 * Math.cos(t * D2), L, EAVE + L, t * D2)
  const IRON = fine ? 0.045 : 0.09
  for (let k = 0; k < 15; k++) {
    const a = colY(k) + 0.3, b = colY(k + 1) - 0.3
    rail(iron, [[11.45, a], [11.45, b]], L, 0.95, 2.2, fine ? 3 : 1, IRON, fine)
    if (fine) for (let i = 0; i < 2; i++) { const m = (a + b) / 2, [p, q] = i ? [m, b] : [a, m]; bar(iron, [11.45, p, L + 0.66], [11.45, (p + q) / 2, L + 0.9], 0.035, false, true); bar(iron, [11.45, (p + q) / 2, L + 0.9], [11.45, q, L + 0.66], 0.035, false, true) }
  }
  rail(iron, [[11.05, colY(15) + 0.25], [8.3, colY(15) + 0.25]], L, 0.95, 1.5, fine ? 3 : 1, IRON)
  const bayArc = (a: number, b: number, n: number, r = 8.35): XY[] => Array.from({ length: n + 1 }, (_, i) => { const t = (a + (b - a) * i / n) * D2; return [BX + r * Math.sin(t), YS - r * Math.cos(t)] })
  const G = 2
  for (const z of fine ? [0, 3.6] : [3.6]) for (const [a, b] of [[-88, -70 - G], [-70 + G, -42 - G], [-42 + G, -14 - G], [-14 + G, 14 - G], [14 + G, 42 - G], [42 + G, 70 - G], [70 + G, 88]])
    rail(iron, bayArc(a, b, fine ? 2 : 1), z + L, 0.95, 1.6, fine ? 3 : 1, IRON, fine)
  {
    // the round end's balcony between its two storeys
    const deck = [...bayArc(-90, 90, fine ? 30 : 9, 8.5), [8.15, -25.55] as XY, [-7.45, -25.55] as XY]
    shell(wall, deck, deck, 3.35 + L, 3.6 + L); fill(wall, deck, 3.35 + L, false); fill(stone, deck, 3.6 + L)
  }

  // ---- walls behind the gallery ---------------------------------------------------------
  const TOP = 8.75 + L, GX = 8.2, upper = (s0: number, s1: number) => ({ s0, s1, z0: L - 0.05, z1: TOP })
  const ribs = (f: Face, s0: number, s1: number, z0: number, z1: number) => {
    if (fine) { const n = Math.round((s1 - s0) / 0.25); for (let i = 0; i < n; i++) { const s = s0 + (i + 0.5) * (s1 - s0) / n; ridge(wall, f, [s, z0 + 0.08], [s, z1 - 0.08], 0.13, 0.07) } }
  }
  {
    const f = new Face([GX, -25.6], [GX, YN]), S = (y: number) => y + 25.6, holes: Rect[] = [], put: (() => void)[] = []
    for (let k = 0; k < 15; k++) {
      const s = S(bayY(k)), w = k === 7 ? 2.15 : 1.45, tall = k > 2 && k < 12, door = [1, 4, 6, 8, 10, 14].includes(k)
      for (const [z0, z1] of tall ? [[0.46, 6.5]] : [[0.46, 2.74], [4.27, 6.5]]) {
        const r = Z({ s0: s - w, s1: s + w, z0, z1 }); holes.push(r)
        put.push(() => pane(f, r, k === 7 ? 6 : 4, tall ? (fine ? [0.25, 0.5, 0.75] : [0.5]) : [0.62], 0.3))
      }
      if (!tall) ribs(f, s - w, s + w, 2.74 + L, 4.27 + L)
      if (fine && door) put.push(() => { const r = Z({ s0: s - 0.5, s1: s + 0.5, z0: 0, z1: 2.1 }); f.block(iron, r, -0.24, 0.05, { ends: true, top: true, under: false }); f.block(glass, { s0: r.s0 + 0.14, s1: r.s1 - 0.14, z0: r.z0 + 0.25, z1: r.z1 - 0.14 }, 0.05, 0.11, { ends: true, top: true, under: true }) })
      if (fine) porthole(f, s, 7.72 + L, 0.33, false)
    }
    cut(f, wall, upper(0, f.length), holes); put.forEach(p => p())
    if (fine) f.block(wall, { s0: 0, s1: f.length, z0: 6.95 + L, z1: 7.1 + L }, 0, 0.1)
  }
  {
    // the round end: a drum with a broad glazed door and two windows each side, and a flat wall with a door beside it
    const R = 5.4, end = 90 + Math.asin(1 / R) / D2, x = Math.sqrt(R * R - 1)
    round(R, -end, end, [[-52, 1.3], [-26, 1.3], [0, 2.2], [26, 1.3], [52, 1.3]].map(([at, w]) => ({ at, w: w + 0.16 })), fine ? 7.5 : 20, (f, win) => {
      const holes = win < 0 ? [] : [0, 3.6].map(z => Z({ s0: 0.08, s1: f.length - 0.08, z0: z + (win === 2 ? 0.15 : z ? 0.75 : 0.6), z1: z ? 6.5 : 2.95 }))
      cut(f, wall, upper(0, f.length), holes); for (const h of holes) pane(f, h, win === 2 ? 3 : 2, [0.68], 0.22)
    })
    for (const t of [-39, 0, 39]) porthole(new Face([BX + R * Math.sin(t * D2), YS - R * Math.cos(t * D2)], [BX + R * Math.sin(t * D2) + Math.cos(t * D2), YS - R * Math.cos(t * D2) + Math.sin(t * D2)]), 0, 7.6 + L)
    for (const [a, b, d] of [[-7.5, BX - x, -5.2], [BX + x, GX, 7.1]]) {
      const f = new Face([a, -25.6], [b, -25.6]), holes = [0, 3.6].map(z => Z({ s0: d - a - 0.5, s1: d - a + 0.5, z0: z + 0.12, z1: z + 2.5 }))
      cut(f, wall, upper(0, f.length), holes); for (const h of holes) pane(f, h, 1, [0.75], 0.2)
    }
    const pier = [new Face([X0, YS], [-7.5, YS]), new Face([-7.5, YS], [-7.5, -25.6])]
    pier.forEach((f, i) => f.panel(wall, { s0: 0, s1: f.length, z0: i ? L - 0.05 : L, z1: TOP }))
  }
  {
    // north wall: three bays, the middle one of paired windows
    const f = new Face([GX, YN], [X0, YN]), holes: Rect[] = []
    for (const [x, pair] of [[3.9, 0], [-0.66, 1], [-5.2, 0]]) {
      const s = GX - x; porthole(f, s, 7.72 + L)
      for (const [z0, z1] of [[0.9, 2.95], [4.35, 6.5]]) for (const [a, b] of pair ? [[-1.05, -0.17], [0.17, 1.05]] : [[-1, 1]]) holes.push(Z({ s0: s + a, s1: s + b, z0, z1 }))
      if (fine) for (const r of [{ s0: s - 1.45, s1: s - 1.35, z0: 0.6, z1: 7.1 }, { s0: s + 1.35, s1: s + 1.45, z0: 0.6, z1: 7.1 }, { s0: s - 1.35, s1: s + 1.35, z0: 7, z1: 7.1 }]) f.block(wall, Z(r), 0, 0.06)
    }
    cut(f, wall, { s0: 0, s1: f.length, z0: L, z1: EAVE + L }, holes); for (const h of holes) pane(f, h, h.s1 - h.s0 > 1.5 ? 3 : 2, [0.7], 0.25)
  }

  // ---- square front ------------------------------------------------------------------------
  const PW = 6.1, PX = -6.4
  {
    const f = new Face([X0, YN], [X0, YS]), S = (y: number) => YN - y, holes: Rect[] = [], solidHoles: Rect[] = []
    for (const sg of [-1, 1]) for (let i = 0; i < 6; i++) {
      const s = S(YC + sg * (9.4 + COL * i)); porthole(f, s, 7.72 + L)
      for (const [z0, z1] of [[0.9, 2.95], [4.3, 6.5]]) holes.push(Z({ s0: s - 1.12, s1: s + 1.12, z0, z1 }))
      ribs(f, s - 1.12, s + 1.12, 2.95 + L, 4.3 + L)
      if (fine) {
        for (const r of [{ s0: s - 1.68, s1: s - 1.58, z0: 0.4, z1: 7.1 }, { s0: s + 1.58, s1: s + 1.68, z0: 0.4, z1: 7.1 }, { s0: s - 1.58, s1: s + 1.58, z0: 7, z1: 7.1 }]) f.block(wall, Z(r), 0, 0.06)
        f.block(iron, Z({ s0: s - 1.2, s1: s + 1.2, z0: 0.82, z1: 0.9 }), 0, 0.12)
      }
    }
    solidHoles.push(Z({ s0: S(YC + PW), s1: S(YC - PW), z0: SQ, z1: EAVE }))
    cut(f, wall, { s0: 0, s1: f.length, z0: L + SQ, z1: EAVE + L }, [...holes, ...solidHoles])
    foot(f, L + SQ)
    for (const h of holes) pane(f, h, 3, [0.68], 0.25)
  }
  {
    // the portico: a deep recess with two columns, glazing, the old portal and the sgraffito
    const floor = rect(X0, YC - PW, PX, YC + PW); fill(stone, floor, L + SQ)
    // the beam over the columns; the ceiling behind it is the gallery's, higher up, so the frieze runs on above the beam
    const IN = X0 + 0.9, HI = 8.7
    Q(wall, [X0, YC - PW, L + EAVE], [IN, YC - PW, L + EAVE], [IN, YC + PW, L + EAVE], [X0, YC + PW, L + EAVE], [0, 0, -1]); Q(wall, [IN, YC - PW, L + EAVE], [IN, YC + PW, L + EAVE], [IN, YC + PW, L + HI], [IN, YC - PW, L + HI], [1, 0, 0])
    for (const s of [-1, 1]) column(-9.55, YC + s * 2.13, L + SQ, L + EAVE)
    const back = new Face([PX, YC + PW], [PX, YC - PW]), M = PW, B = 1.6, holes = [Z({ s0: 0.37, s1: 2.5, z0: 0.82, z1: 6.28 }), Z({ s0: 4.35, s1: 7.95, z0: 0.82, z1: 6.28 }), Z({ s0: 9.55, s1: 11.75, z0: 0.82, z1: 6.28 })]
    cut(back, wall, { s0: 0, s1: 2 * M, z0: L + SQ, z1: L + HI }, holes)
    holes.forEach((h, i) => pane(back, h, i === 1 ? 5 : 3, fine ? [0.25, 0.5, 0.75] : [0.5], 0.25))
    // portal: a box standing out of the glass with two doors
    const P = Z({ s0: M - B, s1: M + B, z0: SQ, z1: 4.1 }), doors = [-1, 1].map(s => Z({ s0: M + s * 0.72 - 0.58, s1: M + s * 0.72 + 0.58, z0: SQ + 0.09, z1: 2.55 }))
    const front = new Face([PX - 0.9, YC + PW], [PX - 0.9, YC - PW])
    cut(front, wall, P, doors)
    for (const [s, n] of [[P.s0, 1], [P.s1, -1]] as [number, number][]) Q(wall, back.at(s, P.z0, -0.25), back.at(s, P.z0, 0.9), back.at(s, P.z1, 0.9), back.at(s, P.z1, -0.25), [0, n, 0])
    back.block(wall, { s0: P.s0 - 0.12, s1: P.s1 + 0.12, z0: P.z1, z1: P.z1 + 0.14 }, -0.2, 1.05); back.block(wall, { s0: P.s0 - 0.22, s1: P.s1 + 0.22, z0: P.z1 + 0.14, z1: P.z1 + 0.34 }, -0.2, 1.15)
    for (const d of doors) pane(front, d, fine ? 3 : 2, fine ? [0.25, 0.5, 0.75] : [0.6], 0.2)
    const sides = [new Face([PX, YC - PW], [X0, YC - PW]), new Face([X0, YC + PW], [PX, YC + PW])]
    for (const f of sides) {
      const d = Z({ s0: 1.15, s1: 2.45, z0: SQ + 0.09, z1: 2.2 })
      cut(f, wall, { s0: 0, s1: f.length, z0: L + SQ, z1: L + HI }, [d]); pane(f, d, 2, [0.7], 0.2)
      if (fine) { f.block(wall, { s0: 0.95, s1: 2.65, z0: L + 3.1, z1: L + 3.25 }, 0, 0.14); f.block(wall, { s0: 0.85, s1: 2.75, z0: L + 3.25, z1: L + 3.4 }, 0, 0.22) }
    }
    // sgraffito: drawn lines, raised just enough to hold; u across, v up
    const ink = (f: Face, s: number, z: number, k: number, w: number, lines: XY[][]) => {
      for (const l of lines) for (let i = 0; i + 1 < l.length; i++) ridge(line, f, [s + l[i][0] * k, z + l[i][1] * k], [s + l[i + 1][0] * k, z + l[i + 1][1] * k], w * 1.3, 0.06)
    }
    const circ = (x: number, y: number, r: number, n = fine ? 10 : 6): XY[] => Array.from({ length: n + 1 }, (_, i) => [x + r * Math.cos(i / n * Math.PI * 2), y + r * Math.sin(i / n * Math.PI * 2)])
    const wave = (x0: number, x1: number, y: number): XY[] => { const n = Math.round((x1 - x0) / (fine ? 0.2 : 0.7)); return Array.from({ length: n + 1 }, (_, i) => [x0 + (x1 - x0) * i / n, y + (i % 2 ? 0.05 : -0.02)]) }
    /** A standing man `h` tall: head, coat and two legs. */
    const man = (x: number, y: number, h: number): XY[][] => [circ(x, y + h * 0.9, h * 0.085, 6), [[x - h * 0.16, y + h * 0.78], [x + h * 0.16, y + h * 0.78], [x + h * 0.14, y], [x + h * 0.03, y], [x, y + h * 0.36], [x - h * 0.03, y], [x - h * 0.14, y], [x - h * 0.16, y + h * 0.78]], [[x - h * 0.15, y + h * 0.4], [x + h * 0.15, y + h * 0.4]]]
    const boat = (x: number, y: number, w: number): XY[][] => [[[x, y + w * 0.16], [x + w * 0.08, y], [x + w * 0.86, y], [x + w, y + w * 0.2], [x, y + w * 0.16]], [[x + w * 0.2, y + w * 0.17], [x + w * 0.18, y + w * 0.55], [x + w * 0.85, y + w * 0.55], [x + w * 0.78, y + w * 0.19]]]
    // The back wall, traced from [G]: 115 pixels to the metre, 30 the ceiling, 33 the north end.
    const px = (l: XY[][]) => l.map(q => q.map(([x, y]) => [(x - 33) / 115, EAVE - (y - 30) / 115] as XY))
    const surf = (x0: number, x1: number, y: number): XY[] => { const n = Math.round((x1 - x0) / 23); return Array.from({ length: n + 1 }, (_, i) => [x0 + (x1 - x0) * i / n, y + (i % 2 ? -5 : 3)]) }
    const helm = (x: number, y: number, r: number): XY[][] => [circ(x, y, r, 12), circ(x, y, r * 0.66, 10), ...Array.from({ length: 8 }, (_, i) => { const t = i / 8 * Math.PI * 2; return [[x + r * 0.2 * Math.cos(t), y + r * 0.2 * Math.sin(t)], [x + r * 1.25 * Math.cos(t), y + r * 1.25 * Math.sin(t)]] as XY[] })]
    const legs = (x: number, w: number) => man(x, 165, -w * 3.05)
    const anchor: XY[] = [[665, 135], [685, 158], [735, 180], [785, 158], [805, 135], [775, 140], [735, 155], [695, 140], [665, 135]]
    const frieze: XY[][] = fine ? [
      [[62, 105], [62, 48], [190, 48], [190, 105], [62, 105]], circ(125, 76, 22, 8), [[62, 118], [195, 118], [195, 78], [245, 78], [255, 100], [235, 112], [235, 146], [62, 146], [62, 118]], surf(62, 240, 160),
      ...legs(298, 60), [[345, 75], [360, 75], [360, 40]], [[345, 75], [345, 98], [385, 98], [385, 125], [450, 125]], [[372, 62], [372, 46], [445, 46]], surf(350, 455, 145), surf(350, 455, 161),
      circ(562, 65, 20, 8), ...legs(619, 70), ...helm(732, 85, 50), anchor, ...legs(842, 60),
      [[880, 98], [892, 130], [1095, 130], [1102, 106], [880, 98]], [[890, 95], [890, 52], [918, 62], [890, 72]], [[1000, 102], [1000, 84], [1065, 84], [1065, 104]], surf(885, 1095, 146), surf(885, 1095, 161), ...legs(1132, 56), [[1060, 48], [1104, 52]],
      [[1170, 70], [1220, 70], [1235, 50], [1340, 45], [1352, 70], [1392, 45]], surf(1170, 1392, 94), surf(1170, 1392, 112), [[1245, 162], [1274, 104], [1312, 162], [1245, 162]], surf(1170, 1245, 140), surf(1312, 1392, 140),
    ] : [[[62, 150], [62, 50], [190, 50], [190, 110], [245, 90], [235, 150], [62, 150]], circ(732, 88, 48), anchor, [[880, 98], [892, 140], [1095, 140], [1102, 104], [880, 98]], [[1170, 150], [1245, 150], [1274, 104], [1312, 150], [1390, 150]]]
    const figures: XY[][] = fine ? [
      // the warrior with his spear
      [[366, 480], [366, 175], [352, 175], [352, 795]], [[330, 460], [330, 232], [345, 206], [380, 206], [380, 226], [366, 240]], [[368, 325], [390, 285], [416, 325], [368, 325]], [[412, 325], [414, 355], [400, 366], [402, 382], [450, 395], [450, 500], [330, 500], [330, 795], [365, 795], [374, 640]], [[374, 325], [376, 392]],
      [[440, 500], [446, 795], [412, 795], [410, 700], [396, 640]], [[340, 462], [420, 462], [420, 500]], [[340, 462], [340, 500]], [[330, 612], [350, 600], [370, 612], [390, 600], [410, 612], [430, 600], [444, 612]], [[330, 628], [444, 628]], [[330, 641], [444, 641]], [[372, 395], [425, 450]], [[372, 430], [395, 460]], [[362, 515], [440, 580]], [[336, 530], [405, 598]], [[412, 715], [442, 765]], [[442, 715], [412, 765]], [[411, 715], [443, 715]],
      // the captain at the wheel, a flag behind him
      [[985, 190], [1085, 190], [1085, 210], [1116, 210], [1116, 382]], [[985, 235], [1055, 235], [1055, 275], [1114, 275]], [[1030, 322], [1025, 296], [1055, 294], [1092, 304], [1086, 325], [1030, 322]], [[1036, 325], [1036, 378], [1070, 378], [1074, 325]],
      [[985, 395], [1036, 380], [1074, 380], [1129, 386], [1129, 592], [1096, 592], [1102, 768], [1131, 778], [1131, 795], [1085, 795], [1074, 625]], [[1052, 380], [1052, 470]], [[1075, 425], [1098, 425]], ...helm(1030, 560, 58), [[1052, 470], [1094, 490], [1068, 535]], [[985, 395], [985, 500]], [[1046, 640], [1042, 795], [1000, 795], [996, 615]],
    ] : [[[358, 790], [358, 178]], [[368, 385], [368, 325], [390, 285], [416, 325], [416, 385]], [[376, 795], [376, 395], [450, 395], [446, 795], [411, 795], [411, 640]],
      [[985, 190], [1116, 210], [1116, 380]], [[1036, 378], [1027, 296], [1090, 300], [1072, 378]], [[1000, 795], [985, 392], [1129, 386], [1129, 795], [1085, 795], [1074, 640], [1046, 640], [1042, 795]], circ(1030, 560, 52)]
    ink(back, 0, L, 1, fine ? 0.055 : 0.1, px(frieze)); ink(back, 0, L, 1, fine ? 0.065 : 0.11, px(figures))
    if (fine) for (const f of sides) { ink(f, 0.2, L + 6.72, 1, fine ? 0.055 : 0.08, [...man(0.5, 0, 1.45), ...man(1.2, 0, 1.45), ...man(1.9, 0, 1.45), ...boat(2.4, 0.3, 0.95)]); ink(f, 0.3, L + 4.3, 1, 0.055, [...man(0.6, 0.05, 1.7), ...man(1.4, 0.05, 1.7), [[2.1, 0.05], [2.1, 0.8], [2.9, 0.8], [2.9, 0.05]], wave(0.2, 3, -0.1)]) }
    // the university's sign in the middle window: a red flag of bars, three lines of blue letters
    if (fine) {
      for (let i = 0; i < 5; i++) back.block(red, { s0: 4.55 + (i % 2) * 0.05, s1: 5.35 + (i % 2) * 0.25, z0: L + 4.96 + i * 0.2, z1: L + 5.09 + i * 0.2 }, -0.13, 0.02)
      for (let i = 0; i < 3; i++) back.block(blue, { s0: 5.8, s1: i ? 7.05 : 6.3, z0: L + 5.16 + i * 0.23, z1: L + 5.3 + i * 0.23 }, -0.13, 0.02)
      // the portal's field with the station's name in low relief
      const GL: Record<string, XY[][]> = { 'Р': [[[0, 0], [0, 1], [0.55, 0.95], [0.55, 0.5], [0, 0.45]]], 'І': [[[0.3, 0], [0.3, 1]]], 'Ч': [[[0, 1], [0.05, 0.5], [0.55, 0.5]], [[0.55, 1], [0.55, 0]]], 'К': [[[0, 0], [0, 1]], [[0.55, 1], [0, 0.5], [0.6, 0]]], 'О': [[[0, 0.2], [0, 0.8], [0.3, 1], [0.6, 0.8], [0.6, 0.2], [0.3, 0], [0, 0.2]]], 'В': [[[0, 0], [0, 1], [0.5, 0.9], [0.45, 0.55], [0, 0.5]], [[0.45, 0.55], [0.6, 0.2], [0, 0]]], 'И': [[[0, 1], [0, 0], [0.6, 1], [0.6, 0]]], 'Й': [[[0, 1], [0, 0], [0.6, 1], [0.6, 0]], [[0.15, 1.25], [0.45, 1.25]]], 'З': [[[0, 0.9], [0.5, 0.95], [0.25, 0.52], [0.55, 0.2], [0, 0.05]]], 'А': [[[0, 0], [0.3, 1], [0.6, 0]], [[0.12, 0.35], [0.48, 0.35]]], 'Л': [[[0, 0], [0.25, 1], [0.6, 1], [0.6, 0]]] }
      const word = (t: string, s0: number, s1: number) => [...t].forEach((ch, i) => { for (const q of GL[ch]) for (let j = 0; j + 1 < q.length; j++) { const at = ([u, v]: XY): XY => [s0 + (s1 - s0) * i / (t.length - 0.4) + u * 0.17, L + 3.12 + v * 0.21]; ridge(stone, front, at(q[j]), at(q[j + 1]), 0.035, 0.03) } })
      word('РІЧКОВИЙ', 4.78, 5.92); word('ВОКЗАЛ', 6.42, 7.28)
      for (const [p, q] of [[[4.7, 2.95], [7.5, 2.95]], [[7.5, 2.95], [7.5, 3.65]], [[7.5, 3.65], [4.7, 3.65]], [[4.7, 3.65], [4.7, 2.95]]] as [XY, XY][]) ridge(wall, front, [p[0], p[1] + L], [q[0], q[1] + L], 0.08, 0.05)
    }
  }

  // ---- roof: two steps, the turret, the mast ----------------------------------------------
  const R0 = ROOF + L, TX = 1.75, TY = YC + 0.15
  /** A box of four walls with openings, a flat eave and a deck with a railing. */
  const stage = (x0: number, y0: number, x1: number, y1: number, z0: number, z1: number, eave: number, draw: (f: Face, side: number) => Rect[]) => {
    const r = rect(x0, y0, x1, y1), o = rect(x0 - eave, y0 - eave, x1 + eave, y1 + eave)
    faces(r).forEach((f, i) => { const holes = draw(f, i); cut(f, wall, { s0: 0, s1: f.length, z0, z1: z1 - 0.35 }, holes); for (const h of holes) pane(f, h, h.s1 - h.s0 > 3 ? 5 : h.s1 - h.s0 > 1.3 ? 3 : 2, h.z1 - h.z0 > 1.3 ? [0.7] : [], 0.2) })
    rim(wall, o, r, z1 - 0.35, false); shell(wall, o, o, z1 - 0.35, z1); fill(roof, o, z1)
    const q = rect(x0 - eave + 0.12, y0 - eave + 0.12, x1 + eave - 0.12, y1 + eave - 0.12); rail(steel, [...q, q[0]], z1, 1.05, fine ? 1.6 : 15, fine ? 4 : 1)
  }
  const T1 = 12.6 + L, T2 = 16.05 + L
  stage(-5.4, YC - 7.35, 8.6, YC + 7.5, R0, T1, 0.25, (f, i) => {
    const m = f.length / 2, z0 = R0 + 0.25
    return i === 1 ? [{ s0: m - 2.25, s1: m + 2.25, z0, z1: z0 + 1.55 }, { s0: m - 4.9, s1: m - 3.8, z0, z1: z0 + 1.7 }, { s0: m + 3.8, s1: m + 4.9, z0, z1: z0 + 1.7 }]
      : i === 3 ? [] : [{ s0: (i === 0 ? f.length - 1.9 : 0.6), s1: (i === 0 ? f.length - 0.6 : 1.9), z0: z0 + 0.5, z1: z0 + 1.5 }]
  })
  {
    // the square side: a wide louvre between two plain boxes ([B], [G])
    const f = new Face([-5.4, YC + 7.5], [-5.4, YC - 7.35]), m = 7.5
    f.block(iron, { s0: m - 2, s1: m + 2, z0: R0 + 0.35, z1: R0 + 1.35 }, 0, 0.1)
    if (fine) for (let i = 0; i < 6; i++) f.block(steel, { s0: m - 1.9, s1: m + 1.9, z0: R0 + 0.45 + i * 0.15, z1: R0 + 0.5 + i * 0.15 }, 0.1, 0.17)
    for (const s of [m - 4.2, m + 4.2]) { f.block(wall, { s0: s - 1.35, s1: s + 1.35, z0: R0, z1: R0 + 1.55 }, 0, 1.1, { ends: true, top: true, under: false }); f.block(steel, { s0: s - 1.45, s1: s + 1.45, z0: R0 + 1.55, z1: R0 + 1.65 }, 0, 1.2) }
  }
  stage(TX - 3.2, TY - 3.2, TX + 3.2, TY + 3.2, T1, T2, 0.1, (f, i) => {
    const m = 3.2, z0 = T1 + 1.55, z1 = T1 + 2.5
    return i % 2 ? [{ s0: m - 2.55, s1: m - 1.05, z0, z1 }, { s0: m - 0.75, s1: m + 0.75, z0: T1 + 0.05, z1 }, { s0: m + 1.05, s1: m + 2.55, z0, z1 }]
      : !fine ? [{ s0: m - 1.85, s1: m + 1.85, z0: z0 - 0.35, z1 }] : [-1.5, 0, 1.5].map(o => ({ s0: m + o - 0.35, s1: m + o + 0.35, z0: z0 - 0.35, z1 }))
  })
  {
    const c: XY = [TX, TY], n = fine ? 24 : 8, r = 1.6, V = (z: number) => z + L
    const drum = (a: number, b: number, q = r, p = wall) => turned(p, c, [turn(q, V(a), 1, 0), turn(q, V(b), 1, 0)], n)
    const lip = (z: number, h: number, q: number) => !fine ? turned(wall, c, [turn(r - 0.25, V(z), 0, -1), turn(q, V(z + h / 2), 1, 0), turn(r - 0.25, V(z + h), 0, 1)], n) : turned(wall, c, [turn(r - 0.25, V(z), 0, -1), turn(q, V(z), 0, -1), turn(q, V(z), 1, 0), turn(q, V(z + h), 1, 0), turn(q, V(z + h), 0, 1), turn(r - 0.25, V(z + h), 0, 1)], n)
    if (fine) lip(16.05, 0.25, r + 0.06); drum(fine ? 16.3 : 16, 18.7, r - 0.16, glass); lip(18.7, 0.33, r + 0.08); drum(19.03, 20.25, r - 0.16, glass); if (fine) lip(20.25, 0.22, r + 0.08)
    turned(wall, c, [...(fine ? [] : [turn(r - 0.17, V(20.25), 0, -1), turn(r, V(20.25), 0, -1)]), turn(r, V(fine ? 20.47 : 20.25), 1, 0), turn(r, V(21.0), 1, 0), ...(fine ? [turn(r + 0.12, V(21.3), 1, -0.7), turn(r + 0.4, V(21.5), 0.5, -1)] : []), turn(2.34, V(21.55), 0, -1), turn(2.34, V(21.55), 1, 0), turn(2.34, V(21.78), 1, 0)], n)
    turned(roof, c, [turn(2.34, V(21.78), 0, 1), turn(0.02, V(21.78), 0, 1)], n)
    // eight white posts round the glass, dark bars between them
    for (let i = 0; i < 8; i++) {
      const a = (i + 0.5) * Math.PI / 4, u: XY = [Math.cos(a), Math.sin(a)], P = (q: number, w: number): XY => [TX + u[0] * q - u[1] * w, TY + u[1] * q + u[0] * w]
      const b = [P(r - 0.3, -0.16), P(r + 0.02, -0.16), P(r + 0.02, 0.16), P(r - 0.3, 0.16)]
      shell(wall, b, b, V(16.25), V(20.3))
      if (fine) for (const o of [-1, 0, 1]) { const g = a + Math.PI / 8 + o * 0.19 + Math.PI / 8 * 0, x = TX + (r - 0.13) * Math.cos(g), y = TY + (r - 0.13) * Math.sin(g); bar(iron, [x, y, V(16.3)], [x, y, V(20.3)], 0.07, false) }
    }
    if (fine) for (const z of [17.1, 17.9, 19.65]) turned(iron, c, [turn(r - 0.16, V(z - 0.04), 0, -1), turn(r - 0.07, V(z - 0.04), 0, -1), turn(r - 0.07, V(z - 0.04), 1, 0), turn(r - 0.07, V(z + 0.04), 1, 0), turn(r - 0.07, V(z + 0.04), 0, 1), turn(r - 0.16, V(z + 0.04), 0, 1)], n)
    const top = arcXY(c, 2.25, 0, 360, fine ? 20 : 7); rail(steel, top, V(21.78), 1.2, 2, fine ? 5 : 1)
    // mast, compass arms with their two rings, and the sailing ship
    const M = (z: number): V3 => [TX, TY, V(z)]
    turned(iron, c, [turn(0.13, V(21.7), 1, 0), turn(0.13, V(25.6), 1, 0), turn(0.085, V(25.65), 1, 0), turn(0.085, V(29.75), 1, 0), turn(0.2, V(29.9), 1, 0), turn(0.02, V(30), 0, 1)], fine ? 10 : 4)
    bar(iron, M(30.35), M(31.15), 0.21, true, false); bar(iron, M(31.1), M(32.8), fine ? 0.06 : 0.1)
    const north = -(-17.9) * D2   // the arms point to the real compass points
    for (let i = 0; i < 2; i++) { const a = north + Math.PI / 2 + i * Math.PI / 2, d: XY = [Math.cos(a) * 1.25, Math.sin(a) * 1.25]; bar(iron, [TX - d[0], TY - d[1], V(29.25 + i * 0.02)], [TX + d[0], TY + d[1], V(29.25 + i * 0.02)], fine ? 0.07 : 0.11) }
    if (fine) for (const q of [0.7, 1.02]) { const o = arcXY(c, q, 0, 360, 20); for (let i = 0; i < 20; i++) bar(iron, [...o[i], V(29.25)], [...o[i + 1], V(29.25)], 0.035, false) }
    const ship = (poly: XY[], t = 0.09) => prism(gold, poly, (u, v, w) => [TX + w, TY + u, V(30) + v], t)
    ship([[-0.52, 0.22], [-0.45, 0.02], [0.35, 0], [0.5, 0.16], [0.62, 0.5], [0.3, 0.38], [-0.3, 0.3]], 0.16)
    ship([[-0.72, 0.5], [-0.28, 0.36], [-0.22, 0.95]]); ship([[-0.2, 0.36], [0.08, 0.42], [0.06, 1.12]]); ship([[0.12, 0.44], [0.5, 0.55], [0.6, 1.2], [0.36, 1.02]])
    if (fine) { bar(gold, [TX, TY - 0.22, V(30.9)], [TX, TY - 0.22, V(31.22)], 0.04); bar(gold, [TX, TY + 0.42, V(31)], [TX, TY + 0.42, V(31.35)], 0.04); ship([[-0.46, 1.1], [-0.22, 1.12], [-0.22, 1.22], [-0.44, 1.2]], 0.04); ship([[0.18, 1.22], [0.42, 1.25], [0.42, 1.35], [0.2, 1.32]], 0.04) }
    // the two flags, blown along the building; each a thin closed sheet
    const flag = (z0: number, h: number, w: number, cells: { part: Part; u0: number; u1: number; v0: number; v1: number }[]) => {
      const n = fine ? 9 : 2, X = (u: number) => TX + 0.16 * Math.sin(u / w * 6) * (u / w), t = 0.03
      for (const q of cells) {
        const us = [q.u0, ...Array.from({ length: n - 1 }, (_, i) => (i + 1) * w / n).filter(u => u > q.u0 + 0.01 && u < q.u1 - 0.01), q.u1]
        for (let i = 0; i + 1 < us.length; i++) {
          const [a, b] = [us[i], us[i + 1]], P = (u: number, v: number, s: number): V3 => [X(u) + s * t, TY + 0.06 + u, V(z0) + v * h - 0.12 * u / w], lean = (X(b) - X(a)) / (b - a), k = Math.hypot(1, lean)
          for (const s of [1, -1]) Q(q.part, P(a, q.v0, s), P(b, q.v0, s), P(b, q.v1, s), P(a, q.v1, s), [s / k, -s * lean / k, 0])
          if (q.v0 === 0) Q(q.part, P(a, 0, -1), P(b, 0, -1), P(b, 0, 1), P(a, 0, 1), [0, 0, -1])
          if (q.v1 === 1) Q(q.part, P(a, 1, -1), P(b, 1, -1), P(b, 1, 1), P(a, 1, 1), [0, 0, 1])
          if (b === w) Q(q.part, P(w, q.v0, -1), P(w, q.v1, -1), P(w, q.v1, 1), P(w, q.v0, 1), [0, 1, 0])
          if (a === 0) Q(q.part, P(0, q.v0, -1), P(0, q.v1, -1), P(0, q.v1, 1), P(0, q.v0, 1), [0, -1, 0])
        }
      }
    }
    flag(26.75, 1.6, 2.3, [{ part: blue, u0: 0, u1: 2.3, v0: 0.5, v1: 1 }, { part: yellow, u0: 0, u1: 2.3, v0: 0, v1: 0.5 }])
    const stripes = fine ? 13 : 1
    if (fine) flag(24.85, 1.6, 2.3, [{ part: blue, u0: 0, u1: 0.95, v0: 6 / 13, v1: 1 }, ...Array.from({ length: stripes }, (_, i) => ({ i, v0: i / stripes, v1: (i + 1) / stripes })).flatMap(({ i, v0, v1 }) => {
      const part = fine && i % 2 === 0 ? red : wall
      return !fine ? [{ part, u0: 0, u1: 0.95, v0: 0, v1: 6 / 13 }, { part, u0: 0.95, u1: 2.3, v0: 0, v1: 1 }] : [{ part, u0: i < 6 ? 0 : 0.95, u1: 2.3, v0, v1 }]
    })])
  }
  {
    // the pavilion over the round end: a glazed front under a wide white slab, round to the south
    const shape = (e: number): XY[] => { const r = 5.3 + e; return [...bayArcAt(r, -90, 90), [BX + r, -20] as XY, [BX + r, -11.6 + e * 0.6] as XY, [BX - r, -11.6 + e * 0.6] as XY] }
    function bayArcAt(r: number, a: number, b: number): XY[] { const n = fine ? 24 : 8; return Array.from({ length: n + 1 }, (_, i) => { const t = (a + (b - a) * i / n) * D2; return [BX + r * Math.sin(t), YS + 0.5 - r * Math.cos(t)] as XY }) }
    const body = shape(-1.4), slab = shape(0.3), z1 = 11.65 + L
    // glass to the south, plain wall at the back
    const g = body.length
    body.forEach((a, i) => {
      const b = body[(i + 1) % g], f = new Face(a, b), zs = { s0: 0, s1: f.length }
      if (i < g - 3) { f.panel(wall, { ...zs, z0: R0, z1: R0 + 0.3 }); f.panel(glass, { ...zs, z0: R0 + 0.3, z1 }); if (i % (fine ? 3 : 2) === 0) f.block(wall, { s0: 0, s1: fine ? 0.3 : 0.35, z0: R0, z1 }, -0.05, 0.1, { ends: true, top: false, under: false }) }
      else f.panel(wall, { ...zs, z0: R0, z1 })
    })
    fill(wall, slab, z1, false); shell(wall, slab, slab, z1, z1 + 0.5); fill(roof, slab, z1 + 0.5)
    const zt = z1 + 0.5, box = (x: number, y: number, w: number, d: number, z: number, h: number, p = wall, cap = true) => { solid(p, p, rect(x - w / 2, y - d / 2, x + w / 2, y + d / 2), z, z + h, 0); if (cap && fine) { const c = rect(x - w / 2 - 0.1, y - d / 2 - 0.1, x + w / 2 + 0.1, y + d / 2 + 0.1); fill(iron, c, z + h, false); shell(iron, c, c, z + h, z + h + 0.16); fill(iron, c, z + h + 0.16) } }
    box(-1.6, -15, 1.3, 2.2, zt, 1.25); box(-1.4, -23.4, 1.3, 2.3, zt, 1.35)
    if (fine) box(1.5, -19.2, 0.9, 2.4, zt, 0.75, steel, false); if (fine) box(1.5, -17.4, 0.7, 0.7, zt, 1.9, steel); box(4, -21, 0.95, 1.5, zt, 0.9, steel, false)
    // the flat roof's small plant and the long low upstands
    for (const [x, y, w, d, h] of [[-4, 27, 0.9, 1.7, 1.1], [-3.5, 32, 0.8, 1.2, 0.5], [3, 30, 1, 2.4, 0.5], [4, 20, 0.9, 0.9, 0.9], [2, -6, 1.2, 1.6, 0.9], [-3, -4, 1, 2, 0.7]].slice(0, fine ? 6 : 1)) box(x, y, w, d, R0, h)
  }

  const parts: { part: Part; material: MaterialSpec }[] = [
    { part: wall, material: finish('white-render', 0xebe8df, 0.85) },
    { part: stone, material: finish('base-grey', 0xb7b6b0, 0.9) },
    ...(fine ? [{ part: joint, material: finish('stone-joint', 0xc9c6bb, 0.9) }] : []),
    { part: glass, material: { ...PALETTE.glass, color: 0x56676f } },
    { part: iron, material: finish('dark-frame', 0x33383c, 0.7) },
    ...(fine ? [{ part: steel, material: finish('steel-rail', 0xbfc4c6, 0.6) }, { part: line, material: finish('sgraffito-line', 0x35475f, 0.9) }] : []),
    { part: gold, material: finish('ship-gold', fine ? 0xb8893f : 0xc9a03c, 0.6) },
    { part: blue, material: finish('flag-blue', 0x35649f, 0.85) },
    ...(fine ? [{ part: yellow, material: finish('flag-yellow', 0xe0c04a, 0.85) }, { part: red, material: finish('flag-red', 0xb0424a, 0.85) }] : []),
  ]
  return parts.filter(p => p.part.triangles)
}

if (import.meta.main) {
  for (const fine of [false, true]) {
    const parts = build(fine), name = 'kyiv-river-port', count = () => parts.reduce((s, p) => s + p.part.triangles, 0)
    const shut = closeUp(parts, roomFor(count(), fine ? 38500 : 5450, writeGlb(name, parts).length, fine ? 1450000 : 246000))
    const file = `models/${name}${fine ? '.detail' : ''}.glb`, glb = writeGlb(name, parts, { license: 'CC0-1.0', osm: 'way/27818316' })
    await Bun.write(new URL(`../${file}`, import.meta.url), glb)
    console.log(file, count(), 'triangles', glb.length, 'bytes', shut, 'closing', parts.map(p => `${p.material.name} ${p.part.triangles}`).join(', '))
  }
}
