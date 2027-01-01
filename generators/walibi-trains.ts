/**
 * Trains for the Walibi Holland coasters: one empty train each, its rows, seats
 * and colours from open photos, at the spacing walibi-kit.ts runs it. x forward,
 * y to the riders' left, z up from the rails' tops; Condor's hangs below.
 *
 * Seen in photos: YOY (single seats, a blue and a green animal's head in front),
 * Goliath (black cars, two rows of two), UNTAMED (charcoal tubs, green seat
 * rolls), Condor (pink seats under orange yokes), Lost Gravity (one wide car,
 * two rows of four, the outer seats over the sides), Drako (a riveted dark
 * dragon, neck in front and tail behind), Eat My Dust (yellow and red quads),
 * Speed of Sound (dark blue, two rows of two). Xpress's train is estimated from
 * the maker's standard car. Small fittings are left out.
 */
import { finish } from './palette'
import type { MaterialSpec, V3, Part } from './mesh'
import type { CarParts } from './coaster-train'
import { Y, add, box, parts, pi, rod, unit } from './walibi-shapes'

const dark = finish('charcoal', 0x4a4f57)
/** A tapering tub along x: [x, half width, foot, top] at each section. */
function hull(q: Part, S: [number, number, number, number][]) {
  const rings = S.map(([x, w, a, b]): V3[] => [[x, -w, a], [x, w, a], [x, w, b], [x, -w, b]])
  // Sections run backwards along x, so the sides face out.
  q.loft(rings[0][0][0] < rings[rings.length - 1][0][0] ? rings : [...rings].reverse())
  const first = rings[0][0][0] < rings[rings.length - 1][0][0] ? rings : [...rings].reverse()
  q.cap(first[first.length - 1], true)
  q.cap(first[0], false)
}
const ball = (q: Part, c: V3, rx: number, ry: number, rz: number, n = 8, m = 4) => {
  const at = (i: number, j: number): V3 => {
    const a = (i * 2 * pi) / n,
      b = (j / m - 0.5) * pi
    return [c[0] + rx * Math.sin(b), c[1] + ry * Math.cos(b) * Math.cos(a), c[2] + rz * Math.cos(b) * Math.sin(a)]
  }
  for (let i = 0; i < n; i++)
    for (let j = 0; j < m; j++) {
      if (j > 0) q.tri(at(i, j), at(i + 1, j), at(i + 1, j + 1))
      if (j < m - 1) q.tri(at(i, j), at(i + 1, j + 1), at(i, j + 1))
      else if (j === m - 1) q.tri(at(i, j), at(i + 1, j), at(i, j + 1))
      if (j === 0) q.tri(at(i, 0), at(i + 1, 1), at(i, 1))
    }
}
function seat(shell: Part, bar: Part | undefined, x: number, y: number, z: number, w = 0.5, h = 0.98) {
  box(shell, [x + 0.1, y, z + 0.1], 0.5, w, 0.2)
  const back = unit([-0.2, 0, 1])
  box(shell, [x - 0.2, y, z + h / 2], 0.18, w, h, unit([1, 0, 0.2]), Y, back)
  if (bar) box(bar, [x + 0.24, y, z + 0.48], 0.1, w * 0.9, 0.1)
}
const wheel = (q: Part, c: V3, r: number, w: number) => rod(q, add(c, [0, -w / 2, 0]), add(c, [0, w / 2, 0]), r, 8, true)

