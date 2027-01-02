/**
 * Lettering for Walibi Holland's own name signs, traced from licensed photos
 * and built with lettering.ts. STYLE.md keeps lettering for famous signs; as at
 * Carowinds, each ride's own name sign carries its real letterforms.
 * Sources, all Wikimedia Commons:
 * - GOLIATH: "Goliath logo 2026.jpg", Thijslandsmeer, CC BY 4.0
 * - YOY: "YOY logo.jpg", Thijslandsmeer, CC BY 4.0
 * - CONDOR: "Walibi Holland, Condor (A15).JPG", J.-G.-H. Jähnick, CC BY-SA 3.0
 * - DRAKO: "Walibi Holland, Drako (A01), (A02).JPG", J.-G.-H. Jähnick, CC BY-SA 3.0
 * - Speed of Sound: "Speed of Sound Walibi Holland sign.JPG", TBloemink, CC BY 3.0
 * - WALiBi and the W: "Entree Walibi Holland.jpg", Thijslandsmeer, CC BY 4.0
 * - HALL OF FAME: "Hall of Fame Walibi Holland at night.jpg", TBloemink, CC BY-SA 3.0
 */
import type { Part, V3 } from './mesh'
import { Pen, strokes, type Pt } from './lettering'
import { add, mul, plate, unit } from './walibi-shapes'

const H = Math.PI / 2
/** Centre-lines on a cap height of 1, each with its advance width. */
const glyphs: Record<string, [number, (p: Pen) => unknown]> = {
  A: [0.78, (p) => p.moveTo([0, 0]).lineTo([0.39, 1]).lineTo([0.78, 0]).moveTo([0.16, 0.3]).lineTo([0.62, 0.3])],
  C: [0.68, (p) => p.moveTo([0.66, 0.78]).quadTo([0.56, 1], [0.34, 1], 3).quadTo([0, 1], [0, 0.5], 4).quadTo([0, 0], [0.34, 0], 4).quadTo([0.56, 0], [0.66, 0.22], 3)],
  D: [0.66, (p) => p.moveTo([0, 0]).lineTo([0, 1]).lineTo([0.26, 1]).quadTo([0.66, 0.98], [0.66, 0.5], 4).quadTo([0.66, 0.02], [0.26, 0], 4).lineTo([0, 0])],
  E: [0.52, (p) => p.moveTo([0.52, 1]).lineTo([0, 1]).lineTo([0, 0]).lineTo([0.52, 0]).moveTo([0, 0.52]).lineTo([0.45, 0.52])],
  F: [0.5, (p) => p.moveTo([0.5, 1]).lineTo([0, 1]).lineTo([0, 0]).moveTo([0, 0.5]).lineTo([0.44, 0.5])],
  H: [0.62, (p) => p.moveTo([0, 0]).lineTo([0, 1]).moveTo([0.62, 0]).lineTo([0.62, 1]).moveTo([0, 0.5]).lineTo([0.62, 0.5])],
  K: [0.62, (p) => p.moveTo([0, 0]).lineTo([0, 1]).moveTo([0.6, 1]).lineTo([0, 0.42]).moveTo([0.2, 0.6]).lineTo([0.62, 0])],
  L: [0.48, (p) => p.moveTo([0, 1]).lineTo([0, 0]).lineTo([0.48, 0])],
  M: [0.84, (p) => p.moveTo([0, 0]).lineTo([0, 1]).lineTo([0.42, 0.3]).lineTo([0.84, 1]).lineTo([0.84, 0])],
  N: [0.64, (p) => p.moveTo([0, 0]).lineTo([0, 1]).lineTo([0.64, 0]).lineTo([0.64, 1])],
  O: [0.72, (p) => p.circle([0.36, 0.5], 0.36, 0.5, 12)],
  R: [0.62, (p) => p.moveTo([0, 0]).lineTo([0, 1]).lineTo([0.34, 1]).quadTo([0.62, 1], [0.62, 0.75], 3).quadTo([0.62, 0.48], [0.34, 0.48], 3).lineTo([0, 0.48]).moveTo([0.3, 0.48]).lineTo([0.62, 0])],
  S: [0.58, (p) => p.moveTo([0.56, 0.84]).quadTo([0.46, 1], [0.28, 1], 2).quadTo([0, 1], [0, 0.76], 3).quadTo([0, 0.56], [0.3, 0.5], 2).quadTo([0.58, 0.44], [0.58, 0.24], 2).quadTo([0.58, 0], [0.28, 0], 3).quadTo([0.1, 0], [0, 0.17], 2)],
  T: [0.6, (p) => p.moveTo([0, 1]).lineTo([0.6, 1]).moveTo([0.3, 1]).lineTo([0.3, 0])],
  d: [0.5, (p) => p.moveTo([0.48, 1]).lineTo([0.48, 0]).circle([0.24, 0.3], 0.24, 0.3, 8)],
  e: [0.5, (p) => p.moveTo([0.02, 0.32]).lineTo([0.48, 0.34]).quadTo([0.46, 0.62], [0.24, 0.62], 2).quadTo([0, 0.6], [0, 0.3], 3).quadTo([0.02, 0], [0.26, 0], 3).lineTo([0.46, 0.08])],
  f: [0.36, (p) => p.moveTo([0.38, 0.96]).quadTo([0.14, 1.04], [0.14, 0.72], 3).lineTo([0.14, 0]).moveTo([0, 0.56]).lineTo([0.34, 0.56])],
  n: [0.44, (p) => p.moveTo([0, 0]).lineTo([0, 0.6]).moveTo([0, 0.4]).quadTo([0.1, 0.62], [0.26, 0.6], 2).quadTo([0.44, 0.58], [0.44, 0.36], 2).lineTo([0.44, 0])],
  o: [0.5, (p) => p.circle([0.25, 0.3], 0.25, 0.3, 8)],
  p: [0.5, (p) => p.moveTo([0, 0.6]).lineTo([0, -0.34]).circle([0.25, 0.3], 0.25, 0.3, 8)],
  u: [0.44, (p) => p.moveTo([0, 0.6]).lineTo([0, 0.24]).quadTo([0, 0], [0.2, 0], 2).quadTo([0.36, 0], [0.44, 0.2], 2).moveTo([0.44, 0.6]).lineTo([0.44, 0])],
}

