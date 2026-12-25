/**
 * Schloss Albrechtsberg, Dresden (Adolf Lohse, 1850-54), procedural model, low and detail GLB.
 *   bun generators/dresden-schloss-albrechtsberg.ts
 *
 * Frame: x east, y north (turned 4.25 deg clockwise from true north, the bearing of the side walls in OSM), z up, metres.
 * Anchor on the palace's axis of symmetry: 13.7942183, 51.0648058. y = 0 is 147.75 m a.s.l., the lowest ground at the building
 * (the west side), in DGM1 and in the map's terrain alike (they agree within 0.3 m round the palace). The north forecourt lies at
 * 0.2-1.0, the south garden at 1.1-1.4, the park east of the raised terrace at 5.7.
 *
 * SOURCES
 * - OSM: way/23246768 (palace) and way/388559645 (the raised east terrace, built against it). Plan measured from them.
 * - GeoSN DOM1, DGM1, LoD2, DOP20 (https://www.geodaten.sachsen.de/, DL-DE-BY-2.0). DOM1 gives: cornice 20.4, parapet 22.5, central
 *   roof 21.2-22.4, corner decks 14.1 and their parapets 15.2, tower eaves 33.3, bay roof 18.0-18.5, portal canopy 6.4, terrace 7.25.
 *   LoD2 is wrong about the corner blocks (12.0) and draws the roof as one gable; DOM1 and the photos were followed.
 * - Photos, Wikimedia Commons (File:...): 'Schloss Albrechtsberg Dresden 2024 Luftbild Toni Klemm 2500px.jpg' (Toniklemm, CC BY-SA 4.0):
 *   south front, all heights and window axes there; 'Schloss Albrechtsberg Dresden 1.jpg', '... 2.jpg', '... 3.jpg'
 *   (Ricardalovesmonuments, CC BY-SA 4.0): north, east, south-east; 'Dresden-Albrechtsberg-gp.jpg', 'Dresden-Albrechtsberg-Winter.jpg'
 *   (Kolossos, CC BY 3.0); 'Schloss Albrechtsberg Dresden 001.jpg', '... 002.jpg' (MatthiasKabel, CC BY-SA 3.0);
 *   'Schloss Albrechtsberg - DSC09168.JPG', '-DSC09170', '-DSC09173', '-DSC09175', '-DSC09178' (Daderot, CC0);
 *   'Schloss-Albrechtsberg-Fassade-Süden.jpg' (Sastognuti, CC BY-SA 3.0);
 *   '31426-Dresden-1994-Schloß Albrechtsberg Nacht Vollbild-Brück & Sohn Kunstverlag.jpg' (Frank Höhler, CC BY-SA 4.0): night.
 *
 * MEASURED: plan, roof and deck heights. SCALED FROM PHOTOS: storey heights, window axes and sizes, portico, bay, aedicules, belvederes.
 * ESTIMATED: the west side (no straight photo; drawn from oblique views after the east side, without its doors), depth of the
 * drive-through in the north-east block (its south gate is drawn shut), bridge at the south-east corner beyond its arch, step counts.
 * INVENTED: which stones differ in tone; figure poses are simplified. LEFT OUT: the south parterre and its wall (27 m away, map
 * terrain), colonnade, pavilions, Roman bath, gatehouses, basins and ramps on the north, the wooden pergola to the west, flags,
 * lamps, umbrellas. NIGHT: windows and portal glow (1994 photo); no permanent floodlighting is shown, so none is drawn.
 */
import { Part, type V3 } from './mesh'
import { finish, PALETTE } from './palette'
import { archShape, discShape, face, type Face, makeKit, offsetLine, type Open, poly, rect, rectShape, writeModel, type XY } from './dresden-semperoper'

const G = { north: 0.2, south: 1.35, east: 5.7, deck: 7.25 }
/** Heights: string courses, cornice, parapet; the corner blocks; the towers. */
const Z = { band: 6.95, sill: 8.35, arch: 18.75, corU: 19.55, cor: 20.35, base: 21.15, rail: 22.45, bCorU: 13.45, bCor: 14.05, bRail: 15.2, meander: 25.25, bel: 26.05, pil: 27.1, ent: 31.3, eave: 33.3 }

