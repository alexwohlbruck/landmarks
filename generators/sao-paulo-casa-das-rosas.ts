/**
 * Casa das Rosas — Espaço Haroldo de Campos de Poesia e Literatura,
 * Avenida Paulista 37, São Paulo: the mansion Ramos de Azevedo's office
 * designed (1928–1935) for his daughter, one of the last houses left on
 * the avenue, in its rose garden under the towers.
 *
 * Frame: built turned to bearing 43, so +x runs along Avenida Paulista
 * towards the south-east and +y faces the avenue (north-east).
 *
 * Levels of detail: a low model and a detail model
 * (models/sao-paulo-casa-das-rosas.detail.glb, from zoom 16). The low model
 * keeps the bold forms: the mansards with their curbs, the dormers, the
 * pavilion's steep roof, the cornices as plain bands, a panel and shutters
 * per real window with its stone surround, the veranda's columns (eight
 * sides) and its terrace parapets as solid walls. The detail model adds the
 * cornices' modillions, the window heads and sills, the pierced
 * balustrades as a coping and foot rail on pedestals with an X in each bay,
 * the iron crest on the pavilion roof, the rusticated quoins up the
 * pavilion's corners, the corbels under its balcony, and rounder columns.
 *
 * Sources:
 *  - OSM way/301601819 (the outline, 9.3 m). The plan is drawn on it: the
 *    main block, the corner pavilion standing forward on the avenue at its
 *    south-east end, the veranda along the front and the west side, the
 *    east bay and the service wing at the back.
 *  - Published: basement, ground floor, upper floor and attic; slate
 *    roofs, verandas on the ground floor and open terraces with pierced
 *    balustrades over them (pt.wikipedia, "Casa das Rosas").
 *  - Photos (Wikimedia Commons, all evidence):
 *    Casa_das_Rosas_fachada.jpg (Nancy Keiko, CC BY-SA 4.0), the avenue
 *    front with the pavilion on the left;
 *    Casa_das_Rosas_na_Avenida_Paulista.jpg and
 *    Casa_das_Rosas_vista_Lateral_em_2025.jpg (Boaventuravinicius, CC BY
 *    4.0), the front and the west side;
 *    Casa_das_Rosas_from_the_front_right_side.jpg and
 *    Casa_das_Rosas_from_the_Paulista_Cultural_Park's_Garden.jpg (João Z,
 *    CC BY-SA 4.0), the veranda's columns and the garden front;
 *    Casa_das_Rosas_seen_from_Avenida_Paulista,_São_Paulo.jpg (Wilfredor,
 *    CC BY-SA 4.0), the pavilion from the east;
 *    Casa_das_rosas_telhado.jpg (Cassio Sabacão, CC BY 4.0), the slate
 *    mansards and dormers;
 *    CASA_DAS_ROSAS_01.jpg (Renato Santiago Rodrigues, CC BY-SA 4.0), the
 *    side veranda and steps.
 *  - Read from the close-ups (fachada, vista Lateral, telhado): the
 *    terraces' balustrades are pierced panels with an X-and-ring pattern
 *    between square pedestals under a stone coping, drawn as a coping rail
 *    and a foot rail on pedestals with an X of bars in each bay; the
 *    veranda's columns are round, with square capitals and bases; the
 *    cornices are heavy and bracketed (a row of modillions); every window
 *    has a pale stone surround and a moulded head, the upper ones brown
 *    louvred shutters (closed on the pavilion's round-headed window, folded
 *    back beside the others); the pavilion's steep slate roof carries an
 *    iron crest round its flat top and a tall pedimented dormer with a
 *    balcony at its foot; the main mansard has pedimented dormers, one on
 *    the front behind the veranda and three on the west side; an arched
 *    hood on two columns marks the entrance beside the pavilion; the slate
 *    reads blue-grey.
 *  - Corrected from them: the first model put two dormers on the main
 *    mansard's front; the fachada photo shows one, centred on it.
 *  - Estimated from the photos (no lidar here; OSM's 9.3 m is about the
 *    main cornice): the raised ground floor (1.2 m), the cornice at 10 m,
 *    the main mansard to 13.3 m, the pavilion's walls to 11.5 m and its
 *    steep roof to 17 m, the veranda's terrace at 6 m, the dormers.
 *  - No look-only sources.
 *
 * Colours: pale beige render and stone as palette `stone`; the cornices,
 * surrounds, balustrades and columns as `trim`; the blue-grey slate of the
 * mansards (also their flat tops and the iron crest, which reads as dark);
 * the windows; the grey granite plinth; the brown wood of the shutters and
 * doors.
 *
 * Night: the windows glow; the house is otherwise unlit.
 *
 * Left out: the X-and-ring tracery inside the balustrade panels (drawn as a
 * plain X), the rustication joints, the cartouche over the entrance arch,
 * the garden, the iron fence and gate piers on the avenue.
 *
 * Doubts: every height (above); the rear service wing is drawn from the
 * outline with the main block's details, no photo shows it well.
 */
