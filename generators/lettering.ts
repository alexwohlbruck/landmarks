/**
 * Lettering for famous signs, drawn as the real letters' strokes.
 *
 * A sign that is itself the landmark (STYLE.md, "Towers, rides, sculpture
 * and signs") carries its lettering as geometry. Trace each letter's
 * centre-lines from a licensed photo of the sign, with real curves, and
 * give the stroke the real letter's weight: a script "Pepsi-Cola" is a few
 * flowing strokes, a sans-serif "STATEN ISLAND FERRY" is straight strokes
 * and round bowls. Never a pixel or 5 × 7 grid font.
 *
 *   const pen = new Pen()
 *   pen.moveTo([0, 0]).lineTo([0, 1])                    // an I
 *   pen.moveTo([0.6, 0.5]).circle([0.6, 0.5], 0.5)       // an O
 *   strokes(red, pen.paths, { width: 0.16, depth: 0.3, place })
 *
 * Letter units are free (a cap height of 1 is handy). `place(u, v, w)`
 * maps them onto the sign: u to the reader's right, v up, w out of the
 * sign face toward the reader, in model metres. Bend `place` to set the
 * letters along a curved canopy or a cylinder.
 *
 * A stroke costs about six triangles per segment; keep curves to 4–8
 * segments and a whole sign to a couple of thousand triangles.
 */
import { Part, type V3, sub, cross } from './mesh'

export type Pt = [number, number]

/** Builds centre-line paths with straight and curved segments. */
export class Pen {
  paths: Pt[][] = []
  private cur: Pt[] | null = null

  moveTo(p: Pt) {
    this.cur = [p]
    this.paths.push(this.cur)
    return this
  }

  lineTo(p: Pt) {
    this.need().push(p)
    return this
  }

  /** Quadratic Bézier from the current point through control c to p. */
  quadTo(c: Pt, p: Pt, n = 6) {
    const path = this.need(), a = path[path.length - 1]
    for (let i = 1; i <= n; i++) {
      const t = i / n, s = 1 - t
      path.push([s * s * a[0] + 2 * s * t * c[0] + t * t * p[0], s * s * a[1] + 2 * s * t * c[1] + t * t * p[1]])
    }
    return this
  }

  /** Cubic Bézier from the current point through controls c1, c2 to p. */
  cubicTo(c1: Pt, c2: Pt, p: Pt, n = 8) {
    const path = this.need(), a = path[path.length - 1]
    for (let i = 1; i <= n; i++) {
      const t = i / n, s = 1 - t
      const k0 = s * s * s, k1 = 3 * s * s * t, k2 = 3 * s * t * t, k3 = t * t * t
      path.push([k0 * a[0] + k1 * c1[0] + k2 * c2[0] + k3 * p[0], k0 * a[1] + k1 * c1[1] + k2 * c2[1] + k3 * p[1]])
    }
    return this
  }

  /** Circular arc about c from the current point, turning `sweep` radians (positive = counter-clockwise). */
  arc(c: Pt, sweep: number, n = 8) {
    const path = this.need(), a = path[path.length - 1]
    const r = Math.hypot(a[0] - c[0], a[1] - c[1]), a0 = Math.atan2(a[1] - c[1], a[0] - c[0])
    for (let i = 1; i <= n; i++) {
      const t = a0 + sweep * i / n
      path.push([c[0] + r * Math.cos(t), c[1] + r * Math.sin(t)])
    }
    return this
  }

  /** A closed circle (or ellipse with ry) of radius r about c, as its own path. */
  circle(c: Pt, r: number, ry = r, n = 16) {
    const path: Pt[] = []
    for (let i = 0; i <= n; i++) {
      const t = 2 * Math.PI * i / n
      path.push([c[0] + r * Math.cos(t), c[1] + ry * Math.sin(t)])
    }
    this.paths.push(path)
    this.cur = path
    return this
  }

  /** Shift every path, e.g. to lay letters out along a word. */
  translate(du: number, dv = 0) {
    for (const p of this.paths) for (const q of p) { q[0] += du; q[1] += dv }
    return this
  }

  /** Add another pen's paths, shifted. */
  add(other: Pen, du = 0, dv = 0) {
    for (const p of other.paths) this.paths.push(p.map(([u, v]) => [u + du, v + dv] as Pt))
    return this
  }

