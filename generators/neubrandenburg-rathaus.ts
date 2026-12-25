/**
 * Rathaus Neubrandenburg (Neues Rathaus), Friedrich-Engels-Ring 53,
 * Neubrandenburg, Germany: built in GDR times for the district council
 * (Rat des Bezirkes). A white tiled slab 116 m long and eight storeys high with
 * 32 bays of strip windows, navy panels between them, ochre panels in the two
 * lower storeys, brick end walls, two roof houses joined by a white louvred
 * frame, and a deep canopy with the word RATHAUS and the town's arms.
 *
 *   bun generators/neubrandenburg-rathaus.ts
 *
 * Frame: x east, y north, z up, metres; bearing 0. The numbers below are
 * metres from 13.26794, 53.55710 and are moved to the anchor 13.26786,
 * 53.557055 (centroid of OSM way 30067004) when written. z = 0 is the lowest
 * ground under the outline, in the yard behind; the square in front lies at
 * 1.95, and ZB = 3.05 is the bottom of the glazing above the tiled plinth.
 *
 * One building: way 30067004, i.e. the slab, the single-storey annex at its
 * north-east, the hall and kitchen block behind it with its two links, and the
 * six-storey wing at the south-east with its bridge; and way 803899523, the
 * low range built against that wing. Way 798873767 is a joint between two
 * school gyms 85 m to the east and has nothing to do with it.
 *
 * Sources
 * - OpenStreetMap (ODbL): position, outline, bearing.
 * - (c) GeoBasis-DE/M-V, DOM1/DGM 1 m surface and ground model and 20 cm
 *   orthophoto DOP (geodaten-mv.de WCS/WMS): all heights and roofs, the depth of
 *   the slab, the roof houses, everything behind the slab, roof plant.
 * - Wikimedia Commons, all evidence:
 *   "Neubrandenburg-rathaus.jpg", Mboesch, CC BY-SA 4.0, 2016 (newest:
 *     canopy, lettering, arms, stairs and rails, lift)
 *   "Nigen Bramborg - Raathuus.jpg", flamenc, CC BY-SA 3.0, 2014 (whole front:
 *     bay count, colours, brick at both ends)
 *   "Rathaus Neubrandenburg.jpg", Thomas Kohler, CC BY-SA 2.0, 2009
 *     (every division of the front, clock frame, plinth)
 *   "Neubrandenburg ~070531-13.jpg", Grzegorz W. Tezycki, CC BY-SA 4.0, 2007
 *   "Rat des Bezirkes mit Fahnen,Neubrandenburg DDR Jan 1990 (3219774767).jpg",
 *     Felix O, CC BY-SA 2.0, 1990 (south end; west and south sides of the wing)
 *   "Neubrandenburg Katharinenstrasse 1 03.JPG", LasseG, CC0, 2013 (behind the
 *     gym: a piece of the slab's rear and of the block's east side)
 *   "Neubrandenburg Friedrich-Engels-Ring 54.JPG", LasseG, CC0, 2013 (louvres)
 *
 * Measured: the bay rhythm (10 + 3 + 3 + 3 + 13 bays of 3.6 m, window
 * divisions, joints with a double navy panel after bay 10 and bay 19), storeys of
 * 2.82 m, canopy, piers, lift and ribs, by solving the cameras of the 2009 and
 * 2016 photos (1.2 and 1.8 px rms) and checking them against the DOM (canopy top
 * 5.5 m over the square in both). Survey data drawn 0.55 m west, 0.75 m south.
 * OSM differs from the survey, which was followed: the slab is 13.2 m deep, not
 * 12.1; the annex 2.2 m narrower; the block behind reaches 2.4 m further north and
 * is joined by a second link there.
 * Estimated: colours, reveals, stair treads, the rear block's window divisions
 * (a small, half hidden piece in one photo), the arms (simplified).
 * Weak: the slab's rear is drawn with strip windows without navy panels on
 * every storey; the photo shows a piece of one strip. That the roof houses run down
 * to the ground as stair towers is read from the DOM. The wing is drawn as in 1990,
 * its roof has been renewed since. The north end is taken to match the south end:
 * its brick edge (2014) and the notch in its coping (DOP) are all that is seen.
 * The plinth is grey-brown tile in 2009 and 2016 and shares the dark grey (six materials). The red of the end walls comes from the thin
 * edges seen in 2014; the wing's colours are guesses, it is known only in black and white.
 * The low model keeps one window strip a storey, broken by the navy panels: the
 * white and dark bands are what the building is known by.
 * Not shown by any photo, so left plain: north and east sides of the wing, the
 * links, the annex, the low range, the hall and the block's north and south sides.
 * Left out: flagpoles, notice boards, bicycle stands, containers and steps in
 * the yard, roof lights, lightning rods. Not known: whether the sign is lit.
 */
import { writeFileSync } from 'node:fs'
import { closeBacks } from './close-backs'
import { Pen, strokes } from './lettering'
import { Part, writeGlb, type V3 } from './mesh'
import { finish, PALETTE } from './palette'

const DX = 5.3, DY = 5.01
const ZB = 3.05, TOP = 27.2, B = 3.6
/** The slab: west and east face, south and north end, and the entrance axis. */
const XW = -29.1, XE = -15.9, YS = -58.2, YN = 58.2, Y0 = 5.4
/** Heads and sills of the six upper window strips, above ZB. */
const UPPER = [0, 1, 2, 3, 4, 5].map((i) => [6.6 + 2.82 * i, 8.25 + 2.82 * i] as const)

