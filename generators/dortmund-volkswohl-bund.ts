/**
 * Volkswohl-Bund-Hochhaus (nps tchoban voss, finished December 2010), Suedwall
 * 37-41: a 17-storey tower with two boxes that cantilever over its north and
 * south ends, two street wings, a lower block on the court and a bridge.
 * Low and detail models. The 1973 tower on this site (demolished in 2008) is
 * another building: no photo of it was used.
 *
 * Frame while drawing: x along the Suedwall (east-south-east), y from the court
 * to the Suedwall, z up, metres; bearing 2.6. Origin 7.46302 E 51.50955 N.
 * Heights are given above sea level and lowered by DATUM.
 *
 * One model: the wings share walls with the tower and carry the same facade, the
 * bridge joins the court block and the east wing above ground. Left to the map:
 * way/103008445 and way/54190355 (the later building phase east of the roof
 * joint, in no photo), way/700579003 and way/263322702 (walkway and canopy on
 * the planted court), way/263322703 and way/263322705 (court walls), the car
 * park way/476135825, and the houses way/54190357 and way/54190345.
 * Shared walls: the east wing stops 0.6 m short of way/103008445 and the west
 * wing 0.6 m short of way/54190357 (the map's grid would count them as covered).
 *
 * Sources
 *  - OpenStreetMap, ODbL: way/54190358, 263322697, 263322699, 700579002,
 *    700579004, 700579007, 700807259, 700807260.
 *  - Geobasis NRW, dl-de/zero-2-0: surface and terrain model (1 m), true
 *    orthophoto, LoD2 solids. https://www.opengeodata.nrw.de/produkte/geobasis/
 *  - Architects' page (17 storeys, December 2010):
 *    https://tchobanvoss.de/en/projects/volkswohl-bund-versicherungen
 *  - Wikimedia Commons photos:
 *  - VolkswohlBundHochhaus 072017.jpg — Eurext, CC BY-SA 4.0, 2017-07-21
 *    https://commons.wikimedia.org/wiki/File:VolkswohlBundHochhaus_072017.jpg
 *  - Volkswohl Bund Hochhaus (1).jpg — Joehawkins, CC BY-SA 4.0, 2016-06-03
 *    https://commons.wikimedia.org/wiki/File:Volkswohl_Bund_Hochhaus_(1).jpg
 *  - Volkswohl Bund Hochhaus (2).jpg — Joehawkins, CC BY-SA 4.0, 2016-06-03
 *    https://commons.wikimedia.org/wiki/File:Volkswohl_Bund_Hochhaus_(2).jpg
 *  - Volkswohl Bund Hochhaus Dezember 2010.jpg — Tbachner, CC BY 3.0, 2010-12-17
 *    https://commons.wikimedia.org/wiki/File:Volkswohl_Bund_Hochhaus_Dezember_2010.jpg
 *  - Volkswohl Bund Hochhaus 023.jpg — Tbachner, CC BY-SA 3.0, 2009-11-22 (site)
 *    https://commons.wikimedia.org/wiki/File:Volkswohl_Bund_Hochhaus_023.jpg
 *  - Volkswohl Bund Suedwall Ecke Elisabethstrasse.JPG — Joehawkins, CC BY-SA 4.0,
 *    2016-05-14 (another building; only for the letters and the logo)
 *    https://commons.wikimedia.org/wiki/File:Volkswohl_Bund_S%C3%BCdwall_Ecke_Elisabethstra%C3%9Fe.JPG
 *  The GFDL files of the Commons category were not opened.
 *
 * Measured
 *  - Plan (OSM and LoD2 agree to 0.2 m); parapets 158.4 (tower), 115.4 (street
 *    wings), 113.7 (court block), 111.9 (bridge); roofs, plant frames, crane,
 *    solar panels, entrance canopy, floor of the open crowns (149.5).
 *  - Streets: 96.9 Suedwall, 97.0 in the paved court, 98 at the south-west end,
 *    101.3 behind the court block.
 * Counted in photos: 8 windows on the end of a box and 3 on its sides, 3 beside
 *    the slot, 22 on the long sides, 17 on the front of the west wing, storeys.
 * Estimated: storey pitch 3.45 m and window height 2.75 m (fitted to the photos
 *    between the measured parapets), underside of the boxes 118.3, reveal 0.3 m.
 * Not seen in any photo, continued from the other sides: the south ends of the
 *    tower (mirrored from the north, as the plan is), all walls to the courts,
 *    the court block, the bridge, the glass link, the west wing's south-west end.
 * Left out: blinds, planting and lamps in the courts, shop signs.
 *
 * Night: windows and the glazed hall glow (dusk photo of December 2010, in
 *    which the signs are dark).
 * Ground: y = 0 is the lowest map terrain below the building; walls run plain
 *    down to it and the openings start at the real ground of each side.
 */
import { Part, writeGlb, type MaterialSpec, type V3 } from './mesh'
import { PALETTE, finish, windowVariant } from './palette'
import { type XY, type Face, type Rect, at, bar, block, box, face, flat, grow, panel, poly } from './dortmund-opernhaus'
import { Pen, strokes } from './lettering'
import { writeFileSync } from 'node:fs'

const DATUM = 96.75
const Z = (asl: number) => asl - DATUM

// ===== Heights ==============================================================
const TOP = Z(158.4), ROOF = Z(157.2), SOFFIT = Z(118.3), CROWN = Z(149.5)
const WING = Z(115.4), BLOCK = Z(113.7), BRIDGE = Z(111.9)
const PITCH = 3.45, WINDOW = 2.75
/** Storeys 1 to 17: window heads on one pitch, the last storey taller. */
const head = (k: number) => k === 17 ? Z(157.4) : Z(114.6 + PITCH * (k - 5))
const sill = (k: number) => k === 17 ? head(16) + 0.7 : head(k) - WINDOW
type Row = { z0: number; z1: number; red: number } // red: 0 or 1 which windows carry the panel, -1 none
const REVEAL = 0.3, NICK = 0.42

