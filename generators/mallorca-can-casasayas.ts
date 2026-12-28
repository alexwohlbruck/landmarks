/**
 * Can Casasayas, Placa del Mercat, Palma: one of a pair of Modernista houses with undulating stone galleries,
 * parabolic openings, a rounded glazed tribune up the corner and tall pinnacles on the roof.
 *
 * WHICH HOUSE. Two almost equal houses face each other over a narrow lane (Costa de Can Santacilia). This is the one
 * that stands wall to wall with the masonry palace of Can Berga (the high court): way/440915607. Its twin over
 * the lane, the former Pensio Menorquina (way/933247545), is NOT in this model. They were told apart by the
 * neighbour (Can Berga's stone wall and court sign beside the house in "257 ..." and "Placa del Mercat Palma.jpg"),
 * by the side the lane lies on, and by the date gable "ANY 1911" that only the twin carries.
 *
 * Frame: -y is the square (front A beside Can Berga; front B turned 32.4 degrees), +x the lane; bearing 164.6.
 * PARTY WALLS, plain: the north-east wall against Can Berga and the south-east wall at the back end of the lane.
 * Helpers come from mallorca-llotja.ts: merge that file first.
 *
 * SOURCES
 * - OSM way/440915607 (ODbL): outline.
 * - Cadastre 0004001DD7800C (Direccion General del Catastro, INSPIRE building parts): plan and six floors.
 *   http://ovc.catastro.meh.es/INSPIRE/wfsBU.aspx
 * - PNOA aerial (CC BY 4.0 scne.es): roof terrace and round skylight. https://www.ign.es/wms-inspire/pnoa-ma
 * - Photos on Wikimedia Commons (https://commons.wikimedia.org/wiki/File:<title>). Solved with a camera:
 *   "257 Cases Casasayas, placa del Mercat 13-14 (Palma).jpg": Enric, CC BY-SA 4.0
 *   "Placa del Mercat Palma.jpg": Derbrauni, CC BY-SA 4.0
 *   "Can Casasayas IMG 4342.JPG": Anatoliy Smaga, CC BY-SA 4.0
 *   Others of this house: "244", "248", "249", "250", "256 Cases Casasayas, placa del Mercat 13-14 (Palma).jpg" and
 *   "254 Cases Casasayas, pl. del Mercat (Palma), entrada per la costa de Can Santacilia.jpg": Enric, CC BY-SA 4.0
 *   Of the twin, for the lane side and small forms: "251 ...": Enric, CC BY-SA 4.0;
 *   "Edificis Casasayas - 2011 - 02.jpg": Alainbs, CC0; "Downtown Facade - Palma de Mallorca - Mallorca -
 *   Spain - 01 (14295345248).jpg": Adam Jones, CC BY-SA 2.0. (In the titles c stands for c with cedilla.)
 * - Architects: Francesc Roca i Simo (https://ca.wikipedia.org/wiki/Francesc_Roca_i_Sim%C3%B3) and Guillem Reynes i
 *   Font, as named in https://ca.wikipedia.org/wiki/Can_Casasayas (built 1908-1911).
 *
 * NUMBERS (above the pavement before the shops, drawn 0.42 m over y = 0)
 * - Measured from the three photos, solved together against the outline (rms 3.1 px; the corner lands within 5 cm
 *   of OSM): the axes, the openings' curves, gallery edges and posts, slabs at 4.4 and 7.9, terrace 17.55, tallest
 *   pinnacle 19.6. The curves were read off the facades after rectifying them with those cameras.
 * - Estimated: the whole lane side (no photo shows it square on: axes and bays mirror the front and the twin's lane
 *   side), depth of the loggias, height of the skylight, wall thickness.
 * - Invented: nothing on the square; the plain back walls stand against neighbours.
 *
 * LEFT OUT: leaf carving on the brackets, yellow panes in the green glass, the shop's name (a tenant's), louvres finer
 * than six bars a storey, awnings, drainpipes, the entrance's carved panel. No photo shows night floodlights.
 */
import earcut from 'earcut'
import { Part, type V3 } from './mesh'
import { PALETTE, finish } from './palette'
import { bar, block, course, face, flat, gon, opening, pierced, rect, reveal, write, type Face, type UZ } from './mallorca-llotja'

type P2 = [number, number]
const TURN = (32.4 * Math.PI) / 180, SB = Math.sin(TURN), CB = Math.cos(TURN)
const LIFT = 0.42 // the pavement before the shops above y = 0; the lane climbs behind it
const TOP = 17.55 // the roof terrace