import { Part, type V3 } from './mesh'
import { PALETTE, finish } from './palette'
import { block, cap, inset, rect, walls, type XY } from './chi-aon-center'
import { archOn, face, pedimentOn, rectOn } from './phl-independence-hall'
import { type Lod, hbar, post, prism, rail, ringCap, writeModel } from './sao-paulo-paulista-kit'

const ID = 'sao-paulo-casa-das-rosas'
const NAME = 'Casa das Rosas'
const ANCHOR: [number, number] = [-46.6451964, -23.5711268]
const BEARING = 43

const ZB = 1.2, ZC = 10 // ground floor level, main cornice
const ZT = 6.1 // the veranda terrace

type Parts = { stone: Part; trim: Part; slate: Part; win: Part; granite: Part; wood: Part; d: boolean }

/** A mansard over ring r from z0: a steep lower slope in by d0 over h0, then a low upper slope in by d1 over h1. */
function mansard(slate: Part, r: XY[], z0: number, d0: number, h0: number, d1: number, h1: number, curb?: Part) {
  const a = inset(r, d0), b = inset(r, d0 + d1)
  walls(slate, r, z0, z0 + h0, a)
  if (curb) {
    // the moulded curb at the break of the slopes
    const c = inset(r, d0 - 0.15)
    walls(curb, c, z0 + h0 - 0.3, z0 + h0)
    ringCap(curb, c, a, z0 + h0)
  }
  walls(slate, a, z0 + h0, z0 + h0 + h1, b)
  cap(slate, b, z0 + h0 + h1)
  return b
}

/** A heavy cornice over ring r at z: a band `out` proud, with a row of modillions under it. */
function cornice(p: Parts, r: XY[], z: number, out = 0.45, h = 0.7) {
  block(p.trim, p.trim, inset(r, -out), z - h * 0.45, z, 0.15)
  cap(p.trim, inset(r, -out), z - h * 0.45, false)
  for (let i = 0; i < r.length; i++) {
    const a = r[i], b = r[(i + 1) % r.length], L = Math.hypot(b[0] - a[0], b[1] - a[1])
    hbar(p.trim, a, b, 0, L, 0.12, z - h, z - h * 0.45) // the frieze moulding
    if (!p.d) continue // the modillions are the detail model's
    const n = Math.floor(L / 1.3)
    for (let k = 0; k < n; k++) {
      const s = (L - (n - 1) * 1.3) / 2 + k * 1.3
      hbar(p.trim, a, b, s - 0.12, s + 0.12, out - 0.05, z - h * 0.45 - 0.35, z - h * 0.45, true)
    }
  }
}

/**
 * A window on wall a→b centred c, half-width hw, from z0 to z1: a stone
 * surround, a moulded head, the glass, and shutters folded back beside it
 * (or closed over it).
 */
function window(p: Parts, a: XY, b: XY, c: number, hw: number, z0: number, z1: number, shutters: 'open' | 'closed' | 'none' = 'open', arch = false) {
  if (arch) {
    archOn(p.trim, a, b, c, hw + 0.22, z0 - 0.15, z1 - hw, 0.05)
    archOn(shutters === 'closed' ? p.wood : p.win, a, b, c, hw, z0, z1 - hw, 0.09)
  } else {
    rectOn(p.trim, a, b, c, hw + 0.22, z0 - 0.2, z1 + 0.15, 0.05)
    rectOn(shutters === 'closed' ? p.wood : p.win, a, b, c, hw, z0, z1, 0.09)
    if (p.d) hbar(p.trim, a, b, c - hw - 0.4, c + hw + 0.4, 0.22, z1 + 0.15, z1 + 0.45, true) // the head
  }
  if (p.d) hbar(p.trim, a, b, c - hw - 0.3, c + hw + 0.3, 0.16, z0 - 0.25, z0 - 0.1, true) // the sill
  if (shutters === 'open') {
    rectOn(p.wood, a, b, c - hw - 0.25 - hw / 2, hw / 2, z0, z1, 0.07)
    rectOn(p.wood, a, b, c + hw + 0.25 + hw / 2, hw / 2, z0, z1, 0.07)
  }
}

