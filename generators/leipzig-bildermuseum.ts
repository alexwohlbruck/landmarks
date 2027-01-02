/**
 * Museum der bildenden Künste, Leipzig (opened 2004, Karl Hufnagel, Peter Pütz and Michael Rafaelian): a plain block of
 * 41 by 79 m and 36.5 m high. A skin of narrow upright glass strips in 18 rows hangs 1.3 m before a pale concrete body;
 * three courts are cut into its lower half and three into its upper half, glazed flush, and read as large dark fields.
 *
 * Frame: y runs along the long side (bearing 358.6), x to the right of it, z up; the origin is the middle of the block.
 * y = 0 of the GLB is 110.05 m above sea level, the lowest drawn ground; the skin starts 0.15 m up.
 *
 * Sources
 * - Plan and the courts' plan: OpenStreetMap way/22734771 and its eight building parts (ODbL),
 *   https://www.openstreetmap.org/way/22734771
 * - DOM1, DGM1, LoD2 and DOP20: GeoSN, DL-DE-BY-2.0, https://www.geodaten.sachsen.de/
 * - History, architects: https://de.wikipedia.org/wiki/Museum_der_bildenden_Künste_Leipzig (CC BY-SA 4.0)
 * Photos (Wikimedia Commons, file pages in the catalog entry):
 * - Museum der Bildenden Künste, LutzBruno, CC BY 3.0 (north-west corner; courts, rows)
 * - Leipzig, April 2013 - panoramio (67), Nikolai Karaneschev, CC BY 3.0 (north-east corner; rows, east ground floor)
 * - Leipzig - Katharinenstraße - 10Museum der bildenden Künste 01, 02, 03, 08 ies, Frank Vincentz, CC BY-SA 3.0
 *   (north sign, west front and entrance with the glass pitch)
 * - Leipzig - Museum der bildenden Künste Leipzig and (1), Fred Romero, CC BY 2.0 (south front with sign; a court from inside)
 * - J41 180 Museum der bildenden Künste and J41 181 Museumsquartier, Falk2, CC BY-SA 4.0 (south front, side of the entrance box)
 * - Museum der bildenden Künste (IMG 20220726 162732), Simon Legner (User:simon04), CC BY-SA 4.0 (south front)
 * - Leipzig, Museum der bildenden Künste, Dguendel, CC BY 4.0 (2005, before the glass was complete: body, top storey, posts)
 * - Bildermuseumleipzig, Michimaya, CC BY 3.0 (north-west corner)
 *
 * Measured: plan (OSM, surface model), top 36.6 m and roof (surface model, orthophoto); the 18 rows of glass, ten of 1.92 m
 * over six of 2.2 m over two of 2.02 m (two photos with solved cameras, entrance photo); five strips to a bay of 1.46 m;
 * courts from the map, checked on the photos; the north court's width from two photos (the map has it 2 m narrower).
 * Estimated: window bands and ground-floor glass within about 0.5 m; gap between skin and body (corner photos); height of
 * the plant on the roof; the letters of the east and west sign ("Museum"), of which only edge-on views exist.
 * Left out: banners, bollards, bicycles, the joints of the concrete, what stands inside the courts.
 * The skin is translucent, as the body and the dark courts behind it are what people see. It is ribbed cast glass that
 * shows no mirror image in the photos, so it is not named `glass`. The five strips of a bay (0.29 m) shimmer at map
 * distance: the detail model draws every bay's post and one joint halfway, the low model every second post.
 * The courts are a matt dark teal of their own, not `window`: behind the ribbed skin they mirror nothing and read as
 * the darkest fields of the fronts. Colours are set for what is seen through the skin, which lightens them.
 * The entrances are mirror-polished steel in the photos. Published height: 36 m (museum's own website).
 * The sign at the two roof corners is 1.5 m high and 14 to 16 m long, its letters upright, and reads from the street: in the detail model only.
 */
