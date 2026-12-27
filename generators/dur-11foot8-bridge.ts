/**
 * The 11-foot-8 Bridge (Norfolk Southern-Gregson Street Overpass, "the Can
 * Opener"), Durham, North Carolina, as it has stood since it was raised to
 * 12 ft 4 in in October 2019. Original procedural geometry, CC0-1.0.
 *
 *   bun generators/dur-11foot8-bridge.ts
 *
 * Writes the low model and, from the same massing, the detail model.
 * x runs along the track to the east-south-east (azimuth 124.2), y across it
 * to the north-north-east, the side the traffic comes from; bearing 34.2.
 * z = 0 is Gregson Street under the bridge. The origin is the middle of OSM
 * way/515431845, which lies 1-2 m south-west of the structure: the aerials
 * put the track at y = 1.15 and the walkway's edge at y = 3.95.
 *
 * SIGNS, beyond STYLE.md "Famous signs" at the owner's request (December
 * 2026): the two 12'-4" clearance signs, the striped boards on the crash
 * beam's posts and the signal arm with its blank-out sign OVERHEIGHT MUST
 * TURN. All are traced from photos of today's bridge. In reality the
 * blank-out sign lights only for a tall truck; it is drawn lit, because
 * dark it says nothing. The signal arm over Peabody Street, the pedestrian
 * signals, street-name signs and utility poles are not modelled.
 *
 * HEIGHTS (no lidar covers Durham; metres over the road):
 *   published: sign clearance 12 ft 4 in = 3.76 (Wikipedia); physical
 *     clearance 12 ft 8 in = 3.86 (OSM maxheight:physical, from a video by
 *     the 11foot8 camera owner). The crash beam's underside is set to 3.86.
 *   camera fit: four photos (two of 2015, two of 2025) solved together on the
 *     aerial's crash beam and walkway. Beam underside 3.72-3.84, walkway edge
 *     4.97-5.02, girder underside 3.8-4.0, rail posts to 6.06-6.20; +/- 0.2.
 *   check: USGS 3DEP bare earth reads the road at 117.6 and the embankment
 *     tops at 122.5-122.7 (NAVD88), so the track bed is 4.9-5.1 over the road.
 *   TRACK: tie tops 4.98, rail tops 5.15, +/- 0.2.
 * PLAN: NC OneMap orthophotos (2020-23 and latest); +/- 0.3 m. Rail-post
 *   spacing, piers, posts, signs and mast from the camera fit, +/- 0.3 m.
 * TERRAIN: the map has only 5 m terrain here, which smooths the bank over the
 *   foot of the west pier and buries the top of its steel shoe (0.8 m high).
 *   The road beneath is level in the photos, so the shoe keeps its height.
 * ESTIMATED: abutment faces below the ground line, the bridge seats, the
 *   south ends of the piers (one 2015 photo), rail and tie sizes (standard).
 *
 * PHOTOS (evidence):
 *   PXL_20250302_175521250, _175457531, _175419339, _175618236 and
 *     PXL_20250303_214744482, joelogon, CC BY-SA 2.0,
 *     https://www.flickr.com/photos/joelogon/54373454336/ (54372578322,
 *     54373694363, 54373694313, 54372578217)
 *   12foot4.png, Jürgen Henn (11foot8.com), CC BY 3.0,
 *     https://commons.wikimedia.org/wiki/File:12foot4.png
 *   Durham--Gregson Street Guillotine 01, 02, 03.jpg (August 2015, before the
 *     raising: structure only), WashuOtaku, CC BY-SA 4.0,
 *     https://commons.wikimedia.org/wiki/File:Durham--Gregson_Street_Guillotine_01.jpg
 *   NC OneMap orthoimagery, free and unrestricted use.
 */
import { Part, writeGlb, type V3 } from './mesh'
import { finish } from './palette'
import { Pen, strokes, type Pt } from './lettering'
import { rod, tube } from './bridge-kit'

type Faces = { top?: boolean; bottom?: boolean; w?: boolean; e?: boolean; s?: boolean; n?: boolean }

