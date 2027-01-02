/**
 * Romanushaus, Katharinenstrasse 23 / Bruehl, Leipzig, OSM relation/1431918, Wikidata Q2164978. Town palace of 1701-1704 by the council
 * master mason Johann Gregor Fuchs for the mayor Franz Conrad Romanus (https://de.wikipedia.org/wiki/Romanushaus). The belvedere was taken
 * down in 1874 and rebuilt 1996-1998; the front was renewed in 1906/07 and 1966-1969.
 *
 * FRAME: bearing 6.06, x along the Bruehl front to the east, y to the Bruehl, z up. y = 0 is 109.2 m above sea level. The map's terrain stands
 * 0.2-0.7 m over that, so everything but the feet of the walls is raised by LIFT = 0.5. Heights below are without LIFT.
 *
 * MEASURED (GeoSN DOM1, DGM1, LoD2, DOP20, https://www.geodaten.sachsen.de, DL-DE-BY-2.0; outline OSM): eaves 18.9 m, break of the mansard 22.1,
 * ridge 24.3, belvedere roof 29, urns 30.5, east gable 25.0, north gable 24.5; plan of the belvedere, court and roofs. No published height was
 * found (Wikipedia, web search, 2027-01-01), so these rest on the surface model and the photos alone.
 * FROM PHOTOS: storeys, windows, portals, statues, gables, oriel, dormers, colours.
 *
 * PHOTOS (Wikimedia Commons)
 *  Romanushaus Ostseite Leipzig.jpg and Romanushaus Leipzig.jpg, Appaloosa, CC BY-SA 3.0 (east front; corner)
 *  Leipzig Romanushaus Nordseite.jpg, Jungpionier, CC BY-SA 3.0 (north front, belvedere)
 *  Romanushaus in Leipzig (1).jpg and (4).jpg, Krzysztof Golik, CC BY-SA 4.0 (corner, colours; cartouche over the east portal)
 *  Romanushaus in Leipzig.JPG, H.-P.Haack, public domain (old engraving of the north front)
 *  Leipzig - Bruehl - 18Romanushaus 03 ies.jpg, Leipzig - Bruehl + 18Romanushaus + Hoefe am Bruehl 01 ies.jpg and
 *  Leipzig - Katharinenstrasse - 21 + Bruehl + 18Romanushaus 01 ies.jpg, Frank Vincentz, CC BY-SA 3.0 (north portal figures; corner figure; east front)
 *  Innenhof Romanushaus - panoramio.jpg, Appaloosa_LE, CC BY-SA 3.0 (court)
 *
 * ESTIMATED: depth of the oriel and portals, windows of the court, slopes of the roofs over the court wings. INVENTED, no photo: the south side of
 * the belvedere (no eye dormers there), the upper party walls to the west and south (plain). Skylights after the orthophoto.
 * SIMPLIFIED: carved foliage and trophies are chains and scrolls, figures have their pose but no folds; the corner figure (Hermes, by some given to
 * Balthasar Permoser, which is not certain) is one plain standing figure. LEFT OUT: shop signs, downpipes, lightning rods.
 */
import { Part, type V3 } from './mesh'
import { PALETTE, finish } from './palette'
import { kit, range, type Win, type XY } from './leipzig-neues-rathaus'
import { person } from './leipzig-bibliotheca-albertina'
import { limb, egg, write } from './leipzig-kroch-hochhaus'

