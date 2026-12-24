// RheinEnergieStadion, Aachener Straße, Cologne-Müngersdorf (Gerkan, Marg und Partner, 2002-2004): four separate
// steep stands round the pitch, one square ring of flat roof hung by cables from four 72 m towers of steel frames
// round translucent shafts that are lit from inside at night.
//
// Author: Malte Hilpert, with Claude (Claude Opus 5.6). CC0-1.0.
//
// EVIDENCE
// - OpenStreetMap (ODbL): relation/271681 (outline), relation/2598971 (the roof as a part), towers way/192995057, /59,
//   /68, /73 (shafts, 71.95 m) and /58, /60, /62, /64 (frames, 66.6 m), way/795344822 (canopy, north entrance).
// - Geobasis NRW, dl-de/zero-2-0, https://www.wcs.nrw.de/geobasis/wcs_nw_dom and wcs_nw_dgm, orthophoto WMS nw_dop:
//   roof edges, roof heights, opening, towers, arms, cable planes, corner decks and canopies, ground.
// - Wikimedia Commons (https://commons.wikimedia.org/wiki/File:<name>):
//   Raimond Spekking, CC BY-SA 4.0: "Drohnenaufnahme RheinEnergieStadion im Sportpark Müngersdorf-0524.jpg",
//     "...-0533.jpg", "...-0541.jpg", "...-0582.jpg", "...-0597.jpg"
//   Stodtmeister, CC BY-SA 3.0: "RheinEnergieStadion (Müngersdorfer Stadion) Südseite.jpg"
//   Stodtmeister, CC BY 3.0: "RheinEnergieStadion (Müngersdorfer Stadion) nordwestlicher Eckpfeiler HDR.jpg"
//   Chabe01, CC BY-SA 4.0: "Stade Müngersdorfer - Cologne (DEA2) - 2026-09-29 - 10.jpg", "... - 20.jpg", "... - 34.jpg"
//   Superbass, CC BY-SA 4.0: "2022-02-27-Rheinenergiestadion Ukraine-7794.jpg" (night)
//   Ubiorum, CC BY-SA 4.0: "Rheinenergiestadion N11.jpg" (inside, from the north-west corner to the south-east)
//   Roland Arhelger, CC BY-SA 4.0: "Abendsonne im Kölner Rheinenergiestadion (Köln).jpg" (inside, to the north-west)
//   Sascha Brück, CC BY-SA 3.0: "RheinEnergieStadion Innenansicht.jpg" (inside, 2005)
//   Also looked at, for the general picture: Raimond Spekking, CC BY-SA 4.0: "...-0578.jpg", "...-0593.jpg", "Ballonfahrt
//     über Köln - RheinEnergie-Stadion und Wohnheim der Sporthochschule-RS-3947.jpg"; Chabe01, CC BY-SA 4.0: "... - 1.jpg"
//
// MEASURED (surface model, over the street): roof 33.8 m at its outer edge, 33.4 at the hangers, 31.5 at the opening;
//   opening 77 x 116 m; frames 66.6 m and 8.6 m square, shafts 71.9 m; corner decks 11.5, canopies 7.2.
// SCALED from photos: the 10 m bays with an aisle on each axis, the seat lettering, the players' tunnel, beam heights, the raking slab, banners, tower rings every 6.5 m, arm depth.
// ESTIMATED: everything below the roof that no survey sees: rake and number of rows (lower tier -0.9 to 7.2 m, upper
//   11.2 to 26.6 m), the height of the boxes, roof trusses, the stairs' exact places.
// INVENTED: the red panels' rhythm behind the frame, the depth of the rooms below the stands.
// SEEN: the screen in the north-west corner in "...-0541.jpg" and "Abendsonne ...", the one in the south-east corner in
//   "Rheinenergiestadion N11.jpg". Two rows of boxes on the west stand in "...-0533.jpg" and "...-0541.jpg"; one band only
//   on the east and south stands in "Rheinenergiestadion N11.jpg", on the north stand in "...-0541.jpg".
// ASSUMED: the towers and corners are alike all round; the screens' size and depth are the same in both corners; no screen
//   in the north-east corner, which no photo shows; the other stands' aisles follow the west stand's.
// LEFT OUT: single seats, advertising on the boards, the benches, fences and turnstiles, the pitch (the map draws it),
//   lettering on the other stands' seats. The two Abel buildings to the north (way/73467119, /73467122) stand apart.
// NIGHT: the 2022 photo shows blue and yellow for Ukraine; what it proves is that the shafts are lit from inside over
//   their whole height, and the banners by lamps. Here the shafts glow in the map's usual window light.
//
// LIFT: the pitch lies 2.1 m below the street. y = 0 is just under the pitch, the street is y = 2.4; every column and
// wall runs down to y = 0. The map fills its ground up to the street round the outside, and leaves the pitch open.
// Frame while building: x east, y north, z up, metres, turned to the bearing 6.9 (the pitch's long axis); z = 0 is the
// street. The solids' helpers (prism, bar, pipe, face) come from cologne-lanxess-arena.ts.

import { Part, writeGlb, type MaterialSpec, type V3 } from './mesh'
import { finish } from './palette'
import { closeUp, roomFor } from './close-backs'
import { add, bar, cross, face, mix, mul, pipe, prism, sub, unit, UP, DOWN } from './cologne-lanxess-arena'

const ID = 'cologne-rheinenergiestadion'
const LIFT = 2.4, F = -LIFT // the street over y = 0, and the foot of everything

// ── A side of the stadium: u along it, s outward from the roof's inner edge, z over the street ──
type Side = { k: 'N' | 'S' | 'E' | 'W'; v0: number; u0: number; end: number; cols: number[]; at: (u: number, s: number, z: number) => V3; dir: (u: number, s: number, z: number) => V3 }
const col = (n: number, last: number) => { const r: number[] = []; for (let u = 5; u <= n; u += 10) r.push(u, -u); return [...r, last, -last] }
const side = (k: Side['k']): Side => {
  const ns = k === 'N' || k === 'S', v0 = ns ? 58.2 : 38.6, g = k === 'N' || k === 'E' ? 1 : -1
  const dir = (u: number, s: number, z: number): V3 => (ns ? [u, g * s, z] : [g * s, u, z])
  return { k, v0, u0: ns ? 38.6 : 58.2, end: ns ? 62.3 : 83, cols: ns ? col(55, 61.7) : col(75, 82.4), dir, at: (u, s, z) => dir(u, v0 + s, z) }
}
const SIDES = (['N', 'E', 'S', 'W'] as const).map(side)
const TX = 67.3, TY = 87.5 // the towers' centres
const ROOF_IN = 31.5, ROOF_MID = 33.4, ROOF_OUT = 33.8, S_FACE = 51.8, S_OUT = 53

