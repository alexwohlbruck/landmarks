/**
 * West Market Street United Methodist Church, 302 West Market Street,
 * Greensboro, North Carolina. S. W. Foulk, 1893 on. Original procedural
 * geometry, CC0-1.0.
 *
 *   bun generators/gso-market-street-church.ts
 *
 * Writes the low and the detail model, and exports the opening helpers that
 * gso-first-presbyterian.ts shares. Frame: x along Market Street, y north
 * (bearing 2.85), metres about the middle of OSM way/325370759. Heights in this
 * file are above 250.80 m on the map's terrain; the model is written from Z0,
 * the lowest ground under it (the north-east corner). Market Street is 1.3 m
 * higher, as the granite base shows: 2 ft high in front, 8 ft at the east.
 *
 * PLAN: OSM outline (within 0.4 m of the photos) and NC OneMap orthophotos for
 *   the roofs: a square pyramid over the sanctuary, a long roof running west,
 *   and gables to the south, east and west.
 * HEIGHTS (no lidar covers Greensboro): camera fit of six photos solved
 *   together (S twice, SE twice, SW twice; residuals mostly under 5 px), and a
 *   seventh, from the west, placed on the result: tower eaves 29.3, roof 36.2,
 *   cross 39.6, gables 17.8 to 18.95, turrets 18.45 and 18.87; each +/- 0.4,
 *   less between each other. The cameras come out at eye height over the
 *   terrain. The nomination's "approximately 85 feet" for the bell tower is
 *   its height to the eaves here (26.5 m over Market Street). Its 40 ft for
 *   the east wall's peak does not fit any photo (17 m measured): not used. Its
 *   13 ft cross reads 3.3 m above the gilt foot that hides its base.
 * FOLLOWS A SEEN SIDE: the tower's north face has the belfry of the other three.
 * NOT SEEN: the north wall, hidden by the building of 1962 behind it (plain
 *   here; the nomination gives it three windows), and the inside of the porch,
 *   whose three doors under glazed lights are the nomination's.
 * FROM THE AERIALS ONLY: the pale flat roof north of the ridge and the dark
 *   cross on it, height +/- 0.5.
 * LEFT OUT: the lawn sculpture "Trinity" (a separate work, OSM
 *   node/8558459714), the four electric crosses the nomination hangs on the
 *   tower (gone in 2015 and 2019 photos), the church's sign on its own stone
 *   piers, planters, downpipes, pictures in the stained glass, the datestone's
 *   lettering, the carving on the kneelers.
 *
 * COLOUR: brick, granite, slate and copper from sunlit photos of 2019. The
 *   tower's slate is darker than the rest; the stair windows are turquoise.
 * METAL: the cross, "bronze and aluminum" (nomination), smooth and gold, pale
 *   in sun and dark under cloud. The copper is green and weathered: matte.
 *   In the low model the cross takes the granite's cream, to keep the belfry
 *   openings dark within six materials.
 *
 * PHOTOS (evidence), https://commons.wikimedia.org/wiki/File:...
 *   Warren LeMay, CC0 (2 Sept 2019): West_Market_Street_United_Methodist_
 *     Church,_Greensboro,_NC_(...).jpg: 48992711148, 48992712978, 48992713128,
 *     48992713343, 48993249776, 48993251931
 *   Upstateherd, CC BY-SA 3.0 (2015): West_Market_Street_Methodist_Episcopal_Church.jpg
 * Aerials: NC OneMap, terms: free and unrestricted use.
 * Nomination: https://files.nc.gov/ncdcr/nr/GF0086.pdf
 */
import { ShapeUtils, Vector2 } from 'three'
import { Kit, type Wall, type XY } from './dur-hill-building'
import { facing, rect } from './gso-preyer-courthouse'
import { length, plate, turned } from './gso-woolworth'
import type { Pt } from './lettering'
import type { Part, V3 } from './mesh'
import { PALETTE, finish } from './palette'

// ---- Shared with gso-first-presbyterian.ts: openings of any outline

const arc = (cx: number, cz: number, rx: number, rz: number, a0: number, a1: number, n: number): Pt[] =>
  Array.from({ length: n + 1 }, (_, i) => { const a = a0 + ((a1 - a0) * i) / n; return [cx + rx * Math.cos(a), cz + rz * Math.sin(a)] })
