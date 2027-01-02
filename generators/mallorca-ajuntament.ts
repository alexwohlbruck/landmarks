/**
 * Ajuntament de Palma (Cort), the town hall on Placa de Cort, front of 1649-1680: seven bays of honey stone with
 * a balcony along the whole main floor, the clock "En Figuera" over the middle door, the bench "Banc del si no fos"
 * at its foot, and above it all the deep eaves of carved dark wood on eleven brackets. The bell cage of the clock
 * stands on a stone base behind the ridge. The offices behind face Placa de Santa Eulalia.
 *
 * Frame: anchor 2.650235, 39.569113, bearing 354.6. +y is Placa de Cort, +x the houses of Placa de Santa Eulalia,
 * -x the Consell de Mallorca (a separate building, not modelled).
 * This file also holds the wall helpers that mallorca-parlament.ts uses: merge it first.
 *
 * SOURCES
 * - 369 Ajuntament de Palma, plaça de Cort: https://commons.wikimedia.org/wiki/File:369_Ajuntament_de_Palma,_pla%C3%A7a_de_Cort.jpg, Enric, CC-BY-SA-4.0
 * - 370 Ajuntament de Palma, amb el Consell de Mallorca i el c. Palau Reial a la dreta: https://commons.wikimedia.org/wiki/File:370_Ajuntament_de_Palma,_amb_el_Consell_de_Mallorca_i_el_c._Palau_Reial_a_la_dreta.jpg, Enric, CC-BY-SA-4.0
 * - 089 Ajuntament de Palma, façana de la plaça de Santa Eulàlia: https://commons.wikimedia.org/wiki/File:089_Ajuntament_de_Palma,_fa%C3%A7ana_de_la_pla%C3%A7a_de_Santa_Eul%C3%A0lia.jpg, Enric, CC-BY-SA-4.0
 * - Rathaus Palma de Mallorca abends (Zuschnitt): https://commons.wikimedia.org/wiki/File:Rathaus_Palma_de_Mallorca_abends_(Zuschnitt).jpg, Thomas Wolf, www.foto-tw.de, CC-BY-SA-3.0-DE
 * - Fachada del ayuntamiento de Palma de Mallorca: https://commons.wikimedia.org/wiki/File:Fachada_del_ayuntamiento_de_Palma_de_Mallorca.jpg, Uranzu, CC-BY-SA-4.0
 * - Palma de Mallorca-Alero del Cort (Ayuntamiento): https://commons.wikimedia.org/wiki/File:Palma_de_Mallorca-Alero_del_Cort_(Ayuntamiento).jpg, Javi Guerra Hernando, CC-BY-SA-4.0
 * - Palma, Mallorca 43: https://commons.wikimedia.org/wiki/File:Palma,_Mallorca_43.jpg, Álvaro de la Paz Franco, CC0-1.0
 * - Palma, Mallorca 46: https://commons.wikimedia.org/wiki/File:Palma,_Mallorca_46.jpg, Álvaro de la Paz Franco, CC0-1.0
 * - En Figuera: https://commons.wikimedia.org/wiki/File:En_Figuera.JPG, Chixoy, CC-BY-SA-4.0
 * - Ayuntamiento de Palma de Mallorca. Fachada: https://commons.wikimedia.org/wiki/File:Ayuntamiento_de_Palma_de_Mallorca._Fachada.jpg, José Luis Filpo Cabana, CC-BY-3.0
 * - Ajuntament de Palma 2019-10-30 3: https://commons.wikimedia.org/wiki/File:Ajuntament_de_Palma_2019-10-30_3.jpg, Z thomas, CC-BY-SA-4.0
 * - Ajuntament de Palma 2019-10-30 4: https://commons.wikimedia.org/wiki/File:Ajuntament_de_Palma_2019-10-30_4.jpg, Z thomas, CC-BY-SA-4.0
 * - Ajuntament de Palma, Viquipèdia: https://ca.wikipedia.org/wiki/Ajuntament_de_Palma, Wikipedia contributors, CC-BY-SA-4.0
 * - Ayuntamiento de Palma de Mallorca, Wikipedia: https://es.wikipedia.org/wiki/Ayuntamiento_de_Palma_de_Mallorca, Wikipedia contributors, CC-BY-SA-4.0
 * - Cadastre, INSPIRE building parts: http://ovc.catastro.meh.es/INSPIRE/wfsBU.aspx, Dirección General del Catastro, no licence stated, outline facts only
 * - SITIBSA topographic map 1:5000 of Mallorca (2010): https://ideib.caib.es/geoserveis/rest/services/public/GOIB_MTIB5m2010_Ma/MapServer, SITIBSA, CC-BY-4.0
 * - PNOA aerial photo: https://www.ign.es/wms-inspire/pnoa-ma, scne.es, CC-BY-4.0
 * - OpenStreetMap way/574833405, outline.
 *
 * MEASURED: outline (OSM, cadastre); the front from the straightened night photo, checked against photo 369 with a solved
 *   camera (rms 4 px); the Santa Eulalia front from photo 089; ground heights from the relief.
 * PUBLISHED: built 1649-1680, eaves of about 3 m; Pere Bauca, Miquel Oliver and Bartomeu Calafat as its masters.
 *   A newer article gives the design to Vicenc Mut; only a summary of it could be read, so he is not credited.
 * ESTIMATED: everything behind the front (hall, court, flat roofs, their heights) from the aerial and the cadastre.
 * NOT PHOTOGRAPHED: the walls to the inner courts. Left plain. Party walls: Consell de Mallorca on the west, the houses
 *   on the east and south-east. No windows there, and the eaves stop at their outlines.
 * The carved figures of the eaves are reduced to shaped brackets with a head and arms; flags and lamps are left out.
 */
import earcut from 'earcut'
import { Part, type V3 } from './mesh'
import { PALETTE, finish } from './palette'
import { MARES, MARES_WARM, bar, block, course, face, flat, gon, rect, write, type Face, type UZ } from './mallorca-llotja'

