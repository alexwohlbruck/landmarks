/**
 * Eishalle Rostock, Schillingallee 51, Rostock: original procedural geometry,
 * CC0-1.0, no textures.  bun generators/rostock-eishalle.ts
 *
 * Writes two levels of detail in the same frame:
 * - models/rostock-eishalle.glb, the low model;
 * - models/rostock-eishalle.detail.glb: rounder folds in the yellow walls, the
 *   dark plinth, the profiled siding's ribs, the lettered signs on their rail,
 *   louvre slats, the glazing bars of the entrances, the outside stair with
 *   its railings, the hangers, the rainwater pipes and the street-side door.
 *
 * Frame: x toward compass 117.44 degrees (across the frames, to
 * Schillingallee), y toward compass 27.44 (along the frames, to the entrance
 * yard), z up, metres; placed with bearing 27.44. Anchor lng 12.0975482, lat
 * 54.0830289, the middle of the seven frames in the orthophoto.
 * z = 0 is 28.5 m a.s.l., the lowest ground under the walls; the yard at the
 * entrances is 0.2 m higher.
 *
 * One building: the ice rink of 1970/71 (opened September 1971, 2000 places)
 * under one OSM outline: the hall, its two glazed entrances under one canopy,
 * the low annex on the south-west and the link to the plant building. The
 * plant building itself (OSM way/33780799, 8.7 m) is mapped as a building of
 * its own; no open photo shows it, so it is left to the map.
 *
 * Identity, in order: seven sky-blue portal frames standing outside the hall
 * and over its roof; the sawtooth of six pale roof bays hung between them;
 * the folded pastel-yellow concrete walls; the band of grey-green translucent
 * siding above them; the blue signs with yellow letters; on the street side
 * the long brick wall under a turquoise band.
 *
 * Evidence
 *  - OSM (© OpenStreetMap contributors, ODbL): way/33781287 (outline, height
 *    14.4, wikidata Q1313736): the two entrance blocks (x -10.4..-2.9 and
 *    1.6..9.7, to y 27.2) and the link (x -6.5..-2, to y -33.2).
 *  - Surface model and bare earth, 1 m, © GeoBasis-DE/M-V (DOM1, WCS
 *    https://www.geodaten-mv.de/dienste/dom_wcs; DGM, WCS
 *    https://www.geodaten-mv.de/dienste/dgm_wcs): the frames' tops 12.0 to 12.3 m (1 m cells
 *    over 0.7 m beams, so built at 12.4), the
 *    roof bays falling from 11.5 to 10.2 m toward the street, 12.0 m
 *    apart; canopy 3.1, link 3.2 and annex 3.7 m; ground.
 *  - Orthophoto, © GeoBasis-DE/M-V (DOP 20 cm, WMS
 *    https://www.geodaten-mv.de/dienste/adv_dop): the plan of frames and roof,
 *    the canopy's and the stair's outlines, the annex. The three are in UTM 33,
 *    whose north lies 2.36 degrees west of true north here.
 *  - Photos: M.Meisser, "Rostocker Eishalle.JPG", CC BY-SA 3.0,
 *      https://commons.wikimedia.org/wiki/File:Rostocker_Eishalle.JPG
 *      (the entrance front from the east: everything on that side);
 *    Panoramax contributor "!i!", 9 September 2025, CC BY-SA 4.0
 *      (https://api.panoramax.xyz/#focus=pic&pic=<id>):
 *      07b06849-386d-42fe-8f00-6f55945df097 and
 *      7b85f9a8-cba7-4267-84c4-6aa54177eae5 (the street corner),
 *      01f2abc1-8f38-4964-9cd6-624ead6be530 and
 *      c1e74fbc-df5d-4761-bf04-bc811e45bf32 (the brick side, its door),
 *      f0c179b5-16e1-400f-87d0-220647482996 (a frame's corner against the sky,
 *      daylight through the siding).
 *  - Published: de.wikipedia.org/wiki/Eishalle_Rostock (dates, places). No
 *    source found names an architect.
 *
 * Numbers: frames, roof and plan are measured. Positions and heights on the
 * entrance front (wall top 6.1 m, signs, door, louvres, rail) are read from the
 * Commons photo through a camera fitted to the frames, good to about 0.4 m.
 * The street side's bands (6.3, 8.2, 8.7 m) and its door are scaled from the
 * street photos, good to about 0.5 m along its height and 2 m along its length.
 *
 * Estimated: the hangers between roof and frames, seen only at their ends; the
 * stair's flights (outline measured, slope not); that the siding glows at
 * night, from daylight seen through it; the wording of the signs in the two
 * bays half hidden by a tree. The signs' opening hours are left out.
 *
 * Doubts: no open photo shows the south-west and north-west sides. The
 * orthophoto shows the yellow wall's foot on the south-west, so that side
 * repeats the front's walls without doors or signs; the north-west side
 * repeats the street side's bands without door, sign or pipes. OSM's 14.4 m is
 * over the 12.3 m of the surface model, which the photos fit. The spray
 * painting on the brick wall is left out.
 */