export function build(detail: boolean) {
  const stone = new Part(), wood = new Part(), teal = new Part(), glass = new Part(), iron = new Part(), tan = new Part()
  // the three street walls: A beside Can Berga, B turned 32.4 degrees from it, L up the lane at a right angle to B
  const A = face([0, -1], 0), B = face([SB, -CB], 2.12), L = face([CB, SB], 8.43)
  const O: Face = (u, z, d) => [u, -d, z] // plan coordinates as they are: x to the right along A, d out to the square
  const at = (F: Face, u: number, d: number): UZ => { const v = F(u, 0, d); return [v[0], -v[1]] }
  const wall = (a: UZ, b: UZ, z0: number, z1: number) => stone.quad(O(a[0], z0, a[1]), O(b[0], z0, b[1]), O(b[0], z1, b[1]), O(a[0], z1, a[1]))
  const dir = (a: UZ, b: UZ): UZ => { const l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1; return [(b[0] - a[0]) / l, (b[1] - a[1]) / l] }
  /** Outward normals along a path in plan, mitred. */
  const norms = (p: UZ[]): UZ[] => p.map((q, i) => { const a = i ? dir(p[i - 1], q) : dir(q, p[1]), b = i < p.length - 1 ? dir(q, p[i + 1]) : a; const m: UZ = [-a[1] - b[1], a[0] + b[0]], l = Math.hypot(...m) || 1, k = 1 / Math.max(0.6, (m[0] * -a[1] + m[1] * a[0]) / l); return [(m[0] / l) * k, (m[1] / l) * k] })
  const grow = (p: UZ[], k: number): UZ[] => { const n = norms(p); return p.map((q, i) => [q[0] + n[i][0] * k, q[1] + n[i][1] * k]) }
  /** Mouldings along a path: profile [out, z] from the bottom up; `shut` closes the two ends. */
  const belt = (p: Part, path: UZ[], prof: UZ[], shut = false) => {
    const R = prof.map(([k, z]) => grow(path, k).map(([u, d]) => O(u, z, d)))
    for (let i = 0; i + 1 < R.length; i++) for (let j = 0; j + 1 < path.length; j++) p.quad(R[i][j], R[i][j + 1], R[i + 1][j + 1], R[i + 1][j])
    if (shut) { const e = path.length - 1; flat(p, R.map((r) => r[0]).reverse()); flat(p, R.map((r) => r[e])) }
  }
  const turn = (p: Part, c: UZ, prof: [number, number][], n: number, caps = true) => { const r = prof.map(([a, z]) => gon(c[0], -c[1], a, z, n)); p.loft(r); if (caps) p.cap(r[r.length - 1], true) }
  const rod = (p: Part, path: V3[], w: number, n = 3) => {
    p.loft(path.map((c, i) => {
      const a = path[Math.max(0, i - 1)], b = path[Math.min(path.length - 1, i + 1)], t = b.map((v, k) => v - a[k]), l = Math.hypot(...t) || 1, f = t.map((v) => v / l), h = Math.hypot(f[0], f[1])
      const x = h > 0.05 ? [-f[1] / h, f[0] / h, 0] : [1, 0, 0], y = [f[1] * x[2] - f[2] * x[1], f[2] * x[0] - f[0] * x[2], f[0] * x[1] - f[1] * x[0]]
      return Array.from({ length: n }, (_, j) => { const s = ((j + 0.5) * 2 * Math.PI) / n; return c.map((v, k) => v + (x[k] * Math.cos(s) + y[k] * Math.sin(s)) * w * 0.7) as V3 })
    }))
  }
  /** A post of square plan, turned to the wall behind it, tapering and leaning as its rings say: [half width, z, out]. */
  const post = (c: UZ, n: UZ, rings: [number, number, number][], top = true) => {
    const t: UZ = [n[1], -n[0]], R = rings.map(([h, z, o]) => ([[-1, -1], [-1, 1], [1, 1], [1, -1]] as UZ[]).map(([a, b]) => O(c[0] + t[0] * a * h + n[0] * (o + b * h), z, c[1] + t[1] * a * h + n[1] * (o + b * h))))
    // counter-clockwise from above
    const up = R.map((r) => [...r].reverse()); const s = up[0], ccw = (s[1][0] - s[0][0]) * (s[2][1] - s[1][1]) - (s[1][1] - s[0][1]) * (s[2][0] - s[1][0]) > 0, Q = ccw ? up : R
    stone.loft(Q); if (top) stone.cap(Q[Q.length - 1], true)
  }

  // ---- the plan of the gallery: the posts, and the wavy edge that swells between them
  type Bay = { a: UZ; b: UZ; pts: UZ[]; foot: UZ[]; kind: 'open' | 'glazed'; F: Face; u: number }
  const D = 1.07, V = -3.19 // the lane's own scale starts at the projected corner, 1.07 m before the lane wall's line
  const corner: UZ = at(B, 8.43, 0)
  const swell = (a: UZ, b: UZ, na: UZ, nb: UZ, amp: number, belly: number, n: number): UZ[] => Array.from({ length: n + 1 }, (_, i) => { const f = i / n, k = amp * (1 - Math.cos(2 * Math.PI * f)) * 0.5 + belly * Math.sin(Math.PI * f), m: UZ = [na[0] + (nb[0] - na[0]) * f, na[1] + (nb[1] - na[1]) * f], l = Math.hypot(...m); return [a[0] + (b[0] - a[0]) * f + (m[0] / l) * k, a[1] + (b[1] - a[1]) * f + (m[1] / l) * k] })
  const nA: UZ = [0, 1], nB: UZ = [SB, CB], nL: UZ = [CB, -SB], nAB = dir([0, 0], [nA[0] + nB[0], nA[1] + nB[1]]), nBL = dir([0, 0], [nB[0] + nL[0], nB[1] + nL[1]])
  const bend = at(B, 2.97, D), LC = [-1.23, 0.93, 3.33, 5.73, 8.13, 10.53]
  const C: { q: UZ; n: UZ }[] = [{ q: at(A, -0.26, 1.05), n: nA }, { q: at(A, 1.88, 1.08), n: nA }, { q: bend, n: nAB }, { q: at(B, 5.38, D), n: nB }, { q: at(B, 7.54, D), n: nB }, { q: at(B, 9.09, 0.66), n: nBL }, ...LC.map((t) => ({ q: at(L, t, D), n: nL }))]
  const N = detail ? 6 : 2
  const bays = C.slice(0, -1).map((c, i): UZ[] => swell(c.q, C[i + 1].q, c.n, C[i + 1].n, 0.2, i === 4 || i === 5 ? 0.16 : 0, N))
  /** The whole edge: a rounded start and end against the walls. */
  const ends = (o: number): [UZ[], UZ[]] => { const s: UZ[] = [at(A, -0.72 - o, 0), at(A, -0.7 - o, 0.62)], e: UZ[] = [at(L, 10.97 + o, 0.62), at(L, 10.99 + o, 0)]; return [detail ? [s[0], s[1], at(A, -0.52, 0.98)] : s, detail ? [at(L, 10.8, 0.98), ...e] : e] }
  const [E0, E1] = ends(0), edge: UZ[] = [...E0, ...bays.flatMap((b, i) => (i ? b.slice(1) : b)), ...E1]
  /** The point of the house wall behind a point of the edge. */
  const behind = (q: UZ): UZ => { const a: UZ = [q[0], 0], sb = q[0] * CB - q[1] * SB, bend0 = 3.95; const b = at(B, sb, 0); if (q[0] < bend0 && q[1] > 0 && b[0] < bend0 + 0.3 && q[0] < 4.1) return a; const t = -(q[0] * SB + q[1] * CB); if (t > -2.12) return at(L, t, 0); return sb > 8.43 ? corner : b }
  const deck = (p: Part, path: UZ[], z: number, up: boolean) => { for (let i = 0; i + 1 < path.length; i++) { const a = path[i], b = path[i + 1], c = behind(b), d = behind(a), q = [O(a[0], z, a[1]), O(b[0], z, b[1]), O(c[0], z, c[1]), O(d[0], z, d[1])]; if (!up) q.reverse(); if (Math.hypot(c[0] - d[0], c[1] - d[1]) < 1e-6) flat(p, up ? q.slice(0, 3) : q.slice(1)); else flat(p, q) } }

  // ---- the street walls behind
  const E: UZ = at(L, 11.98, 0), PN: UZ = [-1.25, 0], PB: UZ = [-5.41, -13.17], S0 = 5.05, UO = 0.95 // the tribune's side and its upper wall's distance out
  const m0: UZ = [3.05, 0], m1 = at(B, 4.23, 0), mL = Math.hypot(m1[0] - m0[0], m1[1] - m0[1])
  const M: Face = (u, z, d) => { const t = dir(m0, m1); return O(m0[0] + t[0] * u - t[1] * d, z, m0[1] + t[1] * u + t[0] * d) } // the wall is eased round the bend above the gallery
  const para = (c: number, hb: number, ht: number, z0: number, z1: number, n: number): UZ[] => { const o: UZ[] = [[c - hb, z0]]; for (let i = 0; i <= n; i++) { const f = i / n; o.push([c - hb + (hb - ht) * f ** 2.2, z0 + (z1 - z0) * f]) } return [...o, ...[...o].reverse().map(([u, z]) => [2 * c - u, z] as UZ)] }
  const fill = (p: Part, F: Face, o: UZ[], d: number) => { const h = o.length / 2; for (let i = 0; i + 1 < h; i++) { const a = o[i], b = o[i + 1], c = o[o.length - 2 - i], e = o[o.length - 1 - i]; if (b[1] - a[1] > 1e-6) p.quad(F(a[0], a[1], d), F(e[0], e[1], d), F(c[0], c[1], d), F(b[0], b[1], d)) } }
  const np = detail ? 5 : 2
  /** A window in the plain wall: shutters deep in an opening. */
  const hole = (F: Face, u0: number, u1: number, z0: number, z1: number, o: UZ[]) => { const c = (o[0][0] + o[o.length - 1][0]) / 2, base = o[0][1], h = o[o.length - 1][0] - c, top = Math.max(...o.map((q) => q[1])); if (!detail) { rect(stone, F, u0, u1, z0, z1, 0); fill(wood, F, o, 0.07); return } pierced(stone, F, u0, u1, z0, z1, o, 0); reveal(stone, F, o, 0, -0.25); fill(wood, F, o, -0.25); if (detail) { bar(wood, F, [[c, base], [c, top - 0.05]], 0.09, -0.25, -0.17); for (const f of [0.33, 0.68]) block(wood, F, c - h * 0.8, c + h * 0.8, base + (top - base) * f - 0.04, base + (top - base) * f + 0.04, -0.25, -0.18, 'blr') } }
  const half = (c: number, h: number, D0: number, n: number): UZ[] => Array.from({ length: n + 1 }, (_, i) => { const t = Math.PI - (i * Math.PI) / n; return [c + h * Math.cos(t), D0 * Math.sin(t) ** 0.8] as UZ })
  /** A bowed balcony: its slab in mouldings and an iron basket. */
  const basket = (F: Face, c: number, z: number, hs: number, hr: number, dep: number, under: boolean) => {
    const P = (h: number, k: number) => half(c, h, k, detail ? 8 : 3).map(([u, d]) => at(F, u, d)), s = P(hs, dep)
    belt(stone, s, detail ? [[-0.22, z - 0.5], [-0.05, z - 0.4], [0.03, z - 0.24], [0.03, z - 0.06], [-0.04, z]] : [[-0.2, z - 0.5], [0, z]])
    const cap = (k: number, zz: number, up: boolean) => { const r = grow(s, k).map(([u, d]) => O(u, zz, d)); flat(stone, up ? r : r.reverse()) }; cap(detail ? -0.04 : 0, z, true); cap(detail ? -0.22 : -0.2, z - 0.5, false)
    if (under && detail) { const w = P(hs * 0.62, dep * 0.55); belt(stone, w, [[-0.12, z - 0.68], [0, z - 0.48]]); flat(stone, grow(w, -0.12).map(([u, d]) => O(u, z - 0.68, d)).reverse()) }
    const r = P(hr, dep - 0.06), H = 0.88
    if (!detail) { for (const [k, sg] of [[0, 1], [-0.06, -1]]) { const g = grow(r, k); for (let i = 0; i + 1 < g.length; i++) { const q = [O(g[i][0], z + H - 0.2, g[i][1]), O(g[i + 1][0], z + H - 0.2, g[i + 1][1]), O(g[i + 1][0], z + H, g[i + 1][1]), O(g[i][0], z + H, g[i][1])]; flat(iron, sg > 0 ? q : q.reverse()) } } return }
    const n = norms(r); rod(iron, r.map(([u, d]) => O(u, z + H, d)), 0.05)
    for (let i = 0; i < r.length; i++) for (const f of [0]) { const j = Math.min(i + 1, r.length - 1), q: UZ = [r[i][0] + (r[j][0] - r[i][0]) * f, r[i][1] + (r[j][1] - r[i][1]) * f]; rod(iron, [O(q[0], z - 0.02, q[1]), O(q[0] + n[i][0] * 0.13, z + 0.3, q[1] + n[i][1] * 0.13), O(q[0], z + H, q[1])], 0.035) }
  }
  /** One axis of the plain wall: the arched window on the gallery's roof, the parabolic one with its basket, and the top one between twisted shafts. */
  const axis = (F: Face, c: number, u0: number, u1: number) => {
    hole(F, u0, u1, 7.6, 10.7, opening(c, 0.51, 7.85, 9.72, 0.5, detail ? 4 : 2))
    hole(F, u0, u1, 10.7, 14.0, para(c, 0.53, 0.27, 11.4, 13.52, np))
    hole(F, u0, u1, 14.0, TOP + 0.2, [[c - 0.5, 14.8], [c - 0.5, 16.5], [c, 16.62], [c + 0.5, 16.5], [c + 0.5, 14.8]])
    if (detail) bar(stone, F, opening(c, 0.62, 9.1, 9.72, 0.62, 4), 0.14, 0, 0.12)
    basket(F, c, 11.45, 0.68, 0.6, 0.72, true)
    // the upper balcony between two long ribbed mouldings that hang down to a row of beads
    basket(F, c, 14.85, 0.62, 0.58, 0.68, false)
    for (const s of [-1, 1]) {
      const x = c + s * 0.83
      if (detail) { course(stone, F, x - 0.14, x + 0.14, [[0, 10.48], [0.12, 10.6], [0.05, 10.72], [0.12, 10.82], [0.05, 10.94], [0.08, 12.6], [0.18, 13.6], [0.36, 14.3], [0, 14.3]], true); course(stone, F, x - 0.2, x + 0.2, [[0.3, 14.3], [0.42, 14.4], [0.42, 14.6], [0, 14.72]], true) }
      else course(stone, F, x - 0.13, x + 0.13, [[0, 10.5], [0.1, 12.6], [0.38, 14.35], [0.38, 14.7], [0, 14.7]], true)
      // twisted shaft on a scrolled bracket
      const y = c + s * 0.66
      if (detail) { course(stone, F, y - 0.13, y + 0.13, [[0, 14.85], [0.34, 15.05], [0.18, 15.25], [0.2, 15.42], [0, 15.42]], true); block(stone, F, y - 0.13, y + 0.13, 15.42, 16.7, 0, 0.1); for (let i = 0; i < (F === L ? 1 : 3); i++) { const z = 15.6 + i * 0.34; bar(stone, F, [[y - 0.09, z], [y + 0.09, z + 0.16]], 0.1, 0.08, 0.17) } }
    }
    // the ribbed lintel with its plain keystone, and the ledge over it
    if (!detail) course(stone, F, c - 0.84, c + 0.84, [[0, 16.68], [0.2, 16.74], [0, 17.16]]); else for (const s of [-1, 1]) { const o: UZ[] = [[c + s * 0.22, 16.72], [c + s * 0.86, 16.72], [c + s * 0.8, 16.9], [c + s * 0.55, 17.08], [c + s * 0.22, 17.16]]; plate(stone, F, o, 0, 0.16); if (detail) for (const k of [0.05, 0.18, 0.31]) bar(stone, F, [[c + s * 0.24, 17.1 - k], [c + s * 0.5, 17.03 - k], [c + s * 0.8, 16.87 - k * 0.45]], 0.06, 0.16, 0.24) }
    if (detail) block(stone, F, c - 0.22, c + 0.22, 16.66, 17.18, 0, 0.2)
    course(stone, F, Math.max(u0, c - 1.15), Math.min(u1, c + 1.15), detail ? [[0, 17.3], [0.18, 17.4], [0.34, 17.5], [0.34, 17.62], [0, 17.72]] : [[0, 17.3], [0.34, 17.6], [0, 17.72]], true)
  }
  /** A shape standing out of a wall. */
  function plate(p: Part, F: Face, o: UZ[], a: number, b: number) {
    const area = o.reduce((s, q, i) => { const r = o[(i + 1) % o.length]; return s + q[0] * r[1] - r[0] * q[1] }, 0), c = area > 0 ? o : [...o].reverse(), t = earcut(c.flat())
    for (let i = 0; i < t.length; i += 3) { const [x, y, z] = [c[t[i]], c[t[i + 1]], c[t[i + 2]]], ccw = (y[0] - x[0]) * (z[1] - x[1]) > (y[1] - x[1]) * (z[0] - x[0]), v = (q: UZ) => F(q[0], q[1], b); if (ccw) p.tri(v(x), v(y), v(z)); else p.tri(v(x), v(z), v(y)) }
    c.forEach((q, i) => { const r = c[(i + 1) % c.length]; p.quad(F(q[0], q[1], a), F(r[0], r[1], a), F(r[0], r[1], b), F(q[0], q[1], b)) })
  }
  axis(A, 0.8, -1.25, 2.2); axis(M, mL / 2, 0, mL)
  rect(stone, A, 2.2, 3.05, 7.6, TOP + 0.2, 0); rect(stone, B, 4.23, S0, 7.6, TOP + 0.2, 0)
  const LS = 1.26, LE = 11.98, LA = [2.35, 4.6, 6.85, 9.1] // the lane tribune ends at LS; the axes up the lane mirror the twin house
  LA.forEach((c, i) => axis(L, c, i ? (LA[i - 1] + c) / 2 : LS, i < 3 ? (c + LA[i + 1]) / 2 : LE))
  // quoins at the two party ends
  if (detail) for (const [F, u0, u1] of [[A, -1.25, -0.66]] as [Face, number, number][]) for (let i = 0; i < 34; i++) { const z = 0.6 + i * 0.52; if (i % 2 === 0 && z < 17.6 && !(z > 3.8 && z < 4.5 && F === L)) block(stone, F, u0, u1, z, z + 0.46, 0, 0.05) }

  // ---- the gallery floor: three parabolic doors behind the loggia on the square and four up the lane
  const G0 = 4.4, G1 = 7.6
  const door = (F: Face, u0: number, u1: number, c: number) => {
    const o = para(c, 0.54, 0.33, G0, 6.55, np); hole(F, u0, u1, G0 - 0.1, G1, o)
    if (detail) { bar(stone, F, para(c, 0.68, 0.44, G0, 6.7, np).slice(1, -1), 0.2, 0, 0.13); if (F !== L) bar(stone, F, para(c, 0.86, 0.44, G0, 7.28, np).slice(1, -1), 0.16, 0, 0.3) } else bar(stone, F, para(c, 0.75, 0.42, G0, 7.1, np).slice(1, -1), 0.26, 0, 0.16)
    if (detail) plate(stone, F, [[c - 0.18, 6.52], [c + 0.18, 6.52], [c + 0.26, 7.38], [c - 0.26, 7.38]], 0, 0.36)
  }
  door(A, -1.25, 1.88, 0.8); door(A, 1.88, 3.95, 2.92); door(B, 3.33, 5.36, 4.25)
  ;[2.13, 4.53, 6.93, 9.33].forEach((c, i) => door(L, i ? c - 1.2 : 0.95, i < 3 ? c + 1.2 : LE, c))

  // ---- the two galleries' edges
  const slab = (z: number, mould: UZ[]) => { belt(stone, edge, mould); deck(stone, grow(edge, mould[0][0]), z + mould[0][1] * 0 + mould[0][1], false); deck(stone, grow(edge, mould[mould.length - 1][0]), mould[mould.length - 1][1], true); void z }
  slab(0, detail ? [[-0.1, 3.86], [0.02, 3.92], [-0.01, 4.02], [0.12, 4.08], [0.13, 4.22], [0.02, 4.31], [0.02, 4.4]] : [[-0.06, 3.88], [0.09, 4.4]])
  slab(0, detail ? [[-0.14, 7.36], [-0.02, 7.44], [0.11, 7.54], [0.14, 7.68], [0.0, 7.78], [0.0, 7.86]] : [[-0.14, 7.38], [0.09, 7.86]])
  /** A band standing on a wavy path, between two heights that vary along it, `w` thick. */
  const ribbon = (path: UZ[], lo: (f: number) => number, hi: (f: number) => number, f0: number, f1: number, w: number, back: boolean, ks = [0, 0]) => {
    const n = path.length - 1, q = (f: number, k: number): UZ => { const x = f * n, i = Math.min(n - 1, Math.floor(x)), g = grow(path, k); return [g[i][0] + (g[i + 1][0] - g[i][0]) * (x - i), g[i][1] + (g[i + 1][1] - g[i][1]) * (x - i)] }
    const fs = [f0, ...Array.from({ length: n + 1 }, (_, i) => i / n).filter((f) => f > f0 + 1e-3 && f < f1 - 1e-3), f1], X = fs.map((f) => { const a = q(f, ks[0]), b = q(f, ks[0] - w); return [O(a[0], lo(f), a[1]), O(a[0], hi(f), a[1]), O(b[0], hi(f), b[1]), O(b[0], lo(f), b[1])] as V3[] })
    for (let i = 0; i + 1 < X.length; i++) { const a = X[i], b = X[i + 1]; stone.quad(a[0], b[0], b[1], a[1]); stone.quad(a[1], b[1], b[2], a[2]); stone.quad(a[3], b[3], b[0], a[0]); if (back) stone.quad(b[3], a[3], a[2], b[2]) }
    stone.quad(X[0][3], X[0][0], X[0][1], X[0][2]); const e = X[X.length - 1]; stone.quad(e[0], e[3], e[2], e[1])
  }
  /** A point on a bay's edge. */
  const on = (path: UZ[], f: number, k: number): UZ => { const n = path.length - 1, x = f * n, i = Math.min(n - 1, Math.floor(x)), g = grow(path, k); return [g[i][0] + (g[i + 1][0] - g[i][0]) * (x - i), g[i][1] + (g[i + 1][1] - g[i][1]) * (x - i)] }
  const slats = (path: UZ[], z0: number, z1: number, d: number) => { belt(wood, path, [[d, z0], [d, z1]]) }
  const open = (i: number) => i < 3 || i > 6
  bays.forEach((b, i) => {
    const back = open(i), eye = (f: number) => 4.62 + 0.36 * (1 - Math.abs(2 * f - 1) ** 2.4)
    // first floor: a rolling handrail over an eye of two openings
    if (detail) {
      belt(stone, b, [[-0.17, 5.02], [0.02, 5.02], [0.06, 5.12], [-0.05, 5.19], [-0.17, 5.15], ...(back ? [[-0.17, 5.02] as UZ] : [])])
      ribbon(b, () => 4.38, (f) => 4.46 + 0.1 * Math.abs(2 * f - 1) ** 3, 0.05, 0.95, 0.12, back); ribbon(b, (f) => eye(f) - 0.14, eye, 0.08, 0.92, 0.12, back)
      ribbon(b, () => 4.45, (f) => eye(f) - 0.05, 0.46, 0.54, 0.12, back); ribbon(b, () => 4.45, () => 4.58, 0.42, 0.58, 0.11, back)
      for (const [f, s] of [[0.42, -1], [0.58, 1]]) for (const k of [0.12, 0.28]) { const p = on(b, f, -0.06), q = on(b, f + s * k, -0.06); rod(iron, [O(p[0], 4.58, p[1]), O(q[0], eye(f + s * k) - 0.09, q[1])], 0.025) }
    } else { belt(stone, b, [[0, 4.98], [0.05, 5.18], [-0.15, 5.18], ...(back ? [[-0.12, 4.98] as UZ] : [])]); ribbon(b, () => 4.38, () => 4.95, 0.42, 0.58, 0.12, false) }
    // second floor: a rail hung between the posts on two splayed struts
    const sag = (f: number) => 8.5 + 0.2 * Math.abs(2 * f - 1) ** 3
    if (detail) {
      ribbon(b, (f) => sag(f) - 0.15, sag, 0.04, 0.96, 0.14, true, [0.02, 0]);
      for (const s of [-1, 1]) { const v = (f: number, z: number, k: number) => { const p = on(b, 0.5 + s * f, k); return O(p[0], z, p[1]) }; const lo = [0.21, 0.29], hi = [0.11, 0.18]
        const R = [[lo, 7.84], [hi, 8.4]].map(([w, z]) => { const [p, q] = w as number[], [x, y] = s > 0 ? [p, q] : [q, p]; return [v(x, z as number, 0), v(y, z as number, 0), v(y, z as number, -0.12), v(x, z as number, -0.12)] }); stone.loft(R) }
      for (const [f0, f1] of [[0.02, 0.2], [0.02, 0.1], [0.5, 0.42], [0.5, 0.5], [0.5, 0.58], [0.98, 0.8], [0.98, 0.9]]) { const p = on(b, Math.min(0.97, Math.max(0.03, f0)), -0.07), q = on(b, f1, -0.07), md = f0 === 0.5; rod(iron, [O(p[0], md ? 8.36 : 8.3, p[1]), O(q[0], 7.86, q[1])], 0.025) }
    } else { belt(stone, b, [[0, 8.3], [0, 8.52], [-0.13, 8.52], [-0.13, 8.3]]); for (const f of [0.3, 0.62]) { const p = on(b, f, 0), q = on(b, f + 0.08, 0); stone.quad(O(p[0], 7.84, p[1]), O(q[0], 7.84, q[1]), O(q[0], 8.32, q[1]), O(p[0], 8.32, p[1])) } }
    if (!back) { // the tribune: shutters curved to the bay from post to post
      slats(b, 4.4, 7.4, -0.2); if (detail) { for (const z of [5.5, 5.85, 6.2, 6.55, 6.9, 7.2]) belt(wood, b, [[-0.2, z - 0.05], [-0.14, z - 0.05], [-0.14, z + 0.05], [-0.2, z + 0.05]]); for (const f of [0.27, 0.5, 0.73]) { const p = on(b, f, -0.18); post2(wood, p, C[i].n, 0.045, 5.18, 7.38) } }
    }
  })
  function post2(p: Part, c: UZ, n: UZ, h: number, z0: number, z1: number) { const t: UZ = [n[1], -n[0]], v = (a: number, z: number) => O(c[0] + t[0] * a * h + n[0] * h, z, c[1] + t[1] * a * h + n[1] * h); p.quad(v(-1, z0), v(1, z0), v(1, z1), v(-1, z1)) }
  C.forEach(({ q, n }) => {
    const w = 0.13
    if (detail) { post(q, n, [[0.2, 4.36, -0.12], [w, 4.7, -0.12], [w, 6.98, -0.12], [w + 0.05, 7.1, -0.11], [w + 0.07, 7.36, -0.06]], false); post(q, n, [[0.17, 7.3, -0.02], [0.2, 7.5, 0.05], [0.2, 7.74, 0.03], [0.13, 7.98, -0.06]])
      post(q, n, [[0.11, 7.9, -0.07], [0.09, 8.76, -0.07], [0.13, 8.88, -0.05], [0.09, 8.98, -0.06], [0.13, 9.1, -0.04], [0.08, 9.26, -0.05]]) }
    else { post(q, n, [[w, 4.36, -0.08], [w, 9.24, -0.03]]) }
  })
  // the rounded end pieces of the parapets, and beams under the upper gallery
  for (const e of [[...E0, C[0].q], [C[C.length - 1].q, ...E1]]) { belt(stone, e, [[-0.17, 5.02], [0.04, 5.02], [0.04, 5.17], [-0.17, 5.17], [-0.17, 5.02]]); belt(stone, e, [[-0.12, 8.34], [0.02, 8.34], [0.02, 8.56], [-0.12, 8.56], [-0.12, 8.34]]); if (detail) belt(stone, e, [[-0.12, 4.38], [0, 4.38], [0, 4.55], [-0.12, 4.55], [-0.12, 4.38]]) }
  if (detail) for (const [F, us] of [[A, [0.1, 0.6, 1.1, 1.55, 2.3, 2.8, 3.3]], [B, [3.7, 4.2, 4.7]], [L, [1.7, 2.2, 2.7, 3.8, 4.3, 4.9, 6.2, 6.7, 7.3, 8.6, 9.1, 9.7]]] as [Face, number[]][]) for (const u of us) block(iron, F, u - 0.03, u + 0.03, 7.28, 7.38, 0, 0.95, 'bt')

  // ---- the tribune above: three storeys on the same waves, a little further in
  const T0 = at(B, 5.18, UO), T1 = at(B, 7.24, UO), T2 = at(B, 8.87, 0.74), T3 = at(L, V + 9.5 - 7.24, UO), T4 = at(L, V + 9.5 - 5.18, UO)
  const TC = [{ q: T0, n: nB }, { q: T1, n: nB }, { q: T2, n: nBL }, { q: T3, n: nL }, { q: T4, n: nL }], nt = detail ? 10 : 6
  const tb = (amp: number, n = nt) => TC.slice(0, -1).map((c, i) => swell(c.q, TC[i + 1].q, c.n, TC[i + 1].n, amp, i === 1 || i === 2 ? 0.12 : 0, n))
  const W = tb(0.08), side0 = at(B, S0, 0), side1 = at(L, LS, 0), s0 = at(B, S0, UO), s1 = at(L, LS, UO)
  /** The wall of one bay with one arched opening: columns of the wavy path, each open between sill and arch. */
  const arched = (path: UZ[], z0: number, z1: number, sill: number, crown: number, spring: number, f0: number, f1: number) => {
    const n = path.length - 1, inn = grow(path, -0.22), hi = (f: number) => { const x = Math.abs((f - (f0 + f1) / 2) / ((f1 - f0) / 2)); return x >= 0.999 ? spring : Math.min(crown, spring + (crown + 0.12 - spring) * (1 - x ** 2.6)) }
    const p = (q: UZ[], i: number, z: number): V3 => O(q[i][0], z, q[i][1]); const a = Math.round(f0 * n), b = Math.round(f1 * n)
    for (let i = 0; i < n; i++) {
      if (i < a || i >= b) { stone.quad(p(path, i, z0), p(path, i + 1, z0), p(path, i + 1, z1), p(path, i, z1)); continue }
      const h0 = hi(i / n), h1 = hi((i + 1) / n), m = (i + 0.5) / n, mid = Math.abs((m - (f0 + f1) / 2) / ((f1 - f0) / 2)) < 0.62
      stone.quad(p(path, i, z0), p(path, i + 1, z0), p(path, i + 1, sill), p(path, i, sill)); stone.quad(p(path, i, h0), p(path, i + 1, h1), p(path, i + 1, z1), p(path, i, z1))
      stone.quad(p(inn, i, h0), p(inn, i + 1, h1), p(path, i + 1, h1), p(path, i, h0))
      stone.quad(p(path, i, sill), p(path, i + 1, sill), p(inn, i + 1, sill), p(inn, i, sill)); const g = mid ? wood : teal, t0 = Math.min(h0 - 0.05, crown - 0.2), t1 = Math.min(h1 - 0.05, crown - 0.2)
      if (mid) { g.quad(p(inn, i, sill), p(inn, i + 1, sill), p(inn, i + 1, t1), p(inn, i, t0)); teal.quad(p(inn, i, t0), p(inn, i + 1, t1), p(inn, i + 1, h1), p(inn, i, h0)) } else g.quad(p(inn, i, sill), p(inn, i + 1, sill), p(inn, i + 1, h1), p(inn, i, h0))
    }
    stone.quad(p(path, a, sill), p(inn, a, sill), p(inn, a, spring), p(path, a, spring)); stone.quad(p(inn, b, sill), p(path, b, sill), p(path, b, spring), p(inn, b, spring))
    if (detail) { const g = grow(path, -0.17); for (const f of [0.36, 0.5, 0.64]) { const i = Math.round(f * n), c = g[i]; post2(wood, c, dir([0, 0], norms(path)[i]), 0.04, sill, crown - 0.22) } }
  }
  W.forEach((b, i) => { const outer = i === 0 || i === 3, f0 = outer ? 0.2 : 0.2, f1 = 0.8
    arched(b, 7.8, 10.62, 8.45, 10.05, 9.35, detail ? f0 : 1 / 6, detail ? f1 : 5 / 6); arched(b, 10.9, 13.65, 11.72, 13.25, 12.35, detail ? f0 : 1 / 6, detail ? f1 : 5 / 6) })
  for (const [a, b] of [[side0, s0], [s0, T0], [T4, s1], [s1, side1]] as [UZ, UZ][]) wall(a, b, 7.8, 17)
  wall(at(B, 5.36, 0), at(B, 5.36, 0.95), 4.4, 7.4); wall(at(L, 0.95, 0.95), at(L, 0.95, 0), 4.4, 7.4) // the glazed bays' flanks, inside the loggias
  const wrap = (amp: number, n = N) => [side0, s0, ...tb(amp, n).flatMap((b, i) => (i ? b.slice(1) : b)), s1, side1]
  const wavy = wrap(0.2)
  for (const z of [10.56, 13.58]) belt(stone, wavy, detail ? [[-0.12, z], [0.06, z + 0.06], [0.19, z + 0.18], [0.23, z + 0.34], [0.08, z + 0.47], [-0.2, z + 0.5]] : [[-0.12, z], [0.22, z + 0.3], [-0.2, z + 0.5]])
  // little parapets before the windows: a rolling rail, a post in the middle, iron shade between
  for (const [z, h] of [[11.06, 0.7], [14.08, 0.68]]) { const t = tb(0.14, detail ? 6 : 2)
    t.forEach((b) => { belt(iron, b, [[0.03, z - 0.02], [0.03, z + h - 0.12]]); belt(stone, b, detail ? [[0.0, z + h - 0.18], [0.14, z + h - 0.12], [0.12, z + h - 0.01], [-0.1, z + h + 0.02]] : [[0, z + h - 0.18], [0.13, z + h - 0.06], [-0.1, z + h + 0.02]])
      for (const f of detail ? [0.06, 0.5, 0.94] : [0.5]) { const c = on(b, f, 0.02), k = on(b, f, 1.02), n: UZ = [k[0] - c[0], k[1] - c[1]]; post(c, dir([0, 0], n), detail ? [[0.13, z - 0.02, 0], [0.09, z + 0.14, 0], [0.09, z + h - 0.12, 0]] : [[0.1, z - 0.02, 0], [0.1, z + h - 0.12, 0]], false) } }) }

  // ---- the crown: two windows in each bay, ribbed hoods, a scalloped parapet and the tall pinnacles
  tb(0.06, detail ? 12 : 4).forEach((b, bi) => {
    const n = b.length - 1, inn = grow(b, -0.2), p = (q: UZ[], i: number, z: number): V3 => O(q[i][0], z, q[i][1]), zs = 14.76, zh = 16.35
    const top = (f: number) => { const x = Math.abs(((f * 2) % 1) - 0.5) * 2, c = Math.abs(f - 0.5) < 0.26 ? 18.0 : 17.95; return 17.62 + (c - 17.62) * x ** 2.2 }
    for (let i = 0; i < n; i++) {
      const f = (i + 0.5) / n, w = detail ? (i >= 1 && i <= 4) || (i >= 7 && i <= 10) : true
      if (w) { stone.quad(p(b, i, 14.0), p(b, i + 1, 14.0), p(b, i + 1, zs), p(b, i, zs)); stone.quad(p(b, i, zh), p(b, i + 1, zh), p(b, i + 1, top((i + 1) / n)), p(b, i, top(i / n))); const g = inn; const o0 = i % 3 === 1 || !detail
        stone.quad(p(g, i, zh), p(g, i + 1, zh), p(b, i + 1, zh), p(b, i, zh)); stone.quad(p(b, i, zs), p(b, i + 1, zs), p(g, i + 1, zs), p(g, i, zs)); wood.quad(p(g, i, zs), p(g, i + 1, zs), p(g, i + 1, zh - 0.25), p(g, i, zh - 0.25)); teal.quad(p(g, i, zh - 0.25), p(g, i + 1, zh - 0.25), p(g, i + 1, zh), p(g, i, zh)); void o0
        if (!detail || i === 1 || i === 7) stone.quad(p(b, i, zs), p(g, i, zs), p(g, i, zh), p(b, i, zh)); if (!detail || i === 4 || i === 10) stone.quad(p(g, i + 1, zs), p(b, i + 1, zs), p(b, i + 1, zh), p(g, i + 1, zh)) }
      else stone.quad(p(b, i, 14.0), p(b, i + 1, 14.0), p(b, i + 1, top((i + 1) / n)), p(b, i, top(i / n)))
      const bk = grow(b, -0.3); stone.quad(p(b, i, top(i / n)), p(b, i + 1, top((i + 1) / n)), p(bk, i + 1, top((i + 1) / n)), p(bk, i, top(i / n))); stone.quad(p(bk, i + 1, TOP - 0.2), p(bk, i, TOP - 0.2), p(bk, i, top(i / n)), p(bk, i + 1, top((i + 1) / n))); void f
    }
    // the post between the windows, on a carved bracket, ending in a leafy head
    { const c = on(b, 0.5, 0), n2 = dir([0, 0], [on(b, 0.5, 1)[0] - c[0], on(b, 0.5, 1)[1] - c[1]])
      if (detail) post(c, n2, [[0.1, 13.75, 0.1], [0.2, 14.0, 0.18], [0.13, 14.5, 0.12], [0.22, 14.85, 0.16], [0.12, 15.05, 0.04], [0.12, 17.75, 0.04], [0.2, 17.95, 0.04], [0.13, 18.12, 0.04]]);  }
    if (detail) for (const s of [0, 1]) { const f = s ? 0.73 : 0.27, c = on(b, f, 0), k = on(b, f, 1), nn = dir([0, 0], [k[0] - c[0], k[1] - c[1]]), F: Face = (u, z, d) => O(c[0] + nn[1] * u + nn[0] * d, z, c[1] - nn[0] * u + nn[1] * d), h = bi === 1 || bi === 2 ? 0.34 : 0.4
      for (let i = 0; i < 3; i++) bar(stone, F, [[-h + i * 0.06, 16.42 + i * 0.1], [0, 16.58 + i * 0.13], [h - i * 0.06, 16.42 + i * 0.1]], 0.1, -0.05, 0.16 - i * 0.02)
      bar(stone, F, [[s ? 0.42 : -0.42, 17.55], [s ? 0.3 : -0.3, 17.35], [0, 17.2], [s ? -0.42 : 0.42, 16.85]], 0.1, -0.05, 0.1) }
    // wrought iron along the top
    const r = grow(b, -0.15), hump = (f: number) => 18.55 + 0.16 * Math.sin(f * 2 * Math.PI) ** 2
    if (detail) { rod(iron, r.map((q, i) => O(q[0], hump(i / n), q[1])), 0.04); for (let i = 1; i < n; i++) if (i !== n / 2) rod(iron, [O(r[i][0], top(i / n) - 0.03, r[i][1]), O(r[i][0], hump(i / n), r[i][1])], 0.03) }
  })
  TC.forEach(({ q, n }) => post(q, n, detail ? [[0.1, 13.55, 0.1], [0.21, 13.72, 0.22], [0.21, 14.05, 0.2], [0.13, 14.3, 0.05], [0.14, 17.2, 0.03], [0.17, 17.9, 0], [0.13, 18.5, 0], [0.11, 19.2, 0], [0.12, 19.36, 0.05], [0.16, 19.42, 0.12], [0.15, 19.6, 0.12]] : [[0.17, 13.7, 0.08], [0.16, 17.9, 0], [0.11, 19.25, 0], [0.16, 19.6, 0.1]]))
  TC.forEach(({ q, n }) => post(q, n, [[0.12, 7.86, 0], [0.12, 13.7, 0]], false))
  // the tribune's side walls end in a ledge under a sloping parapet
  for (const [F, u, s] of [[B, S0, -1], [L, LS, 1]] as [Face, number, number][]) { const G: Face = (a, z, d) => F(u + s * d, z, s < 0 ? a : -a); const [a, b] = s < 0 ? [0, UO] : [-UO, 0]; course(stone, G, a, b, [[0, 16.6], [0.2, 16.82], [0.2, 17.0], [0, 17.05]], true)
    const o: UZ[] = s < 0 ? [[-0.3, 17], [UO, 17], [UO, 18.3], [UO - 0.25, 17.95], [UO - 0.6, 17.6], [-0.3, 17.6]] : [[-UO, 17], [0.3, 17], [0.3, 17.6], [-UO + 0.6, 17.6], [-UO + 0.25, 17.95], [-UO, 18.3]]; plate(stone, G, o, -0.25, 0); const bk = [...o].reverse().map(([x, z]) => G(x, z, -0.25)); const t = earcut(o.flat()); void bk; for (let i = 0; i < t.length; i += 3) { const v = [t[i], t[i + 1], t[i + 2]].map((k) => o[k]), ccw = (v[1][0] - v[0][0]) * (v[2][1] - v[0][1]) > (v[1][1] - v[0][1]) * (v[2][0] - v[0][0]), w = v.map(([x, z]) => G(x, z, -0.25)); if (ccw) stone.tri(w[0], w[2], w[1]); else stone.tri(w[0], w[1], w[2]) } }

  // ---- parapets of the plain walls, open between piers with iron before the terrace
  const pier = (F: Face, u0: number, u1: number, z: number, bump = false) => {
    const m = (u0 + u1) / 2, h = (u1 - u0) / 2, o: UZ[] = bump ? [[u0, TOP], [u1, TOP], [u1, z - 0.15], [u1 - 0.22, z], [m + 0.3, z + 0.05], [m + 0.18, z + 0.42], [m - 0.18, z + 0.42], [m - 0.3, z + 0.05], [u0 + 0.22, z], [u0, z - 0.15]] : [[u0, TOP], [u1, TOP], [u1, z], [u0, z]]
    plate(stone, F, o, -0.3, 0); const t = o.slice().map(([u, zz]) => F(u, zz, -0.3)), e = earcut(o.flat()); for (let i = 0; i < e.length; i += 3) { const v = [e[i], e[i + 1], e[i + 2]], [a, b, c] = v.map((k) => o[k]), ccw = (b[0] - a[0]) * (c[1] - a[1]) > (b[1] - a[1]) * (c[0] - a[0]); if (ccw) stone.tri(t[v[0]], t[v[2]], t[v[1]]); else stone.tri(t[v[0]], t[v[1]], t[v[2]]) }
    if (bump && detail) { bar(stone, F, [[u0 + 0.05, z - 0.4], [m, z - 0.3], [u1 - 0.05, z - 0.4]], 0.1, -0.02, 0.1); block(stone, F, m - 0.22, m + 0.22, z + 0.02, z + 0.46, -0.34, 0.1, '') } else void h
  }
  const rail = (F: Face, u0: number, u1: number) => { block(stone, F, u0, u1, TOP, 17.76, -0.3, 0, ''); const h = (u: number) => 18.45 + 0.18 * (1 - Math.abs((2 * (u - u0)) / (u1 - u0) - 1)); const v = (u: number, z: number) => F(u, z, -0.12), m = (u0 + u1) / 2
    rod(iron, [v(u0, h(u0)), v(m, h(m)), v(u1, h(u1))], detail ? 0.045 : 0.08); const n = detail ? Math.round((u1 - u0) / 0.24) : 0; for (let i = 0; i < n; i++) { const u = u0 + ((i + 0.5) * (u1 - u0)) / n; rod(iron, [v(u, 17.74), v(u, h(u))], detail ? 0.028 : 0.05) } }
  pier(A, -1.25, -0.72, 19.1); if (detail) block(stone, A, -1.3, -0.67, 18.75, 18.85, -0.34, 0.06, ''); pier(A, -0.72, 0.0, 18.62); rail(A, 0.0, 1.5); pier(A, 1.5, 3.05, 18.66, true); rail(M, 0.05, 1.25); pier(M, 1.25, mL, 18.35); pier(B, 4.23, S0 - 0.0, 18.2)
  LA.forEach((c, i) => { rail(L, c - 0.7, c + 0.7); const e = i < 3 ? LA[i + 1] - 0.7 : LE - 0.55; pier(L, c + 0.7, e, 18.6, i < 3) }); pier(L, LS, LA[0] - 0.7, 18.3); pier(L, LE - 0.55, LE, 19.1)

  // ---- the street: shops between slim columns that bend out to carry the gallery, and fans of stone leaves
  const Z0 = -LIFT, head = 3.02
  const shops: { F: Face; c: number; h: number; door?: boolean }[] = [{ F: A, c: 0.81, h: 0.74 }, { F: A, c: 2.9, h: 0.72, door: true }, { F: B, c: 4.35, h: 0.72 }, { F: B, c: 6.46, h: 0.74 }, { F: L, c: V + 9.5 - 6.46, h: 0.74 }, ...[2.13, 4.53, 6.93, 9.33].map((c, i) => ({ F: L, c, h: 0.76, door: i === 0 }))]
  const gw = (F: Face, u0: number, u1: number) => { // the ground wall with its openings
    const mine = shops.filter((s) => s.F === F && s.c > u0 && s.c < u1); let a = u0
    mine.forEach((s, i) => { const b = i + 1 < mine.length ? (s.c + mine[i + 1].c) / 2 : u1, o = opening(s.c, s.h, Z0, 2.9, 0.14, detail ? 3 : 1); pierced(stone, F, a, b, Z0, 4.5, o, 0); a = b; const d = s.door && F === L ? -0.45 : -0.3; reveal(stone, F, o, 0, d, false); const p = F === L && s.door ? wood : glass
      fill(p, F, [[s.c - s.h, Z0], [s.c - s.h, 3.04], [s.c + s.h, 3.04], [s.c + s.h, Z0]], d)
      const fr = (u0: number, u1: number, z0: number, z1: number) => block(F === L && s.door ? wood : iron, F, u0, u1, z0, z1, d, d + 0.1, 'b')
      if (F === L && s.door) { const f = opening(s.c, 0.62, 2.0, 2.05, 0.6, detail ? 5 : 3); for (let i = 1; i + 2 < f.length; i++) glass.quad(F(f[i][0], 2.0, d + 0.07), F(f[i + 1][0], 2.0, d + 0.07), F(f[i + 1][0], f[i + 1][1], d + 0.07), F(f[i][0], f[i][1], d + 0.07)); if (detail) { for (const x of [-1, 1]) { rect(glass, F, s.c + x * 0.34 - 0.24, s.c + x * 0.34 + 0.24, 0.35, 1.75, d + 0.07); for (const u of [-0.12, 0.12]) rod(iron, [F(s.c + x * 0.34 + u, 0.35, d + 0.11), F(s.c + x * 0.34 - u, 1.05, d + 0.11), F(s.c + x * 0.34 + u, 1.75, d + 0.11)], 0.03) } fr(s.c - 0.04, s.c + 0.04, 0, 1.9); for (const t of [0.25, 0.5, 0.75]) rod(iron, [F(s.c, 2.02, d + 0.11), F(s.c - 0.55 * Math.cos(t * Math.PI), 2.05 + 0.55 * Math.sin(t * Math.PI), d + 0.11)], 0.03) } fr(s.c - s.h, s.c + s.h, 1.86, 1.98) }
      else { fr(s.c - s.h, s.c + s.h, Z0, 0.12); if (s.door) fr(s.c - s.h, s.c + s.h, 2.2, 3.04); if (detail) { for (const x of [-1, 1]) block(iron, F, s.c + x * (s.h - 0.03) - 0.03, s.c + x * (s.h - 0.03) + 0.03, 0.12, 3.0, d, d + 0.1, 'bu'); if (s.door) for (const x of [-0.36, 0, 0.36]) fr(s.c + x - 0.03, s.c + x + 0.03, 0.12, 2.2) } } })
    if (a < u1) rect(stone, F, a, u1, Z0, 4.5, 0)
  }
  gw(A, -1.25, 3.95); gw(B, 3.33, 7.35)
  // the glazed corner: glass on both sides of a splayed pair of columns
  gw(L, V + 9.5 - 7.35, LE)
  { const a = at(B, 7.35, 0), b = at(B, 8.43, 0), c = at(L, V + 9.5 - 7.35, 0); for (const [p, q] of [[a, b], [b, c]]) { glass.quad(O(p[0], 0.1, p[1]), O(q[0], 0.1, q[1]), O(q[0], 3.02, q[1]), O(p[0], 3.02, p[1])); wall(p, q, 3.02, 4.5); wall(p, q, Z0, 0.1) } for (const p of [a, c]) turn(iron, p, [[0.07, 0.1], [0.07, 3.02]], 4, false) }
  /** A column: base, slim shaft, a wreath, then an arm bending out to the gallery's edge. */
  const column = (foot: UZ, n: UZ, reach: number) => {
    const P = (o: number, z: number) => O(foot[0] + n[0] * o, z, foot[1] + n[1] * o), k = detail ? 6 : 4
    post(foot, n, detail ? [[0.27, Z0, 0.02], [0.27, 0.12, 0.02], [0.15, 0.4, 0]] : [[0.2, Z0, 0], [0.12, 3.0, 0]])
    if (detail) stone.loft([gon(foot[0], -foot[1], 0.125, 0.3, k), gon(foot[0], -foot[1], 0.12, 3.0, k)])
    if (detail) turn(stone, foot, [[0.12, 2.92], [0.19, 3.04], [0.12, 3.16]], 6, false)
    const arm = (detail ? [0, 0.3, 0.65, 1] : [0, 1]).map((f): V3 => { const t = (f * Math.PI) / 2; return P(reach * (1 - Math.cos(t)), 3.0 + 0.86 * Math.sin(t)) }); rod(stone, arm, 0.17, detail ? 5 : 4)
    if (detail) { const e = P(reach - 0.02, 3.8); turn(stone, [e[0], -e[1]], [[0.08, 3.62], [0.15, 3.72], [0.15, 3.86]], 5, false) }
  }
  const FT = 0.33; for (const [u, F] of [[-0.26, A], [1.88, A]] as [number, Face][]) column(at(F, u, FT), nA, 0.62)
  column(at(B, 3.33 - 0.09, FT), nAB, 0.62); for (const u of [5.38, 7.54]) column(at(B, u, FT), nB, 0.62); for (const t of LC) column(at(L, t, FT), nL, 0.62)
  { const c: UZ = [corner[0] + nBL[0] * 0.38, corner[1] + nBL[1] * 0.38], t: UZ = [nBL[1], -nBL[0]]; for (const s of [-1, 1]) { const f: UZ = [c[0] + t[0] * s * 0.17, c[1] + t[1] * s * 0.17]; column(f, dir([0, 0], [nBL[0] + t[0] * s * 0.9, nBL[1] + t[1] * s * 0.9]), 0.3) } }
  /** A fan of corbels: tiers of leaves stepping out from the shop's head to the gallery. */
  const fan = (F: Face, c: number, h: number, dep: number) => {
    const S = (k: number): [number, number, number] => [h * (0.86 + 0.2 * k), 0.06 + dep * k ** 1.5, head + 0.86 * k], n = detail ? 3 : 1
    const ring = (k: number) => { const [w, d, z] = S(k); return [F(c - w, z, 0), F(c - w * 0.86, z, d * 0.75), F(c, z, d), F(c + w * 0.86, z, d * 0.75), F(c + w, z, 0)] }
    for (let i = 0; i < n; i++) { const a = ring(i / n), b = ring((i + 1) / n); for (let j = 0; j < 4; j++) stone.quad(a[j], a[j + 1], b[j + 1], b[j]) } flat(stone, ring(0).reverse())
    const ribs = detail ? 5 : 0; for (let r = 0; r < ribs; r++) { const x = ribs > 1 ? (r / (ribs - 1)) * 2 - 1 : 0
      const pf: UZ[] = []; const m = F === L ? 2 : 3; for (let i = 0; i < m; i++) { const k0 = i / m, k1 = (i + 1) / m, d = (k: number) => S(k)[1] * (1 - 0.3 * x * x); pf.push([d(k0) + 0.04, S(k0)[2] + 0.02], [d(k1) + 0.1, S(k0)[2] + (S(k1)[2] - S(k0)[2]) * 0.55]) } if (!detail) pf.push([S(1)[1] * (1 - 0.3 * x * x) + 0.1, 3.88])
      const w0 = 0.1, u = (k: number) => c + x * S(k)[0] * 0.82; const pts = pf.map(([d, z]) => { const k = (z - head) / 0.86, uu = u(Math.max(0, Math.min(1, k))); return [F(uu - w0, z, d), F(uu + w0, z, d), F(uu - w0, z, -0.0), F(uu + w0, z, 0)] }); for (let i = 0; i + 1 < pts.length; i++) { const a = pts[i], b = pts[i + 1]; stone.quad(a[0], a[1], b[1], b[0]); stone.quad(a[2], a[0], b[0], b[2]); stone.quad(a[1], a[3], b[3], b[1]) } stone.quad(pts[0][2], pts[0][3], pts[0][1], pts[0][0]); const e = pts[pts.length - 1]; stone.quad(e[0], e[1], e[3], e[2]) }
  }
  for (const s of shops) fan(s.F, s.c, s.h, 0.62)
  { const CF: Face = (u, z, d) => O(corner[0] + nBL[1] * u + nBL[0] * (d + 0.2), z, corner[1] - nBL[0] * u + nBL[1] * (d + 0.2)); fan(CF, 0, 0.72, 0.62); flat(stone, [CF(0.62, head, 0), CF(-0.62, head, 0), CF(-0.763, head + 0.86, 0), CF(0.763, head + 0.86, 0)]) } // it stands clear of both walls: closed at the back

  stone.tri(O(3.0, 7.86, -0.02), O(3.955, 7.86, 0.02), O(m1[0], 7.86, m1[1] - 0.02)) // the floor behind the bend, where the upper wall cuts the corner
  // ---- party walls, back, and the roof terrace with its round skylight
  wall(E, PB, Z0, TOP + 0.4); wall(PB, PN, Z0, TOP + 0.4)
  { const r: UZ[] = [PN, m0, m1, side0, at(B, S0, UO - 0.1), at(B, 7.24, UO - 0.1), at(B, 8.8, 0.66), at(L, V + 2.26, UO - 0.1), at(L, LS, UO - 0.1), side1, E, PB], t = earcut(r.flat()); for (let i = 0; i < t.length; i += 3) { const v = [r[t[i]], r[t[i + 1]], r[t[i + 2]]], q = v.map(([u, d]) => O(u, TOP, d)), up = (q[1][0] - q[0][0]) * (q[2][1] - q[0][1]) > (q[1][1] - q[0][1]) * (q[2][0] - q[0][0]); if (up) tan.tri(q[0], q[1], q[2]); else tan.tri(q[0], q[2], q[1]) } }
  for (const [a, b] of [[E, PB], [PB, PN]] as [UZ, UZ][]) { const t = dir(a, b), n: UZ = [-t[1], t[0]], i = (q: UZ): UZ => [q[0] - n[0] * 0.3, q[1] - n[1] * 0.3], z = TOP + 0.4; stone.quad(O(a[0], z, a[1]), O(b[0], z, b[1]), O(...[i(b)[0], z, i(b)[1]] as V3), O(...[i(a)[0], z, i(a)[1]] as V3)); wall(i(b), i(a), TOP, z) }
  { const c: UZ = [-0.3, -6.3], n = detail ? 14 : 6, r = [gon(c[0], -c[1], 2.05, TOP - 0.02, n), gon(c[0], -c[1], 2.05, TOP + 0.55, n), gon(c[0], -c[1], 1.75, TOP + 0.55, n)]; stone.loft(r); const g = [gon(c[0], -c[1], 1.75, TOP + 0.55, n), gon(c[0], -c[1], 1.3, TOP + 1.05, n), gon(c[0], -c[1], 0.4, TOP + 1.35, n)]; glass.loft(g); glass.cap(g[2], true) }

  return { stone, wood, teal, glass, iron, tan }
}

if (import.meta.main) {
  const close = !process.argv.includes('--fast')
  for (const detail of [false, true]) {
    const p = build(detail)
    for (const q of Object.values(p)) for (let i = 0; i < q.pos.length; i += 3) { q.pos[i] -= 1.5; q.pos[i + 1] += LIFT; q.pos[i + 2] += 6 }
    write('mallorca-can-casasayas', `mallorca-can-casasayas${detail ? '.detail' : ''}.glb`, [
      { part: p.stone, material: finish('santanyi-stone', 0xe0d2b9) }, { part: p.wood, material: finish('brown-shutters', 0x74584a) }, { part: p.teal, material: finish('green-panes', 0x4c9c86) },
      { part: p.glass, material: PALETTE.window }, { part: p.iron, material: finish('wrought-iron', 0x55504c) }, { part: p.tan, material: finish('terrace', 0xc9a88a) },
    ], detail ? 38000 : 8000, detail ? 1490000 : 248000, close)
  }
}
