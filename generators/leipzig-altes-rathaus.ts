/**
 * Altes Rathaus, Leipzig: the Renaissance town hall on the east side of the Markt.
 *
 * Frame: x east, y north, z up, turned by the placement bearing 1.8; origin inside the building, y = 0 at 112.5 m a.s.l.
 * The model was drawn in the surveyed frame; the anchor is shifted by 0.9 m east and 0.3 m north to sit on the OSM outline.
 *
 * Sources (all may shape a model):
 *   - Leipzig - Ancien Hotel de Ville.jpg, Jean-Christophe BENOIST, CC BY 4.0
 *     https://commons.wikimedia.org/wiki/File:Leipzig_-_Ancien_Hotel_de_Ville.jpg
 *   - Altes Rathaus Leipzig, Turm.jpg, Aagnverglaser, CC BY-SA 4.0
 *     https://commons.wikimedia.org/wiki/File:Altes_Rathaus_Leipzig,_Turm.jpg
 *   - Altes Rathaus Leipzig, Giebel.jpg, Aagnverglaser, CC BY-SA 4.0
 *     https://commons.wikimedia.org/wiki/File:Altes_Rathaus_Leipzig,_Giebel.jpg
 *   - Leipzig - Naschmarkt + Altes Rathaus 01 ies.jpg, Frank Vincentz, CC BY-SA 3.0
 *     https://commons.wikimedia.org/wiki/File:Leipzig_-_Naschmarkt_+_Altes_Rathaus_01_ies.jpg
 *   - Altes Rathaus - Leipzig (DED5) - 2025-11-24 - 1.jpg, Chabe01, CC BY-SA 4.0
 *     https://commons.wikimedia.org/wiki/File:Altes_Rathaus_-_Leipzig_(DED5)_-_2025-11-24_-_1.jpg
 *   - Altes Rathaus - Leipzig (DED5) - 2025-11-24 - 2.jpg, Chabe01, CC BY-SA 4.0
 *     https://commons.wikimedia.org/wiki/File:Altes_Rathaus_-_Leipzig_(DED5)_-_2025-11-24_-_2.jpg
 *   - Altes Rathaus - Leipzig (DED5) - 2025-11-24 - 3.jpg, Chabe01, CC BY-SA 4.0
 *     https://commons.wikimedia.org/wiki/File:Altes_Rathaus_-_Leipzig_(DED5)_-_2025-11-24_-_3.jpg
 *   - Altes Rathaus - Leipzig (DED5) - 2025-11-24 - 10.jpg, Chabe01, CC BY-SA 4.0
 *     https://commons.wikimedia.org/wiki/File:Altes_Rathaus_-_Leipzig_(DED5)_-_2025-11-24_-_10.jpg
 *   - Altes Rathaus - Leipzig (DED5) - 2025-11-24 - 12.jpg, Chabe01, CC BY-SA 4.0
 *     https://commons.wikimedia.org/wiki/File:Altes_Rathaus_-_Leipzig_(DED5)_-_2025-11-24_-_12.jpg
 *   - Altes Rathaus - Leipzig (DED5) - 2025-11-24 - 14.jpg, Chabe01, CC BY-SA 4.0
 *     https://commons.wikimedia.org/wiki/File:Altes_Rathaus_-_Leipzig_(DED5)_-_2025-11-24_-_14.jpg
 *   - Altes Rathaus - Leipzig (DED5) - 2025-11-24 - 16.jpg, Chabe01, CC BY-SA 4.0
 *     https://commons.wikimedia.org/wiki/File:Altes_Rathaus_-_Leipzig_(DED5)_-_2025-11-24_-_16.jpg
 *   - Altes Rathaus - Leipzig (DED5) - 2025-11-24 - 19.jpg, Chabe01, CC BY-SA 4.0
 *     https://commons.wikimedia.org/wiki/File:Altes_Rathaus_-_Leipzig_(DED5)_-_2025-11-24_-_19.jpg
 *   - J41 663 Leipzig, Altes Rathaus.jpg, Falk2, CC BY-SA 4.0
 *     https://commons.wikimedia.org/wiki/File:J41_663_Leipzig,_Altes_Rathaus.jpg
 *   - J00 135 Naschmarkt, altes Rathaus.jpg, Falk2, CC BY-SA 4.0
 *     https://commons.wikimedia.org/wiki/File:J00_135_Naschmarkt,_altes_Rathaus.jpg
 *   - Altes Rathaus - panoramio (19).jpg, Appaloosa_LE, CC BY-SA 3.0
 *     https://commons.wikimedia.org/wiki/File:Altes_Rathaus_-_panoramio_(19).jpg
 *   - Alte Handelsbörse Leipzig Rückseite.jpg, Saarländer1950, CC BY-SA 3.0 de
 *     https://commons.wikimedia.org/wiki/File:Alte_Handelsb%C3%B6rse_Leipzig_R%C3%BCckseite.jpg
 *   - DOM1, DGM1, LoD2 and DOP20, GeoSN, DL-DE-BY-2.0
 *     https://www.geodaten.sachsen.de/
 *   - Altes Rathaus (Leipzig), Wikipedia, Wikipedia contributors, CC BY-SA 4.0
 *     https://de.wikipedia.org/wiki/Altes_Rathaus_(Leipzig)
 *
 * Measured: plan corners with the bend of the Markt front, eaves, ridge, gable and tower heights from LoD2 and DOM1;
 *   window, arch and gable positions from the photos, fitted to the surveyed gables (rest error up to 0.7 m).
 * Published (Wikipedia): 93 m long, six gables to the Markt and seven to the Naschmarkt, arcade of Rochlitz porphyry 1906-1909.
 * Estimated from photos: depth of reveals and mouldings, profile of the tower hood, dormers, balcony, oriels, chimneys, all colours.
 * Invented: the inside of the arcade and passages (plain walls), hidden parts of the roof between the gables.
 * Left out: letters of the inscription (a calm band stands for it), iron window baskets, dentils, shop fittings, signs, garlands.
 * No gold: the ball, the vane, the clock and the letters are gilded, but too small for a seventh material; they are cream.
 * Doubt: way/1449665652 in the same place is only an amenity area without a building tag, so it is not replaced.
 * Night: J41 663 and J00 135 (Falk2) show walls, gables and tower shaft floodlit, slopes faint, the dark onion unlit.
 */
import { Part, writeGlb, type V3 } from './mesh'
import { PALETTE, finish } from './palette'
import { closeUp, roomFor } from './close-backs'
import { arch, bar, block, bud, cullHidden, fill, framed, gableCoping, moulding, ngon, pane, panel, plate, quad, quoins, rect, reveal, ribbon, roundel, strip, tri, walls, whole, type Contour, type Facet, type XY } from './leipzig-thomaskirche'

const range = (n: number) => Array.from({ length: n }, (_, i) => i)

// ---- measured frame -------------------------------------------------------
/** The outer walls, counter-clockwise from the south-east corner. */
const PLAN: XY[] = [[10.3, -47.2], [10.3, 44.9], [-9.5, 45.9], [-9.2, -29.6], [-8.65, -34.15], [-7.6, -42], [-6.9, -47.5]]
const Z = { floor: 5, top: 11.7, brk: 12.6, ridge: 26.4 }
const WEST_GABLES = [36.2, 23, 0.3, -12.5, -25.3, -38.1], EAST_GABLES = [36.3, 23.2, 11.2, 0.3, -12.5, -25.2, -37.6]
const TX = -9.05, TY = 11.5 // the tower's axis
const TUNNEL = [9.85, 11.2] // its middle at the Markt and at the Naschmarkt

/** The far side of what `draw` builds: the same faces turned round. */
function turned(to: Part, draw: (p: Part) => void) {
  const t = new Part(); draw(t)
  const v = (i: number): V3 => [t.pos[i], -t.pos[i + 2], t.pos[i + 1]]
  for (let i = 0; i < t.pos.length; i += 9) to.tri(v(i), v(i + 6), v(i + 3))
}
/** A free-standing slab on a facet, front at `d1`, back at `d0`, closed all round. */
function slab(p: Part, f: Facet, c: Contour, d0: number, d1: number, back = true) {
  plate(p, f, c, [], d1); reveal(p, f, c, d0, c, d1)
  if (back) turned(p, (q) => plate(q, f, c, [], d0))
}
/** An arched way through a wall that starts at the ground: its line from the left foot over the head to the right foot. */
const gate = (c: number, w: number, zs: number, seg: number, z0 = 0): XY[] => {
  const r = w / 2
  return [[c - r, z0], ...range(seg + 1).map((i): XY => { const a = Math.PI * (1 - i / seg); return [c + r * Math.cos(a), zs + r * Math.sin(a)] }), [c + r, z0]]
}
/** Closed box on a facet. */
const box = (p: Part, f: Facet, s0: number, s1: number, z0: number, z1: number, d0: number, d1: number) => {
  const c = rect(s0, s1, z0, z1); fill(p, f, c, d1); reveal(p, f, c, d0, c, d1); if (d0 < -0.03 || d0 > 0.03) turned(p, (q) => fill(q, f, c, d0))
}

