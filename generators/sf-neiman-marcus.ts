/**
 * Neiman Marcus San Francisco, 150 Stockton Street (Philip Johnson and John
 * Burgee, 1982), with the City of Paris rotunda: procedural, CC0-1.0.
 *   bun generators/sf-neiman-marcus.ts   (writes the low and the detail model)
 *
 * The store on the Geary & Stockton corner, diagonally across from Union
 * Square: a plain box faced in a harlequin of rose and mauve granite
 * diamonds, with a tall glass box cut into the corner. Inside the glass
 * stands the rotunda saved from the City of Paris store (1896, rebuilt
 * 1909): three tiers of curved galleries hung with lights under the
 * stained-glass dome (Clarence Ward, 1909, with the ship of the arms of
 * Paris at its centre), lit from a glass skylight on the roof. "Neiman
 * Marcus" in white script over the glass.
 *
 * Map frame: x east, y north, z up, metres, turned to bearing 351 (the
 * Geary front runs at 81 deg), so +y faces Geary and -x faces Stockton.
 * Origin: the centroid of OSM way/332521036. z = 0 is the lowest ground
 * under the footprint (the south-east corner, the map's terrain); the
 * ground rises 1.3 m to the north-east corner, 2.1 m to the south-west and
 * 3.6 m to the Geary & Stockton corner.
 *
 * Measured, USGS 3DEP lidar CA_SanFrancisco_1_B23 (2023 flight), model z:
 * - plan: OSM's outline, 92.7 x 42.2 m in this frame; the lidar roof edges
 *   agree with it;
 * - parapet 29.9 round the street fronts (OSM height=28, 5 levels);
 * - the corner wing (x -46.2..-18) roofed low at 25.4 behind the parapet,
 *   with the skylight dome over the rotunda centred 10 m in from both
 *   fronts (x -36, y 10.5), about 8 m in radius, rising to 29.7;
 * - the main roof 29.9 along Geary, an upper storey behind at 34.1 and the
 *   back part at 35.3, a plant room in the south-east corner to 38.4.
 * Estimated from the photos (scaled on the lidar parapet and OSM widths):
 * - the glass box 15 x 15 m on plan, to 24.2 (79 % of the corner's
 *   height, Prieur's and Stilfehler's corner views); photo perspective gives
 *   13-18 m for its sides, and the rotunda must sit inside it;
 * - the galleries at 9.4, 13.1 and 16.8, the stained-glass dome at 21.8-24.0
 *   (night views: livenature's, BrokenSphere's);
 * - the five tall windows on Geary and three toward the south end of Stockton
 *   (two storeys; 1.8 m wide on Geary, 2.6 m on Stockton), the two square windows on Geary and the row
 *   of six small ones high on Stockton; the script sign, 8.5 m long, cap height 2.6 m.
 * The diamonds: the real granite diamonds are about 0.55 x 0.6 m, too fine
 *   for either model. The low model draws them four times as big (2.2 x
 *   2.4 m) and the detail model twice (1.1 x 1.2 m), so the harlequin stays
 *   readable; both are phased from the corner so the two fronts meet in
 *   half diamonds, as they do.
 * Published: Neiman Marcus opened 1982 on the site of the City of Paris
 *   store, which was demolished except for the rotunda and its dome;
 *   architects Johnson/Burgee (Wikipedia, "City of Paris (department
 *   store)"; "Neiman Marcus").
 * Colours from the daylight photos, pulled to the palette's lightness:
 *   rose #bea5a0 drawn #cbb5b1, mauve #7d5f5f drawn #a58b8c
 *   (pulled toward the photos' mauve-brown); the glass a clear sea green (the photos' #a8cfc4), translucent;
 *   the box's tube frame grey; the sign white.
 * Translucent glass: the corner box and the skylight (opacity 0.3), so the
 *   rotunda's galleries and dome show through as they do; see STYLE.md.
 * Night: the galleries are lit with strings of lights and the dome glows
 *   (livenature's night view), so the galleries and sign are `neon-nm`
 *   (white) and the dome, back walls and windows `window`; the granite is not
 *   floodlit and the glass stays `glass`.
 * Left out: the ship in the dome (inside, under the skylight), the strings
 *   of lights as beads, the rooftop plant, the lower east face over the
 *   neighbour (no photo; drawn plain rose), door canopies.
 *
 * Photos (Wikimedia Commons, all EVIDENCE):
 * - "Neiman Marcus, San Francisco July 2022.jpg", Benoît Prieur, CC0
 *   https://commons.wikimedia.org/wiki/File:Neiman_Marcus,_San_Francisco_July_2022.jpg
 * - "San Francisco Neiman Marcus 02.jpg", "06.jpg", "07.jpg" and "View on Neiman
 *   Marcus vom Westin St Francis.jpg", Stilfehler, CC BY-SA 4.0
 *   https://commons.wikimedia.org/wiki/File:San_Francisco_Neiman_Marcus_02.jpg
 *   https://commons.wikimedia.org/wiki/File:San_Francisco_Neiman_Marcus_06.jpg
 *   https://commons.wikimedia.org/wiki/File:San_Francisco_Neiman_Marcus_07.jpg
 *   https://commons.wikimedia.org/wiki/File:View_on_Neiman_Marcus_vom_Westin_St_Francis.jpg
 * - "Neiman Marcus SF exterior 1.JPG", BrokenSphere, CC BY 3.0
 *   https://commons.wikimedia.org/wiki/File:Neiman_Marcus_SF_exterior_1.JPG
 * - "Neiman Marcus.jpg", livenature (Flickr), CC BY-SA 2.0 (night)
 *   https://commons.wikimedia.org/wiki/File:Neiman_Marcus.jpg
 * - "Stained glass-City of Paris rotunda dome (San Francisco).jpg", Yair
 *   Haklai, CC BY-SA 4.0 (the dome, inside)
 *   https://commons.wikimedia.org/wiki/File:Stained_glass-City_of_Paris_rotunda_dome_(San_Francisco).jpg
 * Also USGS NAIP (public domain) for the plan and roofs. No look-only
 * sources. No commercial imagery.
 *
 * Doubts: the glass box's size (see above); the positions of the tall
 * windows along Geary are read from raking views; the south and east faces
 * stand against neighbours and are not photographed; the gallery heights
 * are read through the glass.
 */
