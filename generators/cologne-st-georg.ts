/**
 * St. Georg at the Waidmarkt, Köln: a columned basilica of the 11th century
 * with transept and three apses, and in front of it the massive square west
 * choir of the 12th century, a block of tuff, trachyte and
 * basalt with walls up to five metres thick, which has carried a plain hipped
 * lead roof since the rebuilding after the war. The gabled vestibule stands on
 * its north side. Walls, stair buttresses, vestibule and the lean-to along it
 * are joined and make one model.
 *
 * Frame: x along the nave to the apse (east), y north, z up, in metres;
 * y = 0 of the model is 46.75 m above sea level, the lowest ground at the
 * walls (in the east). The ground rises to about 1.3 m in the west and 1.5 m
 * in front of the vestibule; walls run down to 0 and the ledges at the foot
 * lie above the drawn terrain. No lift.
 *
 * Measured
 * - Outline of west choir, transept, conches and apses: OpenStreetMap; the
 *   width of the nave and the bend of the vestibule (4 degrees): orthophoto.
 * - Roofs, from the surface model of Geobasis NRW: west choir eave 13.7,
 *   ridge 27.35 (north to south, 7 m long); nave ridge 19.4, eave 13.2;
 *   transept ridge 18.2; aisles 7.1 to 9.35; conches 11 to 13.85; great apse
 *   10.4 to 13.2. The surface model has holes beside the west choir.
 *
 * Estimated from photos and from the elevation of 1911
 * - Heights of windows, portal, group in the gable, foot and ledges; ball and
 *   cross; the colours.
 * - The vestibule ridge, 11.05: the surface model gives 10.7, the photos of
 *   the front about 11.3.
 * - The south stair buttress: the plan and the orthophoto show it, the surface
 *   model does not. It is taken over from the one in the north.
 * - Pairs of upper windows: the western pair in the north is photographed, the
 *   others stand where the elevation of 1911 has them.
 *
 * Invented or taken over
 * - Which stones of the west choir are dark or pale: only their share and that
 *   the dark ones thicken towards the ground follow the photos.
 * - South and east side: no open photo shows them. The windows of the south
 *   aisle, the south conche and the apses follow the north side, the plan and
 *   the elevation of 1911. The small stack at the south gable can be seen in the
 *   orthophoto and the surface model only; its purpose is unknown.
 *
 * Left out: garden walls and fences, the graves and the bronze panel in the
 * courtyard, the parish buildings next to it, gutters, the finer forms of
 * mosaic and relief, the crosses' coloured bricks. No floodlight: in the open
 * night photo of 2026 only street lamps light the west choir.
 *
 * Sources
 * - St. Georg Köln, Nordseite-0576.jpg, Raimond Spekking, CC BY-SA 4.0: https://commons.wikimedia.org/wiki/File:St._Georg_Köln,_Nordseite-0576.jpg
 * - St. Georg Köln, Nordseite-0579.jpg, Raimond Spekking, CC BY-SA 4.0: https://commons.wikimedia.org/wiki/File:St._Georg_Köln,_Nordseite-0579.jpg
 * - Side view - St. Georg - Cologne - Germany 2017.jpg, José Luiz, CC BY-SA 4.0: https://commons.wikimedia.org/wiki/File:Side_view_-_St._Georg_-_Cologne_-_Germany_2017.jpg
 * - Main portal - St. Georg - Cologne - Germany 2017.jpg, José Luiz, CC BY-SA 4.0: https://commons.wikimedia.org/wiki/File:Main_portal_-_St._Georg_-_Cologne_-_Germany_2017.jpg
 * - Georgskirche Koeln - Testing Sigma 8-16.jpg, A.Savin, CC BY-SA 3.0: https://commons.wikimedia.org/wiki/File:Georgskirche_Koeln_-_Testing_Sigma_8-16.jpg
 * - Sankt Georg Köln 215.jpg, Arabsalam, CC BY-SA 4.0: https://commons.wikimedia.org/wiki/File:Sankt_Georg_Köln_215.jpg
 * - The St. Georg Church and Hermann-Josef-Brunnen on the Waidmarkt in Cologne (2022).jpg, OnwardToThePast, CC BY 4.0: https://commons.wikimedia.org/wiki/File:The_St._Georg_Church_and_Hermann-Josef-Brunnen_on_the_Waidmarkt_in_Cologne_(2022).jpg
 * - Köln st georg vorhalle.jpg, Hans Peter Schaefer, CC BY-SA 3.0: https://commons.wikimedia.org/wiki/File:Köln_st_georg_vorhalle.jpg
 * - Köln, St. Georg, Hof (1).jpg, Palickap, CC BY-SA 4.0: https://commons.wikimedia.org/wiki/File:Köln,_St._Georg,_Hof_(1).jpg
 * - Köln, St. Georg, Hof (2).jpg, Palickap, CC BY-SA 4.0: https://commons.wikimedia.org/wiki/File:Köln,_St._Georg,_Hof_(2).jpg
 * - Friedhof an St. Georg.jpg, Duhon, CC BY 3.0: https://commons.wikimedia.org/wiki/File:Friedhof_an_St._Georg.jpg
 * - Köln st georg friedhof.jpg, Factumquintus, CC BY-SA 3.0 (north aisle windows): https://commons.wikimedia.org/wiki/File:Köln_st_georg_friedhof.jpg
 * - Abriss Waidmarkt mit St. Georg.jpg, Duhon, CC BY 3.0: https://commons.wikimedia.org/wiki/File:Abriss_Waidmarkt_mit_St._Georg.jpg
 * - St. Georg, Köln, Turmkugel mit Kreuz-6624.jpg, Raimond Spekking, CC BY-SA 4.0: https://commons.wikimedia.org/wiki/File:St._Georg,_Köln,_Turmkugel_mit_Kreuz-6624.jpg
 * - Église Saint Georg - Cologne (DEA2) - 2026-09-28 - 1.jpg, Chabe01, CC BY-SA 4.0: https://commons.wikimedia.org/wiki/File:Église_Saint_Georg_-_Cologne_(DEA2)_-_2026-09-28_-_1.jpg
 * - Grundriss St. Georg Köln.jpg, Triptychon, CC BY-SA 4.0: https://commons.wikimedia.org/wiki/File:Grundriss_St._Georg_Köln.jpg
 * - DKdm Stadt Köln Band6 Abt4 - 0410.jpg, Paul Clemen, Hugo Rathgens, Wilhelm Ewald, Public domain: https://commons.wikimedia.org/wiki/File:DKdm_Stadt_Köln_Band6_Abt4_-_0410.jpg
 * - Digital surface and terrain models, LoD2 buildings and orthophotos of North Rhine-Westphalia, Geobasis NRW, dl-de/zero-2-0: https://www.opengeodata.nrw.de/produkte/geobasis/
 */
