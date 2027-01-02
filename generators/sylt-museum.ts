/**
 * Sylt Museum (Heimatmuseum), Keitum, Sylt: procedural, CC0-1.0.
 * bun generators/sylt-museum.ts
 *
 * A captain's house of 1759, whitewashed over a dark plinth, under steep thatch.
 * Three thatched ranges make one connected building: the long house, whose tall
 * pointed gable stands over a carved green double door; a higher wing across its
 * west end, with a second green door and a pale chimney; and a third house to the
 * east, joined by a low thatched link. The west gable carries the year in iron.
 * Thatch, windows and iron figures come from sylt-altfriesisches-haus.ts.
 *
 * Frame: bearing 329 (the long house's ridge is x, its front +y). The numbers are
 * taken about 8.3737 54.8948 and moved (SX, SY) to the OSM outline's centroid,
 * 8.373650 54.894837; outline and survey agree here within 0.3 m. Heights in the
 * code are above the ground at the walls, 10.0 m NHN; LIFT puts them over y = 0.
 *
 * Sources
 *  - Surface model bDOM20 (2024), terrain DGM1, LoD2 building model, aerial:
 *    (c) GeoBasis-DE/LVermGeo SH/CC BY 4.0, https://geodaten.schleswig-holstein.de
 *  - OSM way/332821635 (ODbL), identity; Wikidata Q58485990. The year is on the house.
 *  - Photos, all on https://commons.wikimedia.org/wiki/File:...
 *    Heimatmuseum Keitum, Sylt.jpg, Oliver Hoffmann, CC BY 4.0: north-east
 *    Heimatmuseum Keitum, Sylt@20171229 01.jpg and 02.jpg, Hajotthu, CC BY-SA 3.0: west
 *    Sylt Keitum AmKliff19 a.jpg and b.jpg, Abhoefer, CC BY-SA 4.0: west, front
 *    Sild-Museum Kejtum 1, 2, 3 and 5.jpg, Sildi85, CC BY-SA 4.0: north-west, east house
 *    Sylt Postkarte 001.jpg, Bernhard Lassen, about 1900, public domain: west side
 *
 * Measured: walls (LoD2), roof sections and ridges (surface model); half hips, front
 *   gable, chimney and all openings of the long house and the west wing (six photos
 *   solved together for their cameras, about 0.15 m).
 * Estimated: windows in the east house's north gable (two oblique photos, 0.3 m);
 *   thickness of the thatch, depths; the east house's chimney above the roof.
 * Doubts: no photo shows the south side, the court between the wings, or the east
 *   house except its north gable. The surface model shows a wide low dormer on its
 *   west slope and a cross gable on its east side; both are drawn, without windows.
 * Left out: lettering of the name board and the plaque, lightning rods, benches,
 *   anchor, whale skeleton, garden walls.
 */
import { Part, type V3, cross, sub } from './mesh'
import { finish, PALETTE } from './palette'
import { archBand, box, type Face, flat, type Layer, type Opening, rect, relief, stroke, type UZ, wall, WHITE, write } from './sylt-st-severin'
import { type DZ, HEATHER, smooth } from './sylt-st-peter'
import { bends, chimney, footed, type Hood, hood, iron, type Paint, type Place, pane, REED, sods, under } from './sylt-altfriesisches-haus'

