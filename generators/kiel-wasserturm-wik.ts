/**
 * Wasserturm Kiel-Wik (1904, Adalbert Kelm): the navy's water tower, a round plastered shaft on a brick storey under an octagonal brick head
 * with a tiled pyramid roof, procedural geometry, CC0-1.0.
 *
 * Frame: x east, y north, z up, metres. Origin on the tower's axis. Heights in this file count from the pavement at the door; the model is
 *   raised by UP, because the map sinks a flat model 0.3 m under the lowest ground (the ground rises 0.6 m to the west).
 *
 * Published: 34.2 m, built April to September 1904, tank of 300 m3 (de.wikipedia, OSM).
 * Measured: axis, porch and the roof's tip from the state's LoD2, the octagon's turn and width (11.8 m over the corners) from the orthophoto.
 *   Every height and width on the walls from four photos of 2017 to 2020, their cameras solved together: the tiles end at 34 m, the finial at
 *   36 m, so the published height is taken as the roof's, without its finial. Within about 0.3 m.
 * Estimated: the depths of all recesses, the balconies' depth, the porch's depth. The windows of the north-north-east and east-south-east axes are
 *   seen through trees and ivy only and follow the other two axes.
 *
 * State: as on Suessen's photo of February 2020, with the west side free of the ivy that Horst's photos of 2017 still show.
 * Left out: the ivy that covered the north and north-east side in 2017 (no newer photo of that side), the hedge, the reed fence, stains on the plaster, brick courses, lightning conductors, the gate and lamp at the door.
 *
 * Night: no photo shows floodlight; only the windows glow.
 *
 * Photos (Wikimedia Commons), for proportions and colours only: the list is in the placement's references.
 * State data: GeoBasis-DE/LVermGeo SH, CC BY 4.0 (DOP20, LoD2). Outline: OpenStreetMap contributors, ODbL. Ground: Mapterhorn.
 */
import { writeFileSync } from 'node:fs'
import { closeUp, roomFor } from './close-backs'
import { cross, len, Part, sub, writeGlb, type MaterialSpec, type V3 } from './mesh'
import { finish } from './palette'

type P2 = [number, number]
type Place = (s: number, z: number, w: number) => V3
const ID = 'kiel-wasserturm-wik', UP = 0.35, D = Math.PI / 180
const plus = (a: V3, b: V3, k = 1): V3 => [a[0] + b[0] * k, a[1] + b[1] * k, a[2] + b[2] * k]
const mid = (q: V3[]): V3 => q.reduce((s, e) => plus(s, e, 1 / q.length), [0, 0, 0] as V3)
const dot = (a: V3, b: V3) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2]
function poly(p: Part, q: V3[], out: V3) {
  let c: V3 = [0, 0, 0]
  for (let i = 1; i + 1 < q.length; i++) c = plus(c, cross(sub(q[i], q[0]), sub(q[i + 1], q[0])))
  const w = dot(c, out) < 0 ? [...q].reverse() : q
  for (let i = 1; i + 1 < w.length; i++) if (len(cross(sub(w[i], w[0]), sub(w[i + 1], w[0]))) > 1e-6) p.tri(w[0], w[i], w[i + 1])
}
function body(p: Part, rings: V3[][], caps: [boolean, boolean] = [true, true]) {
  const n = rings[0].length
  for (let k = 0; k + 1 < rings.length; k++) for (let i = 0; i < n; i++) {
    const j = (i + 1) % n, q = [rings[k][i], rings[k][j], rings[k + 1][j], rings[k + 1][i]]
    poly(p, q, sub(mid(q), mid([...rings[k], ...rings[k + 1]])))
  }
  const a = rings[0], b = rings[rings.length - 1]
  if (caps[0]) poly(p, a, sub(mid(a), mid(rings[1]))); if (caps[1]) poly(p, b, sub(mid(b), mid(rings[rings.length - 2])))
}
/** A wall's own axes: s to the reader's right, z up, w out of the wall, which looks towards `deg` (counter-clockwise from east). */
const flat = (deg: number, apothem: number): Place => { const n: P2 = [Math.cos(deg * D), Math.sin(deg * D)]; return (s, z, w) => [n[0] * (apothem + w) - n[1] * s, n[1] * (apothem + w) + n[0] * s, z] }
const block = (p: Part, at: Place, q: P2[], w0: number, w1: number) => body(p, [q.map(([s, z]) => at(s, z, w0)), q.map(([s, z]) => at(s, z, w1))], [false, true])
const box = (p: Part, at: Place, s0: number, s1: number, z0: number, z1: number, w0: number, w1: number) => block(p, at, [[s0, z0], [s1, z0], [s1, z1], [s0, z1]], w0, w1)
const ring = (r: number, z: number, n: number, turn = 0): V3[] => Array.from({ length: n }, (_, i) => { const a = (2 * Math.PI * (i + turn)) / n; return [r * Math.cos(a), r * Math.sin(a), z] })
function lathe(p: Part, prof: P2[], n: number, turn = 0.5) {
  for (let k = 0; k + 1 < prof.length; k++) {
    const [r, z] = prof[k], [s, y] = prof[k + 1], a = ring(r, z, n, turn), b = ring(s, y, n, turn), l = Math.hypot(y - z, r - s) || 1
    const nm = (i: number): V3 => { const t = (2 * Math.PI * (i + turn)) / n; return [(Math.cos(t) * (y - z)) / l, (Math.sin(t) * (y - z)) / l, (r - s) / l] }
    for (let i = 0; i < n; i++) { const j = (i + 1) % n; if (r > 1e-6) p.tri(a[i], a[j], b[j], undefined, undefined, undefined, [nm(i), nm(i + 1), nm(i + 1)]); if (s > 1e-6) p.tri(a[i], b[j], b[i], undefined, undefined, undefined, [nm(i), nm(i + 1), nm(i)]) }
  }
}