import { closeUp, roomFor } from './close-backs'
import { Pen, strokes } from './lettering'
import { Part, writeGlb, type V3 } from './mesh'
import { PALETTE, finish, materialLimit, windowVariant } from './palette'
import { poly, prism, rect, type Mat, type XY } from './rostock-steintor'

const FRAMES = [0, 1, 2, 3, 4, 5, 6].map((k) => -36 + 12 * k)
const YO = 25.5 // outer face of the frames' columns
const YW = 24.45 // the folds' ridges and the roof's edge
const YS = 24.2 // the siding
const HW = 0.35 // half a frame's width
const TOP = 12.4, SOFFIT = 11.7 // the frames' beams
const WALL = 6.1, GZ = 0.2 // top of the yellow walls, the yard
const XE = 36.5, XN = -36.7 // the street wall, the north-west wall
const STEP = -0.6 // where a roof bay starts, measured from its frame
const HIGH = 11.5, LOW = 10.2, EDGE = 0.8 // the roof bays and their pale edge

const box = (p: Part, x0: number, x1: number, y0: number, y1: number, z0: number, z1: number) => prism(p, rect(x0, x1, y0, y1), z0, z1, true, true)

/** A beam between two points in a plane of constant y, `w` wide across it (y) and `h` deep. */
function sloped(p: Part, a: XY, b: XY, y0: number, y1: number, h: number) {
  const l = Math.hypot(b[0] - a[0], b[1] - a[1]), n: XY = [(-(b[1] - a[1]) / l) * h, ((b[0] - a[0]) / l) * h]
  const up: V3 = [n[0], 0, n[1]], dn: V3 = [-n[0], 0, -n[1]]
  const P = (q: XY, y: number, t: number): V3 => [q[0] + n[0] * t, y, q[1] + n[1] * t]
  const unit = (v: V3): V3 => { const m = Math.hypot(...v); return [v[0] / m, v[1] / m, v[2] / m] }
  poly(p, [P(a, y0, 0.5), P(b, y0, 0.5), P(b, y1, 0.5), P(a, y1, 0.5)], unit(up))
  poly(p, [P(a, y0, -0.5), P(b, y0, -0.5), P(b, y1, -0.5), P(a, y1, -0.5)], unit(dn))
  poly(p, [P(a, y0, -0.5), P(b, y0, -0.5), P(b, y0, 0.5), P(a, y0, 0.5)], [0, -1, 0])
  poly(p, [P(a, y1, -0.5), P(b, y1, -0.5), P(b, y1, 0.5), P(a, y1, 0.5)], [0, 1, 0])
  const e: V3 = unit([b[0] - a[0], 0, b[1] - a[1]])
  poly(p, [P(a, y0, -0.5), P(a, y1, -0.5), P(a, y1, 0.5), P(a, y0, 0.5)], [-e[0], 0, -e[2]])
  poly(p, [P(b, y0, -0.5), P(b, y1, -0.5), P(b, y1, 0.5), P(b, y0, 0.5)], e)
}

/** The roof's line over bay k: high under its own frame, falling to a gutter just before the next one. */
const roofLine = (k: number): XY[] => {
  const x = FRAMES[k] + STEP
  return [[x, HIGH], [x + 11, LOW], [x + 12, LOW]]
}