/** Strokes of a letter on a grid 1 high: [x0, y0, x1, y1]. */
const ST: Record<string, [number, number[][]]> = {
  R: [0.55, [[0, 0, 0, 1], [0, 0.93, 0.45, 0.93], [0.48, 0.55, 0.48, 0.95], [0, 0.5, 0.45, 0.5], [0.22, 0.5, 0.52, 0]]], H: [0.55, [[0, 0, 0, 1], [0.5, 0, 0.5, 1], [0, 0.5, 0.5, 0.5]]],
  E: [0.5, [[0, 0, 0, 1], [0, 0.93, 0.45, 0.93], [0, 0.5, 0.42, 0.5], [0, 0.07, 0.45, 0.07]]], Ä: [0.62, [[0, 0, 0.28, 0.85], [0.56, 0, 0.28, 0.85], [0.12, 0.26, 0.44, 0.26], [0.08, 0.98, 0.18, 0.98], [0.38, 0.98, 0.48, 0.98]]], Ü: [0.55, [[0, 0, 0, 0.8], [0.48, 0, 0.48, 0.8], [0, 0.07, 0.48, 0.07], [0.08, 0.98, 0.18, 0.98], [0.3, 0.98, 0.4, 0.98]]],
  A: [0.62, [[0, 0, 0.28, 1], [0.56, 0, 0.28, 1], [0.12, 0.3, 0.44, 0.3]]],
  N: [0.58, [[0, 0, 0, 1], [0.52, 0, 0.52, 1], [0.02, 1, 0.5, 0]]], S: [0.52, [[0, 0.07, 0.45, 0.07], [0.45, 0.05, 0.45, 0.5], [0, 0.5, 0.45, 0.5], [0, 0.5, 0, 0.95], [0, 0.93, 0.45, 0.93]]],
  C: [0.5, [[0, 0, 0, 1], [0, 0.93, 0.45, 0.93], [0, 0.07, 0.45, 0.07]]], F: [0.48, [[0, 0, 0, 1], [0, 0.93, 0.45, 0.93], [0, 0.5, 0.4, 0.5]]], D: [0.56, [[0, 0, 0, 1], [0, 0.93, 0.4, 0.93], [0.48, 0.12, 0.48, 0.88], [0, 0.07, 0.4, 0.07]]],
  K: [0.55, [[0, 0, 0, 1], [0.05, 0.45, 0.48, 1], [0.15, 0.58, 0.5, 0]]], U: [0.55, [[0, 0, 0, 1], [0.48, 0, 0.48, 1], [0, 0.07, 0.48, 0.07]]], V: [0.58, [[0, 1, 0.27, 0], [0.54, 1, 0.27, 0]]], T: [0.55, [[0.25, 0, 0.25, 1], [0, 0.93, 0.5, 0.93]]],
  I: [0.15, [[0, 0, 0, 1]]], O: [0.6, [[0, 0.05, 0, 0.95], [0.52, 0.05, 0.52, 0.95], [0, 0.93, 0.52, 0.93], [0, 0.07, 0.52, 0.07]]],
  h: [0.48, [[0, 0, 0, 1], [0.42, 0, 0.42, 0.6], [0, 0.63, 0.42, 0.63]]], n: [0.48, [[0, 0, 0, 0.7], [0.42, 0, 0.42, 0.6], [0, 0.63, 0.42, 0.63]]], i: [0.14, [[0, 0, 0, 0.7], [0, 0.85, 0, 1]]], r: [0.36, [[0, 0, 0, 0.7], [0, 0.63, 0.32, 0.63]]],
  e: [0.5, [[0, 0.05, 0, 0.65], [0.44, 0.33, 0.44, 0.65], [0, 0.63, 0.44, 0.63], [0, 0.34, 0.44, 0.34], [0, 0.07, 0.42, 0.07]]], g: [0.5, [[0, 0.05, 0, 0.65], [0.44, -0.25, 0.44, 0.7], [0, 0.63, 0.44, 0.63], [0, 0.07, 0.44, 0.07], [0.05, -0.23, 0.44, -0.23]]], ' ': [0.25, []],
}
/** A strip lying on a slab: its free face a-b, both flanks down to c-d, and the end at a; the slab hides the rest. */
const lath = (p: Part, [a, b, c, d]: V3[], v: V3, free: V3, end: V3 | null = null) => {
  const [e, f, g, h] = [a, b, c, d].map((q) => add(q, v))
  face(p, [a, b, f, e], free); face(p, [a, b, c, d], mul(v, -1)); face(p, [e, f, g, h], v)
  if (end) face(p, [a, e, h, d], end)
}
/** A bar whose ends sit inside other members. */
const rod = (p: Part, a: V3, b: V3, w: number, h: number, up: V3 = UP) => bar(p, a, b, w, h, up, 'ab')

