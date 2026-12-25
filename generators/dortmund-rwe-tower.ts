/**
 * RWE Tower, Dortmund (2005, Gerber Architekten): a lens-shaped office tower
 * in dark polished granite, on a one-storey ring. Low and detail models.
 *
 * Frame while drawing: x along the lens towards the south-east tip, y towards
 * Platz von Amiens (north-east), z up, metres; bearing 43.7. Origin 7.462227 E
 * 51.516159 N (centroid of way/23641341). Heights are given above sea level
 * and lowered by DATUM (80.4 m, the lowest map terrain under the footprint).
 *
 * Sources
 *  - OpenStreetMap, ODbL: way/23641341, parts way/55604202, 699126189, 699126190.
 *  - Geobasis NRW, dl-de/zero-2-0: DOM and DGM (1 m), true orthophoto, LoD2.
 *    https://www.opengeodata.nrw.de/produkte/geobasis/
 *  - German Wikipedia, "RWE Tower": 91 m, 100 m with the aerial, 1,680 windows,
 *    21 floors. https://de.wikipedia.org/wiki/RWE_Tower
 *  - Wikimedia Commons photos:
 *  - Dortmund - Max-Von-Der-Grün-Platz.jpg — Fred Romero, CC BY 2.0, Taken on 21 August 2
 *    https://commons.wikimedia.org/wiki/File:Dortmund_-_Max-Von-Der-Gr%C3%BCn-Platz.jpg
 *  - Dortmund 2013 - panoramio (4).jpg — Валерий Дед, CC BY 3.0, 24 March 2013 (origi
 *    https://commons.wikimedia.org/wiki/File:Dortmund_2013_-_panoramio_(4).jpg
 *  - Dortmund, Blick zwischen Dortberghaus und Stadtsparkasse.jpg — Mathias Bigge, CC BY-SA 3.0, 2007-08
 *    https://commons.wikimedia.org/wiki/File:Dortmund,_Blick_zwischen_Dortberghaus_und_Stadtsparkasse.jpg
 *  - Dortmund-Innenstadt Bibliothek und RWE Tower.jpg — grafkoks2002, CC BY-SA 3.0, 2007-03-26
 *    https://commons.wikimedia.org/wiki/File:Dortmund-Innenstadt_Bibliothek_und_RWE_Tower.jpg
 *  - Fassade des RWE Towers.jpg — Sven2512, CC BY-SA 2.0 de, 2005-10-14
 *    https://commons.wikimedia.org/wiki/File:Fassade_des_RWE_Towers.jpg
 *  - Max-von-der-Grün-Platz in Dortmund.jpg — MOs810, CC BY 4.0, 2025-09-16 08:39:23
 *    https://commons.wikimedia.org/wiki/File:Max-von-der-Gr%C3%BCn-Platz_in_Dortmund.jpg
 *  - NRW, Dortmund, Altstadt - St. Reinoldi 10.jpg — Островский Александр, Киев, CC BY-SA 3.0, 2009-09-19
 *    https://commons.wikimedia.org/wiki/File:NRW,_Dortmund,_Altstadt_-_St._Reinoldi_10.jpg
 *  - Platz der Deutschen Einheit.jpg — Lucas Kaufmann, CC BY-SA 4.0, 2016-04-26 16:45:26
 *    https://commons.wikimedia.org/wiki/File:Platz_der_Deutschen_Einheit.jpg
 *  - Platz von Amiens, 1, Innenstadt-West, Dortmund.jpg — GeorgDerReisende, CC BY-SA 4.0, 2025-09-17 14:18:18
 *    https://commons.wikimedia.org/wiki/File:Platz_von_Amiens,_1,_Innenstadt-West,_Dortmund.jpg
 *  - RWE -Tower Dortmund.jpg — DortmunderWestfront, CC BY-SA 4.0, 2014-09-04 13:28:58
 *    https://commons.wikimedia.org/wiki/File:RWE_-Tower_Dortmund.jpg
 *  - RWE Tower Dortmund - Kantine oben im Turm.jpg — Simon Bierwald from Dortmund, Germany, CC BY-SA 2.0, 2015-04-15 19:10
 *    https://commons.wikimedia.org/wiki/File:RWE_Tower_Dortmund_-_Kantine_oben_im_Turm.jpg
 *  - RWE Tower Dortmund.jpg — AcoQ, Public domain, 2010-07-16
 *    https://commons.wikimedia.org/wiki/File:RWE_Tower_Dortmund.jpg
 *  - RWE Tower.jpg — Lucas Kaufmann, CC BY-SA 4.0, 2017-06-20 20:51:05
 *    https://commons.wikimedia.org/wiki/File:RWE_Tower.jpg
 *  - RWE-IMG 2333.JPG — Mathias Bigge, CC BY-SA 3.0, 2007
 *    https://commons.wikimedia.org/wiki/File:RWE-IMG_2333.JPG
 *  - RWE-IMG 2334.JPG — Mathias Bigge, CC BY-SA 2.5, 2007
 *    https://commons.wikimedia.org/wiki/File:RWE-IMG_2334.JPG
 *  - RWE-Tower.jpg — RiniIngwer (assumed by Commons), CC BY-SA 3.0, 21 January 2004 (acc
 *    https://commons.wikimedia.org/wiki/File:RWE-Tower.jpg
 *  - RWETower.jpg — Sven2512, CC BY-SA 2.0 de, 8 January 2007, 17:3
 *    https://commons.wikimedia.org/wiki/File:RWETower.jpg
 *  The GFDL and FAL files of the Commons category were not opened.
 *
 * Measured
 *  - Both arcs (LoD2 plan, checked on the orthophoto), the two roof planes that
 *    fall inwards (surface model: 0.26 and 0.74 m per m), spine gutter, plant
 *    wells, crane, ring and canopy heights, streets (82 m west, 83.4 m on the
 *    square, 84 m east). Highest point 174.3 m a.s.l. = 90.9 m over the square,
 *    published 91 m.
 *  - The surface model gives street level inside the ring; its edges, LoD2 and the
 *    orthophoto show a roof at 87.9 m, which is what is drawn.
 * Counted: 21 rows of windows over the ground floor; about 40 windows a row on
 *    each side (1,680 / 21 = 80 for both). Storey pitch 3.455 m and window
 *    height fitted to the 2025 photo of the square.
 * Published: aerial tip, 100 m over the square. Its place on the roof is where
 *    the line of sight from St. Reinoldi crosses the mast in the surface model.
 * Estimated: window width 0.9 m and depth 0.32 m, the ground-floor bays and
 *    shopfronts, the arcade piers (about 6 m apart, read off the 2025 photo), posts and shops under the south canopy, chiller sizes.
 * Not seen in any photo: the ring's east and south sides at street level.
 * Left out: the RWE letters over the entrance (2007 photos; not legible in the
 *    2025 one), tenants' signs, the sculpture on the square.
 *
 * Night: windows, and the blue light line in the tip slots (photo of 2007; no
 *    newer night photo found).
 */
