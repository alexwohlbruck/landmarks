/**
 * Museum fuer Kunst und Kulturgeschichte, Hansastrasse 3: the savings bank that
 * Hugo Steinbach finished in 1924, a museum since 1983. Three wings of rough
 * Ruhr sandstone round a glazed court, a concave front on the street corner and
 * the round entrance building before it. Low and detail models.
 *
 * Frame while drawing: x true east, y true north, z up, metres; bearing 0.
 * Origin 7.46309 E 51.51661 N. DATUM is 83.1 m above sea level.
 *
 * One model: way/23718610. The office house way/502308150 (with its part
 * way/1344865285) carries the same facade on to the north but is another
 * building; the walls to it stop about 0.6 m short of the shared line, because
 * the map's grid would count its edge cells as covered. The low shops
 * way/23718663 on the square stand apart. The anvil-like sculpture on the
 * square, flagpoles and the painted rhinoceros of 2007 are not part of it.
 *
 * Sources
 *  - OpenStreetMap, ODbL: way/23718610.
 *  - Geobasis NRW, dl-de/zero-2-0: surface and terrain model (1 m), true
 *    orthophoto, LoD2 solid. https://www.opengeodata.nrw.de/produkte/geobasis/
 *  - Wikimedia Commons photos (all under https://commons.wikimedia.org/wiki/File:):
 *  - Museum für Kunst und Kulturgeschichte.jpg — MOs810, CC BY 4.0, 2025-09-16
 *  - Denkmalnummer A 0292 Dortmund - Aussenansicht Museum für Kunst und
 *    Kulturgeschichte.jpg — PfauM, CC BY-SA 4.0, 2018
 *  - DO-Die Trauernden-Fritz Bagdon 01.jpg and 02.jpg, DO-Museum für Kunst und
 *    Kulturgeschichte Eingang.jpg — Dat doris, CC BY-SA 4.0, 2017
 *  - Platz von Amiens, Dortmund.jpg — Gerd Fahrenhorst, CC BY 4.0, 2016
 *  - Dortmund - Museum für Kunst und Kulturgeschichte.jpg — Fred Romero, CC BY 2.0
 *  - Dortmund Museum KuKG.jpg — Lucas Kaufmann, CC BY-SA 3.0
 *  - Dortmund Museum Kunst Kulturgeschichte Detail IMGP8277.jpg and Dortmund
 *    Museum Kunst Kulturgeschichte IMGP8258.jpg, IMGP8267.jpg, IMGP8282.jpg — Smial, CC BY-SA 2.0 de, 2007
 *  - MKK-IMG 2369.jpg, MKK-IMG 2372 Kopie.jpg — Mathias Bigge, CC BY-SA 2.5
 *
 * Measured (surface model, a.s.l.): parapets of the corner towers 107.6, ridges
 *    114.8, flat roof inside them 114.7, court roofs 102.4, glass cone 100.1 to
 *    103.8, entrance building 95.0, lift house 113.5; plan of both concave
 *    corners, the glazed bows on the ground floor, the piers of the entrance.
 * Counted in photos: 5 bays to the square, 4 to the south, 3 window strips in
 *    each tower, 7 windows in the concave front, 3 in each bay of the entrance.
 * Estimated: storey heights (scaled from the photo of the west side), 6 bays on
 *    Hansastrasse (only the southern half is in photos; trees hide the rest).
 * Not seen in any photo: the court walls and their windows, the north half of
 *    Hansastrasse and its shops, the west bay of the entrance building.
 * The roof follows the photos since 2016: red tiles and no dormers, where the
 *    photos of 2006 and 2007 show brown tiles and a row of dormers.
 *
 * Night: windows glow, the glass cone stays dark; no night photo was found.
 * Ground: y = 0 is the lowest map terrain under the building.
 */
import { Part, writeGlb, type MaterialSpec, type V3 } from './mesh'
import { PALETTE, finish } from './palette'
import { type XY, type Face, type Rect, at, bar, box, earclip, face, flat, panel, poly, reveal, wall } from './dortmund-opernhaus'
import { type Pt, Pen, strokes } from './lettering'
import { writeFileSync } from 'node:fs'

// ===== Heights above the datum ==============================================
const TOP = 24.5, EAVE = 23.9, RIDGE = 31.7, INNER = 26.4, SHELF = 27.3, LIFT = 30.4
const COURT = 16.5, WEDGE = 19.3, WELL = 5.2, DRUM = 11.9
const SILL = 4.6, STRING0 = 20.8, STRING1 = 21.5
/** Windows of the tower strips, storey by storey. */
const LEVELS: [number, number][] = [[4.6, 9.4], [11.3, 13.1], [14.7, 16.5], [18.1, 20.1]]

// ===== Plan =================================================================
const SW0: XY = [-24, -11.4], SW1: XY = [-18.6, -15.6], SE0: XY = [8.7, -15.4], SE1: XY = [16.8, -3.3]
const NE: XY = [4.1, 28.95], NW: XY = [-30.2, 17.1], NW2: XY = [-19.7, 19.6]
const HOLLOW: XY = [19.5, -13.85], RH = 10.9 // centre and radius of the concave front
const COURTC: XY = [-7.35, 4.3], RC = 8.5, RR = 12.9 // glazed court, ring roof round it
const DC: XY = [12.9, -9.6], RD = 5.2 // round entrance building
const INSET = 0.95, BOSS = 0.07

const rad = (d: number) => (d * Math.PI) / 180
const pol = (c: XY, deg: number, r: number): XY => [c[0] + r * Math.cos(rad(deg)), c[1] + r * Math.sin(rad(deg))]
const mix = (a: XY, b: XY, k: number): XY => [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k]
const cross2 = (a: XY, b: XY) => a[0] * b[1] - a[1] * b[0]
/** An open line of wall points moved out by d (building on the left). */
function shift(p: XY[], d: number): XY[] {
  return p.map((q: XY, i: number): XY => {
    const F = i ? face(p[i - 1], q) : face(q, p[1]), G = i + 1 < p.length ? face(q, p[i + 1]) : F
    const m: XY = [F.n[0] + G.n[0], F.n[1] + G.n[1]], k = (2 * d) / (m[0] * m[0] + m[1] * m[1])
    return [q[0] + m[0] * k, q[1] + m[1] * k]
  })
}