// ---- shared with mallorca-parlament.ts ----
export type P2 = [number, number]
export const len = (a: P2, b: P2) => Math.hypot(b[0] - a[0], b[1] - a[1])
export const mix = (a: P2, b: P2, t: number): P2 => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]
/** A wall's frame over the line a to b, with the outside on its right; u runs from a. */
export const on = (a: P2, b: P2): Face => { const l = len(a, b); return face([(b[1] - a[1]) / l, -(b[0] - a[0]) / l], 0, a[0], a[1]) }
type H = number | ((x: number, y: number) => number)
const hz = (z: H, q: P2) => (typeof z === 'number' ? z : z(q[0], q[1]))
/** A flat or sloping floor over any plan. */
export function floor(p: Part, r: P2[], z: H, up = true) {
  const t = earcut(r.flat()), at = (i: number): V3 => [r[i][0], r[i][1], hz(z, r[i])]
  for (let i = 0; i < t.length; i += 3) {
    const [a, b, c] = [r[t[i]], r[t[i + 1]], r[t[i + 2]]], ccw = (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0]) > 0
    if (ccw === up) p.tri(at(t[i]), at(t[i + 1]), at(t[i + 2])); else p.tri(at(t[i]), at(t[i + 2]), at(t[i + 1]))
  }
}
/** A plain wall over the line a to b, outside on the right. */
export const wall = (p: Part, a: P2, b: P2, z0: number, z1: H) => p.quad([a[0], a[1], z0], [b[0], b[1], z0], [b[0], b[1], hz(z1, b)], [a[0], a[1], hz(z1, a)])
/** Walls round a counter-clockwise plan and a roof over it; `skip` leaves sides out by index. */
export function mass(p: Part, r: P2[], z0: number, z1: H, top: Part | null = p, skip: number[] = []) {
  r.forEach((a, i) => { if (!skip.includes(i)) wall(p, a, r[(i + 1) % r.length], z0, z1) })
  if (top) floor(top, r, z1)
}
/** A wall section with holes of any shape cut out of it, at depth d. */
export function sheet(p: Part, F: Face, outline: UZ[], holes: UZ[][], d = 0) {
  const all = [...outline, ...holes.flat()], at: number[] = []; let n = outline.length
  for (const h of holes) { at.push(n); n += h.length }
  const t = earcut(all.flat(), at)
  for (let i = 0; i < t.length; i += 3) {
    const [a, b, c] = [all[t[i]], all[t[i + 1]], all[t[i + 2]]], ccw = (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0]) > 0
    const q = ccw ? [a, b, c] : [a, c, b]; p.tri(F(...q[0], d), F(...q[1], d), F(...q[2], d))
  }
}
/** The sides of a hole from depth a back to b; the hole runs counter-clockwise seen from outside. */
export function jambs(p: Part, F: Face, o: UZ[], a: number, b: number) {
  o.forEach((q, i) => { const r = o[(i + 1) % o.length]; p.quad(F(q[0], q[1], a), F(r[0], r[1], a), F(r[0], r[1], b), F(q[0], q[1], b)) })
}
export const box = (u: number, w: number, z0: number, z1: number): UZ[] => [[u - w / 2, z0], [u + w / 2, z0], [u + w / 2, z1], [u - w / 2, z1]]
/** A solid outline standing off a wall: front face and closed sides. */
export function plate(p: Part, F: Face, o: UZ[], d0: number, d1: number) {
  const ccw = o.reduce((s, a, i) => { const b = o[(i + 1) % o.length]; return s + a[0] * b[1] - b[0] * a[1] }, 0) > 0, q = ccw ? o : [...o].reverse()
  sheet(p, F, q, [], d1); q.forEach((a, i) => { const b = q[(i + 1) % q.length]; p.quad(F(a[0], a[1], d0), F(b[0], b[1], d0), F(b[0], b[1], d1), F(a[0], a[1], d1)) })
}
export const round = (u: number, z: number, r: number, n: number, from = 0): UZ[] => Array.from({ length: n }, (_, i) => { const t = from + (i * 2 * Math.PI) / n; return [u + r * Math.cos(t), z + r * Math.sin(t)] })
/** Points of an arc of a circle through (u +- w, z0) with the given rise, from t0 to t1 (0 left end, 1 right end). */
export const segment = (u: number, w: number, z0: number, rise: number, t0: number, t1: number, n: number): UZ[] => {
  const R = (w * w + rise * rise) / (2 * rise), a = Math.asin(Math.min(1, w / R)) * (rise > w ? -1 : 1) + (rise > w ? Math.PI : 0)
  return Array.from({ length: n + 1 }, (_, i) => { const t = -a + 2 * a * (t0 + ((t1 - t0) * i) / n); return [u + R * Math.sin(t), z0 + rise - R + R * Math.cos(t)] })
}
/** A bar of square section along a path in the air. */
export function rod(p: Part, path: V3[], w: number) {
  for (let i = 0; i + 1 < path.length; i++) {
    const a = path[i], b = path[i + 1], d = a.map((v, k) => b[k] - v), L = Math.hypot(...d), t = d.map((v) => v / L), h = Math.hypot(t[0], t[1])
    const x = h > 0.01 ? [-t[1] / h, t[0] / h, 0] : [1, 0, 0], y = [t[1] * x[2] - t[2] * x[1], t[2] * x[0] - t[0] * x[2], t[0] * x[1] - t[1] * x[0]]
    const q = (c: V3): V3[] => [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([m, n]) => c.map((v, k) => v + (m * x[k] + n * y[k]) * w * 0.5) as V3)
    p.loft([q(a), q(b)]); p.cap(q(a), false); p.cap(q(b), true)
  }
}
/** A solid drawn in side view (depth, height) and swept across the wall from u0 to u1. */
export function console_(p: Part, F: Face, u0: number, u1: number, prof: UZ[]) {
  const ccw = prof.reduce((s, a, i) => { const b = prof[(i + 1) % prof.length]; return s + a[0] * b[1] - b[0] * a[1] }, 0) > 0, q = ccw ? prof : [...prof].reverse()
  q.forEach(([d, z], i) => { const [e, y] = q[(i + 1) % q.length]; p.quad(F(u0, z, d), F(u1, z, d), F(u1, y, e), F(u0, y, e)) })
  const t = earcut(q.flat())
  for (let i = 0; i < t.length; i += 3) {
    const v = [q[t[i]], q[t[i + 1]], q[t[i + 2]]], c = (v[1][0] - v[0][0]) * (v[2][1] - v[0][1]) - (v[1][1] - v[0][1]) * (v[2][0] - v[0][0]) > 0, [a, b, e] = c ? v : [v[0], v[2], v[1]]
    p.tri(F(u1, a[1], a[0]), F(u1, e[1], e[0]), F(u1, b[1], b[0])); p.tri(F(u0, a[1], a[0]), F(u0, b[1], b[0]), F(u0, e[1], e[0]))
  }
}
/** Barrel tiles along an eave from a to b (outside on the right): small round ends. */
export function tiles(p: Part, a: V3, b: V3, slope: number, pitch: number) {
  const L = Math.hypot(b[0] - a[0], b[1] - a[1]), n = Math.round(L / pitch), u: P2 = [(b[0] - a[0]) / L, (b[1] - a[1]) / L], o: P2 = [u[1], -u[0]]
  for (let i = 0; i < n; i++) {
    const c = ((i + 0.5) * L) / n, r = pitch * 0.27, P = (s: number, h: number, d: number): V3 => [a[0] + u[0] * (c + s) + o[0] * d, a[1] + u[1] * (c + s) + o[1] * d, a[2] + ((b[2] - a[2]) * c) / L + h - 0.03 - Math.min(0, d) * slope]
    const f = [P(-r, 0, 0.07), P(r, 0, 0.07), P(0, 0.13, 0.07)], g = [P(-r, 0, -0.6), P(r, 0, -0.6), P(0, 0, -0.6)]
    flat(p, f); for (let k = 0; k < 3; k++) p.quad(f[(k + 1) % 3], f[k], g[k], g[(k + 1) % 3])
  }
}
/** Map-frame triangles moved so that `at` becomes the anchor and height z0 becomes 0; nothing goes below 0. */
export function settle(parts: Part[], at: P2, z0: number) {
  for (const p of parts) for (let i = 0; i < p.pos.length; i += 3) { p.pos[i] -= at[0]; p.pos[i + 1] = Math.max(0, p.pos[i + 1] - z0); p.pos[i + 2] += at[1] }
}

// ---- the town hall ----
const BASE = 18.1 // metres above sea level that y = 0 stands for: Placa de Santa Eulalia at the south corner
const CORT = 19.7 - BASE // Placa de Cort
const REAR = 18.95 - BASE // Placa de Santa Eulalia at the inner corner