/** An axis-aligned box; faces set to false are left out. */
export function box(p: Part, x0: number, x1: number, y0: number, y1: number, z0: number, z1: number, f: Faces = {}) {
  const a: V3 = [x0, y0, z0], b: V3 = [x1, y0, z0], c: V3 = [x1, y1, z0], d: V3 = [x0, y1, z0]
  const A: V3 = [x0, y0, z1], B: V3 = [x1, y0, z1], C: V3 = [x1, y1, z1], D: V3 = [x0, y1, z1]
  if (f.s !== false) p.quad(a, b, B, A)
  if (f.e !== false) p.quad(b, c, C, B)
  if (f.n !== false) p.quad(c, d, D, C)
  if (f.w !== false) p.quad(d, a, A, D)
  if (f.top !== false) p.quad(A, B, C, D)
  if (f.bottom !== false) p.quad(d, c, b, a)
}

/** Sans capitals, cap height 1: centre-lines and advance width. `n` is the segments in a half bowl. */
export function glyph(ch: string, n: number): { pen: Pen; w: number } {
  const p = new Pen(), T = 1, r = 0.24
  const at = (w: number) => ({ pen: p, w })
  switch (ch) {
    case 'A': p.moveTo([0, 0]).lineTo([0.29, T]).lineTo([0.58, 0]); p.moveTo([0.11, 0.32]).lineTo([0.47, 0.32]); return at(0.58)
    case 'D': p.moveTo([0, 0]).lineTo([0, T]).lineTo([0.18, T]).cubicTo([0.6, T], [0.6, 0], [0.18, 0], n + 2).lineTo([0, 0]); return at(0.5)
    case 'E': p.moveTo([0.42, T]).lineTo([0, T]).lineTo([0, 0]).lineTo([0.42, 0]); p.moveTo([0, 0.52]).lineTo([0.36, 0.52]); return at(0.42)
    case 'G': p.moveTo([0.48, 0.76]).quadTo([0.45, T], [r, T], n).quadTo([0, T], [0, 0.72], n).lineTo([0, 0.28]).quadTo([0, 0], [r, 0], n).quadTo([0.49, 0], [0.49, 0.3], n).lineTo([0.49, 0.46]).lineTo([0.27, 0.46]); return at(0.49)
    case 'H': p.moveTo([0, 0]).lineTo([0, T]); p.moveTo([0.48, 0]).lineTo([0.48, T]); p.moveTo([0, 0.52]).lineTo([0.48, 0.52]); return at(0.48)
    case 'I': p.moveTo([0, 0]).lineTo([0, T]); return at(0)
    case 'M': p.moveTo([0, 0]).lineTo([0, T]).lineTo([0.31, 0.12]).lineTo([0.62, T]).lineTo([0.62, 0]); return at(0.62)
    case 'N': p.moveTo([0, 0]).lineTo([0, T]).lineTo([0.49, 0]).lineTo([0.49, T]); return at(0.49)
    case 'O': p.moveTo([0, 0.7]).quadTo([0, T], [0.25, T], n).quadTo([0.5, T], [0.5, 0.7], n).lineTo([0.5, 0.3]).quadTo([0.5, 0], [0.25, 0], n).quadTo([0, 0], [0, 0.3], n).lineTo([0, 0.7]); return at(0.5)
    case 'R': p.moveTo([0, 0]).lineTo([0, T]).lineTo([0.26, T]).cubicTo([0.54, T], [0.54, 0.48], [0.26, 0.48], n + 1).lineTo([0, 0.48]); p.moveTo([0.24, 0.48]).lineTo([0.48, 0]); return at(0.48)
    case 'S': p.moveTo([0.45, 0.78]).cubicTo([0.42, 1.06], [0.02, 1.08], [0.02, 0.75], n + 2).cubicTo([0.02, 0.45], [0.47, 0.58], [0.47, 0.26], n + 2).cubicTo([0.47, -0.08], [0, -0.07], [0, 0.24], n + 2); return at(0.47)
    case 'T': p.moveTo([0, T]).lineTo([0.48, T]); p.moveTo([0.24, T]).lineTo([0.24, 0]); return at(0.48)
    case 'U': p.moveTo([0, T]).lineTo([0, 0.27]).quadTo([0, 0], [r, 0], n).quadTo([0.48, 0], [0.48, 0.27], n).lineTo([0.48, T]); return at(0.48)
    case 'V': p.moveTo([0, T]).lineTo([0.27, 0]).lineTo([0.54, T]); return at(0.54)
  }
  throw new Error(`no glyph ${ch}`)
}