import { Part, type V3, writeGlb } from './mesh'
import { PALETTE, finish, type Swatch } from './palette'
import { Pen, strokes } from './lettering'
import { rect, walls, cap, inset, clip, onWall, panel, lathe, type XY } from './chi-merchandise-mart'

const ANCHOR: [number, number] = [-122.4059216, 37.7873716] // lng, lat
const BEARING = 351

// Footprint corners (OSM, model frame).
const NW: XY = [-46.2, 20.85], SW: XY = [-46.2, -21.35], SE: XY = [46.4, -20.65], NE: XY = [46.55, 20.95]
const XW = -46.2, YN = 20.85
const TOP = 29.9, WING_ROOF = 25.4, WING_X = -18
const BOX = 15, BOX_TOP = 24.2
const BX1 = XW + BOX, BY0 = YN - BOX // the glass box: x XW..BX1, y BY0..YN
const ROT: XY = [-36, 10.5], ROT_R = 7 // the rotunda's well
const GALLERIES = [9.4, 13.1, 16.8]
const G_CORNER = 3.6 // ground at the corner
const groundN = (x: number) => 3.6 + ((x - XW) / (NE[0] - XW)) * (1.3 - 3.6) // along Geary
const groundW = (y: number) => 2.1 + ((y - SW[1]) / (YN - SW[1])) * (3.6 - 2.1) // along Stockton

type Parts = { rose: Part; mauve: Part; win: Part; roof: Part; glass: Part; white: Part }

/** A box with a bevelled top edge. */
function box(w: Part, t: Part, x0: number, y0: number, x1: number, y1: number, z0: number, z1: number, b = 0.35) {
  const r = rect(x0, y0, x1, y1)
  if (b <= 0) { walls(w, r, z0, z1); cap(t, r, z1); return }
  const ins = inset(r, b)
  walls(w, r, z0, z1 - b)
  walls(w, r, z1 - b, z1, ins)
  cap(t, ins, z1)
}