/** Windows spread over a wall: n per wall, evenly. */
function windowRow(p: Parts, a: XY, b: XY, n: number, hw: number, z0: number, z1: number, shutters: 'open' | 'closed' | 'none', skip: (c: number) => boolean = () => false) {
  const L = Math.hypot(b[0] - a[0], b[1] - a[1]), step = L / n
  for (let k = 0; k < n; k++) { const c = step * (k + 0.5); if (!skip(c)) window(p, a, b, c, hw, z0, z1, shutters) }
}

/**
 * A pierced balustrade from a to b at z: square pedestals about every 2.4 m,
 * a coping rail and a foot rail, and an X of bars in each bay.
 */
function balustrade(trim: Part, a: XY, b: XY, z: number, h = 0.95, detail = true) {
  const L = Math.hypot(b[0] - a[0], b[1] - a[1]), n = Math.max(1, Math.round(L / 2.4))
  const at = (t: number, zz: number): V3 => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, zz]
  if (!detail) {
    // the low model: one bold parapet with its coping, the pierced panels read as a wall
    const u: XY = [(b[0] - a[0]) / L, (b[1] - a[1]) / L], w = 0.14
    const r: XY[] = [[a[0] - u[1] * w, a[1] + u[0] * w], [b[0] - u[1] * w, b[1] + u[0] * w], [b[0] + u[1] * w, b[1] - u[0] * w], [a[0] + u[1] * w, a[1] - u[0] * w]]
    const ccw = (r[1][0] - r[0][0]) * (r[2][1] - r[0][1]) - (r[1][1] - r[0][1]) * (r[2][0] - r[0][0]) > 0
    block(trim, trim, ccw ? r : [...r].reverse(), z, z + h, 0.06)
    return
  }
  for (let k = 0; k <= n; k++) { const q = at(k / n, z); post(trim, q[0], q[1], 0.45, z, z + h + 0.1) }
  rail(trim, at(0, z + h - 0.1), at(1, z + h - 0.1), 0.32) // the coping
  rail(trim, at(0, z + 0.12), at(1, z + 0.12), 0.26) // the foot
  for (let k = 0; k < n; k++) {
    const t0 = k / n + 0.12 / L * 2, t1 = (k + 1) / n - 0.12 / L * 2
    rail(trim, at(t0, z + 0.22), at(t1, z + h - 0.25), 0.09)
    rail(trim, at(t0, z + h - 0.25), at(t1, z + 0.22), 0.09)
  }
}

/** A round column with a square base and capital. */
function column(trim: Part, x: number, y: number, z0: number, z1: number, r = 0.27, seg = 10) {
  post(trim, x, y, 2 * r + 0.2, z0, z0 + 0.3)
  for (let k = 0; k < seg; k++) {
    const t0 = (k / seg) * 2 * Math.PI, t1 = ((k + 1) / seg) * 2 * Math.PI
    const A: V3 = [x + r * Math.cos(t0), y + r * Math.sin(t0), z0 + 0.3], B: V3 = [x + r * Math.cos(t1), y + r * Math.sin(t1), z0 + 0.3]
    const C: V3 = [B[0], B[1], z1 - 0.35], D: V3 = [A[0], A[1], z1 - 0.35]
    const nA: V3 = [Math.cos(t0), Math.sin(t0), 0], nB: V3 = [Math.cos(t1), Math.sin(t1), 0]
    trim.tri(A, B, C, undefined, undefined, undefined, [nA, nB, nB])
    trim.tri(A, C, D, undefined, undefined, undefined, [nA, nB, nA])
  }
  post(trim, x, y, 2 * r + 0.25, z1 - 0.35, z1)
}