import { Part, writeGlb, type V3 } from './mesh'
import { PALETTE, finish } from './palette'
import { closeUp, roomFor } from './close-backs'
import { Pen, strokes, type Pt } from './lettering'
import { bar, beam, block, cullHidden, fill, plate, quad, rect, reveal, walls, type Contour, type Facet, type XY } from './leipzig-thomaskirche'

const X = 20.45, Y = 39.3 // the skin
const BX = 19.15, BY = 38 // the concrete body
const Z0 = 0.15 // foot of the skin
/** Joint k between the rows of glass, counted from the ground. */
const row = (k: number) => Z0 + Math.min(k, 2) * 2.02 + Math.max(0, Math.min(k, 8) - 2) * 2.2 + Math.max(0, k - 8) * 1.921
const ZT = row(18), LOW = 16.75, UP = 17.45, UPT = 33.4, BODY = 33.9, DECK = 34.9
const mix = (a: number, b: number, t: number) => a + (b - a) * t

// ---- the sign's letters: a narrow, round-cornered sans; 1 = ascender height
const bowl: Pt[] = [[0, 0.2], [0.05, 0.05], [0.18, 0], [0.28, 0], [0.41, 0.05], [0.46, 0.2], [0.46, 0.52], [0.41, 0.67], [0.28, 0.72], [0.18, 0.72], [0.05, 0.67], [0, 0.52], [0, 0.2]]
const arc = (x: number): Pt[] => [[x, 0.5], [x + 0.08, 0.67], [x + 0.24, 0.72], [x + 0.4, 0.66], [x + 0.45, 0.5], [x + 0.45, 0]]
const turned = (p: Pt[], w: number): Pt[] => p.map(([u, v]) => [w - u, 0.72 - v])
const dot = (x: number, z: number): Pt[] => [[x - 0.065, z], [x + 0.065, z]]
const GLYPH: Record<string, [number, Pt[][]]> = {
  d: [0.46, [bowl, [[0.46, 0], [0.46, 1]]]], b: [0.46, [bowl, [[0, 0], [0, 1]]]],
  e: [0.45, [[[0, 0.36], [0.45, 0.36], [0.45, 0.52], [0.4, 0.67], [0.23, 0.72], [0.05, 0.67], [0, 0.52], [0, 0.2], [0.05, 0.05], [0.23, 0], [0.42, 0.06]]]],
  r: [0.28, [[[0, 0], [0, 0.72]], [[0, 0.5], [0.08, 0.66], [0.28, 0.71]]]], i: [0, [[[0, 0], [0, 0.72]], dot(0, 0.93)]], l: [0, [[[0, 0], [0, 1]]]],
  n: [0.45, [[[0, 0], [0, 0.72]], arc(0)]], m: [0.9, [[[0, 0], [0, 0.72]], arc(0), arc(0.45)]],
  u: [0.45, [[[0.45, 0], [0.45, 0.72]], turned(arc(0), 0.45)]], ü: [0.45, [[[0.45, 0], [0.45, 0.72]], turned(arc(0), 0.45), dot(0.1, 0.93), dot(0.35, 0.93)]],
  s: [0.4, [[[0.38, 0.62], [0.22, 0.72], [0.05, 0.66], [0.01, 0.53], [0.09, 0.42], [0.31, 0.31], [0.39, 0.18], [0.34, 0.05], [0.19, 0], [0, 0.08]]]],
  t: [0.32, [[[0.12, 0.95], [0.12, 0.14], [0.18, 0.02], [0.32, 0]], [[0, 0.72], [0.32, 0.72]]]],
  K: [0.52, [[[0, 0], [0, 1]], [[0.5, 1], [0.03, 0.42]], [[0.17, 0.59], [0.52, 0]]]], M: [0.68, [[[0, 0], [0, 1], [0.34, 0.3], [0.68, 1], [0.68, 0]]]],
}
function word(t: string): { paths: Pt[][]; w: number } {
  const pen = new Pen(); let u = 0
  for (const c of t) { if (c === ' ') { u += 0.55; continue } const [w, p] = GLYPH[c]; for (const q of p) pen.paths.push(q.map(([a, b]) => [a + u, b] as Pt)); u += w + 0.24 }
  return { paths: pen.paths, w: u - 0.24 }
}

