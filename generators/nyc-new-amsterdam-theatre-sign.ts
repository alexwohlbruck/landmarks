/**
 * The New Amsterdam Theatre's vertical sign and marquee, 214 West 42nd
 * Street, Times Square, Manhattan (theatre 1903, Herts & Tallant; the
 * streamlined pylon, clock and marquee from its 1937 turn to films, repaired
 * with the theatre for Disney in 1997). Signage only. Procedural, CC0-1.0.
 *   bun generators/nyc-new-amsterdam-theatre-sign.ts
 *
 * What makes it itself (photos below):
 * 1. a tall cream pylon standing on the marquee, flat-sided at the wall and
 *    a half cylinder with a domed shoulder toward the street;
 * 2. AMSTERDAM stacked down both sides, white channel letters with a red
 *    tube inside, and a small white NEW beside the first A, on the wall side;
 * 3. nine chrome bands with a pair of white tubes round the cylinder, one
 *    beside each letter; the second runs on across the flat side;
 * 4. a square two-faced clock on top, 12, 3, 6 and 9 with stars between, and
 *    a fluted front over a chrome collar;
 * 5. the marquee, wider at the wall than at the street, its three faces LED
 *    screens between two bands of chasing bulbs, hung on two rods.
 *
 * Lettering: the exception of STYLE.md's "Famous signs", and of the user's
 * sign rework (2026-12-26). The letters were traced on both faces from w45
 * and o01, flattened through their fitted cameras: 0.78 m capitals 1.05 m
 * apart. What the screens show changes, so they stay one blank lit colour.
 *
 * Night (n23, n14): the tubes in the letters glow red, their white edges,
 * NEW and the bands white, the dial warm; the shaft is washed by coloured
 * floods that change (green and violet in n23), drawn as plain floodlight.
 *
 * Frame: authored x, y, z with z up, facing -y with the reader's right along
 * +x; bearing 208.55 turns the face to 28.55 (NNE) and +x to WNW. The origin
 * is on the theatre's 42nd Street wall (OSM way/266143344) at the middle of
 * the marquee; the wall is y = 0 and the building y > 0. OSM maps the
 * marquee as a roof, way/591988931, which this model replaces.
 *
 * Measured by a joint fit of three cameras (w45, w55, o01; 47 points, most
 * within 5 px) held to the OSM plan and the 2014 USGS lidar (rim 6.4 to 6.6,
 * clock top 19.5 m); each about +-0.15 m:
 * - marquee 7.2 m wide at the wall, 5.8 m at the street, 5.8 m deep; 3.78 to
 *   6.45 m, the screens 4.19 to 6.09 m (the old model: a 7.4 m box, 4.4 to
 *   7.0 m);
 * - pylon on the marquee's middle line, 1.2 m thick, its cylinder's centre
 *   2.26 m off the wall, to 17.1 m (old: 1.6 m to the east, 1.4 m thick);
 * - clock 17.4 to 19.35 m and 0.6 m thick (w58; old: 1.6 m), its case 1.85 m square; the A's top at 17.15 m.
 * Estimated: the entrance under the marquee, the spacing of the bulbs
 * (sparser than the real ones), the depth of the letters' channels.
 *
 * Metal: only the chrome bands, the clock's case and its collar, which o01 and w45 show
 * mirroring the street. The pylon is painted, the marquee's frame is dull.
 *
 * Photos (Wikimedia Commons; EVIDENCE):
 * - w45, w55, w58 "W 42 St Dec 2021 45.jpg" (55, 58), Epicgenius, CC BY-SA 4.0.
 *   https://commons.wikimedia.org/wiki/File:W_42_St_Dec_2021_45.jpg
 *   https://commons.wikimedia.org/wiki/File:W_42_St_Dec_2021_55.jpg
 *   https://commons.wikimedia.org/wiki/File:W_42_St_Dec_2021_58.jpg
 * - o01 "Times Sq Oct 2021 01.jpg", Epicgenius, CC BY-SA 4.0.
 *   https://commons.wikimedia.org/wiki/File:Times_Sq_Oct_2021_01.jpg
 * - n23 "The New Amsterdam (52766994176).jpg", Eden, Janine and Jim, CC BY
 *   2.0, March 2023: the newest open photo of the sign.
 *   https://commons.wikimedia.org/wiki/File:The_New_Amsterdam_(52766994176).jpg
 * - n14 "Times Square after dark sign 3.jpg", The All-Nite Images, CC BY-SA
 *   2.0. https://commons.wikimedia.org/wiki/File:Times_Square_after_dark_sign_3.jpg
 *
 * Doubts: a neon-history blog (nyneon.blogspot.com, 29 December 2023) says
 * the tubes are now LED imitations; the letters look the same in n23. The
 * show boards beside the marquee belong to the shop next door and are left out.
 */
