/**
 * Zwinger, Dresden: Matthaeus Daniel Poeppelmann's baroque court (1710-1728) with Gottfried Semper's picture gallery
 * (1847-1855) closing its north-east side, as one connected model.
 *
 *   bun generators/dresden-zwinger.ts        TALLY=1 prints the triangles of each section
 *
 * Frame: +x toward the Glockenspielpavillon (SE), +y toward the Sempergalerie and Theaterplatz (NE), z up, metres.
 * Origin at the centroid of the OSM outline, bearing 57.6. Heights in this file are metres above the moat's drawn
 * bank (106.63 m a.s.l.); the court lies at 4, the Theaterplatz side at 5.3, the rampart behind the Wallpavillon at 12 to 13.
 *
 * Features, in order of identity:
 *  - Kronentor: open passage, coupled columns, open upper storey on clustered piers, dark onion dome with gilded
 *    ribs, eagles and the Polish crown
 *  - Wallpavillon and Glockenspielpavillon: curved fronts of five bays, herms under the cornice, tall arched windows,
 *    scrolled gables, the high crest with Atlas and his globe; the great stair; the clock with its white bells
 *  - the long, straight and curved arcade galleries with walkable roofs, dark balustrades, figures and vases
 *  - four corner pavilions with two lanterns each, dormers, horseshoe stairs and terraces
 *  - Sempergalerie: two window storeys, triumphal arch with three passages, octagonal dome
 *  - Nymphenbad walls with niches, the bank over the moat, the skylit halls on the street side, the rampart deck
 * Low draws fewer and wider windows as flat panels (about two for three on the pavilions, one for two on the long galleries), parapets under one sloped coping, plain masses
 * for sculpture, and only the middle one of each group of arches open. High cuts every opening and has the real bay counts.
 * The whole court shares one budget: balusters are dark sunk panels between posts, and figures are plain posed masses.
 *
 * Sources. Plan: OpenStreetMap relations 4283218 and 3278006 with their parts (ODbL). Heights: GeoSN DOM1 and DGM1,
 * checked with LoD2, and the DOP20 orthophoto (GeoSN, dl-de/by-2-0). Bay heights: the measured drawings of 1878 below,
 * scaled to the DOM. LoD2 gives the Kronentor 39.6; the DOM and photos give about 35.5, followed here.
 * Photos and drawings (Wikimedia Commons; the DD series 05 to 17 and 53 to 58 was used throughout):
 *  https://commons.wikimedia.org/wiki/File:Zwinger,_Dresden,_Alemania,_2026-05-01,_DD_13.jpg, Diego Delso, CC BY-SA 4.0
 *  https://commons.wikimedia.org/wiki/File:Zwinger,_Dresden,_Alemania,_2026-05-01,_DD_12.jpg, Diego Delso, CC BY-SA 4.0
 *  https://commons.wikimedia.org/wiki/File:Zwinger,_Dresden,_Alemania,_2026-05-01,_DD_07.jpg, Diego Delso, CC BY-SA 4.0
 *  https://commons.wikimedia.org/wiki/File:Zwinger,_Dresden,_Alemania,_2026-05-01,_DD_15.jpg, Diego Delso, CC BY-SA 4.0
 *  https://commons.wikimedia.org/wiki/File:Zwinger,_Dresden,_Alemania,_2026-05-01,_DD_05.jpg, Diego Delso, CC BY-SA 4.0
 *  https://commons.wikimedia.org/wiki/File:Dresden_Germany_Glockenspielpavillon-of-Zwinger-Dresden-02.jpg, CEphoto, Uwe Aranas, CC BY-SA 3.0
 *  https://commons.wikimedia.org/wiki/File:20060516020DR_Dresden_Dresdner_Zwinger_Glockenspielpavillon.jpg, Jörg Blobelt, CC BY-SA 4.0
 *  https://commons.wikimedia.org/wiki/File:20060625085DR_Dresden-Altstadt_Theaterplatz_Sempergalerie.jpg, Jörg Blobelt, CC BY-SA 4.0
 *  https://commons.wikimedia.org/wiki/File:Dresden,_Sophienstra%C3%9Fe,_Dresdner_Zwinger,_17.6.2.40-060455.jpg, Albrecht Voß, CC BY-SA 4.0
 *  https://commons.wikimedia.org/wiki/File:Dresden,_Sophienstra%C3%9Fe,_Dresdner_Zwinger,_17.6.2.40-060460.jpg, Albrecht Voß, CC BY-SA 4.0
 *  https://commons.wikimedia.org/wiki/File:Luftbild_Zwinger_Dresden_2014-03-29.jpg, Carsten Pietzsch, CC0
 *  https://commons.wikimedia.org/wiki/File:Dresden-Zwinger_nacht-gp.jpg, Kolossos, CC BY-SA 3.0
 *  https://commons.wikimedia.org/wiki/File:Die_Bauten_von_Dresden_(1878)_Illustrationsseite_024.jpg, Neumann / Richter, CC BY-SA 4.0
 *  https://commons.wikimedia.org/wiki/File:Die_Bauten_von_Dresden_(1878)_Illustrationsseite_025.jpg, Neumann / Richter, CC BY-SA 4.0
 *  https://commons.wikimedia.org/wiki/File:Gurlitt_Dresden_TecZ_1903_074.jpg, Cornelius Gurlitt, CC BY-SA 4.0
 *
 * Colours: photos of 2023 and 2026 show dark grey sheet roofs on the Salon and the Porcelain Pavilion, where OSM says
 * green; the photos are followed. The Glockenspielpavillon's sculpture is still dark, the Wallpavillon's is cleaned.
 * Estimated: the Nymphenbad's grotto wall, the rampart deck and its stair, the inside of the great stair (its treads
 * follow the map's terrain), window counts on the pavilions' street sides. Invented: which figure stands on which post.
 * Left out: the bridge over the moat (way 249574634, mapped on its own), the Meridianhaus, fountains, lawns, cascade.
 */
import { Part, type V3 } from './mesh'
import { finish } from './palette'
import { archShape, face, makeKit, offsetLine, poly, writeModel, type Face, type XY } from './dresden-semperoper'

const LIFT = 0.3 // the map sinks a flat model 0.3 m below the lowest ground it touches (the moat)
const BOT = -LIFT
/** A Part whose heights are metres above the moat's drawn water line. */
class Lifted extends Part {
  private lifted = false // Part.tri calls itself again to turn a face round: lift only once
  override tri(a: V3, b: V3, c: V3, ua?: number[], ub?: number[], uc?: number[], n?: V3[]) {
    if (this.lifted) return super.tri(a, b, c, ua, ub, uc, n)
    const u = (p: V3): V3 => [p[0], p[1], p[2] + LIFT]
    this.lifted = true
    super.tri(u(a), u(b), u(c), ua, ub, uc, n)
    this.lifted = false
  }
}

// ===== Heights above the moat (106.63 m a.s.l.) ==============================
const CRT = 4.0 // the court
const TER = 6.9 // terraces before the pavilions, gallery floors, the ledge over the moat
const ROOF = 13.2 // gallery roofs
const EAVE = 19.6 // corner pavilions
// Gallery openings
const SILL = 7.0, SPR = 10.0, GW = 2.36

type Quad = { sx: number; name: string; yi: number; yo: number; curve: XY[]; pav: [number, number, number, number]; roof: 'P' | 'D' }
type Bay = { w?: number; sill?: number; spr?: number; h0?: number; h1?: number; kind?: 'win' | 'blind' | 'door' | 'open' }