/** A line of capitals from u = 0; `gap` is the clear space between letters' centre-lines. */
export function line(text: string, gap: number, space: number, n: number): { paths: Pt[][]; w: number } {
  const all = new Pen()
  let u = 0
  for (const ch of text) {
    if (ch === ' ') { u += space - gap; continue }
    const g = glyph(ch, n)
    all.add(g.pen, u)
    u += g.w + gap
  }
  return { paths: all.paths, w: u - gap }
}

/** Letter strokes; with `flat` only the faces toward the reader. */
export function letters(part: Part, paths: Pt[][], width: number, depth: number, place: (u: number, v: number, w: number) => V3, flat: boolean) {
  if (!flat) return strokes(part, paths, { width, depth, place })
  const t = new Part()
  strokes(t, paths, { width, depth, place })
  const o = place(0, 0, 0), f = place(0, 0, 1), q = Math.hypot(f[0] - o[0], f[1] - o[1], f[2] - o[2]), d = [(f[0] - o[0]) / q, (f[2] - o[2]) / q, -(f[1] - o[1]) / q]
  for (let i = 0; i < t.pos.length; i += 9) {
    if (t.nrm[i] * d[0] + t.nrm[i + 1] * d[1] + t.nrm[i + 2] * d[2] < 0.9) continue
    part.pos.push(...t.pos.slice(i, i + 9))
    part.nrm.push(...t.nrm.slice(i, i + 9))
    part.uv.push(...t.uv.slice((i / 9) * 6, (i / 9) * 6 + 6))
  }
}

const W = -15.05, E = 13.1 // backs of the two abutments' faces, on the track
const PIERS = [4.3, -6.0], POSTS = [4.55, -5.95]
const GIRDER = 3.98, TIE = 4.72, DECK = 4.98
const BEAM = [-7.0, 5.65, 5.18, 5.56, 3.86, 4.22] // x0 x1 y0 y1 z0 z1
const RAILPOSTS = [12.9, 9.9, 7.5, 4.8, 3.05, 0.25, -2.4, -5.17, -6.8, -9.45, -11.75, -14.75]