import { Part, writeGlb, type V3 } from './mesh'
import { finish } from './palette'
import { Pen, strokes } from './lettering'
import { outlines, type Pt } from './outline-letters'
import { box, face, strut, wall } from './nyc-two-times-square-signs'

const ID = 'nyc-new-amsterdam-theatre-sign'
const FRONT = wall([0, 0], [1, 0]) // s = x, d = out toward the street, -y

// Marquee plan, grown by o: the wall end 7.2 m wide, the street end 5.8 m.
const YB = -0.1, YF = -5.8, WW = 3.6, WF = 2.9
const plan = (o: number): Pt[] => [[-WF - o, YF - o], [WF + o, YF - o], [WW + o, YB], [-WW - o, YB]] // counter-clockwise from above
const up = (r: Pt[], z: number): V3[] => r.map(([x, y]) => [x, y, z])
/** The three outer sides, each left to right for a reader in front: from, to, outward normal. */
const sides = (o: number) => {
  const [a, b, c, d] = plan(o)
  return ([[d, a], [a, b], [b, c]] as [Pt, Pt][]).map(([p, q]) => {
    const l = Math.hypot(q[0] - p[0], q[1] - p[1])
    return { p, q, l, n: [(q[1] - p[1]) / l, (p[0] - q[0]) / l, 0] as V3 }
  })
}

// Pylon: half thickness T, the cylinder's centre YC.
const T = 0.6, YC = -2.26, LETTER = T + 0.06
/** The pylon's outline grown by o, from the wall round the street end; counter-clockwise from above. */
const shaft = (o: number, n: number, y1 = YB): Pt[] => [[-T - o, y1], ...Array.from({ length: n + 1 }, (_, i): Pt => {
  const a = Math.PI + (i / n) * Math.PI
  return [(T + o) * Math.cos(a), YC + (T + o) * Math.sin(a)]
}), [T + o, y1]]

