/**
 * First Presbyterian Church, 617 North Elm Street, Greensboro, North Carolina.
 * Hobart Upjohn of New York, with Harry Barton of Greensboro as local and
 * supervising architect, 1928-29. Original procedural geometry, CC0-1.0.
 *
 *   bun generators/gso-first-presbyterian.ts
 *
 * Writes the low and the detail model. Frame: x across the church, y along it
 * to the front (north, bearing 3.65), metres about 36.0811548, -79.7905137 on
 * its axis. Heights in this file are above 235.07 m on the map's terrain; the
 * model is written from Z0, the ground at the foot of the front steps.
 *
 * PLAN: NC OneMap orthophotos of 2010, 2016-19 and the latest agree on a ridge
 *   turned 1.4 degrees from OSM's outline (way/1338976977, 5.05), which also
 *   misses the steps and the wide lower storey: the model follows the photos.
 *   The parish buildings south and east (way/678041367 and others) are left
 *   out; the small block with the east door is on this outline and is in.
 * HEIGHTS (no lidar covers Greensboro; no published height was found): camera
 *   fit of eight photos solved together (N twice, NW twice, W twice, E twice),
 *   the ledge and cornice shared by front and sides, residuals mostly under
 *   3 px: ledge 13.0, parapet 25.0, gable 29.1, turrets 34.1, transept turrets
 *   30.5, pinnacles 28.0, door sill 6.45; each +/- 0.8, less between each
 *   other. So the front turrets stand about 31 m over the park.
 * COUNTED: five windows a side in the nave, two in each transept, a rose of
 *   16 petals round a hub, twin lancets under each nave window.
 * MIRRORED: the two flanks, both photographed, are drawn alike except their
 *   doors: a broad arch and door in the west transept, two arches with slits
 *   in the east one.
 * NOT SEEN: the south wall, behind the parish buildings (plain), the foot of
 *   the west side south of the transept, behind trees, and most of the east
 *   door's block, seen from its door only: its size is from the aerials and
 *   its top level with the church's ledge.
 * LEFT OUT: the lower garden stair 3 m beyond the steps, handrails, downpipes
 *   and spouts, street lamps, garden walls, basement windows in their wells
 *   (below the map's ground), the lace of the carved tympanum (plain stone),
 *   lead lines in the glass, scaffold and sheeting of the 2026-27 repairs,
 *   which the latest aerial shows.
 *
 * TERRAIN: `terrain.ts check` reads coarse z13 tiles here and puts the lowest
 *   front step and the foot of the east door's steps up to 0.3 m under the
 *   ground; on the z15 grid both clear it. Left as the photos show them.
 *
 * COLOUR: brick from photos of October 2019 at dusk, taken from the shaded
 *   north and east sides and the low sun on the west; the lower storey is
 *   darker, as in every photo. Roof: green metal in all three aerials.
 * METAL: none; the roof is painted or weathered green.
 *
 * PHOTOS (evidence), Warren LeMay, CC0 (11 Oct 2019),
 *   https://commons.wikimedia.org/wiki/File:First_Presbyterian_Church,_Fisher_
 *   Park,_Greensboro,_NC_(...).jpg:
 *   48987488803, 48987489088, 48987495438, 48987496523, 48988043981,
 *   48988044401, 48988045901, 48988049381, 48988053301, 48988053491,
 *   48988056096, 48988241752, 48988244652, 48988248767, 48988252012,
 *   48988253797, 48988254492
 * Aerials: NC OneMap, terms: free and unrestricted use.
 */
import { Kit, type Wall, type XY } from './dur-hill-building'
import { band, coping, pierced, pointed, reveal, round, skin } from './gso-market-street-church'
import { facing, rect } from './gso-preyer-courthouse'
import { plate, turned } from './gso-woolworth'
import type { Pt } from './lettering'
import type { V3 } from './mesh'
import { PALETTE, finish } from './palette'

const Z0 = 2.1
const LEDGE = 13.0, EAVE = 25.0, RIDGE = 28.7
/** Half widths: lower storey, nave, transept. */
const LX = 9.2, NX = 7.6, VX = 10.7
const BAYS = [20.4, 14.82, 9.23, 3.66, -1.95], PINS = [17.71, 12.12, 6.58, 0.91, -4.7]
/** Front turrets, transept turrets. */
const FT: XY = [5.95, 24.87], TT: XY[] = [[10.5, -4.66], [10.5, -14.91]]
const SILL = 6.45

