/**
 * Rosenborg Castle (Rosenborg Slot), Copenhagen — procedural, CC0-1.0, no
 * textures. Writes the low model and the detail model.
 * bun generators/copenhagen-rosenborg.ts
 *
 * Christian IV's summer castle of 1606–1634, Dutch Renaissance: a long brick
 * block with sandstone bands and pedimented cross windows, curved gables at
 * both ends and on three dormers, a steep copper roof, one tall tower in the
 * middle of the south-west front (square, then octagonal, then three open
 * copper lanterns) and, on the north-east court front, two lower towers with
 * bell roofs either side of a domed stair turret.
 *
 * Map frame: x = model east, y = model north, z up, metres. Placed at bearing
 * 39.6°, across the outline's long walls (129.6°): +y is the court front,
 * facing north-east; −y faces the parade ground; +x is the end towards the
 * King's Garden bridge. Anchor 12.57742, 55.68569.
 *
 * Evidence
 * - OSM way/25524592 (outline) and its parts 383465247–383465286 and
 *   383510572–383510582: the plan of every part, eaves 13.8, ridge 20.4,
 *   the great tower's stages (25.4, 29.5, 38.2, 41, 43.4, tip 50.6), the
 *   side towers' (lantern roofs 28.6 and 30.4, tip 36.2), chimneys 22.5.
 *   Parts 383510569, 578, 579 and 583 are the Commandant's house, a separate
 *   building, left to the map.
 * - Published: built 1606–1634, Bertel Lange and Hans van Steenwinckel the
 *   Younger (en.wikipedia "Rosenborg Castle"). No published height was
 *   found; 50.6 m is OSM's, and photo scaling gives 50.1.
 * - Photos, all Wikimedia Commons, all EVIDENCE:
 *   - Bene Riobó, "Castelo de Rosenborg.jpg", CC BY-SA 4.0 — the south-east end.
 *     https://commons.wikimedia.org/wiki/File:Castelo_de_Rosenborg.jpg
 *   - Alberto-g-rovi, "Castillo de Rosenborg 03.jpg", CC BY 4.0 — the south-east gable close up.
 *     https://commons.wikimedia.org/wiki/File:Castillo_de_Rosenborg_03.jpg
 *   - Alberto-g-rovi, "Castillo de Rosenborg 25.jpg", CC BY 4.0 — the court front.
 *     https://commons.wikimedia.org/wiki/File:Castillo_de_Rosenborg_25.jpg
 *   - Rudolphous, "Copenhagen - Rosenborg Slot.jpg", CC BY-SA 4.0 — from the north.
 *     https://commons.wikimedia.org/wiki/File:Copenhagen_-_Rosenborg_Slot.jpg
 *   - Rudolphous, "Copenhagen - Rosenborg Slot v2.jpg", CC BY-SA 4.0 — from the south: tower door, dormer, oriels.
 *     https://commons.wikimedia.org/wiki/File:Copenhagen_-_Rosenborg_Slot_v2.jpg
 *   - Guillaume Baviere from Copenhagen, Denmark, "Copenhagen 2014-01-26 (12239422275).jpg", CC BY-SA 2.0 — the same front, straight on.
 *     https://commons.wikimedia.org/wiki/File:Copenhagen_2014-01-26_(12239422275).jpg
 *   - Falk2, "I12 174 Schloss Rosenborg.jpg", CC BY-SA 4.0 — the south-west front, level and distant.
 *     https://commons.wikimedia.org/wiki/File:I12_174_Schloss_Rosenborg.jpg
 *   - Toxophilus, "Rosenborg, 2024.jpg", CC BY-SA 4.0 — from the north: annex, turret link.
 *     https://commons.wikimedia.org/wiki/File:Rosenborg,_2024.jpg
 *   - Brian Dooley, "Rosenborg Castle 01.jpg", CC0 — from the east, across the moat.
 *     https://commons.wikimedia.org/wiki/File:Rosenborg_Castle_01.jpg
 *   - Dennis G. Jarvis, "Rosenborg Castle lions.jpg", CC BY-SA 2.0 — the south-east end.
 *     https://commons.wikimedia.org/wiki/File:Rosenborg_Castle_lions.jpg
 *   - Jakub Hałun, "Copenhagen, view from Rundetårn with Rosenborg Castle, 20220617 1004 6716.jpg", CC BY-SA 4.0 — from above, from the Round Tower.
 *     https://commons.wikimedia.org/wiki/File:Copenhagen,_view_from_Rundet%C3%A5rn_with_Rosenborg_Castle,_20220617_1004_6716.jpg
 *
 * Measured on Falk2's distant, level south-west view, scaled by the OSM
 * width: string courses 5.55 and 10.2, eaves 13.8, great tower courses 14.65,
 * 18.5 and 22.45, square top 25.7, octagon 29.5; every lantern stage, width
 * and roof; side tower eaves 21.7 (OSM has 26, which is the lantern's height).
 * Window columns from Baviere's straight-on view of the same front and
 * Alberto-g-rovi's of the court front. Gable outlines from Bene Riobó's
 * south-east view.
 *
 * Estimated: the turret on the great tower's south-east side projects 0.95 m
 * (OSM 0.7, photos a little more); the small lead-domed annex west of the
 * east tower is in the photos but not in OSM, so its 1.6 × 1.4 m is read from
 * them; the side towers are taken as square, running back into the roof.
 *
 * Simplified: spindles and vanes thicker than life; fewer sandstone bands
 * than the real walls; iron wall ties, downpipes, sentry boxes, lamps and
 * the rampart wall left out.
 *
 * Doubts: the court front west of the stair turret is behind a willow in
 * every straight-on photo, so its window columns come from oblique views. No
 * licensed night photo shows floodlighting, so only the windows glow.
 * The ground rises about 0.5 m from north-east to south-west (Mapterhorn).
 */
import { Part, type MaterialSpec, type V3 } from './mesh'
import { writeClosed } from './copenhagen-backs'
import { PALETTE, finish, materialLimit } from './palette'

// ---------------------------------------------------------------- helpers
// Shared with copenhagen-city-hall.ts, which imports them.
export type XY = [number, number]

/** A flat polygon given in order (either way round), turned to face `out`; convex only. */
export function face(p: Part, pts: V3[], out: V3) {
  let nx = 0, ny = 0, nz = 0
  for (let i = 0; i < pts.length; i++) {
    const a = pts[i], b = pts[(i + 1) % pts.length]
    nx += (a[1] - b[1]) * (a[2] + b[2]); ny += (a[2] - b[2]) * (a[0] + b[0]); nz += (a[0] - b[0]) * (a[1] + b[1])
  }
  const q = nx * out[0] + ny * out[1] + nz * out[2] >= 0 ? pts : [...pts].reverse()
  for (let i = 1; i < q.length - 1; i++) {
    const [a, b, c] = [q[0], q[i], q[i + 1]]
    const u = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], v = [c[0] - a[0], c[1] - a[1], c[2] - a[2]]
    if (Math.hypot(u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]) > 1e-6) p.tri(a, b, c)
  }
}