  private need() {
    if (!this.cur) throw new Error('Pen: moveTo first')
    return this.cur
  }
}

export type StrokeOptions = {
  /** Stroke width in letter units. */
  width: number
  /** How far the letters stand out of the sign face, in w units. */
  depth: number
  /** Letter units (u right, v up, w toward the reader) → model metres. */
  place: (u: number, v: number, w: number) => V3
  /** Also close the back (for letters standing free, with no panel behind). */
  back?: boolean
  /** Draw only the faces, for a low model: the sides are too thin to see from afar. */
  flat?: boolean
  /**
   * Centre-line heights (v) of the bars and bowls, for letters drawn one call
   * each. In one call for the whole word they are found by themselves; a
   * letter alone without a bar (an A, I or N) is carried on by half a stroke,
   * as if it had one. Give `[]` where such letters are drawn to their full
   * height already.
   */
  lines?: number[]
  /**
   * Not letters but a star, an arrow, a brace or a drawing: every end is cut
   * square where it is drawn, and points run out to a tip.
   */
  figure?: boolean
}

/**
 * Extrude centre-line paths into solid strokes of even width.
 *
 * Every letter of a word ends up equally tall. A bar or a bowl centred on
 * the cap line reaches half a stroke above it, so a stem, a diagonal or a
 * point that ends at the same height is carried on by half a stroke too, and
 * cut level. Stems that were already drawn that much longer stay as drawn.
 *
 * Other ends are cut square to the stroke. Paths whose ends touch are drawn
 * as one, with a proper corner. Acute corners (the point of a V, the apex of
 * an A, the diagonals of N and Z) are trimmed instead of running out in a
 * spike.
 */
export function strokes(part: Part, paths: Pt[][], o: StrokeOptions) {
  const h = o.width / 2
  const joined = join(paths.map(dedupe).filter((p) => p.length > 1), h * 0.02)
  const reach = o.figure ? undefined : ends(joined, h, o.lines)
  for (const pts of joined) {
    const closed = pts.length > 2 && Math.hypot(pts[0][0] - pts[pts.length - 1][0], pts[0][1] - pts[pts.length - 1][1]) < 1e-6
    const ring = closed ? pts.slice(0, -1) : pts
    const n = ring.length, segs = closed ? n : n - 1
    const corners = ring.map((q, i) => {
      const end = !closed && (i === 0 || i === n - 1)
      if (!reach || (end && meets(q, joined, pts, h))) return corner(ring, i, closed, h, undefined, undefined, o.figure)
      const to = ring[i ? i - 1 : 1]
      return corner(ring, i, closed, h, (s) => reach(pts, q, s), end ? beside(q, (q[0] - to[0]) / (q[1] - to[1]), joined, pts, h) : undefined, !end && stands(ring, i, joined, pts, h))
    })
    const P = (q: Pt, w: number) => o.place(q[0], q[1], w)
    const out = (dir: Pt, w = 0) => sub(o.place(dir[0], dir[1], w), o.place(0, 0, 0))
    const front = out([0, 0], 1), rear: V3 = [-front[0], -front[1], -front[2]]
    const face = (a: Pt, b: Pt, c: Pt, d: Pt) => {
      // On the inside of a bend a segment shorter than the stroke is wide folds
      // over: the half that runs backwards (or is empty, and so faces nowhere)
      // is left out, its neighbours cover it.
      const one = area(a, b, c), two = area(a, c, d)
      if (one < 1e-9 || two < -1e-9) {
        for (const [x, y, z, size] of [[a, b, c, one], [a, c, d, two]] as const) if (size > 1e-9) {
          triFacing(part, P(x, o.depth), P(y, o.depth), P(z, o.depth), front)
          if (o.back && !o.flat) triFacing(part, P(x, 0), P(y, 0), P(z, 0), rear)
        }
        return
      }
      quadFacing(part, P(a, o.depth), P(b, o.depth), P(c, o.depth), P(d, o.depth), front)
      if (o.back && !o.flat) quadFacing(part, P(a, 0), P(b, 0), P(c, 0), P(d, 0), rear)
    }
    const wall = (a: Pt, b: Pt, dir: Pt) => {
      if (!o.flat) quadFacing(part, P(a, 0), P(b, 0), P(b, o.depth), P(a, o.depth), out(dir))
    }
    for (let i = 0; i < segs; i++) {
      const c0 = corners[i], c1 = corners[(i + 1) % n]
      face(c0.rightOut, c1.rightIn, c1.leftIn, c0.leftOut)
      const nl: Pt = [(c0.normal[0] + c1.normal[0]) / 2, (c0.normal[1] + c1.normal[1]) / 2]
      wall(c0.leftOut, c1.leftIn, nl)
      wall(c0.rightOut, c1.rightIn, [-nl[0], -nl[1]])
    }
    // A trimmed corner: the triangle between the two segments, and its edge.
    for (const c of corners) if (c.trim) {
      const [a, b, m, dir] = c.trim
      // A flat sign's `place` may leave out w. Then nothing but the order of
      // the points says which way the reader is: counter-clockwise.
      const [x, y] = Math.hypot(...front) < 1e-12 && area(a, b, m) < 0 ? [m, b] : [b, m]
      triFacing(part, P(a, o.depth), P(x, o.depth), P(y, o.depth), front)
      if (o.back && !o.flat) triFacing(part, P(a, 0), P(b, 0), P(m, 0), rear)
      wall(a, b, dir)
    }
    if (!closed) {
      const first = corners[0], last = corners[n - 1]
      wall(first.leftOut, first.rightOut, unit2(sub2(ring[0], ring[1])))
      wall(last.leftIn, last.rightIn, unit2(sub2(ring[n - 1], ring[n - 2])))
    }
  }
}