// ------------------------------------------------------------------- lettering
// The signs' letters: a geometric sans (circles and straight stems), traced from the Commons photo.
// Each glyph: its pen at x-height X, capital height 1, and its advance.
const X = 0.68, B = -0.08 // the x-height; stems run on past the line by half a stroke, as the bowls do
function glyph(ch: string): [Pen, number] {
  const p = new Pen(), r = X / 2
  const o = () => p.circle([r, r], r, r, 12)
  switch (ch) {
    case 'E': p.moveTo([0.42, 1]).lineTo([0, 1]).lineTo([0, 0]).lineTo([0.42, 0]); p.moveTo([0, 0.5]).lineTo([0.38, 0.5]); return [p, 0.42]
    case 'i': p.moveTo([0, B]).lineTo([0, X]); p.moveTo([0, 0.86]).lineTo([0, 1.02]); return [p, 0]
    case 'l': p.moveTo([0, B]).lineTo([0, 1.05]); return [p, 0]
    case '!': p.moveTo([0, 0.3]).lineTo([0, 1.05]); p.moveTo([0, -0.06]).lineTo([0, 0.1]); return [p, 0]
    case 'h': p.moveTo([0, B]).lineTo([0, 1.05]); p.moveTo([0, X - 0.24]).arc([0.23, X - 0.24], -Math.PI, 6).lineTo([0.46, B]); return [p, 0.46]
    case 'n': p.moveTo([0, B]).lineTo([0, X]); p.moveTo([0, X - 0.24]).arc([0.23, X - 0.24], -Math.PI, 6).lineTo([0.46, B]); return [p, 0.46]
    case 'm': p.moveTo([0, B]).lineTo([0, X]); p.moveTo([0, X - 0.2]).arc([0.2, X - 0.2], -Math.PI, 5).lineTo([0.4, B]); p.moveTo([0.4, X - 0.2]).arc([0.6, X - 0.2], -Math.PI, 5).lineTo([0.8, B]); return [p, 0.8]
    case 'a': p.circle([r * 0.92, r], r * 0.92, r, 12); p.moveTo([2 * r, B]).lineTo([2 * r, X - B]); return [p, 2 * r]
    case 'g': p.circle([r * 0.92, r], r * 0.92, r, 12); p.moveTo([2 * r, X - B]).lineTo([2 * r, -0.08]).arc([r, -0.08], -Math.PI * 0.85, 6); return [p, 2 * r]
    case 'o': o(); return [p, 2 * r]
    case 'e': p.moveTo([0.02, r]).lineTo([2 * r, r]).arc([r, r], Math.PI * 1.75, 12); return [p, 2 * r]
    case 'c': p.moveTo([r + r * Math.cos(0.8), r + r * Math.sin(0.8)]).arc([r, r], 2 * Math.PI - 1.6, 10); return [p, 1.75 * r]
    case 's': p.moveTo([0.34, X - 0.08]).cubicTo([0.22, X + 0.05], [0, X + 0.02], [0.02, X - 0.18], 5).cubicTo([0.04, 0.32], [0.36, 0.38], [0.36, 0.18], 5).cubicTo([0.36, -0.04], [0.12, -0.05], [0, 0.09], 5); return [p, 0.36]
    case 'S': p.moveTo([0.46, 0.86]).cubicTo([0.32, 1.08], [0.02, 1.02], [0.03, 0.76], 5).cubicTo([0.05, 0.5], [0.5, 0.52], [0.5, 0.26], 5).cubicTo([0.5, -0.06], [0.12, -0.08], [0, 0.18], 5); return [p, 0.5]
    case 't': p.moveTo([0.14, B]).lineTo([0.14, 0.95]); p.moveTo([0, X]).lineTo([0.3, X]); return [p, 0.3]
    case 'M': p.moveTo([0, B]).lineTo([0.14, 1]).lineTo([0.42, 0.12]).lineTo([0.7, 1]).lineTo([0.84, B]); return [p, 0.84]
    case 'w': p.moveTo([0, X]).lineTo([0.2, 0]).lineTo([0.4, X]).lineTo([0.6, 0]).lineTo([0.8, X]); return [p, 0.8]
    case 'R': p.moveTo([0, B]).lineTo([0, 1]).lineTo([0.2, 1]).arc([0.2, 0.74], -Math.PI, 6).lineTo([0, 0.48]); p.moveTo([0.18, 0.48]).lineTo([0.46, B]); return [p, 0.46]
    case 'k': p.moveTo([0, B]).lineTo([0, 1.05]); p.moveTo([0.38, X]).lineTo([0.04, 0.33]).lineTo([0.42, B]); return [p, 0.42]
  }
  throw new Error(`no glyph ${ch}`)
}
/** A word `size` high set to `width`, its left end and baseline at the origin of `place`. */
function word(p: Part, text: string, size: number, width: number, weight: number, place: (u: number, v: number, w: number) => V3) {
  const g = [...text].map(glyph), ink = g.reduce((s, [, w]) => s + w, 0)
  const gap = ((width / size) - weight - ink) / (g.length - 1), all = new Pen()
  let u = weight / 2
  for (const [pen, w] of g) { all.add(pen, u); u += w + gap }
  strokes(p, all.paths, { width: weight, depth: 0.05, place: (a, b, c) => place(a * size, b * size, c) })
}