function build(detail: boolean) {
  const base = {
    brick: finish('red-brick', 0x9f6e60), low: finish('dark-brick', 0x856052), stone: finish('cast-stone', 0xe8dfcc),
    window: { ...PALETTE.window, color: 0x62798b }, roof: finish('green-roof', 0x85a9a1), dark: finish('dark-doors', 0x4b4340),
  }
  const k = new Kit(detail ? { ...base, granite: finish('granite-steps', 0xc9cccb), slate: finish('blue-slate', 0x66717a), oak: finish('oak-doors', 0x745540), lantern: finish('neon-lantern', 0xe3ad6d, 0.6) } : base, 'brick', detail)
  if (!detail) Object.assign(k.parts, { granite: k.parts.stone, slate: k.parts.roof, oak: k.parts.dark, lantern: k.parts.dark })
  const P = k.parts, V = (x: number, y: number, z: number): V3 => [x, y, z], n = detail ? 4 : 2
  const at = (r: XY[], z: number) => r.map(([x, y]) => V(x, y, z))
  const octagon = (cx: number, cy: number, R: number): XY[] => Array.from({ length: 8 }, (_, i) => { const a = ((i + 0.5) * Math.PI) / 4; return [cx + R * Math.cos(a), cy + R * Math.sin(a)] })
  const circle = (s: number, z: number, r: number, m: number, turn = 0): Pt[] => Array.from({ length: m }, (_, i) => { const a = turn + (i * 2 * Math.PI) / m; return [s + r * Math.cos(a), z + r * Math.sin(a)] })
  /** A flank: its wall facing outward at x = X, and where a y lies along it. */
  const flank = (e: number, X: number) => ({ w: facing(k, e > 0 ? 'e' : 'w', X, 0), s: (y: number) => e * y })
  /** Little pointed arches under a parapet, drawn as the corbels between them. */
  const corbels = (w: Wall, s0: number, s1: number, z: number, m = 'brick', pitch = 0.6, d = 0.13) => {
    if (!detail) { w.block(m, s0, s1, z - 0.25, z + 0.25, 0, d, true); return }
    w.block(m, s0, s1, z, z + 0.3, 0, d, true)
    const c = Math.max(1, Math.round((s1 - s0) / pitch))
    for (let i = 0; i <= c; i++) { const s = s0 + ((s1 - s0) * i) / c, a = Math.max(s0, s - 0.08), b = Math.min(s1, s + 0.08); P[m].quad(w.p(a, z - 0.42, 0), w.p(b, z - 0.42, 0), w.p(b, z, d), w.p(a, z, d)); P[m].tri(w.p(a, z - 0.42, 0), w.p(a, z, d), w.p(a, z, 0)); P[m].tri(w.p(b, z - 0.42, 0), w.p(b, z, 0), w.p(b, z, d)) }
  }

  /** A great window: stone sheet with two lancets under a six-lobed light, glass behind it. */
  const H = 1.16, Z1 = 21.74, RISE = 1.36
  const lancets = (s: number, z: number): Pt[][] => [-0.43, 0.43].map((e) => pointed(s + e, 0.355, LEDGE + 0.15, 19.6 + z, 0.55, detail ? 3 : 2))
  const foil = (s: number): Pt[] => Array.from({ length: 18 }, (_, i) => { const a = ((Math.floor(i / 3) + [0, 0.27, 0.73][i % 3]) * Math.PI) / 3, r = i % 3 ? 0.76 : 0.52; return [s + r * Math.cos(a), 20.45 + r * Math.sin(a)] })
  const outline = (s: number) => pointed(s, H, LEDGE, Z1, RISE, n)
  const tracery = (w: Wall, s: number, d: number) => {
    const holes = [...lancets(s, 0), detail ? foil(s) : circle(s, 20.45, 0.7, 6)]
    if (!detail) { pierced(P.stone, w, outline(s), [], d + 0.03); for (const h of holes) pierced(P.window, w, h, [], d + 0.05); return }
    pierced(P.stone, w, outline(s), holes, d + 0.04); reveal(P.stone, w, outline(s), d + 0.04, d)
    for (const h of holes) { reveal(P.stone, w, h, d - 0.18, d + 0.04); pierced(P.window, w, h, [], d - 0.18) }
  }
  /** The opening of a side door, to be cut from the wall behind its surround. */
  const leaf = (s: number, h: number, z0: number, top: number) => pointed(s, h, z0, top, h * 1.25, detail ? 5 : 3)
  /** A stone door surround with a round or blunt head, and its doors. */
  const doorway = (w: Wall, s: number, H1: number, h: number, z0: number, top: number, dTop: number, d: number, m = 'oak') => {
    const o = round(s, H1, z0, top, detail ? 10 : 6), i = leaf(s, h, z0, dTop)
    if (detail) { pierced(P.stone, w, o, [i], d + 0.1); reveal(P.stone, w, o, d + 0.1, d); reveal(P.stone, w, i, d - 0.3, d + 0.1); pierced(P[m], w, i, [], d - 0.3); w.rect('dark', s - 0.03, s + 0.03, z0, dTop - 0.05, d - 0.28) }
    else { pierced(P.stone, w, o, [], d + 0.04); pierced(P[m], w, i, [], d + 0.07) }
  }

  // ---- Lower storey: one plan for both flanks, front drums and transept corners rounded
  const c = detail ? 9 : 5, sweep = (cx: number, cy: number, r: number, a0: number, a1: number, m: number): XY[] => Array.from({ length: m + 1 }, (_, i) => { const a = ((a0 + ((a1 - a0) * i) / m) * Math.PI) / 180; return [cx + r * Math.cos(a), cy + r * Math.sin(a)] })
  const half: XY[] = [[LX, -24.4], [LX, -16.3], [12.3, -16.3], [12.3, -13.6], [11, -13.6], [11, -6.98], ...sweep(10.3, -4.9, 2.2, -71, 90, detail ? 7 : 4), [LX, -2.7], ...sweep(6.2, 24.9, 3, 0, 145.5, c)]
  const plan: XY[] = [...half, ...half.map(([x, y]): XY => [-x, y]).reverse()]
  plan.forEach((a, i) => {
    const b = plan[(i + 1) % plan.length], [dx, dy] = [b[0] - a[0], b[1] - a[1]]
    const bays = Math.abs(dx) < 0.01 && Math.abs(dy) > 20, mid = Math.abs(dx) < 0.01 && Math.abs(Math.abs(a[0]) - 11) < 0.02, portal = Math.abs(dy) < 0.01 && a[1] > 26
    if (Math.hypot(dx, dy) < 0.02 || bays || mid || portal) return
    const w = k.wall(a, b); w.rect('low', 0, w.L, Z0, LEDGE)
  })
  k.course(plan, detail ? [[0, 12.68], [0.1, 12.72], [0.1, 12.95], [0, LEDGE + 0.05]] : [[0, 12.65], [0.1, 12.7], [0.1, LEDGE], [0, LEDGE + 0.05]], 'stone')
  k.lid(plan, LEDGE + 0.05, 'stone')
  for (const e of [-1, 1]) {
    const { w, s } = flank(e, LX), d = -0.35
    // Nave side: an arched recess in each bay with twin lancets; the first bay has a door.
    const ends = [s(-2.7), s(24.9)].sort((a, b) => a - b), arch = (y: number) => pointed(s(y), 1.65, Z0, 11.7, 1.75, detail ? 5 : 3)
    const twin = (y: number) => [-0.41, 0.41].map((o) => pointed(s(y) + o, 0.2, 7.8, 10.95, 0.3, 2))
    pierced(P.low, w, [[ends[0], Z0], [ends[1], Z0], [ends[1], 12.68], [ends[0], 12.68]], detail ? BAYS.map(arch) : [])
    for (const [i, y] of BAYS.entries()) {
      const u = s(y)
      if (detail) {
        const holes = twin(y)
        pierced(P.low, w, arch(y), i ? holes : [...holes, leaf(u, 0.85, e > 0 ? 3.4 : 3.1, 5.0)], d); reveal(P.low, w, arch(y), d)
        for (const h of holes) { reveal(P.stone, w, h, d - 0.2, d); pierced(P.window, w, h, [], d - 0.2); const f = pointed((h[0][0] + h[1][0]) / 2, 0.31, 7.4, 11.06, 0.42, 2); band(P.stone, w, h, f, d + 0.03, d); w.rect('stone', f[0][0], f[1][0], 7.4, 7.8, d + 0.03) }
        band(P.brick, w, arch(y), pointed(u, 1.95, Z0, 12.05, 2.05, 5), 0.05, 0)
      } else for (const o of [-0.41, 0.41]) { pierced(P.stone, w, pointed(u + o, 0.34, 7.4, 11.1, 0.4, 2), [], 0.03); pierced(P.window, w, pointed(u + o, 0.2, 7.7, 10.95, 0.3, 2), [], 0.05) }
      if (i === 0) {
        // Side door under a small slate roof on a row of stone arches.
        const f = detail ? d : 0
        doorway(w, u, 1.6, 0.85, e > 0 ? 3.4 : 3.1, 5.95, 5.0, f)
        P.slate.quad(w.p(u - 1.65, 6.95, 0.2), w.p(u + 1.65, 6.95, 0.2), w.p(u + 1.65, 7.45, f), w.p(u - 1.65, 7.45, f))
        for (const q of [-1.65, 1.65]) { const t = [w.p(u + q, 6.95, f), w.p(u + q, 6.95, 0.2), w.p(u + q, 7.45, f)] as const; if (q < 0) P.slate.tri(t[0], t[1], t[2]); else P.slate.tri(t[1], t[0], t[2]) }
        w.block('stone', u - 1.65, u + 1.65, 6.72, 6.95, f, 0.18, true)
        if (detail) for (let j = 0; j < 9; j++) { const q = u - 1.55 + j * 0.3875; w.block('stone', q - 0.06, q + 0.06, 6.5, 6.72, f, 0.1, true) }
      }
    }
    // Transept wall between its corners.
    const t = flank(e, 11), a = [t.s(-13.6), t.s(-6.98)].sort((p, q) => p - q), panel: Pt[] = [[a[0], Z0], [a[1], Z0], [a[1], 12.68], [a[0], 12.68]]
    if (e < 0) {
      const u = t.s(-9.95), big = pointed(u, 2.95, Z0, 10.3, 2.7, detail ? 6 : 3)
      pierced(P.low, t.w, panel, detail ? [big] : [])
      if (detail) { reveal(P.low, t.w, big, -0.35); pierced(P.low, t.w, big, [leaf(u, 0.85, 4.7, 6.75)], -0.35); band(P.brick, t.w, big, pointed(u, 3.25, Z0, 10.7, 3.05, 6), 0.05, 0) }
      doorway(t.w, u, 1.7, 0.85, 4.7, 7.85, 6.75, detail ? -0.35 : 0)
      if (detail) for (const q of [-2.05, 2.05]) lamp(...(t.w.p(u + q, 6.6, -0.05) as V3))
    } else {
      const arches = [-8.3, -11.4].map((y) => pointed(t.s(y), 1.1, 4.6, 11.2, 1.2, detail ? 5 : 3)), slits = [-8.3, -11.4].map((y) => pointed(t.s(y), 0.18, 5.9, 10.05, 0.25, 2))
      pierced(P.low, t.w, panel, detail ? arches : [])
      arches.forEach((r, i) => { if (detail) { reveal(P.low, t.w, r, -0.3); pierced(P.low, t.w, r, [slits[i]], -0.3); reveal(P.stone, t.w, slits[i], -0.5, -0.3); pierced(P.window, t.w, slits[i], [], -0.5); band(P.brick, t.w, r, pointed(t.s([-8.3, -11.4][i]), 1.35, 4.6, 11.5, 1.45, 5), 0.05, 0) } else pierced(P.window, t.w, slits[i], [], 0.03) })
    }
    // Slits in the front drums.
    for (const [ang, z0, z1] of [[113, 11.1, 12.6], [54, 8.7, 10.3]]) {
      const r = (ang * Math.PI) / 180, q: XY = [e * (6.2 + 3 * Math.cos(r)), 24.9 + 3 * Math.sin(r)], nx = e * Math.cos(r), ny = Math.sin(r), w1 = k.wall([q[0] + ny * 0.1, q[1] - nx * 0.1], [q[0] - ny * 0.1, q[1] + nx * 0.1])
      if (detail) { w1.rect('window', 0, 0.2, z0, z1, 0.05); w1.block('stone', -0.05, 0.25, z0 - 0.15, z0, -0.05, 0.1, true) }
    }
  }
  function lamp(x: number, y: number, z: number) { turned(P.dark, [x, y], [[0.1, z - 0.3], [0.15, z - 0.22]], 6, false); turned(P.lantern, [x, y], [[0.13, z - 0.22], [0.13, z + 0.3]], 6, false); turned(P.dark, [x, y], [[0.17, z + 0.3], [0.03, z + 0.52]], 6) }

  // ---- Portal between the drums
  {
    const w = facing(k, 'n', 26.6, 0), m = detail ? 7 : 4, X = 3.73
    // A broad arch, almost straight-sided, springs from brackets far outside the jambs.
    const line: Pt[] = detail ? [[3.62, 8.95], [3.15, 9.85], [2.55, 10.6], [1.8, 11.25], [0.95, 11.75], [0, 12.1]] : [[3.62, 8.95], [2.55, 10.6], [1.2, 11.65], [0, 12.1]]
    const both = (q: Pt[]): Pt[] => [...q, ...q.slice(0, -1).reverse().map(([x, y]): Pt => [-x, y])]
    const outer: Pt[] = [[-2.72, SILL], [2.72, SILL], [2.72, 8.4], [3.62, 8.4], ...both(line), [-3.62, 8.4], [-2.72, 8.4]]
    const D = -0.85, slim = both(line.map(([x, y]): Pt => [x * 0.86, 8.95 + (y - 8.95) * 0.84])), doors = [-1.42, 1.42].map((s) => pointed(s, 0.985, SILL, 9.75, 1.35, detail ? 5 : 3))
    pierced(P.low, w, [[-X, Z0], [X, Z0], [X, 12.68], [-X, 12.68]], [outer])
    // Stone jambs and the ends of the arch stand at the wall; the arch slopes back to the tympanum.
    const sheet: Pt[] = [[-2.72, SILL], [2.72, SILL], [2.72, 8.4], [3.62, 8.4], [3.62, 8.95], ...slim, [-3.62, 8.95], [-3.62, 8.4], [-2.72, 8.4]]
    reveal(P.stone, w, outer, D, 0)
    both(line).forEach((a, i, all) => { const b = all[i + 1]; if (b) P.stone.quad(w.p(...a, -0.3), w.p(...b, -0.3), w.p(...slim[i + 1], D), w.p(...slim[i], D)) })
    pierced(P.stone, w, sheet, detail ? doors : [], D)
    for (const e of [-1, 1]) { const [p, q] = e < 0 ? [-3.72, -2.72] : [2.72, 3.72]; w.block('stone', p, q, 8.4, 8.95, D, 0.1, true) }
    if (detail) {
      band(P.brick, w, both(line), both(line.map(([x, y]): Pt => [x * 1.02 + 0.02, y + 0.36])), 0.06, 0, 'line')
      doors.forEach((q, i) => {
        const s = i ? 1.42 : -1.42
        reveal(P.stone, w, q, D - 0.35, D); pierced(P.dark, w, q, [], D - 0.35); w.rect('oak', s - 0.02, s + 0.02, SILL, 9.6, D - 0.33)
        for (const z of [7.2, 7.9, 8.6]) w.rect('oak', s - 0.94, s + 0.94, z, z + 0.05, D - 0.335)
        band(P.stone, w, pointed(s, 1.02, 8.45, 9.8, 1.33, 5), pointed(s, 1.28, 8.45, 10.1, 1.62, 5), D + 0.12, D)
      })
      // Lines of the tympanum: a sill for its carving and the ring round it.
      w.block('stone', -1.7, 1.7, 10.12, 10.2, D, D + 0.08); band(P.stone, w, both(line.map(([x, y]): Pt => [x * 0.66, 9.2 + (y - 8.95) * 0.68])), both(line.map(([x, y]): Pt => [x * 0.72, 9.2 + (y - 8.95) * 0.73])), D + 0.1, D, 'line')
      for (const e of [-1, 1]) lamp(...(w.p(e * 3.05, 7.85, 0.2) as V3))
    } else for (const q of doors) pierced(P.dark, w, q, [], D + 0.03)
    // Steps, spreading as they fall to the park.
    const c = detail ? 16 : 7, low = 2.55
    const st = facing(k, 'n', 0), tread = (i: number) => 28.1 + (i * 7.9) / (c - 1), wide = (i: number) => 5.1 + 0.5 * (tread(i) - 28.1)
    for (let i = 0; i < c; i++) {
      const y = tread(i), x = wide(i), z = SILL - (i * (SILL - low - 0.17)) / (c - 1), next = i + 1 < c ? SILL - ((i + 1) * (SILL - low - 0.17)) / (c - 1) : Z0, back = i ? tread(i - 1) : 24.5
      st.level('granite', -x, x, z, back, y); st.rect('granite', -x, x, next, z, y)
      st.cross('granite', -x, Z0, z, back, y, false); st.cross('granite', x, Z0, z, back, y, true)
      if (i) { const p = wide(i - 1); st.behind('granite', -x, -p, Z0, z, back); st.behind('granite', p, x, Z0, z, back) }
    }
  }

  // ---- Nave: five bays a side, each window in an arched recess between buttresses
  for (const e of [-1, 1]) {
    const { w, s } = flank(e, NX), d = -0.42, ends = [s(-24.4), s(23.4)].sort((a, b) => a - b)
    const arch = (y: number) => pointed(s(y), 1.75, LEDGE, 22.65, 1.95, detail ? 6 : 3)
    pierced(P.brick, w, [[ends[0], LEDGE], [ends[1], LEDGE], [ends[1], EAVE - 0.15], [ends[0], EAVE - 0.15]], BAYS.map(arch))
    for (const y of BAYS) {
      reveal(P.brick, w, arch(y), d); pierced(P.brick, w, arch(y), detail ? [outline(s(y))] : [], d); tracery(w, s(y), d)
      if (detail) band(P.brick, w, arch(y), pointed(s(y), 1.98, LEDGE, 22.92, 2.2, 6), 0.05, 0)
      corbels(w, s(y) - 1.8, s(y) + 1.8, 24.25)
    }
    for (const y of PINS) {
      const u = s(y), f = 0.14
      w.block('brick', u - 0.93, u + 0.93, LEDGE, 20.1, 0, f)
      if (detail) { P.brick.quad(w.p(u - 0.93, 20.1, f), w.p(u + 0.93, 20.1, f), w.p(u + 0.93, 20.28, 0), w.p(u - 0.93, 20.28, 0)); if (y > 0) { w.block('brick', u - 0.93, u + 0.93, 20.28, EAVE - 0.15, 0, 0.05) } }
      pinnacle(e * 6.93, y)
    }
    w.block('stone', ends[0], ends[1], EAVE - 0.15, EAVE + 0.06, -0.35, 0.16, true); w.behind('stone', ends[0], ends[1], EAVE - 0.5, EAVE + 0.06, -0.35)
  }
  function pinnacle(x: number, y: number) {
    turned(P.stone, [x, y], detail
      ? [[0.62, EAVE], [0.62, 25.62], [0.4, 26.15], [0.5, 26.2], [0.29, 26.72], [0.38, 26.77], [0.12, 27.45], [0.2, 27.68], [0.02, 27.99]]
      : [[0.66, EAVE], [0.6, 25.7], [0.04, 28]], detail ? 6 : 4, false)
  }

  // ---- Front between the turrets: rose window under a gable
  {
    const F = 25.3, w = facing(k, 'n', F, 0), cz = 19.2, X = 4.35, sl = 0.56, apex = 29.0, seg = detail ? 32 : 16
    pierced(P.brick, w, [[-X, LEDGE], [X, LEDGE], [X, apex - sl * X], [0, apex], [-X, apex - sl * X]], [circle(0, cz, 3.92, seg)])
    const mid = circle(0, cz, 3.5, seg), out = circle(0, cz, 3.92, seg)
    out.forEach((a, i) => { const j = (i + 1) % seg; P.brick.quad(w.p(...a, 0), w.p(...out[j], 0), w.p(...mid[j], -0.38), w.p(...mid[i], -0.38)) })
    if (detail) {
      // Sixteen petals round a hub, cut through one sheet of stone; small eyes between their heads.
      const petals = Array.from({ length: 16 }, (_, i): Pt[] => {
        const a = (i * Math.PI) / 8, g = Math.PI / 16, u = (r: number, o: number): Pt => [r * Math.cos(a) - o * Math.sin(a), cz + r * Math.sin(a) + o * Math.cos(a)]
        const o = (r: number) => r * Math.tan(g) - 0.075
        return [u(1.02, -o(1.02)), u(2.3, -o(2.3)), u(2.55, -0.44), u(2.72, -0.3), u(2.76, -0.16), u(2.94, 0), u(2.76, 0.16), u(2.72, 0.3), u(2.55, 0.44), u(2.3, o(2.3)), u(1.02, o(1.02))]
      })
      const hub = circle(0, cz, 0.78, 16)
      pierced(P.stone, w, mid, [hub, ...petals], -0.38)
      for (const h of [hub, ...petals]) { reveal(P.stone, w, h, -0.62, -0.38); pierced(P.window, w, h, [], -0.62) }
      for (let i = 0; i < 16; i++) { const a = ((i + 0.5) * Math.PI) / 8; pierced(P.window, w, circle(2.9 * Math.cos(a), cz + 2.9 * Math.sin(a), 0.13, 5), [], -0.37) }
      band(P.stone, w, circle(0, cz, 3.12, seg), mid, -0.28, -0.38, true); band(P.stone, w, hub, circle(0, cz, 0.98, 16), -0.3, -0.38, true)
      band(P.brick, w, out, circle(0, cz, 4.12, seg), 0.05, 0, true)
      for (const s of [-3.35, 3.35]) if (Math.abs(s) < X) w.rect('dark', s - 0.27, s + 0.27, 13.35, 13.85, 0.03)
    } else {
      pierced(P.stone, w, mid, [], -0.38); pierced(P.window, w, circle(0, cz, 2.95, 16), [], -0.34)
      for (let i = 0; i < 8; i++) { const a = ((i + 0.5) * Math.PI) / 4, h = 0.1, u = (r: number, o: number): Pt => [r * Math.cos(a) - o * Math.sin(a), cz + r * Math.sin(a) + o * Math.cos(a)]; pierced(P.stone, w, [u(0.8, -h), u(2.95, -h), u(2.95, h), u(0.8, h)], [], -0.3) }
      band(P.stone, w, circle(0, cz, 0.7, 8), circle(0, cz, 0.98, 8), -0.3, -0.3, true)
    }
    corbels(w, -X, X, 24.55); w.block('stone', -X, X, 25.2, 25.45, 0, 0.2, true)
    if (detail) for (let i = 0; i < 16; i++) { const s = -X + 0.3 + (i * (2 * X - 0.6)) / 15; w.block('stone', s - 0.09, s + 0.09, 25.45, 25.62, 0, 0.14) }
    const f = (s: number): Pt => [s, apex + 0.22 - sl * Math.abs(s)]
    coping(P.stone, w, f(-X), f(0), 0.24, -0.4, 0.16); coping(P.stone, w, f(0), f(X), 0.24, -0.4, 0.16)
    if (detail) for (let i = 0; i < 7; i++) for (const e of [-1, 1]) { const s = e * (0.3 + i * 0.58), z = apex - 0.35 - sl * Math.abs(s); plate(P.brick, w, [[s - 0.14, z - 0.42], [s + 0.14, z - 0.42], [s + 0.14, z + 0.1], [s - 0.14, z + 0.1]], 0.12, 0) }
  }

  // ---- Front turrets: round, then eight-sided, then a stone lantern and spire
  for (const e of [-1, 1]) {
    const [cx, cy] = [e * FT[0], FT[1]], R = 2.27
    turned(P.brick, [cx, cy], detail ? [[2.15, LEDGE], [2.15, 20.85], [2.24, 20.92], [2.24, 21.1]] : [[2.15, LEDGE], [2.2, 21.1]], detail ? 16 : 10, true)
    k.box(octagon(cx, cy, R), 21.0, 24.4, 'brick')
    const walls = k.ring(octagon(cx, cy, R))
    walls.forEach((w) => {
      const s = w.L / 2, side = Math.round(Math.atan2(w.n[1], w.n[0]) / (Math.PI / 4)), show = side === 2 || (e > 0 ? side === 0 : Math.abs(side) === 4)
      const inward = side < 0 && side !== -4
      if (inward) return
      w.rect('stone', 0, w.L, 23.0, 23.22, 0.03)
      if (show) {
        const o: Pt[] = [[s - 0.66, 20.95], [s + 0.66, 20.95], [s + 0.66, 21.35], [s + 0.56, 21.35], ...pointed(s, 0.56, 20.95, 23.95, 0.7, 3).slice(2), [s - 0.56, 21.35], [s - 0.66, 21.35]]
        const g = pointed(s, 0.21, 21.4, 23.15, 0.32, 2), q = o.filter((p, j) => !j || Math.hypot(p[0] - o[j - 1][0], p[1] - o[j - 1][1]) > 1e-6)
        if (detail) { pierced(P.stone, w, q, [g], 0.14); q.forEach((a, j) => { const b = q[(j + 1) % q.length]; P.stone.quad(w.p(...a, 0), w.p(...b, 0), w.p(...b, 0.14), w.p(...a, 0.14)) }); reveal(P.stone, w, g, 0.02, 0.14); pierced(P.window, w, g, [], 0.02) }
        else { pierced(P.stone, w, q, [], 0.05); pierced(P.window, w, g, [], 0.08) }
      }
      if (detail) corbels(w, 0, w.L, 24.35, 'brick', 0.6)
    })
    k.course(octagon(cx, cy, R), [[0, 24.4], [0.13, 24.42], [0.13, 24.8], [0.24, 24.86], [0.24, 25.08], [-0.65, 25.12]].map(([o, z], i) => [o, detail || i ? z : 24.2]) as [number, number][], 'brick')
    k.course(octagon(cx, cy, R), [[0.15, 24.8], [0.26, 24.86], [0.26, 25.1], [-0.68, 25.16]], 'stone')
    // Lantern: open to the four winds, blind arches between.
    const L = octagon(cx, cy, 1.62), lw = k.ring(L)
    k.box(L, 25.1, 27.5, 'stone')
    lw.forEach((w, i) => {
      const s = w.L / 2, open = i % 2 === 1, a = pointed(s, 0.29, 25.5, 27.15, 0.5, 2)
      if (open) pierced(P.dark, w, a, [], 0.02)
      if (detail) { band(P.stone, w, a, pointed(s, 0.42, 25.5, 27.36, 0.68, 2), 0.1, 0); for (const q of [0.08, w.L - 0.08]) w.block('stone', q - 0.08, q + 0.08, 25.15, 26.7, 0, 0.1) }
    })
    k.course(L, detail ? [[0, 27.35], [0.1, 27.5], [0.1, 27.65], [0.22, 27.72], [0.22, 27.95], [0.05, 28.05], [-0.2, 28.75], [-0.12, 28.8], [-0.12, 28.95], [-0.3, 29.0]] : [[0, 27.4], [0.22, 27.65], [0.22, 27.95], [-0.2, 28.9]], 'stone')
    skin(P.stone, at(octagon(cx, cy, 1.36), 28.92), at(octagon(cx, cy, 0.13), 33.3))
    if (detail) for (let i = 0; i < 4; i++) for (const t of [0.22, 0.48, 0.72]) { const a = ((i + 0.25) * Math.PI) / 2, r = 1.36 - 1.23 * t, z = 28.92 + 4.38 * t, x = cx + r * Math.cos(a), y = cy + r * Math.sin(a), q = 0.1; turned(P.stone, [x + 0.08 * Math.cos(a), y + 0.08 * Math.sin(a)], [[0.12, z - 0.1], [0.02, z + 0.16]], 4, false) }
    // Cross-shaped finial.
    const q = 0.1; k.box(rect(cx - q, cx + q, cy - q, cy + q), 33.2, 34.08, 'stone')
    if (detail) { k.box(rect(cx - 0.36, cx + 0.36, cy - q, cy + q), 33.55, 33.78, 'stone', 'stone', true); k.box(rect(cx - q, cx + q, cy - 0.36, cy + 0.36), 33.55, 33.78, 'stone', 'stone', true) }
  }

  // ---- Transepts: two great windows between eight-sided turrets
  for (const e of [-1, 1]) {
    const { w, s } = flank(e, VX), ys = [-8.23, -11.42], ends = [s(-14.9), s(-4.7)].sort((a, b) => a - b)
    pierced(P.brick, w, [[ends[0], LEDGE], [ends[1], LEDGE], [ends[1], EAVE - 0.15], [ends[0], EAVE - 0.15]], detail ? ys.map((y) => outline(s(y))) : [])
    for (const y of ys) tracery(w, s(y), 0)
    corbels(w, s(-9.83) - 3.7, s(-9.83) + 3.7, 24.25)
    w.block('stone', ends[0], ends[1], EAVE - 0.15, EAVE + 0.06, -0.35, 0.16, true); w.behind('stone', ends[0], ends[1], EAVE - 0.5, EAVE + 0.06, -0.35)
    for (const [x, y] of TT) {
      const cx = e * x, lo = octagon(cx, y, 1.56), up = octagon(cx, y, 1.44)
      k.box(lo, LEDGE, 20.1, 'brick'); skin(P.brick, at(lo, 20.1), at(up, 20.3)); k.box(up, 20.3, 24.4, 'brick')
      if (detail) for (const q of k.ring(up)) corbels(q, 0, q.L, 24.35, 'brick', 0.55)
      k.course(up, [[0, 24.3], [0.14, 24.45], [0.14, 24.9]], 'brick'); k.course(up, [[0.14, 24.9], [0.26, 24.98], [0.26, 25.2], [-0.45, 25.45]], 'stone')
      // Stone lantern whose eight faces end in gablets.
      const l = octagon(cx, y, 1.02)
      for (const q of k.ring(l)) {
        const m = q.L / 2; P.stone.quad(q.p(0, 25.3), q.p(q.L, 25.3), q.p(q.L, 27.35), q.p(0, 27.35)); P.stone.tri(q.p(0, 27.35), q.p(q.L, 27.35), q.p(m, 27.95))
        const c0 = V(cx, y, 28.2); P.stone.tri(q.p(m, 27.95), q.p(q.L, 27.35), c0); P.stone.tri(q.p(0, 27.35), q.p(m, 27.95), c0)
        if (detail) { const o = pointed(m, 0.22, 25.65, 27.15, 0.4, 2); band(P.stone, q, o, pointed(m, 0.32, 25.6, 27.3, 0.52, 2), 0.03) }
      }
      turned(P.stone, [cx, y], detail ? [[0.56, 27.5], [0.14, 29.65], [0.3, 29.85], [0.3, 30.05], [0.1, 30.15], [0.16, 30.3], [0.02, 30.49]] : [[0.56, 27.6], [0.1, 29.8], [0.04, 30.49]], detail ? 8 : 4, false)
    }
    // Returns to the nave.
    for (const [y, dir] of [[-4.75, 1], [-14.85, -1]] as const) { const [a, b]: XY[] = [[e * VX, y], [e * NX, y]]; const q = (dir > 0) === (e > 0) ? k.wall(a, b) : k.wall(b, a); q.rect('brick', 0, q.L, LEDGE, EAVE); q.block('stone', 0, q.L, EAVE - 0.15, EAVE + 0.06, -0.3, 0.12, true) }
  }

  // ---- Roofs of green metal
  {
    const g = (x: number) => RIDGE - 0.55 * Math.abs(x)
    for (const e of [-1, 1]) {
      const a = [V(0, -24.2, RIDGE), V(0, 25, RIDGE), V(e * 7.3, 25, g(7.3)), V(e * 7.3, -24.2, g(7.3))]; if (e < 0) P.roof.quad(a[0], a[1], a[2], a[3]); else P.roof.quad(a[3], a[2], a[1], a[0])
      const y0 = -9.8, r = 27.3, z = 24.65, p = V(e * 1.8, y0, r), q = V(e * 5.4, y0, r), T = (a: V3, b: V3, c: V3) => (e > 0 ? P.roof.tri(a, b, c) : P.roof.tri(a, c, b))
      const [sa, sb, na, nb] = [V(e * 1.8, y0 - 4.75, z), V(e * 10.4, y0 - 4.75, z), V(e * 1.8, y0 + 4.75, z), V(e * 10.4, y0 + 4.75, z)]
      T(sa, sb, q); T(sa, q, p); T(nb, na, p); T(nb, p, q); T(sb, nb, q)
    }
    // South end, plain, and the stone chimney heads at its corners.
    const w = facing(k, 's', 24.4, 0); plate(P.brick, w, [[-NX, LEDGE], [NX, LEDGE], [NX, EAVE], [0, 29.1], [-NX, EAVE]], 0)
    const f = (x: number): Pt => [x, 29.3 - 0.54 * Math.abs(x)]; coping(P.stone, w, f(-NX), f(0), 0.24, -0.35, 0.1); coping(P.stone, w, f(0), f(NX), 0.24, -0.35, 0.1)
    for (const e of [-1, 1]) {
      const [cx, cy] = [e * 6.35, -23.3], r = rect(cx - 1.08, cx + 1.08, cy - 1.08, cy + 1.08)
      for (const q of k.ring(r)) {
        plate(P.stone, q, [[0, 24.6], [q.L, 24.6], [q.L, 27.2], [q.L / 2, 28.1], [0, 27.2]], 0)
        for (const [m, z] of [[0, 27.2], [q.L, 27.2]] as Pt[]) { const c0 = V(cx, cy, 28.1), t = q.p(q.L / 2, 28.1), b = q.p(m, z); if (m) P.stone.tri(t, b, c0); else P.stone.tri(b, t, c0) }
        const o = pointed(q.L / 2, 0.3, 25.5, 27.1, 0.5, 2); if (detail) { pierced(P.stone, q, o, [], 0.01); band(P.stone, q, o, pointed(q.L / 2, 0.42, 25.4, 27.3, 0.66, 2), 0.08, 0) }
      }
      k.box(octagon(cx, cy, 0.95), 27.6, 28.35, 'dark')
    }
  }

  // ---- South-east: the tall chamber beside the chancel, and the block with the east door
  k.box(rect(7, 10.9, -24.4, -15.5), Z0, 24.2, 'brick', 'granite'); if (detail) { const w = facing(k, 'e', 10.9, 0); corbels(w, -24.4, -16.3, 23.65); w.block('stone', -24.4, -15.6, 24.15, 24.35, -0.35, 0.14, true) }
  {
    const y = -15.7, x0 = 10.9, x1 = 19.5, y0 = -24.4, w = k.wall([x1, y], [x0, y]), u = x1 - 15.4, top = 12.68
    pierced(P.low, w, [[0, Z0], [w.L, Z0], [w.L, top], [0, top]], detail ? [leaf(u, 0.98, 4.5, 7.5)] : [])
    k.wall([x1, y0], [x1, y]).rect('low', 0, y - y0, Z0, top); k.wall([x0, y0], [x1, y0]).rect('low', 0, x1 - x0, Z0, top)
    k.course(rect(x0, x1, y0, y), [[0, top], [0.1, top + 0.05], [0.1, LEDGE], [-0.35, LEDGE], [-0.35, 12.2]], 'stone'); k.lid(rect(x0, x1 - 0.35, y0, y - 0.35), 12.3, 'granite'); k.box(rect(x0, x1 - 0.5, y0, -20.3), 12.3, 13.3, 'low', 'roof')
    doorway(w, u, 2.05, 0.98, 4.5, 8.5, 7.5, 0)
    w.block('stone', u - 1.75, u + 1.75, 8.95, 9.75, 0, 0.12, true)
    w.rect('stone', u - 0.85, u + 0.85, 10.05, 11.5, 0.03); for (const s of [-0.48, 0, 0.48]) pierced(P.window, w, round(u + s, 0.16, 10.2, 11.3, 4), [], 0.05)
    for (const i of [0, 1]) w.block('granite', u - 2.4, u + 2.4, Z0, 4.5 - i * 0.15, i, 1 + i * 0.4)
    if (detail) lamp(...(w.p(u + 2.75, 7.2, 0.3) as V3))
  }
  // ---- South-west: a stair turret under a slate cone against the chancel, above a low roof
  {
    const [cx, cy] = [-9.2, -17.9], o = octagon(cx, cy, 1.65)
    k.box(o, LEDGE, 13.9, 'brick'); k.course(o, [[0, 13.75], [0.16, 13.85], [0.16, 14.05]], 'stone'); skin(P.slate, at(octagon(cx, cy, 1.85), 14.05), at(octagon(cx, cy, 0.03), 16.9))
  }

  for (const p of new Set(Object.values(P))) for (let i = 1; i < p.pos.length; i += 3) p.pos[i] -= Z0
  return k
}

if (import.meta.main) {
  const id = 'gso-first-presbyterian'
  for (const d of [false, true]) {
    const k = build(d)
    if (!d) for (const m of ['granite', 'slate', 'oak', 'lantern']) delete k.parts[m]
    await k.write(id, `${id}${d ? '.detail' : ''}.glb`, 0, 0)
  }
}
