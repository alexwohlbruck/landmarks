/**
 * Consolat de Mar, Palma: the old sea consulate, today the seat of the president
 * of the Balearic government. A stone palace with an open loggia of five wide arches to the sea under
 * deep wooden eaves, a shuttered upper storey set back behind it, an ochre-rendered east block with a
 * clock tower, and the old chapel of the Llotja closing the garden court.
 *
 * Frame: -y is the sea front (south-west, Passeig de Sagrera), +x the garden toward the Llotja,
 * +y the street behind, -x the west side; bearing 44. Helpers and stone colour come from
 * mallorca-llotja.ts, which stands across the garden: merge that file first.
 *
 * WHERE IT ENDS. The chapel (Capella de la Llotja) stands wall to wall with the main wing and lies
 * inside the outline of the Consolat in OSM, the cadastre and the survey, so it is part of this model.
 * The gate between the two buildings (Porta del Moll) and the garden wall stand free of both and are in neither.
 *
 * SOURCES
 * - OSM way/72851662 (ODbL): outline.
 * - Cadastre 9501501DD6890B (Direccion General del Catastro, INSPIRE building parts): the plan of every
 *   part and its storeys: 2 (loggia, chapel, low terrace), 3 (wings) and 4 (middle, clock tower).
 *   http://ovc.catastro.meh.es/INSPIRE/wfsBU.aspx
 * - SITIBSA topographic map 1:5000, 2010 flight (CC BY 4.0 SITIBSA): outline, roof Z 19.54, street 2.5-3.0.
 *   https://ideib.caib.es/geoserveis/rest/services/public/GOIB_MTIB5m2010_Ma/MapServer
 * - PNOA aerial (CC BY 4.0 scne.es): roof shapes, flat roofs, low terraces. https://www.ign.es/wms-inspire/pnoa-ma
 * - Photos on Wikimedia Commons (https://commons.wikimedia.org/wiki/File:<title>):
 *   the 2 used to solve heights: "Consulado del Mar, Palma de Mallorca, España, 2022-10-06, DD 28-30 HDR.jpg",
 *   Diego Delso, CC BY-SA 4.0 (west and sea side), and
 *   "066 Consolat de Mar, actual Govern de les Illes Balears, pg. de Sagrera (Palma).jpg", Enric, CC BY-SA 4.0 (east and sea side)
 *   "067 Consolat de Mar, actual Govern de les Illes Balears (Palma), torre del rellotge.jpg" and
 *   "051 Capella de la Llotja, vora el Consolat de Mar (Palma).jpg": Enric, CC BY-SA 4.0
 *   "Palma. Llonja. Capella (1).jpg": Joan Gené, CC BY-SA 4.0 (the court and chapel from above)
 *   "Palma, Consolat de Mar, 2013-08 CN-01.jpg" to "CN-04.jpg": kaʁstn Disk/Cat, CC BY-SA 3.0 de
 *   "ConsolatdeMar.jpg", "ConsolatdeMar2.jpg": Paucabot, CC BY-SA 3.0
 *   "Consolat de Mar (Palma) - 1.jpg": Maria Rosa Ferre, CC BY-SA 2.0
 *   "Consulado del Mar IMG 4393.JPG", "Consulado del Mar IMG 4394.JPG": Anatoliy Smaga, CC BY-SA 4.0 (door, grilles)
 *   "Das Consolat de Mar am Passeig de Sagrera - panoramio.jpg": Martin Furtschegger, CC BY 3.0 (night lighting)
 *
 * NUMBERS (above the street, which is drawn 0.6 m over y = 0 to meet the map's terrain)
 * - Measured (cadastre, survey, aerial): plan of all parts, ridge and hip lines, 16.8 m to the main roof.
 * - Measured from photos, by solving two cameras against the plan. They differ by up to 0.7 m and the
 *   model takes the middle: ledge under the loggia 4.7-5.1, rail 6.25, arch springing 8.85, loggia
 *   ceiling 10.25, parapet of the east block 12.3, eaves of the west wing 13.35, of the main wing 15.7,
 *   top of the clock tower's wall 18.95. Column spacing 3.64, widths and heights of the openings.
 * - Estimated: heights of the chapel, its bell gable and the plant rooms (storeys, the photo from
 *   above), depth of the loggia (cadastre), the clock dials on the two sides no photo shows.
 *
 * DOUBTS
 * - No photo shows the front to the street behind: it is a plain wall here, with no openings made up.
 * - Balusters, tiles along the eaves and rafters are fewer and bigger than real; carving is plain shields.
 * - The clock dials and flagpoles are white; they take the light stone here. The flags are left off their poles.
 */
import { Part, type V3 } from './mesh'
import { PALETTE, finish } from './palette'
import { MARES, arch, bar, block, course, face, figure, flat, gon, opening, pane, pierced, rect, reveal, ring, write, ROBE, type Face, type UZ } from './mallorca-llotja'

const LIFT = 0.6 // the street above y = 0
type P2 = [number, number]