export function build(hi: boolean) {
  const K = makeKit(hi)
  const stone = new Part(), pale = new Part(), dark = new Part(), roof = new Part(), win = new Part(), red = new Part()
  let seed = 7
  const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647

  type Rect = [number, number, number, number, 1?]
  /** Ashlar over s0..s1, z0..z1: courses with soft joints, broken round `skip` boxes [s0, s1, h0, h1]; single stones in `odd`. `ends` closes the courses at a corner (l, r) where the next wall is plain, up to the corner blocks' decks. High only. */
  function ashlar(part: Part, odd: Part | null, F: Face, s0: number, s1: number, z0: number, z1: number, skip: Rect[], o: { course?: number; share?: number; d?: number; ends?: string } = {}) {
    if (!hi) return
    const n = Math.max(1, Math.round((z1 - z0) / (o.course ?? 1.45))), c = (z1 - z0) / n
    for (let k = 0; k < n; k++) {
      const h0 = z0 + k * c, h1 = h0 + c
      let free: XY[] = [[s0, s1]]
      for (const [a, b, p, q] of skip) if (q > h0 + 0.02 && p < h1 - 0.02) free = free.flatMap(([u, v]: XY): XY[] => (b <= u || a >= v ? [[u, v]] : ([[u, a], [b, v]] as XY[]).filter(([x, y]: XY) => y - x > 0.12)))
      for (const [u, v] of free) {
        const cuts: Array<[number, number, Part]> = []
        let at = u
        if (odd && v - u > 1.6) while (rnd() < (o.share ?? 0.2) && v - at > 2.2) {
          const g = at + 0.3 + rnd() * Math.max(0, v - at - 2), w = 0.9 + rnd() * 0.9
          if (g + w > v - 0.4) break
          cuts.push([at, g, part], [g, g + w, odd]); at = g + w
        }
        cuts.push([at, v, part])
        const cl = h0 < Z.bCor && !!o.ends?.includes('l'), cr = h0 < Z.bCor && !!o.ends?.includes('r') // open ends run 6 cm on to meet the courses round the corner
        for (const [a, b, p] of cuts) stoneRow(p, F, a === 0 && !cl ? -0.06 : a, b === F.L && !cr ? F.L + 0.06 : b, h0 + 0.035, h1 - 0.035, 0.06, (a === 0 && cl) || skip.some((q: Rect) => q[4] === 1 && Math.abs(q[1] - a) < 1e-6), (b === F.L && cr) || skip.some((q: Rect) => q[4] === 1 && Math.abs(q[0] - b) < 1e-6))
      }
    }
  }
  /** A box on a face. Shallow relief shares each corner between its faces (half the bytes, soft edges); deep or free boxes keep hard ones. */
  function fb(part: Part, F: Face, s0: number, s1: number, h0: number, h1: number, d0: number, d1: number, skip = '') {
    if (!skip.includes('k') || d1 - d0 > 0.6) { K.fbox(part, F, s0, s1, h0, h1, d0, d1, skip); return }
    const at: Array<[number, number, number, number, string]> = [[s0, h0, -1, -1, 'b'], [s1, h0, 1, -1, 'r'], [s1, h1, 1, 1, 't'], [s0, h1, -1, 1, 'l']], q = Math.SQRT1_2
    const f = at.map(([s, h]) => F.P(s, h, d1)), w = at.map(([s, h]) => F.P(s, h, d0)), n = at.map(([, , t, u]): V3 => [t * q * F.t[0], t * q * F.t[1], u * q])
    const t = (A: V3, B: V3, C: V3, m: V3[]) => part.tri(A, B, C, undefined, undefined, undefined, m)
    if (!skip.includes('f')) { t(f[0], f[1], f[2], [F.N, F.N, F.N]); t(f[0], f[2], f[3], [F.N, F.N, F.N]) }
    for (let i = 0; i < 4; i++) { const j = (i + 1) % 4; if (!skip.includes(at[i][4])) { t(w[i], w[j], f[j], [n[i], n[j], F.N]); t(w[i], f[j], f[i], [n[i], F.N, F.N]) } }
  }
  /** Modillions and dentils: small blocks along a line under a cornice. High only. */
  function teeth(part: Part, line: XY[], z0: number, z1: number, d0: number, d1: number, pitch: number, wd: number) {
    if (!hi) return
    for (let i = 0; i < line.length - 1; i++) {
      const F = face(line[i], line[i + 1]), n = Math.max(1, Math.round(F.L / pitch))
      for (let k = 0; k < n; k++) { const s = ((k + 0.5) * F.L) / n; fb(part, F, s - wd / 2, s + wd / 2, z0, z1, d0, d1, 'kt') }
    }
  }
  /** One course of ashlar d proud, its joints as soft bevels above and below; its ends closed only where no surround hides them. */
  function stoneRow(part: Part, F: Face, a: number, b: number, h0: number, h1: number, d: number, ea: boolean, eb: boolean) {
    const q = Math.SQRT1_2, P = F.P, up: V3 = [0, 0, q], dn: V3 = [0, 0, -q], t = (A: V3, B: V3, C: V3, n: V3[]) => part.tri(A, B, C, undefined, undefined, undefined, n)
    const f = [P(a, h0, d), P(b, h0, d), P(b, h1, d), P(a, h1, d)], w = [P(a, h0), P(b, h0), P(b, h1), P(a, h1)]
    t(f[0], f[1], f[2], [F.N, F.N, F.N]); t(f[0], f[2], f[3], [F.N, F.N, F.N])
    t(w[0], w[1], f[1], [dn, dn, F.N]); t(w[0], f[1], f[0], [dn, F.N, F.N]); t(f[3], f[2], w[2], [F.N, F.N, up]); t(f[3], w[2], w[3], [F.N, up, up])
    const zt = (ea && a === 0) || (eb && b === F.L) ? Math.min(h1, Z.bCor + 0.03) : h1 // corner ends stop at the decks, where the next wall's own courses begin
    if (ea) poly(part, [w[0], f[0], P(a, zt, d), P(a, zt)], [-F.t[0], -F.t[1], 0]); if (eb) poly(part, [w[1], f[1], P(b, zt, d), P(b, zt)], [F.t[0], F.t[1], 0])
  }
  const S = (F: Face, x: number, y: number) => (x - F.a[0]) * F.t[0] + (y - F.a[1]) * F.t[1]
  /** The bars of a sash window in its recess. */
  const sash = (F: Face, s: number, w: number, h0: number, h1: number, d: number, bars: number[]) => {
    if (!hi) return
    fb(red, F, s - 0.05, s + 0.05, h0, h1, d, d + 0.08, 'ktb')
    for (const h of bars) fb(red, F, s - w / 2, s + w / 2, h - 0.05, h + 0.05, d, d + 0.08, 'klr')
  }
  type W = { s: number; w: number; h0: number; h1: number; kind: 'plain' | 'hood' | 'shutter' | 'cellar' | 'bare' }
  const opens = (ws: W[]): Open[] => ws.map((q: W): Open => ({ shape: rectShape(q.s, q.w, q.h0, q.h1), depth: q.kind === 'cellar' ? 0.3 : 0.38, back: win, flat: false }))
  const boxes = (ws: W[]): Rect[] => ws.map((q: W): Rect => { const m = q.kind === 'cellar' ? 0.14 : 0.24; return [q.s - q.w / 2 - m, q.s + q.w / 2 + m, q.h0 - m, q.h1 + (q.kind === 'hood' ? 0.88 : m)] })
  /** Surround, hood, shutters and bars of a window (High), or a pale plate with the pane on it (Low). */
  function dress(F: Face, q: W) {
    const { s, w, h0, h1, kind } = q, m = kind === 'cellar' ? 0.14 : 0.24, a = s - w / 2, b = s + w / 2
    if (!hi) {
      if (kind === 'cellar') return
      if (kind !== 'shutter') fb(pale, F, a - m, b + m, h0 - (kind === 'hood' ? 0 : m), h1 + (kind === 'hood' ? 0.55 : m), 0, 0.07, 'kbtlr')
      K.fpoly(win, F, rectShape(s, w, h0, h1), kind === 'shutter' ? 0.07 : 0.14)
      if (kind === 'hood') fb(pale, F, a - 0.5, b + 0.5, h1 + 0.5, h1 + 0.78, 0, 0.4, 'k')
      if (kind === 'shutter') for (const g of [-1, 1]) fb(red, F, s + g * (w / 2 + 0.33) - 0.3, s + g * (w / 2 + 0.33) + 0.3, h0, h1, 0, 0.1, 'kbtlr')
      return
    }
    const t = 0.1
    fb(pale, F, a - m, a, h0, h1 + m, 0, t, 'kb'); fb(pale, F, b, b + m, h0, h1 + m, 0, t, 'kb'); fb(pale, F, a, b, h1, h1 + m, 0, t, 'klrt')
    fb(pale, F, a - m - 0.06, b + m + 0.06, h0 - m, h0, 0, kind === 'cellar' ? t : 0.2, kind === 'cellar' ? 'kb' : 'k')
    if (kind === 'cellar') return
    sash(F, s, w, h0, h1, -0.38, h1 - h0 > 2.4 ? [h0 + (h1 - h0) * 0.36, h0 + (h1 - h0) * 0.7] : [h0 + (h1 - h0) * 0.62])
    if (kind === 'hood') {
      fb(pale, F, a - m, b + m, h1 + m, h1 + 0.52, 0, 0.13, 'kb')
      fb(pale, F, a - 0.42, b + 0.42, h1 + 0.52, h1 + 0.66, 0, 0.3, 'kt'); fb(pale, F, a - 0.52, b + 0.52, h1 + 0.66, h1 + 0.82, 0, 0.42, 'k')
      for (const g of [-1, 1]) fb(pale, F, s + g * (w / 2 + 0.31) - 0.09, s + g * (w / 2 + 0.31) + 0.09, h1 - 0.1, h1 + 0.52, 0, 0.24, 'kt')
    }
    if (kind === 'shutter') for (const g of [-1, 1]) {
      const c = s + g * (w / 2 + 0.56)
      fb(red, F, c - 0.29, c + 0.29, h0, h1, 0.06, 0.16, 'k')
      for (let i = 0; i < 4; i++) fb(red, F, c - 0.22, c + 0.22, h0 + 0.12 + (i * (h1 - h0 - 0.2)) / 4, h0 + 0.36 + (i * (h1 - h0 - 0.2)) / 4, 0.16, 0.2, 'kt')
    }
  }
  /** One straight front: ground floor in pale rustic, plinth, a pale band, the upper wall in ashlar; windows by storey. */
  function front(a: XY, b: XY, z0: number, ws: W[], o: { top?: number; odd?: Part | null; upper?: Part; ex?: Open[]; exBox?: Rect[]; plinth?: number; low?: number; ends?: string } = {}) {
    const F = face(a, b), top = o.top ?? Z.cor - 0.1, up = o.upper ?? stone, odd = o.odd === undefined ? pale : o.odd, lo = ws.filter((q: W) => q.h0 < Z.sill), hiW = ws.filter((q: W) => q.h0 >= Z.sill)
    const ex = o.ex ?? [], bx = [...boxes(ws), ...(o.exBox ?? [])], pl = o.plinth ?? 0
    if (z0 < Z.sill) {
      K.wall(pale, F, [[0, z0], [F.L, z0], [F.L, Z.sill], [0, Z.sill]], [...opens(lo), ...ex])
      ashlar(pale, stone, F, 0, F.L, Math.max(z0, pl), Z.band, bx, { course: 1.15, share: 0.12, ends: o.ends })
      if (pl) fb(stone, F, 0, F.L, z0, pl, 0, 0.0601, 'kflrtb')
    }
    K.wall(up, F, [[0, Math.max(z0, Z.sill)], [F.L, Math.max(z0, Z.sill)], [F.L, top], [0, top]], opens(hiW))
    ashlar(up, odd, F, 0, F.L, Math.max(z0, Z.sill + 0.15), Math.min(top, o.low ?? Z.arch), bx, { ends: o.ends })
    for (const q of ws) dress(F, q)
    return F
  }
  const w = (F0: [XY, XY], x: number, y: number, ww: number, h0: number, h1: number, kind: W['kind']): W => ({ s: S(face(F0[0], F0[1]), x, y), w: ww, h0, h1, kind })

  // ===== plan =====
  const XO = 20.1, XI = 11.2, NY = 10.3, NM = 9.52, SY = -9.0, SM = -9.78, PX = 5.8
  const MAIN: XY[] = [[-XO, SY], [-XI, SY], [-XI, SM], [XI, SM], [XI, SY], [XO, SY], [XO, NY], [XI - 0.5, NY], [XI - 0.5, NM], [-XI + 0.5, NM], [-XI + 0.5, NY], [-XO, NY]]
  const GF: XY = [4.0, 5.85], F1: XY = [8.55, 11.25], F2: XY = [15.0, 16.75]
  const wing = [12.75, 15.4, 18.0]

  // ===== north front =====
  for (const g of [1, -1]) {
    const A: XY = [g > 0 ? XO : -XI + 0.5, NY], B: XY = [g > 0 ? XI - 0.5 : -XO, NY], E: [XY, XY] = [A, B]
    front(A, B, 0, wing.flatMap((x: number) => [w(E, g * x, NY, 0.95, GF[0], GF[1], 'plain'), w(E, g * x, NY, 0.98, F1[0], F1[1], 'hood'), w(E, g * x, NY, 0.92, F2[0], F2[1], 'plain')]), { ends: g > 0 ? 'l' : 'r' })
    const C: XY = [g > 0 ? XI - 0.5 : -PX, NM], D: XY = [g > 0 ? PX : -XI + 0.5, NM], H: [XY, XY] = [C, D]
    front(C, D, 0, [6.75, 9.1].flatMap((x: number) => [w(H, g * x, NM, 0.95, GF[0], GF[1], 'plain'), w(H, g * x, NM, 0.98, F1[0], F1[1], 'hood'), w(H, g * x, NM, 0.92, F2[0], F2[1], 'plain')]))
  }
  // short returns between the planes
  for (const [a, b] of [[[XI - 0.5, NY], [XI - 0.5, NM]], [[-XI + 0.5, NM], [-XI + 0.5, NY]], [[-XI, SY], [-XI, SM]], [[XI, SM], [XI, SY]]] as [XY, XY][]) front(a, b, 0, [])

  // the main wall above the bay and behind the pediment, and the offsets between the main front and the lower corner blocks
  for (const [a, b, z] of [[[-5.86, SM], [5.86, SM], 17], [[PX + 0.01, NM], [-PX - 0.01, NM], 16]] as Array<[XY, XY, number]>) { const F = face(a, b); K.fpoly(stone, F, [[0, z], [F.L, z], [F.L, Z.cor - 0.1], [0, Z.cor - 0.1]]) }
  for (const [a, b] of [[[XO, 9.8], [XO, NY]], [[-XO, NY], [-XO, 9.8]], [[XO, SY], [XO, -8.8]], [[-XO, -8.8], [-XO, SY]]] as [XY, XY][]) { const F = face(a, b); K.fpoly(pale, F, [[0, 0], [F.L, 0], [F.L, Z.sill], [0, Z.sill]]); K.fpoly(stone, F, [[0, Z.sill], [F.L, Z.sill], [F.L, 13.6], [0, 13.6]]) }

  // ===== portico =====
  {
    const PY = 11.13, LY = 10.35, F = face([PX, PY], [-PX, PY]), U = face([PX, LY], [-PX, LY]), axes = [3.05, 0, -3.05], s = (x: number) => PX - x
    const doors = axes.map((x: number): Open => ({ shape: archShape(s(x), 2.3, 1.35, 5.15, K.ARC), depth: 0.55, back: win, reveal: pale, cut: true }))
    K.wall(pale, F, [[0, 0], [F.L, 0], [F.L, Z.sill - 0.9], [0, Z.sill - 0.9]], doors)
    for (const g of [1, -1]) { // cheeks of the porch and of the pediment over it
      const Q = g > 0 ? face([PX, NM], [PX, PY]) : face([-PX, PY], [-PX, NM])
      K.fpoly(pale, Q, [[0, 0], [Q.L, 0], [Q.L, 7.45], [0, 7.45]])
      const R = g > 0 ? face([PX, NM], [PX, LY]) : face([-PX, LY], [-PX, NM])
      K.fpoly(pale, R, [[0, 7.4], [R.L, 7.4], [R.L, 16.1], [0, 16.1]])
    }
    axes.forEach((x: number) => {
      const d = -0.55
      if (hi) K.archBand(pale, F, s(x), 2.3, 5.15, 0.42, 0.1, { n: 9, gap: 0.12 })
      for (const g of [-1, 1]) { // two leaves with a pane each, under a glazed fanlight
        const c = s(x) + g * 0.575
        if (hi) {
          for (const e of [-1, 1]) fb(red, F, c + e * 0.44 - 0.13, c + e * 0.44 + 0.13, 1.35, 5.0, d, d + 0.16, 'kb')
          fb(red, F, c - 0.31, c + 0.31, 1.35, 2.3, d, d + 0.14, 'kblr'); fb(red, F, c - 0.31, c + 0.31, 4.7, 5.0, d, d + 0.14, 'klr')
        } else for (const e of [-1, 1]) fb(red, F, c + e * 0.42 - 0.16, c + e * 0.42 + 0.16, 1.35, 5.0, d, d + 0.1, 'kblr')
      }
      fb(red, F, s(x) - 1.15, s(x) + 1.15, 4.98, 5.22, d, d + 0.2, 'klr')
      if (hi) for (const a of [0.25, 0.5, 0.75]) { const q = Math.PI * a; K.limb(red, F.P(s(x), 5.2, d + 0.05), F.P(s(x) + 1.1 * Math.cos(q), 5.2 + 1.1 * Math.sin(q), d + 0.05), 0.05, 0.05, 3) }
    })
    K.run(pale, [[PX, NM], [PX, PY], [-PX, PY], [-PX, NM]], hi ? [[0, 6.85], [0.16, 7.0], [0.3, 7.2], [0.3, 7.45], [-1.4, 7.45]] : [[0, 6.95], [0.3, 7.1], [0.3, 7.45], [-1.4, 7.45]], { ends: false })
    // glass canopy on curved brackets
    const c0 = PY + 0.02, c1 = 14.4
    for (const [z, up] of [[6.72, 1], [6.6, -1]] as XY[]) poly(roof, [[-5.4, c0, z + 0.1], [5.4, c0, z + 0.1], [5.4, c1, z - 0.2], [-5.4, c1, z - 0.2]], [0, 0, up])
    poly(roof, [[-5.4, c1, 6.4], [5.4, c1, 6.4], [5.4, c1, 6.52], [-5.4, c1, 6.52]], [0, 1, 0])
    for (const g of [-1, 1]) poly(roof, [[g * 5.4, c0, 6.7], [g * 5.4, c1, 6.4], [g * 5.4, c1, 6.52], [g * 5.4, c0, 6.82]], [g, 0, 0])
    if (hi) {
      for (let i = 0; i < 24; i++) { const x = -5.17 + i * 0.4496; poly(roof, [[x - 0.17, c1, 6.42], [x + 0.17, c1, 6.42], [x, c1, 6.12]], [0, 1, 0]); poly(roof, [[x - 0.17, c1, 6.42], [x + 0.17, c1, 6.42], [x, c1, 6.12]], [0, -1, 0]) }
      for (const x of [-5.2, -1.525, 1.525, 5.2]) { K.limb(dark, [x, PY, 5.3], [x, PY + 1.7, 6.5], 0.09, 0.07, 4); K.limb(dark, [x, PY, 6.55], [x, c1 - 0.1, 6.32], 0.07, 0.07, 4) }
    }
    // the loggia: great arched windows behind four Ionic columns
    const big = axes.map((x: number): Open => ({ shape: archShape(s(x), 2.3, 7.5, 13.45, K.ARC), depth: 0.35, back: win, reveal: pale, cut: true }))
    K.wall(pale, U, [[0, 7.4], [U.L, 7.4], [U.L, 16.1], [0, 16.1]], big)
    axes.forEach((x: number) => greatWindow(U, s(x), 2.3, 7.5, 13.45, -0.35))
    if (hi) axes.forEach((x: number) => K.archBand(pale, U, s(x), 2.3, 13.45, 0.3, 0.1, { n: 8 }))
    for (const x of [4.62, 1.54, -1.54, -4.62]) {
      K.box(pale, x - 0.5, x + 0.5, PY - 0.75, PY + 0.12, 7.45, 8.6, 'b')
      K.column(pale, x, PY - 0.32, 0.36, 8.6, 15.95, { n: hi ? 12 : 4, capH: 0.35, rot: 0 })
      if (hi) for (const g of [-1, 1]) fb(pale, F, s(x) + g * 0.4 - 0.16, s(x) + g * 0.4 + 0.16, 15.5, 15.85, -0.7, 0.06, '')
      else K.box(pale, x - 0.5, x + 0.5, PY - 0.72, PY + 0.06, 15.55, 15.98, 't')
      if (hi) K.archBand(stone, face([PX, PY + 0.12], [-PX, PY + 0.12]), s(x), 0.4, 8.0, 0.1, 0.06, { n: 6 })
    }
    for (const x of axes) K.balustrade(pale, [[x - 1.05, PY - 0.3], [x + 1.05, PY - 0.3]], 7.45, 1.1, { post: 99, postW: 0, pitch: 0.34, t: 0.26 })
    // entablature and pediment
    const E: XY[] = [[PX - 0.1, NM], [PX - 0.1, PY + 0.12], [-PX + 0.1, PY + 0.12], [-PX + 0.1, NM]]
    K.run(pale, E, hi ? [[-0.9, 15.95], [0, 15.95], [0, 16.3], [0.07, 16.34], [0.07, 16.7], [0, 16.74], [0, 17.3], [0.16, 17.36], [0.45, 17.55], [0.5, 17.78], [-1.6, 17.78]] : [[-0.9, 15.95], [0, 15.95], [0, 17.25], [0.5, 17.5], [0.5, 17.78], [-1.6, 17.78]], { ends: false })
    teeth(pale, E.slice(1, 3), 17.28, 17.48, 0, 0.24, 0.3, 0.15)
    const H = face([PX + 0.45, PY + 0.62], [-PX - 0.45, PY + 0.62]), m = H.L / 2
    K.fpoly(stone, H, [[0.7, 17.7], [H.L - 0.7, 17.7], [m, 19.1]], -0.42)
    for (const g of [-1, 1]) {
      const p: XY[] = g < 0 ? [[0, 17.76], [0.75, 17.76], [m, 19.05], [m, 19.4], [0, 18.0]] : [[H.L, 17.76], [H.L, 18.0], [m, 19.4], [m, 19.05], [H.L - 0.75, 17.76]]
      K.extrude(pale, H, p, -0.45, 0)
    }
    const y1 = PY + 0.62
    for (const g of [-1, 1]) poly(roof, [[0, y1 - 0.45, 19.4], [g * (PX + 0.45), y1 - 0.45, 18.0], [g * (PX + 0.45), NM, 18.0], [0, NM, 19.4]], [g * 0.24, 0, 1])
    for (const g of [-1, 1]) poly(pale, [[g * (PX + 0.45), y1, 17.76], [g * (PX + 0.45), NM, 17.76], [g * (PX + 0.45), NM, 18.0], [g * (PX + 0.45), y1, 18.0]], [g, 0, 0])
    // the carved tympanum: arms between scrolls
    if (hi) {
      K.lump(pale, 0, PY + 0.24, 18.35, 0.42, 0.16, 0.5, 0, 8, 4)
      for (const g of [-1, 1]) for (const [x, r] of [[0.95, 0.3], [1.65, 0.26], [2.3, 0.21], [2.9, 0.16], [3.4, 0.12]]) { K.archBand(pale, face([PX, PY + 0.2], [-PX, PY + 0.2]), s(g * x), r, 17.9 + r * 0.55, 0.1, 0.12, { n: 6 }); K.lump(pale, g * (x + 0.05), PY + 0.24, 17.86 + r * 0.5, 0.13, 0.09, 0.12, 0, 5, 3) }
    } else fb(pale, H, m - 1.6, m + 1.6, 17.78, 18.35, -0.42, -0.3, 'kb')
    // porch floor and step
    K.run(stone, [[PX, NM], [PX, PY], [-PX, PY], [-PX, NM]], [[0.9, 0], [0.9, 1.2], [0.5, 1.2], [0.5, 1.35], [0, 1.35]], { ends: false })
  }
  /** A three-light arched window: pale mullions, two transoms, the light band with gilt rosettes, a ray fanlight. */
  function greatWindow(F: Face, s: number, ww: number, z0: number, sp: number, d: number) {
    const t1 = z0 + (sp - z0) * 0.62, m = ww * 0.2, b = hi ? 0.1 : 0.14
    for (const g of [-1, 1]) fb(pale, F, s + g * m - b / 2, s + g * m + b / 2, z0, sp, d, d + 0.14, 'ktb')
    for (const h of [t1, sp]) fb(pale, F, s - ww / 2, s + ww / 2, h - 0.1, h + 0.1, d, d + 0.18, 'klr')
    if (!hi) return
    const at = (h: number) => { for (const g of [-1, 1]) fb(red, F, s + g * (ww / 2 - 0.06) - 0.06, s + g * (ww / 2 - 0.06) + 0.06, z0, h, d, d + 0.1, 'ktb') }
    at(sp); fb(red, F, s - ww / 2, s + ww / 2, z0 + (t1 - z0) * 0.6, z0 + (t1 - z0) * 0.6 + 0.1, d, d + 0.1, 'klr')
    // rosettes: a gilt disc in each light of the upper band
    const zc = (t1 + sp) / 2, hh = (sp - t1) * 0.36
    for (const [c, k] of [[-ww * 0.35, 0.62], [0, 1], [ww * 0.35, 0.62]] as XY[]) {
      const P = (u: number, v: number, e: number) => F.P(s + c + u, zc + v, e), r = Math.min(ww * 0.135, hh), m = 7, R = Array.from({ length: m }, (_: unknown, i: number): V3 => P(r * k * 1.05 * Math.sin((2 * Math.PI * i) / m), r * Math.max(k, 0.8) * 1.05 * Math.cos((2 * Math.PI * i) / m), d + 0.09))
      poly(stone, R, F.N)
    }
    // fanlight
    const R = ww / 2, r0 = R * 0.46, bar = (a: number) => { const p = F.P(s + r0 * Math.cos(a), sp + r0 * Math.sin(a), d + 0.04), q = F.P(s + R * Math.cos(a), sp + R * Math.sin(a), d + 0.04); K.limb(red, p, q, 0.05, 0.05, 3) }
    for (let i = 1; i < 8; i++) bar((Math.PI * i) / 8)
    const ring = (part: Part, ra: number, rb: number, e: number) => { for (let i = 0; i < 10; i++) { const a0 = (Math.PI * i) / 10, a1 = (Math.PI * (i + 1)) / 10, P = (r: number, a: number) => F.P(s + r * Math.cos(a), sp + r * Math.sin(a), e); poly(part, [P(ra, a0), P(rb, a0), P(rb, a1), P(ra, a1)], F.N) } }
    ring(pale, r0 - 0.12, r0 + 0.02, d + 0.15); ring(red, R - 0.12, R, d + 0.12)
  }

  // ===== south front =====
  for (const g of [-1, 1]) {
    const A: XY = [g < 0 ? -XO : XI, SY], B: XY = [g < 0 ? -XI : XO, SY], E: [XY, XY] = [A, B]
    front(A, B, 0, wing.flatMap((x: number) => [w(E, g * x, SY, 0.5, 2.0, 2.55, 'cellar'), w(E, g * x, SY, 0.95, GF[0], GF[1], 'shutter'), w(E, g * x, SY, 0.98, F1[0], F1[1], 'hood'), w(E, g * x, SY, 0.92, F2[0], F2[1], 'plain')]), { ends: g < 0 ? 'l' : 'r' })
    const C: XY = [g < 0 ? -XI : 5.85, SM], D: XY = [g < 0 ? -5.85 : XI, SM], H: [XY, XY] = [C, D], pr = [7.6, 8.95]
    front(C, D, 0, pr.flatMap((x: number, i: number) => [w(H, g * x, SM, 0.45, 2.0, 2.55, 'cellar'), { ...w(H, g * x, SM, 0.92, GF[0], GF[1], 'bare') }, w(H, g * x, SM, 0.92, F2[0], F2[1], 'plain')])
      .concat(pr.map((x: number) => w(H, g * x, SM, 0.98, 8.55, 11.3, 'bare'))))
    aedicule(face(C, D), S(face(C, D), g * 8.275, SM), 1.35, 6.75, 11.35, true)
    { const F = face(C, D), c = S(F, g * 8.275, SM); for (const q of [-1, 1]) { const e = c + q * 1.76; fb(red, F, e - 0.27, e + 0.27, GF[0] + 0.05, GF[1], 0, 0.18, 'k') } fb(red, F, c - 0.17, c + 0.17, GF[0], GF[1], 0, 0.18, 'k') }
  }
  /** A double window in a small temple front: balcony, three columns, entablature, pediment. */
  function aedicule(F: Face, s: number, pitch: number, z0: number, top: number, balcony: boolean) {
    const h = pitch / 2 + 0.95, D = balcony ? 0.95 : 0.35, cw = pitch
    if (balcony) {
      fb(pale, F, s - h - 0.2, s + h + 0.2, z0, z0 + 0.32, 0, 1.3, 'k')
      if (hi) for (const c of [-1, 0, 1]) { const x = s + c * (h - 0.25); K.extrude(pale, face(F.P(x - 0.16, 0, 0).slice(0, 2) as XY, F.P(x - 0.16, 0, 1).slice(0, 2) as XY), [[0, z0], [1.1, z0], [1.05, z0 - 0.25], [0.35, z0 - 0.4], [0, z0 - 0.75]], -0.32, 0) }
      else fb(pale, F, s - h, s + h, z0 - 0.4, z0, 0, 0.7, 'kt')
      const P = (a: number, d: number) => F.P(a, 0, d).slice(0, 2) as XY
      K.balustrade(pale, [P(s - h, 0), P(s - h, 1.08), P(s + h, 1.08), P(s + h, 0)], z0 + 0.32, 1.1, { post: 1.4, postW: 0.32, pitch: 0.32, t: 0.24 })
    }
    const zc = balcony ? z0 + 1.42 : z0
    for (const c of [-1, 0, 1]) {
      const p = F.P(s + c * (h - 0.18), 0, D - 0.17)
      if (balcony) { K.box(pale, p[0] - 0.24, p[0] + 0.24, p[1] - 0.24, p[1] + 0.24, z0 + 0.32, zc, 'b'); K.column(pale, p[0], p[1], 0.17, zc, top + 0.35, { n: hi ? 8 : 4, capH: 0.4 }) }
      else K.pilaster(pale, F, s + c * (h - 0.2), 0.4, zc, top + 0.35, 0.22)
    }
    for (const c of [-1, 1]) if (balcony) { // glazing of the pair
      const x = s + (c * cw) / 2
      if (!hi) fb(pale, F, x - 0.62, x + 0.62, 8.55, top + 0.2, 0, 0.07, 'kb'), K.fpoly(win, F, rectShape(x, 0.98, 8.55, top), 0.14)
    }
    const T = top + 0.35, E = [F.P(s - h, 0, 0), F.P(s - h, 0, D), F.P(s + h, 0, D), F.P(s + h, 0, 0)].map((p: V3): XY => [p[0], p[1]])
    K.run(pale, E, hi ? [[-0.42, T], [0, T], [0, T + 0.55], [0.12, T + 0.6], [0.28, T + 0.75], [0.28, T + 0.88], [-D, T + 0.88]] : [[-0.42, T], [0, T], [0, T + 0.6], [0.28, T + 0.7], [0.28, T + 0.88], [-D, T + 0.88]], { ends: false })
    if (balcony) poly(pale, [F.P(s - h, T, 0), F.P(s + h, T, 0), F.P(s + h, T, D - 0.4), F.P(s - h, T, D - 0.4)], [0, 0, -1])
    const H = h + 0.28, z = T + 0.86, R = 0.95
    K.fpoly(stone, F, [[s - H + 0.3, z], [s + H - 0.3, z], [s, z + R - 0.2]], D + 0.06)
    for (const g of [-1, 1]) K.extrude(pale, F, g < 0 ? [[s - H, z], [s - H + 0.4, z], [s, z + R - 0.22], [s, z + R], [s - H, z + 0.12]] : [[s + H, z], [s + H, z + 0.12], [s, z + R], [s, z + R - 0.22], [s + H - 0.4, z]], 0, D + 0.28, { back: false })
    if (hi) {
      K.archBand(pale, face(F.P(0, 0, D + 0.06).slice(0, 2) as XY, F.P(F.L, 0, D + 0.06).slice(0, 2) as XY), s, 0.2, z + 0.28, 0.1, 0.08, { n: 6 })
      const q = F.P(s, 0, D + 0.1); K.lathe(dark, q[0], q[1], [[0.09, z + R - 0.05], [0.2, z + R + 0.2], [0, z + R + 0.48]], 5)
      for (const g of [-1, 1]) { const e = F.P(s + g * (H - 0.12), 0, D + 0.12); K.lathe(dark, e[0], e[1], [[0.08, z + 0.05], [0.14, z + 0.25], [0, z + 0.48]], 4) }
    }
  }

  // ===== south bay =====
  {
    const B: XY[] = [[-5.85, SM], [-5.85, -10.75], [-2.93, -13.96], [2.93, -13.96], [5.85, -10.75], [5.85, SM]], n = B.length, fl = 2.35
    for (let i = 0; i < n - 1; i++) {
      const F = face(B[i], B[i + 1]), c = F.L / 2, big = i > 0 && i < 4, mid = i === 2, dw = mid ? 1.9 : 1.35, ww = mid ? 2.9 : 2.2, sp = mid ? 12.95 : 13.1
      K.wall(pale, F, [[0, 0], [F.L, 0], [F.L, 7.0], [0, 7.0]], big ? [{ shape: rectShape(c, dw, fl, 6.0), depth: 0.4, back: win, reveal: pale }] : [])
      if (!big) { ashlar(pale, stone, F, 0, F.L, fl, 6.7, [], { course: 1.15, share: 0, ends: 'lr' }); K.fpoly(stone, F, [[0, 7], [F.L, 7], [F.L, 17.2], [0, 17.2]]); continue }
      const sw = mid ? 1.0 : 0.72
      ashlar(pale, stone, F, 0, F.L, fl, 6.7, [[c - dw / 2 - 0.12 - sw, c + dw / 2 + 0.12 + sw, 2, 6.1]], { course: 1.15, share: 0.1, ends: 'lr' })
      if (!hi) K.fpoly(win, F, rectShape(c, dw, fl, 6.0), 0.07)
      for (const g of [-1, 1]) fb(red, F, c + g * (dw / 2 + sw / 2 + 0.05) - sw / 2, c + g * (dw / 2 + sw / 2 + 0.05) + sw / 2, fl, 6.0, 0, 0.13, 'kb')
      if (hi) {
        for (const g of [-1, 1]) for (let k = 0; k < 6; k++) fb(red, F, c + g * (dw / 2 + sw / 2 + 0.05) - sw / 2 + 0.1, c + g * (dw / 2 + sw / 2 + 0.05) + sw / 2 - 0.1, fl + 0.2 + k * 0.57, fl + 0.55 + k * 0.57, 0.13, 0.17, 'kt')
        for (const g of [-1, 1]) for (const e of [0.1, dw / 2 - 0.09]) fb(red, F, c + g * e - 0.09, c + g * e + 0.09, fl, 6.0, -0.4, -0.26, 'kb')
        for (const [a, b] of [[fl, fl + 0.9], [5.0, 5.2], [5.85, 6.0]]) fb(red, F, c - dw / 2, c + dw / 2, a, b, -0.4, -0.28, 'kblr')
        fb(pale, F, c - dw / 2 - 0.05, c + dw / 2 + 0.05, 6.0, 6.25, 0, 0.12, 'k')
      }
      // the great window in its tall pale frame
      const o: Open = { shape: archShape(c, ww, 7.2, sp, K.ARC), depth: 0.4, back: win, reveal: pale, cut: true }
      K.wall(stone, F, [[0, 7.0], [F.L, 7.0], [F.L, 17.2], [0, 17.2]], [o])
      const fr = ww / 2 + (mid ? 0.95 : 0.72), fp = 0.12
      K.wall(pale, F, [[c - fr, 7.1], [c + fr, 7.1], [c + fr, 15.75], [c - fr, 15.75]], [{ ...o, depth: fp, back: null }], fp)
      for (const g of [-1, 1]) poly(pale, [F.P(c + g * fr, 7.1, 0), F.P(c + g * fr, 7.1, fp), F.P(c + g * fr, 15.75, fp), F.P(c + g * fr, 15.75, 0)], [g * F.t[0], g * F.t[1], 0])
      poly(pale, [F.P(c - fr, 15.75, 0), F.P(c + fr, 15.75, 0), F.P(c + fr, 15.75, fp), F.P(c - fr, 15.75, fp)], [0, 0, 1])
      greatWindow(F, c, ww, 7.2, sp, -0.4)
      const Q = face(F.P(0, 0, fp).slice(0, 2) as XY, F.P(F.L, 0, fp).slice(0, 2) as XY)
      if (hi) {
        K.archBand(pale, Q, c, ww + 0.1, sp, 0.24, 0.12, { n: 10 })
        for (const g of [-1, 1]) { // impost, spandrel figure and its trailing drapery, a roundel on the pier
          fb(pale, Q, c + g * (ww / 2 + 0.28) - 0.26, c + g * (ww / 2 + 0.28) + 0.26, sp - 0.22, sp, 0, 0.12, 'k')
          const p = (u: number, z: number) => Q.P(c + g * u, z, 0.1), R = ww / 2
          K.limb(pale, p(R + 0.42, sp + 0.75), p(R + 0.25, sp + R - 0.1), 0.16, 0.14, 4); K.limb(pale, p(R + 0.25, sp + R - 0.1), p(R * 0.45, sp + R + 0.45), 0.1, 0.05, 4)
          const q = p(R + 0.2, sp + R + 0.12); K.lump(pale, q[0], q[1], q[2], 0.13, 0.13, 0.16, 0, 5, 3)
          K.archBand(stone, Q, c + g * (ww / 2 + 0.4), 0.16, 10.6, 0.1, 0.06, { n: 6 })
        }
        const k = Q.P(c, sp + ww / 2 + 0.3, 0.12); K.lump(pale, k[0], k[1], k[2], 0.2, 0.2, 0.32, 0, 5, 3)
      }
      // balcony
      const bw = ww / 2 + (mid ? 0.85 : 0.55), P = (a: number, d: number) => F.P(a, 0, d).slice(0, 2) as XY
      fb(pale, F, c - bw - 0.15, c + bw + 0.15, 6.72, 7.02, 0, 1.15, 'k')
      if (hi) for (const g of [-1, 0, 1]) { const x = c + g * (bw - 0.2) - 0.17; K.extrude(pale, face(P(x, 0), P(x, 1)), [[0, 6.72], [0.95, 6.72], [0.9, 6.5], [0.3, 6.35], [0, 6.05]], -0.34, 0) }
      K.balustrade(pale, [P(c - bw, 0.02), P(c - bw, 0.95), P(c + bw, 0.95), P(c + bw, 0.02)], 7.02, 1.12, { post: mid ? 2.2 : 3.6, postW: 0.4, pitch: 0.34, t: 0.26 })
      if (hi) teeth(pale, [B[i], B[i + 1]], 17.02, 17.2, 0, 0.26, 0.3, 0.15)
    }
    K.run(pale, B, hi ? [[0, 6.6], [0.12, 6.7], [0.12, 6.95], [0, 7.0]] : [[0, 6.65], [0.12, 6.75], [0.12, 7.0]], { ends: false })
    K.run(pale, B, hi ? [[0, 15.95], [0.07, 16.0], [0.07, 16.35], [0, 16.4]] : [], { ends: false })
    K.run(pale, B, hi ? [[0, 17.1], [0.2, 17.22], [0.55, 17.32], [0.6, 17.6], [0.5, 17.6]] : [[0, 17.1], [0.6, 17.32], [0.6, 17.6], [0.5, 17.6]], { ends: false })
    const e = offsetLine(B, 0.5), a: V3 = [0, SM + 0.02, 18.6]
    for (let i = 0; i < n - 1; i++) poly(roof, [[...e[i], 17.6], [...e[i + 1], 17.6], a] as V3[], [0, -0.1, 1])
    crest(e.slice(1, 5), 17.6)
    // steps round it and the four short columns with urns
    K.run(stone, B, hi ? [[1.3, 0], [1.3, 1.75], [0.97, 1.75], [0.97, 1.98], [0.64, 1.98], [0.64, 2.15], [0.32, 2.15], [0.32, 2.34], [0, 2.34]] : [[1.3, 0], [1.3, 1.8], [0.65, 1.8], [0.65, 2.34], [0, 2.34]], { ends: false })
    for (const [x, y] of [offsetLine(B, 0.9)[1], offsetLine(B, 0.9)[2], offsetLine(B, 0.9)[3], offsetLine(B, 0.9)[4]]) {
      K.lathe(pale, x, y, hi ? [[0.36, 1.4], [0.36, 1.9], [0.29, 1.95], [0.25, 4.2], [0.38, 4.35], [0.38, 4.5]] : [[0.32, 1.4], [0.28, 4.5]], hi ? 10 : 5)
      urn(x, y, 4.5, 0.85)
    }
  }
  /** Palmettes along an eaves line (dark, weathered). */
  function crest(line: XY[], z: number) {
    if (!hi) { K.run(dark, line, [[0.02, z - 0.05], [-0.04, z + 0.36], [-0.16, z + 0.02]], { closed: false }); return }
    for (let i = 0; i < line.length - 1; i++) {
      const F = face(line[i], line[i + 1]), n = Math.round(F.L / 0.68), hw = 0.15, h = 0.42
      for (let k = 0; k <= n; k++) {
        const s = Math.min(F.L - hw, Math.max(hw, (F.L * k) / n)), A = [F.P(s - hw, z, -0.16), F.P(s + hw, z, -0.16), F.P(s + hw, z, 0.02), F.P(s - hw, z, 0.02)], T: V3[] = [F.P(s - hw * 1.15, z + h * 0.62, -0.07), F.P(s + hw * 1.15, z + h * 0.62, -0.07)], P = F.P(s, z + h, -0.07)
        poly(dark, [A[3], A[2], T[1], P, T[0]], F.N); poly(dark, [A[0], A[1], T[1], P, T[0]], [-F.N[0], -F.N[1], 0])
        poly(dark, [A[0], A[3], T[0]], [-F.t[0], -F.t[1], 0]); poly(dark, [A[1], A[2], T[1]], [F.t[0], F.t[1], 0])
      }
    }
  }
  function urn(x: number, y: number, z: number, h: number) {
    const p: XY[] = hi ? [[0.2, 0], [0.09, 0.14], [0.27, 0.42], [0.36, 0.62], [0.12, 0.8], [0, 1]] : [[0.12, 0], [0.38, 0.56], [0, 1]]
    K.lathe(stone, x, y, p.map(([r, t]: XY): XY => [r * h, z + t * h]), hi ? 6 : 4)
  }

  // ===== main cornice, parapet, roofs =====
  {
    const cor: XY[] = hi ? [[0, Z.arch - 0.12], [0.16, Z.arch], [0.16, Z.arch + 0.3], [0.09, Z.arch + 0.34], [0.09, Z.corU], [0.2, Z.corU + 0.1], [0.22, Z.corU + 0.42], [0.72, Z.corU + 0.46], [0.78, Z.cor], [-0.5, Z.cor + 0.03]] : [[0, Z.corU - 0.1], [0.12, Z.corU], [0.72, Z.corU + 0.42], [0.78, Z.cor], [-0.5, Z.cor + 0.03]]
    K.run(pale, MAIN, cor, { closed: true })
    teeth(pale, [...MAIN, MAIN[0]], Z.corU + 0.12, Z.corU + 0.46, 0.2, 0.62, 1.15, 0.4)
    for (const [z0, z1, d] of [[Z.band - 0.12, Z.band + 0.18, 0.2], [Z.sill - 0.08, Z.sill + 0.12, 0.12]]) for (const l of [[[-XO, SY], [-XI, SY], [-XI, SM], [-5.85, SM]], [[5.85, SM], [XI, SM], [XI, SY], [XO, SY]], [[XO, NY], [XI - 0.5, NY], [XI - 0.5, NM], [PX, NM]], [[-PX, NM], [-XI + 0.5, NM], [-XI + 0.5, NY], [-XO, NY]]] as XY[][])
      K.run(pale, l, hi ? [[0, z0], [d * 0.6, z0 + 0.05], [d, z0 + 0.14], [d, z1], [0, z1 + 0.04]] : [[0, z0], [d, z0 + 0.08], [d, z1], [0, z1 + 0.04]], { ends: hi })
    const L = offsetLine(MAIN, -0.32, true), t = 0.2
    { const zt = hi ? Z.base : Z.rail - 0.2; K.run(stone, L, [[t, Z.cor - 0.25], [t, zt], [-t, zt], [-t, Z.cor - (hi ? 1 : 0.2)]], { closed: true }); if (!hi) K.run(pale, L, [[t, zt], [t + 0.14, zt + 0.02], [t + 0.14, Z.rail + 0.12], [-t, Z.rail + 0.12], [-t, zt]], { closed: true }) }
    const posts: XY[] = [], X = [19.72, 15.5, 11.1, 6.7, 2.1], yN = (x: number) => (Math.abs(x) > XI - 0.55 ? NY : NM) - 0.32, yS = (x: number) => (Math.abs(x) > XI + 0.1 ? SY : SM) + 0.32
    for (const x of X) for (const g of [-1, 1]) { posts.push([g * x, yN(x)], [g * x, yS(x)]) }
    // balustrade between the posts, straight pieces only
    const seg = (a: XY, b: XY) => { if (hi) rails(a, b, Z.base, Z.rail) }
    for (const [y, xs] of [[1, X], [-1, X]] as Array<[number, number[]]>) {
      const all = [...xs.map((x: number) => -x), ...[...xs].reverse()], f = y > 0 ? yN : yS
      for (let i = 0; i < all.length - 1; i++) { const a = all[i], b = all[i + 1], mid = (a + b) / 2; seg([a + 0.3, f(mid)], [b - 0.3, f(mid)]) }
    }
    for (const g of [-1, 1]) { seg([g * 19.78, 4.1], [g * 19.78, NY - 0.62]); seg([g * 19.78, SY + 0.62], [g * 19.78, -2.1]) }
    posts.forEach(([x, y]: XY) => {
      if (hi) K.box(stone, x - 0.36, x + 0.36, y - 0.33, y + 0.33, Z.cor - 0.1, Z.rail + 0.1, 'b')
      const a = Math.abs(x), north = y > 0
      if (a > 19 || (a > 11 && a < 12)) figure(hi || north || a > 12 ? x : x * 0.977, y, Z.rail + 0.1, 2.55, north ? Math.PI / 2 : -Math.PI / 2, 'stand', x > 0 ? 1 : -1)
      else urn(x, y, Z.rail + 0.1, 1.55)
    })
    // roofs: shallow outer slopes falling inward to a raised middle ridge
    const x1 = 19.6, zi = 20.2
    const slab = (y0: number, z0: number, y1: number, z1: number, xa = -x1, xb = x1) => poly(roof, [[xa, y0, z0], [xb, y0, z0], [xb, y1, z1], [xa, y1, z1]], [0, 0, 1])
    for (const [a, b, n, q] of [[-x1, -XI + 0.6, NY, SY], [-XI + 0.6, XI - 0.6, NM, SM], [XI - 0.6, x1, NY, SY]]) { slab(4.6, zi, n - 0.32, zi + 0.12 * (n - 4.92), a, b); slab(q + 0.32, zi - 0.12 * (q + 2.92), -2.6, zi, a, b) }
    slab(0.75, 22.4, 4.75, 21.15); slab(-2.75, 21.15, 0.75, 22.4)
    for (const [y, n] of [[4.75, 1], [-2.75, -1]] as XY[]) poly(roof, [[-x1, y, 20], [x1, y, 20], [x1, y, 21.15], [-x1, y, 21.15]], [0, n, 0])
    for (const g of [-1, 1]) poly(roof, [[g * x1, -2.75, 20], [g * x1, 4.75, 20], [g * x1, 4.75, 21.15], [g * x1, 0.75, 22.4], [g * x1, -2.75, 21.15]], [g, 0, 0])
    if (hi) for (let i = 1; i < 20; i++) { const x = -x1 + (i * 2 * x1) / 20; for (const [y0, z0, y1, z1] of [[0.75, 22.4, 4.75, 21.15], [-2.75, 21.15, 0.75, 22.4]]) { const c: V3[] = [[x - 0.05, y0, z0 - 0.02], [x + 0.05, y0, z0 - 0.02], [x + 0.05, y1, z1 - 0.02], [x - 0.05, y1, z1 - 0.02]], u = c.map((p: V3): V3 => [p[0], p[1], p[2] + 0.1]); poly(roof, u, [0, 0, 1]); poly(roof, [c[0], c[3], u[3], u[0]], [-1, 0, 0]); poly(roof, [c[1], c[2], u[2], u[1]], [1, 0, 0]) } }
    for (const [x, y, a, b, z] of [[11.6, 4.6, 0.95, 0.5, 23.7], [-18.4, 4.2, 0.5, 0.45, 23.3], [15.3, -2.0, 0.55, 0.45, 23.1], [-15.9, -1.9, 0.45, 0.4, 22.9]].slice(0, hi ? 4 : 2)) { K.box(stone, x - a, x + a, y - b, y + b, 19.9, z, 'b'); if (hi) K.box(pale, x - a - 0.08, x + a + 0.08, y - b - 0.08, y + b + 0.08, z - 0.3, z - 0.08, '') }
  }
  /** A piece of balustrade between posts: rail, foot and turned balusters (High), a pierced-looking slab on a dark gap (Low: a thin parapet). */
  function rails(a: XY, b: XY, z0: number, z1: number, part: Part = stone, pitch = 0.68) {
    const F = face(a, b), t = 0.15
    if (!hi) { fb(part, F, 0, F.L, z0 - 0.1, z1, -0.13, 0.13, 'b'); return }
    fb(part, F, 0, F.L, z0 - 0.1, z0 + 0.12, -t, t, 'b'); fb(part, F, 0, F.L, z1 - 0.2, z1, -t - 0.04, t + 0.04, '')
    const n = Math.max(1, Math.round(F.L / pitch)), h0 = z0 + 0.12, h1 = z1 - 0.2
    for (let i = 0; i < n; i++) { const p = F.P(((i + 0.5) * F.L) / n, 0); K.lathe(part, p[0], p[1], [[0.08, h0], [0.17, h0 + (h1 - h0) * 0.36], [0.06, h1]], 3, { top: false }) }
  }
  function figure(x: number, y: number, z: number, h: number, dir: number, pose: 'stand' | 'raise', side: 1 | -1) {
    if (hi) { K.box(pale, x - 0.47, x + 0.47, y - 0.42, y + 0.42, z - 0.02, z + 0.14, ''); K.statue(pale, x, y, z + 0.13, h, dir, { pose, side }); return }
    K.lathe(pale, x, y, ([[0.12, 0], [0.09, 0.3], [0.16, 0.7], [0.045, 0.83], [0.065, 0.93], [0, 1]] as XY[]).map(([r, t]: XY): XY => [r * h, z + t * h]), 4, { sx: 1.15, sy: 0.62 })
  }

  // ===== corner blocks, tower feet and towers =====
  for (const g of [1, -1]) {
    const east = g > 0, M = (p: XY): XY => [g * p[0], p[1]], F2f = (a: XY, b: XY): [XY, XY] => (east ? [a, b] : [M(b), M(a)])
    const X0 = XO, X1 = 25.5, XT = 26.2, bz = Z.bCor - 0.05, by = 9.9, sy = -8.86, z0 = 0
    const line: XY[] = [[X0, sy], [X1, sy], [X1, -2.25], [XT, -2.25], [XT, 4.2], [X1, 4.2], [X1, by], [X0, by]], ln = east ? line : line.map(M).reverse()
    const up = stone, pw = (E: [XY, XY], x: number, y: number, ww: number, a: number, b: number, k: W['kind']) => w(E, g * x, y, ww, a, b, k), opt = { top: bz, low: Z.bCorU + 0.05, odd: pale }
    // south and north ends
    const s0 = F2f(line[0], line[1]), n0 = F2f(line[6], line[7])
    const gate = (x: number, y: number, ww: number, sp: number, E: [XY, XY], floor: number, dep: number, back: Part | null): Open => ({ shape: archShape(S(face(E[0], E[1]), g * x, y), ww, floor, sp, K.ARC), depth: dep, back, reveal: dep > 1 ? dark : pale, cut: true })
    if (east) {
      const a = gate(22.1, sy, 2.7, 4.75, s0, 1.6, 0.45, red), c = 2.0
      const F = front(s0[0], s0[1], z0, [pw(s0, 22.4, sy, 0.98, F1[0], F1[1], 'hood')], { ...opt, ends: 'r', ex: [a], exBox: [[c - 1.7, c + 1.7, 1, 6.45, 1]] })
      if (hi) { K.archBand(pale, F, c, 2.7, 4.75, 0.34, 0.1, { n: 9, gap: 0.12 }); fb(dark, F, c - 0.04, c + 0.04, 1.6, 4.7, -0.45, -0.37, 'ktb'); fb(dark, F, c - 1.35, c + 1.35, 4.6, 4.78, -0.45, -0.3, 'klr'); for (const q of [-1, 1]) for (const [u, v] of [[1.8, 2.9], [3.1, 4.4]]) fb(red, F, c + q * 0.67 - 0.42, c + q * 0.67 + 0.42, u, v, -0.45, -0.38, 'k') }
      // the drive-through under the north-east block: an open vaulted passage, shut by a gate 5.5 m in
      const b = gate(22.6, by, 2.7, 4.4, n0, 1.1, 5.5, red), q = S(face(n0[0], n0[1]), 22.6, by)
      const N = front(n0[0], n0[1], z0, [pw(n0, 22.4, by, 0.98, F1[0], F1[1], 'hood')], { ...opt, ends: 'l', ex: [b], exBox: [[q - 1.7, q + 1.7, 0, 6.1, 1]] })
      if (hi) K.archBand(pale, N, q, 2.7, 4.4, 0.34, 0.1, { n: 9, gap: 0.12 })
    } else {
      front(s0[0], s0[1], z0, [pw(s0, 22.4, sy, 0.5, 2.0, 2.55, 'cellar'), pw(s0, 22.4, sy, 0.95, GF[0], GF[1], 'shutter'), pw(s0, 22.4, sy, 0.98, F1[0], F1[1], 'hood')], opt)
      front(n0[0], n0[1], z0, [pw(n0, 22.4, by, 0.95, GF[0], GF[1], 'plain'), pw(n0, 22.4, by, 0.98, F1[0], F1[1], 'hood')], opt)
    }
    // outer sides: three doors on the terrace (east), windows (west)
    for (const [a, b, yc] of [[line[1], line[2], -5.6], [line[5], line[6], 6.95]] as Array<[XY, XY, number]>) {
      const E = F2f(a, b), F = face(E[0], E[1]), s = S(F, g * X1, yc)
      if (east) {
        const fl = G.deck + 0.28
        K.wall(stone, F, [[0, 5], [F.L, 5], [F.L, bz], [0, bz]], [{ shape: rectShape(s, 1.75, fl, 11.4), depth: 0.45, back: red, reveal: pale }])
        ashlar(stone, pale, F, 0, F.L, G.deck, Z.bCorU - 0.1, [[s - 1.66, s + 1.66, 7, 12.56, 1]], { ends: 'lr' })
        for (const q of [-1, 1]) fb(pale, F, s + q * 1.07 - 0.2, s + q * 1.07 + 0.2, fl, 11.8, 0, 0.14, 'kb')
        fb(pale, F, s - 0.87, s + 0.87, 11.4, 11.8, 0, 0.14, 'klr'); fb(pale, F, s - 1.3, s + 1.3, 11.8, 12.2, 0, 0.16, 'k'); fb(pale, F, s - 1.65, s + 1.65, 12.2, 12.5, 0, 0.5, 'k')
        if (!hi) K.fpoly(red, F, rectShape(s, 1.75, fl, 11.4), 0.07)
        else {
          for (const q of [-1, 1]) { fb(pale, F, s + q * 1.45 - 0.13, s + q * 1.45 + 0.13, 11.2, 12.2, 0, 0.36, 'kt'); for (const [u, v] of [[fl + 0.2, 9.0], [9.3, 11.1]]) fb(red, F, s + q * 0.44 - 0.32, s + q * 0.44 + 0.32, u, v, -0.45, -0.37, 'k') }
          fb(dark, F, s - 0.04, s + 0.04, fl, 11.4, -0.45, -0.39, 'ktb')
        }
        fb(stone, F, s - 1.35, s + 1.35, G.deck - 0.1, fl, 0, 0.75, 'kb'); fb(stone, F, s - 1.35, s + 1.35, G.deck - 0.1, G.deck + 0.14, 0.75, 1.1, 'kb')
      } else front(E[0], E[1], z0, [w(E, g * X1, yc, 0.95, GF[0], GF[1], 'plain'), w(E, g * X1, yc, 0.98, F1[0], F1[1], 'hood')], opt)
    }
    // tower foot
    { const E = F2f(line[3], line[4]), F = face(E[0], E[1]), c = F.L / 2, fl = G.deck + 0.28
      if (east) {
        K.wall(stone, F, [[0, 5], [F.L, 5], [F.L, bz], [0, bz]], [{ shape: rectShape(c, 1.75, fl, 11.5), depth: 0.6, back: red, reveal: pale }])
        ashlar(stone, pale, F, 0, F.L, G.deck, Z.bCorU - 0.1, [[c - 2.15, c + 2.15, 7, 13.45, 1]], { ends: 'lr' })
        for (const q of [-1, 1]) fb(pale, F, c + q * 1.05 - 0.18, c + q * 1.05 + 0.18, fl, 11.9, 0, 0.12, 'kb')
        fb(pale, F, c - 0.87, c + 0.87, 11.5, 11.9, 0, 0.12, 'klr')
        if (!hi) K.fpoly(red, F, rectShape(c, 1.75, fl, 11.5), 0.07)
        else { for (const q of [-1, 1]) for (const [u, v] of [[fl + 0.2, 9.0], [9.3, 11.2]]) fb(red, F, c + q * 0.44 - 0.32, c + q * 0.44 + 0.32, u, v, -0.6, -0.52, 'k'); fb(dark, F, c - 0.04, c + 0.04, fl, 11.5, -0.6, -0.54, 'ktb') }
        // the column porch
        const D = 1.95
        for (const q of [-1, 1]) { const p = F.P(c + q * 1.62, 0, D - 0.32); K.column(pale, p[0], p[1], 0.26, fl, 12.0, { n: hi ? 12 : 6, capH: 0.6 }); K.pilaster(pale, F, c + q * 1.62, 0.46, fl, 12.0, 0.2) }
        fb(stone, F, c - 2.1, c + 2.1, G.deck - 0.1, fl, 0, D + 0.1, 'kb'); fb(stone, F, c - 2.4, c + 2.4, G.deck - 0.1, G.deck + 0.14, 0, D + 0.45, 'kb')
        const R = [F.P(c - 1.95, 0, 0), F.P(c - 1.95, 0, D), F.P(c + 1.95, 0, D), F.P(c + 1.95, 0, 0)].map((p: V3): XY => [p[0], p[1]])
        K.run(pale, R, [[-0.5, 12.0], [0, 12.0], [0, 12.5], [0.1, 12.55], [0.3, 12.7], [0.3, 12.85], [-D, 12.85]], { ends: false })
        poly(pale, [F.P(c - 1.95, 12.02, 0), F.P(c + 1.95, 12.02, 0), F.P(c + 1.95, 12.02, D), F.P(c - 1.95, 12.02, D)], [0, 0, -1])
        teeth(pale, R.slice(1, 3), 12.52, 12.66, 0, 0.16, 0.28, 0.13)
        K.fpoly(stone, F, [[c - 1.9, 12.83], [c + 1.9, 12.83], [c, 13.45]], D + 0.02)
        for (const q of [-1, 1]) K.extrude(pale, F, q < 0 ? [[c - 2.25, 12.83], [c - 1.8, 12.83], [c, 13.45], [c, 13.75], [c - 2.25, 13.0]] : [[c + 2.25, 12.83], [c + 2.25, 13.0], [c, 13.75], [c, 13.45], [c + 1.8, 12.83]], 0, D + 0.3, { back: false })
        if (hi) K.archBand(pale, face(F.P(0, 0, D + 0.02).slice(0, 2) as XY, F.P(F.L, 0, D + 0.02).slice(0, 2) as XY), c, 0.18, 12.98, 0.1, 0.08, { n: 6 })
      } else front(E[0], E[1], z0, [-1, 1].flatMap((q: number) => [{ s: c + q * 0.75, w: 0.85, h0: F1[0], h1: F1[1], kind: 'plain' as const }, { s: c + q * 0.75, w: 0.85, h0: GF[0], h1: GF[1], kind: 'plain' as const }]), opt)
      for (const [a, b] of [[line[2], line[3]], [line[4], line[5]]]) { const q = F2f(a, b); if (east) K.fpoly(stone, face(q[0], q[1]), [[0, 5], [face(q[0], q[1]).L, 5], [face(q[0], q[1]).L, bz], [0, bz]]); else front(q[0], q[1], z0, [], opt) }
    }
    // cornice and strings all round the block, deck, balustrades
    const lc = ln.map(([x, y]: XY): XY => [Math.abs(x) < X0 + 0.01 ? x - g * 0.15 : x, y]) // its ends run into the main block
    K.run(pale, lc, hi ? [[0, Z.bCorU - 0.1], [0.06, Z.bCorU], [0.1, Z.bCorU + 0.16], [0.4, Z.bCorU + 0.3], [0.45, Z.bCor], [-0.6, Z.bCor + 0.02]] : [[0, Z.bCorU], [0.42, Z.bCorU + 0.25], [0.45, Z.bCor], [-0.6, Z.bCor + 0.02]], { ends: false })
    teeth(pale, ln, Z.bCorU + 0.04, Z.bCorU + 0.2, 0.05, 0.24, 1.25, 0.55)
    const low = east ? [line.slice(0, 2), line.slice(6)] : [ln]
    for (const l of low) for (const [a, b, d] of [[Z.band - 0.12, Z.band + 0.18, 0.2], [Z.sill - 0.08, Z.sill + 0.12, 0.12]]) K.run(pale, l, [[0, a], [d, a + 0.1], [d, b], [0, b + 0.04]], { ends: hi && east })
    for (const [y0, y1] of [[3.9, by - 0.1], [sy + 0.1, -1.94]]) K.cap(roof, rect(Math.min(g * X0, g * X1), Math.max(g * X0, g * X1), y0, y1), Z.bCor + 0.08)
    const zb = Z.bCor + 0.02
    for (const q of [1, -1]) {
      const yo = q > 0 ? by - 0.2 : sy + 0.2, yi = q > 0 ? 4.4 : -2.4, xo = X1 - 0.2, P = (x: number, y: number, h = 0.3) => K.box(stone, g * x - h, g * x + h, y - h, y + h, zb - 0.1, Z.bRail + 0.06, 'b')
      P(xo, yo); rails(M([X0 + 0.05, yo]), M([xo - 0.3, yo]), zb, Z.bRail); rails(M([xo, Math.min(yo, yi) + (q > 0 ? 0 : 0.3)]), M([xo, Math.max(yo, yi) - (q > 0 ? 0.3 : 0)]), zb, Z.bRail)
      urn(g * xo, yo, Z.bRail + 0.06, 0.75)
    }
    // the main block's end wall above the decks: dark on the west, honey on the east
    { const E = F2f([X0, SY], [X0, NY]), F = face(E[0], E[1]), p = east ? stone : dark, small: W[] = [w(E, g * X0, 6.9, 0.95, 14.9, 16.35, 'plain'), w(E, g * X0, -5.6, 0.95, 14.9, 16.35, 'plain')]
      K.wall(p, F, [[0, 13.6], [F.L, 13.6], [F.L, Z.cor - 0.1], [0, Z.cor - 0.1]], opens(small)); small.forEach((q: W) => dress(F, q))
      const t0 = S(F, g * X0, -2.05), t1 = S(F, g * X0, 4.02); ashlar(p, east ? pale : stone, F, 0, F.L, 14.1, Z.arch, [...boxes(small), [Math.min(t0, t1), Math.max(t0, t1), 0, 99]]) }

    tower(g, east)
  }
  function tower(g: number, east: boolean) {
    const cx = g * 23.1, cy = 0.98, r = 3.0, ring = (o: number): XY[] => rect(cx - r - o, cx + r + o, cy - r - o, cy + r + o), R = ring(0)
    // faces in ring order: south, east, north, west
    for (let i = 0; i < 4; i++) {
      const F = face(R[i], R[(i + 1) % 4]), c = r, inner = (i === 1 && !east) || (i === 3 && east), outer = (i === 1 && east) || (i === 3 && !east), body = east && i === 1 ? stone : dark, odd = body === dark ? stone : dark
      const z0 = inner ? 19.9 : 13.7, tw: W[] = [-0.55, 0.55].map((q: number): W => ({ s: c + q, w: 0.78, h0: 22.75, h1: 24.35, kind: 'plain' }))
      const pair: W[] = outer ? [-0.75, 0.75].map((q: number): W => ({ s: c + q, w: 0.98, h0: 14.9, h1: 17.3, kind: 'bare' })) : []
      const oculus: Open = { shape: discShape(c, 20.85, 0.5, hi ? 14 : 6), depth: 0.3, back: win, flat: false }
      const show = !inner
      K.wall(body, F, [[0, z0], [F.L, z0], [F.L, Z.meander + 0.1], [0, Z.meander + 0.1]], [...opens(tw), ...opens(pair), ...(show ? [oculus] : [])])
      ashlar(body, odd, F, 0, F.L, Math.max(z0, 14.3), Z.meander - 0.1, [...boxes(tw), ...(show ? [[c - 0.72, c + 0.72, 20.15, 21.55, 1] as Rect] : []), ...(outer ? [[c - 2.0, c + 2.0, 14, 18.95, 1] as Rect] : [])], { share: 0.16 })
      tw.forEach((q: W) => dress(F, q))
      if (hi) fb(pale, F, c - 0.16, c + 0.16, 22.75, 24.35, 0, 0.1, 'ktblr')
      if (show) roundel(F, c, 20.85)
      if (outer) {
        fb(pale, F, c - 2.0, c + 2.0, Z.bCor - 0.22, Z.bCor + 0.07, 0, 0.95, 'k'); aedicule(F, c, 1.5, 14.1, 17.35, false); rails(F.P(c - 1.4, 0, 0.62).slice(0, 2) as XY, F.P(c + 1.4, 0, 0.62).slice(0, 2) as XY, 14.1, 15.2)
        pair.forEach((q: W) => { if (hi) sash(F, q.s, q.w, q.h0, q.h1, -0.38, [16.5]); else K.fpoly(win, F, rectShape(q.s, q.w, q.h0, q.h1), 0.07) })
        for (const q of [-1, 1]) K.box(stone, F.P(c + q * 1.65, 0, 0.62)[0] - 0.25, F.P(c + q * 1.65, 0, 0.62)[0] + 0.25, F.P(c + q * 1.65, 0, 0.62)[1] - 0.25, F.P(c + q * 1.65, 0, 0.62)[1] + 0.25, 13.9, 15.26, 'b')
      }
      // belvedere: arched window between panels and corner pilasters
      const o: Open = { shape: archShape(c, 1.7, 26.35, 29.6, K.ARC), depth: 0.4, back: win, reveal: pale, cut: true }
      K.wall(stone, F, [[0, Z.meander + 0.1], [F.L, Z.meander + 0.1], [F.L, Z.eave - 0.5], [0, Z.eave - 0.5]], [o])
      const e = 0.42
      for (const q of [-1, 1]) K.pilaster(body === dark ? dark : pale, F, c + q * (r - e - 0.03), 0.8, Z.pil, Z.ent, 0.2)
      if (hi) {
        for (const q of [-1, 1]) { fb(pale, F, c + q * 1.12 - 0.13, c + q * 1.12 + 0.13, 27.08, 29.6, 0, 0.12, 'ktb'); for (const [u, v] of [[27.3, 28.9], [29.2, 30.9]]) { const x = c + q * 1.72; frame4(F, x - 0.3, x + 0.3, u, v) } }
        K.archBand(pale, F, c, 1.98, 29.6, 0.26, 0.12, { n: 8 })
        fb(red, F, c - 0.06, c + 0.06, 26.4, 29.7, -0.4, -0.3, 'ktb'); for (const q of [-0.42, 0.42]) fb(red, F, c + q - 0.04, c + q + 0.04, 27.4, 29.6, -0.4, -0.32, 'ktb')
        for (const h of [27.4, 28.15, 28.9, 29.6]) fb(red, F, c - 0.85, c + 0.85, h - 0.05, h + 0.05, -0.4, -0.31, 'klr')
        for (const a of [0.25, 0.5, 0.75]) K.limb(red, F.P(c, 29.6, -0.35), F.P(c + 0.82 * Math.cos(Math.PI * a), 29.6 + 0.82 * Math.sin(Math.PI * a), -0.35), 0.045, 0.045, 3)
        // meander frieze as a row of raised blocks
        for (let k = 0; k < 10; k++) { const s = (F.L * (k + 0.5)) / 10; fb(stone, F, s - 0.18, s + 0.18, Z.meander + 0.12, Z.meander + 0.38, 0.08, 0.15, 'kt') }
      }
      // little balcony
      const P = (s: number, d: number) => F.P(s, 0, d).slice(0, 2) as XY
      fb(stone, F, c - 1.45, c + 1.45, Z.bel - 0.18, Z.bel + 0.04, 0, 0.95, 'k')
      rails(P(c - 0.95, 0.68), P(c + 0.95, 0.68), Z.bel + 0.04, 27.05, stone, 0.3)
      if (hi) for (const q of [-1, 1]) {
        const p = F.P(c + q * 1.15, 0, 0.5); K.box(pale, p[0] - (F.t[0] ? 0.2 : 0.36), p[0] + (F.t[0] ? 0.2 : 0.36), p[1] - (F.t[0] ? 0.36 : 0.2), p[1] + (F.t[0] ? 0.36 : 0.2), Z.bel + 0.02, 27.08, 'b')
        if (hi) { const u = F.P(c + q * 1.15, 0, 0.68); K.lathe(dark, u[0], u[1], [[0.09, 27.08], [0.17, 27.4], [0, 27.8]], 5); const x = c + q * 1.05 - 0.14; K.extrude(pale, face(P(x, 0), P(x, 1)), [[0, 25.87], [0.75, 25.87], [0.7, 25.7], [0.2, 25.4], [0, 25.3]], -0.28, 0) }
      }
    }
    K.run(stone, R, hi ? [[0, Z.meander - 0.08], [0.08, Z.meander], [0.08, Z.meander + 0.5], [0.42, Z.meander + 0.62], [0.45, Z.bel - 0.03], [0.14, Z.bel], [0.14, Z.pil - 0.1], [0.02, Z.pil]] : [[0, Z.meander], [0.08, Z.meander + 0.45], [0.45, Z.bel - 0.2], [0.45, Z.bel], [0.12, Z.bel + 0.03], [0.12, Z.pil], [0, Z.pil + 0.02]], { closed: true })
    K.run(stone, R, hi ? [[0, Z.ent], [0.2, Z.ent + 0.03], [0.2, Z.ent + 0.4], [0.27, Z.ent + 0.44], [0.27, Z.ent + 0.9], [0.4, Z.ent + 1.1], [0.62, Z.eave - 0.42], [0.68, Z.eave - 0.06], [0.3, Z.eave]] : [[0, Z.ent], [0.24, Z.ent + 0.05], [0.24, Z.ent + 1.1], [0.62, Z.eave - 0.42], [0.68, Z.eave], [0.3, Z.eave]], { closed: true })
    if (hi) teeth(dark, [...R, R[0]], Z.ent + 0.92, Z.ent + 1.24, 0.26, 0.46, 1.2, 0.5)
    const E = ring(0.68), ze = hi ? Z.eave - 0.06 : Z.eave, ap: V3 = [cx, cy, 34.75]
    for (let i = 0; i < 4; i++) { const a = E[i], b = E[(i + 1) % 4]; poly(roof, [[...a, ze], [...b, ze], ap] as V3[], [0, 0, 1]) }
    crest([...ring(0.62), ring(0.62)[0]], Z.eave - (hi ? 0.08 : 0.03))
    // akroterion and flagpole
    K.lathe(pale, cx, cy, hi ? [[0.55, 34.4], [0.75, 34.75], [0.6, 35.1], [0.25, 35.45], [0.12, 35.6]] : [[0.6, 34.4], [0.6, 35], [0.1, 35.6]], hi ? 8 : 5)
    K.lathe(pale, cx, cy, [[0.11, 35.4], [0.07, 42.4]], hi ? 6 : 3)
    if (hi) K.lump(pale, cx, cy, 42.5, 0.16, 0.16, 0.16, 0, 6, 4)
  }
  function frame4(F: Face, a: number, b: number, u: number, v: number) {
    fb(pale, F, a, b, u, v, 0, 0.07, 'k')
  }
  function roundel(F: Face, s: number, z: number) {
    const n = hi ? 14 : 6, r0 = 0.5, r1 = 0.72, P = (r: number, i: number, d: number) => F.P(s + r * Math.cos((2 * Math.PI * (i + 0.5)) / n), z + r * Math.sin((2 * Math.PI * (i + 0.5)) / n), d)
    for (let i = 0; i < n; i++) {
      poly(pale, [P(r0, i, 0.1), P(r1, i, 0.1), P(r1, i + 1, 0.1), P(r0, i + 1, 0.1)], F.N)
      const a = (2 * Math.PI * (i + 1)) / n, o: V3 = [F.t[0] * Math.cos(a), F.t[1] * Math.cos(a), Math.sin(a)]
      if (hi) poly(pale, [P(r1, i, 0), P(r1, i + 1, 0), P(r1, i + 1, 0.1), P(r1, i, 0.1)], o); if (hi) poly(pale, [P(r0, i, 0), P(r0, i + 1, 0), P(r0, i + 1, 0.1), P(r0, i, 0.1)], [-o[0], -o[1], -o[2]])
    }
    if (hi) for (let i = 0; i < 6; i++) { const a = (Math.PI * i) / 3; K.limb(red, F.P(s + 0.12 * Math.cos(a), z + 0.12 * Math.sin(a), -0.26), F.P(s + 0.5 * Math.cos(a), z + 0.5 * Math.sin(a), -0.26), 0.035, 0.035, 3) }
    else K.fpoly(win, F, discShape(s, z, r0, n), 0.07)
  }

  // ===== the raised east terrace =====
  {
    const x0 = 25.5, x1 = 37.9, y0 = -8.95, y1 = 11.3, D = G.deck, N = face([x1, y1], [x0, y1]), So = face([x0, y0], [x1, y0])
    K.cap(stone, [[x0 - 0.05, y0], [x1, y0], [x1, y1], [x0 - 0.05, y1]], D)
    const Wn = face([x0, y1], [x0, 9.9])
    K.fpoly(pale, Wn, [[0, 0], [Wn.L, 0], [Wn.L, D + 0.1], [0, D + 0.1]])
    const nw: W[] = [3.2, 8.6].map((s: number): W => ({ s, w: 0.95, h0: 3.6, h1: 5.0, kind: 'plain' }))
    K.wall(pale, N, [[0, 0], [N.L, 0], [N.L, D + 0.1], [0, D + 0.1]], opens(nw)); ashlar(pale, stone, N, 0, N.L, 0, D - 0.25, boxes(nw), { course: 1.15, share: 0.15, ends: 'lr' }); nw.forEach((q: W) => dress(N, q))
    K.wall(pale, So, [[0, 0], [So.L, 0], [So.L, D], [0, D]]); ashlar(pale, stone, So, 0, So.L, 1.2, D - 0.25, [], { course: 1.15, share: 0.15, ends: 'lr' })
    const Ea = face([x1, y0], [x1, y1]); K.wall(pale, Ea, [[0, 0], [Ea.L, 0], [Ea.L, D], [0, D]])
    for (const l of [[[x1, y1], [x0, y1]], [[x0 + 0.62, y0], [x1, y0]]] as XY[][]) K.run(pale, l, [[0, D - 0.25], [0.16, D - 0.15], [0.16, D + 0.08], [0, D + 0.1]])
    // parapets: panelled slabs north and south, open to the steps on the east
    const para = (a: XY, b: XY, z = D + 1.05) => { const F = face(a, b); fb(pale, F, 0, F.L, D - 0.05, z, -0.3, 0, 'b'); fb(pale, F, 0, F.L, z - 0.02, z + 0.16, -0.38, 0.08, hi ? '' : 'b'); if (hi) { const n = Math.max(1, Math.round(F.L / 2.6)); for (let i = 0; i <= n; i++) { const s = Math.min(F.L - 0.2, Math.max(0.2, (F.L * i) / n)); fb(pale, F, s - 0.2, s + 0.2, D + 0.12, z - 0.02, -0.36, 0.06, 'tb') } } }
    para([x0, y1 - 0.32], [x0, 9.86]); para([x1, y1], [x0 + 0.02, y1]); para([x0 + 0.62, y0], [x1, y0]); para([x1, 9.1], [x1, y1 - 0.32], D + 1.05); para([x1, y0 + 0.32], [x1, -8.1], D + 1.05)
    // steps down to the park between two blocks
    const n = hi ? 8 : 3, ys0 = -6.2, ys1 = 7.2, run = 3.6
    for (let i = 0; i < n; i++) K.box(stone, x1 + (i * run) / n, x1 + ((i + 1) * run) / n, ys0, ys1, 0, D - ((i + 1) * (D - G.east)) / (n + 0.6), 'wb')
    for (const [a, b] of [[ys1, 9.1], [-8.1, ys0]]) { K.box(pale, x1 - 0.6, x1 + 2.1, a, b, 0, D + 1.2, 'b'); K.box(pale, x1 - 0.72, x1 + 2.22, a - 0.12, b + 0.12, D + 1.1, D + 1.32, ''); K.box(pale, x1 + 2.1, x1 + 3.9, a + 0.2, b - 0.2, 0, D + 0.1, 'b'); K.box(pale, x1 + 2.1, x1 + 4.0, a + 0.1, b - 0.1, D + 0.02, D + 0.2, '') }
    // arched bridge from the corner to the south garden wall
    const bx0 = 24.95, bx1 = 26.15, by0 = -12.3, end = -14.0
    for (const [X, g] of [[bx1, 1], [bx0, -1]] as XY[]) {
      const F = g > 0 ? face([X, end], [X, -8.9]) : face([X, -8.9], [X, end]), c = S(F, X, (-9.3 + by0) / 2)
      K.wall(pale, F, [[0, 0], [F.L, 0], [F.L, 8.15], [0, 8.15]], [{ shape: archShape(c, 2.6, 2.4, 4.6, K.ARC), depth: bx1 - bx0, back: null, reveal: g > 0 ? pale : new Part(), cut: true }])
      if (hi) K.archBand(pale, F, c, 2.6, 4.6, 0.32, 0.08, { n: 9, gap: 0.12 })
      fb(pale, F, 0, F.L, 6.95, 7.2, 0, 0.14, 'k'); fb(pale, F, 0, F.L, 8.05, 8.25, -0.26, 0.08)
      if (hi) for (let i = 0; i < 4; i++) frame4(F, 0.3 + i * 1.15, 1.25 + i * 1.15, 7.3, 7.95)
      K.fpoly(pale, F, [[0, 7.2], [F.L, 7.2], [F.L, 8.15], [0, 8.15]], -0.2, -1)
    }
    K.cap(stone, rect(bx0, bx1, end, -8.8), D); K.box(pale, bx0 - 0.15, bx1 + 0.15, end - 0.5, end + 0.3, 0, 8.4, 'b')
  }

  const M = [
    { part: stone, material: finish('sandstone', 0xdac8a8) }, { part: pale, material: finish('sandstone-pale', 0xe2d6c0) }, { part: dark, material: finish('sandstone-weathered', 0xa08c70) },
    { part: roof, material: finish('roof-metal', 0xb4bcc0, 0.6) }, { part: win, material: PALETTE.window }, { part: red, material: finish('oxblood', 0x7a4d45) },
  ]
  return M
}
if (import.meta.main) {
  const dir = new URL('../models/', import.meta.url).pathname, id = 'dresden-schloss-albrechtsberg'
  writeModel(`${dir}${id}.glb`, id, build(false)); writeModel(`${dir}${id}.detail.glb`, `${id}-detail`, build(true))
}
