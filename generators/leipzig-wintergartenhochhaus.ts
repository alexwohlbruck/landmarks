/**
 * Wintergartenhochhaus, Leipzig (1970-72): a white tiled tower on a stepped cross, red balconies in its corners, and on the roof the
 * turning double M of the Leipzig trade fair.
 *
 * SOURCES
 *   OSM way/1445539366 and its parts (ODbL): the plan. dl-de/by-2-0 GeoSN DOM1, DGM1, LoD2, DOP20 (geodaten.sachsen.de): heights, roofs.
 *   de.wikipedia.org/wiki/Wintergartenhochhaus: 95.5 m, 106.8 m with the sign, 26 residential floors over the commercial foot, renovated
 *   2004-05; the sign "turns on the roof" (sich drehend), 18 t, its tubes replaced by LEDs in 2017.
 *   Photos (Wikimedia Commons):
 *   w1: "20200911 Wintergartenhochhaus.jpg", Flocci Nivis, CC BY 4.0: from the north-west: rows counted (25 red, 26 blue), colours
 *      https://commons.wikimedia.org/wiki/File:20200911_Wintergartenhochhaus.jpg
 *   w3: "Leipzig - Georgiring - Wintergartenhochhaus 05 ies.jpg", Frank Vincentz, CC BY-SA 3.0: sign, its stand, aerials, louvre band, lamp boxes
 *      https://commons.wikimedia.org/wiki/File:Leipzig_-_Georgiring_-_Wintergartenhochhaus_05_ies.jpg
 *   w4: "Leipzig - Georgiring - Wintergartenhochhaus 06 ies.jpg", Frank Vincentz, CC BY-SA 3.0: the sign head-on: the letters are traced from it
 *      https://commons.wikimedia.org/wiki/File:Leipzig_-_Georgiring_-_Wintergartenhochhaus_06_ies.jpg
 *   w5: "Leipzig - Schützenstraße - Wintergartenhochhaus 04 ies.jpg", Frank Vincentz, CC BY-SA 3.0: a corner from below: stepped top, balcony shape
 *      https://commons.wikimedia.org/wiki/File:Leipzig_-_Sch%C3%BCtzenstra%C3%9Fe_-_Wintergartenhochhaus_04_ies.jpg
 *   w6: "Leipzig - Schützenstraße - Wintergartenhochhaus 02 ies.jpg", Frank Vincentz, CC BY-SA 3.0: balconies from below: slab, red sheet, rail
 *      https://commons.wikimedia.org/wiki/File:Leipzig_-_Sch%C3%BCtzenstra%C3%9Fe_-_Wintergartenhochhaus_02_ies.jpg
 *   w7: "Wintergartenstraße 2 Leipzig 1.JPG", Dr. Bernd Gross, CC BY-SA 3.0: telephoto from the south-west: proportions, size of the sign
 *      https://commons.wikimedia.org/wiki/File:Wintergartenstra%C3%9Fe_2_Leipzig_1.JPG
 *   w9: "Wintergartenhochhaus (Leipzig) (1).jpg", Aagnverglaser, CC BY-SA 4.0: 2023, from a distance: the sign at another angle
 *      https://commons.wikimedia.org/wiki/File:Wintergartenhochhaus_(Leipzig)_(1).jpg
 *   w11: "LE Wintergartenhochhaus.jpg", Appaloosa, CC BY-SA 3.0: from the City-Hochhaus: roofs, stand of the sign, canopy
 *      https://commons.wikimedia.org/wiki/File:LE_Wintergartenhochhaus.jpg
 *   w12: "Leipzig - Georgiring - Wintergartenhochhaus 01 ies.jpg", Frank Vincentz, CC BY-SA 3.0: from the north-west: foot, louvres, west canopy
 *      https://commons.wikimedia.org/wiki/File:Leipzig_-_Georgiring_-_Wintergartenhochhaus_01_ies.jpg
 *   w13: "Leipzig - Schützenstraße + Wintergartenhochhaus 01 ies.jpg", Frank Vincentz, CC BY-SA 3.0: east side, whole height: storey heights and the foot (measured)
 *      https://commons.wikimedia.org/wiki/File:Leipzig_-_Sch%C3%BCtzenstra%C3%9Fe_%2B_Wintergartenhochhaus_01_ies.jpg
 *   w14: "Leipzig - Schützenstraße - Wintergartenhochhaus 01 ies.jpg", Frank Vincentz, CC BY-SA 3.0: tiles and blue balconies of the recess
 *      https://commons.wikimedia.org/wiki/File:Leipzig_-_Sch%C3%BCtzenstra%C3%9Fe_-_Wintergartenhochhaus_01_ies.jpg
 *   w15: "Leipzig.Wintergartenstraße 12.03.2014 17-26-49.JPG", Hans-Joachim Fröde, CC BY-SA 4.0: north arm: plain windows below its balconies
 *      https://commons.wikimedia.org/wiki/File:Leipzig.Wintergartenstra%C3%9Fe_12.03.2014_17-26-49.JPG
 *
 * NUMBERS
 *   Measured: the plan, one arm averaged from OSM's four (a 3.65 m grid, 0.39 degrees anticlockwise of north); roofs 86.3 / 90 / 96.1
 *     and the sign's top 110 (DOM1, above y = 0); storeys of 2.82 m and every band of the foot (w13, fitted to the roof height, about 0.1 m).
 *   Published height: 106.8 m with the sign. DOM1 gives about 109 m over the pavement (several cells at 108-110 m); DOM1 is used.
 *   Counted: 25 red rows in each of the twelve corners, 26 blue rows on each arm.
 *   Traced: the double M (w4), made symmetrical. Ring 8.75 m across, from w7 against the storey height; no source gives its size.
 *   Estimated: depth of the ring (0.7 m) and letters, legs of the stand, aerials (kinds from w3, places by eye), lamp boxes, window widths,
 *     canopy posts, pavement at LIFT.
 *   Invented or assumed: the west entrance doors, the foot of the south arm (taken from the east one), the south-western shop door.
 *
 * COLOURS: six materials at most, so the pale blue of the arm balconies also serves the frames and bands of the foot, which are dark grey
 *   in the photos, and the roofs.
 * SIGN LETTERING: allowed here because the sign is what the tower is known for. Lit at night in its own colours; no open night photo was
 *   found, the lighting rests on the published LED conversion.
 * MOTION: the sign is its own node. The turning speed is not published; one turn a minute is chosen for the map. At rest it faces south-west.
 * GROUND: the pavement lies 0 to 1.3 m above y = 0; doors start at LIFT, all walls run down to y = 0.
 * LEFT OUT: the "100" put up in 2017, plants, parasols, cables, the vertical joints of the tiles (course lines only every second storey).
 */
