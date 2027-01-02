/**
 * Opernhaus Leipzig, Augustusplatz 12: opera house, 1956-1960, Kunz Nierade with Kurt Hemmerling (theatre engineering).
 * Original procedural geometry, CC0-1.0.
 *
 *   bun generators/leipzig-oper.ts   writes models/leipzig-oper.glb and .detail.glb
 *   (DRAFT=1 skips the closing step, ONLY=low|detail writes one file)
 *
 * SOURCES
 *   OSM way/18920139 and its parts (ODbL): outline, position, turn. DL-DE-BY-2.0 GeoSN DOM1, DGM1, LoD2, DOP20 (geodaten.sachsen.de): heights, roofs, ground.
 *   de.wikipedia.org/wiki/Opernhaus_(Leipzig): Kunz Nierade and Kurt Hemmerling, 1956-1960, Pirna sandstone, gold-anodised aluminium columns and window frames,
 *   doves of peace at the corners of the attic, 350 m of roof railing (348 m here).
 *   Photos (Wikimedia Commons):
 *   p1: "Opernhaus Leipzig (frontal).jpg", Herr Commonsense, CC BY-SA 4.0: straight front at night: every height measured, the lit loggia
 *      https://commons.wikimedia.org/wiki/File:Opernhaus_Leipzig_%28frontal%29.jpg
 *   p2: "Opera in Leipzig (3).jpg", Krzysztof Golik, CC BY-SA 4.0: straight front by day: rows and bays
 *      https://commons.wikimedia.org/wiki/File:Opera_in_Leipzig_%283%29.jpg
 *   p3: "Opera in Leipzig (1).jpg", Krzysztof Golik, CC BY-SA 4.0: from the south-east: stage house, lantern
 *      https://commons.wikimedia.org/wiki/File:Opera_in_Leipzig_%281%29.jpg
 *   p4: "Leipzig 0100 68.jpg", FrDr, CC BY-SA 4.0: from the south-west, daylight: colours
 *      https://commons.wikimedia.org/wiki/File:Leipzig_0100_68.jpg
 *   p5: "Leipzig Opera - Front Doors.jpg", Illustratedjc, CC BY-SA 4.0: loggia columns, lanterns, doors: gold-anodised aluminium
 *      https://commons.wikimedia.org/wiki/File:Leipzig_Opera_-_Front_Doors.jpg
 *   p6: "Leipzig Universität lub 2025-03-22 img10 Aussicht.jpg", Lukas Beck, CC BY 4.0: from above, south-west: roofs, stage house
 *      https://commons.wikimedia.org/wiki/File:Leipzig_Universit%C3%A4t_lub_2025-03-22_img10_Aussicht.jpg
 *   p7: "Leipzig Opernhaus Seitenansicht.jpg", Andreas Praefcke, CC BY 3.0: west side: the office bays, relief panels
 *      https://commons.wikimedia.org/wiki/File:Leipzig_Opernhaus_Seitenansicht.jpg
 *   p8: "Opéra Leipzig - Leipzig (DED5) - 2025-11-24 - 4.jpg", Chabe01, CC BY-SA 4.0: west side in 2025
 *      https://commons.wikimedia.org/wiki/File:Op%C3%A9ra_Leipzig_-_Leipzig_%28DED5%29_-_2025-11-24_-_4.jpg
 *   p9: "Leipzig - Georgiring + Opernhaus 02 ies.jpg", Frank Vincentz, CC BY-SA 3.0: east side: doors and bays
 *      https://commons.wikimedia.org/wiki/File:Leipzig_-_Georgiring_%2B_Opernhaus_02_ies.jpg
 *   p10: "Leipzig - Georgiring - Opernhaus 01 ies.jpg", Frank Vincentz, CC BY-SA 3.0: east side towards the station
 *      https://commons.wikimedia.org/wiki/File:Leipzig_-_Georgiring_-_Opernhaus_01_ies.jpg
 *   p11: "Schwanenteich in Leipzig.jpg", Krzysztof Golik, CC BY-SA 4.0: rear across the pond
 *      https://commons.wikimedia.org/wiki/File:Schwanenteich_in_Leipzig.jpg
 *   p12: "Leipzig - Goethestraße - Park am Schwanenteich + Opernhaus 01 ies.jpg", Frank Vincentz, CC BY-SA 3.0: rear: podium, curved stair (wings under scaffold)
 *      https://commons.wikimedia.org/wiki/File:Leipzig_-_Goethestra%C3%9Fe_-_Park_am_Schwanenteich_%2B_Opernhaus_01_ies.jpg
 *   p13: "Leipzig - Goethestraße - Park am Schwanenteich + Opernhaus 03 ies.jpg", Frank Vincentz, CC BY-SA 3.0: rear: stair and podium close
 *      https://commons.wikimedia.org/wiki/File:Leipzig_-_Goethestra%C3%9Fe_-_Park_am_Schwanenteich_%2B_Opernhaus_03_ies.jpg
 *   p14: "Leipzig-Park-am-Schwanenteich-Südseite-DJI 0167-360x180G-PanoS-29-10-2025.jpg", Joachim Köhler, CC BY-SA 4.0: panorama of the rear
 *      https://commons.wikimedia.org/wiki/File:Leipzig-Park-am-Schwanenteich-S%C3%BCdseite-DJI_0167-360x180G-PanoS-29-10-2025.jpg
 *   p15: "Blick vom Hauptpostamt Leipzig auf den Augustusplatz 04.jpg", Derbrauni, CC BY 4.0: from above at dusk: roofs, floodlight
 *      https://commons.wikimedia.org/wiki/File:Blick_vom_Hauptpostamt_Leipzig_auf_den_Augustusplatz_04.jpg
 *   p16: "Ópera de Leipzig.jpg", Noked, CC0: front at night: what is lit
 *      https://commons.wikimedia.org/wiki/File:%C3%93pera_de_Leipzig.jpg
 *   p17: "Leipzig jm5879.jpg", joergens.mi, CC BY-SA 3.0: lit foyer at dusk
 *      https://commons.wikimedia.org/wiki/File:Leipzig_jm5879.jpg
 *
 * NUMBERS (m above sea level; y 0 = 111.0, 0.3 m under the lowest ground around, where the map puts it)
 *   terraces 117.75, main cornice 138.05, attic eaves 145.5, attic ridge 148.45, stage house eaves 154.2, its roof 159.2 (DOM1, p1, p2).
 *
 * DOUBTS
 *   The rear wings were scaffolded in every close photo: 3 bays to the rear and 4 on the outer side follow the rhythm of the other sides.
 *   West side taken as the mirror of the east side, apart from the terrace stairs. Relief panels are a flat ring between two scrolls of leaves, the frieze a rhythm of wreaths
 *   and buds: their real motifs differ from bay to bay. Left out: banners, poster cases, small roof plant, sculptures on the terrace, most downpipes.
 */
import { mkdirSync, writeFileSync } from 'node:fs'
import { closeUp, roomFor } from './close-backs'
import { Part, writeGlb, type MaterialSpec, type V3 } from './mesh'
import { PALETTE, finish } from './palette'
import { cullHidden } from './leipzig-thomaskirche'

const ID = 'leipzig-oper'
export type P2 = [number, number]

// ---- heights in m a.s.l.; the model's y = 0 is Z0, the lowest ground under the outline (the foot of the park stairs)
const Z0 = 111 // 0.3 m under the lowest ground at the model's corners: the map sets y 0 there
const Z = { terrace: 117.75, podium: 118.1, main: 138.05, attic: 145.5, ridge: 148.45, stage: 154.2, apex: 159.2 }
const FRONT = 116.1 // the square

// ---- plan, x to the right seen from the square, y towards the park; symmetrical, so one half is drawn and mirrored
const W = 32, T = 43, S0 = -53.5, T0 = -7, T1 = 24.3, N1 = 45.5, IN = 15.7
const MAIN: P2[] = [[-W, S0], [W, S0], [W, T0], [T, T0], [T, T1], [W, T1], [W, N1], [IN, N1], [IN, 40.9], [-IN, 40.9], [-IN, N1], [-W, N1], [-W, T1], [-T, T1], [-T, T0], [-W, T0]]
const AX = 21.4, A0 = -49.85, A1 = 40.9
const SX = 15.75, SY0 = -7.3, SY1 = 24.2, CY = (SY0 + SY1) / 2

// ---- window rows, sill and head
const TOP: P2 = [131.1, 135.75], MID: P2 = [123.6, 128.75], GROUND: P2 = [118.75, 121.45]
const R1: P2 = [134.1, 135.75], R2: P2 = [131.1, 132.8], R3: P2 = [126.9, 128.75], R4: P2 = [123.6, 125.5]
const LIGHT = 1.28, HALF = 0.94 // a light's width, and its distance from the bay's axis

export const at = (p: P2, z: number): V3 => [p[0], p[1], z]
export const arr = <A>(n: number, f: (i: number) => A) => Array.from({ length: n }, (_, i) => f(i))

