/**
 * Messeturm Leipzig (1995), the tower of the New Trade Fair: four grey flue pipes round an open steel frame with a spiral stair, stayed
 * by cables over outriggers, with the polished double M of the fair on all four sides and four slender bright flues on top.
 *
 * SOURCES
 *   OSM way/187411292 (ODbL): place and plan (an eight-pointed star: the tips are the outriggers, the inner corners the pipes).
 *   GeoSN DOM1, DGM1, DOP20, dl-de/by-2-0, https://www.geodaten.sachsen.de/: heights, bearing, pipes and outriggers from above.
 *   https://de.wikipedia.org/wiki/Messeturm_Leipzig: built 1995, 85 m, cable-stayed lattice mast holding four pipes, the chimneys of the
 *     heating boilers and emergency generators; design Schlaich, Bergermann und Partner, architects Gerkan, Marg und Partner.
 *   Photos (Wikimedia Commons):
 *   t1: "Messeturm Leipzig (1).jpg", Thomas Kohler, CC BY-SA 2.0: whole tower from the north-west, foot, cable anchors
 *      https://commons.wikimedia.org/wiki/File:Messeturm_Leipzig_(1).jpg
 *   t2: "Messeturm Leipzig geogames.JPG", Leon Öttl, CC BY-SA 3.0: from below: outriggers of four struts, sign frames, strakes
 *      https://commons.wikimedia.org/wiki/File:Messeturm_Leipzig_geogames.JPG
 *   t3: "Messeturm Leipzig.jpg", Prolineserver, CC BY-SA 3.0: whole tower over the lake: ring spacing, cables 1-2-3
 *      https://commons.wikimedia.org/wiki/File:Messeturm_Leipzig.jpg
 *   t4: "Messeturm Neue Messe Leipzig.jpg", ubahnverleih, CC0: up the shaft: columns, beams, collars, stair, cage at its foot, spotlights
 *      https://commons.wikimedia.org/wiki/File:Messeturm_Neue_Messe_Leipzig.jpg
 *   t5: "Messeturm.jpg", Redrat72, public domain: one side straight on by daylight: all widths, the double M traced, colours
 *      https://commons.wikimedia.org/wiki/File:Messeturm.jpg
 *
 * NUMBERS
 *   Measured: outriggers 7.3 m from the axis (OSM, DOP20) at 75 m (DOM1: 75.2-75.6); pipes 82-83 m and flues 90.2 m (DOM1 over the lawn).
 *     DOM1 is used where the published 85 m names one top only. Bearing 7.7 (DOP20 7, Messehaus beside it in OSM 7.8; the star in OSM
 *     says 11.5, drawn by hand).
 *   From t5, scaled by the outriggers: pipes 1.66 m thick, 4.4 m apart; columns 2.2 m apart; beams, sign, flues. Rings every 12.6 m (t5, t3, t1).
 *   Estimated: treads per turn, railing bars, thickness of cables (drawn about 1.5 times as thick), sign frame, platform below the sign.
 *   Counted: 6 rings, 3 rows of outriggers, five beam fields between two rows, one stair turn every 3 m.
 *
 * BARE METAL: the double M (mirror sheets: they show the sky in t2 and t5) and the flues and pipe ends (shining in t5) are polished steel.
 *   Pipes and frame are painted and stay matt.
 * NIGHT: no open night photo. t4 shows small spotlights on the frame turned to the shaft: they are `lamp` beads, and stair and frame get a
 *   weak floodlight. How bright it really is is estimated.
 * No side is missing: t1 and t3 show two sides each, t5 one straight on; all four are alike. Its foot is only seen small, in t1.
 * DRAFT=1 skips closing, ONLY=low|detail builds one file.
 */
import { writeFileSync } from 'node:fs'
import { closeUp, roomFor } from './close-backs'
import { Part, cross, len, sub, writeGlb, type MaterialSpec, type V3 } from './mesh'
import { finish } from './palette'