import { mkdirSync, writeFileSync } from 'node:fs'
import { closeUp, roomFor } from './close-backs'
import { axisAngle, Part, writeGlb, type GlbOptions, type MaterialSpec, type NodeSpec, type Quat, type V3 } from './mesh'
import { PALETTE, finish } from './palette'

type P2 = [number, number]
const ID = 'leipzig-wintergartenhochhaus'

// ---- plan: metres from the tower's centre, x along the east arm. OSM's outline averaged over its four like sides.
const TURN = (0.39 * Math.PI) / 180 // the tower stands this much anticlockwise of north
/** Reach of the arms, the two steps, and half an arm's width (= the last step): a grid of 3.65 m. */
const R = 16.43, S2 = 12.78, S1 = 9.13, A = 5.48
const REC = 1.56, DEEP = 1.43 // the recess in the middle of an arm: half its width, and its depth

// ---- heights above y = 0
const LIFT = 0.6 // the pavement round the foot
const PITCH = 2.82, F0 = 14.75
const floor = (n: number) => F0 + n * PITCH
const FIN = 86.3, ARM = 90, CORE = 96.1
const BASE = 12.16 // top of the glazed foot; louvres from there to the lowest balcony
const RING_D = 8.75, RING_Z = 105.6

const cosT = Math.cos(TURN), sinT = Math.sin(TURN)
const QUART: P2[] = [[1, 0], [0, 1], [-1, 0], [0, -1]]
/** From an arm's own frame (x out along the arm, y to its left) to the map. */
const put = (q: number, x: number, y: number, z: number): V3 => {
  const [c, s] = QUART[q], e = x * c - y * s, n = x * s + y * c
  return [e * cosT - n * sinT, e * sinT + n * cosT, z]
}

