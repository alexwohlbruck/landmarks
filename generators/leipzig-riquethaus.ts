/**
 * Riquethaus, Schuhmachergaesschen 1 / Reichsstrasse, Leipzig, OSM way/35609571, Wikidata Q48201045. Trading house of Riquet & Co. (tea, cocoa,
 * chocolate), 1908-1909 by Paul Lange, a steel skeleton behind mosaic, tile and copper; today a coffee house
 * (https://de.wikipedia.org/wiki/Riquet_%26_Co.). The turret was lost in the Second World War and rebuilt in 1994/95 by Knut Bienhaus.
 *
 * FRAME: bearing 8.14, x along the long south front, y to the north, z up. y = 0 is 112.1 m above sea level, the pavement at the corner.
 *
 * MEASURED (GeoSN DOM1, DGM1, LoD2, DOP20, https://www.geodaten.sachsen.de, DL-DE-BY-2.0; outline OSM): roof 22.3 m, turret eaves 26.1, turret at least
 * 31.5 m, stair tower 22.8. A camera fitted to photo A (error 2.6 px) gives ledge 15.6, corner gable 19.0, gallery 22-22.5, eaves 25-26, tip of the
 * spire 29-30, top of the sun 31-32.5 m; the model takes 32.3. No published height was found (Wikipedia, web search, 2027-01-01).
 *
 * PHOTOS (Wikimedia Commons)
 *  A Riquethaus in Leipzig.jpg, Krzysztof Golik, CC BY-SA 4.0 (corner; heights and colours)
 *  Leipzig, das Riquethaus.jpg, Dguendel, CC BY 4.0 (west front, north wall, turret)
 *  Eingang Riquethaus Leipzig 2010.jpg, Appaloosa, CC BY-SA 3.0 (entrance, elephants, lettering)
 *  Schumachergaesschen 1 Leipzig 20180810 001.jpg, Tilman2007, CC BY-SA 4.0 (south front)
 *  Leipzig - Schuhmachergaesschen + 1Riquethaus 01 ies.jpg, - 1Riquethaus 07, 12 and 17 ies.jpg, Frank Vincentz, CC BY-SA 3.0 (front, signs, mosaic)
 *  Riquet & Co AG (Leipzig).ajb.jpg, Ajepbah, CC BY-SA 3.0; Riquethaus - Leipzig (DED5) - 2025-11-25 - 3.jpg, Chabe01, CC BY-SA 4.0
 *  20200912 Riquethaus.jpg and 20200913 Riquethaus.jpg, Flocci Nivis, CC BY 4.0
 *
 * ESTIMATED: depths of canopy, ledges and set-back storey, rear windows of the stair tower. The north and east walls are party walls.
 * SIMPLIFIED: one dark red stands for granite, woodwork, roof tiles and the gold ground of the signs, one dark green for copper and green tiles (at most six
 * materials); the picture mosaic of the gable has its main figures only. The signs read RIQUET & CO AG, KAKAO SCHOKOLADE FABRIK and TEE JAPAN CHINA as
 * far as photos show them, without "gegr. 1745"; the three eastern ones could not be read and stay blank.
 * LEFT OUT: the mural of 2015 on the east wall, the sunken field in the north wall, awnings, lettering on the glass.
 */
import { Part, type V3 } from './mesh'
import { PALETTE, finish } from './palette'
import { kit, range, type Win, type XY } from './leipzig-neues-rathaus'
import { limb, egg, write } from './leipzig-kroch-hochhaus'
import { inscription } from './leipzig-hgb'
import { Pen, strokes, type Pt } from './lettering'