export function build(detail: boolean) {
  const stone = new Part(), warm = new Part(), tile = new Part(), wood = new Part(), glass = new Part(), dial = new Part()

  // ======================================================================
  // 1. The front to Placa de Cort. u runs to the right from the axis of the clock, z from the pavement of the square.
  const XC = -6.25, W = 14.58, base = face([0, 1], -0.82, XC, 0), F: Face = (u, z, d) => base(u, z + CORT, d)
  const S = [-1, 1], BAY = [5.38, 8.69, 12.05]
  const holes: UZ[][] = [], deep = 0.28
  const opening = (o: UZ[], p: Part) => { holes.push(o); jambs(stone, F, o, 0, -deep); sheet(p, F, o, [], -deep) }
  /** Glazing bars: a cross, and in the detail model the lozenges of the leaded lights. */
  const leads = (u: number, w: number, z0: number, z1: number, tr?: number, n = 1) => {
    if (!detail) return
    const d0 = -deep, d1 = -deep + 0.1; bar(wood, F, box(u, w - 0.09, z0 + 0.045, z1 - 0.045), 0.1, d0, d1, true)
    for (let i = 1; i <= n; i++) bar(wood, F, [[u - w / 2 + (w * i) / (n + 1), z0 + 0.1], [u - w / 2 + (w * i) / (n + 1), z1 - 0.1]], 0.09, d0, d1)
    if (tr) bar(wood, F, [[u - w / 2 + 0.1, tr], [u + w / 2 - 0.1, tr]], 0.1, d0, d1 + 0.02)
  }
  /** The lozenges of a leaded light or an iron grille. */
  const lozenges = (u: number, w: number, z0: number, z1: number, step: number, a: number) => {
    if (!detail) return
    const h = z1 - z0, k = 1.5
    for (const t of S) for (let c = -w / 2 - h / k + step / 2; c < w / 2; c += step) { // x = c + (z - z0) / k, clipped to the opening
      const y0 = Math.max(0, (-w / 2 - c) * k), y1 = Math.min(h, (w / 2 - c) * k); if (y1 - y0 < 0.25) continue
      bar(wood, F, [[u + t * (c + y0 / k), z0 + y0], [u + t * (c + y1 / k), z0 + y1]], 0.045, a, a + 0.05 + (t > 0 ? 0.02 : 0))
    }
  }
  /** A flat architrave with the ears and the raised middle of the windows of Cort. */
  const eared = (u: number, w: number, z0: number, z1: number, g: number) => {
    if (!detail) { bar(stone, F, box(u, w + 0.36, z0 - 0.18, z1 + 0.18), 0.36, 0, 0.09, true); return }
    bar(stone, F, box(u, w + 0.2, z0 - 0.1, z1 + 0.1), 0.2, 0, 0.13, true)
    const a = w / 2 + g, e = 0.12, m = w * 0.28, y0 = z0 - g, y1 = z1 + g
    const o: UZ[] = [[u - a, y0], [u - m, y0], [u - m, y0 + e], [u + m, y0 + e], [u + m, y0], [u + a, y0], [u + a, y1 - 0.5], [u + a + e, y1 - 0.5], [u + a + e, y1 + e], [u + m, y1 + e], [u + m, y1], [u - m, y1], [u - m, y1 + e], [u - a - e, y1 + e], [u - a - e, y1 - 0.5], [u - a, y1 - 0.5]]
    bar(stone, F, o, 0.1, 0, 0.08, true)
  }
  /** A broken curved pediment on a cornice, with a crest in the gap. */
  const pediment = (u: number, w: number, z: number, rise: number, gap: number, d: number) => {
    const n = detail ? 5 : 2, t = detail ? 0.2 : 0.26
    course(warm, F, u - w, u + w, detail ? [[0, z - 0.32], [d * 0.45, z - 0.28], [d * 0.55, z - 0.12], [d, z - 0.06], [d, z], [0, z]] : [[0, z - 0.3], [d, z - 0.1], [d, z], [0, z]], true)
    for (const [a, b] of [[0, gap], [1 - gap, 1]]) bar(warm, F, segment(u, w - 0.06, z + 0.02, rise, a, b, n), t, 0, d * 0.92)
  }
  const crest = (u: number, z: number, w: number, h: number, d: number) => { // a coat of arms: shield, crown, scrolled sides
    const o: UZ[] = [[u, z], [u + w * 0.62, z + h * 0.2], [u + w * 0.7, z + h * 0.62], [u + w * 0.55, z + h * 0.72], [u - w * 0.55, z + h * 0.72], [u - w * 0.7, z + h * 0.62], [u - w * 0.62, z + h * 0.2]]
    plate(warm, F, o, 0, d); if (!detail) return
    plate(warm, F, o.map(([a, b]) => [u + (a - u) * 0.62, z + h * 0.42 + (b - z - h * 0.42) * 0.66] as UZ), d, d + 0.09)
    for (const s of S) { plate(warm, F, round(u + s * w * 0.82, z + h * 0.32, w * 0.24, 8), 0, d * 0.7); plate(warm, F, round(u + s * w * 0.84, z + h * 0.68, w * 0.2, 8), 0, d * 0.7) }
    plate(warm, F, [[u - w * 0.55, z + h * 0.72], [u + w * 0.55, z + h * 0.72], [u + w * 0.72, z + h], [u + w * 0.35, z + h * 0.9], [u, z + h * 1.02], [u - w * 0.35, z + h * 0.9], [u - w * 0.72, z + h]], 0, d + 0.05)
  }
  // plinth, wall, string course
  const TOP = 16.53
  for (const s of S) { // brown plinth between the doors
    const run = s < 0 ? [[-W, -10.3], [-7.05, -5.3]] : [[5.3, 7.05], [10.3, W]]; for (const [a, b] of run) block(warm, F, a, b, -CORT, 1.2, 0, 0.09, 'bu')
  }
  // ground floor
  for (const s of S) {
    for (const u of [s * BAY[0], s * BAY[2]]) { opening(box(u, 1.1, 1.65, 3.73), glass); leads(u, 1.1, 1.65, 3.73, 3.15); eared(u, 1.1, 1.65, 3.73, 0.36) }
    const u = s * BAY[1], o = box(u, 2, 0, 4.01); holes.push(o); jambs(stone, F, o, 0, -0.45); sheet(wood, F, o, [], -0.45)
    if (detail) { bar(wood, F, [[u, 0], [u, 4.01]], 0.1, -0.45, -0.38); for (const x of [-0.5, 0.5]) for (const [a, b] of [[0.25, 1.75], [2.0, 3.8]]) bar(wood, F, box(u + x, 0.72, a, b), 0.07, -0.45, -0.39, true) }
    for (const t of S) { // pilasters of the portal with hanging scrolls
      const c = u + t * 1.33
      block(stone, F, c - 0.27, c + 0.27, 0.65, 4.55, 0, 0.2); block(stone, F, c - 0.34, c + 0.34, -CORT, 0.65, 0, 0.32, 'bu')
      if (detail) { block(warm, F, c - 0.2, c + 0.2, 3.0, 3.62, 0.2, 0.33); block(warm, F, c - 0.24, c + 0.24, 3.75, 4.1, 0.2, 0.3); for (let i = 0; i < 6; i++) bar(warm, F, [[c - 0.15, 2.75 - i * 0.32], [c, 2.6 - i * 0.32], [c + 0.15, 2.75 - i * 0.32]], 0.07, 0.2, 0.27); plate(warm, F, round(u + t * 1.78, 4.2, 0.2, 8), 0, 0.18); plate(warm, F, round(u + t * 1.76, 3.25, 0.19, 8), 0, 0.11) }
      if (detail) { plate(warm, F, box(u + t * 1.32, 0.2, 5.5, 5.72), 0, 0.3); plate(warm, F, round(u + t * 1.32, 5.86, 0.16, 8), 0.04, 0.3) }
    }
    block(stone, F, u - 1.6, u + 1.6, 4.2, 4.6, 0, 0.24, 'bt')
    pediment(u, 2.03, 4.9, 0.92, detail ? 0.33 : 0.34, 0.55); crest(u, 5.02, 0.52, 1.3, 0.34)
  }
  { // the great barred window over the bench
    const o: UZ[] = [[-2.05, 1.53], [2.05, 1.53], [2.05, 4.0], [1.78, 4.22], [1.6, 4.5], [1.42, 4.79], [-1.42, 4.79], [-1.6, 4.5], [-1.78, 4.22], [-2.05, 4.0]]
    holes.push(o); jambs(stone, F, o, 0, -0.45); sheet(glass, F, o, [], -0.45)
    bar(wood, F, [[-2.05, 2.42], [2.05, 2.42]], 0.12, -0.45, -0.25)
    for (const x of detail ? [-1.4, -0.7, 0, 0.7, 1.4] : [-0.7, 0.7]) bar(wood, F, [[x, detail ? 2.48 : 1.53], [x, 4.79]], detail ? 0.09 : 0.14, -0.45, -0.3)
    lozenges(0, 4.0, 2.5, 4.76, 0.5, -0.45)
    if (detail) for (let i = 0; i < 14; i++) { const x = -1.9 + i * 0.292, c = F(x, 0, -0.33); wood.loft([gon(c[0], c[1], 0.045, 1.53 + CORT, 4), gon(c[0], c[1], 0.075, 1.85 + CORT, 4), gon(c[0], c[1], 0.04, 2.38 + CORT, 4)]) }
    bar(stone, F, o, 0.26, 0, 0.16, true)
    for (const s of S) { block(stone, F, s * 2.52 - 0.22, s * 2.52 + 0.22, 2.1, 4.85, 0, 0.22); block(stone, F, s * 2.52 - 0.32, s * 2.52 + 0.32, 1.45, 2.1, 0, 0.3)
      if (detail) { block(warm, F, s * 2.52 - 0.17, s * 2.52 + 0.17, 3.7, 4.3, 0.22, 0.36); plate(warm, F, round(s * 2.52, 4.42, 0.16, 8), 0.22, 0.36); block(warm, F, s * 2.52 - 0.1, s * 2.52 + 0.1, 2.5, 3.6, 0.22, 0.3); block(warm, F, s * 2.4 - 0.18, s * 2.4 + 0.18, 5.62, 5.98, 0, 0.3); plate(warm, F, round(s * 2.4, 6.12, 0.15, 8), 0, 0.28); plate(warm, F, [[s * 1.18 - 0.14, 5.3], [s * 1.18 + 0.14, 5.3], [s * 1.18, 6.05]], 0, 0.22) } }
    pediment(0, 2.85, 5.22, 0.72, 0.24, 0.5); crest(0, 4.86, 0.72, 1.38, 0.42)
  }
  { // the bench on its steps
    for (const [z0, z1, d, x] of detail ? [[-CORT, 0.17, 1.55, 5.45], [0.17, 0.34, 1.2, 5.3]] : [[-CORT, 0.3, 1.4, 5.4]]) block(warm, F, -x, x, z0, z1, 0, d, 'bu')
    block(warm, F, -5.15, 5.15, 0.3, 0.82, 0, 0.72, 'bu'); block(warm, F, -5.15, 5.15, 0.82, 1.27, 0, 0.34, 'bu')
    if (detail) for (const s of S) console_(warm, F, s * 5.0 - 0.13, s * 5.0 + 0.13, [[0.3, 0.82], [0.7, 0.82], [0.64, 1.04], [0.46, 1.1], [0.3, 1.36]])
    block(warm, F, -5.28, 5.28, 0.72, 0.82, 0.72, 0.8, 'b')
  }
  /** An Ionic pilaster. */
  const pilaster = (u: number, w: number, z0: number, z1: number, d: number, foot = false) => {
    block(stone, F, u - w / 2, u + w / 2, foot ? 1.2 : z0, z1, 0, d, 'bu'); if (foot) block(warm, F, u - w / 2 - 0.08, u + w / 2 + 0.08, -CORT, 1.2, 0, d + 0.1, 'bu')
    if (!detail) { block(stone, F, u - w / 2 - 0.12, u + w / 2 + 0.12, z1 - 0.5, z1, 0, d + 0.12); return }
    block(stone, F, u - w / 2 - 0.05, u + w / 2 + 0.05, z1 - 0.7, z1 - 0.62, 0, d + 0.06); block(stone, F, u - w / 2 - 0.1, u + w / 2 + 0.1, z1 - 0.12, z1, 0, d + 0.18)
    for (const s of S) plate(stone, F, round(u + s * (w / 2 - 0.02), z1 - 0.32, 0.19, 10), 0, d + 0.16)
    plate(stone, F, box(u, w - 0.3, z1 - 0.42, z1 - 0.12), 0, d + 0.11)
  }
  for (const s of S) { pilaster(s * 14.04, 0.72, 0, 6.44, 0.16, true); pilaster(s * 3.42, 0.7, 0, 6.44, 0.16, true) }

  // ---- the balcony along the main floor
  const SLAB = 7.0, OUT = 1.05
  { const p: UZ[] = detail ? [[0, 6.44], [0.2, 6.46], [0.24, 6.58], [0.62, 6.74], [0.7, 6.8], [OUT, 6.84], [OUT, SLAB], [0, SLAB]] : [[0, 6.44], [0.3, 6.5], [OUT, 6.8], [OUT, SLAB], [0, SLAB]]
    course(stone, F, -W - 0.35, W + 0.35, p, true); for (const s of S) { const a = s > 0 ? W : -W - 0.35; stone.quad(F(a + 0.35, 6.44, 0), F(a, 6.44, 0), F(a, SLAB, 0), F(a + 0.35, SLAB, 0)) }
    const e = W + 0.28, d = OUT - 0.08, rail = (z: number, w: number) => rod(wood, ([[-e, 0.02], [-e, d], [e, d], [e, 0.02]] as UZ[]).map(([u, k]) => F(u, z, k)), w)
    rail(7.98, detail ? 0.08 : 0.13); if (detail) rail(7.1, 0.05)
    const baluster = (q: V3) => { const r = (a: number, z: number) => gon(q[0], q[1], a, z + CORT, 4); wood.loft([r(0.035, SLAB), r(0.075, 7.3), r(0.035, 7.55), r(0.06, 7.7), r(0.03, 7.96)]) }
    if (detail) { const n = 112; for (let i = 0; i <= n; i++) baluster(F(-e + (2 * e * i) / n, 0, d)); for (const s of S) for (let i = 1; i < 4; i++) baluster(F(s * e, 0, (d * i) / 4)) }
    else for (let i = 0; i <= 12; i++) { const q = F(-e + (2 * e * i) / 12, 0, d); wood.loft([gon(q[0], q[1], 0.055, SLAB + CORT, 3), gon(q[0], q[1], 0.055, 7.98 + CORT, 3)]) }
  }
  // main floor: six doors under broken pediments, the great one in the middle
  for (const s of S) for (const b of BAY) {
    const u = s * b; opening(box(u, 1.13, SLAB, 9.31), glass); leads(u, 1.13, SLAB, 9.31, 8.6)
    if (detail) bar(stone, F, [[u - 0.66, SLAB], [u - 0.66, 9.41], [u + 0.66, 9.41], [u + 0.66, SLAB]], 0.19, 0, 0.1)
    for (const t of S) { const c = u + t * 0.86; if (detail) console_(warm, F, c - 0.13, c + 0.13, [[0, 8.4], [0.08, 8.42], [0.12, 8.7], [0.26, 9.05], [0.3, 9.4], [0.26, 9.62], [0, 9.62]]); else block(warm, F, c - 0.16, c + 0.16, 8.6, 9.6, 0, 0.24, 'bt') }
    pediment(u, 1.29, 9.88, 0.56, 0.34, 0.42); plate(warm, F, [[u - 0.26, 9.9], [u + 0.26, 9.9], [u + 0.3, 10.3], [u + 0.14, 10.5], [u, 10.72], [u - 0.14, 10.5], [u - 0.3, 10.3]], 0, 0.3)
  }
  opening(box(0, 2.2, SLAB, 10.66), glass); leads(0, 2.2, SLAB, 10.66, 8.7); lozenges(0, 2.0, 8.76, 10.58, 0.42, -deep)
  bar(stone, F, [[-1.2, SLAB], [-1.2, 10.76], [1.2, 10.76], [1.2, SLAB]], detail ? 0.2 : 0.3, 0, 0.12)
  for (const s of S) { block(warm, F, s * 1.58 - 0.16, s * 1.58 + 0.16, 8.4, 10.7, 0, 0.16); if (detail) { plate(warm, F, round(s * 1.58, 10.35, 0.2, 8), 0.16, 0.34); for (const z of [9.75, 9.25, 8.75]) plate(warm, F, round(s * 1.58, z, 0.13, 6), 0.16, 0.27); plate(warm, F, round(s * 2.12, 11.2, 0.22, 8), 0, 0.3) } }
  pediment(0, 2.05, 11.25, 0.62, 0.3, 0.5); crest(0, 11.1, 0.5, 1.0, 0.36)
  // string course and small windows of the top floor
  course(stone, F, -W, W, [[0, 11.76], [0.08, 11.8], [0.08, 12.12], [0.14, 12.17], [0, 12.22]], true)
  for (const s of S) for (const b of BAY) { const u = s * b; opening(box(u, 0.84, 12.99, 14.18), glass); leads(u, 0.84, 12.99, 14.18); eared(u, 0.84, 12.99, 14.18, 0.33) }
  for (const s of S) { pilaster(s * 14.04, 0.66, 12.17, 15.34, 0.13); pilaster(s * 3.42, 0.63, 12.17, 15.34, 0.13); pilaster(s * 1.33, 0.46, 12.9, 15.34, 0.13)
    block(stone, F, s * 1.33 - 0.32, s * 1.33 + 0.32, 12.62, 12.9, 0, 0.26)
    if (detail) { bar(warm, F, [[s * 1.72, 12.9], [s * 1.88, 13.05], [s * 1.68, 13.45], [s * 1.86, 13.95], [s * 1.66, 14.4], [s * 1.95, 14.85]], 0.13, 0, 0.1); plate(warm, F, round(s * 2.12, 14.55, 0.2, 8), 0, 0.2) } }

  // ---- the clock "En Figuera" in its dark recess
  { const o = box(0, 2.04, 12.67, 15.4); holes.push(o); jambs(stone, F, o, 0, -0.3); sheet(wood, F, o, [], -0.3)
    const n = detail ? 28 : 14; bar(wood, F, round(0, 13.83, 0.84, n), 0.14, -0.3, -0.12, true); sheet(dial, F, round(0, 13.83, 0.79, n), [], -0.2)
    if (detail) { // the hour strokes, the hands at ten to two, and the scrolls in the corners
      for (let i = 0; i < 12; i++) { const t = (i * Math.PI) / 6; bar(wood, F, [[0.52 * Math.sin(t), 13.83 + 0.52 * Math.cos(t)], [0.7 * Math.sin(t), 13.83 + 0.7 * Math.cos(t)]], 0.06, -0.2, -0.13) }
      for (const [t, l, w] of [[-Math.PI / 3 + 0.02, 0.6, 0.06], [(55 * Math.PI) / 180, 0.4, 0.08]]) bar(wood, F, [[0, 13.83], [l * Math.sin(t), 13.83 + l * Math.cos(t)]], w, -0.12, -0.06)
      plate(wood, F, round(0, 13.83, 0.07, 8), -0.2, -0.05); for (const s of S) for (const z of [13.08, 14.62]) plate(wood, F, round(s * 0.78, z, 0.15, 6), -0.3, -0.18)
      bar(wood, F, box(0, 1.94, 12.72, 15.35), 0.1, -0.3, -0.1, true)
    } }
  sheet(stone, F, [[-W, -CORT], [W, -CORT], [W, TOP + 1.2], [-W, TOP + 1.2]], holes)

  // ---- the cornice, stepping forward over every pilaster
  { const p = (e: number): UZ[] => detail ? [[0, 14.86], [0.1 + e, 14.88], [0.1 + e, 15.3], [0.04 + e, 15.36], [0.16 + e, 15.72], [0.22 + e, 15.78], [0.3 + e, 16.1], [0.46 + e, 16.24], [0.52 + e, TOP], [0, TOP]] : [[0, 14.86], [0.12 + e, 15.3], [0.5 + e, 16.25], [0.5 + e, TOP], [0, TOP]]
    for (const s of S) { const a: [number, number] = s < 0 ? [-W, -2.0] : [2.0, W]; course(stone, F, ...a, p(0), true); for (const [c, w] of [[3.42, 0.5], [14.04, 0.46]]) course(stone, F, s * c - w, s * c + w, p(0.13), true); if (detail) course(stone, F, s * 1.36 - 0.3, s * 1.36 + 0.3, p(0.09), true) }
    const q: UZ[] = detail ? [[0, 15.4], [0.16, 15.72], [0.3, 16.1], [0.46, 16.24], [0.52, TOP], [0, TOP]] : [[0, 15.4], [0.5, 16.25], [0.5, TOP], [0, TOP]]; course(stone, F, -2.0, 2.0, q, true)
    if (detail) plate(warm, F, [[-0.9, 15.42], [0.9, 15.42], [0.55, 15.7], [0, 15.8], [-0.55, 15.7]], 0, 0.34) }

  // ======================================================================
  // 2. The eaves: a frieze board on the cornice, a coffered ceiling, eleven great brackets, and the tiled roof over them
  const YE = 2.4, XW = -22.65, XE = 9.95, RID = -6.95, EDGE = 17.85 + CORT, zr = (_x: number, y: number) => EDGE + (YE - y) * 0.305, soffit = (_x: number, _y: number) => 17.45 + CORT
  const lip: P2[] = [[9.95, -2.18], [XE, YE], [XW, YE], [XW, -0.82], [-20.83, -0.82]]
  { const roof: P2[] = [...lip, [-19.19, -4.25], [-17.92, -6.85], [-16.8, RID], [9.95, RID]]; floor(tile, roof, zr)
    floor(wood, [[8.33, -0.82], ...lip], soffit, false)
    for (let i = 0; i + 1 < lip.length; i++) { const [a, b] = [lip[i], lip[i + 1]], t = 0.16, f = (q: P2) => zr(...q) - t
      wood.quad([a[0], a[1], soffit(...a)], [b[0], b[1], soffit(...b)], [b[0], b[1], f(b)], [a[0], a[1], f(a)]); tile.quad([a[0], a[1], f(a)], [b[0], b[1], f(b)], [b[0], b[1], zr(...b)], [a[0], a[1], zr(...a)]) }
    block(wood, F, -W, W, TOP, 17.5, 0, 0.32, 'b') // the frieze board on the cornice
    const B = [0, 3.5, 6.28, 9.04, 11.8, 14.32], u0 = -(9.95 - XC), u1 = XC - XW // brackets at their real places
    for (const b of B) for (const s of b ? S : [1]) { const u = s * b, w = 0.24
      console_(wood, F, u - w, u + w, detail ? [[0.32, TOP], [0.72, TOP], [0.92, 16.66], [0.98, 16.84], [1.3, 16.86], [1.55, 16.62], [1.75, 16.74], [2.0, 16.54], [2.16, 16.66], [2.66, 16.8], [2.66, 17.5], [0.32, 17.5]] : [[0.32, TOP], [0.8, TOP], [1.1, 16.78], [2.5, 16.72], [2.66, 16.86], [2.66, 17.5], [0.32, 17.5]])
      if (detail) { console_(wood, F, u - w - 0.09, u + w + 0.09, [[0.3, 17.1], [2.66, 17.1], [2.66, 17.5], [0.3, 17.5]]); plate(wood, F, round(u, 16.78, 0.19, 8), 0.7, 1.02); for (const t of S) rod(wood, [F(u + t * 0.26, 16.72, 1.92), F(u + t * 0.38, 16.72, 2.2), F(u + t * 0.2, 16.84, 2.52)], 0.13); const h = F(u, 0, 2.3); wood.loft([gon(h[0], h[1], 0.09, 16.52 + CORT, 6), gon(h[0], h[1], 0.18, 16.62 + CORT, 6), gon(h[0], h[1], 0.18, 16.8 + CORT, 6)]); wood.cap(gon(h[0], h[1], 0.09, 16.52 + CORT, 6), false) } }
    block(wood, F, u0 + 0.3, u1 - 0.3, 17.1, 17.5, 2.66, 2.84, 't') // the beam that closes the coffers
    if (detail) {
      const all = [...B.slice(1).map((b) => -b).reverse(), ...B]
      for (let i = 0; i + 1 < all.length; i++) { const u = (all[i] + all[i + 1]) / 2, c = F(u, 0, 1.5), r = (a: number, z: number) => gon(c[0], c[1], a, z + CORT, 7); wood.loft([r(0.05, 16.72), r(0.12, 16.85), r(0.2, 17.0), r(0.3, 17.1), r(0.36, 17.48)]); wood.cap(r(0.05, 16.72), false)
        const h = (all[i + 1] - all[i]) / 2 - 0.42; for (const [a, b] of [[0.5, 0.62], [2.44, 2.56]]) block(wood, F, u - h, u + h, 17.2, 17.5, a, b, 't'); for (const s of S) block(wood, F, u + s * h - 0.06, u + s * h + 0.06, 17.2, 17.5, 0.5, 2.56, 't')
        for (const a of [-1, 1]) for (const b of [-1, 1]) { const q = F(u + a * h * 0.58, 0, 1.5 + b * 0.6), r2 = (k: number, z: number) => gon(q[0], q[1], k, z + CORT, 5); wood.loft([r2(0.1, 17.08), r2(0.2, 17.2), r2(0.22, 17.48)]); wood.cap(r2(0.1, 17.08), false) } }
      for (let i = 0; i < 46; i++) { const u = u0 + 0.5 + (i * (u1 - u0 - 1)) / 45, w = i % 2 ? 0.16 : 0.1; block(wood, F, u - w, u + w, 17.24, 17.5, 2.84, 3.08, 'bt') }
      tiles(tile, [XE, YE, EDGE], [XW, YE, EDGE], 0.305, 0.42)
    } }

  // ======================================================================
  // 3. Behind the front: party walls, flat roofs, the great hall under tiles, the clock tower with its bell cage
  { const f: P2[] = [[9.95, RID], [9.95, -2.18], [8.33, -0.82]], g: P2[] = [[-20.83, -0.82], [-19.19, -4.25], [-17.92, -6.85], [-16.78, RID]], low = zr
    for (const r of [f, g]) for (let i = 0; i + 1 < r.length; i++) wall(stone, r[i], r[i + 1], 0, low); wall(stone, [-16.78, RID], [9.95, RID], 0, low)
    const TA = 20.0 + CORT, TB = 18.6 + CORT, TC = 16.4 + CORT
    mass(stone, [[-11.25, RID], [-11.25, -12.1], [10, -12.1], [9.95, RID]], 0, TA, warm, [3]); mass(stone, [[-16.78, RID], [-16.16, -8.36], [-16.7, -14.3], [-11.25, -14.3], [-11.25, RID]], 0, TB, warm, [4])
    const pit: P2[] = [[-9.06, -20.13], [-5.45, -20.13], [-5.45, -14.6], [-9.06, -14.6]] // the court under its glass roof
    const ring: P2[] = [[-16.7, -14.3], [-13.94, -19.62], [-8.68, -27.31], [-3.55, -27.31], [-3.55, -12.1], [-11.25, -12.1], [-11.25, -14.3]]; mass(stone, ring, 0, TC, null, [4, 5, 6])
    const a: P2[] = [ring[0], ring[1], ring[2], ring[3], ring[4], pit[2], pit[1], pit[0], pit[3], [-9.06, -14.3]]; floor(warm, a, TC); floor(warm, [[-9.06, -14.3], [-9.06, -14.6], [-5.45, -14.6], [-3.55, -12.1], [-11.25, -12.1], [-11.25, -14.3]], TC)
    pit.forEach((q, i) => wall(stone, pit[(i + 1) % 4], q, TC - 1.2, TC)); floor(glass, pit, TC - 0.9); if (detail) for (let i = 1; i < 5; i++) rod(wood, [[-9.06, -20.13 + i * 1.1, TC - 0.86], [-5.45, -20.13 + i * 1.1, TC - 0.86]], 0.12)
    // the hall
    const x0 = -3.5, x1 = 7.5, y0 = -28.17, y1 = -12.1, e = 16.9 + CORT, xm = 2, r = 19.0 + CORT, o = 0.3
    wall(stone, [x0, y1], [x0, y0], 0, e); wall(stone, [x1, y0], [x1, y1], 0, e); wall(stone, [x0, y0], [x1, y0], 0, e); flat(stone, [[x0, y0, e], [x1, y0, e], [xm, y0, r]])
    const k = (r - e) / (xm - x0), L = [x0 - o, e - o * k + 0.01], M = [x1 + o, e - o * k + 0.01], T = r + 0.01, ys = y0 - 0.2
    tile.quad([L[0], y1, L[1]], [L[0], ys, L[1]], [xm, ys, T], [xm, y1, T]); tile.quad([M[0], ys, M[1]], [M[0], y1, M[1]], [xm, y1, T], [xm, ys, T])
    tile.quad([L[0], ys, L[1]], [L[0], y1, L[1]], [xm, y1, T - 0.2], [xm, ys, T - 0.2]); tile.quad([M[0], y1, M[1]], [M[0], ys, M[1]], [xm, ys, T - 0.2], [xm, y1, T - 0.2]); flat(tile, [[L[0], ys, L[1]], [xm, ys, T - 0.2], [xm, ys, T]]); flat(tile, [[xm, ys, T - 0.2], [M[0], ys, M[1]], [xm, ys, T]])
    mass(stone, [[7.5, -26.67], [9.93, -26.91], [9.38, -23.15], [9.7, -17.34], [9.89, -14.19], [10, -12.1], [7.5, -12.1]], 0, 13 + CORT, warm, [5, 6])
  }
  { // the tower: moulded base, bell in an iron cage, weather vane
    const cx = -2.3, cy = -9.45, hx = 2.0, hy = 2.5, sq = (d: number, z: number): V3[] => [[cx - hx - d, cy - hy - d, z + CORT], [cx + hx + d, cy - hy - d, z + CORT], [cx + hx + d, cy + hy + d, z + CORT], [cx - hx - d, cy + hy + d, z + CORT]]
    const p: UZ[] = detail ? [[0, 18], [0, 22.7], [0.1, 22.72], [0.1, 23.02], [0, 23.05], [0, 23.4], [0.14, 23.5], [0.18, 23.75], [0.36, 23.95], [0.4, 24.28]] : [[0, 18], [0, 23.4], [0.4, 23.95], [0.4, 24.28]]
    stone.loft(p.map(([d, z]) => sq(d, z))); stone.cap(sq(0.4, 24.28), true)
    const Z = (z: number) => z + CORT, n = 8, pt = (i: number, r: number, z: number): V3 => { const t = ((i + 0.5) * 2 * Math.PI) / n; return [cx + r * Math.cos(t), cy + r * Math.sin(t), Z(z)] }
    for (let i = 0; i < n; i++) { const w = detail ? 0.1 : 0.15; if (detail || i % 2 === 0) rod(wood, [pt(i, 1.25, 24.28), pt(i, 1.25, 26.5)], w); rod(wood, [pt(i, 1.25, 26.45), pt(i + 1, 1.25, 26.45)], w)
      if (detail) { rod(wood, [pt(i, 1.25, 26.45), pt(i, 1.02, 26.95), pt(i, 0.5, 27.35), pt(i, 0.12, 28.0)], 0.06); const q = pt(i, 1.25, 26.5); wood.loft([gon(q[0], q[1], 0.09, Z(26.5), 4), gon(q[0], q[1], 0.02, Z(26.95), 4)]) } else if (i % 2 === 0) rod(wood, [pt(i, 1.25, 26.45), pt(i, 0.1, 28)], w) }
    const m = detail ? 10 : 6; wood.loft([[0.62, 24.75], [0.5, 25.0], [0.38, 25.6], [0.2, 25.85]].map(([r, z]) => gon(cx, cy, r, Z(z), m))); wood.cap(gon(cx, cy, 0.62, Z(24.75), m), false); wood.cap(gon(cx, cy, 0.2, Z(25.85), m), true); rod(wood, [[cx, cy, Z(24.28)], [cx, cy, Z(24.8)]], 0.2); rod(wood, [[cx, cy, Z(25.85)], [cx, cy, Z(31)]], 0.1)
    for (const [z, r] of [[28.2, 0.24], [29.7, 0.14]]) { const g = detail ? 8 : 5; wood.loft([gon(cx, cy, r * 0.3, Z(z - r), g), gon(cx, cy, r, Z(z), g), gon(cx, cy, r * 0.3, Z(z + r), g)]) }
    if (detail) { rod(wood, [[cx - 0.6, cy, Z(29.2)], [cx + 0.6, cy, Z(29.2)]], 0.05); rod(wood, [[cx, cy - 0.6, Z(29.2)], [cx, cy + 0.6, Z(29.2)]], 0.05) }
    for (const d of [0.03]) { const v: V3[] = [[cx + 0.1, cy, Z(30.2)], [cx + 0.95, cy + 0.1, Z(30.3)], [cx + 0.95, cy + 0.1, Z(30.75)], [cx + 0.1, cy, Z(30.65)]], g = v.map((q) => [q[0], q[1] - d, q[2]] as V3); wood.quad(g[0], g[1], g[2], g[3]); wood.quad(v[1], v[0], v[3], v[2]); v.forEach((q, i) => { const j = (i + 1) % 4; wood.quad(g[j], g[i], q, v[j]) }) } }

  // ======================================================================
  // 4. The offices on Placa de Santa Eulalia: four bays and two more round the inner corner, balconies with pediments
  { const A: P2 = [25.71, -36.19], B: P2 = [18.3, -50.22], C: P2 = [22.1, -54.88], A1: P2 = [21.42, -32.75], B1: P2 = [11.73, -50.87], C1: P2 = [17.46, -57.85]
    const R = REAR, EV = 17.3 + R, FLAT = 15.4 + R
    const back: P2[] = [[11.39, -24.61], [9.7, -27.24], [11.48, -28.78], [5.21, -40.13], [-5.26, -31.12], [-5.84, -31.59], [-11.82, -35.73], [-14.69, -37.63], [-17.54, -39.67], [-13.14, -46.22], [-11.76, -45.11], [-3.29, -57.51], [-0.95, -60.75], [1.15, -64.06], [-0.41, -65.15], [1.35, -68.27], [3.98, -66.47], C1, B1, A1, [18.18, -30.15]]
    back.forEach((a, i) => { if (i < 16 || i > 18) wall(stone, a, back[(i + 1) % back.length], 0, FLAT + (detail ? 0.5 : 0)) }); wall(stone, back[16], C1, 0, FLAT + (detail ? 0.5 : 0)); floor(warm, back, FLAT)
    if (detail) back.forEach((a, i) => { if (i === 17 || i === 18) return; const b = back[(i + 1) % back.length], l = len(a, b), f = on(b, a), z = FLAT; stone.quad(f(0, z, 0), f(l, z, 0), f(l, z + 0.5, 0), f(0, z + 0.5, 0)) })
    // two tiled roofs on the back block, read off the aerial
    const q: P2[] = [[-12.6, -40.6], [-2.4, -55.6], [10.9, -46.6], [0.7, -31.9 - 4.6]], c = mix(mix(q[0], q[3], 0.5), mix(q[1], q[2], 0.5), 0.28), d = mix(mix(q[0], q[3], 0.5), mix(q[1], q[2], 0.5), 0.72), z = FLAT, h = FLAT + 2.7, P = (v: P2, y: number): V3 => [v[0], v[1], y]
    warm.quad(P(q[0], z), P(q[1], z), P(d, h), P(c, h)); warm.quad(P(q[2], z), P(q[3], z), P(c, h), P(d, h)); warm.tri(P(q[1], z), P(q[2], z), P(d, h)); warm.tri(P(q[3], z), P(q[0], z), P(c, h))
    { const s: P2[] = [[12.2, -29.6], [6.6, -40.0], [10.6, -43.6], [16.6, -31.6]], m = mix(s[0], s[3], 0.5), n = mix(s[1], s[2], 0.5), g = FLAT + 0.6, y = FLAT + 1.7; s.forEach((a, i) => wall(stone, a, s[(i + 1) % 4], FLAT, g)); flat(stone, [P(s[1], g), P(s[2], g), P(n, y)]); flat(stone, [P(s[3], g), P(s[0], g), P(m, y)]); tile.quad(P(s[0], g), P(s[1], g), P(n, y), P(m, y)); tile.quad(P(s[2], g), P(s[3], g), P(m, y), P(n, y)) }

    const front = (G0: Face, L: number, bays: number[], door: number) => {
      const G: Face = (u, z, d) => G0(u, z + R, d), hs: UZ[][] = [], gl = (o: UZ[], p = glass) => { hs.push(o); jambs(warm, G, o, 0, -0.25); sheet(p, G, o, [], -0.25) }
      const cross = (u: number, w: number, z0: number, z1: number) => { if (detail) { bar(wood, G, box(u, w - 0.08, z0 + 0.04, z1 - 0.04), 0.09, -0.25, -0.16, true); bar(wood, G, [[u, z0 + 0.08], [u, z1 - 0.08]], 0.09, -0.25, -0.16) } }
      bays.forEach((u, i) => {
        if (i === door) { gl(box(u, 1.55, 0.12, 3.54), wood); bar(warm, G, [[u - 0.92, 0], [u - 0.92, 3.72], [u + 0.92, 3.72], [u + 0.92, 0]], 0.28, 0, 0.2); if (detail) { bar(wood, G, [[u, 0.15], [u, 3.5]], 0.08, -0.25, -0.18); block(stone, G, u - 1.1, u + 1.1, -R, 0.12, 0, 0.5, 'bu') } }
        else { gl(box(u, 1.08, 1.37, 3.55)); cross(u, 1.08, 1.37, 3.55); bar(warm, G, box(u, 1.36, 1.25, 3.7), 0.28, 0, 0.12, true) }
        if (detail) { block(warm, G, u - 0.92, u + 0.92, 3.9, 4.02, 0, 0.2); plate(warm, G, round(u, 4.2, 0.28, 8), 0, 0.24) }
        gl(box(u, 1.2, 4.95, 7.15)); cross(u, 1.2, 4.95, 7.15); block(warm, G, u - 0.95, u + 0.95, 4.68, 4.83, 0, 0.22); if (detail) bar(warm, G, [[u - 0.72, 4.83], [u - 0.72, 7.27], [u + 0.72, 7.27], [u + 0.72, 4.83]], 0.22, 0, 0.09)
        for (const s of S) if (detail) for (const x of [0.86, 1.14]) console_(warm, G, u + s * x - 0.1, u + s * x + 0.1, [[0, 7.25], [0.12, 7.3], [0.22, 7.7], [0.42, 7.95], [0.45, 8.16], [0, 8.16]]); 
        block(warm, G, u - 1.28, u + 1.28, 8.16, 8.4, 0, 0.58, 'b'); block(warm, G, u - 1.22, u + 1.22, 9.14, 9.28, 0, 0.54, 'b')
        for (const s of S) block(warm, G, u + s * 0.96 - 0.24, u + s * 0.96 + 0.24, 8.4, 9.14, 0, 0.5, 'btu')
        if (detail) { block(warm, G, u - 0.72, u + 0.72, 8.4, 9.14, 0, 0.12, 'btu'); for (let k = 0; k < 6; k++) { const v = G(u - 0.6 + k * 0.24, 0, 0.36), r = (a: number, y: number) => gon(v[0], v[1], a, y + R, 4); warm.loft([r(0.05, 8.4), r(0.09, 8.65), r(0.04, 9.14)]) } } else block(warm, G, u - 0.72, u + 0.72, 8.4, 9.14, 0, 0.36, 'btu')
        gl(box(u, 1.25, 9.4, 11.38)); cross(u, 1.25, 9.4, 11.38)
        if (detail) for (const s of S) { block(warm, G, u + s * 0.96 - 0.17, u + s * 0.96 + 0.17, 9.28, 11.5, 0, 0.2, 'btu'); plate(warm, G, round(u + s * 0.96, 11.42, 0.2, 8), 0, 0.27) }
        course(warm, G, u - 1.22, u + 1.22, [[0, 11.6], [0.22, 11.62], [0.22, 12.0], [0.42, 12.12], [0.42, 12.24], [0, 12.24]], true); bar(warm, G, [[u - 1.28, 12.3], [u, 12.92], [u + 1.28, 12.3]], 0.2, 0, 0.42); if (detail) crestAt(G, u, 12.34, 0.3, 0.75)
        for (const s of S) { gl(box(u + s * 0.46, 0.56, 13.8, 15.66)); if (detail) cross(u + s * 0.46, 0.56, 13.8, 15.66) }
        if (detail) bar(warm, G, box(u, 1.72, 13.68, 15.78), 0.24, 0, 0.1, true); if (detail) block(warm, G, u - 0.12, u + 0.12, 15.0, 15.66, 0, 0.12)
      })
      sheet(warm, G, [[0, -R], [L, -R], [L, EV - R + 0.25], [0, EV - R + 0.25]], hs)
      for (const [a, b] of door >= 0 ? [[0, bays[door] - 0.98], [bays[door] + 0.98, L]] : [[0, L]]) block(stone, G, a, b, -R, 1.0, 0, 0.1, 'bu'); for (const [z, h, d] of [[1.0, 0.24, 0.16], [8.17, 0.23, 0.24]]) { let a = 0; for (const u of [...(z > 2 ? bays.map((b) => [b - 1.28, b + 1.28]) : door >= 0 ? [[bays[door] - 1.06, bays[door] + 1.06]] : []), [L, L]]) { if (u[0] > a) block(warm, G, a, u[0], z, z + h, 0, d); a = u[1] } }
      course(warm, G, 0, L, [[0, 16.55], [0.1, 16.6], [0.14, 16.95], [0.34, 17.1], [0.34, 17.24], [0, 17.24]], true)
    }
    const crestAt = (G: Face, u: number, z: number, w: number, h: number) => plate(warm, G, [[u, z - 0.05], [u + w * 0.6, z + h * 0.25], [u + w * 0.6, z + h * 0.7], [u, z + h], [u - w * 0.6, z + h * 0.7], [u - w * 0.6, z + h * 0.25]], 0, 0.5)
    front(on(B, A), len(A, B), [2.73, 6.2, 9.67, 13.14], 0); front(on(C, B), len(B, C), [1.5, 4.5], -1)
    wall(stone, A, back[20], 0, EV); wall(stone, back[20], A1, 0, EV); wall(stone, C1, C, 0, EV)
    // their eaves and roof: one slope down to the square, 1.2 m past the wall, ending at the party walls
    const n1: P2 = [(A[1] - B[1]) / len(A, B), -(A[0] - B[0]) / len(A, B)], n2: P2 = [(B[1] - C[1]) / len(B, C), -(B[0] - C[0]) / len(B, C)], ov = 1.2, k = ov / (1 + n1[0] * n2[0] + n1[1] * n2[1])
    const Ae: P2 = [A[0] + n1[0] * ov, A[1] + n1[1] * ov], Be: P2 = [B[0] + (n1[0] + n2[0]) * k, B[1] + (n1[1] + n2[1]) * k], Ce: P2 = [C[0] + n2[0] * ov, C[1] + n2[1] * ov]
    const zo = EV + 0.18, zi = EV + 1.95, V = (v: P2, y: number): V3 => [v[0], v[1], y], up = zo + (zi - zo) * (ov / (ov + 5.5))
    tile.quad(V(Be, zo), V(Ae, zo), V(A1, zi), V(B1, zi)); tile.quad(V(Ce, zo), V(Be, zo), V(B1, zi), V(C1, zi)); wood.quad(V(Ae, EV), V(Be, EV), V(B, EV), V(A, EV)); wood.quad(V(Be, EV), V(Ce, EV), V(C, EV), V(B, EV))
    tile.quad(V(Be, EV), V(Ae, EV), V(Ae, zo), V(Be, zo)); tile.quad(V(Ce, EV), V(Be, EV), V(Be, zo), V(Ce, zo))
    flat(stone, [V(Ae, EV), V(A, EV), V(A1, EV), V(A1, zi), V(Ae, zo)]); flat(stone, [V(Ce, zo), V(C1, zi), V(C1, EV), V(C, EV), V(Ce, EV)]); void up
    wall(stone, A1, B1, FLAT, zi); wall(stone, B1, C1, FLAT, zi)
    if (detail) { const rafters = (a: P2, b: P2, m: number) => { const G = on(a, b), l = len(a, b); for (let i = 0; i < m; i++) { const u = ((i + 0.5) * l) / m; block(wood, G, u - 0.09, u + 0.09, EV - 0.2, EV, 0.34, 1.08, 't') } }; rafters(B, [A[0] - 0.3 * n1[1] * -1, A[1]], 22); rafters(C, B, 6); tiles(tile, V(Be, zo), V(Ae, zo), 0.26, 0.42); tiles(tile, V(Ce, zo), V(Be, zo), 0.26, 0.42) }
  }

  settle([stone, warm, tile, wood, glass, dial], [0, -32], 0)
  return { stone, warm, tile, wood, glass, dial }
}

/** The front to the square and the eaves over it are floodlit from below (night photo). */
const lit = (k: number) => (p: V3, n: V3) => (p[1] > 30.2 && n[2] < 0.7 ? k * (p[2] > 17.8 ? 0.7 : 1) : 0)

if (import.meta.main) {
  const close = !process.argv.includes('--fast')
  for (const detail of [false, true]) {
    const p = build(detail)
    write('mallorca-ajuntament', `mallorca-ajuntament${detail ? '.detail' : ''}.glb`, [
      { part: p.stone, material: { ...MARES, floodlight: lit(0.9) } }, { part: p.warm, material: { ...MARES_WARM, floodlight: lit(0.8) } }, { part: p.tile, material: finish('tile', 0xc0a288) },
      { part: p.wood, material: { ...finish('carved-wood', 0x745a4b), floodlight: lit(0.4) } }, { part: p.glass, material: PALETTE.window }, { part: p.dial, material: finish('neon-clock', 0xf3efe2) },
    ], detail ? 38500 : 7900, detail ? 1490000 : 248000, close)
  }
}