/** A straight wall from a to b, the outside on the right: s along it, z up, d outwards. */
export class Wall {
  t: P2; o: P2; w: number
  constructor(public a: P2, public b: P2) {
    this.w = Math.hypot(b[0] - a[0], b[1] - a[1])
    this.t = [(b[0] - a[0]) / this.w, (b[1] - a[1]) / this.w]; this.o = [this.t[1], -this.t[0]]
  }
  at(s: number, z: number, d = 0): V3 { return [this.a[0] + this.t[0] * s + this.o[0] * d, this.a[1] + this.t[1] * s + this.o[1] * d, z] }
  rect(p: Part, s0: number, s1: number, z0: number, z1: number, d = 0) { p.quad(this.at(s0, z0, d), this.at(s1, z0, d), this.at(s1, z1, d), this.at(s0, z1, d)) }
  /** A block standing out of the wall; `ends`: l, r, t, b are the sides drawn. */
  block(p: Part, s0: number, s1: number, z0: number, z1: number, d0: number, d1: number, sides = 'lrtb') {
    const q = (s: number, z: number, d: number) => this.at(s, z, d)
    this.rect(p, s0, s1, z0, z1, d1)
    if (sides.includes('l')) p.quad(q(s0, z0, d0), q(s0, z0, d1), q(s0, z1, d1), q(s0, z1, d0))
    if (sides.includes('r')) p.quad(q(s1, z0, d1), q(s1, z0, d0), q(s1, z1, d0), q(s1, z1, d1))
    if (sides.includes('t')) p.quad(q(s0, z1, d1), q(s1, z1, d1), q(s1, z1, d0), q(s0, z1, d0))
    if (sides.includes('b')) p.quad(q(s0, z0, d0), q(s1, z0, d0), q(s1, z0, d1), q(s0, z0, d1))
  }
  /** A normal leaning out of the wall towards (s, z). */
  lean(s: number, z: number): V3 { const l = Math.hypot(s, z, 1); return [(this.o[0] + this.t[0] * s) / l, (this.o[1] + this.t[1] * s) / l, z / l] }
  /** A closed ridge on the wall, upright or level: two slopes, softly shaded so that they share their corners. */
  ridge(p: Part, s0: number, s1: number, z0: number, z1: number, d0: number, d1: number) {
    const up = z1 - z0 > s1 - s0, sm = (s0 + s1) / 2, zm = (z0 + z1) / 2, k = 1.6
    const v: [V3, V3][] = up
      ? [[this.at(s0, z0, d0), this.lean(-k, 0)], [this.at(sm, z0, d1), this.lean(0, 0)], [this.at(s1, z0, d0), this.lean(k, 0)], [this.at(s0, z1, d0), this.lean(-k, 0)], [this.at(sm, z1, d1), this.lean(0, 0)], [this.at(s1, z1, d0), this.lean(k, 0)]]
      : [[this.at(s1, z0, d0), this.lean(0, -k)], [this.at(s1, zm, d1), this.lean(0, 0)], [this.at(s1, z1, d0), this.lean(0, k)], [this.at(s0, z0, d0), this.lean(0, -k)], [this.at(s0, zm, d1), this.lean(0, 0)], [this.at(s0, z1, d0), this.lean(0, k)]]
    for (const [a, b, c] of [[0, 1, 4], [0, 4, 3], [1, 2, 5], [1, 5, 4]]) p.tri(v[a][0], v[b][0], v[c][0], undefined, undefined, undefined, [v[a][1], v[b][1], v[c][1]])
  }
  /** A low stud, the unit of all the relief here, softly shaded. */
  stud(p: Part, c: P2[], d0: number, d1: number) {
    const m: P2 = [c.reduce((q, v) => q + v[0], 0) / c.length, c.reduce((q, v) => q + v[1], 0) / c.length], M = this.at(m[0], m[1], d1), front = this.lean(0, 0)
    const n = c.map((v) => { const x = v[0] - m[0], y = v[1] - m[1], l = Math.hypot(x, y) || 1; return this.lean((3 * x) / l, (3 * y) / l) })
    c.forEach((v, i) => { const j = (i + 1) % c.length, u = c[j]; p.tri(this.at(v[0], v[1], d0), this.at(u[0], u[1], d0), M, undefined, undefined, undefined, [n[i], n[j], front]) })
  }
}
type Hole = { s0: number; s1: number; z0: number; z1: number }

/** The wall's own face with its holes left out: stone above `zp`, plinth stone below. */
function face(f: Wall, stone: Part, plinth: Part, z0: number, z1: number, holes: Hole[], zp = Z.terrace) {
  const cuts = [...new Set([0, f.w, ...holes.flatMap((h) => [h.s0, h.s1])].map((v) => Math.round(v * 1e4) / 1e4))].sort((a, b) => a - b)
  // neighbouring strips without holes become one
  for (let i = 0; i + 1 < cuts.length; i++) {
    const a = cuts[i], b = cuts[i + 1]
    if (b - a < 1e-3) continue
    const m = (a + b) / 2, own = holes.filter((h) => h.s0 < m && h.s1 > m).sort((p, q) => p.z0 - q.z0)
    let z = z0
    const span = (u: number, v: number) => {
      if (v - u < 1e-3) return
      if (u < zp && v > zp) { f.rect(plinth, a, b, u, zp); f.rect(stone, a, b, zp, v) } else f.rect(v <= zp ? plinth : stone, a, b, u, v)
    }
    for (const h of own) { span(z, h.z0); z = h.z1 }
    span(z, z1)
  }
}

export function ears(ring: P2[]): [P2, P2, P2][] {
  const q = [...ring], out: [P2, P2, P2][] = []
  const x = (a: P2, b: P2, c: P2) => (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0])
  while (q.length > 3) {
    let done = false
    for (let i = 0; i < q.length && !done; i++) {
      const a = q[(i + q.length - 1) % q.length], b = q[i], c = q[(i + 1) % q.length]
      if (x(a, b, c) <= 1e-9) { if (Math.abs(x(a, b, c)) < 1e-9) { q.splice(i, 1); done = true } continue }
      if (q.some((p) => p !== a && p !== b && p !== c && x(a, b, p) >= -1e-9 && x(b, c, p) >= -1e-9 && x(c, a, p) >= -1e-9)) continue
      out.push([a, b, c]); q.splice(i, 1); done = true
    }
    if (!done) throw new Error('polygon is not simple')
  }
  out.push([q[0], q[1], q[2]])
  return out
}
export function plate(p: Part, ring: P2[], z: number, up = true) {
  for (const [a, b, c] of ears(ring)) up ? p.tri(at(a, z), at(b, z), at(c, z)) : p.tri(at(a, z), at(c, z), at(b, z))
}
/** A counter-clockwise ring moved outwards by d. */
export function grown(r: P2[], d: number): P2[] {
  return r.map((q, i) => {
    const a = r[(i + r.length - 1) % r.length], c = r[(i + 1) % r.length]
    const u = [q[0] - a[0], q[1] - a[1]], v = [c[0] - q[0], c[1] - q[1]], lu = Math.hypot(u[0], u[1]), lv = Math.hypot(v[0], v[1])
    const n = [u[1] / lu, -u[0] / lu], m = [v[1] / lv, -v[0] / lv], k = 1 + n[0] * m[0] + n[1] * m[1]
    return [q[0] + ((n[0] + m[0]) / k) * d, q[1] + ((n[1] + m[1]) / k) * d]
  })
}
/** A moulding round a ring: `prof` is [outwards, z] from below upwards; `skip` leaves edges out. */
export function moulding(p: Part, ring: P2[], prof: P2[], skip: (i: number) => boolean = () => false) {
  const rs = prof.map(([d]) => grown(ring, d))
  for (let k = 0; k + 1 < prof.length; k++) ring.forEach((_, i) => {
    if (skip(i)) return
    const j = (i + 1) % ring.length
    p.quad(at(rs[k][i], prof[k][1]), at(rs[k][j], prof[k][1]), at(rs[k + 1][j], prof[k + 1][1]), at(rs[k + 1][i], prof[k + 1][1]))
  })
}
export function box(p: Part, x0: number, x1: number, y0: number, y1: number, z0: number, z1: number, bottom = true) {
  const r = (z: number): V3[] => [[x0, y0, z], [x1, y0, z], [x1, y1, z], [x0, y1, z]]
  p.loft([r(z0), r(z1)]); p.cap(r(z1), true); if (bottom) p.cap(r(z0), false)
}
/** A turned body on an upright axis: `prof` is [radius, z] from below upwards, smooth. */
export function turned(p: Part, x: number, y: number, prof: P2[], n: number, hard = false) {
  const c = (k: number, i: number): V3 => { const a = (i / n) * 2 * Math.PI; return [x + prof[k][0] * Math.cos(a), y + prof[k][0] * Math.sin(a), prof[k][1]] }
  const slope = (k: number) => { const dr = prof[k + 1][0] - prof[k][0], dz = prof[k + 1][1] - prof[k][1], l = Math.hypot(dr, dz); return [dz / l, -dr / l] }
  const nn = (k: number, seg: number, i: number): V3 => {
    const a = (i / n) * 2 * Math.PI, u = slope(seg), v = hard ? u : k === seg ? slope(Math.max(0, seg - 1)) : slope(Math.min(prof.length - 2, seg + 1))
    const r = u[0] + v[0], z = u[1] + v[1], l = Math.hypot(r, z) || 1
    return [(Math.cos(a) * r) / l, (Math.sin(a) * r) / l, z / l]
  }
  for (let k = 0; k + 1 < prof.length; k++) for (let i = 0; i < n; i++) {
    const A = c(k, i), B = c(k, i + 1), C = c(k + 1, i + 1), D = c(k + 1, i), na = nn(k, k, i), nb = nn(k, k, i + 1), nc = nn(k + 1, k, i + 1), nd = nn(k + 1, k, i)
    if (prof[k][0] > 1e-6) p.tri(A, B, C, undefined, undefined, undefined, [na, nb, nc])
    if (prof[k + 1][0] > 1e-6) p.tri(A, C, D, undefined, undefined, undefined, [na, nc, nd])
  }
}
/** Everything drawn into `half`, and its mirror image across x = 0. */
function mirrored(to: Part, half: Part) {
  const q = half.pos, n = half.nrm
  for (let i = 0; i < q.length; i += 9) {
    to.pos.push(...q.slice(i, i + 9)); to.nrm.push(...n.slice(i, i + 9)); to.uv.push(0, 0, 0, 0, 0, 0)
    for (const k of [0, 6, 3]) { to.pos.push(-q[i + k], q[i + k + 1], q[i + k + 2]); to.nrm.push(-n[i + k], n[i + k + 1], n[i + k + 2]) }
    to.uv.push(0, 0, 0, 0, 0, 0)
  }
}