export function build(detail: boolean): [Part, MaterialSpec][] {
  const stone = new Part(), lime = new Part(), window = new Part(), tile = new Part(), roof = new Part(), dark = new Part()

  // ----- tools --------------------------------------------------------------
  /** A moulding along an open line, from d0 to d1 off the wall; back 'K' closes it behind down to zb. */
  const band = (part: Part, p: XY[], z0: number, z1: number, d0: number, d1: number, o: { zb?: number; ends?: string; noBottom?: boolean } = {}) => {
    const a = shift(p, d0), b = shift(p, d1), ends = o.ends ?? 'lr'
    for (let i = 0; i + 1 < p.length; i++) {
      const n = face(p[i], p[i + 1]).n
      poly(part, [at(b[i], z0), at(b[i + 1], z0), at(b[i + 1], z1), at(b[i], z1)], [n[0], n[1], 0])
      poly(part, [at(a[i], z1), at(a[i + 1], z1), at(b[i + 1], z1), at(b[i], z1)], [0, 0, 1])
      if (!o.noBottom) poly(part, [at(a[i], z0), at(a[i + 1], z0), at(b[i + 1], z0), at(b[i], z0)], [0, 0, -1])
      if (o.zb !== undefined) poly(part, [at(a[i], o.zb), at(a[i + 1], o.zb), at(a[i + 1], z1), at(a[i], z1)], [-n[0], -n[1], 0])
    }
    const m = p.length - 1, t0 = face(p[0], p[1]).t, t1 = face(p[m - 1], p[m]).t
    if (ends.includes('l')) poly(part, [at(a[0], z0), at(b[0], z0), at(b[0], z1), at(a[0], z1)], [-t0[0], -t0[1], 0])
    if (ends.includes('r')) poly(part, [at(a[m], z0), at(b[m], z0), at(b[m], z1), at(a[m], z1)], [t1[0], t1[1], 0])
  }
  /** How far the plane behind the bossed courses stops before a corner. */
  const turn = (F: Face, G?: Face) => G ? BOSS * Math.tan(Math.asin(Math.max(-1, Math.min(1, cross2(F.t, G.t)))) / 2) : 0
  /**
   * Rough sandstone. Low: a plain wall. Detail: courses standing BOSS in front of
   * the joints. `smooth` are strips without courses, `prev`/`next` the walls round the corner.
   */
  const rustic = (F: Face, s0: number, s1: number, z0: number, z1: number, holes: Rect[], o: { smooth?: Rect[]; prev?: Face; next?: Face } = {}) => {
    if (!detail) { wall(stone, F, s0, s1, z0, z1, holes, 0); return }
    wall(stone, F, s0 + turn(F, o.prev) * (o.prev ? -1 : 0) , s1 - turn(F, o.next), z0, z1, holes, -BOSS)
    const pitch = 0.62, shut = [...holes, ...(o.smooth ?? [])]
    for (let z = 1.15; z + 0.5 < z1; z += pitch) {
      const a = z, b = z + pitch - 0.1
      if (b > STRING0 && a < STRING1) continue
      if (b > 4.3 && a < SILL) continue
      let s = s0
      const cut = shut.filter((h: Rect) => h.z0 < b - 0.02 && h.z1 > a + 0.02).sort((p: Rect, q: Rect) => p.s0 - q.s0)
      for (const h of [...cut, { s0: s1, s1: s1, z0: 0, z1: 0 }]) {
        if (h.s0 - s > 0.12) box(stone, F, s, h.s0, a, b, -BOSS, 0, (s === s0 && o.prev ? 'l' : '') + (h.s0 === s1 && o.next ? 'r' : ''))
        s = Math.max(s, h.s1)
      }
    }
  }
  const front = detail ? -BOSS : 0
  /** Reveal and glass of an opening. */
  const pane = (part: Part, F: Face, h: Rect, dg: number, d1: number, glass: Part = window) => { reveal(part, F, h, dg, d1); panel(glass, F, h, dg) }
  /** Small window: a recessed opening in the detail model, a flat pane on the wall in the low one. */
  const small = (F: Face, h: Rect, dg: number, d: number, holes: Rect[], frame: Part = stone) => { if (detail) { holes.push(h); pane(frame, F, h, dg, d) } else panel(window, F, h, d + 0.07) }
  /** Narrow window strips from storey to storey, with stone between the windows. */
  const strips = (F: Face, c: number, holes: Rect[]) => {
    for (const k of [-1, 0, 1]) {
      const h = { s0: c + k * 0.75 - 0.25, s1: c + k * 0.75 + 0.25, z0: SILL, z1: 20.1 }, up = { ...h, z0: 21.9, z1: 23.35 }
      holes.push(h); pane(stone, F, h, -0.34, front); small(F, up, -0.34, front, holes)
      for (let i = 0; i + 1 < LEVELS.length; i++) {
        const z0 = LEVELS[i][1], z1 = LEVELS[i + 1][0]
        if (detail) box(stone, F, h.s0, h.s1, z0, z1, -0.34, -0.2, 'lr'); else panel(stone, F, { ...h, z0, z1 }, -0.27)
      }
      if (detail) { box(dark, F, h.s0, h.s1, 6.95, 7.07, -0.34, -0.27, 'lr') }
    }
  }
  const stripZone = (c: number): Rect[] => [{ s0: c - 1.15, s1: c + 1.15, z0: SILL, z1: 20.1 }, { s0: c - 1.15, s1: c + 1.15, z0: 21.9, z1: 23.35 }]
  /** A corner tower on a straight front. */
  const tower = (F: Face, s0: number, s1: number, o: { prev?: Face; next?: Face; ground?: Rect[]; door?: Rect }) => {
    const c = (s0 + s1) / 2, holes: Rect[] = []
    strips(F, c, holes)
    for (const g of o.ground ?? [{ s0: c - 1.05, s1: c - 0.25, z0: 1.4, z1: 3.3 }, { s0: c + 0.25, s1: c + 1.05, z0: 1.4, z1: 3.3 }]) {
      small(F, g, -0.34, front, holes)
      if (detail && !o.door) { // window grilles
        for (let i = 1; i < 4; i++) { const s = g.s0 + ((g.s1 - g.s0) * i) / 4; box(dark, F, s - 0.02, s + 0.02, g.z0, g.z1, -0.2, -0.15, 'tbK') }
        box(dark, F, g.s0, g.s1, 2.3, 2.36, -0.22, -0.14, 'lrK')
      }
    }
    if (o.door) { holes.push(o.door); pane(stone, F, o.door, -0.5, front, dark) ; box(stone, F, o.door.s0 - 0.3, o.door.s1 + 0.3, o.door.z1 + 0.02, o.door.z1 + 0.75, front, 0.14) }
    rustic(F, s0, s1, 0, TOP - 0.2, holes, { smooth: stripZone(c), prev: o.prev, next: o.next })
  }
  /** Side of a tower where it steps out of the bays; m = 1 looks along the wall. */
  const cheek = (F: Face, s: number, m: number) => poly(stone, [F.P(s, 0, -0.95), F.P(s, 0, front), F.P(s, TOP - 0.2, front), F.P(s, TOP - 0.2, -0.95)], [F.t[0] * m, F.t[1] * m, 0])
  /** The bays between two towers. */
  const bays = (F: Face, s0: number, s1: number, n: number, top: number, ground: Rect[]) => {
    const w = (s1 - s0) / n, D = -0.5, G = -0.8, AT = -0.38
    // ground floor and its sill band
    wall(stone, F, s0, s1, 0, 4.35, ground, -0.15)
    for (const g of ground) {
      pane(stone, F, g, -0.55, -0.15)
      const m = Math.round((g.s1 - g.s0) / 1.2)
      if (detail) { for (let i = 1; i < m; i++) { const s = g.s0 + ((g.s1 - g.s0) * i) / m; box(dark, F, s - 0.04, s + 0.04, g.z0, g.z1, -0.55, -0.47, 'tb') } box(dark, F, g.s0, g.s1, g.z1 - 0.62, g.z1 - 0.54, -0.55, -0.46, 'lr') }
    }
    box(stone, F, s0, s1, 4.3, SILL, D, -0.02, 'lr')
    const holes: Rect[] = [], attic: Rect[] = []
    for (let i = 0; i < n; i++) {
      const c = s0 + w * (i + 0.5), hw = (w - 1) / 2
      const big = { s0: c - hw, s1: c + hw, z0: SILL + 0.15, z1: 9.75 }
      holes.push(big); pane(stone, F, big, G, D)
      const b = detail ? 0.06 : 0.09
      for (const k of [-1, 1]) if (detail) box(dark, F, c + (k * hw) / 3 - b, c + (k * hw) / 3 + b, big.z0, big.z1, G, G + 0.1, 'tb'); else panel(dark, F, { ...big, s0: c + (k * hw) / 3 - b, s1: c + (k * hw) / 3 + b }, G + 0.1)
      if (detail) box(dark, F, big.s0, big.s1, 7.1 - b, 7.1 + b, G, G + 0.08, 'lr'); else panel(dark, F, { ...big, z0: 7.1 - b, z1: 7.1 + b }, G + 0.1)
      if (detail) { box(dark, F, big.s0, big.s0 + 0.1, big.z0, big.z1, G, G + 0.09, 'tbl'); box(dark, F, big.s1 - 0.1, big.s1, big.z0, big.z1, G, G + 0.09, 'tbr') }
      for (const [z0, z1] of [LEVELS[1], LEVELS[2]]) for (const k of [-1, 1]) { const h = { s0: c + k * hw * 0.55 - hw * 0.34, s1: c + k * hw * 0.55 + hw * 0.34, z0, z1 }; small(F, h, G, D, holes) }
      for (let k = 0; k < top; k++) { const p = (2 * hw) / top, m = c - hw + p * (k + 0.5), h = { s0: m - p * 0.36, s1: m + p * 0.36, z0: 18.1, z1: 19.9 }; small(F, h, G, D, holes) }
      // cornice on small blocks under the top windows
      box(stone, F, c - hw, c + hw, 17.45, 17.85, D, -0.24)
      if (detail) { const m = Math.round((2 * hw) / 0.36); for (let k = 0; k < m; k++) { const s = c - hw + ((2 * hw) * (k + 0.5)) / m; box(stone, F, s - 0.09, s + 0.09, 17.22, 17.45, D, -0.3, 't') } box(stone, F, c - hw, c + hw, 10.65, 10.85, D, D + 0.1); box(stone, F, c - hw, c + hw, 20.1, 20.25, D, D + 0.12) }
      const m = detail ? 4 : 2, p = w / m
      for (let k = 0; k < m; k++) { const q = s0 + w * i + p * (k + 0.5), h = { s0: q - p * 0.24, s1: q + p * 0.24, z0: 21.75, z1: 23 }; small(F, h, -0.68, AT, attic) }
      if (i) { // pilasters with capped heads
        const s = s0 + w * i
        box(stone, F, s - 0.5, s + 0.5, SILL, 20.35, D, -0.1, 'tb')
        box(stone, F, s - 0.56, s + 0.56, 20.35, 20.75, D, 0)
      }
    }
    wall(stone, F, s0, s1, SILL, 20.75, holes, D)
    box(stone, F, s0, s1, 20.55, 20.95, -0.7, -0.2, 'lr')
    wall(stone, F, s0, s1, 20.95, 23.45, attic, AT)
    box(roof, F, s0, s1, 23.42, EAVE, -INSET, -0.12, 'lr')
  }
  /** Glazed bow of the ground floor along the points p, with a sign band. */
  const bow = (F: Face, p: XY[], sign?: string) => {
    const zg = 3.05, zt = 3.8
    for (let i = 0; i + 1 < p.length; i++) {
      const G = face(p[i], p[i + 1])
      panel(dark, G, { s0: 0, s1: G.L, z0: 0, z1: 0.3 }, 0.0); panel(window, G, { s0: 0, s1: G.L, z0: 0.3, z1: zg }, 0)
      const m = Math.max(1, Math.round(G.L / (detail ? 1.15 : 2.3)))
      for (let k = i ? 0 : 1; k < m; k++) { const s = (G.L * k) / m, b = detail ? 0.04 : 0.07; box(dark, G, s - b, s + b, 0.3, zg, 0, 0.07, 'tb' + (detail ? '' : 'lr')) }
    }
    band(dark, p, zg, zt, 0, 0.12)
    flat(dark, p, zt)
    if (sign && detail) {
      // the longest piece of the band carries the name
      let best = 1, L = 0
      for (let i = 0; i + 1 < p.length; i++) { const l = Math.hypot(p[i + 1][0] - p[i][0], p[i + 1][1] - p[i][1]); if (l > L) { L = l; best = i } }
      const H = face(p[best], p[best + 1])
      word(roof, sign, Math.min(L - 0.3, 6.4), 0.34, 0.045, (u: number, v: number, w: number): V3 => H.P(H.L / 2 + u, zg + 0.22 + v, 0.12 + w))
    }
  }

  // ===== Outer walls ========================================================
  const FS = face(SW1, SE0), FE = face(SE1, NE), FW = face(NW, SW0)
  // concave south-east front: three plain pieces, seven with windows, three plain
  const a0 = 188.17, a1 = 104.35, am = (a0 + a1) / 2, step = 6.05, nPlain = detail ? 3 : 2
  const angles = [...Array.from({ length: nPlain }, (_: unknown, i: number) => a0 + ((am + 3.5 * step - a0) * i) / nPlain), ...Array.from({ length: 8 }, (_: unknown, i: number) => am + (3.5 - i) * step), ...Array.from({ length: nPlain }, (_: unknown, i: number) => am - 3.5 * step + ((a1 - am + 3.5 * step) * (i + 1)) / nPlain)]
  const hollow = angles.map((a: number, i: number): XY => i === 0 ? SE0 : i === angles.length - 1 ? SE1 : pol(HOLLOW, a, RH))
  // concave south-west corner: the middle piece carries the windows
  const cm = mix(SW0, SW1, 0.5), FC = face(SW0, SW1), sag = 0.75, half = FC.L / 2, RS = (half * half + sag * sag) / (2 * sag)
  const cs: XY = [cm[0] + FC.n[0] * (RS - sag), cm[1] + FC.n[1] * (RS - sag)]
  const niche = [-1, -0.68, -0.36, 0.36, 0.68, 1].map((k: number): XY => { if (Math.abs(k) === 1) return k < 0 ? SW0 : SW1; const u = k * half, d = Math.sqrt(RS * RS - u * u); return [cs[0] + FC.t[0] * u - FC.n[0] * d, cs[1] + FC.t[1] * u - FC.n[1] * d] })
  const SHOLLOW = hollow.slice(0, -1).map((p: XY, i: number) => face(p, hollow[i + 1])), SNICHE = niche.slice(0, -1).map((p: XY, i: number) => face(p, niche[i + 1]))
  const S0 = 4.7, S1 = 22.1, E0 = 5.1, E1 = 29.7, W0 = 4.6, W1 = 24.1

  tower(FS, 0, S0, { prev: SNICHE[4] }); tower(FS, S1, FS.L, { next: SHOLLOW[0] })
  tower(FE, 0, E0, { prev: SHOLLOW[SHOLLOW.length - 1], ground: [{ s0: 3.1, s1: 4, z0: 1.4, z1: 3.1 }], door: { s0: 1, s1: 2.3, z0: 0.12, z1: 2.5 } }); tower(FE, E1, FE.L, {})
  tower(FW, 0, W0, { ground: [] }); tower(FW, W1, FW.L, { next: SNICHE[0] })
  cheek(FS, S0, 1); cheek(FS, S1, -1); cheek(FE, E0, 1); cheek(FE, E1, -1); cheek(FW, W0, 1); cheek(FW, W1, -1)
  bays(FS, S0, S1, 4, 3, [{ s0: 17.6, s1: 19, z0: 0.15, z1: 3 }, { s0: 19.7, s1: 21.4, z0: 0.9, z1: 3 }])
  bays(FE, E0, E1, 6, 2, [{ s0: 5.8, s1: 8.4, z0: 0.3, z1: 3.3 }, { s0: 22.1, s1: 25.1, z0: 0.3, z1: 3.3 }, { s0: 26.1, s1: 29, z0: 0.3, z1: 3.3 }])
  bays(FW, W0, W1, 5, 3, [{ s0: 5.4, s1: 7, z0: 0.55, z1: 3.1 }])
  // ground-floor bows: the points are the building outline of the land register
  const on = (F: Face, s: number): XY => { const p = F.P(s, 0, -0.15); return [p[0], p[1]] }
  bow(FS, [on(FS, 5.9), [-10.6, -16.2], [-8.4, -16.5], [-5.6, -16.45], [-3.7, -16.2], on(FS, 16.9)], 'Museum für Kunst und Kulturgeschichte')
  bow(FE, [on(FE, 9), [13.3, 7.4], [12.2, 11.5], [10.5, 14.6], on(FE, 21.4)])
  bow(FW, [on(FW, 9.1), [-28.45, 5.9], [-28.2, 1.9], [-26.9, -2.4], on(FW, 23)], 'Museum für Kunst und Kulturgeschichte')

  // the concave front over the entrance
  SHOLLOW.forEach((F: Face, i: number) => {
    const prev = i ? SHOLLOW[i - 1] : FS, next = i + 1 < SHOLLOW.length ? SHOLLOW[i + 1] : FE, mid = i >= nPlain && i < nPlain + 7
    if (!mid) { rustic(F, 0, F.L, 0, TOP - 0.2, [], { prev, next }); return }
    const c = F.L / 2, h = { s0: c - 0.31, s1: c + 0.31, z0: 12.1, z1: 20.1 }, up = { ...h, z0: 21.9, z1: 23.35 }, mine = [h]
    small(F, up, -0.38, front, mine)
    if (detail) rustic(F, 0, F.L, 0, TOP - 0.2, mine, { prev, next, smooth: [{ s0: 0, s1: F.L, z0: 0, z1: 11 }] }); else wall(stone, F, 0, F.L, 0, TOP - 0.2, mine, 0)
    pane(stone, F, h, -0.38, front)
    for (const [z0, z1] of detail ? [[13.3, 14.1], [15, 15.1], [16.7, 17.5], [18.4, 18.5]] : [[13.3, 14.1], [16.7, 17.5]]) if (detail) box(dark, F, h.s0, h.s1, z0, z1, -0.38, -0.3, 'lr'); else panel(dark, F, { ...h, z0, z1 }, -0.31)
  })
  // the concave corner to the square
  SNICHE.forEach((F: Face, i: number) => {
    const o = { prev: i ? SNICHE[i - 1] : FW, next: i < 4 ? SNICHE[i + 1] : FS }
    if (i !== 2) { rustic(F, 0, F.L, 0, TOP - 0.2, [], o); return }
    const holes: Rect[] = []; strips(F, F.L / 2, holes)
    rustic(F, 0, F.L, 0, TOP - 0.2, holes, { ...o, smooth: stripZone(F.L / 2) })
  })
  // plinth, sill band, string course and coping run round the towers
  const pt = (F: Face, s: number): XY => { const p = F.P(s, 0, 0); return [p[0], p[1]] }
  const runs: XY[][] = [[pt(FW, W1), ...niche, pt(FS, S0)], [pt(FS, S1), ...hollow, pt(FE, E0)], [NW, pt(FW, W0)], [pt(FE, E1), NE]]
  runs.forEach((p: XY[]) => {
    band(stone, p, STRING0, STRING1, front, 0.13)
    if (detail) { band(stone, p, STRING1, STRING1 + 0.12, front, 0.06); band(stone, p, 4.3, SILL, front, 0.06) }
    band(stone, p, TOP - 0.2, TOP, -INSET, 0.07, { zb: EAVE - 0.05 })
    if (detail) band(roof, p, TOP, TOP + 0.06, -INSET + 0.03, 0.12)
  })
  const PL = 0.95
  // the ground rises to 0.8 at the corner to the square
  for (const p of [runs[0], runs[2], runs[3]]) band(lime, p, 0, p === runs[0] ? 1.35 : PL, front, 0.1, { noBottom: true })
  for (const p of [[pt(FS, S1), SE0, hollow[1]], [hollow[hollow.length - 2], SE1, pt(FE, 0.98)], [pt(FE, 2.32), pt(FE, E0)]]) band(lime, p, 0, PL, front, 0.1, { noBottom: true })

  // ===== Porch on the corner to the square ==================================
  {
    const c = FC.L / 2, r: Rect = { s0: c - 0.75, s1: c + 0.75, z0: 1.75, z1: 3.75 }
    // podium with a solid balustrade, steps down to the south
    box(lime, FC, 0.35, FC.L - 0.6, 0, 1.75, -0.6, 1.55)
    band(lime, [pt2(FC, 0.35, 1.55), pt2(FC, FC.L - 0.6, 1.55)], 1.75, 2.2, -0.25, 0, { zb: 1.75, noBottom: true })
    if (detail) for (let i = 0; i < 5; i++) box(lime, FC, FC.L - 0.6 + i * 0.3, FC.L - 0.3 + i * 0.3, 0, 1.5 - i * 0.25, 0.35, 1.5, 'lb')
    else box(lime, FC, FC.L - 0.6, FC.L + 0.6, 0, 0.9, 0.35, 1.5, 'lb')
    wall(lime, FC, c - 1.75, c + 1.75, 1.75, 4.6, [r], 0.3); pane(lime, FC, r, -0.25, 0.3, dark)
    box(lime, FC, c - 1.75, c + 1.75, 1.75, 4.6, -0.95, 0.3, 'fbt'); box(lime, FC, c - 1.85, c + 1.85, 4.6, 4.8, -0.9, 0.4)
    const rail = detail ? 5 : 0
    for (let i = 0; i <= rail && detail; i++) { const s = 0.6 + ((FC.L - 1.5) * i) / rail; bar(dark, FC.P(s, 2.15, 1.42), FC.P(s, 2.75, 1.42), 0.05) }
    if (detail) bar(dark, FC.P(0.5, 2.75, 1.42), FC.P(FC.L - 0.8, 2.75, 1.42), 0.06)
  }
  function pt2(F: Face, s: number, d: number): XY { const p = F.P(s, 0, d); return [p[0], p[1]] }

  // ===== Round entrance building ============================================
  {
    const piers = [-126, -89, -51.5, -16, 21, 57], hw = 5.25
    const chain = (b0: number, b1: number, n: number, r = RD) => Array.from({ length: n + 1 }, (_: unknown, i: number) => pol(DC, b0 + ((b1 - b0) * i) / n, r))
    const top = DRUM - 0.35
    const rim = (p: XY[], ends: string) => { band(lime, p, top, DRUM, -0.4, 0.12, { zb: 11.1, ends }); if (detail) band(roof, p, DRUM, DRUM + 0.05, -0.43, 0.16, { ends }) }
    // the two pieces that run into the concave front
    for (const [b0, b1] of [[-147, -126 - hw + 0.4], [57 + hw - 0.4, 82]]) { const p = chain(b0, b1, 2); for (let i = 0; i < 2; i++) { const F = face(p[i], p[i + 1]); panel(lime, F, { s0: 0, s1: F.L, z0: 0, z1: top }, 0) } rim(p, '') }
    for (let k = 0; k < 5; k++) {
      const b0 = piers[k] + hw - 0.4, b1 = piers[k + 1] - hw + 0.4, p = chain(b0, b1, 3), kind = k === 0 ? 'plain' : k === 4 ? 'niche' : k === 2 ? 'eagle' : 'gate'
      const zb = kind === 'niche' ? 0.55 : 0.12, zt = kind === 'niche' ? 5.55 : 5.75, m = 0.22
      const Fs = [0, 1, 2].map((i: number) => face(p[i], p[i + 1]))
      Fs.forEach((F: Face, i: number) => {
        const w = { s0: F.L / 2 - 0.27, s1: F.L / 2 + 0.27, z0: 8.35, z1: 10.2 }, holes: Rect[] = []
        small(F, w, -0.4, 0, holes, lime)
        if (detail) box(dark, F, w.s0 - 0.03, w.s1 + 0.03, w.z0 - 0.05, w.z0 + 0.04, -0.36, 0.05)
        if (kind !== 'plain') holes.push({ s0: i === 0 ? m : 0, s1: i === 2 ? F.L - m : F.L, z0: zb, z1: zt })
        wall(lime, F, 0, F.L, 0, top, holes, 0)
      })
      rim(p, '')
      if (kind === 'plain') continue
      const q0 = Fs[0].P(m, 0, 0), q1 = Fs[2].P(Fs[2].L - m, 0, 0), mouth: XY[] = [[q0[0], q0[1]], p[1], p[2], [q1[0], q1[1]]], C = face(mouth[0], mouth[3]), ca = (b0 + b1) / 2
      const inward = (d: number): XY[] => [mouth[0], mouth[1], mouth[2], mouth[3], pt2(C, C.L, -d), pt2(C, 0, -d)]
      const jamb = (s: number, sg: number, d: number) => poly(lime, [C.P(s, zb, -d), C.P(s, zb, 0), C.P(s, zt, 0), C.P(s, zt, -d)], [C.t[0] * sg, C.t[1] * sg, 0])
      if (kind === 'niche') {
        // fluted half-round niche with the two mourners
        const n = detail ? 16 : 6, r = C.L / 2 - 0.08, D = 0.25, o = pt2(C, C.L / 2, -D)
        const arc = Array.from({ length: n + 1 }, (_: unknown, i: number): XY => { const a = (Math.PI * i) / n, q = r - (detail && i % 2 ? 0.07 : 0); return [o[0] + C.t[0] * q * -Math.cos(a) - C.n[0] * q * Math.sin(a), o[1] + C.t[1] * q * -Math.cos(a) - C.n[1] * q * Math.sin(a)] })
        jamb(0, 1, D); jamb(C.L, -1, D)
        for (const [u, v] of [[0, C.L / 2 - r], [C.L / 2 + r, C.L]]) panel(lime, C, { s0: u, s1: v, z0: zb, z1: zt }, -D)
        for (let i = 0; i < n; i++) poly(lime, [at(arc[i], zb), at(arc[i + 1], zb), at(arc[i + 1], zt), at(arc[i], zt)], [o[0] - (arc[i][0] + arc[i + 1][0]) / 2, o[1] - (arc[i][1] + arc[i + 1][1]) / 2, 0])
        const plan = [...mouth, pt2(C, C.L, -D), ...arc.slice().reverse(), pt2(C, 0, -D)]
        flat(lime, plan, zb); flat(lime, plan, zt, false)
        mourners(C)
        if (detail) ['WUCHTEND UND WEH', 'WIE EIN ALP LASTET DIE', 'NOT AUF DEM VOLKE'].forEach((t: string, i: number) => word(lime, t, 2.05, 0.27, 0.06, arcPlace(ca, 6.7 - i * 0.4)))
        band(lime, [pol(DC, b0, RD), ...p.slice(1, 3), pol(DC, b1, RD)], 0, 0.47, -0.05, 0.35, { noBottom: true })
        continue
      }
      const D = 0.65
      jamb(0, 1, D); jamb(C.L, -1, D)
      flat(lime, inward(D), zb); flat(lime, inward(D), zt, false)
      panel(window, C, { s0: 0, s1: C.L, z0: zb, z1: zt }, -D)
      // wrought-iron gates
      const g = 0.12, L = C.L, bars = detail ? 9 : 4, zg = kind === 'eagle' ? 3.45 : zt, t = detail ? 0.028 : 0.05
      for (let i = 0; i <= bars; i++) { const s = 0.05 + ((L - 0.1) * i) / bars, th = i === bars / 2 || i === 0 || i === bars ? t * 1.5 : t; box(dark, C, s - th, s + th, zb, zg, -g - 0.06, -g, 'tbK') }
      const rails = detail ? [0.55, 1.75, 2.1, ...(kind === 'gate' ? [4.1, 5.1] : [3.15])] : [2]
      for (const z of rails) box(dark, C, 0, L, z - 0.035, z + 0.035, -g - 0.09, -g + 0.03, 'lrK')
      if (detail) {
        const pen = new Pen()
        for (const z of [0.86, 2.42, ...(kind === 'gate' ? [4.6, 5.42] : [2.85])]) for (let i = 0; i < 4; i++) pen.circle([L * (i + 0.5) / 4, z], 0.17, 0.13, 6)
        pen.circle([L / 2, 1.92], 0.2, 0.2, 10)
        strokes(dark, pen.paths, { width: 0.035, depth: 0.05, back: true, place: (u: number, v: number, w: number): V3 => C.P(u, v, -g - 0.02 + w) })
      }
      if (kind === 'eagle') {
        box(dark, C, 0, L, 3.45, 3.85, -0.3, -0.02, 'lrK')
        eagle((u: number, v: number, w: number): V3 => C.P(L / 2 + u, 3.88 + v, -0.16 + w), L / 2)
      }
      // glass plates with the name and the museum's sign
      const s0 = 0.1
      p.slice(0, 3).forEach((_: XY, i: number) => { const F = Fs[i]; box(roof, F, i ? 0 : s0, i === 2 ? F.L - s0 : F.L, 6, 7.1, 0.06, 0.1, (i ? 'l' : '') + (i < 2 ? 'r' : '') + 'K') })
      if (detail && kind === 'eagle') { word(dark, 'Museum für Kunst', 1.55, 0.27, 0.036, arcPlace(ca, 6.62, 0.1)); word(dark, 'und Kulturgeschichte', 1.95, 0.27, 0.036, arcPlace(ca, 6.2, 0.1)) }
      if (kind === 'gate') { const F = Fs[1], c = F.L / 2; for (const k of detail ? [-1, 0, 1] : [0]) box(dark, F, c + k * 0.17 - (detail ? 0.055 : 0.2), c + k * 0.17 + (detail ? 0.055 : 0.2), 6.15, 6.9, 0.1, 0.18); if (detail) box(dark, F, c - 0.225, c + 0.225, 6.9, 7.02, 0.1, 0.18) }
    }
    piers.forEach((a: number, i: number) => {
      const c = pol(DC, a, RD), tx: XY = [-Math.sin(rad(a)), Math.cos(rad(a))], F = face([c[0] - tx[0] * 0.5, c[1] - tx[1] * 0.5], [c[0] + tx[0] * 0.5, c[1] + tx[1] * 0.5]), out = i === 0 || i === 5 ? 0.45 : 0.62
      box(lime, F, 0, 1, 0, 12.4, -0.5, out, 'tb'); poly(lime, [F.P(0, DRUM - 0.8, -0.5), F.P(1, DRUM - 0.8, -0.5), F.P(1, 12.4, -0.5), F.P(0, 12.4, -0.5)], [-F.n[0], -F.n[1], 0])
      box(roof, F, -0.06, 1.06, 12.4, 12.5, -0.56, out + 0.06, 'K')
      box(lime, F, -0.07, 1.07, 0, 0.85, -0.2, out + 0.09, 'b')
      if (detail && (i === 2 || i === 3)) box(roof, F, 0.12, 0.88, 1.5, 3.3, out, out + 0.05, 'b')
    })
    const disc = (r: number, n: number) => Array.from({ length: n }, (_: unknown, i: number) => pol(DC, (360 * i) / n, r))
    flat(roof, disc(RD - 0.3, 24), 11.12)
    const drum2 = (part: Part, r: number, z0: number, z1: number, n: number) => { const p = disc(r, n); p.forEach((q: XY, i: number) => { const F = face(q, p[(i + 1) % n]); panel(part, F, { s0: 0, s1: F.L, z0, z1 }, 0) }); flat(part, p, z1) }
    drum2(roof, 2.3, 11.12, 11.55, detail ? 20 : 12); drum2(dark, 1.1, 11.55, 11.95, detail ? 16 : 10)

    function arcPlace(centre: number, z: number, d = 0) { return (u: number, v: number, w: number): V3 => { const q = pol(DC, centre + (u / RD) * (180 / Math.PI), RD * Math.cos(rad(4.6)) + 0.012 + d + w); return at(q, z + v) } }
  }

  /** The bank's iron eagle over the middle gate; u from the middle, v up from the beam. */
  function eagle(place: (u: number, v: number, w: number) => V3, hw: number) {
    const k = hw / 1.12, pen = new Pen(), thick = new Pen()
    for (const m of [-1, 1]) {
      thick.moveTo([m * 0.62 * k, 1.75]).quadTo([m * 0.62 * k, 0.98], [0, 1], detail ? 5 : 2)
      const n = detail ? 6 : 3
      for (let i = 0; i < n; i++) { const f = i / (n - 1), a: Pt = [m * (0.62 - 0.4 * f * f) * k, 1.55 - 0.52 * f], b: Pt = [m * (1.02 - 0.5 * f * f) * k, 1.52 - 1.0 * f]; pen.moveTo(a).quadTo([(a[0] + b[0]) / 2, b[1]], b, detail ? 3 : 1) }
      pen.moveTo([m * 0.08, 0.5]).lineTo([m * 0.42 * k, 0.36]).lineTo([m * 0.72 * k, 0.3])
      pen.moveTo([m * 0.06, 0.4]).quadTo([m * 0.1, 0.12], [m * 0.42 * k, 0.1], detail ? 3 : 1)
    }
    const P = (paths: Pt[][], width: number, depth: number) => strokes(dark, paths, { width, depth, back: true, place })
    P(pen.paths, detail ? 0.12 : 0.17, 0.08); P(thick.paths, 0.17, 0.12)
    P([[[0, 1.1], [0, 0.62], [0, 0.06]]], 0.26, 0.15)
    P([[[0.03, 0.98], [0.05, 1.42], [-0.05, 1.62], [-0.24, 1.55]]], 0.24, 0.19)
  }

  /** "Die Trauernden" by Fritz Bagdons: two figures leaning on a tall shaft with a cube. */
  function mourners(C: Face) {
    const c = C.L / 2, D = -0.42, N = detail ? 10 : 5
    const loft = (rings: { s: number; d: number; z: number; a: number; b: number }[], n = N) => {
      const ring = rings.map((r) => Array.from({ length: n }, (_: unknown, i: number): V3 => { const t = (2 * Math.PI * i) / n; return C.P(c + r.s + r.a * Math.cos(t), r.z, D + r.d + r.b * Math.sin(t)) }))
      for (let k = 0; k + 1 < ring.length; k++) for (let i = 0; i < n; i++) { const j = (i + 1) % n, q = [ring[k][i], ring[k][j], ring[k + 1][j], ring[k + 1][i]], t = (2 * Math.PI * (i + 0.5)) / n; poly(lime, q, [C.t[0] * Math.cos(t) + C.n[0] * Math.sin(t), C.t[1] * Math.cos(t) + C.n[1] * Math.sin(t), 0]) }
      poly(lime, ring[ring.length - 1], [0, 0, 1])
    }
    const z0 = 1.25
    loft([{ s: 0, d: 0, z: 0.35, a: 0.8, b: 0.8 }, { s: 0, d: 0, z: 1.1, a: 0.8, b: 0.8 }], detail ? 18 : 10)
    loft([{ s: 0, d: 0, z: 1.1, a: 0.62, b: 0.45 }, { s: 0, d: 0, z: z0, a: 0.62, b: 0.45 }], 8)
    // shaft and tilted cube
    loft([{ s: 0, d: -0.12, z: z0, a: 0.2, b: 0.24 }, { s: 0, d: -0.12, z: 3.95, a: 0.15, b: 0.17 }, { s: 0, d: -0.12, z: 4.0, a: 0.27, b: 0.3 }, { s: 0, d: -0.12, z: 4.22, a: 0.27, b: 0.3 }, { s: 0, d: -0.12, z: 4.34, a: 0.06, b: 0.06 }], 4)
    for (const m of [-1, 1]) {
      const h = m > 0 ? 0.05 : 0, w = m > 0 ? 1.08 : 1
      loft([[0.33, 0.1, 0, 0.24, 0.2], [0.33, 0.1, 0.12, 0.2, 0.17], [0.32, 0.12, 0.55, 0.17, 0.16], [0.33, 0.1, 0.95, 0.21, 0.19], [0.34, 0.08, 1.12, 0.17, 0.15], [0.34, 0.08, 1.42, 0.25, 0.17], [0.32, 0.08, 1.56, 0.24, 0.14], [0.24, 0.12, 1.62, 0.09, 0.09], [0.22, 0.14, 1.67, 0.08, 0.08]].map(([s, d, z, a, b]: number[]) => ({ s: m * s, d, z: z0 + (z + (z > 0 ? h : 0)), a: a * w, b })))
      loft([[1.64, 0.05], [1.69, 0.1], [1.79, 0.125], [1.89, 0.1], [1.93, 0.04]].map(([z, r]: number[]) => ({ s: m * 0.19, d: 0.18, z: z0 + z + h, a: r, b: r * 1.1 })), detail ? 8 : 6)
      if (!detail) continue
      // arms: one figure lets them hang crossed, the other rests its chin on its hand
      const q = (s: number, z: number, d: number) => C.P(c + m * s, z0 + z + h, D + d)
      if (m < 0) { bar(lime, q(0.54, 1.46, 0.1), q(0.5, 1.12, 0.22), 0.11); bar(lime, q(0.5, 1.14, 0.22), q(0.4, 0.86, 0.32), 0.09); bar(lime, q(0.16, 1.46, 0.12), q(0.24, 1.12, 0.28), 0.11); bar(lime, q(0.24, 1.14, 0.28), q(0.42, 0.88, 0.33), 0.09) }
      else { bar(lime, q(0.14, 1.46, 0.14), q(0.32, 1.28, 0.33), 0.11); bar(lime, q(0.32, 1.27, 0.33), q(0.21, 1.62, 0.31), 0.09); bar(lime, q(0.58, 1.46, 0.08), q(0.62, 1.16, 0.18), 0.11); bar(lime, q(0.62, 1.17, 0.18), q(0.28, 1.12, 0.33), 0.09) }
      for (const k of [0.23, 0.42]) bar(lime, q(k, 0.02, 0.24), q(k, 0.62, 0.26), 0.13)
    }
  }

  // ===== Roofs ==============================================================
  {
    /** Roof surface over a plan outline; z per corner. */
    const slope = (part: Part, p: [XY, number][]) => { const q = p.map(([v]: [XY, number]) => v); let A = 0; q.forEach((a: XY, i: number) => { A += cross2(a, q[(i + 1) % q.length]) }); const r = A < 0 ? p.slice().reverse() : p; for (const [a, b, c] of earclip(r.map(([v]: [XY, number]) => v))) part.tri(at(...r[a]), at(...r[b]), at(...r[c])) }
    const inE = shift([SE1, NE], -INSET), inW = shift([NW, SW0], -INSET)
    // eave corners, on the inner edge of the copings
    const eSE = shift([pt(FS, S1), ...hollow, pt(FE, E0)], -INSET).slice(1, -1), eSW = shift([pt(FW, W1), ...niche, pt(FS, S0)], -INSET).slice(1, -1)
    const eNW = inW[0], eNE = inE[1]
    // ridges
    const rA: XY = [-22.9, 13.5], rB: XY = [-18.8, -5.5], rC: XY = [-15.5, -8.9], rE: XY = [3.3, -8.9], rG: XY = [7.6, -1.2], rN: XY = [5.1, 6.3]
    const west = (y: number): XY => mix(rA, rB, (rA[1] - y) / (rA[1] - rB[1]))
    const planeZ = (a: XY, b: XY, top: XY) => { const F = face(a, b), D = (p: XY) => -((p[0] - a[0]) * F.n[0] + (p[1] - a[1]) * F.n[1]); return (p: XY) => EAVE + ((RIDGE - EAVE) * D(p)) / D(top) }
    const zE = planeZ(eSE[eSE.length - 1], eNE, rG), zW = planeZ(eNW, eSW[0], rA)
    // lift house at the north end
    const B0: XY = [-5.3, 25.03], B1: XY = [0.7, 27.53], B2: XY = [2.3, 23.9], B3: XY = [-3.7, 21.3], T1: XY = [-0.2, 22.82]
    // outer slopes: south, corner to the square, west, concave front, Hansastrasse
    slope(tile, [[eSW[eSW.length - 1], EAVE], [eSE[0], EAVE], [rE, RIDGE], [rC, RIDGE]])
    eSW.slice(0, -1).forEach((p: XY, i: number) => { const n = eSW.length - 1; const a = mix(rB, rC, i / n), b = mix(rB, rC, (i + 1) / n); slope(tile, [[p, EAVE], [eSW[i + 1], EAVE], [b, RIDGE], [a, RIDGE]]) })
    const g0 = Math.atan2(rE[1] - HOLLOW[1], rE[0] - HOLLOW[0]) * (180 / Math.PI), g1 = Math.atan2(rG[1] - HOLLOW[1], rG[0] - HOLLOW[0]) * (180 / Math.PI), h0 = g0 < 0 ? g0 + 360 : g0
    const crest = eSE.map((_: XY, i: number): XY => { const k = i / (eSE.length - 1); return i === 0 ? rE : i === eSE.length - 1 ? rG : pol(HOLLOW, h0 + (g1 - h0) * k, 17 + 0.2 * k) })
    eSE.slice(0, -1).forEach((p: XY, i: number) => slope(tile, [[p, EAVE], [eSE[i + 1], EAVE], [crest[i + 1], RIDGE], [crest[i], RIDGE]]))
    // the east eave ends on the north wall
    const FN = face(NE, B0), qN = pt2(FN, INSET / Math.abs(cross2(FN.t, FE.t)), 0)
    slope(tile, [[eSE[eSE.length - 1], EAVE], [qN, EAVE], [B1, zE(B1)], [B2, zE(B2)], [T1, RIDGE], [rN, RIDGE], [rG, RIDGE]])
    // west roof, hipped at the north end down to a flat shelf
    const FNW = face(NW2, NW), k27 = (SHELF - EAVE) / (RIDGE - EAVE), foot = mix([inW[0][0], inW[0][1]], [inW[1][0], inW[1][1]], 0.06), P1 = mix(foot, [rA[0] + 0.45, rA[1] + 2.1], k27)
    const lenN = FNW.L, qW = pt2(FNW, lenN - INSET / Math.abs(cross2(FNW.t, FW.t)), 0)
    let sN = lenN; while (zW(pt2(FNW, sN, 0)) < SHELF && sN > 0) sN -= 0.05
    const P1n = pt2(FNW, sN, 0), I0: XY = [-19.2, 15.7], I1: XY = [-15.85, 4.3], Ix: XY = [-19.55, 18.3]
    slope(tile, [[qW, EAVE], [eSW[0], EAVE], [rB, RIDGE], [rA, RIDGE], [P1, SHELF], [P1n, SHELF]])
    slope(tile, [[P1, SHELF], [I0, SHELF], [rA, RIDGE]])
    flat(roof, [P1n, P1, I0, Ix, NW2], SHELF)
    // inner slopes round the court; the ring roof stands on the circle
    const N = detail ? 24 : 12, th = Array.from({ length: N + 1 }, (_: unknown, i: number) => 180 + (189 * i) / N)
    const low = th.map((a: number) => a === 180 ? I1 : pol(COURTC, a, RC)), high = th.map((a: number, i: number): XY => i === N ? rN : a < 203 ? west(COURTC[1] + 13.4 * Math.sin(rad(a))) : pol(COURTC, a, RR))
    slope(tile, [[I0, SHELF], [I1, INNER], [high[0], RIDGE], [rA, RIDGE]])
    for (let i = 0; i < N; i++) slope(tile, [[low[i], INNER], [low[i + 1], INNER], [high[i + 1], RIDGE], [high[i], RIDGE]])
    slope(tile, [[low[N], INNER], [B3, INNER], [T1, RIDGE], [rN, RIDGE]])
    if (detail) for (let i = 4; i < N; i++) bar(roof, at(mix(low[i], high[i], 0.02), INNER + 0.13), at(mix(low[i], high[i], 0.985), RIDGE - 0.02), 0.09)
    // pale flat roof between the ridges
    const first = th.findIndex((a: number) => a >= 203) - 1
    flat(roof, [high[first], rB, rC, rE, ...crest.slice(1, -1), rG, rN, ...high.slice(first + 1, N).reverse()], RIDGE)
    // ridge tiles
    for (const [a, b] of [[rA, rB], [rB, rC], [rC, rE], ...crest.slice(0, -1).map((p: XY, i: number): XY[] => [p, crest[i + 1]]), [rG, rN], [rN, T1]] as [XY, XY][]) bar(tile, at(a, RIDGE), at(b, RIDGE), detail ? 0.2 : 0.3)

    // ----- north walls -----
    const drop = (F: Face, pts: [number, number][], part: Part = stone) => poly(part, pts.map(([s, z]: [number, number]) => F.P(s, z, 0)), [F.n[0], F.n[1], 0])
    const sB1 = (B1[0] - NE[0]) * FN.t[0] + (B1[1] - NE[1]) * FN.t[1], sq = INSET / Math.abs(cross2(FN.t, FE.t))
    drop(FN, [[sq, 0], [sB1, 0], [sB1, zE(B1)], [sq, EAVE]]); drop(FN, [[-front, 0], [sq, 0], [sq, TOP - 0.2], [-front, TOP - 0.2]])
    drop(FN, [[sB1, 0], [FN.L, 0], [FN.L, LIFT], [sB1, LIFT]])
    const V0: XY = [-16.7, 25], V1: XY = [-20.3, 24.4], V2: XY = [-16.7, 18.5]
    const F1 = face(B0, V0), F2 = face(V0, V1), F3 = face(V1, NW2)
    drop(F1, [[0, 0], [F1.L, 0], [F1.L, WEDGE], [0, WEDGE]]); drop(F2, [[0, 0], [F2.L, 0], [F2.L, WELL], [0, WELL]]); drop(F3, [[0, 0], [F3.L, 0], [F3.L, WELL], [0, WELL]])
    const sqW = lenN - INSET / Math.abs(cross2(FNW.t, FW.t))
    drop(FNW, [[0, 0], [sqW, 0], [sqW, EAVE], [sN, SHELF], [0, SHELF]]); drop(FNW, [[sqW, 0], [lenN + front, 0], [lenN + front, TOP - 0.2], [sqW, TOP - 0.2]])
    // light well and the flat roofs of the court
    flat(roof, [V1, NW2, Ix, V2, V0], WELL)
    const armW = mix(I0, I1, 0.05), armE = mix(low[N], B3, 0.729)
    flat(roof, [COURTC, armE, B3, B0, V0, V2, Ix, I0, armW], WEDGE)
    { const F = face(V0, V2); drop(F, [[0, WELL], [F.L, WELL], [F.L, WEDGE], [0, WEDGE]]); const G = face(V2, Ix); drop(G, [[0, WELL], [G.L, WELL], [G.L, WEDGE], [0, WEDGE]]); const H = face(armW, COURTC); drop(H, [[0, COURT], [H.L, COURT], [H.L, WEDGE], [0, WEDGE]], roof); const J = face(COURTC, armE); drop(J, [[0, COURT], [J.L, COURT], [J.L, WEDGE], [0, WEDGE]], roof) }
    band(stone, [B0, V0], WEDGE, WEDGE + 0.5, -0.3, 0.04, { zb: WEDGE })
    flat(roof, [COURTC, armW, ...low, armE], COURT)

    // ----- court walls -----
    const court = (a: XY, b: XY, z0: number, za: number, zb: number, n: number) => {
      const F = face(b, a), holes: Rect[] = [], zs = z0 > 18 ? [[21, 22.8], [24, 25.5]] : [[17.6, 19.4], [21, 22.8], [24, 25.5]]
      for (let i = 0; i < n; i++) { const c = (F.L * (i + 0.5)) / n, w = Math.min(0.5, F.L / n / 3); for (const [p, q] of zs) if (q < Math.min(za, zb) - 0.3) holes.push({ s0: c - w, s1: c + w, z0: p, z1: q }) }
      const m = Math.min(za, zb)
      if (detail) { wall(stone, F, 0, F.L, z0, m, holes); for (const h of holes) pane(stone, F, h, -0.25, 0) } else { panel(stone, F, { s0: 0, s1: F.L, z0, z1: m }, 0); for (const h of holes) panel(window, F, h, 0.07) }
      if (za !== zb) poly(stone, za > zb ? [F.P(0, m, 0), F.P(F.L, m, 0), F.P(F.L, za, 0)] : [F.P(0, m, 0), F.P(F.L, m, 0), F.P(0, zb, 0)], [F.n[0], F.n[1], 0])
    }
    court(NW2, Ix, WELL, SHELF, SHELF, 1); court(Ix, I0, WEDGE, SHELF, SHELF, 0); court(I0, I1, COURT, SHELF, INNER, 4)
    for (let i = 0; i < N; i++) court(low[i], low[i + 1], COURT, INNER, INNER, detail || i % 2 ? 1 : 0)
    court(low[N], B3, COURT, INNER, INNER, 5)

    // ----- glass cone over the court, its ribs and the two glazed ridges -----
    {
      const aw = Math.atan2(armW[1] - COURTC[1], armW[0] - COURTC[0]) * (180 / Math.PI) + 1, ae = Math.atan2(armE[1] - COURTC[1], armE[0] - COURTC[0]) * (180 / Math.PI) + 359
      const n = 14, r = RC - 0.35, rim = Array.from({ length: n + 1 }, (_: unknown, i: number) => pol(COURTC, aw + ((ae - aw) * i) / n, r)), za = 20.75, zr = 17.05, tip = at(COURTC, za)
      for (let i = 0; i < n; i++) {
        const a = rim[i], b = rim[i + 1], F = face(a, b)
        dark.tri(at(a, zr), at(b, zr), tip); panel(roof, F, { s0: 0, s1: F.L, z0: COURT, z1: zr }, 0)
        if (detail || i % 2) bar(roof, at(a, zr + 0.02), [COURTC[0], COURTC[1], za + 0.02], detail ? 0.12 : 0.22)
      }
      poly(dark, [at(COURTC, COURT), at(rim[0], COURT), at(rim[0], zr), tip], [Math.cos(rad(aw - 90)), Math.sin(rad(aw - 90)), 0]); poly(dark, [at(COURTC, COURT), at(rim[n], COURT), at(rim[n], zr), tip], [Math.cos(rad(ae + 90)), Math.sin(rad(ae + 90)), 0])
      for (const e of [armW, armE]) {
        const F = face(COURTC, e), L = F.L - 0.05, w = 0.75, z0 = WEDGE - 0.15, z1 = WEDGE + 0.55, zt = WEDGE + 1.35
        for (const m of [-1, 1]) {
          poly(roof, [F.P(-0.4, z0, m * w), F.P(L, z0, m * w), F.P(L, z1, m * w), F.P(-0.4, z1, m * w)], [F.n[0] * m, F.n[1] * m, 0])
          poly(dark, [F.P(-0.4, z1, m * w), F.P(L, z1, m * w), F.P(L, zt, 0), F.P(-0.4, zt, 0)], [F.n[0] * m, F.n[1] * m, 1])
          for (const [s, g] of [[-0.4, -1], [L, 1]]) poly(dark, [F.P(s, z0, 0), F.P(s, z0, m * w), F.P(s, z1, m * w), F.P(s, zt, 0)], [F.t[0] * g, F.t[1] * g, 0])
          if (detail) for (let i = 1; i < 13; i++) { const s = (L * i) / 13; bar(roof, F.P(s, z1 + 0.02, m * w), F.P(s, zt + 0.02, 0), 0.08) }
        }
        poly(roof, [F.P(-0.4, z0, -w), F.P(L, z0, -w), F.P(L, z0, w), F.P(-0.4, z0, w)], [0, 0, -1])
        bar(roof, F.P(-0.4, zt, 0), F.P(L, zt, 0), 0.16)
      }
      drumAt(dark, COURTC, 0.55, za - 0.5, za + 0.2, 10)
    }
    function drumAt(part: Part, c: XY, r: number, z0: number, z1: number, n: number) { const p = Array.from({ length: n }, (_: unknown, i: number) => pol(c, (360 * i) / n, r)); p.forEach((q: XY, i: number) => { const F = face(q, p[(i + 1) % n]); panel(part, F, { s0: 0, s1: F.L, z0, z1 }, 0) }); flat(part, p, z1) }

    // ----- lift house -----
    for (const [a, b, z0] of [[B3, B2, INNER - 0.4], [B2, B1, 24.4], [B0, B3, WEDGE]] as [XY, XY, number][]) { const F = face(a, b); panel(stone, F, { s0: 0, s1: F.L, z0, z1: LIFT }, 0) }
    // the ridge stands higher than the lift house: gable end over its roof
    { const a = mix(B3, T1, (LIFT - 0.3 - INNER) / (RIDGE - INNER)), b = mix(T1, B2, (RIDGE - LIFT + 0.3) / (RIDGE - zE(B2))), F = face(B3, B2); poly(stone, [at(a, LIFT - 0.3), at(b, LIFT - 0.3), at(T1, RIDGE)], [-F.n[0], -F.n[1], 0]) }
    { const P = [B0, B3, B2, B1], q = P.map((p: XY): XY => mix(p, mix(B0, B2, 0.5), 0.09)); flat(roof, q, LIFT - 0.3); P.forEach((p: XY, i: number) => { const j = (i + 1) % 4, F = face(p, P[j]); poly(roof, [at(p, LIFT), at(P[j], LIFT), at(q[j], LIFT), at(q[i], LIFT)], [0, 0, 1]); poly(roof, [at(q[i], LIFT - 0.3), at(q[j], LIFT - 0.3), at(q[j], LIFT), at(q[i], LIFT)], [-F.n[0], -F.n[1], 0]) }) }

    // ----- cooling plant set into the inner slope over Hansastrasse -----
    {
      const F = face(pt2(face(B3, low[N]), 4.6, 0), pt2(face(B3, low[N]), 12.6, 0))
      box(dark, F, 0, 8, INNER - 0.4, 28.7, -3.4, -0.9, 'Kb')
      for (let i = 0; i < 4; i++) for (const k of detail ? [0, 1] : [0]) box(roof, F, 0.3 + i * 1.95, 1.95 + i * 1.95, 28.7, 29.6, detail ? -3.2 + k * 1.15 : -3.2, detail ? -2.2 + k * 1.15 : -1.1, 'Kb')
    }
    // ----- stepped parapet with three windows over the concave front -----
    {
      const c = pol(HOLLOW, am, RH + 1.15), u: XY = [Math.sin(rad(am)), -Math.cos(rad(am))], F = face([c[0] - u[0] * 2.8, c[1] - u[1] * 2.8], [c[0] + u[0] * 2.8, c[1] + u[1] * 2.8]), z0 = 24, back = -3.2
      const hs = [-1, 0, 1].map((k: number): Rect => ({ s0: 2.8 + k * 0.85 - 0.28, s1: 2.8 + k * 0.85 + 0.28, z0: 25.15, z1: 26.05 }))
      wall(stone, F, 0.9, 4.7, z0, 26.9, detail ? hs : []); for (const h of hs) if (detail) pane(stone, F, h, -0.3, 0); else panel(window, F, h, 0.07)
      panel(stone, F, { s0: 0.4, s1: 0.9, z0, z1: 26.4 }, 0); panel(stone, F, { s0: 0, s1: 0.4, z0, z1: 25.9 }, 0); panel(stone, F, { s0: 4.7, s1: 5.2, z0, z1: 26.4 }, 0); panel(stone, F, { s0: 5.2, s1: 5.6, z0, z1: 25.9 }, 0)
      const cap = (a: number, b: number, z: number) => { poly(tile, [F.P(a, z, -0.45), F.P(b, z, -0.45), F.P(b, z, back), F.P(a, z, back)], [0, 0, 1]); poly(stone, [F.P(a, z, 0), F.P(b, z, 0), F.P(b, z, -0.45), F.P(a, z, -0.45)], [0, 0, 1]) }
      cap(0.9, 4.7, 26.9); cap(0.4, 0.9, 26.4); cap(0, 0.4, 25.9); cap(4.7, 5.2, 26.4); cap(5.2, 5.6, 25.9)
      for (const [s, a, b, m] of [[0, z0, 25.9, -1], [0.4, 25.9, 26.4, -1], [0.9, 26.4, 26.9, -1], [4.7, 26.4, 26.9, 1], [5.2, 25.9, 26.4, 1], [5.6, z0, 25.9, 1]]) poly(stone, [F.P(s, a, back), F.P(s, a, 0), F.P(s, b, 0), F.P(s, b, back)], [F.t[0] * m, F.t[1] * m, 0])
    }
    // small rooflights and a vent
    if (detail) {
      const light = (a: XY, b: XY, c: XY, d: XY, k: number, v: number) => { // a,b eave, d,c ridge above them
        const p = mix(mix(a, b, k), mix(d, c, k), v), z = EAVE + (RIDGE - EAVE) * v, F = face(a, b), q: XY = p
        const G = face([q[0] - F.t[0] * 0.35, q[1] - F.t[1] * 0.35], [q[0] + F.t[0] * 0.35, q[1] + F.t[1] * 0.35])
        box(dark, G, 0, 0.7, z - 0.3, z + 0.32, -0.6, 0.12)
      }
      for (const [k, v] of [[0.2, 0.62], [0.42, 0.62], [0.62, 0.62], [0.85, 0.35]]) light(eSW[eSW.length - 1], eSE[0], rE, rC, k, v)
      for (const [k, v] of [[0.15, 0.6], [0.35, 0.6], [0.55, 0.6], [0.75, 0.6]]) light(eNW, eSW[0], rB, rA, k, v)
      for (const [k, v] of [[0.12, 0.6], [0.3, 0.6], [0.45, 0.6], [0.6, 0.6]]) light(eSE[eSE.length - 1], eNE, [0.1, 21.5], rG, k, v)
      bar(roof, [-15.9, -8, RIDGE], [-15.9, -8, RIDGE + 0.8], 0.35)
    }
  }

  return [
    [stone, finish('stone-ruhr-sandstone', 0xa3917a)],
    [lime, finish('stone-travertine', 0xcfc6b6)],
    [window, { ...PALETTE.window, color: 0x5d7080 }],
    [tile, finish('roof-tile', 0xb55c42, 0.9)],
    [roof, { ...PALETTE.roof, color: 0xb9bdbb }],
    [dark, finish('metal-dark', 0x454d55, 0.5)],
  ]
}