import { Part, writeGlb, type V3 } from './mesh'
import { PALETTE, finish } from './palette'
import { closeUp, roomFor } from './close-backs'
import * as K from './cologne-gross-st-martin'
import type { Contour, Facet, XY } from './cologne-gross-st-martin'
import { win } from './cologne-st-gereon'
import { band, box, buttress, hole, ring, strip, wall } from './cologne-st-caecilien'

const YC = -1.2 // axis of the nave
const WX0 = -27.1, WX1 = -9.9, WY0 = -10.65, WY1 = 8.1 // the west choir
const AN = 8.1, AS = -10.8, NN = 3.4, NS = -5.8 // north and south walls of the aisles and of the nave
const TX0 = 5.7, TX1 = 16.8, XE = 25.3, GE = 24.9 // transept, east ends of aisles and nave

function build(hi: boolean) {
  const tuff = new Part(), grey = new Part(), slate = new Part(), lead = new Part(), oak = new Part(), glass = new Part()
  const S = (n: number, low: number) => (hi ? n : low), w = { wall: tuff, glass }
  let seed = 23; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647
  /** The iron grid of a window: one post and some rails in front of the pane at depth `d`. */
  const grid = (f: Facet, c: number, wd: number, z0: number, zs: number, d: number, n = 3) => {
    if (!hi) return
    K.bar(slate, f, [c - 0.035, z0], [c + 0.035, z0], zs + wd / 2 - z0 - 0.04, d, d + 0.08)
    for (let k = 1; k <= n; k++) { const z = z0 + ((zs - z0) * k) / n; K.bar(slate, f, [c - wd / 2 + 0.01, z - 0.035], [c + wd / 2 - 0.01, z - 0.035], 0.07, d, d + 0.08) }
  }
  /** A plain round-arched window with a splayed reveal and a sloping stone sill. */
  const light = (f: Facet, c: number, wd: number, z0: number, zs: number, d = 0, n = 3): Contour => {
    const q = win(w, f, d, { c, w: hi ? wd : wd + 0.14, z0, zs, splay: hi ? 0.14 : 0, depth: 0.4, seg: S(10, 4) })
    grid(f, c, wd, z0, zs, d - 0.4, n)
    if (hi) box(slate, f, c - wd / 2 - 0.2, c + wd / 2 + 0.2, z0 - 0.22, z0 - 0.13, d - 0.02, d + 0.08)
    return q
  }
  const eaves = (z: number, o = 0.2, h = 0.3): [number, number][] => (hi ? [[0, z - h], [o * 0.5, z - h * 0.6], [o * 0.5, z - h * 0.35], [o, z - h * 0.1], [o, z], [0, z]] : [[0, z - h], [o, z - h * 0.2], [o, z], [0, z]])
  const ledge: [number, number][] = hi ? [[0, 1.98], [0.14, 2.02], [0.14, 2.14], [0, 2.3]] : [[0, 1.95], [0.14, 2.06], [0, 2.3]] // of dark basalt, round the whole eastern part
  /** A raised seam or rod on a roof face from a to b: `u` across, `n` off the face. */
  const seam = (p: Part, a: V3, b: V3, u: V3, n: V3, r: number, h: number) => {
    const q = (x: V3, e: number, k: number): V3 => [x[0] + u[0] * r * e + n[0] * h * k, x[1] + u[1] * r * e + n[1] * h * k, x[2] + u[2] * r * e + n[2] * h * k]
    K.quad(p, q(a, 1, 0), q(b, 1, 0), q(b, 1, 1), q(a, 1, 1)); K.quad(p, q(b, -1, 0), q(a, -1, 0), q(a, -1, 1), q(b, -1, 1))
    K.quad(p, q(a, -1, 1), q(a, 1, 1), q(b, 1, 1), q(b, -1, 1)); K.quad(p, q(a, -1, 0), q(a, 1, 0), q(a, 1, 1), q(a, -1, 1)); K.quad(p, q(b, 1, 0), q(b, -1, 0), q(b, -1, 1), q(b, 1, 1))
  }

  // ---- the west choir: a square block of tuff, trachyte and basalt
  const GW = 1.3, ET = 13.62
  const north = wall(WX1, WY1, WX0, WY1), west = wall(WX0, WY1, WX0, WY0), south = wall(WX0, WY0, WX1, WY0), PW = 4.15 // PW: width of the stair buttresses
  {
    const big = (f: Facet, c: number) => { // the deep stepped window with shafts in its two corners
      const z0 = 7.45, zs = 11.15, a = (r: number) => K.arch(c, 2 * r, z0, zs, S(16, 6)), r = [1.62, 1.26, 0.92], d = [0, -0.38, -0.78]
      K.reveal(tuff, f, a(r[0]), 0, a(r[0]), d[1]); K.plate(tuff, f, strip(a(r[0]), a(r[1])), [], d[1]); K.reveal(tuff, f, a(r[1]), d[1], a(r[1]), d[2])
      K.plate(tuff, f, strip(a(r[1]), a(r[2])), [], d[2]); hole(tuff, glass, f, a(r[2]), d[2], 0.3); grid(f, c, 1.84, z0, zs, d[2] - 0.3, 5)
      if (hi) for (const e of [-0.46, 0.46]) K.bar(slate, f, [c + e - 0.03, z0], [c + e + 0.03, z0], zs + 0.7 - z0, d[2] - 0.3, d[2] - 0.22)
      for (const [q, k] of [[1.44, 0], [1.09, 1]] as const) {
        if (!hi && k) continue
        for (const e of [-1, 1]) { const [x, y] = f.at(c + e * q, 0, d[k + 1] + 0.18); K.column(grey, x, y, z0 + 0.02, zs, 0.114, S(8, 5), 0, hi) }
        ring(grey, f, c, zs, q - 0.13, q + 0.13, d[k + 1], d[k + 1] + 0.24, S(14, 6))
      }
      band(tuff, f, K.arch(c, 3.9, zs - 0.4, zs, S(16, 6)), K.arch(c, 3.26, zs - 0.4, zs, S(16, 6)), 0, 0.09)
      box(slate, f, c - 1.85, c + 1.85, z0 - 0.36, z0 - 0.09, -0.1, 0.12)
      return a(r[0])
    }
    const cn = 8.6, cw = 9.375, cs = 8.6
    K.plate(grey, north, K.rect(0, north.w, 0, ET), [big(north, cn)]); K.plate(grey, west, K.rect(0, west.w, 0, ET), [big(west, cw)]); K.plate(grey, south, K.rect(0, south.w, 0, ET), [big(south, cs)])
    const east = wall(WX1, WY0, WX1, WY1); K.plate(grey, east, K.rect(0, east.w, 6, ET), [15.9, 2.85].map((c) => hole(grey, slate, east, K.rect(c - 0.12, c + 0.12, 11.6, 12.6), 0, 0.3)))
    // the patchwork: dark stones, thicker below, and pale ones
    const patch = (f: Facet, s0: number, s1: number, c: number, pipes: number[] = []) => {
      const h = S(0.46, 0.92)
      for (let z = 3.55; z < ET - h - 0.1; z += h) for (let s = s0 + 0.04 + rnd() * h; s < s1 - 0.3; ) {
        const l = Math.min(h * (1.1 + 1.6 * rnd()), s1 - 0.04 - s), t = (z - 3.5) / 10, v = rnd(), a = s, b = s + l; s = b
        const mid = z + h / 2, q = Math.abs((a + b) / 2 - c) - l / 2, inWin = z + h > 7.1 && (mid < 10.8 ? q < 1.98 : Math.hypot(Math.max(q, 0), mid - 11.15) < 2.02 + h / 2)
        if (inWin || l < 0.3 || pipes.some((k) => k > a - 0.17 && k < b + 0.17)) continue
        const p = v < 0.46 - 0.34 * t ? slate : v > 0.8 - 0.1 * t ? tuff : undefined; if (p) box(p, f, a + 0.03, b - 0.03, z + 0.03, z + h - 0.03, 0, 0.07)
      }
    }
    patch(north, PW + 0.1, north.w, cn, [north.w - 1.1, PW + 0.35]); patch(west, 0, west.w, cw); patch(south, 0, south.w - PW - 0.1, cs, [1.1])
    // the stair buttresses at the two eastern corners, stepping back
    const pr: XY[] = [[2.1, 0], [2.1, 4.3]]; for (let k = 1; k <= S(12, 5); k++) { const n = S(12, 5), o = 2.1 * (1 - k / n), z = 4.3 + (8.1 * k) / n; pr.push([o, z - (8.1 / n) * 0.7]); pr.push([o, z]) }
    buttress(grey, north, 0, PW, pr.map(([o, z], i): XY => (i === 0 ? [o, 0] : [o, z])).filter((v, i, a) => i === 0 || v[0] !== a[i - 1][0] || v[1] !== a[i - 1][1])); buttress(grey, south, south.w - PW, south.w, pr)
    // the battered foot
    const foot: [number, number][] = hi ? [[1, 0], [1, 2.16], [0.82, 2.26], [0.82, 2.5], [0.6, 2.6], [0.6, 2.86], [0.36, 2.94], [0.36, 3.2], [0, 3.36]] : [[1, 0], [1, 2.16], [0.6, 2.6], [0.6, 2.86], [0, 3.36]]
    K.moulding(slate, [[WX1 - PW + 0.1, WY1], [WX0, WY1], [WX0, WY0], [WX1 - PW + 0.1, WY0]], false, foot)
    for (const [f, s] of [[north, north.w - 1.1], [north, PW + 0.35], [south, 1.1]] as const) box(oak, f, s - 0.07, s + 0.07, 3, ET, 0, 0.16) // copper downpipes
  }
  { // its hipped lead roof with a short ridge from north to south
    const x0 = -27.5, x1 = -9.5, y0 = -11.05, y1 = 8.5, z0 = 13.75, xr = -18.6, r0 = -4.8, r1 = 2.3, zr = 27.35
    const a: V3 = [x0, y0, z0], b: V3 = [x1, y0, z0], c: V3 = [x1, y1, z0], d: V3 = [x0, y1, z0], s: V3 = [xr, r0, zr], n: V3 = [xr, r1, zr], q = [a, b, c, d]
    const lo = q.map(([x, y, z]): V3 => [x, y, z - 0.18]); lead.loft([lo, q]); K.quad(lead, lo[3], lo[2], lo[1], lo[0])
    K.tri(lead, a, b, s); K.quad(lead, b, c, n, s); K.tri(lead, c, d, n); K.quad(lead, d, a, s, n)
    const face = (A: V3, B: V3, T0: V3, T1: V3) => { // from A to B along the eaves, T0 over A's hip and T1 over B's
      const L = Math.hypot(B[0] - A[0], B[1] - A[1]), u: V3 = [(B[0] - A[0]) / L, (B[1] - A[1]) / L, 0], run = Math.abs((T0[0] - A[0]) * u[1] - (T0[1] - A[1]) * u[0]), H = zr - z0, l = Math.hypot(run, H)
      const up: V3 = [-u[1] * (run / l), u[0] * (run / l), H / l], nn: V3 = [u[1] * (H / l), -u[0] * (H / l), run / l], t0 = (T0[0] - A[0]) * u[0] + (T0[1] - A[1]) * u[1], t1 = (T1[0] - A[0]) * u[0] + (T1[1] - A[1]) * u[1]
      const top = (t: number) => (t < t0 ? t / t0 : t > t1 ? (L - t) / (L - t1) : 1) * l, P = (t: number, v: number): V3 => [A[0] + u[0] * t + up[0] * v, A[1] + u[1] * t + up[1] * v, A[2] + up[2] * v]
      const m = Math.round(L / S(0.62, 2.4)), st = L / m
      for (let i = 1; i < m; i++) seam(lead, P(i * st, 0), P(i * st, top(i * st)), u, nn, S(0.03, 0.05), 0.08)
      if (hi) for (let i = 0; i < m; i++) for (let v = 0.75 + (i % 2) * 0.75; ; v += 1.5) { // the laps of the sheets, out of step
        const p0 = i * st + 0.04, p1 = (i + 1) * st - 0.04; if (v > Math.min(top(p0), top(p1)) - 0.05) break
        const g = [P(p0, v), P(p1, v), P(p1, v + 0.3), P(p0, v + 0.3)], o = (x: V3): V3 => [x[0] + nn[0] * 0.045, x[1] + nn[1] * 0.045, x[2] + nn[2] * 0.045]; K.quad(lead, o(g[0]), o(g[1]), g[2], g[3]); K.quad(lead, g[0], g[1], o(g[1]), o(g[0])); K.tri(lead, g[1], g[2], o(g[1])); K.tri(lead, g[0], o(g[0]), g[3])
      }
    }
    face(a, b, s, s); face(b, c, s, n); face(c, d, n, n); face(d, a, n, s)
    const rod = (A: V3, B: V3) => { const l = Math.hypot(B[0] - A[0], B[1] - A[1], B[2] - A[2]), e = [0, 1, 2].map((i) => (B[i] - A[i]) / l), h = Math.hypot(e[0], e[1]), u: V3 = [e[1] / h, -e[0] / h, 0], n: V3 = [-e[2] * (e[0] / h), -e[2] * (e[1] / h), h]; seam(lead, [A[0] - n[0] * 0.08, A[1] - n[1] * 0.08, A[2] - n[2] * 0.08], [B[0] - n[0] * 0.08, B[1] - n[1] * 0.08, B[2] - n[2] * 0.08], u, n, 0.1, 0.18) }
    for (const [A, B] of [[a, s], [b, s], [c, n], [d, n], [s, n]]) rod(A, B)
    // gilded ball and cross with a ring
    const yb = -1.25, zc = 29.8; K.ball(oak, xr, yb, zr - 0.35, 27.95, 0.36, S(12, 8)); K.finialCross(oak, xr, yb, 28.2, 2.6, 1.7, S(0.1, 0.14), 'x')
    for (const m of [1, -1]) { const f = m > 0 ? wall(xr + 1, yb, xr - 1, yb) : wall(xr - 1, yb, xr + 1, yb), n = S(20, 10); for (let i = 0; i < n; i++) { const g = (k: number, r: number): XY => [1 + r * Math.cos((2 * Math.PI * k) / n), zc + r * Math.sin((2 * Math.PI * k) / n)], c4 = [g(i, 0.4), g(i + 1, 0.4), g(i + 1, 0.32), g(i, 0.32)]; const r4: Contour = [c4[3], c4[0], c4[1], c4[2]]; K.fill(oak, f, r4, 0.03); K.quad(oak, f.at(...c4[0], 0), f.at(...c4[1], 0), f.at(...c4[1], 0.03), f.at(...c4[0], 0.03)); K.quad(oak, f.at(...c4[2], 0), f.at(...c4[3], 0), f.at(...c4[3], 0.03), f.at(...c4[2], 0.03)) } }
  }

  // ---- the nave with its clerestory, and the choir bay behind the transept
  const NT = 13.45, R = 19.4, SN = 1.24
  for (const m of [1, -1]) {
    const y = m > 0 ? NN : NS, f = m > 0 ? wall(GE, y, WX1, y) : wall(WX1, y, GE, y), s = (x: number) => (m > 0 ? GE - x : x - WX1)
    K.plate(tuff, f, K.rect(0, f.w, 8.5, NT), (m > 0 ? [-6.6, -4.6, 1.2, 3.2, 18.2, 20.4] : [-7.8, -5.7, 1.2, 3.2, 18.2, 20.4]).map((x) => light(f, s(x), 1.05, 9.8, 11.4)))
    K.moulding(tuff, m > 0 ? [[GE, y], [WX1, y]] : [[WX1, y], [GE, y]], false, eaves(NT, 0.16, 0.24))
  }
  K.gableRoof(slate, -13.8, GE + 0.1, YC - 5, YC + 5, R - 0.2 - SN * 5, R - 0.2, 'x', 0.2)
  { const f = wall(GE, NS, GE, NN), c = 4.6, t = (d: number) => R - SN * d - 0.1; K.plate(tuff, f, [[0, 7], [9.2, 7], [9.2, t(4.6)], [c, t(0)], [0, t(4.6)]], hi ? [hole(tuff, slate, f, K.arch(c, 0.5, 15.2, 16.1, 8), 0, 0.3)] : []); K.gableCoping(tuff, f, c, 5.12, R + 0.12 - SN * 5.12, R + 0.12, 0.42, 0.22) }

  // ---- the transept
  {
    const T = 12.72, RT = 18.2, xc = (TX0 + TX1) / 2, h = (TX1 - TX0) / 2, sl = 0.94, t = (d: number) => RT - 0.1 - sl * d
    for (const f of [wall(TX0, AN, TX0, AS), wall(TX1, AS, TX1, AN)]) K.plain(tuff, f, 6, T)
    for (const m of [1, -1]) {
      const y = m > 0 ? AN : AS, f = m > 0 ? wall(TX1, y, TX0, y) : wall(TX0, y, TX1, y), H: Contour[] = []
      for (const [e, zs] of [[-0.95, 15.6], [0, 16.05], [0.95, 15.6]]) { const o = K.arch(h + e, 0.68, 14.75, zs, S(8, 4)); K.sink(tuff, f, o, 0, 0.28); H.push(o) }
      if (hi) H.push(hole(tuff, slate, f, K.rect(h + 0.42, h + 0.58, 13.98, 14.5), 0, 0.25))
      K.plate(tuff, f, [[0, 0], [2 * h, 0], [2 * h, t(h)], [h, t(0)], [0, t(h)]], H); K.gableCoping(tuff, f, h, h + 0.3, RT - 0.12 - sl * (h + 0.3), RT - 0.12, 0.3, 0.13)
    }
    K.gableRoof(slate, xc - h - 0.4, xc + h + 0.4, AS - 0.2, AN + 0.2, RT - 0.2 - sl * (h + 0.4), RT - 0.2, 'y', 0.2)
    K.block(tuff, 10, 11.5, -10.65, -9.6, 16.5, 19.3); K.block(slate, 9.9, 11.6, -10.75, -9.5, 19.3, 19.45) // a small stack at the south gable
    // the polygonal conches in front of the gables
    const run: [XY[], number][] = [[[[TX1, AN], [13.7, 12.35], [8.7, 12.35], [TX0, AN]], AN], [[[TX0, AS], [8.6, -15.15], [13.8, -15.15], [TX1, AS]], AS]]
    for (const [pts, y] of run) {
      const m = y > 0 ? 1 : -1
      for (const f of K.walls(pts)) K.plate(tuff, f, K.rect(0, f.w, 0, 10.75), [K.sink(tuff, f, K.rect(0.62, f.w - 0.62, 2.6, 10), 0, 0.12, [light(f, f.w / 2, 1.0, 6.9, 8.35, -0.12)])])
      K.moulding(tuff, pts, false, eaves(10.85, 0.3, 0.42)); K.moulding(slate, pts, false, ledge)
      const O = K.walls(pts), e = [O[0].at(O[0].l(0.42), 0, 0.42), O[1].at(O[1].l(0.42), 0, 0.42), O[1].at(O[1].r(0.42), 0, 0.42), O[2].at(O[2].r(0.42), 0, 0.42)].map(([x, yy]): V3 => [x, m > 0 ? Math.max(yy, y) : Math.min(yy, y), 10.87])
      e[0] = [m > 0 ? TX1 + 0.51 : TX0 - 0.51, y, 10.87]; e[3] = [m > 0 ? TX0 - 0.51 : TX1 + 0.51, y, 10.87] // the roof ends at the gable wall
      const lo = e.map(([x, yy, z]): V3 => [x, yy, z - 0.12]); for (let i = 0; i < 3; i++) K.quad(slate, lo[i], lo[i + 1], e[i + 1], e[i]); K.fill(slate, { w: 1, l: () => 0, r: () => 1, n: () => [0, 0, -1], at: (s: number, z: number) => [s, z, 10.75] } as unknown as Facet, [...lo].reverse().map(([x, yy]): XY => [x, yy]), 0)
      K.coneRoof(slate, e, [xc, y, 13.85])
    }
  }

  // ---- the aisles
  const az = (d: number) => 9.35 - 0.46 * d // the top of the aisle roof, d from the nave wall
  for (const m of [1, -1]) for (const [x0, x1, wins] of [[WX1, TX0, m > 0 ? [-4.35, -1.7, 1.0, 3.75] : [-6.7, -3.3, 0.1, 3.6]], [TX1, XE, [18.6, 22.4]]] as [number, number, number[]][]) {
    const y = m > 0 ? AN : AS, f = m > 0 ? wall(x1, y, x0, y) : wall(x0, y, x1, y), s = (x: number) => (m > 0 ? x1 - x : x - x0), yn = m > 0 ? NN - 0.1 : NS + 0.1, AT = az(Math.abs(y - (m > 0 ? NN : NS))) - 0.1
    K.plate(tuff, f, K.rect(0, f.w, 0, AT), wins.map((x) => light(f, s(x), 1.05, 4, 5.55)))
    K.moulding(slate, m > 0 ? [[x1, y], [x0, y]] : [[x0, y], [x1, y]], false, ledge); K.moulding(tuff, m > 0 ? [[x1, y], [x0, y]] : [[x0, y], [x1, y]], false, eaves(AT, 0.16, 0.2))
    if (hi) for (const x of x0 < 0 ? [2.4] : [20.5]) box(lead, f, s(x) - 0.06, s(x) + 0.06, 2.2, AT - 0.12, 0, 0.12)
    const o = 0.38, yo = y + m * o, za = az(Math.abs(y - (m > 0 ? NN : NS)) + o), zi = az(0), X1 = x1 === XE ? x1 + 0.12 : x1 + 0.1, X0 = x0 - 0.1
    K.roofSlab(lead, m > 0 ? [[X0, yn, zi], [X1, yn, zi], [X1, yo, za], [X0, yo, za]] : [[X0, yo, za], [X1, yo, za], [X1, yn, zi], [X0, yn, zi]], 0.16)
    const L = Math.hypot(yo - yn, zi - za), u: V3 = [1, 0, 0], n: V3 = [0, (m * (zi - za)) / L, Math.abs(yo - yn) / L], c = hi ? Math.round((X1 - X0) / 0.7) : 0; for (let i = 1; i < c; i++) { const x = X0 + ((X1 - X0) * i) / c; if (m > 0) seam(lead, [x, yn, zi], [x, yo, za], u, n, 0.03, 0.07); else seam(lead, [x, yo, za], [x, yn, zi], u, n, 0.03, 0.07) }
    if (x1 !== XE) continue
    // east end with its small apse
    const g = m > 0 ? wall(XE, NN - 0.2, XE, y) : wall(XE, y, XE, NS + 0.2), q = g.w, e = (d: number) => az(d) - 0.12
    K.plate(tuff, g, m > 0 ? [[0, 0], [q, 0], [q, e(q - 0.2)], [0.2, e(0)], [0, e(0)]] : [[0, 0], [q, 0], [q, e(0)], [q - 0.2, e(0)], [0, e(q - 0.2)]])
    const ya = m > 0 ? 5.85 : -8.4, xa = XE - 0.55, r = 1.95, a0 = Math.acos(0.55 / r) * (180 / Math.PI), k = S(4, 2)
    for (const i of [-1, 0, 1]) { const v = K.curve(xa, ya, r, (i - 0.5) * (2 * a0) / 3, (i + 0.5) * (2 * a0) / 3, k); K.plate(tuff, v, K.whole(v, 0, 5.95), i ? [] : [light(v, v.w / 2, 0.7, 3.1, 4.4, 0, 2)]) }
    K.moulding(tuff, K.arc(xa, ya, r, -a0, a0, 3 * k), false, eaves(5.95, 0.18, 0.28), true)
    K.coneRoof(slate, K.arc(xa, ya, r + 0.28, -a0 - 4, a0 + 4, 3 * k).map(([x, yy]): V3 => [Math.max(x, XE), yy, 5.96]), [XE, ya, 7.3], { round: true, floor: true })
  }

  K.block(tuff, 23.2, 23.9, AN - 0.1, 13.1, 0, 4.6); K.block(slate, 23.12, 23.98, AN - 0.1, 13.18, 4.6, 4.75) // the garden wall that starts at the north aisle

  // ---- the great apse
  {
    const r = 4.65, X = GE, k = S(3, 2), A = [-90, -72, -24, 24, 72, 90]
    for (let i = 0; i < 5; i++) {
      const wide = i % 4 !== 0, n = wide ? 2 * k : 1, f = K.curve(X, YC - 0.15, r, A[i], A[i + 1], n)
      K.plate(tuff, f, K.whole(f, 0, 10.3), wide ? [K.sink(tuff, f, [[0.3, 2.6], ...Array.from({ length: n - 1 }, (_, j): XY => [(f.w * (j + 1)) / n, 2.6]), [f.w - 0.3, 2.6], [f.w - 0.3, 9.6], ...Array.from({ length: n - 1 }, (_, j): XY => [(f.w * (n - 1 - j)) / n, 9.6]), [0.3, 9.6]], 0, 0.12, [light(f, f.w / 2, 1.2, 4.2, 7.6, -0.12, 5)])] : [])
    }
    const at = A.slice(1).flatMap((a1, i) => { const n = i % 4 ? 2 * k : 1; return Array.from({ length: n }, (_, j) => A[i] + ((a1 - A[i]) * j) / n) }).concat(90), rim = (q: number): XY[] => at.map((a) => [X + q * Math.cos((a * Math.PI) / 180), YC - 0.15 + q * Math.sin((a * Math.PI) / 180)]), P = rim(r); K.moulding(tuff, P, false, eaves(10.4, 0.28, 0.42), true); K.moulding(slate, P, false, ledge, true)
    K.coneRoof(slate, rim(r + 0.38).map(([x, y]): V3 => [x, y, 10.42]), [X, YC - 0.15, 13.2], { round: true, floor: true })
    K.plain(tuff, wall(X, NS, X, YC - 0.15 - r), 5, 10.4) // in the south the apse is a hand wider than the nave
    for (const m of [1, -1]) { const p: V3 = [X, YC - 0.15 + m * (r + 0.38), 10.42], e = m > 0 ? NN - YC + 0.15 : YC - 0.15 - NS, q: V3 = [X, YC - 0.15 + m * e, 10.42], t: V3 = [X, YC - 0.15 + m * e, 10.42 + 2.78 * (1 - e / (r + 0.38))]; if (m > 0) K.tri(slate, p, q, t); else K.tri(slate, q, p, t) }
  }

  // ---- the vestibule, turned by four degrees
  {
    const c4 = Math.cos((4 * Math.PI) / 180), s4 = Math.sin((4 * Math.PI) / 180), P = (e: number, b: number): XY => [-9.95 + e * c4 + b * s4, 22.15 + e * s4 - b * c4], Q = (e: number, b: number, z: number): V3 => [...P(e, b), z]
    const H = 3.45, AP = 11.05, sl = 1.15, top = (e: number) => AP - 0.12 - sl * Math.abs(e), G = 1.5
    const front = wall(...P(H, 0), ...P(-H, 0)), wW = wall(...P(-H, 0), ...P(-H, 12.4)), eW = wall(...P(H, 14.6), ...P(H, 0)), c = H
    // the portal
    const zs = 4.58, a = (r: number): Contour => K.arch(c, 2 * r, 0, zs, S(18, 8)), r = [1.68, 1.32, 1.0], d = [0, -0.32, -0.64]
    { const o = a(r[0]); K.plate(tuff, front, [[0, 0], o[0], ...o.slice(2).reverse(), o[1], [2 * H, 0], [2 * H, top(H)], [c, top(0)], [0, top(H)]]) }
    K.reveal(tuff, front, a(r[0]), 0, a(r[0]), d[1], false); K.plate(tuff, front, strip(a(r[0]), a(r[1])), [], d[1]); K.reveal(tuff, front, a(r[1]), d[1], a(r[1]), d[2], false); K.plate(tuff, front, strip(a(r[1]), a(r[2])), [], d[2]); K.reveal(tuff, front, a(r[2]), d[2], a(r[2]), -0.95, false)
    K.fill(oak, front, K.rect(c - 1, c + 1, 0, zs), -0.95); { const t = K.arch(c, 2, zs, zs + 0.001, S(18, 8)); K.fill(oak, front, t, -0.88) }
    for (const e of [-1, 1]) {
      const q = (r0: number, r1: number, z0: number, z1: number, d0: number, d1: number, p: Part) => box(p, front, Math.min(c + e * r0, c + e * r1), Math.max(c + e * r0, c + e * r1), z0, z1, d0, d1)
      q(1.86, 1.23, 0, 2.15, -0.34, 0.12, slate); q(1.36, 0.9, 0, 2.15, -0.66, -0.2, slate); q(1.06, 0.8, 0, 4.3, -0.97, -0.74, slate)
      q(1.8, 1.23, 4.4, zs, -0.34, 0.08, grey); q(1.36, 0.92, 4.4, zs, -0.68, -0.24, grey)
      for (const [rr, dd] of [[1.51, -0.13], [1.17, -0.45]]) { const [x, y] = front.at(c + e * rr, 0, dd); K.column(grey, x, y, 2.13, 4.42, 0.125, S(10, 6), 0, true) }
      const s0 = e < 0 ? -0.1 : c + 1.8, s1 = e < 0 ? c - 1.8 : 2 * H + 0.1; box(slate, front, s0, s1, 0, 2.3, -0.1, 0.1); if (hi) box(slate, front, s0, s1, 2.3, 2.44, -0.1, 0.17)
      box(tuff, front, e < 0 ? -0.18 : 2 * H - 0.55, e < 0 ? 0.55 : 2 * H + 0.18, 6.42, 6.78, -0.3, 0.24) // kneelers
    }
    K.bar(slate, front, [c - 0.95, 4.28], [c + 0.95, 4.28], 0.36, -0.95, -0.7)
    for (const [rr, dd] of [[1.51, -0.32], [1.17, -0.64]]) if (hi || rr > 1.3) ring(grey, front, c, zs, rr - 0.13, rr + 0.13, dd, dd + 0.26, S(16, 7))
    band(grey, front, K.arch(c, 4.1, zs, zs + 0.001, S(18, 8)), K.arch(c, 3.38, zs, zs + 0.001, S(18, 8)), 0, 0.08)
    if (hi) { // doors with their iron scrolls, the mosaic of St. George and St. Anno
      box(slate, front, c - 0.03, c + 0.03, G, 4.28, -0.95, -0.88)
      for (const e of [-1, 1]) for (const z of [2.25, 3.65]) {
        box(slate, front, Math.min(c + e * 0.8, c + e * 0.12), Math.max(c + e * 0.8, c + e * 0.12), z - 0.03, z + 0.03, -0.95, -0.885)
        for (const v of [-1, 1]) for (const [u, k] of [[0.56, 0.15], [0.26, 0.1]]) { const o = Array.from({ length: 9 }, (_, i): XY => { const t = (i / 8) * 2 * Math.PI; return [c + e * u + k * Math.cos(t), z + v * (k + 0.03) + k * Math.sin(t)] }); for (let i = 0; i < 8; i++) K.bar(slate, front, o[i], o[i + 1], 0.04, -0.95, -0.885) }
      }
      const fig = (p: Part, q: Contour, h = 0.07) => { const g = q.map(([x, z]): XY => [c + x, z]); K.plate(p, front, g, [], -0.88 + h); K.reveal(p, front, g, -0.88, g, -0.88 + h) }
      fig(slate, [[-0.22, 4.68], [0.22, 4.68], [0.17, 4.98], [-0.17, 4.98]]); fig(tuff, K.roundel(0, 5.12, 0.11, 8)); fig(slate, [[-0.09, 5.22], [0.09, 5.22], [0, 5.38]])
      fig(tuff, [[-0.72, 4.72], [-0.6, 4.7], [-0.52, 4.92], [-0.34, 4.86], [-0.3, 4.98], [-0.48, 5.08], [-0.44, 5.26], [-0.56, 5.28], [-0.62, 5.06], [-0.78, 4.98]])
      fig(slate, [[0.36, 4.7], [0.78, 4.68], [0.84, 4.86], [0.62, 5.12], [0.46, 5.02], [0.36, 5.34], [0.24, 5.4], [0.3, 5.14], [0.4, 4.86]])
    }
    // the group in the gable: Mary between two saints
    box(slate, front, c - 1.02, c + 1.02, 6.88, 7.06, 0, S(0.34, 0.3))
    for (const [e, z, wd] of [[-0.62, 8.62, 0.52], [0, 9.0, 0.62], [0.62, 8.62, 0.52]]) {
      const body: Contour = [[c + e - wd * 0.42, 7.05], [c + e + wd * 0.42, 7.05], [c + e + wd * 0.5, z - 0.55], [c + e + wd * 0.26, z - 0.28], [c + e - wd * 0.26, z - 0.28], [c + e - wd * 0.5, z - 0.55]]
      const x = e ? 0.2 : 0.26; K.fill(grey, front, body, x); K.reveal(grey, front, body, 0, body, x)
      const halo = K.roundel(c + e, z - 0.08, wd * 0.52, S(12, 7)); K.fill(grey, front, halo, 0.1); K.reveal(grey, front, halo, 0, halo, 0.1)
      if (hi) { const k = K.roundel(c + e, z - 0.1, 0.15, 8); K.fill(grey, front, k, 0.26); K.reveal(grey, front, k, 0.1, k, 0.26); box(grey, front, c + e - 0.17, c + e + 0.13, z - 0.95, z - 0.6, 0.18, x + 0.09) }
    }
    if (hi) { const k = K.roundel(c, 8.32, 0.11, 8); K.fill(grey, front, k, 0.42); K.reveal(grey, front, k, 0.2, k, 0.42) }
    K.gableCoping(tuff, front, c, H + 0.2, AP - 0.1 - sl * (H + 0.2), AP - 0.1, 0.34, 0.2)
    // side walls: brick to the west, white plaster with small windows to the east
    K.plain(oak, wW, 0, top(H)); for (let k = 0; k < S(8, 4); k++) box(tuff, wW, 0, k % 2 ? 0.3 : 0.55, 2.5 + (k * 3.8) / S(8, 4), 2.5 + ((k + 1) * 3.8) / S(8, 4), 0, 0.07)
    box(slate, wW, 1.4, 1.54, 0, top(H), 0, 0.14)
    K.plate(tuff, eW, K.rect(0, eW.w, 0, top(H)), [1.6, 3.6, 5.8, 8.2, 10.6].map((s) => light(eW, s, 0.8, 4.45, 4.95, 0, 2)))
    K.quad(tuff, Q(-H, 0, 6.6), Q(-H, 13, 6.6), Q(H, 13, 6.6), Q(H, 0, 6.6)) // ceiling
    // slate roof as one folded slab that runs into the nave wall
    const o = H + 0.3, z0 = AP - sl * o, B0 = -0.28, B1 = 18.9, sec: XY[] = [[-o, z0 - 0.2], [0, AP - 0.2], [o, z0 - 0.2], [o, z0], [0, AP], [-o, z0]]
    for (let i = 0; i < 6; i++) { const [a0, a1] = [sec[i], sec[(i + 1) % 6]]; K.quad(slate, Q(a0[0], B0, a0[1]), Q(a1[0], B0, a1[1]), Q(a1[0], B1, a1[1]), Q(a0[0], B1, a0[1])) }
    for (const g of [[0, 1, 4, 5], [1, 2, 3, 4]]) { const v = g.map((i) => sec[i]); K.quad(slate, Q(v[3][0], B0, v[3][1]), Q(v[2][0], B0, v[2][1]), Q(v[1][0], B0, v[1][1]), Q(v[0][0], B0, v[0][1])); K.quad(slate, Q(v[0][0], B1, v[0][1]), Q(v[1][0], B1, v[1][1]), Q(v[2][0], B1, v[2][1]), Q(v[3][0], B1, v[3][1])) }
    // the lean-to over the crosses in the courtyard
    const L0 = 0.35, L1 = 11.6, D = 1.75, ro = [[L0, 0, 4.12], [L0, D, 3.42], [L1, D, 3.42], [L1, 0, 4.12]].map(([s, dd, z]): V3 => eW.at(s, z, dd)); K.roofSlab(oak, [ro[0], ro[1], ro[2], ro[3]], 0.12)
    for (let k = 0; k < 6; k++) { const s = L0 + 0.1 + ((L1 - L0 - 0.75) * k) / 5; box(tuff, eW, s, s + 0.55, 0, 3.38, 1, 1.5); K.quad(tuff, eW.at(s + 0.55, 0, 1), eW.at(s, 0, 1), eW.at(s, 3.38, 1), eW.at(s + 0.55, 3.38, 1)) }
    if (hi) for (let k = 0; k < 5; k++) { const s = L0 + 0.375 + ((L1 - L0 - 0.75) * (k + 0.5)) / 5; box(slate, eW, s - 0.13, s + 0.13, 0.8, 3.3, 0, 0.1); box(slate, eW, s - 0.75, s - 0.13, 2.5, 2.78, 0, 0.1); box(slate, eW, s + 0.13, s + 0.75, 2.5, 2.78, 0, 0.1) }
  }

  return [
    { part: tuff, material: finish('tuff', 0xbfae92) },
    { part: grey, material: finish('trachyte', 0xb0a48f) },
    { part: slate, material: finish('slate-and-basalt', 0x62646a) },
    { part: lead, material: finish('lead-roof', 0x9aa6b1) },
    { part: oak, material: finish('brick-oak-and-gilding', 0xa58a70) },
    { part: glass, material: PALETTE.window },
  ]
}

if (import.meta.main) {
  for (const [hi, file, maxTris, maxBytes] of [[false, 'cologne-st-georg.glb', 6300, 243e3], [true, 'cologne-st-georg.detail.glb', 38000, 1.5e6]] as const) {
    if (process.env.ONLY && (process.env.ONLY === 'detail') !== hi) continue
    const parts = build(hi).filter((p) => p.part.triangles), size = () => writeGlb('St. Georg', parts), n = () => parts.reduce((a, p) => a + p.part.triangles, 0), t0 = n(), b0 = size().length
    if (!process.env.OPEN) closeUp(parts, roomFor(t0, maxTris, b0, maxBytes))
    const glb = size(); await Bun.write(new URL(`../models/${file}`, import.meta.url).pathname, glb)
    console.log(file, n(), 'triangles (', t0, 'before closing )', (glb.length / 1000).toFixed(0), 'kB', parts.map((p) => `${p.material.name} ${p.part.triangles}`).join(', '))
  }
}