/** A dormer standing out of a mansard slope at wall a→b of its ring: stone cheeks, window, a pediment. */
function dormer(p: Parts, a: XY, b: XY, c: number, z0: number, back: number) {
  const { u, n } = { u: [(b[0] - a[0]), (b[1] - a[1])].map(v => v / Math.hypot(b[0] - a[0], b[1] - a[1])) as XY, n: [0, 0] as XY }
  n[0] = u[1]; n[1] = -u[0]
  const at = (s: number, o: number): XY => [a[0] + u[0] * s + n[0] * o, a[1] + u[1] * s + n[1] * o]
  const hw = 1.05
  // the dormer's body, from the wall face back into the roof
  const ring: XY[] = [at(c - hw, 0.1), at(c + hw, 0.1), at(c + hw, -back), at(c - hw, -back)]
  const ccw = ((ring[1][0] - ring[0][0]) * (ring[2][1] - ring[0][1]) - (ring[1][1] - ring[0][1]) * (ring[2][0] - ring[0][0])) > 0
  block(p.stone, p.slate, ccw ? ring : [...ring].reverse(), z0, z0 + 2.4, 0.1)
  const fa = at(0, 0.1), fb = at(1, 0.1)
  const fa2: XY = [fa[0], fa[1]], fb2: XY = [fa[0] + u[0], fa[1] + u[1]]
  void fb
  window(p, fa2, fb2, c, 0.5, z0 + 0.45, z0 + 2.0, 'none')
  pedimentOn(p.trim, fa2, fb2, c, hw + 0.15, z0 + 2.4, z0 + 3.2, 0.35)
}