export type Word = {
  /** Cap height and stroke, metres; `squeeze` narrows the letters, `slant` leans them. */
  h: number
  weight: number
  depth?: number
  squeeze?: number
  slant?: number
  gap?: number
  /** Moves a point of the sign, in metres from its middle foot, e.g. along an arc. */
  bend?: (u: number, v: number) => Pt
  flat?: boolean
  back?: boolean
  /** Radius of a drum or globe the letters lie around. */
  wrap?: number
}
/** Sign metres onto the face, bent round `r` when it is given. */
const lay = (c: V3, right: V3, out: V3, r?: number) => (a: number, b: number, w: number): V3 => {
  const u = r ? (r + w) * Math.sin(a / r) : a,
    d = r ? (r + w) * Math.cos(a / r) - r : w
  return add(add(add(c, mul(right, u)), [0, 0, b]), mul(out, d))
}
/** Middle foot of the word, the reader's right, and the way it faces. */
export function word(q: Part | ((i: number) => Part), text: string, c: V3, right: V3, out: V3, o: Word) {
  const k = o.squeeze ?? 1,
    gap = (o.gap ?? 0.3) * o.h
  const adv = [...text].map((ch) => (ch === ' ' ? 0.3 * o.h : glyphs[ch][0] * o.h * k))
  let u = -(adv.reduce((a, b) => a + b, 0) + gap * (text.length - 1)) / 2
  ;[...text].forEach((ch, i) => {
    if (ch !== ' ') {
      const pen = new Pen()
      glyphs[ch][1](pen)
      const paths = pen.paths.map((p) =>
        p.map(([x, y]): Pt => {
          const a = u + x * o.h * k + y * o.h * (o.slant ?? 0),
            b = y * o.h
          return o.bend ? o.bend(a, b) : [a, b]
        }),
      )
      ink(typeof q === 'function' ? q(i) : q, paths, c, right, out, o)
    }
    u += adv[i] + gap
  })
}
function ink(q: Part, paths: Pt[][], c: V3, right: V3, out: V3, o: Word) {
  strokes(q, paths, {
    width: o.weight,
    depth: o.depth ?? 0.12,
    flat: o.flat,
    back: o.back,
    place: lay(c, right, out, o.wrap),
  })
}
/** An outline in sign units (x right, y up) as a solid plate. */
export function shape(q: Part, pts: Pt[], c: V3, right: V3, out: V3, k: number, depth: number, back = false) {
  plate(q, pts.map(([x, y]) => add(add(c, mul(right, x * k)), [0, 0, y * k])), out, depth, back)
}