function build(detail: boolean) {
  const stone = new Part(), render = new Part(), tile = new Part(), glass = new Part(), wood = new Part(), oak = new Part()
  const seg = detail ? 7 : 3

  /** A vertical wall over a line in plan, a to b with the outside on its right, tops za and zb. */
  const wall = (p: Part, a: P2, b: P2, z0: number, za: number, zb = za) => p.quad([a[0], a[1], z0], [b[0], b[1], z0], [b[0], b[1], zb], [a[0], a[1], za])
  /** A block over a convex plan (counter-clockwise); `skip` leaves sides out that stand inside other blocks. */
  const mass = (p: Part, plan: P2[], z0: number, z1: number, top: Part | null, skip: number[] = []) => {
    plan.forEach((a, i) => { if (!skip.includes(i)) wall(p, a, plan[(i + 1) % plan.length], z0, z1) })
    if (top) top.cap(plan.map(([x, y]) => [x, y, z1] as V3), true)
  }
  /** Tiled roof faces (counter-clockwise from above) as one closed slab of thickness t, `under` below. */
  const roof = (faces: V3[][], t: number, under: Part) => {
    const key = (v: V3) => v.map((x) => Math.round(x * 100)).join(), edges = new Map<string, [V3, V3]>()
    const low = (v: V3): V3 => [v[0], v[1], v[2] - t]
    for (const f of faces) {
      flat(tile, f); flat(under, [...f].reverse().map(low))
      f.forEach((a, i) => { const b = f[(i + 1) % f.length], r = key(b) + '|' + key(a); if (edges.has(r)) edges.delete(r); else edges.set(key(a) + '|' + key(b), [a, b]) })
    }
    for (const [a, b] of edges.values()) tile.quad(low(a), low(b), b, a)
  }
  /** Barrel tiles along an eave from a to b: a row of small round ends. */
  const tiles = (a: V3, b: V3, slope = 0.34) => {
    if (!detail) return
    const L = Math.hypot(b[0] - a[0], b[1] - a[1]), n = Math.round(L / 0.55), u: P2 = [(b[0] - a[0]) / L, (b[1] - a[1]) / L], o: P2 = [u[1], -u[0]]
    for (let i = 0; i < n; i++) {
      const c = ((i + 0.5) * L) / n, r = 0.15, P = (s: number, h: number, d: number): V3 => [a[0] + u[0] * (c + s) + o[0] * d, a[1] + u[1] * (c + s) + o[1] * d, a[2] + h - 0.03 - Math.min(0, d) * slope]
      const f = [P(-r, 0, 0.08), P(r, 0, 0.08), P(r * 0.6, 0.11, 0.08), P(-r * 0.6, 0.11, 0.08)], g = [P(-r, 0, -0.5), P(r, 0, -0.5), P(r * 0.6, 0, -0.5), P(-r * 0.6, 0, -0.5)]
      flat(tile, f)
      for (let k = 0; k < 4; k++) tile.quad(f[(k + 1) % 4], f[k], g[k], g[(k + 1) % 4])
    }
  }

  /** A bar of square section along a path in the air, seen from every side. */
  const rod = (path: V3[], w: number) => {
    for (let i = 0; i + 1 < path.length; i++) {
      const a = path[i], b = path[i + 1], d = a.map((v, k) => b[k] - v), L = Math.hypot(...d), t = d.map((v) => v / L), h = Math.hypot(t[0], t[1])
      const x = h > 0.01 ? [-t[1] / h, t[0] / h, 0] : [1, 0, 0], y = [t[1] * x[2] - t[2] * x[1], t[2] * x[0] - t[0] * x[2], t[0] * x[1] - t[1] * x[0]]
      const q = (p: V3): V3[] => [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([m, n]) => p.map((v, k) => v + (m * x[k] + n * y[k]) * w * 0.5) as V3)
      wood.loft([q(a), q(b)]); wood.cap(q(a), false); wood.cap(q(b), true)
    }
  }
  const box = (x0: number, x1: number, z0: number, z1: number): UZ[] => [[x0, z0], [x1, z0], [x1, z1], [x0, z1]]
  /** A window: a raised frame with closed sides, the pane set back in it, and open shutters beside it. */
  const win = (F: Face, u: number, w: number, z0: number, z1: number, o: { shut?: number; frame?: Part; fw?: number; pane?: Part; sill?: boolean; bars?: boolean } = {}) => {
    const h = w / 2, fr = o.frame ?? stone, fw = o.fw ?? 0.18
    bar(fr, F, box(u - h, u + h, z0, z1), fw, 0, 0.17, true)
    rect(o.pane ?? glass, F, u - h, u + h, z0, z1, 0.07)
    if (detail && o.bars) bar(wood, F, [[u, z0], [u, z1]], 0.08, 0.07, 0.13)
    if (o.shut) for (const s of [-1, 1]) {
      const a = u + s * (h + fw / 2 + 0.02), b = a + s * o.shut
      block(wood, F, Math.min(a, b), Math.max(a, b), z0 - 0.03, z1 + 0.03, 0, 0.12, detail ? 'b' : 'bu')
      if (detail) bar(wood, F, box(Math.min(a, b) + 0.05, Math.max(a, b) - 0.05, z0 + 0.02, z1 - 0.02), 0.08, 0.1, 0.18, true)
    }
    if (detail && o.sill !== false) block(stone, F, u - h - 0.22, u + h + 0.22, z0 - 0.24, z0 - 0.08, 0, 0.26)
  }
  /** Closed two-leaf shutters in a stone frame, as the upper windows show in every photo. */
  const shut = (F: Face, u: number, w: number, z0: number, z1: number) => {
    const h = w / 2
    if (detail) bar(stone, F, box(u - h, u + h, z0, z1), 0.16, 0, 0.1, true)
    for (const s of [-1, 1]) {
      const a = Math.min(u + s * 0.02, u + s * h), b = Math.max(u + s * 0.02, u + s * h)
      if (detail) { block(wood, F, a, b, z0, z1, 0, 0.17); bar(wood, F, box(a + 0.06, b - 0.06, z0 + 0.06, z1 - 0.06), 0.1, 0.16, 0.23, true); bar(wood, F, [[a + 0.06, (z0 + z1) / 2], [b - 0.06, (z0 + z1) / 2]], 0.1, 0.16, 0.23) }
    }
    if (!detail) block(wood, F, u - h, u + h, z0, z1, 0, 0.17)
    if (detail) block(stone, F, u - h - 0.2, u + h + 0.2, z0 - 0.22, z0 - 0.08, 0, 0.24)
  }
  /** An opening with a round or pointed head: raised surround, pane set back. */
  const arched = (F: Face, o: UZ[], fw: number, p: Part, d = 0.17) => { bar(stone, F, o, fw, 0, d, false); pane(p, F, o, 0.07) }
  /** An iron grille over a window. */
  const grille = (F: Face, u: number, w: number, z0: number, z1: number) => {
    if (!detail) return
    for (let i = 0; i <= 4; i++) bar(wood, F, [[u - w / 2 + (w * i) / 4, z0], [u - w / 2 + (w * i) / 4, z1]], 0.05, 0.2, 0.26)
    for (let i = 0; i <= 4; i++) bar(wood, F, [[u - w / 2, z0 + ((z1 - z0) * i) / 4], [u + w / 2, z0 + ((z1 - z0) * i) / 4]], 0.05, 0.2, 0.26)
    for (const s of [-1, 1]) for (const z of [z0 + 0.05, z1 - 0.05]) block(wood, F, u + s * w / 2 - 0.03, u + s * w / 2 + 0.03, z - 0.03, z + 0.03, 0, 0.23)
  }
  const disc = (u: number, z: number, r: number, n: number): UZ[] => Array.from({ length: n }, (_, i) => [u + r * Math.cos((i * 2 * Math.PI) / n), z + r * Math.sin((i * 2 * Math.PI) / n)] as UZ)
  const plate = (p: Part, F: Face, o: UZ[], d: number) => flat(p, o.map(([u, z]) => F(u, z, d)))
  /** A coat of arms or relief: a raised shield. */
  const shield = (F: Face, u: number, z: number, h: number) => {
    const w = h * 0.4, o: UZ[] = [[u, z - h / 2], [u + w * 0.8, z - h * 0.2], [u + w, z + h * 0.35], [u, z + h / 2], [u - w, z + h * 0.35], [u - w * 0.8, z - h * 0.2]]
    plate(stone, F, o, 0.16)
    for (let i = 0; i < o.length; i++) { const a = o[i], b = o[(i + 1) % o.length]; stone.quad(F(a[0], a[1], 0), F(b[0], b[1], 0), F(b[0], b[1], 0.16), F(a[0], a[1], 0.16)) }
  }
  /** A stone balustrade along a wall frame: base, rail and balusters. */
  const balustrade = (F: Face, u0: number, u1: number, z0: number, z1: number, d0: number, d1: number, n: number) => {
    block(stone, F, u0, u1, z0, z0 + 0.12, d0, d1, ''); block(stone, F, u0, u1, z1 - 0.15, z1, d0, d1, '')
    if (!detail) { for (let i = 0; i < Math.round(n / 4); i++) { const m = Math.round(n / 4), u = u0 + ((i + 0.5) * (u1 - u0)) / m; block(stone, F, u - 0.16, u + 0.16, z0 + 0.12, z1 - 0.15, d0 + 0.05, d1 - 0.05, 'tu') } return }
    for (let i = 0; i < n; i++) {
      const c = F(u0 + ((i + 0.5) * (u1 - u0)) / n, 0, (d0 + d1) / 2), h = z1 - z0 - 0.27, k = (r: number, t: number) => gon(c[0], c[1], r, z0 + 0.12 + h * t, 6)
      stone.loft([k(0.06, 0), k(0.1, 0.35), k(0.05, 0.62), k(0.07, 1)])
    }
  }

  // ---- frames of the walls, from the cadastre's plan
  const S1 = face([0, -1], 12.6), S2 = face([0, -1], 9.3) // sea front of the loggia, and the wall behind it
  const E = face([1, 0], 23.8), N = face([0, 1], -2.2), CH = face([1, 0], 10.4)
  const WN: P2 = [-0.9621, -0.2726], W = face(WN, 0, -16.7, -9.3) // west side: u = minus the distance from the south-west corner
  const WEST = 13.35, STR = 11.85, FLOOR = 5.1, RAIL = 6.25, CAP = 8.85, SOFF = 10.25, PAR = 12.3, EAVE = 15.7
  const COL = [0, 1, 2, 3, 4, 5].map((i) => -3.6 + i * 3.64)

  // ---- west wing: a stone block under wide wooden eaves
  const hipZ = (x: number, y: number) => 15.5 - 0.36 * (-0.106 * (x + 13.7) + 0.994 * (y - 3)) // the slope down to the street behind
  rect(stone, S2, -16.7, -4.6, 0, WEST, 0)
  const B: P2 = [-20.9, 5.6], Q: P2 = [-12, 8.1], H: P2 = [-18.6, 6.25]
  wall(stone, B, [-16.7, -9.3], 0, WEST)
  wall(stone, H, B, 0, 13.85, WEST); wall(stone, Q, H, 0, hipZ(...Q) - 0.1, 13.85)
  for (const [F, a, b] of [[S2, -16.7, -4.6], [W, -15.4, 0]] as [Face, number, number][]) {
    course(stone, F, a - (F === S2 ? 0.1 : 0), b + (F === W ? 0.1 : 0), [[0, STR - 0.12], [0.12, STR - 0.02], [0.12, STR + 0.06], [0, STR + 0.14]], true)
    course(stone, F, a - (F === S2 ? 0.12 : 0), b + (F === W ? 0.12 : 0), [[0, 0], [0.14, 0], [0.14, 0.9], [0, 1.05]], true)
  }
  for (const u of [-13.05, -8.75]) {
    win(S2, u, 1.4, 6.45, 8.75, { shut: 0.62, bars: true })
    win(S2, u, 1.25, 1.35, 3.75); grille(S2, u, 1.25, 1.35, 3.75)
  }
  shield(S2, -10.9, 7.7, 1.15)
  // the little ogee windows under the eaves: eight to the sea, four to the side
  const ogee = (F: Face, u: number) => {
    const o: UZ[] = [[u - 0.27, 12.08], [u - 0.27, 12.66], [u - 0.18, 12.84], [u, 12.98], [u + 0.18, 12.84], [u + 0.27, 12.66], [u + 0.27, 12.08]]
    if (detail) { bar(stone, F, [...o].reverse(), 0.12, 0, 0.14, true); pane(glass, F, o, 0.07) } else pane(glass, F, o, 0.07)
  }
  for (let i = 0; i < 8; i++) ogee(S2, -15.35 + i * 1.21)
  for (const t of [1.75, 4.65, 8.5, 12]) ogee(W, -t)
  for (const t of [8.7, 13.4]) {
    win(W, -t, 1.15, 6.45, 8.75, { shut: 0.55, bars: true })
    win(W, -t, 1.15, 1.35, 3.85, { pane: stone, fw: 0.14 }) // walled-up openings
  }
  // the roof round the middle: sea side, west side, and the long slope to the street, which also covers the north wing
  const A3: V3 = [-17.6, -10.25, WEST], B3: V3 = [-21.95, 5.75, WEST], R0: V3 = [-12, -3, 15.5], R1: V3 = [-13.7, 3, 15.5], R2: V3 = [2.5, 4.45, 15.5]
  const at = (x: number, y: number): V3 => [x, y, hipZ(x, y)], H3 = at(-19.3, 6.6)
  const NE = at(9.2, 14.75), SEn: V3 = [9.4, 6.2, NE[2]]
  roof([
    [A3, [-4.6, -10.25, WEST], [-4.6, -3, 15.5], R0], [B3, A3, R0, R1], [H3, B3, R1],
    [R1, R2, NE], [R1, NE, at(-11.9, 12.5)], [R1, at(-11.9, 12.5), at(-12.2, 8.7)], [R1, at(-12.2, 8.7), H3], [R2, SEn, NE],
  ], 0.24, wood)
  tiles(A3, [-4.6, -10.25, WEST]); tiles(B3, A3); tiles(NE, at(-11.9, 12.5))
  if (detail) { // rafter ends
    for (let i = 0; i < 14; i++) block(wood, S2, -16.9 + i * 0.93, -16.72 + i * 0.93, WEST - 0.36, WEST - 0.18, -0.02, 0.85)
    for (let i = 0; i < 17; i++) block(wood, W, -15.2 + i * 0.93, -15.02 + i * 0.93, WEST - 0.36, WEST - 0.18, -0.02, 0.85)
  }

  // ---- north wing to the street, and the low terrace at its west end (no photo shows the street front)
  const n0: P2 = [-11.5, 11.6], n1: P2 = [8.1, 13.7], n2: P2 = [8.6, 6.6]
  wall(stone, n1, n0, 0, hipZ(...n1) - 0.1, hipZ(...n0) - 0.1); wall(stone, n0, Q, 0, hipZ(...n0) - 0.1, hipZ(...Q) - 0.1)
  const eastZ = 12.45 // the hip over the wing's east end
  wall(stone, n2, n1, 0, eastZ, 12.4); wall(stone, [2.45, 4.55], n2, 9, 15.35, eastZ); wall(stone, [0.9, 4.41], [2.45, 4.55], 9, 15.35)
  const EN = face([0.9975, 0.0703], 0, 8.1, 13.7)
  for (const k of [2.1, 3.3, 4.5]) win(EN, -k, 0.6, 10.1, 10.8, { sill: false })
  win(EN, -3.3, 1.1, 6.2, 8.1)
  const T0: P2 = [-22.6, 11.3], TZ = 5.45
  mass(stone, [B, Q, n0, T0], 0, TZ, stone, [0, 1])
  for (const [a, b] of [[T0, B], [n0, T0]] as [P2, P2][]) {
    const L = Math.hypot(b[0] - a[0], b[1] - a[1]), n: P2 = [(b[1] - a[1]) / L, -(b[0] - a[0]) / L], F = face(n, 0, a[0], a[1])
    course(stone, F, -0.15, L + 0.15, [[0, 4.5], [0.16, 4.62], [0.16, 4.75], [0, 4.85]], true)
    course(stone, F, -0.13, L + 0.13, [[0, TZ - 0.12], [0.14, TZ - 0.02], [0.14, TZ + 0.06], [0, TZ + 0.06]], true)
    balustrade(F, 0.35, L - 0.35, TZ, TZ + 0.95, -0.4, -0.1, Math.round(L / 0.4))
    for (const u of [0.02, L - 0.4]) block(stone, F, u, u + 0.38, TZ, TZ + 1.02, -0.44, -0.06, 'u')
    if (L < 7) for (const u of [L * 0.3, L * 0.72]) { arched(F, opening(u, 0.95, 0.2, 2.7, 0.95, seg), 0.22, stone); win(F, u, 0.95, 1.2, 2.75, { sill: false, fw: 0.12, pane: stone }) }
  }

  // ---- the middle: plant rooms on flat roofs, behind and above the wings
  mass(stone, [[-12, -3], [1, -3], [1, 4.55], [-13.7, 3]], 10, 17.1, stone)
  mass(stone, [[-5.7, 3], [-0.7, 3], [-0.9, 8.4], [-5.9, 7.9]], 12, 17.5, stone)
  mass(stone, [[1, -3], [3.6, -3], [3.4, 4.85], [1, 4.55]], 9, 14.1, stone, [3])
  mass(stone, [[3.4, 3.2], [9.2, 3.8], [8.6, 6.6], [3.4, 4.9]], 9, 12.2, stone, [3])

  // ---- main wing over the loggia
  const X0 = -4.6, X1 = 23.8
  rect(stone, S2, X0, X1, WEST - 2.2, EAVE, 0)
  wall(stone, [X0, -2.2], [X0, -9.3], 11, EAVE)
  flat(stone, [[X0, -1.54, EAVE], [X0, -9.96, EAVE], [X0, -9.96, EAVE + 0.06], [X0, -5.75, 17.22], [X0, -1.54, EAVE + 0.06]] as V3[])
  // the courtyard front, five bays
  rect(stone, N, -X1, -10.4, 0, EAVE, 0); rect(stone, N, -10.4, -X0, 9, EAVE, 0)
  // moulded stone cornice under the tiles
  const corn: UZ[] = [[0, EAVE - 1.0], [0.14, EAVE - 0.92], [0.14, EAVE - 0.6], [0.3, EAVE - 0.5], [0.3, EAVE - 0.38], [0.66, EAVE - 0.16], [0.66, EAVE + 0.02]]
  const cornice = detail ? corn : [corn[0], corn[2], corn[5], corn[6]]
  course(stone, S2, X0, 21, cornice); course(stone, N, -X1, -10.4, cornice); course(stone, E, -9, -2.2, cornice)
  cornice.slice(1).forEach(([d1, z1], i) => {
    const [d0, z0] = cornice[i]
    stone.quad(S2(X0, z0, 0), S2(X0, z0, d0), S2(X0, z1, d1), S2(X0, z1, 0)) // its west end, and the mitred corner to the court
    stone.quad(N(-X1 - d0, z0, d0), N(-X1, z0, d0), N(-X1, z1, d1), N(-X1 - d1, z1, d1)); stone.quad(E(-2.2, z0, d0), E(-2.2 + d0, z0, d0), E(-2.2 + d1, z1, d1), E(-2.2, z1, d1))
  })
  const ry = -5.75, rz = EAVE + 1.62
  const g: V3[] = [[X0 - 0.35, -10.2, EAVE + 0.1], [24.62, -10.2, EAVE + 0.1], [24.62, -1.3, EAVE + 0.1], [X0 - 0.35, -1.3, EAVE + 0.1]], r0: V3 = [X0 - 0.35, ry, rz], r1: V3 = [20.2, ry, rz]
  roof([[g[0], g[1], r1, r0], [g[1], g[2], r1], [g[2], g[3], r0, r1]], 0.16, stone)
  tiles(g[0], [20.4, -10.2, g[0][2]]); tiles(g[2], [10.4, -1.3, g[2][2]]); tiles([24.62, -6.4, g[0][2]], g[2])
  for (let i = 0; i < 7; i++) shut(S2, -3.1 + i * 2.72, 1.15, 12.25, 14.15)
  for (let i = 0; i < 5; i++) {
    const u = -(11.95 + i * 2.45)
    shut(N, u, 1.15, 12.0, 13.95); shut(N, u, 1.25, 5.5, 8.7)
    const door = i === 1 || i === 3
    arched(N, opening(u, 0.62, door ? 0.3 : 1.1, 3.1, 0.62, seg), 0.2, door ? wood : glass)
  }
  course(stone, N, -X1 - 0.26, -10.4, [[0, 4.85], [0.14, 4.95], [0.14, 5.08], [0, 5.18]], true); if (detail) course(stone, N, -X1, -10.4, [[0, 11.1], [0.12, 11.2], [0.12, 11.3], [0, 11.4]], true)

  // ---- ground floor of the sea front
  const door = opening(5.5, 0.85, 0.25, 2.75, 0.85, seg), OC = 20.2
  pierced(stone, S1, 4.2, 6.8, 0, 4.7, door, 0); reveal(stone, S1, door, 0, -0.4); pane(oak, S1, door, -0.4)
  if (detail) bar(oak, S1, [[5.5, 0.25], [5.5, 3.55]], 0.08, -0.4, -0.33)
  block(stone, S1, 4.45, 6.55, 0, 0.25, 0, 0.35)
  rect(stone, S1, -6.4, 4.2, 0, 4.7, 0); rect(stone, S1, 6.8, X1, 0, 4.7, 0)
  wall(stone, [-6.4, -9.3], [-6.4, -12.6], 0, 4.7)
  const SW = face([-1, 0], 6.4) // west end of the loggia: u = -y
  const ledge: UZ[] = detail ? [[0, 4.7], [0.14, 4.78], [0.14, 4.92], [0.26, 5.0], [0.26, FLOOR], [0, FLOOR]] : [[0, 4.7], [0.26, 4.95], [0.26, FLOOR], [0, FLOOR]]
  course(stone, S1, -6.4 - 0.26, X1 + 0.26, ledge, true); course(stone, SW, 9.3, 12.86, ledge, true); course(stone, E, -12.86, -2.06, ledge, true)
  for (const u of [-1.75, 13.0]) { win(S1, u, 1.15, 1.55, 3.15, { sill: false }); grille(S1, u, 1.35, 1.45, 3.25) }
  // the round window of the east block: a splayed ring with the glass in its middle
  { const n = detail ? 16 : 10, a = disc(OC, 3.45, 0.78, n), b = disc(OC, 3.45, 0.58, n), c = disc(OC, 3.45, 0.36, n)
    for (let i = 0; i < n; i++) { const j = (i + 1) % n, q = (o: UZ[], k: number, d: number) => S1(o[k][0], o[k][1], d); stone.quad(q(a, i, 0), q(a, j, 0), q(b, j, 0.2), q(b, i, 0.2)); stone.quad(q(b, i, 0.2), q(b, j, 0.2), q(c, j, 0.07), q(c, i, 0.07)) }
    plate(glass, S1, c, 0.07) }
  if (detail) { // relief of the patron saint, left of the door
    bar(stone, S1, box(1.5, 2.4, 3.2, 4.35), 0.12, 0, 0.16, true); shield(S1, 1.95, 3.78, 0.85)
  }

  // ---- the loggia: five wide arches on slender columns
  const D = 0.42 // thickness of the arcade
  stone.quad([-6.4, -12.6, FLOOR], [14.9, -12.6, FLOOR], [14.9, -9.3, FLOOR], [-6.4, -9.3, FLOOR])
  const f0 = COL[0] - 0.25, f1 = COL[5] + 0.25
  // solid pier at the west corner
  rect(stone, S1, -6.4, f0, FLOOR, SOFF, 0); block(stone, S1, f0 - 0.001, f0, FLOOR, SOFF, -D, 0, 'tubl')
  stone.quad([f0, -12.6 + D, FLOOR], [-6.4 + D, -12.6 + D, FLOOR], [-6.4 + D, -12.6 + D, SOFF], [f0, -12.6 + D, SOFF])
  // the arcade wall: basket arches from capital to capital
  const basket = (uc: number, hw: number, rise: number): UZ[] => Array.from({ length: 2 * seg + 1 }, (_, i) => { const t = Math.PI - (i * Math.PI) / (2 * seg); return [uc + hw * Math.sign(Math.cos(t)) * Math.abs(Math.cos(t)) ** 0.86, CAP + rise * Math.sin(t) ** 0.86] as UZ })
  for (let i = 0; i < 5; i++) {
    const c = (COL[i] + COL[i + 1]) / 2, a = basket(c, 1.6, 0.92), u0 = i ? COL[i] : f0, u1 = i < 4 ? COL[i + 1] : f1
    for (const [d, s] of [[0, 1], [-D, -1]]) {
      const q = (p: UZ[]) => flat(stone, (s > 0 ? p : [...p].reverse()).map(([u, z]) => S1(u, z, d)))
      q([[u0, CAP], a[0], [a[0][0], SOFF], [u0, SOFF]]); q([a[2 * seg], [u1, CAP], [u1, SOFF], [a[2 * seg][0], SOFF]])
      for (let k = 0; k < 2 * seg; k++) q([a[k], a[k + 1], [a[k + 1][0], SOFF], [a[k][0], SOFF]])
    }
    for (let k = 0; k < 2 * seg; k++) stone.quad(S1(a[k][0], a[k][1], 0), S1(a[k][0], a[k][1], -D), S1(a[k + 1][0], a[k + 1][1], -D), S1(a[k + 1][0], a[k + 1][1], 0))
    if (detail) bar(stone, S1, a, 0.12, -0.02, 0.07) // the archivolt
    balustrade(S1, u0 + 0.28, u1 - 0.28, FLOOR, RAIL, -0.36, -0.06, 11)
  }
  const column = (x: number, y: number) => {
    const n = detail ? 10 : 6, r = (z: number, a: number) => gon(x, y, a, z, n), c: Face = face([0, -1], -y, x)
    block(stone, c, -0.26, 0.26, FLOOR, RAIL + 0.03, -0.26, 0.26, 'u')
    if (detail) { bar(stone, c, disc(0, 5.68, 0.13, 8), 0.06, 0.25, 0.31, true)
      stone.loft([r(RAIL + 0.03, 0.22), r(RAIL + 0.12, 0.22), r(RAIL + 0.17, 0.17), r(7.0, 0.18), r(7.03, 0.21), r(7.12, 0.21), r(7.15, 0.165), r(CAP - 0.42, 0.14), r(CAP - 0.36, 0.17), r(CAP - 0.3, 0.17), r(CAP - 0.12, 0.25)])
      for (const s of [-1, 1]) block(stone, c, s * 0.2 - 0.07, s * 0.2 + 0.07, CAP - 0.28, CAP - 0.12, -0.24, 0.24, '') // volutes
    } else stone.loft([r(RAIL + 0.03, 0.2), r(CAP - 0.35, 0.16), r(CAP - 0.12, 0.25)])
    block(stone, c, -0.25, 0.25, CAP - 0.12, CAP, -0.25, 0.25, '')
  }
  for (const x of COL) {
    column(x, -12.6 + D / 2)
    if (detail) course(stone, S1, x - 0.2, x + 0.2, [[0, 4.05], [0.2, 4.25], [0.34, 4.5], [0.34, 4.8], [0, 4.8]], true) // scrolled brackets
  }
  // the open bay at the west end, between two columns
  const wv = [9.72, 11.0] as const, wa = arch((wv[0] + wv[1]) / 2, 0.42, CAP, 0.42, detail ? 5 : 3)
  for (const [d, s] of [[0, 1], [-D, -1]]) {
    const q = (p: UZ[]) => flat(stone, (s > 0 ? p : [...p].reverse()).map(([u, z]) => SW(u, z, d)))
    const n = wa.length - 1
    q([[9.3, CAP], wa[0], [wa[0][0], SOFF], [9.3, SOFF]]); q([wa[n], [11.2, CAP], [11.2, SOFF], [wa[n][0], SOFF]])
    for (let k = 0; k < n; k++) q([wa[k], wa[k + 1], [wa[k + 1][0], SOFF], [wa[k][0], SOFF]])
    q([[11.2, FLOOR], [s > 0 ? 12.6 : 12.6 - D, FLOOR], [s > 0 ? 12.6 : 12.6 - D, SOFF], [11.2, SOFF]])
  }
  for (let k = 0; k + 1 < wa.length; k++) stone.quad(SW(wa[k][0], wa[k][1], 0), SW(wa[k][0], wa[k][1], -D), SW(wa[k + 1][0], wa[k + 1][1], -D), SW(wa[k + 1][0], wa[k + 1][1], 0))
  block(stone, SW, 11.2, 11.201, FLOOR, SOFF, -D, 0, 'tubr')
  column(-6.4 + D / 2, -9.55); column(-6.4 + D / 2, -10.96)
  balustrade(SW, 9.8, 10.7, FLOOR, RAIL, -0.36, -0.06, 3)
  // inside: the back wall with five pedimented windows, and the coffered ceiling
  rect(stone, S2, X0, 14.9, FLOOR - 0.1, WEST - 2.2, 0)
  for (let i = 0; i < 5; i++) {
    const u = (COL[i] + COL[i + 1]) / 2
    win(S2, u, 1.05, 5.6, 7.75, { shut: 0.4, bars: true, sill: false, fw: 0.2 })
    if (detail) {
      block(stone, S2, u - 1.3, u + 1.3, 8.05, 8.2, 0, 0.26)
      bar(stone, S2, [[u - 1.25, 8.25], [u - 0.35, 8.85]], 0.13, 0, 0.24); bar(stone, S2, [[u + 0.35, 8.85], [u + 1.25, 8.25]], 0.13, 0, 0.24)
      shield(S2, u, 8.75, 0.75)
    }
  }
  wood.quad([14.9, -12.4, SOFF - 0.1], [-6.2, -12.4, SOFF - 0.1], [-6.2, -9.3, SOFF - 0.1], [14.9, -9.3, SOFF - 0.1])
  if (detail) {
    for (let i = 0; i < 22; i++) { const x = -5.7 + i * 0.95; block(wood, S2, x - 0.07, x + 0.07, SOFF - 0.28, SOFF - 0.1, 0, 2.9, 't') }
    for (const d of [0.95, 1.95]) block(wood, S2, -5.98, 14.9, SOFF - 0.26, SOFF - 0.1, d - 0.07, d + 0.07, 't')
  }
  // the wide wooden eaves with their lean-to of tiles
  const ex = -7.75, ey = -14.0, ez = 10.45, q1: V3 = [ex, ey, ez], q2: V3 = [16, ey, ez], q3: V3 = [16, -9.3, ez + 1.6], q4: V3 = [-3.05, -9.3, ez + 1.6], q5: V3 = [ex, -9.3, ez]
  roof([[q1, q2, q3, q4], [q5, q1, q4]], 0.2, wood)
  tiles(q1, q2); tiles([ex, -9.4, ez], q1)
  for (let i = 0; i < (detail ? 27 : 0); i++) block(wood, S1, -6.3 + i * 0.81, -6.16 + i * 0.81, ez - 0.42, ez - 0.16, -0.02, 1.25)
  for (let i = 0; i < (detail ? 4 : 0); i++) block(wood, SW, 9.5 + i * 0.9, 9.64 + i * 0.9, ez - 0.42, ez - 0.16, -0.02, 1.2)

  // ---- east block: ochre render between stone quoins, under a flat coping
  const R0u = 16.2, R1u = 23.25
  rect(stone, S1, f1, R0u, FLOOR, PAR, 0); rect(render, S1, R0u, R1u, FLOOR, PAR - 0.55, 0); rect(stone, S1, R0u, R1u, PAR - 0.55, PAR, 0); rect(stone, S1, R1u, X1, FLOOR, PAR, 0)
  wall(stone, [f1, -9.3], [f1, -12.6], FLOOR, PAR)
  stone.quad([f1, -12.6, PAR], [X1, -12.6, PAR], [X1, -9.3, PAR], [f1, -9.3, PAR])
  const cope: UZ[] = [[0, PAR - 0.2], [0.18, PAR - 0.08], [0.18, PAR + 0.12], [-0.35, PAR + 0.12], [-0.35, PAR]]
  course(stone, S1, f1 - 0.1, X1 + 0.18, cope, true); course(stone, E, -12.6, -10.6, cope, true)
  // its garden side
  rect(stone, E, -12.6, -2.2, 0, 4.7, 0)
  rect(stone, E, -12.6, -12.05, FLOOR, PAR, 0); rect(render, E, -12.05, -10.5, FLOOR, PAR, 0); rect(render, E, -10.5, -2.75, FLOOR, 14.7, 0); rect(stone, E, -2.75, -2.2, FLOOR, 14.7, 0); rect(stone, E, -10.5, -2.2, 14.7, EAVE, 0)
  win(S1, 20.1, 1.15, 6.25, 8.55, { bars: true, fw: 0.42, sill: false }); shield(S1, 20.1, 9.75, 0.95)
  if (detail) balustrade(S1, 19.5, 20.7, 5.25, 6.0, 0, 0.16, 4)
  win(E, -5, 1.15, 6.25, 8.55, { bars: true, fw: 0.3, sill: false }); win(E, -5, 1.0, 12.25, 14.1, { bars: true, fw: 0.3, sill: false })
  // the three flagpoles on the parapet
  for (const u of [16.7, 18.0, 19.3]) {
    const p = S1(u, 0, 0.3), n = 5, k = (z: number, r: number) => gon(p[0], p[1], r, z, n)
    stone.loft([k(PAR - 1.1, 0.055), k(21.4, 0.04)]); stone.cap(k(21.4, 0.04), true); stone.cap(k(PAR - 1.1, 0.055), false)
    for (const z of [PAR - 0.9, PAR - 0.35]) block(stone, S1, u - 0.06, u + 0.06, z, z + 0.12, 0, 0.3)
  }

  // ---- the clock tower on the garden corner
  const cx = 22.3, cy = -9.0, side = (h: number) => ([[0, -1], [1, 0], [0, 1], [-1, 0]] as P2[]).map((n) => face(n, h, cx, cy))
  const ring4 = (h: number, z: number): V3[] => [[cx - h, cy - h, z], [cx + h, cy - h, z], [cx + h, cy + h, z], [cx - h, cy + h, z]]
  const lo = side(1.5)
  rect(stone, lo[0], -1.5, 1.5, PAR, EAVE, 0); rect(stone, lo[3], -1.5, 1.5, PAR, EAVE + 0.2, 0)
  stone.loft([...cornice.map(([d, z]) => ring4(1.5 + d, z)), ring4(2.16, EAVE + 0.14)])
  const tz = EAVE + 0.14
  tile.loft([ring4(2.2, tz), ring4(2.42, tz), ring4(2.42, tz + 0.12), ring4(1.3, tz + 0.55)]); tile.cap(ring4(2.2, tz), false)
  for (let k = 0; k < 4; k++) if (k !== 2) { const c = ring4(2.42, tz + 0.1); tiles(c[k], c[(k + 1) % 4]) }
  const C0 = tz + 0.25, C1 = 18.95, up = side(1.32)
  up.forEach((F, k) => {
    rect(render, F, -1.17, 1.17, C0, C1 - 0.25, 0); rect(stone, F, -1.32, -1.17, C0, C1, 0); rect(stone, F, 1.17, 1.32, C0, C1, 0); rect(stone, F, -1.17, 1.17, C1 - 0.25, C1, 0)
    // a white dial in a stone ring; the sea and garden sides show in the photos, the others are taken as the same
    const z = 17.72, n = detail ? 20 : 10
    bar(stone, F, disc(0, z, 0.84, n), 0.16, 0, 0.2, true); plate(stone, F, disc(0, z, 0.84, n), 0.08)
    if (detail) { bar(wood, F, [[0, z - 0.1], [0.12, z + 0.52]], 0.08, 0.08, 0.15); bar(wood, F, [[0, z + 0.1], [0.05, z - 0.68]], 0.06, 0.08, 0.15)
      for (let i = 0; i < 12; i++) { const t = (i * Math.PI) / 6; bar(wood, F, [[0.6 * Math.cos(t), z + 0.6 * Math.sin(t)], [0.7 * Math.cos(t), z + 0.7 * Math.sin(t)]], 0.07, 0.08, 0.145) } }
    void k
  })
  stone.loft([ring4(1.32, C1), ring4(1.45, C1 + 0.08), ring4(1.45, C1 + 0.2), ring4(1.7, C1 + 0.4), ring4(1.7, C1 + 0.46)])
  const t2 = C1 + 0.46
  tile.loft([ring4(1.7, t2), ring4(1.82, t2), ring4(1.82, t2 + 0.1), ring4(0.05, t2 + 0.62)]); tile.cap(ring4(0.05, t2 + 0.62), true); tile.cap(ring4(1.7, t2), false)
  for (let k = 0; k < 4; k++) { const c = ring4(1.82, t2 + 0.08); tiles(c[k], c[(k + 1) % 4], 0.27) }
  // the iron bell cage with its two bells and the weather vane
  { const b = (z: number, r: number) => gon(cx, cy, r, z, detail ? 10 : 6), z = t2 + 0.6
    const bell = (h: number, r: number) => { wood.loft([b(h, r), b(h + r * 0.25, r * 0.78), b(h + r * 0.9, r * 0.6), b(h + r * 1.15, r * 0.2)]); wood.cap(b(h, r), false); wood.cap(b(h + r * 1.15, r * 0.2), true) }
    bell(z + 0.35, 0.46); bell(z + 1.0, 0.36)
    for (const n of [[Math.SQRT1_2, Math.SQRT1_2], [-Math.SQRT1_2, Math.SQRT1_2]] as P2[]) { // four bent stays
      for (const s of [-1, 1]) rod(([[1.0, z - 0.42], [0.95, z - 0.1], [0.6, z + 0.3], [0.6, z + 1.0], [0, z + 1.75]] as P2[]).map(([d, h]) => [cx + s * n[0] * d, cy + s * n[1] * d, h]), detail ? 0.08 : 0.12)
      if (detail) rod([[cx - n[0] * 0.6, cy - n[1] * 0.6, z + 0.31], [cx + n[0] * 0.6, cy + n[1] * 0.6, z + 0.31]], 0.07)
    }
    wood.loft([b(z + 1.4, 0.05), b(z + 3.0, 0.03)]); wood.cap(b(z + 3.0, 0.03), true)
    const V = (...o: UZ[]) => o.map(([u, h]) => [cx + u, cy, z + h] as V3)
    rod(V([-0.75, 2.3], [0.75, 2.05]), 0.07) // the arrow with its moon, and the angel on top
    if (detail) { rod(V([-0.62, 2.62], [-0.84, 2.45], [-0.84, 2.2], [-0.66, 2.05]), 0.09); rod(V([0.6, 2.24], [0.8, 2.04], [0.55, 1.95]), 0.07); rod(V([0, 2.55], [0, 3.15]), 0.2); rod(V([-0.3, 3.05], [0, 2.85], [0.3, 3.05]), 0.11) } }

  // ---- the chapel of the Llotja, which closes the garden court
  const cz = 10.45, po = opening(1.9, 1.62, 0, 3.35, 2.1, seg), pi = opening(1.9, 1.05, 0, 3.35, 1.45, seg)
  pierced(stone, CH, -2.2, 6.5, 0, 6.0, po, 0); rect(stone, CH, -2.2, 6.5, 6.0, cz, 0)
  { const steps = detail ? 3 : 1; let prev = po, d = 0
    for (let k = 1; k <= steps; k++) { const t = k / steps, o = opening(1.9, 1.62 + (1.05 - 1.62) * t, 0, 3.35, 2.1 + (1.45 - 2.1) * t, seg), dn = -0.5 * t; reveal(stone, CH, prev, d, dn, false); ring(stone, CH, prev, o, dn); prev = o; d = dn } }
  pane(stone, CH, [[0.85, 3.3], ...pi.slice(1, -1), [2.95, 3.3]], -0.5)
  block(stone, CH, 0.85, 2.95, 3.1, 3.3, -0.8, -0.4, 'b'); rect(wood, CH, 0.85, 2.95, 0.55, 3.1, -0.8); reveal(stone, CH, [[0.85, 0.55], [0.85, 3.1], [2.95, 3.1], [2.95, 0.55]], -0.5, -0.8, false); block(stone, CH, 0.3, 3.5, 0, 0.55, -0.8, 0.3)
  if (detail) bar(wood, CH, [[1.9, 0.55], [1.9, 3.1]], 0.08, -0.8, -0.72)
  figure(stone, CH(1.9, 3.35, -0.35), [1, 0], 1.2, detail ? 8 : 5, ROBE)
  bar(stone, CH, [[0.13, 3.0], ...arch(1.9, 1.77, 3.35, 2.3, seg), [3.67, 3.0]], 0.2, 0, 0.18)
  course(stone, CH, -2.2, 6.5, [[0, 5.95], [0.14, 6.05], [0.14, 6.13], [0, 6.25]], true)
  // rose window: stepped rings round a small light
  { const n = detail ? 18 : 10, rr = detail ? [1.5, 1.22, 0.95, 0.62] : [1.45, 0.9], u = 1.9, z = 7.75
    rr.forEach((r, i) => bar(stone, CH, disc(u, z, r, n), detail ? 0.2 : 0.35, 0, 0.24 - i * 0.04, true))
    rr.slice(0, -1).forEach((r, i) => { const a = [...disc(u, z, r, n), disc(u, z, r, n)[0]], b = [...disc(u, z, rr[i + 1], n), disc(u, z, rr[i + 1], n)[0]]; ring(stone, CH, a.reverse(), b.reverse(), 0.07) })
    plate(glass, CH, disc(u, z, rr[rr.length - 1], n), 0.07) }
  // corbel table and parapet
  course(stone, CH, -2.2, 6.5, [[0, 9.3], [0.22, 9.42], [0.22, cz], [-0.4, cz], [-0.4, 9.9]], true)
  if (detail) for (let i = 0; i < 11; i++) block(stone, CH, -1.85 + i * 0.8 - 0.1, -1.85 + i * 0.8 + 0.1, 9.12, 9.4, 0, 0.18)
  stone.quad([3.6, -2.6, 9.95], [10.1, -2.6, 9.95], [10.1, 6.5, 9.95], [3.6, 6.5, 9.95])
  wall(stone, [10.4, 6.5], [8.6, 6.6], 0, cz); wall(stone, [8.6, 6.6], [10.0, 6.5], 9.9, cz)
  // the bell gable
  { const o = opening(1.9, 0.45, 10.9, 12.5, 0.62, detail ? 5 : 3), G = face([1, 0], 10.15)
    pierced(stone, G, 0.6, 3.2, cz - 0.6, 14, o, 0)
    const back = face([-1, 0], -9.35); pierced(stone, back, -3.2, -0.6, cz - 0.6, 14, o.map(([u, z]) => [-u, z] as UZ).reverse(), 0)
    reveal(stone, G, o, 0, -0.8)
    wall(stone, [9.35, 0.6], [10.15, 0.6], cz - 0.6, 14); wall(stone, [10.15, 3.2], [9.35, 3.2], cz - 0.6, 14)
    stone.loft([[[9.25, 0.5, 14], [10.25, 0.5, 14], [10.25, 3.3, 14], [9.25, 3.3, 14]], [[9.25, 0.5, 14.16], [10.25, 0.5, 14.16], [10.25, 3.3, 14.16], [9.25, 3.3, 14.16]]] as V3[][])
    stone.cap([[9.25, 0.5, 14.16], [10.25, 0.5, 14.16], [10.25, 3.3, 14.16], [9.25, 3.3, 14.16]], true); stone.cap([[9.25, 0.5, 14], [10.25, 0.5, 14], [10.25, 3.3, 14], [9.25, 3.3, 14]], false)
    if (detail) for (const u of [0.95, 2.85]) block(stone, G, u - 0.3, u + 0.3, 12.45, 12.6, 0, 0.12) }

  // ---- low terraces beside the chapel, toward the street
  mass(stone, [[8.4, 6.55], [12, 6.6], [12, 14.0], [8.05, 13.65]], 0, 5.0, stone, [3]); mass(stone, [[12, 6.6], [14.75, 6.6], [14.2, 14.2], [12, 14.0]], 0, 3.6, stone, [3])

  const parts = { stone, render, tile, glass, wood, oak }
  for (const p of Object.values(parts)) for (let i = 1; i < p.pos.length; i += 3) if (p.pos[i] > 1e-6) p.pos[i] += LIFT
  return parts
}