/** Outlines of openings, counter-clockwise from the bottom left: half width h, from z0 to the top z1. */
export const square = (s: number, h: number, z0: number, z1: number): Pt[] => [[s - h, z0], [s + h, z0], [s + h, z1], [s - h, z1]]
export const round = (s: number, h: number, z0: number, z1: number, n = 8): Pt[] => [[s - h, z0], [s + h, z0], ...arc(s, z1 - h, h, h, 0, Math.PI, n)]
export function pointed(s: number, h: number, z0: number, z1: number, rise = h * 1.3, n = 4): Pt[] {
  const R = (h * h + rise * rise) / (2 * h), z = z1 - rise, a = Math.atan2(rise, R - h)
  const right = arc(s + h - R, z, R, R, 0, a, n)
  return [[s - h, z0], [s + h, z0], ...right, ...right.slice(0, n).reverse().map(([x, y]): Pt => [2 * s - x, y])]
}
/** A wall panel with holes in it, at depth d. */
export function pierced(p: Part, w: Wall, ring: Pt[], holes: Pt[][], d = 0) {
  const v = (q: Pt[]) => q.map(([x, y]) => new Vector2(x, y)), all = [ring, ...holes].flat()
  for (const [a, b, c] of ShapeUtils.triangulateShape(v(ring), holes.map(v))) {
    const [A, B, C] = [all[a], all[b], all[c]], t = (B[0] - A[0]) * (C[1] - A[1]) - (B[1] - A[1]) * (C[0] - A[0])
    if (Math.abs(t) < 1e-9) continue
    const [P, Q, R] = [w.p(...A, d), w.p(...B, d), w.p(...C, d)]
    if (t > 0) p.tri(P, Q, R); else p.tri(P, R, Q)
  }
}
/** The sides of a hole, from depth d0 (deep) out to d1. */
export function reveal(p: Part, w: Wall, ring: Pt[], d0: number, d1 = 0) {
  ring.forEach((a, i) => { const b = ring[(i + 1) % ring.length]; if (Math.hypot(a[0] - b[0], a[1] - b[1]) > 1e-6) p.quad(w.p(...a, d1), w.p(...b, d1), w.p(...b, d0), w.p(...a, d0)) })
}
/** The band between two outlines with the same number of corners: round an opening without its foot, all the way round, or along an open line. */
export function band(p: Part, w: Wall, inner: Pt[], outer: Pt[], d: number, back = d, run: boolean | 'line' = false) {
  const n = inner.length
  for (let i = run ? 0 : 1; i < (run === 'line' ? n - 1 : n); i++) {
    const j = (i + 1) % n
    p.quad(w.p(...inner[i], d), w.p(...outer[i], d), w.p(...outer[j], d), w.p(...inner[j], d))
    if (back !== d) p.quad(w.p(...outer[i], back), w.p(...outer[j], back), w.p(...outer[j], d), w.p(...outer[i], d))
  }
}
/** Two rings with the same number of corners joined by a skin, skipping slivers. */
export function skin(p: Part, a: V3[], b: V3[]) {
  const far = (u: V3, v: V3) => Math.hypot(u[0] - v[0], u[1] - v[1], u[2] - v[2]) > 1e-6
  a.forEach((p0, i) => {
    const j = (i + 1) % a.length, p1 = a[j], q0 = b[i], q1 = b[j]
    if (far(p0, p1)) p.tri(p0, p1, far(q0, q1) ? q1 : q0)
    if (far(q0, q1)) p.tri(p0, q1, q0)
  })
}
export type Hole = { at: Pt[]; m?: string; depth?: number }
/** A wall of the given outline with windows: set back in the detail model, flush panels in the low one. */
export function glazed(w: Wall, m: string, ring: Pt[], holes: Hole[], depth = 0.25, d = 0) {
  const k = w.k
  if (!k.detail) { pierced(k.parts[m], w, ring, [], d); for (const h of holes) pierced(k.parts[h.m ?? 'window'], w, h.at, [], d + 0.03); return }
  pierced(k.parts[m], w, ring, holes.map((h) => h.at), d)
  for (const h of holes) { reveal(k.parts[m], w, h.at, d - (h.depth ?? depth), d); pierced(k.parts[h.m ?? 'window'], w, h.at, [], d - (h.depth ?? depth)) }
}
/** A sloping coping along a gable, from a to b, its lower edge t below. */
export function coping(p: Part, w: Wall, a: Pt, b: Pt, t: number, d0: number, d1: number) {
  plate(p, w, [a, b, [b[0], b[1] - t], [a[0], a[1] - t]], d1, d0, true)
}

// ---- The church

const Z0 = 1.35
/** Tower: centre and half sizes. */
const TX = -0.95, TY = -9.25, TW = 3.6, TD = 3
const EAVE = 29.25
/** Turrets: west and south-east. */
const W: XY = [-11.63, -7.43], S: XY = [15.84, -9.87], WR = 4.2, SR = 2.25
const RY = 3.24, RIDGE = 18.75, FALL = 0.95
/** Pyramid over the sanctuary. */
const PX = 8.4, PY = 3.2, PZ = 21.3, EV = 11.25

