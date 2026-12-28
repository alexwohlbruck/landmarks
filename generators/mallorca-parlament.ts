/**
 * Parlament de les Illes Balears, the former Circulo Mallorquin, rebuilt from 1899 on. Two fronts: seven bays of pale stone
 * to Carrer del Conquistador, with a round gable, the arms of the club and a portal on paired marble columns; and, one storey
 * higher up the hill, an orange arcade on Carrer del Palau Reial with closed pale walls and window bays over it.
 *
 * Frame: anchor 2.648091, 39.56891, bearing 339.4. +y is Carrer del Conquistador, -y Carrer del Palau Reial.
 * -x is the party wall with Palau March (mallorca-palau-march.ts), +x the party wall with the next house: both stay plain.
 * Uses the wall helpers of mallorca-ajuntament.ts and mallorca-llotja.ts: merge those first.
 *
 * SOURCES
 * - 361 Parlament Balear, antic Círculo Mallorquín (Palma), façana del c. Palau Reial: https://commons.wikimedia.org/wiki/File:361_Parlament_Balear,_antic_C%C3%ADrculo_Mallorqu%C3%ADn_(Palma),_fa%C3%A7ana_del_c._Palau_Reial.jpg, Enric, CC-BY-SA-4.0
 * - 362 Parlament Balear, antic Círculo Mallorquín (Palma), façana del c. Palau Reial: https://commons.wikimedia.org/wiki/File:362_Parlament_Balear,_antic_C%C3%ADrculo_Mallorqu%C3%ADn_(Palma),_fa%C3%A7ana_del_c._Palau_Reial.jpg, Enric, CC-BY-SA-4.0
 * - 025 Palau March, façana del c. Conquistador (Palma), al fons el Parlament Balear: https://commons.wikimedia.org/wiki/File:025_Palau_March,_fa%C3%A7ana_del_c._Conquistador_(Palma),_al_fons_el_Parlament_Balear.jpg, Enric, CC-BY-SA-4.0
 * - Círculo Mallorquín (Palma) - 1: https://commons.wikimedia.org/wiki/File:C%C3%ADrculo_Mallorqu%C3%ADn_(Palma)_-_1.jpg, MARIA ROSA FERRE, CC-BY-SA-2.0
 * - Palma, Círculo Mallorquín, 2013-08 CN-01: https://commons.wikimedia.org/wiki/File:Palma,_C%C3%ADrculo_Mallorqu%C3%ADn,_2013-08_CN-01.jpg, kaʁstn Disk/Cat, CC-BY-SA-3.0-DE
 * - Palma Parlament: https://commons.wikimedia.org/wiki/File:Palma_Parlament.jpg, Olaf Tausch, CC-BY-SA-3.0
 * - Façana del casino de Palma de Mallorca: https://commons.wikimedia.org/wiki/File:Fa%C3%A7ana_del_casino_de_Palma_de_Mallorca.jpeg, Josep Salvany i Blanch, Public domain
 * - Miquel Madorell i Rius, Viquipèdia: https://ca.wikipedia.org/wiki/Miquel_Madorell_i_Rius, Wikipedia contributors, CC-BY-SA-4.0
 * - Pascual Sanz Barrera, Wikipedia: https://es.wikipedia.org/wiki/Pascual_Sanz_Barrera, Wikipedia contributors, CC-BY-SA-4.0
 * - Cercle Mallorquí, Gran Enciclopèdia Catalana: https://www.enciclopedia.cat/gran-enciclopedia-catalana/cercle-mallorqui, Grup Enciclopèdia, no licence stated, outline facts only
 * - Cadastre, INSPIRE building parts: http://ovc.catastro.meh.es/INSPIRE/wfsBU.aspx, Dirección General del Catastro, no licence stated, outline facts only
 * - SITIBSA topographic map 1:5000 of Mallorca (2010): https://ideib.caib.es/geoserveis/rest/services/public/GOIB_MTIB5m2010_Ma/MapServer, SITIBSA, CC-BY-4.0
 * - PNOA aerial photo: https://www.ign.es/wms-inspire/pnoa-ma, scne.es, CC-BY-4.0
 * - OpenStreetMap way/134795788, outline.
 *
 * MEASURED: outline and party walls (OSM, cadastre); pilasters of the street front (their pinnacles show on the aerial);
 *   heights on both fronts from solved photo cameras (rms 10 px and 6 px), the arcade pitch 3.63 m from the aerial joints.
 * PUBLISHED: reform from 1899 (Madorell with Sanz and Lluis Callu), further work by Madorell in 1913.
 *   An earlier building by Antoni Sureda was only found named in passing, so it is not credited.
 * ESTIMATED: tower height, all roof slopes, the higher block on the east side, the ground floor of the street front below
 *   the windows, how the arcade goes on past the second window bay.
 * NOT PHOTOGRAPHED: Palau Reial front east of x = 9, and most of the tower. The second window bay is seen only by its left
 *   edge and repeats the first. East of it and on the rest of the tower the wall stays plain, without windows or doors.
 * The shutters are drawn closed; the flags on the balcony are left out. The photos disagree on which shutters are open.
 */
import { Part, type V3 } from './mesh'
import { PALETTE, finish } from './palette'
import { MARES, arch, bar, block, course, gon, opening, type Face, type UZ, write } from './mallorca-llotja'
import { box, console_, floor, jambs, mass, on, plate, rod, round, segment, settle, sheet, wall, type P2 } from './mallorca-ajuntament'

const UPPER = 7.7 // the pavement of Carrer del Palau Reial over the lowest ground on Carrer del Conquistador
const LOW = 0.9 // height datum of the measured Conquistador front
const S = [-1, 1]

/** Letters as strokes in a box one wide and one high. */
const GLYPH: Record<string, UZ[][]> = {
  A: [[[0, 0], [0.5, 1], [1, 0]], [[0.2, 0.35], [0.8, 0.35]]], C: [[[1, 0.85], [0.6, 1], [0.2, 0.85], [0, 0.5], [0.2, 0.15], [0.6, 0], [1, 0.15]]], E: [[[0.9, 1], [0.1, 1], [0.1, 0], [0.9, 0]], [[0.1, 0.5], [0.7, 0.5]]],
  I: [[[0.5, 0], [0.5, 1]]], L: [[[0.1, 1], [0.1, 0], [0.9, 0]]], M: [[[0, 0], [0.1, 1], [0.5, 0.3], [0.9, 1], [1, 0]]], N: [[[0.1, 0], [0.1, 1], [0.9, 0], [0.9, 1]]],
  O: [[[0.5, 0], [0.1, 0.25], [0.1, 0.75], [0.5, 1], [0.9, 0.75], [0.9, 0.25], [0.5, 0]]], P: [[[0.1, 0], [0.1, 1], [0.8, 0.9], [0.8, 0.55], [0.1, 0.45]]], Q: [[[0.5, 0], [0.1, 0.25], [0.1, 0.75], [0.5, 1], [0.9, 0.75], [0.9, 0.25], [0.5, 0]], [[0.6, 0.3], [1, -0.05]]],
  R: [[[0.1, 0], [0.1, 1], [0.8, 0.9], [0.8, 0.55], [0.1, 0.45]], [[0.4, 0.5], [0.9, 0]]], T: [[[0, 1], [1, 1]], [[0.5, 1], [0.5, 0]]], U: [[[0.1, 1], [0.1, 0.2], [0.5, 0], [0.9, 0.2], [0.9, 1]]],
}