/** Lamps in front of the building wash the sea front; the loggia is lit from inside, the upper wall from its roof. */
const lit = (p: V3, n: V3) => {
  const z = p[2] - LIFT
  if (p[1] > -8.8 || n[2] > 0.7) return 0
  if (p[1] > -12.2 && p[0] > -6.3 && p[0] < 15 && z > 5 && z < 10.3) return 0.75 // inside the loggia
  if (n[1] > -0.5) return n[0] > 0.5 ? 0.35 : 0.1
  if (p[0] > 15.5) return 0.4
  if (z > 11 && p[0] > -4.7) return 1
  return p[0] < -6.5 ? 0.45 : 0.6
}

if (import.meta.main) {
  const close = !process.argv.includes('--fast')
  for (const detail of [false, true]) {
    const p = build(detail)
    write('mallorca-consolat-de-mar', `mallorca-consolat-de-mar${detail ? '.detail' : ''}.glb`, [
      { part: p.stone, material: { ...MARES, floodlight: lit } }, { part: p.render, material: { ...finish('ochre-render', 0xf0d8a2), floodlight: lit } },
      { part: p.tile, material: finish('tile', 0xc0a288) }, { part: p.glass, material: PALETTE.window },
      { part: p.wood, material: { ...finish('shutter', 0x8e5641), floodlight: (q, n) => 0.6 * lit(q, n) } }, { part: p.oak, material: { ...finish('oak', 0xc98f4e), floodlight: lit } },
    ], detail ? 38000 : 8000, detail ? 1450000 : 248000, close)
  }
}
