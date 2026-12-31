/**
 * Golden Gate (Zoloti vorota), Kyiv, Ukraine: the pavilion of 1982 over the
 * ruins of the 11th-century city gate. bun generators/kyiv-golden-gate.ts
 * writes models/kyiv-golden-gate.glb and .detail.glb (one frame, one
 * silhouette; the detail model adds logs, field stones, brick mouldings,
 * window lattices, rails, kerbs and posts).
 *
 * PLACE. OSM way/27830130 (ODbL, https://www.openstreetmap.org/way/27830130)
 * and its building parts: outline centroid 50.4488619 N 30.5133715 E, bearing
 * 18.45 (its walls run at 18.3 to 18.6). wikidata Q1427503.
 *
 * HEIGHTS are written above the sill of the south gate; y = 0 lies OFF below.
 * LIFT: OFF is 3.8 m because the real south sill stands about 2 m above the
 * north terrace on a mound with a long stair, and the map's terrain
 * (Mapterhorn) has no such mound: it draws the ground 1.3 to 1.6 m above
 * y = 0 on the north and 0.3 to 1.5 m on the south. So the stair, the
 * terrace edge and a grass bank down to the drawn ground are part of the
 * model, and all walls run down to y = 0.
 *
 * MEASURED FROM PHOTOS (a joint camera fit of three licensed photos to the OSM
 * plan, most points within 0.2 m; the south-west foot and the outer deck edges
 * within about 0.6 m): north terrace -2.0; decks 3.71, 6.13, 8.84, 11.9 (OSM:
 * 6, 8, 10, 13 m above the north side, which agrees); fore-gate merlons 8.42;
 * tower merlons 13.96; church cornice 17.84, eaves 18.8 to 21.0; dome 26.7;
 * cross 28.8; north arch 6.8 m wide, crown 5.82; windows, doors, galleries.
 * PUBLISHED (uk.wikipedia, https://uk.wikipedia.org/wiki/Золоті_ворота_(Київ)):
 * opened May 1982, restored 2007, mosaic of the Mother of God over the arch
 * 2016; tower 10.5 m wide and 13.36 m high; authors Lopushynska, Kholostenko
 * and Vysotskyi. The measured height to the merlons is 15.96 m above the north
 * terrace, 13.96 m above the south sill; the latter is nearer the figure.
 * ESTIMATED: the east side's upper windows and doors (trees; taken as the
 * west side mirrored), the interior sides of the parapets, the west brackets,
 * the place of each field stone, thicknesses, the bank's shape.
 *
 * STATE. The passage is closed: iron-studded double doors under a grille on
 * the south, a lowered portcullis 2.2 m inside the north arch, the museum with
 * the ruins between them. Light-grey concrete frames on the east slope are
 * shown; people, signs, crowd barriers and chains are left out.
 *
 * PHOTOS that shaped it (Wikimedia Commons, https://commons.wikimedia.org/wiki/File:<title>):
 *   Башта Золотих Воріт.jpg; Золоті Ворота у Києві.jpg - Володимир Байдуков, CC BY-SA 4.0, 2023
 *   Kyiv - Golden gate view.jpg; Kyiv - Golden gate wall.jpg - Віктор Полянко, CC BY-SA 4.0, 2025
 *   Золоті ворота м. Київ 01.jpg; ... 03.jpg - Valchuk Taisiia, CC BY-SA 4.0, 2025
 *   Золотоворітський сквер. Вид на Золоті ворота.jpg - Віолета Зайдліна, CC BY 4.0, 2025
 *   Золоті ворота film.jpg - Hrybiuk, CC BY-SA 4.0, 2024
 *   Золоті ворота Київ 21.jpg - ViktoriaLi, CC BY-SA 4.0, 2022
 *   Golden Gate Kiev 2018 G1.jpg; Golden Gate Kiev top 2018 G1.jpg - George Chernilevsky, public domain, 2018
 *   Золоті ворота вхід центр.jpg; Золоті Ворота Вигляд Збоку 2.jpg - Ольжич Мушинський, CC BY-SA 4.0, 2018
 *   Київ Золоті Ворота 01.jpg - Kon v ant, CC BY-SA 4.0, 2019
 *   Zolotovoritskyi Square (2019-12-15) 01.jpg; Golden Gate, Kyiv (2019-12-15) 02.jpg - Oleh Kushch, CC BY-SA 4.0
 *   Golden Gate (Kiev) 20190505-2.jpg - Suicasmo, CC BY-SA 4.0
 *   80-391-0169 Volodymyrska 40 A 2.jpg - Wadco2, CC BY-SA 4.0
 *   Золоті ворота - вечірнє підсвічування.jpg - Alexey laa, CC BY-SA 4.0, 2021 (night)
 * Look-only: none used.
 *
 * GOLD: the dome, its eight gables and the cross are bare shiny gold leaf
 * (Байдуков 2023, close from the north-west). Nothing else is metal.
 * NIGHT (Alexey laa 2021): floodlit brick and log fronts, the six arched
 * windows and the icon niche of the tower lit; the windows in the timber stay
 * dark, so their panes are dark-iron (gate-metal in the low model), not
 * window. Of the church that photo shows two windows of one side, both lit; its
 * other windows and those of the drum are taken as lit too. Not matched: the
 * strips under the decks and on the merlons are not drawn as lines.
 */
import { writeFileSync } from 'node:fs'
import { Part, writeGlb, type MaterialSpec, type V3 } from './mesh'
import { finish } from './palette'
import { Face, TAU, arch, flat, shaded, turn, turned, type Rect, type XY } from './closer-kit'
import { closeUp, roomFor } from './close-backs'

export const ID = 'kyiv-golden-gate'
export const BEARING = 18.45
/** Heights below are metres above the sill of the south gate; the model's y = 0 lies OFF below it. */
const OFF = 3.8, FOOT = -OFF, NG = -2

const W = 5.25, YN = 11.1, YS = -10.33, YF = -14.5 // the brick tower and its fore-gate
const X1 = 11.9, YT = -6 // the timber cribs: outer side, south face
const TIERS: XY[] = [[11.1, 3.71], [8.28, 6.13], [4.83, 8.84], [3.42, 11.9]] // north face, deck
const SL = 7.3 // the rampart's slope at the cribs' south face
const slopeZ = (y: number) => (SL * (y - YF)) / (YT - YF)
const FLOOR = 11.9, SHELF = 17.84, OV = 0.42

/** The map's ground (Mapterhorn) in the model's frame, above y = 0, on a 4 m lattice from -28. */
const DEM = `3.9 3.6 3.4 3.4 3.5 3.7 3.9 4.1 4.3 4.3 4.1 3.8 3.4 2.8 2.0|3.5 3.3 3.1 3.1 3.2 3.3 3.5 3.7 3.9 3.9 3.8 3.5 3.0 2.4 1.7|3.2 3.0 2.8 2.8 2.9 3.0 3.2 3.3 3.5 3.5 3.4 3.1 2.7 2.1 1.4|2.9 2.8 2.6 2.6 2.6 2.7 2.9 3.0 3.1 3.1 2.9 2.7 2.3 1.8 1.2|2.7 2.6 2.5 2.4 2.4 2.5 2.6 2.7 2.7 2.7 2.5 2.3 2.0 1.5 0.9|2.5 2.4 2.3 2.2 2.2 2.3 2.4 2.5 2.5 2.4 2.2 2.0 1.6 1.2 0.6|2.4 2.2 2.1 2.1 2.1 2.2 2.2 2.3 2.2 2.1 1.9 1.7 1.3 0.9 0.4|2.3 2.2 2.1 2.1 2.1 2.1 2.1 2.1 2.1 1.9 1.7 1.5 1.1 0.7 0.2|2.4 2.3 2.2 2.1 2.1 2.0 2.0 2.0 1.9 1.8 1.6 1.3 1.0 0.6 0.0|2.5 2.4 2.3 2.3 2.2 2.1 2.1 2.0 1.9 1.7 1.5 1.2 0.9 0.5 0.0|2.7 2.7 2.6 2.5 2.4 2.3 2.1 2.0 1.8 1.6 1.4 1.2 0.9 0.5 0.0|3.0 3.0 2.9 2.8 2.7 2.5 2.3 2.1 1.9 1.7 1.5 1.3 1.0 0.6 0.2|3.3 3.3 3.2 3.1 3.0 2.8 2.6 2.3 2.1 1.8 1.6 1.4 1.1 0.8 0.4|3.6 3.7 3.6 3.5 3.3 3.1 2.8 2.6 2.3 2.1 1.8 1.6 1.3 1.0 0.6|4.0 4.0 3.9 3.8 3.6 3.3 3.1 2.8 2.6 2.3 2.1 1.8 1.5 1.2 0.9`
  .split('|').map((r) => r.split(' ').map(Number))
const SINK = 0.85 // y = 0 above the table's zero, as tools/terrain.ts check places the model
const ground = (x: number, y: number) => {
  const c = Math.min(13.99, Math.max(0, (x + 28) / 4)), r = Math.min(13.99, Math.max(0, (28 - y) / 4)), i = Math.floor(c), j = Math.floor(r), f = c - i, g = r - j
  return (DEM[j][i] * (1 - f) + DEM[j][i + 1] * f) * (1 - g) + (DEM[j + 1][i] * (1 - f) + DEM[j + 1][i + 1] * f) * g - SINK - OFF
}