export function buildZwinger(detail: boolean) {
  const K = makeKit(detail)
  const { fpoly, prism, cap, run, lump, limb, box, extrude } = K
  const S = new Lifted(), W = new Lifted(), P = new Lifted(), D = new Lifted(), GL = new Lifted(), G = new Lifted()
  const ALL = [S, W, P, D, GL, G]
  const tally: Record<string, number> = {}
  let last = 0
  const mark = (k: string) => { flush(); const t = ALL.reduce((s: number, p: Lifted) => s + p.triangles, 0); tally[k] = t - last; last = t }
  const nrm3 = (v: V3): V3 => { const l = Math.hypot(v[0], v[1], v[2]) || 1; return [v[0] / l, v[1] / l, v[2] / l] }

  // ===== Cheap shapes: corners shared between faces ==========================
  /** A block on a face: flat front, its four sides sharing the front's corners. `t` tapers the front in. */
  function sbox(p: Part, F: Face, s0: number, s1: number, h0: number, h1: number, d0: number, d1: number, t = 0) {
    const f = [F.P(s0 + t, h0 + t, d1), F.P(s1 - t, h0 + t, d1), F.P(s1 - t, h1 - t, d1), F.P(s0 + t, h1 - t, d1)]
    const w = [F.P(s0, h0, d0), F.P(s1, h0, d0), F.P(s1, h1, d0), F.P(s0, h1, d0)]
    const q = Math.SQRT1_2, nw = [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([a, b]: number[]): V3 => [a * q * F.t[0], a * q * F.t[1], b * q])
    const tri = (a: V3, na: V3, b: V3, nb: V3, c: V3, nc: V3) => p.tri(a, b, c, undefined, undefined, undefined, [na, nb, nc])
    tri(f[0], F.N, f[1], F.N, f[2], F.N); tri(f[0], F.N, f[2], F.N, f[3], F.N)
    if (d0 < 0) { const B: V3 = [-F.N[0], -F.N[1], 0]; tri(w[1], B, w[0], B, w[3], B); tri(w[1], B, w[3], B, w[2], B) } // free-standing: close the back
    for (let i = h0 === BOT ? 1 : 0; i < 4; i++) { const m = (i + 1) % 4; tri(w[i], nw[i], w[m], nw[m], f[m], F.N); tri(w[i], nw[i], f[m], F.N, f[i], F.N) }
  }
  /** A turned body with rings shared between its steps (smooth both ways). Profile [r, z], bottom to top. */
  function turn(p: Part, cx: number, cy: number, prof: XY[], n: number, o: { sx?: number; sy?: number; rot?: number; ph?: number } = {}) {
    const sx = o.sx ?? 1, sy = o.sy ?? 1, cr = Math.cos(o.rot ?? 0), sr = Math.sin(o.rot ?? 0), m = prof.length
    const pn = prof.map((_: XY, k: number): XY => { const a = prof[Math.max(0, k - 1)], b = prof[Math.min(m - 1, k + 1)], l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1; return [(b[1] - a[1]) / l, -(b[0] - a[0]) / l] })
    const V = prof.map(([r, z]: XY, k: number) => Array.from({ length: n }, (_: unknown, i: number): [V3, V3] => {
      const a = (o.ph ?? Math.PI / n) + (2 * Math.PI * i) / n, x = r * Math.cos(a) * sx, y = r * Math.sin(a) * sy, u = (pn[k][0] * Math.cos(a)) / sx, v = (pn[k][0] * Math.sin(a)) / sy
      return [[cx + x * cr - y * sr, cy + x * sr + y * cr, z], r < 1e-6 ? [0, 0, k ? 1 : -1] : nrm3([u * cr - v * sr, u * sr + v * cr, pn[k][1]])]
    }))
    for (let k = 0; k < m - 1; k++) for (let i = 0; i < n; i++) {
      const j = (i + 1) % n, a = V[k][i], b = V[k][j], c = V[k + 1][j], d = V[k + 1][i]
      if (prof[k][0] > 1e-6) p.tri(a[0], b[0], c[0], undefined, undefined, undefined, [a[1], b[1], prof[k + 1][0] > 1e-6 ? c[1] : c[1]])
      if (prof[k + 1][0] > 1e-6) p.tri(a[0], c[0], d[0], undefined, undefined, undefined, [a[1], c[1], d[1]])
    }
  }
  /** A pointed limb with a triangular section, its root inside the body. */
  function arm(p: Part, a: V3, b: V3, r: number) {
    const w = nrm3([b[0] - a[0], b[1] - a[1], b[2] - a[2]]), up: V3 = Math.abs(w[2]) < 0.9 ? [0, 0, 1] : [1, 0, 0]
    const u = nrm3([w[1] * up[2] - w[2] * up[1], w[2] * up[0] - w[0] * up[2], w[0] * up[1] - w[1] * up[0]]), v: V3 = [w[1] * u[2] - w[2] * u[1], w[2] * u[0] - w[0] * u[2], w[0] * u[1] - w[1] * u[0]]
    const N = [0, 1, 2].map((i: number): V3 => { const t = (2 * Math.PI * i) / 3; return [Math.cos(t) * u[0] + Math.sin(t) * v[0], Math.cos(t) * u[1] + Math.sin(t) * v[1], Math.cos(t) * u[2] + Math.sin(t) * v[2]] })
    const R = N.map((n: V3): V3 => [a[0] + r * n[0], a[1] + r * n[1], a[2] + r * n[2]])
    for (let i = 0; i < 3; i++) { const j = (i + 1) % 3; p.tri(R[i], R[j], b, undefined, undefined, undefined, [N[i], N[j], w]) }
  }
  /** A figure h tall facing plan angle dir: a plain one for the balustrades, a fuller one (rich) for the great pieces. */
  function putto(p: Part, x: number, y: number, z: number, h: number, dir: number, v = 0, rich = false) {
    const fx = Math.cos(dir), fy = Math.sin(dir), k = v % 2 ? 1 : -1
    if (!detail) { turn(p, x, y, [[0.2 * h, z], [0, z + h]], 3, { rot: dir }); return }
    const at = (f: number, r: number, u: number): V3 => [x + (fx * f - fy * r * k) * h, y + (fy * f + fx * r * k) * h, z + u * h]
    if (rich) {
      turn(p, x, y, [[0.19 * h, z], [0.13 * h, z + 0.36 * h], [0.19 * h, z + 0.7 * h], [0.06 * h, z + 0.82 * h]], 5, { rot: dir, sx: 0.8, sy: 1.1 })
      const c = at(0.03, 0.02, 0); turn(p, c[0], c[1], [[0, z + 0.76 * h], [0.1 * h, z + 0.89 * h], [0, z + 0.99 * h]], 4)
    } else turn(p, x, y, [[0.2 * h, z], [0.2 * h, z + 0.68 * h], [0.11 * h, z + 0.9 * h], [0, z + 0.96 * h]], 3, { rot: dir + 0.4 * k, sy: 1.15 })
    if (v % 3 === 0) arm(p, at(0, 0.1, 0.7), at(0.1, 0.23, 0.9), 0.08 * h); else arm(p, at(0, 0.12, 0.72), at(0.22, 0.2, 0.42), 0.07 * h)
    if (rich) arm(p, at(0, -0.13, 0.72), at(0.12, -0.27, 0.42), 0.07 * h)
  }
  const statue = (p: Part, x: number, y: number, z: number, h: number, dir: number, o: { pose?: string; side?: 1 | -1 } = {}) => putto(p, x, y, z, h, dir, o.pose === 'raise' ? (o.side === -1 ? 0 : 3) : 1, true)
  /** A column with its base and spreading capital in one turned body. */
  const column = (p: Part, x: number, y: number, rr: number, z0: number, z1: number, o: { n?: number } = {}) => turn(p, x, y, [[rr * 1.35, z0], [rr, z0 + 0.25], [rr * 0.88, z1 - 0.65], [rr * 1.5, z1]], Math.min(5, o.n ?? 5))
  /** A flower vase. */
  function vase(p: Part, x: number, y: number, z: number, h: number, n = 4) {
    if (!detail) { turn(p, x, y, [[0.3 * h, z], [0, z + h]], 3); return }
    turn(p, x, y, [[0.16 * h, z], [0.36 * h, z + 0.62 * h], [0, z + 0.88 * h]], n)
  }

  // ===== The arcade bay ======================================================
  let ARC = 4 // segments of an arch; 6 on the great pieces
  const fine = (n: number) => { flush(); ARC = detail ? n : 4 }
  const arcPts = (s: number, w: number, spr: number, n = ARC): XY[] => Array.from({ length: n + 1 }, (_: unknown, i: number): XY => [s + (w / 2) * Math.cos((Math.PI * i) / n), spr + (w / 2) * Math.sin((Math.PI * i) / n)])
  /** The wall round one arched opening, s0..s1 by h0..h1 at depth d, edge vertices shared with its neighbours. side -1 faces inward. */
  function archWall(p: Part, F: Face, s0: number, s1: number, h0: number, h1: number, s: number, w: number, sill: number, spr: number, d = 0, side = 1) {
    const N: V3 = [F.N[0] * side, F.N[1] * side, 0], q = (pts: XY[]) => poly(p, pts.map(([a, b]: XY) => F.P(a, b, d)), N), a = arcPts(s, w, spr), l = s - w / 2, r = s + w / 2
    if (sill > h0 + 0.01) q([[l, h0], [r, h0], [r, sill], [l, sill]])
    q([[s0, h0], [l, h0], [l, sill], [l, spr], [l, h1], [s0, h1]]); q([[s1, h0], [s1, h1], [r, h1], [r, spr], [r, sill], [r, h0]])
    const m = ARC / 2
    for (let i = 0; i < ARC; i++) q([a[i + 1], a[i], i < m ? [r, h1] : [l, h1]])
    q([a[m], [r, h1], [l, h1]])
  }
  /** Jambs and soffit of an arched opening from d0 (back) to d1, smooth round the arch. */
  function archReveal(p: Part, F: Face, s: number, w: number, sill: number, spr: number, d0: number, d1: number, bottom = true) {
    const a: XY[] = [[s + w / 2, sill], ...arcPts(s, w, spr), [s - w / 2, sill]]
    const nn = a.map((_: XY, i: number): V3 => { const t = i <= 1 ? 0 : i >= a.length - 2 ? Math.PI : (Math.PI * (i - 1)) / ARC; return [-Math.cos(t) * F.t[0], -Math.cos(t) * F.t[1], -Math.sin(t)] })
    for (let i = 0; i < a.length - 1; i++) {
      const A = F.P(a[i][0], a[i][1], d0), B = F.P(a[i][0], a[i][1], d1), C = F.P(a[i + 1][0], a[i + 1][1], d1), E = F.P(a[i + 1][0], a[i + 1][1], d0)
      p.tri(A, B, C, undefined, undefined, undefined, [nn[i], nn[i], nn[i + 1]]); p.tri(A, C, E, undefined, undefined, undefined, [nn[i], nn[i + 1], nn[i + 1]])
    }
    if (bottom) poly(p, [F.P(s - w / 2, sill, d0), F.P(s + w / 2, sill, d0), F.P(s + w / 2, sill, d1), F.P(s - w / 2, sill, d1)], [0, 0, 1])
  }
  /** A raised band round the arch that slopes back to the wall, so it needs no side faces. */
  function archRim(p: Part, F: Face, s: number, w: number, sill: number, spr: number, R: number, d: number, base = 0) {
    const m = (e: number): XY[] => [[s + w / 2 + e, sill], ...arcPts(s, w + 2 * e, spr), [s - w / 2 - e, sill]], a = m(0), b = m(R)
    const nn = a.map((_: XY, i: number): V3 => { const t = i <= 1 ? 0 : i >= a.length - 2 ? Math.PI : (Math.PI * (i - 1)) / ARC; return nrm3([F.N[0] + 0.45 * Math.cos(t) * F.t[0], F.N[1] + 0.45 * Math.cos(t) * F.t[1], 0.45 * Math.sin(t)]) })
    for (let i = 0; i < a.length - 1; i++) {
      const A = F.P(a[i][0], a[i][1], base + d), B = F.P(b[i][0], b[i][1], base), C = F.P(b[i + 1][0], b[i + 1][1], base), E = F.P(a[i + 1][0], a[i + 1][1], base + d)
      p.tri(A, B, C, undefined, undefined, undefined, [nn[i], nn[i], nn[i + 1]]); p.tri(A, C, E, undefined, undefined, undefined, [nn[i], nn[i + 1], nn[i + 1]])
    }
  }
  const pane = (p: Part, F: Face, s: number, w: number, sill: number, spr: number, d: number) => poly(p, [F.P(s - w / 2, sill, d), F.P(s + w / 2, sill, d), ...arcPts(s, w, spr, detail ? ARC : 3).map(([a, b]: XY) => F.P(a, b, d))], F.N)
  /** The dark green frame: transom at the springing and a mullion. */
  function frame(F: Face, s: number, w: number, sill: number, spr: number, d: number) {
    const q = (a: number, b: number, c: number, e: number, dd: number) => poly(D, [F.P(a, c, dd), F.P(b, c, dd), F.P(b, e, dd), F.P(a, e, dd)], F.N)
    q(s - w / 2, s + w / 2, spr - 0.14, spr + 0.1, d); q(s - 0.09, s + 0.09, sill, spr + w * 0.47, d)
  }
  // Neighbouring bays are drawn as one row, so that a pier is one quad and the bands under and over the arches run through
  type Row = { p: Part; F: Face; a: number; b: number; h0: number; h1: number; w: number; sill: number; spr: number; c: number[]; dep: number; back: Part | null }
  let pend: Row | null = null
  const flush = () => {
    if (!pend) return
    const { p, F, a, b, h0, h1, w, sill, spr, c, dep, back } = pend; pend = null
    const q = (pts: XY[]) => poly(p, pts.map(([s, h]: XY) => F.P(s, h)), F.N), top = spr + w / 2, k = c.length
    if (!k) { q([[a, h0], [b, h0], [b, h1], [a, h1]]); return }
    if (sill > h0 + 0.01) q([[a, h0], [b, h0], [b, sill], [a, sill]])
    if (h1 > top + 0.01) q([[a, top], [b, top], [b, h1], [a, h1]])
    for (let i = 0; i <= k; i++) { const l = i ? c[i - 1] + w / 2 : a, e = i < k ? c[i] - w / 2 : b; if (e > l + 0.01) q([[l, sill], [e, sill], [e, top], [l, top]]) }
    if (back) { // glass, sill and transom run on behind the piers
      const l = c[0] - w / 2, e = c[k - 1] + w / 2, strip = (part: Part, z0: number, z1: number, d: number) => poly(part, [F.P(l, z0, d), F.P(e, z0, d), F.P(e, z1, d), F.P(l, z1, d)], F.N)
      strip(back, sill, top, -dep); if (back === GL) strip(D, spr - 0.14, spr + 0.1, 0.07 - dep)
      poly(p, [F.P(l, sill, -dep), F.P(e, sill, -dep), F.P(e, sill), F.P(l, sill)], [0, 0, 1])
    }
    for (const s of c) { const g = arcPts(s, w, spr), m = ARC / 2; for (let i = 0; i < ARC; i++) q([g[i + 1], g[i], [s + (i < m ? w / 2 : -w / 2), top]]) }
  }
  function sheet(p: Part, F: Face, a: number, b: number, h0: number, h1: number, o: { s: number; w: number; sill: number; spr: number; dep: number; back: Part | null } = { s: NaN, w: 0, sill: 0, spr: 0, dep: 0, back: null }) {
    const e = pend, c = Number.isNaN(o.s) ? [] : [o.s]
    if (e && e.p === p && e.F === F && e.h0 === h0 && e.h1 === h1 && e.w === o.w && e.dep === o.dep && e.back === o.back && e.sill === o.sill && e.spr === o.spr && Math.abs(e.b - a) < 0.01) { e.b = b; e.c.push(...c); return }
    flush(); pend = { p, F, a, b, h0, h1, w: o.w, sill: o.sill, spr: o.spr, c, dep: o.dep, back: o.back }
  }
  /** One whole bay: wall, opening, glass or blind back, frame; rich 2 adds the moulded rim and keystone. */
  function bay(p: Part, F: Face, s0: number, s1: number, b: Bay & { rich?: number; dep?: number; flat?: boolean; at?: number; bar?: boolean }) {
    const s = b.at ?? (s0 + s1) / 2, w = b.w ?? GW, sill = b.sill ?? SILL, spr = b.spr ?? SPR, h0 = b.h0 ?? BOT, h1 = b.h1 ?? 12.4, kind = b.kind ?? 'win', rich = b.rich ?? 1, dep = b.dep ?? 0.45, glass = kind === 'win' || kind === 'door'
    if (!detail || b.flat) {
      sheet(p, F, s0, s1, h0, h1)
      if (glass) { pane(GL, F, s, w, sill, spr, 0.07); if (detail && b.bar !== false) frame(F, s, w, sill, spr, 0.13) } else if (detail) pane(p === W ? S : W, F, s, w, sill, spr, 0.07)
      return
    }
    const rim = rich > 1 ? 0.15 : 0
    sheet(p, F, s0, s1, h0, h1, { s, w, sill, spr, dep, back: glass ? GL : p })
    archReveal(p, F, s, w, sill, spr, -dep, rim, false)
    if (glass && b.bar !== false) poly(D, [F.P(s - 0.09, sill, 0.07 - dep), F.P(s + 0.09, sill, 0.07 - dep), F.P(s + 0.09, spr + w * 0.49, 0.07 - dep), F.P(s - 0.09, spr + w * 0.49, 0.07 - dep)], F.N)
    if (rim) { archRim(S, F, s, w, sill, spr, 0.26, rim); if (p === S && w < 3) sbox(S, F, s - 0.2, s + 0.2, spr + w / 2 - 0.05, spr + w / 2 + 0.62, 0, 0.32, 0.03) }
  }
  /** A pilaster whose capital flares out of the shaft. */
  function pil(p: Part, F: Face, s: number, w: number, z0: number, z1: number, d = 0.2, capital = true, up = 0.9) { // the capital runs up behind the cornice, so its open top never shows
    if (!detail) return
    const lv: [number, number, number][] = capital ? [[z0, w / 2, d], [z1 - (up ? 0.3 : 0.6), w / 2, d], [z1 + up, w / 2 + 0.16, d + 0.22]] : [[z0, w / 2, d], [z1, w / 2, d]]
    const q = nrm3([F.N[0] - F.t[0], F.N[1] - F.t[1], 0]), o = nrm3([F.N[0] + F.t[0], F.N[1] + F.t[1], 0]), nn = [q, q, o, o]
    for (let i = 0; i < lv.length - 1; i++) {
      const V = [lv[i], lv[i + 1]].map(([h, u, e]: [number, number, number]) => [F.P(s - u, h, 0), F.P(s - u, h, e), F.P(s + u, h, e), F.P(s + u, h, 0)])
      for (let j = 0; j < 3; j++) { p.tri(V[0][j], V[0][j + 1], V[1][j + 1], undefined, undefined, undefined, [nn[j], nn[j + 1], nn[j + 1]]); p.tri(V[0][j], V[1][j + 1], V[1][j], undefined, undefined, undefined, [nn[j], nn[j + 1], nn[j]]) }
    }
  }
  /** The herm brackets that carry the court pilasters. */
  function herm(F: Face, s: number) {
    if (!detail) return
    const p = F.P(s, 0, 0.12); turn(S, p[0], p[1], [[0, 3.8], [0.54, 6.35], [0, 7.0]], 4, { rot: Math.atan2(F.o[1], F.o[0]) })
  }

  // ===== Mouldings and balustrades ===========================================
  /** A profile [d, z] swept along a plan line, its edges sharing corners across the profile (softly rounded, a third of the bytes saved). */
  function sweep(p: Part, line: XY[], prof: XY[], closed = false, ends = false) {
    const n = line.length, m = prof.length, L = prof.map(([d]: XY) => offsetLine(line, d, closed)), en = prof.slice(1).map((b: XY, k: number): XY => { const a = prof[k], l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1; return [(b[1] - a[1]) / l, -(b[0] - a[0]) / l] })
    const pn = prof.map((_: XY, k: number): XY => { const a = en[Math.max(0, k - 1)], b = en[Math.min(m - 2, k)]; return [a[0] + b[0], a[1] + b[1]] })
    for (let i = 0; i < (closed ? n : n - 1); i++) {
      const j = (i + 1) % n, F = face(line[i], line[j]), N = pn.map(([d, z]: XY): V3 => nrm3([F.N[0] * d, F.N[1] * d, z]))
      for (let k = 0; k < m - 1; k++) {
        const a: V3 = [...L[k][i], prof[k][1]], b: V3 = [...L[k][j], prof[k][1]], c: V3 = [...L[k + 1][j], prof[k + 1][1]], d: V3 = [...L[k + 1][i], prof[k + 1][1]]
        p.tri(a, b, c, undefined, undefined, undefined, [N[k], N[k], N[k + 1]]); p.tri(a, c, d, undefined, undefined, undefined, [N[k], N[k + 1], N[k + 1]])
      }
    }
    if (closed || (!detail && !ends)) return
    for (const e of [0, n - 1]) { const F = e ? face(line[n - 2], line[n - 1]) : face(line[0], line[1]); K.fpoly(p, face([F.P(e ? F.L : 0, 0)[0], F.P(e ? F.L : 0, 0)[1]], [F.P(e ? F.L : 0, 0, e ? -1 : 1)[0], F.P(e ? F.L : 0, 0, e ? -1 : 1)[1]]), prof.map(([d, z]: XY): XY => [e ? -d : d, z]), 0) }
  }
  /** A cornice; `par` puts the Low's parapet on it in one sweep (balus then skips it). */
  const cornice = (line: XY[], z0: number, z1: number, d: number, o: { ends?: boolean; p?: Part; closed?: boolean; deep?: number; par?: boolean } = {}) => {
    const h = z1 - z0, e = -(o.deep ?? 0.1)
    sweep(o.p ?? S, line, detail ? [[0, z0], [d * 0.42, z0 + h * 0.4], [d, z0 + h * 0.68], [d, z1], [e, z1]] : o.par ? [[0, z0], [d, z1], [0.1, z1 + 1.1], [-0.3, z1]] : [[0, z0], [d, z1], [e, z1]], o.closed, o.ends || o.par)
  }
  /** A stone parapet; `open` shows the dark gaps between its posts, every `post` m, as sunk panels in the High. */
  function balus(line: XY[], z: number, o: { h?: number; post?: number; closed?: boolean; p?: Part; t?: number; open?: boolean; par?: boolean; ends?: boolean } = {}) {
    const h = o.h ?? 1.1, t = o.t ?? 0.17, p = o.p ?? W, n = line.length
    if (o.par && !detail) return
    if (detail) sweep(p, line, [[t, z], [t, z + h], [-t, z + h], [-t, z]], o.closed); else sweep(p, line, [[0.12, z], [0, z + h], [-0.25, z]], o.closed, true)
    if (detail && o.open) for (let i = 0; i < (o.closed ? n : n - 1); i++) {
      const F = face(line[i], line[(i + 1) % n]), np = Math.max(1, Math.round(F.L / (o.post ?? 3.2)))
      for (let k = 0; k < np; k++) { const s0 = (F.L * k) / np + 0.4, s1 = (F.L * (k + 1)) / np - 0.4; poly(D, [F.P(s0, z + 0.2, t + 0.1), F.P(s1, z + 0.2, t + 0.1), F.P(s1, z + h - 0.12, t - 0.01), F.P(s0, z + h - 0.12, t - 0.01)], F.N) } // leaning in, so no slit shows from above
    }
  }
  /** Alternate figures and vases over the posts of a balustrade. */
  function figures(line: XY[], z: number, o: { post?: number; every?: number; h?: number; skip0?: boolean; skip1?: boolean; seq?: string } = {}) {
    let c = 0
    const seq = o.seq ?? 'sv', st = detail ? 1 : 6
    for (let i = 0; i < line.length - 1; i++) {
      const F = face(line[i], line[i + 1]), np = Math.max(1, Math.round(F.L / (o.post ?? 3.2))) / (o.every ?? 1)
      for (let k = i ? 1 : 0; k <= Math.floor(np); k++) {
        c++
        if ((o.skip0 && i === 0 && k === 0) || (o.skip1 && i === line.length - 2 && k === Math.floor(np)) || c % st) continue
        const p = F.P((F.L * k) / np, 0), b = detail ? z : z - 0.4
        if (seq[c % seq.length] === 's') putto(S, p[0], p[1], b, o.h ?? 1.65, Math.atan2(F.o[1], F.o[0]), c); else vase(S, p[0], p[1], b, (o.h ?? 1.65) * 0.8)
      }
    }
  }
  const mid2 = (l: XY[]): XY => [l.reduce((s: number, p: XY) => s + p[0], 0) / l.length, l.reduce((s: number, p: XY) => s + p[1], 0) / l.length]
  /** A line turned so that its outside faces the point `to`. */
  const facing = (l: XY[], to: XY): XY[] => { const F = face(l[0], l[1]), m = mid2([l[0], l[1]]); return (to[0] - m[0]) * F.o[0] + (to[1] - m[1]) * F.o[1] > 0 ? l : [...l].reverse() }
  /** Cut a polyline into n equal lengths. */
  function resample(l: XY[], n: number): XY[] {
    const d = [0]; for (let i = 1; i < l.length; i++) d.push(d[i - 1] + Math.hypot(l[i][0] - l[i - 1][0], l[i][1] - l[i - 1][1]))
    return Array.from({ length: n + 1 }, (_: unknown, k: number): XY => { const t = (d[d.length - 1] * k) / n; let i = 1; while (i < l.length - 1 && d[i] < t) i++; const u = (t - d[i - 1]) / (d[i] - d[i - 1]); return [l[i - 1][0] + (l[i][0] - l[i - 1][0]) * u, l[i - 1][1] + (l[i][1] - l[i - 1][1]) * u] })
  }
  const cx0: XY = [0, -6]

  // ===== Galleries and corner pavilions ======================================
  const Q: Quad[] = [
    { sx: -1, name: 'french', yi: 16.9, yo: 27.2, curve: [[-84.3, 16.9], [-88.1, 15.2], [-90.7, 13.5], [-94.9, 9.6], [-97.6, 5.3]], pav: [-63, -52.5, 23.4, 52.5], roof: 'P' },
    { sx: -1, name: 'math', yi: -29.4, yo: -39, curve: [[-84.1, -29.4], [-88, -27.8], [-90.5, -26.2], [-95.7, -21.1], [-97.9, -17.6]], pav: [-63, -52.3, -66.2, -36.9], roof: 'D' },
    { sx: 1, name: 'german', yi: 16.4, yo: 26.7, curve: [[86.9, 16.4], [89.8, 15.2], [93.2, 13.2], [96.4, 10.3], [99, 6.8], [100.4, 3.1]], pav: [53.4, 63.8, 23.2, 52.5], roof: 'P' },
    { sx: 1, name: 'porcelain', yi: -32.1, yo: -41.2, curve: [[87.2, -32.1], [91.2, -30.8], [94.5, -28.4], [97.2, -25.5], [99.8, -21.3], [100.3, -19.8]], pav: [53.3, 63.9, -67.56, -38.1], roof: 'D' },
  ]
  const terr = (x: number, y: number) => (x < -84 ? (y > 0 ? 5.4 + Math.max(0, -89 - x) * 0.36 : Math.max(5.4, 5.3 + Math.max(0, -94 - x) * 0.48)) : 4) // drawn ground at the rampart galleries

  function gallery(q: Quad) {
    const sy = Math.sign(q.yi), front = q.pav[q.sx < 0 ? 1 : 0], cv = resample(q.curve, 5), str: XY[] = [[front, q.yi], [cv[0][0], q.yi]]
    fine(6)
    const line = facing([...str, ...cv.slice(1)], [front + q.sx * 20, cx0[1]]), n = line.length
    for (let i = 0; i < n - 1; i++) {
      const F = face(line[i], line[i + 1]), nb = F.L > 10 ? (detail ? 10 : 6) : 1, lw = detail ? 0 : 1.1
      for (let k = 0; k < nb; k++) {
        const a = (F.L * k) / nb, b = (F.L * (k + 1)) / nb, m = F.P((a + b) / 2, 0), g = terr(m[0], m[1])
        bay(S, F, a, b, { w: nb > 1 ? 2.3 + lw : 2.5, sill: Math.max(SILL, g + 0.35), spr: SPR - lw / 2, h0: BOT })
        pil(S, F, a + (k ? 0 : 0.28), 0.5, 6.75, 12.0)
        if (k === nb - 1) pil(S, F, b - 0.28, 0.5, 6.75, 12.0)
        if (g < 5.6) { herm(F, a + (k ? 0 : 0.42)); }
      }
    }
    if (detail) run(S, line, [[0, 6.6], [0.24, 6.72], [0, 7.0]], {})
    // the short front beside the pavilion, two bays
    const e: XY[] = facing([[front, q.yi], [front, sy > 0 ? q.pav[2] : q.pav[3]]], [0, q.yi]), F = face(e[0], e[1])
    for (let k = 0; k < 2; k++) { bay(S, F, (F.L * k) / 2, (F.L * (k + 1)) / 2, { h0: BOT, w: 2.25 }); pil(S, F, (F.L * k) / 2 + (k ? 0 : 0.28), 0.5, 7, 12) }
    pil(S, F, F.L - 0.28, 0.5, 7, 12)
    const join = facingJoin(line, e)
    fine(4); cornice(join, 12.4, ROOF, 0.55, { deep: 0.05, par: true })
    balus(offsetLine(join, 0.12), ROOF, { par: true, post: 3.2, open: true })
    figures(offsetLine(join, 0.12), ROOF + 1.1, { skip0: true, skip1: true })
  }
  /** Joins two walls that share an end into one line, keeping their direction. */
  function facingJoin(a: XY[], b: XY[]): XY[] {
    const same = (p: XY, q: XY) => Math.hypot(p[0] - q[0], p[1] - q[1]) < 0.05
    if (same(a[a.length - 1], b[0])) return [...a, ...b.slice(1)]
    if (same(b[b.length - 1], a[0])) return [...b, ...a.slice(1)]
    throw new Error('walls do not meet')
  }

  function pavilion(q: Quad) {
    const [x0, x1, y0, y1] = q.pav, fx = q.sx < 0 ? x1 : x0, bx = q.sx < 0 ? x0 : x1, cy = (y0 + y1) / 2, H = y1 - y0, sy = Math.sign(cy), R = q.roof === 'P' ? P : D, U0 = ROOF
    const front = face(...(facing([[fx, y0], [fx, y1]], [0, cy]) as [XY, XY])), back = face(...(facing([[bx, y0], [bx, y1]], [q.sx * 200, cy]) as [XY, XY]))
    const s1 = face(...(facing([[x0, y1], [x1, y1]], [fx, 500]) as [XY, XY])), s0 = face(...(facing([[x0, y0], [x1, y0]], [fx, -500]) as [XY, XY]))
    const pitch = 3.13, m0 = (H - 9 * pitch) / 2
    // court front, two storeys of nine windows
    fine(6)
    for (const [z0, z1, sill, spr, w, h0] of [[BOT, 12.4, TER + 0.05, 10.05, 2.3, BOT], [U0, 18.1, 14.35, 16.85, 2.4, U0]] as number[][]) {
      const up = z0 === U0
      if (!detail) { for (let k = 0; k < 6; k++) bay(S, front, (H * k) / 6, (H * (k + 1)) / 6, { w: w + 0.9, sill, spr: spr - 0.45, h0: up ? U0 - 0.3 : h0, h1: z1 }); continue }
      for (let k = 0; k < 9; k++) bay(S, front, k ? m0 + k * pitch : 0, k === 8 ? H : m0 + (k + 1) * pitch, { w, sill, spr, h0: up ? U0 - 0.3 : h0, h1: z1, kind: !up && k === 4 ? 'door' : 'win' })
      for (let k = 0; k <= 9; k++) pil(S, front, m0 + k * pitch, 0.52, up ? 14.2 : 7, up ? 17.9 : 12, 0.18)
      
    }
    fine(4)
    const fl: XY[] = [front.a, front.b]
    cornice(fl, 12.4, ROOF, 0.55, {})
    if (detail) run(S, fl, [[0, 13.95], [0.22, 14.08], [0, 14.3]])
    // sides and rear, upper storey
    for (const F of [s0, s1]) {
      const outer = (F === s1) === (sy > 0), gal = !outer
      for (let k = 0; k < 3; k++) bay(S, F, (F.L * k) / 3, (F.L * (k + 1)) / 3, { w: 2.2, sill: gal || q.roof === 'D' ? 13.6 : 14.35, spr: 16.85, h0: outer && q.roof === 'P' ? U0 - 0.5 : U0 - 0.3, h1: 18.1, kind: outer && q.roof === 'P' ? 'blind' : 'win', flat: outer && q.roof === 'P', bar: false })
      for (let k = 0; k <= 3; k++) pil(S, F, k === 0 ? 0.35 : k === 3 ? F.L - 0.35 : (F.L * k) / 3, 0.6, 13.4, 18.55, 0.24, false)
    }
    const solid = q.name === 'porcelain' // its rear is a panelled wall with a door
    if (!detail) for (let k = 0; k < 6; k++) bay(S, back, (H * k) / 6, (H * (k + 1)) / 6, { w: 3.0, sill: 13.8, spr: 16.4, h0: q.name === 'french' ? BOT : U0 - 0.3, h1: 18.1, kind: solid ? 'blind' : 'win' })
    else for (let k = 0; k < 9; k++) bay(S, back, k ? m0 + k * pitch : 0, k === 8 ? H : m0 + (k + 1) * pitch, { bar: false, flat: q.name !== 'french', w: 2.2, sill: solid && k !== 4 ? 14.2 : 13.7, spr: 16.85, h0: q.name === 'french' ? BOT : U0 - 0.3, h1: 18.1, kind: solid && k !== 4 ? 'blind' : 'win', rich: 0 })
    if (detail) for (let k = 0; k <= 9; k += 3) pil(S, back, m0 + k * pitch, 0.6, 13.4, 18.45, 0.18, false)
    const ring: XY[] = [[x0, y0], [x1, y0], [x1, y1], [x0, y1]]
    cornice(ring, 18.1, EAVE, 0.62, { closed: true, deep: 0.4 })
    // the roof: convex skirt, lip, flat hipped top
    const rr = (i: number, z: number, iy = i): V3[] => [[x0 + i, y0 + iy, z], [x1 - i, y0 + iy, z], [x1 - i, y1 - iy, z], [x0 + i, y1 - iy, z]]
    const rings = detail ? [rr(0.25, EAVE), rr(0.42, 20.6), rr(0.95, 21.5), rr(1.9, 22.15)] : [rr(0.25, EAVE), rr(0.6, 21.0), rr(1.9, 22.15)]
    const out: V3[] = [[0, -1, 0.3], [1, 0, 0.3], [0, 1, 0.3], [-1, 0, 0.3]], hw = (x1 - x0) / 2 - 0.35
    const skin = (A: V3[], B: V3[]) => { for (let i = 0; i < 4; i++) { const j = (i + 1) % 4; poly(R, [A[i], A[j], B[j], B[i]], out[i]) } }
    for (let i = 0; i < rings.length - 1; i++) skin(rings[i], rings[i + 1])
    const l0 = rr(1.6, 22.15), l1 = rr(1.6, 22.42), top = rr(hw, 23.9, 5.4)
    for (let i = 0; i < 4; i++) { const j = (i + 1) % 4; poly(R, [rings[rings.length - 1][i], rings[rings.length - 1][j], l0[j], l0[i]], [0, 0, -1]) }
    skin(l0, l1); skin(l1, top); poly(R, top, [0, 0, 1])
    // gilded lantern finials at the ridge ends
    const mx = (x0 + x1) / 2
    for (const y of [y0 + 5.0, y1 - 5.0]) {
      if (!detail) { turn(G, mx, y, [[0.85, 23.4], [0, 26.8]], 4); continue }
      turn(R, mx, y, [[0.75, 23.4], [0.5, 24.1], [0.45, 24.95]], 6)
      turn(G, mx, y, [[0.45, 24.9], [0.66, 25.3], [0.4, 25.75], [0.5, 25.95], [0, 26.7]], 6)
    }
    // eaves: cartouche dormers, crest, figures
    const long = (F: Face, rich: boolean) => {
      const c = F.L / 2
      const d = Math.atan2(F.o[1], F.o[0])
      for (const g of detail ? [-3, -1, 1, 3] : [-2.2, 2.2]) { // round dormers under scrolled hoods, a vase on each
        const s = c + g * 3.13, p = F.P(s, 0, -0.05)
        if (!detail) { if (rich) turn(S, p[0], p[1], [[1.2, EAVE], [0, EAVE + 3.1]], 4, { sx: 0.5, rot: d }); continue }
        turn(S, p[0], p[1], [[0.62, EAVE], [0.88, EAVE + 1.4], [0.42, EAVE + 2.1], [0.4, EAVE + 2.7], [0, EAVE + 3.3]], 5, { sx: 0.5, rot: d })
        for (const [h, e] of [[EAVE + 1.9, 0.205], [EAVE + 0.9, 0.303]]) poly(D, [F.P(s - 0.38, EAVE + 1.4, 0.34), F.P(s + 0.38, EAVE + 1.4, 0.34), F.P(s, h, e)], F.N) // the light, folded to lie on the dormer's front
      }
      if (detail) for (const g of rich ? [-3.8, -2, 2, 3.8] : [-2, 2]) { const p = F.P(c + g * 3.13, 0, 0.1); putto(S, p[0], p[1], EAVE, 1.7, d, Math.round(g * 10)) }
      // the crest over the middle bay
      if (!detail && !rich) return
      if (detail) sbox(S, F, c - 1.5, c + 1.5, EAVE - 1.2, EAVE + 1.0, -0.3, 0.6, 0.25); sbox(S, F, c - 0.75, c + 0.75, detail ? EAVE + 0.9 : EAVE - 0.1, EAVE + 2.3, -0.4, 0.45, 0.15)
      const p = F.P(c, 0, 0); vase(S, p[0], p[1], EAVE + 2.25, 1.9)
      if (detail && rich) for (const g of [-1, 1]) { const u = F.P(c + g * 1.35, 0, 0.1); putto(S, u[0], u[1], EAVE + 0.45, 2.0, d - g * 0.7, 3) }
    }
    long(front, true); long(back, false)
    for (const F of [s0, s1]) { // the ends: a segment pediment with arms and crown
      const c = F.L / 2, d = Math.atan2(F.o[1], F.o[0]), p = F.P(c, 0, 0.05)
      if (!detail) { turn(S, p[0], p[1], [[1.7, EAVE - 0.3], [0, EAVE + 2.8]], 4, { sx: 0.4, rot: d }); continue }
      sbox(S, F, c - 1.9, c + 1.9, EAVE - 0.1, EAVE + 0.9, -0.5, 0.62, 0.15); sbox(S, F, c - 0.95, c + 0.95, EAVE - 0.9, EAVE + 1.9, -0.3, 0.72, 0.25); vase(S, p[0], p[1], EAVE + 1.8, 1.0)
      for (const g of [-1, 1]) { const u = F.P(c + g * 1.25, 0, 0.15); vase(S, u[0], u[1], EAVE + 0.85, 1.35) }
    }
    if (detail) for (const [x, y] of ring) { const a = Math.atan2(y - cy, x - mx); putto(S, x + Math.sign(mx - x) * 0.1, y + Math.sign(cy - y) * 0.1, EAVE, 1.95, a, 1) }
    // portal over the middle door
    {
      const c = H / 2
      if (detail) for (const g of [-1.62, 1.62]) { const p = front.P(c + g, 0, 0.55); column(S, p[0], p[1], 0.26, TER, 12.1, { n: 6 }) }
      if (detail) sbox(S, front, c - 2.0, c + 2.0, 12.1, 12.75, 0, 0.95); if (detail) sbox(S, front, c - 0.75, c + 0.75, 11.5, 14.1, 0, 1.0, 0.25)
      if (detail) for (const g of [-1, 1]) extrude(S, front, [[c + g * 2.0, 12.75], [c + g * 0.8, 13.75], [c + g * 0.8, 13.45], [c + g * 1.6, 12.75]].sort((a: number[], b: number[]) => 0 * (a[0] - b[0])) as XY[], 0, 0.95, { back: false })
    }
  }

  /** The terrace before a pavilion with its horseshoe stair. */
  function terrace(q: Quad) {
    const [, , y0, y1] = q.pav, fx = q.pav[q.sx < 0 ? 1 : 0], X = fx - q.sx * 3.9, sy = Math.sign(y0 + y1), ya = q.yi, yb = sy > 0 ? 55 : LGi(X) - 0.3, cy = (y0 + y1) / 2, r0 = 3.4, r1 = 6.7
    const TT = TER
    // wall line, broken where the stairs leave
    const m = (y: number) => (Math.abs(y) < Math.abs(ya) ? ya : y)
    const ys: [number, number][] = [[ya, cy - sy * r1], [cy + sy * r1, yb]]
    for (const [a, b] of ys) {
      const l = facing([[X, m(a)], [X, b]], [0, cy]), F = face(l[0], l[1]), n = Math.max(1, Math.round(F.L / 3.2))
      poly(S, [F.P(0, BOT), F.P(F.L, BOT), F.P(F.L, TT), F.P(0, TT)], F.N)
      if (detail) for (let k = 0; k < n; k++) fpoly(W, F, [[(F.L * k) / n + 0.45, 4.75], [(F.L * (k + 1)) / n - 0.45, 4.75], [(F.L * (k + 1)) / n - 0.45, 6.3], [(F.L * k) / n + 0.45, 6.3]], 0.07)
      if (detail) cornice(l, 6.6, TER, 0.2)
      balus(offsetLine(l, -0.12), TER, { post: 3.2, open: true })
      if (detail) figures(offsetLine(l, -0.12), TER + 1.1, { every: 4, h: 1.25, seq: 'vs' })
    }
    const ends: XY[] = facing([[fx, ya], [X, ya]], [fx, 0]), Fe = face(ends[0], ends[1]) // the end toward the gallery
    poly(S, [Fe.P(0, BOT), Fe.P(Fe.L, BOT), Fe.P(Fe.L, TT), Fe.P(0, TT)], Fe.N); if (detail) balus(offsetLine(ends, -0.25), TER, {})
    if (sy > 0) { const f2 = facing([[fx, yb], [X, yb]], [fx, 200]), Fb = face(f2[0], f2[1]); poly(S, [Fb.P(0, BOT), Fb.P(Fb.L, BOT), Fb.P(Fb.L, TT), Fb.P(0, TT)], Fb.N); if (detail) balus(offsetLine(f2, -0.25), TER, {}) }
    const n = detail ? 4 : 2, pt = (r: number, a: number, g: number): XY => [X - q.sx * r * Math.cos(a), cy + g * r * Math.sin(a)]
    // deck, with the balcony between the flights
    const deck: XY[] = [[fx, ya], [X, ya], [X, yb], [fx, yb]]
    cap(S, deck, TER)
    const bal: XY[] = Array.from({ length: 2 * n + 1 }, (_: unknown, i: number) => pt(r0, Math.PI / 2 - (Math.PI * i) / (2 * n), 1)), balL = facing(bal, [X - q.sx * 40, cy])
    for (let i = 0; i < balL.length - 1; i++) { const F = face(balL[i], balL[i + 1]); poly(S, [F.P(0, BOT), F.P(F.L, BOT), F.P(F.L, TER), F.P(0, TER)], F.N) }
    cap(S, balL, TER)
    if (detail) balus(offsetLine(balL, -0.2), TER, { post: 5, p: W })
    // two flights falling from the terrace (90 deg) to the front (18 deg)
    const zz = (t: number) => TER - t * (TER - CRT - 0.15)
    for (const g of [-1, 1]) {
      const N = detail ? 5 : 2, a0 = Math.PI / 2, a1 = 0.3
      for (let i = 0; i < N; i++) {
        const u = a0 + ((a1 - a0) * i) / N, v = a0 + ((a1 - a0) * (i + 1)) / N, z = zz((i + 0.5) / N) - (detail ? 0 : 0.0), zn = i === N - 1 ? BOT : zz((i + 1.5) / N)
        const A = pt(r0 - 0.4, u, g), B = pt(r1, u, g), C = pt(r1, v, g), E = pt(r0 - 0.4, v, g), o: V3 = [-q.sx * Math.cos((u + v) / 2), g * Math.sin((u + v) / 2), 0], f: V3 = [-q.sx * Math.sin(v), -g * Math.cos(v), 0]
        poly(S, [[...A, z], [...B, z], [...C, z], [...E, z]] as V3[], [0, 0, 1])
        poly(S, [[...C, zn], [...E, zn], [...E, z], [...C, z]] as V3[], f)
        poly(S, [[...B, BOT], [...C, BOT], [...C, z], [...B, z]] as V3[], o)
        if (i === 0) poly(S, [[...A, z], [...B, z], [...B, TER], [...A, TER]] as V3[], f)
        // the sloping outer parapet
        const w = 0.32, Bi = pt(r1 - w, u, g), Ci = pt(r1 - w, v, g), zb = zz(i / N) + 0.95, zc = !detail && i === N - 1 ? z : zz((i + 1) / N) + 0.95
        poly(W, [[...B, z], [...C, z], [...C, zc], [...B, zb]] as V3[], o); if (!detail) { poly(W, [[...B, zb], [...C, zc], [...Ci, z]] as V3[], [0, 0, 1]); poly(W, [[...B, zb], [...Ci, z], [...Bi, z]] as V3[], [0, 0, 1]); continue }; poly(W, [[...Bi, z], [...Ci, z], [...Ci, zc], [...Bi, zb]] as V3[], [-o[0], -o[1], 0]); poly(W, [[...B, zb], [...C, zc], [...Ci, zc], [...Bi, zb]] as V3[], [0, 0, 1])
        if (i === N - 1) poly(W, [[...C, z], [...Ci, z], [...Ci, zc], [...C, zc]] as V3[], f)
        if (i === 0) poly(W, [[...B, z], [...Bi, z], [...Bi, zb], [...B, zb]] as V3[], [-f[0], -f[1], 0])
      }
      if (!detail) continue
      const e = pt(r1 - 0.16, a1 - 0.04, g); turn(S, e[0], e[1], [[0.42, BOT], [0.42, 5.2], [0, 5.25]], 4); vase(S, e[0], e[1], 5.2, 1.1)
    }
    if (detail) { const F = face(...(facing([[X - q.sx * r0, cy - 1.2], [X - q.sx * r0, cy + 1.2]], [X - q.sx * 40, cy]) as [XY, XY])); sbox(S, F, 0, 2.4, BOT, 6.3, -0.4, 0.12); fpoly(D, F, archShape(1.2, 1.3, CRT, 5.2, 6), 0.19) }
  }

  // ===== The long galleries over the moat ====================================
  const LGi = (x: number) => (x < 0 ? -65.35 + (x + 50) * -0.006 : -66.1 - (x - 7) * 0.0315) // court wall
  const LGo = (x: number) => (x < 0 ? -73.4 - (x + 6.3) * 0.0281 : -73.75 - (x - 3.5) * 0.024) // moat wall
  function longGallery(g: number) {
    const xt = g < 0 ? -6.2 : 7.0, xp = g < 0 ? -52.3 : 53.3, xe = g < 0 ? -63.3 : 64.6
    const court = facing([[xt, LGi(xt)], [xp, LGi(xp)]], cx0), Fc = face(court[0], court[1]), nb = detail ? 14 : 8, lw = detail ? 0 : 1.2
    for (let k = 0; k < nb; k++) {
      const a = (Fc.L * k) / nb, b = (Fc.L * (k + 1)) / nb
      bay(S, Fc, a, b, { w: 2.25 + lw, sill: 7.35, spr: SPR - lw / 2, h0: BOT }); pil(S, Fc, a + (k ? 0 : 0.3), 0.55, 7.0, 12.0); if (k === nb - 1) pil(S, Fc, b - 0.3, 0.55, 7, 12)
      pil(S, Fc, a + (k ? 0 : 0.4), 0.8, BOT, 6.7, 0.24, false)
    }
    if (detail) run(S, court, [[0, 6.6], [0.27, 6.72], [0, 7.0]])
    cornice(court, 12.4, ROOF, 0.55, { deep: 0.05, par: true }); balus(offsetLine(court, 0.12), ROOF, { par: true, post: Fc.L / nb, open: true }); figures(offsetLine(court, 0.12), ROOF + 1.1, { post: Fc.L / nb, skip0: g > 0 ? true : false, skip1: g < 0 })
    const out = facing([[xt, LGo(xt)], [xe, LGo(xe)]], [0, -300]), Fo = face(out[0], out[1]), no = detail ? 18 : 10
    for (let k = 0; k < no; k++) { const a = (Fo.L * k) / no, b = (Fo.L * (k + 1)) / no; bay(S, Fo, a, b, { w: 2.2 + lw, sill: 7.6, spr: SPR - lw / 2, h0: 4.5, bar: false }); pil(S, Fo, a + (k ? 0 : 0.3), 0.6, 7.1, 12.95, 0.3, false); if (k === no - 1) pil(S, Fo, b - 0.3, 0.5, 7.1, 12) }
    figures(offsetLine(out, 0.12), ROOF + 1.1, { post: Fo.L / no, every: 2, seq: 'svv', h: 1.7 })
    // the outer end, round the pavilion's corner
    const yc = g < 0 ? -58.4 : -69.2, end = facing([[xe, LGo(xe)], [xe, yc]], [g * 300, -70]), Fe = face(end[0], end[1])
    if (g < 0) for (let k = 0; k < 3; k++) bay(S, Fe, (Fe.L * k) / 3, (Fe.L * (k + 1)) / 3, { w: 2.3, sill: 7.1, h0: BOT, kind: k === 1 ? 'door' : 'win' })
    else poly(S, [Fe.P(0, BOT), Fe.P(Fe.L, BOT), Fe.P(Fe.L, 12.4), Fe.P(0, 12.4)], Fe.N)
    for (const s of [0.35, Fe.L - 0.35]) pil(S, Fe, s, 0.55, 7.1, 12)
    const lo = facingJoin(out, end); cornice(lo, 12.4, ROOF, 0.55, { deep: 0.05, par: true }); balus(offsetLine(lo, 0.12), ROOF, { par: true, post: Fo.L / no, open: true })
    // walkway roof
    cap(S, [[xt, LGi(xt)], [xp, LGi(xp)], [xe, g < 0 ? -58.6 : -67.4], [xe, LGo(xe)], [xt, LGo(xt)]].map((p: number[]): XY => [p[0], p[1]]), ROOF)
  }
  /** The stone bank over the moat, with the lower landing where the bridge arrives. */
  function moatWall() {
    const yM = (x: number) => (x < -63.3 ? -70.6 - (x + 86.1) * 0.0526 : -71.8 - (x + 63.3) * 0.0814)
    const seg = (x0: number, x1: number, z: number, yin: (x: number) => number, up = 0) => { // `up` lifts the inner corner to the drawn ground
      const l: XY[] = [[x0, yM(x0)], [x1, yM(x1)]], F = face(l[0], l[1])
      poly(W, [F.P(0, BOT), F.P(F.L, BOT), F.P(F.L, z), F.P(0, z)], F.N)
      if (up) poly(W, [[x0, yM(x0), z], [x1, yM(x1), z], [x1, yin(x1), z], [x0, yin(x0), z + up]], [0, 0, 1]); else cap(W, [[x0, yM(x0)], [x1, yM(x1)], [x1, yin(x1)], [x0, yin(x0)]], z)
      if (detail && x0 > -80) for (let c = 0; c < 4; c++) if (2.1 + c * 1.35 < z - 0.4) run(W, l, [[0, 0.9 + c * 1.35], [0.1, 0.95 + c * 1.35], [0.1, 2.05 + c * 1.35], [0, 2.1 + c * 1.35]], { ends: x0 < -70 || x1 > 60 })
      if (detail) run(S, l, [[0, z - 0.35], [0.2, z - 0.3], [0.2, z + 0.12], [-0.45, z + 0.12], [-0.45, z]], {})
    }
    seg(-86, -78.6, 7, () => -63.6); seg(-78.6, -63.3, 7, () => -57.7, 0.45); seg(-63.3, -4.6, 7, LGo); seg(11.2, 64.6, 7, LGo); seg(-4.6, 11.2, 5.1, () => -73.2)
    for (const [x, s] of [[-4.6, 1], [11.2, -1]]) poly(W, [[x, yM(x), 5], [x, LGo(x), 5], [x, LGo(x), 7], [x, yM(x), 7]], [s, 0, 0]) // the landing's cheeks
    if (detail) for (const x of [-4.6, 11.2]) { const c: XY = [x + (x < 0 ? -0.6 : 0.6), yM(x) + 1]; turn(W, c[0], c[1], [[0.5, 7], [0.5, 8.1], [0, 8.2]], 4); turn(D, c[0], c[1], [[0.14, 8.1], [0.1, 10.0], [0.32, 10.3], [0.3, 10.9], [0, 11.4]], 5) }
    poly(W, [[64.6, yM(64.6), BOT], [64.6, LGo(64.6), BOT], [64.6, LGo(64.6), 7], [64.6, yM(64.6), 7]], [1, 0, 0])
    poly(W, [[-86, yM(-86), BOT], [-86, -63.6, BOT], [-86, -63.6, 7], [-86, yM(-86), 7]], [-1, 0, 0])
  }

  // ===== Kronentor ===========================================================
  function kronentor() {
    const cx = 0.4, cy = -69.6, yf = -64.9, yb = -74.4, hw = 5.0, aw = 3.4, spr = 10.2, zc = 4.0, zo = 5.12
    const fr = face([cx + 6.65, yf - 0.2], [cx - 6.65, yf - 0.2]), bk = face([cx - 6.65, yb + 0.6], [cx + 6.65, yb + 0.6])
    for (const [F, zf, L] of [[fr, zc, 13.3], [bk, zo, 13.3]] as [Face, number, number][]) {
      const c = L / 2, h0 = BOT
      // passage arch in the projecting middle, a niche with a figure either side
      const M = face([F.P(c - 4.6, 0, 0.5)[0], F.P(c - 4.6, 0, 0.5)[1]], [F.P(c + 4.6, 0, 0.5)[0], F.P(c + 4.6, 0, 0.5)[1]]), mc = 4.6
      archWall(S, M, 0, 9.2, h0, 12.2, mc, aw, zf, spr, 0)
      if (detail) archRim(S, M, mc, aw, zf, spr, 0.35, 0.18)
      for (const g of [-1, 1]) { const s = mc + g * 4.6, P0 = (h: number, d: number) => M.P(s, h, d); poly(S, [P0(h0, -0.5), P0(h0, 0), P0(12.2, 0), P0(12.2, -0.5)], [g * M.t[0], g * M.t[1], 0]) }
      for (const g of [-1, 1]) {
        const a = g < 0 ? 0 : c + 4.6, b = g < 0 ? c - 4.6 : L, m = (a + b) / 2
        if (detail) { archWall(S, F, a, b, h0, 12.2, m, 1.3, 7.4, 9.7); archReveal(S, F, m, 1.3, 7.4, 9.7, -0.5, 0); pane(W, F, m, 1.3, 7.4, 9.7, -0.5); archRim(S, F, m, 1.3, 7.4, 9.7, 0.18, 0.1); const p = F.P(m, 0, -0.05); sbox(S, F, m - 0.7, m + 0.7, 6.9, 7.4, 0, 0.45); putto(S, p[0], p[1], 7.4, 2.1, Math.atan2(F.o[1], F.o[0]), g + 2) }
        else { poly(S, [F.P(a, h0), F.P(b, h0), F.P(b, 12.2), F.P(a, 12.2)], F.N) }
        // coupled columns on tall pedestals
        if (!detail) { sbox(S, M, mc + g * 3.25 - 1.1, mc + g * 3.25 + 1.1, BOT, 13.2, 0, 0.8); const p = M.P(mc + g * 3.0, 0, 0.3); turn(S, p[0], p[1], [[0.75, 13.1], [0, 15.7]], 4); continue }
        sbox(S, M, mc + g * 3.25 - 1.15, mc + g * 3.25 + 1.15, BOT, 7.1, 0, 0.95)
        for (const e of [2.6, 3.9]) { const p = M.P(mc + g * e, 0, 0.5); if (detail) column(S, p[0], p[1], 0.36, 7.1, 11.7, { n: 8 }) }
        pil(S, F, g < 0 ? 0.35 : L - 0.35, 0.6, 7, 11.9)
        sbox(S, M, mc + g * 3.25 - 1.25, mc + g * 3.25 + 1.25, 11.7, 13.2, 0, 1.1, 0.04)
        // broken pediment with a reclining figure
        extrude(S, M, (g < 0 ? [[mc - 4.4, 13.2], [mc - 1.9, 13.2], [mc - 1.9, 14.75], [mc - 2.6, 14.65], [mc - 3.6, 14.1]] : [[mc + 1.9, 13.2], [mc + 4.4, 13.2], [mc + 3.6, 14.1], [mc + 2.6, 14.65], [mc + 1.9, 14.75]]) as XY[], 0.1, 1.0)
        const p = M.P(mc + g * 2.8, 0, 0.6); if (detail) statue(S, p[0], p[1], 14.3, 1.7, Math.atan2(M.o[1], M.o[0]) + g * 0.5, { pose: 'seat' })
      }
      for (const g of [0, 1]) poly(S, [F.P(g * L, h0, -1.2), F.P(g * L, h0), F.P(g * L, ROOF), F.P(g * L, ROOF, -1.2)], [(g ? 1 : -1) * F.t[0], (g ? 1 : -1) * F.t[1], 0]) // the tower stands proud of the galleries
      cornice([[F.a[0], F.a[1]], [F.b[0], F.b[1]]], 12.2, ROOF, 0.45, { deep: 0.05, ends: true })
      sbox(S, M, mc - 1.2, mc + 1.2, 11.5, 13.9, -0.4, 1.0, 0.3) // arms over the arch
      poly(S, [M.P(0, 12.2), M.P(9.2, 12.2), M.P(9.2, ROOF), M.P(0, ROOF)], M.N)
      for (const g of [-1, 1]) { const s = mc + g * 4.6; poly(S, [M.P(s, 12.2, -0.5), M.P(s, 12.2, 0), M.P(s, ROOF, 0), M.P(s, ROOF, -0.5)], [g * M.t[0], g * M.t[1], 0]) }
      if (detail) for (const g of [0.3, L - 0.3]) { const p = F.P(g, 0, 0.12); putto(S, p[0], p[1], ROOF + 1.1, 1.65, Math.atan2(F.o[1], F.o[0]), 1) }
      balus([[F.P(0, 0, 0.12)[0], F.P(0, 0, 0.12)[1]], [F.P(c - 4.5, 0, 0.12)[0], F.P(c - 4.5, 0, 0.12)[1]]], ROOF, {}); balus([[F.P(c + 4.5, 0, 0.12)[0], F.P(c + 4.5, 0, 0.12)[1]], [F.P(L, 0, 0.12)[0], F.P(L, 0, 0.12)[1]]], ROOF, {})
    }
    // passage: vault and floor right through
    const y0 = yb + 0.1, y1 = yf + 0.3, V = face([cx - 5, y0], [cx + 5, y0])
    archReveal(S, V, 5, aw, zc - 0.1, spr, -(y1 - y0) - (detail ? 0.17 : 0), detail ? 0.17 : 0, false)
    const st = detail ? 4 : 2
    for (let k = 0; k < st; k++) { const a = y0 - 0.7 + ((y1 + 1.6 - y0) * k) / st, b = y0 - 0.7 + ((y1 + 1.6 - y0) * (k + 1)) / st, z = zo + ((zc - zo) * (k + 0.5)) / st; for (const g of [-1, 1]) { const x = cx + g * (aw / 2 + 0.1); poly(W, [[x, a, BOT], [x, b, BOT], [x, b, z], [x, a, z]], [g, 0, 0]) }; poly(W, [[cx - aw / 2 - 0.1, a, z], [cx + aw / 2 + 0.1, a, z], [cx + aw / 2 + 0.1, b, z], [cx - aw / 2 - 0.1, b, z]], [0, 0, 1]); poly(W, [[cx - aw / 2 - 0.1, b, k === st - 1 ? BOT : z - (zo - zc) / st], [cx + aw / 2 + 0.1, b, k === st - 1 ? BOT : z - (zo - zc) / st], [cx + aw / 2 + 0.1, b, z], [cx - aw / 2 - 0.1, b, z]], [0, 1, 0]) }
    // deck between the two fronts
    cap(S, [[cx - 6.6, yb + 0.5], [cx - 4.6, yb + 0.5], [cx - 4.6, yb + 0.1], [cx + 4.6, yb + 0.1], [cx + 4.6, yb + 0.5], [cx + 6.6, yb + 0.5], [cx + 6.6, yf - 0.1], [cx + 4.6, yf - 0.1], [cx + 4.6, yf + 0.3], [cx - 4.6, yf + 0.3], [cx - 4.6, yf - 0.1], [cx - 6.6, yf - 0.1]], ROOF)

    // --- open upper storey: four arches between clustered piers
    const hu = 4.2, ch = 1.35, A2 = 3.2, z0 = ROOF - 0.05, sp2 = 18.7, ze = 19.0, zt = 20.4, T = 1.15
    const sides: Face[] = [face([cx + hu, cy + hu], [cx - hu, cy + hu]), face([cx - hu, cy + hu], [cx - hu, cy - hu]), face([cx - hu, cy - hu], [cx + hu, cy - hu]), face([cx + hu, cy - hu], [cx + hu, cy + hu])]
    for (const F of sides) {
      const c = hu
      archWall(S, F, ch, 2 * hu - ch, z0, zt, c, A2, z0, sp2); archReveal(S, F, c, A2, z0, sp2, -T, detail ? 0.16 : 0, false); if (detail) archRim(S, F, c, A2, z0, sp2, 0.3, 0.16)
      archWall(S, F, T, 2 * hu - T, z0, zt, c, A2, z0, sp2, -T, -1)
      const C = face([F.P(2 * hu - ch, 0)[0], F.P(2 * hu - ch, 0)[1]], [F.P(2 * hu, 0, -ch)[0], F.P(2 * hu, 0, -ch)[1]]) // the chamfered corner
      poly(S, [C.P(0, z0), C.P(C.L, z0), C.P(C.L, zt), C.P(0, zt)], C.N)
      if (detail) for (const g of [-1, 1]) {
        sbox(S, F, c + g * 2.35 - 0.65, c + g * 2.35 + 0.65, z0, z0 + 1.5, 0, 0.55)
        const p = F.P(c + g * 2.35, 0, 0.3); if (detail) column(S, p[0], p[1], 0.33, z0 + 1.5, ze, { n: 8 })
        sbox(S, F, c + g * 2.35 - 0.75, c + g * 2.35 + 0.75, ze, zt, 0, 0.75, 0.04)
      }
      if (!detail) sbox(S, C, C.L / 2 - 1.0, C.L / 2 + 1.0, z0, zt, 0, 0.8); else sbox(S, C, C.L / 2 - 1.0, C.L / 2 + 1.0, z0, z0 + 1.5, 0, 0.7)
      for (const e of [-0.52, 0.52]) { const p = C.P(C.L / 2 + e, 0, 0.35); if (detail) column(S, p[0], p[1], 0.33, z0 + 1.5, ze, { n: 8 }) }
      if (detail) sbox(S, C, C.L / 2 - 1.15, C.L / 2 + 1.15, ze, zt, 0, 0.95, 0.04)
      // segment hood over the arch, with the cartouche and crown
      const hood: XY[] = [[c - 2.6, zt - 0.05]]; const nh = detail ? 6 : 2; for (let i = detail ? 0 : 1; i <= (detail ? nh : 1); i++) { const t = Math.PI * (1 - i / nh); hood.push([c + 2.6 * Math.cos(t), zt + 0.25 + 1.2 * Math.sin(t)]) } hood.push([c + 2.6, zt - 0.05])
      extrude(S, F, hood, -0.6, 0.8)
      const q = F.P(c, 0, 0.7), d = Math.atan2(F.o[1], F.o[0])
      turn(S, q[0], q[1], detail ? [[0, 19.8], [1.3, 21.8], [1.05, 22.9], [0.5, 23.3], [0, 24.4]] : [[0, 20.0], [1.25, 21.9], [0, 24.2]], detail ? 7 : 4, { sx: 0.42, rot: d })
      if (detail) { for (const g of [-1, 1]) { const u = F.P(c + g * 1.25, 0, 0.55); turn(S, u[0], u[1], [[0, 20.5], [0.5, 21.6], [0, 22.6]], 5, { sx: 0.5, rot: d }); vase(S, F.P(c + g * 1.45, 0, 0)[0], F.P(c + g * 1.45, 0, 0)[1], 22.0, 1.3) } }
      if (detail) for (const g of [-1, 1]) { sbox(S, F, c + g * 2.75 - 0.55, c + g * 2.75 + 0.55, zt, 21.4, -0.7, 0.35); const u = F.P(c + g * 2.75, 0, 0); if (detail) putto(S, u[0], u[1], 21.4, 2.1, d + g * 0.4, g > 0 ? 3 : 1) }
      if (!detail) { const u = C.P(C.L / 2, 0, 0); turn(S, u[0], u[1], [[0.8, zt], [0, 23.2]], 4); continue }
      const v = C.P(C.L / 2, 0, 0.3); if (detail) sbox(S, C, C.L / 2 - 0.75, C.L / 2 + 0.75, zt, 21.0, -0.8, 0.75); vase(S, v[0], v[1], detail ? 21.0 : zt, detail ? 1.9 : 2.6)
    }
    const oct = (h: number, c: number): XY[] => [[cx + h, cy - h + c], [cx + h, cy + h - c], [cx + h - c, cy + h], [cx - h + c, cy + h], [cx - h, cy + h - c], [cx - h, cy - h + c], [cx - h + c, cy - h], [cx + h - c, cy - h]]
    cap(S, oct(hu, ch), zt); cap(D, oct(hu - 0.3, ch), zt - 0.1, false) // the room's ceiling stays dark
    prism(S, oct(3.4, 1.4), zt, 21.5, { top: D })
    // --- the crown dome
    const n = detail ? 18 : 8, bulb: XY[] = detail ? [[3.45, 21.4], [3.0, 22.3], [2.72, 23.4], [2.8, 24.3], [3.05, 24.75]] : [[3.4, 21.4], [2.75, 23.4], [3.05, 24.75]]
    turn(D, cx, cy, bulb, n)
    turn(G, cx, cy, detail ? [[3.0, 24.6], [3.3, 24.85], [3.1, 25.2]] : [[3.25, 24.6], [3.3, 25.2]], n)
    const on: XY[] = detail ? [[3.1, 25.05], [3.5, 25.7], [3.67, 26.6], [3.5, 27.5], [2.95, 28.15], [2.0, 28.6], [1.3, 29.0], [1.05, 29.6]] : [[3.1, 25.05], [3.7, 26.6], [2.9, 28.2], [1.05, 29.6]]
    turn(D, cx, cy, on, n)
    const rAt = (z: number) => { let i = 1; while (i < on.length - 1 && on[i][1] < z) i++; const t = (z - on[i - 1][1]) / (on[i][1] - on[i - 1][1]); return on[i - 1][0] + (on[i][0] - on[i - 1][0]) * t }
    for (let k = 0; k < 8; k++) { // gilded acanthus ribs
      const a = (Math.PI * (k + 0.5)) / 4, hs = detail ? [25.35, 25.9, 26.5, 27.1, 27.7, 28.2, 28.55] : [25.4, 26.6, 28.3], ws = detail ? [0.2, 0.42, 0.46, 0.56, 0.4, 0.5, 0.12] : [0.5, 0.6, 0.45]
      const at = (z: number, w: number, d: number): V3 => { const r = rAt(z) + d, t: XY = [-Math.sin(a), Math.cos(a)]; return [cx + Math.cos(a) * r + t[0] * w, cy + Math.sin(a) * r + t[1] * w, z] }
      for (let i = 0; i < hs.length - 1; i++) for (const g of [-1, 1]) { const ridge = (j: number) => (j === 0 || j === hs.length - 1 ? (detail ? -0.06 : 0.12) : 0.3), foot = (w: number) => (detail ? -0.08 - w * 0.1 : -0.04 - w * 0.415), m0 = at(hs[i], 0, ridge(i)), m1 = at(hs[i + 1], 0, ridge(i + 1)), e0 = at(hs[i], g * ws[i], foot(ws[i])), e1 = at(hs[i + 1], g * ws[i + 1], foot(ws[i + 1])), o: V3 = [Math.cos(a) - g * Math.sin(a) * 0.4, Math.sin(a) + g * Math.cos(a) * 0.4, 0.2]; poly(G, [m0, e0, e1, m1], o) }
    }
    turn(G, cx, cy, detail ? [[1.35, 28.95], [1.25, 29.5], [1.02, 29.6]] : [[1.85, 28.75], [1.1, 29.75]], detail ? 10 : 6)
    turn(D, cx, cy, detail ? [[1.0, 29.5], [1.3, 29.75], [0.95, 30.05], [0.95, 30.6], [1.5, 30.85], [1.5, 31.0], [0.95, 31.4], [0.9, 31.75]] : [[0.95, 29.5], [1.5, 30.9], [0.9, 31.75]], 6)
    if (detail) for (let k = 0; k < 4; k++) { const a = (Math.PI * k) / 2; turn(G, cx + 1.0 * Math.cos(a), cy + 1.0 * Math.sin(a), [[0.12, 30.0], [0.26, 30.35], [0.2, 30.65]], 4) }
    // eagles
    turn(G, cx, cy, [[1.1, 31.65], [0.75, 32.6], [0.45, 33.0], [0.5, 33.5]], detail ? 7 : 4)
    for (let k = 0; k < 4; k++) { const a = (Math.PI * k) / 2, u: XY = [Math.cos(a), Math.sin(a)], b: XY = [cx + u[0] * 0.95, cy + u[1] * 0.95]
      if (!detail) { turn(G, b[0], b[1], [[0, 31.6], [0.55, 32.4], [0, 33.1]], 4); continue }
      turn(G, b[0], b[1], [[0.12, 31.6], [0.42, 32.2], [0.2, 32.7], [0, 33.1]], 5)
      for (const g of [-1, 1]) arm(G, [b[0] + u[0] * 0.05, b[1] + u[1] * 0.05, 32.15], [b[0] - g * u[1] * 0.85 + u[0] * 0.15, b[1] + g * u[0] * 0.85 + u[1] * 0.15, 32.95], 0.34) }
    // the Polish crown: circlet, eight hoops, orb and cross
    if (!detail) { turn(G, cx, cy, [[0.55, 33.3], [1.0, 34.3], [0.1, 34.9], [0, 35.95]], 5); return }
    turn(G, cx, cy, [[0.5, 33.4], [0.72, 33.55], [0.8, 33.95], [0, 34.0]], 10)
    for (let k = 0; k < 6; k++) { const a = (2 * Math.PI * k) / 6, h: XY[] = [[0.72, 33.9], [1.0, 34.35], [0.6, 34.85], [0.08, 34.65]]
      for (let i = 0; i < h.length - 1; i++) limb(G, [cx + Math.cos(a) * h[i][0], cy + Math.sin(a) * h[i][0], h[i][1]], [cx + Math.cos(a) * h[i + 1][0], cy + Math.sin(a) * h[i + 1][0], h[i + 1][1]], 0.11, 0.11, 3) }
    lump(G, cx, cy, 34.95, 0.24, 0.24, 0.26); box(G, cx - 0.06, cx + 0.06, cy - 0.06, cy + 0.06, 35.1, 35.75); box(G, cx - 0.22, cx + 0.22, cy - 0.055, cy + 0.055, 35.4, 35.54)
  }

  // ===== Wallpavillon and Glockenspielpavillon ===============================
  /** Plan frame: u out toward the court, v along; o = the block's middle. */
  function oval(o: XY, g: number, kind: 'wall' | 'clock') {
    const at = (u: number, v: number): XY => [o[0] - g * u, o[1] + v] // g -1: court to the east
    const half: XY[] = [[9.6, 0], [9.6, 3.6], [8.1, 8.2], [4.2, 11.5]]
    const front: XY[] = [...half.slice(1).reverse().map(([u, v]: XY): XY => [u, -v]), ...half.slice(1)]
    const fpts = facing(front.map(([u, v]: XY) => at(u, v)), at(60, 0))
    const back = facing((kind === 'clock' ? front.map(([u, v]: XY): XY => [-u, v]) : ([[-2.2, -11.5], [-2.2, -3], [-5.1, -3], [-5.1, 3], [-2.2, 3], [-2.2, 11.5]] as XY[])).map(([u, v]: XY) => at(u, v)), at(-60, 0))
    const T = 0.9, sides = kind === 'clock' ? [fpts, back] : [fpts], SILLU = 14.3, UC = 18.6, UT = 20.0, clock = kind === 'clock', C = clock ? W : S // the Glockenspiel's sculpture is still black-grey, the Wallpavillon's was cleaned
    const gz = (x: number) => (clock ? 5.05 : 4.15 + Math.max(0, -86.2 - x) * 0.352) // the floor, following the drawn ramp
    const spec: XY[] = [[2.05, 1.9], [2.5, 2.7], [3.6, 3.5], [2.5, 2.7], [2.05, 1.9]] // widths of the lower and upper openings
    const crossing = (a: Face, b: Face) => Math.tan(Math.asin(Math.max(-1, Math.min(1, Math.abs(a.t[0] * b.t[1] - a.t[1] * b.t[0])))) / 2) * T
    for (const L of sides) {
      const court = L === fpts, tn = L.length - 1, FF = Array.from({ length: tn }, (_: unknown, i: number) => face(L[i], L[i + 1]))
      FF.forEach((F: Face, i: number) => {
        const mid = i === 2, c = F.L / 2, [w, uw] = spec[i], fl = gz(F.P(c, 0)[0]) - 0.03, sp = mid ? 9.9 : 10.4, usp = 19.75 - uw / 2, dir = Math.atan2(F.o[1], F.o[0])
        // lower storey: open arches, inner faces drawn too; the Low keeps only the middle one open
        if (detail || mid) {
          archWall(S, F, 0, F.L, BOT, 12.4, c, w, fl, sp)
          if (detail) { archReveal(S, F, c, w, fl, sp, -T, 0.18, false); archRim(S, F, c, w, fl, sp, 0.28, 0.18); archWall(S, F, i ? crossing(FF[i - 1], F) : 0, F.L - (i < tn - 1 ? crossing(F, FF[i + 1]) : 0), BOT, 12.4, c, w, fl, sp, -T, -1) } else if (court) archReveal(S, F, c, w, fl, sp, clock ? -19.2 : -10.9, 0, false)
        } else { poly(S, [F.P(0, BOT), F.P(F.L, BOT), F.P(F.L, 12.4), F.P(0, 12.4)], F.N); pane(D, F, c, w, fl, sp, 0.07) }
        bay(S, F, 0, F.L, { w: uw, sill: SILLU, spr: usp, h0: ROOF, h1: UT, rich: court ? 2 : 1, dep: 0.6, bar: court })
        // pier clusters: pedestal, herms carrying the cornice, pilasters above
        const piers = !detail ? [] : mid ? [-1.25, -0.5, 0.5, 1.25].map((e: number) => c + Math.sign(e) * (w / 2 + Math.abs(e) + 0.05)) : [0.57, F.L - 0.57]
        for (const s of piers) {
          const p = F.P(s, 0, 0.36)
          const zp = !clock && p[0] < -95 ? 8.0 : 7.2; pil(S, F, s, 0.84, BOT, zp, 0.6, false); poly(S, [F.P(s - 0.42, zp), F.P(s - 0.42, zp, 0.6), F.P(s + 0.42, zp, 0.6), F.P(s + 0.42, zp)], [0, 0, 1])
          if (court) turn(S, p[0], p[1], [[0.2, 7.1], [0.44, 10.4], [0.2, 11.2], [0.45, ROOF]], 4, { rot: dir }); else pil(S, F, s, 0.7, 7.1, 12.1, 0.35)
          pil(S, F, s, 0.62, 13.15, UC, 0.3)
          sbox(S, F, s - 0.55, s + 0.55, UC, UT, 0, 0.75, 0.05)
          if (court) { const v = F.P(s, 0, 0.5); vase(W, v[0], v[1], ROOF, 1.3) }
        }
        // arms over the lower arch, scrolled gables over the side windows
        if (detail) sbox(S, F, c - (mid ? 1.15 : 0.75), c + (mid ? 1.15 : 0.75), sp + w / 2 - 0.2, mid ? 14.3 : 13.0, 0, mid ? 0.95 : 0.6, 0.25)
        if (!mid) {
          const z = UT, up: XY[] = [[c - 1.9, z - 0.05], [c - 1.7, z + 0.65], [c - 0.6, z + 1.35], [c, z + 1.65], [c + 0.6, z + 1.35], [c + 1.7, z + 0.65], [c + 1.9, z - 0.05]], p = F.P(c, 0, 0.45), v = F.P(c, 0, 0)
          if (!detail) { extrude(C, F, [[c - 1.9, z - 0.1], [c + 1.9, z - 0.1], [c, z + 2.2]], -0.8, 0.3); return }
          extrude(C, F, [[c - 1.9, z - 0.6], [c + 1.9, z - 0.6], ...up.slice().reverse()], -0.8, 0.4)
          turn(C, p[0], p[1], [[0, 18.8 + uw * 0.35], [0.62, 20.2], [0, 21.4]], 5, { sx: 0.6, rot: dir }); vase(C, v[0], v[1], z + 1.5, 1.4)
        }
      })
      // the corners: buttress piers in the Low, statues over them in both
      L.forEach((q: XY, i: number) => {
        const F = FF[Math.min(i, tn - 1)], e = i < tn ? 0.05 : F.L - 0.05, p = F.P(e, 0, 0.1), d = Math.atan2(p[1] - o[1], p[0] - o[0]), h: XY = [-Math.sin(d), Math.cos(d)]
        void q
        if (!detail) { turn(S, p[0], p[1], [[1.0, BOT], [0.95, 21.1], [0, 23.2]], 4, { rot: d }); return }
        turn(S, p[0], p[1], [[0, 18.9], [0.95, 19.5], [0.85, 21.1], [0, 21.15]], 4, { rot: d })
        for (const k of court ? [-0.42, 0.42] : [0]) putto(C, p[0] + h[0] * k, p[1] + h[1] * k, 21.1, 2.1, d + k, k > 0 ? 3 : 1)
      })
      // the crest over the middle
      const F = FF[2], c = F.L / 2, z = UT, dir = Math.atan2(F.o[1], F.o[0]), p = F.P(c, 0, 0.45), h = F.P(c, 0, -0.2)
      if (!court) { // the street side: a lower gable with a vase
        extrude(C, F, [[c - 2.4, z - 0.6], [c + 2.4, z - 0.6], [c + 2.2, z + 1.4], [c + 0.9, z + 2.4], [c, z + 2.8], [c - 0.9, z + 2.4], [c - 2.2, z + 1.4]], -1.2, 0.5)
        if (detail) turn(C, p[0], p[1], [[0, 19.4], [1.1, 21.2], [0, 22.9]], 6, { sx: 0.5, rot: dir }); vase(C, h[0], h[1], z + 2.6, 1.8); continue
      }
      // the court side: tall scrolled gable, shield, crown, vases and Atlas (Hercules Saxonicus) with the globe
      const B = clock ? 26.0 : 26.6
      const wv: XY[] = detail ? [[c + 2.75, B - 1.75], [c + 2.7, B - 1.25], [c + 1.2, B - 0.35], [c, B], [c - 1.2, B - 0.35], [c - 2.7, B - 1.25], [c - 2.75, B - 1.75]] : [[c + 2.6, B - 1.4], [c, B], [c - 2.6, B - 1.4]]
      extrude(C, F, [[c - 2.45, z - 0.6], [c + 2.45, z - 0.6], [c + 2.1, z + 2.6], ...wv, [c - 2.1, z + 2.6]], -1.6, 0.3)
      if (detail) extrude(C, F, [...wv, ...wv.slice().reverse().map(([a, b]: XY): XY => [a, b + 0.35])], -0.2, 1.0)
      turn(C, p[0], p[1], detail ? [[0, 19.3], [1.1, 20.6], [1.55, 22.0], [1.3, 23.2], [0.7, 23.9], [0.95, 24.4], [0, 25.3]] : [[0, 19.4], [1.5, 21.9], [0, 25.2]], detail ? 7 : 4, { sx: 0.42, rot: dir })
      if (detail) {
        extrude(clock ? S : W, F, [[c - 0.5, 21.2], [c, 20.8], [c + 0.5, 21.2], [c + 0.5, 22.6], [c - 0.5, 22.6]], 0.6, 1.18, { back: false })
        for (const k of [-1, 1]) { const u = F.P(c + k * 1.75, 0, 0.5); sbox(C, F, c + k * 1.75 - 0.6, c + k * 1.75 + 0.6, 19.4, 20.05, 0.2, 1.1); const v = F.P(c + k * 1.75, 0, 0.3), a = F.P(c + k * 2.25, 0, 0.1); putto(C, u[0], u[1], 20.0, 2.2, dir + k * 0.9, k > 0 ? 3 : 0, true); turn(C, v[0], v[1], [[0, 21.9], [0.65, 23.1], [0, 24.4]], 5, { sx: 0.6, rot: dir }); vase(C, a[0], a[1], B - 0.95, 1.6) }
        turn(C, h[0], h[1], [[0.65, B - 0.1], [0.5, B + 0.3], [0, B + 0.55]], 6)
        K.statue(C, h[0], h[1], B + 0.3, 2.35, dir, { pose: 'raise' }); arm(C, [h[0], h[1], B + 1.9], [h[0] - F.t[0] * 0.55, h[1] - F.t[1] * 0.55, B + 3.1], 0.18)
      } else turn(C, h[0], h[1], [[0.6, B - 0.2], [0.4, B + 1.8], [0.2, B + 2.7]], 4)
      if (detail) lump(clock ? D : S, h[0], h[1], B + 3.25, 0.72, 0.72, 0.72, 0, 10, 5); else turn(clock ? D : S, h[0], h[1], [[0, B + 2.4], [0.8, B + 3.25], [0, B + 4.0]], 4)
      if (!clock) continue
      // the clock and its white Meissen bells
      const disc = (rr: number, m: number): XY[] => Array.from({ length: m }, (_: unknown, i: number): XY => [c + rr * Math.cos((2 * Math.PI * i) / m), 18.1 + rr * 1.08 * Math.sin((2 * Math.PI * i) / m)])
      if (!detail) { fpoly(G, F, disc(1.2, 8), 0.14); fpoly(GL, F, disc(0.75, 6), 0.21); continue }
      extrude(G, F, disc(1.25, 16).map(([a, b]: XY, i: number): XY => (i % 2 ? [c + (a - c) * 0.8, 18.1 + (b - 18.1) * 0.8] : [a, b])), -0.1, 0.2, { back: false }); fpoly(S, F, disc(0.9, 12), 0.27); fpoly(GL, F, disc(0.66, 12), 0.34)
      for (const k of [-1, 1]) for (let q = 0; q < 4; q++) { const u = F.P(c + k * 1.42, 0, -0.2); turn(S, u[0], u[1], [[0, 14.6 + q * 0.78], [0.25, 14.63 + q * 0.78], [0, 15.24 + q * 0.78]], 4) }
    }
    // cornice, balcony floor and rear
    for (const L of sides) { cornice(L, 12.3, ROOF, 0.75, { deep: 0.05 }) }
    const ring = [...fpts, ...back]
    if (kind === 'wall') {
      for (let i = 0; i < back.length - 1; i++) { const F = face(back[i], back[i + 1]); if (detail && F.L > 5) { const nb = F.L > 7 ? 2 : 1; for (let k = 0; k < nb; k++) { bay(S, F, (F.L * k) / nb, (F.L * (k + 1)) / nb, { w: 2.4, sill: 13.5, spr: 17.6, h0: BOT, h1: UT }) } for (const s of [0.4, F.L - 0.4]) pil(S, F, s, 0.7, 9, 18.7, 0.2) } else { poly(S, [F.P(0, BOT), F.P(F.L, BOT), F.P(F.L, UT), F.P(0, UT)], F.N); if (F.L > 5) pane(GL, F, F.L / 2, 2.4, 13.5, 17.6, 0.07) } }
      cornice(back, 18.7, UT, 0.5, { deep: 0, ends: true })
    }
    for (const [i, j] of [[0, 1], [1, 0]]) { // the two narrow ends, over the gallery roofs
      const a = (i ? fpts : back)[(i ? fpts : back).length - 1], b = (j ? fpts : back)[0]
      if (Math.hypot(a[0] - b[0], a[1] - b[1]) < 0.3) continue
      const F = face(a, b)
      bay(S, F, 0, F.L, { w: Math.min(2.0, F.L * 0.4), sill: 13.3, spr: 17.4, h0: BOT, h1: UT, kind: 'door' }); cornice([a, b], 18.7, UT, 0.4, { deep: 0, ends: true })
      const p = F.P(F.L / 2, 0, 0); vase(S, p[0], p[1], UT, 2.0)
    }
    if (detail) cap(W, ring, 12.5, false); cap(D, ring, UT)
    // inside: side walls close the passage towards the galleries
    if (kind === 'wall') {
      const bw = facing([at(-1.4, -11), at(-1.4, 11)], at(60, 0)), F = face(bw[0], bw[1])
      if (detail) { archWall(W, F, 0, 22, BOT, 12.5, 11, 3.4, 9.7, 10.2); archReveal(S, F, 11, 3.4, 9.7, 10.2, -0.8, 0); pane(D, F, 11, 3.4, 9.7, 10.2, -0.8) } else poly(D, [F.P(0, BOT), F.P(22, BOT), F.P(22, 12.5), F.P(0, 12.5)], F.N)
      // the great stair, from the court to the rear wall
      const x0 = -86.1, x1 = at(-1.4, 0)[0], n = detail ? 13 : 4
      const half = (x: number) => { const u = x - o[0]; return u > 9.6 ? 10.6 - (u - 9.6) * (u - 9.6) * 0.13 : u > 8 ? 8.8 : u > 4.3 ? 11.18 - (u - 4.3) * 0.72 : 11 }
      for (let k = 0; k < n; k++) {
        const a = x0 + ((x1 - x0) * k) / n, b = x0 + ((x1 - x0) * (k + 1)) / n, z = gz(b) + 0.05, zp = k ? gz(a) + 0.05 : BOT, ha = half(a), hb = half(b), y = o[1], M = b < -91.8 ? W : S // the hall behind the arches lies in shade
        poly(M, [[a, y - ha, z], [b, y - hb, z], [b, y + hb, z], [a, y + ha, z]], [0, 0, 1]); poly(M, [[a, y - ha, zp], [a, y + ha, zp], [a, y + ha, z], [a, y - ha, z]], [1, 0, 0])
        if (a > -99) for (const s of [-1, 1]) poly(S, [[a, y + s * ha, BOT], [b, y + s * hb, BOT], [b, y + s * hb, z], [a, y + s * ha, z]], [0.3, s, 0])
      }
      for (const s of [-1, 1]) { const E = face(...(facing([at(4.4, s * 11.0), at(-1.4, s * 11.0)], at(1, 0)) as [XY, XY])); poly(W, [E.P(0, BOT), E.P(E.L, BOT), E.P(E.L, 12.5), E.P(0, 12.5)], E.N); if (detail) for (const v of [5.2]) { const p = at(3.4, s * v); column(S, p[0], p[1], 0.36, gz(p[0]) - 0.2, 12.5, { n: 8 }) } }
    } else {
      cap(W, offsetLine(ring, 0.06, true), 5.05) // paving through the gate
      for (const s of [-1, 1]) { // stair wells beside the way through: dark-backed walls with columns
        const E = face(...(facing([at(4.5, s * 11.05), at(-4.5, s * 11.05)], at(0, 0)) as [XY, XY])); poly(S, [E.P(0, BOT), E.P(E.L, BOT), E.P(E.L, 12.5), E.P(0, 12.5)], E.N)
        for (const u of detail ? [-2.6, 2.6] : []) { const p = at(u, s * 3.0); column(S, p[0], p[1], 0.36, 5.05, 12.5, { n: 8 }) }
      }
      if (detail) for (let i = 0; i < 2; i++) { const L = i ? fpts : back; for (let k = 0; k < L.length - 1; k++) { const F = face(L[k], L[k + 1]); poly(W, [F.P(0, BOT), F.P(F.L, BOT), F.P(F.L, 5.05), F.P(0, 5.05)].map((v: V3): V3 => [v[0] + F.N[0] * 0.06, v[1] + F.N[1] * 0.06, v[2]]), F.N) } }
    }
    // the bell roof: a skirt following the plan, then a low top
    const R0 = kind === 'clock' ? ring : [...fpts, ...facing([at(-2.2, -11.5), at(-2.2, -3.2), at(-4.9, -2.9), at(-4.9, 2.9), at(-2.2, 3.2), at(-2.2, 11.5)], at(-60, 0))]
    const cc: XY = kind === 'clock' ? o : [o[0] - g * 3.2, o[1]], shrink = (k: number, z: number): V3[] => R0.map(([x, y]: XY): V3 => [cc[0] + (x - cc[0]) * k, cc[1] + (y - cc[1]) * k, z])
    const lv: [number, number][] = kind === 'clock' ? [[0.93, 19.9], [0.9, 21.5], [0.85, 23.0], [0.78, 24.4]] : [[0.93, 19.9], [0.9, 21.7], [0.85, 23.5], [0.79, 25.3]]
    const lift = lv[lv.length - 1], rs = (detail ? lv : [lv[0], lv[3]]).map(([k, z]: [number, number]) => shrink(k, z)), lipA = shrink(lift[0] + 0.03, lift[1]), lipB = shrink(lift[0] + 0.03, lift[1] + 0.3), topR = kind === 'clock' ? shrink(0.3, 27.7) : shrink(0.35, 26.4)
    const sk = (A: V3[], B: V3[], dn = 0) => A.forEach((a: V3, i: number) => { const j = (i + 1) % A.length, m: V3 = [(a[0] + A[j][0]) / 2 - cc[0], (a[1] + A[j][1]) / 2 - cc[1], 0]; const l = Math.hypot(m[0], m[1]); poly(P, [a, A[j], B[j], B[i]], dn ? [0, 0, -1] : [m[0] / l, m[1] / l, 0.4]) })
    for (let i = 0; i < rs.length - 1; i++) sk(rs[i], rs[i + 1])
    if (detail) { sk(rs[rs.length - 1], lipA, 1); sk(lipA, lipB) }; sk(detail ? lipB : rs[1], topR); cap(P, topR.map((p: V3): XY => [p[0], p[1]]), topR[0][2])
  }

  // ===== Sempergalerie =======================================================
  function semper() {
    const x0 = -63.6, x1 = 63.5, yS = 63.3, yN = 80.2, ZL = 23.9, ZH = 28.1, a0 = -44.3, a1 = 46.3, yF = 52.7, G0 = 5.0
    const winL = { sill: 7.5, spr: 11.6, w: 2.0 }, winU = { sill: 15.9, spr: 19.9, w: 2.1 }
    /** A two-storey range: rusticated arches below, windows between half columns above. */
    function range(F: Face, xs: number[], s0: number, s1: number, top: number, o: { ped?: boolean; cols?: boolean; flat?: boolean } = {}) {
      const ed = [s0, ...xs.slice(1).map((x: number, i: number) => (x + xs[i]) / 2), s1]
      for (const [z0, z1, w] of [[BOT, 14.4, winL], [14.4, top, winU]] as [number, number, typeof winL][]) xs.forEach((s: number, k: number) => bay(W, F, ed[k], ed[k + 1], { ...w, h0: z0, h1: z1, at: s, flat: o.flat, bar: false, rich: o.ped && z0 > 0 && k % 2 === 0 ? 2 : 1 }))
      xs.forEach((s: number, k: number) => {
        const ped = o.ped && k % 2 === 1, next = k < xs.length - 1 ? xs[k + 1] : s1
        if (!o.flat && k < xs.length - 1) pil(W, F, ed[k + 1], next - s - 2.7, BOT, 14.85, 0.22, false)
        if (o.cols && k < xs.length - 1) pil(S, F, ed[k + 1], 0.7, 15.3, 21.7, 0.3, true, o.flat ? 0 : 1.2)
        if (detail && o.cols && o.flat && k < xs.length - 1) { const s0 = ed[k + 1]; poly(S, [F.P(s0 - 0.51, 21.7), F.P(s0 - 0.51, 21.7, 0.52), F.P(s0 + 0.51, 21.7, 0.52), F.P(s0 + 0.51, 21.7)], [0, 0, 1]) }
        if (ped) { for (const g of [-1, 1]) if (detail) pil(S, F, s + g * 1.75, 0.6, 15.3, 22.1, 0.3, true, 0); if (detail) K.hood(S, F, s, 5.2, 22.1, 1.2, 0.6); else fpoly(S, F, [[s - 2.6, 22.1], [s + 2.6, 22.1], [s, 23.8]], 0.07) }
      })
    }
    const lineS = (l: XY[]) => { cornice(l, 14.4, 15.3, 0.35, { deep: 0.05 }) }
    // court range
    const Fs = face([a0, yF], [a1, yF]), xs = (l: number[]) => l.map((x: number) => x - a0)
    range(Fs, xs(Array.from({ length: 8 }, (_: unknown, k: number) => -41.0 + 4.07 * k)), 0, xs([-9.2])[0], 21.8, { cols: true })
    range(Fs, xs(Array.from({ length: 8 }, (_: unknown, k: number) => 13.0 + 4.07 * k)), xs([9.2])[0], Fs.L, 21.8, { cols: true })
    for (const l of [[[a0, yS], [a0, yF], [-9.2, yF]], [[9.2, yF], [a1, yF], [a1, yS]]] as XY[][]) { lineS(l); cornice(l, 21.8, ZL, 0.8, { deep: 0, par: true }); balus(offsetLine(l, 0.2), ZL, { par: true, post: 4.07, h: 1.0 }) }
    for (const [a, b] of [[[a0, yS], [a0, yF]], [[a1, yF], [a1, yS]]] as XY[][]) { const F = face(a, b); bay(W, F, 0, F.L, { w: 2.0, sill: 15.9, spr: 19.9, h0: BOT, h1: 21.8, rich: 0 }) }
    cap(D, [[a0, yF], [a1, yF], [a1, yS], [a0, yS]], ZL)
    // main block, seen above the court range and at the ends
    const main: XY[] = [[x0, yS], [x1, yS], [x1, yN], [x0, yN]]
    { const F = face([x0, yS], [x1, yS]); for (const [a, b, z] of [[0, a0 - x0, BOT], [a0 - x0, a1 - x0, ZL - 0.2], [a1 - x0, F.L, BOT]]) poly(W, [F.P(a, z), F.P(b, z), F.P(b, 26.6), F.P(a, 26.6)], F.N)
 }
    for (const [a, b] of [[main[1], main[2]], [main[3], main[0]]] as XY[][]) { // ends: two pairs of windows between rusticated corners
      const F = face(a, b); range(F, [2.9, 6.3, F.L - 6.3, F.L - 2.9], 0, F.L, 26.6, { cols: true, flat: true })
    }
    // Theaterplatz front
    const Fn = face([x1, yN], [x0, yN]), fromX = (x: number) => x1 - x, nx = Array.from({ length: 9 }, (_: unknown, k: number) => 11.9 + 4.8 * k)
    range(Fn, nx.map((x: number) => fromX(x)).reverse(), fromX(52.6), fromX(9.2), 26.6, { ped: true })
    range(Fn, nx.map((x: number) => fromX(-x + 0.1)), fromX(-9.2), fromX(-52.6), 26.6, { ped: true })
    for (const [xa, xb] of [[x1, 52.6], [-52.6, x0]]) { // end pavilions with one framed window
      const F = face([xa, yN + 0.8], [xb, yN + 0.8]), c = F.L / 2
      range(F, [c], 0, F.L, 26.6, { cols: true }); K.hood(S, F, c, 5.6, 22.3, 1.5, 0.7)
      for (const [a, b] of [[[xa, yN], [xa, yN + 0.8]], [[xb, yN + 0.8], [xb, yN]]] as XY[][]) { const E = face(a, b); poly(W, [E.P(0, BOT), E.P(E.L, BOT), E.P(E.L, 26.6), E.P(0, 26.6)], E.N) }
      if (detail) { for (const s of [0.55, F.L - 0.55]) for (let k = 0; k < 4; k++) sbox(W, F, s - 0.5, s + 0.5, 5.4 + k * 2.25 + (k > 3 ? 1 : 0), 7.4 + k * 2.25, 0, 0.16); sbox(S, F, c - 2.3, c + 2.3, 14.5, 15.7, 0, 1.1); }
    }
    const nl: XY[] = [[x1, yS - 0.1], [x1, yN + 0.8], [52.6, yN + 0.8], [52.6, yN], [9.2, yN]], nr: XY[] = [[-9.2, yN], [-52.6, yN], [-52.6, yN + 0.8], [x0, yN + 0.8], [x0, yS - 0.1]]
    for (const l of [nl, nr]) { cornice(l, 14.4, 15.3, 0.35, { deep: 0.3, ends: true }) }
    const cr: XY[] = [[x0, yS], [x1, yS], [x1, yN + 0.8], [52.6, yN + 0.8], [52.6, yN], [-52.6, yN], [-52.6, yN + 0.8], [x0, yN + 0.8]]
    cornice(cr, 26.6, ZH - 0.1, 0.9, { closed: true, deep: 0, par: true }); balus(offsetLine(cr, 0.15, true), ZH - 0.1, { par: true, closed: true, post: 4.8, h: 1.1 })
    // roof: flat, with a raised lantern strip and skylights
    cap(D, cr, ZH - 0.1)
    for (const g of [-1, 1]) { const u = g < 0 ? -52 : 8.8, v = g < 0 ? -8.8 : 52; prism(detail ? D : P, [[u, 66.5], [v, 66.5], [v, 74], [u, 74]], ZH - 0.2, 29.6); for (let k = 0; k < 3; k++) { if (!detail) break; const c = u + (v - u) * ((k + 0.5) / 3); box(P, c - 4.6, c + 4.6, 67.4, 73.1, 29.55, 30.0, 'b') } if (detail) for (let k = 0; k < 5; k++) { const c = u + (v - u) * ((k + 0.5) / 5); box(P, c - 2.3, c + 2.3, 75.2, 78.8, ZH - 0.2, 28.6, 'b') } }
    // centre: triumphal arch to the court and to the square, passages straight through, octagonal dome
    const bx = 9.2, yN2 = 82.9, topS = ZH
    const door: [number, number, number][] = [[0, 3.1, 10.9], [-4.3, 1.6, 8.9], [4.3, 1.6, 8.9]], fl = 5.55
    for (const F of [face([-bx, yF], [bx, yF]), face([bx, yN2], [-bx, yN2])]) {
      const N = F.N[1] > 0, ed = [0, bx - 2.6, bx + 2.6, 2 * bx], ord = [[-4.3, 1.6, 8.9], [0, 3.1, 10.9], [4.3, 1.6, 8.9]]
      ord.forEach(([x, w, spr]: number[], k: number) => {
        const s = bx + x; 
        if (!detail && k !== 1) { poly(W, [F.P(ed[k], BOT), F.P(ed[k + 1], BOT), F.P(ed[k + 1], 14.4), F.P(ed[k], 14.4)], F.N); pane(D, F, s, w, fl, spr, 0.07) } else archWall(W, F, ed[k], ed[k + 1], BOT, 14.4, s, w, fl, spr); if (detail) archRim(S, F, s, w, fl, spr, 0.28, 0.16)
        const uw = k === 1 ? 2.2 : N ? 2.0 : 1.2
        bay(W, F, ed[k], ed[k + 1], { w: uw, sill: 15.9, spr: k === 1 || N ? 19.7 : 18.6, h0: 14.4, h1: 21.8, kind: k === 1 || N ? 'win' : 'blind', rich: 1 })
        if (k !== 1 && detail) { if (!N) { const p = F.P(s, 0, 0.05); sbox(S, F, s - 0.7, s + 0.7, 15.4, 15.9, 0, 0.5); statue(S, p[0], p[1], 15.9, 2.2, N ? Math.PI / 2 : -Math.PI / 2) } K.fpoly(S, F, Array.from({ length: 7 }, (_: unknown, i: number): XY => [s + 0.65 * Math.cos((i * Math.PI) / 3.5), 12.0 + 0.65 * Math.sin((i * Math.PI) / 3.5)]), 0.09) }
      })
      for (const x of [-7.6, -2.55, 2.55, 7.6]) { // detached columns in two orders, figures over them
        const s = bx + x, p = F.P(s, 0, 0.85)
        if (!detail) { sbox(S, F, s - 0.5, s + 0.5, BOT, 23.5, 0, 1.2); turn(S, p[0], p[1], [[0.45, 23.4], [0, 26.0]], 4); continue }
        sbox(S, F, s - 0.65, s + 0.65, BOT, 7.0, 0, 1.45); column(S, p[0], p[1], 0.45, 7.0, 13.4); column(S, p[0], p[1], 0.4, 15.9, 21.6)
        sbox(S, F, s - 0.7, s + 0.7, 13.4, 15.9, 0, 1.55, 0.05); sbox(S, F, s - 0.7, s + 0.7, 21.6, 23.7, 0, 1.5, 0.05)
        putto(S, p[0], p[1], 23.7, 2.4, N ? Math.PI / 2 : -Math.PI / 2, x > 0 ? 3 : 1)
      }
      const l: XY[] = [[F.a[0] - F.t[0] * 0.1, F.a[1]], [F.b[0] + F.t[0] * 0.1, F.b[1]]]
      cornice(l, 14.4, 15.3, 0.4, { deep: 0.05, ends: true }); cornice(l, 21.8, 22.9, 0.7, { deep: 0.05, ends: true })
      poly(W, [F.P(0, 22.9), F.P(2 * bx, 22.9), F.P(2 * bx, topS), F.P(0, topS)], F.N); if (detail) sbox(S, F, bx - 2.0, bx + 2.0, 23.9, 26.6, 0, 0.15)
      cornice([[F.a[0], F.a[1]], [F.b[0], F.b[1]]], 27.0, ZH, 0.6, { deep: 0, ends: true })
      balus(offsetLine(l, 0.1), ZH, { h: 0.9, post: 4.6, p: S })
    }
    for (const [ya, yb] of [[yF, yS], [yN, yN2]]) for (const g of [-1, 1]) { const F = face(...(facing([[g * bx, ya], [g * bx, yb]], [g * 100, ya]) as [XY, XY])), lo = ya === yF ? ZL - 0.2 : BOT; poly(W, [F.P(0, lo), F.P(F.L, lo), F.P(F.L, ZH), F.P(0, ZH)], F.N) }
    cap(D, [[-bx, yF], [bx, yF], [bx, yS], [-bx, yS]], ZH); cap(D, [[-bx, yN], [bx, yN], [bx, yN2], [-bx, yN2]], ZH)
    for (const [x, w, spr] of detail ? door : door.slice(0, 1)) { const F = face([x - 5, yF], [x + 5, yF]); archReveal(S, F, 5, w, fl, spr, -(yN2 - yF) - (detail ? 0.15 : 0), detail ? 0.15 : 0, false); cap(S, [[x - w / 2, yF], [x + w / 2, yF], [x + w / 2, yN2], [x - w / 2, yN2]], fl) }
    // steps from the court
    for (let k = 0; k < 2; k++) box(W, -bx - 0.5 - k * 0.6, bx + 0.5 + k * 0.6, yF - 1.7 - k * 0.8, yF, BOT, fl - k * 0.17, 'kb')
    // dome
    const oc = (r: number): XY[] => Array.from({ length: 8 }, (_: unknown, i: number): XY => [r * Math.cos(((i + 0.5) * Math.PI) / 4), 68.4 + r * Math.sin(((i + 0.5) * Math.PI) / 4)])
    box(W, -7.4, 7.4, 61, 75.8, ZH - 0.2, 30.3, 'b')
    prism(W, oc(7.2), 30.2, 33.1, { top: null }); run(S, oc(7.2), [[0, 32.6], [0.45, 32.9], [0.45, 33.3], [-0.5, 33.3]], { closed: true })
    if (detail) { const r = oc(7.2); r.forEach((a: XY, i: number) => { const F = face(a, r[(i + 1) % 8]); for (const s of [0.36, F.L - 0.36]) pil(S, F, s, 0.6, 30.4, 32.6, 0.16, false) }) }
    const dm: [number, number][] = detail ? [[7.0, 33.25], [6.6, 34.3], [5.8, 35.3], [4.8, 36.1], [3.7, 36.7]] : [[7.0, 33.25], [6.1, 35.0], [3.7, 36.7]]
    for (let i = 0; i < dm.length - 1; i++) { const A = oc(dm[i][0]), B = oc(dm[i + 1][0]); A.forEach((a: XY, k: number) => { const j = (k + 1) % 8, m = mid2([a, A[j]]); poly(D, [[...a, dm[i][1]], [...A[j], dm[i][1]], [...B[j], dm[i + 1][1]], [...B[k], dm[i + 1][1]]] as V3[], [m[0], m[1] - 68.4, 3]) }) }
    prism(D, oc(3.9), 36.6, 37.3, {}); if (detail) prism(D, oc(3.3), 37.25, 37.9, {})
  }

  // ===== The outer blocks ====================================================
  function blocks() {
    // two skylit halls on the street side of the German and the Porcelain Pavilion
    const hall = (r: XY[], sides: [XY, XY, number][], sky: XY, p: Part, g: number) => {
      for (const [a, b, n0] of sides) {
        const F = face(a, b), n = detail || !n0 ? n0 : n0 - 2, lw = detail ? 0 : 0.8
        if (n) for (let k = 0; k < n; k++) { bay(S, F, (F.L * k) / n, (F.L * (k + 1)) / n, { w: 2.4 + lw, sill: 7.4, spr: 10.1 - lw / 2, h0: BOT, h1: 12.4, bar: false }); pil(S, F, (F.L * k) / n + (k ? 0 : 0.35), 0.6, BOT, 12.95, 0.28, false); if (k === n - 1) pil(S, F, F.L - 0.35, 0.6, 7, 12.95, 0.28, false); }
        else poly(S, [F.P(0, BOT), F.P(F.L, BOT), F.P(F.L, 12.4), F.P(0, 12.4)], F.N)
      }
      const l: XY[] = [sides[0][0], ...sides.map((s: [XY, XY, number]) => s[1])]
      if (detail) run(W, l, [[0, 6.6], [0.27, 6.72], [0, 7.0]]); cornice(l, 12.4, ROOF, 0.55, { deep: p === D ? 0 : 0.05, par: true }); balus(offsetLine(l, 0.12), ROOF, { par: true, post: 3.6, open: true }); if (detail) figures(offsetLine(l, 0.12), ROOF + 1.1, { post: 3.6, every: 3 })
      cap(p, r, ROOF)
      const [x, y] = sky, sq = (h: number, z: number): V3[] => [[x - h, y - h, z], [x + h, y - h, z], [x + h, y + h, z], [x - h, y + h, z]], o: V3[] = [[0, -1, 1], [1, 0, 1], [0, 1, 1], [-1, 0, 1]]
      const st = (part: Part, A: V3[], B: V3[]) => A.forEach((v: V3, i: number) => poly(part, [v, A[(i + 1) % 4], B[(i + 1) % 4], B[i]], o[i]))
      if (g > 0) { if (detail) { st(P, sq(5.2, ROOF - 0.1), sq(5.0, 14.3)); st(P, sq(5.0, 14.3), sq(3.0, 15.3)); st(P, sq(3.0, 15.3), sq(3.0, 16.0)) } else st(P, sq(5.2, ROOF - 0.1), sq(3.0, 16.0)); st(D, sq(3.4, 16.0), sq(0.2, 17.0)); poly(D, sq(3.4, 16.0), [0, 0, -1]); poly(D, sq(0.2, 17), [0, 0, 1]) } else { st(P, sq(4.8, ROOF - 0.1), sq(4.8, 13.6)); st(P, sq(4.8, 13.6), sq(0.1, 15.7)); poly(P, sq(0.1, 15.7), [0, 0, 1]) }
    }
    hall([[63.8, 27], [86.782, 26.7], [86.6, 50.3], [84, 53.5], [63.5, 53.5]], [[[86.8, 24.4], [86.6, 50.3], 7], [[86.6, 50.3], [84, 53.5], 0], [[84, 53.5], [63.45, 53.5], 5]], [74.8, 39.2], D, 1)
    hall([[63.8, -41.4], [63.8, -69.2], [64.6, -69.2], [83.6, -69.4], [86.8, -66.3], [86.9, -41.1]], [[[64.6, -69.2], [83.6, -69.4], 5], [[83.6, -69.4], [86.8, -66.3], 0], [[86.8, -66.3], [86.9, -40.6], 7]], [74.6, -53.6], S, -1)
    box(W, 86.7, 89.9, 34.2, 41.8, BOT, 6.9, 'lb'); box(W, 86.8, 89.4, -57.2, -49.4, BOT, 6.9, 'lb') // landings before their doors
    for (const [y0, y1, s] of [[31.6, 34.2, -1], [41.8, 44.4, 1], [-59.8, -57.2, -1], [-49.4, -46.7, 1]]) for (let k = 0; k < (detail ? 3 : 0); k++) { const a = s < 0 ? y0 + k * 0.86 : y1 - (k + 1) * 0.86; box(W, 86.8, 89.4, Math.min(a, a + 0.86), Math.max(a, a + 0.86), BOT, 5.5 + k * 0.5, 'lb') }
    // the curved street walls of the eastern galleries: blind panels between pilasters
    const N = resample([[108.6, 3], [107.3, 7.8], [104.9, 12.1], [100.7, 17.2], [95.8, 20.9], [89.7, 24.2], [86.8, 24.4]], detail ? 7 : 4), So = resample([[108.5, -19.8], [106.6, -25.4], [103.7, -30.2], [100, -34.5], [96.2, -37.3], [91.1, -40.0], [86.9, -40.6]], detail ? 7 : 4)
    for (const l0 of [N, So]) {
      const l = facing(l0, [140, l0 === N ? 40 : -60])
      for (let i = 0; i < l.length - 1; i++) { const F = face(l[i], l[i + 1]); poly(W, [F.P(0, BOT), F.P(F.L, BOT), F.P(F.L, 12.4), F.P(0, 12.4)], F.N); fpoly(S, F, [[0.75, 7.4], [F.L - 0.75, 7.4], [F.L - 0.75, 11.3], [0.75, 11.3]], 0.07); pil(W, F, 0.34, 0.6, 7, 12) }
      if (detail) run(W, l, [[0, 6.6], [0.25, 6.7], [0.25, 6.95], [0, 7]]); cornice(l, 12.4, ROOF, 0.55, { deep: 0.05, par: true }); balus(offsetLine(l, 0.12), ROOF, { par: true, post: 3.8, open: true }); if (detail) figures(offsetLine(l, 0.12), ROOF + 1.1, { post: 3.8, every: 2 })
    }
    // gallery roofs
    const rf = (q: Quad, out: XY[]) => { const cv = resample(q.curve, 5), front = q.pav[q.sx < 0 ? 1 : 0]; cap(S, [[front, q.yi], ...cv, ...out, [front, q.yi > 0 ? q.pav[2] : q.pav[3]]], ROOF) }
    rf(Q[0], [[-103.0, 4.6], [-107.4, 8], [-104.8, 12.6], [-99.5, 19.2], [-94.5, 22.8], [-88.9, 25.3], [-85.1, 27.2], [-63, 27.2], [-63, 23.4]])
    rf(Q[1], [[-103.0, -17.6], [-107.7, -19.4], [-104.2, -25.7], [-98.1, -32.2], [-93.1, -35.6], [-85.6, -38.8], [-63, -39.1], [-63, -36.9]])
    rf(Q[2], [...facing(N, [140, 40]).slice().sort((a: XY, b: XY) => a[1] - b[1]), [86.8, 26.7], [63.8, 27], [63.8, 23.2]])
    rf(Q[3], [...So, [86.9, -41.1], [63.9, -41.4], [63.9, -38.1]])
    // outer edges of the rampart galleries, mostly in the ground
    for (const l0 of [[[-85.2, 27.2], [-88.9, 25.3], [-94.5, 22.8], [-99.5, 19.2], [-104.8, 12.6], [-107.4, 8], [-103.0, 4.6]], [[-103.0, -17.6], [-107.7, -19.4], [-104.2, -25.7], [-98.1, -32.2], [-93.1, -35.6], [-85.6, -38.8]]] as XY[][]) { const l = l0; for (let i = 0; i < l.length - 1; i++) { const F = face(l[i], l[i + 1]); poly(W, [F.P(0, BOT), F.P(F.L, BOT), F.P(F.L, ROOF), F.P(0, ROOF)], F.N) } }

    // --- links between the Sempergalerie and the pavilions
    for (const g of [-1, 1]) {
      const fx = g < 0 ? -52.5 : 53.4, ax = g < 0 ? -44.3 : 46.3, bx = g < 0 ? -63.3 : 63.5, l: XY[] = [[ax, 57.6], [fx - g * 3.2, 57.0], [fx, 54.6], [fx, 52.4]], q = facing(l, [0, 30])
      for (let i = 0; i < q.length - 1; i++) { const F = face(q[i], q[i + 1]); if (F.L > 3) { bay(S, F, 0, F.L, { w: 2.3, sill: 7.1, h0: BOT, rich: 1 }); pil(S, F, 0.35, 0.5, 7, 12); pil(S, F, F.L - 0.35, 0.5, 7, 12) } else poly(S, [F.P(0, BOT), F.P(F.L, BOT), F.P(F.L, 12.4), F.P(0, 12.4)], F.N) }
      cornice(q, 12.4, ROOF, 0.55, { deep: 0.05, par: true }); balus(offsetLine(q, 0.12), ROOF, { par: true, post: 3 })
      cap(S, [...l, [bx, 52.4], [bx, 63.4], [ax, 63.4]], ROOF)
      const u = g < 0 ? [-63.2, -57] : [57.6, 63.2]; if (g < 0) { box(D, u[0], u[1], 52.6, 63.3, ROOF - 0.05, 16.6, 'b'); if (detail) box(GL, u[1] - 0.3, u[1] + 0.07, 54, 62, 14, 15.9, 'lkb') }
      const E = face(...(facing([[bx, 52.4], [bx, 63.3]], [g * 200, 58]) as [XY, XY])); if (g > 0) { poly(S, [E.P(0, BOT), E.P(E.L, BOT), E.P(E.L, ROOF), E.P(0, ROOF)], E.N) }
    }
    box(W, 63.5, 69.2, 56.2, 62.3, BOT, 9.6, 'lb'); box(W, 69.2, 72.9, 56.2, 60.2, BOT, 7.2, 'lb') // the stair to the Theaterplatz side
    if (detail) for (let k = 0; k < 4; k++) box(W, 69.2, 70.1 + k * 0.7, 56.3, 60.1, 7.1, 9.2 - k * 0.55, 'lb')

    // --- the Nymphenbad's walls, with niches; its fountain and paving are left to the map
    const nb: XY[] = !detail ? [[-63.0, 49.1], [-85.2, 49.0], [-91, 46.6], [-98.4, 42.2], [-101.3, 38.2], [-98.6, 34.4], [-90, 31], [-85.2, 27.2], [-63.0, 27.4]] : [[-63.0, 49.1], [-85.2, 49.0], [-85.2, 46], [-88.6, 45], [-90.6, 47.4], [-93.6, 45.4], [-95.2, 42.9], [-98.4, 42.2], [-101.3, 40.2], [-101.3, 36.2], [-98.6, 34.4], [-95, 33.6], [-93, 30.4], [-88.6, 31.2], [-85.2, 30.6], [-85.2, 27.2], [-63.0, 27.4]]
    const nw = facing(nb, [-70, 38])
    { const l = offsetLine(nw, -0.6).reverse(); for (let i = 0; i < l.length - 1; i++) { const F = face(l[i], l[i + 1]); poly(W, [F.P(0, BOT), F.P(F.L, BOT), F.P(F.L, 12), F.P(0, 12)], F.N) } } // its back, mostly in the rampart
    for (let i = 0; i < nw.length - 1; i++) {
      const F = face(nw[i], nw[i + 1]), long = F.L > 15
      if (long) for (let k = 0; k < 7; k++) {
        const a = (F.L * k) / 7, b = (F.L * (k + 1)) / 7, m = (a + b) / 2, far = F.P(m, 0)[0] < -82
        if (!detail) { poly(S, [F.P(a, BOT), F.P(b, BOT), F.P(b, 12.4), F.P(a, 12.4)], F.N); continue }
        sheet(S, F, a, b, BOT, 12.4, { s: m, w: 1.7, sill: 8, spr: 10.4, dep: 0.54, back: W }); archReveal(S, F, m, 1.7, 8.0, 10.4, -0.54, 0, false)
        const p = F.P(m, 0, -0.1); if (!far) { sbox(S, F, m - 0.6, m + 0.6, 6.9, 8.0, 0, 0.5); putto(S, p[0], p[1], 8.0, 2.2, Math.atan2(F.o[1], F.o[0]), k) }
        if (k % 2) pil(S, F, a, 0.8, BOT, 12.95, 0.35, false)
      } else { poly(S, [F.P(0, BOT), F.P(F.L, BOT), F.P(F.L, 12.4), F.P(0, 12.4)], F.N); if (detail && F.L > 2.5) pil(S, F, F.L / 2, 1.0, BOT, 12.95, 0.35, false) }
    }
    run(S, nw, detail ? [[0, 12.4], [0.5, 12.8], [0.5, ROOF], [-0.7, ROOF], [-0.7, 11.5], [-0.5, 11.5]] : [[0, 12.4], [0.5, ROOF], [-0.6, ROOF], [-0.6, 12]], {})
    balus(offsetLine(nw, 0.1), ROOF, { post: 3.2, open: true }); if (detail) figures(offsetLine(nw, 0.1), ROOF + 1.1, { post: 3.2, every: 3, seq: 'svs' })
    // the low hall north of it
    const at: XY[] = [[-63.6, 63.95], [-85.4, 64.0], [-85.82, 49.37]]
    for (let i = 0; i < 2; i++) { const F = face(at[i], at[i + 1]), n = i ? 3 : 5; for (let k = 0; k < n; k++) bay(W, F, (F.L * k) / n, (F.L * (k + 1)) / n, { w: 1.7, sill: i ? 11.0 : 7.6, spr: i ? 11.1 : 9.8, h0: BOT, h1: 12.5, kind: i ? 'blind' : 'win', rich: 0 }) }
    cornice(at, 12.5, ROOF + 0.045, 0.4, { p: W, deep: 0, par: true }); balus(offsetLine(at, 0.1), ROOF, { par: true, post: 4 })
    cap(S, [[-63, 49.8], at[2], at[1], at[0], [-63.3, 63.3]].reverse() as XY[], ROOF)

    // --- west of the Salon: the rampart deck, its stair and the small stone house over the moat
    cap(S, [[-85.4, -57.2], [-63, -58.5], [-63, -39.1], [-85.6, -38.8]], ROOF)
    const wl = face([-78.6, -57.6], [-63, -58.5]); poly(W, [wl.P(0, BOT), wl.P(wl.L, BOT), wl.P(wl.L, ROOF), wl.P(0, ROOF)], wl.N); if (detail) balus([[-78.6, -57.4], [-63.2, -58.3]], ROOF, {})
    { const F = face([-85.6, -38.8], [-85.4, -57.2]); poly(W, [F.P(0, BOT), F.P(F.L, BOT), F.P(F.L, ROOF), F.P(0, ROOF)], F.N) }
    const h0: XY[] = [[-86, -63.6], [-78.6, -63.9], [-78.6, -57.0], [-85.4, -57.0]]
    for (let i = 0; i < 4; i++) {
      const F = face(h0[i], h0[(i + 1) % 4]), sh = (s: number, a: number, b: number): XY[] => [[s - 0.5, a], [s + 0.5, a], [s + 0.5, b], [s - 0.5, b]]
      poly(W, [F.P(0, BOT), F.P(F.L, BOT), F.P(F.L, 12.6), F.P(0, 12.6)], F.N)
      if (detail && i !== 2) for (const k of [1, 3, 5]) for (const [a, b] of [[7.6, 8.9], [10.4, 11.7]]) fpoly(GL, F, sh((F.L * k) / 6, a, b), 0.07)
    }
    cornice(h0, 12.6, ROOF + 0.06, 0.4, { closed: true, p: W, deep: 0.1, par: true }); cap(S, h0, ROOF + 0.06); balus(offsetLine(h0, 0.05, true), ROOF, { par: true, closed: true, post: 3.5 })
    const ns = detail ? 7 : 4 // the flight up to the deck, and the gallery beside it
    for (let k = 0; k < ns; k++) { const a = -78.4 + (12.2 * k) / ns; box(W, a, a + 12.2 / ns, -61.8, -57.6, BOT, 9.9 + ((k + 0.5) * 3.2) / ns, k ? 'kb' : 'kb') }
  }

  fine(4)
  Q.forEach((q: Quad) => { gallery(q); mark('gallery ' + q.name); pavilion(q); mark('pavilion ' + q.name); terrace(q); mark('terrace ' + q.name) })
  longGallery(-1); longGallery(1); moatWall(); mark('long galleries')
  fine(6)
  kronentor(); mark('kronentor')
  oval([-101.6, -6.2], -1, 'wall'); mark('wallpavillon')
  oval([104.4, -8.35], 1, 'clock'); mark('glockenspiel')
  fine(4)
  semper(); mark('semper')
  blocks(); mark('blocks')
  if (process.env.TALLY) console.log(tally)
  return { S, W, P, D, GL, G }
}