function build(hi: boolean) {
  const conc = new Part(), steel = new Part(), metal = new Part(), sheet = new Part(), red = new Part(), core = new Part()

  /** Sweeps a profile (s, z) along a side between -end(s) and end(s), each strip facing `n(ds, dz)`. */
  const strip = (p: Part, S: Side, a: number[], b: number[], ea: number, eb: number, n: V3, from = -1) => face(p, [S.at(from < 0 ? -ea : from, a[0], a[1]), S.at(ea, a[0], a[1]), S.at(eb, b[0], b[1]), S.at(from < 0 ? -eb : from, b[0], b[1])], n)

  for (const S of SIDES) {
    const out = S.dir(0, 1, 0), inn = S.dir(0, -1, 0), miter = (s: number) => S.u0 + s, cut = (s: number) => Math.min(S.end, miter(s))

    // ── The lower tier: a ring, mitred at the corners ──
    {
      const s0 = 2.4, s1 = 24, z0 = -0.9, z1 = 7.2, n = hi ? 27 : 5, dr = (z1 - z0) / n, ds = (s1 - s0) / n
      strip(conc, S, [s0, F], [s0, z0], miter(s0), miter(s0), inn)
      for (let i = 0; i < n; i++) {
        const s = s0 + i * ds, z = z0 + i * dr
        strip(red, S, [s, z], [s, z + dr], miter(s), miter(s), inn)
        strip(red, S, [s, z + dr], [s + ds, z + dr], miter(s), miter(s + ds), UP)
      }
      strip(conc, S, [s1, z1], [25, z1], miter(s1), miter(25), UP)
      for (const g of [-1, 1]) face(conc, [S.at(g * (S.end - 0.14), 25, F), S.at(g * miter(25), 25, F), S.at(g * miter(25), 25, z1), S.at(g * (S.end - 0.14), 25, z1)], out)
      // the stairways, one a bay
      for (const u of S.cols) { // on the column axes, as the photo of the west stand shows
        if (Math.abs(u) > S.u0 + 6) continue
        if (!hi) continue
        const z = (s: number) => z0 + dr + ((s - s0) * dr) / ds + 0.12, a = Math.max(s0 - 0.1, Math.abs(u) - S.u0 + 0.7), w = hi ? 0.6 : 0.8
        if (a > s1 - 2) continue
        lath(conc, [S.at(u - w, a, z(a)), S.at(u - w, s1, z(s1)), S.at(u - w, s1, z(s1) - dr - 0.3), S.at(u - w, a, z(a) - dr - 0.3)], S.dir(2 * w, 0, 0), UP, inn)
      }
    }

    // ── The upper tier: a sloping slab with its walkway, stepped above and below ──
    const A = [21.4, 11.2], B = [45.8, 26.6], TH = 0.75, n = hi ? 22 : 5, dr = (B[1] - A[1]) / n, ds = (B[0] - A[0]) / n
    // the far model's few steps break where the mitre ends, so its slab closes on the end walls
    const slope = (B[1] - A[1]) / (B[0] - A[0]), mit = S.end - S.u0, node = (i: number) => (hi || i === 0 ? A[0] + i * ds : mit + ((B[0] - mit) * (i - 1)) / (n - 1))
    const under = (s: number) => (s < B[0] ? A[1] + ((s - A[0]) * (B[1] - A[1])) / (B[0] - A[0]) : B[1]) - TH
    {
      strip(conc, S, [A[0], A[1] - TH], [A[0], A[1]], cut(A[0]), cut(A[0]), inn)
      for (let i = 0; i < n; i++) {
        const s = node(i), z = A[1] + (s - A[0]) * slope, ds = node(i + 1) - s, dr = ds * slope
        strip(red, S, [s, z], [s, z + dr], cut(s), cut(s), inn)
        strip(red, S, [s, z + dr], [s + ds, z + dr], cut(s), cut(s + ds), UP)
        if (hi) { strip(conc, S, [s, z - TH], [s + ds, z - TH], cut(s), cut(s + ds), DOWN); strip(conc, S, [s + ds, z - TH], [s + ds, z + dr - TH], cut(s + ds), cut(s + ds), out) }
        // the slab's ends: a concrete string, and the mitred start
        for (const g of [-1, 1]) {
          const q = [S.at(g * cut(s), s, z - TH), S.at(g * cut(s + ds), s + ds, (hi ? z : z + dr) - TH), S.at(g * cut(s + ds), s + ds, z + dr), S.at(g * cut(s), s, z + dr)]
          face(conc, q, S.dir(g, cut(s) < S.end - 0.01 ? -1 : 0, 0))
        }
      }
      if (!hi) for (let i = 0; i < n; i++) { const a = node(i), b = node(i + 1); strip(conc, S, [a, under(a)], [b, b < B[0] ? under(b) : B[1] - TH], cut(a), cut(b), add(out, DOWN)) }
      strip(conc, S, B, [S_FACE - 0.4, B[1]], S.end, S.end, UP); strip(conc, S, [S_FACE - 0.4, B[1] - TH], [S_FACE - 0.4, B[1]], S.end, S.end, out); strip(conc, S, [B[0], B[1] - TH], [S_FACE - 0.4, B[1] - TH], S.end, S.end, DOWN)
      for (const g of [-1, 1]) face(conc, [S.at(g * S.end, B[0], B[1] - TH), S.at(g * S.end, S_FACE - 0.4, B[1] - TH), S.at(g * S.end, S_FACE - 0.4, B[1]), S.at(g * S.end, B[0], B[1])], S.dir(g, 0, 0))
      // the parapet with its band of boards; red on the north side
      const E = cut(A[0]) - 0.45
      prism(S.k === 'N' ? red : metal, [S.at(-E, A[0] - 0.3, 10.3), S.at(E, A[0] - 0.3, 10.3), S.at(E, A[0] + 0.1, 10.3), S.at(-E, A[0] + 0.1, 10.3)], [0, 0, 1.7])
      // stairways and the mouths of the gangways
      for (const u of S.cols) {
        if (Math.abs(u) > S.end - 4) continue
        const z = (s: number) => A[1] + dr + ((s - A[0]) * dr) / ds + 0.12, a = A[0] + (hi ? 6.4 : 0.2), w = hi ? 0.6 : 0.8
        if (!hi) continue
        lath(conc, [S.at(u - w, a, z(a)), S.at(u - w, B[0], z(B[0])), S.at(u - w, B[0], z(B[0]) - dr - 0.3), S.at(u - w, a, z(a) - dr - 0.3)], S.dir(2 * w, 0, 0), UP, inn)
        if (hi) {
          const f = A[0] + 2.6, zf = A[1] + 1.2, b = A[0] + 6 * ds + 0.12, zt = A[1] + 7 * dr - 0.1 // its back ends inside the seventh riser
          lath(conc, [S.at(u - 1.7, f, zt), S.at(u - 1.7, b, zt), S.at(u - 1.7, b, zf), S.at(u - 1.7, f, zf)], S.dir(3.4, 0, 0), UP, inn)
          prism(steel, [S.at(u - 1.1, f - 0.08, zf + 0.75), S.at(u + 1.1, f - 0.08, zf + 0.75), S.at(u + 1.1, f - 0.08, zt - 0.5), S.at(u - 1.1, f - 0.08, zt - 0.5)], S.dir(0, 0.2, 0), 'b')
        }
      }
    }

    // ── Under the stand: rooms behind a red wall, two galleries, the frame ──
    {
      const w = 33, zb = 14.5
      strip(steel, S, [25, 7.2], [25, under(25)], Math.min(cut(25), S.end - 0.12), Math.min(cut(25), S.end - 0.12), inn)
      if (hi && S.k === 'W') for (let u = -Math.floor(cut(25) / 10) * 10; u <= cut(25) - 1; u += 10) rod(conc, S.at(u, 24.85, 7.2), S.at(u, 24.85, under(24.85) + 0.05), 0.35, 0.35, out)
      { const E = S.end - 0.12; strip(steel, S, [w, F], [w, 7.1], E, E, out); strip(red, S, [w, 7.1], [w, zb], E, E, out); strip(conc, S, [w, zb], [w, under(w)], E, E, out) }
      for (const g of [-1, 1]) {
        const e = g * (S.end - 0.12), m = S.dir(g, 0, 0)
        face(red, [S.at(e, 25, F), S.at(e, w, F), S.at(e, w, 7.2), S.at(e, 25, 7.2)], m)
        face(red, [S.at(e, 25, 7.2), S.at(e, w, 7.2), S.at(e, w, under(w)), S.at(e, 25, under(25))], m)
      }
      if (S.k === 'W') { // the west stand's second row of boxes
        const E = cut(22.4) - 0.2
        prism(metal, [S.at(-E, 21.9, 8.1), S.at(E, 21.9, 8.1), S.at(E, 22.3, 8.1), S.at(-E, 22.3, 8.1)], [0, 0, 1.1])
        prism(conc, [S.at(-E, 22.3, 8.1), S.at(E, 22.3, 8.1), S.at(E, 25, 8.1), S.at(-E, 25, 8.1)], [0, 0, 0.4], '')
      }
      for (const z of hi ? [7, 11.1] : [7]) {
        const E = S.end - 0.3, M = S.end > 70 ? 4 : 2, L = (2 * E) / M
        // in lengths, not one 165 m slab: such long thin triangles lose precision at their edges
        for (let i = 0; i < M; i++) { const u = -E + i * L; prism(conc, [S.at(u, w - 0.05, z), S.at(u, 43, z), S.at(u, 43, z + 0.4), S.at(u, w - 0.05, z + 0.4)], S.dir(L, 0, 0), (i ? 'a' : '') + (i < M - 1 ? 'b' : '')) }
        if (hi) { for (const h of [1.05]) pipe(steel, [S.at(-E + 0.1, 42.5, z + 0.4 + h), S.at(E - 0.1, 42.5, z + 0.4 + h)], 0.06, 4); for (let u = -E + 0.1; u < E; u += 10) rod(steel, S.at(u, 42.5, z + 0.35), S.at(u, 42.5, z + 1.45), 0.08, 0.08, out) }
      }
      if (hi) for (const c of S.cols) if (Math.abs(c) < S.end - 5 ) { const e = Math.min(c + 7.6, S.end - 0.3); prism(red, [S.at(c + 2.4, w, F), S.at(e, w, F), S.at(e, w, 4.6), S.at(c + 2.4, w, 4.6)], S.dir(0, 0.1, 0), 'a') }

      for (const u of S.cols) {
        const c = 0.78, post = (s: number, z1: number, h = c) => prism(conc, [S.at(u - c / 2, s - h / 2, F), S.at(u + c / 2, s - h / 2, F), S.at(u + c / 2, s + h / 2, F), S.at(u - c / 2, s + h / 2, F)], [0, 0, z1 - F], 'ab')
        post(S_FACE, 27.1, 0.9)
        if (hi) post(43.2, under(43.2) + 0.05)
        if (!hi && Math.abs(u) < S.end - 2) continue
        // the raking beam and its level head
        const L = S.dir(0.56, 0, 0), q = (s: number, d: number) => S.at(u - 0.28, s, under(s) + d)
        lath(conc, [q(B[0], -1.15), q(w - 0.1, -1.25), q(w - 0.1, 0.1), q(B[0], 0.1)], L, add(out, mul(DOWN, 2)))
        lath(conc, [q(S_FACE, -0.9), q(B[0], -1.15), q(B[0], 0.1), q(S_FACE, 0.1)], L, DOWN)
        if (hi) rod(conc, S.at(u, 43.2, 6.85), S.at(u, S_FACE, 6.85), 0.54, 0.8)
        // the steel post that carries the roof
        rod(steel, S.at(u, S_FACE, 27.2), S.at(u, S_FACE, 33.4), hi ? 0.3 : 0.38, hi ? 0.3 : 0.38, out)
      }
      const cs = [...S.cols].sort((a, b) => a - b)
      for (const [z, h, d] of [[7.3, 0.95, 0.6], [15.2, 0.95, 0.6], [19.2, 0.45, 0.35], [27.24, 1, 1.04]]) {
        if (!hi && d === 0.35) continue
        const e = z > 27 ? S.end : cs[cs.length - 1]
        prism(conc, [S.at(-e, S_FACE - d / 2, z - h), S.at(e, S_FACE - d / 2, z - h), S.at(e, S_FACE + d / 2, z - h), S.at(-e, S_FACE + d / 2, z - h)], [0, 0, h])
      }
      // the glass rail on top, and the pale sheets that now close the gap below the roof
      const E = S.end - 0.1
      prism(sheet, [S.at(-E, S_FACE + 0.26, 27.2), S.at(E, S_FACE + 0.26, 27.2), S.at(E, S_FACE + 0.38, 27.2), S.at(-E, S_FACE + 0.38, 27.2)], [0, 0, 1.45])
      if (hi) for (let i = 0; i + 1 < cs.length; i++) { const u = (cs[i + 1] + cs[i]) / 2; rod(steel, S.at(u, S_FACE + 0.32, 26.9), S.at(u, S_FACE + 0.32, 28.6), 0.1, 0.26, out) }
      for (let i = 0; i + 1 < (hi ? cs.length : 2); i++) { const a = cs[i] + 0.3, b = hi ? cs[i + 1] - 0.3 : cs[cs.length - 1]; prism(metal, [S.at(a, 49.6, B[1]), S.at(b, 49.6, B[1]), S.at(b, 49.75, B[1]), S.at(a, 49.75, B[1])], [0, 0, 33 - B[1]], 'a') }

      if (hi) {
        // wind bracing, and the stairs between the two rows of columns
        if (S.k === 'N' || S.k === 'S') for (const u of [-25, 15]) for (const [z0, z1] of [[15.3, 26.2], [0.2, 6.4]]) for (const [a, b] of [[z0, z1], [z1, z0]]) pipe(steel, [S.at(u + 0.3, S_FACE + (a > b ? 0.3 : 0.335), a), S.at(u + 9.7, S_FACE + (a > b ? 0.3 : 0.335), b)], 0.08, 4, false)
        if (S.k === 'N' || S.k === 'S') for (const g of [-1, 1]) for (const [z0, z1, s] of [[0, 3.7, 47.6], [3.7, 7.4, 45.2], [7.4, 11.5, 47.6]]) {
          const a = g * (z0 === 3.7 ? 34.2 : 25.8), b = g * (z0 === 3.7 ? 26.2 : 33.8), q = (u: number, z: number, d: number) => S.at(u, s + d, z)
          prism(conc, [q(a, z0 - 0.3, -1), q(b, z1 - 0.3, -1), q(b, z1, -1), q(a, z0, -1)], S.dir(0, 2, 0))
          for (const d of [-0.9, 0.9]) pipe(steel, [q(a, z0 + 1, d), q(b, z1 + 1, d)], 0.05, 4), [0.03, 0.97].forEach((t) => rod(steel, q(a + (b - a) * t, z0 + (z1 - z0) * t - 0.05, d), q(a + (b - a) * t, z0 + (z1 - z0) * t + 1, d), 0.07, 0.07, out))
          // the landing at its head
          const l = b + g * (z0 === 3.7 ? -0.8 : 0.8), h = z1 === 3.7 ? [43.9, 48.6] : [42.9, s + 1]
          prism(conc, [S.at(b, h[0], z1 - 0.3), S.at(l + (l - b), h[0], z1 - 0.3), S.at(l + (l - b), h[1], z1 - 0.3), S.at(b, h[1], z1 - 0.3)], [0, 0, 0.3])
        }
      }
    }

    // ── Glazed ends of the upper tier, between the slab and the roof ──
    for (const g of [-1, 1]) {
      const e = g * (S.end - 0.12), m = S.dir(g, 0, 0), top = (s: number) => (s < 30 ? ROOF_IN + ((ROOF_MID - ROOF_IN) * s) / 30 : ROOF_MID) - 0.35, st = (s: number) => under(s) + TH - 0.1
      const ss = hi ? [25, 31, B[0], 49.5] : [25, B[0], 49.5]
      for (let i = 0; i + 1 < ss.length; i++) prism(sheet, [S.at(e, ss[i], st(ss[i])), S.at(e, ss[i + 1], st(ss[i + 1])), S.at(e, ss[i + 1], top(ss[i + 1])), S.at(e, ss[i], top(ss[i]))], mul(m, -0.1), i ? '' : '')
      for (let s = 25; s <= 49.6; s += hi ? 4.85 : 12.25) rod(steel, S.at(e, s, st(s) - 0.4), S.at(e, s, top(s) + 0.1), 0.2, 0.36, m)
      if (hi) for (const z of [16.4, 21, 26.8, 30]) { const s = 24.83, hi2 = Math.min(49.5, A[0] + ((z + 0.4 - A[1]) * (B[0] - A[0])) / (B[1] - A[1])); if (hi2 > s + 1) bar(steel, S.at(e, s, z), S.at(e, z > 26.7 ? 49.6 : hi2, z), 0.46, 0.12, UP) }
    }

    // ── Roof: metal outside, translucent sheets inside ──
    {
      const m = S.k === 'N' || S.k === 'S' ? 30 : 29.4, tk = 0.35, R = S.k === 'N' || S.k === 'S' ? 63.3 : 83.9, zc = 33.1
      const O = [[-R, m, 33.62], [R, m, 33.62], [R, S_OUT, ROOF_OUT], [-R, S_OUT, ROOF_OUT]].map(([u, s, z]) => S.at(u, s, z))
      face(metal, O, UP); face(steel, O.map((p) => add(p, [0, 0, -0.45])), DOWN)
      O.forEach((a, i) => { const b = O[(i + 1) % 4]; face(metal, [a, b, add(b, [0, 0, -0.45]), add(a, [0, 0, -0.45])], S.dir(...([[0, -1, 0], [1, 0, 0], [0, 1, 0], [-1, 0, 0]] as V3[])[i])) })
      // the sloping sheets: opening's edge, the mitre, a short straight end, the line of the hangers
      const mi = S.k === 'N' || S.k === 'S' ? 25.7 : 24.7
      const q: [number, number, number][] = [[-S.u0, 0, ROOF_IN], [S.u0, 0, ROOF_IN], [R, mi, zc], [R, m, ROOF_MID], [-R, m, ROOF_MID], [-R, mi, zc]]
      const lay = (p: Part, d: number, nn: V3) => { const v = q.map(([u, s, z]) => S.at(u, s, z + d)); face(p, [v[0], v[1], v[2], v[5]], nn); for (let i = 0, M = hi ? 4 : 1; i < M; i++) { const c = (a: V3, b: V3, t: number) => mix(a, b, t / M); face(p, [c(v[5], v[2], i), c(v[5], v[2], i + 1), c(v[4], v[3], i + 1), c(v[4], v[3], i)], nn) } }
      lay(sheet, 0, UP); lay(metal, -tk, DOWN)
      // the step between the two roofs, seen from below
      face(steel, [S.at(-R, m, ROOF_MID - tk), S.at(R, m, ROOF_MID - tk), S.at(R, m, 33.21), S.at(-R, m, 33.21)], out)
      face(steel, [S.at(-S.u0, 0, ROOF_IN), S.at(S.u0, 0, ROOF_IN), S.at(S.u0, 0, ROOF_IN - tk), S.at(-S.u0, 0, ROOF_IN - tk)], inn)
      for (const g of [-1, 1]) face(steel, [S.at(g * R, mi, zc), S.at(g * R, m, ROOF_MID), S.at(g * R, m, ROOF_MID - tk), S.at(g * R, mi, zc - tk)], S.dir(g, 0, 0))
      const zs = (s: number) => (s <= mi ? ROOF_IN + ((zc - ROOF_IN) * s) / mi : zc + ((ROOF_MID - zc) * (s - mi)) / (m - mi))
      const lim = (s: number) => (s >= mi ? R : S.u0 + ((R - S.u0) * s) / mi)
      if (hi) {
        for (let u = -R + 0.95; u < R - 0.5; u += 6.08) {
          const a = Math.max(0.3, ((Math.abs(u) - S.u0 + 0.3) * mi) / (R - S.u0)), rib = (p: Part, s0: number, s1: number, z: (s: number) => number, h: number) => { const w = 0.09, k = (s: number, d: number, t: number) => S.at(u + d * w, s, z(s) + t); face(p, [k(s0, -1, h), k(s0, 1, h), k(s1, 1, h), k(s1, -1, h)], UP); for (const g of [-1, 1]) face(p, [k(s0, g, 0), k(s1, g, 0), k(s1, g, h), k(s0, g, h)], S.dir(g, 0, 0)); face(p, [k(s0, -1, 0), k(s0, 1, 0), k(s0, 1, h), k(s0, -1, h)], inn); if (s1 > m) face(p, [k(s1, -1, 0), k(s1, 1, 0), k(s1, 1, h), k(s1, -1, h)], out) }
          rib(metal, Math.min(a, mi - 0.2), m, zs, 0.14)
        }
        for (const s of [14]) bar(metal, S.at(-lim(s) + 0.3, s, zs(s) + 0.08), S.at(lim(s) - 0.3, s, zs(s) + 0.08), 0.5, 0.3)
      }
      // the mitre's ridge
      for (const g of [-1, 1]) if (S.k === 'N' || S.k === 'S') bar(metal, S.at(g * (S.u0 + 0.3), 0.3, ROOF_IN + 0.08), S.at(g * (R - 0.3), mi - 0.3, zc + 0.08), 0.55, 0.36)

      // the steel under it: a lattice girder along the opening and one below the hangers, tied by trusses
      const girder = (s: number, zt: number, zb: number, e: number) => {
        const t = hi ? 0.32 : 0.5
        for (const z of [zt, zb]) bar(steel, S.at(-e, s, z), S.at(e, s, z), t, t)
        if (!hi) return
        const N = Math.round((2 * e) / 10) * 2
        for (let i = 0; i < N; i++) { const u = (k: number) => -e + 0.1 + ((2 * e - 0.2) * k) / N; rod(steel, S.at(u(i), s, i % 2 ? zb : zt), S.at(u(i + 1), s, i % 2 ? zt : zb), hi ? 0.2 : 0.35, hi ? 0.2 : 0.35) }
      }
      girder(0.9, ROOF_IN - 0.4, 28.5, S.u0 + 0.6)
      if (hi) for (const z of [32.8, 29.2]) bar(steel, S.at(0.5 - R, m, z), S.at(R - 0.5, m, z), 0.32, 0.32)
      for (const u of S.cols) {
        if (Math.abs(u) > S.end - 4) continue
        if (!hi || Math.abs(u) % 20 !== 5) continue
        const a = Math.max(0.9, (Math.abs(u) - S.u0) * 1.05 + 0.4), t = hi ? 0.26 : 0.42
        const bot = (s: number) => (s < m ? 28.5 + (0.7 * s) / m : 29.2 + ((33 - 29.2) * (s - m)) / (49.8 - m))
        for (const [p, q2] of [[a, m], [m, 49.8]]) if (q2 - p > 1) bar(steel, S.at(u, p, bot(p)), S.at(u, q2, bot(q2)), t, t)
        if (hi) { const N = 4; for (let i = 0; i < N; i++) { const s0 = a + ((47 - a) * i) / N, s1 = a + ((47 - a) * (i + 1)) / N, tp = (s: number) => (s < m ? zs(s) - 0.55 : 33.05); rod(steel, S.at(u, s0, i % 2 ? tp(s0) : bot(s0)), S.at(u, s1, i % 2 ? bot(s1) : tp(s1)), 0.16, 0.16) } }
      }
    }

    // ── Two main cables from tower to tower, with their hangers ──
    {
      const ns = S.k === 'N' || S.k === 'S', s = (ns ? TY : TX) - S.v0, U = (ns ? TX : TY) - 4, ht = (u: number) => 34.5 + (66.1 - 34.5) * (u / U) ** 2
      // the drawn cable is a chain of chords: a hanger ends on the chord
      const chord = (u: number) => { const M = hi ? 12 : 5, f = ((u + U) * M) / (2 * U), k = Math.min(M - 1, Math.floor(f)), at = (i: number) => ht(-U + (2 * U * i) / M); return at(k) + (at(k + 1) - at(k)) * (f - k) }
      for (const d of [-2.5, 2.5]) {
        const M = hi ? 12 : 5
        pipe(steel, Array.from({ length: M + 1 }, (_, i) => { const u = -U + (2 * U * i) / M; return S.at(u, s + d, ht(u)) }), hi ? 0.17 : 0.26, hi ? 4 : 3, false)
        const last = ns ? 55 : 75
        for (let u = 5; u <= last; u += 10) for (const g of [-1, 1]) { if (!hi && ((d > 0) === (g > 0) || u % 20 === 5)) continue; pipe(steel, [S.at(g * u, s + d, 33.2), S.at(g * u, s + d, chord(u))], hi ? 0.08 : 0.15, 3, false);  }
      }
    }

    // ── Banners on the north and south sides ──
    if (S.k === 'N' || S.k === 'S') for (let i = 0; i < 3; i++) {
      // read from outside, left to right
      const r = S.k === 'S' ? 1 : -1, u = r * (i - 1) * 10, at = (x: number, d: number, z: number) => S.at(u + r * x, S_FACE + 0.75 + d, z)
      prism(metal, [at(-2.8, 0, 17.4), at(2.8, 0, 17.4), at(2.8, 0, 25.4), at(-2.8, 0, 25.4)], S.dir(0, 0.12, 0))
      if (hi) for (const g of [-1, 1]) bar(steel, at(g * 3.35, 0.05, 15), at(g * 3.35, 0.05, 26.6), hi ? 0.22 : 0.3, hi ? 0.22 : 0.3, out)
      if (hi) for (const z of [16.8, 25.9]) rod(steel, at(-3.4, 0.05, z), at(3.4, 0.05, z), hi ? 0.18 : 0.3, hi ? 0.18 : 0.3)
      if (hi) {
        const word = (p: Part, w: string, H: number, x0: number, z: number, d: number, wd: number, r2: number, uu: number) => {
          const L = [...w].reduce((a, c) => a + ST[c][0] + 0.17, -0.17) * H; let x = x0 - L / 2
          for (const c of w) { for (const [a, b, e, f] of ST[c][1]) { const P = (q: number, y: number) => S.at(uu + r2 * (x + q * H), d, z + y * H); const A0 = P(a, b), B0 = P(e, f), t = unit(sub(B0, A0)), sd = mul(unit(cross(t, out)), (wd * H) / 2), ex = mul(t, 0.02); prism(p, [add(sub(A0, ex), sd), sub(sub(A0, ex), sd), sub(add(B0, ex), sd), add(add(B0, ex), sd)], S.dir(0, 0.08, 0), 'a') } x += (ST[c][0] + 0.17) * H }
        }
        word(i === 2 ? steel : red, ['Rhein', 'Energie', 'STADION'][i], i === 2 ? 0.85 : 1.05, 0, 19.2, S_FACE + 0.87, i === 2 ? 0.1 : 0.17, r, u)
        if (i === 2) for (const [x, z, h] of [[-1.5, 22.3, 1.1], [-0.35, 22.3, 1.5], [0.05, 22.3, 0.9], [1.35, 22.3, 1.1]]) prism(steel, [at(x - 0.05, 0.12, z), at(x + 0.05, 0.12, z), at(x + 0.05, 0.12, z + h), at(x - 0.05, 0.12, z + h)], S.dir(0, 0.08, 0), 'a')
        if (S.k === 'S' && i === 1) word(red, 'HANS SCHÄFER SÜDKURVE', 0.56, 0, 6.5, S_FACE + 0.3, 0.2, r, u)
      }
    }
    // ── The players' tunnel in the middle of the west stand ──
    if (S.k === 'W' && hi) {
      prism(conc, [S.at(-1.9, 2.2, F), S.at(1.9, 2.2, F), S.at(1.9, 2.2, 2.27), S.at(-1.9, 2.2, 2.27)], S.dir(0, 8.5, 0), 'b')
      prism(red, [S.at(-1.6, 2.1, 1.2), S.at(1.6, 2.1, 1.2), S.at(1.6, 2.1, 1.9), S.at(-1.6, 2.1, 1.9)], S.dir(0, 0.2, 0), 'b')
      prism(steel, [S.at(-1.3, 2.1, F + 0.12), S.at(1.3, 2.1, F + 0.12), S.at(1.3, 2.1, 1.1), S.at(-1.3, 2.1, 1.1)], S.dir(0, 0.2, 0), 'b')
    }
    // ── "RheinEnergie" in white seats on the west stand's upper tier ──
    if (S.k === 'W' && hi) {
      const L: Record<string, string[]> = {
        R: ['111.', '1..1', '1..1', '1..1', '111.', '1.1.', '1..1', '1..1', '1..1'], h: ['1...', '1...', '1...', '111.', '1..1', '1..1', '1..1', '1..1', '1..1'], e: ['....', '....', '....', '.11.', '1..1', '1111', '1...', '1..1', '.11.'],
        i: ['1', '.', '.', '1', '1', '1', '1', '1', '1'], n: ['....', '....', '....', '111.', '1..1', '1..1', '1..1', '1..1', '1..1'], E: ['1111', '1...', '1...', '1...', '111.', '1...', '1...', '1...', '1111'], r: ['...', '...', '...', '1.1', '11.', '1..', '1..', '1..', '1..'], g: ['....', '....', '.111', '1..1', '1..1', '.111', '...1', '1..1', '.11.'],
      }
      const word: [string, number][] = [['R', -29], ['h', -22.7], ['e', -18.1], ['i', -12.6], ['n', -8.1], ['E', -2.3], ['n', 2.2], ['e', 8.2], ['r', 12.5], ['g', 18.3], ['i', 22.3], ['e', 27.8]]
      for (const [c, x] of word) L[c].forEach((row, j) => { for (let k = 0; k < row.length; k++) if (row[k] === '1' && row[k - 1] !== '1') {
        let e = k; while (row[e + 1] === '1') e++
        const i = 20 - j, s = A[0] + i * ds, z = A[1] + (i + 1) * dr, u0 = x + (k - row.length / 2) * 0.68, u1 = x + (e + 1 - row.length / 2) * 0.68 // seen from the pitch north is on the right
        prism(metal, [S.at(u0, s + 0.12, z), S.at(u1, s + 0.12, z), S.at(u1, s + 0.8, z), S.at(u0, s + 0.8, z)], [0, 0, 0.32], 'a')
      } })
    }
  }

  // ── The four corners ──
  for (const gx of [-1, 1]) for (const gy of [-1, 1]) {
    const P = (x: number, y: number, z: number): V3 => [gx * x, gy * y, z], D = (x: number, y: number): V3 => [gx * x, gy * y, 0]
    const box = (p: Part, x0: number, y0: number, x1: number, y1: number, z0: number, z1: number, skip = '') => prism(p, [P(x0, y0, z0), P(x1, y0, z0), P(x1, y1, z0), P(x0, y1, z0)], [0, 0, z1 - z0], skip)
    // the tunnel to the pitch, on the diagonal
    {
      const o = P(41, 60.6, 0), d = unit(D(1, 1)), w = mul(unit(D(1, -1)), 3.1), q = (f: number, side: number, z: number): V3 => add(add(o, add(mul(d, f), mul(w, side))), [0, 0, z])
      prism(conc, [q(-1.6, -1, F), q(-1.6, 1, F), q(-1.6, 1, 2.9), q(-1.6, -1, 2.9)], mul(d, 13.5), 'b')
      prism(steel, [q(-1.68, -0.78, F + 0.1), q(-1.68, 0.78, F + 0.1), q(-1.68, 0.78, 2.1), q(-1.68, -0.78, 2.1)], mul(d, 0.2), 'b')
    }
    // the foyer round the tower's foot, its deck and the glass canopy
    box(conc, 62.8, 83.4, 79.3, 99.5, 7.1, 7.7); box(core, 62.93, 83.53, 79, 99.2, 7.7, 11, 'ab'); box(conc, 62.8, 83.4, 79.3, 99.5, 11, 11.5)
    if (hi) {
      for (const t of [0.02, 0.26, 0.5, 0.74, 0.98]) { rod(steel, P(79, 83.9 + 15.2 * t, 7.6), P(79, 83.9 + 15.2 * t, 11.1), 0.16, 0.24, D(1, 0)); rod(steel, P(63.3 + 15.6 * t, 99.2, 7.6), P(63.3 + 15.6 * t, 99.2, 11.1), 0.16, 0.24, D(0, 1)) }
      for (const h of [12.05, 12.6]) { bar(steel, P(79.1, 83.7, h), P(79.1, 99.4, h), 0.08, 0.08); bar(steel, P(63.1, 99.3, h), P(79.1, 99.3, h), 0.08, 0.08) }
      for (let k = 0; k <= 4; k++) { rod(steel, P(79.1, 83.7 + (15.6 * k) / 4, 11.4), P(79.1, 83.7 + (15.6 * k) / 4, 12.6), 0.08, 0.08, D(1, 0)); if (k < 4) rod(steel, P(63.1 + 4 * k, 99.3, 11.4), P(63.1 + 4 * k, 99.3, 12.6), 0.08, 0.08, D(0, 1)) }
    }
    for (const [x, y] of [[78.4, 98.6], [78.4, 91.5], [70.9, 98.6], [63.8, 98.6], [78.4, 84.5]].slice(0, hi ? 5 : 3)) box(conc, x - 0.4, y - 0.4, x + 0.4, y + 0.4, F, 7.2, 'ab')
    box(sheet, 79.3, 90.2, 86.2, 106.2, 7, 7.18); box(sheet, 69.2, 99.5, 79.3, 106.2, 7, 7.18)
    for (const [x, y] of [[84.6, 91.8], [84.6, 104.6], [70.8, 104.6]]) if (hi) pipe(steel, [P(x, y, F), P(x, y, 9.6)], 0.24, 8); else box(steel, x - 0.24, y - 0.24, x + 0.24, y + 0.24, F, 9.6, 'a')
    if (hi) bar(steel, P(79.2, 91.8, 7.35), P(86.3, 91.8, 7.35), 0.24, 0.36), bar(steel, P(79.2, 104.6, 7.35), P(86.3, 104.6, 7.35), 0.24, 0.36), bar(steel, P(70.8, 99.4, 7.35), P(70.8, 106.3, 7.35), 0.24, 0.36)
    if (hi) { for (let y = 93; y < 106; y += 2.9) bar(steel, P(79.4, y, 7.24), P(86.15, y, 7.24), 0.12, 0.14); for (let x = 72; x < 79; x += 2.9) bar(steel, P(x, 99.6, 7.24), P(x, 106.15, 7.24), 0.12, 0.14); for (const [a, b] of [[[84.6, 91.8, 9.5], [79.2, 91.8, 10.9]], [[84.6, 104.6, 9.5], [79.2, 99.4, 10.9]], [[70.8, 104.6, 9.5], [70.8, 99.4, 10.9]]]) pipe(steel, [P(a[0], a[1], a[2]), P(b[0], b[1], b[2])], 0.1, 6) }

    // ── The tower: a steel cage round a translucent shaft ──
    const T = (x: number, y: number, z: number): V3 => P(TX + x, TY + y, z), H = 66.6, L = 3.87
    const cb = (p: Part, r: number, z0: number, z1: number, skip = '') => prism(p, [T(-r, -r, z0), T(r, -r, z0), T(r, r, z0), T(-r, r, z0)], [0, 0, z1 - z0], skip)
    cb(core, 2.3, 11.4, 71.9, 'a')
    for (const x of [-1, 1]) for (const y of [-1, 1]) {
      bar(steel, T(x * L, y * L, 7.2), T(x * L, y * L, H), 0.86, 0.86, D(0, 1), 'a')
      // the legs gather on one foot below the foyer
      rod(steel, T(x * L, y * L, 7.4), T(x * 0.7, y * 0.7, hi ? 0.9 : 0.4), 0.7, 0.7, D(0, 1))
    }
    if (hi) cb(steel, 1.25, 0.6, 1.3)
    cb(conc, 1.9, F, 0.7, 'a')
    const lv = hi ? Array.from({ length: 9 }, (_, k) => 66.2 - 6.5 * k) : [66.2, 50, 33.45, 27.2]
        for (const z of lv) for (let k = 0; k < 4; k++) { const c = [[-1, -1], [1, -1], [1, 1], [-1, 1]], a = c[k], b = c[(k + 1) % 4], e = (L - 0.4) / L, f = k % 2 ? [a[0] * L, a[1] * L * e] : [a[0] * L * e, a[1] * L], g = k % 2 ? [b[0] * L, b[1] * L * e] : [b[0] * L * e, b[1] * L]; rod(steel, T(f[0], f[1], z), T(g[0], g[1], z), 0.7, hi ? 0.76 : 0.95) }
    if (hi) {
      // the shaft's panel joints: rings and uprights
      for (let z = 13.6; z < 71.5; z += 4.45) cb(steel, 2.36, z - 0.05, z + 0.05)
      const j = (a: V3, b: V3, n: V3) => { const t = unit(sub(b, a)), s = mul(unit(cross(t, n)), 0.05); lath(steel, [add(sub(a, s), mul(n, 0.06)), add(sub(b, s), mul(n, 0.06)), sub(b, s), sub(a, s)], mul(s, 2), n) }
      for (const [nx, ny] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
        const n = D(nx, ny), q = (t: number, z: number) => T(nx * 2.3 - ny * t, ny * 2.3 + nx * t, z)
        for (const t of [-0.77, 0.77]) j(q(t, 11.5), q(t, 71.8), n)
      }
    }

    // ── Two arms out over the ends of the stands, their back-stays and the ties to the ground ──
    for (const w of [0, 1]) {
      const end = w ? 111.6 - TY : 91.6 - TX, A = (o: number, side: number, z: number) => (w ? T(side, o, z) : T(o, side, z)), across = w ? D(1, 0) : D(0, 1)
      const lo = (o: number) => 27.25 + (5.35 * (o - 3.9)) / (end - 3.9), t = hi ? 0.36 : 0.5
      for (const g of [-1.4, 1.4]) {
        bar(steel, A(3.9, g, 33.25), A(end + 0.8, g, 33.1), t, t, UP, hi ? '' : 'a'); bar(steel, A(3.9, g, 27.25), A(end, g, 32.6), t, t, UP, 'a')
        const N = hi ? 5 : 0 // from afar the two chords are enough
        for (let i = 0; i < N; i++) { const o = (k: number) => 4.3 + ((end - 4.6) * k) / N; rod(steel, A(o(i), g, i % 2 ? 33 : lo(o(i))), A(o(i + 1), g, i % 2 ? lo(o(i + 1)) : 33), hi ? 0.2 : 0.34, hi ? 0.2 : 0.34) }
        // back-stay, and the tie down to the anchor block
        pipe(steel, [A(4, Math.sign(g) * 2.5, 66.1), A(end - 0.2, g, 33.15)], hi ? 0.16 : 0.26, hi ? 5 : 3, false)
        for (const e of hi ? [-0.3, 0.3] : [0]) pipe(steel, [A(end - 0.2, g + e, 33), A(end - 0.2, g + e, 0.7)], hi ? 0.09 : 0.18, hi ? 4 : 3, hi)
        if (hi) for (const z of [0.55]) prism(steel, [A(end - 0.5, g - 0.5, z), A(end + 0.1, g - 0.5, z), A(end + 0.1, g + 0.5, z), A(end - 0.5, g + 0.5, z)], [0, 0, 1.3])
      }
      if (hi) for (let i = 0; i <= 3; i++) { const o = 5 + ((end - 5.2) * i) / 3; rod(steel, A(o, -1.4, 33.1), A(o, 1.4, 33.1), 0.22, 0.22); if (i < 3) rod(steel, A(o, i % 2 ? 1.4 : -1.4, 33.1), A(o + (end - 5.2) / 3, i % 2 ? -1.4 : 1.4, 33.1), 0.16, 0.16) }
      else bar(steel, A(end - 0.2, -1.6, 33.1), A(end - 0.2, 1.6, 33.1), 0.4, 0.4)
      void across
      prism(conc, [A(end - 1.4, -2.6, F), A(end + 1, -2.6, F), A(end + 1, 2.6, F), A(end - 1.4, 2.6, F)], [0, 0, 0.8 - F], 'a')
    }
    // a screen hangs in two of the corners
    if (gx * gy < 0) {
      const o = P(52, 72, 0), d = unit(D(1, 1)), w = unit(D(1, -1)), q = (a: number, z: number): V3 => add(add(o, mul(w, a)), [0, 0, z])
      prism(steel, [q(-5.8, 20), q(5.8, 20), q(5.8, 27), q(-5.8, 27)], mul(d, 0.8))
      for (const a of [-3.6, 3.6]) rod(steel, add(q(a, 26.9), mul(d, 0.4)), add(q(a, 32.1), mul(d, 0.4)), 0.35, 0.35, d)
    }
  }
  // the canopy over the north entrance
  prism(sheet, [[-4.9, 110.4, 8], [5.5, 110.4, 8], [5.5, 120, 8], [-4.9, 120, 8]], [0, 0, 0.3])
  for (const x of [-4.2, 4.8]) { pipe(steel, [[x, 119, F], [x, 119, 8.1]], hi ? 0.2 : 0.26, hi ? 8 : 5); if (hi) bar(steel, [x, 110, 7.85], [x, 119.9, 7.85], 0.25, 0.36) }

  const parts = [
    { part: conc, material: finish('stadium-concrete', 0xaaa59c) as MaterialSpec },
    { part: steel, material: finish('stadium-steel', 0x4d565e) as MaterialSpec },
    { part: metal, material: { ...finish('stadium-roof', 0xced3d7), floodlight: (p: V3) => (Math.abs(p[0]) < 13.5 && Math.abs(Math.abs(p[1]) - 110.9) < 0.6 && p[2] - LIFT < 25.6 && p[2] - LIFT > 17 ? 0.7 : 0) } as MaterialSpec },
    { part: sheet, material: finish('stadium-sheets', 0xa3afb7) as MaterialSpec },
    { part: red, material: finish('stadium-red', 0x8a2f3a) as MaterialSpec },
    { part: core, material: { name: 'window-towers', color: 0xbfc3bd, roughness: 0.5 } as MaterialSpec },
  ]
  for (const { part } of parts) for (let i = 1; i < part.pos.length; i += 3) part.pos[i] += LIFT
  return parts
}

// DRAFT=1 skips the slow closing pass while the shape is being worked on
if (import.meta.main) for (const hi of process.env.LOW ? [false] : [false, true]) {
  const parts = build(hi), maxT = hi ? 39000 : 6450, maxB = hi ? 1455000 : 241000
  const extras = { license: 'CC0-1.0', frame: 'Y up, -Z north, +X east; metres; origin at the ground anchor' }
  const count = () => parts.reduce((s, p) => s + p.part.triangles, 0), before = count()
  if (!process.env.DRAFT) closeUp(parts, roomFor(before, maxT, writeGlb('RheinEnergieStadion', parts, extras).length, maxB))
  const glb = writeGlb('RheinEnergieStadion', parts, extras)
  await Bun.write(new URL(`../models/${ID}${hi ? '.detail' : ''}.glb`, import.meta.url).pathname, glb)
  console.log(hi ? 'detail' : 'low', before, '->', count(), 'triangles', glb.length, 'bytes', parts.map((p) => `${p.material.name} ${p.part.triangles}`).join(', '))
}