/** An opening: its lower and upper edge over s, both straight between `cuts`. */
type Hole = { cuts: number[]; lo: P2[]; hi: P2[] }
const along = (l: P2[], s: number) => { if (s <= l[0][0]) return l[0][1]; for (let i = 0; i + 1 < l.length; i++) if (s <= l[i + 1][0] + 1e-9) { const t = (s - l[i][0]) / (l[i + 1][0] - l[i][0] || 1); return l[i][1] + (l[i + 1][1] - l[i][1]) * t } return l[l.length - 1][1] }
/** Half width h about c, from z0 to `spring`, closed by an arch of `rise` in m pieces (0: square). */
function arch(c: number, h: number, z0: number, spring: number, rise = 0, m = 0): Hole {
  const hi: P2[] = m ? Array.from({ length: m + 1 }, (_, i) => { const a = Math.PI * (1 - i / m); return [c + h * Math.cos(a), spring + rise * Math.sin(a)] }) : [[c - h, spring], [c + h, spring]]
  // a flat arch: a chord of a larger circle instead of a squashed one
  if (m && rise < h * 0.7) for (let i = 0; i <= m; i++) { const t = -1 + (2 * i) / m; hi[i] = [c + h * t, spring + rise * (1 - t * t)] }
  return { cuts: hi.map((e) => e[0]), lo: [[c - h, z0], [c + h, z0]], hi }
}
const circle = (c: number, z: number, r: number, m: number): Hole => { const f = (e: number): P2[] => Array.from({ length: m + 1 }, (_, i) => { const a = Math.PI * (1 - i / m); return [c + r * Math.cos(a), z + e * r * Math.sin(a)] }); return { cuts: f(1).map((e) => e[0]), lo: f(-1), hi: f(1) } }
const outline = (h: Hole): P2[] => { const q = [...h.lo, ...[...h.hi].reverse()]; return q.filter((e, i) => { const f = q[(i + 1) % q.length]; return Math.hypot(e[0] - f[0], e[1] - f[1]) > 1e-6 }) }
const uniq = (l: number[]) => [...l].sort((a, b) => a - b).filter((e, i, a) => !i || e - a[i - 1] > 1e-5)
const clip = (q: P2[], z: number, up: boolean): P2[] => q.flatMap((a, i) => { const b = q[(i + 1) % q.length], f = (e: P2) => (up ? e[1] - z : z - e[1]), o: P2[] = f(a) >= -1e-9 ? [a] : []; if (f(a) * f(b) < -1e-16) { const t = f(a) / (f(a) - f(b)); o.push([a[0] + (b[0] - a[0]) * t, z]) } return o })

/** A wall from s0 to s1 with openings, in zones of colour one above the other. `creases`: where the wall bends. */
function wall(at: Place, s0: number, s1: number, zones: [Part, number][], z0: number, holes: Hole[], creases: number[], smooth?: (s: number) => V3) {
  const cuts = uniq([s0, s1, ...creases, ...holes.flatMap((h) => h.cuts)].filter((s) => s >= s0 - 1e-6 && s <= s1 + 1e-6)), top = zones[zones.length - 1][1]
  for (let i = 0; i + 1 < cuts.length; i++) {
    const a = cuts[i], b = cuts[i + 1], m = (a + b) / 2, o = sub(at(m, z0, 1), at(m, z0, 0)), E = 1e-7
    const hs = holes.filter((h) => m > h.lo[0][0] && m < h.lo[h.lo.length - 1][0]).sort((x, y) => along(x.lo, m) - along(y.lo, m))
    let low: P2 = [z0, z0]; const cells: P2[][] = []
    for (const h of hs) { cells.push([[a, low[0]], [b, low[1]], [b, along(h.lo, b - E)], [a, along(h.lo, a + E)]]); low = [along(h.hi, a + E), along(h.hi, b - E)] }
    cells.push([[a, low[0]], [b, low[1]], [b, top], [a, top]])
    let y = z0
    for (const [p, y1] of zones) {
      for (const c of cells) {
        const q = clip(clip(c, y, true), y1, false); if (q.length < 3) continue
        for (let k = 1; k + 1 < q.length; k++) {
          const t = [q[0], q[k], q[k + 1]], v = t.map(([s, z]) => at(s, z, 0)), n = cross(sub(v[1], v[0]), sub(v[2], v[0])); if (len(n) < 1e-6) continue
          const f = dot(n, o) < 0 ? [0, 2, 1] : [0, 1, 2]
          if (smooth) p.tri(v[f[0]], v[f[1]], v[f[2]], undefined, undefined, undefined, [smooth(t[f[0]][0]), smooth(t[f[1]][0]), smooth(t[f[2]][0])]); else p.tri(v[f[0]], v[f[1]], v[f[2]])
        }
      }
      y = y1
    }
  }
}
const split = (l: P2[], creases: number[]): P2[] => l.flatMap((a, i) => { const b = l[(i + 1) % l.length]; return [a, ...creases.map((c) => (c - a[0]) / (b[0] - a[0])).filter((t) => t > 1e-4 && t < 1 - 1e-4).sort((x, y) => x - y).map((t): P2 => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t])] })
/** The sides of an opening, from w0 in to w1. */
/** The floor of an opening: a balcony lies there instead. */
const level = (a: P2, b: P2) => Math.abs(a[1] - b[1]) < 1e-6 && b[0] > a[0]
function reveal(p: Part, at: Place, h: Hole, w0: number, w1: number, creases: number[] = [], skip: (a: P2, b: P2) => boolean = () => false) {
  const l = split(outline(h), creases)
  for (let i = 0; i < l.length; i++) {
    const a = l[i], b = l[(i + 1) % l.length]; if (skip(a, b)) continue
    const m: P2 = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2], n: P2 = [-(b[1] - a[1]), b[0] - a[0]] // the outline runs counter-clockwise: this looks into the opening
    poly(p, [at(...a, w0), at(...b, w0), at(...b, w1), at(...a, w1)], sub(at(m[0] + n[0], m[1] + n[1], w0), at(...m, w0)))
  }
}
function fill(p: Part, at: Place, h: Hole, w: number, creases: number[] = []) {
  const s0 = h.lo[0][0], s1 = h.lo[h.lo.length - 1][0], cuts = uniq([...h.cuts, ...creases.filter((c) => c > s0 && c < s1)])
  for (let i = 0; i + 1 < cuts.length; i++) { const [a, b] = [cuts[i], cuts[i + 1]]; poly(p, [at(a, along(h.lo, a), w), at(b, along(h.lo, b), w), at(b, along(h.hi, b), w), at(a, along(h.hi, a), w)], sub(at(a, 0, 1), at(a, 0, 0))) }
}
/** A raised band between two lines of equal length; `sides` names the lines whose flank is open to view. */
function band(p: Part, at: Place, a: P2[], b: P2[], w0: number, w1: number, open = false, sides = 'ab', ends = true) {
  const side = (e: P2, f: P2, from: P2[]) => { const m = mid(from.map((q) => at(...q, w0))); poly(p, [at(...e, w0), at(...f, w0), at(...f, w1), at(...e, w1)], sub(mid([at(...e, w0), at(...f, w0)]), m)) }
  for (let i = 0; i + (open ? 1 : 0) < a.length; i++) {
    const j = (i + 1) % a.length, q = [a[i], a[j], b[j], b[i]]
    poly(p, q.map((e) => at(...e, w1)), sub(at(a[i][0], 0, 1), at(a[i][0], 0, 0)))
    if (sides.includes('a')) side(a[i], a[j], q); if (sides.includes('b')) side(b[i], b[j], q)
    if (open && ends && !i) side(a[0], b[0], q); if (open && ends && j === a.length - 1) side(a[j], b[j], q)
  }
}
/** A glazing bar: its ends run into the frame and stay open. */
function strut(p: Part, at: Place, s0: number, s1: number, z0: number, z1: number, w0: number, w1: number) {
  if (z1 - z0 > s1 - s0) band(p, at, [[s0, z0], [s0, z1]], [[s1, z0], [s1, z1]], w0, w1, true, 'ab', false); else band(p, at, [[s0, z0], [s1, z0]], [[s0, z1], [s1, z1]], w0, w1, true, 'ab', false)
}