/** A wall from `a` to `b`, counter-clockwise from above, so the outside is on the right. */
export class Wall {
  L: number; t: XY; n: XY
  constructor(public a: XY, public b: XY) {
    this.L = Math.hypot(b[0] - a[0], b[1] - a[1])
    this.t = [(b[0] - a[0]) / this.L, (b[1] - a[1]) / this.L]
    this.n = [this.t[1], -this.t[0]]
  }
  /** u along the wall, z up, d out from the face. */
  at(u: number, z: number, d = 0): V3 {
    return [this.a[0] + this.t[0] * u + this.n[0] * d, this.a[1] + this.t[1] * u + this.n[1] * d, z]
  }
  get out(): V3 { return [this.n[0], this.n[1], 0] }
  /** The u of a world x or y on this wall. */
  ux(x: number) { return (x - this.a[0]) / this.t[0] }
  uy(y: number) { return (y - this.a[1]) / this.t[1] }
  poly(p: Part, pts: XY[], d = 0) { face(p, pts.map(([u, z]) => this.at(u, z, d)), this.out) }
  rect(p: Part, u0: number, u1: number, z0: number, z1: number, d = 0) {
    this.poly(p, [[u0, z0], [u1, z0], [u1, z1], [u0, z1]], d)
  }
  /** A convex shape standing out from the wall between d0 and d1. */
  solid(p: Part, pts: XY[], d0: number, d1: number, side = p) {
    this.poly(p, pts, d1)
    let s = 0
    pts.forEach((q, i) => { const r = pts[(i + 1) % pts.length]; s += q[0] * r[1] - r[0] * q[1] })
    const c = s > 0 ? pts : [...pts].reverse()
    c.forEach((q, i) => {
      const r = c[(i + 1) % c.length]
      side.quad(this.at(q[0], q[1], d0), this.at(r[0], r[1], d0), this.at(r[0], r[1], d1), this.at(q[0], q[1], d1))
    })
  }
  box(p: Part, u0: number, u1: number, z0: number, z1: number, d0: number, d1: number) {
    this.solid(p, [[u0, z0], [u1, z0], [u1, z1], [u0, z1]], d0, d1)
  }
}
export const arc = (u: number, z: number, r: number, a0: number, a1: number, n: number): XY[] =>
  Array.from({ length: n + 1 }, (_, i) => {
    const a = ((a0 + ((a1 - a0) * i) / n) * Math.PI) / 180
    return [u + r * Math.cos(a), z + r * Math.sin(a)]
  })
/** A round-headed opening: `spring` is where the semicircle starts. */
export const arched = (u: number, hw: number, z0: number, spring: number, n = 8): XY[] =>
  [[u - hw, z0], [u + hw, z0], ...arc(u, spring, hw, 0, 180, n)]
export const rectRing = (x0: number, y0: number, x1: number, y1: number): XY[] => [[x0, y0], [x1, y0], [x1, y1], [x0, y1]]
/** A regular n-gon by its apothem, flat sides facing the axes for n = 4, 8. */
export const ngon = (x: number, y: number, ap: number, n = 8): XY[] => {
  const r = ap / Math.cos(Math.PI / n)
  return Array.from({ length: n }, (_, i) => {
    const a = ((i + 0.5) * 2 * Math.PI) / n - Math.PI / 2
    return [x + r * Math.cos(a), y + r * Math.sin(a)]
  })
}
export const wallsOf = (r: XY[]) => r.map((a, i) => new Wall(a, r[(i + 1) % r.length]))
export const up = (r: XY[], z: number): V3[] => r.map(([x, y]) => [x, y, z])
/** Offset a convex counter-clockwise ring outwards. */
export function grow(r: XY[], d: number): XY[] {
  const w = wallsOf(r), n = r.length
  return r.map((p, i) => {
    const a = w[(i + n - 1) % n].n, b = w[i].n, k = 1 + a[0] * b[0] + a[1] * b[1]
    return [p[0] + ((a[0] + b[0]) * d) / k, p[1] + ((a[1] + b[1]) * d) / k]
  })
}
export function prism(p: Part, r: XY[], z0: number, z1: number, top: Part | null = p) {
  p.loft([up(r, z0), up(r, z1)])
  if (top) top.cap(up(r, z1), true)
}
/** Rings at (z, offset from r), lofted; for cornices, string courses and stepped roofs. */
export function profile(p: Part, r: XY[], steps: XY[], cap = false) {
  p.loft(steps.map(([z, d]) => up(grow(r, d), z)))
  if (cap) p.cap(up(grow(r, steps[steps.length - 1][1]), steps[steps.length - 1][0]), true)
}
/** A string course round a ring: a small chamfered ledge. */
export const course = (p: Part, r: XY[], z: number, h = 0.3, d = 0.16) =>
  profile(p, r, [[z - h / 2, 0], [z - h * 0.15, d], [z + h / 2, 0]])
/** Turned forms about (x, y): (z, apothem) pairs on an n-gon; `smooth` rounds the shading. */
export function turned(p: Part, x: number, y: number, prof: XY[], n = 8, smooth = false) {
  const rings = prof.map(([z, r]) => up(ngon(x, y, Math.max(r, 0.004), n), z))
  if (!smooth) { p.loft(rings); return }
  const nrm = prof.map((q, k) => {
    const a = prof[Math.max(0, k - 1)], b = prof[Math.min(prof.length - 1, k + 1)]
    const l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1
    return [(b[0] - a[0]) / l, (a[1] - b[1]) / l]
  })
  for (let k = 0; k < rings.length - 1; k++) for (let i = 0; i < n; i++) {
    const j = (i + 1) % n
    const N = (kk: number, ii: number): V3 => {
      const q = rings[kk][ii], l = Math.hypot(q[0] - x, q[1] - y) || 1
      return [((q[0] - x) / l) * nrm[kk][0], ((q[1] - y) / l) * nrm[kk][0], nrm[kk][1]]
    }
    p.tri(rings[k][i], rings[k][j], rings[k + 1][j], undefined, undefined, undefined, [N(k, i), N(k, j), N(k + 1, j)])
    if (prof[k + 1][1] > 0.01) p.tri(rings[k][i], rings[k + 1][j], rings[k + 1][i], undefined, undefined, undefined, [N(k, i), N(k + 1, j), N(k + 1, i)])
  }
}
/** A gable outline as (z, half-width) from the bottom up, standing `thick` back from the wall face. */
export function gable(front: Part, edge: Part, w: Wall, uc: number, prof: XY[], thick: number, rim: number, d = 0) {
  for (let k = 0; k < prof.length - 1; k++) {
    const [z0, h0] = prof[k], [z1, h1] = prof[k + 1]
    for (const s of [-1, 1]) {
      const e: V3[] = [w.at(uc + s * h0, z0, d), w.at(uc + s * h1, z1, d), w.at(uc + s * h1, z1, d - thick), w.at(uc + s * h0, z0, d - thick)]
      const dz = z1 - z0, dh = h1 - h0, m: V3 = [w.t[0] * s * dz, w.t[1] * s * dz, -dh]
      if (Math.abs(dz) + Math.abs(dh) > 1e-6) face(edge, e, m)
    }
    if (z1 - z0 < 1e-6) continue
    const body = Math.max(h0, h1) < 0.45 ? edge : front // finials are all stone
    body.quad(w.at(uc - h0, z0, d), w.at(uc + h0, z0, d), w.at(uc + h1, z1, d), w.at(uc - h1, z1, d))
    face(body, [w.at(uc - h0, z0, d - thick), w.at(uc + h0, z0, d - thick), w.at(uc + h1, z1, d - thick), w.at(uc - h1, z1, d - thick)], [-w.n[0], -w.n[1], 0])
    if (rim > 0) for (const s of [-1, 1]) {
      const a = Math.max(0, h0 - rim), b = Math.max(0, h1 - rim)
      w.poly(edge, [[uc + s * h0, z0], [uc + s * h1, z1], [uc + s * b, z1], [uc + s * a, z0]], d + 0.05)
    }
  }
  const [zt, ht] = prof[prof.length - 1]
  if (ht > 0.01) face(edge, [w.at(uc - ht, zt, d), w.at(uc + ht, zt, d), w.at(uc + ht, zt, d - thick), w.at(uc - ht, zt, d - thick)], [0, 0, 1])
}
/** Write a model with its budget checked. */
export function ship(name: string, file: string, parts: { part: Part; material: MaterialSpec }[], extras: Record<string, unknown>, maxTris: number, maxBytes: number) {
  const glb = writeClosed(name, parts, { license: 'CC0-1.0', frame: 'Y up, -Z north, +X east, metres; origin at the ground anchor', ...extras }, file.endsWith('.detail'))
  const n = parts.reduce((s, { part }) => s + part.triangles, 0), used = parts.filter((p) => p.part.triangles).map((p) => p.material.name)
  if (n > maxTris || glb.length > maxBytes * 1.024 || used.length > materialLimit(used, file.endsWith('.detail'))) throw new Error(`${file}: over budget: ${n} triangles, ${glb.length} bytes, ${parts.length} materials`)
  Bun.write(new URL(`../models/${file}.glb`, import.meta.url).pathname, glb)
  console.log(`${file}: ${n} triangles, ${glb.length} bytes`)
}
/** A standing figure as posed masses: skirt, torso, shoulders, head and one raised arm. */
export function figure(p: Part, x: number, y: number, z: number, h: number, fine = true) {
  if (!fine) { turned(p, x, y, [[z, h * 0.17], [z + h * 0.8, h * 0.15], [z + h, 0]], 4); return }
  turned(p, x, y, [[z, h * 0.15], [z + h * 0.45, h * 0.1], [z + h * 0.78, h * 0.15], [z + h * 0.84, h * 0.05]], 6)
  turned(p, x, y, [[z + h * 0.82, h * 0.05], [z + h * 0.9, h * 0.085], [z + h, 0]], 6)
}