/** Capitals one high with strokes 0.25 wide: centre-lines, and the letter's width (traced on w45 and o01). */
const G: Record<string, [number, (p: Pen) => unknown]> = {
  A: [0.94, (p) => { p.moveTo([0.12, 0]).lineTo([0.47, 0.77]).lineTo([0.82, 0]); p.moveTo([0.24, 0.29]).lineTo([0.7, 0.29]) }],
  M: [1.02, (p) => p.moveTo([0.1, 0]).lineTo([0.21, 0.78]).lineTo([0.51, 0.27]).lineTo([0.81, 0.78]).lineTo([0.92, 0])],
  S: [0.86, (p) => p.moveTo([0.84, 0.875]).lineTo([0.36, 0.875]).cubicTo([0.04, 0.875], [0.04, 0.5], [0.36, 0.5], 6).lineTo([0.5, 0.5]).cubicTo([0.82, 0.5], [0.82, 0.125], [0.5, 0.125], 6).lineTo([0.02, 0.125])],
  T: [0.86, (p) => { p.moveTo([0, 0.875]).lineTo([0.86, 0.875]); p.moveTo([0.43, 0.875]).lineTo([0.43, 0]) }],
  E: [0.8, (p) => { p.moveTo([0.8, 0.875]).lineTo([0.125, 0.875]).lineTo([0.125, 0.125]).lineTo([0.8, 0.125]); p.moveTo([0.125, 0.5]).lineTo([0.72, 0.5]) }],
  R: [0.88, (p) => { p.moveTo([0.125, 0]).lineTo([0.125, 0.875]).lineTo([0.5, 0.875]).cubicTo([0.84, 0.875], [0.84, 0.43], [0.5, 0.43], 6).lineTo([0.125, 0.43]); p.moveTo([0.46, 0.43]).lineTo([0.76, 0]) }],
  D: [0.88, (p) => p.moveTo([0.125, 0.125]).lineTo([0.125, 0.875]).lineTo([0.42, 0.875]).cubicTo([0.86, 0.875], [0.86, 0.125], [0.42, 0.125], 8).lineTo([0.125, 0.125])],
}
/** NEW: narrow capitals one high. */
const NEW: Record<string, [number, (p: Pen) => unknown]> = {
  N: [0.56, (p) => p.moveTo([0.09, 0]).lineTo([0.09, 1]).lineTo([0.47, 0]).lineTo([0.47, 1])],
  E: [0.5, (p) => { p.moveTo([0.5, 0.91]).lineTo([0.09, 0.91]).lineTo([0.09, 0.09]).lineTo([0.5, 0.09]); p.moveTo([0.09, 0.5]).lineTo([0.44, 0.5]) }],
  W: [0.78, (p) => p.moveTo([0.08, 1]).lineTo([0.2, 0]).lineTo([0.39, 0.8]).lineTo([0.58, 0]).lineTo([0.7, 1])],
}
/** The numerals, one high, and where they stand on the dial: they turn with the hour. */
const TWELVE = (p: Pen) => { p.moveTo([0.1, 0]).lineTo([0.1, 1]); p.moveTo([0.34, 0.74]).cubicTo([0.36, 1.08], [0.86, 1.04], [0.84, 0.7], 5).cubicTo([0.82, 0.45], [0.42, 0.3], [0.34, 0.06], 4).lineTo([0.86, 0.06]) }
const THREE = (p: Pen) => p.moveTo([0.05, 0.85]).cubicTo([0.2, 1.06], [0.62, 1.04], [0.6, 0.76], 5).cubicTo([0.58, 0.56], [0.4, 0.53], [0.25, 0.53], 3).cubicTo([0.46, 0.53], [0.66, 0.46], [0.64, 0.26], 4).cubicTo([0.62, -0.05], [0.15, -0.06], [0.02, 0.16], 5)
const SIX = (p: Pen) => p.moveTo([0.56, 0.98]).cubicTo([0.28, 0.86], [0.06, 0.55], [0.05, 0.3], 5).cubicTo([0.05, -0.08], [0.62, -0.08], [0.62, 0.28], 6).cubicTo([0.62, 0.6], [0.14, 0.62], [0.06, 0.34], 6)
const NINE = (p: Pen) => { SIX(p); for (const q of p.paths) for (const v of q) { v[0] = 0.67 - v[0]; v[1] = 1 - v[1] } }
const STAR: Pt[] = Array.from({ length: 10 }, (_, i) => { const a = Math.PI / 2 + (i * Math.PI) / 5, r = i % 2 ? 0.4 : 1; return [r * Math.cos(a), r * Math.sin(a)] })

const WORD = 'AMSTERDAM', CAP = 0.78, PITCH = 1.05, TOP = 17.17 // the A's top; letters centred 1.55 m off the wall
const BANDS = [16.2, 15.35, 14.65, 13.85, 12.85, 11.8, 10.8, 9.75, 8.72] // read on both flattened faces