if (import.meta.main) {
  const sm = (a: number, b: number, v: number) => { const t = Math.max(0, Math.min(1, (v - a) / (b - a))); return t * t * (3 - 2 * t) }
  // Night photos: the moat front with the Kronentor and the pavilion ends over it, and the Theaterplatz front
  const flood = (p: V3, n: V3) => {
    const [x, y, z] = p, side = n[2] > 0.75 ? 0.15 : 1
    if (Math.abs(x - 0.4) < 6.8 && y < -63 && z > 4) return (z > 24 ? 0.75 : 0.85) * side
    if (y < -65.5 && n[1] < -0.25 && z > 0.5) return (z < 7 ? 0.35 : 0.8) * side
    if (y < -36 && Math.abs(x) > 51 && Math.abs(x) < 66 && z > 13.5 && y < -64) return 0.7 * side
    if (y > 79 && n[1] > 0.2 && z > 5) return 0.8 * side
    if (Math.hypot(x, y - 68.4) < 8.5 && z > 30) return 0.4 * sm(-0.3, 0.6, n[1]) * side
    return 0
  }
  for (const detail of [false, true]) {
    const { S, W, P, D, GL, G } = buildZwinger(detail)
    writeModel(`models/dresden-zwinger${detail ? '.detail' : ''}.glb`, 'dresden-zwinger', [
      { part: S, material: { ...finish('zwinger-sandstone', 0xd8c4a0), floodlight: flood } },
      { part: W, material: { ...finish('zwinger-sandstone-old', 0xa08c70), floodlight: flood } },
      { part: P, material: finish('patina', 0x9cbaa6) },
      { part: D, material: { ...finish('roof-dark', 0x56625f), floodlight: flood } },
      { part: GL, material: finish('window', 0x577380, 0.35) },
      { part: G, material: { ...finish('gold', 0xd9ae4a, 0.5), floodlight: flood } },
    ])
  }
}