// ---- measures, metres over the pavement
const SEAT = 5.65, NECK = 16.75, APO = 5.32, HALF = APO * Math.tan(22.5 * D)
const shaft = (z: number) => 5.35 - (0.11 * (z - SEAT)) / (NECK - SEAT), rad = (z: number) => (z <= SEAT ? 5.44 - 0.04 * (z / SEAT) : shaft(z))
const AXES = [22.5, 67.5, 112.5, 157.5, 202.5, 247.5, 292.5, 337.5] // compass
const PORCH = 112.5, DECK = 292.5, PANELS = 202.5

function tower(fine: boolean) {
  const brick = new Part(), plaster = new Part(), tile = new Part(), slate = new Part(), wood = new Part(), glass = new Part()
  const n = fine ? 48 : 16, step = 360 / n, facet = (2 * Math.PI * 5.3) / n, creases = Array.from({ length: 13 }, (_, i) => (i - 6.5) * facet).concat(Array.from({ length: 13 }, (_, i) => (i + 6.5) * facet)).filter((s) => Math.abs(s) < 4)
  /** The round wall in flat facets, one of them square to the axis `deg`; s runs along them. */
  const round = (deg: number, r: (z: number) => number = rad): Place => (s, z, w) => {
    const k = Math.round(s / facet), t = s - k * facet, a = (deg + k * step) * D, R = r(z), q = 2 * R * Math.sin((step / 2) * D) / facet, d = R * Math.cos((step / 2) * D) + w
    return [Math.cos(a) * d - Math.sin(a) * t * q, Math.sin(a) * d + Math.cos(a) * t * q, z]
  }
  const m = fine ? 12 : 5, mt = fine ? 12 : 3, m2 = fine ? 6 : 1, rec = fine ? 0.08 : 0

  /** A window in a wall: reveal, a raised frame closed all round, the glass behind it, bars. */
  function light(at: Place, h: Hole, w0: number, d: number, side: Part, bars: { z?: number[]; s?: number[]; flat?: boolean }, frame = plaster, t = fine ? 0.06 : 0.08, skip?: typeof level) {
    const bend = bars.flat ? [] : creases
    if (d) reveal(side, at, h, w0, fine ? w0 - d : w0 - d + 0.09, bend, skip)
    const c = (h.lo[0][0] + h.lo[h.lo.length - 1][0]) / 2, hw = c - h.lo[0][0], l = outline(h), zs = l.map((e) => e[1]), zc = (Math.min(...zs) + Math.max(...zs)) / 2, hh = Math.max(...zs) - zc
    const i = l.map(([s, z]): P2 => [c + (s - c) * (1 - t / hw), zc + (z - zc) * (1 - t / hh)]), wf = d ? w0 - d + (fine ? 0.11 : 0.09) : w0
    if (fine) fill(glass, at, h, w0 - d, bend); else poly(glass, i.map((e) => at(...e, wf)), sub(at(0, 0, 1), at(0, 0, 0))) // from afar the glass lies in the frame's plane
    band(frame, at, l, i, w0 - d - 0.02, wf, false, fine ? 'b' : '')
    const b = t * 0.42, inner: Hole = { cuts: [], lo: h.lo, hi: h.hi }
    for (const s of bars.s ?? []) strut(frame, at, s - b, s + b, along(inner.lo, s) + t * 0.7, along(inner.hi, s) - t * 0.7, wf - 0.09, wf + (fine ? -0.015 : 0.06))
    for (const z of bars.z ?? []) { const k = h.cuts.filter((s) => along(h.lo, s) <= z && along(h.hi, s) >= z), a = Math.min(...k), e = Math.max(...k); strut(frame, at, Math.max(a, c - hw) + t * 0.6, Math.min(e, c + hw) - t * 0.6, z - b, z + b, wf - 0.09, wf + (fine ? -0.03 : 0.07)) }
  }
  const OUT = 0.07
  /** A brick surround, toothed on its outer edge, open at the foot; its inner flank belongs to the opening's reveal. */
  function surround(at: Place, h: number, z0: number, spring: number, t: number, w = OUT, m = 5) {
    if (!fine) {
      const L = (r: number): P2[] => [[r, z0], ...Array.from({ length: m + 1 }, (_, i): P2 => [r * Math.cos((Math.PI * i) / m), spring + r * Math.sin((Math.PI * i) / m)]), [-r, z0]]
      band(brick, at, L(h), L(h + t), -0.04, w, true, 'b'); return
    }
    const leg = Math.max(3, Math.round((spring - z0) / 0.19)), bow = Math.round((Math.PI * (h + t)) / 0.2) | 1, seg: [P2, P2, P2, P2, boolean][] = []
    const e = (i: number) => (i % 2 ? t : t + 0.075)
    for (let i = 0; i < leg; i++) { const a = z0 + ((spring - z0) * i) / leg, b = z0 + ((spring - z0) * (i + 1)) / leg, o = h + e(leg - i); for (const s of [-1, 1]) seg.push([[s * h, a], [s * o, a], [s * o, b], [s * h, b], (leg - i) % 2 === 0 || !i]) }
    for (let i = 0; i < bow; i++) { const a = (Math.PI * i) / bow, b = (Math.PI * (i + 1)) / bow, o = h + e(i), f = (r: number, x: number): P2 => [r * Math.cos(x), spring + r * Math.sin(x)]; seg.push([f(h, a), f(o, a), f(o, b), f(h, b), i % 2 === 0]) }
    for (const [a, b, c, d, long] of seg) band(brick, at, [a, d], [b, c], -0.04, w, true, 'b', long)
  }
  /** A lozenge of stepped bricks (plain bars far off), standing on the wall's plane w0. */
  function lozenge(at: Place, c: number, z: number, a: number, b: number, w0: number, w1: number) {
    const t = 0.1
    if (!fine) { const o: P2[] = [[c + a, z], [c, z + b], [c - a, z], [c, z - b]], i = o.map(([s, y]): P2 => [c + (s - c) * 0.72, z + (y - z) * 0.72]); if (w1 > w0) band(brick, at, o, i, w0, w1, false, 'a'); else { band(brick, at, o, i, w0, w0, false, ''); poly(plaster, i.map((e) => at(...e, w0)), sub(at(0, 0, 1), at(0, 0, 0))) } return }
    const k = 4, hs = b / k
    for (const e of [-1, 1]) for (let i = 0; i < k; i++) { const o = a * (1 - i / k), r = Math.max(0, o - a / k - t * 0.45), z0 = i * hs, y = i ? [z + e * z0, z + e * (z0 + hs)] : e < 0 ? [] : [z - hs, z + hs]; if (!y.length) continue; const lo = Math.min(...y), hi = Math.max(...y); if (r < 0.02) box(brick, at, c - o, c + o, lo, hi, w0, w1); else for (const s of [-1, 1]) box(brick, at, c + Math.min(s * r, s * o), c + Math.max(s * r, s * o), lo, hi, w0, w1) }
  }

  // ---- the round shaft, eighth by eighth
  const LINES = fine ? [[5.95, 6.04], [6.13, 6.22], [7.05, 7.14], [7.27, 7.36], [8.6, 8.71], [9.02, 9.13]] : [[8.74, 8.96]]
  for (const az of AXES) {
    const deg = 90 - az, base = round(deg), at = round(deg, shaft), main = (az - 22.5) % 90 === 0, porch = az === PORCH, deck = az === DECK, edge = (n / 16) * facet // half an eighth
    const nm = (s: number): V3 => { const a = deg * D + s / 5.3; return [Math.cos(a), Math.sin(a), 0] }
    const low: Hole[] = [], sill = porch ? 6.3 : SEAT + 0.02
    const pair = arch(0, 0.75, deck ? 4.3 : sill, 7.28, 0.75, m), tall = arch(0, 0.57, deck ? 8.7 : 9.3, 14.45, 0.57, mt)
    if (deck) low.push(pair)
    const door = porch ? arch(0, 1.2, 0.3, 2.4, 1.2, m) : arch(0, 0.655, deck ? 0.55 : 1.14, 2.88, 0.655, mt); if (main) low.push(door)
    wall(base, -edge, edge, [[brick, SEAT]], -UP, low, creases, nm)
    const zones: [Part, number][] = LINES.flatMap(([a, b]): [Part, number][] => [[plaster, a], [brick, b]]), k = fine ? 4 : 0, zd = 9.25; wall(at, -edge, edge, [...zones.slice(0, 2 * k), [plaster, 8.4]], SEAT, [pair], creases, nm); wall(at, -edge, edge, [...zones.slice(2 * k), [plaster, zd]], 8.4, deck ? [arch(0, 0.57, 8.7, zd)] : [], creases, nm); wall(at, -edge, edge, [[plaster, NECK]], zd, main ? [tall] : [], creases, nm)
    // the ledge between brick and plaster
    const sh = uniq([-edge, edge, ...creases.filter((s) => Math.abs(s) < edge), ...(deck || sill < 6 ? [-0.75, 0.75] : [])])
    for (let i = 0; i + 1 < sh.length; i++) if (!((deck || sill < 6) && Math.abs(sh[i] + sh[i + 1]) < 1.4)) { const a = round(deg, () => 5.4), b = round(deg, () => 5.35); poly(brick, [a(sh[i], SEAT, 0), a(sh[i + 1], SEAT, 0), b(sh[i + 1], SEAT, 0), b(sh[i], SEAT, 0)], [0, 0, 1]) }

    // ---- the paired windows under a round arch
    surround(at, 0.75, deck ? SEAT : sill, 7.28, 0.22)
    if (!deck) {
      const w = -0.1, zt = 7.12, lights = [-1, 1].map((e) => arch(e * 0.41, 0.27, sill + 0.17, zt, 0.12, m2)), bay = (s: number, z: number, d: number) => at(s, z, d + w)
      reveal(brick, at, pair, OUT, w, creases); wall(bay, -0.75, 0.75, [[brick, 7.4]], sill, [...lights], creases)
      // the cream tympanum
      const T: Hole = { cuts: pair.cuts, lo: pair.cuts.map((s): P2 => [s, Math.min(7.4, along(pair.hi, s))]), hi: pair.hi }; fill(plaster, at, T, w, creases)
      for (const l of lights) light(at, l, w, fine ? 0.14 : 0, brick, { z: porch ? [6.95] : fine ? [sill + 0.63, sill + 1.09] : [sill + 0.85] })
      for (const [a, b] of fine ? [[-0.86, 0], [0, 0.86]] : [[-0.86, 0.86]]) box(slate, at, a, b, sill - 0.1, sill + 0.09, -0.12, 0.13)
    } else {
      // the French door on the lower balcony, dark fanlight over it
      reveal(brick, base, arch(0, 0.75, 4.3, SEAT), 0, -0.3, creases, (a, b) => Math.abs(a[1] - b[1]) < 1e-6); reveal(brick, at, { ...pair, lo: [[-0.75, SEAT], [0.75, SEAT]] }, OUT, -0.2, creases, (a, b) => a[1] < SEAT + 0.01 && b[1] < SEAT + 0.01)
      const D0: Hole = { cuts: [-0.75, 0.75], lo: [[-0.75, 4.3], [0.75, 4.3]], hi: [[-0.75, 6.8], [0.75, 6.8]] }, F: Hole = { cuts: pair.cuts, lo: [[-0.75, 6.8], [0.75, 6.8]], hi: pair.hi }
      fill(glass, at, D0, -0.2, creases); fill(glass, at, F, -0.2, creases)
      const b = (a: number, c: number, y: number, z: number, d = 0.1) => box(plaster, at, a, c, y, z, -0.23, -0.2 + d)
      for (const e of [-1, 1]) { const f = (x: number, y: number) => [Math.min(e * x, e * y), Math.max(e * x, e * y)] as const; b(...f(0.64, 0.74), 4.3, 6.74); b(...f(0.02, 0.12), 4.3, 6.74); b(...f(0.1, 0.66), 4.3, 5.2, 0.08); if (fine) for (const z of [5.72, 6.24]) b(...f(0.1, 0.66), z - 0.03, z + 0.03, 0.08); b(...f(0.1, 0.66), 6.64, 6.74); b(...f(0, 0.75), 6.72, 6.9, 0.13) }
      const c = (r: number): P2[] => Array.from({ length: m + 1 }, (_, i) => [r * Math.cos((Math.PI * i) / m), 7.28 + r * Math.sin((Math.PI * i) / m)]); band(plaster, at, [[0.75, 6.88], ...c(0.75), [-0.75, 6.88]], [[0.68, 6.88], ...c(0.68), [-0.68, 6.88]], -0.23, -0.1, true)
      for (const s of fine ? [-0.36, 0, 0.36] : [0]) b(s - 0.025, s + 0.025, 6.88, 7.24 + Math.sqrt(0.49 - s * s), 0.08); if (fine) { b(-0.7, 0, 7.4, 7.45, 0.07); b(0, 0.7, 7.4, 7.45, 0.07) }
    }

    // ---- lozenges between two pairs of windows, about the corner of the eighth
    { const c = round(deg - 22.5), z = fine ? 6.635 : 6.6, b = fine ? 0.415 : 0.56; for (const e of [-1, 1]) lozenge(c, e * 0.48, z, 0.47, b, -0.03, 0.065) }

    // ---- the tall frames with a round window over a tall one
    if (main) {
      const w = -0.1, foot = deck ? 8.7 : 9.3, wt = deck ? 11.45 : 12.1, eye = circle(0, 14.45, 0.44, fine ? 10 : 4), win = arch(0, deck ? 0.52 : 0.48, deck ? 8.72 : 9.42, wt, 0.17, fine ? 6 : 0)
      surround(at, 0.57, foot, 14.45, 0.27, OUT, mt); reveal(brick, at, tall, OUT, w, creases, deck ? level : undefined)
      const bay = (s: number, z: number, d: number) => at(s, z, d + w)
      const above: Hole = { cuts: tall.cuts, lo: tall.hi, hi: tall.cuts.map((s): P2 => [s, 15.2]) }
      wall(bay, -0.57, 0.57, [[plaster, 15.2]], foot, fine ? [win, eye, above] : [win, above], creases)
      if (!fine) { const l = outline(circle(0, 14.45, 0.355, 4)); band(brick, at, l, l.map(([s, z]): P2 => [s * 1.36, 14.45 + (z - 14.45) * 1.36]), w - 0.03, 0.01, false, 'b'); poly(glass, l.map((q) => at(...q, -0.02)), sub(at(0, 0, 1), at(0, 0, 0))) }
      if (fine) { const l = outline(eye); band(brick, at, l, l.map(([s, z]): P2 => [s * 1.295, 14.45 + (z - 14.45) * 1.295]), w - 0.03, 0.01, false, 'b')
      light(at, eye, 0.01, 0.24, brick, { z: [14.45], s: [0] }) }
      // a flat brick arch over the tall window
      const k = fine ? 6 : 2, f = (y: number): P2[] => Array.from({ length: k + 1 }, (_, i) => { const t = -1 + (2 * i) / k; return [0.56 * t, wt + y + 0.17 * (1 - t * t)] }); if (fine) band(brick, at, f(0.02), f(0.2), w - 0.03, -0.03, true)
      if (deck) light(at, win, w, 0.14, brick, { z: fine ? [9.6, 10.85] : [], s: [0] }, slate, undefined, level); else { light(at, win, w, 0.14, brick, { z: fine ? [10.35, 11.35] : [10.9] }); box(slate, at, -0.66, 0.66, 9.2, 9.38, -0.14, 0.13) }
    }

    // ---- the ground floor
    if (main && !porch) {
      if (deck) { light(base, door, 0, 0.22, brick, { z: [2.7], s: [0] }, wood); block(wood, base, [[-0.6, 0.56], [0.6, 0.56], [0.6, 1.4], [-0.6, 1.4]], -0.26, fine ? -0.09 : -0.06) }
      else { light(base, door, 0, 0.2, brick, { z: fine ? [1.75, 2.35, 2.92] : [2.0, 2.88], s: fine ? [-0.2, 0.2] : [] }); box(slate, base, -0.74, 0.74, 1.02, 1.26, -0.11, 0.1) }
      const f = (r: number): P2[] => Array.from({ length: m + 1 }, (_, i) => [r * Math.cos((Math.PI * i) / m), 2.88 + r * Math.sin((Math.PI * i) / m)]); if (fine) band(brick, base, f(0.665), f(0.95), -0.03, 0.05, true)
    }
  }

  // ---- two balconies, one over the other
  {
    const at = flat(90 - DECK, 5.1), hw = 1.33
    for (const [z, W] of [[4.32, 1.55], [8.72, 1.55]]) {
      box(slate, at, -hw - 0.04, hw + 0.04, z - 0.08, z, -0.35, W + 0.04)
      body(plaster, [[at(-hw, z - 0.24, -0.1), at(hw, z - 0.24, -0.1), at(hw, z - 0.24, W), at(-hw, z - 0.24, W)], [at(-hw, z - 0.07, -0.1), at(hw, z - 0.07, -0.1), at(hw, z - 0.07, W), at(-hw, z - 0.07, W)]], [true, false])
      body(plaster, [[at(-hw + 0.45, z - 0.62, -0.1), at(hw - 0.45, z - 0.62, -0.1), at(hw - 0.45, z - 0.62, 0.35), at(-hw + 0.45, z - 0.62, 0.35)], [at(-hw + 0.03, z - 0.22, -0.1), at(hw - 0.03, z - 0.22, -0.1), at(hw - 0.03, z - 0.22, W - 0.08), at(-hw + 0.03, z - 0.22, W - 0.08)]], [true, false])
      // the railing: posts, two rails, bars
      const rod = (s0: number, s1: number, z0: number, z1: number, w0: number, w1: number) => body(slate, [[at(s0, z0, w0), at(s1, z0, w0), at(s1, z0, w1), at(s0, z0, w1)], [at(s0, z1, w0), at(s1, z1, w0), at(s1, z1, w1), at(s0, z1, w1)]], [fine, fine])
      const t = fine ? 0.022 : 0.035, a = hw - 0.02, f = W - 0.02
      for (const y of [z + 0.14, z + 1]) { rod(-a - t, a + t, y - t, y + t, f - t, f + t); for (const s of [-a, a]) rod(s - t, s + t, y - t, y + t, 0.05, f - t) }
      const across = fine ? 18 : 4, deep = fine ? 9 : 1
      for (let i = 0; i <= across; i++) { const s = -a + (2 * a * i) / across, p = fine ? (i % 6 ? 0.011 : t) : 0.024; rod(s - p, s + p, z - 0.02, z + 1, f - p, f + p) }
      for (let i = 1; i < deep; i++) for (const s of [-a, a]) { const w = 0.1 + ((f - 0.1) * i) / deep, p = fine ? 0.011 : 0.024; rod(s - p, s + p, z - 0.02, z + 1, w - p, w + p) }
    }
    // the hoisting beam over the upper door
    const x = 0.2; for (const [a, b, y0, y1] of !fine ? [[-0.07, 0.07, 11.86, 12.06]] : [[-0.07, 0.07, 11.86, 11.9], [-0.02, 0.02, 11.89, 12.03], [-0.07, 0.07, 12.02, 12.06]]) body(slate, [[at(x + a, y0, -0.05), at(x + b, y0, -0.05), at(x + b, y1, -0.05), at(x + a, y1, -0.05)], [at(x + a, y0, 1.9), at(x + b, y0, 1.9), at(x + b, y1, 1.9), at(x + a, y1, 1.9)]], [false, true])
  }

  // ---- the gabled porch
  {
    const F = 5.95, at = flat(90 - PORCH, F), hw = 1.66, eave = 3.9, top = 5.3, back = -1.15, o = sub(at(0, 0, 1), at(0, 0, 0)), pit = (top - eave) / hw
    const M = fine ? 14 : 4, spr = 2.55, steps: [number, number][] = [[1.24, -0.12], [1.08, -0.25], [0.92, -0.38], [0.76, -0.52]], hole = (h: number) => arch(0, h, 0.35, spr, h, M)
    const line: P2[] = [[-hw, eave], [0, top], [hw, eave]], shape = hole(steps[0][0]), sky: Hole = { cuts: [-hw, 0, hw], lo: line, hi: [[-hw, top + 0.1], [hw, top + 0.1]] }
    wall(at, -hw, hw, [[brick, top + 0.1]], -UP, [shape, sky], [])
    for (const e of [-1, 1]) poly(brick, [at(e * hw, -UP, 0), at(e * hw, -UP, back), at(e * hw, eave, back), at(e * hw, eave, 0)], sub(at(e, 0, 0), at(0, 0, 0)))
    steps.forEach(([h, w], i) => {
      const w0 = i ? steps[i - 1][1] : 0, H = hole(h), nx = steps[i + 1]
      reveal(brick, at, H, w0, w, [], (a, b) => a[1] < 0.36 && b[1] < 0.36)
      if (nx) { const c = (r: number): P2[] => [[r, 0.35], ...Array.from({ length: M + 1 }, (_, j): P2 => [r * Math.cos((Math.PI * j) / M), spr + r * Math.sin((Math.PI * j) / M)]), [-r, 0.35]], a = c(h), b = c(nx[0]); for (let j = 0; j + 1 < a.length; j++) poly(brick, [a[j], a[j + 1], b[j + 1], b[j]].map((q) => at(...q, w)), o) }
    })
    // the ring of voussoirs on the face
    const v = (r: number): P2[] => Array.from({ length: M + 1 }, (_, j) => [r * Math.cos((Math.PI * j) / M), spr + r * Math.sin((Math.PI * j) / M)]); band(brick, at, v(1.25), v(1.5), -0.03, 0.05, true)
    // threshold, steps and floor
    body(slate, [[at(-1.22, -UP, -0.95), at(1.22, -UP, -0.95), at(1.22, -UP, 0.04), at(-1.22, -UP, 0.04)], [at(-1.22, 0.36, -0.95), at(1.22, 0.36, -0.95), at(1.22, 0.36, 0.04), at(-1.22, 0.36, 0.04)]], [false, true])
    body(slate, [[at(-1.2, -UP, 0), at(1.2, -UP, 0), at(1.2, -UP, 0.4), at(-1.2, -UP, 0.4)], [at(-1.2, 0.19, 0), at(1.2, 0.19, 0), at(1.2, 0.19, 0.4), at(-1.2, 0.19, 0.4)]], [false, true])
    // stone feet of the piers
    for (const e of [-1, 1]) box(slate, at, Math.min(e * 1.3, e * 1.72), Math.max(e * 1.3, e * 1.72), -UP, 0.6, -0.1, 0.07)
    // the door in two leaves of slanted boards, the fanlight over a beam
    const w = -0.52, h = 0.76
    fill(glass, at, arch(0, h, 2.45, spr, h, M), w)
    const bar = (a: number, b: number, y: number, z: number, d: number, p = plaster) => box(p, at, a, b, y, z, w - 0.02, w + d)
    bar(-h, h, 2.4, 2.56, 0.16, wood); poly(wood, [at(-h, 0.35, w + 0.06), at(h, 0.35, w + 0.06), at(h, 2.42, w + 0.06), at(-h, 2.42, w + 0.06)], o); bar(-0.05, 0.05, 0.36, 2.41, 0.14, wood); for (const e of [-1, 1]) bar(Math.min(e * h, e * 0.68), Math.max(e * h, e * 0.68), 0.36, 2.41, 0.12, wood)
    if (fine) for (const e of [-1, 1]) for (let i = 0; i < 9; i++) { const y = 0.42 + i * 0.2, z1 = (s: number) => y + (s - 0.05) * 0.62, q: P2[] = [[0.05, y], [0.68, z1(0.68)], [0.68, z1(0.68) + 0.11], [0.05, y + 0.11]]; if (z1(0.68) + 0.11 < 2.42) block(wood, at, q.map(([s, z]): P2 => [e * s, z]), w + 0.04, w + 0.095) }
    const c = (r: number): P2[] => Array.from({ length: M + 1 }, (_, i) => [r * Math.cos((Math.PI * i) / M), spr + r * Math.sin((Math.PI * i) / M)]); band(plaster, at, c(h), c(h - 0.07), w - 0.02, w + 0.09, true)
    for (const s of fine ? [-0.26, 0, 0.26] : [0]) bar(s - 0.025, s + 0.025, 2.54, spr - 0.03 + Math.sqrt(0.52 - s * s), 0.07); bar(-0.7, 0.7, 2.98, 3.03, 0.06)
    // stepped bricks under the rakes, the slate roof with its overhang
    if (fine) for (const e of [-1, 1]) for (let i = 0; i < 9; i++) { const s = 0.12 + i * 0.17, z = top - s * pit; box(brick, at, Math.min(e * s, e * (s + 0.09)), Math.max(e * s, e * (s + 0.09)), z - 0.24, z - 0.06, -0.03, 0.07) }
    for (const e of [-1, 1]) { const x = hw + 0.18, q = (w: number): V3[] => [at(0, top - 0.02, w), at(e * x, top - 0.02 - x * pit, w), at(e * x, top + 0.1 - x * pit, w), at(0, top + 0.12, w)]; body(slate, [q(back), q(0.14)]) }
    // the pier over the ridge and its little tiled roof, up to the window's sill
    const b = flat(90 - PORCH, 5.3); box(brick, b, -0.5, 0.5, 4.9, 5.84, -0.1, 0.3); body(tile, [-0.78, 0.78].map((s) => [b(s, 5.72, -0.1), b(s, 5.72, 0.52), b(s, 5.8, 0.52), b(s, 6.19, 0.03), b(s, 6.19, -0.1)]))
  }

  // ---- the octagonal head
  const T8 = Math.tan(22.5 * D)
  for (const az of AXES) {
    const at = flat(90 - az, APO), o = sub(at(0, 0, 1), at(0, 0, 0)), L = HALF
    const cols = [-1.11, 0, 1.11]
    // its foot: three flat arches between corbels
    const feet = (fine ? cols : []).map((c) => arch(c, 0.46, 16.13, 16.24, 0.18, 6)), sq = cols.map((c) => arch(c, 0.45, 16.84, 17.8))
    wall(at, -L, L, [[brick, 17.92]], 16.13, [...feet, ...sq], [])
    for (const f of feet) reveal(brick, at, f, 0, -0.45, [], (a, b) => a[1] < 16.14 && b[1] < 16.14)
    for (const [a, b] of fine ? [[-L, -1.57], [-0.65, -0.46], [0.46, 0.65], [1.57, L]] : [[-L, L]]) poly(brick, [at(a, 16.13, 0), at(b, 16.13, 0), at(b, 16.13, -0.75), at(a, 16.13, -0.75)], [0, 0, -1])
    for (const h of sq) {
      const c = (h.cuts[0] + h.cuts[1]) / 2
      if (fine) { reveal(brick, at, h, 0, -rec); fill(plaster, at, h, -rec); lozenge(at, c, 17.32, 0.43, 0.45, -0.1, -0.01) }
      else { lozenge(at, c, 17.32, 0.45, 0.48, 0, 0); for (const e of [-1, 1]) for (const f of [-1, 1]) poly(plaster, [at(c + e * 0.45, 17.32 + f * 0.48, 0), at(c + e * 0.45, 17.32, 0), at(c, 17.32 + f * 0.48, 0)], o) }
    }
    // two blind fields and a window
    const rise = 0.14, blind = [-1.11, 1.11].map((c) => arch(c, 0.45, 18.05, 20.98, rise, m2)), win = arch(0, 0.395, 18.23, 20.9, rise, m2)
    wall(at, -L, L, [[brick, 21.55]], 17.92, [...blind, win], [])
    for (const h of blind) { if (fine) reveal(brick, at, h, 0, -rec); fill(plaster, at, h, -rec) }
    light(at, win, 0, 0.16, brick, { z: fine ? [19.15, 20.1] : [19.6], flat: true }); if (fine) box(slate, at, -0.46, 0.46, 18.12, 18.34, -0.05, 0.08)
    if (fine) for (const c of cols) { const k = 4, y = c ? 20.98 : 20.9, hw = c ? 0.45 : 0.395, f = (d: number, e: number): P2[] => Array.from({ length: k + 1 }, (_, i) => { const t = -1 + (2 * i) / k; return [c + (hw + e) * t, y + d + rise * (1 - t * t)] }); band(brick, at, f(0.01, 0), f(0.24, 0.05), -0.02, 0.05, true) }
    // the long field and the row of niches
    const long = arch(0, 1.56, 21.76, 22.26), ni = Array.from({ length: 8 }, (_, i) => fine ? arch((i - 3.5) * 0.44, 0.16, 22.8, 23.04, 0.16, 4) : arch((i - 3.5) * 0.44, 0.15, 22.8, 23.2))
    wall(at, -L, L, [[brick, fine ? 22.62 : 22.8]], 21.55, [long], []); if (fine) reveal(brick, at, long, 0, -rec); fill(plaster, at, long, -rec)
    if (fine) wall(at, -L, L, [[brick, 22.8]], 22.62, [], []); wall(at, -L, L, [[brick, 23.2]], 22.8, ni, []); wall(at, -L, L, [[brick, 23.6]], 23.2, [], []); for (const h of ni) { if (fine) reveal(brick, at, h, 0, -0.07); fill(plaster, at, h, fine ? -0.07 : 0) }
    // corner strips, mitred, and the strings between them
    if (fine) for (const e of [-1, 1]) { const f = (z: number): V3[] => [at(e * 1.78, z, -0.02), at(e * 1.78, z, 0.08), at(e * (L + 0.08 * T8), z, 0.08), at(e * (L - 0.02 * T8), z, -0.02)], a = f(16.13), b = f(23.3); poly(brick, [a[0], a[1], b[1], b[0]], sub(at(-e, 0, 0), at(0, 0, 0))); poly(brick, [a[1], a[2], b[2], b[1]], o); poly(brick, a, [0, 0, -1]) }
    const course = (z0: number, z1: number, d: number, p = brick) => { const f = (z: number): V3[] => [at(-L - d * T8, z, d), at(L + d * T8, z, d), at(L, z, -0.03), at(-L, z, -0.03)], a = f(z0), b = f(z1); poly(p, [a[0], a[1], b[1], b[0]], o); poly(p, a, [0, 0, -1]); poly(p, b, [0, 0, 1]) }
    if (fine) box(brick, at, -1.79, 1.79, 22.62, 22.74, -0.03, 0.1)
    if (fine) course(23.28, 23.36, 0.15)
    if (fine) for (let i = 0; i < 13; i++) { const s = (i - 6) * 0.31; box(brick, at, s - 0.06, s + 0.06, 23.17, 23.29, -0.03, 0.13) }
    // a strip of tiles under the gutter, the gutter
    const prof = (p: Part, q: P2[]) => { for (let i = 0; i + 1 < q.length; i++) { const [w, z] = q[i], [v, y] = q[i + 1]; poly(p, [at(-(APO + w) * T8, z, w), at((APO + w) * T8, z, w), at((APO + v) * T8, y, v), at(-(APO + v) * T8, y, v)], plus([0, 0, w - v], o, y - z)) } }
    if (fine) prof(tile, [[0.1, 23.34], [0.24, 23.34], [0.24, 23.4], [0.1, 23.54]]); prof(plaster, fine ? [[0, 23.5], [0.15, 23.5], [0.22, 23.55], [0.22, 23.66], [-0.2, 23.62]] : [[0, 23.45], [0.22, 23.52], [0.22, 23.66], [-0.2, 23.62]])
  }
  // corner corbels, stepping out from the shaft
  const tiers = fine ? 7 : 1
  for (let i = 0; i < 8; i++) for (let k = 0; k < tiers; k++) {
    const a = i * 45 * D, t = (k + 1) / tiers, z0 = 15.58 + (0.57 * k) / tiers, z1 = 15.58 + (0.57 * (k + 1)) / tiers
    const f = (z: number, ro = 5.3 + 0.52 * t, w = 0.09 + 0.5 * t): V3[] => ([[5.05, -w], [ro - w * T8, -w], [ro, 0], [ro - w * T8, w], [5.05, w]] as P2[]).map(([x, y]) => [Math.cos(a) * x - Math.sin(a) * y, Math.sin(a) * x + Math.cos(a) * y, z])
    body(brick, [fine ? f(z0) : f(z0, 5.32, 0.1), f(z1)], [true, false])
  }

  // ---- the tiled pyramid; its hips sag a little, steeper to the tip (corner radius over height, read along a hip of Horst's photo)
  const HIP: P2[] = fine ? [[23.62, 5.65], [24.57, 4.93], [25.52, 4.35], [26.95, 3.58], [28.79, 2.75], [30.25, 2.03], [31.72, 1.33], [32.7, 0.9], [33.85, 0.36]] : [[23.62, 5.65], [26.95, 3.6], [33.85, 0.36]]
  const Z0 = 23.62, Z1 = 33.85, rr = (z: number) => along(HIP, z), rows = fine ? 23 : 2, zr = (t: number) => (fine ? Z0 + (Z1 - Z0) * t : along([[0, Z0], [0.5, 26.95], [1, Z1]], t))
  for (let k = 0; k < rows; k++) {
    const a = zr(k / rows), b = zr((k + 1) / rows), e = fine ? 0.045 : 0, lo = ring(rr(a) + e, a, 8), hi = ring(rr(b), b, 8), un = ring(rr(a) - 0.01, a, 8)
    for (let i = 0; i < 8; i++) { const j = (i + 1) % 8, m = mid([lo[i], lo[j]]); poly(tile, [lo[i], lo[j], hi[j], hi[i]], [m[0], m[1], 3]); if (fine && k) poly(tile, [un[i], un[j], lo[j], lo[i]], [0, 0, -1]) }
  }
  poly(tile, ring(5.7, Z0, 8), [0, 0, -1])
  // hip tiles, one lapping the other
  const caps = fine ? 16 : 2
  for (let i = 0; i < 8; i++) for (let k = 0; k < caps; k++) {
    const a = i * 45 * D, y0 = zr(k / caps) + (k ? 0 : 0.02), y1 = zr(Math.min(1, (k + (fine ? 1.15 : 1)) / caps)), f = (z: number, w: number, h: number): V3[] => { const r = rr(Math.min(z, Z1)); return ([[r - 0.09, -w], [r + h * 0.7, -w * 0.62], [r + h, 0], [r + h * 0.7, w * 0.62], [r - 0.09, w]] as P2[]).map(([x, y]) => [Math.cos(a) * x - Math.sin(a) * y, Math.sin(a) * x + Math.cos(a) * y, Math.min(z, Z1)]) }
    const p0 = f(y0, 0.15, fine ? 0.19 : 0.16), p1 = f(y1, fine ? 0.11 : 0.15, fine ? 0.11 : 0.16), axis: V3 = [Math.cos(a) * (rr(y0) + rr(Math.min(y1, Z1))) * 0.48, Math.sin(a) * (rr(y0) + rr(Math.min(y1, Z1))) * 0.48, (y0 + y1) / 2 - 0.1]
    for (let i = 0; i < 4; i++) { const q = [p0[i], p0[i + 1], p1[i + 1], p1[i]]; poly(tile, q, sub(mid(q), axis)) }
    if (fine || !k) poly(tile, p0, [0, 0, -1])
  }
  // lead cap and finial
  const fn = fine ? 12 : 6; lathe(plaster, fine ? [[0.5, 33.72], [0.54, 33.8], [0.38, 34.1], [0.2, 34.42], [0.12, 34.7], [0.09, 35.02]] : [[0.54, 33.75], [0.2, 34.42], [0.09, 35.02]], fn)
  lathe(slate, fine ? [[0.07, 34.96], [0.16, 34.99], [0.16, 35.07], [0.11, 35.1], [0.11, 35.72]] : [[0.12, 34.98], [0.11, 35.72]], fn); lathe(plaster, [[0.1, 35.66], [0.16, 35.7], [0.07, 36.15], [0, 36.17]], fn)
  // on every slope a skylight and a snow rail, on one the two collectors
  for (const az of AXES) {
    const c = Math.cos(22.5 * D), deg = (90 - az) * D, nn: P2 = [Math.cos(deg), Math.sin(deg)]
    /** The slope about height zc, v along it from there. */
    const on = (zc: number, h: number): Place => { const t = Math.atan2((rr(zc - h) - rr(zc + h)) * c, 2 * h), r0 = ((rr(zc - h) + rr(zc + h)) / 2) * c; return (s, v, w) => { const r = r0 - v * Math.sin(t) + w * Math.cos(t); return [nn[0] * r - nn[1] * s, nn[1] * r + nn[0] * s, zc + v * Math.cos(t) + w * Math.sin(t)] } }
    let at = on(29.12, 0.3)
    const v0 = -0.31, q: P2[] = [[0.27, v0], [0.27, v0 + 0.62], [-0.27, v0 + 0.62], [-0.27, v0]], i = q.map(([s, v]): P2 => [s * 0.76, v0 + 0.31 + (v - v0 - 0.31) * 0.82])
    if (fine) { band(slate, at, q, i, -0.08, 0.15); poly(glass, i.map((e) => at(...e, 0.09)), sub(at(0, 0, 1), at(0, 0, 0))) } else block(slate, at, q, -0.08, 0.12)
    if (fine) {
      at = on(23.95, 0.3)
      const rod = (s0: number, s1: number, a: number, b: number, w0: number, w1: number) => body(slate, [[at(s0, a, w0), at(s1, a, w0), at(s1, a, w1), at(s0, a, w1)], [at(s0, b, w0), at(s1, b, w0), at(s1, b, w1), at(s0, b, w1)]])
      rod(-1.8, 1.8, 0, 0.03, 0.2, 0.23); rod(-1.8, 1.8, 0, 0.03, 0.1, 0.13); for (let k = 0; k < 5; k++) { const s = -1.74 + k * 0.87; rod(s - 0.015, s + 0.015, -0.01, 0.04, -0.08, 0.235) }
    }
    if (az === PANELS) at = on(24.95, 0.8)
    if (az === PANELS) for (const e of [-1, 1]) { const a = Math.min(e * 0.03, e * 1.28), b = Math.max(e * 0.03, e * 1.28), y0 = -0.93, y1 = 0.93; box(slate, at, a + 0.05, b - 0.05, y0 + 0.05, y1 - 0.05, -0.12, 0.12); if (fine) band(tile, at, [[a, y0], [b, y0], [b, y1], [a, y1]], [[a + 0.06, y0 + 0.06], [b - 0.06, y0 + 0.06], [b - 0.06, y1 - 0.06], [a + 0.06, y1 - 0.06]], -0.12, 0.18) }
  }
  // two downpipes: down the head beside its south-west and north-east corners, in to the shaft and to the ground
  for (const az of [PANELS, PANELS - 180]) {
    const at = flat(90 - az, 0), r = fine ? 0.065 : 0.08, k = fine ? 7 : 4, a45 = 22.5 * D, dir: P2 = [-Math.sin(a45 - 0.12), Math.cos(a45 - 0.12)], p = (q: number, z: number): V3 => at(dir[0] * q, z, dir[1] * q)
    const line: V3[] = [at(-1.98, 23.53, APO + 0.17), at(-1.98, 23.2, APO + 0.17), at(-1.98, 16.1, APO + 0.17), p(5.36, 15.35), p(5.44, 5.7), p(5.51, 5.5), p(5.53, -UP)]
    const rings = line.map((c, i) => { const d = sub(line[Math.min(i + 1, line.length - 1)], line[Math.max(i - 1, 0)]), l = len(d), t: V3 = [d[0] / l, d[1] / l, d[2] / l], x = cross(t, [t[1] || 0.1, -t[0] || 0.1, 0.01] as V3), u = plus([0, 0, 0], x, 1 / len(x)), y = cross(t, u); return Array.from({ length: k }, (_, j) => plus(plus(c, u, r * Math.cos((2 * Math.PI * j) / k)), y, r * Math.sin((2 * Math.PI * j) / k))) })
    body(plaster, rings, [false, false])
    for (const z of fine ? [2.5, 5.2, 8.1, 10.6, 13.2] : []) lathePipe(p(z < SEAT ? 5.52 : 5.44 - (0.08 * (z - 5.7)) / 9.65, z))
    function lathePipe(c: V3) { const h = (z: number) => Array.from({ length: 8 }, (_, j): V3 => [c[0] + 0.09 * Math.cos((j * Math.PI) / 4), c[1] + 0.09 * Math.sin((j * Math.PI) / 4), c[2] + z]); body(plaster, [h(-0.04), h(0.04)]) }
  }

  for (const p of [brick, plaster, tile, slate, wood, glass]) for (let i = 1; i < p.pos.length; i += 3) p.pos[i] += UP
  return [
    { part: brick, material: finish('wasserturm-brick', 0x8a4a39, 0.95) as MaterialSpec },
    { part: plaster, material: finish('wasserturm-plaster', 0xe7d3a8, 0.95) as MaterialSpec },
    { part: tile, material: finish('wasserturm-tile', 0xb9583a, 0.9) as MaterialSpec },
    { part: slate, material: finish('wasserturm-slate', 0x59626b, 0.8) as MaterialSpec },
    { part: wood, material: finish('wasserturm-door', 0x6e4a32, 0.85) as MaterialSpec },
    { part: glass, material: finish('window', 0x46545f, 0.3) as MaterialSpec },
  ].filter((e) => e.part.triangles)
}

for (const fine of [false, true]) {
  const parts = tower(fine), cap = fine ? [40000, 1.5e6] : [5000, 245000]
  const tris = parts.reduce((t, p) => t + p.part.triangles, 0), bytes = writeGlb(ID, parts).length, add = closeUp(parts, roomFor(tris, cap[0], bytes, cap[1]))
  const o = writeGlb(ID, parts); writeFileSync(`models/${ID}${fine ? '.detail' : ''}.glb`, o)
  console.log(fine ? 'detail' : 'low', tris, '+', add, 'triangles', o.length, 'bytes', parts.map((p) => p.material.name + ' ' + p.part.triangles).join(', '))
}