export type TrainKey = 'chill' | 'thrill' | 'goliath' | 'untamed' | 'lost' | 'condor' | 'speed' | 'xpress' | 'dust' | 'drako'
export function cars(k: TrainKey, count: number, pitch: number, deck: number, accent: MaterialSpec): CarParts[] {
  const make = (i: number): CarParts => {
    const p = parts(),
      first = i === 0,
      last = i === count - 1,
      L = (pitch * deck) / 2
    const seats = p.get(dark)
    if (k === 'chill' || k === 'thrill') {
      const shell = p.get(finish('train', k === 'chill' ? 0x3fb9bd : 0xb4d433))
      box(seats, [0, 0, 0.16], 2 * L, 0.5, 0.2)
      hull(shell, [[-L, 0.3, 0.24, 0.62], [L * 0.6, 0.34, 0.24, 0.6], [L, 0.26, 0.24, 0.52]])
      seat(seats, undefined, -0.16, 0, 0.56, 0.46, 1.02)
      box(shell, [-0.47, 0, 1.06], 0.1, 0.5, 0.82, unit([1, 0, 0.2]), Y, unit([-0.2, 0, 1]))
      if (first) {
        // The head: a round shell with a brow and side fins.
        ball(shell, [L + 0.16, 0, 0.58], 0.5, 0.4, 0.36)
        for (const s of [-1, 1]) box(accentPart(p), [L + 0.02, s * 0.36, 0.72], 0.5, 0.08, 0.26, unit([1, -s * 0.3, 0.35]))
      }
    } else if (k === 'condor') {
      const pink = p.get(finish('train', 0xd0448c)),
        yoke = p.get(accent)
      box(yoke, [0, 0, -0.34], 2 * L, 0.5, 0.26)
      box(seats, [-0.1, 0, -0.9], 0.3, 0.3, 1)
      for (const y of [-0.38, 0.38]) {
        box(pink, [-0.2, y, -1.34], 0.22, 0.58, 1.16)
        box(pink, [0.1, y, -1.86], 0.52, 0.56, 0.18)
        for (const s of [-1, 1]) box(seats, [0.1, y + s * 0.19, -1.1], 0.14, 0.12, 0.66)
      }
      if (first) hull(yoke, [[L, 0.5, -1.5, -0.3], [L + 0.34, 0.16, -1.1, -0.5]])
    } else if (k === 'lost') {
      const shell = p.get(finish('train', 0xb9c0c6)),
        yellow = p.get(accent)
      hull(shell, [[-L, 0.62, 0.16, 0.7], [0.5, 0.72, 0.16, 0.7], [L, 0.44, 0.2, 0.46]])
      for (const x of [-0.95, 0.75]) {
        box(shell, [x, 0, 0.5], 0.5, 2.84, 0.16)
        for (const y of [-1.14, -0.38, 0.38, 1.14]) seat(seats, yellow, x, y, 0.56, 0.56, 1.1)
      }
      for (const x of [-1.3, 1.2]) for (const s of [-1, 1]) wheel(seats, [x, s * 0.72, 0.14], 0.14, 0.14)
    } else if (k === 'drako') {
      const shell = p.get(finish('train', 0x666b70))
      // Barrel cars, banded like armour.
      hull(shell, [[-L, 0.34, 0.12, 0.6], [-L * 0.5, 0.42, 0.08, 0.72], [L * 0.5, 0.42, 0.08, 0.72], [L, 0.34, 0.12, 0.6]])
      seat(seats, p.get(accent), -0.1, 0, 0.5, 0.62, 0.72)
      const curl = (d: number, P: [number, number, number][]) => {
        for (let j = 1; j < P.length; j++) rod(shell, [d * P[j - 1][0], 0, P[j - 1][1]], [d * P[j][0], 0, P[j][1]], (P[j - 1][2] + P[j][2]) / 2, 8, true)
      }
      if (first) {
        curl(1, [[L, 0.42, 0.34], [L + 0.34, 0.56, 0.36], [L + 0.52, 1, 0.3], [L + 0.46, 1.44, 0.22], [L + 0.34, 1.72, 0.16]])
        ball(shell, [L + 0.5, 0, 1.84], 0.34, 0.2, 0.18, 6, 4)
      }
      if (last) curl(-1, [[L, 0.42, 0.32], [L + 0.3, 0.52, 0.3], [L + 0.5, 0.9, 0.22], [L + 0.46, 1.3, 0.14], [L + 0.3, 1.52, 0.08]])
    } else if (k === 'dust') {
      const shell = p.get(finish('train', 0xe2a92e)),
        red = p.get(finish('train-red', 0xbb3d33))
      hull(shell, [[-L, 0.3, 0.3, 0.64], [0.1, 0.3, 0.3, 0.6], [L, 0.24, 0.34, 0.78]])
      for (const x of [-L * 0.62, L * 0.62])
        for (const s of [-1, 1]) {
          wheel(seats, [x, s * 0.48, 0.3], 0.25, 0.22)
          box(red, [x, s * 0.47, 0.6], 0.5, 0.26, 0.07)
        }
      seat(seats, undefined, -0.14, 0, 0.56, 0.62, 0.66)
      rod(seats, [L * 0.5, -0.34, 0.98], [L * 0.5, 0.34, 0.98], 0.05, 5, true)
      rod(seats, [L * 0.66, 0, 0.72], [L * 0.5, 0, 0.98], 0.05, 5)
      if (first) box(red, [L + 0.04, 0, 0.5], 0.1, 0.7, 0.3)
    } else {
      // Two rows of two: Goliath, UNTAMED, Speed of Sound and Xpress.
      const tone = { goliath: 0x565b66, untamed: 0x5b5d60, speed: 0x3f4f92, xpress: 0xad4347 }[k]
      const shell = p.get(finish('train', tone)),
        bright = p.get(accent)
      const w = k === 'untamed' ? 0.74 : 0.68
      hull(shell, [[-L, w, 0.16, 0.72], [L * 0.7, w, 0.16, 0.66], [L, w * 0.9, 0.18, 0.56]])
      for (const x of [-pitch * 0.24, pitch * 0.2])
        for (const y of [-0.35, 0.35]) {
          seat(seats, k === 'goliath' || k === 'xpress' ? bright : undefined, x, y, 0.5, 0.56, k === 'speed' ? 1.16 : 0.96)
          if (k === 'untamed') rod(bright, [x - 0.33, y - 0.28, 1.5], [x - 0.33, y + 0.28, 1.5], 0.11, 6, true)
          if (k === 'speed') for (const s of [-1, 1]) box(bright, [x - 0.1, y + s * 0.19, 1.2], 0.16, 0.12, 0.56)
        }
      if (first) hull(k === 'untamed' ? shell : bright, [[L, w * 0.9, 0.18, 0.62], [L + 0.38, w * 0.62, 0.2, 0.44]])
    }
    return p.list()
  }
  const accentPart = (p: ReturnType<typeof parts>) => p.get(accent)
  // Alike cars share one mesh.
  const plain = make(1)
  return Array.from({ length: count }, (_, i) => (i === 0 ? make(0) : i === count - 1 && k === 'drako' ? make(i) : plain))
}