/** The outline's points at one path point: where the segment before ends and the one after starts. */
type Corner = {
  leftIn: Pt; rightIn: Pt; leftOut: Pt; rightOut: Pt
  /** Left normal of the path here. */
  normal: Pt
  /** Outer points of a trimmed acute corner, its inner point and the way it faces. */
  trim?: [Pt, Pt, Pt, Pt]
}

/** Turns sharper than this (radians; an angle under 80° between the strokes) are trimmed. */
const ACUTE = (100 * Math.PI) / 180

/** Joins paths end to end where exactly two ends touch, as in a B drawn as a stem and two bowls. */
function join(paths: Pt[][], eps: number) {
  const list = paths.map((p) => p.slice())
  const near = (a: Pt, b: Pt) => Math.hypot(a[0] - b[0], a[1] - b[1]) <= eps
  const tips = list.flatMap((p) => [p[0], p[p.length - 1]])
  const pair = (q: Pt) => tips.filter((t) => near(t, q)).length === 2
  for (let i = 0; i < list.length; i++) {
    for (let j = i + 1; j < list.length; j++) {
      const a = list[i], b = list[j], a0 = a[0], a1 = a[a.length - 1], b0 = b[0], b1 = b[b.length - 1]
      if (near(a1, b0) && pair(a1)) list[i] = [...a, ...b.slice(1)]
      else if (near(a1, b1) && pair(a1)) list[i] = [...a, ...b.reverse().slice(1)]
      else if (near(a0, b1) && pair(a0)) list[i] = [...b, ...a.slice(1)]
      else if (near(a0, b0) && pair(a0)) list[i] = [...b.reverse(), ...a.slice(1)]
      else continue
      list.splice(j, 1)
      j = i // the longer path may touch one passed over before
    }
    const p = list[i]
    if (p.length > 3 && near(p[0], p[p.length - 1])) p[p.length - 1] = [p[0][0], p[0][1]]
  }
  return list
}

/**
 * How far a point at the top or foot of its letter is carried on (or, a
 * little, cut back) to end level with the outer edge of the word's bars and
 * bowls. Undefined for a point inside its letter.
 */