const LIFT = 0.3, SX = 0.62, SY = -5.18
const PLINTH = 0.36
// walls: the long house, the west wing, the link, the east house
const L = { x0: -18.15, x1: 3.27, y0: 5.45, y1: 13.6, ridge: 9.45 }
const V = { x0: -20.27, x1: -11.12, y0: -3.5, y1: 5.45, ridge: -15.6 }
const K = { y0: 5.43, y1: 7.87, ridge: 6.65 }
const E = { x0: 6.9, x1: 14.85, y0: -9.03, y1: 8.47, ridge: 10.95 }
const LONG: DZ[] = [[0, 7.08], [0.38, 7.0], [0.8, 6.68], [1.6, 5.96], [2.35, 5.18], [3.1, 4.36], [3.9, 3.45], [4.7, 2.52]]
const WING: DZ[] = [[0, 7.8], [0.4, 7.7], [0.9, 7.28], [1.5, 6.68], [2.4, 5.7], [3.4, 4.58], [4.3, 3.58], [5.12, 2.6]]
const EAST: DZ[] = [[0, 7.52], [0.4, 7.43], [1.0, 7.03], [2.0, 6.12], [3.0, 5.03], [3.7, 4.2], [4.42, 3.35]]
const FRONT: DZ[] = [[0, 7.06], [0.32, 6.97], [0.68, 6.62], [1.2, 5.98], [1.7, 5.4], [2.25, 4.84], [2.78, 4.44]]
const GX = -6.65, GW = 2.17 // the front gable
const SIDE: DZ[] = [[0, 6.98], [0.36, 6.88], [0.8, 6.45], [1.5, 5.7], [2.2, 4.95], [2.8, 4.35]]
const HY = -0.3, HW = 2.2 // the east house's cross gable