export function build(hi: boolean) {
  const S = <T>(a: T, b: T) => (hi ? a : b)
  const co = new Part(), gl = new Part(), wi = new Part(), st = new Part(), ct = new Part(), mi = new Part()
  const skin = walls([[-X, -Y], [X, -Y], [X, Y], [-X, Y]], true), body = walls([[-BX, -BY], [BX, -BY], [BX, BY], [-BX, BY]], true)
  /** Along each front from its left end, seen from outside: south, east, north, west. */
  const on = (i: number, v: number, x = BX, y = BY) => [v + x, v + y, x - v, y - v][i]
  const span = (i: number, a: number, b: number, x = BX, y = BY): [number, number] => { const p = on(i, a, x, y), q = on(i, b, x, y); return [Math.min(p, q), Math.max(p, q)] }

  // ---- the concrete body with its openings
  const H: Contour[][] = [[], [], [], []]
  /** Glass set back in the concrete: bars every bay, and across where a height is given. */
  const sheet = (f: Facet, s0: number, s1: number, z0: number, z1: number, d: number, across: number[], n = Math.max(1, Math.round((s1 - s0) / S(1.46, 4.4))), back = wi) => {
    fill(back, f, rect(s0, s1, z0, z1), d)
    for (let i = 1; i < n; i++) { const s = mix(s0, s1, i / n); bar(st, f, [s + 0.05, z0], [s + 0.05, z1], 0.1, d, d + 0.14, 'e') }
    for (const z of across) bar(st, f, [s0, z - 0.06], [s1, z - 0.06], 0.12, d, d + 0.09, 'e')
  }
  const open = (i: number, a: number, b: number, z0: number, z1: number, across: number[] = [], n?: number, back = wi) => {
    const f = body[i], [s0, s1] = span(i, a, b), R = rect(s0, s1, z0, z1)
    H[i].push(R); reveal(back === ct ? ct : co, f, R, 0, R, -0.3); sheet(f, s0, s1, z0, z1, -0.3, across, n, back)
  }
  /** Bars before a court stand every second bay, so that the field stays dark. */
  const wide = (a: number, b: number) => Math.round((b - a) / S(2.92, 5.8))
  const lowBars = S([4.2, 8.6, 12.9], [8.6]), upBars = S([21.3, 25.1, 29], [25.1])
  open(3, -9.5, 11.4, Z0, LOW, lowBars, wide(-9.5, 11.4), ct); open(2, -3, 9.3, Z0, LOW, lowBars, wide(-3, 9.3), ct) // the lower courts of the west and north front
  open(1, 2.5, 17.4, UP, UPT, upBars, wide(2.5, 17.4), ct); open(3, -27, -14.3, UP, UPT, upBars, wide(-27, -14.3), ct) // the upper courts of the east and west front
  open(3, 19.7, 34.4, 5.6, 7.6); open(3, 19.7, 34.4, Z0, 4, [], S(10, 4)) // offices, north end of the west front
  open(1, 12.9, 35.2, Z0, 3.6, [], S(15, 5)); open(1, 3.2, 8.7, 5.9, 7.1); open(1, 7.1, 9.6, Z0, 3.6, [], 2); open(1, -2.2, -0.2, Z0, 3.6, [], 1)
  open(0, 5.2, 18.6, 18.2, 19.3, [], S(10, 4)); open(0, 1.9, 4.9, 24.5, 27.8, [], S(2, 1)) // south front over the corner court
  open(2, 10.3, 11.2, 13.7, LOW, [], 1); open(3, 21.95, 22.85, 13, LOW, [], 1)
  // two courts take a whole corner: the south-east one below, the north-west one above
  const IN = 0.3, w0 = body[0].w, w1 = body[1].w
  const sa = on(0, 5.2), ea = on(1, -5.8), na = on(2, -6.4), wa = on(3, 14.3)
  const wall: Contour[] = [
    [[0, 0], [sa, 0], [sa, LOW], [w0, LOW], [w0, BODY], [0, BODY]], [[ea, 0], [w1, 0], [w1, BODY], [0, BODY], [0, LOW], [ea, LOW]],
    [[0, 0], [w0, 0], [w0, UP], [na, UP], [na, UPT], [w0, UPT], [w0, BODY], [0, BODY]], [[0, 0], [w1, 0], [w1, BODY], [0, BODY], [0, UPT], [wa, UPT], [wa, UP], [0, UP]]]
  body.forEach((f, i) => plate(co, f, wall[i], H[i]))
  const corner = (pts: XY[], z0: number, z1: number, across: number[]) => walls(pts).forEach((f) => sheet(f, 0, f.w, z0, z1, 0, across, Math.round(f.w / S(3.3, 5.8)), ct))
  corner([[5.2, -BY + IN], [BX - IN, -BY + IN], [BX - IN, -5.8]], 0, LOW, lowBars); corner([[-6.4, BY - IN], [-BX + IN, BY - IN], [-BX + IN, 14.3]], UP, UPT, upBars)
  // jambs, sills and heads of the two corners
  const flat = (x0: number, x1: number, y0: number, y1: number, z: number, up: boolean) => { const q: V3[] = [[x0, y0, z], [x1, y0, z], [x1, y1, z], [x0, y1, z]]; if (up) quad(ct, q[0], q[1], q[2], q[3]); else quad(ct, q[3], q[2], q[1], q[0]) }
  flat(5.2, BX, -BY, -BY + IN, LOW, false); flat(BX - IN, BX, -BY + IN, -5.8, LOW, false)
  for (const [z, up] of [[UP, true], [UPT, false]] as const) { flat(-BX, -6.4, BY - IN, BY, z, up); flat(-BX, -BX + IN, 14.3, BY - IN, z, up) }
  quad(ct, [5.2, -BY, 0], [5.2, -BY + IN, 0], [5.2, -BY + IN, LOW], [5.2, -BY, LOW]); quad(ct, [BX - IN, -5.8, 0], [BX, -5.8, 0], [BX, -5.8, LOW], [BX - IN, -5.8, LOW])
  quad(ct, [-6.4, BY, UP], [-6.4, BY - IN, UP], [-6.4, BY - IN, UPT], [-6.4, BY, UPT]); quad(ct, [-BX + IN, 14.3, UP], [-BX, 14.3, UP], [-BX, 14.3, UPT], [-BX + IN, 14.3, UPT])

  // ---- the top storey: a pale band of lights set back on the body, the roof's rim, a grating out to the skin
  const KX = BX - 0.5, KY = BY - 0.5, ZR = ZT - 0.1, RI = 0.35
  const ringOf = (x: number, y: number): XY[] => [[-x, -y], [x, -y], [x, y], [-x, y]]
  const ledge = (p: Part, a: XY[], b: XY[], z: number, up: boolean) => { for (let i = 0; i < 4; i++) { const j = (i + 1) % 4, q: V3[] = [[...a[i], z], [...a[j], z], [...b[j], z], [...b[i], z]]; if (up) quad(p, q[0], q[1], q[2], q[3]); else quad(p, q[3], q[2], q[1], q[0]) } }
  ledge(co, ringOf(BX, BY), ringOf(KX, KY), BODY, true)
  for (const f of walls(ringOf(KX, KY), true)) { plate(co, f, rect(0, f.w, BODY, ZR)); const n = Math.round(f.w / S(1.46, 4.4)); for (let i = 0; i <= n; i++) { const s = mix(0.06, f.w - 0.06, i / n); bar(st, f, [s + 0.06, BODY], [s + 0.06, ZR - 0.3], 0.12, 0, 0.16, 'e') } bar(st, f, [-0.16, ZR - 0.3], [f.w + 0.16, ZR - 0.3], 0.16, 0, 0.16) }
  ledge(co, ringOf(KX, KY), ringOf(KX - RI, KY - RI), ZR, true)
  for (const f of walls(ringOf(KX - RI, KY - RI).reverse(), true)) plate(co, f, rect(0, f.w, DECK, ZR))
  { const x = KX - RI, y = KY - RI; quad(co, [-x, -y, DECK], [x, -y, DECK], [x, y, DECK], [-x, y, DECK]) }
  if (hi) { // the grating: slats across the gap, as the comb over the edge in the photos
    for (const f of walls(ringOf(KX, KY), true)) { const n = Math.round(f.w / 0.73); for (let i = 0; i <= n; i++) { const s = mix(0.1, f.w - 0.1, i / n); beam(st, f, [s + 0.06, ZT - 0.02], [s - 0.06, ZT - 0.02], 0.1, -0.02, X - KX - 0.1) } }
  } else { ledge(co, ringOf(X - 0.1, Y - 0.1), ringOf(KX, KY), ZT - 0.04, true); ledge(co, ringOf(X - 0.1, Y - 0.1), ringOf(KX, KY), ZT - 0.12, false) }

  // ---- on the roof: saw-tooth skylights, the plain roofs of the three upper courts, plant
  const teeth = (x0: number, x1: number, y0: number, n: number, p: number) => {
    for (let i = 0; i < n; i++) {
      const a = y0 + i * p, r = a + p * 0.86, z0 = DECK, z1 = 36.25, k = 0.5
      quad(co, [x0, a, z0], [x1, a, z0], [x1 - k, r, z1], [x0 + k, r, z1]); quad(wi, [x1, r + 0.16, z0], [x0, r + 0.16, z0], [x0 + k, r, z1], [x1 - k, r, z1])
      quad(co, [x1, a, z0], [x1, r + 0.16, z0], [x1 - k, r, z1], [x1 - k, r, z1]); quad(co, [x0, r + 0.16, z0], [x0, a, z0], [x0 + k, r, z1], [x0 + k, r, z1])
    }
  }
  const P = 2.97
  teeth(-18.1, -8.7, -9.5, 7, P); teeth(-7.6, 2.0, -13.2, 12, P); teeth(-2.4, 18.1, 22.6, 5, 2.92); teeth(4.9, 18.1, -37, 10, P); teeth(-18.1, -0.8, -37, 3, P)
  const top = (p: Part, x0: number, x1: number, y0: number, y1: number, z: number, z0 = DECK) => block(p, x0, x1, y0, y1, z0 - 0.03, z)
  top(st, -18.1, -7.1, 14, 37, 36.55); top(st, 3.9, 18.1, 2.6, 17.4, 36.5); top(st, -18.1, -1.4, -27.1, -14.3, 36.55)
  top(co, 0.1, 4.5, -37, -14.1, 36.6); top(co, 1.6, 4.1, -35.4, -31.6, 38, 36.6); top(co, 2.35, 3.5, 3.2, 22, 37); top(co, 4.9, 18.1, -6.6, 2, 36.8)
  top(co, -17.4, -9, -13.5, -10.1, 36.3); top(co, 5.4, 16.4, 18.2, 21.7, 36.3); top(co, -6.6, -2.9, 22.9, 37, 36.1)
  if (hi) { // fans on the two plant houses, louvres and lights
    for (const [x0, x1, y] of [[-16.7, -9.7, -11.8], [6.3, 13.5, 19.9]]) for (let i = 0; i < 8; i++) { const x = mix(x0, x1, (i + 0.5) / 8); top(st, x - 0.36, x + 0.36, y - 1.1, y + 1.1, 36.45, 36.3) }
    for (const [x, y] of [[7, 0], [13.8, -4.4], [14.2, 0.2]]) top(co, x - 0.6, x + 0.6, y - 0.6, y + 0.6, 37.2, 36.8)
    for (const y of [-28.5, -24, -20, -16.5]) top(st, 1.2, 3.4, y - 0.8, y + 0.8, 37, 36.6)
  }

  // ---- the two entrances: boxes of polished steel through the skin, glass leaves in them
  const doors: [number, number, number, number][] = [[3, 1.6, 7.6, 4], [0, 10.6, 14.9, 3]], notch: [number, number][] = [[0, 0], [0, 0], [0, 0], [0, 0]]
  for (const [i, a, b, n] of doors) {
    const f = skin[i], [s0, s1] = span(i, a, b, X, Y), zt = row(2) + 0.16, o = 0.42, j = 0.24, lin = 0.42
    notch[i] = [s0, s1]
    bar(mi, f, [s0 + j, 0], [s0 + j, zt], j, -1.55, o, 'e'); bar(mi, f, [s1, 0], [s1, zt], j, -1.55, o, 'e'); beam(mi, f, [s0 + j, zt - lin], [s1 - j, zt - lin], lin, -1.55, o)
    const a0 = s0 + j, w = (s1 - s0 - 2 * j) / n, d = o - 0.14
    fill(wi, f, rect(a0, s1 - j, 0, zt - lin), d - 0.08)
    for (let k = 0; k < n; k++) { // a leaf's stiles and rails; the dark slit between two leaves is glass
      const p = a0 + k * w + 0.05, q = p + w - 0.1, t = S(0.13, 0.16), b0 = Z0 + 0.05, b1 = zt - lin - 0.04
      bar(mi, f, [p + t, b0], [p + t, b1], t, d - 0.08, d, 'e'); bar(mi, f, [q, b0], [q, b1], t, d - 0.08, d, 'e')
      bar(mi, f, [p + t, b0], [q - t, b0], 0.42, d - 0.08, d, 'e'); bar(mi, f, [p + t, b1 - 0.14], [q - t, b1 - 0.14], 0.14, d - 0.08, d, 'e')
      if (hi) { const h = k % 2 ? p + 0.1 : q - 0.04; beam(st, f, [h, b0 + 0.25], [h, b1 - 0.25], 0.06, d + 0.04, d + 0.1) }
    }
  }
  // closed service doors, flat in the skin
  for (const [i, a, b] of [[1, 3.5, 6.5], [1, -5.4, -2.4], [3, -12.8, -9.8]] as const) { const [s0, s1] = span(i, a, b, X, Y); beam(co, skin[i], [s0, 0.1], [s1, 0.1], row(2) - 0.1, -0.2, 0.17); if (hi) bar(st, skin[i], [(s0 + s1) / 2 + 0.05, 0.2], [(s0 + s1) / 2 + 0.05, row(2) - 0.1], 0.1, 0.17, 0.23) }

  // ---- the skin: sheets of glass, a rail at every joint, posts behind it with arms to the body, a glass fin halfway
  skin.forEach((f, i) => {
    const [n0, n1] = notch[i], n = i % 2 ? 54 : 28, zd = row(2), has = n1 > 0
    plate(gl, f, has ? [[0, Z0], [n0, Z0], [n0, zd], [n1, zd], [n1, Z0], [f.w, Z0], [f.w, ZT], [0, ZT]] : rect(0, f.w, Z0, ZT))
    for (let k = 0; k <= 18; k++) {
      const z = row(k), t = k === 0 || k === 18 ? 0.18 : S(0.08, 0.11), zl = k === 0 ? z - 0.15 : z - t / 2
      for (const [a, b] of has && k < 2 ? [[0, n0 + 0.06], [n1 - 0.06, f.w]] : [[0, f.w]]) {
        const A = a === 0 ? -0.1 : a, B = b === f.w ? f.w + 0.1 : b
        beam(st, f, [A, zl], [B, zl], t, -0.07, 0.1)
      }
    }
    bar(st, f, [0.05, Z0], [0.05, ZT], 0.1, -0.05, 0.05); bar(st, f, [f.w + 0.05, Z0], [f.w + 0.05, ZT], 0.1, -0.05, 0.05)
    const step = S(1, 2)
    for (let j = step; j < n; j += step) {
      const s = (j / n) * f.w, foot = has && s > n0 - 0.15 && s < n1 + 0.15 ? zd + 0.1 : 0.1
      beam(st, f, [s + 0.04, foot], [s + 0.04, ZT - 0.2], 0.08, -0.3, -0.2)
      if (hi) for (let k = 2; k < 18; k += 2) bar(st, f, [s - 0.03, row(k) - 0.05], [s + 0.03, row(k) - 0.05], 0.1, -1.32, -0.25, 'e')
    }
    if (hi) for (let j = 1; j < n * 2; j += 2) {
      const s = (j / (n * 2)) * f.w, lo = has && s > n0 - 0.02 && s < n1 + 0.02 ? zd + 0.1 : Z0
      quad(gl, f.at(s, lo, 0.01), f.at(s, lo, 0.09), f.at(s, ZT, 0.09), f.at(s, ZT, 0.01))
    }
  })

  // ---- the sign round two corners of the roof
  if (hi) {
    const size = 1.5, zb = row(17) + 0.2
    const write = (f: Facet, t: string, s: (w: number) => number) => { const { paths, w } = word(t), a = s(w * size); strokes(st, paths, { width: 0.105, depth: 0.14, back: true, place: (u, v, d) => f.at(a + u * size, zb + v * size, 0.22 + d) }) }
    for (const i of [0, 2]) { write(skin[i], 'der bildenden Künste', () => 0.35); const f = skin[(i + 3) % 4]; write(f, 'Museum', (w) => f.w - w - 0.35) }
    for (const i of [0, 2]) for (const [f, a, b] of [[skin[i], 0.3, 0.4 + word('der bildenden Künste').w * size], [skin[(i + 3) % 4], skin[(i + 3) % 4].w - 6.4, skin[(i + 3) % 4].w - 0.3]] as [Facet, number, number][]) beam(st, f, [a, zb - 0.02], [b, zb - 0.02], 0.06, 0.13, 0.215)
  }

  return [
    { part: co, material: finish('pale-concrete', 0xcfd3d4) },
    { part: wi, material: { ...PALETTE.window, color: 0x4a5f60 } },
    { part: st, material: finish('grey-steel', 0x858d8c) },
    { part: ct, material: finish('court-teal', 0x003a4c) },
    { part: mi, material: finish('polished-steel', 0xdde0de, 0.08, 1) },
    { part: gl, material: { ...finish('ribbed-skin', 0xadc6c9, 0.4), opacity: 0.2, doubleSided: true } },
  ]
}