// ===== Plan =================================================================
const W = -20, E = 1.1, N = 26.1, S = -3, NB = 30.8, SB = -7.7 // tower and its two boxes
const BOXN = -6.4, BOXS = -12.5, SLOT = 2.05

export function build(detail: boolean) {
  const stone = new Part(), window = new Part(), hall = new Part(), red = new Part(), roof = new Part(), dark = new Part()

  /** Storeys a to b as rows of openings; the low model takes two at a time. */
  const rows = (a: number, b: number): Row[] => {
    const out: Row[] = []
    if (detail) { for (let k = a; k <= b; k++) out.push({ z0: sill(k), z1: head(k), red: k === 17 ? -1 : k % 2 }); return out }
    let k = a
    if ((Math.min(b, 16) - a + 1) % 2) { out.push({ z0: sill(k), z1: head(k), red: Math.floor(k / 2) % 2 }); k++ }
    for (; k + 1 <= Math.min(b, 16); k += 2) out.push({ z0: sill(k), z1: head(k + 1), red: Math.floor(k / 2) % 2 })
    if (b === 17) out.push({ z0: sill(17), z1: head(17), red: -1 })
    return out
  }
  /** Even openings between s0 and s1; the low model draws half as many, twice as wide. */
  const cols = (s0: number, s1: number, n: number, coarse = 2): [number, number][] => {
    const m = detail ? n : Math.max(1, Math.round(n / coarse)), p = (s1 - s0) / m, w = p * 0.69
    return Array.from({ length: m }, (_: unknown, i: number): [number, number] => [s0 + p * (i + 0.5) - w / 2, s0 + p * (i + 0.5) + w / 2])
  }
  /**
   * The stone grid: piers and bands standing REVEAL in front of a glass plane.
   * F.s0..F.s1 and z0..z1 is the stone field.
   */
  const grid = (F: Face, s0: number, s1: number, z0: number, z1: number, cs: [number, number][], rs: Row[], o: { shift?: number; glass?: Part; noRed?: boolean } = {}) => {
    const n = cs.length, a = cs[0][0], b = cs[n - 1][1], lo = rs[0].z0, hi = rs[rs.length - 1].z1
    // piers
    panel(stone, F, { s0, s1: a, z0, z1 }, 0); panel(stone, F, { s0: b, s1, z0, z1 }, 0)
    panel(stone, F, { s0: a, s1: b, z0: hi, z1 }, 0)
    // the foot of a wall is cut every other window, so that the map finds the model's base at y = 0
    const cut = z0 === 0 ? [a, ...cs.slice(0, -1).filter((_: [number, number], i: number) => i % (detail ? 3 : 2) === 1).map(([, q]: [number, number]) => q), b] : [a, b]
    for (let i = 0; i + 1 < cut.length; i++) panel(stone, F, { s0: cut[i], s1: cut[i + 1], z0, z1: lo }, 0)
    const side = (s: number, m: number) => poly(stone, [F.P(s, lo, -REVEAL), F.P(s, lo, 0), F.P(s, hi, 0), F.P(s, hi, -REVEAL)], [F.t[0] * m, F.t[1] * m, 0])
    cs.forEach(([p, q]: [number, number], i: number) => {
      side(p, 1); side(q, -1)
      if (i + 1 < n) panel(stone, F, { s0: q, s1: cs[i + 1][0], z0: lo, z1: hi }, 0)
    })
    const flatBand = (z: number, up: number) => poly(stone, [F.P(a, z, -REVEAL), F.P(b, z, -REVEAL), F.P(b, z, 0), F.P(a, z, 0)], [0, 0, up])
    rs.forEach((r: Row, k: number) => {
      flatBand(r.z0, 1); flatBand(r.z1, -1)
      if (k + 1 < rs.length) for (const [p, q] of cs) panel(stone, F, { s0: p, s1: q, z0: r.z1, z1: rs[k + 1].z0 }, 0)
      panel(o.glass ?? window, F, { s0: a, s1: b, z0: r.z0, z1: r.z1 }, -REVEAL)
      if (r.red >= 0 && !o.noRed) cs.forEach(([, q]: [number, number], i: number) => {
        if ((i + r.red + (o.shift ?? 0)) % 2) return
        const w = detail ? 0.4 : 0.72
        if (detail) box(red, F, q - w, q, r.z0, r.z1, -REVEAL, -0.1, 'rtb')
        else panel(red, F, { s0: q - w, s1: q, z0: r.z0, z1: r.z1 }, -REVEAL + 0.08)
      })
    })
  }
  /** Re-entrant corner of the tower: a square notch the height of the corner. p is the outer corner, u and v point along the walls away from it. */
  const nick = (p: XY, u: XY, v: XY, z0: number, z1: number) => {
    const a: XY = [p[0] + u[0] * NICK, p[1] + u[1] * NICK], b: XY = [p[0] + v[0] * NICK, p[1] + v[1] * NICK], c: XY = [a[0] + v[0] * NICK, a[1] + v[1] * NICK]
    poly(stone, [at(a, z0), at(c, z0), at(c, z1), at(a, z1)], [-u[0], -u[1], 0])
    poly(stone, [at(b, z0), at(c, z0), at(c, z1), at(b, z1)], [-v[0], -v[1], 0])
    if (z0 < SOFFIT - 1) flat(stone, [p, a, c, b], z0)
  }
  /** Outline with some corners notched. */
  const notched = (P: XY[], ix: number[]): XY[] => P.flatMap((p: XY, i: number): XY[] => {
    if (!ix.includes(i)) return [p]
    const go = (q: XY): XY => { const l = Math.hypot(q[0] - p[0], q[1] - p[1]); return [((q[0] - p[0]) / l) * NICK, ((q[1] - p[1]) / l) * NICK] }
    const u = go(P[(i + P.length - 1) % P.length]), v = go(P[(i + 1) % P.length])
    return [[p[0] + u[0], p[1] + u[1]], [p[0] + u[0] + v[0], p[1] + u[1] + v[1]], [p[0] + v[0], p[1] + v[1]]]
  })
  /** Parapet ring and roof over an outline whose walls are drawn apart. */
  const lid = (P: XY[], top: number, z: number, w: number) => {
    const q = grow(P, -w)
    P.forEach((a: XY, i: number) => {
      const j = (i + 1) % P.length, F = face(a, P[j])
      poly(stone, [at(a, top), at(P[j], top), at(q[j], top), at(q[i], top)], [0, 0, 1])
      poly(stone, [at(q[i], top), at(q[j], top), at(q[j], z), at(q[i], z)], [-F.n[0], -F.n[1], 0])
    })
    flat(roof, q, z)
  }

  // ===== The tower ==========================================================
  const g = NICK
  // long sides: 22 windows; the crown storeys of the boxes are open and drawn below
  const L22 = NB - S - 2 * NICK, m22 = 0.4, p22 = (L22 - 2 * m22) / 22
  {
    /** One long side above the underside of the boxes; s starts at the end with the box. */
    const long = (F: Face) => {
      const L = F.L, on = (i0: number): [number, number][] => cols(m22 + p22 * i0, L - m22, 22 - i0)
      grid(F, 0, L, SOFFIT, CROWN, on(0), rows(7, 15))
      // storeys 16 and 17 end where the open crown of the box begins
      grid(F, NB - g - (N - 0.2), L, CROWN, TOP, on(3), rows(16, 17), { shift: detail ? 1 : 0 })
    }
    long(face([W, NB - g], [W, S + g])); long(face([E, SB + g], [E, N - g]))
  }
  // The walls of both long sides below the boxes
  {
    // west: storeys 4 to 6 over the hall, storey 6 on to the south over the wing's roof
    const y0 = 25.6, F = face([W, y0], [W, S + g]), end = y0 - 10.2, c0 = 0.62
    const first = cols(c0, end - 0.05, 10), all = cols(c0, F.L - 0.4, 19)
    grid(F, 0, end, Z(107.9), WING - 0.1, first, rows(4, 5))
    grid(F, 0, F.L, WING - 0.1, SOFFIT, all, [{ z0: WING + 0.15, z1: head(6), red: 0 }])
    // hall: glass set back behind the corner pier, with a steel grid
    const d = -0.55, zb = Z(97.35), zt = Z(107.7)
    panel(stone, F, { s0: 0, s1: 0.75, z0: 0, z1: Z(107.9) }, 0)
    panel(stone, F, { s0: 0.75, s1: end, z0: zt, z1: Z(107.9) }, 0)
    panel(stone, F, { s0: 0.75, s1: end, z0: 0, z1: zb }, 0)
    panel(hall, F, { s0: 0.75, s1: end, z0: zb, z1: zt }, d)
    poly(stone, [F.P(0.75, zb, d), F.P(0.75, zb, 0), F.P(0.75, zt, 0), F.P(0.75, zt, d)], [F.t[0], F.t[1], 0])
    poly(stone, [F.P(end, zb, d), F.P(end, zb, 0), F.P(end, zt, 0), F.P(end, zt, d)], [-F.t[0], -F.t[1], 0])
    poly(stone, [F.P(0.75, zb, d), F.P(end, zb, d), F.P(end, zb, 0), F.P(0.75, zb, 0)], [0, 0, 1])
    poly(stone, [F.P(0.75, zt, d), F.P(end, zt, d), F.P(end, zt, 0), F.P(0.75, zt, 0)], [0, 0, -1])
    const nm = detail ? 10 : 4, w = detail ? 0.05 : 0.09
    for (let i = 1; i < nm; i++) { const s = 0.75 + ((end - 0.75) * i) / nm; box(roof, F, s - w, s + w, zb, zt, d, d + 0.16, 'tb') }
    for (const z of [Z(100.95), Z(104.4)]) box(roof, F, 0.75, end, z - (detail ? 0.1 : 0.16), z + (detail ? 0.1 : 0.16), d, d + 0.12, 'lr')

    // entrance: dark canopy on two dark walls, doors in the glass
    const cz = Z(101.55), cu = Z(100.95), y1 = 23.3, y2 = 13.3
    block(dark, -24.3, W + 0.5, y2, y1, cu, cz)
    block(dark, -23.6, W + 0.5, y1 - 0.75, y1 - 0.05, 0, cu, 't')
    block(dark, -21.4, W + 0.5, y2 + 0.3, y2 + 0.9, 0, cu, 't')
    const sd = y0 - 19.4
    box(roof, F, sd - 0.1, sd + 3.3, zb, Z(99.7), d, d + 0.2, 'b')
    for (const k of detail ? [0, 1, 2] : [0, 1]) { const ww = detail ? 0.94 : 1.45, s = sd + 0.1 + k * (detail ? 1.03 : 1.55); panel(hall, F, { s0: s, s1: s + ww, z0: zb + 0.02, z1: Z(99.5) }, d + 0.27) ; edge(roof, F, s, s + ww, zb + 0.02, Z(99.5), d + 0.2, d + 0.27) }
  }
  {
    // east: storeys 1 to 6 on the court, storey 6 on over the east wing's roof
    const F = face([E, S + 0.4], [E, N - g]), end = 12.9 - (S + 0.4)
    grid(F, 0, end, 0, WING - 0.1, cols(0.4, end - 0.05, 10), rows(1, 5))
    grid(F, 0, F.L, WING - 0.1, SOFFIT, cols(0.4, F.L - 0.4, 19), [{ z0: WING + 0.15, z1: head(6), red: 0 }])
  }
  // The two ends, point-symmetric: k = 1 north, k = -1 south
  for (const k of [1, -1] as const) {
    const ox = k > 0 ? 0 : W + E // mirror point in x
    const oy = k > 0 ? 0 : N + S
    const p = (x: number, y: number): XY => [k > 0 ? x : ox - x, k > 0 ? y : oy - y]
    const yb = k > 0 ? NB : N + S - SB // box end in northern terms
    const BX = k > 0 ? BOXN : W + E - BOXS
    const low = k > 0 ? 25.6 : N + S + 2.6 // wall under the box
    const gl = N - 0.8 // glass of the slot
    // end wall beside the slot: 3 windows, all 17 storeys
    {
      const F = face(p(E - g, N), p(BX + SLOT, N))
      grid(F, 0, F.L, 0, TOP, cols(0.35, F.L - 0.5, 3), rows(1, 17), { shift: 1 })
      nick(p(E, N), k > 0 ? [-1, 0] : [1, 0], k > 0 ? [0, -1] : [0, 1], WING, TOP)
    }
    // slot: dark glass with rails, between two stone cheeks
    {
      const a = p(BX + SLOT, gl), b = p(BX, gl), F = face(a, b), top = ROOF + 0.02
      panel(dark, F, { s0: 0, s1: F.L, z0: 0, z1: TOP }, 0)
      const cheek = (x: number, y0: number, y1: number, m: number, z0: number, z1: number) => poly(stone, [at(p(x, y0), z0), at(p(x, y1), z0), at(p(x, y1), z1), at(p(x, y0), z1)], [m * k, 0, 0])
      cheek(BX + SLOT, gl, N, -1, 0, TOP)
      cheek(BX, gl, low, 1, 0, SOFFIT); cheek(BX, gl, N - 0.2, 1, SOFFIT, TOP)
      const step = detail ? 1.15 : 6.9
      for (let z = Z(98.2); z < top; z += step) box(roof, F, 0, F.L, z - (detail ? 0.05 : 0.12), z + (detail ? 0.05 : 0.12), 0, 0.12, 'lr')
    }
    // the wall under the box
    {
      const F = face(p(BX, low), p(W, low)), c = cols(0.35, F.L - 0.75, 8), under = [{ z0: sill(6), z1: head(6) - 0.02, red: 0 }]
      if (k > 0) {
        grid(F, 0, F.L, Z(107.9), SOFFIT, c, detail ? [...rows(4, 5), ...under] : [{ z0: sill(4), z1: head(5), red: 1 }, ...under], { shift: 1 })
        // hall: four tall bays between stone piers
        const n = 4, a0 = 0.35, w = (F.L - 0.75 - a0) / n, zb = Z(97.35), zt = Z(107.7), d = -0.45
        const cs = Array.from({ length: n }, (_: unknown, i: number): [number, number] => [a0 + w * i + 0.3, a0 + w * (i + 1) - 0.36])
        const holes: Rect[] = cs.map(([q, r]: [number, number]) => ({ s0: q, s1: r, z0: zb, z1: zt }))
        panel(stone, F, { s0: 0, s1: F.L, z0: 0, z1: zb }, 0); panel(stone, F, { s0: 0, s1: F.L, z0: zt, z1: Z(107.9) }, 0)
        const ed = [0, ...cs.flat(), F.L]
        for (let i = 0; i < ed.length; i += 2) panel(stone, F, { s0: ed[i], s1: ed[i + 1], z0: zb, z1: zt }, 0)
        for (const h of holes) {
          panel(hall, F, h, d); inside(stone, F, h, d, 0)
          const c0 = (h.s0 + h.s1) / 2, t = detail ? 0.05 : 0.09
          box(roof, F, c0 - t, c0 + t, zb, zt, d, d + 0.16, 'tb')
          for (const z of [Z(100.95), Z(104.4)]) box(roof, F, h.s0, h.s1, z - (detail ? 0.08 : 0.14), z + (detail ? 0.08 : 0.14), d, d + 0.12, 'lr')
        }
      } else grid(F, 0, F.L, 0, SOFFIT, c, [...rows(1, 5), ...under], { shift: 1 })
    }
    // the box: end wall with 8 windows, short side with 3, closed underside
    const FN = face(p(BX - g, yb), p(W + g, yb)), FS = face(p(BX, low), p(BX, yb - g)), body = N - 0.2
    grid(FN, 0, FN.L, SOFFIT, CROWN, cols(0.25, FN.L - 0.25, 8), rows(7, 15), { shift: detail ? 0 : 1 })
    { const s0 = body - low; grid(FS, s0, FS.L, SOFFIT, CROWN, cols(s0 + 0.1, FS.L - 0.3, 3), rows(7, 15)); panel(stone, FS, { s0: 0, s1: s0, z0: SOFFIT, z1: TOP }, 0) }
    nick(p(BX, yb), k > 0 ? [-1, 0] : [1, 0], k > 0 ? [0, -1] : [0, 1], SOFFIT, TOP)
    nick(p(W, yb), k > 0 ? [1, 0] : [-1, 0], k > 0 ? [0, -1] : [0, 1], SOFFIT, TOP)
    const box4 = notched([p(W, low), p(BX, low), p(BX, yb), p(W, yb)], [2, 3])
    flat(stone, box4, SOFFIT, false)
    if (detail) for (let i = 1; i < 8; i++) { const x = W + 0.7 + ((BX - W - 1.4) * i) / 8; joint(roof, p(x, low + 0.05), p(x, yb - 0.35), SOFFIT) }

    // ----- open crown: two storeys of free-standing grid under beams -----
    {
      const t = 0.5, zA = CROWN, z16 = head(16), z17 = sill(17), zL = head(17)
      flat(roof, notched([p(W + 0.1, body), p(BX - 0.1, body), p(BX - 0.1, yb - 0.1), p(W + 0.1, yb - 0.1)], [2, 3]), zA)
      const back = face(p(BX, body), p(W, body)) // wall of the tower behind it
      panel(stone, back, { s0: 0, s1: back.L, z0: zA, z1: zL }, 0)
      if (detail) for (const [z0, z1] of [[sill(16), head(16)], [sill(17), head(17) - 0.5]]) for (const [a, b] of cols(0.9, back.L - 0.9, 6)) { box(roof, back, a - 0.12, b + 0.12, z0 - 0.12, z1 + 0.12, 0, 0.08); panel(window, back, { s0: a, s1: b, z0, z1 }, 0.15); edge(roof, back, a, b, z0, z1, 0.08, 0.15) }
      const open = (F: Face, s0: number, s1: number, cs: [number, number][], endL: boolean, endR: boolean) => {
        const ed = [s0, ...cs.flat(), s1]
        for (let i = 0; i < ed.length; i += 2) box(stone, F, ed[i], ed[i + 1], zA, zL, -t, 0, 'tbK' + (i === 0 && !endL ? 'l' : '') + (i + 2 >= ed.length && !endR ? 'r' : ''))
        for (const [a, b] of cs) { box(stone, F, a, b, zA, sill(16), -t, 0, 'lrbK'); box(stone, F, a, b, z16, z17, -t, 0, 'lrK') }
        box(stone, F, s0, s1, zL, TOP, -t, 0, 'K' + (endL ? '' : 'l') + (endR ? '' : 'r'))
      }
      open(FN, 0, FN.L, cols(0.25, FN.L - 0.25, 8), false, false)
      { const s0 = body - low; open(FS, s0, FS.L, cols(s0 + 0.1, FS.L - 0.3, 3), false, false) }
      const FO = face(p(W, yb - g), p(W, body)); open(FO, 0, FO.L, cols(m22, m22 + p22 * 3, 3), false, false)
      // top of the notched corners
      for (const q of [W, BX]) { const e = q === W ? 1 : -1, c = [p(q + e * g, yb - g), p(q + e * (g + 0.3), yb - g), p(q + e * (g + 0.3), yb - g - 0.3), p(q + e * g, yb - g - 0.3)]; poly(stone, c.map((v: XY) => at(v, TOP)), [0, 0, 1]) }
      // beams from the end wall to the tower, louvres between them
      const nb = detail ? 8 : 4, x0 = W + t, x1 = BX - t, pb = (x1 - x0) / nb, wb = detail ? 0.27 : 0.4
      for (let i = 1; i < nb; i++) { const x = x0 + pb * i, a = p(x - wb, body), b = p(x + wb, yb - t); block(stone, Math.min(a[0], b[0]), Math.max(a[0], b[0]), Math.min(a[1], b[1]), Math.max(a[1], b[1]), Z(157.45), Z(158.25)) }
      const nl = detail ? 6 : 2
      for (let j = 0; j < nl; j++) { const y = body + ((yb - t - body) * (j + 0.5)) / nl, a = p(x0, y - (detail ? 0.14 : 0.3)), b = p(x1, y + (detail ? 0.14 : 0.3)); block(dark, Math.min(a[0], b[0]), Math.max(a[0], b[0]), Math.min(a[1], b[1]), Math.max(a[1], b[1]), Z(157.55), Z(157.75)) }
    }
    // sign on the end of the box, over the openings (north: photos; south: unknown, left out)
    if (detail && k > 0) sign(FN, 0.5, 11.6, 0.72, 0)
  }
  if (detail) {
    const FW = face([W, NB - g], [W, S + g]), FE = face([E, SB + g], [E, N - g])
    sign(FW, 10.6, 21.6, 0.7, 1); sign(FE, 10.4, 21.9, 0.7, 1)
  }

  // ----- main roof -----
  {
    const b = N - 0.2, c = S + 0.2, gl = N - 0.8, gs = S + 0.8
    const P = notched([[W, S], [BOXS - SLOT, S], [BOXS - SLOT, gs], [BOXS, gs], [BOXS, c], [E, c], [E, N], [BOXN + SLOT, N], [BOXN + SLOT, gl], [BOXN, gl], [BOXN, b], [W, b]], [0, 6])
    lid(P, TOP, ROOF, 0.45)
    // the inner wall of the crowns rises over their floor to the parapet
    for (const [q, r] of [[[BOXN, b], [W, b]], [[BOXS, c], [E, c]]] as [XY, XY][]) panel(stone, face(q, r), { s0: 0.5, s1: face(q, r).L - 0.5, z0: head(17), z1: TOP }, 0)
    // plant: two nested frames, a metal roof and the window-cleaning crane on its rails
    const ring = (x0: number, x1: number, y0: number, y1: number, z: number) => { const t = 0.35; block(stone, x0, x1, y0, y0 + t, ROOF, z, 'b'); block(stone, x0, x1, y1 - t, y1, ROOF, z, 'b'); block(stone, x0, x0 + t, y0 + t, y1 - t, ROOF, z, 'bfK'); block(stone, x1 - t, x1, y0 + t, y1 - t, ROOF, z, 'bfK') }
    ring(-13.5, -5.5, -0.9, 24.6, Z(158.7)); if (detail) ring(-12.1, -6.7, 0.1, 23.4, Z(159.1))
    block(roof, -11.7, -7.1, 0.5, 4.2, ROOF, Z(159), 'b')
    block(dark, -10.6, -10.35, 4.3, 21.5, ROOF, Z(158.2), 'b'); block(dark, -8.5, -8.25, 4.3, 21.5, ROOF, Z(158.2), 'b')
    block(roof, -10.8, -8.1, 18.4, 21.2, Z(158.2), Z(160))
    bar(roof, [-9.4, 19.8, Z(160.3)], [-9.6, 5.2, Z(160.7)], detail ? 0.6 : 0.9)
    block(roof, -16.4, -14.9, 5.6, 12.4, ROOF, Z(158.5), 'b')
    if (detail) {
      block(dark, -10.4, -8.8, 6.4, 8.6, Z(158.2), Z(160.2)); bar(dark, [-9.6, 7.4, Z(160.1)], [-9.6, 7.4, Z(160.9)], 0.4)
      for (const [x, y] of [[-17, 4], [-17, 2.3], [-2.4, 12.6], [-2.6, 7.1], [-2.7, 3]]) { block(roof, x - 0.55, x + 0.55, y - 0.55, y + 0.55, ROOF, Z(158.05), 'b'); block(dark, x - 0.4, x + 0.4, y - 0.4, y + 0.4, Z(158.05), Z(158.2), 'b') }
    }
  }

  // ===== The wings ==========================================================
  const solar = (O: XY, t: XY, L: number, w: number, n: number, z: number) => {
    // rows of panels along t: low as whole tables, detail split
    const F = face(O, [O[0] + t[0], O[1] + t[1]])
    for (let i = 0; i < n; i++) { const s0 = (L * i) / n + 0.25, s1 = (L * (i + 1)) / n - 0.25; box(dark, F, s0, s1, z, z + 0.32, Math.min(-w, 0), Math.max(-w, 0), 'bK') }
  }
  // ----- east wing along the Suedwall -----
  {
    const x1 = 59, y0 = 12.9
    const FN = face([x1, N], [E - g, N]), end = face([x1, y0], [x1, N]), FS1 = face([E, y0], [28.4, y0]), FS2 = face([28.4, y0], [x1, y0])
    grid(FN, 0, FN.L, 0, WING, cols(0.5, FN.L - 0.55, 39, 2.6), rows(1, 5))
    panel(stone, end, { s0: 0, s1: end.L, z0: 0, z1: WING }, 0)
    grid(FS1, 0, FS1.L, 0, WING, cols(0.4, FS1.L - 0.4, 18, 3.6), rows(1, 5))
    // over the planted court the ground lies one storey higher
    { const c = cols(3.4, FS2.L - 0.6, 18, 3.6); grid(FS2, 0, FS2.L, 0, WING, c, rows(2, 5)) }
    lid([[E, y0], [x1, y0], [x1, N], [E, N]], WING, Z(115.15), 0.6)
    block(dark, 25.7, 28.9, 15, 22.9, Z(115.15), Z(117.1), 'b')
    const z = Z(115.15)
    for (const [a, b] of [[3.2, 11.6], [12.4, 24.6], [31.6, 41.2], [42, 55.6]]) { solar([b, 23.9], [-1, 0], b - a, 3.3, detail ? Math.round((b - a) / 3.2) : 1, z); solar([b, 19], [-1, 0], b - a, 2.9, detail ? Math.round((b - a) / 3.2) : 1, z) }
  }
  // ----- west wing round the corner -----
  {
    const C: XY = [-46.3, 10.2], D: XY = [-63, -18.2], G: XY = [-53.53, -27.78], H: XY = [-44.52, -18.68], K: XY = [-46.6, -16.5], M: XY = [-38.7, S]
    const shop = Z(98.05)
    const front = (F: Face, n: number, plain: number, bays: number, zb: number) => {
      const c = cols(0.5, F.L - 0.5, n), zt = head(1)
      grid(F, 0, F.L, Z(101.1), WING, c, rows(2, 5))
      // ground floor: plain windows, then shopfronts
      const p = (F.L - 1) / n, sP = 0.5 + p * plain
      if (plain) grid(F, 0, sP, 0, Z(101.1), cols(0.5, sP, plain), rows(1, 1))
      const w = (F.L - 0.5 - sP) / bays, d = -0.4, s0 = plain ? sP : 0
      const cs = Array.from({ length: bays }, (_: unknown, i: number): [number, number] => [sP + w * i + 0.24, sP + w * (i + 1) - 0.24]), ed = [s0, ...cs.flat(), F.L]
      panel(stone, F, { s0, s1: F.L, z0: 0, z1: zb }, 0); panel(stone, F, { s0, s1: F.L, z0: zt, z1: Z(101.1) }, 0)
      for (let i = 0; i < ed.length; i += 2) panel(stone, F, { s0: ed[i], s1: ed[i + 1], z0: zb, z1: zt }, 0)
      for (const [a, b] of cs) {
        const h = { s0: a, s1: b, z0: zb, z1: zt }
        panel(hall, F, h, d); inside(stone, F, h, d, 0)
        if (detail) for (let i = 1; i < Math.round(w / 1.5); i++) { const s = a + ((b - a) * i) / Math.round(w / 1.5); box(roof, F, s - 0.05, s + 0.05, zb, zt, d, d + 0.14, 'tb') }
      }
    }
    front(face([W, C[1]], C), 17, 6, 3, Z(97.6))
    { const c: XY = [C[0] + (D[0] - C[0]) * 5 / 11, C[1] + (D[1] - C[1]) * 5 / 11]; front(face(C, c), 10, 0, 5, shop); front(face(c, D), 12, 0, 6, shop + 0.75) }
    { const F = face(D, G); front(F, 9, 0, 3, Z(99.45)) }
    // party wall and its return
    for (const [a, b] of [[G, H], [H, K]]) { const F = face(a, b); panel(stone, F, { s0: 0, s1: F.L, z0: 0, z1: WING }, 0) }
    { const F = face(K, M); grid(F, 0, F.L, 0, WING, cols(0.5, F.L - 0.4, 10, 3.3), rows(1, 5)) }
    { const F = face(M, [W + g, S]); grid(F, 0, F.L, 0, WING, cols(0.4, F.L - 1, 12, 3), rows(1, 5)) }
    lid([[W, S], [W, C[1]], C, D, G, H, K, M], WING, Z(115.15), 0.6)
    const z = Z(115.15), n = detail ? 5 : 1
    solar([-22.2, 8.4], [-1, 0], 21.6, 3.2, detail ? 7 : 1, z); solar([-22.2, 3.9], [-1, 0], 15, 3.2, n, z)
    const u: XY = [(D[0] - C[0]) / 32.95, (D[1] - C[1]) / 32.95]
    const on = (s: number, d: number): XY => [C[0] + u[0] * s - u[1] * d, C[1] + u[1] * s + u[0] * d]
    solar(on(2.4, 2), u, 13.4, 3.1, n, z); solar(on(5, 6.6), u, 10.8, 3.1, n, z); solar(on(22, 2), u, 7.5, 2.4, detail ? 3 : 1, z)
    const X = face(on(17.5, 5.6), on(26, 5.6)); box(roof, X, 0, X.L, z, Z(116.5), -4.2, 0, 'bK')
    if (detail) box(dark, X, 1, 4.4, Z(116.5), Z(116.75), -3.4, -0.8, 'bK')
  }
  // ----- block on the court, glass link, bridge -----
  {
    const x0 = BOXS, x1 = 32.9, y0 = -19.1, y1 = -5.3
    // three storeys over the car yard; the topmost one taller, as the parapet is
    const top: Row = { z0: sill(4), z1: Z(112.7), red: 0 }
    // the lowest sills on the south side stand clear of the website's unfilled terrain
    const R = detail ? [...rows(2, 3), top] : [{ z0: sill(2), z1: head(3), red: 1 }, top]
    for (const [a, b, n] of [[[x0, y0], [x1, y0], 30], [[x1, y0], [x1, y1], 9], [[x0, y1], [x0, y0], 9]] as [XY, XY, number][]) { const F = face(a, b); grid(F, 0, F.L, 0, BLOCK, cols(0.5, F.L - 0.5, n, 3), n === 30 ? R.map((r: Row, i: number): Row => (i ? r : { ...r, z0: r.z0 + 0.45 })) : R) }
    { const F = face([x1, y1], [x0, y1]); grid(F, 0, F.L, 0, BLOCK, cols(0.5, F.L - 0.5, 30, 3), detail ? [...rows(1, 3), top] : [{ z0: sill(1), z1: head(1), red: 0 }, ...R]) }
    lid([[x0, y0], [x1, y0], [x1, y1], [x0, y1]], BLOCK, Z(113.45), 0.6)
    const z = Z(113.45)
    solar([-5.6, -8.4], [1, 0], 35.4, -3.3, detail ? 11 : 1, z); solar([-5.6, -13.2], [1, 0], 33, -3.3, detail ? 10 : 1, z)
    // glass link to the tower
    for (const [a, b] of [[[-8.7, S + 0.75], [-8.7, y1 - 0.27]], [[-5.7, y1 - 0.27], [-5.7, S + 0.75]]] as [XY, XY][]) {
      const F = face(a, b); panel(window, F, { s0: 0, s1: F.L, z0: 0, z1: Z(113.2) }, 0)
      for (let k = 1; k <= 4; k++) box(roof, F, 0, F.L, head(k) + 0.1, head(k) + 0.6, 0, 0.1, 'lr')
    }
    block(roof, -8.8, -5.6, y1 - 0.27, S + 0.75, Z(113.2), Z(113.4), 'Kf')
    // bridge
    const bx0 = 28.4, bx1 = 31.4, by1 = 12.9 + 0.27, by0 = y1 - 0.27, bz = Z(104.45)
    for (const [a, b] of [[[bx1, by0], [bx1, by1]], [[bx0, by1], [bx0, by0]]] as [XY, XY][]) { const F = face(a, b); grid(F, 0, F.L, bz, BRIDGE, cols(0.4, F.L - 0.4, 12, 3), rows(3, 4)) }
    poly(stone, [[bx0, by0, bz], [bx1, by0, bz], [bx1, by1, bz], [bx0, by1, bz]], [0, 0, -1])
    poly(roof, [[bx0, by0, BRIDGE], [bx1, by0, BRIDGE], [bx1, by1, BRIDGE], [bx0, by1, BRIDGE]], [0, 0, 1])
  }

  /** The company's name and its three arcs, from the photos of 2016 and 2017. */
  function sign(F: Face, s0: number, len: number, cap: number, sub: number) {
    const z = head(17) + 0.12, a = sub ? len * 0.52 : len * 0.9
    word(roof, F, 'VOLKSWOHL BUND', s0, z, a, cap, 0.15)
    let e = s0 + a
    if (sub) { word(roof, F, 'VERSICHERUNGEN', e + 0.5, z, len * 0.4, cap * 0.72, 0.12); e += 0.5 + len * 0.4 }
    const pen = new Pen(), r0 = cap * 0.5
    for (const r of [r0, r0 + 0.24, r0 + 0.48]) { pen.moveTo([e + 0.25, z + cap - r + 0.25 - 0.25]); pen.arc([e + 0.25, z + cap], Math.PI / 2, 5) }
    strokes(roof, pen.paths, { width: 0.13, depth: 0.09, place: (u: number, v: number, w: number): V3 => F.P(u, v + 0.05, w) })
  }

  const specs: [Part, MaterialSpec][] = [
    [stone, finish('stone-shell-limestone', 0xddd3c3)],
    [window, { ...PALETTE.window, color: 0x71858f }],
    [hall, windowVariant(2, 0x739a91)],
    [red, finish('panel-red-brown', 0x7d5a4c)],
    [roof, { ...PALETTE.roof, color: 0xa7abab }],
    [dark, finish('metal-dark', 0x4a5158, 0.5)],
  ]
  return specs
}