type Box = { top?: boolean; bottom?: boolean; n?: boolean; s?: boolean; e?: boolean; w?: boolean }
function box(p: Part, x0: number, y0: number, x1: number, y1: number, z0: number, z1: number, o: Box = {}) {
  const { top = true, bottom = false, n = true, s = true, e = true, w = true } = o
  if (s) flat(p, [x0, y0, z0], [x1, y0, z0], [x1, y0, z1], [x0, y0, z1], [0, -1, 0])
  if (n) flat(p, [x0, y1, z0], [x1, y1, z0], [x1, y1, z1], [x0, y1, z1], [0, 1, 0])
  if (e) flat(p, [x1, y0, z0], [x1, y1, z0], [x1, y1, z1], [x1, y0, z1], [1, 0, 0])
  if (w) flat(p, [x0, y0, z0], [x0, y1, z0], [x0, y1, z1], [x0, y0, z1], [-1, 0, 0])
  if (top) flat(p, [x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1], [0, 0, 1])
  if (bottom) flat(p, [x0, y0, z0], [x1, y0, z0], [x1, y1, z0], [x0, y1, z0], [0, 0, -1])
}
/** A convex (y, z) outline drawn out along x, closed at both ends. */
function prismX(p: Part, poly: XY[], x0: number, x1: number, skip: number[] = []) {
  let a = 0
  poly.forEach((q, i) => { const r = poly[(i + 1) % poly.length]; a += q[0] * r[1] - r[0] * q[1] })
  if (a < 0) poly = [...poly].reverse()
  poly.forEach((q, i) => {
    if (skip.includes(i)) return
    const r = poly[(i + 1) % poly.length], l = Math.hypot(r[0] - q[0], r[1] - q[1])
    if (l > 1e-6) flat(p, [x0, ...q], [x1, ...q], [x1, ...r], [x0, ...r], [0, (r[1] - q[1]) / l, -(r[0] - q[0]) / l])
  })
  for (let i = 1; i + 1 < poly.length; i++) for (const [x, n] of [[x0, -1], [x1, 1]])
    p.tri([x, ...poly[0]], [x, ...poly[i]], [x, ...poly[i + 1]], undefined, undefined, undefined, [[n, 0, 0], [n, 0, 0], [n, 0, 0]])
}
/** A square bar between two points. */
function bar(p: Part, a: V3, b: V3, w: number, caps = false) {
  const d = [0, 1, 2].map((k) => b[k] - a[k]), l = Math.hypot(...d), t = d.map((v) => v / l)
  const h = Math.abs(t[2]) > 0.95 ? [1, 0, 0] : [0, 0, 1]
  let u = [t[1] * h[2] - t[2] * h[1], t[2] * h[0] - t[0] * h[2], t[0] * h[1] - t[1] * h[0]]; const ul = Math.hypot(...u); u = u.map((v) => v / ul)
  const v = [u[1] * t[2] - u[2] * t[1], u[2] * t[0] - u[0] * t[2], u[0] * t[1] - u[1] * t[0]]
  const at = (q: V3, i: number, j: number): V3 => [0, 1, 2].map((k) => q[k] + (u[k] * i + v[k] * j) * w / 2) as V3
  for (const [i, j, n] of [[1, 0, u], [-1, 0, u.map((x) => -x)], [0, 1, v], [0, -1, v.map((x) => -x)]] as [number, number, number[]][]) {
    const c = i ? [[i, -1], [i, 1]] : [[-1, j], [1, j]]
    flat(p, at(a, c[0][0], c[0][1]), at(a, c[1][0], c[1][1]), at(b, c[1][0], c[1][1]), at(b, c[0][0], c[0][1]), n as V3)
  }
  if (caps) for (const [q, s] of [[a, -1], [b, 1]] as [V3, number][]) flat(p, at(q, -1, -1), at(q, 1, -1), at(q, 1, 1), at(q, -1, 1), t.map((x) => x * s) as V3)
}
/** Copy a part mirrored east to west. */
function mirrored(from: Part, to: Part) {
  const q = from.pos, n = from.nrm
  for (let i = 0; i < q.length; i += 9) {
    const v = [0, 2, 1].map((k): V3 => [-q[i + k * 3], -q[i + k * 3 + 2], q[i + k * 3 + 1]]), m = [0, 2, 1].map((k): V3 => [-n[i + k * 3], -n[i + k * 3 + 2], n[i + k * 3 + 1]])
    to.tri(v[0], v[1], v[2], undefined, undefined, undefined, m)
  }
}
/** A raised round moulding over an arch: front, outer and inner edges, and its two feet. */
function archivolt(p: Part, f: Face, s: number, spring: number, r0: number, r1: number, d0: number, d1: number, n: number, drop = 0) {
  const at = (r: number, i: number, d: number) => { const a = (Math.PI * i) / n; return f.at(s + r * Math.cos(a), spring + r * Math.sin(a), d) }
  const t = f.along
  for (let i = 0; i < n; i++) {
    const N = (j: number, k: number): V3 => { const a = (Math.PI * j) / n; return [t[0] * Math.cos(a) * k, t[1] * Math.cos(a) * k, Math.sin(a) * k] }
    flat(p, at(r0, i, d1), at(r1, i, d1), at(r1, i + 1, d1), at(r0, i + 1, d1), f.n)
    shaded(p, [at(r1, i, d0), at(r1, i + 1, d0), at(r1, i + 1, d1), at(r1, i, d1)], [N(i, 1), N(i + 1, 1), N(i + 1, 1), N(i, 1)])
    shaded(p, [at(r0, i, d0), at(r0, i + 1, d0), at(r0, i + 1, d1), at(r0, i, d1)], [N(i, -1), N(i + 1, -1), N(i + 1, -1), N(i, -1)])
  }
  for (const e of [-1, 1]) {
    const lo = s + e * r0, hi = s + e * r1, r: Rect = { s0: Math.min(lo, hi), s1: Math.max(lo, hi), z0: spring - drop, z1: spring }
    if (drop) f.block(p, r, d0, d1, { ends: true, top: false, under: true })
    else flat(p, f.at(r.s0, spring, d0), f.at(r.s1, spring, d0), f.at(r.s1, spring, d1), f.at(r.s0, spring, d1), [0, 0, -1])
  }
}