function ends(paths: Pt[][], h: number, lines?: number[]) {
  const near = 1.3 * h
  const levels = paths.map((p) => {
    const at: number[] = []
    const closed = p[0][0] === p[p.length - 1][0] && p[0][1] === p[p.length - 1][1]
    for (let i = 1; i < p.length; i++) {
      const a = p[i - 1], b = p[i], c = p[i + 1] ?? (closed ? p[1] : undefined)
      const level = Math.abs(b[1] - a[1]) < 0.05 * Math.abs(b[0] - a[0])
      if (level) at.push(a[1], b[1])
      // The top or foot of a bowl: a gentle turn from rising to falling.
      else if (c && (b[1] - a[1]) * (c[1] - b[1]) <= 0 && dot2(unit2(sub2(b, a)), unit2(sub2(c, b))) > 0.5) at.push(b[1])
    }
    return at
  })
  // Letters: paths whose boxes touch.
  const box = paths.map((p) => {
    const u = p.map((q) => q[0]), v = p.map((q) => q[1])
    return [Math.min(...u), Math.max(...u), Math.min(...v), Math.max(...v)]
  })
  for (let again = true; again;) {
    again = false
    for (const a of box) for (const b of box) {
      if (a[0] > b[1] || b[0] > a[1] || a[2] > b[3] || b[2] > a[3]) continue
      const all = [Math.min(a[0], b[0]), Math.max(a[1], b[1]), Math.min(a[2], b[2]), Math.max(a[3], b[3])]
      for (const c of [a, b]) for (let k = 0; k < 4; k++) if (c[k] !== all[k]) c[k] = all[k], again = true
    }
  }
  // The outer edges of the bars at the tops (1) and feet (-1) of the letters.
  const edges = (s: 1 | -1) => [
    ...(lines ?? []).map((v) => v + s * h),
    ...levels.flatMap((at, i) => at.filter((v) => Math.abs(v - box[i][s > 0 ? 3 : 2]) < near).map((v) => v + s * h)),
  ]
  const tops = edges(1), feet = edges(-1)
  const at = new Map(paths.map((p, i) => [p, box[i]]))
  // A single leaning or gently bent stroke is a brace or an ornament, not a
  // letter: its ends stay square unless a bar or `lines` says otherwise.
  const letter = paths.length > 1 || levels.some((l) => l.length) || paths[0]?.some((q, i, p) => i > 0 && i < p.length - 1 && dot2(unit2(sub2(q, p[i - 1])), unit2(sub2(p[i + 1], q))) < 0.2)
    || (paths[0]?.length === 2 && Math.abs(paths[0][0][0] - paths[0][1][0]) < 1e-6)
  const reach = (path: Pt[], q: Pt, s: number) => {
    const [, , foot, top] = at.get(path)!
    if (Math.abs(q[1] - (s > 0 ? top : foot)) > near) return undefined
    const all = s > 0 ? tops : feet
    // No bar at this side in the whole call: as if there were one at the letter's own height.
    // Dots and dashes (an umlaut, a quote mark) keep their size.
    if (!all.length) return letter && (path.length > 2 || top - foot > 5 * h) ? (lines ? 0 : ((s > 0 ? top : foot) - q[1]) * s + h) : undefined
    const on = all.map((v) => (v - q[1]) * s).filter((d) => d > -0.3 * h && d < (lines?.length ? 2.1 * h : near))
    // Traced letters differ a little: take the edge most of them share.
    const votes = on.map((d) => on.filter((e) => Math.abs(e - d) < 0.15 * h).length)
    return on.length ? on[votes.indexOf(Math.max(...votes))] : 0
  }
  return (path: Pt[], q: Pt, s: number) => {
    // A full stop drawn as a short upright stroke moves to the line, it doesn't grow.
    const [a, b] = path, [, , foot, top] = at.get(path)!
    if (path.length === 2 && Math.abs(a[0] - b[0]) < 1e-6 && top - foot < 3 * h && Math.abs(a[1] - b[1]) > top - foot - 1e-6) {
      const down = reach(path, a[1] < b[1] ? a : b, -1)
      return down === undefined ? undefined : -s * down
    }
    return reach(path, q, s)
  }
}

/**
 * The outer sides (u) of a stem, or of a stroke leaning the other way, that
 * ends beside p: for an N or W whose strokes are paths of their own.
 * `lean` is du/dv of the stroke that ends at p.
 */