import { Part, writeGlb, type MaterialSpec, type V3 } from './mesh'
import { PALETTE, finish } from './palette'
import { type XY, type Face, at, bar, box, block, face, flat, grow, panel, poly } from './dortmund-opernhaus'
import { writeFileSync } from 'node:fs'

const DATUM = 80.4
const Z = (asl: number) => asl - DATUM

// ===== The lens: two arcs over one chord, a 1.3 m slot at each tip ==========
const CX = -5.4, HALF = 27.4
type Arc = { side: 1 | -1; tip: number; R: number; cy: number }
const arc = (side: 1 | -1, tip: number, apex: number): Arc => {
  const s = Math.abs(apex - tip), R = (HALF * HALF + s * s) / (2 * s)
  return { side, tip, R, cy: apex - side * R }
}
const NE = arc(1, 3.4, 16.15), SW = arc(-1, 2.1, -10.7)
const yOn = (A: Arc, x: number, inset = 0) => A.cy + A.side * Math.sqrt(Math.max(0, (A.R - inset) ** 2 - (x - CX) ** 2))
/** Two roof planes that both fall inwards: the wall tops are cut by them. */
const topNE = (y: number) => Z(165.5 + (y - 5) * 0.262)
const topSW = (y: number) => Z(166.4 - y * 0.74)
const SPINE0 = 0.3, SPINE1 = 4.2, GUTTER = Z(164.5), WELL = Z(162.5)

// ===== Storeys: 21 rows of windows over a tall ground floor =================
const PITCH = 3.455, ROWS = 21, WINDOWS = 40, BLANK = 2.5
const sill = (k: number) => Z(88.65 + PITCH * k), head = (k: number) => Z(91.4 + PITCH * k)
const topHead = (A: Arc, y: number) => A === NE ? Z(159.6 + ((y - 4) / 12.15) * 1.25) : Z(159.6 + ((1 - y) / 11.7) * 2.4)
const LINTEL = Z(87.1), ROOF = Z(87.9), RECESS = 0.32
/** Street level round the building (measured; the map's terrain agrees to 0.3 m). */
const street = (x: number) => Z(Math.max(82.1, Math.min(83.35, 82.1 + (x + 31) * 0.12)))