/** The park's heavy W, flared to the top, with a deep notch between its arms. */
export function bigW(q: Part, c: V3, right: V3, out: V3, k: number, depth: number) {
  shape(q, [[-0.56, 0.93], [-0.2, 1], [-0.11, 0.74], [0, 0.87], [0.11, 0.74], [0.2, 1], [0.56, 0.93], [0.34, 0], [0.07, 0], [0, 0.17], [-0.07, 0], [-0.34, 0]], c, right, out, k, depth)
}

/** WALiBi: chunky capitals with small dotted i's, set a little unevenly. */
export function walibi(q: Part, c: V3, right: V3, out: V3, h: number, o: { depth?: number; bend?: Word['bend']; wrap?: number } = {}) {
  const L: [Pt[], Pt[]?][] = [
    [[[0, 1], [0.3, 1.02], [0.38, 0.5], [0.5, 0.82], [0.66, 0.82], [0.74, 0.48], [0.84, 0.98], [1.12, 0.94], [0.92, 0], [0.64, 0.02], [0.56, 0.36], [0.46, 0.02], [0.18, 0.04]]],
    [[[1.0, 0], [1.24, 0.92], [1.58, 0.92], [1.86, 0], [1.56, 0], [1.52, 0.17], [1.32, 0.17], [1.28, 0]]],
    [[[1.94, 0.96], [2.24, 0.96], [2.24, 0.27], [2.58, 0.27], [2.58, 0], [1.94, 0]]],
    [[[2.68, 0.62], [2.96, 0.62], [2.96, 0], [2.68, 0]], [[2.68, 0.96], [2.96, 0.96], [2.96, 0.72], [2.68, 0.72]]],
    [[[3.06, 0], [3.06, 0.96], [3.5, 0.96], [3.68, 0.84], [3.68, 0.62], [3.58, 0.52], [3.74, 0.4], [3.74, 0.14], [3.56, 0]]],
    [[[3.84, 0.62], [4.12, 0.64], [4.12, 0.02], [3.84, 0]], [[3.84, 0.74], [3.86, 1], [4.16, 1.06], [4.12, 0.74]]],
  ]
  for (const letter of L)
    for (const pts of letter) {
      if (!pts) continue
      const world = pts.map(([x, y]) => {
        const p: Pt = [(x - 2.08) * h, y * h]
        return o.bend ? o.bend(...p) : p
      })
      plate(q, world.map(([a, b]) => lay(c, right, out, o.wrap)(a, b, 0)), out, o.depth ?? 0.25, !!o.wrap)
    }
}