type Parts = { stone: Part; grey: Part; roof: Part; brass: Part; glass: Part; dark: Part; rail: Part; gold: Part; lamp: Part }
const fresh = (): Parts => { const gold = new Part(); return { stone: new Part(), grey: new Part(), roof: new Part(), brass: gold, glass: new Part(), dark: new Part(), rail: new Part(), gold, lamp: new Part() } }

function build(hi: boolean) {
  const all = fresh()

  // ================= the kit of the walls, drawn into `q`
  /** One light: the gilt frame slopes into the wall, the pane sits at its back, the bars stand in front of the pane. */
  const light = (q: Parts, f: Wall, s: number, r: P2, w = LIGHT, bars: 'one' | 'tall' | 'door' = 'one', far = false): Hole => {
    const [z0, z1] = r, s0 = s - w / 2, s1 = s + w / 2, e = 0.13, back = -0.2, pane = bars === 'door' || z1 < 122.5 || (f.o[1] < -0.5 && z1 < 129 && Math.abs(s - f.w / 2) < 13) ? q.glass : q.dark // by night (p1, p16) only the loggia, the doors and the ground floor are lit
    if (!hi) {
      // low: a gilt panel on the wall and the glass on it
      if (r[1] - r[0] > 4 || w > 1.5) f.rect(q.brass, s0, s1, z0, z1, 0.05); f.rect(pane, s0 + 0.17, s1 - 0.17, z0 + 0.17, z1 - 0.17, 0.12)
      return { s0: 0, s1: 0, z0: 0, z1: 0 }
    }
    const o = [f.at(s0, z0), f.at(s1, z0), f.at(s1, z1), f.at(s0, z1)], i = [f.at(s0 + e, z0 + e, back), f.at(s1 - e, z0 + e, back), f.at(s1 - e, z1 - e, back), f.at(s0 + e, z1 - e, back)]
    // the frame is lit as one surface (one normal), which halves its size in the file
    const n: V3 = [f.o[0], f.o[1], 0], nn = [n, n, n]
    for (let k = 0; k < 4; k++) { const j = (k + 1) % 4; q.brass.tri(o[k], o[j], i[j], undefined, undefined, undefined, nn); q.brass.tri(o[k], i[j], i[k], undefined, undefined, undefined, nn) }
    f.rect(pane, s0 + e, s1 - e, z0 + e, z1 - e, back)
    const bar = (a: number, b: number, d: number) => { const m = (a + b) / 2, A = f.at(a, z0 + e, back), B = f.at(m, z0 + e, d), C = f.at(b, z0 + e, back), D = f.at(a, z1 - e, back), E = f.at(m, z1 - e, d), G = f.at(b, z1 - e, back); for (const [x, y, z] of [[A, B, E], [A, E, D], [B, C, G], [B, G, E]]) q.brass.tri(x, y, z, undefined, undefined, undefined, nn) }
    if (bars === 'one') { if (!far) bar(s - 0.1, s + 0.1, -0.08) }
    else {
      bar(s - 0.07, s + 0.07, -0.06)
      if (bars === 'door' || f.o[1] < -0.5) for (const x of [-0.19, 0.19]) bar(s + x - 0.04, s + x + 0.04, -0.12)
      if (bars === 'tall') for (const k of [0.36, 0.53]) f.ridge(q.brass, s0 + e, s1 - e, z0 + (z1 - z0) * (1 - k) - 0.06, z0 + (z1 - z0) * (1 - k) + 0.06, back, -0.05)
    }
    return { s0, s1, z0, z1 }
  }
  /** A pair of lights on a bay's axis, on one sill. */
  const pair = (q: Parts, f: Wall, c: number, r: P2, bars: 'one' | 'tall' = 'one'): Hole[] => {
    if (hi && (bars === 'tall' || r === GROUND || r[0] > 139)) f.ridge(q.stone, c - HALF - 0.8, c + HALF + 0.8, r[0] - 0.16, r[0] - 0.01, 0, 0.14)
    return [light(q, f, c - HALF, r, LIGHT, bars), light(q, f, c + HALF, r, LIGHT, bars)]
  }
  /** The flat ribs that frame a bay: two upright, two level, crossing at the corners. */
  const frame = (q: Parts, f: Wall, c: number, z0: number, z1: number, open = false, plain = false) => {
    if (!hi) return
    const h = 2.06, w = 0.15, d = 0.09
    // on the office wings one rib runs through both storeys
    if (!plain || !open) for (const x of [-h, h]) f.ridge(q.stone, c + x - w, c + x + w, plain ? Z.terrace : open ? z0 : z0 - 0.3, z1 + 0.3, 0, d)
    for (const z of open ? [z1] : [z0, z1]) f.ridge(q.stone, c - h - 0.32, c + h + 0.32, z - w, z + w, 0, d)
  }
  /** The relief under the first floor's windows: a round shield between sprays of leaves. */
  const relief = (q: Parts, f: Wall, c: number) => {
    const z = 122.5
    if (!hi) { f.ridge(q.stone, c - 1.7, c + 1.7, z - 0.26, z + 0.26, 0, 0.06); return }
    // p1, p7: a flat round shield, and on both sides a scroll of leaves out to the end of the panel
    { const n = 8, v = (i: number, k: number) => { const a = (i / n) * 2 * Math.PI, u = [Math.cos(a), Math.sin(a)], w = k ? 0.17 : 0.34; return { p: f.at(c + w * u[0], z + w * u[1], k ? 0.06 : 0), n: f.lean((k ? -0.25 : 0.9) * u[0], (k ? -0.25 : 0.9) * u[1]) } } // a ring that rises inwards, its middle left open
      for (let i = 0; i < n; i++) { const A = v(i, 0), B = v(i + 1, 0), C = v(i + 1, 1), D = v(i, 1); q.stone.tri(A.p, B.p, C.p, undefined, undefined, undefined, [A.n, B.n, C.n]); q.stone.tri(A.p, C.p, D.p, undefined, undefined, undefined, [A.n, C.n, D.n]) } }
    const S: [number, number, number][] = [[0.42, -0.14, 0.05], [0.64, 0.1, 0.12], [0.95, 0.17, 0.16], [1.28, 0.02, 0.17], [1.56, -0.15, 0.13], [1.82, -0.02, 0.03]] // [out, up, half width]
    for (const m of [-1, 1]) {
      const at3 = (i: number, k: number) => { const [u, v, w] = S[i], a = S[Math.max(0, i - 1)], b = S[Math.min(5, i + 1)], x = b[0] - a[0], y = b[1] - a[1], l = Math.hypot(x, y); return { p: f.at(c + m * (u - (k * w * y) / l), z + v + (k * w * x) / l, k ? 0 : 0.085), n: f.lean((-1.2 * m * k * y) / l, (1.2 * k * x) / l) } }
      for (let i = 0; i < 5; i++) for (const k of [-1, 0]) { const A = at3(i, k), B = at3(i + 1, k), C = at3(i + 1, k + 1), D = at3(i, k + 1); for (const [a, b, d] of m > 0 ? [[A, B, C], [A, C, D]] : [[A, C, B], [A, D, C]]) q.stone.tri(a.p, b.p, d.p, undefined, undefined, undefined, [a.n, b.n, d.n]) }
      for (const [u, v, x, y] of [[0.62, -0.1, 1.12, -0.3]]) { const g: P2[] = [[c + m * u, z + v - 0.07], [c + m * x, z + y], [c + m * u - m * 0.02, z + v + 0.09]], t = (m > 0) === (y > 0) ? g : [...g].reverse(); f.stud(q.stone, t, 0, 0.07) }
    }
  }
  /** The frieze under the attic's cornice: laurel wreaths and lyres, joined by ribbons. */
  const frieze = (q: Parts, f: Wall, rich: boolean) => {
    const n = Math.round(f.w / 5) * 2, z = 143.05, p = (f.w - 1.2) / n
    for (let i = 0; i <= n; i++) {
      const c = 0.6 + i * p
      if (i === 0 || i === n) continue
      if (!hi) { if (i % 2) f.stud(q.stone, [[c - 1.15, z], [c, z - 0.42], [c + 1.15, z], [c, z + 0.42]], 0, 0.2); continue }
      if (i % 2) for (let k = 0; k < (rich ? 6 : 4); k++) {
        const a = ((k + 0.5) / (rich ? 6 : 4)) * 2 * Math.PI, u: P2 = [Math.cos(a), Math.sin(a)], v: P2 = [-u[1], u[0]], g = (x: number, y: number): P2 => [c + u[0] * x + v[0] * y, z + u[1] * x + v[1] * y]
        f.stud(q.stone, [g(0.3, 0), g(0.46, -0.24), g(0.62, 0.06), g(0.42, 0.24)].reverse().reverse(), 0, 0.19)
      } else {
        const L = (m: number): P2[] => [[c + m * 0.16, z - 0.36], [c + m * 0.44, z - 0.02], [c + m * 0.26, z + 0.42], [c + m * 0.24, z - 0.02]]
        f.stud(q.stone, L(1), 0, 0.19); f.stud(q.stone, L(-1).reverse(), 0, 0.19)
        f.stud(q.stone, [[c - 0.22, z - 0.34], [c, z - 0.46], [c + 0.22, z - 0.34], [c, z - 0.2]], 0, 0.19)
        if (rich) f.stud(q.stone, [[c - 0.09, z - 0.18], [c + 0.09, z - 0.18], [c + 0.09, z + 0.36], [c - 0.09, z + 0.36]], 0, 0.1)
      }
      if (i < n) { // the ribbon to the next one
        if (!rich) { const a = c + (i % 2 ? 0.75 : 0.55), b = c + p - (i % 2 ? 0.55 : 0.75); f.stud(q.stone, [[a, z - 0.22], [b, z - 0.12], [b, z + 0.06], [a, z + 0.16]], 0, 0.16); continue }
        const a = c + (i % 2 ? 0.7 : 0.5), b = c + p - (i % 2 ? 0.5 : 0.7), m = (a + b) / 2
        f.stud(q.stone, [[a, z - 0.3], [m - 0.1, z + 0.02], [m, z + 0.26], [a + 0.1, z + 0.12]], 0, 0.16)
        f.stud(q.stone, [[m, z - 0.12], [b, z - 0.26], [b, z - 0.02], [m + 0.12, z + 0.16]], 0, 0.16)
      }
    }
  }
  /** The railing on the roofs (p1, p6, p7): slim grey bars between flat rails. */
  const railing = (q: Parts, f: Wall, z: number, h: number, d: number, bay: number, slat: number, s0 = 0, s1 = f.w) => {
    // thin flat bars seen from both sides (the material is double-sided), a flat rail above and below, a post at every joint
    const p = q.rail, n = Math.max(1, Math.round((s1 - s0) / bay)), b = (s1 - s0) / n, top = hi ? 0.08 : 0.1
    f.rect(p, s0, s1, z + h - top, z + h, d + 0.03); p.quad(f.at(s0, z + h, d + 0.03), f.at(s1, z + h, d + 0.03), f.at(s1, z + h, d - 0.05), f.at(s0, z + h, d - 0.05))
    if (hi) f.rect(p, s0, s1, z + 0.1, z + 0.17, d)
    for (let i = 0; i <= n; i++) {
      const c = Math.min(s1 - 0.07, Math.max(s0 + 0.07, s0 + i * b)); f.rect(p, c - (hi ? 0.06 : 0.08), c + (hi ? 0.06 : 0.08), z - 0.05, z + h - top, d + 0.01)
      if (hi) p.quad(f.at(c, z - 0.05, d - 0.09), f.at(c, z - 0.05, d + 0.05), f.at(c, z + h - top, d + 0.05), f.at(c, z + h - top, d - 0.09))
      if (i < n) { const k = Math.max(1, Math.round(b / slat)); for (let j = 1; j < k; j++) { const m = s0 + (i + j / k) * b; f.rect(p, m - (hi ? 0.035 : 0.05), m + (hi ? 0.035 : 0.05), z + (hi ? 0.17 : 0), z + h - top, d) } }
    }
  }
  /** Plain painted railing on terraces and stairs: rail and posts, all one colour. */
  const rail = (q: Parts, a: V3, b: V3, h = 1, step = 1.1, low = false) => {
    const l = Math.hypot(b[0] - a[0], b[1] - a[1]), f = new Wall([a[0], a[1]], [b[0], b[1]]), n = Math.max(1, Math.round(l / (hi ? step * 2.4 : 9)))
    const zz = (s: number) => a[2] + ((b[2] - a[2]) * s) / l
    const strip = (s0: number, s1: number, u: number, v: number, w: number) => {
      const A = [f.at(s0, zz(s0) + u, w), f.at(s1, zz(s1) + u, w), f.at(s1, zz(s1) + v, w), f.at(s0, zz(s0) + v, w)], B = [f.at(s0, zz(s0) + u, -w), f.at(s1, zz(s1) + u, -w), f.at(s1, zz(s1) + v, -w), f.at(s0, zz(s0) + v, -w)]
      q.stone.quad(A[0], A[1], A[2], A[3]); q.stone.quad(B[1], B[0], B[3], B[2])
      for (const i of s1 - s0 > 0.1 ? [0, 2] : [1, 3]) { const j = (i + 1) % 4; q.stone.quad(A[j], A[i], B[i], B[j]) }
    }
    if (!hi && a[2] < 125) return // the low model keeps only the loggia's
    strip(0, l, h - 0.07, h, 0.04); if (hi && low) strip(0, l, 0.12, 0.17, 0.03)
    for (let i = 0; i <= n; i++) { const c = Math.min(l - 0.07, Math.max(0.07, (i / n) * l)); strip(c - 0.035, c + 0.035, -0.12, h - 0.07, 0.035) }
  }
  /** Steps going down from `from` to `to` along `dir`, across [c0, c1]: solid down to the ground. */
  const flight = (q: Parts, axis: 'x' | 'y', from: number, to: number, c0: number, c1: number, zt: number, zb: number, sides: boolean) => {
    const n = Math.max(2, Math.round((zt - zb) / (hi ? 0.24 : 0.9))), dir = Math.sign(to - from)
    const P = (u: number, c: number, z: number): V3 => (axis === 'x' ? [u, c, z] : [c, u, z])
    const Q = (a: V3, b: V3, c: V3, d: V3, out: V3) => { const e = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], g = [c[0] - a[0], c[1] - a[1], c[2] - a[2]]; const m = [e[1] * g[2] - e[2] * g[1], e[2] * g[0] - e[0] * g[2], e[0] * g[1] - e[1] * g[0]]; m[0] * out[0] + m[1] * out[1] + m[2] * out[2] > 0 ? q.grey.quad(a, b, c, d) : q.grey.quad(d, c, b, a) }
    for (let i = 0; i < n; i++) {
      const u0 = from + ((to - from) * i) / n, u1 = from + ((to - from) * (i + 1)) / n, z = zt - ((zt - zb) * (i + 1)) / (n + 0), zn = i === n - 1 ? Z0 : z - (zt - zb) / n
      if (i === 0) Q(P(u0, c0, z), P(u0, c1, z), P(u0, c1, zt), P(u0, c0, zt), P(dir, 0, 0) as V3)
      Q(P(u0, c0, z), P(u1, c0, z), P(u1, c1, z), P(u0, c1, z), [0, 0, 1])
      Q(P(u1, c0, zn), P(u1, c1, zn), P(u1, c1, z), P(u1, c0, z), P(dir, 0, 0) as V3)
      if (sides) for (const [c, s] of [[c0, -Math.sign(c1 - c0)], [c1, Math.sign(c1 - c0)]]) Q(P(u0, c, Z0), P(u1, c, Z0), P(u1, c, z), P(u0, c, z), P(0, s, 0) as V3)
    }
  }

  // ================= the right half, mirrored
  const R = fresh()
  const wallE = (i: number) => new Wall(MAIN[i], MAIN[i + 1])
  const bay = (f: Wall, c: number, kind: 'tall' | 'rows' | 'mixed', ground: 'pair' | 'door' = 'pair'): Hole[] => {
    const h: Hole[] = []
    frame(R, f, c, 130.45, 136.55, false, kind === 'rows'); frame(R, f, c, Z.terrace, 129.5, true, kind === 'rows'); relief(R, f, c)
    const q = kind === 'rows' ? { ...R, brass: R.grey } : R // the wings' small windows have grey-brown frames (p7), only the tall ones are gilt
    if (kind === 'rows' && !hi) pair(q, f, c, [R2[0] + 0.8, R1[1]]); else if (kind === 'rows') h.push(...pair(q, f, c, R1), ...pair(q, f, c, R2)); else h.push(...pair(q, f, c, TOP, 'tall'))
    if (kind === 'tall') h.push(...pair(q, f, c, MID, 'tall')); else if (!hi) pair(q, f, c, [R4[0] + 0.8, R3[1]]); else h.push(...pair(q, f, c, R3), ...pair(q, f, c, R4))
    if (ground === 'pair') h.push(...pair(q, f, c, GROUND)); else h.push(light(q, f, c, [Z.terrace + 0.02, 121.1], 2.3, 'door'))
    return h
  }
  const side = wallE(1)
  const sideHoles = arr(9, (k) => bay(side, 2.9 + 5.07 * k, k < 6 ? 'tall' : 'mixed', [1, 3, 4, 6, 7, 8].includes(k) ? 'door' : 'pair')).flat()
  face(side, R.stone, R.grey, Z0, Z.main, sideHoles)
  // big white lanterns beside the doors on the terrace
  for (const s of [1, 2, 3, 4, 5, 6, 7, 8].map((k) => 0.37 + 5.07 * k)) {
    if (hi) { side.block(R.lamp, s - 0.24, s + 0.24, 120.3, 121.15, 0.12, 0.6, 'lr'); side.block(R.brass, s - 0.3, s + 0.3, 121.15, 121.27, 0, 0.66); side.block(R.brass, s - 0.3, s + 0.3, 120.18, 120.3, 0, 0.66) }
    else side.block(R.lamp, s - 0.28, s + 0.28, 120.25, 121.2, 0, 0.55, 'lr')
  }
  const rowWall = (i: number, cs: number[]) => { const f = wallE(i); face(f, R.stone, R.grey, Z0, Z.main, cs.flatMap((c) => bay(f, c, 'rows'))) }
  rowWall(2, [3, 8]); rowWall(3, arr(6, (k) => 3.15 + 5 * k)); rowWall(4, [3, 8]); rowWall(5, arr(4, (k) => 3.1 + 5 * k)); rowWall(6, [3.4, 8.2, 13])
  face(wallE(7), R.stone, R.grey, Z.podium - 0.3, Z.main, [])

  // roofs of the storeys below, falling outwards from the attic
  const e = Z.main + 0.06, inn = 138.65, tr = 139.3, c0 = 1.8, c1 = 15.5
  const poly = (p: Part, ...v: V3[]) => { for (let i = 1; i + 1 < v.length; i++) p.tri(v[0], v[i], v[i + 1]) }
  poly(R.roof, [0, S0, e], [W, S0, e], [AX, A0, inn], [0, A0, inn])
  poly(R.roof, [W, S0, e], [W, T0, e], [AX, T0, inn], [AX, A0, inn])
  poly(R.roof, [W, T0, e], [T, T0, e], [33, c0, tr], [AX, c0, tr])
  poly(R.roof, [W, T0, e], [AX, c0, tr], [AX, T0, inn])
  poly(R.roof, [T, T0, e], [T, T1, e], [33, c1, tr], [33, c0, tr])
  poly(R.roof, [33, c0, tr], [33, c1, tr], [AX, c1, tr], [AX, c0, tr])
  poly(R.roof, [T, T1, e], [W, T1, e], [AX, c1, tr], [33, c1, tr])
  poly(R.roof, [W, T1, e], [AX, T1, inn], [AX, c1, tr])
  poly(R.roof, [W, T1, e], [W, N1, e], [AX, A1, inn], [AX, T1, inn])
  poly(R.roof, [W, N1, e], [IN, N1, e], [IN, A1, inn], [AX, A1, inn])
  poly(R.stone, [IN, N1, e], [IN, A1, e], [IN, A1, inn])
  if (hi) for (const [x, y, w, l, h] of [[25.6, -36, 1.2, 1.6, 0.9], [26, -22, 1, 1, 0.7], [27, -13, 1.6, 1.2, 0.9], [36, 9, 1.4, 1.4, 0.8], [30, 13, 1.5, 1, 0.8], [26.5, 30, 2, 5, 0.5]]) box(R.roof, x, x + w, y, y + l, 138, (y > 0 && y < 16 ? 139.2 : 138.4) + h, false)

  // the railing round these roofs
  for (const i of [1, 2, 3, 4, 5, 6, 7]) { const f = wallE(i), inA = [2, 5].includes(i) ? -0.12 : 0.12, inB = [1, 4].includes(i) ? -0.12 : 0.12; railing(R, f, Z.main + 0.1, 1.05, -0.12, 5, hi ? 0.58 : 2.5, inA, f.w - inB) }

  // ---- the podium towards the park
  const pod: P2[] = [[T, 34.4], [T, 55.6], [20.2, 55.6], [20.2, 58.6], [0, 58.6]]
  {
    const zt = Z.podium + 0.12
    face(new Wall([W, 34.4], [T, 34.4]), R.grey, R.grey, Z0, zt, []); face(new Wall(pod[0], pod[1]), R.grey, R.grey, Z0, zt, [])
    const f = new Wall(pod[1], pod[2]); face(f, R.grey, R.grey, Z0, zt, arr(6, (k) => light(R, f, 2.6 + 3.2 * k, [114.6, 116.9], 1.7, hi ? 'door' : 'one')))
    face(new Wall(pod[2], pod[3]), R.grey, R.grey, Z0, zt, [])
    // coping and deck
    const ring: P2[] = [[0, 34.4], [T, 34.4], [T, 55.6], [20.2, 55.6], [20.2, 58.6], [0, 58.6]], g = grown(ring, 0.15), k = grown(ring, -0.45)
    g[0][0] = g[5][0] = k[0][0] = k[5][0] = 0
    for (const i of [1, 2, 3, 4]) {
      const j = i + 1; if (i === 1 || true) {
        R.grey.quad(at(g[i], zt - 0.35), at(g[j], zt - 0.35), at(g[j], zt), at(g[i], zt)); R.grey.quad(at(g[i], zt), at(g[j], zt), at(k[j], zt), at(k[i], zt))
        R.grey.quad(at(ring[i], zt - 0.35), at(ring[j], zt - 0.35), at(g[j], zt - 0.35), at(g[i], zt - 0.35)); R.grey.quad(at(k[j], zt - 0.12), at(k[i], zt - 0.12), at(k[i], zt), at(k[j], zt))
      }
    }
    R.grey.quad([W, 34.25, zt - 0.35], [T + 0.15, 34.25, zt - 0.35], [T + 0.15, 34.25, zt], [W, 34.25, zt]); R.grey.quad([W, 34.25, zt], [T + 0.15, 34.25, zt], [k[1][0], k[1][1], zt], [W, 34.85, zt]); R.grey.quad([W, 34.4, zt - 0.35], [T, 34.4, zt - 0.35], [T + 0.15, 34.25, zt - 0.35], [W, 34.25, zt - 0.35]); R.grey.quad([k[1][0], k[1][1], zt - 0.12], [W, 34.85, zt - 0.12], [W, 34.85, zt], [k[1][0], k[1][1], zt])
    plate(R.grey, [[W - 0.1, 34.85], [k[1][0], k[1][1]], [k[2][0], k[2][1]], [k[3][0], k[3][1]], [k[4][0], k[4][1]], [0, k[5][1]], [0, 40.7], [IN + 0.1, 40.7], [IN + 0.1, 45.3], [W - 0.1, 45.3]], Z.podium)
  }
  // the stairs from it: a straight flight, a landing on a block of masonry, a quarter turn outwards
  {
    const a = 17, b = 20.2, y0 = 58.58, y1 = 65.9, y2 = 68.7, zl = 115.8, zg = 112.3
    flight(R, 'y', y0, y1, a, b, Z.podium + 0.12, zl, true)
    // landing
    face(new Wall([a, y2], [a, y1]), R.grey, R.grey, Z0, zl, []); face(new Wall([b, y2], [a, y2]), R.grey, R.grey, Z0, zl, []); face(new Wall([a, y1], [b, y1]), R.grey, R.grey, Z0, zl, [])
    plate(R.grey, [[a, y1], [b, y1], [b, y2], [a, y2]], zl)
    const n = hi ? 14 : 5, cx = b, cy = 72.5, r0 = 3.8, r1 = 6.6, pt = (r: number, i: number): P2 => { const t = -Math.PI / 2 + ((Math.PI / 2) * i) / n; return [cx + r * Math.cos(t), cy + r * Math.sin(t)] }
    for (let i = 0; i < n; i++) {
      const z = zl - ((zl - zg) * (i + 1)) / n, zp = zl - ((zl - zg) * i) / n, A = pt(r1, i), B = pt(r1, i + 1), C = pt(r0, i + 1), D = pt(r0, i)
      R.grey.quad(at(A, z), at(B, z), at(C, z), at(D, z)); R.grey.quad(at(A, z), at(D, z), at(D, zp), at(A, zp))
      R.grey.quad(at(A, Z0), at(B, Z0), at(B, z), at(A, z)); R.grey.quad(at(C, Z0), at(D, Z0), at(D, z), at(C, z))
      if (i === n - 1) R.grey.quad(at(B, Z0), at(C, Z0), at(C, z), at(B, z))
    }
    for (const x of [a + 0.1, b - 0.1]) rail(R, [x, y0 + 0.3, Z.podium + 0.02], [x, y1, zl], 0.95)
    rail(R, [a + 0.1, y1, zl], [a + 0.1, y2 - 0.1, zl], 0.95); rail(R, [a + 0.1, y2 - 0.1, zl], [b, y2 - 0.1, zl], 0.95)
    const m = hi ? 4 : 3
    for (const r of [r0 + 0.1, r1 - 0.1]) for (let i = 0; i < m; i++) { const p = pt(r, (i * n) / m), q = pt(r, ((i + 1) * n) / m), h = (k: number) => zl - ((zl - zg) * k) / m; rail(R, at(p, h(i)), at(q, h(i + 1)), 0.95) }
  }

  // ---- the attic's long side and the stage house's flank
  const atticSide = new Wall([AX, A0], [AX, A1])
  {
    const r: P2 = [139.75, 142.3]
    face(atticSide, R.stone, R.stone, 138, Z.attic - 0.4, arr(15, (k) => pair(R, atticSide, 9.6 + 5.1 * k, r)).flat())
    frieze(R, atticSide, false)
    if (hi) atticSide.block(R.stone, 0, atticSide.w, 144.1, 144.25, 0, 0.07, 'tb')
  }
  const louvres = (q: Parts, f: Wall) => arr(6, (k) => {
    const c = f.w / 2 + (k - 2.5) * 2.95, h: Hole[] = []
    for (const [a, b] of [[148.4, 151.2], [151.95, 152.75]] as P2[]) {
      const s0 = c - 0.65, s1 = c + 0.65
      if (!hi) { f.rect(q.brass, s0, s1, a, b, 0.08); continue }
      const o = [f.at(s0, a), f.at(s1, a), f.at(s1, b), f.at(s0, b)], i = [f.at(s0, a, -0.25), f.at(s1, a, -0.25), f.at(s1, b, -0.25), f.at(s0, b, -0.25)]
      for (let m = 0; m < 4; m++) { const j = (m + 1) % 4; q.stone.quad(o[m], o[j], i[j], i[m]) }
      f.rect(q.brass, s0, s1, a, b, -0.25)
      for (let m = 0; m < 3; m++) f.ridge(q.brass, s0 + 0.12 + m * 0.4, s0 + 0.38 + m * 0.4, a, b, -0.25, -0.08)
      h.push({ s0, s1, z0: a, z1: b })
    }
    if (hi) for (const x of [-0.95, 0.95]) f.ridge(q.stone, c + x - 0.11, c + x + 0.11, 148.05, 153.2, 0, 0.09)
    return h
  }).flat()
  const stage = (q: Parts, f: Wall, z0: number) => {
    face(f, q.stone, q.stone, z0, Z.stage, louvres(q, f)); if (hi) f.block(q.stone, -0.1, f.w + 0.1, 147.85, 148.05, 0, 0.1, 'tb')
  }
  stage(R, new Wall([SX, SY0], [SX, SY1]), 146)

  for (const k of Object.keys(all) as (keyof Parts)[]) if (k !== 'brass') mirrored(all[k], R[k])

  // ================= the front, its loggia and stairs
  const front = wallE(0), C = W
  {
    const bays = [-28.75, -23.75, -18.75, 18.75, 23.75, 28.75], mid = [-2, -1, 0, 1, 2].map((k) => k * 4.95), h: Hole[] = []
    for (const x of bays) { const c = C + x; frame(all, front, c, 130.45, 136.55); frame(all, front, c, Z.terrace, 129.5, true); relief(all, front, c); h.push(...pair(all, front, c, TOP, 'tall'), ...pair(all, front, c, MID, 'tall'), ...pair(all, front, c, GROUND)) }
    for (const x of mid) {
      const c = C + x
      if (hi) { front.block(all.stone, c - 2.3, c + 2.3, 136.42, 136.68, 0, 0.07); for (const m of [-2.1, 2.1]) front.block(all.stone, c + m - 0.12, c + m + 0.12, 130.35, 136.42, 0, 0.07, 'lr') }
      h.push(...pair(all, front, c, TOP, 'tall'), ...pair(all, front, c, [123.0, 128.75], 'tall'), light(all, front, c, [Z.terrace + 0.02, 121.1], 2.5, 'door'))
    }
    face(front, all.stone, all.grey, Z0, Z.main, h)
    // rain pipes where the wings meet the middle
    for (const x of [-15.9, 15.9]) front.block(all.roof, C + x - 0.09, C + x + 0.09, 130.6, 137.6, 0, 0.24, 'lrb')
    railing(all, front, Z.main + 0.1, 1.05, -0.12, 5, hi ? 0.58 : 2.5, 0.12, front.w - 0.12)
  }
  {
    const y0 = -57.4, y1 = S0, zs = [Z.terrace, 121.8, 122.4, 129.2, 130.25]
    // slabs: the floor, the gallery between the storeys, the roof with its edge
    box(all.stone, -16, 16, y0 + 0.05, y1 + 0.1, zs[1], zs[2])
    box(all.stone, -16, 16, y0, y1 + 0.1, zs[3], zs[4] - 0.2); box(all.stone, -16.2, 16.2, y0 - 0.2, y1 + 0.1, zs[4] - 0.2, zs[4])
    const xs = [-15.65, -12.4, -7.4, -2.5, 2.5, 7.4, 12.4, 15.65]
    for (const x of xs) box(all.stone, x - 0.35, x + 0.35, y0 - 0.06, y0 + 0.64, zs[0], zs[3], false)
    const n = hi ? 10 : 6
    xs.forEach((x, i) => {
      for (const m of [-1, 1]) {
        if ((i === 0 && m < 0) || (i === 7 && m > 0)) continue
        for (const [a, b] of hi ? [[zs[0], zs[1]], [zs[2], zs[3]]] : [[zs[0], zs[3]]]) {
          turned(all.gold, x + m * 0.55, y0 + 0.4, [[0.18, a], [0.18, b]], n)
          if (hi && i > 0 && i < 7) turned(all.gold, x + m * 0.52, y1 - 0.3, [[0.16, a], [0.16, b]], 6)
        }
      }
      // the pilasters behind, with a lantern on each storey
      if (i > 0 && i < 7) for (const [a, b, l] of [[zs[0], zs[1], 120.2], [zs[2], zs[3], 125.7]]) {
        const s = C + x
        if (hi) front.block(all.stone, s - 0.33, s + 0.33, a, b, 0, 0.42, 'lr')
        if (hi) { front.block(all.lamp, s - 0.17, s + 0.17, l, l + 0.75, 0.46, 0.8, 'lr'); front.block(all.brass, s - 0.22, s + 0.22, l + 0.75, l + 0.85, 0.42, 0.86); front.block(all.brass, s - 0.22, s + 0.22, l - 0.12, l, 0.42, 0.86) }
        else front.block(all.lamp, s - 0.2, s + 0.2, l, l + 0.8, 0, 0.5, 'lr')
      }
    })
    // railings: in the openings of the gallery and round the loggia's roof
    for (let i = 0; i < 7; i++) rail(all, [xs[i] + 0.36, y0 + 0.15, zs[2]], [xs[i + 1] - 0.36, y0 + 0.15, zs[2]], 0.95, 0.75, true)
    for (const m of [-1, 1]) rail(all, [m * 15.8, y0 + 0.65, zs[2]], [m * 15.8, y1 - 0.2, zs[2]], 0.95, 0.75, true)
    rail(all, [-15.95, y0 + 0.05, zs[4]], [15.95, y0 + 0.05, zs[4]], 0.95, 0.8, true)
    for (const m of [-1, 1]) rail(all, [m * 15.95, y0 + 0.05, zs[4]], [m * 15.95, y1 - 0.3, zs[4]], 0.95, 0.8, true)
    // the platform and the steps on three sides
    all.grey.quad([-16, y0, Z.terrace], [16, y0, Z.terrace], [16, y1, Z.terrace], [-16, y1, Z.terrace])
    const N = hi ? 10 : 3, zb = FRONT - 0.02
    for (let i = 0; i < N; i++) {
      const o0 = (3.8 * i) / N, o1 = (3.8 * (i + 1)) / N, z1 = Z.terrace - ((Z.terrace - zb) * i) / N, z0 = i === N - 1 ? Z0 : Z.terrace - ((Z.terrace - zb) * (i + 1)) / N, zt = Z.terrace - ((Z.terrace - zb) * (i + 1)) / N
      const r = (o: number): P2[] => [[-16 - o, y1], [-16 - o, y0 - o * 0.95], [16 + o, y0 - o * 0.95], [16 + o, y1]], A = r(o0), B = r(o1)
      for (let k = 0; k < 3; k++) { all.grey.quad(at(A[k], zt), at(A[k + 1], zt), at(A[k + 1], z1), at(A[k], z1)); if (i < N - 1) all.grey.quad(at(B[k], zt), at(B[k + 1], zt), at(A[k + 1], zt), at(A[k], zt)); else { all.grey.quad(at(B[k], zt), at(B[k + 1], zt), at(A[k + 1], zt), at(A[k], zt)); all.grey.quad(at(B[k], z0), at(B[k + 1], z0), at(B[k + 1], zt), at(B[k], zt)) } }
    }
    for (const m of [-1, 1]) rail(all, [m * 16.4, y0 - 0.4, Z.terrace - 0.17], [m * 19.8, y0 - 3.5, zb], 0.95, 1.2)
  }

  // ================= the back of the middle, over the podium
  {
    const f = wallE(8), h: Hole[] = []
    for (const k of [-2, -1, 0, 1, 2]) { const c = f.w / 2 + k * 5; frame(all, f, c, 130.45, 136.4); frame(all, f, c, Z.podium, 129.5, true); relief(all, f, c); h.push(...(hi ? [R1, R2, R3, R4, GROUND] : [[R2[0] + 0.8, R1[1]] as P2, [R4[0] + 0.8, R3[1]] as P2, GROUND]).flatMap((r) => pair({ ...all, brass: all.grey }, f, c, r))) }
    face(f, all.stone, all.grey, Z.podium - 0.3, Z.main + 0.1, h, Z.podium)
    f.block(all.stone, f.w / 2 - 13.2, f.w / 2 + 13.2, 137.55, 138, 0, 0.45); f.block(all.stone, f.w / 2 - 12.95, f.w / 2 + 12.95, 137.25, 137.55, 0, 0.2, 'lrb')
    const p = new Wall([20.2, 58.6], [-20.2, 58.6]), c = p.w / 2, zt = Z.podium + 0.12
    face(p, all.grey, all.grey, Z0, zt, arr(11, (k) => light(all, p, c + (k - 5) * 2.65, [k % 10 ? 112.8 : 114.4, 116.75], 1.8, hi ? 'door' : 'one')))
    if (hi) for (let k = 0; k < 10; k++) p.block(all.grey, c + (k - 4.5) * 2.65 - 0.22, c + (k - 4.5) * 2.65 + 0.22, 112, 116.9, 0, 0.12, 'lrt')
  }

  // ================= cornice of the lower storeys
  const cor: P2[] = hi ? [[0, 137], [0.14, 137.08], [0.14, 137.35], [0.3, 137.4], [0.52, 137.78], [0.52, 137.95]] : [[0, 137.2], [0.5, 137.75], [0.5, 137.95]]
  moulding(all.stone, MAIN, cor, (i) => i === 8)
  moulding(all.roof, MAIN, [[0.52, 137.95], [0.62, 137.95], [0.62, Z.main + 0.06], [0, Z.main + 0.06]], (i) => i === 8)
  if (hi) moulding(all.grey, MAIN, [[0, Z.terrace - 0.42], [0.12, Z.terrace - 0.36], [0.12, Z.terrace - 0.12], [0, Z.terrace - 0.06]], (i) => [0, 1, 7, 8, 9, 15].includes(i))

  // ================= the attic: two gables, a low roof
  const ends = [new Wall([-AX, A0], [AX, A0]), new Wall([AX, A1], [-AX, A1])]
  ends.forEach((f, j) => {
    const r: P2 = [139.75, 142.3], h: Hole[] = [], c = AX
    for (const k of [-2, -1, 0, 1, 2]) h.push(...pair(all, f, c + k * 4.97, r))
    if (j) for (const x of [-14.1, 14.1]) { h.push(light(all, f, c + x, r)); if (hi) f.ridge(all.stone, c + x - 0.8, c + x + 0.8, r[0] - 0.16, r[0] - 0.01, 0, 0.14) }
    else if (hi) for (let k = 0; k < 6; k++) f.block(all.stone, c + (k - 2.5) * 4.97 - 0.13, c + (k - 2.5) * 4.97 + 0.13, 138.4, 142.7, 0, 0.07, 'lrt')
    face(f, all.stone, all.stone, 138, Z.attic - 0.05, h)
    frieze(all, f, true)
    if (hi) f.block(all.stone, 0, f.w, 144.1, 144.25, 0, 0.07, 'tb')
    // the gable's field stands back behind the cornice; the raking cornice over it
    const q = (x: number, z: number, d: number) => f.at(c + x, z, d), s = (Z.ridge - Z.attic) / (AX + 0.4), X = AX + 0.4, zr = (x: number) => Z.ridge - Math.abs(x) * s
    { const u = Z.attic - 0.05, e = zr(AX) + 0.02, k = Z.ridge + 0.02; all.stone.quad(q(-AX, u, 0), q(AX, u, 0), q(AX, e, 0), q(-AX, e, 0)); all.stone.tri(q(-AX, e, 0), q(AX, e, 0), q(0, k, 0)) }
    for (const m of [-1, 1]) {
      const x0 = m * X, xi = m * (X - 0.42 / s) // where the lower edge meets the cornice
      const A = q(x0, zr(X), 0.4), B = q(0, zr(0), 0.4), Cc = q(0, zr(0) - 0.42, 0.4), D = q(xi, Z.attic, 0.4)
      const a = q(x0, zr(X), 0), b = q(0, zr(0), 0), cc = q(0, zr(0) - 0.42, -0.02), d = q(xi, Z.attic, -0.02)
      if (m > 0) { all.stone.quad(D, A, B, Cc); all.stone.quad(cc, d, D, Cc); all.stone.quad(A, a, b, B) } else { all.stone.quad(A, D, Cc, B); all.stone.quad(d, cc, Cc, D); all.stone.quad(a, A, B, b) }
    }
  })
  const box4: P2[] = [[-AX, A0], [AX, A0], [AX, A1], [-AX, A1]]
  moulding(all.stone, box4, hi ? [[0, 144.72], [0.12, 144.8], [0.12, 145.02], [0.4, 145.3], [0.4, Z.attic + 0.02]] : [[0, 144.9], [0.4, 145.3], [0.4, Z.attic + 0.02]])
  for (const f of ends) { const a = grown(box4, 0.4), k = f === ends[0] ? [0, 1] : [2, 3]; all.stone.quad(at(a[k[0]], Z.attic), at(a[k[1]], Z.attic), at(box4[k[1]], Z.attic), at(box4[k[0]], Z.attic)) }
  {
    const X = AX + 0.4, z = 0.02
    all.roof.quad([X, A0, Z.attic + z], [X, A1, Z.attic + z], [0, A1, Z.ridge + z], [0, A0, Z.ridge + z]); all.roof.quad([-X, A1, Z.attic + z], [-X, A0, Z.attic + z], [0, A0, Z.ridge + z], [0, A1, Z.ridge + z])
    if (hi) { box(all.roof, -2.6, 2.6, -11.2, -7.3, 147, 149.3, false); box(all.roof, -1.6, 0.2, -35, -33, 147, 149, false); box(all.roof, 5.5, 6.6, -34, -33, 147, 148.5, false); box(all.roof, -6.8, -5.7, -34, -33, 147, 148.5, false); box(all.roof, -14.5, -13, 34, 35.2, 146, 147.4, false); box(all.roof, 12.5, 13.5, 27, 28, 146, 147.6, false) }
  }
  // the four doves of peace on their blocks, looking outwards
  for (const [x, y] of [[-20.6, A0 + 0.5], [20.6, A0 + 0.5], [-20.6, A1 - 0.5], [20.6, A1 - 0.5]]) {
    box(all.grey, x - 0.75, x + 0.75, y - 0.6, y + 0.6, Z.attic - 0.05, 146.25, false)
    dove(all.gold, x, y, 146.25, Math.sign(x), hi)
  }

  // ================= the stage house and its lantern
  stage(all, new Wall([-SX, SY0], [SX, SY0]), 146); stage(all, new Wall([SX, SY1], [-SX, SY1]), 146)
  {
    const sq: P2[] = [[-SX, SY0], [SX, SY0], [SX, SY1], [-SX, SY1]], g = grown(sq, 0.35), top: V3 = [0, CY, Z.apex]
    moulding(all.stone, sq, [[0, 153.55], [0.12, 153.65], [0.12, 154.05], [0.3, Z.stage]])
    moulding(all.roof, sq, [[0.3, Z.stage], [0.35, Z.stage], [0.35, Z.stage + 0.12]])
    g.forEach((a, i) => all.roof.tri(at(a, Z.stage + 0.12), at(g[(i + 1) % 4], Z.stage + 0.12), top))
    if (hi) for (let k = 0; k < 4; k++) { // standing seams, every 3.2 m
      const a = g[k], b = g[(k + 1) % 4], f = new Wall(a, b), h = f.w / 2, sl = (Z.apex - Z.stage - 0.12) / h
      for (let i = 1; i < 10; i++) {
        const s = (i / 10) * f.w, run = Math.min(s, f.w - s, h - 3.2), w = 0.05, u = 0.09
        const P = (ds: number, r: number, up: number) => f.at(s + ds, Z.stage + 0.12 + r * sl + up, -r)
        all.roof.quad(P(-w, 0, 0), P(0, 0, u), P(0, run, u), P(-w, run, 0)); all.roof.quad(P(0, 0, u), P(w, 0, 0), P(w, run, 0), P(0, run, u))
      }
    }
    const n = hi ? 24 : 10, r = 3.15
    turned(all.roof, 0, CY, [[r, 157.9], [r, 158.75], [r - 0.35, 158.75], [r - 0.35, 157.9]], n, true); turned(all.stone, 0, CY, [[2.1, 158.4], [2.1, 159.9], [0, 160.1]], n / 2, true)
    for (let i = 0; i < n; i++) { // open slats
      const a = (i / n) * 2 * Math.PI, u: P2 = [Math.cos(a), Math.sin(a)], v: P2 = [-u[1], u[0]], q = (x: number, y: number): P2 => [u[0] * x + v[0] * y, CY + u[1] * x + v[1] * y], w = hi ? 0.075 : 0.16
      const ring = [q(r - 0.38, -w), q(r, -w), q(r, w), q(r - 0.38, w)]
      all.roof.loft([ring.map((p) => at(p, 158.7)), ring.map((p) => at(p, 161.5))])
    }
    turned(all.roof, 0, CY, [[0, 161.45], [r + 0.12, 161.45], [r + 0.12, 161.7], [0.5, 162.7], [0.12, 162.95], [0.12, 163.55]], n, true)
    turned(all.gold, 0, CY, arr(hi ? 11 : 7, (i): P2 => { const m = hi ? 10 : 6, t = -Math.PI / 2 + (i / m) * Math.PI; return [i % m ? 0.62 * Math.cos(t) : 0, 164.1 + 0.62 * Math.sin(t)] }), hi ? 20 : 10)
    if (hi) turned(all.gold, 0, CY, [[0.07, 164.65], [0.05, 165.6], [0, 166.3]], 6)
  }

  // ================= the terraces beside the building
  {
    const t = Z.terrace, X = T - 5.7
    const west: P2[] = [[-T, S0], [-41.5, S0], [-41.5, -49.3], [-33.2, -49.3], [-33.2, S0], [-W, S0], [-W, T0], [-T, T0], [-T, -13], [-37.6, -13], [-37.6, -16.2], [-T, -16.2]]
    const ys = arr(7, (k) => -45.5 + 5.07 * k)
    const east: P2[] = [[W, S0], [T, S0], ...ys.flatMap((y): P2[] => [[T, y - 2], [X, y - 2], [X, y + 2], [T, y + 2]]), [T, T0], [W, T0]]
    for (const r of [west, east]) {
      plate(all.grey, r, t)
      r.forEach((a, i) => {
        const b = r[(i + 1) % r.length]
        if ((Math.abs(a[0]) === W && Math.abs(b[0]) === W) || (a[1] === T0 && b[1] === T0)) return
        new Wall(a, b).rect(all.grey, 0, Math.hypot(b[0] - a[0], b[1] - a[1]), Z0, t)
      })
    }
    flight(all, 'y', -49.3, S0, -41.5, -33.2, t, 116.08, false); flight(all, 'x', -37.6, -T, -16.2, -13, t, 115, false)
    for (const y of ys) flight(all, 'x', X, T, y - 2, y + 2, t, 115.92, false)
    // railings, open at every flight
    const i = 0.12, r = (a: P2, b: P2) => rail(all, at(a, t), at(b, t), 1)
    r([-T + i, -16.3], [-T + i, S0 + i]); r([-T + i, S0 + i], [-41.6, S0 + i]); r([-41.6, S0 + i], [-41.6, -49.4]); r([-33.1, -49.4], [-33.1, S0 + i]); r([-T + i, T0 - 0.1], [-T + i, -12.9]); r([-T + i, -12.9], [-37.7, -12.9]); r([-37.7, -16.3], [-T + i, -16.3])
    r([W + 0.7, S0 + i], [T - i, S0 + i]); r([T - i, S0 + i], [T - i, ys[0] - 2.1]); r([T - i, ys[6] + 2.1], [T - i, T0 - 0.1])
    for (let k = 0; k < 7; k++) for (const m of [-1, 1]) rail(all, [X + 0.1, ys[k] + m * 2.1, t], [T - i, ys[k] + m * 2.1, t], 1, 1.4)
    for (let k = 0; k < 6; k++) r([T - i, ys[k] + 2.1], [T - i, ys[k + 1] - 2.1])
  }

  const lit = (p: V3, n: V3) => {
    const [x, y] = p, z = p[2] + Z0, s = Math.abs(x)
    if (y < S0 + 0.3 && y > -57.6 && s < 16.1 && z < 130 && z > 117) return y > -57.2 ? 0.85 : 0.2 // inside the loggia, warm; its pillars dark
    if (n[2] > 0.8) return 0
    if (y < S0 + 0.3 && s < 15.8 && z >= 130) return 0.9 - (z - 130) * 0.05
    if (y < A0 + 0.5 && z > 138 && s < 22) return 0.8 - Math.max(0, z - 141) * 0.03
    if (s > 31.9 && s < 33 && y < T0 && z < 126) return Math.max(0, 0.55 - (z - 121) * 0.1) // the terraces' lanterns
    return z > 117 && z < 138 ? 0.1 : 0
  }
  return { all, lit }
}