function build(fine: boolean) {
  const steel = new Part(), stone = new Part(), yellow = new Part(), black = new Part(), metal = new Part(), neon = new Part()

  // Abutments: a wall across the track whose ends step down with the bank, and a seat under the girders.
  for (const [x0, x1, s0, s1] of [[E - 0.4, E + 0.45, E - 1.5, E - 0.4], [W - 0.4, W + 0.4, W + 0.4, W + 1.5]]) {
    const prof: [number, number][] = [[-3.6, 3.6], [-1.3, DECK - 0.02], [4.1, DECK - 0.02], [5.7, 3.7]]
    for (let i = 0; i < 3; i++) {
      const [a, za] = prof[i], [b, zb] = prof[i + 1]
      stone.quad([x0, a, za], [x1, a, za], [x1, b, zb], [x0, b, zb])
      stone.quad([x1, a, 0], [x1, b, 0], [x1, b, zb], [x1, a, za])
      stone.quad([x0, b, 0], [x0, a, 0], [x0, a, za], [x0, b, zb])
    }
    stone.quad([x0, -3.6, 0], [x1, -3.6, 0], [x1, -3.6, 3.6], [x0, -3.6, 3.6])
    stone.quad([x1, 5.7, 0], [x0, 5.7, 0], [x0, 5.7, 3.7], [x1, 5.7, 3.7])
    box(stone, s0, s1, -1, 3.6, 0, GIRDER - 0.02, { bottom: false, [x0 > 0 ? 'e' : 'w']: false })
  }

  // Piers with rounded ends and a cap.
  const seg = fine ? 8 : 4
  const oval = (cx: number, r: number, z: number): V3[] => {
    const out: V3[] = []
    for (let i = 0; i <= seg; i++) out.push([cx + r * Math.cos((Math.PI * i) / seg), 3.05 + r * Math.sin((Math.PI * i) / seg), z])
    for (let i = 0; i <= seg; i++) out.push([cx - r * Math.cos((Math.PI * i) / seg), -1.05 - r * Math.sin((Math.PI * i) / seg), z])
    return out
  }
  for (const c of PIERS) {
    stone.loft([oval(c, 0.57, 0), oval(c, 0.53, 3.5)])
    stone.cap(oval(c, 0.68, 3.5), false)
    stone.loft([oval(c, 0.68, 3.5), oval(c, 0.68, 3.88), oval(c, 0.6, GIRDER - 0.02)])
    stone.cap(oval(c, 0.6, GIRDER - 0.02), true)
  }

  // Girders, ties, rails, walkway.
  const w0 = W + 0.4, e0 = E - 0.4
  if (fine) {
    for (const [y, out] of [[0.1, -1], [2.25, 1]]) {
      box(steel, w0, e0, y - 0.05, y + 0.05, GIRDER, TIE, { top: false, bottom: false, e: false, w: false })
      box(steel, w0, e0, y - 0.2, y + 0.2, GIRDER, GIRDER + 0.05, { e: false, w: false })
      box(steel, w0, e0, y - 0.2, y + 0.2, TIE - 0.05, TIE, { top: false, e: false, w: false })
      for (let x = w0 + 0.5; x < e0; x += 1.17) box(steel, x - 0.04, x + 0.04, out < 0 ? y - 0.16 : y + 0.05, out < 0 ? y - 0.05 : y + 0.16, GIRDER + 0.05, TIE - 0.05, { top: false, bottom: false, [out < 0 ? 'n' : 's']: false })
    }
    box(steel, w0, e0, 0.3, 2.05, GIRDER + 0.1, GIRDER + 0.16, { e: false, w: false, n: false, s: false, top: false })
    for (let x = w0 + 0.2; x < e0; x += 0.52) box(steel, x - 0.12, x + 0.12, -0.35, 2.65, TIE, DECK, { bottom: true })
    box(steel, w0, e0, -0.3, 2.6, TIE + 0.02, TIE + 0.06, { e: false, w: false, n: false, s: false })
  } else {
    box(steel, w0, e0, -0.1, 2.45, GIRDER, TIE + 0.02, { top: false, e: false, w: false })
    box(steel, w0, e0, -0.35, 2.65, TIE, DECK, { e: false, w: false })
  }
  for (const y of [0.43, 1.87]) box(steel, W, E, y - (fine ? 0.04 : 0.07), y + (fine ? 0.04 : 0.07), DECK, 5.15, { bottom: false })
  box(metal, W, E, 2.66, 3.9, DECK - 0.08, DECK, { n: false })
  box(steel, W, E, 3.86, 3.95, DECK - 0.2, DECK + 0.06)
  for (const [i, x] of RAILPOSTS.entries()) {
    const h = fine ? 0.045 : 0.07
    box(metal, x - h, x + h, 3.95, 3.95 + 2 * h, DECK - 0.15, 6.15, { bottom: fine, s: true })
    if (!fine || i === 0 || i === RAILPOSTS.length - 1) continue
    // Brackets: under the walkway, and on the south side holding the kerb angle clear of the ties.
    rod(steel, [x, 2.4, GIRDER + 0.12], [x, 3.88, DECK - 0.14], 0.05, 4)
    rod(steel, [x, -0.05, GIRDER + 0.12], [x, -0.72, DECK + 0.02], 0.05, 4)
  }
  if (fine) {
    for (const z of [5.6, 6.05]) rod(metal, [W + 0.3, 4.0, z], [E - 0.2, 4.0, z], 0.02, 3)
    box(steel, w0, e0, -0.8, -0.68, DECK, DECK + 0.14)
  }

  // The crash beam: a wide-flange section on its side, on two pipe posts braced back to the piers.
  const [bx0, bx1, by0, by1, bz0, bz1] = BEAM
  if (fine) {
    box(yellow, bx0, bx1, by1 - 0.05, by1, bz0, bz1)
    box(yellow, bx0, bx1, by0, by0 + 0.05, bz0, bz1)
    box(yellow, bx0, bx1, by0 + 0.05, by1 - 0.05, (bz0 + bz1) / 2 - 0.03, (bz0 + bz1) / 2 + 0.03, { s: false, n: false })
  } else box(yellow, bx0, bx1, by0, by1, bz0, bz1)
  for (const [i, x] of POSTS.entries()) {
    const r = 0.17, y = 5.37, sides = fine ? 12 : 6
    tube(black, [[x, y, 0], [x, y, bz0]], r, sides)
    if (fine) box(black, x - 0.3, x + 0.3, by0 - 0.04, by1 + 0.04, bz0 - 0.06, bz0 - 0.01)
    // The brace and the steel shoe on the pier's nose.
    const p = PIERS[i], q: [number, number, number][] = [[x, 5.3, 3.62], [p, 3.6, 0.55]], h = 0.13
    black.quad([q[0][0] + h, 5.42, 3.62], [q[1][0] + h, 3.85, 0.1], [q[1][0] - h, 3.85, 0.1], [q[0][0] - h, 5.42, 3.62])
    black.quad([q[0][0] - h, 5.1, 3.62], [q[1][0] - h, 3.5, 0.1], [q[1][0] + h, 3.5, 0.1], [q[0][0] + h, 5.1, 3.62])
    black.quad([q[0][0] + h, 5.1, 3.62], [q[1][0] + h, 3.5, 0.1], [q[1][0] + h, 3.85, 0.1], [q[0][0] + h, 5.42, 3.62])
    black.quad([q[0][0] - h, 5.42, 3.62], [q[1][0] - h, 3.85, 0.1], [q[1][0] - h, 3.5, 0.1], [q[0][0] - h, 5.1, 3.62])
    const shoe = (z: number): V3[] => Array.from({ length: 7 }, (_, k) => [p + 0.62 * Math.cos((Math.PI * k) / 6), 3.05 + 0.62 * Math.sin((Math.PI * k) / 6), z] as V3)
    const [s0, s1] = [shoe(0), shoe(0.8)]
    for (let k = 0; k < 6; k++) black.quad(s0[k], s0[k + 1], s1[k + 1], s1[k])
    black.cap(s1, true)
    // Striped board, its stripes falling toward the roadway.
    const bw = 0.16, b0 = 0.95, b1 = 2.1, by = 5.6, inner = x > 0 ? -1 : 1
    box(black, x - bw, x + bw, 5.5, by, b0, b1)
    const n = fine ? 5 : 3, step = (b1 - b0 + 0.32) / n
    for (let k = 0; k < n; k++) {
      // Stripe between two lines z = c + s (x - centre), clipped to the board.
      const lo = b0 - 0.16 + k * step + step * 0.25, hi = lo + step * 0.5
      const poly: Pt[] = [[-bw, lo + (-bw) * -inner], [bw, lo + bw * -inner], [bw, hi + bw * -inner], [-bw, hi + (-bw) * -inner]]
      const cut = clip(clip(poly, b0 + 0.01, 1), b1 - 0.01, -1)
      for (let m = 1; m < cut.length - 1; m++) yellow.tri(...([cut[0], cut[m + 1], cut[m]].map(([u, z]) => [x + u, by + 0.012, z]) as [V3, V3, V3]))
    }
  }

  // Clearance signs, 36 in diamonds, on posts in front of the bridge.
  for (const [x, y, z] of [[5.16, 8.48, 2.42], [-5.68, 9.69, 2.36]]) diamond(x, y, z)
  function diamond(x: number, y: number, z: number) {
    const D = 1.25 // corner to corner, over the rounded corners
    // Seen from the traffic, the reader's right is -x. Both signs are turned about 18 degrees toward +x.
    const c18 = Math.cos(0.32), s18 = Math.sin(0.32)
    const at = (w0: number) => (u: number, v: number, w: number): V3 => [x - u * D * c18 + (w0 + w) * s18, y + u * D * s18 + (w0 + w) * c18, z + v * D]
    const ring = (h: number): Pt[] => {
      const c = fine ? 0.045 : 0.03, o: Pt[] = []
      for (const [a, b] of [[1, 0], [0, 1], [-1, 0], [0, -1]]) o.push([a * (h - c) + b * c, b * (h - c) - a * c], [a * (h - c) - b * c, b * (h - c) + a * c])
      return o
    }
    const front = (part: Part, pts: Pt[], w: number) => {
      for (let k = 1; k < pts.length - 1; k++) part.tri(at(w)(...pts[0], 0), at(w)(...pts[k], 0), at(w)(...pts[k + 1], 0))
    }
    const R = ring(0.5)
    front(yellow, R, 0.02)
    for (let k = 1; k < R.length - 1; k++) metal.tri(at(-0.02)(...R[0], 0), at(-0.02)(...R[k + 1], 0), at(-0.02)(...R[k], 0))
    for (let k = 0; k < R.length; k++) { const a = R[k], b = R[(k + 1) % R.length]; yellow.quad(at(-0.02)(...a, 0), at(-0.02)(...b, 0), at(0.02)(...b, 0), at(0.02)(...a, 0)) }
    const P = at(0.03), arrow = (s: number): Pt[] => [[0, 0.42 * s], [-0.155, 0.235 * s], [-0.06, 0.262 * s], [-0.06, 0.165 * s], [0.06, 0.165 * s], [0.06, 0.262 * s], [0.155, 0.235 * s]]
    for (const s of [1, -1]) {
      const a = arrow(s), put = (i: number, j: number, k: number) => s > 0 ? black.tri(P(...a[i], 0), P(...a[j], 0), P(...a[k], 0)) : black.tri(P(...a[i], 0), P(...a[k], 0), P(...a[j], 0))
      put(0, 1, 2); put(0, 2, 5); put(0, 5, 6); put(2, 3, 4); put(2, 4, 5)
    }
    if (fine) {
      const b = ring(0.462)
      letters(black, [[...b, b[0]]], 0.016, 0.002, at(0.026), true)
    }
    const n = fine ? 6 : 3, t = 0.107, b = -0.137, pen = new Pen(), ticks = new Pen()
    pen.moveTo([-0.288, 0.056]).lineTo([-0.245, t - 0.024]).lineTo([-0.245, b])                                       // 1
    pen.moveTo([-0.2, 0.04]).cubicTo([-0.19, t + 0.022], [-0.072, t + 0.02], [-0.076, 0.032], n + 1).quadTo([-0.08, -0.012], [-0.198, b + 0.022], 2).lineTo([-0.062, b + 0.022]) // 2
    pen.moveTo([0.018, -0.02]).lineTo([0.11, -0.02])                                                                 // -
    pen.moveTo([0.28, -0.072]).lineTo([0.14, -0.072]).lineTo([0.236, t - 0.012]).lineTo([0.236, b])                  // 4
    for (const u of [-0.01, 0.312, 0.356]) ticks.moveTo([u, 0.105]).lineTo([u, 0.045])                               // ' and "
    letters(black, ticks.paths, 0.03, 0.002, P, true)
    letters(black, pen.paths, 0.044, 0.002, P, true)
    box(metal, x - 0.03, x + 0.03, y - 0.09, y - 0.03, 0, z + 0.35, { bottom: false })
  }

  // The signal arm with the blank-out sign that a tall truck sets off.
  const mast: V3 = [9.4, 11.3, 0]
  const arm = (x: number): number => 11.3 + ((9.4 - x) / 10.9) * 1.1
  tube(metal, [mast, [9.4, 11.3, 6.95]], 0.17, fine ? 10 : 5)
  const ms = fine ? 10 : 5
  metal.cap(Array.from({ length: ms }, (_, k) => [9.4 - 0.17 * Math.sin((2 * Math.PI * k) / ms), 11.3 + 0.17 * Math.cos((2 * Math.PI * k) / ms), 6.95] as V3), true)
  tube(metal, [[9.4, 11.3, 6.02], [-4.0, arm(-4), 6.1]], 0.1, fine ? 8 : 4)
  box(metal, -4.03, -3.99, arm(-4) - 0.11, arm(-4) + 0.11, 5.99, 6.21, { e: false })
  box(stone, 8.95, 9.85, 10.85, 11.75, 0, 0.35, { bottom: false })
  const sx = -1.55, sy = arm(sx) + 0.13, sh = 0.56, sw = 1.2, sz = 6.12
  box(yellow, sx - sw, sx + sw, sy, sy + 0.2, sz - sh, sz + sh)
  box(black, sx - sw + 0.05, sx + sw - 0.05, sy + 0.2, sy + 0.23, sz - sh + 0.05, sz + sh - 0.05, { s: false })
  for (const [text, base] of [['OVERHEIGHT', 0.09], ['MUST TURN', -0.43]] as const) {
    const cap = 0.33, l = line(text, 0.2, 0.42, fine ? 4 : 2), scale = Math.min(cap, 2.02 / l.w), left = (l.w * scale) / 2
    letters(neon, l.paths, fine ? 0.115 : 0.14, 0.02, (u, v, w) => [sx + left - u * scale, sy + 0.235 + w, sz + base + v * cap], true)
  }
  for (const x of [0.45, -3.55]) {
    const y = arm(x) + 0.12
    box(yellow, x - 0.17, x + 0.17, y, y + 0.22, 5.6, 6.65)
    for (const z of [5.78, 6.12, 6.46]) {
      const N = fine ? 10 : 4, r = fine ? 0.13 : 0.15
      for (let k = 1; k < N - 1; k++) {
        const c = (i: number): V3 => [x - r * Math.cos((2 * Math.PI * i) / N + 0.785), y + 0.235, z + r * Math.sin((2 * Math.PI * i) / N + 0.785)]
        black.tri(c(0), c(k), c(k + 1))
      }
    }
  }

  return [
    { part: steel, material: finish('bridge-steel', 0x8a7565) },
    { part: stone, material: finish('pier-concrete', 0xdfd5c0) },
    { part: yellow, material: finish('crash-yellow', 0xf2b32a) },
    { part: black, material: finish('sign-black', 0x3f444b) },
    { part: metal, material: finish('galvanised', 0xb4b8ba) },
    { part: neon, material: finish('neon-overheight', 0xf6f7f2) },
  ]
}

/** Keep the part of a convex polygon above (s = 1) or below (s = -1) a height. */
function clip(poly: Pt[], z: number, s: number): Pt[] {
  const out: Pt[] = []
  for (let i = 0; i < poly.length; i++) {
    const a = poly[i], b = poly[(i + 1) % poly.length], da = (a[1] - z) * s, db = (b[1] - z) * s
    if (da >= 0) out.push(a)
    if (da * db < 0) out.push([a[0] + ((b[0] - a[0]) * da) / (da - db), z])
  }
  return out
}

if (import.meta.main) {
  for (const fine of [false, true]) {
    const parts = build(fine), triangles = parts.reduce((s, { part }) => s + part.triangles, 0)
    const glb = writeGlb('11-foot-8 Bridge', parts, { license: 'CC0-1.0', frame: 'Y up, -Z north, +X east, metres, origin at ground', bearing: 34.2 })
    const file = `dur-11foot8-bridge${fine ? '.detail' : ''}.glb`
    await Bun.write(new URL(`../models/${file}`, import.meta.url), glb)
    console.log(`${file}: ${triangles} triangles, ${glb.length} bytes; ${parts.map(p => `${p.material.name} ${p.part.triangles}`).join(', ')}`)
  }
}