// ===== Lettering ============================================================
/** Letters as centre lines, cap height 1; "x,y x,y" points, strokes parted by "|". */
const FONT: Record<string, [number, string]> = {
  M: [0.84, '0,0 0,1 .42,.3 .84,1 .84,0'], K: [0.6, '0,0 0,1|.56,1 .04,.5 .6,0'], W: [1.05, '0,1 .27,0 .52,.95 .78,0 1.05,1'], U: [0.62, '0,1 0,.28 .12,.06 .31,0 .5,.06 .62,.28 .62,1'],
  C: [0.66, '.66,.86 .4,1 .14,.86 0,.5 .14,.14 .4,0 .66,.14'], H: [0.64, '0,0 0,1|.64,0 .64,1|0,.5 .64,.5'], T: [0.6, '0,1 .6,1|.3,1 .3,0'], E: [0.48, '.48,1 0,1 0,0 .48,0|0,.52 .42,.52'],
  N: [0.66, '0,0 0,1 .66,0 .66,1'], D: [0.66, '0,0 0,1 .28,1 .56,.84 .66,.5 .56,.16 .28,0 0,0'], I: [0.04, '.02,0 .02,1'], A: [0.72, '0,0 .36,1 .72,0|.14,.36 .58,.36'], L: [0.46, '0,1 0,0 .46,0'],
  P: [0.52, '0,0 0,1 .32,1 .5,.88 .5,.62 .32,.48 0,.48'], S: [0.5, '.48,.88 .28,1 .06,.86 .06,.64 .44,.4 .46,.14 .24,0 0,.12'], O: [0.8, '.4,0 .11,.15 0,.5 .11,.85 .4,1 .69,.85 .8,.5 .69,.15 .4,0'], F: [0.46, '.46,1 0,1 0,0|0,.52 .4,.52'], V: [0.68, '0,1 .34,0 .68,1'],
  u: [0.46, '0,.7 0,.2 .12,.02 .3,.02 .46,.2|.46,.7 .46,0'], s: [0.36, '.34,.62 .16,.7 .02,.56 .1,.4 .3,.3 .34,.12 .18,0 0,.08'], e: [0.48, '.02,.38 .48,.38 .4,.62 .24,.7 .06,.58 0,.34 .08,.1 .26,0 .46,.1'], m: [0.78, '0,0 0,.7|0,.5 .16,.7 .32,.68 .39,.5 .39,0|.39,.5 .56,.7 .7,.68 .78,.5 .78,0'],
  f: [0.32, '.32,1 .16,.98 .1,.8 .1,0|0,.68 .28,.68'], r: [0.28, '0,0 0,.7|0,.46 .12,.66 .28,.7'], n: [0.44, '0,0 0,.7|0,.5 .16,.7 .34,.68 .44,.5 .44,0'], t: [0.3, '.1,.92 .1,.14 .18,.01 .3,.02|0,.68 .28,.68'], d: [0.48, '.48,1 .48,0|.48,.5 .3,.7 .1,.62 0,.34 .1,.06 .3,0 .48,.18'],
  l: [0.04, '.02,0 .02,1'], g: [0.48, '.48,.7 .48,-.08 .36,-.28 .1,-.26|.48,.5 .3,.7 .1,.62 0,.36 .1,.08 .3,.02 .48,.2'], c: [0.4, '.4,.62 .24,.7 .06,.58 0,.34 .08,.1 .24,0 .4,.08'], h: [0.44, '0,0 0,1|0,.5 .16,.7 .34,.68 .44,.5 .44,0'], i: [0.04, '.02,0 .02,.7|.02,.88 .02,1'],
}
FONT['ü'] = [FONT.u[0], FONT.u[1] + '|.12,.88 .12,1|.34,.88 .34,1']
/** A word centred on u = 0, `width` long at most in its own proportions. */
function word(part: Part, text: string, width: number, cap: number, stroke: number, place: (u: number, v: number, w: number) => V3) {
  const paths: Pt[][] = []
  let x = 0
  for (const ch of text) {
    if (ch === ' ') { x += 0.36; continue }
    const [w, d] = FONT[ch]
    for (const p of d.split('|')) paths.push(p.split(' ').map((q: string): Pt => { const [a, b] = q.split(',').map(Number); return [x + a, b] }))
    x += w + 0.2
  }
  const k = width / (x - 0.2)
  strokes(part, paths.map((p: Pt[]) => p.map((q: Pt): Pt => [(q[0] - (x - 0.2) / 2) * k, q[1] * cap])), { width: stroke, depth: 0.05, place })
}

if (import.meta.main) {
  const id = 'dortmund-museum-fuer-kunst-und-kulturgeschichte'
  for (const [file, detail] of [[`${id}.glb`, false], [`${id}.detail.glb`, true]] as [string, boolean][]) {
    const parts = build(detail), glb = writeGlb(id, parts.map(([part, material]: [Part, MaterialSpec]) => ({ part, material })), { license: 'CC0-1.0' })
    writeFileSync(new URL(`../models/${file}`, import.meta.url), glb)
    console.log(file, parts.reduce((n: number, [p]: [Part, MaterialSpec]) => n + p.triangles, 0), 'triangles', glb.length, 'bytes', parts.map(([p, m]: [Part, MaterialSpec]) => `${m.name} ${p.triangles}`).join(', '))
  }
}