export function build(hi: boolean) {
  const [pl, po, ti, gl, cu, dk] = range(6).map(() => new Part())
  const F = walls(PLAN, true), [E, N, W1, W2, W3, W4, So] = F, S = (a: number, b: number) => (hi ? a : b)
  const west = (y: number): [Facet, number] => {
    const i = y > PLAN[3][1] ? 2 : y > PLAN[4][1] ? 3 : y > PLAN[5][1] ? 4 : 5, a = PLAN[i], b = PLAN[i + 1]
    return [F[i], ((a[1] - y) / (a[1] - b[1])) * F[i].w]
  }
  const east = (y: number): [Facet, number] => [E, y + 47.2]
  const xy = (f: Facet, s: number, d: number): XY => { const v = f.at(s, 0, d); return [v[0], v[1]] }
  /** A path round a part that stands on a facet: from its left side over the front to its right side. */
  const round3 = (f: Facet, a: number, b: number, back: number, front = 0): XY[] => [xy(f, a, back), xy(f, a, front), xy(f, b, front), xy(f, b, back)]

  // ---- windows
  type Win = { c: number; w: number; z0: number; z1: number; fr?: number; one?: boolean; bare?: boolean; frame?: Part; head?: number }
  const win = (f: Facet, o: Win, d = 0): Contour => {
    const a = o.c - o.w / 2, b = o.c + o.w / 2, fr = o.fr ?? 0.22, inner = rect(a, b, o.z0, o.z1), outer = rect(a - fr, b + fr, o.z0 - (o.head ? 0.02 : fr * 0.7), o.z1 + (o.head ?? fr))
    const p = o.frame ?? po
    if (!hi) return pane(gl, f, inner, d, 0.1)
    if (o.w < 0.6) { panel({ frame: p, glass: gl }, f, d, [inner], outer); return [] }
    const h = framed({ frame: p, glass: gl }, f, d, inner, outer, 0.28, 0.07)
    // the cross of wooden bars
    const m = 0.045
    if (o.bare) return h
    bar(dk, f, [o.c + m, o.z0], [o.c + m, o.z1], 2 * m, d - 0.28, d - 0.16, 'e')
    if (!o.one) { const z = o.z0 + (o.z1 - o.z0) * 0.56; bar(dk, f, [a, z - m], [b, z - m], 2 * m, d - 0.28, d - 0.17, 'e') }
    return h
  }
  /** A shop window under a round arch: porphyry frame, stone mullion and transom. */
  const shop = (f: Facet, c: number, w: number, z0: number, zs: number, inside = false): Contour => {
    const d = 0, seg = inside ? 3 : S(5, 2), inner = arch(c, w, z0, zs, seg), outer = arch(c, w + 0.64, z0 - 0.35, zs, seg)
    if (inside && !hi) return [] // too deep in the shade of the arcade
    if (inside) { const q = hi ? inner : rect(c - w / 2, c + w / 2, z0, zs + 0.7); fill(gl, f, q, 0.1); reveal(gl, f, q, 0, q, 0.1); if (hi) bar(po, f, [c - w / 2, zs - 0.1], [c + w / 2, zs - 0.1], 0.14, 0.1, 0.18, 'e'); return [] }
    if (!hi) return pane(gl, f, rect(c - w / 2, c + w / 2, z0, zs + w * 0.36), 0, 0.1)
    framed({ frame: po, glass: gl }, f, d, inner, outer, 0.4, 0.09)
    bar(po, f, [c + 0.07, z0], [c + 0.07, zs + w / 2 - 0.02], 0.14, d - 0.4, d - 0.2, 'e'); if (w > 2.2) bar(po, f, [c - w / 2, zs - 0.16], [c + w / 2, zs - 0.16], 0.16, d - 0.4, d - 0.19, 'e')
    strip(po, f, c - 0.14, c + 0.14, zs + w / 2 + 0.2, zs + w / 2 + 0.58, 0.16)
    return inner
  }
  /** An open arch through a wall `t` thick, with a stepped order and an archivolt; `lower` is the stone below its springing. */
  const gateway = (f: Facet, c: number, w: number, zs: number, t: number, key = true): XY[] => {
    const seg = S(8, 3), b = gate(c, w, zs, seg), n = b.length, k = (i: number) => (key && hi && i && i < n - 2 ? 0.1 : 0)
    for (let i = 0; i < n - 1; i++) quad(po, f.at(...b[i + 1], k(i)), f.at(...b[i], k(i)), f.at(...b[i], -t), f.at(...b[i + 1], -t))
    if (key && hi) { // the archivolt, its inner edge level with the soffit
      const A = (k: number): XY[] => range(seg + 1).map((i): XY => { const q = Math.PI * (1 - i / seg); return [c + (w / 2 + k) * Math.cos(q), zs + (w / 2 + k) * Math.sin(q)] }), a = A(0), o = A(0.36)
      for (let i = 0; i < seg; i++) { quad(po, f.at(...a[i], 0.1), f.at(...a[i + 1], 0.1), f.at(...o[i + 1], 0.1), f.at(...o[i], 0.1)); quad(po, f.at(...o[i], 0.1), f.at(...o[i + 1], 0.1), f.at(...o[i + 1], 0), f.at(...o[i], 0)) }
    }
    if (hi) for (const k of [-1, 1]) strip(po, f, c + k * (w / 2 + 0.24) - 0.24, c + k * (w / 2 + 0.24) + 0.24, zs - 0.26, zs, 0.17)
    if (hi && key) box(po, f, c - 0.24, c + 0.24, zs + w / 2 + 0.02, zs + w / 2 + 0.75, -0.2, 0.3)
    return b
  }
  /** The front (and the inner face) of a storey with ways through it; stone below `zs` where `dado` is set. */
  const storey = (f: Facet, z1: number, ways: { line: XY[]; zs: number }[], holes: Contour[], t: number, dado = 0) => {
    const l = f.l(0), r = f.r(0), sorted = [...ways].sort((a, b) => a.line[0][0] - b.line[0][0])
    if (dado) { // piers in stone up to the springing, plaster above
      let s = l; for (const g of sorted) { plate(po, f, rect(s, g.line[0][0], 0, dado)); s = g.line[g.line.length - 1][0] } plate(po, f, rect(s, r, 0, dado))
    }
    plate(pl, f, [[r, z1], [l, z1], [l, dado], ...sorted.flatMap((g) => (dado ? g.line.slice(1, -1) : g.line)), [r, dado]], holes)
    if (t) turned(pl, (q) => plate(q, f, [[r - 0.15, z1], [l + 0.15, z1], [l + 0.15, 0], ...sorted.flatMap((g) => { const c = (g.line[0][0] + g.line[g.line.length - 1][0]) / 2, w = g.line[g.line.length - 1][0] - g.line[0][0]; return gate(c, w, g.zs, S(8, 3)) }), [r - 0.15, 0]], [], -t))
  }

  /** Lights side by side whose moulded stone frames all but touch: one frame, a stone cross in each. */
  const group = (f: Facet, cs: number[]): Contour => {
    const o = rect(cs[0] - 0.83, cs[cs.length - 1] + 0.83, Y0 - 0.16, Y1 + 0.18), L = cs.map((c) => rect(c - WW / 2, c + WW / 2, Y0, Y1)), D = -0.28
    plate(po, f, o, L, 0.08); reveal(po, f, o, 0, o, 0.08)
    for (let i = 1; i < cs.length; i++) { const m = (cs[i - 1] + cs[i]) / 2; bar(pl, f, [m + 0.07, Y0 - 0.16], [m + 0.07, Y1 + 0.18], 0.14, 0, 0.15, 'e') }
    cs.forEach((c, i) => { reveal(po, f, L[i], 0.08, L[i], D); fill(gl, f, L[i], D); bar(po, f, [c + 0.06, Y0], [c + 0.06, Y1], 0.12, D, -0.1, 'e'); bar(po, f, [c - WW / 2, 7.3], [c + WW / 2, 7.3], 0.12, D, -0.11, 'e') })
    return o
  }
  // ---- the upper storey: windows in pairs
  const Y0 = 5.75, Y1 = 8.4, WW = 1.3
  const pairs = (f: (y: number) => [Facet, number], ys: number[][]) => {
    const by = new Map<Facet, Contour[]>()
    for (const g of ys) {
      if (hi) { const q = f(g[0])[0]; by.set(q, [...(by.get(q) ?? []), group(q, g.map((y) => f(y)[1]).sort((a, b) => a - b))]) }
      else { const [q, a] = f(g[0]), [, b] = f(g[g.length - 1]); pane(gl, q, rect(Math.min(a, b) - WW / 2, Math.max(a, b) + WW / 2, Y0, Y1), 0, 0.1) }
    }
    return by
  }
  const westWin = pairs(west, [[43.4, 41.6], [39.3, 37.5], [34.4, 32.6], [29, 27.2], [23.7, 21.9], [19.5, 17.7], [5.7, 3.9], [1.7, -0.1], [-2.8, -4.6], [-8, -9.8], [-12.8, -14.6], [-17.5], [-21.1, -22.9], [-26.2, -28], [-31.1, -32.9], [-35.4, -37.15], [-39.1, -40.85], [-43.1, -44.85]])
  const eastWin = pairs(east, [[-44.2, -42.4], [-38.9, -37], [-32.6, -30.7], [-27.9, -26.1, -24.3], [-22.3], [-19.2, -17.3], [-14.3, -12.4, -10.5], [-7.3, -5.5], [-3.1, -1.3], [1.4], [4.1, 5.9], [7.9, 9.7], [12.1, 13.9], [16.7], [20.1, 21.9], [24.7, 26.5], [30.4, 32.2, 34], [37, 38.8], [41.3, 43.1]])
  for (const f of [E, W1, W2, W3, W4]) plate(pl, f, whole(f, Z.floor, Z.top), (f === E ? eastWin : westWin).get(f) ?? [])
  const nx = (x: number) => (10.3 - x) * (N.w / 19.8), sx = (x: number) => (x + 6.9) * (So.w / 17.2)
  plate(pl, N, whole(N, Z.floor, Z.top), hi ? [[7.85, 6.15], [3.2, 1.45], [-4.4, -6.3]].map((g) => group(N, g.map(nx))) : [7, 2.32, -5.35].map((x) => win(N, { c: nx(x), w: 3, z0: Y0, z1: Y1, fr: 0.18 })))
  plate(pl, So, whole(So, Z.floor, Z.top), hi ? [[2.66, 4.44], [7.66]].map((g) => group(So, g.map(sx))) : [[3.55, 3.1], [7.66, WW]].map(([x, w]) => win(So, { c: sx(x), w, z0: Y0, z1: Y1, fr: 0.18 })))
  { // the two Romanesque lights of 1230, in a porphyry frame of 1909
    const c = sx(-4.33)
    if (hi) { strip(po, So, c - 0.72, c + 0.72, 4.95, 6.7, 0.07); for (const k of [-1, 1]) { const a = arch(c + k * 0.31, 0.4, 5.2, 6.25, 5); fill(dk, So, a, 0.14); reveal(dk, So, a, 0.07, a, 0.14) } strip(dk, So, c - 0.85, c + 0.85, 6.95, 7.6, 0.08) }
    else { const a = rect(c - 0.6, c + 0.6, 5.1, 6.6); fill(dk, So, a, 0.1); reveal(dk, So, a, 0, a, 0.1) }
  }

  // ---- entablature round the whole building: moulding, plain inscription band, cornice (its dentils, some 40 cm apart, are left out)
  const entablature = (pts: XY[], closed: boolean) => {
    moulding(po, pts, closed, hi ? [[0, 9.88], [0.12, 9.95], [0.14, 10.25], [0.3, 10.4], [0.3, 10.5], [0, 10.52]] : [[0, 9.9], [0.26, 10.4], [0, 10.52]])
    moulding(po, pts, closed, hi ? [[0, 10.96], [0.14, 11], [0.14, 11.3], [0.42, 11.34], [0.7, 11.62], [0.7, 11.74], [0, 11.78]] : [[0, 10.96], [0.68, 11.6], [0.68, 11.74], [0, 11.78]])
  }
  entablature(PLAN, true)
  if (hi) for (const [a, b, z0] of [[E, N, 4.2], [N, W1, 5.1], [W4, So, 2.7], [So, E, 2.7]] as [Facet, Facet, number][]) quoins(po, a, b, z0, 9.88, 0.62, 0.95, 0.5, 0.09)


  // ---- ground floor
  // North and south ends: a passage right across behind four arches, open to both squares.
  const endWay = (f: Facet, cs: number[], w: number, zs: number) => storey(f, Z.floor, cs.map((c) => ({ line: gateway(f, c, w, zs, 0.9), zs })), [], 0.9, zs)
  endWay(N, [7.7, 3.15, -1.4, -6].map(nx), 2.5, 2.35); endWay(So, [-4.1, -0.25, 3.46, 7.2].map(sx), 2.35, 2.7)
  const NB = 39.9, SB = -40.7 // the passages' inner walls
  { const c = (45.9 - 43) * (W1.w / 75.5), t = (45.9 - TUNNEL[0]) * (W1.w / 75.5) // Markt side behind the arcade
    const ys = range(7).map((i) => 37.2 - 3.44 * i).filter((y) => y > 17), so = [3.05, -0.4, -3.85, -7.3, -10.7, -14.15, -17.6, -21.05, -24.5, -27.9]
    storey(W1, Z.floor, [{ line: gateway(W1, c, 2.6, 2.5, 0.8, false), zs: 2.5 }, { line: gate(t, 3, 2.4, S(8, 4)), zs: 2.4 }], [...ys, ...so].map((y) => shop(W1, west(y)[1], 1.95, 0.75, 2.45, true)), 0)
    for (const y of [-31.8, -36, -39]) { const [f, s] = west(y); plate(pl, f, whole(f, 0, Z.floor), [shop(f, s, 1.85, 0.95, 2.45, true), ...(y === -36 ? [shop(f, west(-39)[1], 1.85, 0.95, 2.45, true)] : [])]); if (y === -36) break }
    storey(W4, Z.floor, [{ line: gateway(W4, west(-44.5)[1], 3.3, 2.7, 0.9), zs: 2.7 }], [], 0.9, 2.7) }
  { // Naschmarkt side
    const g: Contour[] = [-38, -35.2, -31.7, -25.6, -13.8, -9.6, -5.8, -2, 5.1, 17.1, 20.5, 23.6, 27, 31.5, 34.2, 37.3].map((y, i) => shop(E, east(y)[1], [23.6, 27, 37.3].includes(y) ? 2.4 : i > 11 && y < 35 && y > 30 ? 1.7 : 2, 1.1, 2.6))
    const door = (y: number, w: number, z0: number, z1: number): Contour => { const c = east(y)[1], a = rect(c - w / 2, c + w / 2, z0, z1), o = rect(c - w / 2 - 0.25, c + w / 2 + 0.25, z0 - 0.01, z1 + 0.25); if (!hi) { fill(po, E, o, 0.08); reveal(po, E, o, 0, o, 0.08); fill(dk, E, a, 0.16); reveal(dk, E, a, 0.08, a, 0.16); return [] } return framed({ frame: po, glass: dk }, E, 0, a, o, 0.35, 0.09) }
    g.push(door(-18, 1.3, 1, 3.3), door(1.35, 1.1, 0.95, 2.9))
    if (hi) { g.push(win(E, { c: east(1.35)[1], w: 0.7, z0: 3.6, z1: 4.5, fr: 0.16, one: true }), win(E, { c: east(14.6)[1], w: 0.7, z0: 1.7, z1: 3, fr: 0.2, one: true })) ; const c = east(-18)[1]; box(po, E, c - 1.15, c + 1.15, 3.6, 3.95, -0.02, 0.45); box(po, E, c - 0.6, c + 0.6, 3.95, 4.5, -0.02, 0.3); for (const k of [-1, 1]) box(po, E, c + k * 0.98 - 0.15, c + k * 0.98 + 0.15, 0, 3.6, -0.02, 0.26) }
    storey(E, Z.floor, [{ line: gateway(E, east(-43.7)[1], 3.2, 2.7, 0.9), zs: 2.7 }, { line: gateway(E, east(42.2)[1], 3.2, 2.5, 0.9), zs: 2.5 }, { line: gate(east(TUNNEL[1])[1], 2.6, 2.7, S(8, 3)), zs: 2.7 }], g, 0)
    // the museum's portal: pilasters on pedestals under a heavy entablature
    const c = east(TUNNEL[1])[1]
    if (hi) { gateway(E, c, 2.6, 2.7, 0.9)
      for (const k of [-1, 1]) { box(po, E, c + k * 1.95 - 0.36, c + k * 1.95 + 0.36, 0, 1.9, -0.02, 0.5); box(po, E, c + k * 1.95 - 0.27, c + k * 1.95 + 0.27, 1.9, 4.25, -0.02, 0.36); box(po, E, c + k * 1.95 - 0.36, c + k * 1.95 + 0.36, 4.1, 4.32, -0.02, 0.46) }
      moulding(po, round3(E, c - 2.4, c + 2.4, -0.08, 0.02), false, [[0, 4.3], [0.42, 4.34], [0.42, 4.62], [0.75, 4.8], [0.75, 4.95], [0, 5.02]])
    } else { for (const k of [-1, 1]) strip(po, E, c + k * 1.9 - 0.45, c + k * 1.9 + 0.45, 0, 4.3, 0.4); strip(po, E, c - 2.4, c + 2.4, 4.3, 5, 0.6) }
    if (hi) for (const [a, b] of [[-36.8, -19], [-17, -8], [-4.1, 0.55], [2.15, 3.7], [7, 9.1], [13.3, 15.7], [28.6, 30.3]]) strip(po, E, east(a)[1], east(b)[1], 0, 0.95, 0.06)
  }
  // the inner faces of the long fronts within the end passages
  for (const [f, s0, s1, c, w, zs, t] of [[E, 0.4, east(SB)[1], east(-43.7)[1], 3.2, 2.7, 0.9], [E, east(NB)[1], E.w - 0.4, east(42.2)[1], 3.2, 2.5, 0.9], [W1, 0.4, west(NB)[1], (45.9 - 43) * (W1.w / 75.5), 2.6, 2.5, 0.8]] as [Facet, number, number, number, number, number, number][])
    turned(pl, (q) => plate(q, f, [[s1, 4.7], [s0, 4.7], [s0, 0], ...gate(c, w, zs, S(8, 3)), [s1, 0]], [], -t))
  turned(pl, (q) => fill(q, W3, rect(west(SB)[1] - 0.2, W3.w + 0.35, 0, 4.7), -0.9)) // the south passage begins just north of the bend
  // the inner walls of the end passages, their ceilings
  { const a = walls([[-9.6, NB], [10.3, NB]])[0], b = walls([[10.3, SB], [-7.8, SB]])[0] // a looks south: turned round
    const back = walls([[10.3, NB], [-9.4, NB]])[0], front = walls([[-7.6, SB], [10.3, SB]])[0]; void a; void b
    plate(pl, back, whole(back, 0, 4.7), [7.7, 3.15, -1.4, -6].map((x) => shop(back, 10.3 - x, 1.9, 0.7, 2.3, true))); plate(pl, front, whole(front, 0, 4.7), [-0.25, 3.46, 7.2].map((x) => shop(front, x + 7.6, 1.8, 1.1, 2.6, true)))
    void 0
    const wn = xy(W1, west(NB)[1], -0.4), ws = xy(west(SB)[0], west(SB)[1], -0.4), low = (q: XY[]) => { const [a, b, c, d] = q.map(([x, y]): V3 => [x, y, 4.7]); quad(pl, a, b, c, d) }
    low([xy(N, N.w - 0.4, -0.6), xy(N, 0.4, -0.6), [10, NB], wn]); low([ws, [10, SB], xy(So, So.w - 0.4, -0.6), xy(So, 0.4, -0.6)]) }
  { // the passage under the tower, one vault from square to square
    // one vault from the wide arch in the tower's foot to the narrower one of the portal, both ends flush with the walls
    const seg = S(8, 3), a = gate(0, 2.77, 2.7, seg), b = gate(0, 2.6, 2.7, seg), x1 = S(9.42, 10.28), P = (x: number, y: number, [s, z]: XY): V3 => [x, y + s, z]
    for (let i = 0; i < a.length - 1; i++) quad(pl, P(-11.95, TUNNEL[0], a[i]), P(-11.95, TUNNEL[0], a[i + 1]), P(x1, TUNNEL[1], b[i + 1]), P(x1, TUNNEL[1], b[i])) }

  // ---- arcade of 1906-1909
  const colN = range(8).map((i) => 43.1 - 2.69 / 2 - 3.44 * i), colS = range(13).map((i) => -39.9 + 2.69 / 2 + 3.44 * i) // middles of the arches
  const arcade = (pts: XY[], arches: [number, number][], ends: { a?: number; b?: number }) => {
    const A = walls(pts), zs = 2.65, T = 0.75, seg = S(6, 3)
    A.forEach((f, i) => {
      const y0 = pts[i], y1 = pts[i + 1], long = Math.abs(y1[1] - y0[1]) > 5
      const list = (long ? arches.filter(([y]) => y < Math.max(y0[1], y1[1]) && y > Math.min(y0[1], y1[1])).map(([y, w]) => [((y0[1] - y) / (y0[1] - y1[1])) * f.w, w]) : [[f.w / 2 + (i ? -0.1 : 0.1), 1.6]]).sort((p, q) => p[0] - q[0])
      const line = list.map(([c, w]) => gate(c, w, zs, seg, long ? zs : 0)), lo = long ? zs : 0
      const o: Contour = [[f.r(0), 4.45], [f.l(0), 4.45], [f.l(0), lo], ...line.flat(), [f.r(0), lo]]
      const l = f.l(-T), r = f.r(-T), bk: Contour = [[r, 4.45], [l, 4.45], [l, lo], ...line.flat(), [r, lo]]
      plate(po, f, o); turned(po, (q) => plate(q, f, bk, [], -T))
      if (i === 0) quad(po, f.at(0, 0, -T), f.at(0, 0, 0), f.at(0, 4.45, 0), f.at(0, 4.45, -T)); if (i === A.length - 1) quad(po, f.at(f.w, 0, 0), f.at(f.w, 0, -T), f.at(f.w, 4.45, -T), f.at(f.w, 4.45, 0))
      line.forEach((u, j) => { for (let k = 0; k < u.length - 1; k++) { const e = hi && (long || (k && k < u.length - 2)) ? 0.09 : 0; quad(po, f.at(...u[k + 1], e), f.at(...u[k], e), f.at(...u[k], -T), f.at(...u[k + 1], -T)) } const [c, w] = list[j]
        if (hi) { const A = (k: number): XY[] => range(seg + 1).map((i): XY => { const q = Math.PI * (1 - i / seg); return [c + (w / 2 + k) * Math.cos(q), zs + (w / 2 + k) * Math.sin(q)] }), a = A(0), o = A(0.31); for (let i = 0; i < seg; i++) { quad(po, f.at(...a[i], 0.09), f.at(...a[i + 1], 0.09), f.at(...o[i + 1], 0.09), f.at(...o[i], 0.09)); quad(po, f.at(...o[i], 0.09), f.at(...o[i + 1], 0.09), f.at(...o[i + 1], 0), f.at(...o[i], 0)) }; if (long) strip(po, f, c - 0.17, c + 0.17, zs + w / 2 - 0.04, zs + w / 2 + 0.45, 0.2) } })
      if (!long) return
      // piers between the arches
      for (let j = -1; j < list.length; j++) {
        const s0 = j < 0 ? f.l(0) : list[j][0] + list[j][1] / 2, s1 = j === list.length - 1 ? f.r(0) : list[j + 1][0] - list[j + 1][1] / 2, m = (s0 + s1) / 2
        const edge = j < 0 || j === list.length - 1
        if (edge && s1 - s0 > 0.55) { box(po, f, s0, s1, 0, zs, -T, 0); if (hi && s1 - s0 > 1) for (let q = 0; q < 4; q++) box(po, f, s0 - 0.06, s1 + 0.06, 0.6 + q * 0.62, 1.04 + q * 0.62, -T - 0.05, 0.08); continue }
        if (edge && s1 - s0 > 0.2 === false) continue
        const at = f.at(m, 0, -T / 2), sq = (h: number, z: number): V3[] => [[-h, -h], [h, -h], [h, h], [-h, h]].map(([x, y]): V3 => [at[0] + x, at[1] + y, z]), ring = (q: number, z: number): V3[] => range(7).map((k): V3 => [at[0] + q * Math.cos((k * 2 * Math.PI) / 7), at[1] + q * Math.sin((k * 2 * Math.PI) / 7), z])
        if (!hi) { po.loft([sq(0.33, 0), sq(0.385, zs)]); if (edge) po.cap(sq(0.385, zs), true); continue }
        if (y0[1] > 12 && j % 2 === 0) { po.loft([sq(0.4, 0), sq(0.4, 0.9)]); po.cap(sq(0.4, 0.9), true); po.loft([sq(0.33, 0.9), sq(0.33, zs - 0.25), sq(0.43, zs)]) } // square piers alternate on the north half
        else { po.loft([ring(0.43, 0), ring(0.4, 0.95)]); po.cap(ring(0.4, 0.95), true); smooth(po, at, 0.35, 0.31, 0.95, zs - 0.28, 7); po.loft([ring(0.31, zs - 0.28), ring(0.45, zs)]); po.cap(ring(0.45, zs), true) }
      }
      // urns over every pier
      const urns = [...list.slice(0, -1).map(([c, w], j) => (c + w / 2 + list[j + 1][0] - list[j + 1][1] / 2) / 2), ...(ends.a !== undefined && i === ends.a ? [0.65] : []), ...(ends.b !== undefined && i === ends.b ? [f.w - 0.65] : [])]
      if (hi) for (const s of urns) { const at = f.at(s, 0, -0.1), q = (h: number, z: number): V3[] => [[-h, -h], [h, -h], [h, h], [-h, h]].map(([x, y]): V3 => [at[0] + x, at[1] + y, z]); { const b = q(0.29, 5.5); po.loft([q(0.2, 5), b]); for (let k = 0; k < 4; k++) tri(po, b[k], b[(k + 1) % 4], [at[0], at[1], 6.2]) } }
    })
    moulding(po, pts, false, hi ? [[0, 4.45], [0.12, 4.5], [0.16, 4.72], [0.38, 4.86], [0.38, 5.02], [-0.3, 5.06]] : [[0, 4.45], [0.36, 4.85], [0.36, 5.02], [-0.3, 5.06]])
    return A
  }
  /** Round, smooth shaft. */
  function smooth(p: Part, at: V3, r0: number, r1: number, z0: number, z1: number, n: number) {
    const v = (r: number, z: number, i: number): V3 => [at[0] + r * Math.cos((2 * Math.PI * i) / n), at[1] + r * Math.sin((2 * Math.PI * i) / n), z], m = (i: number): V3 => [Math.cos((2 * Math.PI * i) / n), Math.sin((2 * Math.PI * i) / n), 0]
    for (let i = 0; i < n; i++) { p.tri(v(r0, z0, i), v(r0, z0, i + 1), v(r1, z1, i + 1), undefined, undefined, undefined, [m(i), m(i + 1), m(i + 1)]); p.tri(v(r0, z0, i), v(r1, z1, i + 1), v(r1, z1, i), undefined, undefined, undefined, [m(i), m(i + 1), m(i)]) }
  }
  /** The pine cones that crown gables and piers. */
  function cone(p: Part, x: number, y: number, z: number, r: number, h: number) {
    const n = 4, ring = (q: number, t: number): V3[] => range(n).map((i): V3 => [x + q * Math.cos((i * 2 * Math.PI) / n), y + q * Math.sin((i * 2 * Math.PI) / n), z + t * h])
    const R = [ring(r * 0.55, 0), ring(r * 1.1, 0.4)]
    p.loft(R); for (let i = 0; i < n; i++) tri(p, R[1][i], R[1][(i + 1) % n], [x, y, z + h])
  }
  const knee: XY = [-12.05, -39.9 + 2.69 * 3 + 0.75 * 2.5]
  arcade([[-9.3, 44.4], [-12.68, 44.4], [-12.6, 15.8]], colN.map((y) => [y, 2.69]), { a: 1 })
  arcade([[-12.35, 7.1], knee, [-11.05, -41.2], [-7.7, -41.2]], [...colS.map((y): [number, number] => [y, 2.69]), [5.95, 1.75]], { b: 1 })
  const lid = (q: V3[]) => { for (let i = 1; i < q.length - 1; i++) { const u = (v: V3, z: number): V3 => [v[0], v[1], z]; tri(po, u(q[0], 5.02), u(q[i], 5.02), u(q[i + 1], 5.02)); tri(pl, u(q[0], 4.45), u(q[i + 1], 4.45), u(q[i], 4.45)) } }
  lid([[-9.1, 15.6, 0], [-9.1, 44.3, 0], [-12.6, 44.3, 0], [-12.55, 15.6, 0]]); lid([[-9, 7.2, 0], [-12.3, 7.2, 0], [knee[0] + 0.05, knee[1], 0], [-9, knee[1], 0]]); lid([[-9, knee[1], 0], [knee[0] + 0.05, knee[1], 0], [-11, -41.15, 0], [-7.6, -41.15, 0]])

  // ---- the main roof
  const RX = (y: number) => (y > -35 ? 0.6 : 0.6 + ((-35 - y) / 12.4) * 0.6)
  { const eave = (f: Facet, s: number, d: number, z: number) => f.at(s, z, d), y0 = 45.55, yr = 45.1, y1 = -47.05 // both ends run into the end gables, the north one along its slant
    const side = (kn: [Facet, number, number, number?][]) => { for (let i = 0; i < kn.length - 1; i++) { const [f, a, ya, ra = ya] = kn[i], [g, b, yb, rb = yb] = kn[i + 1]
      const A = eave(f, a, 0.3, 11.74), B = eave(g, b, 0.3, 11.74), C = eave(f, a, -1.45, Z.brk), D = eave(g, b, -1.45, Z.brk), R: V3 = [RX(ya), ra, Z.ridge], Q: V3 = [RX(yb), rb, Z.ridge]
      quad(ti, A, B, D, C); quad(ti, C, D, Q, R)
      for (const [end, a0, c0, k] of [[i === 0, A, C, 1], [i === kn.length - 2, B, D, -1]] as [boolean, V3, V3, number][]) if (end) { const u: V3 = [c0[0], c0[1], 11.78]; if (k > 0) tri(pl, a0, c0, u); else tri(pl, a0, u, c0) } } } // closes the foot of the slope beside the end gables
    side([[W1, west(y0)[1], y0, yr], [W1, W1.w, PLAN[3][1]]]); side([[W2, 0, PLAN[3][1]], [W2, W2.w, PLAN[4][1]]]); side([[W3, 0, PLAN[4][1]], [W3, W3.w, PLAN[5][1]]]); side([[W4, 0, PLAN[5][1]], [W4, west(y1)[1], y1]]); side([[E, east(y1)[1], y1], [E, east(-35)[1], -35]]); side([[E, east(-35)[1], -35], [E, east(44.65)[1], 44.65, yr]])
    if (hi) { const r = walls([[0.6, yr], [0.6, -35]])[0], q = walls([[0.6, -35], [1.2, y1]])[0]; for (const f of [r, q]) { const c: XY[] = [[-0.22, Z.ridge - 0.25], [0.22, Z.ridge - 0.25], [0, Z.ridge + 0.14]]; for (const [a, b] of [[1, 2], [2, 0]]) quad(ti, f.at(0, c[a][1], c[a][0]), f.at(f.w, c[a][1], c[a][0]), f.at(f.w, c[b][1], c[b][0]), f.at(0, c[b][1], c[b][0])) } } }
  /** Depth behind the wall where the main roof reaches height z. */
  const deep = (z: number) => 1.45 + (z - Z.brk) / 1.66

  // ---- the transverse gables
  const post = (f: Facet, s: number, z: number, d: number, h = 0.62, r = 0.24) => { // a stub with its cone
    const at = f.at(s, 0, d), q = (k: number, y: number): V3[] => { const a = f.at(s - k, y, d + k), b = f.at(s + k, y, d + k), c = f.at(s + k, y, d - k), e = f.at(s - k, y, d - k); return [a, b, c, e] }
    if (hi) { const t: V3 = [at[0], at[1], z + h + r * 3.4], b = q(r * 1.12, z + h); po.loft([q(0.19, z), b]); for (let i = 0; i < 4; i++) tri(po, b[i], b[(i + 1) % 4], t) }
    else { const t: V3 = [at[0], at[1], z + h + 0.8]; const [u, v, w, x] = q(0.27, z), b = [u, v, [(w[0] + x[0]) / 2, (w[1] + x[1]) / 2, z] as V3]; for (let i = 0; i < 3; i++) tri(po, b[i], b[(i + 1) % 3], t) }
  }
  const curl = (f: Facet, s: number, z0: number, z1: number, w: number, k: number, d0: number, d1: number, t = 0.36) => { // the S-scroll between two steps; `s` is the upper wall's edge, k the side it lies on
    const h = z1 - z0, P: XY[] = ([[0.95, 0.12], [0.45, 0.2], [0.22, 0.72], [0.6, 0.92]] as XY[]).map(([a, b]) => [s + k * a * w, z0 + b * h])
    ribbon(po, f, k > 0 ? P : P.reverse(), t, d0, d1, true)
  }
  const ends4 = hi ? 1 : 0
  type G = { arched?: boolean; dial?: boolean }
  /** The four lights of a gable's lower storey: their moulded frames all but touch, so they are drawn as one. */
  const four = (f: Facet, c: number): Contour => {
    const o = rect(c - 3.12, c + 3.12, 12.66, 14.45), L = [-2.45, -0.82, 0.82, 2.45].map((s) => rect(c + s - 0.42, c + s + 0.42, 12.85, 14.12))
    plate(po, f, o, L, 0.08); reveal(po, f, o, 0, o, 0.08)
    for (const l of L) { reveal(po, f, l, 0.08, l, -0.26); fill(gl, f, l, -0.26) }
    for (const s of [-1.635, 0, 1.635]) bar(pl, f, [c + s + 0.08, 12.66], [c + s + 0.08, 14.45], 0.16, 0, 0.15, 'e') // the wall between them
    return o
  }
  /** A course whose top runs over the wall ends 7 cm behind it, so its end does not lie in the wall's back; the others end level with it. */
  const over = (p: [number, number][]) => (p[p.length - 1][0] < 0 ? 0.07 : 0)
  const gable = (f: Facet, c: number, o: G = {}) => {
    const T = 0.5, h1 = 3.7, h2 = 2.15, n = 0.98, z1 = 15.8, z2 = 18.7
    // the roof behind it, and the cheeks
    { const zr = 20.7, ze = 15, he = h1 + S(0.03, 0), P = (s: number, z: number, d: number) => f.at(c + s, z, -d)
      quad(ti, P(he, ze, 0.47), P(he, ze, deep(ze) + 0.1), P(0, zr, deep(zr) + 0.1), P(0, zr, 0.47)); quad(ti, P(-he, ze, deep(ze) + 0.1), P(-he, ze, 0.47), P(0, zr, 0.47), P(0, zr, deep(zr) + 0.1))
      if (hi) tri(pl, P(-he, ze, 0.47), P(he, ze, 0.47), P(0, zr, 0.47)) // closes the roof's front behind the scrolls
      quad(pl, P(h1, Z.top, 0), P(h1, Z.top, 3.1), P(h1, ze + 0.1, 3.1), P(h1, ze + 0.1, 0)); quad(pl, P(-h1, Z.top, 3.1), P(-h1, Z.top, 0), P(-h1, ze + 0.1, 0), P(-h1, ze + 0.1, 3.1)) }
    if (!hi) {
      // the scrolls as slopes, the storeys' windows as one band each
      const half: XY[] = [[h1, Z.top], [h1, z1], [h2, 17.1], [h2, 19.7], [0, 22.4]], C: Contour = [...half, ...half.slice(0, -1).reverse().map(([s, z]): XY => [-s, z])].map(([s, z]): XY => [c + s, z]), B: Contour = [[c - h1, 14.6], [c + h1, 14.6], ...C.slice(1, -1)]
      plate(pl, f, C); { const K: Contour = [C[C.length - 1], ...C.slice(0, -1)]; reveal(pl, f, K, -T, K, 0, false) } turned(pl, (q) => fill(q, f, B.map(([s, z]): XY => [s, z]), -T))
      box(po, f, c - h1 - 0.15, c + h1 + 0.15, 15.3, 15.8, 0, 0.22)
      pane(gl, f, rect(c - 2.75, c + 2.75, 12.85, 14.15), 0, 0.1)
      pane(gl, f, o.arched ? rect(c - 0.5, c + 0.5, 16.3, 18) : rect(c - 1.25, c + 1.25, 16.45, 17.7), 0, 0.1)
      for (const k of [-1, 1]) post(f, c + k * 3.4, z1, -0.25)
      post(f, c, 21.9, -0.25, 0.4); return
    }
    plate(pl, f, rect(c - h1, c + h1, Z.top, z1), [four(f, c)])
    { const b = rect(c - h1, c + h1, ze1, z1); reveal(pl, f, b, -T, b, 0); turned(pl, (q) => fill(q, f, b, -T)) }
    const mid: Contour = rect(c - h2, c + h2, z1, z2)
    plate(pl, f, mid, o.arched ? [framed({ frame: po, glass: gl }, f, 0, arch(c, 0.95, 16.3, 17.7, 6), arch(c, 1.45, 16.05, 17.7, 6), 0.28, 0.08)] : [-0.92, 0.92].map((s) => win(f, { c: c + s, w: 0.8, z0: 16.45, z1: 17.7, fr: 0.24, head: 0.3, bare: true })))
    if (o.arched) { bar(dk, f, [c + 0.05, 16.3], [c + 0.05, 18.15], 0.1, -0.28, -0.16, 'e'); for (const z of [16.8, 17.4]) bar(dk, f, [c - 0.47, z], [c + 0.47, z], 0.08, -0.28, -0.17, 'e') }
    reveal(pl, f, mid, -T, mid, 0); turned(pl, (q) => fill(q, f, mid, -T))
    const half: XY[] = [[h2, z2], [h2, 20], [1.72, 20], [1.45, 19.55], [n, 20.05], [n, 21.25]], top: Contour = [...half, ...half.map(([s, z]): XY => [-s, z]).reverse()].map(([s, z]): XY => [c + s, z])
    slab(pl, f, top, -T, 0)
    if (o.dial) { strip(dk, f, c - 0.55, c + 0.55, 19.05, 20.6, 0.1); ribbon(pl, f, range(9).map((i): XY => [c + 0.4 * Math.cos((i * Math.PI) / 4), 19.85 + 0.4 * Math.sin((i * Math.PI) / 4)]), 0.1, 0.1, 0.17) }
    else for (const k of [-1, 1]) { const r = roundel(c + k * 0.36, 19.6, 0.2, 6); fill(dk, f, r, 0.06); reveal(dk, f, r, 0, r, 0.06) }
    // scrolls, courses and cornices, the crowning pediment
    for (const k of [-1, 1]) {
      const q: XY[] = [[1.72, 20.0], [1.45, 19.56], [n + 0.02, 20.0], [n + 0.02, 20.62]].map(([s, z]): XY => [c + k * s, z]); ribbon(po, f, k > 0 ? q.reverse() : q, 0.24, -T - 0.04, 0.1, true)
      curl(f, c + k * h2, z1 + 0.1, 18.15, 1.25, k, -T + 0.05, -0.05)
      post(f, c + k * 3.4, z1, -0.26); post(f, c + k * 1.93, 20, -0.26, 0.42, 0.2)
    }
    const m = (h: number, prof: [number, number][], back = 0.9) => moulding(po, round3(f, c - h, c + h, -back - over(prof)), false, prof)
    m(h1, [[0, 12.42], [0.15, 12.62], [0, 12.7]]); m(h1, [[0, 14.72], [0.17, 14.94], [0, 15.02]]); m(h1, [[0, 15.36], [0.32, 15.66], [0.32, 15.8], [-T, 15.86]], T)
    m(h2, [[0, 16.02], [0.14, 16.2], [0, 16.28]], T); m(h2, [[0, 18.06], [0.15, 18.24], [0, 18.32]], T); m(h2, [[0, 18.48], [0.26, 18.76], [-T, 18.86]], T)
    m(n, [[0, 21], [0.28, 21.34], [0, 21.36]], T)
    { const t: Contour = [[c - 1.3, 21.36], [c + 1.3, 21.36], [c, 22.36]], u: Contour = [[c - 0.8, 21.48], [c + 0.8, 21.48], [c, 22.1]]; slab(po, f, t, -T - 0.08, 0.14); plate(pl, f, u, [], 0.21); reveal(pl, f, u, 0.14, u, 0.21) }
    post(f, c, 22.22, -0.2, 0.38, 0.2)
  }
  const ze1 = 14.6
  WEST_GABLES.forEach((y) => { const [f, s] = west(y); gable(f, s) }); EAST_GABLES.forEach((y) => gable(E, east(y)[1], { arched: y === 0.3, dial: y === 11.2 }))
  void ends4

  // ---- dormers: broad timber ones on the eaves, small ones in two rows above
  const shed = (f: Facet, c: number, n: number) => {
    const w = 0.92 * n + 0.24, a = c - w / 2, b = c + w / 2, z0 = 11.85, z1 = 14.3, d = -0.35, P = (s: number, z: number, k: number) => f.at(s, z, -k)
    const hs = range(n).map((i) => rect(a + 0.24 + i * 0.92, a + 0.92 + i * 0.92, 12.45, 13.85))
    if (hi) { plate(dk, f, rect(a, b, z0, z1), hs, d); for (const h of hs) { reveal(dk, f, h, d, h, d - 0.14); fill(gl, f, h, d - 0.14); } }
    else { fill(dk, f, rect(a, b, z0, z1), d); const q = rect(a + 0.2, b - 0.2, 12.45, 13.8); fill(gl, f, q, d + 0.1); reveal(gl, f, q, d, q, d + 0.1, false) }
        const e = S(0.25, 0), D = 4.55, zD = 17.72, lo = 14.02, k0 = S(0.05, 0.3) // roof with a soffit and closed ends; the cheeks reach up into it
    quad(dk, P(b, z0, 0.35), P(b, z0, 3), P(b, zD - 0.07, D), P(b, 14.33, 0.35)); quad(dk, P(a, z0, 3), P(a, z0, 0.35), P(a, 14.33, 0.35), P(a, zD - 0.07, D))
    if (!hi) { quad(ti, P(a, 14.3, k0), P(b, 14.3, k0), P(b, zD, D), P(a, zD, D)); return }
    quad(ti, P(a - e, lo + 0.14, 0.05), P(b + e, lo + 0.14, 0.05), P(b + e, zD, D), P(a - e, zD, D))
    quad(ti, P(a - e, lo, 0.05), P(b + e, lo, 0.05), P(b + e, lo + 0.14, 0.05), P(a - e, lo + 0.14, 0.05))
    quad(ti, P(a - e, lo, 0.05), P(a - e, zD - 0.14, D), P(b + e, zD - 0.14, D), P(b + e, lo, 0.05))
    quad(ti, P(b + e, lo, 0.05), P(b + e, zD - 0.14, D), P(b + e, zD, D), P(b + e, lo + 0.14, 0.05)); quad(ti, P(a - e, zD - 0.14, D), P(a - e, lo, 0.05), P(a - e, lo + 0.14, 0.05), P(a - e, zD, D))
  }
  const hatch = (f: Facet, c: number, z0: number) => { // one light under a small roof that runs up into the slope
    const w = 0.62, z1 = z0 + 1.65, k = deep(z0) - 0.05, P = (s: number, z: number, q: number) => f.at(c + s, z, -q), D = (z1 + 0.05 - 0.9 * k - Z.brk + 1.66 * 1.45) / 0.76, zD = z1 + 0.05 + 0.9 * (D - k)
    if (hi) { const h = arch(c, 0.72, z0 + 0.45, z1 - 0.62, 3); plate(dk, f, rect(c - w, c + w, z0 - 0.1, z1 + 0.1), [h], -k); reveal(dk, f, h, -k, h, -k - 0.12); fill(gl, f, h, -k - 0.12) } else { fill(dk, f, rect(c - w, c + w, z0, z1), -k); if (hi) fill(gl, f, rect(c - 0.36, c + 0.36, z0 + 0.45, z1 - 0.25), -k + 0.08) }
    // the cheeks run up between the roof's two faces, to where it meets the slope
    // tiled like the slope
    if (!hi) { const d1 = (z1 - 0.9 * k - Z.brk + 1.66 * 1.45) / 0.76, t = z1 + 0.9 * (d1 - k); tri(ti, P(w, z0, k), P(w, t, d1), P(w, z1, k)); tri(ti, P(-w, z0, k), P(-w, z1, k), P(-w, t, d1)); quad(ti, P(-w, z1, k), P(w, z1, k), P(w, t, d1), P(-w, t, d1)); return }
    tri(ti, P(w, z0 - 0.1, k), P(w, zD - 0.06, D), P(w, z1 + 0.1, k)); tri(ti, P(-w, z0 - 0.1, k), P(-w, z1 + 0.1, k), P(-w, zD - 0.06, D))
    const e = w + 0.14, a = k - 0.22, za = z1 - 0.14
    quad(ti, P(-e, za + 0.12, a), P(e, za + 0.12, a), P(e, zD, D), P(-e, zD, D)); if (hi) { quad(ti, P(-e, za, a), P(e, za, a), P(e, za + 0.12, a), P(-e, za + 0.12, a)); quad(ti, P(-e, za, a), P(-e, zD - 0.12, D), P(e, zD - 0.12, D), P(e, za, a)); quad(ti, P(e, za, a), P(e, zD - 0.12, D), P(e, zD, D), P(e, za + 0.12, a)); quad(ti, P(-e, zD - 0.12, D), P(-e, za, a), P(-e, za + 0.12, a), P(-e, zD, D)) }
  }
  for (const [y, n, small] of [[42.4, 3, 1], [29.6, 4, 1], [17.75, 2, 1], [5.6, 2, 0], [-6.1, 4, 1], [-18.9, 4, 1], [-31.9, 3, 1], [-44.4, 2, 1]]) { const [f, s] = west(y); shed(f, s, n); if (small) for (const z of hi ? [17.5, 20.6] : [19]) hatch(f, s, z) }
  for (const [y, n, small] of [[42.4, 3, 1], [29.7, 4, 0], [17.2, 2, 1], [5.75, 2, 1], [-6.1, 4, 1], [-18.8, 4, 1], [-31.4, 4, 1], [-43.7, 3, 1]]) { shed(E, east(y)[1], n); if (small) for (const z of hi ? [17.5, 20.6] : [19]) hatch(E, east(y)[1], z) }
  for (const [x, y, w, l, top] of [[4.3, 29.6, 0.75, 1, 26.9], [4, 19.9, 0.45, 0.45, 22.6], [3.6, 2.6, 0.45, 0.45, 23.2], [2.6, -33.6, 0.5, 0.5, 24.6]]) { block(pl, x - w, x + w, y - l, y + l, Z.ridge - (Math.abs(x + w - 0.6)) * 1.66 - 0.6, top); if (hi) { block(po, x - w - 0.12, x + w + 0.12, y - l - 0.12, y + l + 0.12, top - 0.35, top - 0.1); block(po, x - w - 0.06, x + w + 0.06, y - l - 0.06, y + l + 0.06, top, top + 0.18) } }

  for (const f of [N, So]) for (const a of [0, f.w - 1]) quad(pl, f.at(a, 11.77, 0), f.at(a + 1, 11.77, 0), f.at(a + 1, 11.77, -1), f.at(a, 11.77, -1)) // wall tops beside the end gables

  // ---- the stepped end gables
  const endGable = (f: Facet, hw: number[], lights: number[][]) => {
    const c = f.w / 2, T = 0.6, zt = [Z.top, 15.7, 19.8, 23.3, 25.8, 26.8]
    const side = (h: number, p: [number, number][]): XY[] => round3(f, c - h, c + h, -T - over(p))
    for (let i = 0; i < 5; i++) {
      const h = hw[i], a = zt[i], b = zt[i + 1], r = rect(c - h, c + h, a, b), holes = !hi ? [] : (lights[i] ?? []).map((s) => win(f, { c: c + s, w: 0.86, z0: a + 1.05, z1: a + [2.15, 2.1, 1.75][i], fr: 0.3, head: 0.55 }))
      if (!hi && lights[i]) { const z0 = a + 1.05, z1 = a + [2.15, 2.1, 1.75][i], L = lights[i], n = L.length; for (const g of [L]) pane(gl, f, rect(c + g[0] - 0.43, c + g[n - 1] + 0.43, z0, z1), 0, 0.1) }
      plate(pl, f, r, holes); reveal(pl, f, r, -T, r, 0); turned(pl, (q) => fill(q, f, r, -T))
      if (i < 4) {
        if (hi) { const m = (p: [number, number][]) => moulding(po, side(h, p), false, p); m([[0, a + 0.68], [0.17, a + 0.9], [0, a + 0.98]]); m([[0, b - 1], [0.2, b - 0.76], [0, b - 0.66]]); m([[0, b - 0.45], [0.36, b - 0.14], [0.36, b], [-T, b + 0.06]]) }
        else if (i < 2) strip(po, f, c - h, c + h, b - 0.5, b, 0.25)
        for (const k of [-1, 1]) { post(f, c + k * (h - 0.35), b, -0.3, 0.55, 0.26); if (hi) curl(f, c + k * hw[i + 1], b + 0.08, b + Math.min(2.5, (zt[i + 2] - b) * 0.95), Math.min(1.5, hw[i] - hw[i + 1] - 0.3), k, -T + 0.08, -0.06, 0.42) }
        if (hi && i < 2) for (const k of [-1, 1]) strip(pl, f, c + k * (h - 0.6) - 0.28, c + k * (h - 0.6) + 0.28, a, b - 1, 0.07)
      }
    }
    if (hi) { for (const [s, z] of [[-0.65, 24.35], [0.65, 24.35], [0, 26.3]]) { const r = roundel(c + s, z, 0.22, 8); fill(dk, f, r, 0.06); reveal(dk, f, r, 0, r, 0.06) } { const p: [number, number][] = [[-0.3, 26.75], [0.05, 26.85], [0.05, 27.35], [0.3, 27.7], [0.3, 27.85], [-T, 27.9]]; moulding(po, side(1.3, p), false, p) } }
    else strip(po, f, c - 1.3, c + 1.3, 26.8, 27.85, 0.25)
    slab(pl, f, rect(c - 1.28, c + 1.28, 26.8, 27.85), -T, 0); slab(po, f, [[c - 1.65, 27.85], [c + 1.65, 27.85], [c, 28.85]], -T - 0.1, 0.28)
    post(f, c, 28.7, -0.2, 0.35, 0.24)
  }
  endGable(So, [8.25, 6.15, 4.1, 2.5, 1.07], [[-2.8, -1.2, 1.2, 2.8], [-1.25, 1.25], [-1.2, 1.2]]); endGable(N, [9.5, 7, 4.6, 2.75, 1.1], [[-2.05, -0.7, 0.7, 2.05], [-1.9, -0.65, 0.65, 1.9], [-1.25, 1.25]])

  // ---- the stone oriels
  const oriel = (f: Facet, c: number, z0: number) => {
    const h = 1.22, d = 1.25, pts = round3(f, c - h, c + h, 0, d), O = walls(pts)
    O.forEach((g, i) => {
      if (hi) { const w = g.w - 0.56, holes = [framed({ frame: po, glass: gl }, g, 0, rect(g.w / 2 - w / 2, g.w / 2 + w / 2, 5.85, 8.5), rect(0.02, g.w - 0.02, 5.6, 8.95), 0.22, 0.05)]; plate(pl, g, rect(0, g.w, 5, 9.7), holes); if (i === 1) { for (const s of [-0.32, 0.32]) bar(dk, g, [g.w / 2 + s + 0.05, 5.85], [g.w / 2 + s + 0.05, 8.5], 0.1, -0.22, -0.08, 'e') } else bar(dk, g, [g.w / 2 + 0.04, 5.85], [g.w / 2 + 0.04, 8.5], 0.08, -0.22, -0.1, 'e'); bar(dk, g, [0.28, 7.3], [g.w - 0.28, 7.3], 0.1, -0.22, -0.09, 'e') }
      else { plate(pl, g, rect(0, g.w, 5, 9.7)); if (i === 1) box(gl, g, 0.25, g.w - 0.25, 5.85, 8.5, 0, 0.1) }
    })
    if (hi) moulding(po, pts, false, [[0, 4.95], [0.16, 5.02], [0.16, 5.16], [0, 5.24]]); if (hi) moulding(po, pts, false, [[0, 9.3], [0.2, 9.52], [0.2, 9.7], [-0.4, 9.74]])
    // corbel: curved underneath
    const q = [[0, z0], [0.45, z0 + 0.08], [0.95, z0 + 0.35], [d, z0 + 0.62], [d, 4.98]], L = (s: number, k: number) => f.at(c + s, q[k][1], q[k][0])
    for (let k = 0; k < 4; k++) quad(po, L(-h, k), L(h, k), L(h, k + 1), L(-h, k + 1))
    for (const s of [-h, h]) for (let k = 0; k < 4; k++) { const a = f.at(c + s, 4.98, 0), b = L(s, k), e = L(s, k + 1); if (s > 0) tri(po, a, e, b); else tri(po, a, b, e) }
    // its little gabled roof
    const P = (s: number, z: number, k: number) => f.at(c + s, z, k), g = h + 0.3, za = 9.72, zr = 10.85, D = d + 0.3
    slab(pl, f, [[c - h, za], [c + h, za], [c, za + 0.95]], 0, d + 0.02, false); if (hi) gableCoping(po, { ...f, at: (s, z, k) => f.at(s, z, k + d + 0.02) }, c, h + 0.22, za + 0.02, za + 1, 0.2, 0.2)
    quad(dk, P(g, za, D), P(g, za, 0), P(0, zr, 0), P(0, zr, D)); quad(dk, P(-g, za, 0), P(-g, za, D), P(0, zr, D), P(0, zr, 0)); quad(dk, P(g, za - 0.12, 0), P(g, za - 0.12, D), P(0, zr - 0.14, D), P(0, zr - 0.14, 0)); quad(dk, P(-g, za - 0.12, D), P(-g, za - 0.12, 0), P(0, zr - 0.14, 0), P(0, zr - 0.14, D))
    for (const k of [-1, 1]) { const r = [P(k * g, za - 0.12, D), P(0, zr - 0.14, D), P(0, zr, D), P(k * g, za, D)]; if (k > 0) r.reverse(); quad(dk, r[0], r[1], r[2], r[3]) }
    quad(dk, P(g, za - 0.12, D), P(g, za - 0.12, 0), P(g, za, 0), P(g, za, D)); quad(dk, P(-g, za - 0.12, 0), P(-g, za - 0.12, D), P(-g, za, D), P(-g, za, 0))
  }
  oriel(N, nx(-1.4), 3.95); oriel(So, sx(-0.38), 4.2)

  // ---- down pipes with their hoppers
  if (hi) for (const [f, s, z0] of [...[30.8, 18.9, -6.3, -19.5, -33.95].map((y) => [...west(y), 5]), [W4, W4.w - 1.1, 0], ...[-46.1, -29.5, -20.9, -4.5, 2.7, 18.6, 28.6, 44.1].map((y) => [E, east(y)[1], 0])] as [Facet, number, number][]) { box(dk, f, s - 0.08, s + 0.08, z0, 11, 0.1, 0.26); box(dk, f, s - 0.16, s + 0.16, 10.85, 11.5, 0.1, 0.6) }

  // ---- the stair tower
  const TB: XY[] = [[-9, 15.9], [-12.75, 15.9], [-12.75, 7], [-9, 7]], B = walls(TB), [bn, bw, bs] = B, pc = 15.9 - TUNNEL[0]
  { const way = gateway(bw, pc, 2.75, 2.7, 0.8), Q: Contour = [[1.6, 3.35], [2.7, 3.1], [2.7, 4.35], [1.6, 4.6]], q2: Contour = [[1.4, 3.15], [2.9, 2.8], [2.9, 4.5], [1.4, 4.85]]
    const w = hi ? framed({ frame: po, glass: gl }, bw, 0, Q, q2, 0.25, 0.08) : []; if (hi) bar(dk, bw, [2.2, 3.23], [2.2, 4.47], 0.08, -0.25, -0.12, 'e')
    storey(bw, Z.floor, [{ line: way, zs: 2.7 }], [w], 0)
    plate(pl, bw, whole(bw, Z.floor, Z.top), [win(bw, { c: 3.6, w: 0.95, z0: 5.75, z1: 7.4, fr: 0.2 }), win(bw, { c: 5.6, w: 1, z0: 5.12, z1: 7.4, fr: 0.2 })])
    for (const f of [bn, bs]) plate(pl, f, whole(f, 0, Z.top), hi ? [win(f, { c: f === bn ? 2.2 : f.w - 2.2, w: 0.8, z0: 5.75, z1: 7.4, fr: 0.2 })] : [])
    entablature(TB, false); if (hi) { quoins(po, bn, bw, 5.1, 8, 0.58, 0.9, 0.5, 0.09); quoins(po, bw, bs, 5.1, 8, 0.58, 0.9, 0.5, 0.09); quoins(po, bn, bw, 0, 4.6, 0.58, 0.9, 0.5, 0.09); strip(po, bw, 0.95, pc - 2.7, 0, 0.9, 0.1) }
    // portal: pairs of columns on high pedestals carry the entablature under the balcony
    for (const k of [-1, 1]) { const m = pc + k * 2.12
      box(po, bw, m - 0.56, m + 0.56, 0, 0.75, -0.02, 0.78); box(po, bw, m - 0.5, m + 0.5, 0.75, 1.95, -0.02, 0.7); if (hi) box(po, bw, m - 0.57, m + 0.57, 1.8, 2, -0.02, 0.78)
      if (hi) { for (const e of [-0.27, 0.27]) { const at = bw.at(m + e, 0, 0.42); smooth(po, at, 0.19, 0.16, 2, 3.85, 7); box(po, bw, m + e - 0.23, m + e + 0.23, 3.77, 4.02, 0.2, 0.66) } const h = bw.at(pc + k * 1.47, 0, 0.13); cone(pl, h[0], h[1], 3.35, 0.15, 0.55) } else box(po, bw, m - 0.42, m + 0.42, 1.95, 4, 0.2, 0.62) }
    moulding(po, round3(bw, pc - 2.7, pc + 2.7, 0, 0.55), false, hi ? [[-0.5, 4], [0.1, 4.02], [0.1, 4.45], [0.32, 4.6], [0.32, 4.74], [0, 4.76]] : [[-0.5, 4], [0.2, 4.05], [0.2, 4.74], [0, 4.76]]) }
  { // balcony and its bell-shaped lead roof
    const o = (a: number, b: number): XY[] => [[-9.3, 15.9 + b], [-12.75 - a, 15.9 + b], [-12.75 - a, 7 - b], [-9.3, 7 - b]], ring = (a: number, b: number, z: number) => o(a, b).map(([x, y]): V3 => [x, y, z])
    const deck = o(1.95, 0.95), D = walls(deck)
    const lo = ring(1.95, 0.95, 4.76), up = ring(1.95, 0.95, 5.08); for (let i = 0; i < 3; i++) quad(dk, lo[i], lo[i + 1], up[i + 1], up[i]); quad(dk, up[0], up[1], up[2], up[3]); quad(dk, lo[3], lo[2], lo[1], lo[0])
    if (hi) for (const [s, f] of [[1.2, bw], [2.3, bw], [8.3, bw]] as [number, Facet][]) { box(pl, f, s - 0.18, s + 0.18, 4.25, 4.76, -0.02, 1.4); box(pl, f, s - 0.18, s + 0.18, 3.85, 4.25, -0.02, 0.7) }
    D.forEach((f, i) => {
      const n = i === 1 ? S(5, 2) : S(2, 1), zc = 8.1
      if (!hi) { box(dk, f, 0, f.w, 5.6, 6.15, -0.12, 0); for (let k = i === 1 ? 0 : 1; k <= n - (i === 1 ? 0 : 1); k++) { const s = Math.min(f.w - 0.16, Math.max(0, (f.w * k) / n - 0.08)), q = (z: number): V3[] => [f.at(s, z, 0), f.at(s + 0.16, z, 0), f.at(s + 0.16, z, -0.16), f.at(s, z, -0.16)]; dk.loft([q(5.08), q(zc)]) } return }
      box(dk, f, 0, f.w, 6.02, 6.16, -0.17, 0); box(dk, f, 0, f.w, 5.14, 5.24, -0.14, -0.03)
      const c = Math.round(f.w / 0.65); for (let k = 1; k < c; k++) { const at = f.at((f.w * k) / c, 0, -0.085), q = (h: number, z: number): V3[] => [[-h, 0], [0, -h], [h, 0], [0, h]].map(([x, y]): V3 => [at[0] + x, at[1] + y, z]); dk.loft([q(0.09, 5.22), q(0.06, 6.04)]) }
      for (let k = i === 1 ? 0 : 1; k <= n - (i === 1 ? 0 : 1); k++) { const s = Math.min(f.w - 0.16, Math.max(0, (f.w * k) / n - 0.08)); box(dk, f, s, s + 0.16, 5.08, zc, -0.16, 0) }
    })
    const pr: [number, number, number][] = hi ? [[0, 0, 8.02], [2.2, 1.15, 8.02], [2.25, 1.2, 8.3], [2.12, 1.1, 8.55], [1.85, 0.95, 8.95], [1.35, 0.7, 9.35], [0.7, 0.36, 9.65], [0, 0, 9.82]] : [[0, 0, 8.02], [2.25, 1.2, 8.05], [2.2, 1.15, 8.4], [1.3, 0.7, 9.35], [0, 0, 9.82]]
    for (let k = 0; k < pr.length - 1; k++) { const a = ring(...pr[k]), b = ring(...pr[k + 1]); for (let i = 0; i < 3; i++) quad(dk, a[i], a[i + 1], b[i + 1], b[i]) } }
  // octagon
  const AP = 3.7, oct = (r: number) => ngon(TX, TY, r), O = walls(oct(AP), true), zt = 25.5
  const lift = (r: number, z: number): V3[] => oct(r).map(([x, y]): V3 => [x, y, z])
  { // small lead roofs on the corners of the square base
    const top = 11.78, x0 = -12.75 - 0.7, a = TY + 1.53, b = TX - 1.53
    for (const k of [-1, 1]) { const y0 = k > 0 ? 15.9 + 0.7 : 7 - 0.7, C: V3 = [x0, y0, top], A: V3 = [x0, TY + k * 1.53, top], G: V3 = [b, y0, top], t = AP * Math.SQRT1_2, T: V3 = [TX - t, TY + k * t, 13.3], U: V3 = [TX - AP, TY + k * 1.53, top + 0.35], V: V3 = [TX - 1.53, TY + k * AP, top + 0.35]
      const q = (p: V3, r: V3, s: V3) => (k > 0 ? tri(dk, p, r, s) : tri(dk, p, s, r)); q(C, A, T); q(A, U, T); q(G, C, T); q(V, G, T); void a
      const M: V3 = [x0, TY, top], M2: V3 = [TX - AP, TY, top + 0.35]; q(A, M, M2); q(A, M2, U); const R: V3 = [TX + 1, y0, top], R2: V3 = [TX + 1, TY + k * AP, top + 0.35]; q(R, G, V); q(R, V, R2) } }
  O.forEach((f, i) => {
    const c = f.w / 2, h: Contour[] = [], w = (z0: number, z1: number, ww: number, fr = 0.2) => h.push(win(f, { c, w: ww, z0, z1, fr, one: ww < 0.7 }))
    const face = i === 2 || i === 4 || i === 6
    if (i) { if (hi || i % 2 === 0) w(23.55, 24.15, 0.55, 0.18); if (hi && i % 2) w(21.2, 21.8, 0.5, 0.18) }
    if (face) { w(12.3, 13.5, 0.85); if (i !== 4) w(15.3, 16.6, 0.8); else if (hi) { const a = rect(c - 0.4, c + 0.4, 15.5, 17); h.push(framed({ frame: po, glass: dk }, f, 0, a, rect(c - 0.55, c + 0.55, 15.45, 17.1), 0.2, 0.06)) } }
    plate(pl, f, whole(f, Z.top, zt), h)
    if (!face) return
    // the clocks: a painted field, the dial, on the Markt also the moon and the city's arms
    const z = 21.05, u = 0.12
    const fld: Contour = i === 4 ? [[c - 1.42, 18], [c - 1.0, 17.45], [c, 17.15], [c + 1.0, 17.45], [c + 1.42, 18], [c + 1.42, 22.6], [c - 1.42, 22.6]] : rect(c - 1.42, c + 1.42, 19.6, 22.6)
    fill(dk, f, fld, u); reveal(dk, f, fld, 0, fld, u)
    if (hi) for (const [q, v] of [[1.38, 1.27], [0.88, 0.62]]) { const a = roundel(c, z, q, 14), b = roundel(c, z, v, 14); plate(pl, f, a, [b], u + 0.09); reveal(pl, f, a, u, a, u + 0.09) } else { const a = roundel(c, z, 1.38, 8); fill(pl, f, a, u + 0.09); reveal(pl, f, a, u, a, u + 0.09) }
    if (hi) {
      if (i === 4) for (let k = 0; k < 12; k++) { const a = (k * Math.PI) / 6, p: XY = [c + 0.95 * Math.cos(a), z + 0.95 * Math.sin(a)], q: XY = [c + 1.22 * Math.cos(a), z + 1.22 * Math.sin(a)]; ribbon(pl, f, [p, q], k % 3 ? 0.08 : 0.13, u - 0.02, u + 0.09) }
      const star: Contour = range(16).map((k): XY => { const a = (k * Math.PI) / 8, r = k % 2 ? 0.2 : 0.46; return [c + r * Math.cos(a), z + r * Math.sin(a)] }); plate(pl, f, star, [], u + 0.13); reveal(pl, f, star, u, star, u + 0.13)
      ribbon(pl, f, [[c, z], [c + 0.55, z + 0.95]], 0.09, u + 0.1, u + 0.2)
      if (i === 4) { ribbon(pl, f, [[c - 1.42, 19.52], [c + 1.42, 19.52]], 0.09, u - 0.02, u + 0.08); const sh: Contour = [[c - 0.3, 17.75], [c, 17.5], [c + 0.3, 17.75], [c + 0.3, 18.4], [c - 0.3, 18.4]]; fill(pl, f, sh, u + 0.1); reveal(pl, f, sh, u, sh, u + 0.1); for (const k of [-1, 1]) { const q: XY[] = [[0.5, 17.85], [0.62, 18.3], [0.95, 18.6], [1.1, 19.05]].map(([s, y]): XY => [c + k * s, y]); ribbon(pl, f, k > 0 ? q : q.reverse(), 0.2, u - 0.02, u + 0.09) } const m = roundel(c, 19.05, 0.24, 10); fill(pl, f, m, u + 0.12); reveal(pl, f, m, u, m, u + 0.12) }
    } else { if (i === 4) strip(pl, f, c - 0.5, c + 0.5, 17.6, 18.6, u + 0.09) }
    if (i === 4) { // the trumpeters' balcony
      const a = c - 1.72, b = c + 1.72; box(dk, f, a, b, 15.2, 15.42, -0.02, 1.15); if (hi) for (const s of [-1.35, 0, 1.35]) { box(po, f, c + s - 0.14, c + s + 0.14, 14.85, 15.2, -0.02, 0.95); box(po, f, c + s - 0.14, c + s + 0.14, 14.45, 14.85, -0.02, 0.45) }
      const G = walls(round3(f, a, b, 0, 1.15)); for (const g of G) { if (hi) box(dk, g, 0, g.w, 16.55, 16.66, -0.09, 0); else { fill(dk, g, rect(0, g.w, 15.42, 16.56), -0.02); turned(dk, (q) => fill(q, g, rect(0, g.w, 15.42, 16.56), -0.07)); continue } const n = Math.max(2, Math.round(g.w / 0.55)); for (let k = 0; k <= n; k++) { const s = Math.min(g.w - 0.06, (g.w * k) / n); box(dk, g, s, s + 0.06, 15.42, 16.56, -0.07, -0.01) } }
    }
  })
  if (hi) moulding(po, oct(AP), true, hi ? [[0, 22.75], [0.16, 22.86], [0.16, 23.02], [0, 23.1]] : [[0, 22.75], [0.16, 22.95], [0, 23.1]]); moulding(po, oct(AP), true, hi ? [[0, 24.6], [0.12, 24.68], [0.18, 24.98], [0.42, 25.15], [0.58, 25.45], [0.58, 25.58], [0, 25.62]] : [[0, 24.6], [0.58, 25.4], [0.58, 25.58], [0, 25.62]])
  const hood = (p: Part, prof: [number, number][]) => p.loft(prof.map(([r, z]) => lift(r, z)))
  hood(cu, hi ? [[4.22, 25.56], [4.05, 25.75], [3.9, 26.4], [3.78, 27.4], [3.6, 28.4], [3.3, 29.35], [2.85, 30.25], [2.3, 31.1], [1.85, 31.75], [1.85, 31.85]] : [[4.22, 25.56], [3.9, 26.4], [3.6, 28.4], [2.85, 30.25], [1.85, 31.7]]); cu.cap(lift(1.85, S(31.85, 31.7)), true)
  for (const i of [0, 2, 4, 6]) { // oval windows under curved hoods
    const f = O[i], c = f.w / 2, g: Facet = { ...f, at: (s, z, d) => f.at(s, z, d + 0.18) }, r = 0.42, ov = (k: number): Contour => range(10).map((j): XY => { const a = (j * Math.PI) / 5; return [c + r * k * 0.85 * Math.cos(a), 27.45 + r * k * 1.15 * Math.sin(a)] })
    const body: Contour = [[c - 0.72, 26.45], [c + 0.72, 26.45], [c + 0.66, 28.1], [c - 0.66, 28.1]]
    if (hi) { plate(cu, g, body, [ov(1)]); reveal(cu, g, ov(1), 0, ov(1), -0.14); plate(gl, g, ov(1), [], -0.14); ribbon(dk, g, [...ov(1.18), ov(1.18)[0]], 0.13, -0.01, 0.1) } else { fill(cu, g, body, 0); const q = rect(c - 0.4, c + 0.4, 26.9, 27.95); fill(dk, g, q, 0.1); reveal(dk, g, q, 0, q, 0.1, false) }
    reveal(cu, g, body, -1.3, body, 0)
    const H: Contour = [[c - 0.95, 28.05], [c + 0.95, 28.05], [c + 0.9, 28.2], [c + 0.45, 28.5], [c, 28.6], [c - 0.45, 28.5], [c - 0.9, 28.2]]; if (hi) slab(dk, g, H, -1.6, 0.25, false); if (hi) { const t = g.at(c, 0, 0.05); cone(cu, t[0], t[1], 28.55, 0.15, 0.5) }
  }
  { // the open lantern with the bells
    const LR = 1.58, L = walls(oct(LR), true), z0 = 31.8, z1 = 32.65, zs = 34.8, z2 = 35.6
    hood(cu, hi ? [[1.75, z0], [1.75, z0 + 0.2], [1.6, z0 + 0.28], [1.6, z1 - 0.15], [1.75, z1 - 0.1], [1.75, z1]] : [[1.75, z0 - 0.1], [1.75, z1]]); cu.cap(lift(1.75, z1), true)
    if (!hi) oct(LR).forEach(([x, y]) => { const q = (z: number): V3[] => [[-0.24, -0.24], [0.24, -0.24], [0.24, 0.24], [-0.24, 0.24]].map(([a, b]): V3 => [TX + (x - TX) * 0.86 + a, TY + (y - TY) * 0.86 + b, z]); cu.loft([q(z1), q(z2)]) })
    if (hi) L.forEach((f) => { const c = f.w / 2, w = f.w - 0.52, seg = S(6, 3), g = gate(c, w, zs, seg, z1), o = (d: number): Contour => [[f.r(d), z2], [f.l(d), z2], [f.l(d), z1], ...g, [f.r(d), z1]]
      plate(cu, f, o(0)); turned(cu, (q) => plate(q, f, o(-0.3), [], -0.3)); for (let k = 0; k < g.length - 1; k++) quad(cu, f.at(...g[k + 1], 0), f.at(...g[k], 0), f.at(...g[k], -0.3), f.at(...g[k + 1], -0.3)) })
    if (hi) oct(LR).forEach(([x, y]) => { const a = Math.atan2(y - TY, x - TX), P = (q: number, t: number, z: number): V3 => [TX + q * Math.cos(a) - t * Math.sin(a), TY + q * Math.sin(a) + t * Math.cos(a), z], r = LR / Math.cos(Math.PI / 8), k = (z: number, e = 0): V3[] => [P(r - 0.15, -0.13 - e, z), P(r + 0.17 + e, -0.13 - e, z), P(r + 0.17 + e, 0.13 + e, z), P(r - 0.15, 0.13 + e, z)]; cu.loft([k(z1), k(z2)]) })
    hood(cu, hi ? [[LR, 35.55], [1.75, 35.62], [1.78, 35.85], [1.95, 36.05], [2.08, 36.4], [2.08, 36.52], [1.6, 36.62]] : [[LR, 35.55], [2.05, 36.2], [2.05, 36.5], [1.6, 36.62]]); turned(cu, (q) => q.cap(lift(LR, 35.58), true))
    // bells
    if (hi) { const q = (r: number, z: number): V3[] => range(S(10, 6)).map((i): V3 => [TX + r * Math.cos((i * 2 * Math.PI) / S(10, 6)), TY + r * Math.sin((i * 2 * Math.PI) / S(10, 6)), z]); dk.loft([q(0.72, 33.35), q(0.55, 33.6), q(0.42, 34.2), q(0.2, 34.5), q(0.06, 34.55), q(0.06, 35.6)]); dk.cap(q(0.72, 33.35), false) }
    hood(dk, hi ? [[1.62, 36.58], [1.72, 36.72], [2.02, 37.05], [2.12, 37.45], [2.02, 37.85], [1.7, 38.2], [1.22, 38.5], [1.0, 39.05], [0.9, 39.55], [1.08, 39.72], [0.82, 40.15], [0.08, 40.62]] : [[1.62, 36.58], [2.1, 37.4], [1.2, 38.5], [0.95, 39.5], [0.95, 39.9], [0.1, 40.62]])
    const s = (h: number, z: number): V3[] => [[-h, -h], [h, -h], [h, h], [-h, h]].map(([x, y]): V3 => [TX + x, TY + y, z]); dk.loft([s(0.1, 40.5), s(0.05, 44)]); dk.cap(s(0.05, 44), true)
    const n = S(10, 6), b = S(5, 3), v = (i: number, j: number): V3 => { const t = (Math.PI * j) / b, a = (i * 2 * Math.PI) / n; return [Math.sin(t) * Math.cos(a), Math.sin(t) * Math.sin(a), Math.cos(t)] }, at = (m: V3): V3 => [TX + 0.52 * m[0], TY + 0.52 * m[1], 41.75 + 0.52 * m[2]]
    for (let i = 0; i < n; i++) for (let j = 0; j < b; j++) { const e = [v(i, j), v(i, j + 1), v(i + 1, j + 1), v(i + 1, j)]; tri(pl, at(e[0]), at(e[1]), at(e[2]), [e[0], e[1], e[2]]); tri(pl, at(e[0]), at(e[2]), at(e[3]), [e[0], e[2], e[3]]) }
    if (hi) { const vane = walls([[TX, TY + 1.35], [TX, TY - 0.45]])[0]; slab(pl, vane, [[0.1, 43.1], [1.25, 43.05], [1.25, 43.55], [0.1, 43.65], [0, 43.38]], -0.05, 0.05); if (hi) slab(pl, vane, [[1.45, 43.2], [1.8, 43.3], [1.45, 43.4]], -0.04, 0.04) } }

  // Night (falk, 2024): walls, gables and the tower's shaft floodlit from the ground and the roof, the slopes glow faintly, the green hood is lit from below, the dark onion is not.
  const up = (n: V3, k: number) => (n[2] > 0.6 ? 0.25 * k : n[2] < -0.5 ? 0.6 * k : k)
  const wall = ([, , z]: V3, n: V3) => up(n, z > 40 ? 0.35 : z < 5 ? 0.38 : 0.78)
  return [
    { part: pl, material: { ...finish('leipzig-cream-plaster', 0xf0deb0), floodlight: wall } },
    { part: po, material: { ...finish('rochlitz-porphyry', 0xa9766c), floodlight: wall } },
    { part: ti, material: { ...finish('leipzig-old-tile', 0xa95c47), floodlight: ([, , z]: V3) => 0.3 - Math.max(0, z - 14) * 0.012 } },
    { part: gl, material: { ...PALETTE.window, color: 0x4b5560 } },
    { part: cu, material: { ...PALETTE.patina, color: 0x83b3a0, floodlight: ([, , z]: V3) => (z > 32 ? 0.6 : 0.5) } },
    { part: dk, material: finish('leipzig-lead-and-oak', 0x3b424b) },
  ]
}