/** The four sides of an opening, seen from outside. */
function inside(part: Part, F: Face, r: Rect, d0: number, d1: number) {
  const { P, t } = F
  poly(part, [P(r.s0, r.z0, d0), P(r.s0, r.z0, d1), P(r.s0, r.z1, d1), P(r.s0, r.z1, d0)], [t[0], t[1], 0])
  poly(part, [P(r.s1, r.z0, d0), P(r.s1, r.z0, d1), P(r.s1, r.z1, d1), P(r.s1, r.z1, d0)], [-t[0], -t[1], 0])
  poly(part, [P(r.s0, r.z0, d0), P(r.s1, r.z0, d0), P(r.s1, r.z0, d1), P(r.s0, r.z0, d1)], [0, 0, 1])
  poly(part, [P(r.s0, r.z1, d0), P(r.s1, r.z1, d0), P(r.s1, r.z1, d1), P(r.s0, r.z1, d1)], [0, 0, -1])
}
/** The rim of a pane that stands proud of its frame. */
const edge = (part: Part, F: Face, s0: number, s1: number, z0: number, z1: number, d0: number, d1: number) => box(part, F, s0, s1, z0, z1, d0, d1, 'f')
/** A joint strip hanging under a soffit. */
function joint(part: Part, a: XY, b: XY, z: number) {
  const x0 = Math.min(a[0], b[0]) - 0.03, x1 = x0 + 0.06, y0 = Math.min(a[1], b[1]), y1 = Math.max(a[1], b[1])
  block(part, x0, x1, y0, y1, z - 0.06, z, 't')
}