// ===== The low building round the foot ======================================
const OUTER: XY[] = [[-15.6, 21.6], [-12, 21.8], [-8.3, 21.8], [-3.8, 21.4], [0.6, 20.65], [5.5, 19.35], [10.4, 17.6]]
const EAST: XY[] = [[10.4, 17.6], [15.3, 15.1], [19.9, 11.9], [24.4, 7.7], [28.5, 2.3], [31.2, -2.6]]
const BACK: XY[] = [[23.7, -2.4], [18.4, -7.3], [7.6, -23.4]] // shopfronts behind the south canopy
const WEST: XY[] = [[7.6, -23.4], [1.6, -21.1], [-6.3, -17.1], [-16.4, -10.9], [-21.8, -7.2], [-25.2, yOn(SW, -25.2) + 0.03]]

export function build(detail: boolean) {
  const granite = new Part(), window = new Part(), glass = new Part(), roof = new Part(), trim = new Part(), neon = new Part()

  // ----- the two curved walls -----
  for (const A of [NE, SW]) {
    const half = Math.asin(HALF / A.R), n = detail ? WINDOWS : WINDOWS / 2, blank = BLANK / A.R
    // boundaries as angles from the arc's axis, walking with the building on the left
    const angles = [-half, ...Array.from({ length: n + 1 }, (_: unknown, i: number) => -half + blank + ((2 * (half - blank)) * i) / n), half]
    const pts = angles.map((t: number): XY => [CX - A.side * A.R * Math.sin(t), A.cy + A.side * A.R * Math.cos(t)])
    const crown = A === NE ? topNE : topSW
    // glazed ground floor: the free north-west end and behind the arcade
    const step = detail ? 2 : 1, open = (i: number) => { const j = 1 + step * Math.floor((i - 1) / step); return A === NE && i > 0 && j + step < pts.length && pts[j + step][0] < 10.4 }
    const groups: [number, number][] = detail
      ? Array.from({ length: ROWS }, (_: unknown, k: number) => [k, k] as [number, number])
      : [...Array.from({ length: 10 }, (_: unknown, k: number) => [2 * k, 2 * k + 1] as [number, number]), [20, 20]]
    for (let i = 0; i + 1 < pts.length; i++) {
      const F = face(pts[i], pts[i + 1]), za = crown(pts[i][1]), zb = crown(pts[i + 1][1])
      const ztop = (s: number) => za + ((zb - za) * s) / F.L, n3: V3 = [F.n[0], F.n[1], 0]
      const plain = (s0: number, s1: number, z0: number) => poly(granite, [F.P(s0, z0, 0), F.P(s1, z0, 0), F.P(s1, ztop(s1), 0), F.P(s0, ztop(s0), 0)], n3)
      const xm = (pts[i][0] + pts[i + 1][0]) / 2, isOpen = open(i)
      const base = isOpen ? LINTEL : A === SW && xm < -23.6 ? 0 : ROOF - 0.35
      if (i === 0 || i + 2 === pts.length) { plain(0, F.L, A === NE && xm < -20 ? 0 : base); continue }
      const w = detail ? 0.9 : 1.9, s0 = (F.L - w) / 2, s1 = s0 + w
      plain(0, s0, base); plain(s1, F.L, base)
      const zt = topHead(A, (pts[i][1] + pts[i + 1][1]) / 2)
      // glazing behind, then the spandrels between the piers
      panel(window, F, { s0, s1, z0: sill(0), z1: zt }, -RECESS)
      poly(granite, [F.P(s0, sill(0), -RECESS), F.P(s0, sill(0), 0), F.P(s0, zt, 0), F.P(s0, zt, -RECESS)], [F.t[0], F.t[1], 0])
      poly(granite, [F.P(s1, sill(0), -RECESS), F.P(s1, sill(0), 0), F.P(s1, zt, 0), F.P(s1, zt, -RECESS)], [-F.t[0], -F.t[1], 0])
      const ledge = (z: number, up: boolean) => poly(granite, [F.P(s0, z, -RECESS), F.P(s1, z, -RECESS), F.P(s1, z, 0), F.P(s0, z, 0)], [0, 0, up ? 1 : -1])
      panel(granite, F, { s0, s1, z0: base, z1: sill(0) }, 0); ledge(sill(0), true)
      groups.forEach(([a, b]: [number, number], g: number) => {
        const last = g === groups.length - 1, zh = last ? zt : head(b)
        ledge(zh, false)
        if (last) poly(granite, [F.P(s0, zt, 0), F.P(s1, zt, 0), F.P(s1, ztop(s1), 0), F.P(s0, ztop(s0), 0)], n3)
        else { const zs = sill(groups[g + 1][0]); panel(granite, F, { s0, s1, z0: zh, z1: zs }, 0); ledge(zs, true) }
        // the pale lower light of each window
        if (detail) panel(roof, F, { s0, s1, z0: sill(a), z1: sill(a) + 0.42 }, -RECESS + 0.08)
      })
    }
    // ground floor: a pier to every second window, glass set back between
    for (let i = 1; i + step < pts.length; i += step) {
      const p = pts[i], q = pts[i + step]
      if (!open(i)) continue
      const F = face(p, q), f = street(p[0]), g = street(q[0]), w = 0.42, d = -0.55
      if (detail) poly(granite, [at(p, LINTEL), at(pts[i + 1], LINTEL), at(q, LINTEL)], [0, 0, -1])
      const s0 = w, s1 = F.L - w, zf = Math.max(f, g) + 0.02
      for (const [a, b] of [[0, s0], [s1, F.L]]) panel(granite, F, { s0: a, s1: b, z0: 0, z1: LINTEL }, 0)
      panel(granite, F, { s0, s1, z0: 0, z1: zf }, 0)
      poly(granite, [F.P(s0, zf, d), F.P(s1, zf, d), F.P(s1, zf, 0), F.P(s0, zf, 0)], [0, 0, 1])
      poly(granite, [F.P(s0, LINTEL, d), F.P(s1, LINTEL, d), F.P(s1, LINTEL, 0), F.P(s0, LINTEL, 0)], [0, 0, -1])
      poly(granite, [F.P(s0, zf, d), F.P(s0, zf, 0), F.P(s0, LINTEL, 0), F.P(s0, LINTEL, d)], [F.t[0], F.t[1], 0])
      poly(granite, [F.P(s1, zf, d), F.P(s1, zf, 0), F.P(s1, LINTEL, 0), F.P(s1, LINTEL, d)], [-F.t[0], -F.t[1], 0])
      const mid = Math.abs((p[0] + q[0]) / 2 + 6.5) < 3.4
      panel(window, F, { s0, s1, z0: zf, z1: LINTEL }, d)
      if (detail) {
        if (mid) box(roof, F, s0, s1, zf + 2.3, zf + 2.42, d, d + 0.1, 'lr')
        box(roof, F, F.L / 2 - 0.05, F.L / 2 + 0.05, zf, LINTEL, d, d + 0.1, 'tb')
      }
    }
  }

  // ----- the two tips: a glazed slot between the wall ends, closed on top -----
  /** Where the blank end bay of a wall stops, on the wall line. */
  const endOf = (A: Arc, e: number): XY => { const t = Math.asin(HALF / A.R) - BLANK / A.R; return [CX + e * A.R * Math.sin(t), A.cy + A.side * A.R * Math.cos(t)] }
  for (const e of [-1, 1] as const) {
    const xo = CX + e * HALF, xi = xo - e * 0.45, y0 = SW.tip, y1 = NE.tip, base = e < 0 ? 0 : ROOF - 0.35
    const h0 = topSW(y0), h1 = topNE(y1), sb = endOf(SW, e), nb = endOf(NE, e)
    const F = e < 0 ? face([xi, y1], [xi, y0]) : face([xi, y0], [xi, y1])
    poly(granite, [[xi, y0, base], [xi, y1, base], [xi, y1, h1], [xi, y0, h0]], [e, 0, 0])
    poly(granite, [[xi, y0, base], [xo, y0, base], [xo, y0, h0], [xi, y0, h0]], [0, 1, 0])
    poly(granite, [[xi, y1, base], [xo, y1, base], [xo, y1, h1], [xi, y1, h1]], [0, -1, 0])
    const sB = at(sb, topSW(sb[1])), nB = at(nb, topNE(nb[1])), s0: V3 = [xi, y0, h0], n0: V3 = [xi, y1, h1], up: V3 = [0, 0, 1]
    poly(trim, [sB, [xo, y0, h0], s0], up); poly(trim, [sB, s0, nB], up); poly(trim, [s0, n0, nB], up); poly(trim, [n0, [xo, y1, h1], nB], up)
    poly(granite, [at(sb, WELL), at(nb, WELL), nB, sB], [-e, 0, 0])
    box(neon, F, 0, detail ? 0.14 : 0.3, e < 0 ? Z(86) : ROOF - 0.4, h0 - 0.5, 0, 0.2, 'l')
    for (let k = 0; k <= ROWS; k += detail ? 1 : 3) { const z = sill(k) - 0.45; if (z + 0.35 < h0) box(detail ? window : roof, F, detail ? 0.14 : 0.3, F.L, z, z + (detail ? 0.5 : 0.7), 0, 0.12, 'lr') }
  }

  // ----- roofs -----
  const RIM = 0.45, xs = (a: number, b: number, n: number) => Array.from({ length: n + 1 }, (_: unknown, i: number) => a + ((b - a) * i) / n)
  const N = detail ? 32 : 12
  // coping round each half, falling inwards to the roof 0.35 m lower
  const X0 = Math.max(endOf(NE, -1)[0], endOf(SW, -1)[0]), X1 = 2 * CX - X0
  for (const A of [NE, SW]) {
    const crown = A === NE ? topNE : topSW, t0 = Math.asin(HALF / A.R) - BLANK / A.R, n = detail ? WINDOWS : WINDOWS / 2
    const angles = Array.from({ length: n + 1 }, (_: unknown, i: number) => -t0 + (2 * t0 * i) / n)
    const o = angles.map((t: number): XY => [CX - A.side * A.R * Math.sin(t), A.cy + A.side * A.R * Math.cos(t)])
    const inn = angles.map((t: number, i: number): XY => i === 0 || i === n ? [o[i][0], yOn(A, o[i][0], RIM)] : [CX - A.side * (A.R - RIM) * Math.sin(t), A.cy + A.side * (A.R - RIM) * Math.cos(t)])
    for (let i = 0; i < n; i++) {
      const a = o[i], b = o[i + 1], c = inn[i + 1], d = inn[i], za = crown(a[1]), zb = crown(b[1]), low = A === NE ? WELL : GUTTER
      // the end corners sit on the edge of the tip's cap
      const onCap = (q: XY) => { const e = q[0] < CX ? -1 : 1, u = endOf(SW, e), v = endOf(NE, e), h = topSW(u[1]); return h + ((topNE(v[1]) - h) * (q[1] - u[1])) / (v[1] - u[1]) }
      const zc = i === n - 1 ? onCap(c) : zb, zd = i === 0 ? onCap(d) : za
      poly(trim, [at(a, za), at(b, zb), at(c, zc), at(d, zd)], [0, 0, 1])
      poly(granite, [at(d, low), at(c, low), at(c, zc), at(d, zd)], [CX - d[0], A.cy - d[1], 0])
    }
  }
  // south-west: the steeper glass roof, with an opaque lens along the spine
  {
    const g = xs(X0, X1, N), drop = 0.35
    const zp = (y: number) => topSW(y) - drop
    const inner = (x: number) => { const t = (x + 5.5) / 15.9; return Math.abs(t) >= 1 ? SPINE0 : SPINE0 - 4.2 * (1 - t * t) }
    for (let i = 0; i < N; i++) {
      const [a, b] = [g[i], g[i + 1]], ya = Math.min(SPINE0 - 0.02, yOn(SW, a, RIM - 0.1)), yb = Math.min(SPINE0 - 0.02, yOn(SW, b, RIM - 0.1)), ia = inner(a), ib = inner(b), up: V3 = [0, 0, 1]
      poly(glass, [[a, ya, zp(ya)], [b, yb, zp(yb)], [b, ib, zp(ib)], [a, ia, zp(ia)]], up)
      if (ia < SPINE0 || ib < SPINE0) poly(trim, [[a, ia, zp(ia)], [b, ib, zp(ib)], [b, SPINE0, zp(SPINE0)], [a, SPINE0, zp(SPINE0)]], up)
      poly(granite, [[a, SPINE0, GUTTER], [b, SPINE0, GUTTER], [b, SPINE0, zp(SPINE0)], [a, SPINE0, zp(SPINE0)]], [0, 1, 0])
      // curved purlins, parallel to the opaque lens
      if (detail && ia - ya > 0.6 && ib - yb > 0.6) for (const f of [0.34, 0.68]) {
        const u = ya + (ia - ya) * f, v = yb + (ib - yb) * f, w = 0.07, h = 0.13
        poly(roof, [[a, u - w, zp(u - w) + h], [b, v - w, zp(v - w) + h], [b, v + w, zp(v + w) + h], [a, u + w, zp(u + w) + h]], up)
        poly(roof, [[a, u - w, zp(u - w)], [b, v - w, zp(v - w)], [b, v - w, zp(v - w) + h], [a, u - w, zp(u - w) + h]], [0, -1, 0])
        poly(roof, [[a, u + w, zp(u + w)], [b, v + w, zp(v + w)], [b, v + w, zp(v + w) + h], [a, u + w, zp(u + w) + h]], [0, 1, 0])
        poly(roof, [[a, u - w, zp(u - w)], [a, u + w, zp(u + w)], [a, u + w, zp(u + w) + h], [a, u - w, zp(u - w) + h]], [-1, 0, 0])
        poly(roof, [[b, v - w, zp(v - w)], [b, v + w, zp(v + w)], [b, v + w, zp(v + w) + h], [b, v - w, zp(v - w) + h]], [1, 0, 0])
      }
      if (i && (detail || i % 2 === 0) && ia - ya > 1) {
        const w = detail ? 0.09 : 0.16, h = 0.18
        for (const [x, m] of [[a - w, -1], [a + w, 1]]) poly(roof, [[x, ya, zp(ya)], [x, ia, zp(ia)], [x, ia, zp(ia) + h], [x, ya, zp(ya) + h]], [m, 0, 0])
        poly(roof, [[a - w, ya, zp(ya) + h], [a + w, ya, zp(ya) + h], [a + w, ia, zp(ia) + h], [a - w, ia, zp(ia) + h]], up)
        poly(roof, [[a - w, ia, zp(ia)], [a + w, ia, zp(ia)], [a + w, ia, zp(ia) + h], [a - w, ia, zp(ia) + h]], [0, 1, 0])
        poly(roof, [[a - w, ya, zp(ya)], [a + w, ya, zp(ya)], [a + w, ya, zp(ya) + h], [a - w, ya, zp(ya) + h]], [0, -1, 0])
      }
    }
  }
  // the gutter along the spine, with the wall of the north-east roof beside it
  {
    const x0 = X0 - 0.1, x1 = X1 + 0.1
    poly(roof, [[x0, SPINE0 - 0.1, GUTTER], [x1, SPINE0 - 0.1, GUTTER], [x1, SPINE1 + 0.1, GUTTER], [x0, SPINE1 + 0.1, GUTTER]], [0, 0, 1])
    const xe = X1 - CX + 0.05, top = topNE(SPINE1) + 0.25
    block(trim, CX - xe, CX + xe, SPINE1, SPINE1 + 0.4, WELL, top, 'b')
    // north-east: pale membrane between two open plant wells
    const wa = -20.3, wb = 9.9, M = detail ? 16 : 5, g = xs(wa, wb, M), y0 = SPINE1 + 0.4, zp = (y: number) => topNE(y) - 0.35
    for (let i = 0; i < M; i++) { const [a, b] = [g[i], g[i + 1]], ya = yOn(NE, a, RIM - 0.22), yb = yOn(NE, b, RIM - 0.22); poly(trim, [[a, y0, zp(y0)], [b, y0, zp(y0)], [b, yb, zp(yb)], [a, ya, zp(ya)]], [0, 0, 1]) }
    for (const [x, m] of [[wa, -1], [wb, 1]]) { const y = yOn(NE, x, RIM - 0.1); poly(granite, [[x, y0, WELL], [x, y, WELL], [x, y, zp(y)], [x, y0, zp(y0)]], [m, 0, 0]) }
    for (const [a, b] of [[CX - xe + 0.1, wa], [wb, CX + xe - 0.1]]) {
      const k = xs(a, b, 5), P: XY[] = [[a, y0 - 0.1], [b, y0 - 0.1], ...k.slice().reverse().map((x: number): XY => [x, Math.max(y0, yOn(NE, x, RIM - 0.1))])]
      poly(roof, P.map((p: XY) => at(p, WELL)), [0, 0, 1])
    }
    // chillers in the wells
    block(roof, -27, -21.7, 5.5, 7.7, WELL, Z(165.1), 'b'); block(roof, 11.4, 16.4, 5.4, 7.6, WELL, Z(165.1), 'b')
    if (detail) {
      for (const [a, b] of [[-27, -21.7], [11.4, 16.4]]) for (let i = 0; i < 4; i++) for (const y of a < 0 ? [6.05, 7.15] : [5.95, 7.05]) { const c = a + ((b - a) * (i + 0.5)) / 4; block(granite, c - 0.42, c + 0.42, y - 0.42, y + 0.42, Z(165.1), Z(165.22), 'b') }
      block(trim, 11, 12.6, 9.4, 11, WELL, Z(164.4), 'b'); block(trim, -23.6, -21.4, 8.7, 9.8, WELL, Z(164.2), 'b')
      block(roof, -5, -3.4, 8.6, 9.4, zp(8.6) - 0.1, zp(9.4) + 0.5, 'b')
    }
    // window-cleaning crane, parked along the gutter, and the aerial
    block(trim, -0.8, 1.4, 1.2, 3.3, GUTTER, Z(168.2), 'b')
    bar(trim, [0.3, 2.3, Z(168.75)], [-13, 3.2, Z(169.2)], detail ? 0.7 : 1.1)
    if (detail) { bar(trim, [-13, 3.2, Z(168.9)], [-13, 3.2, Z(167.2)], 0.5); bar(roof, [0.3, 2.3, Z(168.1)], [0.3, 2.3, Z(170.6)], 0.5); bar(roof, [0.3, 2.3, Z(170.5)], [-7, 2.8, Z(169.2)], 0.12) }
    const ax = -6.5, ay = 8.1, z0 = topNE(ay) - 0.45
    const m = detail ? 0.3 : 0.45
    bar(trim, [ax, ay, z0], [ax, ay, Z(176)], m); bar(trim, [ax, ay, Z(176)], [ax, ay, Z(183.4)], m * 0.55)
  }

  // ----- the arcade on Platz von Amiens: glass roof on granite piers -----
  {
    const top = Z(88.3), thick = 0.3, inner = OUTER.map((p: XY): XY => { const x = -15.2 + ((p[0] + 15.6) / 26) * 25.6; return [x, yOn(NE, x) - 0.3] }), it = Z(88.55)
    const up: V3 = [0, 0, 1], down: V3 = [0, 0, -1]
    for (let i = 0; i + 1 < OUTER.length; i++) {
      const [a, b, c, d] = [OUTER[i], OUTER[i + 1], inner[i + 1], inner[i]]
      poly(glass, [at(a, top), at(b, top), at(c, it), at(d, it)], up)
      poly(glass, [at(a, top - thick), at(b, top - thick), at(c, it - thick), at(d, it - thick)], down)
      const F = face(b, a) // looks outwards
      box(granite, F, 0, F.L, LINTEL, top + 0.12, -0.7, 0, 'lrK')
      if (detail) for (const t of [0.33, 0.67]) {
        const p: XY = [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t], q: XY = [d[0] + (c[0] - d[0]) * t, d[1] + (c[1] - d[1]) * t]
        const u: XY = [p[0] + (q[0] - p[0]) * 0.13, p[1] + (q[1] - p[1]) * 0.13]
        bar(roof, at(u, top + 0.07), at(q, it + 0.04), 0.16)
      }
    }
    // piers about 6 m apart, as in the 2025 photo; the last bay ends on the wall of the ring
    for (const [i, t] of [[0, 0], [1, 0.62], [3, 0.2], [4, 0.45]] as [number, number][]) {
      const F = face(OUTER[i + 1], OUTER[i]), s = i === 0 ? F.L - 1 : F.L * (1 - t) - 0.5
      box(granite, F, s, s + 1, 0, LINTEL, -0.7, 0, 'tK')
    }
    // the open end: a beam back to the tower
    const a = OUTER[0], b = inner[0], E = face(a, b)
    box(granite, E, 0, E.L, LINTEL, Z(88.5), -0.6, 0, 'K')
  }

  // ----- the solid ring to the east, south and west -----
  {
    const ring: XY[] = [...EAST, ...BACK, ...WEST.slice(1)]
    const tip: XY = [-25.2, 1.2], back: XY = [10.4, 1.2]
    const plan = [...ring, tip, back].reverse()
    flat(roof, plan, ROOF - 0.3)
    const wallTop = ROOF + 0.12
    const run = (P: XY[], o: { shops: number; from?: number; to?: number }) => {
      for (let i = 0; i + 1 < P.length; i++) {
        const F = face(P[i + 1], P[i]), n = Math.max(1, Math.round(F.L / o.shops)), f = P === WEST ? (x: number) => Z(Math.min(83.35, 82.15 + (x + 28) * 0.034)) : () => Z(83.75)
        for (let k = 0; k < n; k++) {
          const s0 = (F.L * k) / n, s1 = (F.L * (k + 1)) / n, m = 0.4, x = F.P((s0 + s1) / 2, 0, 0)[0], g = f(x) + 0.02, h = Z(86.9), d = -0.5
          const shop = !(P === WEST && x > 0.8) // the south-west end is a blank wall
          if (!shop) { panel(granite, F, { s0, s1, z0: 0, z1: wallTop }, 0); continue }
          panel(granite, F, { s0, s1: s0 + m, z0: 0, z1: wallTop }, 0); panel(granite, F, { s0: s1 - m, s1, z0: 0, z1: wallTop }, 0)
          panel(granite, F, { s0: s0 + m, s1: s1 - m, z0: 0, z1: g }, 0); panel(granite, F, { s0: s0 + m, s1: s1 - m, z0: h, z1: wallTop }, 0)
          panel(window, F, { s0: s0 + m, s1: s1 - m, z0: g, z1: h }, d)
          const t = F.t
          poly(granite, [F.P(s0 + m, g, d), F.P(s0 + m, g, 0), F.P(s0 + m, h, 0), F.P(s0 + m, h, d)], [t[0], t[1], 0])
          poly(granite, [F.P(s1 - m, g, d), F.P(s1 - m, g, 0), F.P(s1 - m, h, 0), F.P(s1 - m, h, d)], [-t[0], -t[1], 0])
          poly(granite, [F.P(s0 + m, h, d), F.P(s1 - m, h, d), F.P(s1 - m, h, 0), F.P(s0 + m, h, 0)], [0, 0, -1])
          poly(granite, [F.P(s0 + m, g, d), F.P(s1 - m, g, d), F.P(s1 - m, g, 0), F.P(s0 + m, g, 0)], [0, 0, 1])
          if (detail) box(roof, F, (s0 + s1) / 2 - 0.06, (s0 + s1) / 2 + 0.06, g, h, d, d + 0.1, 'tb')
        }
      }
    }
    run(EAST, { shops: 2.9 }); run(BACK, { shops: detail ? 3.8 : 4.8 }); run(WEST, { shops: detail ? 4 : 5 })
    // closing pieces: the short wall to the end of the south canopy
    const S = face(BACK[0], EAST[EAST.length - 1])
    panel(granite, S, { s0: 0, s1: S.L, z0: 0, z1: wallTop }, 0)
    // coping
    const cop = [...ring].reverse(), n = cop.length
    for (let i = 0; i + 1 < n; i++) {
      const F = face(cop[i], cop[i + 1]), q = grow(cop, -0.45)
      poly(trim, [at(cop[i], wallTop), at(cop[i + 1], wallTop), at(q[i + 1], wallTop), at(q[i], wallTop)], [0, 0, 1])
      poly(granite, [at(q[i], ROOF - 0.3), at(q[i + 1], ROOF - 0.3), at(q[i + 1], wallTop), at(q[i], wallTop)], [-F.n[0], -F.n[1], 0])
    }
    // end wall where the ring meets the open arcade
    const W = face([10.4, 17.6], [10.4, yOn(NE, 10.4) - 0.1])
    box(granite, W, 0, W.L, 0, wallTop + 0.7, -0.3, 0, 'bK')
    // rooflight on the west part
    const K = face([0.6, -18.6], [7.4, -9])
    box(trim, K, 0, K.L, ROOF - 0.3, ROOF + 0.35, -1.7, 0, 'bK')
    panelTop(glass, K, 0.3, K.L - 0.3, -1.4, -0.3, ROOF + 0.41)
    // south canopy: glass on slim posts, in front of the shops
    const C: XY[] = [[8.4, -23.3], [12.7, -25.1], [22.3, -11.4], [27.4, -5.4], [23.9, -2.75], [18.7, -7.35]], z = Z(87.75)
    flat(glass, C, z); flat(glass, C, z - 0.2, false)
    C.forEach((p: XY, i: number) => { const F = face(p, C[(i + 1) % C.length]); box(trim, F, 0, F.L, z - 0.35, z + 0.08, -0.25, 0, 'K') })
    for (const [i, t] of [[1, 0.03], [1, 0.34], [1, 0.66], [2, 0.02], [2, 0.95]] as [number, number][]) {
      const p = C[i], q = C[i + 1], x = p[0] + (q[0] - p[0]) * t, y = p[1] + (q[1] - p[1]) * t, F = face(p, q)
      bar(trim, [x - F.n[0] * 0.5, y - F.n[1] * 0.5, 0], [x - F.n[0] * 0.5, y - F.n[1] * 0.5, z - 0.15], 0.28, false)
    }
  }

  const specs: [Part, MaterialSpec][] = [
    [granite, finish('granite', 0x4d525a, 0.5)],
    [window, { ...PALETTE.window, color: 0x9db3bd }],
    [glass, { ...PALETTE.glass, color: 0x8aa9bb }],
    [roof, { ...PALETTE.roof, color: 0xa3abaf }],
    [trim, { ...PALETTE.trim, color: 0xdedfdb }],
    [neon, finish('neon-blue', 0x6f9fc8)],
  ]
  return specs
}
const lerp = (a: number, b: number, t: number) => a + (b - a) * t
function panelTop(part: Part, F: Face, s0: number, s1: number, d0: number, d1: number, z: number) {
  poly(part, [F.P(s0, z, d0), F.P(s1, z, d0), F.P(s1, z, d1), F.P(s0, z, d1)], [0, 0, 1])
}

if (import.meta.main) {
  for (const [file, detail] of [['dortmund-rwe-tower.glb', false], ['dortmund-rwe-tower.detail.glb', true]] as [string, boolean][]) {
    const parts = build(detail), glb = writeGlb('dortmund-rwe-tower', parts.filter(([p]: [Part, MaterialSpec]) => p.triangles).map(([part, material]: [Part, MaterialSpec]) => ({ part, material })), { license: 'CC0-1.0' })
    writeFileSync(new URL(`../models/${file}`, import.meta.url), glb)
    console.log(file, parts.reduce((n: number, [p]: [Part, MaterialSpec]) => n + p.triangles, 0), 'triangles', glb.length, 'bytes')
  }
}