// ---------------------------------------------------------------- Rosenborg
function build(detail: boolean) {
  const brick = new Part(), stone = new Part(), copper = new Part(), dark = new Part(), lead = new Part(), win = new Part()

  // Storey lines read on the south-west front (see the header).
  const S1 = 5.55, S2 = 10.2, EAVE = 13.8, RIDGE = 20.5
  const ROWS: XY[] = [[2.2, 4.4], [6.0, 8.25], [10.5, 12.85]]

  /** A cross window: sandstone frame, dark lights, and its small pediment. */
  function cross(w: Wall, u: number, z0: number, z1: number, hw = 0.66, pediment = true, pw = hw + 0.42) {
    const f = 0.2
    if (!detail) {
      if (hw < 0.5) { w.rect(win, u - hw, u + hw, z0, z1, 0.07); return }
      w.rect(stone, u - hw - f, u + hw + f, z0 - 0.14, z1 + 0.16, 0.05)
      w.rect(win, u - hw, u + hw, z0, z1, 0.09)
      if (pediment) w.poly(stone, [[u - pw, z1 + 0.16], [u + pw, z1 + 0.16], [u, z1 + 0.72]], 0.12)
      return
    }
    w.box(stone, u - hw - f, u + hw + f, z0 - 0.16, z1 + 0.16, 0, 0.1)
    w.rect(win, u - hw, u + hw, z0, z1, 0.13)
    const m = hw > 0.5 ? 0.075 : 0
    if (m) w.rect(stone, u - m, u + m, z0, z1, 0.17)
    const zt = z0 + (z1 - z0) * 0.55
    if (m) w.rect(stone, u - hw, u + hw, zt - 0.075, zt + 0.075, 0.17)
    if (pediment) w.solid(stone, [[u - pw, z1 + 0.16], [u + pw, z1 + 0.16], [u, z1 + 0.72]], 0, 0.26)
  }
  /** How far a band standing `d` proud runs past a corner to meet the next wall's: octagons turn less. */
  const mitre = (ring: XY[], d: number) => d * (ring.length === 8 ? Math.tan(Math.PI / 8) : 1)
  /** A string course: a chamfered ledge close up, a plain raised band from afar. */
  function line(ring: XY[], z: number, hidden: number[] = []) {
    if (detail) return course(stone, ring, z)
    // Run out to meet the next wall's band at the corner; `hidden` walls stand against another volume.
    wallsOf(ring).forEach((w, i) => { if (!hidden.includes(i)) w.rect(stone, -mitre(ring, 0.05), w.L + mitre(ring, 0.05), z - 0.17, z + 0.17, 0.05) })
  }
  /** A moulding across a gable: a box close up, a flat band from afar. */
  function ledge(w: Wall, u0: number, u1: number, z0: number, z1: number, d0: number, d1: number) {
    if (detail) w.box(stone, u0, u1, z0, z1, d0, d1)
    else w.rect(stone, u0, u1, z0, z1, d0 + 0.07)
  }
  /** The foot of a wall: a granite plinth under a sandstone weathering. */
  function plinth(ring: XY[], d = 0.22, hidden: number[] = []) {
    if (!detail) { wallsOf(ring).forEach((w, i) => { if (!hidden.includes(i)) w.rect(stone, -mitre(ring, 0.05), w.L + mitre(ring, 0.05), 0.75, 1.1, 0.05) }); return }
    profile(brick, ring, [[0, d], [0.75, d]])
    profile(stone, ring, [[0.75, d], [1.0, d], [1.15, 0]])
  }
  /** Flush sandstone bands between the string courses, broken by nothing: the windows stand over them. */
  function bands(ring: XY[], zs: number[], walls?: number[]) {
    if (!detail) return
    wallsOf(ring).forEach((w, i) => {
      if (walls && !walls.includes(i)) return
      for (const z of zs) w.rect(stone, -mitre(ring, 0.035), w.L + mitre(ring, 0.035), z - 0.08, z + 0.08, 0.035)
    })
  }
  /** Alternating quoin blocks up a tower's corners. */
  function quoins(ring: XY[], z0: number, z1: number, corners: number[]) {
    if (!detail) return
    const w = wallsOf(ring), n = ring.length
    for (const i of corners) for (let z = z0, k = 0; z < z1 - 0.3; z += 0.95, k++) {
      const h = 0.5
      const m = Math.min(0.9, w[i].L * 0.26), long = k % 2 ? m : m * 0.6, short = k % 2 ? m * 0.6 : m
      w[i].rect(stone, -mitre(ring, 0.045), long, z, Math.min(z + h, z1), 0.045)
      const v = w[(i + n - 1) % n]
      v.rect(stone, v.L - short, v.L + mitre(ring, 0.045), z, Math.min(z + h, z1), 0.045)
    }
  }
  const BANDS = [3.4, 6.7, 8.0, 11.3, 12.4]

  /** Brick walls round a ring, but for the `hidden` ones that stand against another volume. */
  function walls(r: XY[], z1: number, hidden: number[]) {
    wallsOf(r).forEach((w, i) => { if (!hidden.includes(i)) w.rect(brick, 0, w.L, 0, z1) })
  }
  /** `turned` ending in a true point: one triangle a side at the tip instead of two. */
  function spike(p: Part, x: number, y: number, prof: XY[], n: number) {
    const body = prof.slice(0, -1), [zt] = prof[prof.length - 1], [zb, rb] = body[body.length - 1], b = up(ngon(x, y, rb, n), zb)
    if (body.length > 1) turned(p, x, y, body, n)
    for (let i = 0; i < n; i++) p.tri(b[i], b[(i + 1) % n], [x, y, zt])
  }
  /** A figure: posed masses close up, a plain pointed post from afar. */
  const statue = (x: number, y: number, z: number, h: number) =>
    detail ? figure(stone, x, y, z, h) : spike(stone, x, y, [[z, h * 0.17], [z + h * 0.8, h * 0.15], [z + h, 0]], 4)

  // ---- the main block
  const X0 = -21.95, X1 = 23.6, Y0 = -5, Y1 = 5.6, YR = 0.3
  const body = rectRing(X0, Y0, X1, Y1)
  brick.loft([up(body, 0), up(body, EAVE)])
  plinth(body)
  for (const z of [S1, S2]) line(body, z)
  bands(body, BANDS)
  const [SW, SE, NE, NW] = wallsOf(body)

  // Roof between the end gables.
  const G = 0.8, o = 0.28
  for (const s of [-1, 1]) {
    const ye = s < 0 ? Y0 - o : Y1 + o
    face(copper, [[X0 + G, ye, EAVE], [X1 - G, ye, EAVE], [X1 - G, YR, RIDGE], [X0 + G, YR, RIDGE]], [0, s, 1])
    face(copper, [[X0 + G, ye, EAVE], [X1 - G, ye, EAVE], [X1 - G, ye, EAVE - 0.25], [X0 + G, ye, EAVE - 0.25]], [0, s, 0])
    face(copper, [[X0 + G, ye, EAVE - 0.25], [X1 - G, ye, EAVE - 0.25], [X1 - G, s < 0 ? Y0 : Y1, EAVE - 0.25], [X0 + G, s < 0 ? Y0 : Y1, EAVE - 0.25]], [0, 0, -1])
  }

  // The roof's ends: the slopes show past the gables' shoulders, so they are closed.
  for (const [x, e] of [[X0 + G, -1], [X1 - G, 1]]) {
    face(copper, [[x, Y0 - o, EAVE - 0.25], [x, Y1 + o, EAVE - 0.25], [x, Y1 + o, EAVE], [x, YR, RIDGE], [x, Y0 - o, EAVE]], [e, 0, 0])
  }

  // ---- the curved end gables
  /** As `gable`, but the coping reaches out as far as the rim stands proud, so the rim has an edge. */
  function curved(w: Wall, uc: number, prof: XY[], thick: number, rim: number, d = 0) {
    const f = d + 0.05, inn: V3 = [-w.n[0], -w.n[1], 0]
    for (let k = 0; k < prof.length - 1; k++) {
      const [z0, h0] = prof[k], [z1, h1] = prof[k + 1]
      if (Math.abs(z1 - z0) + Math.abs(h1 - h0) < 1e-6) continue
      for (const s of [-1, 1]) {
        const m: V3 = [w.t[0] * s * (z1 - z0), w.t[1] * s * (z1 - z0), h0 - h1]
        face(stone, [w.at(uc + s * h0, z0, f), w.at(uc + s * h1, z1, f), w.at(uc + s * h1, z1, d - thick), w.at(uc + s * h0, z0, d - thick)], m)
      }
      if (z1 - z0 < 1e-6) continue
      const pts: XY[] = [[uc - h0, z0], [uc + h0, z0], [uc + h1, z1], [uc - h1, z1]]
      const small = Math.max(h0, h1) < 0.45 // finials are all stone, and flush with the rim
      if (z1 > 14.6) face(small ? stone : brick, pts.map(([u, z]) => w.at(u, z, d - thick)), inn) // lower down it is inside the roof
      w.poly(small ? stone : brick, pts, small ? f : d)
      if (!small) for (const s of [-1, 1]) w.poly(stone, [[uc + s * h0, z0], [uc + s * h1, z1], [uc + s * Math.max(0, h1 - rim), z1], [uc + s * Math.max(0, h0 - rim), z0]], f)
      if (!small && detail) for (const s of [-1, 1]) if (Math.min(h0, h1) > rim) face(stone, [w.at(uc + s * (h0 - rim), z0, f), w.at(uc + s * (h1 - rim), z1, f), w.at(uc + s * (h1 - rim), z1, d), w.at(uc + s * (h0 - rim), z0, d)], [-w.t[0] * s, -w.t[1] * s, 0])
    }
    const [zt, ht] = prof[prof.length - 1]
    if (ht > 0) face(stone, [w.at(uc - ht, zt, f), w.at(uc + ht, zt, f), w.at(uc + ht, zt, d - thick), w.at(uc - ht, zt, d - thick)], [0, 0, 1])
  }
  const q = detail ? 8 : 4
  const swell = (z0: number, h0: number, z1: number, h1: number, n = q): XY[] =>
    // A quarter ellipse bulging out from (z0, h0) to (z1, h1).
    Array.from({ length: n + 1 }, (_, i) => {
      const a = (i / n) * (Math.PI / 2)
      return [z0 + (z1 - z0) * Math.sin(a), h1 + (h0 - h1) * Math.cos(a)]
    })
  const big: XY[] = [
    [EAVE, 5.3], [15.0, 4.95], [15.0, 4.3], ...swell(15.05, 4.3, 16.75, 2.95), [16.75, 2.85], [18.2, 2.85], [18.2, 3.05], [18.5, 3.05],
    [18.5, 2.2], ...swell(18.55, 2.2, 20.15, 1.25), [20.15, 1.4], [20.4, 1.4], [20.4, 0.95], [20.9, 1.12], [21.4, 0.8], [22.2, 0.72], [22.2, 1.0], [22.5, 1.0],
    [22.5, 0.32], [23.4, 0.3], [23.4, 0.42], [23.6, 0.3], [24.6, 0],
  ]
  for (const w of [SE, NW]) {
    const uc = w.L / 2
    curved(w, uc, big, G, 0.28)
    ledge(w, 0, w.L, EAVE - 0.18, EAVE + 0.14, 0, 0.2)
    ledge(w, uc - 2.85, uc + 2.85, 16.6, 16.85, 0, 0.14)
    ledge(w, uc - 3.05, uc + 3.05, 18.2, 18.5, 0, 0.2)
    ledge(w, uc - 1.4, uc + 1.4, 20.15, 20.4, 0, 0.14)
    // The niche with its figure, the ring ornaments and the attic lights.
    w.poly(stone, arched(uc, 0.75, 14.9, 17.1, q), 0.07)
    for (const s of [-1, 1]) {
      w.rect(stone, uc + s * 1.7 - 0.55, uc + s * 1.7 + 0.55, 16.95, 18.1, 0.05)
      w.rect(win, uc + s * 1.7 - 0.38, uc + s * 1.7 + 0.38, 17.1, 18.0, 0.09)
      const g = w.at(uc + s * 2.75, 18.5, -0.4)
      statue(g[0], g[1], 18.5, 1.6)
      if (detail) {
        const R = arc(uc + s * 2.25, 15.95, 0.62, 0, 360, 14), r = arc(uc + s * 2.25, 15.95, 0.42, 0, 360, 14)
        for (let i = 0; i < 14; i++) w.poly(stone, [R[i], R[i + 1], r[i + 1], r[i]], 0.06)
        w.poly(stone, arc(uc + s * 3.75, 15.45, 0.36, 0, 360, 10).slice(0, 10), 0.06)
        w.poly(stone, arc(uc + s * 0.72, 20.85, 0.25, 0, 360, 8).slice(0, 8), 0.06)
      }
    }
    if (detail) w.poly(stone, arched(uc, 0.42, 18.9, 19.6, q), 0.06)
    if (detail) {
      w.poly(brick, arched(uc, 0.26, 18.95, 19.6, q), 0.09)
      w.poly(dark, arched(uc, 0.5, 15.2, 17.1, q), 0.1)
      const f = w.at(uc, 0, 0.3)
      figure(stone, f[0], f[1], 15.2, 1.7)
      w.box(stone, uc - 0.45, uc + 0.45, 14.9, 15.2, 0, 0.5)
    }

    // The two sandstone oriels, up the full height under lead domes.
    for (const yc of [3.0, -2.15]) {
      const u = w.uy(yc), D = 0.9
      const P: XY[] = [[u - 1.5, 0], [u - 0.95, D], [u + 0.95, D], [u + 1.5, 0]].map(([a, d]) => { const v = w.at(a, 0, d); return [v[0], v[1]] })
      const ring: XY[] = [...P]
      const sides = [new Wall(P[0], P[1]), new Wall(P[1], P[2]), new Wall(P[2], P[3])]
      const at = (d: number, z: number): V3[] => { const g = grow(ring, d); return up(g, z) }
      for (const [i, s] of sides.entries()) {
        s.rect(stone, 0, s.L, 0, EAVE - 0.1)
        for (const [z0, z1] of ROWS) cross(s, s.L / 2, z0, z1 - 0.05, i === 1 ? 0.68 : 0.24, i === 1, 0.93)
      }
      for (const z of [1.1, S1, S2, EAVE - 0.2]) {
        const a = at(0, z - 0.16), b = at(0.16, z), c = at(0, z + 0.16)
        for (const [r, t] of [[a, b], [b, c]]) for (let i = 0; i < 3; i++) stone.quad(r[i], r[i + 1], t[i + 1], t[i])
      }
      const base = at(0.12, EAVE - 0.05), mid1 = at(-0.12, EAVE + 0.55), top = w.at(u, 15.0, 0.05), tip = w.at(u, 15.75, 0.05)
      for (let i = 0; i < 3; i++) { lead.quad(base[i], base[i + 1], mid1[i + 1], mid1[i]); lead.tri(mid1[i], mid1[i + 1], top) }
      spike(stone, top[0], top[1], [[14.9, 0.14], [tip[2], 0]], 4)
    }
  }

  // ---- windows of the long fronts
  const swX = [-19.6, -16.3, -12.95, -9.55, -6.25, 5.9, 8.95, 12.0, 14.95, 17.9, 20.9]
  for (const x of swX) for (const [z0, z1] of ROWS) cross(SW, SW.ux(x), z0, z1)
  const neX = [20.4, 5.6, 3.5, -4.3, -19.7]
  for (const x of neX) for (const [z0, z1] of ROWS) if (!(x === 3.5 && z0 > 9)) cross(NE, NE.ux(x), z0, z1, x === 3.5 ? 0.5 : 0.66)
  if (detail) {
    // Bronze busts between the ground-floor windows of the front.
    const all = [-21.2, -18, -14.6, -11.2, -7.9, 7.4, 10.5, 13.5, 16.4, 19.4, 22.6]
    for (const x of all) { turned(dark, x, Y0 - 0.3, [[2.1, 0.08], [2.45, 0.24], [2.75, 0.1], [2.95, 0.15], [3.15, 0]], 6) }
  }
  // Two side doors on the court, up a few steps.
  for (const x of [7.12, -6.6]) {
    const u = NE.ux(x), d = x > 0 ? 0.42 : 0.62
    NE.solid(stone, arched(u, d + (x > 0 ? 0.14 : 0.2), 0, 2.9, q), 0, 0.1)
    NE.poly(dark, arched(u, d, 0.6, 2.85, q), 0.14)
    NE.box(stone, u - 1.0, u + 1.0, 0, 0.6, 0, 0.9)
  }

  // ---- dormer gables
  const small: XY[] = [
    [EAVE - 0.3, 2.95], [14.5, 2.7], [15.0, 2.25], [16.5, 2.25], [16.5, 2.5], [16.75, 2.5], [16.75, 2.3], ...swell(16.8, 2.3, 18.4, 1.35, detail ? 7 : 4),
    [18.4, 1.5], [18.65, 1.5], [18.65, 1.15], [19.3, 1.05], [19.9, 0.5], [19.9, 0.65], [20.1, 0.65], [20.1, 0.25], [21.3, 0],
  ]
  for (const [x, w] of [[-13.2, SW], [14.7, SW], [1.5, NE]] as [number, Wall][]) {
    const u = w.ux(x), s = w === SW ? -1 : 1, yf = s < 0 ? Y0 : Y1
    curved(w, u, small, 0.55, 0.22, 0.08)
    ledge(w, u - 2.45, u + 2.45, 16.5, 16.75, 0.08, 0.24)
    ledge(w, u - 1.45, u + 1.45, 18.4, 18.65, 0.08, 0.2)
    if (w === SW) cross(new Wall([w.a[0], w.a[1] - 0.08], [w.b[0], w.b[1] - 0.08]), u, 14.15, 16.1, 0.66, false)
    if (detail) w.poly(stone, arched(u, 0.5, 16.85, 17.7, q), 0.14)
    if (detail) w.poly(brick, arched(u, 0.33, 16.9, 17.7, q), 0.18)
    // Its copper roof running back into the main slope.
    const h = 2.2, ze = 16.6, zr = 20.0, slope = (RIDGE - EAVE) / (YR - Y0 + o)
    const back = (z: number) => yf + s * o - s * ((z - EAVE) / slope)
    for (const e of [-1, 1]) {
      const y0 = yf - s * 0.45
      face(copper, [[x + e * h, y0, ze], [x, y0, zr], [x, back(zr), zr], [x + e * h, back(ze), ze]], [e, 0, 1])
      face(copper, [[x + e * h, y0, ze], [x + e * h, back(ze), ze], [x + e * h, y0, EAVE + 0.6]], [e, 0, 0])
    }
  }

  // ---- ridge chimneys
  for (const [x, z] of [[X0 + 1.3, 22.4], [-7.7, 22.2], [-1.7, 22.2], [3.5, 22.2], [9.3, 22.2], [X1 - 1.3, 22.4]]) {
    const r = rectRing(x - 0.5, YR - 0.45, x + 0.5, YR + 0.45)
    prism(brick, r, 19.6, detail ? z - 0.2 : z, detail ? null : brick)
    if (detail) profile(stone, r, [[z - 0.25, 0], [z - 0.2, 0.1], [z, 0.1]], true)
  }

  // ---- openwork copper lanterns
  /** Eight piers with round arches between them, open to the sky, under a cornice. */
  function lantern(x: number, y: number, r: number, z0: number, z1: number, tall: number, open: boolean, floor: number) {
    const c = ngon(x, y, r), ws = wallsOf(c)
    if (!open) {
      // Too small to open up in the low model: a solid drum with sunk panels.
      dark.loft([up(ngon(x, y, r * 0.86), z0), up(ngon(x, y, r * 0.86), z1)])
      copper.cap(up(ngon(x, y, floor), z0), true)
      return
    }
    const pw = r * 0.15, t = r * 0.13, W = ws[0].L, sp = z1 - tall
    for (const w of ws) {
      // A pier each side of the corner, and the arch's head between.
      for (const [a, b] of [[0, pw], [W - pw, W]]) {
        w.rect(dark, a, b, z0, z1)
        const back = detail ? t : 0 // no thickness from afar, but both faces
        face(dark, [w.at(a, z0, -back), w.at(b, z0, -back), w.at(b, z1, -back), w.at(a, z1, -back)], [-w.n[0], -w.n[1], 0])
        if (!detail) continue
        const e = a === 0 ? b : a, sgn = a === 0 ? 1 : -1
        face(dark, [w.at(e, z0), w.at(e, z0, -t), w.at(e, sp, -t), w.at(e, sp)], [w.t[0] * sgn, w.t[1] * sgn, 0])
      }
      const hw = W / 2 - pw, A = arc(W / 2, sp, hw, 180, 0, detail ? 6 : 4)
      if (!detail) {
        // The spandrel as two fans from its top corners and one triangle between, seen from both sides.
        const l: XY = [pw, z1], r2: XY = [W - pw, z1]
        for (const f of [[l, A[0], A[1]], [l, A[1], A[2]], [l, A[2], r2], [r2, A[2], A[3]], [r2, A[3], A[4]]]) {
          w.poly(dark, f); face(dark, f.map(([u, z]) => w.at(u, z)), [-w.n[0], -w.n[1], 0])
        }
      } else
      for (let i = 0; i < A.length - 1; i++) {
        const [a, b] = [A[i], A[i + 1]]
        w.poly(dark, [a, b, [b[0], z1], [a[0], z1]])
        if (detail) face(dark, [w.at(a[0], a[1], -t), w.at(b[0], b[1], -t), w.at(b[0], z1, -t), w.at(a[0], z1, -t)], [-w.n[0], -w.n[1], 0])
        if (detail) face(dark, [w.at(a[0], a[1]), w.at(b[0], b[1]), w.at(b[0], b[1], -t), w.at(a[0], a[1], -t)], [0, 0, -1])
      }
      if (detail) {
        // The paired half-columns standing on the piers.
        w.box(dark, 0.02, pw * 0.75, z0, z1, 0, r * 0.08)
        w.box(dark, W - pw * 0.75, W - 0.02, z0, z1, 0, r * 0.08)
        // The rail across each opening.
        w.rect(dark, pw, W - pw, z0, z0 + (sp - z0) * 0.22, -t / 2)
        face(dark, [w.at(pw, z0, -t / 2), w.at(W - pw, z0, -t / 2), w.at(W - pw, z0 + (sp - z0) * 0.22, -t / 2), w.at(pw, z0 + (sp - z0) * 0.22, -t / 2)], [-w.n[0], -w.n[1], 0])
      }
    }
    // Floor and ceiling.
    copper.cap(up(ngon(x, y, floor), z0), true)
    dark.cap(up(ngon(x, y, r), z1), false)
  }
  const cornice = (x: number, y: number, r: number, z0: number, z1: number, d: number) =>
    turned(dark, x, y, detail ? [[z0, r], [z0 + (z1 - z0) * 0.45, r + d * 0.45], [z0 + (z1 - z0) * 0.6, r + d], [z1, r + d]] : [[z0, r], [z0 + (z1 - z0) * 0.6, r + d], [z1, r + d]])
  /** The iron spindle: scrollwork ball, gilt ball and vane, drawn thicker than life. */
  function mast(x: number, y: number, z0: number, z1: number, k: number) {
    const L = z1 - z0
    turned(dark, x, y, [[z0 - 0.1, 0.13 * k], [z0 + L * 0.7, 0.09 * k], [z1, 0.03]], detail ? 6 : 4)
    if (detail) turned(copper, x, y, [[z0 - 0.15, 0.1], [z0 + 0.12, 0.3 * k], [z0 + 0.4, 0.1]], 8, true)
    const zs = z0 + L * 0.3, R = 0.6 * k, zb = z0 + L * 0.55, rb = 0.24 * k
    if (detail) for (const a of [0, 60, 120]) {
      const c = Math.cos((a * Math.PI) / 180), s = Math.sin((a * Math.PI) / 180)
      const pt = (b: number, m: number): V3 => [x + c * R * m * Math.cos(b), y + s * R * m * Math.cos(b), zs + R * 1.25 * m * Math.sin(b)]
      for (let i = 0; i < 10; i++) {
        const b0 = (i * Math.PI) / 5, b1 = ((i + 1) * Math.PI) / 5
        const f = [pt(b0, 1), pt(b1, 1), pt(b1, 0.78), pt(b0, 0.78)]
        face(dark, f, [-s, c, 0]); face(dark, f, [s, -c, 0])
      }
    } else turned(dark, x, y, [[zs - R * 1.1, 0.05], [zs, R * 0.55], [zs + R * 1.1, 0.05]], 4)
    turned(stone, x, y, detail ? [[zb - rb, 0.02], [zb - rb * 0.6, rb * 0.8], [zb, rb], [zb + rb * 0.6, rb * 0.8], [zb + rb, 0.02]] : [[zb - rb, 0.02], [zb, rb], [zb + rb, 0.02]], detail ? 8 : 4, detail)
    const zv = z0 + L * 0.76, f: V3[] = [[x, y, zv - 0.28 * k], [x + 1.15 * k, y, zv - 0.2 * k], [x + 0.85 * k, y, zv + 0.05], [x + 1.15 * k, y, zv + 0.3 * k], [x, y, zv + 0.28 * k]]
    for (const s of [-1, 1]) { face(stone, [f[0], f[1], f[2]], [0, s, 0]); face(stone, [f[0], f[2], f[4]], [0, s, 0]); face(stone, [f[2], f[3], f[4]], [0, s, 0]) }
  }

  // ---- the great tower on the south-west front
  const TX = 1.0, TY = -8.3, T = rectRing(-2.3, -11.6, 4.3, -5)
  const SQ = 25.7, OCT = 29.5, TC = [S1, S2, 14.65, 18.5, 22.45]
  brick.loft([up(T, 0), up(T, SQ)])
  plinth(T, 0.22, [2])
  for (const z of TC) line(T, z, z < EAVE ? [2] : [])
  profile(stone, T, [[SQ - 0.3, 0], [SQ - 0.1, 0.2], [SQ + 0.1, 0.2]], true)
  bands(T, [...BANDS, 13.3, 15.8, 17.4, 19.7, 21.3, 23.5, 24.8])
  quoins(T, 1.2, SQ - 0.3, [0, 1]); quoins(T, 21, SQ - 0.3, [2, 3])
  const tr: XY[] = [...ROWS, [15.15, 17.35], [19.0, 21.2], [22.95, 25.0]].map(([a, b]) => [a, b] as XY)
  const TW = wallsOf(T)
  tr.forEach(([z0, z1], i) => {
    cross(TW[0], 3.3, z0, z1, 0.7)
    if (i > 0) cross(TW[1], 2.55, z0, z1, 0.66)
    if (i > 2) cross(TW[3], 3.3, z0, z1, 0.66); else cross(TW[3], 5.0, z0, z1, 0.6)
    if (i === 5) cross(TW[2], 3.3, z0, z1, 0.6)
  })
  // The tower door, on its south-east side, with its steps.
  TW[1].box(stone, 1.55, 3.55, 0, 4.6, 0, 0.12)
  TW[1].rect(dark, 1.9, 3.2, 1.0, 3.3, 0.16); TW[1].rect(win, 1.9, 3.2, 3.5, 4.4, 0.16)
  TW[1].box(stone, 1.4, 3.7, 0, 1.05, 0, 0.8); TW[1].box(stone, 1.3, 3.8, 0, 0.8, 0, 1.3)
  // The octagonal belfry stage: corner ledges with seated figures.
  const oct = ngon(TX, TY, 3.25)
  brick.loft([up(oct, SQ), up(oct, OCT)])
  course(stone, oct, 26.3); profile(stone, oct, [[OCT - 0.45, 0], [OCT - 0.2, 0.18], [OCT, 0.18]])
  bands(oct, [27.3, 28.4]); quoins(oct, 26.5, OCT - 0.5, [0, 1, 2, 3, 4, 5, 6, 7].filter(() => detail))
  wallsOf(oct).forEach((w, i) => { if (i % 2) cross(w, w.L / 2, 27.0, 28.7, 0.38, detail) })
  for (const [sx, sy] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) {
    const cx = TX + sx * 2.75, cy = TY + sy * 2.75
    if (detail) turned(lead, cx, cy, [[SQ + 0.1, 0.62], [SQ + 0.4, 0.4], [SQ + 0.55, 0.02]], 6)
    statue(cx, cy, SQ + 0.35, 1.9)
  }
  // Copper skirt and the three open lanterns.
  turned(copper, TX, TY, [[OCT - 0.02, 3.75], [OCT + 0.12, 3.75], [30.3, 3.05], [31.25, 2.4]])
  turned(dark, TX, TY, [[OCT - 0.25, 3.25], [OCT - 0.02, 3.75]])
  turned(dark, TX, TY, [[31.2, 2.45], [31.45, 2.45]])
  lantern(TX, TY, 2.25, 31.45, 34.35, 0.85, true, 2.45)
  cornice(TX, TY, 2.25, 34.25, 35.0, 0.4)
  turned(copper, TX, TY, [[35.0, 2.68], [35.45, 2.1], [36.0, 1.68]])
  turned(dark, TX, TY, [[35.98, 1.7], [36.15, 1.7]])
  lantern(TX, TY, 1.52, 36.15, 38.4, 0.62, true, 1.7)
  cornice(TX, TY, 1.52, 38.3, 38.95, 0.24)
  turned(copper, TX, TY, [[38.95, 1.8], [39.4, 1.3], [39.75, 1.0]])
  turned(dark, TX, TY, [[39.73, 1.0], [39.9, 1.0]])
  lantern(TX, TY, 0.85, 39.9, 41.3, 0.42, detail, 1.0)
  cornice(TX, TY, 0.8, 41.2, 41.6, 0.2)
  turned(copper, TX, TY, [[41.6, 1.02], [42.2, 0.6], [43.3, 0.14]])
  mast(TX, TY, 43.3, 50.6, 1)

  // The stair turret on the tower's south-east side and the lower annex on its north-west.
  {
    const r: XY[] = [[4.3, -8.4], [5.25, -7.45], [5.25, -5], [4.3, -5]]
    const zt = 24.4
    walls(r, zt, [3])
    for (const z of TC.slice(0, 5)) line(r, z, z < EAVE ? [2, 3] : [3])
    bands(r, [...BANDS, 13.3, 15.8, 17.4, 19.7, 21.3, 23.5], [0, 1])
    profile(stone, r, [[zt - 0.3, 0], [zt - 0.1, 0.15], [zt + 0.05, 0.15]])
    const g = up(grow(r, 0.12), zt + 0.05), apex: V3 = [4.3, -6.3, zt + 0.95]
    for (let i = 0; i < 2; i++) lead.tri(g[i], g[i + 1], apex)
    lead.tri(g[2], g[3], apex)
    const w = wallsOf(r)
    for (const [z0, z1] of [[1.4, 3.2], ...tr.slice(1).map(([a]) => [a + 0.2, Math.min(a + 1.7, 24.1)])]) cross(w[1], 1.1, z0, z1 - (z0 < 2 ? 0 : 0.1), 0.34, false)
  }
  {
    const r = rectRing(-5.0, -7.85, -2.3, -5), w = wallsOf(r)
    walls(r, 13.9, [1, 2])
    for (const z of [S1, S2]) line(r, z, [1, 2])
    bands(r, BANDS, [0, 3])
    quoins(r, 1.2, 13.6, detail ? [0] : [])
    profile(stone, r, [[13.6, 0], [13.8, 0.18], [13.95, 0.18]])
    for (const [z0, z1] of ROWS) cross(w[0], 1.35, z0, z1, 0.4, false)
    domed(lead, r, 13.95, 1.25, 0.18)
  }
  /** A small lead dome over a rectangle. */
  function domed(p: Part, r: XY[], z: number, h: number, over: number) {
    const g = grow(r, over), cx = (g[0][0] + g[2][0]) / 2, cy = (g[0][1] + g[2][1]) / 2
    const k = detail ? 5 : 3
    const rings = Array.from({ length: k + 1 }, (_, i) => {
      const a = (i / k) * (Math.PI / 2), s = Math.cos(a)
      return g.map(([x, y]) => [cx + (x - cx) * s, cy + (y - cy) * s, z + h * Math.sin(a)] as V3)
    })
    p.loft(rings.slice(0, -1))
    const last = rings[k - 1]
    for (let i = 0; i < 4; i++) p.tri(last[i], last[(i + 1) % 4], [cx, cy, z + h])
  }

  // ---- the two garden-side towers
  const SEAVE = 21.7
  for (const [x0, x1, cx, first] of [[9.3, 16.1, 12.7, -1], [-15.0, -8.6, -11.8, 1]]) {
    const y1 = 10.35, y0 = y1 - 6.4, cy = (y0 + y1) / 2, r = rectRing(x0, y0, x1, y1), w = wallsOf(r)
    brick.loft([up(r, 0), up(r, SEAVE)])
    plinth(r, 0.22, [0])
    for (const z of [S1, S2, 14.6, 18.2]) line(r, z, z < EAVE ? [0] : [])
    profile(stone, r, [[SEAVE - 0.45, 0], [SEAVE - 0.2, 0.2], [SEAVE, 0.2]])
    bands(r, [...BANDS, 13.3, 15.8, 17.3, 19.4, 20.6])
    quoins(r, 1.2, SEAVE - 0.5, [2, 3]); quoins(r, 15.5, SEAVE - 0.5, [0, 1])
    const rows: XY[] = [...ROWS, [14.95, 17.0], [18.75, 20.85]]
    rows.forEach(([z0, z1], i) => {
      const ped = i < 4
      cross(w[2], w[2].L / 2, z0, z1, 0.68, ped)
      const outerEast = cx > 0
      // Side faces: clear of the body below the eave, clear of the annexes.
      const ys = i < 3 ? y1 - 1.9 : cy
      if (outerEast || i > 2) cross(w[1], w[1].uy(i > 2 && !outerEast ? cy : ys), z0, z1, 0.62, ped)
      if (!outerEast && i > 2) cross(w[3], w[3].uy(cy), z0, z1, 0.62, ped)
      if (!outerEast && i < 3) cross(w[1], w[1].uy(ys), z0, z1, 0.62, ped)
      if (outerEast && i > 2) cross(w[3], w[3].uy(cy), z0, z1, 0.62, ped)
    })
    // The bell-shaped copper roof, square below and gathering to the lantern.
    const hx = (x1 - x0) / 2, hy = (y1 - y0) / 2
    const bell: XY[] = (detail
      ? [[0, 1.13], [0.12, 1.13], [0.45, 1.0], [0.9, 0.93], [1.5, 0.85], [2.05, 0.74], [2.5, 0.59], [2.9, 0.42]]
      : [[0, 1.13], [0.12, 1.13], [0.5, 0.98], [1.5, 0.85], [2.2, 0.69], [2.9, 0.42]] as XY[]).map(([z, k]) => [SEAVE + z, k])
    copper.loft(bell.map(([z, k]) => up(rectRing(cx - hx * k, cy - hy * k, cx + hx * k, cy + hy * k), z)))
    copper.cap(up(rectRing(cx - hx * 0.42, cy - hy * 0.42, cx + hx * 0.42, cy + hy * 0.42), 24.6), true)
    if (detail) dark.loft([up(grow(r, 0.2), SEAVE - 0.02), up(rectRing(cx - hx * 1.13, cy - hy * 1.13, cx + hx * 1.13, cy + hy * 1.13), SEAVE + 0.01)])
    turned(dark, cx, cy, [[24.55, 1.45], [24.8, 1.45]])
    lantern(cx, cy, 1.25, 24.8, 26.65, 0.52, true, 1.45)
    cornice(cx, cy, 1.25, 26.55, 27.1, 0.24)
    turned(copper, cx, cy, [[27.1, 1.52], [27.6, 1.05], [28.2, 0.75]])
    turned(dark, cx, cy, [[28.18, 0.76], [28.32, 0.76]])
    lantern(cx, cy, 0.64, 28.32, 29.6, 0.32, detail, 0.76)
    cornice(cx, cy, 0.6, 29.5, 29.85, 0.17)
    turned(copper, cx, cy, [[29.85, 0.8], [30.3, 0.45], [31.1, 0.11]])
    mast(cx, cy, 31.1, 36.4, 0.78)
    // Tall stone chimneys at the garden-side eave.
    for (const s of [-1, 1]) {
      const c = rectRing(cx + s * 2.0 - 0.38, y1 - 1.5, cx + s * 2.0 + 0.38, y1 - 0.45), zt = 25.2
      prism(stone, c, SEAVE + 0.2, detail ? zt - 0.2 : zt, detail ? null : stone)
      if (detail) profile(stone, c, [[zt - 0.25, 0], [zt - 0.18, 0.1], [zt, 0.1]], true)
    }
    // The narrow annexes beside them, under lead domes.
    const an = first > 0 ? rectRing(-17.3, 5.6, -15.0, 7.9) : rectRing(7.7, 5.6, 9.3, 7.0), aw = wallsOf(an), zt = 14.2
    walls(an, zt, [0, 1])
    for (const z of [S1, S2]) line(an, z, [0, 1])
    bands(an, BANDS, first > 0 ? [2, 3] : [2, 3])
    profile(stone, an, [[zt - 0.35, 0], [zt - 0.15, 0.16], [zt, 0.16]])
    domed(lead, an, zt, 1.0, 0.16)
    for (const [z0, z1] of ROWS) cross(aw[2], aw[2].L / 2, z0 + 0.1, z1 - 0.1, 0.36, false)
  }

  // ---- the stair turret in the middle of the court front
  {
    const x = 1.25, y = 9.3, r = ngon(x, y, 2.46), ws = wallsOf(r), zt = 16.0
    brick.loft([up(r, 0), up(r, zt)])
    plinth(r, 0.18)
    for (const z of [4.6, 7.9, 11.2, 13.9]) line(r, z)
    bands(r, [2.5, 3.5, 5.8, 6.8, 9.1, 10.1, 12.3, 14.9])
    if (detail) quoins(r, 1.2, zt - 0.5, [0, 1, 2, 3, 4, 5, 6, 7])
    profile(stone, r, [[zt - 0.4, 0], [zt - 0.15, 0.16], [zt, 0.16]])
    // Low walls to the block: arched landings under a copper hood.
    const link = rectRing(0.15, 5.6, 2.35, 7.1)
    walls(link, 14.9, [2]); domed(copper, link, 14.9, 1.1, 0.2)
    const lw = wallsOf(link)
    for (const w of [lw[1], lw[3]]) for (const z of [6.2, 10.0]) {
      w.poly(stone, arched(w.L / 2, 0.66, z, z + 2.1, q), 0.05); w.poly(dark, arched(w.L / 2, 0.48, z + 0.1, z + 2.1, q), 0.09)
    }
    // Small windows climbing round with the stair; the entrance arch faces the court.
    ws.forEach((w, i) => {
      if (i > 5) return
      const zs = i === 3 ? [5.2, 8.6, 11.7, 14.3] : i % 2 ? [3.0, 5.9, 9.3, 12.2, 14.3] : [2.5, 6.4, 9.8, 14.3]
      for (const z of zs) cross(w, w.L / 2, z, z + 1.1, 0.36, true)
    })
    ws[3].solid(stone, arched(ws[3].L / 2, 0.98, 0, 1.55, q), 0, 0.26)
    ws[3].poly(dark, arched(ws[3].L / 2, 0.72, 0, 1.5, q), 0.3)
    // Onion hood drawn up into a needle.
    turned(copper, x, y, detail
      ? [[zt, 2.8], [zt + 0.1, 2.8], [zt + 0.5, 2.42], [zt + 1.1, 2.3], [zt + 1.8, 2.08], [zt + 2.4, 1.6], [zt + 2.85, 0.95], [zt + 3.25, 0.45], [zt + 3.9, 0.2], [zt + 5.5, 0.02]]
      : [[zt, 2.8], [zt + 0.1, 2.8], [zt + 0.6, 2.38], [zt + 1.7, 2.12], [zt + 2.6, 1.35], [zt + 3.25, 0.45], [zt + 5.5, 0.02]], 8)
    turned(dark, x, y, [[zt - 0.02, 2.6], [zt, 2.8]])
  }

  const B = finish('rosenborg-brick', 0xab765f)
  ship('Rosenborg Castle', detail ? 'copenhagen-rosenborg.detail' : 'copenhagen-rosenborg', [
    { part: brick, material: B },
    { part: stone, material: finish('rosenborg-sandstone', 0xcfbfa3) },
    { part: copper, material: finish('rosenborg-copper', 0x93c4ae) },
    { part: dark, material: finish('rosenborg-bronze-green', 0x5d8979) },
    { part: lead, material: PALETTE.roof },
    { part: win, material: PALETTE.window },
  ], { bearing: 39.6, osm: 'way/25524592', height: 50.6 }, detail ? 40000 : 8000, detail ? 1_500_000 : 250_000)
}

if (import.meta.main) { build(false); build(true) }