function build(detail: boolean): { parts: { part: Part; material: MaterialSpec }[]; options: GlbOptions } {
  const white = new Part(), pale = new Part(), red = new Part(), win = new Part()

  /** Quarter tools: every point goes through the arm's frame. */
  const tools = (q: number) => {
    const P = (x: number, y: number, z: number) => put(q, x, y, z)
    /** An upright face from a to b, seen with a on the left. */
    const wall = (p: Part, a: P2, b: P2, z0: number, z1: number) => p.quad(P(...a, z0), P(...b, z0), P(...b, z1), P(...a, z1))
    /** A level polygon, convex and anticlockwise, seen from above or below. */
    const flat = (p: Part, r: P2[], z: number, up = true) => { for (let i = 1; i + 1 < r.length; i++) { const t = [r[0], r[i], r[i + 1]].map((v) => P(...v, z)); if (up) p.tri(t[0], t[1], t[2]); else p.tri(t[2], t[1], t[0]) } }
    const rect = (p: Part, x0: number, x1: number, y0: number, y1: number, z: number, up = true) => flat(p, [[x0, y0], [x1, y0], [x1, y1], [x0, y1]], z, up)
    const box = (p: Part, x0: number, x1: number, y0: number, y1: number, z0: number, z1: number, under = true) => {
      const r: P2[] = [[x0, y0], [x1, y0], [x1, y1], [x0, y1]]
      r.forEach((a, i) => wall(p, a, r[(i + 1) % 4], z0, z1)); flat(p, r, z1); if (under) flat(p, r, z0, false)
    }
    return { P, wall, flat, rect, box }
  }
  const mix = (a: P2, b: P2, t: number): P2 => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]
  const D = 0.24 // how far the windows are set back

  for (let q = 0; q < 4; q++) {
    const { P, wall, flat, rect, box } = tools(q)
    /** A window in the face a-b (between shares t0 and t1), set back, with `bars` upright bars; the face round it is not drawn. */
    const window = (a: P2, b: P2, t0: number, t1: number, z0: number, z1: number, bars: number[] = [], sill = true) => {
      const l = Math.hypot(b[0] - a[0], b[1] - a[1]), n: P2 = [(b[1] - a[1]) / l, -(b[0] - a[0]) / l]
      const at = (t: number, d: number): P2 => { const m = mix(a, b, t); return [m[0] - n[0] * d, m[1] - n[1] * d] }
      if (!detail) { wall(win, at(t0, 0), at(t1, 0), z0, z1); return }
      wall(win, at(t0, D), at(t1, D), z0, z1)
      wall(white, at(t0, 0), at(t0, D), z0, z1); wall(white, at(t1, D), at(t1, 0), z0, z1)
      white.quad(P(...at(t0, D), z1), P(...at(t1, D), z1), P(...at(t1, 0), z1), P(...at(t0, 0), z1))
      if (sill) white.quad(P(...at(t0, 0), z0), P(...at(t1, 0), z0), P(...at(t1, D), z0), P(...at(t0, D), z0))
      for (const m of bars) {
        const h = 0.05 / l, t = t0 + (t1 - t0) * m, f = D - 0.09
        wall(white, at(t - h, f), at(t + h, f), z0, z1); wall(white, at(t - h, D), at(t - h, f), z0, z1); wall(white, at(t + h, f), at(t + h, D), z0, z1)
      }
    }

    // ---- the arm's front: two tiled piers with a course line at every storey, and the recess between them
    const X = R - DEEP
    for (const s of [-1, 1]) {
      const [y0, y1] = s < 0 ? [-A, -REC] : [REC, A]
      if (!detail) wall(white, [R, y0], [R, y1], 0, ARM)
      else {
        const g = 0.03
        let z = 0
        for (const j of [...Array.from({ length: 16 }, (_, i) => floor(2 * i - 4))].filter((v) => v < ARM - 1)) {
          wall(white, [R, y0], [R, y1], z, j - g); wall(pale, [R - 0.07, y0], [R - 0.07, y1], j - g, j + g)
          white.quad(P(R - 0.07, y0, j - g), P(R, y0, j - g), P(R, y1, j - g), P(R - 0.07, y1, j - g))
          white.quad(P(R, y0, j + g), P(R - 0.07, y0, j + g), P(R - 0.07, y1, j + g), P(R, y1, j + g))
          wall(white, [R, y0], [R - 0.07, y0], j - g, j + g); wall(white, [R - 0.07, y1], [R, y1], j - g, j + g)
          z = j + g
        }
        wall(white, [R, y0], [R, y1], z, ARM)
      }
    }
    // the foot of the recess: the north arm keeps plain windows, the others a glazed bay over a tiled wall
    const plain = q === 1, low = 5.2
    const recTop = 89.5
    wall(white, [R, -REC], [X, -REC], low, ARM); wall(white, [X, REC], [R, REC], low, ARM)
    wall(white, [X, -REC], [X, REC], floor(25) + 2.35, recTop)
    if (q !== 2) wall(white, [R, -REC], [R, REC], q === 0 ? LIFT + 2.25 : 0, low)
    rect(white, plain ? X : R - 0.12, R, -REC, REC, low)
    const a: P2 = [X, -REC], b: P2 = [X, REC]
    const n0 = plain ? -3 : 0, sill = (n: number) => floor(n) + (n < 0 ? 0.75 : 0.06), HEAD = 2.35
    const bars = (z0: number, z1: number, ts: number[]) => { for (const y of ts) { wall(white, [X + 0.09, y - 0.05], [X + 0.09, y + 0.05], z0, z1); wall(white, [X, y - 0.05], [X + 0.09, y - 0.05], z0, z1); wall(white, [X + 0.09, y + 0.05], [X, y + 0.05], z0, z1) } }
    if (plain) wall(white, a, b, low, sill(-3))
    if (detail) {
      wall(white, a, mix(a, b, 0.06), sill(n0), floor(25) + HEAD); wall(white, mix(a, b, 0.94), b, sill(n0), floor(25) + HEAD)
      for (let n = n0; n < 26; n++) {
        wall(win, mix(a, b, 0.06), mix(a, b, 0.94), sill(n), floor(n) + HEAD)
        bars(sill(n), floor(n) + HEAD, [-0.45, 0.45])
        if (n < 25) wall(white, mix(a, b, 0.06), mix(a, b, 0.94), floor(n) + HEAD, sill(n + 1))
      }
    } else for (let n = n0; n < 26; n += n < 0 ? 3 : 5) { // five storeys to a panel, cut by the balconies
      const m = Math.min(n < 0 ? -1 : n + 4, 25)
      wall(win, a, b, sill(n), floor(m) + HEAD)
      if (m < 25) wall(white, a, b, floor(m) + HEAD, sill(m + 1))
    }
    const front = R - 0.65
    for (let n = 0; n < 26; n++) { // the pale blue balconies of the recess
      const f = floor(n)
      if (detail) wall(white, [front + 0.06, -REC], [front + 0.06, REC], f - 0.3, f)
      rect(white, X, detail ? front + 0.06 : front, -REC, REC, f - 0.3, false)
      wall(pale, [front, -REC], [front, REC], detail ? f : f - 0.3, f + 1.05)
      if (detail) {
        rect(white, X, front + 0.06, -REC, REC, f)
        wall(pale, [front - 0.08, REC], [front - 0.08, -REC], f, f + 1.05)
        rect(white, front - 0.08, front, -REC, REC, f + 1.05)
      } else rect(white, X, front, -REC, REC, f + 1.05)
    }
    if (!plain) { // the glazed bay below: cap, two glazed storeys, louvres above
      const G = R - 0.12
      if (detail) {
        wall(white, [X + 0.5, -REC], [X + 0.5, REC], BASE - 0.05, floor(0) - 0.3)
        for (let z = BASE + 0.15; z < floor(0) - 0.45; z += 0.34) { const x = X + 0.5; wall(pale, [x + 0.07, -REC], [x + 0.07, REC], z, z + 0.14); rect(pale, x, x + 0.07, -REC, REC, z + 0.14) }
      } else wall(white, [X + 0.5, -REC], [X + 0.5, REC], BASE - 0.05, floor(0) - 0.3)
      rect(pale, X, R + 0.08, -REC, REC, BASE)
      wall(pale, [R + 0.08, -REC], [R + 0.08, REC], 11.37, BASE); rect(pale, G - 0.1, R + 0.08, -REC, REC, 11.37, false)
      wall(pale, [G, -REC], [G, REC], 8.36, 9.38)
      const x = detail ? G - 0.1 : G
      for (const [z0, z1] of [[low, 8.36], [9.38, 11.37]]) {
        wall(win, [x, -REC], [x, REC], z0, z1)
        if (!detail) continue
        rect(pale, x, G, -REC, REC, z0)
        rect(pale, x, G, -REC, REC, z1, false)
        for (const y of [-REC + 0.06, -0.36, 0.36, REC - 0.06]) box(pale, x - 0.02, G + 0.02, y - 0.06, y + 0.06, z0, z1, false)
      }
      if (detail) box(pale, x - 0.02, G + 0.02, -REC, REC, 7.36, 7.48)
    }

    // ---- the ground floor of the recess
    if (q === 0) { // a delivery door and two windows, east (w13)
      wall(white, [R, -REC], [R, REC], 0, LIFT)
      // window pair in the recess width: one opening from LIFT + 1.05
      wall(white, [R, -REC], [R, REC], LIFT, LIFT + 1.05)
      window([R, -REC], [R, REC], 0.28, 0.72, LIFT + 1.05, LIFT + 2.25, [0.5])
      wall(white, [R, -REC], [R, -REC + 0.28 * 2 * REC], LIFT + 1.05, LIFT + 2.25); wall(white, [R, REC - 0.28 * 2 * REC], [R, REC], LIFT + 1.05, LIFT + 2.25)
      if (detail) { // the door stands proud of the south pier by its frame
        box(pale, R - 0.05, R + 0.08, -4.35, -2.75, 0, LIFT + 2.15); box(win, R + 0.06, R + 0.15, -4.2, -2.9, LIFT + 0.1, LIFT + 2.0)
      }
    }
    if (q === 0 && detail) { // the second window, on the north pier
      box(pale, R - 0.05, R + 0.06, 2.35, 4.0, LIFT + 0.96, LIFT + 2.34); for (const [y0, y1] of [[2.44, 3.14], [3.21, 3.91]]) box(win, R + 0.04, R + 0.13, y0, y1, LIFT + 1.05, LIFT + 2.25)
    }
    if (q === 2) { // the entrance under its canopy, west
      const e = R - 0.6
      wall(white, [R, -REC], [e, -REC], 0, low); wall(white, [e, REC], [R, REC], 0, low)
      wall(white, [e, -REC], [e, REC], 3.7, low); rect(white, e, R, -REC, REC, low, false)
      wall(pale, [e, -REC], [e, REC], 0, 3.7)
      if (detail) for (const [y0, y1] of [[-1.42, -0.52], [-0.45, 0.45], [0.52, 1.42]]) box(win, e - 0.02, e + 0.08, y0, y1, LIFT + 0.08, 3.5)
      else { wall(win, [e + 0.06, -1.42], [e + 0.06, 1.42], LIFT, 3.5); rect(win, e, e + 0.06, -1.42, 1.42, 3.5) }
      box(white, R - 0.05, R + 5.55, -3.2, 3.2, 3.75, 4.1)
      if (detail) { rect(pale, R + 0.3, R + 5.2, -2.85, 2.85, 4.17); box(pale, R + 0.3, R + 5.2, -2.85, 2.85, 4.05, 4.17) }
      for (const y of [-2.7, 2.7]) box(white, R + 4.9, R + 5.12, y - 0.11, y + 0.11, 0, 3.78, false)
    }

    // ---- the three notches between this arm and the next, each with a stack of red balconies
    const NOTCH: P2[] = [[S2, A], [S1, S1], [A, S2]]
    NOTCH.forEach(([cx, cy], i) => {
      const L = 3.65, bay = 2.92, DN = 0.14
      // the wall beside the balcony runs down to the ground, the rest starts above the glazed foot
      for (const side of [0, 1]) {
        const at = (s: number): P2 => (side ? [cx, cy + s] : [cx + s, cy])
        const W = (p: Part, s0: number, s1: number, z0: number, z1: number) => (side ? wall(p, at(s0), at(s1), z0, z1) : wall(p, at(s1), at(s0), z0, z1))
        const top = (side ? i === 2 : i === 0) ? ARM : FIN
        const w0 = 0.72, w1 = 2.8, foot = BASE - 0.2
        W(white, w1, L, 0, top)
        W(white, 0, w0, foot, top)
        if (detail) { // the window strip stands back over its whole height
          const back = (sx: number): P2 => (side ? [cx - DN, cy + sx] : [cx + sx, cy - DN])
          const B = (p: Part, s0: number, s1: number, z0: number, z1: number, d = 0) => { const o = (q: P2): P2 => (side ? [q[0] + d, q[1]] : [q[0], q[1] + d]), [m, k] = [o(back(s0)), o(back(s1))]; if (side) wall(p, m, k, z0, z1); else wall(p, k, m, z0, z1) }
          const jamb = (p: Part, s: number, d: number, up: boolean, z0: number, z1: number) => { const m = back(s), k: P2 = side ? [m[0] + d, m[1]] : [m[0], m[1] + d]; if (up === (side === 1)) wall(p, m, k, z0, z1); else wall(p, k, m, z0, z1) }
          jamb(white, w0, DN, false, foot, top); jamb(white, w1, DN, true, foot, top)
          B(white, w0, w1, foot, floor(0) + 0.06)
          for (let n = 0; n < 25; n++) {
            const z0 = floor(n) + 0.06, z1 = floor(n) + 2.3, m = 1.45
            B(win, w0, w1, z0, z1); B(white, m - 0.05, m + 0.05, z0, z1, 0.08); jamb(white, m - 0.05, 0.08, true, z0, z1); jamb(white, m + 0.05, 0.08, false, z0, z1)
            B(white, w0, w1, z1, n < 24 ? floor(n + 1) + 0.06 : top)
          }
          flat(white, side ? [[cx - DN, cy + w0], [cx, cy + w0], [cx, cy + w1], [cx - DN, cy + w1]] : [[cx + w0, cy - DN], [cx + w1, cy - DN], [cx + w1, cy], [cx + w0, cy]], top, false)
        } else {
          W(white, w0, w1, foot, floor(0) + 0.06)
          for (let n = 0; n < 25; n += 5) W(win, w0, w1, floor(n) + 0.06, floor(n + 4) + 2.3)
          for (let n = 4; n < 25; n += 5) W(white, w0, w1, floor(n) + 2.3, n < 24 ? floor(n + 1) + 0.06 : top)
        }
      }
      // the balconies: a white slab, red sheet metal on three sides, a pale rail
      const ring = (d: number, b = bay): P2[] => [[cx + b, cy], [cx + b, cy + 0.62 + d], [cx + 0.62 + d, cy + b], [cx, cy + b]]
      const o = ring(0), e = ring(0.05, bay + 0.05), inn = ring(-0.06, bay - 0.07), c: P2 = [cx, cy]
      for (let n = 0; n < 25; n++) {
        const f = floor(n), h = f + 1.05
        if (!detail) { // one sloping front, cut to a wedge
          const t: P2[] = [c, [cx + 3.25, cy], [cx, cy + 3.25]]
          wall(red, t[1], t[2], f - 0.15, h); flat(white, t, h); flat(white, t, f - 0.15, false)
          continue
        }
        for (let k = 0; k < 3; k++) {
          wall(white, e[k], e[k + 1], f - 0.3, f)
          wall(red, o[k], o[k + 1], f, h); wall(red, inn[k + 1], inn[k], f, h)
          white.quad(P(...o[k], h), P(...o[k + 1], h), P(...inn[k + 1], h), P(...inn[k], h))
        }
        const sl: P2[] = [[cx - DN, cy - DN], [cx + bay + 0.05, cy - DN], e[1], e[2], [cx - DN, cy + bay + 0.05]]
        flat(white, sl, f - 0.3, false); flat(white, sl, f)
      }
      // louvres behind the glazed foot's cap
      const l0: P2 = [cx + 2.8, cy], l1: P2 = [cx, cy + 2.8]
      if (!detail) wall(white, l0, l1, BASE, floor(0) - 0.3)
      else {
        wall(white, l0, l1, BASE - 0.05, floor(0) - 0.3)
        const u = 0.07 / Math.SQRT2
        for (let z = BASE + 0.15; z < floor(0) - 0.45; z += 0.34) {
          const p0: P2 = [l0[0] + u, l0[1] + u], p1: P2 = [l1[0] + u, l1[1] + u]
          wall(pale, p0, p1, z, z + 0.15); flat(pale, [l0, p0, p1, l1], z + 0.15)
        }
      }
      // the glazed foot: a bay on the balcony's plan, three storeys of glass between dark bands
      const g = ring(0.02, bay), k2 = ring(0.14, bay + 0.1), gl = ring(-0.09, bay - 0.1)
      for (let k = 0; k < 3; k++) {
        wall(pale, k2[k], k2[k + 1], 11.37, BASE)
        for (const [z0, z1] of [[0, LIFT + 0.35], [4.0, low], [8.36, 9.38]]) wall(pale, g[k], g[k + 1], z0, z1)
        for (const [z0, z1] of [[LIFT + 0.35, 4.0], [low, 8.36], [9.38, 11.37]]) {
          if (!detail) { wall(win, g[k], g[k + 1], z0, z1); continue }
          wall(win, gl[k], gl[k + 1], z0, z1)
          pale.quad(P(...g[k], z0), P(...g[k + 1], z0), P(...gl[k + 1], z0), P(...gl[k], z0))
          pale.quad(P(...gl[k], z1), P(...gl[k + 1], z1), P(...g[k + 1], z1), P(...g[k], z1))
          const l = Math.hypot(g[k + 1][0] - g[k][0], g[k + 1][1] - g[k][1]), H = 0.06 / l
          for (const t of k === 1 ? [H, 0.42, 0.58, 1 - H] : [k === 0 ? 1 - H : H]) {
            const m = (r: P2[], v: number) => mix(r[k], r[k + 1], v)
            wall(pale, m(g, t - H), m(g, t + H), z0, z1); wall(pale, m(gl, t - H), m(g, t - H), z0, z1); wall(pale, m(g, t + H), m(gl, t + H), z0, z1)
          }
        }
        if (detail && k === 1) { // the transom of the tall first floor
          wall(pale, mix(g[1], g[2], 0.02), mix(g[1], g[2], 0.98), 7.3, 7.42)
          pale.quad(P(...g[1], 7.42), P(...g[2], 7.42), P(...gl[2], 7.42), P(...gl[1], 7.42)); pale.quad(P(...gl[1], 7.3), P(...gl[2], 7.3), P(...g[2], 7.3), P(...g[1], 7.3))
        }
      }
      flat(pale, [c, ...k2], BASE); flat(pale, [c, ...k2], 11.37, false)
      if (detail && i === 1 && (q === 3 || q === 2)) { // shop doors to the south-east (w13) and south-west (assumed)
        const d0 = mix(g[1], g[2], 0.13), d1 = mix(g[1], g[2], 0.42), u = 0.07 / Math.SQRT2
        const f0: P2 = [d0[0] + u, d0[1] + u], f1: P2 = [d1[0] + u, d1[1] + u], z1 = LIFT + 2.5
        wall(pale, f0, f1, 0, z1); wall(pale, d0, f0, 0, z1); wall(pale, f1, d1, 0, z1); flat(pale, [d0, f0, f1, d1], z1)
        const v = 0.07 / Math.SQRT2, a0 = mix(f0, f1, 0.12), a1 = mix(f0, f1, 0.88), b0: P2 = [a0[0] + v, a0[1] + v], b1: P2 = [a1[0] + v, a1[1] + v]
        wall(win, b0, b1, LIFT + 0.1, z1 - 0.12); wall(win, a0, b0, LIFT + 0.1, z1 - 0.12); wall(win, b1, a1, LIFT + 0.1, z1 - 0.12); flat(win, [a0, b0, b1, a1], z1 - 0.12)
      }
    })

    // ---- the arm above the notches: its sides, the end window over the top balcony, and the roof
    for (const s of [-1, 1]) {
      const f = (x0: number, x1: number, z0: number, z1: number) => (s > 0 ? wall(white, [x1, A], [x0, A], z0, z1) : wall(white, [x0, -A], [x1, -A], z0, z1))
      f(S1, S2, FIN - 0.6, ARM)
      void f
    }
    const lipX = R - 0.4, rf = ARM - 0.8, bx = X - 0.4
    // coping
    const cope = (r: P2[]) => flat(pale, r, ARM)
    cope([[S1, -A], [R, -A], [lipX, -A + 0.4], [S1, -A + 0.4]]); cope([[S1, A - 0.4], [lipX, A - 0.4], [R, A], [S1, A]])
    cope([[lipX, -A + 0.4], [R, -A], [R, -REC], [lipX, -REC - 0.4]]); cope([[lipX, REC + 0.4], [R, REC], [R, A], [lipX, A - 0.4]])
    cope([[bx, -REC - 0.4], [lipX, -REC - 0.4], [R, -REC], [X, -REC]]); cope([[bx, REC + 0.4], [X, REC], [R, REC], [lipX, REC + 0.4]])
    cope([[bx, -REC - 0.4], [X, -REC], [X, REC], [bx, REC + 0.4]])
    wall(white, [X, -REC], [X, REC], recTop, ARM)
    const inner: P2[] = [[S1, A - 0.4], [lipX, A - 0.4], [lipX, REC + 0.4], [bx, REC + 0.4], [bx, -REC - 0.4], [lipX, -REC - 0.4], [lipX, -A + 0.4], [S1, -A + 0.4]]
    for (let k = 0; k + 1 < inner.length; k++) wall(white, inner[k], inner[k + 1], rf, ARM)
    rect(pale, S1, bx, -A + 0.4, A - 0.4, rf); rect(pale, bx, lipX, -A + 0.4, -REC - 0.4, rf); rect(pale, bx, lipX, REC + 0.4, A - 0.4, rf)

    // the two lower roofs in the corner, sunk behind their parapets
    for (const [x0, y0] of [[S1, A], [A, S1]]) {
      const x1 = x0 + 3.65, y1 = y0 + 3.65, w = 0.4, z = FIN - 0.6
      const O: P2[] = [[x0, y0], [x1, y0], [x1, y1], [x0, y1]], I: P2[] = [[x0 + w, y0 + w], [x1 - w, y0 + w], [x1 - w, y1 - w], [x0 + w, y1 - w]]
      for (let k = 0; k < 4; k++) { const m = (k + 1) % 4; flat(pale, [O[k], O[m], I[m], I[k]], FIN); wall(white, I[m], I[k], z, FIN) }
      flat(pale, I, z)
    }

    // ---- the core: tiled walls, a band of louvres under the parapet
    const bands: [number, number][] = [[-S1, -A], [-A, A], [A, S1]]
    bands.forEach(([y0, y1], i) => wall(white, [S1, y0], [S1, y1], i === 1 ? rf : FIN - 0.6, 94.3))
    wall(white, [S1, -S1], [S1, S1], 95.35, CORE)
    if (!detail) wall(pale, [S1, -S1], [S1, S1], 94.3, 95.35)
    else {
      const x = S1 - 0.12
      wall(pale, [x, -x], [x, x], 94.3, 95.35)
      flat(white, [[x, -x], [S1, -S1], [S1, S1], [x, x]], 94.3); flat(white, [[x, -x], [S1, -S1], [S1, S1], [x, x]], 95.35, false)
      for (let k = 0; k < 4; k++) { const z = 94.42 + k * 0.24, s = S1 - 0.03; wall(white, [s, -s], [s, s], z, z + 0.12); flat(white, [[x, -x], [s, -s], [s, s], [x, x]], z + 0.12); flat(white, [[x, -x], [s, -s], [s, s], [x, x]], z, false) }
    }
    const w = 0.4, i0 = S1 - w
    flat(pale, [[i0, -i0], [S1, -S1], [S1, S1], [i0, i0]], CORE); wall(white, [i0, i0], [i0, -i0], 95.1, CORE)
    flat(pale, [[0, 0], [i0, -i0], [i0, i0]], 95.1)

    // ---- on the roofs: the cradle rails with their white lamp boxes, the aerials
    for (const y of [-3.5, 3.5]) {
      if (detail) { box(white, S1 + 0.5, R + 0.5, y - 0.16, y + 0.16, 90.35, 90.65); for (const x of [S1 + 1.2, R - 0.2]) box(white, x - 0.12, x + 0.12, y - 0.12, y + 0.12, x > lipX ? ARM - 0.02 : rf, 90.4, false) }
      box(white, R - 0.35, R + 0.75, y - 0.85, y + 0.85, detail ? 90.6 : ARM - 0.02, 91.15)
      if (detail) box(pale, R - 0.05, R + 0.35, y - 0.25, y + 0.25, 91.13, 91.45, false)
    }
    if (detail) {
      const mast = (x: number, y: number, h: number, arms: number) => {
        box(pale, x - 0.09, x + 0.09, y - 0.09, y + 0.09, 95.1, h, false)
        for (let k = 0; k < arms; k++) { const z = h - 0.5 - k * 0.8; box(pale, x - 0.05, x + 0.05, y - 0.6, y + 0.6, z, z + 0.1); for (const s of [-0.6, 0.6]) box(pale, x - 0.05, x + 0.05, y + s - 0.05, y + s + 0.05, z - 0.3, z + 0.6) }
      }
      mast(8.0, -7.9 + q * 0.6, 98.6 + (q % 2) * 0.5, 0); mast(7.9, 3.4 - q, 98.2 + q * 0.3, 2); mast(7.9, -2.6 - q * 0.5, 97.6, 1)
      for (const [dy, z, r] of [[0.75, 97.4, 0.6], [-0.7, 98.0, 0.5]]) drum(white, P(8.0 + 0.1, -7.9 + q * 0.6 + dy, z), sub(P(1, 0, 0), P(0, 0, 0)), r, 0.4)
      drum(white, P(8.0, -2.6 - q * 0.5, 96.9), sub(P(1, 0, 0), P(0, 0, 0)), 0.35, 0.3)
    }
  }

  // ---- end windows of the arms: small, above the top balcony, drawn as recessed frames in front of the wall
  for (let q = 0; q < 4; q++) for (const s of [-1, 1]) {
    const { box, wall } = tools(q), x0 = 13.45, x1 = 15.25, z0 = 86.95, z1 = 88.45
    const y = s * A
    if (!detail) { const d = 0.07; if (s > 0) wall(win, [x1, y + d], [x0, y + d], z0, z1); else wall(win, [x0, y - d], [x1, y - d], z0, z1); continue }
    const lo = Math.min(y - s * 0.02, y + s * 0.08), hi = Math.max(y - s * 0.02, y + s * 0.08)
    for (const [a0, a1, c0, c1] of [[x0 - 0.09, x0, z0 - 0.09, z1 + 0.09], [x1, x1 + 0.09, z0 - 0.09, z1 + 0.09], [x0, x1, z0 - 0.09, z0], [x0, x1, z1, z1 + 0.09]]) box(pale, a0, a1, Math.min(lo, hi), Math.max(lo, hi) + 0, c0, c1)
    const d = s * 0.001
    void d
    for (const [u0, u1] of [[x0, x0 + 0.55], [x0 + 0.63, x1 - 0.63], [x1 - 0.55, x1]]) box(win, u0, u1, Math.min(y - s * 0.02, y + s * 0.065), Math.max(y - s * 0.02, y + s * 0.065), z0, z1)
  }

  // ---- the stand of the sign: a post, four raking legs and a turntable
  const topZ = RING_Z - RING_D / 2
  const v = (x: number, y: number, z: number) => put(0, x, y, z)
  tube(white, v(0, 0, 95.1), v(0, 0, topZ - 0.75), 0.2, detail ? 10 : 4)
  for (let k = 0; k < 4; k++) { const a = Math.PI / 4 + (k * Math.PI) / 2, c = Math.cos(a), s = Math.sin(a); tube(white, v(4.4 * c, 4.4 * s, 95.1), v(0.45 * c, 0.45 * s, topZ - 0.55), 0.18, 4) }
  tube(white, v(0, 0, topZ - 0.8), v(0, 0, topZ - 0.22), 0.5, detail ? 12 : 6)
  tube(white, v(0, 0, topZ - 0.24), v(0, 0, topZ - 0.06), 0.75, detail ? 16 : 8)

  // ---- the sign itself: its own node, turning about the post
  const yellow = new Part(), blue = new Part(), iron = new Part(), N = detail ? 48 : 18
  // u to the right, w up from the ring's centre, d towards the reader; both faces are alike
  const at = (u: number, w: number, d: number): V3 => { const c = Math.cos(FACE), s = Math.sin(FACE); return [-s * u + c * d, c * u + s * d, w + RING_D / 2] }
  const ro = RING_D / 2, ri = ro - 0.42, half = 0.36
  const pt = (r: number, i: number, d: number) => at(r * Math.cos((i / N) * 2 * Math.PI), r * Math.sin((i / N) * 2 * Math.PI), d)
  for (let i = 0; i < N; i++) {
    yellow.quad(pt(ro, i, half), pt(ro, i, -half), pt(ro, i + 1, -half), pt(ro, i + 1, half))
    yellow.quad(pt(ri, i, -half), pt(ri, i, half), pt(ri, i + 1, half), pt(ri, i + 1, -half))
    for (const s of [1, -1]) {
      const f = (r0: number, r1: number, d0: number, d1 = d0) => { const [a, b, c, d] = [pt(r0, i, s * d0), pt(r1, i, s * d1), pt(r1, i + 1, s * d1), pt(r0, i + 1, s * d0)]; if (s > 0) yellow.quad(a, b, c, d); else yellow.quad(d, c, b, a) }
      if (!detail) { f(ri, ro, half); continue }
      f(ri, ri + 0.1, half); f(ri + 0.1, ri + 0.21, half, half + 0.07); f(ri + 0.21, ri + 0.32, half + 0.07, half); f(ri + 0.32, ro, half) // the tubes' ridge
    }
  }
  const T = detail ? 0.27 : 0.25
  for (const m of [M_UP, M_LOW]) {
    const poly = m.map(([x, y]) => [x * 0.005595, (846 - y) * 0.005595] as P2), r = [...poly, ...[...poly].reverse().filter(([x]) => Math.abs(x) > 1e-9).map(([x, y]) => [-x, y] as P2)]
    const c = ccw(r)
    for (const [a, b, e] of ears(c)) { blue.tri(at(...a, T), at(...b, T), at(...e, T)); blue.tri(at(...e, -T), at(...b, -T), at(...a, -T)) }
    c.forEach((a, i) => { const b = c[(i + 1) % c.length]; blue.quad(at(...a, -T), at(...b, -T), at(...b, T), at(...a, T)) })
  }
  const bar = (u0: number, w0: number, u1: number, w1: number, d: number, h: number) => { // a flat bar in the sign's plane
    const l = Math.hypot(u1 - u0, w1 - w0), nx = (-(w1 - w0) / l) * h, ny = ((u1 - u0) / l) * h
    const q: P2[] = [[u0 - nx, w0 - ny], [u1 - nx, w1 - ny], [u1 + nx, w1 + ny], [u0 + nx, w0 + ny]]
    iron.quad(at(...q[0], d), at(...q[1], d), at(...q[2], d), at(...q[3], d)); iron.quad(at(...q[3], -d), at(...q[2], -d), at(...q[1], -d), at(...q[0], -d))
    q.forEach((a, i) => { const b = q[(i + 1) % 4]; iron.quad(at(...a, -d), at(...b, -d), at(...b, d), at(...a, d)) })
  }
  const px = (x: number, y: number): [number, number] => [x * 0.005595, (846 - y) * 0.005595]
  bar(...px(-262, 688), ...px(262, 688), 0.14, 0.1); bar(...px(-335, 980), ...px(335, 980), 0.14, 0.1)
  for (const s of [-1, 1]) { bar(...px(s * 191, 215), ...px(s * 191, 105), 0.12, 0.09); bar(...px(s * 358, 1395), ...px(s * 378, 1502), 0.16, 0.22) }

  const metal = finish('metal-pale-blue', 0x808f99, 0.6), nodeWhite = metal
  const parts = [
    { part: white, material: finish('stone-white-tile', 0xecebe6) },
    { part: pale, material: metal },
    { part: red, material: finish('metal-red', 0xb0303a, 0.6) },
    { part: win, material: PALETTE.window },
  ]
  const nodes: NodeSpec[] = [{ name: 'sign', translation: [0, 0, topZ], parts: [
    { part: yellow, material: finish('neon-yellow', 0xe0a02c) },
    { part: blue, material: finish('neon-mm-blue', 0x27348f) },
    { part: iron, material: nodeWhite },
  ] }]
  const times = Array.from({ length: KEYS + 1 }, (_, i) => (i / KEYS) * LOOP)
  const values: Quat[] = times.map((_, i) => axisAngle([0, 0, 1], (i / KEYS) * 2 * Math.PI))
  return { parts, options: { nodes, animation: { name: 'sign-turn', times, channels: [{ node: 0, path: 'rotation', values }] } } }
}