/** GOLIATH: tall condensed slabs, the G and O rounded, fanning out to the foot. */
export function goliath(q: Part, c: V3, right: V3, out: V3, h: number, depth: number, flat = false) {
  const w = 0.145,
    L: [number, Pt[][]][] = [
      [w, [[[w, 0.7], [w, 0.93], [w - 0.05, 1], [0.05, 1], [0, 0.93], [0, 0.07], [0.05, 0], [w - 0.05, 0], [w, 0.07], [w, 0.5], [0.07, 0.5]]]],
      [w, [[[0, 0.48], [0, 0.93], [0.05, 1], [w - 0.05, 1], [w, 0.93], [w, 0.48]], [[0, 0.5], [0, 0.07], [0.05, 0], [w - 0.05, 0], [w, 0.07], [w, 0.5]]]],
      [w - 0.03, [[[0, 1], [0, 0], [w - 0.03, 0]]]],
      [0, [[[0, 1], [0, 0]]]],
      [w, [[[0, 0], [0, 1], [w, 1], [w, 0]], [[0, 0.42], [w, 0.42]]]],
      [w, [[[0, 1], [w, 1]], [[w / 2, 1], [w / 2, 0]]]],
      [w, [[[0, 1], [0, 0]], [[w, 1], [w, 0]], [[0, 0.52], [w, 0.52]]]],
    ]
  const gap = 0.13
  let u = -(L.reduce((s, l) => s + l[0], 0) + gap * 6) / 2
  for (const [adv, paths] of L) {
    strokes(q, paths.map((p) => p.map(([x, y]): Pt => [(u + x) * h * (1.06 - 0.12 * y), y * h])), {
      width: 0.105 * h,
      depth,
      flat,
      back: !flat,
      place: (a, b, k) => add(add(add(c, mul(right, a)), [0, 0, b]), mul(out, k)),
    })
    u += adv + gap
  }
}

/** YOY: a round blue Y, an O half blue and half green split by a flash, a faceted green Y. */
export function yoy(blue: Part, green: Part, c: V3, right: V3, out: V3, k: number, depth: number) {
  const ring = (a0: number, a1: number, n: number): Pt[] => {
    const at = (r: number, i: number): Pt => {
      const a = a0 + ((a1 - a0) * i) / n
      return [0.02 + r * Math.cos(a), 0.42 + r * 1.04 * Math.sin(a)]
    }
    return [...Array.from({ length: n + 1 }, (_, i) => at(0.38, i)), ...Array.from({ length: n + 1 }, (_, i) => at(0.15, n - i))]
  }
  shape(blue, [[-1.14, 0.98], [-1.05, 1.09], [-0.9, 1.1], [-0.8, 1.0], [-0.72, 0.86], [-0.6, 0.86], [-0.52, 1.0], [-0.42, 1.1], [-0.28, 1.08], [-0.24, 0.95], [-0.32, 0.72], [-0.48, 0.6], [-0.5, 0.42], [-0.4, 0.2], [-0.42, 0.06], [-0.56, 0], [-0.74, 0.02], [-0.84, 0.14], [-0.78, 0.34], [-0.74, 0.5], [-0.86, 0.62], [-1.08, 0.68], [-1.16, 0.82]], c, right, out, k, depth, true)
  shape(blue, ring(H * 0.95, H * 3.15, 9), c, right, out, k, depth, true)
  shape(green, [[0.07, 0.83], [0.3, 0.74], [0.42, 0.5], [0.36, 0.22], [0.2, 0.06], [0.22, 0.2], [0.06, 0.2], [0.16, 0.32], [0.18, 0.5], [0.1, 0.58], [0.16, 0.68]], c, right, out, k, depth, true)
  shape(green, [[0.44, 0.8], [0.62, 0.82], [0.66, 0.56], [0.78, 0.56], [0.82, 0.84], [1.1, 0.86], [0.96, 0.42], [0.76, 0.36], [0.56, -0.1], [0.3, 0.0], [0.56, 0.38]], c, right, out, k, depth, true)
}