const DRAFT = !!process.env.DRAFT, ONLY = process.env.ONLY
const RING = 12.6, TOP = 81.7, PIPE = 2.2, R = 0.83, COL = 1.12, RC = 0.24, ARM = 7.3
const unit = (a: V3): V3 => { const l = len(a) || 1; return [a[0] / l, a[1] / l, a[2] / l] }
const add = (a: V3, b: V3, k = 1): V3 => [a[0] + b[0] * k, a[1] + b[1] * k, a[2] + b[2] * k]
/** Quarter turns about the axis, so that all four sides are one drawing. */
const turn = (q: number) => (p: V3): V3 => q === 0 ? p : q === 1 ? [-p[1], p[0], p[2]] : q === 2 ? [-p[0], -p[1], p[2]] : [p[1], -p[0], p[2]]

/** A round bar through points, smooth, closed at both ends. `rs` may give each point its own radius. */
function bar(p: Part, pts: V3[], rs: number | number[], n: number, ends = true) {
  const rad = (i: number) => (typeof rs === 'number' ? rs : rs[i])
  const dirs = pts.map((_, i) => unit(sub(pts[Math.min(pts.length - 1, i + 1)], pts[Math.max(0, i - 1)])))
  const rings = pts.map((c, i) => {
    const d = dirs[i], a = unit(cross(Math.abs(d[2]) > 0.95 ? [1, 0, 0] : [0, 0, 1], d)), b = cross(d, a)
    return Array.from({ length: n }, (_, k) => { const t = ((k + 0.5) * 2 * Math.PI) / n, m = add([a[0] * Math.cos(t), a[1] * Math.cos(t), a[2] * Math.cos(t)], b, Math.sin(t)); return { m, v: add(c, m, rad(i)) } })
  })
  for (let i = 0; i + 1 < rings.length; i++) for (let k = 0; k < n; k++) {
    const j = (k + 1) % n, A = rings[i][k], B = rings[i][j], C = rings[i + 1][j], D = rings[i + 1][k]
    p.tri(A.v, B.v, C.v, undefined, undefined, undefined, [A.m, B.m, C.m])
    p.tri(A.v, C.v, D.v, undefined, undefined, undefined, [A.m, C.m, D.m])
  }
  if (ends) { p.cap(rings[0].map((x) => x.v), false); p.cap(rings.at(-1)!.map((x) => x.v), true) }
}
/** A solid of revolution about a vertical axis at (x, y): `prof` is [radius, height] upwards on the outside, flat between corners. */
function turned(p: Part, x: number, y: number, prof: [number, number][], n: number) {
  for (let i = 0; i + 1 < prof.length; i++) {
    const [r0, z0] = prof[i], [r1, z1] = prof[i + 1], l = Math.hypot(r1 - r0, z1 - z0) || 1, nr = (z1 - z0) / l, nz = -(r1 - r0) / l
    for (let k = 0; k < n; k++) {
      const t = [k, k + 1].map((q) => ((q + 0.5) * 2 * Math.PI) / n), c = t.map(Math.cos), s = t.map(Math.sin)
      const at = (r: number, z: number, q: number): V3 => [x + r * c[q], y + r * s[q], z], m = (q: number): V3 => [nr * c[q], nr * s[q], nz]
      if (r0 > 1e-6) p.tri(at(r0, z0, 0), at(r0, z0, 1), at(r1, z1, 1), undefined, undefined, undefined, [m(0), m(1), m(1)])
      if (r1 > 1e-6) p.tri(at(r0, z0, 0), at(r1, z1, 1), at(r1, z1, 0), undefined, undefined, undefined, [m(0), m(1), m(0)])
    }
  }
}
/** A box from its middle, its three half axes given (right-handed). */
function box(p: Part, c: V3, u: V3, v: V3, w: V3) {
  const at = (a: number, b: number, d: number): V3 => [0, 1, 2].map((k) => c[k] + u[k] * a + v[k] * b + w[k] * d) as V3
  p.quad(at(1, -1, -1), at(1, 1, -1), at(1, 1, 1), at(1, -1, 1)); p.quad(at(-1, 1, -1), at(-1, -1, -1), at(-1, -1, 1), at(-1, 1, 1))
  p.quad(at(1, 1, -1), at(-1, 1, -1), at(-1, 1, 1), at(1, 1, 1)); p.quad(at(-1, -1, -1), at(1, -1, -1), at(1, -1, 1), at(-1, -1, 1))
  p.quad(at(-1, -1, 1), at(1, -1, 1), at(1, 1, 1), at(-1, 1, 1)); p.quad(at(-1, 1, -1), at(1, 1, -1), at(1, -1, -1), at(-1, -1, -1))
}
const upright = (p: Part, x: number, y: number, z0: number, z1: number, r: number, n: number) => bar(p, [[x, y, z0], [x, y, z1]], r, n)