const UP: V3 = [0, 0, 1], rad = (a: number) => (a * Math.PI) / 180
export function build(hi: boolean) {
  const cr = new Part(), gr = new Part(), ox = new Part(), cu = new Part(), bl = new Part(), wi = new Part(), li = new Part(), tx = new Part(), tc = new Part(), tg = new Part(), tw = new Part() // tx, tc, tg, tw: shells of the turret, parapets and the stair tower, which skip the culling
  const K = kit(true, cr, ox, ox, cu, wi), { poly, face, mould, lathe } = K
  type F = ReturnType<typeof face>
  // ---------------------------------------------------------------- levels (m above the pavement)
  const SH = 3.45, LT = 3.95, SB = 4.15, S1 = 5.2, H1 = 7.95, S2 = 8.85, H2 = 11.7, S3 = 12.6, H3 = 14.5, FZ = 15.45, LE = 15.72, RI = 22.3
  // ---------------------------------------------------------------- plan: west front, rounded corner, south front
  const NW: XY = [-17.14, 3.08], A: XY = [-15.97, -2.62], B: XY = [-13.24, -4.79], SE: XY = [14.35, -4.79], R = 2.76, O: XY = [-13.24, -4.79 + R], a0 = 191.5, a1 = 270
  const NA = hi ? 9 : 4, on = (a: number, r = R): XY => [O[0] + r * Math.cos(rad(a)), O[1] + r * Math.sin(rad(a))], ARC = range(NA + 1).map((i): XY => (i === 0 ? A : i === NA ? B : on(a0 + ((a1 - a0) * i) / NA)))
  const fw = face(NW, A), fs = face(B, SE), LINE: XY[] = [NW, ...ARC, SE]
  /** A point of the rounded corner: s metres from its middle to the reader's right, d out of the wall; runs on into the flat fronts. */
  const am = (a0 + a1) / 2, half = rad((a1 - a0) / 2) * R
  const cv = (s: number, z: number, d = 0): V3 => { if (s < -half) return fw.P(fw.w + s + half, z, d); if (s > half) return fs.P(s - half, z, d); const q = on(am + (s / R) * (180 / Math.PI), R + d); return [q[0], q[1], z] }
  const cn = (s: number): V3 => { const q = rad(am + (Math.max(-half, Math.min(half, s)) / R) * (180 / Math.PI)); return [Math.cos(q), Math.sin(q), 0] }

  // ---------------------------------------------------------------- pieces
  const surf = (f: F, c: number, w: number, b: number, t: number, d: number, m = [0.25, 0.75], tr = 0.68) => { // a window of three lights in brown wood
    const l = c - w / 2, r = c + w / 2
    poly(wi, [f.P(l, b, d), f.P(r, b, d), f.P(r, t, d), f.P(l, t, d)], f.n)
    if (!hi) { f.block(ox, l, l + 0.14, b, t, d, d + 0.1, ''); f.block(ox, r - 0.14, r, b, t, d, d + 0.1, ''); f.block(ox, l, r, t - 0.14, t, d, d + 0.1, ''); for (const q of m) f.block(ox, l + w * q - 0.12, l + w * q + 0.12, b, t, d, d + 0.14, 'lr'); return }
    const D = d + 0.14, v = (s: number, k: number) => f.block(ox, s - k, s + k, b, t, d, D, 'lr')
    f.block(ox, l, l + 0.13, b, t, d, D, 'r'); f.block(ox, r - 0.13, r, b, t, d, D, 'l'); f.block(ox, l, r, t - 0.14, t, d, D, 'b'); f.block(ox, l, r, b, b + 0.14, d, D, 't')
    for (const q of m) v(l + w * q, hi ? 0.1 : 0.12)
    if (hi && tr) for (const [x, y] of [[l, l + w * m[0]], [l + w * m[1], r]]) { const z = b + (t - b) * tr; f.block(ox, x, y, z - 0.07, z + 0.07, d, D, 'tb'); for (const k of [1, 2]) f.block(ox, x + ((y - x) * k) / 3 - 0.02, x + ((y - x) * k) / 3 + 0.02, z, t, d, d + 0.07, 'lr') }
  }
/** Letters of the mosaic signs, as high as the width allows; J, P and Q are not in the shared alphabet. */
  const sign = (f: F, s: number, z: number, t: string, room: number, d: number) => {
    const paths: Pt[][] = []; let u = 0
    for (const ch of t) {
      if (ch === ' ') { u += 0.5; continue }
      const own = new Pen(); let w = 0, q: Pt[][] = own.paths
      if (ch === 'J') { own.moveTo([0.3, 1]).lineTo([0.3, 0.25]).quadTo([0.28, -0.05], [0, 0.04], 3); w = 0.3 } else if (ch === 'P') { own.moveTo([0, 0]).lineTo([0, 1]).lineTo([0.2, 1]).arc([0.2, 0.75], -Math.PI, 3).lineTo([0, 0.5]); w = 0.45 } else if (ch === '&') { own.moveTo([0.55, 0]).lineTo([0.12, 0.72]).quadTo([0.1, 1], [0.27, 1], 3).quadTo([0.46, 0.98], [0.4, 0.74], 3).lineTo([0.06, 0.34]).quadTo([-0.04, 0], [0.24, 0], 3).quadTo([0.46, 0.02], [0.54, 0.36], 3); w = 0.55 } else { const g = inscription(ch === 'Q' ? 'O' : ch); q = g.pen.paths; w = g.w; if (ch === 'Q') q.push([[w * 0.5, 0.25], [w + 0.05, -0.14]]) }
      for (const a of q) paths.push(a.map(([x, y]): Pt => [x + u, y])); u += w + 0.2
    }
    const h = Math.min(0.37, room / (u - 0.2)); strokes(cr, paths, { width: 0.2 * h, depth: 0.07, place: (a, v, o) => f.P(s + (a - (u - 0.2) / 2) * h, z + (v - 0.5) * h, d + o) })
  }
  /** The blue band over a window, framed in cream, with its sill. */
  const band = (f: F, l: number, r: number, z0: number, z1: number) => { f.block(cr, l, r, z0, z1, -0.3, 0.06, 'tb'); f.block(bl, l + 0.1, r - 0.1, z0 + 0.2, z1 - 0.22, 0.06, 0.13, hi ? 'lrtb' : 'b'); if (hi) f.block(cr, l, r, z1 - 0.1, z1, 0.06, 0.22, 'lrtb') }
  const bay = (f: F, l: number, r: number, text: string, more = 0, sk = 0) => { // sk: where the elephant covers the start of the sign
    const c = (l + r) / 2, w = r - l
    // shop window under a strip of small lights
    f.block(cu, l, r, 0, 0.5, -0.3, 0, 't'); if (hi) for (const k of range(4)) f.block(gr, l + (w * k) / 4 + 0.1, l + (w * (k + 1)) / 4 - 0.1, 0.1, 0.38, 0, 0.06)
    surf(f, c, w, 0.5, SH, -0.3, hi ? [0.2, 0.8] : [0.5], 0)
    f.block(ox, l, r, SH, LT, -0.3, 0.05, 'tb')
    if (hi) for (const g of range(5)) for (const k of range(4)) { const s = l + (w * (g + 0.5)) / 5 + (k - 1.5) * w * 0.037; f.block(li, s - w * 0.0135, s + w * 0.0135, SH + 0.12, LT - 0.12, 0.05, 0.09) } else f.block(li, l + 0.25, r - 0.25, SH + 0.13, LT - 0.13, 0.05, 0.13, 'b')
    // mosaic sign between two cream strips
    f.block(cr, l, r, LT, S1, -0.3, 0.07, 'tb'); f.block(ox, l + 0.06, r - 0.06, LT + 0.24, S1 - 0.24, 0.07, 0.14, hi ? 'lrtb' : 'b'); if (hi && text) sign(f, c + sk / 2, (LT + S1) / 2, text, w * 0.88 - sk, 0.14); else if (text) f.block(cr, l + w * 0.12, r - w * 0.12, LT + 0.52, S1 - 0.54, 0.14, 0.2, 'b')
    for (const [b, t] of [[S1, H1], [S2, H2]]) surf(f, c, w, b, t, -0.3)
    band(f, l, r, H1, S2); band(f, l, r, H2, S3)
    // third floor: three narrow windows in cream stone, the green tiled cove above
    const ww = w * 0.235, cs = [-1, 0, 1].map((k) => c + k * w * 0.315)
    f.wall(cr, l, r, S3, H3 + 0.1, hi ? cs.map((x): Win => ({ c: x, w: ww, b: S3 + 0.02, t: H3, dep: 0.3 })) : [], 0)
    for (const x of cs) if (hi) { const d = -0.3; f.block(ox, x - ww / 2, x - ww / 2 + 0.07, S3, H3, d, d + 0.12, 'r'); f.block(ox, x + ww / 2 - 0.07, x + ww / 2, S3, H3, d, d + 0.12, 'l'); f.block(ox, x - ww / 2, x + ww / 2, H3 - 0.62, H3 - 0.52, d, d + 0.12, 'tb'); f.block(ox, x - ww / 2, x + ww / 2, H3 - 0.08, H3, d, d + 0.12, 'b'); for (const k of [-1, 1]) f.block(ox, x + k * ww * 0.17 - 0.02, x + k * ww * 0.17 + 0.02, H3 - 0.52, H3, d, d + 0.06, 'lr') } else f.block(wi, x - ww / 2, x + ww / 2, S3 + 0.05, H3, 0, 0.1, 'lr')
    const nc = hi ? 4 : 2, q = range(nc + 1).map((i): XY => { const t = (i / nc) * (Math.PI / 2); return [0.55 * (1 - Math.cos(t)), H3 + 0.1 + (FZ - H3 - 0.1) * Math.sin(t)] })
    for (let i = 0; i < nc; i++) { const [o, z] = q[i], [o1, z1] = q[i + 1]; poly(cu, [f.P(l - more, z, o), f.P(r + more, z, o), f.P(r + more, z1, o1), f.P(l - more, z1, o1)], [f.n[0], f.n[1], -0.8]) }
    if (hi) for (const k of [0.3, 0.52, 0.74]) { const t = k * (Math.PI / 2), o = 0.55 * (1 - Math.cos(t)), z = H3 + 0.1 + (FZ - H3 - 0.1) * Math.sin(t), m = Math.round(w / 0.24); for (const i of range(m)) { const a = l + (w * i) / m, b = l + (w * (i + 1)) / m; poly(cu, [f.P(a + 0.01, z + 0.09, o + 0.1), f.P((a + b) / 2, z - 0.07, o + 0.07), f.P(b - 0.01, z + 0.09, o + 0.1)], f.n); poly(cu, [f.P(a + 0.01, z + 0.09, o + 0.1), f.P((a + b) / 2, z - 0.07, o + 0.07), f.P((a + b) / 2, z - 0.05, o - 0.03)], [f.n[0] * 0.1 - f.u[0], f.n[1] * 0.1 - f.u[1], -1]); poly(cu, [f.P(b - 0.01, z + 0.09, o + 0.1), f.P((a + b) / 2, z - 0.07, o + 0.07), f.P((a + b) / 2, z - 0.05, o - 0.03)], [f.n[0] * 0.1 + f.u[0], f.n[1] * 0.1 + f.u[1], -1]) } } // scale tiles of the cove
    if (hi) for (const x of [-0.16, 0.16]) for (const [u, v] of [[-0.11, 0], [0.11, 0], [0, 0.15]]) egg(ox, f.P(c + x * w + u, H3 + 0.42 + v, 0.2 + v * 0.4), [0.1, 0.1, 0.1], 6, 3)
  }
  /** A pier: red granite, copper plate, grey granite, cream stone with a strip of mosaic and a bracket under the ledge. */
  const pier = (f: F, l: number, r: number) => {
    const c = (l + r) / 2, w = r - l
    f.block(gr, l - 0.02, r + 0.02, 0, 0.57, -0.3, 0.18, 'lrt'); f.block(ox, l, r, 0.57, SB - 0.02, -0.3, 0.1, 'lr'); f.block(cu, l, r, SB - 0.02, S1 - 0.08, -0.3, 0.16, 'lrtb'); f.block(gr, l, r, S1 - 0.08, H2, -0.3, 0.1, 'lr')
    f.block(cr, l, r, H2, FZ, -0.3, 0.12, 'lrb')
    if (hi) { for (const [x, z] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) f.block(bl, c + x * w * 0.17 - w * 0.13, c + x * w * 0.17 + w * 0.13, (SB + S1) / 2 + z * 0.2 - 0.15, (SB + S1) / 2 + z * 0.2 + 0.15, 0.16, 0.23); f.block(ox, c - w * 0.22, c + w * 0.22, H2 + 0.25, S3 - 0.2, 0.12, 0.19); f.block(ox, c - w * 0.22, c + w * 0.22, S3 + 0.05, H3 - 0.1, 0.12, 0.19); for (const k of range(4)) f.prism(cr, [[c - 0.09, S3 + 0.3 + k * 0.42], [c, S3 + 0.18 + k * 0.42], [c + 0.09, S3 + 0.3 + k * 0.42], [c, S3 + 0.42 + k * 0.42]], 0.19, 0.25, false) } else f.block(ox, c - w * 0.22, c + w * 0.22, H2 + 0.25, H3 - 0.1, 0.12, 0.2, 'lr')
    const h = Math.min(0.3, w / 2 - 0.04), n = hi ? 5 : 2, q = range(n + 1).map((i): XY => { const t = (i / n) * (Math.PI / 2); return [0.12 + 0.55 * (1 - Math.cos(t)), H3 - 0.15 + (FZ - H3 + 0.15) * Math.sin(t)] })
    for (let i = 0; i < n; i++) poly(cr, [f.P(c - h, q[i][1], q[i][0]), f.P(c + h, q[i][1], q[i][0]), f.P(c + h, q[i + 1][1], q[i + 1][0]), f.P(c - h, q[i + 1][1], q[i + 1][0])], [f.n[0], f.n[1], -0.8])
    for (const k of [-1, 1]) poly(cr, [f.P(c + k * h, FZ, 0.1), ...q.map(([o, z]) => f.P(c + k * h, z, o))], [f.u[0] * k, f.u[1] * k, 0])
  }
  /** The slender iron columns between two shop windows. */
  const post = (f: F, c: number) => { f.block(cu, c - 0.17, c + 0.17, 0, H2, -0.3, 0.16, 'lrt'); if (hi) { f.block(cu, c - 0.24, c + 0.24, SB, S1 - 0.08, -0.3, 0.24); f.block(cu, c - 0.24, c + 0.24, 0, 0.57, -0.3, 0.24, 'lrt'); f.block(cu, c - 0.24, c + 0.24, H2 - 0.3, H2, -0.3, 0.22, 'lrtb') } f.block(cr, c - 0.24, c + 0.24, H2, H3 + 0.2, -0.3, 0.1, 'lrt') }

  // ---------------------------------------------------------------- the two street fronts
  const PW = 0.95, sx = (x: number) => x - B[0]
  pier(fw, 0.07, 0.55); bay(fw, 0.55, fw.w - PW, 'RIQUET & CO  AG'); pier(fw, fw.w - PW, fw.w)
  const piers: [number, number][] = [[0, PW], [sx(-8.95) - 0.42, sx(-8.95) + 0.42], [sx(0.05) - 0.42, sx(0.05) + 0.42], [sx(9.05) - 0.42, sx(9.05) + 0.42], [fs.w - 0.55, fs.w - 0.07]], posts = [sx(-4.45), sx(4.55)]
  for (const [l, r] of piers) pier(fs, l, r); for (const c of posts) post(fs, c)
  const edge = [PW, piers[1][0], piers[1][1], posts[0] - 0.17, posts[0] + 0.17, piers[2][0], piers[2][1], posts[1] - 0.17, posts[1] + 0.17, piers[3][0], piers[3][1], piers[4][0]], words = ['RIQUET & CO  AG', 'KAKAO SCHOKOLADE FABRIK', 'TEE JAPAN CHINA', '', '', '']
  const bays = range(6).map((i): [number, number] => [edge[2 * i], edge[2 * i + 1]])
  bays.forEach(([l, r], i) => bay(fs, l, r, words[i], i < 1 ? 0 : 0.17, i < 1 ? 0.45 : 0))
  fw.block(gr, 0, 0.07, 0, LE, -0.1, 0, ''); fs.block(gr, fs.w - 0.07, fs.w, 0, LE, -0.1, 0, '') // edge of the party walls
  // ledge over the third floor, broken by the round corner
  const ledge: XY[] = hi ? [[0, FZ - 0.02], [0.7, FZ], [0.82, FZ + 0.1], [0.86, LE], [-0.2, LE + 0.06]] : [[0, FZ - 0.02], [0.84, FZ + 0.03], [0.84, LE], [-0.2, LE + 0.06]]
  { const a = fw.P(0.07, 0), b = fs.P(fs.w - 0.07, 0); mould(cu, [[a[0], a[1]], A], ledge); mould(cu, [B, [b[0], b[1]]], ledge) }

  // ---------------------------------------------------------------- the rounded corner
  {
    const bow = range(4).map((i) => on(a0 + ((a1 - a0) * i) / 3)), fc = [0, 1, 2].map((i) => face(bow[i], bow[i + 1]))
    const strip = (p: Part, z0: number, z1: number, d0: number, d1: number, s0 = -half, s1 = half) => { const n = Math.max(2, Math.round(((s1 - s0) / (2 * half)) * NA)), q = range(n + 1).map((i) => s0 + ((s1 - s0) * i) / n); for (let i = 0; i < n; i++) { const a = q[i], b = q[i + 1], N = [cn(a), cn(b)]; poly(p, [cv(a, z0, d1), cv(b, z0, d1), cv(b, z1, d1), cv(a, z1, d1)], N[0], [N[0], N[1], N[1], N[0]]); poly(p, [cv(a, z1, d0), cv(b, z1, d0), cv(b, z1, d1), cv(a, z1, d1)], UP); poly(p, [cv(a, z0, d0), cv(b, z0, d0), cv(b, z0, d1), cv(a, z0, d1)], [0, 0, -1]) } }
    // entrance: a door between two bowed shop windows
    strip(ox, 0, 0.45, -0.5, 0); strip(ox, SH + 0.05, SB + 0.1, -0.5, 0.02)
    fc.forEach((f, i) => {
      const w = f.w, d = i === 1 ? -0.32 : -0.06, b = i === 1 ? 0.06 : 0.45, t = SH + 0.05
      poly(wi, [f.P(0, b, d), f.P(w, b, d), f.P(w, t, d), f.P(0, t, d)], f.n)
      for (const s of [0, w - 0.1]) f.block(ox, s, s + 0.1, b, t, d - 0.1, d + 0.16, 'lr'); if (i !== 1) f.block(ox, i ? w - 0.08 : 0, i ? w : 0.08, 0, t, -0.55, 0.1, 'lr'); f.block(ox, 0, w, 2.42, 2.56, d, d + 0.14, 'tb')
      if (i === 1) { f.block(ox, 0, w, 0, 0.45, d, d + 0.1, 't'); f.block(ox, 0.1, 0.3, 0.45, 2.42, d, d + 0.1, 'r'); f.block(ox, w - 0.3, w - 0.1, 0.45, 2.42, d, d + 0.1, 'l'); if (hi) { f.prism(ox, [[0.3, 2.42], [0.3, 2.16], [w / 2, 2.34], [w - 0.3, 2.16], [w - 0.3, 2.42]], d, d + 0.1, false, [w / 2, 2.42]); limb(cr, [f.P(0.26, 1.08, d + 0.16), f.P(w / 2, 0.98, d + 0.2), f.P(w - 0.26, 1.08, d + 0.16)], [0.025, 0.025, 0.025], 4); limb(cr, [f.P(w - 0.34, 1.05, d + 0.16), f.P(w - 0.34, 1.6, d + 0.18)], [0.03, 0.03], 4) } }
    })
    // two floors of bay windows with curved bands
    for (const [b, t, z] of [[S1, H1, S2], [S2, H2, S3]]) { fc.forEach((f, i) => { const w = f.w; poly(wi, [f.P(0, b, -0.14), f.P(w, b, -0.14), f.P(w, t, -0.14), f.P(0, t, -0.14)], f.n); for (const [s0, s1] of [[0, i === 1 ? 0.14 : 0.2], [w - (i === 1 ? 0.14 : 0.2), w]]) f.block(ox, s0, s1, b, t, -0.14, 0.06, 'lr'); if (i !== 1) f.block(ox, i ? w - 0.1 : 0, i ? w : 0.1, b, t, -0.5, 0.06, 'lr'); f.block(ox, 0, w, b, b + 0.15, -0.14, 0.06, 't'); f.block(ox, 0, w, t - 0.15, t, -0.14, 0.06, 'b'); if (hi && i !== 1) { const q = b + (t - b) * 0.68; f.block(ox, 0.2, w - 0.2, q - 0.07, q + 0.07, -0.14, 0, 'tb'); for (const k of [1, 2]) f.block(ox, 0.2 + ((w - 0.4) * k) / 3 - 0.02, 0.2 + ((w - 0.4) * k) / 3 + 0.02, q, t, -0.14, -0.06, 'lr') } }); strip(cr, t, z, -0.3, 0.1); strip(bl, t + 0.2, z - 0.22, 0.1, 0.17, -half + 0.08, half - 0.08); if (hi) strip(cr, z - 0.1, z, 0.1, 0.26) }
    // third floor: three windows, arches with fans of mosaic over them
    for (const i of [1, 2]) { const p = fc[i - 1], q = fc[i]; poly(tw, [p.P(p.w, S3, 0.05), q.P(0, S3, 0.05), q.P(0, FZ + 0.1, 0.05), p.P(p.w, FZ + 0.1, 0.05)], [p.n[0] + q.n[0], p.n[1] + q.n[1], 0]) } // the joints between the three faces
    fc.forEach((f) => { const w = f.w, c = w / 2, W = 0.84; f.wall(cr, 0, w, S3, FZ + 0.1, hi ? [{ c, w: W, b: S3 + 0.02, t: H3, dep: 0.26 }] : [], 0.05); if (hi) { f.block(ox, c - W / 2, c + W / 2, H3 - 0.62, H3 - 0.52, -0.21, -0.1, 'tb'); for (const s of [c - W / 2, c + W / 2 - 0.07]) f.block(ox, s, s + 0.07, S3, H3, -0.21, -0.1, 'lr'); for (const k of [-1, 1]) f.block(ox, c + k * 0.14 - 0.02, c + k * 0.14 + 0.02, H3 - 0.52, H3, -0.21, -0.15, 'lr') } else f.block(wi, c - W / 2, c + W / 2, S3 + 0.05, H3, 0.05, 0.15, 'lrt'); f.block(cr, 0, 0.17, S3, H3 + 0.12, 0.05, 0.16, 'lrt'); f.block(cr, w - 0.17, w, S3, H3 + 0.12, 0.05, 0.16, 'lrt'); f.block(cr, 0, w, H3 + 0.1, H3 + 0.22, 0.05, 0.2)
      if (hi) { const m = 8, e = (r: number, k: number): XY => { const t = (Math.PI * k) / m; return [c + r * Math.cos(t), H3 + 0.3 + r * 0.62 * Math.sin(t)] }; f.prism(ox, [[c, H3 + 0.3], ...range(m + 1).map((k) => e(0.42, k))], 0.05, 0.12, false); for (const k of range(m)) { const a = e(0.44, k), b = e(0.44, k + 1), a2 = e(0.58, k), b2 = e(0.58, k + 1); f.prism(cr, [a, a2, b2, b], 0.05, 0.2, false) } } })
  }

  // ---------------------------------------------------------------- canopy with the name, and the elephants
  {
    const S = half - 0.02, n = hi ? 12 : 6, ss = range(n + 1).map((i) => -S + (2 * S * i) / n), swell = (s: number) => 0.14 * (1 - (s / S) ** 2), top = (s: number) => 0.1 * (1 - (s / S) ** 2)
    const prof: XY[] = hi ? [[0, SH + 0.1], [0.12, SH + 0.2], [0.2, SH + 0.4], [0.42, SH + 0.56], [0.6, SH + 0.62], [0.6, SH + 0.72], [0.53, SH + 0.82], [0.48, 4.42], [0.48, 5.12], [0.58, 5.22], [0.58, 5.34], [0, 5.46]] : [[0, SH + 0.1], [0.58, SH + 0.62], [0.48, SH + 0.85], [0.48, 5.12], [0.58, 5.3], [0, 5.46]]
    const at = (s: number, [o, z]: XY) => cv(s, z + (z > 5 ? top(s) : 0), o ? o + swell(s) : 0)
    for (let i = 0; i < n; i++) for (let k = 0; k + 1 < prof.length; k++) { const a = ss[i], b = ss[i + 1], p = prof[k], q = prof[k + 1], h = q[1] - p[1], o = q[0] - p[0], l = Math.hypot(h, o), N = (s: number): V3 => { const m = cn(s); return [(m[0] * h) / l, (m[1] * h) / l, -o / l] }; poly(cu, [at(a, p), at(b, p), at(b, q), at(a, q)], N((a + b) / 2), [N(a), N(b), N(b), N(a)]) }
    for (const k of [-1, 1]) { const m = cn(k * S), t: V3 = [-m[1] * k, m[0] * k, 0]; poly(cu, prof.map((q) => at(k * S, q)), t) }
    // the leaves under the rim
    if (hi) for (const i of range(17)) { const s = -S + 0.2 + ((2 * S - 0.4) * i) / 16; limb(cu, [cv(s, SH + 0.6, 0.5 + swell(s)), cv(s, SH + 0.42, 0.28 + swell(s)), cv(s, SH + 0.24, 0.18 + swell(s))], [0.085, 0.075, 0.03], 4) }
    // scroll on top
    for (const k of [-1, 1]) limb(cu, [cv(0, 5.66, 0.48), cv(k * 0.3, 5.56, 0.5), cv(k * 0.62, 5.42, 0.52), cv(k * 1.1, 5.42, 0.52)], [0.13, 0.12, 0.08, 0.03], hi ? 6 : 4)
    { const m = hi ? 10 : 6, c = range(m).map((i) => { const t = (2 * Math.PI * i) / m; return [0.24 * Math.cos(t), 5.62 + 0.24 * Math.sin(t)] }); poly(cu, c.map(([s, z]) => cv(s, z, 0.78)), cn(0)); c.forEach(([s, z], i) => { const [s1, z1] = c[(i + 1) % m], e = cn(0); poly(cu, [cv(s, z, 0.25), cv(s1, z1, 0.25), cv(s1, z1, 0.78), cv(s, z, 0.78)], [-e[1] * (s + s1), e[0] * (s + s1), z + z1 - 11.24]) }); if (hi) egg(cu, cv(0, 5.62, 0.78), [0.11, 0.11, 0.11], 6, 4) }
    // RIQUET in the art-nouveau hand of the original
    const pen = new Pen(), C = (q: Pt[]) => { pen.moveTo(q[0]); for (const p of q.slice(1)) pen.lineTo(p) }
    C([[0.02, 0], [0.1, 0.35], [0.1, 1.02]]); pen.moveTo([0, 0.94]).cubicTo([0.3, 1.12], [0.62, 0.98], [0.55, 0.74], 4).cubicTo([0.5, 0.58], [0.34, 0.54], [0.22, 0.52], 3); pen.moveTo([0.3, 0.52]).cubicTo([0.38, 0.3], [0.45, 0.08], [0.66, 0], 3) // R
    C([[0.92, 0], [0.9, 0.62]]); C([[0.9, 0.86], [0.91, 0.99]]) // i
    pen.circle([1.48, 0.55], 0.32, 0.45, hi ? 12 : 8); pen.moveTo([1.5, 0.28]).quadTo([1.66, 0.02], [1.96, -0.08], 2) // Q
    pen.moveTo([2.14, 1]).lineTo([2.12, 0.3]).cubicTo([2.12, -0.04], [2.3, -0.02], [2.46, 0.08], 3); pen.moveTo([2.56, 1]).lineTo([2.54, 0.3]).cubicTo([2.54, -0.02], [2.68, -0.02], [2.8, 0.06], 2) // U
    pen.moveTo([3.52, 0.94]).cubicTo([3.1, 1.12], [2.98, 0.8], [2.98, 0.48], 3).cubicTo([2.98, 0], [3.2, -0.08], [3.56, 0.08], 3); C([[3.0, 0.52], [3.4, 0.6]]) // E
    pen.moveTo([3.68, 0.86]).cubicTo([3.8, 1.06], [4.1, 0.92], [4.42, 1.02], 3); pen.moveTo([4.06, 0.96]).lineTo([4.04, 0.34]).cubicTo([4.04, 0], [4.16, -0.04], [4.36, 0.1], 2) // T
    const h = 0.56, W = 4.42; strokes(cr, pen.paths, { width: 0.13, depth: 0.07, flat: !hi, place: (u, v, d) => { const s = (u - W / 2) * h * 1.2; return cv(s, 4.48 + v * h, 0.485 + swell(s) + d) } })
  }
  for (const k of [-1, 1]) { // k = 1 is the one on the south front; its trunk curls back towards the door
    const f = k < 0 ? fw : fs, c = k < 0 ? fw.w - 0.5 : 0.5, P = (x: number, y: number, z: number): V3 => { const X = x * 1.3, Y = y * 1.2, a = rad(16); return f.P(c - k * (X * Math.cos(a) - Y * Math.sin(a)), 4.85 + (z - 4.85) * 1.15, 0.3 + X * Math.sin(a) + Y * Math.cos(a)) }, n = hi ? 12 : 7, m = hi ? 8 : 4 // x > 0 is towards the door
    const E = (x: number, y: number, z: number, a: number, b: number, h: number, u = n, v = m) => { a *= 1.28; b *= 1.2; h *= 1.16; egg(cu, P(x, y, z), [Math.abs(f.u[0]) * a + Math.abs(f.n[0]) * b, Math.abs(f.u[1]) * a + Math.abs(f.n[1]) * b, h], u, v) }
    f.block(cu, c - 0.57, c + 0.57, SB + 0.1, 5.35, 0, 0.5)
    E(0, 0.45, 4.95, 0.4, 0.5, 0.42) // skull
    for (const j of [-1, 1]) E(j * 0.17, 0.66, 5.13, 0.22, 0.27, 0.24, hi ? 9 : 5, hi ? 6 : 3) // two domes of the forehead
    for (const j of [-1, 1]) E(j * 0.24, 0.66, 4.62, 0.17, 0.3, 0.24, hi ? 9 : 5, hi ? 6 : 3) // cheeks
    limb(cu, hi ? [P(0, 0.62, 5.0), P(0, 0.88, 4.78), P(0, 1.0, 4.5), P(0.01, 1.0, 4.18), P(0.03, 0.95, 3.88), P(0.09, 0.93, 3.66), P(0.2, 0.95, 3.52), P(0.34, 0.98, 3.48), P(0.46, 1.0, 3.55), P(0.5, 1.0, 3.66)] : [P(0, 0.62, 5.0), P(0, 0.96, 4.6), P(0.01, 1.0, 4.1), P(0.07, 0.93, 3.68), P(0.28, 0.97, 3.49), P(0.48, 1.0, 3.62)], hi ? [0.25, 0.25, 0.215, 0.175, 0.14, 0.118, 0.1, 0.09, 0.085, 0.07] : [0.25, 0.24, 0.17, 0.12, 0.1, 0.08], hi ? 10 : 6)
    if (hi) for (const i of range(7)) { const z = 4.66 - i * 0.13, r = 0.196 - i * 0.0125, y = 0.95 + Math.min(i, 2) * 0.025 - Math.max(0, i - 4) * 0.02, q = range(6).map((a) => { const t = (Math.PI * (a - 0)) / 5; return P(r * Math.cos(t), y + r * Math.sin(t) * 0.99, z) }); limb(cu, q, q.map(() => 0.018), 3) } // folds of the trunk
    for (const j of [-1, 1]) { // tusks (rubbed pale), eyes, ears
      limb(gr, hi ? [P(j * 0.2, 0.8, 4.56), P(j * 0.26, 0.98, 4.3), P(j * 0.32, 1.12, 4.06), P(j * 0.38, 1.28, 3.88), P(j * 0.42, 1.44, 3.8)] : [P(j * 0.2, 0.8, 4.56), P(j * 0.3, 1.08, 4.12), P(j * 0.42, 1.44, 3.82)], hi ? [0.085, 0.08, 0.065, 0.045, 0.015] : [0.09, 0.075, 0.015], hi ? 7 : 4)
      if (hi) { E(j * 0.33, 0.79, 4.86, 0.075, 0.1, 0.06, 7, 4); limb(cu, [P(j * 0.22, 0.95, 4.98), P(j * 0.35, 0.86, 4.97), P(j * 0.41, 0.7, 4.9)], [0.03, 0.045, 0.03], 4) }
      const w = j > 0 ? 1 : 0.86, e: [number, number, number][] = hi ? [[0.3, 0.34, 5.26], [0.5, 0.52, 5.36], [0.72, 0.56, 5.3], [0.86, 0.5, 5.08], [0.84, 0.44, 4.82], [0.7, 0.42, 4.58], [0.54, 0.42, 4.4], [0.42, 0.42, 4.5], [0.33, 0.38, 4.72]] : [[0.3, 0.34, 5.26], [0.66, 0.56, 5.36], [0.86, 0.5, 5.0], [0.6, 0.42, 4.42], [0.34, 0.38, 4.6]], v = e.map(([x, y, z]) => P(j * x * w, y, z)), b = e.map(([x, y, z]) => P(j * x * w, y - 0.12, z)), hub = P(j * 0.5 * w, 0.36, 4.94), hb = P(j * 0.5 * w, 0.24, 4.94), N: V3 = [f.n[0], f.n[1], 0]
      v.forEach((q, i) => { const g = (i + 1) % v.length; poly(cu, [hub, q, v[g]], N); poly(cu, [hb, b[i], b[g]], [-N[0], -N[1], 0]); const M = (e[i][0] + e[g][0]) / 2 - 0.55, zz = (e[i][2] + e[g][2]) / 2 - 4.9; poly(cu, [q, v[g], b[g], b[i]], [-k * f.u[0] * j * M, -k * f.u[1] * j * M, zz]) })
      if (hi) for (const t of [2, 3, 4, 5]) { const q = e[t]; limb(cu, [P(j * 0.42 * w, 0.42, 4.96), P(j * (0.42 + (q[0] - 0.42) * 0.8) * w, 0.42 + (q[1] - 0.4) * 0.6, 4.96 + (q[2] - 4.96) * 0.8)], [0.035, 0.02], 3) }
    }
  }

  // ---------------------------------------------------------------- attic: wavy parapet with cranes in blue mosaic, and the big gable of the corner
  const attic = (f: F, s0: number, s1: number, k: number) => { // k = 1: the gable stands on the left
    const w = s1 - s0, n = hi ? 20 : 6, c = s0 + w * 0.5, hump = (s: number) => 17.45 + 0.8 * Math.exp(-(((s - c) / (w * 0.13)) ** 4)) * (0.5 + 0.5 * Math.cos(Math.max(-1, Math.min(1, (s - c) / (w * 0.2))) * Math.PI)) * 1
    const q = range(n + 1).map((i): XY => { const s = s0 + (w * i) / n; return [s, hump(s)] }), d = -0.05
    f.wall(cr, s0, c - 0.5, LE, 17.4, [], d); f.wall(cr, c + 0.5, s1, LE, 17.4, [], d); f.wall(cr, c - 0.5, c + 0.5, LE, 17.4, [{ c, w: 0.86, b: 16.0, t: 17.3, arch: true, dep: 0.3 }], d); if (hi) { f.block(ox, c - 0.04, c + 0.04, 16, 17.28, -0.35, -0.24, 'lr'); f.block(ox, c - 0.43, c + 0.43, 16.66, 16.74, -0.35, -0.24, 'tb') }
    q.slice(1).forEach((b, i) => { const a = q[i], sl = (b[1] - a[1]) / (b[0] - a[0]), N: V3 = [-f.u[0] * sl, -f.u[1] * sl, 1]; poly(cr, [f.P(a[0], 17.38, d), f.P(b[0], 17.38, d), f.P(...b, d), f.P(...a, d)], f.n); poly(gr, [f.P(a[0], LE, -0.5), f.P(b[0], LE, -0.5), f.P(...b, -0.5), f.P(...a, -0.5)], [-f.n[0], -f.n[1], 0]); const h = 0.17; poly(cr, [f.P(a[0], a[1] - h, 0.28), f.P(b[0], b[1] - h, 0.28), f.P(...b, 0.28), f.P(...a, 0.28)], f.n); poly(cr, [f.P(a[0], a[1] - h, d), f.P(b[0], b[1] - h, d), f.P(b[0], b[1] - h, 0.28), f.P(a[0], a[1] - h, 0.28)], [-N[0], -N[1], -1]); poly(cu, [f.P(a[0], a[1], 0.34), f.P(b[0], b[1], 0.34), f.P(b[0], b[1] + 0.1, 0.34), f.P(a[0], a[1] + 0.1, 0.34)], f.n); poly(cu, [f.P(a[0], a[1], 0.26), f.P(b[0], b[1], 0.26), f.P(b[0], b[1], 0.34), f.P(a[0], a[1], 0.34)], [-N[0], -N[1], -1]); poly(cu, [f.P(a[0], a[1] + 0.1, -0.55), f.P(b[0], b[1] + 0.1, -0.55), f.P(b[0], b[1] + 0.1, 0.34), f.P(a[0], a[1] + 0.1, 0.34)], N); poly(cu, [f.P(a[0], a[1] - 0.1, -0.55), f.P(b[0], b[1] - 0.1, -0.55), f.P(b[0], b[1] + 0.1, -0.55), f.P(a[0], a[1] + 0.1, -0.55)], [-f.n[0], -f.n[1], 0]) })
    for (const [s, e] of [[s0, -1], [s1, 1]]) { const U: V3 = [f.u[0] * e, f.u[1] * e, 0]; f.block(cr, e < 0 ? s : s - 0.5, e < 0 ? s + 0.5 : s, LE, 17.2, d, 0.16); poly(cr, [f.P(s, LE, -0.5), f.P(s, LE, d), f.P(s, 17.28, d), f.P(s, 17.28, -0.5)], U); poly(cu, [f.P(s, 17.55, -0.55), f.P(s, 17.28, -0.55), f.P(s, 17.28, 0.28), f.P(s, 17.45, 0.28), f.P(s, 17.45, 0.34), f.P(s, 17.55, 0.34)], U); f.block(ox, (e < 0 ? s : s - 0.5) + 0.19, (e < 0 ? s + 0.5 : s) - 0.19, 15.98, 17.0, 0.16, hi ? 0.23 : 0.24) }
    for (const j of [-1, 1]) { const m = c + j * w * 0.245, g = w * 0.095; f.block(bl, m - g, m + g, 16.05, 16.95, d, 0.05); if (hi) { f.block(ox, m - g - 0.06, m + g + 0.06, 15.97, 16.05, d, 0.08); limb(cr, [f.P(m - g * 0.7, 16.3, 0.07), f.P(m, 16.5, 0.08), f.P(m + g * 0.5, 16.72, 0.07), f.P(m + g * 0.82, 16.66, 0.07)], [0.03, 0.11, 0.05, 0.02], 4); for (const t of [-1, 1]) limb(cr, [f.P(m - 0.02, 16.5, 0.08), f.P(m - g * 0.3 * t, 16.5 + t * 0.2, 0.08), f.P(m - g * 0.62, 16.5 + t * 0.34, 0.07)], [0.09, 0.07, 0.02], 4) } }
    void k
  }
  attic(fw, 0.14, fw.w - 0.45, -1); attic(fs, 0.45, bays[0][1] + 0.84, 1)
  {
    const S = half + 0.55, T = (s: number) => 17.45 + 1.9 * (0.5 + 0.5 * Math.cos((Math.PI * Math.max(-1, Math.min(1, s / S))))), n = hi ? 22 : 8, ss = range(n + 1).map((i) => -S + (2 * S * i) / n), M = half + 0.1, zb = FZ + 0.1
    const inner = (s: number) => T(s) - 0.42, g = 0.24 // the stone frame stands that far in front of the mosaic
    const quadS = (p: Part, a: number, b: number, za0: number, za1: number, zb0: number, zb1: number, d: number, back = false) => { const N = cn((a + b) / 2), e: V3 = back ? [-N[0], -N[1], 0] : N; poly(p, [cv(a, za0, d), cv(b, zb0, d), cv(b, zb1, d), cv(a, za1, d)], e) }
    const gl = (s: number) => 16.55 + 0.25 * Math.sin(s * 1.7) + 0.16 * s // the ground of the picture
    ss.slice(1).forEach((b, i) => {
      const a = ss[i], m = (a + b) / 2, N = cn(m), sl = (T(b) - T(a)) / (b - a), t: V3 = [-N[1], N[0], 0], nn: V3 = [-t[0] * sl, -t[1] * sl, 1]
      if (Math.abs(m) > M) quadS(cr, a, b, zb - 0.1, T(a), zb - 0.1, T(b), g)
      else { quadS(cu, a, b, zb - 0.1, gl(a), zb - 0.1, gl(b), 0.02); quadS(bl, a, b, gl(a), inner(a), gl(b), inner(b), 0.02); quadS(cr, a, b, inner(a), T(a), inner(b), T(b), g); poly(cr, [cv(a, inner(a), 0.02), cv(b, inner(b), 0.02), cv(b, inner(b), g), cv(a, inner(a), g)], [-nn[0], -nn[1], -1]) }
      if (Math.abs(m) <= M) { quadS(cr, a, b, zb - 0.1, zb + 0.02, zb - 0.1, zb + 0.02, g); poly(cr, [cv(a, zb + 0.02, 0), cv(b, zb + 0.02, 0), cv(b, zb + 0.02, g), cv(a, zb + 0.02, g)], UP) } // the sill
      quadS(gr, a, b, LE, T(a), LE, T(b), -0.45, true)
      poly(cu, [cv(a, T(a), g + 0.16), cv(b, T(b), g + 0.16), cv(b, T(b) + 0.12, g + 0.16), cv(a, T(a) + 0.12, g + 0.16)], N); poly(cu, [cv(a, T(a), g), cv(b, T(b), g), cv(b, T(b), g + 0.16), cv(a, T(a), g + 0.16)], [-nn[0], -nn[1], -1]); poly(cu, [cv(a, T(a) + 0.12, -0.5), cv(b, T(b) + 0.12, -0.5), cv(b, T(b) + 0.12, g + 0.16), cv(a, T(a) + 0.12, g + 0.16)], nn); poly(cu, [cv(a, T(a) - 0.1, -0.5), cv(b, T(b) - 0.1, -0.5), cv(b, T(b) + 0.12, -0.5), cv(a, T(a) + 0.12, -0.5)], [-N[0], -N[1], 0])
    })
    for (const k of [-1, 1]) { const e = cn(k * S), t: V3 = [-e[1] * k, e[0] * k, 0]; poly(cr, [cv(k * S, zb - 0.1, -0.45), cv(k * S, zb - 0.1, g), cv(k * S, T(S) - 0.1, g), cv(k * S, T(S) - 0.1, -0.45)], t); poly(cu, [cv(k * S, T(S) + 0.12, -0.5), cv(k * S, T(S) - 0.1, -0.5), cv(k * S, T(S) - 0.1, g), cv(k * S, T(S), g), cv(k * S, T(S), g + 0.16), cv(k * S, T(S) + 0.12, g + 0.16)], t); const mm = ss.filter((s) => Math.abs(s) > M).reduce((a, s) => Math.min(a, Math.abs(s)), 9) * k, j = ss.filter((s) => Math.abs(s) < Math.abs(mm) - 1e-6).reduce((a, s) => Math.max(a, Math.abs(s)), 0) * k; void j; const ed = cn(mm); poly(cr, [cv(mm, zb - 0.1, 0.02), cv(mm, zb - 0.1, g), cv(mm, T(mm), g), cv(mm, T(mm), 0.02)], [ed[1] * k, -ed[0] * k, 0]) }
    for (const i of range(n)) { const a = ss[i], b = ss[i + 1]; poly(cr, [cv(a, zb - 0.1, 0), cv(b, zb - 0.1, 0), cv(b, zb - 0.1, g), cv(a, zb - 0.1, g)], [0, 0, -1]) }
    // the kidney-shaped window in its green frame
    const mw = hi ? 18 : 10, wz = 16.95, kid = (r: number, i: number): XY => { const t = (2 * Math.PI * i) / mw, y = Math.sin(t); return [1.02 * r * Math.cos(t) - 0.1, wz + (y < 0 ? 0.42 * y + 0.16 * Math.cos(t) ** 2 * 0 + 0.13 * Math.exp(-((Math.cos(t) / 0.35) ** 2)) : 0.56 * y) * r] }, D = 0.1
    const disc = (p: Part, r: number, d: number) => { for (const i of range(mw)) { const a = kid(r, i), b = kid(r, i + 1), c: XY = [-0.1, wz + 0.05]; poly(p, [cv(...c, d), cv(...a, d), cv(...b, d)], cn(-0.1)) } }
    disc(wi, 1, D); limb(cu, range(mw + 1).map((i) => { const q = kid(1.05, i); return cv(q[0], q[1], D) }), range(mw + 1).map(() => 0.11), hi ? 6 : 4)
    for (const s of [-0.47, 0.27]) { const a = s - 0.09, b = s + 0.09; for (const [p0, p1, q] of [[a, b, 0]] as const) { void q; const z0 = wz - 0.33, z1 = wz + 0.46; poly(ox, [cv(p0, z0, D + 0.08), cv(p1, z0, D + 0.08), cv(p1, z1, D + 0.08), cv(p0, z1, D + 0.08)], cn(s)); for (const [x, e] of [[p0, -1], [p1, 1]]) { const m = cn(s); poly(ox, [cv(x, z0, D), cv(x, z0, D + 0.08), cv(x, z1, D + 0.08), cv(x, z1, D)], [-m[1] * e, m[0] * e, 0]) } } }
    if (hi) { limb(ox, range(mw + 1).map((i) => { const q = kid(0.94, i); return cv(q[0], q[1], D + 0.04) }), range(mw + 1).map(() => 0.06), 4) }
    // picture: blossom and clouds on the left, a pine, the woman in her red kimono on the right, flowers below
    const dot = (p: Part, s: number, z: number, r: number, h = r) => { const m = cn(s); egg(p, cv(s, z, 0.03), [Math.abs(m[1]) * r + Math.abs(m[0]) * 0.07, Math.abs(m[0]) * r + Math.abs(m[1]) * 0.07, h], hi ? 7 : 5, hi ? 4 : 3) }
    limb(ox, [cv(1.28, 17.3, 0.06), cv(1.36, 16.95, 0.08), cv(1.46, 16.5, 0.08), cv(1.5, 16.0, 0.06), cv(1.45, 15.66, 0.05)], [0.1, 0.24, 0.22, 0.28, 0.3], hi ? 7 : 5); dot(cr, 1.24, 17.52, 0.1, 0.14)
    if (hi) { dot(ox, 1.25, 17.65, 0.13, 0.07); limb(cr, [cv(1.16, 17.28, 0.2), cv(1.34, 17.05, 0.3), cv(1.5, 16.72, 0.28)], [0.05, 0.07, 0.05], 4); limb(cr, [cv(1.62, 16.6, 0.24), cv(1.74, 16.15, 0.22), cv(1.72, 15.72, 0.16)], [0.05, 0.09, 0.07], 4); limb(ox, [cv(1.5, 17.0, 0.16), cv(1.72, 16.8, 0.18), cv(1.66, 16.55, 0.2)], [0.1, 0.13, 0.09], 5)
      for (const [s, z, r] of [[0.75, 17.72, 0.2], [0.98, 17.62, 0.17], [0.82, 17.5, 0.2], [0.55, 17.66, 0.14]]) dot(cu, s, z, r, r * 0.75)
      for (const [s, z, r] of [[-0.3, 18.2, 0.17], [0.02, 18.28, 0.15], [-0.55, 17.98, 0.16], [-0.2, 17.95, 0.13], [-0.85, 17.72, 0.16], [-1.1, 17.5, 0.14], [0.25, 18.1, 0.12], [-0.72, 17.9, 0.1], [-1.28, 17.3, 0.11], [-0.42, 17.78, 0.1], [0.12, 18.42, 0.1], [-0.98, 17.66, 0.1]]) dot(cr, s, z, r, r * 0.6); limb(ox, [cv(-1.5, 17.3, 0.05), cv(-0.9, 17.6, 0.05), cv(-0.2, 18.06, 0.05)], [0.04, 0.035, 0.02], 3)
      limb(bl, [cv(-1.38, 17.35, 0.07), cv(-1.42, 17.05, 0.1), cv(-1.5, 16.7, 0.08)], [0.06, 0.12, 0.08], 5); limb(ox, [cv(-1.5, 16.75, 0.08), cv(-1.56, 16.3, 0.07), cv(-1.58, 15.95, 0.05)], [0.08, 0.15, 0.1], 4)
      for (const [a, b, z] of [[0.35, 1.0, 17.98], [-1.0, -0.3, 17.42], [0.5, 1.1, 18.16]]) limb(cr, range(4).map((i) => cv(a + ((b - a) * i) / 3, z + (i % 2) * 0.05, 0.05)), [0.02, 0.05, 0.05, 0.02], 4) // drifting clouds
      for (const i of range(20)) dot(i % 3 ? cr : ox, -1.6 + (i % 10) * 0.25, 15.78 + (i % 2) * 0.16 + Math.floor(i / 10) * 0.33, 0.065)
      for (const i of range(8)) limb(cu, [cv(-1.5 + i * 0.32, 15.62, 0.05), cv(-1.44 + i * 0.32, 15.95, 0.09), cv(-1.36 + i * 0.32, 16.2, 0.06)], [0.05, 0.05, 0.015], 3) }
    void UP
  }

  // ---------------------------------------------------------------- set-back attic storey, railing, roof and dormers
  const s2 = bays[0][1] + 0.84, x2 = B[0] + s2, AW = 17.95, yb = -4.15
  {
    const f = face([x2, yb], [SE[0], yb]), at = (x: number) => x - x2, mid = bays.slice(1).map(([l, r]) => B[0] + (l + r) / 2)
    f.wall(cr, 0, f.w, LE, AW, hi ? mid.flatMap((m) => [-1, 0, 1].map((k): Win => ({ c: at(m) + k * 1.25, w: 0.78, b: LE + 0.1, t: AW - 0.35, dep: 0.25, v: 0, h: 0 }))) : [])
    for (const m of mid) for (const k of [-1, 0, 1]) { const c = at(m) + k * 1.25; if (hi) { f.block(ox, c - 0.05, c + 0.05, LE + 0.1, AW - 0.35, -0.25, -0.13, 'lr'); f.block(ox, c - 0.39, c + 0.39, AW - 0.9, AW - 0.8, -0.25, -0.13, 'tb') } else f.block(wi, c - 0.39, c + 0.39, LE + 0.1, AW - 0.35, 0, 0.1, 'lr') }
    poly(gr, [[x2, yb, LE + 0.02], [SE[0], yb, LE + 0.02], [SE[0], -4.6, LE + 0.02], [x2, -4.6, LE + 0.02]], UP)
    // railing of the balcony
    const xe = SE[0] - 0.08, g = face([x2, -5.4], [xe, -5.4]), T = 16.78, n = hi ? 40 : 8
    g.block(cu, 0, g.w, T - 0.08, T, -0.08, 0, hi ? 'lrtbk' : 'tk'); if (hi) g.block(cu, 0, g.w, 15.84, 15.92, -0.08, 0, 'lrtbk'); if (hi) g.block(cu, 0, g.w, T - 0.3, T - 0.25, -0.07, -0.01, 'tbk')
    for (const i of range(n + 1)) { const s = Math.min(g.w - 0.04, Math.max(0.04, (g.w * i) / n)), w = hi ? (i % 5 ? 0.022 : 0.045) : 0.05; g.block(cu, s - w, s + w, LE, T, -0.08, 0, 'lrk') }
    const e = face([xe, -5.4], [xe, yb]); e.block(cu, 0, e.w, T - 0.08, T, -0.08, 0, 'tbk'); e.block(cu, 0, e.w, 15.84, 15.92, -0.08, 0, 'tbk'); if (hi) for (const i of range(3)) e.block(cu, 0.3 + i * 0.3, 0.35 + i * 0.3, LE, T, -0.08, 0, 'lrk')
    mould(cu, [[x2, yb], [SE[0] - 0.07, yb]], hi ? [[0, AW - 0.14], [0.22, AW - 0.06], [0.34, AW + 0.04], [0.34, AW + 0.18], [-0.2, AW + 0.2]] : [[0, AW - 0.14], [0.34, AW], [0.34, AW + 0.18], [-0.2, AW + 0.2]])
  }
  const yr = 0.2, E = SE[0], top = (x: number): number => (x < -12.7 ? RI - (-12.7 - x) * 0.98 : RI)
  {
    // plateau, south slope, west slope; the walls of the yard side climb with the roof
    const nn = (x: number): number => (x < -3.73 ? 3.08 + ((x + 17.14) / 13.41) * 0.61 : x < 2.84 ? 3.69 + ((x + 3.73) / 6.57) * 0.52 : 2.46), NE: XY = [13.97, 2.51], E0: XY = [14.35, -4.41]
    const zs = AW + 0.15, k = (RI - zs) / (yr - yb), y17 = (z: number) => yb + (z - zs) / k
    poly(gr, [[-12.7, yr, RI], [14.1, yr, RI], [E, yb, zs], [x2, yb, zs]], [0, -1, 1]); poly(gr, [[x2, yb, zs], [x2, yb, 17.0], [-14, -3.2, 17.0], [-12.7, yr, RI]], [-0.6, -1, 1.2])
    poly(gr, [[-12.7, yr, RI], [-3.73, yr, RI], [-3.73, 3.69, RI], [-12.7, nn(-12.7), RI]], UP); poly(gr, [[-3.73, yr, RI], [2.84, yr, RI], [2.84, 4.21, RI], [-3.73, 3.69, RI]], UP); poly(gr, [[2.84, yr, RI], [14.1, yr, RI], [13.97, 2.51, RI], [2.84, 2.44, RI]], UP)
    poly(gr, [[-12.7, yr, RI], [-12.7, nn(-12.7), RI], [-16.65, 3.1, top(-16.65)], [-16.0, -0.3, top(-16.0)]], [-1, 0, 1]); poly(gr, [[-12.7, yr, RI], [-16.0, -0.3, top(-16)], [-15.0, -2.2, 18.2], [-14, -3.2, 17.0]], [-1, -1, 1]); poly(gr, [[-16.65, 3.1, top(-16.65)], [-16.0, -0.3, top(-16)], [-15.9, -0.3, 17.0], [-16.6, 3.1, 17.0]], [-1, 0, 0]); poly(gr, [[-16.0, -0.3, top(-16)], [-15.0, -2.2, 18.2], [-15, -2.2, 17], [-15.9, -0.3, 17]], [-1, -0.6, 0])
    poly(gr, [[-13.2, -2.2, 17.02], [-15, 3.05, 17.02], [-16.8, 3.05, 17.02], [-15.6, -2.5, 17.02], [-14.9, -3.6, 17.02], [-13.3, -4.35, 17.02], [x2 + 0.02, -4.35, 17.02], [x2 + 0.02, -3, 17.02]], UP); poly(tg, [[x2 - 0.05, -4.45, LE], [x2 - 0.05, yb + 0.15, LE], [x2 - 0.05, yb + 0.15, 17.02], [x2 - 0.05, -4.45, 17.02]], [1, 0, 0]) // gutter behind the parapets
    const wall = (a: XY, b: XY, q: V3[], p = gr) => poly(p, [...q, [...b, 0], [...a, 0]], face(a, b).n)
    wall([-3.73, 3.69], NW, [[...NW, 17.5], [-16.65, nn(-16.65), 17.5], [-16.65, nn(-16.65), top(-16.65)], [-12.7, nn(-12.7), RI], [-3.73, 3.69, RI]].reverse() as V3[])
    wall([2.84, 4.21], [-3.73, 3.69], [[2.84, 4.21, RI], [-3.73, 3.69, RI]]); wall([2.84, 2.44], [2.84, 4.21], [[2.84, 2.44, RI], [2.84, 4.21, RI]]); wall([7.13, 2.44], [2.84, 2.44], [[7.13, 2.44, RI], [2.84, 2.44, RI]])
    poly(gr, [[...SE, 0], [...E0, 0], [...NE, 0], [...NE, RI], [14.1, yr, RI], [E, yb, zs], [E, yb, LE], [...SE, LE]], [1, 0, 0]); void y17
    // parapet strips along the party walls
    for (const [a, b, w] of [[[-12.7, nn(-12.7)], [-3.73, 3.69], 0.25], [[-3.73, 3.69], [2.84, 4.21], 0.25]] as [XY, XY, number][]) face(b, a).block(tg, 0, face(b, a).w, RI, RI + 0.22, -w, 0, 'lrtk')
    face([14.1, yr], [13.97, 2.5]).block(tg, 0, 2.3, RI, RI + 0.22, -0.25, 0, 'lrtk')
  }
  const dormer = (m: number) => { // three lights in a brown front under a flat arch, seamed metal cheeks
    const f = face([m - 1.45, -3.35], [m + 1.45, -3.35]), z0 = 18.5, z1 = 21.15, n = hi ? 8 : 4, tp = range(n + 1).map((i): XY => { const t = (i / n) * 2 - 1; return [1.45 + t * 1.6, z1 + 0.05 + 0.5 * (0.5 + 0.5 * Math.cos(t * Math.PI))] })
    f.wall(ox, 0, 2.9, z0, z1, hi ? [{ c: 1.45, w: 2.0, b: z0 + 0.75, t: z1 - 0.2, dep: 0.16 }] : []); if (hi) for (const k of [-1, 1]) f.block(ox, 1.45 + k * 0.34 - 0.06, 1.45 + k * 0.34 + 0.06, z0 + 0.75, z1 - 0.2, -0.16, -0.02, 'lr'); else f.block(wi, 0.45, 2.45, z0 + 0.75, z1 - 0.2, 0, 0.1, 'lrt')
    for (const [s, e] of [[0, -1], [2.9, 1]]) poly(gr, [f.P(s, z0, 0), f.P(s, z1, 0), f.P(s, z1, -2.5), f.P(s, z0, -0.2)], [e, 0, 0])
    f.prism(ox, [[1.45, z1], ...[...tp].reverse().map(([s, z]): XY => [s, z - 0.02]), [0, z1]].slice(0) as XY[], -0.1, 0, false, [1.45, z1 + 0.05]); tp.slice(1).forEach((b, i) => { const a = tp[i], sl = (b[1] - a[1]) / (b[0] - a[0]); poly(cu, [f.P(...a, -3.6), f.P(...b, -3.6), f.P(...b, 0.16), f.P(...a, 0.16)], [-sl, 0, 1]); poly(cu, [f.P(a[0], a[1] - 0.12, 0.16), f.P(b[0], b[1] - 0.12, 0.16), f.P(...b, 0.16), f.P(...a, 0.16)], f.n); poly(cu, [f.P(a[0], a[1] - 0.12, -2.5), f.P(b[0], b[1] - 0.12, -2.5), f.P(b[0], b[1] - 0.12, 0.16), f.P(a[0], a[1] - 0.12, 0.16)], [sl, 0, -1]) })
    for (const [q, e] of [[tp[0], -1], [tp[n], 1]] as [XY, number][]) poly(cu, [f.P(q[0], q[1] - 0.12, -3.6), f.P(q[0], q[1] - 0.12, 0.16), f.P(q[0], q[1], 0.16), f.P(q[0], q[1], -3.6)], [e, 0, 0])
  }
  for (const m of bays.slice(1).map(([l, r]) => B[0] + (l + r) / 2)) dormer(m)
  if (hi) for (const i of range(26)) { const x = -8 + i * 0.86; if (bays.slice(1).some(([l, r]) => Math.abs(B[0] + (l + r) / 2 - x) < 1.7)) continue; limb(gr, [[x, yb + 0.1, AW + 0.28], [x, yr, RI + 0.04]], [0.05, 0.05], 3) } // standing seams
  { // chimney at the north end of the west front
    const x = -15.9, y = 2.35, b = (w: number, d: number, z: number): V3[] => [[x - w, y - d, z], [x + w, y - d, z], [x + w, y + d, z], [x - w, y + d, z]]; ox.loft([b(0.32, 0.5, 18.3), b(0.32, 0.5, 20.3)]); cu.loft([b(0.32, 0.5, 20.3), b(0.46, 0.64, 20.36), b(0.46, 0.64, 20.5), b(0.36, 0.52, 20.62)]); poly(cu, b(0.36, 0.52, 20.62), UP)
  }
  { // stair tower on the yard: slit windows in pairs, a box for the lift on top
    const q: XY[] = [[12.9, 5.4], [12.03, 8.13], [5.62, 6.63], [5.65, 5.16], [6.22, 4.76], [7.16, 4.67], [7.13, 2.44]], T = 22.8
    for (const i of range(6)) { const f = face(q[i], q[i + 1]), wide = f.w > 5; f.wall(tw, 0, f.w, 0, T, []); if (wide) for (const fl of range(6)) for (const c of [f.w * 0.5, f.w * 0.72]) for (const j of hi ? [-0.22, 0.22] : [0]) f.block(wi, c + j - (hi ? 0.13 : 0.3), c + j + (hi ? 0.13 : 0.3), 2.2 + fl * 3.5, 4.2 + fl * 3.5, 0, 0.08, hi ? 'lrtb' : 'lr') }
    { const f = face([13.97, 2.51], [12.9, 5.4]); f.wall(tw, 0, f.w, 0, T, []) }
    const r: V3[] = [[13.97, 2.46, T], [12.9, 5.4, T], [12.03, 8.13, T], [5.62, 6.63, T], [7.16, 4.67, T], [7.13, 2.44, T]]; for (let i = 1; i < 5; i++) poly(gr, [r[0], r[i], r[i + 1]], UP); poly(gr, [[5.62, 6.63, T], [5.65, 5.16, T], [6.22, 4.76, T], [7.16, 4.67, T]], UP); face([7.13, 2.44], [13.97, 2.46]).wall(tw, 0, 6.84, RI, T, [])
    const b = (z: number): V3[] => [[8.0, 1.6, z], [10.6, 1.6, z], [10.6, 6.9, z], [7.6, 6.2, z]]; gr.loft([b(RI), b(24.92)]); poly(gr, b(24.92), UP); mould(cu, b(0).map(([x, y]): XY => [x, y]), [[0, 24.7], [0.1, 24.72], [0.1, 24.92], [0, 24.93]], true)
  }

  // ---------------------------------------------------------------- the pagoda turret
  {
    const X = -12.6, Y = -0.8, t0 = rad(22.5), at = (r: number, k: number, z: number): V3 => [X + r * Math.cos(t0 + (k * Math.PI) / 4), Y + r * Math.sin(t0 + (k * Math.PI) / 4), z], L = (p: Part, q: XY[]) => lathe(p, X, Y, q, 8, t0, true)
    const ridge = (p: Part, q: XY[], r: number) => { for (const k of range(8)) limb(p, q.map(([a, z]) => at(a, k, z)), q.map(() => r), hi ? 5 : 3) }
    const base: XY[] = hi ? [[3.42, 16.6], [3.3, 17.0], [2.85, 18.1], [2.5, 19.2], [2.26, 20.4], [2.12, 21.5], [2.1, 22.1]] : [[3.42, 16.6], [2.5, 19.2], [2.1, 22.1]]
    L(tx, base); if (hi) ridge(ox, base, 0.075)
    if (hi) for (const i of range(16)) { const z = 17.5 + i * 0.29, j = base.findIndex((b) => b[1] > z), a = base[j - 1], b = base[j], r = a[0] + ((b[0] - a[0]) * (z - a[1])) / (b[1] - a[1]); L(tx, [[r - 0.02, z], [r + 0.045, z + 0.02], [r - 0.02, z + 0.1]]) } // courses of glazed tiles
    L(tc, hi ? [[2.05, 21.95], [2.3, 22.0], [2.62, 22.28], [2.72, 22.32], [2.72, 22.5], [2.64, 22.56], [1.6, 22.58]] : [[2.05, 21.95], [2.7, 22.3], [2.7, 22.54], [1.6, 22.58]])
    // gallery: eight posts with curled heads, rails and bars
    const oct = range(8).map((k) => at(2.62, k, 0)), sides = oct.map((a, k) => face([a[0], a[1]], [oct[(k + 1) % 8][0], oct[(k + 1) % 8][1]]))
    sides.forEach((f, k) => {
      for (const [z0, z1] of hi ? [[22.64, 22.7], [23.3, 23.35], [23.5, 23.58]] : [[23.48, 23.58]]) f.block(cu, 0.06, f.w - 0.06, z0, z1, -0.07, 0, hi ? 'tbk' : 'tk'); const n = hi ? 9 : 3; for (const i of range(n - 1)) { const s = (f.w * (i + 1)) / n, w = hi ? 0.018 : 0.03; f.block(cu, s - w, s + w, 22.56, 23.5, -0.055, -0.01, 'lrk') }
      limb(cu, hi ? [at(2.58, k, 22.5), at(2.56, k, 23.55), at(2.62, k, 23.72)] : [at(2.58, k, 22.5), at(2.58, k, 23.7)], hi ? [0.1, 0.075, 0.05] : [0.09, 0.06], hi ? 6 : 3)
    })
    // lantern: eight brown posts, windows with ogee heads
    const r = 1.78, ob = range(8).map((k) => at(r, k, 0)), zb = 22.55, zt = 25.1
    ob.forEach((a, k) => {
      const f = face([a[0], a[1]], [ob[(k + 1) % 8][0], ob[(k + 1) % 8][1]]), w = f.w, c = w / 2, h = w / 2 - 0.16, zs = 24.35
      poly(wi, [f.P(0.05, zb, -0.1), f.P(w - 0.05, zb, -0.1), f.P(w - 0.05, zt - 0.12, -0.1), f.P(0.05, zt - 0.12, -0.1)], f.n)
      f.block(ox, 0, 0.16, zb, zt, -0.1, 0.03, 'r'); f.block(ox, w - 0.16, w, zb, zt, -0.1, 0.03, 'l'); f.block(ox, 0.16, w - 0.16, zb, zb + 0.28, -0.1, 0.03, 't')
      const og: XY[] = hi ? [[h, 0], [h * 0.93, 0.18], [h * 0.68, 0.3], [h * 0.36, 0.36], [h * 0.14, 0.44], [0, 0.56]] : [[h, 0], [h * 0.6, 0.32], [0, 0.54]]
      for (const j of [-1, 1]) og.slice(1).forEach((b, i) => { const q = og[i]; poly(ox, [f.P(c + j * q[0], zs + q[1], 0.03), f.P(c + j * b[0], zs + b[1], 0.03), f.P(c + j * b[0], zt, 0.03), f.P(c + j * q[0], zt, 0.03)], f.n); if (hi) poly(ox, [f.P(c + j * q[0], zs + q[1], 0.03), f.P(c + j * b[0], zs + b[1], 0.03), f.P(c + j * b[0], zs + b[1], -0.1), f.P(c + j * q[0], zs + q[1], -0.1)], [-f.u[0] * j, -f.u[1] * j, -1]) })
      if (hi) { f.block(ox, 0.16, w - 0.16, 23.62, 23.7, -0.1, 0, 'tb'); f.block(ox, c - 0.03, c + 0.03, zb + 0.28, 23.62, -0.1, -0.03, 'lr'); limb(ox, [at(r + 0.02, k, zb), at(r + 0.02, k, zt)], [0.1, 0.1], 6); for (const z of [24.3, 24.65]) egg(ox, at(r + 0.04, k, z), [0.15, 0.15, 0.06], 6, 3) }
    })
    // eaves with horns and hanging lamps
    L(tx, [[1.5, 24.95], [1.95, 25.02], [1.95, 25.2]]); L(tc, hi ? [[1.9, 25.16], [2.15, 25.24], [2.36, 25.42], [2.46, 25.46], [2.46, 25.62], [2.2, 25.74], [1.75, 26.1], [1.4, 26.55]] : [[1.9, 25.16], [2.44, 25.44], [2.46, 25.62], [1.4, 26.55]])
    for (const k of range(8)) {
      limb(cu, hi ? [at(1.9, k, 25.95), at(2.3, k, 25.72), at(2.55, k, 25.72), at(2.76, k, 25.9), at(2.86, k, 26.1), at(2.8, k, 26.2)] : [at(1.9, k, 25.9), at(2.45, k, 25.66), at(2.86, k, 26.14)], hi ? [0.1, 0.12, 0.11, 0.09, 0.07, 0.05] : [0.1, 0.12, 0.05], hi ? 6 : 3)
      const q = at(2.82, k, 0), n = hi ? 7 : 4; if (hi) limb(cu, [[q[0], q[1], 26.08], [q[0], q[1], 25.82]], [0.02, 0.02], 3)
      lathe(cu, q[0], q[1], hi ? [[0.02, 25.86], [0.07, 25.82], [0.09, 25.62], [0.11, 25.45], [0.15, 25.38], [0.13, 25.34]].reverse() as XY[] : [[0.14, 25.34], [0.03, 26.0]], n); egg(cr, [q[0], q[1], 25.31], [0.125, 0.125, 0.13], n, hi ? 5 : 3)
    }
    // spire of glazed tiles, copper cap, sun
    const sp: XY[] = hi ? [[1.42, 26.5], [1.08, 27.05], [0.8, 27.8], [0.55, 28.8], [0.33, 29.8]] : [[1.42, 26.5], [0.85, 27.7], [0.33, 29.8]]; L(tx, sp); if (hi) ridge(ox, sp, 0.07)
    if (hi) for (const i of range(11)) { const z = 26.75 + i * 0.27, j = sp.findIndex((b) => b[1] > z), a = sp[j - 1], b = sp[j], q = a[0] + ((b[0] - a[0]) * (z - a[1])) / (b[1] - a[1]); L(ox, [[q - 0.02, z], [q + 0.04, z + 0.02], [q - 0.03, z + 0.09]]) }
    L(cu, hi ? [[0.36, 29.72], [0.5, 29.86], [0.5, 30.06], [0.43, 30.1], [0.43, 30.24], [0.28, 30.36], [0.12, 30.4], [0.1, 30.5], [0.2, 30.56], [0.2, 30.64], [0.08, 30.72], [0.05, 31.0], [0, 31.0]] : [[0.36, 29.72], [0.5, 29.86], [0.43, 30.24], [0.1, 30.42], [0.07, 31.0], [0, 31.0]])
    const th = rad(am), n = [Math.cos(th), Math.sin(th)], f = face([X - n[1] * -1 * -1 - 0, Y + n[0] * -1 * -1 - 0], [X + n[1] * -1, Y + n[0]]), F0 = face([X + n[1], Y - n[0]], [X - n[1], Y + n[0]]), zc = 31.4, c = 1, D = 0.07; void f
    const ring = (ra: number, rb: number, a: number, b: number, m: number, d: number) => { for (const i of range(m)) { const u = a + ((b - a) * i) / m, v = a + ((b - a) * (i + 1)) / m, q = (r: number, t: number): XY => [c + r * Math.cos(t), zc + r * Math.sin(t)]; F0.prism(cr, [q(ra, u), q(rb, u), q(rb, v), q(ra, v)], -d, d) } }
    { const m = hi ? 18 : 10, q = range(m).map((i): XY => [c + 0.42 * Math.cos((2 * Math.PI * i) / m), zc + 0.42 * Math.sin((2 * Math.PI * i) / m)]); F0.prism(cr, q, -D, D, true, [c, zc]) }
    for (const [a, b] of [[20, 72], [108, 160], [200, 262], [278, 340]]) ring(0.54, 0.63, rad(a), rad(b), hi ? 6 : 3, 0.035)
    for (const k of [-1, 1]) for (const [u, l, h] of [[0.13, 0.78, 0.055], [0, 0.88, 0.07], [-0.13, 0.78, 0.055]]) F0.prism(cr, [[c + k * 0.4, zc + u * 0.8 - h * 0.6], [c + k * l, zc + u * 1.5 - h], [c + k * l, zc + u * 1.5 + h], [c + k * 0.4, zc + u * 0.8 + h * 0.6]], -0.05 - Math.abs(u) * 0.3, 0.05 + Math.abs(u) * 0.3)
    for (const [a, l] of [[74, 0.76], [90, 0.92], [106, 0.76]]) { const u = rad(a), v: XY = [-Math.sin(u), Math.cos(u)], q = (r: number, w: number): XY => [c + r * Math.cos(u) + v[0] * w, zc + r * Math.sin(u) + v[1] * w]; F0.prism(cr, [q(0.38, -0.05), q(l, -0.02), q(l, 0.02), q(0.38, 0.05)], -0.04, 0.04) }
    for (const a of [-82, -98]) { const u = rad(a); limb(cr, [F0.P(c + 0.4 * Math.cos(u), zc + 0.4 * Math.sin(u), 0), F0.P(c + 0.6 * Math.cos(u), zc + 0.6 * Math.sin(u), 0)], [0.03, 0.03], 4) }
  }
  return [
    { part: cr, after: tw, material: finish('leipzig-riquet-cream-stone', 0xe6d8c2) }, { part: gr, after: tg, material: finish('leipzig-riquet-granite', 0xb0aca5) }, { part: ox, after: tx, material: finish('leipzig-riquet-oxblood', 0x67443d) },
    { part: cu, after: tc, material: finish('leipzig-riquet-copper', 0x55605c) }, { part: bl, material: finish('leipzig-riquet-blue-mosaic', 0x587eac) }, { part: wi, material: { ...PALETTE.window, color: 0x4a5258 } }, { part: li, material: finish('neon-lantern', 0xe8c583, 0.6) },
  ]
}
if (import.meta.main) await write('leipzig-riquethaus', 'Riquethaus', build, /^window|^neon/)