export function build(hi: boolean) {
  const brick = new Part(), timber = new Part(), roof = new Part(), gold = new Part(), grass = new Part(), glass = new Part()
  // the detail model's own finishes; the low one shares its six
  const own = (p: Part) => (hi ? new Part() : p)
  const iron = own(roof), stone = own(brick), granite = own(brick), rail = own(timber), shingle = own(timber), pale = own(brick), grille = hi ? new Part() : timber, concrete = own(brick)
    let seed = 11; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647

  type Hole = { s: number; w: number; z0: number; top: number; depth: number; pane: Part | null; flat?: boolean }
  const rectOf = (h: Hole): Rect => ({ s0: h.s - h.w / 2, s1: h.s + h.w / 2, z0: h.z0, z1: h.top })
  /** A wall with round-headed openings, each with its reveal and what closes it. */
  function wall(f: Face, p: Part, area: Rect, holes: Hole[]) {
    // storey by storey, so that one row's openings do not cut up the next
    const R = holes.map(rectOf).sort((a, b) => a.z0 - b.z0), rows: { z1: number; r: Rect[] }[] = []
    for (const q of R) { const l = rows[rows.length - 1]; if (l && q.z0 < l.z1 - 1e-6) { l.z1 = Math.max(l.z1, q.z1); l.r.push(q) } else rows.push({ z1: q.z1, r: [q] }) }
    let z0 = area.z0
    for (const l of rows) { const z1 = Math.min(l.z1, area.z1); f.wall(p, { ...area, z0, z1 }, l.r); z0 = z1 }
    if (z0 < area.z1 - 1e-6) f.wall(p, { ...area, z0, z1: area.z1 })
    for (const h of holes) {
      if (h.flat) f.opening(p, h.pane, rectOf(h), h.depth)
      else arch(f, p, h.pane, rectOf(h), 0, h.depth, hi ? (h.w > 3 ? 16 : 7) : h.w > 3 ? 7 : 3)
    }
  }
  /** The windows' iron grille of rings. */
  function rings(f: Face, h: Hole, d: number) {
    if (!hi) return
    const r = h.w / 4, n = Math.floor((h.top - h.w / 2 - h.z0) / (2 * r) + 0.3)
    for (let i = 0; i <= n; i++) for (const e of [-1, 1]) {
      const c = h.s + e * r, z = h.z0 + r + i * 2 * r
      if (z + r * 0.7 > h.top - h.w / 2 + Math.sqrt(Math.max(0, (h.w / 2) ** 2 - (r * 1.4) ** 2)) && i === n) continue
      for (let k = 0; k < 5; k++) {
        const q = (j: number, R: number, dd: number) => f.at(c + R * Math.cos(0.3 + (j * TAU) / 5), z + R * Math.sin(0.3 + (j * TAU) / 5), dd)
        flat(iron, q(k, r * 0.68, d), q(k, r, d), q(k + 1, r, d), q(k + 1, r * 0.68, d), f.n)
      }
    }
  }
  /** Rows of dark field stones standing a little out of the brick. */
  function stones(f: Face, z: number, s0: number, s1: number, holes: Rect[], size = 0.17, gap = 0.62) {
    size *= 0.95; gap *= 1.25
    if (!hi) return
    for (let s = s0 + gap / 2; s < s1 - 0.2; s += gap * (0.8 + 0.4 * rnd())) {
      const w = size * (0.75 + 0.6 * rnd()), h = size * (0.7 + 0.5 * rnd()), c = z + (rnd() - 0.5) * 0.24, a0 = rnd() * 6
      if (holes.some((q) => s + w + 0.12 > q.s0 && s - w - 0.12 < q.s1 && c + h + 0.12 > q.z0 && c - h - 0.12 < q.z1)) continue
      const o = Array.from({ length: 5 }, (_, k): XY => { const a = a0 + (k * TAU) / 5, r = 0.75 + 0.45 * rnd(); return [s + w * r * Math.cos(a), c + h * r * Math.sin(a)] })
      const t = f.along, top = f.at(s, c, 0.1)
      o.forEach((q, k) => { const r = o[(k + 1) % 5], g = Math.atan2((q[1] + r[1]) / 2 - c, (q[0] + r[0]) / 2 - s), N: V3 = [f.n[0] * 0.8 + t[0] * Math.cos(g) * 0.6, f.n[1] * 0.8 + t[1] * Math.cos(g) * 0.6, Math.sin(g) * 0.6]; stone.tri(f.at(q[0], q[1], -0.015), f.at(r[0], r[1], -0.015), top, undefined, undefined, undefined, [N, N, N]) })
    }
  }
  /** The Greek key in raised brick. */
  function meander(f: Face, s0: number, s1: number, z: number, d = 0, holes: Rect[] = []) {
    if (!hi) return
    const n = Math.max(1, Math.round((s1 - s0) / 1.4)), u = (s1 - s0) / n, t = 0.1
    for (let i = 0; i < n; i++) {
      const a = s0 + i * u + 0.06
      if (holes.some((h) => a + u > h.s0 && a < h.s1 && z + 0.5 > h.z0 && z < h.z1)) continue
      for (const [x0, x1, y0, y1] of [[0, u * 0.62, 0.36, 0.46], [u * 0.62 - t, u * 0.62, 0.12, 0.36], [u * 0.76, u * 0.76 + t, 0, 0.46]])
        f.block(pale, { s0: a + x0, s1: a + x1, z0: z + y0, z1: z + y1 }, d, d + 0.07, { ends: true, top: true, under: false })
    }
  }
  const coping = (x0: number, y0: number, x1: number, y1: number, z: number) => hi ? box(roof, x0 - 0.08, y0 - 0.08, x1 + 0.08, y1 + 0.08, z, z + 0.12, { bottom: true }) : box(roof, x0, y0, x1, y1, z, z + 0.12, { n: false, s: false, e: false, w: false })

  // ===== The brick gate tower ================================================
  const fN = new Face([W, YN], [-W, YN]), fS = new Face([-W, YS], [W, YS]), fF = new Face([-W, YF], [W, YF])
  const sN = (x: number) => W - x, sS = (x: number) => x + W
  const T = 0.9 // parapet thickness
  // north front: the passage, the icon's niche, six windows
  const gate: Hole = { s: sN(0), w: 6.8, z0: NG, top: 5.82, depth: 2.2, pane: iron }
  const nHoles: Hole[] = [gate, { s: sN(0), w: 1.85, z0: 7.08, top: 8.72, depth: 0.14, pane: glass },
    ...[-3.85, -2.31, -0.77, 0.77, 2.31, 3.85].map((x): Hole => ({ s: sN(x), w: 0.92, z0: 9.9, top: 11.07, depth: 0.24, pane: glass }))]
  wall(fN, brick, { s0: 0, s1: 2 * W, z0: FOOT, z1: 12.95 }, nHoles)
  archivolt(brick, fN, gate.s, 2.42, 3.4, 3.95, 0, 0.18, hi ? 20 : 10)
  if (hi) archivolt(pale, fN, gate.s, 2.42, 3.95, 4.08, 0, 0.26, 20)
  const nr = nHoles.map(rectOf); nr[0] = { ...nr[0], s0: nr[0].s0 - 0.7, s1: nr[0].s1 + 0.7, z1: 6.5 }
  if (hi) for (const h of nHoles.slice(1)) fN.block(roof, { s0: h.s - h.w / 2 - 0.06, s1: h.s + h.w / 2 + 0.06, z0: h.z0 - 0.1, z1: h.z0 }, 0, 0.12)
  for (const e of [-1, 1]) {
    const a = sN(e * 3.4), b = sN(e * 5.25)
    fN.block(brick, { s0: Math.min(a, b), s1: Math.max(a, b), z0: FOOT, z1: NG + 0.55 }, 0, 0.28, { ends: true, top: true, under: false })
    for (const z of [-0.95, -0.3, 0.4, 1.15, 1.95, 2.9]) stones(fN, z, Math.min(a, b) + (e < 0 ? 0.6 : 0), Math.max(a, b) - (e > 0 ? 0.6 : 0), [], 0.18, 0.55)
  }
  for (const [z, g] of [[12.3, 0.55], [8.65, 0.6], [6.85, 0.6], [6.15, 0.8], [4.6, 0.7]]) stones(fN, z, 0.2, 10.3, nr, 0.14, g)
  meander(fN, 0.3, 10.2, 9.05, 0, nr)
  // the portcullis: a grid of iron-bound timbers
  {
    const zAt = (x: number) => 2.42 + Math.sqrt(Math.max(0, 3.4 ** 2 - x * x)), d0 = -2.2, d1 = -1.95, g = hi ? 0.6 : 1.7
    for (let x = -3.3 + g / 2; x < 3.3; x += g) fN.block(rail, { s0: sN(x) - 0.1, s1: sN(x) + 0.1, z0: NG, z1: zAt(x) - 0.05 }, d0, d1, { ends: true, top: false, under: false })
    for (let z = NG + 0.35; z < 5.6; z += g) {
      const hw = z < 2.42 ? 3.4 : Math.sqrt(3.4 ** 2 - (z - 2.42) ** 2)
      fN.block(rail, { s0: sN(hw), s1: sN(-hw), z0: z - 0.1, z1: z + 0.1 }, d0, d1 - 0.07, { ends: false, top: true, under: true })
    }
  }

  // upper south front, over the fore-gate's roof: six blind arches
  const sHoles = (hi ? [-3.5, -2.1, -0.7, 0.7, 2.1, 3.5] : []).map((x): Hole => ({ s: sS(x), w: 0.76, z0: 10.2, top: 11.6, depth: 0.22, pane: null }))
  wall(fS, brick, { s0: 0, s1: 2 * W, z0: 6.4, z1: 12.95 }, sHoles)
  for (const h of sHoles) { brickBack(fS, h) }
  function brickBack(f: Face, h: Hole) { const r = rectOf(h); flat(brick, f.at(r.s0, r.z0, -h.depth), f.at(r.s1, r.z0, -h.depth), f.at(r.s1, r.z1, -h.depth), f.at(r.s0, r.z1, -h.depth), f.n) }
  for (const z of [12.2, 9.85]) stones(fS, z, 0.2, 10.3, sHoles.map(rectOf), 0.12, 0.5)
  // the tower's flanks: north of the cribs' decks, and south beside the rampart
  const fE = new Face([W, YS], [W, YN]), fW = new Face([-W, YN], [-W, YS]), fFE = new Face([W, YF], [W, YS]), fFW = new Face([-W, YS], [-W, YF])
  for (const [f, y] of [[fE, (v: number) => v - YS], [fW, (v: number) => YN - v]] as [Face, (v: number) => number][]) {
    const N0 = Math.min(y(3.3), y(YN)), N1 = Math.max(y(3.3), y(YN)), S0 = Math.min(y(YS), y(-5.9)), S1 = Math.max(y(YS), y(-5.9))
    f.wall(brick, { s0: N0, s1: N1, z0: FOOT, z1: 12.95 })
    f.wall(brick, { s0: S0, s1: S1, z0: 0, z1: 12.95 })
    for (const [z, g] of [[12.3, 0.6], [8.0, 0.55], [6.6, 0.6], [5.4, 0.8]]) stones(f, z, N0 + 0.2, N1 - 0.2, [], 0.14, g)
    for (const z of [11.6, 9.6]) stones(f, z, Math.min(y(YS), y(-8.5)) + 0.1, Math.max(y(YS), y(-8.5)) - 0.1, [], 0.13, 0.5)
    meander(f, N0 + 0.3, N1 - 0.3, 9.05)
  }
  // ===== The fore-gate =======================================================
  const REC = 0.16 // the south portal stands in a shallow rectangular panel
  const inner: Rect = { s0: sS(-3.35), s1: sS(3.35), z0: 0, z1: 6.5 }
  fF.wall(brick, { s0: 0, s1: 2 * W, z0: FOOT, z1: 7.55 }, [inner])
  fF.opening(brick, null, inner, REC)
  const fR = new Face([-W, YF + REC], [W, YF + REC])
  const door: Hole = { s: sS(0), w: 4.4, z0: 0, top: 4.6, depth: 0.25, pane: null }, leaf: Hole = { s: sS(0), w: 3.9, z0: 0, top: 4.32, depth: 0.75, pane: iron }
  wall(fR, brick, inner, [door])
  const fD = new Face([-W, YF + REC + 0.25], [W, YF + REC + 0.25])
  wall(fD, brick, { s0: sS(-2.25), s1: sS(2.25), z0: 0, z1: 4.62 }, [leaf])
  {
    const d = -0.75, b = (s0: number, s1: number, z0: number, z1: number, o = 0.12) => fD.block(hi ? roof : timber, { s0, s1, z0, z1 }, d, d + o)
    b(leaf.s - 1.95, leaf.s + 1.95, 2.55, 2.8, 0.2)
    b(leaf.s - 0.1, leaf.s + 0.1, 0, 2.55)
    if (hi) {
      b(leaf.s - 0.1, leaf.s + 0.1, 2.8, 4.25)
      for (const e of [-1, 1]) {
        const c = leaf.s + e * 1.03
        b(c - 0.93, c - 0.68, 0.02, 2.55); b(c + 0.68, c + 0.9, 0.02, 2.55); b(c - 0.68, c + 0.68, 0.02, 0.3); b(c - 0.68, c + 0.68, 2.25, 2.55)
        for (let i = 1; i < 5; i++) b(c - 0.68 + i * 0.272 - 0.03, c - 0.68 + i * 0.272 + 0.03, 0.3, 2.25, 0.07)
        for (let i = 1; i < 7; i++) b(c - 0.68, c + 0.68, 0.3 + i * 0.28 - 0.03, 0.3 + i * 0.28 + 0.03, 0.07)
        for (let i = 1; i < 5; i++) { const u = i * 0.36, z = 2.37 + Math.sqrt(1.95 ** 2 - (u + 0.05) ** 2); b(leaf.s + e * u - 0.04, leaf.s + e * u + 0.04, 2.8, z, 0.07) }
        for (const z of [3.1, 3.45, 3.8]) { const w = Math.sqrt(1.95 ** 2 - (z + 0.05 - 2.37) ** 2); b(Math.min(leaf.s + e * 0.1, leaf.s + e * w), Math.max(leaf.s + e * 0.1, leaf.s + e * w), z - 0.04, z + 0.04, 0.07) }
      }
      archivolt(pale, fR, door.s, 2.4, 2.24, 2.6, 0, 0.07, 18)
      archivolt(pale, fR, door.s, 2.4, 3.02, 3.32, 0, 0.07, 18)
    }
  }
  const fr = [{ ...inner, s0: inner.s0 - 0.1, s1: inner.s1 + 0.1 }]
  for (const z of [0.7, 1.5, 2.3, 3.1, 4.0, 4.9]) stones(fF, z, 0.2, 10.3, fr, 0.17, 0.62)
  for (const z of [5.35]) stones(fR, z, sS(-1.9), sS(1.9), [], 0.15, 0.5)
  for (const f of [fFE, fFW]) {
    f.wall(brick, { s0: 0, s1: f.length, z0: FOOT, z1: 7.55 })
    for (const z of [1.2, 2.2, 3.3, 4.2, 5.4, 6.2]) stones(f, z, 0.25, f.length - 0.1, [], 0.19, 0.6)
  }
  // rainwater pipes off the fore-gate's and the tower's roofs
  for (const [f, s, z] of [[fFE, 3.75, 6.2], [fFW, 0.42, 6.2], [fW, 5.4, 11.7], [fE, 2 * 0 + YN - YS - 5.4, 11.7]] as [Face, number, number][]) if (hi) { f.block(iron, { s0: s - 0.07, s1: s + 0.07, z0: f === fFE || f === fFW ? 0 : 3.71, z1: z }, 0, 0.17, { ends: true, top: false, under: false }); f.block(iron, { s0: s - 0.15, s1: s + 0.15, z0: z, z1: z + 0.3 }, 0, 0.26) }
  for (const f of [fF, fFE, fFW, fN]) f.block(granite, { s0: 0.08, s1: f.length - 0.08, z0: FOOT, z1: f === fN ? NG - 0.03 : 0.02 }, 0, 0.1, { ends: true, top: true, under: false })

  // ===== Battlements =========================================================
  const row: XY[] = [[-W, -3.6], [-2.85, -2.0], [-1.28, -0.42], [0.42, 1.28], [2.0, 2.85], [3.6, W]]
  /** A parapet round three sides of a roof, its merlons, and the floor behind it. */
  function battlement(ys: number, ye: number, floor: number, z0: number, z1: number, sides: XY[]) {
    // ys: the outer front, ye: where the flanks end; both on the y axis
    const d = Math.sign(ye - ys), yi = ys + d * T, a = Math.min(ys, ye), b = Math.max(ys, ye), lo = Math.min(ys, yi), up = Math.max(ys, yi)
    flat(roof, [-W, a, floor], [W, a, floor], [W, b, floor], [-W, b, floor], [0, 0, 1])
    // backs and tops of the walls
    flat(brick, [-W + T, yi, floor], [W - T, yi, floor], [W - T, yi, z0], [-W + T, yi, z0], [0, d, 0])
    for (const e of [-1, 1]) {
      const x = e * (W - T), ya = d > 0 ? yi : a, yb = d > 0 ? b : yi
      flat(brick, [x, ya, floor], [x, yb, floor], [x, yb, z0], [x, ya, z0], [-e, 0, 0])
      flat(brick, [e * W, a, z0], [e * W, b, z0], [x, b, z0], [x, a, z0], [0, 0, 1])
      const end = d > 0 ? b : a
      flat(brick, [e * W, end, floor], [x, end, floor], [x, end, z0], [e * W, end, z0], [0, d, 0])
    }
    flat(brick, [-W + T, lo, z0], [W - T, lo, z0], [W - T, up, z0], [-W + T, up, z0], [0, 0, 1])
    for (const [x0, x1] of row) {
      const corner = Math.abs(x0) === W || Math.abs(x1) === W
      if (corner) continue
      box(brick, x0, lo, x1, up, z0, hi ? z1 - 0.12 : z1, { top: hi }); coping(x0, lo, x1, up, z1 - 0.12)
    }
    if (hi) for (let i = 0; i + 1 < row.length; i++) box(roof, row[i][1] - 0.02, lo - 0.06, row[i + 1][0] + 0.02, up + 0.06, z0 - 0.06, z0 + 0.07, { bottom: true })
    for (const e of [-1, 1]) {
      const x0 = e < 0 ? -W : 3.6, x1 = e < 0 ? -3.6 : W
      // corner merlons turn round the corner
      box(brick, x0, lo, x1, up, z0, hi ? z1 - 0.12 : z1, { top: hi }); coping(x0, lo, x1, up, z1 - 0.12)
      for (const [p, q] of sides) {
        const xa = e < 0 ? -W : W - T, xb = e < 0 ? -W + T : W
        const y0 = Math.min(p, q), y1 = Math.max(p, q), joins = Math.abs((d > 0 ? y0 : y1) - yi) < 0.01
        box(brick, xa, y0, xb, y1, z0, hi ? z1 - 0.12 : z1, { top: hi, s: !(joins && d > 0), n: !(joins && d < 0) })
        if (joins && hi) box(roof, xa - 0.08, d > 0 ? y0 + 0.08 : y0 - 0.08, xb + 0.08, d > 0 ? y1 + 0.08 : y1 - 0.08, z1 - 0.12, z1, { bottom: true, s: d < 0, n: d > 0 })
        else coping(xa, y0, xb, y1, z1 - 0.12)
      }
    }
  }
  battlement(YN, 3.1, FLOOR, 12.95, 13.96, [[YN - T, 9.63], [9.06, 7.88], [7.21, 6.31], [5.6, 4.6]])
  battlement(YS, -6.7, FLOOR, 12.95, 13.96, [[YS + T, -8.7]])
  battlement(YF, YS, 6.6, 7.55, 8.42, [[YF + T, -13.45], [-12.78, -11.72], [-11.0, YS]])

  // ===== The church over the gate ============================================
  const YC0 = -6.75, YC1 = 3.15, CY = -2.13, D = 0.25
  flat(roof, [-W, YC0, FLOOR], [W, YC0, FLOOR], [W, YC1, FLOOR], [-W, YC1, FLOOR], [0, 0, 1])
  type Arc = { c: number; r: number; z: number; e0: number; e1: number }
  const arcsX: Arc[] = [{ c: -3.565, r: 1.685, z: 18.64, e0: -W, e1: -1.88 }, { c: 0, r: 1.88, z: 19.09, e0: -1.88, e1: 1.88 }, { c: 3.565, r: 1.685, z: 18.64, e0: 1.88, e1: W }]
  const arcsY: Arc[] = [{ c: -5.185, r: 1.565, z: 18.8, e0: YC0, e1: -3.62 }, { c: -2.13, r: 1.55, z: 19.42, e0: -3.62, e1: -0.64 }, { c: 1.255, r: 1.895, z: 18.4, e0: -0.64, e1: YC1 }]
  /** The wavy eaves line of a front: a vault over each bay, a gutter between two, a sweep out to the corner. */
  const waves = (A: Arc[]) => (u: number) => {
    const lo = A[0].e0, hiE = A[2].e1
    let z = u > A[0].c && u < A[2].c ? 19.62 : 0
    for (const a of A) { const q = a.r ** 2 - (u - a.c) ** 2; if (q > 0 && (a === A[1] || (a === A[0] ? u < A[1].c : u > A[1].c))) z = Math.max(z, a.z + Math.sqrt(q)) }
    const past = u < A[0].c ? lo - u : u - hiE // how far beyond the corner
    if (past > -0.12) { const k = Math.min(1, (past + 0.12) / (OV + 0.12)); z = Math.max(z && past < -0.02 ? z : 0, 18.78 + 0.5 * (1 - k) ** 2) }
    return z
  }
  const px = waves(arcsX), py = waves(arcsY)
  const lines = (A: Arc[]) => {
    const u: number[] = []
    for (const a of A) for (let i = 0, n = hi ? 7 : 4; i <= n; i++) { const q = a.c - a.r * Math.cos((Math.PI * i) / n) * 0.9995; if (q > A[0].e0 - 0.1 && q < A[2].e1 + 0.1) u.push(q) }
    const e = [A[0].e0, A[2].e1]
    u.push(...[OV, ...(hi ? [0.2] : []), 0].flatMap((o) => [e[0] - o, e[1] + o]), ...(hi ? [e[0] + 0.12, e[1] - 0.12] : []))
    return u.sort((a, b) => a - b).filter((v, i, l) => i === 0 || v - l[i - 1] > (hi ? 0.06 : 0.03))
  }
  const ux = lines(arcsX), uy = lines(arcsY)
  const H = (x: number, y: number) => Math.max(px(x), py(y))
  {
    const raw = new Part()
    for (let i = 0; i + 1 < ux.length; i++) for (let j = 0; j + 1 < uy.length; j++) {
      const [a, b, c, d] = [[ux[i], uy[j]], [ux[i + 1], uy[j]], [ux[i + 1], uy[j + 1]], [ux[i], uy[j + 1]]].map(([x, y]): V3 => [x, y, H(x, y)])
      if ([a, b, c, d].every((v) => Math.hypot(v[0], v[1] - CY) < 1.95)) continue // under the drum
      // split along the crease
      if (Math.abs(a[2] - c[2]) > Math.abs(b[2] - d[2])) { raw.tri(a, b, d); raw.tri(b, c, d) } else { raw.tri(a, b, c); raw.tri(a, c, d) }
    }
    smooth(raw, roof, 42)
  }
  /** One front of the church: `f` its outer plane, `u(s)` the coordinate along it. */
  function front(f: Face, A: Arc[], line: number[], prof: (u: number) => number, u0: number, dir: 1 | -1, opts: { low: boolean[]; high: boolean[]; door?: boolean }) {
    const s = (u: number) => (dir > 0 ? u - u0 : u0 - u), L = f.length
    // the roof's edge: a lip and its underside
    const t = 0.13
    for (let i = 0; i + 1 < line.length; i++) {
      const a = line[i], b = line[i + 1], za = prof(a), zb = prof(b)
      flat(roof, f.at(s(a), za - t, OV), f.at(s(b), zb - t, OV), f.at(s(b), zb, OV), f.at(s(a), za, OV), f.n)
      const sl = (zb - za) / (b - a), m = Math.hypot(1, sl), al = f.along
      flat(roof, f.at(s(a), za - t, OV), f.at(s(b), zb - t, OV), f.at(s(b), zb - t, -0.02), f.at(s(a), za - t, -0.02), [al[0] * dir * sl / m, al[1] * dir * sl / m, -1 / m])
    }
    const us = line.filter((v) => v > A[0].e0 + 1e-3 && v < A[2].e1 - 1e-3); us.unshift(A[0].e0); us.push(A[2].e1)
    // the recessed ground of the wall with its windows
    const back = new Face([f.at(0, 0, -D)[0], f.at(0, 0, -D)[1]], [f.at(L, 0, -D)[0], f.at(L, 0, -D)[1]])
    const lower: Hole[] = [], upper: Hole[] = []
    A.forEach((a, i) => {
      const mid = i === 1, c = s((a.e0 + a.e1) / 2)
      const real = opts.low[i], up = opts.high[i]
      if (mid && opts.door) lower.push({ s: c, w: 1.05, z0: FLOOR + 0.08, top: 14.45, depth: 0.3, pane: iron, flat: true })
      else if (hi) lower.push({ s: c, w: 0.8, z0: 12.5, top: 13.95, depth: 0.14, pane: null })
      if (real || hi) lower.push(mid && !real ? { s: c, w: 0.78, z0: 15.72, top: 16.8, depth: 0.14, pane: null } : { s: c, w: 0.85, z0: 15.08, top: 16.68, depth: real ? 0.32 : 0.14, pane: real ? glass : null })
      if (up || hi) upper.push({ s: c, w: 0.8, z0: SHELF, top: mid ? 19.58 : 18.9, depth: up ? 0.32 : 0.14, pane: up ? glass : null })
    })
    wall(back, brick, { s0: 0, s1: L, z0: FLOOR, z1: SHELF }, lower)
    const cuts = [...us, ...upper.flatMap((h) => [h.s - h.w / 2, h.s + h.w / 2]).map((q) => (dir > 0 ? q + u0 : u0 - q))].sort((a, b) => a - b)
    for (let i = 0; i + 1 < cuts.length; i++) {
      const [a, b] = [cuts[i], cuts[i + 1]]; if (b - a < 1e-4) continue
      const m = s((a + b) / 2), h = upper.find((q) => Math.abs(m - q.s) < q.w / 2), z0 = h ? h.top : SHELF
      flat(brick, back.at(s(a), z0), back.at(s(b), z0), back.at(s(b), prof(b) - 0.1), back.at(s(a), prof(a) - 0.1), f.n)
    }
    for (const h of upper) arch(back, brick, h.pane, rectOf(h), 0, h.depth, hi ? 7 : 3)
    for (const h of [...lower, ...upper]) {
      if (!h.pane && !h.flat) brickBack(back, h)
      if (h.pane === glass) rings(back, h, -h.depth + 0.07)
      if (hi && !h.flat) archivolt(pale, back, h.s, h.top - h.w / 2, h.w / 2 + 0.02, h.w / 2 + 0.2, 0, 0.07, 6)
      if (hi && !h.flat) back.block(roof, { s0: h.s - h.w / 2 - 0.08, s1: h.s + h.w / 2 + 0.08, z0: h.z0 - 0.08, z1: h.z0 }, 0, 0.16)
    }
    if (opts.door && hi) archivolt(pale, back, s(CY), 14.6, 0.55, 0.78, 0, 0.09, 12)
    // the pilasters with their dark caps
    const P = 0.46
    for (const [a, b] of [[A[0].e0, A[0].e0 + 0.85], [A[1].e0 - P, A[1].e0 + P], [A[1].e1 - P, A[1].e1 + P], [A[2].e1 - 0.85, A[2].e1]]) {
      const r: Rect = { s0: Math.min(s(a), s(b)), s1: Math.max(s(a), s(b)), z0: FLOOR, z1: SHELF }
      f.block(brick, r, -D, 0, { ends: true, top: false, under: false })
      if (hi) f.block(roof, { s0: r.s0 - (r.s0 < 0.01 ? 0.09 : 0.06), s1: r.s1 + (r.s1 > L - 0.01 ? 0.09 : 0.06), z0: SHELF - 0.02, z1: SHELF + 0.09 }, -D, 0.09)
    }
    // the orders of the gables: the outer one level with the pilasters, a second one behind it
    for (const [grow, d0, d1] of hi ? [[0.44, -D, 0], [0.64, -D, -0.12]] : [[0.5, -D, 0]]) for (const a of A) {
      const r = Math.min(a.r, (a.e1 - a.e0) / 2) - grow, c = (a.e0 + a.e1) / 2, n = hi ? 8 : 4, spring = Math.max(a.z, SHELF + 0.4)
      const inU = Array.from({ length: n + 1 }, (_, i) => c - r * Math.cos((Math.PI * i) / n)), low = (u: number) => spring + Math.sqrt(Math.max(0, r * r - (u - c) ** 2))
      const grid = [...us.filter((u) => u > a.e0 + 0.12 && u < a.e1 - 0.12 && inU.every((v) => Math.abs(u - v) > 0.13)), a.e0, a.e1, ...inU].sort((x, y) => x - y)
      for (let i = 0; i + 1 < grid.length; i++) {
        const [x, y] = [grid[i], grid[i + 1]]; if (y - x < 1e-4) continue
        const inside = Math.abs((x + y) / 2 - c) < r
        flat(brick, f.at(s(x), inside ? low(x) : SHELF, d1), f.at(s(y), inside ? low(y) : SHELF, d1), f.at(s(y), prof(y) - 0.1, d1), f.at(s(x), prof(x) - 0.1, d1), f.n)
      }
      const al = f.along
      for (let i = 0; i < n; i++) {
        const [x, y] = [inU[i], inU[i + 1]], N = (u: number): V3 => { const q = (u - c) / r * dir; return [-al[0] * q, -al[1] * q, -Math.sqrt(Math.max(0, 1 - q * q))] }
        shaded(brick, [f.at(s(x), low(x), d0), f.at(s(y), low(y), d0), f.at(s(y), low(y), d1), f.at(s(x), low(x), d1)], [N(x), N(y), N(y), N(x)])
      }
      for (const e of [-1, 1]) flat(brick, f.at(s(c + e * r), SHELF, d0), f.at(s(c + e * r), spring, d0), f.at(s(c + e * r), spring, d1), f.at(s(c + e * r), SHELF, d1), [-al[0] * e * dir, -al[1] * e * dir, 0])
    }
    if (!hi) return
    const rs = [...lower, ...upper].map(rectOf).map((r) => ({ s0: r.s0 - 0.25, s1: r.s1 + 0.25, z0: r.z0 - 0.1, z1: r.z1 + 0.25 }))
    for (const a of A) {
      const e = [s(a.e0 + 0.55), s(a.e1 - 0.55)].sort((x, y) => x - y)
      meander(back, e[0], e[1], 17.08)
      for (const z of [16.0, 14.72]) stones(back, z, e[0] - 0.1, e[1] + 0.1, rs, 0.12, 0.42)
    }
    // rainwater pipes from the valleys
    for (const u of [A[1].e0, A[1].e1]) {
      const q = s(u)
      f.block(iron, { s0: q - 0.13, s1: q + 0.13, z0: 19.15, z1: 19.55 }, 0, OV + 0.05)
      f.block(iron, { s0: q - 0.055, s1: q + 0.055, z0: SHELF, z1: 19.15 }, 0, 0.16, { ends: true, top: false, under: false })
      f.block(iron, { s0: q - 0.055, s1: q + 0.055, z0: FLOOR, z1: SHELF }, 0, 0.16, { ends: true, top: false, under: false })
    }
  }
  front(new Face([W, YC1], [-W, YC1]), arcsX, ux, px, W, -1, { low: [true, true, true], high: [false, false, false] })
  front(new Face([-W, YC0], [W, YC0]), arcsX, ux, px, -W, 1, { low: [true, false, true], high: [false, true, false] })
  front(new Face([W, YC0], [W, YC1]), arcsY, uy, py, YC0, 1, { low: [true, false, true], high: [false, true, false], door: true })
  front(new Face([-W, YC1], [-W, YC0]), arcsY, uy, py, YC1, -1, { low: [true, false, true], high: [false, true, false], door: true })

  // ===== Drum, dome and cross ================================================
  {
    const c: XY = [0, CY], seg = hi ? 28 : 12, A = 1.8, Z0 = 21.73, ZE = 24.76
    turned(brick, c, [turn(2.05, 19.5, 1, 0), turn(2.05, Z0 - 0.06, 1, 0)], seg)
    turned(roof, c, [turn(2.05, Z0 - 0.08, 0, -1), turn(2.16, Z0 - 0.08, 0, -1)], seg)
    turned(roof, c, [turn(2.16, Z0 - 0.08, 1, 0), turn(2.16, Z0, 1, 0)], seg)
    turned(roof, c, [turn(2.16, Z0, 0, 1), turn(1.5, Z0, 0, 1)], seg)
    const R = A / Math.cos(Math.PI / 8), oct = Array.from({ length: 8 }, (_, i): XY => { const a = Math.PI / 8 + (i * Math.PI) / 4; return [R * Math.cos(a), CY + R * Math.sin(a)] })
    oct.forEach((a, i) => {
      const f = new Face(a, oct[(i + 1) % 8]), m = f.length / 2, h: Hole = { s: m, w: 0.62, z0: 22.2, top: 24.02, depth: 0.26, pane: glass }
      wall(f, brick, { s0: 0, s1: f.length, z0: Z0, z1: ZE }, [h]); rings(f, h, -0.18)
      if (hi) {
        archivolt(pale, f, m, h.top - 0.31, 0.33, 0.5, 0, 0.07, 6); f.block(roof, { s0: m - 0.42, s1: m + 0.42, z0: 22.1, z1: 22.2 }, 0, 0.12)
        meander(f, 0.22, f.length - 0.22, 24.22)
        turned(brick, a, [turn(0.15, Z0, 1, 0), turn(0.15, ZE - 0.1, 1, 0), turn(0.2, ZE - 0.02, 0.6, -0.8)], 8)
        stones(new Face([a[0] * 1.115, CY + (a[1] - CY) * 1.115], [oct[(i + 1) % 8][0] * 1.115, CY + (oct[(i + 1) % 8][1] - CY) * 1.115]), 21.42, 0, 1.66, [], 0.15, 0.42)
      }
      // a small gilt vault over every face, its brick front set back under it
      const r1 = m - 0.03, t = 0.09, n = hi ? 8 : 3, out = 0.24, inn = -0.95, al = f.along
      const q = (r: number, k: number, d: number) => f.at(m + r * Math.cos((Math.PI * k) / n), ZE + r * Math.sin((Math.PI * k) / n), d)
      const N = (k: number, e: number): V3 => { const w = (Math.PI * k) / n; return [al[0] * Math.cos(w) * e, al[1] * Math.cos(w) * e, Math.sin(w) * e] }
      for (let k = 0; k < n; k++) {
        shaded(gold, [q(r1, k, out), q(r1, k + 1, out), q(r1, k + 1, inn), q(r1, k, inn)], [N(k, 1), N(k + 1, 1), N(k + 1, 1), N(k, 1)])
        flat(gold, q(r1 - t, k, out), q(r1, k, out), q(r1, k + 1, out), q(r1 - t, k + 1, out), f.n)
        shaded(gold, [q(r1 - t, k, out), q(r1 - t, k + 1, out), q(r1 - t, k + 1, 0), q(r1 - t, k, 0)], [N(k, -1), N(k + 1, -1), N(k + 1, -1), N(k, -1)])
        brick.tri(f.at(m, ZE), q(r1 - 0.02, k, 0), q(r1 - 0.02, k + 1, 0), undefined, undefined, undefined, [f.n, f.n, f.n])
      }
      for (const e of [0, n]) flat(gold, q(r1 - t, e, 0), q(r1, e, 0), q(r1, e, out), q(r1 - t, e, out), [0, 0, -1])
      if (hi) archivolt(pale, f, m, ZE, 0.28, 0.44, 0, 0.07, 6)
    })
    // the dome springs behind the gables
    const zc = 25.0, r = 1.74, k = hi ? 9 : 4
    turned(gold, c, [turn(1.98, ZE - 0.02, 1, 0.6), turn(1.84, 24.93, 1, 0.3), ...Array.from({ length: k + 1 }, (_, i) => { const a = (Math.PI / 2) * (i / k); return turn(r * Math.cos(a), zc + r * Math.sin(a), Math.cos(a), Math.sin(a)) })], seg)
    flat(gold, [-1.2, CY - 1.2, ZE - 0.03], [1.2, CY - 1.2, ZE - 0.03], [1.2, CY + 1.2, ZE - 0.03], [-1.2, CY + 1.2, ZE - 0.03], [0, 0, -1])
    turned(roof, c, Array.from({ length: hi ? 6 : 3 }, (_, i) => { const a = (Math.PI / 2) * (i / (hi ? 5 : 2)); return turn(0.21 * Math.cos(a), 26.72 + 0.2 * Math.sin(a), Math.cos(a), Math.sin(a)) }), 10)
    // the cross, its arms running east and west, flared, over a crescent of vine
    const t = hi ? 0.055 : 0.08, plate = (o: XY[]) => {
      const y0 = CY - t, y1 = CY + t
      o.forEach((a, i) => { const b = o[(i + 1) % o.length], l = Math.hypot(b[0] - a[0], b[1] - a[1]); flat(gold, [a[0], y0, a[1]], [b[0], y0, b[1]], [b[0], y1, b[1]], [a[0], y1, a[1]], [(b[1] - a[1]) / l, 0, -(b[0] - a[0]) / l]) })
      for (let i = 1; i + 1 < o.length; i++) for (const [y, n] of [[y0, -1], [y1, 1]]) gold.tri([o[0][0], y, o[0][1]], [o[i][0], y, o[i][1]], [o[i + 1][0], y, o[i + 1][1]], undefined, undefined, undefined, [[0, n, 0], [0, n, 0], [0, n, 0]])
    }
    const w = hi ? 0.075 : 0.11
    plate([[-w, 26.85], [w, 26.85], [w, 28.55], [-w, 28.55]]); plate([[-w, 28.55], [w, 28.55], [0.22, 28.79], [-0.22, 28.79]])
    for (const e of [-1, 1]) {
      const m = (o: XY[]) => plate(e > 0 ? o : o.map(([x, z]): XY => [-x, z]).reverse())
      m([[w, 28.2 - w], [0.38, 28.2 - w], [0.38, 28.2 + w], [w, 28.2 + w]]); m([[0.38, 28.2 - w], [0.55, 27.98], [0.55, 28.42], [0.38, 28.2 + w]])
      if (hi) { m([[w, 27.2], [0.2, 27.28], [0.18, 27.4], [w, 27.32]]); m([[0.2, 27.28], [0.28, 27.45], [0.19, 27.5], [0.12, 27.38]]); m([[0.28, 27.45], [0.2, 27.9], [0.15, 27.88], [0.19, 27.5]]) }
    }
  }

  // ===== The timber cribs, ramparts and galleries (east side, then mirrored) ==
  const E = { t: new Part(), g: new Part(), gr: new Part(), w: new Part(), i: new Part(), r: new Part(), s: new Part() }
  const HC = 0.5 // one log
  /** A wall of logs; `ends(z)` gives its ends at a height. */
  function logs(p: Part, f: Face, z0: number, z1: number, ends: (z: number) => XY, soil = z0) {
    if (soil > z0) { const [s0, s1] = ends(z0); f.panel(p, { s0, s1, z0, z1: soil }, hi ? -0.1 : 0); z0 = soil } // plain where the ground covers it
    const n = hi ? Math.max(1, Math.round((z1 - z0) / HC)) : 1
    for (let k = 0; k < n; k++) {
      const a = z0 + ((z1 - z0) * k) / n, b = z0 + ((z1 - z0) * (k + 1)) / n, m = (a + b) / 2, q = (z: number, d: number): [V3, V3] => { const [s0, s1] = ends(z); return [f.at(s0, z, d), f.at(s1, z, d)] }
      if (!hi) { const [c, d] = q(a, 0), [e, g] = q(b, 0); flat(p, c, d, g, e, f.n); continue }
      const [c, d] = q(a, -0.1), [e, g] = q(m, 0), [h, i] = q(b, -0.1), t = 0.58, l = Math.hypot(1, t)
      flat(p, c, d, g, e, [f.n[0] / l, f.n[1] / l, -t / l]); flat(p, e, g, i, h, [f.n[0] / l, f.n[1] / l, t / l])
    }
  }
  /** The stack of log ends where two walls cross. */
  function stack(p: Part, f: Face, s: number, z0: number, z1: number, w = 0.36, out = 0.28) {
    if (z1 - z0 < 0.2 || (!hi && f.n[1] > 0.5 && z0 > FOOT)) return
    f.block(p, { s0: s - w / 2, s1: s + w / 2, z0, z1 }, -0.1, hi ? out - 0.07 : out, { ends: true, top: true, under: z0 > FOOT })
    if (!hi) return
    if (z0 === FOOT && f.n[0]) flat(p, f.at(s - w / 2, 3, -0.1), f.at(s + w / 2, 3, -0.1), f.at(s + w / 2, z1, -0.1), f.at(s - w / 2, z1, -0.1), [-f.n[0], -f.n[1], 0]) // its back, where it stands over a lower wall
    if (z0 === FOOT) z0 = f.n[1] > 0.5 || f.at(s, 0)[1] > 3 ? -2.7 : -1.2
    const n = Math.round((z1 - z0) / HC)
    for (let k = 0; k < n; k++) {
      const a = z0 + ((z1 - z0) * k) / n, b = z0 + ((z1 - z0) * (k + 1)) / n, m = (a + b) / 2, l = Math.hypot(1, 0.42), q = (z: number, d: number): [V3, V3] => [f.at(s - w / 2, z, d), f.at(s + w / 2, z, d)]
      const [c, d] = q(a, out - 0.07), [e, g] = q(m, out), [h, i] = q(b, out - 0.07)
      flat(p, c, d, g, e, [f.n[0] / l, f.n[1] / l, -0.42 / l]); flat(p, e, g, i, h, [f.n[0] / l, f.n[1] / l, 0.42 / l])
      for (const [u, v, w2, sg] of [[c, e, h, -1], [d, g, i, 1]] as [V3, V3, V3, number][]) { const N: V3 = [f.along[0] * sg, f.along[1] * sg, 0]; p.tri(u, v, w2, undefined, undefined, undefined, [N, N, N]) }
    }
  }
  /** A framed window or door: a raised frame with the pane set back inside it. */
  function framed(f: Face, s0: number, s1: number, z0: number, z1: number, pane: Part, sill = true) {
    if (!hi) { // one raised dark block
      f.block(E.i, { s0, s1, z0, z1 }, -0.1, 0.1, { ends: true, top: true, under: sill })
      return
    }
    const w = 0.12, d = 0.2
    f.glass(pane, { s0: s0 + w, s1: s1 - w, z0: z0 + (sill ? w : 0), z1: z1 - w }, 0.07)
    for (const r of [{ s0, s1: s0 + w, z0, z1 }, { s0: s1 - w, s1, z0, z1 }]) f.block(E.i, r, -0.1, d, { ends: true, top: true, under: true })
    f.block(E.i, { s0: s0 + w, s1: s1 - w, z0: z1 - w, z1 }, -0.1, d, { ends: false, top: true, under: true })
    if (sill) f.block(E.i, { s0: s0 + w, s1: s1 - w, z0, z1: z0 + w }, -0.1, d, { ends: false, top: true, under: true })
    if (hi && sill) for (let i = 1, n = Math.round((s1 - s0) / 0.45); i < n; i++) { const s = s0 + ((s1 - s0) * i) / n; f.block(E.i, { s0: s - 0.035, s1: s + 0.035, z0: z0 + w, z1: z1 - w }, 0.07, 0.14, { ends: true, top: false, under: false }) }
  }
  function railing(a: XY, b: XY, z: number, inward: XY) {
    const L = Math.hypot(b[0] - a[0], b[1] - a[1]), n = hi ? Math.max(1, Math.round(L / 2.1)) : 1, at = (k: number, h: number): V3 => [a[0] + ((b[0] - a[0]) * k) / n, a[1] + ((b[1] - a[1]) * k) / n, z + h]
    for (let k = 0; k <= n; k++) {
      bar(E.r, at(k, 0), at(k, 1.02), hi ? 0.13 : 0.16)
      if (hi) { const q = at(k, 0.75), g = at(k, 0.02); bar(E.r, q, [g[0] - inward[0] * 0.28, g[1] - inward[1] * 0.28, g[2]], 0.08) }
    }
    for (const h of hi ? [0.3, 0.6] : []) bar(E.r, at(0, h), at(n, h), 0.07)
    bar(E.r, at(0, 1.0), at(n, 1.0), hi ? 0.12 : 0.16, true)
  }
  {
    const p = E.t, GN = -3.0, GS = -7.36, LB = 8.9, LS = -8.36, GX = 14.6, GB = 11.72, all = (L: number) => (): XY => [0, L]
    // the four tiers, their decks and rails
    TIERS.forEach(([y, top], i) => {
      const from = i ? TIERS[i - 1][1] : FOOT, f = new Face([X1, y], [W, y]), s = (x: number) => X1 - x
      logs(p, f, from, top - 0.12, all(f.length), i ? from : -2.5)
      for (const x of hi ? [11.72, 8.3, 5.5] : [11.72]) stack(p, f, s(x), from, top - 0.12)
      const z = i ? from : NG
      const back = i < 3 ? TIERS[i + 1][0] : GN
      box(hi ? E.s : p, W, back - (i < 3 ? 0.2 : 0), X1 + 0.38, y + 0.38, top - 0.16, top, { bottom: true, w: false, s: false })
      if (hi) for (let x = W + 0.2; x < X1; x += 0.84) box(p, x, y + 0.02, x + 0.24, y + 0.33, top - 0.36, top - 0.16, { top: false, bottom: true, s: false })
      const yr = y + 0.24, xr = X1 + 0.26, x0 = i === 3 ? 7.5 : W + 0.12
      railing([xr, yr], [x0, yr], top, [0, 1]); railing([xr, yr], [xr, back + (i < 3 ? 0.35 : 0.3)], top, [1, 0])
      if (i < 3) {
        if (i) { framed(f, s(8.0), s(6.75), from, from + 2.05, E.i, false); framed(f, s(10.95), s(8.8), from + 0.75, from + 1.85, E.w) }
        else { framed(f, s(11.0), s(8.9), z + 2.75, z + 3.95, E.w); framed(f, s(7.0), s(5.75), z + 3.0, z + 4.05, E.w) }
      } else { framed(f, s(8.0), s(6.75), from, from + 2.05, E.i, false); framed(f, s(10.95), s(8.8), from + 0.75, from + 1.85, E.w) }
    })
    // the little balcony against the brick tower on the top deck
    prismX(p, [[3.4, 11.0], [4.7, 11.35], [4.95, 11.74], [3.4, 11.74]], W, 7.3)
    box(hi ? E.s : p, W, 3.7, 7.55, 5.15, 11.74, 11.9, { bottom: true, w: false })
    railing([7.42, 5.02], [W + 0.12, 5.02], 11.9, [0, 1]); railing([7.42, 5.02], [7.42, 3.7], 11.9, [1, 0])
    // outer flank
    const tops: [number, number, number][] = [[8.28, 11.1, 3.71], [4.83, 8.28, 6.13], [3.42, 4.83, 8.84], [YT, 3.42, 11.9]]
    for (const [a, b, z] of tops) { const f = new Face([X1, a], [X1, b]); logs(p, f, FOOT, z - 0.12, all(b - a), a < 0 ? -1.3 : -2.7); stack(p, f, b - a - 0.18, FOOT, z - 0.12) }
    const flank = new Face([X1, YF], [X1, YT])
    logs(p, flank, FOOT, 0, all(YT - YF), -0.4); logs(p, flank, 0, SL, (z) => [(z / SL) * (YT - YF), YT - YF])
    for (const y of hi ? [-6.25, -4.4, -2.6, 0.6] : [-6.25, -2.6]) stack(p, new Face([X1, YT - 1], [X1, 3.4]), y - YT + 1, FOOT, y < -6 ? 9.3 : y < -3 ? 9.3 : 11.75)
    for (const y of hi ? [-11.5, -9.0] : [-10]) stack(p, flank, y - YF, FOOT, slopeZ(y) - 0.3)
    // south face of the cribs over the slope
    const back = new Face([W, YT], [X1, YT]); logs(p, back, SL - 0.4, GB + 0.4, all(X1 - W)); if (hi) { stack(p, back, X1 - W - 0.2, SL - 0.3, GB); stack(p, back, 9.25 - W, SL - 0.3, GB) }
    // the lower bay hanging over the slope
    const LZ = 8.66, eave = (y: number) => 16.1 - 0.62 * Math.abs(y + 5.2)
    const lS = new Face([W, LS], [LB, LS]), lE = new Face([LB, LS], [LB, YT])
    { const g = (y: number) => eave(y) - 0.09; flat(p, [W + 0.08, LS, FLOOR], [W + 0.08, -6.3, FLOOR], [W + 0.08, -6.3, g(-6.3)], [W + 0.08, LS, g(LS)], [-1, 0, 0]) } // where it stands clear of the church
    logs(p, lS, LZ, eave(LS) - 0.1, all(LB - W)); logs(p, lE, LZ, eave(LS) - 0.1, all(YT - LS))
    p.tri([LB, LS, eave(LS) - 0.1], [LB, GS, eave(LS) - 0.1], [LB, GS, eave(GS) - 0.1], undefined, undefined, undefined, [[1, 0, 0], [1, 0, 0], [1, 0, 0]])
    p.quad([W, LS, LZ], [W, YT, LZ], [LB, YT, LZ], [LB, LS, LZ])
    for (const x of [W + 0.32, LB - 0.2]) stack(p, lS, x - W, LZ, eave(LS) - 0.15)
    for (const y of hi ? [LS + 0.2, YT - 0.2] : []) stack(p, lE, y - LS, LZ, 12)
    if (hi) lS.block(p, { s0: 0, s1: LB - W, z0: 11.85, z1: 12.05 }, -0.1, 0.2)
    for (let k = 0, K = hi ? 4 : 1; k < K; k++) { const y = LS + 0.5 + k * 0.5; box(p, LB - 0.34, y, LB, YT, LZ - 0.33 * (k + 1), LZ - 0.33 * k, { top: false, bottom: true, n: false }) }
    // the upper gallery running out over the flank
    const gS = new Face([LB, GS], [GX, GS]), gE = new Face([GX, GS], [GX, GN]), gN = new Face([GX, GN], [W, GN])
    const we = eave(GS) - 0.1, wn = eave(GN) - 0.1
    logs(p, gS, GB, we, all(GX - LB)); logs(p, gE, GB, we, all(GN - GS)); logs(p, gN, GB, wn, all(GX - W))
    flat(p, [LB, GS, GB], [GX, GS, GB], [GX, GN, GB], [LB, GN, GB], [0, 0, -1])
    // the gable end over the wall
    const gz = (y: number) => eave(y) - 0.12
    for (const [a, b] of [[GS, -5.2], [-5.2, GN]]) flat(p, [GX, a, we], [GX, b, we], [GX, b, gz(b)], [GX, a, gz(a)], [1, 0, 0])
    for (const x of hi ? [LB + 0.35, 11.75, GX - 0.2] : []) stack(p, gS, x - LB, GB - 0.3, we)
    for (const y of [GS + 0.2, GN - 0.2]) stack(p, gE, y - GS, GB - 0.3, we)
    for (const x of hi ? [GX - 0.2, 11.6, 8.2] : []) stack(p, gN, GX - x, x > X1 ? GB - 0.3 : 11.9, wn)
    if (hi) gS.block(p, { s0: 0, s1: GX - LB, z0: GB - 0.12, z1: GB + 0.12 }, -0.1, 0.16)
    // the big viewing window in the gable with its stepped log head, and those to the deck
    const view = (f: Face, c: number, w: number, z: number) => {
      f.glass(E.w, { s0: c - w / 2 + 0.1, s1: c + w / 2 - 0.1, z0: z, z1: z + 0.95 }, 0.07)
      f.block(E.i, { s0: c - w / 2, s1: c + w / 2, z0: z - 0.14, z1: z }, -0.1, 0.18); f.block(E.i, { s0: c - w / 2 + 0.45, s1: c + w / 2 - 0.45, z0: z + 0.95, z1: z + 1.16 }, -0.1, 0.24)
      for (const e of [-1, 1]) for (let i = 0; i < 3; i++) { const a = c + e * (w / 2 - i * 0.15), b = a - e * 0.32; f.block(p, { s0: Math.min(a, b), s1: Math.max(a, b), z0: z + 0.317 * i, z1: z + 0.317 * (i + 1) + (i === 2 ? 0.12 : 0) }, -0.1, 0.16) }
    }
    if (hi) { view(gE, 2.18, 2.5, 13.1); view(gN, GX - 13.2, 2.0, 13.0); view(gN, GX - 9.9, 2.4, 13.0) }
    else { framed(gE, 0.95, 3.4, 13.0, 14.1, E.w); framed(gN, GX - 14.1, GX - 12.3, 13.0, 14.1, E.w) }
    framed(gN, GX - 7.6, GX - 6.4, 11.9, 13.9, E.i, false)
    if (hi) for (const [f, l] of [[lS, [[0.9, 12.35], [2.6, 12.35], [1.8, 13.2], [0.9, 10.75], [2.6, 11.0], [1.8, 9.3]]], [gS, [[0.9, 12.15], [2.1, 12.15], [1.5, 13.4], [3.7, 12.15], [4.8, 12.15], [4.2, 13.4]]]] as [Face, XY[]][])
      for (const [s, z] of l) f.block(E.i, { s0: s - 0.32, s1: s + 0.32, z0: z - 0.09, z1: z + 0.09 }, -0.1, 0.07)
    // stepped log brackets under the overhang
    for (let k = 0, K = hi ? 7 : 3; k < K; k++) { const u = 2.42 / K, z = 9.3 + k * u, x = X1 + (2.66 / K) * (k + 1); for (const [a, b] of hi ? [[-6.0, -5.55], [-3.75, -3.3]] : [[-5.9, -3.4]]) box(p, X1 - 0.1, a, x, b, z, z + u, { top: false, bottom: true, w: false }) }
    if (hi) prismX2(p, [[X1 - 0.05, 9.5], [GX - 0.5, 11.72], [GX - 0.75, 11.72], [X1 - 0.05, 9.75]], -5.55, -3.75)
    // roofs: one ridge, the south slope lower over the bay next to the tower
    const RX = 15.4, sheet = (x0: number, x1: number, y: number) => {
      const s = Math.sign(y + 5.2), t = 0.17
      prismX(E.s, [[-5.2, 16.1], [y, eave(y)], [y, eave(y) - t], [-5.2, 16.1 - t]], x0, x1, [])
      if (hi) for (let k = 1; k < 9; k++) { const a = -5.2 + s * k * 0.36; if (s * (y - a) < 0.05) break; const l = Math.hypot(1, 0.62); const q = (yy: number, h: number): XY => [yy + (s * 0.62 * h) / l, eave(yy) + h / l]; prismX(E.s, [q(a - s * 0.3, 0.0), q(a, 0.0), q(a, 0.065)], x0 + 0.02, x1 - 0.02) }
    }
    sheet(W, RX, -2.5); if (hi) { sheet(W - 0.35, W + 0.12, -2.5); sheet(W - 0.35, W + 0.12, -6.4) } // the last two run up to the church, which stands back from the tower
    sheet(W, 9.3, -8.95); sheet(9.3, RX, -7.9)
    // the sodded slope with its granite kerbs
    flat(E.g, [W, YF, 0], [X1 - 0.5, YF, 0], [X1 - 0.5, YT, SL], [W, YT, SL], [0, -SL / Math.hypot(SL, 8.5), 8.5 / Math.hypot(SL, 8.5)])
    for (const [x0, x1, h] of hi ? [[X1 - 0.55, X1 + 0.12, 0.28], [W, W + 0.3, 0.14]] : [[X1 - 0.55, X1 + 0.12, 0.28]]) prismX(E.gr, [[YF, -0.05], [YF, h + 0.05], [YT, SL + h], [YT, SL - 0.12]], x0, x1)
    box(E.gr, W, YF, X1 + 0.12, YF + 0.3, FOOT, 0.3, { n: true })
  }
  /** As prismX, for an (x, z) outline drawn out along y. */
  function prismX2(p: Part, o: XY[], y0: number, y1: number) {
    const q = new Part(); prismX(q, o, 0, y1 - y0)
    for (let i = 0; i < q.pos.length; i += 9) {
      const v = [0, 1, 2].map((k): V3 => [-q.pos[i + k * 3 + 2], y0 + q.pos[i + k * 3], q.pos[i + k * 3 + 1]]), m = [0, 1, 2].map((k): V3 => [-q.nrm[i + k * 3 + 2], q.nrm[i + k * 3], q.nrm[i + k * 3 + 1]])
      p.tri(v[0], v[1], v[2], undefined, undefined, undefined, m)
    }
  }
  for (const [from, to] of [[E.t, timber], [E.g, grass], [E.gr, granite], [E.w, iron], [E.i, iron], [E.r, rail], [E.s, shingle]] as [Part, Part][]) {
    to.pos.push(...from.pos); to.nrm.push(...from.nrm); to.uv.push(...from.uv); mirrored(from, to)
  }
  // the doors at the foot of the two cribs differ: level in the west, up a stair in the east
  {
    const f = new Face([X1, YN], [-X1, YN]), s = (x: number) => X1 - x, q = E.i; q.pos = []; q.nrm = []; q.uv = []; E.w = new Part()
    framed(f, s(-5.76), s(-7.16), NG, NG + 2.15, E.i, false); framed(f, s(7.16), s(5.76), NG + 0.95, NG + 2.8, E.i, false)
    iron.pos.push(...q.pos); iron.nrm.push(...q.nrm); iron.uv.push(...q.uv)
    box(concrete, 5.22, YN + 0.06, 7.35, YN + 1.35, FOOT, NG + 0.95, { s: false })
    for (let k = 0; k < 5; k++) box(concrete, 7.35 + 0.32 * k, YN, 7.35 + 0.32 * (k + 1), YN + 1.35, FOOT, NG + 0.95 - 0.19 * (k + 1), { w: false })
    // the concrete frame left standing on the eastern slope
    const c = concrete
    box(c, W, -10.35, 7.0, -9.45, 5.3, 6.42, { bottom: true, w: false }); box(c, 6.12, -10.35, 7.0, -9.45, 3.3, 5.3, { top: false }); box(c, W, -9.05, 6.9, -8.25, 4.4, 7.0, { w: false })
  }

  // ===== The terrace, stair and bank in front ================================
  {
    const TY = -16.2, TX = 12.7, SX0 = -4.3, SX1 = 1.8, CH = 0.45
    box(granite, -TX, TY, TX, YF, FOOT, 0, { n: false })
    const bank = (crest: V3[], foot: XY[], cheek: number) => {
      const lo = foot.map(([x, y]): V3 => [x, y, ground(x, y) + 0.04]), mid = crest.map((c, i): V3 => [c[0] * 0.55 + lo[i][0] * 0.45, c[1] * 0.55 + lo[i][1] * 0.45, c[2] * 0.62 + lo[i][2] * 0.38]), raw = new Part()
      for (const [a, b] of [[crest, mid], [mid, lo]]) for (let i = 0; i + 1 < a.length; i++) { up(raw, a[i], b[i], b[i + 1]); up(raw, a[i], b[i + 1], a[i + 1]) }
      smooth(raw, grass, 50)
      for (let i = 0; i + 1 < lo.length; i++) grass.quad([lo[i][0], lo[i][1], FOOT], [lo[i + 1][0], lo[i + 1][1], FOOT], lo[i + 1], lo[i])
      for (const i of [cheek ? 0 : lo.length - 1]) { const g = [crest[i], mid[i], lo[i]]; for (let k = 0; k < 2; k++) if (Math.hypot(g[k][0] - g[k + 1][0], g[k][1] - g[k + 1][1]) > 0.05) { grass.quad([g[k][0], g[k][1], FOOT], [g[k + 1][0], g[k + 1][1], FOOT], g[k + 1], g[k]); grass.quad([g[k + 1][0], g[k + 1][1], FOOT], [g[k][0], g[k][1], FOOT], g[k], g[k + 1]) } }
    }
    const up = (p: Part, a: V3, b: V3, c: V3) => { const z = (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0]); if (Math.abs(z) < 1e-6) return; z > 0 ? p.tri(a, b, c) : p.tri(a, c, b) }
    const EY = -22.7
    // west to east along the front, in two halves beside the stair; each runs on along its flank
    bank([[SX1 + CH, TY, -0.04], [7, TY, -0.04], [TX, TY, -0.04], [X1 - 0.05, YF, -0.04], [X1 - 0.05, -11, -0.1], [X1 - 0.05, -5, -0.45], [X1 - 0.05, 1, -0.95], [X1 - 0.05, 6, -1.6], [X1 - 0.05, 10.8, ground(X1, 10.8) + 0.06]],
      [[SX1 + CH, EY], [8, EY], [13.6, -21.4], [15.6, -17.5], [15.7, -11], [15.7, -5], [15.4, 1], [14.4, 6], [12.6, 10.8]], 0)
    bank([[-X1 + 0.05, 10.8, ground(-X1, 10.8) + 0.06], [-X1 + 0.05, 6, -1.5], [-X1 + 0.05, 2, -0.6], [-X1 + 0.05, -5, -0.25], [-X1 + 0.05, -11, -0.15], [-X1 + 0.05, YF, -0.04], [-TX, TY, -0.04], [-9, TY, -0.04], [SX0 - CH, TY, -0.04]],
      [[-12.6, 10.8], [-14.2, 6], [-15.4, 2], [-15.6, -5], [-15.6, -11], [-15.5, -17.5], [-13.6, -21.4], [-9, EY], [SX0 - CH, EY]], 1)
    const N = hi ? 14 : 7, R = -(ground(-1.2, -22.4) - 0.02) / N, G = 6.3 / N
    for (let k = 0; k < N; k++) {
      const y = TY - k * G, z = -R * (k + 1)
      flat(granite, [SX0, y, z], [SX1, y, z], [SX1, y, z + R], [SX0, y, z + R], [0, -1, 0])
      flat(granite, [SX0, y - G, z], [SX1, y - G, z], [SX1, y, z], [SX0, y, z], [0, 0, 1])
    }
    const yb = TY - N * G, zb = -R * N
    flat(granite, [SX0, yb, FOOT], [SX1, yb, FOOT], [SX1, yb, zb], [SX0, yb, zb], [0, -1, 0])
    for (const x of [SX0 - CH, SX1]) prismX(granite, [[TY + 0.3, FOOT], [TY + 0.3, 0.36], [TY - 0.2, 0.36], [yb + 0.2, zb + R + 0.36], [yb - 0.15, zb + R + 0.36], [yb - 0.15, FOOT]], x, x + CH)
    if (hi) for (let x = -12.3; x < 12.5; x += 1.64) {
      if (x > SX0 - 0.7 && x < SX1 + 0.7) continue
      box(granite, x - 0.2, TY + 0.1, x + 0.2, TY + 0.5, 0, 0.28)
      turned(granite, [x, TY + 0.3], [turn(0.15, 0.28, 1, 0.1), turn(0.13, 0.9, 1, 0.1), turn(0.09, 1.0, 0.7, 0.7), turn(0, 1.04, 0, 1)], 8)
    }
  }
  /** Shade a part smooth where its faces turn by less than `deg`. */
  function smooth(from: Part, to: Part, deg: number) {
    const q = from.pos, key = (i: number) => [0, 1, 2].map((k) => Math.round(q[i + k] * 1000)).join(), sum = new Map<string, number[][]>(), cos = Math.cos((deg * Math.PI) / 180), F: { v: V3[]; n: V3; a: number }[] = []
    for (let i = 0; i < q.length; i += 9) {
      const v = [0, 3, 6].map((k): V3 => [q[i + k], -q[i + k + 2], q[i + k + 1]]), e = [0, 1, 2].map((k) => v[1][k] - v[0][k]), g = [0, 1, 2].map((k) => v[2][k] - v[0][k])
      const c = [e[1] * g[2] - e[2] * g[1], e[2] * g[0] - e[0] * g[2], e[0] * g[1] - e[1] * g[0]], a = Math.hypot(...c)
      if (a < 1e-9) continue
      const n = c.map((x) => x / a) as V3; F.push({ v, n, a })
      for (const k of [0, 3, 6]) { const s = key(i + k); (sum.get(s) ?? sum.set(s, []).get(s)!).push([...n, a]) }
    }
    for (const { v, n } of F) to.tri(v[0], v[1], v[2], undefined, undefined, undefined, v.map((p): V3 => {
      const s = [0, 0, 0]
      for (const m of sum.get([p[0], p[2], -p[1]].map((x) => Math.round(x * 1000)).join()) ?? [[...n, 1]]) if (m[0] * n[0] + m[1] * n[1] + m[2] * n[2] > cos) for (let k = 0; k < 3; k++) s[k] += m[k] * m[3]
      const l = Math.hypot(...s) || 1; return [s[0] / l, s[1] / l, s[2] / l]
    }))
  }
  
  for (const p of new Set([brick, timber, roof, gold, grass, glass, iron, stone, granite, rail, shingle, pale, grille, concrete])) for (let i = 1; i < p.pos.length; i += 3) p.pos[i] += OFF
  // Night: warm strips under the decks wash the cribs, cool ones light the
  // merlons, and the passage and its brick are lit from the ground.
  const wash = (p: V3, n: V3) => (n[2] > 0.6 ? 0.05 : p[2] - OFF < 6 ? 0.5 : p[2] - OFF < 13 ? 0.4 : 0.6)
  const m = (name: string, color: number, roughness = 0.88, metal = 0, lit = false) => {
    const f = finish(name, color, roughness, metal)
    return { name: f.name, color: f.color, roughness, ...(metal ? { metal } : {}), ...(lit ? { floodlight: wash } : {}) } as MaterialSpec
  }
  return [
    { part: brick, material: m('kyiv-brick', 0xbe7a60, 0.9, 0, true) },
    { part: timber, material: m('rampart-logs', 0x86643f, 0.9, 0, true) },
    { part: roof, material: m('gate-metal', 0x46504c, 0.7) },
    { part: gold, material: m('gold-leaf', 0xe3b04a, 0.25, 1) },
    { part: grass, material: m('grass', 0x7fa05c, 0.95) },
    { part: glass, material: { ...m('window', 0x2d3436, 0.35), panes: true } },
    ...(hi ? [
      { part: joined(iron, grille), material: m('dark-iron', 0x33302d, 0.75) },
      { part: concrete, material: m('concrete', 0xb4b2ab, 0.85) },
      { part: stone, material: m('field-stone', 0x77605a, 0.9) },
      { part: granite, material: m('kerb-granite', 0xb59a8c, 0.8) },
      { part: joined(rail, shingle), material: m('stained-timber', 0x54433a, 0.85) },
      { part: pale, material: m('raised-brick', 0xc8876c, 0.9, 0, true) },
    ] : []),
  ].filter((x) => x.part.triangles) as Array<{ part: Part; material: MaterialSpec }>
}
const joined = (a: Part, b: Part) => { a.pos.push(...b.pos); a.nrm.push(...b.nrm); a.uv.push(...b.uv); return a }

if (import.meta.main) {
  const extras = { landmark: 'Golden Gate', wikidata: 'Q1427503', bearing: BEARING, osm: 'way/27830130' }
  for (const hi of [false, true]) {
    const parts = build(hi), max = hi ? 1520000 : 250000, cap = hi ? 38500 : 6300, size = () => writeGlb('Golden Gate', parts, extras).length, tris = () => parts.reduce((n, p) => n + p.part.triangles, 0)
    const t0 = tris(), b0 = size(), added = process.env.OPEN ? 0 : closeUp(parts, roomFor(t0, cap, b0, max))
    const glb = writeGlb('Golden Gate', parts, extras), file = `${ID}${hi ? '.detail' : ''}.glb`
    writeFileSync(new URL(`../models/${file}`, import.meta.url), glb)
    console.log(file, tris(), 'triangles', (glb.length / 1000).toFixed(0), 'KB; before closing', t0, 'added', added)
    if (process.env.PARTS) for (const p of parts) console.log('  ', p.material.name, p.part.triangles)
  }
}