/** `cullHidden`, but panes stay: their few sample points can all sit behind a glazing bar. */
function cull(parts: ReturnType<typeof build>, step: number): number {
  const g = parts.find((p) => p.material.name === 'window')!.part, keep = [g.pos, g.nrm, g.uv].map((a) => [...a]), n = g.triangles, gone = cullHidden(parts, step), back = n - g.triangles
  ;[g.pos, g.nrm, g.uv].forEach((a, i) => { a.length = 0; for (const x of keep[i]) a.push(x) })
  return gone - back
}

if (import.meta.main) {
  const only = process.env.ONLY // ONLY=low or detail writes one file; OPEN=1 skips the last step
  for (const [hi, file, maxTris, maxBytes] of [[false, 'leipzig-altes-rathaus.glb', 6400, 246e3], [true, 'leipzig-altes-rathaus.detail.glb', 38000, 1.5e6]] as const) {
    if (only && (only === 'low') === hi) continue
    const parts = build(hi), all = parts.reduce((a, p) => a + p.part.triangles, 0), gone = process.env.OPEN ? 0 : cull(parts, hi ? 0.15 : 0.6), size = () => writeGlb('Altes Rathaus Leipzig', parts), n = () => parts.reduce((a, p) => a + p.part.triangles, 0), t0 = n(), b0 = size().length
    if (!process.env.OPEN) closeUp(parts, roomFor(t0, maxTris, b0, maxBytes))
    const glb = size(); await Bun.write(new URL(`../models/${file}`, import.meta.url).pathname, glb)
    console.log(file, all, 'drawn,', gone, 'hidden ones out,', t0, 'before closing,', n(), 'triangles,', (b0 / 1000).toFixed(0), '->', (glb.length / 1000).toFixed(0), 'kB', parts.map((p) => `${p.material.name} ${p.part.triangles}`).join(', '))
  }
}