function beside(p: Pt, lean: number, paths: Pt[][], own: Pt[], h: number): [number, number] | undefined {
  for (const path of paths) if (path !== own) {
    for (const [e, q] of [[path[0], path[1]], [path[path.length - 1], path[path.length - 2]]]) {
      const other = (e[0] - q[0]) / (e[1] - q[1])
      if (!(Math.abs(other) < 0.1 || (Math.abs(other) < 1 && other * lean < 0))) continue
      if (Math.abs(e[0] - p[0]) < 1.3 * h && Math.abs(e[1] - p[1]) < 1.3 * h) {
        const half = h * Math.hypot(1, other)
        return [e[0] - half, e[0] + half]
      }
    }
  }
}

/** Whether p lies on the middle of another path, so a stroke ending there joins it. */
function meets(p: Pt, paths: Pt[][], own: Pt[], h: number) {
  return paths.some((path) => path !== own && path.slice(1).some((b, i) => {
    const a = path[i], d = sub2(b, a), len = Math.hypot(d[0], d[1]) || 1
    const t = dot2(sub2(p, a), d) / len, away = Math.abs(d[0] * (p[1] - a[1]) - d[1] * (p[0] - a[0])) / len
    // Not where that path itself ends: two strokes meeting in a point are one corner.
    const end = [path[0], path[path.length - 1]].some((e) => Math.hypot(p[0] - e[0], p[1] - e[1]) < h)
    return !end && away < h / 2 && t > -1e-6 && t < len + 1e-6
  }))
}

/** Whether another stroke runs on from the outside of the corner at i, as the stem does from the arms of a Y. */
function stands(ring: Pt[], i: number, paths: Pt[][], own: Pt[], h: number) {
  const n = ring.length, p = ring[i], out = unit2(sub2(unit2(sub2(p, ring[(i + n - 1) % n])), unit2(sub2(ring[(i + 1) % n], p))))
  return paths.some((path) => path !== own && [[path[0], path[1]], [path[path.length - 1], path[path.length - 2]]].some(([e, q]) =>
    Math.hypot(e[0] - p[0], e[1] - p[1]) < 0.1 * h && dot2(unit2(sub2(q, e)), out) > 0.9))
}