if (import.meta.main) {
  // DRAFT=1 skips the hidden-triangle and closing steps, ONLY=low|detail builds one file
  const { ONLY: only, DRAFT: draft } = process.env
  for (const [hi, file, maxTris, maxBytes] of [[false, 'leipzig-bildermuseum.glb', 6100, 236e3], [true, 'leipzig-bildermuseum.detail.glb', 38000, 1.42e6]] as const) {
    if (only && (only === 'low') === hi) continue
    const parts = build(hi), solid = parts.slice(0, 5), n = () => parts.reduce((a, p) => a + p.part.triangles, 0), size = () => writeGlb('Museum der bildenden Künste Leipzig', parts), t = n()
    // the glass hides nothing, so it stays out of the count of what can be seen
    const gone = draft ? 0 : cullHidden(solid, hi ? 0.3 : 0.4), t0 = n(), b0 = size().length
    if (!draft) closeUp(solid, roomFor(t0, maxTris, b0, maxBytes))
    const glb = size(); await Bun.write(new URL(`../models/${file}`, import.meta.url).pathname, glb)
    console.log(file, n(), 'triangles (', t, 'drawn,', gone, 'hidden,', t0, 'before closing )', (glb.length / 1000).toFixed(0), 'kB', parts.map((p) => `${p.material.name} ${p.part.triangles}`).join(', '))
  }
}