export function build(detail: boolean): Mat[] {
  const yellow = new Part(), blue = new Part(), pale = new Part(), siding = new Part(), brick = new Part(), aqua = new Part()
  // detail only; the low model folds these into the six above
  const win = detail ? new Part() : siding, dark = detail ? new Part() : brick, white = detail ? new Part() : pale
  const sign = detail ? new Part() : blue, letters = new Part(), steel = detail ? new Part() : pale

  // ------------------------------------------------------------ the frames
  const c = detail ? 0.08 : 0
  for (const x of FRAMES) {
    // the beam, its long edges bevelled
    const r: XY[] = c
      ? [[HW, SOFFIT + c], [HW, TOP - c], [HW - c, TOP], [c - HW, TOP], [-HW, TOP - c], [-HW, SOFFIT + c], [c - HW, SOFFIT], [HW - c, SOFFIT]]
      : [[HW, SOFFIT], [HW, TOP], [-HW, TOP], [-HW, SOFFIT]]
    r.forEach((a, i) => {
      const b = r[(i + 1) % r.length], n: V3 = [b[1] - a[1], 0, a[0] - b[0]], l = Math.hypot(...n)
      poly(blue, [[x + a[0], -YO, a[1]], [x + b[0], -YO, b[1]], [x + b[0], YO, b[1]], [x + a[0], YO, a[1]]], [n[0] / l, 0, n[2] / l])
    })
    for (const s of [-1, 1]) {
      poly(blue, r.map(([a, z]) => [x + a, s * YO, z] as V3), [0, s, 0])
      const y0 = s > 0 ? YO - 0.7 : -YO, y1 = y0 + 0.7
      const ring: XY[] = c
        ? [[x + HW, y0 + c], [x + HW, y1 - c], [x + HW - c, y1], [x - HW + c, y1], [x - HW, y1 - c], [x - HW, y0 + c], [x - HW + c, y0], [x + HW - c, y0]]
        : rect(x - HW, x + HW, y0, y1)
      prism(blue, ring, 0, SOFFIT + c, false)
      if (detail) {
        // the bearing plate the photos show 1.4 m under the top, and the arms to the wall
        box(blue, x - HW - 0.07, x + HW + 0.07, y0 - 0.07, y1 + 0.07, 11.0, 11.1)
        for (const z of [WALL - 0.3, 8.35]) box(blue, x - 0.1, x + 0.1, Math.min(s * 24.0, s * 24.9), Math.max(s * 24.0, s * 24.9), z, z + 0.2)
      }
    }
    // hangers from the beam to the roof under it
    const ys = detail ? [-23.6, -16.9, -10.1, -3.4, 3.4, 10.1, 16.9, 23.6] : [-23.6, 0, 23.6]
    for (const y of ys) box(blue, x - 0.12, x + 0.12, y - 0.12, y + 0.12, (x === 36 ? LOW : HIGH) - 0.15, SOFFIT + 0.05)
  }

  // ------------------------------------------------------------ the roof bays and the siding
  const lines: XY[][] = FRAMES.slice(0, 6).map((_, k) => roofLine(k))
  lines[0][0][0] = XN
  lines[5][2][0] = XE
  lines.forEach((L, i) => {
    for (let j = 0; j + 1 < L.length; j++) {
      const [x0, z0] = L[j], [x1, z1] = L[j + 1], l = Math.hypot(x1 - x0, z1 - z0)
      poly(pale, [[x0, -YW, z0], [x1, -YW, z1], [x1, YW, z1], [x0, YW, z0]], [-(z1 - z0) / l, 0, (x1 - x0) / l])
      for (const s of [-1, 1]) {
        poly(pale, [[x0, s * YW, z0 - EDGE], [x1, s * YW, z1 - EDGE], [x1, s * YW, z1], [x0, s * YW, z0]], [0, s, 0])
        poly(pale, [[x0, s * YS, z0 - EDGE], [x1, s * YS, z1 - EDGE], [x1, s * YW, z1 - EDGE], [x0, s * YW, z0 - EDGE]], [0, 0, -1])
        poly(siding, [[x0, s * YS, WALL - 0.05], [x1, s * YS, WALL - 0.05], [x1, s * YS, z1 - EDGE], [x0, s * YS, z0 - EDGE]], [0, s, 0])
        if (detail) for (let x = Math.ceil(x0); x < x1 - 0.1; x++) {
          const z = z0 + ((z1 - z0) * (x - x0)) / (x1 - x0) - EDGE
          if (x - x0 < 0.1) continue
          // ribs of the profiled sheets; the frames hide those behind them
          const w = 0.05, d = 0.07, y = s * YS, q = s * (YS + d)
          poly(siding, [[x - w, q, WALL], [x + w, q, WALL], [x + w, q, z], [x - w, q, z]], [0, s, 0])
          for (const e of [-1, 1]) poly(siding, [[x + e * w, y, WALL], [x + e * w, q, WALL], [x + e * w, q, z], [x + e * w, y, z]], [e, 0, 0])
        }
      }
    }
    // the step up from the gutter to the next bay, under the frame
    if (i > 0) {
      const x = L[0][0], z = lines[i - 1][lines[i - 1].length - 1][1]
      poly(siding, [[x, -YS, z], [x, YS, z], [x, YS, HIGH - 0.25], [x, -YS, HIGH - 0.25]], [-1, 0, 0])
      poly(pale, [[x, -YS, HIGH - 0.25], [x, YS, HIGH - 0.25], [x, YS, HIGH], [x, -YS, HIGH]], [-1, 0, 0])
      // the end of the upper bay's edge
      for (const s of [-1, 1]) poly(pale, [[x, s * YS, HIGH - EDGE], [x, s * YW, HIGH - EDGE], [x, s * YW, HIGH], [x, s * YS, HIGH]], [-1, 0, 0])
    }
  })

  // ------------------------------------------------------------ the folded yellow walls, six folds to a bay
  const n = detail ? 6 : 2, DEEP = 0.38, PL = 0.95, COVE = detail ? 0.35 : 0.5, BAND = WALL - 0.3
  for (const s of [-1, 1]) {
    const pts: XY[] = [[XN, YW]]
    for (let i = 0; i < 36; i++) for (let j = 0; j < n; j++) pts.push([-36 + 2 * i + (2 * j) / n, YW - DEEP * Math.sin((Math.PI * j) / n)])
    pts.push([36, YW], [XE, YW])
    for (let i = 0; i + 1 < pts.length; i++) {
      const [x0, a0] = pts[i], [x1, a1] = pts[i + 1], l = Math.hypot(x1 - x0, a1 - a0), m: V3 = [(-(a1 - a0)) / l, (s * (x1 - x0)) / l, 0]
      const wall = (p: Part, z0: number, z1: number) => poly(p, [[x0, s * a0, z0], [x1, s * a1, z0], [x1, s * a1, z1], [x0, s * a0, z1]], m)
      if (detail) wall(dark, 0, PL)
      wall(yellow, detail ? PL : 0, BAND - COVE)
      // each fold runs out to the straight band over it
      if (a0 < YW || a1 < YW) poly(yellow, [[x0, s * a0, BAND - COVE], [x1, s * a1, BAND - COVE], [x1, s * YW, BAND], [x0, s * YW, BAND]].filter((v, k, a) => k === 0 || v.some((q, t) => Math.abs(q - a[k - 1][t]) > 1e-9)) as V3[], [0, s * 0.7, -0.714])
      else wall(yellow, BAND - COVE, BAND)
    }
    const yb = YW + (detail ? 0.06 : 0)
    box(yellow, XN - 0.08, XE + 0.08, Math.min(s * (YS - 0.3), s * yb), Math.max(s * (YS - 0.3), s * yb), BAND, WALL)
  }

  // ------------------------------------------------------------ the two long end walls: brick, turquoise, louvres
  for (const s of [1, -1]) {
    const X0 = s > 0 ? XE : XN, top = s > 0 ? LOW + 0.2 : HIGH + 0.02 // the roof's low end and its high one
    const b = (p: Part, out: number, y0: number, y1: number, z0: number, z1: number) => box(p, Math.min(X0 + s * out, X0 - s * 0.45), Math.max(X0 + s * out, X0 - s * 0.45), y0, y1, z0, z1)
    b(brick, 0, -24.15, 24.15, 0, 5.97)
    // the yellow wall's end, a narrow strip beside the brick
    for (const e of [-1, 1]) {
      const y0 = Math.min(e * 24.1, e * YW), y1 = Math.max(e * 24.1, e * YW)
      if (detail) b(dark, -0.03, y0, y1, 0, PL)
      b(yellow, -0.03, y0, y1, detail ? PL : 0, BAND + 0.05)
    }
    b(yellow, 0.08, -24.45, 24.45, 5.97, 6.3)
    b(aqua, 0, -24.15, 24.15, 6.3, 8.2)
    if (detail) {
      b(dark, -0.1, -24.15, 24.15, 8.2, 8.75)
      for (const z of [8.27, 8.45, 8.63]) b(dark, 0.0, -24.1, 24.1, z, z + 0.05)
      b(pale, 0, -24.15, 24.15, 8.75, top - 0.37)
      b(pale, 0.1, -24.5, 24.5, top - 0.37, top)
      // out to the roof's edge at both ends
      for (const e of [-1, 1]) b(pale, 0, Math.min(e * 24.1, e * 24.44), Math.max(e * 24.1, e * 24.44), top - 0.2 - EDGE, top - 0.3)
    } else {
      b(pale, 0, -24.15, 24.15, 8.2, top)
      for (const e of [-1, 1]) b(pale, 0, Math.min(e * 24.1, e * 24.45), Math.max(e * 24.1, e * 24.45), top - 0.2 - EDGE, top)
    }
  }
  if (detail) {
    for (const y of [8.1, -8.1]) box(aqua, XE - 0.05, XE + 0.2, y - 0.08, y + 0.08, 0.3, 8.75)
    // the pale door to the street in its plain surround
    box(yellow, XE - 0.05, XE + 0.09, -3.2, 0.8, 0, 3.7)
    box(white, XE - 0.05, XE + 0.16, -2.8, 0.4, 0, 3.2)
    for (const y of [-1.5, -0.95]) box(steel, XE, XE + 0.2, y - 0.03, y + 0.03, 0.35, 3.1)
  }

  // ------------------------------------------------------------ the entrance front
  // the hall's side door, white in a yellow surround (east bay)
  const dy = YW + 0.12
  box(yellow, 25.7, 26.1, YS, dy + 0.08, 0, 3.45)
  box(yellow, 29.35, 29.8, YS, dy + 0.08, 0, 3.45)
  box(yellow, 26.1, 29.35, YS, dy + 0.08, 2.95, 3.45)
  box(white, 26.1, 29.35, YS, dy - 0.04, 0, 2.95)
  if (detail) {
    for (const x of [26.55, 27.72, 28.9]) box(steel, x - 0.025, x + 0.025, dy - 0.06, dy, GZ, 2.95)
    box(steel, 26.1, 29.35, dy - 0.06, dy, 2.38, 2.43)
  }
  // blue louvres
  box(blue, 32.2, 34.0, YS - 0.1, YW + 0.12, 3.7, 5.25)
  if (detail) {
    for (let i = 0; i < 8; i++) box(blue, 32.28, 33.92, YW + 0.1, YW + 0.2, 3.79 + i * 0.18, 3.87 + i * 0.18)
    box(blue, 24.75, 25.35, YS - 0.1, YW + 0.12, 4.8, 5.2)
  }

  // the glazed entrances and their canopy
  const PAV: [number, number, number][] = [[1.6, 9.7, detail ? 9 : 4], [-10.4, -2.9, detail ? 8 : 4]]
  for (const [x0, x1, m] of PAV) {
    const Y = 27.1
    prism(win, rect(x0, x1, 24, Y), 0, 2.8, false)
    const post = (x: number, w: number) => box(white, x - w / 2, x + w / 2, Y - 0.05, Y + 0.07, 0, 2.8)
    for (let i = 0; i <= m; i++) post(Math.min(x1 - 0.06, Math.max(x0 + 0.06, x0 + ((x1 - x0) * i) / m)), detail ? 0.12 : 0.22)
    const rails: XY[] = detail ? [[0.2, 0.4], [1.0, 1.1], [2.1, 2.2], [2.6, 2.8]] : [[2.5, 2.8]]
    for (const [a, b] of rails) {
      box(white, x0, x1, Y - 0.05, Y + 0.07, a, b)
      for (const [xs, e] of [[x0, -1], [x1, 1]] as XY[]) box(white, Math.min(xs, xs + e * 0.07), Math.max(xs, xs + e * 0.07), 24.2, Y + 0.07, a, b)
    }
    for (const [xs, e] of [[x0, -1], [x1, 1]] as XY[]) for (const y of detail ? [25.0, 26.0, Y] : [Y]) box(white, Math.min(xs, xs + e * 0.07), Math.max(xs, xs + e * 0.07), y - 0.07, y + 0.07, 0, 2.8)
  }
  box(dark, -11, 10.1, 24.0, 27.9, 2.78, 3.1)

  // the stair up to the door in the siding: a flight to the canopy's height, back over it to the top landing
  const GR = 0.08
  if (detail) box(white, 0.8, 1.8, YS - 0.05, YS + 0.12, 6.2, 8.25)
  sloped(steel, [2.2, GZ - 0.1], [-1.2, 3.18], 27.98, 28.9, detail ? 0.12 : 0.3)
  box(steel, -2.2, -1.15, 26.7, 28.9, 3.14, 3.14 + GR)
  sloped(steel, [-1.2, 3.18], [1.35, 6.2], 26.7, 27.7, detail ? 0.12 : 0.3)
  box(steel, 0.6, 2.3, 24.0, 27.7, 6.16, 6.16 + GR)
  for (const [x, y, z] of [[2.2, 27.6, 6.16], [2.2, 28.82, 0], [-2.1, 28.8, 3.14], [-1.25, 28.8, 3.14], [0.7, 27.6, 6.16]] as V3[]) if (z > 0) box(steel, x - 0.06, x + 0.06, y - 0.06, y + 0.06, 0, z)
  if (detail) {
    // steps
    for (let i = 0; i < 14; i++) { const t = (i + 0.5) / 14; box(steel, 2.2 - 3.4 * t - 0.12, 2.2 - 3.4 * t + 0.12, 28.0, 28.88, 0.2 + 2.98 * t + 0.02, 0.2 + 2.98 * t + 0.1) }
    for (let i = 0; i < 14; i++) { const t = (i + 0.5) / 14; box(steel, -1.2 + 2.55 * t - 0.1, -1.2 + 2.55 * t + 0.1, 26.72, 27.68, 3.2 + 3.02 * t + 0.02, 3.2 + 3.02 * t + 0.1) }
    // railings: a rail and a middle rail on posts
    const T = 0.05
    const railX = (a: V3, b: V3) => {
      for (const h of [0.55, 1.05]) sloped(steel, [a[0], a[2] + h], [b[0], b[2] + h], a[1] - T / 2, a[1] + T / 2, T)
      const k = Math.max(1, Math.round(Math.hypot(b[0] - a[0], b[2] - a[2]) / 1.3))
      for (let i = 0; i <= k; i++) { const t = i / k, x = a[0] + (b[0] - a[0]) * t, z = a[2] + (b[2] - a[2]) * t; box(steel, x - T / 2, x + T / 2, a[1] - T / 2, a[1] + T / 2, z, z + 1.05) }
    }
    const railY = (x: number, y0: number, y1: number, z: number) => {
      for (const h of [0.55, 1.05]) box(steel, x - T / 2, x + T / 2, y0, y1, z + h - T / 2, z + h + T / 2)
      const k = Math.max(1, Math.round((y1 - y0) / 1.3))
      for (let i = 0; i <= k; i++) { const y = y0 + ((y1 - y0) * i) / k; box(steel, x - T / 2, x + T / 2, y - T / 2, y + T / 2, z, z + 1.05) }
    }
    const L1 = 3.14 + GR, L2 = 6.16 + GR
    railX([2.2, 28.86, 0.2], [-1.2, 28.86, L1]); railX([2.2, 28.02, 0.2], [-1.2, 28.02, L1])
    railX([-1.2, 28.86, L1], [-2.17, 28.86, L1]); railY(-2.17, 26.74, 28.86, L1); railX([-2.17, 26.74, L1], [-1.2, 26.74, L1])
    railX([-1.2, 27.66, L1], [1.35, 27.66, L2]); railX([-1.2, 26.74, L1], [0.63, 26.74, L1 + (1.83 / 2.55) * 3.02])
    railX([1.35, 27.66, L2], [2.27, 27.66, L2]); railY(2.27, 24.3, 27.66, L2); railY(0.63, 24.3, 26.74, L2)
  }

  // the signs, hung from a blue rail across the siding
  const EIS = ['Eishalle!', 'Rostock'], signs: [number, string[][]][] = [
    [29.95, [EIS]], [17.65, [['Mittwoch'], ['Samstag']]], [5.85, [EIS, ['Sonntag']]], [-6, [EIS]], [-30, [EIS]],
  ]
  const SW = 3.0, Z0 = 6.0, Z1 = 7.4, SY = 24.75
  /** A panel's letters: place maps metres right of its left edge, up from its foot and out of its face. */
  const text = (t: string[], place: (u: number, v: number, w: number) => V3) => {
    word(letters, t[0], t[1] ? 0.58 : 0.5, t[1] ? 2.6 : 2.55, t[1] ? 0.175 : 0.165, (u, v, w) => place(u + (t[1] ? 0.2 : 0.22), v + 0.65, w))
    if (t[1]) word(letters, t[1], 0.32, 2.6, 0.12, (u, v, w) => place(u + 0.2, v + 0.17, w))
  }
  if (detail) for (let k = 0; k < 6; k++) box(blue, FRAMES[k] + HW - 0.02, FRAMES[k + 1] - HW + 0.02, SY - 0.02, SY + 0.12, 8.35, 8.5)
  for (const [xc, panels] of signs) panels.forEach((t, i) => {
    const xl = xc + (panels.length * SW) / 2 - i * SW, xr = xl - SW // left and right as read
    if (!detail) return box(blue, xr, xl, YS - 0.05, SY + 0.05, Z0, Z1)
    box(steel, xr + 0.015, xl - 0.015, SY - 0.1, SY + 0.02, Z0, Z1)
    box(sign, xr + 0.06, xl - 0.06, SY, SY + 0.08, Z0 + 0.05, Z1 - 0.05)
    text(t, (u, v, w) => [xl - u, SY + 0.08 + w, Z0 + v])
    for (const x of [xr + 0.4, xl - 0.4]) {
      box(blue, x - 0.035, x + 0.035, SY - 0.02, SY + 0.05, Z1 - 0.05, 8.4)
      box(dark, x - 0.05, x + 0.05, YS - 0.05, SY, Z0 + 0.15, Z0 + 0.25)
    }
  })
  // the one on the street side
  {
    const y0 = 19.1, z0 = 6.4
    if (detail) {
      box(steel, XE - 0.05, XE + 0.2, y0, y0 + SW, z0, z0 + 1.4)
      box(sign, XE, XE + 0.27, y0 + 0.05, y0 + SW - 0.05, z0 + 0.05, z0 + 1.35)
      text(EIS, (u, v, w) => [XE + 0.27 + w, y0 + u, z0 + v])
    } else box(blue, XE - 0.05, XE + 0.2, y0, y0 + SW, z0, z0 + 1.4)
  }

  // ------------------------------------------------------------ the south-west: the annex and the link to the plant building
  for (const [x0, x1, y0, z] of [[12.4, 23.7, -31.2, 3.7], [-6.5, -2, -33.2, 3.2]] as [number, number, number, number][]) {
    box(pale, x0, x1, y0, -24, 0, z - 0.2)
    box(detail ? steel : pale, x0 - 0.08, x1 + 0.08, y0 - 0.08, -24, z - 0.2, z)
  }

  const out: Mat[] = [
    { part: yellow, material: finish('eishalle-yellow', 0xecdc94) },
    { part: blue, material: finish('eishalle-blue', 0x6aa9d8) },
    { part: pale, material: finish('eishalle-roof', 0xdcddda) },
    { part: siding, material: windowVariant(2, 0x93a7a8) },
    { part: brick, material: finish('eishalle-brick', 0xb3936f) },
    { part: aqua, material: finish('eishalle-turquoise', 0x9fcfc2) },
  ]
  if (detail) out.push(
    { part: win, material: PALETTE.window },
    { part: dark, material: finish('eishalle-dark', 0x4a4f57) },
    { part: white, material: finish('eishalle-white', 0xf3f3ef) },
    { part: sign, material: finish('eishalle-sign', 0x3f5cc4) },
    { part: letters, material: finish('eishalle-letters', 0xf4dc4a) },
    { part: steel, material: PALETTE.roof },
  )
  return out
}