/** The flat region between a convex ring and a circle inside it, facing up. */
function annulusCap(p: Part, ring: XY[], c: XY, r: number, z: number, seg = 16) {
  const angs = new Set<number>()
  for (let k = 0; k < seg; k++) angs.add((k / seg) * 2 * Math.PI)
  for (const q of ring) angs.add((Math.atan2(q[1] - c[1], q[0] - c[0]) + 2 * Math.PI) % (2 * Math.PI))
  const list = [...angs].sort((a, b) => a - b)
  const hit = (t: number): XY => {
    const d: XY = [Math.cos(t), Math.sin(t)]
    let best = Infinity
    for (let i = 0; i < ring.length; i++) {
      const a = ring[i], b = ring[(i + 1) % ring.length]
      const e: XY = [b[0] - a[0], b[1] - a[1]], den = d[0] * e[1] - d[1] * e[0]
      if (Math.abs(den) < 1e-9) continue
      const s = ((a[0] - c[0]) * e[1] - (a[1] - c[1]) * e[0]) / den
      const u = ((a[0] - c[0]) * d[1] - (a[1] - c[1]) * d[0]) / den
      if (s > 0 && u >= -1e-9 && u <= 1 + 1e-9) best = Math.min(best, s)
    }
    return [c[0] + d[0] * best, c[1] + d[1] * best]
  }
  for (let i = 0; i < list.length; i++) {
    const t0 = list[i], t1 = list[(i + 1) % list.length]
    const i0: V3 = [c[0] + r * Math.cos(t0), c[1] + r * Math.sin(t0), z], i1: V3 = [c[0] + r * Math.cos(t1), c[1] + r * Math.sin(t1), z]
    const o0 = hit(t0), o1 = hit(t1)
    p.quad(i0, [o0[0], o0[1], z], [o1[0], o1[1], z], i1)
  }
}

/**
 * Harlequin diamonds on wall a->b over the rectangle s0..s1, z0..z1: dark
 * diamonds w wide and h tall, centred on a grid phased from s = 0, clipped
 * to the rectangle so none crosses an edge.
 */
function diamonds(p: Part, a: XY, b: XY, s0: number, s1: number, z0: number, z1: number, w: number, h: number, phase = 0, out = 0.03) {
  const { P } = onWall(a, b)
  const box: XY[] = [[s0, z0], [s1, z0], [s1, z1], [s0, z1]]
  for (let i = Math.floor((s0 - phase) / w) - 1; phase + i * w <= s1 + w; i++) {
    for (let j = Math.floor(z0 / h) - 1; j * h <= z1 + h; j++) {
      const cs = phase + i * w, cz = j * h
      const d: XY[] = [[cs, cz - h / 2], [cs + w / 2, cz], [cs, cz + h / 2], [cs - w / 2, cz]]
      const q = clip(d, box)
      if (q.length < 3) continue
      for (let k = 1; k < q.length - 1; k++) p.tri(P(q[0][0], q[0][1], out), P(q[k][0], q[k][1], out), P(q[k + 1][0], q[k + 1][1], out))
    }
  }
}