/** A dove with raised wings, breast towards `m` along x: body, neck and head, tail, two wings in a V. */
function dove(p: Part, x: number, y: number, z: number, m: number, hi: boolean) {
  const n = hi ? 8 : 5, P = (u: number, v: number, w: number): V3 => [x + m * u, y + v, z + w]
  // the body as rings along a curved spine from the tail to the beak
  const spine: [number, number, number, number][] = [[-0.62, 0.16, 0.02, 0.1], [-0.4, 0.2, 0.09, 0.16], [-0.12, 0.3, 0.19, 0.2], [0.14, 0.46, 0.2, 0.21], [0.3, 0.68, 0.13, 0.13], [0.36, 0.84, 0.1, 0.1], [0.46, 0.93, 0.09, 0.08], [0.64, 0.92, 0.012, 0.012]]
  if (!hi) spine.splice(5, 1), spine.splice(1, 1)
  const ring = (k: number) => { const a = spine[Math.max(0, k - 1)], b = spine[Math.min(spine.length - 1, k + 1)], l = Math.hypot(b[0] - a[0], b[1] - a[1]), t = [(b[0] - a[0]) / l, (b[1] - a[1]) / l], s = spine[k]; return arr(n, (i) => { const a = (i / n) * 2 * Math.PI, c = Math.cos(a), e = Math.sin(a); return { p: P(s[0] - t[1] * e * s[2], c * (k < (hi ? 2 : 1) ? s[3] * 1.4 : s[3]), s[1] + t[0] * e * s[2]), n: [m * -t[1] * e, c, t[0] * e] as V3 } }) }
  const rs = spine.map((_, k) => ring(k))
  for (let k = 0; k + 1 < rs.length; k++) for (let i = 0; i < n; i++) { const j = (i + 1) % n, a = rs[k][i], b = rs[k][j], c = rs[k + 1][j], d = rs[k + 1][i]; p.tri(a.p, b.p, c.p, undefined, undefined, undefined, [a.n, b.n, c.n]); p.tri(a.p, c.p, d.p, undefined, undefined, undefined, [a.n, c.n, d.n]) }
  { const r = rs[0].map((q) => q.p); for (let i = 1; i + 1 < n; i++) m > 0 ? p.tri(r[0], r[i + 1], r[i]) : p.tri(r[0], r[i], r[i + 1]) } // the tail's end
  // feet
  const f = (s: number) => box(p, x + m * 0.02 - 0.05, x + m * 0.02 + 0.05, y + s * 0.09 - 0.05, y + s * 0.09 + 0.05, z, z + 0.32, false)
  if (hi) { f(1); f(-1) } else f(0)
  // wings: a blade bowed along its length, thick in the middle
  const out: P2[] = [[0.12, 0.42], [-0.02, 0.72], [-0.12, 1.12], [-0.3, 1.5], [-0.42, 1.62], [-0.5, 1.4], [-0.48, 1.0], [-0.38, 0.62], [-0.2, 0.34]]
  if (!hi) for (const i of [7, 5, 2, 0]) out.splice(i, 1)
  for (const s of [-1, 1]) {
    const lean = (w: number) => s * (0.12 + 0.28 * Math.max(0, w - 0.35)), e = out.map(([u, w]) => P(u, lean(w), w)), c = [P(-0.22, lean(0.95) + s * 0.07, 0.95), P(-0.22, lean(0.95) - s * 0.07, 0.95)]
    e.forEach((a, i) => { const b = e[(i + 1) % e.length]; for (const [q, o] of [[c[0], s], [c[1], -s]] as [V3, number][]) { const g = (b[0] - a[0]) * (q[2] - a[2]) - (b[2] - a[2]) * (q[0] - a[0]); (-g * o > 0 ? p.tri(a, b, q) : p.tri(b, a, q)) } })
  }
}