/** Geometric sans-serif capitals of the company's sign. */
function word(part: Part, F: Face, text: string, s0: number, z: number, width: number, cap: number, stroke: number) {
  const pen = new Pen(), R = (n: number) => (n * Math.PI) / 180
  const G: Record<string, [number, (o: number) => void]> = {
    V: [0.74, (o: number) => { pen.moveTo([o, 1]).lineTo([o + 0.37, 0]).lineTo([o + 0.74, 1]) }],
    O: [0.98, (o: number) => { pen.circle([o + 0.49, 0.5], 0.49, 0.5, 14) }],
    L: [0.46, (o: number) => { pen.moveTo([o, 1]).lineTo([o, 0]).lineTo([o + 0.46, 0]) }],
    K: [0.62, (o: number) => { pen.moveTo([o, 0]).lineTo([o, 1]); pen.moveTo([o + 0.58, 1]).lineTo([o + 0.06, 0.48]).lineTo([o + 0.62, 0]) }],
    S: [0.5, (o: number) => { pen.moveTo([o + 0.48, 0.86]).lineTo([o + 0.36, 0.98]).lineTo([o + 0.18, 0.98]).lineTo([o + 0.05, 0.84]).lineTo([o + 0.08, 0.64]).lineTo([o + 0.42, 0.42]).lineTo([o + 0.5, 0.24]).lineTo([o + 0.38, 0.03]).lineTo([o + 0.14, 0.02]).lineTo([o, 0.16]) }],
    W: [1.1, (o: number) => { pen.moveTo([o, 1]).lineTo([o + 0.28, 0]).lineTo([o + 0.55, 0.92]).lineTo([o + 0.82, 0]).lineTo([o + 1.1, 1]) }],
    H: [0.68, (o: number) => { pen.moveTo([o, 0]).lineTo([o, 1]); pen.moveTo([o + 0.68, 0]).lineTo([o + 0.68, 1]); pen.moveTo([o, 0.52]).lineTo([o + 0.68, 0.52]) }],
    B: [0.54, (o: number) => { pen.moveTo([o, 0]).lineTo([o, 1]).lineTo([o + 0.3, 1]).lineTo([o + 0.46, 0.88]).lineTo([o + 0.44, 0.64]).lineTo([o + 0.3, 0.54]).lineTo([o + 0.46, 0.46]).lineTo([o + 0.54, 0.28]).lineTo([o + 0.46, 0.08]).lineTo([o + 0.3, 0]).lineTo([o, 0]) }],
    U: [0.64, (o: number) => { pen.moveTo([o, 1]).lineTo([o, 0.32]).arc([o + 0.32, 0.32], R(180), 6).lineTo([o + 0.64, 1]) }],
    N: [0.68, (o: number) => { pen.moveTo([o, 0]).lineTo([o, 1]).lineTo([o + 0.68, 0]).lineTo([o + 0.68, 1]) }],
    D: [0.74, (o: number) => { pen.moveTo([o, 0]).lineTo([o, 1]).lineTo([o + 0.26, 1]).lineTo([o + 0.56, 0.88]).lineTo([o + 0.74, 0.5]).lineTo([o + 0.56, 0.12]).lineTo([o + 0.26, 0]).lineTo([o, 0]) }],
    E: [0.46, (o: number) => { pen.moveTo([o + 0.46, 1]).lineTo([o, 1]).lineTo([o, 0]).lineTo([o + 0.46, 0]); pen.moveTo([o, 0.52]).lineTo([o + 0.42, 0.52]) }],
    R: [0.54, (o: number) => { pen.moveTo([o, 0]).lineTo([o, 1]).lineTo([o + 0.32, 1]).lineTo([o + 0.5, 0.86]).lineTo([o + 0.48, 0.62]).lineTo([o + 0.32, 0.5]).lineTo([o, 0.5]); pen.moveTo([o + 0.28, 0.5]).lineTo([o + 0.54, 0]) }],
    I: [0.02, (o: number) => { pen.moveTo([o + 0.01, 0]).lineTo([o + 0.01, 1]) }],
    C: [0.78, (o: number) => { pen.moveTo([o + 0.78, 0.85]).arc([o + 0.49, 0.5], R(260), 10) }],
    G: [0.84, (o: number) => { pen.moveTo([o + 0.8, 0.84]).arc([o + 0.49, 0.5], R(270), 10); pen.moveTo([o + 0.52, 0.46]).lineTo([o + 0.92, 0.46]).lineTo([o + 0.86, 0.2]) }],
  }
  let x = 0
  for (const c of text) { if (c === ' ') { x += 0.42; continue } G[c][1](x); x += G[c][0] + 0.26 }
  const k = width / (x - 0.26)
  strokes(part, pen.paths.map((p) => p.map((q): XY => [q[0] * k, q[1] * cap])), { width: stroke, depth: 0.09, place: (u: number, v: number, w: number): V3 => F.P(s0 + u, z + v, w) })
}

if (import.meta.main) {
  for (const [file, detail] of [['dortmund-volkswohl-bund.glb', false], ['dortmund-volkswohl-bund.detail.glb', true]] as [string, boolean][]) {
    const parts = build(detail), glb = writeGlb('dortmund-volkswohl-bund', parts.filter(([p]: [Part, MaterialSpec]) => p.triangles).map(([part, material]: [Part, MaterialSpec]) => ({ part, material })), { license: 'CC0-1.0' })
    writeFileSync(new URL(`../models/${file}`, import.meta.url), glb)
    console.log(file, parts.reduce((n: number, [p]: [Part, MaterialSpec]) => n + p.triangles, 0), 'triangles', glb.length, 'bytes', parts.map(([p, m]: [Part, MaterialSpec]) => `${m.name} ${p.triangles}`).join(', '))
  }
}