export function build(detail: boolean) {
  const stone = new Part(), render = new Part(), tile = new Part(), wood = new Part(), iron = new Part(), glass = new Part()

  /** The pierced cresting of rings and knobs along a cornice, closed on every side. */
  const cresting = (F: Face, u0: number, u1: number, z: number, d: number) => {
    if (!detail) { const a = [F(u0, z, d - 0.2), F(u1, z, d - 0.2)], b = [F(u0, z, d), F(u1, z, d)], up = (q: V3, h: number): V3 => [q[0], q[1], q[2] + h]
      stone.quad(b[0], b[1], up(b[1], 0.4), up(b[0], 0.4)); stone.quad(a[1], a[0], up(a[0], 0.4), up(a[1], 0.4)); stone.quad(up(b[0], 0.4), up(b[1], 0.4), up(a[1], 0.4), up(a[0], 0.4)); stone.quad(a[0], b[0], up(b[0], 0.4), up(a[0], 0.4)); stone.quad(b[1], a[1], up(a[1], 0.4), up(b[1], 0.4)); return }
    const n = Math.round((u1 - u0) / 0.9), w = (u1 - u0) / n
    for (let i = 0; i < n; i++) { const c = u0 + (i + 0.5) * w, m = d - 0.1
      const e = [-0.5, 0.35, 1.15, 1.99, 2.79, 3.64], at = (t: number, k: number, y: number) => F(c + k * Math.cos(t), z + 0.19 + k * Math.sin(t), m + y); e.slice(1).forEach((b, j) => { const a = e[j]; stone.quad(at(b, 0.17, 0.06), at(a, 0.17, 0.06), at(a, 0.31, 0.06), at(b, 0.31, 0.06)); stone.quad(at(a, 0.17, -0.06), at(b, 0.17, -0.06), at(b, 0.31, -0.06), at(a, 0.31, -0.06)); stone.quad(at(a, 0.31, 0.06), at(a, 0.31, -0.06), at(b, 0.31, -0.06), at(b, 0.31, 0.06)); stone.quad(at(b, 0.17, 0.06), at(b, 0.17, -0.06), at(a, 0.17, -0.06), at(a, 0.17, 0.06)) })
      if (i) { const q = F(u0 + i * w, 0, m), Z = q[2]; stone.loft([gon(q[0], q[1], 0.12, Z + z - 0.02, 4), gon(q[0], q[1], 0.07, Z + z + 0.44, 4)]); stone.cap(gon(q[0], q[1], 0.07, Z + z + 0.44, 4), true) } }
  }
  const knob = (F: Face, u: number, z: number, d: number, r: number, h: number) => { const q = F(u, z, d), n = detail ? 7 : 4, g = (k: number, t: number) => gon(q[0], q[1], r * k, q[2] + t, n); stone.loft(detail ? [g(1, -0.02), g(1, h * 0.6), g(0.75, h * 0.85), g(0.25, h)] : [g(1, -0.02), g(0.9, h * 0.75), g(0.25, h)]); stone.cap(g(0.25, h), true) }
  const shaft = (p: Part, F: Face, u: number, d: number, r: number, z0: number, z1: number, cap = 0.35) => { // a column with base and capital
    const q = F(u, 0, d), n = detail ? (r > 0.15 ? 8 : 6) : 5, g = (k: number, z: number) => gon(q[0], q[1], r * k, q[2] + z, n)
    p.loft([g(1, z0), g(0.92, z1 - cap)]); stone.loft([g(1, z1 - cap), g(1.55, z1 - 0.06), g(1.55, z1)]); if (detail) stone.loft([g(1.4, z0), g(1.4, z0 + 0.1), g(1, z0 + 0.18)]); stone.cap(g(1.55, z1), true)
  }
  /** Shutters closed in an opening: a leaf each side, frames and a few slats. */
  const shutters = (F: Face, u: number, w: number, z0: number, z1: number, d: number, leaves = 2) => {
    if (!detail) return
    bar(wood, F, box(u, w - 0.09, z0 + 0.045, z1 - 0.045), 0.09, d, d + 0.06, true); for (let i = 1; i < leaves; i++) bar(wood, F, [[u - w / 2 + (w * i) / leaves, z0 + 0.09], [u - w / 2 + (w * i) / leaves, z1 - 0.09]], 0.13, d, d + 0.06)
    const m = z0 + (z1 - z0) * 0.62; bar(wood, F, [[u - w / 2 + 0.09, m], [u + w / 2 - 0.09, m]], 0.09, d, d + 0.045)
  }
  /** A thin closed hoop standing free in a balcony panel. */
  const hoop = (F: Face, u: number, z: number, ru: number, rz: number, d: number, n: number, t: number) => { const at = (i: number, k: number, y: number) => F(u + (ru + k) * Math.cos((i * 2 * Math.PI) / n), z + (rz + k) * Math.sin((i * 2 * Math.PI) / n), d + y), h = t / 2
    for (let i = 0; i < n; i++) { const b = i + 1; stone.quad(at(i, -h, h), at(i, h, h), at(b, h, h), at(b, -h, h)); stone.quad(at(i, h, -h), at(i, -h, -h), at(b, -h, -h), at(b, h, -h)); stone.quad(at(i, h, h), at(i, h, -h), at(b, h, -h), at(b, h, h)); stone.quad(at(b, -h, h), at(b, -h, -h), at(i, -h, -h), at(i, -h, h)) } }
  /** A carved band: a flat bead with bosses. */
  const carved = (F: Face, u0: number, u1: number, z0: number, z1: number, d: number, n: number) => { if (detail || n > 5) block(stone, F, u0, u1, z0, z1, 0, d, 'b'); if (detail) for (let i = 0; i < n; i++) plate(stone, F, round(u0 + ((i + 0.5) * (u1 - u0)) / n, (z0 + z1) / 2, Math.min((z1 - z0) * 0.4, ((u1 - u0) / n) * 0.44), 5), d, d + 0.07) }

  // ======================================================================
  // 1. Carrer del Conquistador. u runs to the right (downhill) from the axis of the portal.
  const A: P2 = [26.05, 3.4], B: P2 = [-18.52, 3.0], AX = 22.05, UL = -AX, UR = 44.57 - AX
  { const base = on(A, B), F: Face = (u, z, d) => base(u + AX, z + LOW, d), PIL = [3.7, 9.9, 16.1], BAY = [6.8, 13.0, 19.2], D = 0.24
    const holes: UZ[][] = [], cut = (o: UZ[], p: Part, d = D) => { holes.push(o); jambs(stone, F, o, 0, -d); sheet(p, F, o, [], -d) }
    for (const s of S) BAY.forEach((b, i) => {
      const u = s * b
      // ground floor: three lights between two small columns, a carved panel under them
      for (const k of [-1, 0, 1]) { const c = u + k * 1.15; cut(box(c, 0.92, 4.65, 6.4), glass); if (detail) { bar(wood, F, box(c, 0.84, 4.69, 6.36), 0.08, -D, -D + 0.07, true); bar(wood, F, [[c - 0.4, 5.85], [c + 0.4, 5.85]], 0.08, -D, -D + 0.07) } }
      if (detail) { for (const k of S) { const q = u + k * 0.575; plate(stone, F, [[q - 0.11, 5.78], [q + 0.11, 5.78], [q + 0.2, 6.05], [q - 0.2, 6.05]], 0, 0.09) }
         for (let k = 0; k < 3; k++) plate(stone, F, round(u - 1.15 + k * 1.15, 4.24, 0.2, 6), 0, 0.08)
        for (const [a, b2, z] of [[-1.15, 1.15, 7.2], [-1.95, -1.15, 6.85], [1.15, 1.95, 6.85]]) block(stone, F, u + a, u + b2, z, z + 0.12, 0, 0.12, 'b') }
      if (detail) block(stone, F, u - 1.75, u + 1.75, 4.52, 4.63, 0, 0.13, 'b')
      // main floor: one tall window under a stepped hood; the middle bay has a stone balcony
      const door = i === 1, z0 = door ? 8.15 : 8.95; cut(box(u, 1.36, z0, 11.5), wood); shutters(F, u, 1.36, z0, 11.5, -D)
      carved(F, u - 0.68, u + 0.68, 11.52, 11.95, 0.08, 3); if (detail) for (const t of S) plate(stone, F, round(u + t * 0.84, 11.42, 0.13, 8), 0, 0.16)
      for (const [a, b2, z] of [[-1.0, 1.0, 12.62], [-1.42, -1.0, 12.22], [1.0, 1.42, 12.22]]) if (detail) block(stone, F, u + a, u + b2, z, z + 0.13, 0, 0.13, 'b')
      if (detail) for (const t of S) block(stone, F, u + t * 1.38 - 0.05, u + t * 1.38 + 0.05, door ? 9.1 : 8.1, 12.22, 0, 0.05, 'bt')
      if (!door) { block(stone, F, u - 0.95, u + 0.95, 8.8, 8.93, 0, 0.17, 'b'); carved(F, u - 0.86, u + 0.86, 8.2, 8.72, 0.07, 3) }
      else balcony(u, 1.75, 1.05, 8.12, 2)
      // top floor: three windows in a row, one sill
      for (const k of [-1, 0, 1]) { const c = u + k * 1.2; cut(box(c, 0.96, 14.5, 16.85), wood); shutters(F, c, 0.96, 14.5, 16.85, -D) }
      block(stone, F, u - 1.82, u + 1.82, 14.35, 14.48, 0, 0.14, 'b'); if (detail) for (const k of S) block(stone, F, u + k * 0.6 - 0.11, u + k * 0.6 + 0.11, 16.3, 16.55, 0, 0.06, 'b')
      // bracketed cornice with its cresting, up to the party walls and no further
      const [a, b2] = s > 0 ? [PIL[i] + (i ? 0.42 : 0.55), i < 2 ? PIL[i + 1] - 0.42 : UR] : [i < 2 ? -PIL[i + 1] + 0.42 : UL, -PIL[i] - (i ? 0.42 : 0.55)]; cornice(a, b2)
    })
    function cornice(a: number, b: number) {
      course(stone, F, a, b, detail ? [[0, 18.1], [0.08, 18.14], [0.08, 18.3], [0, 18.34]] : [[0, 18.1], [0.08, 18.2], [0, 18.3]], true)
      course(stone, F, a, b, detail ? [[0, 18.72], [0.52, 18.74], [0.56, 18.88], [0.72, 19.0], [0.74, 19.12], [-0.5, 19.16]] : [[0, 18.72], [0.55, 18.78], [0.74, 19.12], [-0.5, 19.16]], true)
      const n = detail ? Math.round((b - a) / 0.8) : 0; for (let i = 0; i < n; i++) { const c = a + ((i + 0.5) * (b - a)) / n; console_(stone, F, c - 0.13, c + 0.13, detail ? [[0, 18.34], [0.16, 18.36], [0.22, 18.5], [0.42, 18.56], [0.46, 18.76], [0, 18.76]] : [[0, 18.36], [0.44, 18.55], [0.44, 18.78], [0, 18.78]]) }
      cresting(F, a + 0.05, b - 0.05, 19.14, 0.5)
    }
    /** A stone balcony: slab, posts with domes, carved panels, brackets under it. */
    function balcony(u: number, hw: number, d: number, z: number, n: number) {
      course(stone, F, u - hw, u + hw, detail ? [[0, z - 0.6], [d - 0.22, z - 0.42], [d - 0.16, z - 0.22], [d, z - 0.16], [d, z], [0, z]] : [[0, z - 0.6], [d - 0.2, z - 0.4], [d, z - 0.16], [d, z], [0, z]], true)
      const a = d - 0.34, b = d - 0.08, top = z + 0.92
      const solid = (u0: number, u1: number, z0: number, z1: number, d0: number, d1: number) => { block(stone, F, u0, u1, z0, z1, d0, d1); stone.quad(F(u1, z0, d0), F(u0, z0, d0), F(u0, z1, d0), F(u1, z1, d0)) }
      for (const t of S) { solid(u + t * (hw - 0.28) - 0.22, u + t * (hw - 0.28) + 0.22, z, top + 0.04, a - 0.06, b + 0.05); knob(F, u + t * (hw - 0.28), top + 0.04, d - 0.2, 0.2, 0.26)
        const x = u + t * (hw - 0.2); solid(x - 0.09, x + 0.09, z, top, 0, a - 0.06) }
      const i0 = u - hw + 0.5, i1 = u + hw - 0.5; solid(i0, i1, top - 0.14, top, a, b); solid(i0, i1, z, z + 0.12, a, b)
      if (!detail) { solid(i0, i1, z + 0.12, top - 0.14, a + 0.05, b - 0.06); return }
      const w = (i1 - i0) / n
      for (let k = 0; k < n; k++) { const c = i0 + (k + 0.5) * w; if (k) solid(i0 + k * w - 0.06, i0 + k * w + 0.06, z + 0.12, top - 0.14, a + 0.02, b - 0.02)
        const m = (a + b) / 2, r = 0.2, y = z + 0.45, H = Math.floor((w - 0.3) / 0.42); for (let j = 0; j < H; j++) { const x = c + (j - (H - 1) / 2) * 0.42; hoop(F, x, y, r * 0.95, 0.29, m, 6, 0.09); rod(stone, [F(x - 0.21, z + 0.12, m), F(x + 0.21, top - 0.14, m)], 0.07) }
        solid(c - 0.13, c + 0.13, y - 0.17, y + 0.17, m - 0.07, m + 0.1); block(iron, F, c - 0.1, c + 0.1, y - 0.14, y + 0.14, m + 0.1, m + 0.17, 'b') }
    }
    for (const s of S) { const u = s * BAY[1]; if (detail) { for (const t of S) console_(stone, F, u + t * 1.1 - 0.2, u + t * 1.1 + 0.2, [[0, 6.72], [0.12, 6.74], [0.3, 7.0], [0.62, 7.2], [0.8, 7.5], [0.8, 7.72], [0, 7.56]]) } else console_(stone, F, u - 0.8, u + 0.8, [[0, 6.8], [0.75, 7.45], [0.75, 7.7], [0, 7.56]]) }

    // the pilasters: banded stone, a pair of small columns on a corbel high up, and pinnacles over the cornice
    for (const s of S) PIL.forEach((c, i) => {
      const u = s * c, w = 0.44, top = i ? 18.1 : 19.25
      block(stone, F, u - w, u + w, i ? 17.4 : 17.4, top, 0, 0.3, 'bt')
      if (detail) for (let k = 0; k < (i ? 2 : 6); k++) block(stone, F, u - w - 0.03, u + w + 0.03, 17.5 + k * 0.3, 17.68 + k * 0.3, 0.3, 0.36, 'b')
      if (detail) block(stone, F, u - w, u + w, 14.05, 14.4, 0, 0.4, 'b'); console_(stone, F, u - w + 0.08, u + w - 0.08, detail ? [[0, 13.3], [0.1, 13.32], [0.24, 13.55], [0.32, 14.05], [0, 14.05]] : [[0, 13.35], [0.36, 14.05], [0.36, 14.4], [0, 14.4]])
      if (detail) for (const t of S) shaft(stone, F, u + t * 0.22, 0.2, 0.115, 14.4, 17.4, 0.32); else block(stone, F, u - 0.28, u + 0.28, 14.4, 17.4, 0, 0.22, 'bt')
      if (i) { block(stone, F, u - w - 0.02, u + w + 0.02, 18.1, 19.3, -0.4, 0.8, ''); knob(F, u, 19.3, 0.42, 0.26, 0.85) }
    })
    // string course, broken by the portal, and the joints of the ground floor
    for (const [a, b] of [[UL, -3.75], [3.75, UR]]) { let x = a; for (const m of [...(a < 0 ? [-13.0] : [13.0])]) { course(stone, F, x, m - 1.75, [[0, 7.55], [0.1, 7.62], [0.16, 7.9], [0.22, 8.02], [0, 8.06]], true); x = m + 1.75 } course(stone, F, x, b, [[0, 7.55], [0.1, 7.62], [0.16, 7.9], [0.22, 8.02], [0, 8.06]], true) }
    if (detail) for (let k = 0; k < 6; k++) { const z = 1.6 + k * 1.05; let x = UL; for (const [a, b] of [...[...BAY].reverse().map((v) => [-v - 1.98, -v + 1.98]), [-3.72, 3.72], ...BAY.map((v) => [v - 1.98, v + 1.98]), [UR, UR]]) { if (z < 3.85 && Math.abs(a + b) > 0.1 && a !== UR) continue; if (a - x > 0.1) block(stone, F, x, a, z, z + 0.05, 0, 0.035, 'b'); x = b } }

    // ---- the middle bay under the round gable
    const arc = (r: number, rise: number, n: number) => segment(0, 3.3 + r, 20.6, rise + r, 0, 1, n), N = detail ? 16 : 7
    for (const k of [-1, 0, 1]) { const c = k * 1.25
      shutters(F, c, 0.96, 8.05, 11.0, -0.42); if (detail) bar(wood, F, [[c - 0.48, 11.05], [c + 0.48, 11.05]], 0.14, -0.42, -0.32); carved(F, c - 0.48, c + 0.48, 11.95, 12.38, 0.08, 3)
      cut(box(c, 0.94, 14.45, 17.15), wood); shutters(F, c, 0.94, 14.45, 17.15, -D); if (detail) block(stone, F, c - 0.52, c + 0.52, 14.3, 14.43, 0, 0.13, 'b')
      if (detail) { bar(stone, F, box(c, 0.86, 13.55, 14.2), 0.08, 0, 0.07, true); for (const t of S) plate(stone, F, round(c + t * 0.2, 14.03, 0.12, 6), 0, 0.08); for (const t of S) bar(stone, F, [[c - t * 0.4, 13.58], [c, 13.86], [c + t * 0.4, 13.58]].slice(0, 2) as UZ[], 0.06, 0, 0.06); if (k < 1) { console_(stone, F, c + 0.625 - 0.12, c + 0.625 + 0.12, [[0, 13.3], [0.14, 13.5], [0.18, 14.3], [0, 14.3]]) } } }
    // one wide opening, split by two marble columns below and by two piers above their capitals
    cut([[-1.73, 8.05], [1.73, 8.05], [1.73, 11.9], [0.77, 11.9], [0.77, 11.05], [0.48, 11.05], [0.48, 11.9], [-0.48, 11.9], [-0.48, 11.05], [-0.77, 11.05], [-0.77, 11.9], [-1.73, 11.9]], wood, 0.42)
    for (const s of S) { shaft(tile, F, s * 0.625, -0.2, 0.13, 8.05, 11.06, 0.5); block(stone, F, s * 2.12 - 0.09, s * 2.12 + 0.09, 8.1, 12.0, 0, 0.07, 'b')
      if (detail) { console_(stone, F, s * 2.42 - 0.17, s * 2.42 + 0.17, [[0, 16.3], [0.16, 16.55], [0.26, 17.0], [0.26, 17.7], [0, 17.7]]); block(stone, F, s * 2.42 - 0.23, s * 2.42 + 0.23, 17.7, 17.85, 0, 0.32, 'b') }
      // pilaster heads: cornice, pedestal, cornice, pinnacles
      const u = s * 3.7; for (const [z0, z1, w, d] of [[19.25, 19.62, 0.62, 0.62], [19.62, 20.68, 0.48, 0.42], [20.68, 21.05, 0.62, 0.62]]) { block(stone, F, u - w, u + w, z0, z1, -0.6, d, 'b'); stone.quad(F(u + w, z0, -0.6), F(u - w, z0, -0.6), F(u - w, z1, -0.6), F(u + w, z1, -0.6)) } for (const t of detail ? S : [0]) knob(F, u + t * 0.26, 21.05, 0.05, 0.25, 0.55) }
    // wall of the gable, its bracketed arch 0.75 m out, and the back of it over the roofs
    const inner = arc(0, 2.35, N), outer = arc(0.42, 2.35, N)
    { const o: UZ[] = [[3.3, 19.1], ...[...inner].reverse(), [-3.3, 19.1]]; sheet(stone, F, o, []); const K: Face = (u, z, d) => F(-u, z, -d - 0.5); sheet(stone, K, o.map(([u, z]) => [-u, z] as UZ).reverse(), []); 
      for (let i = 0; i < N; i++) { const [a, b, c, d] = [inner[i], inner[i + 1], outer[i + 1], outer[i]], q = (v: UZ, t: number) => F(v[0], v[1], t)
        stone.quad(q(a, 0.72), q(b, 0.72), q(c, 0.72), q(d, 0.72)); stone.quad(q(b, -0.5), q(a, -0.5), q(d, -0.5), q(c, -0.5)); stone.quad(q(d, 0.72), q(c, 0.72), q(c, -0.5), q(d, -0.5)); stone.quad(q(a, 0), q(b, 0), q(b, 0.72), q(a, 0.72)) }
      for (const [a, b, i] of [[0, 0.72, 0], [0, 0.72, N]]) { const A = inner[i], O = outer[i], q = [F(A[0], A[1], a), F(A[0], A[1], b), F(O[0], O[1], b), F(O[0], O[1], a)]; if (i) q.reverse(); stone.quad(q[0], q[1], q[2], q[3]) }
      const m = detail ? 13 : 0; const low = m ? arc(-0.16, 2.35, m) : []; for (let i = 1; i < m; i++) { const [u, z] = low[i]; block(stone, F, u - 0.13, u + 0.13, z - 0.24, z + 0.14, 0, 0.46, 't') }
      if (detail) { bar(stone, F, arc(-0.62, 2.35, N), 0.07, 0, 0.08); bar(stone, F, arc(-1.35, 2.35, N), 0.07, 0, 0.07) } }
    { // the arms: a crowned shield with towers, between scrolls of leaves
      const sh: UZ[] = [[-0.72, 18.15], [-0.4, 17.85], [0, 17.75], [0.4, 17.85], [0.72, 18.15], [0.78, 19.85], [-0.78, 19.85]]; plate(stone, F, sh, 0, 0.28)
      plate(stone, F, [[-0.8, 19.85], [0.8, 19.85], [1.0, 20.5], [0.5, 20.3], [0, 20.65], [-0.5, 20.3], [-1.0, 20.5]], 0, 0.34)
      if (detail) { for (let i = 0; i < 4; i++) block(stone, F, -0.62 + i * 0.36, -0.46 + i * 0.36, 18.1, 19.6, 0.28, 0.35, 'b'); for (const [u, z] of [[0.35, 19.2], [-0.35, 18.3]]) plate(stone, F, box(u, 0.44, z, z + 0.42), 0.28, 0.42)
        for (const s of S) for (const [u, z, r] of [[1.15, 20.0, 0.32], [1.6, 19.4, 0.36], [1.15, 18.95, 0.32], [1.75, 18.65, 0.34], [1.25, 18.2, 0.3], [1.95, 18.05, 0.26], [0.75, 17.62, 0.24]]) { bar(stone, F, round(s * u, z, r, 6).slice(0, 5), 0.13, 0, 0.2); plate(stone, F, round(s * u, z, r * 0.42, 6), 0, 0.24); bar(stone, F, [[s * (u - r), z - r * 0.8], [s * u, z - r * 1.05], [s * (u + r * 0.9), z - r * 0.4]], 0.1, 0, 0.14) } }
      else for (const s of S) plate(stone, F, [[s * 0.9, 17.7], [s * 2.0, 17.9], [s * 2.05, 18.9], [s * 1.55, 19.9], [s * 0.9, 20.3]], 0, 0.18)
      if (detail) { const word = 'CIRCULO MALLORQUIN', r0 = 2.93, zc = 20.6 + 2.35 - (3.3 * 3.3 + 2.35 * 2.35) / 4.7, R = (3.3 * 3.3 + 2.35 * 2.35) / 4.7 - 1.18, sp = 0.36 // follows the arch
        ;[...word].forEach((ch, i) => { const t = ((i - (word.length - 1) / 2) * sp) / R; void r0; for (const g of GLYPH[ch] ?? []) bar(stone, F, g.map(([x, y]) => { const a = (x - 0.5) * 0.24, b = R + y * 0.4; return [b * Math.sin(t) + a * Math.cos(t), zc + b * Math.cos(t) - a * Math.sin(t)] as UZ }), 0.055, 0, 0.07) }) } }

    // ---- the portal
    const FOOT = 1.05; { const o = box(0, 2.9, FOOT, 5.35); holes.push(o); jambs(stone, F, o, 0, -0.7); sheet(glass, F, o, [], -0.7)
      if (detail) { // the wrought gate
        const d0 = -0.7, d1 = -0.56, G = (q: UZ[], w = 0.07, c = false) => bar(iron, F, q, w, d0, d1, c); G(box(0, 2.82, FOOT + 0.03, 5.32), 0.1, true); G([[0, FOOT], [0, 4.2]], 0.12); for (const z of [3.5, 3.85, 4.25]) G([[-1.4, z], [1.4, z]], 0.08)
        for (let i = 0; i < 10; i++) { const u = -1.26 + i * 0.28; G([[u, FOOT + 0.1], [u, 3.5]], 0.045) } for (let i = 0; i < 10; i++) G([[-1.26 + i * 0.28, 3.54], [-1.26 + i * 0.28, 3.81]], 0.09)
        G(round(0, 4.76, 0.42, 12), 0.06, true); plate(iron, F, [[-0.14, 4.95], [0.14, 4.95], [0.14, 4.7], [0, 4.55], [-0.14, 4.7]], d0, d1 + 0.04); for (const s of S) { G(round(s * 0.7, 1.75, 0.5, 12), 0.05, true); G(round(s * 0.9, 4.76, 0.34, 8), 0.045, true); G([[s * 0.42, 4.76], [s * 1.4, 4.4]], 0.045); G([[s * 0.42, 4.76], [s * 1.4, 5.2]], 0.045) } }
      else { bar(iron, F, [[0, FOOT], [0, 5.35]], 0.14, -0.7, -0.55); bar(iron, F, [[-1.45, 3.7], [1.45, 3.7]], 0.3, -0.7, -0.55); for (const s of S) bar(iron, F, [[s * 0.75, FOOT], [s * 0.75, 3.7]], 0.12, -0.7, -0.58) } }
    block(stone, F, -3.7, 3.7, -LOW, FOOT, 0, 0.95, 'bu')
    carved(F, -1.62, 1.62, 5.42, 5.98, 0.16, 7); if (detail) for (const s of S) { plate(stone, F, round(s * 1.78, 5.5, 0.17, 8), 0, 0.22); shaft(stone, F, s * 1.72, 0.04, 0.17, FOOT, 4.75, 0.5); block(stone, F, s * 1.72 - 0.24, s * 1.72 + 0.24, 4.75, 5.3, 0, 0.22, 'b') }
    if (detail) { [...'PARLAMENT'].forEach((ch, i) => { for (const g of GLYPH[ch]) bar(iron, F, g.map(([x, y]) => [-1.72 + i * 0.4 + x * 0.27, 6.18 + y * 0.42] as UZ), 0.06, 0, 0.07) }); carved(F, -2.15, 2.15, 6.82, 7.12, 0.1, 9); for (const s of S) block(stone, F, s * 1.3 - 0.2, s * 1.3 + 0.2, 6.8, 7.4, 0.1, 0.36, 'b') }
    for (const s of S) { if (!detail) block(stone, F, s * 2.86 - 0.58, s * 2.86 + 0.58, FOOT, 1.35, 0, 0.88, 'b'); for (const x of [2.55, 3.17]) { if (detail) block(stone, F, s * x - 0.27, s * x + 0.27, FOOT, 1.35, 0, 0.88, 'b'); shaft(tile, F, s * x, 0.58, 0.185, 1.35, 6.2, 0.55); if (detail) { const q = F(s * x, 0, 0.58), g = (r: number, z: number) => gon(q[0], q[1], r, z + LOW, 8); stone.loft([g(0.24, 2.5), g(0.24, 2.9)]); stone.cap(g(0.24, 2.9), true); stone.cap(g(0.24, 2.5), false) } }
      const u = s * 2.86; if (detail) for (const t of S) console_(stone, F, u + t * 0.31 - 0.24, u + t * 0.31 + 0.24, [[0, 6.2], [0.78, 6.2], [0.84, 6.38], [0.92, 6.4], [0.96, 6.58], [1.04, 6.6], [1.08, 6.8], [1.12, 6.82], [1.12, 7.2], [0, 7.2]]); else console_(stone, F, u - 0.55, u + 0.55, [[0, 6.2], [0.8, 6.2], [1.1, 6.75], [1.1, 7.2], [0, 7.2]])
      block(stone, F, u - 0.72, u + 0.72, 7.2, 7.5, 0, 1.24, 'b'); if (detail) for (const t of [-0.3, 0, 0.3]) plate(stone, F, round(u + t, 7.0, 0.13, 5), 1.12, 1.18)
      if (detail) { const x = s * 4.0; for (const [z, r] of [[7.0, 0.25], [5.2, 0.25]]) { plate(iron, F, round(x, z, r, 10), 0, 0.07); rod(iron, [F(x, z, 0.05), F(x, z, 0.5)], 0.06) } for (const t of S) rod(iron, [F(x + t * 0.17, 5.1, 0.5), F(x + t * 0.17, 7.35, 0.5)], 0.045); for (const z of [5.15, 7.2]) rod(iron, [F(x - 0.24, z, 0.5), F(x + 0.24, z, 0.5)], 0.06); rod(iron, [0, 1, 2, 3, 4, 5, 6].map((k) => F(x + 0.15 * Math.cos((k * Math.PI) / 3), 6.2 + 0.2 * Math.sin((k * Math.PI) / 3), 0.5)), 0.035)
        const q = F(x, 0, 0.5), g = (r: number, z: number) => gon(q[0], q[1], r, z + LOW, 8); iron.loft([g(0.24, 4.78), g(0.2, 4.95), g(0.06, 5.15)]); iron.cap(g(0.24, 4.78), false) } }
    balcony(0, 3.58, 1.3, 8.05, 4)
    sheet(stone, F, [[UL, -LOW], [UR, -LOW], [UR, 19.1], [UL, 19.1]], holes)
    block(stone, F, UL, UR, 19.0, 19.16, -0.5, 0, 'b'); stone.quad(F(UR, 18.9, -0.5), F(UL, 18.9, -0.5), F(UL, 19.16, -0.5), F(UR, 19.16, -0.5)) // parapet over which the roof ends
  }

  // ======================================================================
  // 2. Carrer del Palau Reial. x runs to the right along the front, z from its pavement.
  const W: P2 = [-18.36, -27.86], E: P2 = [26.2, -27.32], P = 3.63, X = (k: number) => -10.1 + P * k, X0 = W[0], X1 = 26.2
  { const base = on(W, E), F: Face = (x, z, d) => base(x - W[0], z + UPPER, d), BACK = detail ? 3.2 : 0.6, FL = 0.86, CE = 6.75, SP = 5.1, R = 1.32, T = 0.6, n = detail ? 10 : 5
    // arcade: orange front, inner face, soffits; pale archivolts, imposts and stone feet
    const bays = Array.from({ length: 12 }, (_, i) => X(i - 1.5)), piers = Array.from({ length: 13 }, (_, i) => X(i - 2))
    const o = bays.map((c) => opening(c, R, 0, SP, R, n)), all = (d: number, G: Face, m: 1 | -1) => sheet(render, G, m > 0 ? [[X0, 0], [X1, 0], [X1, 6.94], [X0, 6.94]] : [[-X1 + 0.08, FL], [-X0 - 0.08, FL], [-X0 - 0.08, CE], [-X1 + 0.08, CE]], o.map((h) => (m > 0 ? h : h.map(([u, z]) => [-u, Math.max(z, FL)] as UZ).reverse())), d)
    all(0, F, 1); if (detail) all(0, (u, z, d) => F(-u, z, -d - T), -1); for (const h of o) h.forEach((q, i) => { const r = h[(i + 1) % h.length]; if (q[1] === 0 && r[1] === 0) return; render.quad(F(r[0], r[1], 0), F(q[0], q[1], 0), F(q[0], q[1], -T), F(r[0], r[1], -T)) })
    for (const c of bays) { bar(stone, F, arch(c, R + 0.13, SP, R + 0.13, n), 0.14, 0, 0.07, false, detail)
      for (const [z0, z1, d] of detail ? [[0, 0.43, 0.12], [0.43, FL, -0.22]] : [[0, FL, -0.1]]) { stone.quad(F(c - R, z0, d), F(c + R, z0, d), F(c + R, z1, d), F(c - R, z1, d)); const e = d > 0 ? -0.22 : -T; stone.quad(F(c - R, z1, d), F(c + R, z1, d), F(c + R, z1, e), F(c - R, z1, e)); if (d > 0) for (const s of S) { const q: V3[] = [F(c + s * R, 0, 0), F(c + s * R, 0, d), F(c + s * R, z1, d), F(c + s * R, z1, 0)]; if (s > 0) stone.quad(q[1], q[0], q[3], q[2]); else stone.quad(q[0], q[1], q[2], q[3]) } } }
    piers.forEach((x) => { const a = Math.max(X0, x - 0.495), b = Math.min(X1, x + 0.495), wrap = (z0: number, z1: number, g: number, p: Part) => { const l = a > X0 ? a - g : a, r = b < X1 ? b + g : b; block(p, F, l, r, z0, z1, -T - g, g, z0 === 0 ? 'bu' : 'b'); p.quad(F(r, z0, -T - g), F(l, z0, -T - g), F(l, z1, -T - g), F(r, z1, -T - g)) }
      if (detail) wrap(0, 1.56, 0.07, stone); else block(stone, F, Math.max(X0, a - 0.07), Math.min(X1, b + 0.07), 0, 1.56, -T, 0.07, 'b'); if (detail) wrap(0, 0.42, 0.13, stone); if (detail) { wrap(4.69, 4.92, 0.07, stone); wrap(4.92, SP, 0.15, stone) } else block(stone, F, Math.max(X0, a - 0.14), Math.min(X1, b + 0.14), 4.69, SP, -T, 0.14, 't')
      if (detail) for (let k = 0; k < 3; k++) block(render, F, a, b, 2.3 + k * 0.78, 2.35 + k * 0.78, 0, 0.04, 'blr') })
    block(stone, F, X0, X1, -UPPER, 0, -0.62, 0.16, 'b') // foundation, inside the hill
    // the porch behind: floor, back wall with doors, beams
    const f = (x: number, z: number, d: number) => F(x, z, d); if (detail) { stone.quad(f(X0, FL, -T), f(X1, FL, -T), f(X1, FL, -BACK), f(X0, FL, -BACK)); stone.quad(f(X0, CE, -BACK), f(X1, CE, -BACK), f(X1, CE, -T), f(X0, CE, -T)); { const a = X0 + 0.08, b = X1 - 0.08; render.quad(f(a, FL, -T), f(a, FL, -BACK), f(a, CE, -BACK), f(a, CE, -T)); render.quad(f(b, FL, -BACK), f(b, FL, -T), f(b, CE, -T), f(b, CE, -BACK)); stone.quad(f(X1, FL - 0.1, -T), f(X0, FL - 0.1, -T), f(X0, FL - 0.1, -BACK), f(X1, FL - 0.1, -BACK)) } }
    { const h: UZ[][] = [], K: Face = (u, z, d) => F(u, z, d - BACK); bays.forEach((c, i) => { if (i < 2 || i > 6) return; /* the five arches in the photo */ const big = i === 3, q = box(c + (big ? 0 : 0.15), big ? 2.0 : 1.5, big ? FL : 1.05, 4.7); h.push(q); jambs(stone, K, q, 0, -0.15); sheet(wood, K, q, [], -0.15); if (big && detail) bar(stone, K, [[c - 1.14, FL], [c - 1.14, 4.84], [c + 1.14, 4.84], [c + 1.14, FL]], 0.28, 0, 0.1); if (detail) shutters(K, c + (big ? 0 : 0.15), big ? 2.0 : 1.5, big ? FL : 1.05, 4.7, -0.15) })
      sheet(render, K, [[X0, FL], [X1, FL], [X1, CE], [X0, CE]], h); if (detail) block(stone, K, X0, X1, FL, FL + 0.16, 0, 0.05, 'b')
      if (detail) for (let i = 0; i < 42; i++) { const x = X0 + 0.4 + i * 1.06; if (x < X1 - 0.2) block(stone, F, x - 0.1, x + 0.1, CE - 0.24, CE, -BACK, -T, 'bt') } }

    // upper floor: closed walls with mouldings and small round holes, two window bays, the tower at the left end
    const TOW = 16.6, PAR = 13.95, holes: UZ[][] = [], cut = (q: UZ[], p: Part, d = 0.22) => { holes.push(q); jambs(stone, F, q, 0, -d); sheet(p, F, q, [], -d) }
    course(stone, F, X0, X1, detail ? [[0, 6.92], [0.1, 6.94], [0.14, 7.06], [0.1, 7.12], [0, 7.4]] : [[0, 6.92], [0.13, 7.0], [0, 7.3]], true)
    const quiet = (a: number, b: number, eyes: boolean, crest = true) => { // one closed length of wall
      for (const [z, h, d] of detail ? [[8.0, 0.13, 0.1], [11.2, 0.16, 0.12], [12.0, 0.13, 0.1]] : [[11.2, 0.18, 0.12]]) course(stone, F, a, b, [[0, z - 0.04], [d, z], [d, z + h], [0, z + h + 0.05]], true)
      course(stone, F, a, b, detail ? [[0, 12.86], [0.12, 12.92], [0.2, 13.1], [0.32, 13.16], [0.32, 13.26], [0, 13.34]] : [[0, 12.88], [0.32, 13.14], [0.32, 13.26], [0, 13.34]], true); if (crest) { block(stone, F, a, b, 13.85, PAR, -0.32, 0.08, 'b'); cresting(F, a + 0.1, b - 0.1, PAR, 0.02) }
      if (!detail) return
      for (let i = 0; i < 5; i++) block(stone, F, a, b, 8.6 + i * 0.5, 8.65 + i * 0.5, 0, 0.03, 'blr')
      const m = (a + b) / 2; if (eyes) for (const t of [-1.8, 0, 1.8]) { cut(round(m + t, 12.5, 0.15, 8), glass, 0.2); bar(stone, F, round(m + t, 12.5, 0.21, 8), 0.09, 0, 0.07, true) } for (let i = 0; i < 7; i++) if (eyes) plate(stone, F, [[m - 2.8 + i * 0.93 - 0.12, 11.68], [m - 2.8 + i * 0.93, 11.58], [m - 2.8 + i * 0.93 + 0.12, 11.68], [m - 2.8 + i * 0.93, 11.8]], 0, 0.07)
    }
    const bay = (k: number) => { const c = X(k + 0.5), l = X(k), r = X(k + 1)
      for (const x of [l, r]) { block(stone, F, x - 0.27, x + 0.27, 7.1, 14.55, 0, 0.36, 'bt'); if (detail) { block(stone, F, x - 0.35, x + 0.35, 7.1, 7.55, 0, 0.46, 'b'); block(stone, F, x - 0.35, x + 0.35, 13.0, 13.3, 0, 0.46, 'b') } block(stone, F, x - 0.42, x + 0.42, 6.86, 7.1, 0, 0.56, 'b'); console_(stone, F, x - 0.33, x + 0.33, detail ? [[0, 6.12], [0.12, 6.14], [0.24, 6.4], [0.4, 6.6], [0.46, 6.86], [0, 6.86]] : [[0, 6.15], [0.44, 6.7], [0.44, 6.86], [0, 6.86]])
        if (detail) for (const s of S) plate(stone, F, round(x + s * 0.2, 6.66, 0.15, 7), 0.38, 0.5); knob(F, x, 15.08, 0.12, 0.25, 0.75) }
      for (const s of S) { const u = c + s * 0.72; cut(box(u, 1.12, 8.05, 9.9), wood); cut(box(u, 1.12, 9.98, 10.8), glass); shutters(F, u, 1.12, 8.05, 9.9, -0.22); if (detail) { bar(wood, F, box(u, 1.04, 10.02, 10.76), 0.08, -0.22, -0.15, true); bar(wood, F, [[u, 10.05], [u, 10.75]], 0.06, -0.22, -0.16) } carved(F, u - 0.5, u + 0.5, 10.85, 11.2, 0.07, 4); carved(F, u - 0.56, u + 0.56, 7.42, 7.8, 0.06, 3) }
      block(stone, F, c - 1.42, c + 1.42, 7.86, 8.0, 0, 0.17, 'b'); if (detail) { bar(stone, F, box(c, 2.3, 11.92, 12.72), 0.1, 0, 0.08, true); for (const t of [-0.74, 0, 0.74]) { bar(stone, F, round(c + t, 12.32, 0.29, 10), 0.08, 0, 0.1, true); plate(stone, F, round(c + t, 12.32, 0.12, 6), 0, 0.1) } bar(stone, F, box(c, P - 0.75, 13.45, 14.45), 0.08, 0, 0.07, true) } else for (const t of [-0.74, 0, 0.74]) plate(stone, F, round(c + t, 12.32, 0.3, 5), 0, 0.08)
      course(stone, F, l + 0.27, r - 0.27, [[0, 12.98], [0.14, 13.1], [0.14, 13.22], [0, 13.28]]); block(stone, F, l - 0.27, r + 0.27, 13.1, 14.6, -1.2, 0, 'bt'); stone.quad(F(r + 0.27, 13.1, -1.2), F(l - 0.27, 13.1, -1.2), F(l - 0.27, 14.6, -1.2), F(r + 0.27, 14.6, -1.2))
      block(stone, F, l - 0.45, r + 0.45, 14.55, 15.08, -1.3, 0.5, 'b'); stone.quad(F(r + 0.45, 14.55, -1.3), F(l - 0.45, 14.55, -1.3), F(l - 0.45, 15.08, -1.3), F(r + 0.45, 15.08, -1.3)); cresting(F, l + 0.35, r - 0.35, 15.07, 0.2)
      return [box(c, P + 0.54, 13.8, 14.6)] }
    quiet(X(0) + 0.3, X(2) - 0.27, true); bay(2); quiet(X(3) + 0.27, X(5) - 0.27, true); bay(5); quiet(X(6) + 0.27, X(8), false); quiet(X(8), X1, false, false)
    { // the tower: the pair of windows and the corner columns that the photo shows, nothing on the rest
      const x = X(0) - 0.05; block(stone, F, x - 0.42, x + 0.35, 11.15, 11.5, 0, 0.44, 'b'); console_(stone, F, x - 0.34, x + 0.27, [[0, 10.45], [0.14, 10.5], [0.34, 11.15], [0, 11.15]]); if (detail) for (const t of S) shaft(stone, F, x - 0.03 + t * 0.2, 0.22, 0.12, 11.5, 14.4, 0.36); else block(stone, F, x - 0.35, x + 0.28, 11.5, 14.4, 0, 0.26, 'bt'); block(stone, F, x - 0.42, x + 0.35, 14.4, 15.9, 0, 0.36, 'b'); block(stone, F, x - 0.36, x + 0.3, 7.1, 10.4, 0, 0.12, 'b')
      for (const s of S) { cut(box(-11.62 + s * 0.52, 0.84, 12.75, 14.4), wood); shutters(F, -11.62 + s * 0.52, 0.84, 12.75, 14.4, -0.22); carved(F, -11.62 + s * 0.52 - 0.42, -11.62 + s * 0.52 + 0.42, 14.45, 14.75, 0.07, 4); carved(F, -11.62 + s * 0.52 - 0.42, -11.62 + s * 0.52 + 0.42, 12.15, 12.5, 0.06, 3) } block(stone, F, -12.65, -10.6, 12.58, 12.72, 0, 0.14, 'b'); if (detail) plate(stone, F, [[-11.7, 13.95], [-11.54, 13.95], [-11.47, 14.2], [-11.77, 14.2]], 0, 0.08)
      for (const z of [8.0, 11.2]) course(stone, F, X0, X(0) - 0.47, [[0, z - 0.04], [0.1, z], [0.1, z + 0.14], [0, z + 0.2]], true)
      course(stone, F, X0, X(0) + 0.3, detail ? [[0, 15.85], [0.2, 15.95], [0.26, 16.2], [0.5, 16.36], [0.5, TOW], [0, TOW]] : [[0, 15.85], [0.5, 16.36], [0.5, TOW], [0, TOW]], true); cresting(F, X0 + 0.1, X(0) + 0.2, TOW - 0.02, 0.3) }
    course(stone, F, X(8), X1, [[0, 16.1], [0.3, 16.35], [0.3, TOW], [0, TOW]], true)
    // the wall stands higher at the tower and at the east end
    sheet(stone, F, [[X0, 6.94], [X1, 6.94], [X1, TOW], [X(8), TOW], [X(8), 13.9], [X(6) + 0.27, 13.9], [X(6) + 0.27, 14.6], [X(5) - 0.27, 14.6], [X(5) - 0.27, 13.9], [X(3) + 0.27, 13.9], [X(3) + 0.27, 14.6], [X(2) - 0.27, 14.6], [X(2) - 0.27, 13.9], [X(0) + 0.3, 13.9], [X(0) + 0.3, TOW], [X0, TOW]], holes)
  }

  // ======================================================================
  // 3. Side walls and roofs, read off the aerial: party walls stay plain
  { const U = UPPER, T1 = U + 16.6, R0 = 19.96, RID = 22.4, xw = (y: number) => -18.36 - ((y + 27.86) * 0.16) / 30.86, xe = (y: number) => 26.2 - ((y + 27.32) * 0.15) / 30.72
    const front = (_x: number, y: number) => R0 + (2.7 - y) * 0.2, yA = -10.2, HALL = U + 13.3
    const w = (y: number): P2 => [xw(y), y], e = (y: number): P2 => [xe(y), y]
    wall(stone, w(3.0), w(yA), 0, front); wall(stone, w(yA), w(-23.0), 0, front(0, yA)); wall(stone, w(-23.0), W, 0, T1); wall(stone, E, e(-10.2), 0, T1); wall(stone, e(yA), e(3.4), 0, front)
    const top: P2[] = [w(3.0), w(yA), e(yA), e(3.4)]; floor(tile, top, front) // the front range, one slope up from the street
    const hi = front(0, yA), hall = (_x: number, y: number) => hi + ((HALL - hi) * (yA - y)) / (23.0 + yA); void RID
    floor(tile, [w(yA), w(-23.0), [X(0) + 0.3, -23.0], [X(8), -23.0], [X(8), yA]], hall) // the hall, falling to the south
    const strip = U + 13.2, yf = (x: number) => -27.86 + ((x - W[0]) * 0.54) / 44.56 + 0.32
    floor(tile, [[X(0) + 0.3, yf(X(0))], [X(8), yf(X(8))], [X(8), -23.0], [X(0) + 0.3, -23.0]], (_x, y) => strip + ((y + 27.5) * (HALL - strip)) / 4.5)
    // inner faces of the parapet over the strip
    const seg = (a: number, b: number, z: number) => stone.quad([b, yf(b), strip - 0.1], [a, yf(a), strip - 0.1], [a, yf(a), z], [b, yf(b), z]); seg(X(0) + 0.3, X(8), U + 13.95)
    // tower and the higher east part
    const cap = (r: P2[], z: number, skip: number[]) => mass(stone, r, z - 4.5, z, tile, skip); const y0 = (x: number) => yf(x) - 0.32
    cap([W, [X(0) + 0.3, y0(X(0) + 0.3)], [X(0) + 0.3, -23.0], w(-23.0)], T1, [0, 3]); cap([[X(8), y0(X(8))], E, e(yA), [13.85, yA], [13.85, -22.9], [X(8), -22.9]], T1, [0, 1])
    cap([[-7.3, -11.1], [0.65, -11.1], [0.65, -7.1], [-7.3, -7.1]], 24.0, [])
    { const q: P2[] = [[14.2, -8.8], [19.6, -8.8], [19.6, -3.8], [14.2, -3.8]], z = 22.6; mass(stone, q, 20.5, z, null); const i = 0.12, m: V3 = [16.9, -6.3, z + 0.9]; q.forEach((a, k) => { const b = q[(k + 1) % 4]; glass.tri([a[0], a[1], z], [b[0], b[1], z], m) }); if (detail) q.forEach((a) => rod(iron, [[a[0], a[1], z + i * 0.4], [m[0], m[1], m[2] + 0.05]], 0.12)) }
    if (detail) for (const x of [1.6, 3.2, 10.7, 12.3, 19.8, 21.4]) { const y = 0.2, z = front(0, y); mass(stone, [[x - 0.6, y - 0.8], [x + 0.6, y - 0.8], [x + 0.6, y + 0.8], [x - 0.6, y + 0.8]], z - 0.3, (_a, b) => front(0, b) + 0.16, null); floor(glass, [[x - 0.6, y - 0.8], [x + 0.6, y - 0.8], [x + 0.6, y + 0.8], [x - 0.6, y + 0.8]], (_a, b) => front(0, b) + 0.16) }
  }
  settle([stone, render, tile, wood, iron, glass], [3.8, -12], 0)
  return { stone, render, tile, wood, iron, glass }
}

/** Both fronts are floodlit: the lamps stand on the balcony over the portal and on the piers of the arcade. */
const lit = (k: number) => (p: V3, n: V3) => (p[1] > 14.4 && n[1] > -0.5 ? k * (p[2] > 7 ? 1 : 0.7) : p[1] < -14.6 && n[1] < 0.5 && p[2] > 12.5 ? k * 0.8 : 0)

if (import.meta.main) {
  const close = !process.argv.includes('--fast')
  for (const detail of [false, true]) {
    const p = build(detail)
    write('mallorca-parlament', `mallorca-parlament${detail ? '.detail' : ''}.glb`, [
      { part: p.stone, material: { ...MARES, floodlight: lit(0.85) } }, { part: p.render, material: { ...finish('orange-arcade', 0xdd9c68), floodlight: lit(0.6) } }, { part: p.tile, material: finish('tile', 0xc0a288) },
      { part: p.wood, material: finish('dark-shutter', 0x7a5148) }, { part: p.iron, material: finish('wrought-iron', 0x54524e) }, { part: p.glass, material: PALETTE.window },
    ], detail ? 39500 : 7950, detail ? 1495000 : 248000, close)
  }
}