/** `cullHidden`, but the backs of the loggia's columns stay: nobody sees them from the square, but one who walks in does. */
function cullKept(parts: { part: Part }[], step: number): number {
  const inside = (p: number[], i: number) => { const x = (p[i] + p[i + 3] + p[i + 6]) / 3, z = (p[i + 1] + p[i + 4] + p[i + 7]) / 3 + Z0, y = -(p[i + 2] + p[i + 5] + p[i + 8]) / 3; return Math.abs(x) < 16.05 && y > -57.5 && y < S0 - 0.05 && z > Z.terrace + 0.05 && z < 129.15 }
  const key = (p: number[], i: number) => p.slice(i, i + 9).map((v) => v.toFixed(3)).join()
  const old = parts.map(({ part }) => { const l: { k: string; pos: number[]; nrm: number[]; uv: number[] }[] = []; for (let i = 0; i < part.pos.length; i += 9) if (inside(part.pos, i)) l.push({ k: key(part.pos, i), pos: part.pos.slice(i, i + 9), nrm: part.nrm.slice(i, i + 9), uv: part.uv.slice((i / 9) * 6, (i / 9) * 6 + 6) }); return l })
  let gone = cullHidden(parts, step)
  parts.forEach(({ part }, n) => { const have = new Set<string>(); for (let i = 0; i < part.pos.length; i += 9) have.add(key(part.pos, i)); for (const t of old[n]) if (!have.has(t.k)) { part.pos.push(...t.pos); part.nrm.push(...t.nrm); part.uv.push(...t.uv); gone-- } })
  return gone
}