/** "Neiman Marcus" in a slanted script, cap height 1, baseline 0. */
function scriptPen(n: number): { pen: Pen; width: number } {
  const pen = new Pen(), x = 0.46 // x-height
  const sl = (p: [number, number]): [number, number] => [p[0] + 0.32 * p[1], p[1]]
  const P = new Pen()
  const hump = (u0: number, u1: number) => P.moveTo([u0, x * 0.55]).cubicTo([u0 + 0.02, x * 1.02], [u1, x * 1.05], [u1, x * 0.6], n).lineTo([u1, 0])
  // N: up, diagonal down, up, with an entry flick
  P.moveTo([-0.06, 0.05]).lineTo([0.0, 0.0]).lineTo([0.0, 1.0]).lineTo([0.42, 0.0]).lineTo([0.42, 1.0]).lineTo([0.5, 1.04])
  // e
  P.moveTo([0.56, 0.2]).cubicTo([0.68, 0.24], [0.74, x * 0.9], [0.66, x], n).cubicTo([0.56, x * 1.05], [0.5, 0.2], [0.58, 0.03], n).lineTo([0.72, 0.06])
  // i
  P.moveTo([0.8, 0]).lineTo([0.8, x]); P.moveTo([0.8, x + 0.12]).lineTo([0.8, x + 0.2])
  // m
  P.moveTo([0.9, 0]).lineTo([0.9, x]); hump(0.9, 1.08); hump(1.08, 1.26)
  // a
  P.circle([1.42, x / 2], 0.1, x / 2, 2 * n + 2); P.moveTo([1.52, x]).lineTo([1.52, 0])
  // n
  P.moveTo([1.62, 0]).lineTo([1.62, x]); hump(1.62, 1.8)
  // M
  P.moveTo([2.04, 0.0]).lineTo([2.04, 1.0]).lineTo([2.24, 0.25]).lineTo([2.44, 1.0]).lineTo([2.44, 0.0])
  // a
  P.circle([2.62, x / 2], 0.1, x / 2, 2 * n + 2); P.moveTo([2.72, x]).lineTo([2.72, 0])
  // r
  P.moveTo([2.84, 0]).lineTo([2.84, x]); P.moveTo([2.84, x * 0.6]).cubicTo([2.88, x], [2.96, x * 1.02], [3.02, x * 0.9], n)
  // c
  P.moveTo([3.24, x * 0.85]).cubicTo([3.16, x * 1.05], [3.06, x * 0.8], [3.06, x / 2], n).cubicTo([3.06, 0.05], [3.18, -0.02], [3.26, 0.08], n)
  // u
  P.moveTo([3.36, x]).lineTo([3.36, 0.15]).cubicTo([3.38, -0.03], [3.52, -0.03], [3.54, 0.15], n).lineTo([3.54, x]); P.moveTo([3.54, 0.15]).lineTo([3.56, 0])
  // s
  P.moveTo([3.82, x * 0.9]).cubicTo([3.74, x * 1.05], [3.64, x * 0.9], [3.68, x * 0.65], n).cubicTo([3.72, x * 0.45], [3.84, x * 0.35], [3.8, 0.1], n).cubicTo([3.76, -0.03], [3.64, 0.0], [3.62, 0.08], n)
  for (const path of P.paths) pen.paths.push(path.map(sl))
  return { pen, width: 3.9 + 0.32 }
}