// ---- motion: one turn a minute. The real speed is not published; this one is chosen to read on a map.
const LOOP = 60, KEYS = 24
/** Where the sign faces at rest: south-west, to the old town and as in w3 and w7. */
const FACE = (225 * Math.PI) / 180

/** Right halves of the two letters M, traced from w4 (its pixels ×4 from the ring's axis, y down) and averaged over left and right. */
const M_UP: P2[] = [[0, 635], [190, 165], [445, 1050], [353, 1050], [172, 462], [0, 928]]
const M_LOW: P2[] = [[0, 1012], [168, 577], [410, 1410], [316, 1410], [157, 897], [0, 1322]]

const sub = (a: V3, b: V3): V3 => [a[0] - b[0], a[1] - b[1], a[2] - b[2]]
const area = (r: P2[]) => r.reduce((s, a, i) => { const b = r[(i + 1) % r.length]; return s + a[0] * b[1] - b[0] * a[1] }, 0) / 2
const ccw = (r: P2[]): P2[] => (area(r) > 0 ? r : [...r].reverse())
/** Triangles of a simple counter-clockwise polygon, by cutting ears. */
function ears(ring: P2[]): [P2, P2, P2][] {
  const q = [...ring], out: [P2, P2, P2][] = []
  const x = (a: P2, b: P2, c: P2) => (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0])
  while (q.length > 3) {
    let done = false
    for (let i = 0; i < q.length && !done; i++) {
      const a = q[(i + q.length - 1) % q.length], b = q[i], c = q[(i + 1) % q.length]
      if (x(a, b, c) <= 1e-9) continue
      if (q.some((p) => p !== a && p !== b && p !== c && x(a, b, p) >= -1e-9 && x(b, c, p) >= -1e-9 && x(c, a, p) >= -1e-9)) continue
      out.push([a, b, c]); q.splice(i, 1); done = true
    }
    if (!done) throw new Error('polygon is not simple')
  }
  out.push([q[0], q[1], q[2]])
  return out
}
/** A closed prism of n sides from a to b. */
function tube(p: Part, a: V3, b: V3, r: number, n: number) {
  const d = sub(b, a), l = Math.hypot(...d), f = d.map((x) => x / l) as V3
  const s: V3 = Math.hypot(f[0], f[1]) < 1e-6 ? [1, 0, 0] : [f[1] / Math.hypot(f[0], f[1]), -f[0] / Math.hypot(f[0], f[1]), 0]
  const u: V3 = [s[1] * f[2] - s[2] * f[1], s[2] * f[0] - s[0] * f[2], s[0] * f[1] - s[1] * f[0]] // s × f
  const q = (o: V3, i: number): V3 => { const t = ((i + 0.5) / n) * 2 * Math.PI, c = Math.cos(t) * r, e = Math.sin(t) * r; return [o[0] + s[0] * c - u[0] * e, o[1] + s[1] * c - u[1] * e, o[2] + s[2] * c - u[2] * e] }
  for (let i = 0; i < n; i++) p.quad(q(a, i), q(a, i + 1), q(b, i + 1), q(b, i))
  for (let i = 1; i + 1 < n; i++) { p.tri(q(b, 0), q(b, i), q(b, i + 1)); p.tri(q(a, 0), q(a, i + 1), q(a, i)) }
}
const drum = (p: Part, at: V3, dir: V3, r: number, h: number) => tube(p, at, [at[0] + dir[0] * h, at[1] + dir[1] * h, at[2] + dir[2] * h], r, 10)

if (import.meta.main) {
  mkdirSync('models', { recursive: true })
  for (const [detail, maxTris, maxBytes] of [[false, 5000, 243e3], [true, 38000, 1.43e6]] as [boolean, number, number][]) {
    const { parts, options } = build(detail), all = [...parts, ...options.nodes!.flatMap((n) => n.parts)], tris = () => all.reduce((s, p) => s + p.part.triangles, 0)
    const extras = { license: 'CC0-1.0' }
    const added = process.env.DRAFT ? 0 : closeUp(parts, roomFor(tris(), maxTris, writeGlb(ID, parts, extras, options).length, maxBytes))
    const glb = writeGlb(ID, parts, extras, options)
    writeFileSync(`models/${ID}${detail ? '.detail' : ''}.glb`, glb)
    console.log(detail ? 'detail' : 'low', tris(), 'triangles,', added, 'closing,', glb.length, 'bytes')
  }
}