function corner(ring: Pt[], i: number, closed: boolean, h: number, reach?: (s: number) => number | undefined, stem?: [number, number], figure = false): Corner {
  const n = ring.length, p = ring[i]
  const prev = closed ? ring[(i + n - 1) % n] : ring[i - 1]
  const next = closed ? ring[(i + 1) % n] : ring[i + 1]
  const at = (q: Pt, d: Pt, t: number): Pt => [q[0] + d[0] * t, q[1] + d[1] * t]
  const both = (l: Pt, r: Pt, normal: Pt): Corner => ({ leftIn: l, rightIn: r, leftOut: l, rightOut: r, normal })

  if (!prev || !next) {
    // An open end: d runs from the end into the stroke.
    const q = (next ?? prev)!, d = unit2(sub2(q, p))
    const nl: Pt = next ? [-d[1], d[0]] : [d[1], -d[0]]
    const beyond = next ? ring[i + 2] : ring[i - 2]
    let l = at(p, nl, h), r = at(p, nl, -h)
    // Steep and straight: cut level, at the height the letter's bars reach.
    const bend = beyond ? Math.acos(clamp(dot2(d, unit2(sub2(beyond, q))))) : 0
    const len = Math.hypot(q[0] - p[0], q[1] - p[1])
    const more = reach?.(-Math.sign(d[1]))
    if (more !== undefined && Math.abs(d[1]) > Math.SQRT1_2 - 0.05 && (bend < 0.01 || bend > 0.6 || len > 4 * h)) {
      const t = (nl[1] * h) / d[1], on = more / Math.abs(d[1])
      if (Math.abs(t) < len / 2) l = at(l, d, -t - on), r = at(r, d, t - on)
      // Beside a stem, no further out than the stem.
      if (stem) for (const e of [l, r]) e[0] = Math.max(stem[0], Math.min(stem[1], e[0]))
    }
    return both(l, r, nl)
  }

  const d0 = unit2(sub2(p, prev)), d1 = unit2(sub2(next, p))
  const t = unit2([d0[0] + d1[0], d0[1] + d1[1]])
  const nl: Pt = [-t[1], t[0]]
  const cos = nl[0] * -d0[1] + nl[1] * d0[0] // of half the turn
  const turn = Math.acos(clamp(dot2(d0, d1)))
  if (turn <= ACUTE) {
    const k = Math.min(2, 1 / Math.max(0.5, cos))
    return both(at(p, nl, h * k), at(p, nl, -h * k), nl)
  }
  // A star or an arrow keeps its tip, up to four strokes long, and so do the
  // arms of a Y, whose point lies in the stem.
  if (figure && cos > 0.25) return both(at(p, nl, h / cos), at(p, nl, -h / cos), nl)
  // The inner sides meet h / cos from the point, which a short segment may not reach.
  const inner = h * Math.tan(turn / 2)
  const fits = inner < Math.min(Math.hypot(p[0] - prev[0], p[1] - prev[1]), Math.hypot(next[0] - p[0], next[1] - p[1]))

  // Acute: trim the outer side along a line through the corner. Level for a
  // point up or down, upright beside a horizontal stroke, else square to it.
  const side = d0[0] * d1[1] - d0[1] * d1[0] > 0 ? -1 : 1 // the outer side: 1 left, -1 right
  const bis = unit2(sub2(d0, d1))
  let line: Pt = bis, off = 0
  if (turn > 2.8 && Math.abs(bis[0]) > Math.abs(bis[1])) off = 0 // doubles back, as in the middle of a 3: a square end
  else if (Math.abs(d0[1]) < 0.1 || Math.abs(d1[1]) < 0.1) line = [Math.sign(bis[0]) || 1, 0], off = h
  else if (Math.abs(bis[1]) >= Math.abs(bis[0])) line = [0, Math.sign(bis[1])], off = reach?.(Math.sign(bis[1])) ?? 0
  else off = h
  // A stroke that runs nearly along the line would slide far out: trim square instead.
  if (Math.min(Math.abs(dot2(d0, line)), Math.abs(dot2(d1, line))) < 0.25) line = bis, off = h
  const trimmed = (d: Pt): Pt => {
    const q = at(p, [-d[1], d[0]], side * h) // on the outer edge of this segment
    const s = (off - dot2(sub2(q, p), line)) / dot2(d, line)
    return at(q, d, fits ? s : d === d0 ? Math.max(0, s) : Math.min(0, s))
  }
  const a = trimmed(d0), b = trimmed(d1)
  // Where the inner sides don't meet, each segment keeps its own and they overlap.
  const m = fits ? at(p, nl, (-side * h) / cos) : p
  const m0 = fits ? m : at(p, [-d0[1], d0[0]], -side * h), m1 = fits ? m : at(p, [-d1[1], d1[0]], -side * h)
  const c: Corner = side > 0
    ? { leftIn: a, leftOut: b, rightIn: m0, rightOut: m1, normal: nl }
    : { leftIn: m0, leftOut: m1, rightIn: a, rightOut: b, normal: nl }
  c.trim = [a, b, m, line]
  return c
}

/** A quad wound so its face points along `want`. */
function quadFacing(part: Part, a: V3, b: V3, c: V3, d: V3, want: V3) {
  const n = cross(sub(b, a), sub(c, a))
  if (n[0] * want[0] + n[1] * want[1] + n[2] * want[2] >= 0) part.quad(a, b, c, d)
  else part.quad(d, c, b, a)
}

/** A triangle wound so its face points along `want`. */
function triFacing(part: Part, a: V3, b: V3, c: V3, want: V3) {
  const n = cross(sub(b, a), sub(c, a))
  if (n[0] * want[0] + n[1] * want[1] + n[2] * want[2] >= 0) part.tri(a, b, c)
  else part.tri(a, c, b)
}

/** Twice the area of a triangle, negative when it runs clockwise. */
const area = (a: Pt, b: Pt, c: Pt) => (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0])
const sub2 = (a: Pt, b: Pt): Pt => [a[0] - b[0], a[1] - b[1]]
const dot2 = (a: Pt, b: Pt) => a[0] * b[0] + a[1] * b[1]
const clamp = (x: number) => Math.max(-1, Math.min(1, x))
function unit2(v: Pt): Pt {
  const l = Math.hypot(v[0], v[1]) || 1
  return [v[0] / l, v[1] / l]
}
function dedupe(p: Pt[]) {
  return p.filter((q, i) => i === 0 || Math.hypot(q[0] - p[i - 1][0], q[1] - p[i - 1][1]) > 1e-6)
}