function build(detail: boolean): Parts {
  const p: Parts = { rose: new Part(), mauve: new Part(), win: new Part(), roof: new Part(), glass: new Part(), white: new Part() }
  const { rose, mauve, win, roof, glass, white } = p

  // Faces, a -> b to the viewer's right.
  const N: [XY, XY] = [NE, NW] // Geary, s from the east end
  const W: [XY, XY] = [NW, SW] // Stockton, s from the corner
  const S: [XY, XY] = [SW, SE]
  const E: [XY, XY] = [SE, NE]
  const LN = onWall(...N).L, LW = onWall(...W).L

  // ===== Shell =============================================================
  // Street fronts in pieces round the glass box; the other two whole.
  const wallPiece = (f: [XY, XY], s0: number, s1: number, z0: number, z1: number) => {
    const { P } = onWall(...f)
    rose.quad(P(s0, z0), P(s1, z0), P(s1, z1), P(s0, z1))
  }
  wallPiece(N, 0, LN - BOX, 0, TOP)
  wallPiece(N, LN - BOX, LN, BOX_TOP, TOP)
  wallPiece(W, BOX, LW, 0, TOP)
  wallPiece(W, 0, BOX, BOX_TOP, TOP)
  for (const f of [S, E]) { const { L } = onWall(...f); wallPiece(f, 0, L, 0, TOP) }
  // The coping and the parapet's inner faces, then the roofs.
  const outer = [NW, SW, SE, NE], ins = inset(outer, 0.5)
  for (let i = 0; i < 4; i++) {
    const j = (i + 1) % 4
    roof.quad([outer[i][0], outer[i][1], TOP], [outer[j][0], outer[j][1], TOP], [ins[j][0], ins[j][1], TOP], [ins[i][0], ins[i][1], TOP])
  }
  walls(rose, [...ins].reverse(), WING_ROOF, TOP)
  // the corner wing's low roof, open round the skylight
  const wing: XY[] = [[ins[0][0], ins[0][1]], [ins[1][0], ins[1][1]], [WING_X, ins[1][1] + 0.1], [WING_X, ins[0][1]]]
  annulusCap(roof, [wing[1], wing[2], wing[3], wing[0]], ROT, 8, WING_ROOF, detail ? 24 : 16)
  // the main block's roof at the parapet, its east wall rising from the wing roof
  const main: XY[] = [[WING_X, ins[1][1] + 0.1], [ins[2][0], ins[2][1]], [ins[3][0], ins[3][1]], [WING_X, ins[0][1]]]
  walls(rose, [[WING_X, ins[0][1]], [WING_X, ins[1][1] + 0.1]], WING_ROOF, TOP) // wall facing the wing
  cap(roof, main, TOP - 0.05)
  // upper storeys behind (lidar)
  box(rose, roof, -13, -3, 46.0, 8, TOP - 0.05, 34.1, 0.3)
  box(rose, roof, -13, -20.4, 46.0, -3, TOP - 0.05, 35.3, 0.3)
  box(rose, roof, 33, -20.2, 45.6, -4, 35.3, 38.4, 0.3)
  if (detail) {
    // ribbon windows on the upper storey's north face (Stilfehler, from the Westin)
    panel(win, [46.0, 8], [-13, 8], 2, 57, TOP + 0.9, 33.2)
    panel(win, [46.0, -3], [-13, -3], 2, 57, 34.3, 34.9)
  }

  // ===== Diamonds ==========================================================
  const [dw, dh] = detail ? [1.1, 1.2] : [2.2, 2.4]
  const zTop = TOP - 0.35
  // phased from the corner on both fronts (Geary's s runs from the east end)
  diamonds(mauve, N[0], N[1], LN - BOX, LN, BOX_TOP, zTop, dw, dh, LN)
  diamonds(mauve, N[0], N[1], 0, LN - BOX, 0, zTop, dw, dh, LN)
  diamonds(mauve, W[0], W[1], 0, BOX, BOX_TOP, zTop, dw, dh)
  diamonds(mauve, W[0], W[1], BOX, LW, 0, zTop, dw, dh)

  // ===== Glass box and rotunda =============================================
  // Back walls inside the box (the lit store), facing the glass.
  win.quad([BX1, YN, 0], [BX1, BY0, 0], [BX1, BY0, BOX_TOP], [BX1, YN, BOX_TOP]) // faces -x
  win.quad([BX1, BY0, 0], [XW, BY0, 0], [XW, BY0, BOX_TOP], [BX1, BY0, BOX_TOP]) // faces +y
  // the box's ceiling
  roof.quad([XW, BY0, BOX_TOP], [XW, YN, BOX_TOP], [BX1, YN, BOX_TOP], [BX1, BY0, BOX_TOP])
  // Translucent glass on the two street faces.
  glass.quad([BX1, YN, 0], [XW, YN, 0], [XW, YN, BOX_TOP], [BX1, YN, BOX_TOP])
  glass.quad([XW, YN, 0], [XW, BY0, 0], [XW, BY0, BOX_TOP], [XW, YN, BOX_TOP])
  // The tube frame: posts and rails, just outside the glass.
  {
    const posts = detail ? 8 : 4, t = detail ? 0.22 : 0.32
    const rails = detail ? [G_CORNER + 0.3, 6.4, ...GALLERIES, 20.5, BOX_TOP - 0.2] : [G_CORNER + 0.3, ...GALLERIES, BOX_TOP - 0.2]
    for (const [a, b] of [[[BX1, YN], [XW, YN]], [[XW, YN], [XW, BY0]]] as [XY, XY][]) {
      const { P } = onWall(a, b)
      const tube = (s0: number, s1: number, z0: number, z1: number) => {
        const f = [P(s0, z0, 0.02), P(s1, z0, 0.02), P(s1, z1, 0.02), P(s0, z1, 0.02)]
        const o = [P(s0, z0, 0.02 + t), P(s1, z0, 0.02 + t), P(s1, z1, 0.02 + t), P(s0, z1, 0.02 + t)]
        roof.quad(o[0], o[1], o[2], o[3])
        roof.quad(f[0], f[1], o[1], o[0]); roof.quad(o[3], o[2], f[2], f[3])
        roof.quad(f[1], f[2], o[2], o[1]); roof.quad(f[3], f[0], o[0], o[3])
      }
      for (let k = 0; k <= posts; k++) {
        const s = (BOX * k) / posts
        tube(Math.max(0, s - t / 2), Math.min(BOX, s + t / 2), 0, BOX_TOP)
      }
      for (const z of rails) tube(0, BOX, z - t / 2, z + t / 2)
    }
  }
  // The corner mast, from the box up past the parapet, with a ball.
  lathe(roof, XW + 0.25, YN - 0.25, [[0.22, BOX_TOP], [0.22, TOP + 1.6], [0.35, TOP + 1.75], [0.35, TOP + 2.0], [0, TOP + 2.2]], 8)
  // Galleries: floor slabs round the rotunda's well, a lit balustrade on the edge.
  {
    const seg = detail ? 14 : 8
    const t0 = Math.acos((BX1 - ROT[0]) / ROT_R), t1 = Math.PI + Math.asin((ROT[1] - BY0) / ROT_R) // arc inside the box
    const arc = Array.from({ length: seg + 1 }, (_, k) => t1 - ((t1 - t0) * k) / seg).map((t) => [ROT[0] + ROT_R * Math.cos(t), ROT[1] + ROT_R * Math.sin(t)] as XY)
    const ring: XY[] = [...arc, [BX1, YN - 0.05], [XW + 0.05, YN - 0.05], [XW + 0.05, BY0]]
    for (const z of GALLERIES) {
      // ring as listed runs clockwise seen from above: reverse it for the caps
      const ccw = [...ring].reverse()
      cap(white, ccw, z)
      cap(white, ccw, z - 0.45, false)
      // the slab edge round the well, and a balustrade on it
      for (let k = 0; k < seg; k++) {
        const a = arc[k], b = arc[k + 1]
        // the well is on the inside: faces point towards ROT
        white.quad([b[0], b[1], z - 0.45], [a[0], a[1], z - 0.45], [a[0], a[1], z + 1.0], [b[0], b[1], z + 1.0])
      }
    }
    // The stained-glass dome at the top of the rotunda, and the skylight over it.
    lathe(win, ROT[0], ROT[1], [[ROT_R + 0.3, 21.8], [ROT_R, 22.6], [ROT_R * 0.75, 23.4], [ROT_R * 0.4, 23.9], [0, 24.0]], detail ? 20 : 12)
    lathe(glass, ROT[0], ROT[1], [[8, WING_ROOF], [7.6, 27.0], [6.0, 28.4], [3.4, 29.3], [0, 29.7]], detail ? 20 : 12)
    // the skylight's ribs
    if (detail) {
      for (let k = 0; k < 8; k++) {
        const t = (k / 8) * 2 * Math.PI, c = Math.cos(t), s = Math.sin(t)
        const prof: [number, number][] = [[8, WING_ROOF], [7.6, 27.0], [6.0, 28.4], [3.4, 29.3], [0.3, 29.7]]
        for (let i = 0; i < prof.length - 1; i++) {
          const [r0, z0] = prof[i], [r1, z1] = prof[i + 1]
          const w = 0.12, nx = -s, ny = c
          const A: V3 = [ROT[0] + r0 * c + nx * w, ROT[1] + r0 * s + ny * w, z0 + 0.05], B: V3 = [ROT[0] + r0 * c - nx * w, ROT[1] + r0 * s - ny * w, z0 + 0.05]
          const C: V3 = [ROT[0] + r1 * c - nx * w, ROT[1] + r1 * s - ny * w, z1 + 0.05], D: V3 = [ROT[0] + r1 * c + nx * w, ROT[1] + r1 * s + ny * w, z1 + 0.05]
          roof.quad(A, B, C, D)
        }
      }
    }
  }

  // ===== Windows and doors =================================================
  // Geary (N; s from the east end): five tall windows, two square ones, doors.
  for (const x of [26, 29.5, 33, 36.5, 40]) {
    const s = NE[0] - x
    panel(win, N[0], N[1], s - 0.9, s + 0.9, 0.05, groundN(x) + 10.8, 0.06) // from the sidewalk (below it is under the terrain)
    if (detail) for (const z of [groundN(x) + 3.9, groundN(x) + 7.3]) panel(white, N[0], N[1], s - 0.9, s + 0.9, z, z + 0.18, 0.08)
  }
  for (const x of [-28.4, -24.6]) panel(win, N[0], N[1], NE[0] - x - 1.2, NE[0] - x + 1.2, 20.6, 23.6, 0.06)
  for (const x of [14, -8]) panel(win, N[0], N[1], NE[0] - x - 1.3, NE[0] - x + 1.3, groundN(x) + 0.1, groundN(x) + 3.4, 0.06)
  // Stockton (W; s from the corner): three tall windows toward the south end,
  // a row of six small ones high above them (Stilfehler 06).
  for (const y of [-5.6, -9.0, -12.4]) {
    const s = YN - y
    panel(win, W[0], W[1], s - 1.3, s + 1.3, 0.05, groundW(y) + 10.8, 0.06)
    if (detail) for (const z of [groundW(y) + 3.9, groundW(y) + 7.3]) panel(white, W[0], W[1], s - 1.3, s + 1.3, z, z + 0.18, 0.08)
  }
  for (let k = 0; k < 6; k++) { const s = 24 + k * 2.0; panel(win, W[0], W[1], s, s + 1.2, 20.8, 22.0, 0.06) }
  panel(win, W[0], W[1], LW - 4.2, LW - 1.6, groundW(-19) + 0.1, groundW(-19) + 3.4, 0.06) // door near the south end

  // ===== Sign ==============================================================
  {
    const { pen, width } = scriptPen(detail ? 5 : 3)
    const h = 2.6, s0 = LN - 2.6 - width * h // ends 2.6 m short of the corner
    const { P } = onWall(...N)
    const place = (u: number, v: number, w: number): V3 => P(s0 + u * h, 25.4 + v * h, 0.06 + w * h)
    strokes(white, pen.paths, { width: 0.075, depth: 0.25 / h, place })
  }
  return p
}