export function build(l: Lod) {
  const d = l.detail
  const p: Parts = { stone: new Part(), trim: new Part(), slate: new Part(), win: new Part(), granite: new Part(), wood: new Part(), d }
  const seg = d ? 14 : 8
  const { stone, trim, slate, granite, wood } = p

  // --- Main block, behind the veranda.
  const body = rect(-8.6, -6.0, 6.3, 13.5)
  walls(granite, body, 0, ZB)
  walls(stone, body, ZB, ZC - 0.7)
  cornice(p, body, ZC)
  mansard(slate, inset(body, -0.2), ZC, 0.9, 2.9, 1.3, 0.4, trim)
  // windows: the front (behind the veranda) and the west side open onto it at ground level
  const [b0, b1, b2, b3] = body
  windowRow(p, b1, b2, 4, 0.6, ZB + 1.0, ZB + 3.4, 'none', c => c > 15.5) // east side, ground (the pavilion covers its north end)
  windowRow(p, b1, b2, 4, 0.55, ZB + 4.9, ZB + 7.1, 'open', c => c > 15.5)
  windowRow(p, b0, b1, 4, 0.6, ZB + 1.0, ZB + 3.4, 'none') // back
  windowRow(p, b0, b1, 4, 0.55, ZB + 4.9, ZB + 7.1, 'open')
  windowRow(p, b2, b3, 2, 0.6, ZB + 1.0, ZB + 3.6, 'none', c => c < 6.8) // front, beside the pavilion
  windowRow(p, b2, b3, 2, 0.55, ZB + 4.9, ZB + 7.1, 'open', c => c < 6.8)
  windowRow(p, b3, b0, 5, 0.6, ZB + 1.0, ZB + 3.6, 'none') // west, under the veranda
  windowRow(p, b3, b0, 5, 0.55, ZB + 4.9, ZB + 7.1, 'open')
  // dormers: one centred on the front, three on the west side
  dormer(p, b2, b3, 6.8 + (14.9 - 6.8) / 2, ZC + 0.3, 1.4)
  for (const c of [4.0, 9.75, 15.5]) dormer(p, b3, b0, c, ZC + 0.3, 1.4)

  // --- The corner pavilion on the avenue, its steep slate roof with an iron crest.
  const pav = rect(-0.5, 10.5, 6.3, 17.6)
  walls(granite, pav, 0, ZB)
  walls(stone, pav, ZB, 11.5 - 0.7)
  cornice(p, pav, 11.5)
  const top = mansard(slate, inset(pav, -0.2), 11.5, 1.6, 5.0, 0.4, 0.3, trim)
  // the crest: posts and a top rail round the flat top, a finial at each corner (detail)
  if (d) for (let i = 0; i < 4; i++) {
    const a = top[i], c = top[(i + 1) % 4]
    rail(slate, [a[0], a[1], 17.2], [c[0], c[1], 17.2], 0.08)
    for (let k = 0; k < 5; k++) { const t = k / 5; post(slate, a[0] + (c[0] - a[0]) * t, a[1] + (c[1] - a[1]) * t, 0.07, 16.8, 17.4) }
    post(slate, a[0], a[1], 0.16, 16.8, 18.0)
  }
  const [p0, p1, p2, p3] = pav
  // the avenue face: a round-headed window with closed shutters over a balcony, a window and door below
  window(p, p2, p3, 3.4, 0.85, ZB + 4.6, ZB + 8.0, 'closed', true)
  balustrade(trim, [5.4, 17.95], [1.4, 17.95], ZB + 4.2, 0.85, d)
  block(trim, trim, rect(1.2, 17.6, 5.6, 18.4), ZB + 3.9, ZB + 4.2, 0.08)
  window(p, p2, p3, 3.4, 0.8, ZB + 0.2, ZB + 3.4, 'closed')
  // the east face, and the west face above the veranda roof
  windowRow(p, p1, p2, 2, 0.55, ZB + 1.0, ZB + 3.4, 'none')
  windowRow(p, p1, p2, 2, 0.55, ZB + 4.9, ZB + 7.4, 'open')
  window(p, p3, p0, 3.55, 0.55, ZB + 4.9, ZB + 7.4, 'open')
  // detail: the rusticated quoins up the pavilion's corners, and the corbels under its balcony
  if (d) {
    for (const [cx, cy, sx, sy] of [[-0.5, 10.5, -1, -1], [6.3, 10.5, 1, -1], [6.3, 17.6, 1, 1], [-0.5, 17.6, -1, 1]] as [number, number, number, number][]) {
      let k = 0
      for (let z = ZB + 0.1; z + 0.45 < 11.5 - 0.75; z += 0.6, k++) {
        const lx = k % 2 ? 0.5 : 0.9, ly = k % 2 ? 0.9 : 0.5
        const x0 = Math.min(cx - sx * lx, cx + sx * 0.07), x1 = Math.max(cx - sx * lx, cx + sx * 0.07)
        const y0 = Math.min(cy - sy * ly, cy + sy * 0.07), y1 = Math.max(cy - sy * ly, cy + sy * 0.07)
        block(stone, stone, rect(x0, y0, x1, y1), z, z + 0.48, 0.04)
      }
    }
    const M = (s: number, t: number, z: number): V3 => [t, s, z]
    for (const x of [1.6, 3.4, 5.2]) prism(trim, [[17.6, ZB + 3.1], [17.6, ZB + 3.9], [18.3, ZB + 3.9]], x - 0.18, x + 0.18, M)
  }
  // the tall dormer on the roof's avenue face, with its balcony
  {
    const f: XY = [5.0, 17.4], g: XY = [1.8, 17.4]
    block(stone, slate, rect(1.8, 14.6, 5.0, 17.4), 11.5, 15.4, 0.15)
    window(p, f, g, 1.6, 0.55, 12.6, 14.8, 'closed')
    pedimentOn(trim, f, g, 1.6, 1.8, 15.4, 16.4, 0.3)
    balustrade(trim, [5.3, 17.85], [1.5, 17.85], 11.5, 0.8, d)
  }

  // --- The veranda: round columns, the terrace slab, its pierced balustrade; along the front and the west side.
  const verFront = rect(-11.6, 13.5, -0.5, 16.6), verWest = rect(-11.6, 0.0, -8.6, 13.5)
  for (const r of [verFront, verWest]) {
    walls(granite, r, 0, ZB)
    cap(granite, r, ZB)
    block(trim, trim, r, ZT - 0.7, ZT, 0.12)
    cap(trim, r, ZT - 0.7, false)
  }
  // balustrades on the open edges of the terrace
  balustrade(trim, [-0.5, 16.35], [-11.35, 16.35], ZT, 0.95, d)
  balustrade(trim, [-11.35, 16.35], [-11.35, 0.25], ZT, 0.95, d)
  balustrade(trim, [-11.35, 0.25], [-8.6, 0.25], ZT, 0.95, d)
  // columns
  for (let k = 0; k < 4; k++) column(trim, -11.0 + k * (10.0 / 3), 16.0, ZB, ZT - 0.7, 0.27, seg)
  for (let k = 1; k < 4; k++) column(trim, -11.0, 16.0 - k * (15.4 / 3.4), ZB, ZT - 0.7, 0.27, seg)
  column(trim, -11.0, 0.6, ZB, ZT - 0.7, 0.27, seg)
  // the arched hood over the entrance beside the pavilion, on two columns
  {
    const M = (s: number, t: number, z: number): V3 => [s, t, z]
    const c = -2.3, hw = 1.9, zs = ZT - 0.1, seg = 8
    const prof: XY[] = [[c - hw, zs - 0.6], [c + hw, zs - 0.6]]
    for (let k = 0; k <= seg; k++) { const t = (k / seg) * Math.PI; prof.push([c + hw * Math.cos(t), zs + 0.9 * Math.sin(t)]) }
    prism(trim, [prof[0], prof[1], ...prof.slice(2)], 16.6, 17.3, M)
    column(trim, c - hw + 0.3, 17.0, ZB, zs - 0.6, 0.22, seg)
    column(trim, c + hw - 0.3, 17.0, ZB, zs - 0.6, 0.22, seg)
  }
  // the entrance doors and the steps up from the garden
  rectOn(wood, b2, b3, 6.8 + 1.2, 0.8, ZB, ZB + 3.2, 0.09)
  rectOn(trim, b2, b3, 6.8 + 1.2, 1.05, ZB - 0.05, ZB + 3.5, 0.05)
  for (let k = 0; k < 3; k++) block(granite, granite, rect(-4.4 + k * 0.0, 16.6, -0.6, 18.2 - k * 0.4), 0, (k + 1) * ZB / 3, 0.03)

  // --- The east bay: one storey with a balcony over it.
  const bay = rect(6.3, 1.8, 10.0, 6.9)
  walls(granite, bay, 0, ZB)
  walls(stone, bay, ZB, 5.6)
  block(trim, trim, inset(bay, -0.2), 5.6, 6.0, 0.12)
  {
    const [q0, q1, q2] = bay
    window(p, q1, q2, 2.55, 0.6, ZB + 1.0, ZB + 3.4, 'none')
    window(p, q0, q1, 1.85, 0.55, ZB + 1.0, ZB + 3.4, 'none')
    balustrade(trim, [9.75, 2.05], [9.75, 6.65], 6.0, 0.85, d)
  }

  // --- The service wing at the back: the same stone, cornice and mansard, smaller.
  const back = rect(-4.8, -14.6, 7.0, -6.0)
  walls(granite, back, 0, ZB)
  walls(stone, back, ZB, 7.6)
  cornice(p, back, 8.0, 0.35, 0.55)
  mansard(slate, inset(back, -0.15), 8.0, 0.7, 2.2, 1.0, 0.3, trim)
  {
    const [w0, w1, w2, w3] = back
    windowRow(p, w0, w1, 3, 0.55, ZB + 1.0, ZB + 3.2, 'none')
    windowRow(p, w0, w1, 3, 0.5, ZB + 4.2, ZB + 6.0, 'open')
    windowRow(p, w1, w2, 2, 0.55, ZB + 1.0, ZB + 3.2, 'none')
    windowRow(p, w1, w2, 2, 0.5, ZB + 4.2, ZB + 6.0, 'open')
    windowRow(p, w3, w0, 2, 0.55, ZB + 1.0, ZB + 3.2, 'none')
    windowRow(p, w3, w0, 2, 0.5, ZB + 4.2, ZB + 6.0, 'open')
    void w2
    dormer(p, w0, w1, 5.9, 8.2, 1.2)
  }

  return [
    { part: stone, material: { ...PALETTE.stone, color: 0xece0c8 } },
    { part: trim, material: PALETTE.trim },
    { part: slate, material: finish('cr-slate', 0x6b7178) },
    { part: p.win, material: { ...PALETTE.window, color: 0x6a6f74 } },
    { part: granite, material: finish('cr-granite', 0xa9a69f) },
    { part: wood, material: finish('cr-wood', 0x8a6a52) },
  ]
}

if (import.meta.main) await writeModel(ID, NAME, ANCHOR, BEARING, build, true)