export function build(det: boolean) {
  const red = new Part(), white = new Part(), pylon = new Part(), dark = new Part(), screen = new Part(), bulb = new Part()
  const edge = new Part(), chrome = new Part(), dial = new Part(), door = new Part(), lamp = new Part()
  const n = det ? 16 : 8

  // ---- marquee
  const Z0 = 3.78, Z1 = 6.45, S0 = 4.19, S1 = 6.09
  dark.loft([up(plan(0), Z0), up(plan(0), Z1)])
  dark.cap(up(plan(0), Z1), true); dark.cap(up(plan(0), Z0), false)
  dark.loft([up(plan(0.1), S0 - 0.04), up(plan(0.1), S1 + 0.04)])
  dark.cap(up(plan(0.1), S1 + 0.04), true); dark.cap(up(plan(0.1), S0 - 0.04), false)
  for (const { p, q, n: m } of sides(0.12)) face(screen, [[...p, S0], [...q, S0], [...q, S1], [...p, S1]], m)
  // chasing bulbs in the rim and the lower band: staggered rows, lit by day too
  const rows = det ? [6.19, 6.28, 6.37, 3.87, 3.96, 4.05] : [6.29, 3.96], step = det ? 0.25 : 0.55, r = det ? 0.062 : 0.12
  for (const { p, q, l, n: m } of sides(0)) for (const [k, z] of rows.entries()) {
    const c = Math.round((l - 0.2) / step), t: V3 = [(q[0] - p[0]) / l, (q[1] - p[1]) / l, 0]
    for (let i = 0; i < c; i++) {
      const s = 0.1 + ((i + (k % 2 ? 0.75 : 0.25)) * (l - 0.2)) / c
      const at = (a: number, b: number, d: number): V3 => [p[0] + t[0] * (s + a) + m[0] * d, p[1] + t[1] * (s + a) + m[1] * d, z + b]
      const e = [at(-r, 0, 0.01), at(0, -r, 0.01), at(r, 0, 0.01), at(0, r, 0.01)], tip = at(0, 0, 0.01 + r * 0.8)
      for (let j = 0; j < 4; j++) face(bulb, [e[j], e[(j + 1) % 4], tip], m)
    }
  }
  if (det) {
    // the soffit's rows of bulbs, running out from the doors (w55)
    for (let i = 0; i < 9; i++) for (let j = 0; j < 15; j++) {
      const y = -0.6 - j * 0.345, x = ((i - 4) / 4) * (WW - 0.45 - ((WW - WF) * (y - YB)) / (YF - YB)), a = 0.06, tip: V3 = [x, y, Z0 - 0.1]
      const e: V3[] = [[x - a, y, Z0 - 0.01], [x, y - a, Z0 - 0.01], [x + a, y, Z0 - 0.01], [x, y + a, Z0 - 0.01]]
      for (let k = 0; k < 4; k++) face(bulb, [e[k], e[(k + 1) % 4], tip], [e[k][0] + e[(k + 1) % 4][0] - 2 * x, e[k][1] + e[(k + 1) % 4][1] - 2 * y, -0.1])
    }
    for (const s of [-1, 1]) { // the rods and their rosettes on the wall
      strut(dark, [s * 2.93, -0.08, 9.95], [s * 2.86, -4.9, Z1], 0.035)
      box(dark, FRONT, s * 2.93 - 0.17, s * 2.93 + 0.17, 9.78, 10.12, 0.02, 0.1, 'b')
    }
  }
  // the entrance under it, down to the pavement
  box(dark, FRONT, -3.3, 3.3, 0, Z0, 0.1, 0.35, 'tu')
  if (det) for (const x of [-1.95, -0.65, 0.65, 1.95]) box(door, FRONT, x - 0.55, x + 0.55, 0.1, 2.7, 0.35, 0.38, 'bu')
  else face(door, [[-2.5, -0.37, 0.1], [2.5, -0.37, 0.1], [2.5, -0.37, 2.7], [-2.5, -0.37, 2.7]], [0, -1, 0])

  // ---- pylon
  const P1 = 16.75, body = shaft(0, n)
  pylon.loft([up(shaft(0.14, n), Z1), up(shaft(0.14, n), 7.6)]); pylon.cap(up(shaft(0.14, n), 7.6), true)
  pylon.loft([up(body, 7.6), up(body, P1), ...(det ? [[-0.04, 0.16], [-0.13, 0.27]] : [[-0.1, 0.22]]).map(([o, z]) => up(shaft(o, n, YB + o), P1 + z)), up(shaft(-0.26, n, YB - 0.26), 17.08)])
  pylon.cap(up(shaft(-0.26, n, YB - 0.26), 17.08), true)
  for (const s of [-1, 1]) { // the raised strip the letters stand on
    const x = s * LETTER, y0 = -2.12, y1 = -1.05, zt = 17.3
    face(pylon, [[x, y0, 7.6], [x, y1, 7.6], [x, y1, zt], [x, y0, zt]], [s, 0, 0])
    face(pylon, [[0, y0, zt], [x, y0, zt], [x, y1, zt], [0, y1, zt]], [0, 0, 1])
    face(pylon, [[s * 0.3, y0, 16.7], [s * 0.3, y1, 16.7], [s * 0.3, y1, zt], [s * 0.3, y0, zt]], [-s, 0, 0]) // and its back, over the shoulder
    for (const y of [y0, y1]) face(pylon, [[s * 0.3, y, 7.6], [x, y, 7.6], [x, y, zt], [s * 0.3, y, zt]], [0, y === y0 ? -1 : 1, 0])
    if (det) for (const [z0, z1, d] of [[15.24, 15.46, 0.03], [16.28, 16.35, 0.02]]) { // the second band and a joint run on to the wall
      const X = s * (T + d)
      face(dark, [[X, y1, z0], [X, YB, z0], [X, YB, z1], [X, y1, z1]], [s, 0, 0])
      face(dark, [[s * T, y1, z1], [X, y1, z1], [X, YB, z1], [s * T, YB, z1]], [0, 0, 1])
      face(dark, [[s * T, y1, z0], [X, y1, z0], [X, YB, z0], [s * T, YB, z0]], [0, 0, -1])
    }
  }
  /** A hoop round the cylinder, open at the letters. */
  const hoop = (part: Part, z: number, h: number, o: number, caps = true) => {
    const arc = (g: number) => shaft(g, n, YC).slice(1, -1), a = arc(o), b = arc(0)
    for (let i = 0; i < a.length - 1; i++) {
      const m: V3 = [(a[i][0] + a[i + 1][0]) / 2, (a[i][1] + a[i + 1][1]) / 2 - YC, 0]
      face(part, [[...a[i], z - h], [...a[i + 1], z - h], [...a[i + 1], z + h], [...a[i], z + h]], m)
      if (caps) for (const k of [-1, 1]) face(part, [[...a[i], z + k * h], [...a[i + 1], z + k * h], [...b[i + 1], z + k * h], [...b[i], z + k * h]], [0, 0, k])
    }
  }
  for (const z of BANDS) if (det) { hoop(chrome, z, 0.09, 0.03); hoop(white, z + 0.045, 0.022, 0.06); hoop(white, z - 0.045, 0.022, 0.06) } else hoop(white, z, 0.06, 0.05, false)

  // ---- lettering, on both sides: u runs to the reader's right
  for (const s of [-1, 1]) {
    for (const [i, c] of [...WORD].entries()) {
      const [w, draw] = G[c], pen = new Pen(), z = TOP - CAP - i * PITCH
      draw(pen)
      const place = (d: number) => (u: number, v: number, k: number): V3 => [s * (LETTER + d + k * CAP), -1.55 + s * (u - w / 2) * CAP, z + v * CAP]
      if (!det) { strokes(red, pen.paths, { lines: [0.125, 0.875], width: 0.25, depth: 0.05, flat: true, place: place(0) }); continue }
      strokes(edge, pen.paths, { lines: [0.125, 0.875], width: 0.27, depth: 0.12, place: place(0) })
      // the tube's run inside the channel: open ends stop short of the edge
      const inner = pen.paths.map((q) => {
        const e = (a: Pt, b: Pt): Pt => { const l = Math.hypot(b[0] - a[0], b[1] - a[1]), k = 0.065 / l; return [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k] }
        const m = q.length - 1
        return Math.hypot(q[0][0] - q[m][0], q[0][1] - q[m][1]) < 1e-6 ? q : [e(q[0], q[1]), ...q.slice(1, m), e(q[m], q[m - 1])]
      })
      strokes(red, inner, { lines: [0.125, 0.875], width: 0.115, depth: 0.13, flat: true, place: place(0) })
    }
    // NEW, on its small box beside the A
    const H = 0.36, z = 16.74, y0 = -1.0, x = s * (T + 0.16)
    const word = [['N', 0], ['E', 0.72], ['W', 1.3]] as [string, number][], W = 2.08
    {
      const q = (X: number, y: number, k: number): V3 => [X, y, k], ya = y0, yb = -0.18
      face(pylon, [q(x, ya, z - 0.06), q(x, yb, z - 0.06), q(x, yb, 17.18), q(x, ya, 17.18)], [s, 0, 0])
      face(pylon, [q(s * 0.4, ya, z - 0.06), q(s * 0.4, yb, z - 0.06), q(s * 0.4, yb, 17.18), q(s * 0.4, ya, 17.18)], [-s, 0, 0])
      face(pylon, [q(s * T, ya, z - 0.06), q(x, ya, z - 0.06), q(x, yb, z - 0.06), q(s * T, yb, z - 0.06)], [0, 0, -1])
      face(pylon, [q(s * 0.4, ya, 17.18), q(x, ya, 17.18), q(x, yb, 17.18), q(s * 0.4, yb, 17.18)], [0, 0, 1])
      for (const [y, k] of [[ya, -1], [yb, 1]]) face(pylon, [q(s * 0.4, y, z - 0.06), q(x, y, z - 0.06), q(x, y, 17.18), q(s * 0.4, y, 17.18)], [0, k, 0])
    }
    for (const [c, u0] of word) {
      const pen = new Pen()
      NEW[c][1](pen)
      strokes(white, pen.paths, { lines: [0.09, 0.91], width: 0.18, depth: 0.12, flat: !det, place: (u, v, k) => [x + s * k * H * 0.6, (y0 - 0.18) / 2 + s * (u0 + u - W / 2) * H, z + v * H] })
    }
  }

  // ---- clock
  const C0 = 17.4, C1 = 19.35, D0 = 0.38, D1 = 2.24, HX = 0.3, ym = -(D0 + D1) / 2, zm = (C0 + C1) / 2
  box(det ? chrome : dark, FRONT, -HX + 0.04, HX - 0.04, 17.08, C0, D0 + 0.1, D1 - 0.05, 'tu')
  box(det ? chrome : dark, FRONT, -HX, HX, C0, C1, D0, D1)
  { // the fluted front, on a chrome collar
    const k = det ? 5 : 3, f = Array.from({ length: k + 1 }, (_, i): Pt => { const a = Math.PI + (Math.PI * i) / k; return [0.29 * Math.cos(a), -D1 + 0.5 * Math.sin(a)] })
    for (let i = 0; i < k; i++) {
      const m: V3 = [(f[i][0] + f[i + 1][0]) / 2, (f[i][1] + f[i + 1][1]) / 2 + D1, 0]
      face(pylon, [[...f[i], C0], [...f[i + 1], C0], [...f[i + 1], 19.1], [...f[i], 19.1]], m)
      face(det ? chrome : pylon, [[...f[i], 17.0], [...f[i + 1], 17.0], [...f[i + 1], C0], [...f[i], C0]], m)
      if (det && i) strut(dark, [...f[i], C0] as V3, [...f[i], 19.1] as V3, 0.025) // the shadow between two flutes
    }
    dark.cap(f.map(([x, y]): V3 => [x, y, 19.1]), true)
  }
  for (const s of [-1, 1]) {
    const on = (u: number, v: number, d: number): V3 => [s * (HX + d), ym + s * u, zm + v], h = 0.84
    if (det) face(dark, [on(-h - 0.05, -h - 0.05, 0.01), on(h + 0.05, -h - 0.05, 0.01), on(h + 0.05, h + 0.05, 0.01), on(-h - 0.05, h + 0.05, 0.01)], [s, 0, 0])
    face(dial, [on(-h, -h, 0.02), on(h, -h, 0.02), on(h, h, 0.02), on(-h, h, 0.02)], [s, 0, 0])
    // hands at five to nine, about as in w45
    for (const [a, l, w] of [[-30, 0.7, 0.045], [-92, 0.5, 0.06]]) {
      const c = Math.cos((a * Math.PI) / 180), e = Math.sin((a * Math.PI) / 180), g = (u: number, v: number) => on(u * c + v * e, v * c - u * e, 0.06)
      face(dark, [g(-w, -0.12), g(w, -0.12), g(w * 0.7, l), g(-w * 0.7, l)], [s, 0, 0])
    }
    if (!det) continue
    for (let i = 0; i < 12; i++) {
      const a = (i * Math.PI) / 6, big = i % 3 === 0, m = big ? 0.68 : Math.min(0.68 / Math.max(Math.abs(Math.sin(a)), Math.abs(Math.cos(a))), 0.78), c = [m * Math.sin(a), m * Math.cos(a)]
      if (!big) { outlines(dark, [{ ring: STAR }], { depth: 0, flat: true, place: (u, v) => on(c[0] + u * 0.085, c[1] + v * 0.085, 0.035) }); continue }
      const pen = new Pen(), H = 0.2;
      [TWELVE, THREE, SIX, NINE][i / 3](pen)
      const w = i ? 0.67 : 0.95, t = i % 6 ? a : 0 // the 3 and the 9 lie on their sides
      strokes(dark, pen.paths, { width: 0.2, depth: 0, flat: true, place: (u, v) => { const X = (u - w / 2) * H, Y = (v - 0.5) * H; return on(c[0] + X * Math.cos(t) + Y * Math.sin(t), c[1] + Y * Math.cos(t) - X * Math.sin(t), 0.035) } })
    }
  }
  return { red, white, pylon, dark, screen, bulb, edge, chrome, dial, door, lamp }
}