function build(detail: boolean): Layer[] {
  const reed = new Part(), white = new Part(), glass = new Part(), dark = new Part(), green = new Part(), sod = new Part()
  const T = 0.36, k = detail ? 2 : 1, paint: Paint = { frame: dark, sash: white, glass }
  const S = (h: DZ[]) => smooth(h, k), at = (x: number, y: number, z: number): V3 => [x + SX, y + SY, z + LIFT]

  // ---- the roofs
  const ML: Place = (a, d, z) => at(a, L.ridge + d, z), MV: Place = (a, d, z) => at(V.ridge + d, a, z), ME: Place = (a, d, z) => at(E.ridge + d, a, z)
  const long: Hood = { a: L.x0 - 0.45, b: L.x1 + 0.35, half: S(LONG), t: T, hips: [{ run: 1.65, z: 4.3 }, null], cut: { a0: GX - GW + 0.02, a1: GX + GW - 0.02, side: 1, d: 3.8 } }
  const wing: Hood = { a: V.y0 - 0.45, b: V.y1 + 0.45, half: S(WING), t: T, hips: [{ run: 1.7, z: 4.5 }, { run: 2.0, z: 3.95 }] }
  const east: Hood = { a: E.y0 - 0.42, b: E.y1 + 0.42, half: S(EAST), t: T, hips: [{ run: 1.4, z: 4.95 }, { run: 1.4, z: 4.95 }], cut: { a0: HY - HW + 0.02, a1: HY + HW - 0.02, side: 1, d: 3.5 } }
  const link: Hood = { a: L.x1 - 0.3, b: E.x0 + 0.8, half: S([[0, 4.5], [0.3, 4.43], [0.9, 3.98], [1.66, 3.3]]), t: 0.34, hips: [null, null] }
  const front: Hood = { a: L.ridge, b: L.y1 + 0.55, half: S(FRONT), t: 0.34, hips: [null, null] }
  const side: Hood = { a: E.ridge, b: E.x1 + 0.45, half: S(SIDE), t: 0.34, hips: [null, null] }
  const dormer: Hood = { a: -5.95, b: 3.1, half: S([[0, 7.32], [1.2, 6.78], [2.4, 6.12], [3.55, 5.45]]), t: 0.34, hips: [null, null], one: -1 }
  const DX = 7.75, DY = [-5.6, 2.75]
  const inV = (x: number, y: number) => x > V.x0 + 0.05 && x < V.x1 - 0.05 && y > V.y0 + 0.05 && y < V.y1 + 0.3
  hood(reed, ML, long, (a, d) => (a > L.x0 + 0.05 && a < L.x1 - 0.05 && d + L.ridge < L.y1 - 0.05 && d + L.ridge > L.y0 + 0.05) || inV(a, d + L.ridge), detail)
  hood(reed, MV, wing, (a, d) => inV(V.ridge + d, a), detail)
  hood(reed, ME, east, (a, d) => a > E.y0 + 0.05 && a < E.y1 - 0.05 && Math.abs(d) < 3.85, detail)
  hood(reed, (a, d, z) => at(a, K.ridge + d, z), link, (_, d) => Math.abs(d) < 1.15, detail)
  hood(reed, (a, d, z) => at(GX + d, a, z), front, (a, d) => Math.abs(d) < GW - 0.05 && a < L.y1 - 0.05, detail)
  hood(reed, (a, d, z) => at(a, HY + d, z), side, (a, d) => Math.abs(d) < HW - 0.05 && a < E.x1 - 0.05, detail)
  hood(reed, ME, dormer, (a, d) => a > DY[0] + 0.05 && a < DY[1] - 0.05 && d > DX - E.ridge + 0.05, detail)
  sods(sod, ML, long, L.x0 + 1.5, L.x1 + 0.05, 0.42, detail); sods(sod, MV, wing, V.y0 + 1.5, V.y1 - 1.75, 0.42, detail); sods(sod, ME, east, E.y0 + 1.2, E.y1 - 1.2, 0.42, detail)

  // ---- the walls: u runs to the right as seen from outside
  const face = (x: number, y: number, tx: number, ty: number) => footed(flat(x + SX, y + SY, tx, ty), LIFT)
  const bands = [{ part: dark, to: () => PLINTH }, { part: white, to: () => 1e6 }], plain = [{ part: white, to: () => 1e6 }]
  const win = (f: Face, u0: number, u1: number, z0: number, z1: number, n = 2, bars = 2) => pane(f, paint, u0, u1, z0, z1, n, detail, bars)
  /** A gable wall whose roof `r` runs away from it; `w(u)` is the distance from the ridge. */
  const gable = (f: Face, r: Hood, a: number, half: [number, number], u: (d: number) => number, o: Opening[]) => {
    const all = bends(r, a, Math.max(...half), detail).filter((d) => d > -half[0] && d < half[1])
    const us = [-half[0], ...all, half[1]].map(u).sort((p, q) => p - q), sg = Math.sign(u(1) - u(0))
    wall(f, us, (q) => under(r, a, (q - u(0)) * sg), bands, o)
  }
  /** Two carved green leaves under a glazed or plain head. */
  const leaves = (f: Face, u: number, w: number, z0: number, z1: number, depth: number, rich: boolean): Opening => {
    const g: Face = (a, z, d = 0) => f(a, z, depth + d), h = w / 2
    for (const s of [-1, 1]) {
      const c = u + (s * h) / 2, r = h / 2 - 0.09
      relief(dark, g, rect(c - r, c + r, z0 + 0.95, z1 - 0.12), 0.05, 0)
      const p: UZ[] = [[c - r, z0 + 0.95], [c + r, z0 + 0.95], [c + r, z1 - 0.12], [c - r, z1 - 0.12]]
      if (detail) {
        for (let i = 0; i < 4; i++) stroke(white, g, p[i], p[(i + 1) % 4], 0.04, 0.13 + (i % 2) * 0.012, 0)
        const m = (z0 + 0.95 + z1 - 0.12) / 2
        if (rich) { // two crossed ribbons and a star
          for (const q of [-1, 1]) { stroke(white, g, [c - q * r * 0.75, p[0][1] + 0.03], [c + q * r * 0.5, m], 0.03, 0.12 + q * 0.006, 0); stroke(white, g, [c + q * r * 0.5, m], [c - q * r * 0.75, p[2][1] - 0.03], 0.03, 0.12 + q * 0.006, 0) }
          for (let i = 0; i < 4; i++) { const a = (Math.PI * i) / 4, e = 0.16; stroke(white, g, [c - e * Math.cos(a), z0 + 0.42 - e * Math.sin(a)], [c + e * Math.cos(a), z0 + 0.42 + e * Math.sin(a)], 0.045, 0.07 + i * 0.01, 0) }
          stroke(white, g, [c - 0.13, z0 + 0.8], [c, z0 + 0.74], 0.04, 0.07, 0); stroke(white, g, [c, z0 + 0.74], [c + 0.13, z0 + 0.8], 0.04, 0.08, 0)
        } else for (const q of [1, 2]) stroke(white, g, [c - r, p[0][1] + ((z1 - 0.12 - p[0][1]) * q) / 3], [c + r, p[0][1] + ((z1 - 0.12 - p[0][1]) * q) / 3], 0.035, 0.12, 0)
      } else stroke(white, g, [c, z0 + 1.0], [c, z1 - 0.17], 0.12, 0.13, 0)
    }
    relief(white, g, rect(u - 0.035, u + 0.035, z0, z1), 0.1, 0)
    return { u, w, z0, z1, head: 'flat', fill: green, depth, reveal: dark }
  }

  // ---- the long house: front, with the pointed gable in its middle
  {
    const f = face(0, L.y1, -1, 0), o: Opening[] = [], u = -GX, d = 6.9, top = (q: number) => under(long, -q, L.y1 - L.ridge), g = (q: number) => under(front, L.y1 - 1.5, q - u)
    for (const [a, b] of [[-2.12, -0.8], [-0.26, 1.06], [1.61, 2.92], [3.45, 4.77]]) o.push(win(f, a, b, 0.93, 2.02))
    for (const [a, b] of [[9.34, 10.6], [11.23, 12.52], [13.16, 14.43], [15.16, 16.45]]) o.push(win(f, a, b, 0.98, 2.07))
    for (const [a, b] of [[5.4, 6.58], [7.05, 8.23]]) o.push(win(f, a, b, 3.5, 4.54))
    o.push(leaves(f, d, 1.2, 0.16, 2.02, 0.22, true))
    // transom light with crossed bars and a wreath, a green lintel, the carved stone
    o.push({ u: d, w: 1.2, z0: 2.08, z1: 2.46, head: 'flat', fill: glass, reveal: dark, depth: 0.22 })
    const t: Face = (a, z, q = 0) => f(a, z, 0.22 + q)
    for (const s of [-1, 1]) for (const q of [-1, 1]) stroke(white, t, [d + s * 0.56, 2.27 + q * 0.17], [d + s * 0.13, 2.27 - q * 0.17], detail ? 0.04 : 0.06, 0.06 + q * 0.006, 0)
    archBand(green, t, d, 2.27, 0.09, 0.15, 0.08, detail ? 12 : 6, 0, 360)
    relief(green, f, rect(d - 0.8, d + 0.8, 2.5, 2.62), 0.12); relief(reed, f, rect(d - 0.38, d + 0.38, 2.68, 3.32), 0.07)
    if (detail) relief(reed, f, rect(d - 0.3, d + 0.3, 2.75, 3.25), 0.1)
    // lunette
    const R = 0.38, n = detail ? 10 : 6
    o.push({ u: d - 0.17, w: 2 * R, z0: 5.41, z1: 5.8, head: 'round', n, fill: glass, reveal: white, depth: 0.1 })
    if (detail) { const q: Face = (a, z, e = 0) => f(a, z, 0.1 + e), c = d - 0.17; for (const s of [-1, 1]) stroke(white, q, [c + s * 0.3, 5.43], [c - s * 0.12, 5.76], 0.03, 0.05 + s * 0.006, 0) }
    iron(dark, f, 'I', d - 0.17, 6.1, 0.36, detail); if (detail) for (const z of [6.04, 6.16]) relief(dark, f, rect(d - 0.27, d - 0.07, z - 0.025, z + 0.025), 0.09)
    for (const q of [-1.6, 1.6]) iron(dark, f, 'I', u + q, 4.9, 0.3, detail)
    for (const q of [-0.86, 0.86]) iron(dark, f, 'I', d + q, 1.2, 0.45, detail)
    const inner = front.half.map((p) => p[0]).filter((q) => q < GW).flatMap((q) => (q ? [u - q, u + q] : [u])), e = 0.002
    wall(f, [-L.x1, u - GW - e, u - GW, ...inner, u + GW, u + GW + e, -L.x0].sort((p, q) => p - q), (q) => (Math.abs(q - u) < GW + e / 2 ? g(q) : top(q)), bands, o)
    const cheek = (x: number, s: number) => {
      const z = under(front, L.y1 - 1.5, GW), p: V3[] = [at(x, L.y1, 2.1), at(x, L.y1 - 2.6, 5), at(x, L.y1 - 2.6, z), at(x, L.y1, z)], c = cross(sub(p[1], p[0]), sub(p[2], p[0]))
      white.cap(c[0] * s < 0 ? [...p].reverse() : p, true)
    }
    cheek(GX - GW, -1); cheek(GX + GW, 1)
    if (detail) box(dark, -d - 0.75 + SX, -d + 0.75 + SX, L.y1 - 0.1 + SY, L.y1 + 0.35 + SY, 0, LIFT + 0.12)
  }
  // its west gable: 1 7 5 9 and the loft hatch
  {
    const f = face(L.x0, 0, 0, -1), o: Opening[] = [win(f, -11.98, -10.68, 1.0, 2.13), win(f, -7.88, -6.65, 1.0, 2.13), win(f, -11.46, -10.5, 3.14, 3.82, 2, 1), win(f, -8.28, -7.35, 3.14, 3.82, 2, 1)]
    relief(green, f, rect(-9.86, -8.96, 2.62, 4.1), 0.07)
    if (detail) for (const q of [-9.63, -9.19]) relief(green, f, rect(q - 0.19, q + 0.19, 2.68, 4.1), 0.12)
    for (const [c, y] of [['1', 12.4], ['7', 10.42], ['5', 8.28], ['9', 6.42]] as [string, number][]) iron(dark, f, c, -y, 2.68, 0.5, detail)
    gable(f, long, L.x0, [L.ridge - L.y0, L.y1 - L.ridge], (d) => -(L.ridge + d), o)
    if (detail) box(dark, L.x0 - 0.75 + SX, L.x0 + 0.1 + SX, 5.75 + SY, 7.6 + SY, 0, LIFT + 0.3)
  }
  // its east gable, with a loft window and the name board
  {
    const f = face(L.x1, 0, 0, 1)
    relief(white, f, rect(11.98, 13.4, 1.6, 2.09), 0.05); relief(dark, f, rect(12.03, 13.35, 1.65, 2.04), 0.12)
    for (const y of [10.1, 12.7]) iron(dark, f, 'I', y, 2.55, 0.5, detail)
    gable(f, long, L.x1, [L.ridge - L.y0, L.y1 - L.ridge], (d) => L.ridge + d, [win(f, 9.7, 10.75, 3.45, 4.6, 2, 3)])
  }
  wall(face(0, L.y0, 1, 0), [V.x1, L.x1], () => under(long, 0, L.y0 - L.ridge), bands)

  // ---- the west wing: three windows and a green door to the street
  {
    const f = face(V.x0, 0, 0, -1), low = under(wing, 1, 4.6)
    wall(f, [-V.y1, -V.y0], () => low, bands, [win(f, -4.54, -3.33, 0.98, 2.07), win(f, -2.68, -1.44, 0.98, 2.07), win(f, 1.39, 2.56, 0.98, 2.07), { ...leaves(f, -0.09, 1.04, 0.12, 2.07, 0.3, false), reveal: white }])
    wall(face(V.x1, 0, 0, 1), [V.y0, V.y1], () => low, bands)
    const half: [number, number] = [V.ridge - V.x0, V.x1 - V.ridge]
    gable(face(0, V.y0, 1, 0), wing, V.y0, half, (d) => V.ridge + d, [])
    gable(face(0, V.y1, -1, 0), wing, V.y1, half, (d) => -(V.ridge + d), [])
    chimney(reed, V.ridge + SX, 2.0 + SY, 0.78, 0.9, LIFT + 7.3, LIFT + 8.85)
    box(dark, V.ridge - 0.3 + SX, V.ridge + 0.3 + SX, 1.62 + SY, 2.38 + SY, LIFT + 8.8, LIFT + 9.0)
  }
  // ---- the link and the east house
  {
    const f = face(0, K.y1, -1, 0), z = under(link, 5, 1.22)
    wall(f, [-E.x0, -L.x1], () => z, bands, [win(f, -6.45, -5.25, 0.95, 2.05)]); wall(face(0, K.y0, 1, 0), [L.x1, E.x0], () => z, bands)
    const n = face(0, E.y1, -1, 0), half: [number, number] = [E.ridge - E.x0, E.x1 - E.ridge]
    gable(n, east, E.y1, half, (d) => -(E.ridge + d), [win(n, -12.65, -11.55, 3.55, 4.45), win(n, -10.35, -9.25, 3.55, 4.45), win(n, -13.3, -12.15, 0.95, 2.1), win(n, -9.75, -8.6, 0.95, 2.1)])
    gable(face(0, E.y0, 1, 0), east, E.y0, half, (d) => E.ridge + d, [])
    wall(face(E.x0, 0, 0, -1), [-E.y1, -E.y0], () => under(east, 0, 4.05), bands)
    const e = face(E.x1, 0, 0, 1), z2 = under(east, 4, 3.9), up = (q: number) => under(side, E.x1 - 1.5, q - HY)
    wall(e, [E.y0, HY - HW], () => z2, bands); wall(e, [HY + HW, E.y1], () => z2, bands)
    wall(e, [HY - HW, ...side.half.map((p) => p[0]).filter((q) => q < HW).flatMap((q) => (q ? [HY - q, HY + q] : [HY])).sort((p, q) => p - q), HY + HW], up, bands)
    const cheek = (y: number, s: number, pts: [number, number][]) => { const p = pts.map(([x, h]) => at(x, y, h)), c = cross(sub(p[1], p[0]), sub(p[2], p[0])); white.cap(c[1] * s < 0 ? [...p].reverse() : p, true) }
    const h = under(side, E.x1 - 1.5, HW)
    for (const s of [-1, 1]) cheek(HY + s * HW, s, [[E.x1, 3], [E.x1 - 2.2, 5.6], [E.x1 - 2.2, Math.max(h, 5.6)], [E.x1, h]])
    // the wide dormer over the court: its low front and its cheeks
    const w = E.ridge - DX, t = under(dormer, 0, -w)
    wall(footed(flat(DX + SX, SY, 0, -1), LIFT + 4.2), [-DY[1], -DY[0]], () => t - 4.2, plain)
    cheek(DY[0], -1, [[DX, 4.2], [DX + 2.2, 6.2], [DX + 2.2, under(dormer, 0, -w + 2.2)], [DX, t]]); cheek(DY[1], 1, [[DX, 4.2], [DX + 2.2, 6.2], [DX + 2.2, under(dormer, 0, -w + 2.2)], [DX, t]])
    chimney(white, 11.7 + SX, -1.35 + SY, 0.6, 0.6, LIFT + 7.0, LIFT + 8.45)
  }
  return [
    { part: reed, material: REED }, { part: white, material: WHITE }, { part: glass, material: PALETTE.window },
    { part: dark, material: finish('blue-black-paint', 0x434a58) }, { part: green, material: finish('dark-green-paint', 0x35594d) }, { part: sod, material: HEATHER },
  ]
}
if (import.meta.main) for (const detail of [false, true]) await write('sylt-museum', 'Sylt Museum, Keitum', detail, build(detail), { bearing: 329, elevation: 0, height: 9.3 })