const UP: V3 = [0, 0, 1]
/** The drawn terrain stands up to half a metre over the lowest corner: everything but the feet of the walls goes up, so that plinth and doors stay clear. */
const LIFT = 0.5
export function build(hi: boolean) {
  const gs = new Part(), gd = new Part(), gt = new Part(), go = new Part(), or = new Part(), gr = new Part(), cr = new Part(), ti = new Part(), wi = new Part(), dk = new Part()
  const K = kit(true, or, dk, ti, or, wi), { poly, face, mould, lathe } = K
  type F = ReturnType<typeof face>
  const low = kit(false, or, dk, ti, or, wi).face

  // ---------------------------------------------------------------- levels (m above the pavement)
  const G = 4.55, S1 = 5.57, H1 = 7.83, B2 = 9.1, S2 = 10.2, H2 = 12.5, B3 = 13.8, S3 = 14.85, H3 = 16, AR = 16.5, FR = 17.1, CO = 17.9, EA = 18.8, KN = 22.2, RI = 24.3

  // ---------------------------------------------------------------- plan
  const A: XY = [19.5, -7.9], B: XY = [19.04, 7.5], C: XY = [17.05, 9.45], LE = Math.hypot(B[0] - A[0], B[1] - A[1])
  const e = (s: number, d: number): XY => { const u = [(B[0] - A[0]) / LE, (B[1] - A[1]) / LE]; return [A[0] + u[0] * s + u[1] * d, A[1] + u[1] * s - u[0] * d] }
  const ce = 7.97, cn = -0.3, he = 3.3, W = -17.5
  const PATH: XY[] = [e(0, 0), e(ce - he, 0), e(ce - he, 0.2), e(ce + he, 0.2), e(ce + he, 0), B, C, [9.2, 9.45], [9.2, 9.2], [5.6, 9.2], [5.6, 9.6], [-6.2, 9.6], [-6.2, 9.2], [-9.8, 9.2], [-9.8, 9.45], [W, 9.45]]
  const seg = PATH.slice(1).map((q, i) => face(PATH[i], q)), [E1, , E2, , E3, CH, N1, , N2, , N3, , N4, , N5] = seg


  // ---------------------------------------------------------------- pieces
  /** A hanging garland: a swag of leaves between two knots, with a drop at each end. */
  const garland = (p: Part, f: F, c: number, z: number, w: number, drop: number, d: number, r = 0.09, ends = 0.3) => {
    if (!hi) return
    const n = 4, pts = range(n + 1).map((i): V3 => { const t = i / n; return f.P(c - w / 2 + w * t, z - drop * 4 * t * (1 - t), d) })
    limb(p, pts, range(n + 1).map((i) => r * (0.55 + 0.75 * Math.sin((Math.PI * i) / n))), 3)
    if (ends) for (const k of [-1, 1]) limb(p, [f.P(c + (k * w) / 2, z + 0.05, d), f.P(c + (k * w) / 2, z - ends, d)], [r * 0.9, r * 0.35], 3)
  }
  const vine = (p: Part, f: F, pts: XY[], d: number, r: number, n = 4, taper = 0.45) => limb(p, pts.map(([s, z]) => f.P(s, z, d)), pts.map((_, i) => r * (1 - (1 - taper) * (i / (pts.length - 1)))), n)
  /** A spiral scroll on the wall, `k` its hand. */
  const scroll = (p: Part, f: F, s: number, z: number, r: number, k: number, d: number, t = 0.06, a0 = 0, turns = 1.15) => vine(p, f, range(6).map((i): XY => { const a = a0 + (i / 5) * turns * 2 * Math.PI, q = r * (1 - (0.75 * i) / 5); return [s + k * q * Math.cos(a), z + q * Math.sin(a)] }), d, t)
  /** An acanthus frieze: a wave with a curl in every bow. */
  const frieze = (f: F, s0: number, s1: number, z: number, h: number, d: number) => {
    if (!hi) { return }
    const n = Math.round((s1 - s0) / 0.85), w = (s1 - s0) / n
    vine(cr, f, range(n * 4 + 1).map((i): XY => [s0 + (w * i) / 4, z + Math.sin((i * Math.PI) / 4) * h * 0.38]), d, 0.065, 3, 1)
    for (const i of range(n)) { scroll(cr, f, s0 + w * (i + 0.5), z + (i % 2 ? 1 : -1) * h * 0.1, h * 0.27, i % 2 ? 1 : -1, d, 0.07, 0.5, 0.95) }
  }
  /** A cartouche: a swelling shield in a scrolled frame, with a shell on top. */
  const cartouche = (f: F, c: number, z: number, w: number, h: number, d: number) => {
    if (!hi) { f.prism(cr, [[c, z - h * 0.5], [c + w * 0.38, z - h * 0.25], [c + w * 0.46, z + h * 0.34], [c + w * 0.2, z + h * 0.42], [c, z + h * 0.62], [c - w * 0.2, z + h * 0.42], [c - w * 0.46, z + h * 0.34], [c - w * 0.38, z - h * 0.25]], 0, d + 0.06, false, [c, z]); return }
    const q = f.P(c, z, d), a: V3 = [Math.abs(f.u[0]) * w * 0.3 + Math.abs(f.n[0]) * 0.16, Math.abs(f.u[1]) * w * 0.3 + Math.abs(f.n[1]) * 0.16, h * 0.36]
    egg(cr, q, a, hi ? 8 : 5, hi ? 5 : 3)
    for (const k of [-1, 1]) {
      vine(cr, f, [[c + k * w * 0.22, z + h * 0.42], [c + k * w * 0.42, z + h * 0.34], [c + k * w * 0.36, z], [c + k * w * 0.3, z - h * 0.28], [c, z - h * 0.48]], d + 0.02, hi ? 0.11 : 0.16, hi ? 5 : 3, 0.8)
      if (hi) { scroll(cr, f, c + k * w * 0.4, z + h * 0.3, w * 0.13, k, d + 0.1, 0.06); scroll(cr, f, c + k * w * 0.27, z - h * 0.34, w * 0.1, -k, d + 0.1, 0.05) }
    }
    if (hi) for (const i of range(5)) { const t = ((i - 2) * 32 * Math.PI) / 180; vine(cr, f, [[c, z + h * 0.38], [c + Math.sin(t) * w * 0.26, z + h * 0.4 + Math.cos(t) * h * 0.24]], d + 0.05, 0.1, 4, 0.75) }
    else egg(cr, f.P(c, z + h * 0.5, d), [Math.abs(f.u[0]) * w * 0.24 + 0.12, Math.abs(f.u[1]) * w * 0.24 + 0.12, h * 0.13], 6, 3)
  }
  /** A frame round an opening: jambs, head and sill, standing out. */
  const surround = (p: Part, f: F, c: number, w: number, b: number, t: number, g: number, d: number, base = 0, sill = true) => {
    const l = c - w / 2, r = c + w / 2
    if (!hi) { f.block(p, l - g, r + g, b - (sill ? 0.2 : g), t + g, base, base + d + 0.02, 'lrb'); f.block(wi, l, r, b, t, base + d + 0.02, base + d + 0.09, 'lr'); return } // far away: a plate with the pane on it
    f.block(p, l - g, l, b, t + g, base, base + d, 'lrt'); f.block(p, r, r + g, b, t + g, base, base + d, 'lrt'); f.block(p, l, r, t, t + g, base, base + d, 'tb')
    if (sill) f.block(p, l - g - 0.06, r + g + 0.06, b - 0.16, b, base, base + d + 0.02)
  }
  /** Banded masonry: courses with open joints, left out where an opening is. */
  const courses = (p: Part, f: F, s0: number, s1: number, z0: number, z1: number, h: number, d0: number, d1: number, holes: [number, number, number, number][] = []) => {
    if (!hi) { let at = s0; for (const o of [...holes].sort((a, b) => a[0] - b[0])) { if (o[0] - at > 0.05) f.block(p, at, o[0], z0, z1, d0, d1); if (z1 - o[3] > 0.05) f.block(p, o[0], o[1], o[3], z1, d0, d1); at = o[1] } if (s1 - at > 0.05) f.block(p, at, s1, z0, z1, d0, d1); return }
    const n = Math.round((z1 - z0) / (h * 1.1)), H = (z1 - z0) / n
    for (const i of range(n)) { const a = z0 + H * i + 0.018, b = z0 + H * (i + 1) - 0.018, hs = holes.filter((o) => o[2] < b - 0.02 && o[3] > a + 0.02).sort((x, y) => x[0] - y[0]); let at = s0
      for (const o of hs) { if (o[0] - at > 0.05) f.block(p, at, o[0], a, b, d0, d1); at = o[1] } if (s1 - at > 0.05) f.block(p, at, s1, a, b, d0, d1) }
  }
  /** Corner pieces that turn a square opening into one with a flat arch. */
  const segHead = (p: Part, f: F, c: number, w: number, zs: number, zt: number, d0: number, d1: number) => { for (const k of [-1, 1]) f.prism(p, [[c + (k * w) / 2, zt], ...range(hi ? 8 : 4).map((i): XY => { const t = 1 - i / (hi ? 7 : 3); return [c + (k * w * t) / 2, zs + (zt - zs) * Math.sqrt(1 - t * t * 0.999)] })], d0, d1, false, [c + (k * w) / 2, zt]) }
  const win = (c: number, w: number, b: number, t: number, x: Partial<Win> = {}): Win => ({ c, w, b, t, dep: 0.26, v: 0, h: 0, ...x })
  /** The dark wooden frame of a window with its cross and thin bars, standing on the glass. */
  const sash = (f: F, o: Win, d = 0, thin = true, rim = true) => {
    if (!hi) return
    const l = o.c - o.w / 2, q = o.c + o.w / 2, a = d - (o.dep ?? 0.3), b = a + 0.12, m = o.b + (o.t - o.b) * (o.t - o.b > 1.8 ? 0.54 : 0.5)
    if (rim) f.block(dk, l, l + 0.07, o.b, o.t, a, b, 'r'); if (rim) { f.block(dk, q - 0.07, q, o.b, o.t, a, b, 'l'); f.block(dk, l, q, o.b, o.b + 0.07, a, b, 't'); f.block(dk, l, q, o.t - 0.07, o.t, a, b, 'b') }
    f.block(dk, o.c - 0.055, o.c + 0.055, o.b, o.t, a, b + 0.02, 'lr'); f.block(dk, l, q, m - 0.05, m + 0.05, a, b + 0.03, 'tb')
    if (thin && o.t - o.b > 1.8) for (const z of [(o.b + m) / 2, (o.t + m) / 2]) f.block(dk, l, q, z - 0.022, z + 0.022, a, a + 0.08, 'tb')
  }
  const col = (c: number, w = 1.15) => [win(c, w, S1, H1), win(c, w, S2, H2), win(c, w, S3, H3)]


  // ---------------------------------------------------------------- the upper storeys: wall, window panels, bands
  const fronts: [F, number[]][] = [
    [E1, [2.04, 3.92]], [E2, [he - 0.82, he + 0.82]], [E3, [0.75, 2.62]], [CH, []],
    [N1, [17.05 - 15.4, 17.05 - 12.95, 17.05 - 10.5]], [N2, [1.05, 2.72]], [N3, [5.6 - cn - 3.6, 5.6 - cn, 5.6 - cn + 3.6]], [N4, [0.9, 2.57]], [N5, [1.35, 3.8, 6.25]],
  ]
  const plain = new Set([N2, N4]), framed = (f: F, i: number, k = 0) => !hi && (i === 2 || plain.has(f) || f === N3 || ((f === N1 || f === N5) && k === 1))
  seg.forEach((f) => {
    const x = fronts.find((q) => q[0] === f)?.[1]
    if (f.w < 0.5) { f.wall(gs, 0, f.w, G - 0.2, FR); f.wall(cr, 0, f.w, FR, EA); return }
    f.grid(gs, 0, f.w, G - 0.2, FR, f === CH ? [[win(f.w / 2, 0.95, S3 - 0.25, H3)]] : (x ?? []).map((c, k) => col(c).filter((_, i) => !framed(f, i, k))).filter((q) => q.length))
    f.wall(cr, 0, f.w, FR, EA)
    if (f === CH) sash(f, win(f.w / 2, 0.95, S3 - 0.25, H3))
    for (const c of x ?? []) {
      col(c).forEach((o) => sash(f, o))
      const main = f === E2 || f === N3
      if (!main) { // panels with garlands under each window, orange plates over it
        if (hi) for (const [z0, z1] of [[G + 0.16, S1 - 0.2], [B2 + 0.16, S2 - 0.2], [B3 + 0.2, S3 - 0.24]]) if (!plain.has(f)) { f.block(or, c - 0.64, c + 0.64, z0, z1, 0, hi ? 0.07 : 0.08, 'lrtb'); garland(or, f, c, z1 - 0.12, 0.85, 0.28, 0.1, 0.085, 0.26) }
        if (!plain.has(f)) { if (hi) for (const z of [H1, H2]) f.block(or, c - 0.58, c + 0.58, z + 0.24, z + 0.52, 0, 0.07) }
        surround(or, f, c, 1.15, S3, H3, 0.17, hi ? 0.1 : 0.09)
        if (plain.has(f)) for (const [b, t] of [[S1, H1], [S2, H2]]) surround(or, f, c, 1.15, b, t, 0.17, 0.1)
      }
    }
    if (!plain.has(f) && f !== CH && f !== N3) for (const z of hi ? [S1, S2] : [S1, S2, S3]) f.block(or, f === E2 ? 0.92 : f === E3 ? 0 : 0.66, f === E2 ? f.w - 0.92 : f === E1 ? f.w : f === E3 ? f.w - 0.61 : f.w - 0.66, z - (hi ? 0.17 : 0.42), z - (hi ? 0 : 0.12), 0, 0.1, hi ? 'lrtb' : 'tb') // sill band
  })
  // bands and the main cornice, all round; they stop just short of the party walls
  const MP: XY[] = [e(0.08, 0), ...PATH.slice(1, -1), [W + 0.08, 9.45]]
  const two = (o: number, z0: number, z1: number): XY[] => (hi ? [[0, z0], [o * 0.5, z0 + (z1 - z0) * 0.35], [o, z0 + (z1 - z0) * 0.6], [o, z1], [0, z1 + 0.06]] : [[0, z0], [o, z1], [0, z1 + 0.05]])
  mould(or, MP, two(0.32, G - 0.25, G + 0.08)); mould(or, MP, two(0.2, B2 - 0.2, B2 + 0.08)); mould(or, MP, two(0.2, B3 - 0.2, B3 + 0.08))
  mould(or, MP, hi ? [[0, AR], [0.12, AR], [0.12, AR + 0.27], [0.2, AR + 0.27], [0.2, FR - 0.08], [0.28, FR], [0, FR + 0.05]] : [[0, AR], [0.2, FR], [0, FR + 0.05]])
  mould(or, MP, hi ? [[0, CO - 0.1], [0.14, CO], [0.14, CO + 0.16], [0.42, CO + 0.32], [0.42, CO + 0.44], [0.62, CO + 0.52], [0.62, CO + 0.68], [0.76, EA - 0.06], [0.76, EA], [-0.3, EA + 0.14]] : [[0, CO - 0.1], [0.74, CO + 0.5], [0.74, EA], [-0.3, EA + 0.12]])
  // cream corner strips
  const strip = (f: F, s0: number, s1: number, d = 0.18) => { if (!hi) { f.block(cr, s0, s1, G + 0.1, AR, 0, d, 'lr'); return } for (const [a, b] of [[G + 0.1, B2 - 0.2], [B2 + 0.1, B3 - 0.34], [B3 + 0.1, AR]]) courses(cr, f, s0, s1, a, b, 0.5, 0, d) }
  strip(E1, 0.16, 0.66); strip(E2, 0, 0.86); strip(E2, 2 * he - 0.86, 2 * he); strip(E3, E3.w - 0.55, E3.w)
  strip(CH, 0, 0.5); strip(CH, CH.w - 0.5, CH.w); strip(N1, 0, 0.55); strip(N1, N1.w - 0.6, N1.w); strip(N5, 0, 0.6); strip(N5, N5.w - 0.66, N5.w - 0.16)
  if (hi) { // banded grey wall of the two recesses and beside the middle of the east front
    for (const f of [N2, N4]) { const c = f === N2 ? [1.05, 2.72] : [0.9, 2.57]; for (const [a, b, s, t] of [[G + 0.1, B2 - 0.2, S1, H1], [B2 + 0.1, B3 - 0.2, S2, H2]]) courses(gr, f, 0, f.w, a, b, 0.42, 0, 0.05, c.map((x): [number, number, number, number] => [x - 0.78, x + 0.78, s - 0.2, t + 0.2])) }
  }


  // ---------------------------------------------------------------- ground floor
  const shop = (c: number, w: number, b: number, t: number, x: Partial<Win> = {}) => win(c, w, b, t, { dep: 0.45, h: 0, v: 0, ...x })
  const ground = (f: F, wins: Win[]) => {
    f.wall(or, 0, f.w, 0, G - 0.2, wins)
    for (const o of wins) if (!o.glass && hi) { const a = -0.45, l = o.c - o.w / 2, q = o.c + o.w / 2; for (const [x, y, z0, z1, e] of [[l, l + 0.08, o.b, o.t, 'r'], [q - 0.08, q, o.b, o.t, 'l'], [l, q, o.b, o.b + 0.12, 't'], [l, q, o.t - 0.62, o.t - 0.54, 'tb']] as [number, number, number, number, string][]) f.block(dk, x, y, z0, z1, a, a + 0.12, e); if (o.w > 1.5) f.block(dk, o.c - 0.04, o.c + 0.04, o.b, o.t, a, a + 0.1, 'lr') }
    const shade: [number, number, number, number][] = wins.map((o) => [o.c - o.w / 2 - 0.03, o.c + o.w / 2 + 0.03, 0, o.t + 0.07])
    const a0 = f === E1 ? 0.07 : 0, a1 = f === N5 ? f.w - 0.07 : f.w // clear of the party walls
    if (hi && f.w > 1) { let at = 0; for (const o of [...shade, [f.w, f.w, 0, 0]]) { if (o[0] - at > 0.45) f.block(ti, at + 0.18, o[0] - 0.18, 0.42, G - 0.38, 0, 0.07, 'lr'); at = o[1] } } // the shadow in the open joints
    if (hi && f.w > 1) courses(or, f, a0, a1, 0.42, G - 0.32, 0.53, 0, 0.14, wins.map((o): [number, number, number, number] => [o.c - o.w / 2 - 0.02, o.c + o.w / 2 + 0.02, o.b > 0.3 ? o.b - 0.1 : 0, o.t + 0.05]))
    if (hi) { let at = a0; for (const o of wins.filter((q) => q.b < 0.2)) { f.block(or, at, o.c - o.w / 2, 0, 0.42, 0, 0.2, 'lrt'); at = o.c + o.w / 2 } if (f.w > 1) f.block(or, at, a1, 0, 0.42, 0, 0.2, 'lrt') }
  }
  const door = (f: F, c: number, w: number, t: number, dep: number, d = 0) => { // two panelled leaves under a lunette of ironwork
    if (!hi) return
    const y = -dep + d
    f.block(wi, c - w / 2 + 0.06, c + w / 2 - 0.06, t - 0.78, t - 0.06, y, y + 0.06); for (const i of range(5)) f.block(dk, c + (i - 2) * w * 0.17 - 0.03, c + (i - 2) * w * 0.17 + 0.03, t - 0.8, t, y + 0.06, y + 0.14, 'lr')
    f.block(dk, c - w / 2, c + w / 2, t - 1.02, t - 0.8, y, y + 0.2, 'tb'); f.block(dk, c - 0.06, c + 0.06, 0, t - 1, y, y + 0.1, 'lr')
    for (const k of [-1, 1]) for (const [a, b] of [[0.25, 0.95], [1.1, t - 1.2]]) f.block(dk, c + k * w * 0.25 - w * 0.16, c + k * w * 0.25 + w * 0.16, a, b, y, y + 0.14)
  }
  seg.forEach((f) => {
    if (f === E1) ground(f, [shop(2.45, 2.3, 0.55, 3.3)])
    else if (f === E3) ground(f, [shop(2.2, 2.3, 0.55, 3.3)])
    else if (f === E2) ground(f, [win(he, 2.56, 0.1, 3.4, { dep: 0.8, glass: gd, v: 0, h: 0 })])
    else if (f === N1 || f === N5) { const x = f === N1 ? [1.65, 4.1, 6.55] : [1.35, 3.8, 6.25]; ground(f, [shop(x[0], 1.15, 0.6, 3.25), shop(x[1], 1.35, 0.1, 3.25, { glass: gd }), shop(x[2], 1.15, 0.6, 3.25)]); if (hi) { f.block(wi, x[1] - 0.5, x[1] + 0.5, 1.1, 2.3, -0.45, -0.37); f.block(wi, x[1] - 0.55, x[1] + 0.55, 2.5, 3.1, -0.45, -0.37) } }
    else if (f === N2) ground(f, [shop(1.88, 1.75, 0.55, 3.25)])
    else if (f === N4) ground(f, [shop(1.73, 1.75, 0.55, 3.25)])
    else if (f === N3) { const c = 5.6 - cn; ground(f, [shop(c - 3.75, 1.7, 0.55, 3.25), win(c, 2.3, 0.1, 3.4, { dep: 0.8, glass: gd, v: 0, h: 0 }), shop(c + 3.75, 1.7, 0.55, 3.25)]) }
    else if (f !== CH) ground(f, [])
  })
  segHead(or, E1, 2.45, 2.3, 2.85, 3.32, -0.44, 0.02); segHead(or, E3, 2.2, 2.3, 2.85, 3.32, -0.44, 0.02); segHead(or, E2, he, 2.56, 2.9, 3.42, -0.79, 0.02); segHead(or, N3, 5.6 - cn, 2.3, 2.9, 3.42, -0.79, 0.02)
  door(E2, he, 2.56, 3.4, 0.8); door(N3, 5.6 - cn, 2.3, 3.4, 0.8)
  if (hi) for (const [f, c, w] of [[E1, 2.45, 2.3], [E3, 2.2, 2.3], [E2, he, 2.56], [N3, 5.6 - cn, 2.3]] as [F, number, number][]) for (const k of [-1, 0, 1]) f.prism(or, [[c + k * 0.62 - 0.19, 3.34 - Math.abs(k) * 0.05], [c + k * 0.62 + 0.19, 3.34 - Math.abs(k) * 0.05], [c + k * 0.8 + 0.27, G - 0.3], [c + k * 0.8 - 0.27, G - 0.3]], 0, 0.2, false) // wedge stones

  // two bracket lanterns on the Bruehl front
  if (hi) for (const [f, s] of [[N2, 0.42], [N4, N4.w - 0.42]] as [F, number][]) { limb(dk, [f.P(s, 3.0, 0.05), f.P(s, 2.75, 0.3), f.P(s, 2.95, 0.5)], [0.035, 0.03, 0.03], 4); const q = f.P(s, 0, 0.5); lathe(gr, q[0], q[1], [[0.07, 2.98], [0.15, 3.38]], 4); lathe(dk, q[0], q[1], [[0.02, 2.9], [0.09, 2.98], [0.07, 2.99]], 4); lathe(dk, q[0], q[1], [[0.15, 3.37], [0.19, 3.38], [0.07, 3.56], [0.02, 3.72]], 4) }

  // portals: a pair of stepped piers, garlands hanging down them, the coat of arms over the door
  const portal = (f: F, c: number, hw: number, out: number) => {
    for (const k of [-1, 1]) {
      const a = Math.min(c + k * hw, c + k * (hw + 0.95)), m = Math.min(c + k * (hw + 0.95), c + k * (hw + 1.75))
      for (const [s, w, d] of [[a, 0.95, out], [m, 0.8, out * 0.62]]) { f.block(or, s, s + w, 0, G - 0.2, 0, d, 'lrt'); if (hi) { f.block(ti, s + 0.1, s + w - 0.1, 0.42, G - 0.5, d, d + 0.07, 'lr'); courses(or, f, s, s + w, 0.42, G - 0.45, 0.53, d, d + 0.14) }; if (hi) f.block(or, s - 0.04, s + w + 0.04, 0, 0.42, 0, d + 0.2, 'lrt') }
      const g = c + k * (hw + 1.35), d = out * 0.62 + 0.1
      if (hi) { for (const i of range(6)) egg(cr, f.P(g + (i % 2 ? 0.05 : -0.05), 3.75 - i * 0.44, d), [0.13, 0.13, 0.27], 5, 4) } else f.block(cr, g - 0.13, g + 0.13, 1.4, 3.95, d - 0.1, d + 0.08)
    }
    cartouche(f, c, 3.62, 1.2, 1.15, 0.3)
    if (hi) for (const k of [-1, 1]) { vine(cr, f, [[c + k * 0.4, 3.95], [c + k * 0.85, 3.6], [c + k * 1.15, 3.45]], 0.16, 0.08); for (const [x, z] of [[0.75, 3.85], [1.05, 3.72], [1.2, 3.35]]) egg(cr, f.P(c + k * x, z, 0.14), [0.13, 0.13, 0.11], 5, 3) }
  }
  portal(E2, he, 1.42, 0.62); portal(N3, 5.6 - cn, 1.3, 0.6)


  /** A level floor or ceiling between a line of points and the wall behind it. */
  const slab = (f: F, pl: XY[], z: number, up: number) => pl.slice(1).forEach((q, i) => { const a = pl[i], s = (v: XY) => (v[0] - f.a[0]) * f.u[0] + (v[1] - f.a[1]) * f.u[1]; poly(or, [[...a, z], [...q, z], f.P(s(q), z), f.P(s(a), z)], [0, 0, up]) })
  // ---------------------------------------------------------------- east front: balcony, framed windows, broken pediment
  {
    const f = E2, c = he, at = (s: number, d: number): XY => { const q = f.P(c + s, 0, d); return [q[0], q[1]] }
    const pl: XY[] = [at(-3.4, 0), at(-3.35, 0.5), at(-2.2, 0.98), at(-1.65, 0.82), at(1.65, 0.82), at(2.2, 0.98), at(3.35, 0.5), at(3.4, 0)]
    mould(or, pl, [[0, G - 0.32], [0.08, G - 0.2], [0.22, G - 0.02], [0.22, G + 0.1], [0, G + 0.12]], false, false)
    slab(f, pl, G + 0.12, 1); slab(f, pl, G - 0.32, -1)
    pl.slice(1).forEach((q, i) => {
      const b = face(pl[i], q), T = S1 + 0.05
      if (!hi) { b.block(or, 0, b.w, G + 0.1, T, -0.2, 0.04, 'tk'); return }
      if (i === 0 || i === 6 || b.w < 0.9) { b.block(i === 1 || i === 5 || i === 0 || i === 6 ? or : or, 0, b.w, G + 0.1, T - 0.14, -0.16, 0, 'lrtk') }
      else if (i === 3 && hi) { b.block(or, 0, b.w, G + 0.1, G + 0.24, -0.16, 0, 'tk'); const n = 8; for (const k of range(n + 1)) b.block(cr, (b.w * k) / n - 0.07, (b.w * k) / n + 0.07, G + 0.24, T - 0.14, -0.13, -0.01, 'lrk'); for (const k of range(n)) for (const z of [G + 0.24, T - 0.26]) b.block(cr, (b.w * k) / n + 0.07, (b.w * (k + 1)) / n - 0.07, z, z + 0.12, -0.13, -0.02, 'tbk') }
      else b.block(or, 0, b.w, G + 0.1, T - 0.14, -0.16, 0, 'lrtk')
      b.block(or, -0.03, b.w + 0.03, T - 0.14, T, -0.22, 0.08, 'lrtbk')
      if (hi && (i === 1 || i === 5)) { b.block(cr, b.w * 0.14, b.w * 0.5, G + 0.3, T - 0.24, 0, 0.05); egg(cr, b.P(b.w * 0.77, G + 0.56, 0.02), [0.17, 0.17, 0.25], 6, 4) }
    })
    for (const [b, t] of [[S1, H1], [S2, H2]]) { // pairs of windows in one frame
      for (const k of [-1, 1]) f.block(or, c + k * 1.72 - (k > 0 ? 0.32 : 0), c + k * 1.72 + (k > 0 ? 0 : 0.32), b - 0.1, t + 0.55, 0, 0.16, 'lrt')
      f.block(or, c - 0.24, c + 0.24, b, t, 0, 0.16, 'lr'); f.block(or, c - 1.4, c + 1.4, t, t + 0.55, 0, 0.16, 'tb')
    }
    f.block(or, c - 2, c + 2, H1 + 0.62, H1 + 0.92, 0, 0.5); f.block(or, c - 1.85, c + 1.85, H1 + 0.5, H1 + 0.62, 0, 0.3)
    f.block(or, c - 2.05, c + 2.05, H2 + 0.5, H2 + 0.78, 0, 0.5); f.block(or, c - 1.9, c + 1.9, B2 + 0.1, S2 - 0.1, 0, 0.14); f.block(or, c - 2, c + 2, S2 - 0.14, S2, 0, 0.3)
    if (hi) {
      for (const k of [-1, 1]) { garland(cr, f, c + k * 0.82, H1 + 0.42, 1.2, -0.12, 0.2, 0.08, 0.4); egg(cr, f.P(c + k * 0.82, H1 + 0.3, 0.2), [0.13, 0.13, 0.17], 6, 4); f.block(or, c + k * 1.86 - 0.16, c + k * 1.86 + 0.16, H2 - 0.35, H2 + 0.5, 0, 0.36) }
      frieze(f, c - 1.5, c + 1.5, H2 + 0.3, 0.3, 0.18); for (const k of [-1, 1]) { for (const i of range(5)) egg(cr, f.P(c + k * (0.2 + i * 0.27), S2 - 0.56 + (i % 2) * 0.09, 0.17), [0.17, 0.17, 0.15], 6, 4) }
    } else f.block(cr, c - 1.3, c + 1.3, S2 - 0.78, S2 - 0.36, 0.13, 0.22)
    for (const k of [-1, 1]) { // the broken pediment
      const q: XY[] = [[c + k * 3.5, B3 - 0.18], [c + k * 3.5, B3 + 0.06], [c + k * 1.05, B3 + 0.98], [c + k * 1.05, B3 + 0.66]]; f.prism(or, q, 0, 0.62); if (hi) f.prism(or, [[c + k * 3.3, B3 - 0.3], [c + k * 3.3, B3 - 0.12], [c + k * 1.15, B3 + 0.7], [c + k * 1.15, B3 + 0.48]], 0, 0.42)
      // a putto on either slope, one arm on the crown
      const o = f.P(c + k * 1.5, B3 + 0.72, 0.42), M = (x: number, y: number, z: number): V3 => { const q = f.P(c + k * 1.5 + x - k * z * 0.1, 0, 0.42 + y * 0.8); return [q[0], q[1], o[2] + z] }
      person(gr, M, hi ? 1.9 : 1.8, { sit: true, arm: -k, raise: false, n: hi ? 7 : 4 })
      if (hi) for (const j of [0, 1]) limb(gr, [f.P(c + k * (1.35 + j * 0.2), B3 + 1.0, 0.7), f.P(c + k * (1.75 + j * 0.2), B3 + 0.98, 0.92), f.P(c + k * (1.9 + j * 0.22), B3 + 0.5, 0.86)], [0.13, 0.11, 0.06], 5)
    }
    f.block(gr, c - 1.9, c + 1.9, H2 + 0.78, B3 + 0.4, 0, 0.06)
    cartouche(f, c, B3 + 0.15, 1.7, 1.75, 0.4)
    if (hi) { for (const k of [-1, 1]) { for (const i of range(4)) egg(cr, f.P(c + k * (0.85 + i * 0.27), B3 - 0.3 - 0.02 * i, 0.28), [0.17, 0.17, 0.2 - i * 0.02], 6, 4); garland(cr, f, c + k * 0.95, FR - 0.35, 1.5, 0.35, 0.16, 0.1, 0.9) } egg(cr, f.P(c, FR - 0.28, 0.2), [0.2, 0.2, 0.3], 6, 4) }
    surround(or, f, c - 0.82, 1.15, S3, H3, 0.17, 0.1); surround(or, f, c + 0.82, 1.15, S3, H3, 0.17, 0.1)
    frieze(f, 0.1, 2 * he - 0.1, (FR + CO) / 2, 0.72, 0.04)
  }


  // ---------------------------------------------------------------- north front: four colossal pilasters, hooded windows, the two seated figures
  {
    const f = N3, c = 5.6 - cn
    for (const k of [-5.18, -2.22, 2.22, 5.18]) {
      const s = c + k, h = 0.62
      f.block(or, s - h - 0.14, s + h + 0.14, G + 0.1, S1 - 0.12, 0, 0.36, 'lrt'); if (hi) f.block(or, s - h - 0.07, s + h + 0.07, S1 - 0.12, S1 + 0.12, 0, 0.3)
      f.block(cr, s - h, s + h, S1 + 0.12, 15.75, 0, 0.24, 'lr')
      f.block(or, s - h - 0.07, s + h + 0.07, 15.7, 16.2, 0, 0.32, 'lrb'); f.block(or, s - h - 0.18, s + h + 0.18, 16.2, AR + 0.02, 0, 0.4)
      if (!hi) { f.block(or, s - h - 0.3, s + h + 0.3, 15.72, 16.22, 0, 0.44, 'lrb'); continue }
      for (const j of [-1, 1]) { const q = range(hi ? 8 : 5).map((i): XY => { const a = (2 * Math.PI * i) / (hi ? 8 : 5); return [s + j * (h + 0.04) + 0.27 * Math.cos(a), 15.98 + 0.27 * Math.sin(a)] }); f.prism(or, q, 0.2, 0.46, false, [s + j * (h + 0.04), 15.98]); if (hi) egg(or, f.P(s + j * (h + 0.04), 15.98, 0.46), [0.1, 0.1, 0.1], 5, 3) }
      if (hi) garland(or, f, s, 16.05, 0.8, 0.14, 0.34, 0.07, 0)
    }
    for (const k of [-1, 0, 1]) {
      const s = c + k * 3.7; for (const [b, t, hood] of [[S1, H1, k ? 1 : 0], [S2, H2, k ? 0 : 1]] as const) {
        surround(or, f, c + k * 3.6, 1.15, b, t, k ? 0.2 : 0.36, 0.14); const m = c + k * 3.6, hw = k ? 0.95 : 1.15, z = t + (k ? 0.55 : 0.62)
        if (hi) f.block(or, m - hw + 0.18, m + hw - 0.18, t + 0.2, z, 0, 0.1, 'lr')
        if (!hood) f.prism(or, [[m - hw, z], [m + hw, z], [m + hw, z + 0.14], [m, z + 0.66], [m - hw, z + 0.14]], 0, 0.42, hi); else if (!hi) f.prism(or, [[m - hw, z], [m + hw, z], [m + hw * 0.6, z + 0.5], [m - hw * 0.6, z + 0.5]], 0, 0.42, false); else f.prism(or, [[m - hw, z], [m + hw, z], ...range(6).map((i): XY => { const a = (Math.PI * i) / 5; return [m + hw * Math.cos(a), z + 0.14 + 0.46 * Math.sin(a)] })], 0, 0.42, true, [m, z + 0.1])
        if (hi) { egg(cr, f.P(m, z + 0.16, 0.44), [0.19, 0.16, 0.25], 7, 4); for (const j of [-1, 1]) { vine(cr, f, [[m, z + 0.02], [m + j * 0.42, z - 0.16], [m + j * (hw - 0.22), z - 0.08], [m + j * (hw - 0.2), z - 0.6]], 0.2, 0.08) } }
        if (hi || b === S2) f.block(or, m - 0.72, m + 0.72, b - 0.85, b - 0.2, 0, 0.1); if (hi) { if (k) garland(or, f, m, b - 0.34, 0.9, 0.24, 0.13, 0.09, 0.24); else for (const i of range(5)) egg(cr, f.P(m + (i - 2) * 0.24, b - 0.52 + (i % 2) * 0.08, 0.13), [0.15, 0.15, 0.15], 5, 3) }
      }
      surround(or, f, c + k * 3.6, 1.15, S3, H3, 0.17, 0.1); if (hi) f.block(or, c + k * 3.6 - 0.64, c + k * 3.6 + 0.64, B3 + 0.2, S3 - 0.24, 0, 0.08); garland(k ? or : cr, f, c + k * 3.6, S3 - 0.32, 0.85, 0.28, 0.12, 0.09, 0.26); void s
    }
    frieze(f, 0.15, f.w - 0.15, (FR + CO) / 2, 0.72, 0.04)
    // ledge over the door, with a bow on either side for the seated figures
    const at = (s: number, d: number): XY => { const q = f.P(c + s, 0, d); return [q[0], q[1]] }
    const pl: XY[] = [at(-3.15, 0.2), at(-3.05, 0.55), at(-2.35, 0.95), at(-1.45, 0.85), at(-1.3, 0.5), at(1.3, 0.5), at(1.45, 0.85), at(2.35, 0.95), at(3.05, 0.55), at(3.15, 0.2)]
    mould(or, pl, [[0, G - 0.42], [0.06, G - 0.2], [0.16, G], [0.16, G + 0.12], [0, G + 0.17]], false, false); slab(f, pl, G + 0.17, 1); slab(f, pl, G - 0.42, -1)
    for (const k of [-1, 1]) { // on the left (east) Minerva with spear and shield, on the right Fame with wings
      const s = c + k * 2.05, z = G + 0.16, M = (x: number, y: number, h: number): V3 => { const q = f.P(s + x * 0.85, 0, 0.5 + y * 0.66); return [q[0], q[1], z + h * 0.85] }
      person(gr, M, 2.9, { sit: true, arm: k < 0 ? -1 : 1, raise: k < 0, n: hi ? 8 : 5, lean: -k * 0.12 })
      if (!hi) continue
      egg(gr, M(k * 0.55, 0.25, 0.22), [0.5, 0.34, 0.3], 7, 4); for (const j of [0, 1]) limb(gr, [M(-0.18 + j * 0.34, 0.5, 0.95), M(-0.2 + j * 0.42, 0.88, 0.85), M(-0.16 + j * 0.34, 0.8, 0.08)], [0.19, 0.16, 0.1], 5)
      if (k < 0) { limb(cr, [M(-0.72, 0.2, 1.3), M(-1.02, 0.2, 3.6)], [0.035, 0.035], 4); limb(cr, [M(-1.0, 0.2, 3.5), M(-1.06, 0.2, 3.95)], [0.09, 0.01], 4); egg(gr, M(0.72, 0.5, 0.62), [0.36, 0.17, 0.52], 8, 5); egg(gr, M(0.0, 0, 2.2), [0.2, 0.24, 0.2], 7, 4) }
      else { for (const j of [-1, 1]) { const w: V3[] = [M(j * 0.2, -0.1, 1.45), M(j * 0.62, -0.14, 1.98), M(j * 0.92, -0.14, 1.7), M(j * 0.98, -0.14, 0.55), M(j * 0.5, -0.1, 0.8)]; const bk = w.map((v): V3 => [v[0], v[1] - 0.12, v[2]]); poly(gr, w, [0, 1, 0]); poly(gr, bk, [0, -1, 0]); w.forEach((v, i) => { const u = w[(i + 1) % 5]; poly(gr, [v, u, bk[(i + 1) % 5], bk[i]], [(v[0] + u[0]) / 2 - M(j * 0.65, 0, 0)[0], 0, (v[2] + u[2]) / 2 - z - 1.45]) }) } }
    }
  }
  // hooded middle windows of the two outer blocks
  for (const f of [N1, N5]) { const m = f === N1 ? 4.1 : 3.8; for (const [b, t] of [[S1, H1], [S2, H2]]) { surround(or, f, m, 1.15, b, t, 0.26, 0.15); f.block(or, m - 0.95, m + 0.95, t + 0.62, t + 0.84, 0, 0.5); f.block(or, m - 0.8, m + 0.8, t + 0.26, t + 0.62, 0, 0.2, 'lrb'); if (hi) { for (const j of [-1, 1]) { f.block(cr, m + j * 0.79 - 0.11, m + j * 0.79 + 0.11, t - 0.2, t + 0.6, 0.1, 0.34); egg(cr, f.P(m + j * 0.79, t - 0.25, 0.24), [0.1, 0.1, 0.14], 5, 3) } frieze(f, m - 0.62, m + 0.62, t + 0.44, 0.28, 0.2) } } }


  // ---------------------------------------------------------------- the corner: niche with Hermes, oriel, balcony
  {
    const f = CH, c = f.w / 2, hw = 1.25, D = 1.08, P = (s: number, d: number): XY => { const q = f.P(c + s, 0, d); return [q[0], q[1]] }
    f.wall(or, 0, f.w, 0, G - 0.2, [{ c, w: 1.12, b: 0.5, t: 2.95, arch: true, dep: 0.6, glass: or }])
    f.block(or, c - 0.75, c + 0.75, 0, 0.5, 0, 0.36)
    for (const k of [-1, 1]) { const q = P(k * 1.0, 0.16); lathe(or, q[0], q[1], hi ? [[0.36, 0], [0.36, 0.4], [0.29, 0.5], ...range(6).flatMap((i): XY[] => [[0.25, 0.52 + i * 0.44], [0.29, 0.56 + i * 0.44], [0.29, 0.92 + i * 0.44], [0.25, 0.94 + i * 0.44]]), [0.27, 3.2], [0.36, 3.35], [0.36, 3.5]] : [[0.32, 0], [0.29, 0.5], [0.29, 3.3], [0.36, 3.5]], hi ? 10 : 5) }
    if (hi) { for (const i of range(7)) { const a = (Math.PI * (i + 0.5)) / 7; limb(or, [f.P(c, 2.42, -0.5), f.P(c + 0.5 * Math.cos(a), 2.4 + 0.5 * Math.sin(a), -0.1)], [0.04, 0.1], 4) } courses(or, f, 0, 0.28, 0.42, 3.4, 0.47, 0, 0.06); courses(or, f, f.w - 0.28, f.w, 0.42, 3.4, 0.47, 0, 0.06) }
    // Hermes: one leg forward, hand to the chin, the cloak on a stump
    const M = (x: number, y: number, z: number): V3 => f.P(c + x, 0.5 + z, -0.08 + y)
    if (!hi) { limb(gr, [M(0.1, 0, 0), M(0.1, 0, 0.95)], [0.1, 0.15], 4); limb(gr, [M(-0.16, 0.1, 0), M(-0.05, 0, 0.95)], [0.1, 0.15], 4); limb(gr, [M(0, 0, 0.85), M(0, 0, 1.45), M(0, 0, 1.58)], [0.18, 0.26, 0.08], 5); egg(gr, M(-0.02, 0.03, 1.75), [0.15, 0.15, 0.17], 5, 3); limb(gr, [M(0.24, 0, 1.45), M(0.36, 0, 0.8), M(0.34, -0.1, 0)], [0.08, 0.09, 0.16], 4) } else {
    limb(gr, [M(0.12, 0, 0.05), M(0.13, 0.03, 0.5), M(0.1, 0, 0.98)], [0.075, 0.1, 0.15], hi ? 7 : 5); limb(gr, [M(-0.2, 0.12, 0.05), M(-0.16, 0.16, 0.5), M(-0.06, 0.02, 0.95)], [0.07, 0.1, 0.14], hi ? 7 : 5)
    limb(gr, [M(0.02, 0, 0.9), M(0.03, 0, 1.15), M(-0.02, 0, 1.42), M(-0.03, 0, 1.56)], [0.19, 0.17, 0.23, 0.1], hi ? 8 : 6); egg(gr, M(-0.03, 0.05, 1.72), [0.115, 0.115, 0.15], 7, 5); egg(gr, M(-0.03, 0.05, 1.82), [0.19, 0.19, 0.06], 8, 4)
    limb(gr, [M(-0.22, 0, 1.46), M(-0.34, 0.16, 1.2), M(-0.1, 0.24, 1.56)], [0.075, 0.07, 0.05], 5); limb(gr, [M(0.2, 0, 1.46), M(0.34, 0.02, 1.15), M(0.3, 0.1, 0.85)], [0.075, 0.07, 0.05], 5); limb(gr, [M(0.34, -0.1, 0), M(0.34, -0.06, 0.6), M(0.3, 0.02, 0.95)], [0.18, 0.14, 0.05], 5); f.block(gr, c - 0.45, c + 0.5, 0.5, 0.58, -0.45, 0.24, 'lrt') }
    // the cove that carries the oriel
    const ba: XY[] = [P(-hw, 0), P(-hw, D), P(hw, D), P(hw, 0)], bay = [0, 1, 2].map((i) => face(ba[i], ba[i + 1]))
    const cove = (t: number): XY[] => { const g = Math.sin((t * Math.PI) / 2) ** 1.4; return [P(-hw, -0.02), P(-hw, 0.35 + (D - 0.35) * g), P(hw, 0.35 + (D - 0.35) * g), P(hw, -0.02)] }
    f.block(or, c - hw - 0.1, c + hw + 0.1, 3.42, 3.62, 0, 0.5)
    const nc = hi ? 4 : 2; for (const i of range(nc)) { const a = cove(i / nc), b = cove((i + 1) / nc), z0 = 3.6 + (0.72 * i) / nc, z1 = 3.6 + (0.72 * (i + 1)) / nc; for (const j of [0, 1, 2]) { const m = face(a[j], a[j + 1]).n; poly(or, [[...a[j], z0], [...a[j + 1], z0], [...b[j + 1], z1], [...b[j], z1]], [m[0], m[1], -0.5]) } }
    const ring = (o: number, z0: number, z1: number) => { mould(or, ba, two(o, z0, z1), false, false); poly(or, ba.map(([x, y]): V3 => [x, y, z1 + 0.05]), UP) }
    const glass = new Part()
    for (const [z0, b, t, zt] of [[G - 0.2, S1, H1 + 0.1, B2], [B2, S2, H2 + 0.1, B3]]) {
      bay.forEach((g, i) => {
        const mid = i === 1, m = g.w / 2, w = mid ? 1.5 : 0.56
        g.wall(or, 0, g.w, z0, zt, [win(m, w, b, t, { dep: 0.16, })]); sash(g, win(m, w, b, t, { dep: 0.16 }))
        for (const k of mid ? [0, 1] : []) { const s0 = k ? g.w - 0.44 : 0.02; g.block(or, s0, s0 + 0.42, b - 0.85, t + 0.3, 0, 0.1, 'lrt'); if (hi) g.block(or, s0 - 0.06, s0 + 0.48, t + 0.3, t + 0.55, 0, 0.2); if (hi) for (const j of [0, 1]) egg(or, g.P(s0 + 0.02 + j * 0.38, t + 0.38, 0.2), [0.1, 0.1, 0.1], 5, 3) }
        if (hi) g.block(gr, m - w / 2, m + w / 2, t + 0.02, t + 0.34, 0, 0.06); if (mid) { if (hi) { garland(cr, g, m, t + 0.3, w * 0.9, 0.12, 0.1, 0.08, 0.2); garland(cr, g, m, b - 0.25, w * 0.85, 0.38, 0.06, 0.15, 0.35); egg(cr, g.P(m, b - 0.42, 0.08), [0.2, 0.2, 0.2], 6, 4); frieze(g, 0.4, g.w - 0.4, t + 0.72, 0.28, 0.08) } else g.block(cr, m - w / 2, m + w / 2, b - 0.72, b - 0.22, 0, 0.1) } else if (hi) garland(cr, g, m, b - 0.25, w * 0.9, 0.3, 0.05, 0.1, 0.25)
      })
      ring(0.3, zt - 0.3, zt + 0.02)
    }
    ring(0.24, G - 0.26, G + 0.06); void glass
    bay.forEach((g) => { // the balustrade on top
      const T = B3 + 0.98; g.block(or, 0, g.w, B3 + 0.05, B3 + 0.24, -0.2, 0.06, 'lrtbk'); g.block(or, -0.02, g.w + 0.02, T - 0.16, T, -0.22, 0.08, 'lrtbk')
      for (const s of [0, g.w - 0.4]) if (hi && g === bay[1]) g.block(or, s, s + 0.4, B3 + 0.24, T - 0.16, -0.2, 0.04, 'lrk')
      if (hi) { const a = g === bay[1] ? 0.4 : 0.1, b = g.w - a - (g === bay[1] ? 0 : 0.1), n = g === bay[1] ? 6 : 3; for (const i of range(n)) { const q = g.P(a + ((b - a) * (i + 0.5)) / n, 0, -0.08); lathe(or, q[0], q[1], [[0.06, B3 + 0.22], [0.1, B3 + 0.38], [0.05, B3 + 0.62], [0.08, T - 0.15]], 5) } } else g.block(or, 0.1, g.w - 0.1, B3 + 0.24, T - 0.16, -0.16, 0, 'lrk')
    })
    surround(or, f, c, 0.95, S3 - 0.25, H3, 0.2, 0.12, 0, false); f.block(or, c - 0.85, c + 0.85, H3 + 0.34, H3 + 0.5, 0, 0.3)
  }


  // ---------------------------------------------------------------- gables
  /** Scroll from the gable's edge down to the cornice, `e` its side, with a garland on its curve. */
  const wing = (f: F, s0: number, e: number, w: number, z0: number, h: number, d0: number, d1: number) => {
    const n = hi ? 6 : 3, cv = range(n + 1).map((i): XY => { const t = (i / n) * (Math.PI / 2); return [s0 + e * w * (1 - Math.cos(t) * 1) * 1, z0 + h * (1 - Math.sin(t)) + 0.55] })
    f.prism(gr, [[s0, z0], [s0 + e * w, z0], ...[...cv].reverse()], d0, d1, hi, [s0, z0]) // the corner sees the whole hollow curve
    if (hi) { cv.slice(0, -1).forEach(([s, z], i) => { const q = cv[i + 1]; for (const t of [0.3, 0.8]) egg(cr, f.P(s + (q[0] - s) * t + e * 0.03, z + (q[1] - z) * t + 0.03, d1), [0.13, 0.13, 0.15], 5, 3) }) }
    if (!hi) return
    const r = [s0 + e * (w - 0.12), z0 + 0.72] as const, m = hi ? 8 : 6; f.prism(cr, range(m).map((i): XY => { const a = (2 * Math.PI * i) / m; return [r[0] + 0.34 * Math.cos(a), r[1] + 0.34 * Math.sin(a)] }), hi ? d0 + 0.2 : d1, d1 + 0.1, hi, hi ? [r[0], r[1]] : undefined); if (hi) egg(cr, f.P(r[0], r[1], d1 + 0.1), [0.16, 0.16, 0.16], 6, 4)
  }
  const back = (f: F, s0: number, s1: number, z0: number, z1: number, d0: number, d1: number, p = gr) => { for (const [s, e] of [[s0, -1], [s1, 1]]) poly(p, [f.P(s, z0, d0), f.P(s, z0, d1), f.P(s, z1, d1), f.P(s, z1, d0)], [f.u[0] * e, f.u[1] * e, 0]); poly(p, [f.P(s0, z0, d0), f.P(s1, z0, d0), f.P(s1, z1, d0), f.P(s0, z1, d0)], [-f.n[0], -f.n[1], 0]) }
  { // east: a storey with two kidney windows under a broad round pediment
    const f = E2, c = he, h = 3.28, z0 = EA, z1 = 22.45, d = 0.02, D = -2.9
    f.wall(gr, c - h, c + h, z0, z1, [-1, 1].map((k): Win => ({ c: c + k * 0.78, w: 1.0, b: z0 + 0.95, t: z0 + 2.4, oval: true, dep: 0.2 })), d); back(f, c - h, c + h, z0, z1, D, d)
    for (const k of [-1, 1]) { courses(cr, f, k < 0 ? c - h : c + h - 0.9, k < 0 ? c - h + 0.9 : c + h, z0 + 0.62, z1, 0.4, d, d + 0.14); f.block(or, k < 0 ? c - h : c + h - 0.9, k < 0 ? c - h + 0.9 : c + h, z0, z0 + 0.62, d, d + 0.16); wing(f, c + k * h, k, 2.35, z0, 2.6, D + 0.5, d - 0.06) }
    if (hi) {
      for (const k of [-1, 1]) {
        const q = (r: number, a0: number, a1: number, n: number): XY[] => range(n + 1).map((i) => { const a = ((a0 + ((a1 - a0) * i) / n) * Math.PI) / 180; return [c + k * (0.78 + r * 0.62 * Math.cos(a)), z0 + 1.68 + r * 0.86 * Math.sin(a)] })
        vine(cr, f, q(1.04, -170, 190, 14), d + 0.06, 0.15, 5, 1); vine(cr, f, q(1.3, -118, 112, 8), d + 0.05, 0.16, 5, 0.7)
        for (const [a, r, u] of [[-108, 0.24, 1], [-45, 0.2, -1], [20, 0.18, 1], [80, 0.26, -1]]) { const t = q(1.42, a, a + 1, 1)[0]; scroll(cr, f, t[0], t[1], r, k * u, d + 0.09, 0.11, a / 57, 0.8); egg(cr, f.P(t[0], t[1], d + 0.09), [0.15, 0.15, 0.15], 5, 3) }
        vine(cr, f, [[c, z0 + 0.72], [c + k * 0.5, z0 + 0.66], [c + k * 1.0, z0 + 0.7], [c + k * 1.4, z0 + 0.86]], d + 0.08, 0.15)
        for (const i of range(3)) f.block(gr, c + k * (0.55 + i * 0.75) - 0.18, c + k * (0.55 + i * 0.75) + 0.18, z1 - 0.52, z1 - 0.05, d, d + 0.06)
      }
      for (const [x, z, r] of [[0, 2.5, 0.34], [0, 2.95, 0.26], [0, 2.05, 0.24], [0, 1.6, 0.17], [0, 1.15, 0.26], [0, 0.85, 0.24]]) egg(cr, f.P(c + x, z0 + z, d + 0.1), [r, r, r * 1.3], 6, 4); for (const k of [-1, 1]) { vine(cr, f, [[c, z0 + 2.6], [c + k * 0.3, z0 + 3.0], [c + k * 0.42, z0 + 3.4]], d + 0.08, 0.15); f.block(gr, c + k * 0.95 - 0.5, c + k * 0.95 + 0.5, z0 + 0.14, z0 + 0.5, d, d + 0.07) }
    } else for (const k of [-1, 1]) { const q = range(8).map((i): XY => { const a = (2 * Math.PI * (i + 0.5)) / 8; return [c + k * 0.78 + 0.74 * Math.cos(a), z0 + 1.68 + 1.0 * Math.sin(a)] }), r = range(8).map((i): XY => { const a = (2 * Math.PI * (i + 0.5)) / 8; return [c + k * 0.78 + 0.5 * Math.cos(a), z0 + 1.68 + 0.74 * Math.sin(a)] }); q.forEach((x, i) => { const j = (i + 1) % 8; poly(cr, [f.P(...x, d + 0.14), f.P(...q[j], d + 0.14), f.P(...r[j], d + 0.14), f.P(...r[i], d + 0.14)], f.n); const m: XY = [(x[0] + q[j][0]) / 2 - c - k * 0.78, (x[1] + q[j][1]) / 2 - z0 - 1.68]; poly(cr, [f.P(...x, d), f.P(...q[j], d), f.P(...q[j], d + 0.14), f.P(...x, d + 0.14)], [f.u[0] * m[0], f.u[1] * m[0], m[1]]); }) }
    const q = (s: number, o: number): XY => { const v = f.P(c + s, 0, o); return [v[0], v[1]] }, H = h + 0.16
    poly(gs, [f.P(c - H, z1, D), f.P(c + H, z1, D), f.P(c + H, z1 + 0.56, D), f.P(c - H, z1 + 0.56, D)], [-f.n[0], -f.n[1], 0])
    mould(go, [q(-H, D), q(-H, d + 0.06), q(H, d + 0.06), q(H, D)], two(0.38, z1, z1 + 0.5))
    const n = hi ? 14 : 7, arc = (r: number, top: number): XY[] => range(n + 1).map((i) => { const a = Math.PI * (0.13 + (0.74 * i) / n), t = (Math.sin(a) - Math.sin(Math.PI * 0.13)) / (1 - Math.sin(Math.PI * 0.13)); return [c + (r * Math.cos(a)) / Math.cos(Math.PI * 0.13), z1 + 0.5 + top * t] })
    const o = arc(H + 0.34, 2.1), i0 = arc(H - 0.05, 1.72).map(([s, z]): XY => [s, z + 0.02])
    f.prism(gr, i0, D, d + 0.04, true, [c, z1 + 0.5]) // the field
    o.slice(1).forEach((b, i) => { const a = o[i], a1 = i0[i], b1 = i0[i + 1], m: V3 = [f.u[0] * (a[0] + b[0] - 2 * c) * 0.35, f.u[1] * (a[0] + b[0] - 2 * c) * 0.35, 2]; poly(go, [f.P(...a, D), f.P(...b, D), f.P(...b, d + 0.5), f.P(...a, d + 0.5)], m); poly(go, [f.P(...a, d + 0.5), f.P(...b, d + 0.5), f.P(...b1, d + 0.42), f.P(...a1, d + 0.42)], f.n); poly(go, [f.P(...a1, d), f.P(...b1, d), f.P(...b1, d + 0.42), f.P(...a1, d + 0.42)], [-m[0], -m[1], -2]); poly(go, [f.P(...a, D), f.P(...b, D), f.P(...b1, D), f.P(...a1, D)], [-f.n[0], -f.n[1], 0]) })
    for (const i of [0, n]) poly(go, [f.P(...o[i], D), f.P(...o[i], d + 0.5), f.P(...i0[i], d + 0.42), f.P(...i0[i], D)], [0, 0, -1]) // feet of the arch
    f.prism(or, [[c - 0.45, z1 + 0.6], [c + 0.45, z1 + 0.6], [c + 0.62, z1 + 2.15], [c - 0.62, z1 + 2.15]], d, d + 0.14, false)
    if (hi) { for (const i of range(7)) { const a = (Math.PI * (i + 0.5)) / 7; vine(cr, f, [[c, z1 + 0.85], [c + 0.62 * Math.cos(a), z1 + 0.85 + 0.68 * Math.sin(a)]], d + 0.2, 0.05, 4, 2.4) } egg(cr, f.P(c, z1 + 1.72, d + 0.2), [0.25, 0.25, 0.2], 6, 4); for (const k of [-1, 1]) { scroll(cr, f, c + k * 0.75, z1 + 1.15, 0.24, k, d + 0.14, 0.08); for (const i of range(6)) egg(cr, f.P(c + k * (0.95 + i * 0.25), z1 + 0.92 - i * 0.045 + (i % 2) * 0.1, d + 0.12), [0.17, 0.17, 0.19 - i * 0.012], 6, 4) } }
    else f.prism(cr, [[c - 2.3, z1 + 0.68], [c + 2.3, z1 + 0.68], [c + 0.75, z1 + 1.3], [c + 0.3, z1 + 1.85], [c - 0.3, z1 + 1.85], [c - 0.75, z1 + 1.3]], d, d + 0.24, false, [c, z1 + 0.7])
  }
  { // north: one oval window in a wreath, the coat of arms, a curved cornice
    const f = N3, c = 5.6 - cn, h = 3.15, z0 = EA, d = 0.02, D = -1.9
    const top = (x: number) => { const t = Math.abs(x) / 3.5; return 22.55 + 2.25 * (t < 0.16 ? 1 : 0.5 + 0.5 * Math.cos(Math.min(1, (t - 0.1) / 0.72) * Math.PI)) }, n = hi ? 18 : 8, xs = range(n + 1).map((i) => -3.45 + (6.9 * i) / n)
    f.wall(gr, c - h, c + h, z0, 22.4, [{ c, w: 1.3, b: z0 + 0.95, t: z0 + 2.55, oval: true, dep: 0.22 }], d); back(f, c - h, c + h, z0, 22.4, D, d)
    for (const k of [-1, 1]) { f.block(cr, c + k * (h - 0.55) - 0.55, c + k * (h - 0.55) + 0.55, z0 + 0.4, 22.35, d, d + 0.16); f.block(or, c + k * (h - 0.55) - 0.6, c + k * (h - 0.55) + 0.6, z0, z0 + 0.4, d, d + 0.2); if (hi) f.block(cr, c + k * (h - 0.3) - 0.3, c + k * (h - 0.3) + 0.3, z0 + 0.4, 22.35, d + 0.16, d + 0.26); wing(f, c + k * h, k, 2.4, z0, 2.5, D + 0.3, d - 0.06) }
    xs.slice(1).forEach((b, i) => { // field and cornice follow one line
      const a = xs[i], za = top(a), zb = top(b), sl = (zb - za) / (b - a), nrm: V3 = [-f.u[0] * sl, -f.u[1] * sl, 1]
      poly(gr, [f.P(c + a, 22.38, d + 0.01), f.P(c + b, 22.38, d + 0.01), f.P(c + b, zb - 0.1, d + 0.01), f.P(c + a, za - 0.1, d + 0.01)], f.n); poly(gr, [f.P(c + a, 22.38, D), f.P(c + b, 22.38, D), f.P(c + b, Math.max(22.4, zb - 0.3), D), f.P(c + a, Math.max(22.4, za - 0.3), D)], [-f.n[0], -f.n[1], 0])
      poly(or, [f.P(c + a, za + 0.14, D), f.P(c + b, zb + 0.14, D), f.P(c + b, zb + 0.14, d + 0.5), f.P(c + a, za + 0.14, d + 0.5)], nrm); poly(or, [f.P(c + a, za - 0.3, d + 0.4), f.P(c + b, zb - 0.3, d + 0.4), f.P(c + b, zb + 0.14, d + 0.5), f.P(c + a, za + 0.14, d + 0.5)], f.n); poly(or, [f.P(c + a, za - 0.3, D), f.P(c + b, zb - 0.3, D), f.P(c + b, zb - 0.3, d + 0.4), f.P(c + a, za - 0.3, d + 0.4)], [-nrm[0], -nrm[1], -1]); poly(or, [f.P(c + a, Math.max(22.4, za - 0.3), D), f.P(c + b, Math.max(22.4, zb - 0.3), D), f.P(c + b, zb + 0.14, D), f.P(c + a, za + 0.14, D)], [-f.n[0], -f.n[1], 0])
      for (const [x, z, e] of [[a, za, -1], [b, zb, 1]] as const) if (Math.abs(x) > 3.44) poly(or, [f.P(c + x, z - 0.3, D), f.P(c + x, z - 0.3, d + 0.4), f.P(c + x, z + 0.14, d + 0.5), f.P(c + x, z + 0.14, D)], [f.u[0] * e, f.u[1] * e, 0])
    })
    const zc = z0 + 1.75
    if (hi) { vine(cr, f, range(17).map((i): XY => { const a = (2 * Math.PI * i) / 16; return [c + 0.82 * Math.cos(a), zc + 0.98 * Math.sin(a)] }), d + 0.08, 0.17, 5, 1); for (const i of range(12)) { const a = (2 * Math.PI * (i + 0.5)) / 12, x = c + 1.02 * Math.cos(a), z = zc + 1.18 * Math.sin(a); scroll(cr, f, x, z, 0.24, i % 2 ? 1 : -1, d + 0.08, 0.11, a, 0.9); egg(cr, f.P(x, z, d + 0.08), [0.13, 0.13, 0.13], 4, 3) } for (const k of [-1, 1]) vine(cr, f, [[c + k * 0.3, zc - 1.2], [c + k * 0.9, zc - 1.1], [c + k * 1.5, zc - 1.25]], d + 0.08, 0.13) }
    else { const q = range(10).map((i): XY => { const a = (2 * Math.PI * (i + 0.5)) / 10; return [Math.cos(a), Math.sin(a)] }); q.forEach((x, i) => { const y = q[(i + 1) % 10], o = (v: XY, r: number, t: number, e: number) => f.P(c + v[0] * r, zc + v[1] * t, e); poly(cr, [o(x, 1.0, 1.2, d + 0.15), o(y, 1.0, 1.2, d + 0.15), o(y, 0.66, 0.81, d + 0.15), o(x, 0.66, 0.81, d + 0.15)], f.n); const m: V3 = [f.u[0] * (x[0] + y[0]), f.u[1] * (x[0] + y[0]), x[1] + y[1]]; poly(cr, [o(x, 1.0, 1.2, d), o(y, 1.0, 1.2, d), o(y, 1.0, 1.2, d + 0.15), o(x, 1.0, 1.2, d + 0.15)], m)}) }
    cartouche(f, c, 23.25, 1.5, 1.6, d + 0.14); if (hi) for (const k of [-1, 1]) vine(cr, f, [[c + k * 0.6, 23.3], [c + k * 1.1, 23.05], [c + k * 1.55, 22.7]], d + 0.08, 0.13)
  }


  // ---------------------------------------------------------------- roof
  const TI = 1.35 // the lower slope stands in by this much
  {
    const lo: XY[] = [A, B, C, [W, 9.45]], off = (o: number): XY[] => { const u = (p: XY, q: XY): XY => { const l = Math.hypot(q[0] - p[0], q[1] - p[1]); return [(q[1] - p[1]) / l, -(q[0] - p[0]) / l] }, L = [u(lo[0], lo[1]), u(lo[1], lo[2]), u(lo[2], lo[3])]; const j = (p: XY, m: XY, n: XY): XY => { const k = 1 + m[0] * n[0] + m[1] * n[1]; return [p[0] - (o * (m[0] + n[0])) / k, p[1] - (o * (m[1] + n[1])) / k] }; return [[lo[0][0] - o * L[0][0], lo[0][1]], j(lo[1], L[0], L[1]), j(lo[2], L[1], L[2]), [W, 9.45 - o]] }
    const lev: [number, number][] = [[-0.02, EA], [0.3, EA + 0.75], [0.62, EA + 1.75], [TI, KN]], up = hi ? lev : [lev[0], lev[1], lev[3]]
    const rings = up.map(([o, z]) => off(o).map(([x, y]): V3 => [x, y, z]))
    for (let k = 0; k + 1 < rings.length; k++) for (const i of [0, 1, 2]) { const m = face(lo[i], lo[i + 1]).n; poly(ti, [rings[k][i], rings[k][i + 1], rings[k + 1][i + 1], rings[k + 1][i]], [m[0], m[1], 0.5]) }
    const kn = off(TI), hp = off(3.75)
    mould(gr, kn, hi ? [[-0.12, KN - 0.1], [0.1, KN - 0.06], [0.16, KN + 0.12], [0.02, KN + 0.22], [-0.25, KN + 0.24]] : [[-0.1, KN - 0.1], [0.14, KN + 0.1], [-0.25, KN + 0.24]], false, true)
    if (hi) for (const i of [1, 2]) limb(ti, rings.map((r) => r[i]), rings.map(() => 0.13), 5)
    // upper slopes, the ridge of the north wing and the flat top of the east wing
    const z2 = KN + 0.2, t = (p: XY, z: number): V3 => [...p, z]
    for (const i of [0, 1, 2]) { const m = face(lo[i], lo[i + 1]).n; poly(ti, [t(kn[i], z2), t(kn[i + 1], z2), t(hp[i + 1], RI), t(hp[i], RI)], [m[0], m[1], 2]) }
    const yr = 4.6, xr = 7.2, cx0 = -13.05, cx1 = 3.1, cy0 = -7.4, cy1 = 1.95, kc = 22.2
    poly(ti, [t([W, hp[3][1]], RI), t(hp[2], RI), t([xr, yr], RI), t([W, yr], RI)], UP)
    poly(dk, [t(hp[0], RI), t(hp[1], RI), t(hp[2], RI), t([xr, yr], RI), t([xr, A[1]], RI)], UP)
    poly(ti, [t([cx0, cy1], kc), t([cx1, cy1], kc), t([xr, yr], RI), t([W, yr], RI)], [0, -1, 2]) // north wing towards the court
    poly(ti, [t([cx1, cy0], kc), t([cx1, cy1], kc), t([xr, yr], RI), t([xr, A[1]], RI), t([cx1, A[1]], kc)], [-1, 0, 2]) // east wing towards the court
    poly(ti, [t([cx0, cy1], kc), t([cx0, cy0], kc), t([W, -11.4], RI), t([W, yr], RI)], [1, 0, 2])
    poly(ti, [t([cx0, cy0], kc), t([-5, cy0], kc), t([-5, -11.4], RI), t([W, -11.4], RI)], [0, 1, 2]); poly(ti, [t([-5, cy0], kc), t([cx1, cy0], kc), t([cx1, A[1]], kc + 0.3), t([-5, A[1]], kc + 0.3)], [0, 1, 2]); poly(ti, [t([cx1, cy0], kc), t([cx1, A[1]], kc), t([cx1, A[1]], kc + 0.3)], [1, 0, 0])
    // party walls, straight down to the ground
    const party = (q: [XY, number][], a: XY, b: XY) => poly(gs, [...q.map(([p, z]) => t(p, z)), t(b, 0), t(a, 0)], face(a, b).n)
    party([[[W, 9.45], EA], ...rings.slice(1).map((r): [XY, number] => [[W, r[3][1]], r[3][2]]), [kn[3], z2], [hp[3], RI], [[W, -11.4], RI]], [W, 9.45], [W, -11.4])
    party([[[W, -11.4], RI], [[-5, -11.4], RI]], [W, -11.4], [-5, -11.4]); party([[[-5, -11.4], RI], [[-5, cy0], kc], [[-5, A[1]], kc]], [-5, -11.4], [-5, A[1]])
    party([[[-5, A[1]], kc + 0.3], [[cx1, A[1]], kc + 0.3], [[cx1, A[1]], kc], [[xr, A[1]], RI], [hp[0], RI], [kn[0], z2], ...[...rings].reverse().slice(1).map((r): [XY, number] => [[r[0][0], r[0][1]], r[0][2]])], [-5, A[1]], A)
    // court: walls, eaves and the steep slope over them
    const q: XY[] = [[-11.85, 0.7], [1.9, 0.7], [1.9, -6.2], [-11.85, -6.2]], qo: XY[] = [[cx0, cy1], [cx1, cy1], [cx1, cy0], [cx0, cy0]], ce2 = 17.6
    const wn = hi ? [5, 3, 5, 3] : [4, 3, 4, 3]
    q.forEach((a, i) => {
      const b = q[(i + 1) % 4], f = (hi ? face : low)(a, b), n = wn[i], xs = range(n).map((k) => (f.w * (k + 0.5)) / n), N = f.n
      f.wall(or, 0, f.w, 0, 4.5, xs.filter((_, k) => hi || k === 1).map((c, k) => ({ c, w: 1.45, b: k === 1 ? 0.1 : 0.5, t: 3.3, arch: hi, dep: 0.3, glass: k === 1 ? gd : wi, v: hi ? 1 : 0 })))
      if (!hi) for (const k of range(n - 1)) for (const [u, v] of [[5.55, 12.4], [14.7, 16]]) f.block(wi, (f.w * (k + 1)) / n - 0.8, (f.w * (k + 1)) / n + 0.8, u, v, 0, 0.14)
      f.grid(gr, 0, f.w, 4.5, ce2, !hi ? [] : xs.map((c) => [win(c, 1.15, 5.55, 7.9), win(c, 1.15, 10.1, 12.4), win(c, 1.15, 14.7, 16)])); xs.forEach((c) => [win(c, 1.15, 5.55, 7.9), win(c, 1.15, 10.1, 12.4), win(c, 1.15, 14.7, 16)].forEach((o) => sash(f, o, 0, false, false)))
      if (hi) f.block(or, 0, f.w, 4.35, 4.62, 0, 0.14, 'tb'); if (hi) f.block(or, 0, f.w, ce2 - 0.35, ce2, 0, 0.3, 'tb'); if (hi) { for (const c of xs) for (const [u, v] of [[5.55, 7.9], [10.1, 12.4], [14.7, 16]]) surround(or, f, c, 1.15, u, v, 0.18, 0.08); for (const k of range(n - 1)) f.block(cr, (f.w * (k + 1)) / n - 0.35, (f.w * (k + 1)) / n + 0.35, 4.62, ce2 - 0.35, 0, 0.17, 'lr') }
      poly(ti, [t(a, ce2), t(b, ce2), t(qo[(i + 1) % 4], kc), t(qo[i], kc)], [N[0], N[1], 0.4])
    })
    // roof lights and vents on the flat top, chimneys
    if (hi) for (const [x, y] of [[9.6, -1.5], [12, 3.4], [13.4, -0.6], [13.4, -4.8]]) { const r: V3[] = [[x - 1, y - 0.9, RI], [x + 1, y - 0.9, RI], [x + 1, y + 0.9, RI], [x - 1, y + 0.9, RI]], s = r.map((v): V3 => [v[0], v[1], RI + 0.32]); gr.loft([r, s]); const g = s.map((v): V3 => [x + (v[0] - x) * 0.84, y + (v[1] - y) * 0.84, RI + 0.5]); gr.loft([s, g]); poly(wi, g, UP) }
  }
  /** A dormer standing on the lower slope, its front just behind the cornice. */
  const dormer = (f: F, c: number, d: number, raised: boolean) => {
    const h = 0.88, z0 = EA + 0.55, z1 = 22.05, D = d - 2.6
    if (!hi) { f.block(or, c - h, c + h, z0 - 0.3, z1, D, d, 'lr'); f.block(wi, c - 0.43, c + 0.43, 19.95, 21.55, d, d + 0.08, 'lrt'); f.prism(or, [[c - h - 0.22, z1], [c + h + 0.22, z1], [c + h + 0.22, z1 + 0.12], [c, z1 + 0.5], [c - h - 0.22, z1 + 0.12]], D, d + 0.3, false); return }
    f.wall(or, c - h, c + h, z0, z1, [win(c, 0.86, 19.95, 21.55, { dep: 0.22 })], d); sash(f, win(c, 0.86, 19.95, 21.55, { dep: 0.22 }), d, false); for (const [s, e] of [[c - h, -1], [c + h, 1]]) poly(gr, [f.P(s, z0 - 0.5, D), f.P(s, z0 - 0.5, d), f.P(s, z1, d), f.P(s, z1, D)], [f.u[0] * e, f.u[1] * e, 0]); poly(or, [f.P(c - h, z0, d), f.P(c + h, z0, d), f.P(c + h, z0 - 0.4, d), f.P(c - h, z0 - 0.4, d)], f.n)
    f.block(or, c - h - 0.1, c + h + 0.1, z0 + 0.3, z0 + 0.48, d, d + 0.2); if (hi) for (const k of [-1, 1]) f.block(gr, c + k * (h - 0.13) - 0.13, c + k * (h - 0.13) + 0.13, z0 + 0.48, z1 - 0.05, d, d + 0.07)
    const n = hi ? 7 : 4, tp = range(n + 1).map((i): XY => { const t = (i / n) * 2 - 1; return [c + t * (h + 0.22), z1 + 0.16 + (raised ? (Math.abs(t) < 0.62 ? 0.34 * Math.cos((t * Math.PI) / 1.24) + 0.14 : 0.14 * (1 - (Math.abs(t) - 0.62) / 0.38)) : 0.42 * Math.sqrt(1 - t * t * 0.99))] })
    f.prism(or, [[c - h - 0.22, z1], [c + h + 0.22, z1], ...[...tp].reverse()], D, d + 0.3, true, [c, z1])
    if (hi && raised) { egg(cr, f.P(c, z1 + 0.28, d + 0.32), [0.2, 0.16, 0.18], 6, 4); for (const k of [-1, 1]) scroll(cr, f, c + k * (h + 0.14), z0 + 0.5, 0.2, k, d - 0.05, 0.08) }
  }
  dormer(E1, 3.05, -0.12, false); dormer(E3, 1.9, -0.12, false)
  dormer(N1, 17.05 - 12.95, -0.12, true); dormer(N2, 1.5, 0.1, true); dormer(N4, 2.1, 0.1, true); dormer(N5, 3.8, -0.12, true)


  // ---------------------------------------------------------------- belvedere
  {
    const x0 = -4.95, x1 = 4.35, y0 = 3.2, y1 = 7.85, q: XY[] = [[x0, y0], [x1, y0], [x1, y1], [x0, y1]], z0 = 22.2, z1 = 27.1, zt = 27.7
    q.forEach((a, i) => {
      const f = face(a, q[(i + 1) % 4]), n = i % 2 ? 2 : 5, xs = range(n).map((k) => 0.95 + ((f.w - 1.9) * k) / (n - 1) + (n === 2 ? (k ? -0.35 : 0.35) : 0))
      f.wall(gr, 0, f.w, z0, z1, hi ? xs.map((c) => win(c, 1.0, 25.05, 26.65, { dep: 0.2 })) : []); if (!hi) for (const c of xs) f.block(wi, c - 0.5, c + 0.5, 25.05, 26.65, 0, 0.1, 'lrt'); for (const c of xs) sash(f, win(c, 1.0, 25.05, 26.65, { dep: 0.2 }), 0, false); if (hi) for (const s of [0, f.w - 0.36]) courses(cr, f, s, s + 0.36, 25.04, 26.78, 0.34, 0, 0.1)
      if (hi) f.block(or, 0, f.w, 24.3, 24.52, 0, 0.14); f.block(or, 0, f.w, 24.84, 25.02, 0, 0.12); if (hi) f.block(or, 0, f.w, 26.8, 26.98, 0, 0.1, 'tb')
    })
    mould(or, q, hi ? [[0, z1 - 0.1], [0.14, z1 + 0.05], [0.14, z1 + 0.18], [0.42, z1 + 0.34], [0.55, z1 + 0.4], [0.55, zt], [0, zt + 0.08]] : [[0, z1 - 0.1], [0.2, z1 + 0.1], [0.55, z1 + 0.4], [0.55, zt], [0, zt + 0.08]], true)
    const r = (o: number, z: number): V3[] => [[x0 - o, y0 - o, z], [x1 + o, y0 - o, z], [x1 + o, y1 + o, z], [x0 - o, y1 + o, z]], R = [r(0.3, zt), r(-0.12, zt + 0.3), r(-0.42, zt + 0.85)]; gt.loft(R); const m = (y0 + y1) / 2, a: V3 = [x0 + 2.3, m, 29.15], b: V3 = [x1 - 2.3, m, 29.15], u = r(-0.42, zt + 0.85)
    poly(gt, [u[0], u[1], b, a], [0, -1, 2]); poly(gt, [u[2], u[3], a, b], [0, 1, 2]); poly(gt, [u[1], u[2], b], [1, 0, 2]); poly(gt, [u[3], u[0], a], [-1, 0, 2])
    for (const p of [a, b]) lathe(cr, p[0], p[1], hi ? [[0.3, 29.0], [0.12, 29.2], [0.1, 29.35], [0.27, 29.55], [0.3, 29.72], [0.2, 29.9], [0.1, 30.0], [0.17, 30.15], [0.14, 30.35], [0, 30.5]] : [[0.3, 29.0], [0.12, 29.25], [0.3, 29.65], [0.1, 30.0], [0.17, 30.2], [0, 30.5]], hi ? 8 : 5)
    // little round dormers: three to the Bruehl, one on each short side; none to the court, which no photo shows
    const eye = (f: F, c: number) => { if (!hi) { f.prism(gr, [[c - 0.48, zt + 0.1], [c + 0.48, zt + 0.1], [c + 0.4, zt + 0.78], [c, zt + 0.95], [c - 0.4, zt + 0.78]], -1.1, 0.16, false); f.block(wi, c - 0.22, c + 0.22, zt + 0.3, zt + 0.72, 0.16, 0.24, ''); return } const k = hi ? 10 : 6, g = range(k).map((i): XY => { const t = (2 * Math.PI * (i + 0.5)) / k; return [c + 0.26 * Math.cos(t), zt + 0.52 + 0.24 * Math.sin(t)] }); f.prism(gr, [[c - 0.48, zt + 0.1], [c + 0.48, zt + 0.1], [c + 0.48, zt + 0.55], ...range(3).map((i): XY => { const t = (Math.PI * (i + 1)) / 4; return [c + 0.48 * Math.cos(t), zt + 0.55 + 0.4 * Math.sin(t)] }), [c - 0.48, zt + 0.55]], -1.1, 0.16, true, [c, zt + 0.5]); f.prism(wi, g, 0.16, 0.2, false, [c, zt + 0.52]); if (hi) f.prism(or, [[c - 0.56, zt + 0.58], ...range(7).map((i): XY => { const t = Math.PI - (Math.PI * i) / 6; return [c + 0.56 * Math.cos(t), zt + 0.58 + 0.48 * Math.sin(t)] }), [c + 0.48, zt + 0.56], ...range(7).map((i): XY => { const t = (Math.PI * i) / 6; return [c + 0.47 * Math.cos(t), zt + 0.56 + 0.39 * Math.sin(t)] })], -1, 0.24, false, [c, zt + 1.0]) }
    for (const [i, xs] of [[2, [2.4, 4.65, 6.9]], [1, [2.32]], [3, [2.32]]] as [number, number[]][]) { const f = face(q[i], q[(i + 1) % 4]); for (const c of xs) eye(f, c) }
  }

  for (const p of [or, gr, gs, cr, ti, wi, dk, gd, gt, go]) for (let i = 1; i < p.pos.length; i += 3) if (p.pos[i] > 1e-3) p.pos[i] += LIFT
  return [
    { part: or, after: go, material: finish('leipzig-romanus-apricot', 0xe3aa84) }, { part: gr, after: gs, material: finish('leipzig-romanus-pale-grey', 0xdadade) }, { part: cr, material: finish('leipzig-romanus-cream', 0xf2dfbc) },
    { part: ti, after: gt, material: finish('leipzig-romanus-tile', 0x8d5145) }, { part: wi, material: { ...PALETTE.window, color: 0x4f575c } }, { part: dk, after: gd, material: finish('leipzig-romanus-dark-wood', 0x54352f) },
  ]
}
if (import.meta.main) await write('leipzig-romanushaus', 'Romanushaus', build)