// The double M, traced from t5: [across, height] in metres, right half; mirrored. Each stroke is a quad, so the folds between them stay visible.
const U = (x: number, y: number): [number, number] => [x / 134.4, 63 + (765 - y) / 129.8]
const LETTERS = [
  { foot: [U(367, 948), U(270, 948)], apex: U(159, 118), under: U(143, 440), notch: U(0, 535), tip: U(0, 785) },
  { foot: [U(324, 1367), U(228, 1367)], apex: U(129, 585), under: U(114, 905), notch: U(0, 930), tip: U(0, 1185) },
]
const SIGN = 3.95, THICK = 0.16

function build(fine: boolean) {
  const pipe = new Part(), steel = new Part(), pale = new Part(), bright = new Part(), lamp = new Part()
  const N = fine ? 28 : 16, beams = [80.35, 76.4, 74.2, 69.6, 65, 60.4, 55.8, 51.2, 49, 44.4, 39.8, 35.2, 30.6, 26, 23.8, 19.2, 14.6, 10, 5.4, 0.8]
  for (const [sx, sy] of [[1, 1], [-1, 1], [-1, -1], [1, -1]]) {
    const x = sx * PIPE, y = sy * PIPE, cx = sx * COL, cy = sy * COL
    // the pipe with its flange, and the open bright end of the flue inside it
    turned(pipe, x, y, [[0, 0], [R, 0], [R, TOP], [0.5, TOP]], N)
    turned(bright, x, y, fine ? [[R + 0.05, TOP - 0.1], [R + 0.05, TOP + 0.06], [0.57, TOP + 0.06], [0.57, 83], [0.5, 83], [0.5, 82.3]] : [[0.57, TOP - 0.05], [0.57, 83], [0.5, 83], [0.5, 82.3]], fine ? 24 : 12)
    if (fine) turned(bright, x, y, [[R - 0.1, TOP - 0.1], [R + 0.05, TOP - 0.1]].reverse().map(([r, z]) => [r, z]) as [number, number][], 24)
    turned(steel, x, y, [[0.51, 82.3], [0, 82.3]], fine ? 24 : 12)
    // collars: a plate round the pipe that reaches over to the column
    for (let k = 1; k <= 6; k++) {
      const z = k * RING
      if (fine) {
        turned(steel, x, y, [[R - 0.02, z - 0.07], [R + 0.13, z - 0.07], [R + 0.13, z + 0.07], [R - 0.02, z + 0.07]], N)
        turned(steel, cx, cy, [[RC - 0.02, z - 0.06], [RC + 0.1, z - 0.06], [RC + 0.1, z + 0.06], [RC - 0.02, z + 0.06]], 12)
        const d = Math.SQRT1_2, m = 1.62
        box(steel, [sx * m, sy * m, z], [sx * d * 0.28, sy * d * 0.28, 0], [-sy * d * 0.2 * sx * sy, sx * d * 0.2 * sx * sy, 0], [0, 0, 0.05])
      } else turned(steel, x, y, [[R - 0.02, z - 0.16], [R + 0.16, z], [R - 0.02, z + 0.16]], 10)
    }
    // column, going on above the deck as a slender bright flue with strakes round its head
    if (fine) {
      upright(steel, cx, cy, 0, 80.6, RC, 12)
      turned(bright, cx, cy, [[0.19, 80.5], [0.19, 87.3], [0.235, 87.35], [0.235, 90.3], [0.18, 90.3], [0.18, 89.9]], 14)
      turned(steel, cx, cy, [[0.19, 89.9], [0, 89.9]], 14)
      for (const o of [0, Math.PI]) bar(bright, Array.from({ length: 25 }, (_, i) => { const t = o + (i * Math.PI) / 6; return [cx + 0.255 * Math.cos(t), cy + 0.255 * Math.sin(t), 87.5 + i * 0.112] as V3 }), 0.035, 4)
    } else {
      upright(steel, cx, cy, 0, 80.55, RC, 6)
      turned(bright, cx, cy, [[0.2, 80.67], [0.2, 87.2], [0.29, 87.4], [0.29, 90.3], [0, 90.3]], 8)
    }
  }
  // the stair: post, treads, pale stringer and rails, one turn every 3 m, clockwise going up
  const Z1 = 80.55, turns = Z1 / 3, ang = (z: number) => -Math.PI / 2 - (z / 3) * 2 * Math.PI, RS = 0.8
  upright(steel, 0, 0, 0, Z1 + (fine ? 1.6 : 0), fine ? 0.09 : 0.12, fine ? 8 : 5)
  const helix = (p: Part, r0: number, r1: number, dz: number, h: number, per: number, both: boolean) => {
    // a band with real thickness, winding up the shaft
    const n = Math.round(turns * per)
    const at = (i: number, r: number, up: number): V3 => { const z = (i / n) * Z1, t = ang(z); return [r * Math.cos(t), r * Math.sin(t), Math.min(Z1, Math.max(0, z + dz + up))] }
    for (let i = 0; i < n; i++) {
      const [a, b, c, d] = [at(i, r1, 0), at(i + 1, r1, 0), at(i + 1, r1, h), at(i, r1, h)], [e, f, g, k] = [at(i, r0, 0), at(i + 1, r0, 0), at(i + 1, r0, h), at(i, r0, h)]
      const o = (v: V3): V3 => [v[0] / r1, v[1] / r1, 0], w = (v: V3): V3 => [-v[0] / r0, -v[1] / r0, 0]
      const sheet = (A: V3, B: V3, C: V3, D: V3, m: (v: V3) => V3) => { p.tri(A, B, C, undefined, undefined, undefined, [m(A), m(B), m(C)]); p.tri(A, C, D, undefined, undefined, undefined, [m(A), m(C), m(D)]) }
      sheet(b, a, d, c, o)
      if (both) sheet(e, f, g, k, w)
      if (both) { p.quad(k, g, c, d); p.quad(f, e, a, b) } // top, bottom
      if (both && i === 0) p.quad(a, e, k, d)
      if (both && i === n - 1) p.quad(f, b, c, g)
    }
  }
  if (fine) helix(pale, RS - 0.03, RS, 0, 0.24, 18, true)
  else helix(pale, 0.05, RS, 0, 0.34, 7, false)
  if (fine) {
    for (const up of [0.62, 1.1]) {
      const n = Math.floor((turns - 0.4) * 14)
      bar(steel, Array.from({ length: n + 1 }, (_, i) => { const z = (i / 14) * 3, t = ang(z); return [(RS - 0.02) * Math.cos(t), (RS - 0.02) * Math.sin(t), z + up] as V3 }), 0.025, 3)
    }
    const S = 15, n = Math.floor(turns * S)
    for (let i = 0; i < n; i++) {
      const z = ((i + 1) / S) * 3 - 0.02, t0 = ang((i / S) * 3), t1 = ang(((i + 1.15) / S) * 3)
      const q = (t: number, r: number, h: number): V3 => [r * Math.cos(t), r * Math.sin(t), h], a = [q(t1, 0.07, z), q(t1, RS - 0.02, z), q(t0, RS - 0.02, z), q(t0, 0.07, z)], b = a.map((v) => [v[0], v[1], z - 0.05] as V3)
      steel.quad(a[0], a[1], a[2], a[3]); steel.quad(b[3], b[2], b[1], b[0]); steel.quad(b[0], b[1], a[1], a[0]); steel.quad(b[2], b[3], a[3], a[2])
      if (i % 3 === 0 && z < Z1 - 1.3) upright(steel, (RS - 0.02) * Math.cos(t0), (RS - 0.02) * Math.sin(t0), z - 0.05, z + 0.93, 0.02, 3)
    }
  } else {
    // the stair as one winding slab: pale edge, grey above and below
    const n = Math.round(turns * 7), q = (i: number, r: number, h: number): V3 => { const z = (i / n) * Z1, t = ang(z); return [r * Math.cos(t), r * Math.sin(t), Math.min(Z1, z + h)] }
    for (let i = 0; i < n; i++) { steel.quad(q(i + 1, 0.05, 0.34), q(i + 1, RS, 0.34), q(i, RS, 0.34), q(i, 0.05, 0.34)); steel.quad(q(i, 0.05, 0), q(i, RS, 0), q(i + 1, RS, 0), q(i + 1, 0.05, 0)) }
  }
  // deck on top, and a small one below the sign
  for (const [z, h] of fine ? [[80.6, 1.35], [59.2, 0.98]] : [[80.6, 1.35]]) {
    box(steel, [0, 0, z], [h, 0, 0], [0, h, 0], [0, 0, 0.08])
  }
  for (let s = 0; s < 4; s++) {
    const T = turn(s), at = (x: number, y: number, z: number) => T([x, y, z])
    // beams from column to column
    for (const z of beams) bar(steel, [at(COL, -COL, z), at(COL, COL, z)], fine ? 0.16 : 0.18, fine ? 10 : 4, false)
    // outriggers: four struts to a forked plate, the cables from there straight down
    ;[1, 2, 3].forEach((k) => {
      const H = 2 * k * RING, tip = H - 0.5
      for (const y of [-1, 1]) for (const z of [H + 0.8, H - 1.4]) bar(steel, [at(COL, y * COL, z), at(5.9, y * 0.1, tip + (z > H ? 0.1 : -0.1))], fine ? 0.1 : 0.14, fine ? 8 : 4)
      const X = T([1, 0, 0]), Y = T([0, 1, 0]), half = (a: V3, l: number): V3 => [a[0] * l, a[1] * l, a[2] * l]
      if (fine) {
        for (const y of [-0.1, 0.1]) box(steel, at(6.55, y, tip), half(X, 0.8), half(Y, 0.035), [0, 0, 0.2])
        box(steel, at(6.05, 0, tip), half(X, 0.25), half(Y, 0.07), [0, 0, 0.16])
        bar(steel, [at(7.1, -0.2, tip), at(7.1, 0.2, tip)], 0.1, 8)
      } else box(steel, at(6.6, 0, tip), half(X, 0.75), half(Y, 0.15), [0, 0, 0.22])
      if (fine) {
        const x = 7.1 - (3 - k) * 0.3
        upright(pale, ...(at(x, 0, 0).slice(0, 2) as [number, number]), 0.7, tip, 0.048, 6)
        turned(steel, ...(at(x, 0, 0).slice(0, 2) as [number, number]), [[0, 0], [0.13, 0], [0.13, 0.75], [0.07, 1.5], [0, 1.5]], 8)
      } else if (k !== 2) upright(pale, ...(at(k === 3 ? 7.1 : 6.6, 0, 0).slice(0, 2) as [number, number]), 0, tip, 0.09, 4)
    })
    // the double M: strokes folded a little along their middle lines, on a frame held off the pipes
    LETTERS.forEach((L, i) => {
      const f = SIGN + (i ? 0 : 0.12), fold = fine ? 0.12 : 0
      for (const m of [1, -1]) {
        // the stroke edges on the folds stand forward, so the sheets reflect different parts of the sky
        const v = (q: [number, number], x: number) => at(x, m * q[0], q[1])
        for (const Q of [[L.foot[0], L.apex, L.under, L.foot[1]], [L.apex, L.notch, L.tip, L.under]]) {
          const front = Q.map((q) => v(q, f + (q === L.apex || q === L.under ? fold : 0))), back = Q.map((q) => v(q, f - THICK))
          const ccw = m < 0
          const face = (p: Part, a: V3[], flip: boolean) => { const o = flip ? [...a].reverse() : a; p.tri(o[0], o[1], o[2]); p.tri(o[0], o[2], o[3]) }
          face(bright, front, ccw); face(steel, back, !ccw)
          for (let e = 0; e < 4; e++) {
            if ((e === 1 && Q[1] === L.apex) || (Q[0] === L.apex && (e === 1 || e === 3))) continue // the folds are inside
            const n = (e + 1) % 4, w = [back[e], back[n], front[n], front[e]]
            face(steel, w, ccw)
          }
        }
      }
    })
    const rail = (z: number, w: number) => box(steel, at(SIGN - 0.32, 0, z), T([0.05, 0, 0]), T([0, w, 0]), [0, 0, 0.05])
    if (fine) {
      rail(64.6, 1.9); rail(60.1, 2); rail(62.4, 1.2)
      for (const y of [-1, 1]) {
        // uprights behind the letters, touching their backs, and two brackets to each pipe
        box(steel, at(SIGN - 0.24, y * 1.02, 63), T([0.13, 0, 0]), T([0, 0.05, 0]), [0, 0, 3.3])
        for (const z of [64.6, 60.1]) {
          bar(steel, [at(SIGN - 0.3, y * 1.85, z), at(PIPE + R - 0.15, y * 1.95, z + 0.25)], 0.05, 6); bar(steel, [at(SIGN - 0.3, y * 1.85, z), at(PIPE + R - 0.15, y * 2.2, z - 0.35)], 0.05, 6)
          box(steel, at(SIGN - 0.24, y * 1.7, z), T([0.13, 0, 0]), T([0, 0.05, 0]), [0, 0, 0.35])
        }
      }
    } else for (const z of [64.6, 60.1]) for (const y of [-1, 1]) box(steel, at(3.4, y * 1.95, z), T([0.45, 0, 0]), T([0, 0.1, 0]), [0, 0, 0.1])
    if (fine) {
      // railing of the deck
      for (const z of [81.2, 81.75]) bar(steel, [at(1.32, -1.32, z), at(1.32, 1.32, z)], 0.03, 5)
      for (const y of [-1.32, -0.44, 0.44]) upright(steel, ...(at(1.32, y, 0).slice(0, 2) as [number, number]), 80.6, 81.77, 0.03, 5)
      // the cage round the foot of the stair, its bars bent out over the top
      for (let i = 0; i < 9; i++) { const y = -0.8 + i * 0.2; bar(steel, [at(COL, y, 0), at(COL, y, 4.7), at(COL + 0.16, y, 5.05), at(COL + 0.3, y, 4.95)], 0.02, 4) }
      bar(steel, [at(COL, -COL, 2.6), at(COL, COL, 2.6)], 0.035, 5); bar(steel, [at(COL, -COL, 4.7), at(COL, COL, 4.7)], 0.035, 5)
    }
    // spotlights on the beams, turned to the shaft
    if (fine) for (const [i, z] of beams.entries()) if (i > 1 && i < 19 && i % 2 === s % 2) {
      bar(steel, [at(COL - 0.05, -0.62, z), at(COL - 0.05, -0.62, z + 0.4)], 0.03, 5)
      bar(steel, [at(COL - 0.02, -0.62, z + 0.32), at(COL - 0.2, -0.55, z + 0.5)], [0.08, 0.12], 8)
      bar(lamp, [at(COL - 0.2, -0.55, z + 0.5), at(COL - 0.23, -0.54, z + 0.53)], 0.1, 6)
    }
  }
  if (fine) { box(bright, [0.5, -0.9, 81.35], [0.16, 0, 0], [0, 0.1, 0], [0, 0, 0.12]); upright(steel, 0.5, -0.9, 80.6, 81.3, 0.03, 5) } // the webcam's box
  const glow = (p: V3) => (Math.hypot(p[0], p[1]) < 1.7 && p[2] < 80 ? 0.35 : 0)
  const parts: { part: Part; material: MaterialSpec }[] = [
    { part: pipe, material: { ...finish('pipe-grey', 0xaab3b6, 0.7) } },
    { part: steel, material: { ...finish('frame-grey', 0x7b868d, 0.7), floodlight: glow } },
    { part: pale, material: { ...finish('stair-white', 0xe8ebea, 0.7), floodlight: glow } },
    { part: bright, material: finish('polished-steel', 0xe6eaec, 0.14, 1) },
    { part: lamp, material: finish('lamp', 0xd9dbd6) },
  ]
  return parts.filter((x) => x.part.triangles)
}

if (import.meta.main) for (const fine of [false, true]) {
  if (ONLY && ONLY !== (fine ? 'detail' : 'low')) continue
  const parts = build(fine), id = 'leipzig-messeturm' + (fine ? '.detail' : ''), tris = () => parts.reduce((s, p) => s + p.part.triangles, 0)
  if (!DRAFT) console.log('closed', closeUp(parts, roomFor(tris(), fine ? 38000 : 6200, writeGlb(id, parts).length, fine ? 1.42e6 : 238000)))
  const glb = writeGlb('leipzig-messeturm', parts)
  writeFileSync(new URL(`../models/${id}.glb`, import.meta.url), glb)
  console.log(id, tris(), 'triangles', (glb.length / 1000).toFixed(0), 'kB', parts.map((p) => `${p.material.name} ${p.part.triangles}`).join(', '))
}