if (import.meta.main) for (const det of [false, true]) {
  const m = build(det)
  const lit = (_p: V3, n: V3) => (n[2] > 0.7 ? 0.35 : 0.85)
  if (!det) { // six materials: the dial glows with the bands, the doors with the frame
    m.white.pos.push(...m.dial.pos); m.white.nrm.push(...m.dial.nrm); m.white.uv.push(...m.dial.uv)
    m.dark.pos.push(...m.door.pos); m.dark.nrm.push(...m.door.nrm); m.dark.uv.push(...m.door.uv)
    m.dial = new Part(); m.door = new Part()
  }
  const parts = [
    { part: m.red, material: finish('neon-nat-red', 0xd93450) },
    { part: m.white, material: finish('neon-nat-white', 0xf4ecdc) },
    { part: m.pylon, material: { ...finish('nat-pylon', 0xdedcd0), floodlight: lit } },
    { part: m.dark, material: finish('nat-marquee-frame', 0x4a4f57) },
    { part: m.screen, material: finish('neon-nat-marquee', 0xe0803c) },
    { part: m.bulb, material: finish('neon-nat-bulb', 0xf2c469) },
    { part: m.edge, material: finish('neon-nat-edge', 0xf3f1ea) },
    { part: m.dial, material: finish('neon-nat-dial', 0xf2ede0) },
    { part: m.chrome, material: finish('nat-chrome', 0xd9dcdf, 0.22, 1) },
    { part: m.door, material: finish('entrance', 0x6f5a3e) },
  ].filter((x) => x.part.triangles)
  const triangles = parts.reduce((s, x) => s + x.part.triangles, 0)
  let top = 0
  for (const { part } of parts) for (let i = 1; i < part.pos.length; i += 3) top = Math.max(top, part.pos[i])
  const glb = writeGlb('New Amsterdam Theatre Sign', parts, {
    license: 'CC0-1.0', bearing: 208.55, elevation: 0, height: top,
    frame: 'Y up, -Z north, +X east, metres; origin at the anchor on the ground',
    replaces: ['way/591988931'],
  })
  if (triangles > (det ? 40000 : 5000) || glb.length > (det ? 1_500_000 : 250_000)) throw new Error('budget exceeded')
  await Bun.write(new URL(`../models/${ID}${det ? '.detail' : ''}.glb`, import.meta.url).pathname, glb)
  console.log(`${ID}${det ? '.detail' : ''}: ${triangles} triangles, ${glb.length} bytes, top ${top.toFixed(2)}; ${parts.map((x) => `${x.material.name} ${x.part.triangles}`).join(', ')}`)
}