if (import.meta.main) {
  const extras = { license: 'CC0-1.0', frame: 'Y up, -Z north, +X east; metres; ground anchor', anchor: [54.0830289, 12.0975482], bearing: 27.44 }
  for (const [file, detail, maxT, maxB] of [['rostock-eishalle.glb', false, 5000, 250 * 1024], ['rostock-eishalle.detail.glb', true, 40000, 1536 * 1024]] as [string, boolean, number, number][]) {
    const used = build(detail).filter((l) => l.part.triangles > 0)
    let tris = used.reduce((s, l) => s + l.part.triangles, 0)
    tris += closeUp(used, roomFor(tris, maxT, writeGlb('Eishalle Rostock', used, extras).length, maxB))
    if (tris > maxT || used.length > materialLimit(used.map((l) => l.material.name), detail)) throw new Error(`${file}: ${tris} triangles, ${used.length} materials`)
    const glb = writeGlb('Eishalle Rostock', used, extras)
    if (glb.length > maxB) throw new Error(`${file}: ${glb.length} bytes`)
    await Bun.write(new URL(`../models/${file}`, import.meta.url), glb)
    console.log(`${file}: ${tris} triangles, ${glb.length} bytes (${used.map((l) => `${l.material.name} ${l.part.triangles}`).join(', ')})`)
  }
}