const MATERIALS = (p: Parts): { part: Part; material: Swatch & { opacity?: number; doubleSided?: boolean } }[] => [
  { part: p.rose, material: finish('nm-granite-rose', 0xcbb5b1) },
  { part: p.mauve, material: finish('nm-granite-mauve', 0xa58b8c) },
  { part: p.win, material: PALETTE.window },
  { part: p.roof, material: PALETTE.roof },
  { part: p.glass, material: { name: 'glass', color: 0x9fd0c6, roughness: 0.2, opacity: 0.3, doubleSided: true } },
  { part: p.white, material: finish('neon-nm', 0xf8f6f2, 0.5) },
]

if (import.meta.main) {
  const extras = { frame: 'Y up, -Z north, +X east; metres; ground anchor', anchor: ANCHOR, bearing: BEARING }
  for (const [file, detail, maxTris, maxBytes] of [
    ['sf-neiman-marcus.glb', false, 6500, 250 * 1024],
    ['sf-neiman-marcus.detail.glb', true, 40000, 1536 * 1024],
  ] as const) {
    const list = MATERIALS(build(detail)).filter((x) => x.part.triangles > 0)
    const tris = list.reduce((n, { part }) => n + part.triangles, 0)
    if (tris > maxTris) throw new Error(`${file}: ${tris} triangles, over ${maxTris}`)
    const glb = writeGlb('Neiman Marcus San Francisco', list, extras)
    if (glb.length > maxBytes) throw new Error(`${file}: ${glb.length} bytes, over ${maxBytes}`)
    await Bun.write(new URL(`../models/${file}`, import.meta.url), glb)
    console.log(`${file}: ${tris} triangles, ${glb.length} bytes`)
  }
}