function build(detail: boolean) {
  const base = {
    brick: finish('red-brick', 0x855a4a), stone: finish('mount-airy-granite', 0xe6dcc8), slate: finish('grey-green-slate', 0xa0a397),
    window: { ...PALETTE.window, color: 0x66787a }, patina: { ...PALETTE.patina, color: 0x97cbb6 }, dark: finish('dark-louvres', 0x443c3b),
  }
  const k = new Kit(detail ? {
    ...base, shade: finish('tower-slate', 0x757c82), teal: { ...PALETTE.window, name: 'window-2', color: 0x3f8c8c }, gold: finish('gold-cross', 0xe8bd62, 0.42, 1),
    terra: finish('orange-terracotta', 0x9c5440), oak: finish('oak-doors', 0x8d6748), lantern: finish('neon-lantern', 0xf0dca6, 0.6),
  } : base, 'brick', detail)
  if (!detail) Object.assign(k.parts, { shade: k.parts.slate, teal: k.parts.window, gold: k.parts.stone, terra: k.parts.brick, oak: k.parts.dark, lantern: k.parts.stone })
  const P = k.parts, seg = detail ? 8 : 5
  const V = (x: number, y: number, z: number): V3 => [x, y, z]

  /** Rock-faced sill, and a lintel over a square window. */
  const sill = (w: Wall, s: number, h: number, z: number) => { if (detail) w.block('stone', s - h - 0.12, s + h + 0.12, z - 0.16, z, 0, 0.12, true) }
  const lintel = (w: Wall, s: number, h: number, z: number) => { if (detail) w.block('stone', s - h - 0.18, s + h + 0.18, z, z + 0.32, 0, 0.1, true); else w.rect('stone', s - h - 0.15, s + h + 0.15, z, z + 0.35, 0.05) }
  /** The bars of a stained-glass window: transoms, and a mullion in the wider ones. */
  const bars = (w: Wall, s: number, h: number, zs: number[], z0 = 0, z1 = 0, d = -0.2) => {
    if (!detail) return
    for (const z of zs) w.rect('stone', s - h, s + h, z - 0.035, z + 0.035, d)
    if (z1 > z0) w.rect('stone', s - 0.035, s + 0.035, z0, z1, d + 0.005)
  }

  // ---- Tower
  const faces = [facing(k, 's', -(TY - TD), TX), facing(k, 'e', TX + TW, TY), facing(k, 'n', TY + TD, TX), facing(k, 'w', -(TX - TW), TY)]
  faces.forEach((w, i) => {
    const long = i % 2 === 0, L = long ? TW : TD, off = long ? 1.77 : 1.4, sh = long ? 0.42 : 0.36, ch = long ? 0.54 : 0.46
    const holes: Hole[] = [-1, 0, 1].map((e) => ({ at: round(e * off, e ? sh : ch, 17.09, e ? 24.8 : 24.95, seg), m: 'dark', depth: 0.35 }))
    if (i === 0) {
      for (const e of [-1, 0, 1]) { holes.push({ at: square(e * 1.77, e ? 0.44 : 0.59, 11.51, 15.14) }); lintel(w, e * 1.77, e ? 0.44 : 0.59, 15.14); sill(w, e * 1.77, e ? 0.44 : 0.59, 11.51); bars(w, e * 1.77, e ? 0.44 : 0.59, [12.9, 14.2]) }
      for (const [s, h, a, b] of [[-1.85, 0.43, 7.28, 9.75], [0, 0.6, 6.1, 8.7], [1.8, 0.42, 4.95, 7.46], [-1.85, 0.42, 3.5, 5.6]]) { holes.push({ at: round(s, h, a, b, seg), m: 'teal' }); sill(w, s, h, a); bars(w, s, h, [a + 0.8]) }
    }
    // South end of the east face, and the west face, as the photos show them; s runs north on the east face and south on the west.
    if (i === 1) {
      holes.push({ at: square(-1.5, 0.5, 11.5, 15.05) }, { at: round(-1.88, 0.4, 8.0, 10.2, seg), m: 'teal' }, { at: round(-1.88, 0.4, 4.88, 6.55, seg), m: 'teal' })
      lintel(w, -1.5, 0.5, 15.05); sill(w, -1.5, 0.5, 11.5); sill(w, -1.88, 0.4, 8); sill(w, -1.88, 0.4, 4.88)
    }
    if (i === 3) { holes.push({ at: round(-0.1, 0.55, 8.2, 10.56, seg), m: 'teal' }, { at: square(1.76, 0.5, 2.75, 4.95), m: 'terra' }); sill(w, -0.1, 0.55, 8.2) }
    if (i !== 2) w.block('stone', -L, L, Z0, 3.2, 0, 0.12)
    if (i === 0) w.rect('stone', 2.85, 3.5, 3.85, 4.5, 0.03)
    if (detail) {
      // Corner piers stand a little proud of the bays; a corbel table closes the bay.
      const b = L - 0.68, d = -0.1
      glazed(w, 'brick', square(0, b, Z0, 26.9), holes, 0.25, d)
      for (const e of [-1, 1]) { const [p, q] = e < 0 ? [-L, -b] : [b, L]; w.rect('brick', p, q, Z0, 26.9); w.cross('brick', e * b, Z0, 26.9, d, 0, e < 0) }
      w.rect('brick', -L, L, 26.9, EAVE)
      const n = Math.round((2 * b) / 0.42)
      for (let j = 0; j < n; j++) { const s = -b + ((j + 0.5) * 2 * b) / n; w.block('brick', s - 0.11, s + 0.11, 26.35, 26.9, d, 0, true) }
      w.level('dark', -b, b, 26.9, d, 0, false)
      for (const e of [-1, 0, 1]) {
        const h = e ? sh : ch
        for (let z = 17.3; z < 24.3; z += 0.35) P.oak.quad(w.p(e * off - h, z, -0.36), w.p(e * off + h, z, -0.36), w.p(e * off + h, z + 0.08, -0.42), w.p(e * off - h, z + 0.08, -0.42))
        w.block('stone', e * off - h - 0.14, e * off + h + 0.14, 16.92, 17.09, d, 0.05, true)
      }
      // Terracotta impost band between the belfry arches.
      const cuts = [-b, -off - sh, -off + sh, -ch, ch, off - sh, off + sh, b]
      for (let j = 0; j < 8; j += 2) w.block('terra', cuts[j], cuts[j + 1], 23.95, 24.15, d, -0.02, true)
      // Frieze, then brackets in the shadow of the eaves.
      w.block('terra', -L - 0.06, L + 0.06, 28.12, 28.6, 0, 0.06, true)
      w.block('dark', -L - 0.1, L + 0.1, 28.6, EAVE, 0, 0.1)
      const m = long ? 9 : 8
      for (let j = 0; j < m; j++) { const s = -L + 0.75 + (j * (2 * L - 1.5)) / (m - 1); w.block('patina', s - 0.07, s + 0.07, 28.98, EAVE - 0.02, 0.1, 0.34, true) }
    } else {
      glazed(w, 'brick', square(0, L, Z0, EAVE), holes)
      w.block('dark', -L - 0.1, L + 0.1, 28.45, EAVE, 0, 0.1, true)
    }
  })
  {
    const c = (hx: number, hy: number, z: number) => rect(TX - hx, TX + hx, TY - hy, TY + hy).map(([x, y]) => V(x, y, z))
    const eave = c(TW + 0.55, TD + 0.55, EAVE), top = c(0.62, 0.12, 36.2)
    P.dark.cap(eave, false); skin(P.shade, eave, c(TW + 0.55, TD + 0.55, EAVE + 0.12)); skin(P.shade, c(TW + 0.55, TD + 0.55, EAVE + 0.12), c(3.02, 2.45, 29.85)); skin(P.shade, c(3.02, 2.45, 29.85), top); P.stone.cap(top, true)
    // Weathered copper on the hips.
    if (detail) for (let i = 0; i < 4; i++) {
      const a = c(3.02, 2.45, 29.9)[i], b = top[i], dx = Math.sign(a[0] - TX) * 0.07, dy = Math.sign(a[1] - TY) * 0.07
      const r = (p: V3): V3[] => [V(p[0] + dx * 1.2, p[1] - dy, p[2] - 0.08), V(p[0] + dx, p[1] + dy, p[2] + 0.12), V(p[0] - dx, p[1] + dy * 1.2, p[2] - 0.08)]
      const [p, q] = [r(a), r(b)], flip = dx * dy > 0
      for (let j = 0; j < 2; j++) if (flip) P.patina.quad(p[j], p[j + 1], q[j + 1], q[j]); else P.patina.quad(p[j + 1], p[j], q[j], q[j + 1])
    }
  }
  for (const sx of [-1, 1]) for (const sy of [-1, 1]) {
    const x = TX + sx * 3.34, y = TY + sy * 2.8
    k.box(rect(x - 0.62, x + 0.62, y - 0.62, y + 0.62), 28.9, 29.6, 'patina', 'patina', true)
    turned(P.patina, [x, y], detail ? [[0.6, 29.6], [0.47, 29.9], [0.45, 31.0], [0.51, 31.0], [0.51, 31.12], [0.03, 31.95]] : [[0.52, 29.6], [0.5, 31.1], [0.03, 31.95]], detail ? 10 : 6, false)
  }
  // Cross on its foot, facing Market Street.
  turned(P.gold, [TX, TY], [[0.62, 36.15], [0.55, 36.3], [0.22, 36.75]], 4, false)
  {
    const w = facing(k, 's', -TY, TX), t = detail ? 0.16 : 0.22
    length(w, 'gold', -t, t, 36.6, 39.6, -t, t); w.cross('gold', -t, 36.6, 39.6, -t, t, false); w.cross('gold', t, 36.6, 39.6, -t, t, true)
    for (const [a, b] of [[-1.2, -t], [t, 1.2]]) { w.block('gold', a, b, 38.55, 38.55 + 2 * t, -t, t, true); w.behind('gold', a, b, 38.55, 38.55 + 2 * t, -t) }
  }

  // ---- Turrets: rings of facets, with a facet for each window
  type Light = [angle: number, half: number, z0: number, z1: number, kind: 'round' | 'square']
  const drum = ([cx, cy]: XY, R: number, from: number, to: number, z1: number, lights: Light[], gap: number) => {
    const rad = Math.PI / 180, marks = new Map<number, Light[]>()
    for (const l of lights) marks.set(l[0], [...(marks.get(l[0]) ?? []), l])
    const as = [...marks.keys()].sort((a, b) => a - b), ends: number[] = [from]
    const fill = (b: number) => { const a = ends[ends.length - 1], n = Math.max(1, Math.round((b - a) / gap)); for (let i = 1; i <= n; i++) ends.push(a + ((b - a) * i) / n) }
    const at = (a: number): XY => [cx + R * Math.cos(a * rad), cy + R * Math.sin(a * rad)]
    const glassy: [number, number][] = []
    for (const a of as) { const h = (Math.asin((Math.max(...marks.get(a)!.map((l) => l[1])) + 0.12) / R) / rad); fill(a - h); glassy.push([ends.length - 1, a]); ends.push(a + h) }
    fill(to)
    for (let i = 0; i + 1 < ends.length; i++) {
      const w = k.wall(at(ends[i]), at(ends[i + 1])), g = glassy.find((q) => q[0] === i), ls = g ? marks.get(g[1])! : [], m = w.L / 2
      glazed(w, 'brick', [[0, Z0], [w.L, Z0], [w.L, z1], [0, z1]], ls.map(([, h, a, b, kind]) => ({ at: kind === 'round' ? round(m, h, a, b, seg) : square(m, h, a, b) })), 0.2)
      for (const [, h, a, b, kind] of ls) { sill(w, m, h, a); bars(w, m, h, [a + 0.62], 0, 0, -0.15); if (kind === 'square') lintel(w, m, h, b) }
    }
    return ends.map(at)
  }
  const collar = (pts: XY[], [cx, cy]: XY, R: number, prof: [number, number][], m: string, loop: boolean) => {
    const ringAt = ([r, z]: [number, number]) => pts.map(([x, y]) => V(cx + ((x - cx) * r) / R, cy + ((y - cy) * r) / R, z))
    for (let j = 0; j + 1 < prof.length; j++) { const a = ringAt(prof[j]), b = ringAt(prof[j + 1]); for (let i = 0; i + (loop ? 0 : 1) < pts.length; i++) { const n = (i + 1) % pts.length; P[m].quad(a[i], a[n], b[n], b[i]) } }
  }
  const gap = detail ? 16 : 36
  // The west turret is open to the north, where straight walls run back to the nave.
  const west = drum(W, WR, 180, 360, 11.1, [[215, 0.55, 8.28, 10.4, 'round'], [270, 0.55, 8.28, 10.4, 'round'], [325, 0.55, 8.28, 10.4, 'round'], [215, 0.55, 4.6, 6.65, 'square'], [270, 0.55, 4.6, 6.65, 'square'], [325, 0.55, 4.6, 6.65, 'square']], gap)
  const we = k.wall([W[0] - WR, -5.2], [W[0] - WR, W[1]]), ee = k.wall([W[0] + WR, W[1]], [W[0] + WR, -5.2])
  glazed(we, 'brick', [[0, Z0], [we.L, Z0], [we.L, 11.1], [0, 11.1]], [{ at: round(1.5, 0.5, 8.28, 10.4, seg) }, { at: square(1.5, 0.5, 4.6, 6.65) }], 0.2); lintel(we, 1.5, 0.5, 6.65); sill(we, 1.5, 0.5, 8.28); sill(we, 1.5, 0.5, 4.6)
  ee.rect('brick', 0, ee.L, Z0, 11.1)
  const cornice: [number, number][] = detail ? [[WR, 10.95], [WR + 0.12, 11.05], [WR + 0.12, 11.25], [WR + 0.34, 11.45], [WR + 0.34, 11.62]] : [[WR, 11.0], [WR + 0.34, 11.3], [WR + 0.34, 11.62]]
  collar(west, W, WR, cornice, 'stone', false)
  for (const w of [we, ee]) for (let j = 0; j + 1 < cornice.length; j++) { const [a, b] = [cornice[j], cornice[j + 1]]; P.stone.quad(w.p(0, a[1], a[0] - WR), w.p(w.L, a[1], a[0] - WR), w.p(w.L, b[1], b[0] - WR), w.p(0, b[1], b[0] - WR)) }
  collar(west, W, WR, [[WR, 3.3], [WR + 0.14, 3.2], [WR + 0.14, Z0]].reverse() as [number, number][], 'stone', false)
  {
    // Half cone, and the roof that carries its ridge back to the nave.
    const r = WR + 0.36, z = 11.62, tip = V(W[0], W[1], 18.2)
    const e = west.map(([x, y]) => V(W[0] + ((x - W[0]) * r) / WR, W[1] + ((y - W[1]) * r) / WR, z))
    for (let i = 0; i + 1 < e.length; i++) P.slate.tri(e[i], e[i + 1], tip)
    P.slate.quad(V(W[0] - r, 5, z), V(W[0] - r, W[1], z), tip, V(W[0], 5, 18.2)); P.slate.quad(V(W[0] + r, W[1], z), V(W[0] + r, 5, z), V(W[0], 5, 18.2), tip)
    turned(P.patina, W, detail ? [[0.5, 17.55], [0.16, 18.35], [0.06, 18.45], [0.05, 19.4]] : [[0.5, 17.55], [0.06, 18.5]], detail ? 8 : 5, false)
    if (detail) turned(P.patina, W, [[0.02, 18.9], [0.14, 19.0], [0.02, 19.1]], 6, false)
  }
  const se = drum(S, SR, 170, 530, 11.9, [[226, 0.38, 8.0, 10.1, 'round'], [226, 0.38, 5.05, 6.47, 'square'], [311, 0.46, 5.88, 8.9, 'round']], gap)
  se.pop()
  collar(se, S, SR, detail ? [[SR, 11.6], [SR + 0.1, 11.7], [SR + 0.1, 11.9], [SR + 0.32, 12.05], [SR + 0.32, 12.2]] : [[SR, 11.7], [SR + 0.32, 11.95], [SR + 0.32, 12.2]], 'stone', true)
  if (detail) collar(se, S, SR, [[SR, 10.6], [SR + 0.07, 10.66], [SR + 0.07, 10.82], [SR, 10.88]], 'terra', true)
  collar(se, S, SR, [[SR + 0.14, Z0], [SR + 0.14, 3.2], [SR, 3.32]], 'stone', true)
  { const e = se.map(([x, y]) => V(S[0] + ((x - S[0]) * (SR + 0.34)) / SR, S[1] + ((y - S[1]) * (SR + 0.34)) / SR, 12.2)); e.forEach((a, i) => P.slate.tri(a, e[(i + 1) % e.length], V(S[0], S[1], 18.6))) }
  turned(P.patina, S, detail ? [[0.38, 17.75], [0.12, 18.75], [0.05, 18.87], [0.05, 19.9]] : [[0.38, 17.75], [0.05, 19.0]], detail ? 8 : 5, false)
  if (detail) turned(P.patina, S, [[0.02, 19.3], [0.13, 19.4], [0.02, 19.5]], 6, false)

  // ---- South gable over the porch
  const GX = 8.1, gy = 9.36, g = facing(k, 's', gy, GX), slope = 1.225
  const bigTop = (s: number, h: number, z0: number, z1: number, rise: number, foot: number, n: number): Pt[] => [
    ...arc(s - h + foot, z0 + foot, foot, foot, Math.PI, 1.5 * Math.PI, 2), ...arc(s + h - foot, z0 + foot, foot, foot, 1.5 * Math.PI, 2 * Math.PI, 2), ...arc(s, z1 - rise, h, rise, 0, Math.PI, n)]
  /** The broad window of a gable under its granite arch. */
  const great = (w: Wall, s: number, h: number, z0: number, z1: number) => {
    const n = detail ? 10 : 6, rise = 0.95, a = arc(s, z1 - rise, h + 0.06, rise + 0.06, 0, Math.PI, n), b = arc(s, z1 - rise, h + 0.62, rise + 0.66, 0, Math.PI, n)
    const A: Pt[] = [a[0], ...a], B: Pt[] = [a[0], ...b]
    const d = detail ? 0.12 : 0.05
    for (let i = 1; i < A.length - 1; i++) { P.stone.quad(w.p(...A[i], d), w.p(...B[i], d), w.p(...B[i + 1], d), w.p(...A[i + 1], d)); if (detail) P.stone.quad(w.p(...B[i], 0), w.p(...B[i + 1], 0), w.p(...B[i + 1], d), w.p(...B[i], d)) }
    if (detail) {
      for (const e of [0, n]) { const [p, q] = [a[e], b[e]].sort((u, v) => u[0] - v[0]); P.stone.quad(w.p(...p, 0), w.p(...q, 0), w.p(...q, d), w.p(...p, d)) }
      for (const e of [-1, 1]) plate(P.stone, w, [[s + e * (h + 0.14), z0 - 0.12], [s + e * (h + 0.14), z0 + 0.75], [s + e * h, z0 + 0.6], [s + e * (h - 0.14), z0 + 0.14], [s + e * (h - 0.55), z0], [s + e * (h - 0.55), z0 - 0.12]], 0.06)
      for (const e of [-0.34, 0.34]) w.rect('stone', s + e * h - 0.04, s + e * h + 0.04, z0, z1 - 0.06, -0.18)
      for (const f of [0.28, 0.72]) w.rect('stone', s - h, s + h, z0 + f * (z1 - z0) - 0.04, z0 + f * (z1 - z0) + 0.04, -0.185)
    }
    return bigTop(s, h, z0, z1, rise, 0.5, n)
  }
  const L = TX + TW - GX, R = 5.4, apex = 17.45
  {
    const holes: Hole[] = [{ at: round(0, 0.32, 12.93, 14.7, seg) }, { at: great(g, 0, 1.83, 8.43, 10.75), depth: 0.22 }, ...[-1, 1].map((e) => ({ at: round(e * 3.66, 0.58, 8.5, 10.6, seg) }))]
    const ring: Pt[] = [[L, 7], [R, 7], [R, apex - slope * R], [0, apex], [L, apex + slope * L]]
    glazed(g, 'brick', ring, holes)
    sill(g, 0, 0.32, 12.93); for (const e of [-1, 1]) bars(g, e * 3.66, 0.58, [9.1, 9.9])
    const f = (s: number): Pt => [s, apex + 0.35 - slope * Math.abs(s)]
    coping(P.stone, g, f(-5.15), f(0), 0.48, -0.4, 0.14); coping(P.stone, g, f(0), f(5.15), 0.48, -0.4, 0.14)
    for (const e of [-1, 1]) if (detail || e < 0) g.block('stone', e * 5.15 - 0.3, e * 5.15 + 0.3, 10.75, 11.95, -0.3, 0.2, true)
    // Apex stone, its top rounded.
    plate(P.stone, g, [[-0.42, 17.1], [0.42, 17.1], ...arc(0, 17.62, 0.42, 0.3, 0, Math.PI, detail ? 6 : 3)], 0.18, -0.42, true)
    // Roof back into the pyramid.
    for (const e of [-1, 1]) {
      const a = V(GX, -gy + 0.05, apex), b = V(GX, 0.5, apex), c = V(GX + e * 5.6, 0.5, apex - slope * 5.6), d = V(GX + e * 5.6, -gy + 0.05, apex - slope * 5.6)
      if (e > 0) P.slate.quad(d, c, b, a); else P.slate.quad(a, b, c, d)
    }
    k.wall([GX + R, -gy], [GX + R, -5]).rect('brick', 0, 4.36, 7, apex - slope * R)
  }
  // ---- Porch: three granite arches, a copper pent roof with a wavy edge, steps
  {
    const py = 9.63, w = facing(k, 's', py, GX), floor = 3.42, arches: [number, number, number][] = [[-3.66, 0.96, 5.66], [0, 1.74, 6.3], [3.66, 0.96, 5.66]]
    const n = detail ? 12 : 6, holes = arches.map(([s, h, z]) => round(s, h, floor, z, n))
    if (detail) {
      const D = -2.4, back = w.out(D)
      pierced(P.brick, w, [[L, Z0], [R, Z0], [R, 8.3], [L, 8.3]], holes)
      holes.forEach((h) => reveal(P.stone, w, h, -0.7))
      w.level('stone', L, R, floor, D, -0.7); w.level('dark', L, R, 6.6, D, -0.7, false); w.behind('dark', L, R, floor, 6.6, -0.7 - 0.001)
      back.rect('dark', L, R, floor, 6.6); w.cross('dark', L, floor, 6.6, D, -0.7, true); w.cross('dark', R, floor, 6.6, D, -0.7, false)
      for (const s of [-3.66, 0, 3.66]) { for (const e of [-0.42, 0.42]) back.rect('oak', s + e - 0.4, s + e + 0.4, floor, 5.6, 0.03); back.rect('window', s - 0.82, s + 0.82, 5.68, 6.35, 0.03) }
      // Iron gates across the arches.
      for (const [s, h] of arches) { const z = h > 1 ? 4.95 : 4.9, m = Math.round(h / 0.18); w.rect('dark', s - h, s + h, z - 0.14, z - 0.08, -0.35); w.rect('dark', s - h, s + h, floor + 0.08, floor + 0.15, -0.35); for (let i = 0; i <= m; i++) { const x = s - h + 0.04 + (i * (2 * h - 0.08)) / m; w.rect('dark', x - 0.025, x + 0.025, floor + 0.05, z + 0.12, -0.345) } }
    } else { pierced(P.brick, w, [[L, Z0], [R, Z0], [R, 8.3], [L, 8.3]], []); for (const h of holes) pierced(P.dark, w, h, [], 0.03) }
    // Rock-faced voussoirs on granite piers.
    arches.forEach(([s, h, z]) => {
      const t = s ? 0.72 : 0.8, spring = z - h, a = arc(s, spring, h, h, 0, Math.PI, n), b = arc(s, spring, h + t, h + t, 0, Math.PI, n), d = s ? 0.1 : 0.14
      const ok = (q: Pt) => [Math.max(L, Math.min(R, q[0])), q[1]] as Pt
      for (let i = 0; i < n; i++) {
        P.stone.quad(w.p(...a[i], d), w.p(...ok(b[i]), d), w.p(...ok(b[i + 1]), d), w.p(...a[i + 1], d))
        if (detail) { P.stone.quad(w.p(...ok(b[i]), 0), w.p(...ok(b[i + 1]), 0), w.p(...ok(b[i + 1]), d), w.p(...ok(b[i]), d)); P.stone.quad(w.p(...a[i], d), w.p(...a[i + 1], d), w.p(...a[i + 1], 0), w.p(...a[i], 0)) }
      }
    })
    for (const [a, b] of [[L, -4.62], [-2.7, -1.74], [1.74, 2.7], [4.62, R]]) { w.block('stone', a, b, Z0, 4.7, 0, 0.1); if (detail) w.block('stone', a, b, 4.42, 4.6, 0.1, 0.18, true) }
    w.block('stone', L, R, Z0, floor, 0, 0.1)
    // The pent roof: from the wall's string course down to an edge that lifts over the middle arch.
    const edge = (s: number) => 7.02 + 0.5 * (Math.abs(s) < 3.3 ? 0.5 + 0.5 * Math.cos((Math.PI * s) / 3.3) : 0), m = detail ? 26 : 10, D = 0.75
    for (let i = 0; i < m; i++) {
      const a = L + ((R - L) * i) / m, b = L + ((R - L) * (i + 1)) / m
      P.patina.quad(w.p(a, edge(a), D), w.p(b, edge(b), D), w.p(b, 8.3, -0.2), w.p(a, 8.3, -0.2))
      P.patina.quad(w.p(a, edge(a) - 0.12, D), w.p(b, edge(b) - 0.12, D), w.p(b, edge(b), D), w.p(a, edge(a), D))
      P.brick.quad(w.p(b, edge(b) - 0.12, D), w.p(a, edge(a) - 0.12, D), w.p(a, edge(a) - 0.12, 0), w.p(b, edge(b) - 0.12, 0))
      // Rolls of the copper tiles.
      if (detail) { const s = (a + b) / 2, z = edge(s), r = 0.07; P.patina.quad(w.p(s - r, z, D + 0.02), w.p(s, z + 0.09, D + 0.02), w.p(s, 8.36, -0.2), w.p(s - r, 8.28, -0.2)); P.patina.quad(w.p(s, z + 0.09, D + 0.02), w.p(s + r, z, D + 0.02), w.p(s + r, 8.28, -0.2), w.p(s, 8.36, -0.2)) }
    }
    for (const e of [L, R]) P.patina.tri(...(e < 0 ? [w.p(e, 8.3, -0.2), w.p(e, edge(e) - 0.12, 0), w.p(e, edge(e), D)] : [w.p(e, edge(e), D), w.p(e, edge(e) - 0.12, 0), w.p(e, 8.3, -0.2)]) as [V3, V3, V3])
    g.block('stone', L, R, 8.26, 8.43, 0, 0.12)
    // Steps between low cheeks with lamps on them.
    const c = detail ? 7 : 3, low = 2.3, r = (floor - low) / c
    for (let i = 0; i < c; i++) { const z = floor - i * r, d = 0.1 + i * (2.1 / c); w.rect('stone', -2.05, 2.05, z - r, z, d + 2.1 / c); w.level('stone', -2.05, 2.05, z, d, d + 2.1 / c) }
    w.rect('stone', -2.05, 2.05, Z0, low, 2.2)
    for (const e of [-2.25, 2.25]) {
      w.block('stone', e - 0.25, e + 0.25, Z0, 3.5, 0.1, 1.15); plate(P.stone, k.wall([GX + e - 0.2, -py - 1.15], [GX + e - 0.2, -py - 2.15]), [[0, Z0], [1.15, Z0], [1.15, 2.2], [0, 3.4]], 0.0, -0.4, true)
      const [x, y] = w.p(e, 0, 0.85)
      if (detail) { turned(P.dark, [x, y], [[0.16, 3.5], [0.14, 3.7], [0.05, 3.85], [0.05, 4.35], [0.14, 4.42]], 6); turned(P.lantern, [x, y], [[0.1, 4.42], [0.17, 4.82]], 6, false); turned(P.dark, [x, y], [[0.21, 4.8], [0.04, 5.0], [0.02, 5.1]], 6) }
    }
  }

  // ---- Nave running west, its gable, and the link behind the tower
  const roofZ = (y: number) => RIDGE - FALL * Math.abs(y - RY)
  {
    const wx = 19.0, w = facing(k, 'w', wx, 0) // s runs south
    const cs = [-10.06, -6.39, -3.77, -0.1, 3.65]
    const holes: Hole[] = [{ at: round(-RY, 0.32, 12.35, 14.75, seg) }, ...[-6.45, -0.15].map((s) => ({ at: round(s, 0.32, 12.32, 14.05, seg) })), ...cs.map((s) => ({ at: round(s, 0.62, 8.15, 10.2, seg) })), ...cs.slice(1).map((s) => ({ at: square(s, 0.62, 4.4, 6.6) }))]
    glazed(w, 'brick', [[-11.7, Z0], [5.2, Z0], [5.2, roofZ(-5.2)], [-RY, RIDGE], [-11.7, roofZ(11.7)]], holes)
    for (const s of cs) { lintel(w, s, 0.62, 6.6); sill(w, s, 0.62, 8.15); bars(w, s, 0.62, [8.75, 9.5]); if (s > -10) { sill(w, s, 0.62, 4.4); bars(w, s, 0.62, [5.1]) } }
    sill(w, -RY, 0.32, 12.35); sill(w, -6.45, 0.32, 12.32); sill(w, -0.15, 0.32, 12.32)
    const f = (y: number): Pt => [-y, roofZ(y) + 0.32]
    coping(P.stone, w, f(11.9), f(RY), 0.45, -0.4, 0.14); coping(P.stone, w, f(RY), f(-5.4), 0.45, -0.4, 0.14)
    for (const s of [-11.8, 5.3]) w.block('stone', s - 0.3, s + 0.3, 9.85, 10.95, -0.35, 0.2, true)
    plate(P.stone, w, [[-RY - 0.45, 18.4], [-RY + 0.45, 18.4], ...arc(-RY, 18.9, 0.45, 0.28, 0, Math.PI, detail ? 6 : 3)], 0.18, -0.42, true)

    const ys = -5.5, yn = 12.0, x0 = -wx + 0.05, x1 = 7
    P.slate.quad(V(x0, ys, roofZ(ys)), V(-7, ys, roofZ(ys)), V(-7, RY, RIDGE), V(x0, RY, RIDGE)); P.slate.quad(V(-7.5, -6.3, roofZ(-6.3)), V(x1, -6.3, roofZ(-6.3)), V(x1, RY, RIDGE), V(-7.5, RY, RIDGE))
    P.slate.quad(V(-13.3, yn, roofZ(yn)), V(x0, yn, roofZ(yn)), V(x0, RY, RIDGE), V(-13.3, RY, RIDGE)); P.slate.quad(V(-1.6, 13.2, roofZ(13.2)), V(-13.8, 13.2, roofZ(13.2)), V(-13.8, RY, RIDGE), V(-1.6, RY, RIDGE)); P.slate.quad(V(x1, 12.9, roofZ(12.9)), V(-1.6, 12.9, roofZ(12.9)), V(-1.6, RY, RIDGE), V(x1, RY, RIDGE))
    // Front of the nave beside the turret, with its small door.
    const s = facing(k, 's', 5.2, 0)
    glazed(s, 'brick', [[-wx, Z0], [W[0] - WR, Z0], [W[0] - WR, roofZ(-5.2)], [-wx, roofZ(-5.2)]], [{ at: square(-16.65, 0.45, 8.2, 9.6) }, { at: round(-16.65, 0.55, 3.6, 6.6, seg), m: 'oak' }], 0.2)
    lintel(s, -16.65, 0.45, 9.6); sill(s, -16.65, 0.45, 8.2)
    s.block('stone', -wx, W[0] - WR, roofZ(-5.2) - 0.55, roofZ(-5.2) - 0.2, 0, 0.3, true)
    for (let i = 0, c = detail ? 5 : 2; i < c; i++) s.block('stone', -17.6, -15.9, Z0, 3.6 - (i * 1.0) / c, i ? 0.7 + ((i - 1) * 1.6) / c : 0, 0.7 + (i * 1.6) / c)
    const l = facing(k, 's', 6.0, 0)
    glazed(l, 'brick', [[W[0] + WR, Z0], [-3.2, Z0], [-3.2, roofZ(-6.0)], [W[0] + WR, roofZ(-6.0)]], [{ at: square(-6.0, 0.6, 7.2, 8.6) }], 0.2); lintel(l, -6.0, 0.6, 8.6)
    l.block('stone', W[0] + WR, -4.6, roofZ(-6.0) - 0.5, roofZ(-6.0) - 0.12, 0, 0.35, true); s.rect('brick', W[0] + WR - 0.01, W[0] + WR, Z0, 9)
    k.wall([W[0] + WR, -6.0], [W[0] + WR, -5.2]).rect('brick', 0, 0.8, Z0, 10)
    // North side.
    k.wall([-13.5, 11.7], [-wx, 11.7]).rect('brick', 0, 5.5, Z0, roofZ(11.7)); k.wall([-13.5, 12.9], [-13.5, 11.7]).rect('brick', 0, 1.2, Z0, roofZ(12.9) + 0.6)
    k.wall([-1.4, 12.9], [-13.5, 12.9]).rect('brick', 0, 12.1, Z0, roofZ(12.9))
    // Pale flat roof on the north slope.
    k.box(rect(-6, 5.2, RY, 7.5), 13, 18.45, 'stone'); if (detail) { k.box(rect(-0.4, 0.4, 3.9, 6.5), 18.44, 18.49, 'dark'); k.box(rect(-1.15, 1.15, 4.9, 5.6), 18.44, 18.49, 'dark') }
  }

  // ---- Sanctuary: pyramid, east gable, rounded corners
  {
    const ex = 18.5, c = detail ? 5 : 3, r = 4, x0 = -1.4
    const corner = (o: number): XY[] => {
      const q = (cx: number, cy: number, a0: number): XY[] => arc(cx, cy, r + o, r + o, a0, a0 + Math.PI / 2, c) as XY[]
      return [[x0 - o, -6.6 - o], ...q(ex - r, -6.6 + r, -Math.PI / 2), ...q(ex - r, 12.95 - r, 0), [x0 - o, 12.95 + o]]
    }
    const walls = corner(0), eaves = corner(0.35)
    walls.forEach((a, i) => { if (i === c + 1) return; const w = k.wall(a, walls[(i + 1) % walls.length]); if (Math.hypot(a[0] - walls[(i + 1) % walls.length][0], a[1] - walls[(i + 1) % walls.length][1]) > 0.01 && i < walls.length - 1) { w.rect('brick', 0, w.L, Z0, EV); if (detail || i < c + 1) w.block('stone', 0, w.L, EV - 0.35, EV, 0, 0.32, true); w.rect('stone', 0, w.L, Z0, 3.05, 0.06) } })
    const at = (q: XY[], z: number) => q.map(([x, y]) => V(x, y, z)), h = 0.75
    const top = [V(PX - h, PY - h, PZ), ...Array.from({ length: c + 1 }, () => V(PX + h, PY - h, PZ)), ...Array.from({ length: c + 1 }, () => V(PX + h, PY + h, PZ)), V(PX - h, PY + h, PZ)]
    skin(P.slate, at(eaves, EV), top); P.slate.cap(rect(PX - h, PX + h, PY - h, PY + h).map(([x, y]) => V(x, y, PZ)), true)

    const w = facing(k, 'e', ex, 0), ay = 3.32, sl = 1.1, az = 18.55, foot = 6.8 // s runs north
    const ring: Pt[] = [[ay - foot, Z0], [ay + foot, Z0], [ay + foot, az - sl * foot], [ay, az], [ay - foot, az - sl * foot]]
    const holes: Hole[] = [{ at: round(ay, 0.35, 12.9, 14.7, seg) }, { at: great(w, ay + 0.1, 2.2, 8.0, 10.42), depth: 0.22 }]
    for (const s of [-1.5, 8.3]) { holes.push({ at: round(s, 0.6, 7.95, 10.05, seg) }, { at: square(s, 0.6, 4.1, 6.3) }); lintel(w, s, 0.6, 6.3); sill(w, s, 0.6, 7.95); sill(w, s, 0.6, 4.1); bars(w, s, 0.6, [8.6, 9.4]); bars(w, s, 0.6, [4.8]) }
    for (const s of [1.75, 3.4, 5.05]) holes.push({ at: square(s, 0.6, 4.1, 6.3) })
    lintel(w, 3.4, 2.25, 6.3); sill(w, 3.4, 2.25, 4.1); sill(w, ay, 0.35, 12.9)
    glazed(w, 'brick', ring, holes)
    w.block('stone', ay - foot, ay + foot, Z0, 3.05, 0, 0.12)
    const f = (s: number): Pt => [s, az + 0.4 - sl * Math.abs(s - ay)]
    coping(P.stone, w, f(ay - foot - 0.1), f(ay), 0.48, -0.4, 0.14); coping(P.stone, w, f(ay), f(ay + foot + 0.1), 0.48, -0.4, 0.14)
    for (const e of [-1, 1]) w.block('stone', ay + e * foot - 0.32, ay + e * foot + 0.32, 10.7, 11.65, -0.35, 0.2, true)
    plate(P.stone, w, [[ay - 0.45, 18.15], [ay + 0.45, 18.15], ...arc(ay, 18.7, 0.45, 0.28, 0, Math.PI, detail ? 6 : 3)], 0.18, -0.42, true)
    for (const e of [-1, 1]) { const q = [V(ex, ay, az), V(9, ay, az), V(9, ay + e * (foot + 0.2), az - sl * (foot + 0.2)), V(ex, ay + e * (foot + 0.2), az - sl * (foot + 0.2))] as const; if (e > 0) P.slate.quad(q[0], q[1], q[2], q[3]); else P.slate.quad(q[3], q[2], q[1], q[0]) }
    // Lower block between the turret and the gable.
    const b = k.wall([ex, -9.6], [ex, -3.4])
    glazed(b, 'brick', [[0, Z0], [b.L, Z0], [b.L, 9.75], [0, 9.75]], [{ at: square(1.55, 0.45, 7.85, 9.0) }, { at: square(1.55, 0.45, 4.05, 6.35) }], 0.2)
    lintel(b, 1.55, 0.45, 9.0); lintel(b, 1.55, 0.45, 6.35); sill(b, 1.55, 0.45, 7.85); sill(b, 1.55, 0.45, 4.05)
    b.rect('stone', 0, b.L, Z0, 3.05, 0.1); b.level('stone', 0, b.L, 3.05, 0, 0.1); b.block('stone', 0, b.L, 9.75, 10.0, -0.5, 0.14, true)
    P.slate.quad(V(ex - 0.4, -9.6, 9.95), V(ex - 0.4, -3, 9.95), V(14.5, -3, 10.9), V(14.5, -9.6, 10.9))
  }

  // ---- Ridge ventilators
  const vent = (x: number, y: number, z: number, s: number, up: number) => {
    k.box(rect(x - s, x + s, y - s, y + s), z - 0.6, z + up, 'dark')
    const e = s * 1.45, at = (h: number, q: number) => rect(x - h, x + h, y - h, y + h).map(([a, b]) => V(a, b, q)), t = z + up
    P.dark.cap(at(e, t), false); skin(P.slate, at(e, t), at(s * 0.95, t + s * 0.55)); skin(P.slate, at(s * 0.95, t + s * 0.55), at(s * 0.32, t + s * 1.8))
    turned(P.patina, [x, y], detail ? [[s * 0.5, t + s * 1.65], [0.06, t + s * 2.9], [0.04, t + s * 3.9]] : [[s * 0.5, t + s * 1.65], [0.05, t + s * 3.2]], detail ? 8 : 4, false)
  }
  vent(PX, PY, PZ, 0.78, 1.75); vent(-11.4, RY, RIDGE + 0.15, 0.6, 1.25)

  for (const p of new Set(Object.values(P))) for (let i = 1; i < p.pos.length; i += 3) p.pos[i] -= Z0
  return k
}

if (import.meta.main) {
  const id = 'gso-market-street-church'
  for (const d of [false, true]) {
    const k = build(d)
    if (!d) for (const m of ['shade', 'teal', 'gold', 'terra', 'oak', 'lantern']) delete k.parts[m]
    await k.write(id, `${id}${d ? '.detail' : ''}.glb`, 0, 0)
  }
}