/** A wall plane: u along it (left to right from outside), z up, w outward. */
type Wall = (u: number, z: number, w: number) => V3
/** What stands on the line between two bays. */
type Line = 'navy' | 'joint' | 'rib' | 'end' | 'plain'

function build(detail: boolean) {
  const tile = new Part(), win = new Part(), navy = new Part(), ochre = new Part(), brick = new Part(), grey = new Part()
  const D = 0.14 // depth of the window strips

  // ------------------------------------------------------------- helpers
  const q = (p: Part, f: Wall, u0: number, u1: number, z0: number, z1: number, w = 0) => {
    if (u1 - u0 > 1e-4 && z1 - z0 > 1e-4) p.quad(f(u0, z0, w), f(u1, z0, w), f(u1, z1, w), f(u0, z1, w))
  }
  /** The four sides of a hole (deep < 0 at w1) or of a raised piece, from w0 to w1. */
  const reveal = (p: Part, f: Wall, u0: number, u1: number, z0: number, z1: number, w0 = 0, w1 = -D, bottom = true) => {
    if (bottom) p.quad(f(u0, z0, w0), f(u1, z0, w0), f(u1, z0, w1), f(u0, z0, w1))
    p.quad(f(u1, z1, w0), f(u0, z1, w0), f(u0, z1, w1), f(u1, z1, w1))
    p.quad(f(u0, z1, w0), f(u0, z0, w0), f(u0, z0, w1), f(u0, z1, w1))
    p.quad(f(u1, z0, w0), f(u1, z1, w0), f(u1, z1, w1), f(u1, z0, w1))
  }
  /** A raised piece: front and sides; `ends` false leaves out top and bottom. */
  const bar = (p: Part, f: Wall, u0: number, u1: number, z0: number, z1: number, w1: number, w0 = 0, ends = true) => {
    q(p, f, u0, u1, z0, z1, w1)
    p.quad(f(u0, z0, w0), f(u0, z0, w1), f(u0, z1, w1), f(u0, z1, w0))
    p.quad(f(u1, z0, w1), f(u1, z0, w0), f(u1, z1, w0), f(u1, z1, w1))
    if (!ends) return
    p.quad(f(u0, z0, w0), f(u1, z0, w0), f(u1, z0, w1), f(u0, z0, w1))
    p.quad(f(u0, z1, w1), f(u1, z1, w1), f(u1, z1, w0), f(u0, z1, w0))
  }
  const box = (p: Part, x0: number, x1: number, y0: number, y1: number, z0: number, z1: number, bottom = false, top: Part | null = p) => {
    const r = (z: number): V3[] => [[x0, y0, z], [x1, y0, z], [x1, y1, z], [x0, y1, z]]
    p.loft([r(z0), r(z1)])
    if (top) top.cap(r(z1), true)
    if (bottom) p.cap(r(z0), false)
  }
  /** Coping round a flat roof: a rim proud of the walls, the roof sunk inside it. */
  const coping = (p: Part, roof: Part, x0: number, x1: number, y0: number, y1: number, z: number, o: number, h: number, rim: number, sink: number) => {
    const r = (g: number, t: number): V3[] => [[x0 - g, y0 - g, t], [x1 + g, y0 - g, t], [x1 + g, y1 + g, t], [x0 - g, y1 + g, t]]
    p.loft([r(0, z - h), r(o, z - h), r(o, z), r(-rim, z), r(-rim, z - sink)])
    roof.cap(r(-rim, z - sink), true)
  }
  /** A thin square rod between two points. */
  const rod = (p: Part, a: V3, b: V3, r: number) => {
    const d = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], l = Math.hypot(...d), t = d.map((v) => v / l)
    const s = Math.abs(t[2]) > 0.9 ? [1, 0, 0] : [0, 0, 1]
    const n = [t[1] * s[2] - t[2] * s[1], t[2] * s[0] - t[0] * s[2], t[0] * s[1] - t[1] * s[0]], m0 = Math.hypot(...n), e = n.map((v) => v / m0)
    const g = [t[1] * e[2] - t[2] * e[1], t[2] * e[0] - t[0] * e[2], t[0] * e[1] - t[1] * e[0]]
    const at = (c: V3): V3[] => [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([i, j]) => [0, 1, 2].map((k) => c[k] + r * (i * e[k] + j * g[k])) as V3)
    p.loft([at(a), at(b)])
    p.cap(at(b), true)
    p.cap(at(a), false)
  }

  const F: Wall = (u, z, w) => [XW - w, Y0 - u, z] // front, u to the south
  const R: Wall = (u, z, w) => [XE + w, Y0 + u, z] // rear, u to the north
  const S = (y: number): Wall => (u, z, w) => [u, y - w, z]
  const N = (y: number): Wall => (u, z, w) => [-u, y + w, z]
  const W = (x: number): Wall => (u, z, w) => [x - w, -u, z]
  const E = (x: number): Wall => (u, z, w) => [x + w, u, z]

  /**
   * A strip of windows sunk D into the wall between u0 and u1: each bay has a
   * pane, a narrow one and a pane; what stands between the bays is `line`.
   */
  const strip = (f: Wall, u0: number, u1: number, z0: number, z1: number, i0: number, i1: number, line: (i: number) => Line) => {
    reveal(tile, f, u0, u1, z0, z1)
    const at = (i: number) => (i - 0.5) * B
    /** Frame between two panes. */
    const frame = (a: number, b: number) => (detail ? bar(tile, f, a, b, z0, z1, -0.05, -D, false) : q(tile, f, a, b, z0, z1, -D))
    const pane = (p: Part, a: number, b: number) => q(p, f, a, b, z0, z1, -D)
    for (let i = i0; i <= i1; i++) {
      const c = at(i), k = i === i0 || i === i1 ? 'end' : line(i)
      const l = i === i0 ? u0 : c - 0.37, r = i === i1 ? u1 : c + 0.37
      if (k === 'navy') { frame(l, c - 0.21); pane(navy, c - 0.21, c + 0.21); frame(c + 0.21, r) }
      else if (k === 'joint') {
        frame(l - 0.03, c - 0.27); pane(navy, c - 0.27, c - 0.06); frame(c - 0.06, c + 0.06); pane(navy, c + 0.06, c + 0.27); frame(c + 0.27, r + 0.03)
      } else frame(l, r)
      if (i === i1) break
      const g = line(i) === 'joint' && i !== i0 ? 0.03 : 0, h = line(i + 1) === 'joint' && i + 1 !== i1 ? 0.03 : 0
      const a = c + 0.37 + g, b = c + B - 0.37 - h
      if (detail) { pane(win, a, c + 1.44); frame(c + 1.44, c + 1.56); pane(win, c + 1.56, c + 2.04); frame(c + 2.04, c + 2.16); pane(win, c + 2.16, b) }
      else pane(win, a, b)
    }
    if (detail) bar(tile, f, u0, u1, z0 - 0.1, z0 - 0.02, 0.07) // sill
  }

  // ------------------------------------------------- the slab, front (bays run from line -14 to 18)
  const U0 = Y0 - YN, U1 = Y0 - YS, EB = 0.35 // brick returns at both ends
  const line = (i: number): Line => (i === -4 || i === 5 ? 'joint' : i >= -1 && i <= 2 ? 'rib' : 'navy')
  let z = ZB + 5.43
  for (const [s, h] of UPPER) {
    q(tile, F, U0 + EB, U1 - EB, z, ZB + s)
    strip(F, U0 + EB, U1 - EB, ZB + s, ZB + h, -14, 18, line)
    z = ZB + h
  }
  q(tile, F, U0 + EB, U1 - EB, z, TOP)
  for (const i of [-1, 0, 1, 2]) bar(grey, F, (i - 0.5) * B - 0.09, (i - 0.5) * B + 0.09, ZB + 6.3, ZB + 22.55, 0.34)
  if (detail) for (let i = -28; i < 36; i++) bar(grey, F, i * 1.8 - 0.16, i * 1.8 + 0.16, ZB + 23.3, ZB + 23.4, 0.07)

  // two lower storeys: a frame of white bars with ochre panels under the windows
  const EN = 5.45 // half width of the entrance
  /** The sides of the plinth, sunk like the glazing above it. */
  const ends = (u0: number, u1: number) => {
    grey.quad(F(u0, ZB, 0), F(u0, 0, 0), F(u0, 0, -D), F(u0, ZB, -D))
    grey.quad(F(u1, 0, 0), F(u1, ZB, 0), F(u1, ZB, -D), F(u1, 0, -D))
  }
  const lower = (u0: number, u1: number, i0: number, i1: number) => {
    reveal(tile, F, u0, u1, ZB, ZB + 5.43, 0, -D, false)
    ends(u0, u1)
    q(grey, F, u0, u1, 0, ZB, -D)
    const rows: [Part, number, number][] = [[ochre, 0, 1.2], [win, 1.2, 2.6], [ochre, 2.6, 3.9], [win, 3.9, 5.43]]
    const post = (a: number, b: number) => (detail ? bar(tile, F, a, b, ZB, ZB + 5.43, -0.04, -D, false) : q(tile, F, a, b, ZB, ZB + 5.43, -D))
    const col = (p: Part | null, a: number, b: number) => {
      if (p) q(p, F, a, b, ZB, ZB + 5.43, -D)
      else for (const [m, lo, hi] of rows) q(m, F, a, b, ZB + lo, ZB + hi, -D)
    }
    for (let i = i0; i <= i1; i++) {
      const c = (i - 0.5) * B, k = line(i)
      const l = i === i0 ? u0 : c - 0.37, r = i === i1 ? u1 : c + 0.37
      if (i === i0 || i === i1) post(l, r)
      else if (k === 'joint') { // pale panels with two ribs
        if (detail) { col(tile, l, r); bar(tile, F, l, l + 0.12, ZB, ZB + 5.43, -0.04, -D, false); bar(tile, F, c - 0.05, c + 0.05, ZB, ZB + 5.43, -0.04, -D, false); bar(tile, F, r - 0.12, r, ZB, ZB + 5.43, -0.04, -D, false) } else col(tile, l, r)
      } else { post(l, c - 0.21); col(navy, c - 0.21, c + 0.21); post(c + 0.21, r) }
      if (i === i1) break
      if (detail) { col(null, c + 0.37, c + 1.44); post(c + 1.44, c + 1.56); col(null, c + 1.56, c + 2.04); post(c + 2.04, c + 2.16); col(null, c + 2.16, c + 3.23) }
      else col(null, c + 0.37, c + 3.23)
    }
    if (detail) { // transoms, a little prouder than the posts they cross
      for (const [a, b, w] of [[1.14, 1.24, -0.06], [2.55, 2.78, 0.0], [3.86, 3.96, -0.06], [5.28, 5.43, -0.06]]) bar(tile, F, u0, u1, ZB + a, ZB + b, w === 0 ? -0.02 : w, -D)
      bar(tile, F, u0, u1, ZB - 0.08, ZB + 0.06, 0.04, -D)
    } else q(tile, F, u0, u1, ZB + 2.56, ZB + 2.78, -D + 0.07)
  }
  lower(U0 + EB, -EN, -14, -1)
  // the southern part starts behind the lift, with one bay of plain glass
  lower(9 - 0.37, U1 - EB, 3, 18)
  reveal(tile, F, EN + 0.35, 9 - 0.37, ZB, ZB + 5.43, 0, -D, false)
  ends(EN + 0.35, 9 - 0.37)
  q(grey, F, EN + 0.35, 9 - 0.37, 0, ZB, -D)
  q(win, F, EN + 0.35, 9 - 0.37, ZB, ZB + 5.43, -D)
  if (detail) for (const u of [6.7, 7.7]) bar(tile, F, u - 0.06, u + 0.06, ZB, ZB + 5.43, -0.04, -D, false)
  q(tile, F, EN, EN + 0.35, 0, ZB + 5.43)

  // the entrance: three openings between two piers, doors set back
  const FL = ZB + 0.13, HD = ZB + 2.95, DD = 0.9
  q(tile, F, -EN, EN, HD, ZB + 5.43)
  tile.quad(F(EN, HD, 0), F(-EN, HD, 0), F(-EN, HD, -DD), F(EN, HD, -DD))
  tile.quad(F(-EN, HD, 0), F(-EN, FL, 0), F(-EN, FL, -DD), F(-EN, HD, -DD))
  tile.quad(F(EN, FL, 0), F(EN, HD, 0), F(EN, HD, -DD), F(EN, FL, -DD))
  for (const s of [-1, 1]) bar(tile, F, s * 1.82 - 0.31, s * 1.82 + 0.31, FL, HD, 0, -DD, false)
  for (const [a, b] of [[-EN, -2.13], [-1.51, 1.51], [2.13, EN]]) {
    q(win, F, a, b, FL, HD, -DD)
    const c = (a + b) / 2, bw = detail ? 0.05 : 0.08
    for (const u of detail ? [c - 0.95, c, c + 0.95] : [c]) bar(grey, F, u - bw, u + bw, FL, HD, -DD + 0.08, -DD, false)
    bar(grey, F, a, b, FL + 2.15, FL + 2.27, -DD + 0.1, -DD)
    if (detail) bar(grey, F, a, b, FL, FL + 0.12, -DD + 0.1, -DD)
  }

  // landing and steps: seven risers down to the square
  const LD = 3.95, SW = 5.2, RS = (0.13 + 1.1) / 7
  tile.quad(F(-EN, FL, 0), F(EN, FL, 0), F(EN, FL, -DD), F(-EN, FL, -DD))
  q(tile, F, -EN, EN, 0, FL, 0)
  for (let i = 0; i < 7; i++) {
    const w0 = i ? LD + (i - 1) * 0.42 : 0, w1 = LD + i * 0.42, t = FL - i * RS
    tile.quad(F(-SW, t, w1), F(SW, t, w1), F(SW, t, w0), F(-SW, t, w0))
    q(tile, F, -SW, SW, i === 6 ? 1.4 : t - RS, t, w1)
    if (detail) bar(grey, F, -SW + 0.02, SW - 0.02, t - RS + 0.002, t - RS + 0.05, w1 + 0.07, w1) // shadow line at the foot of the riser
    for (const s of [-1, 1]) { // the cheek under this tread, down into the ground
      const a = F(s * SW, 1.4, w0), b = F(s * SW, 1.4, w1), c = F(s * SW, t, w1), d = F(s * SW, t, w0)
      if (s > 0) tile.quad(b, a, d, c); else tile.quad(a, b, c, d)
    }
  }
  if (detail) {
    const foot = LD + 6 * 0.42 + 0.1, drop = 1.05, slope = (w: number) => FL - Math.max(0, w - LD) / (foot - LD) * drop
    for (const u of [-SW + 0.07, -1.82, 1.82, SW - 0.07]) {
      const from = Math.abs(u) > 3 ? 0.05 : LD, P = (w: number, h: number) => F(u, slope(w) + h, w)
      for (const h of [0.98, 0.14]) {
        if (from < LD) rod(grey, P(from, h), P(LD, h), 0.03)
        rod(grey, P(LD, h), P(foot, h), 0.03)
      }
      for (let w = from + 0.05; w <= foot; w += 0.28) {
        const x = F(u, 0, w)
        box(grey, x[0] - 0.02, x[0] + 0.02, x[1] - 0.02, x[1] + 0.02, slope(w) - (w > LD ? 0.12 : 0), slope(w) + 0.98)
      }
    }
  }

  // the canopy on its two posts
  const CW = 5.55, CD = 9.1, C0 = ZB + 2.84, C1 = ZB + 4.45
  const slab = (p: Part, g: number, a: number, b: number) => box(p, XW - CD - g, XW, Y0 - CW - g, Y0 + CW + g, a, b, true)
  slab(grey, 0, C0, C1)
  slab(tile, 0.07, C1 - 0.12, C1 + 0.03)
  for (const [a, b, c, d] of [[XW - CD - 0.06, XW - CD + 0.06, -CW - 0.06, CW + 0.06], [XW - CD + 0.06, XW, -CW - 0.06, -CW + 0.06], [XW - CD + 0.06, XW, CW - 0.06, CW + 0.06]]) box(tile, a, b, Y0 + c, Y0 + d, C0 - 0.05, C0 + 0.05, true)
  for (const s of [-1, 1]) box(grey, XW - 6.2, XW - 5.88, Y0 + s * (CW + 0.23) - 0.15, Y0 + s * (CW + 0.23) + 0.15, 1.4, C1 + 0.1)
  const A: Wall = (u, zz, w) => F(u, zz, CD + w)
  { // RATHAUS, a humanist sans, and the arms beside it
    const pen = new Pen(), n = detail ? 7 : 3
    const l: [string, number][] = [['R', 0], ['A', 1.2], ['T', 2.47], ['H', 3.55], ['A', 4.85], ['U', 6.2], ['S', 7.4]]
    for (const [ch, u] of l) {
      if (ch === 'R') pen.moveTo([u, 0]).lineTo([u, 1]).lineTo([u + 0.25, 1]).cubicTo([u + 0.68, 1], [u + 0.68, 0.48], [u + 0.25, 0.48], n).lineTo([u, 0.48]).moveTo([u + 0.28, 0.48]).lineTo([u + 0.62, 0])
      if (ch === 'A') pen.moveTo([u, 0]).lineTo([u + 0.4, 1]).lineTo([u + 0.8, 0]).moveTo([u + 0.13, 0.3]).lineTo([u + 0.67, 0.3])
      if (ch === 'T') pen.moveTo([u, 1]).lineTo([u + 0.7, 1]).moveTo([u + 0.35, 1]).lineTo([u + 0.35, 0])
      if (ch === 'H') pen.moveTo([u, 0]).lineTo([u, 1]).moveTo([u + 0.68, 0]).lineTo([u + 0.68, 1]).moveTo([u, 0.52]).lineTo([u + 0.68, 0.52])
      if (ch === 'U') pen.moveTo([u, 1]).lineTo([u, 0.35]).cubicTo([u, -0.12], [u + 0.66, -0.12], [u + 0.66, 0.35], n + 1).lineTo([u + 0.66, 1])
      if (ch === 'S') pen.moveTo([u + 0.55, 0.92]).cubicTo([u + 0.2, 1.1], [u - 0.08, 0.72], [u + 0.25, 0.55], n).cubicTo([u + 0.75, 0.32], [u + 0.4, -0.15], [u, 0.08], n)
    }
    strokes(tile, pen.paths, { width: 0.19, depth: 0.09, place: (a, v, w) => A(0.82 + a * 0.42, ZB + 3.26 + v * 0.42, w) })
    const sh: [number, number][] = [[-0.3, 0.68], [-0.3, 0.22], [-0.22, 0.08], [0, 0], [0.22, 0.08], [0.3, 0.22], [0.3, 0.68]], o = 4.92, b = ZB + 3.23
    tile.cap(sh.map(([a, v]) => A(o + a, b + v, 0.09)), true)
    sh.forEach(([a, v], i) => { const [c, e] = sh[(i + 1) % sh.length]; tile.quad(A(o + a, b + v, 0), A(o + c, b + e, 0), A(o + c, b + e, 0.09), A(o + a, b + v, 0.09)) })
    if (detail) { // gate with two towers
      bar(grey, A, o - 0.24, o + 0.24, b + 0.2, b + 0.34, 0.15, 0.09)
      bar(grey, A, o - 0.035, o + 0.035, b + 0.34, b + 0.45, 0.15, 0.09)
      for (const s of [-1, 1]) {
        bar(grey, A, o + s * 0.15 - 0.05, o + s * 0.15 + 0.05, b + 0.34, b + 0.5, 0.15, 0.09)
        grey.tri(A(o + s * 0.15 - 0.06, b + 0.5, 0.15), A(o + s * 0.15 + 0.06, b + 0.5, 0.15), A(o + s * 0.15, b + 0.62, 0.15))
        bar(grey, A, o + s * 0.13 - 0.07, o + s * 0.13 + 0.07, b + 0.1, b + 0.2, 0.15, 0.09)
      }
    }
  }

  // the lift beside it, with its glazed upper part, and the clock in a steel frame
  {
    const u0 = 6.65, u1 = 8.5, d = 3.0, g0 = ZB + 1.55, g1 = ZB + 2.95, t = ZB + 4.43, sides: [Wall, number, number][] = [
      [(u, zz, w) => F(u, zz, d + w), u0, u1], [N(Y0 - u0), -XW, -XW + d], [S(Y0 - u1), XW - d, XW]]
    for (const [f, a, b] of sides) {
      q(grey, f, a, b, 1.4, g0); q(grey, f, a, b, g1, t)
      q(grey, f, a, a + 0.12, g0, g1); q(grey, f, b - 0.12, b, g0, g1)
      reveal(grey, f, a + 0.12, b - 0.12, g0, g1, 0, -0.1)
      q(win, f, a + 0.12, b - 0.12, g0, g1, -0.1)
    }
    grey.cap([F(u0, t, d), F(u1, t, d), F(u1, t, 0), F(u0, t, 0)], true)
    const f = sides[0][0]
    if (detail) {
      bar(grey, f, u0 + 0.35, u1 - 0.45, 1.4, ZB + 1.0, 0.07)
      bar(tile, f, u1 - 0.3, u1 - 0.18, ZB + 0.1, ZB + 0.32, 0.07)
      const e = 1.1 // small glass porch hung from two rods
      box(grey, XW - d - e, XW - d, Y0 - u1 - 0.12, Y0 - u0 + 0.12, ZB + 1.36, ZB + 1.45, true)
      for (const u of [u0 + 0.02, u1 - 0.02]) rod(grey, f((u0 + u1) / 2, ZB + 3.1, 0.02), f(u, ZB + 1.42, e - 0.08), 0.025)
      const a = 6.55, b = 8.4, w0 = 1.2, w1 = 2.9, h = ZB + 6.4
      for (const u of [a, b]) for (const w of [w0, w1]) rod(grey, F(u, t - 0.02, w), F(u, h, w), 0.05)
      for (const [m, k] of [[F(a, h, w0), F(a, h, w1)], [F(b, h, w0), F(b, h, w1)], [F(a, h, w0), F(b, h, w0)], [F(a, h, w1), F(b, h, w1)]]) rod(grey, m, k, 0.055)
      const cu = 7.45, cz = ZB + 5.5, n = 16, C: Wall = (u, zz, w) => F(cu + u, cz + zz, 2.8 + w)
      rod(grey, C(0, 0.3, 0), C(0, 0.9, 0), 0.03)
      const ring = (r: number, w: number, back = false) => Array.from({ length: n }, (_, i) => { const t2 = 2 * Math.PI * i / n * (back ? -1 : 1); return C(r * Math.cos(t2), r * Math.sin(t2), w) })
      const r0 = ring(0.38, -0.08), r1 = ring(0.38, 0.08)
      for (let i = 0; i < n; i++) grey.quad(r0[i], r0[(i + 1) % n], r1[(i + 1) % n], r1[i])
      grey.cap(ring(0.38, 0.08), true)
      const f0 = ring(0.31, 0.08), f1 = ring(0.31, 0.15)
      for (let i = 0; i < n; i++) tile.quad(f0[i], f0[(i + 1) % n], f1[(i + 1) % n], f1[i])
      tile.cap(f1, true)
      tile.cap(ring(0.38, -0.08, true), true)
      for (const [ang, len] of [[1.75, 0.25], [0.4, 0.17]]) {
        const s = Math.sin(ang), c = Math.cos(ang)
        bar(grey, (u, zz, w) => C(u * c + zz * s, -u * s + zz * c, w), -0.03, 0.03, -0.05, len, 0.22, 0.15)
      }
    }
  }

  // --------------------------------------------------- the slab's ends and rear
  for (const f of [S(YS), N(YN)]) {
    // two brick panels with a sunken strip of windows between them
    const s = f(0, 0, 0)[1] < 0 ? 1 : -1, m = s * (XW + XE) / 2, a = m - (XE - XW) / 2, b = m + (XE - XW) / 2, h = 1.2, d = 0.6
    q(brick, f, a, m - h, 0, TOP); q(brick, f, m + h, b, 0, TOP)
    brick.quad(f(m - h, 0, 0), f(m - h, 0, -d), f(m - h, TOP, -d), f(m - h, TOP, 0))
    brick.quad(f(m + h, 0, -d), f(m + h, 0, 0), f(m + h, TOP, 0), f(m + h, TOP, -d))
    let lo = 0
    for (let i = 0; i < 8; i++) { // each storey: a low pane, a pale bar and a tall pane
      const t = ZB + 2.61 + 2.82 * i
      for (const [z0, z1] of detail ? [[t - 2.62, t - 1.72], [t - 1.5, t]] : [[t - 2.62, t]]) {
        q(tile, f, m - h, m + h, lo, z0, -d)
        if (detail) {
          q(win, f, m - h, m + h, z0, z1, -d - 0.1)
          reveal(tile, f, m - h, m + h, z0, z1, -d, -d - 0.1)
          for (const u of [m - h + 0.05, m + h - 0.75, m + h - 0.05]) bar(tile, f, u - 0.05, u + 0.05, z0, z1, -d - 0.02, -d - 0.1, false)
        } else q(win, f, m - h, m + h, z0, z1, -d)
        lo = z1
      }
      if (detail) for (const [k, l] of [[a, m - h], [m + h, b]]) bar(tile, f, k + 0.05, l - 0.05, t + 0.33, t + 0.38, 0.06)
    }
    q(tile, f, m - h, m + h, lo, TOP, -d)
    tile.quad(f(m + h, TOP - 0.02, 0), f(m - h, TOP - 0.02, 0), f(m - h, TOP - 0.02, -d), f(m + h, TOP - 0.02, -d))
  }
  for (const [f, u] of [[F, U0], [F, U1 - EB], [R, YS - Y0], [R, YN - Y0 - EB]] as [Wall, number][]) q(brick, f, u, u + EB, 0, TOP)

  // rear: strips between the ends and the two stair towers (lines counted to the north)
  const plain = (): Line => 'plain'
  const seg: [number, number, number, number, boolean][] = [[YS - Y0 + EB, -16.2, -17, -4, true], [-9, 9, -2, 3, false], [16.2, YN - Y0 - EB, 5, 15, true]]
  for (const [u0, u1, i0, i1, low] of seg) {
    let b = 0
    for (const [s, h] of low ? [[0.96, 2.61], [3.78, 5.43], ...UPPER] : UPPER) {
      q(tile, R, u0, u1, b, ZB + s)
      strip(R, u0, u1, ZB + s, ZB + h, i0, i1, plain)
      b = ZB + h
    }
    q(tile, R, u0, u1, b, TOP)
  }
  coping(tile, tile, XW, XE, YS, YN, TOP + 0.12, 0.06, 0.2, 0.4, 0.45)
  for (const y of [YS + 0.4, YN - 1]) box(tile, (XW + XE) / 2 - 1.6, (XW + XE) / 2 + 1.6, y, y + 0.6, TOP - 0.4, TOP + 0.12) // the rim steps in behind the sunken strips

  // ------------------------------------------------------------ on the roof
  const RF = TOP - 0.35, PT = 30.1
  for (const c of [12.65, -12.65]) { // roof houses, running down behind as stair towers
    const y0 = Y0 + c - 3.65, y1 = Y0 + c + 3.65, x0 = -27.6, x1 = -11.9
    q(tile, W(x0), -y1, -y0, RF, PT)
    q(tile, E(x1), y0, y1, 0, PT)
    for (const f of [S(y0), N(y1)]) {
      const s = f(0, 0, 0)[1] === y0 ? 1 : -1, L = (a: number, b: number, lo: number, hi: number) => q(tile, f, Math.min(s * a, s * b), Math.max(s * a, s * b), lo, hi)
      L(x0, x1, RF, PT); L(XE, x1, 0, RF)
    }
    coping(grey, tile, x0, x1, y0, y1, PT + 0.05, 0.1, 0.22, 0.25, 0.15)
  }
  { // white louvred frame between them
    const a = Y0 - 9.02, b = Y0 + 9.02, x0 = -27.35, x1 = -24.8
    box(tile, x0, x0 + 0.16, a, b, 29.5, 30.0, true)
    for (const x of detail ? [-26.6, -25.95, -25.3] : [-25.9]) box(tile, x, x + 0.1, a, b, 29.62, 29.92, true)
    for (const k of [-1.5, -0.5, 0.5, 1.5]) {
      const y = Y0 + k * B
      box(tile, x0 + 0.02, x0 + 0.2, y - 0.09, y + 0.09, RF, 29.5)
      box(tile, x0 + 0.16, x1, y - 0.06, y + 0.06, 29.55, 29.72, true)
      box(tile, x1 - 0.2, x1 - 0.02, y - 0.09, y + 0.09, RF, 29.56)
      if (detail) for (const s of [0, 1, 2]) rod(tile, [-28.3, y - 1.2 * s, RF], [-28.3, y - 1.2 * s, TOP + 0.75], 0.03)
    }
    if (detail) for (const h of [0.42, 0.75]) rod(tile, [-28.3, a - 0.1, TOP + h], [-28.3, b + 0.1, TOP + h], 0.03)
  }
  for (const y of [-29.9, 29.6]) { // ventilation plant
    box(tile, -22.8, -21, y, y + 8.7, RF - 0.1, 28.8)
    if (detail) box(grey, -20.94, -19.7, y + 0.5, y + 8.2, RF - 0.1, 27.7)
  }
  if (detail) for (const y of [-6.8, -7.4]) rod(grey, [-19.5, y, PT - 0.15], [-19.5, y, 32.9], 0.11)

  // --------------------------------------------------------------- behind it
  // single-storey annex
  box(tile, XE, -9.5, 29, 54.5, 0, 3.4, false, null)
  coping(tile, grey, XE, -9.5, 29, 54.5, 3.5, 0.06, 0.2, 0.5, 0.3)
  // kitchen block: dark flat roof, glazed upper storey to the east under a grey fascia
  const KX = 27.5, K0 = -13.2, K1 = 22.9, KT = 7.35
  {
    const f = E(KX), g0 = 3.0, g1 = KT - 0.85
    q(tile, S(K0), -1.2, KX, 0, KT); q(tile, N(K1), -KX, 1.2, 0, KT); q(tile, W(-1.2), -K1, -K0, 0, KT)
    q(tile, f, K0, K1, g1, KT); q(tile, f, K0, K0 + 0.4, g0, g1); q(tile, f, K1 - 0.4, K1, g0, g1)
    const a = K0 + 0.4, b = K1 - 0.4, n = detail ? 24 : 8
    reveal(tile, f, a, b, g0, g1)
    q(win, f, a, b, g0, g1, -D)
    for (let i = 1; i < n; i++) { const u = a + (b - a) * i / n; bar(tile, f, u - 0.07, u + 0.07, g0, g1, -0.04, -D, false) }
    bar(tile, f, a, b, g0 + 1.05, g0 + 1.2, -0.06, -D)
    if (detail) { // a row of windows below
      let u = K0
      q(tile, f, K0, K1, 0, 1.0); q(tile, f, K0, K1, 2.2, g0)
      for (let i = 0; i < 12; i++) {
        const l = a + 0.8 + i * (b - a) / 12, r = l + 1.4
        q(tile, f, u, l, 1.0, 2.2); reveal(tile, f, l, r, 1.0, 2.2); q(win, f, l, r, 1.0, 2.2, -D); u = r
      }
      q(tile, f, u, K1, 1.0, 2.2)
    } else q(tile, f, K0, K1, 0, g0)
    coping(grey, grey, -1.2, KX, K0, K1, KT + 0.05, 0.09, 0.8, 0.3, 0.15)
  }
  for (const [y0, y1] of [[-10.7, -3.55], [14.75, 21.5]]) { // links from the stair towers
    q(tile, S(y0), -11.9, -1.2, 0, 6.8); q(tile, N(y1), 1.2, 11.9, 0, 6.8)
    grey.cap([[-11.9, y0, 6.8], [-1.2, y0, 6.8], [-1.2, y1, 6.8], [-11.9, y1, 6.8]], true)
  }
  { // hall with its bowed roof, stage, and the mossy strip against the slab
    const y0 = -3.4, y1 = 14.6, p: [number, number][] = [[-13.4, 9.6], [-11.6, 10.65], [-9.6, 11.4], [-7, 12], [-4.2, 12.4], [-1.2, 12.55], [1.6, 12.45]]
    const n = p.length - 1
    for (let i = 0; i < n; i++) {
      const [a, za] = p[i], [b, zb] = p[i + 1]
      tile.quad([a, y0, za], [b, y0, zb], [b, y1, zb], [a, y1, za])
      tile.quad([a, y0, 0], [b, y0, 0], [b, y0, zb], [a, y0, za])
      tile.quad([b, y1, 0], [a, y1, 0], [a, y1, za], [b, y1, zb])
    }
    q(tile, W(-13.4), -y1, -y0, 9.0, 9.6)
    q(tile, E(1.6), y0, y1, 9.5, 12.45)
    box(tile, XE, -13.4, -3.7, 14.5, 9.0, 9.2, false, grey)
    box(tile, 1.6, 13.3, y0, y1, KT - 0.3, 9.75, false, null)
    coping(tile, grey, 1.6, 13.3, y0, y1, 9.85, 0.06, 0.2, 0.25, 0.2)
  }

  // the wing at the south-east, its bridge, and the low range against it
  const wx0 = -10.3, wx1 = 29.4, wy0 = -58.2, wy1 = -43.4, WT = 21.4, wg = 1.2
  {
    const f = S(wy0), PL = wg + 1.25, GF = PL + 3.4, bay = (wx1 - wx0) / 11
    q(tile, N(wy1), -wx1, -wx0, 0, WT); q(tile, E(wx1), wy0, wy1, 0, WT)
    q(tile, W(wx0), -wy1, -wy0, GF, WT)
    q(grey, W(wx0), -wy1, -wy0, 0, GF, -0.07) // dark tiled foot of the west end
    tile.quad(W(wx0)(-wy0, GF, 0), W(wx0)(-wy1, GF, 0), W(wx0)(-wy1, GF, -0.07), W(wx0)(-wy0, GF, -0.07))
    /** A storey of the south side with a pair of windows in every bay. */
    const row = (p: Part, z0: number, z1: number, s: number, h: number, w: number) => {
      q(p, f, wx0, wx1, z0, s); q(p, f, wx0, wx1, h, z1)
      let u = wx0
      for (let i = 0; i < 11; i++) for (const k of [0.27, 0.73]) {
        const c = wx0 + (i + k) * bay
        q(p, f, u, c - w / 2, s, h)
        reveal(p, f, c - w / 2, c + w / 2, s, h)
        q(win, f, c - w / 2, c + w / 2, s, h, -D)
        if (h - s > 1) {
          bar(tile, f, c - 0.04, c + 0.04, s, h, -0.07, -D, false)
          bar(tile, f, c - w / 2 - 0.05, c + w / 2 + 0.05, s - 0.09, s, 0.07)
        }
        u = c + w / 2
      }
      q(p, f, u, wx1, s, h)
    }
    if (detail) {
      row(grey, 0, PL, wg + 0.35, wg + 0.85, 0.85)
      row(tile, PL, GF, PL + 0.75, PL + 2.7, 0.8)
      for (let i = 0; i < 5; i++) row(tile, GF + 2.8 * i, i === 4 ? WT : GF + 2.8 * (i + 1), GF + 2.8 * i + 0.92, GF + 2.8 * i + 2.26, 0.95)
      // joints between the storeys, drawn as shallow grooves' shadow lines
      for (let i = 0; i < 6; i++) bar(grey, f, wx0, wx1, GF + 2.8 * i - 0.03, GF + 2.8 * i + 0.03, 0.06)
      for (let i = 1; i < 6; i++) bar(grey, W(wx0), -wy1, -wy0, GF + 2.8 * i - 0.03, GF + 2.8 * i + 0.03, 0.06)
    } else { // one panel a bay, over two storeys
      q(grey, f, wx0, wx1, 0, PL)
      let lo = PL
      for (const [s, h] of [[PL + 0.75, PL + 2.7], [GF + 0.92, GF + 5.06], [GF + 6.52, GF + 10.66], [GF + 12.12, GF + 13.46]]) {
        q(tile, f, wx0, wx1, lo, s)
        let u = wx0
        for (let i = 0; i < 11; i++) {
          const c = wx0 + (i + 0.5) * bay
          q(tile, f, u, c - 1, s, h); q(win, f, c - 1, c + 1, s, h); u = c + 1
        }
        q(tile, f, u, wx1, s, h)
        lo = h
      }
      q(tile, f, wx0, wx1, lo, WT)
    }
    coping(grey, tile, wx0, wx1, wy0, wy1, WT + 0.08, 0.08, 0.16, 0.25, 0.2)
    q(tile, S(-53.7), XE, wx0, 0, 20.4); q(tile, N(-51.1), -wx0, -XE, 0, 20.4)
    grey.cap([[XE, -53.7, 20.4], [wx0, -53.7, 20.4], [wx0, -51.1, 20.4], [XE, -51.1, 20.4]], true)
    q(tile, W(26.5), 25.4, 43.4, 0, 3.4); q(tile, E(29.35), -43.4, -25.4, 0, 3.4); q(tile, N(-25.4), -29.35, -26.5, 0, 3.4)
    coping(tile, grey, 26.5, 29.35, -43.4, -25.4, 3.5, 0.05, 0.18, 0.25, 0.2)
  }

  const layers = [
    { part: tile, material: finish('rathaus-tile', 0xe6e4da) },
    { part: win, material: PALETTE.window },
    { part: navy, material: finish('panel-navy', 0x33426e) },
    { part: ochre, material: finish('panel-ochre', 0xc8a96b) },
    { part: brick, material: finish('rathaus-brick', 0x9e675a) },
    { part: grey, material: finish('rathaus-grey', 0x777a7d) },
  ]
  if (detail && !process.env.FAST) closeBacks(layers, 1500)
  for (const { part } of layers) for (let i = 0; i < part.pos.length; i += 3) { part.pos[i] += DX; part.pos[i + 2] -= DY }
  return writeGlb('Rathaus Neubrandenburg', layers)
}

if (import.meta.main) for (const detail of [false, true]) {
  const glb = build(detail)
  const file = new URL(`../models/neubrandenburg-rathaus${detail ? '.detail' : ''}.glb`, import.meta.url)
  writeFileSync(file, glb)
  console.log(file.pathname, `${(glb.length / 1024).toFixed(0)} KB`)
}