if (import.meta.main) {
  mkdirSync('models', { recursive: true })
  for (const [detail, maxTris, maxBytes] of [[false, 6400, 239e3], [true, 38000, 1.445e6]] as [boolean, number, number][]) {
    if (process.env.ONLY && process.env.ONLY !== (detail ? 'detail' : 'low')) continue
    const { all, lit } = build(detail)
    all.roof.pos.push(...all.rail.pos); all.roof.nrm.push(...all.rail.nrm); all.roof.uv.push(...all.rail.uv)
    const stone = finish('oper-sandstone', 0xd9d2c5), grey = finish('oper-plinth', 0xa19a8e)
    const parts: { part: Part; material: MaterialSpec }[] = [
      { part: all.stone, material: { ...stone, floodlight: lit } },
      { part: all.grey, material: grey },
      { part: all.roof, material: { ...finish('oper-zinc', 0x949da3), doubleSided: true } },
      { part: all.glass, material: { ...PALETTE.window, color: 0x46524f } },
      { part: all.dark, material: { ...PALETTE.window, name: 'glass', color: 0x46524f } },
      { part: all.gold, material: finish('oper-gold', 0xdcc484, 0.36, 1) },
      { part: all.lamp, material: finish('neon-lantern', 0xf3e6c8, 0.6) },
    ].filter((p) => p.part.triangles > 0)
    for (const { part } of parts) for (let i = 1; i < part.pos.length; i += 3) part.pos[i] -= Z0
    const tris = () => parts.reduce((s, p) => s + p.part.triangles, 0), gone = cullKept(parts, detail ? 0.25 : 0.5), before = tris()
    const added = process.env.DRAFT ? 0 : closeUp(parts, roomFor(before, maxTris, writeGlb(ID, parts).length, maxBytes))
    const glb = writeGlb(ID, parts, { license: 'CC0-1.0' })
    writeFileSync(`models/${ID}${detail ? '.detail' : ''}.glb`, glb)
    console.log(detail ? 'detail' : 'low', tris(), 'triangles,', gone, 'hidden ones out,', added, 'closing,', glb.length, 'bytes', parts.map((p) => `${p.material.name} ${p.part.triangles}`).join(', '))
  }
}
